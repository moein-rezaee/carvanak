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
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), zn = (e) => e.startsWith("onUpdate:"), yt = Object.assign, Wn = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, Lo = Object.prototype.hasOwnProperty, Xe = (e, t) => Lo.call(e, t), Te = Array.isArray, Ol = (e) => ua(e) === "[object Map]", Bl = (e) => ua(e) === "[object Set]", yi = (e) => ua(e) === "[object Date]", Ne = (e) => typeof e == "function", ot = (e) => typeof e == "string", qt = (e) => typeof e == "symbol", _e = (e) => e !== null && typeof e == "object", hs = (e) => (_e(e) || Ne(e)) && Ne(e.then) && Ne(e.catch), ys = Object.prototype.toString, ua = (e) => ys.call(e), Fo = (e) => ua(e).slice(8, -1), ps = (e) => ua(e) === "[object Object]", Hn = (e) => ot(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Gl = /* @__PURE__ */ Bn(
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
  if (Te(e)) {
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
  else if (Te(e))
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
  if (l = qt(e), n = qt(t), l || n)
    return e === t;
  if (l = Te(e), n = Te(t), l || n)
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
const ks = (e) => !!(e && e.__v_isRef === !0), f = (e) => ot(e) ? e : e == null ? "" : Te(e) || _e(e) && (e.toString === ys || !Ne(e.toString)) ? ks(e) ? f(e.value) : JSON.stringify(e, ws, 2) : String(e), ws = (e, t) => ks(t) ? ws(e, t.value) : Ol(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [n, a], i) => (l[dn(n, i) + " =>"] = a, l),
    {}
  )
} : Bl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => dn(l))
} : qt(t) ? dn(t) : _e(t) && !Te(t) && !ps(t) ? String(t) : t, dn = (e, t = "") => {
  var l;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    qt(e) ? `Symbol(${(l = e.description) != null ? l : t})` : e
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
  const o = (c) => {
    c && c.trigger();
  };
  if (Jn(), t === "clear")
    s.forEach(o);
  else {
    const c = Te(e), r = c && Hn(l);
    if (c && l === "length") {
      const d = Number(n);
      s.forEach((h, y) => {
        (y === "length" || y === aa || !qt(y) && y >= d) && o(h);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), r && o(s.get(aa)), t) {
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
  const t = Ge(e);
  return t === e ? t : (bt(t, "iterate", aa), Rt(e) ? t : t.map(vt));
}
function en(e) {
  return bt(e = Ge(e), "iterate", aa), e;
}
const tu = {
  __proto__: null,
  [Symbol.iterator]() {
    return fn(this, Symbol.iterator, vt);
  },
  concat(...e) {
    return Pl(this).concat(
      ...e.map((t) => Te(t) ? Pl(t) : t)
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
  const s = en(e), o = s !== e && !Rt(e), c = s[t];
  if (c !== lu[t]) {
    const h = c.apply(e, i);
    return o ? vt(h) : h;
  }
  let r = l;
  s !== e && (o ? r = function(h, y) {
    return l.call(this, vt(h), y, e);
  } : l.length > 2 && (r = function(h, y) {
    return l.call(this, h, y, e);
  }));
  const d = c.call(s, r, n);
  return o && a ? a(d) : d;
}
function bi(e, t, l, n) {
  const a = en(e);
  let i = l;
  return a !== e && (Rt(e) ? l.length > 3 && (i = function(s, o, c) {
    return l.call(this, s, o, c, e);
  }) : i = function(s, o, c) {
    return l.call(this, s, vt(o), c, e);
  }), a[t](i, ...n);
}
function vn(e, t, l) {
  const n = Ge(e);
  bt(n, "iterate", aa);
  const a = n[t](...l);
  return (a === -1 || a === !1) && _n(l[0]) ? (l[0] = Ge(l[0]), n[t](...l)) : a;
}
function Wl(e, t, l = []) {
  ll(), Jn();
  const n = Ge(e)[t].apply(e, l);
  return Gn(), al(), n;
}
const au = /* @__PURE__ */ Bn("__proto__,__v_isRef,__isVue"), As = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(qt)
);
function nu(e) {
  qt(e) || (e = String(e));
  const t = Ge(this);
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
    const s = Te(t);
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
      ht(t) ? t : n
    );
    if ((qt(l) ? As.has(l) : au(l)) || (a || bt(t, "get", l), i))
      return o;
    if (ht(o)) {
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
      if (!Rt(n) && !vl(n) && (i = Ge(i), n = Ge(n)), !Te(t) && ht(i) && !ht(n))
        return c || (i.value = n), !0;
    }
    const s = Te(t) && Hn(l) ? Number(l) < t.length : Xe(t, l), o = Reflect.set(
      t,
      l,
      n,
      ht(t) ? t : a
    );
    return t === Ge(a) && (s ? Tt(n, i) && _t(t, "set", l, n) : _t(t, "add", l, n)), o;
  }
  deleteProperty(t, l) {
    const n = Xe(t, l);
    t[l];
    const a = Reflect.deleteProperty(t, l);
    return a && n && _t(t, "delete", l, void 0), a;
  }
  has(t, l) {
    const n = Reflect.has(t, l);
    return (!qt(l) || !As.has(l)) && bt(t, "has", l), n;
  }
  ownKeys(t) {
    return bt(
      t,
      "iterate",
      Te(t) ? "length" : Cl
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
    const a = this.__v_raw, i = Ge(a), s = Ol(i), o = e === "entries" || e === Symbol.iterator && s, c = e === "keys" && s, r = a[e](...n), d = l ? Vn : t ? Ta : vt;
    return !t && bt(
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
function ma(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function du(e, t) {
  const l = {
    get(a) {
      const i = this.__v_raw, s = Ge(i), o = Ge(a);
      e || (Tt(a, o) && bt(s, "get", a), bt(s, "get", o));
      const { has: c } = va(s), r = t ? Vn : e ? Ta : vt;
      if (c.call(s, a))
        return r(i.get(a));
      if (c.call(s, o))
        return r(i.get(o));
      i !== s && i.get(a);
    },
    get size() {
      const a = this.__v_raw;
      return !e && bt(Ge(a), "iterate", Cl), a.size;
    },
    has(a) {
      const i = this.__v_raw, s = Ge(i), o = Ge(a);
      return e || (Tt(a, o) && bt(s, "has", a), bt(s, "has", o)), a === o ? i.has(a) : i.has(a) || i.has(o);
    },
    forEach(a, i) {
      const s = this, o = s.__v_raw, c = Ge(o), r = t ? Vn : e ? Ta : vt;
      return !e && bt(c, "iterate", Cl), o.forEach((d, h) => a.call(i, r(d), r(h), s));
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
        !t && !Rt(a) && !vl(a) && (a = Ge(a));
        const i = Ge(this);
        return va(i).has.call(i, a) || (i.add(a), _t(i, "add", a, a)), this;
      },
      set(a, i) {
        !t && !Rt(i) && !vl(i) && (i = Ge(i));
        const s = Ge(this), { has: o, get: c } = va(s);
        let r = o.call(s, a);
        r || (a = Ge(a), r = o.call(s, a));
        const d = c.call(s, a);
        return s.set(a, i), r ? Tt(i, d) && _t(s, "set", a, i) : _t(s, "add", a, i), this;
      },
      delete(a) {
        const i = Ge(this), { has: s, get: o } = va(i);
        let c = s.call(i, a);
        c || (a = Ge(a), c = s.call(i, a)), o && o.call(i, a);
        const r = i.delete(a);
        return c && _t(i, "delete", a, void 0), r;
      },
      clear() {
        const a = Ge(this), i = a.size !== 0, s = a.clear();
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
    Xe(l, a) && a in n ? l : n,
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
function Rt(e) {
  return !!(e && e.__v_isShallow);
}
function _n(e) {
  return e ? !!e.__v_raw : !1;
}
function Ge(e) {
  const t = e && e.__v_raw;
  return t ? Ge(t) : e;
}
function gu(e) {
  return !Xe(e, "__v_skip") && Object.isExtensible(e) && gs(e, "__v_skip", !0), e;
}
const vt = (e) => _e(e) ? Qn(e) : e, Ta = (e) => _e(e) ? In(e) : e;
function ht(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function T(e) {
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
    this.dep = new _a(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = l ? t : Ge(t), this._value = l ? t : vt(t), this.__v_isShallow = l;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const l = this._rawValue, n = this.__v_isShallow || Rt(t) || vl(t);
    t = n ? t : Ge(t), Tt(t, l) && (this._rawValue = t, this._value = n ? t : vt(t), this.dep.trigger());
  }
}
function B(e) {
  return ht(e) ? e.value : e;
}
const ku = {
  get: (e, t, l) => t === "__v_raw" ? e : B(Reflect.get(e, t, l)),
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
function Vu(e, t, l = Je) {
  const { immediate: n, deep: a, once: i, scheduler: s, augmentJob: o, call: c } = l, r = (k) => a ? k : Rt(k) || a === !1 || a === 0 ? el(k, 1) : el(k);
  let d, h, y, g, p = !1, $ = !1;
  if (ht(e) ? (h = () => e.value, p = Rt(e)) : Rl(e) ? (h = () => r(e), p = !0) : Te(e) ? ($ = !0, p = e.some((k) => Rl(k) || Rt(k)), h = () => e.map((k) => {
    if (ht(k))
      return k.value;
    if (Rl(k))
      return r(k);
    if (Ne(k))
      return c ? c(k, 2) : k();
  })) : Ne(e) ? t ? h = c ? () => c(e, 2) : e : h = () => {
    if (y) {
      ll();
      try {
        y();
      } finally {
        al();
      }
    }
    const k = gl;
    gl = d;
    try {
      return c ? c(e, 3, [g]) : e(g);
    } finally {
      gl = k;
    }
  } : h = Ht, t && a) {
    const k = h, q = a === !0 ? 1 / 0 : a;
    h = () => el(k(), q);
  }
  const x = Zo(), b = () => {
    d.stop(), x && x.active && Wn(x.effects, d);
  };
  if (i && t) {
    const k = t;
    t = (...q) => {
      k(...q), b();
    };
  }
  let A = $ ? new Array(e.length).fill(ha) : ha;
  const U = (k) => {
    if (!(!(d.flags & 1) || !d.dirty && !k))
      if (t) {
        const q = d.run();
        if (a || p || ($ ? q.some((M, D) => Tt(M, A[D])) : Tt(q, A))) {
          y && y();
          const M = gl;
          gl = d;
          try {
            const D = [
              q,
              // pass undefined as the old value when it's changed for the first time
              A === ha ? void 0 : $ && A[0] === ha ? [] : A,
              g
            ];
            A = q, c ? c(t, 3, D) : (
              // @ts-expect-error
              t(...D)
            );
          } finally {
            gl = M;
          }
        }
      } else
        d.run();
  };
  return o && o(U), d = new Cs(h), d.scheduler = s ? () => s(U, !1) : U, g = (k) => xu(k, !1, d), y = d.onStop = () => {
    const k = Aa.get(d);
    if (k) {
      if (c)
        c(k, 4);
      else
        for (const q of k) q();
      Aa.delete(d);
    }
  }, t ? n ? U(!0) : A = d.run() : s ? s(U.bind(null, !0), !0) : d.run(), b.pause = d.pause.bind(d), b.resume = d.resume.bind(d), b.stop = b, b;
}
function el(e, t = 1 / 0, l) {
  if (t <= 0 || !_e(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, ht(e))
    el(e.value, t, l);
  else if (Te(e))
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
  if (Te(e)) {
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
      ll(), ra(i, null, 10, [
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
    !(e.flags & 2) && t >= na(l) ? St.push(e) : St.splice(Pu(t), 0, e), e.flags |= 1, qs();
  }
}
function qs() {
  Ua || (Ua = Ds.then(Fs));
}
function Tu(e) {
  Te(e) ? Ml.push(...e) : ol && e.id === -1 ? ol.splice(Tl + 1, 0, e) : e.flags & 1 || (Ml.push(e), e.flags |= 1), qs();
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
function Ls(e) {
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
    zt = -1, St.length = 0, Ls(), Ua = null, (St.length || Ml.length) && Fs();
  }
}
let mt = null, Bs = null;
function Ea(e) {
  const t = mt;
  return mt = e, Bs = e && e.type.__scopeId || null, t;
}
function ue(e, t = mt, l) {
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
function be(e, t) {
  if (mt === null)
    return e;
  const l = sn(mt), n = e.dirs || (e.dirs = []);
  for (let a = 0; a < t.length; a++) {
    let [i, s, o, c = Je] = t[a];
    i && (Ne(i) && (i = {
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
const zs = Symbol("_vte"), Au = (e) => e.__isTeleport, Ql = (e) => e && (e.disabled || e.disabled === ""), wi = (e) => e && (e.defer || e.defer === ""), Ci = (e) => typeof SVGElement < "u" && e instanceof SVGElement, $i = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Pn = (e, t) => {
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
      o: { insert: g, querySelector: p, createText: $, createComment: x }
    } = r, b = Ql(t.props);
    let { shapeFlag: A, children: U, dynamicChildren: k } = t;
    if (e == null) {
      const q = t.el = $(""), M = t.anchor = $("");
      g(q, l, n), g(M, l, n);
      const D = (ee, J) => {
        A & 16 && d(
          U,
          ee,
          J,
          a,
          i,
          s,
          o,
          c
        );
      }, N = () => {
        const ee = t.target = Pn(t.props, p), J = Ks(ee, t, $, g);
        ee && (s !== "svg" && Ci(ee) ? s = "svg" : s !== "mathml" && $i(ee) && (s = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(ee), b || (D(ee, J), Ca(t, !1)));
      };
      b && (D(l, M), Ca(t, !0)), wi(t.props) ? (t.el.__isMounted = !1, Ct(() => {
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
            c,
            r
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const q = t.anchor = e.anchor, M = t.target = e.target, D = t.targetAnchor = e.targetAnchor, N = Ql(e.props), ee = N ? l : M, J = N ? q : D;
      if (s === "svg" || Ci(M) ? s = "svg" : (s === "mathml" || $i(M)) && (s = "mathml"), k ? (y(
        e.dynamicChildren,
        k,
        ee,
        a,
        i,
        s,
        o
      ), ii(e, t, !0)) : c || h(
        e,
        t,
        ee,
        J,
        a,
        i,
        s,
        o,
        !1
      ), b)
        N ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : ya(
          t,
          l,
          q,
          r,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const he = t.target = Pn(
          t.props,
          p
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
        M,
        D,
        r,
        1
      );
      Ca(t, b);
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
      const g = i || !Ql(y);
      for (let p = 0; p < o.length; p++) {
        const $ = o[p];
        n(
          $,
          t,
          l,
          g,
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
  const { el: s, anchor: o, shapeFlag: c, children: r, props: d } = e, h = i === 2;
  if (h && n(s, t, l), (!h || Ql(d)) && c & 16)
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
  function y($, x, b, A) {
    x.anchor = h(
      s($),
      x,
      o($),
      l,
      n,
      a,
      i
    ), x.targetStart = b, x.targetAnchor = A;
  }
  const g = t.target = Pn(
    t.props,
    c
  ), p = Ql(t.props);
  if (g) {
    const $ = g._lpa || g.firstChild;
    if (t.shapeFlag & 16)
      if (p)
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
              t.targetAnchor = x, g._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          x = s(x);
        }
        t.targetAnchor || Ks(g, t, d, r), h(
          $ && s($),
          t,
          g,
          l,
          n,
          a,
          i
        );
      }
    Ca(t, p);
  } else p && t.shapeFlag & 16 && y(e, t, e, s(e));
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
  if (Te(e)) {
    e.forEach(
      (p, $) => Zl(
        p,
        t && (Te(t) ? t[$] : t),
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
  const i = n.shapeFlag & 4 ? sn(n.component) : n.el, s = a ? null : i, { i: o, r: c } = e, r = t && t.r, d = o.refs === Je ? o.refs = {} : o.refs, h = o.setupState, y = Ge(h), g = h === Je ? ms : (p) => Xe(y, p);
  if (r != null && r !== c) {
    if (Si(t), ot(r))
      d[r] = null, g(r) && (h[r] = null);
    else if (ht(r)) {
      r.value = null;
      const p = t;
      p.k && (d[p.k] = null);
    }
  }
  if (Ne(c))
    ra(c, o, 12, [s, d]);
  else {
    const p = ot(c), $ = ht(c);
    if (p || $) {
      const x = () => {
        if (e.f) {
          const b = p ? g(c) ? h[c] : d[c] : c.value;
          if (a)
            Te(b) && Wn(b, i);
          else if (Te(b))
            b.includes(i) || b.push(i);
          else if (p)
            d[c] = [i], g(c) && (h[c] = d[c]);
          else {
            const A = [i];
            c.value = A, e.k && (d[e.k] = A);
          }
        } else p ? (d[c] = s, g(c) && (h[c] = s)) : $ && (c.value = s, e.k && (d[e.k] = s));
      };
      if (s) {
        const b = () => {
          x(), Oa.delete(e);
        };
        b.id = -1, Oa.set(e, b), Ct(b, l);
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
      const o = ca(l), c = Jt(t, l, e, s);
      return o(), al(), c;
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
), qu = sl("rtg"), Lu = sl("rtc");
function Fu(e, t = kt) {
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
function oe(e, t, l, n) {
  let a;
  const i = l, s = Te(e);
  if (s || ot(e)) {
    const o = s && Rl(e);
    let c = !1, r = !1;
    o && (c = !Rt(e), r = vl(e), e = en(e)), a = new Array(e.length);
    for (let d = 0, h = e.length; d < h; d++)
      a[d] = t(
        c ? r ? Ta(vt(e[d])) : vt(e[d]) : e[d],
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
function $t(e, t, l = {}, n, a) {
  if (mt.ce || mt.parent && Nl(mt.parent) && mt.parent.ce) {
    const r = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), u(), fe(
      F,
      null,
      [j("slot", l, n && n())],
      r ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), u();
  const s = i && lo(i(l)), o = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, c = fe(
    F,
    {
      key: (o && !qt(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && n ? "_fb" : "")
    },
    s || (n ? n() : []),
    s && e._ === 1 ? 64 : -2
  );
  return c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), i && i._c && (i._d = !0), c;
}
function lo(e) {
  return e.some((t) => sa(t) ? !(t.type === nl || t.type === F && !lo(t.children)) : !0) ? e : null;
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
), mn = (e, t) => e !== Je && !e.__isScriptSetup && Xe(e, t), Bu = {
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
        if (a !== Je && Xe(a, t))
          return s[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (r = e.propsOptions[0]) && Xe(r, t)
        )
          return s[t] = 3, i[t];
        if (l !== Je && Xe(l, t))
          return s[t] = 4, l[t];
        An && (s[t] = 0);
      }
    }
    const d = _l[t];
    let h, y;
    if (d)
      return t === "$attrs" && bt(e.attrs, "get", ""), d(e);
    if (
      // css module (injected by vue-loader)
      (h = o.__cssModules) && (h = h[t])
    )
      return h;
    if (l !== Je && Xe(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      y = c.config.globalProperties, Xe(y, t)
    )
      return y[t];
  },
  set({ _: e }, t, l) {
    const { data: n, setupState: a, ctx: i } = e;
    return mn(a, t) ? (a[t] = l, !0) : n !== Je && Xe(n, t) ? (n[t] = l, !0) : Xe(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: n, appContext: a, propsOptions: i, type: s }
  }, o) {
    let c, r;
    return !!(l[o] || e !== Je && o[0] !== "$" && Xe(e, o) || mn(t, o) || (c = i[0]) && Xe(c, o) || Xe(n, o) || Xe(_l, o) || Xe(a.config.globalProperties, o) || (r = s.__cssModules) && r[o]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : Xe(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function Ra(e) {
  return Te(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function ft(e, t) {
  return !e || !t ? e || t : Te(e) && Te(t) ? e.concat(t) : yt({}, Ra(e), Ra(t));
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
    updated: p,
    activated: $,
    deactivated: x,
    beforeDestroy: b,
    beforeUnmount: A,
    destroyed: U,
    unmounted: k,
    render: q,
    renderTracked: M,
    renderTriggered: D,
    errorCaptured: N,
    serverPrefetch: ee,
    // public API
    expose: J,
    inheritAttrs: he,
    // assets
    components: H,
    directives: Z,
    filters: G
  } = t;
  if (r && Wu(r, n, null), s)
    for (const Y in s) {
      const I = s[Y];
      Ne(I) && (n[Y] = I.bind(l));
    }
  if (a) {
    const Y = a.call(l, l);
    _e(Y) && (e.data = Qn(Y));
  }
  if (An = !0, i)
    for (const Y in i) {
      const I = i[Y], S = Ne(I) ? I.bind(l, l) : Ne(I.get) ? I.get.bind(l, l) : Ht, C = !Ne(I) && Ne(I.set) ? I.set.bind(l) : Ht, w = le({
        get: S,
        set: C
      });
      Object.defineProperty(n, Y, {
        enumerable: !0,
        configurable: !0,
        get: () => w.value,
        set: (ie) => w.value = ie
      });
    }
  if (o)
    for (const Y in o)
      ao(o[Y], n, l, Y);
  if (c) {
    const Y = Ne(c) ? c.call(l) : c;
    Reflect.ownKeys(Y).forEach((I) => {
      Yu(I, Y[I]);
    });
  }
  d && Vi(d, e, "c");
  function Ce(Y, I) {
    Te(I) ? I.forEach((S) => Y(S.bind(l))) : I && Y(I.bind(l));
  }
  if (Ce(Nu, h), Ce(Vt, y), Ce(ju, g), Ce(Ys, p), Ce(Ou, $), Ce(Ru, x), Ce(Fu, N), Ce(Lu, M), Ce(qu, D), Ce(li, A), Ce(Ft, k), Ce(Du, ee), Te(J))
    if (J.length) {
      const Y = e.exposed || (e.exposed = {});
      J.forEach((I) => {
        Object.defineProperty(Y, I, {
          get: () => l[I],
          set: (S) => l[I] = S,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  q && e.render === Ht && (e.render = q), he != null && (e.inheritAttrs = he), H && (e.components = H), Z && (e.directives = Z), ee && Js(e);
}
function Wu(e, t, l = Ht) {
  Te(e) && (e = Un(e));
  for (const n in e) {
    const a = e[n];
    let i;
    _e(a) ? "default" in a ? i = $a(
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
    Te(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function ao(e, t, l, n) {
  let a = n.includes(".") ? yo(l, n) : () => l[n];
  if (ot(e)) {
    const i = t[e];
    Ne(i) && He(a, i);
  } else if (Ne(e))
    He(a, e.bind(l));
  else if (_e(e))
    if (Te(e))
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
  if (Te(e)) {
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
  return e ? Te(e) && Te(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : yt(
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
    Ne(n) || (n = yt({}, n)), a != null && !_e(a) && (a = null);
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
        return s.has(d) || (d && Ne(d.install) ? (s.add(d), d.install(r, ...h)) : Ne(d) && (s.add(d), d(r, ...h))), r;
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
  } = e, o = Ge(a), [c] = e.propsOptions;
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
          if (Xe(i, y))
            g !== i[y] && (i[y] = g, r = !0);
          else {
            const p = Ot(y);
            a[p] = En(
              c,
              o,
              p,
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
      !Xe(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((d = il(h)) === h || !Xe(t, d))) && (c ? l && // for camelCase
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
        (!t || !Xe(t, h)) && (delete i[h], r = !0);
  }
  r && _t(e.attrs, "set", "");
}
function ro(e, t, l, n) {
  const [a, i] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let c in t) {
      if (Gl(c))
        continue;
      const r = t[c];
      let d;
      a && Xe(a, d = Ot(c)) ? !i || !i.includes(d) ? l[d] = r : (o || (o = {}))[d] = r : an(e.emitsOptions, c) || (!(c in n) || r !== n[c]) && (n[c] = r, s = !0);
    }
  if (i) {
    const c = Ge(l), r = o || Je;
    for (let d = 0; d < i.length; d++) {
      const h = i[d];
      l[h] = En(
        a,
        c,
        h,
        r[h],
        e,
        !Xe(r, h)
      );
    }
  }
  return s;
}
function En(e, t, l, n, a, i) {
  const s = e[l];
  if (s != null) {
    const o = Xe(s, "default");
    if (o && n === void 0) {
      const c = s.default;
      if (s.type !== Function && !s.skipFactory && Ne(c)) {
        const { propsDefaults: r } = a;
        if (l in r)
          n = r[l];
        else {
          const d = ca(a);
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
  if (!Ne(e)) {
    const d = (h) => {
      c = !0;
      const [y, g] = co(h, t, !0);
      yt(s, y), g && o.push(...g);
    };
    !l && t.mixins.length && t.mixins.forEach(d), e.extends && d(e.extends), e.mixins && e.mixins.forEach(d);
  }
  if (!i && !c)
    return _e(e) && n.set(e, El), El;
  if (Te(i))
    for (let d = 0; d < i.length; d++) {
      const h = Ot(i[d]);
      Ti(h) && (s[h] = Je);
    }
  else if (i)
    for (const d in i) {
      const h = Ot(d);
      if (Ti(h)) {
        const y = i[d], g = s[h] = Te(y) || Ne(y) ? { type: y } : yt({}, y), p = g.type;
        let $ = !1, x = !0;
        if (Te(p))
          for (let b = 0; b < p.length; ++b) {
            const A = p[b], U = Ne(A) && A.name;
            if (U === "Boolean") {
              $ = !0;
              break;
            } else U === "String" && (x = !1);
          }
        else
          $ = Ne(p) && p.name === "Boolean";
        g[
          0
          /* shouldCast */
        ] = $, g[
          1
          /* shouldCastTrue */
        ] = x, ($ || Xe(g, "default")) && o.push(h);
      }
    }
  const r = [s, o];
  return _e(e) && n.set(e, r), r;
}
function Ti(e) {
  return e[0] !== "$" && !Gl(e);
}
const ai = (e) => e === "_" || e === "_ctx" || e === "$stable", ni = (e) => Te(e) ? e.map(Wt) : [Wt(e)], er = (e, t, l) => {
  if (t._n)
    return t;
  const n = ue((...a) => ni(t(...a)), l);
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
  let i = !0, s = Je;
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
    createComment: c,
    setText: r,
    setElementText: d,
    parentNode: h,
    nextSibling: y,
    setScopeId: g = Ht,
    insertStaticContent: p
  } = e, $ = (V, E, L, ae = null, Q = null, te = null, de = void 0, ce = null, re = !!E.dynamicChildren) => {
    if (V === E)
      return;
    V && !Hl(V, E) && (ae = Qe(V), ie(V, Q, te, !0), V = null), E.patchFlag === -2 && (re = !1, E.dynamicChildren = null);
    const { type: ne, ref: Ve, shapeFlag: ge } = E;
    switch (ne) {
      case nn:
        x(V, E, L, ae);
        break;
      case nl:
        b(V, E, L, ae);
        break;
      case Sa:
        V == null && A(E, L, ae, de);
        break;
      case F:
        H(
          V,
          E,
          L,
          ae,
          Q,
          te,
          de,
          ce,
          re
        );
        break;
      default:
        ge & 1 ? q(
          V,
          E,
          L,
          ae,
          Q,
          te,
          de,
          ce,
          re
        ) : ge & 6 ? Z(
          V,
          E,
          L,
          ae,
          Q,
          te,
          de,
          ce,
          re
        ) : (ge & 64 || ge & 128) && ne.process(
          V,
          E,
          L,
          ae,
          Q,
          te,
          de,
          ce,
          re,
          _
        );
    }
    Ve != null && Q ? Zl(Ve, V && V.ref, te, E || V, !E) : Ve == null && V && V.ref != null && Zl(V.ref, null, te, V, !0);
  }, x = (V, E, L, ae) => {
    if (V == null)
      n(
        E.el = o(E.children),
        L,
        ae
      );
    else {
      const Q = E.el = V.el;
      E.children !== V.children && r(Q, E.children);
    }
  }, b = (V, E, L, ae) => {
    V == null ? n(
      E.el = c(E.children || ""),
      L,
      ae
    ) : E.el = V.el;
  }, A = (V, E, L, ae) => {
    [V.el, V.anchor] = p(
      V.children,
      E,
      L,
      ae,
      V.el,
      V.anchor
    );
  }, U = ({ el: V, anchor: E }, L, ae) => {
    let Q;
    for (; V && V !== E; )
      Q = y(V), n(V, L, ae), V = Q;
    n(E, L, ae);
  }, k = ({ el: V, anchor: E }) => {
    let L;
    for (; V && V !== E; )
      L = y(V), a(V), V = L;
    a(E);
  }, q = (V, E, L, ae, Q, te, de, ce, re) => {
    E.type === "svg" ? de = "svg" : E.type === "math" && (de = "mathml"), V == null ? M(
      E,
      L,
      ae,
      Q,
      te,
      de,
      ce,
      re
    ) : ee(
      V,
      E,
      Q,
      te,
      de,
      ce,
      re
    );
  }, M = (V, E, L, ae, Q, te, de, ce) => {
    let re, ne;
    const { props: Ve, shapeFlag: ge, transition: ke, dirs: $e } = V;
    if (re = V.el = s(
      V.type,
      te,
      Ve && Ve.is,
      Ve
    ), ge & 8 ? d(re, V.children) : ge & 16 && N(
      V.children,
      re,
      null,
      ae,
      Q,
      hn(V, te),
      de,
      ce
    ), $e && yl(V, null, ae, "created"), D(re, V, V.scopeId, de, ae), Ve) {
      for (const ze in Ve)
        ze !== "value" && !Gl(ze) && i(re, ze, null, Ve[ze], te, ae);
      "value" in Ve && i(re, "value", null, Ve.value, te), (ne = Ve.onVnodeBeforeMount) && Bt(ne, ae, V);
    }
    $e && yl(V, null, ae, "beforeMount");
    const Ae = ir(Q, ke);
    Ae && ke.beforeEnter(re), n(re, E, L), ((ne = Ve && Ve.onVnodeMounted) || Ae || $e) && Ct(() => {
      ne && Bt(ne, ae, V), Ae && ke.enter(re), $e && yl(V, null, ae, "mounted");
    }, Q);
  }, D = (V, E, L, ae, Q) => {
    if (L && g(V, L), ae)
      for (let te = 0; te < ae.length; te++)
        g(V, ae[te]);
    if (Q) {
      let te = Q.subTree;
      if (E === te || bo(te.type) && (te.ssContent === E || te.ssFallback === E)) {
        const de = Q.vnode;
        D(
          V,
          de,
          de.scopeId,
          de.slotScopeIds,
          Q.parent
        );
      }
    }
  }, N = (V, E, L, ae, Q, te, de, ce, re = 0) => {
    for (let ne = re; ne < V.length; ne++) {
      const Ve = V[ne] = ce ? ul(V[ne]) : Wt(V[ne]);
      $(
        null,
        Ve,
        E,
        L,
        ae,
        Q,
        te,
        de,
        ce
      );
    }
  }, ee = (V, E, L, ae, Q, te, de) => {
    const ce = E.el = V.el;
    let { patchFlag: re, dynamicChildren: ne, dirs: Ve } = E;
    re |= V.patchFlag & 16;
    const ge = V.props || Je, ke = E.props || Je;
    let $e;
    if (L && pl(L, !1), ($e = ke.onVnodeBeforeUpdate) && Bt($e, L, E, V), Ve && yl(E, V, L, "beforeUpdate"), L && pl(L, !0), (ge.innerHTML && ke.innerHTML == null || ge.textContent && ke.textContent == null) && d(ce, ""), ne ? J(
      V.dynamicChildren,
      ne,
      ce,
      L,
      ae,
      hn(E, Q),
      te
    ) : de || I(
      V,
      E,
      ce,
      null,
      L,
      ae,
      hn(E, Q),
      te,
      !1
    ), re > 0) {
      if (re & 16)
        he(ce, ge, ke, L, Q);
      else if (re & 2 && ge.class !== ke.class && i(ce, "class", null, ke.class, Q), re & 4 && i(ce, "style", ge.style, ke.style, Q), re & 8) {
        const Ae = E.dynamicProps;
        for (let ze = 0; ze < Ae.length; ze++) {
          const Ue = Ae[ze], st = ge[Ue], X = ke[Ue];
          (X !== st || Ue === "value") && i(ce, Ue, st, X, Q, L);
        }
      }
      re & 1 && V.children !== E.children && d(ce, E.children);
    } else !de && ne == null && he(ce, ge, ke, L, Q);
    (($e = ke.onVnodeUpdated) || Ve) && Ct(() => {
      $e && Bt($e, L, E, V), Ve && yl(E, V, L, "updated");
    }, ae);
  }, J = (V, E, L, ae, Q, te, de) => {
    for (let ce = 0; ce < E.length; ce++) {
      const re = V[ce], ne = E[ce], Ve = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        re.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (re.type === F || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Hl(re, ne) || // - In the case of a component, it could contain anything.
        re.shapeFlag & 198) ? h(re.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          L
        )
      );
      $(
        re,
        ne,
        Ve,
        null,
        ae,
        Q,
        te,
        de,
        !0
      );
    }
  }, he = (V, E, L, ae, Q) => {
    if (E !== L) {
      if (E !== Je)
        for (const te in E)
          !Gl(te) && !(te in L) && i(
            V,
            te,
            E[te],
            null,
            Q,
            ae
          );
      for (const te in L) {
        if (Gl(te)) continue;
        const de = L[te], ce = E[te];
        de !== ce && te !== "value" && i(V, te, ce, de, Q, ae);
      }
      "value" in L && i(V, "value", E.value, L.value, Q);
    }
  }, H = (V, E, L, ae, Q, te, de, ce, re) => {
    const ne = E.el = V ? V.el : o(""), Ve = E.anchor = V ? V.anchor : o("");
    let { patchFlag: ge, dynamicChildren: ke, slotScopeIds: $e } = E;
    $e && (ce = ce ? ce.concat($e) : $e), V == null ? (n(ne, L, ae), n(Ve, L, ae), N(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      E.children || [],
      L,
      Ve,
      Q,
      te,
      de,
      ce,
      re
    )) : ge > 0 && ge & 64 && ke && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    V.dynamicChildren ? (J(
      V.dynamicChildren,
      ke,
      L,
      Q,
      te,
      de,
      ce
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (E.key != null || Q && E === Q.subTree) && ii(
      V,
      E,
      !0
      /* shallow */
    )) : I(
      V,
      E,
      L,
      Ve,
      Q,
      te,
      de,
      ce,
      re
    );
  }, Z = (V, E, L, ae, Q, te, de, ce, re) => {
    E.slotScopeIds = ce, V == null ? E.shapeFlag & 512 ? Q.ctx.activate(
      E,
      L,
      ae,
      de,
      re
    ) : G(
      E,
      L,
      ae,
      Q,
      te,
      de,
      re
    ) : ve(V, E, re);
  }, G = (V, E, L, ae, Q, te, de) => {
    const ce = V.component = Sr(
      V,
      ae,
      Q
    );
    if (Gs(V) && (ce.ctx.renderer = _), xr(ce, !1, de), ce.asyncDep) {
      if (Q && Q.registerDep(ce, Ce, de), !V.el) {
        const re = ce.subTree = j(nl);
        b(null, re, E, L), V.placeholder = re.el;
      }
    } else
      Ce(
        ce,
        V,
        E,
        L,
        Q,
        te,
        de
      );
  }, ve = (V, E, L) => {
    const ae = E.component = V.component;
    if (hr(V, E, L))
      if (ae.asyncDep && !ae.asyncResolved) {
        Y(ae, E, L);
        return;
      } else
        ae.next = E, ae.update();
    else
      E.el = V.el, ae.vnode = E;
  }, Ce = (V, E, L, ae, Q, te, de) => {
    const ce = () => {
      if (V.isMounted) {
        let { next: ge, bu: ke, u: $e, parent: Ae, vnode: ze } = V;
        {
          const R = ho(V);
          if (R) {
            ge && (ge.el = ze.el, Y(V, ge, de)), R.asyncDep.then(() => {
              V.isUnmounted || ce();
            });
            return;
          }
        }
        let Ue = ge, st;
        pl(V, !1), ge ? (ge.el = ze.el, Y(V, ge, de)) : ge = ze, ke && wa(ke), (st = ge.props && ge.props.onVnodeBeforeUpdate) && Bt(st, Ae, ge, ze), pl(V, !0);
        const X = Ui(V), K = V.subTree;
        V.subTree = X, $(
          K,
          X,
          // parent may have changed if it's in a teleport
          h(K.el),
          // anchor may have changed if it's in a fragment
          Qe(K),
          V,
          Q,
          te
        ), ge.el = X.el, Ue === null && yr(V, X.el), $e && Ct($e, Q), (st = ge.props && ge.props.onVnodeUpdated) && Ct(
          () => Bt(st, Ae, ge, ze),
          Q
        );
      } else {
        let ge;
        const { el: ke, props: $e } = E, { bm: Ae, m: ze, parent: Ue, root: st, type: X } = V, K = Nl(E);
        pl(V, !1), Ae && wa(Ae), !K && (ge = $e && $e.onVnodeBeforeMount) && Bt(ge, Ue, E), pl(V, !0);
        {
          st.ce && // @ts-expect-error _def is private
          st.ce._def.shadowRoot !== !1 && st.ce._injectChildStyle(X);
          const R = V.subTree = Ui(V);
          $(
            null,
            R,
            L,
            ae,
            V,
            Q,
            te
          ), E.el = R.el;
        }
        if (ze && Ct(ze, Q), !K && (ge = $e && $e.onVnodeMounted)) {
          const R = E;
          Ct(
            () => Bt(ge, Ue, R),
            Q
          );
        }
        (E.shapeFlag & 256 || Ue && Nl(Ue.vnode) && Ue.vnode.shapeFlag & 256) && V.a && Ct(V.a, Q), V.isMounted = !0, E = L = ae = null;
      }
    };
    V.scope.on();
    const re = V.effect = new Cs(ce);
    V.scope.off();
    const ne = V.update = re.run.bind(re), Ve = V.job = re.runIfDirty.bind(re);
    Ve.i = V, Ve.id = V.uid, re.scheduler = () => ei(Ve), pl(V, !0), ne();
  }, Y = (V, E, L) => {
    E.component = V;
    const ae = V.vnode.props;
    V.vnode = E, V.next = null, Zu(V, E.props, ae, L), lr(V, E.children, L), ll(), ki(V), al();
  }, I = (V, E, L, ae, Q, te, de, ce, re = !1) => {
    const ne = V && V.children, Ve = V ? V.shapeFlag : 0, ge = E.children, { patchFlag: ke, shapeFlag: $e } = E;
    if (ke > 0) {
      if (ke & 128) {
        C(
          ne,
          ge,
          L,
          ae,
          Q,
          te,
          de,
          ce,
          re
        );
        return;
      } else if (ke & 256) {
        S(
          ne,
          ge,
          L,
          ae,
          Q,
          te,
          de,
          ce,
          re
        );
        return;
      }
    }
    $e & 8 ? (Ve & 16 && Pe(ne, Q, te), ge !== ne && d(L, ge)) : Ve & 16 ? $e & 16 ? C(
      ne,
      ge,
      L,
      ae,
      Q,
      te,
      de,
      ce,
      re
    ) : Pe(ne, Q, te, !0) : (Ve & 8 && d(L, ""), $e & 16 && N(
      ge,
      L,
      ae,
      Q,
      te,
      de,
      ce,
      re
    ));
  }, S = (V, E, L, ae, Q, te, de, ce, re) => {
    V = V || El, E = E || El;
    const ne = V.length, Ve = E.length, ge = Math.min(ne, Ve);
    let ke;
    for (ke = 0; ke < ge; ke++) {
      const $e = E[ke] = re ? ul(E[ke]) : Wt(E[ke]);
      $(
        V[ke],
        $e,
        L,
        null,
        Q,
        te,
        de,
        ce,
        re
      );
    }
    ne > Ve ? Pe(
      V,
      Q,
      te,
      !0,
      !1,
      ge
    ) : N(
      E,
      L,
      ae,
      Q,
      te,
      de,
      ce,
      re,
      ge
    );
  }, C = (V, E, L, ae, Q, te, de, ce, re) => {
    let ne = 0;
    const Ve = E.length;
    let ge = V.length - 1, ke = Ve - 1;
    for (; ne <= ge && ne <= ke; ) {
      const $e = V[ne], Ae = E[ne] = re ? ul(E[ne]) : Wt(E[ne]);
      if (Hl($e, Ae))
        $(
          $e,
          Ae,
          L,
          null,
          Q,
          te,
          de,
          ce,
          re
        );
      else
        break;
      ne++;
    }
    for (; ne <= ge && ne <= ke; ) {
      const $e = V[ge], Ae = E[ke] = re ? ul(E[ke]) : Wt(E[ke]);
      if (Hl($e, Ae))
        $(
          $e,
          Ae,
          L,
          null,
          Q,
          te,
          de,
          ce,
          re
        );
      else
        break;
      ge--, ke--;
    }
    if (ne > ge) {
      if (ne <= ke) {
        const $e = ke + 1, Ae = $e < Ve ? E[$e].el : ae;
        for (; ne <= ke; )
          $(
            null,
            E[ne] = re ? ul(E[ne]) : Wt(E[ne]),
            L,
            Ae,
            Q,
            te,
            de,
            ce,
            re
          ), ne++;
      }
    } else if (ne > ke)
      for (; ne <= ge; )
        ie(V[ne], Q, te, !0), ne++;
    else {
      const $e = ne, Ae = ne, ze = /* @__PURE__ */ new Map();
      for (ne = Ae; ne <= ke; ne++) {
        const Oe = E[ne] = re ? ul(E[ne]) : Wt(E[ne]);
        Oe.key != null && ze.set(Oe.key, ne);
      }
      let Ue, st = 0;
      const X = ke - Ae + 1;
      let K = !1, R = 0;
      const xe = new Array(X);
      for (ne = 0; ne < X; ne++) xe[ne] = 0;
      for (ne = $e; ne <= ge; ne++) {
        const Oe = V[ne];
        if (st >= X) {
          ie(Oe, Q, te, !0);
          continue;
        }
        let et;
        if (Oe.key != null)
          et = ze.get(Oe.key);
        else
          for (Ue = Ae; Ue <= ke; Ue++)
            if (xe[Ue - Ae] === 0 && Hl(Oe, E[Ue])) {
              et = Ue;
              break;
            }
        et === void 0 ? ie(Oe, Q, te, !0) : (xe[et - Ae] = ne + 1, et >= R ? R = et : K = !0, $(
          Oe,
          E[et],
          L,
          null,
          Q,
          te,
          de,
          ce,
          re
        ), st++);
      }
      const ut = K ? sr(xe) : El;
      for (Ue = ut.length - 1, ne = X - 1; ne >= 0; ne--) {
        const Oe = Ae + ne, et = E[Oe], O = E[Oe + 1], z = Oe + 1 < Ve ? (
          // #13559, fallback to el placeholder for unresolved async component
          O.el || O.placeholder
        ) : ae;
        xe[ne] === 0 ? $(
          null,
          et,
          L,
          z,
          Q,
          te,
          de,
          ce,
          re
        ) : K && (Ue < 0 || ne !== ut[Ue] ? w(et, L, z, 2) : Ue--);
      }
    }
  }, w = (V, E, L, ae, Q = null) => {
    const { el: te, type: de, transition: ce, children: re, shapeFlag: ne } = V;
    if (ne & 6) {
      w(V.component.subTree, E, L, ae);
      return;
    }
    if (ne & 128) {
      V.suspense.move(E, L, ae);
      return;
    }
    if (ne & 64) {
      de.move(V, E, L, _);
      return;
    }
    if (de === F) {
      n(te, E, L);
      for (let ge = 0; ge < re.length; ge++)
        w(re[ge], E, L, ae);
      n(V.anchor, E, L);
      return;
    }
    if (de === Sa) {
      U(V, E, L);
      return;
    }
    if (ae !== 2 && ne & 1 && ce)
      if (ae === 0)
        ce.beforeEnter(te), n(te, E, L), Ct(() => ce.enter(te), Q);
      else {
        const { leave: ge, delayLeave: ke, afterLeave: $e } = ce, Ae = () => {
          V.ctx.isUnmounted ? a(te) : n(te, E, L);
        }, ze = () => {
          te._isLeaving && te[Eu](
            !0
            /* cancelled */
          ), ge(te, () => {
            Ae(), $e && $e();
          });
        };
        ke ? ke(te, Ae, ze) : ze();
      }
    else
      n(te, E, L);
  }, ie = (V, E, L, ae = !1, Q = !1) => {
    const {
      type: te,
      props: de,
      ref: ce,
      children: re,
      dynamicChildren: ne,
      shapeFlag: Ve,
      patchFlag: ge,
      dirs: ke,
      cacheIndex: $e
    } = V;
    if (ge === -2 && (Q = !1), ce != null && (ll(), Zl(ce, null, L, V, !0), al()), $e != null && (E.renderCache[$e] = void 0), Ve & 256) {
      E.ctx.deactivate(V);
      return;
    }
    const Ae = Ve & 1 && ke, ze = !Nl(V);
    let Ue;
    if (ze && (Ue = de && de.onVnodeBeforeUnmount) && Bt(Ue, E, V), Ve & 6)
      Me(V.component, L, ae);
    else {
      if (Ve & 128) {
        V.suspense.unmount(L, ae);
        return;
      }
      Ae && yl(V, null, E, "beforeUnmount"), Ve & 64 ? V.type.remove(
        V,
        E,
        L,
        _,
        ae
      ) : ne && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !ne.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (te !== F || ge > 0 && ge & 64) ? Pe(
        ne,
        E,
        L,
        !1,
        !0
      ) : (te === F && ge & 384 || !Q && Ve & 16) && Pe(re, E, L), ae && Re(V);
    }
    (ze && (Ue = de && de.onVnodeUnmounted) || Ae) && Ct(() => {
      Ue && Bt(Ue, E, V), Ae && yl(V, null, E, "unmounted");
    }, L);
  }, Re = (V) => {
    const { type: E, el: L, anchor: ae, transition: Q } = V;
    if (E === F) {
      Le(L, ae);
      return;
    }
    if (E === Sa) {
      k(V);
      return;
    }
    const te = () => {
      a(L), Q && !Q.persisted && Q.afterLeave && Q.afterLeave();
    };
    if (V.shapeFlag & 1 && Q && !Q.persisted) {
      const { leave: de, delayLeave: ce } = Q, re = () => de(L, te);
      ce ? ce(V.el, te, re) : re();
    } else
      te();
  }, Le = (V, E) => {
    let L;
    for (; V !== E; )
      L = y(V), a(V), V = L;
    a(E);
  }, Me = (V, E, L) => {
    const { bum: ae, scope: Q, job: te, subTree: de, um: ce, m: re, a: ne } = V;
    Ai(re), Ai(ne), ae && wa(ae), Q.stop(), te && (te.flags |= 8, ie(de, V, E, L)), ce && Ct(ce, E), Ct(() => {
      V.isUnmounted = !0;
    }, E);
  }, Pe = (V, E, L, ae = !1, Q = !1, te = 0) => {
    for (let de = te; de < V.length; de++)
      ie(V[de], E, L, ae, Q);
  }, Qe = (V) => {
    if (V.shapeFlag & 6)
      return Qe(V.component.subTree);
    if (V.shapeFlag & 128)
      return V.suspense.next();
    const E = y(V.anchor || V.el), L = E && E[zs];
    return L ? y(L) : E;
  };
  let at = !1;
  const pe = (V, E, L) => {
    V == null ? E._vnode && ie(E._vnode, null, null, !0) : $(
      E._vnode || null,
      V,
      E,
      null,
      null,
      null,
      L
    ), E._vnode = V, at || (at = !0, ki(), Ls(), at = !1);
  }, _ = {
    p: $,
    um: ie,
    m: w,
    r: Re,
    mt: G,
    mc: N,
    pc: I,
    pbc: J,
    n: Qe,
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
  if (Te(n) && Te(a))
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
function He(e, t, l) {
  return si(e, t, l);
}
function si(e, t, l = Je) {
  const { immediate: n, deep: a, flush: i, once: s } = l, o = yt({}, l), c = t && n || !t && i !== "post";
  let r;
  if (oa) {
    if (i === "sync") {
      const g = ur();
      r = g.__watcherHandles || (g.__watcherHandles = []);
    } else if (!c) {
      const g = () => {
      };
      return g.stop = Ht, g.resume = Ht, g.pause = Ht, g;
    }
  }
  const d = kt;
  o.call = (g, p, $) => Jt(g, d, p, $);
  let h = !1;
  i === "post" ? o.scheduler = (g) => {
    Ct(g, d && d.suspense);
  } : i !== "sync" && (h = !0, o.scheduler = (g, p) => {
    p ? g() : ei(g);
  }), o.augmentJob = (g) => {
    t && (g.flags |= 4), h && (g.flags |= 2, d && (g.id = d.uid, g.i = d));
  };
  const y = Vu(e, t, o);
  return oa && (r ? r.push(y) : c && y()), y;
}
function dr(e, t, l) {
  const n = this.proxy, a = ot(e) ? e.includes(".") ? yo(n, e) : () => n[e] : e.bind(n, n);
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
function pt(e, t, l = Je) {
  const n = ui(), a = Ot(t), i = il(t), s = po(e, a), o = Cu((c, r) => {
    let d, h = Je, y;
    return rr(() => {
      const g = e[a];
      Tt(d, g) && (d = g, r());
    }), {
      get() {
        return c(), l.get ? l.get(d) : d;
      },
      set(g) {
        const p = l.set ? l.set(g) : g;
        if (!Tt(p, d) && !(h !== Je && Tt(g, h)))
          return;
        const $ = n.vnode.props;
        $ && // check if parent has passed v-model
        (t in $ || a in $ || i in $) && (`onUpdate:${t}` in $ || `onUpdate:${a}` in $ || `onUpdate:${i}` in $) || (d = g, r()), n.emit(`update:${t}`, p), Tt(g, p) && Tt(g, h) && !Tt(p, y) && r(), h = g, y = p;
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
const po = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ot(t)}Modifiers`] || e[`${il(t)}Modifiers`];
function cr(e, t, ...l) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Je;
  let a = l;
  const i = t.startsWith("update:"), s = i && po(n, t.slice(7));
  s && (s.trim && (a = l.map((d) => ot(d) ? d.trim() : d)), s.number && (a = l.map(Pa)));
  let o, c = n[o = rn(t)] || // also try camelCase event handler (#2249)
  n[o = rn(Ot(t))];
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
  if (!Ne(e)) {
    const c = (r) => {
      const d = go(r, t, !0);
      d && (o = !0, yt(s, d));
    };
    !l && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  return !i && !o ? (_e(e) && n.set(e, null), null) : (Te(i) ? i.forEach((c) => s[c] = null) : yt(s, i), _e(e) && n.set(e, s), s);
}
function an(e, t) {
  return !e || !Xa(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Xe(e, t[0].toLowerCase() + t.slice(1)) || Xe(e, il(t)) || Xe(e, t));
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
    ctx: p,
    inheritAttrs: $
  } = e, x = Ea(e);
  let b, A;
  try {
    if (l.shapeFlag & 4) {
      const k = a || n, q = k;
      b = Wt(
        r.call(
          q,
          k,
          d,
          h,
          g,
          y,
          p
        )
      ), A = o;
    } else {
      const k = t;
      b = Wt(
        k.length > 1 ? k(
          h,
          { attrs: o, slots: s, emit: c }
        ) : k(
          h,
          null
        )
      ), A = t.props ? o : vr(o);
    }
  } catch (k) {
    ea.length = 0, tn(k, e, 1), b = j(nl);
  }
  let U = b;
  if (A && $ !== !1) {
    const k = Object.keys(A), { shapeFlag: q } = U;
    k.length && q & 7 && (i && k.some(zn) && (A = mr(
      A,
      i
    )), U = ql(U, A, !1, !0));
  }
  return l.dirs && (U = ql(U, null, !1, !0), U.dirs = U.dirs ? U.dirs.concat(l.dirs) : l.dirs), l.transition && ti(U, l.transition), b = U, Ea(x), b;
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
  t && t.pendingBranch ? Te(e) ? t.effects.push(...e) : t.effects.push(e) : Tu(e);
}
const F = Symbol.for("v-fgt"), nn = Symbol.for("v-txt"), nl = Symbol.for("v-cmt"), Sa = Symbol.for("v-stc"), ea = [];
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
function fe(e, t, l, n, a) {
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
}) => (typeof e == "number" && (e = "" + e), e != null ? ot(e) || ht(e) || Ne(e) ? { i: mt, r: e, k: t, f: !!l } : e : null);
function v(e, t = null, l = null, n = 0, a = null, i = e === F ? 0 : 1, s = !1, o = !1) {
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
    ctx: mt
  };
  return o ? (oi(c, l), i & 128 && e.normalize(c)) : l && (c.shapeFlag |= ot(l) ? 8 : 16), ia > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  Et && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && Et.push(c), c;
}
const j = br;
function br(e, t = null, l = null, n = 0, a = null, i = !1) {
  if ((!e || e === _s) && (e = nl), sa(e)) {
    const o = ql(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && oi(o, l), ia > 0 && !i && Et && (o.shapeFlag & 6 ? Et[Et.indexOf(e)] = o : Et.push(o)), o.patchFlag = -2, o;
  }
  if (Ar(e) && (e = e.__vccOpts), t) {
    t = kr(t);
    let { class: o, style: c } = t;
    o && !ot(o) && (t.class = nt(o)), _e(c) && (_n(c) && !Te(c) && (c = yt({}, c)), t.style = rl(c));
  }
  const s = ot(e) ? 1 : bo(e) ? 128 : Au(e) ? 64 : _e(e) ? 4 : Ne(e) ? 2 : 0;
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
function ql(e, t, l = !1, n = !1) {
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
      l && i ? Te(i) ? i.concat(xa(t)) : [i, xa(t)] : xa(t)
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
    patchFlag: t && e.type !== F ? s === -1 ? 16 : s | 16 : s,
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
    ssContent: e.ssContent && ql(e.ssContent),
    ssFallback: e.ssFallback && ql(e.ssFallback),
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
function P(e = "", t = !1) {
  return t ? (u(), fe(nl, null, e)) : j(nl, null, e);
}
function Wt(e) {
  return e == null || typeof e == "boolean" ? j(nl) : Te(e) ? j(
    F,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : sa(e) ? ul(e) : j(nn, null, String(e));
}
function ul(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : ql(e);
}
function oi(e, t) {
  let l = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (Te(t))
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
        s && i !== s && !(Te(i) && i.includes(s)) && (t[a] = i ? [].concat(i, s) : s);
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
  Ne(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : _e(t) && (e.setupState = js(t)), $o(e);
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
function ye(e, t, l) {
  try {
    Na(-1);
    const n = arguments.length;
    return n === 2 ? _e(t) && !Te(t) ? sa(t) ? j(e, null, [t]) : j(e, t) : j(e, null, t) : (n > 3 ? l = Array.prototype.slice.call(arguments, 2) : n === 3 && sa(l) && (l = [l]), j(e, t, l));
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
function qr(e, t, l) {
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
  if (Te(l))
    l.forEach((n) => Va(e, t, n));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const n = Lr(e, t);
    ji.test(l) ? e.setProperty(
      il(n),
      l.replace(ji, ""),
      "important"
    ) : e[n] = l;
  }
}
const Di = ["Webkit", "Moz", "ms"], yn = {};
function Lr(e, t) {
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
const qi = "http://www.w3.org/1999/xlink";
function Li(e, t, l, n, a, i = Xo(t)) {
  n && t.startsWith("xlink:") ? l == null ? e.removeAttributeNS(qi, t.slice(6, t.length)) : e.setAttributeNS(qi, t, l) : l == null || i && !bs(l) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : qt(l) ? String(l) : l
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
  if (Te(t)) {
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
  t === "class" ? Nr(e, n, s) : t === "style" ? qr(e, l, n) : Xa(t) ? zn(t) || Br(e, t, l, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Xr(e, t, n, s)) ? (Fi(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Li(e, t, n, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !ot(n)) ? Fi(e, Ot(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), Li(e, t, n, s));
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
  return Wi(t) && ot(l) ? !1 : t in e;
}
const ml = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Te(t) ? (l) => wa(t, l) : t;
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
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? Pa(e.value) : e.value, c = t ?? "";
    o !== c && (document.activeElement === e && e.type !== "range" && (n && t === l || a && e.value.trim() === c) || (e.value = c));
  }
}, qa = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[Mt] = ml(l), tl(e, "change", () => {
      const n = e._modelValue, a = Ll(e), i = e.checked, s = e[Mt];
      if (Te(n)) {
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
    e[Mt] = ml(l), Ki(e, t, l);
  }
};
function Ki(e, { value: t, oldValue: l }, n) {
  e._modelValue = t;
  let a;
  if (Te(t))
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
      e[Mt](Ll(e));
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
        (s) => l ? Pa(Ll(s)) : Ll(s)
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
  const l = e.multiple, n = Te(t);
  if (!(l && !n && !Bl(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const s = e.options[a], o = Ll(s);
      if (l)
        if (n) {
          const c = typeof o;
          c === "string" || c === "number" ? s.selected = t.some((r) => String(r) === String(o)) : s.selected = Kn(t, o) > -1;
        } else
          s.selected = t.has(o);
      else if (Sl(Ll(s), t)) {
        e.selectedIndex !== a && (e.selectedIndex = a);
        return;
      }
    }
    !l && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Ll(e) {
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
          return qa;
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
}, De = (e, t) => {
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
  return ot(e) ? document.querySelector(e) : e;
}
const id = ["aria-labelledby"], sd = { class: "between" }, od = ["id"], Lt = {
  __name: "Overlay",
  props: /* @__PURE__ */ ft({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = pt(e, "modelValue"), l = T(), n = da();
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
      "aria-labelledby": B(n),
      onClose: s[2] || (s[2] = (o) => {
        var c;
        t.value = !1, (c = B(a)) == null || c.focus();
      }),
      onClick: s[3] || (s[3] = De((o) => l.value.close(), ["self"]))
    }, [
      v("div", null, [
        v("div", sd, [
          v("h2", { id: B(n) }, f(e.title), 9, od),
          v("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = De((o) => l.value.close(), ["stop"])),
            onMousedown: s[1] || (s[1] = De(() => {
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
    ].filter((D) => e.pages.has(D.key)), l = T(), n = T(), a = T(!1), i = T(), s = T(), o = T([]), c = T(/* @__PURE__ */ new Set()), r = T(!1), d = T(!1), h = T(""), y = T(!1), g = le(() => o.value.filter((D) => !c.value.has(D.key)).length), p = (D) => D.toLocaleString(e.locale);
    let $ = 0, x = 0;
    async function b(D) {
      const N = await fetch(D, { cache: "no-store" });
      if (!N.ok) throw Error();
      return N.json();
    }
    async function A(D, N = !1) {
      const ee = await b(D.path + (N ? "?authors=1&item=" : ""));
      return (ee.reviews || ee).map((J, he) => {
        var H, Z;
        return {
          source: D,
          key: D.key + "/" + J.id,
          id: J.id,
          author: J.author,
          item: J.item || (J.kind === "product" ? J.key : ""),
          name: (Z = (H = ee.items) == null ? void 0 : H[he]) == null ? void 0 : Z.name,
          text: D.key === "reviews" ? J.text : J.stars ? p(J.stars) + e.t(" از ۵", " / 5") : ""
        };
      });
    }
    async function U() {
      const D = ++$;
      try {
        const [N, ee] = await Promise.all([b(Xi), Promise.all(t.map((J) => A(J)))]);
        if (D !== $) return;
        o.value = ee.flat(), c.value = /* @__PURE__ */ new Set([...c.value, ...N]), d.value = !0, r.value = !1;
      } catch {
        D === $ && (r.value = !0);
      }
    }
    async function k(D) {
      if (!(y.value || c.value.has(D.key))) {
        y.value = !0;
        try {
          if ((await fetch(Xi, { method: "PUT", headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: JSON.stringify({ keys: [D.key] }) })).status !== 204) throw Error();
          c.value.add(D.key), i.value === D && (h.value = "");
        } catch {
          i.value === D && (h.value = e.t("خواندن ثبت نشد.", "Read status was not saved."));
        } finally {
          y.value = !1;
        }
      }
    }
    async function q(D) {
      var ee, J, he, H;
      const N = ++x;
      l.value.open = !1, n.value.focus(), i.value = null, h.value = "", a.value = !0;
      try {
        const Z = (await A(D.source, !0)).find((G) => G.key === D.key);
        if (!(Z != null && Z.text)) throw Error();
        if (N !== x || !a.value) return;
        if (Z.item && !Z.name) {
          const G = await b("/api/v1/catalog/variants?preview=" + encodeURIComponent(Z.item)).catch(() => null);
          Z.name = (J = (ee = G == null ? void 0 : G.rows) == null ? void 0 : ee.find((ve) => ve.item.id === Z.item)) == null ? void 0 : J.item.title;
        }
        if (N !== x || !a.value) return;
        i.value = Z, await xl(), await new Promise((G) => requestAnimationFrame(() => requestAnimationFrame(G))), N === x && a.value && ((he = s.value) != null && he.getClientRects().length) && ((H = s.value.closest("dialog")) != null && H.open) && await k(i.value);
      } catch {
        N === x && (h.value = e.t("این اعلان در دسترس نیست.", "Notification unavailable."));
      }
    }
    function M(D) {
      l.value.contains(D.target) || (l.value.open = !1);
    }
    return Vt(() => {
      U(), document.addEventListener("pointerdown", M);
      for (const D of t) window.addEventListener(D.key + "-count", U);
    }), Ft(() => {
      $++, x++, document.removeEventListener("pointerdown", M);
      for (const D of t) window.removeEventListener(D.key + "-count", U);
    }), (D, N) => {
      var ee;
      return u(), m(F, null, [
        v("details", {
          ref_key: "menu",
          ref: l,
          class: "head-queue",
          onToggle: N[1] || (N[1] = (J) => l.value.open && U()),
          onKeydown: N[2] || (N[2] = Gt((J) => {
            l.value.open = !1, n.value.focus();
          }, ["esc"]))
        }, [
          v("summary", {
            ref_key: "bell",
            ref: n,
            class: "head-icon",
            "aria-label": e.t("اعلان‌ها", "Notifications") + (d.value && !r.value ? " · " + p(g.value) + e.t(" جدید", " new") : "")
          }, [
            N[6] || (N[6] = v("svg", { "aria-hidden": "true" }, [
              v("use", { href: "/assets/navigation.svg#bell" })
            ], -1)),
            d.value && !r.value && g.value ? (u(), m("small", rd, f(p(g.value)), 1)) : P("", !0)
          ], 8, ud),
          v("div", null, [
            v("strong", null, f(e.t("اعلان‌ها", "Notifications")), 1),
            r.value ? (u(), m("p", dd, [
              W(f(e.t("دریافت اعلان‌ها ناموفق بود.", "Could not load notifications.")) + " ", 1),
              v("button", { onClick: U }, f(e.t("تلاش دوباره", "Retry")), 1)
            ])) : d.value ? o.value.length ? (u(), m("div", vd, [
              (u(!0), m(F, null, oe(o.value, (J) => (u(), m("button", {
                key: J.key,
                class: nt(["notice-row", { pending: !c.value.has(J.key) }]),
                disabled: y.value,
                onClick: (he) => q(J)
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
            }, f(e.t("مدیریت اعلان‌ها", "Manage notifications")), 1)) : P("", !0)
          ])
        ], 544),
        (u(), fe(Hs, { to: "body" }, [
          j(Lt, {
            modelValue: a.value,
            "onUpdate:modelValue": N[5] || (N[5] = (J) => a.value = J),
            class: "notice-detail",
            title: ((ee = i.value) == null ? void 0 : ee.source.title) || e.t("اعلان", "Notification")
          }, {
            default: ue(() => [
              i.value ? (u(), m("div", {
                key: 0,
                class: "notice-content",
                ref_key: "content",
                ref: s
              }, [
                i.value.author || i.value.name ? (u(), m("strong", yd, f([i.value.author, i.value.name].filter(Boolean).join(" · ")), 1)) : P("", !0),
                v("p", pd, f(i.value.text), 1),
                v("a", {
                  href: "#" + i.value.source.key + (i.value.item ? "?item=" + encodeURIComponent(i.value.item) : ""),
                  onClick: N[3] || (N[3] = (J) => a.value = !1)
                }, f(e.t("رفتن به صف بررسی", "Open moderation queue")), 9, gd)
              ], 512)) : h.value ? P("", !0) : (u(), m("p", bd, f(e.t("در حال دریافت…", "Loading…")), 1)),
              h.value ? (u(), m("p", kd, [
                W(f(h.value) + " ", 1),
                i.value ? (u(), m("button", {
                  key: 0,
                  disabled: y.value,
                  onClick: N[4] || (N[4] = (J) => k(i.value))
                }, f(e.t("ثبت دوباره", "Retry")), 9, wd)) : P("", !0)
              ])) : P("", !0)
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
      var $;
      if (!s.isConnected) return n();
      e.textContent = o, e.hidden = !1;
      const d = s.getBoundingClientRect(), h = e.offsetWidth, y = e.offsetHeight;
      let g = d.left + (d.width - h) / 2, p = d.top - y - 8;
      if (c) {
        const x = c.getBoundingClientRect();
        g = c.matches(":dir(rtl)") ? x.left - h - 8 : x.right + 8;
        const b = ($ = document.querySelector("body > header")) == null ? void 0 : $.getBoundingClientRect();
        p = Math.max(d.top + (d.height - y) / 2, ((b == null ? void 0 : b.bottom) ?? 0) + 4);
      } else s.closest(".workbar") ? (g = d.left > h + 8 ? d.left - h - 8 : d.right + 8, p = d.top + (d.height - y) / 2) : p < 6 && (p = d.bottom + 8);
      e.style.left = Math.max(6, Math.min(g, innerWidth - h - 6)) + "px", e.style.top = Math.max(6, Math.min(p, innerHeight - y - 6)) + "px";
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
  var o, c;
  const s = [];
  for (const [r, d] of Object.entries(e.paths))
    if (!(r === "/admin/api/ticket-assignees" || r.includes("/Me/") || r.startsWith("/my-") || r.includes("WalletTopUps") && t !== "order" || r.includes("/Debug/") || r.includes("/Callback/") || r.startsWith("/callback/")) && !(t === "wishlist" && r !== "/admin/api/popular-wishes") && !(t === "identity" && !r.startsWith("/admin/api/sessions")) && !(t === "catalog" && !r.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && r !== "/checkout/api/moderation" || t === "ratings" && r !== "/checkout/api/ratings/pending") && !(t === "notification" && r !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(r)) && !(t === "integration" && !r.startsWith("/integration/")) && !(t === "payment" && ["/v1/api/Payment", "/v1/api/Payment/Refund"].includes(r)) && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(r) || !a && r.startsWith("/signing-keys/"))))
      for (const [h, y] of Object.entries(d)) {
        if (!n && h !== "get") continue;
        const g = r.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((q) => !q.startsWith("{")), p = g[0], $ = g.at(-1), x = {
          get: r.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[h], b = l(
          Pd[r] || (Yi[$] ? (["keys", "Preferences"].includes($) ? x + " " : "") + Yi[$] : g.length > 1 ? x + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[$] || $) : x) + " " + (To[p] || { api: "فروشگاه", media: "رسانه" }[p] || p),
          h.toUpperCase() + " · " + g.join(" / ")
        ), A = ((o = y.requestBody) == null ? void 0 : o.content) || {};
        let U = Mn(e, ((c = A["application/json"]) == null ? void 0 : c.schema) || {});
        if (r === "/attributions/record" && t === "referral") {
          const { purchaseId: q, code: M } = U.properties;
          U = { type: "object", properties: { purchaseId: q, code: M }, required: ["purchaseId", "code"] };
        }
        const k = (y.parameters || []).filter(
          (q) => ["path", "query"].includes(q.in) && !(r === "/tickets/search" && q.name === "preview")
        );
        s.push({
          title: b,
          method: h,
          path: r,
          resource: p,
          params: k,
          schema: U,
          binary: !!y.requestBody && !A["application/json"],
          key: h + " " + r
        });
      }
  return s;
}
function Mn(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function La(e) {
  return Array.isArray(e) ? e.map(La) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, l]) => [t, La(l)])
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
const Ad = ["aria-label", "disabled"], Ud = ["src"], Ed = {
  key: 0,
  dir: "ltr"
}, Od = { class: "portrait-editor" }, Rd = ["src"], Md = ["disabled"], Nd = ["disabled"], jd = {
  key: 0,
  role: "alert"
}, Dd = ["disabled"], gn = "/admin/api/me", qd = {
  __name: "StaffCard",
  props: ["t", "owner"],
  setup(e) {
    const t = T(), l = T({}), n = T(!1), a = T(!1), i = T("");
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
      const d = r.target.files[0];
      if (r.target.value = "", !d) return;
      a.value = !0, i.value = "";
      let h;
      try {
        if (d.size > 8388608 || !["image/png", "image/jpeg", "image/webp"].includes(d.type)) throw Error();
        h = await createImageBitmap(d);
        const y = document.createElement("canvas"), g = Math.min(h.width, h.height);
        y.width = y.height = 256;
        const p = y.getContext("2d");
        p.fillStyle = "#fff", p.fillRect(0, 0, 256, 256), p.drawImage(h, (h.width - g) / 2, (h.height - g) / 2, g, g, 0, 0, 256, 256), l.value.portrait = y.toDataURL("image/jpeg", 0.88).split(",")[1];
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
          l.value.portrait !== t.value.portrait && (r.portrait = l.value.portrait), await Ke(gn, "put", r), t.value = await Ke(gn), n.value = !1;
        } catch {
          i.value = e.t("نام و شماره تماس را بررسی کنید.", "Check your details.");
        } finally {
          a.value = !1;
        }
      }
    }
    return (r, d) => {
      var h, y, g, p;
      return u(), m(F, null, [
        v("button", {
          class: "profile-button",
          "aria-haspopup": "dialog",
          "aria-label": e.t("نمایهٔ من", "My profile") + " " + (((h = t.value) == null ? void 0 : h.name) || ""),
          disabled: !t.value && !i.value,
          onClick: d[0] || (d[0] = ($) => t.value ? (l.value = { ...t.value }, i.value = "", n.value = !0) : s())
        }, [
          (y = t.value) != null && y.portrait ? (u(), m("img", {
            key: 0,
            class: "staff-photo",
            src: "data:image/jpeg;base64," + t.value.portrait,
            alt: ""
          }, null, 8, Ud)) : (u(), fe(Fe, {
            key: 1,
            class: "staff-placeholder",
            name: "user-round",
            size: 24
          })),
          v("span", null, [
            v("b", null, f(e.t("کاروانک", "Carvanak")), 1),
            v("small", null, f(((g = t.value) == null ? void 0 : g.name) || (!t.value && i.value ? e.t("تلاش دوباره", "Retry") : e.t("نمایهٔ من", "My profile"))), 1),
            (p = t.value) != null && p.phone ? (u(), m("bdi", Ed, f(t.value.phone), 1)) : P("", !0)
          ])
        ], 8, Ad),
        j(Lt, {
          modelValue: n.value,
          "onUpdate:modelValue": d[5] || (d[5] = ($) => n.value = $),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: ue(() => [
            v("form", {
              class: "staff-card-form",
              onSubmit: De(c, ["prevent"])
            }, [
              v("div", Od, [
                l.value.portrait ? (u(), m("img", {
                  key: 0,
                  class: "staff-photo",
                  src: "data:image/jpeg;base64," + l.value.portrait,
                  alt: ""
                }, null, 8, Rd)) : (u(), fe(Fe, {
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
                  onClick: d[1] || (d[1] = ($) => r.$refs.photoInput.click())
                }, f(e.t("انتخاب عکس", "Choose photo")), 9, Md),
                l.value.portrait ? (u(), m("button", {
                  key: 2,
                  type: "button",
                  disabled: a.value,
                  onClick: d[2] || (d[2] = ($) => l.value.portrait = "")
                }, f(e.t("حذف عکس", "Remove photo")), 9, Nd)) : P("", !0)
              ]),
              v("label", null, [
                W(f(e.t("نام و نام خانوادگی", "Full name")), 1),
                be(v("input", {
                  "onUpdate:modelValue": d[3] || (d[3] = ($) => l.value.name = $),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [We, l.value.name]
                ])
              ]),
              v("label", null, [
                W(f(e.t("شماره تماس", "Phone")), 1),
                be(v("input", {
                  "onUpdate:modelValue": d[4] || (d[4] = ($) => l.value.phone = $),
                  type: "tel",
                  dir: "ltr",
                  maxlength: "20",
                  autocomplete: "tel"
                }, null, 512), [
                  [We, l.value.phone]
                ])
              ]),
              i.value ? (u(), m("p", jd, f(i.value), 1)) : P("", !0),
              v("button", { disabled: a.value }, f(e.t("ذخیره", "Save")), 9, Dd)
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
function Ld(e, t, l) {
  const n = e.closest(".admin-search"), a = document.createElement("div"), i = document.createElement("div"), s = document.createElement("div");
  a.className = "workspace-results", a.hidden = !0, i.id = "workspace-options", i.setAttribute("role", "listbox"), i.setAttribute("aria-label", l("بخش‌های مدیریت", "Workspaces")), s.className = "search-empty", s.setAttribute("role", "status"), a.append(i, s), n.append(a), e.setAttribute("role", "combobox"), e.setAttribute("aria-autocomplete", "list"), e.setAttribute("aria-expanded", "false"), e.setAttribute("aria-controls", i.id);
  const o = t.map(($) => {
    var U, k, q;
    const x = $.textContent.trim(), b = ((q = (k = (U = $.closest("details")) == null ? void 0 : U.querySelector("summary")) == null ? void 0 : k.firstChild) == null ? void 0 : q.textContent) || "", A = $.hash === "#support" ? "تیکت ticket" : $.hash === "#payments" ? "کیف پول wallet" : "";
    return { link: $, title: x, group: b, terms: [x, b, $.hash.slice(1), A].map(jt) };
  });
  let c = -1, r = [];
  function d() {
    c = -1, a.hidden = !0, e.removeAttribute("aria-activedescendant"), e.setAttribute("aria-expanded", "false");
  }
  function h() {
    e.value = "", d();
  }
  function y($) {
    var b;
    if (!r.length) return;
    (b = i.children[c]) == null || b.setAttribute("aria-selected", "false"), c = ($ + r.length) % r.length;
    const x = i.children[c];
    x.setAttribute("aria-selected", "true"), e.setAttribute("aria-activedescendant", x.id), x.scrollIntoView({ block: "nearest" });
  }
  function g($) {
    var b;
    const x = (b = r[$]) == null ? void 0 : b.link;
    x && (h(), x.click(), e.blur());
  }
  function p() {
    const $ = jt(e.value);
    if (!$) return d();
    r = o.filter((x) => x.terms.some((b) => b.includes($))).sort((x, b) => Number(b.terms[0].includes($)) - Number(x.terms[0].includes($))), i.replaceChildren(), c = -1, e.removeAttribute("aria-activedescendant"), r.forEach(({ title: x, group: b }, A) => {
      const U = document.createElement("div");
      if (U.id = "workspace-option-" + A, U.setAttribute("role", "option"), U.setAttribute("aria-selected", "false"), U.textContent = x, b) {
        const k = document.createElement("small");
        k.textContent = b, U.append(k);
      }
      U.onclick = () => g(A), i.append(U);
    }), s.hidden = r.length > 0, s.textContent = r.length ? "" : l("بخشی پیدا نشد. نام کوتاه‌تری بنویسید.", "No match. Try a shorter name."), a.hidden = !1, a.scrollTop = 0, e.setAttribute("aria-expanded", "true"), y(0);
  }
  a.onmousedown = ($) => $.preventDefault(), e.addEventListener("input", p), e.addEventListener("focus", p), e.addEventListener("blur", d), e.addEventListener("keydown", ($) => {
    if (!$.isComposing) {
      if ($.key === "Escape") {
        $.preventDefault(), h();
        return;
      }
      a.hidden || ($.key === "Enter" && ($.preventDefault(), g(c)), ($.key === "ArrowDown" || $.key === "ArrowUp") && ($.preventDefault(), y(c + ($.key === "ArrowDown" ? 1 : -1))));
    }
  });
  for (const $ of t) $.addEventListener("click", h);
}
const Fd = [
  ["فروش و مالی", "Sales", "orders baskets invoices payments"],
  ["کالا و انبار", "Catalog", "products taxonomy inventory library"],
  ["ارتباط با مشتری", "Customers", "customers support messages reviews ratings"],
  ["موقعیت‌ها", "Locations", "locations provinces cities"],
  ["بازاریابی", "Marketing", "coupons referrals popular"],
  ["ویترین و محتوا", "Storefront", "navigation content themes"],
  ["مدیریت و اتصال", "Administration", "team connections licenses registry reference-integration"]
];
function Bd(e, t, l, n) {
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
  for (const [r, d, h] of [...Fd, ["سایر", "Other", ""]]) {
    const y = [...s].filter((A) => !h || h.split(" ").includes(A.hash.slice(1)));
    if (!y.length) continue;
    const g = document.createElement("details"), p = document.createElement("summary");
    g.dataset.group = d, p.textContent = l(r, d);
    const $ = document.createElement("small");
    $.className = "nav-count", $.textContent = y.length.toLocaleString(document.documentElement.lang), p.append($), g.append(p);
    const x = /* @__PURE__ */ new Map(), b = { catalog: l("کاتالوگ", "Catalog"), customer: l("مشتریان", "Customers"), identity: l("هویت", "Identity"), content: l("محتوا", "Content") };
    for (const A of y) {
      const U = A.dataset.module || "";
      if (d === "Locations" || !b[U] || y.filter((k) => k.dataset.module === U).length < 2) {
        g.append(A);
        continue;
      }
      if (!x.has(U)) {
        const k = document.createElement("details"), q = document.createElement("summary");
        k.dataset.group = d + "-" + U;
        const M = document.createElement("span");
        M.textContent = b[U], M.className = "branch-title", q.append(M), k.append(q), g.append(k), x.set(U, k), i.push(k), k.open = o[k.dataset.group] ?? !0, o[k.dataset.group] = k.open, q.addEventListener("click", () => {
          o[k.dataset.group] = !k.open, c();
        });
      }
      x.get(U).append(A);
    }
    for (const A of y) s.delete(A);
    g.open = o[d] ?? i.length === 0, o[d] = g.open, p.addEventListener("click", () => {
      o[d] = !g.open, c();
    }), i.push(g), e.append(g);
  }
  return Ld(t, a, l), function(d) {
    var h;
    for (const y of a)
      if (y.hash === d) {
        y.setAttribute("aria-current", "page");
        const g = y.closest("details");
        if (g) {
          g.open = !0;
          const p = (h = g.parentElement) == null ? void 0 : h.closest("details");
          p && (p.open = !0);
        }
        e.clientHeight && (e.scrollTop += y.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else y.removeAttribute("aria-current");
  };
}
const zd = ["for"], Wd = { class: "ck-entry" }, Hd = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], Kd = ["disabled"], Jd = ["aria-label", "disabled"], Gd = ["aria-label", "aria-multiselectable", "aria-busy", "id"], Xd = ["role", "aria-label"], Yd = { key: 0 }, Qd = ["data-value", "id", "aria-selected", "aria-disabled", "data-active", "onClick"], Zd = { "aria-hidden": "true" }, _d = {
  key: 0,
  role: "status"
}, ec = {
  key: 0,
  class: "ck-chips"
}, tc = ["disabled", "aria-label", "onClick"], lc = {
  key: 1,
  "aria-live": "polite"
}, Kt = {
  __name: "ComboBox",
  props: /* @__PURE__ */ ft({
    label: { type: String, required: !0 },
    options: { type: Array, required: !0 },
    required: Boolean,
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
  emits: /* @__PURE__ */ ft(["search"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = pt(e, "modelValue"), a = t, i = da(), s = T(), o = T(), c = T(!1), r = T(""), d = T(-1), h = le(
      () => l.multiple ? n.value ?? [] : n.value == null ? [] : [n.value]
    ), y = le(
      () => l.options.map(
        (H) => typeof H == "string" ? { value: H, label: H } : H
      )
    ), g = le(
      () => new Map(y.value.map((H) => [H.value, H.label]))
    ), p = le(
      () => y.value.map((H) => {
        const Z = l.grouped ? H.group || "سایر" : "";
        return {
          item: H,
          key: Z,
          term: jt(H.label + " " + Z + " " + (H.keywords || ""))
        };
      })
    ), $ = le(() => {
      const H = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const Z = jt(r.value);
      for (const { item: ve, key: Ce, term: Y } of p.value)
        Y.includes(Z) && (H.has(Ce) || H.set(Ce, []), H.get(Ce).push(ve));
      let G = 0;
      return Array.from(H, ([ve, Ce]) => ({
        name: ve,
        rows: Ce.map((Y) => ({ ...Y, index: G++ }))
      }));
    }), x = le(() => $.value.flatMap((H) => H.rows)), b = (H) => h.value.includes(H.value), A = (H) => H.disabled || !b(H) && l.multiple && l.max != null && h.value.length >= l.max, U = le(() => x.value.filter((H) => !A(H)));
    function k(H) {
      d.value = H, xl(
        () => {
          var Z, G;
          return (G = (Z = s.value) == null ? void 0 : Z.querySelector('[data-active="true"]')) == null ? void 0 : G.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function q() {
      var H;
      k(((H = U.value.find(b) || U.value[0]) == null ? void 0 : H.index) ?? -1);
    }
    He(U, () => {
      c.value && q();
    }), He(r, (H) => a("search", H)), He(
      () => l.disabled,
      (H) => {
        H && D();
      }
    );
    function M() {
      l.disabled || c.value || (c.value = !0, q());
    }
    function D() {
      c.value = !1, r.value = "", d.value = -1;
    }
    function N(H) {
      n.value = h.value.filter((Z) => Z !== H), o.value.focus();
    }
    function ee(H) {
      !H || A(H) || (l.multiple ? (b(H) ? N(H.value) : n.value = [...h.value, H.value], r.value = "") : (n.value = H.value, D()), o.value.focus());
    }
    function J(H) {
      if (H.isComposing) return;
      if (H.key === "Backspace" && l.multiple && !r.value && h.value.length) {
        H.preventDefault(), N(h.value.at(-1));
        return;
      }
      if (H.key === "Escape" && c.value) {
        H.preventDefault(), H.stopPropagation(), D();
        return;
      }
      if (H.key === "Tab") {
        D();
        return;
      }
      if (H.key === "Enter" || !l.searchable && H.key === " ") {
        H.preventDefault(), c.value ? ee(x.value[d.value]) : M();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(H.key) || l.searchable && ["Home", "End"].includes(H.key) && r.value)
        return;
      H.preventDefault();
      const Z = U.value, G = c.value;
      if (M(), !Z.length) return;
      const ve = Z.findIndex((Y) => Y.index === d.value), Ce = H.key === "Home" ? 0 : H.key === "End" ? Z.length - 1 : G ? (ve + (H.key === "ArrowDown" ? 1 : -1) + Z.length) % Z.length : H.key === "ArrowUp" ? Z.length - 1 : Math.max(ve, 0);
      k(Z[Ce].index);
    }
    function he(H) {
      var Z;
      !s.value.contains(H.target) && !((Z = s.value.closest("dialog")) != null && Z.contains(H.target)) && D();
    }
    return Vt(() => document.addEventListener("pointerdown", he)), Ft(() => document.removeEventListener("pointerdown", he)), (H, Z) => (u(), m("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: Z[5] || (Z[5] = (G) => {
        s.value.contains(G.relatedTarget) || D();
      })
    }, [
      v("label", { for: B(i) }, f(e.label), 9, zd),
      v("div", Wd, [
        v("input", {
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !h.value.some((G) => G != null && G !== ""),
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
          onKeydown: J,
          onClick: M,
          onInput: Z[0] || (Z[0] = (G) => {
            M(), r.value = G.target.value;
          })
        }, null, 40, Hd),
        e.clearable && h.value.length ? (u(), m("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: Z[1] || (Z[1] = (G) => {
            n.value = e.multiple ? [] : null, D(), o.value.focus();
          })
        }, " × ", 8, Kd)) : P("", !0),
        v("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": c.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: Z[2] || (Z[2] = De(() => {
          }, ["prevent"])),
          onClick: Z[3] || (Z[3] = (G) => {
            o.value.focus(), c.value ? D() : M();
          })
        }, [...Z[6] || (Z[6] = [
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
        ])], 40, Jd)
      ]),
      be(v("div", {
        class: "ck-list",
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: B(i) + "-list",
        onMousedown: Z[4] || (Z[4] = De(() => {
        }, ["prevent"]))
      }, [
        (u(!0), m(F, null, oe($.value, (G) => (u(), m("div", {
          key: G.name,
          role: G.name ? "group" : void 0,
          "aria-label": G.name || void 0
        }, [
          G.name ? (u(), m("strong", Yd, f(G.name), 1)) : P("", !0),
          (u(!0), m(F, null, oe(G.rows, (ve) => (u(), m("div", {
            key: ve.value,
            "data-value": ve.value,
            role: "option",
            id: B(i) + "-opt" + ve.index,
            "aria-selected": b(ve),
            "aria-disabled": !!A(ve),
            "data-active": d.value === ve.index,
            onClick: (Ce) => ee(ve)
          }, [
            W(f(ve.label), 1),
            v("span", Zd, f(b(ve) ? "✓" : ""), 1)
          ], 8, Qd))), 128))
        ], 8, Xd))), 128)),
        x.value.length ? P("", !0) : (u(), m("p", _d, f(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Gd), [
        [$l, c.value]
      ]),
      e.multiple && h.value.length ? (u(), m("div", ec, [
        (u(!0), m(F, null, oe(h.value, (G) => (u(), m("span", {
          class: "pill",
          key: G
        }, [
          W(f(g.value.get(G) ?? G), 1),
          v("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (g.value.get(G) ?? G),
            onClick: (ve) => N(G)
          }, " × ", 8, tc)
        ]))), 128))
      ])) : P("", !0),
      e.multiple && e.max != null ? (u(), m("small", lc, f(h.value.length) + " از " + f(e.max) + " انتخاب شده", 1)) : P("", !0)
    ], 544));
  }
}, Ye = {
  __name: "SelectBox",
  setup(e) {
    const t = T(), l = Al([]), n = T(), a = T(""), i = T(!1), s = T(!1);
    let o = "";
    function c() {
      var p, $, x;
      const d = (p = t.value) == null ? void 0 : p.querySelector("select");
      if (!d) return;
      const h = Array.from(d.options, (b, A) => ({ label: b.label, value: A, disabled: b.disabled })), y = JSON.stringify(h);
      y !== o && (l.value = h, o = y), n.value = d.selectedIndex < 0 ? null : d.selectedIndex, i.value = d.disabled, s.value = d.required && !d.value;
      const g = d.closest("label");
      a.value = d.getAttribute("aria-label") || ((x = ($ = g == null ? void 0 : g.firstChild) == null ? void 0 : $.textContent) == null ? void 0 : x.trim()) || d.name || "انتخاب";
    }
    function r(d) {
      const h = t.value.querySelector("select");
      h.selectedIndex = d, h.dispatchEvent(new Event("change", { bubbles: !0 })), xl(c);
    }
    return Vt(c), Ys(c), (d, h) => (u(), m("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      v("span", {
        hidden: "",
        onChange: c,
        onInvalidCapture: h[0] || (h[0] = De((y) => {
          var g;
          return (g = t.value.querySelector("input")) == null ? void 0 : g.focus();
        }, ["prevent"]))
      }, [
        $t(d.$slots, "default")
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
}, ac = { class: "dt-photo" }, nc = ["src", "alt"], Qi = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, l = T(!1);
    return He(
      () => t.src,
      () => l.value = !1
    ), (n, a) => (u(), m("span", ac, [
      e.src && !l.value ? (u(), m("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: a[0] || (a[0] = (i) => l.value = !0)
      }, null, 40, nc)) : (u(), fe(Fe, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function ic(e, t, { search: l = "", filters: n = {}, sort: a = [], locale: i = "fa" }) {
  const s = jt(l), o = t.filter((h) => h.searchable !== !1), c = [];
  for (const { key: h, type: y } of t) {
    const g = n[h];
    if (g != null) {
      if (y === "number" || y === "date") {
        const p = y === "number" ? ($) => Number(
          String($).replace(/[۰-۹٠-٩]/g, (x) => x.charCodeAt(0) & 15)
        ) : String;
        for (const $ of ["min", "max"]) {
          if (g[$] == null || g[$] === "") continue;
          const x = p(g[$]);
          c.push(
            (b) => b[h] != null && b[h] !== "" && ($ === "min" ? p(b[h]) >= x : p(b[h]) <= x)
          );
        }
      } else if (Array.isArray(g)) {
        if (g.length) {
          const p = new Set(g);
          c.push(($) => p.has($[h]));
        }
      } else if (jt(g)) {
        const p = jt(g);
        c.push(($) => jt($[h]).includes(p));
      }
    }
  }
  const r = s || c.length ? e.filter(
    (h) => c.every((y) => y(h)) && (!s || o.some((y) => jt(h[y.key]).includes(s)))
  ) : e;
  if (!a.length) return r;
  const d = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return r.slice().sort((h, y) => {
    for (const { key: g, desc: p } of a) {
      const $ = h[g], x = y[g];
      if ($ == null && x == null) continue;
      if ($ == null || x == null) return $ == null ? 1 : -1;
      const b = typeof $ == "number" && typeof x == "number" ? $ - x : d($, x);
      if (b) return p ? -b : b;
    }
    return 0;
  });
}
function sc(e, t, l) {
  return l ? e.slice((t - 1) * l, t * l) : e;
}
function oc(e, t, l) {
  const n = e.find((i) => i.key === t), a = l ? e.slice() : [];
  return n ? n.desc ? a.filter((i) => i.key !== t) : l ? a.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...a, { key: t, desc: !1 }];
}
function uc(e, t) {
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
  return ye(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (a = l.default) == null ? void 0 : a.call(l),
      t && ye(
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
const Nn = ({ skeleton: e, label: t = "در حال بارگذاری" }) => ye("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  ye("span", { class: e ? "ck-hidden" : "ck-spin" }),
  ye("span", { class: e ? "ck-hidden" : "" }, t)
]);
Nn.props = { skeleton: Boolean, label: String };
const ri = ({ title: e }, { slots: t }) => {
  var l, n;
  return ye("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    ye("h3", e),
    (n = t.default) == null ? void 0 : n.call(t)
  ]);
};
ri.props = ["title"];
const fa = ({ modelValue: e, total: t, edges: l, label: n = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
  const s = (c, r) => ye(
    "button",
    {
      type: "button",
      "aria-label": r || (a === "fa" ? "صفحهٔ " : "Page ") + c.toLocaleString(a),
      disabled: c < 1 || c > t || l && !!r && c === e,
      "aria-current": !r && e === c ? "page" : void 0,
      onClick: () => i("update:modelValue", c)
    },
    r ? ye("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": !0, style: { transform: ["اول", "First", "قبلی", "Previous"].includes(r) === (a === "fa") ? "rotate(180deg)" : "none" } }, [ye("path", { fill: "none", stroke: "currentColor", "stroke-width": 2, d: ["اول", "First", "آخر", "Last"].includes(r) ? "M12 6l-6 6 6 6 M19 6l-6 6 6 6" : "M15 6l-6 6 6 6" })]) : c.toLocaleString(a)
  ), o = Math.max(1, Math.min(e - 1, t - 2));
  return ye("nav", { class: "ck-pages", "aria-label": n }, [
    l && s(1, a === "fa" ? "اول" : "First"),
    s(e - 1, a === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (c, r) => s(o + r)),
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
const rc = { class: "ck-search" }, dc = ["aria-label", "placeholder", "onKeydown"], cc = {
  __name: "SearchBox",
  props: /* @__PURE__ */ ft({
    label: { default: "جست‌وجو" },
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = pt(e, "modelValue"), n = T(l.value);
    let a;
    He(l, (c) => {
      clearTimeout(a), n.value = c;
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
    return Ft(() => clearTimeout(a)), (c, r) => (u(), m("label", rc, [
      $t(c.$slots, "default"),
      be(v("input", {
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": r[0] || (r[0] = (d) => n.value = d),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: o,
        onKeydown: [
          Gt(De(i, ["prevent"]), ["enter"]),
          Gt(De(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, dc), [
        [We, n.value]
      ])
    ]));
  }
}, fc = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], vc = {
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
      e.busy ? (u(), m("span", vc)) : $t(t.$slots, "icon", { key: 1 }),
      $t(t.$slots, "default")
    ], 10, fc));
  }
}, cl = 864e5, mc = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), hc = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), Ul = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function on(e) {
  const {
    month: t,
    day: l,
    year: n
  } = Object.fromEntries(
    mc.formatToParts(e * cl).map((a) => [a.type, Number(a.value)])
  );
  return { year: n, month: t, date: l };
}
const jn = (e) => new Date(e * cl).toISOString().slice(0, 10), ba = (e) => Date.parse(e + "T00:00:00Z") / cl;
function bn() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / cl;
}
function yc(e) {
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
function pc(e) {
  const t = Ao(e);
  if (!t) return null;
  const [l, n, a] = t;
  if (l < 1200 || l > 1599 || n < 1 || n > 12 || a < 1 || a > 31) return null;
  const i = un(l, n) + a - 1;
  return on(i).month === n ? i : null;
}
const gc = { months: hc, parts: on, start: un, display: yc, parse: pc }, Uo = {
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
}, bc = { class: "ck-field" }, kc = ["for"], wc = { class: "ck-date" }, Cc = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], $c = ["aria-label", "disabled"], Sc = ["id"], xc = ["aria-label"], Vc = { class: "between" }, Ic = { class: "ck-month" }, Pc = ["disabled"], Tc = ["value"], Ac = ["value", "disabled"], Uc = ["value"], Ec = ["value"], Oc = ["disabled"], Rc = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], Mc = { class: "ck-actions" }, Nc = ["disabled"], Fa = {
  __name: "DatePicker",
  props: /* @__PURE__ */ ft({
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
      () => t.calendar === "gregory" ? Uo : gc
    ), n = (I) => l.value.parts(I), a = (I, S) => l.value.start(I, S), i = (I) => l.value.display(I), s = (I) => l.value.parse(I), o = le(() => l.value.months), c = pt(e, "modelValue"), r = da(), d = T(), h = T(), y = T(""), g = T(""), p = T(bn()), $ = T(bn()), x = le(
      () => t.min ? Math.max(Zi, ba(t.min)) : Zi
    ), b = le(
      () => t.max ? Math.min(_i, ba(t.max)) : _i
    ), A = le(() => c.value ? ba(c.value) : null), U = le(() => n(p.value)), k = le(() => a(U.value.year, U.value.month)), q = le(
      () => U.value.month === 12 ? a(U.value.year + 1) : a(U.value.year, U.value.month + 1)
    ), M = le(
      () => Array.from(
        { length: Math.max(0, n(b.value).year - n(x.value).year + 1) },
        (I, S) => n(x.value).year + S
      )
    );
    function D(I) {
      return I >= x.value && I <= b.value;
    }
    function N(I = "") {
      var S;
      g.value = I, (S = h.value) == null || S.setCustomValidity(I);
    }
    function ee(I) {
      N(
        I == null ? y.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : D(I) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    He(
      [c, h, l],
      ([I]) => {
        const S = I ? ba(I) : null;
        y.value = S === null ? "" : Number.isFinite(S) ? i(S) : I, I ? ee(S) : N();
      },
      { immediate: !0 }
    ), He([x, b], () => ee(s(y.value)));
    function J() {
      const I = s(y.value);
      ee(I), g.value || (c.value = I === null ? "" : jn(I), I !== null && (y.value = i(I)));
    }
    function he(I) {
      D(I) && (c.value = jn(I), y.value = i(I), N(), d.value.close());
    }
    function H() {
      y.value = "", c.value = "", N(), d.value.close(), h.value.focus();
    }
    function Z(I, S = !0) {
      p.value = Math.max(x.value, Math.min(b.value, I)), S && xl(() => {
        var C;
        return (C = d.value.querySelector('[tabindex="0"]')) == null ? void 0 : C.focus();
      });
    }
    function G() {
      $.value = bn(), d.value.showModal(), Z(Number.isFinite(A.value) ? A.value : $.value);
    }
    function ve(I, S, C = !1) {
      const w = S === 12 ? a(I + 1) : a(I, S + 1);
      Z(Math.min(a(I, S) + U.value.date - 1, w - 1), C);
    }
    function Ce(I, S = !1) {
      const { year: C, month: w } = n(I > 0 ? q.value : k.value - 1);
      ve(C, w, S);
    }
    function Y(I) {
      const S = p.value, C = getComputedStyle(d.value).direction === "rtl", w = {
        ArrowLeft: C ? 1 : -1,
        ArrowRight: C ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -kn(S),
        End: 6 - kn(S)
      }[I.key];
      if (w !== void 0) Z(S + w);
      else if (["PageUp", "PageDown"].includes(I.key)) {
        const ie = I.key === "PageUp" ? -1 : 1;
        I.shiftKey ? ve(U.value.year + ie, U.value.month, !0) : Ce(ie, !0);
      } else return;
      I.preventDefault();
    }
    return (I, S) => (u(), m("div", bc, [
      v("label", { for: B(r) }, f(e.label), 9, kc),
      v("div", wc, [
        be(v("input", {
          ref_key: "input",
          ref: h,
          id: B(r),
          "onUpdate:modelValue": S[0] || (S[0] = (C) => y.value = C),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!g.value,
          "aria-describedby": B(r) + "hint",
          onInput: S[1] || (S[1] = (C) => N()),
          onInvalid: S[2] || (S[2] = (C) => ee(s(y.value))),
          onBlur: J,
          onKeydown: [
            Gt(De(J, ["prevent"]), ["enter"]),
            Gt(De(G, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, Cc), [
          [We, y.value]
        ]),
        v("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || x.value > b.value,
          onClick: G
        }, [...S[10] || (S[10] = [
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
        ])], 8, $c)
      ]),
      v("small", {
        id: B(r) + "hint",
        "aria-live": "polite",
        class: nt({ "ck-error": g.value })
      }, f(g.value || "سال / ماه / روز"), 11, Sc),
      v("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: d,
        "aria-label": "انتخاب " + e.label,
        onClick: S[9] || (S[9] = De((C) => d.value.close(), ["self"]))
      }, [
        v("div", null, [
          v("div", Vc, [
            v("strong", null, f(e.label), 1),
            v("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: S[3] || (S[3] = (C) => d.value.close())
            }, " × ")
          ]),
          v("div", Ic, [
            v("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: k.value <= x.value,
              onClick: S[4] || (S[4] = (C) => Ce(-1))
            }, " ‹ ", 8, Pc),
            j(Ye, null, {
              default: ue(() => [
                v("select", {
                  "aria-label": "ماه",
                  value: U.value.month,
                  onChange: S[5] || (S[5] = (C) => ve(U.value.year, +C.target.value))
                }, [
                  (u(!0), m(F, null, oe(o.value, (C, w) => (u(), m("option", {
                    key: C,
                    value: w + 1,
                    disabled: w + 1 < (U.value.year === n(x.value).year ? n(x.value).month : 1) || w + 1 > (U.value.year === n(b.value).year ? n(b.value).month : 12)
                  }, f(C), 9, Ac))), 128))
                ], 40, Tc)
              ]),
              _: 1
            }),
            j(Ye, null, {
              default: ue(() => [
                v("select", {
                  "aria-label": "سال",
                  value: U.value.year,
                  onChange: S[6] || (S[6] = (C) => ve(+C.target.value, U.value.month))
                }, [
                  (u(!0), m(F, null, oe(M.value, (C) => (u(), m("option", {
                    key: C,
                    value: C
                  }, f(B(Ul)(C)), 9, Ec))), 128))
                ], 40, Uc)
              ]),
              _: 1
            }),
            v("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: q.value > b.value,
              onClick: S[7] || (S[7] = (C) => Ce(1))
            }, " › ", 8, Oc)
          ]),
          v("div", {
            class: "ck-grid",
            onKeydown: Y
          }, [
            (u(), m(F, null, oe(["ش", "ی", "د", "س", "چ", "پ", "ج"], (C) => v("small", { key: C }, f(C), 1)), 64)),
            (u(!0), m(F, null, oe(B(kn)(k.value), (C) => (u(), m("span", {
              key: "pad" + C
            }))), 128)),
            (u(!0), m(F, null, oe(q.value - k.value, (C) => (u(), m("button", {
              type: "button",
              key: C,
              "aria-label": B(Ul)(C) + " " + o.value[U.value.month - 1] + " " + B(Ul)(U.value.year),
              tabindex: k.value + C - 1 === p.value ? 0 : -1,
              disabled: !D(k.value + C - 1),
              "aria-current": k.value + C - 1 === $.value ? "date" : void 0,
              "aria-pressed": k.value + C - 1 === A.value,
              onClick: (w) => he(k.value + C - 1)
            }, f(B(Ul)(C)), 9, Rc))), 128))
          ], 32),
          v("div", Mc, [
            v("button", {
              type: "button",
              disabled: !D($.value),
              onClick: S[8] || (S[8] = (C) => he($.value))
            }, " امروز", 8, Nc),
            e.required ? P("", !0) : (u(), m("button", {
              key: 0,
              type: "button",
              onClick: H
            }, " پاک کردن "))
          ])
        ])
      ], 8, xc)
    ]));
  }
}, jc = { class: "ck-field" }, Dc = ["for"], qc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Lc = ["value"], Fc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Bc = ["aria-required", "id", "aria-describedby", "aria-invalid"], zc = ["id"], Wc = { key: 0 }, Ze = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ ft({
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
    return (n, a) => (u(), m("div", jc, [
      v("label", { for: B(l) }, f(e.label), 9, Dc),
      e.options ? (u(), fe(Ye, { key: 0 }, {
        default: ue(() => [
          be(v("select", dl(n.$attrs, {
            "aria-required": !!n.$attrs.required || n.$attrs.required === "",
            id: B(l),
            "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
            "aria-describedby": B(l) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (u(!0), m(F, null, oe(e.options, (i) => (u(), m("option", {
              key: i,
              value: i
            }, f(i), 9, Lc))), 128))
          ], 16, qc), [
            [it, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? be((u(), m("textarea", dl({ key: 1 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: B(l),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": B(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Fc)), [
        [We, t.value]
      ]) : be((u(), m("input", dl({ key: 2 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: B(l),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": B(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Bc)), [
        [Po, t.value]
      ]),
      v("small", {
        id: B(l) + "-hint",
        class: nt({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        W(f(e.error || e.help), 1),
        e.counter && !e.error && n.$attrs.maxlength ? (u(), m("span", Wc, f(String(t.value ?? "").length) + " از " + f(n.$attrs.maxlength) + " نویسه", 1)) : P("", !0)
      ], 10, zc)
    ]));
  }
}), Hc = {
  key: 0,
  role: "group",
  class: "inline-filters",
  "aria-label": "فیلتر ستون‌ها"
}, Kc = { key: 1 }, Jc = { class: "row" }, Gc = {
  __name: "TableFilters",
  props: /* @__PURE__ */ ft({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ft(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = pt(e, "modelValue"), a = t, i = T({});
    He(n, (o) => {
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
    return (o, c) => n.value ? (u(), m("div", Hc, [
      n.value ? (u(), m("form", {
        key: 0,
        class: "dt-form",
        onSubmit: De(s, ["prevent"])
      }, [
        (u(!0), m(F, null, oe(e.columns, (r) => (u(), m(F, {
          key: r.key
        }, [
          r.options ? (u(), fe(Kt, {
            key: 0,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (d) => i.value[r.key] = d,
            label: r.label,
            options: r.options,
            searchable: "",
            multiple: "",
            clearable: ""
          }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : r.type === "date" || r.type === "number" ? (u(), m("fieldset", Kc, [
            v("legend", null, f(r.label), 1),
            r.type === "date" ? (u(), m(F, { key: 0 }, [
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
            ], 64)) : (u(), m(F, { key: 1 }, [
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
          ])) : (u(), fe(Ze, {
            key: 2,
            label: r.label,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (d) => i.value[r.key] = d
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        v("div", Jc, [
          j(lt, { type: "submit" }, {
            default: ue(() => [...c[1] || (c[1] = [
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
            default: ue(() => [...c[2] || (c[2] = [
              W("پاک کردن همه", -1)
            ])]),
            _: 1
          })
        ])
      ], 32)) : P("", !0)
    ])) : P("", !0);
  }
}, Xc = ["data-view", "data-density"], Yc = { class: "dt-head" }, Qc = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, Zc = ["title", "aria-label", "aria-pressed", "onClick"], _c = {
  key: 0,
  class: "dt-tools dt-primary"
}, ef = { key: 0 }, tf = ["aria-expanded"], lf = {
  key: 2,
  class: "inline-config",
  role: "group",
  "aria-label": "تنظیمات نمایش"
}, af = { class: "dt-form" }, nf = { key: 0 }, sf = { key: 1 }, of = ["checked", "disabled", "onChange"], uf = ["aria-pressed", "aria-label", "onClick"], rf = ["disabled", "aria-label", "onClick"], df = ["disabled", "aria-label", "onClick"], cf = { key: 2 }, ff = {
  key: 3,
  class: "dt-tools"
}, vf = ["onClick"], mf = {
  key: 4,
  class: "dt-tools dt-selection"
}, hf = {
  key: 5,
  class: "dt-cardtools"
}, yf = { key: 0 }, pf = ["disabled", "checked", "indeterminate"], gf = ["value"], bf = ["onClick"], kf = {
  key: 6,
  class: "dt-records"
}, wf = ["onClick"], Cf = { class: "dt-record-top" }, $f = ["type", "name", "aria-label", "checked", "onChange"], Sf = { class: "dt-record-title" }, xf = ["aria-expanded", "onClick"], Vf = {
  key: 1,
  class: "dt-description"
}, If = ["aria-label", "aria-busy"], Pf = ["aria-label"], Tf = {
  key: 0,
  style: { width: "48px" }
}, Af = {
  key: 1,
  style: { width: "48px" }
}, Uf = {
  key: 0,
  scope: "col"
}, Ef = ["disabled", "checked", "indeterminate"], Of = {
  key: 1,
  class: "ck-hidden"
}, Rf = {
  key: 1,
  scope: "col"
}, Mf = ["aria-sort"], Nf = ["onClick", "title"], jf = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], Df = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, qf = { key: 0 }, Lf = ["onClick"], Ff = { key: 0 }, Bf = ["type", "name", "aria-label", "checked", "onChange"], zf = { key: 1 }, Wf = ["aria-label", "aria-expanded", "onClick"], Hf = {
  key: 2,
  class: "dt-actions"
}, Kf = { class: "record-actions" }, Jf = { key: 0 }, Gf = ["colspan"], Xf = {
  key: 8,
  class: "dt-message"
}, Yf = {
  key: 9,
  class: "dt-message"
}, Qf = {
  key: 10,
  class: "dt-message"
}, Zf = {
  key: 11,
  class: "dt-foot"
}, _f = {
  key: 0,
  class: "page-size"
}, ev = ["value"], tv = { "aria-live": "polite" }, Il = {
  __name: "DataTable",
  props: /* @__PURE__ */ ft({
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
  emits: /* @__PURE__ */ ft(["open", "retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const l = e, n = t;
    function a(X, K) {
      var R;
      !X.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((R = window.getSelection()) != null && R.toString()) && n("open", K);
    }
    const i = pt(e, "selected"), s = le(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), o = T(!1), c = da(), r = T(1), d = T(l.sizes[0]), h = T(""), y = T({}), g = T([]), p = T(/* @__PURE__ */ new Set()), $ = T(!1), x = T(!1), b = Al({ rows: [], total: 0 }), A = T(!1), U = T(!1), k = T(0), q = le(() => l.loading || A.value), M = le(
      () => l.error || (U.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), D = (X) => X.toLocaleString(l.locale), N = (X) => X[l.rowKey], ee = le(
      () => l.columns.filter((X) => X.filterable !== !1)
    ), J = le((X) => {
      const K = {
        locale: l.locale,
        search: s.value.search ? h.value : "",
        sort: s.value.sort ? g.value : [],
        filters: s.value.filters ? { ...y.value } : {}
      };
      return X && X.search === K.search && X.locale === K.locale && JSON.stringify(X.sort) === JSON.stringify(K.sort) && JSON.stringify(X.filters) === JSON.stringify(K.filters) ? X : K;
    }), he = le(() => s.value.pagination ? d.value : 0);
    He(
      [J, he],
      () => {
        r.value = 1, p.value.clear();
      },
      { flush: "sync" }
    ), He(
      () => l.sizes,
      (X) => {
        X.includes(d.value) || (d.value = X[0]);
      }
    ), He(
      () => s.value.selection,
      () => i.value = []
    ), He(
      () => s.value.multiSort,
      (X) => {
        X || (g.value = g.value.slice(0, 1));
      }
    );
    const H = le(
      () => l.loadPage ? b.value.rows : ic(l.rows, l.columns, J.value)
    ), Z = le(
      () => l.loadPage ? b.value.total : H.value.length
    ), G = le(
      () => he.value ? Math.max(1, Math.ceil(Z.value / he.value)) : 1
    );
    He([r], () => p.value.clear()), He(G, (X) => {
      r.value > X && (r.value = X);
    });
    const ve = le(
      () => l.loadPage ? H.value : sc(H.value, r.value, he.value)
    );
    He(ve, (X) => n("visible", X), { immediate: !0 }), He(
      [() => l.loadPage, J, r, he, k],
      async ([X, K, R, xe], ut, Oe) => {
        if (A.value = !1, U.value = !1, !X) return;
        const et = new AbortController();
        Oe(() => et.abort()), A.value = !0;
        try {
          const O = await X(
            {
              ...K,
              sort: JSON.parse(JSON.stringify(K.sort)),
              filters: JSON.parse(JSON.stringify(K.filters)),
              page: R,
              size: xe
            },
            et.signal
          );
          if (et.signal.aborted) return;
          if (!Array.isArray(O.rows) || !Number.isSafeInteger(O.total) || O.total < 0)
            throw Error("Invalid page");
          b.value = O, n("loaded", O.total);
        } catch (O) {
          et.signal.aborted || (U.value = !0, n("load-error", O));
        } finally {
          et.signal.aborted || (A.value = !1);
        }
      },
      { immediate: !0 }
    );
    function Ce() {
      k.value++, n("retry");
    }
    const Y = le(() => new Set(i.value)), I = le(
      () => ve.value.filter((X) => Y.value.has(N(X))).length
    );
    function S(X) {
      const K = new Set(i.value);
      for (const R of ve.value)
        X ? K.add(N(R)) : K.delete(N(R));
      i.value = [...K];
    }
    function C(X, K) {
      const R = N(X);
      i.value = s.value.selection === "single" ? [R] : K ? [...i.value, R] : i.value.filter((xe) => xe !== R);
    }
    function w(X) {
      p.value.has(X) ? p.value.delete(X) : p.value.add(X);
    }
    const ie = le(
      () => l.storageKey && s.value.persist ? "ck:table:1:" + l.storageKey : null
    ), Re = T(!0);
    function Le() {
      try {
        return ie.value ? JSON.parse(localStorage.getItem(ie.value)) : null;
      } catch {
        return Re.value = !1, null;
      }
    }
    const Me = Le();
    l.sizes.includes(Me == null ? void 0 : Me.size) && (d.value = Me.size);
    const Pe = T(ga(l.columns, Me));
    He(ie, () => {
      Re.value = !0;
      const X = Le();
      Pe.value = ga(l.columns, X), d.value = l.sizes.includes(X == null ? void 0 : X.size) ? X.size : l.sizes[0];
    }), He(
      () => l.columns,
      (X) => Pe.value = ga(X, Pe.value)
    );
    const Qe = T(!1);
    He(
      [Pe, d, Qe],
      ([X, K, R]) => {
        if (ie.value && !R)
          try {
            localStorage.setItem(ie.value, JSON.stringify({ ...X, size: K })), Re.value = !0;
          } catch {
            Re.value = !1;
          }
      },
      { deep: !0 }
    );
    const at = le(
      () => ["density", "hide", "reorder", "pin"].some((X) => s.value[X])
    ), pe = le(() => new Map(l.columns.map((X) => [X.key, X]))), _ = le(() => s.value.pin ? Pe.value.pin : null), se = le(() => (s.value.reorder ? Pe.value.order : [...pe.value.keys()]).filter((K) => !s.value.hide || !Pe.value.hidden.includes(K)).map((K) => pe.value.get(K)).sort((K, R) => +(R.key === _.value) - +(K.key === _.value))), V = le(
      () => +!!s.value.selection + +!!s.value.details + +!!s.value.actions
    );
    function E(X, K) {
      const R = Pe.value.order;
      R.splice(X + K, 0, ...R.splice(X, 1));
    }
    function L(X) {
      return s.value.resize ? Pe.value.widths[X.key] : X.width || 150;
    }
    function ae(X, K) {
      Pe.value.widths[X.key] = Math.max(100, Math.min(600, K));
    }
    function Q(X) {
      return getComputedStyle(X).direction === "rtl";
    }
    function te(X, K) {
      const R = X.currentTarget, xe = Q(R) ? -1 : 1, ut = L(K), Oe = X.clientX;
      R.setPointerCapture(X.pointerId), Qe.value = !0, R.onpointermove = (et) => ae(K, ut + xe * (et.clientX - Oe)), R.onlostpointercapture = () => {
        R.onpointermove = null, Qe.value = !1;
      };
    }
    function de(X) {
      return J.value.sort.find((K) => K.key === X.key);
    }
    function ce(X, K) {
      g.value = oc(
        g.value,
        X.key,
        s.value.multiSort && (K.shiftKey || o.value)
      );
    }
    function re() {
      const X = uc(
        l.loadPage ? ve.value : H.value,
        se.value.filter((R) => R.exportable !== !1)
      ), K = document.createElement("a");
      K.href = URL.createObjectURL(
        new Blob([X], { type: "text/csv;charset=utf-8" })
      ), K.download = l.title + ".csv", K.click(), setTimeout(() => URL.revokeObjectURL(K.href), 1e3);
    }
    const ne = T(), Ve = T(!1), ge = T(""), ke = T(!1), $e = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, Ae = le(
      () => l.views.includes(ge.value) ? ge.value : Ve.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let ze;
    Vt(() => {
      l.views.length > 1 && (ze = new ResizeObserver(
        ([X]) => Ve.value = X.contentRect.width < 580
      ), ze.observe(ne.value));
    }), Ft(() => ze == null ? void 0 : ze.disconnect());
    const Ue = le(() => l.imageKey && s.value.images !== !1), st = T("");
    return (X, K) => (u(), m("section", {
      ref_key: "host",
      ref: ne,
      class: nt(["dt", { "dt-more": ke.value }]),
      "data-view": Ae.value,
      "data-density": s.value.density ? Pe.value.density : "normal"
    }, [
      v("div", Yc, [
        v("h2", null, [
          W(f(e.title) + " ", 1),
          v("small", null, f(D(Z.value)), 1)
        ]),
        e.views.length > 1 ? (u(), m("div", Qc, [
          (u(!0), m(F, null, oe(e.views, (R) => (u(), m("button", {
            type: "button",
            key: R,
            title: $e[R][0],
            "aria-label": $e[R][0],
            "aria-pressed": Ae.value === R,
            onClick: (xe) => ge.value = R
          }, [
            j(Fe, {
              name: $e[R][1],
              size: 17
            }, null, 8, ["name"]),
            v("span", null, f($e[R][0]), 1)
          ], 8, Zc))), 128))
        ])) : P("", !0),
        $t(X.$slots, "toolbar")
      ]),
      s.value.search || s.value.filters || at.value || s.value.csv || s.value.multiSort && s.value.sort ? (u(), m("div", _c, [
        s.value.search ? (u(), fe(cc, {
          key: 0,
          delay: e.delay,
          modelValue: h.value,
          "onUpdate:modelValue": K[0] || (K[0] = (R) => h.value = R),
          label: "جست‌وجو در " + e.title
        }, {
          default: ue(() => [
            j(Fe, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["delay", "modelValue", "label"])) : P("", !0),
        s.value.filters ? (u(), fe(lt, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": x.value,
          onClick: K[1] || (K[1] = (R) => {
            x.value = !x.value, $.value = !1, ke.value = !1;
          })
        }, {
          default: ue(() => [
            j(Fe, {
              name: "funnel",
              size: 16
            }),
            K[19] || (K[19] = W("فیلتر ", -1)),
            Object.keys(y.value).length ? (u(), m("span", ef, f(D(Object.keys(y.value).length)), 1)) : P("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : P("", !0),
        at.value || s.value.csv || s.value.sort && s.value.multiSort ? (u(), m("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": ke.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: K[2] || (K[2] = (R) => {
            ke.value = !ke.value, $.value = !1, x.value = !1;
          })
        }, [
          j(Fe, { name: "ellipsis" })
        ], 8, tf)) : P("", !0),
        s.value.sort && s.value.multiSort ? be((u(), fe(lt, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": o.value,
          size: "sm",
          variant: o.value ? "soft" : "outline",
          onClick: K[3] || (K[3] = (R) => o.value = !o.value)
        }, {
          default: ue(() => [
            j(Fe, {
              name: "list-filter",
              size: 16
            }),
            K[20] || (K[20] = W("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [$l, ke.value]
        ]) : P("", !0),
        at.value ? be((u(), fe(lt, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": $.value,
          onClick: K[4] || (K[4] = (R) => {
            $.value = !$.value, x.value = !1;
          })
        }, {
          default: ue(() => [
            j(Fe, {
              name: "sliders-horizontal",
              size: 16
            }),
            K[21] || (K[21] = W("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [$l, ke.value]
        ]) : P("", !0),
        s.value.csv ? be((u(), fe(lt, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: q.value || !!M.value || !ve.value.length,
          onClick: re
        }, {
          default: ue(() => [
            j(Fe, {
              name: "download",
              size: 16
            }),
            W(f(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [$l, ke.value]
        ]) : P("", !0)
      ])) : P("", !0),
      s.value.filters ? (u(), fe(Gc, {
        key: 1,
        modelValue: x.value,
        "onUpdate:modelValue": K[5] || (K[5] = (R) => x.value = R),
        columns: ee.value,
        filters: y.value,
        onApply: K[6] || (K[6] = (R) => y.value = R)
      }, null, 8, ["modelValue", "columns", "filters"])) : P("", !0),
      $.value ? (u(), m("div", lf, [
        v("div", af, [
          s.value.density ? (u(), m("label", nf, [
            K[23] || (K[23] = W("تراکم ردیف‌ها ", -1)),
            j(Ye, null, {
              default: ue(() => [
                be(v("select", {
                  "onUpdate:modelValue": K[7] || (K[7] = (R) => Pe.value.density = R)
                }, [...K[22] || (K[22] = [
                  v("option", { value: "compact" }, "فشرده", -1),
                  v("option", { value: "normal" }, "معمولی", -1),
                  v("option", { value: "comfortable" }, "باز", -1)
                ])], 512), [
                  [it, Pe.value.density]
                ])
              ]),
              _: 1
            })
          ])) : P("", !0),
          s.value.pin ? (u(), m("p", sf, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : P("", !0),
          (u(!0), m(F, null, oe(Pe.value.order, (R, xe) => {
            var ut, Oe;
            return u(), m("div", {
              class: "dt-config",
              key: R
            }, [
              v("label", null, [
                s.value.hide ? (u(), m("input", {
                  key: 0,
                  type: "checkbox",
                  checked: !Pe.value.hidden.includes(R),
                  disabled: se.value.length === 1 && se.value[0].key === R,
                  onChange: (et) => Pe.value.hidden = et.target.checked ? Pe.value.hidden.filter((O) => O !== R) : [...Pe.value.hidden, R]
                }, null, 40, of)) : P("", !0),
                W(f((ut = pe.value.get(R)) == null ? void 0 : ut.label), 1)
              ]),
              s.value.pin ? (u(), m("button", {
                key: 0,
                type: "button",
                "aria-pressed": Pe.value.pin === R,
                "aria-label": "ثابت کردن " + ((Oe = pe.value.get(R)) == null ? void 0 : Oe.label),
                onClick: (et) => Pe.value.pin = Pe.value.pin === R ? null : R
              }, f(Pe.value.pin === R ? "آزاد" : "ثابت"), 9, uf)) : P("", !0),
              s.value.reorder ? (u(), m(F, { key: 1 }, [
                v("button", {
                  type: "button",
                  disabled: xe === 0,
                  "aria-label": "بالا " + R,
                  onClick: (et) => E(xe, -1)
                }, " ↑", 8, rf),
                v("button", {
                  type: "button",
                  disabled: xe === Pe.value.order.length - 1,
                  "aria-label": "پایین " + R,
                  onClick: (et) => E(xe, 1)
                }, " ↓ ", 8, df)
              ], 64)) : P("", !0)
            ]);
          }), 128)),
          Re.value ? P("", !0) : (u(), m("p", cf, "ذخیرهٔ محلی در دسترس نیست.")),
          j(lt, {
            variant: "outline",
            onClick: K[8] || (K[8] = (R) => {
              Pe.value = B(ga)(l.columns), d.value = e.sizes[0];
            })
          }, {
            default: ue(() => [...K[24] || (K[24] = [
              W("بازنشانی نمایش", -1)
            ])]),
            _: 1
          }),
          j(lt, {
            onClick: K[9] || (K[9] = (R) => $.value = !1)
          }, {
            default: ue(() => [...K[25] || (K[25] = [
              W("پایان", -1)
            ])]),
            _: 1
          })
        ])
      ])) : P("", !0),
      Object.keys(J.value.filters).length ? (u(), m("div", ff, [
        (u(!0), m(F, null, oe(Object.keys(J.value.filters), (R) => {
          var xe;
          return u(), m("button", {
            type: "button",
            class: "pill",
            key: R,
            onClick: (ut) => delete y.value[R]
          }, f((xe = pe.value.get(R)) == null ? void 0 : xe.label) + " × ", 9, vf);
        }), 128))
      ])) : P("", !0),
      i.value.length && s.value.selection ? (u(), m("div", mf, [
        v("strong", null, f(D(i.value.length)) + " انتخاب", 1),
        s.value.bulk && !q.value && !M.value ? $t(X.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : P("", !0),
        v("button", {
          type: "button",
          onClick: K[10] || (K[10] = (R) => i.value = [])
        }, "لغو انتخاب")
      ])) : P("", !0),
      Ae.value !== "table" ? (u(), m("div", hf, [
        s.value.selection === "multiple" ? (u(), m("label", yf, [
          v("input", {
            type: "checkbox",
            disabled: q.value || !!M.value || !ve.value.length,
            checked: !!ve.value.length && I.value === ve.value.length,
            indeterminate: I.value > 0 && I.value < ve.value.length,
            onChange: K[11] || (K[11] = (R) => S(R.target.checked))
          }, null, 40, pf),
          K[26] || (K[26] = W(" انتخاب صفحه", -1))
        ])) : P("", !0),
        s.value.sort ? (u(), fe(Ye, { key: 1 }, {
          default: ue(() => [
            be(v("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": K[12] || (K[12] = (R) => st.value = R),
              onChange: K[13] || (K[13] = (R) => {
                st.value ? ce(pe.value.get(st.value), R) : g.value = [], st.value = "";
              })
            }, [
              K[27] || (K[27] = v("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (u(!0), m(F, null, oe(se.value.filter((R) => R.sortable !== !1), (R) => (u(), m("option", {
                key: R.key,
                value: R.key
              }, f(R.label) + " " + f(de(R) ? de(R).desc ? "↓" : "↑" : ""), 9, gf))), 128))
            ], 544), [
              [it, st.value]
            ])
          ]),
          _: 1
        })) : P("", !0),
        (u(!0), m(F, null, oe(J.value.sort, (R) => (u(), m("button", {
          key: R.key,
          type: "button",
          class: "pill",
          onClick: (xe) => ce(pe.value.get(R.key), xe)
        }, f(pe.value.get(R.key).label) + " " + f(R.desc ? "↓" : "↑"), 9, bf))), 128)),
        J.value.sort.length ? (u(), m("button", {
          key: 2,
          type: "button",
          onClick: K[14] || (K[14] = (R) => g.value = [])
        }, " پاک کردن ترتیب ")) : P("", !0)
      ])) : P("", !0),
      Ae.value !== "table" && !q.value && !M.value && ve.value.length ? (u(), m("div", kf, [
        (u(!0), m(F, null, oe(ve.value, (R) => (u(), m("article", {
          onClick: (xe) => a(xe, R),
          key: N(R),
          class: nt({ "dt-chosen": Y.value.has(N(R)) })
        }, [
          v("div", Cf, [
            s.value.selection ? (u(), m("input", {
              key: 0,
              type: s.value.selection === "single" ? "radio" : "checkbox",
              name: B(c),
              "aria-label": "انتخاب " + N(R),
              checked: Y.value.has(N(R)),
              onChange: (xe) => C(R, xe.target.checked)
            }, null, 40, $f)) : P("", !0),
            Ue.value ? (u(), fe(Qi, {
              key: 1,
              src: R[e.imageKey],
              alt: R[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : P("", !0),
            v("div", Sf, [
              $t(X.$slots, "heading", { row: R }, () => [
                v("bdi", null, f(R[se.value[0].key]), 1)
              ])
            ]),
            s.value.actions ? $t(X.$slots, "actions", {
              key: 2,
              row: R
            }) : P("", !0)
          ]),
          v("dl", null, [
            (u(!0), m(F, null, oe(se.value.slice(1), (xe) => (u(), m("div", {
              key: xe.key
            }, [
              v("dt", null, f(xe.label), 1),
              v("dd", null, [
                $t(X.$slots, "cell-" + xe.key, {
                  row: R,
                  value: R[xe.key]
                }, () => [
                  v("bdi", null, f(xe.format ? xe.format(R[xe.key]) : R[xe.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          s.value.details ? (u(), m("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": p.value.has(N(R)),
            onClick: (xe) => w(N(R))
          }, [
            W(f(p.value.has(N(R)) ? "بستن جزئیات" : "جزئیات"), 1),
            j(Fe, {
              name: "chevron-down",
              size: 15
            })
          ], 8, xf)) : P("", !0),
          s.value.details && p.value.has(N(R)) ? (u(), m("div", Vf, [
            $t(X.$slots, "details", { row: R })
          ])) : P("", !0)
        ], 10, wf))), 128))
      ])) : P("", !0),
      Ae.value === "table" ? (u(), m("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": q.value
      }, [
        v("table", {
          "aria-label": e.title,
          class: nt({ "dt-sticky": s.value.sticky }),
          style: rl({
            width: se.value.reduce((R, xe) => R + L(xe), V.value * 48 + (s.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          v("colgroup", null, [
            s.value.selection ? (u(), m("col", Tf)) : P("", !0),
            s.value.details ? (u(), m("col", Af)) : P("", !0),
            (u(!0), m(F, null, oe(se.value, (R) => (u(), m("col", {
              key: R.key,
              style: rl({ width: L(R) + "px" })
            }, null, 4))), 128)),
            s.value.actions ? (u(), m("col", {
              key: 2,
              style: rl({ width: e.actionWidth + "px" })
            }, null, 4)) : P("", !0)
          ]),
          v("thead", null, [
            v("tr", null, [
              s.value.selection ? (u(), m("th", Uf, [
                s.value.selection === "multiple" ? (u(), m("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: q.value || !!M.value || !ve.value.length,
                  checked: !!ve.value.length && I.value === ve.value.length,
                  indeterminate: I.value > 0 && I.value < ve.value.length,
                  onChange: K[15] || (K[15] = (R) => S(R.target.checked))
                }, null, 40, Ef)) : (u(), m("span", Of, "انتخاب"))
              ])) : P("", !0),
              s.value.details ? (u(), m("th", Rf, [...K[28] || (K[28] = [
                v("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : P("", !0),
              (u(!0), m(F, null, oe(se.value, (R) => {
                var xe;
                return u(), m("th", {
                  key: R.key,
                  scope: "col",
                  class: nt({ "dt-pin": _.value === R.key }),
                  "aria-sort": de(R) && ((xe = J.value.sort[0]) == null ? void 0 : xe.key) === R.key ? de(R).desc ? "descending" : "ascending" : void 0
                }, [
                  s.value.sort && R.sortable !== !1 ? (u(), m("button", {
                    key: 0,
                    type: "button",
                    onClick: (ut) => ce(R, ut),
                    title: s.value.multiSort ? "با Shift چند ستون را مرتب کنید" : R.label
                  }, [
                    W(f(R.label) + " ", 1),
                    v("span", null, f(de(R) ? de(R).desc ? "↓" : "↑" : "") + f(de(R) && g.value.length > 1 ? D(g.value.indexOf(de(R)) + 1) : ""), 1)
                  ], 8, Nf)) : (u(), m(F, { key: 1 }, [
                    W(f(R.label), 1)
                  ], 64)),
                  s.value.resize && R.resizable !== !1 ? (u(), m("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + R.label,
                    "aria-valuenow": L(R),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: De((ut) => te(ut, R), ["prevent"]),
                    onKeydown: [
                      Gt(De((ut) => ae(R, L(R) + (Q(ut.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      Gt(De((ut) => ae(R, L(R) + (Q(ut.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, jf)) : P("", !0)
                ], 10, Mf);
              }), 128)),
              s.value.actions ? (u(), m("th", Df, [...K[29] || (K[29] = [
                v("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : P("", !0)
            ])
          ]),
          !q.value && !M.value ? (u(), m("tbody", qf, [
            (u(!0), m(F, null, oe(ve.value, (R) => (u(), m(F, {
              key: N(R)
            }, [
              v("tr", {
                onClick: (xe) => a(xe, R),
                class: nt({ "dt-chosen": Y.value.has(N(R)) })
              }, [
                s.value.selection ? (u(), m("td", Ff, [
                  v("input", {
                    type: s.value.selection === "single" ? "radio" : "checkbox",
                    name: B(c),
                    "aria-label": "انتخاب " + N(R),
                    checked: Y.value.has(N(R)),
                    onChange: (xe) => C(R, xe.target.checked)
                  }, null, 40, Bf)
                ])) : P("", !0),
                s.value.details ? (u(), m("td", zf, [
                  v("button", {
                    type: "button",
                    "aria-label": "جزئیات " + N(R),
                    "aria-expanded": p.value.has(N(R)),
                    onClick: (xe) => w(N(R))
                  }, [
                    j(Fe, {
                      name: p.value.has(N(R)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, Wf)
                ])) : P("", !0),
                (u(!0), m(F, null, oe(se.value, (xe) => (u(), m("td", {
                  key: xe.key,
                  class: nt({ "dt-pin": _.value === xe.key })
                }, [
                  Ue.value && xe.key === se.value[0].key ? (u(), fe(Qi, {
                    key: 0,
                    src: R[e.imageKey],
                    alt: R[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : P("", !0),
                  $t(X.$slots, "cell-" + xe.key, {
                    row: R,
                    value: R[xe.key]
                  }, () => [
                    v("bdi", null, f(xe.format ? xe.format(R[xe.key]) : R[xe.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                s.value.actions ? (u(), m("td", Hf, [
                  v("div", Kf, [
                    $t(X.$slots, "actions", { row: R })
                  ])
                ])) : P("", !0)
              ], 10, Lf),
              s.value.details && p.value.has(N(R)) ? (u(), m("tr", Jf, [
                v("td", {
                  colspan: se.value.length + V.value
                }, [
                  $t(X.$slots, "details", { row: R })
                ], 8, Gf)
              ])) : P("", !0)
            ], 64))), 128))
          ])) : P("", !0)
        ], 14, Pf)
      ], 8, If)) : P("", !0),
      q.value ? (u(), m("div", Xf, [
        j(B(Nn), { skeleton: "" }),
        j(B(Nn))
      ])) : M.value ? (u(), m("div", Yf, [
        j(B(Vl), { tone: "danger" }, {
          default: ue(() => [
            W(f(M.value), 1)
          ]),
          _: 1
        }),
        j(lt, {
          size: "sm",
          onClick: Ce
        }, {
          default: ue(() => [...K[30] || (K[30] = [
            W("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : ve.value.length ? P("", !0) : (u(), m("div", Qf, [
        j(B(ri), { title: "نتیجه‌ای پیدا نشد" }, {
          default: ue(() => [
            h.value || Object.keys(J.value.filters).length ? (u(), fe(lt, {
              key: 0,
              variant: "soft",
              onClick: K[16] || (K[16] = (R) => {
                y.value = {}, h.value = "";
              })
            }, {
              default: ue(() => [...K[31] || (K[31] = [
                W("پاک کردن فیلترها", -1)
              ])]),
              _: 1
            })) : P("", !0)
          ]),
          _: 1
        })
      ])),
      s.value.pagination ? (u(), m("div", Zf, [
        s.value.size ? (u(), m("label", _f, [
          K[32] || (K[32] = W("ردیف ", -1)),
          j(Ye, null, {
            default: ue(() => [
              be(v("select", {
                "onUpdate:modelValue": K[17] || (K[17] = (R) => d.value = R),
                "aria-label": "تعداد ردیف"
              }, [
                (u(!0), m(F, null, oe(e.sizes, (R) => (u(), m("option", {
                  key: R,
                  value: R
                }, f(D(R)), 9, ev))), 128))
              ], 512), [
                [it, d.value]
              ])
            ]),
            _: 1
          })
        ])) : P("", !0),
        v("span", tv, f(D(Z.value ? (r.value - 1) * d.value + 1 : 0)) + " تا " + f(D(Math.min(r.value * d.value, Z.value))) + " از " + f(D(Z.value)), 1),
        G.value > 1 ? (u(), fe(B(fa), {
          key: 1,
          total: G.value,
          modelValue: r.value,
          "onUpdate:modelValue": K[18] || (K[18] = (R) => r.value = R),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : P("", !0)
      ])) : P("", !0)
    ], 10, Xc));
  }
}, lv = ["id", "data-module-id"], av = ["data-module-id", "id"], nv = ["href"], iv = { key: 2 }, sv = ["href"], ov = {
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
    return (a, i) => (u(), fe(Il, {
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
      heading: ue(({ row: s }) => [
        v("strong", {
          id: l ? void 0 : s.id,
          "data-module-id": s.id
        }, f(s.name), 9, lv)
      ]),
      "cell-name": ue(({ row: s }) => [
        v("strong", {
          "data-module-id": s.id,
          id: l ? void 0 : s.id
        }, f(s.name), 9, av)
      ]),
      "cell-pages": ue(({ row: s }) => [
        s.controls.length > 1 ? (u(), fe(Kt, {
          key: 0,
          label: s.name,
          placeholder: e.t("انتخاب بخش", "Choose section"),
          options: s.controls.map((o) => ({ value: o.href, label: o.text })),
          "onUpdate:modelValue": t
        }, null, 8, ["label", "placeholder", "options"])) : (u(!0), m(F, { key: 1 }, oe(s.controls, (o) => (u(), m("a", {
          key: o.href,
          href: o.href
        }, f(o.text), 9, nv))), 128)),
        s.controls.length ? P("", !0) : (u(), m("span", iv, "—"))
      ]),
      "cell-docs": ue(({ row: s }) => [
        (u(!0), m(F, null, oe(s.references, (o) => (u(), m("a", {
          key: o.href,
          href: o.href
        }, f(o.text), 9, sv))), 128))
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
async function uv(e, t, l) {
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
async function rv(e, t, l) {
  const n = [];
  for (const a of l) {
    const i = es.get(a);
    if ((i == null ? void 0 : i.ticket) === t) {
      n.push(i.key);
      continue;
    }
    const s = new URLSearchParams({ id: t, name: a.name }), c = "media:" + (await Ba(() => Ke(e + "/tickets/upload?" + s, "post", a))).id;
    es.set(a, { ticket: t, key: c }), n.push(c);
  }
  return n;
}
function Eo(e) {
  return (e.attachments || [e.attachment]).filter((t) => t == null ? void 0 : t.startsWith("media:"));
}
const Dn = /* @__PURE__ */ new WeakMap(), Oo = (e) => (t, l, n) => Ke(e + "/tickets/upload" + t, l, n ? new File([n], "chunk") : void 0);
async function dv(e) {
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
async function cv(e, t, l, n, a) {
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
const fv = { class: "wide wallet-order" }, vv = { class: "op-fields" }, mv = { key: 0 }, hv = {
  key: 1,
  role: "alert"
}, yv = {
  __name: "WalletOrder",
  props: /* @__PURE__ */ ft(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = pt(e, "modelValue"), l = T(""), n = T(""), a = T("");
    return He([l, () => t.value.amount], ([i]) => {
      t.value.topUpIntentId = crypto.randomUUID();
      const s = i.trim().replace(/[۰-۹٠-٩]/g, (o) => o.charCodeAt(0) & 15);
      t.value.phoneNumber !== s && (t.value.phoneNumber = s, t.value.userId = "", n.value = a.value = "");
    }), He(l, (i, s, o) => {
      const c = t.value.phoneNumber;
      let r = !1;
      const d = setTimeout(async () => {
        if (/^09\d{9}$/.test(c))
          try {
            const h = await Ke("/v1/api/Customer/ByPhone/" + c);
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
    }), (i, s) => (u(), m("div", fv, [
      v("p", null, f(e.t("فقط سفارش شارژ ثبت می‌شود. اعتبار کیف پول پس از پرداخت موفق تغییر می‌کند.", "Creates a top-up order only. Credit requires successful payment.")), 1),
      v("div", vv, [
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
      n.value ? (u(), m("strong", mv, f(n.value) + " · " + f(Number(t.value.amount || 0).toLocaleString(e.t("fa", "en"))) + " " + f(e.t("ریال", "IRR")), 1)) : P("", !0),
      a.value ? (u(), m("small", hv, f(a.value), 1)) : P("", !0)
    ]));
  }
}, pv = ["data-relation"], gv = { key: 1 }, bv = ["required"], Ia = {
  __name: "RelationPicker",
  props: /* @__PURE__ */ ft(["field", "kind", "label", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = pt(e, "modelValue"), n = ["Customer", "RealCustomer", "LegalCustomer"].includes(t.kind), a = "/v1/api/" + t.kind, i = t.kind.startsWith("referrer"), s = T([]), o = T(!1), c = T(!1), r = T(1), d = T(1), h = T("");
    let y, g = 0;
    function p(b) {
      var U, k, q, M, D;
      if (["Address", "Phone", "Price"].includes(t.kind)) {
        const N = t.kind === "Address" ? [b.title, (U = b.city) == null ? void 0 : U.name, b.address] : t.kind === "Phone" ? [b.title, b.number] : [(k = b.item) == null ? void 0 : k.title, (q = b.item) == null ? void 0 : q.code, (M = b.saleType) == null ? void 0 : M.title, b.fee, (D = b.currency) == null ? void 0 : D.title];
        return { value: b.id, label: N.filter((ee) => ee != null && ee !== "").join(" · ") || t.t("بدون عنوان", "Untitled") };
      }
      if (["Payment", "Order", "Invoice"].includes(t.kind)) {
        const N = new Date(b.date || b.createdAt), ee = Number.isNaN(N.valueOf()) ? "" : N.toLocaleDateString(t.t("fa-IR", "en")), J = Number(b.amount ?? b.netPrice ?? b.totalAmount), he = b.number || b.providerTrackingCode || b.providerPaymentId || String(b.id).slice(-8);
        return { value: b.id, label: [he, b.provider, ee, Number.isFinite(J) ? J.toLocaleString(t.t("fa", "en")) : ""].filter(Boolean).join(" · ") };
      }
      const A = i ? b.displayName || b.name : n ? [b.firstName, b.lastName, b.companyName].filter(Boolean).join(" ") : b.title || b.name;
      return { value: b.id, label: [A, b.code, n && (b.phoneNumber || b.phone)].filter(Boolean).join(" · ") || t.t("بدون عنوان", "Untitled"), keywords: b.barcode || "" };
    }
    function $(b = "", A = 1) {
      h.value = b, b = b.trim().replace(/[۰-۹٠-٩]/g, (q) => q.charCodeAt(0) & 15), clearTimeout(y);
      const U = ++g, k = l.value;
      y = setTimeout(async () => {
        c.value = !0;
        try {
          const q = !b || !n && t.kind !== "Item" ? [""] : n ? /^\d/.test(b) ? ["phone", "code"] : t.kind === "RealCustomer" ? ["firstName", "lastName"] : t.kind === "LegalCustomer" ? ["companyName", "title"] : ["firstName", "lastName", "companyName"] : ["title", "code", "barcode"], M = await Promise.all(q.map((ee) => Ke(a + (i ? "/search" : "/Paged") + "?pageSize=100" + (t.kind === "Item" ? "&includeInactive=true" : "") + "&pageNumber=" + A + (ee ? "&" + ee + "=" + encodeURIComponent(b) : "")))), D = new Map(M.flatMap((ee) => ee.items || []).map((ee) => [ee.id, p(ee)])), N = Math.max(1, ...M.map((ee) => Math.ceil(ee.totalCount / (ee.pageSize || 100)) || 1));
          if (k && !D.has(k)) {
            const ee = s.value.find((J) => J.value === k);
            D.set(k, ee || (i ? { value: k, label: t.t("انتخاب قبلی", "Previous selection") } : p(await Ke(a + "/" + encodeURIComponent(k)))));
          }
          U === g && (r.value = A, d.value = N, s.value = [...D.values()], o.value = !1);
        } catch {
          U === g && (o.value = !0);
        } finally {
          U === g && (c.value = !1);
        }
      }, b ? 260 : 0);
    }
    function x(b) {
      (n || t.kind === "Item") && $(b);
    }
    return He(l, () => {
      (!s.value.length || l.value && !s.value.some((b) => b.value === l.value)) && $();
    }, { immediate: !0 }), Ft(() => {
      clearTimeout(y), g++;
    }), (b, A) => o.value ? (u(), m("label", gv, [
      W(f(e.label), 1),
      be(v("input", {
        "onUpdate:modelValue": A[2] || (A[2] = (U) => l.value = U),
        required: e.required,
        dir: "ltr"
      }, null, 8, bv), [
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
        "onUpdate:modelValue": A[0] || (A[0] = (U) => l.value = U),
        label: e.label,
        options: s.value,
        loading: c.value,
        required: e.required,
        searchable: "",
        clearable: "",
        placeholder: B(n) || e.kind === "Item" ? e.t("جست‌وجو با نام یا کد", "Search by name or code") : e.t("جست‌وجو در این صفحه", "Filter this page"),
        onSearch: x
      }, null, 8, ["modelValue", "label", "options", "loading", "required", "placeholder"]),
      d.value > 1 ? (u(), fe(B(fa), {
        key: 0,
        "model-value": r.value,
        total: d.value,
        label: e.label,
        locale: e.t("fa", "en"),
        "onUpdate:modelValue": A[1] || (A[1] = (U) => $(h.value, U))
      }, null, 8, ["model-value", "total", "label", "locale"])) : P("", !0)
    ], 8, pv));
  }
}, kv = {
  key: 0,
  role: "alert"
}, Ro = {
  __name: "CustomerAddressPicker",
  props: /* @__PURE__ */ ft(["customer", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = pt(e, "modelValue"), n = T([]), a = T(!1), i = T(!1);
    return He(() => t.customer, async (s, o, c) => {
      let r = !1;
      if (c(() => {
        r = !0;
      }), o && o !== s && (l.value = ""), n.value = [], i.value = a.value = !1, !!s) {
        a.value = !0;
        try {
          const d = await Ke("/v1/api/Customer/" + encodeURIComponent(s));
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
      i.value ? (u(), m("small", kv, f(e.t("نشانی‌ها دریافت نشدند.", "Could not load addresses.")), 1)) : P("", !0)
    ]));
  }
}, wv = { class: "invoice-editor wide" }, Cv = { class: "op-fields" }, $v = ["min", "required", "name", "onUpdate:modelValue"], Sv = { class: "wide" }, xv = { class: "op-fields" }, Vv = ["onUpdate:modelValue"], Iv = ["onUpdate:modelValue"], Pv = ["onClick"], Tv = { class: "invoice-totals" }, Av = {
  key: 0,
  role: "alert"
}, Uv = {
  __name: "InvoiceEditor",
  props: /* @__PURE__ */ ft(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var c;
    const t = pt(e, "modelValue"), l = () => ({ quantity: 1, fee: 0, discount: 0 });
    (c = t.value.items) != null && c.length || (t.value.items = [l()]);
    const n = ["quantity", "fee", "discount", "tax", "duty", "addition"], a = ["price", "discount", "tax", "duty", "addition", "netPrice"], i = (r) => new Intl.NumberFormat(e.t("fa", "en"), { maximumFractionDigits: 6 }).format(r), s = (r) => Number(r.toFixed(6)), o = le(() => t.value.items.some((r) => r.netPrice < 0 || !Number.isSafeInteger(Math.trunc(r.price)) || !Number.isSafeInteger(Math.trunc(r.netPrice))) || !Number.isSafeInteger(Math.trunc(t.value.netPrice)));
    return He(() => t.value.items, (r) => {
      for (const d of r)
        d.price = s((d.quantity || 0) * (d.fee || 0)), d.netPrice = s(d.price - (d.discount || 0) + (d.tax || 0) + (d.duty || 0) + (d.addition || 0));
      for (const d of a) t.value[d] = s(r.reduce((h, y) => h + (y[d] || 0), 0));
    }, { deep: !0, immediate: !0 }), (r, d) => (u(), m("div", wv, [
      v("div", Cv, [
        (u(), m(F, null, oe([["customerId", "Customer"], ["currencyId", "Currency"], ["saleTypeId", "SaleType"]], ([h, y]) => j(Ia, {
          key: h,
          kind: y,
          field: h,
          t: e.t,
          label: h === "customerId" ? e.t("خریدار", "Buyer") : B(Ut)(h, e.t),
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
      (u(!0), m(F, null, oe(t.value.items, (h, y) => (u(), m("fieldset", {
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
        (u(), m(F, null, oe(n, (g) => v("label", { key: g }, [
          W(f(B(Ut)(g, e.t)), 1),
          be(v("input", {
            type: "number",
            step: "0.000001",
            min: g === "quantity" ? 1e-6 : 0,
            required: ["quantity", "fee"].includes(g),
            name: g,
            "onUpdate:modelValue": (p) => h[g] = p
          }, null, 8, $v), [
            [
              We,
              h[g],
              void 0,
              { number: !0 }
            ]
          ])
        ])), 64)),
        v("details", Sv, [
          v("summary", null, f(e.t("انبار، ردیابی و تعداد دوم", "Stock, tracing and secondary quantity")), 1),
          v("div", xv, [
            j(Ia, {
              kind: "Stock",
              field: "stockId",
              label: e.t("انبار", "Stock"),
              t: e.t,
              modelValue: h.stockId,
              "onUpdate:modelValue": (g) => h.stockId = g
            }, null, 8, ["label", "t", "modelValue", "onUpdate:modelValue"]),
            v("label", null, [
              W(f(B(Ut)("tracingId", e.t)), 1),
              be(v("input", {
                "onUpdate:modelValue": (g) => h.tracingId = g
              }, null, 8, Vv), [
                [We, h.tracingId]
              ])
            ]),
            v("label", null, [
              W(f(B(Ut)("secondaryQuantity", e.t)), 1),
              be(v("input", {
                type: "number",
                min: "0",
                step: "any",
                "onUpdate:modelValue": (g) => h.secondaryQuantity = g
              }, null, 8, Iv), [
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
          onClick: (g) => t.value.items.splice(y, 1)
        }, f(e.t("حذف ردیف", "Remove line")), 9, Pv)) : P("", !0)
      ]))), 128)),
      v("button", {
        type: "button",
        class: "link",
        onClick: d[1] || (d[1] = (h) => t.value.items.push(l()))
      }, f(e.t("افزودن ردیف", "Add line")), 1),
      v("div", Tv, [
        (u(), m(F, null, oe(a, (h) => v("span", { key: h }, f(B(Ut)(h, e.t)) + " · " + f(i(t.value[h])), 1)), 64))
      ]),
      o.value ? (u(), m("p", Av, f(e.t("مبالغ یا تخفیف ردیف را بررسی کنید.", "Check amounts and discounts.")), 1)) : P("", !0)
    ]));
  }
}, Ev = { class: "commerce-doc" }, Ov = { class: "paper-title" }, Rv = { key: 0 }, Mv = ["disabled"], Nv = {
  key: 0,
  role: "alert"
}, jv = { class: "paper-meta" }, Dv = { key: 0 }, qv = { key: 0 }, Lv = { scope: "row" }, Fv = { key: 0 }, Bv = { key: 1 }, zv = ["data-label"], Wv = { key: 0 }, Hv = { class: "paper-foot" }, Kv = { class: "paper-note" }, Jv = { key: 0 }, Gv = { key: 1 }, Xv = { class: "paper-sign" }, Yv = {
  __name: "CommerceDocument",
  props: ["record", "module", "t"],
  setup(e) {
    const t = e, l = t.t("fa-IR", "en"), n = new Intl.NumberFormat(l, { maximumFractionDigits: 12 }), a = (M) => M == null ? "—" : n.format(M), i = (M) => M && !isNaN(Date.parse(M)) ? new Date(M).toLocaleDateString(l) : "—", s = new Set(document.querySelector("#app").dataset.pages.split(/\s+/)), o = T(), c = T(), r = T(!1), d = T({}), h = le(() => t.module === "payment"), y = le(() => t.module === "invoice"), g = le(() => h.value ? t.t("گزارش پرداخت", "Payment report") : y.value ? t.t("فاکتور فروش", "Invoice") : t.t("سفارش", "Order")), p = le(() => {
      var M, D;
      return (D = (M = o.value) == null ? void 0 : M.addresses) == null ? void 0 : D.find((N) => N.id === t.record.addressId);
    }), $ = le(() => {
      var M, D, N;
      return [(M = o.value) == null ? void 0 : M.companyName, (D = o.value) == null ? void 0 : D.firstName, (N = o.value) == null ? void 0 : N.lastName].filter(Boolean).join(" ");
    }), x = [["quantity", "تعداد", "Qty"], ["fee", "فی", "Unit price"], ["price", "مبلغ", "Gross"], ["discount", "تخفیف", "Discount"], ["tax", "مالیات", "Tax"], ["duty", "عوارض", "Duty"], ["addition", "اضافات", "Extra"], ["netPrice", "خالص", "Net"]], b = le(() => x.filter(([M]) => {
      var D;
      return !["tax", "addition", "duty", "discount"].includes(M) || ((D = t.record.items) == null ? void 0 : D.some((N) => Number(N[M])));
    })), A = le(() => x.slice(2).filter(([M]) => t.record[M] != null && (M === "price" || M === "netPrice" || Number(t.record[M])))), U = le(() => h.value ? ["", t.t("ایجادشده", "Created"), t.t("در انتظار", "Pending"), t.t("موفق", "Succeeded"), t.t("ناموفق", "Failed"), t.t("لغوشده", "Cancelled"), t.t("منقضی", "Expired")][t.record.status] : y.value ? t.record.isPaid ? t.t("پرداخت شده", "Paid") : t.t("پرداخت نشده", "Unpaid") : t.record.closed ? t.t("بسته", "Closed") : t.t("باز", "Open"));
    He(() => t.record, async (M, D, N) => {
      let ee = !1;
      N(() => ee = !0), r.value = !0, o.value = c.value = null, d.value = {};
      const J = (G, ve, Ce) => Ce && s.has(G) ? Ke("/v1/api/" + ve + "/" + encodeURIComponent(Ce)).catch(() => null) : null, [he, H] = await Promise.all([J("customers", "Customer", M.customerId), J("inventory", "Currency", M.currencyId)]);
      if (ee) return;
      o.value = he, c.value = H;
      const Z = [...new Set((M.items || []).filter((G) => !G.itemTitle && G.itemId).map((G) => G.itemId))];
      for (; Z.length && !ee; )
        await Promise.all(Z.splice(0, 4).map(async (G) => {
          const ve = await J("inventory", "Item", G);
          ee || (d.value[G] = ve);
        }));
      ee || (r.value = !1);
    }, { immediate: !0 });
    function k(M) {
      var N;
      const D = M.productCode || ((N = d.value[M.itemId]) == null ? void 0 : N.code);
      return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(D) ? "" : D;
    }
    function q() {
      window.print();
    }
    return (M, D) => {
      var N, ee, J, he, H;
      return u(), m("div", Ev, [
        v("div", Ov, [
          v("strong", null, [
            W(f(g.value) + " ", 1),
            e.record.number != null ? (u(), m("bdi", Rv, "#" + f(a(e.record.number)), 1)) : P("", !0)
          ]),
          v("span", null, f(i(e.record.date || e.record.createdAt)), 1),
          v("b", null, f(U.value), 1),
          v("button", {
            type: "button",
            disabled: r.value,
            onClick: q
          }, f(e.t("چاپ / ذخیره PDF", "Print / Save PDF")), 9, Mv)
        ]),
        h.value ? (u(), m(F, { key: 0 }, [
          v("p", null, f(e.t("درگاه", "Provider")) + " · " + f(e.record.provider === 1 ? e.t("سپ", "SEP") : e.record.provider === 2 ? e.t("ایران تراکنش", "Iran Tarakonesh") : "—"), 1),
          v("p", null, [
            W(f(e.t("کد پیگیری", "Tracking")) + " · ", 1),
            v("bdi", null, f(e.record.providerTrackingCode || "—"), 1)
          ]),
          v("strong", null, f(e.t("مبلغ (ریال)", "Amount (IRR)")) + " · " + f(a(e.record.amount)), 1),
          e.record.lastOrchestrationError ? (u(), m("p", Nv, f(e.record.lastOrchestrationError), 1)) : P("", !0)
        ], 64)) : (u(), m(F, { key: 1 }, [
          v("div", jv, [
            v("p", null, [
              W(f(e.t("خریدار", "Buyer")) + " · " + f($.value || "—") + " ", 1),
              v("bdi", null, f((N = o.value) == null ? void 0 : N.phone), 1)
            ]),
            p.value ? (u(), m("p", Dv, [
              W(f((ee = p.value.city) == null ? void 0 : ee.name) + " " + f(p.value.address) + " ", 1),
              v("bdi", null, f(p.value.postalCode), 1)
            ])) : P("", !0),
            v("p", null, [
              W(f(e.t("واحد پول", "Currency")) + " · " + f(((J = c.value) == null ? void 0 : J.title) || (e.record.currencyId ? "—" : e.t("ریال", "IRR"))) + " ", 1),
              e.record.rate != null ? (u(), m("span", qv, " · " + f(e.t("نرخ", "Rate")) + " " + f(a(e.record.rate)), 1)) : P("", !0)
            ])
          ]),
          v("table", null, [
            v("thead", null, [
              v("tr", null, [
                v("th", null, f(e.t("شرح کالا", "Item")), 1),
                (u(!0), m(F, null, oe(b.value, ([Z, G, ve]) => (u(), m("th", { key: Z }, f(e.t(G, ve)), 1))), 128))
              ])
            ]),
            v("tbody", null, [
              (u(!0), m(F, null, oe(e.record.items, (Z, G) => {
                var ve;
                return u(), m("tr", { key: G }, [
                  v("th", Lv, [
                    W(f(a(G + 1)) + " · " + f(Z.itemTitle || ((ve = d.value[Z.itemId]) == null ? void 0 : ve.title) || e.t("بدون عنوان", "Untitled")) + " ", 1),
                    k(Z) ? (u(), m("small", Fv, f(k(Z)), 1)) : P("", !0),
                    Z.secondaryQuantity != null ? (u(), m("small", Bv, f(e.t("تعداد دوم", "Secondary quantity")) + " " + f(a(Z.secondaryQuantity)), 1)) : P("", !0)
                  ]),
                  (u(!0), m(F, null, oe(b.value, ([Ce, Y, I]) => (u(), m("td", {
                    key: Ce,
                    "data-label": e.t(Y, I)
                  }, f(a(Z[Ce])), 9, zv))), 128))
                ]);
              }), 128))
            ])
          ]),
          (he = e.record.items) != null && he.length ? P("", !0) : (u(), m("p", Wv, f(e.t("قلمی در سند ثبت نشده است.", "No lines recorded.")), 1)),
          v("div", Hv, [
            v("div", Kv, [
              v("strong", null, f(e.t("تعداد اقلام", "Lines")) + " · " + f(a(((H = e.record.items) == null ? void 0 : H.length) || 0)), 1),
              e.record.description ? (u(), m("p", Jv, f(e.record.description), 1)) : P("", !0),
              e.record.notes && e.record.notes !== e.record.description ? (u(), m("p", Gv, f(e.record.notes), 1)) : P("", !0)
            ]),
            v("dl", null, [
              (u(!0), m(F, null, oe(A.value, ([Z, G, ve]) => (u(), m("div", { key: Z }, [
                v("dt", null, f(e.t(G, ve)), 1),
                v("dd", null, f(a(e.record[Z])), 1)
              ]))), 128))
            ])
          ]),
          v("div", Xv, [
            W(f(e.t("امضای فروشنده", "Seller signature")) + " ", 1),
            v("span", null, f(e.t("امضای خریدار", "Buyer signature")), 1)
          ])
        ], 64))
      ]);
    };
  }
}, Qv = { key: 0 }, Zv = { key: 1 }, _v = {
  key: 0,
  class: "record-group"
}, em = { key: 2 }, tm = { key: 3 }, qn = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const n = Zs("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (u(), m("span", Qv, f("—"))) : Array.isArray(e.value) ? (u(), m("ol", Zv, [
        (u(!0), m(F, null, oe(e.value, (a, i) => (u(), m("li", { key: i }, [
          a && typeof a == "object" ? (u(), m("details", _v, [
            v("summary", null, f(a.title || a.name || a.subject || a.number || e.t("ردیف", "Row") + " " + (i + 1)), 1),
            j(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])) : (u(), fe(n, {
            key: 1,
            value: a,
            t: e.t
          }, null, 8, ["value", "t"]))
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (u(), m("dl", em, [
        (u(!0), m(F, null, oe(e.value, (a, i) => (u(), m(F, { key: i }, [
          v("dt", null, f(B(Ut)(i, e.t)), 1),
          v("dd", null, [
            j(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])
        ], 64))), 128))
      ])) : (u(), m("bdi", tm, f(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, lm = { class: "record-details" }, am = ["open"], nm = {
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
    return (n, a) => (u(), m("div", lm, [
      (u(!0), m(F, null, oe(l.value, (i) => (u(), m("details", {
        class: "record-group",
        key: i.name,
        open: i === l.value[0]
      }, [
        v("summary", null, f(i.name), 1),
        j(qn, {
          value: i.fields,
          t: e.t
        }, null, 8, ["value", "t"])
      ], 8, am))), 128))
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
    const c = () => o(!1), r = Dl({ render: () => ye(Lt, {
      title: t ? l ? "تأیید حذف" : "Confirm deletion" : l ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": c,
      class: "confirm-action"
    }, () => [ye("p", { dir: "auto" }, e), ye("div", { class: "confirm-buttons" }, [
      ye(lt, { variant: "outline", onClick: c }, () => l ? "انصراف" : "Cancel"),
      ye(lt, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => o(!0) }, () => l ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", c), r.mount(a);
  });
}
const im = {
  key: 0,
  role: "alert"
}, sm = {
  key: 1,
  class: "queued-files"
}, om = ["disabled", "aria-label", "onClick"], um = { class: "write-bar" }, rm = ["disabled", "aria-label"], dm = ["disabled", "aria-label", "placeholder"], cm = ["disabled"], fm = ["disabled", "aria-label"], vm = {
  __name: "MessageComposer",
  props: /* @__PURE__ */ ft(["busy", "t"], {
    modelValue: {},
    modelModifiers: {},
    files: {},
    filesModifiers: {}
  }),
  emits: /* @__PURE__ */ ft(["send"], ["update:modelValue", "update:files"]),
  setup(e, { emit: t }) {
    const l = e, n = pt(e, "modelValue"), a = pt(e, "files"), i = t, s = T(), o = T("");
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
        onSubmit: d[3] || (d[3] = De((y) => i("send"), ["prevent"]))
      }, [
        o.value ? (u(), m("p", im, f(o.value), 1)) : P("", !0),
        (h = a.value) != null && h.length ? (u(), m("div", sm, [
          (u(!0), m(F, null, oe(a.value, (y, g) => (u(), m("button", {
            type: "button",
            disabled: e.busy,
            key: g,
            "aria-label": e.t("حذف ", "Remove ") + y.name,
            onClick: (p) => {
              a.value = a.value.filter(($, x) => g !== x), o.value = "";
            }
          }, [
            v("bdi", null, f(y.name), 1),
            j(Fe, {
              name: "x",
              size: 15
            })
          ], 8, om))), 128))
        ])) : P("", !0),
        v("div", um, [
          v("button", {
            class: "send-message",
            disabled: e.busy || !n.value.trim(),
            "aria-label": e.t("ارسال", "Send")
          }, [
            j(Fe, { name: "send" })
          ], 8, rm),
          be(v("textarea", {
            "onUpdate:modelValue": d[0] || (d[0] = (y) => n.value = y),
            dir: "auto",
            rows: "1",
            maxlength: "2000",
            required: "",
            disabled: e.busy,
            "aria-label": e.t("متن پیام", "Message"),
            placeholder: e.t("پیام بنویسید…", "Write a message…"),
            onKeydown: d[1] || (d[1] = Gt(De((y) => !e.busy && n.value.trim() && i("send"), ["ctrl", "prevent"]), ["enter"]))
          }, null, 40, dm), [
            [We, n.value]
          ]),
          v("input", {
            hidden: "",
            ref_key: "input",
            ref: s,
            disabled: e.busy,
            type: "file",
            multiple: "",
            onChange: c
          }, null, 40, cm),
          v("button", {
            type: "button",
            disabled: e.busy,
            "aria-label": e.t("افزودن پیوست", "Attach files"),
            onClick: d[2] || (d[2] = (y) => s.value.click())
          }, [
            j(Fe, { name: "paperclip" })
          ], 8, fm)
        ])
      ], 32);
    };
  }
}, mm = (e, t) => {
  const l = e.__vccOpts || e;
  for (const [n, a] of t)
    l[n] = a;
  return l;
}, hm = {
  key: 0,
  role: "alert"
}, ym = ["disabled", "onClick", "aria-pressed"], pm = { class: "avatar" }, gm = ["title"], bm = ["disabled"], km = { key: 0 }, wm = { key: 0 }, Cm = { class: "chat-head" }, $m = ["aria-label", "disabled"], Sm = { class: "avatar" }, xm = ["disabled", "aria-expanded"], Vm = ["disabled"], Im = {
  key: 2,
  class: "ticket-routing"
}, Pm = {
  key: 0,
  class: "delegate"
}, Tm = { value: "" }, Am = ["value"], Um = ["disabled"], Em = ["disabled"], Om = ["disabled"], Rm = ["value"], Mm = ["value"], Nm = ["disabled"], jm = { dir: "auto" }, Dm = ["href"], qm = ["datetime"], Lm = { key: 0 }, Fm = ["value", "max", "aria-label"], Bm = {
  key: 1,
  class: "resume-media"
}, zm = ["disabled"], Wm = ["disabled"], Hm = { key: 1 }, Km = {
  __name: "TicketInbox",
  props: ["base", "write", "t", "initial"],
  setup(e) {
    const t = e, l = T([]), n = T(), a = T(""), i = T(), s = T(""), o = T(!1), c = T(!1), r = T(!1), d = T(), h = T();
    let y;
    const g = T(), p = T();
    function $() {
      y = g.value, a.value = g.value.text, i.value = g.value.jobs.map((S) => S.file), g.value = void 0;
    }
    async function x() {
      o.value = !0;
      try {
        await ts(t.base, g.value), g.value = void 0;
      } catch (S) {
        q(S);
      } finally {
        o.value = !1;
      }
    }
    const b = document.documentElement.lang === "fa", A = (S) => b && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[S] || S, U = (S) => new Date(S).toLocaleString(b ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), k = (S, C) => t.base + "/tickets/" + S + (C ? "?id=" + encodeURIComponent(C) : ""), q = (S) => s.value = S.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let M = 1, D, N = 0, ee;
    He(() => t.initial, (S) => {
      l.value = [...(S == null ? void 0 : S.items) || []], M = 1, r.value = l.value.length < ((S == null ? void 0 : S.totalCount) || 0);
    }, { immediate: !0 });
    async function J() {
      if (!(!r.value || c.value)) {
        c.value = !0;
        try {
          const S = await Ke(k("search") + "?preview=1&pageNumber=" + (M + 1) + "&pageSize=20"), C = new Set(l.value.map((w) => w.id));
          l.value.push(...S.items.filter((w) => !C.has(w.id))), r.value = ++M * 20 < S.totalCount;
        } catch (S) {
          q(S);
        } finally {
          c.value = !1;
        }
      }
    }
    async function he(S, C = !1) {
      var ie, Re, Le, Me, Pe, Qe, at, pe;
      if (!C && ((ie = n.value) == null ? void 0 : ie.ticket.id) === S.id || !C && (a.value || (Re = i.value) != null && Re.length) && !await Xt(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const w = ++N;
      try {
        const _ = await Ke(k("find", S.id) + "&view=chat");
        if (w !== N) return;
        const se = !C || ((Me = (Le = n.value) == null ? void 0 : Le.messages) == null ? void 0 : Me.length) !== ((Pe = _.messages) == null ? void 0 : Pe.length);
        if (n.value = _, Object.assign(S, _.ticket, { lastText: (at = (Qe = _.messages) == null ? void 0 : Qe.at(-1)) == null ? void 0 : at.text }), S.unread = 0, !C && (H.value = null, a.value = "", i.value = null, s.value = "", g.value = void 0, t.write)) {
          const V = await dv(S.id).catch(() => null);
          if (w !== N) return;
          V && !a.value && !((pe = i.value) != null && pe.length) && (g.value = V);
        }
        await xl(), se && h.value && (h.value.scrollTop = h.value.scrollHeight);
      } catch (_) {
        w === N && q(_);
      }
    }
    const H = T(null), Z = T([]), G = T("");
    async function ve() {
      var C;
      if (H.value) {
        H.value = null;
        return;
      }
      const S = n.value.ticket;
      H.value = { category: S.category, priority: S.priority }, Z.value = [], G.value = "";
      try {
        const w = await Ke("/admin/api/ticket-assignees");
        H.value && ((C = n.value) == null ? void 0 : C.ticket.id) === S.id && (Z.value = w.filter((ie) => ie.id !== S.assigneeId));
      } catch (w) {
        H.value && q(w);
      }
    }
    const Ce = { Technical: "فنی", Billing: "مالی", Training: "آموزش", Feature: "درخواست قابلیت", Other: "سایر" }, Y = {
      assign: ["این تیکت به شما واگذار شود؟", "Assign this ticket to yourself?"],
      release: ["مسئول تیکت برداشته شود؟", "Release this ticket?"],
      triage: ["دسته و اولویت ذخیره شود؟", "Save category and priority?"],
      resolve: ["تیکت حل‌شده علامت بخورد؟", "Mark as resolved?"],
      close: ["تیکت بسته شود؟", "Close ticket?"],
      reopen: ["تیکت باز شود؟", "Reopen ticket?"]
    };
    async function I(S, C = "") {
      var ie, Re, Le;
      if (o.value) return;
      const w = n.value.ticket.id;
      if (!(S !== "reply" && !await Xt(C ? t.t("واگذاری تیکت به ", "Assign ticket to ") + ((ie = Z.value.find((Me) => Me.id === C)) == null ? void 0 : ie.label) + "؟" : t.t(...Y[S])))) {
        o.value = !0, s.value = "";
        try {
          const Me = S === "triage" ? { id: w, ...H.value } : { id: w };
          C && (Me.assigneeId = C);
          let Pe;
          S === "reply" && (Me.text = a.value.trim(), (Re = i.value) != null && Re.length && (Pe = await cv(t.base, w, i.value, Me.text, (Qe, at) => p.value = { n: Qe, total: at }), Me.attachments = Pe.attachments)), await Ke(k(S), "post", Me), H.value = null, S === "reply" && (a.value = "", i.value = null, Pe ? await Pe.clear().catch(() => {
          }) : ((Le = y == null ? void 0 : y.jobs[0]) == null ? void 0 : Le.params.id) === w && await ts(t.base, y).catch(() => {
          }), y = void 0), await he(l.value.find((Qe) => Qe.id === w), !0);
        } catch (Me) {
          q(Me);
        } finally {
          o.value = !1, p.value = void 0;
        }
      }
    }
    return Vt(() => {
      D = new IntersectionObserver((S) => {
        S[0].isIntersecting && J();
      }), D.observe(d.value), ee = setInterval(() => {
        var C;
        const S = l.value.find((w) => {
          var ie;
          return w.id === ((ie = n.value) == null ? void 0 : ie.ticket.id);
        });
        (C = h.value) != null && C.getClientRects().length && S && !o.value && !document.hidden && he(S, !0);
      }, 3e4);
    }), Ft(() => {
      N++, D.disconnect(), clearInterval(ee);
    }), (S, C) => (u(), m(F, null, [
      s.value ? (u(), m("p", hm, f(s.value), 1)) : P("", !0),
      v("div", {
        class: nt(["inbox", { reading: n.value }])
      }, [
        v("aside", null, [
          (u(!0), m(F, null, oe(l.value, (w) => {
            var ie;
            return u(), m("button", {
              type: "button",
              key: w.id,
              disabled: o.value,
              onClick: (Re) => he(w),
              "aria-pressed": ((ie = n.value) == null ? void 0 : ie.ticket.id) === w.id
            }, [
              v("span", pm, f((w.ownerName || "؟").slice(0, 1)), 1),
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
                }, " · " + f(w.unread.toLocaleString(e.t("fa", "en"))), 9, gm)) : P("", !0)
              ], 2)
            ], 8, ym);
          }), 128)),
          v("div", {
            ref_key: "sentinel",
            ref: d
          }, [
            r.value ? (u(), m("button", {
              key: 0,
              disabled: c.value,
              onClick: J
            }, f(e.t("بیشتر", "More")), 9, bm)) : P("", !0)
          ], 512),
          l.value.length ? P("", !0) : (u(), m("p", km, f(e.t("تیکتی ثبت نشده است.", "No tickets yet.")), 1))
        ]),
        n.value ? (u(), m("section", wm, [
          v("div", Cm, [
            v("button", {
              class: "to-chats",
              "aria-label": e.t("فهرست", "List"),
              disabled: o.value,
              onClick: C[0] || (C[0] = (w) => {
                n.value = null, ht(N) ? N.value++ : N++;
              })
            }, [
              j(Fe, { name: "chevron-left" })
            ], 8, $m),
            v("span", Sm, f((n.value.ticket.ownerName || "؟").slice(0, 1)), 1),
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
              "aria-expanded": !!H.value,
              onClick: ve
            }, f(n.value.ticket.assigneeName || e.t("مدیریت تیکت", "Manage ticket")), 9, xm)) : P("", !0),
            e.write ? (u(), m("button", {
              key: 1,
              disabled: o.value,
              onClick: C[1] || (C[1] = (w) => I(["Closed", "Resolved"].includes(n.value.ticket.status) ? "reopen" : "close"))
            }, f(["Closed", "Resolved"].includes(n.value.ticket.status) ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, Vm)) : P("", !0),
            H.value && e.write ? (u(), m("div", Im, [
              Z.value.length ? (u(), m("div", Pm, [
                v("label", null, [
                  W(f(e.t("مسئول جدید", "New assignee")), 1),
                  j(Ye, null, {
                    default: ue(() => [
                      be(v("select", {
                        "onUpdate:modelValue": C[2] || (C[2] = (w) => G.value = w),
                        name: "assigneeId"
                      }, [
                        v("option", Tm, f(e.t("انتخاب همکار", "Select staff")), 1),
                        (u(!0), m(F, null, oe(Z.value, (w) => (u(), m("option", {
                          key: w.id,
                          value: w.id
                        }, f(w.label), 9, Am))), 128))
                      ], 512), [
                        [it, G.value]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                v("button", {
                  "data-delegate": "",
                  disabled: o.value || !G.value || G.value === n.value.ticket.assigneeId,
                  onClick: C[3] || (C[3] = (w) => I("assign", G.value))
                }, f(e.t("واگذاری", "Assign")), 9, Um)
              ])) : P("", !0),
              n.value.ticket.status !== "Resolved" ? (u(), m("button", {
                key: 1,
                disabled: o.value,
                "data-resolve": "",
                onClick: C[4] || (C[4] = (w) => I("resolve"))
              }, f(e.t("حل شد", "Resolve")), 9, Em)) : P("", !0),
              v("button", {
                disabled: o.value,
                "data-assign": "",
                onClick: C[5] || (C[5] = (w) => I(n.value.ticket.assigneeId ? "release" : "assign"))
              }, f(n.value.ticket.assigneeId ? e.t("حذف مسئول", "Release") : e.t("واگذاری به من", "Assign to me")), 9, Om),
              v("label", null, [
                W(f(e.t("دسته", "Category")), 1),
                j(Ye, null, {
                  default: ue(() => [
                    be(v("select", {
                      name: "category",
                      "onUpdate:modelValue": C[6] || (C[6] = (w) => H.value.category = w)
                    }, [
                      (u(), m(F, null, oe(Ce, (w, ie) => v("option", { value: ie }, f(e.t(w, ie)), 9, Rm)), 64))
                    ], 512), [
                      [it, H.value.category]
                    ])
                  ]),
                  _: 1
                })
              ]),
              v("label", null, [
                W(f(e.t("اولویت", "Priority")), 1),
                j(Ye, null, {
                  default: ue(() => [
                    be(v("select", {
                      name: "priority",
                      "onUpdate:modelValue": C[7] || (C[7] = (w) => H.value.priority = w)
                    }, [
                      (u(), m(F, null, oe(["Low", "Normal", "High", "Urgent"], (w) => v("option", { value: w }, f(A(w)), 9, Mm)), 64))
                    ], 512), [
                      [it, H.value.priority]
                    ])
                  ]),
                  _: 1
                })
              ]),
              v("button", {
                disabled: o.value,
                "data-triage": "",
                onClick: C[8] || (C[8] = (w) => I("triage"))
              }, f(e.t("ذخیره", "Save")), 9, Nm)
            ])) : P("", !0)
          ]),
          v("div", {
            ref_key: "history",
            ref: h,
            class: "history",
            role: "log"
          }, [
            (u(!0), m(F, null, oe(n.value.messages, (w) => (u(), m("article", {
              key: w.id,
              class: nt({ out: w.author === "Support", note: w.isInternal })
            }, [
              v("b", null, f(w.authorName) + " " + f(w.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
              v("p", jm, f(w.text), 1),
              (u(!0), m(F, null, oe(B(Eo)(w), (ie, Re) => (u(), m("a", {
                key: ie,
                href: k("download", n.value.ticket.id) + "&file=" + encodeURIComponent(ie.slice(6)),
                download: ""
              }, f(e.t("دریافت پیوست", "Download")) + " " + f((Re + 1).toLocaleString(e.t("fa", "en"))), 9, Dm))), 128)),
              v("time", {
                datetime: w.postedAtUtc
              }, [
                W(f(U(w.postedAtUtc)), 1),
                w.author === "Support" && !w.isInternal ? (u(), m("span", Lm, " · " + f(w.read ? e.t("خوانده شد", "Read") : e.t("ارسال شد", "Sent")), 1)) : P("", !0)
              ], 8, qm)
            ], 2))), 128))
          ], 512),
          p.value ? (u(), m("progress", {
            key: 0,
            value: p.value.n,
            max: p.value.total,
            "aria-label": e.t("ارسال پیوست", "Attachment upload")
          }, null, 8, Fm)) : P("", !0),
          g.value ? (u(), m("div", Bm, [
            v("span", null, f(e.t("پیش‌نویس ارسال‌نشده", "Unsent draft")) + " · " + f(g.value.jobs.length.toLocaleString(e.t("fa", "en"))) + " " + f(e.t("پیوست", "files")), 1),
            v("button", {
              disabled: o.value,
              onClick: $
            }, f(e.t("بازیابی پیش‌نویس", "Restore draft")), 9, zm),
            v("button", {
              disabled: o.value,
              onClick: x
            }, f(e.t("حذف پیش‌نویس", "Discard draft")), 9, Wm)
          ])) : e.write && n.value.ticket.status !== "Closed" ? (u(), fe(vm, {
            key: 2,
            modelValue: a.value,
            "onUpdate:modelValue": C[9] || (C[9] = (w) => a.value = w),
            files: i.value,
            "onUpdate:files": C[10] || (C[10] = (w) => i.value = w),
            busy: o.value,
            t: e.t,
            onSend: C[11] || (C[11] = (w) => I("reply"))
          }, null, 8, ["modelValue", "files", "busy", "t"])) : P("", !0)
        ])) : (u(), m("p", Hm, f(e.t("یک گفتگو را انتخاب کنید.", "Select a conversation.")), 1))
      ], 2)
    ], 64));
  }
}, Jm = /* @__PURE__ */ mm(Km, [["__scopeId", "data-v-4c279c77"]]), Gm = ["title", "aria-label"], xt = {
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
    ], 10, Gm));
  }
}, Xm = { class: "ck-choice" }, Ym = ["value"], Qm = ["aria-checked", "indeterminate", "role"], fl = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ ft({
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
    return (l, n) => (u(), m("label", Xm, [
      e.kind === "radio" ? be((u(), m("input", dl({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": n[0] || (n[0] = (a) => t.value = a),
        value: e.option
      }, l.$attrs), null, 16, Ym)), [
        [Vo, t.value]
      ]) : be((u(), m("input", dl({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": n[1] || (n[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, Qm)), [
        [qa, t.value]
      ]),
      $t(l.$slots, "default")
    ]));
  }
}), Fl = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: "info" }, duration: { type: Number, default: 0 } },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const l = e, n = t, a = T(!1), i = T(!1);
    let s;
    function o() {
      clearTimeout(s), a.value = i.value = !1, n("dismiss");
    }
    return He(() => [l.message, l.duration, l.tone, a.value, i.value], () => {
      clearTimeout(s), l.message && l.duration > 0 && !a.value && !i.value && (s = setTimeout(o, l.duration));
    }, { immediate: !0 }), li(() => clearTimeout(s)), (c, r) => e.message ? (u(), fe(B(Vl), {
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
      default: ue(() => [
        W(f(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : P("", !0);
  }
};
async function Ln(e, t) {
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
const Zm = { class: "contacts" }, _m = { class: "op-actions" }, eh = { class: "place-actions" }, th = { class: "op-fields" }, lh = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const l = t, n = T(""), a = T(null), i = T([]), s = T(!1), o = T(""), c = T(""), r = le(() => n.value === "Phone"), d = le(() => r.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), h = le(() => r.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), y = le(() => h.value.map((x) => ({ key: x, label: Ut(x, e.t), width: x === "address" ? 280 : 155, format: (b) => typeof b == "boolean" ? b ? e.t("بله", "Yes") : e.t("خیر", "No") : b })));
    function g(x) {
      n.value = x, a.value = null, o.value = c.value = "";
    }
    async function p(x = {}) {
      var b, A;
      if (o.value = c.value = "", a.value = { ...x, cityId: (b = x.city) == null ? void 0 : b.id }, !r.value) {
        s.value = !0;
        try {
          i.value = (await Ln("City")).map((U) => {
            var k, q, M;
            return { value: U.id, label: [U.name, (k = U.province) == null ? void 0 : k.name, (M = (q = U.province) == null ? void 0 : q.country) == null ? void 0 : M.name].filter(Boolean).join(" · ") };
          }), (A = x.city) != null && A.id && !i.value.some((U) => U.value === x.city.id) && i.value.push({ value: x.city.id, label: x.city.name });
        } catch {
          o.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          s.value = !1;
        }
      }
    }
    async function $(x, b = !1) {
      if (!e.write || s.value || !x || b && !await Xt(e.t("حذف شود؟ ", "Delete? ") + (x.number || x.title || x.address))) return;
      const A = { customerId: e.customer.id };
      for (const U of h.value) A[U] = x[U];
      r.value || (A.cityId = x.cityId), s.value = !0;
      try {
        await Ke("/v1/api/" + n.value + (x.id ? "/" + x.id : ""), b ? "delete" : x.id ? "put" : "post", b ? void 0 : La(A)), a.value = null, o.value = "", c.value = e.t("تغییر ثبت شد.", "Saved."), l("reload");
      } catch (U) {
        o.value = U.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        s.value = !1;
      }
    }
    return (x, b) => (u(), m("div", Zm, [
      v("div", _m, [
        j(lt, {
          disabled: s.value,
          variant: "outline",
          onClick: b[0] || (b[0] = (A) => g("Phone"))
        }, {
          default: ue(() => {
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
          onClick: b[1] || (b[1] = (A) => g("Address"))
        }, {
          default: ue(() => {
            var A;
            return [
              W(f(e.t("نشانی‌ها", "Addresses")) + " (" + f(((A = e.customer.addresses) == null ? void 0 : A.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      a.value ? P("", !0) : (u(), fe(Fl, {
        key: 0,
        message: o.value,
        tone: "danger",
        onDismiss: b[2] || (b[2] = (A) => o.value = "")
      }, null, 8, ["message"])),
      j(Fl, {
        message: c.value,
        tone: "success",
        duration: 5e3,
        onDismiss: b[3] || (b[3] = (A) => c.value = "")
      }, null, 8, ["message"]),
      n.value && (!a.value || r.value) ? (u(), fe(Il, {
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
        toolbar: ue(() => [
          e.write ? (u(), fe(lt, {
            key: 0,
            class: "add-action",
            disabled: s.value,
            onClick: b[4] || (b[4] = (A) => p())
          }, {
            default: ue(() => [
              W(f(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : P("", !0)
        ]),
        actions: ue(({ row: A }) => [
          v("div", eh, [
            j(xt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: s.value,
              onClick: (U) => p(A)
            }, null, 8, ["label", "disabled", "onClick"]),
            j(xt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: s.value,
              onClick: (U) => $(A, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : P("", !0),
      a.value ? (u(), fe(eo(r.value ? Lt : "div"), dl({ key: 2 }, r.value ? { modelValue: !0, title: d.value } : {}, {
        "onUpdate:modelValue": b[18] || (b[18] = (A) => {
          a.value = null, o.value = "";
        })
      }), {
        default: ue(() => [
          v("form", {
            onSubmit: b[17] || (b[17] = De((A) => $(a.value), ["prevent"]))
          }, [
            o.value ? (u(), fe(B(Vl), {
              key: 0,
              tone: "danger"
            }, {
              default: ue(() => [
                W(f(o.value), 1)
              ]),
              _: 1
            })) : P("", !0),
            v("div", th, [
              r.value ? (u(), m(F, { key: 0 }, [
                j(Ze, {
                  modelValue: a.value.number,
                  "onUpdate:modelValue": b[5] || (b[5] = (A) => a.value.number = A),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                j(Ze, {
                  modelValue: a.value.type,
                  "onUpdate:modelValue": b[6] || (b[6] = (A) => a.value.type = A),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                j(fl, {
                  modelValue: a.value.isPrimary,
                  "onUpdate:modelValue": b[7] || (b[7] = (A) => a.value.isPrimary = A)
                }, {
                  default: ue(() => [
                    W(f(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (u(), m(F, { key: 1 }, [
                j(Ze, {
                  modelValue: a.value.title,
                  "onUpdate:modelValue": b[8] || (b[8] = (A) => a.value.title = A),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                j(Kt, {
                  modelValue: a.value.cityId,
                  "onUpdate:modelValue": b[9] || (b[9] = (A) => a.value.cityId = A),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: s.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                j(Ze, {
                  modelValue: a.value.address,
                  "onUpdate:modelValue": b[10] || (b[10] = (A) => a.value.address = A),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                j(Ze, {
                  modelValue: a.value.postalCode,
                  "onUpdate:modelValue": b[11] || (b[11] = (A) => a.value.postalCode = A),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                j(Ze, {
                  modelValue: a.value.latitude,
                  "onUpdate:modelValue": b[12] || (b[12] = (A) => a.value.latitude = A),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                j(Ze, {
                  modelValue: a.value.longitude,
                  "onUpdate:modelValue": b[13] || (b[13] = (A) => a.value.longitude = A),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                j(fl, {
                  modelValue: a.value.isMain,
                  "onUpdate:modelValue": b[14] || (b[14] = (A) => a.value.isMain = A)
                }, {
                  default: ue(() => [
                    W(f(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              j(Ze, {
                modelValue: a.value.description,
                "onUpdate:modelValue": b[15] || (b[15] = (A) => a.value.description = A),
                maxlength: "512",
                multiline: "",
                label: e.t("توضیح", "Description")
              }, null, 8, ["modelValue", "label"])
            ]),
            j(lt, {
              type: "submit",
              busy: s.value
            }, {
              default: ue(() => [
                W(f(e.t("ذخیره", "Save")), 1)
              ]),
              _: 1
            }, 8, ["busy"]),
            j(lt, {
              variant: "outline",
              disabled: s.value,
              onClick: b[16] || (b[16] = (A) => {
                a.value = null, o.value = "";
              })
            }, {
              default: ue(() => [
                W(f(e.t("انصراف", "Cancel")), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 32)
        ]),
        _: 1
      }, 16)) : P("", !0)
    ]));
  }
}, ah = ["multiple", "accept", "disabled"], nh = ["disabled"], ih = {
  key: 0,
  class: "queued-files"
}, sh = ["disabled", "onClick", "aria-label"], oh = ["aria-label", "disabled"], uh = {
  key: 2,
  role: "alert"
}, ci = {
  __name: "DropFile",
  props: /* @__PURE__ */ ft({ label: String, accept: String, disabled: Boolean, limit: Number, max: { type: Number, default: 1 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = pt(e, "modelValue"), n = T(), a = T(!1), i = T(""), s = document.documentElement.lang === "fa";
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
        onDragover: r[3] || (r[3] = De((h) => a.value = !e.disabled, ["prevent"])),
        onDragleave: r[4] || (r[4] = (h) => a.value = !1),
        onDrop: r[5] || (r[5] = De((h) => {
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
        }, null, 40, ah),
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
        ], 8, nh),
        e.max > 1 && ((d = l.value) != null && d.length) ? (u(), m("div", ih, [
          (u(!0), m(F, null, oe(l.value, (h, y) => (u(), m("button", {
            key: y,
            type: "button",
            disabled: e.disabled,
            onClick: (g) => l.value = l.value.filter((p, $) => $ !== y),
            "aria-label": (s ? "حذف " : "Remove ") + h.name
          }, [
            v("bdi", null, f(h.name), 1),
            j(Fe, { name: "trash" })
          ], 8, sh))), 128))
        ])) : P("", !0),
        e.max === 1 && l.value ? (u(), m("button", {
          key: 1,
          type: "button",
          class: "row-action danger",
          "aria-label": s ? "برداشتن فایل" : "Remove file",
          disabled: e.disabled,
          onClick: r[2] || (r[2] = (h) => l.value = null)
        }, [
          j(Fe, { name: "trash" })
        ], 8, oh)) : P("", !0),
        i.value ? (u(), m("small", uh, f(i.value), 1)) : P("", !0)
      ], 34);
    };
  }
}, rh = { class: "operation-date" }, dh = ["aria-label", "value", "disabled", "required"], ch = ["name", "value"], fh = {
  __name: "OperationDate",
  props: /* @__PURE__ */ ft([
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
    const t = e, l = pt(e, "modelValue"), n = T(""), a = T("");
    He(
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
    return (s, o) => (u(), m("div", rh, [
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
      }, null, 40, dh)) : P("", !0),
      v("input", {
        type: "hidden",
        name: e.field,
        value: l.value
      }, null, 8, ch)
    ]));
  }
}, vh = ["data-array"], mh = ["checked", "onChange"], hh = ["disabled", "onClick"], yh = ["disabled"], ph = {
  key: 1,
  class: "wide"
}, gh = {
  key: 1,
  class: "op-fields"
}, bh = { key: 5 }, kh = {
  key: 0,
  "aria-hidden": "true",
  class: "required-mark"
}, wh = ["name", "required"], Ch = ["value"], $h = ["name", "required"], Sh = { value: !0 }, xh = { value: !1 }, Vh = ["name", "minlength", "maxlength", "required"], Ih = ["name", "type", "step", "min", "max", "required", "maxlength", "minlength", "inputmode", "autocomplete", "dir"], ka = {
  __name: "OpField",
  props: /* @__PURE__ */ ft(["doc", "schema", "field", "t", "required", "path", "customer"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var r, d;
    const t = e, l = new Set((d = (r = document.querySelector("#app")) == null ? void 0 : r.dataset.pages) == null ? void 0 : d.split(/\s+/)), n = le(() => {
      var $;
      if (i.value.type !== "string") return;
      const h = ($ = t.path.match(/^\/v1\/api\/(Address|Phone|Price|RealCustomer|LegalCustomer|Order|Payment|Invoice|Item|Customer|Stock|SaleType|Unit|Currency|Country|City|Province|CustomerCategory)\/\{id\}/)) == null ? void 0 : $[1], y = t.path.startsWith("/referrer") || t.path.startsWith("/attributions"), g = t.field === "categoryId" && /\/(RealCustomer|LegalCustomer)/.test(t.path) ? "CustomerCategory" : y && (t.field === "typeId" || t.field === "id" && t.path.startsWith("/referrer-types/")) ? "referrer-types" : y && (t.field === "referrerId" || t.field === "id" && t.path.startsWith("/referrers/")) ? "referrers" : t.field === "id" ? h : { addressId: "Address", phoneId: "Phone", priceId: "Price", purchaseId: "Invoice", quotationId: "Order", orderId: "Order", invoiceId: "Invoice", paymentId: "Payment", customerId: "Customer", itemId: "Item", unitId: "Unit", primaryUnitId: "Unit", secondaryUnitId: "Unit", stockId: "Stock", currencyId: "Currency", saleTypeId: "SaleType", customerCategoryId: "CustomerCategory", provinceId: "Province", cityId: "City", countryId: "Country" }[t.field], p = { Address: "customers", Phone: "customers", RealCustomer: "customers", LegalCustomer: "customers", referrers: "referrals", "referrer-types": "referrals", Order: "orders", Invoice: "invoices", Payment: "payments", Customer: "customers", CustomerCategory: "customers", Province: "provinces", City: "cities", Country: "locations" }[g] || "inventory";
      return l.has(p) ? g : void 0;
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
    function c() {
      var h;
      a.value = [
        ...a.value || [],
        ((h = Mn(t.doc, i.value.items)) == null ? void 0 : h.type) === "object" ? {} : ""
      ];
    }
    return (h, y) => {
      var p, $;
      const g = Zs("OpField", !0);
      return i.value.type === "array" ? (u(), m("fieldset", {
        key: 0,
        "data-array": e.field,
        class: "wide"
      }, [
        v("legend", null, f(B(Ut)(e.field, e.t)), 1),
        (p = i.value.items) != null && p.enum ? (u(!0), m(F, { key: 0 }, oe(i.value.items.enum, (x) => {
          var b;
          return u(), m("label", {
            key: x,
            class: "check"
          }, [
            v("input", {
              type: "checkbox",
              checked: (b = a.value) == null ? void 0 : b.includes(x),
              onChange: (A) => a.value = A.target.checked ? [...a.value || [], x] : a.value.filter((U) => U !== x)
            }, null, 40, mh),
            W(f(x), 1)
          ]);
        }), 128)) : (u(), m(F, { key: 1 }, [
          (u(!0), m(F, null, oe(a.value, (x, b) => (u(), m("fieldset", {
            class: "nested-row",
            key: b
          }, [
            v("legend", null, f(e.t("ردیف", "Row")) + " " + f((b + 1).toLocaleString(e.t("fa", "en"))), 1),
            j(g, {
              schema: i.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: a.value[b],
              "onUpdate:modelValue": (A) => a.value[b] = A,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            v("button", {
              type: "button",
              class: "link",
              disabled: a.value.length <= (i.value.minItems || 0),
              onClick: (A) => a.value.splice(b, 1)
            }, f(e.t("حذف ردیف", "Remove row")), 9, hh)
          ]))), 128)),
          v("button", {
            type: "button",
            class: "link",
            disabled: (($ = a.value) == null ? void 0 : $.length) >= i.value.maxItems,
            onClick: c
          }, f(e.t("افزودن ردیف", "Add row")), 9, yh)
        ], 64))
      ], 8, vh)) : i.value.properties ? (u(), m("fieldset", ph, [
        v("legend", null, f(B(Ut)(e.field, e.t)), 1),
        a.value ? (u(), m("div", gh, [
          (u(!0), m(F, null, oe(i.value.properties, (x, b) => {
            var A;
            return u(), fe(g, {
              key: b,
              field: b,
              customer: i.value.properties.customerId ? a.value.customerId || "" : void 0,
              schema: x,
              doc: e.doc,
              t: e.t,
              path: e.path,
              required: (A = i.value.required) == null ? void 0 : A.includes(b),
              modelValue: a.value[b],
              "onUpdate:modelValue": (U) => a.value[b] = U
            }, null, 8, ["field", "customer", "schema", "doc", "t", "path", "required", "modelValue", "onUpdate:modelValue"]);
          }), 128))
        ])) : (u(), m("button", {
          key: 0,
          type: "button",
          onClick: y[0] || (y[0] = (x) => a.value = {})
        }, f(e.t("افزودن", "Add")), 1))
      ])) : e.field === "addressId" && B(l).has("customers") && e.customer !== void 0 ? (u(), fe(Ro, {
        key: 2,
        modelValue: a.value,
        "onUpdate:modelValue": y[1] || (y[1] = (x) => a.value = x),
        customer: e.customer,
        t: e.t,
        required: e.required
      }, null, 8, ["modelValue", "customer", "t", "required"])) : n.value ? (u(), fe(Ia, {
        field: e.field,
        key: n.value,
        kind: n.value,
        label: B(Ut)(e.field, e.t),
        required: e.required,
        t: e.t,
        modelValue: a.value,
        "onUpdate:modelValue": y[2] || (y[2] = (x) => a.value = x)
      }, null, 8, ["field", "kind", "label", "required", "t", "modelValue"])) : (["date", "date-time"].includes(i.value.format) || e.field === "date" && e.path.startsWith("/v1/api/Receipt")) && !s.value ? (u(), fe(fh, {
        key: 4,
        modelValue: a.value,
        "onUpdate:modelValue": y[3] || (y[3] = (x) => a.value = x),
        field: e.field,
        label: B(Ut)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": i.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (u(), m("label", bh, [
        v("span", null, [
          W(f(B(Ut)(e.field, e.t)), 1),
          e.required ? (u(), m("b", kh, " *")) : P("", !0)
        ]),
        s.value ? (u(), fe(Ye, { key: 0 }, {
          default: ue(() => [
            be(v("select", {
              name: e.field,
              "onUpdate:modelValue": y[4] || (y[4] = (x) => a.value = x),
              required: e.required
            }, [
              y[8] || (y[8] = v("option", { value: "" }, "—", -1)),
              (u(!0), m(F, null, oe(s.value, (x) => (u(), m("option", { value: x }, f(e.t(o[x] || x, x)), 9, Ch))), 256))
            ], 8, wh), [
              [it, a.value]
            ])
          ]),
          _: 1
        })) : i.value.type === "boolean" ? (u(), fe(Ye, { key: 1 }, {
          default: ue(() => [
            be(v("select", {
              name: e.field,
              "onUpdate:modelValue": y[5] || (y[5] = (x) => a.value = x),
              required: e.required
            }, [
              y[9] || (y[9] = v("option", { value: "" }, "—", -1)),
              v("option", Sh, f(e.t("بله", "Yes")), 1),
              v("option", xh, f(e.t("خیر", "No")), 1)
            ], 8, $h), [
              [it, a.value]
            ])
          ]),
          _: 1
        })) : ["text", "body", "description", "reason"].includes(e.field) ? be((u(), m("textarea", {
          key: 2,
          name: e.field,
          minlength: i.value.minLength,
          maxlength: i.value.maxLength,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": y[6] || (y[6] = (x) => a.value = x),
          required: e.required
        }, null, 8, Vh)), [
          [We, a.value]
        ]) : be((u(), m("input", {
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
        }, null, 8, Ih)), [
          [Po, a.value]
        ])
      ]));
    };
  }
}, Ph = {
  key: 0,
  role: "alert"
}, Th = {
  key: 1,
  class: "team"
}, Ah = { class: "op-actions" }, Uh = ["disabled"], Eh = { class: "op-fields" }, Oh = ["disabled"], Rh = ["required"], Mh = ["value"], Nh = ["disabled"], jh = { key: 2 }, Dh = { key: 3 }, qh = ["onClick"], Lh = ["disabled", "onClick"], Fh = { key: 4 }, Bh = { class: "op-actions" }, zh = ["onClick"], Wh = { key: 5 }, Hh = { class: "op-actions" }, as = "/admin/api/team", Kh = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = T(), l = T(), n = T(), a = T(""), i = T(""), s = T(!1);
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
    return Vt(() => o()), (h, y) => {
      var g;
      return u(), m(F, null, [
        i.value ? (u(), m("p", Ph, f(i.value), 1)) : P("", !0),
        t.value ? (u(), m("div", Th, [
          v("p", null, f(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          v("div", Ah, [
            v("button", {
              onClick: y[0] || (y[0] = (p) => {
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
              onClick: y[1] || (y[1] = (p) => c({ email: "", roleId: "", active: !0 }))
            }, [
              j(Fe, {
                name: "plus",
                size: 16
              }),
              W(f(e.t("همکار جدید", "Add staff")), 1)
            ], 8, Uh)
          ]),
          l.value ? (u(), m("form", {
            key: 0,
            onSubmit: y[5] || (y[5] = De((p) => o({ role: l.value }), ["prevent"]))
          }, [
            v("label", null, [
              W(f(e.t("نام نقش", "Role name")), 1),
              be(v("input", {
                required: "",
                "onUpdate:modelValue": y[2] || (y[2] = (p) => l.value.name = p),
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
            v("div", Eh, [
              (u(!0), m(F, null, oe(t.value.available, (p) => (u(), fe(fl, {
                class: "check",
                key: p,
                modelValue: l.value.scopes,
                "onUpdate:modelValue": y[3] || (y[3] = ($) => l.value.scopes = $),
                value: p
              }, {
                default: ue(() => [
                  W(f(e.t(
                    (p.endsWith(".read") ? "خواندن " : "نوشتن ") + (d[p.split(".")[0]] || p),
                    p
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (u(!0), m(F, null, oe(l.value.scopes.filter((p) => !t.value.available.includes(p)), (p) => (u(), m("small", null, f(p) + " · " + f(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            v("button", {
              disabled: s.value || !l.value.scopes.length
            }, [
              j(Fe, {
                name: "badge-check",
                size: 16
              }),
              W(f(e.t("ذخیره نقش", "Save role")), 1)
            ], 8, Oh),
            v("button", {
              type: "button",
              class: "link",
              onClick: y[4] || (y[4] = (p) => l.value = null)
            }, f(e.t("لغو", "Cancel")), 1)
          ], 32)) : P("", !0),
          n.value ? (u(), m("form", {
            key: 1,
            onSubmit: y[11] || (y[11] = De((p) => o({ member: n.value, password: a.value }), ["prevent"]))
          }, [
            v("label", null, [
              W(f(e.t("ایمیل همکار", "Staff email")), 1),
              be(v("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": y[6] || (y[6] = (p) => n.value.email = p)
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
              be(v("input", {
                type: "password",
                name: "staffPassword",
                minlength: "12",
                maxlength: "256",
                autocomplete: "new-password",
                required: !n.value.id,
                "onUpdate:modelValue": y[7] || (y[7] = (p) => a.value = p)
              }, null, 8, Rh), [
                [We, a.value]
              ])
            ]),
            v("label", null, [
              W(f(e.t("نقش", "Role")), 1),
              j(Ye, null, {
                default: ue(() => [
                  be(v("select", {
                    name: "roleId",
                    "onUpdate:modelValue": y[8] || (y[8] = (p) => n.value.roleId = p),
                    required: ""
                  }, [
                    y[12] || (y[12] = v("option", { value: "" }, "—", -1)),
                    (u(!0), m(F, null, oe(t.value.roles, (p) => (u(), m("option", {
                      value: p.id
                    }, f(p.name), 9, Mh))), 256))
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
              "onUpdate:modelValue": y[9] || (y[9] = (p) => n.value.active = p)
            }, {
              default: ue(() => [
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
            ], 8, Nh),
            v("button", {
              type: "button",
              class: "link",
              onClick: y[10] || (y[10] = (p) => {
                n.value = null, a.value = "";
              })
            }, f(e.t("لغو", "Cancel")), 1)
          ], 32)) : P("", !0),
          !t.value.roles.length && !l.value ? (u(), m("p", jh, f(e.t("برای افزودن همکار، ابتدا یک نقش بسازید و دسترسی‌های آن را مشخص کنید.", "Create a role before adding staff.")), 1)) : P("", !0),
          t.value.roles.length ? (u(), m("h3", Dh, f(e.t("نقش‌ها", "Roles")), 1)) : P("", !0),
          (u(!0), m(F, null, oe(t.value.roles, (p) => (u(), m("div", {
            key: p.id,
            class: "op-actions"
          }, [
            v("strong", null, f(p.name), 1),
            v("button", {
              class: "link",
              onClick: ($) => {
                l.value = { ...p, scopes: [...p.scopes] }, n.value = null, a.value = "";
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
              disabled: s.value || t.value.members.some(($) => $.roleId === p.id),
              onClick: ($) => r(p)
            }, [
              j(Fe, {
                name: "trash",
                size: 16
              }),
              W(f(e.t("حذف نقش", "Remove role")), 1)
            ], 8, Lh)
          ]))), 128)),
          t.value.members.length ? (u(), m("h3", Fh, f(e.t("همکاران", "Staff")), 1)) : P("", !0),
          (u(!0), m(F, null, oe(t.value.members, (p) => {
            var $;
            return u(), m("div", Bh, [
              v("bdi", null, f(p.email), 1),
              W(f(($ = t.value.roles.find((x) => x.id === p.roleId)) == null ? void 0 : $.name) + " · " + f(p.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              v("button", {
                class: "link",
                onClick: (x) => c(p)
              }, [
                j(Fe, {
                  name: "pencil",
                  size: 16
                }),
                W(f(e.t("ویرایش همکار", "Edit staff")), 1)
              ], 8, zh)
            ]);
          }), 256)),
          (g = t.value.events) != null && g.length ? (u(), m("details", Wh, [
            v("summary", null, f(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (u(!0), m(F, null, oe(t.value.events, (p) => {
              var $;
              return u(), m("div", Hh, [
                v("time", null, f(new Date(p.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                v("bdi", null, f(p.actor === "owner" ? e.t("مالک", "Owner") : (($ = t.value.members.find((x) => x.id === p.actor)) == null ? void 0 : $.email) || p.actor), 1),
                v("bdi", null, f(p.operation), 1),
                v("strong", null, f(p.status), 1)
              ]);
            }), 256))
          ])) : P("", !0)
        ])) : P("", !0)
      ], 64);
    };
  }
}, Jh = ["id"], Gh = { key: 0 }, Xh = {
  key: 1,
  class: "session-bar"
}, Yh = { class: "list-tools" }, Qh = {
  key: 0,
  class: "resource-bar"
}, Zh = ["disabled", "aria-label"], _h = { value: "" }, ey = { value: "wallet" }, ty = { value: "checkout" }, ly = {
  key: 1,
  class: "resource-bar"
}, ay = ["value", "disabled", "aria-label"], ny = ["value"], iy = { class: "op-actions" }, sy = ["aria-expanded"], oy = ["disabled"], uy = { class: "op-actions" }, ry = ["data-method"], dy = { class: "action-heading" }, cy = { key: 0 }, fy = ["value", "disabled"], vy = ["value"], my = ["disabled"], hy = {
  key: 0,
  class: "wide"
}, yy = {
  key: 1,
  class: "wide",
  role: "status"
}, py = { key: 0 }, gy = { key: 0 }, by = { key: 0 }, ky = {
  key: 4,
  class: "dt server-footer"
}, wy = { class: "dt-foot" }, Cy = {
  key: 0,
  class: "page-size"
}, $y = ["disabled"], Sy = ["value"], xy = { "aria-live": "polite" }, Vy = {
  key: 3,
  class: "op-actions"
}, Iy = ["onClick"], Py = {
  key: 4,
  role: "status"
}, Ty = ["href"], Ay = {
  key: 10,
  role: "note"
}, Uy = {
  key: 11,
  class: "op-actions"
}, Ey = ["data-action", "disabled", "onClick"], wn = "/v1/api/Receipt/BasedOnInvoice", Oy = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    var et;
    const t = e, l = t.t, n = Al(), a = Al([]), i = T(""), s = T({}), o = T({}), c = Al(), r = Al(), d = T(!1), h = T(""), y = T(""), g = T(!1), p = T(), $ = T(), x = T(), b = document.querySelector("#app").dataset.grants.split(" "), A = b.includes("owner"), U = A || b.includes(t.module + ".write"), k = le(() => a.value.find((O) => O.key === i.value)), q = new Set((et = document.querySelector("#app").dataset.pages) == null ? void 0 : et.split(/\s+/)), M = le(() => {
      var O;
      return ((O = k.value) == null ? void 0 : O.path) === "/v1/api/Order/WalletTopUps";
    }), D = le(() => {
      var O;
      return ((O = k.value) == null ? void 0 : O.key) === "post /v1/api/Invoice" && q.has("customers") && q.has("inventory");
    }), N = T(!1), ee = T(!1), J = le(() => a.value.find((O) => O.path === t.home && O.method === "get") || a.value.find((O) => O.method === "get")), he = le(() => a.value.filter((O) => O.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|WalletTopUps|Invoice|Receipt|issue|Send)$/.test(O.path))), H = le(() => a.value.filter((O) => O.method === "get" && (t.module === "referral" ? O.path.endsWith("/search") : O.path.endsWith("/Paged") && (t.module === "catalog" ? ["Item", "Unit", "Price", "Currency", "SaleType", "Stock"] : t.module === "customer" ? ["Customer", "CustomerCategory", "RealCustomer", "LegalCustomer", "Phone", "Address"] : []).includes(O.resource)))), Z = le(() => H.value.includes(k.value)), G = T(), ve = le(() => {
      var O;
      return ((O = k.value) == null ? void 0 : O.path) === "/v1/api/Receipt" && k.value.method === "post";
    }), Ce = le(() => {
      var O, z;
      return ((O = k.value) == null ? void 0 : O.path) === wn && ((z = G.value) == null ? void 0 : z.id);
    }), Y = le(() => {
      var O, z;
      return Number(((O = o.value) == null ? void 0 : O.discount) || 0) + (((z = o.value) == null ? void 0 : z.drafts) || []).reduce((me, Ee) => me + Number(Ee.amount || 0), 0);
    }), I = le(() => {
      var O;
      return (Ce.value || ve.value) && (!((O = o.value.drafts) != null && O.length) || o.value.drafts.some((z) => {
        var me, Ee;
        return !((me = z.number) != null && me.trim()) || !((Ee = z.bankAccountId) != null && Ee.trim()) || !z.date || !(z.amount > 0);
      }) || !o.value.date || Ce.value && Y.value !== Number(G.value.netPrice) || ve.value && !o.value.customerId && !o.value.phoneNumber);
    }), S = {
      "/v1/api/Coupons": { put: "/v1/api/Coupons/{code}" },
      "/referrer-types/search": { put: "/referrer-types/update", post: "/referrer-types/create" }
    };
    function C(O) {
      var Ee, Se;
      const z = (Ee = k.value) == null ? void 0 : Ee.path;
      if (!z || k.value.method !== "get") return;
      const me = ((Se = S[z]) == null ? void 0 : Se[O]) || (Z.value && z.endsWith("/Paged") ? z.replace("/Paged", O === "put" ? "/{id}" : "") : null);
      return a.value.find((dt) => dt.method === O && dt.path === me);
    }
    const w = le(() => C("put")), ie = le(() => C("post"));
    function Re(O) {
      const z = H.value.find((me) => me.key === O);
      !z || d.value || (N.value = !1, Me.value = void 0, Ue(z), K());
    }
    function Le(O, z) {
      Pe();
      const me = Object.values(O.schema.properties || {});
      ee.value = O.method !== "get" && !O.binary && O.schema.type !== "array" && me.length + O.params.length <= 5 && !me.some((Ee) => Ee.$ref || ["object", "array"].includes(Ee.type)), Ue(O, z);
    }
    const Me = T();
    function Pe() {
      var O;
      L.value && ((O = k.value) == null ? void 0 : O.method) === "get" && (Me.value = { key: i.value, params: { ...s.value } });
    }
    async function Qe() {
      const O = Oe.value;
      try {
        const z = await Ke("/v1/api/Customer/" + encodeURIComponent(O.id));
        if (Oe.value !== O) return;
        r.value ? r.value = z : c.value = z;
      } catch {
        h.value = l("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function at() {
      if (d.value) return;
      ee.value = N.value = !1;
      const O = Me.value;
      Me.value = void 0, O ? (Ue(a.value.find((z) => z.key === O.key)), s.value = O.params, K()) : J.value && (Ue(J.value), K());
    }
    const pe = le(() => {
      var Se, dt;
      const O = Oe.value;
      if (!O) return [];
      const z = O.orderId || (t.module === "order" ? O.id : null), me = O.invoiceId || (t.module === "invoice" ? O.id : null), Ee = O.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          z,
          l("سفارش مرتبط", "Linked order")
        ],
        [
          "customers",
          "/v1/api/Customer/{id}",
          "id",
          Ee,
          l("پرونده مشتری", "Customer record")
        ],
        [
          "invoices",
          "/v1/api/Invoice/{id}",
          "id",
          me,
          l("فاکتور مرتبط", "Linked invoice")
        ],
        [
          "invoices",
          "/v1/api/Invoice/Paged",
          "orderId",
          z,
          l("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((dt = (Se = k.value) == null ? void 0 : Se.resource) != null && dt.endsWith("Customer")) ? O.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([ct, , , Be]) => Be && ct !== t.anchor && document.getElementById(ct));
    });
    let _;
    function se([O, z, me, Ee]) {
      const Se = document.getElementById(O);
      Se && (location.hash && (location.hash = O), Se.dispatchEvent(
        new CustomEvent("record", { detail: { path: z, key: me, value: Ee } })
      ), Se.scrollIntoView({ block: "start" }));
    }
    function V() {
      if (!_ || d.value) return;
      const { path: O, key: z, value: me } = _;
      _ = null;
      const Ee = a.value.find((Se) => Se.method === "get" && Se.path === O);
      Ee && (Ue(Ee), s.value[z] = me, K());
    }
    function E(O) {
      d.value || (_ = O.detail, x.value.open ? V() : x.value.open = !0);
    }
    Vt(() => x.value.addEventListener("record", E)), Ft(() => {
      _ = null;
    });
    const L = le(() => {
      const O = c.value;
      return Array.isArray(O) ? O : Array.isArray(O == null ? void 0 : O.items) && !O.id && !O.ticket ? O.items : Array.isArray(O == null ? void 0 : O.keys) ? O.keys : null;
    }), ae = T({}), Q = le(
      () => {
        var O;
        return ((O = L.value) == null ? void 0 : O.map((z, me) => ({
          ...z,
          ...Object.fromEntries(["item", "currency", "saleType", "unit", "category", "city", "province", "country", "primaryUnit", "secondaryUnit"].filter((Ee) => {
            var Se, dt;
            return ((Se = z[Ee]) == null ? void 0 : Se.title) || ((dt = z[Ee]) == null ? void 0 : dt.name);
          }).map((Ee) => [Ee, z[Ee].title || z[Ee].name])),
          ...t.module === "referral" && z.typeId ? { referralType: ae.value[z.typeId] || "—" } : {},
          _idx: me
        }))) || [];
      }
    ), te = le(() => {
      const O = Array.from(new Set(Q.value.flatMap((me) => Object.keys(me)))).filter(
        (me) => me !== "_idx" && !(["referral", "customer", "discount", "invoice", "order", "payment", "catalog", "licensing"].includes(t.module) && (/Id$/.test(me) || me === "id")) && !(t.module === "payment" && ["callbackUrl", "returnUrl"].includes(me)) && Q.value.some((Ee) => Ee[me] != null && typeof Ee[me] != "object")
      ), z = [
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
      return [...new Set(z.concat(O))].filter((me) => O.includes(me)).map((me) => {
        var Ee;
        return {
          key: me,
          label: Ut(me, l),
          width: 150,
          type: typeof ((Ee = Q.value.find((Se) => Se[me] != null)) == null ? void 0 : Ee[me]) == "number" ? "number" : "text",
          format: (Se) => Se == null || Se === "" ? "—" : t.module === "licensing" && me === "status" ? l({ Active: "فعال", Suspended: "معلق", Revoked: "باطل‌شده", Expired: "منقضی" }[Se] || Se, Se) : t.module === "payment" && me === "provider" ? { 1: l("سپ", "SEP"), 2: l("ایران تراکنش", "Iran Tarakonesh") }[Se] || Se : t.module === "payment" && me === "status" ? [null, l("ایجادشده", "Created"), l("در انتظار", "Pending"), l("موفق", "Succeeded"), l("ناموفق", "Failed"), l("لغوشده", "Cancelled"), l("منقضی", "Expired")][Se] || Se : me === "customerType" && [1, 2].includes(Number(Se)) ? Number(Se) === 1 ? l("حقیقی", "Individual") : l("حقوقی", "Company") : typeof Se == "boolean" ? Se ? l("بله", "Yes") : l("خیر", "No") : /At(Utc)?$/.test(me) && typeof Se == "string" && Number.isFinite(Date.parse(Se)) ? new Date(Se).toLocaleString(l("fa-IR", "en"), { dateStyle: "short", timeStyle: "short" }) : t.module === "referral" && me === "status" && ["settled", "accrued", "cancelled"].includes(Se) ? l({ settled: "تسویه‌شده", accrued: "در انتظار تسویه", cancelled: "لغوشده" }[Se], Se) : t.module === "referral" && me === "status" && [1, 2].includes(Se) ? Se === 1 ? l("فعال", "Active") : l("معلق", "Suspended") : Se
        };
      });
    }), de = le(() => {
      var O, z, me;
      return ((me = (z = (O = n.value) == null ? void 0 : O.servers) == null ? void 0 : z[0]) == null ? void 0 : me.url) || "";
    }), ce = le(
      () => a.value.filter(
        (O) => {
          var z, me, Ee, Se, dt, ct, Be, qe, rt, Nt;
          return O.path === wn && ((z = k.value) == null ? void 0 : z.resource) === "Invoice" && k.value.method === "get" && ((me = Oe.value) == null ? void 0 : me.id) && !Oe.value.isPaid && Oe.value.netPrice > 0 || O.resource === ((Ee = k.value) == null ? void 0 : Ee.resource) && O !== k.value && (O.path.includes("{") || O.params.some((we) => we.name === "id") || ((Se = O.schema.properties) == null ? void 0 : Se.id) || ((dt = O.schema.properties) == null ? void 0 : dt.paymentId)) && !(t.module === "order" && O.path.endsWith((ct = Oe.value) != null && ct.closed ? "/Close" : "/Unclose")) && !(t.module === "licensing" && ((Be = Oe.value) == null ? void 0 : Be.status) === "Revoked" && O.method !== "get") && !(t.module === "licensing" && (O.path.endsWith("/resume") && ((qe = Oe.value) == null ? void 0 : qe.status) !== "Suspended" || O.path.endsWith("/suspend") && ((rt = Oe.value) == null ? void 0 : rt.status) !== "Active")) && !(O.path.startsWith("/attributions/") && ((Nt = Oe.value) == null ? void 0 : Nt.status) !== "accrued") && !O.path.endsWith("/upload") && !O.path.endsWith("/download");
        }
      )
    ), re = T(!1), ne = T({}), Ve = le(() => {
      var O;
      return ((O = k.value) == null ? void 0 : O.method) === "get" ? k.value.params.filter((z) => z.in === "query" && !["pageSize", "pageNumber", "purpose"].includes(z.name)) : [];
    }), ge = le(() => Ve.value.filter((O) => s.value[O.name] != null && s.value[O.name] !== ""));
    function ke(O = !1) {
      const z = { ...s.value };
      for (const { name: me } of Ve.value) z[me] = O ? void 0 : ne.value[me];
      Ae.value && (z.pageNumber = 1), s.value = z, re.value = !1, K();
    }
    const $e = le(() => Number(s.value.pageNumber) || 1), Ae = le(
      () => {
        var O;
        return (O = k.value) == null ? void 0 : O.params.some((z) => z.name === "pageNumber");
      }
    ), ze = le(
      () => {
        var O, z, me;
        return ((O = c.value) == null ? void 0 : O.hasNext) ?? (((z = c.value) == null ? void 0 : z.totalCount) != null ? $e.value * (c.value.pageSize || s.value.pageSize || 20) < c.value.totalCount : ((me = L.value) == null ? void 0 : me.length) >= (s.value.pageSize || 20));
      }
    );
    function Ue(O, z) {
      var me, Ee, Se, dt, ct;
      if (O) {
        G.value = z, i.value = O.key, s.value = t.module === "payment" && O === J.value ? { purpose: "" } : {}, o.value = O.schema.type === "array" ? [] : {}, c.value = r.value = $.value = p.value = void 0, h.value = y.value = "";
        for (const Be of O.params) {
          const qe = (z == null ? void 0 : z[Be.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local", includeInactive: t.module === "catalog" ? !0 : void 0 }[Be.name];
          qe != null && (s.value[Be.name] = qe);
        }
        if (ve.value) {
          const Be = /* @__PURE__ */ new Date(), qe = new Date(Be.getTime() - Be.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
          o.value = { date: qe, idempotencyKey: crypto.randomUUID(), drafts: [{ date: qe }] };
        }
        if ((me = O.schema.properties) != null && me.tenantId && (o.value.tenantId = "local"), z) {
          if (O.method === "put" && !O.path.endsWith("/Status") || O.path === "/licenses/amend")
            for (const Be in O.schema.properties)
              z[Be] != null && (o.value[Be] = JSON.parse(JSON.stringify(z[Be])));
          if (O.method === "put") for (const Be of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit", "currency", "saleType", "item", "unit", "customer"])
            (Ee = O.schema.properties) != null && Ee[Be + "Id"] && ((Se = z[Be]) != null && Se.id) && (o.value[Be + "Id"] = z[Be].id);
          if ((dt = O.schema.properties) != null && dt.id && (o.value.id = z.id), O.path === wn) {
            const Be = /* @__PURE__ */ new Date(), qe = new Date(Be.getTime() - Be.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
            o.value = { invoiceId: z.id, date: qe, discount: 0, drafts: [{ date: qe, amount: z.netPrice }] };
          }
          (ct = O.schema.properties) != null && ct.paymentId && (o.value.paymentId = z.id), O.path === "/tickets/reply" && ($.value = z.id), O.method === "get" && O.params.every((Be) => !Be.required || s.value[Be.name]) && K(), x.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function st(O) {
      if (g.value = O.target.open, !g.value) {
        Me.value = void 0, ee.value = N.value = !1, r.value = c.value = void 0, p.value = null, s.value = {}, o.value = {};
        return;
      }
      if (d.value) return;
      if (!n.value)
        try {
          n.value = await Ke("/admin/docs/" + t.module + "/openapi.json"), a.value = Td(n.value, t.module, l, U, A, t.anchor);
        } catch {
          h.value = l(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (_) {
        V();
        return;
      }
      const z = a.value.find((me) => me.path === t.home && me.method === "get") || a.value.find((me) => me.method === "get");
      Ue(z), z && await K();
    }
    function X(O) {
      let z = O.path;
      const me = new URLSearchParams();
      for (const Ee of O.params) {
        const Se = s.value[Ee.name];
        if (Ee.in === "path") {
          if (!Se || [".", ".."].includes(Se) || /[/?#\\]/.test(Se))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          z = z.replace("{" + Ee.name + "}", encodeURIComponent(Se));
        } else Se != null && Se !== "" && me.set(Ee.name, Se);
      }
      return O.path === "/tickets/search" && me.set("preview", "1"), de.value + z + (me.size ? "?" + me : "");
    }
    async function K() {
      var z, me, Ee, Se, dt;
      if (d.value) return;
      const O = k.value;
      if (!I.value) {
        if (O.binary && !p.value) {
          h.value = l("فایل را انتخاب کنید.", "Choose a file.");
          return;
        }
        if (!(O.method !== "get" && !await Xt(
          [
            O.title,
            M.value ? o.value.phoneNumber : ((z = G.value) == null ? void 0 : z.serialNumber) || ((me = G.value) == null ? void 0 : me.number) || ((Ee = G.value) == null ? void 0 : Ee.code) || s.value.id || o.value.id || o.value.paymentId || o.value.code,
            O.path === "/licenses/renew" && !o.value.expiresAtUtc ? l("با تاریخ خالی مجوز بدون انقضا خواهد بود.", "An empty date removes expiry.") : "",
            O.path.startsWith("/attributions/") && G.value ? l("کمیسیون", "Commission") + " " + Number(G.value.commission).toLocaleString(l("fa", "en")) + " " + (o.value.settlementRef || "") : "",
            ve.value ? Y.value.toLocaleString(l("fa", "en")) : "",
            Ce.value ? l("با ثبت رسید، فاکتور تسویه می‌شود.", "This receipt settles the invoice.") : "",
            o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
            l("تغییر ثبت شود؟", "Apply this change?")
          ].filter(Boolean).join(" · "),
          O.method === "delete"
        ))) {
          d.value = !0, h.value = y.value = "", c.value = r.value = void 0;
          try {
            let ct = La(o.value);
            O.binary && (ct = p.value), O.path === "/tickets/reply" && ((Se = p.value) != null && Se.length) && (ct.attachments = await rv(de.value, ct.id, p.value));
            const Be = await Ke(
              X(O),
              O.method,
              O.method === "get" ? void 0 : ct
            );
            if (!g.value) return;
            if (c.value = Be, t.module === "referral" && O.path === "/referrers/search" && Ke(de.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((qe) => {
              ae.value = Object.fromEntries(((qe == null ? void 0 : qe.items) || []).map((rt) => [rt.id, rt.name]));
            }).catch(() => {
            }), O.method !== "get")
              if (ee.value = !1, y.value = l("عملیات انجام شد.", "Saved."), Me.value && a.value.some((qe) => qe.key === Me.value.key && (H.value.includes(qe) || S[qe.path]) && qe.resource === O.resource) && ["put", "post"].includes(O.method)) {
                const qe = Me.value;
                Me.value = void 0, N.value = !1, Ue(a.value.find((rt) => rt.key === qe.key)), s.value = qe.params, c.value = await Ke(X(k.value)), y.value = l("تغییر ثبت شد.", "Saved.");
              } else if (ve.value) {
                Ue(J.value);
                try {
                  c.value = await Ke(X(J.value)), y.value = l("رسید مستقل ثبت شد.", "Standalone receipt saved.");
                } catch {
                  h.value = l("رسید ثبت شد. فهرست را دوباره باز کنید.", "Receipt saved. Reopen the list.");
                }
              } else if (Ce.value) {
                const qe = G.value.id, rt = a.value.find((Nt) => Nt.method === "get" && Nt.path === "/v1/api/Invoice/{id}");
                if (rt) {
                  Ue(rt), s.value.id = qe;
                  try {
                    c.value = await Ke(X(rt)), y.value = l("رسید ثبت شد.", "Receipt recorded.");
                  } catch {
                    h.value = l("رسید ثبت شد. فاکتور را دوباره باز کنید.", "Receipt saved. Reopen the invoice.");
                  }
                }
              } else if ((dt = G.value) != null && dt.id && (t.module === "order" && O.path.startsWith("/v1/api/Order/{id}") && O.method !== "delete" || t.module === "licensing" && O.path.startsWith("/licenses/"))) {
                const qe = G.value.id, rt = a.value.find((Nt) => Nt.method === "get" && Nt.path === (t.module === "order" ? "/v1/api/Order/{id}" : "/licenses/find"));
                if (rt) {
                  Ue(rt), s.value.id = qe;
                  try {
                    c.value = await Ke(X(rt)), y.value = l("تغییر ثبت شد.", "Saved.");
                  } catch {
                    h.value = l("تغییر ثبت شد. فهرست را دوباره باز کنید.", "Saved. Reopen the list.");
                  }
                }
              } else if ((["/v1/api/Invoice", "/v1/api/Invoice/BasedOnQuotation", "/v1/api/Invoice/BasedOnOrder"].includes(O.path) || M.value) && (Be != null && Be.id)) {
                const qe = a.value.find((rt) => rt.method === "get" && rt.path === (M.value ? "/v1/api/Order/{id}" : "/v1/api/Invoice/{id}"));
                if (qe) {
                  Ue(qe), s.value.id = Be.id;
                  try {
                    c.value = await Ke(X(qe));
                  } catch {
                    h.value = l("سند ثبت شد. نمایش سند ممکن نشد. فهرست را باز کنید.", "Document saved. Open the list to retry viewing it.");
                  }
                }
              } else O.path === "/tickets/reply" ? (Ue(a.value.find((qe) => qe.path === "/tickets/find")), s.value.id = ct.id, c.value = await Ke(X(k.value))) : Be || (Ue(
                a.value.find((qe) => qe.path === t.home && qe.method === "get") || a.value.find((qe) => qe.method === "get")
              ), c.value = await Ke(X(k.value)), y.value = l("تغییر ثبت شد.", "Saved."));
          } catch (ct) {
            h.value = {
              401: l("دوباره وارد شوید.", "Please sign in again."),
              403: l("اجازه این عملیات را ندارید.", "Access denied."),
              404: l("موردی پیدا نشد.", "Not found."),
              409: l("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
            }[ct.status] || ct.message || l("درخواست انجام نشد.", "Request failed.");
          } finally {
            d.value = !1;
          }
        }
      }
    }
    function R(O) {
      s.value.pageNumber = $e.value + O, K();
    }
    function xe(O) {
      Pe(), r.value = L.value[O._idx];
      const z = ce.value.find(
        (me) => me.method === "get" && (me.path.endsWith("/{id}") || me.path.endsWith("/find"))
      );
      z && r.value.id && Ue(z, r.value);
    }
    const ut = le(() => k.value && (k.value !== J.value && !Z.value || !!r.value)), Oe = le(
      () => {
        var O, z, me;
        return r.value || ((O = c.value) == null ? void 0 : O.ticket) || ((z = c.value) != null && z.id || (me = c.value) != null && me.code ? c.value : null);
      }
    );
    return (O, z) => {
      var me, Ee, Se, dt, ct, Be, qe, rt, Nt;
      return u(), m("details", {
        ref_key: "root",
        ref: x,
        class: "op",
        id: e.anchor,
        onToggle: De(st, ["self"])
      }, [
        v("summary", null, [
          W(f(e.title) + " ", 1),
          B(U) ? P("", !0) : (u(), m("small", Gh, f(B(l)("فقط خواندن", "Read only")), 1)),
          ut.value ? (u(), fe(lt, {
            key: 1,
            class: "return-list",
            "icon-label": B(l)("بازگشت به فهرست", "Back to list"),
            disabled: d.value,
            onClick: De(at, ["stop", "prevent"])
          }, {
            default: ue(() => [
              j(Fe, { name: "chevron-left" })
            ]),
            _: 1
          }, 8, ["icon-label", "disabled"])) : P("", !0)
        ]),
        g.value ? (u(), m(F, { key: 0 }, [
          e.module === "identity" ? (u(), fe(Kh, {
            key: 0,
            t: B(l)
          }, null, 8, ["t"])) : P("", !0),
          j(Fl, {
            message: h.value,
            tone: "danger",
            onDismiss: z[0] || (z[0] = (we) => h.value = "")
          }, null, 8, ["message"]),
          j(Fl, {
            message: y.value,
            tone: "success",
            duration: 5e3,
            onDismiss: z[1] || (z[1] = (we) => y.value = "")
          }, null, 8, ["message"]),
          e.module === "identity" && k.value === J.value && !N.value ? (u(), m("div", Xh, [
            v("span", null, f(B(l)("نشست‌های فعال مالک", "Active owner sessions")) + " · " + f(((me = c.value) == null ? void 0 : me.activeSessions) ?? "–"), 1),
            B(U) && ((Ee = c.value) == null ? void 0 : Ee.activeSessions) > 1 ? (u(), m("button", {
              key: 0,
              onClick: z[2] || (z[2] = (we) => Le(a.value.find((je) => je.path === "/admin/api/sessions/others")))
            }, [
              j(Fe, { name: "log-out" }),
              W(f(B(l)("خروج سایر نشست‌ها", "End other sessions")), 1)
            ])) : P("", !0)
          ])) : P("", !0),
          k.value ? (u(), m(F, { key: 2 }, [
            v("div", Yh, [
              e.module === "payment" && k.value === J.value && !r.value ? (u(), m("div", Qh, [
                j(Ye, null, {
                  default: ue(() => [
                    be(v("select", {
                      "onUpdate:modelValue": z[3] || (z[3] = (we) => s.value.purpose = we),
                      disabled: d.value,
                      "aria-label": B(l)("نوع پرداخت", "Payment purpose"),
                      onChange: z[4] || (z[4] = (we) => R(1 - $e.value))
                    }, [
                      v("option", _h, f(B(l)("همهٔ پرداخت‌ها", "All payments")), 1),
                      v("option", ey, f(B(l)("شارژ کیف پول", "Wallet top-ups")), 1),
                      v("option", ty, f(B(l)("خرید", "Checkout")), 1)
                    ], 40, Zh), [
                      [it, s.value.purpose]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              Z.value && !r.value ? (u(), m("div", ly, [
                j(Ye, null, {
                  default: ue(() => [
                    v("select", {
                      class: "resource-list",
                      value: i.value,
                      disabled: d.value,
                      "aria-label": B(l)("نوع فهرست", "List type"),
                      onChange: z[5] || (z[5] = (we) => Re(we.target.value))
                    }, [
                      (u(!0), m(F, null, oe(H.value, (we) => (u(), m("option", {
                        key: we.key,
                        value: we.key
                      }, f(we.title), 9, ny))), 128))
                    ], 40, ay)
                  ]),
                  _: 1
                }),
                ie.value && !he.value.includes(ie.value) ? (u(), fe(lt, {
                  key: 0,
                  class: "add-action",
                  disabled: d.value,
                  onClick: z[6] || (z[6] = (we) => Le(ie.value))
                }, {
                  default: ue(() => [
                    j(Fe, { name: "plus" }),
                    W(f(ie.value.title), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"])) : P("", !0)
              ])) : P("", !0),
              v("div", iy, [
                ut.value ? P("", !0) : (u(), m(F, { key: 0 }, [
                  (u(!0), m(F, null, oe(Z.value && k.value !== J.value ? he.value.filter((we) => we === ie.value) : he.value, (we) => (u(), fe(lt, {
                    class: "add-action",
                    key: we.key,
                    disabled: d.value,
                    onClick: (je) => Le(we)
                  }, {
                    default: ue(() => [
                      j(Fe, {
                        name: "plus",
                        size: 16
                      }),
                      W(f(we.title), 1)
                    ]),
                    _: 2
                  }, 1032, ["disabled", "onClick"]))), 128)),
                  v("button", {
                    type: "button",
                    class: "link advanced",
                    "aria-expanded": N.value,
                    onClick: z[7] || (z[7] = (we) => N.value = !N.value)
                  }, f(B(l)("عملیات پیشرفته", "Advanced actions")), 9, sy)
                ], 64))
              ]),
              !ut.value && !N.value && Ve.value.length ? (u(), m("button", {
                key: 2,
                class: "server-filter",
                disabled: d.value,
                onClick: z[8] || (z[8] = (we) => {
                  ne.value = { ...s.value }, re.value = !0;
                })
              }, [
                j(Fe, { name: "funnel" }),
                W(f(B(l)("فیلتر", "Filter")) + " " + f(ge.value.length || ""), 1)
              ], 8, oy)) : P("", !0)
            ]),
            re.value ? (u(), fe(Lt, {
              key: 0,
              modelValue: re.value,
              "onUpdate:modelValue": z[11] || (z[11] = (we) => re.value = we),
              drawer: "",
              title: B(l)("فیلتر همهٔ صفحات", "Filter all pages")
            }, {
              default: ue(() => [
                v("form", {
                  class: "server-query",
                  onSubmit: z[10] || (z[10] = De((we) => ke(), ["prevent"]))
                }, [
                  (u(!0), m(F, null, oe(Ve.value, (we) => (u(), fe(ka, {
                    key: we.name,
                    schema: we.schema,
                    doc: n.value,
                    field: we.name,
                    modelValue: ne.value[we.name],
                    "onUpdate:modelValue": (je) => ne.value[we.name] = je,
                    path: k.value.path,
                    t: B(l)
                  }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]))), 128)),
                  v("div", uy, [
                    j(lt, { type: "submit" }, {
                      default: ue(() => [
                        W(f(B(l)("اعمال فیلتر", "Apply")), 1)
                      ]),
                      _: 1
                    }),
                    v("button", {
                      type: "button",
                      class: "link",
                      onClick: z[9] || (z[9] = (we) => ke(!0))
                    }, f(B(l)("پاک کردن", "Clear")), 1)
                  ])
                ], 32)
              ]),
              _: 1
            }, 8, ["modelValue", "title"])) : P("", !0),
            (u(), fe(eo(ee.value ? Lt : "div"), dl(ee.value ? { modelValue: !0, title: k.value.title } : {}, {
              "onUpdate:modelValue": z[17] || (z[17] = (we) => {
                we || at();
              })
            }), {
              default: ue(() => {
                var we;
                return [
                  ee.value && h.value ? (u(), fe(B(Vl), {
                    key: 0,
                    tone: "danger"
                  }, {
                    default: ue(() => [
                      W(f(h.value), 1)
                    ]),
                    _: 1
                  })) : P("", !0),
                  be(v("form", {
                    class: "action-form",
                    "data-method": k.value.method,
                    onSubmit: De(K, ["prevent"])
                  }, [
                    v("div", dy, [
                      v("strong", null, [
                        W(f(k.value.title) + " ", 1),
                        G.value ? (u(), m("bdi", cy, f(G.value.serialNumber || G.value.number || G.value.code || G.value.title || G.value.name), 1)) : P("", !0)
                      ]),
                      v("span", null, f(k.value.method === "get" ? B(l)("مشاهده", "Read") : k.value.method === "delete" ? B(l)("حذف", "Delete") : k.value.method === "post" ? B(l)("ثبت یا اجرا", "Submit") : B(l)("ویرایش", "Edit")), 1)
                    ]),
                    be(v("label", null, [
                      W(f(B(l)("عملیات", "Action")), 1),
                      j(Ye, null, {
                        default: ue(() => [
                          v("select", {
                            value: i.value,
                            disabled: d.value,
                            onChange: z[12] || (z[12] = (je) => Ue(a.value.find((gt) => gt.key === je.target.value)))
                          }, [
                            (u(!0), m(F, null, oe(a.value, (je) => (u(), m("option", {
                              key: je.key,
                              value: je.key
                            }, f(je.title), 9, vy))), 128))
                          ], 40, fy)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [$l, N.value || !ee.value && !L.value && k.value === J.value]
                    ]),
                    (u(), m("fieldset", {
                      key: i.value,
                      disabled: d.value,
                      class: "op-fields"
                    }, [
                      (u(!0), m(F, null, oe(k.value.params.filter((je) => !(G.value && je.in === "path") && (!Ae.value || !["pageNumber", "pageSize"].includes(je.name))), (je) => (u(), fe(ka, {
                        key: je.name,
                        schema: je.schema,
                        doc: n.value,
                        field: je.name,
                        modelValue: s.value[je.name],
                        "onUpdate:modelValue": (gt) => s.value[je.name] = gt,
                        required: je.required,
                        path: k.value.path,
                        t: B(l)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                      ve.value ? (u(), m("p", hy, f(B(l)("مشتری یا شمارهٔ همراه او را وارد کنید. جمع واریزها و تخفیف", "Enter a customer or mobile. Payments plus discount")) + " · " + f(Y.value.toLocaleString(B(l)("fa", "en"))), 1)) : P("", !0),
                      Ce.value ? (u(), m("p", yy, [
                        W(f(B(l)("مبلغ فاکتور", "Invoice total")) + " " + f(Number(G.value.netPrice).toLocaleString(B(l)("fa", "en"))) + " · " + f(B(l)("جمع واریزها و تخفیف", "Payments plus discount")) + " " + f(Y.value.toLocaleString(B(l)("fa", "en"))) + " ", 1),
                        I.value ? (u(), m("span", py, f(B(l)("مشخصات واریز را کامل کنید. جمع باید برابر مبلغ فاکتور باشد.", "Complete the deposits and match the invoice total.")), 1)) : P("", !0)
                      ])) : P("", !0),
                      M.value ? (u(), fe(yv, {
                        key: 2,
                        modelValue: o.value,
                        "onUpdate:modelValue": z[13] || (z[13] = (je) => o.value = je),
                        t: B(l)
                      }, null, 8, ["modelValue", "t"])) : P("", !0),
                      D.value ? (u(), fe(Uv, {
                        key: 3,
                        modelValue: o.value,
                        "onUpdate:modelValue": z[14] || (z[14] = (je) => o.value = je),
                        t: B(l)
                      }, null, 8, ["modelValue", "t"])) : P("", !0),
                      (u(!0), m(F, null, oe(D.value || M.value ? {} : Ce.value ? Object.fromEntries(Object.entries(k.value.schema.properties).filter(([je]) => ["drafts", "date", "description", "discount"].includes(je))) : k.value.schema.properties, (je, gt) => {
                        var hi;
                        return be((u(), fe(ka, {
                          key: "b" + gt,
                          schema: je,
                          doc: n.value,
                          field: gt,
                          customer: k.value.schema.properties.customerId ? o.value.customerId || "" : void 0,
                          modelValue: o.value[gt],
                          "onUpdate:modelValue": (qo) => o.value[gt] = qo,
                          required: (hi = k.value.schema.required) == null ? void 0 : hi.includes(gt),
                          path: k.value.path,
                          t: B(l)
                        }, null, 8, ["schema", "doc", "field", "customer", "modelValue", "onUpdate:modelValue", "required", "path", "t"])), [
                          [$l, !(ve.value && ["idempotencyKey", "invoiceId"].includes(gt)) && !(G.value && gt === "id" && ["licensing", "referral"].includes(e.module)) && !(Me.value && k.value.method === "put" && (e.module === "referral" && gt === "id" || e.module === "discount" && gt === "code")) && (k.value.path !== "/tickets/reply" || !["attachment", "attachments"].includes(gt))]
                        ]);
                      }), 128)),
                      k.value.schema.type === "array" ? (u(), fe(ka, {
                        key: 4,
                        schema: k.value.schema,
                        doc: n.value,
                        field: "items",
                        modelValue: o.value,
                        "onUpdate:modelValue": z[15] || (z[15] = (je) => o.value = je),
                        path: k.value.path,
                        t: B(l)
                      }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : P("", !0),
                      k.value.binary || k.value.path === "/tickets/reply" ? (u(), fe(ci, {
                        key: 5,
                        modelValue: p.value,
                        "onUpdate:modelValue": z[16] || (z[16] = (je) => p.value = je),
                        max: k.value.path === "/tickets/reply" ? 5 : 1,
                        limit: k.value.path === "/tickets/reply" ? 8388608 : void 0,
                        label: B(l)("پیوست خصوصی", "Private attachment"),
                        disabled: d.value
                      }, null, 8, ["modelValue", "max", "limit", "label", "disabled"])) : P("", !0)
                    ], 8, my)),
                    k.value.method !== "get" ? (u(), m("small", gy, f(B(l)(
                      "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                      "Amounts in IRR. Review before submitting."
                    )), 1)) : P("", !0),
                    j(lt, {
                      disabled: I.value || (M.value ? !o.value.userId : D.value && (!((we = o.value.items) != null && we.length) || o.value.items.some((je) => je.netPrice < 0 || !je.itemId) || !Number.isSafeInteger(Math.trunc(o.value.netPrice)))),
                      class: "execute",
                      type: "submit",
                      tone: k.value.method === "delete" ? "danger" : "primary",
                      busy: d.value
                    }, {
                      default: ue(() => [
                        W(f(d.value ? B(l)("در حال اجرا…", "Working…") : k.value.title), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled", "tone", "busy"])
                  ], 40, ry), [
                    [$l, N.value || e.module !== "identity" && (k.value.method !== "get" || !Oe.value) && (k.value !== J.value && !Z.value || !L.value && !d.value)]
                  ])
                ];
              }),
              _: 1
            }, 16)),
            e.module === "ticketing" && k.value === J.value && L.value && !N.value ? (u(), fe(Jm, {
              key: 1,
              initial: c.value,
              base: de.value,
              t: B(l),
              write: B(U)
            }, null, 8, ["initial", "base", "t", "write"])) : L.value && !r.value ? (u(), m(F, { key: 2 }, [
              Ae.value && L.value.length ? (u(), m("small", by, f(B(l)("جست‌وجو و مرتب‌سازی در صفحهٔ فعلی", "Search and sort this page.")), 1)) : P("", !0),
              te.value.length ? (u(), fe(Il, {
                key: i.value + $e.value,
                title: e.title,
                columns: te.value,
                rows: Q.value,
                "row-key": "_idx",
                onOpen: xe,
                views: ["table", "cards"],
                features: { actions: !0, filters: !Ae.value, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !Ae.value, size: !Ae.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: B(l)("fa", "en")
              }, {
                actions: ue(({ row: we }) => [
                  w.value ? (u(), fe(xt, {
                    key: 0,
                    icon: "pencil",
                    label: B(l)("ویرایش", "Edit"),
                    disabled: d.value,
                    onClick: (je) => Le(w.value, L.value[we._idx])
                  }, null, 8, ["label", "disabled", "onClick"])) : P("", !0),
                  j(xt, {
                    icon: "eye",
                    label: B(l)("جزئیات", "Details"),
                    disabled: d.value,
                    onClick: (je) => xe(we)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : L.value.length ? (u(), fe(qn, {
                key: 2,
                value: L.value,
                t: B(l)
              }, null, 8, ["value", "t"])) : (u(), fe(B(ri), {
                key: 3,
                title: B(l)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              Ae.value ? (u(), m("div", ky, [
                v("div", wy, [
                  k.value.params.some((we) => we.name === "pageSize") ? (u(), m("label", Cy, [
                    W(f(B(l)("ردیف", "Rows")) + " ", 1),
                    j(Ye, null, {
                      default: ue(() => [
                        be(v("select", {
                          "onUpdate:modelValue": z[18] || (z[18] = (we) => s.value.pageSize = we),
                          disabled: d.value,
                          onChange: z[19] || (z[19] = (we) => R(1 - $e.value))
                        }, [
                          (u(), m(F, null, oe([10, 20, 50, 100], (we) => v("option", {
                            key: we,
                            value: we
                          }, f(we.toLocaleString(B(l)("fa", "en"))), 9, Sy)), 64))
                        ], 40, $y), [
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
                  ])) : P("", !0),
                  v("span", xy, f(B(l)("صفحهٔ ", "Page ")) + f($e.value.toLocaleString(B(l)("fa", "en"))), 1),
                  $e.value > 1 || ze.value ? (u(), fe(B(fa), {
                    key: 1,
                    "model-value": $e.value,
                    locale: B(l)("fa", "en"),
                    total: Math.max($e.value + +!!ze.value, Math.ceil((((Se = c.value) == null ? void 0 : Se.totalCount) || 0) / (s.value.pageSize || 20))),
                    "onUpdate:modelValue": z[20] || (z[20] = (we) => !d.value && R(we - $e.value))
                  }, null, 8, ["model-value", "locale", "total"])) : P("", !0)
                ])
              ])) : P("", !0)
            ], 64)) : P("", !0),
            pe.value.length ? (u(), m("div", Vy, [
              (u(!0), m(F, null, oe(pe.value, (we) => (u(), m("button", {
                class: "link",
                onClick: (je) => se(we)
              }, f(we[4]), 9, Iy))), 256))
            ])) : P("", !0),
            (dt = c.value) != null && dt.token || (ct = c.value) != null && ct.activationKey ? (u(), m("p", Py, f(B(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : P("", !0),
            e.module === "customer" && ((Be = Oe.value) != null && Be.id) && ((qe = k.value.resource) != null && qe.endsWith("Customer")) && k.value.method === "get" ? (u(), fe(lh, {
              key: Oe.value.id,
              customer: Oe.value,
              write: B(U),
              t: B(l),
              onReload: Qe
            }, null, 8, ["customer", "write", "t"])) : P("", !0),
            Oe.value && k.value.method === "get" && (["order", "invoice"].includes(e.module) && Array.isArray(Oe.value.items) || e.module === "payment" && Oe.value.amount != null) ? (u(), fe(Yv, {
              key: 6,
              record: Oe.value,
              module: e.module,
              t: B(l)
            }, null, 8, ["record", "module", "t"])) : Oe.value && ["customer", "referral", "discount"].includes(e.module) ? (u(), fe(nm, {
              key: 7,
              record: Oe.value,
              types: ae.value,
              module: e.module,
              t: B(l)
            }, null, 8, ["record", "types", "module", "t"])) : (e.module !== "identity" || N.value) && (r.value != null || !L.value && c.value != null) ? (u(), fe(qn, {
              key: 8,
              value: r.value ?? c.value,
              t: B(l)
            }, null, 8, ["value", "t"])) : P("", !0),
            (rt = c.value) != null && rt.ticket ? (u(!0), m(F, { key: 9 }, oe(c.value.messages, (we) => (u(), m(F, null, [
              (u(!0), m(F, null, oe(B(Eo)(we), (je, gt) => (u(), m("a", {
                key: je,
                href: de.value + "/tickets/download?id=" + encodeURIComponent(c.value.ticket.id) + "&file=" + encodeURIComponent(je.slice(6)),
                download: ""
              }, f(B(l)("دریافت پیوست", "Download attachment")) + " · " + f(we.authorName) + " · " + f(gt + 1), 9, Ty))), 128))
            ], 64))), 256)) : P("", !0),
            e.module === "payment" && ((Nt = Oe.value) == null ? void 0 : Nt.status) === 3 && B(U) ? (u(), m("p", Ay, f(B(l)("برای استرداد، مرجع پرداخت و مبلغ را با پنل درگاه سپ تطبیق دهید و بازپرداخت را همان‌جا انجام دهید. استرداد خودکار در دسترس نیست.", "Verify the reference and amount in the SEP dashboard and issue the refund there. Automatic refunds are unavailable.")), 1)) : P("", !0),
            Oe.value ? (u(), m("div", Uy, [
              (u(!0), m(F, null, oe(ce.value, (we) => (u(), m("button", {
                "data-action": we.key,
                key: we.key,
                disabled: d.value,
                onClick: (je) => Le(we, Oe.value)
              }, f(we.title), 9, Ey))), 128))
            ])) : P("", !0)
          ], 64)) : P("", !0)
        ], 64)) : P("", !0)
      ], 40, Jh);
    };
  }
};
function It(e, t, l, n, a) {
  return (i) => () => ye(Oy, { module: e, anchor: t, title: i(l, n), home: a, t: i });
}
const Ry = It("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), My = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ry
}, Symbol.toStringTag, { value: "Module" })), Ny = ["id"], jy = { class: "place-actions" }, Dy = { key: 1 }, qy = { key: 1 }, fi = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], l = T([]), n = T([]), a = T(!1), i = T(""), s = T(""), o = T({}), c = T(!1), r = T(!1), d = le(() => l.value.map(ls)), h = le(() => t[e.depth]), y = le(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...h.value.code ? [{ key: h.value.code, label: h.value.caption, width: 140 }] : []]);
    async function g(A, U = "GET", k) {
      const q = await fetch("/v1/api/" + A, { method: U, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: k && JSON.stringify(k) });
      if (!q.ok) throw Error(q.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return U === "GET" ? q.json() : null;
    }
    let p;
    async function $() {
      p == null || p.abort();
      const A = p = new AbortController(), U = e.depth;
      a.value = !0, i.value = "";
      try {
        const [k, q] = await Promise.all([Ln(t[U].api, A.signal), U ? Ln(t[U - 1].api, A.signal) : []]);
        if (A.signal.aborted) return;
        n.value = k.map((M) => ({ ...M, parent: ls(M.province || M.country || {}).label })), l.value = q;
      } catch {
        A.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        A === p && (a.value = !1);
      }
    }
    function x(A = {}, U = !1) {
      var k, q;
      i.value = s.value = "", o.value = { ...A, parentId: ((k = A.province) == null ? void 0 : k.id) || ((q = A.country) == null ? void 0 : q.id) }, r.value = U, c.value = !0;
    }
    async function b() {
      var N, ee;
      if (a.value) return;
      const { id: A, name: U } = o.value;
      if (!(U != null && U.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: k, code: q } = h.value, M = l.value.find((J) => J.id === o.value.parentId);
      if (e.depth && !M && !r.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const D = { name: U.trim(), countryId: e.depth === 1 ? M == null ? void 0 : M.id : (N = M == null ? void 0 : M.country) == null ? void 0 : N.id, provinceId: e.depth === 2 ? M == null ? void 0 : M.id : void 0 };
      q && (D[q] = ((ee = o.value[q]) == null ? void 0 : ee.trim()) || null), a.value = !0;
      try {
        await g(k + (A ? "/" + A : ""), r.value ? "DELETE" : A ? "PUT" : "POST", r.value ? void 0 : D), c.value = !1, s.value = r.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (J) {
        i.value = J.message;
        return;
      } finally {
        a.value = !1;
      }
      await $();
    }
    return (A, U) => (u(), m("details", {
      id: e.anchor,
      class: "places",
      onToggle: U[8] || (U[8] = De((k) => k.target.open && $(), ["self"]))
    }, [
      v("summary", null, f(h.value.title), 1),
      c.value ? P("", !0) : (u(), fe(Fl, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: U[0] || (U[0] = (k) => i.value = "")
      }, null, 8, ["message"])),
      j(Fl, {
        tone: "success",
        message: s.value,
        duration: 5e3,
        onDismiss: U[1] || (U[1] = (k) => s.value = "")
      }, null, 8, ["message"]),
      (u(), fe(Il, {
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
        toolbar: ue(() => [
          j(lt, {
            class: "add-action",
            disabled: a.value,
            onClick: U[2] || (U[2] = (k) => x())
          }, {
            default: ue(() => [
              W(f(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: ue(({ row: k }) => [
          v("div", jy, [
            j(xt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: a.value,
              onClick: (q) => x(k)
            }, null, 8, ["label", "disabled", "onClick"]),
            j(xt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: a.value,
              onClick: (q) => x(k, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      j(Lt, {
        modelValue: c.value,
        "onUpdate:modelValue": [
          U[6] || (U[6] = (k) => c.value = k),
          U[7] || (U[7] = (k) => i.value = "")
        ],
        title: h.value.title
      }, {
        default: ue(() => [
          v("form", {
            onSubmit: De(b, ["prevent"])
          }, [
            i.value ? (u(), fe(B(Vl), {
              key: 0,
              tone: "danger"
            }, {
              default: ue(() => [
                W(f(i.value), 1)
              ]),
              _: 1
            })) : P("", !0),
            r.value ? (u(), m("p", Dy, f(o.value.name) + " · " + f(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (u(), m(F, { key: 2 }, [
              j(Ze, {
                modelValue: o.value.name,
                "onUpdate:modelValue": U[3] || (U[3] = (k) => o.value.name = k),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (u(), fe(Kt, {
                key: 0,
                modelValue: o.value.parentId,
                "onUpdate:modelValue": U[4] || (U[4] = (k) => o.value.parentId = k),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: d.value,
                disabled: !!o.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : P("", !0),
              e.depth && o.value.id ? (u(), m("small", qy, f(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : P("", !0),
              h.value.code ? (u(), fe(Ze, {
                key: 2,
                modelValue: o.value[h.value.code],
                "onUpdate:modelValue": U[5] || (U[5] = (k) => o.value[h.value.code] = k),
                name: h.value.code,
                label: h.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : P("", !0)
            ], 64)),
            j(lt, {
              type: "submit",
              tone: r.value ? "danger" : "primary",
              busy: a.value
            }, {
              default: ue(() => [
                W(f(r.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
              ]),
              _: 1
            }, 8, ["tone", "busy"])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 40, Ny));
  }
}, Ly = (e) => () => ye(fi, { t: e, depth: 2, anchor: "cities" }), Fy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ly
}, Symbol.toStringTag, { value: "Module" })), By = It("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), zy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: By
}, Symbol.toStringTag, { value: "Module" })), Wy = { class: "library" }, Hy = ["data-bytes"], Ky = { dir: "ltr" }, Jy = ["max", "value", "aria-label"], Gy = {
  key: 0,
  class: "resume-media"
}, Xy = ["max", "value", "aria-label"], Yy = ["disabled"], Qy = ["disabled"], Zy = ["disabled"], _y = {
  key: 2,
  class: "file-actions"
}, ep = ["disabled"], tp = ["disabled"], lp = ["disabled"], ap = ["disabled", "aria-pressed"], np = ["disabled"], ip = { key: 0 }, sp = { key: 1 }, op = { value: "" }, up = {
  key: 3,
  role: "alert"
}, rp = ["disabled"], dp = ["aria-label"], cp = ["aria-pressed", "disabled", "onClick"], fp = { value: "" }, vp = ["disabled"], mp = {
  key: 4,
  role: "alert"
}, hp = { role: "status" }, yp = { class: "media-cards" }, pp = ["aria-pressed", "onClick"], gp = { key: 0 }, bp = ["src", "alt"], kp = { key: 2 }, wp = { key: 5 }, Cp = {
  key: 6,
  class: "pair"
}, $p = ["disabled"], Sp = ["disabled"], xp = ["src", "alt"], Vp = ["href"], Ip = {
  key: 1,
  role: "alert"
}, Pp = ["disabled"], Tp = ["disabled"], Mo = /* @__PURE__ */ zl({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, n = T([]), a = T([]), i = T(0), s = T(0), o = T(0), c = T(0), r = T(""), d = T(""), h = T(!1), y = T(!1), g = T(""), p = T(""), $ = T(!1), x = T(), b = T(), A = T(""), U = T(!!e.picker), k = (pe) => "/media/library/" + pe;
    function q(pe) {
      return pe < 1024 ? pe.toLocaleString(e.t("fa", "en")) + " B" : Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        pe >= 1073741824 ? pe / 1073741824 : pe >= 1048576 ? pe / 1048576 : pe / 1024
      ) + (pe >= 1073741824 ? " GiB" : pe >= 1048576 ? " MiB" : " KiB");
    }
    async function M(pe, _ = "GET", se) {
      const V = await fetch("/api/v1/media" + pe, {
        method: _,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": se instanceof Blob ? "application/octet-stream" : "application/json"
        },
        body: se,
        cache: "no-store"
      });
      if (!V.ok) throw V.status;
      if (V.status !== 204) return V.json();
    }
    async function D(pe) {
      if (!y.value) {
        y.value = !0, g.value = "", p.value = "";
        try {
          await pe();
        } catch (_) {
          const se = {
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
          g.value = se[Number(_)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          y.value = !1;
        }
      }
    }
    const N = T([]), ee = T(!1), J = T(""), he = T(""), H = T(!1), Z = le(() => Array.from(new Set(a.value.flatMap((pe) => pe.split("/").map((_, se, V) => V.slice(0, se + 1).join("/")))))), G = le(() => Z.value.filter((pe) => pe.split("/").slice(0, -1).join("/") === d.value)), ve = le(() => d.value ? d.value.split("/").map((pe, _, se) => se.slice(0, _ + 1).join("/")) : []);
    function Ce(pe) {
      d.value = A.value = pe, r.value = "", h.value = !1, D(() => C());
    }
    function Y(pe) {
      if (e.picker) return l("pick", pe.id);
      if (!ee.value) return Qe(pe);
      N.value = N.value.includes(pe) ? N.value.filter((_) => _ !== pe) : [...N.value, pe];
    }
    function I(pe) {
      g.value = "", J.value = pe, he.value = pe === "rename" ? d.value : pe === "create" && d.value ? d.value + "/" : "", H.value = !0;
    }
    function S() {
      D(async () => {
        const pe = J.value === "move";
        await M("?organize=1", "POST", JSON.stringify({
          action: J.value,
          source: pe || J.value === "create" ? "" : d.value,
          destination: he.value.trim(),
          files: pe ? N.value.map(({ id: _, revision: se }) => ({ id: _, revision: se })) : []
        })), d.value = A.value = J.value === "remove" ? ve.value.at(-2) || "" : he.value.trim(), H.value = ee.value = !1, r.value = "", h.value = !1, await C(), p.value = e.t("تغییرات ذخیره شد.", "Changes saved.");
      });
    }
    async function C(pe = 0) {
      const _ = await M(
        "?" + new URLSearchParams({
          q: r.value,
          folder: d.value,
          unused: h.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(pe)
        })
      );
      N.value = [], n.value = _.files, a.value = _.folders, i.value = _.used, s.value = _.quota, o.value = _.total, c.value = pe;
    }
    const w = T(), ie = T(0);
    let Re = "";
    function Le() {
      location.hash === "#library" && !e.picker && D(() => C());
    }
    Vt(() => window.addEventListener("hashchange", Le)), Ft(() => window.removeEventListener("hashchange", Le)), Vt(() => D(async () => {
      await C();
      try {
        const pe = await di(e.picker);
        Re = pe.key, w.value = pe.pending;
      } catch {
        Re = "";
      }
    }));
    function Me() {
      D(async () => {
        await za(Re, w.value, M, () => {
        }, !0), w.value = void 0, b.value = void 0;
      });
    }
    function Pe() {
      var _;
      const pe = ((_ = w.value) == null ? void 0 : _.file) || b.value;
      pe && D(async () => {
        var E;
        const se = ((E = w.value) == null ? void 0 : E.params) || { name: pe.name, imageOnly: String(!!e.picker), public: String(U.value), folder: A.value };
        if (!w.value && Re && pe.size > 0 && pe.size <= 67108864 && crypto.randomUUID)
          try {
            w.value = await uv(Re, pe, se);
          } catch {
            Re = "";
          }
        const V = w.value ? await za(Re, w.value, M, (L) => ie.value = L) : await Ba(() => M("?" + new URLSearchParams(se), "POST", pe));
        w.value = void 0, A.value = se.folder, r.value = "", d.value = A.value, h.value = !1, b.value = void 0, await C(), p.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + V.name, e.picker && V.thumbnail && l("pick", V.id);
      });
    }
    function Qe(pe) {
      g.value = "", x.value = { ...pe }, $.value = !0;
    }
    async function at(pe = !1) {
      const _ = x.value;
      pe && !await Xt(e.t("فایل حذف شود؟ ", "Delete file? ") + _.name) || D(async () => {
        await M(
          "/" + _.id,
          pe ? "DELETE" : "PUT",
          JSON.stringify({
            name: _.name,
            folder: _.folder,
            public: _.public,
            alt: _.alt,
            revision: _.revision
          })
        ), $.value = !1, await C(), p.value = e.t("انجام شد.", "Done.");
      });
    }
    return (pe, _) => (u(), m("div", Wy, [
      v("div", {
        class: "media-space",
        "data-bytes": i.value
      }, [
        v("strong", null, f(e.t("فضای مصرف‌شده", "Storage used")), 1),
        v("span", null, f((s.value ? i.value / s.value : 0).toLocaleString(e.t("fa", "en"), { style: "percent", maximumFractionDigits: 3 })), 1),
        v("bdi", Ky, f(q(i.value)) + " / " + f(q(s.value)), 1),
        v("small", null, f(i.value.toLocaleString(e.t("fa", "en"))) + " " + f(e.t("بایت با احتساب پیش‌نمایش‌ها و پیوست‌ها", "bytes including previews and attachments")), 1),
        v("progress", {
          class: nt({ occupied: i.value > 0 }),
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 10, Jy)
      ], 8, Hy),
      w.value ? (u(), m("div", Gy, [
        v("bdi", null, f(w.value.file.name), 1),
        v("span", null, f(w.value.params.folder || e.t("ریشه", "Root")) + " · " + f(w.value.params.public === "true" ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")), 1),
        v("progress", {
          max: w.value.file.size,
          value: ie.value,
          "aria-label": e.t("بارگذاری", "Upload")
        }, null, 8, Xy),
        v("button", {
          disabled: y.value,
          onClick: Pe
        }, f(e.t("ادامهٔ بارگذاری", "Resume upload")), 9, Yy),
        v("button", {
          disabled: y.value,
          onClick: Me
        }, f(e.t("لغو", "Cancel")), 9, Qy)
      ])) : (u(), m("form", {
        key: 1,
        class: "media-tools",
        onSubmit: De(Pe, ["prevent"])
      }, [
        j(ci, {
          modelValue: b.value,
          "onUpdate:modelValue": _[0] || (_[0] = (se) => b.value = se),
          disabled: y.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        j(Ze, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: A.value,
          "onUpdate:modelValue": _[1] || (_[1] = (se) => A.value = se),
          dir: "ltr",
          class: "folder-path",
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? P("", !0) : (u(), fe(fl, {
          key: 0,
          kind: "switch",
          modelValue: U.value,
          "onUpdate:modelValue": _[2] || (_[2] = (se) => U.value = se)
        }, {
          default: ue(() => [
            W(f(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        v("button", {
          class: "add-action",
          disabled: y.value || !b.value
        }, f(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, Zy)
      ], 32)),
      v("small", null, f(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      e.picker ? P("", !0) : (u(), m("div", _y, [
        v("button", {
          class: "add-action",
          disabled: y.value,
          onClick: _[3] || (_[3] = (se) => I("create"))
        }, f(e.t("پوشهٔ جدید", "New folder")), 9, ep),
        d.value ? (u(), m("button", {
          key: 0,
          disabled: y.value,
          onClick: _[4] || (_[4] = (se) => I("rename"))
        }, f(e.t("تغییر مسیر پوشه", "Rename folder")), 9, tp)) : P("", !0),
        d.value && !G.value.length && !o.value ? (u(), m("button", {
          key: 1,
          disabled: y.value,
          onClick: _[5] || (_[5] = (se) => I("remove"))
        }, f(e.t("حذف پوشهٔ خالی", "Remove empty folder")), 9, lp)) : P("", !0),
        v("button", {
          disabled: y.value,
          "aria-pressed": ee.value,
          onClick: _[6] || (_[6] = (se) => {
            ee.value = !ee.value, N.value = [];
          })
        }, f(ee.value ? e.t("لغو انتخاب", "Cancel") : e.t("انتخاب چند فایل", "Select files")), 9, ap),
        N.value.length ? (u(), m("button", {
          key: 2,
          disabled: y.value,
          onClick: _[7] || (_[7] = (se) => I("move"))
        }, f(e.t("انتقال", "Move")) + " · " + f(N.value.length.toLocaleString(e.t("fa", "en"))), 9, np)) : P("", !0)
      ])),
      j(Lt, {
        modelValue: H.value,
        "onUpdate:modelValue": _[10] || (_[10] = (se) => H.value = se),
        title: e.t("مدیریت پوشه‌ها", "Manage folders")
      }, {
        default: ue(() => [
          v("form", {
            class: "staff-card-form",
            onSubmit: De(S, ["prevent"])
          }, [
            J.value === "remove" ? (u(), m("p", ip, [
              W(f(e.t("پوشهٔ خالی حذف شود؟", "Delete empty folder?")) + " ", 1),
              v("bdi", null, f(d.value), 1)
            ])) : J.value === "move" ? (u(), m("label", sp, [
              W(f(e.t("مقصد", "Destination")), 1),
              j(Ye, null, {
                default: ue(() => [
                  be(v("select", {
                    "onUpdate:modelValue": _[8] || (_[8] = (se) => he.value = se),
                    dir: "ltr",
                    class: "folder-path"
                  }, [
                    v("option", op, f(e.t("ریشه", "Root")), 1),
                    (u(!0), m(F, null, oe(Z.value, (se) => (u(), m("option", { key: se }, f(se), 1))), 128))
                  ], 512), [
                    [it, he.value]
                  ])
                ]),
                _: 1
              })
            ])) : (u(), fe(Ze, {
              key: 2,
              modelValue: he.value,
              "onUpdate:modelValue": _[9] || (_[9] = (se) => he.value = se),
              dir: "ltr",
              class: "folder-path",
              label: e.t("مسیر جدید پوشه", "New folder path"),
              required: "",
              maxlength: "180"
            }, null, 8, ["modelValue", "label"])),
            g.value ? (u(), m("p", up, f(g.value), 1)) : P("", !0),
            v("button", { disabled: y.value }, f(J.value === "remove" ? e.t("حذف", "Delete") : e.t("ذخیره", "Save")), 9, rp)
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"]),
      a.value.length ? (u(), m("nav", {
        key: 3,
        class: "folder-strip",
        "aria-label": e.t("پوشه‌ها", "Folders")
      }, [
        (u(!0), m(F, null, oe(["", ...ve.value, ...G.value], (se) => (u(), m("button", {
          type: "button",
          "aria-pressed": d.value === se,
          disabled: y.value,
          onClick: (V) => Ce(se)
        }, [
          j(Fe, {
            name: "folder-open",
            size: 17
          }),
          W(f(se.split("/").pop() || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, cp))), 256))
      ], 8, dp)) : P("", !0),
      v("form", {
        class: "media-tools media-search",
        onSubmit: _[15] || (_[15] = De((se) => D(() => C()), ["prevent"]))
      }, [
        j(Ze, {
          modelValue: r.value,
          "onUpdate:modelValue": _[11] || (_[11] = (se) => r.value = se),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        v("label", null, [
          W(f(e.t("پوشه", "Folder")), 1),
          j(Ye, null, {
            default: ue(() => [
              be(v("select", {
                "onUpdate:modelValue": _[12] || (_[12] = (se) => d.value = se),
                onChange: _[13] || (_[13] = (se) => Ce(d.value))
              }, [
                v("option", fp, f(e.t("همه", "All")), 1),
                (u(!0), m(F, null, oe(Z.value, (se) => (u(), m("option", { key: se }, f(se), 1))), 128))
              ], 544), [
                [it, d.value]
              ])
            ]),
            _: 1
          })
        ]),
        j(fl, {
          modelValue: h.value,
          "onUpdate:modelValue": _[14] || (_[14] = (se) => h.value = se)
        }, {
          default: ue(() => [
            W(f(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        v("button", { disabled: y.value }, f(e.t("جست‌وجو در رسانه", "Find media")), 9, vp)
      ], 32),
      g.value && !$.value && !H.value ? (u(), m("p", mp, f(g.value), 1)) : P("", !0),
      v("p", hp, f(y.value ? e.t("در حال پردازش…", "Working…") : p.value), 1),
      v("div", yp, [
        (u(!0), m(F, null, oe(n.value, (se) => (u(), m("button", {
          key: se.id,
          type: "button",
          class: "asset",
          "aria-pressed": ee.value ? N.value.includes(se) : void 0,
          onClick: (V) => Y(se)
        }, [
          ee.value ? (u(), m("span", gp, f(N.value.includes(se) ? e.t("✓ انتخاب شد", "✓ Selected") : e.t("انتخاب", "Select")), 1)) : P("", !0),
          se.thumbnail ? (u(), m("img", {
            key: 1,
            src: k(se.id) + "?thumb=1",
            alt: se.alt,
            loading: "lazy"
          }, null, 8, bp)) : (u(), m("bdi", kp, f(se.mime), 1)),
          _[25] || (_[25] = W()),
          v("bdi", null, f(se.name), 1),
          v("small", null, f(se.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + f(q(se.size + se.thumbnail)) + " · " + f(se.references) + " " + f(e.t("ارجاع", "links")), 1)
        ], 8, pp))), 128))
      ]),
      !o.value && !y.value ? (u(), m("p", wp, f(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : P("", !0),
      o.value > 30 ? (u(), m("div", Cp, [
        v("button", {
          type: "button",
          disabled: !c.value,
          onClick: _[16] || (_[16] = (se) => D(() => C(c.value - 30)))
        }, f(e.t("قبلی", "Previous")), 9, $p),
        v("button", {
          type: "button",
          disabled: c.value + 30 >= o.value,
          onClick: _[17] || (_[17] = (se) => D(() => C(c.value + 30)))
        }, f(e.t("بعدی", "Next")), 9, Sp)
      ])) : P("", !0),
      j(Lt, {
        modelValue: $.value,
        "onUpdate:modelValue": _[24] || (_[24] = (se) => $.value = se),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: ue(() => [
          x.value ? (u(), m("form", {
            key: 0,
            onSubmit: _[23] || (_[23] = De((se) => at(), ["prevent"]))
          }, [
            v("bdi", null, f(x.value.id), 1),
            x.value.thumbnail ? (u(), m("img", {
              key: 0,
              src: k(x.value.id) + "?thumb=1",
              alt: x.value.alt
            }, null, 8, xp)) : P("", !0),
            j(Ze, {
              required: "",
              modelValue: x.value.name,
              "onUpdate:modelValue": _[18] || (_[18] = (se) => x.value.name = se),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            j(Ze, {
              modelValue: x.value.folder,
              "onUpdate:modelValue": _[19] || (_[19] = (se) => x.value.folder = se),
              dir: "ltr",
              class: "folder-path",
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            j(Ze, {
              modelValue: x.value.alt,
              "onUpdate:modelValue": _[20] || (_[20] = (se) => x.value.alt = se),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            j(fl, {
              modelValue: x.value.public,
              "onUpdate:modelValue": _[21] || (_[21] = (se) => x.value.public = se),
              disabled: !!x.value.references
            }, {
              default: ue(() => [
                W(f(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            v("a", {
              href: k(x.value.id) + "?download=1"
            }, f(e.t("دریافت فایل", "Download")), 9, Vp),
            g.value ? (u(), m("p", Ip, f(g.value), 1)) : P("", !0),
            v("button", { disabled: y.value }, f(e.t("ذخیرهٔ فایل", "Save file")), 9, Pp),
            v("button", {
              class: "link",
              type: "button",
              disabled: y.value || !!x.value.references,
              onClick: _[22] || (_[22] = (se) => at(!0))
            }, f(e.t("حذف فایل", "Delete file")), 9, Tp)
          ], 32)) : P("", !0)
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
    const l = T(!1), n = t, a = document.body.dataset.media !== "false";
    return (i, s) => a ? (u(), m(F, { key: 0 }, [
      v("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => l.value = !0)
      }, f(e.label), 1),
      (u(), fe(Hs, { to: "body" }, [
        j(Lt, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: ue(() => [
            l.value ? (u(), fe(Mo, {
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
}), Ap = ["id"], Up = ["aria-pressed", "onClick"], Ep = { class: "pub-grid" }, Op = ["placeholder", "aria-label"], Rp = { class: "pub-line" }, Mp = { key: 0 }, Np = ["onClick", "aria-pressed"], jp = ["title"], Dp = {
  key: 0,
  "aria-hidden": "true"
}, qp = ["value"], Lp = { key: 0 }, Fp = { key: 0 }, Bp = { class: "pub-line" }, zp = ["aria-label"], Wp = {
  key: 0,
  class: "pub-check"
}, Hp = ["onUpdate:modelValue"], Kp = ["value"], Jp = { class: "pub-line" }, Gp = ["src"], Xp = ["onClick"], Yp = { key: 6 }, Qp = { class: "pub-line" }, Zp = ["onUpdate:modelValue", "aria-label"], _p = { class: "pub-check" }, eg = ["disabled"], tg = ["href"], lg = ["disabled"], ag = {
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
    }, i = T([]), s = T([]), o = T([]), c = T([]), r = T({}), d = T("page"), h = T("header"), y = T(!1), g = T(""), p = T(""), $ = T(""), x = T(""), b = T({}), A = T({}), U = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function k(I) {
      const S = I ? { ...i.value.find((C) => C.id === I.id) || I } : t ? {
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
        ...S
      }, x.value = (S.tags || []).join("، ");
      for (const C of Object.keys(U)) {
        const w = S[C] ? new Date(S[C]) : null, ie = w ? new Date(w.getTime() - w.getTimezoneOffset() * 6e4).toISOString() : "";
        b.value[C] = ie.slice(0, 10), A.value[C] = ie.slice(11, 16) || "00:00";
      }
    }
    k();
    async function q(I, S = "GET", C) {
      const w = await fetch(I, {
        method: S,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: C ? JSON.stringify(C) : void 0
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
    async function M(I) {
      if (!y.value) {
        y.value = !0, g.value = "";
        try {
          await I();
        } catch (S) {
          g.value = S.message;
        } finally {
          y.value = !1;
        }
      }
    }
    async function D() {
      const [I, S, C] = await Promise.all([
        q(l),
        q("/api/v1/catalog/taxonomy"),
        t ? q("/api/v1/content") : null
      ]);
      i.value = I, o.value = S.terms, s.value = C || I, await N();
    }
    async function N() {
      const I = await q(
        "/api/v1/catalog/groups?q=" + encodeURIComponent($.value)
      ), S = c.value.filter(
        (C) => {
          var w;
          return r.value.target === C.id || ((w = r.value.products) == null ? void 0 : w.includes(C.id));
        }
      );
      c.value = [
        ...new Map([...S, ...I].map((C) => [C.id, C])).values()
      ];
    }
    function ee(I) {
      t ? h.value = I : d.value = I, p.value = "", g.value = "", k();
    }
    const J = le(
      () => i.value.filter(
        (I) => t ? I.location === h.value : I.kind === d.value
      )
    );
    function he(I, S) {
      const C = [I.title || I.name];
      let w = I.parent;
      for (; w && C.length < 10; ) {
        const ie = S.find((Re) => Re.id === w);
        if (!ie) break;
        C.unshift(ie.title || ie.name), w = ie.parent;
      }
      return C.join(" / ");
    }
    const H = le(() => {
      const I = t ? J.value : i.value.filter((Le) => Le.kind === "category"), S = /* @__PURE__ */ new Map(), C = new Set(I.map((Le) => Le.id));
      for (const Le of I) {
        const Me = C.has(Le.parent) ? Le.parent : "";
        S.has(Me) || S.set(Me, []), S.get(Me).push(Le);
      }
      const w = [], ie = /* @__PURE__ */ new Set();
      function Re(Le, Me, Pe) {
        for (const Qe of (S.get(Le) || []).sort((at, pe) => at.position - pe.position || at.title.localeCompare(pe.title, "fa"))) {
          if (ie.has(Qe.id)) continue;
          ie.add(Qe.id);
          const at = Pe || Qe.id === r.value.id;
          w.push({ ...Qe, depth: Me, omit: at, label: he(Qe, I), branch: S.has(Qe.id) }), Re(Qe.id, Me + 1, at);
        }
      }
      return Re("", 0, !1), w;
    }), Z = le(() => H.value.filter((I) => !I.omit)), G = le(() => (t || d.value === "category" ? H.value : J.value.map((S) => ({ ...S, label: he(S, i.value), depth: 0 }))).filter((S) => jt(S.label).includes(jt(p.value))));
    function ve(I) {
      const S = I === "product" ? c.value : I === "brand" || I === "category" ? o.value.filter((w) => w.kind === I) : s.value.filter(
        (w) => w.kind === (I === "topic" ? "category" : I)
      ), C = S.map((w) => ({ value: w.id, label: he(w, S) }));
      if (I === "product")
        for (const w of t ? [r.value.target] : r.value.products || [])
          w && !C.some((ie) => ie.value === w) && C.push({
            value: w,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + w.slice(0, 8)
          });
      return C;
    }
    async function Ce(I = !1) {
      if (!I && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        g.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const S = { ...r.value };
      delete S.label, !(I && !await Xt(e.t("این مورد حذف شود؟", "Delete this entry?"))) && M(async () => {
        if (!t) {
          S.tags = x.value.split(/[,،]/).map((C) => C.trim()).filter(Boolean);
          for (const C of Object.keys(U))
            S[C] = b.value[C] ? (/* @__PURE__ */ new Date(
              b.value[C] + "T" + (A.value[C] || "00:00")
            )).toISOString() : null;
        }
        await q(
          l + (S.id ? "/" + S.id : ""),
          I ? "DELETE" : S.id ? "PUT" : "POST",
          I ? { revision: S.revision } : S
        ), k(), await D(), g.value = I ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function Y(I) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[I.kind] + "/" + encodeURIComponent(I.slug);
    }
    return (I, S) => (u(), m("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: S[25] || (S[25] = De((C) => C.target.open && M(D), ["self"]))
    }, [
      v("summary", null, f(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      v("nav", null, [
        (u(!0), m(F, null, oe(t ? a : n, (C, w) => (u(), m("button", {
          "aria-pressed": w === (t ? h.value : d.value),
          onClick: (ie) => ee(String(w))
        }, f(C), 9, Up))), 256))
      ]),
      v("div", Ep, [
        v("div", null, [
          be(v("input", {
            type: "search",
            "onUpdate:modelValue": S[0] || (S[0] = (C) => p.value = C),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, Op), [
            [We, p.value]
          ]),
          v("div", Rp, [
            v("button", {
              class: "link",
              onClick: S[1] || (S[1] = (C) => k())
            }, f(e.t("＋ مورد جدید", "New entry")), 1),
            v("button", {
              class: "link",
              onClick: S[2] || (S[2] = (C) => M(D))
            }, f(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !G.value.length && !y.value ? (u(), m("p", Mp, f(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : P("", !0),
          v("ul", null, [
            (u(!0), m(F, null, oe(G.value, (C) => (u(), m("li", {
              key: C.id,
              class: nt({ child: C.depth }),
              style: rl({ paddingInlineStart: Math.min(C.depth, 5) * 14 + "px" })
            }, [
              v("button", {
                type: "button",
                class: "link",
                onClick: (w) => k(C),
                "aria-pressed": r.value.id === C.id
              }, [
                v("bdi", {
                  title: C.label
                }, [
                  C.depth ? (u(), m("span", Dp, "↳ ")) : P("", !0),
                  W(f(C.depth && !p.value ? C.title : C.label), 1)
                ], 8, jp),
                v("small", null, f(C.published ? C.start && Date.parse(C.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : C.end && Date.parse(C.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, Np)
            ], 6))), 128))
          ])
        ]),
        (u(), m("form", {
          onSubmit: S[24] || (S[24] = De((C) => Ce(), ["prevent"])),
          key: r.value.id || d.value + h.value
        }, [
          v("label", null, [
            W(f(e.t("عنوان", "Title")), 1),
            be(v("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": S[3] || (S[3] = (C) => r.value.title = C),
              dir: "auto"
            }, null, 512), [
              [We, r.value.title]
            ])
          ]),
          t ? (u(), m(F, { key: 0 }, [
            v("label", null, [
              W(f(e.t("نوع مقصد", "Destination type")), 1),
              j(Ye, null, {
                default: ue(() => [
                  be(v("select", {
                    name: "destination",
                    "onUpdate:modelValue": S[4] || (S[4] = (C) => r.value.kind = C),
                    onChange: S[5] || (S[5] = (C) => {
                      r.value.target = "", r.value.auto = !1;
                    })
                  }, [
                    (u(), m(F, null, oe(n, (C, w) => v("option", { value: w }, f(C), 9, qp)), 64))
                  ], 544), [
                    [it, r.value.kind]
                  ])
                ]),
                _: 1
              })
            ]),
            r.value.kind === "link" ? (u(), m("label", Lp, [
              W(f(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              be(v("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": S[6] || (S[6] = (C) => r.value.target = C),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [We, r.value.target]
              ])
            ])) : P("", !0)
          ], 64)) : (u(), m(F, { key: 1 }, [
            v("label", null, [
              W(f(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              be(v("input", {
                name: "slug",
                "onUpdate:modelValue": S[7] || (S[7] = (C) => r.value.slug = C),
                dir: "auto"
              }, null, 512), [
                [We, r.value.slug]
              ])
            ]),
            d.value === "banner" ? (u(), m("label", Fp, [
              W(f(e.t("پیوند بنر", "Banner URL")), 1),
              be(v("input", {
                dir: "ltr",
                "onUpdate:modelValue": S[8] || (S[8] = (C) => r.value.link = C)
              }, null, 512), [
                [We, r.value.link]
              ])
            ])) : (u(), m(F, { key: 1 }, [
              v("label", null, [
                W(f(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                be(v("textarea", {
                  "onUpdate:modelValue": S[9] || (S[9] = (C) => r.value.summary = C),
                  rows: "2"
                }, null, 512), [
                  [We, r.value.summary]
                ])
              ]),
              v("label", null, [
                W(f(e.t("متن", "Body")), 1),
                be(v("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": S[10] || (S[10] = (C) => r.value.body = C),
                  rows: "6"
                }, null, 512), [
                  [We, r.value.body]
                ])
              ])
            ], 64)),
            d.value === "article" ? (u(), m(F, { key: 2 }, [
              v("label", null, [
                W(f(e.t("نویسنده", "Author")), 1),
                be(v("input", {
                  "onUpdate:modelValue": S[11] || (S[11] = (C) => r.value.author = C)
                }, null, 512), [
                  [We, r.value.author]
                ])
              ]),
              v("label", null, [
                W(f(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                be(v("input", {
                  "onUpdate:modelValue": S[12] || (S[12] = (C) => x.value = C)
                }, null, 512), [
                  [We, x.value]
                ])
              ])
            ], 64)) : P("", !0)
          ], 64)),
          t || d.value === "category" || d.value === "article" ? (u(), fe(Kt, {
            key: 2,
            searchable: "",
            modelValue: r.value.parent,
            "onUpdate:modelValue": S[13] || (S[13] = (C) => r.value.parent = C),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...Z.value.map((C) => ({ label: C.label, value: C.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : P("", !0),
          (t ? r.value.kind === "product" : ["collection", "article", "page"].includes(d.value)) ? (u(), m(F, { key: 3 }, [
            v("div", Bp, [
              be(v("input", {
                "onUpdate:modelValue": S[14] || (S[14] = (C) => $.value = C),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: S[15] || (S[15] = Gt(De((C) => M(N), ["prevent"]), ["enter"]))
              }, null, 40, zp), [
                [We, $.value]
              ]),
              v("button", {
                type: "button",
                class: "link",
                onClick: S[16] || (S[16] = (C) => M(N))
              }, f(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? P("", !0) : (u(), fe(Kt, {
              key: 0,
              modelValue: r.value.products,
              "onUpdate:modelValue": S[17] || (S[17] = (C) => r.value.products = C),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: ve("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : P("", !0),
          t && !["group", "link"].includes(r.value.kind) ? (u(), m(F, { key: 4 }, [
            j(Kt, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: r.value.target,
              "onUpdate:modelValue": S[18] || (S[18] = (C) => r.value.target = C),
              options: ve(r.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(r.value.kind) ? (u(), m("label", Wp, [
              be(v("input", {
                type: "checkbox",
                "onUpdate:modelValue": S[19] || (S[19] = (C) => r.value.auto = C)
              }, null, 512), [
                [qa, r.value.auto]
              ]),
              W(f(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : P("", !0)
          ], 64)) : P("", !0),
          !t && d.value === "collection" ? (u(), m(F, { key: 5 }, [
            (u(), m(F, null, oe(["category", "brand"], (C) => v("label", null, [
              W(f(C === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              j(Ye, null, {
                default: ue(() => [
                  be(v("select", {
                    "onUpdate:modelValue": (w) => r.value[C] = w
                  }, [
                    S[26] || (S[26] = v("option", { value: "" }, "—", -1)),
                    (u(!0), m(F, null, oe(ve(C), (w) => (u(), m("option", {
                      value: w.value
                    }, f(w.label), 9, Kp))), 256))
                  ], 8, Hp), [
                    [it, r.value[C]]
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
              be(v("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": S[20] || (S[20] = (C) => r.value.maxPrice = C)
              }, null, 512), [
                [
                  We,
                  r.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : P("", !0),
          (u(!0), m(F, null, oe(t ? ["image", "icon"] : d.value === "banner" ? ["image", "mobile"] : ["image"], (C) => (u(), m("div", Jp, [
            r.value[C] ? (u(), m("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + r.value[C] + "?thumb=1",
              alt: ""
            }, null, 8, Gp)) : P("", !0),
            j(Wa, {
              t: e.t,
              label: C === "icon" ? e.t("انتخاب آیکون", "Pick icon") : C === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (w) => r.value[C] = w
            }, null, 8, ["t", "label", "onPick"]),
            r.value[C] ? (u(), m("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (w) => r.value[C] = ""
            }, f(e.t("برداشتن", "Remove")), 9, Xp)) : P("", !0)
          ]))), 256)),
          v("label", null, [
            W(f(e.t("ترتیب", "Position")), 1),
            be(v("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": S[21] || (S[21] = (C) => r.value.position = C),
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
          t ? P("", !0) : (u(), m("details", Yp, [
            v("summary", null, f(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (u(), m(F, null, oe(U, (C, w) => v("div", Qp, [
              j(Fa, {
                modelValue: b.value[w],
                "onUpdate:modelValue": (ie) => b.value[w] = ie,
                label: C,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              be(v("input", {
                type: "time",
                "onUpdate:modelValue": (ie) => A.value[w] = ie,
                "aria-label": C
              }, null, 8, Zp), [
                [We, A.value[w]]
              ])
            ])), 64))
          ])),
          v("label", _p, [
            be(v("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": S[22] || (S[22] = (C) => r.value.published = C)
            }, null, 512), [
              [qa, r.value.published]
            ]),
            W(f(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          v("button", { disabled: y.value }, f(e.t("ذخیره تغییرها", "Save entry")), 9, eg),
          !t && r.value.id && r.value.published && d.value !== "banner" ? (u(), m("a", {
            key: 7,
            href: Y(r.value),
            target: "_blank",
            rel: "noopener"
          }, f(e.t("مشاهده در فروشگاه", "Open storefront")), 9, tg)) : P("", !0),
          r.value.id ? (u(), m("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: y.value,
            onClick: S[23] || (S[23] = (C) => Ce(!0))
          }, f(e.t("حذف مورد", "Delete entry")), 9, lg)) : P("", !0),
          v("p", ag, f(y.value ? e.t("در حال دریافت…", "Loading…") : g.value), 1)
        ], 32))
      ])
    ], 40, Ap));
  }
}), ng = (e) => () => ye(No, { t: e, module: "content" }), ig = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ng
}, Symbol.toStringTag, { value: "Module" })), sg = It("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), og = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: sg
}, Symbol.toStringTag, { value: "Module" })), ug = It("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), rg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ug
}, Symbol.toStringTag, { value: "Module" })), dg = It("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), cg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dg
}, Symbol.toStringTag, { value: "Module" })), fg = It("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), vg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: fg
}, Symbol.toStringTag, { value: "Module" })), mg = (e) => {
  const t = T(!1);
  return () => ye("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ye("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? ye(Mo, { t: e }) : null
  ]);
}, hg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mg
}, Symbol.toStringTag, { value: "Module" })), yg = It("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), pg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yg
}, Symbol.toStringTag, { value: "Module" })), gg = (e) => () => ye(fi, { t: e, depth: 0, anchor: "locations" }), bg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: gg
}, Symbol.toStringTag, { value: "Module" })), kg = It("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), wg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: kg
}, Symbol.toStringTag, { value: "Module" })), Cg = (e) => () => ye(No, { t: e, module: "navigation" }), $g = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Cg
}, Symbol.toStringTag, { value: "Module" })), Sg = It("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), xg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Sg
}, Symbol.toStringTag, { value: "Module" })), Vg = It("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), Ig = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Vg
}, Symbol.toStringTag, { value: "Module" })), Pg = It("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), Tg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Pg
}, Symbol.toStringTag, { value: "Module" })), Ag = { class: "place-actions" }, Ug = {
  __name: "ProductGrid",
  props: ["rows", "t"],
  emits: ["edit", "remove"],
  setup(e) {
    var g, p;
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
    ], o = new Set((p = (g = document.querySelector("#app")) == null ? void 0 : g.dataset.pages) == null ? void 0 : p.split(/\s+/)), c = T({}), r = T({});
    o.has("popular") && s.splice(4, 0, { key: "likes", label: t.t("علاقه‌مندی", "Saved"), width: 105 });
    function d($, x) {
      location.hash = x + "?item=" + encodeURIComponent($.id);
    }
    async function h($) {
      var A, U;
      const x = $.filter((k) => !(k.id in c.value)).map((k) => k.id);
      if (o.has("popular") && x.length) {
        for (const k of x) c.value[k] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams(x.map((k) => ["item", k]))).then((k) => k.ok ? k.json() : null).then((k) => {
          if (k != null && k.counts) for (const q of x) c.value[q] = k.counts[q] ?? 0;
        }).catch(() => {
        });
      }
      const b = new URLSearchParams();
      for (const k of $) !k.photo && !(k.id in r.value) && (r.value[k.id] = null, b.append("preview", k.id));
      if (b.size)
        try {
          const k = await fetch("/api/v1/catalog/variants?" + b);
          if (!k.ok) throw Error();
          for (const q of (await k.json()).rows) r.value[q.item.id] = ((U = (A = q.images) == null ? void 0 : A[0]) == null ? void 0 : U.url) || null;
        } catch {
        }
    }
    const y = le(() => t.rows.map(($) => {
      var x, b;
      return {
        likes: c.value[$.item.id] ?? "—",
        id: $.item.id,
        title: $.item.title,
        code: $.item.code,
        price: $.price / (i ? 10 : 1),
        stock: $.item.totalInventory,
        barcode: $.item.barcode,
        photo: ((b = (x = $.images) == null ? void 0 : x[0]) == null ? void 0 : b.url) || r.value[$.item.id],
        state: $.item.isActive ? $.item.isSellable ? $.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: $
      };
    }));
    return ($, x) => (u(), fe(Il, {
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
      toolbar: ue(() => [
        j(lt, {
          class: "add-action",
          onClick: x[0] || (x[0] = (b) => l())
        }, {
          default: ue(() => [
            W(f(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": ue(({ row: b }) => [
        v("span", {
          class: nt(["state-chip", b.source.item.isActive && b.source.item.isSellable && b.stock > 0 ? "success" : "warning"])
        }, f(b.state), 3)
      ]),
      "cell-price": ue(({ value: b }) => [
        W(f(B(a).format(b)), 1)
      ]),
      "cell-stock": ue(({ value: b }) => [
        W(f(B(a).format(b)), 1)
      ]),
      actions: ue(({ row: b }) => [
        v("div", Ag, [
          B(o).has("ratings") ? (u(), fe(xt, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: (A) => d(b, "ratings")
          }, null, 8, ["label", "onClick"])) : P("", !0),
          B(o).has("reviews") ? (u(), fe(xt, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: (A) => d(b, "reviews")
          }, null, 8, ["label", "onClick"])) : P("", !0),
          j(xt, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + b.title,
            onClick: (A) => $.$emit("edit", b.source)
          }, null, 8, ["label", "onClick"]),
          j(xt, {
            icon: "trash",
            tone: "danger",
            label: e.t("حذف ", "Delete ") + b.title,
            onClick: (A) => $.$emit("remove", b.source)
          }, null, 8, ["label", "onClick"])
        ])
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function Eg(e) {
  const t = T(""), l = T(), n = T([]), a = T([]), i = T(), s = T(""), o = T(!1);
  async function c(g) {
    if (!(o.value || !await Xt(e("این قلم حذف شود؟ ", "Delete this item? ") + g.item.title + " · " + g.item.code))) {
      o.value = !0;
      try {
        const p = await fetch("/v1/api/Item/" + encodeURIComponent(g.item.id), { method: "DELETE", headers: { "X-Carvanak": "1", "Content-Type": "application/json" } });
        if (!p.ok) {
          s.value = p.status === 409 ? e("کالا موجودی یا دادهٔ وابسته دارد.", "Item still in use.") : e("حذف انجام نشد. مجوز و وابستگی‌ها را بررسی کنید.", "Could not delete item.");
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
    const p = await g.json();
    n.value = p.rows, a.value = p.units;
  }
  function d() {
    var p;
    const g = location.hash.slice(1);
    if (g === "products" && (i.value = void 0), g.startsWith("products-edit-")) {
      i.value = n.value.find((x) => x.item.id === g.slice(14)), l.value = void 0, t.value = "";
      const $ = i.value;
      $ && !((p = $.images) != null && p.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent($.item.id)).then((x) => x.json()).then((x) => {
        var b, A, U;
        i.value === $ && (t.value = ((U = (A = (b = x.rows[0]) == null ? void 0 : b.images) == null ? void 0 : A[0]) == null ? void 0 : U.url) || "");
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
    const p = i.value;
    if (!p || o.value) return;
    const $ = new FormData(g.target), x = (A) => $.get(A) === "" ? null : Number($.get(A)), b = {
      Media: l.value,
      Revision: p.revision,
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
      const A = await fetch("/api/v1/catalog/variants/" + p.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(b) });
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
  function y(g) {
    var A, U;
    const p = g.item, $ = (k, q, M, D = "number", N = {}) => ye("label", [k, ye("input", { type: D, name: q, value: M, dir: "ltr", min: 0, step: "any", ...N })]), x = (k, q, M) => ye("label", [k, ye(Ye, {}, () => ye("select", { name: q, value: (M == null ? void 0 : M.id) || "" }, [ye("option", { value: "" }, "—"), ...a.value.map((D) => ye("option", { value: D.id }, D.title))]))]), b = (k, q, M) => ye("label", { class: "check" }, [ye("input", { type: "checkbox", name: k, checked: M }), q]);
    return ye("form", { key: p.id, onSubmit: h }, [
      ye("h2", p.title),
      t.value && !((A = l.value) != null && A.length) ? ye("img", { src: t.value, alt: p.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : ye("div", { class: "gallery" }, (l.value ?? ((U = g.images) == null ? void 0 : U.map((k) => k.url)) ?? []).map((k, q, M) => ye("div", { key: k }, [
        ye("img", { src: k, alt: p.title, width: 72, height: 72 }),
        ye("button", { type: "button", class: "link", disabled: q === 0, onClick: () => l.value = [k, ...M.filter((D) => D !== k)] }, e("تصویر اصلی", "Cover")),
        ye("button", { type: "button", class: "link", onClick: () => l.value = M.filter((D) => D !== k) }, e("برداشتن", "Remove"))
      ]))),
      ye(Wa, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (k) => {
        var M;
        const q = l.value ?? ((M = g.images) == null ? void 0 : M.map((D) => D.url)) ?? [];
        l.value = Array.from(/* @__PURE__ */ new Set([...q, "/media/library/" + k]));
      } }),
      ye("div", { class: "pair" }, [$(e("کد کالا", "SKU"), "code", p.code, "text", { required: !0 }), $(e("بارکد", "Barcode"), "barcode", p.barcode, "text")]),
      ye("div", { class: "pair" }, [$(e("قیمت به ریال", "Price in IRR"), "price", g.price, "number", { required: !0, min: 1, step: 1 }), $(e("موجودی", "Stock"), "stock", p.totalInventory, "number", { required: !0, step: 1 })]),
      ye("div", { class: "pair" }, [x(e("واحد اصلی", "Primary unit"), "primary", p.primaryUnit), x(e("واحد دوم", "Secondary unit"), "secondary", p.secondaryUnit)]),
      ye("div", { class: "pair" }, [$(e("وزن", "Weight"), "weight", p.weight), $(e("حجم", "Volume"), "volume", p.volume)]),
      $(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", p.consumerFee),
      $(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", p.unitsRatio),
      ye("div", { class: "pair" }, [$(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", p.taxRate), $(e("نرخ عوارض", "Duty rate"), "duty", p.dutyRate)]),
      ye("div", { class: "pair" }, [b("active", e("فعال", "Active"), p.isActive), b("sellable", e("قابل فروش", "Sellable"), p.isSellable)]),
      ye("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      ye("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => ye("section", { id: "products" }, [
    s.value ? ye("p", { role: "status" }, s.value) : null,
    i.value ? y(i.value) : ye(Ug, { rows: n.value, t: e, onRemove: c, onEdit: (g) => {
      s.value = "", location.hash = "products-edit-" + g.item.id;
    } })
  ]);
}
const Og = "after", Rg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Eg,
  placement: Og
}, Symbol.toStringTag, { value: "Module" })), Mg = (e) => () => ye(fi, { t: e, depth: 1, anchor: "provinces" }), Ng = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Mg
}, Symbol.toStringTag, { value: "Module" })), jg = ["id"], Dg = {
  key: 0,
  class: "subject-heading"
}, qg = ["src"], Lg = ["href"], Fg = { href: "#products" }, Bg = {
  key: 1,
  role: "alert"
}, zg = {
  key: 2,
  role: "status"
}, Wg = { class: "place-actions" }, Hg = { key: 4 }, Kg = {
  key: 0,
  role: "alert"
}, Jg = ["disabled"], jo = {
  __name: "ModerationGrid",
  props: ["kind", "t"],
  setup(e) {
    const t = e.kind === "reviews", l = "/checkout/api/" + (t ? "moderation" : "ratings/pending"), n = t ? e.t("بررسی دیدگاه‌ها", "Reviews") : e.t("بررسی امتیازها", "Ratings"), a = T([]), i = T(!1), s = T(""), o = T(""), c = T(), r = T(""), d = T(!1), h = T(), y = [
      { key: "title", label: e.t("محصول", "Product"), width: 210 },
      { key: "code", label: e.t("کد", "Code"), width: 110 },
      ...t ? [{ key: "author", label: e.t("مشتری", "Customer"), width: 150 }, { key: "text", label: e.t("دیدگاه", "Review"), width: 260 }, { key: "reply", label: e.t("پاسخ", "Reply"), width: 190 }] : [{ key: "score", label: e.t("امتیاز", "Rating"), width: 140 }]
    ];
    let g = 0;
    async function p() {
      var k, q;
      const [x, b] = location.hash.slice(1).split("?"), A = ++g;
      if (x !== e.kind) return;
      const U = o.value = new URLSearchParams(b).get("item") || "";
      i.value = !0, s.value = "", a.value = [], c.value = null;
      try {
        const M = await Ke(l + "?authors=1&item=" + encodeURIComponent(U)), D = t ? M.reviews : M, N = new Set(D.map((he) => t ? he.item : he.kind === "product" ? he.key : null).filter(Boolean));
        U && N.add(U);
        const ee = new URLSearchParams();
        for (const he of N) ee.append("preview", he);
        const J = /* @__PURE__ */ new Map();
        if (ee.size) {
          const he = await Ke("/api/v1/catalog/variants?" + ee).catch(() => null);
          for (const H of (he == null ? void 0 : he.rows) || []) J.set(H.item.id, { title: H.item.title, code: H.item.code, photo: (q = (k = H.images) == null ? void 0 : k[0]) == null ? void 0 : q.url });
        }
        if (A !== g) return;
        c.value = J.get(U), a.value = D.map((he, H) => {
          var Z, G, ve, Ce;
          return { ...he, ...J.get(he.item || he.key) || { title: ((G = (Z = M.items) == null ? void 0 : Z[H]) == null ? void 0 : G.name) || (he.kind === "seller" ? e.t("فروشگاه", "Store") : e.t("کالای خارج از دسترس", "Unavailable product")), code: ((Ce = (ve = M.items) == null ? void 0 : ve[H]) == null ? void 0 : Ce.code) || "–" }, author: he.author || e.t("مشتری", "Customer"), score: "★".repeat(he.stars || 0) };
        }), U || window.dispatchEvent(new CustomEvent(e.kind + "-count", { detail: D.length }));
      } catch {
        A === g && (s.value = e.t("صف بررسی در دسترس نیست.", "Queue unavailable."));
      } finally {
        A === g && (i.value = !1);
      }
    }
    async function $(x, b) {
      if (!(i.value || b === !1 && !await Xt(e.t("این مورد رد شود؟", "Reject this entry?")))) {
        i.value = !0, s.value = "";
        try {
          await Ke(l + "/" + x.id, "put", b === void 0 ? { reply: r.value.trim() } : { approve: b }), d.value = !1, await p();
        } catch {
          s.value = e.t("تغییر ثبت نشد. دوباره تلاش کنید.", "Could not save.");
        } finally {
          i.value = !1;
        }
      }
    }
    return Vt(() => {
      window.addEventListener("hashchange", p), p();
    }), Ft(() => {
      g++, window.removeEventListener("hashchange", p);
    }), (x, b) => {
      var A, U, k;
      return u(), m("section", { id: e.kind }, [
        v("h2", null, f(B(n)), 1),
        o.value ? (u(), m("div", Dg, [
          (A = c.value) != null && A.photo ? (u(), m("img", {
            key: 0,
            src: c.value.photo,
            alt: "",
            width: "50",
            height: "50"
          }, null, 8, qg)) : P("", !0),
          v("strong", null, f((U = c.value) == null ? void 0 : U.title) + " · " + f((k = c.value) == null ? void 0 : k.code), 1),
          v("a", {
            href: "#" + e.kind
          }, f(e.t("همه", "All")), 9, Lg),
          v("a", Fg, f(e.t("بازگشت به کالاها", "Products")), 1)
        ])) : P("", !0),
        s.value && !d.value ? (u(), m("p", Bg, f(s.value), 1)) : i.value ? (u(), m("p", zg, f(e.t("در حال دریافت…", "Loading…")), 1)) : a.value.length ? (u(), fe(Il, {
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
          actions: ue(({ row: q }) => [
            v("div", Wg, [
              t ? (u(), fe(xt, {
                key: 0,
                icon: "reply",
                label: e.t("پاسخ", "Reply"),
                onClick: (M) => {
                  h.value = q, r.value = q.reply || "", d.value = !0;
                }
              }, null, 8, ["label", "onClick"])) : P("", !0),
              j(xt, {
                icon: "check",
                tone: "success",
                label: e.t("انتشار", "Publish"),
                onClick: (M) => $(q, !0)
              }, null, 8, ["label", "onClick"]),
              j(xt, {
                icon: "x",
                tone: "danger",
                label: e.t("رد", "Reject"),
                onClick: (M) => $(q, !1)
              }, null, 8, ["label", "onClick"])
            ])
          ]),
          _: 1
        }, 8, ["rows", "title", "locale"])) : (u(), m("p", Hg, f(e.t("موردی در انتظار بررسی نیست.", "Queue empty.")), 1)),
        t ? (u(), fe(Lt, {
          key: 5,
          modelValue: d.value,
          "onUpdate:modelValue": b[2] || (b[2] = (q) => d.value = q),
          title: e.t("پاسخ به دیدگاه", "Reply to review")
        }, {
          default: ue(() => {
            var q;
            return [
              v("form", {
                class: "reply-editor",
                onSubmit: b[1] || (b[1] = De((M) => $(h.value), ["prevent"]))
              }, [
                v("blockquote", null, f((q = h.value) == null ? void 0 : q.text), 1),
                v("label", null, [
                  W(f(e.t("پاسخ تا زمان انتشار فقط برای نویسنده دیده می‌شود.", "Only the author sees this until publication.")), 1),
                  be(v("textarea", {
                    required: "",
                    maxlength: "1000",
                    "onUpdate:modelValue": b[0] || (b[0] = (M) => r.value = M)
                  }, null, 512), [
                    [We, r.value]
                  ])
                ]),
                s.value ? (u(), m("p", Kg, f(s.value), 1)) : P("", !0),
                v("button", {
                  class: "add-action",
                  disabled: i.value || !r.value.trim()
                }, f(e.t("ثبت پاسخ", "Save reply")), 9, Jg)
              ], 32)
            ];
          }),
          _: 1
        }, 8, ["modelValue", "title"])) : P("", !0)
      ], 8, jg);
    };
  }
}, Gg = {
  __name: "Ratings",
  props: ["t"],
  setup(e) {
    return (t, l) => (u(), fe(jo, {
      t: e.t,
      kind: "ratings"
    }, null, 8, ["t"]));
  }
}, Xg = (e) => () => ye(Gg, { t: e }), Yg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Xg
}, Symbol.toStringTag, { value: "Module" })), Qg = It("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), Zg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Qg
}, Symbol.toStringTag, { value: "Module" })), _g = {
  __name: "Reviews",
  props: ["t"],
  setup(e) {
    return (t, l) => (u(), fe(jo, {
      t: e.t,
      kind: "reviews"
    }, null, 8, ["t"]));
  }
}, eb = (e) => () => ye(_g, { t: e }), tb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: eb
}, Symbol.toStringTag, { value: "Module" })), lb = It("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), ab = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: lb
}, Symbol.toStringTag, { value: "Module" })), nb = {
  key: 0,
  class: "resource-bar"
}, ib = ["value", "disabled", "aria-label"], sb = ["value"], ob = ["disabled"], ub = {
  key: 1,
  class: "term-heading"
}, rb = ["aria-label"], db = {
  key: 2,
  role: "alert"
}, cb = {
  key: 3,
  role: "status"
}, fb = ["inert"], vb = { key: 0 }, mb = { value: "" }, hb = ["disabled", "value"], yb = {
  key: 1,
  class: "pair"
}, pb = {
  key: 0,
  class: "tax-asset"
}, gb = {
  key: 1,
  class: "tax-asset"
}, bb = ["value"], kb = { key: 0 }, wb = { class: "term-actions" }, Cb = {
  type: "submit",
  class: "add-action"
}, $b = ["aria-pressed", "onClick"], Sb = { key: 0 }, xb = ["value"], Vb = { key: 0 }, Ib = { key: 1 }, Pb = ["value"], Tb = ["onUpdate:modelValue"], Ab = ["value"], Ub = ["onUpdate:modelValue", "inputmode"], Eb = /* @__PURE__ */ zl({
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
    ], n = T("category"), a = T([]), i = T([]), s = T(), o = T(""), c = T(!1), r = T(""), d = T(""), h = T(!1), y = T([]), g = T(), p = T(), $ = T(""), x = T(""), b = le(() => {
      const Y = [];
      function I(S, C) {
        for (const w of S) {
          const ie = C + w.name;
          Y.push({ id: w.id, name: ie }), I(w.children || [], ie + " / ");
        }
      }
      return I(i.value, ""), Y;
    }), A = le(() => a.value.filter((Y) => Y.kind === "brand")), U = le(() => a.value.filter((Y) => Y.kind === "attribute")), k = le(() => {
      const Y = new Map(b.value.map((I) => [I.id, I.name]));
      return a.value.filter((I) => I.kind === n.value).map((I) => {
        var S;
        return {
          id: I.id,
          name: I.name,
          slug: I.slug,
          position: I.position,
          parent: Y.get(I.parent || "") || e.t("ریشه", "Root"),
          type: ((S = l.find(([C]) => C === I.type)) == null ? void 0 : S[1]) || "—"
        };
      });
    }), q = le(() => [
      { key: "name", label: e.t("نام", "Name") },
      ...n.value === "category" ? [{ key: "parent", label: e.t("مسیر والد", "Parent path") }] : [],
      ...n.value === "attribute" ? [{ key: "type", label: e.t("نوع مقدار", "Value type") }] : [{ key: "slug", label: e.t("نامک", "Slug") }],
      { key: "position", label: e.t("ترتیب", "Position"), type: "number" }
    ]);
    function M(Y) {
      var C;
      const I = new Map(a.value.map((w) => [w.id, w.parent])), S = /* @__PURE__ */ new Set();
      for (; Y && !S.has(Y); ) {
        if (Y === ((C = s.value) == null ? void 0 : C.id)) return !0;
        S.add(Y), Y = I.get(Y) || "";
      }
      return !1;
    }
    async function D(Y, I = "GET", S) {
      const C = await fetch("/api/v1/catalog/" + Y, {
        method: I,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(S),
        cache: "no-store"
      });
      if (!C.ok) throw C.status;
      if (C.status !== 204) return C.json();
    }
    async function N(Y) {
      if (!c.value) {
        c.value = !0, r.value = "", d.value = "";
        try {
          await Y();
        } catch (I) {
          d.value = I === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : I === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : I === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          c.value = !1;
        }
      }
    }
    async function ee() {
      const Y = await D("taxonomy");
      a.value = Y.terms, i.value = Y.tree, h.value = !0;
    }
    function J(Y = "") {
      var S;
      const I = a.value.find((C) => C.id === Y);
      s.value = I ? { ...I, parent: I.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: n.value,
        ...n.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((S = I == null ? void 0 : I.options) == null ? void 0 : S.join(`
`)) || "";
    }
    function he(Y) {
      N(async () => {
        n.value = Y, s.value = void 0, g.value = void 0, p.value = void 0, await ee(), Y === "group" && await G("");
      });
    }
    function H() {
      N(async () => {
        const Y = { ...s.value };
        Y.kind === "attribute" && (Y.options = Y.type === "choice" ? o.value.split(/\r?\n/).map((I) => I.trim()).filter(Boolean) : []), await D(Y.id ? "terms/" + Y.id : "terms", Y.id ? "PUT" : "POST", Y), s.value = void 0, await ee(), r.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function Z(Y) {
      const I = a.value.find((S) => S.id === Y);
      await Xt(e.t("حذف شود؟ ", "Delete? ") + I.name) && N(async () => {
        await D("terms/" + I.id, "DELETE", { revision: I.revision }), s.value = void 0, await ee(), r.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function G(Y) {
      const I = await D(
        "groups?" + (Y ? "after=" + Y + "&" : "") + "q=" + encodeURIComponent($.value)
      );
      y.value = I, x.value = Y, g.value = void 0, p.value = void 0;
    }
    function ve(Y) {
      N(async () => {
        const I = await D("groups/" + Y.id);
        g.value = Y, p.value = I;
      });
    }
    function Ce() {
      N(async () => {
        const Y = p.value, I = Object.fromEntries(
          Object.entries(Y.values).filter(([, S]) => S == null ? void 0 : S.trim())
        );
        await D("groups/" + g.value.id, "PUT", {
          ...Y,
          values: I,
          primary: Y.categories.length === 1 ? Y.categories[0] : Y.categories.length ? Y.primary : ""
        }), Y.revision++, r.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (Y, I) => {
      var S, C;
      return u(), m("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: I[21] || (I[21] = (w) => {
          w.target.open && !h.value && he("category");
        })
      }, [
        v("summary", null, f(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        s.value ? (u(), m("div", ub, [
          v("strong", null, f(s.value.id ? e.t("ویرایش", "Edit") : e.t("افزودن", "Add")) + " · " + f((S = t.find((w) => w[0] === n.value)) == null ? void 0 : S[1]), 1),
          v("button", {
            class: "return-list",
            "aria-label": e.t("بازگشت به فهرست", "Back to list"),
            onClick: I[2] || (I[2] = (w) => s.value = void 0)
          }, [
            j(Fe, { name: "chevron-left" })
          ], 8, rb)
        ])) : (u(), m("div", nb, [
          j(Ye, null, {
            default: ue(() => [
              v("select", {
                class: "resource-list",
                value: n.value,
                disabled: c.value,
                "aria-label": e.t("نوع فهرست", "List type"),
                onChange: I[0] || (I[0] = (w) => he(w.target.value))
              }, [
                (u(), m(F, null, oe(t, ([w, ie]) => v("option", {
                  key: w,
                  value: w
                }, f(ie), 9, sb)), 64))
              ], 40, ib)
            ]),
            _: 1
          }),
          n.value !== "group" ? (u(), m("button", {
            key: 0,
            type: "button",
            class: "add-action",
            disabled: c.value,
            onClick: I[1] || (I[1] = (w) => J())
          }, [
            j(Fe, { name: "plus" }),
            W(f(e.t("افزودن", "Add")), 1)
          ], 8, ob)) : P("", !0)
        ])),
        d.value ? (u(), m("p", db, f(d.value), 1)) : P("", !0),
        r.value ? (u(), m("p", cb, f(r.value), 1)) : P("", !0),
        h.value ? (u(), m("div", {
          key: 4,
          class: "tax-grid",
          inert: c.value
        }, [
          n.value !== "group" ? (u(), m(F, { key: 0 }, [
            s.value ? (u(), m("form", {
              key: s.value.id,
              class: "term-editor",
              onSubmit: De(H, ["prevent"])
            }, [
              j(Ze, {
                modelValue: s.value.name,
                "onUpdate:modelValue": I[4] || (I[4] = (w) => s.value.name = w),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              j(Ze, {
                modelValue: s.value.slug,
                "onUpdate:modelValue": I[5] || (I[5] = (w) => s.value.slug = w),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              j(Ze, {
                modelValue: s.value.position,
                "onUpdate:modelValue": I[6] || (I[6] = (w) => s.value.position = w),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              n.value === "category" ? (u(), m("label", vb, [
                W(f(e.t("والد", "Parent")), 1),
                j(Ye, null, {
                  default: ue(() => [
                    be(v("select", {
                      "onUpdate:modelValue": I[7] || (I[7] = (w) => s.value.parent = w)
                    }, [
                      v("option", mb, f(e.t("ریشه", "Root")), 1),
                      (u(!0), m(F, null, oe(b.value, (w) => (u(), m("option", {
                        key: w.id,
                        disabled: M(w.id),
                        value: w.id
                      }, f(w.name), 9, hb))), 128))
                    ], 512), [
                      [it, s.value.parent]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              n.value !== "attribute" ? (u(), m("div", yb, [
                j(Ze, {
                  modelValue: s.value.image,
                  "onUpdate:modelValue": I[8] || (I[8] = (w) => s.value.image = w),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                j(Ze, {
                  modelValue: s.value.icon,
                  "onUpdate:modelValue": I[9] || (I[9] = (w) => s.value.icon = w),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                j(Wa, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: I[10] || (I[10] = (w) => {
                    s.value && (s.value.image = w);
                  })
                }, null, 8, ["t", "label"]),
                j(Wa, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: I[11] || (I[11] = (w) => {
                    s.value && (s.value.icon = w);
                  })
                }, null, 8, ["t", "label"]),
                s.value.image ? (u(), m("small", pb, "media/taxonomy/" + f(s.value.image) + ".webp", 1)) : P("", !0),
                s.value.icon ? (u(), m("small", gb, "media/icons/" + f(s.value.icon) + ".webp", 1)) : P("", !0)
              ])) : (u(), m(F, { key: 2 }, [
                v("label", null, [
                  W(f(e.t("نوع مقدار", "Value type")), 1),
                  j(Ye, null, {
                    default: ue(() => [
                      be(v("select", {
                        "onUpdate:modelValue": I[12] || (I[12] = (w) => s.value.type = w)
                      }, [
                        (u(), m(F, null, oe(l, ([w, ie]) => v("option", {
                          key: w,
                          value: w
                        }, f(ie), 9, bb)), 64))
                      ], 512), [
                        [it, s.value.type]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                s.value.type === "choice" ? (u(), m("label", kb, [
                  W(f(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                  be(v("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": I[13] || (I[13] = (w) => o.value = w)
                  }, null, 512), [
                    [We, o.value]
                  ])
                ])) : P("", !0)
              ], 64)),
              v("div", wb, [
                v("button", Cb, [
                  j(Fe, { name: "check" }),
                  W(f(e.t("ذخیره", "Save")), 1)
                ])
              ])
            ], 32)) : (u(), fe(Il, {
              key: n.value,
              columns: q.value,
              rows: k.value,
              title: (C = t.find((w) => w[0] === n.value)) == null ? void 0 : C[1],
              "row-key": "id",
              views: ["table", "cards"],
              features: { actions: !0, filters: !0 },
              locale: e.t("fa", "en"),
              onOpen: I[3] || (I[3] = (w) => J(w.id))
            }, {
              actions: ue(({ row: w }) => [
                j(xt, {
                  icon: "pencil",
                  label: e.t("ویرایش", "Edit"),
                  onClick: (ie) => J(w.id)
                }, null, 8, ["label", "onClick"]),
                j(xt, {
                  icon: "trash",
                  tone: "danger",
                  label: e.t("حذف", "Delete"),
                  onClick: (ie) => Z(w.id)
                }, null, 8, ["label", "onClick"])
              ]),
              _: 1
            }, 8, ["columns", "rows", "title", "locale"]))
          ], 64)) : (u(), m(F, { key: 1 }, [
            v("div", null, [
              v("form", {
                class: "tax-search",
                onSubmit: I[15] || (I[15] = De((w) => N(() => G("")), ["prevent"]))
              }, [
                j(Ze, {
                  modelValue: $.value,
                  "onUpdate:modelValue": I[14] || (I[14] = (w) => $.value = w),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                v("button", null, f(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              v("ul", null, [
                (u(!0), m(F, null, oe(y.value, (w) => {
                  var ie;
                  return u(), m("li", {
                    key: w.id
                  }, [
                    v("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": w.id === ((ie = g.value) == null ? void 0 : ie.id),
                      onClick: (Re) => ve(w)
                    }, f(w.name) + " · " + f(w.id), 9, $b)
                  ]);
                }), 128))
              ]),
              y.value.length ? P("", !0) : (u(), m("p", Sb, f(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              x.value ? (u(), m("button", {
                key: 1,
                class: "link",
                onClick: I[16] || (I[16] = (w) => N(() => G("")))
              }, f(e.t("از ابتدا", "First page")), 1)) : P("", !0),
              y.value.length === 50 ? (u(), m("button", {
                key: 2,
                onClick: I[17] || (I[17] = (w) => N(() => G(y.value.at(-1).id)))
              }, f(e.t("ادامه", "More")), 1)) : P("", !0)
            ]),
            p.value && g.value ? (u(), m("form", {
              key: 0,
              onSubmit: De(Ce, ["prevent"])
            }, [
              v("h2", null, f(g.value.name), 1),
              v("label", null, [
                W(f(e.t("برند", "Brand")), 1),
                j(Ye, null, {
                  default: ue(() => [
                    be(v("select", {
                      "onUpdate:modelValue": I[18] || (I[18] = (w) => p.value.brand = w)
                    }, [
                      I[22] || (I[22] = v("option", { value: "" }, "—", -1)),
                      (u(!0), m(F, null, oe(A.value, (w) => (u(), m("option", {
                        key: w.id,
                        value: w.id
                      }, f(w.name), 9, xb))), 128))
                    ], 512), [
                      [it, p.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              b.value.length ? (u(), m("fieldset", Vb, [
                v("legend", null, f(e.t("دسته‌ها", "Categories")), 1),
                (u(!0), m(F, null, oe(b.value, (w) => (u(), fe(fl, {
                  key: w.id,
                  value: w.id,
                  modelValue: p.value.categories,
                  "onUpdate:modelValue": I[19] || (I[19] = (ie) => p.value.categories = ie)
                }, {
                  default: ue(() => [
                    W(f(w.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : P("", !0),
              p.value.categories.length > 1 ? (u(), m("label", Ib, [
                W(f(e.t("دستهٔ اصلی", "Primary category")), 1),
                j(Ye, null, {
                  default: ue(() => [
                    be(v("select", {
                      required: "",
                      "onUpdate:modelValue": I[20] || (I[20] = (w) => p.value.primary = w)
                    }, [
                      (u(!0), m(F, null, oe(b.value.filter(
                        (w) => p.value.categories.includes(w.id)
                      ), (w) => (u(), m("option", {
                        key: w.id,
                        value: w.id
                      }, f(w.name), 9, Pb))), 128))
                    ], 512), [
                      [it, p.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              (u(!0), m(F, null, oe(U.value, (w) => (u(), m("label", {
                key: w.id
              }, [
                W(f(w.name) + " ", 1),
                w.type === "choice" || w.type === "boolean" ? (u(), fe(Ye, { key: 0 }, {
                  default: ue(() => [
                    be(v("select", {
                      "onUpdate:modelValue": (ie) => p.value.values[w.id] = ie
                    }, [
                      I[23] || (I[23] = v("option", { value: "" }, "—", -1)),
                      (u(!0), m(F, null, oe(w.type === "choice" ? w.options : ["true", "false"], (ie) => (u(), m("option", {
                        key: ie,
                        value: ie
                      }, f(w.type === "boolean" ? ie === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : ie), 9, Ab))), 128))
                    ], 8, Tb), [
                      [it, p.value.values[w.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : be((u(), m("input", {
                  key: 1,
                  "onUpdate:modelValue": (ie) => p.value.values[w.id] = ie,
                  inputmode: w.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, Ub)), [
                  [We, p.value.values[w.id]]
                ])
              ]))), 128)),
              v("button", null, f(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
            ], 32)) : P("", !0)
          ], 64))
        ], 8, fb)) : P("", !0)
      ], 32);
    };
  }
}), Ob = (e) => () => ye(Eb, { t: e }), Rb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ob
}, Symbol.toStringTag, { value: "Module" })), Mb = It("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), Nb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Mb
}, Symbol.toStringTag, { value: "Module" })), jb = { class: "home-editor" }, Db = ["disabled"], qb = ["onUpdate:modelValue"], Lb = ["onUpdate:modelValue"], Fb = { key: 0 }, Bb = ["onUpdate:modelValue", "required"], zb = { value: "" }, Wb = ["value"], Hb = ["value"], Kb = ["disabled", "onClick"], Jb = ["disabled", "onClick"], Gb = ["onClick"], Xb = ["disabled", "onClick"], Yb = ["onClick"], Qb = ["value"], Zb = ["disabled"], _b = { role: "status" }, e1 = ["disabled"], ns = "/api/v1/themes/home", t1 = /* @__PURE__ */ zl({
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
    }, l = T(), n = T([]), a = T("banner"), i = T(""), s = T(!1);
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
    return Vt(o), (d, h) => (u(), m("details", jb, [
      v("summary", null, f(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      v("p", null, f(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      l.value ? (u(), m("form", {
        key: 0,
        onSubmit: De(c, ["prevent"])
      }, [
        v("fieldset", { disabled: s.value }, [
          (u(!0), m(F, null, oe(l.value.sections, (y, g) => (u(), m("div", {
            key: g,
            class: "section-row"
          }, [
            v("strong", null, f(g + 1) + " · " + f(t[y.kind]), 1),
            v("label", null, [
              W(f(e.t("عنوان دلخواه", "Heading")), 1),
              be(v("input", {
                "onUpdate:modelValue": (p) => y.heading = p,
                maxlength: "90"
              }, null, 8, qb), [
                [We, y.heading]
              ])
            ]),
            v("label", null, [
              W(f(y.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              be(v("input", {
                type: "number",
                "onUpdate:modelValue": (p) => y.limit = p,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, Lb), [
                [
                  We,
                  y.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(y.kind) ? (u(), m("label", Fb, [
              W(f(e.t("منبع", "Source")) + " ", 1),
              j(Ye, null, {
                default: ue(() => [
                  be(v("select", {
                    "onUpdate:modelValue": (p) => y.target = p,
                    required: y.kind === "showcase"
                  }, [
                    v("option", zb, f(y.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (u(!0), m(F, null, oe(n.value.filter(
                      (p) => p.kind === (y.kind === "showcase" ? "collection" : y.kind)
                    ), (p) => (u(), m("option", {
                      key: p.id,
                      value: p.id
                    }, f(p.title), 9, Wb))), 128)),
                    y.target && !n.value.some((p) => p.id === y.target) ? (u(), m("option", {
                      key: 0,
                      value: y.target,
                      disabled: ""
                    }, f(e.t("حذف شده", "Deleted")), 9, Hb)) : P("", !0)
                  ], 8, Bb), [
                    [it, y.target]
                  ])
                ]),
                _: 2
              }, 1024)
            ])) : P("", !0),
            v("nav", null, [
              v("button", {
                class: "link",
                type: "button",
                disabled: !g,
                onClick: (p) => r(g, -1)
              }, f(e.t("بالاتر", "Up")), 9, Kb),
              v("button", {
                class: "link",
                type: "button",
                disabled: g === l.value.sections.length - 1,
                onClick: (p) => r(g, 1)
              }, f(e.t("پایین‌تر", "Down")), 9, Jb),
              y.kind !== "products" ? (u(), m(F, { key: 0 }, [
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (p) => y.hidden = !y.hidden
                }, f(y.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, Gb),
                v("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (p) => l.value.sections.splice(g + 1, 0, { ...y })
                }, f(e.t("تکثیر", "Duplicate")), 9, Xb),
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (p) => l.value.sections.splice(g, 1)
                }, f(e.t("حذف", "Delete")), 9, Yb)
              ], 64)) : P("", !0)
            ])
          ]))), 128)),
          v("label", null, [
            W(f(e.t("بخش جدید", "New section")), 1),
            j(Ye, null, {
              default: ue(() => [
                be(v("select", {
                  "onUpdate:modelValue": h[0] || (h[0] = (y) => a.value = y)
                }, [
                  (u(!0), m(F, null, oe(Object.keys(t).filter((y) => y !== "products"), (y) => (u(), m("option", {
                    key: y,
                    value: y
                  }, f(t[y]), 9, Qb))), 128))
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
            }, f(e.t("افزودن بخش", "Add section")), 9, Zb),
            v("button", null, f(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, Db)
      ], 32)) : P("", !0),
      v("p", _b, f(i.value), 1),
      v("button", {
        type: "button",
        disabled: s.value,
        class: "link",
        onClick: o
      }, f(e.t("بازخوانی", "Reload")), 9, e1)
    ]));
  }
}), l1 = { class: "theme-panel" }, a1 = ["disabled"], n1 = { role: "status" }, i1 = { key: 0 }, s1 = ["href"], o1 = ["disabled"], u1 = ["disabled", "onClick"], is = "/api/v1/themes", r1 = /* @__PURE__ */ zl({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = T(), l = T(!1), n = T(""), a = T(), i = le(() => {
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
    return Vt(() => o()), (r, d) => (u(), m("div", l1, [
      j(t1, { t: e.t }, null, 8, ["t"]),
      v("form", {
        onSubmit: De(c, ["prevent"])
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
        }, f(e.t("نصب قالب", "Install theme")), 9, a1)
      ], 32),
      v("p", n1, f(n.value), 1),
      t.value ? (u(!0), m(F, { key: 0 }, oe(i.value, (h) => (u(), m("div", {
        class: "theme-version",
        key: h.id
      }, [
        v("strong", null, [
          v("bdi", null, f(h.name), 1),
          d[3] || (d[3] = W()),
          v("bdi", null, f(h.version), 1)
        ]),
        t.value.active === h.id ? (u(), m("small", i1, f(e.t("فعال", "Active")), 1)) : P("", !0),
        v("a", {
          href: "/?theme_preview=" + h.id,
          target: "_blank",
          rel: "noopener"
        }, f(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, s1),
        t.value.previous === h.id ? (u(), m("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: d[1] || (d[1] = (y) => o("/rollback"))
        }, f(e.t("بازگشت به این نسخه", "Restore this version")), 9, o1)) : t.value.active !== h.id ? (u(), m("button", {
          key: 2,
          disabled: l.value,
          onClick: (y) => o("/" + h.id + "/activate")
        }, f(e.t("فعال‌سازی", "Activate")), 9, u1)) : P("", !0)
      ]))), 128)) : l.value ? P("", !0) : (u(), m("button", {
        key: 1,
        onClick: d[2] || (d[2] = (h) => o())
      }, f(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), d1 = (e) => {
  const t = T(!1);
  return () => ye("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ye("summary", e("قالب فروشگاه", "Themes")),
    t.value ? ye(r1, { t: e }) : null
  ]);
}, c1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: d1
}, Symbol.toStringTag, { value: "Module" })), f1 = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": My, "./pages/cities.ts": Fy, "./pages/connections.ts": zy, "./pages/content.ts": ig, "./pages/coupons.ts": og, "./pages/customers.ts": rg, "./pages/inventory.ts": cg, "./pages/invoices.ts": vg, "./pages/library.ts": hg, "./pages/licenses.ts": pg, "./pages/locations.ts": bg, "./pages/messages.ts": wg, "./pages/navigation.ts": $g, "./pages/orders.ts": xg, "./pages/payments.ts": Ig, "./pages/popular.ts": Tg, "./pages/products.ts": Rg, "./pages/provinces.ts": Ng, "./pages/ratings.ts": Yg, "./pages/referrals.ts": Zg, "./pages/reviews.ts": tb, "./pages/support.ts": ab, "./pages/taxonomy.ts": Rb, "./pages/team.ts": Nb, "./pages/themes.ts": c1 });
function v1(e, t) {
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
    const r = f1["./pages/" + c + ".ts"];
    if (!r) continue;
    const d = r.placement === "after" ? i : a, h = n[c];
    h && !l.includes("owner") && !l.includes(h[0] + ".write") ? d.push(It(h[0], c, h[1], h[2], h[3])(t)) : d.push(r.default(t));
  }
  return { before: a, after: i };
}
const m1 = { class: "dash-title" }, h1 = {
  key: 0,
  role: "status"
}, y1 = {
  key: 0,
  href: "#orders"
}, p1 = { class: "metrics" }, g1 = ["href"], b1 = { class: "plots" }, k1 = { class: "order-amounts" }, w1 = { class: "amount-heading" }, C1 = { id: "amount-title" }, $1 = {
  class: "amount-caption",
  "aria-live": "polite"
}, S1 = { class: "amount-plot" }, x1 = {
  class: "amount-scale",
  "aria-hidden": "true"
}, V1 = { key: 0 }, I1 = { key: 1 }, P1 = {
  class: "amount-bars",
  role: "group",
  "aria-labelledby": "amount-title"
}, T1 = ["aria-label", "aria-pressed", "tabindex", "onClick", "onKeydown"], A1 = { class: "ring" }, U1 = {
  "aria-hidden": "true",
  viewBox: "0 0 100 100"
}, E1 = ["stroke-dasharray"], O1 = { class: "order-key" }, R1 = { class: "latest" }, M1 = ["onClick", "aria-label"], N1 = { key: 1 }, j1 = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, l = T(), n = T(!1), a = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", s = (k) => a.format(k / (i ? 10 : 1)) + " " + (i ? e.t("تومان", "Toman") : e.t("ریال", "Rial")), o = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), c = le(() => {
      var k;
      return ((k = l.value) == null ? void 0 : k.items) || [];
    }), r = le(() => c.value.filter((k) => k.closed).length), d = new Intl.NumberFormat(document.documentElement.lang, { style: "percent", maximumFractionDigits: 1 }), h = le(() => l.value.totalCount > c.value.length), y = le(() => [
      [
        "shopping-bag",
        e.t("کل سفارش‌ها", "All orders"),
        a.format(l.value.totalCount)
      ],
      [
        "wallet",
        h.value ? e.t("مبلغ سفارش‌های اخیر", "Recent order total") : e.t("مبلغ سفارش‌ها", "Order total"),
        s(c.value.reduce((k, q) => k + (q.netPrice ?? q.price), 0))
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
    ]), g = T(0), p = (k) => k.netPrice ?? k.price, $ = le(() => Math.max(0, ...c.value.map(p)));
    function x(k, q) {
      return [
        k.number || e.t("سفارش", "Order") + " " + a.format(q + 1),
        o.format(new Date(k.date)),
        s(p(k))
      ].join(" · ");
    }
    function b(k, q) {
      const M = { Home: 0, End: c.value.length - 1 }, D = k.currentTarget.matches(":dir(rtl)");
      M.ArrowRight = q + (D ? -1 : 1), M.ArrowLeft = q + (D ? 1 : -1), Object.hasOwn(M, k.key) && (k.preventDefault(), g.value = Math.max(0, Math.min(c.value.length - 1, M[k.key])), k.currentTarget.parentElement.children[g.value].focus());
    }
    function A(k) {
      var q;
      location.hash = "orders", (q = document.getElementById("orders")) == null || q.dispatchEvent(new CustomEvent("record", {
        detail: { path: "/v1/api/Order/{id}", key: "id", value: k }
      }));
    }
    async function U() {
      n.value = !1;
      try {
        l.value = await Ke("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        n.value = !0;
      }
    }
    return Vt(() => {
      e.pages.has("orders") && U();
    }), (k, q) => (u(), m(F, null, [
      v("div", m1, [
        v("div", null, [
          v("h1", null, [
            W(f(e.t("پیشخوان", "Overview")), 1),
            B(t) ? (u(), m(F, { key: 0 }, [
              q[0] || (q[0] = W(" · ", -1)),
              v("bdi", null, f(B(t)), 1)
            ], 64)) : P("", !0)
          ]),
          e.pages.has("orders") ? (u(), m("small", h1, [
            n.value ? (u(), m(F, { key: 0 }, [
              W(f(e.t("دریافت سفارش‌ها ناموفق بود.", "Could not load orders.")), 1)
            ], 64)) : l.value ? c.value.length && h.value ? (u(), m(F, { key: 2 }, [
              W(f(e.t("مبنای مبلغ و وضعیت", "Amount and status cover")) + " " + f(B(a).format(c.value.length)) + " " + f(e.t("سفارش اخیر از", "latest orders of")) + " " + f(B(a).format(l.value.totalCount)), 1)
            ], 64)) : c.value.length ? (u(), m(F, { key: 3 }, [
              W(f(e.t("گزارش همهٔ سفارش‌ها", "Report covers all orders")), 1)
            ], 64)) : P("", !0) : (u(), m(F, { key: 1 }, [
              W(f(e.t("در حال دریافت سفارش‌ها…", "Loading orders…")), 1)
            ], 64))
          ])) : P("", !0)
        ]),
        e.pages.has("orders") ? (u(), m("a", y1, [
          W(f(e.t("مدیریت سفارش‌ها", "Manage orders")), 1),
          j(Fe, {
            name: "chevron-left",
            size: 16
          })
        ])) : P("", !0)
      ]),
      n.value ? (u(), m("button", {
        key: 0,
        class: "dash-retry",
        onClick: U
      }, f(e.t("تلاش دوباره", "Retry")), 1)) : l.value ? (u(), m(F, { key: 1 }, [
        v("div", p1, [
          (u(!0), m(F, null, oe(y.value, ([M, D, N]) => (u(), m("article", { key: M }, [
            (u(), m("svg", null, [
              v("use", {
                href: "/assets/navigation.svg#" + M
              }, null, 8, g1)
            ])),
            v("span", null, f(D), 1),
            v("strong", null, [
              v("bdi", null, f(N), 1)
            ])
          ]))), 128))
        ]),
        c.value.length ? (u(), m(F, { key: 0 }, [
          v("div", b1, [
            v("article", k1, [
              v("div", w1, [
                v("h2", C1, f(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
                v("strong", null, f(s(p(c.value[g.value]))), 1)
              ]),
              v("div", $1, [
                v("bdi", null, f(c.value[g.value].number || e.t("سفارش", "Order") + " " + B(a).format(g.value + 1)), 1),
                W(" · " + f(B(o).format(new Date(c.value[g.value].date))) + " · " + f(e.t("از جدید به قدیم", "Newest first")), 1)
              ]),
              v("div", S1, [
                v("div", x1, [
                  v("span", null, f(B(a).format($.value / (i ? 10 : 1))), 1),
                  $.value ? (u(), m("span", V1, f(B(a).format($.value / (i ? 20 : 2))), 1)) : P("", !0),
                  $.value ? (u(), m("span", I1, f(B(a).format(0)), 1)) : P("", !0)
                ]),
                v("div", P1, [
                  (u(!0), m(F, null, oe(c.value, (M, D) => (u(), m("button", {
                    key: M.id,
                    type: "button",
                    "aria-label": x(M, D),
                    "aria-pressed": D === g.value,
                    tabindex: D === g.value ? 0 : -1,
                    onClick: (N) => g.value = D,
                    onKeydown: (N) => b(N, D)
                  }, [
                    v("span", {
                      style: rl({ height: ($.value ? p(M) * 100 / $.value : 0) + "%" })
                    }, null, 4),
                    v("small", null, f(B(a).format(D + 1)), 1)
                  ], 40, T1))), 128))
                ])
              ])
            ]),
            v("article", null, [
              v("h2", null, f(e.t("وضعیت سفارش‌ها", "Order breakdown")), 1),
              v("div", A1, [
                (u(), m("svg", U1, [
                  q[1] || (q[1] = v("circle", {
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
                  }, null, 8, E1)
                ])),
                v("b", null, [
                  W(f(B(a).format(c.value.length)) + " ", 1),
                  v("small", null, f(e.t("سفارش", "orders")), 1)
                ])
              ]),
              v("dl", O1, [
                (u(!0), m(F, null, oe([c.value.length - r.value, r.value], (M, D) => (u(), m("div", { key: D }, [
                  v("dt", null, f(D ? e.t("بسته", "Closed") : e.t("باز", "Open")), 1),
                  v("dd", null, [
                    W(f(B(a).format(M)) + " ", 1),
                    v("bdi", null, "(" + f(B(d).format(M / c.value.length)) + ")", 1)
                  ])
                ]))), 128))
              ])
            ])
          ]),
          v("article", R1, [
            v("h2", null, f(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            v("table", null, [
              v("thead", null, [
                v("tr", null, [
                  (u(!0), m(F, null, oe([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (M) => (u(), m("th", { key: M }, f(M), 1))), 128))
                ])
              ]),
              v("tbody", null, [
                (u(!0), m(F, null, oe(c.value.slice(0, 6), (M, D) => (u(), m("tr", {
                  key: M.id
                }, [
                  v("td", null, [
                    v("button", {
                      type: "button",
                      class: "order-link",
                      onClick: (N) => A(M.id),
                      "aria-label": x(M, D)
                    }, [
                      v("bdi", null, f(M.number || e.t("سفارش", "Order") + " " + B(a).format(D + 1)), 1),
                      j(Fe, {
                        name: "chevron-left",
                        size: 14
                      })
                    ], 8, M1)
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
        ], 64)) : (u(), m("article", N1, f(e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")), 1))
      ], 64)) : P("", !0)
    ], 64));
  }
}, { mode: vi, unit: D1, name: q1 } = document.body.dataset, bl = vi === "setup", At = vi === "admin", Ha = T(document.documentElement.lang), Ie = (e, t) => Ha.value === "fa" ? e : t, ta = T(""), Ka = T(!1), mi = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), kl = T([mi()]), Ja = T(D1 || "IRT");
function Qt(e, t, l = "text", n = {}) {
  return ye("label", [e, ye("input", { name: t, type: l, required: !0, ...n })]);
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
function L1(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (At) {
    const l = kl.value.map((n, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (Ja.value === "IRT" ? 10 : 1) }));
    return ss("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  ss(bl ? "/setup" : "/login", Object.fromEntries(t));
}
function Cn(e, t, l, n, a) {
  return ye("label", [e, ye("select", { name: t, value: n, onChange: (i) => a(i.target.value) }, l.map(([i, s]) => ye("option", { value: i }, s)))]);
}
const F1 = () => Ja.value === "IRT" ? Ie("تومان", "Toman") : Ie("ریال", "Rial"), B1 = document.querySelector("#workspace-search");
var os, us;
const wl = new Set((us = (os = document.getElementById("app")) == null ? void 0 : os.dataset.pages) == null ? void 0 : us.trim().split(/\s+/));
var rs, ds;
const Ga = ((ds = (rs = document.getElementById("app")) == null ? void 0 : rs.dataset.grants) == null ? void 0 : ds.split(" ")) || [], z1 = Ga.includes("owner") || Ga.includes("catalog.write");
function Do(e, t = e) {
  const l = [...t.querySelectorAll("article")], n = new Map(l.map((i) => [i.id, i.querySelector("h2").textContent])), a = l.map((i) => {
    var r;
    const s = [...i.querySelectorAll("a")].map((d) => ({ href: d.getAttribute("href"), text: d.textContent })), o = s.filter((d) => d.href.startsWith("/admin#")), c = s.filter((d) => !o.includes(d));
    return {
      id: i.id,
      name: n.get(i.id),
      guide: i.querySelector("p").textContent,
      requires: ((r = i.dataset.requires) == null ? void 0 : r.trim().split(/\s+/).filter(Boolean).map((d) => n.get(d) || d).join("، ")) || "—",
      pages: o.map((d) => d.text).join(" "),
      docs: c.map((d) => d.text).join(" "),
      controls: o,
      references: c
    };
  });
  Dl(ov, { rows: a, t: Ie }).mount(e);
}
vi === "guides" ? Do(document.querySelector(".module-index")) : Dl({ setup() {
  const e = v1(wl, Ie);
  return () => [...e.before.map((t) => t()), At && (!wl.has("products") || !z1) ? null : ye("form", { id: At ? "products-new" : void 0, class: At ? "create-product" : "access-form", onSubmit: L1 }, [
    ye("small", bl ? "CARVANAK   /   01" : q1),
    ye("h1", At ? Ie("افزودن کالا", "New product") : bl ? Ie("فروشگاه‌تان را بسازید", "Create your store") : Ie("ورود مدیر", "Admin sign in")),
    ...bl ? [
      Cn(Ie("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], Ha.value, (t) => {
        Ha.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      Qt(Ie("نام فروشگاه", "Store name"), "Name"),
      ye("div", { class: "pair" }, [Cn(Ie("نوع فروشگاه", "Store type"), "Kind", [["physical", Ie("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), Cn(Ie("واحد نمایش", "Display currency"), "Unit", [["IRT", Ie("تومان", "Toman")], ["IRR", Ie("ریال", "Rial")]], Ja.value, (t) => Ja.value = t)]),
      Qt(Ie("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...At ? [
      ye("a", { href: "#products" }, Ie("بازگشت به کالاها", "Back to products")),
      Qt(Ie("نام کالا", "Product name"), "Name"),
      ...kl.value.map((t, l) => ye("fieldset", { key: l }, [
        ye("legend", Ie("قلم ", "Item ") + (l + 1)),
        ye("div", { class: "pair" }, [Qt(Ie("رنگ", "Color"), "color" + l, "text", { required: !1 }), Qt(Ie("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        ye("div", { class: "pair" }, [Qt(Ie("قیمت", "Price") + " (" + F1() + ")", "price" + l, "number", { min: 1 }), Qt(Ie("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      ye("button", { type: "button", class: "link", disabled: kl.value.length >= 100, onClick: () => kl.value.push(mi()) }, Ie("+ افزودن تنوع", "+ Add variant")),
      kl.value.length > 1 ? ye("button", { type: "button", class: "link", onClick: () => kl.value.pop() }, Ie("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Qt(Ie("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), Qt(bl ? Ie("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : Ie("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: bl ? "new-password" : "current-password" })],
    ta.value ? ye("span", { role: "alert" }, ta.value) : null,
    ye("button", { disabled: Ka.value }, Ka.value ? "…" : At ? Ie("انتشار کالا", "Publish product") : bl ? Ie("ساخت فروشگاه", "Create store") : Ie("ورود", "Sign in"))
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
    document.body.classList.toggle("nav-small", !x.matches && U), $.setAttribute("aria-controls", x.matches ? p.id : s.id), $.setAttribute("aria-expanded", String(x.matches ? p.open : !U)), $.setAttribute("aria-label", x.matches ? Ie("باز کردن منو", "Open menu") : U ? Ie("گسترش منو", "Expand menu") : Ie("جمع کردن منو", "Collapse menu"));
  }, t = function() {
    p.close(), x.matches ? (o.prepend($), p.append(s), g.prepend(b)) : (b.remove(), A.after(s), g.prepend($)), e();
  }, l = function(S, C, w) {
    S.title = w, S.setAttribute("aria-label", w), S.classList.add("head-icon"), S.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + C + '"/></svg>';
  }, n = function(S) {
    document.body.classList.toggle("dark", S), J.setAttribute("aria-pressed", String(S)), document.querySelectorAll('iframe[src*="?panel=1"]').forEach((C) => {
      const w = new URL(C.src);
      w.searchParams.set("mode", S ? "dark" : "light"), C.src = w.href;
    }), J.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (S ? "sun" : "moon") + '"/></svg>';
  }, a = function(S, C) {
    const w = document.createElement("a");
    w.href = C, w.textContent = S, Ce.append(w);
  }, i = function() {
    const S = location.hash.slice(1), C = Y && /^reference-[a-z]+$/.test(S) ? S.slice(10) : "", w = C ? "reference" : ["ratings", "reviews"].includes(S.split("?")[0]) ? S.split("?")[0] : S.startsWith("products-edit-") ? "products" : S, ie = [...Z.children].find((Pe) => Pe.id === w && w);
    for (const Pe of Z.children) Pe.classList.toggle("current-page", Pe === ie);
    document.body.classList.toggle("focused", !!ie), Ce.replaceChildren(), ve.replaceChildren();
    const Re = w === "products-new" ? "products" : w, Le = [...s.querySelectorAll("a")].find((Pe) => Pe.hash === "#" + Re), Me = Le == null ? void 0 : Le.dataset.module;
    if (ie && (a(Ie("پیشخوان", "Overview"), "#overview"), Le && a(Le.textContent || "", Le.hash), Y && Me && (a("Scalar", "#reference-" + Me), a("OpenAPI", "/admin/docs/" + Me + "/openapi.json")), w === "registry" && I(), C)) {
      a(Ie("ماژول‌ها", "Modules"), "#registry"), a("OpenAPI", "/admin/docs/" + C + "/openapi.json");
      const Pe = document.createElement("iframe");
      Pe.title = "Scalar · " + C, Pe.src = "/admin/docs/" + C + "?panel=1&mode=" + (document.body.classList.contains("dark") ? "dark" : "light"), ve.append(Pe);
    }
    window.scrollTo(0, 0), y(ie ? "#" + Re : "#overview");
  };
  const s = document.querySelector(".workbar"), o = document.querySelector("body>header"), c = document.createElement("a");
  c.href = "#overview", c.textContent = Ie("پیشخوان", "Overview"), s.prepend(c);
  const r = o.querySelector('a[href="#registry"]'), d = o.querySelector('a[href="#reference-integration"]');
  r && s.append(r), d && s.append(d), (cs = o.querySelector(".brand svg")) == null || cs.remove();
  const h = s.querySelector('a[href="#popular"]');
  h && wl.has("products") && h.remove(), $d();
  const y = Bd(s, B1, Ie, "carvanak.nav.v1"), g = document.createElement("div");
  g.className = "staff-card", s.prepend(g), Dl(qd, { t: Ie, owner: Ga.includes("owner") }).mount(g);
  const p = document.createElement("dialog");
  p.className = "nav-drawer", p.id = "management-drawer", s.id || (s.id = "management-links"), p.setAttribute("aria-label", Ie("منوی مدیریت", "Management menu"));
  const $ = document.createElement("button");
  $.type = "button", $.className = "nav-toggle", $.setAttribute("aria-label", Ie("منوی مدیریت", "Management menu")), $.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const x = matchMedia("(max-width:1050px)"), b = document.createElement("button");
  b.type = "button", b.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#x"/></svg>', b.setAttribute("aria-label", Ie("بستن منو", "Close menu")), b.onclick = () => p.close(), p.append(b);
  const A = document.createComment("workspace");
  s.before(A), document.body.append(p), o.querySelector(".brand").replaceWith($);
  let U = !1;
  t(), x.addEventListener("change", t), $.onclick = () => {
    x.matches ? (p.showModal(), b.focus()) : U = !U, e();
  }, p.onclose = () => {
    e(), x.matches && !p.open && $.focus({ preventScroll: !0 });
  }, p.onclick = (S) => {
    S.target === p && p.close();
  };
  for (const S of s.querySelectorAll("a"))
    S.setAttribute("aria-label", ((fs = S.textContent) == null ? void 0 : fs.trim()) || ""), S.addEventListener("click", () => {
      p.close(), location.hash === S.hash && Fn();
    });
  const k = document.createElement("button");
  k.className = "sign-out", k.textContent = Ie("خروج", "Sign out");
  const q = document.createElement("span");
  q.className = "logout-error", q.setAttribute("role", "alert"), q.hidden = !0, k.onclick = async () => {
    k.disabled = !0, q.hidden = !0;
    try {
      if ((await fetch("/logout", { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: "{}" })).status === 204) {
        location.replace("/admin");
        return;
      }
    } catch {
    }
    k.disabled = !1, q.textContent = Ie("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again."), q.hidden = !1;
  }, l(k, "log-out", k.textContent);
  const M = o.querySelector('a[href="/"]:not(.brand)');
  if (M && l(M, "globe", M.textContent), ["messages", "reviews", "ratings"].some((S) => wl.has(S))) {
    const S = document.createElement("div");
    S.className = "notice-host", o.append(S), Dl(Cd, { pages: wl, t: Ie, locale: Ha.value }).mount(S);
  }
  k.append(document.createTextNode(Ie("خروج", "Sign out"))), s.append(k, q);
  const D = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const S of s.querySelectorAll("a")) {
    const C = S.hash.slice(1);
    S.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (D[C] || "layers") + '"/></svg>');
  }
  const N = document.querySelector(".admin-search");
  N.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), x.matches ? $.after(N) : o.prepend(N);
  const ee = document.createElement("strong");
  ee.className = "admin-wordmark", ee.textContent = Ie("کاروانک", "Carvanak"), N.before(ee);
  const J = document.createElement("button");
  J.type = "button", J.setAttribute("aria-label", Ie("تغییر روشنایی", "Toggle theme")), J.onclick = () => {
    n(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, n(localStorage.getItem("admin-theme") === "dark"), o.append(J), Dl(j1, { pages: wl, t: Ie }).mount("#overview");
  const he = document.createElement("span");
  he.className = "copy-status", he.setAttribute("role", "status"), document.body.append(he);
  const H = /* @__PURE__ */ new WeakMap();
  document.addEventListener("click", async (S) => {
    const C = S.target.closest('a[href$="/openapi.json"]');
    if (!(!C || !C.href.startsWith(location.origin + "/admin/docs/")) && (S.preventDefault(), !C.dataset.copying)) {
      C.dataset.copying = "true", clearTimeout(H.get(C)), delete C.dataset.copied, he.textContent = "";
      try {
        await navigator.clipboard.writeText(C.href);
        const w = Ie("نشانی کپی شد", "Address copied");
        he.textContent = w, C.dataset.copied = w, H.set(C, window.setTimeout(() => delete C.dataset.copied, 2200));
      } catch {
        const w = document.createElement("dialog");
        w.className = "copy-fallback";
        const ie = document.createElement("label");
        ie.textContent = Ie("کپی خودکار ممکن نشد. نشانی را دستی کپی کنید.", "Automatic copy unavailable. Copy the address manually."), w.setAttribute("aria-label", Ie("کپی نشانی OpenAPI", "Copy OpenAPI address"));
        const Re = document.createElement("input");
        Re.readOnly = !0, Re.dir = "ltr", Re.value = C.href, Re.onclick = () => Re.select(), ie.append(Re);
        const Le = document.createElement("button");
        Le.textContent = Ie("بستن", "Close"), Le.onclick = () => w.close(), w.onclose = () => {
          w.remove(), C.focus();
        }, w.append(ie, Le), document.body.append(w), w.showModal(), Re.select();
      } finally {
        delete C.dataset.copying;
      }
    }
  });
  const Z = document.getElementById("app"), G = document.createElement("section");
  G.className = "module-index", G.id = "registry";
  const ve = document.createElement("section");
  ve.id = "reference";
  const Ce = document.createElement("nav");
  Ce.className = "page-tools";
  const Y = Ga.includes("owner");
  Y && Z.append(G, ve), Z.before(Ce), G.addEventListener("click", (S) => {
    const C = S.target.closest("a");
    C && /^[/]admin[/]docs[/][a-z]+$/.test(C.pathname) && !S.ctrlKey && !S.metaKey && (S.preventDefault(), location.hash = "reference-" + C.pathname.split("/").pop());
  });
  async function I() {
    if (!G.hasChildNodes()) {
      G.textContent = Ie("در حال دریافت…", "Loading…");
      try {
        const S = await fetch("/admin/modules");
        if (!S.ok) throw Error();
        const C = new DOMParser().parseFromString(await S.text(), "text/html").querySelector(".module-index");
        if (!C) throw Error();
        Do(G, C);
      } catch {
        G.textContent = Ie("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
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
