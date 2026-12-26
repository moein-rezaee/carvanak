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
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), jl = (e) => e.startsWith("onUpdate:"), Pe = Object.assign, _l = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, ho = Object.prototype.hasOwnProperty, he = (e, t) => ho.call(e, t), X = Array.isArray, Rt = (e) => vn(e) === "[object Map]", Kt = (e) => vn(e) === "[object Set]", ci = (e) => vn(e) === "[object Date]", le = (e) => typeof e == "function", Ce = (e) => typeof e == "string", ze = (e) => typeof e == "symbol", pe = (e) => e !== null && typeof e == "object", Yi = (e) => (pe(e) || le(e)) && le(e.then) && le(e.catch), Zi = Object.prototype.toString, vn = (e) => Zi.call(e), mo = (e) => vn(e).slice(8, -1), Qi = (e) => vn(e) === "[object Object]", Nl = (e) => Ce(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Zt = /* @__PURE__ */ Fl(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Jn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, po = /-\w/g, ct = Jn(
  (e) => e.replace(po, (t) => t.slice(1).toUpperCase())
), go = /\B([A-Z])/g, ht = Jn(
  (e) => e.replace(go, "-$1").toLowerCase()
), es = Jn((e) => e.charAt(0).toUpperCase() + e.slice(1)), al = Jn(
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
const Gn = () => di || (di = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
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
    n = Et(e[l], t[l]);
  return n;
}
function Et(e, t) {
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
      if (r && !a || !r && a || !Et(e[o], t[o]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Bl(e, t) {
  return e.findIndex((n) => Et(n, t));
}
const ls = (e) => !!(e && e.__v_isRef === !0), y = (e) => Ce(e) ? e : e == null ? "" : X(e) || pe(e) && (e.toString === Zi || !le(e.toString)) ? ls(e) ? y(e.value) : JSON.stringify(e, is, 2) : String(e), is = (e, t) => ls(t) ? is(e, t.value) : Rt(t) ? {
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
let _e;
class $o {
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
class ss {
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
const xl = /* @__PURE__ */ new WeakMap(), Vt = Symbol(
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
    const a = X(e), u = a && Nl(n);
    if (a && n === "length") {
      const c = Number(l);
      o.forEach((v, d) => {
        (d === "length" || d === an || !ze(d) && d >= c) && r(v);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && r(o.get(n)), u && r(o.get(an)), t) {
        case "add":
          a ? u && r(o.get("length")) : (r(o.get(Vt)), Rt(e) && r(o.get(Sl)));
          break;
        case "delete":
          a || (r(o.get(Vt)), Rt(e) && r(o.get(Sl)));
          break;
        case "set":
          Rt(e) && r(o.get(Vt));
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
    return Jt(this, "pop");
  },
  push(...e) {
    return Jt(this, "push", e);
  },
  reduce(e, ...t) {
    return vi(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return vi(this, "reduceRight", e, t);
  },
  shift() {
    return Jt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return nt(this, "some", e, t, void 0, arguments);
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
  o !== e && (r ? u = function(v, d) {
    return n.call(this, Te(v), d, e);
  } : n.length > 2 && (u = function(v, d) {
    return n.call(this, v, d, e);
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
  return (i === -1 || i === !1) && Gl(n[0]) ? (n[0] = ve(n[0]), l[t](...n)) : i;
}
function Jt(e, t, n = []) {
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
      const a = o && Nl(n) ? r : r.value;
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
    const o = X(t) && Nl(n) ? Number(n) < t.length : he(t, n), r = Reflect.set(
      t,
      n,
      l,
      Me(t) ? t : i
    );
    return t === ve(i) && (o ? Ne(l, s) && st(t, "set", n, l) : st(t, "add", n, l)), r;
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
      X(t) ? "length" : Vt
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
      a ? Sl : Vt
    ), {
      // iterator protocol
      next() {
        const { value: v, done: d } = u.next();
        return d ? { value: v, done: d } : {
          value: r ? [c(v[0]), c(v[1])] : c(v),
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
function jo(e, t) {
  const n = {
    get(i) {
      const s = this.__v_raw, o = ve(s), r = ve(i);
      e || (Ne(i, r) && Ve(o, "get", i), Ve(o, "get", r));
      const { has: a } = kn(o), u = t ? Cl : e ? Un : Te;
      if (a.call(o, i))
        return u(s.get(i));
      if (a.call(o, r))
        return u(s.get(r));
      s !== o && s.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Ve(ve(i), "iterate", Vt), i.size;
    },
    has(i) {
      const s = this.__v_raw, o = ve(s), r = ve(i);
      return e || (Ne(i, r) && Ve(o, "has", i), Ve(o, "has", r)), i === r ? s.has(i) : s.has(i) || s.has(r);
    },
    forEach(i, s) {
      const o = this, r = o.__v_raw, a = ve(r), u = t ? Cl : e ? Un : Te;
      return !e && Ve(a, "iterate", Vt), r.forEach((c, v) => i.call(s, u(c), u(v), o));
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
        return o.set(i, s), u ? Ne(s, c) && st(o, "set", i, s) : st(o, "add", i, s), this;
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
const _o = {
  get: /* @__PURE__ */ Wl(!1, !1)
}, No = {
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
  return yt(e) ? e : Jl(
    e,
    !1,
    Io,
    _o,
    ps
  );
}
function qo(e) {
  return Jl(
    e,
    !1,
    Do,
    No,
    gs
  );
}
function $l(e) {
  return Jl(
    e,
    !0,
    Ro,
    Lo,
    bs
  );
}
function Jl(e, t, n, l, i) {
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
function Gl(e) {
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
function M(e) {
  return zo(e, !1);
}
function zo(e, t) {
  return Me(e) ? e : new Jo(e, t);
}
class Jo {
  constructor(t, n) {
    this.dep = new Xn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : ve(t), this._value = n ? t : Te(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, l = this.__v_isShallow || He(t) || yt(t);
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
function ys(e) {
  return Dt(e) ? e : new Proxy(e, Go);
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
let $t;
function er(e, t = !1, n = $t) {
  if (n) {
    let l = In.get(n);
    l || In.set(n, l = []), l.push(e);
  }
}
function tr(e, t, n = fe) {
  const { immediate: l, deep: i, once: s, scheduler: o, augmentJob: r, call: a } = n, u = (F) => i ? F : He(F) || i === !1 || i === 0 ? ot(F, 1) : ot(F);
  let c, v, d, k, C = !1, R = !1;
  if (Me(e) ? (v = () => e.value, C = He(e)) : Dt(e) ? (v = () => u(e), C = !0) : X(e) ? (R = !0, C = e.some((F) => Dt(F) || He(F)), v = () => e.map((F) => {
    if (Me(F))
      return F.value;
    if (Dt(F))
      return u(F);
    if (le(F))
      return a ? a(F, 2) : F();
  })) : le(e) ? t ? v = a ? () => a(e, 2) : e : v = () => {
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
      return a ? a(e, 3, [k]) : e(k);
    } finally {
      $t = F;
    }
  } : v = et, t && i) {
    const F = v, Y = i === !0 ? 1 / 0 : i;
    v = () => ot(F(), Y);
  }
  const _ = To(), D = () => {
    c.stop(), _ && _.active && _l(_.effects, c);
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
        if (i || C || (R ? Y.some((te, Q) => Ne(te, z[Q])) : Ne(Y, z))) {
          d && d();
          const te = $t;
          $t = c;
          try {
            const Q = [
              Y,
              // pass undefined as the old value when it's changed for the first time
              z === xn ? void 0 : R && z[0] === xn ? [] : z,
              k
            ];
            z = Y, a ? a(t, 3, Q) : (
              // @ts-expect-error
              t(...Q)
            );
          } finally {
            $t = te;
          }
        }
      } else
        c.run();
  };
  return r && r(H), c = new ss(v), c.scheduler = o ? () => o(H, !1) : H, k = (F) => er(F, !1, c), d = c.onStop = () => {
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
function St(e, t, n, l) {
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
      pbc: d,
      o: { insert: k, querySelector: C, createText: R, createComment: _ }
    } = u, D = tn(t.props);
    let { shapeFlag: z, children: H, dynamicChildren: F } = t;
    if (e == null) {
      const Y = t.el = R(""), te = t.anchor = R("");
      k(Y, n, l), k(te, n, l);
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
        const de = t.target = Tl(t.props, C), ge = Ps(de, t, R, k);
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
      if (o === "svg" || pi(te) ? o = "svg" : (o === "mathml" || gi(te)) && (o = "mathml"), F ? (d(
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
      props: d
    } = e;
    if (v && (i(u), i(c)), s && i(a), o & 16) {
      const k = s || !tn(d);
      for (let C = 0; C < r.length; C++) {
        const R = r[C];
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
  hydrate: or
};
function Sn(e, t, n, { o: { insert: l }, m: i }, s = 2) {
  s === 0 && l(e.targetAnchor, t, n);
  const { el: o, anchor: r, shapeFlag: a, children: u, props: c } = e, v = s === 2;
  if (v && l(o, t, n), (!v || tn(c)) && a & 16)
    for (let d = 0; d < u.length; d++)
      i(
        u[d],
        t,
        n,
        2
      );
  v && l(r, t, n);
}
function or(e, t, n, l, i, s, {
  o: { nextSibling: o, parentNode: r, querySelector: a, insert: u, createText: c }
}, v) {
  function d(R, _, D, z) {
    _.anchor = v(
      o(R),
      _,
      r(R),
      n,
      l,
      i,
      s
    ), _.targetStart = D, _.targetAnchor = z;
  }
  const k = t.target = Tl(
    t.props,
    a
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
        let _ = R;
        for (; _; ) {
          if (_ && _.nodeType === 8) {
            if (_.data === "teleport start anchor")
              t.targetStart = _;
            else if (_.data === "teleport anchor") {
              t.targetAnchor = _, k._lpa = t.targetAnchor && o(t.targetAnchor);
              break;
            }
          }
          _ = o(_);
        }
        t.targetAnchor || Ps(k, t, c, u), v(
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
function xt(e, t) {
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
  const s = l.shapeFlag & 4 ? il(l.component) : l.el, o = i ? null : s, { i: r, r: a } = e, u = t && t.r, c = r.refs === fe ? r.refs = {} : r.refs, v = r.setupState, d = ve(v), k = v === fe ? Xi : (C) => he(d, C);
  if (u != null && u !== a) {
    if (bi(t), Ce(u))
      c[u] = null, k(u) && (v[u] = null);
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
      const _ = () => {
        if (e.f) {
          const D = C ? k(a) ? v[a] : c[a] : a.value;
          if (i)
            X(D) && _l(D, s);
          else if (X(D))
            D.includes(s) || D.push(s);
          else if (C)
            c[a] = [s], k(a) && (v[a] = c[a]);
          else {
            const z = [s];
            a.value = z, e.k && (c[e.k] = z);
          }
        } else C ? (c[a] = o, k(a) && (v[a] = o)) : R && (a.value = o, e.k && (c[e.k] = o));
      };
      if (o) {
        const D = () => {
          _(), Fn.delete(e);
        };
        D.id = -1, Fn.set(e, D), Ie(D, n);
      } else
        bi(e), _();
    }
  }
}
function bi(e) {
  const t = Fn.get(e);
  t && (t.flags |= 8, Fn.delete(e));
}
Gn().requestIdleCallback;
Gn().cancelIdleCallback;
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
    _l(l[t], i);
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
    let v, d;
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
      d = a.config.globalProperties, he(d, t)
    )
      return d[t];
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
    mounted: d,
    beforeUpdate: k,
    updated: C,
    activated: R,
    deactivated: _,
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
  if (A(fr, v), A(pn, d), A(vr, k), A(hr, C), A(ur, R), A(cr, _), A(yr, se), A(br, te), A(gr, Q), A(mr, z), A(Zl, F), A(pr, de), X(ge))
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
      mount(c, v, d) {
        if (!a) {
          const k = u._ceVNode || ue(l, i);
          return k.appContext = s, d === !0 ? d = "svg" : d === !1 && (d = void 0), e(k, c, d), a = !0, u._container = c, c.__vue_app__ = u, il(k.component);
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
function Er(e, t) {
  if (De) {
    let n = De.provides;
    const l = De.parent && De.parent.provides;
    l === n && (n = De.provides = Object.create(l)), n[e] = t;
  }
}
function Vn(e, t, n = !1) {
  const l = ii();
  if (l || _t) {
    let i = _t ? _t._context.provides : l ? l.parent == null || l.ce ? l.vnode.appContext && l.vnode.appContext.provides : l.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && le(t) ? t.call(l && l.proxy) : t;
  }
}
const Ds = {}, Fs = () => Object.create(Ds), js = (e) => Object.getPrototypeOf(e) === Ds;
function Ar(e, t, n, l = !1) {
  const i = {}, s = Fs();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), _s(e, t, i, s);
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
        let d = c[v];
        if (nl(e.emitsOptions, d))
          continue;
        const k = t[d];
        if (a)
          if (he(s, d))
            k !== s[d] && (s[d] = k, u = !0);
          else {
            const C = ct(d);
            i[C] = Al(
              a,
              r,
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
    _s(e, t, i, s) && (u = !0);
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
function _s(e, t, n, l) {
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
function Ns(e, t, n = !1) {
  const l = n ? Or : t.propsCache, i = l.get(e);
  if (i)
    return i;
  const s = e.props, o = {}, r = [];
  let a = !1;
  if (!le(e)) {
    const c = (v) => {
      a = !0;
      const [d, k] = Ns(v, t, !0);
      Pe(o, d), k && r.push(...k);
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
        const d = s[c], k = o[v] = X(d) || le(d) ? { type: d } : Pe({}, d), C = k.type;
        let R = !1, _ = !0;
        if (X(C))
          for (let D = 0; D < C.length; ++D) {
            const z = C[D], H = le(z) && z.name;
            if (H === "Boolean") {
              R = !0;
              break;
            } else H === "String" && (_ = !1);
          }
        else
          R = le(C) && C.name === "Boolean";
        k[
          0
          /* shouldCast */
        ] = R, k[
          1
          /* shouldCastTrue */
        ] = _, (R || he(k, "default")) && r.push(v);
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
  const l = Pt((...i) => ei(t(...i)), n);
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
    nextSibling: d,
    setScopeId: k = et,
    insertStaticContent: C
  } = e, R = (f, p, S, O = null, P = null, E = null, B = void 0, L = null, N = !!p.dynamicChildren) => {
    if (f === p)
      return;
    f && !Gt(f, p) && (O = yn(f), Oe(f, P, E, !0), f = null), p.patchFlag === -2 && (N = !1, p.dynamicChildren = null);
    const { type: U, ref: Z, shapeFlag: K } = p;
    switch (U) {
      case ll:
        _(f, p, S, O);
        break;
      case vt:
        D(f, p, S, O);
        break;
      case ml:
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
  }, _ = (f, p, S, O) => {
    if (f == null)
      l(
        p.el = r(p.children),
        S,
        O
      );
    else {
      const P = p.el = f.el;
      p.children !== f.children && u(P, p.children);
    }
  }, D = (f, p, S, O) => {
    f == null ? l(
      p.el = a(p.children || ""),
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
    p.type === "svg" ? B = "svg" : p.type === "math" && (B = "mathml"), f == null ? te(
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
  }, te = (f, p, S, O, P, E, B, L) => {
    let N, U;
    const { props: Z, shapeFlag: K, transition: J, dirs: ee } = f;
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
      hl(f, E),
      B,
      L
    ), ee && St(f, null, O, "created"), Q(N, f, f.scopeId, B, O), Z) {
      for (const be in Z)
        be !== "value" && !Zt(be) && s(N, be, null, Z[be], E, O);
      "value" in Z && s(N, "value", null, Z.value, E), (U = Z.onVnodeBeforeMount) && Ye(U, O, f);
    }
    ee && St(f, null, O, "beforeMount");
    const ae = jr(P, J);
    ae && J.beforeEnter(N), l(N, p, S), ((U = Z && Z.onVnodeMounted) || ae || ee) && Ie(() => {
      U && Ye(U, O, f), ae && J.enter(N), ee && St(f, null, O, "mounted");
    }, P);
  }, Q = (f, p, S, O, P) => {
    if (S && k(f, S), O)
      for (let E = 0; E < O.length; E++)
        k(f, O[E]);
    if (P) {
      let E = P.subTree;
      if (p === E || Js(E.type) && (E.ssContent === p || E.ssFallback === p)) {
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
      const Z = f[U] = L ? gt(f[U]) : Qe(f[U]);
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
    const K = f.props || fe, J = p.props || fe;
    let ee;
    if (S && Ct(S, !1), (ee = J.onVnodeBeforeUpdate) && Ye(ee, S, p, f), Z && St(p, f, S, "beforeUpdate"), S && Ct(S, !0), (K.innerHTML && J.innerHTML == null || K.textContent && J.textContent == null) && c(L, ""), U ? ge(
      f.dynamicChildren,
      U,
      L,
      S,
      O,
      hl(p, P),
      E
    ) : B || h(
      f,
      p,
      L,
      null,
      S,
      O,
      hl(p, P),
      E,
      !1
    ), N > 0) {
      if (N & 16)
        xe(L, K, J, S, P);
      else if (N & 2 && K.class !== J.class && s(L, "class", null, J.class, P), N & 4 && s(L, "style", K.style, J.style, P), N & 8) {
        const ae = p.dynamicProps;
        for (let be = 0; be < ae.length; be++) {
          const me = ae[be], Fe = K[me], je = J[me];
          (je !== Fe || me === "value") && s(L, me, Fe, je, P, S);
        }
      }
      N & 1 && f.children !== p.children && c(L, p.children);
    } else !B && U == null && xe(L, K, J, S, P);
    ((ee = J.onVnodeUpdated) || Z) && Ie(() => {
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
    const U = p.el = f ? f.el : r(""), Z = p.anchor = f ? f.anchor : r("");
    let { patchFlag: K, dynamicChildren: J, slotScopeIds: ee } = p;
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
    )) : K > 0 && K & 64 && J && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    f.dynamicChildren ? (ge(
      f.dynamicChildren,
      J,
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
      f,
      p,
      !0
      /* shallow */
    )) : h(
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
    ) : j(f, p, N);
  }, I = (f, p, S, O, P, E, B) => {
    const L = f.component = na(
      f,
      O,
      P
    );
    if (Es(f) && (L.ctx.renderer = Wt), la(L, !1, B), L.asyncDep) {
      if (P && P.registerDep(L, A, B), !f.el) {
        const N = L.subTree = ue(vt);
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
  }, j = (f, p, S) => {
    const O = p.component = f.component;
    if (Jr(f, p, S))
      if (O.asyncDep && !O.asyncResolved) {
        g(O, p, S);
        return;
      } else
        O.next = p, O.update();
    else
      p.el = f.el, O.vnode = p;
  }, A = (f, p, S, O, P, E, B) => {
    const L = () => {
      if (f.isMounted) {
        let { next: K, bu: J, u: ee, parent: ae, vnode: be } = f;
        {
          const Ge = Ks(f);
          if (Ge) {
            K && (K.el = be.el, g(f, K, B)), Ge.asyncDep.then(() => {
              f.isUnmounted || L();
            });
            return;
          }
        }
        let me = K, Fe;
        Ct(f, !1), K ? (K.el = be.el, g(f, K, B)) : K = be, J && Tn(J), (Fe = K.props && K.props.onVnodeBeforeUpdate) && Ye(Fe, ae, K, be), Ct(f, !0);
        const je = Ci(f), Je = f.subTree;
        f.subTree = je, R(
          Je,
          je,
          // parent may have changed if it's in a teleport
          v(Je.el),
          // anchor may have changed if it's in a fragment
          yn(Je),
          f,
          P,
          E
        ), K.el = je.el, me === null && Gr(f, je.el), ee && Ie(ee, P), (Fe = K.props && K.props.onVnodeUpdated) && Ie(
          () => Ye(Fe, ae, K, be),
          P
        );
      } else {
        let K;
        const { el: J, props: ee } = p, { bm: ae, m: be, parent: me, root: Fe, type: je } = f, Je = jt(p);
        Ct(f, !1), ae && Tn(ae), !Je && (K = ee && ee.onVnodeBeforeMount) && Ye(K, me, p), Ct(f, !0);
        {
          Fe.ce && // @ts-expect-error _def is private
          Fe.ce._def.shadowRoot !== !1 && Fe.ce._injectChildStyle(je);
          const Ge = f.subTree = Ci(f);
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
        (p.shapeFlag & 256 || me && jt(me.vnode) && me.vnode.shapeFlag & 256) && f.a && Ie(f.a, P), f.isMounted = !0, p = S = O = null;
      }
    };
    f.scope.on();
    const N = f.effect = new ss(L);
    f.scope.off();
    const U = f.update = N.run.bind(N), Z = f.job = N.runIfDirty.bind(N);
    Z.i = f, Z.id = f.uid, N.scheduler = () => Xl(Z), Ct(f, !0), U();
  }, g = (f, p, S) => {
    p.component = f;
    const O = f.vnode.props;
    f.vnode = p, f.next = null, Mr(f, p.props, O, S), Rr(f, p.children, S), dt(), hi(f), ft();
  }, h = (f, p, S, O, P, E, B, L, N = !1) => {
    const U = f && f.children, Z = f ? f.shapeFlag : 0, K = p.children, { patchFlag: J, shapeFlag: ee } = p;
    if (J > 0) {
      if (J & 128) {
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
      } else if (J & 256) {
        b(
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
  }, b = (f, p, S, O, P, E, B, L, N) => {
    f = f || It, p = p || It;
    const U = f.length, Z = p.length, K = Math.min(U, Z);
    let J;
    for (J = 0; J < K; J++) {
      const ee = p[J] = N ? gt(p[J]) : Qe(p[J]);
      R(
        f[J],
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
    let K = f.length - 1, J = Z - 1;
    for (; U <= K && U <= J; ) {
      const ee = f[U], ae = p[U] = N ? gt(p[U]) : Qe(p[U]);
      if (Gt(ee, ae))
        R(
          ee,
          ae,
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
    for (; U <= K && U <= J; ) {
      const ee = f[K], ae = p[J] = N ? gt(p[J]) : Qe(p[J]);
      if (Gt(ee, ae))
        R(
          ee,
          ae,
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
      K--, J--;
    }
    if (U > K) {
      if (U <= J) {
        const ee = J + 1, ae = ee < Z ? p[ee].el : O;
        for (; U <= J; )
          R(
            null,
            p[U] = N ? gt(p[U]) : Qe(p[U]),
            S,
            ae,
            P,
            E,
            B,
            L,
            N
          ), U++;
      }
    } else if (U > J)
      for (; U <= K; )
        Oe(f[U], P, E, !0), U++;
    else {
      const ee = U, ae = U, be = /* @__PURE__ */ new Map();
      for (U = ae; U <= J; U++) {
        const Le = p[U] = N ? gt(p[U]) : Qe(p[U]);
        Le.key != null && be.set(Le.key, U);
      }
      let me, Fe = 0;
      const je = J - ae + 1;
      let Je = !1, Ge = 0;
      const zt = new Array(je);
      for (U = 0; U < je; U++) zt[U] = 0;
      for (U = ee; U <= K; U++) {
        const Le = f[U];
        if (Fe >= je) {
          Oe(Le, P, E, !0);
          continue;
        }
        let Xe;
        if (Le.key != null)
          Xe = be.get(Le.key);
        else
          for (me = ae; me <= J; me++)
            if (zt[me - ae] === 0 && Gt(Le, p[me])) {
              Xe = me;
              break;
            }
        Xe === void 0 ? Oe(Le, P, E, !0) : (zt[Xe - ae] = U + 1, Xe >= Ge ? Ge = Xe : Je = !0, R(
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
      const ri = Je ? _r(zt) : It;
      for (me = ri.length - 1, U = je - 1; U >= 0; U--) {
        const Le = ae + U, Xe = p[Le], ai = p[Le + 1], ui = Le + 1 < Z ? (
          // #13559, fallback to el placeholder for unresolved async component
          ai.el || ai.placeholder
        ) : O;
        zt[U] === 0 ? R(
          null,
          Xe,
          S,
          ui,
          P,
          E,
          B,
          L,
          N
        ) : Je && (me < 0 || U !== ri[me] ? re(Xe, S, ui, 2) : me--);
      }
    }
  }, re = (f, p, S, O, P = null) => {
    const { el: E, type: B, transition: L, children: N, shapeFlag: U } = f;
    if (U & 6) {
      re(f.component.subTree, p, S, O);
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
        re(N[K], p, S, O);
      l(f.anchor, p, S);
      return;
    }
    if (B === ml) {
      H(f, p, S);
      return;
    }
    if (O !== 2 && U & 1 && L)
      if (O === 0)
        L.beforeEnter(E), l(E, p, S), Ie(() => L.enter(E), P);
      else {
        const { leave: K, delayLeave: J, afterLeave: ee } = L, ae = () => {
          f.ctx.isUnmounted ? i(E) : l(E, p, S);
        }, be = () => {
          E._isLeaving && E[ar](
            !0
            /* cancelled */
          ), K(E, () => {
            ae(), ee && ee();
          });
        };
        J ? J(E, ae, be) : be();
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
      dirs: J,
      cacheIndex: ee
    } = f;
    if (K === -2 && (P = !1), L != null && (dt(), nn(L, null, S, f, !0), ft()), ee != null && (p.renderCache[ee] = void 0), Z & 256) {
      p.ctx.deactivate(f);
      return;
    }
    const ae = Z & 1 && J, be = !jt(f);
    let me;
    if (be && (me = B && B.onVnodeBeforeUnmount) && Ye(me, p, f), Z & 6)
      vo(f.component, S, O);
    else {
      if (Z & 128) {
        f.suspense.unmount(S, O);
        return;
      }
      ae && St(f, null, p, "beforeUnmount"), Z & 64 ? f.type.remove(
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
      ) : (E === W && K & 384 || !P && Z & 16) && qt(N, p, S), O && si(f);
    }
    (be && (me = B && B.onVnodeUnmounted) || ae) && Ie(() => {
      me && Ye(me, p, f), ae && St(f, null, p, "unmounted");
    }, S);
  }, si = (f) => {
    const { type: p, el: S, anchor: O, transition: P } = f;
    if (p === W) {
      fo(S, O);
      return;
    }
    if (p === ml) {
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
    Si(N), Si(U), O && Tn(O), P.stop(), E && (E.flags |= 8, Oe(B, f, p, S)), L && Ie(L, p), Ie(() => {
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
    const p = d(f.anchor || f.el), S = p && p[$s];
    return S ? d(S) : p;
  };
  let rl = !1;
  const oi = (f, p, S) => {
    f == null ? p._vnode && Oe(p._vnode, null, null, !0) : R(
      p._vnode || null,
      f,
      p,
      null,
      null,
      null,
      S
    ), p._vnode = f, rl || (rl = !0, hi(), xs(), rl = !1);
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
function Ct({ effect: e, job: t }, n) {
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
const Nr = Symbol.for("v-scx"), Lr = () => Vn(Nr);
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
      const k = Lr();
      u = k.__watcherHandles || (k.__watcherHandles = []);
    } else if (!a) {
      const k = () => {
      };
      return k.stop = et, k.resume = et, k.pause = et, k;
    }
  }
  const c = De;
  r.call = (k, C, R) => tt(k, c, C, R);
  let v = !1;
  s === "post" ? r.scheduler = (k) => {
    Ie(k, c && c.suspense);
  } : s !== "sync" && (v = !0, r.scheduler = (k, C) => {
    C ? k() : Xl(k);
  }), r.augmentJob = (k) => {
    t && (k.flags |= 4), v && (k.flags |= 2, c && (k.id = c.uid, k.i = c));
  };
  const d = tr(e, t, r);
  return fn && (u ? u.push(d) : a && d()), d;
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
    let c, v = fe, d;
    return Br(() => {
      const k = e[i];
      Ne(c, k) && (c = k, u());
    }), {
      get() {
        return a(), n.get ? n.get(c) : c;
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
    data: d,
    setupState: k,
    ctx: C,
    inheritAttrs: R
  } = e, _ = Dn(e);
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
  return n.dirs && (H = Bt(H, null, !1, !0), H.dirs = H.dirs ? H.dirs.concat(n.dirs) : n.dirs), n.transition && Yl(H, n.transition), D = H, Dn(_), D;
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
function Jr(e, t, n) {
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
        const d = c[v];
        if (o[d] !== l[d] && !nl(u, d))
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
function Gr({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const l = t.subTree;
    if (l.suspense && l.suspense.activeBranch === e && (l.el = e.el), l === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Js = (e) => e.__isSuspense;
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
function Nn(e, t = !1) {
  cn += e, e < 0 && Be && t && (Be.hasOnce = !0);
}
function Gs(e) {
  return e.dynamicChildren = cn > 0 ? Be || It : null, Yr(), cn > 0 && Be && Be.push(e), e;
}
function x(e, t, n, l, i, s) {
  return Gs(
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
function dn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Gt(e, t) {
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
    r && !Ce(r) && (t.class = hn(r)), pe(a) && (Gl(a) && !X(a) && (a = Pe({}, a)), t.style = Ll(a));
  }
  const o = Ce(e) ? 1 : Js(e) ? 128 : sr(e) ? 64 : pe(e) ? 4 : le(e) ? 2 : 0;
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
  return e ? Gl(e) || js(e) ? Pe({}, e) : e : null;
}
function Bt(e, t, n = !1, l = !1) {
  const { props: i, ref: s, patchFlag: o, children: r, transition: a } = e, u = t ? Nt(i || {}, t) : i, c = {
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
function G(e = "", t = !1) {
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
function Nt(...e) {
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
    propsOptions: Ns(l, i),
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
  const e = Gn(), t = (n, l) => {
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
    Nn(-1);
    const l = arguments.length;
    return l === 2 ? pe(t) && !X(t) ? dn(t) ? ue(e, null, [t]) : ue(e, t) : ue(e, null, t) : (l > 3 ? n = Array.prototype.slice.call(arguments, 2) : l === 3 && dn(n) && (n = [n]), ue(e, t, n));
  } finally {
    Nn(1);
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
  mounted: _i,
  beforeUpdate(e, t, n) {
    e[Ke] = wt(n), _i(e, t, n);
  }
};
function _i(e, { value: t, oldValue: n }, l) {
  e._modelValue = t;
  let i;
  if (X(t))
    i = Bl(t, l.props.value) > -1;
  else if (Kt(t))
    i = t.has(l.props.value);
  else {
    if (t === n) return;
    i = Et(t, no(e, !0));
  }
  e.checked !== i && (e.checked = i);
}
const to = {
  created(e, { value: t }, n) {
    e.checked = Et(t, n.props.value), e[Ke] = wt(n), rt(e, "change", () => {
      e[Ke](Ht(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, l) {
    e[Ke] = wt(l), t !== n && (e.checked = Et(t, l.props.value));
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
const _a = ["aria-labelledby"], Na = { class: "between" }, La = ["id"], lo = {
  __name: "Overlay",
  props: /* @__PURE__ */ Lt({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = gn(e, "modelValue"), n = M(), l = el();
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
        m("div", Na, [
          m("h2", { id: ke(l) }, y(e.title), 9, La),
          m("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = (o) => n.value.close())
          }, " × ")
        ]),
        Ms(i.$slots, "default")
      ])
    ], 42, _a));
  }
}, Ba = { class: "ck-field" }, Ha = ["for"], Ka = ["id", "aria-describedby", "aria-invalid"], qa = ["value"], Wa = ["id", "aria-describedby", "aria-invalid"], za = ["id", "aria-describedby", "aria-invalid"], Ja = ["id"], Ga = { key: 0 }, qe = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
      m("label", { for: ke(n) }, y(e.label), 9, Ha),
      e.options ? ie((w(), x("select", Nt({ key: 0 }, l.$attrs, {
        id: ke(n),
        "onUpdate:modelValue": i[0] || (i[0] = (s) => t.value = s),
        "aria-describedby": ke(n) + "-hint",
        "aria-invalid": !!e.error
      }), [
        (w(!0), x(W, null, oe(e.options, (s) => (w(), x("option", {
          key: s,
          value: s
        }, y(s), 9, qa))), 128))
      ], 16, Ka)), [
        [Ee, t.value]
      ]) : e.multiline ? ie((w(), x("textarea", Nt({ key: 1 }, l.$attrs, {
        id: ke(n),
        "onUpdate:modelValue": i[1] || (i[1] = (s) => t.value = s),
        "aria-describedby": ke(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Wa)), [
        [Se, t.value]
      ]) : ie((w(), x("input", Nt({ key: 2 }, l.$attrs, {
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
        ne(y(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (w(), x("span", Ga, y(String(t.value ?? "").length) + " از " + y(l.$attrs.maxlength) + " نویسه", 1)) : G("", !0)
      ], 8, Ja)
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
      e.kind === "radio" ? ie((w(), x("input", Nt({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": l[0] || (l[0] = (i) => t.value = i),
        value: e.option
      }, n.$attrs), null, 16, Ya)), [
        [to, t.value]
      ]) : ie((w(), x("input", Nt({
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
}, yu = ["disabled"], ku = ["disabled"], io = /* @__PURE__ */ xt({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = t, l = M([]), i = M([]), s = M(0), o = M(0), r = M(0), a = M(0), u = M(""), c = M(""), v = M(!1), d = M(!1), k = M(""), C = M(""), R = M(!1), _ = M(), D = M(), z = M(""), H = M(!!e.picker), F = ($) => "/media/library/" + $;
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
      k.value = "", _.value = { ...$ }, R.value = !0;
    }
    function xe($ = !1) {
      const V = _.value;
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
        m("strong", null, y(e.t("فضای مصرف‌شده", "Storage used")), 1),
        m("bdi", null, y(Y(s.value)) + " / " + y(Y(o.value)), 1),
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
          ne(y(e.t("فایل", "File")), 1),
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
        e.picker ? G("", !0) : (w(), kt(Mn, {
          key: 0,
          kind: "switch",
          modelValue: H.value,
          "onUpdate:modelValue": V[1] || (V[1] = (I) => H.value = I)
        }, {
          default: Pt(() => [
            ne(y(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        m("button", { disabled: d.value }, y(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, lu)
      ], 32),
      m("small", null, y(e.t(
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
          ne(y(e.t("پوشه", "Folder")), 1),
          ie(m("select", {
            "onUpdate:modelValue": V[3] || (V[3] = (I) => c.value = I)
          }, [
            m("option", iu, y(e.t("همه", "All")), 1),
            (w(!0), x(W, null, oe(i.value, (I) => (w(), x("option", { key: I }, y(I), 1))), 128))
          ], 512), [
            [Ee, c.value]
          ])
        ]),
        ue(Mn, {
          modelValue: v.value,
          "onUpdate:modelValue": V[4] || (V[4] = (I) => v.value = I)
        }, {
          default: Pt(() => [
            ne(y(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        m("button", { disabled: d.value }, y(e.t("جست‌وجو در رسانه", "Find media")), 9, su)
      ], 32),
      k.value && !R.value ? (w(), x("p", ou, y(k.value), 1)) : G("", !0),
      m("p", ru, y(d.value ? e.t("در حال پردازش…", "Working…") : C.value), 1),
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
          }, null, 8, cu)) : (w(), x("bdi", du, y(I.mime), 1)),
          V[15] || (V[15] = ne()),
          m("bdi", null, y(I.name), 1),
          m("small", null, y(I.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + y(Y(I.size + I.thumbnail)) + " · " + y(I.references) + " " + y(e.t("ارجاع", "links")), 1)
        ], 8, uu))), 128))
      ]),
      !r.value && !d.value ? (w(), x("p", fu, y(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : G("", !0),
      r.value > 30 ? (w(), x("div", vu, [
        m("button", {
          type: "button",
          disabled: !a.value,
          onClick: V[6] || (V[6] = (I) => Q(() => se(a.value - 30)))
        }, y(e.t("قبلی", "Previous")), 9, hu),
        m("button", {
          type: "button",
          disabled: a.value + 30 >= r.value,
          onClick: V[7] || (V[7] = (I) => Q(() => se(a.value + 30)))
        }, y(e.t("بعدی", "Next")), 9, mu)
      ])) : G("", !0),
      ue(lo, {
        modelValue: R.value,
        "onUpdate:modelValue": V[14] || (V[14] = (I) => R.value = I),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: Pt(() => [
          _.value ? (w(), x("form", {
            key: 0,
            onSubmit: V[13] || (V[13] = $e((I) => xe(), ["prevent"]))
          }, [
            m("bdi", null, y(_.value.id), 1),
            _.value.thumbnail ? (w(), x("img", {
              key: 0,
              src: F(_.value.id) + "?thumb=1",
              alt: _.value.alt
            }, null, 8, pu)) : G("", !0),
            ue(qe, {
              required: "",
              modelValue: _.value.name,
              "onUpdate:modelValue": V[8] || (V[8] = (I) => _.value.name = I),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            ue(qe, {
              modelValue: _.value.folder,
              "onUpdate:modelValue": V[9] || (V[9] = (I) => _.value.folder = I),
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            ue(qe, {
              modelValue: _.value.alt,
              "onUpdate:modelValue": V[10] || (V[10] = (I) => _.value.alt = I),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            ue(Mn, {
              modelValue: _.value.public,
              "onUpdate:modelValue": V[11] || (V[11] = (I) => _.value.public = I),
              disabled: !!_.value.references
            }, {
              default: Pt(() => [
                ne(y(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            m("a", {
              href: F(_.value.id) + "?download=1"
            }, y(e.t("دریافت فایل", "Download")), 9, gu),
            k.value ? (w(), x("p", bu, y(k.value), 1)) : G("", !0),
            m("button", { disabled: d.value }, y(e.t("ذخیرهٔ فایل", "Save file")), 9, yu),
            m("button", {
              class: "link",
              type: "button",
              disabled: d.value || !!_.value.references,
              onClick: V[12] || (V[12] = (I) => xe(!0))
            }, y(e.t("حذف فایل", "Delete file")), 9, ku)
          ], 32)) : G("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), Kn = /* @__PURE__ */ xt({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = M(!1), l = t;
    return (i, s) => (w(), x(W, null, [
      m("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => n.value = !0)
      }, y(e.label), 1),
      (w(), kt(rr, { to: "body" }, [
        ue(lo, {
          modelValue: n.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => n.value = o),
          title: e.label
        }, {
          default: Pt(() => [
            n.value ? (w(), kt(io, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: s[1] || (s[1] = (o) => {
                l("pick", o), n.value = !1;
              })
            }, null, 8, ["t"])) : G("", !0)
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
}, Tu = { class: "ck-field" }, Pu = ["for"], Vu = { class: "ck-date" }, Eu = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], Au = ["aria-label", "disabled"], Mu = ["id"], Ou = ["aria-label"], Uu = { class: "between" }, Iu = { class: "ck-month" }, Ru = ["disabled"], Du = ["value"], Fu = ["value", "disabled"], ju = ["value"], _u = ["value"], Nu = ["disabled"], Lu = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], Bu = { class: "ck-actions" }, Hu = ["disabled"], Ku = {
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
    ), l = (h) => n.value.parts(h), i = (h, b) => n.value.start(h, b), s = (h) => n.value.display(h), o = (h) => n.value.parse(h), r = we(() => n.value.months), a = gn(e, "modelValue"), u = el(), c = M(), v = M(), d = M(""), k = M(""), C = M(bl()), R = M(bl()), _ = we(
      () => t.min ? Math.max(Bi, $n(t.min)) : Bi
    ), D = we(
      () => t.max ? Math.min(Hi, $n(t.max)) : Hi
    ), z = we(() => a.value ? $n(a.value) : null), H = we(() => l(C.value)), F = we(() => i(H.value.year, H.value.month)), Y = we(
      () => H.value.month === 12 ? i(H.value.year + 1) : i(H.value.year, H.value.month + 1)
    ), te = we(
      () => Array.from(
        { length: Math.max(0, l(D.value).year - l(_.value).year + 1) },
        (h, b) => l(_.value).year + b
      )
    );
    function Q(h) {
      return h >= _.value && h <= D.value;
    }
    function se(h = "") {
      var b;
      k.value = h, (b = v.value) == null || b.setCustomValidity(h);
    }
    function de(h) {
      se(
        h == null ? d.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : Q(h) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    ut(
      [a, v, n],
      ([h]) => {
        const b = h ? $n(h) : null;
        d.value = b === null ? "" : Number.isFinite(b) ? s(b) : h, h ? de(b) : se();
      },
      { immediate: !0 }
    ), ut([_, D], () => de(o(d.value)));
    function ge() {
      const h = o(d.value);
      de(h), k.value || (a.value = h === null ? "" : Il(h), h !== null && (d.value = s(h)));
    }
    function xe(h) {
      Q(h) && (a.value = Il(h), d.value = s(h), se(), c.value.close());
    }
    function $() {
      d.value = "", a.value = "", se(), c.value.close(), v.value.focus();
    }
    function V(h, b = !0) {
      C.value = Math.max(_.value, Math.min(D.value, h)), b && Qn(() => {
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
      m("label", { for: ke(u) }, y(e.label), 9, Pu),
      m("div", Vu, [
        ie(m("input", {
          ref_key: "input",
          ref: v,
          id: ke(u),
          "onUpdate:modelValue": b[0] || (b[0] = (T) => d.value = T),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!k.value,
          "aria-describedby": ke(u) + "hint",
          onInput: b[1] || (b[1] = (T) => se()),
          onInvalid: b[2] || (b[2] = (T) => de(o(d.value))),
          onBlur: ge,
          onKeydown: [
            Ul($e(ge, ["prevent"]), ["enter"]),
            Ul($e(I, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, Eu), [
          [Se, d.value]
        ]),
        m("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || _.value > D.value,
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
        class: hn({ "ck-error": k.value })
      }, y(k.value || "سال / ماه / روز"), 11, Mu),
      m("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: c,
        "aria-label": "انتخاب " + e.label,
        onClick: b[9] || (b[9] = $e((T) => c.value.close(), ["self"]))
      }, [
        m("div", null, [
          m("div", Uu, [
            m("strong", null, y(e.label), 1),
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
              disabled: F.value <= _.value,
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
                disabled: re + 1 < (H.value.year === l(_.value).year ? l(_.value).month : 1) || re + 1 > (H.value.year === l(D.value).year ? l(D.value).month : 12)
              }, y(T), 9, Fu))), 128))
            ], 40, Du),
            m("select", {
              "aria-label": "سال",
              value: H.value.year,
              onChange: b[6] || (b[6] = (T) => j(+T.target.value, H.value.month))
            }, [
              (w(!0), x(W, null, oe(te.value, (T) => (w(), x("option", {
                key: T,
                value: T
              }, y(ke(Ut)(T)), 9, _u))), 128))
            ], 40, ju),
            m("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: Y.value > D.value,
              onClick: b[7] || (b[7] = (T) => A(1))
            }, " › ", 8, Nu)
          ]),
          m("div", {
            class: "ck-grid",
            onKeydown: g
          }, [
            (w(), x(W, null, oe(["ش", "ی", "د", "س", "چ", "پ", "ج"], (T) => m("small", { key: T }, y(T), 1)), 64)),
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
            }, y(ke(Ut)(T)), 9, Lu))), 128))
          ], 32),
          m("div", Bu, [
            m("button", {
              type: "button",
              disabled: !Q(R.value),
              onClick: b[8] || (b[8] = (T) => xe(R.value))
            }, " امروز", 8, Hu),
            e.required ? G("", !0) : (w(), x("button", {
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
    const n = e, l = gn(e, "modelValue"), i = t, s = el(), o = M(), r = M(), a = M(!1), u = M(""), c = M(-1), v = we(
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
    }), _ = we(() => R.value.flatMap(($) => $.rows)), D = ($) => v.value.includes($.value), z = ($) => $.disabled || !D($) && n.multiple && n.max != null && v.value.length >= n.max, H = we(() => _.value.filter(($) => !z($)));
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
        $.preventDefault(), a.value ? de(_.value[c.value]) : te();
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
      m("label", { for: ke(s) }, y(e.label), 9, qu),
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
          value: a.value ? u.value : e.multiple ? "" : k.value.get(l.value) ?? l.value ?? "",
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
        }, " × ", 8, Ju)) : G("", !0),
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
        }, " ⌄ ", 40, Gu)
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
          I.name ? (w(), x("strong", Zu, y(I.name), 1)) : G("", !0),
          (w(!0), x(W, null, oe(I.rows, (j) => (w(), x("div", {
            key: j.value,
            role: "option",
            id: ke(s) + "-opt" + j.index,
            "aria-selected": D(j),
            "aria-disabled": !!z(j),
            "data-active": c.value === j.index,
            onClick: (A) => de(j)
          }, [
            ne(y(j.label), 1),
            m("span", ec, y(D(j) ? "✓" : ""), 1)
          ], 8, Qu))), 128))
        ], 8, Yu))), 128)),
        _.value.length ? G("", !0) : (w(), x("p", tc, y(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Xu), [
        [ha, a.value]
      ]),
      e.multiple && v.value.length ? (w(), x("div", nc, [
        (w(!0), x(W, null, oe(v.value, (I) => (w(), x("span", {
          class: "pill",
          key: I
        }, [
          ne(y(k.value.get(I) ?? I), 1),
          m("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (k.value.get(I) ?? I),
            onClick: (j) => se(I)
          }, " × ", 8, lc)
        ]))), 128))
      ])) : G("", !0),
      e.multiple && e.max != null ? (w(), x("small", ic, y(v.value.length) + " از " + y(e.max) + " انتخاب شده", 1)) : G("", !0)
    ], 544));
  }
}, oc = ["id"], rc = ["aria-pressed", "onClick"], ac = { class: "pub-grid" }, uc = ["placeholder", "aria-label"], cc = { class: "pub-line" }, dc = { key: 0 }, fc = ["onClick", "aria-pressed"], vc = ["value"], hc = { key: 0 }, mc = { key: 0 }, pc = { key: 2 }, gc = { value: "" }, bc = ["value"], yc = { class: "pub-line" }, kc = ["aria-label"], wc = ["value"], xc = {
  key: 0,
  class: "pub-check"
}, Sc = ["onUpdate:modelValue"], Cc = ["value"], $c = { class: "pub-line" }, Tc = ["src"], Pc = ["onClick"], Vc = { key: 6 }, Ec = { class: "pub-line" }, Ac = ["onUpdate:modelValue", "aria-label"], Mc = { class: "pub-check" }, Oc = ["disabled"], Uc = ["href"], Ic = ["disabled"], Rc = {
  role: "status",
  "aria-live": "polite"
}, ro = /* @__PURE__ */ xt({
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
    }, s = M([]), o = M([]), r = M([]), a = M([]), u = M({}), c = M("page"), v = M("header"), d = M(!1), k = M(""), C = M(""), R = M(""), _ = M(""), D = M({}), z = M({}), H = {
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
      }, _.value = (h.tags || []).join("، ");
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
      if (!d.value) {
        d.value = !0, k.value = "";
        try {
          await g();
        } catch (h) {
          k.value = h.message;
        } finally {
          d.value = !1;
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
      t ? v.value = g : c.value = g, C.value = "", k.value = "", F();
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
        k.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const h = { ...u.value };
      delete h.label, !(g && !confirm(e.t("این مورد حذف شود؟", "Delete this entry?"))) && te(async () => {
        if (!t) {
          h.tags = _.value.split(/[,،]/).map((b) => b.trim()).filter(Boolean);
          for (const b of Object.keys(H))
            h[b] = D.value[b] ? (/* @__PURE__ */ new Date(
              D.value[b] + "T" + (z.value[b] || "00:00")
            )).toISOString() : null;
        }
        await Y(
          n + (h.id ? "/" + h.id : ""),
          g ? "DELETE" : h.id ? "PUT" : "POST",
          g ? { revision: h.revision } : h
        ), F(), await Q(), k.value = g ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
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
      m("summary", null, y(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      m("nav", null, [
        (w(!0), x(W, null, oe(t ? i : l, (b, T) => (w(), x("button", {
          "aria-pressed": T === (t ? v.value : c.value),
          onClick: (re) => de(String(T))
        }, y(b), 9, rc))), 256))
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
            }, y(e.t("＋ مورد جدید", "New entry")), 1),
            m("button", {
              class: "link",
              onClick: h[2] || (h[2] = (b) => te(Q))
            }, y(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !V.value.length && !d.value ? (w(), x("p", dc, y(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : G("", !0),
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
                m("bdi", null, y(b.label), 1),
                m("small", null, y(b.published ? b.start && Date.parse(b.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : b.end && Date.parse(b.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, fc)
            ]))), 128))
          ])
        ]),
        (w(), x("form", {
          onSubmit: h[24] || (h[24] = $e((b) => j(), ["prevent"])),
          key: u.value.id || c.value + v.value
        }, [
          m("label", null, [
            ne(y(e.t("عنوان", "Title")), 1),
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
              ne(y(e.t("نوع مقصد", "Destination type")), 1),
              ie(m("select", {
                name: "destination",
                "onUpdate:modelValue": h[4] || (h[4] = (b) => u.value.kind = b),
                onChange: h[5] || (h[5] = (b) => {
                  u.value.target = "", u.value.auto = !1;
                })
              }, [
                (w(), x(W, null, oe(l, (b, T) => m("option", { value: T }, y(b), 9, vc)), 64))
              ], 544), [
                [Ee, u.value.kind]
              ])
            ]),
            u.value.kind === "link" ? (w(), x("label", hc, [
              ne(y(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              ie(m("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": h[6] || (h[6] = (b) => u.value.target = b),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [Se, u.value.target]
              ])
            ])) : G("", !0)
          ], 64)) : (w(), x(W, { key: 1 }, [
            m("label", null, [
              ne(y(e.t(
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
              ne(y(e.t("پیوند بنر", "Banner URL")), 1),
              ie(m("input", {
                dir: "ltr",
                "onUpdate:modelValue": h[8] || (h[8] = (b) => u.value.link = b)
              }, null, 512), [
                [Se, u.value.link]
              ])
            ])) : (w(), x(W, { key: 1 }, [
              m("label", null, [
                ne(y(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                ie(m("textarea", {
                  "onUpdate:modelValue": h[9] || (h[9] = (b) => u.value.summary = b),
                  rows: "2"
                }, null, 512), [
                  [Se, u.value.summary]
                ])
              ]),
              m("label", null, [
                ne(y(e.t("متن", "Body")), 1),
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
                ne(y(e.t("نویسنده", "Author")), 1),
                ie(m("input", {
                  "onUpdate:modelValue": h[11] || (h[11] = (b) => u.value.author = b)
                }, null, 512), [
                  [Se, u.value.author]
                ])
              ]),
              m("label", null, [
                ne(y(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                ie(m("input", {
                  "onUpdate:modelValue": h[12] || (h[12] = (b) => _.value = b)
                }, null, 512), [
                  [Se, _.value]
                ])
              ])
            ], 64)) : G("", !0)
          ], 64)),
          t || c.value === "category" || c.value === "article" ? (w(), x("label", pc, [
            ne(y(t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic")), 1),
            ie(m("select", {
              name: "parent",
              "onUpdate:modelValue": h[13] || (h[13] = (b) => u.value.parent = b)
            }, [
              m("option", gc, y(e.t("ریشه", "Root")), 1),
              (w(!0), x(W, null, oe($.value, (b) => (w(), x("option", {
                value: b.id
              }, y(xe(b, $.value)), 9, bc))), 256))
            ], 512), [
              [Ee, u.value.parent]
            ])
          ])) : G("", !0),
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
              }, y(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? G("", !0) : (w(), kt(sc, {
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
          ], 64)) : G("", !0),
          t && !["group", "link"].includes(u.value.kind) ? (w(), x(W, { key: 4 }, [
            m("label", null, [
              ne(y(e.t("مقصد", "Destination")), 1),
              ie(m("select", {
                required: "",
                "onUpdate:modelValue": h[18] || (h[18] = (b) => u.value.target = b),
                name: "target"
              }, [
                h[26] || (h[26] = m("option", { value: "" }, "—", -1)),
                (w(!0), x(W, null, oe(I(u.value.kind), (b) => (w(), x("option", {
                  value: b.value
                }, y(b.label), 9, wc))), 256))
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
              ne(y(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : G("", !0)
          ], 64)) : G("", !0),
          !t && c.value === "collection" ? (w(), x(W, { key: 5 }, [
            (w(), x(W, null, oe(["category", "brand"], (b) => m("label", null, [
              ne(y(b === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              ie(m("select", {
                "onUpdate:modelValue": (T) => u.value[b] = T
              }, [
                h[27] || (h[27] = m("option", { value: "" }, "—", -1)),
                (w(!0), x(W, null, oe(I(b), (T) => (w(), x("option", {
                  value: T.value
                }, y(T.label), 9, Cc))), 256))
              ], 8, Sc), [
                [Ee, u.value[b]]
              ])
            ])), 64)),
            m("label", null, [
              ne(y(e.t(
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
          ], 64)) : G("", !0),
          (w(!0), x(W, null, oe(t ? ["image", "icon"] : c.value === "banner" ? ["image", "mobile"] : ["image"], (b) => (w(), x("div", $c, [
            u.value[b] ? (w(), x("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + u.value[b] + "?thumb=1",
              alt: ""
            }, null, 8, Tc)) : G("", !0),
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
            }, y(e.t("برداشتن", "Remove")), 9, Pc)) : G("", !0)
          ]))), 256)),
          m("label", null, [
            ne(y(e.t("ترتیب", "Position")), 1),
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
          t ? G("", !0) : (w(), x("details", Vc, [
            m("summary", null, y(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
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
            ne(y(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          m("button", { disabled: d.value }, y(e.t("ذخیره تغییرها", "Save entry")), 9, Oc),
          !t && u.value.id && u.value.published && c.value !== "banner" ? (w(), x("a", {
            key: 7,
            href: A(u.value),
            target: "_blank",
            rel: "noopener"
          }, y(e.t("مشاهده در فروشگاه", "Open storefront")), 9, Uc)) : G("", !0),
          u.value.id ? (w(), x("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: d.value,
            onClick: h[23] || (h[23] = (b) => j(!0))
          }, y(e.t("حذف مورد", "Delete entry")), 9, Ic)) : G("", !0),
          m("p", Rc, y(d.value ? e.t("در حال دریافت…", "Loading…") : k.value), 1)
        ], 32))
      ])
    ], 40, oc));
  }
}), Dc = (e) => () => q(ro, { t: e, module: "content" }), Fc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Dc
}, Symbol.toStringTag, { value: "Module" })), jc = (e) => {
  const t = M(!1);
  return () => q("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (n) => t.value = n.target.open
  }, [
    q("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? q(io, { t: e }) : null
  ]);
}, _c = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: jc
}, Symbol.toStringTag, { value: "Module" })), Nc = ["disabled"], Lc = { value: "" }, Bc = ["value"], Hc = { key: 0 }, Kc = ["disabled"], qc = { value: "" }, Wc = ["value"], zc = { key: 1 }, Jc = ["disabled"], Gc = ["disabled"], Xc = { role: "status" }, Yc = /* @__PURE__ */ xt({
  __name: "Locations",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = M(!1), n = M([]), l = M([]), i = M([]), s = M(""), o = M(""), r = M(""), a = M("");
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
        t.value = !0, a.value = "";
        try {
          if (v) {
            const d = r.value.trim();
            if (!d) throw Error();
            const k = { name: d, countryId: s.value };
            s.value ? o.value ? await u("City", { ...k, provinceId: o.value }) : o.value = (await u("Province", k)).id : s.value = (await u("Country", { name: d })).id, r.value = "";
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
    return (v, d) => (w(), x("details", {
      id: "locations",
      class: "tax",
      onToggle: d[6] || (d[6] = (k) => k.target.open && c())
    }, [
      m("summary", null, y(e.t("کشور، استان و شهر", "Address locations")), 1),
      m("form", {
        onSubmit: d[5] || (d[5] = $e((k) => c(!0), ["prevent"]))
      }, [
        m("label", null, [
          ne(y(e.t("کشور", "Country")), 1),
          ie(m("select", {
            disabled: t.value,
            "onUpdate:modelValue": d[0] || (d[0] = (k) => s.value = k),
            onChange: d[1] || (d[1] = (k) => {
              o.value = "", c();
            })
          }, [
            m("option", Lc, y(e.t("کشور جدید", "New country")), 1),
            (w(!0), x(W, null, oe(n.value, (k) => (w(), x("option", {
              key: k.id,
              value: k.id
            }, y(k.name), 9, Bc))), 128))
          ], 40, Nc), [
            [Ee, s.value]
          ])
        ]),
        s.value ? (w(), x("label", Hc, [
          ne(y(e.t("استان", "Province")), 1),
          ie(m("select", {
            disabled: t.value,
            "onUpdate:modelValue": d[2] || (d[2] = (k) => o.value = k),
            onChange: d[3] || (d[3] = (k) => c())
          }, [
            m("option", qc, y(e.t("استان جدید", "New province")), 1),
            (w(!0), x(W, null, oe(l.value, (k) => (w(), x("option", {
              key: k.id,
              value: k.id
            }, y(k.name), 9, Wc))), 128))
          ], 40, Kc), [
            [Ee, o.value]
          ])
        ])) : G("", !0),
        i.value.length ? (w(), x("p", zc, y(i.value.map((k) => k.name).join("، ")), 1)) : G("", !0),
        m("label", null, [
          ne(y(o.value ? e.t("نام شهر", "City name") : s.value ? e.t("نام استان", "Province name") : e.t("نام کشور", "Country name")), 1),
          ie(m("input", {
            required: "",
            maxlength: "100",
            "onUpdate:modelValue": d[4] || (d[4] = (k) => r.value = k),
            disabled: t.value
          }, null, 8, Jc), [
            [Se, r.value]
          ])
        ]),
        m("button", { disabled: t.value }, y(e.t("ثبت موقعیت", "Save location")), 9, Gc),
        m("p", Xc, y(a.value), 1)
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
  const t = M(), n = M([]), l = M([]), i = M(""), s = M(), o = M(""), r = M(!1);
  async function a() {
    const v = await fetch("/api/v1/catalog/variants");
    if (!v.ok) throw Error();
    const d = await v.json();
    n.value = d.rows, l.value = d.units;
  }
  a().catch(() => o.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function u(v) {
    v.preventDefault();
    const d = s.value;
    if (!d || r.value) return;
    const k = new FormData(v.target), C = (_) => k.get(_) === "" ? null : Number(k.get(_)), R = {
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
    r.value = !0;
    try {
      const _ = await fetch("/api/v1/catalog/variants/" + d.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(R) });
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
    const d = v.item, k = (D, z, H, F = "number", Y = {}) => q("label", [D, q("input", { type: F, name: z, value: H, dir: "ltr", min: 0, step: "any", ...Y })]), C = (D, z, H) => q("label", [D, q("select", { name: z, value: (H == null ? void 0 : H.id) || "" }, [q("option", { value: "" }, "—"), ...l.value.map((F) => q("option", { value: F.id }, F.title))])]), R = (D, z, H) => q("label", { class: "check" }, [q("input", { type: "checkbox", name: D, checked: H }), z]);
    return q("form", { key: d.id, onSubmit: u }, [
      q("h2", d.title),
      q("div", { class: "gallery" }, (t.value ?? ((_ = v.images) == null ? void 0 : _.map((D) => D.url)) ?? []).map((D, z, H) => q("div", { key: D }, [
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
      q("button", { disabled: r.value }, e("ذخیره تغییرات", "Save changes")),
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
}, Symbol.toStringTag, { value: "Module" })), sd = { id: "reviews" }, od = ["disabled"], rd = { role: "status" }, ad = {
  dir: "auto",
  style: { "overflow-wrap": "anywhere" }
}, ud = ["disabled", "onClick"], cd = ["disabled", "onClick"], dd = /* @__PURE__ */ xt({
  __name: "Reviews",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = M([]), n = M([]), l = M(!1), i = M("");
    async function s(o = "", r = !1) {
      if (!l.value) {
        l.value = !0, i.value = "";
        try {
          const a = "/checkout/api/moderation";
          if (o && !(await fetch(a + "/" + o, {
            method: "PUT",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify({ approve: r })
          })).ok)
            throw Error();
          const u = await fetch(a);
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
    return (o, r) => (w(), x("section", sd, [
      m("h2", null, y(e.t("بررسی دیدگاه‌ها", "Review moderation")), 1),
      m("button", {
        disabled: l.value,
        onClick: r[0] || (r[0] = (a) => s())
      }, y(e.t("دریافت دیدگاه‌ها", "Load pending reviews")), 9, od),
      m("p", rd, y(i.value), 1),
      (w(!0), x(W, null, oe(t.value, (a, u) => {
        var c, v;
        return w(), x("div", {
          key: a.id
        }, [
          m("b", null, y((c = n.value[u]) == null ? void 0 : c.name) + " · " + y((v = n.value[u]) == null ? void 0 : v.code) + " · " + y("★".repeat(a.stars)), 1),
          m("p", ad, y(a.text), 1),
          m("button", {
            disabled: l.value,
            onClick: (d) => s(a.id, !0)
          }, y(e.t("انتشار", "Publish")), 9, ud),
          m("button", {
            disabled: l.value,
            onClick: (d) => s(a.id, !1)
          }, y(e.t("رد", "Decline")), 9, cd)
        ]);
      }), 128))
    ]));
  }
}), fd = (e) => () => q(dd, { t: e }), vd = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: fd
}, Symbol.toStringTag, { value: "Module" })), hd = ["disabled", "aria-pressed", "onClick"], md = {
  key: 0,
  role: "alert"
}, pd = {
  key: 1,
  role: "status"
}, gd = ["inert"], bd = ["aria-pressed", "onClick"], yd = { key: 0 }, kd = { value: "" }, wd = ["disabled", "value"], xd = {
  key: 1,
  class: "pair"
}, Sd = {
  key: 0,
  class: "tax-asset"
}, Cd = {
  key: 1,
  class: "tax-asset"
}, $d = ["value"], Td = { key: 0 }, Pd = { key: 1 }, Vd = ["aria-pressed", "onClick"], Ed = { key: 0 }, Ad = ["value"], Md = { key: 0 }, Od = { key: 1 }, Ud = ["value"], Id = ["onUpdate:modelValue"], Rd = ["value"], Dd = ["onUpdate:modelValue", "inputmode"], Fd = /* @__PURE__ */ xt({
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
    ], l = M("category"), i = M([]), s = M([]), o = M(), r = M(""), a = M(!1), u = M(""), c = M(""), v = M(!1), d = M([]), k = M(), C = M(), R = M(""), _ = M(""), D = we(() => {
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
        l.value = j, o.value = void 0, k.value = void 0, C.value = void 0, await Q(), j === "group" && await $("");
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
      d.value = A, _.value = j, k.value = void 0, C.value = void 0;
    }
    function V(j) {
      te(async () => {
        const A = await Y("groups/" + j.id);
        k.value = j, C.value = A;
      });
    }
    function I() {
      te(async () => {
        const j = C.value, A = Object.fromEntries(
          Object.entries(j.values).filter(([, g]) => g == null ? void 0 : g.trim())
        );
        await Y("groups/" + k.value.id, "PUT", {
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
      m("summary", null, y(e.t(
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
        }, y(h), 9, hd)), 64))
      ]),
      c.value ? (w(), x("p", md, y(c.value), 1)) : G("", !0),
      u.value ? (w(), x("p", pd, y(u.value), 1)) : G("", !0),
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
            }, y(e.t("افزودن", "Add")), 1),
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
                  }, y(g.name), 9, bd)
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
            l.value === "category" ? (w(), x("label", yd, [
              ne(y(e.t("والد", "Parent")), 1),
              ie(m("select", {
                "onUpdate:modelValue": A[4] || (A[4] = (g) => o.value.parent = g)
              }, [
                m("option", kd, y(e.t("ریشه", "Root")), 1),
                (w(!0), x(W, null, oe(D.value, (g) => (w(), x("option", {
                  key: g.id,
                  disabled: g.id === o.value.id,
                  value: g.id
                }, y(g.name), 9, wd))), 128))
              ], 512), [
                [Ee, o.value.parent]
              ])
            ])) : G("", !0),
            l.value !== "attribute" ? (w(), x("div", xd, [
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
              o.value.image ? (w(), x("small", Sd, "media/taxonomy/" + y(o.value.image) + ".webp", 1)) : G("", !0),
              o.value.icon ? (w(), x("small", Cd, "media/icons/" + y(o.value.icon) + ".webp", 1)) : G("", !0)
            ])) : (w(), x(W, { key: 2 }, [
              m("label", null, [
                ne(y(e.t("نوع مقدار", "Value type")), 1),
                ie(m("select", {
                  "onUpdate:modelValue": A[9] || (A[9] = (g) => o.value.type = g)
                }, [
                  (w(), x(W, null, oe(n, ([g, h]) => m("option", {
                    key: g,
                    value: g
                  }, y(h), 9, $d)), 64))
                ], 512), [
                  [Ee, o.value.type]
                ])
              ]),
              o.value.type === "choice" ? (w(), x("label", Td, [
                ne(y(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                ie(m("textarea", {
                  required: "",
                  rows: "4",
                  "onUpdate:modelValue": A[10] || (A[10] = (g) => r.value = g)
                }, null, 512), [
                  [Se, r.value]
                ])
              ])) : G("", !0)
            ], 64)),
            m("button", null, y(e.t("ذخیره", "Save")), 1),
            o.value.id ? (w(), x("button", {
              key: 3,
              type: "button",
              class: "link",
              onClick: xe
            }, y(e.t("حذف", "Delete")), 1)) : G("", !0)
          ], 32)) : (w(), x("p", Pd, y(e.t(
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
              m("button", null, y(e.t("جست‌وجو", "Find")), 1)
            ], 32),
            m("ul", null, [
              (w(!0), x(W, null, oe(d.value, (g) => {
                var h;
                return w(), x("li", {
                  key: g.id
                }, [
                  m("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": g.id === ((h = k.value) == null ? void 0 : h.id),
                    onClick: (b) => V(g)
                  }, y(g.name) + " · " + y(g.id), 9, Vd)
                ]);
              }), 128))
            ]),
            d.value.length ? G("", !0) : (w(), x("p", Ed, y(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
            _.value ? (w(), x("button", {
              key: 1,
              class: "link",
              onClick: A[13] || (A[13] = (g) => te(() => $("")))
            }, y(e.t("از ابتدا", "First page")), 1)) : G("", !0),
            d.value.length === 50 ? (w(), x("button", {
              key: 2,
              onClick: A[14] || (A[14] = (g) => te(() => $(d.value.at(-1).id)))
            }, y(e.t("ادامه", "More")), 1)) : G("", !0)
          ]),
          C.value && k.value ? (w(), x("form", {
            key: 0,
            onSubmit: $e(I, ["prevent"])
          }, [
            m("h2", null, y(k.value.name), 1),
            m("label", null, [
              ne(y(e.t("برند", "Brand")), 1),
              ie(m("select", {
                "onUpdate:modelValue": A[15] || (A[15] = (g) => C.value.brand = g)
              }, [
                A[19] || (A[19] = m("option", { value: "" }, "—", -1)),
                (w(!0), x(W, null, oe(z.value, (g) => (w(), x("option", {
                  key: g.id,
                  value: g.id
                }, y(g.name), 9, Ad))), 128))
              ], 512), [
                [Ee, C.value.brand]
              ])
            ]),
            D.value.length ? (w(), x("fieldset", Md, [
              m("legend", null, y(e.t("دسته‌ها", "Categories")), 1),
              (w(!0), x(W, null, oe(D.value, (g) => (w(), kt(Mn, {
                key: g.id,
                value: g.id,
                modelValue: C.value.categories,
                "onUpdate:modelValue": A[16] || (A[16] = (h) => C.value.categories = h)
              }, {
                default: Pt(() => [
                  ne(y(g.name), 1)
                ]),
                _: 2
              }, 1032, ["value", "modelValue"]))), 128))
            ])) : G("", !0),
            C.value.categories.length > 1 ? (w(), x("label", Od, [
              ne(y(e.t("دستهٔ اصلی", "Primary category")), 1),
              ie(m("select", {
                required: "",
                "onUpdate:modelValue": A[17] || (A[17] = (g) => C.value.primary = g)
              }, [
                (w(!0), x(W, null, oe(D.value.filter(
                  (g) => C.value.categories.includes(g.id)
                ), (g) => (w(), x("option", {
                  key: g.id,
                  value: g.id
                }, y(g.name), 9, Ud))), 128))
              ], 512), [
                [Ee, C.value.primary]
              ])
            ])) : G("", !0),
            (w(!0), x(W, null, oe(H.value, (g) => (w(), x("label", {
              key: g.id
            }, [
              ne(y(g.name) + " ", 1),
              g.type === "choice" || g.type === "boolean" ? ie((w(), x("select", {
                key: 0,
                "onUpdate:modelValue": (h) => C.value.values[g.id] = h
              }, [
                A[20] || (A[20] = m("option", { value: "" }, "—", -1)),
                (w(!0), x(W, null, oe(g.type === "choice" ? g.options : ["true", "false"], (h) => (w(), x("option", {
                  key: h,
                  value: h
                }, y(g.type === "boolean" ? h === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : h), 9, Rd))), 128))
              ], 8, Id)), [
                [Ee, C.value.values[g.id]]
              ]) : ie((w(), x("input", {
                key: 1,
                "onUpdate:modelValue": (h) => C.value.values[g.id] = h,
                inputmode: g.type === "number" ? "decimal" : "text",
                maxlength: "300"
              }, null, 8, Dd)), [
                [Se, C.value.values[g.id]]
              ])
            ]))), 128)),
            m("button", null, y(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
          ], 32)) : G("", !0)
        ], 64))
      ], 8, gd)) : G("", !0)
    ], 32));
  }
}), jd = (e) => () => q(Fd, { t: e }), _d = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: jd
}, Symbol.toStringTag, { value: "Module" })), Nd = { class: "home-editor" }, Ld = ["disabled"], Bd = ["onUpdate:modelValue"], Hd = ["onUpdate:modelValue"], Kd = { key: 0 }, qd = ["onUpdate:modelValue", "required"], Wd = { value: "" }, zd = ["value"], Jd = ["value"], Gd = ["disabled", "onClick"], Xd = ["disabled", "onClick"], Yd = ["onClick"], Zd = ["disabled", "onClick"], Qd = ["onClick"], ef = ["value"], tf = ["disabled"], nf = { role: "status" }, lf = ["disabled"], qi = "/api/v1/themes/home", sf = /* @__PURE__ */ xt({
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
      const d = n.value.sections;
      d.splice(c + v, 0, d.splice(c, 1)[0]);
    }
    return pn(r), (c, v) => (w(), x("details", Nd, [
      m("summary", null, y(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      m("p", null, y(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      n.value ? (w(), x("form", {
        key: 0,
        onSubmit: $e(a, ["prevent"])
      }, [
        m("fieldset", { disabled: o.value }, [
          (w(!0), x(W, null, oe(n.value.sections, (d, k) => (w(), x("div", {
            key: k,
            class: "section-row"
          }, [
            m("strong", null, y(k + 1) + " · " + y(t[d.kind]), 1),
            m("label", null, [
              ne(y(e.t("عنوان دلخواه", "Heading")), 1),
              ie(m("input", {
                "onUpdate:modelValue": (C) => d.heading = C,
                maxlength: "90"
              }, null, 8, Bd), [
                [Se, d.heading]
              ])
            ]),
            m("label", null, [
              ne(y(d.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              ie(m("input", {
                type: "number",
                "onUpdate:modelValue": (C) => d.limit = C,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, Hd), [
                [
                  Se,
                  d.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(d.kind) ? (w(), x("label", Kd, [
              ne(y(e.t("منبع", "Source")) + " ", 1),
              ie(m("select", {
                "onUpdate:modelValue": (C) => d.target = C,
                required: d.kind === "showcase"
              }, [
                m("option", Wd, y(d.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                (w(!0), x(W, null, oe(l.value.filter(
                  (C) => C.kind === (d.kind === "showcase" ? "collection" : d.kind)
                ), (C) => (w(), x("option", {
                  key: C.id,
                  value: C.id
                }, y(C.title), 9, zd))), 128)),
                d.target && !l.value.some((C) => C.id === d.target) ? (w(), x("option", {
                  key: 0,
                  value: d.target,
                  disabled: ""
                }, y(e.t("حذف شده", "Deleted")), 9, Jd)) : G("", !0)
              ], 8, qd), [
                [Ee, d.target]
              ])
            ])) : G("", !0),
            m("nav", null, [
              m("button", {
                class: "link",
                type: "button",
                disabled: !k,
                onClick: (C) => u(k, -1)
              }, y(e.t("بالاتر", "Up")), 9, Gd),
              m("button", {
                class: "link",
                type: "button",
                disabled: k === n.value.sections.length - 1,
                onClick: (C) => u(k, 1)
              }, y(e.t("پایین‌تر", "Down")), 9, Xd),
              d.kind !== "products" ? (w(), x(W, { key: 0 }, [
                m("button", {
                  class: "link",
                  type: "button",
                  onClick: (C) => d.hidden = !d.hidden
                }, y(d.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, Yd),
                m("button", {
                  class: "link",
                  type: "button",
                  disabled: n.value.sections.length >= 16,
                  onClick: (C) => n.value.sections.splice(k + 1, 0, { ...d })
                }, y(e.t("تکثیر", "Duplicate")), 9, Zd),
                m("button", {
                  class: "link",
                  type: "button",
                  onClick: (C) => n.value.sections.splice(k, 1)
                }, y(e.t("حذف", "Delete")), 9, Qd)
              ], 64)) : G("", !0)
            ])
          ]))), 128)),
          m("label", null, [
            ne(y(e.t("بخش جدید", "New section")), 1),
            ie(m("select", {
              "onUpdate:modelValue": v[0] || (v[0] = (d) => i.value = d)
            }, [
              (w(!0), x(W, null, oe(Object.keys(t).filter((d) => d !== "products"), (d) => (w(), x("option", {
                key: d,
                value: d
              }, y(t[d]), 9, ef))), 128))
            ], 512), [
              [Ee, i.value]
            ])
          ]),
          m("nav", null, [
            m("button", {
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
            }, y(e.t("افزودن بخش", "Add section")), 9, tf),
            m("button", null, y(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, Ld)
      ], 32)) : G("", !0),
      m("p", nf, y(s.value), 1),
      m("button", {
        type: "button",
        disabled: o.value,
        class: "link",
        onClick: r
      }, y(e.t("بازخوانی", "Reload")), 9, lf)
    ]));
  }
}), of = { class: "theme-panel" }, rf = ["disabled"], af = { role: "status" }, uf = { key: 0 }, cf = ["href"], df = ["disabled"], ff = ["disabled", "onClick"], Wi = "/api/v1/themes", vf = /* @__PURE__ */ xt({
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
            const d = await fetch(Wi + u, {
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
    function a() {
      var c, v;
      const u = (v = (c = i.value) == null ? void 0 : c.files) == null ? void 0 : v[0];
      u && r("", u);
    }
    return pn(() => r()), (u, c) => (w(), x("div", of, [
      ue(sf, { t: e.t }, null, 8, ["t"]),
      m("form", {
        onSubmit: $e(a, ["prevent"])
      }, [
        m("label", null, [
          ne(y(e.t(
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
        m("button", { disabled: n.value }, y(e.t("نصب قالب", "Install theme")), 9, rf)
      ], 32),
      m("p", af, y(l.value), 1),
      t.value ? (w(!0), x(W, { key: 0 }, oe(s.value, (v) => (w(), x("div", {
        class: "theme-version",
        key: v.id
      }, [
        m("strong", null, [
          m("bdi", null, y(v.name), 1),
          c[2] || (c[2] = ne()),
          m("bdi", null, y(v.version), 1)
        ]),
        t.value.active === v.id ? (w(), x("small", uf, y(e.t("فعال", "Active")), 1)) : G("", !0),
        m("a", {
          href: "/?theme_preview=" + v.id,
          target: "_blank",
          rel: "noopener"
        }, y(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, cf),
        t.value.previous === v.id ? (w(), x("button", {
          key: 1,
          class: "link",
          disabled: n.value,
          onClick: c[0] || (c[0] = (d) => r("/rollback"))
        }, y(e.t("بازگشت به این نسخه", "Restore this version")), 9, df)) : t.value.active !== v.id ? (w(), x("button", {
          key: 2,
          disabled: n.value,
          onClick: (d) => r("/" + v.id + "/activate")
        }, y(e.t("فعال‌سازی", "Activate")), 9, ff)) : G("", !0)
      ]))), 128)) : n.value ? G("", !0) : (w(), x("button", {
        key: 1,
        onClick: c[1] || (c[1] = (v) => r())
      }, y(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), hf = (e) => {
  const t = M(!1);
  return () => q("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (n) => t.value = n.target.open
  }, [
    q("summary", e("قالب فروشگاه", "Themes")),
    t.value ? q(vf, { t: e }) : null
  ]);
}, mf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: hf
}, Symbol.toStringTag, { value: "Module" })), pf = /* @__PURE__ */ Object.assign({ "./pages/content.ts": Fc, "./pages/library.ts": _c, "./pages/locations.ts": Qc, "./pages/navigation.ts": td, "./pages/products.ts": id, "./pages/reviews.ts": vd, "./pages/taxonomy.ts": _d, "./pages/themes.ts": mf });
function gf(e, t) {
  const n = [], l = [];
  for (const i of e) {
    const s = pf["./pages/" + i + ".ts"];
    if (!s) continue;
    (s.placement === "after" ? l : n).push(s.default(t));
  }
  return { before: n, after: l };
}
const { mode: ao, unit: bf, name: yf } = document.body.dataset, Tt = ao === "setup", at = ao === "admin", Rl = M(document.documentElement.lang), ce = (e, t) => Rl.value === "fa" ? e : t, on = M(""), qn = M(!1), uo = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), Ot = M([uo()]), Wn = M(bf || "IRT");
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
function kf(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (at) {
    const n = Ot.value.map((l, i) => ({ Color: t.get("color" + i), Size: t.get("size" + i), Stock: Number(t.get("stock" + i)), Price: Number(t.get("price" + i)) * (Wn.value === "IRT" ? 10 : 1) }));
    return Dl("/api/v1/products", { Name: t.get("Name"), Items: n });
  }
  Dl(Tt ? "/setup" : "/login", Object.fromEntries(t));
}
function kl(e, t, n, l, i) {
  return q("label", [e, q("select", { name: t, value: l, onChange: (s) => i(s.target.value) }, n.map(([s, o]) => q("option", { value: s }, o)))]);
}
const wf = () => Wn.value === "IRT" ? ce("تومان", "Toman") : ce("ریال", "Rial");
var Ji, Gi;
const co = new Set((Gi = (Ji = document.getElementById("app")) == null ? void 0 : Ji.dataset.pages) == null ? void 0 : Gi.trim().split(/\s+/));
Da({ setup() {
  const e = gf(co, ce);
  return () => [...e.before.map((t) => t()), q("form", { onSubmit: kf }, [
    q("small", Tt ? "CARVANAK   /   01" : yf),
    q("h1", at ? ce("افزودن کالا", "New product") : Tt ? ce("فروشگاه‌تان را بسازید", "Create your store") : ce("ورود مدیر", "Admin sign in")),
    ...Tt ? [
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
        q("div", { class: "pair" }, [lt(ce("قیمت", "Price") + " (" + wf() + ")", "price" + n, "number", { min: 1 }), lt(ce("موجودی", "Stock"), "stock" + n, "number", { min: 0 })])
      ])),
      q("button", { type: "button", class: "link", disabled: Ot.value.length >= 100, onClick: () => Ot.value.push(uo()) }, ce("+ افزودن تنوع", "+ Add variant")),
      Ot.value.length > 1 ? q("button", { type: "button", class: "link", onClick: () => Ot.value.pop() }, ce("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [lt(ce("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), lt(Tt ? ce("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : ce("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: Tt ? "new-password" : "current-password" })],
    on.value ? q("span", { role: "alert" }, on.value) : null,
    q("button", { disabled: qn.value }, qn.value ? "…" : at ? ce("انتشار کالا", "Publish product") : Tt ? ce("ساخت فروشگاه", "Create store") : ce("ورود", "Sign in")),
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
