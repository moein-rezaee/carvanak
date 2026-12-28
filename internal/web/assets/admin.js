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
const Je = {}, El = [], Ht = () => {
}, ms = () => !1, Xa = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), zn = (e) => e.startsWith("onUpdate:"), ht = Object.assign, Wn = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, qo = Object.prototype.hasOwnProperty, Ye = (e, t) => qo.call(e, t), Ie = Array.isArray, Ol = (e) => ra(e) === "[object Map]", Bl = (e) => ra(e) === "[object Set]", yi = (e) => ra(e) === "[object Date]", Oe = (e) => typeof e == "function", ot = (e) => typeof e == "string", Dt = (e) => typeof e == "symbol", _e = (e) => e !== null && typeof e == "object", hs = (e) => (_e(e) || Oe(e)) && Oe(e.then) && Oe(e.catch), ys = Object.prototype.toString, ra = (e) => ys.call(e), Fo = (e) => ra(e).slice(8, -1), ps = (e) => ra(e) === "[object Object]", Hn = (e) => ot(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Xl = /* @__PURE__ */ Bn(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Ya = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((l) => t[l] || (t[l] = e(l)));
}, Bo = /-\w/g, Et = Ya(
  (e) => e.replace(Bo, (t) => t.slice(1).toUpperCase())
), zo = /\B([A-Z])/g, il = Ya(
  (e) => e.replace(zo, "-$1").toLowerCase()
), Qa = Ya((e) => e.charAt(0).toUpperCase() + e.slice(1)), rn = Ya(
  (e) => e ? `on${Qa(e)}` : ""
), Pt = (e, t) => !Object.is(e, t), wa = (e, ...t) => {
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
  if (Ie(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
      const n = e[l], a = ot(n) ? Jo(n) : rl(n);
      if (a)
        for (const i in a)
          t[i] = a[i];
    }
    return t;
  } else if (ot(e) || _e(e))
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
  if (ot(e))
    t = e;
  else if (Ie(e))
    for (let l = 0; l < e.length; l++) {
      const n = nt(e[l]);
      n && (t += n + " ");
    }
  else if (_e(e))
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
  if (l = Dt(e), n = Dt(t), l || n)
    return e === t;
  if (l = Ie(e), n = Ie(t), l || n)
    return l && n ? Yo(e, t) : !1;
  if (l = _e(e), n = _e(t), l || n) {
    if (!l || !n)
      return !1;
    const a = Object.keys(e).length, i = Object.keys(t).length;
    if (a !== i)
      return !1;
    for (const s in e) {
      const o = e.hasOwnProperty(s), c = t.hasOwnProperty(s);
      if (o && !c || !o && c || !Sl(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Kn(e, t) {
  return e.findIndex((l) => Sl(l, t));
}
const ks = (e) => !!(e && e.__v_isRef === !0), f = (e) => ot(e) ? e : e == null ? "" : Ie(e) || _e(e) && (e.toString === ys || !Oe(e.toString)) ? ks(e) ? f(e.value) : JSON.stringify(e, ws, 2) : String(e), ws = (e, t) => ks(t) ? ws(e, t.value) : Ol(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [n, a], i) => (l[dn(n, i) + " =>"] = a, l),
    {}
  )
} : Bl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => dn(l))
} : Dt(t) ? dn(t) : _e(t) && !Ie(t) && !ps(t) ? String(t) : t, dn = (e, t = "") => {
  var l;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Dt(e) ? `Symbol(${(l = e.description) != null ? l : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let It;
class Qo {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = It, !t && It && (this.index = (It.scopes || (It.scopes = [])).push(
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
      const l = It;
      try {
        return It = this, t();
      } finally {
        It = l;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = It, It = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (It = this.prevScope, this.prevScope = void 0);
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
  return It;
}
let et;
const cn = /* @__PURE__ */ new WeakSet();
class Cs {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, It && It.active && It.effects.push(this);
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
    const t = et, l = jt;
    et = this, jt = !0;
    try {
      return this.fn();
    } finally {
      Vs(this), et = t, jt = l, this.flags &= -3;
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
let $s = 0, Yl, Ql;
function Ss(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Ql, Ql = e;
    return;
  }
  e.next = Yl, Yl = e;
}
function Jn() {
  $s++;
}
function Gn() {
  if (--$s > 0)
    return;
  if (Ql) {
    let t = Ql;
    for (Ql = void 0; t; ) {
      const l = t.next;
      t.next = void 0, t.flags &= -9, t = l;
    }
  }
  let e;
  for (; Yl; ) {
    let t = Yl;
    for (Yl = void 0; t; ) {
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
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === aa) || (e.globalVersion = aa, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !$n(e))))
    return;
  e.flags |= 2;
  const t = e.dep, l = et, n = jt;
  et = e, jt = !0;
  try {
    xs(e);
    const a = e.fn(e._value);
    (t.version === 0 || Pt(a, e._value)) && (e.flags |= 128, e._value = a, t.version++);
  } catch (a) {
    throw t.version++, a;
  } finally {
    et = l, jt = n, Vs(e), e.flags &= -3;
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
let jt = !0;
const Ps = [];
function ll() {
  Ps.push(jt), jt = !1;
}
function al() {
  const e = Ps.pop();
  jt = e === void 0 ? !0 : e;
}
function gi(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const l = et;
    et = void 0;
    try {
      t();
    } finally {
      et = l;
    }
  }
}
let aa = 0;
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
    if (!et || !jt || et === this.computed)
      return;
    let l = this.activeLink;
    if (l === void 0 || l.sub !== et)
      l = this.activeLink = new eu(et, this), et.deps ? (l.prevDep = et.depsTail, et.depsTail.nextDep = l, et.depsTail = l) : et.deps = et.depsTail = l, Ts(l);
    else if (l.version === -1 && (l.version = this.version, l.nextDep)) {
      const n = l.nextDep;
      n.prevDep = l.prevDep, l.prevDep && (l.prevDep.nextDep = n), l.prevDep = et.depsTail, l.nextDep = void 0, et.depsTail.nextDep = l, et.depsTail = l, et.deps === l && (et.deps = n);
    }
    return l;
  }
  trigger(t) {
    this.version++, aa++, this.notify(t);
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
), na = Symbol(
  ""
);
function gt(e, t, l) {
  if (jt && et) {
    let n = Sn.get(e);
    n || Sn.set(e, n = /* @__PURE__ */ new Map());
    let a = n.get(l);
    a || (n.set(l, a = new _a()), a.map = n, a.key = l), a.track();
  }
}
function _t(e, t, l, n, a, i) {
  const s = Sn.get(e);
  if (!s) {
    aa++;
    return;
  }
  const o = (c) => {
    c && c.trigger();
  };
  if (Jn(), t === "clear")
    s.forEach(o);
  else {
    const c = Ie(e), r = c && Hn(l);
    if (c && l === "length") {
      const d = Number(n);
      s.forEach((h, y) => {
        (y === "length" || y === na || !Dt(y) && y >= d) && o(h);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), r && o(s.get(na)), t) {
        case "add":
          c ? r && o(s.get("length")) : (o(s.get(Cl)), Ol(e) && o(s.get(xn)));
          break;
        case "delete":
          c || (o(s.get(Cl)), Ol(e) && o(s.get(xn)));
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
  return t === e ? t : (gt(t, "iterate", na), Ot(e) ? t : t.map(ft));
}
function en(e) {
  return gt(e = Xe(e), "iterate", na), e;
}
const tu = {
  __proto__: null,
  [Symbol.iterator]() {
    return fn(this, Symbol.iterator, ft);
  },
  concat(...e) {
    return Pl(this).concat(
      ...e.map((t) => Ie(t) ? Pl(t) : t)
    );
  },
  entries() {
    return fn(this, "entries", (e) => (e[1] = ft(e[1]), e));
  },
  every(e, t) {
    return Yt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Yt(this, "filter", e, t, (l) => l.map(ft), arguments);
  },
  find(e, t) {
    return Yt(this, "find", e, t, ft, arguments);
  },
  findIndex(e, t) {
    return Yt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Yt(this, "findLast", e, t, ft, arguments);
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
    return fn(this, "values", ft);
  }
};
function fn(e, t, l) {
  const n = en(e), a = n[t]();
  return n !== e && !Ot(e) && (a._next = a.next, a.next = () => {
    const i = a._next();
    return i.done || (i.value = l(i.value)), i;
  }), a;
}
const lu = Array.prototype;
function Yt(e, t, l, n, a, i) {
  const s = en(e), o = s !== e && !Ot(e), c = s[t];
  if (c !== lu[t]) {
    const h = c.apply(e, i);
    return o ? ft(h) : h;
  }
  let r = l;
  s !== e && (o ? r = function(h, y) {
    return l.call(this, ft(h), y, e);
  } : l.length > 2 && (r = function(h, y) {
    return l.call(this, h, y, e);
  }));
  const d = c.call(s, r, n);
  return o && a ? a(d) : d;
}
function bi(e, t, l, n) {
  const a = en(e);
  let i = l;
  return a !== e && (Ot(e) ? l.length > 3 && (i = function(s, o, c) {
    return l.call(this, s, o, c, e);
  }) : i = function(s, o, c) {
    return l.call(this, s, ft(o), c, e);
  }), a[t](i, ...n);
}
function vn(e, t, l) {
  const n = Xe(e);
  gt(n, "iterate", na);
  const a = n[t](...l);
  return (a === -1 || a === !1) && _n(l[0]) ? (l[0] = Xe(l[0]), n[t](...l)) : a;
}
function Wl(e, t, l = []) {
  ll(), Jn();
  const n = Xe(e)[t].apply(e, l);
  return Gn(), al(), n;
}
const au = /* @__PURE__ */ Bn("__proto__,__v_isRef,__isVue"), As = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Dt)
);
function nu(e) {
  Dt(e) || (e = String(e));
  const t = Xe(this);
  return gt(t, "has", e), t.hasOwnProperty(e);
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
    const s = Ie(t);
    if (!a) {
      let c;
      if (s && (c = tu[l]))
        return c;
      if (l === "hasOwnProperty")
        return nu;
    }
    const o = Reflect.get(
      t,
      l,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      mt(t) ? t : n
    );
    if ((Dt(l) ? As.has(l) : au(l)) || (a || gt(t, "get", l), i))
      return o;
    if (mt(o)) {
      const c = s && Hn(l) ? o : o.value;
      return a && _e(c) ? In(c) : c;
    }
    return _e(o) ? a ? In(o) : Qn(o) : o;
  }
}
class Es extends Us {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, l, n, a) {
    let i = t[l];
    if (!this._isShallow) {
      const c = vl(i);
      if (!Ot(n) && !vl(n) && (i = Xe(i), n = Xe(n)), !Ie(t) && mt(i) && !mt(n))
        return c || (i.value = n), !0;
    }
    const s = Ie(t) && Hn(l) ? Number(l) < t.length : Ye(t, l), o = Reflect.set(
      t,
      l,
      n,
      mt(t) ? t : a
    );
    return t === Xe(a) && (s ? Pt(n, i) && _t(t, "set", l, n) : _t(t, "add", l, n)), o;
  }
  deleteProperty(t, l) {
    const n = Ye(t, l);
    t[l];
    const a = Reflect.deleteProperty(t, l);
    return a && n && _t(t, "delete", l, void 0), a;
  }
  has(t, l) {
    const n = Reflect.has(t, l);
    return (!Dt(l) || !As.has(l)) && gt(t, "has", l), n;
  }
  ownKeys(t) {
    return gt(
      t,
      "iterate",
      Ie(t) ? "length" : Cl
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
const Vn = (e) => e, ma = (e) => Reflect.getPrototypeOf(e);
function ru(e, t, l) {
  return function(...n) {
    const a = this.__v_raw, i = Xe(a), s = Ol(i), o = e === "entries" || e === Symbol.iterator && s, c = e === "keys" && s, r = a[e](...n), d = l ? Vn : t ? Ta : ft;
    return !t && gt(
      i,
      "iterate",
      c ? xn : Cl
    ), {
      // iterator protocol
      next() {
        const { value: h, done: y } = r.next();
        return y ? { value: h, done: y } : {
          value: o ? [d(h[0]), d(h[1])] : d(h),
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
function ha(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function du(e, t) {
  const l = {
    get(a) {
      const i = this.__v_raw, s = Xe(i), o = Xe(a);
      e || (Pt(a, o) && gt(s, "get", a), gt(s, "get", o));
      const { has: c } = ma(s), r = t ? Vn : e ? Ta : ft;
      if (c.call(s, a))
        return r(i.get(a));
      if (c.call(s, o))
        return r(i.get(o));
      i !== s && i.get(a);
    },
    get size() {
      const a = this.__v_raw;
      return !e && gt(Xe(a), "iterate", Cl), a.size;
    },
    has(a) {
      const i = this.__v_raw, s = Xe(i), o = Xe(a);
      return e || (Pt(a, o) && gt(s, "has", a), gt(s, "has", o)), a === o ? i.has(a) : i.has(a) || i.has(o);
    },
    forEach(a, i) {
      const s = this, o = s.__v_raw, c = Xe(o), r = t ? Vn : e ? Ta : ft;
      return !e && gt(c, "iterate", Cl), o.forEach((d, h) => a.call(i, r(d), r(h), s));
    }
  };
  return ht(
    l,
    e ? {
      add: ha("add"),
      set: ha("set"),
      delete: ha("delete"),
      clear: ha("clear")
    } : {
      add(a) {
        !t && !Ot(a) && !vl(a) && (a = Xe(a));
        const i = Xe(this);
        return ma(i).has.call(i, a) || (i.add(a), _t(i, "add", a, a)), this;
      },
      set(a, i) {
        !t && !Ot(i) && !vl(i) && (i = Xe(i));
        const s = Xe(this), { has: o, get: c } = ma(s);
        let r = o.call(s, a);
        r || (a = Xe(a), r = o.call(s, a));
        const d = c.call(s, a);
        return s.set(a, i), r ? Pt(i, d) && _t(s, "set", a, i) : _t(s, "add", a, i), this;
      },
      delete(a) {
        const i = Xe(this), { has: s, get: o } = ma(i);
        let c = s.call(i, a);
        c || (a = Xe(a), c = s.call(i, a)), o && o.call(i, a);
        const r = i.delete(a);
        return c && _t(i, "delete", a, void 0), r;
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
  if (!_e(e) || e.__v_raw && !(t && e.__v_isReactive))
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
function Ot(e) {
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
const ft = (e) => _e(e) ? Qn(e) : e, Ta = (e) => _e(e) ? In(e) : e;
function mt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function U(e) {
  return Ns(e, !1);
}
function Al(e) {
  return Ns(e, !0);
}
function Ns(e, t) {
  return mt(e) ? e : new bu(e, t);
}
class bu {
  constructor(t, l) {
    this.dep = new _a(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = l ? t : Xe(t), this._value = l ? t : ft(t), this.__v_isShallow = l;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const l = this._rawValue, n = this.__v_isShallow || Ot(t) || vl(t);
    t = n ? t : Xe(t), Pt(t, l) && (this._rawValue = t, this._value = n ? t : ft(t), this.dep.trigger());
  }
}
function B(e) {
  return mt(e) ? e.value : e;
}
const ku = {
  get: (e, t, l) => t === "__v_raw" ? e : B(Reflect.get(e, t, l)),
  set: (e, t, l, n) => {
    const a = e[t];
    return mt(a) && !mt(l) ? (a.value = l, !0) : Reflect.set(e, t, l, n);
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
    this.fn = t, this.setter = l, this._value = void 0, this.dep = new _a(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = aa - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !l, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    et !== this)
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
  return Oe(e) ? n = e : (n = e.get, a = e.set), new $u(n, a, l);
}
const ya = {}, Aa = /* @__PURE__ */ new WeakMap();
let gl;
function xu(e, t = !1, l = gl) {
  if (l) {
    let n = Aa.get(l);
    n || Aa.set(l, n = []), n.push(e);
  }
}
function Vu(e, t, l = Je) {
  const { immediate: n, deep: a, once: i, scheduler: s, augmentJob: o, call: c } = l, r = (S) => a ? S : Ot(S) || a === !1 || a === 0 ? el(S, 1) : el(S);
  let d, h, y, g, b = !1, x = !1;
  if (mt(e) ? (h = () => e.value, b = Ot(e)) : Rl(e) ? (h = () => r(e), b = !0) : Ie(e) ? (x = !0, b = e.some((S) => Rl(S) || Ot(S)), h = () => e.map((S) => {
    if (mt(S))
      return S.value;
    if (Rl(S))
      return r(S);
    if (Oe(S))
      return c ? c(S, 2) : S();
  })) : Oe(e) ? t ? h = c ? () => c(e, 2) : e : h = () => {
    if (y) {
      ll();
      try {
        y();
      } finally {
        al();
      }
    }
    const S = gl;
    gl = d;
    try {
      return c ? c(e, 3, [g]) : e(g);
    } finally {
      gl = S;
    }
  } : h = Ht, t && a) {
    const S = h, D = a === !0 ? 1 / 0 : a;
    h = () => el(S(), D);
  }
  const I = Zo(), w = () => {
    d.stop(), I && I.active && Wn(I.effects, d);
  };
  if (i && t) {
    const S = t;
    t = (...D) => {
      S(...D), w();
    };
  }
  let E = x ? new Array(e.length).fill(ya) : ya;
  const R = (S) => {
    if (!(!(d.flags & 1) || !d.dirty && !S))
      if (t) {
        const D = d.run();
        if (a || b || (x ? D.some((M, L) => Pt(M, E[L])) : Pt(D, E))) {
          y && y();
          const M = gl;
          gl = d;
          try {
            const L = [
              D,
              // pass undefined as the old value when it's changed for the first time
              E === ya ? void 0 : x && E[0] === ya ? [] : E,
              g
            ];
            E = D, c ? c(t, 3, L) : (
              // @ts-expect-error
              t(...L)
            );
          } finally {
            gl = M;
          }
        }
      } else
        d.run();
  };
  return o && o(R), d = new Cs(h), d.scheduler = s ? () => s(R, !1) : R, g = (S) => xu(S, !1, d), y = d.onStop = () => {
    const S = Aa.get(d);
    if (S) {
      if (c)
        c(S, 4);
      else
        for (const D of S) D();
      Aa.delete(d);
    }
  }, t ? n ? R(!0) : E = d.run() : s ? s(R.bind(null, !0), !0) : d.run(), w.pause = d.pause.bind(d), w.resume = d.resume.bind(d), w.stop = w, w;
}
function el(e, t = 1 / 0, l) {
  if (t <= 0 || !_e(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, mt(e))
    el(e.value, t, l);
  else if (Ie(e))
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
function da(e, t, l, n) {
  try {
    return n ? e(...n) : e();
  } catch (a) {
    tn(a, t, l);
  }
}
function Jt(e, t, l, n) {
  if (Oe(e)) {
    const a = da(e, t, l, n);
    return a && hs(a) && a.catch((i) => {
      tn(i, t, l);
    }), a;
  }
  if (Ie(e)) {
    const a = [];
    for (let i = 0; i < e.length; i++)
      a.push(Jt(e[i], t, l, n));
    return a;
  }
}
function tn(e, t, l, n = !0) {
  const a = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Je;
  if (t) {
    let o = t.parent;
    const c = t.proxy, r = `https://vuejs.org/error-reference/#runtime-${l}`;
    for (; o; ) {
      const d = o.ec;
      if (d) {
        for (let h = 0; h < d.length; h++)
          if (d[h](e, c, r) === !1)
            return;
      }
      o = o.parent;
    }
    if (i) {
      ll(), da(i, null, 10, [
        e,
        c,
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
const Ct = [];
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
  let t = zt + 1, l = Ct.length;
  for (; t < l; ) {
    const n = t + l >>> 1, a = Ct[n], i = ia(a);
    i < e || i === e && a.flags & 2 ? t = n + 1 : l = n;
  }
  return t;
}
function ei(e) {
  if (!(e.flags & 1)) {
    const t = ia(e), l = Ct[Ct.length - 1];
    !l || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= ia(l) ? Ct.push(e) : Ct.splice(Pu(t), 0, e), e.flags |= 1, Ls();
  }
}
function Ls() {
  Ua || (Ua = Ds.then(Fs));
}
function Tu(e) {
  Ie(e) ? Ml.push(...e) : ol && e.id === -1 ? ol.splice(Tl + 1, 0, e) : e.flags & 1 || (Ml.push(e), e.flags |= 1), Ls();
}
function ki(e, t, l = zt + 1) {
  for (; l < Ct.length; l++) {
    const n = Ct[l];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      Ct.splice(l, 1), l--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function qs(e) {
  if (Ml.length) {
    const t = [...new Set(Ml)].sort(
      (l, n) => ia(l) - ia(n)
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
const ia = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Fs(e) {
  try {
    for (zt = 0; zt < Ct.length; zt++) {
      const t = Ct[zt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), da(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; zt < Ct.length; zt++) {
      const t = Ct[zt];
      t && (t.flags &= -2);
    }
    zt = -1, Ct.length = 0, qs(), Ua = null, (Ct.length || Ml.length) && Fs();
  }
}
let vt = null, Bs = null;
function Ea(e) {
  const t = vt;
  return vt = e, Bs = e && e.type.__scopeId || null, t;
}
function se(e, t = vt, l) {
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
function ge(e, t) {
  if (vt === null)
    return e;
  const l = sn(vt), n = e.dirs || (e.dirs = []);
  for (let a = 0; a < t.length; a++) {
    let [i, s, o, c = Je] = t[a];
    i && (Oe(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && el(s), n.push({
      dir: i,
      instance: l,
      value: s,
      oldValue: void 0,
      arg: o,
      modifiers: c
    }));
  }
  return e;
}
function yl(e, t, l, n) {
  const a = e.dirs, i = t && t.dirs;
  for (let s = 0; s < a.length; s++) {
    const o = a[s];
    i && (o.oldValue = i[s].value);
    let c = o.dir[n];
    c && (ll(), Jt(c, l, 8, [
      e.el,
      o,
      e,
      t
    ]), al());
  }
}
const zs = Symbol("_vte"), Au = (e) => e.__isTeleport, Zl = (e) => e && (e.disabled || e.disabled === ""), wi = (e) => e && (e.defer || e.defer === ""), Ci = (e) => typeof SVGElement < "u" && e instanceof SVGElement, $i = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Pn = (e, t) => {
  const l = e && e.to;
  return ot(l) ? t ? t(l) : null : l;
}, Ws = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, l, n, a, i, s, o, c, r) {
    const {
      mc: d,
      pc: h,
      pbc: y,
      o: { insert: g, querySelector: b, createText: x, createComment: I }
    } = r, w = Zl(t.props);
    let { shapeFlag: E, children: R, dynamicChildren: S } = t;
    if (e == null) {
      const D = t.el = x(""), M = t.anchor = x("");
      g(D, l, n), g(M, l, n);
      const L = (Q, J) => {
        E & 16 && d(
          R,
          Q,
          J,
          a,
          i,
          s,
          o,
          c
        );
      }, N = () => {
        const Q = t.target = Pn(t.props, b), J = Ks(Q, t, x, g);
        Q && (s !== "svg" && Ci(Q) ? s = "svg" : s !== "mathml" && $i(Q) && (s = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(Q), w || (L(Q, J), Ca(t, !1)));
      };
      w && (L(l, M), Ca(t, !0)), wi(t.props) ? (t.el.__isMounted = !1, wt(() => {
        N(), delete t.el.__isMounted;
      }, i)) : N();
    } else {
      if (wi(t.props) && e.el.__isMounted === !1) {
        wt(() => {
          Ws.process(
            e,
            t,
            l,
            n,
            a,
            i,
            s,
            o,
            c,
            r
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const D = t.anchor = e.anchor, M = t.target = e.target, L = t.targetAnchor = e.targetAnchor, N = Zl(e.props), Q = N ? l : M, J = N ? D : L;
      if (s === "svg" || Ci(M) ? s = "svg" : (s === "mathml" || $i(M)) && (s = "mathml"), S ? (y(
        e.dynamicChildren,
        S,
        Q,
        a,
        i,
        s,
        o
      ), ii(e, t, !0)) : c || h(
        e,
        t,
        Q,
        J,
        a,
        i,
        s,
        o,
        !1
      ), w)
        N ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : pa(
          t,
          l,
          D,
          r,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const me = t.target = Pn(
          t.props,
          b
        );
        me && pa(
          t,
          me,
          null,
          r,
          0
        );
      } else N && pa(
        t,
        M,
        L,
        r,
        1
      );
      Ca(t, w);
    }
  },
  remove(e, t, l, { um: n, o: { remove: a } }, i) {
    const {
      shapeFlag: s,
      children: o,
      anchor: c,
      targetStart: r,
      targetAnchor: d,
      target: h,
      props: y
    } = e;
    if (h && (a(r), a(d)), i && a(c), s & 16) {
      const g = i || !Zl(y);
      for (let b = 0; b < o.length; b++) {
        const x = o[b];
        n(
          x,
          t,
          l,
          g,
          !!x.dynamicChildren
        );
      }
    }
  },
  move: pa,
  hydrate: Uu
};
function pa(e, t, l, { o: { insert: n }, m: a }, i = 2) {
  i === 0 && n(e.targetAnchor, t, l);
  const { el: s, anchor: o, shapeFlag: c, children: r, props: d } = e, h = i === 2;
  if (h && n(s, t, l), (!h || Zl(d)) && c & 16)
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
  o: { nextSibling: s, parentNode: o, querySelector: c, insert: r, createText: d }
}, h) {
  function y(x, I, w, E) {
    I.anchor = h(
      s(x),
      I,
      o(x),
      l,
      n,
      a,
      i
    ), I.targetStart = w, I.targetAnchor = E;
  }
  const g = t.target = Pn(
    t.props,
    c
  ), b = Zl(t.props);
  if (g) {
    const x = g._lpa || g.firstChild;
    if (t.shapeFlag & 16)
      if (b)
        y(
          e,
          t,
          x,
          x && s(x)
        );
      else {
        t.anchor = s(e);
        let I = x;
        for (; I; ) {
          if (I && I.nodeType === 8) {
            if (I.data === "teleport start anchor")
              t.targetStart = I;
            else if (I.data === "teleport anchor") {
              t.targetAnchor = I, g._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          I = s(I);
        }
        t.targetAnchor || Ks(g, t, d, r), h(
          x && s(x),
          t,
          g,
          l,
          n,
          a,
          i
        );
      }
    Ca(t, b);
  } else b && t.shapeFlag & 16 && y(e, t, e, s(e));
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
  return Oe(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    ht({ name: e.name }, t, { setup: e })
  ) : e;
}
function ca() {
  const e = ui();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Js(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Oa = /* @__PURE__ */ new WeakMap();
function _l(e, t, l, n, a = !1) {
  if (Ie(e)) {
    e.forEach(
      (b, x) => _l(
        b,
        t && (Ie(t) ? t[x] : t),
        l,
        n,
        a
      )
    );
    return;
  }
  if (Nl(n) && !a) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && _l(e, t, l, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? sn(n.component) : n.el, s = a ? null : i, { i: o, r: c } = e, r = t && t.r, d = o.refs === Je ? o.refs = {} : o.refs, h = o.setupState, y = Xe(h), g = h === Je ? ms : (b) => Ye(y, b);
  if (r != null && r !== c) {
    if (Si(t), ot(r))
      d[r] = null, g(r) && (h[r] = null);
    else if (mt(r)) {
      r.value = null;
      const b = t;
      b.k && (d[b.k] = null);
    }
  }
  if (Oe(c))
    da(c, o, 12, [s, d]);
  else {
    const b = ot(c), x = mt(c);
    if (b || x) {
      const I = () => {
        if (e.f) {
          const w = b ? g(c) ? h[c] : d[c] : c.value;
          if (a)
            Ie(w) && Wn(w, i);
          else if (Ie(w))
            w.includes(i) || w.push(i);
          else if (b)
            d[c] = [i], g(c) && (h[c] = d[c]);
          else {
            const E = [i];
            c.value = E, e.k && (d[e.k] = E);
          }
        } else b ? (d[c] = s, g(c) && (h[c] = s)) : x && (c.value = s, e.k && (d[e.k] = s));
      };
      if (s) {
        const w = () => {
          I(), Oa.delete(e);
        };
        w.id = -1, Oa.set(e, w), wt(w, l);
      } else
        Si(e), I();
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
function Xs(e, t, l = bt) {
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
  qt(() => {
    Wn(n[t], a);
  }, l);
}
function ln(e, t, l = bt, n = !1) {
  if (l) {
    const a = l[e] || (l[e] = []), i = t.__weh || (t.__weh = (...s) => {
      ll();
      const o = fa(l), c = Jt(t, l, e, s);
      return o(), al(), c;
    });
    return n ? a.unshift(i) : a.push(i), i;
  }
}
const sl = (e) => (t, l = bt) => {
  (!ua || e === "sp") && ln(e, (...n) => t(...n), l);
}, Nu = sl("bm"), St = sl("m"), ju = sl(
  "bu"
), Ys = sl("u"), li = sl(
  "bum"
), qt = sl("um"), Du = sl(
  "sp"
), Lu = sl("rtg"), qu = sl("rtc");
function Fu(e, t = bt) {
  ln("ec", e, t);
}
const Qs = "components";
function Zs(e, t) {
  return to(Qs, e, !0, t) || e;
}
const _s = Symbol.for("v-ndc");
function eo(e) {
  return ot(e) ? to(Qs, e, !1) || e : e || _s;
}
function to(e, t, l = !0, n = !1) {
  const a = vt || bt;
  if (a) {
    const i = a.type;
    {
      const o = Tr(
        i,
        !1
      );
      if (o && (o === t || o === Et(t) || o === Qa(Et(t))))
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
  return e && (e[t] || e[Et(t)] || e[Qa(Et(t))]);
}
function ie(e, t, l, n) {
  let a;
  const i = l, s = Ie(e);
  if (s || ot(e)) {
    const o = s && Rl(e);
    let c = !1, r = !1;
    o && (c = !Ot(e), r = vl(e), e = en(e)), a = new Array(e.length);
    for (let d = 0, h = e.length; d < h; d++)
      a[d] = t(
        c ? r ? Ta(ft(e[d])) : ft(e[d]) : e[d],
        d,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    a = new Array(e);
    for (let o = 0; o < e; o++)
      a[o] = t(o + 1, o, void 0, i);
  } else if (_e(e))
    if (e[Symbol.iterator])
      a = Array.from(
        e,
        (o, c) => t(o, c, void 0, i)
      );
    else {
      const o = Object.keys(e);
      a = new Array(o.length);
      for (let c = 0, r = o.length; c < r; c++) {
        const d = o[c];
        a[c] = t(e[d], d, c, i);
      }
    }
  else
    a = [];
  return a;
}
function rt(e, t, l = {}, n, a) {
  if (vt.ce || vt.parent && Nl(vt.parent) && vt.parent.ce) {
    const r = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), u(), de(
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
  s && s.key, c = de(
    q,
    {
      key: (o && !Dt(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && n ? "_fb" : "")
    },
    s || (n ? n() : []),
    s && e._ === 1 ? 64 : -2
  );
  return c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), i && i._c && (i._d = !0), c;
}
function lo(e) {
  return e.some((t) => oa(t) ? !(t.type === nl || t.type === q && !lo(t.children)) : !0) ? e : null;
}
const Tn = (e) => e ? Co(e) ? sn(e) : Tn(e.parent) : null, ea = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ ht(/* @__PURE__ */ Object.create(null), {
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
), mn = (e, t) => e !== Je && !e.__isScriptSetup && Ye(e, t), Bu = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: l, setupState: n, data: a, props: i, accessCache: s, type: o, appContext: c } = e;
    let r;
    if (t[0] !== "$") {
      const g = s[t];
      if (g !== void 0)
        switch (g) {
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
        if (a !== Je && Ye(a, t))
          return s[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (r = e.propsOptions[0]) && Ye(r, t)
        )
          return s[t] = 3, i[t];
        if (l !== Je && Ye(l, t))
          return s[t] = 4, l[t];
        An && (s[t] = 0);
      }
    }
    const d = ea[t];
    let h, y;
    if (d)
      return t === "$attrs" && gt(e.attrs, "get", ""), d(e);
    if (
      // css module (injected by vue-loader)
      (h = o.__cssModules) && (h = h[t])
    )
      return h;
    if (l !== Je && Ye(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      y = c.config.globalProperties, Ye(y, t)
    )
      return y[t];
  },
  set({ _: e }, t, l) {
    const { data: n, setupState: a, ctx: i } = e;
    return mn(a, t) ? (a[t] = l, !0) : n !== Je && Ye(n, t) ? (n[t] = l, !0) : Ye(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: n, appContext: a, propsOptions: i, type: s }
  }, o) {
    let c, r;
    return !!(l[o] || e !== Je && o[0] !== "$" && Ye(e, o) || mn(t, o) || (c = i[0]) && Ye(c, o) || Ye(n, o) || Ye(ea, o) || Ye(a.config.globalProperties, o) || (r = s.__cssModules) && r[o]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : Ye(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function Ra(e) {
  return Ie(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function ct(e, t) {
  return !e || !t ? e || t : Ie(e) && Ie(t) ? e.concat(t) : ht({}, Ra(e), Ra(t));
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
    provide: c,
    inject: r,
    // lifecycle
    created: d,
    beforeMount: h,
    mounted: y,
    beforeUpdate: g,
    updated: b,
    activated: x,
    deactivated: I,
    beforeDestroy: w,
    beforeUnmount: E,
    destroyed: R,
    unmounted: S,
    render: D,
    renderTracked: M,
    renderTriggered: L,
    errorCaptured: N,
    serverPrefetch: Q,
    // public API
    expose: J,
    inheritAttrs: me,
    // assets
    components: he,
    directives: ye,
    filters: re
  } = t;
  if (r && Wu(r, n, null), s)
    for (const z in s) {
      const V = s[z];
      Oe(V) && (n[z] = V.bind(l));
    }
  if (a) {
    const z = a.call(l, l);
    _e(z) && (e.data = Qn(z));
  }
  if (An = !0, i)
    for (const z in i) {
      const V = i[z], T = Oe(V) ? V.bind(l, l) : Oe(V.get) ? V.get.bind(l, l) : Ht, k = !Oe(V) && Oe(V.set) ? V.set.bind(l) : Ht, $ = ee({
        get: T,
        set: k
      });
      Object.defineProperty(n, z, {
        enumerable: !0,
        configurable: !0,
        get: () => $.value,
        set: (X) => $.value = X
      });
    }
  if (o)
    for (const z in o)
      ao(o[z], n, l, z);
  if (c) {
    const z = Oe(c) ? c.call(l) : c;
    Reflect.ownKeys(z).forEach((V) => {
      Yu(V, z[V]);
    });
  }
  d && Vi(d, e, "c");
  function _(z, V) {
    Ie(V) ? V.forEach((T) => z(T.bind(l))) : V && z(V.bind(l));
  }
  if (_(Nu, h), _(St, y), _(ju, g), _(Ys, b), _(Ou, x), _(Ru, I), _(Fu, N), _(qu, M), _(Lu, L), _(li, E), _(qt, S), _(Du, Q), Ie(J))
    if (J.length) {
      const z = e.exposed || (e.exposed = {});
      J.forEach((V) => {
        Object.defineProperty(z, V, {
          get: () => l[V],
          set: (T) => l[V] = T,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  D && e.render === Ht && (e.render = D), me != null && (e.inheritAttrs = me), he && (e.components = he), ye && (e.directives = ye), Q && Js(e);
}
function Wu(e, t, l = Ht) {
  Ie(e) && (e = Un(e));
  for (const n in e) {
    const a = e[n];
    let i;
    _e(a) ? "default" in a ? i = $a(
      a.from || n,
      a.default,
      !0
    ) : i = $a(a.from || n) : i = $a(a), mt(i) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (s) => i.value = s
    }) : t[n] = i;
  }
}
function Vi(e, t, l) {
  Jt(
    Ie(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function ao(e, t, l, n) {
  let a = n.includes(".") ? yo(l, n) : () => l[n];
  if (ot(e)) {
    const i = t[e];
    Oe(i) && Be(a, i);
  } else if (Oe(e))
    Be(a, e.bind(l));
  else if (_e(e))
    if (Ie(e))
      e.forEach((i) => ao(i, t, l, n));
    else {
      const i = Oe(e.handler) ? e.handler.bind(l) : t[e.handler];
      Oe(i) && Be(a, i, e);
    }
}
function no(e) {
  const t = e.type, { mixins: l, extends: n } = t, {
    mixins: a,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, o = i.get(t);
  let c;
  return o ? c = o : !a.length && !l && !n ? c = t : (c = {}, a.length && a.forEach(
    (r) => Ma(c, r, s, !0)
  ), Ma(c, t, s)), _e(t) && i.set(t, c), c;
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
  methods: Gl,
  computed: Gl,
  // lifecycle
  beforeCreate: kt,
  created: kt,
  beforeMount: kt,
  mounted: kt,
  beforeUpdate: kt,
  updated: kt,
  beforeDestroy: kt,
  beforeUnmount: kt,
  destroyed: kt,
  unmounted: kt,
  activated: kt,
  deactivated: kt,
  errorCaptured: kt,
  serverPrefetch: kt,
  // assets
  components: Gl,
  directives: Gl,
  // watch
  watch: Ju,
  // provide / inject
  provide: Ii,
  inject: Ku
};
function Ii(e, t) {
  return t ? e ? function() {
    return ht(
      Oe(e) ? e.call(this, this) : e,
      Oe(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Ku(e, t) {
  return Gl(Un(e), Un(t));
}
function Un(e) {
  if (Ie(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++)
      t[e[l]] = e[l];
    return t;
  }
  return e;
}
function kt(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Gl(e, t) {
  return e ? ht(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Pi(e, t) {
  return e ? Ie(e) && Ie(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ht(
    /* @__PURE__ */ Object.create(null),
    Ra(e),
    Ra(t ?? {})
  ) : t;
}
function Ju(e, t) {
  if (!e) return t;
  if (!t) return e;
  const l = ht(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    l[n] = kt(e[n], t[n]);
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
    Oe(n) || (n = ht({}, n)), a != null && !_e(a) && (a = null);
    const i = io(), s = /* @__PURE__ */ new WeakSet(), o = [];
    let c = !1;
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
      set config(d) {
      },
      use(d, ...h) {
        return s.has(d) || (d && Oe(d.install) ? (s.add(d), d.install(r, ...h)) : Oe(d) && (s.add(d), d(r, ...h))), r;
      },
      mixin(d) {
        return i.mixins.includes(d) || i.mixins.push(d), r;
      },
      component(d, h) {
        return h ? (i.components[d] = h, r) : i.components[d];
      },
      directive(d, h) {
        return h ? (i.directives[d] = h, r) : i.directives[d];
      },
      mount(d, h, y) {
        if (!c) {
          const g = r._ceVNode || j(n, a);
          return g.appContext = i, y === !0 ? y = "svg" : y === !1 && (y = void 0), e(g, d, y), c = !0, r._container = d, d.__vue_app__ = r, sn(g.component);
        }
      },
      onUnmount(d) {
        o.push(d);
      },
      unmount() {
        c && (Jt(
          o,
          r._instance,
          16
        ), e(null, r._container), delete r._container.__vue_app__);
      },
      provide(d, h) {
        return i.provides[d] = h, r;
      },
      runWithContext(d) {
        const h = jl;
        jl = r;
        try {
          return d();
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
  if (bt) {
    let l = bt.provides;
    const n = bt.parent && bt.parent.provides;
    n === l && (l = bt.provides = Object.create(n)), l[e] = t;
  }
}
function $a(e, t, l = !1) {
  const n = ui();
  if (n || jl) {
    let a = jl ? jl._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return l && Oe(t) ? t.call(n && n.proxy) : t;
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
  } = e, o = Xe(a), [c] = e.propsOptions;
  let r = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || s > 0) && !(s & 16)
  ) {
    if (s & 8) {
      const d = e.vnode.dynamicProps;
      for (let h = 0; h < d.length; h++) {
        let y = d[h];
        if (an(e.emitsOptions, y))
          continue;
        const g = t[y];
        if (c)
          if (Ye(i, y))
            g !== i[y] && (i[y] = g, r = !0);
          else {
            const b = Et(y);
            a[b] = En(
              c,
              o,
              b,
              g,
              e,
              !1
            );
          }
        else
          g !== i[y] && (i[y] = g, r = !0);
      }
    }
  } else {
    ro(e, t, a, i) && (r = !0);
    let d;
    for (const h in o)
      (!t || // for camelCase
      !Ye(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((d = il(h)) === h || !Ye(t, d))) && (c ? l && // for camelCase
      (l[h] !== void 0 || // for kebab-case
      l[d] !== void 0) && (a[h] = En(
        c,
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
    for (let c in t) {
      if (Xl(c))
        continue;
      const r = t[c];
      let d;
      a && Ye(a, d = Et(c)) ? !i || !i.includes(d) ? l[d] = r : (o || (o = {}))[d] = r : an(e.emitsOptions, c) || (!(c in n) || r !== n[c]) && (n[c] = r, s = !0);
    }
  if (i) {
    const c = Xe(l), r = o || Je;
    for (let d = 0; d < i.length; d++) {
      const h = i[d];
      l[h] = En(
        a,
        c,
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
      const c = s.default;
      if (s.type !== Function && !s.skipFactory && Oe(c)) {
        const { propsDefaults: r } = a;
        if (l in r)
          n = r[l];
        else {
          const d = fa(a);
          n = r[l] = c.call(
            null,
            t
          ), d();
        }
      } else
        n = c;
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
  let c = !1;
  if (!Oe(e)) {
    const d = (h) => {
      c = !0;
      const [y, g] = co(h, t, !0);
      ht(s, y), g && o.push(...g);
    };
    !l && t.mixins.length && t.mixins.forEach(d), e.extends && d(e.extends), e.mixins && e.mixins.forEach(d);
  }
  if (!i && !c)
    return _e(e) && n.set(e, El), El;
  if (Ie(i))
    for (let d = 0; d < i.length; d++) {
      const h = Et(i[d]);
      Ti(h) && (s[h] = Je);
    }
  else if (i)
    for (const d in i) {
      const h = Et(d);
      if (Ti(h)) {
        const y = i[d], g = s[h] = Ie(y) || Oe(y) ? { type: y } : ht({}, y), b = g.type;
        let x = !1, I = !0;
        if (Ie(b))
          for (let w = 0; w < b.length; ++w) {
            const E = b[w], R = Oe(E) && E.name;
            if (R === "Boolean") {
              x = !0;
              break;
            } else R === "String" && (I = !1);
          }
        else
          x = Oe(b) && b.name === "Boolean";
        g[
          0
          /* shouldCast */
        ] = x, g[
          1
          /* shouldCastTrue */
        ] = I, (x || Ye(g, "default")) && o.push(h);
      }
    }
  const r = [s, o];
  return _e(e) && n.set(e, r), r;
}
function Ti(e) {
  return e[0] !== "$" && !Xl(e);
}
const ai = (e) => e === "_" || e === "_ctx" || e === "$stable", ni = (e) => Ie(e) ? e.map(Wt) : [Wt(e)], er = (e, t, l) => {
  if (t._n)
    return t;
  const n = se((...a) => ni(t(...a)), l);
  return n._c = !1, n;
}, fo = (e, t, l) => {
  const n = e._ctx;
  for (const a in e) {
    if (ai(a)) continue;
    const i = e[a];
    if (Oe(i))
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
  let i = !0, s = Je;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? l && o === 1 ? i = !1 : mo(a, t, l) : (i = !t.$stable, fo(t, a)), s = t;
  } else t && (vo(e, t), s = { default: 1 });
  if (i)
    for (const o in a)
      !ai(o) && s[o] == null && delete a[o];
}, wt = pr;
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
    createComment: c,
    setText: r,
    setElementText: d,
    parentNode: h,
    nextSibling: y,
    setScopeId: g = Ht,
    insertStaticContent: b
  } = e, x = (P, O, F, ae = null, Z = null, te = null, ce = void 0, ue = null, oe = !!O.dynamicChildren) => {
    if (P === O)
      return;
    P && !Hl(P, O) && (ae = be(P), X(P, Z, te, !0), P = null), O.patchFlag === -2 && (oe = !1, O.dynamicChildren = null);
    const { type: le, ref: xe, shapeFlag: fe } = O;
    switch (le) {
      case nn:
        I(P, O, F, ae);
        break;
      case nl:
        w(P, O, F, ae);
        break;
      case Sa:
        P == null && E(O, F, ae, ce);
        break;
      case q:
        he(
          P,
          O,
          F,
          ae,
          Z,
          te,
          ce,
          ue,
          oe
        );
        break;
      default:
        fe & 1 ? D(
          P,
          O,
          F,
          ae,
          Z,
          te,
          ce,
          ue,
          oe
        ) : fe & 6 ? ye(
          P,
          O,
          F,
          ae,
          Z,
          te,
          ce,
          ue,
          oe
        ) : (fe & 64 || fe & 128) && le.process(
          P,
          O,
          F,
          ae,
          Z,
          te,
          ce,
          ue,
          oe,
          Y
        );
    }
    xe != null && Z ? _l(xe, P && P.ref, te, O || P, !O) : xe == null && P && P.ref != null && _l(P.ref, null, te, P, !0);
  }, I = (P, O, F, ae) => {
    if (P == null)
      n(
        O.el = o(O.children),
        F,
        ae
      );
    else {
      const Z = O.el = P.el;
      O.children !== P.children && r(Z, O.children);
    }
  }, w = (P, O, F, ae) => {
    P == null ? n(
      O.el = c(O.children || ""),
      F,
      ae
    ) : O.el = P.el;
  }, E = (P, O, F, ae) => {
    [P.el, P.anchor] = b(
      P.children,
      O,
      F,
      ae,
      P.el,
      P.anchor
    );
  }, R = ({ el: P, anchor: O }, F, ae) => {
    let Z;
    for (; P && P !== O; )
      Z = y(P), n(P, F, ae), P = Z;
    n(O, F, ae);
  }, S = ({ el: P, anchor: O }) => {
    let F;
    for (; P && P !== O; )
      F = y(P), a(P), P = F;
    a(O);
  }, D = (P, O, F, ae, Z, te, ce, ue, oe) => {
    O.type === "svg" ? ce = "svg" : O.type === "math" && (ce = "mathml"), P == null ? M(
      O,
      F,
      ae,
      Z,
      te,
      ce,
      ue,
      oe
    ) : Q(
      P,
      O,
      Z,
      te,
      ce,
      ue,
      oe
    );
  }, M = (P, O, F, ae, Z, te, ce, ue) => {
    let oe, le;
    const { props: xe, shapeFlag: fe, transition: Ve, dirs: $e } = P;
    if (oe = P.el = s(
      P.type,
      te,
      xe && xe.is,
      xe
    ), fe & 8 ? d(oe, P.children) : fe & 16 && N(
      P.children,
      oe,
      null,
      ae,
      Z,
      hn(P, te),
      ce,
      ue
    ), $e && yl(P, null, ae, "created"), L(oe, P, P.scopeId, ce, ae), xe) {
      for (const ze in xe)
        ze !== "value" && !Xl(ze) && i(oe, ze, null, xe[ze], te, ae);
      "value" in xe && i(oe, "value", null, xe.value, te), (le = xe.onVnodeBeforeMount) && Bt(le, ae, P);
    }
    $e && yl(P, null, ae, "beforeMount");
    const Ue = ir(Z, Ve);
    Ue && Ve.beforeEnter(oe), n(oe, O, F), ((le = xe && xe.onVnodeMounted) || Ue || $e) && wt(() => {
      le && Bt(le, ae, P), Ue && Ve.enter(oe), $e && yl(P, null, ae, "mounted");
    }, Z);
  }, L = (P, O, F, ae, Z) => {
    if (F && g(P, F), ae)
      for (let te = 0; te < ae.length; te++)
        g(P, ae[te]);
    if (Z) {
      let te = Z.subTree;
      if (O === te || bo(te.type) && (te.ssContent === O || te.ssFallback === O)) {
        const ce = Z.vnode;
        L(
          P,
          ce,
          ce.scopeId,
          ce.slotScopeIds,
          Z.parent
        );
      }
    }
  }, N = (P, O, F, ae, Z, te, ce, ue, oe = 0) => {
    for (let le = oe; le < P.length; le++) {
      const xe = P[le] = ue ? ul(P[le]) : Wt(P[le]);
      x(
        null,
        xe,
        O,
        F,
        ae,
        Z,
        te,
        ce,
        ue
      );
    }
  }, Q = (P, O, F, ae, Z, te, ce) => {
    const ue = O.el = P.el;
    let { patchFlag: oe, dynamicChildren: le, dirs: xe } = O;
    oe |= P.patchFlag & 16;
    const fe = P.props || Je, Ve = O.props || Je;
    let $e;
    if (F && pl(F, !1), ($e = Ve.onVnodeBeforeUpdate) && Bt($e, F, O, P), xe && yl(O, P, F, "beforeUpdate"), F && pl(F, !0), (fe.innerHTML && Ve.innerHTML == null || fe.textContent && Ve.textContent == null) && d(ue, ""), le ? J(
      P.dynamicChildren,
      le,
      ue,
      F,
      ae,
      hn(O, Z),
      te
    ) : ce || V(
      P,
      O,
      ue,
      null,
      F,
      ae,
      hn(O, Z),
      te,
      !1
    ), oe > 0) {
      if (oe & 16)
        me(ue, fe, Ve, F, Z);
      else if (oe & 2 && fe.class !== Ve.class && i(ue, "class", null, Ve.class, Z), oe & 4 && i(ue, "style", fe.style, Ve.style, Z), oe & 8) {
        const Ue = O.dynamicProps;
        for (let ze = 0; ze < Ue.length; ze++) {
          const Te = Ue[ze], dt = fe[Te], We = Ve[Te];
          (We !== dt || Te === "value") && i(ue, Te, dt, We, Z, F);
        }
      }
      oe & 1 && P.children !== O.children && d(ue, O.children);
    } else !ce && le == null && me(ue, fe, Ve, F, Z);
    (($e = Ve.onVnodeUpdated) || xe) && wt(() => {
      $e && Bt($e, F, O, P), xe && yl(O, P, F, "updated");
    }, ae);
  }, J = (P, O, F, ae, Z, te, ce) => {
    for (let ue = 0; ue < O.length; ue++) {
      const oe = P[ue], le = O[ue], xe = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        oe.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (oe.type === q || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Hl(oe, le) || // - In the case of a component, it could contain anything.
        oe.shapeFlag & 198) ? h(oe.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          F
        )
      );
      x(
        oe,
        le,
        xe,
        null,
        ae,
        Z,
        te,
        ce,
        !0
      );
    }
  }, me = (P, O, F, ae, Z) => {
    if (O !== F) {
      if (O !== Je)
        for (const te in O)
          !Xl(te) && !(te in F) && i(
            P,
            te,
            O[te],
            null,
            Z,
            ae
          );
      for (const te in F) {
        if (Xl(te)) continue;
        const ce = F[te], ue = O[te];
        ce !== ue && te !== "value" && i(P, te, ue, ce, Z, ae);
      }
      "value" in F && i(P, "value", O.value, F.value, Z);
    }
  }, he = (P, O, F, ae, Z, te, ce, ue, oe) => {
    const le = O.el = P ? P.el : o(""), xe = O.anchor = P ? P.anchor : o("");
    let { patchFlag: fe, dynamicChildren: Ve, slotScopeIds: $e } = O;
    $e && (ue = ue ? ue.concat($e) : $e), P == null ? (n(le, F, ae), n(xe, F, ae), N(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      O.children || [],
      F,
      xe,
      Z,
      te,
      ce,
      ue,
      oe
    )) : fe > 0 && fe & 64 && Ve && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    P.dynamicChildren ? (J(
      P.dynamicChildren,
      Ve,
      F,
      Z,
      te,
      ce,
      ue
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (O.key != null || Z && O === Z.subTree) && ii(
      P,
      O,
      !0
      /* shallow */
    )) : V(
      P,
      O,
      F,
      xe,
      Z,
      te,
      ce,
      ue,
      oe
    );
  }, ye = (P, O, F, ae, Z, te, ce, ue, oe) => {
    O.slotScopeIds = ue, P == null ? O.shapeFlag & 512 ? Z.ctx.activate(
      O,
      F,
      ae,
      ce,
      oe
    ) : re(
      O,
      F,
      ae,
      Z,
      te,
      ce,
      oe
    ) : H(P, O, oe);
  }, re = (P, O, F, ae, Z, te, ce) => {
    const ue = P.component = Sr(
      P,
      ae,
      Z
    );
    if (Gs(P) && (ue.ctx.renderer = Y), xr(ue, !1, ce), ue.asyncDep) {
      if (Z && Z.registerDep(ue, _, ce), !P.el) {
        const oe = ue.subTree = j(nl);
        w(null, oe, O, F), P.placeholder = oe.el;
      }
    } else
      _(
        ue,
        P,
        O,
        F,
        Z,
        te,
        ce
      );
  }, H = (P, O, F) => {
    const ae = O.component = P.component;
    if (hr(P, O, F))
      if (ae.asyncDep && !ae.asyncResolved) {
        z(ae, O, F);
        return;
      } else
        ae.next = O, ae.update();
    else
      O.el = P.el, ae.vnode = O;
  }, _ = (P, O, F, ae, Z, te, ce) => {
    const ue = () => {
      if (P.isMounted) {
        let { next: fe, bu: Ve, u: $e, parent: Ue, vnode: ze } = P;
        {
          const st = ho(P);
          if (st) {
            fe && (fe.el = ze.el, z(P, fe, ce)), st.asyncDep.then(() => {
              P.isUnmounted || ue();
            });
            return;
          }
        }
        let Te = fe, dt;
        pl(P, !1), fe ? (fe.el = ze.el, z(P, fe, ce)) : fe = ze, Ve && wa(Ve), (dt = fe.props && fe.props.onVnodeBeforeUpdate) && Bt(dt, Ue, fe, ze), pl(P, !0);
        const We = Ui(P), tt = P.subTree;
        P.subTree = We, x(
          tt,
          We,
          // parent may have changed if it's in a teleport
          h(tt.el),
          // anchor may have changed if it's in a fragment
          be(tt),
          P,
          Z,
          te
        ), fe.el = We.el, Te === null && yr(P, We.el), $e && wt($e, Z), (dt = fe.props && fe.props.onVnodeUpdated) && wt(
          () => Bt(dt, Ue, fe, ze),
          Z
        );
      } else {
        let fe;
        const { el: Ve, props: $e } = O, { bm: Ue, m: ze, parent: Te, root: dt, type: We } = P, tt = Nl(O);
        pl(P, !1), Ue && wa(Ue), !tt && (fe = $e && $e.onVnodeBeforeMount) && Bt(fe, Te, O), pl(P, !0);
        {
          dt.ce && // @ts-expect-error _def is private
          dt.ce._def.shadowRoot !== !1 && dt.ce._injectChildStyle(We);
          const st = P.subTree = Ui(P);
          x(
            null,
            st,
            F,
            ae,
            P,
            Z,
            te
          ), O.el = st.el;
        }
        if (ze && wt(ze, Z), !tt && (fe = $e && $e.onVnodeMounted)) {
          const st = O;
          wt(
            () => Bt(fe, Te, st),
            Z
          );
        }
        (O.shapeFlag & 256 || Te && Nl(Te.vnode) && Te.vnode.shapeFlag & 256) && P.a && wt(P.a, Z), P.isMounted = !0, O = F = ae = null;
      }
    };
    P.scope.on();
    const oe = P.effect = new Cs(ue);
    P.scope.off();
    const le = P.update = oe.run.bind(oe), xe = P.job = oe.runIfDirty.bind(oe);
    xe.i = P, xe.id = P.uid, oe.scheduler = () => ei(xe), pl(P, !0), le();
  }, z = (P, O, F) => {
    O.component = P;
    const ae = P.vnode.props;
    P.vnode = O, P.next = null, Zu(P, O.props, ae, F), lr(P, O.children, F), ll(), ki(P), al();
  }, V = (P, O, F, ae, Z, te, ce, ue, oe = !1) => {
    const le = P && P.children, xe = P ? P.shapeFlag : 0, fe = O.children, { patchFlag: Ve, shapeFlag: $e } = O;
    if (Ve > 0) {
      if (Ve & 128) {
        k(
          le,
          fe,
          F,
          ae,
          Z,
          te,
          ce,
          ue,
          oe
        );
        return;
      } else if (Ve & 256) {
        T(
          le,
          fe,
          F,
          ae,
          Z,
          te,
          ce,
          ue,
          oe
        );
        return;
      }
    }
    $e & 8 ? (xe & 16 && Ke(le, Z, te), fe !== le && d(F, fe)) : xe & 16 ? $e & 16 ? k(
      le,
      fe,
      F,
      ae,
      Z,
      te,
      ce,
      ue,
      oe
    ) : Ke(le, Z, te, !0) : (xe & 8 && d(F, ""), $e & 16 && N(
      fe,
      F,
      ae,
      Z,
      te,
      ce,
      ue,
      oe
    ));
  }, T = (P, O, F, ae, Z, te, ce, ue, oe) => {
    P = P || El, O = O || El;
    const le = P.length, xe = O.length, fe = Math.min(le, xe);
    let Ve;
    for (Ve = 0; Ve < fe; Ve++) {
      const $e = O[Ve] = oe ? ul(O[Ve]) : Wt(O[Ve]);
      x(
        P[Ve],
        $e,
        F,
        null,
        Z,
        te,
        ce,
        ue,
        oe
      );
    }
    le > xe ? Ke(
      P,
      Z,
      te,
      !0,
      !1,
      fe
    ) : N(
      O,
      F,
      ae,
      Z,
      te,
      ce,
      ue,
      oe,
      fe
    );
  }, k = (P, O, F, ae, Z, te, ce, ue, oe) => {
    let le = 0;
    const xe = O.length;
    let fe = P.length - 1, Ve = xe - 1;
    for (; le <= fe && le <= Ve; ) {
      const $e = P[le], Ue = O[le] = oe ? ul(O[le]) : Wt(O[le]);
      if (Hl($e, Ue))
        x(
          $e,
          Ue,
          F,
          null,
          Z,
          te,
          ce,
          ue,
          oe
        );
      else
        break;
      le++;
    }
    for (; le <= fe && le <= Ve; ) {
      const $e = P[fe], Ue = O[Ve] = oe ? ul(O[Ve]) : Wt(O[Ve]);
      if (Hl($e, Ue))
        x(
          $e,
          Ue,
          F,
          null,
          Z,
          te,
          ce,
          ue,
          oe
        );
      else
        break;
      fe--, Ve--;
    }
    if (le > fe) {
      if (le <= Ve) {
        const $e = Ve + 1, Ue = $e < xe ? O[$e].el : ae;
        for (; le <= Ve; )
          x(
            null,
            O[le] = oe ? ul(O[le]) : Wt(O[le]),
            F,
            Ue,
            Z,
            te,
            ce,
            ue,
            oe
          ), le++;
      }
    } else if (le > Ve)
      for (; le <= fe; )
        X(P[le], Z, te, !0), le++;
    else {
      const $e = le, Ue = le, ze = /* @__PURE__ */ new Map();
      for (le = Ue; le <= Ve; le++) {
        const Ee = O[le] = oe ? ul(O[le]) : Wt(O[le]);
        Ee.key != null && ze.set(Ee.key, le);
      }
      let Te, dt = 0;
      const We = Ve - Ue + 1;
      let tt = !1, st = 0;
      const Vt = new Array(We);
      for (le = 0; le < We; le++) Vt[le] = 0;
      for (le = $e; le <= fe; le++) {
        const Ee = P[le];
        if (dt >= We) {
          X(Ee, Z, te, !0);
          continue;
        }
        let G;
        if (Ee.key != null)
          G = ze.get(Ee.key);
        else
          for (Te = Ue; Te <= Ve; Te++)
            if (Vt[Te - Ue] === 0 && Hl(Ee, O[Te])) {
              G = Te;
              break;
            }
        G === void 0 ? X(Ee, Z, te, !0) : (Vt[G - Ue] = le + 1, G >= st ? st = G : tt = !0, x(
          Ee,
          O[G],
          F,
          null,
          Z,
          te,
          ce,
          ue,
          oe
        ), dt++);
      }
      const Ft = tt ? sr(Vt) : El;
      for (Te = Ft.length - 1, le = We - 1; le >= 0; le--) {
        const Ee = Ue + le, G = O[Ee], C = O[Ee + 1], p = Ee + 1 < xe ? (
          // #13559, fallback to el placeholder for unresolved async component
          C.el || C.placeholder
        ) : ae;
        Vt[le] === 0 ? x(
          null,
          G,
          F,
          p,
          Z,
          te,
          ce,
          ue,
          oe
        ) : tt && (Te < 0 || le !== Ft[Te] ? $(G, F, p, 2) : Te--);
      }
    }
  }, $ = (P, O, F, ae, Z = null) => {
    const { el: te, type: ce, transition: ue, children: oe, shapeFlag: le } = P;
    if (le & 6) {
      $(P.component.subTree, O, F, ae);
      return;
    }
    if (le & 128) {
      P.suspense.move(O, F, ae);
      return;
    }
    if (le & 64) {
      ce.move(P, O, F, Y);
      return;
    }
    if (ce === q) {
      n(te, O, F);
      for (let fe = 0; fe < oe.length; fe++)
        $(oe[fe], O, F, ae);
      n(P.anchor, O, F);
      return;
    }
    if (ce === Sa) {
      R(P, O, F);
      return;
    }
    if (ae !== 2 && le & 1 && ue)
      if (ae === 0)
        ue.beforeEnter(te), n(te, O, F), wt(() => ue.enter(te), Z);
      else {
        const { leave: fe, delayLeave: Ve, afterLeave: $e } = ue, Ue = () => {
          P.ctx.isUnmounted ? a(te) : n(te, O, F);
        }, ze = () => {
          te._isLeaving && te[Eu](
            !0
            /* cancelled */
          ), fe(te, () => {
            Ue(), $e && $e();
          });
        };
        Ve ? Ve(te, Ue, ze) : ze();
      }
    else
      n(te, O, F);
  }, X = (P, O, F, ae = !1, Z = !1) => {
    const {
      type: te,
      props: ce,
      ref: ue,
      children: oe,
      dynamicChildren: le,
      shapeFlag: xe,
      patchFlag: fe,
      dirs: Ve,
      cacheIndex: $e
    } = P;
    if (fe === -2 && (Z = !1), ue != null && (ll(), _l(ue, null, F, P, !0), al()), $e != null && (O.renderCache[$e] = void 0), xe & 256) {
      O.ctx.deactivate(P);
      return;
    }
    const Ue = xe & 1 && Ve, ze = !Nl(P);
    let Te;
    if (ze && (Te = ce && ce.onVnodeBeforeUnmount) && Bt(Te, O, P), xe & 6)
      Pe(P.component, F, ae);
    else {
      if (xe & 128) {
        P.suspense.unmount(F, ae);
        return;
      }
      Ue && yl(P, null, O, "beforeUnmount"), xe & 64 ? P.type.remove(
        P,
        O,
        F,
        Y,
        ae
      ) : le && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !le.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (te !== q || fe > 0 && fe & 64) ? Ke(
        le,
        O,
        F,
        !1,
        !0
      ) : (te === q && fe & 384 || !Z && xe & 16) && Ke(oe, O, F), ae && Re(P);
    }
    (ze && (Te = ce && ce.onVnodeUnmounted) || Ue) && wt(() => {
      Te && Bt(Te, O, P), Ue && yl(P, null, O, "unmounted");
    }, F);
  }, Re = (P) => {
    const { type: O, el: F, anchor: ae, transition: Z } = P;
    if (O === q) {
      Ae(F, ae);
      return;
    }
    if (O === Sa) {
      S(P);
      return;
    }
    const te = () => {
      a(F), Z && !Z.persisted && Z.afterLeave && Z.afterLeave();
    };
    if (P.shapeFlag & 1 && Z && !Z.persisted) {
      const { leave: ce, delayLeave: ue } = Z, oe = () => ce(F, te);
      ue ? ue(P.el, te, oe) : oe();
    } else
      te();
  }, Ae = (P, O) => {
    let F;
    for (; P !== O; )
      F = y(P), a(P), P = F;
    a(O);
  }, Pe = (P, O, F) => {
    const { bum: ae, scope: Z, job: te, subTree: ce, um: ue, m: oe, a: le } = P;
    Ai(oe), Ai(le), ae && wa(ae), Z.stop(), te && (te.flags |= 8, X(ce, P, O, F)), ue && wt(ue, O), wt(() => {
      P.isUnmounted = !0;
    }, O);
  }, Ke = (P, O, F, ae = !1, Z = !1, te = 0) => {
    for (let ce = te; ce < P.length; ce++)
      X(P[ce], O, F, ae, Z);
  }, be = (P) => {
    if (P.shapeFlag & 6)
      return be(P.component.subTree);
    if (P.shapeFlag & 128)
      return P.suspense.next();
    const O = y(P.anchor || P.el), F = O && O[zs];
    return F ? y(F) : O;
  };
  let at = !1;
  const pe = (P, O, F) => {
    P == null ? O._vnode && X(O._vnode, null, null, !0) : x(
      O._vnode || null,
      P,
      O,
      null,
      null,
      null,
      F
    ), O._vnode = P, at || (at = !0, ki(), qs(), at = !1);
  }, Y = {
    p: x,
    um: X,
    m: $,
    r: Re,
    mt: re,
    mc: N,
    pc: V,
    pbc: J,
    n: be,
    o: e
  };
  return {
    render: pe,
    hydrate: void 0,
    createApp: Xu(pe)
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
  if (Ie(n) && Ie(a))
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
  const c = e.length;
  for (n = 0; n < c; n++) {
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
function Be(e, t, l) {
  return si(e, t, l);
}
function si(e, t, l = Je) {
  const { immediate: n, deep: a, flush: i, once: s } = l, o = ht({}, l), c = t && n || !t && i !== "post";
  let r;
  if (ua) {
    if (i === "sync") {
      const g = ur();
      r = g.__watcherHandles || (g.__watcherHandles = []);
    } else if (!c) {
      const g = () => {
      };
      return g.stop = Ht, g.resume = Ht, g.pause = Ht, g;
    }
  }
  const d = bt;
  o.call = (g, b, x) => Jt(g, d, b, x);
  let h = !1;
  i === "post" ? o.scheduler = (g) => {
    wt(g, d && d.suspense);
  } : i !== "sync" && (h = !0, o.scheduler = (g, b) => {
    b ? g() : ei(g);
  }), o.augmentJob = (g) => {
    t && (g.flags |= 4), h && (g.flags |= 2, d && (g.id = d.uid, g.i = d));
  };
  const y = Vu(e, t, o);
  return ua && (r ? r.push(y) : c && y()), y;
}
function dr(e, t, l) {
  const n = this.proxy, a = ot(e) ? e.includes(".") ? yo(n, e) : () => n[e] : e.bind(n, n);
  let i;
  Oe(t) ? i = t : (i = t.handler, l = t);
  const s = fa(this), o = si(a, i.bind(n), l);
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
function yt(e, t, l = Je) {
  const n = ui(), a = Et(t), i = il(t), s = po(e, a), o = Cu((c, r) => {
    let d, h = Je, y;
    return rr(() => {
      const g = e[a];
      Pt(d, g) && (d = g, r());
    }), {
      get() {
        return c(), l.get ? l.get(d) : d;
      },
      set(g) {
        const b = l.set ? l.set(g) : g;
        if (!Pt(b, d) && !(h !== Je && Pt(g, h)))
          return;
        const x = n.vnode.props;
        x && // check if parent has passed v-model
        (t in x || a in x || i in x) && (`onUpdate:${t}` in x || `onUpdate:${a}` in x || `onUpdate:${i}` in x) || (d = g, r()), n.emit(`update:${t}`, b), Pt(g, b) && Pt(g, h) && !Pt(b, y) && r(), h = g, y = b;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let c = 0;
    return {
      next() {
        return c < 2 ? { value: c++ ? s || Je : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const po = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Et(t)}Modifiers`] || e[`${il(t)}Modifiers`];
function cr(e, t, ...l) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Je;
  let a = l;
  const i = t.startsWith("update:"), s = i && po(n, t.slice(7));
  s && (s.trim && (a = l.map((d) => ot(d) ? d.trim() : d)), s.number && (a = l.map(Pa)));
  let o, c = n[o = rn(t)] || // also try camelCase event handler (#2249)
  n[o = rn(Et(t))];
  !c && i && (c = n[o = rn(il(t))]), c && Jt(
    c,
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
  if (!Oe(e)) {
    const c = (r) => {
      const d = go(r, t, !0);
      d && (o = !0, ht(s, d));
    };
    !l && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  return !i && !o ? (_e(e) && n.set(e, null), null) : (Ie(i) ? i.forEach((c) => s[c] = null) : ht(s, i), _e(e) && n.set(e, s), s);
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
    emit: c,
    render: r,
    renderCache: d,
    props: h,
    data: y,
    setupState: g,
    ctx: b,
    inheritAttrs: x
  } = e, I = Ea(e);
  let w, E;
  try {
    if (l.shapeFlag & 4) {
      const S = a || n, D = S;
      w = Wt(
        r.call(
          D,
          S,
          d,
          h,
          g,
          y,
          b
        )
      ), E = o;
    } else {
      const S = t;
      w = Wt(
        S.length > 1 ? S(
          h,
          { attrs: o, slots: s, emit: c }
        ) : S(
          h,
          null
        )
      ), E = t.props ? o : vr(o);
    }
  } catch (S) {
    ta.length = 0, tn(S, e, 1), w = j(nl);
  }
  let R = w;
  if (E && x !== !1) {
    const S = Object.keys(E), { shapeFlag: D } = R;
    S.length && D & 7 && (i && S.some(zn) && (E = mr(
      E,
      i
    )), R = Ll(R, E, !1, !0));
  }
  return l.dirs && (R = Ll(R, null, !1, !0), R.dirs = R.dirs ? R.dirs.concat(l.dirs) : l.dirs), l.transition && ti(R, l.transition), w = R, Ea(I), w;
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
  const { props: n, children: a, component: i } = e, { props: s, children: o, patchFlag: c } = t, r = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (l && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return n ? Ei(n, s, r) : !!s;
    if (c & 8) {
      const d = t.dynamicProps;
      for (let h = 0; h < d.length; h++) {
        const y = d[h];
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
  t && t.pendingBranch ? Ie(e) ? t.effects.push(...e) : t.effects.push(e) : Tu(e);
}
const q = Symbol.for("v-fgt"), nn = Symbol.for("v-txt"), nl = Symbol.for("v-cmt"), Sa = Symbol.for("v-stc"), ta = [];
let Ut = null;
function u(e = !1) {
  ta.push(Ut = e ? null : []);
}
function gr() {
  ta.pop(), Ut = ta[ta.length - 1] || null;
}
let sa = 1;
function Na(e, t = !1) {
  sa += e, e < 0 && Ut && t && (Ut.hasOnce = !0);
}
function ko(e) {
  return e.dynamicChildren = sa > 0 ? Ut || El : null, gr(), sa > 0 && Ut && Ut.push(e), e;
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
function de(e, t, l, n, a) {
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
function oa(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Hl(e, t) {
  return e.type === t.type && e.key === t.key;
}
const wo = ({ key: e }) => e ?? null, xa = ({
  ref: e,
  ref_key: t,
  ref_for: l
}) => (typeof e == "number" && (e = "" + e), e != null ? ot(e) || mt(e) || Oe(e) ? { i: vt, r: e, k: t, f: !!l } : e : null);
function v(e, t = null, l = null, n = 0, a = null, i = e === q ? 0 : 1, s = !1, o = !1) {
  const c = {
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
    ctx: vt
  };
  return o ? (oi(c, l), i & 128 && e.normalize(c)) : l && (c.shapeFlag |= ot(l) ? 8 : 16), sa > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  Ut && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && Ut.push(c), c;
}
const j = br;
function br(e, t = null, l = null, n = 0, a = null, i = !1) {
  if ((!e || e === _s) && (e = nl), oa(e)) {
    const o = Ll(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && oi(o, l), sa > 0 && !i && Ut && (o.shapeFlag & 6 ? Ut[Ut.indexOf(e)] = o : Ut.push(o)), o.patchFlag = -2, o;
  }
  if (Ar(e) && (e = e.__vccOpts), t) {
    t = kr(t);
    let { class: o, style: c } = t;
    o && !ot(o) && (t.class = nt(o)), _e(c) && (_n(c) && !Ie(c) && (c = ht({}, c)), t.style = rl(c));
  }
  const s = ot(e) ? 1 : bo(e) ? 128 : Au(e) ? 64 : _e(e) ? 4 : Oe(e) ? 2 : 0;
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
  return e ? _n(e) || uo(e) ? ht({}, e) : e : null;
}
function Ll(e, t, l = !1, n = !1) {
  const { props: a, ref: i, patchFlag: s, children: o, transition: c } = e, r = t ? dl(a || {}, t) : a, d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: r,
    key: r && wo(r),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      l && i ? Ie(i) ? i.concat(xa(t)) : [i, xa(t)] : xa(t)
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
    transition: c,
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
  return c && n && ti(
    d,
    c.clone(d)
  ), d;
}
function W(e = " ", t = 0) {
  return j(nn, null, e, t);
}
function wr(e, t) {
  const l = j(Sa, null, e);
  return l.staticCount = t, l;
}
function A(e = "", t = !1) {
  return t ? (u(), de(nl, null, e)) : j(nl, null, e);
}
function Wt(e) {
  return e == null || typeof e == "boolean" ? j(nl) : Ie(e) ? j(
    q,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : oa(e) ? ul(e) : j(nn, null, String(e));
}
function ul(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Ll(e);
}
function oi(e, t) {
  let l = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (Ie(t))
    l = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), oi(e, a()), a._c && (a._d = !0));
      return;
    } else {
      l = 32;
      const a = t._;
      !a && !uo(t) ? t._ctx = vt : a === 3 && vt && (vt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Oe(t) ? (t = { default: t, _ctx: vt }, l = 32) : (t = String(t), n & 64 ? (l = 16, t = [W(t)]) : l = 8);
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
        s && i !== s && !(Ie(i) && i.includes(s)) && (t[a] = i ? [].concat(i, s) : s);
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
    propsDefaults: Je,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: Je,
    data: Je,
    props: Je,
    attrs: Je,
    slots: Je,
    refs: Je,
    setupState: Je,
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
let bt = null;
const ui = () => bt || vt;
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
    (l) => bt = l
  ), On = t(
    "__VUE_SSR_SETTERS__",
    (l) => ua = l
  );
}
const fa = (e) => {
  const t = bt;
  return ja(e), e.scope.on(), () => {
    e.scope.off(), ja(t);
  };
}, Oi = () => {
  bt && bt.scope.off(), ja(null);
};
function Co(e) {
  return e.vnode.shapeFlag & 4;
}
let ua = !1;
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
    const a = e.setupContext = n.length > 1 ? Pr(e) : null, i = fa(e), s = da(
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
        return s.then((c) => {
          Ri(e, c);
        }).catch((c) => {
          tn(c, e, 0);
        });
      e.asyncDep = s;
    } else
      Ri(e, s);
  } else
    $o(e);
}
function Ri(e, t, l) {
  Oe(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : _e(t) && (e.setupState = js(t)), $o(e);
}
function $o(e, t, l) {
  const n = e.type;
  e.render || (e.render = n.render || Ht);
  {
    const a = fa(e);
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
    return gt(e, "get", ""), e[t];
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
      if (l in ea)
        return ea[l](e);
    },
    has(t, l) {
      return l in t || l in ea;
    }
  })) : e.proxy;
}
function Tr(e, t = !0) {
  return Oe(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Ar(e) {
  return Oe(e) && "__vccOpts" in e;
}
const ee = (e, t) => Su(e, t, ua);
function ve(e, t, l) {
  try {
    Na(-1);
    const n = arguments.length;
    return n === 2 ? _e(t) && !Ie(t) ? oa(t) ? j(e, null, [t]) : j(e, t) : j(e, null, t) : (n > 3 ? l = Array.prototype.slice.call(arguments, 2) : n === 3 && oa(l) && (l = [l]), j(e, t, l));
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
        const c = o.firstChild;
        for (; c.firstChild; )
          o.appendChild(c.firstChild);
        o.removeChild(c);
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
  const n = e.style, a = ot(l);
  let i = !1;
  if (l && !a) {
    if (t)
      if (ot(t))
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
  if (Ie(l))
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
  let n = Et(t);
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
    i ? "" : Dt(l) ? String(l) : l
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
    const o = i === "OPTION" ? e.getAttribute("value") || "" : e.value, c = l == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(l);
    (o !== c || !("_value" in e)) && (e.value = c), l == null && e.removeAttribute(t), e._value = l;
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
    const [o, c] = zr(t);
    if (n) {
      const r = i[t] = Kr(
        n,
        a
      );
      tl(e, o, r, c);
    } else s && (Fr(e, o, s, c), i[t] = void 0);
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
  if (Ie(t)) {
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
  t === "class" ? Nr(e, n, s) : t === "style" ? Lr(e, l, n) : Xa(t) ? zn(t) || Br(e, t, l, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Xr(e, t, n, s)) ? (Fi(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && qi(e, t, n, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !ot(n)) ? Fi(e, Et(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), qi(e, t, n, s));
};
function Xr(e, t, l, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Wi(t) && Oe(l));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return Wi(t) && ot(l) ? !1 : t in e;
}
const ml = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Ie(t) ? (l) => wa(t, l) : t;
};
function Yr(e) {
  e.target.composing = !0;
}
function Hi(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Rt = Symbol("_assign"), qe = {
  created(e, { modifiers: { lazy: t, trim: l, number: n } }, a) {
    e[Rt] = ml(a);
    const i = n || a.props && a.props.type === "number";
    tl(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let o = e.value;
      l && (o = o.trim()), i && (o = Pa(o)), e[Rt](o);
    }), l && tl(e, "change", () => {
      e.value = e.value.trim();
    }), t || (tl(e, "compositionstart", Yr), tl(e, "compositionend", Hi), tl(e, "change", Hi));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: l, modifiers: { lazy: n, trim: a, number: i } }, s) {
    if (e[Rt] = ml(s), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? Pa(e.value) : e.value, c = t ?? "";
    o !== c && (document.activeElement === e && e.type !== "range" && (n && t === l || a && e.value.trim() === c) || (e.value = c));
  }
}, La = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[Rt] = ml(l), tl(e, "change", () => {
      const n = e._modelValue, a = ql(e), i = e.checked, s = e[Rt];
      if (Ie(n)) {
        const o = Kn(n, a), c = o !== -1;
        if (i && !c)
          s(n.concat(a));
        else if (!i && c) {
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
    e[Rt] = ml(l), Ki(e, t, l);
  }
};
function Ki(e, { value: t, oldValue: l }, n) {
  e._modelValue = t;
  let a;
  if (Ie(t))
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
    e.checked = Sl(t, l.props.value), e[Rt] = ml(l), tl(e, "change", () => {
      e[Rt](ql(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: l }, n) {
    e[Rt] = ml(n), t !== l && (e.checked = Sl(t, n.props.value));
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
      e[Rt](
        e.multiple ? a ? new Set(i) : i : i[0]
      ), e._assigning = !0, xl(() => {
        e._assigning = !1;
      });
    }), e[Rt] = ml(n);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Ji(e, t);
  },
  beforeUpdate(e, t, l) {
    e[Rt] = ml(l);
  },
  updated(e, { value: t }) {
    e._assigning || Ji(e, t);
  }
};
function Ji(e, t) {
  const l = e.multiple, n = Ie(t);
  if (!(l && !n && !Bl(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const s = e.options[a], o = ql(s);
      if (l)
        if (n) {
          const c = typeof o;
          c === "string" || c === "number" ? s.selected = t.some((r) => String(r) === String(o)) : s.selected = Kn(t, o) > -1;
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
    ga(e, t, l, null, "created");
  },
  mounted(e, t, l) {
    ga(e, t, l, null, "mounted");
  },
  beforeUpdate(e, t, l, n) {
    ga(e, t, l, n, "beforeUpdate");
  },
  updated(e, t, l, n) {
    ga(e, t, l, n, "updated");
  }
};
function Qr(e, t) {
  switch (e) {
    case "SELECT":
      return it;
    case "TEXTAREA":
      return qe;
    default:
      switch (t) {
        case "checkbox":
          return La;
        case "radio":
          return Vo;
        default:
          return qe;
      }
  }
}
function ga(e, t, l, n, a) {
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
}, Ne = (e, t) => {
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
}, td = /* @__PURE__ */ ht({ patchProp: Gr }, Rr);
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
    !Oe(i) && !i.render && !i.template && (i.template = a.innerHTML), a.nodeType === 1 && (a.textContent = "");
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
  return ot(e) ? document.querySelector(e) : e;
}
const id = ["aria-labelledby"], sd = { class: "between" }, od = ["id"], Lt = {
  __name: "Overlay",
  props: /* @__PURE__ */ ct({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = yt(e, "modelValue"), l = U(), n = ca();
    let a;
    return li(() => {
      var i;
      (i = l.value) != null && i.open && l.value.close();
    }), Be(
      [t, l],
      ([i, s]) => {
        s && (i && !s.open ? (a = document.activeElement, s.showModal()) : !i && s.open && s.close());
      },
      { flush: "post" }
    ), (i, s) => (u(), m("dialog", {
      ref_key: "el",
      ref: l,
      class: nt(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": B(n),
      onClose: s[2] || (s[2] = (o) => {
        var c;
        t.value = !1, (c = B(a)) == null || c.focus();
      }),
      onClick: s[3] || (s[3] = Ne((o) => l.value.close(), ["self"]))
    }, [
      v("div", null, [
        v("div", sd, [
          v("h2", { id: B(n) }, f(e.title), 9, od),
          v("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = Ne((o) => l.value.close(), ["stop"])),
            onMousedown: s[1] || (s[1] = Ne(() => {
            }, ["prevent"]))
          }, " × ", 32)
        ]),
        rt(i.$slots, "default")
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
    ].filter((L) => e.pages.has(L.key)), l = U(), n = U(), a = U(!1), i = U(), s = U(), o = U([]), c = U(/* @__PURE__ */ new Set()), r = U(!1), d = U(!1), h = U(""), y = U(!1), g = ee(() => o.value.filter((L) => !c.value.has(L.key)).length), b = (L) => L.toLocaleString(e.locale);
    let x = 0, I = 0;
    async function w(L) {
      const N = await fetch(L, { cache: "no-store" });
      if (!N.ok) throw Error();
      return N.json();
    }
    async function E(L, N = !1) {
      const Q = await w(L.path + (N ? "?authors=1&item=" : ""));
      return (Q.reviews || Q).map((J, me) => {
        var he, ye;
        return {
          source: L,
          key: L.key + "/" + J.id,
          id: J.id,
          author: J.author,
          item: J.item || (J.kind === "product" ? J.key : ""),
          name: (ye = (he = Q.items) == null ? void 0 : he[me]) == null ? void 0 : ye.name,
          text: L.key === "reviews" ? J.text : J.stars ? b(J.stars) + e.t(" از ۵", " / 5") : ""
        };
      });
    }
    async function R() {
      const L = ++x;
      try {
        const [N, Q] = await Promise.all([w(Xi), Promise.all(t.map((J) => E(J)))]);
        if (L !== x) return;
        o.value = Q.flat(), c.value = /* @__PURE__ */ new Set([...c.value, ...N]), d.value = !0, r.value = !1;
      } catch {
        L === x && (r.value = !0);
      }
    }
    async function S(L) {
      if (!(y.value || c.value.has(L.key))) {
        y.value = !0;
        try {
          if ((await fetch(Xi, { method: "PUT", headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: JSON.stringify({ keys: [L.key] }) })).status !== 204) throw Error();
          c.value.add(L.key), i.value === L && (h.value = "");
        } catch {
          i.value === L && (h.value = e.t("خواندن ثبت نشد.", "Read status was not saved."));
        } finally {
          y.value = !1;
        }
      }
    }
    async function D(L) {
      var Q, J, me, he;
      const N = ++I;
      l.value.open = !1, n.value.focus(), i.value = null, h.value = "", a.value = !0;
      try {
        const ye = (await E(L.source, !0)).find((re) => re.key === L.key);
        if (!(ye != null && ye.text)) throw Error();
        if (N !== I || !a.value) return;
        if (ye.item && !ye.name) {
          const re = await w("/api/v1/catalog/variants?preview=" + encodeURIComponent(ye.item)).catch(() => null);
          ye.name = (J = (Q = re == null ? void 0 : re.rows) == null ? void 0 : Q.find((H) => H.item.id === ye.item)) == null ? void 0 : J.item.title;
        }
        if (N !== I || !a.value) return;
        i.value = ye, await xl(), await new Promise((re) => requestAnimationFrame(() => requestAnimationFrame(re))), N === I && a.value && ((me = s.value) != null && me.getClientRects().length) && ((he = s.value.closest("dialog")) != null && he.open) && await S(i.value);
      } catch {
        N === I && (h.value = e.t("این اعلان در دسترس نیست.", "Notification unavailable."));
      }
    }
    function M(L) {
      l.value.contains(L.target) || (l.value.open = !1);
    }
    return St(() => {
      R(), document.addEventListener("pointerdown", M);
      for (const L of t) window.addEventListener(L.key + "-count", R);
    }), qt(() => {
      x++, I++, document.removeEventListener("pointerdown", M);
      for (const L of t) window.removeEventListener(L.key + "-count", R);
    }), (L, N) => {
      var Q;
      return u(), m(q, null, [
        v("details", {
          ref_key: "menu",
          ref: l,
          class: "head-queue",
          onToggle: N[1] || (N[1] = (J) => l.value.open && R()),
          onKeydown: N[2] || (N[2] = Gt((J) => {
            l.value.open = !1, n.value.focus();
          }, ["esc"]))
        }, [
          v("summary", {
            ref_key: "bell",
            ref: n,
            class: "head-icon",
            "aria-label": e.t("اعلان‌ها", "Notifications") + (d.value && !r.value ? " · " + b(g.value) + e.t(" جدید", " new") : "")
          }, [
            N[6] || (N[6] = v("svg", { "aria-hidden": "true" }, [
              v("use", { href: "/assets/navigation.svg#bell" })
            ], -1)),
            d.value && !r.value && g.value ? (u(), m("small", rd, f(b(g.value)), 1)) : A("", !0)
          ], 8, ud),
          v("div", null, [
            v("strong", null, f(e.t("اعلان‌ها", "Notifications")), 1),
            r.value ? (u(), m("p", dd, [
              W(f(e.t("دریافت اعلان‌ها ناموفق بود.", "Could not load notifications.")) + " ", 1),
              v("button", { onClick: R }, f(e.t("تلاش دوباره", "Retry")), 1)
            ])) : d.value ? o.value.length ? (u(), m("div", vd, [
              (u(!0), m(q, null, ie(o.value, (J) => (u(), m("button", {
                key: J.key,
                class: nt(["notice-row", { pending: !c.value.has(J.key) }]),
                disabled: y.value,
                onClick: (me) => D(J)
              }, [
                v("span", null, f(J.source.title) + " " + f(J.name || J.author || ""), 1),
                v("small", null, f(c.value.has(J.key) ? e.t("خوانده شده", "Read") : e.t("جدید", "New")), 1),
                v("bdi", hd, f(J.text), 1)
              ], 10, md))), 128))
            ])) : (u(), m("p", fd, f(e.t("اعلانی در انتظار بررسی نیست.", "No pending notifications.")), 1)) : (u(), m("p", cd, f(e.t("در حال دریافت…", "Loading…")), 1)),
            e.pages.has("messages") ? (u(), m("a", {
              key: 4,
              href: "#messages",
              onClick: N[0] || (N[0] = (J) => l.value.open = !1)
            }, f(e.t("مدیریت اعلان‌ها", "Manage notifications")), 1)) : A("", !0)
          ])
        ], 544),
        (u(), de(Hs, { to: "body" }, [
          j(Lt, {
            modelValue: a.value,
            "onUpdate:modelValue": N[5] || (N[5] = (J) => a.value = J),
            class: "notice-detail",
            title: ((Q = i.value) == null ? void 0 : Q.source.title) || e.t("اعلان", "Notification")
          }, {
            default: se(() => [
              i.value ? (u(), m("div", {
                key: 0,
                class: "notice-content",
                ref_key: "content",
                ref: s
              }, [
                i.value.author || i.value.name ? (u(), m("strong", yd, f([i.value.author, i.value.name].filter(Boolean).join(" · ")), 1)) : A("", !0),
                v("p", pd, f(i.value.text), 1),
                v("a", {
                  href: "#" + i.value.source.key + (i.value.item ? "?item=" + encodeURIComponent(i.value.item) : ""),
                  onClick: N[3] || (N[3] = (J) => a.value = !1)
                }, f(e.t("رفتن به صف بررسی", "Open moderation queue")), 9, gd)
              ], 512)) : h.value ? A("", !0) : (u(), m("p", bd, f(e.t("در حال دریافت…", "Loading…")), 1)),
              h.value ? (u(), m("p", kd, [
                W(f(h.value) + " ", 1),
                i.value ? (u(), m("button", {
                  key: 0,
                  disabled: y.value,
                  onClick: N[4] || (N[4] = (J) => S(i.value))
                }, f(e.t("ثبت دوباره", "Retry")), 9, wd)) : A("", !0)
              ])) : A("", !0)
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
    const o = s.getAttribute("aria-label") || s.title, c = s.closest(".nav-small .workbar");
    !o || !c && (s.closest(".workbar") || s.innerText.trim()) || (n(), t = s, s.title && (s.dataset.hintTitle = s.title, s.removeAttribute("title")), l = window.setTimeout(() => {
      var x;
      if (!s.isConnected) return n();
      e.textContent = o, e.hidden = !1;
      const d = s.getBoundingClientRect(), h = e.offsetWidth, y = e.offsetHeight;
      let g = d.left + (d.width - h) / 2, b = d.top - y - 8;
      if (c) {
        const I = c.getBoundingClientRect();
        g = c.matches(":dir(rtl)") ? I.left - h - 8 : I.right + 8;
        const w = (x = document.querySelector("body > header")) == null ? void 0 : x.getBoundingClientRect();
        b = Math.max(d.top + (d.height - y) / 2, ((w == null ? void 0 : w.bottom) ?? 0) + 4);
      } else s.closest(".workbar") ? (g = d.left > h + 8 ? d.left - h - 8 : d.right + 8, b = d.top + (d.height - y) / 2) : b < 6 && (b = d.bottom + 8);
      e.style.left = Math.max(6, Math.min(g, innerWidth - h - 6)) + "px", e.style.top = Math.max(6, Math.min(b, innerHeight - y - 6)) + "px";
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
const Sd = ["width", "height"], xd = ["innerHTML"], Vd = ["href"], De = {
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
      B(t) ? (u(), m("g", {
        key: 0,
        innerHTML: B(t)[e.name]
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
}, At = (e, t) => t(Id[e] || To[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), Pd = {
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
  var o, c;
  const s = [];
  for (const [r, d] of Object.entries(e.paths))
    if (!(r === "/admin/api/ticket-assignees" || r.includes("/Me/") || r.startsWith("/my-") || r.includes("WalletTopUps") && t !== "order" || r.includes("/Debug/") || r.includes("/Callback/") || r.startsWith("/callback/")) && !(t === "wishlist" && r !== "/admin/api/popular-wishes") && !(t === "identity" && !r.startsWith("/admin/api/sessions")) && !(t === "catalog" && !r.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && r !== "/checkout/api/moderation" || t === "ratings" && r !== "/checkout/api/ratings/pending") && !(t === "notification" && r !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(r)) && !(t === "integration" && !r.startsWith("/integration/")) && !(t === "payment" && ["/v1/api/Payment", "/v1/api/Payment/Refund"].includes(r)) && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(r) || !a && r.startsWith("/signing-keys/"))))
      for (const [h, y] of Object.entries(d)) {
        if (!n && h !== "get") continue;
        const g = r.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((D) => !D.startsWith("{")), b = g[0], x = g.at(-1), I = {
          get: r.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[h], w = l(
          Pd[r] || (Yi[x] ? (["keys", "Preferences"].includes(x) ? I + " " : "") + Yi[x] : g.length > 1 ? I + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[x] || x) : I) + " " + (To[b] || { api: "فروشگاه", media: "رسانه" }[b] || b),
          h.toUpperCase() + " · " + g.join(" / ")
        ), E = ((o = y.requestBody) == null ? void 0 : o.content) || {};
        let R = Mn(e, ((c = E["application/json"]) == null ? void 0 : c.schema) || {});
        if (r === "/attributions/record" && t === "referral") {
          const { purchaseId: D, code: M } = R.properties;
          R = { type: "object", properties: { purchaseId: D, code: M }, required: ["purchaseId", "code"] };
        }
        const S = (y.parameters || []).filter(
          (D) => ["path", "query"].includes(D.in) && !(r === "/tickets/search" && D.name === "preview")
        );
        s.push({
          title: w,
          method: h,
          path: r,
          resource: b,
          params: S,
          schema: R,
          binary: !!y.requestBody && !E["application/json"],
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
async function He(e, t = "get", l) {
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
    const t = U(), l = U({}), n = U(!1), a = U(!1), i = U("");
    async function s() {
      i.value = "";
      try {
        t.value = await He(gn);
      } catch {
        i.value = e.t("بارگیری نمایه ممکن نشد.", "Could not load profile.");
      }
    }
    St(s);
    async function o(r) {
      const d = r.target.files[0];
      if (r.target.value = "", !d) return;
      a.value = !0, i.value = "";
      let h;
      try {
        if (d.size > 8388608 || !["image/png", "image/jpeg", "image/webp"].includes(d.type)) throw Error();
        h = await createImageBitmap(d);
        const y = document.createElement("canvas"), g = Math.min(h.width, h.height);
        y.width = y.height = 256;
        const b = y.getContext("2d");
        b.fillStyle = "#fff", b.fillRect(0, 0, 256, 256), b.drawImage(h, (h.width - g) / 2, (h.height - g) / 2, g, g, 0, 0, 256, 256), l.value.portrait = y.toDataURL("image/jpeg", 0.88).split(",")[1];
      } catch {
        i.value = e.t("تصویر معتبر تا ۸ مگابایت انتخاب کنید.", "Choose an image up to 8 MiB.");
      } finally {
        h == null || h.close(), a.value = !1;
      }
    }
    async function c() {
      if (!a.value) {
        a.value = !0;
        try {
          const r = { name: (l.value.name || "").trim(), phone: (l.value.phone || "").replace(/[۰-۹٠-٩]/g, (d) => d.charCodeAt(0) & 15).trim() };
          l.value.portrait !== t.value.portrait && (r.portrait = l.value.portrait), await He(gn, "put", r), t.value = await He(gn), n.value = !1;
        } catch {
          i.value = e.t("نام و شماره تماس را بررسی کنید.", "Check your details.");
        } finally {
          a.value = !1;
        }
      }
    }
    return (r, d) => {
      var h, y;
      return u(), m(q, null, [
        v("button", {
          class: "profile-button",
          "aria-haspopup": "dialog",
          "aria-label": e.t("نمایهٔ من", "My profile") + " " + (((h = t.value) == null ? void 0 : h.name) || ""),
          disabled: !t.value && !i.value,
          onClick: d[0] || (d[0] = (g) => t.value ? (l.value = { ...t.value }, i.value = "", n.value = !0) : s())
        }, [
          (y = t.value) != null && y.portrait ? (u(), m("img", {
            key: 0,
            class: "staff-photo",
            src: "data:image/jpeg;base64," + t.value.portrait,
            alt: ""
          }, null, 8, Ud)) : (u(), de(De, {
            key: 1,
            class: "staff-placeholder",
            name: "user-round",
            size: 24
          })),
          v("span", null, f(!t.value && i.value ? e.t("تلاش دوباره", "Retry") : e.t("نمایهٔ من", "My profile")), 1)
        ], 8, Ad),
        j(Lt, {
          modelValue: n.value,
          "onUpdate:modelValue": d[5] || (d[5] = (g) => n.value = g),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: se(() => [
            v("form", {
              class: "staff-card-form",
              onSubmit: Ne(c, ["prevent"])
            }, [
              v("div", Ed, [
                l.value.portrait ? (u(), m("img", {
                  key: 0,
                  class: "staff-photo",
                  src: "data:image/jpeg;base64," + l.value.portrait,
                  alt: ""
                }, null, 8, Od)) : (u(), de(De, {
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
                  onClick: d[1] || (d[1] = (g) => r.$refs.photoInput.click())
                }, f(e.t("انتخاب عکس", "Choose photo")), 9, Rd),
                l.value.portrait ? (u(), m("button", {
                  key: 2,
                  type: "button",
                  disabled: a.value,
                  onClick: d[2] || (d[2] = (g) => l.value.portrait = "")
                }, f(e.t("حذف عکس", "Remove photo")), 9, Md)) : A("", !0)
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
                ge(v("input", {
                  "onUpdate:modelValue": d[3] || (d[3] = (g) => l.value.name = g),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [qe, l.value.name]
                ])
              ]),
              v("label", null, [
                W(f(e.t("شماره تماس", "Phone")), 1),
                ge(v("input", {
                  "onUpdate:modelValue": d[4] || (d[4] = (g) => l.value.phone = g),
                  type: "tel",
                  dir: "ltr",
                  maxlength: "20",
                  autocomplete: "tel"
                }, null, 512), [
                  [qe, l.value.phone]
                ])
              ]),
              i.value ? (u(), m("p", Dd, f(i.value), 1)) : A("", !0),
              v("button", { disabled: a.value }, f(e.t("ذخیره", "Save")), 9, Ld)
            ], 32)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ], 64);
    };
  }
};
function Nt(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
function Fd(e, t, l) {
  const n = e.closest(".admin-search"), a = document.createElement("div"), i = document.createElement("div"), s = document.createElement("div");
  a.className = "workspace-results", a.hidden = !0, i.id = "workspace-options", i.setAttribute("role", "listbox"), i.setAttribute("aria-label", l("بخش‌های مدیریت", "Workspaces")), s.className = "search-empty", s.setAttribute("role", "status"), a.append(i, s), n.append(a), e.setAttribute("role", "combobox"), e.setAttribute("aria-autocomplete", "list"), e.setAttribute("aria-expanded", "false"), e.setAttribute("aria-controls", i.id);
  const o = t.map((x) => {
    var R, S, D;
    const I = x.textContent.trim(), w = ((D = (S = (R = x.closest("details")) == null ? void 0 : R.querySelector("summary")) == null ? void 0 : S.firstChild) == null ? void 0 : D.textContent) || "", E = x.hash === "#support" ? "تیکت ticket" : x.hash === "#payments" ? "کیف پول wallet" : "";
    return { link: x, title: I, group: w, terms: [I, w, x.hash.slice(1), E].map(Nt) };
  });
  let c = -1, r = [];
  function d() {
    c = -1, a.hidden = !0, e.removeAttribute("aria-activedescendant"), e.setAttribute("aria-expanded", "false");
  }
  function h() {
    e.value = "", d();
  }
  function y(x) {
    var w;
    if (!r.length) return;
    (w = i.children[c]) == null || w.setAttribute("aria-selected", "false"), c = (x + r.length) % r.length;
    const I = i.children[c];
    I.setAttribute("aria-selected", "true"), e.setAttribute("aria-activedescendant", I.id), I.scrollIntoView({ block: "nearest" });
  }
  function g(x) {
    var w;
    const I = (w = r[x]) == null ? void 0 : w.link;
    I && (h(), I.click(), e.blur());
  }
  function b() {
    const x = Nt(e.value);
    if (!x) return d();
    r = o.filter((I) => I.terms.some((w) => w.includes(x))).sort((I, w) => Number(w.terms[0].includes(x)) - Number(I.terms[0].includes(x))), i.replaceChildren(), c = -1, e.removeAttribute("aria-activedescendant"), r.forEach(({ title: I, group: w }, E) => {
      const R = document.createElement("div");
      if (R.id = "workspace-option-" + E, R.setAttribute("role", "option"), R.setAttribute("aria-selected", "false"), R.textContent = I, w) {
        const S = document.createElement("small");
        S.textContent = w, R.append(S);
      }
      R.onclick = () => g(E), i.append(R);
    }), s.hidden = r.length > 0, s.textContent = r.length ? "" : l("بخشی پیدا نشد. نام کوتاه‌تری بنویسید.", "No match. Try a shorter name."), a.hidden = !1, a.scrollTop = 0, e.setAttribute("aria-expanded", "true"), y(0);
  }
  a.onmousedown = (x) => x.preventDefault(), e.addEventListener("input", b), e.addEventListener("focus", b), e.addEventListener("blur", d), e.addEventListener("keydown", (x) => {
    if (!x.isComposing) {
      if (x.key === "Escape") {
        x.preventDefault(), h();
        return;
      }
      a.hidden || (x.key === "Enter" && (x.preventDefault(), g(c)), (x.key === "ArrowDown" || x.key === "ArrowUp") && (x.preventDefault(), y(c + (x.key === "ArrowDown" ? 1 : -1))));
    }
  });
  for (const x of t) x.addEventListener("click", h);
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
  function c() {
    try {
      localStorage.setItem(n, JSON.stringify(o));
    } catch {
    }
  }
  for (const [r, d, h] of [...Bd, ["سایر", "Other", ""]]) {
    const y = [...s].filter((E) => !h || h.split(" ").includes(E.hash.slice(1)));
    if (!y.length) continue;
    const g = document.createElement("details"), b = document.createElement("summary");
    g.dataset.group = d, b.textContent = l(r, d);
    const x = document.createElement("small");
    x.className = "nav-count", x.textContent = y.length.toLocaleString(document.documentElement.lang), b.append(x), g.append(b);
    const I = /* @__PURE__ */ new Map(), w = { catalog: l("کاتالوگ", "Catalog"), customer: l("مشتریان", "Customers"), identity: l("هویت", "Identity"), content: l("محتوا", "Content") };
    for (const E of y) {
      const R = E.dataset.module || "";
      if (d === "Locations" || !w[R] || y.filter((S) => S.dataset.module === R).length < 2) {
        g.append(E);
        continue;
      }
      if (!I.has(R)) {
        const S = document.createElement("details"), D = document.createElement("summary");
        S.dataset.group = d + "-" + R;
        const M = document.createElement("span");
        M.textContent = w[R], M.className = "branch-title", D.append(M), S.append(D), g.append(S), I.set(R, S), i.push(S), S.open = o[S.dataset.group] ?? !0, o[S.dataset.group] = S.open, D.addEventListener("click", () => {
          o[S.dataset.group] = !S.open, c();
        });
      }
      I.get(R).append(E);
    }
    for (const E of y) s.delete(E);
    g.open = o[d] ?? i.length === 0, o[d] = g.open, b.addEventListener("click", () => {
      o[d] = !g.open, c();
    }), i.push(g), e.append(g);
  }
  return Fd(t, a, l), function(d) {
    var h;
    for (const y of a)
      if (y.hash === d) {
        y.setAttribute("aria-current", "page");
        const g = y.closest("details");
        if (g) {
          g.open = !0;
          const b = (h = g.parentElement) == null ? void 0 : h.closest("details");
          b && (b.open = !0);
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
    const l = e, n = yt(e, "modelValue"), a = t, i = ca(), s = U(), o = U(), c = U(!1), r = U(""), d = U(-1), h = ee(
      () => l.multiple ? n.value ?? [] : n.value == null ? [] : [n.value]
    ), y = ee(
      () => l.options.map(
        (H) => typeof H == "string" ? { value: H, label: H } : H
      )
    ), g = ee(
      () => new Map(y.value.map((H) => [H.value, H.label]))
    ), b = ee(
      () => y.value.map((H) => {
        const _ = l.grouped ? H.group || "سایر" : "";
        return {
          item: H,
          key: _,
          term: Nt(H.label + " " + _ + " " + (H.keywords || ""))
        };
      })
    ), x = ee(() => {
      const H = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const _ = Nt(r.value);
      for (const { item: V, key: T, term: k } of b.value)
        k.includes(_) && (H.has(T) || H.set(T, []), H.get(T).push(V));
      let z = 0;
      return Array.from(H, ([V, T]) => ({
        name: V,
        rows: T.map((k) => ({ ...k, index: z++ }))
      }));
    }), I = ee(() => x.value.flatMap((H) => H.rows)), w = (H) => h.value.includes(H.value), E = (H) => H.disabled || !w(H) && l.multiple && l.max != null && h.value.length >= l.max, R = ee(() => I.value.filter((H) => !E(H)));
    function S(H) {
      d.value = H, xl(
        () => {
          var _, z;
          return (z = (_ = s.value) == null ? void 0 : _.querySelector('[data-active="true"]')) == null ? void 0 : z.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function D() {
      var H;
      S(((H = R.value.find(w) || R.value[0]) == null ? void 0 : H.index) ?? -1);
    }
    Be(R, () => {
      c.value && D();
    }), Be(r, (H) => a("search", H)), Be(
      () => l.disabled,
      (H) => {
        H && J();
      }
    );
    function M() {
      o.value.focus(), c.value ? J() : Q();
    }
    const L = U();
    function N() {
      if (!c.value || !L.value) return;
      const H = s.value.getBoundingClientRect(), _ = L.value, z = Math.max(H.width, 184), V = getComputedStyle(s.value).direction === "rtl" ? H.right - z : H.left, T = innerHeight - H.bottom < 190 && H.top > innerHeight - H.bottom;
      Object.assign(_.style, {
        width: z + "px",
        left: Math.max(8, Math.min(V, innerWidth - z - 8)) + "px",
        top: T ? "auto" : H.bottom + 5 + "px",
        bottom: T ? innerHeight - H.top + 5 + "px" : "auto"
      });
    }
    Be(c, (H, _, z) => {
      !l.navigation || !H || (N(), window.addEventListener("scroll", N, !0), window.addEventListener("resize", N), z(() => {
        window.removeEventListener("scroll", N, !0), window.removeEventListener("resize", N);
      }));
    }, { flush: "post" });
    function Q() {
      l.disabled || c.value || (c.value = !0, D());
    }
    function J() {
      c.value = !1, r.value = "", d.value = -1;
    }
    function me(H) {
      n.value = h.value.filter((_) => _ !== H), o.value.focus();
    }
    function he(H) {
      !H || E(H) || (l.multiple ? (w(H) ? me(H.value) : n.value = [...h.value, H.value], r.value = "") : (l.navigation ? a("navigate", H.value) : n.value = H.value, J()), o.value.focus());
    }
    function ye(H) {
      if (H.isComposing) return;
      if (H.key === "Backspace" && l.multiple && !r.value && h.value.length) {
        H.preventDefault(), me(h.value.at(-1));
        return;
      }
      if (H.key === "Escape" && c.value) {
        H.preventDefault(), H.stopPropagation(), J();
        return;
      }
      if (H.key === "Tab") {
        J();
        return;
      }
      if (H.key === "Enter" || !l.searchable && H.key === " ") {
        H.preventDefault(), c.value ? he(I.value[d.value]) : Q();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(H.key) || l.searchable && ["Home", "End"].includes(H.key) && r.value)
        return;
      H.preventDefault();
      const _ = R.value, z = c.value;
      if (Q(), !_.length) return;
      const V = _.findIndex((k) => k.index === d.value), T = H.key === "Home" ? 0 : H.key === "End" ? _.length - 1 : z ? (V + (H.key === "ArrowDown" ? 1 : -1) + _.length) % _.length : H.key === "ArrowUp" ? _.length - 1 : Math.max(V, 0);
      S(_[T].index);
    }
    function re(H) {
      var _;
      !s.value.contains(H.target) && !((_ = s.value.closest("dialog")) != null && _.contains(H.target)) && J();
    }
    return St(() => document.addEventListener("pointerdown", re)), qt(() => document.removeEventListener("pointerdown", re)), (H, _) => (u(), m("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: _[4] || (_[4] = (z) => {
        s.value.contains(z.relatedTarget) || J();
      })
    }, [
      v("label", { for: B(i) }, f(e.label), 9, Wd),
      v("div", Hd, [
        v("input", {
          ref_key: "input",
          ref: o,
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !h.value.some((z) => z != null && z !== ""),
          id: B(i),
          "aria-expanded": c.value,
          "aria-controls": B(i) + "-list",
          "aria-activedescendant": c.value && d.value >= 0 ? B(i) + "-opt" + d.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: c.value && e.searchable ? r.value : e.multiple ? "" : g.value.get(n.value) ?? n.value ?? "",
          placeholder: c.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: ye,
          onClick: Q,
          onInput: _[0] || (_[0] = (z) => {
            Q(), r.value = z.target.value;
          })
        }, null, 40, Kd),
        e.clearable && h.value.length ? (u(), m("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: _[1] || (_[1] = (z) => {
            n.value = e.multiple ? [] : null, J(), o.value.focus();
          })
        }, " × ", 8, Jd)) : A("", !0),
        v("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": c.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: _[2] || (_[2] = Ne(() => {
          }, ["prevent"])),
          onClick: M
        }, [..._[5] || (_[5] = [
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
      ge(v("div", {
        class: "ck-list",
        ref_key: "popup",
        ref: L,
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: B(i) + "-list",
        onMousedown: _[3] || (_[3] = Ne(() => {
        }, ["prevent"]))
      }, [
        (u(!0), m(q, null, ie(x.value, (z) => (u(), m("div", {
          key: z.name,
          role: z.name ? "group" : void 0,
          "aria-label": z.name || void 0
        }, [
          z.name ? (u(), m("strong", Qd, f(z.name), 1)) : A("", !0),
          (u(!0), m(q, null, ie(z.rows, (V) => (u(), m("div", {
            key: V.value,
            "data-value": V.value,
            role: "option",
            id: B(i) + "-opt" + V.index,
            "aria-selected": w(V),
            "aria-disabled": !!E(V),
            "data-active": d.value === V.index,
            onClick: (T) => he(V)
          }, [
            W(f(V.label), 1),
            v("span", _d, f(w(V) ? "✓" : ""), 1)
          ], 8, Zd))), 128))
        ], 8, Yd))), 128)),
        I.value.length ? A("", !0) : (u(), m("p", ec, f(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Xd), [
        [$l, c.value]
      ]),
      e.multiple && h.value.length ? (u(), m("div", tc, [
        (u(!0), m(q, null, ie(h.value, (z) => (u(), m("span", {
          class: "pill",
          key: z
        }, [
          W(f(g.value.get(z) ?? z), 1),
          v("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (g.value.get(z) ?? z),
            onClick: (V) => me(z)
          }, " × ", 8, lc)
        ]))), 128))
      ])) : A("", !0),
      e.multiple && e.max != null ? (u(), m("small", ac, f(h.value.length) + " از " + f(e.max) + " انتخاب شده", 1)) : A("", !0)
    ], 544));
  }
}, Qe = {
  __name: "SelectBox",
  setup(e) {
    const t = U(), l = Al([]), n = U(), a = U(""), i = U(!1), s = U(!1);
    let o = "";
    function c() {
      var b, x, I;
      const d = (b = t.value) == null ? void 0 : b.querySelector("select");
      if (!d) return;
      const h = Array.from(d.options, (w, E) => ({ label: w.label, value: E, disabled: w.disabled })), y = JSON.stringify(h);
      y !== o && (l.value = h, o = y), n.value = d.selectedIndex < 0 ? null : d.selectedIndex, i.value = d.disabled, s.value = d.required && !d.value;
      const g = d.closest("label");
      a.value = d.getAttribute("aria-label") || ((I = (x = g == null ? void 0 : g.firstChild) == null ? void 0 : x.textContent) == null ? void 0 : I.trim()) || d.name || "انتخاب";
    }
    function r(d) {
      const h = t.value.querySelector("select");
      h.selectedIndex = d, h.dispatchEvent(new Event("change", { bubbles: !0 })), xl(c);
    }
    return St(c), Ys(c), (d, h) => (u(), m("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      v("span", {
        hidden: "",
        onChange: c,
        onInvalidCapture: h[0] || (h[0] = Ne((y) => {
          var g;
          return (g = t.value.querySelector("input")) == null ? void 0 : g.focus();
        }, ["prevent"]))
      }, [
        rt(d.$slots, "default")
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
    const t = e, l = U(!1);
    return Be(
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
      }, null, 40, ic)) : (u(), de(De, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function sc(e, t, { search: l = "", filters: n = {}, sort: a = [], locale: i = "fa" }) {
  const s = Nt(l), o = t.filter((h) => h.searchable !== !1), c = [];
  for (const { key: h, type: y } of t) {
    const g = n[h];
    if (g != null) {
      if (y === "number" || y === "date") {
        const b = y === "number" ? (x) => Number(
          String(x).replace(/[۰-۹٠-٩]/g, (I) => I.charCodeAt(0) & 15)
        ) : String;
        for (const x of ["min", "max"]) {
          if (g[x] == null || g[x] === "") continue;
          const I = b(g[x]);
          c.push(
            (w) => w[h] != null && w[h] !== "" && (x === "min" ? b(w[h]) >= I : b(w[h]) <= I)
          );
        }
      } else if (Array.isArray(g)) {
        if (g.length) {
          const b = new Set(g);
          c.push((x) => b.has(x[h]));
        }
      } else if (Nt(g)) {
        const b = Nt(g);
        c.push((x) => Nt(x[h]).includes(b));
      }
    }
  }
  const r = s || c.length ? e.filter(
    (h) => c.every((y) => y(h)) && (!s || o.some((y) => Nt(h[y.key]).includes(s)))
  ) : e;
  if (!a.length) return r;
  const d = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return r.slice().sort((h, y) => {
    for (const { key: g, desc: b } of a) {
      const x = h[g], I = y[g];
      if (x == null && I == null) continue;
      if (x == null || I == null) return x == null ? 1 : -1;
      const w = typeof x == "number" && typeof I == "number" ? x - I : d(x, I);
      if (w) return b ? -w : w;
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
function Jl(e, t = {}) {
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
  return ve(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (a = l.default) == null ? void 0 : a.call(l),
      t && ve(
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
const Nn = ({ skeleton: e, label: t = "در حال بارگذاری" }) => ve("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  ve("span", { class: e ? "ck-hidden" : "ck-spin" }),
  ve("span", { class: e ? "ck-hidden" : "" }, t)
]);
Nn.props = { skeleton: Boolean, label: String };
const ri = ({ title: e }, { slots: t }) => {
  var l, n;
  return ve("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    ve("h3", e),
    (n = t.default) == null ? void 0 : n.call(t)
  ]);
};
ri.props = ["title"];
const va = ({ modelValue: e, total: t, edges: l, label: n = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
  const s = (c, r) => ve(
    "button",
    {
      type: "button",
      "aria-label": r || (a === "fa" ? "صفحهٔ " : "Page ") + c.toLocaleString(a),
      disabled: c < 1 || c > t || l && !!r && c === e,
      "aria-current": !r && e === c ? "page" : void 0,
      onClick: () => i("update:modelValue", c)
    },
    r ? ve("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": !0, style: { transform: ["اول", "First", "قبلی", "Previous"].includes(r) === (a === "fa") ? "rotate(180deg)" : "none" } }, [ve("path", { fill: "none", stroke: "currentColor", "stroke-width": 2, d: ["اول", "First", "آخر", "Last"].includes(r) ? "M12 6l-6 6 6 6 M19 6l-6 6 6 6" : "M15 6l-6 6 6 6" })]) : c.toLocaleString(a)
  ), o = Math.max(1, Math.min(e - 1, t - 2));
  return ve("nav", { class: "ck-pages", "aria-label": n }, [
    l && s(1, a === "fa" ? "اول" : "First"),
    s(e - 1, a === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (c, r) => s(o + r)),
    s(e + 1, a === "fa" ? "بعدی" : "Next"),
    l && s(t, a === "fa" ? "آخر" : "Last")
  ]);
};
va.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
va.emits = ["update:modelValue"];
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
    const t = e, l = yt(e, "modelValue"), n = U(l.value), a = U();
    let i;
    Be(l, (r) => {
      clearTimeout(i), n.value = r;
    });
    function s() {
      clearTimeout(i), l.value = n.value;
    }
    function o() {
      n.value = "", s();
    }
    function c() {
      clearTimeout(i), i = setTimeout(s, t.delay);
    }
    return qt(() => clearTimeout(i)), (r, d) => (u(), m("div", {
      class: "ck-search",
      onClick: d[2] || (d[2] = (h) => a.value.focus())
    }, [
      rt(r.$slots, "default"),
      ge(v("input", {
        ref_key: "field",
        ref: a,
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": d[0] || (d[0] = (h) => n.value = h),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: c,
        onKeydown: [
          Gt(Ne(s, ["prevent"]), ["enter"]),
          Gt(Ne(o, ["prevent"]), ["esc"])
        ]
      }, null, 40, dc), [
        [qe, n.value]
      ]),
      e.clearLabel && n.value ? (u(), m("button", {
        key: 0,
        type: "button",
        class: "clear-query",
        "aria-label": e.clearLabel,
        onClick: d[1] || (d[1] = (h) => {
          o(), a.value.focus();
        })
      }, [...d[3] || (d[3] = [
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
      ])], 8, cc)) : A("", !0)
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
      e.busy ? (u(), m("span", mc)) : rt(t.$slots, "icon", { key: 1 }),
      rt(t.$slots, "default")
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
    const t = e, l = ee(
      () => t.calendar === "gregory" ? Uo : bc
    ), n = (V) => l.value.parts(V), a = (V, T) => l.value.start(V, T), i = (V) => l.value.display(V), s = (V) => l.value.parse(V), o = ee(() => l.value.months), c = yt(e, "modelValue"), r = ca(), d = U(), h = U(), y = U(""), g = U(""), b = U(bn()), x = U(bn()), I = ee(
      () => t.min ? Math.max(Zi, ba(t.min)) : Zi
    ), w = ee(
      () => t.max ? Math.min(_i, ba(t.max)) : _i
    ), E = ee(() => c.value ? ba(c.value) : null), R = ee(() => n(b.value)), S = ee(() => a(R.value.year, R.value.month)), D = ee(
      () => R.value.month === 12 ? a(R.value.year + 1) : a(R.value.year, R.value.month + 1)
    ), M = ee(
      () => Array.from(
        { length: Math.max(0, n(w.value).year - n(I.value).year + 1) },
        (V, T) => n(I.value).year + T
      )
    );
    function L(V) {
      return V >= I.value && V <= w.value;
    }
    function N(V = "") {
      var T;
      g.value = V, (T = h.value) == null || T.setCustomValidity(V);
    }
    function Q(V) {
      N(
        V == null ? y.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : L(V) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    Be(
      [c, h, l],
      ([V]) => {
        const T = V ? ba(V) : null;
        y.value = T === null ? "" : Number.isFinite(T) ? i(T) : V, V ? Q(T) : N();
      },
      { immediate: !0 }
    ), Be([I, w], () => Q(s(y.value)));
    function J() {
      const V = s(y.value);
      Q(V), g.value || (c.value = V === null ? "" : jn(V), V !== null && (y.value = i(V)));
    }
    function me(V) {
      L(V) && (c.value = jn(V), y.value = i(V), N(), d.value.close());
    }
    function he() {
      y.value = "", c.value = "", N(), d.value.close(), h.value.focus();
    }
    function ye(V, T = !0) {
      b.value = Math.max(I.value, Math.min(w.value, V)), T && xl(() => {
        var k;
        return (k = d.value.querySelector('[tabindex="0"]')) == null ? void 0 : k.focus();
      });
    }
    function re() {
      x.value = bn(), d.value.showModal(), ye(Number.isFinite(E.value) ? E.value : x.value);
    }
    function H(V, T, k = !1) {
      const $ = T === 12 ? a(V + 1) : a(V, T + 1);
      ye(Math.min(a(V, T) + R.value.date - 1, $ - 1), k);
    }
    function _(V, T = !1) {
      const { year: k, month: $ } = n(V > 0 ? D.value : S.value - 1);
      H(k, $, T);
    }
    function z(V) {
      const T = b.value, k = getComputedStyle(d.value).direction === "rtl", $ = {
        ArrowLeft: k ? 1 : -1,
        ArrowRight: k ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -kn(T),
        End: 6 - kn(T)
      }[V.key];
      if ($ !== void 0) ye(T + $);
      else if (["PageUp", "PageDown"].includes(V.key)) {
        const X = V.key === "PageUp" ? -1 : 1;
        V.shiftKey ? H(R.value.year + X, R.value.month, !0) : _(X, !0);
      } else return;
      V.preventDefault();
    }
    return (V, T) => (u(), m("div", kc, [
      v("label", { for: B(r) }, f(e.label), 9, wc),
      v("div", Cc, [
        ge(v("input", {
          ref_key: "input",
          ref: h,
          id: B(r),
          "onUpdate:modelValue": T[0] || (T[0] = (k) => y.value = k),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!g.value,
          "aria-describedby": B(r) + "hint",
          onInput: T[1] || (T[1] = (k) => N()),
          onInvalid: T[2] || (T[2] = (k) => Q(s(y.value))),
          onBlur: J,
          onKeydown: [
            Gt(Ne(J, ["prevent"]), ["enter"]),
            Gt(Ne(re, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, $c), [
          [qe, y.value]
        ]),
        v("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || I.value > w.value,
          onClick: re
        }, [...T[10] || (T[10] = [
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
        id: B(r) + "hint",
        "aria-live": "polite",
        class: nt({ "ck-error": g.value })
      }, f(g.value || "سال / ماه / روز"), 11, xc),
      v("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: d,
        "aria-label": "انتخاب " + e.label,
        onClick: T[9] || (T[9] = Ne((k) => d.value.close(), ["self"]))
      }, [
        v("div", null, [
          v("div", Ic, [
            v("strong", null, f(e.label), 1),
            v("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: T[3] || (T[3] = (k) => d.value.close())
            }, " × ")
          ]),
          v("div", Pc, [
            v("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: S.value <= I.value,
              onClick: T[4] || (T[4] = (k) => _(-1))
            }, " ‹ ", 8, Tc),
            j(Qe, null, {
              default: se(() => [
                v("select", {
                  "aria-label": "ماه",
                  value: R.value.month,
                  onChange: T[5] || (T[5] = (k) => H(R.value.year, +k.target.value))
                }, [
                  (u(!0), m(q, null, ie(o.value, (k, $) => (u(), m("option", {
                    key: k,
                    value: $ + 1,
                    disabled: $ + 1 < (R.value.year === n(I.value).year ? n(I.value).month : 1) || $ + 1 > (R.value.year === n(w.value).year ? n(w.value).month : 12)
                  }, f(k), 9, Uc))), 128))
                ], 40, Ac)
              ]),
              _: 1
            }),
            j(Qe, null, {
              default: se(() => [
                v("select", {
                  "aria-label": "سال",
                  value: R.value.year,
                  onChange: T[6] || (T[6] = (k) => H(+k.target.value, R.value.month))
                }, [
                  (u(!0), m(q, null, ie(M.value, (k) => (u(), m("option", {
                    key: k,
                    value: k
                  }, f(B(Ul)(k)), 9, Oc))), 128))
                ], 40, Ec)
              ]),
              _: 1
            }),
            v("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: D.value > w.value,
              onClick: T[7] || (T[7] = (k) => _(1))
            }, " › ", 8, Rc)
          ]),
          v("div", {
            class: "ck-grid",
            onKeydown: z
          }, [
            (u(), m(q, null, ie(["ش", "ی", "د", "س", "چ", "پ", "ج"], (k) => v("small", { key: k }, f(k), 1)), 64)),
            (u(!0), m(q, null, ie(B(kn)(S.value), (k) => (u(), m("span", {
              key: "pad" + k
            }))), 128)),
            (u(!0), m(q, null, ie(D.value - S.value, (k) => (u(), m("button", {
              type: "button",
              key: k,
              "aria-label": B(Ul)(k) + " " + o.value[R.value.month - 1] + " " + B(Ul)(R.value.year),
              tabindex: S.value + k - 1 === b.value ? 0 : -1,
              disabled: !L(S.value + k - 1),
              "aria-current": S.value + k - 1 === x.value ? "date" : void 0,
              "aria-pressed": S.value + k - 1 === E.value,
              onClick: ($) => me(S.value + k - 1)
            }, f(B(Ul)(k)), 9, Mc))), 128))
          ], 32),
          v("div", Nc, [
            v("button", {
              type: "button",
              disabled: !L(x.value),
              onClick: T[8] || (T[8] = (k) => me(x.value))
            }, " امروز", 8, jc),
            e.required ? A("", !0) : (u(), m("button", {
              key: 0,
              type: "button",
              onClick: he
            }, " پاک کردن "))
          ])
        ])
      ], 8, Vc)
    ]));
  }
}, Dc = { class: "ck-field" }, Lc = ["for"], qc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Fc = ["value"], Bc = ["aria-required", "id", "aria-describedby", "aria-invalid"], zc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Wc = ["id"], Hc = { key: 0 }, Ze = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = yt(e, "modelValue"), l = ca();
    return (n, a) => (u(), m("div", Dc, [
      v("label", { for: B(l) }, f(e.label), 9, Lc),
      e.options ? (u(), de(Qe, { key: 0 }, {
        default: se(() => [
          ge(v("select", dl(n.$attrs, {
            "aria-required": !!n.$attrs.required || n.$attrs.required === "",
            id: B(l),
            "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
            "aria-describedby": B(l) + "-hint",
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
      })) : e.multiline ? ge((u(), m("textarea", dl({ key: 1 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: B(l),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": B(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Bc)), [
        [qe, t.value]
      ]) : ge((u(), m("input", dl({ key: 2 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: B(l),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": B(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, zc)), [
        [Po, t.value]
      ]),
      v("small", {
        id: B(l) + "-hint",
        class: nt({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        W(f(e.error || e.help), 1),
        e.counter && !e.error && n.$attrs.maxlength ? (u(), m("span", Hc, f(String(t.value ?? "").length) + " از " + f(n.$attrs.maxlength) + " نویسه", 1)) : A("", !0)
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
    const l = e, n = yt(e, "modelValue"), a = t, i = U({});
    Be(n, (o) => {
      o && (i.value = Object.fromEntries(
        l.columns.map((c) => [
          c.key,
          JSON.parse(
            JSON.stringify(
              l.filters[c.key] ?? (c.options ? [] : ["number", "date"].includes(c.type) ? {} : "")
            )
          )
        ])
      ));
    });
    function s() {
      const o = {};
      for (const [c, r] of Object.entries(i.value))
        r != null && (typeof r == "object" ? Object.values(r).some((d) => d != null && d !== "") : String(r).trim()) && (o[c] = r);
      a("apply", o), n.value = !1;
    }
    return (o, c) => n.value ? (u(), m("div", Kc, [
      n.value ? (u(), m("form", {
        key: 0,
        class: "dt-form",
        onSubmit: Ne(s, ["prevent"])
      }, [
        (u(!0), m(q, null, ie(e.columns, (r) => (u(), m(q, {
          key: r.key
        }, [
          r.options ? (u(), de(Kt, {
            key: 0,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (d) => i.value[r.key] = d,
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
                "onUpdate:modelValue": (d) => i.value[r.key].min = d
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              j(Fa, {
                label: "تا تاریخ",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (d) => i.value[r.key].max = d
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64)) : (u(), m(q, { key: 1 }, [
              j(Ze, {
                label: "حداقل",
                type: "number",
                step: "any",
                modelValue: i.value[r.key].min,
                "onUpdate:modelValue": (d) => i.value[r.key].min = d
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              j(Ze, {
                label: "حداکثر",
                type: "number",
                step: "any",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (d) => i.value[r.key].max = d
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64))
          ])) : (u(), de(Ze, {
            key: 2,
            label: r.label,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (d) => i.value[r.key] = d
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        v("div", Gc, [
          j(lt, { type: "submit" }, {
            default: se(() => [...c[1] || (c[1] = [
              W("اعمال فیلتر", -1)
            ])]),
            _: 1
          }),
          j(lt, {
            variant: "ghost",
            onClick: c[0] || (c[0] = (r) => {
              a("apply", {}), n.value = !1;
            })
          }, {
            default: se(() => [...c[2] || (c[2] = [
              W("پاک کردن همه", -1)
            ])]),
            _: 1
          })
        ])
      ], 32)) : A("", !0)
    ])) : A("", !0);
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
}, Jf = { class: "record-actions" }, Gf = { key: 0 }, Xf = ["colspan"], Yf = { class: "dt-message" }, Qf = {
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
    function a(G, C) {
      var p;
      !G.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((p = window.getSelection()) != null && p.toString()) && n("open", C);
    }
    const i = yt(e, "selected"), s = ee(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), o = U(!1), c = ca(), r = U(1), d = U(l.sizes[0]), h = U(""), y = U({}), g = U([]), b = U(/* @__PURE__ */ new Set()), x = U(!1), I = U(!1), w = Al({ rows: [], total: 0 }), E = U(!1), R = U(!1), S = U(0), D = ee(() => l.loading || E.value), M = ee(
      () => l.error || (R.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), L = (G) => G.toLocaleString(l.locale), N = (G) => G[l.rowKey], Q = ee(
      () => l.columns.filter((G) => G.filterable !== !1)
    ), J = ee((G) => {
      const C = {
        locale: l.locale,
        search: s.value.search ? h.value : "",
        sort: s.value.sort ? g.value : [],
        filters: s.value.filters ? { ...y.value } : {}
      };
      return G && G.search === C.search && G.locale === C.locale && JSON.stringify(G.sort) === JSON.stringify(C.sort) && JSON.stringify(G.filters) === JSON.stringify(C.filters) ? G : C;
    }), me = ee(() => [...l.sizes].sort((G, C) => G - C)), he = ee(() => s.value.pagination ? d.value : 0);
    Be(
      [J, he],
      () => {
        r.value = 1, b.value.clear();
      },
      { flush: "sync" }
    ), Be(
      () => l.sizes,
      (G) => {
        G.includes(d.value) || (d.value = G[0]);
      }
    ), Be(
      () => s.value.selection,
      () => i.value = []
    ), Be(
      () => s.value.multiSort,
      (G) => {
        G || (g.value = g.value.slice(0, 1));
      }
    );
    const ye = ee(
      () => l.loadPage ? w.value.rows : sc(l.rows, l.columns, J.value)
    ), re = ee(
      () => l.loadPage ? w.value.total : ye.value.length
    ), H = ee(
      () => he.value ? Math.max(1, Math.ceil(re.value / he.value)) : 1
    );
    Be([r], () => b.value.clear()), Be(H, (G) => {
      r.value > G && (r.value = G);
    });
    const _ = ee(
      () => l.loadPage ? ye.value : oc(ye.value, r.value, he.value)
    );
    Be(_, (G) => n("visible", G), { immediate: !0 }), Be(
      [() => l.loadPage, J, r, he, S],
      async ([G, C, p, K], we, ke) => {
        if (E.value = !1, R.value = !1, !G) return;
        const Fe = new AbortController();
        ke(() => Fe.abort()), E.value = !0;
        try {
          const Ge = await G(
            {
              ...C,
              sort: JSON.parse(JSON.stringify(C.sort)),
              filters: JSON.parse(JSON.stringify(C.filters)),
              page: p,
              size: K
            },
            Fe.signal
          );
          if (Fe.signal.aborted) return;
          if (!Array.isArray(Ge.rows) || !Number.isSafeInteger(Ge.total) || Ge.total < 0)
            throw Error("Invalid page");
          w.value = Ge, n("loaded", Ge.total);
        } catch (Ge) {
          Fe.signal.aborted || (R.value = !0, n("load-error", Ge));
        } finally {
          Fe.signal.aborted || (E.value = !1);
        }
      },
      { immediate: !0 }
    );
    function z() {
      S.value++, n("retry");
    }
    const V = ee(() => new Set(i.value)), T = ee(
      () => _.value.filter((G) => V.value.has(N(G))).length
    );
    function k(G) {
      const C = new Set(i.value);
      for (const p of _.value)
        G ? C.add(N(p)) : C.delete(N(p));
      i.value = [...C];
    }
    function $(G, C) {
      const p = N(G);
      i.value = s.value.selection === "single" ? [p] : C ? [...i.value, p] : i.value.filter((K) => K !== p);
    }
    function X(G) {
      b.value.has(G) ? b.value.delete(G) : b.value.add(G);
    }
    const Re = ee(
      () => l.storageKey && s.value.persist ? "ck:table:1:" + l.storageKey : null
    ), Ae = U(!0);
    function Pe() {
      try {
        return Re.value ? JSON.parse(localStorage.getItem(Re.value)) : null;
      } catch {
        return Ae.value = !1, null;
      }
    }
    const Ke = Pe();
    l.sizes.includes(Ke == null ? void 0 : Ke.size) && (d.value = Ke.size);
    const be = U(Jl(l.columns, Ke));
    Be(Re, () => {
      Ae.value = !0;
      const G = Pe();
      be.value = Jl(l.columns, G), d.value = l.sizes.includes(G == null ? void 0 : G.size) ? G.size : l.sizes[0];
    }), Be(
      () => l.columns,
      (G) => be.value = Jl(G, be.value)
    );
    const at = U(!1);
    Be(
      [be, d, at],
      ([G, C, p]) => {
        if (Re.value && !p)
          try {
            localStorage.setItem(Re.value, JSON.stringify({ ...G, size: C })), Ae.value = !0;
          } catch {
            Ae.value = !1;
          }
      },
      { deep: !0 }
    );
    const pe = ee(
      () => ["density", "hide", "reorder", "pin"].some((G) => s.value[G])
    ), Y = ee(() => new Map(l.columns.map((G) => [G.key, G]))), ne = ee(() => s.value.pin ? be.value.pin : null), P = ee(() => (s.value.reorder ? be.value.order : [...Y.value.keys()]).filter((C) => !s.value.hide || !be.value.hidden.includes(C)).map((C) => Y.value.get(C)).sort((C, p) => +(p.key === ne.value) - +(C.key === ne.value))), O = ee(
      () => +!!s.value.selection + +!!s.value.details + +!!s.value.actions
    ), F = ee(() => {
      const G = s.value.reorder ? be.value.order : [...Y.value.keys()];
      return ne.value ? [ne.value, ...G.filter((C) => C !== ne.value)] : G;
    });
    function ae(G, C) {
      const p = [...F.value];
      !p[G + C] || p[G] === ne.value || p[G + C] === ne.value || (p.splice(G + C, 0, ...p.splice(G, 1)), be.value.order = p);
    }
    function Z(G) {
      G.some((C) => Y.value.has(C)) && (be.value.hidden = be.value.order.filter((C) => !G.includes(C)), be.value.hidden.includes(ne.value) && (be.value.pin = null));
    }
    function te() {
      be.value = Jl(l.columns), d.value = l.sizes[0];
    }
    function ce(G, C) {
      const p = be.value.order;
      p.splice(G + C, 0, ...p.splice(G, 1));
    }
    function ue(G) {
      return s.value.resize ? be.value.widths[G.key] : G.width || 150;
    }
    function oe(G, C) {
      be.value.widths[G.key] = Math.max(100, Math.min(600, C));
    }
    function le(G) {
      return getComputedStyle(G).direction === "rtl";
    }
    function xe(G, C) {
      const p = G.currentTarget, K = le(p) ? -1 : 1, we = ue(C), ke = G.clientX;
      p.setPointerCapture(G.pointerId), at.value = !0, p.onpointermove = (Fe) => oe(C, we + K * (Fe.clientX - ke)), p.onlostpointercapture = () => {
        p.onpointermove = null, at.value = !1;
      };
    }
    function fe(G) {
      return J.value.sort.find((C) => C.key === G.key);
    }
    function Ve() {
      g.value = [];
    }
    function $e(G, C) {
      g.value = uc(
        g.value,
        G.key,
        s.value.multiSort && (C.shiftKey || o.value)
      );
    }
    function Ue() {
      const G = rc(
        l.loadPage ? _.value : ye.value,
        P.value.filter((p) => p.exportable !== !1)
      ), C = document.createElement("a");
      C.href = URL.createObjectURL(
        new Blob([G], { type: "text/csv;charset=utf-8" })
      ), C.download = l.title + ".csv", C.click(), setTimeout(() => URL.revokeObjectURL(C.href), 1e3);
    }
    const ze = U(), Te = U(!1), dt = U(""), We = U(!1), tt = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, st = ee(
      () => l.views.includes(dt.value) ? dt.value : Te.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let Vt;
    St(() => {
      l.views.length > 1 && (Vt = new ResizeObserver(
        ([G]) => Te.value = G.contentRect.width < 580
      ), Vt.observe(ze.value));
    }), qt(() => Vt == null ? void 0 : Vt.disconnect());
    const Ft = ee(() => l.imageKey && s.value.images !== !1), Ee = U("");
    return (G, C) => (u(), m("section", {
      ref_key: "host",
      ref: ze,
      class: nt(["dt", { "dt-more": We.value }]),
      "data-view": st.value,
      "data-density": s.value.density ? be.value.density : "normal"
    }, [
      v("div", Qc, [
        v("h2", null, [
          W(f(e.title) + " ", 1),
          v("small", null, f(L(re.value)), 1)
        ]),
        e.views.length > 1 ? (u(), m("div", Zc, [
          (u(!0), m(q, null, ie(e.views, (p) => (u(), m("button", {
            type: "button",
            key: p,
            title: tt[p][0],
            "aria-label": tt[p][0],
            "aria-pressed": st.value === p,
            onClick: (K) => dt.value = p
          }, [
            j(De, {
              name: tt[p][1],
              size: 17
            }, null, 8, ["name"]),
            v("span", null, f(tt[p][0]), 1)
          ], 8, _c))), 128))
        ])) : A("", !0),
        s.value.sort && s.value.multiSort && st.value === "table" ? rt(G.$slots, "sortTools", {
          key: 1,
          clear: Ve,
          orders: J.value.sort
        }) : A("", !0),
        rt(G.$slots, "toolbar")
      ]),
      s.value.search || s.value.filters || pe.value || s.value.csv || s.value.multiSort && s.value.sort ? (u(), m("div", ef, [
        s.value.search ? (u(), de(fc, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: h.value,
          "onUpdate:modelValue": C[0] || (C[0] = (p) => h.value = p),
          label: "جست‌وجو در " + e.title
        }, {
          default: se(() => [
            j(De, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["clear-label", "delay", "modelValue", "label"])) : A("", !0),
        s.value.filters ? (u(), de(lt, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": I.value,
          onClick: C[1] || (C[1] = (p) => {
            I.value = !I.value, x.value = !1, We.value = !1;
          })
        }, {
          default: se(() => [
            j(De, {
              name: "funnel",
              size: 16
            }),
            C[19] || (C[19] = W("فیلتر ", -1)),
            Object.keys(y.value).length ? (u(), m("span", tf, f(L(Object.keys(y.value).length)), 1)) : A("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : A("", !0),
        pe.value || s.value.csv || s.value.sort && s.value.multiSort ? (u(), m("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": We.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: C[2] || (C[2] = (p) => {
            We.value = !We.value, x.value = !1, I.value = !1;
          })
        }, [
          j(De, { name: "ellipsis" })
        ], 8, lf)) : A("", !0),
        s.value.sort && s.value.multiSort && !G.$slots.sortTools ? ge((u(), de(lt, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": o.value,
          size: "sm",
          variant: o.value ? "soft" : "outline",
          onClick: C[3] || (C[3] = (p) => o.value = !o.value)
        }, {
          default: se(() => [
            j(De, {
              name: "list-filter",
              size: 16
            }),
            C[20] || (C[20] = W("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [$l, We.value]
        ]) : A("", !0),
        pe.value ? ge((u(), de(lt, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": x.value,
          onClick: C[4] || (C[4] = (p) => {
            x.value = !x.value, I.value = !1;
          })
        }, {
          default: se(() => [
            j(De, {
              name: "sliders-horizontal",
              size: 16
            }),
            C[21] || (C[21] = W("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [$l, We.value]
        ]) : A("", !0),
        s.value.csv ? ge((u(), de(lt, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: D.value || !!M.value || !_.value.length,
          onClick: Ue
        }, {
          default: se(() => [
            j(De, {
              name: "download",
              size: 16
            }),
            W(f(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [$l, We.value]
        ]) : A("", !0)
      ])) : A("", !0),
      s.value.filters ? (u(), de(Xc, {
        key: 1,
        modelValue: I.value,
        "onUpdate:modelValue": C[5] || (C[5] = (p) => I.value = p),
        columns: Q.value,
        filters: y.value,
        onApply: C[6] || (C[6] = (p) => y.value = p)
      }, null, 8, ["modelValue", "columns", "filters"])) : A("", !0),
      x.value ? rt(G.$slots, "displaySettings", {
        key: 2,
        pinned: ne.value,
        ordered: F.value,
        shown: P.value.map((p) => p.key),
        choose: Z,
        prefs: be.value,
        features: s.value,
        move: ae,
        reset: te,
        saved: Ae.value,
        close: () => x.value = !1
      }, () => [
        v("div", af, [
          v("div", nf, [
            s.value.density ? (u(), m("label", sf, [
              C[23] || (C[23] = W("تراکم ردیف‌ها ", -1)),
              j(Qe, null, {
                default: se(() => [
                  ge(v("select", {
                    "onUpdate:modelValue": C[7] || (C[7] = (p) => be.value.density = p)
                  }, [...C[22] || (C[22] = [
                    v("option", { value: "compact" }, "فشرده", -1),
                    v("option", { value: "normal" }, "معمولی", -1),
                    v("option", { value: "comfortable" }, "باز", -1)
                  ])], 512), [
                    [it, be.value.density]
                  ])
                ]),
                _: 1
              })
            ])) : A("", !0),
            s.value.pin ? (u(), m("p", of, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : A("", !0),
            (u(!0), m(q, null, ie(be.value.order, (p, K) => {
              var we, ke;
              return u(), m("div", {
                class: "dt-config",
                key: p
              }, [
                v("label", null, [
                  s.value.hide ? (u(), m("input", {
                    key: 0,
                    type: "checkbox",
                    checked: !be.value.hidden.includes(p),
                    disabled: P.value.length === 1 && P.value[0].key === p,
                    onChange: (Fe) => be.value.hidden = Fe.target.checked ? be.value.hidden.filter((Ge) => Ge !== p) : [...be.value.hidden, p]
                  }, null, 40, uf)) : A("", !0),
                  W(f((we = Y.value.get(p)) == null ? void 0 : we.label), 1)
                ]),
                s.value.pin ? (u(), m("button", {
                  key: 0,
                  type: "button",
                  "aria-pressed": be.value.pin === p,
                  "aria-label": "ثابت کردن " + ((ke = Y.value.get(p)) == null ? void 0 : ke.label),
                  onClick: (Fe) => be.value.pin = be.value.pin === p ? null : p
                }, f(be.value.pin === p ? "آزاد" : "ثابت"), 9, rf)) : A("", !0),
                s.value.reorder ? (u(), m(q, { key: 1 }, [
                  v("button", {
                    type: "button",
                    disabled: K === 0,
                    "aria-label": "بالا " + p,
                    onClick: (Fe) => ce(K, -1)
                  }, " ↑", 8, df),
                  v("button", {
                    type: "button",
                    disabled: K === be.value.order.length - 1,
                    "aria-label": "پایین " + p,
                    onClick: (Fe) => ce(K, 1)
                  }, " ↓ ", 8, cf)
                ], 64)) : A("", !0)
              ]);
            }), 128)),
            Ae.value ? A("", !0) : (u(), m("p", ff, "ذخیرهٔ محلی در دسترس نیست.")),
            j(lt, {
              variant: "outline",
              onClick: C[8] || (C[8] = (p) => {
                be.value = B(Jl)(l.columns), d.value = e.sizes[0];
              })
            }, {
              default: se(() => [...C[24] || (C[24] = [
                W("بازنشانی نمایش", -1)
              ])]),
              _: 1
            }),
            j(lt, {
              onClick: C[9] || (C[9] = (p) => x.value = !1)
            }, {
              default: se(() => [...C[25] || (C[25] = [
                W("پایان", -1)
              ])]),
              _: 1
            })
          ])
        ])
      ]) : A("", !0),
      Object.keys(J.value.filters).length ? (u(), m("div", vf, [
        (u(!0), m(q, null, ie(Object.keys(J.value.filters), (p) => {
          var K;
          return u(), m("button", {
            type: "button",
            class: "pill",
            key: p,
            onClick: (we) => delete y.value[p]
          }, f((K = Y.value.get(p)) == null ? void 0 : K.label) + " × ", 9, mf);
        }), 128))
      ])) : A("", !0),
      i.value.length && s.value.selection ? (u(), m("div", hf, [
        v("strong", null, f(L(i.value.length)) + " انتخاب", 1),
        s.value.bulk && !D.value && !M.value ? rt(G.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : A("", !0),
        v("button", {
          type: "button",
          onClick: C[10] || (C[10] = (p) => i.value = [])
        }, "لغو انتخاب")
      ])) : A("", !0),
      st.value !== "table" ? (u(), m("div", yf, [
        s.value.selection === "multiple" ? (u(), m("label", pf, [
          v("input", {
            type: "checkbox",
            disabled: D.value || !!M.value || !_.value.length,
            checked: !!_.value.length && T.value === _.value.length,
            indeterminate: T.value > 0 && T.value < _.value.length,
            onChange: C[11] || (C[11] = (p) => k(p.target.checked))
          }, null, 40, gf),
          C[26] || (C[26] = W(" انتخاب صفحه", -1))
        ])) : A("", !0),
        s.value.sort ? (u(), de(Qe, { key: 1 }, {
          default: se(() => [
            ge(v("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": C[12] || (C[12] = (p) => Ee.value = p),
              onChange: C[13] || (C[13] = (p) => {
                Ee.value ? $e(Y.value.get(Ee.value), p) : g.value = [], Ee.value = "";
              })
            }, [
              C[27] || (C[27] = v("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (u(!0), m(q, null, ie(P.value.filter((p) => p.sortable !== !1), (p) => (u(), m("option", {
                key: p.key,
                value: p.key
              }, f(p.label) + " " + f(fe(p) ? fe(p).desc ? "↓" : "↑" : ""), 9, bf))), 128))
            ], 544), [
              [it, Ee.value]
            ])
          ]),
          _: 1
        })) : A("", !0),
        (u(!0), m(q, null, ie(J.value.sort, (p) => (u(), m("button", {
          key: p.key,
          type: "button",
          class: "pill",
          onClick: (K) => $e(Y.value.get(p.key), K)
        }, f(Y.value.get(p.key).label) + " " + f(p.desc ? "↓" : "↑"), 9, kf))), 128)),
        J.value.sort.length ? (u(), m("button", {
          key: 2,
          type: "button",
          onClick: C[14] || (C[14] = (p) => g.value = [])
        }, " پاک کردن ترتیب ")) : A("", !0)
      ])) : A("", !0),
      st.value !== "table" && !D.value && !M.value && _.value.length ? (u(), m("div", wf, [
        (u(!0), m(q, null, ie(_.value, (p) => (u(), m("article", {
          onClick: (K) => a(K, p),
          key: N(p),
          class: nt({ "dt-chosen": V.value.has(N(p)) })
        }, [
          v("div", $f, [
            s.value.selection ? (u(), m("input", {
              key: 0,
              type: s.value.selection === "single" ? "radio" : "checkbox",
              name: B(c),
              "aria-label": "انتخاب " + N(p),
              checked: V.value.has(N(p)),
              onChange: (K) => $(p, K.target.checked)
            }, null, 40, Sf)) : A("", !0),
            Ft.value ? (u(), de(Qi, {
              key: 1,
              src: p[e.imageKey],
              alt: p[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : A("", !0),
            v("div", xf, [
              rt(G.$slots, "heading", { row: p }, () => [
                v("bdi", null, f(p[P.value[0].key]), 1)
              ])
            ]),
            s.value.actions ? rt(G.$slots, "actions", {
              key: 2,
              row: p
            }) : A("", !0)
          ]),
          v("dl", null, [
            (u(!0), m(q, null, ie(P.value.slice(1), (K) => (u(), m("div", {
              key: K.key
            }, [
              v("dt", null, f(K.label), 1),
              v("dd", null, [
                rt(G.$slots, "cell-" + K.key, {
                  row: p,
                  value: p[K.key]
                }, () => [
                  v("bdi", null, f(K.format ? K.format(p[K.key]) : p[K.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          s.value.details ? (u(), m("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": b.value.has(N(p)),
            onClick: (K) => X(N(p))
          }, [
            W(f(b.value.has(N(p)) ? "بستن جزئیات" : "جزئیات"), 1),
            j(De, {
              name: "chevron-down",
              size: 15
            })
          ], 8, Vf)) : A("", !0),
          s.value.details && b.value.has(N(p)) ? (u(), m("div", If, [
            rt(G.$slots, "details", { row: p })
          ])) : A("", !0)
        ], 10, Cf))), 128))
      ])) : A("", !0),
      st.value === "table" ? (u(), m("div", {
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
            width: P.value.reduce((p, K) => p + ue(K), O.value * 48 + (s.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          v("colgroup", null, [
            s.value.selection ? (u(), m("col", Af)) : A("", !0),
            s.value.details ? (u(), m("col", Uf)) : A("", !0),
            (u(!0), m(q, null, ie(P.value, (p) => (u(), m("col", {
              key: p.key,
              style: rl({ width: ue(p) + "px" })
            }, null, 4))), 128)),
            s.value.actions ? (u(), m("col", {
              key: 2,
              style: rl({ width: e.actionWidth + "px" })
            }, null, 4)) : A("", !0)
          ]),
          v("thead", null, [
            v("tr", null, [
              s.value.selection ? (u(), m("th", Ef, [
                s.value.selection === "multiple" ? (u(), m("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: D.value || !!M.value || !_.value.length,
                  checked: !!_.value.length && T.value === _.value.length,
                  indeterminate: T.value > 0 && T.value < _.value.length,
                  onChange: C[15] || (C[15] = (p) => k(p.target.checked))
                }, null, 40, Of)) : (u(), m("span", Rf, "انتخاب"))
              ])) : A("", !0),
              s.value.details ? (u(), m("th", Mf, [...C[28] || (C[28] = [
                v("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : A("", !0),
              (u(!0), m(q, null, ie(P.value, (p) => {
                var K;
                return u(), m("th", {
                  key: p.key,
                  scope: "col",
                  class: nt({ "dt-pin": ne.value === p.key }),
                  "aria-sort": fe(p) && ((K = J.value.sort[0]) == null ? void 0 : K.key) === p.key ? fe(p).desc ? "descending" : "ascending" : void 0
                }, [
                  s.value.sort && p.sortable !== !1 ? (u(), m("button", {
                    key: 0,
                    type: "button",
                    onClick: (we) => $e(p, we),
                    title: s.value.multiSort ? "با Shift چند ستون را مرتب کنید" : p.label
                  }, [
                    rt(G.$slots, "sortLabel", {
                      column: p,
                      order: fe(p),
                      rank: J.value.sort.indexOf(fe(p)) + 1,
                      multi: o.value && s.value.multiSort
                    }, () => [
                      W(f(p.label) + " ", 1),
                      v("span", null, f(fe(p) ? fe(p).desc ? "↓" : "↑" : "") + f(fe(p) && g.value.length > 1 ? L(g.value.indexOf(fe(p)) + 1) : ""), 1)
                    ])
                  ], 8, jf)) : (u(), m(q, { key: 1 }, [
                    W(f(p.label), 1)
                  ], 64)),
                  s.value.resize && p.resizable !== !1 ? (u(), m("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + p.label,
                    "aria-valuenow": ue(p),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Ne((we) => xe(we, p), ["prevent"]),
                    onKeydown: [
                      Gt(Ne((we) => oe(p, ue(p) + (le(we.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      Gt(Ne((we) => oe(p, ue(p) + (le(we.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, Df)) : A("", !0)
                ], 10, Nf);
              }), 128)),
              s.value.actions ? (u(), m("th", Lf, [...C[29] || (C[29] = [
                v("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : A("", !0)
            ])
          ]),
          !D.value && !M.value ? (u(), m("tbody", qf, [
            (u(!0), m(q, null, ie(_.value, (p) => (u(), m(q, {
              key: N(p)
            }, [
              v("tr", {
                onClick: (K) => a(K, p),
                class: nt({ "dt-chosen": V.value.has(N(p)) })
              }, [
                s.value.selection ? (u(), m("td", Bf, [
                  v("input", {
                    type: s.value.selection === "single" ? "radio" : "checkbox",
                    name: B(c),
                    "aria-label": "انتخاب " + N(p),
                    checked: V.value.has(N(p)),
                    onChange: (K) => $(p, K.target.checked)
                  }, null, 40, zf)
                ])) : A("", !0),
                s.value.details ? (u(), m("td", Wf, [
                  v("button", {
                    type: "button",
                    "aria-label": "جزئیات " + N(p),
                    "aria-expanded": b.value.has(N(p)),
                    onClick: (K) => X(N(p))
                  }, [
                    j(De, {
                      name: b.value.has(N(p)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, Hf)
                ])) : A("", !0),
                (u(!0), m(q, null, ie(P.value, (K) => (u(), m("td", {
                  key: K.key,
                  class: nt({ "dt-pin": ne.value === K.key })
                }, [
                  Ft.value && K.key === P.value[0].key ? (u(), de(Qi, {
                    key: 0,
                    src: p[e.imageKey],
                    alt: p[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : A("", !0),
                  rt(G.$slots, "cell-" + K.key, {
                    row: p,
                    value: p[K.key]
                  }, () => [
                    v("bdi", null, f(K.format ? K.format(p[K.key]) : p[K.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                s.value.actions ? (u(), m("td", Kf, [
                  v("div", Jf, [
                    rt(G.$slots, "actions", { row: p })
                  ])
                ])) : A("", !0)
              ], 10, Ff),
              s.value.details && b.value.has(N(p)) ? (u(), m("tr", Gf, [
                v("td", {
                  colspan: P.value.length + O.value
                }, [
                  rt(G.$slots, "details", { row: p })
                ], 8, Xf)
              ])) : A("", !0)
            ], 64))), 128))
          ])) : A("", !0),
          D.value ? rt(G.$slots, "loadingRows", {
            key: 1,
            columns: P.value,
            features: s.value,
            size: d.value
          }) : A("", !0)
        ], 14, Tf)
      ], 8, Pf)) : A("", !0),
      D.value ? rt(G.$slots, "loading", {
        key: 8,
        view: st.value,
        columns: P.value,
        features: s.value,
        photo: Ft.value,
        size: d.value
      }, () => [
        v("div", Yf, [
          j(B(Nn), { skeleton: "" }),
          j(B(Nn))
        ])
      ]) : M.value ? (u(), m("div", Qf, [
        rt(G.$slots, "failure", {
          error: M.value,
          retry: z
        }, () => [
          j(B(Vl), { tone: "danger" }, {
            default: se(() => [
              W(f(M.value), 1)
            ]),
            _: 1
          }),
          j(lt, {
            size: "sm",
            onClick: z
          }, {
            default: se(() => [...C[30] || (C[30] = [
              W("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : _.value.length ? A("", !0) : (u(), m("div", Zf, [
        j(B(ri), { title: "نتیجه‌ای پیدا نشد" }, {
          default: se(() => [
            h.value || Object.keys(J.value.filters).length ? (u(), de(lt, {
              key: 0,
              variant: "soft",
              onClick: C[16] || (C[16] = (p) => {
                y.value = {}, h.value = "";
              })
            }, {
              default: se(() => [
                W(f(h.value && !Object.keys(J.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : A("", !0)
          ]),
          _: 1
        })
      ])),
      s.value.pagination ? (u(), m("div", _f, [
        s.value.size ? (u(), m("label", ev, [
          C[31] || (C[31] = W("ردیف ", -1)),
          j(Qe, null, {
            default: se(() => [
              ge(v("select", {
                "onUpdate:modelValue": C[17] || (C[17] = (p) => d.value = p),
                "aria-label": "تعداد ردیف"
              }, [
                (u(!0), m(q, null, ie(me.value, (p) => (u(), m("option", {
                  key: p,
                  value: p
                }, f(L(p)), 9, tv))), 128))
              ], 512), [
                [it, d.value]
              ])
            ]),
            _: 1
          })
        ])) : A("", !0),
        v("span", lv, f(L(re.value ? (r.value - 1) * d.value + 1 : 0)) + " تا " + f(L(Math.min(r.value * d.value, re.value))) + " از " + f(L(re.value)), 1),
        H.value > 1 ? (u(), de(B(va), {
          key: 1,
          total: H.value,
          modelValue: r.value,
          "onUpdate:modelValue": C[18] || (C[18] = (p) => r.value = p),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : A("", !0)
      ])) : A("", !0)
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
    return (a, i) => (u(), de(Il, {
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
        s.controls.length > 1 ? (u(), de(Kt, {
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
        s.controls.length ? A("", !0) : (u(), m("span", sv, "—"))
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
  const { file: i, params: s, id: o } = t, c = (h, y = 0, g) => l("?" + new URLSearchParams({ ...s, upload: o, total: String(i.size), part: h, offset: String(y) }), "POST", g);
  if (a) {
    await c("cancel"), e && await hl(e, null);
    return;
  }
  let { offset: r } = await Ba(() => c("status"));
  for (n(r); r < i.size; ) {
    const h = i.slice(r, r + 1048576), y = await Ba(() => c("append", r, h));
    if (y.offset !== r + h.size) throw Error();
    r = y.offset, n(r);
  }
  const d = await c("finish");
  return e && await hl(e, null), d;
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
    const s = new URLSearchParams({ id: t, name: a.name }), c = "media:" + (await Ba(() => He(e + "/tickets/upload?" + s, "post", a))).id;
    es.set(a, { ticket: t, key: c }), n.push(c);
  }
  return n;
}
function Eo(e) {
  return (e.attachments || [e.attachment]).filter((t) => t == null ? void 0 : t.startsWith("media:"));
}
const Dn = /* @__PURE__ */ new WeakMap(), Oo = (e) => (t, l, n) => He(e + "/tickets/upload" + t, l, n ? new File([n], "chunk") : void 0);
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
  const { key: i } = await di(!1, t), s = l.map((d) => {
    const h = Dn.get(d);
    if ((h == null ? void 0 : h.params.id) === t) return h;
    const y = { file: d, params: { id: t, name: d.name }, id: crypto.randomUUID() };
    return Dn.set(d, y), y;
  }), o = () => hl(i, { at: Date.now(), jobs: s, text: n });
  await o();
  const c = s.reduce((d, h) => d + h.file.size, 0);
  let r = 0;
  for (const d of s) {
    if (!d.asset) {
      const h = await za(null, d, Oo(e), (y) => a(r + y, c));
      d.asset = "media:" + h.id, await o();
    }
    r += d.file.size;
  }
  return { attachments: s.map((d) => d.asset), clear: () => hl(i, null) };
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
    const t = yt(e, "modelValue"), l = U(""), n = U(""), a = U("");
    return Be([l, () => t.value.amount], ([i]) => {
      t.value.topUpIntentId = crypto.randomUUID();
      const s = i.trim().replace(/[۰-۹٠-٩]/g, (o) => o.charCodeAt(0) & 15);
      t.value.phoneNumber !== s && (t.value.phoneNumber = s, t.value.userId = "", n.value = a.value = "");
    }), Be(l, (i, s, o) => {
      const c = t.value.phoneNumber;
      let r = !1;
      const d = setTimeout(async () => {
        if (/^09\d{9}$/.test(c))
          try {
            const h = await He("/v1/api/Customer/ByPhone/" + c);
            if (r) return;
            if (!(h != null && h.id)) throw Error();
            t.value.userId = h.id, n.value = [h.companyName, h.firstName, h.lastName].filter(Boolean).join(" ") || c;
          } catch {
            r || (a.value = e.t("مشتری پیدا نشد یا اجازهٔ مشاهده ندارید.", "Customer unavailable or access denied."));
          }
      }, 300);
      o(() => {
        r = !0, clearTimeout(d);
      });
    }), (i, s) => (u(), m("div", vv, [
      v("p", null, f(e.t("فقط سفارش شارژ ثبت می‌شود. اعتبار کیف پول پس از پرداخت موفق تغییر می‌کند.", "Creates a top-up order only. Credit requires successful payment.")), 1),
      v("div", mv, [
        j(Ze, {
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
        j(Ze, {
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
      n.value ? (u(), m("strong", hv, f(n.value) + " · " + f(Number(t.value.amount || 0).toLocaleString(e.t("fa", "en"))) + " " + f(e.t("ریال", "IRR")), 1)) : A("", !0),
      a.value ? (u(), m("small", yv, f(a.value), 1)) : A("", !0)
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
    const t = e, l = yt(e, "modelValue"), n = ["Customer", "RealCustomer", "LegalCustomer"].includes(t.kind), a = "/v1/api/" + t.kind, i = t.kind.startsWith("referrer"), s = U([]), o = U(!1), c = U(!1), r = U(1), d = U(1), h = U("");
    let y, g = 0;
    function b(w) {
      var R, S, D, M, L;
      if (["Address", "Phone", "Price"].includes(t.kind)) {
        const N = t.kind === "Address" ? [w.title, (R = w.city) == null ? void 0 : R.name, w.address] : t.kind === "Phone" ? [w.title, w.number] : [(S = w.item) == null ? void 0 : S.title, (D = w.item) == null ? void 0 : D.code, (M = w.saleType) == null ? void 0 : M.title, w.fee, (L = w.currency) == null ? void 0 : L.title];
        return { value: w.id, label: N.filter((Q) => Q != null && Q !== "").join(" · ") || t.t("بدون عنوان", "Untitled") };
      }
      if (["Payment", "Order", "Invoice"].includes(t.kind)) {
        const N = new Date(w.date || w.createdAt), Q = Number.isNaN(N.valueOf()) ? "" : N.toLocaleDateString(t.t("fa-IR", "en")), J = Number(w.amount ?? w.netPrice ?? w.totalAmount), me = w.number || w.providerTrackingCode || w.providerPaymentId || String(w.id).slice(-8);
        return { value: w.id, label: [me, w.provider, Q, Number.isFinite(J) ? J.toLocaleString(t.t("fa", "en")) : ""].filter(Boolean).join(" · ") };
      }
      const E = i ? w.displayName || w.name : n ? [w.firstName, w.lastName, w.companyName].filter(Boolean).join(" ") : w.title || w.name;
      return { value: w.id, label: [E, w.code, n && (w.phoneNumber || w.phone)].filter(Boolean).join(" · ") || t.t("بدون عنوان", "Untitled"), keywords: w.barcode || "" };
    }
    function x(w = "", E = 1) {
      h.value = w, w = w.trim().replace(/[۰-۹٠-٩]/g, (D) => D.charCodeAt(0) & 15), clearTimeout(y);
      const R = ++g, S = l.value;
      y = setTimeout(async () => {
        c.value = !0;
        try {
          const D = !w || !n && t.kind !== "Item" ? [""] : n ? /^\d/.test(w) ? ["phone", "code"] : t.kind === "RealCustomer" ? ["firstName", "lastName"] : t.kind === "LegalCustomer" ? ["companyName", "title"] : ["firstName", "lastName", "companyName"] : ["title", "code", "barcode"], M = await Promise.all(D.map((Q) => He(a + (i ? "/search" : "/Paged") + "?pageSize=100" + (t.kind === "Item" ? "&includeInactive=true" : "") + "&pageNumber=" + E + (Q ? "&" + Q + "=" + encodeURIComponent(w) : "")))), L = new Map(M.flatMap((Q) => Q.items || []).map((Q) => [Q.id, b(Q)])), N = Math.max(1, ...M.map((Q) => Math.ceil(Q.totalCount / (Q.pageSize || 100)) || 1));
          if (S && !L.has(S)) {
            const Q = s.value.find((J) => J.value === S);
            L.set(S, Q || (i ? { value: S, label: t.t("انتخاب قبلی", "Previous selection") } : b(await He(a + "/" + encodeURIComponent(S)))));
          }
          R === g && (r.value = E, d.value = N, s.value = [...L.values()], o.value = !1);
        } catch {
          R === g && (o.value = !0);
        } finally {
          R === g && (c.value = !1);
        }
      }, w ? 260 : 0);
    }
    function I(w) {
      (n || t.kind === "Item") && x(w);
    }
    return Be(l, () => {
      (!s.value.length || l.value && !s.value.some((w) => w.value === l.value)) && x();
    }, { immediate: !0 }), qt(() => {
      clearTimeout(y), g++;
    }), (w, E) => o.value ? (u(), m("label", bv, [
      W(f(e.label), 1),
      ge(v("input", {
        "onUpdate:modelValue": E[2] || (E[2] = (R) => l.value = R),
        required: e.required,
        dir: "ltr"
      }, null, 8, kv), [
        [qe, l.value]
      ]),
      v("small", null, f(e.t("فهرست در دسترس نیست. شناسه را وارد کنید.", "List unavailable. Enter the ID.")), 1)
    ])) : (u(), m("div", {
      key: 0,
      class: "relation-picker",
      "data-relation": e.field
    }, [
      j(Kt, {
        modelValue: l.value,
        "onUpdate:modelValue": E[0] || (E[0] = (R) => l.value = R),
        label: e.label,
        options: s.value,
        loading: c.value,
        required: e.required,
        searchable: "",
        clearable: "",
        placeholder: B(n) || e.kind === "Item" ? e.t("جست‌وجو با نام یا کد", "Search by name or code") : e.t("جست‌وجو در این صفحه", "Filter this page"),
        onSearch: I
      }, null, 8, ["modelValue", "label", "options", "loading", "required", "placeholder"]),
      d.value > 1 ? (u(), de(B(va), {
        key: 0,
        "model-value": r.value,
        total: d.value,
        label: e.label,
        locale: e.t("fa", "en"),
        "onUpdate:modelValue": E[1] || (E[1] = (R) => x(h.value, R))
      }, null, 8, ["model-value", "total", "label", "locale"])) : A("", !0)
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
    const t = e, l = yt(e, "modelValue"), n = U([]), a = U(!1), i = U(!1);
    return Be(() => t.customer, async (s, o, c) => {
      let r = !1;
      if (c(() => {
        r = !0;
      }), o && o !== s && (l.value = ""), n.value = [], i.value = a.value = !1, !!s) {
        a.value = !0;
        try {
          const d = await He("/v1/api/Customer/" + encodeURIComponent(s));
          if (r) return;
          n.value = (d.addresses || []).map((h) => {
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
        "onUpdate:modelValue": o[0] || (o[0] = (c) => l.value = c),
        label: e.t("نشانی مشتری", "Customer address"),
        options: n.value,
        required: e.required,
        loading: a.value,
        searchable: "",
        clearable: "",
        disabled: !e.customer || a.value,
        placeholder: e.t("انتخاب نشانی", "Select address")
      }, null, 8, ["modelValue", "label", "options", "required", "loading", "disabled", "placeholder"]),
      i.value ? (u(), m("small", wv, f(e.t("نشانی‌ها دریافت نشدند.", "Could not load addresses.")), 1)) : A("", !0)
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
    var c;
    const t = yt(e, "modelValue"), l = () => ({ quantity: 1, fee: 0, discount: 0 });
    (c = t.value.items) != null && c.length || (t.value.items = [l()]);
    const n = ["quantity", "fee", "discount", "tax", "duty", "addition"], a = ["price", "discount", "tax", "duty", "addition", "netPrice"], i = (r) => new Intl.NumberFormat(e.t("fa", "en"), { maximumFractionDigits: 6 }).format(r), s = (r) => Number(r.toFixed(6)), o = ee(() => t.value.items.some((r) => r.netPrice < 0 || !Number.isSafeInteger(Math.trunc(r.price)) || !Number.isSafeInteger(Math.trunc(r.netPrice))) || !Number.isSafeInteger(Math.trunc(t.value.netPrice)));
    return Be(() => t.value.items, (r) => {
      for (const d of r)
        d.price = s((d.quantity || 0) * (d.fee || 0)), d.netPrice = s(d.price - (d.discount || 0) + (d.tax || 0) + (d.duty || 0) + (d.addition || 0));
      for (const d of a) t.value[d] = s(r.reduce((h, y) => h + (y[d] || 0), 0));
    }, { deep: !0, immediate: !0 }), (r, d) => (u(), m("div", Cv, [
      v("div", $v, [
        (u(), m(q, null, ie([["customerId", "Customer"], ["currencyId", "Currency"], ["saleTypeId", "SaleType"]], ([h, y]) => j(Ia, {
          key: h,
          kind: y,
          field: h,
          t: e.t,
          label: h === "customerId" ? e.t("خریدار", "Buyer") : B(At)(h, e.t),
          required: "",
          modelValue: t.value[h],
          "onUpdate:modelValue": (g) => t.value[h] = g
        }, null, 8, ["kind", "field", "t", "label", "modelValue", "onUpdate:modelValue"])), 64)),
        j(Ro, {
          customer: t.value.customerId,
          modelValue: t.value.addressId,
          "onUpdate:modelValue": d[0] || (d[0] = (h) => t.value.addressId = h),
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
          "onUpdate:modelValue": (g) => h.itemId = g
        }, null, 8, ["t", "label", "modelValue", "onUpdate:modelValue"]),
        (u(), m(q, null, ie(n, (g) => v("label", { key: g }, [
          W(f(B(At)(g, e.t)), 1),
          ge(v("input", {
            type: "number",
            step: "0.000001",
            min: g === "quantity" ? 1e-6 : 0,
            required: ["quantity", "fee"].includes(g),
            name: g,
            "onUpdate:modelValue": (b) => h[g] = b
          }, null, 8, Sv), [
            [
              qe,
              h[g],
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
              "onUpdate:modelValue": (g) => h.stockId = g
            }, null, 8, ["label", "t", "modelValue", "onUpdate:modelValue"]),
            v("label", null, [
              W(f(B(At)("tracingId", e.t)), 1),
              ge(v("input", {
                "onUpdate:modelValue": (g) => h.tracingId = g
              }, null, 8, Iv), [
                [qe, h.tracingId]
              ])
            ]),
            v("label", null, [
              W(f(B(At)("secondaryQuantity", e.t)), 1),
              ge(v("input", {
                type: "number",
                min: "0",
                step: "any",
                "onUpdate:modelValue": (g) => h.secondaryQuantity = g
              }, null, 8, Pv), [
                [
                  qe,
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
          onClick: (g) => t.value.items.splice(y, 1)
        }, f(e.t("حذف ردیف", "Remove line")), 9, Tv)) : A("", !0)
      ]))), 128)),
      v("button", {
        type: "button",
        class: "link",
        onClick: d[1] || (d[1] = (h) => t.value.items.push(l()))
      }, f(e.t("افزودن ردیف", "Add line")), 1),
      v("div", Av, [
        (u(), m(q, null, ie(a, (h) => v("span", { key: h }, f(B(At)(h, e.t)) + " · " + f(i(t.value[h])), 1)), 64))
      ]),
      o.value ? (u(), m("p", Uv, f(e.t("مبالغ یا تخفیف ردیف را بررسی کنید.", "Check amounts and discounts.")), 1)) : A("", !0)
    ]));
  }
}, Ov = { class: "commerce-doc" }, Rv = { class: "paper-title" }, Mv = { key: 0 }, Nv = ["disabled"], jv = {
  key: 0,
  role: "alert"
}, Dv = { class: "paper-meta" }, Lv = { key: 0 }, qv = { key: 0 }, Fv = { scope: "row" }, Bv = { key: 0 }, zv = { key: 1 }, Wv = ["data-label"], Hv = { key: 0 }, Kv = { class: "paper-foot" }, Jv = { class: "paper-note" }, Gv = { key: 0 }, Xv = { key: 1 }, Yv = { class: "paper-sign" }, Qv = {
  __name: "CommerceDocument",
  props: ["record", "module", "t"],
  setup(e) {
    const t = e, l = t.t("fa-IR", "en"), n = new Intl.NumberFormat(l, { maximumFractionDigits: 12 }), a = (M) => M == null ? "—" : n.format(M), i = (M) => M && !isNaN(Date.parse(M)) ? new Date(M).toLocaleDateString(l) : "—", s = new Set(document.querySelector("#app").dataset.pages.split(/\s+/)), o = U(), c = U(), r = U(!1), d = U({}), h = ee(() => t.module === "payment"), y = ee(() => t.module === "invoice"), g = ee(() => h.value ? t.t("گزارش پرداخت", "Payment report") : y.value ? t.t("فاکتور فروش", "Invoice") : t.t("سفارش", "Order")), b = ee(() => {
      var M, L;
      return (L = (M = o.value) == null ? void 0 : M.addresses) == null ? void 0 : L.find((N) => N.id === t.record.addressId);
    }), x = ee(() => {
      var M, L, N;
      return [(M = o.value) == null ? void 0 : M.companyName, (L = o.value) == null ? void 0 : L.firstName, (N = o.value) == null ? void 0 : N.lastName].filter(Boolean).join(" ");
    }), I = [["quantity", "تعداد", "Qty"], ["fee", "فی", "Unit price"], ["price", "مبلغ", "Gross"], ["discount", "تخفیف", "Discount"], ["tax", "مالیات", "Tax"], ["duty", "عوارض", "Duty"], ["addition", "اضافات", "Extra"], ["netPrice", "خالص", "Net"]], w = ee(() => I.filter(([M]) => {
      var L;
      return !["tax", "addition", "duty", "discount"].includes(M) || ((L = t.record.items) == null ? void 0 : L.some((N) => Number(N[M])));
    })), E = ee(() => I.slice(2).filter(([M]) => t.record[M] != null && (M === "price" || M === "netPrice" || Number(t.record[M])))), R = ee(() => h.value ? ["", t.t("ایجادشده", "Created"), t.t("در انتظار", "Pending"), t.t("موفق", "Succeeded"), t.t("ناموفق", "Failed"), t.t("لغوشده", "Cancelled"), t.t("منقضی", "Expired")][t.record.status] : y.value ? t.record.isPaid ? t.t("پرداخت شده", "Paid") : t.t("پرداخت نشده", "Unpaid") : t.record.closed ? t.t("بسته", "Closed") : t.t("باز", "Open"));
    Be(() => t.record, async (M, L, N) => {
      let Q = !1;
      N(() => Q = !0), r.value = !0, o.value = c.value = null, d.value = {};
      const J = (re, H, _) => _ && s.has(re) ? He("/v1/api/" + H + "/" + encodeURIComponent(_)).catch(() => null) : null, [me, he] = await Promise.all([J("customers", "Customer", M.customerId), J("inventory", "Currency", M.currencyId)]);
      if (Q) return;
      o.value = me, c.value = he;
      const ye = [...new Set((M.items || []).filter((re) => !re.itemTitle && re.itemId).map((re) => re.itemId))];
      for (; ye.length && !Q; )
        await Promise.all(ye.splice(0, 4).map(async (re) => {
          const H = await J("inventory", "Item", re);
          Q || (d.value[re] = H);
        }));
      Q || (r.value = !1);
    }, { immediate: !0 });
    function S(M) {
      var N;
      const L = M.productCode || ((N = d.value[M.itemId]) == null ? void 0 : N.code);
      return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(L) ? "" : L;
    }
    function D() {
      window.print();
    }
    return (M, L) => {
      var N, Q, J, me, he;
      return u(), m("div", Ov, [
        v("div", Rv, [
          v("strong", null, [
            W(f(g.value) + " ", 1),
            e.record.number != null ? (u(), m("bdi", Mv, "#" + f(a(e.record.number)), 1)) : A("", !0)
          ]),
          v("span", null, f(i(e.record.date || e.record.createdAt)), 1),
          v("b", null, f(R.value), 1),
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
          e.record.lastOrchestrationError ? (u(), m("p", jv, f(e.record.lastOrchestrationError), 1)) : A("", !0)
        ], 64)) : (u(), m(q, { key: 1 }, [
          v("div", Dv, [
            v("p", null, [
              W(f(e.t("خریدار", "Buyer")) + " · " + f(x.value || "—") + " ", 1),
              v("bdi", null, f((N = o.value) == null ? void 0 : N.phone), 1)
            ]),
            b.value ? (u(), m("p", Lv, [
              W(f((Q = b.value.city) == null ? void 0 : Q.name) + " " + f(b.value.address) + " ", 1),
              v("bdi", null, f(b.value.postalCode), 1)
            ])) : A("", !0),
            v("p", null, [
              W(f(e.t("واحد پول", "Currency")) + " · " + f(((J = c.value) == null ? void 0 : J.title) || (e.record.currencyId ? "—" : e.t("ریال", "IRR"))) + " ", 1),
              e.record.rate != null ? (u(), m("span", qv, " · " + f(e.t("نرخ", "Rate")) + " " + f(a(e.record.rate)), 1)) : A("", !0)
            ])
          ]),
          v("table", null, [
            v("thead", null, [
              v("tr", null, [
                v("th", null, f(e.t("شرح کالا", "Item")), 1),
                (u(!0), m(q, null, ie(w.value, ([ye, re, H]) => (u(), m("th", { key: ye }, f(e.t(re, H)), 1))), 128))
              ])
            ]),
            v("tbody", null, [
              (u(!0), m(q, null, ie(e.record.items, (ye, re) => {
                var H;
                return u(), m("tr", { key: re }, [
                  v("th", Fv, [
                    W(f(a(re + 1)) + " · " + f(ye.itemTitle || ((H = d.value[ye.itemId]) == null ? void 0 : H.title) || e.t("بدون عنوان", "Untitled")) + " ", 1),
                    S(ye) ? (u(), m("small", Bv, f(S(ye)), 1)) : A("", !0),
                    ye.secondaryQuantity != null ? (u(), m("small", zv, f(e.t("تعداد دوم", "Secondary quantity")) + " " + f(a(ye.secondaryQuantity)), 1)) : A("", !0)
                  ]),
                  (u(!0), m(q, null, ie(w.value, ([_, z, V]) => (u(), m("td", {
                    key: _,
                    "data-label": e.t(z, V)
                  }, f(a(ye[_])), 9, Wv))), 128))
                ]);
              }), 128))
            ])
          ]),
          (me = e.record.items) != null && me.length ? A("", !0) : (u(), m("p", Hv, f(e.t("قلمی در سند ثبت نشده است.", "No lines recorded.")), 1)),
          v("div", Kv, [
            v("div", Jv, [
              v("strong", null, f(e.t("تعداد اقلام", "Lines")) + " · " + f(a(((he = e.record.items) == null ? void 0 : he.length) || 0)), 1),
              e.record.description ? (u(), m("p", Gv, f(e.record.description), 1)) : A("", !0),
              e.record.notes && e.record.notes !== e.record.description ? (u(), m("p", Xv, f(e.record.notes), 1)) : A("", !0)
            ]),
            v("dl", null, [
              (u(!0), m(q, null, ie(E.value, ([ye, re, H]) => (u(), m("div", { key: ye }, [
                v("dt", null, f(e.t(re, H)), 1),
                v("dd", null, f(a(e.record[ye])), 1)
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
          ])) : (u(), de(n, {
            key: 1,
            value: a,
            t: e.t
          }, null, 8, ["value", "t"]))
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (u(), m("dl", tm, [
        (u(!0), m(q, null, ie(e.value, (a, i) => (u(), m(q, { key: i }, [
          v("dt", null, f(B(At)(i, e.t)), 1),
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
    const t = e, l = ee(() => {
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
    function o(d) {
      s || (s = !0, window.removeEventListener("hashchange", c), r.unmount(), a.remove(), n instanceof HTMLElement && n.focus(), i(d));
    }
    const c = () => o(!1), r = Dl({ render: () => ve(Lt, {
      title: t ? l ? "تأیید حذف" : "Confirm deletion" : l ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": c,
      class: "confirm-action"
    }, () => [ve("p", { dir: "auto" }, e), ve("div", { class: "confirm-buttons" }, [
      ve(lt, { variant: "outline", onClick: c }, () => l ? "انصراف" : "Cancel"),
      ve(lt, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => o(!0) }, () => l ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", c), r.mount(a);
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
    const l = e, n = yt(e, "modelValue"), a = yt(e, "files"), i = t, s = U(), o = U("");
    function c() {
      const r = [...a.value || [], ...s.value.files];
      if (s.value.value = "", o.value = "", r.length > 5 || r.some((d) => !d.size || d.size > 8388608)) {
        o.value = l.t("تا ۵ فایل غیرخالی، هرکدام تا ۸ مگابایت.", "Up to five files, 8 MiB each.");
        return;
      }
      a.value = r;
    }
    return (r, d) => {
      var h;
      return u(), m("form", {
        class: "composer",
        onSubmit: d[3] || (d[3] = Ne((y) => i("send"), ["prevent"]))
      }, [
        o.value ? (u(), m("p", sm, f(o.value), 1)) : A("", !0),
        (h = a.value) != null && h.length ? (u(), m("div", om, [
          (u(!0), m(q, null, ie(a.value, (y, g) => (u(), m("button", {
            type: "button",
            disabled: e.busy,
            key: g,
            "aria-label": e.t("حذف ", "Remove ") + y.name,
            onClick: (b) => {
              a.value = a.value.filter((x, I) => g !== I), o.value = "";
            }
          }, [
            v("bdi", null, f(y.name), 1),
            j(De, {
              name: "x",
              size: 15
            })
          ], 8, um))), 128))
        ])) : A("", !0),
        v("div", rm, [
          v("button", {
            class: "send-message",
            disabled: e.busy || !n.value.trim(),
            "aria-label": e.t("ارسال", "Send")
          }, [
            j(De, { name: "send" })
          ], 8, dm),
          ge(v("textarea", {
            "onUpdate:modelValue": d[0] || (d[0] = (y) => n.value = y),
            dir: "auto",
            rows: "1",
            maxlength: "2000",
            required: "",
            disabled: e.busy,
            "aria-label": e.t("متن پیام", "Message"),
            placeholder: e.t("پیام بنویسید…", "Write a message…"),
            onKeydown: d[1] || (d[1] = Gt(Ne((y) => !e.busy && n.value.trim() && i("send"), ["ctrl", "prevent"]), ["enter"]))
          }, null, 40, cm), [
            [qe, n.value]
          ]),
          v("input", {
            hidden: "",
            ref_key: "input",
            ref: s,
            disabled: e.busy,
            type: "file",
            multiple: "",
            onChange: c
          }, null, 40, fm),
          v("button", {
            type: "button",
            disabled: e.busy,
            "aria-label": e.t("افزودن پیوست", "Attach files"),
            onClick: d[2] || (d[2] = (y) => s.value.click())
          }, [
            j(De, { name: "paperclip" })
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
    const t = e, l = U([]), n = U(), a = U(""), i = U(), s = U(""), o = U(!1), c = U(!1), r = U(!1), d = U(), h = U();
    let y;
    const g = U(), b = U();
    function x() {
      y = g.value, a.value = g.value.text, i.value = g.value.jobs.map((T) => T.file), g.value = void 0;
    }
    async function I() {
      o.value = !0;
      try {
        await ts(t.base, g.value), g.value = void 0;
      } catch (T) {
        D(T);
      } finally {
        o.value = !1;
      }
    }
    const w = document.documentElement.lang === "fa", E = (T) => w && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[T] || T, R = (T) => new Date(T).toLocaleString(w ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), S = (T, k) => t.base + "/tickets/" + T + (k ? "?id=" + encodeURIComponent(k) : ""), D = (T) => s.value = T.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let M = 1, L, N = 0, Q;
    Be(() => t.initial, (T) => {
      l.value = [...(T == null ? void 0 : T.items) || []], M = 1, r.value = l.value.length < ((T == null ? void 0 : T.totalCount) || 0);
    }, { immediate: !0 });
    async function J() {
      if (!(!r.value || c.value)) {
        c.value = !0;
        try {
          const T = await He(S("search") + "?preview=1&pageNumber=" + (M + 1) + "&pageSize=20"), k = new Set(l.value.map(($) => $.id));
          l.value.push(...T.items.filter(($) => !k.has($.id))), r.value = ++M * 20 < T.totalCount;
        } catch (T) {
          D(T);
        } finally {
          c.value = !1;
        }
      }
    }
    async function me(T, k = !1) {
      var X, Re, Ae, Pe, Ke, be, at, pe;
      if (!k && ((X = n.value) == null ? void 0 : X.ticket.id) === T.id || !k && (a.value || (Re = i.value) != null && Re.length) && !await Xt(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const $ = ++N;
      try {
        const Y = await He(S("find", T.id) + "&view=chat");
        if ($ !== N) return;
        const ne = !k || ((Pe = (Ae = n.value) == null ? void 0 : Ae.messages) == null ? void 0 : Pe.length) !== ((Ke = Y.messages) == null ? void 0 : Ke.length);
        if (n.value = Y, Object.assign(T, Y.ticket, { lastText: (at = (be = Y.messages) == null ? void 0 : be.at(-1)) == null ? void 0 : at.text }), T.unread = 0, !k && (he.value = null, a.value = "", i.value = null, s.value = "", g.value = void 0, t.write)) {
          const P = await cv(T.id).catch(() => null);
          if ($ !== N) return;
          P && !a.value && !((pe = i.value) != null && pe.length) && (g.value = P);
        }
        await xl(), ne && h.value && (h.value.scrollTop = h.value.scrollHeight);
      } catch (Y) {
        $ === N && D(Y);
      }
    }
    const he = U(null), ye = U([]), re = U("");
    async function H() {
      var k;
      if (he.value) {
        he.value = null;
        return;
      }
      const T = n.value.ticket;
      he.value = { category: T.category, priority: T.priority }, ye.value = [], re.value = "";
      try {
        const $ = await He("/admin/api/ticket-assignees");
        he.value && ((k = n.value) == null ? void 0 : k.ticket.id) === T.id && (ye.value = $.filter((X) => X.id !== T.assigneeId));
      } catch ($) {
        he.value && D($);
      }
    }
    const _ = { Technical: "فنی", Billing: "مالی", Training: "آموزش", Feature: "درخواست قابلیت", Other: "سایر" }, z = {
      assign: ["این تیکت به شما واگذار شود؟", "Assign this ticket to yourself?"],
      release: ["مسئول تیکت برداشته شود؟", "Release this ticket?"],
      triage: ["دسته و اولویت ذخیره شود؟", "Save category and priority?"],
      resolve: ["تیکت حل‌شده علامت بخورد؟", "Mark as resolved?"],
      close: ["تیکت بسته شود؟", "Close ticket?"],
      reopen: ["تیکت باز شود؟", "Reopen ticket?"]
    };
    async function V(T, k = "") {
      var X, Re, Ae;
      if (o.value) return;
      const $ = n.value.ticket.id;
      if (!(T !== "reply" && !await Xt(k ? t.t("واگذاری تیکت به ", "Assign ticket to ") + ((X = ye.value.find((Pe) => Pe.id === k)) == null ? void 0 : X.label) + "؟" : t.t(...z[T])))) {
        o.value = !0, s.value = "";
        try {
          const Pe = T === "triage" ? { id: $, ...he.value } : { id: $ };
          k && (Pe.assigneeId = k);
          let Ke;
          T === "reply" && (Pe.text = a.value.trim(), (Re = i.value) != null && Re.length && (Ke = await fv(t.base, $, i.value, Pe.text, (be, at) => b.value = { n: be, total: at }), Pe.attachments = Ke.attachments)), await He(S(T), "post", Pe), he.value = null, T === "reply" && (a.value = "", i.value = null, Ke ? await Ke.clear().catch(() => {
          }) : ((Ae = y == null ? void 0 : y.jobs[0]) == null ? void 0 : Ae.params.id) === $ && await ts(t.base, y).catch(() => {
          }), y = void 0), await me(l.value.find((be) => be.id === $), !0);
        } catch (Pe) {
          D(Pe);
        } finally {
          o.value = !1, b.value = void 0;
        }
      }
    }
    return St(() => {
      L = new IntersectionObserver((T) => {
        T[0].isIntersecting && J();
      }), L.observe(d.value), Q = setInterval(() => {
        var k;
        const T = l.value.find(($) => {
          var X;
          return $.id === ((X = n.value) == null ? void 0 : X.ticket.id);
        });
        (k = h.value) != null && k.getClientRects().length && T && !o.value && !document.hidden && me(T, !0);
      }, 3e4);
    }), qt(() => {
      N++, L.disconnect(), clearInterval(Q);
    }), (T, k) => (u(), m(q, null, [
      s.value ? (u(), m("p", ym, f(s.value), 1)) : A("", !0),
      v("div", {
        class: nt(["inbox", { reading: n.value }])
      }, [
        v("aside", null, [
          (u(!0), m(q, null, ie(l.value, ($) => {
            var X;
            return u(), m("button", {
              type: "button",
              key: $.id,
              disabled: o.value,
              onClick: (Re) => me($),
              "aria-pressed": ((X = n.value) == null ? void 0 : X.ticket.id) === $.id
            }, [
              v("span", gm, f(($.ownerName || "؟").slice(0, 1)), 1),
              v("span", null, [
                v("b", null, f($.ownerName || $.subject), 1),
                v("small", null, f($.lastText || $.subject), 1)
              ]),
              v("span", {
                class: nt(["priority", $.priority])
              }, [
                W(f(E($.priority)), 1),
                $.unread ? (u(), m("i", {
                  key: 0,
                  title: e.t("خوانده نشده", "Unread")
                }, " · " + f($.unread.toLocaleString(e.t("fa", "en"))), 9, bm)) : A("", !0)
              ], 2)
            ], 8, pm);
          }), 128)),
          v("div", {
            ref_key: "sentinel",
            ref: d
          }, [
            r.value ? (u(), m("button", {
              key: 0,
              disabled: c.value,
              onClick: J
            }, f(e.t("بیشتر", "More")), 9, km)) : A("", !0)
          ], 512),
          l.value.length ? A("", !0) : (u(), m("p", wm, f(e.t("تیکتی ثبت نشده است.", "No tickets yet.")), 1))
        ]),
        n.value ? (u(), m("section", Cm, [
          v("div", $m, [
            v("button", {
              class: "to-chats",
              "aria-label": e.t("فهرست", "List"),
              disabled: o.value,
              onClick: k[0] || (k[0] = ($) => {
                n.value = null, mt(N) ? N.value++ : N++;
              })
            }, [
              j(De, { name: "chevron-left" })
            ], 8, Sm),
            v("span", xm, f((n.value.ticket.ownerName || "؟").slice(0, 1)), 1),
            v("strong", null, [
              W(f(n.value.ticket.ownerName), 1),
              v("small", null, f(n.value.ticket.subject), 1)
            ]),
            v("span", {
              class: nt(["priority", n.value.ticket.priority])
            }, f(E(n.value.ticket.priority)), 3),
            e.write && n.value.ticket.status !== "Closed" ? (u(), m("button", {
              key: 0,
              disabled: o.value,
              "data-routing": "",
              "aria-expanded": !!he.value,
              onClick: H
            }, f(n.value.ticket.assigneeName || e.t("مدیریت تیکت", "Manage ticket")), 9, Vm)) : A("", !0),
            e.write ? (u(), m("button", {
              key: 1,
              disabled: o.value,
              onClick: k[1] || (k[1] = ($) => V(["Closed", "Resolved"].includes(n.value.ticket.status) ? "reopen" : "close"))
            }, f(["Closed", "Resolved"].includes(n.value.ticket.status) ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, Im)) : A("", !0),
            he.value && e.write ? (u(), m("div", Pm, [
              ye.value.length ? (u(), m("div", Tm, [
                v("label", null, [
                  W(f(e.t("مسئول جدید", "New assignee")), 1),
                  j(Qe, null, {
                    default: se(() => [
                      ge(v("select", {
                        "onUpdate:modelValue": k[2] || (k[2] = ($) => re.value = $),
                        name: "assigneeId"
                      }, [
                        v("option", Am, f(e.t("انتخاب همکار", "Select staff")), 1),
                        (u(!0), m(q, null, ie(ye.value, ($) => (u(), m("option", {
                          key: $.id,
                          value: $.id
                        }, f($.label), 9, Um))), 128))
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
                  onClick: k[3] || (k[3] = ($) => V("assign", re.value))
                }, f(e.t("واگذاری", "Assign")), 9, Em)
              ])) : A("", !0),
              n.value.ticket.status !== "Resolved" ? (u(), m("button", {
                key: 1,
                disabled: o.value,
                "data-resolve": "",
                onClick: k[4] || (k[4] = ($) => V("resolve"))
              }, f(e.t("حل شد", "Resolve")), 9, Om)) : A("", !0),
              v("button", {
                disabled: o.value,
                "data-assign": "",
                onClick: k[5] || (k[5] = ($) => V(n.value.ticket.assigneeId ? "release" : "assign"))
              }, f(n.value.ticket.assigneeId ? e.t("حذف مسئول", "Release") : e.t("واگذاری به من", "Assign to me")), 9, Rm),
              v("label", null, [
                W(f(e.t("دسته", "Category")), 1),
                j(Qe, null, {
                  default: se(() => [
                    ge(v("select", {
                      name: "category",
                      "onUpdate:modelValue": k[6] || (k[6] = ($) => he.value.category = $)
                    }, [
                      (u(), m(q, null, ie(_, ($, X) => v("option", { value: X }, f(e.t($, X)), 9, Mm)), 64))
                    ], 512), [
                      [it, he.value.category]
                    ])
                  ]),
                  _: 1
                })
              ]),
              v("label", null, [
                W(f(e.t("اولویت", "Priority")), 1),
                j(Qe, null, {
                  default: se(() => [
                    ge(v("select", {
                      name: "priority",
                      "onUpdate:modelValue": k[7] || (k[7] = ($) => he.value.priority = $)
                    }, [
                      (u(), m(q, null, ie(["Low", "Normal", "High", "Urgent"], ($) => v("option", { value: $ }, f(E($)), 9, Nm)), 64))
                    ], 512), [
                      [it, he.value.priority]
                    ])
                  ]),
                  _: 1
                })
              ]),
              v("button", {
                disabled: o.value,
                "data-triage": "",
                onClick: k[8] || (k[8] = ($) => V("triage"))
              }, f(e.t("ذخیره", "Save")), 9, jm)
            ])) : A("", !0)
          ]),
          v("div", {
            ref_key: "history",
            ref: h,
            class: "history",
            role: "log"
          }, [
            (u(!0), m(q, null, ie(n.value.messages, ($) => (u(), m("article", {
              key: $.id,
              class: nt({ out: $.author === "Support", note: $.isInternal })
            }, [
              v("b", null, f($.authorName) + " " + f($.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
              v("p", Dm, f($.text), 1),
              (u(!0), m(q, null, ie(B(Eo)($), (X, Re) => (u(), m("a", {
                key: X,
                href: S("download", n.value.ticket.id) + "&file=" + encodeURIComponent(X.slice(6)),
                download: ""
              }, f(e.t("دریافت پیوست", "Download")) + " " + f((Re + 1).toLocaleString(e.t("fa", "en"))), 9, Lm))), 128)),
              v("time", {
                datetime: $.postedAtUtc
              }, [
                W(f(R($.postedAtUtc)), 1),
                $.author === "Support" && !$.isInternal ? (u(), m("span", Fm, " · " + f($.read ? e.t("خوانده شد", "Read") : e.t("ارسال شد", "Sent")), 1)) : A("", !0)
              ], 8, qm)
            ], 2))), 128))
          ], 512),
          b.value ? (u(), m("progress", {
            key: 0,
            value: b.value.n,
            max: b.value.total,
            "aria-label": e.t("ارسال پیوست", "Attachment upload")
          }, null, 8, Bm)) : A("", !0),
          g.value ? (u(), m("div", zm, [
            v("span", null, f(e.t("پیش‌نویس ارسال‌نشده", "Unsent draft")) + " · " + f(g.value.jobs.length.toLocaleString(e.t("fa", "en"))) + " " + f(e.t("پیوست", "files")), 1),
            v("button", {
              disabled: o.value,
              onClick: x
            }, f(e.t("بازیابی پیش‌نویس", "Restore draft")), 9, Wm),
            v("button", {
              disabled: o.value,
              onClick: I
            }, f(e.t("حذف پیش‌نویس", "Discard draft")), 9, Hm)
          ])) : e.write && n.value.ticket.status !== "Closed" ? (u(), de(mm, {
            key: 2,
            modelValue: a.value,
            "onUpdate:modelValue": k[9] || (k[9] = ($) => a.value = $),
            files: i.value,
            "onUpdate:files": k[10] || (k[10] = ($) => i.value = $),
            busy: o.value,
            t: e.t,
            onSend: k[11] || (k[11] = ($) => V("reply"))
          }, null, 8, ["modelValue", "files", "busy", "t"])) : A("", !0)
        ])) : (u(), m("p", Km, f(e.t("یک گفتگو را انتخاب کنید.", "Select a conversation.")), 1))
      ], 2)
    ], 64));
  }
}, Gm = /* @__PURE__ */ hm(Jm, [["__scopeId", "data-v-4c279c77"]]), Xm = ["title", "aria-label"], $t = {
  __name: "RowAction",
  props: { label: String, icon: String, tone: { default: "info" } },
  setup(e) {
    return (t, l) => (u(), m("button", {
      type: "button",
      class: nt(["row-action", e.icon === "pencil" ? "warning" : e.tone]),
      title: e.label,
      "aria-label": e.label
    }, [
      j(De, {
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
    const t = yt(e, "modelValue");
    return (l, n) => (u(), m("label", Ym, [
      e.kind === "radio" ? ge((u(), m("input", dl({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": n[0] || (n[0] = (a) => t.value = a),
        value: e.option
      }, l.$attrs), null, 16, Qm)), [
        [Vo, t.value]
      ]) : ge((u(), m("input", dl({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": n[1] || (n[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, Zm)), [
        [La, t.value]
      ]),
      rt(l.$slots, "default")
    ]));
  }
}), Fl = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: "info" }, duration: { type: Number, default: 0 } },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const l = e, n = t, a = U(!1), i = U(!1);
    let s;
    function o() {
      clearTimeout(s), a.value = i.value = !1, n("dismiss");
    }
    return Be(() => [l.message, l.duration, l.tone, a.value, i.value], () => {
      clearTimeout(s), l.message && l.duration > 0 && !a.value && !i.value && (s = setTimeout(o, l.duration));
    }, { immediate: !0 }), li(() => clearTimeout(s)), (c, r) => e.message ? (u(), de(B(Vl), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: o,
      onMouseenter: r[0] || (r[0] = (d) => a.value = !0),
      onMouseleave: r[1] || (r[1] = (d) => a.value = !1),
      onFocusin: r[2] || (r[2] = (d) => i.value = !0),
      onFocusout: r[3] || (r[3] = (d) => i.value = !1),
      onKeydown: Gt(o, ["esc"])
    }, {
      default: se(() => [
        W(f(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : A("", !0);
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
    const l = t, n = U(""), a = U(null), i = U([]), s = U(!1), o = U(""), c = U(""), r = ee(() => n.value === "Phone"), d = ee(() => r.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), h = ee(() => r.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), y = ee(() => h.value.map((I) => ({ key: I, label: At(I, e.t), width: I === "address" ? 280 : 155, format: (w) => typeof w == "boolean" ? w ? e.t("بله", "Yes") : e.t("خیر", "No") : w })));
    function g(I) {
      n.value = I, a.value = null, o.value = c.value = "";
    }
    async function b(I = {}) {
      var w, E;
      if (o.value = c.value = "", a.value = { ...I, cityId: (w = I.city) == null ? void 0 : w.id }, !r.value) {
        s.value = !0;
        try {
          i.value = (await qn("City")).map((R) => {
            var S, D, M;
            return { value: R.id, label: [R.name, (S = R.province) == null ? void 0 : S.name, (M = (D = R.province) == null ? void 0 : D.country) == null ? void 0 : M.name].filter(Boolean).join(" · ") };
          }), (E = I.city) != null && E.id && !i.value.some((R) => R.value === I.city.id) && i.value.push({ value: I.city.id, label: I.city.name });
        } catch {
          o.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          s.value = !1;
        }
      }
    }
    async function x(I, w = !1) {
      if (!e.write || s.value || !I || w && !await Xt(e.t("حذف شود؟ ", "Delete? ") + (I.number || I.title || I.address))) return;
      const E = { customerId: e.customer.id };
      for (const R of h.value) E[R] = I[R];
      r.value || (E.cityId = I.cityId), s.value = !0;
      try {
        await He("/v1/api/" + n.value + (I.id ? "/" + I.id : ""), w ? "delete" : I.id ? "put" : "post", w ? void 0 : qa(E)), a.value = null, o.value = "", c.value = e.t("تغییر ثبت شد.", "Saved."), l("reload");
      } catch (R) {
        o.value = R.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        s.value = !1;
      }
    }
    return (I, w) => (u(), m("div", _m, [
      v("div", eh, [
        j(lt, {
          disabled: s.value,
          variant: "outline",
          onClick: w[0] || (w[0] = (E) => g("Phone"))
        }, {
          default: se(() => {
            var E;
            return [
              W(f(e.t("تلفن‌ها", "Phones")) + " (" + f(((E = e.customer.phones) == null ? void 0 : E.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        j(lt, {
          disabled: s.value,
          variant: "outline",
          onClick: w[1] || (w[1] = (E) => g("Address"))
        }, {
          default: se(() => {
            var E;
            return [
              W(f(e.t("نشانی‌ها", "Addresses")) + " (" + f(((E = e.customer.addresses) == null ? void 0 : E.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      a.value ? A("", !0) : (u(), de(Fl, {
        key: 0,
        message: o.value,
        tone: "danger",
        onDismiss: w[2] || (w[2] = (E) => o.value = "")
      }, null, 8, ["message"])),
      j(Fl, {
        message: c.value,
        tone: "success",
        duration: 5e3,
        onDismiss: w[3] || (w[3] = (E) => c.value = "")
      }, null, 8, ["message"]),
      n.value && (!a.value || r.value) ? (u(), de(Il, {
        key: n.value,
        title: d.value,
        columns: y.value,
        rows: (r.value ? e.customer.phones : e.customer.addresses) || [],
        "row-key": "id",
        "action-width": 178,
        features: { actions: e.write, filters: !0 },
        views: ["table", "cards"],
        locale: e.t("fa", "en")
      }, {
        toolbar: se(() => [
          e.write ? (u(), de(lt, {
            key: 0,
            class: "add-action",
            disabled: s.value,
            onClick: w[4] || (w[4] = (E) => b())
          }, {
            default: se(() => [
              W(f(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : A("", !0)
        ]),
        actions: se(({ row: E }) => [
          v("div", th, [
            j($t, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: s.value,
              onClick: (R) => b(E)
            }, null, 8, ["label", "disabled", "onClick"]),
            j($t, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: s.value,
              onClick: (R) => x(E, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : A("", !0),
      a.value ? (u(), de(eo(r.value ? Lt : "div"), dl({ key: 2 }, r.value ? { modelValue: !0, title: d.value } : {}, {
        "onUpdate:modelValue": w[18] || (w[18] = (E) => {
          a.value = null, o.value = "";
        })
      }), {
        default: se(() => [
          v("form", {
            onSubmit: w[17] || (w[17] = Ne((E) => x(a.value), ["prevent"]))
          }, [
            o.value ? (u(), de(B(Vl), {
              key: 0,
              tone: "danger"
            }, {
              default: se(() => [
                W(f(o.value), 1)
              ]),
              _: 1
            })) : A("", !0),
            v("div", lh, [
              r.value ? (u(), m(q, { key: 0 }, [
                j(Ze, {
                  modelValue: a.value.number,
                  "onUpdate:modelValue": w[5] || (w[5] = (E) => a.value.number = E),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                j(Ze, {
                  modelValue: a.value.type,
                  "onUpdate:modelValue": w[6] || (w[6] = (E) => a.value.type = E),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                j(fl, {
                  modelValue: a.value.isPrimary,
                  "onUpdate:modelValue": w[7] || (w[7] = (E) => a.value.isPrimary = E)
                }, {
                  default: se(() => [
                    W(f(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (u(), m(q, { key: 1 }, [
                j(Ze, {
                  modelValue: a.value.title,
                  "onUpdate:modelValue": w[8] || (w[8] = (E) => a.value.title = E),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                j(Kt, {
                  modelValue: a.value.cityId,
                  "onUpdate:modelValue": w[9] || (w[9] = (E) => a.value.cityId = E),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: s.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                j(Ze, {
                  modelValue: a.value.address,
                  "onUpdate:modelValue": w[10] || (w[10] = (E) => a.value.address = E),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                j(Ze, {
                  modelValue: a.value.postalCode,
                  "onUpdate:modelValue": w[11] || (w[11] = (E) => a.value.postalCode = E),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                j(Ze, {
                  modelValue: a.value.latitude,
                  "onUpdate:modelValue": w[12] || (w[12] = (E) => a.value.latitude = E),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                j(Ze, {
                  modelValue: a.value.longitude,
                  "onUpdate:modelValue": w[13] || (w[13] = (E) => a.value.longitude = E),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                j(fl, {
                  modelValue: a.value.isMain,
                  "onUpdate:modelValue": w[14] || (w[14] = (E) => a.value.isMain = E)
                }, {
                  default: se(() => [
                    W(f(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              j(Ze, {
                modelValue: a.value.description,
                "onUpdate:modelValue": w[15] || (w[15] = (E) => a.value.description = E),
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
              onClick: w[16] || (w[16] = (E) => {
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
      }, 16)) : A("", !0)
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
    const t = e, l = yt(e, "modelValue"), n = U(), a = U(!1), i = U(""), s = document.documentElement.lang === "fa";
    function o(c) {
      if (i.value = "", t.max === 1 && (l.value = null), !(c != null && c.length)) return;
      if (t.max > 1) {
        const d = [...l.value || [], ...c];
        d.length > t.max ? i.value = s ? "حداکثر " + t.max.toLocaleString("fa") + " فایل" : "Up to " + t.max + " files" : d.some((h) => !h.size || h.size > (t.limit || (h.type.startsWith("image/") ? 12 : 64) * 1048576)) ? i.value = s ? "اندازهٔ فایل نامعتبر است." : "Invalid file size." : l.value = d, n.value.value = "";
        return;
      }
      const r = c[0];
      c.length !== 1 ? i.value = s ? "هر بار یک فایل انتخاب کنید." : "Choose one file." : t.accept && !t.accept.split(",").some((d) => d.startsWith(".") ? r.name.toLowerCase().endsWith(d) : d === r.type) ? i.value = s ? "نوع فایل مجاز نیست." : "Unsupported type." : r.size > (t.limit || (r.type.startsWith("image/") ? 12 : 64) * 1048576) ? i.value = s ? "حجم فایل بیش از حد مجاز است." : "File too large." : l.value = r, n.value.value = "";
    }
    return (c, r) => {
      var d;
      return u(), m("div", {
        class: nt(["drop-file", { over: a.value }]),
        onDragover: r[3] || (r[3] = Ne((h) => a.value = !e.disabled, ["prevent"])),
        onDragleave: r[4] || (r[4] = (h) => a.value = !1),
        onDrop: r[5] || (r[5] = Ne((h) => {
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
        e.max > 1 && ((d = l.value) != null && d.length) ? (u(), m("div", sh, [
          (u(!0), m(q, null, ie(l.value, (h, y) => (u(), m("button", {
            key: y,
            type: "button",
            disabled: e.disabled,
            onClick: (g) => l.value = l.value.filter((b, x) => x !== y),
            "aria-label": (s ? "حذف " : "Remove ") + h.name
          }, [
            v("bdi", null, f(h.name), 1),
            j(De, { name: "trash" })
          ], 8, oh))), 128))
        ])) : A("", !0),
        e.max === 1 && l.value ? (u(), m("button", {
          key: 1,
          type: "button",
          class: "row-action danger",
          "aria-label": s ? "برداشتن فایل" : "Remove file",
          disabled: e.disabled,
          onClick: r[2] || (r[2] = (h) => l.value = null)
        }, [
          j(De, { name: "trash" })
        ], 8, uh)) : A("", !0),
        i.value ? (u(), m("small", rh, f(i.value), 1)) : A("", !0)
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
    const t = e, l = yt(e, "modelValue"), n = U(""), a = U("");
    Be(
      l,
      (s) => {
        if (!s || !t.withTime) {
          n.value = s || "", a.value = "";
          return;
        }
        const o = new Date(s);
        if (!Number.isFinite(o.getTime())) return;
        const c = new Date(
          o.getTime() - o.getTimezoneOffset() * 6e4
        ).toISOString();
        n.value = c.slice(0, 10), a.value = c.slice(11, 16);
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
        "onUpdate:modelValue": o[0] || (o[0] = (c) => i(c, a.value))
      }, null, 8, ["label", "calendar", "required", "model-value"]),
      e.withTime ? (u(), m("input", {
        key: 0,
        type: "time",
        "aria-label": e.label,
        value: a.value,
        disabled: !n.value,
        required: !!n.value,
        onChange: o[1] || (o[1] = (c) => i(n.value, c.target.value))
      }, null, 40, ch)) : A("", !0),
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
    var r, d;
    const t = e, l = new Set((d = (r = document.querySelector("#app")) == null ? void 0 : r.dataset.pages) == null ? void 0 : d.split(/\s+/)), n = ee(() => {
      var x;
      if (i.value.type !== "string") return;
      const h = (x = t.path.match(/^\/v1\/api\/(Address|Phone|Price|RealCustomer|LegalCustomer|Order|Payment|Invoice|Item|Customer|Stock|SaleType|Unit|Currency|Country|City|Province|CustomerCategory)\/\{id\}/)) == null ? void 0 : x[1], y = t.path.startsWith("/referrer") || t.path.startsWith("/attributions"), g = t.field === "categoryId" && /\/(RealCustomer|LegalCustomer)/.test(t.path) ? "CustomerCategory" : y && (t.field === "typeId" || t.field === "id" && t.path.startsWith("/referrer-types/")) ? "referrer-types" : y && (t.field === "referrerId" || t.field === "id" && t.path.startsWith("/referrers/")) ? "referrers" : t.field === "id" ? h : { addressId: "Address", phoneId: "Phone", priceId: "Price", purchaseId: "Invoice", quotationId: "Order", orderId: "Order", invoiceId: "Invoice", paymentId: "Payment", customerId: "Customer", itemId: "Item", unitId: "Unit", primaryUnitId: "Unit", secondaryUnitId: "Unit", stockId: "Stock", currencyId: "Currency", saleTypeId: "SaleType", customerCategoryId: "CustomerCategory", provinceId: "Province", cityId: "City", countryId: "Country" }[t.field], b = { Address: "customers", Phone: "customers", RealCustomer: "customers", LegalCustomer: "customers", referrers: "referrals", "referrer-types": "referrals", Order: "orders", Invoice: "invoices", Payment: "payments", Customer: "customers", CustomerCategory: "customers", Province: "provinces", City: "cities", Country: "locations" }[g] || "inventory";
      return l.has(b) ? g : void 0;
    }), a = yt(e, "modelValue"), i = ee(() => Mn(t.doc, t.schema) || {}), s = ee(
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
    function c() {
      var h;
      a.value = [
        ...a.value || [],
        ((h = Mn(t.doc, i.value.items)) == null ? void 0 : h.type) === "object" ? {} : ""
      ];
    }
    return (h, y) => {
      var b, x;
      const g = Zs("OpField", !0);
      return i.value.type === "array" ? (u(), m("fieldset", {
        key: 0,
        "data-array": e.field,
        class: "wide"
      }, [
        v("legend", null, f(B(At)(e.field, e.t)), 1),
        (b = i.value.items) != null && b.enum ? (u(!0), m(q, { key: 0 }, ie(i.value.items.enum, (I) => {
          var w;
          return u(), m("label", {
            key: I,
            class: "check"
          }, [
            v("input", {
              type: "checkbox",
              checked: (w = a.value) == null ? void 0 : w.includes(I),
              onChange: (E) => a.value = E.target.checked ? [...a.value || [], I] : a.value.filter((R) => R !== I)
            }, null, 40, hh),
            W(f(I), 1)
          ]);
        }), 128)) : (u(), m(q, { key: 1 }, [
          (u(!0), m(q, null, ie(a.value, (I, w) => (u(), m("fieldset", {
            class: "nested-row",
            key: w
          }, [
            v("legend", null, f(e.t("ردیف", "Row")) + " " + f((w + 1).toLocaleString(e.t("fa", "en"))), 1),
            j(g, {
              schema: i.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: a.value[w],
              "onUpdate:modelValue": (E) => a.value[w] = E,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            v("button", {
              type: "button",
              class: "link",
              disabled: a.value.length <= (i.value.minItems || 0),
              onClick: (E) => a.value.splice(w, 1)
            }, f(e.t("حذف ردیف", "Remove row")), 9, yh)
          ]))), 128)),
          v("button", {
            type: "button",
            class: "link",
            disabled: ((x = a.value) == null ? void 0 : x.length) >= i.value.maxItems,
            onClick: c
          }, f(e.t("افزودن ردیف", "Add row")), 9, ph)
        ], 64))
      ], 8, mh)) : i.value.properties ? (u(), m("fieldset", gh, [
        v("legend", null, f(B(At)(e.field, e.t)), 1),
        a.value ? (u(), m("div", bh, [
          (u(!0), m(q, null, ie(i.value.properties, (I, w) => {
            var E;
            return u(), de(g, {
              key: w,
              field: w,
              customer: i.value.properties.customerId ? a.value.customerId || "" : void 0,
              schema: I,
              doc: e.doc,
              t: e.t,
              path: e.path,
              required: (E = i.value.required) == null ? void 0 : E.includes(w),
              modelValue: a.value[w],
              "onUpdate:modelValue": (R) => a.value[w] = R
            }, null, 8, ["field", "customer", "schema", "doc", "t", "path", "required", "modelValue", "onUpdate:modelValue"]);
          }), 128))
        ])) : (u(), m("button", {
          key: 0,
          type: "button",
          onClick: y[0] || (y[0] = (I) => a.value = {})
        }, f(e.t("افزودن", "Add")), 1))
      ])) : e.field === "addressId" && B(l).has("customers") && e.customer !== void 0 ? (u(), de(Ro, {
        key: 2,
        modelValue: a.value,
        "onUpdate:modelValue": y[1] || (y[1] = (I) => a.value = I),
        customer: e.customer,
        t: e.t,
        required: e.required
      }, null, 8, ["modelValue", "customer", "t", "required"])) : n.value ? (u(), de(Ia, {
        field: e.field,
        key: n.value,
        kind: n.value,
        label: B(At)(e.field, e.t),
        required: e.required,
        t: e.t,
        modelValue: a.value,
        "onUpdate:modelValue": y[2] || (y[2] = (I) => a.value = I)
      }, null, 8, ["field", "kind", "label", "required", "t", "modelValue"])) : (["date", "date-time"].includes(i.value.format) || e.field === "date" && e.path.startsWith("/v1/api/Receipt")) && !s.value ? (u(), de(vh, {
        key: 4,
        modelValue: a.value,
        "onUpdate:modelValue": y[3] || (y[3] = (I) => a.value = I),
        field: e.field,
        label: B(At)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": i.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (u(), m("label", kh, [
        v("span", null, [
          W(f(B(At)(e.field, e.t)), 1),
          e.required ? (u(), m("b", wh, " *")) : A("", !0)
        ]),
        s.value ? (u(), de(Qe, { key: 0 }, {
          default: se(() => [
            ge(v("select", {
              name: e.field,
              "onUpdate:modelValue": y[4] || (y[4] = (I) => a.value = I),
              required: e.required
            }, [
              y[8] || (y[8] = v("option", { value: "" }, "—", -1)),
              (u(!0), m(q, null, ie(s.value, (I) => (u(), m("option", { value: I }, f(e.t(o[I] || I, I)), 9, $h))), 256))
            ], 8, Ch), [
              [it, a.value]
            ])
          ]),
          _: 1
        })) : i.value.type === "boolean" ? (u(), de(Qe, { key: 1 }, {
          default: se(() => [
            ge(v("select", {
              name: e.field,
              "onUpdate:modelValue": y[5] || (y[5] = (I) => a.value = I),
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
        })) : ["text", "body", "description", "reason"].includes(e.field) ? ge((u(), m("textarea", {
          key: 2,
          name: e.field,
          minlength: i.value.minLength,
          maxlength: i.value.maxLength,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": y[6] || (y[6] = (I) => a.value = I),
          required: e.required
        }, null, 8, Ih)), [
          [qe, a.value]
        ]) : ge((u(), m("input", {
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
          "onUpdate:modelValue": y[7] || (y[7] = (I) => a.value = I)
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
    const t = U(), l = U(), n = U(), a = U(""), i = U(""), s = U(!1);
    async function o(h) {
      if (!s.value) {
        s.value = !0, i.value = "";
        try {
          h && await He(as, "post", h), l.value = n.value = null, a.value = "", t.value = await He(as);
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
    function c(h) {
      n.value = { ...h }, a.value = "", l.value = null;
    }
    async function r(h) {
      await Xt(e.t("این نقش حذف شود؟", "Delete role?")) && o({ role: h, remove: !0 });
    }
    const d = {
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
    return St(() => o()), (h, y) => {
      var g;
      return u(), m(q, null, [
        i.value ? (u(), m("p", Th, f(i.value), 1)) : A("", !0),
        t.value ? (u(), m("div", Ah, [
          v("p", null, f(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          v("div", Uh, [
            v("button", {
              onClick: y[0] || (y[0] = (b) => {
                l.value = { name: "", scopes: [] }, n.value = null, a.value = "";
              })
            }, [
              j(De, {
                name: "plus",
                size: 16
              }),
              W(f(e.t("نقش جدید", "New role")), 1)
            ]),
            v("button", {
              disabled: !t.value.roles.length,
              onClick: y[1] || (y[1] = (b) => c({ email: "", roleId: "", active: !0 }))
            }, [
              j(De, {
                name: "plus",
                size: 16
              }),
              W(f(e.t("همکار جدید", "Add staff")), 1)
            ], 8, Eh)
          ]),
          l.value ? (u(), m("form", {
            key: 0,
            onSubmit: y[5] || (y[5] = Ne((b) => o({ role: l.value }), ["prevent"]))
          }, [
            v("label", null, [
              W(f(e.t("نام نقش", "Role name")), 1),
              ge(v("input", {
                required: "",
                "onUpdate:modelValue": y[2] || (y[2] = (b) => l.value.name = b),
                name: "roleName",
                maxlength: "60"
              }, null, 512), [
                [
                  qe,
                  l.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("div", Oh, [
              (u(!0), m(q, null, ie(t.value.available, (b) => (u(), de(fl, {
                class: "check",
                key: b,
                modelValue: l.value.scopes,
                "onUpdate:modelValue": y[3] || (y[3] = (x) => l.value.scopes = x),
                value: b
              }, {
                default: se(() => [
                  W(f(e.t(
                    (b.endsWith(".read") ? "خواندن " : "نوشتن ") + (d[b.split(".")[0]] || b),
                    b
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (u(!0), m(q, null, ie(l.value.scopes.filter((b) => !t.value.available.includes(b)), (b) => (u(), m("small", null, f(b) + " · " + f(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            v("button", {
              disabled: s.value || !l.value.scopes.length
            }, [
              j(De, {
                name: "badge-check",
                size: 16
              }),
              W(f(e.t("ذخیره نقش", "Save role")), 1)
            ], 8, Rh),
            v("button", {
              type: "button",
              class: "link",
              onClick: y[4] || (y[4] = (b) => l.value = null)
            }, f(e.t("لغو", "Cancel")), 1)
          ], 32)) : A("", !0),
          n.value ? (u(), m("form", {
            key: 1,
            onSubmit: y[11] || (y[11] = Ne((b) => o({ member: n.value, password: a.value }), ["prevent"]))
          }, [
            v("label", null, [
              W(f(e.t("ایمیل همکار", "Staff email")), 1),
              ge(v("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": y[6] || (y[6] = (b) => n.value.email = b)
              }, null, 512), [
                [
                  qe,
                  n.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("label", null, [
              W(f(e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)")), 1),
              ge(v("input", {
                type: "password",
                name: "staffPassword",
                minlength: "12",
                maxlength: "256",
                autocomplete: "new-password",
                required: !n.value.id,
                "onUpdate:modelValue": y[7] || (y[7] = (b) => a.value = b)
              }, null, 8, Mh), [
                [qe, a.value]
              ])
            ]),
            v("label", null, [
              W(f(e.t("نقش", "Role")), 1),
              j(Qe, null, {
                default: se(() => [
                  ge(v("select", {
                    name: "roleId",
                    "onUpdate:modelValue": y[8] || (y[8] = (b) => n.value.roleId = b),
                    required: ""
                  }, [
                    y[12] || (y[12] = v("option", { value: "" }, "—", -1)),
                    (u(!0), m(q, null, ie(t.value.roles, (b) => (u(), m("option", {
                      value: b.id
                    }, f(b.name), 9, Nh))), 256))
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
              "onUpdate:modelValue": y[9] || (y[9] = (b) => n.value.active = b)
            }, {
              default: se(() => [
                W(f(e.t("دسترسی فعال", "Enabled")), 1)
              ]),
              _: 1
            }, 8, ["modelValue"]),
            v("button", { disabled: s.value }, [
              j(De, {
                name: "badge-check",
                size: 16
              }),
              W(f(e.t("ذخیره همکار", "Save staff")), 1)
            ], 8, jh),
            v("button", {
              type: "button",
              class: "link",
              onClick: y[10] || (y[10] = (b) => {
                n.value = null, a.value = "";
              })
            }, f(e.t("لغو", "Cancel")), 1)
          ], 32)) : A("", !0),
          !t.value.roles.length && !l.value ? (u(), m("p", Dh, f(e.t("برای افزودن همکار، ابتدا یک نقش بسازید و دسترسی‌های آن را مشخص کنید.", "Create a role before adding staff.")), 1)) : A("", !0),
          t.value.roles.length ? (u(), m("h3", Lh, f(e.t("نقش‌ها", "Roles")), 1)) : A("", !0),
          (u(!0), m(q, null, ie(t.value.roles, (b) => (u(), m("div", {
            key: b.id,
            class: "op-actions"
          }, [
            v("strong", null, f(b.name), 1),
            v("button", {
              class: "link",
              onClick: (x) => {
                l.value = { ...b, scopes: [...b.scopes] }, n.value = null, a.value = "";
              }
            }, [
              j(De, {
                name: "pencil",
                size: 16
              }),
              W(f(e.t("ویرایش نقش", "Edit role")), 1)
            ], 8, qh),
            v("button", {
              class: "link",
              disabled: s.value || t.value.members.some((x) => x.roleId === b.id),
              onClick: (x) => r(b)
            }, [
              j(De, {
                name: "trash",
                size: 16
              }),
              W(f(e.t("حذف نقش", "Remove role")), 1)
            ], 8, Fh)
          ]))), 128)),
          t.value.members.length ? (u(), m("h3", Bh, f(e.t("همکاران", "Staff")), 1)) : A("", !0),
          (u(!0), m(q, null, ie(t.value.members, (b) => {
            var x;
            return u(), m("div", zh, [
              v("bdi", null, f(b.email), 1),
              W(f((x = t.value.roles.find((I) => I.id === b.roleId)) == null ? void 0 : x.name) + " · " + f(b.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              v("button", {
                class: "link",
                onClick: (I) => c(b)
              }, [
                j(De, {
                  name: "pencil",
                  size: 16
                }),
                W(f(e.t("ویرایش همکار", "Edit staff")), 1)
              ], 8, Wh)
            ]);
          }), 256)),
          (g = t.value.events) != null && g.length ? (u(), m("details", Hh, [
            v("summary", null, f(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (u(!0), m(q, null, ie(t.value.events, (b) => {
              var x;
              return u(), m("div", Kh, [
                v("time", null, f(new Date(b.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                v("bdi", null, f(b.actor === "owner" ? e.t("مالک", "Owner") : ((x = t.value.members.find((I) => I.id === b.actor)) == null ? void 0 : x.email) || b.actor), 1),
                v("bdi", null, f(b.operation), 1),
                v("strong", null, f(b.status), 1)
              ]);
            }), 256))
          ])) : A("", !0)
        ])) : A("", !0)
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
    var G;
    const t = e, l = t.t, n = Al(), a = Al([]), i = U(""), s = U({}), o = U({}), c = Al(), r = Al(), d = U(!1), h = U(""), y = U(""), g = U(!1), b = U(), x = U(), I = U(), w = document.querySelector("#app").dataset.grants.split(" "), E = w.includes("owner"), R = E || w.includes(t.module + ".write"), S = ee(() => a.value.find((C) => C.key === i.value)), D = new Set((G = document.querySelector("#app").dataset.pages) == null ? void 0 : G.split(/\s+/)), M = ee(() => {
      var C;
      return ((C = S.value) == null ? void 0 : C.path) === "/v1/api/Order/WalletTopUps";
    }), L = ee(() => {
      var C;
      return ((C = S.value) == null ? void 0 : C.key) === "post /v1/api/Invoice" && D.has("customers") && D.has("inventory");
    }), N = U(!1), Q = U(!1), J = ee(() => a.value.find((C) => C.path === t.home && C.method === "get") || a.value.find((C) => C.method === "get")), me = ee(() => a.value.filter((C) => C.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|WalletTopUps|Invoice|Receipt|issue|Send)$/.test(C.path))), he = ee(() => a.value.filter((C) => C.method === "get" && (t.module === "referral" ? C.path.endsWith("/search") : C.path.endsWith("/Paged") && (t.module === "catalog" ? ["Item", "Unit", "Price", "Currency", "SaleType", "Stock"] : t.module === "customer" ? ["Customer", "CustomerCategory", "RealCustomer", "LegalCustomer", "Phone", "Address"] : []).includes(C.resource)))), ye = ee(() => he.value.includes(S.value)), re = U(), H = ee(() => {
      var C;
      return ((C = S.value) == null ? void 0 : C.path) === "/v1/api/Receipt" && S.value.method === "post";
    }), _ = ee(() => {
      var C, p;
      return ((C = S.value) == null ? void 0 : C.path) === wn && ((p = re.value) == null ? void 0 : p.id);
    }), z = ee(() => {
      var C, p;
      return Number(((C = o.value) == null ? void 0 : C.discount) || 0) + (((p = o.value) == null ? void 0 : p.drafts) || []).reduce((K, we) => K + Number(we.amount || 0), 0);
    }), V = ee(() => {
      var C;
      return (_.value || H.value) && (!((C = o.value.drafts) != null && C.length) || o.value.drafts.some((p) => {
        var K, we;
        return !((K = p.number) != null && K.trim()) || !((we = p.bankAccountId) != null && we.trim()) || !p.date || !(p.amount > 0);
      }) || !o.value.date || _.value && z.value !== Number(re.value.netPrice) || H.value && !o.value.customerId && !o.value.phoneNumber);
    }), T = {
      "/v1/api/Coupons": { put: "/v1/api/Coupons/{code}" },
      "/referrer-types/search": { put: "/referrer-types/update", post: "/referrer-types/create" }
    };
    function k(C) {
      var we, ke;
      const p = (we = S.value) == null ? void 0 : we.path;
      if (!p || S.value.method !== "get") return;
      const K = ((ke = T[p]) == null ? void 0 : ke[C]) || (ye.value && p.endsWith("/Paged") ? p.replace("/Paged", C === "put" ? "/{id}" : "") : null);
      return a.value.find((Fe) => Fe.method === C && Fe.path === K);
    }
    const $ = ee(() => k("put")), X = ee(() => k("post"));
    function Re(C) {
      const p = he.value.find((K) => K.key === C);
      !p || d.value || (N.value = !1, Pe.value = void 0, Te(p), tt());
    }
    function Ae(C, p) {
      Ke();
      const K = Object.values(C.schema.properties || {});
      Q.value = C.method !== "get" && !C.binary && C.schema.type !== "array" && K.length + C.params.length <= 5 && !K.some((we) => we.$ref || ["object", "array"].includes(we.type)), Te(C, p);
    }
    const Pe = U();
    function Ke() {
      var C;
      F.value && ((C = S.value) == null ? void 0 : C.method) === "get" && (Pe.value = { key: i.value, params: { ...s.value } });
    }
    async function be() {
      const C = Ee.value;
      try {
        const p = await He("/v1/api/Customer/" + encodeURIComponent(C.id));
        if (Ee.value !== C) return;
        r.value ? r.value = p : c.value = p;
      } catch {
        h.value = l("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function at() {
      if (d.value) return;
      Q.value = N.value = !1;
      const C = Pe.value;
      Pe.value = void 0, C ? (Te(a.value.find((p) => p.key === C.key)), s.value = C.params, tt()) : J.value && (Te(J.value), tt());
    }
    const pe = ee(() => {
      var ke, Fe;
      const C = Ee.value;
      if (!C) return [];
      const p = C.orderId || (t.module === "order" ? C.id : null), K = C.invoiceId || (t.module === "invoice" ? C.id : null), we = C.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          p,
          l("سفارش مرتبط", "Linked order")
        ],
        [
          "customers",
          "/v1/api/Customer/{id}",
          "id",
          we,
          l("پرونده مشتری", "Customer record")
        ],
        [
          "invoices",
          "/v1/api/Invoice/{id}",
          "id",
          K,
          l("فاکتور مرتبط", "Linked invoice")
        ],
        [
          "invoices",
          "/v1/api/Invoice/Paged",
          "orderId",
          p,
          l("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((Fe = (ke = S.value) == null ? void 0 : ke.resource) != null && Fe.endsWith("Customer")) ? C.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([Ge, , , Le]) => Le && Ge !== t.anchor && document.getElementById(Ge));
    });
    let Y;
    function ne([C, p, K, we]) {
      const ke = document.getElementById(C);
      ke && (location.hash && (location.hash = C), ke.dispatchEvent(
        new CustomEvent("record", { detail: { path: p, key: K, value: we } })
      ), ke.scrollIntoView({ block: "start" }));
    }
    function P() {
      if (!Y || d.value) return;
      const { path: C, key: p, value: K } = Y;
      Y = null;
      const we = a.value.find((ke) => ke.method === "get" && ke.path === C);
      we && (Te(we), s.value[p] = K, tt());
    }
    function O(C) {
      d.value || (Y = C.detail, I.value.open ? P() : I.value.open = !0);
    }
    St(() => I.value.addEventListener("record", O)), qt(() => {
      Y = null;
    });
    const F = ee(() => {
      const C = c.value;
      return Array.isArray(C) ? C : Array.isArray(C == null ? void 0 : C.items) && !C.id && !C.ticket ? C.items : Array.isArray(C == null ? void 0 : C.keys) ? C.keys : null;
    }), ae = U({}), Z = ee(
      () => {
        var C;
        return ((C = F.value) == null ? void 0 : C.map((p, K) => ({
          ...p,
          ...Object.fromEntries(["item", "currency", "saleType", "unit", "category", "city", "province", "country", "primaryUnit", "secondaryUnit"].filter((we) => {
            var ke, Fe;
            return ((ke = p[we]) == null ? void 0 : ke.title) || ((Fe = p[we]) == null ? void 0 : Fe.name);
          }).map((we) => [we, p[we].title || p[we].name])),
          ...t.module === "referral" && p.typeId ? { referralType: ae.value[p.typeId] || "—" } : {},
          _idx: K
        }))) || [];
      }
    ), te = ee(() => {
      const C = Array.from(new Set(Z.value.flatMap((K) => Object.keys(K)))).filter(
        (K) => K !== "_idx" && !(["referral", "customer", "discount", "invoice", "order", "payment", "catalog", "licensing"].includes(t.module) && (/Id$/.test(K) || K === "id")) && !(t.module === "payment" && ["callbackUrl", "returnUrl"].includes(K)) && Z.value.some((we) => we[K] != null && typeof we[K] != "object")
      ), p = [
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
      return [...new Set(p.concat(C))].filter((K) => C.includes(K)).map((K) => {
        var we;
        return {
          key: K,
          label: At(K, l),
          width: 150,
          type: typeof ((we = Z.value.find((ke) => ke[K] != null)) == null ? void 0 : we[K]) == "number" ? "number" : "text",
          format: (ke) => ke == null || ke === "" ? "—" : t.module === "licensing" && K === "status" ? l({ Active: "فعال", Suspended: "معلق", Revoked: "باطل‌شده", Expired: "منقضی" }[ke] || ke, ke) : t.module === "payment" && K === "provider" ? { 1: l("سپ", "SEP"), 2: l("ایران تراکنش", "Iran Tarakonesh") }[ke] || ke : t.module === "payment" && K === "status" ? [null, l("ایجادشده", "Created"), l("در انتظار", "Pending"), l("موفق", "Succeeded"), l("ناموفق", "Failed"), l("لغوشده", "Cancelled"), l("منقضی", "Expired")][ke] || ke : K === "customerType" && [1, 2].includes(Number(ke)) ? Number(ke) === 1 ? l("حقیقی", "Individual") : l("حقوقی", "Company") : typeof ke == "boolean" ? ke ? l("بله", "Yes") : l("خیر", "No") : /At(Utc)?$/.test(K) && typeof ke == "string" && Number.isFinite(Date.parse(ke)) ? new Date(ke).toLocaleString(l("fa-IR", "en"), { dateStyle: "short", timeStyle: "short" }) : t.module === "referral" && K === "status" && ["settled", "accrued", "cancelled"].includes(ke) ? l({ settled: "تسویه‌شده", accrued: "در انتظار تسویه", cancelled: "لغوشده" }[ke], ke) : t.module === "referral" && K === "status" && [1, 2].includes(ke) ? ke === 1 ? l("فعال", "Active") : l("معلق", "Suspended") : ke
        };
      });
    }), ce = ee(() => {
      var C, p, K;
      return ((K = (p = (C = n.value) == null ? void 0 : C.servers) == null ? void 0 : p[0]) == null ? void 0 : K.url) || "";
    }), ue = ee(
      () => a.value.filter(
        (C) => {
          var p, K, we, ke, Fe, Ge, Le, je, ut, Mt;
          return C.path === wn && ((p = S.value) == null ? void 0 : p.resource) === "Invoice" && S.value.method === "get" && ((K = Ee.value) == null ? void 0 : K.id) && !Ee.value.isPaid && Ee.value.netPrice > 0 || C.resource === ((we = S.value) == null ? void 0 : we.resource) && C !== S.value && (C.path.includes("{") || C.params.some((Ce) => Ce.name === "id") || ((ke = C.schema.properties) == null ? void 0 : ke.id) || ((Fe = C.schema.properties) == null ? void 0 : Fe.paymentId)) && !(t.module === "order" && C.path.endsWith((Ge = Ee.value) != null && Ge.closed ? "/Close" : "/Unclose")) && !(t.module === "licensing" && ((Le = Ee.value) == null ? void 0 : Le.status) === "Revoked" && C.method !== "get") && !(t.module === "licensing" && (C.path.endsWith("/resume") && ((je = Ee.value) == null ? void 0 : je.status) !== "Suspended" || C.path.endsWith("/suspend") && ((ut = Ee.value) == null ? void 0 : ut.status) !== "Active")) && !(C.path.startsWith("/attributions/") && ((Mt = Ee.value) == null ? void 0 : Mt.status) !== "accrued") && !C.path.endsWith("/upload") && !C.path.endsWith("/download");
        }
      )
    ), oe = U(!1), le = U({}), xe = ee(() => {
      var C;
      return ((C = S.value) == null ? void 0 : C.method) === "get" ? S.value.params.filter((p) => p.in === "query" && !["pageSize", "pageNumber", "purpose"].includes(p.name)) : [];
    }), fe = ee(() => xe.value.filter((C) => s.value[C.name] != null && s.value[C.name] !== ""));
    function Ve(C = !1) {
      const p = { ...s.value };
      for (const { name: K } of xe.value) p[K] = C ? void 0 : le.value[K];
      Ue.value && (p.pageNumber = 1), s.value = p, oe.value = !1, tt();
    }
    const $e = ee(() => Number(s.value.pageNumber) || 1), Ue = ee(
      () => {
        var C;
        return (C = S.value) == null ? void 0 : C.params.some((p) => p.name === "pageNumber");
      }
    ), ze = ee(
      () => {
        var C, p, K;
        return ((C = c.value) == null ? void 0 : C.hasNext) ?? (((p = c.value) == null ? void 0 : p.totalCount) != null ? $e.value * (c.value.pageSize || s.value.pageSize || 20) < c.value.totalCount : ((K = F.value) == null ? void 0 : K.length) >= (s.value.pageSize || 20));
      }
    );
    function Te(C, p) {
      var K, we, ke, Fe, Ge;
      if (C) {
        re.value = p, i.value = C.key, s.value = t.module === "payment" && C === J.value ? { purpose: "" } : {}, o.value = C.schema.type === "array" ? [] : {}, c.value = r.value = x.value = b.value = void 0, h.value = y.value = "";
        for (const Le of C.params) {
          const je = (p == null ? void 0 : p[Le.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local", includeInactive: t.module === "catalog" ? !0 : void 0 }[Le.name];
          je != null && (s.value[Le.name] = je);
        }
        if (H.value) {
          const Le = /* @__PURE__ */ new Date(), je = new Date(Le.getTime() - Le.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
          o.value = { date: je, idempotencyKey: crypto.randomUUID(), drafts: [{ date: je }] };
        }
        if ((K = C.schema.properties) != null && K.tenantId && (o.value.tenantId = "local"), p) {
          if (C.method === "put" && !C.path.endsWith("/Status") || C.path === "/licenses/amend")
            for (const Le in C.schema.properties)
              p[Le] != null && (o.value[Le] = JSON.parse(JSON.stringify(p[Le])));
          if (C.method === "put") for (const Le of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit", "currency", "saleType", "item", "unit", "customer"])
            (we = C.schema.properties) != null && we[Le + "Id"] && ((ke = p[Le]) != null && ke.id) && (o.value[Le + "Id"] = p[Le].id);
          if ((Fe = C.schema.properties) != null && Fe.id && (o.value.id = p.id), C.path === wn) {
            const Le = /* @__PURE__ */ new Date(), je = new Date(Le.getTime() - Le.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
            o.value = { invoiceId: p.id, date: je, discount: 0, drafts: [{ date: je, amount: p.netPrice }] };
          }
          (Ge = C.schema.properties) != null && Ge.paymentId && (o.value.paymentId = p.id), C.path === "/tickets/reply" && (x.value = p.id), C.method === "get" && C.params.every((Le) => !Le.required || s.value[Le.name]) && tt(), I.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function dt(C) {
      if (g.value = C.target.open, !g.value) {
        Pe.value = void 0, Q.value = N.value = !1, r.value = c.value = void 0, b.value = null, s.value = {}, o.value = {};
        return;
      }
      if (d.value) return;
      if (!n.value)
        try {
          n.value = await He("/admin/docs/" + t.module + "/openapi.json"), a.value = Td(n.value, t.module, l, R, E, t.anchor);
        } catch {
          h.value = l(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (Y) {
        P();
        return;
      }
      const p = a.value.find((K) => K.path === t.home && K.method === "get") || a.value.find((K) => K.method === "get");
      Te(p), p && await tt();
    }
    function We(C) {
      let p = C.path;
      const K = new URLSearchParams();
      for (const we of C.params) {
        const ke = s.value[we.name];
        if (we.in === "path") {
          if (!ke || [".", ".."].includes(ke) || /[/?#\\]/.test(ke))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          p = p.replace("{" + we.name + "}", encodeURIComponent(ke));
        } else ke != null && ke !== "" && K.set(we.name, ke);
      }
      return C.path === "/tickets/search" && K.set("preview", "1"), ce.value + p + (K.size ? "?" + K : "");
    }
    async function tt() {
      var p, K, we, ke, Fe;
      if (d.value) return;
      const C = S.value;
      if (!V.value) {
        if (C.binary && !b.value) {
          h.value = l("فایل را انتخاب کنید.", "Choose a file.");
          return;
        }
        if (!(C.method !== "get" && !await Xt(
          [
            C.title,
            M.value ? o.value.phoneNumber : ((p = re.value) == null ? void 0 : p.serialNumber) || ((K = re.value) == null ? void 0 : K.number) || ((we = re.value) == null ? void 0 : we.code) || s.value.id || o.value.id || o.value.paymentId || o.value.code,
            C.path === "/licenses/renew" && !o.value.expiresAtUtc ? l("با تاریخ خالی مجوز بدون انقضا خواهد بود.", "An empty date removes expiry.") : "",
            C.path.startsWith("/attributions/") && re.value ? l("کمیسیون", "Commission") + " " + Number(re.value.commission).toLocaleString(l("fa", "en")) + " " + (o.value.settlementRef || "") : "",
            H.value ? z.value.toLocaleString(l("fa", "en")) : "",
            _.value ? l("با ثبت رسید، فاکتور تسویه می‌شود.", "This receipt settles the invoice.") : "",
            o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
            l("تغییر ثبت شود؟", "Apply this change?")
          ].filter(Boolean).join(" · "),
          C.method === "delete"
        ))) {
          d.value = !0, h.value = y.value = "", c.value = r.value = void 0;
          try {
            let Ge = qa(o.value);
            C.binary && (Ge = b.value), C.path === "/tickets/reply" && ((ke = b.value) != null && ke.length) && (Ge.attachments = await dv(ce.value, Ge.id, b.value));
            const Le = await He(
              We(C),
              C.method,
              C.method === "get" ? void 0 : Ge
            );
            if (!g.value) return;
            if (c.value = Le, t.module === "referral" && C.path === "/referrers/search" && He(ce.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((je) => {
              ae.value = Object.fromEntries(((je == null ? void 0 : je.items) || []).map((ut) => [ut.id, ut.name]));
            }).catch(() => {
            }), C.method !== "get")
              if (Q.value = !1, y.value = l("عملیات انجام شد.", "Saved."), Pe.value && a.value.some((je) => je.key === Pe.value.key && (he.value.includes(je) || T[je.path]) && je.resource === C.resource) && ["put", "post"].includes(C.method)) {
                const je = Pe.value;
                Pe.value = void 0, N.value = !1, Te(a.value.find((ut) => ut.key === je.key)), s.value = je.params, c.value = await He(We(S.value)), y.value = l("تغییر ثبت شد.", "Saved.");
              } else if (H.value) {
                Te(J.value);
                try {
                  c.value = await He(We(J.value)), y.value = l("رسید مستقل ثبت شد.", "Standalone receipt saved.");
                } catch {
                  h.value = l("رسید ثبت شد. فهرست را دوباره باز کنید.", "Receipt saved. Reopen the list.");
                }
              } else if (_.value) {
                const je = re.value.id, ut = a.value.find((Mt) => Mt.method === "get" && Mt.path === "/v1/api/Invoice/{id}");
                if (ut) {
                  Te(ut), s.value.id = je;
                  try {
                    c.value = await He(We(ut)), y.value = l("رسید ثبت شد.", "Receipt recorded.");
                  } catch {
                    h.value = l("رسید ثبت شد. فاکتور را دوباره باز کنید.", "Receipt saved. Reopen the invoice.");
                  }
                }
              } else if ((Fe = re.value) != null && Fe.id && (t.module === "order" && C.path.startsWith("/v1/api/Order/{id}") && C.method !== "delete" || t.module === "licensing" && C.path.startsWith("/licenses/"))) {
                const je = re.value.id, ut = a.value.find((Mt) => Mt.method === "get" && Mt.path === (t.module === "order" ? "/v1/api/Order/{id}" : "/licenses/find"));
                if (ut) {
                  Te(ut), s.value.id = je;
                  try {
                    c.value = await He(We(ut)), y.value = l("تغییر ثبت شد.", "Saved.");
                  } catch {
                    h.value = l("تغییر ثبت شد. فهرست را دوباره باز کنید.", "Saved. Reopen the list.");
                  }
                }
              } else if ((["/v1/api/Invoice", "/v1/api/Invoice/BasedOnQuotation", "/v1/api/Invoice/BasedOnOrder"].includes(C.path) || M.value) && (Le != null && Le.id)) {
                const je = a.value.find((ut) => ut.method === "get" && ut.path === (M.value ? "/v1/api/Order/{id}" : "/v1/api/Invoice/{id}"));
                if (je) {
                  Te(je), s.value.id = Le.id;
                  try {
                    c.value = await He(We(je));
                  } catch {
                    h.value = l("سند ثبت شد. نمایش سند ممکن نشد. فهرست را باز کنید.", "Document saved. Open the list to retry viewing it.");
                  }
                }
              } else C.path === "/tickets/reply" ? (Te(a.value.find((je) => je.path === "/tickets/find")), s.value.id = Ge.id, c.value = await He(We(S.value))) : Le || (Te(
                a.value.find((je) => je.path === t.home && je.method === "get") || a.value.find((je) => je.method === "get")
              ), c.value = await He(We(S.value)), y.value = l("تغییر ثبت شد.", "Saved."));
          } catch (Ge) {
            h.value = {
              401: l("دوباره وارد شوید.", "Please sign in again."),
              403: l("اجازه این عملیات را ندارید.", "Access denied."),
              404: l("موردی پیدا نشد.", "Not found."),
              409: l("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
            }[Ge.status] || Ge.message || l("درخواست انجام نشد.", "Request failed.");
          } finally {
            d.value = !1;
          }
        }
      }
    }
    function st(C) {
      s.value.pageNumber = $e.value + C, tt();
    }
    function Vt(C) {
      Ke(), r.value = F.value[C._idx];
      const p = ue.value.find(
        (K) => K.method === "get" && (K.path.endsWith("/{id}") || K.path.endsWith("/find"))
      );
      p && r.value.id && Te(p, r.value);
    }
    const Ft = ee(() => S.value && (S.value !== J.value && !ye.value || !!r.value)), Ee = ee(
      () => {
        var C, p, K;
        return r.value || ((C = c.value) == null ? void 0 : C.ticket) || ((p = c.value) != null && p.id || (K = c.value) != null && K.code ? c.value : null);
      }
    );
    return (C, p) => {
      var K, we, ke, Fe, Ge, Le, je, ut, Mt;
      return u(), m("details", {
        ref_key: "root",
        ref: I,
        class: "op",
        id: e.anchor,
        onToggle: Ne(dt, ["self"])
      }, [
        v("summary", null, [
          W(f(e.title) + " ", 1),
          B(R) ? A("", !0) : (u(), m("small", Xh, f(B(l)("فقط خواندن", "Read only")), 1)),
          Ft.value ? (u(), de(lt, {
            key: 1,
            class: "return-list",
            "icon-label": B(l)("بازگشت به فهرست", "Back to list"),
            disabled: d.value,
            onClick: Ne(at, ["stop", "prevent"])
          }, {
            default: se(() => [
              j(De, { name: "chevron-left" })
            ]),
            _: 1
          }, 8, ["icon-label", "disabled"])) : A("", !0)
        ]),
        g.value ? (u(), m(q, { key: 0 }, [
          e.module === "identity" ? (u(), de(Jh, {
            key: 0,
            t: B(l)
          }, null, 8, ["t"])) : A("", !0),
          j(Fl, {
            message: h.value,
            tone: "danger",
            onDismiss: p[0] || (p[0] = (Ce) => h.value = "")
          }, null, 8, ["message"]),
          j(Fl, {
            message: y.value,
            tone: "success",
            duration: 5e3,
            onDismiss: p[1] || (p[1] = (Ce) => y.value = "")
          }, null, 8, ["message"]),
          e.module === "identity" && S.value === J.value && !N.value ? (u(), m("div", Yh, [
            v("span", null, f(B(l)("نشست‌های فعال مالک", "Active owner sessions")) + " · " + f(((K = c.value) == null ? void 0 : K.activeSessions) ?? "–"), 1),
            B(R) && ((we = c.value) == null ? void 0 : we.activeSessions) > 1 ? (u(), m("button", {
              key: 0,
              onClick: p[2] || (p[2] = (Ce) => Ae(a.value.find((Me) => Me.path === "/admin/api/sessions/others")))
            }, [
              j(De, { name: "log-out" }),
              W(f(B(l)("خروج سایر نشست‌ها", "End other sessions")), 1)
            ])) : A("", !0)
          ])) : A("", !0),
          S.value ? (u(), m(q, { key: 2 }, [
            v("div", Qh, [
              e.module === "payment" && S.value === J.value && !r.value ? (u(), m("div", Zh, [
                j(Qe, null, {
                  default: se(() => [
                    ge(v("select", {
                      "onUpdate:modelValue": p[3] || (p[3] = (Ce) => s.value.purpose = Ce),
                      disabled: d.value,
                      "aria-label": B(l)("نوع پرداخت", "Payment purpose"),
                      onChange: p[4] || (p[4] = (Ce) => st(1 - $e.value))
                    }, [
                      v("option", ey, f(B(l)("همهٔ پرداخت‌ها", "All payments")), 1),
                      v("option", ty, f(B(l)("شارژ کیف پول", "Wallet top-ups")), 1),
                      v("option", ly, f(B(l)("خرید", "Checkout")), 1)
                    ], 40, _h), [
                      [it, s.value.purpose]
                    ])
                  ]),
                  _: 1
                })
              ])) : A("", !0),
              ye.value && !r.value ? (u(), m("div", ay, [
                j(Qe, null, {
                  default: se(() => [
                    v("select", {
                      class: "resource-list",
                      value: i.value,
                      disabled: d.value,
                      "aria-label": B(l)("نوع فهرست", "List type"),
                      onChange: p[5] || (p[5] = (Ce) => Re(Ce.target.value))
                    }, [
                      (u(!0), m(q, null, ie(he.value, (Ce) => (u(), m("option", {
                        key: Ce.key,
                        value: Ce.key
                      }, f(Ce.title), 9, iy))), 128))
                    ], 40, ny)
                  ]),
                  _: 1
                }),
                X.value && !me.value.includes(X.value) ? (u(), de(lt, {
                  key: 0,
                  class: "add-action",
                  disabled: d.value,
                  onClick: p[6] || (p[6] = (Ce) => Ae(X.value))
                }, {
                  default: se(() => [
                    j(De, { name: "plus" }),
                    W(f(X.value.title), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"])) : A("", !0)
              ])) : A("", !0),
              v("div", sy, [
                Ft.value ? A("", !0) : (u(), m(q, { key: 0 }, [
                  (u(!0), m(q, null, ie(ye.value && S.value !== J.value ? me.value.filter((Ce) => Ce === X.value) : me.value, (Ce) => (u(), de(lt, {
                    class: "add-action",
                    key: Ce.key,
                    disabled: d.value,
                    onClick: (Me) => Ae(Ce)
                  }, {
                    default: se(() => [
                      j(De, {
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
                    onClick: p[7] || (p[7] = (Ce) => N.value = !N.value)
                  }, f(B(l)("عملیات پیشرفته", "Advanced actions")), 9, oy)
                ], 64))
              ]),
              !Ft.value && !N.value && xe.value.length ? (u(), m("button", {
                key: 2,
                class: "server-filter",
                disabled: d.value,
                onClick: p[8] || (p[8] = (Ce) => {
                  le.value = { ...s.value }, oe.value = !0;
                })
              }, [
                j(De, { name: "funnel" }),
                W(f(B(l)("فیلتر", "Filter")) + " " + f(fe.value.length || ""), 1)
              ], 8, uy)) : A("", !0)
            ]),
            oe.value ? (u(), de(Lt, {
              key: 0,
              modelValue: oe.value,
              "onUpdate:modelValue": p[11] || (p[11] = (Ce) => oe.value = Ce),
              drawer: "",
              title: B(l)("فیلتر همهٔ صفحات", "Filter all pages")
            }, {
              default: se(() => [
                v("form", {
                  class: "server-query",
                  onSubmit: p[10] || (p[10] = Ne((Ce) => Ve(), ["prevent"]))
                }, [
                  (u(!0), m(q, null, ie(xe.value, (Ce) => (u(), de(ka, {
                    key: Ce.name,
                    schema: Ce.schema,
                    doc: n.value,
                    field: Ce.name,
                    modelValue: le.value[Ce.name],
                    "onUpdate:modelValue": (Me) => le.value[Ce.name] = Me,
                    path: S.value.path,
                    t: B(l)
                  }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]))), 128)),
                  v("div", ry, [
                    j(lt, { type: "submit" }, {
                      default: se(() => [
                        W(f(B(l)("اعمال فیلتر", "Apply")), 1)
                      ]),
                      _: 1
                    }),
                    v("button", {
                      type: "button",
                      class: "link",
                      onClick: p[9] || (p[9] = (Ce) => Ve(!0))
                    }, f(B(l)("پاک کردن", "Clear")), 1)
                  ])
                ], 32)
              ]),
              _: 1
            }, 8, ["modelValue", "title"])) : A("", !0),
            (u(), de(eo(Q.value ? Lt : "div"), dl(Q.value ? { modelValue: !0, title: S.value.title } : {}, {
              "onUpdate:modelValue": p[17] || (p[17] = (Ce) => {
                Ce || at();
              })
            }), {
              default: se(() => {
                var Ce;
                return [
                  Q.value && h.value ? (u(), de(B(Vl), {
                    key: 0,
                    tone: "danger"
                  }, {
                    default: se(() => [
                      W(f(h.value), 1)
                    ]),
                    _: 1
                  })) : A("", !0),
                  ge(v("form", {
                    class: "action-form",
                    "data-method": S.value.method,
                    onSubmit: Ne(tt, ["prevent"])
                  }, [
                    v("div", cy, [
                      v("strong", null, [
                        W(f(S.value.title) + " ", 1),
                        re.value ? (u(), m("bdi", fy, f(re.value.serialNumber || re.value.number || re.value.code || re.value.title || re.value.name), 1)) : A("", !0)
                      ]),
                      v("span", null, f(S.value.method === "get" ? B(l)("مشاهده", "Read") : S.value.method === "delete" ? B(l)("حذف", "Delete") : S.value.method === "post" ? B(l)("ثبت یا اجرا", "Submit") : B(l)("ویرایش", "Edit")), 1)
                    ]),
                    ge(v("label", null, [
                      W(f(B(l)("عملیات", "Action")), 1),
                      j(Qe, null, {
                        default: se(() => [
                          v("select", {
                            value: i.value,
                            disabled: d.value,
                            onChange: p[12] || (p[12] = (Me) => Te(a.value.find((pt) => pt.key === Me.target.value)))
                          }, [
                            (u(!0), m(q, null, ie(a.value, (Me) => (u(), m("option", {
                              key: Me.key,
                              value: Me.key
                            }, f(Me.title), 9, my))), 128))
                          ], 40, vy)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [$l, N.value || !Q.value && !F.value && S.value === J.value]
                    ]),
                    (u(), m("fieldset", {
                      key: i.value,
                      disabled: d.value,
                      class: "op-fields"
                    }, [
                      (u(!0), m(q, null, ie(S.value.params.filter((Me) => !(re.value && Me.in === "path") && (!Ue.value || !["pageNumber", "pageSize"].includes(Me.name))), (Me) => (u(), de(ka, {
                        key: Me.name,
                        schema: Me.schema,
                        doc: n.value,
                        field: Me.name,
                        modelValue: s.value[Me.name],
                        "onUpdate:modelValue": (pt) => s.value[Me.name] = pt,
                        required: Me.required,
                        path: S.value.path,
                        t: B(l)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                      H.value ? (u(), m("p", yy, f(B(l)("مشتری یا شمارهٔ همراه او را وارد کنید. جمع واریزها و تخفیف", "Enter a customer or mobile. Payments plus discount")) + " · " + f(z.value.toLocaleString(B(l)("fa", "en"))), 1)) : A("", !0),
                      _.value ? (u(), m("p", py, [
                        W(f(B(l)("مبلغ فاکتور", "Invoice total")) + " " + f(Number(re.value.netPrice).toLocaleString(B(l)("fa", "en"))) + " · " + f(B(l)("جمع واریزها و تخفیف", "Payments plus discount")) + " " + f(z.value.toLocaleString(B(l)("fa", "en"))) + " ", 1),
                        V.value ? (u(), m("span", gy, f(B(l)("مشخصات واریز را کامل کنید. جمع باید برابر مبلغ فاکتور باشد.", "Complete the deposits and match the invoice total.")), 1)) : A("", !0)
                      ])) : A("", !0),
                      M.value ? (u(), de(pv, {
                        key: 2,
                        modelValue: o.value,
                        "onUpdate:modelValue": p[13] || (p[13] = (Me) => o.value = Me),
                        t: B(l)
                      }, null, 8, ["modelValue", "t"])) : A("", !0),
                      L.value ? (u(), de(Ev, {
                        key: 3,
                        modelValue: o.value,
                        "onUpdate:modelValue": p[14] || (p[14] = (Me) => o.value = Me),
                        t: B(l)
                      }, null, 8, ["modelValue", "t"])) : A("", !0),
                      (u(!0), m(q, null, ie(L.value || M.value ? {} : _.value ? Object.fromEntries(Object.entries(S.value.schema.properties).filter(([Me]) => ["drafts", "date", "description", "discount"].includes(Me))) : S.value.schema.properties, (Me, pt) => {
                        var hi;
                        return ge((u(), de(ka, {
                          key: "b" + pt,
                          schema: Me,
                          doc: n.value,
                          field: pt,
                          customer: S.value.schema.properties.customerId ? o.value.customerId || "" : void 0,
                          modelValue: o.value[pt],
                          "onUpdate:modelValue": (Lo) => o.value[pt] = Lo,
                          required: (hi = S.value.schema.required) == null ? void 0 : hi.includes(pt),
                          path: S.value.path,
                          t: B(l)
                        }, null, 8, ["schema", "doc", "field", "customer", "modelValue", "onUpdate:modelValue", "required", "path", "t"])), [
                          [$l, !(H.value && ["idempotencyKey", "invoiceId"].includes(pt)) && !(re.value && pt === "id" && ["licensing", "referral"].includes(e.module)) && !(Pe.value && S.value.method === "put" && (e.module === "referral" && pt === "id" || e.module === "discount" && pt === "code")) && (S.value.path !== "/tickets/reply" || !["attachment", "attachments"].includes(pt))]
                        ]);
                      }), 128)),
                      S.value.schema.type === "array" ? (u(), de(ka, {
                        key: 4,
                        schema: S.value.schema,
                        doc: n.value,
                        field: "items",
                        modelValue: o.value,
                        "onUpdate:modelValue": p[15] || (p[15] = (Me) => o.value = Me),
                        path: S.value.path,
                        t: B(l)
                      }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : A("", !0),
                      S.value.binary || S.value.path === "/tickets/reply" ? (u(), de(ci, {
                        key: 5,
                        modelValue: b.value,
                        "onUpdate:modelValue": p[16] || (p[16] = (Me) => b.value = Me),
                        max: S.value.path === "/tickets/reply" ? 5 : 1,
                        limit: S.value.path === "/tickets/reply" ? 8388608 : void 0,
                        label: B(l)("پیوست خصوصی", "Private attachment"),
                        disabled: d.value
                      }, null, 8, ["modelValue", "max", "limit", "label", "disabled"])) : A("", !0)
                    ], 8, hy)),
                    S.value.method !== "get" ? (u(), m("small", by, f(B(l)(
                      "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                      "Amounts in IRR. Review before submitting."
                    )), 1)) : A("", !0),
                    j(lt, {
                      disabled: V.value || (M.value ? !o.value.userId : L.value && (!((Ce = o.value.items) != null && Ce.length) || o.value.items.some((Me) => Me.netPrice < 0 || !Me.itemId) || !Number.isSafeInteger(Math.trunc(o.value.netPrice)))),
                      class: "execute",
                      type: "submit",
                      tone: S.value.method === "delete" ? "danger" : "primary",
                      busy: d.value
                    }, {
                      default: se(() => [
                        W(f(d.value ? B(l)("در حال اجرا…", "Working…") : S.value.title), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled", "tone", "busy"])
                  ], 40, dy), [
                    [$l, N.value || e.module !== "identity" && (S.value.method !== "get" || !Ee.value) && (S.value !== J.value && !ye.value || !F.value && !d.value)]
                  ])
                ];
              }),
              _: 1
            }, 16)),
            e.module === "ticketing" && S.value === J.value && F.value && !N.value ? (u(), de(Gm, {
              key: 1,
              initial: c.value,
              base: ce.value,
              t: B(l),
              write: B(R)
            }, null, 8, ["initial", "base", "t", "write"])) : F.value && !r.value ? (u(), m(q, { key: 2 }, [
              Ue.value && F.value.length ? (u(), m("small", ky, f(B(l)("جست‌وجو و مرتب‌سازی در صفحهٔ فعلی", "Search and sort this page.")), 1)) : A("", !0),
              te.value.length ? (u(), de(Il, {
                key: i.value + $e.value,
                title: e.title,
                columns: te.value,
                rows: Z.value,
                "row-key": "_idx",
                onOpen: Vt,
                views: ["table", "cards"],
                features: { actions: !0, filters: !Ue.value, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !Ue.value, size: !Ue.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: B(l)("fa", "en")
              }, {
                actions: se(({ row: Ce }) => [
                  $.value ? (u(), de($t, {
                    key: 0,
                    icon: "pencil",
                    label: B(l)("ویرایش", "Edit"),
                    disabled: d.value,
                    onClick: (Me) => Ae($.value, F.value[Ce._idx])
                  }, null, 8, ["label", "disabled", "onClick"])) : A("", !0),
                  j($t, {
                    icon: "eye",
                    label: B(l)("جزئیات", "Details"),
                    disabled: d.value,
                    onClick: (Me) => Vt(Ce)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : F.value.length ? (u(), de(Ln, {
                key: 2,
                value: F.value,
                t: B(l)
              }, null, 8, ["value", "t"])) : (u(), de(B(ri), {
                key: 3,
                title: B(l)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              Ue.value ? (u(), m("div", wy, [
                v("div", Cy, [
                  S.value.params.some((Ce) => Ce.name === "pageSize") ? (u(), m("label", $y, [
                    W(f(B(l)("ردیف", "Rows")) + " ", 1),
                    j(Qe, null, {
                      default: se(() => [
                        ge(v("select", {
                          "onUpdate:modelValue": p[18] || (p[18] = (Ce) => s.value.pageSize = Ce),
                          disabled: d.value,
                          onChange: p[19] || (p[19] = (Ce) => st(1 - $e.value))
                        }, [
                          (u(), m(q, null, ie([10, 20, 50, 100], (Ce) => v("option", {
                            key: Ce,
                            value: Ce
                          }, f(Ce.toLocaleString(B(l)("fa", "en"))), 9, xy)), 64))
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
                  ])) : A("", !0),
                  v("span", Vy, f(B(l)("صفحهٔ ", "Page ")) + f($e.value.toLocaleString(B(l)("fa", "en"))), 1),
                  $e.value > 1 || ze.value ? (u(), de(B(va), {
                    key: 1,
                    "model-value": $e.value,
                    locale: B(l)("fa", "en"),
                    total: Math.max($e.value + +!!ze.value, Math.ceil((((ke = c.value) == null ? void 0 : ke.totalCount) || 0) / (s.value.pageSize || 20))),
                    "onUpdate:modelValue": p[20] || (p[20] = (Ce) => !d.value && st(Ce - $e.value))
                  }, null, 8, ["model-value", "locale", "total"])) : A("", !0)
                ])
              ])) : A("", !0)
            ], 64)) : A("", !0),
            pe.value.length ? (u(), m("div", Iy, [
              (u(!0), m(q, null, ie(pe.value, (Ce) => (u(), m("button", {
                class: "link",
                onClick: (Me) => ne(Ce)
              }, f(Ce[4]), 9, Py))), 256))
            ])) : A("", !0),
            (Fe = c.value) != null && Fe.token || (Ge = c.value) != null && Ge.activationKey ? (u(), m("p", Ty, f(B(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : A("", !0),
            e.module === "customer" && ((Le = Ee.value) != null && Le.id) && ((je = S.value.resource) != null && je.endsWith("Customer")) && S.value.method === "get" ? (u(), de(ah, {
              key: Ee.value.id,
              customer: Ee.value,
              write: B(R),
              t: B(l),
              onReload: be
            }, null, 8, ["customer", "write", "t"])) : A("", !0),
            Ee.value && S.value.method === "get" && (["order", "invoice"].includes(e.module) && Array.isArray(Ee.value.items) || e.module === "payment" && Ee.value.amount != null) ? (u(), de(Qv, {
              key: 6,
              record: Ee.value,
              module: e.module,
              t: B(l)
            }, null, 8, ["record", "module", "t"])) : Ee.value && ["customer", "referral", "discount"].includes(e.module) ? (u(), de(im, {
              key: 7,
              record: Ee.value,
              types: ae.value,
              module: e.module,
              t: B(l)
            }, null, 8, ["record", "types", "module", "t"])) : (e.module !== "identity" || N.value) && (r.value != null || !F.value && c.value != null) ? (u(), de(Ln, {
              key: 8,
              value: r.value ?? c.value,
              t: B(l)
            }, null, 8, ["value", "t"])) : A("", !0),
            (ut = c.value) != null && ut.ticket ? (u(!0), m(q, { key: 9 }, ie(c.value.messages, (Ce) => (u(), m(q, null, [
              (u(!0), m(q, null, ie(B(Eo)(Ce), (Me, pt) => (u(), m("a", {
                key: Me,
                href: ce.value + "/tickets/download?id=" + encodeURIComponent(c.value.ticket.id) + "&file=" + encodeURIComponent(Me.slice(6)),
                download: ""
              }, f(B(l)("دریافت پیوست", "Download attachment")) + " · " + f(Ce.authorName) + " · " + f(pt + 1), 9, Ay))), 128))
            ], 64))), 256)) : A("", !0),
            e.module === "payment" && ((Mt = Ee.value) == null ? void 0 : Mt.status) === 3 && B(R) ? (u(), m("p", Uy, f(B(l)("برای استرداد، مرجع پرداخت و مبلغ را با پنل درگاه سپ تطبیق دهید و بازپرداخت را همان‌جا انجام دهید. استرداد خودکار در دسترس نیست.", "Verify the reference and amount in the SEP dashboard and issue the refund there. Automatic refunds are unavailable.")), 1)) : A("", !0),
            Ee.value ? (u(), m("div", Ey, [
              (u(!0), m(q, null, ie(ue.value, (Ce) => (u(), m("button", {
                "data-action": Ce.key,
                key: Ce.key,
                disabled: d.value,
                onClick: (Me) => Ae(Ce, Ee.value)
              }, f(Ce.title), 9, Oy))), 128))
            ])) : A("", !0)
          ], 64)) : A("", !0)
        ], 64)) : A("", !0)
      ], 40, Gh);
    };
  }
};
function xt(e, t, l, n, a) {
  return (i) => () => ve(Ry, { module: e, anchor: t, title: i(l, n), home: a, t: i });
}
const My = xt("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), Ny = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
    ], l = U([]), n = U([]), a = U(!1), i = U(""), s = U(""), o = U({}), c = U(!1), r = U(!1), d = ee(() => l.value.map(ls)), h = ee(() => t[e.depth]), y = ee(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...h.value.code ? [{ key: h.value.code, label: h.value.caption, width: 140 }] : []]);
    async function g(E, R = "GET", S) {
      const D = await fetch("/v1/api/" + E, { method: R, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: S && JSON.stringify(S) });
      if (!D.ok) throw Error(D.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return R === "GET" ? D.json() : null;
    }
    let b;
    async function x() {
      b == null || b.abort();
      const E = b = new AbortController(), R = e.depth;
      a.value = !0, i.value = "";
      try {
        const [S, D] = await Promise.all([qn(t[R].api, E.signal), R ? qn(t[R - 1].api, E.signal) : []]);
        if (E.signal.aborted) return;
        n.value = S.map((M) => ({ ...M, parent: ls(M.province || M.country || {}).label })), l.value = D;
      } catch {
        E.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        E === b && (a.value = !1);
      }
    }
    function I(E = {}, R = !1) {
      var S, D;
      i.value = s.value = "", o.value = { ...E, parentId: ((S = E.province) == null ? void 0 : S.id) || ((D = E.country) == null ? void 0 : D.id) }, r.value = R, c.value = !0;
    }
    async function w() {
      var N, Q;
      if (a.value) return;
      const { id: E, name: R } = o.value;
      if (!(R != null && R.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: S, code: D } = h.value, M = l.value.find((J) => J.id === o.value.parentId);
      if (e.depth && !M && !r.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const L = { name: R.trim(), countryId: e.depth === 1 ? M == null ? void 0 : M.id : (N = M == null ? void 0 : M.country) == null ? void 0 : N.id, provinceId: e.depth === 2 ? M == null ? void 0 : M.id : void 0 };
      D && (L[D] = ((Q = o.value[D]) == null ? void 0 : Q.trim()) || null), a.value = !0;
      try {
        await g(S + (E ? "/" + E : ""), r.value ? "DELETE" : E ? "PUT" : "POST", r.value ? void 0 : L), c.value = !1, s.value = r.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (J) {
        i.value = J.message;
        return;
      } finally {
        a.value = !1;
      }
      await x();
    }
    return (E, R) => (u(), m("details", {
      id: e.anchor,
      class: "places",
      onToggle: R[8] || (R[8] = Ne((S) => S.target.open && x(), ["self"]))
    }, [
      v("summary", null, f(h.value.title), 1),
      c.value ? A("", !0) : (u(), de(Fl, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: R[0] || (R[0] = (S) => i.value = "")
      }, null, 8, ["message"])),
      j(Fl, {
        tone: "success",
        message: s.value,
        duration: 5e3,
        onDismiss: R[1] || (R[1] = (S) => s.value = "")
      }, null, 8, ["message"]),
      (u(), de(Il, {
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
            onClick: R[2] || (R[2] = (S) => I())
          }, {
            default: se(() => [
              W(f(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: se(({ row: S }) => [
          v("div", Dy, [
            j($t, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: a.value,
              onClick: (D) => I(S)
            }, null, 8, ["label", "disabled", "onClick"]),
            j($t, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: a.value,
              onClick: (D) => I(S, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      j(Lt, {
        modelValue: c.value,
        "onUpdate:modelValue": [
          R[6] || (R[6] = (S) => c.value = S),
          R[7] || (R[7] = (S) => i.value = "")
        ],
        title: h.value.title
      }, {
        default: se(() => [
          v("form", {
            onSubmit: Ne(w, ["prevent"])
          }, [
            i.value ? (u(), de(B(Vl), {
              key: 0,
              tone: "danger"
            }, {
              default: se(() => [
                W(f(i.value), 1)
              ]),
              _: 1
            })) : A("", !0),
            r.value ? (u(), m("p", Ly, f(o.value.name) + " · " + f(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (u(), m(q, { key: 2 }, [
              j(Ze, {
                modelValue: o.value.name,
                "onUpdate:modelValue": R[3] || (R[3] = (S) => o.value.name = S),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (u(), de(Kt, {
                key: 0,
                modelValue: o.value.parentId,
                "onUpdate:modelValue": R[4] || (R[4] = (S) => o.value.parentId = S),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: d.value,
                disabled: !!o.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : A("", !0),
              e.depth && o.value.id ? (u(), m("small", qy, f(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : A("", !0),
              h.value.code ? (u(), de(Ze, {
                key: 2,
                modelValue: o.value[h.value.code],
                "onUpdate:modelValue": R[5] || (R[5] = (S) => o.value[h.value.code] = S),
                name: h.value.code,
                label: h.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : A("", !0)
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
}, Fy = (e) => () => ve(fi, { t: e, depth: 2, anchor: "cities" }), By = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Fy
}, Symbol.toStringTag, { value: "Module" })), zy = xt("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), Wy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
    const l = t, n = U([]), a = U([]), i = U(0), s = U(0), o = U(0), c = U(0), r = U(""), d = U(""), h = U(!1), y = U(!1), g = U(""), b = U(""), x = U(!1), I = U(), w = U(), E = U(""), R = U(!!e.picker), S = (pe) => "/media/library/" + pe;
    function D(pe) {
      return pe < 1024 ? pe.toLocaleString(e.t("fa", "en")) + " B" : Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        pe >= 1073741824 ? pe / 1073741824 : pe >= 1048576 ? pe / 1048576 : pe / 1024
      ) + (pe >= 1073741824 ? " GiB" : pe >= 1048576 ? " MiB" : " KiB");
    }
    async function M(pe, Y = "GET", ne) {
      const P = await fetch("/api/v1/media" + pe, {
        method: Y,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": ne instanceof Blob ? "application/octet-stream" : "application/json"
        },
        body: ne,
        cache: "no-store"
      });
      if (!P.ok) throw P.status;
      if (P.status !== 204) return P.json();
    }
    async function L(pe) {
      if (!y.value) {
        y.value = !0, g.value = "", b.value = "";
        try {
          await pe();
        } catch (Y) {
          const ne = {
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
          g.value = ne[Number(Y)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          y.value = !1;
        }
      }
    }
    const N = U([]), Q = U(!1), J = U(""), me = U(""), he = U(!1), ye = ee(() => Array.from(new Set(a.value.flatMap((pe) => pe.split("/").map((Y, ne, P) => P.slice(0, ne + 1).join("/")))))), re = ee(() => ye.value.filter((pe) => pe.split("/").slice(0, -1).join("/") === d.value)), H = ee(() => d.value ? d.value.split("/").map((pe, Y, ne) => ne.slice(0, Y + 1).join("/")) : []);
    function _(pe) {
      d.value = E.value = pe, r.value = "", h.value = !1, L(() => k());
    }
    function z(pe) {
      if (e.picker) return l("pick", pe.id);
      if (!Q.value) return be(pe);
      N.value = N.value.includes(pe) ? N.value.filter((Y) => Y !== pe) : [...N.value, pe];
    }
    function V(pe) {
      g.value = "", J.value = pe, me.value = pe === "rename" ? d.value : pe === "create" && d.value ? d.value + "/" : "", he.value = !0;
    }
    function T() {
      L(async () => {
        const pe = J.value === "move";
        await M("?organize=1", "POST", JSON.stringify({
          action: J.value,
          source: pe || J.value === "create" ? "" : d.value,
          destination: me.value.trim(),
          files: pe ? N.value.map(({ id: Y, revision: ne }) => ({ id: Y, revision: ne })) : []
        })), d.value = E.value = J.value === "remove" ? H.value.at(-2) || "" : me.value.trim(), he.value = Q.value = !1, r.value = "", h.value = !1, await k(), b.value = e.t("تغییرات ذخیره شد.", "Changes saved.");
      });
    }
    async function k(pe = 0) {
      const Y = await M(
        "?" + new URLSearchParams({
          q: r.value,
          folder: d.value,
          unused: h.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(pe)
        })
      );
      N.value = [], n.value = Y.files, a.value = Y.folders, i.value = Y.used, s.value = Y.quota, o.value = Y.total, c.value = pe;
    }
    const $ = U(), X = U(0);
    let Re = "";
    function Ae() {
      location.hash === "#library" && !e.picker && L(() => k());
    }
    St(() => window.addEventListener("hashchange", Ae)), qt(() => window.removeEventListener("hashchange", Ae)), St(() => L(async () => {
      await k();
      try {
        const pe = await di(e.picker);
        Re = pe.key, $.value = pe.pending;
      } catch {
        Re = "";
      }
    }));
    function Pe() {
      L(async () => {
        await za(Re, $.value, M, () => {
        }, !0), $.value = void 0, w.value = void 0;
      });
    }
    function Ke() {
      var Y;
      const pe = ((Y = $.value) == null ? void 0 : Y.file) || w.value;
      pe && L(async () => {
        var O;
        const ne = ((O = $.value) == null ? void 0 : O.params) || { name: pe.name, imageOnly: String(!!e.picker), public: String(R.value), folder: E.value };
        if (!$.value && Re && pe.size > 0 && pe.size <= 67108864 && crypto.randomUUID)
          try {
            $.value = await rv(Re, pe, ne);
          } catch {
            Re = "";
          }
        const P = $.value ? await za(Re, $.value, M, (F) => X.value = F) : await Ba(() => M("?" + new URLSearchParams(ne), "POST", pe));
        $.value = void 0, E.value = ne.folder, r.value = "", d.value = E.value, h.value = !1, w.value = void 0, await k(), b.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + P.name, e.picker && P.thumbnail && l("pick", P.id);
      });
    }
    function be(pe) {
      g.value = "", I.value = { ...pe }, x.value = !0;
    }
    async function at(pe = !1) {
      const Y = I.value;
      pe && !await Xt(e.t("فایل حذف شود؟ ", "Delete file? ") + Y.name) || L(async () => {
        await M(
          "/" + Y.id,
          pe ? "DELETE" : "PUT",
          JSON.stringify({
            name: Y.name,
            folder: Y.folder,
            public: Y.public,
            alt: Y.alt,
            revision: Y.revision
          })
        ), x.value = !1, await k(), b.value = e.t("انجام شد.", "Done.");
      });
    }
    return (pe, Y) => (u(), m("div", Hy, [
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
      $.value ? (u(), m("div", Xy, [
        v("bdi", null, f($.value.file.name), 1),
        v("span", null, f($.value.params.folder || e.t("ریشه", "Root")) + " · " + f($.value.params.public === "true" ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")), 1),
        v("progress", {
          max: $.value.file.size,
          value: X.value,
          "aria-label": e.t("بارگذاری", "Upload")
        }, null, 8, Yy),
        v("button", {
          disabled: y.value,
          onClick: Ke
        }, f(e.t("ادامهٔ بارگذاری", "Resume upload")), 9, Qy),
        v("button", {
          disabled: y.value,
          onClick: Pe
        }, f(e.t("لغو", "Cancel")), 9, Zy)
      ])) : (u(), m("form", {
        key: 1,
        class: "media-tools",
        onSubmit: Ne(Ke, ["prevent"])
      }, [
        j(ci, {
          modelValue: w.value,
          "onUpdate:modelValue": Y[0] || (Y[0] = (ne) => w.value = ne),
          disabled: y.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        j(Ze, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: E.value,
          "onUpdate:modelValue": Y[1] || (Y[1] = (ne) => E.value = ne),
          dir: "ltr",
          class: "folder-path",
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? A("", !0) : (u(), de(fl, {
          key: 0,
          kind: "switch",
          modelValue: R.value,
          "onUpdate:modelValue": Y[2] || (Y[2] = (ne) => R.value = ne)
        }, {
          default: se(() => [
            W(f(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        v("button", {
          class: "add-action",
          disabled: y.value || !w.value
        }, f(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, _y)
      ], 32)),
      v("small", null, f(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      e.picker ? A("", !0) : (u(), m("div", ep, [
        v("button", {
          class: "add-action",
          disabled: y.value,
          onClick: Y[3] || (Y[3] = (ne) => V("create"))
        }, f(e.t("پوشهٔ جدید", "New folder")), 9, tp),
        d.value ? (u(), m("button", {
          key: 0,
          disabled: y.value,
          onClick: Y[4] || (Y[4] = (ne) => V("rename"))
        }, f(e.t("تغییر مسیر پوشه", "Rename folder")), 9, lp)) : A("", !0),
        d.value && !re.value.length && !o.value ? (u(), m("button", {
          key: 1,
          disabled: y.value,
          onClick: Y[5] || (Y[5] = (ne) => V("remove"))
        }, f(e.t("حذف پوشهٔ خالی", "Remove empty folder")), 9, ap)) : A("", !0),
        v("button", {
          disabled: y.value,
          "aria-pressed": Q.value,
          onClick: Y[6] || (Y[6] = (ne) => {
            Q.value = !Q.value, N.value = [];
          })
        }, f(Q.value ? e.t("لغو انتخاب", "Cancel") : e.t("انتخاب چند فایل", "Select files")), 9, np),
        N.value.length ? (u(), m("button", {
          key: 2,
          disabled: y.value,
          onClick: Y[7] || (Y[7] = (ne) => V("move"))
        }, f(e.t("انتقال", "Move")) + " · " + f(N.value.length.toLocaleString(e.t("fa", "en"))), 9, ip)) : A("", !0)
      ])),
      j(Lt, {
        modelValue: he.value,
        "onUpdate:modelValue": Y[10] || (Y[10] = (ne) => he.value = ne),
        title: e.t("مدیریت پوشه‌ها", "Manage folders")
      }, {
        default: se(() => [
          v("form", {
            class: "staff-card-form",
            onSubmit: Ne(T, ["prevent"])
          }, [
            J.value === "remove" ? (u(), m("p", sp, [
              W(f(e.t("پوشهٔ خالی حذف شود؟", "Delete empty folder?")) + " ", 1),
              v("bdi", null, f(d.value), 1)
            ])) : J.value === "move" ? (u(), m("label", op, [
              W(f(e.t("مقصد", "Destination")), 1),
              j(Qe, null, {
                default: se(() => [
                  ge(v("select", {
                    "onUpdate:modelValue": Y[8] || (Y[8] = (ne) => me.value = ne),
                    dir: "ltr",
                    class: "folder-path"
                  }, [
                    v("option", up, f(e.t("ریشه", "Root")), 1),
                    (u(!0), m(q, null, ie(ye.value, (ne) => (u(), m("option", { key: ne }, f(ne), 1))), 128))
                  ], 512), [
                    [it, me.value]
                  ])
                ]),
                _: 1
              })
            ])) : (u(), de(Ze, {
              key: 2,
              modelValue: me.value,
              "onUpdate:modelValue": Y[9] || (Y[9] = (ne) => me.value = ne),
              dir: "ltr",
              class: "folder-path",
              label: e.t("مسیر جدید پوشه", "New folder path"),
              required: "",
              maxlength: "180"
            }, null, 8, ["modelValue", "label"])),
            g.value ? (u(), m("p", rp, f(g.value), 1)) : A("", !0),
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
        (u(!0), m(q, null, ie(["", ...H.value, ...re.value], (ne) => (u(), m("button", {
          type: "button",
          "aria-pressed": d.value === ne,
          disabled: y.value,
          onClick: (P) => _(ne)
        }, [
          j(De, {
            name: "folder-open",
            size: 17
          }),
          W(f(ne.split("/").pop() || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, fp))), 256))
      ], 8, cp)) : A("", !0),
      v("form", {
        class: "media-tools media-search",
        onSubmit: Y[15] || (Y[15] = Ne((ne) => L(() => k()), ["prevent"]))
      }, [
        j(Ze, {
          modelValue: r.value,
          "onUpdate:modelValue": Y[11] || (Y[11] = (ne) => r.value = ne),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        v("label", null, [
          W(f(e.t("پوشه", "Folder")), 1),
          j(Qe, null, {
            default: se(() => [
              ge(v("select", {
                "onUpdate:modelValue": Y[12] || (Y[12] = (ne) => d.value = ne),
                onChange: Y[13] || (Y[13] = (ne) => _(d.value))
              }, [
                v("option", vp, f(e.t("همه", "All")), 1),
                (u(!0), m(q, null, ie(ye.value, (ne) => (u(), m("option", { key: ne }, f(ne), 1))), 128))
              ], 544), [
                [it, d.value]
              ])
            ]),
            _: 1
          })
        ]),
        j(fl, {
          modelValue: h.value,
          "onUpdate:modelValue": Y[14] || (Y[14] = (ne) => h.value = ne)
        }, {
          default: se(() => [
            W(f(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        v("button", { disabled: y.value }, f(e.t("جست‌وجو در رسانه", "Find media")), 9, mp)
      ], 32),
      g.value && !x.value && !he.value ? (u(), m("p", hp, f(g.value), 1)) : A("", !0),
      v("p", yp, f(y.value ? e.t("در حال پردازش…", "Working…") : b.value), 1),
      v("div", pp, [
        (u(!0), m(q, null, ie(n.value, (ne) => (u(), m("button", {
          key: ne.id,
          type: "button",
          class: "asset",
          "aria-pressed": Q.value ? N.value.includes(ne) : void 0,
          onClick: (P) => z(ne)
        }, [
          Q.value ? (u(), m("span", bp, f(N.value.includes(ne) ? e.t("✓ انتخاب شد", "✓ Selected") : e.t("انتخاب", "Select")), 1)) : A("", !0),
          ne.thumbnail ? (u(), m("img", {
            key: 1,
            src: S(ne.id) + "?thumb=1",
            alt: ne.alt,
            loading: "lazy"
          }, null, 8, kp)) : (u(), m("bdi", wp, f(ne.mime), 1)),
          Y[25] || (Y[25] = W()),
          v("bdi", null, f(ne.name), 1),
          v("small", null, f(ne.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + f(D(ne.size + ne.thumbnail)) + " · " + f(ne.references) + " " + f(e.t("ارجاع", "links")), 1)
        ], 8, gp))), 128))
      ]),
      !o.value && !y.value ? (u(), m("p", Cp, f(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : A("", !0),
      o.value > 30 ? (u(), m("div", $p, [
        v("button", {
          type: "button",
          disabled: !c.value,
          onClick: Y[16] || (Y[16] = (ne) => L(() => k(c.value - 30)))
        }, f(e.t("قبلی", "Previous")), 9, Sp),
        v("button", {
          type: "button",
          disabled: c.value + 30 >= o.value,
          onClick: Y[17] || (Y[17] = (ne) => L(() => k(c.value + 30)))
        }, f(e.t("بعدی", "Next")), 9, xp)
      ])) : A("", !0),
      j(Lt, {
        modelValue: x.value,
        "onUpdate:modelValue": Y[24] || (Y[24] = (ne) => x.value = ne),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: se(() => [
          I.value ? (u(), m("form", {
            key: 0,
            onSubmit: Y[23] || (Y[23] = Ne((ne) => at(), ["prevent"]))
          }, [
            v("bdi", null, f(I.value.id), 1),
            I.value.thumbnail ? (u(), m("img", {
              key: 0,
              src: S(I.value.id) + "?thumb=1",
              alt: I.value.alt
            }, null, 8, Vp)) : A("", !0),
            j(Ze, {
              required: "",
              modelValue: I.value.name,
              "onUpdate:modelValue": Y[18] || (Y[18] = (ne) => I.value.name = ne),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            j(Ze, {
              modelValue: I.value.folder,
              "onUpdate:modelValue": Y[19] || (Y[19] = (ne) => I.value.folder = ne),
              dir: "ltr",
              class: "folder-path",
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            j(Ze, {
              modelValue: I.value.alt,
              "onUpdate:modelValue": Y[20] || (Y[20] = (ne) => I.value.alt = ne),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            j(fl, {
              modelValue: I.value.public,
              "onUpdate:modelValue": Y[21] || (Y[21] = (ne) => I.value.public = ne),
              disabled: !!I.value.references
            }, {
              default: se(() => [
                W(f(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            v("a", {
              href: S(I.value.id) + "?download=1"
            }, f(e.t("دریافت فایل", "Download")), 9, Ip),
            g.value ? (u(), m("p", Pp, f(g.value), 1)) : A("", !0),
            v("button", { disabled: y.value }, f(e.t("ذخیرهٔ فایل", "Save file")), 9, Tp),
            v("button", {
              class: "link",
              type: "button",
              disabled: y.value || !!I.value.references,
              onClick: Y[22] || (Y[22] = (ne) => at(!0))
            }, f(e.t("حذف فایل", "Delete file")), 9, Ap)
          ], 32)) : A("", !0)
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
    const l = U(!1), n = t, a = document.body.dataset.media !== "false";
    return (i, s) => a ? (u(), m(q, { key: 0 }, [
      v("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => l.value = !0)
      }, f(e.label), 1),
      (u(), de(Hs, { to: "body" }, [
        j(Lt, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: se(() => [
            l.value ? (u(), de(Mo, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: s[1] || (s[1] = (o) => {
                n("pick", o), l.value = !1;
              })
            }, null, 8, ["t"])) : A("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64)) : A("", !0);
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
    }, i = U([]), s = U([]), o = U([]), c = U([]), r = U({}), d = U("page"), h = U("header"), y = U(!1), g = U(""), b = U(""), x = U(""), I = U(""), w = U({}), E = U({}), R = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function S(V) {
      const T = V ? { ...i.value.find((k) => k.id === V.id) || V } : t ? {
        location: h.value,
        kind: "link",
        target: "",
        auto: !1,
        icon: ""
      } : {
        kind: d.value,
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
        ...T
      }, I.value = (T.tags || []).join("، ");
      for (const k of Object.keys(R)) {
        const $ = T[k] ? new Date(T[k]) : null, X = $ ? new Date($.getTime() - $.getTimezoneOffset() * 6e4).toISOString() : "";
        w.value[k] = X.slice(0, 10), E.value[k] = X.slice(11, 16) || "00:00";
      }
    }
    S();
    async function D(V, T = "GET", k) {
      const $ = await fetch(V, {
        method: T,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: k ? JSON.stringify(k) : void 0
      });
      if (!$.ok)
        throw new Error(
          $.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : $.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return $.status === 204 ? null : $.json();
    }
    async function M(V) {
      if (!y.value) {
        y.value = !0, g.value = "";
        try {
          await V();
        } catch (T) {
          g.value = T.message;
        } finally {
          y.value = !1;
        }
      }
    }
    async function L() {
      const [V, T, k] = await Promise.all([
        D(l),
        D("/api/v1/catalog/taxonomy"),
        t ? D("/api/v1/content") : null
      ]);
      i.value = V, o.value = T.terms, s.value = k || V, await N();
    }
    async function N() {
      const V = await D(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(x.value)
      ), T = c.value.filter(
        (k) => {
          var $;
          return r.value.target === k.id || (($ = r.value.products) == null ? void 0 : $.includes(k.id));
        }
      );
      c.value = [
        ...new Map([...T, ...V].map((k) => [k.id, k])).values()
      ];
    }
    function Q(V) {
      t ? h.value = V : d.value = V, b.value = "", g.value = "", S();
    }
    const J = ee(
      () => i.value.filter(
        (V) => t ? V.location === h.value : V.kind === d.value
      )
    );
    function me(V, T) {
      const k = [V.title || V.name];
      let $ = V.parent;
      for (; $ && k.length < 10; ) {
        const X = T.find((Re) => Re.id === $);
        if (!X) break;
        k.unshift(X.title || X.name), $ = X.parent;
      }
      return k.join(" / ");
    }
    const he = ee(() => {
      const V = t ? J.value : i.value.filter((Ae) => Ae.kind === "category"), T = /* @__PURE__ */ new Map(), k = new Set(V.map((Ae) => Ae.id));
      for (const Ae of V) {
        const Pe = k.has(Ae.parent) ? Ae.parent : "";
        T.has(Pe) || T.set(Pe, []), T.get(Pe).push(Ae);
      }
      const $ = [], X = /* @__PURE__ */ new Set();
      function Re(Ae, Pe, Ke) {
        for (const be of (T.get(Ae) || []).sort((at, pe) => at.position - pe.position || at.title.localeCompare(pe.title, "fa"))) {
          if (X.has(be.id)) continue;
          X.add(be.id);
          const at = Ke || be.id === r.value.id;
          $.push({ ...be, depth: Pe, omit: at, label: me(be, V), branch: T.has(be.id) }), Re(be.id, Pe + 1, at);
        }
      }
      return Re("", 0, !1), $;
    }), ye = ee(() => he.value.filter((V) => !V.omit)), re = ee(() => (t || d.value === "category" ? he.value : J.value.map((T) => ({ ...T, label: me(T, i.value), depth: 0 }))).filter((T) => Nt(T.label).includes(Nt(b.value))));
    function H(V) {
      const T = V === "product" ? c.value : V === "brand" || V === "category" ? o.value.filter(($) => $.kind === V) : s.value.filter(
        ($) => $.kind === (V === "topic" ? "category" : V)
      ), k = T.map(($) => ({ value: $.id, label: me($, T) }));
      if (V === "product")
        for (const $ of t ? [r.value.target] : r.value.products || [])
          $ && !k.some((X) => X.value === $) && k.push({
            value: $,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + $.slice(0, 8)
          });
      return k;
    }
    async function _(V = !1) {
      if (!V && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        g.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const T = { ...r.value };
      delete T.label, !(V && !await Xt(e.t("این مورد حذف شود؟", "Delete this entry?"))) && M(async () => {
        if (!t) {
          T.tags = I.value.split(/[,،]/).map((k) => k.trim()).filter(Boolean);
          for (const k of Object.keys(R))
            T[k] = w.value[k] ? (/* @__PURE__ */ new Date(
              w.value[k] + "T" + (E.value[k] || "00:00")
            )).toISOString() : null;
        }
        await D(
          l + (T.id ? "/" + T.id : ""),
          V ? "DELETE" : T.id ? "PUT" : "POST",
          V ? { revision: T.revision } : T
        ), S(), await L(), g.value = V ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function z(V) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[V.kind] + "/" + encodeURIComponent(V.slug);
    }
    return (V, T) => (u(), m("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: T[25] || (T[25] = Ne((k) => k.target.open && M(L), ["self"]))
    }, [
      v("summary", null, f(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      v("nav", null, [
        (u(!0), m(q, null, ie(t ? a : n, (k, $) => (u(), m("button", {
          "aria-pressed": $ === (t ? h.value : d.value),
          onClick: (X) => Q(String($))
        }, f(k), 9, Ep))), 256))
      ]),
      v("div", Op, [
        v("div", null, [
          ge(v("input", {
            type: "search",
            "onUpdate:modelValue": T[0] || (T[0] = (k) => b.value = k),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, Rp), [
            [qe, b.value]
          ]),
          v("div", Mp, [
            v("button", {
              class: "link",
              onClick: T[1] || (T[1] = (k) => S())
            }, f(e.t("＋ مورد جدید", "New entry")), 1),
            v("button", {
              class: "link",
              onClick: T[2] || (T[2] = (k) => M(L))
            }, f(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !re.value.length && !y.value ? (u(), m("p", Np, f(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : A("", !0),
          v("ul", null, [
            (u(!0), m(q, null, ie(re.value, (k) => (u(), m("li", {
              key: k.id,
              class: nt({ child: k.depth }),
              style: rl({ paddingInlineStart: Math.min(k.depth, 5) * 14 + "px" })
            }, [
              v("button", {
                type: "button",
                class: "link",
                onClick: ($) => S(k),
                "aria-pressed": r.value.id === k.id
              }, [
                v("bdi", {
                  title: k.label
                }, [
                  k.depth ? (u(), m("span", Lp, "↳ ")) : A("", !0),
                  W(f(k.depth && !b.value ? k.title : k.label), 1)
                ], 8, Dp),
                v("small", null, f(k.published ? k.start && Date.parse(k.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : k.end && Date.parse(k.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, jp)
            ], 6))), 128))
          ])
        ]),
        (u(), m("form", {
          onSubmit: T[24] || (T[24] = Ne((k) => _(), ["prevent"])),
          key: r.value.id || d.value + h.value
        }, [
          v("label", null, [
            W(f(e.t("عنوان", "Title")), 1),
            ge(v("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": T[3] || (T[3] = (k) => r.value.title = k),
              dir: "auto"
            }, null, 512), [
              [qe, r.value.title]
            ])
          ]),
          t ? (u(), m(q, { key: 0 }, [
            v("label", null, [
              W(f(e.t("نوع مقصد", "Destination type")), 1),
              j(Qe, null, {
                default: se(() => [
                  ge(v("select", {
                    name: "destination",
                    "onUpdate:modelValue": T[4] || (T[4] = (k) => r.value.kind = k),
                    onChange: T[5] || (T[5] = (k) => {
                      r.value.target = "", r.value.auto = !1;
                    })
                  }, [
                    (u(), m(q, null, ie(n, (k, $) => v("option", { value: $ }, f(k), 9, qp)), 64))
                  ], 544), [
                    [it, r.value.kind]
                  ])
                ]),
                _: 1
              })
            ]),
            r.value.kind === "link" ? (u(), m("label", Fp, [
              W(f(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              ge(v("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": T[6] || (T[6] = (k) => r.value.target = k),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [qe, r.value.target]
              ])
            ])) : A("", !0)
          ], 64)) : (u(), m(q, { key: 1 }, [
            v("label", null, [
              W(f(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              ge(v("input", {
                name: "slug",
                "onUpdate:modelValue": T[7] || (T[7] = (k) => r.value.slug = k),
                dir: "auto"
              }, null, 512), [
                [qe, r.value.slug]
              ])
            ]),
            d.value === "banner" ? (u(), m("label", Bp, [
              W(f(e.t("پیوند بنر", "Banner URL")), 1),
              ge(v("input", {
                dir: "ltr",
                "onUpdate:modelValue": T[8] || (T[8] = (k) => r.value.link = k)
              }, null, 512), [
                [qe, r.value.link]
              ])
            ])) : (u(), m(q, { key: 1 }, [
              v("label", null, [
                W(f(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                ge(v("textarea", {
                  "onUpdate:modelValue": T[9] || (T[9] = (k) => r.value.summary = k),
                  rows: "2"
                }, null, 512), [
                  [qe, r.value.summary]
                ])
              ]),
              v("label", null, [
                W(f(e.t("متن", "Body")), 1),
                ge(v("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": T[10] || (T[10] = (k) => r.value.body = k),
                  rows: "6"
                }, null, 512), [
                  [qe, r.value.body]
                ])
              ])
            ], 64)),
            d.value === "article" ? (u(), m(q, { key: 2 }, [
              v("label", null, [
                W(f(e.t("نویسنده", "Author")), 1),
                ge(v("input", {
                  "onUpdate:modelValue": T[11] || (T[11] = (k) => r.value.author = k)
                }, null, 512), [
                  [qe, r.value.author]
                ])
              ]),
              v("label", null, [
                W(f(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                ge(v("input", {
                  "onUpdate:modelValue": T[12] || (T[12] = (k) => I.value = k)
                }, null, 512), [
                  [qe, I.value]
                ])
              ])
            ], 64)) : A("", !0)
          ], 64)),
          t || d.value === "category" || d.value === "article" ? (u(), de(Kt, {
            key: 2,
            searchable: "",
            modelValue: r.value.parent,
            "onUpdate:modelValue": T[13] || (T[13] = (k) => r.value.parent = k),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...ye.value.map((k) => ({ label: k.label, value: k.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : A("", !0),
          (t ? r.value.kind === "product" : ["collection", "article", "page"].includes(d.value)) ? (u(), m(q, { key: 3 }, [
            v("div", zp, [
              ge(v("input", {
                "onUpdate:modelValue": T[14] || (T[14] = (k) => x.value = k),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: T[15] || (T[15] = Gt(Ne((k) => M(N), ["prevent"]), ["enter"]))
              }, null, 40, Wp), [
                [qe, x.value]
              ]),
              v("button", {
                type: "button",
                class: "link",
                onClick: T[16] || (T[16] = (k) => M(N))
              }, f(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? A("", !0) : (u(), de(Kt, {
              key: 0,
              modelValue: r.value.products,
              "onUpdate:modelValue": T[17] || (T[17] = (k) => r.value.products = k),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: H("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : A("", !0),
          t && !["group", "link"].includes(r.value.kind) ? (u(), m(q, { key: 4 }, [
            j(Kt, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: r.value.target,
              "onUpdate:modelValue": T[18] || (T[18] = (k) => r.value.target = k),
              options: H(r.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(r.value.kind) ? (u(), m("label", Hp, [
              ge(v("input", {
                type: "checkbox",
                "onUpdate:modelValue": T[19] || (T[19] = (k) => r.value.auto = k)
              }, null, 512), [
                [La, r.value.auto]
              ]),
              W(f(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : A("", !0)
          ], 64)) : A("", !0),
          !t && d.value === "collection" ? (u(), m(q, { key: 5 }, [
            (u(), m(q, null, ie(["category", "brand"], (k) => v("label", null, [
              W(f(k === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              j(Qe, null, {
                default: se(() => [
                  ge(v("select", {
                    "onUpdate:modelValue": ($) => r.value[k] = $
                  }, [
                    T[26] || (T[26] = v("option", { value: "" }, "—", -1)),
                    (u(!0), m(q, null, ie(H(k), ($) => (u(), m("option", {
                      value: $.value
                    }, f($.label), 9, Jp))), 256))
                  ], 8, Kp), [
                    [it, r.value[k]]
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
              ge(v("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": T[20] || (T[20] = (k) => r.value.maxPrice = k)
              }, null, 512), [
                [
                  qe,
                  r.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : A("", !0),
          (u(!0), m(q, null, ie(t ? ["image", "icon"] : d.value === "banner" ? ["image", "mobile"] : ["image"], (k) => (u(), m("div", Gp, [
            r.value[k] ? (u(), m("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + r.value[k] + "?thumb=1",
              alt: ""
            }, null, 8, Xp)) : A("", !0),
            j(Wa, {
              t: e.t,
              label: k === "icon" ? e.t("انتخاب آیکون", "Pick icon") : k === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: ($) => r.value[k] = $
            }, null, 8, ["t", "label", "onPick"]),
            r.value[k] ? (u(), m("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: ($) => r.value[k] = ""
            }, f(e.t("برداشتن", "Remove")), 9, Yp)) : A("", !0)
          ]))), 256)),
          v("label", null, [
            W(f(e.t("ترتیب", "Position")), 1),
            ge(v("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": T[21] || (T[21] = (k) => r.value.position = k),
              required: ""
            }, null, 512), [
              [
                qe,
                r.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? A("", !0) : (u(), m("details", Qp, [
            v("summary", null, f(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (u(), m(q, null, ie(R, (k, $) => v("div", Zp, [
              j(Fa, {
                modelValue: w.value[$],
                "onUpdate:modelValue": (X) => w.value[$] = X,
                label: k,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              ge(v("input", {
                type: "time",
                "onUpdate:modelValue": (X) => E.value[$] = X,
                "aria-label": k
              }, null, 8, _p), [
                [qe, E.value[$]]
              ])
            ])), 64))
          ])),
          v("label", eg, [
            ge(v("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": T[22] || (T[22] = (k) => r.value.published = k)
            }, null, 512), [
              [La, r.value.published]
            ]),
            W(f(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          v("button", { disabled: y.value }, f(e.t("ذخیره تغییرها", "Save entry")), 9, tg),
          !t && r.value.id && r.value.published && d.value !== "banner" ? (u(), m("a", {
            key: 7,
            href: z(r.value),
            target: "_blank",
            rel: "noopener"
          }, f(e.t("مشاهده در فروشگاه", "Open storefront")), 9, lg)) : A("", !0),
          r.value.id ? (u(), m("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: y.value,
            onClick: T[23] || (T[23] = (k) => _(!0))
          }, f(e.t("حذف مورد", "Delete entry")), 9, ag)) : A("", !0),
          v("p", ng, f(y.value ? e.t("در حال دریافت…", "Loading…") : g.value), 1)
        ], 32))
      ])
    ], 40, Up));
  }
}), ig = (e) => () => ve(No, { t: e, module: "content" }), sg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ig
}, Symbol.toStringTag, { value: "Module" })), og = xt("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), ug = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: og
}, Symbol.toStringTag, { value: "Module" })), rg = xt("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), dg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: rg
}, Symbol.toStringTag, { value: "Module" })), cg = xt("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), fg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: cg
}, Symbol.toStringTag, { value: "Module" })), vg = xt("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), mg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: vg
}, Symbol.toStringTag, { value: "Module" })), hg = (e) => {
  const t = U(!1);
  return () => ve("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ve("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? ve(Mo, { t: e }) : null
  ]);
}, yg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: hg
}, Symbol.toStringTag, { value: "Module" })), pg = xt("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), gg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: pg
}, Symbol.toStringTag, { value: "Module" })), bg = (e) => () => ve(fi, { t: e, depth: 0, anchor: "locations" }), kg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: bg
}, Symbol.toStringTag, { value: "Module" })), wg = xt("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), Cg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: wg
}, Symbol.toStringTag, { value: "Module" })), $g = (e) => () => ve(No, { t: e, module: "navigation" }), Sg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $g
}, Symbol.toStringTag, { value: "Module" })), xg = xt("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), Vg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: xg
}, Symbol.toStringTag, { value: "Module" })), Ig = xt("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), Pg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ig
}, Symbol.toStringTag, { value: "Module" })), Tg = xt("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), Ag = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Tg
}, Symbol.toStringTag, { value: "Module" })), Ug = { class: "place-actions" }, Eg = {
  __name: "ProductGrid",
  props: ["rows", "t"],
  emits: ["edit", "remove"],
  setup(e) {
    var g, b;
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
    ], o = new Set((b = (g = document.querySelector("#app")) == null ? void 0 : g.dataset.pages) == null ? void 0 : b.split(/\s+/)), c = U({}), r = U({});
    o.has("popular") && s.splice(4, 0, { key: "likes", label: t.t("علاقه‌مندی", "Saved"), width: 105 });
    function d(x, I) {
      location.hash = I + "?item=" + encodeURIComponent(x.id);
    }
    async function h(x) {
      var E, R;
      const I = x.filter((S) => !(S.id in c.value)).map((S) => S.id);
      if (o.has("popular") && I.length) {
        for (const S of I) c.value[S] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams(I.map((S) => ["item", S]))).then((S) => S.ok ? S.json() : null).then((S) => {
          if (S != null && S.counts) for (const D of I) c.value[D] = S.counts[D] ?? 0;
        }).catch(() => {
        });
      }
      const w = new URLSearchParams();
      for (const S of x) !S.photo && !(S.id in r.value) && (r.value[S.id] = null, w.append("preview", S.id));
      if (w.size)
        try {
          const S = await fetch("/api/v1/catalog/variants?" + w);
          if (!S.ok) throw Error();
          for (const D of (await S.json()).rows) r.value[D.item.id] = ((R = (E = D.images) == null ? void 0 : E[0]) == null ? void 0 : R.url) || null;
        } catch {
        }
    }
    const y = ee(() => t.rows.map((x) => {
      var I, w;
      return {
        likes: c.value[x.item.id] ?? "—",
        id: x.item.id,
        title: x.item.title,
        code: x.item.code,
        price: x.price / (i ? 10 : 1),
        stock: x.item.totalInventory,
        barcode: x.item.barcode,
        photo: ((w = (I = x.images) == null ? void 0 : I[0]) == null ? void 0 : w.url) || r.value[x.item.id],
        state: x.item.isActive ? x.item.isSellable ? x.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: x
      };
    }));
    return (x, I) => (u(), de(Il, {
      "action-width": 198,
      onVisible: h,
      rows: y.value,
      columns: s,
      locale: B(n),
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
          onClick: I[0] || (I[0] = (w) => l())
        }, {
          default: se(() => [
            W(f(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": se(({ row: w }) => [
        v("span", {
          class: nt(["state-chip", w.source.item.isActive && w.source.item.isSellable && w.stock > 0 ? "success" : "warning"])
        }, f(w.state), 3)
      ]),
      "cell-price": se(({ value: w }) => [
        W(f(B(a).format(w)), 1)
      ]),
      "cell-stock": se(({ value: w }) => [
        W(f(B(a).format(w)), 1)
      ]),
      actions: se(({ row: w }) => [
        v("div", Ug, [
          B(o).has("ratings") ? (u(), de($t, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: (E) => d(w, "ratings")
          }, null, 8, ["label", "onClick"])) : A("", !0),
          B(o).has("reviews") ? (u(), de($t, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: (E) => d(w, "reviews")
          }, null, 8, ["label", "onClick"])) : A("", !0),
          j($t, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + w.title,
            onClick: (E) => x.$emit("edit", w.source)
          }, null, 8, ["label", "onClick"]),
          j($t, {
            icon: "trash",
            tone: "danger",
            label: e.t("حذف ", "Delete ") + w.title,
            onClick: (E) => x.$emit("remove", w.source)
          }, null, 8, ["label", "onClick"])
        ])
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function Og(e) {
  const t = U(""), l = U(), n = U([]), a = U([]), i = U(), s = U(""), o = U(!1);
  async function c(g) {
    if (!(o.value || !await Xt(e("این قلم حذف شود؟ ", "Delete this item? ") + g.item.title + " · " + g.item.code))) {
      o.value = !0;
      try {
        const b = await fetch("/v1/api/Item/" + encodeURIComponent(g.item.id), { method: "DELETE", headers: { "X-Carvanak": "1", "Content-Type": "application/json" } });
        if (!b.ok) {
          s.value = b.status === 409 ? e("کالا موجودی یا دادهٔ وابسته دارد.", "Item still in use.") : e("حذف انجام نشد. مجوز و وابستگی‌ها را بررسی کنید.", "Could not delete item.");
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
    const g = await fetch("/api/v1/catalog/variants");
    if (!g.ok) throw Error();
    const b = await g.json();
    n.value = b.rows, a.value = b.units;
  }
  function d() {
    var b;
    const g = location.hash.slice(1);
    if (g === "products" && (i.value = void 0), g.startsWith("products-edit-")) {
      i.value = n.value.find((I) => I.item.id === g.slice(14)), l.value = void 0, t.value = "";
      const x = i.value;
      x && !((b = x.images) != null && b.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(x.item.id)).then((I) => I.json()).then((I) => {
        var w, E, R;
        i.value === x && (t.value = ((R = (E = (w = I.rows[0]) == null ? void 0 : w.images) == null ? void 0 : E[0]) == null ? void 0 : R.url) || "");
      }).catch(() => {
      });
    }
  }
  window.addEventListener("hashchange", d), window.addEventListener("product-created", async () => {
    try {
      await r(), s.value = e("کالا ثبت شد.", "Product created.");
    } catch {
      s.value = e("فهرست را تازه کنید.", "Refresh the list.");
    }
  }), r().then(d).catch(() => s.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function h(g) {
    g.preventDefault();
    const b = i.value;
    if (!b || o.value) return;
    const x = new FormData(g.target), I = (E) => x.get(E) === "" ? null : Number(x.get(E)), w = {
      Media: l.value,
      Revision: b.revision,
      Code: x.get("code"),
      Barcode: x.get("barcode") || null,
      IsActive: x.has("active"),
      IsSellable: x.has("sellable"),
      Price: I("price"),
      Stock: I("stock"),
      TaxRate: I("tax"),
      DutyRate: I("duty"),
      PrimaryUnitId: x.get("primary") || null,
      SecondaryUnitId: x.get("secondary") || null,
      UnitsRatio: I("ratio"),
      ConsumerFee: I("consumerFee"),
      Weight: I("weight"),
      Volume: I("volume")
    };
    o.value = !0;
    try {
      const E = await fetch("/api/v1/catalog/variants/" + b.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(w) });
      if (E.status === 409) {
        s.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!E.ok) throw Error();
      await r(), location.hash = "products", i.value = void 0, s.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      s.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      o.value = !1;
    }
  }
  function y(g) {
    var E, R;
    const b = g.item, x = (S, D, M, L = "number", N = {}) => ve("label", [S, ve("input", { type: L, name: D, value: M, dir: "ltr", min: 0, step: "any", ...N })]), I = (S, D, M) => ve("label", [S, ve(Qe, {}, () => ve("select", { name: D, value: (M == null ? void 0 : M.id) || "" }, [ve("option", { value: "" }, "—"), ...a.value.map((L) => ve("option", { value: L.id }, L.title))]))]), w = (S, D, M) => ve("label", { class: "check" }, [ve("input", { type: "checkbox", name: S, checked: M }), D]);
    return ve("form", { key: b.id, onSubmit: h }, [
      ve("h2", b.title),
      t.value && !((E = l.value) != null && E.length) ? ve("img", { src: t.value, alt: b.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : ve("div", { class: "gallery" }, (l.value ?? ((R = g.images) == null ? void 0 : R.map((S) => S.url)) ?? []).map((S, D, M) => ve("div", { key: S }, [
        ve("img", { src: S, alt: b.title, width: 72, height: 72 }),
        ve("button", { type: "button", class: "link", disabled: D === 0, onClick: () => l.value = [S, ...M.filter((L) => L !== S)] }, e("تصویر اصلی", "Cover")),
        ve("button", { type: "button", class: "link", onClick: () => l.value = M.filter((L) => L !== S) }, e("برداشتن", "Remove"))
      ]))),
      ve(Wa, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (S) => {
        var M;
        const D = l.value ?? ((M = g.images) == null ? void 0 : M.map((L) => L.url)) ?? [];
        l.value = Array.from(/* @__PURE__ */ new Set([...D, "/media/library/" + S]));
      } }),
      ve("div", { class: "pair" }, [x(e("کد کالا", "SKU"), "code", b.code, "text", { required: !0 }), x(e("بارکد", "Barcode"), "barcode", b.barcode, "text")]),
      ve("div", { class: "pair" }, [x(e("قیمت به ریال", "Price in IRR"), "price", g.price, "number", { required: !0, min: 1, step: 1 }), x(e("موجودی", "Stock"), "stock", b.totalInventory, "number", { required: !0, step: 1 })]),
      ve("div", { class: "pair" }, [I(e("واحد اصلی", "Primary unit"), "primary", b.primaryUnit), I(e("واحد دوم", "Secondary unit"), "secondary", b.secondaryUnit)]),
      ve("div", { class: "pair" }, [x(e("وزن", "Weight"), "weight", b.weight), x(e("حجم", "Volume"), "volume", b.volume)]),
      x(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", b.consumerFee),
      x(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", b.unitsRatio),
      ve("div", { class: "pair" }, [x(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", b.taxRate), x(e("نرخ عوارض", "Duty rate"), "duty", b.dutyRate)]),
      ve("div", { class: "pair" }, [w("active", e("فعال", "Active"), b.isActive), w("sellable", e("قابل فروش", "Sellable"), b.isSellable)]),
      ve("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      ve("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => ve("section", { id: "products" }, [
    s.value ? ve("p", { role: "status" }, s.value) : null,
    i.value ? y(i.value) : ve(Eg, { rows: n.value, t: e, onRemove: c, onEdit: (g) => {
      s.value = "", location.hash = "products-edit-" + g.item.id;
    } })
  ]);
}
const Rg = "after", Mg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Og,
  placement: Rg
}, Symbol.toStringTag, { value: "Module" })), Ng = (e) => () => ve(fi, { t: e, depth: 1, anchor: "provinces" }), jg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
    const t = e.kind === "reviews", l = "/checkout/api/" + (t ? "moderation" : "ratings/pending"), n = t ? e.t("بررسی دیدگاه‌ها", "Reviews") : e.t("بررسی امتیازها", "Ratings"), a = U([]), i = U(!1), s = U(""), o = U(""), c = U(), r = U(""), d = U(!1), h = U(), y = [
      { key: "title", label: e.t("محصول", "Product"), width: 210 },
      { key: "code", label: e.t("کد", "Code"), width: 110 },
      ...t ? [{ key: "author", label: e.t("مشتری", "Customer"), width: 150 }, { key: "text", label: e.t("دیدگاه", "Review"), width: 260 }, { key: "reply", label: e.t("پاسخ", "Reply"), width: 190 }] : [{ key: "score", label: e.t("امتیاز", "Rating"), width: 140 }]
    ];
    let g = 0;
    async function b() {
      var S, D;
      const [I, w] = location.hash.slice(1).split("?"), E = ++g;
      if (I !== e.kind) return;
      const R = o.value = new URLSearchParams(w).get("item") || "";
      i.value = !0, s.value = "", a.value = [], c.value = null;
      try {
        const M = await He(l + "?authors=1&item=" + encodeURIComponent(R)), L = t ? M.reviews : M, N = new Set(L.map((me) => t ? me.item : me.kind === "product" ? me.key : null).filter(Boolean));
        R && N.add(R);
        const Q = new URLSearchParams();
        for (const me of N) Q.append("preview", me);
        const J = /* @__PURE__ */ new Map();
        if (Q.size) {
          const me = await He("/api/v1/catalog/variants?" + Q).catch(() => null);
          for (const he of (me == null ? void 0 : me.rows) || []) J.set(he.item.id, { title: he.item.title, code: he.item.code, photo: (D = (S = he.images) == null ? void 0 : S[0]) == null ? void 0 : D.url });
        }
        if (E !== g) return;
        c.value = J.get(R), a.value = L.map((me, he) => {
          var ye, re, H, _;
          return { ...me, ...J.get(me.item || me.key) || { title: ((re = (ye = M.items) == null ? void 0 : ye[he]) == null ? void 0 : re.name) || (me.kind === "seller" ? e.t("فروشگاه", "Store") : e.t("کالای خارج از دسترس", "Unavailable product")), code: ((_ = (H = M.items) == null ? void 0 : H[he]) == null ? void 0 : _.code) || "–" }, author: me.author || e.t("مشتری", "Customer"), score: "★".repeat(me.stars || 0) };
        }), R || window.dispatchEvent(new CustomEvent(e.kind + "-count", { detail: L.length }));
      } catch {
        E === g && (s.value = e.t("صف بررسی در دسترس نیست.", "Queue unavailable."));
      } finally {
        E === g && (i.value = !1);
      }
    }
    async function x(I, w) {
      if (!(i.value || w === !1 && !await Xt(e.t("این مورد رد شود؟", "Reject this entry?")))) {
        i.value = !0, s.value = "";
        try {
          await He(l + "/" + I.id, "put", w === void 0 ? { reply: r.value.trim() } : { approve: w }), d.value = !1, await b();
        } catch {
          s.value = e.t("تغییر ثبت نشد. دوباره تلاش کنید.", "Could not save.");
        } finally {
          i.value = !1;
        }
      }
    }
    return St(() => {
      window.addEventListener("hashchange", b), b();
    }), qt(() => {
      g++, window.removeEventListener("hashchange", b);
    }), (I, w) => {
      var E, R, S;
      return u(), m("section", { id: e.kind }, [
        v("h2", null, f(B(n)), 1),
        o.value ? (u(), m("div", Lg, [
          (E = c.value) != null && E.photo ? (u(), m("img", {
            key: 0,
            src: c.value.photo,
            alt: "",
            width: "50",
            height: "50"
          }, null, 8, qg)) : A("", !0),
          v("strong", null, f((R = c.value) == null ? void 0 : R.title) + " · " + f((S = c.value) == null ? void 0 : S.code), 1),
          v("a", {
            href: "#" + e.kind
          }, f(e.t("همه", "All")), 9, Fg),
          v("a", Bg, f(e.t("بازگشت به کالاها", "Products")), 1)
        ])) : A("", !0),
        s.value && !d.value ? (u(), m("p", zg, f(s.value), 1)) : i.value ? (u(), m("p", Wg, f(e.t("در حال دریافت…", "Loading…")), 1)) : a.value.length ? (u(), de(Il, {
          key: 3,
          columns: y,
          rows: a.value,
          title: B(n),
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
              t ? (u(), de($t, {
                key: 0,
                icon: "reply",
                label: e.t("پاسخ", "Reply"),
                onClick: (M) => {
                  h.value = D, r.value = D.reply || "", d.value = !0;
                }
              }, null, 8, ["label", "onClick"])) : A("", !0),
              j($t, {
                icon: "check",
                tone: "success",
                label: e.t("انتشار", "Publish"),
                onClick: (M) => x(D, !0)
              }, null, 8, ["label", "onClick"]),
              j($t, {
                icon: "x",
                tone: "danger",
                label: e.t("رد", "Reject"),
                onClick: (M) => x(D, !1)
              }, null, 8, ["label", "onClick"])
            ])
          ]),
          _: 1
        }, 8, ["rows", "title", "locale"])) : (u(), m("p", Kg, f(e.t("موردی در انتظار بررسی نیست.", "Queue empty.")), 1)),
        t ? (u(), de(Lt, {
          key: 5,
          modelValue: d.value,
          "onUpdate:modelValue": w[2] || (w[2] = (D) => d.value = D),
          title: e.t("پاسخ به دیدگاه", "Reply to review")
        }, {
          default: se(() => {
            var D;
            return [
              v("form", {
                class: "reply-editor",
                onSubmit: w[1] || (w[1] = Ne((M) => x(h.value), ["prevent"]))
              }, [
                v("blockquote", null, f((D = h.value) == null ? void 0 : D.text), 1),
                v("label", null, [
                  W(f(e.t("پاسخ تا زمان انتشار فقط برای نویسنده دیده می‌شود.", "Only the author sees this until publication.")), 1),
                  ge(v("textarea", {
                    required: "",
                    maxlength: "1000",
                    "onUpdate:modelValue": w[0] || (w[0] = (M) => r.value = M)
                  }, null, 512), [
                    [qe, r.value]
                  ])
                ]),
                s.value ? (u(), m("p", Jg, f(s.value), 1)) : A("", !0),
                v("button", {
                  class: "add-action",
                  disabled: i.value || !r.value.trim()
                }, f(e.t("ثبت پاسخ", "Save reply")), 9, Gg)
              ], 32)
            ];
          }),
          _: 1
        }, 8, ["modelValue", "title"])) : A("", !0)
      ], 8, Dg);
    };
  }
}, Xg = {
  __name: "Ratings",
  props: ["t"],
  setup(e) {
    return (t, l) => (u(), de(jo, {
      t: e.t,
      kind: "ratings"
    }, null, 8, ["t"]));
  }
}, Yg = (e) => () => ve(Xg, { t: e }), Qg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Yg
}, Symbol.toStringTag, { value: "Module" })), Zg = xt("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), _g = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Zg
}, Symbol.toStringTag, { value: "Module" })), eb = {
  __name: "Reviews",
  props: ["t"],
  setup(e) {
    return (t, l) => (u(), de(jo, {
      t: e.t,
      kind: "reviews"
    }, null, 8, ["t"]));
  }
}, tb = (e) => () => ve(eb, { t: e }), lb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: tb
}, Symbol.toStringTag, { value: "Module" })), ab = xt("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), nb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
    ], n = U("category"), a = U([]), i = U([]), s = U(), o = U(""), c = U(!1), r = U(""), d = U(""), h = U(!1), y = U([]), g = U(), b = U(), x = U(""), I = U(""), w = ee(() => {
      const z = [];
      function V(T, k) {
        for (const $ of T) {
          const X = k + $.name;
          z.push({ id: $.id, name: X }), V($.children || [], X + " / ");
        }
      }
      return V(i.value, ""), z;
    }), E = ee(() => a.value.filter((z) => z.kind === "brand")), R = ee(() => a.value.filter((z) => z.kind === "attribute")), S = ee(() => {
      const z = new Map(w.value.map((V) => [V.id, V.name]));
      return a.value.filter((V) => V.kind === n.value).map((V) => {
        var T;
        return {
          id: V.id,
          name: V.name,
          slug: V.slug,
          position: V.position,
          parent: z.get(V.parent || "") || e.t("ریشه", "Root"),
          type: ((T = l.find(([k]) => k === V.type)) == null ? void 0 : T[1]) || "—"
        };
      });
    }), D = ee(() => [
      { key: "name", label: e.t("نام", "Name") },
      ...n.value === "category" ? [{ key: "parent", label: e.t("مسیر والد", "Parent path") }] : [],
      ...n.value === "attribute" ? [{ key: "type", label: e.t("نوع مقدار", "Value type") }] : [{ key: "slug", label: e.t("نامک", "Slug") }],
      { key: "position", label: e.t("ترتیب", "Position"), type: "number" }
    ]);
    function M(z) {
      var k;
      const V = new Map(a.value.map(($) => [$.id, $.parent])), T = /* @__PURE__ */ new Set();
      for (; z && !T.has(z); ) {
        if (z === ((k = s.value) == null ? void 0 : k.id)) return !0;
        T.add(z), z = V.get(z) || "";
      }
      return !1;
    }
    async function L(z, V = "GET", T) {
      const k = await fetch("/api/v1/catalog/" + z, {
        method: V,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(T),
        cache: "no-store"
      });
      if (!k.ok) throw k.status;
      if (k.status !== 204) return k.json();
    }
    async function N(z) {
      if (!c.value) {
        c.value = !0, r.value = "", d.value = "";
        try {
          await z();
        } catch (V) {
          d.value = V === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : V === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : V === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          c.value = !1;
        }
      }
    }
    async function Q() {
      const z = await L("taxonomy");
      a.value = z.terms, i.value = z.tree, h.value = !0;
    }
    function J(z = "") {
      var T;
      const V = a.value.find((k) => k.id === z);
      s.value = V ? { ...V, parent: V.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: n.value,
        ...n.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((T = V == null ? void 0 : V.options) == null ? void 0 : T.join(`
`)) || "";
    }
    function me(z) {
      N(async () => {
        n.value = z, s.value = void 0, g.value = void 0, b.value = void 0, await Q(), z === "group" && await re("");
      });
    }
    function he() {
      N(async () => {
        const z = { ...s.value };
        z.kind === "attribute" && (z.options = z.type === "choice" ? o.value.split(/\r?\n/).map((V) => V.trim()).filter(Boolean) : []), await L(z.id ? "terms/" + z.id : "terms", z.id ? "PUT" : "POST", z), s.value = void 0, await Q(), r.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function ye(z) {
      const V = a.value.find((T) => T.id === z);
      await Xt(e.t("حذف شود؟ ", "Delete? ") + V.name) && N(async () => {
        await L("terms/" + V.id, "DELETE", { revision: V.revision }), s.value = void 0, await Q(), r.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function re(z) {
      const V = await L(
        "groups?" + (z ? "after=" + z + "&" : "") + "q=" + encodeURIComponent(x.value)
      );
      y.value = V, I.value = z, g.value = void 0, b.value = void 0;
    }
    function H(z) {
      N(async () => {
        const V = await L("groups/" + z.id);
        g.value = z, b.value = V;
      });
    }
    function _() {
      N(async () => {
        const z = b.value, V = Object.fromEntries(
          Object.entries(z.values).filter(([, T]) => T == null ? void 0 : T.trim())
        );
        await L("groups/" + g.value.id, "PUT", {
          ...z,
          values: V,
          primary: z.categories.length === 1 ? z.categories[0] : z.categories.length ? z.primary : ""
        }), z.revision++, r.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (z, V) => {
      var T, k;
      return u(), m("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: V[21] || (V[21] = ($) => {
          $.target.open && !h.value && me("category");
        })
      }, [
        v("summary", null, f(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        s.value ? (u(), m("div", rb, [
          v("strong", null, f(s.value.id ? e.t("ویرایش", "Edit") : e.t("افزودن", "Add")) + " · " + f((T = t.find(($) => $[0] === n.value)) == null ? void 0 : T[1]), 1),
          v("button", {
            class: "return-list",
            "aria-label": e.t("بازگشت به فهرست", "Back to list"),
            onClick: V[2] || (V[2] = ($) => s.value = void 0)
          }, [
            j(De, { name: "chevron-left" })
          ], 8, db)
        ])) : (u(), m("div", ib, [
          j(Qe, null, {
            default: se(() => [
              v("select", {
                class: "resource-list",
                value: n.value,
                disabled: c.value,
                "aria-label": e.t("نوع فهرست", "List type"),
                onChange: V[0] || (V[0] = ($) => me($.target.value))
              }, [
                (u(), m(q, null, ie(t, ([$, X]) => v("option", {
                  key: $,
                  value: $
                }, f(X), 9, ob)), 64))
              ], 40, sb)
            ]),
            _: 1
          }),
          n.value !== "group" ? (u(), m("button", {
            key: 0,
            type: "button",
            class: "add-action",
            disabled: c.value,
            onClick: V[1] || (V[1] = ($) => J())
          }, [
            j(De, { name: "plus" }),
            W(f(e.t("افزودن", "Add")), 1)
          ], 8, ub)) : A("", !0)
        ])),
        d.value ? (u(), m("p", cb, f(d.value), 1)) : A("", !0),
        r.value ? (u(), m("p", fb, f(r.value), 1)) : A("", !0),
        h.value ? (u(), m("div", {
          key: 4,
          class: "tax-grid",
          inert: c.value
        }, [
          n.value !== "group" ? (u(), m(q, { key: 0 }, [
            s.value ? (u(), m("form", {
              key: s.value.id,
              class: "term-editor",
              onSubmit: Ne(he, ["prevent"])
            }, [
              j(Ze, {
                modelValue: s.value.name,
                "onUpdate:modelValue": V[4] || (V[4] = ($) => s.value.name = $),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              j(Ze, {
                modelValue: s.value.slug,
                "onUpdate:modelValue": V[5] || (V[5] = ($) => s.value.slug = $),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              j(Ze, {
                modelValue: s.value.position,
                "onUpdate:modelValue": V[6] || (V[6] = ($) => s.value.position = $),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              n.value === "category" ? (u(), m("label", mb, [
                W(f(e.t("والد", "Parent")), 1),
                j(Qe, null, {
                  default: se(() => [
                    ge(v("select", {
                      "onUpdate:modelValue": V[7] || (V[7] = ($) => s.value.parent = $)
                    }, [
                      v("option", hb, f(e.t("ریشه", "Root")), 1),
                      (u(!0), m(q, null, ie(w.value, ($) => (u(), m("option", {
                        key: $.id,
                        disabled: M($.id),
                        value: $.id
                      }, f($.name), 9, yb))), 128))
                    ], 512), [
                      [it, s.value.parent]
                    ])
                  ]),
                  _: 1
                })
              ])) : A("", !0),
              n.value !== "attribute" ? (u(), m("div", pb, [
                j(Ze, {
                  modelValue: s.value.image,
                  "onUpdate:modelValue": V[8] || (V[8] = ($) => s.value.image = $),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                j(Ze, {
                  modelValue: s.value.icon,
                  "onUpdate:modelValue": V[9] || (V[9] = ($) => s.value.icon = $),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                j(Wa, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: V[10] || (V[10] = ($) => {
                    s.value && (s.value.image = $);
                  })
                }, null, 8, ["t", "label"]),
                j(Wa, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: V[11] || (V[11] = ($) => {
                    s.value && (s.value.icon = $);
                  })
                }, null, 8, ["t", "label"]),
                s.value.image ? (u(), m("small", gb, "media/taxonomy/" + f(s.value.image) + ".webp", 1)) : A("", !0),
                s.value.icon ? (u(), m("small", bb, "media/icons/" + f(s.value.icon) + ".webp", 1)) : A("", !0)
              ])) : (u(), m(q, { key: 2 }, [
                v("label", null, [
                  W(f(e.t("نوع مقدار", "Value type")), 1),
                  j(Qe, null, {
                    default: se(() => [
                      ge(v("select", {
                        "onUpdate:modelValue": V[12] || (V[12] = ($) => s.value.type = $)
                      }, [
                        (u(), m(q, null, ie(l, ([$, X]) => v("option", {
                          key: $,
                          value: $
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
                  ge(v("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": V[13] || (V[13] = ($) => o.value = $)
                  }, null, 512), [
                    [qe, o.value]
                  ])
                ])) : A("", !0)
              ], 64)),
              v("div", Cb, [
                v("button", $b, [
                  j(De, { name: "check" }),
                  W(f(e.t("ذخیره", "Save")), 1)
                ])
              ])
            ], 32)) : (u(), de(Il, {
              key: n.value,
              columns: D.value,
              rows: S.value,
              title: (k = t.find(($) => $[0] === n.value)) == null ? void 0 : k[1],
              "row-key": "id",
              views: ["table", "cards"],
              features: { actions: !0, filters: !0 },
              locale: e.t("fa", "en"),
              onOpen: V[3] || (V[3] = ($) => J($.id))
            }, {
              actions: se(({ row: $ }) => [
                j($t, {
                  icon: "pencil",
                  label: e.t("ویرایش", "Edit"),
                  onClick: (X) => J($.id)
                }, null, 8, ["label", "onClick"]),
                j($t, {
                  icon: "trash",
                  tone: "danger",
                  label: e.t("حذف", "Delete"),
                  onClick: (X) => ye($.id)
                }, null, 8, ["label", "onClick"])
              ]),
              _: 1
            }, 8, ["columns", "rows", "title", "locale"]))
          ], 64)) : (u(), m(q, { key: 1 }, [
            v("div", null, [
              v("form", {
                class: "tax-search",
                onSubmit: V[15] || (V[15] = Ne(($) => N(() => re("")), ["prevent"]))
              }, [
                j(Ze, {
                  modelValue: x.value,
                  "onUpdate:modelValue": V[14] || (V[14] = ($) => x.value = $),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                v("button", null, f(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              v("ul", null, [
                (u(!0), m(q, null, ie(y.value, ($) => {
                  var X;
                  return u(), m("li", {
                    key: $.id
                  }, [
                    v("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": $.id === ((X = g.value) == null ? void 0 : X.id),
                      onClick: (Re) => H($)
                    }, f($.name) + " · " + f($.id), 9, Sb)
                  ]);
                }), 128))
              ]),
              y.value.length ? A("", !0) : (u(), m("p", xb, f(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              I.value ? (u(), m("button", {
                key: 1,
                class: "link",
                onClick: V[16] || (V[16] = ($) => N(() => re("")))
              }, f(e.t("از ابتدا", "First page")), 1)) : A("", !0),
              y.value.length === 50 ? (u(), m("button", {
                key: 2,
                onClick: V[17] || (V[17] = ($) => N(() => re(y.value.at(-1).id)))
              }, f(e.t("ادامه", "More")), 1)) : A("", !0)
            ]),
            b.value && g.value ? (u(), m("form", {
              key: 0,
              onSubmit: Ne(_, ["prevent"])
            }, [
              v("h2", null, f(g.value.name), 1),
              v("label", null, [
                W(f(e.t("برند", "Brand")), 1),
                j(Qe, null, {
                  default: se(() => [
                    ge(v("select", {
                      "onUpdate:modelValue": V[18] || (V[18] = ($) => b.value.brand = $)
                    }, [
                      V[22] || (V[22] = v("option", { value: "" }, "—", -1)),
                      (u(!0), m(q, null, ie(E.value, ($) => (u(), m("option", {
                        key: $.id,
                        value: $.id
                      }, f($.name), 9, Vb))), 128))
                    ], 512), [
                      [it, b.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              w.value.length ? (u(), m("fieldset", Ib, [
                v("legend", null, f(e.t("دسته‌ها", "Categories")), 1),
                (u(!0), m(q, null, ie(w.value, ($) => (u(), de(fl, {
                  key: $.id,
                  value: $.id,
                  modelValue: b.value.categories,
                  "onUpdate:modelValue": V[19] || (V[19] = (X) => b.value.categories = X)
                }, {
                  default: se(() => [
                    W(f($.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : A("", !0),
              b.value.categories.length > 1 ? (u(), m("label", Pb, [
                W(f(e.t("دستهٔ اصلی", "Primary category")), 1),
                j(Qe, null, {
                  default: se(() => [
                    ge(v("select", {
                      required: "",
                      "onUpdate:modelValue": V[20] || (V[20] = ($) => b.value.primary = $)
                    }, [
                      (u(!0), m(q, null, ie(w.value.filter(
                        ($) => b.value.categories.includes($.id)
                      ), ($) => (u(), m("option", {
                        key: $.id,
                        value: $.id
                      }, f($.name), 9, Tb))), 128))
                    ], 512), [
                      [it, b.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : A("", !0),
              (u(!0), m(q, null, ie(R.value, ($) => (u(), m("label", {
                key: $.id
              }, [
                W(f($.name) + " ", 1),
                $.type === "choice" || $.type === "boolean" ? (u(), de(Qe, { key: 0 }, {
                  default: se(() => [
                    ge(v("select", {
                      "onUpdate:modelValue": (X) => b.value.values[$.id] = X
                    }, [
                      V[23] || (V[23] = v("option", { value: "" }, "—", -1)),
                      (u(!0), m(q, null, ie($.type === "choice" ? $.options : ["true", "false"], (X) => (u(), m("option", {
                        key: X,
                        value: X
                      }, f($.type === "boolean" ? X === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : X), 9, Ub))), 128))
                    ], 8, Ab), [
                      [it, b.value.values[$.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : ge((u(), m("input", {
                  key: 1,
                  "onUpdate:modelValue": (X) => b.value.values[$.id] = X,
                  inputmode: $.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, Eb)), [
                  [qe, b.value.values[$.id]]
                ])
              ]))), 128)),
              v("button", null, f(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
            ], 32)) : A("", !0)
          ], 64))
        ], 8, vb)) : A("", !0)
      ], 32);
    };
  }
}), Rb = (e) => () => ve(Ob, { t: e }), Mb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Rb
}, Symbol.toStringTag, { value: "Module" })), Nb = xt("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), jb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
    }, l = U(), n = U([]), a = U("banner"), i = U(""), s = U(!1);
    async function o() {
      s.value = !0;
      try {
        const [d, h] = await Promise.all([
          fetch(ns),
          fetch("/api/v1/content")
        ]);
        if (!d.ok || !h.ok) throw Error();
        l.value = await d.json(), n.value = await h.json(), i.value = "";
      } catch {
        i.value = e.t("دریافت بخش‌ها ممکن نشد.", "Could not load sections.");
      } finally {
        s.value = !1;
      }
    }
    async function c() {
      s.value = !0;
      try {
        const d = await fetch(ns, {
          method: "PUT",
          headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
          body: JSON.stringify(l.value)
        });
        if (d.status === 409) {
          i.value = e.t(
            "نسخه تغییر کرده است. ابتدا بازخوانی کنید.",
            "Layout changed. Reload first."
          );
          return;
        }
        if (!d.ok || !l.value) throw Error();
        l.value.revision++, i.value = e.t("چیدمان منتشر شد.", "Layout published.");
      } catch {
        i.value = e.t("تنظیمات ذخیره نشد.", "Could not save layout.");
      } finally {
        s.value = !1;
      }
    }
    function r(d, h) {
      const y = l.value.sections;
      y.splice(d + h, 0, y.splice(d, 1)[0]);
    }
    return St(o), (d, h) => (u(), m("details", Db, [
      v("summary", null, f(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      v("p", null, f(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      l.value ? (u(), m("form", {
        key: 0,
        onSubmit: Ne(c, ["prevent"])
      }, [
        v("fieldset", { disabled: s.value }, [
          (u(!0), m(q, null, ie(l.value.sections, (y, g) => (u(), m("div", {
            key: g,
            class: "section-row"
          }, [
            v("strong", null, f(g + 1) + " · " + f(t[y.kind]), 1),
            v("label", null, [
              W(f(e.t("عنوان دلخواه", "Heading")), 1),
              ge(v("input", {
                "onUpdate:modelValue": (b) => y.heading = b,
                maxlength: "90"
              }, null, 8, qb), [
                [qe, y.heading]
              ])
            ]),
            v("label", null, [
              W(f(y.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              ge(v("input", {
                type: "number",
                "onUpdate:modelValue": (b) => y.limit = b,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, Fb), [
                [
                  qe,
                  y.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(y.kind) ? (u(), m("label", Bb, [
              W(f(e.t("منبع", "Source")) + " ", 1),
              j(Qe, null, {
                default: se(() => [
                  ge(v("select", {
                    "onUpdate:modelValue": (b) => y.target = b,
                    required: y.kind === "showcase"
                  }, [
                    v("option", Wb, f(y.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (u(!0), m(q, null, ie(n.value.filter(
                      (b) => b.kind === (y.kind === "showcase" ? "collection" : y.kind)
                    ), (b) => (u(), m("option", {
                      key: b.id,
                      value: b.id
                    }, f(b.title), 9, Hb))), 128)),
                    y.target && !n.value.some((b) => b.id === y.target) ? (u(), m("option", {
                      key: 0,
                      value: y.target,
                      disabled: ""
                    }, f(e.t("حذف شده", "Deleted")), 9, Kb)) : A("", !0)
                  ], 8, zb), [
                    [it, y.target]
                  ])
                ]),
                _: 2
              }, 1024)
            ])) : A("", !0),
            v("nav", null, [
              v("button", {
                class: "link",
                type: "button",
                disabled: !g,
                onClick: (b) => r(g, -1)
              }, f(e.t("بالاتر", "Up")), 9, Jb),
              v("button", {
                class: "link",
                type: "button",
                disabled: g === l.value.sections.length - 1,
                onClick: (b) => r(g, 1)
              }, f(e.t("پایین‌تر", "Down")), 9, Gb),
              y.kind !== "products" ? (u(), m(q, { key: 0 }, [
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (b) => y.hidden = !y.hidden
                }, f(y.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, Xb),
                v("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (b) => l.value.sections.splice(g + 1, 0, { ...y })
                }, f(e.t("تکثیر", "Duplicate")), 9, Yb),
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (b) => l.value.sections.splice(g, 1)
                }, f(e.t("حذف", "Delete")), 9, Qb)
              ], 64)) : A("", !0)
            ])
          ]))), 128)),
          v("label", null, [
            W(f(e.t("بخش جدید", "New section")), 1),
            j(Qe, null, {
              default: se(() => [
                ge(v("select", {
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
      ], 32)) : A("", !0),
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
    const t = U(), l = U(!1), n = U(""), a = U(), i = ee(() => {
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
    async function o(r, d) {
      var h;
      if (!l.value) {
        l.value = !0, n.value = "";
        try {
          if (r !== void 0) {
            const y = await fetch(is + r, {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": d ? "application/zip" : "application/json"
              },
              body: d ?? JSON.stringify({ revision: (h = t.value) == null ? void 0 : h.revision })
            });
            if (y.status === 409)
              n.value = d ? e.t("این نسخه قبلاً نصب شده است.", "Already installed.") : e.t(
                "وضعیت تغییر کرده است. دوباره بررسی کنید.",
                "State changed. Review again."
              );
            else if (y.status === 400 || y.status === 413)
              n.value = e.t(
                "ساختار یا اندازهٔ بسته مجاز نیست.",
                "Invalid archive or size."
              );
            else if (y.ok) n.value = d ? e.t(
              "نصب شد. قالب فعال تغییری نکرد.",
              "Installed. Active theme unchanged."
            ) : e.t("قالب فروشگاه تغییر کرد.", "Storefront theme changed."), d && a.value && (a.value = void 0);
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
    function c() {
      const r = a.value;
      r && o("", r);
    }
    return St(() => o()), (r, d) => (u(), m("div", a1, [
      j(l1, { t: e.t }, null, 8, ["t"]),
      v("form", {
        onSubmit: Ne(c, ["prevent"])
      }, [
        j(ci, {
          modelValue: a.value,
          "onUpdate:modelValue": d[0] || (d[0] = (h) => a.value = h),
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
          d[3] || (d[3] = W()),
          v("bdi", null, f(h.version), 1)
        ]),
        t.value.active === h.id ? (u(), m("small", s1, f(e.t("فعال", "Active")), 1)) : A("", !0),
        v("a", {
          href: "/?theme_preview=" + h.id,
          target: "_blank",
          rel: "noopener"
        }, f(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, o1),
        t.value.previous === h.id ? (u(), m("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: d[1] || (d[1] = (y) => o("/rollback"))
        }, f(e.t("بازگشت به این نسخه", "Restore this version")), 9, u1)) : t.value.active !== h.id ? (u(), m("button", {
          key: 2,
          disabled: l.value,
          onClick: (y) => o("/" + h.id + "/activate")
        }, f(e.t("فعال‌سازی", "Activate")), 9, r1)) : A("", !0)
      ]))), 128)) : l.value ? A("", !0) : (u(), m("button", {
        key: 1,
        onClick: d[2] || (d[2] = (h) => o())
      }, f(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), c1 = (e) => {
  const t = U(!1);
  return () => ve("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ve("summary", e("قالب فروشگاه", "Themes")),
    t.value ? ve(d1, { t: e }) : null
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
  for (const c of e) {
    const r = v1["./pages/" + c + ".ts"];
    if (!r) continue;
    const d = r.placement === "after" ? i : a, h = n[c];
    h && !l.includes("owner") && !l.includes(h[0] + ".write") ? d.push(xt(h[0], c, h[1], h[2], h[3])(t)) : d.push(r.default(t));
  }
  return { before: a, after: i };
}
const h1 = { class: "dash-title" }, y1 = { class: "dash-identity" }, p1 = {
  key: 0,
  class: "dash-store"
}, g1 = {
  key: 0,
  role: "status"
}, b1 = {
  key: 0,
  href: "#orders"
}, k1 = { class: "metrics" }, w1 = ["href"], C1 = { class: "plots" }, $1 = { class: "order-amounts" }, S1 = { class: "amount-heading" }, x1 = { id: "amount-title" }, V1 = {
  class: "amount-caption",
  "aria-live": "polite"
}, I1 = { class: "amount-plot" }, P1 = {
  class: "amount-scale",
  "aria-hidden": "true"
}, T1 = { key: 0 }, A1 = { key: 1 }, U1 = {
  class: "amount-bars",
  role: "group",
  "aria-labelledby": "amount-title"
}, E1 = ["aria-label", "aria-pressed", "tabindex", "onClick", "onKeydown"], O1 = { class: "ring" }, R1 = {
  "aria-hidden": "true",
  viewBox: "0 0 100 100"
}, M1 = ["stroke-dasharray"], N1 = { class: "order-key" }, j1 = { class: "latest" }, D1 = ["onClick", "aria-label"], L1 = { key: 1 }, q1 = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, l = U(), n = U(!1), a = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", s = (S) => a.format(S / (i ? 10 : 1)) + " " + (i ? e.t("تومان", "Toman") : e.t("ریال", "Rial")), o = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), c = ee(() => {
      var S;
      return ((S = l.value) == null ? void 0 : S.items) || [];
    }), r = ee(() => c.value.filter((S) => S.closed).length), d = new Intl.NumberFormat(document.documentElement.lang, { style: "percent", maximumFractionDigits: 1 }), h = ee(() => l.value.totalCount > c.value.length), y = ee(() => [
      [
        "shopping-bag",
        e.t("کل سفارش‌ها", "All orders"),
        a.format(l.value.totalCount)
      ],
      [
        "wallet",
        h.value ? e.t("مبلغ سفارش‌های اخیر", "Recent order total") : e.t("مبلغ سفارش‌ها", "Order total"),
        s(c.value.reduce((S, D) => S + (D.netPrice ?? D.price), 0))
      ],
      [
        "package",
        h.value ? e.t("باز از سفارش‌های اخیر", "Recent open orders") : e.t("سفارش باز", "Open orders"),
        a.format(c.value.length - r.value)
      ],
      [
        "badge-check",
        h.value ? e.t("بسته از سفارش‌های اخیر", "Recent closed orders") : e.t("سفارش بسته", "Closed orders"),
        a.format(r.value)
      ]
    ]), g = U(0), b = (S) => S.netPrice ?? S.price, x = ee(() => Math.max(0, ...c.value.map(b)));
    function I(S, D) {
      return [
        S.number || e.t("سفارش", "Order") + " " + a.format(D + 1),
        o.format(new Date(S.date)),
        s(b(S))
      ].join(" · ");
    }
    function w(S, D) {
      const M = { Home: 0, End: c.value.length - 1 }, L = S.currentTarget.matches(":dir(rtl)");
      M.ArrowRight = D + (L ? -1 : 1), M.ArrowLeft = D + (L ? 1 : -1), Object.hasOwn(M, S.key) && (S.preventDefault(), g.value = Math.max(0, Math.min(c.value.length - 1, M[S.key])), S.currentTarget.parentElement.children[g.value].focus());
    }
    function E(S) {
      var D;
      location.hash = "orders", (D = document.getElementById("orders")) == null || D.dispatchEvent(new CustomEvent("record", {
        detail: { path: "/v1/api/Order/{id}", key: "id", value: S }
      }));
    }
    async function R() {
      n.value = !1;
      try {
        l.value = await He("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        n.value = !0;
      }
    }
    return St(() => {
      e.pages.has("orders") && R();
    }), (S, D) => (u(), m(q, null, [
      v("div", h1, [
        v("div", null, [
          v("div", y1, [
            v("h1", null, f(e.t("پیشخوان", "Overview")), 1),
            B(t) ? (u(), m("span", p1, [
              j(De, {
                name: "store",
                size: 16
              }),
              v("bdi", null, f(B(t)), 1)
            ])) : A("", !0)
          ]),
          e.pages.has("orders") ? (u(), m("small", g1, [
            n.value ? (u(), m(q, { key: 0 }, [
              W(f(e.t("دریافت سفارش‌ها ناموفق بود.", "Could not load orders.")), 1)
            ], 64)) : l.value ? c.value.length && h.value ? (u(), m(q, { key: 2 }, [
              W(f(e.t("مبنای مبلغ و وضعیت", "Amount and status cover")) + " " + f(B(a).format(c.value.length)) + " " + f(e.t("سفارش اخیر از", "latest orders of")) + " " + f(B(a).format(l.value.totalCount)), 1)
            ], 64)) : c.value.length ? (u(), m(q, { key: 3 }, [
              W(f(e.t("گزارش همهٔ سفارش‌ها", "Report covers all orders")), 1)
            ], 64)) : A("", !0) : (u(), m(q, { key: 1 }, [
              W(f(e.t("در حال دریافت سفارش‌ها…", "Loading orders…")), 1)
            ], 64))
          ])) : A("", !0)
        ]),
        e.pages.has("orders") ? (u(), m("a", b1, [
          W(f(e.t("مدیریت سفارش‌ها", "Manage orders")), 1),
          j(De, {
            name: "chevron-left",
            size: 16
          })
        ])) : A("", !0)
      ]),
      n.value ? (u(), m("button", {
        key: 0,
        class: "dash-retry",
        onClick: R
      }, f(e.t("تلاش دوباره", "Retry")), 1)) : l.value ? (u(), m(q, { key: 1 }, [
        v("div", k1, [
          (u(!0), m(q, null, ie(y.value, ([M, L, N]) => (u(), m("article", { key: M }, [
            (u(), m("svg", null, [
              v("use", {
                href: "/assets/navigation.svg#" + M
              }, null, 8, w1)
            ])),
            v("span", null, f(L), 1),
            v("strong", null, [
              v("bdi", null, f(N), 1)
            ])
          ]))), 128))
        ]),
        c.value.length ? (u(), m(q, { key: 0 }, [
          v("div", C1, [
            v("article", $1, [
              v("div", S1, [
                v("h2", x1, f(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
                v("strong", null, f(s(b(c.value[g.value]))), 1)
              ]),
              v("div", V1, [
                v("bdi", null, f(c.value[g.value].number || e.t("سفارش", "Order") + " " + B(a).format(g.value + 1)), 1),
                W(" · " + f(B(o).format(new Date(c.value[g.value].date))) + " · " + f(e.t("از جدید به قدیم", "Newest first")), 1)
              ]),
              v("div", I1, [
                v("div", P1, [
                  v("span", null, f(B(a).format(x.value / (i ? 10 : 1))), 1),
                  x.value ? (u(), m("span", T1, f(B(a).format(x.value / (i ? 20 : 2))), 1)) : A("", !0),
                  x.value ? (u(), m("span", A1, f(B(a).format(0)), 1)) : A("", !0)
                ]),
                v("div", U1, [
                  (u(!0), m(q, null, ie(c.value, (M, L) => (u(), m("button", {
                    key: M.id,
                    type: "button",
                    "aria-label": I(M, L),
                    "aria-pressed": L === g.value,
                    tabindex: L === g.value ? 0 : -1,
                    onClick: (N) => g.value = L,
                    onKeydown: (N) => w(N, L)
                  }, [
                    v("span", {
                      style: rl({ height: (x.value ? b(M) * 100 / x.value : 0) + "%" })
                    }, null, 4),
                    v("small", null, f(B(a).format(L + 1)), 1)
                  ], 40, E1))), 128))
                ])
              ])
            ]),
            v("article", null, [
              v("h2", null, f(e.t("وضعیت سفارش‌ها", "Order breakdown")), 1),
              v("div", O1, [
                (u(), m("svg", R1, [
                  D[0] || (D[0] = v("circle", {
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
                    "stroke-dasharray": r.value * 100 / c.value.length + " 100",
                    stroke: "var(--accent)"
                  }, null, 8, M1)
                ])),
                v("b", null, [
                  W(f(B(a).format(c.value.length)) + " ", 1),
                  v("small", null, f(e.t("سفارش", "orders")), 1)
                ])
              ]),
              v("dl", N1, [
                (u(!0), m(q, null, ie([c.value.length - r.value, r.value], (M, L) => (u(), m("div", { key: L }, [
                  v("dt", null, f(L ? e.t("بسته", "Closed") : e.t("باز", "Open")), 1),
                  v("dd", null, [
                    W(f(B(a).format(M)) + " ", 1),
                    v("bdi", null, "(" + f(B(d).format(M / c.value.length)) + ")", 1)
                  ])
                ]))), 128))
              ])
            ])
          ]),
          v("article", j1, [
            v("h2", null, f(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            v("table", null, [
              v("thead", null, [
                v("tr", null, [
                  (u(!0), m(q, null, ie([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (M) => (u(), m("th", { key: M }, f(M), 1))), 128))
                ])
              ]),
              v("tbody", null, [
                (u(!0), m(q, null, ie(c.value.slice(0, 6), (M, L) => (u(), m("tr", {
                  key: M.id
                }, [
                  v("td", null, [
                    v("button", {
                      type: "button",
                      class: "order-link",
                      onClick: (N) => E(M.id),
                      "aria-label": I(M, L)
                    }, [
                      v("bdi", null, f(M.number || e.t("سفارش", "Order") + " " + B(a).format(L + 1)), 1),
                      j(De, {
                        name: "chevron-left",
                        size: 14
                      })
                    ], 8, D1)
                  ]),
                  v("td", null, f(B(o).format(new Date(M.date))), 1),
                  v("td", null, f(s(M.netPrice ?? M.price)), 1),
                  v("td", null, [
                    v("span", {
                      class: nt({ closed: M.closed })
                    }, f(M.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 3)
                  ])
                ]))), 128))
              ])
            ])
          ])
        ], 64)) : (u(), m("article", L1, f(e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")), 1))
      ], 64)) : A("", !0)
    ], 64));
  }
}, { mode: vi, unit: F1, name: B1 } = document.body.dataset, bl = vi === "setup", Tt = vi === "admin", Ha = U(document.documentElement.lang), Se = (e, t) => Ha.value === "fa" ? e : t, la = U(""), Ka = U(!1), mi = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), kl = U([mi()]), Ja = U(F1 || "IRT");
function Qt(e, t, l = "text", n = {}) {
  return ve("label", [e, ve("input", { name: t, type: l, required: !0, ...n })]);
}
async function ss(e, t) {
  var l;
  Ka.value = !0, la.value = "";
  try {
    const n = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (n.ok) {
      e.includes("products") ? (kl.value = [mi()], (l = document.querySelector(".create-product")) == null || l.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign("/admin");
      return;
    }
    if (Tt && n.status === 401) {
      location.reload();
      return;
    }
    la.value = n.status === 429 ? Se("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : Tt ? Se("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : Se("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    la.value = Se("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    Ka.value = !1;
  }
}
function z1(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (Tt) {
    const l = kl.value.map((n, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (Ja.value === "IRT" ? 10 : 1) }));
    return ss("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  ss(bl ? "/setup" : "/login", Object.fromEntries(t));
}
function Cn(e, t, l, n, a) {
  return ve("label", [e, ve("select", { name: t, value: n, onChange: (i) => a(i.target.value) }, l.map(([i, s]) => ve("option", { value: i }, s)))]);
}
const W1 = () => Ja.value === "IRT" ? Se("تومان", "Toman") : Se("ریال", "Rial"), H1 = document.querySelector("#workspace-search");
var os, us;
const wl = new Set((us = (os = document.getElementById("app")) == null ? void 0 : os.dataset.pages) == null ? void 0 : us.trim().split(/\s+/));
var rs, ds;
const Ga = ((ds = (rs = document.getElementById("app")) == null ? void 0 : rs.dataset.grants) == null ? void 0 : ds.split(" ")) || [], K1 = Ga.includes("owner") || Ga.includes("catalog.write");
function Do(e, t = e) {
  const l = [...t.querySelectorAll("article")], n = new Map(l.map((s) => [s.id, s.querySelector("h2").textContent])), a = l.map((s) => {
    var d;
    const o = [...s.querySelectorAll("a")].map((h) => ({ href: h.getAttribute("href"), text: h.textContent })), c = o.filter((h) => h.href.startsWith("/admin#")), r = o.filter((h) => !c.includes(h));
    return {
      id: s.id,
      name: n.get(s.id),
      guide: s.querySelector("p").textContent,
      requires: ((d = s.dataset.requires) == null ? void 0 : d.trim().split(/\s+/).filter(Boolean).map((h) => n.get(h) || h).join("، ")) || "—",
      pages: c.map((h) => h.text).join(" "),
      docs: r.map((h) => h.text).join(" "),
      controls: c,
      references: r
    };
  }), i = Dl(uv, { rows: a, t: Se });
  i.config.idPrefix = "registry", i.mount(e);
}
vi === "guides" ? Do(document.querySelector(".module-index")) : Dl({ setup() {
  const e = m1(wl, Se);
  return () => [...e.before.map((t) => t()), Tt && (!wl.has("products") || !K1) ? null : ve("form", { id: Tt ? "products-new" : void 0, class: Tt ? "create-product" : "access-form", onSubmit: z1 }, [
    ve("small", bl ? "CARVANAK   /   01" : B1),
    ve("h1", Tt ? Se("افزودن کالا", "New product") : bl ? Se("فروشگاه‌تان را بسازید", "Create your store") : Se("ورود مدیر", "Admin sign in")),
    ...bl ? [
      Cn(Se("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], Ha.value, (t) => {
        Ha.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      Qt(Se("نام فروشگاه", "Store name"), "Name"),
      ve("div", { class: "pair" }, [Cn(Se("نوع فروشگاه", "Store type"), "Kind", [["physical", Se("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), Cn(Se("واحد نمایش", "Display currency"), "Unit", [["IRT", Se("تومان", "Toman")], ["IRR", Se("ریال", "Rial")]], Ja.value, (t) => Ja.value = t)]),
      Qt(Se("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...Tt ? [
      ve("a", { href: "#products" }, Se("بازگشت به کالاها", "Back to products")),
      Qt(Se("نام کالا", "Product name"), "Name"),
      ...kl.value.map((t, l) => ve("fieldset", { key: l }, [
        ve("legend", Se("قلم ", "Item ") + (l + 1)),
        ve("div", { class: "pair" }, [Qt(Se("رنگ", "Color"), "color" + l, "text", { required: !1 }), Qt(Se("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        ve("div", { class: "pair" }, [Qt(Se("قیمت", "Price") + " (" + W1() + ")", "price" + l, "number", { min: 1 }), Qt(Se("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      ve("button", { type: "button", class: "link", disabled: kl.value.length >= 100, onClick: () => kl.value.push(mi()) }, Se("+ افزودن تنوع", "+ Add variant")),
      kl.value.length > 1 ? ve("button", { type: "button", class: "link", onClick: () => kl.value.pop() }, Se("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Qt(Se("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), Qt(bl ? Se("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : Se("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: bl ? "new-password" : "current-password" })],
    la.value ? ve("span", { role: "alert" }, la.value) : null,
    ve("button", { disabled: Ka.value }, Ka.value ? "…" : Tt ? Se("انتشار کالا", "Publish product") : bl ? Se("ساخت فروشگاه", "Create store") : Se("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function Fn() {
  const e = location.hash.slice(1);
  if (!Tt || !wl.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
Tt && (Fn(), window.addEventListener("hashchange", Fn));
var cs, fs;
if (Tt) {
  let e = function() {
    document.body.classList.toggle("nav-small", !w.matches && S), I.setAttribute("aria-controls", w.matches ? x.id : s.id), I.setAttribute("aria-expanded", String(w.matches ? x.open : !S)), I.setAttribute("aria-label", w.matches ? Se("باز کردن منو", "Open menu") : S ? Se("گسترش منو", "Expand menu") : Se("جمع کردن منو", "Collapse menu"));
  }, t = function() {
    x.close(), w.matches ? (o.prepend(I), x.append(s), g.prepend(E)) : (E.remove(), R.after(s), g.prepend(I)), e();
  }, l = function(k, $, X) {
    k.title = X, k.setAttribute("aria-label", X), k.classList.add("head-icon"), k.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + $ + '"/></svg>';
  }, n = function(k) {
    document.body.classList.toggle("dark", k), me.setAttribute("aria-pressed", String(k)), document.querySelectorAll('iframe[src*="?panel=1"]').forEach(($) => {
      const X = new URL($.src);
      X.searchParams.set("mode", k ? "dark" : "light"), $.src = X.href;
    }), me.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (k ? "sun" : "moon") + '"/></svg>';
  }, a = function(k, $) {
    const X = document.createElement("a");
    X.href = $, X.textContent = k, z.append(X);
  }, i = function() {
    const k = location.hash.slice(1), $ = V && /^reference-[a-z]+$/.test(k) ? k.slice(10) : "", X = $ ? "reference" : ["ratings", "reviews"].includes(k.split("?")[0]) ? k.split("?")[0] : k.startsWith("products-edit-") ? "products" : k, Re = [...re.children].find((be) => be.id === X && X);
    for (const be of re.children) be.classList.toggle("current-page", be === Re);
    document.body.classList.toggle("focused", !!Re), z.replaceChildren(), _.replaceChildren();
    const Ae = X === "products-new" ? "products" : X, Pe = [...s.querySelectorAll("a")].find((be) => be.hash === "#" + Ae), Ke = Pe == null ? void 0 : Pe.dataset.module;
    if (Re && (a(Se("پیشخوان", "Overview"), "#overview"), Pe && a(Pe.textContent || "", Pe.hash), V && Ke && (a("Scalar", "#reference-" + Ke), a("OpenAPI", "/admin/docs/" + Ke + "/openapi.json")), X === "registry" && T(), $)) {
      a(Se("ماژول‌ها", "Modules"), "#registry"), a("OpenAPI", "/admin/docs/" + $ + "/openapi.json");
      const be = document.createElement("iframe");
      be.title = "Scalar · " + $, be.src = "/admin/docs/" + $ + "?panel=1&mode=" + (document.body.classList.contains("dark") ? "dark" : "light"), _.append(be);
    }
    window.scrollTo(0, 0), y(Re ? "#" + Ae : "#overview");
  };
  const s = document.querySelector(".workbar"), o = document.querySelector("body>header"), c = document.createElement("a");
  c.href = "#overview", c.textContent = Se("پیشخوان", "Overview"), s.prepend(c);
  const r = o.querySelector('a[href="#registry"]'), d = o.querySelector('a[href="#reference-integration"]');
  r && s.append(r), d && s.append(d), (cs = o.querySelector(".brand svg")) == null || cs.remove();
  const h = s.querySelector('a[href="#popular"]');
  h && wl.has("products") && h.remove(), $d();
  const y = zd(s, H1, Se, "carvanak.nav.v1"), g = document.createElement("div");
  g.className = "staff-card menu-brand", s.prepend(g);
  const b = document.createElement("div");
  b.className = "staff-card account-nav", Dl(qd, { t: Se, owner: Ga.includes("owner") }).mount(b);
  const x = document.createElement("dialog");
  x.className = "nav-drawer", x.id = "management-drawer", s.id || (s.id = "management-links"), x.setAttribute("aria-label", Se("منوی مدیریت", "Management menu"));
  const I = document.createElement("button");
  I.type = "button", I.className = "nav-toggle", I.setAttribute("aria-label", Se("منوی مدیریت", "Management menu")), I.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const w = matchMedia("(max-width:1050px)"), E = document.createElement("button");
  E.type = "button", E.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#x"/></svg>', E.setAttribute("aria-label", Se("بستن منو", "Close menu")), E.onclick = () => x.close(), x.append(E);
  const R = document.createComment("workspace");
  s.before(R), document.body.append(x), o.querySelector(".brand").replaceWith(I);
  let S = !1;
  t(), w.addEventListener("change", t), I.onclick = () => {
    w.matches ? (x.showModal(), E.focus()) : S = !S, e();
  }, x.onclose = () => {
    e(), w.matches && !x.open && I.focus({ preventScroll: !0 });
  }, x.onclick = (k) => {
    k.target === x && x.close();
  };
  for (const k of s.querySelectorAll("a"))
    k.setAttribute("aria-label", ((fs = k.textContent) == null ? void 0 : fs.trim()) || ""), k.addEventListener("click", () => {
      x.close(), location.hash === k.hash && Fn();
    });
  const D = document.createElement("button");
  D.className = "sign-out", D.textContent = Se("خروج", "Sign out");
  const M = document.createElement("span");
  M.className = "logout-error", M.setAttribute("role", "alert"), M.hidden = !0, D.onclick = async () => {
    D.disabled = !0, M.hidden = !0;
    try {
      if ((await fetch("/logout", { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: "{}" })).status === 204) {
        location.replace("/admin");
        return;
      }
    } catch {
    }
    D.disabled = !1, M.textContent = Se("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again."), M.hidden = !1;
  }, l(D, "log-out", D.textContent);
  const L = o.querySelector('a[href="/"]:not(.brand)');
  if (L && l(L, "globe", L.textContent), ["messages", "reviews", "ratings"].some((k) => wl.has(k))) {
    const k = document.createElement("div");
    k.className = "notice-host", o.append(k), Dl(Cd, { pages: wl, t: Se, locale: Ha.value }).mount(k);
  }
  D.append(document.createTextNode(Se("خروج", "Sign out"))), s.append(b, D, M);
  const N = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const k of s.querySelectorAll("a")) {
    const $ = k.hash.slice(1);
    k.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (N[$] || "layers") + '"/></svg>');
  }
  const Q = document.querySelector(".admin-search");
  Q.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), w.matches ? I.after(Q) : o.prepend(Q);
  const J = document.createElement("strong");
  J.className = "admin-wordmark", J.textContent = Se("کاروانک", "Carvanak"), g.append(J);
  const me = document.createElement("button");
  me.type = "button", me.setAttribute("aria-label", Se("تغییر روشنایی", "Toggle theme")), me.onclick = () => {
    n(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, n(localStorage.getItem("admin-theme") === "dark"), o.append(me), Dl(q1, { pages: wl, t: Se }).mount("#overview");
  const he = document.createElement("span");
  he.className = "copy-status", he.setAttribute("role", "status"), document.body.append(he);
  const ye = /* @__PURE__ */ new WeakMap();
  document.addEventListener("click", async (k) => {
    const $ = k.target.closest('a[href$="/openapi.json"]');
    if (!(!$ || !$.href.startsWith(location.origin + "/admin/docs/")) && (k.preventDefault(), !$.dataset.copying)) {
      $.dataset.copying = "true", clearTimeout(ye.get($)), delete $.dataset.copied, he.textContent = "";
      try {
        await navigator.clipboard.writeText($.href);
        const X = Se("نشانی کپی شد", "Address copied");
        he.textContent = X, $.dataset.copied = X, ye.set($, window.setTimeout(() => delete $.dataset.copied, 2200));
      } catch {
        const X = document.createElement("dialog");
        X.className = "copy-fallback";
        const Re = document.createElement("label");
        Re.textContent = Se("کپی خودکار ممکن نشد. نشانی را دستی کپی کنید.", "Automatic copy unavailable. Copy the address manually."), X.setAttribute("aria-label", Se("کپی نشانی OpenAPI", "Copy OpenAPI address"));
        const Ae = document.createElement("input");
        Ae.readOnly = !0, Ae.dir = "ltr", Ae.value = $.href, Ae.onclick = () => Ae.select(), Re.append(Ae);
        const Pe = document.createElement("button");
        Pe.textContent = Se("بستن", "Close"), Pe.onclick = () => X.close(), X.onclose = () => {
          X.remove(), $.focus();
        }, X.append(Re, Pe), document.body.append(X), X.showModal(), Ae.select();
      } finally {
        delete $.dataset.copying;
      }
    }
  });
  const re = document.getElementById("app"), H = document.createElement("section");
  H.className = "module-index", H.id = "registry";
  const _ = document.createElement("section");
  _.id = "reference";
  const z = document.createElement("nav");
  z.className = "page-tools";
  const V = Ga.includes("owner");
  V && re.append(H, _), re.before(z), H.addEventListener("click", (k) => {
    const $ = k.target.closest("a");
    $ && /^[/]admin[/]docs[/][a-z]+$/.test($.pathname) && !k.ctrlKey && !k.metaKey && (k.preventDefault(), location.hash = "reference-" + $.pathname.split("/").pop());
  });
  async function T() {
    if (!H.hasChildNodes()) {
      H.textContent = Se("در حال دریافت…", "Loading…");
      try {
        const k = await fetch("/admin/modules");
        if (!k.ok) throw Error();
        const $ = new DOMParser().parseFromString(await k.text(), "text/html").querySelector(".module-index");
        if (!$) throw Error();
        Do(H, $);
      } catch {
        H.textContent = Se("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
      }
    }
  }
  i(), window.addEventListener("hashchange", i);
}
var vs;
Tt && ((vs = document.getElementById("app")) == null || vs.addEventListener("toggle", (e) => {
  var l, n, a;
  const t = e.target;
  !(t instanceof HTMLDetailsElement) || t.open || ((l = t.parentElement) == null ? void 0 : l.id) !== "app" || location.hash !== "#" + t.id || (history.replaceState(null, "", location.pathname + location.search), window.dispatchEvent(new Event("hashchange")), (n = document.querySelector(".workbar [aria-current]")) == null || n.removeAttribute("aria-current"), (a = document.querySelector('.workbar [href="#overview"]')) == null || a.setAttribute("aria-current", "page"), t.scrollIntoView({ block: "nearest" }));
}, !0));
