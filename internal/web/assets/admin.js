/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Bn(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const l of e.split(",")) t[l] = 1;
  return (l) => l in t;
}
const Ge = {}, El = [], Ht = () => {
}, ms = () => !1, Xa = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), zn = (e) => e.startsWith("onUpdate:"), yt = Object.assign, Wn = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, qo = Object.prototype.hasOwnProperty, Ye = (e, t) => qo.call(e, t), Ae = Array.isArray, Ol = (e) => ua(e) === "[object Map]", Bl = (e) => ua(e) === "[object Set]", yi = (e) => ua(e) === "[object Date]", Ne = (e) => typeof e == "function", st = (e) => typeof e == "string", Lt = (e) => typeof e == "symbol", et = (e) => e !== null && typeof e == "object", hs = (e) => (et(e) || Ne(e)) && Ne(e.then) && Ne(e.catch), ys = Object.prototype.toString, ua = (e) => ys.call(e), Fo = (e) => ua(e).slice(8, -1), ps = (e) => ua(e) === "[object Object]", Hn = (e) => st(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Gl = /* @__PURE__ */ Bn(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Ya = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((l) => t[l] || (t[l] = e(l)));
}, Bo = /-\w/g, Ot = Ya(
  (e) => e.replace(Bo, (t) => t.slice(1).toUpperCase())
), zo = /\B([A-Z])/g, il = Ya(
  (e) => e.replace(zo, "-$1").toLowerCase()
), Qa = Ya((e) => e.charAt(0).toUpperCase() + e.slice(1)), rn = Ya(
  (e) => e ? `on${Qa(e)}` : ""
), Tt = (e, t) => !Object.is(e, t), wa = (e, ...t) => {
  for (let l = 0; l < e.length; l++)
    e[l](...t);
}, gs = (e, t, l, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: l
  });
}, Pa = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let pi;
const Za = () => pi || (pi = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function rl(e) {
  if (Ae(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
      const n = e[l], a = st(n) ? Jo(n) : rl(n);
      if (a)
        for (const i in a)
          t[i] = a[i];
    }
    return t;
  } else if (st(e) || et(e))
    return e;
}
const Wo = /;(?![^(]*\))/g, Ho = /:([^]+)/, Ko = /\/\*[^]*?\*\//g;
function Jo(e) {
  const t = {};
  return e.replace(Ko, "").split(Wo).forEach((l) => {
    if (l) {
      const n = l.split(Ho);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function nt(e) {
  let t = "";
  if (st(e))
    t = e;
  else if (Ae(e))
    for (let l = 0; l < e.length; l++) {
      const n = nt(e[l]);
      n && (t += n + " ");
    }
  else if (et(e))
    for (const l in e)
      e[l] && (t += l + " ");
  return t.trim();
}
const Go = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Xo = /* @__PURE__ */ Bn(Go);
function bs(e) {
  return !!e || e === "";
}
function Yo(e, t) {
  if (e.length !== t.length) return !1;
  let l = !0;
  for (let n = 0; l && n < e.length; n++)
    l = Sl(e[n], t[n]);
  return l;
}
function Sl(e, t) {
  if (e === t) return !0;
  let l = yi(e), n = yi(t);
  if (l || n)
    return l && n ? e.getTime() === t.getTime() : !1;
  if (l = Lt(e), n = Lt(t), l || n)
    return e === t;
  if (l = Ae(e), n = Ae(t), l || n)
    return l && n ? Yo(e, t) : !1;
  if (l = et(e), n = et(t), l || n) {
    if (!l || !n)
      return !1;
    const a = Object.keys(e).length, i = Object.keys(t).length;
    if (a !== i)
      return !1;
    for (const s in e) {
      const o = e.hasOwnProperty(s), d = t.hasOwnProperty(s);
      if (o && !d || !o && d || !Sl(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Kn(e, t) {
  return e.findIndex((l) => Sl(l, t));
}
const ks = (e) => !!(e && e.__v_isRef === !0), f = (e) => st(e) ? e : e == null ? "" : Ae(e) || et(e) && (e.toString === ys || !Ne(e.toString)) ? ks(e) ? f(e.value) : JSON.stringify(e, ws, 2) : String(e), ws = (e, t) => ks(t) ? ws(e, t.value) : Ol(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [n, a], i) => (l[dn(n, i) + " =>"] = a, l),
    {}
  )
} : Bl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => dn(l))
} : Lt(t) ? dn(t) : et(t) && !Ae(t) && !ps(t) ? String(t) : t, dn = (e, t = "") => {
  var l;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Lt(e) ? `Symbol(${(l = e.description) != null ? l : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Pt;
class Qo {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = Pt, !t && Pt && (this.index = (Pt.scopes || (Pt.scopes = [])).push(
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
      const l = Pt;
      try {
        return Pt = this, t();
      } finally {
        Pt = l;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Pt, Pt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (Pt = this.prevScope, this.prevScope = void 0);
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
function Zo() {
  return Pt;
}
let tt;
const cn = /* @__PURE__ */ new WeakSet();
class Cs {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Pt && Pt.active && Pt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, cn.has(this) && (cn.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ss(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, gi(this), xs(this);
    const t = tt, l = Dt;
    tt = this, Dt = !0;
    try {
      return this.fn();
    } finally {
      Vs(this), tt = t, Dt = l, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Xn(t);
      this.deps = this.depsTail = void 0, gi(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? cn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    $n(this) && this.run();
  }
  get dirty() {
    return $n(this);
  }
}
let $s = 0, Xl, Yl;
function Ss(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Yl, Yl = e;
    return;
  }
  e.next = Xl, Xl = e;
}
function Jn() {
  $s++;
}
function Gn() {
  if (--$s > 0)
    return;
  if (Yl) {
    let t = Yl;
    for (Yl = void 0; t; ) {
      const l = t.next;
      t.next = void 0, t.flags &= -9, t = l;
    }
  }
  let e;
  for (; Xl; ) {
    let t = Xl;
    for (Xl = void 0; t; ) {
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
function xs(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Vs(e) {
  let t, l = e.depsTail, n = l;
  for (; n; ) {
    const a = n.prevDep;
    n.version === -1 ? (n === l && (l = a), Xn(n), _o(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = a;
  }
  e.deps = t, e.depsTail = l;
}
function $n(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Is(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Is(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === la) || (e.globalVersion = la, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !$n(e))))
    return;
  e.flags |= 2;
  const t = e.dep, l = tt, n = Dt;
  tt = e, Dt = !0;
  try {
    xs(e);
    const a = e.fn(e._value);
    (t.version === 0 || Tt(a, e._value)) && (e.flags |= 128, e._value = a, t.version++);
  } catch (a) {
    throw t.version++, a;
  } finally {
    tt = l, Dt = n, Vs(e), e.flags &= -3;
  }
}
function Xn(e, t = !1) {
  const { dep: l, prevSub: n, nextSub: a } = e;
  if (n && (n.nextSub = a, e.prevSub = void 0), a && (a.prevSub = n, e.nextSub = void 0), l.subs === e && (l.subs = n, !n && l.computed)) {
    l.computed.flags &= -5;
    for (let i = l.computed.deps; i; i = i.nextDep)
      Xn(i, !0);
  }
  !t && !--l.sc && l.map && l.map.delete(l.key);
}
function _o(e) {
  const { prevDep: t, nextDep: l } = e;
  t && (t.nextDep = l, e.prevDep = void 0), l && (l.prevDep = t, e.nextDep = void 0);
}
let Dt = !0;
const Ps = [];
function ll() {
  Ps.push(Dt), Dt = !1;
}
function al() {
  const e = Ps.pop();
  Dt = e === void 0 ? !0 : e;
}
function gi(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const l = tt;
    tt = void 0;
    try {
      t();
    } finally {
      tt = l;
    }
  }
}
let la = 0;
class eu {
  constructor(t, l) {
    this.sub = t, this.dep = l, this.version = l.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class _a {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!tt || !Dt || tt === this.computed)
      return;
    let l = this.activeLink;
    if (l === void 0 || l.sub !== tt)
      l = this.activeLink = new eu(tt, this), tt.deps ? (l.prevDep = tt.depsTail, tt.depsTail.nextDep = l, tt.depsTail = l) : tt.deps = tt.depsTail = l, Ts(l);
    else if (l.version === -1 && (l.version = this.version, l.nextDep)) {
      const n = l.nextDep;
      n.prevDep = l.prevDep, l.prevDep && (l.prevDep.nextDep = n), l.prevDep = tt.depsTail, l.nextDep = void 0, tt.depsTail.nextDep = l, tt.depsTail = l, tt.deps === l && (tt.deps = n);
    }
    return l;
  }
  trigger(t) {
    this.version++, la++, this.notify(t);
  }
  notify(t) {
    Jn();
    try {
      for (let l = this.subs; l; l = l.prevSub)
        l.sub.notify() && l.sub.dep.notify();
    } finally {
      Gn();
    }
  }
}
function Ts(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        Ts(n);
    }
    const l = e.dep.subs;
    l !== e && (e.prevSub = l, l && (l.nextSub = e)), e.dep.subs = e;
  }
}
const Sn = /* @__PURE__ */ new WeakMap(), Cl = Symbol(
  ""
), xn = Symbol(
  ""
), aa = Symbol(
  ""
);
function bt(e, t, l) {
  if (Dt && tt) {
    let n = Sn.get(e);
    n || Sn.set(e, n = /* @__PURE__ */ new Map());
    let a = n.get(l);
    a || (n.set(l, a = new _a()), a.map = n, a.key = l), a.track();
  }
}
function _t(e, t, l, n, a, i) {
  const s = Sn.get(e);
  if (!s) {
    la++;
    return;
  }
  const o = (d) => {
    d && d.trigger();
  };
  if (Jn(), t === "clear")
    s.forEach(o);
  else {
    const d = Ae(e), r = d && Hn(l);
    if (d && l === "length") {
      const c = Number(n);
      s.forEach((h, y) => {
        (y === "length" || y === aa || !Lt(y) && y >= c) && o(h);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), r && o(s.get(aa)), t) {
        case "add":
          d ? r && o(s.get("length")) : (o(s.get(Cl)), Ol(e) && o(s.get(xn)));
          break;
        case "delete":
          d || (o(s.get(Cl)), Ol(e) && o(s.get(xn)));
          break;
        case "set":
          Ol(e) && o(s.get(Cl));
          break;
      }
  }
  Gn();
}
function Pl(e) {
  const t = Xe(e);
  return t === e ? t : (bt(t, "iterate", aa), Rt(e) ? t : t.map(vt));
}
function en(e) {
  return bt(e = Xe(e), "iterate", aa), e;
}
const tu = {
  __proto__: null,
  [Symbol.iterator]() {
    return fn(this, Symbol.iterator, vt);
  },
  concat(...e) {
    return Pl(this).concat(
      ...e.map((t) => Ae(t) ? Pl(t) : t)
    );
  },
  entries() {
    return fn(this, "entries", (e) => (e[1] = vt(e[1]), e));
  },
  every(e, t) {
    return Yt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Yt(this, "filter", e, t, (l) => l.map(vt), arguments);
  },
  find(e, t) {
    return Yt(this, "find", e, t, vt, arguments);
  },
  findIndex(e, t) {
    return Yt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Yt(this, "findLast", e, t, vt, arguments);
  },
  findLastIndex(e, t) {
    return Yt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Yt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return vn(this, "includes", e);
  },
  indexOf(...e) {
    return vn(this, "indexOf", e);
  },
  join(e) {
    return Pl(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return vn(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Yt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Wl(this, "pop");
  },
  push(...e) {
    return Wl(this, "push", e);
  },
  reduce(e, ...t) {
    return bi(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return bi(this, "reduceRight", e, t);
  },
  shift() {
    return Wl(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Yt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Wl(this, "splice", e);
  },
  toReversed() {
    return Pl(this).toReversed();
  },
  toSorted(e) {
    return Pl(this).toSorted(e);
  },
  toSpliced(...e) {
    return Pl(this).toSpliced(...e);
  },
  unshift(...e) {
    return Wl(this, "unshift", e);
  },
  values() {
    return fn(this, "values", vt);
  }
};
function fn(e, t, l) {
  const n = en(e), a = n[t]();
  return n !== e && !Rt(e) && (a._next = a.next, a.next = () => {
    const i = a._next();
    return i.done || (i.value = l(i.value)), i;
  }), a;
}
const lu = Array.prototype;
function Yt(e, t, l, n, a, i) {
  const s = en(e), o = s !== e && !Rt(e), d = s[t];
  if (d !== lu[t]) {
    const h = d.apply(e, i);
    return o ? vt(h) : h;
  }
  let r = l;
  s !== e && (o ? r = function(h, y) {
    return l.call(this, vt(h), y, e);
  } : l.length > 2 && (r = function(h, y) {
    return l.call(this, h, y, e);
  }));
  const c = d.call(s, r, n);
  return o && a ? a(c) : c;
}
function bi(e, t, l, n) {
  const a = en(e);
  let i = l;
  return a !== e && (Rt(e) ? l.length > 3 && (i = function(s, o, d) {
    return l.call(this, s, o, d, e);
  }) : i = function(s, o, d) {
    return l.call(this, s, vt(o), d, e);
  }), a[t](i, ...n);
}
function vn(e, t, l) {
  const n = Xe(e);
  bt(n, "iterate", aa);
  const a = n[t](...l);
  return (a === -1 || a === !1) && _n(l[0]) ? (l[0] = Xe(l[0]), n[t](...l)) : a;
}
function Wl(e, t, l = []) {
  ll(), Jn();
  const n = Xe(e)[t].apply(e, l);
  return Gn(), al(), n;
}
const au = /* @__PURE__ */ Bn("__proto__,__v_isRef,__isVue"), As = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Lt)
);
function nu(e) {
  Lt(e) || (e = String(e));
  const t = Xe(this);
  return bt(t, "has", e), t.hasOwnProperty(e);
}
class Us {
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
      return n === (a ? i ? mu : Ms : i ? Rs : Os).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const s = Ae(t);
    if (!a) {
      let d;
      if (s && (d = tu[l]))
        return d;
      if (l === "hasOwnProperty")
        return nu;
    }
    const o = Reflect.get(
      t,
      l,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      ht(t) ? t : n
    );
    if ((Lt(l) ? As.has(l) : au(l)) || (a || bt(t, "get", l), i))
      return o;
    if (ht(o)) {
      const d = s && Hn(l) ? o : o.value;
      return a && et(d) ? In(d) : d;
    }
    return et(o) ? a ? In(o) : Qn(o) : o;
  }
}
class Es extends Us {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, l, n, a) {
    let i = t[l];
    if (!this._isShallow) {
      const d = vl(i);
      if (!Rt(n) && !vl(n) && (i = Xe(i), n = Xe(n)), !Ae(t) && ht(i) && !ht(n))
        return d || (i.value = n), !0;
    }
    const s = Ae(t) && Hn(l) ? Number(l) < t.length : Ye(t, l), o = Reflect.set(
      t,
      l,
      n,
      ht(t) ? t : a
    );
    return t === Xe(a) && (s ? Tt(n, i) && _t(t, "set", l, n) : _t(t, "add", l, n)), o;
  }
  deleteProperty(t, l) {
    const n = Ye(t, l);
    t[l];
    const a = Reflect.deleteProperty(t, l);
    return a && n && _t(t, "delete", l, void 0), a;
  }
  has(t, l) {
    const n = Reflect.has(t, l);
    return (!Lt(l) || !As.has(l)) && bt(t, "has", l), n;
  }
  ownKeys(t) {
    return bt(
      t,
      "iterate",
      Ae(t) ? "length" : Cl
    ), Reflect.ownKeys(t);
  }
}
class iu extends Us {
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
const su = /* @__PURE__ */ new Es(), ou = /* @__PURE__ */ new iu(), uu = /* @__PURE__ */ new Es(!0);
const Vn = (e) => e, va = (e) => Reflect.getPrototypeOf(e);
function ru(e, t, l) {
  return function(...n) {
    const a = this.__v_raw, i = Xe(a), s = Ol(i), o = e === "entries" || e === Symbol.iterator && s, d = e === "keys" && s, r = a[e](...n), c = l ? Vn : t ? Ta : vt;
    return !t && bt(
      i,
      "iterate",
      d ? xn : Cl
    ), {
      // iterator protocol
      next() {
        const { value: h, done: y } = r.next();
        return y ? { value: h, done: y } : {
          value: o ? [c(h[0]), c(h[1])] : c(h),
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
function ma(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function du(e, t) {
  const l = {
    get(a) {
      const i = this.__v_raw, s = Xe(i), o = Xe(a);
      e || (Tt(a, o) && bt(s, "get", a), bt(s, "get", o));
      const { has: d } = va(s), r = t ? Vn : e ? Ta : vt;
      if (d.call(s, a))
        return r(i.get(a));
      if (d.call(s, o))
        return r(i.get(o));
      i !== s && i.get(a);
    },
    get size() {
      const a = this.__v_raw;
      return !e && bt(Xe(a), "iterate", Cl), a.size;
    },
    has(a) {
      const i = this.__v_raw, s = Xe(i), o = Xe(a);
      return e || (Tt(a, o) && bt(s, "has", a), bt(s, "has", o)), a === o ? i.has(a) : i.has(a) || i.has(o);
    },
    forEach(a, i) {
      const s = this, o = s.__v_raw, d = Xe(o), r = t ? Vn : e ? Ta : vt;
      return !e && bt(d, "iterate", Cl), o.forEach((c, h) => a.call(i, r(c), r(h), s));
    }
  };
  return yt(
    l,
    e ? {
      add: ma("add"),
      set: ma("set"),
      delete: ma("delete"),
      clear: ma("clear")
    } : {
      add(a) {
        !t && !Rt(a) && !vl(a) && (a = Xe(a));
        const i = Xe(this);
        return va(i).has.call(i, a) || (i.add(a), _t(i, "add", a, a)), this;
      },
      set(a, i) {
        !t && !Rt(i) && !vl(i) && (i = Xe(i));
        const s = Xe(this), { has: o, get: d } = va(s);
        let r = o.call(s, a);
        r || (a = Xe(a), r = o.call(s, a));
        const c = d.call(s, a);
        return s.set(a, i), r ? Tt(i, c) && _t(s, "set", a, i) : _t(s, "add", a, i), this;
      },
      delete(a) {
        const i = Xe(this), { has: s, get: o } = va(i);
        let d = s.call(i, a);
        d || (a = Xe(a), d = s.call(i, a)), o && o.call(i, a);
        const r = i.delete(a);
        return d && _t(i, "delete", a, void 0), r;
      },
      clear() {
        const a = Xe(this), i = a.size !== 0, s = a.clear();
        return i && _t(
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
    l[a] = ru(a, e, t);
  }), l;
}
function Yn(e, t) {
  const l = du(e, t);
  return (n, a, i) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? n : Reflect.get(
    Ye(l, a) && a in n ? l : n,
    a,
    i
  );
}
const cu = {
  get: /* @__PURE__ */ Yn(!1, !1)
}, fu = {
  get: /* @__PURE__ */ Yn(!1, !0)
}, vu = {
  get: /* @__PURE__ */ Yn(!0, !1)
};
const Os = /* @__PURE__ */ new WeakMap(), Rs = /* @__PURE__ */ new WeakMap(), Ms = /* @__PURE__ */ new WeakMap(), mu = /* @__PURE__ */ new WeakMap();
function hu(e) {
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
function yu(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : hu(Fo(e));
}
function Qn(e) {
  return vl(e) ? e : Zn(
    e,
    !1,
    su,
    cu,
    Os
  );
}
function pu(e) {
  return Zn(
    e,
    !1,
    uu,
    fu,
    Rs
  );
}
function In(e) {
  return Zn(
    e,
    !0,
    ou,
    vu,
    Ms
  );
}
function Zn(e, t, l, n, a) {
  if (!et(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = yu(e);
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
function Rl(e) {
  return vl(e) ? Rl(e.__v_raw) : !!(e && e.__v_isReactive);
}
function vl(e) {
  return !!(e && e.__v_isReadonly);
}
function Rt(e) {
  return !!(e && e.__v_isShallow);
}
function _n(e) {
  return e ? !!e.__v_raw : !1;
}
function Xe(e) {
  const t = e && e.__v_raw;
  return t ? Xe(t) : e;
}
function gu(e) {
  return !Ye(e, "__v_skip") && Object.isExtensible(e) && gs(e, "__v_skip", !0), e;
}
const vt = (e) => et(e) ? Qn(e) : e, Ta = (e) => et(e) ? In(e) : e;
function ht(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function P(e) {
  return Ns(e, !1);
}
function Al(e) {
  return Ns(e, !0);
}
function Ns(e, t) {
  return ht(e) ? e : new bu(e, t);
}
class bu {
  constructor(t, l) {
    this.dep = new _a(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = l ? t : Xe(t), this._value = l ? t : vt(t), this.__v_isShallow = l;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const l = this._rawValue, n = this.__v_isShallow || Rt(t) || vl(t);
    t = n ? t : Xe(t), Tt(t, l) && (this._rawValue = t, this._value = n ? t : vt(t), this.dep.trigger());
  }
}
function z(e) {
  return ht(e) ? e.value : e;
}
const ku = {
  get: (e, t, l) => t === "__v_raw" ? e : z(Reflect.get(e, t, l)),
  set: (e, t, l, n) => {
    const a = e[t];
    return ht(a) && !ht(l) ? (a.value = l, !0) : Reflect.set(e, t, l, n);
  }
};
function js(e) {
  return Rl(e) ? e : new Proxy(e, ku);
}
class wu {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const l = this.dep = new _a(), { get: n, set: a } = t(l.track.bind(l), l.trigger.bind(l));
    this._get = n, this._set = a;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Cu(e) {
  return new wu(e);
}
class $u {
  constructor(t, l, n) {
    this.fn = t, this.setter = l, this._value = void 0, this.dep = new _a(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = la - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !l, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    tt !== this)
      return Ss(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Is(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Su(e, t, l = !1) {
  let n, a;
  return Ne(e) ? n = e : (n = e.get, a = e.set), new $u(n, a, l);
}
const ha = {}, Aa = /* @__PURE__ */ new WeakMap();
let gl;
function xu(e, t = !1, l = gl) {
  if (l) {
    let n = Aa.get(l);
    n || Aa.set(l, n = []), n.push(e);
  }
}
function Vu(e, t, l = Ge) {
  const { immediate: n, deep: a, once: i, scheduler: s, augmentJob: o, call: d } = l, r = (C) => a ? C : Rt(C) || a === !1 || a === 0 ? el(C, 1) : el(C);
  let c, h, y, p, g = !1, $ = !1;
  if (ht(e) ? (h = () => e.value, g = Rt(e)) : Rl(e) ? (h = () => r(e), g = !0) : Ae(e) ? ($ = !0, g = e.some((C) => Rl(C) || Rt(C)), h = () => e.map((C) => {
    if (ht(C))
      return C.value;
    if (Rl(C))
      return r(C);
    if (Ne(C))
      return d ? d(C, 2) : C();
  })) : Ne(e) ? t ? h = d ? () => d(e, 2) : e : h = () => {
    if (y) {
      ll();
      try {
        y();
      } finally {
        al();
      }
    }
    const C = gl;
    gl = c;
    try {
      return d ? d(e, 3, [p]) : e(p);
    } finally {
      gl = C;
    }
  } : h = Ht, t && a) {
    const C = h, D = a === !0 ? 1 / 0 : a;
    h = () => el(C(), D);
  }
  const x = Zo(), k = () => {
    c.stop(), x && x.active && Wn(x.effects, c);
  };
  if (i && t) {
    const C = t;
    t = (...D) => {
      C(...D), k();
    };
  }
  let A = $ ? new Array(e.length).fill(ha) : ha;
  const O = (C) => {
    if (!(!(c.flags & 1) || !c.dirty && !C))
      if (t) {
        const D = c.run();
        if (a || g || ($ ? D.some((R, L) => Tt(R, A[L])) : Tt(D, A))) {
          y && y();
          const R = gl;
          gl = c;
          try {
            const L = [
              D,
              // pass undefined as the old value when it's changed for the first time
              A === ha ? void 0 : $ && A[0] === ha ? [] : A,
              p
            ];
            A = D, d ? d(t, 3, L) : (
              // @ts-expect-error
              t(...L)
            );
          } finally {
            gl = R;
          }
        }
      } else
        c.run();
  };
  return o && o(O), c = new Cs(h), c.scheduler = s ? () => s(O, !1) : O, p = (C) => xu(C, !1, c), y = c.onStop = () => {
    const C = Aa.get(c);
    if (C) {
      if (d)
        d(C, 4);
      else
        for (const D of C) D();
      Aa.delete(c);
    }
  }, t ? n ? O(!0) : A = c.run() : s ? s(O.bind(null, !0), !0) : c.run(), k.pause = c.pause.bind(c), k.resume = c.resume.bind(c), k.stop = k, k;
}
function el(e, t = 1 / 0, l) {
  if (t <= 0 || !et(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, ht(e))
    el(e.value, t, l);
  else if (Ae(e))
    for (let n = 0; n < e.length; n++)
      el(e[n], t, l);
  else if (Bl(e) || Ol(e))
    e.forEach((n) => {
      el(n, t, l);
    });
  else if (ps(e)) {
    for (const n in e)
      el(e[n], t, l);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && el(e[n], t, l);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function ra(e, t, l, n) {
  try {
    return n ? e(...n) : e();
  } catch (a) {
    tn(a, t, l);
  }
}
function Jt(e, t, l, n) {
  if (Ne(e)) {
    const a = ra(e, t, l, n);
    return a && hs(a) && a.catch((i) => {
      tn(i, t, l);
    }), a;
  }
  if (Ae(e)) {
    const a = [];
    for (let i = 0; i < e.length; i++)
      a.push(Jt(e[i], t, l, n));
    return a;
  }
}
function tn(e, t, l, n = !0) {
  const a = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Ge;
  if (t) {
    let o = t.parent;
    const d = t.proxy, r = `https://vuejs.org/error-reference/#runtime-${l}`;
    for (; o; ) {
      const c = o.ec;
      if (c) {
        for (let h = 0; h < c.length; h++)
          if (c[h](e, d, r) === !1)
            return;
      }
      o = o.parent;
    }
    if (i) {
      ll(), ra(i, null, 10, [
        e,
        d,
        r
      ]), al();
      return;
    }
  }
  Iu(e, l, a, n, s);
}
function Iu(e, t, l, n = !0, a = !1) {
  if (a)
    throw e;
  console.error(e);
}
const St = [];
let zt = -1;
const Ml = [];
let ol = null, Tl = 0;
const Ds = /* @__PURE__ */ Promise.resolve();
let Ua = null;
function xl(e) {
  const t = Ua || Ds;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Pu(e) {
  let t = zt + 1, l = St.length;
  for (; t < l; ) {
    const n = t + l >>> 1, a = St[n], i = na(a);
    i < e || i === e && a.flags & 2 ? t = n + 1 : l = n;
  }
  return t;
}
function ei(e) {
  if (!(e.flags & 1)) {
    const t = na(e), l = St[St.length - 1];
    !l || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= na(l) ? St.push(e) : St.splice(Pu(t), 0, e), e.flags |= 1, Ls();
  }
}
function Ls() {
  Ua || (Ua = Ds.then(Fs));
}
function Tu(e) {
  Ae(e) ? Ml.push(...e) : ol && e.id === -1 ? ol.splice(Tl + 1, 0, e) : e.flags & 1 || (Ml.push(e), e.flags |= 1), Ls();
}
function ki(e, t, l = zt + 1) {
  for (; l < St.length; l++) {
    const n = St[l];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      St.splice(l, 1), l--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function qs(e) {
  if (Ml.length) {
    const t = [...new Set(Ml)].sort(
      (l, n) => na(l) - na(n)
    );
    if (Ml.length = 0, ol) {
      ol.push(...t);
      return;
    }
    for (ol = t, Tl = 0; Tl < ol.length; Tl++) {
      const l = ol[Tl];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    ol = null, Tl = 0;
  }
}
const na = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Fs(e) {
  try {
    for (zt = 0; zt < St.length; zt++) {
      const t = St[zt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), ra(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; zt < St.length; zt++) {
      const t = St[zt];
      t && (t.flags &= -2);
    }
    zt = -1, St.length = 0, qs(), Ua = null, (St.length || Ml.length) && Fs();
  }
}
let mt = null, Bs = null;
function Ea(e) {
  const t = mt;
  return mt = e, Bs = e && e.type.__scopeId || null, t;
}
function se(e, t = mt, l) {
  if (!t || e._n)
    return e;
  const n = (...a) => {
    n._d && Na(-1);
    const i = Ea(t);
    let s;
    try {
      s = e(...a);
    } finally {
      Ea(i), n._d && Na(1);
    }
    return s;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function ke(e, t) {
  if (mt === null)
    return e;
  const l = sn(mt), n = e.dirs || (e.dirs = []);
  for (let a = 0; a < t.length; a++) {
    let [i, s, o, d = Ge] = t[a];
    i && (Ne(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && el(s), n.push({
      dir: i,
      instance: l,
      value: s,
      oldValue: void 0,
      arg: o,
      modifiers: d
    }));
  }
  return e;
}
function yl(e, t, l, n) {
  const a = e.dirs, i = t && t.dirs;
  for (let s = 0; s < a.length; s++) {
    const o = a[s];
    i && (o.oldValue = i[s].value);
    let d = o.dir[n];
    d && (ll(), Jt(d, l, 8, [
      e.el,
      o,
      e,
      t
    ]), al());
  }
}
const zs = Symbol("_vte"), Au = (e) => e.__isTeleport, Ql = (e) => e && (e.disabled || e.disabled === ""), wi = (e) => e && (e.defer || e.defer === ""), Ci = (e) => typeof SVGElement < "u" && e instanceof SVGElement, $i = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Pn = (e, t) => {
  const l = e && e.to;
  return st(l) ? t ? t(l) : null : l;
}, Ws = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, l, n, a, i, s, o, d, r) {
    const {
      mc: c,
      pc: h,
      pbc: y,
      o: { insert: p, querySelector: g, createText: $, createComment: x }
    } = r, k = Ql(t.props);
    let { shapeFlag: A, children: O, dynamicChildren: C } = t;
    if (e == null) {
      const D = t.el = $(""), R = t.anchor = $("");
      p(D, l, n), p(R, l, n);
      const L = (_, J) => {
        A & 16 && c(
          O,
          _,
          J,
          a,
          i,
          s,
          o,
          d
        );
      }, N = () => {
        const _ = t.target = Pn(t.props, g), J = Ks(_, t, $, p);
        _ && (s !== "svg" && Ci(_) ? s = "svg" : s !== "mathml" && $i(_) && (s = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(_), k || (L(_, J), Ca(t, !1)));
      };
      k && (L(l, R), Ca(t, !0)), wi(t.props) ? (t.el.__isMounted = !1, Ct(() => {
        N(), delete t.el.__isMounted;
      }, i)) : N();
    } else {
      if (wi(t.props) && e.el.__isMounted === !1) {
        Ct(() => {
          Ws.process(
            e,
            t,
            l,
            n,
            a,
            i,
            s,
            o,
            d,
            r
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const D = t.anchor = e.anchor, R = t.target = e.target, L = t.targetAnchor = e.targetAnchor, N = Ql(e.props), _ = N ? l : R, J = N ? D : L;
      if (s === "svg" || Ci(R) ? s = "svg" : (s === "mathml" || $i(R)) && (s = "mathml"), C ? (y(
        e.dynamicChildren,
        C,
        _,
        a,
        i,
        s,
        o
      ), ii(e, t, !0)) : d || h(
        e,
        t,
        _,
        J,
        a,
        i,
        s,
        o,
        !1
      ), k)
        N ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : ya(
          t,
          l,
          D,
          r,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const he = t.target = Pn(
          t.props,
          g
        );
        he && ya(
          t,
          he,
          null,
          r,
          0
        );
      } else N && ya(
        t,
        R,
        L,
        r,
        1
      );
      Ca(t, k);
    }
  },
  remove(e, t, l, { um: n, o: { remove: a } }, i) {
    const {
      shapeFlag: s,
      children: o,
      anchor: d,
      targetStart: r,
      targetAnchor: c,
      target: h,
      props: y
    } = e;
    if (h && (a(r), a(c)), i && a(d), s & 16) {
      const p = i || !Ql(y);
      for (let g = 0; g < o.length; g++) {
        const $ = o[g];
        n(
          $,
          t,
          l,
          p,
          !!$.dynamicChildren
        );
      }
    }
  },
  move: ya,
  hydrate: Uu
};
function ya(e, t, l, { o: { insert: n }, m: a }, i = 2) {
  i === 0 && n(e.targetAnchor, t, l);
  const { el: s, anchor: o, shapeFlag: d, children: r, props: c } = e, h = i === 2;
  if (h && n(s, t, l), (!h || Ql(c)) && d & 16)
    for (let y = 0; y < r.length; y++)
      a(
        r[y],
        t,
        l,
        2
      );
  h && n(o, t, l);
}
function Uu(e, t, l, n, a, i, {
  o: { nextSibling: s, parentNode: o, querySelector: d, insert: r, createText: c }
}, h) {
  function y($, x, k, A) {
    x.anchor = h(
      s($),
      x,
      o($),
      l,
      n,
      a,
      i
    ), x.targetStart = k, x.targetAnchor = A;
  }
  const p = t.target = Pn(
    t.props,
    d
  ), g = Ql(t.props);
  if (p) {
    const $ = p._lpa || p.firstChild;
    if (t.shapeFlag & 16)
      if (g)
        y(
          e,
          t,
          $,
          $ && s($)
        );
      else {
        t.anchor = s(e);
        let x = $;
        for (; x; ) {
          if (x && x.nodeType === 8) {
            if (x.data === "teleport start anchor")
              t.targetStart = x;
            else if (x.data === "teleport anchor") {
              t.targetAnchor = x, p._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          x = s(x);
        }
        t.targetAnchor || Ks(p, t, c, r), h(
          $ && s($),
          t,
          p,
          l,
          n,
          a,
          i
        );
      }
    Ca(t, g);
  } else g && t.shapeFlag & 16 && y(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const Hs = Ws;
function Ca(e, t) {
  const l = e.ctx;
  if (l && l.ut) {
    let n, a;
    for (t ? (n = e.el, a = e.anchor) : (n = e.targetStart, a = e.targetAnchor); n && n !== a; )
      n.nodeType === 1 && n.setAttribute("data-v-owner", l.uid), n = n.nextSibling;
    l.ut();
  }
}
function Ks(e, t, l, n) {
  const a = t.targetStart = l(""), i = t.targetAnchor = l("");
  return a[zs] = i, e && (n(a, e), n(i, e)), i;
}
const Eu = Symbol("_leaveCb");
function ti(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, ti(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function zl(e, t) {
  return Ne(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    yt({ name: e.name }, t, { setup: e })
  ) : e;
}
function da() {
  const e = ui();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Js(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Oa = /* @__PURE__ */ new WeakMap();
function Zl(e, t, l, n, a = !1) {
  if (Ae(e)) {
    e.forEach(
      (g, $) => Zl(
        g,
        t && (Ae(t) ? t[$] : t),
        l,
        n,
        a
      )
    );
    return;
  }
  if (Nl(n) && !a) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && Zl(e, t, l, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? sn(n.component) : n.el, s = a ? null : i, { i: o, r: d } = e, r = t && t.r, c = o.refs === Ge ? o.refs = {} : o.refs, h = o.setupState, y = Xe(h), p = h === Ge ? ms : (g) => Ye(y, g);
  if (r != null && r !== d) {
    if (Si(t), st(r))
      c[r] = null, p(r) && (h[r] = null);
    else if (ht(r)) {
      r.value = null;
      const g = t;
      g.k && (c[g.k] = null);
    }
  }
  if (Ne(d))
    ra(d, o, 12, [s, c]);
  else {
    const g = st(d), $ = ht(d);
    if (g || $) {
      const x = () => {
        if (e.f) {
          const k = g ? p(d) ? h[d] : c[d] : d.value;
          if (a)
            Ae(k) && Wn(k, i);
          else if (Ae(k))
            k.includes(i) || k.push(i);
          else if (g)
            c[d] = [i], p(d) && (h[d] = c[d]);
          else {
            const A = [i];
            d.value = A, e.k && (c[e.k] = A);
          }
        } else g ? (c[d] = s, p(d) && (h[d] = s)) : $ && (d.value = s, e.k && (c[e.k] = s));
      };
      if (s) {
        const k = () => {
          x(), Oa.delete(e);
        };
        k.id = -1, Oa.set(e, k), Ct(k, l);
      } else
        Si(e), x();
    }
  }
}
function Si(e) {
  const t = Oa.get(e);
  t && (t.flags |= 8, Oa.delete(e));
}
Za().requestIdleCallback;
Za().cancelIdleCallback;
const Nl = (e) => !!e.type.__asyncLoader, Gs = (e) => e.type.__isKeepAlive;
function Ou(e, t) {
  Xs(e, "a", t);
}
function Ru(e, t) {
  Xs(e, "da", t);
}
function Xs(e, t, l = kt) {
  const n = e.__wdc || (e.__wdc = () => {
    let a = l;
    for (; a; ) {
      if (a.isDeactivated)
        return;
      a = a.parent;
    }
    return e();
  });
  if (ln(t, n, l), l) {
    let a = l.parent;
    for (; a && a.parent; )
      Gs(a.parent.vnode) && Mu(n, t, l, a), a = a.parent;
  }
}
function Mu(e, t, l, n) {
  const a = ln(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  Ft(() => {
    Wn(n[t], a);
  }, l);
}
function ln(e, t, l = kt, n = !1) {
  if (l) {
    const a = l[e] || (l[e] = []), i = t.__weh || (t.__weh = (...s) => {
      ll();
      const o = ca(l), d = Jt(t, l, e, s);
      return o(), al(), d;
    });
    return n ? a.unshift(i) : a.push(i), i;
  }
}
const sl = (e) => (t, l = kt) => {
  (!oa || e === "sp") && ln(e, (...n) => t(...n), l);
}, Nu = sl("bm"), Vt = sl("m"), ju = sl(
  "bu"
), Ys = sl("u"), li = sl(
  "bum"
), Ft = sl("um"), Du = sl(
  "sp"
), Lu = sl("rtg"), qu = sl("rtc");
function Fu(e, t = kt) {
  ln("ec", e, t);
}
const Qs = "components";
function Zs(e, t) {
  return to(Qs, e, !0, t) || e;
}
const _s = Symbol.for("v-ndc");
function eo(e) {
  return st(e) ? to(Qs, e, !1) || e : e || _s;
}
function to(e, t, l = !0, n = !1) {
  const a = mt || kt;
  if (a) {
    const i = a.type;
    {
      const o = Tr(
        i,
        !1
      );
      if (o && (o === t || o === Ot(t) || o === Qa(Ot(t))))
        return i;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      xi(a[e] || i[e], t) || // global registration
      xi(a.appContext[e], t)
    );
    return !s && n ? i : s;
  }
}
function xi(e, t) {
  return e && (e[t] || e[Ot(t)] || e[Qa(Ot(t))]);
}
function ie(e, t, l, n) {
  let a;
  const i = l, s = Ae(e);
  if (s || st(e)) {
    const o = s && Rl(e);
    let d = !1, r = !1;
    o && (d = !Rt(e), r = vl(e), e = en(e)), a = new Array(e.length);
    for (let c = 0, h = e.length; c < h; c++)
      a[c] = t(
        d ? r ? Ta(vt(e[c])) : vt(e[c]) : e[c],
        c,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    a = new Array(e);
    for (let o = 0; o < e; o++)
      a[o] = t(o + 1, o, void 0, i);
  } else if (et(e))
    if (e[Symbol.iterator])
      a = Array.from(
        e,
        (o, d) => t(o, d, void 0, i)
      );
    else {
      const o = Object.keys(e);
      a = new Array(o.length);
      for (let d = 0, r = o.length; d < r; d++) {
        const c = o[d];
        a[d] = t(e[c], c, d, i);
      }
    }
  else
    a = [];
  return a;
}
function $t(e, t, l = {}, n, a) {
  if (mt.ce || mt.parent && Nl(mt.parent) && mt.parent.ce) {
    const r = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), u(), ce(
      q,
      null,
      [j("slot", l, n && n())],
      r ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), u();
  const s = i && lo(i(l)), o = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, d = ce(
    q,
    {
      key: (o && !Lt(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && n ? "_fb" : "")
    },
    s || (n ? n() : []),
    s && e._ === 1 ? 64 : -2
  );
  return d.scopeId && (d.slotScopeIds = [d.scopeId + "-s"]), i && i._c && (i._d = !0), d;
}
function lo(e) {
  return e.some((t) => sa(t) ? !(t.type === nl || t.type === q && !lo(t.children)) : !0) ? e : null;
}
const Tn = (e) => e ? Co(e) ? sn(e) : Tn(e.parent) : null, _l = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ yt(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Tn(e.parent),
    $root: (e) => Tn(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => no(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ei(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = xl.bind(e.proxy)),
    $watch: (e) => dr.bind(e)
  })
), mn = (e, t) => e !== Ge && !e.__isScriptSetup && Ye(e, t), Bu = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: l, setupState: n, data: a, props: i, accessCache: s, type: o, appContext: d } = e;
    let r;
    if (t[0] !== "$") {
      const p = s[t];
      if (p !== void 0)
        switch (p) {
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
        if (mn(n, t))
          return s[t] = 1, n[t];
        if (a !== Ge && Ye(a, t))
          return s[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (r = e.propsOptions[0]) && Ye(r, t)
        )
          return s[t] = 3, i[t];
        if (l !== Ge && Ye(l, t))
          return s[t] = 4, l[t];
        An && (s[t] = 0);
      }
    }
    const c = _l[t];
    let h, y;
    if (c)
      return t === "$attrs" && bt(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (h = o.__cssModules) && (h = h[t])
    )
      return h;
    if (l !== Ge && Ye(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      y = d.config.globalProperties, Ye(y, t)
    )
      return y[t];
  },
  set({ _: e }, t, l) {
    const { data: n, setupState: a, ctx: i } = e;
    return mn(a, t) ? (a[t] = l, !0) : n !== Ge && Ye(n, t) ? (n[t] = l, !0) : Ye(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: n, appContext: a, propsOptions: i, type: s }
  }, o) {
    let d, r;
    return !!(l[o] || e !== Ge && o[0] !== "$" && Ye(e, o) || mn(t, o) || (d = i[0]) && Ye(d, o) || Ye(n, o) || Ye(_l, o) || Ye(a.config.globalProperties, o) || (r = s.__cssModules) && r[o]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : Ye(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function Ra(e) {
  return Ae(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function ct(e, t) {
  return !e || !t ? e || t : Ae(e) && Ae(t) ? e.concat(t) : yt({}, Ra(e), Ra(t));
}
let An = !0;
function zu(e) {
  const t = no(e), l = e.proxy, n = e.ctx;
  An = !1, t.beforeCreate && Vi(t.beforeCreate, e, "bc");
  const {
    // state
    data: a,
    computed: i,
    methods: s,
    watch: o,
    provide: d,
    inject: r,
    // lifecycle
    created: c,
    beforeMount: h,
    mounted: y,
    beforeUpdate: p,
    updated: g,
    activated: $,
    deactivated: x,
    beforeDestroy: k,
    beforeUnmount: A,
    destroyed: O,
    unmounted: C,
    render: D,
    renderTracked: R,
    renderTriggered: L,
    errorCaptured: N,
    serverPrefetch: _,
    // public API
    expose: J,
    inheritAttrs: he,
    // assets
    components: pe,
    directives: ge,
    filters: re
  } = t;
  if (r && Wu(r, n, null), s)
    for (const K in s) {
      const S = s[K];
      Ne(S) && (n[K] = S.bind(l));
    }
  if (a) {
    const K = a.call(l, l);
    et(K) && (e.data = Qn(K));
  }
  if (An = !0, i)
    for (const K in i) {
      const S = i[K], I = Ne(S) ? S.bind(l, l) : Ne(S.get) ? S.get.bind(l, l) : Ht, b = !Ne(S) && Ne(S.set) ? S.set.bind(l) : Ht, w = le({
        get: I,
        set: b
      });
      Object.defineProperty(n, K, {
        enumerable: !0,
        configurable: !0,
        get: () => w.value,
        set: (X) => w.value = X
      });
    }
  if (o)
    for (const K in o)
      ao(o[K], n, l, K);
  if (d) {
    const K = Ne(d) ? d.call(l) : d;
    Reflect.ownKeys(K).forEach((S) => {
      Yu(S, K[S]);
    });
  }
  c && Vi(c, e, "c");
  function ee(K, S) {
    Ae(S) ? S.forEach((I) => K(I.bind(l))) : S && K(S.bind(l));
  }
  if (ee(Nu, h), ee(Vt, y), ee(ju, p), ee(Ys, g), ee(Ou, $), ee(Ru, x), ee(Fu, N), ee(qu, R), ee(Lu, L), ee(li, A), ee(Ft, C), ee(Du, _), Ae(J))
    if (J.length) {
      const K = e.exposed || (e.exposed = {});
      J.forEach((S) => {
        Object.defineProperty(K, S, {
          get: () => l[S],
          set: (I) => l[S] = I,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  D && e.render === Ht && (e.render = D), he != null && (e.inheritAttrs = he), pe && (e.components = pe), ge && (e.directives = ge), _ && Js(e);
}
function Wu(e, t, l = Ht) {
  Ae(e) && (e = Un(e));
  for (const n in e) {
    const a = e[n];
    let i;
    et(a) ? "default" in a ? i = $a(
      a.from || n,
      a.default,
      !0
    ) : i = $a(a.from || n) : i = $a(a), ht(i) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (s) => i.value = s
    }) : t[n] = i;
  }
}
function Vi(e, t, l) {
  Jt(
    Ae(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function ao(e, t, l, n) {
  let a = n.includes(".") ? yo(l, n) : () => l[n];
  if (st(e)) {
    const i = t[e];
    Ne(i) && He(a, i);
  } else if (Ne(e))
    He(a, e.bind(l));
  else if (et(e))
    if (Ae(e))
      e.forEach((i) => ao(i, t, l, n));
    else {
      const i = Ne(e.handler) ? e.handler.bind(l) : t[e.handler];
      Ne(i) && He(a, i, e);
    }
}
function no(e) {
  const t = e.type, { mixins: l, extends: n } = t, {
    mixins: a,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, o = i.get(t);
  let d;
  return o ? d = o : !a.length && !l && !n ? d = t : (d = {}, a.length && a.forEach(
    (r) => Ma(d, r, s, !0)
  ), Ma(d, t, s)), et(t) && i.set(t, d), d;
}
function Ma(e, t, l, n = !1) {
  const { mixins: a, extends: i } = t;
  i && Ma(e, i, l, !0), a && a.forEach(
    (s) => Ma(e, s, l, !0)
  );
  for (const s in t)
    if (!(n && s === "expose")) {
      const o = Hu[s] || l && l[s];
      e[s] = o ? o(e[s], t[s]) : t[s];
    }
  return e;
}
const Hu = {
  data: Ii,
  props: Pi,
  emits: Pi,
  // objects
  methods: Jl,
  computed: Jl,
  // lifecycle
  beforeCreate: wt,
  created: wt,
  beforeMount: wt,
  mounted: wt,
  beforeUpdate: wt,
  updated: wt,
  beforeDestroy: wt,
  beforeUnmount: wt,
  destroyed: wt,
  unmounted: wt,
  activated: wt,
  deactivated: wt,
  errorCaptured: wt,
  serverPrefetch: wt,
  // assets
  components: Jl,
  directives: Jl,
  // watch
  watch: Ju,
  // provide / inject
  provide: Ii,
  inject: Ku
};
function Ii(e, t) {
  return t ? e ? function() {
    return yt(
      Ne(e) ? e.call(this, this) : e,
      Ne(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Ku(e, t) {
  return Jl(Un(e), Un(t));
}
function Un(e) {
  if (Ae(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++)
      t[e[l]] = e[l];
    return t;
  }
  return e;
}
function wt(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Jl(e, t) {
  return e ? yt(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Pi(e, t) {
  return e ? Ae(e) && Ae(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : yt(
    /* @__PURE__ */ Object.create(null),
    Ra(e),
    Ra(t ?? {})
  ) : t;
}
function Ju(e, t) {
  if (!e) return t;
  if (!t) return e;
  const l = yt(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    l[n] = wt(e[n], t[n]);
  return l;
}
function io() {
  return {
    app: null,
    config: {
      isNativeTag: ms,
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
let Gu = 0;
function Xu(e, t) {
  return function(n, a = null) {
    Ne(n) || (n = yt({}, n)), a != null && !et(a) && (a = null);
    const i = io(), s = /* @__PURE__ */ new WeakSet(), o = [];
    let d = !1;
    const r = i.app = {
      _uid: Gu++,
      _component: n,
      _props: a,
      _container: null,
      _context: i,
      _instance: null,
      version: Ur,
      get config() {
        return i.config;
      },
      set config(c) {
      },
      use(c, ...h) {
        return s.has(c) || (c && Ne(c.install) ? (s.add(c), c.install(r, ...h)) : Ne(c) && (s.add(c), c(r, ...h))), r;
      },
      mixin(c) {
        return i.mixins.includes(c) || i.mixins.push(c), r;
      },
      component(c, h) {
        return h ? (i.components[c] = h, r) : i.components[c];
      },
      directive(c, h) {
        return h ? (i.directives[c] = h, r) : i.directives[c];
      },
      mount(c, h, y) {
        if (!d) {
          const p = r._ceVNode || j(n, a);
          return p.appContext = i, y === !0 ? y = "svg" : y === !1 && (y = void 0), e(p, c, y), d = !0, r._container = c, c.__vue_app__ = r, sn(p.component);
        }
      },
      onUnmount(c) {
        o.push(c);
      },
      unmount() {
        d && (Jt(
          o,
          r._instance,
          16
        ), e(null, r._container), delete r._container.__vue_app__);
      },
      provide(c, h) {
        return i.provides[c] = h, r;
      },
      runWithContext(c) {
        const h = jl;
        jl = r;
        try {
          return c();
        } finally {
          jl = h;
        }
      }
    };
    return r;
  };
}
let jl = null;
function Yu(e, t) {
  if (kt) {
    let l = kt.provides;
    const n = kt.parent && kt.parent.provides;
    n === l && (l = kt.provides = Object.create(n)), l[e] = t;
  }
}
function $a(e, t, l = !1) {
  const n = ui();
  if (n || jl) {
    let a = jl ? jl._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return l && Ne(t) ? t.call(n && n.proxy) : t;
  }
}
const so = {}, oo = () => Object.create(so), uo = (e) => Object.getPrototypeOf(e) === so;
function Qu(e, t, l, n = !1) {
  const a = {}, i = oo();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), ro(e, t, a, i);
  for (const s in e.propsOptions[0])
    s in a || (a[s] = void 0);
  l ? e.props = n ? a : pu(a) : e.type.props ? e.props = a : e.props = i, e.attrs = i;
}
function Zu(e, t, l, n) {
  const {
    props: a,
    attrs: i,
    vnode: { patchFlag: s }
  } = e, o = Xe(a), [d] = e.propsOptions;
  let r = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || s > 0) && !(s & 16)
  ) {
    if (s & 8) {
      const c = e.vnode.dynamicProps;
      for (let h = 0; h < c.length; h++) {
        let y = c[h];
        if (an(e.emitsOptions, y))
          continue;
        const p = t[y];
        if (d)
          if (Ye(i, y))
            p !== i[y] && (i[y] = p, r = !0);
          else {
            const g = Ot(y);
            a[g] = En(
              d,
              o,
              g,
              p,
              e,
              !1
            );
          }
        else
          p !== i[y] && (i[y] = p, r = !0);
      }
    }
  } else {
    ro(e, t, a, i) && (r = !0);
    let c;
    for (const h in o)
      (!t || // for camelCase
      !Ye(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = il(h)) === h || !Ye(t, c))) && (d ? l && // for camelCase
      (l[h] !== void 0 || // for kebab-case
      l[c] !== void 0) && (a[h] = En(
        d,
        o,
        h,
        void 0,
        e,
        !0
      )) : delete a[h]);
    if (i !== o)
      for (const h in i)
        (!t || !Ye(t, h)) && (delete i[h], r = !0);
  }
  r && _t(e.attrs, "set", "");
}
function ro(e, t, l, n) {
  const [a, i] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let d in t) {
      if (Gl(d))
        continue;
      const r = t[d];
      let c;
      a && Ye(a, c = Ot(d)) ? !i || !i.includes(c) ? l[c] = r : (o || (o = {}))[c] = r : an(e.emitsOptions, d) || (!(d in n) || r !== n[d]) && (n[d] = r, s = !0);
    }
  if (i) {
    const d = Xe(l), r = o || Ge;
    for (let c = 0; c < i.length; c++) {
      const h = i[c];
      l[h] = En(
        a,
        d,
        h,
        r[h],
        e,
        !Ye(r, h)
      );
    }
  }
  return s;
}
function En(e, t, l, n, a, i) {
  const s = e[l];
  if (s != null) {
    const o = Ye(s, "default");
    if (o && n === void 0) {
      const d = s.default;
      if (s.type !== Function && !s.skipFactory && Ne(d)) {
        const { propsDefaults: r } = a;
        if (l in r)
          n = r[l];
        else {
          const c = ca(a);
          n = r[l] = d.call(
            null,
            t
          ), c();
        }
      } else
        n = d;
      a.ce && a.ce._setProp(l, n);
    }
    s[
      0
      /* shouldCast */
    ] && (i && !o ? n = !1 : s[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === il(l)) && (n = !0));
  }
  return n;
}
const _u = /* @__PURE__ */ new WeakMap();
function co(e, t, l = !1) {
  const n = l ? _u : t.propsCache, a = n.get(e);
  if (a)
    return a;
  const i = e.props, s = {}, o = [];
  let d = !1;
  if (!Ne(e)) {
    const c = (h) => {
      d = !0;
      const [y, p] = co(h, t, !0);
      yt(s, y), p && o.push(...p);
    };
    !l && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!i && !d)
    return et(e) && n.set(e, El), El;
  if (Ae(i))
    for (let c = 0; c < i.length; c++) {
      const h = Ot(i[c]);
      Ti(h) && (s[h] = Ge);
    }
  else if (i)
    for (const c in i) {
      const h = Ot(c);
      if (Ti(h)) {
        const y = i[c], p = s[h] = Ae(y) || Ne(y) ? { type: y } : yt({}, y), g = p.type;
        let $ = !1, x = !0;
        if (Ae(g))
          for (let k = 0; k < g.length; ++k) {
            const A = g[k], O = Ne(A) && A.name;
            if (O === "Boolean") {
              $ = !0;
              break;
            } else O === "String" && (x = !1);
          }
        else
          $ = Ne(g) && g.name === "Boolean";
        p[
          0
          /* shouldCast */
        ] = $, p[
          1
          /* shouldCastTrue */
        ] = x, ($ || Ye(p, "default")) && o.push(h);
      }
    }
  const r = [s, o];
  return et(e) && n.set(e, r), r;
}
function Ti(e) {
  return e[0] !== "$" && !Gl(e);
}
const ai = (e) => e === "_" || e === "_ctx" || e === "$stable", ni = (e) => Ae(e) ? e.map(Wt) : [Wt(e)], er = (e, t, l) => {
  if (t._n)
    return t;
  const n = se((...a) => ni(t(...a)), l);
  return n._c = !1, n;
}, fo = (e, t, l) => {
  const n = e._ctx;
  for (const a in e) {
    if (ai(a)) continue;
    const i = e[a];
    if (Ne(i))
      t[a] = er(a, i, n);
    else if (i != null) {
      const s = ni(i);
      t[a] = () => s;
    }
  }
}, vo = (e, t) => {
  const l = ni(t);
  e.slots.default = () => l;
}, mo = (e, t, l) => {
  for (const n in t)
    (l || !ai(n)) && (e[n] = t[n]);
}, tr = (e, t, l) => {
  const n = e.slots = oo();
  if (e.vnode.shapeFlag & 32) {
    const a = t._;
    a ? (mo(n, t, l), l && gs(n, "_", a, !0)) : fo(t, n);
  } else t && vo(e, t);
}, lr = (e, t, l) => {
  const { vnode: n, slots: a } = e;
  let i = !0, s = Ge;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? l && o === 1 ? i = !1 : mo(a, t, l) : (i = !t.$stable, fo(t, a)), s = t;
  } else t && (vo(e, t), s = { default: 1 });
  if (i)
    for (const o in a)
      !ai(o) && s[o] == null && delete a[o];
}, Ct = pr;
function ar(e) {
  return nr(e);
}
function nr(e, t) {
  const l = Za();
  l.__VUE__ = !0;
  const {
    insert: n,
    remove: a,
    patchProp: i,
    createElement: s,
    createText: o,
    createComment: d,
    setText: r,
    setElementText: c,
    parentNode: h,
    nextSibling: y,
    setScopeId: p = Ht,
    insertStaticContent: g
  } = e, $ = (V, E, B, ae = null, Q = null, te = null, fe = void 0, ue = null, oe = !!E.dynamicChildren) => {
    if (V === E)
      return;
    V && !Hl(V, E) && (ae = Se(V), X(V, Q, te, !0), V = null), E.patchFlag === -2 && (oe = !1, E.dynamicChildren = null);
    const { type: ne, ref: Ve, shapeFlag: ye } = E;
    switch (ne) {
      case nn:
        x(V, E, B, ae);
        break;
      case nl:
        k(V, E, B, ae);
        break;
      case Sa:
        V == null && A(E, B, ae, fe);
        break;
      case q:
        pe(
          V,
          E,
          B,
          ae,
          Q,
          te,
          fe,
          ue,
          oe
        );
        break;
      default:
        ye & 1 ? D(
          V,
          E,
          B,
          ae,
          Q,
          te,
          fe,
          ue,
          oe
        ) : ye & 6 ? ge(
          V,
          E,
          B,
          ae,
          Q,
          te,
          fe,
          ue,
          oe
        ) : (ye & 64 || ye & 128) && ne.process(
          V,
          E,
          B,
          ae,
          Q,
          te,
          fe,
          ue,
          oe,
          Y
        );
    }
    Ve != null && Q ? Zl(Ve, V && V.ref, te, E || V, !E) : Ve == null && V && V.ref != null && Zl(V.ref, null, te, V, !0);
  }, x = (V, E, B, ae) => {
    if (V == null)
      n(
        E.el = o(E.children),
        B,
        ae
      );
    else {
      const Q = E.el = V.el;
      E.children !== V.children && r(Q, E.children);
    }
  }, k = (V, E, B, ae) => {
    V == null ? n(
      E.el = d(E.children || ""),
      B,
      ae
    ) : E.el = V.el;
  }, A = (V, E, B, ae) => {
    [V.el, V.anchor] = g(
      V.children,
      E,
      B,
      ae,
      V.el,
      V.anchor
    );
  }, O = ({ el: V, anchor: E }, B, ae) => {
    let Q;
    for (; V && V !== E; )
      Q = y(V), n(V, B, ae), V = Q;
    n(E, B, ae);
  }, C = ({ el: V, anchor: E }) => {
    let B;
    for (; V && V !== E; )
      B = y(V), a(V), V = B;
    a(E);
  }, D = (V, E, B, ae, Q, te, fe, ue, oe) => {
    E.type === "svg" ? fe = "svg" : E.type === "math" && (fe = "mathml"), V == null ? R(
      E,
      B,
      ae,
      Q,
      te,
      fe,
      ue,
      oe
    ) : _(
      V,
      E,
      Q,
      te,
      fe,
      ue,
      oe
    );
  }, R = (V, E, B, ae, Q, te, fe, ue) => {
    let oe, ne;
    const { props: Ve, shapeFlag: ye, transition: xe, dirs: we } = V;
    if (oe = V.el = s(
      V.type,
      te,
      Ve && Ve.is,
      Ve
    ), ye & 8 ? c(oe, V.children) : ye & 16 && N(
      V.children,
      oe,
      null,
      ae,
      Q,
      hn(V, te),
      fe,
      ue
    ), we && yl(V, null, ae, "created"), L(oe, V, V.scopeId, fe, ae), Ve) {
      for (const ze in Ve)
        ze !== "value" && !Gl(ze) && i(oe, ze, null, Ve[ze], te, ae);
      "value" in Ve && i(oe, "value", null, Ve.value, te), (ne = Ve.onVnodeBeforeMount) && Bt(ne, ae, V);
    }
    we && yl(V, null, ae, "beforeMount");
    const Oe = ir(Q, xe);
    Oe && xe.beforeEnter(oe), n(oe, E, B), ((ne = Ve && Ve.onVnodeMounted) || Oe || we) && Ct(() => {
      ne && Bt(ne, ae, V), Oe && xe.enter(oe), we && yl(V, null, ae, "mounted");
    }, Q);
  }, L = (V, E, B, ae, Q) => {
    if (B && p(V, B), ae)
      for (let te = 0; te < ae.length; te++)
        p(V, ae[te]);
    if (Q) {
      let te = Q.subTree;
      if (E === te || bo(te.type) && (te.ssContent === E || te.ssFallback === E)) {
        const fe = Q.vnode;
        L(
          V,
          fe,
          fe.scopeId,
          fe.slotScopeIds,
          Q.parent
        );
      }
    }
  }, N = (V, E, B, ae, Q, te, fe, ue, oe = 0) => {
    for (let ne = oe; ne < V.length; ne++) {
      const Ve = V[ne] = ue ? ul(V[ne]) : Wt(V[ne]);
      $(
        null,
        Ve,
        E,
        B,
        ae,
        Q,
        te,
        fe,
        ue
      );
    }
  }, _ = (V, E, B, ae, Q, te, fe) => {
    const ue = E.el = V.el;
    let { patchFlag: oe, dynamicChildren: ne, dirs: Ve } = E;
    oe |= V.patchFlag & 16;
    const ye = V.props || Ge, xe = E.props || Ge;
    let we;
    if (B && pl(B, !1), (we = xe.onVnodeBeforeUpdate) && Bt(we, B, E, V), Ve && yl(E, V, B, "beforeUpdate"), B && pl(B, !0), (ye.innerHTML && xe.innerHTML == null || ye.textContent && xe.textContent == null) && c(ue, ""), ne ? J(
      V.dynamicChildren,
      ne,
      ue,
      B,
      ae,
      hn(E, Q),
      te
    ) : fe || S(
      V,
      E,
      ue,
      null,
      B,
      ae,
      hn(E, Q),
      te,
      !1
    ), oe > 0) {
      if (oe & 16)
        he(ue, ye, xe, B, Q);
      else if (oe & 2 && ye.class !== xe.class && i(ue, "class", null, xe.class, Q), oe & 4 && i(ue, "style", ye.style, xe.style, Q), oe & 8) {
        const Oe = E.dynamicProps;
        for (let ze = 0; ze < Oe.length; ze++) {
          const Ue = Oe[ze], ft = ye[Ue], Qe = xe[Ue];
          (Qe !== ft || Ue === "value") && i(ue, Ue, ft, Qe, Q, B);
        }
      }
      oe & 1 && V.children !== E.children && c(ue, E.children);
    } else !fe && ne == null && he(ue, ye, xe, B, Q);
    ((we = xe.onVnodeUpdated) || Ve) && Ct(() => {
      we && Bt(we, B, E, V), Ve && yl(E, V, B, "updated");
    }, ae);
  }, J = (V, E, B, ae, Q, te, fe) => {
    for (let ue = 0; ue < E.length; ue++) {
      const oe = V[ue], ne = E[ue], Ve = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        oe.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (oe.type === q || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Hl(oe, ne) || // - In the case of a component, it could contain anything.
        oe.shapeFlag & 198) ? h(oe.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          B
        )
      );
      $(
        oe,
        ne,
        Ve,
        null,
        ae,
        Q,
        te,
        fe,
        !0
      );
    }
  }, he = (V, E, B, ae, Q) => {
    if (E !== B) {
      if (E !== Ge)
        for (const te in E)
          !Gl(te) && !(te in B) && i(
            V,
            te,
            E[te],
            null,
            Q,
            ae
          );
      for (const te in B) {
        if (Gl(te)) continue;
        const fe = B[te], ue = E[te];
        fe !== ue && te !== "value" && i(V, te, ue, fe, Q, ae);
      }
      "value" in B && i(V, "value", E.value, B.value, Q);
    }
  }, pe = (V, E, B, ae, Q, te, fe, ue, oe) => {
    const ne = E.el = V ? V.el : o(""), Ve = E.anchor = V ? V.anchor : o("");
    let { patchFlag: ye, dynamicChildren: xe, slotScopeIds: we } = E;
    we && (ue = ue ? ue.concat(we) : we), V == null ? (n(ne, B, ae), n(Ve, B, ae), N(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      E.children || [],
      B,
      Ve,
      Q,
      te,
      fe,
      ue,
      oe
    )) : ye > 0 && ye & 64 && xe && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    V.dynamicChildren ? (J(
      V.dynamicChildren,
      xe,
      B,
      Q,
      te,
      fe,
      ue
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (E.key != null || Q && E === Q.subTree) && ii(
      V,
      E,
      !0
      /* shallow */
    )) : S(
      V,
      E,
      B,
      Ve,
      Q,
      te,
      fe,
      ue,
      oe
    );
  }, ge = (V, E, B, ae, Q, te, fe, ue, oe) => {
    E.slotScopeIds = ue, V == null ? E.shapeFlag & 512 ? Q.ctx.activate(
      E,
      B,
      ae,
      fe,
      oe
    ) : re(
      E,
      B,
      ae,
      Q,
      te,
      fe,
      oe
    ) : H(V, E, oe);
  }, re = (V, E, B, ae, Q, te, fe) => {
    const ue = V.component = Sr(
      V,
      ae,
      Q
    );
    if (Gs(V) && (ue.ctx.renderer = Y), xr(ue, !1, fe), ue.asyncDep) {
      if (Q && Q.registerDep(ue, ee, fe), !V.el) {
        const oe = ue.subTree = j(nl);
        k(null, oe, E, B), V.placeholder = oe.el;
      }
    } else
      ee(
        ue,
        V,
        E,
        B,
        Q,
        te,
        fe
      );
  }, H = (V, E, B) => {
    const ae = E.component = V.component;
    if (hr(V, E, B))
      if (ae.asyncDep && !ae.asyncResolved) {
        K(ae, E, B);
        return;
      } else
        ae.next = E, ae.update();
    else
      E.el = V.el, ae.vnode = E;
  }, ee = (V, E, B, ae, Q, te, fe) => {
    const ue = () => {
      if (V.isMounted) {
        let { next: ye, bu: xe, u: we, parent: Oe, vnode: ze } = V;
        {
          const G = ho(V);
          if (G) {
            ye && (ye.el = ze.el, K(V, ye, fe)), G.asyncDep.then(() => {
              V.isUnmounted || ue();
            });
            return;
          }
        }
        let Ue = ye, ft;
        pl(V, !1), ye ? (ye.el = ze.el, K(V, ye, fe)) : ye = ze, xe && wa(xe), (ft = ye.props && ye.props.onVnodeBeforeUpdate) && Bt(ft, Oe, ye, ze), pl(V, !0);
        const Qe = Ui(V), Z = V.subTree;
        V.subTree = Qe, $(
          Z,
          Qe,
          // parent may have changed if it's in a teleport
          h(Z.el),
          // anchor may have changed if it's in a fragment
          Se(Z),
          V,
          Q,
          te
        ), ye.el = Qe.el, Ue === null && yr(V, Qe.el), we && Ct(we, Q), (ft = ye.props && ye.props.onVnodeUpdated) && Ct(
          () => Bt(ft, Oe, ye, ze),
          Q
        );
      } else {
        let ye;
        const { el: xe, props: we } = E, { bm: Oe, m: ze, parent: Ue, root: ft, type: Qe } = V, Z = Nl(E);
        pl(V, !1), Oe && wa(Oe), !Z && (ye = we && we.onVnodeBeforeMount) && Bt(ye, Ue, E), pl(V, !0);
        {
          ft.ce && // @ts-expect-error _def is private
          ft.ce._def.shadowRoot !== !1 && ft.ce._injectChildStyle(Qe);
          const G = V.subTree = Ui(V);
          $(
            null,
            G,
            B,
            ae,
            V,
            Q,
            te
          ), E.el = G.el;
        }
        if (ze && Ct(ze, Q), !Z && (ye = we && we.onVnodeMounted)) {
          const G = E;
          Ct(
            () => Bt(ye, Ue, G),
            Q
          );
        }
        (E.shapeFlag & 256 || Ue && Nl(Ue.vnode) && Ue.vnode.shapeFlag & 256) && V.a && Ct(V.a, Q), V.isMounted = !0, E = B = ae = null;
      }
    };
    V.scope.on();
    const oe = V.effect = new Cs(ue);
    V.scope.off();
    const ne = V.update = oe.run.bind(oe), Ve = V.job = oe.runIfDirty.bind(oe);
    Ve.i = V, Ve.id = V.uid, oe.scheduler = () => ei(Ve), pl(V, !0), ne();
  }, K = (V, E, B) => {
    E.component = V;
    const ae = V.vnode.props;
    V.vnode = E, V.next = null, Zu(V, E.props, ae, B), lr(V, E.children, B), ll(), ki(V), al();
  }, S = (V, E, B, ae, Q, te, fe, ue, oe = !1) => {
    const ne = V && V.children, Ve = V ? V.shapeFlag : 0, ye = E.children, { patchFlag: xe, shapeFlag: we } = E;
    if (xe > 0) {
      if (xe & 128) {
        b(
          ne,
          ye,
          B,
          ae,
          Q,
          te,
          fe,
          ue,
          oe
        );
        return;
      } else if (xe & 256) {
        I(
          ne,
          ye,
          B,
          ae,
          Q,
          te,
          fe,
          ue,
          oe
        );
        return;
      }
    }
    we & 8 ? (Ve & 16 && Je(ne, Q, te), ye !== ne && c(B, ye)) : Ve & 16 ? we & 16 ? b(
      ne,
      ye,
      B,
      ae,
      Q,
      te,
      fe,
      ue,
      oe
    ) : Je(ne, Q, te, !0) : (Ve & 8 && c(B, ""), we & 16 && N(
      ye,
      B,
      ae,
      Q,
      te,
      fe,
      ue,
      oe
    ));
  }, I = (V, E, B, ae, Q, te, fe, ue, oe) => {
    V = V || El, E = E || El;
    const ne = V.length, Ve = E.length, ye = Math.min(ne, Ve);
    let xe;
    for (xe = 0; xe < ye; xe++) {
      const we = E[xe] = oe ? ul(E[xe]) : Wt(E[xe]);
      $(
        V[xe],
        we,
        B,
        null,
        Q,
        te,
        fe,
        ue,
        oe
      );
    }
    ne > Ve ? Je(
      V,
      Q,
      te,
      !0,
      !1,
      ye
    ) : N(
      E,
      B,
      ae,
      Q,
      te,
      fe,
      ue,
      oe,
      ye
    );
  }, b = (V, E, B, ae, Q, te, fe, ue, oe) => {
    let ne = 0;
    const Ve = E.length;
    let ye = V.length - 1, xe = Ve - 1;
    for (; ne <= ye && ne <= xe; ) {
      const we = V[ne], Oe = E[ne] = oe ? ul(E[ne]) : Wt(E[ne]);
      if (Hl(we, Oe))
        $(
          we,
          Oe,
          B,
          null,
          Q,
          te,
          fe,
          ue,
          oe
        );
      else
        break;
      ne++;
    }
    for (; ne <= ye && ne <= xe; ) {
      const we = V[ye], Oe = E[xe] = oe ? ul(E[xe]) : Wt(E[xe]);
      if (Hl(we, Oe))
        $(
          we,
          Oe,
          B,
          null,
          Q,
          te,
          fe,
          ue,
          oe
        );
      else
        break;
      ye--, xe--;
    }
    if (ne > ye) {
      if (ne <= xe) {
        const we = xe + 1, Oe = we < Ve ? E[we].el : ae;
        for (; ne <= xe; )
          $(
            null,
            E[ne] = oe ? ul(E[ne]) : Wt(E[ne]),
            B,
            Oe,
            Q,
            te,
            fe,
            ue,
            oe
          ), ne++;
      }
    } else if (ne > xe)
      for (; ne <= ye; )
        X(V[ne], Q, te, !0), ne++;
    else {
      const we = ne, Oe = ne, ze = /* @__PURE__ */ new Map();
      for (ne = Oe; ne <= xe; ne++) {
        const Te = E[ne] = oe ? ul(E[ne]) : Wt(E[ne]);
        Te.key != null && ze.set(Te.key, ne);
      }
      let Ue, ft = 0;
      const Qe = xe - Oe + 1;
      let Z = !1, G = 0;
      const M = new Array(Qe);
      for (ne = 0; ne < Qe; ne++) M[ne] = 0;
      for (ne = we; ne <= ye; ne++) {
        const Te = V[ne];
        if (ft >= Qe) {
          X(Te, Q, te, !0);
          continue;
        }
        let ut;
        if (Te.key != null)
          ut = ze.get(Te.key);
        else
          for (Ue = Oe; Ue <= xe; Ue++)
            if (M[Ue - Oe] === 0 && Hl(Te, E[Ue])) {
              ut = Ue;
              break;
            }
        ut === void 0 ? X(Te, Q, te, !0) : (M[ut - Oe] = ne + 1, ut >= G ? G = ut : Z = !0, $(
          Te,
          E[ut],
          B,
          null,
          Q,
          te,
          fe,
          ue,
          oe
        ), ft++);
      }
      const Pe = Z ? sr(M) : El;
      for (Ue = Pe.length - 1, ne = Qe - 1; ne >= 0; ne--) {
        const Te = Oe + ne, ut = E[Te], U = E[Te + 1], F = Te + 1 < Ve ? (
          // #13559, fallback to el placeholder for unresolved async component
          U.el || U.placeholder
        ) : ae;
        M[ne] === 0 ? $(
          null,
          ut,
          B,
          F,
          Q,
          te,
          fe,
          ue,
          oe
        ) : Z && (Ue < 0 || ne !== Pe[Ue] ? w(ut, B, F, 2) : Ue--);
      }
    }
  }, w = (V, E, B, ae, Q = null) => {
    const { el: te, type: fe, transition: ue, children: oe, shapeFlag: ne } = V;
    if (ne & 6) {
      w(V.component.subTree, E, B, ae);
      return;
    }
    if (ne & 128) {
      V.suspense.move(E, B, ae);
      return;
    }
    if (ne & 64) {
      fe.move(V, E, B, Y);
      return;
    }
    if (fe === q) {
      n(te, E, B);
      for (let ye = 0; ye < oe.length; ye++)
        w(oe[ye], E, B, ae);
      n(V.anchor, E, B);
      return;
    }
    if (fe === Sa) {
      O(V, E, B);
      return;
    }
    if (ae !== 2 && ne & 1 && ue)
      if (ae === 0)
        ue.beforeEnter(te), n(te, E, B), Ct(() => ue.enter(te), Q);
      else {
        const { leave: ye, delayLeave: xe, afterLeave: we } = ue, Oe = () => {
          V.ctx.isUnmounted ? a(te) : n(te, E, B);
        }, ze = () => {
          te._isLeaving && te[Eu](
            !0
            /* cancelled */
          ), ye(te, () => {
            Oe(), we && we();
          });
        };
        xe ? xe(te, Oe, ze) : ze();
      }
    else
      n(te, E, B);
  }, X = (V, E, B, ae = !1, Q = !1) => {
    const {
      type: te,
      props: fe,
      ref: ue,
      children: oe,
      dynamicChildren: ne,
      shapeFlag: Ve,
      patchFlag: ye,
      dirs: xe,
      cacheIndex: we
    } = V;
    if (ye === -2 && (Q = !1), ue != null && (ll(), Zl(ue, null, B, V, !0), al()), we != null && (E.renderCache[we] = void 0), Ve & 256) {
      E.ctx.deactivate(V);
      return;
    }
    const Oe = Ve & 1 && xe, ze = !Nl(V);
    let Ue;
    if (ze && (Ue = fe && fe.onVnodeBeforeUnmount) && Bt(Ue, E, V), Ve & 6)
      Ee(V.component, B, ae);
    else {
      if (Ve & 128) {
        V.suspense.unmount(B, ae);
        return;
      }
      Oe && yl(V, null, E, "beforeUnmount"), Ve & 64 ? V.type.remove(
        V,
        E,
        B,
        Y,
        ae
      ) : ne && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !ne.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (te !== q || ye > 0 && ye & 64) ? Je(
        ne,
        E,
        B,
        !1,
        !0
      ) : (te === q && ye & 384 || !Q && Ve & 16) && Je(oe, E, B), ae && je(V);
    }
    (ze && (Ue = fe && fe.onVnodeUnmounted) || Oe) && Ct(() => {
      Ue && Bt(Ue, E, V), Oe && yl(V, null, E, "unmounted");
    }, B);
  }, je = (V) => {
    const { type: E, el: B, anchor: ae, transition: Q } = V;
    if (E === q) {
      Me(B, ae);
      return;
    }
    if (E === Sa) {
      C(V);
      return;
    }
    const te = () => {
      a(B), Q && !Q.persisted && Q.afterLeave && Q.afterLeave();
    };
    if (V.shapeFlag & 1 && Q && !Q.persisted) {
      const { leave: fe, delayLeave: ue } = Q, oe = () => fe(B, te);
      ue ? ue(V.el, te, oe) : oe();
    } else
      te();
  }, Me = (V, E) => {
    let B;
    for (; V !== E; )
      B = y(V), a(V), V = B;
    a(E);
  }, Ee = (V, E, B) => {
    const { bum: ae, scope: Q, job: te, subTree: fe, um: ue, m: oe, a: ne } = V;
    Ai(oe), Ai(ne), ae && wa(ae), Q.stop(), te && (te.flags |= 8, X(fe, V, E, B)), ue && Ct(ue, E), Ct(() => {
      V.isUnmounted = !0;
    }, E);
  }, Je = (V, E, B, ae = !1, Q = !1, te = 0) => {
    for (let fe = te; fe < V.length; fe++)
      X(V[fe], E, B, ae, Q);
  }, Se = (V) => {
    if (V.shapeFlag & 6)
      return Se(V.component.subTree);
    if (V.shapeFlag & 128)
      return V.suspense.next();
    const E = y(V.anchor || V.el), B = E && E[zs];
    return B ? y(B) : E;
  };
  let at = !1;
  const be = (V, E, B) => {
    V == null ? E._vnode && X(E._vnode, null, null, !0) : $(
      E._vnode || null,
      V,
      E,
      null,
      null,
      null,
      B
    ), E._vnode = V, at || (at = !0, ki(), qs(), at = !1);
  }, Y = {
    p: $,
    um: X,
    m: w,
    r: je,
    mt: re,
    mc: N,
    pc: S,
    pbc: J,
    n: Se,
    o: e
  };
  return {
    render: be,
    hydrate: void 0,
    createApp: Xu(be)
  };
}
function hn({ type: e, props: t }, l) {
  return l === "svg" && e === "foreignObject" || l === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : l;
}
function pl({ effect: e, job: t }, l) {
  l ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function ir(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function ii(e, t, l = !1) {
  const n = e.children, a = t.children;
  if (Ae(n) && Ae(a))
    for (let i = 0; i < n.length; i++) {
      const s = n[i];
      let o = a[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = a[i] = ul(a[i]), o.el = s.el), !l && o.patchFlag !== -2 && ii(s, o)), o.type === nn && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = s.el), o.type === nl && !o.el && (o.el = s.el);
    }
}
function sr(e) {
  const t = e.slice(), l = [0];
  let n, a, i, s, o;
  const d = e.length;
  for (n = 0; n < d; n++) {
    const r = e[n];
    if (r !== 0) {
      if (a = l[l.length - 1], e[a] < r) {
        t[n] = a, l.push(n);
        continue;
      }
      for (i = 0, s = l.length - 1; i < s; )
        o = i + s >> 1, e[l[o]] < r ? i = o + 1 : s = o;
      r < e[l[i]] && (i > 0 && (t[n] = l[i - 1]), l[i] = n);
    }
  }
  for (i = l.length, s = l[i - 1]; i-- > 0; )
    l[i] = s, s = t[s];
  return l;
}
function ho(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : ho(t);
}
function Ai(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const or = Symbol.for("v-scx"), ur = () => $a(or);
function rr(e, t) {
  return si(
    e,
    null,
    { flush: "sync" }
  );
}
function He(e, t, l) {
  return si(e, t, l);
}
function si(e, t, l = Ge) {
  const { immediate: n, deep: a, flush: i, once: s } = l, o = yt({}, l), d = t && n || !t && i !== "post";
  let r;
  if (oa) {
    if (i === "sync") {
      const p = ur();
      r = p.__watcherHandles || (p.__watcherHandles = []);
    } else if (!d) {
      const p = () => {
      };
      return p.stop = Ht, p.resume = Ht, p.pause = Ht, p;
    }
  }
  const c = kt;
  o.call = (p, g, $) => Jt(p, c, g, $);
  let h = !1;
  i === "post" ? o.scheduler = (p) => {
    Ct(p, c && c.suspense);
  } : i !== "sync" && (h = !0, o.scheduler = (p, g) => {
    g ? p() : ei(p);
  }), o.augmentJob = (p) => {
    t && (p.flags |= 4), h && (p.flags |= 2, c && (p.id = c.uid, p.i = c));
  };
  const y = Vu(e, t, o);
  return oa && (r ? r.push(y) : d && y()), y;
}
function dr(e, t, l) {
  const n = this.proxy, a = st(e) ? e.includes(".") ? yo(n, e) : () => n[e] : e.bind(n, n);
  let i;
  Ne(t) ? i = t : (i = t.handler, l = t);
  const s = ca(this), o = si(a, i.bind(n), l);
  return s(), o;
}
function yo(e, t) {
  const l = t.split(".");
  return () => {
    let n = e;
    for (let a = 0; a < l.length && n; a++)
      n = n[l[a]];
    return n;
  };
}
function pt(e, t, l = Ge) {
  const n = ui(), a = Ot(t), i = il(t), s = po(e, a), o = Cu((d, r) => {
    let c, h = Ge, y;
    return rr(() => {
      const p = e[a];
      Tt(c, p) && (c = p, r());
    }), {
      get() {
        return d(), l.get ? l.get(c) : c;
      },
      set(p) {
        const g = l.set ? l.set(p) : p;
        if (!Tt(g, c) && !(h !== Ge && Tt(p, h)))
          return;
        const $ = n.vnode.props;
        $ && // check if parent has passed v-model
        (t in $ || a in $ || i in $) && (`onUpdate:${t}` in $ || `onUpdate:${a}` in $ || `onUpdate:${i}` in $) || (c = p, r()), n.emit(`update:${t}`, g), Tt(p, g) && Tt(p, h) && !Tt(g, y) && r(), h = p, y = g;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let d = 0;
    return {
      next() {
        return d < 2 ? { value: d++ ? s || Ge : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const po = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ot(t)}Modifiers`] || e[`${il(t)}Modifiers`];
function cr(e, t, ...l) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Ge;
  let a = l;
  const i = t.startsWith("update:"), s = i && po(n, t.slice(7));
  s && (s.trim && (a = l.map((c) => st(c) ? c.trim() : c)), s.number && (a = l.map(Pa)));
  let o, d = n[o = rn(t)] || // also try camelCase event handler (#2249)
  n[o = rn(Ot(t))];
  !d && i && (d = n[o = rn(il(t))]), d && Jt(
    d,
    e,
    6,
    a
  );
  const r = n[o + "Once"];
  if (r) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, Jt(
      r,
      e,
      6,
      a
    );
  }
}
const fr = /* @__PURE__ */ new WeakMap();
function go(e, t, l = !1) {
  const n = l ? fr : t.emitsCache, a = n.get(e);
  if (a !== void 0)
    return a;
  const i = e.emits;
  let s = {}, o = !1;
  if (!Ne(e)) {
    const d = (r) => {
      const c = go(r, t, !0);
      c && (o = !0, yt(s, c));
    };
    !l && t.mixins.length && t.mixins.forEach(d), e.extends && d(e.extends), e.mixins && e.mixins.forEach(d);
  }
  return !i && !o ? (et(e) && n.set(e, null), null) : (Ae(i) ? i.forEach((d) => s[d] = null) : yt(s, i), et(e) && n.set(e, s), s);
}
function an(e, t) {
  return !e || !Xa(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Ye(e, t[0].toLowerCase() + t.slice(1)) || Ye(e, il(t)) || Ye(e, t));
}
function Ui(e) {
  const {
    type: t,
    vnode: l,
    proxy: n,
    withProxy: a,
    propsOptions: [i],
    slots: s,
    attrs: o,
    emit: d,
    render: r,
    renderCache: c,
    props: h,
    data: y,
    setupState: p,
    ctx: g,
    inheritAttrs: $
  } = e, x = Ea(e);
  let k, A;
  try {
    if (l.shapeFlag & 4) {
      const C = a || n, D = C;
      k = Wt(
        r.call(
          D,
          C,
          c,
          h,
          p,
          y,
          g
        )
      ), A = o;
    } else {
      const C = t;
      k = Wt(
        C.length > 1 ? C(
          h,
          { attrs: o, slots: s, emit: d }
        ) : C(
          h,
          null
        )
      ), A = t.props ? o : vr(o);
    }
  } catch (C) {
    ea.length = 0, tn(C, e, 1), k = j(nl);
  }
  let O = k;
  if (A && $ !== !1) {
    const C = Object.keys(A), { shapeFlag: D } = O;
    C.length && D & 7 && (i && C.some(zn) && (A = mr(
      A,
      i
    )), O = Ll(O, A, !1, !0));
  }
  return l.dirs && (O = Ll(O, null, !1, !0), O.dirs = O.dirs ? O.dirs.concat(l.dirs) : l.dirs), l.transition && ti(O, l.transition), k = O, Ea(x), k;
}
const vr = (e) => {
  let t;
  for (const l in e)
    (l === "class" || l === "style" || Xa(l)) && ((t || (t = {}))[l] = e[l]);
  return t;
}, mr = (e, t) => {
  const l = {};
  for (const n in e)
    (!zn(n) || !(n.slice(9) in t)) && (l[n] = e[n]);
  return l;
};
function hr(e, t, l) {
  const { props: n, children: a, component: i } = e, { props: s, children: o, patchFlag: d } = t, r = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (l && d >= 0) {
    if (d & 1024)
      return !0;
    if (d & 16)
      return n ? Ei(n, s, r) : !!s;
    if (d & 8) {
      const c = t.dynamicProps;
      for (let h = 0; h < c.length; h++) {
        const y = c[h];
        if (s[y] !== n[y] && !an(r, y))
          return !0;
      }
    }
  } else
    return (a || o) && (!o || !o.$stable) ? !0 : n === s ? !1 : n ? s ? Ei(n, s, r) : !0 : !!s;
  return !1;
}
function Ei(e, t, l) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let a = 0; a < n.length; a++) {
    const i = n[a];
    if (t[i] !== e[i] && !an(l, i))
      return !0;
  }
  return !1;
}
function yr({ vnode: e, parent: t }, l) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = l, t = t.parent;
    else
      break;
  }
}
const bo = (e) => e.__isSuspense;
function pr(e, t) {
  t && t.pendingBranch ? Ae(e) ? t.effects.push(...e) : t.effects.push(e) : Tu(e);
}
const q = Symbol.for("v-fgt"), nn = Symbol.for("v-txt"), nl = Symbol.for("v-cmt"), Sa = Symbol.for("v-stc"), ea = [];
let Et = null;
function u(e = !1) {
  ea.push(Et = e ? null : []);
}
function gr() {
  ea.pop(), Et = ea[ea.length - 1] || null;
}
let ia = 1;
function Na(e, t = !1) {
  ia += e, e < 0 && Et && t && (Et.hasOnce = !0);
}
function ko(e) {
  return e.dynamicChildren = ia > 0 ? Et || El : null, gr(), ia > 0 && Et && Et.push(e), e;
}
function m(e, t, l, n, a, i) {
  return ko(
    v(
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
function ce(e, t, l, n, a) {
  return ko(
    j(
      e,
      t,
      l,
      n,
      a,
      !0
    )
  );
}
function sa(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Hl(e, t) {
  return e.type === t.type && e.key === t.key;
}
const wo = ({ key: e }) => e ?? null, xa = ({
  ref: e,
  ref_key: t,
  ref_for: l
}) => (typeof e == "number" && (e = "" + e), e != null ? st(e) || ht(e) || Ne(e) ? { i: mt, r: e, k: t, f: !!l } : e : null);
function v(e, t = null, l = null, n = 0, a = null, i = e === q ? 0 : 1, s = !1, o = !1) {
  const d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && wo(t),
    ref: t && xa(t),
    scopeId: Bs,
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
    ctx: mt
  };
  return o ? (oi(d, l), i & 128 && e.normalize(d)) : l && (d.shapeFlag |= st(l) ? 8 : 16), ia > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  Et && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (d.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  d.patchFlag !== 32 && Et.push(d), d;
}
const j = br;
function br(e, t = null, l = null, n = 0, a = null, i = !1) {
  if ((!e || e === _s) && (e = nl), sa(e)) {
    const o = Ll(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && oi(o, l), ia > 0 && !i && Et && (o.shapeFlag & 6 ? Et[Et.indexOf(e)] = o : Et.push(o)), o.patchFlag = -2, o;
  }
  if (Ar(e) && (e = e.__vccOpts), t) {
    t = kr(t);
    let { class: o, style: d } = t;
    o && !st(o) && (t.class = nt(o)), et(d) && (_n(d) && !Ae(d) && (d = yt({}, d)), t.style = rl(d));
  }
  const s = st(e) ? 1 : bo(e) ? 128 : Au(e) ? 64 : et(e) ? 4 : Ne(e) ? 2 : 0;
  return v(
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
function kr(e) {
  return e ? _n(e) || uo(e) ? yt({}, e) : e : null;
}
function Ll(e, t, l = !1, n = !1) {
  const { props: a, ref: i, patchFlag: s, children: o, transition: d } = e, r = t ? dl(a || {}, t) : a, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: r,
    key: r && wo(r),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      l && i ? Ae(i) ? i.concat(xa(t)) : [i, xa(t)] : xa(t)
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
    patchFlag: t && e.type !== q ? s === -1 ? 16 : s | 16 : s,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: d,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Ll(e.ssContent),
    ssFallback: e.ssFallback && Ll(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return d && n && ti(
    c,
    d.clone(c)
  ), c;
}
function W(e = " ", t = 0) {
  return j(nn, null, e, t);
}
function wr(e, t) {
  const l = j(Sa, null, e);
  return l.staticCount = t, l;
}
function T(e = "", t = !1) {
  return t ? (u(), ce(nl, null, e)) : j(nl, null, e);
}
function Wt(e) {
  return e == null || typeof e == "boolean" ? j(nl) : Ae(e) ? j(
    q,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : sa(e) ? ul(e) : j(nn, null, String(e));
}
function ul(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Ll(e);
}
function oi(e, t) {
  let l = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (Ae(t))
    l = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), oi(e, a()), a._c && (a._d = !0));
      return;
    } else {
      l = 32;
      const a = t._;
      !a && !uo(t) ? t._ctx = mt : a === 3 && mt && (mt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Ne(t) ? (t = { default: t, _ctx: mt }, l = 32) : (t = String(t), n & 64 ? (l = 16, t = [W(t)]) : l = 8);
  e.children = t, e.shapeFlag |= l;
}
function dl(...e) {
  const t = {};
  for (let l = 0; l < e.length; l++) {
    const n = e[l];
    for (const a in n)
      if (a === "class")
        t.class !== n.class && (t.class = nt([t.class, n.class]));
      else if (a === "style")
        t.style = rl([t.style, n.style]);
      else if (Xa(a)) {
        const i = t[a], s = n[a];
        s && i !== s && !(Ae(i) && i.includes(s)) && (t[a] = i ? [].concat(i, s) : s);
      } else a !== "" && (t[a] = n[a]);
  }
  return t;
}
function Bt(e, t, l, n = null) {
  Jt(e, t, 7, [
    l,
    n
  ]);
}
const Cr = io();
let $r = 0;
function Sr(e, t, l) {
  const n = e.type, a = (t ? t.appContext : e.appContext) || Cr, i = {
    uid: $r++,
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
    scope: new Qo(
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
    propsOptions: co(n, a),
    emitsOptions: go(n, a),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Ge,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: Ge,
    data: Ge,
    props: Ge,
    attrs: Ge,
    slots: Ge,
    refs: Ge,
    setupState: Ge,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = cr.bind(null, i), e.ce && e.ce(i), i;
}
let kt = null;
const ui = () => kt || mt;
let ja, On;
{
  const e = Za(), t = (l, n) => {
    let a;
    return (a = e[l]) || (a = e[l] = []), a.push(n), (i) => {
      a.length > 1 ? a.forEach((s) => s(i)) : a[0](i);
    };
  };
  ja = t(
    "__VUE_INSTANCE_SETTERS__",
    (l) => kt = l
  ), On = t(
    "__VUE_SSR_SETTERS__",
    (l) => oa = l
  );
}
const ca = (e) => {
  const t = kt;
  return ja(e), e.scope.on(), () => {
    e.scope.off(), ja(t);
  };
}, Oi = () => {
  kt && kt.scope.off(), ja(null);
};
function Co(e) {
  return e.vnode.shapeFlag & 4;
}
let oa = !1;
function xr(e, t = !1, l = !1) {
  t && On(t);
  const { props: n, children: a } = e.vnode, i = Co(e);
  Qu(e, n, i, t), tr(e, a, l || t);
  const s = i ? Vr(e, t) : void 0;
  return t && On(!1), s;
}
function Vr(e, t) {
  const l = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Bu);
  const { setup: n } = l;
  if (n) {
    ll();
    const a = e.setupContext = n.length > 1 ? Pr(e) : null, i = ca(e), s = ra(
      n,
      e,
      0,
      [
        e.props,
        a
      ]
    ), o = hs(s);
    if (al(), i(), (o || e.sp) && !Nl(e) && Js(e), o) {
      if (s.then(Oi, Oi), t)
        return s.then((d) => {
          Ri(e, d);
        }).catch((d) => {
          tn(d, e, 0);
        });
      e.asyncDep = s;
    } else
      Ri(e, s);
  } else
    $o(e);
}
function Ri(e, t, l) {
  Ne(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : et(t) && (e.setupState = js(t)), $o(e);
}
function $o(e, t, l) {
  const n = e.type;
  e.render || (e.render = n.render || Ht);
  {
    const a = ca(e);
    ll();
    try {
      zu(e);
    } finally {
      al(), a();
    }
  }
}
const Ir = {
  get(e, t) {
    return bt(e, "get", ""), e[t];
  }
};
function Pr(e) {
  const t = (l) => {
    e.exposed = l || {};
  };
  return {
    attrs: new Proxy(e.attrs, Ir),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function sn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(js(gu(e.exposed)), {
    get(t, l) {
      if (l in t)
        return t[l];
      if (l in _l)
        return _l[l](e);
    },
    has(t, l) {
      return l in t || l in _l;
    }
  })) : e.proxy;
}
function Tr(e, t = !0) {
  return Ne(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Ar(e) {
  return Ne(e) && "__vccOpts" in e;
}
const le = (e, t) => Su(e, t, oa);
function me(e, t, l) {
  try {
    Na(-1);
    const n = arguments.length;
    return n === 2 ? et(t) && !Ae(t) ? sa(t) ? j(e, null, [t]) : j(e, t) : j(e, null, t) : (n > 3 ? l = Array.prototype.slice.call(arguments, 2) : n === 3 && sa(l) && (l = [l]), j(e, t, l));
  } finally {
    Na(1);
  }
}
const Ur = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Rn;
const Mi = typeof window < "u" && window.trustedTypes;
if (Mi)
  try {
    Rn = /* @__PURE__ */ Mi.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const So = Rn ? (e) => Rn.createHTML(e) : (e) => e, Er = "http://www.w3.org/2000/svg", Or = "http://www.w3.org/1998/Math/MathML", Zt = typeof document < "u" ? document : null, Ni = Zt && /* @__PURE__ */ Zt.createElement("template"), Rr = {
  insert: (e, t, l) => {
    t.insertBefore(e, l || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, l, n) => {
    const a = t === "svg" ? Zt.createElementNS(Er, e) : t === "mathml" ? Zt.createElementNS(Or, e) : l ? Zt.createElement(e, { is: l }) : Zt.createElement(e);
    return e === "select" && n && n.multiple != null && a.setAttribute("multiple", n.multiple), a;
  },
  createText: (e) => Zt.createTextNode(e),
  createComment: (e) => Zt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Zt.querySelector(e),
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
      Ni.innerHTML = So(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = Ni.content;
      if (n === "svg" || n === "mathml") {
        const d = o.firstChild;
        for (; d.firstChild; )
          o.appendChild(d.firstChild);
        o.removeChild(d);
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
}, Mr = Symbol("_vtc");
function Nr(e, t, l) {
  const n = e[Mr];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : l ? e.setAttribute("class", t) : e.className = t;
}
const Da = Symbol("_vod"), xo = Symbol("_vsh"), $l = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: l }) {
    e[Da] = e.style.display === "none" ? "" : e.style.display, l && t ? l.beforeEnter(e) : Kl(e, t);
  },
  mounted(e, { value: t }, { transition: l }) {
    l && t && l.enter(e);
  },
  updated(e, { value: t, oldValue: l }, { transition: n }) {
    !t != !l && (n ? t ? (n.beforeEnter(e), Kl(e, !0), n.enter(e)) : n.leave(e, () => {
      Kl(e, !1);
    }) : Kl(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Kl(e, t);
  }
};
function Kl(e, t) {
  e.style.display = t ? e[Da] : "none", e[xo] = !t;
}
const jr = Symbol(""), Dr = /(?:^|;)\s*display\s*:/;
function Lr(e, t, l) {
  const n = e.style, a = st(l);
  let i = !1;
  if (l && !a) {
    if (t)
      if (st(t))
        for (const s of t.split(";")) {
          const o = s.slice(0, s.indexOf(":")).trim();
          l[o] == null && Va(n, o, "");
        }
      else
        for (const s in t)
          l[s] == null && Va(n, s, "");
    for (const s in l)
      s === "display" && (i = !0), Va(n, s, l[s]);
  } else if (a) {
    if (t !== l) {
      const s = n[jr];
      s && (l += ";" + s), n.cssText = l, i = Dr.test(l);
    }
  } else t && e.removeAttribute("style");
  Da in e && (e[Da] = i ? n.display : "", e[xo] && (n.display = "none"));
}
const ji = /\s*!important$/;
function Va(e, t, l) {
  if (Ae(l))
    l.forEach((n) => Va(e, t, n));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const n = qr(e, t);
    ji.test(l) ? e.setProperty(
      il(n),
      l.replace(ji, ""),
      "important"
    ) : e[n] = l;
  }
}
const Di = ["Webkit", "Moz", "ms"], yn = {};
function qr(e, t) {
  const l = yn[t];
  if (l)
    return l;
  let n = Ot(t);
  if (n !== "filter" && n in e)
    return yn[t] = n;
  n = Qa(n);
  for (let a = 0; a < Di.length; a++) {
    const i = Di[a] + n;
    if (i in e)
      return yn[t] = i;
  }
  return t;
}
const Li = "http://www.w3.org/1999/xlink";
function qi(e, t, l, n, a, i = Xo(t)) {
  n && t.startsWith("xlink:") ? l == null ? e.removeAttributeNS(Li, t.slice(6, t.length)) : e.setAttributeNS(Li, t, l) : l == null || i && !bs(l) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : Lt(l) ? String(l) : l
  );
}
function Fi(e, t, l, n, a) {
  if (t === "innerHTML" || t === "textContent") {
    l != null && (e[t] = t === "innerHTML" ? So(l) : l);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const o = i === "OPTION" ? e.getAttribute("value") || "" : e.value, d = l == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(l);
    (o !== d || !("_value" in e)) && (e.value = d), l == null && e.removeAttribute(t), e._value = l;
    return;
  }
  let s = !1;
  if (l === "" || l == null) {
    const o = typeof e[t];
    o === "boolean" ? l = bs(l) : l == null && o === "string" ? (l = "", s = !0) : o === "number" && (l = 0, s = !0);
  }
  try {
    e[t] = l;
  } catch {
  }
  s && e.removeAttribute(a || t);
}
function tl(e, t, l, n) {
  e.addEventListener(t, l, n);
}
function Fr(e, t, l, n) {
  e.removeEventListener(t, l, n);
}
const Bi = Symbol("_vei");
function Br(e, t, l, n, a = null) {
  const i = e[Bi] || (e[Bi] = {}), s = i[t];
  if (n && s)
    s.value = n;
  else {
    const [o, d] = zr(t);
    if (n) {
      const r = i[t] = Kr(
        n,
        a
      );
      tl(e, o, r, d);
    } else s && (Fr(e, o, s, d), i[t] = void 0);
  }
}
const zi = /(?:Once|Passive|Capture)$/;
function zr(e) {
  let t;
  if (zi.test(e)) {
    t = {};
    let n;
    for (; n = e.match(zi); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : il(e.slice(2)), t];
}
let pn = 0;
const Wr = /* @__PURE__ */ Promise.resolve(), Hr = () => pn || (Wr.then(() => pn = 0), pn = Date.now());
function Kr(e, t) {
  const l = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= l.attached)
      return;
    Jt(
      Jr(n, l.value),
      t,
      5,
      [n]
    );
  };
  return l.value = e, l.attached = Hr(), l;
}
function Jr(e, t) {
  if (Ae(t)) {
    const l = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      l.call(e), e._stopped = !0;
    }, t.map(
      (n) => (a) => !a._stopped && n && n(a)
    );
  } else
    return t;
}
const Wi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Gr = (e, t, l, n, a, i) => {
  const s = a === "svg";
  t === "class" ? Nr(e, n, s) : t === "style" ? Lr(e, l, n) : Xa(t) ? zn(t) || Br(e, t, l, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Xr(e, t, n, s)) ? (Fi(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && qi(e, t, n, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !st(n)) ? Fi(e, Ot(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), qi(e, t, n, s));
};
function Xr(e, t, l, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Wi(t) && Ne(l));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return Wi(t) && st(l) ? !1 : t in e;
}
const ml = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Ae(t) ? (l) => wa(t, l) : t;
};
function Yr(e) {
  e.target.composing = !0;
}
function Hi(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Mt = Symbol("_assign"), We = {
  created(e, { modifiers: { lazy: t, trim: l, number: n } }, a) {
    e[Mt] = ml(a);
    const i = n || a.props && a.props.type === "number";
    tl(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let o = e.value;
      l && (o = o.trim()), i && (o = Pa(o)), e[Mt](o);
    }), l && tl(e, "change", () => {
      e.value = e.value.trim();
    }), t || (tl(e, "compositionstart", Yr), tl(e, "compositionend", Hi), tl(e, "change", Hi));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: l, modifiers: { lazy: n, trim: a, number: i } }, s) {
    if (e[Mt] = ml(s), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? Pa(e.value) : e.value, d = t ?? "";
    o !== d && (document.activeElement === e && e.type !== "range" && (n && t === l || a && e.value.trim() === d) || (e.value = d));
  }
}, La = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[Mt] = ml(l), tl(e, "change", () => {
      const n = e._modelValue, a = ql(e), i = e.checked, s = e[Mt];
      if (Ae(n)) {
        const o = Kn(n, a), d = o !== -1;
        if (i && !d)
          s(n.concat(a));
        else if (!i && d) {
          const r = [...n];
          r.splice(o, 1), s(r);
        }
      } else if (Bl(n)) {
        const o = new Set(n);
        i ? o.add(a) : o.delete(a), s(o);
      } else
        s(Io(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Ki,
  beforeUpdate(e, t, l) {
    e[Mt] = ml(l), Ki(e, t, l);
  }
};
function Ki(e, { value: t, oldValue: l }, n) {
  e._modelValue = t;
  let a;
  if (Ae(t))
    a = Kn(t, n.props.value) > -1;
  else if (Bl(t))
    a = t.has(n.props.value);
  else {
    if (t === l) return;
    a = Sl(t, Io(e, !0));
  }
  e.checked !== a && (e.checked = a);
}
const Vo = {
  created(e, { value: t }, l) {
    e.checked = Sl(t, l.props.value), e[Mt] = ml(l), tl(e, "change", () => {
      e[Mt](ql(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: l }, n) {
    e[Mt] = ml(n), t !== l && (e.checked = Sl(t, n.props.value));
  }
}, it = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: l } }, n) {
    const a = Bl(t);
    tl(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => l ? Pa(ql(s)) : ql(s)
      );
      e[Mt](
        e.multiple ? a ? new Set(i) : i : i[0]
      ), e._assigning = !0, xl(() => {
        e._assigning = !1;
      });
    }), e[Mt] = ml(n);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Ji(e, t);
  },
  beforeUpdate(e, t, l) {
    e[Mt] = ml(l);
  },
  updated(e, { value: t }) {
    e._assigning || Ji(e, t);
  }
};
function Ji(e, t) {
  const l = e.multiple, n = Ae(t);
  if (!(l && !n && !Bl(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const s = e.options[a], o = ql(s);
      if (l)
        if (n) {
          const d = typeof o;
          d === "string" || d === "number" ? s.selected = t.some((r) => String(r) === String(o)) : s.selected = Kn(t, o) > -1;
        } else
          s.selected = t.has(o);
      else if (Sl(ql(s), t)) {
        e.selectedIndex !== a && (e.selectedIndex = a);
        return;
      }
    }
    !l && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function ql(e) {
  return "_value" in e ? e._value : e.value;
}
function Io(e, t) {
  const l = t ? "_trueValue" : "_falseValue";
  return l in e ? e[l] : t;
}
const Po = {
  created(e, t, l) {
    pa(e, t, l, null, "created");
  },
  mounted(e, t, l) {
    pa(e, t, l, null, "mounted");
  },
  beforeUpdate(e, t, l, n) {
    pa(e, t, l, n, "beforeUpdate");
  },
  updated(e, t, l, n) {
    pa(e, t, l, n, "updated");
  }
};
function Qr(e, t) {
  switch (e) {
    case "SELECT":
      return it;
    case "TEXTAREA":
      return We;
    default:
      switch (t) {
        case "checkbox":
          return La;
        case "radio":
          return Vo;
        default:
          return We;
      }
  }
}
function pa(e, t, l, n, a) {
  const s = Qr(
    e.tagName,
    l.props && l.props.type
  )[a];
  s && s(e, t, l, n);
}
const Zr = ["ctrl", "shift", "alt", "meta"], _r = {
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
  exact: (e, t) => Zr.some((l) => e[`${l}Key`] && !t.includes(l))
}, Le = (e, t) => {
  const l = e._withMods || (e._withMods = {}), n = t.join(".");
  return l[n] || (l[n] = ((a, ...i) => {
    for (let s = 0; s < t.length; s++) {
      const o = _r[t[s]];
      if (o && o(a, t)) return;
    }
    return e(a, ...i);
  }));
}, ed = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Gt = (e, t) => {
  const l = e._withKeys || (e._withKeys = {}), n = t.join(".");
  return l[n] || (l[n] = ((a) => {
    if (!("key" in a))
      return;
    const i = il(a.key);
    if (t.some(
      (s) => s === i || ed[s] === i
    ))
      return e(a);
  }));
}, td = /* @__PURE__ */ yt({ patchProp: Gr }, Rr);
let Gi;
function ld() {
  return Gi || (Gi = ar(td));
}
const Dl = ((...e) => {
  const t = ld().createApp(...e), { mount: l } = t;
  return t.mount = (n) => {
    const a = nd(n);
    if (!a) return;
    const i = t._component;
    !Ne(i) && !i.render && !i.template && (i.template = a.innerHTML), a.nodeType === 1 && (a.textContent = "");
    const s = l(a, !1, ad(a));
    return a instanceof Element && (a.removeAttribute("v-cloak"), a.setAttribute("data-v-app", "")), s;
  }, t;
});
function ad(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function nd(e) {
  return st(e) ? document.querySelector(e) : e;
}
const id = ["aria-labelledby"], sd = { class: "between" }, od = ["id"], qt = {
  __name: "Overlay",
  props: /* @__PURE__ */ ct({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = pt(e, "modelValue"), l = P(), n = da();
    let a;
    return li(() => {
      var i;
      (i = l.value) != null && i.open && l.value.close();
    }), He(
      [t, l],
      ([i, s]) => {
        s && (i && !s.open ? (a = document.activeElement, s.showModal()) : !i && s.open && s.close());
      },
      { flush: "post" }
    ), (i, s) => (u(), m("dialog", {
      ref_key: "el",
      ref: l,
      class: nt(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": z(n),
      onClose: s[2] || (s[2] = (o) => {
        var d;
        t.value = !1, (d = z(a)) == null || d.focus();
      }),
      onClick: s[3] || (s[3] = Le((o) => l.value.close(), ["self"]))
    }, [
      v("div", null, [
        v("div", sd, [
          v("h2", { id: z(n) }, f(e.title), 9, od),
          v("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = Le((o) => l.value.close(), ["stop"])),
            onMousedown: s[1] || (s[1] = Le(() => {
            }, ["prevent"]))
          }, " × ", 32)
        ]),
        $t(i.$slots, "default")
      ])
    ], 42, id));
  }
}, ud = ["aria-label"], rd = { key: 0 }, dd = {
  key: 0,
  role: "alert"
}, cd = { key: 1 }, fd = { key: 2 }, vd = {
  key: 3,
  class: "notice-list"
}, md = ["disabled", "onClick"], hd = { dir: "auto" }, yd = { key: 0 }, pd = { dir: "auto" }, gd = ["href"], bd = {
  key: 1,
  role: "status"
}, kd = {
  key: 2,
  role: "alert"
}, wd = ["disabled"], Xi = "/admin/api/me/notices", Cd = {
  __name: "NoticeMenu",
  props: ["pages", "t", "locale"],
  setup(e) {
    const t = [
      { key: "reviews", title: e.t("دیدگاه", "Review"), path: "/checkout/api/moderation" },
      { key: "ratings", title: e.t("امتیاز", "Rating"), path: "/checkout/api/ratings/pending" }
    ].filter((L) => e.pages.has(L.key)), l = P(), n = P(), a = P(!1), i = P(), s = P(), o = P([]), d = P(/* @__PURE__ */ new Set()), r = P(!1), c = P(!1), h = P(""), y = P(!1), p = le(() => o.value.filter((L) => !d.value.has(L.key)).length), g = (L) => L.toLocaleString(e.locale);
    let $ = 0, x = 0;
    async function k(L) {
      const N = await fetch(L, { cache: "no-store" });
      if (!N.ok) throw Error();
      return N.json();
    }
    async function A(L, N = !1) {
      const _ = await k(L.path + (N ? "?authors=1&item=" : ""));
      return (_.reviews || _).map((J, he) => {
        var pe, ge;
        return {
          source: L,
          key: L.key + "/" + J.id,
          id: J.id,
          author: J.author,
          item: J.item || (J.kind === "product" ? J.key : ""),
          name: (ge = (pe = _.items) == null ? void 0 : pe[he]) == null ? void 0 : ge.name,
          text: L.key === "reviews" ? J.text : J.stars ? g(J.stars) + e.t(" از ۵", " / 5") : ""
        };
      });
    }
    async function O() {
      const L = ++$;
      try {
        const [N, _] = await Promise.all([k(Xi), Promise.all(t.map((J) => A(J)))]);
        if (L !== $) return;
        o.value = _.flat(), d.value = /* @__PURE__ */ new Set([...d.value, ...N]), c.value = !0, r.value = !1;
      } catch {
        L === $ && (r.value = !0);
      }
    }
    async function C(L) {
      if (!(y.value || d.value.has(L.key))) {
        y.value = !0;
        try {
          if ((await fetch(Xi, { method: "PUT", headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: JSON.stringify({ keys: [L.key] }) })).status !== 204) throw Error();
          d.value.add(L.key), i.value === L && (h.value = "");
        } catch {
          i.value === L && (h.value = e.t("خواندن ثبت نشد.", "Read status was not saved."));
        } finally {
          y.value = !1;
        }
      }
    }
    async function D(L) {
      var _, J, he, pe;
      const N = ++x;
      l.value.open = !1, n.value.focus(), i.value = null, h.value = "", a.value = !0;
      try {
        const ge = (await A(L.source, !0)).find((re) => re.key === L.key);
        if (!(ge != null && ge.text)) throw Error();
        if (N !== x || !a.value) return;
        if (ge.item && !ge.name) {
          const re = await k("/api/v1/catalog/variants?preview=" + encodeURIComponent(ge.item)).catch(() => null);
          ge.name = (J = (_ = re == null ? void 0 : re.rows) == null ? void 0 : _.find((H) => H.item.id === ge.item)) == null ? void 0 : J.item.title;
        }
        if (N !== x || !a.value) return;
        i.value = ge, await xl(), await new Promise((re) => requestAnimationFrame(() => requestAnimationFrame(re))), N === x && a.value && ((he = s.value) != null && he.getClientRects().length) && ((pe = s.value.closest("dialog")) != null && pe.open) && await C(i.value);
      } catch {
        N === x && (h.value = e.t("این اعلان در دسترس نیست.", "Notification unavailable."));
      }
    }
    function R(L) {
      l.value.contains(L.target) || (l.value.open = !1);
    }
    return Vt(() => {
      O(), document.addEventListener("pointerdown", R);
      for (const L of t) window.addEventListener(L.key + "-count", O);
    }), Ft(() => {
      $++, x++, document.removeEventListener("pointerdown", R);
      for (const L of t) window.removeEventListener(L.key + "-count", O);
    }), (L, N) => {
      var _;
      return u(), m(q, null, [
        v("details", {
          ref_key: "menu",
          ref: l,
          class: "head-queue",
          onToggle: N[1] || (N[1] = (J) => l.value.open && O()),
          onKeydown: N[2] || (N[2] = Gt((J) => {
            l.value.open = !1, n.value.focus();
          }, ["esc"]))
        }, [
          v("summary", {
            ref_key: "bell",
            ref: n,
            class: "head-icon",
            "aria-label": e.t("اعلان‌ها", "Notifications") + (c.value && !r.value ? " · " + g(p.value) + e.t(" جدید", " new") : "")
          }, [
            N[6] || (N[6] = v("svg", { "aria-hidden": "true" }, [
              v("use", { href: "/assets/navigation.svg#bell" })
            ], -1)),
            c.value && !r.value && p.value ? (u(), m("small", rd, f(g(p.value)), 1)) : T("", !0)
          ], 8, ud),
          v("div", null, [
            v("strong", null, f(e.t("اعلان‌ها", "Notifications")), 1),
            r.value ? (u(), m("p", dd, [
              W(f(e.t("دریافت اعلان‌ها ناموفق بود.", "Could not load notifications.")) + " ", 1),
              v("button", { onClick: O }, f(e.t("تلاش دوباره", "Retry")), 1)
            ])) : c.value ? o.value.length ? (u(), m("div", vd, [
              (u(!0), m(q, null, ie(o.value, (J) => (u(), m("button", {
                key: J.key,
                class: nt(["notice-row", { pending: !d.value.has(J.key) }]),
                disabled: y.value,
                onClick: (he) => D(J)
              }, [
                v("span", null, f(J.source.title) + " " + f(J.name || J.author || ""), 1),
                v("small", null, f(d.value.has(J.key) ? e.t("خوانده شده", "Read") : e.t("جدید", "New")), 1),
                v("bdi", hd, f(J.text), 1)
              ], 10, md))), 128))
            ])) : (u(), m("p", fd, f(e.t("اعلانی در انتظار بررسی نیست.", "No pending notifications.")), 1)) : (u(), m("p", cd, f(e.t("در حال دریافت…", "Loading…")), 1)),
            e.pages.has("messages") ? (u(), m("a", {
              key: 4,
              href: "#messages",
              onClick: N[0] || (N[0] = (J) => l.value.open = !1)
            }, f(e.t("مدیریت اعلان‌ها", "Manage notifications")), 1)) : T("", !0)
          ])
        ], 544),
        (u(), ce(Hs, { to: "body" }, [
          j(qt, {
            modelValue: a.value,
            "onUpdate:modelValue": N[5] || (N[5] = (J) => a.value = J),
            class: "notice-detail",
            title: ((_ = i.value) == null ? void 0 : _.source.title) || e.t("اعلان", "Notification")
          }, {
            default: se(() => [
              i.value ? (u(), m("div", {
                key: 0,
                class: "notice-content",
                ref_key: "content",
                ref: s
              }, [
                i.value.author || i.value.name ? (u(), m("strong", yd, f([i.value.author, i.value.name].filter(Boolean).join(" · ")), 1)) : T("", !0),
                v("p", pd, f(i.value.text), 1),
                v("a", {
                  href: "#" + i.value.source.key + (i.value.item ? "?item=" + encodeURIComponent(i.value.item) : ""),
                  onClick: N[3] || (N[3] = (J) => a.value = !1)
                }, f(e.t("رفتن به صف بررسی", "Open moderation queue")), 9, gd)
              ], 512)) : h.value ? T("", !0) : (u(), m("p", bd, f(e.t("در حال دریافت…", "Loading…")), 1)),
              h.value ? (u(), m("p", kd, [
                W(f(h.value) + " ", 1),
                i.value ? (u(), m("button", {
                  key: 0,
                  disabled: y.value,
                  onClick: N[4] || (N[4] = (J) => C(i.value))
                }, f(e.t("ثبت دوباره", "Retry")), 9, wd)) : T("", !0)
              ])) : T("", !0)
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ]))
      ], 64);
    };
  }
};
function $d() {
  const e = document.createElement("div");
  e.className = "admin-hint", e.setAttribute("aria-hidden", "true"), e.hidden = !0, document.body.append(e);
  let t = null, l;
  function n() {
    clearTimeout(l), e.hidden = !0, t != null && t.dataset.hintTitle && (t.title = t.dataset.hintTitle, delete t.dataset.hintTitle), t = null;
  }
  function a(i) {
    var r;
    const s = (r = i.target) == null ? void 0 : r.closest("button[aria-label],a[aria-label],summary[aria-label],.workbar a[title]");
    if (!s || t === s || !s.querySelector("svg") || s.closest("dialog") || i.type === "focusin" && !s.matches(":focus-visible")) return;
    const o = s.getAttribute("aria-label") || s.title, d = s.closest(".nav-small .workbar");
    !o || !d && (s.closest(".workbar") || s.innerText.trim()) || (n(), t = s, s.title && (s.dataset.hintTitle = s.title, s.removeAttribute("title")), l = window.setTimeout(() => {
      var $;
      if (!s.isConnected) return n();
      e.textContent = o, e.hidden = !1;
      const c = s.getBoundingClientRect(), h = e.offsetWidth, y = e.offsetHeight;
      let p = c.left + (c.width - h) / 2, g = c.top - y - 8;
      if (d) {
        const x = d.getBoundingClientRect();
        p = d.matches(":dir(rtl)") ? x.left - h - 8 : x.right + 8;
        const k = ($ = document.querySelector("body > header")) == null ? void 0 : $.getBoundingClientRect();
        g = Math.max(c.top + (c.height - y) / 2, ((k == null ? void 0 : k.bottom) ?? 0) + 4);
      } else s.closest(".workbar") ? (p = c.left > h + 8 ? c.left - h - 8 : c.right + 8, g = c.top + (c.height - y) / 2) : g < 6 && (g = c.bottom + 8);
      e.style.left = Math.max(6, Math.min(p, innerWidth - h - 6)) + "px", e.style.top = Math.max(6, Math.min(g, innerHeight - y - 6)) + "px";
    }, 280));
  }
  document.addEventListener("pointerover", (i) => {
    i.pointerType === "mouse" && a(i);
  }), document.addEventListener("focusin", a);
  for (const i of ["pointerout", "focusout"]) document.addEventListener(i, (s) => {
    t && !t.contains(s.relatedTarget) && n();
  });
  document.addEventListener("keydown", (i) => {
    i.key === "Escape" && n();
  }), document.addEventListener("input", n, !0), document.addEventListener("scroll", n, !0), document.addEventListener("click", n, !0), window.addEventListener("resize", n);
}
const Sd = ["width", "height"], xd = ["innerHTML"], Vd = ["href"], Fe = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = typeof icons > "u" ? null : icons;
    return (l, n) => (u(), m("svg", {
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
      z(t) ? (u(), m("g", {
        key: 0,
        innerHTML: z(t)[e.name]
      }, null, 8, xd)) : (u(), m("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, Vd))
    ], 8, Sd));
  }
}, Id = {
  callbackUrl: "نشانی بازخوانی",
  receiptId: "رسید",
  returnUrl: "نشانی بازگشت",
  providerPaymentId: "مرجع درگاه",
  country: "کشور",
  totalInventory: "کل موجودی",
  detail: "شرح",
  occurredAtUtc: "زمان رخداد",
  productSlug: "نشانی کالا",
  resolvedAtUtc: "زمان حل",
  closedAtUtc: "زمان بسته شدن",
  outcome: "نتیجه",
  unread: "خوانده‌نشده",
  settledAtUtc: "تاریخ تسویه",
  commission: "کمیسیون",
  limits: "محدودیت‌ها",
  formatVersion: "نسخهٔ قالب",
  signingKeyId: "کلید امضا",
  allowedMachineHash: "اثر انگشت مجاز",
  boundAtUtc: "زمان اتصال",
  serialNumber: "شماره سریال",
  keyPrefix: "پیشوند کلید",
  expireDate: "انقضا",
  revokedAtUtc: "زمان ابطال",
  statusReason: "علت وضعیت",
  retiredAtUtc: "تاریخ بازنشستگی",
  issuedAt: "زمان صدور",
  publicKeyPem: "کلید عمومی",
  signature: "امضا",
  issuedAtUtc: "تاریخ صدور",
  purpose: "نوع پرداخت",
  providerTrackingCode: "کد پیگیری",
  successNotificationStatus: "وضعیت اطلاع‌رسانی",
  lastOrchestrationAttemptedAt: "آخرین پیگیری",
  successNotificationAttemptedAt: "زمان اطلاع‌رسانی",
  lastOrchestrationError: "خطای پیگیری",
  successNotificationError: "خطای اطلاع‌رسانی",
  secondaryQuantity: "تعداد دوم",
  item: "کالا",
  currency: "ارز",
  saleType: "نوع فروش",
  unit: "واحد",
  primaryUnit: "واحد اصلی",
  secondaryUnit: "واحد دوم",
  accountingRemainder: "مانده حساب",
  remainderWithoutCheque: "مانده بدون چک",
  quantityCreditRemainder: "مانده اعتبار تعدادی",
  creditRemainder: "مانده اعتبار",
  discountRate: "نرخ تخفیف",
  version: "نسخه",
  customerType: "نوع مشتری",
  createdAt: "تاریخ ایجاد",
  updatedAt: "تاریخ ویرایش",
  typeId: "نوع معرف",
  referralType: "نوع معرف",
  phones: "تلفن‌ها",
  addresses: "نشانی‌ها",
  normalized: "شماره استاندارد",
  lastText: "آخرین پیام",
  ownerName: "نام مشتری",
  lastMessageAtUtc: "آخرین پیام",
  referralCode: "کد معرفی",
  validFrom: "شروع اعتبار",
  validTo: "پایان اعتبار",
  usageLimit: "سقف استفاده",
  usedCount: "دفعات استفاده",
  revision: "نسخه",
  isDeleted: "حذف شده",
  activationKey: "کلید فعال‌سازی",
  isEnabled: "فعال",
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
  drafts: "واریزها",
  bankAccountId: "شناسهٔ حساب بانکی",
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
  purchaseId: "فاکتور پرداخت‌شده",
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
}, To = {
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
}, Yi = {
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
}, Ut = (e, t) => t(Id[e] || To[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), Pd = {
  "/v1/api/Receipt": "ثبت رسید مستقل",
  "/v1/api/Receipt/BasedOnInvoice": "ثبت رسید فاکتور",
  "/v1/api/Order/WalletTopUps": "ثبت سفارش شارژ کیف پول",
  "/v1/api/products/{sku}/verify": "بررسی اعتبار کد محصول",
  "/v1/api/Product/WithoutImageExcel/Download/{trackId}": "دریافت فایل محصولات بدون تصویر",
  "/v1/api/Defaults": "نمایش پیش‌فرض‌های کاتالوگ",
  "/v1/api/City/ByProvince/{provinceId}": "شهرهای استان",
  "/v1/api/Province/ByCountry/{countryId}": "استان‌های کشور",
  "/checkout/api/moderation": "صف بررسی دیدگاه‌ها",
  "/checkout/api/ratings/pending": "صف بررسی امتیازها"
};
function Td(e, t, l, n, a, i) {
  var o, d;
  const s = [];
  for (const [r, c] of Object.entries(e.paths))
    if (!(r === "/admin/api/ticket-assignees" || r.includes("/Me/") || r.startsWith("/my-") || r.includes("WalletTopUps") && t !== "order" || r.includes("/Debug/") || r.includes("/Callback/") || r.startsWith("/callback/")) && !(t === "wishlist" && r !== "/admin/api/popular-wishes") && !(t === "identity" && !r.startsWith("/admin/api/sessions")) && !(t === "catalog" && !r.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && r !== "/checkout/api/moderation" || t === "ratings" && r !== "/checkout/api/ratings/pending") && !(t === "notification" && r !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(r)) && !(t === "integration" && !r.startsWith("/integration/")) && !(t === "payment" && ["/v1/api/Payment", "/v1/api/Payment/Refund"].includes(r)) && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(r) || !a && r.startsWith("/signing-keys/"))))
      for (const [h, y] of Object.entries(c)) {
        if (!n && h !== "get") continue;
        const p = r.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((D) => !D.startsWith("{")), g = p[0], $ = p.at(-1), x = {
          get: r.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[h], k = l(
          Pd[r] || (Yi[$] ? (["keys", "Preferences"].includes($) ? x + " " : "") + Yi[$] : p.length > 1 ? x + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[$] || $) : x) + " " + (To[g] || { api: "فروشگاه", media: "رسانه" }[g] || g),
          h.toUpperCase() + " · " + p.join(" / ")
        ), A = ((o = y.requestBody) == null ? void 0 : o.content) || {};
        let O = Mn(e, ((d = A["application/json"]) == null ? void 0 : d.schema) || {});
        if (r === "/attributions/record" && t === "referral") {
          const { purchaseId: D, code: R } = O.properties;
          O = { type: "object", properties: { purchaseId: D, code: R }, required: ["purchaseId", "code"] };
        }
        const C = (y.parameters || []).filter(
          (D) => ["path", "query"].includes(D.in) && !(r === "/tickets/search" && D.name === "preview")
        );
        s.push({
          title: k,
          method: h,
          path: r,
          resource: g,
          params: C,
          schema: O,
          binary: !!y.requestBody && !A["application/json"],
          key: h + " " + r
        });
      }
  return s;
}
function Mn(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function qa(e) {
  return Array.isArray(e) ? e.map(qa) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, l]) => [t, qa(l)])
  ) : e;
}
async function Ke(e, t = "get", l) {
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
const Ad = ["aria-label", "disabled"], Ud = ["src"], Ed = { class: "portrait-editor" }, Od = ["src"], Rd = ["disabled"], Md = ["disabled"], Nd = ["value"], jd = ["value"], Dd = {
  key: 0,
  role: "alert"
}, Ld = ["disabled"], gn = "/admin/api/me", qd = {
  __name: "StaffCard",
  props: ["t", "owner"],
  setup(e) {
    const t = P(), l = P({}), n = P(!1), a = P(!1), i = P("");
    async function s() {
      i.value = "";
      try {
        t.value = await Ke(gn);
      } catch {
        i.value = e.t("بارگیری نمایه ممکن نشد.", "Could not load profile.");
      }
    }
    Vt(s);
    async function o(r) {
      const c = r.target.files[0];
      if (r.target.value = "", !c) return;
      a.value = !0, i.value = "";
      let h;
      try {
        if (c.size > 8388608 || !["image/png", "image/jpeg", "image/webp"].includes(c.type)) throw Error();
        h = await createImageBitmap(c);
        const y = document.createElement("canvas"), p = Math.min(h.width, h.height);
        y.width = y.height = 256;
        const g = y.getContext("2d");
        g.fillStyle = "#fff", g.fillRect(0, 0, 256, 256), g.drawImage(h, (h.width - p) / 2, (h.height - p) / 2, p, p, 0, 0, 256, 256), l.value.portrait = y.toDataURL("image/jpeg", 0.88).split(",")[1];
      } catch {
        i.value = e.t("تصویر معتبر تا ۸ مگابایت انتخاب کنید.", "Choose an image up to 8 MiB.");
      } finally {
        h == null || h.close(), a.value = !1;
      }
    }
    async function d() {
      if (!a.value) {
        a.value = !0;
        try {
          const r = { name: (l.value.name || "").trim(), phone: (l.value.phone || "").replace(/[۰-۹٠-٩]/g, (c) => c.charCodeAt(0) & 15).trim() };
          l.value.portrait !== t.value.portrait && (r.portrait = l.value.portrait), await Ke(gn, "put", r), t.value = await Ke(gn), n.value = !1;
        } catch {
          i.value = e.t("نام و شماره تماس را بررسی کنید.", "Check your details.");
        } finally {
          a.value = !1;
        }
      }
    }
    return (r, c) => {
      var h, y;
      return u(), m(q, null, [
        v("button", {
          class: "profile-button",
          "aria-haspopup": "dialog",
          "aria-label": e.t("نمایهٔ من", "My profile") + " " + (((h = t.value) == null ? void 0 : h.name) || ""),
          disabled: !t.value && !i.value,
          onClick: c[0] || (c[0] = (p) => t.value ? (l.value = { ...t.value }, i.value = "", n.value = !0) : s())
        }, [
          (y = t.value) != null && y.portrait ? (u(), m("img", {
            key: 0,
            class: "staff-photo",
            src: "data:image/jpeg;base64," + t.value.portrait,
            alt: ""
          }, null, 8, Ud)) : (u(), ce(Fe, {
            key: 1,
            class: "staff-placeholder",
            name: "user-round",
            size: 24
          })),
          v("span", null, f(!t.value && i.value ? e.t("تلاش دوباره", "Retry") : e.t("نمایهٔ من", "My profile")), 1)
        ], 8, Ad),
        j(qt, {
          modelValue: n.value,
          "onUpdate:modelValue": c[5] || (c[5] = (p) => n.value = p),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: se(() => [
            v("form", {
              class: "staff-card-form",
              onSubmit: Le(d, ["prevent"])
            }, [
              v("div", Ed, [
                l.value.portrait ? (u(), m("img", {
                  key: 0,
                  class: "staff-photo",
                  src: "data:image/jpeg;base64," + l.value.portrait,
                  alt: ""
                }, null, 8, Od)) : (u(), ce(Fe, {
                  key: 1,
                  class: "staff-placeholder",
                  name: "user-round",
                  size: 32
                })),
                v("input", {
                  hidden: "",
                  ref: "photoInput",
                  type: "file",
                  accept: "image/png,image/jpeg,image/webp",
                  onChange: o
                }, null, 544),
                v("button", {
                  type: "button",
                  disabled: a.value,
                  onClick: c[1] || (c[1] = (p) => r.$refs.photoInput.click())
                }, f(e.t("انتخاب عکس", "Choose photo")), 9, Rd),
                l.value.portrait ? (u(), m("button", {
                  key: 2,
                  type: "button",
                  disabled: a.value,
                  onClick: c[2] || (c[2] = (p) => l.value.portrait = "")
                }, f(e.t("حذف عکس", "Remove photo")), 9, Md)) : T("", !0)
              ]),
              v("label", null, [
                W(f(e.t("ایمیل ورود", "Sign-in email")), 1),
                v("input", {
                  type: "email",
                  dir: "ltr",
                  readonly: "",
                  value: l.value.email
                }, null, 8, Nd)
              ]),
              v("label", null, [
                W(f(e.t("نقش", "Role")), 1),
                v("input", {
                  readonly: "",
                  value: e.owner ? e.t("مالک", "Owner") : l.value.role
                }, null, 8, jd)
              ]),
              v("label", null, [
                W(f(e.t("نام و نام خانوادگی", "Full name")), 1),
                ke(v("input", {
                  "onUpdate:modelValue": c[3] || (c[3] = (p) => l.value.name = p),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [We, l.value.name]
                ])
              ]),
              v("label", null, [
                W(f(e.t("شماره تماس", "Phone")), 1),
                ke(v("input", {
                  "onUpdate:modelValue": c[4] || (c[4] = (p) => l.value.phone = p),
                  type: "tel",
                  dir: "ltr",
                  maxlength: "20",
                  autocomplete: "tel"
                }, null, 512), [
                  [We, l.value.phone]
                ])
              ]),
              i.value ? (u(), m("p", Dd, f(i.value), 1)) : T("", !0),
              v("button", { disabled: a.value }, f(e.t("ذخیره", "Save")), 9, Ld)
            ], 32)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ], 64);
    };
  }
};
function jt(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
function Fd(e, t, l) {
  const n = e.closest(".admin-search"), a = document.createElement("div"), i = document.createElement("div"), s = document.createElement("div");
  a.className = "workspace-results", a.hidden = !0, i.id = "workspace-options", i.setAttribute("role", "listbox"), i.setAttribute("aria-label", l("بخش‌های مدیریت", "Workspaces")), s.className = "search-empty", s.setAttribute("role", "status"), a.append(i, s), n.append(a), e.setAttribute("role", "combobox"), e.setAttribute("aria-autocomplete", "list"), e.setAttribute("aria-expanded", "false"), e.setAttribute("aria-controls", i.id);
  const o = t.map(($) => {
    var O, C, D;
    const x = $.textContent.trim(), k = ((D = (C = (O = $.closest("details")) == null ? void 0 : O.querySelector("summary")) == null ? void 0 : C.firstChild) == null ? void 0 : D.textContent) || "", A = $.hash === "#support" ? "تیکت ticket" : $.hash === "#payments" ? "کیف پول wallet" : "";
    return { link: $, title: x, group: k, terms: [x, k, $.hash.slice(1), A].map(jt) };
  });
  let d = -1, r = [];
  function c() {
    d = -1, a.hidden = !0, e.removeAttribute("aria-activedescendant"), e.setAttribute("aria-expanded", "false");
  }
  function h() {
    e.value = "", c();
  }
  function y($) {
    var k;
    if (!r.length) return;
    (k = i.children[d]) == null || k.setAttribute("aria-selected", "false"), d = ($ + r.length) % r.length;
    const x = i.children[d];
    x.setAttribute("aria-selected", "true"), e.setAttribute("aria-activedescendant", x.id), x.scrollIntoView({ block: "nearest" });
  }
  function p($) {
    var k;
    const x = (k = r[$]) == null ? void 0 : k.link;
    x && (h(), x.click(), e.blur());
  }
  function g() {
    const $ = jt(e.value);
    if (!$) return c();
    r = o.filter((x) => x.terms.some((k) => k.includes($))).sort((x, k) => Number(k.terms[0].includes($)) - Number(x.terms[0].includes($))), i.replaceChildren(), d = -1, e.removeAttribute("aria-activedescendant"), r.forEach(({ title: x, group: k }, A) => {
      const O = document.createElement("div");
      if (O.id = "workspace-option-" + A, O.setAttribute("role", "option"), O.setAttribute("aria-selected", "false"), O.textContent = x, k) {
        const C = document.createElement("small");
        C.textContent = k, O.append(C);
      }
      O.onclick = () => p(A), i.append(O);
    }), s.hidden = r.length > 0, s.textContent = r.length ? "" : l("بخشی پیدا نشد. نام کوتاه‌تری بنویسید.", "No match. Try a shorter name."), a.hidden = !1, a.scrollTop = 0, e.setAttribute("aria-expanded", "true"), y(0);
  }
  a.onmousedown = ($) => $.preventDefault(), e.addEventListener("input", g), e.addEventListener("focus", g), e.addEventListener("blur", c), e.addEventListener("keydown", ($) => {
    if (!$.isComposing) {
      if ($.key === "Escape") {
        $.preventDefault(), h();
        return;
      }
      a.hidden || ($.key === "Enter" && ($.preventDefault(), p(d)), ($.key === "ArrowDown" || $.key === "ArrowUp") && ($.preventDefault(), y(d + ($.key === "ArrowDown" ? 1 : -1))));
    }
  });
  for (const $ of t) $.addEventListener("click", h);
}
const Bd = [
  ["فروش و مالی", "Sales", "orders baskets invoices payments"],
  ["کالا و انبار", "Catalog", "products taxonomy inventory library"],
  ["ارتباط با مشتری", "Customers", "customers support messages reviews ratings"],
  ["موقعیت‌ها", "Locations", "locations provinces cities"],
  ["بازاریابی", "Marketing", "coupons referrals popular"],
  ["ویترین و محتوا", "Storefront", "navigation content themes"],
  ["مدیریت و اتصال", "Administration", "team connections licenses registry reference-integration"]
];
function zd(e, t, l, n) {
  const a = [...e.querySelectorAll("a")], i = [], s = new Set(a.filter((r) => r.hash !== "#overview"));
  let o = {};
  try {
    o = JSON.parse(localStorage.getItem(n) || "{}") || {};
  } catch {
  }
  function d() {
    try {
      localStorage.setItem(n, JSON.stringify(o));
    } catch {
    }
  }
  for (const [r, c, h] of [...Bd, ["سایر", "Other", ""]]) {
    const y = [...s].filter((A) => !h || h.split(" ").includes(A.hash.slice(1)));
    if (!y.length) continue;
    const p = document.createElement("details"), g = document.createElement("summary");
    p.dataset.group = c, g.textContent = l(r, c);
    const $ = document.createElement("small");
    $.className = "nav-count", $.textContent = y.length.toLocaleString(document.documentElement.lang), g.append($), p.append(g);
    const x = /* @__PURE__ */ new Map(), k = { catalog: l("کاتالوگ", "Catalog"), customer: l("مشتریان", "Customers"), identity: l("هویت", "Identity"), content: l("محتوا", "Content") };
    for (const A of y) {
      const O = A.dataset.module || "";
      if (c === "Locations" || !k[O] || y.filter((C) => C.dataset.module === O).length < 2) {
        p.append(A);
        continue;
      }
      if (!x.has(O)) {
        const C = document.createElement("details"), D = document.createElement("summary");
        C.dataset.group = c + "-" + O;
        const R = document.createElement("span");
        R.textContent = k[O], R.className = "branch-title", D.append(R), C.append(D), p.append(C), x.set(O, C), i.push(C), C.open = o[C.dataset.group] ?? !0, o[C.dataset.group] = C.open, D.addEventListener("click", () => {
          o[C.dataset.group] = !C.open, d();
        });
      }
      x.get(O).append(A);
    }
    for (const A of y) s.delete(A);
    p.open = o[c] ?? i.length === 0, o[c] = p.open, g.addEventListener("click", () => {
      o[c] = !p.open, d();
    }), i.push(p), e.append(p);
  }
  return Fd(t, a, l), function(c) {
    var h;
    for (const y of a)
      if (y.hash === c) {
        y.setAttribute("aria-current", "page");
        const p = y.closest("details");
        if (p) {
          p.open = !0;
          const g = (h = p.parentElement) == null ? void 0 : h.closest("details");
          g && (g.open = !0);
        }
        e.clientHeight && (e.scrollTop += y.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else y.removeAttribute("aria-current");
  };
}
const Wd = ["for"], Hd = { class: "ck-entry" }, Kd = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], Jd = ["disabled"], Gd = ["aria-label", "disabled"], Xd = ["aria-label", "aria-multiselectable", "aria-busy", "id"], Yd = ["role", "aria-label"], Qd = { key: 0 }, Zd = ["data-value", "id", "aria-selected", "aria-disabled", "data-active", "onClick"], _d = { "aria-hidden": "true" }, ec = {
  key: 0,
  role: "status"
}, tc = {
  key: 0,
  class: "ck-chips"
}, lc = ["disabled", "aria-label", "onClick"], ac = {
  key: 1,
  "aria-live": "polite"
}, Kt = {
  __name: "ComboBox",
  props: /* @__PURE__ */ ct({
    label: { type: String, required: !0 },
    options: { type: Array, required: !0 },
    required: Boolean,
    multiple: Boolean,
    searchable: Boolean,
    grouped: Boolean,
    navigation: Boolean,
    clearable: Boolean,
    disabled: Boolean,
    loading: Boolean,
    max: Number,
    placeholder: { default: "انتخاب کنید" }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ct(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = pt(e, "modelValue"), a = t, i = da(), s = P(), o = P(), d = P(!1), r = P(""), c = P(-1), h = le(
      () => l.multiple ? n.value ?? [] : n.value == null ? [] : [n.value]
    ), y = le(
      () => l.options.map(
        (H) => typeof H == "string" ? { value: H, label: H } : H
      )
    ), p = le(
      () => new Map(y.value.map((H) => [H.value, H.label]))
    ), g = le(
      () => y.value.map((H) => {
        const ee = l.grouped ? H.group || "سایر" : "";
        return {
          item: H,
          key: ee,
          term: jt(H.label + " " + ee + " " + (H.keywords || ""))
        };
      })
    ), $ = le(() => {
      const H = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const ee = jt(r.value);
      for (const { item: S, key: I, term: b } of g.value)
        b.includes(ee) && (H.has(I) || H.set(I, []), H.get(I).push(S));
      let K = 0;
      return Array.from(H, ([S, I]) => ({
        name: S,
        rows: I.map((b) => ({ ...b, index: K++ }))
      }));
    }), x = le(() => $.value.flatMap((H) => H.rows)), k = (H) => h.value.includes(H.value), A = (H) => H.disabled || !k(H) && l.multiple && l.max != null && h.value.length >= l.max, O = le(() => x.value.filter((H) => !A(H)));
    function C(H) {
      c.value = H, xl(
        () => {
          var ee, K;
          return (K = (ee = s.value) == null ? void 0 : ee.querySelector('[data-active="true"]')) == null ? void 0 : K.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function D() {
      var H;
      C(((H = O.value.find(k) || O.value[0]) == null ? void 0 : H.index) ?? -1);
    }
    He(O, () => {
      d.value && D();
    }), He(r, (H) => a("search", H)), He(
      () => l.disabled,
      (H) => {
        H && J();
      }
    );
    function R() {
      o.value.focus(), d.value ? J() : _();
    }
    const L = P();
    function N() {
      if (!d.value || !L.value) return;
      const H = s.value.getBoundingClientRect(), ee = L.value, K = Math.max(H.width, 184), S = getComputedStyle(s.value).direction === "rtl" ? H.right - K : H.left, I = innerHeight - H.bottom < 190 && H.top > innerHeight - H.bottom;
      Object.assign(ee.style, {
        width: K + "px",
        left: Math.max(8, Math.min(S, innerWidth - K - 8)) + "px",
        top: I ? "auto" : H.bottom + 5 + "px",
        bottom: I ? innerHeight - H.top + 5 + "px" : "auto"
      });
    }
    He(d, (H, ee, K) => {
      !l.navigation || !H || (N(), window.addEventListener("scroll", N, !0), window.addEventListener("resize", N), K(() => {
        window.removeEventListener("scroll", N, !0), window.removeEventListener("resize", N);
      }));
    }, { flush: "post" });
    function _() {
      l.disabled || d.value || (d.value = !0, D());
    }
    function J() {
      d.value = !1, r.value = "", c.value = -1;
    }
    function he(H) {
      n.value = h.value.filter((ee) => ee !== H), o.value.focus();
    }
    function pe(H) {
      !H || A(H) || (l.multiple ? (k(H) ? he(H.value) : n.value = [...h.value, H.value], r.value = "") : (l.navigation ? a("navigate", H.value) : n.value = H.value, J()), o.value.focus());
    }
    function ge(H) {
      if (H.isComposing) return;
      if (H.key === "Backspace" && l.multiple && !r.value && h.value.length) {
        H.preventDefault(), he(h.value.at(-1));
        return;
      }
      if (H.key === "Escape" && d.value) {
        H.preventDefault(), H.stopPropagation(), J();
        return;
      }
      if (H.key === "Tab") {
        J();
        return;
      }
      if (H.key === "Enter" || !l.searchable && H.key === " ") {
        H.preventDefault(), d.value ? pe(x.value[c.value]) : _();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(H.key) || l.searchable && ["Home", "End"].includes(H.key) && r.value)
        return;
      H.preventDefault();
      const ee = O.value, K = d.value;
      if (_(), !ee.length) return;
      const S = ee.findIndex((b) => b.index === c.value), I = H.key === "Home" ? 0 : H.key === "End" ? ee.length - 1 : K ? (S + (H.key === "ArrowDown" ? 1 : -1) + ee.length) % ee.length : H.key === "ArrowUp" ? ee.length - 1 : Math.max(S, 0);
      C(ee[I].index);
    }
    function re(H) {
      var ee;
      !s.value.contains(H.target) && !((ee = s.value.closest("dialog")) != null && ee.contains(H.target)) && J();
    }
    return Vt(() => document.addEventListener("pointerdown", re)), Ft(() => document.removeEventListener("pointerdown", re)), (H, ee) => (u(), m("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: ee[4] || (ee[4] = (K) => {
        s.value.contains(K.relatedTarget) || J();
      })
    }, [
      v("label", { for: z(i) }, f(e.label), 9, Wd),
      v("div", Hd, [
        v("input", {
          ref_key: "input",
          ref: o,
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !h.value.some((K) => K != null && K !== ""),
          id: z(i),
          "aria-expanded": d.value,
          "aria-controls": z(i) + "-list",
          "aria-activedescendant": d.value && c.value >= 0 ? z(i) + "-opt" + c.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: d.value && e.searchable ? r.value : e.multiple ? "" : p.value.get(n.value) ?? n.value ?? "",
          placeholder: d.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: ge,
          onClick: _,
          onInput: ee[0] || (ee[0] = (K) => {
            _(), r.value = K.target.value;
          })
        }, null, 40, Kd),
        e.clearable && h.value.length ? (u(), m("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: ee[1] || (ee[1] = (K) => {
            n.value = e.multiple ? [] : null, J(), o.value.focus();
          })
        }, " × ", 8, Jd)) : T("", !0),
        v("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": d.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: ee[2] || (ee[2] = Le(() => {
          }, ["prevent"])),
          onClick: R
        }, [...ee[5] || (ee[5] = [
          v("svg", {
            width: "14",
            height: "14",
            viewBox: "0 0 16 16",
            "aria-hidden": "true"
          }, [
            v("path", {
              d: "M3 6l5 5 5-5",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5"
            })
          ], -1)
        ])], 40, Gd)
      ]),
      ke(v("div", {
        class: "ck-list",
        ref_key: "popup",
        ref: L,
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: z(i) + "-list",
        onMousedown: ee[3] || (ee[3] = Le(() => {
        }, ["prevent"]))
      }, [
        (u(!0), m(q, null, ie($.value, (K) => (u(), m("div", {
          key: K.name,
          role: K.name ? "group" : void 0,
          "aria-label": K.name || void 0
        }, [
          K.name ? (u(), m("strong", Qd, f(K.name), 1)) : T("", !0),
          (u(!0), m(q, null, ie(K.rows, (S) => (u(), m("div", {
            key: S.value,
            "data-value": S.value,
            role: "option",
            id: z(i) + "-opt" + S.index,
            "aria-selected": k(S),
            "aria-disabled": !!A(S),
            "data-active": c.value === S.index,
            onClick: (I) => pe(S)
          }, [
            W(f(S.label), 1),
            v("span", _d, f(k(S) ? "✓" : ""), 1)
          ], 8, Zd))), 128))
        ], 8, Yd))), 128)),
        x.value.length ? T("", !0) : (u(), m("p", ec, f(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Xd), [
        [$l, d.value]
      ]),
      e.multiple && h.value.length ? (u(), m("div", tc, [
        (u(!0), m(q, null, ie(h.value, (K) => (u(), m("span", {
          class: "pill",
          key: K
        }, [
          W(f(p.value.get(K) ?? K), 1),
          v("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (p.value.get(K) ?? K),
            onClick: (S) => he(K)
          }, " × ", 8, lc)
        ]))), 128))
      ])) : T("", !0),
      e.multiple && e.max != null ? (u(), m("small", ac, f(h.value.length) + " از " + f(e.max) + " انتخاب شده", 1)) : T("", !0)
    ], 544));
  }
}, Ze = {
  __name: "SelectBox",
  setup(e) {
    const t = P(), l = Al([]), n = P(), a = P(""), i = P(!1), s = P(!1);
    let o = "";
    function d() {
      var g, $, x;
      const c = (g = t.value) == null ? void 0 : g.querySelector("select");
      if (!c) return;
      const h = Array.from(c.options, (k, A) => ({ label: k.label, value: A, disabled: k.disabled })), y = JSON.stringify(h);
      y !== o && (l.value = h, o = y), n.value = c.selectedIndex < 0 ? null : c.selectedIndex, i.value = c.disabled, s.value = c.required && !c.value;
      const p = c.closest("label");
      a.value = c.getAttribute("aria-label") || ((x = ($ = p == null ? void 0 : p.firstChild) == null ? void 0 : $.textContent) == null ? void 0 : x.trim()) || c.name || "انتخاب";
    }
    function r(c) {
      const h = t.value.querySelector("select");
      h.selectedIndex = c, h.dispatchEvent(new Event("change", { bubbles: !0 })), xl(d);
    }
    return Vt(d), Ys(d), (c, h) => (u(), m("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      v("span", {
        hidden: "",
        onChange: d,
        onInvalidCapture: h[0] || (h[0] = Le((y) => {
          var p;
          return (p = t.value.querySelector("input")) == null ? void 0 : p.focus();
        }, ["prevent"]))
      }, [
        $t(c.$slots, "default")
      ], 32),
      j(Kt, {
        label: a.value,
        options: l.value,
        disabled: i.value,
        required: s.value,
        searchable: l.value.length > 6,
        "model-value": n.value,
        "onUpdate:modelValue": r
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, nc = { class: "dt-photo" }, ic = ["src", "alt"], Qi = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, l = P(!1);
    return He(
      () => t.src,
      () => l.value = !1
    ), (n, a) => (u(), m("span", nc, [
      e.src && !l.value ? (u(), m("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: a[0] || (a[0] = (i) => l.value = !0)
      }, null, 40, ic)) : (u(), ce(Fe, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function sc(e, t, { search: l = "", filters: n = {}, sort: a = [], locale: i = "fa" }) {
  const s = jt(l), o = t.filter((h) => h.searchable !== !1), d = [];
  for (const { key: h, type: y } of t) {
    const p = n[h];
    if (p != null) {
      if (y === "number" || y === "date") {
        const g = y === "number" ? ($) => Number(
          String($).replace(/[۰-۹٠-٩]/g, (x) => x.charCodeAt(0) & 15)
        ) : String;
        for (const $ of ["min", "max"]) {
          if (p[$] == null || p[$] === "") continue;
          const x = g(p[$]);
          d.push(
            (k) => k[h] != null && k[h] !== "" && ($ === "min" ? g(k[h]) >= x : g(k[h]) <= x)
          );
        }
      } else if (Array.isArray(p)) {
        if (p.length) {
          const g = new Set(p);
          d.push(($) => g.has($[h]));
        }
      } else if (jt(p)) {
        const g = jt(p);
        d.push(($) => jt($[h]).includes(g));
      }
    }
  }
  const r = s || d.length ? e.filter(
    (h) => d.every((y) => y(h)) && (!s || o.some((y) => jt(h[y.key]).includes(s)))
  ) : e;
  if (!a.length) return r;
  const c = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return r.slice().sort((h, y) => {
    for (const { key: p, desc: g } of a) {
      const $ = h[p], x = y[p];
      if ($ == null && x == null) continue;
      if ($ == null || x == null) return $ == null ? 1 : -1;
      const k = typeof $ == "number" && typeof x == "number" ? $ - x : c($, x);
      if (k) return g ? -k : k;
    }
    return 0;
  });
}
function oc(e, t, l) {
  return l ? e.slice((t - 1) * l, t * l) : e;
}
function uc(e, t, l) {
  const n = e.find((i) => i.key === t), a = l ? e.slice() : [];
  return n ? n.desc ? a.filter((i) => i.key !== t) : l ? a.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...a, { key: t, desc: !1 }];
}
function rc(e, t) {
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
function ga(e, t = {}) {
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
const Vl = ({ tone: e = "info", toast: t }, { slots: l, emit: n }) => {
  var a;
  return me(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (a = l.default) == null ? void 0 : a.call(l),
      t && me(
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
Vl.props = { tone: String, toast: Boolean };
Vl.emits = ["dismiss"];
const Nn = ({ skeleton: e, label: t = "در حال بارگذاری" }) => me("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  me("span", { class: e ? "ck-hidden" : "ck-spin" }),
  me("span", { class: e ? "ck-hidden" : "" }, t)
]);
Nn.props = { skeleton: Boolean, label: String };
const ri = ({ title: e }, { slots: t }) => {
  var l, n;
  return me("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    me("h3", e),
    (n = t.default) == null ? void 0 : n.call(t)
  ]);
};
ri.props = ["title"];
const fa = ({ modelValue: e, total: t, edges: l, label: n = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
  const s = (d, r) => me(
    "button",
    {
      type: "button",
      "aria-label": r || (a === "fa" ? "صفحهٔ " : "Page ") + d.toLocaleString(a),
      disabled: d < 1 || d > t || l && !!r && d === e,
      "aria-current": !r && e === d ? "page" : void 0,
      onClick: () => i("update:modelValue", d)
    },
    r ? me("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": !0, style: { transform: ["اول", "First", "قبلی", "Previous"].includes(r) === (a === "fa") ? "rotate(180deg)" : "none" } }, [me("path", { fill: "none", stroke: "currentColor", "stroke-width": 2, d: ["اول", "First", "آخر", "Last"].includes(r) ? "M12 6l-6 6 6 6 M19 6l-6 6 6 6" : "M15 6l-6 6 6 6" })]) : d.toLocaleString(a)
  ), o = Math.max(1, Math.min(e - 1, t - 2));
  return me("nav", { class: "ck-pages", "aria-label": n }, [
    l && s(1, a === "fa" ? "اول" : "First"),
    s(e - 1, a === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (d, r) => s(o + r)),
    s(e + 1, a === "fa" ? "بعدی" : "Next"),
    l && s(t, a === "fa" ? "آخر" : "Last")
  ]);
};
fa.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
fa.emits = ["update:modelValue"];
const dc = ["aria-label", "placeholder", "onKeydown"], cc = ["aria-label"], fc = {
  __name: "SearchBox",
  props: /* @__PURE__ */ ct({
    label: { default: "جست‌وجو" },
    clearLabel: String,
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = pt(e, "modelValue"), n = P(l.value), a = P();
    let i;
    He(l, (r) => {
      clearTimeout(i), n.value = r;
    });
    function s() {
      clearTimeout(i), l.value = n.value;
    }
    function o() {
      n.value = "", s();
    }
    function d() {
      clearTimeout(i), i = setTimeout(s, t.delay);
    }
    return Ft(() => clearTimeout(i)), (r, c) => (u(), m("div", {
      class: "ck-search",
      onClick: c[2] || (c[2] = (h) => a.value.focus())
    }, [
      $t(r.$slots, "default"),
      ke(v("input", {
        ref_key: "field",
        ref: a,
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": c[0] || (c[0] = (h) => n.value = h),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: d,
        onKeydown: [
          Gt(Le(s, ["prevent"]), ["enter"]),
          Gt(Le(o, ["prevent"]), ["esc"])
        ]
      }, null, 40, dc), [
        [We, n.value]
      ]),
      e.clearLabel && n.value ? (u(), m("button", {
        key: 0,
        type: "button",
        class: "clear-query",
        "aria-label": e.clearLabel,
        onClick: c[1] || (c[1] = (h) => {
          o(), a.value.focus();
        })
      }, [...c[3] || (c[3] = [
        v("svg", {
          "aria-hidden": "true",
          width: "16",
          height: "16",
          viewBox: "0 0 16 16"
        }, [
          v("path", {
            d: "M4 4l8 8m0-8-8 8",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round"
          })
        ], -1)
      ])], 8, cc)) : T("", !0)
    ]));
  }
}, vc = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], mc = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, lt = {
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
    return (t, l) => (u(), m("button", {
      type: e.type,
      class: nt(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (u(), m("span", mc)) : $t(t.$slots, "icon", { key: 1 }),
      $t(t.$slots, "default")
    ], 10, vc));
  }
}, cl = 864e5, hc = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), yc = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), Ul = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function on(e) {
  const {
    month: t,
    day: l,
    year: n
  } = Object.fromEntries(
    hc.formatToParts(e * cl).map((a) => [a.type, Number(a.value)])
  );
  return { year: n, month: t, date: l };
}
const jn = (e) => new Date(e * cl).toISOString().slice(0, 10), ba = (e) => Date.parse(e + "T00:00:00Z") / cl;
function bn() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / cl;
}
function pc(e) {
  const { year: t, month: l, date: n } = on(e);
  return Ul(
    [t, String(l).padStart(2, "0"), String(n).padStart(2, "0")].join(
      "/"
    )
  );
}
function un(e, t = 1) {
  const l = Date.UTC(e + 621, 2, 25) / cl;
  return l - on(l).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const Zi = un(1200), _i = un(1600) - 1, kn = (e) => (e % 7 + 12) % 7;
function Ao(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (l) => l.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function gc(e) {
  const t = Ao(e);
  if (!t) return null;
  const [l, n, a] = t;
  if (l < 1200 || l > 1599 || n < 1 || n > 12 || a < 1 || a > 31) return null;
  const i = un(l, n) + a - 1;
  return on(i).month === n ? i : null;
}
const bc = { months: yc, parts: on, start: un, display: pc, parse: gc }, Uo = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * cl);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / cl;
  },
  display(e) {
    return Ul(jn(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = Ao(e);
    if (!t) return null;
    const [l, n, a] = t;
    if (l < 1e3 || n < 1 || n > 12 || a < 1 || a > 31) return null;
    const i = Date.UTC(l, n - 1, a) / cl;
    return Uo.parts(i).month === n ? i : null;
  }
}, kc = { class: "ck-field" }, wc = ["for"], Cc = { class: "ck-date" }, $c = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], Sc = ["aria-label", "disabled"], xc = ["id"], Vc = ["aria-label"], Ic = { class: "between" }, Pc = { class: "ck-month" }, Tc = ["disabled"], Ac = ["value"], Uc = ["value", "disabled"], Ec = ["value"], Oc = ["value"], Rc = ["disabled"], Mc = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], Nc = { class: "ck-actions" }, jc = ["disabled"], Fa = {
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
    const t = e, l = le(
      () => t.calendar === "gregory" ? Uo : bc
    ), n = (S) => l.value.parts(S), a = (S, I) => l.value.start(S, I), i = (S) => l.value.display(S), s = (S) => l.value.parse(S), o = le(() => l.value.months), d = pt(e, "modelValue"), r = da(), c = P(), h = P(), y = P(""), p = P(""), g = P(bn()), $ = P(bn()), x = le(
      () => t.min ? Math.max(Zi, ba(t.min)) : Zi
    ), k = le(
      () => t.max ? Math.min(_i, ba(t.max)) : _i
    ), A = le(() => d.value ? ba(d.value) : null), O = le(() => n(g.value)), C = le(() => a(O.value.year, O.value.month)), D = le(
      () => O.value.month === 12 ? a(O.value.year + 1) : a(O.value.year, O.value.month + 1)
    ), R = le(
      () => Array.from(
        { length: Math.max(0, n(k.value).year - n(x.value).year + 1) },
        (S, I) => n(x.value).year + I
      )
    );
    function L(S) {
      return S >= x.value && S <= k.value;
    }
    function N(S = "") {
      var I;
      p.value = S, (I = h.value) == null || I.setCustomValidity(S);
    }
    function _(S) {
      N(
        S == null ? y.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : L(S) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    He(
      [d, h, l],
      ([S]) => {
        const I = S ? ba(S) : null;
        y.value = I === null ? "" : Number.isFinite(I) ? i(I) : S, S ? _(I) : N();
      },
      { immediate: !0 }
    ), He([x, k], () => _(s(y.value)));
    function J() {
      const S = s(y.value);
      _(S), p.value || (d.value = S === null ? "" : jn(S), S !== null && (y.value = i(S)));
    }
    function he(S) {
      L(S) && (d.value = jn(S), y.value = i(S), N(), c.value.close());
    }
    function pe() {
      y.value = "", d.value = "", N(), c.value.close(), h.value.focus();
    }
    function ge(S, I = !0) {
      g.value = Math.max(x.value, Math.min(k.value, S)), I && xl(() => {
        var b;
        return (b = c.value.querySelector('[tabindex="0"]')) == null ? void 0 : b.focus();
      });
    }
    function re() {
      $.value = bn(), c.value.showModal(), ge(Number.isFinite(A.value) ? A.value : $.value);
    }
    function H(S, I, b = !1) {
      const w = I === 12 ? a(S + 1) : a(S, I + 1);
      ge(Math.min(a(S, I) + O.value.date - 1, w - 1), b);
    }
    function ee(S, I = !1) {
      const { year: b, month: w } = n(S > 0 ? D.value : C.value - 1);
      H(b, w, I);
    }
    function K(S) {
      const I = g.value, b = getComputedStyle(c.value).direction === "rtl", w = {
        ArrowLeft: b ? 1 : -1,
        ArrowRight: b ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -kn(I),
        End: 6 - kn(I)
      }[S.key];
      if (w !== void 0) ge(I + w);
      else if (["PageUp", "PageDown"].includes(S.key)) {
        const X = S.key === "PageUp" ? -1 : 1;
        S.shiftKey ? H(O.value.year + X, O.value.month, !0) : ee(X, !0);
      } else return;
      S.preventDefault();
    }
    return (S, I) => (u(), m("div", kc, [
      v("label", { for: z(r) }, f(e.label), 9, wc),
      v("div", Cc, [
        ke(v("input", {
          ref_key: "input",
          ref: h,
          id: z(r),
          "onUpdate:modelValue": I[0] || (I[0] = (b) => y.value = b),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!p.value,
          "aria-describedby": z(r) + "hint",
          onInput: I[1] || (I[1] = (b) => N()),
          onInvalid: I[2] || (I[2] = (b) => _(s(y.value))),
          onBlur: J,
          onKeydown: [
            Gt(Le(J, ["prevent"]), ["enter"]),
            Gt(Le(re, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, $c), [
          [We, y.value]
        ]),
        v("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || x.value > k.value,
          onClick: re
        }, [...I[10] || (I[10] = [
          v("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            v("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            v("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, Sc)
      ]),
      v("small", {
        id: z(r) + "hint",
        "aria-live": "polite",
        class: nt({ "ck-error": p.value })
      }, f(p.value || "سال / ماه / روز"), 11, xc),
      v("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: c,
        "aria-label": "انتخاب " + e.label,
        onClick: I[9] || (I[9] = Le((b) => c.value.close(), ["self"]))
      }, [
        v("div", null, [
          v("div", Ic, [
            v("strong", null, f(e.label), 1),
            v("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: I[3] || (I[3] = (b) => c.value.close())
            }, " × ")
          ]),
          v("div", Pc, [
            v("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: C.value <= x.value,
              onClick: I[4] || (I[4] = (b) => ee(-1))
            }, " ‹ ", 8, Tc),
            j(Ze, null, {
              default: se(() => [
                v("select", {
                  "aria-label": "ماه",
                  value: O.value.month,
                  onChange: I[5] || (I[5] = (b) => H(O.value.year, +b.target.value))
                }, [
                  (u(!0), m(q, null, ie(o.value, (b, w) => (u(), m("option", {
                    key: b,
                    value: w + 1,
                    disabled: w + 1 < (O.value.year === n(x.value).year ? n(x.value).month : 1) || w + 1 > (O.value.year === n(k.value).year ? n(k.value).month : 12)
                  }, f(b), 9, Uc))), 128))
                ], 40, Ac)
              ]),
              _: 1
            }),
            j(Ze, null, {
              default: se(() => [
                v("select", {
                  "aria-label": "سال",
                  value: O.value.year,
                  onChange: I[6] || (I[6] = (b) => H(+b.target.value, O.value.month))
                }, [
                  (u(!0), m(q, null, ie(R.value, (b) => (u(), m("option", {
                    key: b,
                    value: b
                  }, f(z(Ul)(b)), 9, Oc))), 128))
                ], 40, Ec)
              ]),
              _: 1
            }),
            v("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: D.value > k.value,
              onClick: I[7] || (I[7] = (b) => ee(1))
            }, " › ", 8, Rc)
          ]),
          v("div", {
            class: "ck-grid",
            onKeydown: K
          }, [
            (u(), m(q, null, ie(["ش", "ی", "د", "س", "چ", "پ", "ج"], (b) => v("small", { key: b }, f(b), 1)), 64)),
            (u(!0), m(q, null, ie(z(kn)(C.value), (b) => (u(), m("span", {
              key: "pad" + b
            }))), 128)),
            (u(!0), m(q, null, ie(D.value - C.value, (b) => (u(), m("button", {
              type: "button",
              key: b,
              "aria-label": z(Ul)(b) + " " + o.value[O.value.month - 1] + " " + z(Ul)(O.value.year),
              tabindex: C.value + b - 1 === g.value ? 0 : -1,
              disabled: !L(C.value + b - 1),
              "aria-current": C.value + b - 1 === $.value ? "date" : void 0,
              "aria-pressed": C.value + b - 1 === A.value,
              onClick: (w) => he(C.value + b - 1)
            }, f(z(Ul)(b)), 9, Mc))), 128))
          ], 32),
          v("div", Nc, [
            v("button", {
              type: "button",
              disabled: !L($.value),
              onClick: I[8] || (I[8] = (b) => he($.value))
            }, " امروز", 8, jc),
            e.required ? T("", !0) : (u(), m("button", {
              key: 0,
              type: "button",
              onClick: pe
            }, " پاک کردن "))
          ])
        ])
      ], 8, Vc)
    ]));
  }
}, Dc = { class: "ck-field" }, Lc = ["for"], qc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Fc = ["value"], Bc = ["aria-required", "id", "aria-describedby", "aria-invalid"], zc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Wc = ["id"], Hc = { key: 0 }, _e = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = pt(e, "modelValue"), l = da();
    return (n, a) => (u(), m("div", Dc, [
      v("label", { for: z(l) }, f(e.label), 9, Lc),
      e.options ? (u(), ce(Ze, { key: 0 }, {
        default: se(() => [
          ke(v("select", dl(n.$attrs, {
            "aria-required": !!n.$attrs.required || n.$attrs.required === "",
            id: z(l),
            "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
            "aria-describedby": z(l) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (u(!0), m(q, null, ie(e.options, (i) => (u(), m("option", {
              key: i,
              value: i
            }, f(i), 9, Fc))), 128))
          ], 16, qc), [
            [it, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? ke((u(), m("textarea", dl({ key: 1 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: z(l),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": z(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Bc)), [
        [We, t.value]
      ]) : ke((u(), m("input", dl({ key: 2 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: z(l),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": z(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, zc)), [
        [Po, t.value]
      ]),
      v("small", {
        id: z(l) + "-hint",
        class: nt({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        W(f(e.error || e.help), 1),
        e.counter && !e.error && n.$attrs.maxlength ? (u(), m("span", Hc, f(String(t.value ?? "").length) + " از " + f(n.$attrs.maxlength) + " نویسه", 1)) : T("", !0)
      ], 10, Wc)
    ]));
  }
}), Kc = {
  key: 0,
  role: "group",
  class: "inline-filters",
  "aria-label": "فیلتر ستون‌ها"
}, Jc = { key: 1 }, Gc = { class: "row" }, Xc = {
  __name: "TableFilters",
  props: /* @__PURE__ */ ct({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ct(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = pt(e, "modelValue"), a = t, i = P({});
    He(n, (o) => {
      o && (i.value = Object.fromEntries(
        l.columns.map((d) => [
          d.key,
          JSON.parse(
            JSON.stringify(
              l.filters[d.key] ?? (d.options ? [] : ["number", "date"].includes(d.type) ? {} : "")
            )
          )
        ])
      ));
    });
    function s() {
      const o = {};
      for (const [d, r] of Object.entries(i.value))
        r != null && (typeof r == "object" ? Object.values(r).some((c) => c != null && c !== "") : String(r).trim()) && (o[d] = r);
      a("apply", o), n.value = !1;
    }
    return (o, d) => n.value ? (u(), m("div", Kc, [
      n.value ? (u(), m("form", {
        key: 0,
        class: "dt-form",
        onSubmit: Le(s, ["prevent"])
      }, [
        (u(!0), m(q, null, ie(e.columns, (r) => (u(), m(q, {
          key: r.key
        }, [
          r.options ? (u(), ce(Kt, {
            key: 0,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (c) => i.value[r.key] = c,
            label: r.label,
            options: r.options,
            searchable: "",
            multiple: "",
            clearable: ""
          }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : r.type === "date" || r.type === "number" ? (u(), m("fieldset", Jc, [
            v("legend", null, f(r.label), 1),
            r.type === "date" ? (u(), m(q, { key: 0 }, [
              j(Fa, {
                label: "از تاریخ",
                modelValue: i.value[r.key].min,
                "onUpdate:modelValue": (c) => i.value[r.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              j(Fa, {
                label: "تا تاریخ",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (c) => i.value[r.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64)) : (u(), m(q, { key: 1 }, [
              j(_e, {
                label: "حداقل",
                type: "number",
                step: "any",
                modelValue: i.value[r.key].min,
                "onUpdate:modelValue": (c) => i.value[r.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              j(_e, {
                label: "حداکثر",
                type: "number",
                step: "any",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (c) => i.value[r.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64))
          ])) : (u(), ce(_e, {
            key: 2,
            label: r.label,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (c) => i.value[r.key] = c
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        v("div", Gc, [
          j(lt, { type: "submit" }, {
            default: se(() => [...d[1] || (d[1] = [
              W("اعمال فیلتر", -1)
            ])]),
            _: 1
          }),
          j(lt, {
            variant: "ghost",
            onClick: d[0] || (d[0] = (r) => {
              a("apply", {}), n.value = !1;
            })
          }, {
            default: se(() => [...d[2] || (d[2] = [
              W("پاک کردن همه", -1)
            ])]),
            _: 1
          })
        ])
      ], 32)) : T("", !0)
    ])) : T("", !0);
  }
}, Yc = ["data-view", "data-density"], Qc = { class: "dt-head" }, Zc = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, _c = ["title", "aria-label", "aria-pressed", "onClick"], ef = {
  key: 0,
  class: "dt-tools dt-primary"
}, tf = { key: 0 }, lf = ["aria-expanded"], af = {
  key: 2,
  class: "inline-config",
  role: "group",
  "aria-label": "تنظیمات نمایش"
}, nf = { class: "dt-form" }, sf = { key: 0 }, of = { key: 1 }, uf = ["checked", "disabled", "onChange"], rf = ["aria-pressed", "aria-label", "onClick"], df = ["disabled", "aria-label", "onClick"], cf = ["disabled", "aria-label", "onClick"], ff = { key: 2 }, vf = {
  key: 3,
  class: "dt-tools"
}, mf = ["onClick"], hf = {
  key: 4,
  class: "dt-tools dt-selection"
}, yf = {
  key: 5,
  class: "dt-cardtools"
}, pf = { key: 0 }, gf = ["disabled", "checked", "indeterminate"], bf = ["value"], kf = ["onClick"], wf = {
  key: 6,
  class: "dt-records"
}, Cf = ["onClick"], $f = { class: "dt-record-top" }, Sf = ["type", "name", "aria-label", "checked", "onChange"], xf = { class: "dt-record-title" }, Vf = ["aria-expanded", "onClick"], If = {
  key: 1,
  class: "dt-description"
}, Pf = ["aria-label", "aria-busy"], Tf = ["aria-label"], Af = {
  key: 0,
  style: { width: "48px" }
}, Uf = {
  key: 1,
  style: { width: "48px" }
}, Ef = {
  key: 0,
  scope: "col"
}, Of = ["disabled", "checked", "indeterminate"], Rf = {
  key: 1,
  class: "ck-hidden"
}, Mf = {
  key: 1,
  scope: "col"
}, Nf = ["aria-sort"], jf = ["onClick", "title"], Df = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], Lf = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, qf = { key: 0 }, Ff = ["onClick"], Bf = { key: 0 }, zf = ["type", "name", "aria-label", "checked", "onChange"], Wf = { key: 1 }, Hf = ["aria-label", "aria-expanded", "onClick"], Kf = {
  key: 2,
  class: "dt-actions"
}, Jf = { class: "record-actions" }, Gf = { key: 0 }, Xf = ["colspan"], Yf = {
  key: 8,
  class: "dt-message"
}, Qf = {
  key: 9,
  class: "dt-message"
}, Zf = {
  key: 10,
  class: "dt-message"
}, _f = {
  key: 11,
  class: "dt-foot"
}, ev = {
  key: 0,
  class: "page-size"
}, tv = ["value"], lv = { "aria-live": "polite" }, Il = {
  __name: "DataTable",
  props: /* @__PURE__ */ ct({
    actionWidth: { type: Number, default: 96 },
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
  emits: /* @__PURE__ */ ct(["open", "retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const l = e, n = t;
    function a(Z, G) {
      var M;
      !Z.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((M = window.getSelection()) != null && M.toString()) && n("open", G);
    }
    const i = pt(e, "selected"), s = le(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), o = P(!1), d = da(), r = P(1), c = P(l.sizes[0]), h = P(""), y = P({}), p = P([]), g = P(/* @__PURE__ */ new Set()), $ = P(!1), x = P(!1), k = Al({ rows: [], total: 0 }), A = P(!1), O = P(!1), C = P(0), D = le(() => l.loading || A.value), R = le(
      () => l.error || (O.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), L = (Z) => Z.toLocaleString(l.locale), N = (Z) => Z[l.rowKey], _ = le(
      () => l.columns.filter((Z) => Z.filterable !== !1)
    ), J = le((Z) => {
      const G = {
        locale: l.locale,
        search: s.value.search ? h.value : "",
        sort: s.value.sort ? p.value : [],
        filters: s.value.filters ? { ...y.value } : {}
      };
      return Z && Z.search === G.search && Z.locale === G.locale && JSON.stringify(Z.sort) === JSON.stringify(G.sort) && JSON.stringify(Z.filters) === JSON.stringify(G.filters) ? Z : G;
    }), he = le(() => [...l.sizes].sort((Z, G) => Z - G)), pe = le(() => s.value.pagination ? c.value : 0);
    He(
      [J, pe],
      () => {
        r.value = 1, g.value.clear();
      },
      { flush: "sync" }
    ), He(
      () => l.sizes,
      (Z) => {
        Z.includes(c.value) || (c.value = Z[0]);
      }
    ), He(
      () => s.value.selection,
      () => i.value = []
    ), He(
      () => s.value.multiSort,
      (Z) => {
        Z || (p.value = p.value.slice(0, 1));
      }
    );
    const ge = le(
      () => l.loadPage ? k.value.rows : sc(l.rows, l.columns, J.value)
    ), re = le(
      () => l.loadPage ? k.value.total : ge.value.length
    ), H = le(
      () => pe.value ? Math.max(1, Math.ceil(re.value / pe.value)) : 1
    );
    He([r], () => g.value.clear()), He(H, (Z) => {
      r.value > Z && (r.value = Z);
    });
    const ee = le(
      () => l.loadPage ? ge.value : oc(ge.value, r.value, pe.value)
    );
    He(ee, (Z) => n("visible", Z), { immediate: !0 }), He(
      [() => l.loadPage, J, r, pe, C],
      async ([Z, G, M, Pe], Te, ut) => {
        if (A.value = !1, O.value = !1, !Z) return;
        const U = new AbortController();
        ut(() => U.abort()), A.value = !0;
        try {
          const F = await Z(
            {
              ...G,
              sort: JSON.parse(JSON.stringify(G.sort)),
              filters: JSON.parse(JSON.stringify(G.filters)),
              page: M,
              size: Pe
            },
            U.signal
          );
          if (U.signal.aborted) return;
          if (!Array.isArray(F.rows) || !Number.isSafeInteger(F.total) || F.total < 0)
            throw Error("Invalid page");
          k.value = F, n("loaded", F.total);
        } catch (F) {
          U.signal.aborted || (O.value = !0, n("load-error", F));
        } finally {
          U.signal.aborted || (A.value = !1);
        }
      },
      { immediate: !0 }
    );
    function K() {
      C.value++, n("retry");
    }
    const S = le(() => new Set(i.value)), I = le(
      () => ee.value.filter((Z) => S.value.has(N(Z))).length
    );
    function b(Z) {
      const G = new Set(i.value);
      for (const M of ee.value)
        Z ? G.add(N(M)) : G.delete(N(M));
      i.value = [...G];
    }
    function w(Z, G) {
      const M = N(Z);
      i.value = s.value.selection === "single" ? [M] : G ? [...i.value, M] : i.value.filter((Pe) => Pe !== M);
    }
    function X(Z) {
      g.value.has(Z) ? g.value.delete(Z) : g.value.add(Z);
    }
    const je = le(
      () => l.storageKey && s.value.persist ? "ck:table:1:" + l.storageKey : null
    ), Me = P(!0);
    function Ee() {
      try {
        return je.value ? JSON.parse(localStorage.getItem(je.value)) : null;
      } catch {
        return Me.value = !1, null;
      }
    }
    const Je = Ee();
    l.sizes.includes(Je == null ? void 0 : Je.size) && (c.value = Je.size);
    const Se = P(ga(l.columns, Je));
    He(je, () => {
      Me.value = !0;
      const Z = Ee();
      Se.value = ga(l.columns, Z), c.value = l.sizes.includes(Z == null ? void 0 : Z.size) ? Z.size : l.sizes[0];
    }), He(
      () => l.columns,
      (Z) => Se.value = ga(Z, Se.value)
    );
    const at = P(!1);
    He(
      [Se, c, at],
      ([Z, G, M]) => {
        if (je.value && !M)
          try {
            localStorage.setItem(je.value, JSON.stringify({ ...Z, size: G })), Me.value = !0;
          } catch {
            Me.value = !1;
          }
      },
      { deep: !0 }
    );
    const be = le(
      () => ["density", "hide", "reorder", "pin"].some((Z) => s.value[Z])
    ), Y = le(() => new Map(l.columns.map((Z) => [Z.key, Z]))), de = le(() => s.value.pin ? Se.value.pin : null), V = le(() => (s.value.reorder ? Se.value.order : [...Y.value.keys()]).filter((G) => !s.value.hide || !Se.value.hidden.includes(G)).map((G) => Y.value.get(G)).sort((G, M) => +(M.key === de.value) - +(G.key === de.value))), E = le(
      () => +!!s.value.selection + +!!s.value.details + +!!s.value.actions
    );
    function B(Z, G) {
      const M = Se.value.order;
      M.splice(Z + G, 0, ...M.splice(Z, 1));
    }
    function ae(Z) {
      return s.value.resize ? Se.value.widths[Z.key] : Z.width || 150;
    }
    function Q(Z, G) {
      Se.value.widths[Z.key] = Math.max(100, Math.min(600, G));
    }
    function te(Z) {
      return getComputedStyle(Z).direction === "rtl";
    }
    function fe(Z, G) {
      const M = Z.currentTarget, Pe = te(M) ? -1 : 1, Te = ae(G), ut = Z.clientX;
      M.setPointerCapture(Z.pointerId), at.value = !0, M.onpointermove = (U) => Q(G, Te + Pe * (U.clientX - ut)), M.onlostpointercapture = () => {
        M.onpointermove = null, at.value = !1;
      };
    }
    function ue(Z) {
      return J.value.sort.find((G) => G.key === Z.key);
    }
    function oe(Z, G) {
      p.value = uc(
        p.value,
        Z.key,
        s.value.multiSort && (G.shiftKey || o.value)
      );
    }
    function ne() {
      const Z = rc(
        l.loadPage ? ee.value : ge.value,
        V.value.filter((M) => M.exportable !== !1)
      ), G = document.createElement("a");
      G.href = URL.createObjectURL(
        new Blob([Z], { type: "text/csv;charset=utf-8" })
      ), G.download = l.title + ".csv", G.click(), setTimeout(() => URL.revokeObjectURL(G.href), 1e3);
    }
    const Ve = P(), ye = P(!1), xe = P(""), we = P(!1), Oe = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, ze = le(
      () => l.views.includes(xe.value) ? xe.value : ye.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let Ue;
    Vt(() => {
      l.views.length > 1 && (Ue = new ResizeObserver(
        ([Z]) => ye.value = Z.contentRect.width < 580
      ), Ue.observe(Ve.value));
    }), Ft(() => Ue == null ? void 0 : Ue.disconnect());
    const ft = le(() => l.imageKey && s.value.images !== !1), Qe = P("");
    return (Z, G) => (u(), m("section", {
      ref_key: "host",
      ref: Ve,
      class: nt(["dt", { "dt-more": we.value }]),
      "data-view": ze.value,
      "data-density": s.value.density ? Se.value.density : "normal"
    }, [
      v("div", Qc, [
        v("h2", null, [
          W(f(e.title) + " ", 1),
          v("small", null, f(L(re.value)), 1)
        ]),
        e.views.length > 1 ? (u(), m("div", Zc, [
          (u(!0), m(q, null, ie(e.views, (M) => (u(), m("button", {
            type: "button",
            key: M,
            title: Oe[M][0],
            "aria-label": Oe[M][0],
            "aria-pressed": ze.value === M,
            onClick: (Pe) => xe.value = M
          }, [
            j(Fe, {
              name: Oe[M][1],
              size: 17
            }, null, 8, ["name"]),
            v("span", null, f(Oe[M][0]), 1)
          ], 8, _c))), 128))
        ])) : T("", !0),
        $t(Z.$slots, "toolbar")
      ]),
      s.value.search || s.value.filters || be.value || s.value.csv || s.value.multiSort && s.value.sort ? (u(), m("div", ef, [
        s.value.search ? (u(), ce(fc, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: h.value,
          "onUpdate:modelValue": G[0] || (G[0] = (M) => h.value = M),
          label: "جست‌وجو در " + e.title
        }, {
          default: se(() => [
            j(Fe, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["clear-label", "delay", "modelValue", "label"])) : T("", !0),
        s.value.filters ? (u(), ce(lt, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": x.value,
          onClick: G[1] || (G[1] = (M) => {
            x.value = !x.value, $.value = !1, we.value = !1;
          })
        }, {
          default: se(() => [
            j(Fe, {
              name: "funnel",
              size: 16
            }),
            G[19] || (G[19] = W("فیلتر ", -1)),
            Object.keys(y.value).length ? (u(), m("span", tf, f(L(Object.keys(y.value).length)), 1)) : T("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : T("", !0),
        be.value || s.value.csv || s.value.sort && s.value.multiSort ? (u(), m("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": we.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: G[2] || (G[2] = (M) => {
            we.value = !we.value, $.value = !1, x.value = !1;
          })
        }, [
          j(Fe, { name: "ellipsis" })
        ], 8, lf)) : T("", !0),
        s.value.sort && s.value.multiSort ? ke((u(), ce(lt, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": o.value,
          size: "sm",
          variant: o.value ? "soft" : "outline",
          onClick: G[3] || (G[3] = (M) => o.value = !o.value)
        }, {
          default: se(() => [
            j(Fe, {
              name: "list-filter",
              size: 16
            }),
            G[20] || (G[20] = W("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [$l, we.value]
        ]) : T("", !0),
        be.value ? ke((u(), ce(lt, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": $.value,
          onClick: G[4] || (G[4] = (M) => {
            $.value = !$.value, x.value = !1;
          })
        }, {
          default: se(() => [
            j(Fe, {
              name: "sliders-horizontal",
              size: 16
            }),
            G[21] || (G[21] = W("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [$l, we.value]
        ]) : T("", !0),
        s.value.csv ? ke((u(), ce(lt, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: D.value || !!R.value || !ee.value.length,
          onClick: ne
        }, {
          default: se(() => [
            j(Fe, {
              name: "download",
              size: 16
            }),
            W(f(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [$l, we.value]
        ]) : T("", !0)
      ])) : T("", !0),
      s.value.filters ? (u(), ce(Xc, {
        key: 1,
        modelValue: x.value,
        "onUpdate:modelValue": G[5] || (G[5] = (M) => x.value = M),
        columns: _.value,
        filters: y.value,
        onApply: G[6] || (G[6] = (M) => y.value = M)
      }, null, 8, ["modelValue", "columns", "filters"])) : T("", !0),
      $.value ? (u(), m("div", af, [
        v("div", nf, [
          s.value.density ? (u(), m("label", sf, [
            G[23] || (G[23] = W("تراکم ردیف‌ها ", -1)),
            j(Ze, null, {
              default: se(() => [
                ke(v("select", {
                  "onUpdate:modelValue": G[7] || (G[7] = (M) => Se.value.density = M)
                }, [...G[22] || (G[22] = [
                  v("option", { value: "compact" }, "فشرده", -1),
                  v("option", { value: "normal" }, "معمولی", -1),
                  v("option", { value: "comfortable" }, "باز", -1)
                ])], 512), [
                  [it, Se.value.density]
                ])
              ]),
              _: 1
            })
          ])) : T("", !0),
          s.value.pin ? (u(), m("p", of, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : T("", !0),
          (u(!0), m(q, null, ie(Se.value.order, (M, Pe) => {
            var Te, ut;
            return u(), m("div", {
              class: "dt-config",
              key: M
            }, [
              v("label", null, [
                s.value.hide ? (u(), m("input", {
                  key: 0,
                  type: "checkbox",
                  checked: !Se.value.hidden.includes(M),
                  disabled: V.value.length === 1 && V.value[0].key === M,
                  onChange: (U) => Se.value.hidden = U.target.checked ? Se.value.hidden.filter((F) => F !== M) : [...Se.value.hidden, M]
                }, null, 40, uf)) : T("", !0),
                W(f((Te = Y.value.get(M)) == null ? void 0 : Te.label), 1)
              ]),
              s.value.pin ? (u(), m("button", {
                key: 0,
                type: "button",
                "aria-pressed": Se.value.pin === M,
                "aria-label": "ثابت کردن " + ((ut = Y.value.get(M)) == null ? void 0 : ut.label),
                onClick: (U) => Se.value.pin = Se.value.pin === M ? null : M
              }, f(Se.value.pin === M ? "آزاد" : "ثابت"), 9, rf)) : T("", !0),
              s.value.reorder ? (u(), m(q, { key: 1 }, [
                v("button", {
                  type: "button",
                  disabled: Pe === 0,
                  "aria-label": "بالا " + M,
                  onClick: (U) => B(Pe, -1)
                }, " ↑", 8, df),
                v("button", {
                  type: "button",
                  disabled: Pe === Se.value.order.length - 1,
                  "aria-label": "پایین " + M,
                  onClick: (U) => B(Pe, 1)
                }, " ↓ ", 8, cf)
              ], 64)) : T("", !0)
            ]);
          }), 128)),
          Me.value ? T("", !0) : (u(), m("p", ff, "ذخیرهٔ محلی در دسترس نیست.")),
          j(lt, {
            variant: "outline",
            onClick: G[8] || (G[8] = (M) => {
              Se.value = z(ga)(l.columns), c.value = e.sizes[0];
            })
          }, {
            default: se(() => [...G[24] || (G[24] = [
              W("بازنشانی نمایش", -1)
            ])]),
            _: 1
          }),
          j(lt, {
            onClick: G[9] || (G[9] = (M) => $.value = !1)
          }, {
            default: se(() => [...G[25] || (G[25] = [
              W("پایان", -1)
            ])]),
            _: 1
          })
        ])
      ])) : T("", !0),
      Object.keys(J.value.filters).length ? (u(), m("div", vf, [
        (u(!0), m(q, null, ie(Object.keys(J.value.filters), (M) => {
          var Pe;
          return u(), m("button", {
            type: "button",
            class: "pill",
            key: M,
            onClick: (Te) => delete y.value[M]
          }, f((Pe = Y.value.get(M)) == null ? void 0 : Pe.label) + " × ", 9, mf);
        }), 128))
      ])) : T("", !0),
      i.value.length && s.value.selection ? (u(), m("div", hf, [
        v("strong", null, f(L(i.value.length)) + " انتخاب", 1),
        s.value.bulk && !D.value && !R.value ? $t(Z.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : T("", !0),
        v("button", {
          type: "button",
          onClick: G[10] || (G[10] = (M) => i.value = [])
        }, "لغو انتخاب")
      ])) : T("", !0),
      ze.value !== "table" ? (u(), m("div", yf, [
        s.value.selection === "multiple" ? (u(), m("label", pf, [
          v("input", {
            type: "checkbox",
            disabled: D.value || !!R.value || !ee.value.length,
            checked: !!ee.value.length && I.value === ee.value.length,
            indeterminate: I.value > 0 && I.value < ee.value.length,
            onChange: G[11] || (G[11] = (M) => b(M.target.checked))
          }, null, 40, gf),
          G[26] || (G[26] = W(" انتخاب صفحه", -1))
        ])) : T("", !0),
        s.value.sort ? (u(), ce(Ze, { key: 1 }, {
          default: se(() => [
            ke(v("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": G[12] || (G[12] = (M) => Qe.value = M),
              onChange: G[13] || (G[13] = (M) => {
                Qe.value ? oe(Y.value.get(Qe.value), M) : p.value = [], Qe.value = "";
              })
            }, [
              G[27] || (G[27] = v("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (u(!0), m(q, null, ie(V.value.filter((M) => M.sortable !== !1), (M) => (u(), m("option", {
                key: M.key,
                value: M.key
              }, f(M.label) + " " + f(ue(M) ? ue(M).desc ? "↓" : "↑" : ""), 9, bf))), 128))
            ], 544), [
              [it, Qe.value]
            ])
          ]),
          _: 1
        })) : T("", !0),
        (u(!0), m(q, null, ie(J.value.sort, (M) => (u(), m("button", {
          key: M.key,
          type: "button",
          class: "pill",
          onClick: (Pe) => oe(Y.value.get(M.key), Pe)
        }, f(Y.value.get(M.key).label) + " " + f(M.desc ? "↓" : "↑"), 9, kf))), 128)),
        J.value.sort.length ? (u(), m("button", {
          key: 2,
          type: "button",
          onClick: G[14] || (G[14] = (M) => p.value = [])
        }, " پاک کردن ترتیب ")) : T("", !0)
      ])) : T("", !0),
      ze.value !== "table" && !D.value && !R.value && ee.value.length ? (u(), m("div", wf, [
        (u(!0), m(q, null, ie(ee.value, (M) => (u(), m("article", {
          onClick: (Pe) => a(Pe, M),
          key: N(M),
          class: nt({ "dt-chosen": S.value.has(N(M)) })
        }, [
          v("div", $f, [
            s.value.selection ? (u(), m("input", {
              key: 0,
              type: s.value.selection === "single" ? "radio" : "checkbox",
              name: z(d),
              "aria-label": "انتخاب " + N(M),
              checked: S.value.has(N(M)),
              onChange: (Pe) => w(M, Pe.target.checked)
            }, null, 40, Sf)) : T("", !0),
            ft.value ? (u(), ce(Qi, {
              key: 1,
              src: M[e.imageKey],
              alt: M[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : T("", !0),
            v("div", xf, [
              $t(Z.$slots, "heading", { row: M }, () => [
                v("bdi", null, f(M[V.value[0].key]), 1)
              ])
            ]),
            s.value.actions ? $t(Z.$slots, "actions", {
              key: 2,
              row: M
            }) : T("", !0)
          ]),
          v("dl", null, [
            (u(!0), m(q, null, ie(V.value.slice(1), (Pe) => (u(), m("div", {
              key: Pe.key
            }, [
              v("dt", null, f(Pe.label), 1),
              v("dd", null, [
                $t(Z.$slots, "cell-" + Pe.key, {
                  row: M,
                  value: M[Pe.key]
                }, () => [
                  v("bdi", null, f(Pe.format ? Pe.format(M[Pe.key]) : M[Pe.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          s.value.details ? (u(), m("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": g.value.has(N(M)),
            onClick: (Pe) => X(N(M))
          }, [
            W(f(g.value.has(N(M)) ? "بستن جزئیات" : "جزئیات"), 1),
            j(Fe, {
              name: "chevron-down",
              size: 15
            })
          ], 8, Vf)) : T("", !0),
          s.value.details && g.value.has(N(M)) ? (u(), m("div", If, [
            $t(Z.$slots, "details", { row: M })
          ])) : T("", !0)
        ], 10, Cf))), 128))
      ])) : T("", !0),
      ze.value === "table" ? (u(), m("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": D.value
      }, [
        v("table", {
          "aria-label": e.title,
          class: nt({ "dt-sticky": s.value.sticky }),
          style: rl({
            width: V.value.reduce((M, Pe) => M + ae(Pe), E.value * 48 + (s.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          v("colgroup", null, [
            s.value.selection ? (u(), m("col", Af)) : T("", !0),
            s.value.details ? (u(), m("col", Uf)) : T("", !0),
            (u(!0), m(q, null, ie(V.value, (M) => (u(), m("col", {
              key: M.key,
              style: rl({ width: ae(M) + "px" })
            }, null, 4))), 128)),
            s.value.actions ? (u(), m("col", {
              key: 2,
              style: rl({ width: e.actionWidth + "px" })
            }, null, 4)) : T("", !0)
          ]),
          v("thead", null, [
            v("tr", null, [
              s.value.selection ? (u(), m("th", Ef, [
                s.value.selection === "multiple" ? (u(), m("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: D.value || !!R.value || !ee.value.length,
                  checked: !!ee.value.length && I.value === ee.value.length,
                  indeterminate: I.value > 0 && I.value < ee.value.length,
                  onChange: G[15] || (G[15] = (M) => b(M.target.checked))
                }, null, 40, Of)) : (u(), m("span", Rf, "انتخاب"))
              ])) : T("", !0),
              s.value.details ? (u(), m("th", Mf, [...G[28] || (G[28] = [
                v("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : T("", !0),
              (u(!0), m(q, null, ie(V.value, (M) => {
                var Pe;
                return u(), m("th", {
                  key: M.key,
                  scope: "col",
                  class: nt({ "dt-pin": de.value === M.key }),
                  "aria-sort": ue(M) && ((Pe = J.value.sort[0]) == null ? void 0 : Pe.key) === M.key ? ue(M).desc ? "descending" : "ascending" : void 0
                }, [
                  s.value.sort && M.sortable !== !1 ? (u(), m("button", {
                    key: 0,
                    type: "button",
                    onClick: (Te) => oe(M, Te),
                    title: s.value.multiSort ? "با Shift چند ستون را مرتب کنید" : M.label
                  }, [
                    W(f(M.label) + " ", 1),
                    v("span", null, f(ue(M) ? ue(M).desc ? "↓" : "↑" : "") + f(ue(M) && p.value.length > 1 ? L(p.value.indexOf(ue(M)) + 1) : ""), 1)
                  ], 8, jf)) : (u(), m(q, { key: 1 }, [
                    W(f(M.label), 1)
                  ], 64)),
                  s.value.resize && M.resizable !== !1 ? (u(), m("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + M.label,
                    "aria-valuenow": ae(M),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Le((Te) => fe(Te, M), ["prevent"]),
                    onKeydown: [
                      Gt(Le((Te) => Q(M, ae(M) + (te(Te.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      Gt(Le((Te) => Q(M, ae(M) + (te(Te.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, Df)) : T("", !0)
                ], 10, Nf);
              }), 128)),
              s.value.actions ? (u(), m("th", Lf, [...G[29] || (G[29] = [
                v("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : T("", !0)
            ])
          ]),
          !D.value && !R.value ? (u(), m("tbody", qf, [
            (u(!0), m(q, null, ie(ee.value, (M) => (u(), m(q, {
              key: N(M)
            }, [
              v("tr", {
                onClick: (Pe) => a(Pe, M),
                class: nt({ "dt-chosen": S.value.has(N(M)) })
              }, [
                s.value.selection ? (u(), m("td", Bf, [
                  v("input", {
                    type: s.value.selection === "single" ? "radio" : "checkbox",
                    name: z(d),
                    "aria-label": "انتخاب " + N(M),
                    checked: S.value.has(N(M)),
                    onChange: (Pe) => w(M, Pe.target.checked)
                  }, null, 40, zf)
                ])) : T("", !0),
                s.value.details ? (u(), m("td", Wf, [
                  v("button", {
                    type: "button",
                    "aria-label": "جزئیات " + N(M),
                    "aria-expanded": g.value.has(N(M)),
                    onClick: (Pe) => X(N(M))
                  }, [
                    j(Fe, {
                      name: g.value.has(N(M)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, Hf)
                ])) : T("", !0),
                (u(!0), m(q, null, ie(V.value, (Pe) => (u(), m("td", {
                  key: Pe.key,
                  class: nt({ "dt-pin": de.value === Pe.key })
                }, [
                  ft.value && Pe.key === V.value[0].key ? (u(), ce(Qi, {
                    key: 0,
                    src: M[e.imageKey],
                    alt: M[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : T("", !0),
                  $t(Z.$slots, "cell-" + Pe.key, {
                    row: M,
                    value: M[Pe.key]
                  }, () => [
                    v("bdi", null, f(Pe.format ? Pe.format(M[Pe.key]) : M[Pe.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                s.value.actions ? (u(), m("td", Kf, [
                  v("div", Jf, [
                    $t(Z.$slots, "actions", { row: M })
                  ])
                ])) : T("", !0)
              ], 10, Ff),
              s.value.details && g.value.has(N(M)) ? (u(), m("tr", Gf, [
                v("td", {
                  colspan: V.value.length + E.value
                }, [
                  $t(Z.$slots, "details", { row: M })
                ], 8, Xf)
              ])) : T("", !0)
            ], 64))), 128))
          ])) : T("", !0)
        ], 14, Tf)
      ], 8, Pf)) : T("", !0),
      D.value ? (u(), m("div", Yf, [
        j(z(Nn), { skeleton: "" }),
        j(z(Nn))
      ])) : R.value ? (u(), m("div", Qf, [
        j(z(Vl), { tone: "danger" }, {
          default: se(() => [
            W(f(R.value), 1)
          ]),
          _: 1
        }),
        j(lt, {
          size: "sm",
          onClick: K
        }, {
          default: se(() => [...G[30] || (G[30] = [
            W("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : ee.value.length ? T("", !0) : (u(), m("div", Zf, [
        j(z(ri), { title: "نتیجه‌ای پیدا نشد" }, {
          default: se(() => [
            h.value || Object.keys(J.value.filters).length ? (u(), ce(lt, {
              key: 0,
              variant: "soft",
              onClick: G[16] || (G[16] = (M) => {
                y.value = {}, h.value = "";
              })
            }, {
              default: se(() => [
                W(f(h.value && !Object.keys(J.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : T("", !0)
          ]),
          _: 1
        })
      ])),
      s.value.pagination ? (u(), m("div", _f, [
        s.value.size ? (u(), m("label", ev, [
          G[31] || (G[31] = W("ردیف ", -1)),
          j(Ze, null, {
            default: se(() => [
              ke(v("select", {
                "onUpdate:modelValue": G[17] || (G[17] = (M) => c.value = M),
                "aria-label": "تعداد ردیف"
              }, [
                (u(!0), m(q, null, ie(he.value, (M) => (u(), m("option", {
                  key: M,
                  value: M
                }, f(L(M)), 9, tv))), 128))
              ], 512), [
                [it, c.value]
              ])
            ]),
            _: 1
          })
        ])) : T("", !0),
        v("span", lv, f(L(re.value ? (r.value - 1) * c.value + 1 : 0)) + " تا " + f(L(Math.min(r.value * c.value, re.value))) + " از " + f(L(re.value)), 1),
        H.value > 1 ? (u(), ce(z(fa), {
          key: 1,
          total: H.value,
          modelValue: r.value,
          "onUpdate:modelValue": G[18] || (G[18] = (M) => r.value = M),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : T("", !0)
      ])) : T("", !0)
    ], 10, Yc));
  }
}, av = ["id", "data-module-id"], nv = ["data-module-id", "id"], iv = ["href"], sv = { key: 2 }, ov = ["href"], uv = {
  __name: "ModuleGrid",
  props: ["rows", "t"],
  setup(e) {
    function t(a) {
      a != null && a.startsWith("/admin#") && location.assign(a);
    }
    const l = document.body.dataset.mode === "admin", n = [
      { key: "name", label: e.t("ماژول", "Module"), width: 170 },
      { key: "guide", label: e.t("کاربرد", "Purpose"), width: 320 },
      { key: "requires", label: e.t("وابسته به", "Requires"), width: 180 },
      { key: "pages", label: e.t("مدیریت", "Manage"), width: 200 },
      { key: "docs", label: e.t("مستندات", "Documentation"), width: 165 }
    ];
    return (a, i) => (u(), ce(Il, {
      title: e.t("ماژول‌های فعال", "Active modules"),
      rows: e.rows,
      columns: n,
      "row-key": "id",
      locale: e.t("fa", "en"),
      sizes: [25, 10, 50],
      views: ["table", "cards"],
      features: { filters: !0, hide: !0, reorder: !0, density: !0, persist: !0 },
      "storage-key": "modules"
    }, {
      heading: se(({ row: s }) => [
        v("strong", {
          id: l ? void 0 : s.id,
          "data-module-id": s.id
        }, f(s.name), 9, av)
      ]),
      "cell-name": se(({ row: s }) => [
        v("strong", {
          "data-module-id": s.id,
          id: l ? void 0 : s.id
        }, f(s.name), 9, nv)
      ]),
      "cell-pages": se(({ row: s }) => [
        s.controls.length > 1 ? (u(), ce(Kt, {
          key: 0,
          class: "module-picker",
          searchable: "",
          navigation: "",
          label: s.name,
          placeholder: e.t("انتخاب بخش", "Choose section"),
          options: s.controls.map((o) => ({ value: o.href, label: o.text })),
          onNavigate: t
        }, null, 8, ["label", "placeholder", "options"])) : (u(!0), m(q, { key: 1 }, ie(s.controls, (o) => (u(), m("a", {
          key: o.href,
          href: o.href
        }, f(o.text), 9, iv))), 128)),
        s.controls.length ? T("", !0) : (u(), m("span", sv, "—"))
      ]),
      "cell-docs": se(({ row: s }) => [
        (u(!0), m(q, null, ie(s.references, (o) => (u(), m("a", {
          key: o.href,
          href: o.href
        }, f(o.text), 9, ov))), 128))
      ]),
      _: 1
    }, 8, ["title", "rows", "locale"]));
  }
};
async function Ba(e) {
  for (let t = 0; ; t++)
    try {
      return await e();
    } catch (l) {
      const n = (l == null ? void 0 : l.status) ?? l;
      if (t >= 2 || !(l instanceof TypeError) && ![408, 502, 503, 504].includes(n)) throw l;
      await new Promise((a) => setTimeout(a, 500 * 2 ** t));
    }
}
async function hl(e, t) {
  const l = await new Promise((n, a) => {
    const i = indexedDB.open("carvanak-admin-transfers", 1);
    i.onupgradeneeded = () => i.result.createObjectStore("pending"), i.onsuccess = () => n(i.result), i.onerror = () => a(i.error);
  });
  try {
    return await new Promise((n, a) => {
      const i = l.transaction("pending", t === void 0 ? "readonly" : "readwrite"), s = i.objectStore("pending"), o = t === void 0 ? s.get(e) : t === null ? s.delete(e) : s.put(t, e);
      i.oncomplete = () => n(o.result), i.onabort = () => a(i.error);
    });
  } finally {
    l.close();
  }
}
async function di(e, t) {
  const l = await fetch("/admin/api/me", { cache: "no-store" }), n = l.headers.get("X-Admin-Scope");
  if (!l.ok || !n) throw Error();
  const a = n + (t ? "/ticket/" + t : e ? "/image" : "/library"), i = await hl(a);
  return i && Date.now() - i.at > 864e5 ? (await hl(a, null), { key: a }) : { key: a, pending: i };
}
async function rv(e, t, l) {
  const n = { file: t, params: l, at: Date.now(), id: crypto.randomUUID() };
  return await hl(e, n), n;
}
async function za(e, t, l, n, a = !1) {
  const { file: i, params: s, id: o } = t, d = (h, y = 0, p) => l("?" + new URLSearchParams({ ...s, upload: o, total: String(i.size), part: h, offset: String(y) }), "POST", p);
  if (a) {
    await d("cancel"), e && await hl(e, null);
    return;
  }
  let { offset: r } = await Ba(() => d("status"));
  for (n(r); r < i.size; ) {
    const h = i.slice(r, r + 1048576), y = await Ba(() => d("append", r, h));
    if (y.offset !== r + h.size) throw Error();
    r = y.offset, n(r);
  }
  const c = await d("finish");
  return e && await hl(e, null), c;
}
const es = /* @__PURE__ */ new WeakMap();
async function dv(e, t, l) {
  const n = [];
  for (const a of l) {
    const i = es.get(a);
    if ((i == null ? void 0 : i.ticket) === t) {
      n.push(i.key);
      continue;
    }
    const s = new URLSearchParams({ id: t, name: a.name }), d = "media:" + (await Ba(() => Ke(e + "/tickets/upload?" + s, "post", a))).id;
    es.set(a, { ticket: t, key: d }), n.push(d);
  }
  return n;
}
function Eo(e) {
  return (e.attachments || [e.attachment]).filter((t) => t == null ? void 0 : t.startsWith("media:"));
}
const Dn = /* @__PURE__ */ new WeakMap(), Oo = (e) => (t, l, n) => Ke(e + "/tickets/upload" + t, l, n ? new File([n], "chunk") : void 0);
async function cv(e) {
  const { key: t, pending: l } = await di(!1, e);
  if (l) {
    for (const n of l.jobs) Dn.set(n.file, n);
    return { key: t, ...l };
  }
}
async function ts(e, t) {
  await hl(t.key, null), await Promise.allSettled(t.jobs.filter((l) => !l.asset).map((l) => za(null, l, Oo(e), () => {
  }, !0)));
}
async function fv(e, t, l, n, a) {
  const { key: i } = await di(!1, t), s = l.map((c) => {
    const h = Dn.get(c);
    if ((h == null ? void 0 : h.params.id) === t) return h;
    const y = { file: c, params: { id: t, name: c.name }, id: crypto.randomUUID() };
    return Dn.set(c, y), y;
  }), o = () => hl(i, { at: Date.now(), jobs: s, text: n });
  await o();
  const d = s.reduce((c, h) => c + h.file.size, 0);
  let r = 0;
  for (const c of s) {
    if (!c.asset) {
      const h = await za(null, c, Oo(e), (y) => a(r + y, d));
      c.asset = "media:" + h.id, await o();
    }
    r += c.file.size;
  }
  return { attachments: s.map((c) => c.asset), clear: () => hl(i, null) };
}
const vv = { class: "wide wallet-order" }, mv = { class: "op-fields" }, hv = { key: 0 }, yv = {
  key: 1,
  role: "alert"
}, pv = {
  __name: "WalletOrder",
  props: /* @__PURE__ */ ct(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = pt(e, "modelValue"), l = P(""), n = P(""), a = P("");
    return He([l, () => t.value.amount], ([i]) => {
      t.value.topUpIntentId = crypto.randomUUID();
      const s = i.trim().replace(/[۰-۹٠-٩]/g, (o) => o.charCodeAt(0) & 15);
      t.value.phoneNumber !== s && (t.value.phoneNumber = s, t.value.userId = "", n.value = a.value = "");
    }), He(l, (i, s, o) => {
      const d = t.value.phoneNumber;
      let r = !1;
      const c = setTimeout(async () => {
        if (/^09\d{9}$/.test(d))
          try {
            const h = await Ke("/v1/api/Customer/ByPhone/" + d);
            if (r) return;
            if (!(h != null && h.id)) throw Error();
            t.value.userId = h.id, n.value = [h.companyName, h.firstName, h.lastName].filter(Boolean).join(" ") || d;
          } catch {
            r || (a.value = e.t("مشتری پیدا نشد یا اجازهٔ مشاهده ندارید.", "Customer unavailable or access denied."));
          }
      }, 300);
      o(() => {
        r = !0, clearTimeout(c);
      });
    }), (i, s) => (u(), m("div", vv, [
      v("p", null, f(e.t("فقط سفارش شارژ ثبت می‌شود. اعتبار کیف پول پس از پرداخت موفق تغییر می‌کند.", "Creates a top-up order only. Credit requires successful payment.")), 1),
      v("div", mv, [
        j(_e, {
          modelValue: l.value,
          "onUpdate:modelValue": s[0] || (s[0] = (o) => l.value = o),
          name: "phoneNumber",
          type: "tel",
          inputmode: "tel",
          required: "",
          maxlength: "11",
          dir: "ltr",
          label: e.t("شماره همراه مشتری", "Customer mobile"),
          placeholder: "09xxxxxxxxx"
        }, null, 8, ["modelValue", "label"]),
        j(_e, {
          modelValue: t.value.amount,
          "onUpdate:modelValue": s[1] || (s[1] = (o) => t.value.amount = o),
          name: "amount",
          type: "number",
          min: "1000",
          max: "500000000000",
          step: "1",
          required: "",
          label: e.t("مبلغ شارژ (ریال)", "Amount (IRR)")
        }, null, 8, ["modelValue", "label"])
      ]),
      n.value ? (u(), m("strong", hv, f(n.value) + " · " + f(Number(t.value.amount || 0).toLocaleString(e.t("fa", "en"))) + " " + f(e.t("ریال", "IRR")), 1)) : T("", !0),
      a.value ? (u(), m("small", yv, f(a.value), 1)) : T("", !0)
    ]));
  }
}, gv = ["data-relation"], bv = { key: 1 }, kv = ["required"], Ia = {
  __name: "RelationPicker",
  props: /* @__PURE__ */ ct(["field", "kind", "label", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = pt(e, "modelValue"), n = ["Customer", "RealCustomer", "LegalCustomer"].includes(t.kind), a = "/v1/api/" + t.kind, i = t.kind.startsWith("referrer"), s = P([]), o = P(!1), d = P(!1), r = P(1), c = P(1), h = P("");
    let y, p = 0;
    function g(k) {
      var O, C, D, R, L;
      if (["Address", "Phone", "Price"].includes(t.kind)) {
        const N = t.kind === "Address" ? [k.title, (O = k.city) == null ? void 0 : O.name, k.address] : t.kind === "Phone" ? [k.title, k.number] : [(C = k.item) == null ? void 0 : C.title, (D = k.item) == null ? void 0 : D.code, (R = k.saleType) == null ? void 0 : R.title, k.fee, (L = k.currency) == null ? void 0 : L.title];
        return { value: k.id, label: N.filter((_) => _ != null && _ !== "").join(" · ") || t.t("بدون عنوان", "Untitled") };
      }
      if (["Payment", "Order", "Invoice"].includes(t.kind)) {
        const N = new Date(k.date || k.createdAt), _ = Number.isNaN(N.valueOf()) ? "" : N.toLocaleDateString(t.t("fa-IR", "en")), J = Number(k.amount ?? k.netPrice ?? k.totalAmount), he = k.number || k.providerTrackingCode || k.providerPaymentId || String(k.id).slice(-8);
        return { value: k.id, label: [he, k.provider, _, Number.isFinite(J) ? J.toLocaleString(t.t("fa", "en")) : ""].filter(Boolean).join(" · ") };
      }
      const A = i ? k.displayName || k.name : n ? [k.firstName, k.lastName, k.companyName].filter(Boolean).join(" ") : k.title || k.name;
      return { value: k.id, label: [A, k.code, n && (k.phoneNumber || k.phone)].filter(Boolean).join(" · ") || t.t("بدون عنوان", "Untitled"), keywords: k.barcode || "" };
    }
    function $(k = "", A = 1) {
      h.value = k, k = k.trim().replace(/[۰-۹٠-٩]/g, (D) => D.charCodeAt(0) & 15), clearTimeout(y);
      const O = ++p, C = l.value;
      y = setTimeout(async () => {
        d.value = !0;
        try {
          const D = !k || !n && t.kind !== "Item" ? [""] : n ? /^\d/.test(k) ? ["phone", "code"] : t.kind === "RealCustomer" ? ["firstName", "lastName"] : t.kind === "LegalCustomer" ? ["companyName", "title"] : ["firstName", "lastName", "companyName"] : ["title", "code", "barcode"], R = await Promise.all(D.map((_) => Ke(a + (i ? "/search" : "/Paged") + "?pageSize=100" + (t.kind === "Item" ? "&includeInactive=true" : "") + "&pageNumber=" + A + (_ ? "&" + _ + "=" + encodeURIComponent(k) : "")))), L = new Map(R.flatMap((_) => _.items || []).map((_) => [_.id, g(_)])), N = Math.max(1, ...R.map((_) => Math.ceil(_.totalCount / (_.pageSize || 100)) || 1));
          if (C && !L.has(C)) {
            const _ = s.value.find((J) => J.value === C);
            L.set(C, _ || (i ? { value: C, label: t.t("انتخاب قبلی", "Previous selection") } : g(await Ke(a + "/" + encodeURIComponent(C)))));
          }
          O === p && (r.value = A, c.value = N, s.value = [...L.values()], o.value = !1);
        } catch {
          O === p && (o.value = !0);
        } finally {
          O === p && (d.value = !1);
        }
      }, k ? 260 : 0);
    }
    function x(k) {
      (n || t.kind === "Item") && $(k);
    }
    return He(l, () => {
      (!s.value.length || l.value && !s.value.some((k) => k.value === l.value)) && $();
    }, { immediate: !0 }), Ft(() => {
      clearTimeout(y), p++;
    }), (k, A) => o.value ? (u(), m("label", bv, [
      W(f(e.label), 1),
      ke(v("input", {
        "onUpdate:modelValue": A[2] || (A[2] = (O) => l.value = O),
        required: e.required,
        dir: "ltr"
      }, null, 8, kv), [
        [We, l.value]
      ]),
      v("small", null, f(e.t("فهرست در دسترس نیست. شناسه را وارد کنید.", "List unavailable. Enter the ID.")), 1)
    ])) : (u(), m("div", {
      key: 0,
      class: "relation-picker",
      "data-relation": e.field
    }, [
      j(Kt, {
        modelValue: l.value,
        "onUpdate:modelValue": A[0] || (A[0] = (O) => l.value = O),
        label: e.label,
        options: s.value,
        loading: d.value,
        required: e.required,
        searchable: "",
        clearable: "",
        placeholder: z(n) || e.kind === "Item" ? e.t("جست‌وجو با نام یا کد", "Search by name or code") : e.t("جست‌وجو در این صفحه", "Filter this page"),
        onSearch: x
      }, null, 8, ["modelValue", "label", "options", "loading", "required", "placeholder"]),
      c.value > 1 ? (u(), ce(z(fa), {
        key: 0,
        "model-value": r.value,
        total: c.value,
        label: e.label,
        locale: e.t("fa", "en"),
        "onUpdate:modelValue": A[1] || (A[1] = (O) => $(h.value, O))
      }, null, 8, ["model-value", "total", "label", "locale"])) : T("", !0)
    ], 8, gv));
  }
}, wv = {
  key: 0,
  role: "alert"
}, Ro = {
  __name: "CustomerAddressPicker",
  props: /* @__PURE__ */ ct(["customer", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = pt(e, "modelValue"), n = P([]), a = P(!1), i = P(!1);
    return He(() => t.customer, async (s, o, d) => {
      let r = !1;
      if (d(() => {
        r = !0;
      }), o && o !== s && (l.value = ""), n.value = [], i.value = a.value = !1, !!s) {
        a.value = !0;
        try {
          const c = await Ke("/v1/api/Customer/" + encodeURIComponent(s));
          if (r) return;
          n.value = (c.addresses || []).map((h) => {
            var y;
            return { value: h.id, label: [h.title, (y = h.city) == null ? void 0 : y.name, h.address].filter(Boolean).join(" · ") };
          }), l.value && !n.value.some((h) => h.value === l.value) && n.value.push({ value: l.value, label: t.t("نشانی ثبت‌شدهٔ قبلی", "Previous address") });
        } catch {
          r || (i.value = !0);
        } finally {
          r || (a.value = !1);
        }
      }
    }, { immediate: !0 }), (s, o) => (u(), m("div", null, [
      j(Kt, {
        modelValue: l.value,
        "onUpdate:modelValue": o[0] || (o[0] = (d) => l.value = d),
        label: e.t("نشانی مشتری", "Customer address"),
        options: n.value,
        required: e.required,
        loading: a.value,
        searchable: "",
        clearable: "",
        disabled: !e.customer || a.value,
        placeholder: e.t("انتخاب نشانی", "Select address")
      }, null, 8, ["modelValue", "label", "options", "required", "loading", "disabled", "placeholder"]),
      i.value ? (u(), m("small", wv, f(e.t("نشانی‌ها دریافت نشدند.", "Could not load addresses.")), 1)) : T("", !0)
    ]));
  }
}, Cv = { class: "invoice-editor wide" }, $v = { class: "op-fields" }, Sv = ["min", "required", "name", "onUpdate:modelValue"], xv = { class: "wide" }, Vv = { class: "op-fields" }, Iv = ["onUpdate:modelValue"], Pv = ["onUpdate:modelValue"], Tv = ["onClick"], Av = { class: "invoice-totals" }, Uv = {
  key: 0,
  role: "alert"
}, Ev = {
  __name: "InvoiceEditor",
  props: /* @__PURE__ */ ct(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var d;
    const t = pt(e, "modelValue"), l = () => ({ quantity: 1, fee: 0, discount: 0 });
    (d = t.value.items) != null && d.length || (t.value.items = [l()]);
    const n = ["quantity", "fee", "discount", "tax", "duty", "addition"], a = ["price", "discount", "tax", "duty", "addition", "netPrice"], i = (r) => new Intl.NumberFormat(e.t("fa", "en"), { maximumFractionDigits: 6 }).format(r), s = (r) => Number(r.toFixed(6)), o = le(() => t.value.items.some((r) => r.netPrice < 0 || !Number.isSafeInteger(Math.trunc(r.price)) || !Number.isSafeInteger(Math.trunc(r.netPrice))) || !Number.isSafeInteger(Math.trunc(t.value.netPrice)));
    return He(() => t.value.items, (r) => {
      for (const c of r)
        c.price = s((c.quantity || 0) * (c.fee || 0)), c.netPrice = s(c.price - (c.discount || 0) + (c.tax || 0) + (c.duty || 0) + (c.addition || 0));
      for (const c of a) t.value[c] = s(r.reduce((h, y) => h + (y[c] || 0), 0));
    }, { deep: !0, immediate: !0 }), (r, c) => (u(), m("div", Cv, [
      v("div", $v, [
        (u(), m(q, null, ie([["customerId", "Customer"], ["currencyId", "Currency"], ["saleTypeId", "SaleType"]], ([h, y]) => j(Ia, {
          key: h,
          kind: y,
          field: h,
          t: e.t,
          label: h === "customerId" ? e.t("خریدار", "Buyer") : z(Ut)(h, e.t),
          required: "",
          modelValue: t.value[h],
          "onUpdate:modelValue": (p) => t.value[h] = p
        }, null, 8, ["kind", "field", "t", "label", "modelValue", "onUpdate:modelValue"])), 64)),
        j(Ro, {
          customer: t.value.customerId,
          modelValue: t.value.addressId,
          "onUpdate:modelValue": c[0] || (c[0] = (h) => t.value.addressId = h),
          t: e.t
        }, null, 8, ["customer", "modelValue", "t"])
      ]),
      (u(!0), m(q, null, ie(t.value.items, (h, y) => (u(), m("fieldset", {
        key: y,
        class: "op-fields nested-row"
      }, [
        v("legend", null, f(e.t("قلم", "Line")) + " " + f(i(y + 1)), 1),
        j(Ia, {
          kind: "Item",
          field: "itemId",
          t: e.t,
          label: e.t("کالا", "Item"),
          required: "",
          modelValue: h.itemId,
          "onUpdate:modelValue": (p) => h.itemId = p
        }, null, 8, ["t", "label", "modelValue", "onUpdate:modelValue"]),
        (u(), m(q, null, ie(n, (p) => v("label", { key: p }, [
          W(f(z(Ut)(p, e.t)), 1),
          ke(v("input", {
            type: "number",
            step: "0.000001",
            min: p === "quantity" ? 1e-6 : 0,
            required: ["quantity", "fee"].includes(p),
            name: p,
            "onUpdate:modelValue": (g) => h[p] = g
          }, null, 8, Sv), [
            [
              We,
              h[p],
              void 0,
              { number: !0 }
            ]
          ])
        ])), 64)),
        v("details", xv, [
          v("summary", null, f(e.t("انبار، ردیابی و تعداد دوم", "Stock, tracing and secondary quantity")), 1),
          v("div", Vv, [
            j(Ia, {
              kind: "Stock",
              field: "stockId",
              label: e.t("انبار", "Stock"),
              t: e.t,
              modelValue: h.stockId,
              "onUpdate:modelValue": (p) => h.stockId = p
            }, null, 8, ["label", "t", "modelValue", "onUpdate:modelValue"]),
            v("label", null, [
              W(f(z(Ut)("tracingId", e.t)), 1),
              ke(v("input", {
                "onUpdate:modelValue": (p) => h.tracingId = p
              }, null, 8, Iv), [
                [We, h.tracingId]
              ])
            ]),
            v("label", null, [
              W(f(z(Ut)("secondaryQuantity", e.t)), 1),
              ke(v("input", {
                type: "number",
                min: "0",
                step: "any",
                "onUpdate:modelValue": (p) => h.secondaryQuantity = p
              }, null, 8, Pv), [
                [
                  We,
                  h.secondaryQuantity,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ])
        ]),
        v("output", null, f(e.t("خالص", "Net")) + " · " + f(i(h.netPrice)), 1),
        t.value.items.length > 1 ? (u(), m("button", {
          key: 0,
          type: "button",
          class: "link",
          onClick: (p) => t.value.items.splice(y, 1)
        }, f(e.t("حذف ردیف", "Remove line")), 9, Tv)) : T("", !0)
      ]))), 128)),
      v("button", {
        type: "button",
        class: "link",
        onClick: c[1] || (c[1] = (h) => t.value.items.push(l()))
      }, f(e.t("افزودن ردیف", "Add line")), 1),
      v("div", Av, [
        (u(), m(q, null, ie(a, (h) => v("span", { key: h }, f(z(Ut)(h, e.t)) + " · " + f(i(t.value[h])), 1)), 64))
      ]),
      o.value ? (u(), m("p", Uv, f(e.t("مبالغ یا تخفیف ردیف را بررسی کنید.", "Check amounts and discounts.")), 1)) : T("", !0)
    ]));
  }
}, Ov = { class: "commerce-doc" }, Rv = { class: "paper-title" }, Mv = { key: 0 }, Nv = ["disabled"], jv = {
  key: 0,
  role: "alert"
}, Dv = { class: "paper-meta" }, Lv = { key: 0 }, qv = { key: 0 }, Fv = { scope: "row" }, Bv = { key: 0 }, zv = { key: 1 }, Wv = ["data-label"], Hv = { key: 0 }, Kv = { class: "paper-foot" }, Jv = { class: "paper-note" }, Gv = { key: 0 }, Xv = { key: 1 }, Yv = { class: "paper-sign" }, Qv = {
  __name: "CommerceDocument",
  props: ["record", "module", "t"],
  setup(e) {
    const t = e, l = t.t("fa-IR", "en"), n = new Intl.NumberFormat(l, { maximumFractionDigits: 12 }), a = (R) => R == null ? "—" : n.format(R), i = (R) => R && !isNaN(Date.parse(R)) ? new Date(R).toLocaleDateString(l) : "—", s = new Set(document.querySelector("#app").dataset.pages.split(/\s+/)), o = P(), d = P(), r = P(!1), c = P({}), h = le(() => t.module === "payment"), y = le(() => t.module === "invoice"), p = le(() => h.value ? t.t("گزارش پرداخت", "Payment report") : y.value ? t.t("فاکتور فروش", "Invoice") : t.t("سفارش", "Order")), g = le(() => {
      var R, L;
      return (L = (R = o.value) == null ? void 0 : R.addresses) == null ? void 0 : L.find((N) => N.id === t.record.addressId);
    }), $ = le(() => {
      var R, L, N;
      return [(R = o.value) == null ? void 0 : R.companyName, (L = o.value) == null ? void 0 : L.firstName, (N = o.value) == null ? void 0 : N.lastName].filter(Boolean).join(" ");
    }), x = [["quantity", "تعداد", "Qty"], ["fee", "فی", "Unit price"], ["price", "مبلغ", "Gross"], ["discount", "تخفیف", "Discount"], ["tax", "مالیات", "Tax"], ["duty", "عوارض", "Duty"], ["addition", "اضافات", "Extra"], ["netPrice", "خالص", "Net"]], k = le(() => x.filter(([R]) => {
      var L;
      return !["tax", "addition", "duty", "discount"].includes(R) || ((L = t.record.items) == null ? void 0 : L.some((N) => Number(N[R])));
    })), A = le(() => x.slice(2).filter(([R]) => t.record[R] != null && (R === "price" || R === "netPrice" || Number(t.record[R])))), O = le(() => h.value ? ["", t.t("ایجادشده", "Created"), t.t("در انتظار", "Pending"), t.t("موفق", "Succeeded"), t.t("ناموفق", "Failed"), t.t("لغوشده", "Cancelled"), t.t("منقضی", "Expired")][t.record.status] : y.value ? t.record.isPaid ? t.t("پرداخت شده", "Paid") : t.t("پرداخت نشده", "Unpaid") : t.record.closed ? t.t("بسته", "Closed") : t.t("باز", "Open"));
    He(() => t.record, async (R, L, N) => {
      let _ = !1;
      N(() => _ = !0), r.value = !0, o.value = d.value = null, c.value = {};
      const J = (re, H, ee) => ee && s.has(re) ? Ke("/v1/api/" + H + "/" + encodeURIComponent(ee)).catch(() => null) : null, [he, pe] = await Promise.all([J("customers", "Customer", R.customerId), J("inventory", "Currency", R.currencyId)]);
      if (_) return;
      o.value = he, d.value = pe;
      const ge = [...new Set((R.items || []).filter((re) => !re.itemTitle && re.itemId).map((re) => re.itemId))];
      for (; ge.length && !_; )
        await Promise.all(ge.splice(0, 4).map(async (re) => {
          const H = await J("inventory", "Item", re);
          _ || (c.value[re] = H);
        }));
      _ || (r.value = !1);
    }, { immediate: !0 });
    function C(R) {
      var N;
      const L = R.productCode || ((N = c.value[R.itemId]) == null ? void 0 : N.code);
      return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(L) ? "" : L;
    }
    function D() {
      window.print();
    }
    return (R, L) => {
      var N, _, J, he, pe;
      return u(), m("div", Ov, [
        v("div", Rv, [
          v("strong", null, [
            W(f(p.value) + " ", 1),
            e.record.number != null ? (u(), m("bdi", Mv, "#" + f(a(e.record.number)), 1)) : T("", !0)
          ]),
          v("span", null, f(i(e.record.date || e.record.createdAt)), 1),
          v("b", null, f(O.value), 1),
          v("button", {
            type: "button",
            disabled: r.value,
            onClick: D
          }, f(e.t("چاپ / ذخیره PDF", "Print / Save PDF")), 9, Nv)
        ]),
        h.value ? (u(), m(q, { key: 0 }, [
          v("p", null, f(e.t("درگاه", "Provider")) + " · " + f(e.record.provider === 1 ? e.t("سپ", "SEP") : e.record.provider === 2 ? e.t("ایران تراکنش", "Iran Tarakonesh") : "—"), 1),
          v("p", null, [
            W(f(e.t("کد پیگیری", "Tracking")) + " · ", 1),
            v("bdi", null, f(e.record.providerTrackingCode || "—"), 1)
          ]),
          v("strong", null, f(e.t("مبلغ (ریال)", "Amount (IRR)")) + " · " + f(a(e.record.amount)), 1),
          e.record.lastOrchestrationError ? (u(), m("p", jv, f(e.record.lastOrchestrationError), 1)) : T("", !0)
        ], 64)) : (u(), m(q, { key: 1 }, [
          v("div", Dv, [
            v("p", null, [
              W(f(e.t("خریدار", "Buyer")) + " · " + f($.value || "—") + " ", 1),
              v("bdi", null, f((N = o.value) == null ? void 0 : N.phone), 1)
            ]),
            g.value ? (u(), m("p", Lv, [
              W(f((_ = g.value.city) == null ? void 0 : _.name) + " " + f(g.value.address) + " ", 1),
              v("bdi", null, f(g.value.postalCode), 1)
            ])) : T("", !0),
            v("p", null, [
              W(f(e.t("واحد پول", "Currency")) + " · " + f(((J = d.value) == null ? void 0 : J.title) || (e.record.currencyId ? "—" : e.t("ریال", "IRR"))) + " ", 1),
              e.record.rate != null ? (u(), m("span", qv, " · " + f(e.t("نرخ", "Rate")) + " " + f(a(e.record.rate)), 1)) : T("", !0)
            ])
          ]),
          v("table", null, [
            v("thead", null, [
              v("tr", null, [
                v("th", null, f(e.t("شرح کالا", "Item")), 1),
                (u(!0), m(q, null, ie(k.value, ([ge, re, H]) => (u(), m("th", { key: ge }, f(e.t(re, H)), 1))), 128))
              ])
            ]),
            v("tbody", null, [
              (u(!0), m(q, null, ie(e.record.items, (ge, re) => {
                var H;
                return u(), m("tr", { key: re }, [
                  v("th", Fv, [
                    W(f(a(re + 1)) + " · " + f(ge.itemTitle || ((H = c.value[ge.itemId]) == null ? void 0 : H.title) || e.t("بدون عنوان", "Untitled")) + " ", 1),
                    C(ge) ? (u(), m("small", Bv, f(C(ge)), 1)) : T("", !0),
                    ge.secondaryQuantity != null ? (u(), m("small", zv, f(e.t("تعداد دوم", "Secondary quantity")) + " " + f(a(ge.secondaryQuantity)), 1)) : T("", !0)
                  ]),
                  (u(!0), m(q, null, ie(k.value, ([ee, K, S]) => (u(), m("td", {
                    key: ee,
                    "data-label": e.t(K, S)
                  }, f(a(ge[ee])), 9, Wv))), 128))
                ]);
              }), 128))
            ])
          ]),
          (he = e.record.items) != null && he.length ? T("", !0) : (u(), m("p", Hv, f(e.t("قلمی در سند ثبت نشده است.", "No lines recorded.")), 1)),
          v("div", Kv, [
            v("div", Jv, [
              v("strong", null, f(e.t("تعداد اقلام", "Lines")) + " · " + f(a(((pe = e.record.items) == null ? void 0 : pe.length) || 0)), 1),
              e.record.description ? (u(), m("p", Gv, f(e.record.description), 1)) : T("", !0),
              e.record.notes && e.record.notes !== e.record.description ? (u(), m("p", Xv, f(e.record.notes), 1)) : T("", !0)
            ]),
            v("dl", null, [
              (u(!0), m(q, null, ie(A.value, ([ge, re, H]) => (u(), m("div", { key: ge }, [
                v("dt", null, f(e.t(re, H)), 1),
                v("dd", null, f(a(e.record[ge])), 1)
              ]))), 128))
            ])
          ]),
          v("div", Yv, [
            W(f(e.t("امضای فروشنده", "Seller signature")) + " ", 1),
            v("span", null, f(e.t("امضای خریدار", "Buyer signature")), 1)
          ])
        ], 64))
      ]);
    };
  }
}, Zv = { key: 0 }, _v = { key: 1 }, em = {
  key: 0,
  class: "record-group"
}, tm = { key: 2 }, lm = { key: 3 }, Ln = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const n = Zs("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (u(), m("span", Zv, f("—"))) : Array.isArray(e.value) ? (u(), m("ol", _v, [
        (u(!0), m(q, null, ie(e.value, (a, i) => (u(), m("li", { key: i }, [
          a && typeof a == "object" ? (u(), m("details", em, [
            v("summary", null, f(a.title || a.name || a.subject || a.number || e.t("ردیف", "Row") + " " + (i + 1)), 1),
            j(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])) : (u(), ce(n, {
            key: 1,
            value: a,
            t: e.t
          }, null, 8, ["value", "t"]))
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (u(), m("dl", tm, [
        (u(!0), m(q, null, ie(e.value, (a, i) => (u(), m(q, { key: i }, [
          v("dt", null, f(z(Ut)(i, e.t)), 1),
          v("dd", null, [
            j(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])
        ], 64))), 128))
      ])) : (u(), m("bdi", lm, f(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, am = { class: "record-details" }, nm = ["open"], im = {
  __name: "RecordDetails",
  props: ["record", "module", "t", "types"],
  setup(e) {
    const t = e, l = le(() => {
      const n = [{ name: t.t("مشخصات", "Details"), fields: {} }, { name: t.t("اطلاعات تماس", "Contact information"), fields: {} }, { name: t.t("مبالغ و شرایط", "Amounts and terms"), fields: {} }, { name: t.t("سوابق و شناسه‌ها", "History and identifiers"), fields: {} }];
      for (const [a, i] of Object.entries(t.record)) {
        if (t.module === "customer" && ["phones", "addresses"].includes(a)) continue;
        if (a === "customerType" && [1, 2].includes(Number(i))) {
          n[0].fields[a] = Number(i) === 1 ? t.t("حقیقی", "Individual") : t.t("حقوقی", "Company");
          continue;
        }
        if (a === "typeId" && t.types[i]) {
          n[0].fields.referralType = t.types[i];
          continue;
        }
        const s = /^(id|tenantId)$|Id$|At(Utc)?$|revision/.test(a) ? 3 : /email|phone|address|postal/i.test(a) ? 1 : /amount|limit|price|minimum|maximum|discount|percent|reward|fee|commission|remainder|credit/i.test(a) ? 2 : 0;
        n[s].fields[a] = i;
      }
      return n.filter((a) => Object.keys(a.fields).length);
    });
    return (n, a) => (u(), m("div", am, [
      (u(!0), m(q, null, ie(l.value, (i) => (u(), m("details", {
        class: "record-group",
        key: i.name,
        open: i === l.value[0]
      }, [
        v("summary", null, f(i.name), 1),
        j(Ln, {
          value: i.fields,
          t: e.t
        }, null, 8, ["value", "t"])
      ], 8, nm))), 128))
    ]));
  }
};
function Xt(e, t = !0) {
  const l = document.documentElement.lang === "fa", n = document.activeElement, a = document.createElement("div");
  return document.body.append(a), new Promise((i) => {
    let s = !1;
    function o(c) {
      s || (s = !0, window.removeEventListener("hashchange", d), r.unmount(), a.remove(), n instanceof HTMLElement && n.focus(), i(c));
    }
    const d = () => o(!1), r = Dl({ render: () => me(qt, {
      title: t ? l ? "تأیید حذف" : "Confirm deletion" : l ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": d,
      class: "confirm-action"
    }, () => [me("p", { dir: "auto" }, e), me("div", { class: "confirm-buttons" }, [
      me(lt, { variant: "outline", onClick: d }, () => l ? "انصراف" : "Cancel"),
      me(lt, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => o(!0) }, () => l ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", d), r.mount(a);
  });
}
const sm = {
  key: 0,
  role: "alert"
}, om = {
  key: 1,
  class: "queued-files"
}, um = ["disabled", "aria-label", "onClick"], rm = { class: "write-bar" }, dm = ["disabled", "aria-label"], cm = ["disabled", "aria-label", "placeholder"], fm = ["disabled"], vm = ["disabled", "aria-label"], mm = {
  __name: "MessageComposer",
  props: /* @__PURE__ */ ct(["busy", "t"], {
    modelValue: {},
    modelModifiers: {},
    files: {},
    filesModifiers: {}
  }),
  emits: /* @__PURE__ */ ct(["send"], ["update:modelValue", "update:files"]),
  setup(e, { emit: t }) {
    const l = e, n = pt(e, "modelValue"), a = pt(e, "files"), i = t, s = P(), o = P("");
    function d() {
      const r = [...a.value || [], ...s.value.files];
      if (s.value.value = "", o.value = "", r.length > 5 || r.some((c) => !c.size || c.size > 8388608)) {
        o.value = l.t("تا ۵ فایل غیرخالی، هرکدام تا ۸ مگابایت.", "Up to five files, 8 MiB each.");
        return;
      }
      a.value = r;
    }
    return (r, c) => {
      var h;
      return u(), m("form", {
        class: "composer",
        onSubmit: c[3] || (c[3] = Le((y) => i("send"), ["prevent"]))
      }, [
        o.value ? (u(), m("p", sm, f(o.value), 1)) : T("", !0),
        (h = a.value) != null && h.length ? (u(), m("div", om, [
          (u(!0), m(q, null, ie(a.value, (y, p) => (u(), m("button", {
            type: "button",
            disabled: e.busy,
            key: p,
            "aria-label": e.t("حذف ", "Remove ") + y.name,
            onClick: (g) => {
              a.value = a.value.filter(($, x) => p !== x), o.value = "";
            }
          }, [
            v("bdi", null, f(y.name), 1),
            j(Fe, {
              name: "x",
              size: 15
            })
          ], 8, um))), 128))
        ])) : T("", !0),
        v("div", rm, [
          v("button", {
            class: "send-message",
            disabled: e.busy || !n.value.trim(),
            "aria-label": e.t("ارسال", "Send")
          }, [
            j(Fe, { name: "send" })
          ], 8, dm),
          ke(v("textarea", {
            "onUpdate:modelValue": c[0] || (c[0] = (y) => n.value = y),
            dir: "auto",
            rows: "1",
            maxlength: "2000",
            required: "",
            disabled: e.busy,
            "aria-label": e.t("متن پیام", "Message"),
            placeholder: e.t("پیام بنویسید…", "Write a message…"),
            onKeydown: c[1] || (c[1] = Gt(Le((y) => !e.busy && n.value.trim() && i("send"), ["ctrl", "prevent"]), ["enter"]))
          }, null, 40, cm), [
            [We, n.value]
          ]),
          v("input", {
            hidden: "",
            ref_key: "input",
            ref: s,
            disabled: e.busy,
            type: "file",
            multiple: "",
            onChange: d
          }, null, 40, fm),
          v("button", {
            type: "button",
            disabled: e.busy,
            "aria-label": e.t("افزودن پیوست", "Attach files"),
            onClick: c[2] || (c[2] = (y) => s.value.click())
          }, [
            j(Fe, { name: "paperclip" })
          ], 8, vm)
        ])
      ], 32);
    };
  }
}, hm = (e, t) => {
  const l = e.__vccOpts || e;
  for (const [n, a] of t)
    l[n] = a;
  return l;
}, ym = {
  key: 0,
  role: "alert"
}, pm = ["disabled", "onClick", "aria-pressed"], gm = { class: "avatar" }, bm = ["title"], km = ["disabled"], wm = { key: 0 }, Cm = { key: 0 }, $m = { class: "chat-head" }, Sm = ["aria-label", "disabled"], xm = { class: "avatar" }, Vm = ["disabled", "aria-expanded"], Im = ["disabled"], Pm = {
  key: 2,
  class: "ticket-routing"
}, Tm = {
  key: 0,
  class: "delegate"
}, Am = { value: "" }, Um = ["value"], Em = ["disabled"], Om = ["disabled"], Rm = ["disabled"], Mm = ["value"], Nm = ["value"], jm = ["disabled"], Dm = { dir: "auto" }, Lm = ["href"], qm = ["datetime"], Fm = { key: 0 }, Bm = ["value", "max", "aria-label"], zm = {
  key: 1,
  class: "resume-media"
}, Wm = ["disabled"], Hm = ["disabled"], Km = { key: 1 }, Jm = {
  __name: "TicketInbox",
  props: ["base", "write", "t", "initial"],
  setup(e) {
    const t = e, l = P([]), n = P(), a = P(""), i = P(), s = P(""), o = P(!1), d = P(!1), r = P(!1), c = P(), h = P();
    let y;
    const p = P(), g = P();
    function $() {
      y = p.value, a.value = p.value.text, i.value = p.value.jobs.map((I) => I.file), p.value = void 0;
    }
    async function x() {
      o.value = !0;
      try {
        await ts(t.base, p.value), p.value = void 0;
      } catch (I) {
        D(I);
      } finally {
        o.value = !1;
      }
    }
    const k = document.documentElement.lang === "fa", A = (I) => k && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[I] || I, O = (I) => new Date(I).toLocaleString(k ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), C = (I, b) => t.base + "/tickets/" + I + (b ? "?id=" + encodeURIComponent(b) : ""), D = (I) => s.value = I.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let R = 1, L, N = 0, _;
    He(() => t.initial, (I) => {
      l.value = [...(I == null ? void 0 : I.items) || []], R = 1, r.value = l.value.length < ((I == null ? void 0 : I.totalCount) || 0);
    }, { immediate: !0 });
    async function J() {
      if (!(!r.value || d.value)) {
        d.value = !0;
        try {
          const I = await Ke(C("search") + "?preview=1&pageNumber=" + (R + 1) + "&pageSize=20"), b = new Set(l.value.map((w) => w.id));
          l.value.push(...I.items.filter((w) => !b.has(w.id))), r.value = ++R * 20 < I.totalCount;
        } catch (I) {
          D(I);
        } finally {
          d.value = !1;
        }
      }
    }
    async function he(I, b = !1) {
      var X, je, Me, Ee, Je, Se, at, be;
      if (!b && ((X = n.value) == null ? void 0 : X.ticket.id) === I.id || !b && (a.value || (je = i.value) != null && je.length) && !await Xt(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const w = ++N;
      try {
        const Y = await Ke(C("find", I.id) + "&view=chat");
        if (w !== N) return;
        const de = !b || ((Ee = (Me = n.value) == null ? void 0 : Me.messages) == null ? void 0 : Ee.length) !== ((Je = Y.messages) == null ? void 0 : Je.length);
        if (n.value = Y, Object.assign(I, Y.ticket, { lastText: (at = (Se = Y.messages) == null ? void 0 : Se.at(-1)) == null ? void 0 : at.text }), I.unread = 0, !b && (pe.value = null, a.value = "", i.value = null, s.value = "", p.value = void 0, t.write)) {
          const V = await cv(I.id).catch(() => null);
          if (w !== N) return;
          V && !a.value && !((be = i.value) != null && be.length) && (p.value = V);
        }
        await xl(), de && h.value && (h.value.scrollTop = h.value.scrollHeight);
      } catch (Y) {
        w === N && D(Y);
      }
    }
    const pe = P(null), ge = P([]), re = P("");
    async function H() {
      var b;
      if (pe.value) {
        pe.value = null;
        return;
      }
      const I = n.value.ticket;
      pe.value = { category: I.category, priority: I.priority }, ge.value = [], re.value = "";
      try {
        const w = await Ke("/admin/api/ticket-assignees");
        pe.value && ((b = n.value) == null ? void 0 : b.ticket.id) === I.id && (ge.value = w.filter((X) => X.id !== I.assigneeId));
      } catch (w) {
        pe.value && D(w);
      }
    }
    const ee = { Technical: "فنی", Billing: "مالی", Training: "آموزش", Feature: "درخواست قابلیت", Other: "سایر" }, K = {
      assign: ["این تیکت به شما واگذار شود؟", "Assign this ticket to yourself?"],
      release: ["مسئول تیکت برداشته شود؟", "Release this ticket?"],
      triage: ["دسته و اولویت ذخیره شود؟", "Save category and priority?"],
      resolve: ["تیکت حل‌شده علامت بخورد؟", "Mark as resolved?"],
      close: ["تیکت بسته شود؟", "Close ticket?"],
      reopen: ["تیکت باز شود؟", "Reopen ticket?"]
    };
    async function S(I, b = "") {
      var X, je, Me;
      if (o.value) return;
      const w = n.value.ticket.id;
      if (!(I !== "reply" && !await Xt(b ? t.t("واگذاری تیکت به ", "Assign ticket to ") + ((X = ge.value.find((Ee) => Ee.id === b)) == null ? void 0 : X.label) + "؟" : t.t(...K[I])))) {
        o.value = !0, s.value = "";
        try {
          const Ee = I === "triage" ? { id: w, ...pe.value } : { id: w };
          b && (Ee.assigneeId = b);
          let Je;
          I === "reply" && (Ee.text = a.value.trim(), (je = i.value) != null && je.length && (Je = await fv(t.base, w, i.value, Ee.text, (Se, at) => g.value = { n: Se, total: at }), Ee.attachments = Je.attachments)), await Ke(C(I), "post", Ee), pe.value = null, I === "reply" && (a.value = "", i.value = null, Je ? await Je.clear().catch(() => {
          }) : ((Me = y == null ? void 0 : y.jobs[0]) == null ? void 0 : Me.params.id) === w && await ts(t.base, y).catch(() => {
          }), y = void 0), await he(l.value.find((Se) => Se.id === w), !0);
        } catch (Ee) {
          D(Ee);
        } finally {
          o.value = !1, g.value = void 0;
        }
      }
    }
    return Vt(() => {
      L = new IntersectionObserver((I) => {
        I[0].isIntersecting && J();
      }), L.observe(c.value), _ = setInterval(() => {
        var b;
        const I = l.value.find((w) => {
          var X;
          return w.id === ((X = n.value) == null ? void 0 : X.ticket.id);
        });
        (b = h.value) != null && b.getClientRects().length && I && !o.value && !document.hidden && he(I, !0);
      }, 3e4);
    }), Ft(() => {
      N++, L.disconnect(), clearInterval(_);
    }), (I, b) => (u(), m(q, null, [
      s.value ? (u(), m("p", ym, f(s.value), 1)) : T("", !0),
      v("div", {
        class: nt(["inbox", { reading: n.value }])
      }, [
        v("aside", null, [
          (u(!0), m(q, null, ie(l.value, (w) => {
            var X;
            return u(), m("button", {
              type: "button",
              key: w.id,
              disabled: o.value,
              onClick: (je) => he(w),
              "aria-pressed": ((X = n.value) == null ? void 0 : X.ticket.id) === w.id
            }, [
              v("span", gm, f((w.ownerName || "؟").slice(0, 1)), 1),
              v("span", null, [
                v("b", null, f(w.ownerName || w.subject), 1),
                v("small", null, f(w.lastText || w.subject), 1)
              ]),
              v("span", {
                class: nt(["priority", w.priority])
              }, [
                W(f(A(w.priority)), 1),
                w.unread ? (u(), m("i", {
                  key: 0,
                  title: e.t("خوانده نشده", "Unread")
                }, " · " + f(w.unread.toLocaleString(e.t("fa", "en"))), 9, bm)) : T("", !0)
              ], 2)
            ], 8, pm);
          }), 128)),
          v("div", {
            ref_key: "sentinel",
            ref: c
          }, [
            r.value ? (u(), m("button", {
              key: 0,
              disabled: d.value,
              onClick: J
            }, f(e.t("بیشتر", "More")), 9, km)) : T("", !0)
          ], 512),
          l.value.length ? T("", !0) : (u(), m("p", wm, f(e.t("تیکتی ثبت نشده است.", "No tickets yet.")), 1))
        ]),
        n.value ? (u(), m("section", Cm, [
          v("div", $m, [
            v("button", {
              class: "to-chats",
              "aria-label": e.t("فهرست", "List"),
              disabled: o.value,
              onClick: b[0] || (b[0] = (w) => {
                n.value = null, ht(N) ? N.value++ : N++;
              })
            }, [
              j(Fe, { name: "chevron-left" })
            ], 8, Sm),
            v("span", xm, f((n.value.ticket.ownerName || "؟").slice(0, 1)), 1),
            v("strong", null, [
              W(f(n.value.ticket.ownerName), 1),
              v("small", null, f(n.value.ticket.subject), 1)
            ]),
            v("span", {
              class: nt(["priority", n.value.ticket.priority])
            }, f(A(n.value.ticket.priority)), 3),
            e.write && n.value.ticket.status !== "Closed" ? (u(), m("button", {
              key: 0,
              disabled: o.value,
              "data-routing": "",
              "aria-expanded": !!pe.value,
              onClick: H
            }, f(n.value.ticket.assigneeName || e.t("مدیریت تیکت", "Manage ticket")), 9, Vm)) : T("", !0),
            e.write ? (u(), m("button", {
              key: 1,
              disabled: o.value,
              onClick: b[1] || (b[1] = (w) => S(["Closed", "Resolved"].includes(n.value.ticket.status) ? "reopen" : "close"))
            }, f(["Closed", "Resolved"].includes(n.value.ticket.status) ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, Im)) : T("", !0),
            pe.value && e.write ? (u(), m("div", Pm, [
              ge.value.length ? (u(), m("div", Tm, [
                v("label", null, [
                  W(f(e.t("مسئول جدید", "New assignee")), 1),
                  j(Ze, null, {
                    default: se(() => [
                      ke(v("select", {
                        "onUpdate:modelValue": b[2] || (b[2] = (w) => re.value = w),
                        name: "assigneeId"
                      }, [
                        v("option", Am, f(e.t("انتخاب همکار", "Select staff")), 1),
                        (u(!0), m(q, null, ie(ge.value, (w) => (u(), m("option", {
                          key: w.id,
                          value: w.id
                        }, f(w.label), 9, Um))), 128))
                      ], 512), [
                        [it, re.value]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                v("button", {
                  "data-delegate": "",
                  disabled: o.value || !re.value || re.value === n.value.ticket.assigneeId,
                  onClick: b[3] || (b[3] = (w) => S("assign", re.value))
                }, f(e.t("واگذاری", "Assign")), 9, Em)
              ])) : T("", !0),
              n.value.ticket.status !== "Resolved" ? (u(), m("button", {
                key: 1,
                disabled: o.value,
                "data-resolve": "",
                onClick: b[4] || (b[4] = (w) => S("resolve"))
              }, f(e.t("حل شد", "Resolve")), 9, Om)) : T("", !0),
              v("button", {
                disabled: o.value,
                "data-assign": "",
                onClick: b[5] || (b[5] = (w) => S(n.value.ticket.assigneeId ? "release" : "assign"))
              }, f(n.value.ticket.assigneeId ? e.t("حذف مسئول", "Release") : e.t("واگذاری به من", "Assign to me")), 9, Rm),
              v("label", null, [
                W(f(e.t("دسته", "Category")), 1),
                j(Ze, null, {
                  default: se(() => [
                    ke(v("select", {
                      name: "category",
                      "onUpdate:modelValue": b[6] || (b[6] = (w) => pe.value.category = w)
                    }, [
                      (u(), m(q, null, ie(ee, (w, X) => v("option", { value: X }, f(e.t(w, X)), 9, Mm)), 64))
                    ], 512), [
                      [it, pe.value.category]
                    ])
                  ]),
                  _: 1
                })
              ]),
              v("label", null, [
                W(f(e.t("اولویت", "Priority")), 1),
                j(Ze, null, {
                  default: se(() => [
                    ke(v("select", {
                      name: "priority",
                      "onUpdate:modelValue": b[7] || (b[7] = (w) => pe.value.priority = w)
                    }, [
                      (u(), m(q, null, ie(["Low", "Normal", "High", "Urgent"], (w) => v("option", { value: w }, f(A(w)), 9, Nm)), 64))
                    ], 512), [
                      [it, pe.value.priority]
                    ])
                  ]),
                  _: 1
                })
              ]),
              v("button", {
                disabled: o.value,
                "data-triage": "",
                onClick: b[8] || (b[8] = (w) => S("triage"))
              }, f(e.t("ذخیره", "Save")), 9, jm)
            ])) : T("", !0)
          ]),
          v("div", {
            ref_key: "history",
            ref: h,
            class: "history",
            role: "log"
          }, [
            (u(!0), m(q, null, ie(n.value.messages, (w) => (u(), m("article", {
              key: w.id,
              class: nt({ out: w.author === "Support", note: w.isInternal })
            }, [
              v("b", null, f(w.authorName) + " " + f(w.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
              v("p", Dm, f(w.text), 1),
              (u(!0), m(q, null, ie(z(Eo)(w), (X, je) => (u(), m("a", {
                key: X,
                href: C("download", n.value.ticket.id) + "&file=" + encodeURIComponent(X.slice(6)),
                download: ""
              }, f(e.t("دریافت پیوست", "Download")) + " " + f((je + 1).toLocaleString(e.t("fa", "en"))), 9, Lm))), 128)),
              v("time", {
                datetime: w.postedAtUtc
              }, [
                W(f(O(w.postedAtUtc)), 1),
                w.author === "Support" && !w.isInternal ? (u(), m("span", Fm, " · " + f(w.read ? e.t("خوانده شد", "Read") : e.t("ارسال شد", "Sent")), 1)) : T("", !0)
              ], 8, qm)
            ], 2))), 128))
          ], 512),
          g.value ? (u(), m("progress", {
            key: 0,
            value: g.value.n,
            max: g.value.total,
            "aria-label": e.t("ارسال پیوست", "Attachment upload")
          }, null, 8, Bm)) : T("", !0),
          p.value ? (u(), m("div", zm, [
            v("span", null, f(e.t("پیش‌نویس ارسال‌نشده", "Unsent draft")) + " · " + f(p.value.jobs.length.toLocaleString(e.t("fa", "en"))) + " " + f(e.t("پیوست", "files")), 1),
            v("button", {
              disabled: o.value,
              onClick: $
            }, f(e.t("بازیابی پیش‌نویس", "Restore draft")), 9, Wm),
            v("button", {
              disabled: o.value,
              onClick: x
            }, f(e.t("حذف پیش‌نویس", "Discard draft")), 9, Hm)
          ])) : e.write && n.value.ticket.status !== "Closed" ? (u(), ce(mm, {
            key: 2,
            modelValue: a.value,
            "onUpdate:modelValue": b[9] || (b[9] = (w) => a.value = w),
            files: i.value,
            "onUpdate:files": b[10] || (b[10] = (w) => i.value = w),
            busy: o.value,
            t: e.t,
            onSend: b[11] || (b[11] = (w) => S("reply"))
          }, null, 8, ["modelValue", "files", "busy", "t"])) : T("", !0)
        ])) : (u(), m("p", Km, f(e.t("یک گفتگو را انتخاب کنید.", "Select a conversation.")), 1))
      ], 2)
    ], 64));
  }
}, Gm = /* @__PURE__ */ hm(Jm, [["__scopeId", "data-v-4c279c77"]]), Xm = ["title", "aria-label"], xt = {
  __name: "RowAction",
  props: { label: String, icon: String, tone: { default: "info" } },
  setup(e) {
    return (t, l) => (u(), m("button", {
      type: "button",
      class: nt(["row-action", e.icon === "pencil" ? "warning" : e.tone]),
      title: e.label,
      "aria-label": e.label
    }, [
      j(Fe, {
        name: e.icon,
        size: 17
      }, null, 8, ["name"])
    ], 10, Xm));
  }
}, Ym = { class: "ck-choice" }, Qm = ["value"], Zm = ["aria-checked", "indeterminate", "role"], fl = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = pt(e, "modelValue");
    return (l, n) => (u(), m("label", Ym, [
      e.kind === "radio" ? ke((u(), m("input", dl({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": n[0] || (n[0] = (a) => t.value = a),
        value: e.option
      }, l.$attrs), null, 16, Qm)), [
        [Vo, t.value]
      ]) : ke((u(), m("input", dl({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": n[1] || (n[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, Zm)), [
        [La, t.value]
      ]),
      $t(l.$slots, "default")
    ]));
  }
}), Fl = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: "info" }, duration: { type: Number, default: 0 } },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const l = e, n = t, a = P(!1), i = P(!1);
    let s;
    function o() {
      clearTimeout(s), a.value = i.value = !1, n("dismiss");
    }
    return He(() => [l.message, l.duration, l.tone, a.value, i.value], () => {
      clearTimeout(s), l.message && l.duration > 0 && !a.value && !i.value && (s = setTimeout(o, l.duration));
    }, { immediate: !0 }), li(() => clearTimeout(s)), (d, r) => e.message ? (u(), ce(z(Vl), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: o,
      onMouseenter: r[0] || (r[0] = (c) => a.value = !0),
      onMouseleave: r[1] || (r[1] = (c) => a.value = !1),
      onFocusin: r[2] || (r[2] = (c) => i.value = !0),
      onFocusout: r[3] || (r[3] = (c) => i.value = !1),
      onKeydown: Gt(o, ["esc"])
    }, {
      default: se(() => [
        W(f(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : T("", !0);
  }
};
async function qn(e, t) {
  const l = [];
  for (let n = 1; ; n++) {
    const a = await fetch("/v1/api/" + e + "/Paged?pageSize=100&pageNumber=" + n, { headers: { "X-Carvanak": "1" }, signal: t });
    if (!a.ok) throw Error();
    const i = await a.json();
    if (l.push(...i.items), l.length >= i.totalCount || !i.items.length) return l;
  }
}
function ls(e) {
  var t;
  return { value: e.id, label: [e.name, (t = e.country) == null ? void 0 : t.name].filter(Boolean).join(" · ") };
}
const _m = { class: "contacts" }, eh = { class: "op-actions" }, th = { class: "place-actions" }, lh = { class: "op-fields" }, ah = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const l = t, n = P(""), a = P(null), i = P([]), s = P(!1), o = P(""), d = P(""), r = le(() => n.value === "Phone"), c = le(() => r.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), h = le(() => r.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), y = le(() => h.value.map((x) => ({ key: x, label: Ut(x, e.t), width: x === "address" ? 280 : 155, format: (k) => typeof k == "boolean" ? k ? e.t("بله", "Yes") : e.t("خیر", "No") : k })));
    function p(x) {
      n.value = x, a.value = null, o.value = d.value = "";
    }
    async function g(x = {}) {
      var k, A;
      if (o.value = d.value = "", a.value = { ...x, cityId: (k = x.city) == null ? void 0 : k.id }, !r.value) {
        s.value = !0;
        try {
          i.value = (await qn("City")).map((O) => {
            var C, D, R;
            return { value: O.id, label: [O.name, (C = O.province) == null ? void 0 : C.name, (R = (D = O.province) == null ? void 0 : D.country) == null ? void 0 : R.name].filter(Boolean).join(" · ") };
          }), (A = x.city) != null && A.id && !i.value.some((O) => O.value === x.city.id) && i.value.push({ value: x.city.id, label: x.city.name });
        } catch {
          o.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          s.value = !1;
        }
      }
    }
    async function $(x, k = !1) {
      if (!e.write || s.value || !x || k && !await Xt(e.t("حذف شود؟ ", "Delete? ") + (x.number || x.title || x.address))) return;
      const A = { customerId: e.customer.id };
      for (const O of h.value) A[O] = x[O];
      r.value || (A.cityId = x.cityId), s.value = !0;
      try {
        await Ke("/v1/api/" + n.value + (x.id ? "/" + x.id : ""), k ? "delete" : x.id ? "put" : "post", k ? void 0 : qa(A)), a.value = null, o.value = "", d.value = e.t("تغییر ثبت شد.", "Saved."), l("reload");
      } catch (O) {
        o.value = O.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        s.value = !1;
      }
    }
    return (x, k) => (u(), m("div", _m, [
      v("div", eh, [
        j(lt, {
          disabled: s.value,
          variant: "outline",
          onClick: k[0] || (k[0] = (A) => p("Phone"))
        }, {
          default: se(() => {
            var A;
            return [
              W(f(e.t("تلفن‌ها", "Phones")) + " (" + f(((A = e.customer.phones) == null ? void 0 : A.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        j(lt, {
          disabled: s.value,
          variant: "outline",
          onClick: k[1] || (k[1] = (A) => p("Address"))
        }, {
          default: se(() => {
            var A;
            return [
              W(f(e.t("نشانی‌ها", "Addresses")) + " (" + f(((A = e.customer.addresses) == null ? void 0 : A.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      a.value ? T("", !0) : (u(), ce(Fl, {
        key: 0,
        message: o.value,
        tone: "danger",
        onDismiss: k[2] || (k[2] = (A) => o.value = "")
      }, null, 8, ["message"])),
      j(Fl, {
        message: d.value,
        tone: "success",
        duration: 5e3,
        onDismiss: k[3] || (k[3] = (A) => d.value = "")
      }, null, 8, ["message"]),
      n.value && (!a.value || r.value) ? (u(), ce(Il, {
        key: n.value,
        title: c.value,
        columns: y.value,
        rows: (r.value ? e.customer.phones : e.customer.addresses) || [],
        "row-key": "id",
        "action-width": 178,
        features: { actions: e.write, filters: !0 },
        views: ["table", "cards"],
        locale: e.t("fa", "en")
      }, {
        toolbar: se(() => [
          e.write ? (u(), ce(lt, {
            key: 0,
            class: "add-action",
            disabled: s.value,
            onClick: k[4] || (k[4] = (A) => g())
          }, {
            default: se(() => [
              W(f(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : T("", !0)
        ]),
        actions: se(({ row: A }) => [
          v("div", th, [
            j(xt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: s.value,
              onClick: (O) => g(A)
            }, null, 8, ["label", "disabled", "onClick"]),
            j(xt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: s.value,
              onClick: (O) => $(A, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : T("", !0),
      a.value ? (u(), ce(eo(r.value ? qt : "div"), dl({ key: 2 }, r.value ? { modelValue: !0, title: c.value } : {}, {
        "onUpdate:modelValue": k[18] || (k[18] = (A) => {
          a.value = null, o.value = "";
        })
      }), {
        default: se(() => [
          v("form", {
            onSubmit: k[17] || (k[17] = Le((A) => $(a.value), ["prevent"]))
          }, [
            o.value ? (u(), ce(z(Vl), {
              key: 0,
              tone: "danger"
            }, {
              default: se(() => [
                W(f(o.value), 1)
              ]),
              _: 1
            })) : T("", !0),
            v("div", lh, [
              r.value ? (u(), m(q, { key: 0 }, [
                j(_e, {
                  modelValue: a.value.number,
                  "onUpdate:modelValue": k[5] || (k[5] = (A) => a.value.number = A),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                j(_e, {
                  modelValue: a.value.type,
                  "onUpdate:modelValue": k[6] || (k[6] = (A) => a.value.type = A),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                j(fl, {
                  modelValue: a.value.isPrimary,
                  "onUpdate:modelValue": k[7] || (k[7] = (A) => a.value.isPrimary = A)
                }, {
                  default: se(() => [
                    W(f(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (u(), m(q, { key: 1 }, [
                j(_e, {
                  modelValue: a.value.title,
                  "onUpdate:modelValue": k[8] || (k[8] = (A) => a.value.title = A),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                j(Kt, {
                  modelValue: a.value.cityId,
                  "onUpdate:modelValue": k[9] || (k[9] = (A) => a.value.cityId = A),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: s.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                j(_e, {
                  modelValue: a.value.address,
                  "onUpdate:modelValue": k[10] || (k[10] = (A) => a.value.address = A),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                j(_e, {
                  modelValue: a.value.postalCode,
                  "onUpdate:modelValue": k[11] || (k[11] = (A) => a.value.postalCode = A),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                j(_e, {
                  modelValue: a.value.latitude,
                  "onUpdate:modelValue": k[12] || (k[12] = (A) => a.value.latitude = A),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                j(_e, {
                  modelValue: a.value.longitude,
                  "onUpdate:modelValue": k[13] || (k[13] = (A) => a.value.longitude = A),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                j(fl, {
                  modelValue: a.value.isMain,
                  "onUpdate:modelValue": k[14] || (k[14] = (A) => a.value.isMain = A)
                }, {
                  default: se(() => [
                    W(f(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              j(_e, {
                modelValue: a.value.description,
                "onUpdate:modelValue": k[15] || (k[15] = (A) => a.value.description = A),
                maxlength: "512",
                multiline: "",
                label: e.t("توضیح", "Description")
              }, null, 8, ["modelValue", "label"])
            ]),
            j(lt, {
              type: "submit",
              busy: s.value
            }, {
              default: se(() => [
                W(f(e.t("ذخیره", "Save")), 1)
              ]),
              _: 1
            }, 8, ["busy"]),
            j(lt, {
              variant: "outline",
              disabled: s.value,
              onClick: k[16] || (k[16] = (A) => {
                a.value = null, o.value = "";
              })
            }, {
              default: se(() => [
                W(f(e.t("انصراف", "Cancel")), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 32)
        ]),
        _: 1
      }, 16)) : T("", !0)
    ]));
  }
}, nh = ["multiple", "accept", "disabled"], ih = ["disabled"], sh = {
  key: 0,
  class: "queued-files"
}, oh = ["disabled", "onClick", "aria-label"], uh = ["aria-label", "disabled"], rh = {
  key: 2,
  role: "alert"
}, ci = {
  __name: "DropFile",
  props: /* @__PURE__ */ ct({ label: String, accept: String, disabled: Boolean, limit: Number, max: { type: Number, default: 1 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = pt(e, "modelValue"), n = P(), a = P(!1), i = P(""), s = document.documentElement.lang === "fa";
    function o(d) {
      if (i.value = "", t.max === 1 && (l.value = null), !(d != null && d.length)) return;
      if (t.max > 1) {
        const c = [...l.value || [], ...d];
        c.length > t.max ? i.value = s ? "حداکثر " + t.max.toLocaleString("fa") + " فایل" : "Up to " + t.max + " files" : c.some((h) => !h.size || h.size > (t.limit || (h.type.startsWith("image/") ? 12 : 64) * 1048576)) ? i.value = s ? "اندازهٔ فایل نامعتبر است." : "Invalid file size." : l.value = c, n.value.value = "";
        return;
      }
      const r = d[0];
      d.length !== 1 ? i.value = s ? "هر بار یک فایل انتخاب کنید." : "Choose one file." : t.accept && !t.accept.split(",").some((c) => c.startsWith(".") ? r.name.toLowerCase().endsWith(c) : c === r.type) ? i.value = s ? "نوع فایل مجاز نیست." : "Unsupported type." : r.size > (t.limit || (r.type.startsWith("image/") ? 12 : 64) * 1048576) ? i.value = s ? "حجم فایل بیش از حد مجاز است." : "File too large." : l.value = r, n.value.value = "";
    }
    return (d, r) => {
      var c;
      return u(), m("div", {
        class: nt(["drop-file", { over: a.value }]),
        onDragover: r[3] || (r[3] = Le((h) => a.value = !e.disabled, ["prevent"])),
        onDragleave: r[4] || (r[4] = (h) => a.value = !1),
        onDrop: r[5] || (r[5] = Le((h) => {
          a.value = !1, e.disabled || o(h.dataTransfer.files);
        }, ["prevent"]))
      }, [
        v("input", {
          hidden: "",
          ref_key: "input",
          ref: n,
          type: "file",
          multiple: e.max > 1,
          accept: e.accept,
          disabled: e.disabled,
          onChange: r[0] || (r[0] = (h) => o(h.target.files))
        }, null, 40, nh),
        v("button", {
          type: "button",
          class: "drop-target",
          disabled: e.disabled,
          onClick: r[1] || (r[1] = (h) => n.value.click())
        }, [
          r[6] || (r[6] = wr('<svg aria-hidden="true" width="82" height="58" viewBox="0 0 96 66" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><ellipse cx="48" cy="56" rx="40" ry="6" fill="currentColor" opacity=".09" stroke="none"></ellipse><path d="M17 49V16q0-4 4-4h18l7 7h27q5 0 5 5v25" opacity=".6"></path><path d="M20 53l-5-23q-1-4 4-4h58q5 0 4 4l-5 23Z" fill="currentColor" fill-opacity=".08"></path><circle cx="48" cy="36" r="15" fill="var(--bg)"></circle><path d="M48 44V29m-7 7 7-7 7 7M7 14h8m-4-4v8m70-8h8m-4-4v8"></path></svg>', 1)),
          v("span", null, [
            v("strong", null, f(e.max === 1 && l.value ? l.value.name : e.label), 1),
            v("small", null, f(e.max === 1 && l.value ? Math.ceil(l.value.size / 1024).toLocaleString(s ? "fa" : "en") + " KiB" : s ? "فایل را اینجا رها کنید یا برای انتخاب کلیک کنید" : "Drop a file or click to browse"), 1)
          ])
        ], 8, ih),
        e.max > 1 && ((c = l.value) != null && c.length) ? (u(), m("div", sh, [
          (u(!0), m(q, null, ie(l.value, (h, y) => (u(), m("button", {
            key: y,
            type: "button",
            disabled: e.disabled,
            onClick: (p) => l.value = l.value.filter((g, $) => $ !== y),
            "aria-label": (s ? "حذف " : "Remove ") + h.name
          }, [
            v("bdi", null, f(h.name), 1),
            j(Fe, { name: "trash" })
          ], 8, oh))), 128))
        ])) : T("", !0),
        e.max === 1 && l.value ? (u(), m("button", {
          key: 1,
          type: "button",
          class: "row-action danger",
          "aria-label": s ? "برداشتن فایل" : "Remove file",
          disabled: e.disabled,
          onClick: r[2] || (r[2] = (h) => l.value = null)
        }, [
          j(Fe, { name: "trash" })
        ], 8, uh)) : T("", !0),
        i.value ? (u(), m("small", rh, f(i.value), 1)) : T("", !0)
      ], 34);
    };
  }
}, dh = { class: "operation-date" }, ch = ["aria-label", "value", "disabled", "required"], fh = ["name", "value"], vh = {
  __name: "OperationDate",
  props: /* @__PURE__ */ ct([
    "withTime",
    "label",
    "calendar",
    "field",
    "required"
  ], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = pt(e, "modelValue"), n = P(""), a = P("");
    He(
      l,
      (s) => {
        if (!s || !t.withTime) {
          n.value = s || "", a.value = "";
          return;
        }
        const o = new Date(s);
        if (!Number.isFinite(o.getTime())) return;
        const d = new Date(
          o.getTime() - o.getTimezoneOffset() * 6e4
        ).toISOString();
        n.value = d.slice(0, 10), a.value = d.slice(11, 16);
      },
      { immediate: !0 }
    );
    function i(s, o) {
      n.value = s, a.value = s ? o : "", l.value = t.withTime && s ? (/* @__PURE__ */ new Date(s + "T" + (o || "00:00"))).toISOString() : s;
    }
    return (s, o) => (u(), m("div", dh, [
      j(Fa, {
        label: e.label,
        calendar: e.calendar,
        required: e.required,
        "model-value": n.value,
        "onUpdate:modelValue": o[0] || (o[0] = (d) => i(d, a.value))
      }, null, 8, ["label", "calendar", "required", "model-value"]),
      e.withTime ? (u(), m("input", {
        key: 0,
        type: "time",
        "aria-label": e.label,
        value: a.value,
        disabled: !n.value,
        required: !!n.value,
        onChange: o[1] || (o[1] = (d) => i(n.value, d.target.value))
      }, null, 40, ch)) : T("", !0),
      v("input", {
        type: "hidden",
        name: e.field,
        value: l.value
      }, null, 8, fh)
    ]));
  }
}, mh = ["data-array"], hh = ["checked", "onChange"], yh = ["disabled", "onClick"], ph = ["disabled"], gh = {
  key: 1,
  class: "wide"
}, bh = {
  key: 1,
  class: "op-fields"
}, kh = { key: 5 }, wh = {
  key: 0,
  "aria-hidden": "true",
  class: "required-mark"
}, Ch = ["name", "required"], $h = ["value"], Sh = ["name", "required"], xh = { value: !0 }, Vh = { value: !1 }, Ih = ["name", "minlength", "maxlength", "required"], Ph = ["name", "type", "step", "min", "max", "required", "maxlength", "minlength", "inputmode", "autocomplete", "dir"], ka = {
  __name: "OpField",
  props: /* @__PURE__ */ ct(["doc", "schema", "field", "t", "required", "path", "customer"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var r, c;
    const t = e, l = new Set((c = (r = document.querySelector("#app")) == null ? void 0 : r.dataset.pages) == null ? void 0 : c.split(/\s+/)), n = le(() => {
      var $;
      if (i.value.type !== "string") return;
      const h = ($ = t.path.match(/^\/v1\/api\/(Address|Phone|Price|RealCustomer|LegalCustomer|Order|Payment|Invoice|Item|Customer|Stock|SaleType|Unit|Currency|Country|City|Province|CustomerCategory)\/\{id\}/)) == null ? void 0 : $[1], y = t.path.startsWith("/referrer") || t.path.startsWith("/attributions"), p = t.field === "categoryId" && /\/(RealCustomer|LegalCustomer)/.test(t.path) ? "CustomerCategory" : y && (t.field === "typeId" || t.field === "id" && t.path.startsWith("/referrer-types/")) ? "referrer-types" : y && (t.field === "referrerId" || t.field === "id" && t.path.startsWith("/referrers/")) ? "referrers" : t.field === "id" ? h : { addressId: "Address", phoneId: "Phone", priceId: "Price", purchaseId: "Invoice", quotationId: "Order", orderId: "Order", invoiceId: "Invoice", paymentId: "Payment", customerId: "Customer", itemId: "Item", unitId: "Unit", primaryUnitId: "Unit", secondaryUnitId: "Unit", stockId: "Stock", currencyId: "Currency", saleTypeId: "SaleType", customerCategoryId: "CustomerCategory", provinceId: "Province", cityId: "City", countryId: "Country" }[t.field], g = { Address: "customers", Phone: "customers", RealCustomer: "customers", LegalCustomer: "customers", referrers: "referrals", "referrer-types": "referrals", Order: "orders", Invoice: "invoices", Payment: "payments", Customer: "customers", CustomerCategory: "customers", Province: "provinces", City: "cities", Country: "locations" }[p] || "inventory";
      return l.has(g) ? p : void 0;
    }), a = pt(e, "modelValue"), i = le(() => Mn(t.doc, t.schema) || {}), s = le(
      () => i.value.enum || {
        market: t.path.startsWith("/v1/api/SaleType") ? [1, 2] : null,
        kind: ["percent", "fixed"],
        priority: ["Low", "Normal", "High", "Urgent"],
        category: t.path.startsWith("/tickets/") ? ["Technical", "Billing", "Training", "Feature", "Other"] : null,
        status: t.path.startsWith("/tickets/") ? ["Open", "AwaitingSupport", "AwaitingCustomer", "Resolved", "Closed"] : t.path.startsWith("/v1/api/Order/") ? [1, 2, 3, 4, 5] : null
      }[t.field]
    ), o = {
      wallet: "شارژ کیف پول",
      checkout: "خرید",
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
    function d() {
      var h;
      a.value = [
        ...a.value || [],
        ((h = Mn(t.doc, i.value.items)) == null ? void 0 : h.type) === "object" ? {} : ""
      ];
    }
    return (h, y) => {
      var g, $;
      const p = Zs("OpField", !0);
      return i.value.type === "array" ? (u(), m("fieldset", {
        key: 0,
        "data-array": e.field,
        class: "wide"
      }, [
        v("legend", null, f(z(Ut)(e.field, e.t)), 1),
        (g = i.value.items) != null && g.enum ? (u(!0), m(q, { key: 0 }, ie(i.value.items.enum, (x) => {
          var k;
          return u(), m("label", {
            key: x,
            class: "check"
          }, [
            v("input", {
              type: "checkbox",
              checked: (k = a.value) == null ? void 0 : k.includes(x),
              onChange: (A) => a.value = A.target.checked ? [...a.value || [], x] : a.value.filter((O) => O !== x)
            }, null, 40, hh),
            W(f(x), 1)
          ]);
        }), 128)) : (u(), m(q, { key: 1 }, [
          (u(!0), m(q, null, ie(a.value, (x, k) => (u(), m("fieldset", {
            class: "nested-row",
            key: k
          }, [
            v("legend", null, f(e.t("ردیف", "Row")) + " " + f((k + 1).toLocaleString(e.t("fa", "en"))), 1),
            j(p, {
              schema: i.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: a.value[k],
              "onUpdate:modelValue": (A) => a.value[k] = A,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            v("button", {
              type: "button",
              class: "link",
              disabled: a.value.length <= (i.value.minItems || 0),
              onClick: (A) => a.value.splice(k, 1)
            }, f(e.t("حذف ردیف", "Remove row")), 9, yh)
          ]))), 128)),
          v("button", {
            type: "button",
            class: "link",
            disabled: (($ = a.value) == null ? void 0 : $.length) >= i.value.maxItems,
            onClick: d
          }, f(e.t("افزودن ردیف", "Add row")), 9, ph)
        ], 64))
      ], 8, mh)) : i.value.properties ? (u(), m("fieldset", gh, [
        v("legend", null, f(z(Ut)(e.field, e.t)), 1),
        a.value ? (u(), m("div", bh, [
          (u(!0), m(q, null, ie(i.value.properties, (x, k) => {
            var A;
            return u(), ce(p, {
              key: k,
              field: k,
              customer: i.value.properties.customerId ? a.value.customerId || "" : void 0,
              schema: x,
              doc: e.doc,
              t: e.t,
              path: e.path,
              required: (A = i.value.required) == null ? void 0 : A.includes(k),
              modelValue: a.value[k],
              "onUpdate:modelValue": (O) => a.value[k] = O
            }, null, 8, ["field", "customer", "schema", "doc", "t", "path", "required", "modelValue", "onUpdate:modelValue"]);
          }), 128))
        ])) : (u(), m("button", {
          key: 0,
          type: "button",
          onClick: y[0] || (y[0] = (x) => a.value = {})
        }, f(e.t("افزودن", "Add")), 1))
      ])) : e.field === "addressId" && z(l).has("customers") && e.customer !== void 0 ? (u(), ce(Ro, {
        key: 2,
        modelValue: a.value,
        "onUpdate:modelValue": y[1] || (y[1] = (x) => a.value = x),
        customer: e.customer,
        t: e.t,
        required: e.required
      }, null, 8, ["modelValue", "customer", "t", "required"])) : n.value ? (u(), ce(Ia, {
        field: e.field,
        key: n.value,
        kind: n.value,
        label: z(Ut)(e.field, e.t),
        required: e.required,
        t: e.t,
        modelValue: a.value,
        "onUpdate:modelValue": y[2] || (y[2] = (x) => a.value = x)
      }, null, 8, ["field", "kind", "label", "required", "t", "modelValue"])) : (["date", "date-time"].includes(i.value.format) || e.field === "date" && e.path.startsWith("/v1/api/Receipt")) && !s.value ? (u(), ce(vh, {
        key: 4,
        modelValue: a.value,
        "onUpdate:modelValue": y[3] || (y[3] = (x) => a.value = x),
        field: e.field,
        label: z(Ut)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": i.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (u(), m("label", kh, [
        v("span", null, [
          W(f(z(Ut)(e.field, e.t)), 1),
          e.required ? (u(), m("b", wh, " *")) : T("", !0)
        ]),
        s.value ? (u(), ce(Ze, { key: 0 }, {
          default: se(() => [
            ke(v("select", {
              name: e.field,
              "onUpdate:modelValue": y[4] || (y[4] = (x) => a.value = x),
              required: e.required
            }, [
              y[8] || (y[8] = v("option", { value: "" }, "—", -1)),
              (u(!0), m(q, null, ie(s.value, (x) => (u(), m("option", { value: x }, f(e.t(o[x] || x, x)), 9, $h))), 256))
            ], 8, Ch), [
              [it, a.value]
            ])
          ]),
          _: 1
        })) : i.value.type === "boolean" ? (u(), ce(Ze, { key: 1 }, {
          default: se(() => [
            ke(v("select", {
              name: e.field,
              "onUpdate:modelValue": y[5] || (y[5] = (x) => a.value = x),
              required: e.required
            }, [
              y[9] || (y[9] = v("option", { value: "" }, "—", -1)),
              v("option", xh, f(e.t("بله", "Yes")), 1),
              v("option", Vh, f(e.t("خیر", "No")), 1)
            ], 8, Sh), [
              [it, a.value]
            ])
          ]),
          _: 1
        })) : ["text", "body", "description", "reason"].includes(e.field) ? ke((u(), m("textarea", {
          key: 2,
          name: e.field,
          minlength: i.value.minLength,
          maxlength: i.value.maxLength,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": y[6] || (y[6] = (x) => a.value = x),
          required: e.required
        }, null, 8, Ih)), [
          [We, a.value]
        ]) : ke((u(), m("input", {
          key: 3,
          name: e.field,
          type: ["integer", "number"].includes(i.value.type) ? "number" : ["date", "email", "password", "url"].includes(i.value.format) ? i.value.format : "text",
          step: i.value.type === "integer" ? 1 : "any",
          min: i.value.minimum,
          max: i.value.maximum,
          required: e.required,
          maxlength: i.value.maxLength,
          minlength: i.value.minLength,
          inputmode: i.value.type === "integer" ? "numeric" : i.value.type === "number" ? "decimal" : void 0,
          autocomplete: i.value.format === "password" ? "new-password" : void 0,
          dir: /(email|phone|mobile|barcode|url|sku|Id$)/i.test(e.field) ? "ltr" : "auto",
          "onUpdate:modelValue": y[7] || (y[7] = (x) => a.value = x)
        }, null, 8, Ph)), [
          [Po, a.value]
        ])
      ]));
    };
  }
}, Th = {
  key: 0,
  role: "alert"
}, Ah = {
  key: 1,
  class: "team"
}, Uh = { class: "op-actions" }, Eh = ["disabled"], Oh = { class: "op-fields" }, Rh = ["disabled"], Mh = ["required"], Nh = ["value"], jh = ["disabled"], Dh = { key: 2 }, Lh = { key: 3 }, qh = ["onClick"], Fh = ["disabled", "onClick"], Bh = { key: 4 }, zh = { class: "op-actions" }, Wh = ["onClick"], Hh = { key: 5 }, Kh = { class: "op-actions" }, as = "/admin/api/team", Jh = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = P(), l = P(), n = P(), a = P(""), i = P(""), s = P(!1);
    async function o(h) {
      if (!s.value) {
        s.value = !0, i.value = "";
        try {
          h && await Ke(as, "post", h), l.value = n.value = null, a.value = "", t.value = await Ke(as);
        } catch (y) {
          i.value = y.status === 409 ? e.t(
            "نام یا ایمیل تکراری است یا نقش هنوز عضو دارد.",
            "Duplicate name, email or assigned role."
          ) : e.t("اطلاعات و مجوزها را بررسی کنید.", "Check input and permissions.");
        } finally {
          s.value = !1;
        }
      }
    }
    function d(h) {
      n.value = { ...h }, a.value = "", l.value = null;
    }
    async function r(h) {
      await Xt(e.t("این نقش حذف شود؟", "Delete role?")) && o({ role: h, remove: !0 });
    }
    const c = {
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
    return Vt(() => o()), (h, y) => {
      var p;
      return u(), m(q, null, [
        i.value ? (u(), m("p", Th, f(i.value), 1)) : T("", !0),
        t.value ? (u(), m("div", Ah, [
          v("p", null, f(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          v("div", Uh, [
            v("button", {
              onClick: y[0] || (y[0] = (g) => {
                l.value = { name: "", scopes: [] }, n.value = null, a.value = "";
              })
            }, [
              j(Fe, {
                name: "plus",
                size: 16
              }),
              W(f(e.t("نقش جدید", "New role")), 1)
            ]),
            v("button", {
              disabled: !t.value.roles.length,
              onClick: y[1] || (y[1] = (g) => d({ email: "", roleId: "", active: !0 }))
            }, [
              j(Fe, {
                name: "plus",
                size: 16
              }),
              W(f(e.t("همکار جدید", "Add staff")), 1)
            ], 8, Eh)
          ]),
          l.value ? (u(), m("form", {
            key: 0,
            onSubmit: y[5] || (y[5] = Le((g) => o({ role: l.value }), ["prevent"]))
          }, [
            v("label", null, [
              W(f(e.t("نام نقش", "Role name")), 1),
              ke(v("input", {
                required: "",
                "onUpdate:modelValue": y[2] || (y[2] = (g) => l.value.name = g),
                name: "roleName",
                maxlength: "60"
              }, null, 512), [
                [
                  We,
                  l.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("div", Oh, [
              (u(!0), m(q, null, ie(t.value.available, (g) => (u(), ce(fl, {
                class: "check",
                key: g,
                modelValue: l.value.scopes,
                "onUpdate:modelValue": y[3] || (y[3] = ($) => l.value.scopes = $),
                value: g
              }, {
                default: se(() => [
                  W(f(e.t(
                    (g.endsWith(".read") ? "خواندن " : "نوشتن ") + (c[g.split(".")[0]] || g),
                    g
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (u(!0), m(q, null, ie(l.value.scopes.filter((g) => !t.value.available.includes(g)), (g) => (u(), m("small", null, f(g) + " · " + f(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            v("button", {
              disabled: s.value || !l.value.scopes.length
            }, [
              j(Fe, {
                name: "badge-check",
                size: 16
              }),
              W(f(e.t("ذخیره نقش", "Save role")), 1)
            ], 8, Rh),
            v("button", {
              type: "button",
              class: "link",
              onClick: y[4] || (y[4] = (g) => l.value = null)
            }, f(e.t("لغو", "Cancel")), 1)
          ], 32)) : T("", !0),
          n.value ? (u(), m("form", {
            key: 1,
            onSubmit: y[11] || (y[11] = Le((g) => o({ member: n.value, password: a.value }), ["prevent"]))
          }, [
            v("label", null, [
              W(f(e.t("ایمیل همکار", "Staff email")), 1),
              ke(v("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": y[6] || (y[6] = (g) => n.value.email = g)
              }, null, 512), [
                [
                  We,
                  n.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("label", null, [
              W(f(e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)")), 1),
              ke(v("input", {
                type: "password",
                name: "staffPassword",
                minlength: "12",
                maxlength: "256",
                autocomplete: "new-password",
                required: !n.value.id,
                "onUpdate:modelValue": y[7] || (y[7] = (g) => a.value = g)
              }, null, 8, Mh), [
                [We, a.value]
              ])
            ]),
            v("label", null, [
              W(f(e.t("نقش", "Role")), 1),
              j(Ze, null, {
                default: se(() => [
                  ke(v("select", {
                    name: "roleId",
                    "onUpdate:modelValue": y[8] || (y[8] = (g) => n.value.roleId = g),
                    required: ""
                  }, [
                    y[12] || (y[12] = v("option", { value: "" }, "—", -1)),
                    (u(!0), m(q, null, ie(t.value.roles, (g) => (u(), m("option", {
                      value: g.id
                    }, f(g.name), 9, Nh))), 256))
                  ], 512), [
                    [it, n.value.roleId]
                  ])
                ]),
                _: 1
              })
            ]),
            j(fl, {
              kind: "switch",
              modelValue: n.value.active,
              "onUpdate:modelValue": y[9] || (y[9] = (g) => n.value.active = g)
            }, {
              default: se(() => [
                W(f(e.t("دسترسی فعال", "Enabled")), 1)
              ]),
              _: 1
            }, 8, ["modelValue"]),
            v("button", { disabled: s.value }, [
              j(Fe, {
                name: "badge-check",
                size: 16
              }),
              W(f(e.t("ذخیره همکار", "Save staff")), 1)
            ], 8, jh),
            v("button", {
              type: "button",
              class: "link",
              onClick: y[10] || (y[10] = (g) => {
                n.value = null, a.value = "";
              })
            }, f(e.t("لغو", "Cancel")), 1)
          ], 32)) : T("", !0),
          !t.value.roles.length && !l.value ? (u(), m("p", Dh, f(e.t("برای افزودن همکار، ابتدا یک نقش بسازید و دسترسی‌های آن را مشخص کنید.", "Create a role before adding staff.")), 1)) : T("", !0),
          t.value.roles.length ? (u(), m("h3", Lh, f(e.t("نقش‌ها", "Roles")), 1)) : T("", !0),
          (u(!0), m(q, null, ie(t.value.roles, (g) => (u(), m("div", {
            key: g.id,
            class: "op-actions"
          }, [
            v("strong", null, f(g.name), 1),
            v("button", {
              class: "link",
              onClick: ($) => {
                l.value = { ...g, scopes: [...g.scopes] }, n.value = null, a.value = "";
              }
            }, [
              j(Fe, {
                name: "pencil",
                size: 16
              }),
              W(f(e.t("ویرایش نقش", "Edit role")), 1)
            ], 8, qh),
            v("button", {
              class: "link",
              disabled: s.value || t.value.members.some(($) => $.roleId === g.id),
              onClick: ($) => r(g)
            }, [
              j(Fe, {
                name: "trash",
                size: 16
              }),
              W(f(e.t("حذف نقش", "Remove role")), 1)
            ], 8, Fh)
          ]))), 128)),
          t.value.members.length ? (u(), m("h3", Bh, f(e.t("همکاران", "Staff")), 1)) : T("", !0),
          (u(!0), m(q, null, ie(t.value.members, (g) => {
            var $;
            return u(), m("div", zh, [
              v("bdi", null, f(g.email), 1),
              W(f(($ = t.value.roles.find((x) => x.id === g.roleId)) == null ? void 0 : $.name) + " · " + f(g.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              v("button", {
                class: "link",
                onClick: (x) => d(g)
              }, [
                j(Fe, {
                  name: "pencil",
                  size: 16
                }),
                W(f(e.t("ویرایش همکار", "Edit staff")), 1)
              ], 8, Wh)
            ]);
          }), 256)),
          (p = t.value.events) != null && p.length ? (u(), m("details", Hh, [
            v("summary", null, f(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (u(!0), m(q, null, ie(t.value.events, (g) => {
              var $;
              return u(), m("div", Kh, [
                v("time", null, f(new Date(g.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                v("bdi", null, f(g.actor === "owner" ? e.t("مالک", "Owner") : (($ = t.value.members.find((x) => x.id === g.actor)) == null ? void 0 : $.email) || g.actor), 1),
                v("bdi", null, f(g.operation), 1),
                v("strong", null, f(g.status), 1)
              ]);
            }), 256))
          ])) : T("", !0)
        ])) : T("", !0)
      ], 64);
    };
  }
}, Gh = ["id"], Xh = { key: 0 }, Yh = {
  key: 1,
  class: "session-bar"
}, Qh = { class: "list-tools" }, Zh = {
  key: 0,
  class: "resource-bar"
}, _h = ["disabled", "aria-label"], ey = { value: "" }, ty = { value: "wallet" }, ly = { value: "checkout" }, ay = {
  key: 1,
  class: "resource-bar"
}, ny = ["value", "disabled", "aria-label"], iy = ["value"], sy = { class: "op-actions" }, oy = ["aria-expanded"], uy = ["disabled"], ry = { class: "op-actions" }, dy = ["data-method"], cy = { class: "action-heading" }, fy = { key: 0 }, vy = ["value", "disabled"], my = ["value"], hy = ["disabled"], yy = {
  key: 0,
  class: "wide"
}, py = {
  key: 1,
  class: "wide",
  role: "status"
}, gy = { key: 0 }, by = { key: 0 }, ky = { key: 0 }, wy = {
  key: 4,
  class: "dt server-footer"
}, Cy = { class: "dt-foot" }, $y = {
  key: 0,
  class: "page-size"
}, Sy = ["disabled"], xy = ["value"], Vy = { "aria-live": "polite" }, Iy = {
  key: 3,
  class: "op-actions"
}, Py = ["onClick"], Ty = {
  key: 4,
  role: "status"
}, Ay = ["href"], Uy = {
  key: 10,
  role: "note"
}, Ey = {
  key: 11,
  class: "op-actions"
}, Oy = ["data-action", "disabled", "onClick"], wn = "/v1/api/Receipt/BasedOnInvoice", Ry = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    var ut;
    const t = e, l = t.t, n = Al(), a = Al([]), i = P(""), s = P({}), o = P({}), d = Al(), r = Al(), c = P(!1), h = P(""), y = P(""), p = P(!1), g = P(), $ = P(), x = P(), k = document.querySelector("#app").dataset.grants.split(" "), A = k.includes("owner"), O = A || k.includes(t.module + ".write"), C = le(() => a.value.find((U) => U.key === i.value)), D = new Set((ut = document.querySelector("#app").dataset.pages) == null ? void 0 : ut.split(/\s+/)), R = le(() => {
      var U;
      return ((U = C.value) == null ? void 0 : U.path) === "/v1/api/Order/WalletTopUps";
    }), L = le(() => {
      var U;
      return ((U = C.value) == null ? void 0 : U.key) === "post /v1/api/Invoice" && D.has("customers") && D.has("inventory");
    }), N = P(!1), _ = P(!1), J = le(() => a.value.find((U) => U.path === t.home && U.method === "get") || a.value.find((U) => U.method === "get")), he = le(() => a.value.filter((U) => U.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|WalletTopUps|Invoice|Receipt|issue|Send)$/.test(U.path))), pe = le(() => a.value.filter((U) => U.method === "get" && (t.module === "referral" ? U.path.endsWith("/search") : U.path.endsWith("/Paged") && (t.module === "catalog" ? ["Item", "Unit", "Price", "Currency", "SaleType", "Stock"] : t.module === "customer" ? ["Customer", "CustomerCategory", "RealCustomer", "LegalCustomer", "Phone", "Address"] : []).includes(U.resource)))), ge = le(() => pe.value.includes(C.value)), re = P(), H = le(() => {
      var U;
      return ((U = C.value) == null ? void 0 : U.path) === "/v1/api/Receipt" && C.value.method === "post";
    }), ee = le(() => {
      var U, F;
      return ((U = C.value) == null ? void 0 : U.path) === wn && ((F = re.value) == null ? void 0 : F.id);
    }), K = le(() => {
      var U, F;
      return Number(((U = o.value) == null ? void 0 : U.discount) || 0) + (((F = o.value) == null ? void 0 : F.drafts) || []).reduce((ve, Re) => ve + Number(Re.amount || 0), 0);
    }), S = le(() => {
      var U;
      return (ee.value || H.value) && (!((U = o.value.drafts) != null && U.length) || o.value.drafts.some((F) => {
        var ve, Re;
        return !((ve = F.number) != null && ve.trim()) || !((Re = F.bankAccountId) != null && Re.trim()) || !F.date || !(F.amount > 0);
      }) || !o.value.date || ee.value && K.value !== Number(re.value.netPrice) || H.value && !o.value.customerId && !o.value.phoneNumber);
    }), I = {
      "/v1/api/Coupons": { put: "/v1/api/Coupons/{code}" },
      "/referrer-types/search": { put: "/referrer-types/update", post: "/referrer-types/create" }
    };
    function b(U) {
      var Re, $e;
      const F = (Re = C.value) == null ? void 0 : Re.path;
      if (!F || C.value.method !== "get") return;
      const ve = (($e = I[F]) == null ? void 0 : $e[U]) || (ge.value && F.endsWith("/Paged") ? F.replace("/Paged", U === "put" ? "/{id}" : "") : null);
      return a.value.find((rt) => rt.method === U && rt.path === ve);
    }
    const w = le(() => b("put")), X = le(() => b("post"));
    function je(U) {
      const F = pe.value.find((ve) => ve.key === U);
      !F || c.value || (N.value = !1, Ee.value = void 0, Ue(F), Z());
    }
    function Me(U, F) {
      Je();
      const ve = Object.values(U.schema.properties || {});
      _.value = U.method !== "get" && !U.binary && U.schema.type !== "array" && ve.length + U.params.length <= 5 && !ve.some((Re) => Re.$ref || ["object", "array"].includes(Re.type)), Ue(U, F);
    }
    const Ee = P();
    function Je() {
      var U;
      B.value && ((U = C.value) == null ? void 0 : U.method) === "get" && (Ee.value = { key: i.value, params: { ...s.value } });
    }
    async function Se() {
      const U = Te.value;
      try {
        const F = await Ke("/v1/api/Customer/" + encodeURIComponent(U.id));
        if (Te.value !== U) return;
        r.value ? r.value = F : d.value = F;
      } catch {
        h.value = l("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function at() {
      if (c.value) return;
      _.value = N.value = !1;
      const U = Ee.value;
      Ee.value = void 0, U ? (Ue(a.value.find((F) => F.key === U.key)), s.value = U.params, Z()) : J.value && (Ue(J.value), Z());
    }
    const be = le(() => {
      var $e, rt;
      const U = Te.value;
      if (!U) return [];
      const F = U.orderId || (t.module === "order" ? U.id : null), ve = U.invoiceId || (t.module === "invoice" ? U.id : null), Re = U.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          F,
          l("سفارش مرتبط", "Linked order")
        ],
        [
          "customers",
          "/v1/api/Customer/{id}",
          "id",
          Re,
          l("پرونده مشتری", "Customer record")
        ],
        [
          "invoices",
          "/v1/api/Invoice/{id}",
          "id",
          ve,
          l("فاکتور مرتبط", "Linked invoice")
        ],
        [
          "invoices",
          "/v1/api/Invoice/Paged",
          "orderId",
          F,
          l("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((rt = ($e = C.value) == null ? void 0 : $e.resource) != null && rt.endsWith("Customer")) ? U.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([dt, , , Be]) => Be && dt !== t.anchor && document.getElementById(dt));
    });
    let Y;
    function de([U, F, ve, Re]) {
      const $e = document.getElementById(U);
      $e && (location.hash && (location.hash = U), $e.dispatchEvent(
        new CustomEvent("record", { detail: { path: F, key: ve, value: Re } })
      ), $e.scrollIntoView({ block: "start" }));
    }
    function V() {
      if (!Y || c.value) return;
      const { path: U, key: F, value: ve } = Y;
      Y = null;
      const Re = a.value.find(($e) => $e.method === "get" && $e.path === U);
      Re && (Ue(Re), s.value[F] = ve, Z());
    }
    function E(U) {
      c.value || (Y = U.detail, x.value.open ? V() : x.value.open = !0);
    }
    Vt(() => x.value.addEventListener("record", E)), Ft(() => {
      Y = null;
    });
    const B = le(() => {
      const U = d.value;
      return Array.isArray(U) ? U : Array.isArray(U == null ? void 0 : U.items) && !U.id && !U.ticket ? U.items : Array.isArray(U == null ? void 0 : U.keys) ? U.keys : null;
    }), ae = P({}), Q = le(
      () => {
        var U;
        return ((U = B.value) == null ? void 0 : U.map((F, ve) => ({
          ...F,
          ...Object.fromEntries(["item", "currency", "saleType", "unit", "category", "city", "province", "country", "primaryUnit", "secondaryUnit"].filter((Re) => {
            var $e, rt;
            return (($e = F[Re]) == null ? void 0 : $e.title) || ((rt = F[Re]) == null ? void 0 : rt.name);
          }).map((Re) => [Re, F[Re].title || F[Re].name])),
          ...t.module === "referral" && F.typeId ? { referralType: ae.value[F.typeId] || "—" } : {},
          _idx: ve
        }))) || [];
      }
    ), te = le(() => {
      const U = Array.from(new Set(Q.value.flatMap((ve) => Object.keys(ve)))).filter(
        (ve) => ve !== "_idx" && !(["referral", "customer", "discount", "invoice", "order", "payment", "catalog", "licensing"].includes(t.module) && (/Id$/.test(ve) || ve === "id")) && !(t.module === "payment" && ["callbackUrl", "returnUrl"].includes(ve)) && Q.value.some((Re) => Re[ve] != null && typeof Re[ve] != "object")
      ), F = [
        "serialNumber",
        "customerName",
        "displayName",
        "referralType",
        "item",
        "unit",
        "saleType",
        "currency",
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
      return [...new Set(F.concat(U))].filter((ve) => U.includes(ve)).map((ve) => {
        var Re;
        return {
          key: ve,
          label: Ut(ve, l),
          width: 150,
          type: typeof ((Re = Q.value.find(($e) => $e[ve] != null)) == null ? void 0 : Re[ve]) == "number" ? "number" : "text",
          format: ($e) => $e == null || $e === "" ? "—" : t.module === "licensing" && ve === "status" ? l({ Active: "فعال", Suspended: "معلق", Revoked: "باطل‌شده", Expired: "منقضی" }[$e] || $e, $e) : t.module === "payment" && ve === "provider" ? { 1: l("سپ", "SEP"), 2: l("ایران تراکنش", "Iran Tarakonesh") }[$e] || $e : t.module === "payment" && ve === "status" ? [null, l("ایجادشده", "Created"), l("در انتظار", "Pending"), l("موفق", "Succeeded"), l("ناموفق", "Failed"), l("لغوشده", "Cancelled"), l("منقضی", "Expired")][$e] || $e : ve === "customerType" && [1, 2].includes(Number($e)) ? Number($e) === 1 ? l("حقیقی", "Individual") : l("حقوقی", "Company") : typeof $e == "boolean" ? $e ? l("بله", "Yes") : l("خیر", "No") : /At(Utc)?$/.test(ve) && typeof $e == "string" && Number.isFinite(Date.parse($e)) ? new Date($e).toLocaleString(l("fa-IR", "en"), { dateStyle: "short", timeStyle: "short" }) : t.module === "referral" && ve === "status" && ["settled", "accrued", "cancelled"].includes($e) ? l({ settled: "تسویه‌شده", accrued: "در انتظار تسویه", cancelled: "لغوشده" }[$e], $e) : t.module === "referral" && ve === "status" && [1, 2].includes($e) ? $e === 1 ? l("فعال", "Active") : l("معلق", "Suspended") : $e
        };
      });
    }), fe = le(() => {
      var U, F, ve;
      return ((ve = (F = (U = n.value) == null ? void 0 : U.servers) == null ? void 0 : F[0]) == null ? void 0 : ve.url) || "";
    }), ue = le(
      () => a.value.filter(
        (U) => {
          var F, ve, Re, $e, rt, dt, Be, qe, ot, Nt;
          return U.path === wn && ((F = C.value) == null ? void 0 : F.resource) === "Invoice" && C.value.method === "get" && ((ve = Te.value) == null ? void 0 : ve.id) && !Te.value.isPaid && Te.value.netPrice > 0 || U.resource === ((Re = C.value) == null ? void 0 : Re.resource) && U !== C.value && (U.path.includes("{") || U.params.some((Ce) => Ce.name === "id") || (($e = U.schema.properties) == null ? void 0 : $e.id) || ((rt = U.schema.properties) == null ? void 0 : rt.paymentId)) && !(t.module === "order" && U.path.endsWith((dt = Te.value) != null && dt.closed ? "/Close" : "/Unclose")) && !(t.module === "licensing" && ((Be = Te.value) == null ? void 0 : Be.status) === "Revoked" && U.method !== "get") && !(t.module === "licensing" && (U.path.endsWith("/resume") && ((qe = Te.value) == null ? void 0 : qe.status) !== "Suspended" || U.path.endsWith("/suspend") && ((ot = Te.value) == null ? void 0 : ot.status) !== "Active")) && !(U.path.startsWith("/attributions/") && ((Nt = Te.value) == null ? void 0 : Nt.status) !== "accrued") && !U.path.endsWith("/upload") && !U.path.endsWith("/download");
        }
      )
    ), oe = P(!1), ne = P({}), Ve = le(() => {
      var U;
      return ((U = C.value) == null ? void 0 : U.method) === "get" ? C.value.params.filter((F) => F.in === "query" && !["pageSize", "pageNumber", "purpose"].includes(F.name)) : [];
    }), ye = le(() => Ve.value.filter((U) => s.value[U.name] != null && s.value[U.name] !== ""));
    function xe(U = !1) {
      const F = { ...s.value };
      for (const { name: ve } of Ve.value) F[ve] = U ? void 0 : ne.value[ve];
      Oe.value && (F.pageNumber = 1), s.value = F, oe.value = !1, Z();
    }
    const we = le(() => Number(s.value.pageNumber) || 1), Oe = le(
      () => {
        var U;
        return (U = C.value) == null ? void 0 : U.params.some((F) => F.name === "pageNumber");
      }
    ), ze = le(
      () => {
        var U, F, ve;
        return ((U = d.value) == null ? void 0 : U.hasNext) ?? (((F = d.value) == null ? void 0 : F.totalCount) != null ? we.value * (d.value.pageSize || s.value.pageSize || 20) < d.value.totalCount : ((ve = B.value) == null ? void 0 : ve.length) >= (s.value.pageSize || 20));
      }
    );
    function Ue(U, F) {
      var ve, Re, $e, rt, dt;
      if (U) {
        re.value = F, i.value = U.key, s.value = t.module === "payment" && U === J.value ? { purpose: "" } : {}, o.value = U.schema.type === "array" ? [] : {}, d.value = r.value = $.value = g.value = void 0, h.value = y.value = "";
        for (const Be of U.params) {
          const qe = (F == null ? void 0 : F[Be.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local", includeInactive: t.module === "catalog" ? !0 : void 0 }[Be.name];
          qe != null && (s.value[Be.name] = qe);
        }
        if (H.value) {
          const Be = /* @__PURE__ */ new Date(), qe = new Date(Be.getTime() - Be.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
          o.value = { date: qe, idempotencyKey: crypto.randomUUID(), drafts: [{ date: qe }] };
        }
        if ((ve = U.schema.properties) != null && ve.tenantId && (o.value.tenantId = "local"), F) {
          if (U.method === "put" && !U.path.endsWith("/Status") || U.path === "/licenses/amend")
            for (const Be in U.schema.properties)
              F[Be] != null && (o.value[Be] = JSON.parse(JSON.stringify(F[Be])));
          if (U.method === "put") for (const Be of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit", "currency", "saleType", "item", "unit", "customer"])
            (Re = U.schema.properties) != null && Re[Be + "Id"] && (($e = F[Be]) != null && $e.id) && (o.value[Be + "Id"] = F[Be].id);
          if ((rt = U.schema.properties) != null && rt.id && (o.value.id = F.id), U.path === wn) {
            const Be = /* @__PURE__ */ new Date(), qe = new Date(Be.getTime() - Be.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
            o.value = { invoiceId: F.id, date: qe, discount: 0, drafts: [{ date: qe, amount: F.netPrice }] };
          }
          (dt = U.schema.properties) != null && dt.paymentId && (o.value.paymentId = F.id), U.path === "/tickets/reply" && ($.value = F.id), U.method === "get" && U.params.every((Be) => !Be.required || s.value[Be.name]) && Z(), x.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function ft(U) {
      if (p.value = U.target.open, !p.value) {
        Ee.value = void 0, _.value = N.value = !1, r.value = d.value = void 0, g.value = null, s.value = {}, o.value = {};
        return;
      }
      if (c.value) return;
      if (!n.value)
        try {
          n.value = await Ke("/admin/docs/" + t.module + "/openapi.json"), a.value = Td(n.value, t.module, l, O, A, t.anchor);
        } catch {
          h.value = l(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (Y) {
        V();
        return;
      }
      const F = a.value.find((ve) => ve.path === t.home && ve.method === "get") || a.value.find((ve) => ve.method === "get");
      Ue(F), F && await Z();
    }
    function Qe(U) {
      let F = U.path;
      const ve = new URLSearchParams();
      for (const Re of U.params) {
        const $e = s.value[Re.name];
        if (Re.in === "path") {
          if (!$e || [".", ".."].includes($e) || /[/?#\\]/.test($e))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          F = F.replace("{" + Re.name + "}", encodeURIComponent($e));
        } else $e != null && $e !== "" && ve.set(Re.name, $e);
      }
      return U.path === "/tickets/search" && ve.set("preview", "1"), fe.value + F + (ve.size ? "?" + ve : "");
    }
    async function Z() {
      var F, ve, Re, $e, rt;
      if (c.value) return;
      const U = C.value;
      if (!S.value) {
        if (U.binary && !g.value) {
          h.value = l("فایل را انتخاب کنید.", "Choose a file.");
          return;
        }
        if (!(U.method !== "get" && !await Xt(
          [
            U.title,
            R.value ? o.value.phoneNumber : ((F = re.value) == null ? void 0 : F.serialNumber) || ((ve = re.value) == null ? void 0 : ve.number) || ((Re = re.value) == null ? void 0 : Re.code) || s.value.id || o.value.id || o.value.paymentId || o.value.code,
            U.path === "/licenses/renew" && !o.value.expiresAtUtc ? l("با تاریخ خالی مجوز بدون انقضا خواهد بود.", "An empty date removes expiry.") : "",
            U.path.startsWith("/attributions/") && re.value ? l("کمیسیون", "Commission") + " " + Number(re.value.commission).toLocaleString(l("fa", "en")) + " " + (o.value.settlementRef || "") : "",
            H.value ? K.value.toLocaleString(l("fa", "en")) : "",
            ee.value ? l("با ثبت رسید، فاکتور تسویه می‌شود.", "This receipt settles the invoice.") : "",
            o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
            l("تغییر ثبت شود؟", "Apply this change?")
          ].filter(Boolean).join(" · "),
          U.method === "delete"
        ))) {
          c.value = !0, h.value = y.value = "", d.value = r.value = void 0;
          try {
            let dt = qa(o.value);
            U.binary && (dt = g.value), U.path === "/tickets/reply" && (($e = g.value) != null && $e.length) && (dt.attachments = await dv(fe.value, dt.id, g.value));
            const Be = await Ke(
              Qe(U),
              U.method,
              U.method === "get" ? void 0 : dt
            );
            if (!p.value) return;
            if (d.value = Be, t.module === "referral" && U.path === "/referrers/search" && Ke(fe.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((qe) => {
              ae.value = Object.fromEntries(((qe == null ? void 0 : qe.items) || []).map((ot) => [ot.id, ot.name]));
            }).catch(() => {
            }), U.method !== "get")
              if (_.value = !1, y.value = l("عملیات انجام شد.", "Saved."), Ee.value && a.value.some((qe) => qe.key === Ee.value.key && (pe.value.includes(qe) || I[qe.path]) && qe.resource === U.resource) && ["put", "post"].includes(U.method)) {
                const qe = Ee.value;
                Ee.value = void 0, N.value = !1, Ue(a.value.find((ot) => ot.key === qe.key)), s.value = qe.params, d.value = await Ke(Qe(C.value)), y.value = l("تغییر ثبت شد.", "Saved.");
              } else if (H.value) {
                Ue(J.value);
                try {
                  d.value = await Ke(Qe(J.value)), y.value = l("رسید مستقل ثبت شد.", "Standalone receipt saved.");
                } catch {
                  h.value = l("رسید ثبت شد. فهرست را دوباره باز کنید.", "Receipt saved. Reopen the list.");
                }
              } else if (ee.value) {
                const qe = re.value.id, ot = a.value.find((Nt) => Nt.method === "get" && Nt.path === "/v1/api/Invoice/{id}");
                if (ot) {
                  Ue(ot), s.value.id = qe;
                  try {
                    d.value = await Ke(Qe(ot)), y.value = l("رسید ثبت شد.", "Receipt recorded.");
                  } catch {
                    h.value = l("رسید ثبت شد. فاکتور را دوباره باز کنید.", "Receipt saved. Reopen the invoice.");
                  }
                }
              } else if ((rt = re.value) != null && rt.id && (t.module === "order" && U.path.startsWith("/v1/api/Order/{id}") && U.method !== "delete" || t.module === "licensing" && U.path.startsWith("/licenses/"))) {
                const qe = re.value.id, ot = a.value.find((Nt) => Nt.method === "get" && Nt.path === (t.module === "order" ? "/v1/api/Order/{id}" : "/licenses/find"));
                if (ot) {
                  Ue(ot), s.value.id = qe;
                  try {
                    d.value = await Ke(Qe(ot)), y.value = l("تغییر ثبت شد.", "Saved.");
                  } catch {
                    h.value = l("تغییر ثبت شد. فهرست را دوباره باز کنید.", "Saved. Reopen the list.");
                  }
                }
              } else if ((["/v1/api/Invoice", "/v1/api/Invoice/BasedOnQuotation", "/v1/api/Invoice/BasedOnOrder"].includes(U.path) || R.value) && (Be != null && Be.id)) {
                const qe = a.value.find((ot) => ot.method === "get" && ot.path === (R.value ? "/v1/api/Order/{id}" : "/v1/api/Invoice/{id}"));
                if (qe) {
                  Ue(qe), s.value.id = Be.id;
                  try {
                    d.value = await Ke(Qe(qe));
                  } catch {
                    h.value = l("سند ثبت شد. نمایش سند ممکن نشد. فهرست را باز کنید.", "Document saved. Open the list to retry viewing it.");
                  }
                }
              } else U.path === "/tickets/reply" ? (Ue(a.value.find((qe) => qe.path === "/tickets/find")), s.value.id = dt.id, d.value = await Ke(Qe(C.value))) : Be || (Ue(
                a.value.find((qe) => qe.path === t.home && qe.method === "get") || a.value.find((qe) => qe.method === "get")
              ), d.value = await Ke(Qe(C.value)), y.value = l("تغییر ثبت شد.", "Saved."));
          } catch (dt) {
            h.value = {
              401: l("دوباره وارد شوید.", "Please sign in again."),
              403: l("اجازه این عملیات را ندارید.", "Access denied."),
              404: l("موردی پیدا نشد.", "Not found."),
              409: l("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
            }[dt.status] || dt.message || l("درخواست انجام نشد.", "Request failed.");
          } finally {
            c.value = !1;
          }
        }
      }
    }
    function G(U) {
      s.value.pageNumber = we.value + U, Z();
    }
    function M(U) {
      Je(), r.value = B.value[U._idx];
      const F = ue.value.find(
        (ve) => ve.method === "get" && (ve.path.endsWith("/{id}") || ve.path.endsWith("/find"))
      );
      F && r.value.id && Ue(F, r.value);
    }
    const Pe = le(() => C.value && (C.value !== J.value && !ge.value || !!r.value)), Te = le(
      () => {
        var U, F, ve;
        return r.value || ((U = d.value) == null ? void 0 : U.ticket) || ((F = d.value) != null && F.id || (ve = d.value) != null && ve.code ? d.value : null);
      }
    );
    return (U, F) => {
      var ve, Re, $e, rt, dt, Be, qe, ot, Nt;
      return u(), m("details", {
        ref_key: "root",
        ref: x,
        class: "op",
        id: e.anchor,
        onToggle: Le(ft, ["self"])
      }, [
        v("summary", null, [
          W(f(e.title) + " ", 1),
          z(O) ? T("", !0) : (u(), m("small", Xh, f(z(l)("فقط خواندن", "Read only")), 1)),
          Pe.value ? (u(), ce(lt, {
            key: 1,
            class: "return-list",
            "icon-label": z(l)("بازگشت به فهرست", "Back to list"),
            disabled: c.value,
            onClick: Le(at, ["stop", "prevent"])
          }, {
            default: se(() => [
              j(Fe, { name: "chevron-left" })
            ]),
            _: 1
          }, 8, ["icon-label", "disabled"])) : T("", !0)
        ]),
        p.value ? (u(), m(q, { key: 0 }, [
          e.module === "identity" ? (u(), ce(Jh, {
            key: 0,
            t: z(l)
          }, null, 8, ["t"])) : T("", !0),
          j(Fl, {
            message: h.value,
            tone: "danger",
            onDismiss: F[0] || (F[0] = (Ce) => h.value = "")
          }, null, 8, ["message"]),
          j(Fl, {
            message: y.value,
            tone: "success",
            duration: 5e3,
            onDismiss: F[1] || (F[1] = (Ce) => y.value = "")
          }, null, 8, ["message"]),
          e.module === "identity" && C.value === J.value && !N.value ? (u(), m("div", Yh, [
            v("span", null, f(z(l)("نشست‌های فعال مالک", "Active owner sessions")) + " · " + f(((ve = d.value) == null ? void 0 : ve.activeSessions) ?? "–"), 1),
            z(O) && ((Re = d.value) == null ? void 0 : Re.activeSessions) > 1 ? (u(), m("button", {
              key: 0,
              onClick: F[2] || (F[2] = (Ce) => Me(a.value.find((De) => De.path === "/admin/api/sessions/others")))
            }, [
              j(Fe, { name: "log-out" }),
              W(f(z(l)("خروج سایر نشست‌ها", "End other sessions")), 1)
            ])) : T("", !0)
          ])) : T("", !0),
          C.value ? (u(), m(q, { key: 2 }, [
            v("div", Qh, [
              e.module === "payment" && C.value === J.value && !r.value ? (u(), m("div", Zh, [
                j(Ze, null, {
                  default: se(() => [
                    ke(v("select", {
                      "onUpdate:modelValue": F[3] || (F[3] = (Ce) => s.value.purpose = Ce),
                      disabled: c.value,
                      "aria-label": z(l)("نوع پرداخت", "Payment purpose"),
                      onChange: F[4] || (F[4] = (Ce) => G(1 - we.value))
                    }, [
                      v("option", ey, f(z(l)("همهٔ پرداخت‌ها", "All payments")), 1),
                      v("option", ty, f(z(l)("شارژ کیف پول", "Wallet top-ups")), 1),
                      v("option", ly, f(z(l)("خرید", "Checkout")), 1)
                    ], 40, _h), [
                      [it, s.value.purpose]
                    ])
                  ]),
                  _: 1
                })
              ])) : T("", !0),
              ge.value && !r.value ? (u(), m("div", ay, [
                j(Ze, null, {
                  default: se(() => [
                    v("select", {
                      class: "resource-list",
                      value: i.value,
                      disabled: c.value,
                      "aria-label": z(l)("نوع فهرست", "List type"),
                      onChange: F[5] || (F[5] = (Ce) => je(Ce.target.value))
                    }, [
                      (u(!0), m(q, null, ie(pe.value, (Ce) => (u(), m("option", {
                        key: Ce.key,
                        value: Ce.key
                      }, f(Ce.title), 9, iy))), 128))
                    ], 40, ny)
                  ]),
                  _: 1
                }),
                X.value && !he.value.includes(X.value) ? (u(), ce(lt, {
                  key: 0,
                  class: "add-action",
                  disabled: c.value,
                  onClick: F[6] || (F[6] = (Ce) => Me(X.value))
                }, {
                  default: se(() => [
                    j(Fe, { name: "plus" }),
                    W(f(X.value.title), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"])) : T("", !0)
              ])) : T("", !0),
              v("div", sy, [
                Pe.value ? T("", !0) : (u(), m(q, { key: 0 }, [
                  (u(!0), m(q, null, ie(ge.value && C.value !== J.value ? he.value.filter((Ce) => Ce === X.value) : he.value, (Ce) => (u(), ce(lt, {
                    class: "add-action",
                    key: Ce.key,
                    disabled: c.value,
                    onClick: (De) => Me(Ce)
                  }, {
                    default: se(() => [
                      j(Fe, {
                        name: "plus",
                        size: 16
                      }),
                      W(f(Ce.title), 1)
                    ]),
                    _: 2
                  }, 1032, ["disabled", "onClick"]))), 128)),
                  v("button", {
                    type: "button",
                    class: "link advanced",
                    "aria-expanded": N.value,
                    onClick: F[7] || (F[7] = (Ce) => N.value = !N.value)
                  }, f(z(l)("عملیات پیشرفته", "Advanced actions")), 9, oy)
                ], 64))
              ]),
              !Pe.value && !N.value && Ve.value.length ? (u(), m("button", {
                key: 2,
                class: "server-filter",
                disabled: c.value,
                onClick: F[8] || (F[8] = (Ce) => {
                  ne.value = { ...s.value }, oe.value = !0;
                })
              }, [
                j(Fe, { name: "funnel" }),
                W(f(z(l)("فیلتر", "Filter")) + " " + f(ye.value.length || ""), 1)
              ], 8, uy)) : T("", !0)
            ]),
            oe.value ? (u(), ce(qt, {
              key: 0,
              modelValue: oe.value,
              "onUpdate:modelValue": F[11] || (F[11] = (Ce) => oe.value = Ce),
              drawer: "",
              title: z(l)("فیلتر همهٔ صفحات", "Filter all pages")
            }, {
              default: se(() => [
                v("form", {
                  class: "server-query",
                  onSubmit: F[10] || (F[10] = Le((Ce) => xe(), ["prevent"]))
                }, [
                  (u(!0), m(q, null, ie(Ve.value, (Ce) => (u(), ce(ka, {
                    key: Ce.name,
                    schema: Ce.schema,
                    doc: n.value,
                    field: Ce.name,
                    modelValue: ne.value[Ce.name],
                    "onUpdate:modelValue": (De) => ne.value[Ce.name] = De,
                    path: C.value.path,
                    t: z(l)
                  }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]))), 128)),
                  v("div", ry, [
                    j(lt, { type: "submit" }, {
                      default: se(() => [
                        W(f(z(l)("اعمال فیلتر", "Apply")), 1)
                      ]),
                      _: 1
                    }),
                    v("button", {
                      type: "button",
                      class: "link",
                      onClick: F[9] || (F[9] = (Ce) => xe(!0))
                    }, f(z(l)("پاک کردن", "Clear")), 1)
                  ])
                ], 32)
              ]),
              _: 1
            }, 8, ["modelValue", "title"])) : T("", !0),
            (u(), ce(eo(_.value ? qt : "div"), dl(_.value ? { modelValue: !0, title: C.value.title } : {}, {
              "onUpdate:modelValue": F[17] || (F[17] = (Ce) => {
                Ce || at();
              })
            }), {
              default: se(() => {
                var Ce;
                return [
                  _.value && h.value ? (u(), ce(z(Vl), {
                    key: 0,
                    tone: "danger"
                  }, {
                    default: se(() => [
                      W(f(h.value), 1)
                    ]),
                    _: 1
                  })) : T("", !0),
                  ke(v("form", {
                    class: "action-form",
                    "data-method": C.value.method,
                    onSubmit: Le(Z, ["prevent"])
                  }, [
                    v("div", cy, [
                      v("strong", null, [
                        W(f(C.value.title) + " ", 1),
                        re.value ? (u(), m("bdi", fy, f(re.value.serialNumber || re.value.number || re.value.code || re.value.title || re.value.name), 1)) : T("", !0)
                      ]),
                      v("span", null, f(C.value.method === "get" ? z(l)("مشاهده", "Read") : C.value.method === "delete" ? z(l)("حذف", "Delete") : C.value.method === "post" ? z(l)("ثبت یا اجرا", "Submit") : z(l)("ویرایش", "Edit")), 1)
                    ]),
                    ke(v("label", null, [
                      W(f(z(l)("عملیات", "Action")), 1),
                      j(Ze, null, {
                        default: se(() => [
                          v("select", {
                            value: i.value,
                            disabled: c.value,
                            onChange: F[12] || (F[12] = (De) => Ue(a.value.find((gt) => gt.key === De.target.value)))
                          }, [
                            (u(!0), m(q, null, ie(a.value, (De) => (u(), m("option", {
                              key: De.key,
                              value: De.key
                            }, f(De.title), 9, my))), 128))
                          ], 40, vy)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [$l, N.value || !_.value && !B.value && C.value === J.value]
                    ]),
                    (u(), m("fieldset", {
                      key: i.value,
                      disabled: c.value,
                      class: "op-fields"
                    }, [
                      (u(!0), m(q, null, ie(C.value.params.filter((De) => !(re.value && De.in === "path") && (!Oe.value || !["pageNumber", "pageSize"].includes(De.name))), (De) => (u(), ce(ka, {
                        key: De.name,
                        schema: De.schema,
                        doc: n.value,
                        field: De.name,
                        modelValue: s.value[De.name],
                        "onUpdate:modelValue": (gt) => s.value[De.name] = gt,
                        required: De.required,
                        path: C.value.path,
                        t: z(l)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                      H.value ? (u(), m("p", yy, f(z(l)("مشتری یا شمارهٔ همراه او را وارد کنید. جمع واریزها و تخفیف", "Enter a customer or mobile. Payments plus discount")) + " · " + f(K.value.toLocaleString(z(l)("fa", "en"))), 1)) : T("", !0),
                      ee.value ? (u(), m("p", py, [
                        W(f(z(l)("مبلغ فاکتور", "Invoice total")) + " " + f(Number(re.value.netPrice).toLocaleString(z(l)("fa", "en"))) + " · " + f(z(l)("جمع واریزها و تخفیف", "Payments plus discount")) + " " + f(K.value.toLocaleString(z(l)("fa", "en"))) + " ", 1),
                        S.value ? (u(), m("span", gy, f(z(l)("مشخصات واریز را کامل کنید. جمع باید برابر مبلغ فاکتور باشد.", "Complete the deposits and match the invoice total.")), 1)) : T("", !0)
                      ])) : T("", !0),
                      R.value ? (u(), ce(pv, {
                        key: 2,
                        modelValue: o.value,
                        "onUpdate:modelValue": F[13] || (F[13] = (De) => o.value = De),
                        t: z(l)
                      }, null, 8, ["modelValue", "t"])) : T("", !0),
                      L.value ? (u(), ce(Ev, {
                        key: 3,
                        modelValue: o.value,
                        "onUpdate:modelValue": F[14] || (F[14] = (De) => o.value = De),
                        t: z(l)
                      }, null, 8, ["modelValue", "t"])) : T("", !0),
                      (u(!0), m(q, null, ie(L.value || R.value ? {} : ee.value ? Object.fromEntries(Object.entries(C.value.schema.properties).filter(([De]) => ["drafts", "date", "description", "discount"].includes(De))) : C.value.schema.properties, (De, gt) => {
                        var hi;
                        return ke((u(), ce(ka, {
                          key: "b" + gt,
                          schema: De,
                          doc: n.value,
                          field: gt,
                          customer: C.value.schema.properties.customerId ? o.value.customerId || "" : void 0,
                          modelValue: o.value[gt],
                          "onUpdate:modelValue": (Lo) => o.value[gt] = Lo,
                          required: (hi = C.value.schema.required) == null ? void 0 : hi.includes(gt),
                          path: C.value.path,
                          t: z(l)
                        }, null, 8, ["schema", "doc", "field", "customer", "modelValue", "onUpdate:modelValue", "required", "path", "t"])), [
                          [$l, !(H.value && ["idempotencyKey", "invoiceId"].includes(gt)) && !(re.value && gt === "id" && ["licensing", "referral"].includes(e.module)) && !(Ee.value && C.value.method === "put" && (e.module === "referral" && gt === "id" || e.module === "discount" && gt === "code")) && (C.value.path !== "/tickets/reply" || !["attachment", "attachments"].includes(gt))]
                        ]);
                      }), 128)),
                      C.value.schema.type === "array" ? (u(), ce(ka, {
                        key: 4,
                        schema: C.value.schema,
                        doc: n.value,
                        field: "items",
                        modelValue: o.value,
                        "onUpdate:modelValue": F[15] || (F[15] = (De) => o.value = De),
                        path: C.value.path,
                        t: z(l)
                      }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : T("", !0),
                      C.value.binary || C.value.path === "/tickets/reply" ? (u(), ce(ci, {
                        key: 5,
                        modelValue: g.value,
                        "onUpdate:modelValue": F[16] || (F[16] = (De) => g.value = De),
                        max: C.value.path === "/tickets/reply" ? 5 : 1,
                        limit: C.value.path === "/tickets/reply" ? 8388608 : void 0,
                        label: z(l)("پیوست خصوصی", "Private attachment"),
                        disabled: c.value
                      }, null, 8, ["modelValue", "max", "limit", "label", "disabled"])) : T("", !0)
                    ], 8, hy)),
                    C.value.method !== "get" ? (u(), m("small", by, f(z(l)(
                      "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                      "Amounts in IRR. Review before submitting."
                    )), 1)) : T("", !0),
                    j(lt, {
                      disabled: S.value || (R.value ? !o.value.userId : L.value && (!((Ce = o.value.items) != null && Ce.length) || o.value.items.some((De) => De.netPrice < 0 || !De.itemId) || !Number.isSafeInteger(Math.trunc(o.value.netPrice)))),
                      class: "execute",
                      type: "submit",
                      tone: C.value.method === "delete" ? "danger" : "primary",
                      busy: c.value
                    }, {
                      default: se(() => [
                        W(f(c.value ? z(l)("در حال اجرا…", "Working…") : C.value.title), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled", "tone", "busy"])
                  ], 40, dy), [
                    [$l, N.value || e.module !== "identity" && (C.value.method !== "get" || !Te.value) && (C.value !== J.value && !ge.value || !B.value && !c.value)]
                  ])
                ];
              }),
              _: 1
            }, 16)),
            e.module === "ticketing" && C.value === J.value && B.value && !N.value ? (u(), ce(Gm, {
              key: 1,
              initial: d.value,
              base: fe.value,
              t: z(l),
              write: z(O)
            }, null, 8, ["initial", "base", "t", "write"])) : B.value && !r.value ? (u(), m(q, { key: 2 }, [
              Oe.value && B.value.length ? (u(), m("small", ky, f(z(l)("جست‌وجو و مرتب‌سازی در صفحهٔ فعلی", "Search and sort this page.")), 1)) : T("", !0),
              te.value.length ? (u(), ce(Il, {
                key: i.value + we.value,
                title: e.title,
                columns: te.value,
                rows: Q.value,
                "row-key": "_idx",
                onOpen: M,
                views: ["table", "cards"],
                features: { actions: !0, filters: !Oe.value, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !Oe.value, size: !Oe.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: z(l)("fa", "en")
              }, {
                actions: se(({ row: Ce }) => [
                  w.value ? (u(), ce(xt, {
                    key: 0,
                    icon: "pencil",
                    label: z(l)("ویرایش", "Edit"),
                    disabled: c.value,
                    onClick: (De) => Me(w.value, B.value[Ce._idx])
                  }, null, 8, ["label", "disabled", "onClick"])) : T("", !0),
                  j(xt, {
                    icon: "eye",
                    label: z(l)("جزئیات", "Details"),
                    disabled: c.value,
                    onClick: (De) => M(Ce)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : B.value.length ? (u(), ce(Ln, {
                key: 2,
                value: B.value,
                t: z(l)
              }, null, 8, ["value", "t"])) : (u(), ce(z(ri), {
                key: 3,
                title: z(l)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              Oe.value ? (u(), m("div", wy, [
                v("div", Cy, [
                  C.value.params.some((Ce) => Ce.name === "pageSize") ? (u(), m("label", $y, [
                    W(f(z(l)("ردیف", "Rows")) + " ", 1),
                    j(Ze, null, {
                      default: se(() => [
                        ke(v("select", {
                          "onUpdate:modelValue": F[18] || (F[18] = (Ce) => s.value.pageSize = Ce),
                          disabled: c.value,
                          onChange: F[19] || (F[19] = (Ce) => G(1 - we.value))
                        }, [
                          (u(), m(q, null, ie([10, 20, 50, 100], (Ce) => v("option", {
                            key: Ce,
                            value: Ce
                          }, f(Ce.toLocaleString(z(l)("fa", "en"))), 9, xy)), 64))
                        ], 40, Sy), [
                          [
                            it,
                            s.value.pageSize,
                            void 0,
                            { number: !0 }
                          ]
                        ])
                      ]),
                      _: 1
                    })
                  ])) : T("", !0),
                  v("span", Vy, f(z(l)("صفحهٔ ", "Page ")) + f(we.value.toLocaleString(z(l)("fa", "en"))), 1),
                  we.value > 1 || ze.value ? (u(), ce(z(fa), {
                    key: 1,
                    "model-value": we.value,
                    locale: z(l)("fa", "en"),
                    total: Math.max(we.value + +!!ze.value, Math.ceil(((($e = d.value) == null ? void 0 : $e.totalCount) || 0) / (s.value.pageSize || 20))),
                    "onUpdate:modelValue": F[20] || (F[20] = (Ce) => !c.value && G(Ce - we.value))
                  }, null, 8, ["model-value", "locale", "total"])) : T("", !0)
                ])
              ])) : T("", !0)
            ], 64)) : T("", !0),
            be.value.length ? (u(), m("div", Iy, [
              (u(!0), m(q, null, ie(be.value, (Ce) => (u(), m("button", {
                class: "link",
                onClick: (De) => de(Ce)
              }, f(Ce[4]), 9, Py))), 256))
            ])) : T("", !0),
            (rt = d.value) != null && rt.token || (dt = d.value) != null && dt.activationKey ? (u(), m("p", Ty, f(z(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : T("", !0),
            e.module === "customer" && ((Be = Te.value) != null && Be.id) && ((qe = C.value.resource) != null && qe.endsWith("Customer")) && C.value.method === "get" ? (u(), ce(ah, {
              key: Te.value.id,
              customer: Te.value,
              write: z(O),
              t: z(l),
              onReload: Se
            }, null, 8, ["customer", "write", "t"])) : T("", !0),
            Te.value && C.value.method === "get" && (["order", "invoice"].includes(e.module) && Array.isArray(Te.value.items) || e.module === "payment" && Te.value.amount != null) ? (u(), ce(Qv, {
              key: 6,
              record: Te.value,
              module: e.module,
              t: z(l)
            }, null, 8, ["record", "module", "t"])) : Te.value && ["customer", "referral", "discount"].includes(e.module) ? (u(), ce(im, {
              key: 7,
              record: Te.value,
              types: ae.value,
              module: e.module,
              t: z(l)
            }, null, 8, ["record", "types", "module", "t"])) : (e.module !== "identity" || N.value) && (r.value != null || !B.value && d.value != null) ? (u(), ce(Ln, {
              key: 8,
              value: r.value ?? d.value,
              t: z(l)
            }, null, 8, ["value", "t"])) : T("", !0),
            (ot = d.value) != null && ot.ticket ? (u(!0), m(q, { key: 9 }, ie(d.value.messages, (Ce) => (u(), m(q, null, [
              (u(!0), m(q, null, ie(z(Eo)(Ce), (De, gt) => (u(), m("a", {
                key: De,
                href: fe.value + "/tickets/download?id=" + encodeURIComponent(d.value.ticket.id) + "&file=" + encodeURIComponent(De.slice(6)),
                download: ""
              }, f(z(l)("دریافت پیوست", "Download attachment")) + " · " + f(Ce.authorName) + " · " + f(gt + 1), 9, Ay))), 128))
            ], 64))), 256)) : T("", !0),
            e.module === "payment" && ((Nt = Te.value) == null ? void 0 : Nt.status) === 3 && z(O) ? (u(), m("p", Uy, f(z(l)("برای استرداد، مرجع پرداخت و مبلغ را با پنل درگاه سپ تطبیق دهید و بازپرداخت را همان‌جا انجام دهید. استرداد خودکار در دسترس نیست.", "Verify the reference and amount in the SEP dashboard and issue the refund there. Automatic refunds are unavailable.")), 1)) : T("", !0),
            Te.value ? (u(), m("div", Ey, [
              (u(!0), m(q, null, ie(ue.value, (Ce) => (u(), m("button", {
                "data-action": Ce.key,
                key: Ce.key,
                disabled: c.value,
                onClick: (De) => Me(Ce, Te.value)
              }, f(Ce.title), 9, Oy))), 128))
            ])) : T("", !0)
          ], 64)) : T("", !0)
        ], 64)) : T("", !0)
      ], 40, Gh);
    };
  }
};
function It(e, t, l, n, a) {
  return (i) => () => me(Ry, { module: e, anchor: t, title: i(l, n), home: a, t: i });
}
const My = It("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), Ny = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: My
}, Symbol.toStringTag, { value: "Module" })), jy = ["id"], Dy = { class: "place-actions" }, Ly = { key: 1 }, qy = { key: 1 }, fi = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], l = P([]), n = P([]), a = P(!1), i = P(""), s = P(""), o = P({}), d = P(!1), r = P(!1), c = le(() => l.value.map(ls)), h = le(() => t[e.depth]), y = le(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...h.value.code ? [{ key: h.value.code, label: h.value.caption, width: 140 }] : []]);
    async function p(A, O = "GET", C) {
      const D = await fetch("/v1/api/" + A, { method: O, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: C && JSON.stringify(C) });
      if (!D.ok) throw Error(D.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return O === "GET" ? D.json() : null;
    }
    let g;
    async function $() {
      g == null || g.abort();
      const A = g = new AbortController(), O = e.depth;
      a.value = !0, i.value = "";
      try {
        const [C, D] = await Promise.all([qn(t[O].api, A.signal), O ? qn(t[O - 1].api, A.signal) : []]);
        if (A.signal.aborted) return;
        n.value = C.map((R) => ({ ...R, parent: ls(R.province || R.country || {}).label })), l.value = D;
      } catch {
        A.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        A === g && (a.value = !1);
      }
    }
    function x(A = {}, O = !1) {
      var C, D;
      i.value = s.value = "", o.value = { ...A, parentId: ((C = A.province) == null ? void 0 : C.id) || ((D = A.country) == null ? void 0 : D.id) }, r.value = O, d.value = !0;
    }
    async function k() {
      var N, _;
      if (a.value) return;
      const { id: A, name: O } = o.value;
      if (!(O != null && O.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: C, code: D } = h.value, R = l.value.find((J) => J.id === o.value.parentId);
      if (e.depth && !R && !r.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const L = { name: O.trim(), countryId: e.depth === 1 ? R == null ? void 0 : R.id : (N = R == null ? void 0 : R.country) == null ? void 0 : N.id, provinceId: e.depth === 2 ? R == null ? void 0 : R.id : void 0 };
      D && (L[D] = ((_ = o.value[D]) == null ? void 0 : _.trim()) || null), a.value = !0;
      try {
        await p(C + (A ? "/" + A : ""), r.value ? "DELETE" : A ? "PUT" : "POST", r.value ? void 0 : L), d.value = !1, s.value = r.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (J) {
        i.value = J.message;
        return;
      } finally {
        a.value = !1;
      }
      await $();
    }
    return (A, O) => (u(), m("details", {
      id: e.anchor,
      class: "places",
      onToggle: O[8] || (O[8] = Le((C) => C.target.open && $(), ["self"]))
    }, [
      v("summary", null, f(h.value.title), 1),
      d.value ? T("", !0) : (u(), ce(Fl, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: O[0] || (O[0] = (C) => i.value = "")
      }, null, 8, ["message"])),
      j(Fl, {
        tone: "success",
        message: s.value,
        duration: 5e3,
        onDismiss: O[1] || (O[1] = (C) => s.value = "")
      }, null, 8, ["message"]),
      (u(), ce(Il, {
        "action-width": 170,
        key: e.depth,
        title: h.value.title,
        rows: n.value,
        columns: y.value,
        "row-key": "id",
        locale: e.t("fa", "en"),
        views: ["table", "cards"],
        features: { actions: !0, filters: !0, density: !0, persist: !0 },
        "storage-key": "places-" + e.depth,
        "aria-busy": a.value
      }, {
        toolbar: se(() => [
          j(lt, {
            class: "add-action",
            disabled: a.value,
            onClick: O[2] || (O[2] = (C) => x())
          }, {
            default: se(() => [
              W(f(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: se(({ row: C }) => [
          v("div", Dy, [
            j(xt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: a.value,
              onClick: (D) => x(C)
            }, null, 8, ["label", "disabled", "onClick"]),
            j(xt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: a.value,
              onClick: (D) => x(C, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      j(qt, {
        modelValue: d.value,
        "onUpdate:modelValue": [
          O[6] || (O[6] = (C) => d.value = C),
          O[7] || (O[7] = (C) => i.value = "")
        ],
        title: h.value.title
      }, {
        default: se(() => [
          v("form", {
            onSubmit: Le(k, ["prevent"])
          }, [
            i.value ? (u(), ce(z(Vl), {
              key: 0,
              tone: "danger"
            }, {
              default: se(() => [
                W(f(i.value), 1)
              ]),
              _: 1
            })) : T("", !0),
            r.value ? (u(), m("p", Ly, f(o.value.name) + " · " + f(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (u(), m(q, { key: 2 }, [
              j(_e, {
                modelValue: o.value.name,
                "onUpdate:modelValue": O[3] || (O[3] = (C) => o.value.name = C),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (u(), ce(Kt, {
                key: 0,
                modelValue: o.value.parentId,
                "onUpdate:modelValue": O[4] || (O[4] = (C) => o.value.parentId = C),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: c.value,
                disabled: !!o.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : T("", !0),
              e.depth && o.value.id ? (u(), m("small", qy, f(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : T("", !0),
              h.value.code ? (u(), ce(_e, {
                key: 2,
                modelValue: o.value[h.value.code],
                "onUpdate:modelValue": O[5] || (O[5] = (C) => o.value[h.value.code] = C),
                name: h.value.code,
                label: h.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : T("", !0)
            ], 64)),
            j(lt, {
              type: "submit",
              tone: r.value ? "danger" : "primary",
              busy: a.value
            }, {
              default: se(() => [
                W(f(r.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
              ]),
              _: 1
            }, 8, ["tone", "busy"])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 40, jy));
  }
}, Fy = (e) => () => me(fi, { t: e, depth: 2, anchor: "cities" }), By = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Fy
}, Symbol.toStringTag, { value: "Module" })), zy = It("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), Wy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: zy
}, Symbol.toStringTag, { value: "Module" })), Hy = { class: "library" }, Ky = ["data-bytes"], Jy = { dir: "ltr" }, Gy = ["max", "value", "aria-label"], Xy = {
  key: 0,
  class: "resume-media"
}, Yy = ["max", "value", "aria-label"], Qy = ["disabled"], Zy = ["disabled"], _y = ["disabled"], ep = {
  key: 2,
  class: "file-actions"
}, tp = ["disabled"], lp = ["disabled"], ap = ["disabled"], np = ["disabled", "aria-pressed"], ip = ["disabled"], sp = { key: 0 }, op = { key: 1 }, up = { value: "" }, rp = {
  key: 3,
  role: "alert"
}, dp = ["disabled"], cp = ["aria-label"], fp = ["aria-pressed", "disabled", "onClick"], vp = { value: "" }, mp = ["disabled"], hp = {
  key: 4,
  role: "alert"
}, yp = { role: "status" }, pp = { class: "media-cards" }, gp = ["aria-pressed", "onClick"], bp = { key: 0 }, kp = ["src", "alt"], wp = { key: 2 }, Cp = { key: 5 }, $p = {
  key: 6,
  class: "pair"
}, Sp = ["disabled"], xp = ["disabled"], Vp = ["src", "alt"], Ip = ["href"], Pp = {
  key: 1,
  role: "alert"
}, Tp = ["disabled"], Ap = ["disabled"], Mo = /* @__PURE__ */ zl({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, n = P([]), a = P([]), i = P(0), s = P(0), o = P(0), d = P(0), r = P(""), c = P(""), h = P(!1), y = P(!1), p = P(""), g = P(""), $ = P(!1), x = P(), k = P(), A = P(""), O = P(!!e.picker), C = (be) => "/media/library/" + be;
    function D(be) {
      return be < 1024 ? be.toLocaleString(e.t("fa", "en")) + " B" : Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        be >= 1073741824 ? be / 1073741824 : be >= 1048576 ? be / 1048576 : be / 1024
      ) + (be >= 1073741824 ? " GiB" : be >= 1048576 ? " MiB" : " KiB");
    }
    async function R(be, Y = "GET", de) {
      const V = await fetch("/api/v1/media" + be, {
        method: Y,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": de instanceof Blob ? "application/octet-stream" : "application/json"
        },
        body: de,
        cache: "no-store"
      });
      if (!V.ok) throw V.status;
      if (V.status !== 204) return V.json();
    }
    async function L(be) {
      if (!y.value) {
        y.value = !0, p.value = "", g.value = "";
        try {
          await be();
        } catch (Y) {
          const de = {
            409: e.t(
              "پوشه تکراری یا پر است، فایل در استفاده است یا نسخه تغییر کرده است.",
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
          p.value = de[Number(Y)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          y.value = !1;
        }
      }
    }
    const N = P([]), _ = P(!1), J = P(""), he = P(""), pe = P(!1), ge = le(() => Array.from(new Set(a.value.flatMap((be) => be.split("/").map((Y, de, V) => V.slice(0, de + 1).join("/")))))), re = le(() => ge.value.filter((be) => be.split("/").slice(0, -1).join("/") === c.value)), H = le(() => c.value ? c.value.split("/").map((be, Y, de) => de.slice(0, Y + 1).join("/")) : []);
    function ee(be) {
      c.value = A.value = be, r.value = "", h.value = !1, L(() => b());
    }
    function K(be) {
      if (e.picker) return l("pick", be.id);
      if (!_.value) return Se(be);
      N.value = N.value.includes(be) ? N.value.filter((Y) => Y !== be) : [...N.value, be];
    }
    function S(be) {
      p.value = "", J.value = be, he.value = be === "rename" ? c.value : be === "create" && c.value ? c.value + "/" : "", pe.value = !0;
    }
    function I() {
      L(async () => {
        const be = J.value === "move";
        await R("?organize=1", "POST", JSON.stringify({
          action: J.value,
          source: be || J.value === "create" ? "" : c.value,
          destination: he.value.trim(),
          files: be ? N.value.map(({ id: Y, revision: de }) => ({ id: Y, revision: de })) : []
        })), c.value = A.value = J.value === "remove" ? H.value.at(-2) || "" : he.value.trim(), pe.value = _.value = !1, r.value = "", h.value = !1, await b(), g.value = e.t("تغییرات ذخیره شد.", "Changes saved.");
      });
    }
    async function b(be = 0) {
      const Y = await R(
        "?" + new URLSearchParams({
          q: r.value,
          folder: c.value,
          unused: h.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(be)
        })
      );
      N.value = [], n.value = Y.files, a.value = Y.folders, i.value = Y.used, s.value = Y.quota, o.value = Y.total, d.value = be;
    }
    const w = P(), X = P(0);
    let je = "";
    function Me() {
      location.hash === "#library" && !e.picker && L(() => b());
    }
    Vt(() => window.addEventListener("hashchange", Me)), Ft(() => window.removeEventListener("hashchange", Me)), Vt(() => L(async () => {
      await b();
      try {
        const be = await di(e.picker);
        je = be.key, w.value = be.pending;
      } catch {
        je = "";
      }
    }));
    function Ee() {
      L(async () => {
        await za(je, w.value, R, () => {
        }, !0), w.value = void 0, k.value = void 0;
      });
    }
    function Je() {
      var Y;
      const be = ((Y = w.value) == null ? void 0 : Y.file) || k.value;
      be && L(async () => {
        var E;
        const de = ((E = w.value) == null ? void 0 : E.params) || { name: be.name, imageOnly: String(!!e.picker), public: String(O.value), folder: A.value };
        if (!w.value && je && be.size > 0 && be.size <= 67108864 && crypto.randomUUID)
          try {
            w.value = await rv(je, be, de);
          } catch {
            je = "";
          }
        const V = w.value ? await za(je, w.value, R, (B) => X.value = B) : await Ba(() => R("?" + new URLSearchParams(de), "POST", be));
        w.value = void 0, A.value = de.folder, r.value = "", c.value = A.value, h.value = !1, k.value = void 0, await b(), g.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + V.name, e.picker && V.thumbnail && l("pick", V.id);
      });
    }
    function Se(be) {
      p.value = "", x.value = { ...be }, $.value = !0;
    }
    async function at(be = !1) {
      const Y = x.value;
      be && !await Xt(e.t("فایل حذف شود؟ ", "Delete file? ") + Y.name) || L(async () => {
        await R(
          "/" + Y.id,
          be ? "DELETE" : "PUT",
          JSON.stringify({
            name: Y.name,
            folder: Y.folder,
            public: Y.public,
            alt: Y.alt,
            revision: Y.revision
          })
        ), $.value = !1, await b(), g.value = e.t("انجام شد.", "Done.");
      });
    }
    return (be, Y) => (u(), m("div", Hy, [
      v("div", {
        class: "media-space",
        "data-bytes": i.value
      }, [
        v("strong", null, f(e.t("فضای مصرف‌شده", "Storage used")), 1),
        v("span", null, f((s.value ? i.value / s.value : 0).toLocaleString(e.t("fa", "en"), { style: "percent", maximumFractionDigits: 3 })), 1),
        v("bdi", Jy, f(D(i.value)) + " / " + f(D(s.value)), 1),
        v("small", null, f(i.value.toLocaleString(e.t("fa", "en"))) + " " + f(e.t("بایت با احتساب پیش‌نمایش‌ها و پیوست‌ها", "bytes including previews and attachments")), 1),
        v("progress", {
          class: nt({ occupied: i.value > 0 }),
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 10, Gy)
      ], 8, Ky),
      w.value ? (u(), m("div", Xy, [
        v("bdi", null, f(w.value.file.name), 1),
        v("span", null, f(w.value.params.folder || e.t("ریشه", "Root")) + " · " + f(w.value.params.public === "true" ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")), 1),
        v("progress", {
          max: w.value.file.size,
          value: X.value,
          "aria-label": e.t("بارگذاری", "Upload")
        }, null, 8, Yy),
        v("button", {
          disabled: y.value,
          onClick: Je
        }, f(e.t("ادامهٔ بارگذاری", "Resume upload")), 9, Qy),
        v("button", {
          disabled: y.value,
          onClick: Ee
        }, f(e.t("لغو", "Cancel")), 9, Zy)
      ])) : (u(), m("form", {
        key: 1,
        class: "media-tools",
        onSubmit: Le(Je, ["prevent"])
      }, [
        j(ci, {
          modelValue: k.value,
          "onUpdate:modelValue": Y[0] || (Y[0] = (de) => k.value = de),
          disabled: y.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        j(_e, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: A.value,
          "onUpdate:modelValue": Y[1] || (Y[1] = (de) => A.value = de),
          dir: "ltr",
          class: "folder-path",
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? T("", !0) : (u(), ce(fl, {
          key: 0,
          kind: "switch",
          modelValue: O.value,
          "onUpdate:modelValue": Y[2] || (Y[2] = (de) => O.value = de)
        }, {
          default: se(() => [
            W(f(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        v("button", {
          class: "add-action",
          disabled: y.value || !k.value
        }, f(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, _y)
      ], 32)),
      v("small", null, f(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      e.picker ? T("", !0) : (u(), m("div", ep, [
        v("button", {
          class: "add-action",
          disabled: y.value,
          onClick: Y[3] || (Y[3] = (de) => S("create"))
        }, f(e.t("پوشهٔ جدید", "New folder")), 9, tp),
        c.value ? (u(), m("button", {
          key: 0,
          disabled: y.value,
          onClick: Y[4] || (Y[4] = (de) => S("rename"))
        }, f(e.t("تغییر مسیر پوشه", "Rename folder")), 9, lp)) : T("", !0),
        c.value && !re.value.length && !o.value ? (u(), m("button", {
          key: 1,
          disabled: y.value,
          onClick: Y[5] || (Y[5] = (de) => S("remove"))
        }, f(e.t("حذف پوشهٔ خالی", "Remove empty folder")), 9, ap)) : T("", !0),
        v("button", {
          disabled: y.value,
          "aria-pressed": _.value,
          onClick: Y[6] || (Y[6] = (de) => {
            _.value = !_.value, N.value = [];
          })
        }, f(_.value ? e.t("لغو انتخاب", "Cancel") : e.t("انتخاب چند فایل", "Select files")), 9, np),
        N.value.length ? (u(), m("button", {
          key: 2,
          disabled: y.value,
          onClick: Y[7] || (Y[7] = (de) => S("move"))
        }, f(e.t("انتقال", "Move")) + " · " + f(N.value.length.toLocaleString(e.t("fa", "en"))), 9, ip)) : T("", !0)
      ])),
      j(qt, {
        modelValue: pe.value,
        "onUpdate:modelValue": Y[10] || (Y[10] = (de) => pe.value = de),
        title: e.t("مدیریت پوشه‌ها", "Manage folders")
      }, {
        default: se(() => [
          v("form", {
            class: "staff-card-form",
            onSubmit: Le(I, ["prevent"])
          }, [
            J.value === "remove" ? (u(), m("p", sp, [
              W(f(e.t("پوشهٔ خالی حذف شود؟", "Delete empty folder?")) + " ", 1),
              v("bdi", null, f(c.value), 1)
            ])) : J.value === "move" ? (u(), m("label", op, [
              W(f(e.t("مقصد", "Destination")), 1),
              j(Ze, null, {
                default: se(() => [
                  ke(v("select", {
                    "onUpdate:modelValue": Y[8] || (Y[8] = (de) => he.value = de),
                    dir: "ltr",
                    class: "folder-path"
                  }, [
                    v("option", up, f(e.t("ریشه", "Root")), 1),
                    (u(!0), m(q, null, ie(ge.value, (de) => (u(), m("option", { key: de }, f(de), 1))), 128))
                  ], 512), [
                    [it, he.value]
                  ])
                ]),
                _: 1
              })
            ])) : (u(), ce(_e, {
              key: 2,
              modelValue: he.value,
              "onUpdate:modelValue": Y[9] || (Y[9] = (de) => he.value = de),
              dir: "ltr",
              class: "folder-path",
              label: e.t("مسیر جدید پوشه", "New folder path"),
              required: "",
              maxlength: "180"
            }, null, 8, ["modelValue", "label"])),
            p.value ? (u(), m("p", rp, f(p.value), 1)) : T("", !0),
            v("button", { disabled: y.value }, f(J.value === "remove" ? e.t("حذف", "Delete") : e.t("ذخیره", "Save")), 9, dp)
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"]),
      a.value.length ? (u(), m("nav", {
        key: 3,
        class: "folder-strip",
        "aria-label": e.t("پوشه‌ها", "Folders")
      }, [
        (u(!0), m(q, null, ie(["", ...H.value, ...re.value], (de) => (u(), m("button", {
          type: "button",
          "aria-pressed": c.value === de,
          disabled: y.value,
          onClick: (V) => ee(de)
        }, [
          j(Fe, {
            name: "folder-open",
            size: 17
          }),
          W(f(de.split("/").pop() || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, fp))), 256))
      ], 8, cp)) : T("", !0),
      v("form", {
        class: "media-tools media-search",
        onSubmit: Y[15] || (Y[15] = Le((de) => L(() => b()), ["prevent"]))
      }, [
        j(_e, {
          modelValue: r.value,
          "onUpdate:modelValue": Y[11] || (Y[11] = (de) => r.value = de),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        v("label", null, [
          W(f(e.t("پوشه", "Folder")), 1),
          j(Ze, null, {
            default: se(() => [
              ke(v("select", {
                "onUpdate:modelValue": Y[12] || (Y[12] = (de) => c.value = de),
                onChange: Y[13] || (Y[13] = (de) => ee(c.value))
              }, [
                v("option", vp, f(e.t("همه", "All")), 1),
                (u(!0), m(q, null, ie(ge.value, (de) => (u(), m("option", { key: de }, f(de), 1))), 128))
              ], 544), [
                [it, c.value]
              ])
            ]),
            _: 1
          })
        ]),
        j(fl, {
          modelValue: h.value,
          "onUpdate:modelValue": Y[14] || (Y[14] = (de) => h.value = de)
        }, {
          default: se(() => [
            W(f(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        v("button", { disabled: y.value }, f(e.t("جست‌وجو در رسانه", "Find media")), 9, mp)
      ], 32),
      p.value && !$.value && !pe.value ? (u(), m("p", hp, f(p.value), 1)) : T("", !0),
      v("p", yp, f(y.value ? e.t("در حال پردازش…", "Working…") : g.value), 1),
      v("div", pp, [
        (u(!0), m(q, null, ie(n.value, (de) => (u(), m("button", {
          key: de.id,
          type: "button",
          class: "asset",
          "aria-pressed": _.value ? N.value.includes(de) : void 0,
          onClick: (V) => K(de)
        }, [
          _.value ? (u(), m("span", bp, f(N.value.includes(de) ? e.t("✓ انتخاب شد", "✓ Selected") : e.t("انتخاب", "Select")), 1)) : T("", !0),
          de.thumbnail ? (u(), m("img", {
            key: 1,
            src: C(de.id) + "?thumb=1",
            alt: de.alt,
            loading: "lazy"
          }, null, 8, kp)) : (u(), m("bdi", wp, f(de.mime), 1)),
          Y[25] || (Y[25] = W()),
          v("bdi", null, f(de.name), 1),
          v("small", null, f(de.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + f(D(de.size + de.thumbnail)) + " · " + f(de.references) + " " + f(e.t("ارجاع", "links")), 1)
        ], 8, gp))), 128))
      ]),
      !o.value && !y.value ? (u(), m("p", Cp, f(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : T("", !0),
      o.value > 30 ? (u(), m("div", $p, [
        v("button", {
          type: "button",
          disabled: !d.value,
          onClick: Y[16] || (Y[16] = (de) => L(() => b(d.value - 30)))
        }, f(e.t("قبلی", "Previous")), 9, Sp),
        v("button", {
          type: "button",
          disabled: d.value + 30 >= o.value,
          onClick: Y[17] || (Y[17] = (de) => L(() => b(d.value + 30)))
        }, f(e.t("بعدی", "Next")), 9, xp)
      ])) : T("", !0),
      j(qt, {
        modelValue: $.value,
        "onUpdate:modelValue": Y[24] || (Y[24] = (de) => $.value = de),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: se(() => [
          x.value ? (u(), m("form", {
            key: 0,
            onSubmit: Y[23] || (Y[23] = Le((de) => at(), ["prevent"]))
          }, [
            v("bdi", null, f(x.value.id), 1),
            x.value.thumbnail ? (u(), m("img", {
              key: 0,
              src: C(x.value.id) + "?thumb=1",
              alt: x.value.alt
            }, null, 8, Vp)) : T("", !0),
            j(_e, {
              required: "",
              modelValue: x.value.name,
              "onUpdate:modelValue": Y[18] || (Y[18] = (de) => x.value.name = de),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            j(_e, {
              modelValue: x.value.folder,
              "onUpdate:modelValue": Y[19] || (Y[19] = (de) => x.value.folder = de),
              dir: "ltr",
              class: "folder-path",
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            j(_e, {
              modelValue: x.value.alt,
              "onUpdate:modelValue": Y[20] || (Y[20] = (de) => x.value.alt = de),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            j(fl, {
              modelValue: x.value.public,
              "onUpdate:modelValue": Y[21] || (Y[21] = (de) => x.value.public = de),
              disabled: !!x.value.references
            }, {
              default: se(() => [
                W(f(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            v("a", {
              href: C(x.value.id) + "?download=1"
            }, f(e.t("دریافت فایل", "Download")), 9, Ip),
            p.value ? (u(), m("p", Pp, f(p.value), 1)) : T("", !0),
            v("button", { disabled: y.value }, f(e.t("ذخیرهٔ فایل", "Save file")), 9, Tp),
            v("button", {
              class: "link",
              type: "button",
              disabled: y.value || !!x.value.references,
              onClick: Y[22] || (Y[22] = (de) => at(!0))
            }, f(e.t("حذف فایل", "Delete file")), 9, Ap)
          ], 32)) : T("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), Wa = /* @__PURE__ */ zl({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = P(!1), n = t, a = document.body.dataset.media !== "false";
    return (i, s) => a ? (u(), m(q, { key: 0 }, [
      v("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => l.value = !0)
      }, f(e.label), 1),
      (u(), ce(Hs, { to: "body" }, [
        j(qt, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: se(() => [
            l.value ? (u(), ce(Mo, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: s[1] || (s[1] = (o) => {
                n("pick", o), l.value = !1;
              })
            }, null, 8, ["t"])) : T("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64)) : T("", !0);
  }
}), Up = ["id"], Ep = ["aria-pressed", "onClick"], Op = { class: "pub-grid" }, Rp = ["placeholder", "aria-label"], Mp = { class: "pub-line" }, Np = { key: 0 }, jp = ["onClick", "aria-pressed"], Dp = ["title"], Lp = {
  key: 0,
  "aria-hidden": "true"
}, qp = ["value"], Fp = { key: 0 }, Bp = { key: 0 }, zp = { class: "pub-line" }, Wp = ["aria-label"], Hp = {
  key: 0,
  class: "pub-check"
}, Kp = ["onUpdate:modelValue"], Jp = ["value"], Gp = { class: "pub-line" }, Xp = ["src"], Yp = ["onClick"], Qp = { key: 6 }, Zp = { class: "pub-line" }, _p = ["onUpdate:modelValue", "aria-label"], eg = { class: "pub-check" }, tg = ["disabled"], lg = ["href"], ag = ["disabled"], ng = {
  role: "status",
  "aria-live": "polite"
}, No = /* @__PURE__ */ zl({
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
    }, i = P([]), s = P([]), o = P([]), d = P([]), r = P({}), c = P("page"), h = P("header"), y = P(!1), p = P(""), g = P(""), $ = P(""), x = P(""), k = P({}), A = P({}), O = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function C(S) {
      const I = S ? { ...i.value.find((b) => b.id === S.id) || S } : t ? {
        location: h.value,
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
      r.value = {
        title: "",
        parent: "",
        position: 0,
        image: "",
        published: !1,
        ...I
      }, x.value = (I.tags || []).join("، ");
      for (const b of Object.keys(O)) {
        const w = I[b] ? new Date(I[b]) : null, X = w ? new Date(w.getTime() - w.getTimezoneOffset() * 6e4).toISOString() : "";
        k.value[b] = X.slice(0, 10), A.value[b] = X.slice(11, 16) || "00:00";
      }
    }
    C();
    async function D(S, I = "GET", b) {
      const w = await fetch(S, {
        method: I,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: b ? JSON.stringify(b) : void 0
      });
      if (!w.ok)
        throw new Error(
          w.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : w.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return w.status === 204 ? null : w.json();
    }
    async function R(S) {
      if (!y.value) {
        y.value = !0, p.value = "";
        try {
          await S();
        } catch (I) {
          p.value = I.message;
        } finally {
          y.value = !1;
        }
      }
    }
    async function L() {
      const [S, I, b] = await Promise.all([
        D(l),
        D("/api/v1/catalog/taxonomy"),
        t ? D("/api/v1/content") : null
      ]);
      i.value = S, o.value = I.terms, s.value = b || S, await N();
    }
    async function N() {
      const S = await D(
        "/api/v1/catalog/groups?q=" + encodeURIComponent($.value)
      ), I = d.value.filter(
        (b) => {
          var w;
          return r.value.target === b.id || ((w = r.value.products) == null ? void 0 : w.includes(b.id));
        }
      );
      d.value = [
        ...new Map([...I, ...S].map((b) => [b.id, b])).values()
      ];
    }
    function _(S) {
      t ? h.value = S : c.value = S, g.value = "", p.value = "", C();
    }
    const J = le(
      () => i.value.filter(
        (S) => t ? S.location === h.value : S.kind === c.value
      )
    );
    function he(S, I) {
      const b = [S.title || S.name];
      let w = S.parent;
      for (; w && b.length < 10; ) {
        const X = I.find((je) => je.id === w);
        if (!X) break;
        b.unshift(X.title || X.name), w = X.parent;
      }
      return b.join(" / ");
    }
    const pe = le(() => {
      const S = t ? J.value : i.value.filter((Me) => Me.kind === "category"), I = /* @__PURE__ */ new Map(), b = new Set(S.map((Me) => Me.id));
      for (const Me of S) {
        const Ee = b.has(Me.parent) ? Me.parent : "";
        I.has(Ee) || I.set(Ee, []), I.get(Ee).push(Me);
      }
      const w = [], X = /* @__PURE__ */ new Set();
      function je(Me, Ee, Je) {
        for (const Se of (I.get(Me) || []).sort((at, be) => at.position - be.position || at.title.localeCompare(be.title, "fa"))) {
          if (X.has(Se.id)) continue;
          X.add(Se.id);
          const at = Je || Se.id === r.value.id;
          w.push({ ...Se, depth: Ee, omit: at, label: he(Se, S), branch: I.has(Se.id) }), je(Se.id, Ee + 1, at);
        }
      }
      return je("", 0, !1), w;
    }), ge = le(() => pe.value.filter((S) => !S.omit)), re = le(() => (t || c.value === "category" ? pe.value : J.value.map((I) => ({ ...I, label: he(I, i.value), depth: 0 }))).filter((I) => jt(I.label).includes(jt(g.value))));
    function H(S) {
      const I = S === "product" ? d.value : S === "brand" || S === "category" ? o.value.filter((w) => w.kind === S) : s.value.filter(
        (w) => w.kind === (S === "topic" ? "category" : S)
      ), b = I.map((w) => ({ value: w.id, label: he(w, I) }));
      if (S === "product")
        for (const w of t ? [r.value.target] : r.value.products || [])
          w && !b.some((X) => X.value === w) && b.push({
            value: w,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + w.slice(0, 8)
          });
      return b;
    }
    async function ee(S = !1) {
      if (!S && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        p.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const I = { ...r.value };
      delete I.label, !(S && !await Xt(e.t("این مورد حذف شود؟", "Delete this entry?"))) && R(async () => {
        if (!t) {
          I.tags = x.value.split(/[,،]/).map((b) => b.trim()).filter(Boolean);
          for (const b of Object.keys(O))
            I[b] = k.value[b] ? (/* @__PURE__ */ new Date(
              k.value[b] + "T" + (A.value[b] || "00:00")
            )).toISOString() : null;
        }
        await D(
          l + (I.id ? "/" + I.id : ""),
          S ? "DELETE" : I.id ? "PUT" : "POST",
          S ? { revision: I.revision } : I
        ), C(), await L(), p.value = S ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function K(S) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[S.kind] + "/" + encodeURIComponent(S.slug);
    }
    return (S, I) => (u(), m("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: I[25] || (I[25] = Le((b) => b.target.open && R(L), ["self"]))
    }, [
      v("summary", null, f(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      v("nav", null, [
        (u(!0), m(q, null, ie(t ? a : n, (b, w) => (u(), m("button", {
          "aria-pressed": w === (t ? h.value : c.value),
          onClick: (X) => _(String(w))
        }, f(b), 9, Ep))), 256))
      ]),
      v("div", Op, [
        v("div", null, [
          ke(v("input", {
            type: "search",
            "onUpdate:modelValue": I[0] || (I[0] = (b) => g.value = b),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, Rp), [
            [We, g.value]
          ]),
          v("div", Mp, [
            v("button", {
              class: "link",
              onClick: I[1] || (I[1] = (b) => C())
            }, f(e.t("＋ مورد جدید", "New entry")), 1),
            v("button", {
              class: "link",
              onClick: I[2] || (I[2] = (b) => R(L))
            }, f(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !re.value.length && !y.value ? (u(), m("p", Np, f(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : T("", !0),
          v("ul", null, [
            (u(!0), m(q, null, ie(re.value, (b) => (u(), m("li", {
              key: b.id,
              class: nt({ child: b.depth }),
              style: rl({ paddingInlineStart: Math.min(b.depth, 5) * 14 + "px" })
            }, [
              v("button", {
                type: "button",
                class: "link",
                onClick: (w) => C(b),
                "aria-pressed": r.value.id === b.id
              }, [
                v("bdi", {
                  title: b.label
                }, [
                  b.depth ? (u(), m("span", Lp, "↳ ")) : T("", !0),
                  W(f(b.depth && !g.value ? b.title : b.label), 1)
                ], 8, Dp),
                v("small", null, f(b.published ? b.start && Date.parse(b.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : b.end && Date.parse(b.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, jp)
            ], 6))), 128))
          ])
        ]),
        (u(), m("form", {
          onSubmit: I[24] || (I[24] = Le((b) => ee(), ["prevent"])),
          key: r.value.id || c.value + h.value
        }, [
          v("label", null, [
            W(f(e.t("عنوان", "Title")), 1),
            ke(v("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": I[3] || (I[3] = (b) => r.value.title = b),
              dir: "auto"
            }, null, 512), [
              [We, r.value.title]
            ])
          ]),
          t ? (u(), m(q, { key: 0 }, [
            v("label", null, [
              W(f(e.t("نوع مقصد", "Destination type")), 1),
              j(Ze, null, {
                default: se(() => [
                  ke(v("select", {
                    name: "destination",
                    "onUpdate:modelValue": I[4] || (I[4] = (b) => r.value.kind = b),
                    onChange: I[5] || (I[5] = (b) => {
                      r.value.target = "", r.value.auto = !1;
                    })
                  }, [
                    (u(), m(q, null, ie(n, (b, w) => v("option", { value: w }, f(b), 9, qp)), 64))
                  ], 544), [
                    [it, r.value.kind]
                  ])
                ]),
                _: 1
              })
            ]),
            r.value.kind === "link" ? (u(), m("label", Fp, [
              W(f(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              ke(v("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": I[6] || (I[6] = (b) => r.value.target = b),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [We, r.value.target]
              ])
            ])) : T("", !0)
          ], 64)) : (u(), m(q, { key: 1 }, [
            v("label", null, [
              W(f(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              ke(v("input", {
                name: "slug",
                "onUpdate:modelValue": I[7] || (I[7] = (b) => r.value.slug = b),
                dir: "auto"
              }, null, 512), [
                [We, r.value.slug]
              ])
            ]),
            c.value === "banner" ? (u(), m("label", Bp, [
              W(f(e.t("پیوند بنر", "Banner URL")), 1),
              ke(v("input", {
                dir: "ltr",
                "onUpdate:modelValue": I[8] || (I[8] = (b) => r.value.link = b)
              }, null, 512), [
                [We, r.value.link]
              ])
            ])) : (u(), m(q, { key: 1 }, [
              v("label", null, [
                W(f(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                ke(v("textarea", {
                  "onUpdate:modelValue": I[9] || (I[9] = (b) => r.value.summary = b),
                  rows: "2"
                }, null, 512), [
                  [We, r.value.summary]
                ])
              ]),
              v("label", null, [
                W(f(e.t("متن", "Body")), 1),
                ke(v("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": I[10] || (I[10] = (b) => r.value.body = b),
                  rows: "6"
                }, null, 512), [
                  [We, r.value.body]
                ])
              ])
            ], 64)),
            c.value === "article" ? (u(), m(q, { key: 2 }, [
              v("label", null, [
                W(f(e.t("نویسنده", "Author")), 1),
                ke(v("input", {
                  "onUpdate:modelValue": I[11] || (I[11] = (b) => r.value.author = b)
                }, null, 512), [
                  [We, r.value.author]
                ])
              ]),
              v("label", null, [
                W(f(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                ke(v("input", {
                  "onUpdate:modelValue": I[12] || (I[12] = (b) => x.value = b)
                }, null, 512), [
                  [We, x.value]
                ])
              ])
            ], 64)) : T("", !0)
          ], 64)),
          t || c.value === "category" || c.value === "article" ? (u(), ce(Kt, {
            key: 2,
            searchable: "",
            modelValue: r.value.parent,
            "onUpdate:modelValue": I[13] || (I[13] = (b) => r.value.parent = b),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...ge.value.map((b) => ({ label: b.label, value: b.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : T("", !0),
          (t ? r.value.kind === "product" : ["collection", "article", "page"].includes(c.value)) ? (u(), m(q, { key: 3 }, [
            v("div", zp, [
              ke(v("input", {
                "onUpdate:modelValue": I[14] || (I[14] = (b) => $.value = b),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: I[15] || (I[15] = Gt(Le((b) => R(N), ["prevent"]), ["enter"]))
              }, null, 40, Wp), [
                [We, $.value]
              ]),
              v("button", {
                type: "button",
                class: "link",
                onClick: I[16] || (I[16] = (b) => R(N))
              }, f(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? T("", !0) : (u(), ce(Kt, {
              key: 0,
              modelValue: r.value.products,
              "onUpdate:modelValue": I[17] || (I[17] = (b) => r.value.products = b),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: H("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : T("", !0),
          t && !["group", "link"].includes(r.value.kind) ? (u(), m(q, { key: 4 }, [
            j(Kt, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: r.value.target,
              "onUpdate:modelValue": I[18] || (I[18] = (b) => r.value.target = b),
              options: H(r.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(r.value.kind) ? (u(), m("label", Hp, [
              ke(v("input", {
                type: "checkbox",
                "onUpdate:modelValue": I[19] || (I[19] = (b) => r.value.auto = b)
              }, null, 512), [
                [La, r.value.auto]
              ]),
              W(f(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : T("", !0)
          ], 64)) : T("", !0),
          !t && c.value === "collection" ? (u(), m(q, { key: 5 }, [
            (u(), m(q, null, ie(["category", "brand"], (b) => v("label", null, [
              W(f(b === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              j(Ze, null, {
                default: se(() => [
                  ke(v("select", {
                    "onUpdate:modelValue": (w) => r.value[b] = w
                  }, [
                    I[26] || (I[26] = v("option", { value: "" }, "—", -1)),
                    (u(!0), m(q, null, ie(H(b), (w) => (u(), m("option", {
                      value: w.value
                    }, f(w.label), 9, Jp))), 256))
                  ], 8, Kp), [
                    [it, r.value[b]]
                  ])
                ]),
                _: 2
              }, 1024)
            ])), 64)),
            v("label", null, [
              W(f(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              ke(v("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": I[20] || (I[20] = (b) => r.value.maxPrice = b)
              }, null, 512), [
                [
                  We,
                  r.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : T("", !0),
          (u(!0), m(q, null, ie(t ? ["image", "icon"] : c.value === "banner" ? ["image", "mobile"] : ["image"], (b) => (u(), m("div", Gp, [
            r.value[b] ? (u(), m("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + r.value[b] + "?thumb=1",
              alt: ""
            }, null, 8, Xp)) : T("", !0),
            j(Wa, {
              t: e.t,
              label: b === "icon" ? e.t("انتخاب آیکون", "Pick icon") : b === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (w) => r.value[b] = w
            }, null, 8, ["t", "label", "onPick"]),
            r.value[b] ? (u(), m("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (w) => r.value[b] = ""
            }, f(e.t("برداشتن", "Remove")), 9, Yp)) : T("", !0)
          ]))), 256)),
          v("label", null, [
            W(f(e.t("ترتیب", "Position")), 1),
            ke(v("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": I[21] || (I[21] = (b) => r.value.position = b),
              required: ""
            }, null, 512), [
              [
                We,
                r.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? T("", !0) : (u(), m("details", Qp, [
            v("summary", null, f(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (u(), m(q, null, ie(O, (b, w) => v("div", Zp, [
              j(Fa, {
                modelValue: k.value[w],
                "onUpdate:modelValue": (X) => k.value[w] = X,
                label: b,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              ke(v("input", {
                type: "time",
                "onUpdate:modelValue": (X) => A.value[w] = X,
                "aria-label": b
              }, null, 8, _p), [
                [We, A.value[w]]
              ])
            ])), 64))
          ])),
          v("label", eg, [
            ke(v("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": I[22] || (I[22] = (b) => r.value.published = b)
            }, null, 512), [
              [La, r.value.published]
            ]),
            W(f(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          v("button", { disabled: y.value }, f(e.t("ذخیره تغییرها", "Save entry")), 9, tg),
          !t && r.value.id && r.value.published && c.value !== "banner" ? (u(), m("a", {
            key: 7,
            href: K(r.value),
            target: "_blank",
            rel: "noopener"
          }, f(e.t("مشاهده در فروشگاه", "Open storefront")), 9, lg)) : T("", !0),
          r.value.id ? (u(), m("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: y.value,
            onClick: I[23] || (I[23] = (b) => ee(!0))
          }, f(e.t("حذف مورد", "Delete entry")), 9, ag)) : T("", !0),
          v("p", ng, f(y.value ? e.t("در حال دریافت…", "Loading…") : p.value), 1)
        ], 32))
      ])
    ], 40, Up));
  }
}), ig = (e) => () => me(No, { t: e, module: "content" }), sg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ig
}, Symbol.toStringTag, { value: "Module" })), og = It("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), ug = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: og
}, Symbol.toStringTag, { value: "Module" })), rg = It("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), dg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: rg
}, Symbol.toStringTag, { value: "Module" })), cg = It("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), fg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: cg
}, Symbol.toStringTag, { value: "Module" })), vg = It("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), mg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: vg
}, Symbol.toStringTag, { value: "Module" })), hg = (e) => {
  const t = P(!1);
  return () => me("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    me("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? me(Mo, { t: e }) : null
  ]);
}, yg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: hg
}, Symbol.toStringTag, { value: "Module" })), pg = It("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), gg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: pg
}, Symbol.toStringTag, { value: "Module" })), bg = (e) => () => me(fi, { t: e, depth: 0, anchor: "locations" }), kg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: bg
}, Symbol.toStringTag, { value: "Module" })), wg = It("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), Cg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: wg
}, Symbol.toStringTag, { value: "Module" })), $g = (e) => () => me(No, { t: e, module: "navigation" }), Sg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $g
}, Symbol.toStringTag, { value: "Module" })), xg = It("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), Vg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: xg
}, Symbol.toStringTag, { value: "Module" })), Ig = It("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), Pg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ig
}, Symbol.toStringTag, { value: "Module" })), Tg = It("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), Ag = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Tg
}, Symbol.toStringTag, { value: "Module" })), Ug = { class: "place-actions" }, Eg = {
  __name: "ProductGrid",
  props: ["rows", "t"],
  emits: ["edit", "remove"],
  setup(e) {
    var p, g;
    const t = e;
    function l() {
      window.location.hash = "products-new";
    }
    const n = document.documentElement.lang, a = new Intl.NumberFormat(n), i = document.body.dataset.unit === "IRT", s = [
      { key: "title", label: t.t("نام کالا", "Product"), width: 240 },
      { key: "code", label: t.t("کد کالا", "SKU"), width: 126 },
      { key: "price", label: i ? t.t("قیمت (تومان)", "Price (IRT)") : t.t("قیمت (ریال)", "Price (IRR)"), width: 145 },
      { key: "stock", label: t.t("موجودی", "Stock"), width: 105 },
      { key: "state", label: t.t("وضعیت", "Status"), width: 115 },
      { key: "barcode", label: t.t("بارکد", "Barcode"), width: 130 }
    ], o = new Set((g = (p = document.querySelector("#app")) == null ? void 0 : p.dataset.pages) == null ? void 0 : g.split(/\s+/)), d = P({}), r = P({});
    o.has("popular") && s.splice(4, 0, { key: "likes", label: t.t("علاقه‌مندی", "Saved"), width: 105 });
    function c($, x) {
      location.hash = x + "?item=" + encodeURIComponent($.id);
    }
    async function h($) {
      var A, O;
      const x = $.filter((C) => !(C.id in d.value)).map((C) => C.id);
      if (o.has("popular") && x.length) {
        for (const C of x) d.value[C] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams(x.map((C) => ["item", C]))).then((C) => C.ok ? C.json() : null).then((C) => {
          if (C != null && C.counts) for (const D of x) d.value[D] = C.counts[D] ?? 0;
        }).catch(() => {
        });
      }
      const k = new URLSearchParams();
      for (const C of $) !C.photo && !(C.id in r.value) && (r.value[C.id] = null, k.append("preview", C.id));
      if (k.size)
        try {
          const C = await fetch("/api/v1/catalog/variants?" + k);
          if (!C.ok) throw Error();
          for (const D of (await C.json()).rows) r.value[D.item.id] = ((O = (A = D.images) == null ? void 0 : A[0]) == null ? void 0 : O.url) || null;
        } catch {
        }
    }
    const y = le(() => t.rows.map(($) => {
      var x, k;
      return {
        likes: d.value[$.item.id] ?? "—",
        id: $.item.id,
        title: $.item.title,
        code: $.item.code,
        price: $.price / (i ? 10 : 1),
        stock: $.item.totalInventory,
        barcode: $.item.barcode,
        photo: ((k = (x = $.images) == null ? void 0 : x[0]) == null ? void 0 : k.url) || r.value[$.item.id],
        state: $.item.isActive ? $.item.isSellable ? $.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: $
      };
    }));
    return ($, x) => (u(), ce(Il, {
      "action-width": 198,
      onVisible: h,
      rows: y.value,
      columns: s,
      locale: z(n),
      "row-key": "id",
      "image-key": "photo",
      "image-alt-key": "title",
      title: e.t("کالاها و تنوع‌ها", "Products and variants"),
      views: ["table", "cards"],
      "storage-key": "catalog-products",
      features: { actions: !0, filters: !0, hide: !0, persist: !0, density: !0, reorder: !0, pin: !0 }
    }, {
      toolbar: se(() => [
        j(lt, {
          class: "add-action",
          onClick: x[0] || (x[0] = (k) => l())
        }, {
          default: se(() => [
            W(f(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": se(({ row: k }) => [
        v("span", {
          class: nt(["state-chip", k.source.item.isActive && k.source.item.isSellable && k.stock > 0 ? "success" : "warning"])
        }, f(k.state), 3)
      ]),
      "cell-price": se(({ value: k }) => [
        W(f(z(a).format(k)), 1)
      ]),
      "cell-stock": se(({ value: k }) => [
        W(f(z(a).format(k)), 1)
      ]),
      actions: se(({ row: k }) => [
        v("div", Ug, [
          z(o).has("ratings") ? (u(), ce(xt, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: (A) => c(k, "ratings")
          }, null, 8, ["label", "onClick"])) : T("", !0),
          z(o).has("reviews") ? (u(), ce(xt, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: (A) => c(k, "reviews")
          }, null, 8, ["label", "onClick"])) : T("", !0),
          j(xt, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + k.title,
            onClick: (A) => $.$emit("edit", k.source)
          }, null, 8, ["label", "onClick"]),
          j(xt, {
            icon: "trash",
            tone: "danger",
            label: e.t("حذف ", "Delete ") + k.title,
            onClick: (A) => $.$emit("remove", k.source)
          }, null, 8, ["label", "onClick"])
        ])
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function Og(e) {
  const t = P(""), l = P(), n = P([]), a = P([]), i = P(), s = P(""), o = P(!1);
  async function d(p) {
    if (!(o.value || !await Xt(e("این قلم حذف شود؟ ", "Delete this item? ") + p.item.title + " · " + p.item.code))) {
      o.value = !0;
      try {
        const g = await fetch("/v1/api/Item/" + encodeURIComponent(p.item.id), { method: "DELETE", headers: { "X-Carvanak": "1", "Content-Type": "application/json" } });
        if (!g.ok) {
          s.value = g.status === 409 ? e("کالا موجودی یا دادهٔ وابسته دارد.", "Item still in use.") : e("حذف انجام نشد. مجوز و وابستگی‌ها را بررسی کنید.", "Could not delete item.");
          return;
        }
        await r(), s.value = e("قلم حذف شد.", "Item deleted.");
      } catch {
        s.value = e("فهرست را دوباره بررسی کنید.", "Reload to verify.");
      } finally {
        o.value = !1;
      }
    }
  }
  async function r() {
    const p = await fetch("/api/v1/catalog/variants");
    if (!p.ok) throw Error();
    const g = await p.json();
    n.value = g.rows, a.value = g.units;
  }
  function c() {
    var g;
    const p = location.hash.slice(1);
    if (p === "products" && (i.value = void 0), p.startsWith("products-edit-")) {
      i.value = n.value.find((x) => x.item.id === p.slice(14)), l.value = void 0, t.value = "";
      const $ = i.value;
      $ && !((g = $.images) != null && g.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent($.item.id)).then((x) => x.json()).then((x) => {
        var k, A, O;
        i.value === $ && (t.value = ((O = (A = (k = x.rows[0]) == null ? void 0 : k.images) == null ? void 0 : A[0]) == null ? void 0 : O.url) || "");
      }).catch(() => {
      });
    }
  }
  window.addEventListener("hashchange", c), window.addEventListener("product-created", async () => {
    try {
      await r(), s.value = e("کالا ثبت شد.", "Product created.");
    } catch {
      s.value = e("فهرست را تازه کنید.", "Refresh the list.");
    }
  }), r().then(c).catch(() => s.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function h(p) {
    p.preventDefault();
    const g = i.value;
    if (!g || o.value) return;
    const $ = new FormData(p.target), x = (A) => $.get(A) === "" ? null : Number($.get(A)), k = {
      Media: l.value,
      Revision: g.revision,
      Code: $.get("code"),
      Barcode: $.get("barcode") || null,
      IsActive: $.has("active"),
      IsSellable: $.has("sellable"),
      Price: x("price"),
      Stock: x("stock"),
      TaxRate: x("tax"),
      DutyRate: x("duty"),
      PrimaryUnitId: $.get("primary") || null,
      SecondaryUnitId: $.get("secondary") || null,
      UnitsRatio: x("ratio"),
      ConsumerFee: x("consumerFee"),
      Weight: x("weight"),
      Volume: x("volume")
    };
    o.value = !0;
    try {
      const A = await fetch("/api/v1/catalog/variants/" + g.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(k) });
      if (A.status === 409) {
        s.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!A.ok) throw Error();
      await r(), location.hash = "products", i.value = void 0, s.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      s.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      o.value = !1;
    }
  }
  function y(p) {
    var A, O;
    const g = p.item, $ = (C, D, R, L = "number", N = {}) => me("label", [C, me("input", { type: L, name: D, value: R, dir: "ltr", min: 0, step: "any", ...N })]), x = (C, D, R) => me("label", [C, me(Ze, {}, () => me("select", { name: D, value: (R == null ? void 0 : R.id) || "" }, [me("option", { value: "" }, "—"), ...a.value.map((L) => me("option", { value: L.id }, L.title))]))]), k = (C, D, R) => me("label", { class: "check" }, [me("input", { type: "checkbox", name: C, checked: R }), D]);
    return me("form", { key: g.id, onSubmit: h }, [
      me("h2", g.title),
      t.value && !((A = l.value) != null && A.length) ? me("img", { src: t.value, alt: g.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : me("div", { class: "gallery" }, (l.value ?? ((O = p.images) == null ? void 0 : O.map((C) => C.url)) ?? []).map((C, D, R) => me("div", { key: C }, [
        me("img", { src: C, alt: g.title, width: 72, height: 72 }),
        me("button", { type: "button", class: "link", disabled: D === 0, onClick: () => l.value = [C, ...R.filter((L) => L !== C)] }, e("تصویر اصلی", "Cover")),
        me("button", { type: "button", class: "link", onClick: () => l.value = R.filter((L) => L !== C) }, e("برداشتن", "Remove"))
      ]))),
      me(Wa, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (C) => {
        var R;
        const D = l.value ?? ((R = p.images) == null ? void 0 : R.map((L) => L.url)) ?? [];
        l.value = Array.from(/* @__PURE__ */ new Set([...D, "/media/library/" + C]));
      } }),
      me("div", { class: "pair" }, [$(e("کد کالا", "SKU"), "code", g.code, "text", { required: !0 }), $(e("بارکد", "Barcode"), "barcode", g.barcode, "text")]),
      me("div", { class: "pair" }, [$(e("قیمت به ریال", "Price in IRR"), "price", p.price, "number", { required: !0, min: 1, step: 1 }), $(e("موجودی", "Stock"), "stock", g.totalInventory, "number", { required: !0, step: 1 })]),
      me("div", { class: "pair" }, [x(e("واحد اصلی", "Primary unit"), "primary", g.primaryUnit), x(e("واحد دوم", "Secondary unit"), "secondary", g.secondaryUnit)]),
      me("div", { class: "pair" }, [$(e("وزن", "Weight"), "weight", g.weight), $(e("حجم", "Volume"), "volume", g.volume)]),
      $(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", g.consumerFee),
      $(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", g.unitsRatio),
      me("div", { class: "pair" }, [$(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", g.taxRate), $(e("نرخ عوارض", "Duty rate"), "duty", g.dutyRate)]),
      me("div", { class: "pair" }, [k("active", e("فعال", "Active"), g.isActive), k("sellable", e("قابل فروش", "Sellable"), g.isSellable)]),
      me("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      me("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => me("section", { id: "products" }, [
    s.value ? me("p", { role: "status" }, s.value) : null,
    i.value ? y(i.value) : me(Eg, { rows: n.value, t: e, onRemove: d, onEdit: (p) => {
      s.value = "", location.hash = "products-edit-" + p.item.id;
    } })
  ]);
}
const Rg = "after", Mg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Og,
  placement: Rg
}, Symbol.toStringTag, { value: "Module" })), Ng = (e) => () => me(fi, { t: e, depth: 1, anchor: "provinces" }), jg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ng
}, Symbol.toStringTag, { value: "Module" })), Dg = ["id"], Lg = {
  key: 0,
  class: "subject-heading"
}, qg = ["src"], Fg = ["href"], Bg = { href: "#products" }, zg = {
  key: 1,
  role: "alert"
}, Wg = {
  key: 2,
  role: "status"
}, Hg = { class: "place-actions" }, Kg = { key: 4 }, Jg = {
  key: 0,
  role: "alert"
}, Gg = ["disabled"], jo = {
  __name: "ModerationGrid",
  props: ["kind", "t"],
  setup(e) {
    const t = e.kind === "reviews", l = "/checkout/api/" + (t ? "moderation" : "ratings/pending"), n = t ? e.t("بررسی دیدگاه‌ها", "Reviews") : e.t("بررسی امتیازها", "Ratings"), a = P([]), i = P(!1), s = P(""), o = P(""), d = P(), r = P(""), c = P(!1), h = P(), y = [
      { key: "title", label: e.t("محصول", "Product"), width: 210 },
      { key: "code", label: e.t("کد", "Code"), width: 110 },
      ...t ? [{ key: "author", label: e.t("مشتری", "Customer"), width: 150 }, { key: "text", label: e.t("دیدگاه", "Review"), width: 260 }, { key: "reply", label: e.t("پاسخ", "Reply"), width: 190 }] : [{ key: "score", label: e.t("امتیاز", "Rating"), width: 140 }]
    ];
    let p = 0;
    async function g() {
      var C, D;
      const [x, k] = location.hash.slice(1).split("?"), A = ++p;
      if (x !== e.kind) return;
      const O = o.value = new URLSearchParams(k).get("item") || "";
      i.value = !0, s.value = "", a.value = [], d.value = null;
      try {
        const R = await Ke(l + "?authors=1&item=" + encodeURIComponent(O)), L = t ? R.reviews : R, N = new Set(L.map((he) => t ? he.item : he.kind === "product" ? he.key : null).filter(Boolean));
        O && N.add(O);
        const _ = new URLSearchParams();
        for (const he of N) _.append("preview", he);
        const J = /* @__PURE__ */ new Map();
        if (_.size) {
          const he = await Ke("/api/v1/catalog/variants?" + _).catch(() => null);
          for (const pe of (he == null ? void 0 : he.rows) || []) J.set(pe.item.id, { title: pe.item.title, code: pe.item.code, photo: (D = (C = pe.images) == null ? void 0 : C[0]) == null ? void 0 : D.url });
        }
        if (A !== p) return;
        d.value = J.get(O), a.value = L.map((he, pe) => {
          var ge, re, H, ee;
          return { ...he, ...J.get(he.item || he.key) || { title: ((re = (ge = R.items) == null ? void 0 : ge[pe]) == null ? void 0 : re.name) || (he.kind === "seller" ? e.t("فروشگاه", "Store") : e.t("کالای خارج از دسترس", "Unavailable product")), code: ((ee = (H = R.items) == null ? void 0 : H[pe]) == null ? void 0 : ee.code) || "–" }, author: he.author || e.t("مشتری", "Customer"), score: "★".repeat(he.stars || 0) };
        }), O || window.dispatchEvent(new CustomEvent(e.kind + "-count", { detail: L.length }));
      } catch {
        A === p && (s.value = e.t("صف بررسی در دسترس نیست.", "Queue unavailable."));
      } finally {
        A === p && (i.value = !1);
      }
    }
    async function $(x, k) {
      if (!(i.value || k === !1 && !await Xt(e.t("این مورد رد شود؟", "Reject this entry?")))) {
        i.value = !0, s.value = "";
        try {
          await Ke(l + "/" + x.id, "put", k === void 0 ? { reply: r.value.trim() } : { approve: k }), c.value = !1, await g();
        } catch {
          s.value = e.t("تغییر ثبت نشد. دوباره تلاش کنید.", "Could not save.");
        } finally {
          i.value = !1;
        }
      }
    }
    return Vt(() => {
      window.addEventListener("hashchange", g), g();
    }), Ft(() => {
      p++, window.removeEventListener("hashchange", g);
    }), (x, k) => {
      var A, O, C;
      return u(), m("section", { id: e.kind }, [
        v("h2", null, f(z(n)), 1),
        o.value ? (u(), m("div", Lg, [
          (A = d.value) != null && A.photo ? (u(), m("img", {
            key: 0,
            src: d.value.photo,
            alt: "",
            width: "50",
            height: "50"
          }, null, 8, qg)) : T("", !0),
          v("strong", null, f((O = d.value) == null ? void 0 : O.title) + " · " + f((C = d.value) == null ? void 0 : C.code), 1),
          v("a", {
            href: "#" + e.kind
          }, f(e.t("همه", "All")), 9, Fg),
          v("a", Bg, f(e.t("بازگشت به کالاها", "Products")), 1)
        ])) : T("", !0),
        s.value && !c.value ? (u(), m("p", zg, f(s.value), 1)) : i.value ? (u(), m("p", Wg, f(e.t("در حال دریافت…", "Loading…")), 1)) : a.value.length ? (u(), ce(Il, {
          key: 3,
          columns: y,
          rows: a.value,
          title: z(n),
          "row-key": "id",
          "action-width": 145,
          features: { actions: !0, filters: !0 },
          locale: e.t("fa", "en"),
          views: ["table", "cards"],
          "image-key": "photo",
          "image-alt-key": "title"
        }, {
          actions: se(({ row: D }) => [
            v("div", Hg, [
              t ? (u(), ce(xt, {
                key: 0,
                icon: "reply",
                label: e.t("پاسخ", "Reply"),
                onClick: (R) => {
                  h.value = D, r.value = D.reply || "", c.value = !0;
                }
              }, null, 8, ["label", "onClick"])) : T("", !0),
              j(xt, {
                icon: "check",
                tone: "success",
                label: e.t("انتشار", "Publish"),
                onClick: (R) => $(D, !0)
              }, null, 8, ["label", "onClick"]),
              j(xt, {
                icon: "x",
                tone: "danger",
                label: e.t("رد", "Reject"),
                onClick: (R) => $(D, !1)
              }, null, 8, ["label", "onClick"])
            ])
          ]),
          _: 1
        }, 8, ["rows", "title", "locale"])) : (u(), m("p", Kg, f(e.t("موردی در انتظار بررسی نیست.", "Queue empty.")), 1)),
        t ? (u(), ce(qt, {
          key: 5,
          modelValue: c.value,
          "onUpdate:modelValue": k[2] || (k[2] = (D) => c.value = D),
          title: e.t("پاسخ به دیدگاه", "Reply to review")
        }, {
          default: se(() => {
            var D;
            return [
              v("form", {
                class: "reply-editor",
                onSubmit: k[1] || (k[1] = Le((R) => $(h.value), ["prevent"]))
              }, [
                v("blockquote", null, f((D = h.value) == null ? void 0 : D.text), 1),
                v("label", null, [
                  W(f(e.t("پاسخ تا زمان انتشار فقط برای نویسنده دیده می‌شود.", "Only the author sees this until publication.")), 1),
                  ke(v("textarea", {
                    required: "",
                    maxlength: "1000",
                    "onUpdate:modelValue": k[0] || (k[0] = (R) => r.value = R)
                  }, null, 512), [
                    [We, r.value]
                  ])
                ]),
                s.value ? (u(), m("p", Jg, f(s.value), 1)) : T("", !0),
                v("button", {
                  class: "add-action",
                  disabled: i.value || !r.value.trim()
                }, f(e.t("ثبت پاسخ", "Save reply")), 9, Gg)
              ], 32)
            ];
          }),
          _: 1
        }, 8, ["modelValue", "title"])) : T("", !0)
      ], 8, Dg);
    };
  }
}, Xg = {
  __name: "Ratings",
  props: ["t"],
  setup(e) {
    return (t, l) => (u(), ce(jo, {
      t: e.t,
      kind: "ratings"
    }, null, 8, ["t"]));
  }
}, Yg = (e) => () => me(Xg, { t: e }), Qg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Yg
}, Symbol.toStringTag, { value: "Module" })), Zg = It("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), _g = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Zg
}, Symbol.toStringTag, { value: "Module" })), eb = {
  __name: "Reviews",
  props: ["t"],
  setup(e) {
    return (t, l) => (u(), ce(jo, {
      t: e.t,
      kind: "reviews"
    }, null, 8, ["t"]));
  }
}, tb = (e) => () => me(eb, { t: e }), lb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: tb
}, Symbol.toStringTag, { value: "Module" })), ab = It("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), nb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ab
}, Symbol.toStringTag, { value: "Module" })), ib = {
  key: 0,
  class: "resource-bar"
}, sb = ["value", "disabled", "aria-label"], ob = ["value"], ub = ["disabled"], rb = {
  key: 1,
  class: "term-heading"
}, db = ["aria-label"], cb = {
  key: 2,
  role: "alert"
}, fb = {
  key: 3,
  role: "status"
}, vb = ["inert"], mb = { key: 0 }, hb = { value: "" }, yb = ["disabled", "value"], pb = {
  key: 1,
  class: "pair"
}, gb = {
  key: 0,
  class: "tax-asset"
}, bb = {
  key: 1,
  class: "tax-asset"
}, kb = ["value"], wb = { key: 0 }, Cb = { class: "term-actions" }, $b = {
  type: "submit",
  class: "add-action"
}, Sb = ["aria-pressed", "onClick"], xb = { key: 0 }, Vb = ["value"], Ib = { key: 0 }, Pb = { key: 1 }, Tb = ["value"], Ab = ["onUpdate:modelValue"], Ub = ["value"], Eb = ["onUpdate:modelValue", "inputmode"], Ob = /* @__PURE__ */ zl({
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
    ], n = P("category"), a = P([]), i = P([]), s = P(), o = P(""), d = P(!1), r = P(""), c = P(""), h = P(!1), y = P([]), p = P(), g = P(), $ = P(""), x = P(""), k = le(() => {
      const K = [];
      function S(I, b) {
        for (const w of I) {
          const X = b + w.name;
          K.push({ id: w.id, name: X }), S(w.children || [], X + " / ");
        }
      }
      return S(i.value, ""), K;
    }), A = le(() => a.value.filter((K) => K.kind === "brand")), O = le(() => a.value.filter((K) => K.kind === "attribute")), C = le(() => {
      const K = new Map(k.value.map((S) => [S.id, S.name]));
      return a.value.filter((S) => S.kind === n.value).map((S) => {
        var I;
        return {
          id: S.id,
          name: S.name,
          slug: S.slug,
          position: S.position,
          parent: K.get(S.parent || "") || e.t("ریشه", "Root"),
          type: ((I = l.find(([b]) => b === S.type)) == null ? void 0 : I[1]) || "—"
        };
      });
    }), D = le(() => [
      { key: "name", label: e.t("نام", "Name") },
      ...n.value === "category" ? [{ key: "parent", label: e.t("مسیر والد", "Parent path") }] : [],
      ...n.value === "attribute" ? [{ key: "type", label: e.t("نوع مقدار", "Value type") }] : [{ key: "slug", label: e.t("نامک", "Slug") }],
      { key: "position", label: e.t("ترتیب", "Position"), type: "number" }
    ]);
    function R(K) {
      var b;
      const S = new Map(a.value.map((w) => [w.id, w.parent])), I = /* @__PURE__ */ new Set();
      for (; K && !I.has(K); ) {
        if (K === ((b = s.value) == null ? void 0 : b.id)) return !0;
        I.add(K), K = S.get(K) || "";
      }
      return !1;
    }
    async function L(K, S = "GET", I) {
      const b = await fetch("/api/v1/catalog/" + K, {
        method: S,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(I),
        cache: "no-store"
      });
      if (!b.ok) throw b.status;
      if (b.status !== 204) return b.json();
    }
    async function N(K) {
      if (!d.value) {
        d.value = !0, r.value = "", c.value = "";
        try {
          await K();
        } catch (S) {
          c.value = S === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : S === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : S === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          d.value = !1;
        }
      }
    }
    async function _() {
      const K = await L("taxonomy");
      a.value = K.terms, i.value = K.tree, h.value = !0;
    }
    function J(K = "") {
      var I;
      const S = a.value.find((b) => b.id === K);
      s.value = S ? { ...S, parent: S.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: n.value,
        ...n.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((I = S == null ? void 0 : S.options) == null ? void 0 : I.join(`
`)) || "";
    }
    function he(K) {
      N(async () => {
        n.value = K, s.value = void 0, p.value = void 0, g.value = void 0, await _(), K === "group" && await re("");
      });
    }
    function pe() {
      N(async () => {
        const K = { ...s.value };
        K.kind === "attribute" && (K.options = K.type === "choice" ? o.value.split(/\r?\n/).map((S) => S.trim()).filter(Boolean) : []), await L(K.id ? "terms/" + K.id : "terms", K.id ? "PUT" : "POST", K), s.value = void 0, await _(), r.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function ge(K) {
      const S = a.value.find((I) => I.id === K);
      await Xt(e.t("حذف شود؟ ", "Delete? ") + S.name) && N(async () => {
        await L("terms/" + S.id, "DELETE", { revision: S.revision }), s.value = void 0, await _(), r.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function re(K) {
      const S = await L(
        "groups?" + (K ? "after=" + K + "&" : "") + "q=" + encodeURIComponent($.value)
      );
      y.value = S, x.value = K, p.value = void 0, g.value = void 0;
    }
    function H(K) {
      N(async () => {
        const S = await L("groups/" + K.id);
        p.value = K, g.value = S;
      });
    }
    function ee() {
      N(async () => {
        const K = g.value, S = Object.fromEntries(
          Object.entries(K.values).filter(([, I]) => I == null ? void 0 : I.trim())
        );
        await L("groups/" + p.value.id, "PUT", {
          ...K,
          values: S,
          primary: K.categories.length === 1 ? K.categories[0] : K.categories.length ? K.primary : ""
        }), K.revision++, r.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (K, S) => {
      var I, b;
      return u(), m("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: S[21] || (S[21] = (w) => {
          w.target.open && !h.value && he("category");
        })
      }, [
        v("summary", null, f(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        s.value ? (u(), m("div", rb, [
          v("strong", null, f(s.value.id ? e.t("ویرایش", "Edit") : e.t("افزودن", "Add")) + " · " + f((I = t.find((w) => w[0] === n.value)) == null ? void 0 : I[1]), 1),
          v("button", {
            class: "return-list",
            "aria-label": e.t("بازگشت به فهرست", "Back to list"),
            onClick: S[2] || (S[2] = (w) => s.value = void 0)
          }, [
            j(Fe, { name: "chevron-left" })
          ], 8, db)
        ])) : (u(), m("div", ib, [
          j(Ze, null, {
            default: se(() => [
              v("select", {
                class: "resource-list",
                value: n.value,
                disabled: d.value,
                "aria-label": e.t("نوع فهرست", "List type"),
                onChange: S[0] || (S[0] = (w) => he(w.target.value))
              }, [
                (u(), m(q, null, ie(t, ([w, X]) => v("option", {
                  key: w,
                  value: w
                }, f(X), 9, ob)), 64))
              ], 40, sb)
            ]),
            _: 1
          }),
          n.value !== "group" ? (u(), m("button", {
            key: 0,
            type: "button",
            class: "add-action",
            disabled: d.value,
            onClick: S[1] || (S[1] = (w) => J())
          }, [
            j(Fe, { name: "plus" }),
            W(f(e.t("افزودن", "Add")), 1)
          ], 8, ub)) : T("", !0)
        ])),
        c.value ? (u(), m("p", cb, f(c.value), 1)) : T("", !0),
        r.value ? (u(), m("p", fb, f(r.value), 1)) : T("", !0),
        h.value ? (u(), m("div", {
          key: 4,
          class: "tax-grid",
          inert: d.value
        }, [
          n.value !== "group" ? (u(), m(q, { key: 0 }, [
            s.value ? (u(), m("form", {
              key: s.value.id,
              class: "term-editor",
              onSubmit: Le(pe, ["prevent"])
            }, [
              j(_e, {
                modelValue: s.value.name,
                "onUpdate:modelValue": S[4] || (S[4] = (w) => s.value.name = w),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              j(_e, {
                modelValue: s.value.slug,
                "onUpdate:modelValue": S[5] || (S[5] = (w) => s.value.slug = w),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              j(_e, {
                modelValue: s.value.position,
                "onUpdate:modelValue": S[6] || (S[6] = (w) => s.value.position = w),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              n.value === "category" ? (u(), m("label", mb, [
                W(f(e.t("والد", "Parent")), 1),
                j(Ze, null, {
                  default: se(() => [
                    ke(v("select", {
                      "onUpdate:modelValue": S[7] || (S[7] = (w) => s.value.parent = w)
                    }, [
                      v("option", hb, f(e.t("ریشه", "Root")), 1),
                      (u(!0), m(q, null, ie(k.value, (w) => (u(), m("option", {
                        key: w.id,
                        disabled: R(w.id),
                        value: w.id
                      }, f(w.name), 9, yb))), 128))
                    ], 512), [
                      [it, s.value.parent]
                    ])
                  ]),
                  _: 1
                })
              ])) : T("", !0),
              n.value !== "attribute" ? (u(), m("div", pb, [
                j(_e, {
                  modelValue: s.value.image,
                  "onUpdate:modelValue": S[8] || (S[8] = (w) => s.value.image = w),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                j(_e, {
                  modelValue: s.value.icon,
                  "onUpdate:modelValue": S[9] || (S[9] = (w) => s.value.icon = w),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                j(Wa, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: S[10] || (S[10] = (w) => {
                    s.value && (s.value.image = w);
                  })
                }, null, 8, ["t", "label"]),
                j(Wa, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: S[11] || (S[11] = (w) => {
                    s.value && (s.value.icon = w);
                  })
                }, null, 8, ["t", "label"]),
                s.value.image ? (u(), m("small", gb, "media/taxonomy/" + f(s.value.image) + ".webp", 1)) : T("", !0),
                s.value.icon ? (u(), m("small", bb, "media/icons/" + f(s.value.icon) + ".webp", 1)) : T("", !0)
              ])) : (u(), m(q, { key: 2 }, [
                v("label", null, [
                  W(f(e.t("نوع مقدار", "Value type")), 1),
                  j(Ze, null, {
                    default: se(() => [
                      ke(v("select", {
                        "onUpdate:modelValue": S[12] || (S[12] = (w) => s.value.type = w)
                      }, [
                        (u(), m(q, null, ie(l, ([w, X]) => v("option", {
                          key: w,
                          value: w
                        }, f(X), 9, kb)), 64))
                      ], 512), [
                        [it, s.value.type]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                s.value.type === "choice" ? (u(), m("label", wb, [
                  W(f(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                  ke(v("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": S[13] || (S[13] = (w) => o.value = w)
                  }, null, 512), [
                    [We, o.value]
                  ])
                ])) : T("", !0)
              ], 64)),
              v("div", Cb, [
                v("button", $b, [
                  j(Fe, { name: "check" }),
                  W(f(e.t("ذخیره", "Save")), 1)
                ])
              ])
            ], 32)) : (u(), ce(Il, {
              key: n.value,
              columns: D.value,
              rows: C.value,
              title: (b = t.find((w) => w[0] === n.value)) == null ? void 0 : b[1],
              "row-key": "id",
              views: ["table", "cards"],
              features: { actions: !0, filters: !0 },
              locale: e.t("fa", "en"),
              onOpen: S[3] || (S[3] = (w) => J(w.id))
            }, {
              actions: se(({ row: w }) => [
                j(xt, {
                  icon: "pencil",
                  label: e.t("ویرایش", "Edit"),
                  onClick: (X) => J(w.id)
                }, null, 8, ["label", "onClick"]),
                j(xt, {
                  icon: "trash",
                  tone: "danger",
                  label: e.t("حذف", "Delete"),
                  onClick: (X) => ge(w.id)
                }, null, 8, ["label", "onClick"])
              ]),
              _: 1
            }, 8, ["columns", "rows", "title", "locale"]))
          ], 64)) : (u(), m(q, { key: 1 }, [
            v("div", null, [
              v("form", {
                class: "tax-search",
                onSubmit: S[15] || (S[15] = Le((w) => N(() => re("")), ["prevent"]))
              }, [
                j(_e, {
                  modelValue: $.value,
                  "onUpdate:modelValue": S[14] || (S[14] = (w) => $.value = w),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                v("button", null, f(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              v("ul", null, [
                (u(!0), m(q, null, ie(y.value, (w) => {
                  var X;
                  return u(), m("li", {
                    key: w.id
                  }, [
                    v("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": w.id === ((X = p.value) == null ? void 0 : X.id),
                      onClick: (je) => H(w)
                    }, f(w.name) + " · " + f(w.id), 9, Sb)
                  ]);
                }), 128))
              ]),
              y.value.length ? T("", !0) : (u(), m("p", xb, f(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              x.value ? (u(), m("button", {
                key: 1,
                class: "link",
                onClick: S[16] || (S[16] = (w) => N(() => re("")))
              }, f(e.t("از ابتدا", "First page")), 1)) : T("", !0),
              y.value.length === 50 ? (u(), m("button", {
                key: 2,
                onClick: S[17] || (S[17] = (w) => N(() => re(y.value.at(-1).id)))
              }, f(e.t("ادامه", "More")), 1)) : T("", !0)
            ]),
            g.value && p.value ? (u(), m("form", {
              key: 0,
              onSubmit: Le(ee, ["prevent"])
            }, [
              v("h2", null, f(p.value.name), 1),
              v("label", null, [
                W(f(e.t("برند", "Brand")), 1),
                j(Ze, null, {
                  default: se(() => [
                    ke(v("select", {
                      "onUpdate:modelValue": S[18] || (S[18] = (w) => g.value.brand = w)
                    }, [
                      S[22] || (S[22] = v("option", { value: "" }, "—", -1)),
                      (u(!0), m(q, null, ie(A.value, (w) => (u(), m("option", {
                        key: w.id,
                        value: w.id
                      }, f(w.name), 9, Vb))), 128))
                    ], 512), [
                      [it, g.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              k.value.length ? (u(), m("fieldset", Ib, [
                v("legend", null, f(e.t("دسته‌ها", "Categories")), 1),
                (u(!0), m(q, null, ie(k.value, (w) => (u(), ce(fl, {
                  key: w.id,
                  value: w.id,
                  modelValue: g.value.categories,
                  "onUpdate:modelValue": S[19] || (S[19] = (X) => g.value.categories = X)
                }, {
                  default: se(() => [
                    W(f(w.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : T("", !0),
              g.value.categories.length > 1 ? (u(), m("label", Pb, [
                W(f(e.t("دستهٔ اصلی", "Primary category")), 1),
                j(Ze, null, {
                  default: se(() => [
                    ke(v("select", {
                      required: "",
                      "onUpdate:modelValue": S[20] || (S[20] = (w) => g.value.primary = w)
                    }, [
                      (u(!0), m(q, null, ie(k.value.filter(
                        (w) => g.value.categories.includes(w.id)
                      ), (w) => (u(), m("option", {
                        key: w.id,
                        value: w.id
                      }, f(w.name), 9, Tb))), 128))
                    ], 512), [
                      [it, g.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : T("", !0),
              (u(!0), m(q, null, ie(O.value, (w) => (u(), m("label", {
                key: w.id
              }, [
                W(f(w.name) + " ", 1),
                w.type === "choice" || w.type === "boolean" ? (u(), ce(Ze, { key: 0 }, {
                  default: se(() => [
                    ke(v("select", {
                      "onUpdate:modelValue": (X) => g.value.values[w.id] = X
                    }, [
                      S[23] || (S[23] = v("option", { value: "" }, "—", -1)),
                      (u(!0), m(q, null, ie(w.type === "choice" ? w.options : ["true", "false"], (X) => (u(), m("option", {
                        key: X,
                        value: X
                      }, f(w.type === "boolean" ? X === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : X), 9, Ub))), 128))
                    ], 8, Ab), [
                      [it, g.value.values[w.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : ke((u(), m("input", {
                  key: 1,
                  "onUpdate:modelValue": (X) => g.value.values[w.id] = X,
                  inputmode: w.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, Eb)), [
                  [We, g.value.values[w.id]]
                ])
              ]))), 128)),
              v("button", null, f(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
            ], 32)) : T("", !0)
          ], 64))
        ], 8, vb)) : T("", !0)
      ], 32);
    };
  }
}), Rb = (e) => () => me(Ob, { t: e }), Mb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Rb
}, Symbol.toStringTag, { value: "Module" })), Nb = It("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), jb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Nb
}, Symbol.toStringTag, { value: "Module" })), Db = { class: "home-editor" }, Lb = ["disabled"], qb = ["onUpdate:modelValue"], Fb = ["onUpdate:modelValue"], Bb = { key: 0 }, zb = ["onUpdate:modelValue", "required"], Wb = { value: "" }, Hb = ["value"], Kb = ["value"], Jb = ["disabled", "onClick"], Gb = ["disabled", "onClick"], Xb = ["onClick"], Yb = ["disabled", "onClick"], Qb = ["onClick"], Zb = ["value"], _b = ["disabled"], e1 = { role: "status" }, t1 = ["disabled"], ns = "/api/v1/themes/home", l1 = /* @__PURE__ */ zl({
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
    }, l = P(), n = P([]), a = P("banner"), i = P(""), s = P(!1);
    async function o() {
      s.value = !0;
      try {
        const [c, h] = await Promise.all([
          fetch(ns),
          fetch("/api/v1/content")
        ]);
        if (!c.ok || !h.ok) throw Error();
        l.value = await c.json(), n.value = await h.json(), i.value = "";
      } catch {
        i.value = e.t("دریافت بخش‌ها ممکن نشد.", "Could not load sections.");
      } finally {
        s.value = !1;
      }
    }
    async function d() {
      s.value = !0;
      try {
        const c = await fetch(ns, {
          method: "PUT",
          headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
          body: JSON.stringify(l.value)
        });
        if (c.status === 409) {
          i.value = e.t(
            "نسخه تغییر کرده است. ابتدا بازخوانی کنید.",
            "Layout changed. Reload first."
          );
          return;
        }
        if (!c.ok || !l.value) throw Error();
        l.value.revision++, i.value = e.t("چیدمان منتشر شد.", "Layout published.");
      } catch {
        i.value = e.t("تنظیمات ذخیره نشد.", "Could not save layout.");
      } finally {
        s.value = !1;
      }
    }
    function r(c, h) {
      const y = l.value.sections;
      y.splice(c + h, 0, y.splice(c, 1)[0]);
    }
    return Vt(o), (c, h) => (u(), m("details", Db, [
      v("summary", null, f(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      v("p", null, f(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      l.value ? (u(), m("form", {
        key: 0,
        onSubmit: Le(d, ["prevent"])
      }, [
        v("fieldset", { disabled: s.value }, [
          (u(!0), m(q, null, ie(l.value.sections, (y, p) => (u(), m("div", {
            key: p,
            class: "section-row"
          }, [
            v("strong", null, f(p + 1) + " · " + f(t[y.kind]), 1),
            v("label", null, [
              W(f(e.t("عنوان دلخواه", "Heading")), 1),
              ke(v("input", {
                "onUpdate:modelValue": (g) => y.heading = g,
                maxlength: "90"
              }, null, 8, qb), [
                [We, y.heading]
              ])
            ]),
            v("label", null, [
              W(f(y.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              ke(v("input", {
                type: "number",
                "onUpdate:modelValue": (g) => y.limit = g,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, Fb), [
                [
                  We,
                  y.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(y.kind) ? (u(), m("label", Bb, [
              W(f(e.t("منبع", "Source")) + " ", 1),
              j(Ze, null, {
                default: se(() => [
                  ke(v("select", {
                    "onUpdate:modelValue": (g) => y.target = g,
                    required: y.kind === "showcase"
                  }, [
                    v("option", Wb, f(y.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (u(!0), m(q, null, ie(n.value.filter(
                      (g) => g.kind === (y.kind === "showcase" ? "collection" : y.kind)
                    ), (g) => (u(), m("option", {
                      key: g.id,
                      value: g.id
                    }, f(g.title), 9, Hb))), 128)),
                    y.target && !n.value.some((g) => g.id === y.target) ? (u(), m("option", {
                      key: 0,
                      value: y.target,
                      disabled: ""
                    }, f(e.t("حذف شده", "Deleted")), 9, Kb)) : T("", !0)
                  ], 8, zb), [
                    [it, y.target]
                  ])
                ]),
                _: 2
              }, 1024)
            ])) : T("", !0),
            v("nav", null, [
              v("button", {
                class: "link",
                type: "button",
                disabled: !p,
                onClick: (g) => r(p, -1)
              }, f(e.t("بالاتر", "Up")), 9, Jb),
              v("button", {
                class: "link",
                type: "button",
                disabled: p === l.value.sections.length - 1,
                onClick: (g) => r(p, 1)
              }, f(e.t("پایین‌تر", "Down")), 9, Gb),
              y.kind !== "products" ? (u(), m(q, { key: 0 }, [
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (g) => y.hidden = !y.hidden
                }, f(y.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, Xb),
                v("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (g) => l.value.sections.splice(p + 1, 0, { ...y })
                }, f(e.t("تکثیر", "Duplicate")), 9, Yb),
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (g) => l.value.sections.splice(p, 1)
                }, f(e.t("حذف", "Delete")), 9, Qb)
              ], 64)) : T("", !0)
            ])
          ]))), 128)),
          v("label", null, [
            W(f(e.t("بخش جدید", "New section")), 1),
            j(Ze, null, {
              default: se(() => [
                ke(v("select", {
                  "onUpdate:modelValue": h[0] || (h[0] = (y) => a.value = y)
                }, [
                  (u(!0), m(q, null, ie(Object.keys(t).filter((y) => y !== "products"), (y) => (u(), m("option", {
                    key: y,
                    value: y
                  }, f(t[y]), 9, Zb))), 128))
                ], 512), [
                  [it, a.value]
                ])
              ]),
              _: 1
            })
          ]),
          v("nav", null, [
            v("button", {
              type: "button",
              class: "link",
              disabled: l.value.sections.length >= 16,
              onClick: h[1] || (h[1] = (y) => l.value.sections.push({
                kind: a.value,
                heading: "",
                hidden: !1,
                limit: 1,
                target: ""
              }))
            }, f(e.t("افزودن بخش", "Add section")), 9, _b),
            v("button", null, f(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, Lb)
      ], 32)) : T("", !0),
      v("p", e1, f(i.value), 1),
      v("button", {
        type: "button",
        disabled: s.value,
        class: "link",
        onClick: o
      }, f(e.t("بازخوانی", "Reload")), 9, t1)
    ]));
  }
}), a1 = { class: "theme-panel" }, n1 = ["disabled"], i1 = { role: "status" }, s1 = { key: 0 }, o1 = ["href"], u1 = ["disabled"], r1 = ["disabled", "onClick"], is = "/api/v1/themes", d1 = /* @__PURE__ */ zl({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = P(), l = P(!1), n = P(""), a = P(), i = le(() => {
      var r;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((r = t.value) == null ? void 0 : r.themes) ?? []
      ];
    });
    async function s() {
      const r = await fetch(is);
      if (!r.ok) throw Error();
      t.value = await r.json();
    }
    async function o(r, c) {
      var h;
      if (!l.value) {
        l.value = !0, n.value = "";
        try {
          if (r !== void 0) {
            const y = await fetch(is + r, {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": c ? "application/zip" : "application/json"
              },
              body: c ?? JSON.stringify({ revision: (h = t.value) == null ? void 0 : h.revision })
            });
            if (y.status === 409)
              n.value = c ? e.t("این نسخه قبلاً نصب شده است.", "Already installed.") : e.t(
                "وضعیت تغییر کرده است. دوباره بررسی کنید.",
                "State changed. Review again."
              );
            else if (y.status === 400 || y.status === 413)
              n.value = e.t(
                "ساختار یا اندازهٔ بسته مجاز نیست.",
                "Invalid archive or size."
              );
            else if (y.ok) n.value = c ? e.t(
              "نصب شد. قالب فعال تغییری نکرد.",
              "Installed. Active theme unchanged."
            ) : e.t("قالب فروشگاه تغییر کرد.", "Storefront theme changed."), c && a.value && (a.value = void 0);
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
    function d() {
      const r = a.value;
      r && o("", r);
    }
    return Vt(() => o()), (r, c) => (u(), m("div", a1, [
      j(l1, { t: e.t }, null, 8, ["t"]),
      v("form", {
        onSubmit: Le(d, ["prevent"])
      }, [
        j(ci, {
          modelValue: a.value,
          "onUpdate:modelValue": c[0] || (c[0] = (h) => a.value = h),
          disabled: l.value,
          accept: ".zip",
          limit: 262144,
          label: e.t("قالب ZIP معتبر تا ۲۵۶ کیلوبایت", "Trusted ZIP up to 256 KiB")
        }, null, 8, ["modelValue", "disabled", "label"]),
        v("button", {
          class: "add-action",
          disabled: l.value || !a.value
        }, f(e.t("نصب قالب", "Install theme")), 9, n1)
      ], 32),
      v("p", i1, f(n.value), 1),
      t.value ? (u(!0), m(q, { key: 0 }, ie(i.value, (h) => (u(), m("div", {
        class: "theme-version",
        key: h.id
      }, [
        v("strong", null, [
          v("bdi", null, f(h.name), 1),
          c[3] || (c[3] = W()),
          v("bdi", null, f(h.version), 1)
        ]),
        t.value.active === h.id ? (u(), m("small", s1, f(e.t("فعال", "Active")), 1)) : T("", !0),
        v("a", {
          href: "/?theme_preview=" + h.id,
          target: "_blank",
          rel: "noopener"
        }, f(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, o1),
        t.value.previous === h.id ? (u(), m("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: c[1] || (c[1] = (y) => o("/rollback"))
        }, f(e.t("بازگشت به این نسخه", "Restore this version")), 9, u1)) : t.value.active !== h.id ? (u(), m("button", {
          key: 2,
          disabled: l.value,
          onClick: (y) => o("/" + h.id + "/activate")
        }, f(e.t("فعال‌سازی", "Activate")), 9, r1)) : T("", !0)
      ]))), 128)) : l.value ? T("", !0) : (u(), m("button", {
        key: 1,
        onClick: c[2] || (c[2] = (h) => o())
      }, f(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), c1 = (e) => {
  const t = P(!1);
  return () => me("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    me("summary", e("قالب فروشگاه", "Themes")),
    t.value ? me(d1, { t: e }) : null
  ]);
}, f1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: c1
}, Symbol.toStringTag, { value: "Module" })), v1 = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": Ny, "./pages/cities.ts": By, "./pages/connections.ts": Wy, "./pages/content.ts": sg, "./pages/coupons.ts": ug, "./pages/customers.ts": dg, "./pages/inventory.ts": fg, "./pages/invoices.ts": mg, "./pages/library.ts": yg, "./pages/licenses.ts": gg, "./pages/locations.ts": kg, "./pages/messages.ts": Cg, "./pages/navigation.ts": Sg, "./pages/orders.ts": Vg, "./pages/payments.ts": Pg, "./pages/popular.ts": Ag, "./pages/products.ts": Mg, "./pages/provinces.ts": jg, "./pages/ratings.ts": Qg, "./pages/referrals.ts": _g, "./pages/reviews.ts": lb, "./pages/support.ts": nb, "./pages/taxonomy.ts": Mb, "./pages/team.ts": jb, "./pages/themes.ts": f1 });
function m1(e, t) {
  var s, o;
  const l = ((o = (s = document.getElementById("app")) == null ? void 0 : s.dataset.grants) == null ? void 0 : o.split(" ")) || [], n = {
    taxonomy: ["catalog", "طبقه‌بندی", "Taxonomy", "/api/v1/catalog/taxonomy"],
    products: ["catalog", "محصولات", "Products", "/api/v1/catalog/variants"],
    locations: ["customer", "کشورها", "Countries", "/v1/api/Country/Paged"],
    provinces: ["customer", "استان‌ها", "Provinces", "/v1/api/Province/Paged"],
    cities: ["customer", "شهرها", "Cities", "/v1/api/City/Paged"],
    library: ["media", "کتابخانه", "Library", "/api/v1/media"],
    content: ["content", "محتوا", "Content", "/api/v1/content"],
    navigation: ["navigation", "منوها", "Navigation", "/api/v1/navigation"],
    reviews: ["reviews", "دیدگاه‌ها", "Reviews", "/checkout/api/moderation"],
    ratings: ["ratings", "امتیازها", "Ratings", "/checkout/api/ratings/pending"]
  }, a = [], i = [];
  for (const d of e) {
    const r = v1["./pages/" + d + ".ts"];
    if (!r) continue;
    const c = r.placement === "after" ? i : a, h = n[d];
    h && !l.includes("owner") && !l.includes(h[0] + ".write") ? c.push(It(h[0], d, h[1], h[2], h[3])(t)) : c.push(r.default(t));
  }
  return { before: a, after: i };
}
const h1 = { class: "dash-title" }, y1 = {
  key: 0,
  role: "status"
}, p1 = {
  key: 0,
  href: "#orders"
}, g1 = { class: "metrics" }, b1 = ["href"], k1 = { class: "plots" }, w1 = { class: "order-amounts" }, C1 = { class: "amount-heading" }, $1 = { id: "amount-title" }, S1 = {
  class: "amount-caption",
  "aria-live": "polite"
}, x1 = { class: "amount-plot" }, V1 = {
  class: "amount-scale",
  "aria-hidden": "true"
}, I1 = { key: 0 }, P1 = { key: 1 }, T1 = {
  class: "amount-bars",
  role: "group",
  "aria-labelledby": "amount-title"
}, A1 = ["aria-label", "aria-pressed", "tabindex", "onClick", "onKeydown"], U1 = { class: "ring" }, E1 = {
  "aria-hidden": "true",
  viewBox: "0 0 100 100"
}, O1 = ["stroke-dasharray"], R1 = { class: "order-key" }, M1 = { class: "latest" }, N1 = ["onClick", "aria-label"], j1 = { key: 1 }, D1 = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, l = P(), n = P(!1), a = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", s = (C) => a.format(C / (i ? 10 : 1)) + " " + (i ? e.t("تومان", "Toman") : e.t("ریال", "Rial")), o = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), d = le(() => {
      var C;
      return ((C = l.value) == null ? void 0 : C.items) || [];
    }), r = le(() => d.value.filter((C) => C.closed).length), c = new Intl.NumberFormat(document.documentElement.lang, { style: "percent", maximumFractionDigits: 1 }), h = le(() => l.value.totalCount > d.value.length), y = le(() => [
      [
        "shopping-bag",
        e.t("کل سفارش‌ها", "All orders"),
        a.format(l.value.totalCount)
      ],
      [
        "wallet",
        h.value ? e.t("مبلغ سفارش‌های اخیر", "Recent order total") : e.t("مبلغ سفارش‌ها", "Order total"),
        s(d.value.reduce((C, D) => C + (D.netPrice ?? D.price), 0))
      ],
      [
        "package",
        h.value ? e.t("باز از سفارش‌های اخیر", "Recent open orders") : e.t("سفارش باز", "Open orders"),
        a.format(d.value.length - r.value)
      ],
      [
        "badge-check",
        h.value ? e.t("بسته از سفارش‌های اخیر", "Recent closed orders") : e.t("سفارش بسته", "Closed orders"),
        a.format(r.value)
      ]
    ]), p = P(0), g = (C) => C.netPrice ?? C.price, $ = le(() => Math.max(0, ...d.value.map(g)));
    function x(C, D) {
      return [
        C.number || e.t("سفارش", "Order") + " " + a.format(D + 1),
        o.format(new Date(C.date)),
        s(g(C))
      ].join(" · ");
    }
    function k(C, D) {
      const R = { Home: 0, End: d.value.length - 1 }, L = C.currentTarget.matches(":dir(rtl)");
      R.ArrowRight = D + (L ? -1 : 1), R.ArrowLeft = D + (L ? 1 : -1), Object.hasOwn(R, C.key) && (C.preventDefault(), p.value = Math.max(0, Math.min(d.value.length - 1, R[C.key])), C.currentTarget.parentElement.children[p.value].focus());
    }
    function A(C) {
      var D;
      location.hash = "orders", (D = document.getElementById("orders")) == null || D.dispatchEvent(new CustomEvent("record", {
        detail: { path: "/v1/api/Order/{id}", key: "id", value: C }
      }));
    }
    async function O() {
      n.value = !1;
      try {
        l.value = await Ke("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        n.value = !0;
      }
    }
    return Vt(() => {
      e.pages.has("orders") && O();
    }), (C, D) => (u(), m(q, null, [
      v("div", h1, [
        v("div", null, [
          v("h1", null, [
            W(f(e.t("پیشخوان", "Overview")), 1),
            z(t) ? (u(), m(q, { key: 0 }, [
              D[0] || (D[0] = W(" · ", -1)),
              v("bdi", null, f(z(t)), 1)
            ], 64)) : T("", !0)
          ]),
          e.pages.has("orders") ? (u(), m("small", y1, [
            n.value ? (u(), m(q, { key: 0 }, [
              W(f(e.t("دریافت سفارش‌ها ناموفق بود.", "Could not load orders.")), 1)
            ], 64)) : l.value ? d.value.length && h.value ? (u(), m(q, { key: 2 }, [
              W(f(e.t("مبنای مبلغ و وضعیت", "Amount and status cover")) + " " + f(z(a).format(d.value.length)) + " " + f(e.t("سفارش اخیر از", "latest orders of")) + " " + f(z(a).format(l.value.totalCount)), 1)
            ], 64)) : d.value.length ? (u(), m(q, { key: 3 }, [
              W(f(e.t("گزارش همهٔ سفارش‌ها", "Report covers all orders")), 1)
            ], 64)) : T("", !0) : (u(), m(q, { key: 1 }, [
              W(f(e.t("در حال دریافت سفارش‌ها…", "Loading orders…")), 1)
            ], 64))
          ])) : T("", !0)
        ]),
        e.pages.has("orders") ? (u(), m("a", p1, [
          W(f(e.t("مدیریت سفارش‌ها", "Manage orders")), 1),
          j(Fe, {
            name: "chevron-left",
            size: 16
          })
        ])) : T("", !0)
      ]),
      n.value ? (u(), m("button", {
        key: 0,
        class: "dash-retry",
        onClick: O
      }, f(e.t("تلاش دوباره", "Retry")), 1)) : l.value ? (u(), m(q, { key: 1 }, [
        v("div", g1, [
          (u(!0), m(q, null, ie(y.value, ([R, L, N]) => (u(), m("article", { key: R }, [
            (u(), m("svg", null, [
              v("use", {
                href: "/assets/navigation.svg#" + R
              }, null, 8, b1)
            ])),
            v("span", null, f(L), 1),
            v("strong", null, [
              v("bdi", null, f(N), 1)
            ])
          ]))), 128))
        ]),
        d.value.length ? (u(), m(q, { key: 0 }, [
          v("div", k1, [
            v("article", w1, [
              v("div", C1, [
                v("h2", $1, f(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
                v("strong", null, f(s(g(d.value[p.value]))), 1)
              ]),
              v("div", S1, [
                v("bdi", null, f(d.value[p.value].number || e.t("سفارش", "Order") + " " + z(a).format(p.value + 1)), 1),
                W(" · " + f(z(o).format(new Date(d.value[p.value].date))) + " · " + f(e.t("از جدید به قدیم", "Newest first")), 1)
              ]),
              v("div", x1, [
                v("div", V1, [
                  v("span", null, f(z(a).format($.value / (i ? 10 : 1))), 1),
                  $.value ? (u(), m("span", I1, f(z(a).format($.value / (i ? 20 : 2))), 1)) : T("", !0),
                  $.value ? (u(), m("span", P1, f(z(a).format(0)), 1)) : T("", !0)
                ]),
                v("div", T1, [
                  (u(!0), m(q, null, ie(d.value, (R, L) => (u(), m("button", {
                    key: R.id,
                    type: "button",
                    "aria-label": x(R, L),
                    "aria-pressed": L === p.value,
                    tabindex: L === p.value ? 0 : -1,
                    onClick: (N) => p.value = L,
                    onKeydown: (N) => k(N, L)
                  }, [
                    v("span", {
                      style: rl({ height: ($.value ? g(R) * 100 / $.value : 0) + "%" })
                    }, null, 4),
                    v("small", null, f(z(a).format(L + 1)), 1)
                  ], 40, A1))), 128))
                ])
              ])
            ]),
            v("article", null, [
              v("h2", null, f(e.t("وضعیت سفارش‌ها", "Order breakdown")), 1),
              v("div", U1, [
                (u(), m("svg", E1, [
                  D[1] || (D[1] = v("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    stroke: "var(--secondary,#cb6484)"
                  }, null, -1)),
                  v("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    pathLength: "100",
                    "stroke-dasharray": r.value * 100 / d.value.length + " 100",
                    stroke: "var(--accent)"
                  }, null, 8, O1)
                ])),
                v("b", null, [
                  W(f(z(a).format(d.value.length)) + " ", 1),
                  v("small", null, f(e.t("سفارش", "orders")), 1)
                ])
              ]),
              v("dl", R1, [
                (u(!0), m(q, null, ie([d.value.length - r.value, r.value], (R, L) => (u(), m("div", { key: L }, [
                  v("dt", null, f(L ? e.t("بسته", "Closed") : e.t("باز", "Open")), 1),
                  v("dd", null, [
                    W(f(z(a).format(R)) + " ", 1),
                    v("bdi", null, "(" + f(z(c).format(R / d.value.length)) + ")", 1)
                  ])
                ]))), 128))
              ])
            ])
          ]),
          v("article", M1, [
            v("h2", null, f(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            v("table", null, [
              v("thead", null, [
                v("tr", null, [
                  (u(!0), m(q, null, ie([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (R) => (u(), m("th", { key: R }, f(R), 1))), 128))
                ])
              ]),
              v("tbody", null, [
                (u(!0), m(q, null, ie(d.value.slice(0, 6), (R, L) => (u(), m("tr", {
                  key: R.id
                }, [
                  v("td", null, [
                    v("button", {
                      type: "button",
                      class: "order-link",
                      onClick: (N) => A(R.id),
                      "aria-label": x(R, L)
                    }, [
                      v("bdi", null, f(R.number || e.t("سفارش", "Order") + " " + z(a).format(L + 1)), 1),
                      j(Fe, {
                        name: "chevron-left",
                        size: 14
                      })
                    ], 8, N1)
                  ]),
                  v("td", null, f(z(o).format(new Date(R.date))), 1),
                  v("td", null, f(s(R.netPrice ?? R.price)), 1),
                  v("td", null, [
                    v("span", {
                      class: nt({ closed: R.closed })
                    }, f(R.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 3)
                  ])
                ]))), 128))
              ])
            ])
          ])
        ], 64)) : (u(), m("article", j1, f(e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")), 1))
      ], 64)) : T("", !0)
    ], 64));
  }
}, { mode: vi, unit: L1, name: q1 } = document.body.dataset, bl = vi === "setup", At = vi === "admin", Ha = P(document.documentElement.lang), Ie = (e, t) => Ha.value === "fa" ? e : t, ta = P(""), Ka = P(!1), mi = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), kl = P([mi()]), Ja = P(L1 || "IRT");
function Qt(e, t, l = "text", n = {}) {
  return me("label", [e, me("input", { name: t, type: l, required: !0, ...n })]);
}
async function ss(e, t) {
  var l;
  Ka.value = !0, ta.value = "";
  try {
    const n = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (n.ok) {
      e.includes("products") ? (kl.value = [mi()], (l = document.querySelector(".create-product")) == null || l.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign("/admin");
      return;
    }
    if (At && n.status === 401) {
      location.reload();
      return;
    }
    ta.value = n.status === 429 ? Ie("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : At ? Ie("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : Ie("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    ta.value = Ie("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    Ka.value = !1;
  }
}
function F1(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (At) {
    const l = kl.value.map((n, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (Ja.value === "IRT" ? 10 : 1) }));
    return ss("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  ss(bl ? "/setup" : "/login", Object.fromEntries(t));
}
function Cn(e, t, l, n, a) {
  return me("label", [e, me("select", { name: t, value: n, onChange: (i) => a(i.target.value) }, l.map(([i, s]) => me("option", { value: i }, s)))]);
}
const B1 = () => Ja.value === "IRT" ? Ie("تومان", "Toman") : Ie("ریال", "Rial"), z1 = document.querySelector("#workspace-search");
var os, us;
const wl = new Set((us = (os = document.getElementById("app")) == null ? void 0 : os.dataset.pages) == null ? void 0 : us.trim().split(/\s+/));
var rs, ds;
const Ga = ((ds = (rs = document.getElementById("app")) == null ? void 0 : rs.dataset.grants) == null ? void 0 : ds.split(" ")) || [], W1 = Ga.includes("owner") || Ga.includes("catalog.write");
function Do(e, t = e) {
  const l = [...t.querySelectorAll("article")], n = new Map(l.map((s) => [s.id, s.querySelector("h2").textContent])), a = l.map((s) => {
    var c;
    const o = [...s.querySelectorAll("a")].map((h) => ({ href: h.getAttribute("href"), text: h.textContent })), d = o.filter((h) => h.href.startsWith("/admin#")), r = o.filter((h) => !d.includes(h));
    return {
      id: s.id,
      name: n.get(s.id),
      guide: s.querySelector("p").textContent,
      requires: ((c = s.dataset.requires) == null ? void 0 : c.trim().split(/\s+/).filter(Boolean).map((h) => n.get(h) || h).join("، ")) || "—",
      pages: d.map((h) => h.text).join(" "),
      docs: r.map((h) => h.text).join(" "),
      controls: d,
      references: r
    };
  }), i = Dl(uv, { rows: a, t: Ie });
  i.config.idPrefix = "registry", i.mount(e);
}
vi === "guides" ? Do(document.querySelector(".module-index")) : Dl({ setup() {
  const e = m1(wl, Ie);
  return () => [...e.before.map((t) => t()), At && (!wl.has("products") || !W1) ? null : me("form", { id: At ? "products-new" : void 0, class: At ? "create-product" : "access-form", onSubmit: F1 }, [
    me("small", bl ? "CARVANAK   /   01" : q1),
    me("h1", At ? Ie("افزودن کالا", "New product") : bl ? Ie("فروشگاه‌تان را بسازید", "Create your store") : Ie("ورود مدیر", "Admin sign in")),
    ...bl ? [
      Cn(Ie("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], Ha.value, (t) => {
        Ha.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      Qt(Ie("نام فروشگاه", "Store name"), "Name"),
      me("div", { class: "pair" }, [Cn(Ie("نوع فروشگاه", "Store type"), "Kind", [["physical", Ie("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), Cn(Ie("واحد نمایش", "Display currency"), "Unit", [["IRT", Ie("تومان", "Toman")], ["IRR", Ie("ریال", "Rial")]], Ja.value, (t) => Ja.value = t)]),
      Qt(Ie("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...At ? [
      me("a", { href: "#products" }, Ie("بازگشت به کالاها", "Back to products")),
      Qt(Ie("نام کالا", "Product name"), "Name"),
      ...kl.value.map((t, l) => me("fieldset", { key: l }, [
        me("legend", Ie("قلم ", "Item ") + (l + 1)),
        me("div", { class: "pair" }, [Qt(Ie("رنگ", "Color"), "color" + l, "text", { required: !1 }), Qt(Ie("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        me("div", { class: "pair" }, [Qt(Ie("قیمت", "Price") + " (" + B1() + ")", "price" + l, "number", { min: 1 }), Qt(Ie("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      me("button", { type: "button", class: "link", disabled: kl.value.length >= 100, onClick: () => kl.value.push(mi()) }, Ie("+ افزودن تنوع", "+ Add variant")),
      kl.value.length > 1 ? me("button", { type: "button", class: "link", onClick: () => kl.value.pop() }, Ie("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Qt(Ie("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), Qt(bl ? Ie("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : Ie("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: bl ? "new-password" : "current-password" })],
    ta.value ? me("span", { role: "alert" }, ta.value) : null,
    me("button", { disabled: Ka.value }, Ka.value ? "…" : At ? Ie("انتشار کالا", "Publish product") : bl ? Ie("ساخت فروشگاه", "Create store") : Ie("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function Fn() {
  const e = location.hash.slice(1);
  if (!At || !wl.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
At && (Fn(), window.addEventListener("hashchange", Fn));
var cs, fs;
if (At) {
  let e = function() {
    document.body.classList.toggle("nav-small", !k.matches && C), x.setAttribute("aria-controls", k.matches ? $.id : s.id), x.setAttribute("aria-expanded", String(k.matches ? $.open : !C)), x.setAttribute("aria-label", k.matches ? Ie("باز کردن منو", "Open menu") : C ? Ie("گسترش منو", "Expand menu") : Ie("جمع کردن منو", "Collapse menu"));
  }, t = function() {
    $.close(), k.matches ? (o.prepend(x), $.append(s), p.prepend(A)) : (A.remove(), O.after(s), p.prepend(x)), e();
  }, l = function(b, w, X) {
    b.title = X, b.setAttribute("aria-label", X), b.classList.add("head-icon"), b.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + w + '"/></svg>';
  }, n = function(b) {
    document.body.classList.toggle("dark", b), he.setAttribute("aria-pressed", String(b)), document.querySelectorAll('iframe[src*="?panel=1"]').forEach((w) => {
      const X = new URL(w.src);
      X.searchParams.set("mode", b ? "dark" : "light"), w.src = X.href;
    }), he.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (b ? "sun" : "moon") + '"/></svg>';
  }, a = function(b, w) {
    const X = document.createElement("a");
    X.href = w, X.textContent = b, K.append(X);
  }, i = function() {
    const b = location.hash.slice(1), w = S && /^reference-[a-z]+$/.test(b) ? b.slice(10) : "", X = w ? "reference" : ["ratings", "reviews"].includes(b.split("?")[0]) ? b.split("?")[0] : b.startsWith("products-edit-") ? "products" : b, je = [...re.children].find((Se) => Se.id === X && X);
    for (const Se of re.children) Se.classList.toggle("current-page", Se === je);
    document.body.classList.toggle("focused", !!je), K.replaceChildren(), ee.replaceChildren();
    const Me = X === "products-new" ? "products" : X, Ee = [...s.querySelectorAll("a")].find((Se) => Se.hash === "#" + Me), Je = Ee == null ? void 0 : Ee.dataset.module;
    if (je && (a(Ie("پیشخوان", "Overview"), "#overview"), Ee && a(Ee.textContent || "", Ee.hash), S && Je && (a("Scalar", "#reference-" + Je), a("OpenAPI", "/admin/docs/" + Je + "/openapi.json")), X === "registry" && I(), w)) {
      a(Ie("ماژول‌ها", "Modules"), "#registry"), a("OpenAPI", "/admin/docs/" + w + "/openapi.json");
      const Se = document.createElement("iframe");
      Se.title = "Scalar · " + w, Se.src = "/admin/docs/" + w + "?panel=1&mode=" + (document.body.classList.contains("dark") ? "dark" : "light"), ee.append(Se);
    }
    window.scrollTo(0, 0), y(je ? "#" + Me : "#overview");
  };
  const s = document.querySelector(".workbar"), o = document.querySelector("body>header"), d = document.createElement("a");
  d.href = "#overview", d.textContent = Ie("پیشخوان", "Overview"), s.prepend(d);
  const r = o.querySelector('a[href="#registry"]'), c = o.querySelector('a[href="#reference-integration"]');
  r && s.append(r), c && s.append(c), (cs = o.querySelector(".brand svg")) == null || cs.remove();
  const h = s.querySelector('a[href="#popular"]');
  h && wl.has("products") && h.remove(), $d();
  const y = zd(s, z1, Ie, "carvanak.nav.v1"), p = document.createElement("div");
  p.className = "staff-card menu-brand", s.prepend(p);
  const g = document.createElement("div");
  g.className = "staff-card account-nav", Dl(qd, { t: Ie, owner: Ga.includes("owner") }).mount(g);
  const $ = document.createElement("dialog");
  $.className = "nav-drawer", $.id = "management-drawer", s.id || (s.id = "management-links"), $.setAttribute("aria-label", Ie("منوی مدیریت", "Management menu"));
  const x = document.createElement("button");
  x.type = "button", x.className = "nav-toggle", x.setAttribute("aria-label", Ie("منوی مدیریت", "Management menu")), x.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const k = matchMedia("(max-width:1050px)"), A = document.createElement("button");
  A.type = "button", A.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#x"/></svg>', A.setAttribute("aria-label", Ie("بستن منو", "Close menu")), A.onclick = () => $.close(), $.append(A);
  const O = document.createComment("workspace");
  s.before(O), document.body.append($), o.querySelector(".brand").replaceWith(x);
  let C = !1;
  t(), k.addEventListener("change", t), x.onclick = () => {
    k.matches ? ($.showModal(), A.focus()) : C = !C, e();
  }, $.onclose = () => {
    e(), k.matches && !$.open && x.focus({ preventScroll: !0 });
  }, $.onclick = (b) => {
    b.target === $ && $.close();
  };
  for (const b of s.querySelectorAll("a"))
    b.setAttribute("aria-label", ((fs = b.textContent) == null ? void 0 : fs.trim()) || ""), b.addEventListener("click", () => {
      $.close(), location.hash === b.hash && Fn();
    });
  const D = document.createElement("button");
  D.className = "sign-out", D.textContent = Ie("خروج", "Sign out");
  const R = document.createElement("span");
  R.className = "logout-error", R.setAttribute("role", "alert"), R.hidden = !0, D.onclick = async () => {
    D.disabled = !0, R.hidden = !0;
    try {
      if ((await fetch("/logout", { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: "{}" })).status === 204) {
        location.replace("/admin");
        return;
      }
    } catch {
    }
    D.disabled = !1, R.textContent = Ie("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again."), R.hidden = !1;
  }, l(D, "log-out", D.textContent);
  const L = o.querySelector('a[href="/"]:not(.brand)');
  if (L && l(L, "globe", L.textContent), ["messages", "reviews", "ratings"].some((b) => wl.has(b))) {
    const b = document.createElement("div");
    b.className = "notice-host", o.append(b), Dl(Cd, { pages: wl, t: Ie, locale: Ha.value }).mount(b);
  }
  D.append(document.createTextNode(Ie("خروج", "Sign out"))), s.append(g, D, R);
  const N = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const b of s.querySelectorAll("a")) {
    const w = b.hash.slice(1);
    b.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (N[w] || "layers") + '"/></svg>');
  }
  const _ = document.querySelector(".admin-search");
  _.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), k.matches ? x.after(_) : o.prepend(_);
  const J = document.createElement("strong");
  J.className = "admin-wordmark", J.textContent = Ie("کاروانک", "Carvanak"), p.append(J);
  const he = document.createElement("button");
  he.type = "button", he.setAttribute("aria-label", Ie("تغییر روشنایی", "Toggle theme")), he.onclick = () => {
    n(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, n(localStorage.getItem("admin-theme") === "dark"), o.append(he), Dl(D1, { pages: wl, t: Ie }).mount("#overview");
  const pe = document.createElement("span");
  pe.className = "copy-status", pe.setAttribute("role", "status"), document.body.append(pe);
  const ge = /* @__PURE__ */ new WeakMap();
  document.addEventListener("click", async (b) => {
    const w = b.target.closest('a[href$="/openapi.json"]');
    if (!(!w || !w.href.startsWith(location.origin + "/admin/docs/")) && (b.preventDefault(), !w.dataset.copying)) {
      w.dataset.copying = "true", clearTimeout(ge.get(w)), delete w.dataset.copied, pe.textContent = "";
      try {
        await navigator.clipboard.writeText(w.href);
        const X = Ie("نشانی کپی شد", "Address copied");
        pe.textContent = X, w.dataset.copied = X, ge.set(w, window.setTimeout(() => delete w.dataset.copied, 2200));
      } catch {
        const X = document.createElement("dialog");
        X.className = "copy-fallback";
        const je = document.createElement("label");
        je.textContent = Ie("کپی خودکار ممکن نشد. نشانی را دستی کپی کنید.", "Automatic copy unavailable. Copy the address manually."), X.setAttribute("aria-label", Ie("کپی نشانی OpenAPI", "Copy OpenAPI address"));
        const Me = document.createElement("input");
        Me.readOnly = !0, Me.dir = "ltr", Me.value = w.href, Me.onclick = () => Me.select(), je.append(Me);
        const Ee = document.createElement("button");
        Ee.textContent = Ie("بستن", "Close"), Ee.onclick = () => X.close(), X.onclose = () => {
          X.remove(), w.focus();
        }, X.append(je, Ee), document.body.append(X), X.showModal(), Me.select();
      } finally {
        delete w.dataset.copying;
      }
    }
  });
  const re = document.getElementById("app"), H = document.createElement("section");
  H.className = "module-index", H.id = "registry";
  const ee = document.createElement("section");
  ee.id = "reference";
  const K = document.createElement("nav");
  K.className = "page-tools";
  const S = Ga.includes("owner");
  S && re.append(H, ee), re.before(K), H.addEventListener("click", (b) => {
    const w = b.target.closest("a");
    w && /^[/]admin[/]docs[/][a-z]+$/.test(w.pathname) && !b.ctrlKey && !b.metaKey && (b.preventDefault(), location.hash = "reference-" + w.pathname.split("/").pop());
  });
  async function I() {
    if (!H.hasChildNodes()) {
      H.textContent = Ie("در حال دریافت…", "Loading…");
      try {
        const b = await fetch("/admin/modules");
        if (!b.ok) throw Error();
        const w = new DOMParser().parseFromString(await b.text(), "text/html").querySelector(".module-index");
        if (!w) throw Error();
        Do(H, w);
      } catch {
        H.textContent = Ie("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
      }
    }
  }
  i(), window.addEventListener("hashchange", i);
}
var vs;
At && ((vs = document.getElementById("app")) == null || vs.addEventListener("toggle", (e) => {
  var l, n, a;
  const t = e.target;
  !(t instanceof HTMLDetailsElement) || t.open || ((l = t.parentElement) == null ? void 0 : l.id) !== "app" || location.hash !== "#" + t.id || (history.replaceState(null, "", location.pathname + location.search), window.dispatchEvent(new Event("hashchange")), (n = document.querySelector(".workbar [aria-current]")) == null || n.removeAttribute("aria-current"), (a = document.querySelector('.workbar [href="#overview"]')) == null || a.setAttribute("aria-current", "page"), t.scrollIntoView({ block: "nearest" }));
}, !0));
