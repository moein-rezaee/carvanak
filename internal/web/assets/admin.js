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
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), zn = (e) => e.startsWith("onUpdate:"), pt = Object.assign, Wn = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, qo = Object.prototype.hasOwnProperty, Ye = (e, t) => qo.call(e, t), Te = Array.isArray, Ol = (e) => ua(e) === "[object Map]", Bl = (e) => ua(e) === "[object Set]", pi = (e) => ua(e) === "[object Date]", Ne = (e) => typeof e == "function", st = (e) => typeof e == "string", Lt = (e) => typeof e == "symbol", et = (e) => e !== null && typeof e == "object", hs = (e) => (et(e) || Ne(e)) && Ne(e.then) && Ne(e.catch), ps = Object.prototype.toString, ua = (e) => ps.call(e), Fo = (e) => ua(e).slice(8, -1), ys = (e) => ua(e) === "[object Object]", Hn = (e) => st(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Gl = /* @__PURE__ */ Bn(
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
let yi;
const Za = () => yi || (yi = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function rl(e) {
  if (Te(e)) {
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
  else if (Te(e))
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
  let l = pi(e), n = pi(t);
  if (l || n)
    return l && n ? e.getTime() === t.getTime() : !1;
  if (l = Lt(e), n = Lt(t), l || n)
    return e === t;
  if (l = Te(e), n = Te(t), l || n)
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
const ks = (e) => !!(e && e.__v_isRef === !0), c = (e) => st(e) ? e : e == null ? "" : Te(e) || et(e) && (e.toString === ps || !Ne(e.toString)) ? ks(e) ? c(e.value) : JSON.stringify(e, ws, 2) : String(e), ws = (e, t) => ks(t) ? ws(e, t.value) : Ol(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [n, a], i) => (l[dn(n, i) + " =>"] = a, l),
    {}
  )
} : Bl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => dn(l))
} : Lt(t) ? dn(t) : et(t) && !Te(t) && !ys(t) ? String(t) : t, dn = (e, t = "") => {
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
    const d = Te(e), r = d && Hn(l);
    if (d && l === "length") {
      const f = Number(n);
      s.forEach((h, p) => {
        (p === "length" || p === aa || !Lt(p) && p >= f) && o(h);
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
  const s = en(e), o = s !== e && !Rt(e), d = s[t];
  if (d !== lu[t]) {
    const h = d.apply(e, i);
    return o ? vt(h) : h;
  }
  let r = l;
  s !== e && (o ? r = function(h, p) {
    return l.call(this, vt(h), p, e);
  } : l.length > 2 && (r = function(h, p) {
    return l.call(this, h, p, e);
  }));
  const f = d.call(s, r, n);
  return o && a ? a(f) : f;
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
    const s = Te(t);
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
      if (!Rt(n) && !vl(n) && (i = Xe(i), n = Xe(n)), !Te(t) && ht(i) && !ht(n))
        return d || (i.value = n), !0;
    }
    const s = Te(t) && Hn(l) ? Number(l) < t.length : Ye(t, l), o = Reflect.set(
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
    const a = this.__v_raw, i = Xe(a), s = Ol(i), o = e === "entries" || e === Symbol.iterator && s, d = e === "keys" && s, r = a[e](...n), f = l ? Vn : t ? Ta : vt;
    return !t && bt(
      i,
      "iterate",
      d ? xn : Cl
    ), {
      // iterator protocol
      next() {
        const { value: h, done: p } = r.next();
        return p ? { value: h, done: p } : {
          value: o ? [f(h[0]), f(h[1])] : f(h),
          done: p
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
      return !e && bt(d, "iterate", Cl), o.forEach((f, h) => a.call(i, r(f), r(h), s));
    }
  };
  return pt(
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
        const f = d.call(s, a);
        return s.set(a, i), r ? Tt(i, f) && _t(s, "set", a, i) : _t(s, "add", a, i), this;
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
function pu(e) {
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
function yu(e) {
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
  const i = pu(e);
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
  const { immediate: n, deep: a, once: i, scheduler: s, augmentJob: o, call: d } = l, r = (k) => a ? k : Rt(k) || a === !1 || a === 0 ? el(k, 1) : el(k);
  let f, h, p, g, y = !1, S = !1;
  if (ht(e) ? (h = () => e.value, y = Rt(e)) : Rl(e) ? (h = () => r(e), y = !0) : Te(e) ? (S = !0, y = e.some((k) => Rl(k) || Rt(k)), h = () => e.map((k) => {
    if (ht(k))
      return k.value;
    if (Rl(k))
      return r(k);
    if (Ne(k))
      return d ? d(k, 2) : k();
  })) : Ne(e) ? t ? h = d ? () => d(e, 2) : e : h = () => {
    if (p) {
      ll();
      try {
        p();
      } finally {
        al();
      }
    }
    const k = gl;
    gl = f;
    try {
      return d ? d(e, 3, [g]) : e(g);
    } finally {
      gl = k;
    }
  } : h = Ht, t && a) {
    const k = h, D = a === !0 ? 1 / 0 : a;
    h = () => el(k(), D);
  }
  const V = Zo(), b = () => {
    f.stop(), V && V.active && Wn(V.effects, f);
  };
  if (i && t) {
    const k = t;
    t = (...D) => {
      k(...D), b();
    };
  }
  let A = S ? new Array(e.length).fill(ha) : ha;
  const U = (k) => {
    if (!(!(f.flags & 1) || !f.dirty && !k))
      if (t) {
        const D = f.run();
        if (a || y || (S ? D.some((M, L) => Tt(M, A[L])) : Tt(D, A))) {
          p && p();
          const M = gl;
          gl = f;
          try {
            const L = [
              D,
              // pass undefined as the old value when it's changed for the first time
              A === ha ? void 0 : S && A[0] === ha ? [] : A,
              g
            ];
            A = D, d ? d(t, 3, L) : (
              // @ts-expect-error
              t(...L)
            );
          } finally {
            gl = M;
          }
        }
      } else
        f.run();
  };
  return o && o(U), f = new Cs(h), f.scheduler = s ? () => s(U, !1) : U, g = (k) => xu(k, !1, f), p = f.onStop = () => {
    const k = Aa.get(f);
    if (k) {
      if (d)
        d(k, 4);
      else
        for (const D of k) D();
      Aa.delete(f);
    }
  }, t ? n ? U(!0) : A = f.run() : s ? s(U.bind(null, !0), !0) : f.run(), b.pause = f.pause.bind(f), b.resume = f.resume.bind(f), b.stop = b, b;
}
function el(e, t = 1 / 0, l) {
  if (t <= 0 || !et(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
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
  else if (ys(e)) {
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
  const a = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Ge;
  if (t) {
    let o = t.parent;
    const d = t.proxy, r = `https://vuejs.org/error-reference/#runtime-${l}`;
    for (; o; ) {
      const f = o.ec;
      if (f) {
        for (let h = 0; h < f.length; h++)
          if (f[h](e, d, r) === !1)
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
  Te(e) ? Ml.push(...e) : ol && e.id === -1 ? ol.splice(Tl + 1, 0, e) : e.flags & 1 || (Ml.push(e), e.flags |= 1), Ls();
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
function pl(e, t, l, n) {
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
      mc: f,
      pc: h,
      pbc: p,
      o: { insert: g, querySelector: y, createText: S, createComment: V }
    } = r, b = Ql(t.props);
    let { shapeFlag: A, children: U, dynamicChildren: k } = t;
    if (e == null) {
      const D = t.el = S(""), M = t.anchor = S("");
      g(D, l, n), g(M, l, n);
      const L = (Z, J) => {
        A & 16 && f(
          U,
          Z,
          J,
          a,
          i,
          s,
          o,
          d
        );
      }, N = () => {
        const Z = t.target = Pn(t.props, y), J = Ks(Z, t, S, g);
        Z && (s !== "svg" && Ci(Z) ? s = "svg" : s !== "mathml" && $i(Z) && (s = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(Z), b || (L(Z, J), Ca(t, !1)));
      };
      b && (L(l, M), Ca(t, !0)), wi(t.props) ? (t.el.__isMounted = !1, Ct(() => {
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
      const D = t.anchor = e.anchor, M = t.target = e.target, L = t.targetAnchor = e.targetAnchor, N = Ql(e.props), Z = N ? l : M, J = N ? D : L;
      if (s === "svg" || Ci(M) ? s = "svg" : (s === "mathml" || $i(M)) && (s = "mathml"), k ? (p(
        e.dynamicChildren,
        k,
        Z,
        a,
        i,
        s,
        o
      ), ii(e, t, !0)) : d || h(
        e,
        t,
        Z,
        J,
        a,
        i,
        s,
        o,
        !1
      ), b)
        N ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : pa(
          t,
          l,
          D,
          r,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const he = t.target = Pn(
          t.props,
          y
        );
        he && pa(
          t,
          he,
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
      Ca(t, b);
    }
  },
  remove(e, t, l, { um: n, o: { remove: a } }, i) {
    const {
      shapeFlag: s,
      children: o,
      anchor: d,
      targetStart: r,
      targetAnchor: f,
      target: h,
      props: p
    } = e;
    if (h && (a(r), a(f)), i && a(d), s & 16) {
      const g = i || !Ql(p);
      for (let y = 0; y < o.length; y++) {
        const S = o[y];
        n(
          S,
          t,
          l,
          g,
          !!S.dynamicChildren
        );
      }
    }
  },
  move: pa,
  hydrate: Uu
};
function pa(e, t, l, { o: { insert: n }, m: a }, i = 2) {
  i === 0 && n(e.targetAnchor, t, l);
  const { el: s, anchor: o, shapeFlag: d, children: r, props: f } = e, h = i === 2;
  if (h && n(s, t, l), (!h || Ql(f)) && d & 16)
    for (let p = 0; p < r.length; p++)
      a(
        r[p],
        t,
        l,
        2
      );
  h && n(o, t, l);
}
function Uu(e, t, l, n, a, i, {
  o: { nextSibling: s, parentNode: o, querySelector: d, insert: r, createText: f }
}, h) {
  function p(S, V, b, A) {
    V.anchor = h(
      s(S),
      V,
      o(S),
      l,
      n,
      a,
      i
    ), V.targetStart = b, V.targetAnchor = A;
  }
  const g = t.target = Pn(
    t.props,
    d
  ), y = Ql(t.props);
  if (g) {
    const S = g._lpa || g.firstChild;
    if (t.shapeFlag & 16)
      if (y)
        p(
          e,
          t,
          S,
          S && s(S)
        );
      else {
        t.anchor = s(e);
        let V = S;
        for (; V; ) {
          if (V && V.nodeType === 8) {
            if (V.data === "teleport start anchor")
              t.targetStart = V;
            else if (V.data === "teleport anchor") {
              t.targetAnchor = V, g._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          V = s(V);
        }
        t.targetAnchor || Ks(g, t, f, r), h(
          S && s(S),
          t,
          g,
          l,
          n,
          a,
          i
        );
      }
    Ca(t, y);
  } else y && t.shapeFlag & 16 && p(e, t, e, s(e));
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
    pt({ name: e.name }, t, { setup: e })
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
      (y, S) => Zl(
        y,
        t && (Te(t) ? t[S] : t),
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
  const i = n.shapeFlag & 4 ? sn(n.component) : n.el, s = a ? null : i, { i: o, r: d } = e, r = t && t.r, f = o.refs === Ge ? o.refs = {} : o.refs, h = o.setupState, p = Xe(h), g = h === Ge ? ms : (y) => Ye(p, y);
  if (r != null && r !== d) {
    if (Si(t), st(r))
      f[r] = null, g(r) && (h[r] = null);
    else if (ht(r)) {
      r.value = null;
      const y = t;
      y.k && (f[y.k] = null);
    }
  }
  if (Ne(d))
    ra(d, o, 12, [s, f]);
  else {
    const y = st(d), S = ht(d);
    if (y || S) {
      const V = () => {
        if (e.f) {
          const b = y ? g(d) ? h[d] : f[d] : d.value;
          if (a)
            Te(b) && Wn(b, i);
          else if (Te(b))
            b.includes(i) || b.push(i);
          else if (y)
            f[d] = [i], g(d) && (h[d] = f[d]);
          else {
            const A = [i];
            d.value = A, e.k && (f[e.k] = A);
          }
        } else y ? (f[d] = s, g(d) && (h[d] = s)) : S && (d.value = s, e.k && (f[e.k] = s));
      };
      if (s) {
        const b = () => {
          V(), Oa.delete(e);
        };
        b.id = -1, Oa.set(e, b), Ct(b, l);
      } else
        Si(e), V();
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
  const i = l, s = Te(e);
  if (s || st(e)) {
    const o = s && Rl(e);
    let d = !1, r = !1;
    o && (d = !Rt(e), r = vl(e), e = en(e)), a = new Array(e.length);
    for (let f = 0, h = e.length; f < h; f++)
      a[f] = t(
        d ? r ? Ta(vt(e[f])) : vt(e[f]) : e[f],
        f,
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
        const f = o[d];
        a[d] = t(e[f], f, d, i);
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
  /* @__PURE__ */ pt(/* @__PURE__ */ Object.create(null), {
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
    const f = _l[t];
    let h, p;
    if (f)
      return t === "$attrs" && bt(e.attrs, "get", ""), f(e);
    if (
      // css module (injected by vue-loader)
      (h = o.__cssModules) && (h = h[t])
    )
      return h;
    if (l !== Ge && Ye(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      p = d.config.globalProperties, Ye(p, t)
    )
      return p[t];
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
  return Te(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function ct(e, t) {
  return !e || !t ? e || t : Te(e) && Te(t) ? e.concat(t) : pt({}, Ra(e), Ra(t));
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
    created: f,
    beforeMount: h,
    mounted: p,
    beforeUpdate: g,
    updated: y,
    activated: S,
    deactivated: V,
    beforeDestroy: b,
    beforeUnmount: A,
    destroyed: U,
    unmounted: k,
    render: D,
    renderTracked: M,
    renderTriggered: L,
    errorCaptured: N,
    serverPrefetch: Z,
    // public API
    expose: J,
    inheritAttrs: he,
    // assets
    components: be,
    directives: ye,
    filters: oe
  } = t;
  if (r && Wu(r, n, null), s)
    for (const H in s) {
      const x = s[H];
      Ne(x) && (n[H] = x.bind(l));
    }
  if (a) {
    const H = a.call(l, l);
    et(H) && (e.data = Qn(H));
  }
  if (An = !0, i)
    for (const H in i) {
      const x = i[H], w = Ne(x) ? x.bind(l, l) : Ne(x.get) ? x.get.bind(l, l) : Ht, C = !Ne(x) && Ne(x.set) ? x.set.bind(l) : Ht, $ = te({
        get: w,
        set: C
      });
      Object.defineProperty(n, H, {
        enumerable: !0,
        configurable: !0,
        get: () => $.value,
        set: (ne) => $.value = ne
      });
    }
  if (o)
    for (const H in o)
      ao(o[H], n, l, H);
  if (d) {
    const H = Ne(d) ? d.call(l) : d;
    Reflect.ownKeys(H).forEach((x) => {
      Yu(x, H[x]);
    });
  }
  f && Vi(f, e, "c");
  function _(H, x) {
    Te(x) ? x.forEach((w) => H(w.bind(l))) : x && H(x.bind(l));
  }
  if (_(Nu, h), _(Vt, p), _(ju, g), _(Ys, y), _(Ou, S), _(Ru, V), _(Fu, N), _(qu, M), _(Lu, L), _(li, A), _(Ft, k), _(Du, Z), Te(J))
    if (J.length) {
      const H = e.exposed || (e.exposed = {});
      J.forEach((x) => {
        Object.defineProperty(H, x, {
          get: () => l[x],
          set: (w) => l[x] = w,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  D && e.render === Ht && (e.render = D), he != null && (e.inheritAttrs = he), be && (e.components = be), ye && (e.directives = ye), Z && Js(e);
}
function Wu(e, t, l = Ht) {
  Te(e) && (e = Un(e));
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
    Te(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function ao(e, t, l, n) {
  let a = n.includes(".") ? po(l, n) : () => l[n];
  if (st(e)) {
    const i = t[e];
    Ne(i) && Ke(a, i);
  } else if (Ne(e))
    Ke(a, e.bind(l));
  else if (et(e))
    if (Te(e))
      e.forEach((i) => ao(i, t, l, n));
    else {
      const i = Ne(e.handler) ? e.handler.bind(l) : t[e.handler];
      Ne(i) && Ke(a, i, e);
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
    return pt(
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
  return e ? pt(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Pi(e, t) {
  return e ? Te(e) && Te(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : pt(
    /* @__PURE__ */ Object.create(null),
    Ra(e),
    Ra(t ?? {})
  ) : t;
}
function Ju(e, t) {
  if (!e) return t;
  if (!t) return e;
  const l = pt(/* @__PURE__ */ Object.create(null), e);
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
    Ne(n) || (n = pt({}, n)), a != null && !et(a) && (a = null);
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
      set config(f) {
      },
      use(f, ...h) {
        return s.has(f) || (f && Ne(f.install) ? (s.add(f), f.install(r, ...h)) : Ne(f) && (s.add(f), f(r, ...h))), r;
      },
      mixin(f) {
        return i.mixins.includes(f) || i.mixins.push(f), r;
      },
      component(f, h) {
        return h ? (i.components[f] = h, r) : i.components[f];
      },
      directive(f, h) {
        return h ? (i.directives[f] = h, r) : i.directives[f];
      },
      mount(f, h, p) {
        if (!d) {
          const g = r._ceVNode || j(n, a);
          return g.appContext = i, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(g, f, p), d = !0, r._container = f, f.__vue_app__ = r, sn(g.component);
        }
      },
      onUnmount(f) {
        o.push(f);
      },
      unmount() {
        d && (Jt(
          o,
          r._instance,
          16
        ), e(null, r._container), delete r._container.__vue_app__);
      },
      provide(f, h) {
        return i.provides[f] = h, r;
      },
      runWithContext(f) {
        const h = jl;
        jl = r;
        try {
          return f();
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
  l ? e.props = n ? a : yu(a) : e.type.props ? e.props = a : e.props = i, e.attrs = i;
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
      const f = e.vnode.dynamicProps;
      for (let h = 0; h < f.length; h++) {
        let p = f[h];
        if (an(e.emitsOptions, p))
          continue;
        const g = t[p];
        if (d)
          if (Ye(i, p))
            g !== i[p] && (i[p] = g, r = !0);
          else {
            const y = Ot(p);
            a[y] = En(
              d,
              o,
              y,
              g,
              e,
              !1
            );
          }
        else
          g !== i[p] && (i[p] = g, r = !0);
      }
    }
  } else {
    ro(e, t, a, i) && (r = !0);
    let f;
    for (const h in o)
      (!t || // for camelCase
      !Ye(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = il(h)) === h || !Ye(t, f))) && (d ? l && // for camelCase
      (l[h] !== void 0 || // for kebab-case
      l[f] !== void 0) && (a[h] = En(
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
      let f;
      a && Ye(a, f = Ot(d)) ? !i || !i.includes(f) ? l[f] = r : (o || (o = {}))[f] = r : an(e.emitsOptions, d) || (!(d in n) || r !== n[d]) && (n[d] = r, s = !0);
    }
  if (i) {
    const d = Xe(l), r = o || Ge;
    for (let f = 0; f < i.length; f++) {
      const h = i[f];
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
          const f = ca(a);
          n = r[l] = d.call(
            null,
            t
          ), f();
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
    const f = (h) => {
      d = !0;
      const [p, g] = co(h, t, !0);
      pt(s, p), g && o.push(...g);
    };
    !l && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!i && !d)
    return et(e) && n.set(e, El), El;
  if (Te(i))
    for (let f = 0; f < i.length; f++) {
      const h = Ot(i[f]);
      Ti(h) && (s[h] = Ge);
    }
  else if (i)
    for (const f in i) {
      const h = Ot(f);
      if (Ti(h)) {
        const p = i[f], g = s[h] = Te(p) || Ne(p) ? { type: p } : pt({}, p), y = g.type;
        let S = !1, V = !0;
        if (Te(y))
          for (let b = 0; b < y.length; ++b) {
            const A = y[b], U = Ne(A) && A.name;
            if (U === "Boolean") {
              S = !0;
              break;
            } else U === "String" && (V = !1);
          }
        else
          S = Ne(y) && y.name === "Boolean";
        g[
          0
          /* shouldCast */
        ] = S, g[
          1
          /* shouldCastTrue */
        ] = V, (S || Ye(g, "default")) && o.push(h);
      }
    }
  const r = [s, o];
  return et(e) && n.set(e, r), r;
}
function Ti(e) {
  return e[0] !== "$" && !Gl(e);
}
const ai = (e) => e === "_" || e === "_ctx" || e === "$stable", ni = (e) => Te(e) ? e.map(Wt) : [Wt(e)], er = (e, t, l) => {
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
}, Ct = yr;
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
    setElementText: f,
    parentNode: h,
    nextSibling: p,
    setScopeId: g = Ht,
    insertStaticContent: y
  } = e, S = (I, O, B, le = null, Y = null, ee = null, fe = void 0, re = null, ue = !!O.dynamicChildren) => {
    if (I === O)
      return;
    I && !Hl(I, O) && (le = Ue(I), ne(I, Y, ee, !0), I = null), O.patchFlag === -2 && (ue = !1, O.dynamicChildren = null);
    const { type: ae, ref: xe, shapeFlag: pe } = O;
    switch (ae) {
      case nn:
        V(I, O, B, le);
        break;
      case nl:
        b(I, O, B, le);
        break;
      case Sa:
        I == null && A(O, B, le, fe);
        break;
      case q:
        be(
          I,
          O,
          B,
          le,
          Y,
          ee,
          fe,
          re,
          ue
        );
        break;
      default:
        pe & 1 ? D(
          I,
          O,
          B,
          le,
          Y,
          ee,
          fe,
          re,
          ue
        ) : pe & 6 ? ye(
          I,
          O,
          B,
          le,
          Y,
          ee,
          fe,
          re,
          ue
        ) : (pe & 64 || pe & 128) && ae.process(
          I,
          O,
          B,
          le,
          Y,
          ee,
          fe,
          re,
          ue,
          X
        );
    }
    xe != null && Y ? Zl(xe, I && I.ref, ee, O || I, !O) : xe == null && I && I.ref != null && Zl(I.ref, null, ee, I, !0);
  }, V = (I, O, B, le) => {
    if (I == null)
      n(
        O.el = o(O.children),
        B,
        le
      );
    else {
      const Y = O.el = I.el;
      O.children !== I.children && r(Y, O.children);
    }
  }, b = (I, O, B, le) => {
    I == null ? n(
      O.el = d(O.children || ""),
      B,
      le
    ) : O.el = I.el;
  }, A = (I, O, B, le) => {
    [I.el, I.anchor] = y(
      I.children,
      O,
      B,
      le,
      I.el,
      I.anchor
    );
  }, U = ({ el: I, anchor: O }, B, le) => {
    let Y;
    for (; I && I !== O; )
      Y = p(I), n(I, B, le), I = Y;
    n(O, B, le);
  }, k = ({ el: I, anchor: O }) => {
    let B;
    for (; I && I !== O; )
      B = p(I), a(I), I = B;
    a(O);
  }, D = (I, O, B, le, Y, ee, fe, re, ue) => {
    O.type === "svg" ? fe = "svg" : O.type === "math" && (fe = "mathml"), I == null ? M(
      O,
      B,
      le,
      Y,
      ee,
      fe,
      re,
      ue
    ) : Z(
      I,
      O,
      Y,
      ee,
      fe,
      re,
      ue
    );
  }, M = (I, O, B, le, Y, ee, fe, re) => {
    let ue, ae;
    const { props: xe, shapeFlag: pe, transition: Se, dirs: we } = I;
    if (ue = I.el = s(
      I.type,
      ee,
      xe && xe.is,
      xe
    ), pe & 8 ? f(ue, I.children) : pe & 16 && N(
      I.children,
      ue,
      null,
      le,
      Y,
      hn(I, ee),
      fe,
      re
    ), we && pl(I, null, le, "created"), L(ue, I, I.scopeId, fe, le), xe) {
      for (const We in xe)
        We !== "value" && !Gl(We) && i(ue, We, null, xe[We], ee, le);
      "value" in xe && i(ue, "value", null, xe.value, ee), (ae = xe.onVnodeBeforeMount) && Bt(ae, le, I);
    }
    we && pl(I, null, le, "beforeMount");
    const Ee = ir(Y, Se);
    Ee && Se.beforeEnter(ue), n(ue, O, B), ((ae = xe && xe.onVnodeMounted) || Ee || we) && Ct(() => {
      ae && Bt(ae, le, I), Ee && Se.enter(ue), we && pl(I, null, le, "mounted");
    }, Y);
  }, L = (I, O, B, le, Y) => {
    if (B && g(I, B), le)
      for (let ee = 0; ee < le.length; ee++)
        g(I, le[ee]);
    if (Y) {
      let ee = Y.subTree;
      if (O === ee || bo(ee.type) && (ee.ssContent === O || ee.ssFallback === O)) {
        const fe = Y.vnode;
        L(
          I,
          fe,
          fe.scopeId,
          fe.slotScopeIds,
          Y.parent
        );
      }
    }
  }, N = (I, O, B, le, Y, ee, fe, re, ue = 0) => {
    for (let ae = ue; ae < I.length; ae++) {
      const xe = I[ae] = re ? ul(I[ae]) : Wt(I[ae]);
      S(
        null,
        xe,
        O,
        B,
        le,
        Y,
        ee,
        fe,
        re
      );
    }
  }, Z = (I, O, B, le, Y, ee, fe) => {
    const re = O.el = I.el;
    let { patchFlag: ue, dynamicChildren: ae, dirs: xe } = O;
    ue |= I.patchFlag & 16;
    const pe = I.props || Ge, Se = O.props || Ge;
    let we;
    if (B && yl(B, !1), (we = Se.onVnodeBeforeUpdate) && Bt(we, B, O, I), xe && pl(O, I, B, "beforeUpdate"), B && yl(B, !0), (pe.innerHTML && Se.innerHTML == null || pe.textContent && Se.textContent == null) && f(re, ""), ae ? J(
      I.dynamicChildren,
      ae,
      re,
      B,
      le,
      hn(O, Y),
      ee
    ) : fe || x(
      I,
      O,
      re,
      null,
      B,
      le,
      hn(O, Y),
      ee,
      !1
    ), ue > 0) {
      if (ue & 16)
        he(re, pe, Se, B, Y);
      else if (ue & 2 && pe.class !== Se.class && i(re, "class", null, Se.class, Y), ue & 4 && i(re, "style", pe.style, Se.style, Y), ue & 8) {
        const Ee = O.dynamicProps;
        for (let We = 0; We < Ee.length; We++) {
          const Ae = Ee[We], ft = pe[Ae], Qe = Se[Ae];
          (Qe !== ft || Ae === "value") && i(re, Ae, ft, Qe, Y, B);
        }
      }
      ue & 1 && I.children !== O.children && f(re, O.children);
    } else !fe && ae == null && he(re, pe, Se, B, Y);
    ((we = Se.onVnodeUpdated) || xe) && Ct(() => {
      we && Bt(we, B, O, I), xe && pl(O, I, B, "updated");
    }, le);
  }, J = (I, O, B, le, Y, ee, fe) => {
    for (let re = 0; re < O.length; re++) {
      const ue = I[re], ae = O[re], xe = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ue.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (ue.type === q || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Hl(ue, ae) || // - In the case of a component, it could contain anything.
        ue.shapeFlag & 198) ? h(ue.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          B
        )
      );
      S(
        ue,
        ae,
        xe,
        null,
        le,
        Y,
        ee,
        fe,
        !0
      );
    }
  }, he = (I, O, B, le, Y) => {
    if (O !== B) {
      if (O !== Ge)
        for (const ee in O)
          !Gl(ee) && !(ee in B) && i(
            I,
            ee,
            O[ee],
            null,
            Y,
            le
          );
      for (const ee in B) {
        if (Gl(ee)) continue;
        const fe = B[ee], re = O[ee];
        fe !== re && ee !== "value" && i(I, ee, re, fe, Y, le);
      }
      "value" in B && i(I, "value", O.value, B.value, Y);
    }
  }, be = (I, O, B, le, Y, ee, fe, re, ue) => {
    const ae = O.el = I ? I.el : o(""), xe = O.anchor = I ? I.anchor : o("");
    let { patchFlag: pe, dynamicChildren: Se, slotScopeIds: we } = O;
    we && (re = re ? re.concat(we) : we), I == null ? (n(ae, B, le), n(xe, B, le), N(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      O.children || [],
      B,
      xe,
      Y,
      ee,
      fe,
      re,
      ue
    )) : pe > 0 && pe & 64 && Se && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    I.dynamicChildren ? (J(
      I.dynamicChildren,
      Se,
      B,
      Y,
      ee,
      fe,
      re
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (O.key != null || Y && O === Y.subTree) && ii(
      I,
      O,
      !0
      /* shallow */
    )) : x(
      I,
      O,
      B,
      xe,
      Y,
      ee,
      fe,
      re,
      ue
    );
  }, ye = (I, O, B, le, Y, ee, fe, re, ue) => {
    O.slotScopeIds = re, I == null ? O.shapeFlag & 512 ? Y.ctx.activate(
      O,
      B,
      le,
      fe,
      ue
    ) : oe(
      O,
      B,
      le,
      Y,
      ee,
      fe,
      ue
    ) : K(I, O, ue);
  }, oe = (I, O, B, le, Y, ee, fe) => {
    const re = I.component = Sr(
      I,
      le,
      Y
    );
    if (Gs(I) && (re.ctx.renderer = X), xr(re, !1, fe), re.asyncDep) {
      if (Y && Y.registerDep(re, _, fe), !I.el) {
        const ue = re.subTree = j(nl);
        b(null, ue, O, B), I.placeholder = ue.el;
      }
    } else
      _(
        re,
        I,
        O,
        B,
        Y,
        ee,
        fe
      );
  }, K = (I, O, B) => {
    const le = O.component = I.component;
    if (hr(I, O, B))
      if (le.asyncDep && !le.asyncResolved) {
        H(le, O, B);
        return;
      } else
        le.next = O, le.update();
    else
      O.el = I.el, le.vnode = O;
  }, _ = (I, O, B, le, Y, ee, fe) => {
    const re = () => {
      if (I.isMounted) {
        let { next: pe, bu: Se, u: we, parent: Ee, vnode: We } = I;
        {
          const G = ho(I);
          if (G) {
            pe && (pe.el = We.el, H(I, pe, fe)), G.asyncDep.then(() => {
              I.isUnmounted || re();
            });
            return;
          }
        }
        let Ae = pe, ft;
        yl(I, !1), pe ? (pe.el = We.el, H(I, pe, fe)) : pe = We, Se && wa(Se), (ft = pe.props && pe.props.onVnodeBeforeUpdate) && Bt(ft, Ee, pe, We), yl(I, !0);
        const Qe = Ui(I), Q = I.subTree;
        I.subTree = Qe, S(
          Q,
          Qe,
          // parent may have changed if it's in a teleport
          h(Q.el),
          // anchor may have changed if it's in a fragment
          Ue(Q),
          I,
          Y,
          ee
        ), pe.el = Qe.el, Ae === null && pr(I, Qe.el), we && Ct(we, Y), (ft = pe.props && pe.props.onVnodeUpdated) && Ct(
          () => Bt(ft, Ee, pe, We),
          Y
        );
      } else {
        let pe;
        const { el: Se, props: we } = O, { bm: Ee, m: We, parent: Ae, root: ft, type: Qe } = I, Q = Nl(O);
        yl(I, !1), Ee && wa(Ee), !Q && (pe = we && we.onVnodeBeforeMount) && Bt(pe, Ae, O), yl(I, !0);
        {
          ft.ce && // @ts-expect-error _def is private
          ft.ce._def.shadowRoot !== !1 && ft.ce._injectChildStyle(Qe);
          const G = I.subTree = Ui(I);
          S(
            null,
            G,
            B,
            le,
            I,
            Y,
            ee
          ), O.el = G.el;
        }
        if (We && Ct(We, Y), !Q && (pe = we && we.onVnodeMounted)) {
          const G = O;
          Ct(
            () => Bt(pe, Ae, G),
            Y
          );
        }
        (O.shapeFlag & 256 || Ae && Nl(Ae.vnode) && Ae.vnode.shapeFlag & 256) && I.a && Ct(I.a, Y), I.isMounted = !0, O = B = le = null;
      }
    };
    I.scope.on();
    const ue = I.effect = new Cs(re);
    I.scope.off();
    const ae = I.update = ue.run.bind(ue), xe = I.job = ue.runIfDirty.bind(ue);
    xe.i = I, xe.id = I.uid, ue.scheduler = () => ei(xe), yl(I, !0), ae();
  }, H = (I, O, B) => {
    O.component = I;
    const le = I.vnode.props;
    I.vnode = O, I.next = null, Zu(I, O.props, le, B), lr(I, O.children, B), ll(), ki(I), al();
  }, x = (I, O, B, le, Y, ee, fe, re, ue = !1) => {
    const ae = I && I.children, xe = I ? I.shapeFlag : 0, pe = O.children, { patchFlag: Se, shapeFlag: we } = O;
    if (Se > 0) {
      if (Se & 128) {
        C(
          ae,
          pe,
          B,
          le,
          Y,
          ee,
          fe,
          re,
          ue
        );
        return;
      } else if (Se & 256) {
        w(
          ae,
          pe,
          B,
          le,
          Y,
          ee,
          fe,
          re,
          ue
        );
        return;
      }
    }
    we & 8 ? (xe & 16 && Fe(ae, Y, ee), pe !== ae && f(B, pe)) : xe & 16 ? we & 16 ? C(
      ae,
      pe,
      B,
      le,
      Y,
      ee,
      fe,
      re,
      ue
    ) : Fe(ae, Y, ee, !0) : (xe & 8 && f(B, ""), we & 16 && N(
      pe,
      B,
      le,
      Y,
      ee,
      fe,
      re,
      ue
    ));
  }, w = (I, O, B, le, Y, ee, fe, re, ue) => {
    I = I || El, O = O || El;
    const ae = I.length, xe = O.length, pe = Math.min(ae, xe);
    let Se;
    for (Se = 0; Se < pe; Se++) {
      const we = O[Se] = ue ? ul(O[Se]) : Wt(O[Se]);
      S(
        I[Se],
        we,
        B,
        null,
        Y,
        ee,
        fe,
        re,
        ue
      );
    }
    ae > xe ? Fe(
      I,
      Y,
      ee,
      !0,
      !1,
      pe
    ) : N(
      O,
      B,
      le,
      Y,
      ee,
      fe,
      re,
      ue,
      pe
    );
  }, C = (I, O, B, le, Y, ee, fe, re, ue) => {
    let ae = 0;
    const xe = O.length;
    let pe = I.length - 1, Se = xe - 1;
    for (; ae <= pe && ae <= Se; ) {
      const we = I[ae], Ee = O[ae] = ue ? ul(O[ae]) : Wt(O[ae]);
      if (Hl(we, Ee))
        S(
          we,
          Ee,
          B,
          null,
          Y,
          ee,
          fe,
          re,
          ue
        );
      else
        break;
      ae++;
    }
    for (; ae <= pe && ae <= Se; ) {
      const we = I[pe], Ee = O[Se] = ue ? ul(O[Se]) : Wt(O[Se]);
      if (Hl(we, Ee))
        S(
          we,
          Ee,
          B,
          null,
          Y,
          ee,
          fe,
          re,
          ue
        );
      else
        break;
      pe--, Se--;
    }
    if (ae > pe) {
      if (ae <= Se) {
        const we = Se + 1, Ee = we < xe ? O[we].el : le;
        for (; ae <= Se; )
          S(
            null,
            O[ae] = ue ? ul(O[ae]) : Wt(O[ae]),
            B,
            Ee,
            Y,
            ee,
            fe,
            re,
            ue
          ), ae++;
      }
    } else if (ae > Se)
      for (; ae <= pe; )
        ne(I[ae], Y, ee, !0), ae++;
    else {
      const we = ae, Ee = ae, We = /* @__PURE__ */ new Map();
      for (ae = Ee; ae <= Se; ae++) {
        const Pe = O[ae] = ue ? ul(O[ae]) : Wt(O[ae]);
        Pe.key != null && We.set(Pe.key, ae);
      }
      let Ae, ft = 0;
      const Qe = Se - Ee + 1;
      let Q = !1, G = 0;
      const R = new Array(Qe);
      for (ae = 0; ae < Qe; ae++) R[ae] = 0;
      for (ae = we; ae <= pe; ae++) {
        const Pe = I[ae];
        if (ft >= Qe) {
          ne(Pe, Y, ee, !0);
          continue;
        }
        let ut;
        if (Pe.key != null)
          ut = We.get(Pe.key);
        else
          for (Ae = Ee; Ae <= Se; Ae++)
            if (R[Ae - Ee] === 0 && Hl(Pe, O[Ae])) {
              ut = Ae;
              break;
            }
        ut === void 0 ? ne(Pe, Y, ee, !0) : (R[ut - Ee] = ae + 1, ut >= G ? G = ut : Q = !0, S(
          Pe,
          O[ut],
          B,
          null,
          Y,
          ee,
          fe,
          re,
          ue
        ), ft++);
      }
      const Ie = Q ? sr(R) : El;
      for (Ae = Ie.length - 1, ae = Qe - 1; ae >= 0; ae--) {
        const Pe = Ee + ae, ut = O[Pe], E = O[Pe + 1], F = Pe + 1 < xe ? (
          // #13559, fallback to el placeholder for unresolved async component
          E.el || E.placeholder
        ) : le;
        R[ae] === 0 ? S(
          null,
          ut,
          B,
          F,
          Y,
          ee,
          fe,
          re,
          ue
        ) : Q && (Ae < 0 || ae !== Ie[Ae] ? $(ut, B, F, 2) : Ae--);
      }
    }
  }, $ = (I, O, B, le, Y = null) => {
    const { el: ee, type: fe, transition: re, children: ue, shapeFlag: ae } = I;
    if (ae & 6) {
      $(I.component.subTree, O, B, le);
      return;
    }
    if (ae & 128) {
      I.suspense.move(O, B, le);
      return;
    }
    if (ae & 64) {
      fe.move(I, O, B, X);
      return;
    }
    if (fe === q) {
      n(ee, O, B);
      for (let pe = 0; pe < ue.length; pe++)
        $(ue[pe], O, B, le);
      n(I.anchor, O, B);
      return;
    }
    if (fe === Sa) {
      U(I, O, B);
      return;
    }
    if (le !== 2 && ae & 1 && re)
      if (le === 0)
        re.beforeEnter(ee), n(ee, O, B), Ct(() => re.enter(ee), Y);
      else {
        const { leave: pe, delayLeave: Se, afterLeave: we } = re, Ee = () => {
          I.ctx.isUnmounted ? a(ee) : n(ee, O, B);
        }, We = () => {
          ee._isLeaving && ee[Eu](
            !0
            /* cancelled */
          ), pe(ee, () => {
            Ee(), we && we();
          });
        };
        Se ? Se(ee, Ee, We) : We();
      }
    else
      n(ee, O, B);
  }, ne = (I, O, B, le = !1, Y = !1) => {
    const {
      type: ee,
      props: fe,
      ref: re,
      children: ue,
      dynamicChildren: ae,
      shapeFlag: xe,
      patchFlag: pe,
      dirs: Se,
      cacheIndex: we
    } = I;
    if (pe === -2 && (Y = !1), re != null && (ll(), Zl(re, null, B, I, !0), al()), we != null && (O.renderCache[we] = void 0), xe & 256) {
      O.ctx.deactivate(I);
      return;
    }
    const Ee = xe & 1 && Se, We = !Nl(I);
    let Ae;
    if (We && (Ae = fe && fe.onVnodeBeforeUnmount) && Bt(Ae, O, I), xe & 6)
      Le(I.component, B, le);
    else {
      if (xe & 128) {
        I.suspense.unmount(B, le);
        return;
      }
      Ee && pl(I, null, O, "beforeUnmount"), xe & 64 ? I.type.remove(
        I,
        O,
        B,
        X,
        le
      ) : ae && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !ae.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (ee !== q || pe > 0 && pe & 64) ? Fe(
        ae,
        O,
        B,
        !1,
        !0
      ) : (ee === q && pe & 384 || !Y && xe & 16) && Fe(ue, O, B), le && Re(I);
    }
    (We && (Ae = fe && fe.onVnodeUnmounted) || Ee) && Ct(() => {
      Ae && Bt(Ae, O, I), Ee && pl(I, null, O, "unmounted");
    }, B);
  }, Re = (I) => {
    const { type: O, el: B, anchor: le, transition: Y } = I;
    if (O === q) {
      Me(B, le);
      return;
    }
    if (O === Sa) {
      k(I);
      return;
    }
    const ee = () => {
      a(B), Y && !Y.persisted && Y.afterLeave && Y.afterLeave();
    };
    if (I.shapeFlag & 1 && Y && !Y.persisted) {
      const { leave: fe, delayLeave: re } = Y, ue = () => fe(B, ee);
      re ? re(I.el, ee, ue) : ue();
    } else
      ee();
  }, Me = (I, O) => {
    let B;
    for (; I !== O; )
      B = p(I), a(I), I = B;
    a(O);
  }, Le = (I, O, B) => {
    const { bum: le, scope: Y, job: ee, subTree: fe, um: re, m: ue, a: ae } = I;
    Ai(ue), Ai(ae), le && wa(le), Y.stop(), ee && (ee.flags |= 8, ne(fe, I, O, B)), re && Ct(re, O), Ct(() => {
      I.isUnmounted = !0;
    }, O);
  }, Fe = (I, O, B, le = !1, Y = !1, ee = 0) => {
    for (let fe = ee; fe < I.length; fe++)
      ne(I[fe], O, B, le, Y);
  }, Ue = (I) => {
    if (I.shapeFlag & 6)
      return Ue(I.component.subTree);
    if (I.shapeFlag & 128)
      return I.suspense.next();
    const O = p(I.anchor || I.el), B = O && O[zs];
    return B ? p(B) : O;
  };
  let at = !1;
  const ge = (I, O, B) => {
    I == null ? O._vnode && ne(O._vnode, null, null, !0) : S(
      O._vnode || null,
      I,
      O,
      null,
      null,
      null,
      B
    ), O._vnode = I, at || (at = !0, ki(), qs(), at = !1);
  }, X = {
    p: S,
    um: ne,
    m: $,
    r: Re,
    mt: oe,
    mc: N,
    pc: x,
    pbc: J,
    n: Ue,
    o: e
  };
  return {
    render: ge,
    hydrate: void 0,
    createApp: Xu(ge)
  };
}
function hn({ type: e, props: t }, l) {
  return l === "svg" && e === "foreignObject" || l === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : l;
}
function yl({ effect: e, job: t }, l) {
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
function Ke(e, t, l) {
  return si(e, t, l);
}
function si(e, t, l = Ge) {
  const { immediate: n, deep: a, flush: i, once: s } = l, o = pt({}, l), d = t && n || !t && i !== "post";
  let r;
  if (oa) {
    if (i === "sync") {
      const g = ur();
      r = g.__watcherHandles || (g.__watcherHandles = []);
    } else if (!d) {
      const g = () => {
      };
      return g.stop = Ht, g.resume = Ht, g.pause = Ht, g;
    }
  }
  const f = kt;
  o.call = (g, y, S) => Jt(g, f, y, S);
  let h = !1;
  i === "post" ? o.scheduler = (g) => {
    Ct(g, f && f.suspense);
  } : i !== "sync" && (h = !0, o.scheduler = (g, y) => {
    y ? g() : ei(g);
  }), o.augmentJob = (g) => {
    t && (g.flags |= 4), h && (g.flags |= 2, f && (g.id = f.uid, g.i = f));
  };
  const p = Vu(e, t, o);
  return oa && (r ? r.push(p) : d && p()), p;
}
function dr(e, t, l) {
  const n = this.proxy, a = st(e) ? e.includes(".") ? po(n, e) : () => n[e] : e.bind(n, n);
  let i;
  Ne(t) ? i = t : (i = t.handler, l = t);
  const s = ca(this), o = si(a, i.bind(n), l);
  return s(), o;
}
function po(e, t) {
  const l = t.split(".");
  return () => {
    let n = e;
    for (let a = 0; a < l.length && n; a++)
      n = n[l[a]];
    return n;
  };
}
function yt(e, t, l = Ge) {
  const n = ui(), a = Ot(t), i = il(t), s = yo(e, a), o = Cu((d, r) => {
    let f, h = Ge, p;
    return rr(() => {
      const g = e[a];
      Tt(f, g) && (f = g, r());
    }), {
      get() {
        return d(), l.get ? l.get(f) : f;
      },
      set(g) {
        const y = l.set ? l.set(g) : g;
        if (!Tt(y, f) && !(h !== Ge && Tt(g, h)))
          return;
        const S = n.vnode.props;
        S && // check if parent has passed v-model
        (t in S || a in S || i in S) && (`onUpdate:${t}` in S || `onUpdate:${a}` in S || `onUpdate:${i}` in S) || (f = g, r()), n.emit(`update:${t}`, y), Tt(g, y) && Tt(g, h) && !Tt(y, p) && r(), h = g, p = y;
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
const yo = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ot(t)}Modifiers`] || e[`${il(t)}Modifiers`];
function cr(e, t, ...l) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Ge;
  let a = l;
  const i = t.startsWith("update:"), s = i && yo(n, t.slice(7));
  s && (s.trim && (a = l.map((f) => st(f) ? f.trim() : f)), s.number && (a = l.map(Pa)));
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
      const f = go(r, t, !0);
      f && (o = !0, pt(s, f));
    };
    !l && t.mixins.length && t.mixins.forEach(d), e.extends && d(e.extends), e.mixins && e.mixins.forEach(d);
  }
  return !i && !o ? (et(e) && n.set(e, null), null) : (Te(i) ? i.forEach((d) => s[d] = null) : pt(s, i), et(e) && n.set(e, s), s);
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
    renderCache: f,
    props: h,
    data: p,
    setupState: g,
    ctx: y,
    inheritAttrs: S
  } = e, V = Ea(e);
  let b, A;
  try {
    if (l.shapeFlag & 4) {
      const k = a || n, D = k;
      b = Wt(
        r.call(
          D,
          k,
          f,
          h,
          g,
          p,
          y
        )
      ), A = o;
    } else {
      const k = t;
      b = Wt(
        k.length > 1 ? k(
          h,
          { attrs: o, slots: s, emit: d }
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
  if (A && S !== !1) {
    const k = Object.keys(A), { shapeFlag: D } = U;
    k.length && D & 7 && (i && k.some(zn) && (A = mr(
      A,
      i
    )), U = Ll(U, A, !1, !0));
  }
  return l.dirs && (U = Ll(U, null, !1, !0), U.dirs = U.dirs ? U.dirs.concat(l.dirs) : l.dirs), l.transition && ti(U, l.transition), b = U, Ea(V), b;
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
      const f = t.dynamicProps;
      for (let h = 0; h < f.length; h++) {
        const p = f[h];
        if (s[p] !== n[p] && !an(r, p))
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
function pr({ vnode: e, parent: t }, l) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = l, t = t.parent;
    else
      break;
  }
}
const bo = (e) => e.__isSuspense;
function yr(e, t) {
  t && t.pendingBranch ? Te(e) ? t.effects.push(...e) : t.effects.push(e) : Tu(e);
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
    o && !st(o) && (t.class = nt(o)), et(d) && (_n(d) && !Te(d) && (d = pt({}, d)), t.style = rl(d));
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
  return e ? _n(e) || uo(e) ? pt({}, e) : e : null;
}
function Ll(e, t, l = !1, n = !1) {
  const { props: a, ref: i, patchFlag: s, children: o, transition: d } = e, r = t ? dl(a || {}, t) : a, f = {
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
    f,
    d.clone(f)
  ), f;
}
function W(e = " ", t = 0) {
  return j(nn, null, e, t);
}
function wr(e, t) {
  const l = j(Sa, null, e);
  return l.staticCount = t, l;
}
function P(e = "", t = !1) {
  return t ? (u(), ce(nl, null, e)) : j(nl, null, e);
}
function Wt(e) {
  return e == null || typeof e == "boolean" ? j(nl) : Te(e) ? j(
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
const te = (e, t) => Su(e, t, oa);
function me(e, t, l) {
  try {
    Na(-1);
    const n = arguments.length;
    return n === 2 ? et(t) && !Te(t) ? sa(t) ? j(e, null, [t]) : j(e, t) : j(e, null, t) : (n > 3 ? l = Array.prototype.slice.call(arguments, 2) : n === 3 && sa(l) && (l = [l]), j(e, t, l));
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
  if (Te(l))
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
const Di = ["Webkit", "Moz", "ms"], pn = {};
function qr(e, t) {
  const l = pn[t];
  if (l)
    return l;
  let n = Ot(t);
  if (n !== "filter" && n in e)
    return pn[t] = n;
  n = Qa(n);
  for (let a = 0; a < Di.length; a++) {
    const i = Di[a] + n;
    if (i in e)
      return pn[t] = i;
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
let yn = 0;
const Wr = /* @__PURE__ */ Promise.resolve(), Hr = () => yn || (Wr.then(() => yn = 0), yn = Date.now());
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
  return Te(t) ? (l) => wa(t, l) : t;
};
function Yr(e) {
  e.target.composing = !0;
}
function Hi(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Mt = Symbol("_assign"), He = {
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
      if (Te(n)) {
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
  const l = e.multiple, n = Te(t);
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
    ya(e, t, l, null, "created");
  },
  mounted(e, t, l) {
    ya(e, t, l, null, "mounted");
  },
  beforeUpdate(e, t, l, n) {
    ya(e, t, l, n, "beforeUpdate");
  },
  updated(e, t, l, n) {
    ya(e, t, l, n, "updated");
  }
};
function Qr(e, t) {
  switch (e) {
    case "SELECT":
      return it;
    case "TEXTAREA":
      return He;
    default:
      switch (t) {
        case "checkbox":
          return La;
        case "radio":
          return Vo;
        default:
          return He;
      }
  }
}
function ya(e, t, l, n, a) {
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
}, td = /* @__PURE__ */ pt({ patchProp: Gr }, Rr);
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
    const t = yt(e, "modelValue"), l = T(), n = da();
    let a;
    return li(() => {
      var i;
      (i = l.value) != null && i.open && l.value.close();
    }), Ke(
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
      onClick: s[3] || (s[3] = De((o) => l.value.close(), ["self"]))
    }, [
      v("div", null, [
        v("div", sd, [
          v("h2", { id: z(n) }, c(e.title), 9, od),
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
}, md = ["disabled", "onClick"], hd = { dir: "auto" }, pd = { key: 0 }, yd = { dir: "auto" }, gd = ["href"], bd = {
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
    ].filter((L) => e.pages.has(L.key)), l = T(), n = T(), a = T(!1), i = T(), s = T(), o = T([]), d = T(/* @__PURE__ */ new Set()), r = T(!1), f = T(!1), h = T(""), p = T(!1), g = te(() => o.value.filter((L) => !d.value.has(L.key)).length), y = (L) => L.toLocaleString(e.locale);
    let S = 0, V = 0;
    async function b(L) {
      const N = await fetch(L, { cache: "no-store" });
      if (!N.ok) throw Error();
      return N.json();
    }
    async function A(L, N = !1) {
      const Z = await b(L.path + (N ? "?authors=1&item=" : ""));
      return (Z.reviews || Z).map((J, he) => {
        var be, ye;
        return {
          source: L,
          key: L.key + "/" + J.id,
          id: J.id,
          author: J.author,
          item: J.item || (J.kind === "product" ? J.key : ""),
          name: (ye = (be = Z.items) == null ? void 0 : be[he]) == null ? void 0 : ye.name,
          text: L.key === "reviews" ? J.text : J.stars ? y(J.stars) + e.t(" از ۵", " / 5") : ""
        };
      });
    }
    async function U() {
      const L = ++S;
      try {
        const [N, Z] = await Promise.all([b(Xi), Promise.all(t.map((J) => A(J)))]);
        if (L !== S) return;
        o.value = Z.flat(), d.value = /* @__PURE__ */ new Set([...d.value, ...N]), f.value = !0, r.value = !1;
      } catch {
        L === S && (r.value = !0);
      }
    }
    async function k(L) {
      if (!(p.value || d.value.has(L.key))) {
        p.value = !0;
        try {
          if ((await fetch(Xi, { method: "PUT", headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: JSON.stringify({ keys: [L.key] }) })).status !== 204) throw Error();
          d.value.add(L.key), i.value === L && (h.value = "");
        } catch {
          i.value === L && (h.value = e.t("خواندن ثبت نشد.", "Read status was not saved."));
        } finally {
          p.value = !1;
        }
      }
    }
    async function D(L) {
      var Z, J, he, be;
      const N = ++V;
      l.value.open = !1, n.value.focus(), i.value = null, h.value = "", a.value = !0;
      try {
        const ye = (await A(L.source, !0)).find((oe) => oe.key === L.key);
        if (!(ye != null && ye.text)) throw Error();
        if (N !== V || !a.value) return;
        if (ye.item && !ye.name) {
          const oe = await b("/api/v1/catalog/variants?preview=" + encodeURIComponent(ye.item)).catch(() => null);
          ye.name = (J = (Z = oe == null ? void 0 : oe.rows) == null ? void 0 : Z.find((K) => K.item.id === ye.item)) == null ? void 0 : J.item.title;
        }
        if (N !== V || !a.value) return;
        i.value = ye, await xl(), await new Promise((oe) => requestAnimationFrame(() => requestAnimationFrame(oe))), N === V && a.value && ((he = s.value) != null && he.getClientRects().length) && ((be = s.value.closest("dialog")) != null && be.open) && await k(i.value);
      } catch {
        N === V && (h.value = e.t("این اعلان در دسترس نیست.", "Notification unavailable."));
      }
    }
    function M(L) {
      l.value.contains(L.target) || (l.value.open = !1);
    }
    return Vt(() => {
      U(), document.addEventListener("pointerdown", M);
      for (const L of t) window.addEventListener(L.key + "-count", U);
    }), Ft(() => {
      S++, V++, document.removeEventListener("pointerdown", M);
      for (const L of t) window.removeEventListener(L.key + "-count", U);
    }), (L, N) => {
      var Z;
      return u(), m(q, null, [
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
            "aria-label": e.t("اعلان‌ها", "Notifications") + (f.value && !r.value ? " · " + y(g.value) + e.t(" جدید", " new") : "")
          }, [
            N[6] || (N[6] = v("svg", { "aria-hidden": "true" }, [
              v("use", { href: "/assets/navigation.svg#bell" })
            ], -1)),
            f.value && !r.value && g.value ? (u(), m("small", rd, c(y(g.value)), 1)) : P("", !0)
          ], 8, ud),
          v("div", null, [
            v("strong", null, c(e.t("اعلان‌ها", "Notifications")), 1),
            r.value ? (u(), m("p", dd, [
              W(c(e.t("دریافت اعلان‌ها ناموفق بود.", "Could not load notifications.")) + " ", 1),
              v("button", { onClick: U }, c(e.t("تلاش دوباره", "Retry")), 1)
            ])) : f.value ? o.value.length ? (u(), m("div", vd, [
              (u(!0), m(q, null, ie(o.value, (J) => (u(), m("button", {
                key: J.key,
                class: nt(["notice-row", { pending: !d.value.has(J.key) }]),
                disabled: p.value,
                onClick: (he) => D(J)
              }, [
                v("span", null, c(J.source.title) + " " + c(J.name || J.author || ""), 1),
                v("small", null, c(d.value.has(J.key) ? e.t("خوانده شده", "Read") : e.t("جدید", "New")), 1),
                v("bdi", hd, c(J.text), 1)
              ], 10, md))), 128))
            ])) : (u(), m("p", fd, c(e.t("اعلانی در انتظار بررسی نیست.", "No pending notifications.")), 1)) : (u(), m("p", cd, c(e.t("در حال دریافت…", "Loading…")), 1)),
            e.pages.has("messages") ? (u(), m("a", {
              key: 4,
              href: "#messages",
              onClick: N[0] || (N[0] = (J) => l.value.open = !1)
            }, c(e.t("مدیریت اعلان‌ها", "Manage notifications")), 1)) : P("", !0)
          ])
        ], 544),
        (u(), ce(Hs, { to: "body" }, [
          j(qt, {
            modelValue: a.value,
            "onUpdate:modelValue": N[5] || (N[5] = (J) => a.value = J),
            class: "notice-detail",
            title: ((Z = i.value) == null ? void 0 : Z.source.title) || e.t("اعلان", "Notification")
          }, {
            default: se(() => [
              i.value ? (u(), m("div", {
                key: 0,
                class: "notice-content",
                ref_key: "content",
                ref: s
              }, [
                i.value.author || i.value.name ? (u(), m("strong", pd, c([i.value.author, i.value.name].filter(Boolean).join(" · ")), 1)) : P("", !0),
                v("p", yd, c(i.value.text), 1),
                v("a", {
                  href: "#" + i.value.source.key + (i.value.item ? "?item=" + encodeURIComponent(i.value.item) : ""),
                  onClick: N[3] || (N[3] = (J) => a.value = !1)
                }, c(e.t("رفتن به صف بررسی", "Open moderation queue")), 9, gd)
              ], 512)) : h.value ? P("", !0) : (u(), m("p", bd, c(e.t("در حال دریافت…", "Loading…")), 1)),
              h.value ? (u(), m("p", kd, [
                W(c(h.value) + " ", 1),
                i.value ? (u(), m("button", {
                  key: 0,
                  disabled: p.value,
                  onClick: N[4] || (N[4] = (J) => k(i.value))
                }, c(e.t("ثبت دوباره", "Retry")), 9, wd)) : P("", !0)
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
    const o = s.getAttribute("aria-label") || s.title, d = s.closest(".nav-small .workbar");
    !o || !d && (s.closest(".workbar") || s.innerText.trim()) || (n(), t = s, s.title && (s.dataset.hintTitle = s.title, s.removeAttribute("title")), l = window.setTimeout(() => {
      var S;
      if (!s.isConnected) return n();
      e.textContent = o, e.hidden = !1;
      const f = s.getBoundingClientRect(), h = e.offsetWidth, p = e.offsetHeight;
      let g = f.left + (f.width - h) / 2, y = f.top - p - 8;
      if (d) {
        const V = d.getBoundingClientRect();
        g = d.matches(":dir(rtl)") ? V.left - h - 8 : V.right + 8;
        const b = (S = document.querySelector("body > header")) == null ? void 0 : S.getBoundingClientRect();
        y = Math.max(f.top + (f.height - p) / 2, ((b == null ? void 0 : b.bottom) ?? 0) + 4);
      } else s.closest(".workbar") ? (g = f.left > h + 8 ? f.left - h - 8 : f.right + 8, y = f.top + (f.height - p) / 2) : y < 6 && (y = f.bottom + 8);
      e.style.left = Math.max(6, Math.min(g, innerWidth - h - 6)) + "px", e.style.top = Math.max(6, Math.min(y, innerHeight - p - 6)) + "px";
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
const Sd = ["width", "height"], xd = ["innerHTML"], Vd = ["href"], Be = {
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
  for (const [r, f] of Object.entries(e.paths))
    if (!(r === "/admin/api/ticket-assignees" || r.includes("/Me/") || r.startsWith("/my-") || r.includes("WalletTopUps") && t !== "order" || r.includes("/Debug/") || r.includes("/Callback/") || r.startsWith("/callback/")) && !(t === "wishlist" && r !== "/admin/api/popular-wishes") && !(t === "identity" && !r.startsWith("/admin/api/sessions")) && !(t === "catalog" && !r.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && r !== "/checkout/api/moderation" || t === "ratings" && r !== "/checkout/api/ratings/pending") && !(t === "notification" && r !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(r)) && !(t === "integration" && !r.startsWith("/integration/")) && !(t === "payment" && ["/v1/api/Payment", "/v1/api/Payment/Refund"].includes(r)) && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(r) || !a && r.startsWith("/signing-keys/"))))
      for (const [h, p] of Object.entries(f)) {
        if (!n && h !== "get") continue;
        const g = r.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((D) => !D.startsWith("{")), y = g[0], S = g.at(-1), V = {
          get: r.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[h], b = l(
          Pd[r] || (Yi[S] ? (["keys", "Preferences"].includes(S) ? V + " " : "") + Yi[S] : g.length > 1 ? V + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[S] || S) : V) + " " + (To[y] || { api: "فروشگاه", media: "رسانه" }[y] || y),
          h.toUpperCase() + " · " + g.join(" / ")
        ), A = ((o = p.requestBody) == null ? void 0 : o.content) || {};
        let U = Mn(e, ((d = A["application/json"]) == null ? void 0 : d.schema) || {});
        if (r === "/attributions/record" && t === "referral") {
          const { purchaseId: D, code: M } = U.properties;
          U = { type: "object", properties: { purchaseId: D, code: M }, required: ["purchaseId", "code"] };
        }
        const k = (p.parameters || []).filter(
          (D) => ["path", "query"].includes(D.in) && !(r === "/tickets/search" && D.name === "preview")
        );
        s.push({
          title: b,
          method: h,
          path: r,
          resource: y,
          params: k,
          schema: U,
          binary: !!p.requestBody && !A["application/json"],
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
async function Je(e, t = "get", l) {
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
}, Dd = ["disabled"], gn = "/admin/api/me", Ld = {
  __name: "StaffCard",
  props: ["t", "owner"],
  setup(e) {
    const t = T(), l = T({}), n = T(!1), a = T(!1), i = T("");
    async function s() {
      i.value = "";
      try {
        t.value = await Je(gn);
      } catch {
        i.value = e.t("بارگیری نمایه ممکن نشد.", "Could not load profile.");
      }
    }
    Vt(s);
    async function o(r) {
      const f = r.target.files[0];
      if (r.target.value = "", !f) return;
      a.value = !0, i.value = "";
      let h;
      try {
        if (f.size > 8388608 || !["image/png", "image/jpeg", "image/webp"].includes(f.type)) throw Error();
        h = await createImageBitmap(f);
        const p = document.createElement("canvas"), g = Math.min(h.width, h.height);
        p.width = p.height = 256;
        const y = p.getContext("2d");
        y.fillStyle = "#fff", y.fillRect(0, 0, 256, 256), y.drawImage(h, (h.width - g) / 2, (h.height - g) / 2, g, g, 0, 0, 256, 256), l.value.portrait = p.toDataURL("image/jpeg", 0.88).split(",")[1];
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
          const r = { name: (l.value.name || "").trim(), phone: (l.value.phone || "").replace(/[۰-۹٠-٩]/g, (f) => f.charCodeAt(0) & 15).trim() };
          l.value.portrait !== t.value.portrait && (r.portrait = l.value.portrait), await Je(gn, "put", r), t.value = await Je(gn), n.value = !1;
        } catch {
          i.value = e.t("نام و شماره تماس را بررسی کنید.", "Check your details.");
        } finally {
          a.value = !1;
        }
      }
    }
    return (r, f) => {
      var h, p, g, y;
      return u(), m(q, null, [
        v("button", {
          class: "profile-button",
          "aria-haspopup": "dialog",
          "aria-label": e.t("نمایهٔ من", "My profile") + " " + (((h = t.value) == null ? void 0 : h.name) || ""),
          disabled: !t.value && !i.value,
          onClick: f[0] || (f[0] = (S) => t.value ? (l.value = { ...t.value }, i.value = "", n.value = !0) : s())
        }, [
          (p = t.value) != null && p.portrait ? (u(), m("img", {
            key: 0,
            class: "staff-photo",
            src: "data:image/jpeg;base64," + t.value.portrait,
            alt: ""
          }, null, 8, Ud)) : (u(), ce(Be, {
            key: 1,
            class: "staff-placeholder",
            name: "user-round",
            size: 24
          })),
          v("span", null, [
            v("b", null, c(e.t("کاروانک", "Carvanak")), 1),
            v("small", null, c(((g = t.value) == null ? void 0 : g.name) || (!t.value && i.value ? e.t("تلاش دوباره", "Retry") : e.t("نمایهٔ من", "My profile"))), 1),
            (y = t.value) != null && y.phone ? (u(), m("bdi", Ed, c(t.value.phone), 1)) : P("", !0)
          ])
        ], 8, Ad),
        j(qt, {
          modelValue: n.value,
          "onUpdate:modelValue": f[5] || (f[5] = (S) => n.value = S),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: se(() => [
            v("form", {
              class: "staff-card-form",
              onSubmit: De(d, ["prevent"])
            }, [
              v("div", Od, [
                l.value.portrait ? (u(), m("img", {
                  key: 0,
                  class: "staff-photo",
                  src: "data:image/jpeg;base64," + l.value.portrait,
                  alt: ""
                }, null, 8, Rd)) : (u(), ce(Be, {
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
                  onClick: f[1] || (f[1] = (S) => r.$refs.photoInput.click())
                }, c(e.t("انتخاب عکس", "Choose photo")), 9, Md),
                l.value.portrait ? (u(), m("button", {
                  key: 2,
                  type: "button",
                  disabled: a.value,
                  onClick: f[2] || (f[2] = (S) => l.value.portrait = "")
                }, c(e.t("حذف عکس", "Remove photo")), 9, Nd)) : P("", !0)
              ]),
              v("label", null, [
                W(c(e.t("نام و نام خانوادگی", "Full name")), 1),
                ke(v("input", {
                  "onUpdate:modelValue": f[3] || (f[3] = (S) => l.value.name = S),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [He, l.value.name]
                ])
              ]),
              v("label", null, [
                W(c(e.t("شماره تماس", "Phone")), 1),
                ke(v("input", {
                  "onUpdate:modelValue": f[4] || (f[4] = (S) => l.value.phone = S),
                  type: "tel",
                  dir: "ltr",
                  maxlength: "20",
                  autocomplete: "tel"
                }, null, 512), [
                  [He, l.value.phone]
                ])
              ]),
              i.value ? (u(), m("p", jd, c(i.value), 1)) : P("", !0),
              v("button", { disabled: a.value }, c(e.t("ذخیره", "Save")), 9, Dd)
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
function qd(e, t, l) {
  const n = e.closest(".admin-search"), a = document.createElement("div"), i = document.createElement("div"), s = document.createElement("div");
  a.className = "workspace-results", a.hidden = !0, i.id = "workspace-options", i.setAttribute("role", "listbox"), i.setAttribute("aria-label", l("بخش‌های مدیریت", "Workspaces")), s.className = "search-empty", s.setAttribute("role", "status"), a.append(i, s), n.append(a), e.setAttribute("role", "combobox"), e.setAttribute("aria-autocomplete", "list"), e.setAttribute("aria-expanded", "false"), e.setAttribute("aria-controls", i.id);
  const o = t.map((S) => {
    var U, k, D;
    const V = S.textContent.trim(), b = ((D = (k = (U = S.closest("details")) == null ? void 0 : U.querySelector("summary")) == null ? void 0 : k.firstChild) == null ? void 0 : D.textContent) || "", A = S.hash === "#support" ? "تیکت ticket" : S.hash === "#payments" ? "کیف پول wallet" : "";
    return { link: S, title: V, group: b, terms: [V, b, S.hash.slice(1), A].map(jt) };
  });
  let d = -1, r = [];
  function f() {
    d = -1, a.hidden = !0, e.removeAttribute("aria-activedescendant"), e.setAttribute("aria-expanded", "false");
  }
  function h() {
    e.value = "", f();
  }
  function p(S) {
    var b;
    if (!r.length) return;
    (b = i.children[d]) == null || b.setAttribute("aria-selected", "false"), d = (S + r.length) % r.length;
    const V = i.children[d];
    V.setAttribute("aria-selected", "true"), e.setAttribute("aria-activedescendant", V.id), V.scrollIntoView({ block: "nearest" });
  }
  function g(S) {
    var b;
    const V = (b = r[S]) == null ? void 0 : b.link;
    V && (h(), V.click(), e.blur());
  }
  function y() {
    const S = jt(e.value);
    if (!S) return f();
    r = o.filter((V) => V.terms.some((b) => b.includes(S))).sort((V, b) => Number(b.terms[0].includes(S)) - Number(V.terms[0].includes(S))), i.replaceChildren(), d = -1, e.removeAttribute("aria-activedescendant"), r.forEach(({ title: V, group: b }, A) => {
      const U = document.createElement("div");
      if (U.id = "workspace-option-" + A, U.setAttribute("role", "option"), U.setAttribute("aria-selected", "false"), U.textContent = V, b) {
        const k = document.createElement("small");
        k.textContent = b, U.append(k);
      }
      U.onclick = () => g(A), i.append(U);
    }), s.hidden = r.length > 0, s.textContent = r.length ? "" : l("بخشی پیدا نشد. نام کوتاه‌تری بنویسید.", "No match. Try a shorter name."), a.hidden = !1, a.scrollTop = 0, e.setAttribute("aria-expanded", "true"), p(0);
  }
  a.onmousedown = (S) => S.preventDefault(), e.addEventListener("input", y), e.addEventListener("focus", y), e.addEventListener("blur", f), e.addEventListener("keydown", (S) => {
    if (!S.isComposing) {
      if (S.key === "Escape") {
        S.preventDefault(), h();
        return;
      }
      a.hidden || (S.key === "Enter" && (S.preventDefault(), g(d)), (S.key === "ArrowDown" || S.key === "ArrowUp") && (S.preventDefault(), p(d + (S.key === "ArrowDown" ? 1 : -1))));
    }
  });
  for (const S of t) S.addEventListener("click", h);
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
  function d() {
    try {
      localStorage.setItem(n, JSON.stringify(o));
    } catch {
    }
  }
  for (const [r, f, h] of [...Fd, ["سایر", "Other", ""]]) {
    const p = [...s].filter((A) => !h || h.split(" ").includes(A.hash.slice(1)));
    if (!p.length) continue;
    const g = document.createElement("details"), y = document.createElement("summary");
    g.dataset.group = f, y.textContent = l(r, f);
    const S = document.createElement("small");
    S.className = "nav-count", S.textContent = p.length.toLocaleString(document.documentElement.lang), y.append(S), g.append(y);
    const V = /* @__PURE__ */ new Map(), b = { catalog: l("کاتالوگ", "Catalog"), customer: l("مشتریان", "Customers"), identity: l("هویت", "Identity"), content: l("محتوا", "Content") };
    for (const A of p) {
      const U = A.dataset.module || "";
      if (f === "Locations" || !b[U] || p.filter((k) => k.dataset.module === U).length < 2) {
        g.append(A);
        continue;
      }
      if (!V.has(U)) {
        const k = document.createElement("details"), D = document.createElement("summary");
        k.dataset.group = f + "-" + U;
        const M = document.createElement("span");
        M.textContent = b[U], M.className = "branch-title", D.append(M), k.append(D), g.append(k), V.set(U, k), i.push(k), k.open = o[k.dataset.group] ?? !0, o[k.dataset.group] = k.open, D.addEventListener("click", () => {
          o[k.dataset.group] = !k.open, d();
        });
      }
      V.get(U).append(A);
    }
    for (const A of p) s.delete(A);
    g.open = o[f] ?? i.length === 0, o[f] = g.open, y.addEventListener("click", () => {
      o[f] = !g.open, d();
    }), i.push(g), e.append(g);
  }
  return qd(t, a, l), function(f) {
    var h;
    for (const p of a)
      if (p.hash === f) {
        p.setAttribute("aria-current", "page");
        const g = p.closest("details");
        if (g) {
          g.open = !0;
          const y = (h = g.parentElement) == null ? void 0 : h.closest("details");
          y && (y.open = !0);
        }
        e.clientHeight && (e.scrollTop += p.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else p.removeAttribute("aria-current");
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
    const l = e, n = yt(e, "modelValue"), a = t, i = da(), s = T(), o = T(), d = T(!1), r = T(""), f = T(-1), h = te(
      () => l.multiple ? n.value ?? [] : n.value == null ? [] : [n.value]
    ), p = te(
      () => l.options.map(
        (K) => typeof K == "string" ? { value: K, label: K } : K
      )
    ), g = te(
      () => new Map(p.value.map((K) => [K.value, K.label]))
    ), y = te(
      () => p.value.map((K) => {
        const _ = l.grouped ? K.group || "سایر" : "";
        return {
          item: K,
          key: _,
          term: jt(K.label + " " + _ + " " + (K.keywords || ""))
        };
      })
    ), S = te(() => {
      const K = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const _ = jt(r.value);
      for (const { item: x, key: w, term: C } of y.value)
        C.includes(_) && (K.has(w) || K.set(w, []), K.get(w).push(x));
      let H = 0;
      return Array.from(K, ([x, w]) => ({
        name: x,
        rows: w.map((C) => ({ ...C, index: H++ }))
      }));
    }), V = te(() => S.value.flatMap((K) => K.rows)), b = (K) => h.value.includes(K.value), A = (K) => K.disabled || !b(K) && l.multiple && l.max != null && h.value.length >= l.max, U = te(() => V.value.filter((K) => !A(K)));
    function k(K) {
      f.value = K, xl(
        () => {
          var _, H;
          return (H = (_ = s.value) == null ? void 0 : _.querySelector('[data-active="true"]')) == null ? void 0 : H.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function D() {
      var K;
      k(((K = U.value.find(b) || U.value[0]) == null ? void 0 : K.index) ?? -1);
    }
    Ke(U, () => {
      d.value && D();
    }), Ke(r, (K) => a("search", K)), Ke(
      () => l.disabled,
      (K) => {
        K && J();
      }
    );
    function M() {
      o.value.focus(), d.value ? J() : Z();
    }
    const L = T();
    function N() {
      if (!d.value || !L.value) return;
      const K = s.value.getBoundingClientRect(), _ = L.value, H = Math.max(K.width, 184), x = getComputedStyle(s.value).direction === "rtl" ? K.right - H : K.left, w = innerHeight - K.bottom < 190 && K.top > innerHeight - K.bottom;
      Object.assign(_.style, {
        width: H + "px",
        left: Math.max(8, Math.min(x, innerWidth - H - 8)) + "px",
        top: w ? "auto" : K.bottom + 5 + "px",
        bottom: w ? innerHeight - K.top + 5 + "px" : "auto"
      });
    }
    Ke(d, (K, _, H) => {
      !l.navigation || !K || (N(), window.addEventListener("scroll", N, !0), window.addEventListener("resize", N), H(() => {
        window.removeEventListener("scroll", N, !0), window.removeEventListener("resize", N);
      }));
    }, { flush: "post" });
    function Z() {
      l.disabled || d.value || (d.value = !0, D());
    }
    function J() {
      d.value = !1, r.value = "", f.value = -1;
    }
    function he(K) {
      n.value = h.value.filter((_) => _ !== K), o.value.focus();
    }
    function be(K) {
      !K || A(K) || (l.multiple ? (b(K) ? he(K.value) : n.value = [...h.value, K.value], r.value = "") : (l.navigation ? a("navigate", K.value) : n.value = K.value, J()), o.value.focus());
    }
    function ye(K) {
      if (K.isComposing) return;
      if (K.key === "Backspace" && l.multiple && !r.value && h.value.length) {
        K.preventDefault(), he(h.value.at(-1));
        return;
      }
      if (K.key === "Escape" && d.value) {
        K.preventDefault(), K.stopPropagation(), J();
        return;
      }
      if (K.key === "Tab") {
        J();
        return;
      }
      if (K.key === "Enter" || !l.searchable && K.key === " ") {
        K.preventDefault(), d.value ? be(V.value[f.value]) : Z();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(K.key) || l.searchable && ["Home", "End"].includes(K.key) && r.value)
        return;
      K.preventDefault();
      const _ = U.value, H = d.value;
      if (Z(), !_.length) return;
      const x = _.findIndex((C) => C.index === f.value), w = K.key === "Home" ? 0 : K.key === "End" ? _.length - 1 : H ? (x + (K.key === "ArrowDown" ? 1 : -1) + _.length) % _.length : K.key === "ArrowUp" ? _.length - 1 : Math.max(x, 0);
      k(_[w].index);
    }
    function oe(K) {
      var _;
      !s.value.contains(K.target) && !((_ = s.value.closest("dialog")) != null && _.contains(K.target)) && J();
    }
    return Vt(() => document.addEventListener("pointerdown", oe)), Ft(() => document.removeEventListener("pointerdown", oe)), (K, _) => (u(), m("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: _[4] || (_[4] = (H) => {
        s.value.contains(H.relatedTarget) || J();
      })
    }, [
      v("label", { for: z(i) }, c(e.label), 9, zd),
      v("div", Wd, [
        v("input", {
          ref_key: "input",
          ref: o,
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !h.value.some((H) => H != null && H !== ""),
          id: z(i),
          "aria-expanded": d.value,
          "aria-controls": z(i) + "-list",
          "aria-activedescendant": d.value && f.value >= 0 ? z(i) + "-opt" + f.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: d.value && e.searchable ? r.value : e.multiple ? "" : g.value.get(n.value) ?? n.value ?? "",
          placeholder: d.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: ye,
          onClick: Z,
          onInput: _[0] || (_[0] = (H) => {
            Z(), r.value = H.target.value;
          })
        }, null, 40, Hd),
        e.clearable && h.value.length ? (u(), m("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: _[1] || (_[1] = (H) => {
            n.value = e.multiple ? [] : null, J(), o.value.focus();
          })
        }, " × ", 8, Kd)) : P("", !0),
        v("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": d.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: _[2] || (_[2] = De(() => {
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
        ])], 40, Jd)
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
        onMousedown: _[3] || (_[3] = De(() => {
        }, ["prevent"]))
      }, [
        (u(!0), m(q, null, ie(S.value, (H) => (u(), m("div", {
          key: H.name,
          role: H.name ? "group" : void 0,
          "aria-label": H.name || void 0
        }, [
          H.name ? (u(), m("strong", Yd, c(H.name), 1)) : P("", !0),
          (u(!0), m(q, null, ie(H.rows, (x) => (u(), m("div", {
            key: x.value,
            "data-value": x.value,
            role: "option",
            id: z(i) + "-opt" + x.index,
            "aria-selected": b(x),
            "aria-disabled": !!A(x),
            "data-active": f.value === x.index,
            onClick: (w) => be(x)
          }, [
            W(c(x.label), 1),
            v("span", Zd, c(b(x) ? "✓" : ""), 1)
          ], 8, Qd))), 128))
        ], 8, Xd))), 128)),
        V.value.length ? P("", !0) : (u(), m("p", _d, c(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Gd), [
        [$l, d.value]
      ]),
      e.multiple && h.value.length ? (u(), m("div", ec, [
        (u(!0), m(q, null, ie(h.value, (H) => (u(), m("span", {
          class: "pill",
          key: H
        }, [
          W(c(g.value.get(H) ?? H), 1),
          v("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (g.value.get(H) ?? H),
            onClick: (x) => he(H)
          }, " × ", 8, tc)
        ]))), 128))
      ])) : P("", !0),
      e.multiple && e.max != null ? (u(), m("small", lc, c(h.value.length) + " از " + c(e.max) + " انتخاب شده", 1)) : P("", !0)
    ], 544));
  }
}, Ze = {
  __name: "SelectBox",
  setup(e) {
    const t = T(), l = Al([]), n = T(), a = T(""), i = T(!1), s = T(!1);
    let o = "";
    function d() {
      var y, S, V;
      const f = (y = t.value) == null ? void 0 : y.querySelector("select");
      if (!f) return;
      const h = Array.from(f.options, (b, A) => ({ label: b.label, value: A, disabled: b.disabled })), p = JSON.stringify(h);
      p !== o && (l.value = h, o = p), n.value = f.selectedIndex < 0 ? null : f.selectedIndex, i.value = f.disabled, s.value = f.required && !f.value;
      const g = f.closest("label");
      a.value = f.getAttribute("aria-label") || ((V = (S = g == null ? void 0 : g.firstChild) == null ? void 0 : S.textContent) == null ? void 0 : V.trim()) || f.name || "انتخاب";
    }
    function r(f) {
      const h = t.value.querySelector("select");
      h.selectedIndex = f, h.dispatchEvent(new Event("change", { bubbles: !0 })), xl(d);
    }
    return Vt(d), Ys(d), (f, h) => (u(), m("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      v("span", {
        hidden: "",
        onChange: d,
        onInvalidCapture: h[0] || (h[0] = De((p) => {
          var g;
          return (g = t.value.querySelector("input")) == null ? void 0 : g.focus();
        }, ["prevent"]))
      }, [
        $t(f.$slots, "default")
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
    return Ke(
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
      }, null, 40, nc)) : (u(), ce(Be, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function ic(e, t, { search: l = "", filters: n = {}, sort: a = [], locale: i = "fa" }) {
  const s = jt(l), o = t.filter((h) => h.searchable !== !1), d = [];
  for (const { key: h, type: p } of t) {
    const g = n[h];
    if (g != null) {
      if (p === "number" || p === "date") {
        const y = p === "number" ? (S) => Number(
          String(S).replace(/[۰-۹٠-٩]/g, (V) => V.charCodeAt(0) & 15)
        ) : String;
        for (const S of ["min", "max"]) {
          if (g[S] == null || g[S] === "") continue;
          const V = y(g[S]);
          d.push(
            (b) => b[h] != null && b[h] !== "" && (S === "min" ? y(b[h]) >= V : y(b[h]) <= V)
          );
        }
      } else if (Array.isArray(g)) {
        if (g.length) {
          const y = new Set(g);
          d.push((S) => y.has(S[h]));
        }
      } else if (jt(g)) {
        const y = jt(g);
        d.push((S) => jt(S[h]).includes(y));
      }
    }
  }
  const r = s || d.length ? e.filter(
    (h) => d.every((p) => p(h)) && (!s || o.some((p) => jt(h[p.key]).includes(s)))
  ) : e;
  if (!a.length) return r;
  const f = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return r.slice().sort((h, p) => {
    for (const { key: g, desc: y } of a) {
      const S = h[g], V = p[g];
      if (S == null && V == null) continue;
      if (S == null || V == null) return S == null ? 1 : -1;
      const b = typeof S == "number" && typeof V == "number" ? S - V : f(S, V);
      if (b) return y ? -b : b;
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
const rc = { class: "ck-search" }, dc = ["aria-label", "placeholder", "onKeydown"], cc = {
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
    const t = e, l = yt(e, "modelValue"), n = T(l.value);
    let a;
    Ke(l, (d) => {
      clearTimeout(a), n.value = d;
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
    return Ft(() => clearTimeout(a)), (d, r) => (u(), m("label", rc, [
      $t(d.$slots, "default"),
      ke(v("input", {
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": r[0] || (r[0] = (f) => n.value = f),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: o,
        onKeydown: [
          Gt(De(i, ["prevent"]), ["enter"]),
          Gt(De(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, dc), [
        [He, n.value]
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
function yc(e) {
  const t = Ao(e);
  if (!t) return null;
  const [l, n, a] = t;
  if (l < 1200 || l > 1599 || n < 1 || n > 12 || a < 1 || a > 31) return null;
  const i = un(l, n) + a - 1;
  return on(i).month === n ? i : null;
}
const gc = { months: hc, parts: on, start: un, display: pc, parse: yc }, Uo = {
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
    const t = e, l = te(
      () => t.calendar === "gregory" ? Uo : gc
    ), n = (x) => l.value.parts(x), a = (x, w) => l.value.start(x, w), i = (x) => l.value.display(x), s = (x) => l.value.parse(x), o = te(() => l.value.months), d = yt(e, "modelValue"), r = da(), f = T(), h = T(), p = T(""), g = T(""), y = T(bn()), S = T(bn()), V = te(
      () => t.min ? Math.max(Zi, ba(t.min)) : Zi
    ), b = te(
      () => t.max ? Math.min(_i, ba(t.max)) : _i
    ), A = te(() => d.value ? ba(d.value) : null), U = te(() => n(y.value)), k = te(() => a(U.value.year, U.value.month)), D = te(
      () => U.value.month === 12 ? a(U.value.year + 1) : a(U.value.year, U.value.month + 1)
    ), M = te(
      () => Array.from(
        { length: Math.max(0, n(b.value).year - n(V.value).year + 1) },
        (x, w) => n(V.value).year + w
      )
    );
    function L(x) {
      return x >= V.value && x <= b.value;
    }
    function N(x = "") {
      var w;
      g.value = x, (w = h.value) == null || w.setCustomValidity(x);
    }
    function Z(x) {
      N(
        x == null ? p.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : L(x) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    Ke(
      [d, h, l],
      ([x]) => {
        const w = x ? ba(x) : null;
        p.value = w === null ? "" : Number.isFinite(w) ? i(w) : x, x ? Z(w) : N();
      },
      { immediate: !0 }
    ), Ke([V, b], () => Z(s(p.value)));
    function J() {
      const x = s(p.value);
      Z(x), g.value || (d.value = x === null ? "" : jn(x), x !== null && (p.value = i(x)));
    }
    function he(x) {
      L(x) && (d.value = jn(x), p.value = i(x), N(), f.value.close());
    }
    function be() {
      p.value = "", d.value = "", N(), f.value.close(), h.value.focus();
    }
    function ye(x, w = !0) {
      y.value = Math.max(V.value, Math.min(b.value, x)), w && xl(() => {
        var C;
        return (C = f.value.querySelector('[tabindex="0"]')) == null ? void 0 : C.focus();
      });
    }
    function oe() {
      S.value = bn(), f.value.showModal(), ye(Number.isFinite(A.value) ? A.value : S.value);
    }
    function K(x, w, C = !1) {
      const $ = w === 12 ? a(x + 1) : a(x, w + 1);
      ye(Math.min(a(x, w) + U.value.date - 1, $ - 1), C);
    }
    function _(x, w = !1) {
      const { year: C, month: $ } = n(x > 0 ? D.value : k.value - 1);
      K(C, $, w);
    }
    function H(x) {
      const w = y.value, C = getComputedStyle(f.value).direction === "rtl", $ = {
        ArrowLeft: C ? 1 : -1,
        ArrowRight: C ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -kn(w),
        End: 6 - kn(w)
      }[x.key];
      if ($ !== void 0) ye(w + $);
      else if (["PageUp", "PageDown"].includes(x.key)) {
        const ne = x.key === "PageUp" ? -1 : 1;
        x.shiftKey ? K(U.value.year + ne, U.value.month, !0) : _(ne, !0);
      } else return;
      x.preventDefault();
    }
    return (x, w) => (u(), m("div", bc, [
      v("label", { for: z(r) }, c(e.label), 9, kc),
      v("div", wc, [
        ke(v("input", {
          ref_key: "input",
          ref: h,
          id: z(r),
          "onUpdate:modelValue": w[0] || (w[0] = (C) => p.value = C),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!g.value,
          "aria-describedby": z(r) + "hint",
          onInput: w[1] || (w[1] = (C) => N()),
          onInvalid: w[2] || (w[2] = (C) => Z(s(p.value))),
          onBlur: J,
          onKeydown: [
            Gt(De(J, ["prevent"]), ["enter"]),
            Gt(De(oe, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, Cc), [
          [He, p.value]
        ]),
        v("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || V.value > b.value,
          onClick: oe
        }, [...w[10] || (w[10] = [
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
        id: z(r) + "hint",
        "aria-live": "polite",
        class: nt({ "ck-error": g.value })
      }, c(g.value || "سال / ماه / روز"), 11, Sc),
      v("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: f,
        "aria-label": "انتخاب " + e.label,
        onClick: w[9] || (w[9] = De((C) => f.value.close(), ["self"]))
      }, [
        v("div", null, [
          v("div", Vc, [
            v("strong", null, c(e.label), 1),
            v("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: w[3] || (w[3] = (C) => f.value.close())
            }, " × ")
          ]),
          v("div", Ic, [
            v("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: k.value <= V.value,
              onClick: w[4] || (w[4] = (C) => _(-1))
            }, " ‹ ", 8, Pc),
            j(Ze, null, {
              default: se(() => [
                v("select", {
                  "aria-label": "ماه",
                  value: U.value.month,
                  onChange: w[5] || (w[5] = (C) => K(U.value.year, +C.target.value))
                }, [
                  (u(!0), m(q, null, ie(o.value, (C, $) => (u(), m("option", {
                    key: C,
                    value: $ + 1,
                    disabled: $ + 1 < (U.value.year === n(V.value).year ? n(V.value).month : 1) || $ + 1 > (U.value.year === n(b.value).year ? n(b.value).month : 12)
                  }, c(C), 9, Ac))), 128))
                ], 40, Tc)
              ]),
              _: 1
            }),
            j(Ze, null, {
              default: se(() => [
                v("select", {
                  "aria-label": "سال",
                  value: U.value.year,
                  onChange: w[6] || (w[6] = (C) => K(+C.target.value, U.value.month))
                }, [
                  (u(!0), m(q, null, ie(M.value, (C) => (u(), m("option", {
                    key: C,
                    value: C
                  }, c(z(Ul)(C)), 9, Ec))), 128))
                ], 40, Uc)
              ]),
              _: 1
            }),
            v("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: D.value > b.value,
              onClick: w[7] || (w[7] = (C) => _(1))
            }, " › ", 8, Oc)
          ]),
          v("div", {
            class: "ck-grid",
            onKeydown: H
          }, [
            (u(), m(q, null, ie(["ش", "ی", "د", "س", "چ", "پ", "ج"], (C) => v("small", { key: C }, c(C), 1)), 64)),
            (u(!0), m(q, null, ie(z(kn)(k.value), (C) => (u(), m("span", {
              key: "pad" + C
            }))), 128)),
            (u(!0), m(q, null, ie(D.value - k.value, (C) => (u(), m("button", {
              type: "button",
              key: C,
              "aria-label": z(Ul)(C) + " " + o.value[U.value.month - 1] + " " + z(Ul)(U.value.year),
              tabindex: k.value + C - 1 === y.value ? 0 : -1,
              disabled: !L(k.value + C - 1),
              "aria-current": k.value + C - 1 === S.value ? "date" : void 0,
              "aria-pressed": k.value + C - 1 === A.value,
              onClick: ($) => he(k.value + C - 1)
            }, c(z(Ul)(C)), 9, Rc))), 128))
          ], 32),
          v("div", Mc, [
            v("button", {
              type: "button",
              disabled: !L(S.value),
              onClick: w[8] || (w[8] = (C) => he(S.value))
            }, " امروز", 8, Nc),
            e.required ? P("", !0) : (u(), m("button", {
              key: 0,
              type: "button",
              onClick: be
            }, " پاک کردن "))
          ])
        ])
      ], 8, xc)
    ]));
  }
}, jc = { class: "ck-field" }, Dc = ["for"], Lc = ["aria-required", "id", "aria-describedby", "aria-invalid"], qc = ["value"], Fc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Bc = ["aria-required", "id", "aria-describedby", "aria-invalid"], zc = ["id"], Wc = { key: 0 }, _e = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = yt(e, "modelValue"), l = da();
    return (n, a) => (u(), m("div", jc, [
      v("label", { for: z(l) }, c(e.label), 9, Dc),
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
            }, c(i), 9, qc))), 128))
          ], 16, Lc), [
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
      }), null, 16, Fc)), [
        [He, t.value]
      ]) : ke((u(), m("input", dl({ key: 2 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: z(l),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": z(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Bc)), [
        [Po, t.value]
      ]),
      v("small", {
        id: z(l) + "-hint",
        class: nt({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        W(c(e.error || e.help), 1),
        e.counter && !e.error && n.$attrs.maxlength ? (u(), m("span", Wc, c(String(t.value ?? "").length) + " از " + c(n.$attrs.maxlength) + " نویسه", 1)) : P("", !0)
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
  props: /* @__PURE__ */ ct({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ct(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = yt(e, "modelValue"), a = t, i = T({});
    Ke(n, (o) => {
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
        r != null && (typeof r == "object" ? Object.values(r).some((f) => f != null && f !== "") : String(r).trim()) && (o[d] = r);
      a("apply", o), n.value = !1;
    }
    return (o, d) => n.value ? (u(), m("div", Hc, [
      n.value ? (u(), m("form", {
        key: 0,
        class: "dt-form",
        onSubmit: De(s, ["prevent"])
      }, [
        (u(!0), m(q, null, ie(e.columns, (r) => (u(), m(q, {
          key: r.key
        }, [
          r.options ? (u(), ce(Kt, {
            key: 0,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (f) => i.value[r.key] = f,
            label: r.label,
            options: r.options,
            searchable: "",
            multiple: "",
            clearable: ""
          }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : r.type === "date" || r.type === "number" ? (u(), m("fieldset", Kc, [
            v("legend", null, c(r.label), 1),
            r.type === "date" ? (u(), m(q, { key: 0 }, [
              j(Fa, {
                label: "از تاریخ",
                modelValue: i.value[r.key].min,
                "onUpdate:modelValue": (f) => i.value[r.key].min = f
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              j(Fa, {
                label: "تا تاریخ",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (f) => i.value[r.key].max = f
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64)) : (u(), m(q, { key: 1 }, [
              j(_e, {
                label: "حداقل",
                type: "number",
                step: "any",
                modelValue: i.value[r.key].min,
                "onUpdate:modelValue": (f) => i.value[r.key].min = f
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              j(_e, {
                label: "حداکثر",
                type: "number",
                step: "any",
                min: i.value[r.key].min,
                modelValue: i.value[r.key].max,
                "onUpdate:modelValue": (f) => i.value[r.key].max = f
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64))
          ])) : (u(), ce(_e, {
            key: 2,
            label: r.label,
            modelValue: i.value[r.key],
            "onUpdate:modelValue": (f) => i.value[r.key] = f
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        v("div", Jc, [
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
}, pf = { key: 0 }, yf = ["disabled", "checked", "indeterminate"], gf = ["value"], bf = ["onClick"], kf = {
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
}, Lf = { key: 0 }, qf = ["onClick"], Ff = { key: 0 }, Bf = ["type", "name", "aria-label", "checked", "onChange"], zf = { key: 1 }, Wf = ["aria-label", "aria-expanded", "onClick"], Hf = {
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
    function a(Q, G) {
      var R;
      !Q.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((R = window.getSelection()) != null && R.toString()) && n("open", G);
    }
    const i = yt(e, "selected"), s = te(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), o = T(!1), d = da(), r = T(1), f = T(l.sizes[0]), h = T(""), p = T({}), g = T([]), y = T(/* @__PURE__ */ new Set()), S = T(!1), V = T(!1), b = Al({ rows: [], total: 0 }), A = T(!1), U = T(!1), k = T(0), D = te(() => l.loading || A.value), M = te(
      () => l.error || (U.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), L = (Q) => Q.toLocaleString(l.locale), N = (Q) => Q[l.rowKey], Z = te(
      () => l.columns.filter((Q) => Q.filterable !== !1)
    ), J = te((Q) => {
      const G = {
        locale: l.locale,
        search: s.value.search ? h.value : "",
        sort: s.value.sort ? g.value : [],
        filters: s.value.filters ? { ...p.value } : {}
      };
      return Q && Q.search === G.search && Q.locale === G.locale && JSON.stringify(Q.sort) === JSON.stringify(G.sort) && JSON.stringify(Q.filters) === JSON.stringify(G.filters) ? Q : G;
    }), he = te(() => [...l.sizes].sort((Q, G) => Q - G)), be = te(() => s.value.pagination ? f.value : 0);
    Ke(
      [J, be],
      () => {
        r.value = 1, y.value.clear();
      },
      { flush: "sync" }
    ), Ke(
      () => l.sizes,
      (Q) => {
        Q.includes(f.value) || (f.value = Q[0]);
      }
    ), Ke(
      () => s.value.selection,
      () => i.value = []
    ), Ke(
      () => s.value.multiSort,
      (Q) => {
        Q || (g.value = g.value.slice(0, 1));
      }
    );
    const ye = te(
      () => l.loadPage ? b.value.rows : ic(l.rows, l.columns, J.value)
    ), oe = te(
      () => l.loadPage ? b.value.total : ye.value.length
    ), K = te(
      () => be.value ? Math.max(1, Math.ceil(oe.value / be.value)) : 1
    );
    Ke([r], () => y.value.clear()), Ke(K, (Q) => {
      r.value > Q && (r.value = Q);
    });
    const _ = te(
      () => l.loadPage ? ye.value : sc(ye.value, r.value, be.value)
    );
    Ke(_, (Q) => n("visible", Q), { immediate: !0 }), Ke(
      [() => l.loadPage, J, r, be, k],
      async ([Q, G, R, Ie], Pe, ut) => {
        if (A.value = !1, U.value = !1, !Q) return;
        const E = new AbortController();
        ut(() => E.abort()), A.value = !0;
        try {
          const F = await Q(
            {
              ...G,
              sort: JSON.parse(JSON.stringify(G.sort)),
              filters: JSON.parse(JSON.stringify(G.filters)),
              page: R,
              size: Ie
            },
            E.signal
          );
          if (E.signal.aborted) return;
          if (!Array.isArray(F.rows) || !Number.isSafeInteger(F.total) || F.total < 0)
            throw Error("Invalid page");
          b.value = F, n("loaded", F.total);
        } catch (F) {
          E.signal.aborted || (U.value = !0, n("load-error", F));
        } finally {
          E.signal.aborted || (A.value = !1);
        }
      },
      { immediate: !0 }
    );
    function H() {
      k.value++, n("retry");
    }
    const x = te(() => new Set(i.value)), w = te(
      () => _.value.filter((Q) => x.value.has(N(Q))).length
    );
    function C(Q) {
      const G = new Set(i.value);
      for (const R of _.value)
        Q ? G.add(N(R)) : G.delete(N(R));
      i.value = [...G];
    }
    function $(Q, G) {
      const R = N(Q);
      i.value = s.value.selection === "single" ? [R] : G ? [...i.value, R] : i.value.filter((Ie) => Ie !== R);
    }
    function ne(Q) {
      y.value.has(Q) ? y.value.delete(Q) : y.value.add(Q);
    }
    const Re = te(
      () => l.storageKey && s.value.persist ? "ck:table:1:" + l.storageKey : null
    ), Me = T(!0);
    function Le() {
      try {
        return Re.value ? JSON.parse(localStorage.getItem(Re.value)) : null;
      } catch {
        return Me.value = !1, null;
      }
    }
    const Fe = Le();
    l.sizes.includes(Fe == null ? void 0 : Fe.size) && (f.value = Fe.size);
    const Ue = T(ga(l.columns, Fe));
    Ke(Re, () => {
      Me.value = !0;
      const Q = Le();
      Ue.value = ga(l.columns, Q), f.value = l.sizes.includes(Q == null ? void 0 : Q.size) ? Q.size : l.sizes[0];
    }), Ke(
      () => l.columns,
      (Q) => Ue.value = ga(Q, Ue.value)
    );
    const at = T(!1);
    Ke(
      [Ue, f, at],
      ([Q, G, R]) => {
        if (Re.value && !R)
          try {
            localStorage.setItem(Re.value, JSON.stringify({ ...Q, size: G })), Me.value = !0;
          } catch {
            Me.value = !1;
          }
      },
      { deep: !0 }
    );
    const ge = te(
      () => ["density", "hide", "reorder", "pin"].some((Q) => s.value[Q])
    ), X = te(() => new Map(l.columns.map((Q) => [Q.key, Q]))), de = te(() => s.value.pin ? Ue.value.pin : null), I = te(() => (s.value.reorder ? Ue.value.order : [...X.value.keys()]).filter((G) => !s.value.hide || !Ue.value.hidden.includes(G)).map((G) => X.value.get(G)).sort((G, R) => +(R.key === de.value) - +(G.key === de.value))), O = te(
      () => +!!s.value.selection + +!!s.value.details + +!!s.value.actions
    );
    function B(Q, G) {
      const R = Ue.value.order;
      R.splice(Q + G, 0, ...R.splice(Q, 1));
    }
    function le(Q) {
      return s.value.resize ? Ue.value.widths[Q.key] : Q.width || 150;
    }
    function Y(Q, G) {
      Ue.value.widths[Q.key] = Math.max(100, Math.min(600, G));
    }
    function ee(Q) {
      return getComputedStyle(Q).direction === "rtl";
    }
    function fe(Q, G) {
      const R = Q.currentTarget, Ie = ee(R) ? -1 : 1, Pe = le(G), ut = Q.clientX;
      R.setPointerCapture(Q.pointerId), at.value = !0, R.onpointermove = (E) => Y(G, Pe + Ie * (E.clientX - ut)), R.onlostpointercapture = () => {
        R.onpointermove = null, at.value = !1;
      };
    }
    function re(Q) {
      return J.value.sort.find((G) => G.key === Q.key);
    }
    function ue(Q, G) {
      g.value = oc(
        g.value,
        Q.key,
        s.value.multiSort && (G.shiftKey || o.value)
      );
    }
    function ae() {
      const Q = uc(
        l.loadPage ? _.value : ye.value,
        I.value.filter((R) => R.exportable !== !1)
      ), G = document.createElement("a");
      G.href = URL.createObjectURL(
        new Blob([Q], { type: "text/csv;charset=utf-8" })
      ), G.download = l.title + ".csv", G.click(), setTimeout(() => URL.revokeObjectURL(G.href), 1e3);
    }
    const xe = T(), pe = T(!1), Se = T(""), we = T(!1), Ee = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, We = te(
      () => l.views.includes(Se.value) ? Se.value : pe.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let Ae;
    Vt(() => {
      l.views.length > 1 && (Ae = new ResizeObserver(
        ([Q]) => pe.value = Q.contentRect.width < 580
      ), Ae.observe(xe.value));
    }), Ft(() => Ae == null ? void 0 : Ae.disconnect());
    const ft = te(() => l.imageKey && s.value.images !== !1), Qe = T("");
    return (Q, G) => (u(), m("section", {
      ref_key: "host",
      ref: xe,
      class: nt(["dt", { "dt-more": we.value }]),
      "data-view": We.value,
      "data-density": s.value.density ? Ue.value.density : "normal"
    }, [
      v("div", Yc, [
        v("h2", null, [
          W(c(e.title) + " ", 1),
          v("small", null, c(L(oe.value)), 1)
        ]),
        e.views.length > 1 ? (u(), m("div", Qc, [
          (u(!0), m(q, null, ie(e.views, (R) => (u(), m("button", {
            type: "button",
            key: R,
            title: Ee[R][0],
            "aria-label": Ee[R][0],
            "aria-pressed": We.value === R,
            onClick: (Ie) => Se.value = R
          }, [
            j(Be, {
              name: Ee[R][1],
              size: 17
            }, null, 8, ["name"]),
            v("span", null, c(Ee[R][0]), 1)
          ], 8, Zc))), 128))
        ])) : P("", !0),
        $t(Q.$slots, "toolbar")
      ]),
      s.value.search || s.value.filters || ge.value || s.value.csv || s.value.multiSort && s.value.sort ? (u(), m("div", _c, [
        s.value.search ? (u(), ce(cc, {
          key: 0,
          delay: e.delay,
          modelValue: h.value,
          "onUpdate:modelValue": G[0] || (G[0] = (R) => h.value = R),
          label: "جست‌وجو در " + e.title
        }, {
          default: se(() => [
            j(Be, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["delay", "modelValue", "label"])) : P("", !0),
        s.value.filters ? (u(), ce(lt, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": V.value,
          onClick: G[1] || (G[1] = (R) => {
            V.value = !V.value, S.value = !1, we.value = !1;
          })
        }, {
          default: se(() => [
            j(Be, {
              name: "funnel",
              size: 16
            }),
            G[19] || (G[19] = W("فیلتر ", -1)),
            Object.keys(p.value).length ? (u(), m("span", ef, c(L(Object.keys(p.value).length)), 1)) : P("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : P("", !0),
        ge.value || s.value.csv || s.value.sort && s.value.multiSort ? (u(), m("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": we.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: G[2] || (G[2] = (R) => {
            we.value = !we.value, S.value = !1, V.value = !1;
          })
        }, [
          j(Be, { name: "ellipsis" })
        ], 8, tf)) : P("", !0),
        s.value.sort && s.value.multiSort ? ke((u(), ce(lt, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": o.value,
          size: "sm",
          variant: o.value ? "soft" : "outline",
          onClick: G[3] || (G[3] = (R) => o.value = !o.value)
        }, {
          default: se(() => [
            j(Be, {
              name: "list-filter",
              size: 16
            }),
            G[20] || (G[20] = W("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [$l, we.value]
        ]) : P("", !0),
        ge.value ? ke((u(), ce(lt, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": S.value,
          onClick: G[4] || (G[4] = (R) => {
            S.value = !S.value, V.value = !1;
          })
        }, {
          default: se(() => [
            j(Be, {
              name: "sliders-horizontal",
              size: 16
            }),
            G[21] || (G[21] = W("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [$l, we.value]
        ]) : P("", !0),
        s.value.csv ? ke((u(), ce(lt, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: D.value || !!M.value || !_.value.length,
          onClick: ae
        }, {
          default: se(() => [
            j(Be, {
              name: "download",
              size: 16
            }),
            W(c(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [$l, we.value]
        ]) : P("", !0)
      ])) : P("", !0),
      s.value.filters ? (u(), ce(Gc, {
        key: 1,
        modelValue: V.value,
        "onUpdate:modelValue": G[5] || (G[5] = (R) => V.value = R),
        columns: Z.value,
        filters: p.value,
        onApply: G[6] || (G[6] = (R) => p.value = R)
      }, null, 8, ["modelValue", "columns", "filters"])) : P("", !0),
      S.value ? (u(), m("div", lf, [
        v("div", af, [
          s.value.density ? (u(), m("label", nf, [
            G[23] || (G[23] = W("تراکم ردیف‌ها ", -1)),
            j(Ze, null, {
              default: se(() => [
                ke(v("select", {
                  "onUpdate:modelValue": G[7] || (G[7] = (R) => Ue.value.density = R)
                }, [...G[22] || (G[22] = [
                  v("option", { value: "compact" }, "فشرده", -1),
                  v("option", { value: "normal" }, "معمولی", -1),
                  v("option", { value: "comfortable" }, "باز", -1)
                ])], 512), [
                  [it, Ue.value.density]
                ])
              ]),
              _: 1
            })
          ])) : P("", !0),
          s.value.pin ? (u(), m("p", sf, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : P("", !0),
          (u(!0), m(q, null, ie(Ue.value.order, (R, Ie) => {
            var Pe, ut;
            return u(), m("div", {
              class: "dt-config",
              key: R
            }, [
              v("label", null, [
                s.value.hide ? (u(), m("input", {
                  key: 0,
                  type: "checkbox",
                  checked: !Ue.value.hidden.includes(R),
                  disabled: I.value.length === 1 && I.value[0].key === R,
                  onChange: (E) => Ue.value.hidden = E.target.checked ? Ue.value.hidden.filter((F) => F !== R) : [...Ue.value.hidden, R]
                }, null, 40, of)) : P("", !0),
                W(c((Pe = X.value.get(R)) == null ? void 0 : Pe.label), 1)
              ]),
              s.value.pin ? (u(), m("button", {
                key: 0,
                type: "button",
                "aria-pressed": Ue.value.pin === R,
                "aria-label": "ثابت کردن " + ((ut = X.value.get(R)) == null ? void 0 : ut.label),
                onClick: (E) => Ue.value.pin = Ue.value.pin === R ? null : R
              }, c(Ue.value.pin === R ? "آزاد" : "ثابت"), 9, uf)) : P("", !0),
              s.value.reorder ? (u(), m(q, { key: 1 }, [
                v("button", {
                  type: "button",
                  disabled: Ie === 0,
                  "aria-label": "بالا " + R,
                  onClick: (E) => B(Ie, -1)
                }, " ↑", 8, rf),
                v("button", {
                  type: "button",
                  disabled: Ie === Ue.value.order.length - 1,
                  "aria-label": "پایین " + R,
                  onClick: (E) => B(Ie, 1)
                }, " ↓ ", 8, df)
              ], 64)) : P("", !0)
            ]);
          }), 128)),
          Me.value ? P("", !0) : (u(), m("p", cf, "ذخیرهٔ محلی در دسترس نیست.")),
          j(lt, {
            variant: "outline",
            onClick: G[8] || (G[8] = (R) => {
              Ue.value = z(ga)(l.columns), f.value = e.sizes[0];
            })
          }, {
            default: se(() => [...G[24] || (G[24] = [
              W("بازنشانی نمایش", -1)
            ])]),
            _: 1
          }),
          j(lt, {
            onClick: G[9] || (G[9] = (R) => S.value = !1)
          }, {
            default: se(() => [...G[25] || (G[25] = [
              W("پایان", -1)
            ])]),
            _: 1
          })
        ])
      ])) : P("", !0),
      Object.keys(J.value.filters).length ? (u(), m("div", ff, [
        (u(!0), m(q, null, ie(Object.keys(J.value.filters), (R) => {
          var Ie;
          return u(), m("button", {
            type: "button",
            class: "pill",
            key: R,
            onClick: (Pe) => delete p.value[R]
          }, c((Ie = X.value.get(R)) == null ? void 0 : Ie.label) + " × ", 9, vf);
        }), 128))
      ])) : P("", !0),
      i.value.length && s.value.selection ? (u(), m("div", mf, [
        v("strong", null, c(L(i.value.length)) + " انتخاب", 1),
        s.value.bulk && !D.value && !M.value ? $t(Q.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : P("", !0),
        v("button", {
          type: "button",
          onClick: G[10] || (G[10] = (R) => i.value = [])
        }, "لغو انتخاب")
      ])) : P("", !0),
      We.value !== "table" ? (u(), m("div", hf, [
        s.value.selection === "multiple" ? (u(), m("label", pf, [
          v("input", {
            type: "checkbox",
            disabled: D.value || !!M.value || !_.value.length,
            checked: !!_.value.length && w.value === _.value.length,
            indeterminate: w.value > 0 && w.value < _.value.length,
            onChange: G[11] || (G[11] = (R) => C(R.target.checked))
          }, null, 40, yf),
          G[26] || (G[26] = W(" انتخاب صفحه", -1))
        ])) : P("", !0),
        s.value.sort ? (u(), ce(Ze, { key: 1 }, {
          default: se(() => [
            ke(v("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": G[12] || (G[12] = (R) => Qe.value = R),
              onChange: G[13] || (G[13] = (R) => {
                Qe.value ? ue(X.value.get(Qe.value), R) : g.value = [], Qe.value = "";
              })
            }, [
              G[27] || (G[27] = v("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (u(!0), m(q, null, ie(I.value.filter((R) => R.sortable !== !1), (R) => (u(), m("option", {
                key: R.key,
                value: R.key
              }, c(R.label) + " " + c(re(R) ? re(R).desc ? "↓" : "↑" : ""), 9, gf))), 128))
            ], 544), [
              [it, Qe.value]
            ])
          ]),
          _: 1
        })) : P("", !0),
        (u(!0), m(q, null, ie(J.value.sort, (R) => (u(), m("button", {
          key: R.key,
          type: "button",
          class: "pill",
          onClick: (Ie) => ue(X.value.get(R.key), Ie)
        }, c(X.value.get(R.key).label) + " " + c(R.desc ? "↓" : "↑"), 9, bf))), 128)),
        J.value.sort.length ? (u(), m("button", {
          key: 2,
          type: "button",
          onClick: G[14] || (G[14] = (R) => g.value = [])
        }, " پاک کردن ترتیب ")) : P("", !0)
      ])) : P("", !0),
      We.value !== "table" && !D.value && !M.value && _.value.length ? (u(), m("div", kf, [
        (u(!0), m(q, null, ie(_.value, (R) => (u(), m("article", {
          onClick: (Ie) => a(Ie, R),
          key: N(R),
          class: nt({ "dt-chosen": x.value.has(N(R)) })
        }, [
          v("div", Cf, [
            s.value.selection ? (u(), m("input", {
              key: 0,
              type: s.value.selection === "single" ? "radio" : "checkbox",
              name: z(d),
              "aria-label": "انتخاب " + N(R),
              checked: x.value.has(N(R)),
              onChange: (Ie) => $(R, Ie.target.checked)
            }, null, 40, $f)) : P("", !0),
            ft.value ? (u(), ce(Qi, {
              key: 1,
              src: R[e.imageKey],
              alt: R[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : P("", !0),
            v("div", Sf, [
              $t(Q.$slots, "heading", { row: R }, () => [
                v("bdi", null, c(R[I.value[0].key]), 1)
              ])
            ]),
            s.value.actions ? $t(Q.$slots, "actions", {
              key: 2,
              row: R
            }) : P("", !0)
          ]),
          v("dl", null, [
            (u(!0), m(q, null, ie(I.value.slice(1), (Ie) => (u(), m("div", {
              key: Ie.key
            }, [
              v("dt", null, c(Ie.label), 1),
              v("dd", null, [
                $t(Q.$slots, "cell-" + Ie.key, {
                  row: R,
                  value: R[Ie.key]
                }, () => [
                  v("bdi", null, c(Ie.format ? Ie.format(R[Ie.key]) : R[Ie.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          s.value.details ? (u(), m("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": y.value.has(N(R)),
            onClick: (Ie) => ne(N(R))
          }, [
            W(c(y.value.has(N(R)) ? "بستن جزئیات" : "جزئیات"), 1),
            j(Be, {
              name: "chevron-down",
              size: 15
            })
          ], 8, xf)) : P("", !0),
          s.value.details && y.value.has(N(R)) ? (u(), m("div", Vf, [
            $t(Q.$slots, "details", { row: R })
          ])) : P("", !0)
        ], 10, wf))), 128))
      ])) : P("", !0),
      We.value === "table" ? (u(), m("div", {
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
            width: I.value.reduce((R, Ie) => R + le(Ie), O.value * 48 + (s.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          v("colgroup", null, [
            s.value.selection ? (u(), m("col", Tf)) : P("", !0),
            s.value.details ? (u(), m("col", Af)) : P("", !0),
            (u(!0), m(q, null, ie(I.value, (R) => (u(), m("col", {
              key: R.key,
              style: rl({ width: le(R) + "px" })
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
                  disabled: D.value || !!M.value || !_.value.length,
                  checked: !!_.value.length && w.value === _.value.length,
                  indeterminate: w.value > 0 && w.value < _.value.length,
                  onChange: G[15] || (G[15] = (R) => C(R.target.checked))
                }, null, 40, Ef)) : (u(), m("span", Of, "انتخاب"))
              ])) : P("", !0),
              s.value.details ? (u(), m("th", Rf, [...G[28] || (G[28] = [
                v("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : P("", !0),
              (u(!0), m(q, null, ie(I.value, (R) => {
                var Ie;
                return u(), m("th", {
                  key: R.key,
                  scope: "col",
                  class: nt({ "dt-pin": de.value === R.key }),
                  "aria-sort": re(R) && ((Ie = J.value.sort[0]) == null ? void 0 : Ie.key) === R.key ? re(R).desc ? "descending" : "ascending" : void 0
                }, [
                  s.value.sort && R.sortable !== !1 ? (u(), m("button", {
                    key: 0,
                    type: "button",
                    onClick: (Pe) => ue(R, Pe),
                    title: s.value.multiSort ? "با Shift چند ستون را مرتب کنید" : R.label
                  }, [
                    W(c(R.label) + " ", 1),
                    v("span", null, c(re(R) ? re(R).desc ? "↓" : "↑" : "") + c(re(R) && g.value.length > 1 ? L(g.value.indexOf(re(R)) + 1) : ""), 1)
                  ], 8, Nf)) : (u(), m(q, { key: 1 }, [
                    W(c(R.label), 1)
                  ], 64)),
                  s.value.resize && R.resizable !== !1 ? (u(), m("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + R.label,
                    "aria-valuenow": le(R),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: De((Pe) => fe(Pe, R), ["prevent"]),
                    onKeydown: [
                      Gt(De((Pe) => Y(R, le(R) + (ee(Pe.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      Gt(De((Pe) => Y(R, le(R) + (ee(Pe.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, jf)) : P("", !0)
                ], 10, Mf);
              }), 128)),
              s.value.actions ? (u(), m("th", Df, [...G[29] || (G[29] = [
                v("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : P("", !0)
            ])
          ]),
          !D.value && !M.value ? (u(), m("tbody", Lf, [
            (u(!0), m(q, null, ie(_.value, (R) => (u(), m(q, {
              key: N(R)
            }, [
              v("tr", {
                onClick: (Ie) => a(Ie, R),
                class: nt({ "dt-chosen": x.value.has(N(R)) })
              }, [
                s.value.selection ? (u(), m("td", Ff, [
                  v("input", {
                    type: s.value.selection === "single" ? "radio" : "checkbox",
                    name: z(d),
                    "aria-label": "انتخاب " + N(R),
                    checked: x.value.has(N(R)),
                    onChange: (Ie) => $(R, Ie.target.checked)
                  }, null, 40, Bf)
                ])) : P("", !0),
                s.value.details ? (u(), m("td", zf, [
                  v("button", {
                    type: "button",
                    "aria-label": "جزئیات " + N(R),
                    "aria-expanded": y.value.has(N(R)),
                    onClick: (Ie) => ne(N(R))
                  }, [
                    j(Be, {
                      name: y.value.has(N(R)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, Wf)
                ])) : P("", !0),
                (u(!0), m(q, null, ie(I.value, (Ie) => (u(), m("td", {
                  key: Ie.key,
                  class: nt({ "dt-pin": de.value === Ie.key })
                }, [
                  ft.value && Ie.key === I.value[0].key ? (u(), ce(Qi, {
                    key: 0,
                    src: R[e.imageKey],
                    alt: R[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : P("", !0),
                  $t(Q.$slots, "cell-" + Ie.key, {
                    row: R,
                    value: R[Ie.key]
                  }, () => [
                    v("bdi", null, c(Ie.format ? Ie.format(R[Ie.key]) : R[Ie.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                s.value.actions ? (u(), m("td", Hf, [
                  v("div", Kf, [
                    $t(Q.$slots, "actions", { row: R })
                  ])
                ])) : P("", !0)
              ], 10, qf),
              s.value.details && y.value.has(N(R)) ? (u(), m("tr", Jf, [
                v("td", {
                  colspan: I.value.length + O.value
                }, [
                  $t(Q.$slots, "details", { row: R })
                ], 8, Gf)
              ])) : P("", !0)
            ], 64))), 128))
          ])) : P("", !0)
        ], 14, Pf)
      ], 8, If)) : P("", !0),
      D.value ? (u(), m("div", Xf, [
        j(z(Nn), { skeleton: "" }),
        j(z(Nn))
      ])) : M.value ? (u(), m("div", Yf, [
        j(z(Vl), { tone: "danger" }, {
          default: se(() => [
            W(c(M.value), 1)
          ]),
          _: 1
        }),
        j(lt, {
          size: "sm",
          onClick: H
        }, {
          default: se(() => [...G[30] || (G[30] = [
            W("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : _.value.length ? P("", !0) : (u(), m("div", Qf, [
        j(z(ri), { title: "نتیجه‌ای پیدا نشد" }, {
          default: se(() => [
            h.value || Object.keys(J.value.filters).length ? (u(), ce(lt, {
              key: 0,
              variant: "soft",
              onClick: G[16] || (G[16] = (R) => {
                p.value = {}, h.value = "";
              })
            }, {
              default: se(() => [...G[31] || (G[31] = [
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
          G[32] || (G[32] = W("ردیف ", -1)),
          j(Ze, null, {
            default: se(() => [
              ke(v("select", {
                "onUpdate:modelValue": G[17] || (G[17] = (R) => f.value = R),
                "aria-label": "تعداد ردیف"
              }, [
                (u(!0), m(q, null, ie(he.value, (R) => (u(), m("option", {
                  key: R,
                  value: R
                }, c(L(R)), 9, ev))), 128))
              ], 512), [
                [it, f.value]
              ])
            ]),
            _: 1
          })
        ])) : P("", !0),
        v("span", tv, c(L(oe.value ? (r.value - 1) * f.value + 1 : 0)) + " تا " + c(L(Math.min(r.value * f.value, oe.value))) + " از " + c(L(oe.value)), 1),
        K.value > 1 ? (u(), ce(z(fa), {
          key: 1,
          total: K.value,
          modelValue: r.value,
          "onUpdate:modelValue": G[18] || (G[18] = (R) => r.value = R),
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
        }, c(s.name), 9, lv)
      ]),
      "cell-name": se(({ row: s }) => [
        v("strong", {
          "data-module-id": s.id,
          id: l ? void 0 : s.id
        }, c(s.name), 9, av)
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
        }, c(o.text), 9, nv))), 128)),
        s.controls.length ? P("", !0) : (u(), m("span", iv, "—"))
      ]),
      "cell-docs": se(({ row: s }) => [
        (u(!0), m(q, null, ie(s.references, (o) => (u(), m("a", {
          key: o.href,
          href: o.href
        }, c(o.text), 9, sv))), 128))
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
  const { file: i, params: s, id: o } = t, d = (h, p = 0, g) => l("?" + new URLSearchParams({ ...s, upload: o, total: String(i.size), part: h, offset: String(p) }), "POST", g);
  if (a) {
    await d("cancel"), e && await hl(e, null);
    return;
  }
  let { offset: r } = await Ba(() => d("status"));
  for (n(r); r < i.size; ) {
    const h = i.slice(r, r + 1048576), p = await Ba(() => d("append", r, h));
    if (p.offset !== r + h.size) throw Error();
    r = p.offset, n(r);
  }
  const f = await d("finish");
  return e && await hl(e, null), f;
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
    const s = new URLSearchParams({ id: t, name: a.name }), d = "media:" + (await Ba(() => Je(e + "/tickets/upload?" + s, "post", a))).id;
    es.set(a, { ticket: t, key: d }), n.push(d);
  }
  return n;
}
function Eo(e) {
  return (e.attachments || [e.attachment]).filter((t) => t == null ? void 0 : t.startsWith("media:"));
}
const Dn = /* @__PURE__ */ new WeakMap(), Oo = (e) => (t, l, n) => Je(e + "/tickets/upload" + t, l, n ? new File([n], "chunk") : void 0);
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
  const { key: i } = await di(!1, t), s = l.map((f) => {
    const h = Dn.get(f);
    if ((h == null ? void 0 : h.params.id) === t) return h;
    const p = { file: f, params: { id: t, name: f.name }, id: crypto.randomUUID() };
    return Dn.set(f, p), p;
  }), o = () => hl(i, { at: Date.now(), jobs: s, text: n });
  await o();
  const d = s.reduce((f, h) => f + h.file.size, 0);
  let r = 0;
  for (const f of s) {
    if (!f.asset) {
      const h = await za(null, f, Oo(e), (p) => a(r + p, d));
      f.asset = "media:" + h.id, await o();
    }
    r += f.file.size;
  }
  return { attachments: s.map((f) => f.asset), clear: () => hl(i, null) };
}
const fv = { class: "wide wallet-order" }, vv = { class: "op-fields" }, mv = { key: 0 }, hv = {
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
    const t = yt(e, "modelValue"), l = T(""), n = T(""), a = T("");
    return Ke([l, () => t.value.amount], ([i]) => {
      t.value.topUpIntentId = crypto.randomUUID();
      const s = i.trim().replace(/[۰-۹٠-٩]/g, (o) => o.charCodeAt(0) & 15);
      t.value.phoneNumber !== s && (t.value.phoneNumber = s, t.value.userId = "", n.value = a.value = "");
    }), Ke(l, (i, s, o) => {
      const d = t.value.phoneNumber;
      let r = !1;
      const f = setTimeout(async () => {
        if (/^09\d{9}$/.test(d))
          try {
            const h = await Je("/v1/api/Customer/ByPhone/" + d);
            if (r) return;
            if (!(h != null && h.id)) throw Error();
            t.value.userId = h.id, n.value = [h.companyName, h.firstName, h.lastName].filter(Boolean).join(" ") || d;
          } catch {
            r || (a.value = e.t("مشتری پیدا نشد یا اجازهٔ مشاهده ندارید.", "Customer unavailable or access denied."));
          }
      }, 300);
      o(() => {
        r = !0, clearTimeout(f);
      });
    }), (i, s) => (u(), m("div", fv, [
      v("p", null, c(e.t("فقط سفارش شارژ ثبت می‌شود. اعتبار کیف پول پس از پرداخت موفق تغییر می‌کند.", "Creates a top-up order only. Credit requires successful payment.")), 1),
      v("div", vv, [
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
      n.value ? (u(), m("strong", mv, c(n.value) + " · " + c(Number(t.value.amount || 0).toLocaleString(e.t("fa", "en"))) + " " + c(e.t("ریال", "IRR")), 1)) : P("", !0),
      a.value ? (u(), m("small", hv, c(a.value), 1)) : P("", !0)
    ]));
  }
}, yv = ["data-relation"], gv = { key: 1 }, bv = ["required"], Ia = {
  __name: "RelationPicker",
  props: /* @__PURE__ */ ct(["field", "kind", "label", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = yt(e, "modelValue"), n = ["Customer", "RealCustomer", "LegalCustomer"].includes(t.kind), a = "/v1/api/" + t.kind, i = t.kind.startsWith("referrer"), s = T([]), o = T(!1), d = T(!1), r = T(1), f = T(1), h = T("");
    let p, g = 0;
    function y(b) {
      var U, k, D, M, L;
      if (["Address", "Phone", "Price"].includes(t.kind)) {
        const N = t.kind === "Address" ? [b.title, (U = b.city) == null ? void 0 : U.name, b.address] : t.kind === "Phone" ? [b.title, b.number] : [(k = b.item) == null ? void 0 : k.title, (D = b.item) == null ? void 0 : D.code, (M = b.saleType) == null ? void 0 : M.title, b.fee, (L = b.currency) == null ? void 0 : L.title];
        return { value: b.id, label: N.filter((Z) => Z != null && Z !== "").join(" · ") || t.t("بدون عنوان", "Untitled") };
      }
      if (["Payment", "Order", "Invoice"].includes(t.kind)) {
        const N = new Date(b.date || b.createdAt), Z = Number.isNaN(N.valueOf()) ? "" : N.toLocaleDateString(t.t("fa-IR", "en")), J = Number(b.amount ?? b.netPrice ?? b.totalAmount), he = b.number || b.providerTrackingCode || b.providerPaymentId || String(b.id).slice(-8);
        return { value: b.id, label: [he, b.provider, Z, Number.isFinite(J) ? J.toLocaleString(t.t("fa", "en")) : ""].filter(Boolean).join(" · ") };
      }
      const A = i ? b.displayName || b.name : n ? [b.firstName, b.lastName, b.companyName].filter(Boolean).join(" ") : b.title || b.name;
      return { value: b.id, label: [A, b.code, n && (b.phoneNumber || b.phone)].filter(Boolean).join(" · ") || t.t("بدون عنوان", "Untitled"), keywords: b.barcode || "" };
    }
    function S(b = "", A = 1) {
      h.value = b, b = b.trim().replace(/[۰-۹٠-٩]/g, (D) => D.charCodeAt(0) & 15), clearTimeout(p);
      const U = ++g, k = l.value;
      p = setTimeout(async () => {
        d.value = !0;
        try {
          const D = !b || !n && t.kind !== "Item" ? [""] : n ? /^\d/.test(b) ? ["phone", "code"] : t.kind === "RealCustomer" ? ["firstName", "lastName"] : t.kind === "LegalCustomer" ? ["companyName", "title"] : ["firstName", "lastName", "companyName"] : ["title", "code", "barcode"], M = await Promise.all(D.map((Z) => Je(a + (i ? "/search" : "/Paged") + "?pageSize=100" + (t.kind === "Item" ? "&includeInactive=true" : "") + "&pageNumber=" + A + (Z ? "&" + Z + "=" + encodeURIComponent(b) : "")))), L = new Map(M.flatMap((Z) => Z.items || []).map((Z) => [Z.id, y(Z)])), N = Math.max(1, ...M.map((Z) => Math.ceil(Z.totalCount / (Z.pageSize || 100)) || 1));
          if (k && !L.has(k)) {
            const Z = s.value.find((J) => J.value === k);
            L.set(k, Z || (i ? { value: k, label: t.t("انتخاب قبلی", "Previous selection") } : y(await Je(a + "/" + encodeURIComponent(k)))));
          }
          U === g && (r.value = A, f.value = N, s.value = [...L.values()], o.value = !1);
        } catch {
          U === g && (o.value = !0);
        } finally {
          U === g && (d.value = !1);
        }
      }, b ? 260 : 0);
    }
    function V(b) {
      (n || t.kind === "Item") && S(b);
    }
    return Ke(l, () => {
      (!s.value.length || l.value && !s.value.some((b) => b.value === l.value)) && S();
    }, { immediate: !0 }), Ft(() => {
      clearTimeout(p), g++;
    }), (b, A) => o.value ? (u(), m("label", gv, [
      W(c(e.label), 1),
      ke(v("input", {
        "onUpdate:modelValue": A[2] || (A[2] = (U) => l.value = U),
        required: e.required,
        dir: "ltr"
      }, null, 8, bv), [
        [He, l.value]
      ]),
      v("small", null, c(e.t("فهرست در دسترس نیست. شناسه را وارد کنید.", "List unavailable. Enter the ID.")), 1)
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
        loading: d.value,
        required: e.required,
        searchable: "",
        clearable: "",
        placeholder: z(n) || e.kind === "Item" ? e.t("جست‌وجو با نام یا کد", "Search by name or code") : e.t("جست‌وجو در این صفحه", "Filter this page"),
        onSearch: V
      }, null, 8, ["modelValue", "label", "options", "loading", "required", "placeholder"]),
      f.value > 1 ? (u(), ce(z(fa), {
        key: 0,
        "model-value": r.value,
        total: f.value,
        label: e.label,
        locale: e.t("fa", "en"),
        "onUpdate:modelValue": A[1] || (A[1] = (U) => S(h.value, U))
      }, null, 8, ["model-value", "total", "label", "locale"])) : P("", !0)
    ], 8, yv));
  }
}, kv = {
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
    const t = e, l = yt(e, "modelValue"), n = T([]), a = T(!1), i = T(!1);
    return Ke(() => t.customer, async (s, o, d) => {
      let r = !1;
      if (d(() => {
        r = !0;
      }), o && o !== s && (l.value = ""), n.value = [], i.value = a.value = !1, !!s) {
        a.value = !0;
        try {
          const f = await Je("/v1/api/Customer/" + encodeURIComponent(s));
          if (r) return;
          n.value = (f.addresses || []).map((h) => {
            var p;
            return { value: h.id, label: [h.title, (p = h.city) == null ? void 0 : p.name, h.address].filter(Boolean).join(" · ") };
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
      i.value ? (u(), m("small", kv, c(e.t("نشانی‌ها دریافت نشدند.", "Could not load addresses.")), 1)) : P("", !0)
    ]));
  }
}, wv = { class: "invoice-editor wide" }, Cv = { class: "op-fields" }, $v = ["min", "required", "name", "onUpdate:modelValue"], Sv = { class: "wide" }, xv = { class: "op-fields" }, Vv = ["onUpdate:modelValue"], Iv = ["onUpdate:modelValue"], Pv = ["onClick"], Tv = { class: "invoice-totals" }, Av = {
  key: 0,
  role: "alert"
}, Uv = {
  __name: "InvoiceEditor",
  props: /* @__PURE__ */ ct(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var d;
    const t = yt(e, "modelValue"), l = () => ({ quantity: 1, fee: 0, discount: 0 });
    (d = t.value.items) != null && d.length || (t.value.items = [l()]);
    const n = ["quantity", "fee", "discount", "tax", "duty", "addition"], a = ["price", "discount", "tax", "duty", "addition", "netPrice"], i = (r) => new Intl.NumberFormat(e.t("fa", "en"), { maximumFractionDigits: 6 }).format(r), s = (r) => Number(r.toFixed(6)), o = te(() => t.value.items.some((r) => r.netPrice < 0 || !Number.isSafeInteger(Math.trunc(r.price)) || !Number.isSafeInteger(Math.trunc(r.netPrice))) || !Number.isSafeInteger(Math.trunc(t.value.netPrice)));
    return Ke(() => t.value.items, (r) => {
      for (const f of r)
        f.price = s((f.quantity || 0) * (f.fee || 0)), f.netPrice = s(f.price - (f.discount || 0) + (f.tax || 0) + (f.duty || 0) + (f.addition || 0));
      for (const f of a) t.value[f] = s(r.reduce((h, p) => h + (p[f] || 0), 0));
    }, { deep: !0, immediate: !0 }), (r, f) => (u(), m("div", wv, [
      v("div", Cv, [
        (u(), m(q, null, ie([["customerId", "Customer"], ["currencyId", "Currency"], ["saleTypeId", "SaleType"]], ([h, p]) => j(Ia, {
          key: h,
          kind: p,
          field: h,
          t: e.t,
          label: h === "customerId" ? e.t("خریدار", "Buyer") : z(Ut)(h, e.t),
          required: "",
          modelValue: t.value[h],
          "onUpdate:modelValue": (g) => t.value[h] = g
        }, null, 8, ["kind", "field", "t", "label", "modelValue", "onUpdate:modelValue"])), 64)),
        j(Ro, {
          customer: t.value.customerId,
          modelValue: t.value.addressId,
          "onUpdate:modelValue": f[0] || (f[0] = (h) => t.value.addressId = h),
          t: e.t
        }, null, 8, ["customer", "modelValue", "t"])
      ]),
      (u(!0), m(q, null, ie(t.value.items, (h, p) => (u(), m("fieldset", {
        key: p,
        class: "op-fields nested-row"
      }, [
        v("legend", null, c(e.t("قلم", "Line")) + " " + c(i(p + 1)), 1),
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
          W(c(z(Ut)(g, e.t)), 1),
          ke(v("input", {
            type: "number",
            step: "0.000001",
            min: g === "quantity" ? 1e-6 : 0,
            required: ["quantity", "fee"].includes(g),
            name: g,
            "onUpdate:modelValue": (y) => h[g] = y
          }, null, 8, $v), [
            [
              He,
              h[g],
              void 0,
              { number: !0 }
            ]
          ])
        ])), 64)),
        v("details", Sv, [
          v("summary", null, c(e.t("انبار، ردیابی و تعداد دوم", "Stock, tracing and secondary quantity")), 1),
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
              W(c(z(Ut)("tracingId", e.t)), 1),
              ke(v("input", {
                "onUpdate:modelValue": (g) => h.tracingId = g
              }, null, 8, Vv), [
                [He, h.tracingId]
              ])
            ]),
            v("label", null, [
              W(c(z(Ut)("secondaryQuantity", e.t)), 1),
              ke(v("input", {
                type: "number",
                min: "0",
                step: "any",
                "onUpdate:modelValue": (g) => h.secondaryQuantity = g
              }, null, 8, Iv), [
                [
                  He,
                  h.secondaryQuantity,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ])
        ]),
        v("output", null, c(e.t("خالص", "Net")) + " · " + c(i(h.netPrice)), 1),
        t.value.items.length > 1 ? (u(), m("button", {
          key: 0,
          type: "button",
          class: "link",
          onClick: (g) => t.value.items.splice(p, 1)
        }, c(e.t("حذف ردیف", "Remove line")), 9, Pv)) : P("", !0)
      ]))), 128)),
      v("button", {
        type: "button",
        class: "link",
        onClick: f[1] || (f[1] = (h) => t.value.items.push(l()))
      }, c(e.t("افزودن ردیف", "Add line")), 1),
      v("div", Tv, [
        (u(), m(q, null, ie(a, (h) => v("span", { key: h }, c(z(Ut)(h, e.t)) + " · " + c(i(t.value[h])), 1)), 64))
      ]),
      o.value ? (u(), m("p", Av, c(e.t("مبالغ یا تخفیف ردیف را بررسی کنید.", "Check amounts and discounts.")), 1)) : P("", !0)
    ]));
  }
}, Ev = { class: "commerce-doc" }, Ov = { class: "paper-title" }, Rv = { key: 0 }, Mv = ["disabled"], Nv = {
  key: 0,
  role: "alert"
}, jv = { class: "paper-meta" }, Dv = { key: 0 }, Lv = { key: 0 }, qv = { scope: "row" }, Fv = { key: 0 }, Bv = { key: 1 }, zv = ["data-label"], Wv = { key: 0 }, Hv = { class: "paper-foot" }, Kv = { class: "paper-note" }, Jv = { key: 0 }, Gv = { key: 1 }, Xv = { class: "paper-sign" }, Yv = {
  __name: "CommerceDocument",
  props: ["record", "module", "t"],
  setup(e) {
    const t = e, l = t.t("fa-IR", "en"), n = new Intl.NumberFormat(l, { maximumFractionDigits: 12 }), a = (M) => M == null ? "—" : n.format(M), i = (M) => M && !isNaN(Date.parse(M)) ? new Date(M).toLocaleDateString(l) : "—", s = new Set(document.querySelector("#app").dataset.pages.split(/\s+/)), o = T(), d = T(), r = T(!1), f = T({}), h = te(() => t.module === "payment"), p = te(() => t.module === "invoice"), g = te(() => h.value ? t.t("گزارش پرداخت", "Payment report") : p.value ? t.t("فاکتور فروش", "Invoice") : t.t("سفارش", "Order")), y = te(() => {
      var M, L;
      return (L = (M = o.value) == null ? void 0 : M.addresses) == null ? void 0 : L.find((N) => N.id === t.record.addressId);
    }), S = te(() => {
      var M, L, N;
      return [(M = o.value) == null ? void 0 : M.companyName, (L = o.value) == null ? void 0 : L.firstName, (N = o.value) == null ? void 0 : N.lastName].filter(Boolean).join(" ");
    }), V = [["quantity", "تعداد", "Qty"], ["fee", "فی", "Unit price"], ["price", "مبلغ", "Gross"], ["discount", "تخفیف", "Discount"], ["tax", "مالیات", "Tax"], ["duty", "عوارض", "Duty"], ["addition", "اضافات", "Extra"], ["netPrice", "خالص", "Net"]], b = te(() => V.filter(([M]) => {
      var L;
      return !["tax", "addition", "duty", "discount"].includes(M) || ((L = t.record.items) == null ? void 0 : L.some((N) => Number(N[M])));
    })), A = te(() => V.slice(2).filter(([M]) => t.record[M] != null && (M === "price" || M === "netPrice" || Number(t.record[M])))), U = te(() => h.value ? ["", t.t("ایجادشده", "Created"), t.t("در انتظار", "Pending"), t.t("موفق", "Succeeded"), t.t("ناموفق", "Failed"), t.t("لغوشده", "Cancelled"), t.t("منقضی", "Expired")][t.record.status] : p.value ? t.record.isPaid ? t.t("پرداخت شده", "Paid") : t.t("پرداخت نشده", "Unpaid") : t.record.closed ? t.t("بسته", "Closed") : t.t("باز", "Open"));
    Ke(() => t.record, async (M, L, N) => {
      let Z = !1;
      N(() => Z = !0), r.value = !0, o.value = d.value = null, f.value = {};
      const J = (oe, K, _) => _ && s.has(oe) ? Je("/v1/api/" + K + "/" + encodeURIComponent(_)).catch(() => null) : null, [he, be] = await Promise.all([J("customers", "Customer", M.customerId), J("inventory", "Currency", M.currencyId)]);
      if (Z) return;
      o.value = he, d.value = be;
      const ye = [...new Set((M.items || []).filter((oe) => !oe.itemTitle && oe.itemId).map((oe) => oe.itemId))];
      for (; ye.length && !Z; )
        await Promise.all(ye.splice(0, 4).map(async (oe) => {
          const K = await J("inventory", "Item", oe);
          Z || (f.value[oe] = K);
        }));
      Z || (r.value = !1);
    }, { immediate: !0 });
    function k(M) {
      var N;
      const L = M.productCode || ((N = f.value[M.itemId]) == null ? void 0 : N.code);
      return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(L) ? "" : L;
    }
    function D() {
      window.print();
    }
    return (M, L) => {
      var N, Z, J, he, be;
      return u(), m("div", Ev, [
        v("div", Ov, [
          v("strong", null, [
            W(c(g.value) + " ", 1),
            e.record.number != null ? (u(), m("bdi", Rv, "#" + c(a(e.record.number)), 1)) : P("", !0)
          ]),
          v("span", null, c(i(e.record.date || e.record.createdAt)), 1),
          v("b", null, c(U.value), 1),
          v("button", {
            type: "button",
            disabled: r.value,
            onClick: D
          }, c(e.t("چاپ / ذخیره PDF", "Print / Save PDF")), 9, Mv)
        ]),
        h.value ? (u(), m(q, { key: 0 }, [
          v("p", null, c(e.t("درگاه", "Provider")) + " · " + c(e.record.provider === 1 ? e.t("سپ", "SEP") : e.record.provider === 2 ? e.t("ایران تراکنش", "Iran Tarakonesh") : "—"), 1),
          v("p", null, [
            W(c(e.t("کد پیگیری", "Tracking")) + " · ", 1),
            v("bdi", null, c(e.record.providerTrackingCode || "—"), 1)
          ]),
          v("strong", null, c(e.t("مبلغ (ریال)", "Amount (IRR)")) + " · " + c(a(e.record.amount)), 1),
          e.record.lastOrchestrationError ? (u(), m("p", Nv, c(e.record.lastOrchestrationError), 1)) : P("", !0)
        ], 64)) : (u(), m(q, { key: 1 }, [
          v("div", jv, [
            v("p", null, [
              W(c(e.t("خریدار", "Buyer")) + " · " + c(S.value || "—") + " ", 1),
              v("bdi", null, c((N = o.value) == null ? void 0 : N.phone), 1)
            ]),
            y.value ? (u(), m("p", Dv, [
              W(c((Z = y.value.city) == null ? void 0 : Z.name) + " " + c(y.value.address) + " ", 1),
              v("bdi", null, c(y.value.postalCode), 1)
            ])) : P("", !0),
            v("p", null, [
              W(c(e.t("واحد پول", "Currency")) + " · " + c(((J = d.value) == null ? void 0 : J.title) || (e.record.currencyId ? "—" : e.t("ریال", "IRR"))) + " ", 1),
              e.record.rate != null ? (u(), m("span", Lv, " · " + c(e.t("نرخ", "Rate")) + " " + c(a(e.record.rate)), 1)) : P("", !0)
            ])
          ]),
          v("table", null, [
            v("thead", null, [
              v("tr", null, [
                v("th", null, c(e.t("شرح کالا", "Item")), 1),
                (u(!0), m(q, null, ie(b.value, ([ye, oe, K]) => (u(), m("th", { key: ye }, c(e.t(oe, K)), 1))), 128))
              ])
            ]),
            v("tbody", null, [
              (u(!0), m(q, null, ie(e.record.items, (ye, oe) => {
                var K;
                return u(), m("tr", { key: oe }, [
                  v("th", qv, [
                    W(c(a(oe + 1)) + " · " + c(ye.itemTitle || ((K = f.value[ye.itemId]) == null ? void 0 : K.title) || e.t("بدون عنوان", "Untitled")) + " ", 1),
                    k(ye) ? (u(), m("small", Fv, c(k(ye)), 1)) : P("", !0),
                    ye.secondaryQuantity != null ? (u(), m("small", Bv, c(e.t("تعداد دوم", "Secondary quantity")) + " " + c(a(ye.secondaryQuantity)), 1)) : P("", !0)
                  ]),
                  (u(!0), m(q, null, ie(b.value, ([_, H, x]) => (u(), m("td", {
                    key: _,
                    "data-label": e.t(H, x)
                  }, c(a(ye[_])), 9, zv))), 128))
                ]);
              }), 128))
            ])
          ]),
          (he = e.record.items) != null && he.length ? P("", !0) : (u(), m("p", Wv, c(e.t("قلمی در سند ثبت نشده است.", "No lines recorded.")), 1)),
          v("div", Hv, [
            v("div", Kv, [
              v("strong", null, c(e.t("تعداد اقلام", "Lines")) + " · " + c(a(((be = e.record.items) == null ? void 0 : be.length) || 0)), 1),
              e.record.description ? (u(), m("p", Jv, c(e.record.description), 1)) : P("", !0),
              e.record.notes && e.record.notes !== e.record.description ? (u(), m("p", Gv, c(e.record.notes), 1)) : P("", !0)
            ]),
            v("dl", null, [
              (u(!0), m(q, null, ie(A.value, ([ye, oe, K]) => (u(), m("div", { key: ye }, [
                v("dt", null, c(e.t(oe, K)), 1),
                v("dd", null, c(a(e.record[ye])), 1)
              ]))), 128))
            ])
          ]),
          v("div", Xv, [
            W(c(e.t("امضای فروشنده", "Seller signature")) + " ", 1),
            v("span", null, c(e.t("امضای خریدار", "Buyer signature")), 1)
          ])
        ], 64))
      ]);
    };
  }
}, Qv = { key: 0 }, Zv = { key: 1 }, _v = {
  key: 0,
  class: "record-group"
}, em = { key: 2 }, tm = { key: 3 }, Ln = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const n = Zs("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (u(), m("span", Qv, c("—"))) : Array.isArray(e.value) ? (u(), m("ol", Zv, [
        (u(!0), m(q, null, ie(e.value, (a, i) => (u(), m("li", { key: i }, [
          a && typeof a == "object" ? (u(), m("details", _v, [
            v("summary", null, c(a.title || a.name || a.subject || a.number || e.t("ردیف", "Row") + " " + (i + 1)), 1),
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
      ])) : e.value && typeof e.value == "object" ? (u(), m("dl", em, [
        (u(!0), m(q, null, ie(e.value, (a, i) => (u(), m(q, { key: i }, [
          v("dt", null, c(z(Ut)(i, e.t)), 1),
          v("dd", null, [
            j(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])
        ], 64))), 128))
      ])) : (u(), m("bdi", tm, c(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, lm = { class: "record-details" }, am = ["open"], nm = {
  __name: "RecordDetails",
  props: ["record", "module", "t", "types"],
  setup(e) {
    const t = e, l = te(() => {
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
      (u(!0), m(q, null, ie(l.value, (i) => (u(), m("details", {
        class: "record-group",
        key: i.name,
        open: i === l.value[0]
      }, [
        v("summary", null, c(i.name), 1),
        j(Ln, {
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
    function o(f) {
      s || (s = !0, window.removeEventListener("hashchange", d), r.unmount(), a.remove(), n instanceof HTMLElement && n.focus(), i(f));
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
const im = {
  key: 0,
  role: "alert"
}, sm = {
  key: 1,
  class: "queued-files"
}, om = ["disabled", "aria-label", "onClick"], um = { class: "write-bar" }, rm = ["disabled", "aria-label"], dm = ["disabled", "aria-label", "placeholder"], cm = ["disabled"], fm = ["disabled", "aria-label"], vm = {
  __name: "MessageComposer",
  props: /* @__PURE__ */ ct(["busy", "t"], {
    modelValue: {},
    modelModifiers: {},
    files: {},
    filesModifiers: {}
  }),
  emits: /* @__PURE__ */ ct(["send"], ["update:modelValue", "update:files"]),
  setup(e, { emit: t }) {
    const l = e, n = yt(e, "modelValue"), a = yt(e, "files"), i = t, s = T(), o = T("");
    function d() {
      const r = [...a.value || [], ...s.value.files];
      if (s.value.value = "", o.value = "", r.length > 5 || r.some((f) => !f.size || f.size > 8388608)) {
        o.value = l.t("تا ۵ فایل غیرخالی، هرکدام تا ۸ مگابایت.", "Up to five files, 8 MiB each.");
        return;
      }
      a.value = r;
    }
    return (r, f) => {
      var h;
      return u(), m("form", {
        class: "composer",
        onSubmit: f[3] || (f[3] = De((p) => i("send"), ["prevent"]))
      }, [
        o.value ? (u(), m("p", im, c(o.value), 1)) : P("", !0),
        (h = a.value) != null && h.length ? (u(), m("div", sm, [
          (u(!0), m(q, null, ie(a.value, (p, g) => (u(), m("button", {
            type: "button",
            disabled: e.busy,
            key: g,
            "aria-label": e.t("حذف ", "Remove ") + p.name,
            onClick: (y) => {
              a.value = a.value.filter((S, V) => g !== V), o.value = "";
            }
          }, [
            v("bdi", null, c(p.name), 1),
            j(Be, {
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
            j(Be, { name: "send" })
          ], 8, rm),
          ke(v("textarea", {
            "onUpdate:modelValue": f[0] || (f[0] = (p) => n.value = p),
            dir: "auto",
            rows: "1",
            maxlength: "2000",
            required: "",
            disabled: e.busy,
            "aria-label": e.t("متن پیام", "Message"),
            placeholder: e.t("پیام بنویسید…", "Write a message…"),
            onKeydown: f[1] || (f[1] = Gt(De((p) => !e.busy && n.value.trim() && i("send"), ["ctrl", "prevent"]), ["enter"]))
          }, null, 40, dm), [
            [He, n.value]
          ]),
          v("input", {
            hidden: "",
            ref_key: "input",
            ref: s,
            disabled: e.busy,
            type: "file",
            multiple: "",
            onChange: d
          }, null, 40, cm),
          v("button", {
            type: "button",
            disabled: e.busy,
            "aria-label": e.t("افزودن پیوست", "Attach files"),
            onClick: f[2] || (f[2] = (p) => s.value.click())
          }, [
            j(Be, { name: "paperclip" })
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
}, pm = ["disabled", "onClick", "aria-pressed"], ym = { class: "avatar" }, gm = ["title"], bm = ["disabled"], km = { key: 0 }, wm = { key: 0 }, Cm = { class: "chat-head" }, $m = ["aria-label", "disabled"], Sm = { class: "avatar" }, xm = ["disabled", "aria-expanded"], Vm = ["disabled"], Im = {
  key: 2,
  class: "ticket-routing"
}, Pm = {
  key: 0,
  class: "delegate"
}, Tm = { value: "" }, Am = ["value"], Um = ["disabled"], Em = ["disabled"], Om = ["disabled"], Rm = ["value"], Mm = ["value"], Nm = ["disabled"], jm = { dir: "auto" }, Dm = ["href"], Lm = ["datetime"], qm = { key: 0 }, Fm = ["value", "max", "aria-label"], Bm = {
  key: 1,
  class: "resume-media"
}, zm = ["disabled"], Wm = ["disabled"], Hm = { key: 1 }, Km = {
  __name: "TicketInbox",
  props: ["base", "write", "t", "initial"],
  setup(e) {
    const t = e, l = T([]), n = T(), a = T(""), i = T(), s = T(""), o = T(!1), d = T(!1), r = T(!1), f = T(), h = T();
    let p;
    const g = T(), y = T();
    function S() {
      p = g.value, a.value = g.value.text, i.value = g.value.jobs.map((w) => w.file), g.value = void 0;
    }
    async function V() {
      o.value = !0;
      try {
        await ts(t.base, g.value), g.value = void 0;
      } catch (w) {
        D(w);
      } finally {
        o.value = !1;
      }
    }
    const b = document.documentElement.lang === "fa", A = (w) => b && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[w] || w, U = (w) => new Date(w).toLocaleString(b ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), k = (w, C) => t.base + "/tickets/" + w + (C ? "?id=" + encodeURIComponent(C) : ""), D = (w) => s.value = w.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let M = 1, L, N = 0, Z;
    Ke(() => t.initial, (w) => {
      l.value = [...(w == null ? void 0 : w.items) || []], M = 1, r.value = l.value.length < ((w == null ? void 0 : w.totalCount) || 0);
    }, { immediate: !0 });
    async function J() {
      if (!(!r.value || d.value)) {
        d.value = !0;
        try {
          const w = await Je(k("search") + "?preview=1&pageNumber=" + (M + 1) + "&pageSize=20"), C = new Set(l.value.map(($) => $.id));
          l.value.push(...w.items.filter(($) => !C.has($.id))), r.value = ++M * 20 < w.totalCount;
        } catch (w) {
          D(w);
        } finally {
          d.value = !1;
        }
      }
    }
    async function he(w, C = !1) {
      var ne, Re, Me, Le, Fe, Ue, at, ge;
      if (!C && ((ne = n.value) == null ? void 0 : ne.ticket.id) === w.id || !C && (a.value || (Re = i.value) != null && Re.length) && !await Xt(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const $ = ++N;
      try {
        const X = await Je(k("find", w.id) + "&view=chat");
        if ($ !== N) return;
        const de = !C || ((Le = (Me = n.value) == null ? void 0 : Me.messages) == null ? void 0 : Le.length) !== ((Fe = X.messages) == null ? void 0 : Fe.length);
        if (n.value = X, Object.assign(w, X.ticket, { lastText: (at = (Ue = X.messages) == null ? void 0 : Ue.at(-1)) == null ? void 0 : at.text }), w.unread = 0, !C && (be.value = null, a.value = "", i.value = null, s.value = "", g.value = void 0, t.write)) {
          const I = await dv(w.id).catch(() => null);
          if ($ !== N) return;
          I && !a.value && !((ge = i.value) != null && ge.length) && (g.value = I);
        }
        await xl(), de && h.value && (h.value.scrollTop = h.value.scrollHeight);
      } catch (X) {
        $ === N && D(X);
      }
    }
    const be = T(null), ye = T([]), oe = T("");
    async function K() {
      var C;
      if (be.value) {
        be.value = null;
        return;
      }
      const w = n.value.ticket;
      be.value = { category: w.category, priority: w.priority }, ye.value = [], oe.value = "";
      try {
        const $ = await Je("/admin/api/ticket-assignees");
        be.value && ((C = n.value) == null ? void 0 : C.ticket.id) === w.id && (ye.value = $.filter((ne) => ne.id !== w.assigneeId));
      } catch ($) {
        be.value && D($);
      }
    }
    const _ = { Technical: "فنی", Billing: "مالی", Training: "آموزش", Feature: "درخواست قابلیت", Other: "سایر" }, H = {
      assign: ["این تیکت به شما واگذار شود؟", "Assign this ticket to yourself?"],
      release: ["مسئول تیکت برداشته شود؟", "Release this ticket?"],
      triage: ["دسته و اولویت ذخیره شود؟", "Save category and priority?"],
      resolve: ["تیکت حل‌شده علامت بخورد؟", "Mark as resolved?"],
      close: ["تیکت بسته شود؟", "Close ticket?"],
      reopen: ["تیکت باز شود؟", "Reopen ticket?"]
    };
    async function x(w, C = "") {
      var ne, Re, Me;
      if (o.value) return;
      const $ = n.value.ticket.id;
      if (!(w !== "reply" && !await Xt(C ? t.t("واگذاری تیکت به ", "Assign ticket to ") + ((ne = ye.value.find((Le) => Le.id === C)) == null ? void 0 : ne.label) + "؟" : t.t(...H[w])))) {
        o.value = !0, s.value = "";
        try {
          const Le = w === "triage" ? { id: $, ...be.value } : { id: $ };
          C && (Le.assigneeId = C);
          let Fe;
          w === "reply" && (Le.text = a.value.trim(), (Re = i.value) != null && Re.length && (Fe = await cv(t.base, $, i.value, Le.text, (Ue, at) => y.value = { n: Ue, total: at }), Le.attachments = Fe.attachments)), await Je(k(w), "post", Le), be.value = null, w === "reply" && (a.value = "", i.value = null, Fe ? await Fe.clear().catch(() => {
          }) : ((Me = p == null ? void 0 : p.jobs[0]) == null ? void 0 : Me.params.id) === $ && await ts(t.base, p).catch(() => {
          }), p = void 0), await he(l.value.find((Ue) => Ue.id === $), !0);
        } catch (Le) {
          D(Le);
        } finally {
          o.value = !1, y.value = void 0;
        }
      }
    }
    return Vt(() => {
      L = new IntersectionObserver((w) => {
        w[0].isIntersecting && J();
      }), L.observe(f.value), Z = setInterval(() => {
        var C;
        const w = l.value.find(($) => {
          var ne;
          return $.id === ((ne = n.value) == null ? void 0 : ne.ticket.id);
        });
        (C = h.value) != null && C.getClientRects().length && w && !o.value && !document.hidden && he(w, !0);
      }, 3e4);
    }), Ft(() => {
      N++, L.disconnect(), clearInterval(Z);
    }), (w, C) => (u(), m(q, null, [
      s.value ? (u(), m("p", hm, c(s.value), 1)) : P("", !0),
      v("div", {
        class: nt(["inbox", { reading: n.value }])
      }, [
        v("aside", null, [
          (u(!0), m(q, null, ie(l.value, ($) => {
            var ne;
            return u(), m("button", {
              type: "button",
              key: $.id,
              disabled: o.value,
              onClick: (Re) => he($),
              "aria-pressed": ((ne = n.value) == null ? void 0 : ne.ticket.id) === $.id
            }, [
              v("span", ym, c(($.ownerName || "؟").slice(0, 1)), 1),
              v("span", null, [
                v("b", null, c($.ownerName || $.subject), 1),
                v("small", null, c($.lastText || $.subject), 1)
              ]),
              v("span", {
                class: nt(["priority", $.priority])
              }, [
                W(c(A($.priority)), 1),
                $.unread ? (u(), m("i", {
                  key: 0,
                  title: e.t("خوانده نشده", "Unread")
                }, " · " + c($.unread.toLocaleString(e.t("fa", "en"))), 9, gm)) : P("", !0)
              ], 2)
            ], 8, pm);
          }), 128)),
          v("div", {
            ref_key: "sentinel",
            ref: f
          }, [
            r.value ? (u(), m("button", {
              key: 0,
              disabled: d.value,
              onClick: J
            }, c(e.t("بیشتر", "More")), 9, bm)) : P("", !0)
          ], 512),
          l.value.length ? P("", !0) : (u(), m("p", km, c(e.t("تیکتی ثبت نشده است.", "No tickets yet.")), 1))
        ]),
        n.value ? (u(), m("section", wm, [
          v("div", Cm, [
            v("button", {
              class: "to-chats",
              "aria-label": e.t("فهرست", "List"),
              disabled: o.value,
              onClick: C[0] || (C[0] = ($) => {
                n.value = null, ht(N) ? N.value++ : N++;
              })
            }, [
              j(Be, { name: "chevron-left" })
            ], 8, $m),
            v("span", Sm, c((n.value.ticket.ownerName || "؟").slice(0, 1)), 1),
            v("strong", null, [
              W(c(n.value.ticket.ownerName), 1),
              v("small", null, c(n.value.ticket.subject), 1)
            ]),
            v("span", {
              class: nt(["priority", n.value.ticket.priority])
            }, c(A(n.value.ticket.priority)), 3),
            e.write && n.value.ticket.status !== "Closed" ? (u(), m("button", {
              key: 0,
              disabled: o.value,
              "data-routing": "",
              "aria-expanded": !!be.value,
              onClick: K
            }, c(n.value.ticket.assigneeName || e.t("مدیریت تیکت", "Manage ticket")), 9, xm)) : P("", !0),
            e.write ? (u(), m("button", {
              key: 1,
              disabled: o.value,
              onClick: C[1] || (C[1] = ($) => x(["Closed", "Resolved"].includes(n.value.ticket.status) ? "reopen" : "close"))
            }, c(["Closed", "Resolved"].includes(n.value.ticket.status) ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, Vm)) : P("", !0),
            be.value && e.write ? (u(), m("div", Im, [
              ye.value.length ? (u(), m("div", Pm, [
                v("label", null, [
                  W(c(e.t("مسئول جدید", "New assignee")), 1),
                  j(Ze, null, {
                    default: se(() => [
                      ke(v("select", {
                        "onUpdate:modelValue": C[2] || (C[2] = ($) => oe.value = $),
                        name: "assigneeId"
                      }, [
                        v("option", Tm, c(e.t("انتخاب همکار", "Select staff")), 1),
                        (u(!0), m(q, null, ie(ye.value, ($) => (u(), m("option", {
                          key: $.id,
                          value: $.id
                        }, c($.label), 9, Am))), 128))
                      ], 512), [
                        [it, oe.value]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                v("button", {
                  "data-delegate": "",
                  disabled: o.value || !oe.value || oe.value === n.value.ticket.assigneeId,
                  onClick: C[3] || (C[3] = ($) => x("assign", oe.value))
                }, c(e.t("واگذاری", "Assign")), 9, Um)
              ])) : P("", !0),
              n.value.ticket.status !== "Resolved" ? (u(), m("button", {
                key: 1,
                disabled: o.value,
                "data-resolve": "",
                onClick: C[4] || (C[4] = ($) => x("resolve"))
              }, c(e.t("حل شد", "Resolve")), 9, Em)) : P("", !0),
              v("button", {
                disabled: o.value,
                "data-assign": "",
                onClick: C[5] || (C[5] = ($) => x(n.value.ticket.assigneeId ? "release" : "assign"))
              }, c(n.value.ticket.assigneeId ? e.t("حذف مسئول", "Release") : e.t("واگذاری به من", "Assign to me")), 9, Om),
              v("label", null, [
                W(c(e.t("دسته", "Category")), 1),
                j(Ze, null, {
                  default: se(() => [
                    ke(v("select", {
                      name: "category",
                      "onUpdate:modelValue": C[6] || (C[6] = ($) => be.value.category = $)
                    }, [
                      (u(), m(q, null, ie(_, ($, ne) => v("option", { value: ne }, c(e.t($, ne)), 9, Rm)), 64))
                    ], 512), [
                      [it, be.value.category]
                    ])
                  ]),
                  _: 1
                })
              ]),
              v("label", null, [
                W(c(e.t("اولویت", "Priority")), 1),
                j(Ze, null, {
                  default: se(() => [
                    ke(v("select", {
                      name: "priority",
                      "onUpdate:modelValue": C[7] || (C[7] = ($) => be.value.priority = $)
                    }, [
                      (u(), m(q, null, ie(["Low", "Normal", "High", "Urgent"], ($) => v("option", { value: $ }, c(A($)), 9, Mm)), 64))
                    ], 512), [
                      [it, be.value.priority]
                    ])
                  ]),
                  _: 1
                })
              ]),
              v("button", {
                disabled: o.value,
                "data-triage": "",
                onClick: C[8] || (C[8] = ($) => x("triage"))
              }, c(e.t("ذخیره", "Save")), 9, Nm)
            ])) : P("", !0)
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
              v("b", null, c($.authorName) + " " + c($.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
              v("p", jm, c($.text), 1),
              (u(!0), m(q, null, ie(z(Eo)($), (ne, Re) => (u(), m("a", {
                key: ne,
                href: k("download", n.value.ticket.id) + "&file=" + encodeURIComponent(ne.slice(6)),
                download: ""
              }, c(e.t("دریافت پیوست", "Download")) + " " + c((Re + 1).toLocaleString(e.t("fa", "en"))), 9, Dm))), 128)),
              v("time", {
                datetime: $.postedAtUtc
              }, [
                W(c(U($.postedAtUtc)), 1),
                $.author === "Support" && !$.isInternal ? (u(), m("span", qm, " · " + c($.read ? e.t("خوانده شد", "Read") : e.t("ارسال شد", "Sent")), 1)) : P("", !0)
              ], 8, Lm)
            ], 2))), 128))
          ], 512),
          y.value ? (u(), m("progress", {
            key: 0,
            value: y.value.n,
            max: y.value.total,
            "aria-label": e.t("ارسال پیوست", "Attachment upload")
          }, null, 8, Fm)) : P("", !0),
          g.value ? (u(), m("div", Bm, [
            v("span", null, c(e.t("پیش‌نویس ارسال‌نشده", "Unsent draft")) + " · " + c(g.value.jobs.length.toLocaleString(e.t("fa", "en"))) + " " + c(e.t("پیوست", "files")), 1),
            v("button", {
              disabled: o.value,
              onClick: S
            }, c(e.t("بازیابی پیش‌نویس", "Restore draft")), 9, zm),
            v("button", {
              disabled: o.value,
              onClick: V
            }, c(e.t("حذف پیش‌نویس", "Discard draft")), 9, Wm)
          ])) : e.write && n.value.ticket.status !== "Closed" ? (u(), ce(vm, {
            key: 2,
            modelValue: a.value,
            "onUpdate:modelValue": C[9] || (C[9] = ($) => a.value = $),
            files: i.value,
            "onUpdate:files": C[10] || (C[10] = ($) => i.value = $),
            busy: o.value,
            t: e.t,
            onSend: C[11] || (C[11] = ($) => x("reply"))
          }, null, 8, ["modelValue", "files", "busy", "t"])) : P("", !0)
        ])) : (u(), m("p", Hm, c(e.t("یک گفتگو را انتخاب کنید.", "Select a conversation.")), 1))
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
      j(Be, {
        name: e.icon,
        size: 17
      }, null, 8, ["name"])
    ], 10, Gm));
  }
}, Xm = { class: "ck-choice" }, Ym = ["value"], Qm = ["aria-checked", "indeterminate", "role"], fl = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    return (l, n) => (u(), m("label", Xm, [
      e.kind === "radio" ? ke((u(), m("input", dl({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": n[0] || (n[0] = (a) => t.value = a),
        value: e.option
      }, l.$attrs), null, 16, Ym)), [
        [Vo, t.value]
      ]) : ke((u(), m("input", dl({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": n[1] || (n[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, Qm)), [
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
    const l = e, n = t, a = T(!1), i = T(!1);
    let s;
    function o() {
      clearTimeout(s), a.value = i.value = !1, n("dismiss");
    }
    return Ke(() => [l.message, l.duration, l.tone, a.value, i.value], () => {
      clearTimeout(s), l.message && l.duration > 0 && !a.value && !i.value && (s = setTimeout(o, l.duration));
    }, { immediate: !0 }), li(() => clearTimeout(s)), (d, r) => e.message ? (u(), ce(z(Vl), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: o,
      onMouseenter: r[0] || (r[0] = (f) => a.value = !0),
      onMouseleave: r[1] || (r[1] = (f) => a.value = !1),
      onFocusin: r[2] || (r[2] = (f) => i.value = !0),
      onFocusout: r[3] || (r[3] = (f) => i.value = !1),
      onKeydown: Gt(o, ["esc"])
    }, {
      default: se(() => [
        W(c(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : P("", !0);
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
const Zm = { class: "contacts" }, _m = { class: "op-actions" }, eh = { class: "place-actions" }, th = { class: "op-fields" }, lh = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const l = t, n = T(""), a = T(null), i = T([]), s = T(!1), o = T(""), d = T(""), r = te(() => n.value === "Phone"), f = te(() => r.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), h = te(() => r.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), p = te(() => h.value.map((V) => ({ key: V, label: Ut(V, e.t), width: V === "address" ? 280 : 155, format: (b) => typeof b == "boolean" ? b ? e.t("بله", "Yes") : e.t("خیر", "No") : b })));
    function g(V) {
      n.value = V, a.value = null, o.value = d.value = "";
    }
    async function y(V = {}) {
      var b, A;
      if (o.value = d.value = "", a.value = { ...V, cityId: (b = V.city) == null ? void 0 : b.id }, !r.value) {
        s.value = !0;
        try {
          i.value = (await qn("City")).map((U) => {
            var k, D, M;
            return { value: U.id, label: [U.name, (k = U.province) == null ? void 0 : k.name, (M = (D = U.province) == null ? void 0 : D.country) == null ? void 0 : M.name].filter(Boolean).join(" · ") };
          }), (A = V.city) != null && A.id && !i.value.some((U) => U.value === V.city.id) && i.value.push({ value: V.city.id, label: V.city.name });
        } catch {
          o.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          s.value = !1;
        }
      }
    }
    async function S(V, b = !1) {
      if (!e.write || s.value || !V || b && !await Xt(e.t("حذف شود؟ ", "Delete? ") + (V.number || V.title || V.address))) return;
      const A = { customerId: e.customer.id };
      for (const U of h.value) A[U] = V[U];
      r.value || (A.cityId = V.cityId), s.value = !0;
      try {
        await Je("/v1/api/" + n.value + (V.id ? "/" + V.id : ""), b ? "delete" : V.id ? "put" : "post", b ? void 0 : qa(A)), a.value = null, o.value = "", d.value = e.t("تغییر ثبت شد.", "Saved."), l("reload");
      } catch (U) {
        o.value = U.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        s.value = !1;
      }
    }
    return (V, b) => (u(), m("div", Zm, [
      v("div", _m, [
        j(lt, {
          disabled: s.value,
          variant: "outline",
          onClick: b[0] || (b[0] = (A) => g("Phone"))
        }, {
          default: se(() => {
            var A;
            return [
              W(c(e.t("تلفن‌ها", "Phones")) + " (" + c(((A = e.customer.phones) == null ? void 0 : A.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        j(lt, {
          disabled: s.value,
          variant: "outline",
          onClick: b[1] || (b[1] = (A) => g("Address"))
        }, {
          default: se(() => {
            var A;
            return [
              W(c(e.t("نشانی‌ها", "Addresses")) + " (" + c(((A = e.customer.addresses) == null ? void 0 : A.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      a.value ? P("", !0) : (u(), ce(Fl, {
        key: 0,
        message: o.value,
        tone: "danger",
        onDismiss: b[2] || (b[2] = (A) => o.value = "")
      }, null, 8, ["message"])),
      j(Fl, {
        message: d.value,
        tone: "success",
        duration: 5e3,
        onDismiss: b[3] || (b[3] = (A) => d.value = "")
      }, null, 8, ["message"]),
      n.value && (!a.value || r.value) ? (u(), ce(Il, {
        key: n.value,
        title: f.value,
        columns: p.value,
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
            onClick: b[4] || (b[4] = (A) => y())
          }, {
            default: se(() => [
              W(c(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : P("", !0)
        ]),
        actions: se(({ row: A }) => [
          v("div", eh, [
            j(xt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: s.value,
              onClick: (U) => y(A)
            }, null, 8, ["label", "disabled", "onClick"]),
            j(xt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: s.value,
              onClick: (U) => S(A, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : P("", !0),
      a.value ? (u(), ce(eo(r.value ? qt : "div"), dl({ key: 2 }, r.value ? { modelValue: !0, title: f.value } : {}, {
        "onUpdate:modelValue": b[18] || (b[18] = (A) => {
          a.value = null, o.value = "";
        })
      }), {
        default: se(() => [
          v("form", {
            onSubmit: b[17] || (b[17] = De((A) => S(a.value), ["prevent"]))
          }, [
            o.value ? (u(), ce(z(Vl), {
              key: 0,
              tone: "danger"
            }, {
              default: se(() => [
                W(c(o.value), 1)
              ]),
              _: 1
            })) : P("", !0),
            v("div", th, [
              r.value ? (u(), m(q, { key: 0 }, [
                j(_e, {
                  modelValue: a.value.number,
                  "onUpdate:modelValue": b[5] || (b[5] = (A) => a.value.number = A),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                j(_e, {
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
                  default: se(() => [
                    W(c(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (u(), m(q, { key: 1 }, [
                j(_e, {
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
                j(_e, {
                  modelValue: a.value.address,
                  "onUpdate:modelValue": b[10] || (b[10] = (A) => a.value.address = A),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                j(_e, {
                  modelValue: a.value.postalCode,
                  "onUpdate:modelValue": b[11] || (b[11] = (A) => a.value.postalCode = A),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                j(_e, {
                  modelValue: a.value.latitude,
                  "onUpdate:modelValue": b[12] || (b[12] = (A) => a.value.latitude = A),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                j(_e, {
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
                  default: se(() => [
                    W(c(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              j(_e, {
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
              default: se(() => [
                W(c(e.t("ذخیره", "Save")), 1)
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
              default: se(() => [
                W(c(e.t("انصراف", "Cancel")), 1)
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
  props: /* @__PURE__ */ ct({ label: String, accept: String, disabled: Boolean, limit: Number, max: { type: Number, default: 1 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = yt(e, "modelValue"), n = T(), a = T(!1), i = T(""), s = document.documentElement.lang === "fa";
    function o(d) {
      if (i.value = "", t.max === 1 && (l.value = null), !(d != null && d.length)) return;
      if (t.max > 1) {
        const f = [...l.value || [], ...d];
        f.length > t.max ? i.value = s ? "حداکثر " + t.max.toLocaleString("fa") + " فایل" : "Up to " + t.max + " files" : f.some((h) => !h.size || h.size > (t.limit || (h.type.startsWith("image/") ? 12 : 64) * 1048576)) ? i.value = s ? "اندازهٔ فایل نامعتبر است." : "Invalid file size." : l.value = f, n.value.value = "";
        return;
      }
      const r = d[0];
      d.length !== 1 ? i.value = s ? "هر بار یک فایل انتخاب کنید." : "Choose one file." : t.accept && !t.accept.split(",").some((f) => f.startsWith(".") ? r.name.toLowerCase().endsWith(f) : f === r.type) ? i.value = s ? "نوع فایل مجاز نیست." : "Unsupported type." : r.size > (t.limit || (r.type.startsWith("image/") ? 12 : 64) * 1048576) ? i.value = s ? "حجم فایل بیش از حد مجاز است." : "File too large." : l.value = r, n.value.value = "";
    }
    return (d, r) => {
      var f;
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
            v("strong", null, c(e.max === 1 && l.value ? l.value.name : e.label), 1),
            v("small", null, c(e.max === 1 && l.value ? Math.ceil(l.value.size / 1024).toLocaleString(s ? "fa" : "en") + " KiB" : s ? "فایل را اینجا رها کنید یا برای انتخاب کلیک کنید" : "Drop a file or click to browse"), 1)
          ])
        ], 8, nh),
        e.max > 1 && ((f = l.value) != null && f.length) ? (u(), m("div", ih, [
          (u(!0), m(q, null, ie(l.value, (h, p) => (u(), m("button", {
            key: p,
            type: "button",
            disabled: e.disabled,
            onClick: (g) => l.value = l.value.filter((y, S) => S !== p),
            "aria-label": (s ? "حذف " : "Remove ") + h.name
          }, [
            v("bdi", null, c(h.name), 1),
            j(Be, { name: "trash" })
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
          j(Be, { name: "trash" })
        ], 8, oh)) : P("", !0),
        i.value ? (u(), m("small", uh, c(i.value), 1)) : P("", !0)
      ], 34);
    };
  }
}, rh = { class: "operation-date" }, dh = ["aria-label", "value", "disabled", "required"], ch = ["name", "value"], fh = {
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
    const t = e, l = yt(e, "modelValue"), n = T(""), a = T("");
    Ke(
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
    return (s, o) => (u(), m("div", rh, [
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
      }, null, 40, dh)) : P("", !0),
      v("input", {
        type: "hidden",
        name: e.field,
        value: l.value
      }, null, 8, ch)
    ]));
  }
}, vh = ["data-array"], mh = ["checked", "onChange"], hh = ["disabled", "onClick"], ph = ["disabled"], yh = {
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
  props: /* @__PURE__ */ ct(["doc", "schema", "field", "t", "required", "path", "customer"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var r, f;
    const t = e, l = new Set((f = (r = document.querySelector("#app")) == null ? void 0 : r.dataset.pages) == null ? void 0 : f.split(/\s+/)), n = te(() => {
      var S;
      if (i.value.type !== "string") return;
      const h = (S = t.path.match(/^\/v1\/api\/(Address|Phone|Price|RealCustomer|LegalCustomer|Order|Payment|Invoice|Item|Customer|Stock|SaleType|Unit|Currency|Country|City|Province|CustomerCategory)\/\{id\}/)) == null ? void 0 : S[1], p = t.path.startsWith("/referrer") || t.path.startsWith("/attributions"), g = t.field === "categoryId" && /\/(RealCustomer|LegalCustomer)/.test(t.path) ? "CustomerCategory" : p && (t.field === "typeId" || t.field === "id" && t.path.startsWith("/referrer-types/")) ? "referrer-types" : p && (t.field === "referrerId" || t.field === "id" && t.path.startsWith("/referrers/")) ? "referrers" : t.field === "id" ? h : { addressId: "Address", phoneId: "Phone", priceId: "Price", purchaseId: "Invoice", quotationId: "Order", orderId: "Order", invoiceId: "Invoice", paymentId: "Payment", customerId: "Customer", itemId: "Item", unitId: "Unit", primaryUnitId: "Unit", secondaryUnitId: "Unit", stockId: "Stock", currencyId: "Currency", saleTypeId: "SaleType", customerCategoryId: "CustomerCategory", provinceId: "Province", cityId: "City", countryId: "Country" }[t.field], y = { Address: "customers", Phone: "customers", RealCustomer: "customers", LegalCustomer: "customers", referrers: "referrals", "referrer-types": "referrals", Order: "orders", Invoice: "invoices", Payment: "payments", Customer: "customers", CustomerCategory: "customers", Province: "provinces", City: "cities", Country: "locations" }[g] || "inventory";
      return l.has(y) ? g : void 0;
    }), a = yt(e, "modelValue"), i = te(() => Mn(t.doc, t.schema) || {}), s = te(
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
    return (h, p) => {
      var y, S;
      const g = Zs("OpField", !0);
      return i.value.type === "array" ? (u(), m("fieldset", {
        key: 0,
        "data-array": e.field,
        class: "wide"
      }, [
        v("legend", null, c(z(Ut)(e.field, e.t)), 1),
        (y = i.value.items) != null && y.enum ? (u(!0), m(q, { key: 0 }, ie(i.value.items.enum, (V) => {
          var b;
          return u(), m("label", {
            key: V,
            class: "check"
          }, [
            v("input", {
              type: "checkbox",
              checked: (b = a.value) == null ? void 0 : b.includes(V),
              onChange: (A) => a.value = A.target.checked ? [...a.value || [], V] : a.value.filter((U) => U !== V)
            }, null, 40, mh),
            W(c(V), 1)
          ]);
        }), 128)) : (u(), m(q, { key: 1 }, [
          (u(!0), m(q, null, ie(a.value, (V, b) => (u(), m("fieldset", {
            class: "nested-row",
            key: b
          }, [
            v("legend", null, c(e.t("ردیف", "Row")) + " " + c((b + 1).toLocaleString(e.t("fa", "en"))), 1),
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
            }, c(e.t("حذف ردیف", "Remove row")), 9, hh)
          ]))), 128)),
          v("button", {
            type: "button",
            class: "link",
            disabled: ((S = a.value) == null ? void 0 : S.length) >= i.value.maxItems,
            onClick: d
          }, c(e.t("افزودن ردیف", "Add row")), 9, ph)
        ], 64))
      ], 8, vh)) : i.value.properties ? (u(), m("fieldset", yh, [
        v("legend", null, c(z(Ut)(e.field, e.t)), 1),
        a.value ? (u(), m("div", gh, [
          (u(!0), m(q, null, ie(i.value.properties, (V, b) => {
            var A;
            return u(), ce(g, {
              key: b,
              field: b,
              customer: i.value.properties.customerId ? a.value.customerId || "" : void 0,
              schema: V,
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
          onClick: p[0] || (p[0] = (V) => a.value = {})
        }, c(e.t("افزودن", "Add")), 1))
      ])) : e.field === "addressId" && z(l).has("customers") && e.customer !== void 0 ? (u(), ce(Ro, {
        key: 2,
        modelValue: a.value,
        "onUpdate:modelValue": p[1] || (p[1] = (V) => a.value = V),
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
        "onUpdate:modelValue": p[2] || (p[2] = (V) => a.value = V)
      }, null, 8, ["field", "kind", "label", "required", "t", "modelValue"])) : (["date", "date-time"].includes(i.value.format) || e.field === "date" && e.path.startsWith("/v1/api/Receipt")) && !s.value ? (u(), ce(fh, {
        key: 4,
        modelValue: a.value,
        "onUpdate:modelValue": p[3] || (p[3] = (V) => a.value = V),
        field: e.field,
        label: z(Ut)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": i.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (u(), m("label", bh, [
        v("span", null, [
          W(c(z(Ut)(e.field, e.t)), 1),
          e.required ? (u(), m("b", kh, " *")) : P("", !0)
        ]),
        s.value ? (u(), ce(Ze, { key: 0 }, {
          default: se(() => [
            ke(v("select", {
              name: e.field,
              "onUpdate:modelValue": p[4] || (p[4] = (V) => a.value = V),
              required: e.required
            }, [
              p[8] || (p[8] = v("option", { value: "" }, "—", -1)),
              (u(!0), m(q, null, ie(s.value, (V) => (u(), m("option", { value: V }, c(e.t(o[V] || V, V)), 9, Ch))), 256))
            ], 8, wh), [
              [it, a.value]
            ])
          ]),
          _: 1
        })) : i.value.type === "boolean" ? (u(), ce(Ze, { key: 1 }, {
          default: se(() => [
            ke(v("select", {
              name: e.field,
              "onUpdate:modelValue": p[5] || (p[5] = (V) => a.value = V),
              required: e.required
            }, [
              p[9] || (p[9] = v("option", { value: "" }, "—", -1)),
              v("option", Sh, c(e.t("بله", "Yes")), 1),
              v("option", xh, c(e.t("خیر", "No")), 1)
            ], 8, $h), [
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
          "onUpdate:modelValue": p[6] || (p[6] = (V) => a.value = V),
          required: e.required
        }, null, 8, Vh)), [
          [He, a.value]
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
          "onUpdate:modelValue": p[7] || (p[7] = (V) => a.value = V)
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
}, Ah = { class: "op-actions" }, Uh = ["disabled"], Eh = { class: "op-fields" }, Oh = ["disabled"], Rh = ["required"], Mh = ["value"], Nh = ["disabled"], jh = { key: 2 }, Dh = { key: 3 }, Lh = ["onClick"], qh = ["disabled", "onClick"], Fh = { key: 4 }, Bh = { class: "op-actions" }, zh = ["onClick"], Wh = { key: 5 }, Hh = { class: "op-actions" }, as = "/admin/api/team", Kh = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = T(), l = T(), n = T(), a = T(""), i = T(""), s = T(!1);
    async function o(h) {
      if (!s.value) {
        s.value = !0, i.value = "";
        try {
          h && await Je(as, "post", h), l.value = n.value = null, a.value = "", t.value = await Je(as);
        } catch (p) {
          i.value = p.status === 409 ? e.t(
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
    return Vt(() => o()), (h, p) => {
      var g;
      return u(), m(q, null, [
        i.value ? (u(), m("p", Ph, c(i.value), 1)) : P("", !0),
        t.value ? (u(), m("div", Th, [
          v("p", null, c(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          v("div", Ah, [
            v("button", {
              onClick: p[0] || (p[0] = (y) => {
                l.value = { name: "", scopes: [] }, n.value = null, a.value = "";
              })
            }, [
              j(Be, {
                name: "plus",
                size: 16
              }),
              W(c(e.t("نقش جدید", "New role")), 1)
            ]),
            v("button", {
              disabled: !t.value.roles.length,
              onClick: p[1] || (p[1] = (y) => d({ email: "", roleId: "", active: !0 }))
            }, [
              j(Be, {
                name: "plus",
                size: 16
              }),
              W(c(e.t("همکار جدید", "Add staff")), 1)
            ], 8, Uh)
          ]),
          l.value ? (u(), m("form", {
            key: 0,
            onSubmit: p[5] || (p[5] = De((y) => o({ role: l.value }), ["prevent"]))
          }, [
            v("label", null, [
              W(c(e.t("نام نقش", "Role name")), 1),
              ke(v("input", {
                required: "",
                "onUpdate:modelValue": p[2] || (p[2] = (y) => l.value.name = y),
                name: "roleName",
                maxlength: "60"
              }, null, 512), [
                [
                  He,
                  l.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("div", Eh, [
              (u(!0), m(q, null, ie(t.value.available, (y) => (u(), ce(fl, {
                class: "check",
                key: y,
                modelValue: l.value.scopes,
                "onUpdate:modelValue": p[3] || (p[3] = (S) => l.value.scopes = S),
                value: y
              }, {
                default: se(() => [
                  W(c(e.t(
                    (y.endsWith(".read") ? "خواندن " : "نوشتن ") + (f[y.split(".")[0]] || y),
                    y
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (u(!0), m(q, null, ie(l.value.scopes.filter((y) => !t.value.available.includes(y)), (y) => (u(), m("small", null, c(y) + " · " + c(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            v("button", {
              disabled: s.value || !l.value.scopes.length
            }, [
              j(Be, {
                name: "badge-check",
                size: 16
              }),
              W(c(e.t("ذخیره نقش", "Save role")), 1)
            ], 8, Oh),
            v("button", {
              type: "button",
              class: "link",
              onClick: p[4] || (p[4] = (y) => l.value = null)
            }, c(e.t("لغو", "Cancel")), 1)
          ], 32)) : P("", !0),
          n.value ? (u(), m("form", {
            key: 1,
            onSubmit: p[11] || (p[11] = De((y) => o({ member: n.value, password: a.value }), ["prevent"]))
          }, [
            v("label", null, [
              W(c(e.t("ایمیل همکار", "Staff email")), 1),
              ke(v("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": p[6] || (p[6] = (y) => n.value.email = y)
              }, null, 512), [
                [
                  He,
                  n.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("label", null, [
              W(c(e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)")), 1),
              ke(v("input", {
                type: "password",
                name: "staffPassword",
                minlength: "12",
                maxlength: "256",
                autocomplete: "new-password",
                required: !n.value.id,
                "onUpdate:modelValue": p[7] || (p[7] = (y) => a.value = y)
              }, null, 8, Rh), [
                [He, a.value]
              ])
            ]),
            v("label", null, [
              W(c(e.t("نقش", "Role")), 1),
              j(Ze, null, {
                default: se(() => [
                  ke(v("select", {
                    name: "roleId",
                    "onUpdate:modelValue": p[8] || (p[8] = (y) => n.value.roleId = y),
                    required: ""
                  }, [
                    p[12] || (p[12] = v("option", { value: "" }, "—", -1)),
                    (u(!0), m(q, null, ie(t.value.roles, (y) => (u(), m("option", {
                      value: y.id
                    }, c(y.name), 9, Mh))), 256))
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
              "onUpdate:modelValue": p[9] || (p[9] = (y) => n.value.active = y)
            }, {
              default: se(() => [
                W(c(e.t("دسترسی فعال", "Enabled")), 1)
              ]),
              _: 1
            }, 8, ["modelValue"]),
            v("button", { disabled: s.value }, [
              j(Be, {
                name: "badge-check",
                size: 16
              }),
              W(c(e.t("ذخیره همکار", "Save staff")), 1)
            ], 8, Nh),
            v("button", {
              type: "button",
              class: "link",
              onClick: p[10] || (p[10] = (y) => {
                n.value = null, a.value = "";
              })
            }, c(e.t("لغو", "Cancel")), 1)
          ], 32)) : P("", !0),
          !t.value.roles.length && !l.value ? (u(), m("p", jh, c(e.t("برای افزودن همکار، ابتدا یک نقش بسازید و دسترسی‌های آن را مشخص کنید.", "Create a role before adding staff.")), 1)) : P("", !0),
          t.value.roles.length ? (u(), m("h3", Dh, c(e.t("نقش‌ها", "Roles")), 1)) : P("", !0),
          (u(!0), m(q, null, ie(t.value.roles, (y) => (u(), m("div", {
            key: y.id,
            class: "op-actions"
          }, [
            v("strong", null, c(y.name), 1),
            v("button", {
              class: "link",
              onClick: (S) => {
                l.value = { ...y, scopes: [...y.scopes] }, n.value = null, a.value = "";
              }
            }, [
              j(Be, {
                name: "pencil",
                size: 16
              }),
              W(c(e.t("ویرایش نقش", "Edit role")), 1)
            ], 8, Lh),
            v("button", {
              class: "link",
              disabled: s.value || t.value.members.some((S) => S.roleId === y.id),
              onClick: (S) => r(y)
            }, [
              j(Be, {
                name: "trash",
                size: 16
              }),
              W(c(e.t("حذف نقش", "Remove role")), 1)
            ], 8, qh)
          ]))), 128)),
          t.value.members.length ? (u(), m("h3", Fh, c(e.t("همکاران", "Staff")), 1)) : P("", !0),
          (u(!0), m(q, null, ie(t.value.members, (y) => {
            var S;
            return u(), m("div", Bh, [
              v("bdi", null, c(y.email), 1),
              W(c((S = t.value.roles.find((V) => V.id === y.roleId)) == null ? void 0 : S.name) + " · " + c(y.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              v("button", {
                class: "link",
                onClick: (V) => d(y)
              }, [
                j(Be, {
                  name: "pencil",
                  size: 16
                }),
                W(c(e.t("ویرایش همکار", "Edit staff")), 1)
              ], 8, zh)
            ]);
          }), 256)),
          (g = t.value.events) != null && g.length ? (u(), m("details", Wh, [
            v("summary", null, c(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (u(!0), m(q, null, ie(t.value.events, (y) => {
              var S;
              return u(), m("div", Hh, [
                v("time", null, c(new Date(y.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                v("bdi", null, c(y.actor === "owner" ? e.t("مالک", "Owner") : ((S = t.value.members.find((V) => V.id === y.actor)) == null ? void 0 : S.email) || y.actor), 1),
                v("bdi", null, c(y.operation), 1),
                v("strong", null, c(y.status), 1)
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
}, Zh = ["disabled", "aria-label"], _h = { value: "" }, ep = { value: "wallet" }, tp = { value: "checkout" }, lp = {
  key: 1,
  class: "resource-bar"
}, ap = ["value", "disabled", "aria-label"], np = ["value"], ip = { class: "op-actions" }, sp = ["aria-expanded"], op = ["disabled"], up = { class: "op-actions" }, rp = ["data-method"], dp = { class: "action-heading" }, cp = { key: 0 }, fp = ["value", "disabled"], vp = ["value"], mp = ["disabled"], hp = {
  key: 0,
  class: "wide"
}, pp = {
  key: 1,
  class: "wide",
  role: "status"
}, yp = { key: 0 }, gp = { key: 0 }, bp = { key: 0 }, kp = {
  key: 4,
  class: "dt server-footer"
}, wp = { class: "dt-foot" }, Cp = {
  key: 0,
  class: "page-size"
}, $p = ["disabled"], Sp = ["value"], xp = { "aria-live": "polite" }, Vp = {
  key: 3,
  class: "op-actions"
}, Ip = ["onClick"], Pp = {
  key: 4,
  role: "status"
}, Tp = ["href"], Ap = {
  key: 10,
  role: "note"
}, Up = {
  key: 11,
  class: "op-actions"
}, Ep = ["data-action", "disabled", "onClick"], wn = "/v1/api/Receipt/BasedOnInvoice", Op = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    var ut;
    const t = e, l = t.t, n = Al(), a = Al([]), i = T(""), s = T({}), o = T({}), d = Al(), r = Al(), f = T(!1), h = T(""), p = T(""), g = T(!1), y = T(), S = T(), V = T(), b = document.querySelector("#app").dataset.grants.split(" "), A = b.includes("owner"), U = A || b.includes(t.module + ".write"), k = te(() => a.value.find((E) => E.key === i.value)), D = new Set((ut = document.querySelector("#app").dataset.pages) == null ? void 0 : ut.split(/\s+/)), M = te(() => {
      var E;
      return ((E = k.value) == null ? void 0 : E.path) === "/v1/api/Order/WalletTopUps";
    }), L = te(() => {
      var E;
      return ((E = k.value) == null ? void 0 : E.key) === "post /v1/api/Invoice" && D.has("customers") && D.has("inventory");
    }), N = T(!1), Z = T(!1), J = te(() => a.value.find((E) => E.path === t.home && E.method === "get") || a.value.find((E) => E.method === "get")), he = te(() => a.value.filter((E) => E.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|WalletTopUps|Invoice|Receipt|issue|Send)$/.test(E.path))), be = te(() => a.value.filter((E) => E.method === "get" && (t.module === "referral" ? E.path.endsWith("/search") : E.path.endsWith("/Paged") && (t.module === "catalog" ? ["Item", "Unit", "Price", "Currency", "SaleType", "Stock"] : t.module === "customer" ? ["Customer", "CustomerCategory", "RealCustomer", "LegalCustomer", "Phone", "Address"] : []).includes(E.resource)))), ye = te(() => be.value.includes(k.value)), oe = T(), K = te(() => {
      var E;
      return ((E = k.value) == null ? void 0 : E.path) === "/v1/api/Receipt" && k.value.method === "post";
    }), _ = te(() => {
      var E, F;
      return ((E = k.value) == null ? void 0 : E.path) === wn && ((F = oe.value) == null ? void 0 : F.id);
    }), H = te(() => {
      var E, F;
      return Number(((E = o.value) == null ? void 0 : E.discount) || 0) + (((F = o.value) == null ? void 0 : F.drafts) || []).reduce((ve, Oe) => ve + Number(Oe.amount || 0), 0);
    }), x = te(() => {
      var E;
      return (_.value || K.value) && (!((E = o.value.drafts) != null && E.length) || o.value.drafts.some((F) => {
        var ve, Oe;
        return !((ve = F.number) != null && ve.trim()) || !((Oe = F.bankAccountId) != null && Oe.trim()) || !F.date || !(F.amount > 0);
      }) || !o.value.date || _.value && H.value !== Number(oe.value.netPrice) || K.value && !o.value.customerId && !o.value.phoneNumber);
    }), w = {
      "/v1/api/Coupons": { put: "/v1/api/Coupons/{code}" },
      "/referrer-types/search": { put: "/referrer-types/update", post: "/referrer-types/create" }
    };
    function C(E) {
      var Oe, $e;
      const F = (Oe = k.value) == null ? void 0 : Oe.path;
      if (!F || k.value.method !== "get") return;
      const ve = (($e = w[F]) == null ? void 0 : $e[E]) || (ye.value && F.endsWith("/Paged") ? F.replace("/Paged", E === "put" ? "/{id}" : "") : null);
      return a.value.find((rt) => rt.method === E && rt.path === ve);
    }
    const $ = te(() => C("put")), ne = te(() => C("post"));
    function Re(E) {
      const F = be.value.find((ve) => ve.key === E);
      !F || f.value || (N.value = !1, Le.value = void 0, Ae(F), Q());
    }
    function Me(E, F) {
      Fe();
      const ve = Object.values(E.schema.properties || {});
      Z.value = E.method !== "get" && !E.binary && E.schema.type !== "array" && ve.length + E.params.length <= 5 && !ve.some((Oe) => Oe.$ref || ["object", "array"].includes(Oe.type)), Ae(E, F);
    }
    const Le = T();
    function Fe() {
      var E;
      B.value && ((E = k.value) == null ? void 0 : E.method) === "get" && (Le.value = { key: i.value, params: { ...s.value } });
    }
    async function Ue() {
      const E = Pe.value;
      try {
        const F = await Je("/v1/api/Customer/" + encodeURIComponent(E.id));
        if (Pe.value !== E) return;
        r.value ? r.value = F : d.value = F;
      } catch {
        h.value = l("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function at() {
      if (f.value) return;
      Z.value = N.value = !1;
      const E = Le.value;
      Le.value = void 0, E ? (Ae(a.value.find((F) => F.key === E.key)), s.value = E.params, Q()) : J.value && (Ae(J.value), Q());
    }
    const ge = te(() => {
      var $e, rt;
      const E = Pe.value;
      if (!E) return [];
      const F = E.orderId || (t.module === "order" ? E.id : null), ve = E.invoiceId || (t.module === "invoice" ? E.id : null), Oe = E.customerId;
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
          Oe,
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
          t.module === "customer" && ((rt = ($e = k.value) == null ? void 0 : $e.resource) != null && rt.endsWith("Customer")) ? E.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([dt, , , ze]) => ze && dt !== t.anchor && document.getElementById(dt));
    });
    let X;
    function de([E, F, ve, Oe]) {
      const $e = document.getElementById(E);
      $e && (location.hash && (location.hash = E), $e.dispatchEvent(
        new CustomEvent("record", { detail: { path: F, key: ve, value: Oe } })
      ), $e.scrollIntoView({ block: "start" }));
    }
    function I() {
      if (!X || f.value) return;
      const { path: E, key: F, value: ve } = X;
      X = null;
      const Oe = a.value.find(($e) => $e.method === "get" && $e.path === E);
      Oe && (Ae(Oe), s.value[F] = ve, Q());
    }
    function O(E) {
      f.value || (X = E.detail, V.value.open ? I() : V.value.open = !0);
    }
    Vt(() => V.value.addEventListener("record", O)), Ft(() => {
      X = null;
    });
    const B = te(() => {
      const E = d.value;
      return Array.isArray(E) ? E : Array.isArray(E == null ? void 0 : E.items) && !E.id && !E.ticket ? E.items : Array.isArray(E == null ? void 0 : E.keys) ? E.keys : null;
    }), le = T({}), Y = te(
      () => {
        var E;
        return ((E = B.value) == null ? void 0 : E.map((F, ve) => ({
          ...F,
          ...Object.fromEntries(["item", "currency", "saleType", "unit", "category", "city", "province", "country", "primaryUnit", "secondaryUnit"].filter((Oe) => {
            var $e, rt;
            return (($e = F[Oe]) == null ? void 0 : $e.title) || ((rt = F[Oe]) == null ? void 0 : rt.name);
          }).map((Oe) => [Oe, F[Oe].title || F[Oe].name])),
          ...t.module === "referral" && F.typeId ? { referralType: le.value[F.typeId] || "—" } : {},
          _idx: ve
        }))) || [];
      }
    ), ee = te(() => {
      const E = Array.from(new Set(Y.value.flatMap((ve) => Object.keys(ve)))).filter(
        (ve) => ve !== "_idx" && !(["referral", "customer", "discount", "invoice", "order", "payment", "catalog", "licensing"].includes(t.module) && (/Id$/.test(ve) || ve === "id")) && !(t.module === "payment" && ["callbackUrl", "returnUrl"].includes(ve)) && Y.value.some((Oe) => Oe[ve] != null && typeof Oe[ve] != "object")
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
      return [...new Set(F.concat(E))].filter((ve) => E.includes(ve)).map((ve) => {
        var Oe;
        return {
          key: ve,
          label: Ut(ve, l),
          width: 150,
          type: typeof ((Oe = Y.value.find(($e) => $e[ve] != null)) == null ? void 0 : Oe[ve]) == "number" ? "number" : "text",
          format: ($e) => $e == null || $e === "" ? "—" : t.module === "licensing" && ve === "status" ? l({ Active: "فعال", Suspended: "معلق", Revoked: "باطل‌شده", Expired: "منقضی" }[$e] || $e, $e) : t.module === "payment" && ve === "provider" ? { 1: l("سپ", "SEP"), 2: l("ایران تراکنش", "Iran Tarakonesh") }[$e] || $e : t.module === "payment" && ve === "status" ? [null, l("ایجادشده", "Created"), l("در انتظار", "Pending"), l("موفق", "Succeeded"), l("ناموفق", "Failed"), l("لغوشده", "Cancelled"), l("منقضی", "Expired")][$e] || $e : ve === "customerType" && [1, 2].includes(Number($e)) ? Number($e) === 1 ? l("حقیقی", "Individual") : l("حقوقی", "Company") : typeof $e == "boolean" ? $e ? l("بله", "Yes") : l("خیر", "No") : /At(Utc)?$/.test(ve) && typeof $e == "string" && Number.isFinite(Date.parse($e)) ? new Date($e).toLocaleString(l("fa-IR", "en"), { dateStyle: "short", timeStyle: "short" }) : t.module === "referral" && ve === "status" && ["settled", "accrued", "cancelled"].includes($e) ? l({ settled: "تسویه‌شده", accrued: "در انتظار تسویه", cancelled: "لغوشده" }[$e], $e) : t.module === "referral" && ve === "status" && [1, 2].includes($e) ? $e === 1 ? l("فعال", "Active") : l("معلق", "Suspended") : $e
        };
      });
    }), fe = te(() => {
      var E, F, ve;
      return ((ve = (F = (E = n.value) == null ? void 0 : E.servers) == null ? void 0 : F[0]) == null ? void 0 : ve.url) || "";
    }), re = te(
      () => a.value.filter(
        (E) => {
          var F, ve, Oe, $e, rt, dt, ze, qe, ot, Nt;
          return E.path === wn && ((F = k.value) == null ? void 0 : F.resource) === "Invoice" && k.value.method === "get" && ((ve = Pe.value) == null ? void 0 : ve.id) && !Pe.value.isPaid && Pe.value.netPrice > 0 || E.resource === ((Oe = k.value) == null ? void 0 : Oe.resource) && E !== k.value && (E.path.includes("{") || E.params.some((Ce) => Ce.name === "id") || (($e = E.schema.properties) == null ? void 0 : $e.id) || ((rt = E.schema.properties) == null ? void 0 : rt.paymentId)) && !(t.module === "order" && E.path.endsWith((dt = Pe.value) != null && dt.closed ? "/Close" : "/Unclose")) && !(t.module === "licensing" && ((ze = Pe.value) == null ? void 0 : ze.status) === "Revoked" && E.method !== "get") && !(t.module === "licensing" && (E.path.endsWith("/resume") && ((qe = Pe.value) == null ? void 0 : qe.status) !== "Suspended" || E.path.endsWith("/suspend") && ((ot = Pe.value) == null ? void 0 : ot.status) !== "Active")) && !(E.path.startsWith("/attributions/") && ((Nt = Pe.value) == null ? void 0 : Nt.status) !== "accrued") && !E.path.endsWith("/upload") && !E.path.endsWith("/download");
        }
      )
    ), ue = T(!1), ae = T({}), xe = te(() => {
      var E;
      return ((E = k.value) == null ? void 0 : E.method) === "get" ? k.value.params.filter((F) => F.in === "query" && !["pageSize", "pageNumber", "purpose"].includes(F.name)) : [];
    }), pe = te(() => xe.value.filter((E) => s.value[E.name] != null && s.value[E.name] !== ""));
    function Se(E = !1) {
      const F = { ...s.value };
      for (const { name: ve } of xe.value) F[ve] = E ? void 0 : ae.value[ve];
      Ee.value && (F.pageNumber = 1), s.value = F, ue.value = !1, Q();
    }
    const we = te(() => Number(s.value.pageNumber) || 1), Ee = te(
      () => {
        var E;
        return (E = k.value) == null ? void 0 : E.params.some((F) => F.name === "pageNumber");
      }
    ), We = te(
      () => {
        var E, F, ve;
        return ((E = d.value) == null ? void 0 : E.hasNext) ?? (((F = d.value) == null ? void 0 : F.totalCount) != null ? we.value * (d.value.pageSize || s.value.pageSize || 20) < d.value.totalCount : ((ve = B.value) == null ? void 0 : ve.length) >= (s.value.pageSize || 20));
      }
    );
    function Ae(E, F) {
      var ve, Oe, $e, rt, dt;
      if (E) {
        oe.value = F, i.value = E.key, s.value = t.module === "payment" && E === J.value ? { purpose: "" } : {}, o.value = E.schema.type === "array" ? [] : {}, d.value = r.value = S.value = y.value = void 0, h.value = p.value = "";
        for (const ze of E.params) {
          const qe = (F == null ? void 0 : F[ze.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local", includeInactive: t.module === "catalog" ? !0 : void 0 }[ze.name];
          qe != null && (s.value[ze.name] = qe);
        }
        if (K.value) {
          const ze = /* @__PURE__ */ new Date(), qe = new Date(ze.getTime() - ze.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
          o.value = { date: qe, idempotencyKey: crypto.randomUUID(), drafts: [{ date: qe }] };
        }
        if ((ve = E.schema.properties) != null && ve.tenantId && (o.value.tenantId = "local"), F) {
          if (E.method === "put" && !E.path.endsWith("/Status") || E.path === "/licenses/amend")
            for (const ze in E.schema.properties)
              F[ze] != null && (o.value[ze] = JSON.parse(JSON.stringify(F[ze])));
          if (E.method === "put") for (const ze of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit", "currency", "saleType", "item", "unit", "customer"])
            (Oe = E.schema.properties) != null && Oe[ze + "Id"] && (($e = F[ze]) != null && $e.id) && (o.value[ze + "Id"] = F[ze].id);
          if ((rt = E.schema.properties) != null && rt.id && (o.value.id = F.id), E.path === wn) {
            const ze = /* @__PURE__ */ new Date(), qe = new Date(ze.getTime() - ze.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
            o.value = { invoiceId: F.id, date: qe, discount: 0, drafts: [{ date: qe, amount: F.netPrice }] };
          }
          (dt = E.schema.properties) != null && dt.paymentId && (o.value.paymentId = F.id), E.path === "/tickets/reply" && (S.value = F.id), E.method === "get" && E.params.every((ze) => !ze.required || s.value[ze.name]) && Q(), V.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function ft(E) {
      if (g.value = E.target.open, !g.value) {
        Le.value = void 0, Z.value = N.value = !1, r.value = d.value = void 0, y.value = null, s.value = {}, o.value = {};
        return;
      }
      if (f.value) return;
      if (!n.value)
        try {
          n.value = await Je("/admin/docs/" + t.module + "/openapi.json"), a.value = Td(n.value, t.module, l, U, A, t.anchor);
        } catch {
          h.value = l(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (X) {
        I();
        return;
      }
      const F = a.value.find((ve) => ve.path === t.home && ve.method === "get") || a.value.find((ve) => ve.method === "get");
      Ae(F), F && await Q();
    }
    function Qe(E) {
      let F = E.path;
      const ve = new URLSearchParams();
      for (const Oe of E.params) {
        const $e = s.value[Oe.name];
        if (Oe.in === "path") {
          if (!$e || [".", ".."].includes($e) || /[/?#\\]/.test($e))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          F = F.replace("{" + Oe.name + "}", encodeURIComponent($e));
        } else $e != null && $e !== "" && ve.set(Oe.name, $e);
      }
      return E.path === "/tickets/search" && ve.set("preview", "1"), fe.value + F + (ve.size ? "?" + ve : "");
    }
    async function Q() {
      var F, ve, Oe, $e, rt;
      if (f.value) return;
      const E = k.value;
      if (!x.value) {
        if (E.binary && !y.value) {
          h.value = l("فایل را انتخاب کنید.", "Choose a file.");
          return;
        }
        if (!(E.method !== "get" && !await Xt(
          [
            E.title,
            M.value ? o.value.phoneNumber : ((F = oe.value) == null ? void 0 : F.serialNumber) || ((ve = oe.value) == null ? void 0 : ve.number) || ((Oe = oe.value) == null ? void 0 : Oe.code) || s.value.id || o.value.id || o.value.paymentId || o.value.code,
            E.path === "/licenses/renew" && !o.value.expiresAtUtc ? l("با تاریخ خالی مجوز بدون انقضا خواهد بود.", "An empty date removes expiry.") : "",
            E.path.startsWith("/attributions/") && oe.value ? l("کمیسیون", "Commission") + " " + Number(oe.value.commission).toLocaleString(l("fa", "en")) + " " + (o.value.settlementRef || "") : "",
            K.value ? H.value.toLocaleString(l("fa", "en")) : "",
            _.value ? l("با ثبت رسید، فاکتور تسویه می‌شود.", "This receipt settles the invoice.") : "",
            o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
            l("تغییر ثبت شود؟", "Apply this change?")
          ].filter(Boolean).join(" · "),
          E.method === "delete"
        ))) {
          f.value = !0, h.value = p.value = "", d.value = r.value = void 0;
          try {
            let dt = qa(o.value);
            E.binary && (dt = y.value), E.path === "/tickets/reply" && (($e = y.value) != null && $e.length) && (dt.attachments = await rv(fe.value, dt.id, y.value));
            const ze = await Je(
              Qe(E),
              E.method,
              E.method === "get" ? void 0 : dt
            );
            if (!g.value) return;
            if (d.value = ze, t.module === "referral" && E.path === "/referrers/search" && Je(fe.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((qe) => {
              le.value = Object.fromEntries(((qe == null ? void 0 : qe.items) || []).map((ot) => [ot.id, ot.name]));
            }).catch(() => {
            }), E.method !== "get")
              if (Z.value = !1, p.value = l("عملیات انجام شد.", "Saved."), Le.value && a.value.some((qe) => qe.key === Le.value.key && (be.value.includes(qe) || w[qe.path]) && qe.resource === E.resource) && ["put", "post"].includes(E.method)) {
                const qe = Le.value;
                Le.value = void 0, N.value = !1, Ae(a.value.find((ot) => ot.key === qe.key)), s.value = qe.params, d.value = await Je(Qe(k.value)), p.value = l("تغییر ثبت شد.", "Saved.");
              } else if (K.value) {
                Ae(J.value);
                try {
                  d.value = await Je(Qe(J.value)), p.value = l("رسید مستقل ثبت شد.", "Standalone receipt saved.");
                } catch {
                  h.value = l("رسید ثبت شد. فهرست را دوباره باز کنید.", "Receipt saved. Reopen the list.");
                }
              } else if (_.value) {
                const qe = oe.value.id, ot = a.value.find((Nt) => Nt.method === "get" && Nt.path === "/v1/api/Invoice/{id}");
                if (ot) {
                  Ae(ot), s.value.id = qe;
                  try {
                    d.value = await Je(Qe(ot)), p.value = l("رسید ثبت شد.", "Receipt recorded.");
                  } catch {
                    h.value = l("رسید ثبت شد. فاکتور را دوباره باز کنید.", "Receipt saved. Reopen the invoice.");
                  }
                }
              } else if ((rt = oe.value) != null && rt.id && (t.module === "order" && E.path.startsWith("/v1/api/Order/{id}") && E.method !== "delete" || t.module === "licensing" && E.path.startsWith("/licenses/"))) {
                const qe = oe.value.id, ot = a.value.find((Nt) => Nt.method === "get" && Nt.path === (t.module === "order" ? "/v1/api/Order/{id}" : "/licenses/find"));
                if (ot) {
                  Ae(ot), s.value.id = qe;
                  try {
                    d.value = await Je(Qe(ot)), p.value = l("تغییر ثبت شد.", "Saved.");
                  } catch {
                    h.value = l("تغییر ثبت شد. فهرست را دوباره باز کنید.", "Saved. Reopen the list.");
                  }
                }
              } else if ((["/v1/api/Invoice", "/v1/api/Invoice/BasedOnQuotation", "/v1/api/Invoice/BasedOnOrder"].includes(E.path) || M.value) && (ze != null && ze.id)) {
                const qe = a.value.find((ot) => ot.method === "get" && ot.path === (M.value ? "/v1/api/Order/{id}" : "/v1/api/Invoice/{id}"));
                if (qe) {
                  Ae(qe), s.value.id = ze.id;
                  try {
                    d.value = await Je(Qe(qe));
                  } catch {
                    h.value = l("سند ثبت شد. نمایش سند ممکن نشد. فهرست را باز کنید.", "Document saved. Open the list to retry viewing it.");
                  }
                }
              } else E.path === "/tickets/reply" ? (Ae(a.value.find((qe) => qe.path === "/tickets/find")), s.value.id = dt.id, d.value = await Je(Qe(k.value))) : ze || (Ae(
                a.value.find((qe) => qe.path === t.home && qe.method === "get") || a.value.find((qe) => qe.method === "get")
              ), d.value = await Je(Qe(k.value)), p.value = l("تغییر ثبت شد.", "Saved."));
          } catch (dt) {
            h.value = {
              401: l("دوباره وارد شوید.", "Please sign in again."),
              403: l("اجازه این عملیات را ندارید.", "Access denied."),
              404: l("موردی پیدا نشد.", "Not found."),
              409: l("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
            }[dt.status] || dt.message || l("درخواست انجام نشد.", "Request failed.");
          } finally {
            f.value = !1;
          }
        }
      }
    }
    function G(E) {
      s.value.pageNumber = we.value + E, Q();
    }
    function R(E) {
      Fe(), r.value = B.value[E._idx];
      const F = re.value.find(
        (ve) => ve.method === "get" && (ve.path.endsWith("/{id}") || ve.path.endsWith("/find"))
      );
      F && r.value.id && Ae(F, r.value);
    }
    const Ie = te(() => k.value && (k.value !== J.value && !ye.value || !!r.value)), Pe = te(
      () => {
        var E, F, ve;
        return r.value || ((E = d.value) == null ? void 0 : E.ticket) || ((F = d.value) != null && F.id || (ve = d.value) != null && ve.code ? d.value : null);
      }
    );
    return (E, F) => {
      var ve, Oe, $e, rt, dt, ze, qe, ot, Nt;
      return u(), m("details", {
        ref_key: "root",
        ref: V,
        class: "op",
        id: e.anchor,
        onToggle: De(ft, ["self"])
      }, [
        v("summary", null, [
          W(c(e.title) + " ", 1),
          z(U) ? P("", !0) : (u(), m("small", Gh, c(z(l)("فقط خواندن", "Read only")), 1)),
          Ie.value ? (u(), ce(lt, {
            key: 1,
            class: "return-list",
            "icon-label": z(l)("بازگشت به فهرست", "Back to list"),
            disabled: f.value,
            onClick: De(at, ["stop", "prevent"])
          }, {
            default: se(() => [
              j(Be, { name: "chevron-left" })
            ]),
            _: 1
          }, 8, ["icon-label", "disabled"])) : P("", !0)
        ]),
        g.value ? (u(), m(q, { key: 0 }, [
          e.module === "identity" ? (u(), ce(Kh, {
            key: 0,
            t: z(l)
          }, null, 8, ["t"])) : P("", !0),
          j(Fl, {
            message: h.value,
            tone: "danger",
            onDismiss: F[0] || (F[0] = (Ce) => h.value = "")
          }, null, 8, ["message"]),
          j(Fl, {
            message: p.value,
            tone: "success",
            duration: 5e3,
            onDismiss: F[1] || (F[1] = (Ce) => p.value = "")
          }, null, 8, ["message"]),
          e.module === "identity" && k.value === J.value && !N.value ? (u(), m("div", Xh, [
            v("span", null, c(z(l)("نشست‌های فعال مالک", "Active owner sessions")) + " · " + c(((ve = d.value) == null ? void 0 : ve.activeSessions) ?? "–"), 1),
            z(U) && ((Oe = d.value) == null ? void 0 : Oe.activeSessions) > 1 ? (u(), m("button", {
              key: 0,
              onClick: F[2] || (F[2] = (Ce) => Me(a.value.find((je) => je.path === "/admin/api/sessions/others")))
            }, [
              j(Be, { name: "log-out" }),
              W(c(z(l)("خروج سایر نشست‌ها", "End other sessions")), 1)
            ])) : P("", !0)
          ])) : P("", !0),
          k.value ? (u(), m(q, { key: 2 }, [
            v("div", Yh, [
              e.module === "payment" && k.value === J.value && !r.value ? (u(), m("div", Qh, [
                j(Ze, null, {
                  default: se(() => [
                    ke(v("select", {
                      "onUpdate:modelValue": F[3] || (F[3] = (Ce) => s.value.purpose = Ce),
                      disabled: f.value,
                      "aria-label": z(l)("نوع پرداخت", "Payment purpose"),
                      onChange: F[4] || (F[4] = (Ce) => G(1 - we.value))
                    }, [
                      v("option", _h, c(z(l)("همهٔ پرداخت‌ها", "All payments")), 1),
                      v("option", ep, c(z(l)("شارژ کیف پول", "Wallet top-ups")), 1),
                      v("option", tp, c(z(l)("خرید", "Checkout")), 1)
                    ], 40, Zh), [
                      [it, s.value.purpose]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              ye.value && !r.value ? (u(), m("div", lp, [
                j(Ze, null, {
                  default: se(() => [
                    v("select", {
                      class: "resource-list",
                      value: i.value,
                      disabled: f.value,
                      "aria-label": z(l)("نوع فهرست", "List type"),
                      onChange: F[5] || (F[5] = (Ce) => Re(Ce.target.value))
                    }, [
                      (u(!0), m(q, null, ie(be.value, (Ce) => (u(), m("option", {
                        key: Ce.key,
                        value: Ce.key
                      }, c(Ce.title), 9, np))), 128))
                    ], 40, ap)
                  ]),
                  _: 1
                }),
                ne.value && !he.value.includes(ne.value) ? (u(), ce(lt, {
                  key: 0,
                  class: "add-action",
                  disabled: f.value,
                  onClick: F[6] || (F[6] = (Ce) => Me(ne.value))
                }, {
                  default: se(() => [
                    j(Be, { name: "plus" }),
                    W(c(ne.value.title), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"])) : P("", !0)
              ])) : P("", !0),
              v("div", ip, [
                Ie.value ? P("", !0) : (u(), m(q, { key: 0 }, [
                  (u(!0), m(q, null, ie(ye.value && k.value !== J.value ? he.value.filter((Ce) => Ce === ne.value) : he.value, (Ce) => (u(), ce(lt, {
                    class: "add-action",
                    key: Ce.key,
                    disabled: f.value,
                    onClick: (je) => Me(Ce)
                  }, {
                    default: se(() => [
                      j(Be, {
                        name: "plus",
                        size: 16
                      }),
                      W(c(Ce.title), 1)
                    ]),
                    _: 2
                  }, 1032, ["disabled", "onClick"]))), 128)),
                  v("button", {
                    type: "button",
                    class: "link advanced",
                    "aria-expanded": N.value,
                    onClick: F[7] || (F[7] = (Ce) => N.value = !N.value)
                  }, c(z(l)("عملیات پیشرفته", "Advanced actions")), 9, sp)
                ], 64))
              ]),
              !Ie.value && !N.value && xe.value.length ? (u(), m("button", {
                key: 2,
                class: "server-filter",
                disabled: f.value,
                onClick: F[8] || (F[8] = (Ce) => {
                  ae.value = { ...s.value }, ue.value = !0;
                })
              }, [
                j(Be, { name: "funnel" }),
                W(c(z(l)("فیلتر", "Filter")) + " " + c(pe.value.length || ""), 1)
              ], 8, op)) : P("", !0)
            ]),
            ue.value ? (u(), ce(qt, {
              key: 0,
              modelValue: ue.value,
              "onUpdate:modelValue": F[11] || (F[11] = (Ce) => ue.value = Ce),
              drawer: "",
              title: z(l)("فیلتر همهٔ صفحات", "Filter all pages")
            }, {
              default: se(() => [
                v("form", {
                  class: "server-query",
                  onSubmit: F[10] || (F[10] = De((Ce) => Se(), ["prevent"]))
                }, [
                  (u(!0), m(q, null, ie(xe.value, (Ce) => (u(), ce(ka, {
                    key: Ce.name,
                    schema: Ce.schema,
                    doc: n.value,
                    field: Ce.name,
                    modelValue: ae.value[Ce.name],
                    "onUpdate:modelValue": (je) => ae.value[Ce.name] = je,
                    path: k.value.path,
                    t: z(l)
                  }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]))), 128)),
                  v("div", up, [
                    j(lt, { type: "submit" }, {
                      default: se(() => [
                        W(c(z(l)("اعمال فیلتر", "Apply")), 1)
                      ]),
                      _: 1
                    }),
                    v("button", {
                      type: "button",
                      class: "link",
                      onClick: F[9] || (F[9] = (Ce) => Se(!0))
                    }, c(z(l)("پاک کردن", "Clear")), 1)
                  ])
                ], 32)
              ]),
              _: 1
            }, 8, ["modelValue", "title"])) : P("", !0),
            (u(), ce(eo(Z.value ? qt : "div"), dl(Z.value ? { modelValue: !0, title: k.value.title } : {}, {
              "onUpdate:modelValue": F[17] || (F[17] = (Ce) => {
                Ce || at();
              })
            }), {
              default: se(() => {
                var Ce;
                return [
                  Z.value && h.value ? (u(), ce(z(Vl), {
                    key: 0,
                    tone: "danger"
                  }, {
                    default: se(() => [
                      W(c(h.value), 1)
                    ]),
                    _: 1
                  })) : P("", !0),
                  ke(v("form", {
                    class: "action-form",
                    "data-method": k.value.method,
                    onSubmit: De(Q, ["prevent"])
                  }, [
                    v("div", dp, [
                      v("strong", null, [
                        W(c(k.value.title) + " ", 1),
                        oe.value ? (u(), m("bdi", cp, c(oe.value.serialNumber || oe.value.number || oe.value.code || oe.value.title || oe.value.name), 1)) : P("", !0)
                      ]),
                      v("span", null, c(k.value.method === "get" ? z(l)("مشاهده", "Read") : k.value.method === "delete" ? z(l)("حذف", "Delete") : k.value.method === "post" ? z(l)("ثبت یا اجرا", "Submit") : z(l)("ویرایش", "Edit")), 1)
                    ]),
                    ke(v("label", null, [
                      W(c(z(l)("عملیات", "Action")), 1),
                      j(Ze, null, {
                        default: se(() => [
                          v("select", {
                            value: i.value,
                            disabled: f.value,
                            onChange: F[12] || (F[12] = (je) => Ae(a.value.find((gt) => gt.key === je.target.value)))
                          }, [
                            (u(!0), m(q, null, ie(a.value, (je) => (u(), m("option", {
                              key: je.key,
                              value: je.key
                            }, c(je.title), 9, vp))), 128))
                          ], 40, fp)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [$l, N.value || !Z.value && !B.value && k.value === J.value]
                    ]),
                    (u(), m("fieldset", {
                      key: i.value,
                      disabled: f.value,
                      class: "op-fields"
                    }, [
                      (u(!0), m(q, null, ie(k.value.params.filter((je) => !(oe.value && je.in === "path") && (!Ee.value || !["pageNumber", "pageSize"].includes(je.name))), (je) => (u(), ce(ka, {
                        key: je.name,
                        schema: je.schema,
                        doc: n.value,
                        field: je.name,
                        modelValue: s.value[je.name],
                        "onUpdate:modelValue": (gt) => s.value[je.name] = gt,
                        required: je.required,
                        path: k.value.path,
                        t: z(l)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                      K.value ? (u(), m("p", hp, c(z(l)("مشتری یا شمارهٔ همراه او را وارد کنید. جمع واریزها و تخفیف", "Enter a customer or mobile. Payments plus discount")) + " · " + c(H.value.toLocaleString(z(l)("fa", "en"))), 1)) : P("", !0),
                      _.value ? (u(), m("p", pp, [
                        W(c(z(l)("مبلغ فاکتور", "Invoice total")) + " " + c(Number(oe.value.netPrice).toLocaleString(z(l)("fa", "en"))) + " · " + c(z(l)("جمع واریزها و تخفیف", "Payments plus discount")) + " " + c(H.value.toLocaleString(z(l)("fa", "en"))) + " ", 1),
                        x.value ? (u(), m("span", yp, c(z(l)("مشخصات واریز را کامل کنید. جمع باید برابر مبلغ فاکتور باشد.", "Complete the deposits and match the invoice total.")), 1)) : P("", !0)
                      ])) : P("", !0),
                      M.value ? (u(), ce(pv, {
                        key: 2,
                        modelValue: o.value,
                        "onUpdate:modelValue": F[13] || (F[13] = (je) => o.value = je),
                        t: z(l)
                      }, null, 8, ["modelValue", "t"])) : P("", !0),
                      L.value ? (u(), ce(Uv, {
                        key: 3,
                        modelValue: o.value,
                        "onUpdate:modelValue": F[14] || (F[14] = (je) => o.value = je),
                        t: z(l)
                      }, null, 8, ["modelValue", "t"])) : P("", !0),
                      (u(!0), m(q, null, ie(L.value || M.value ? {} : _.value ? Object.fromEntries(Object.entries(k.value.schema.properties).filter(([je]) => ["drafts", "date", "description", "discount"].includes(je))) : k.value.schema.properties, (je, gt) => {
                        var hi;
                        return ke((u(), ce(ka, {
                          key: "b" + gt,
                          schema: je,
                          doc: n.value,
                          field: gt,
                          customer: k.value.schema.properties.customerId ? o.value.customerId || "" : void 0,
                          modelValue: o.value[gt],
                          "onUpdate:modelValue": (Lo) => o.value[gt] = Lo,
                          required: (hi = k.value.schema.required) == null ? void 0 : hi.includes(gt),
                          path: k.value.path,
                          t: z(l)
                        }, null, 8, ["schema", "doc", "field", "customer", "modelValue", "onUpdate:modelValue", "required", "path", "t"])), [
                          [$l, !(K.value && ["idempotencyKey", "invoiceId"].includes(gt)) && !(oe.value && gt === "id" && ["licensing", "referral"].includes(e.module)) && !(Le.value && k.value.method === "put" && (e.module === "referral" && gt === "id" || e.module === "discount" && gt === "code")) && (k.value.path !== "/tickets/reply" || !["attachment", "attachments"].includes(gt))]
                        ]);
                      }), 128)),
                      k.value.schema.type === "array" ? (u(), ce(ka, {
                        key: 4,
                        schema: k.value.schema,
                        doc: n.value,
                        field: "items",
                        modelValue: o.value,
                        "onUpdate:modelValue": F[15] || (F[15] = (je) => o.value = je),
                        path: k.value.path,
                        t: z(l)
                      }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : P("", !0),
                      k.value.binary || k.value.path === "/tickets/reply" ? (u(), ce(ci, {
                        key: 5,
                        modelValue: y.value,
                        "onUpdate:modelValue": F[16] || (F[16] = (je) => y.value = je),
                        max: k.value.path === "/tickets/reply" ? 5 : 1,
                        limit: k.value.path === "/tickets/reply" ? 8388608 : void 0,
                        label: z(l)("پیوست خصوصی", "Private attachment"),
                        disabled: f.value
                      }, null, 8, ["modelValue", "max", "limit", "label", "disabled"])) : P("", !0)
                    ], 8, mp)),
                    k.value.method !== "get" ? (u(), m("small", gp, c(z(l)(
                      "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                      "Amounts in IRR. Review before submitting."
                    )), 1)) : P("", !0),
                    j(lt, {
                      disabled: x.value || (M.value ? !o.value.userId : L.value && (!((Ce = o.value.items) != null && Ce.length) || o.value.items.some((je) => je.netPrice < 0 || !je.itemId) || !Number.isSafeInteger(Math.trunc(o.value.netPrice)))),
                      class: "execute",
                      type: "submit",
                      tone: k.value.method === "delete" ? "danger" : "primary",
                      busy: f.value
                    }, {
                      default: se(() => [
                        W(c(f.value ? z(l)("در حال اجرا…", "Working…") : k.value.title), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled", "tone", "busy"])
                  ], 40, rp), [
                    [$l, N.value || e.module !== "identity" && (k.value.method !== "get" || !Pe.value) && (k.value !== J.value && !ye.value || !B.value && !f.value)]
                  ])
                ];
              }),
              _: 1
            }, 16)),
            e.module === "ticketing" && k.value === J.value && B.value && !N.value ? (u(), ce(Jm, {
              key: 1,
              initial: d.value,
              base: fe.value,
              t: z(l),
              write: z(U)
            }, null, 8, ["initial", "base", "t", "write"])) : B.value && !r.value ? (u(), m(q, { key: 2 }, [
              Ee.value && B.value.length ? (u(), m("small", bp, c(z(l)("جست‌وجو و مرتب‌سازی در صفحهٔ فعلی", "Search and sort this page.")), 1)) : P("", !0),
              ee.value.length ? (u(), ce(Il, {
                key: i.value + we.value,
                title: e.title,
                columns: ee.value,
                rows: Y.value,
                "row-key": "_idx",
                onOpen: R,
                views: ["table", "cards"],
                features: { actions: !0, filters: !Ee.value, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !Ee.value, size: !Ee.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: z(l)("fa", "en")
              }, {
                actions: se(({ row: Ce }) => [
                  $.value ? (u(), ce(xt, {
                    key: 0,
                    icon: "pencil",
                    label: z(l)("ویرایش", "Edit"),
                    disabled: f.value,
                    onClick: (je) => Me($.value, B.value[Ce._idx])
                  }, null, 8, ["label", "disabled", "onClick"])) : P("", !0),
                  j(xt, {
                    icon: "eye",
                    label: z(l)("جزئیات", "Details"),
                    disabled: f.value,
                    onClick: (je) => R(Ce)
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
              Ee.value ? (u(), m("div", kp, [
                v("div", wp, [
                  k.value.params.some((Ce) => Ce.name === "pageSize") ? (u(), m("label", Cp, [
                    W(c(z(l)("ردیف", "Rows")) + " ", 1),
                    j(Ze, null, {
                      default: se(() => [
                        ke(v("select", {
                          "onUpdate:modelValue": F[18] || (F[18] = (Ce) => s.value.pageSize = Ce),
                          disabled: f.value,
                          onChange: F[19] || (F[19] = (Ce) => G(1 - we.value))
                        }, [
                          (u(), m(q, null, ie([10, 20, 50, 100], (Ce) => v("option", {
                            key: Ce,
                            value: Ce
                          }, c(Ce.toLocaleString(z(l)("fa", "en"))), 9, Sp)), 64))
                        ], 40, $p), [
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
                  v("span", xp, c(z(l)("صفحهٔ ", "Page ")) + c(we.value.toLocaleString(z(l)("fa", "en"))), 1),
                  we.value > 1 || We.value ? (u(), ce(z(fa), {
                    key: 1,
                    "model-value": we.value,
                    locale: z(l)("fa", "en"),
                    total: Math.max(we.value + +!!We.value, Math.ceil(((($e = d.value) == null ? void 0 : $e.totalCount) || 0) / (s.value.pageSize || 20))),
                    "onUpdate:modelValue": F[20] || (F[20] = (Ce) => !f.value && G(Ce - we.value))
                  }, null, 8, ["model-value", "locale", "total"])) : P("", !0)
                ])
              ])) : P("", !0)
            ], 64)) : P("", !0),
            ge.value.length ? (u(), m("div", Vp, [
              (u(!0), m(q, null, ie(ge.value, (Ce) => (u(), m("button", {
                class: "link",
                onClick: (je) => de(Ce)
              }, c(Ce[4]), 9, Ip))), 256))
            ])) : P("", !0),
            (rt = d.value) != null && rt.token || (dt = d.value) != null && dt.activationKey ? (u(), m("p", Pp, c(z(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : P("", !0),
            e.module === "customer" && ((ze = Pe.value) != null && ze.id) && ((qe = k.value.resource) != null && qe.endsWith("Customer")) && k.value.method === "get" ? (u(), ce(lh, {
              key: Pe.value.id,
              customer: Pe.value,
              write: z(U),
              t: z(l),
              onReload: Ue
            }, null, 8, ["customer", "write", "t"])) : P("", !0),
            Pe.value && k.value.method === "get" && (["order", "invoice"].includes(e.module) && Array.isArray(Pe.value.items) || e.module === "payment" && Pe.value.amount != null) ? (u(), ce(Yv, {
              key: 6,
              record: Pe.value,
              module: e.module,
              t: z(l)
            }, null, 8, ["record", "module", "t"])) : Pe.value && ["customer", "referral", "discount"].includes(e.module) ? (u(), ce(nm, {
              key: 7,
              record: Pe.value,
              types: le.value,
              module: e.module,
              t: z(l)
            }, null, 8, ["record", "types", "module", "t"])) : (e.module !== "identity" || N.value) && (r.value != null || !B.value && d.value != null) ? (u(), ce(Ln, {
              key: 8,
              value: r.value ?? d.value,
              t: z(l)
            }, null, 8, ["value", "t"])) : P("", !0),
            (ot = d.value) != null && ot.ticket ? (u(!0), m(q, { key: 9 }, ie(d.value.messages, (Ce) => (u(), m(q, null, [
              (u(!0), m(q, null, ie(z(Eo)(Ce), (je, gt) => (u(), m("a", {
                key: je,
                href: fe.value + "/tickets/download?id=" + encodeURIComponent(d.value.ticket.id) + "&file=" + encodeURIComponent(je.slice(6)),
                download: ""
              }, c(z(l)("دریافت پیوست", "Download attachment")) + " · " + c(Ce.authorName) + " · " + c(gt + 1), 9, Tp))), 128))
            ], 64))), 256)) : P("", !0),
            e.module === "payment" && ((Nt = Pe.value) == null ? void 0 : Nt.status) === 3 && z(U) ? (u(), m("p", Ap, c(z(l)("برای استرداد، مرجع پرداخت و مبلغ را با پنل درگاه سپ تطبیق دهید و بازپرداخت را همان‌جا انجام دهید. استرداد خودکار در دسترس نیست.", "Verify the reference and amount in the SEP dashboard and issue the refund there. Automatic refunds are unavailable.")), 1)) : P("", !0),
            Pe.value ? (u(), m("div", Up, [
              (u(!0), m(q, null, ie(re.value, (Ce) => (u(), m("button", {
                "data-action": Ce.key,
                key: Ce.key,
                disabled: f.value,
                onClick: (je) => Me(Ce, Pe.value)
              }, c(Ce.title), 9, Ep))), 128))
            ])) : P("", !0)
          ], 64)) : P("", !0)
        ], 64)) : P("", !0)
      ], 40, Jh);
    };
  }
};
function It(e, t, l, n, a) {
  return (i) => () => me(Op, { module: e, anchor: t, title: i(l, n), home: a, t: i });
}
const Rp = It("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), Mp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Rp
}, Symbol.toStringTag, { value: "Module" })), Np = ["id"], jp = { class: "place-actions" }, Dp = { key: 1 }, Lp = { key: 1 }, fi = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], l = T([]), n = T([]), a = T(!1), i = T(""), s = T(""), o = T({}), d = T(!1), r = T(!1), f = te(() => l.value.map(ls)), h = te(() => t[e.depth]), p = te(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...h.value.code ? [{ key: h.value.code, label: h.value.caption, width: 140 }] : []]);
    async function g(A, U = "GET", k) {
      const D = await fetch("/v1/api/" + A, { method: U, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: k && JSON.stringify(k) });
      if (!D.ok) throw Error(D.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return U === "GET" ? D.json() : null;
    }
    let y;
    async function S() {
      y == null || y.abort();
      const A = y = new AbortController(), U = e.depth;
      a.value = !0, i.value = "";
      try {
        const [k, D] = await Promise.all([qn(t[U].api, A.signal), U ? qn(t[U - 1].api, A.signal) : []]);
        if (A.signal.aborted) return;
        n.value = k.map((M) => ({ ...M, parent: ls(M.province || M.country || {}).label })), l.value = D;
      } catch {
        A.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        A === y && (a.value = !1);
      }
    }
    function V(A = {}, U = !1) {
      var k, D;
      i.value = s.value = "", o.value = { ...A, parentId: ((k = A.province) == null ? void 0 : k.id) || ((D = A.country) == null ? void 0 : D.id) }, r.value = U, d.value = !0;
    }
    async function b() {
      var N, Z;
      if (a.value) return;
      const { id: A, name: U } = o.value;
      if (!(U != null && U.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: k, code: D } = h.value, M = l.value.find((J) => J.id === o.value.parentId);
      if (e.depth && !M && !r.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const L = { name: U.trim(), countryId: e.depth === 1 ? M == null ? void 0 : M.id : (N = M == null ? void 0 : M.country) == null ? void 0 : N.id, provinceId: e.depth === 2 ? M == null ? void 0 : M.id : void 0 };
      D && (L[D] = ((Z = o.value[D]) == null ? void 0 : Z.trim()) || null), a.value = !0;
      try {
        await g(k + (A ? "/" + A : ""), r.value ? "DELETE" : A ? "PUT" : "POST", r.value ? void 0 : L), d.value = !1, s.value = r.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (J) {
        i.value = J.message;
        return;
      } finally {
        a.value = !1;
      }
      await S();
    }
    return (A, U) => (u(), m("details", {
      id: e.anchor,
      class: "places",
      onToggle: U[8] || (U[8] = De((k) => k.target.open && S(), ["self"]))
    }, [
      v("summary", null, c(h.value.title), 1),
      d.value ? P("", !0) : (u(), ce(Fl, {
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
      (u(), ce(Il, {
        "action-width": 170,
        key: e.depth,
        title: h.value.title,
        rows: n.value,
        columns: p.value,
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
            onClick: U[2] || (U[2] = (k) => V())
          }, {
            default: se(() => [
              W(c(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: se(({ row: k }) => [
          v("div", jp, [
            j(xt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: a.value,
              onClick: (D) => V(k)
            }, null, 8, ["label", "disabled", "onClick"]),
            j(xt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: a.value,
              onClick: (D) => V(k, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      j(qt, {
        modelValue: d.value,
        "onUpdate:modelValue": [
          U[6] || (U[6] = (k) => d.value = k),
          U[7] || (U[7] = (k) => i.value = "")
        ],
        title: h.value.title
      }, {
        default: se(() => [
          v("form", {
            onSubmit: De(b, ["prevent"])
          }, [
            i.value ? (u(), ce(z(Vl), {
              key: 0,
              tone: "danger"
            }, {
              default: se(() => [
                W(c(i.value), 1)
              ]),
              _: 1
            })) : P("", !0),
            r.value ? (u(), m("p", Dp, c(o.value.name) + " · " + c(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (u(), m(q, { key: 2 }, [
              j(_e, {
                modelValue: o.value.name,
                "onUpdate:modelValue": U[3] || (U[3] = (k) => o.value.name = k),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (u(), ce(Kt, {
                key: 0,
                modelValue: o.value.parentId,
                "onUpdate:modelValue": U[4] || (U[4] = (k) => o.value.parentId = k),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: f.value,
                disabled: !!o.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : P("", !0),
              e.depth && o.value.id ? (u(), m("small", Lp, c(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : P("", !0),
              h.value.code ? (u(), ce(_e, {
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
              default: se(() => [
                W(c(r.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
              ]),
              _: 1
            }, 8, ["tone", "busy"])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 40, Np));
  }
}, qp = (e) => () => me(fi, { t: e, depth: 2, anchor: "cities" }), Fp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: qp
}, Symbol.toStringTag, { value: "Module" })), Bp = It("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), zp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Bp
}, Symbol.toStringTag, { value: "Module" })), Wp = { class: "library" }, Hp = ["data-bytes"], Kp = { dir: "ltr" }, Jp = ["max", "value", "aria-label"], Gp = {
  key: 0,
  class: "resume-media"
}, Xp = ["max", "value", "aria-label"], Yp = ["disabled"], Qp = ["disabled"], Zp = ["disabled"], _p = {
  key: 2,
  class: "file-actions"
}, ey = ["disabled"], ty = ["disabled"], ly = ["disabled"], ay = ["disabled", "aria-pressed"], ny = ["disabled"], iy = { key: 0 }, sy = { key: 1 }, oy = { value: "" }, uy = {
  key: 3,
  role: "alert"
}, ry = ["disabled"], dy = ["aria-label"], cy = ["aria-pressed", "disabled", "onClick"], fy = { value: "" }, vy = ["disabled"], my = {
  key: 4,
  role: "alert"
}, hy = { role: "status" }, py = { class: "media-cards" }, yy = ["aria-pressed", "onClick"], gy = { key: 0 }, by = ["src", "alt"], ky = { key: 2 }, wy = { key: 5 }, Cy = {
  key: 6,
  class: "pair"
}, $y = ["disabled"], Sy = ["disabled"], xy = ["src", "alt"], Vy = ["href"], Iy = {
  key: 1,
  role: "alert"
}, Py = ["disabled"], Ty = ["disabled"], Mo = /* @__PURE__ */ zl({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, n = T([]), a = T([]), i = T(0), s = T(0), o = T(0), d = T(0), r = T(""), f = T(""), h = T(!1), p = T(!1), g = T(""), y = T(""), S = T(!1), V = T(), b = T(), A = T(""), U = T(!!e.picker), k = (ge) => "/media/library/" + ge;
    function D(ge) {
      return ge < 1024 ? ge.toLocaleString(e.t("fa", "en")) + " B" : Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        ge >= 1073741824 ? ge / 1073741824 : ge >= 1048576 ? ge / 1048576 : ge / 1024
      ) + (ge >= 1073741824 ? " GiB" : ge >= 1048576 ? " MiB" : " KiB");
    }
    async function M(ge, X = "GET", de) {
      const I = await fetch("/api/v1/media" + ge, {
        method: X,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": de instanceof Blob ? "application/octet-stream" : "application/json"
        },
        body: de,
        cache: "no-store"
      });
      if (!I.ok) throw I.status;
      if (I.status !== 204) return I.json();
    }
    async function L(ge) {
      if (!p.value) {
        p.value = !0, g.value = "", y.value = "";
        try {
          await ge();
        } catch (X) {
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
          g.value = de[Number(X)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          p.value = !1;
        }
      }
    }
    const N = T([]), Z = T(!1), J = T(""), he = T(""), be = T(!1), ye = te(() => Array.from(new Set(a.value.flatMap((ge) => ge.split("/").map((X, de, I) => I.slice(0, de + 1).join("/")))))), oe = te(() => ye.value.filter((ge) => ge.split("/").slice(0, -1).join("/") === f.value)), K = te(() => f.value ? f.value.split("/").map((ge, X, de) => de.slice(0, X + 1).join("/")) : []);
    function _(ge) {
      f.value = A.value = ge, r.value = "", h.value = !1, L(() => C());
    }
    function H(ge) {
      if (e.picker) return l("pick", ge.id);
      if (!Z.value) return Ue(ge);
      N.value = N.value.includes(ge) ? N.value.filter((X) => X !== ge) : [...N.value, ge];
    }
    function x(ge) {
      g.value = "", J.value = ge, he.value = ge === "rename" ? f.value : ge === "create" && f.value ? f.value + "/" : "", be.value = !0;
    }
    function w() {
      L(async () => {
        const ge = J.value === "move";
        await M("?organize=1", "POST", JSON.stringify({
          action: J.value,
          source: ge || J.value === "create" ? "" : f.value,
          destination: he.value.trim(),
          files: ge ? N.value.map(({ id: X, revision: de }) => ({ id: X, revision: de })) : []
        })), f.value = A.value = J.value === "remove" ? K.value.at(-2) || "" : he.value.trim(), be.value = Z.value = !1, r.value = "", h.value = !1, await C(), y.value = e.t("تغییرات ذخیره شد.", "Changes saved.");
      });
    }
    async function C(ge = 0) {
      const X = await M(
        "?" + new URLSearchParams({
          q: r.value,
          folder: f.value,
          unused: h.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(ge)
        })
      );
      N.value = [], n.value = X.files, a.value = X.folders, i.value = X.used, s.value = X.quota, o.value = X.total, d.value = ge;
    }
    const $ = T(), ne = T(0);
    let Re = "";
    function Me() {
      location.hash === "#library" && !e.picker && L(() => C());
    }
    Vt(() => window.addEventListener("hashchange", Me)), Ft(() => window.removeEventListener("hashchange", Me)), Vt(() => L(async () => {
      await C();
      try {
        const ge = await di(e.picker);
        Re = ge.key, $.value = ge.pending;
      } catch {
        Re = "";
      }
    }));
    function Le() {
      L(async () => {
        await za(Re, $.value, M, () => {
        }, !0), $.value = void 0, b.value = void 0;
      });
    }
    function Fe() {
      var X;
      const ge = ((X = $.value) == null ? void 0 : X.file) || b.value;
      ge && L(async () => {
        var O;
        const de = ((O = $.value) == null ? void 0 : O.params) || { name: ge.name, imageOnly: String(!!e.picker), public: String(U.value), folder: A.value };
        if (!$.value && Re && ge.size > 0 && ge.size <= 67108864 && crypto.randomUUID)
          try {
            $.value = await uv(Re, ge, de);
          } catch {
            Re = "";
          }
        const I = $.value ? await za(Re, $.value, M, (B) => ne.value = B) : await Ba(() => M("?" + new URLSearchParams(de), "POST", ge));
        $.value = void 0, A.value = de.folder, r.value = "", f.value = A.value, h.value = !1, b.value = void 0, await C(), y.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + I.name, e.picker && I.thumbnail && l("pick", I.id);
      });
    }
    function Ue(ge) {
      g.value = "", V.value = { ...ge }, S.value = !0;
    }
    async function at(ge = !1) {
      const X = V.value;
      ge && !await Xt(e.t("فایل حذف شود؟ ", "Delete file? ") + X.name) || L(async () => {
        await M(
          "/" + X.id,
          ge ? "DELETE" : "PUT",
          JSON.stringify({
            name: X.name,
            folder: X.folder,
            public: X.public,
            alt: X.alt,
            revision: X.revision
          })
        ), S.value = !1, await C(), y.value = e.t("انجام شد.", "Done.");
      });
    }
    return (ge, X) => (u(), m("div", Wp, [
      v("div", {
        class: "media-space",
        "data-bytes": i.value
      }, [
        v("strong", null, c(e.t("فضای مصرف‌شده", "Storage used")), 1),
        v("span", null, c((s.value ? i.value / s.value : 0).toLocaleString(e.t("fa", "en"), { style: "percent", maximumFractionDigits: 3 })), 1),
        v("bdi", Kp, c(D(i.value)) + " / " + c(D(s.value)), 1),
        v("small", null, c(i.value.toLocaleString(e.t("fa", "en"))) + " " + c(e.t("بایت با احتساب پیش‌نمایش‌ها و پیوست‌ها", "bytes including previews and attachments")), 1),
        v("progress", {
          class: nt({ occupied: i.value > 0 }),
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 10, Jp)
      ], 8, Hp),
      $.value ? (u(), m("div", Gp, [
        v("bdi", null, c($.value.file.name), 1),
        v("span", null, c($.value.params.folder || e.t("ریشه", "Root")) + " · " + c($.value.params.public === "true" ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")), 1),
        v("progress", {
          max: $.value.file.size,
          value: ne.value,
          "aria-label": e.t("بارگذاری", "Upload")
        }, null, 8, Xp),
        v("button", {
          disabled: p.value,
          onClick: Fe
        }, c(e.t("ادامهٔ بارگذاری", "Resume upload")), 9, Yp),
        v("button", {
          disabled: p.value,
          onClick: Le
        }, c(e.t("لغو", "Cancel")), 9, Qp)
      ])) : (u(), m("form", {
        key: 1,
        class: "media-tools",
        onSubmit: De(Fe, ["prevent"])
      }, [
        j(ci, {
          modelValue: b.value,
          "onUpdate:modelValue": X[0] || (X[0] = (de) => b.value = de),
          disabled: p.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        j(_e, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: A.value,
          "onUpdate:modelValue": X[1] || (X[1] = (de) => A.value = de),
          dir: "ltr",
          class: "folder-path",
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? P("", !0) : (u(), ce(fl, {
          key: 0,
          kind: "switch",
          modelValue: U.value,
          "onUpdate:modelValue": X[2] || (X[2] = (de) => U.value = de)
        }, {
          default: se(() => [
            W(c(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        v("button", {
          class: "add-action",
          disabled: p.value || !b.value
        }, c(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, Zp)
      ], 32)),
      v("small", null, c(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      e.picker ? P("", !0) : (u(), m("div", _p, [
        v("button", {
          class: "add-action",
          disabled: p.value,
          onClick: X[3] || (X[3] = (de) => x("create"))
        }, c(e.t("پوشهٔ جدید", "New folder")), 9, ey),
        f.value ? (u(), m("button", {
          key: 0,
          disabled: p.value,
          onClick: X[4] || (X[4] = (de) => x("rename"))
        }, c(e.t("تغییر مسیر پوشه", "Rename folder")), 9, ty)) : P("", !0),
        f.value && !oe.value.length && !o.value ? (u(), m("button", {
          key: 1,
          disabled: p.value,
          onClick: X[5] || (X[5] = (de) => x("remove"))
        }, c(e.t("حذف پوشهٔ خالی", "Remove empty folder")), 9, ly)) : P("", !0),
        v("button", {
          disabled: p.value,
          "aria-pressed": Z.value,
          onClick: X[6] || (X[6] = (de) => {
            Z.value = !Z.value, N.value = [];
          })
        }, c(Z.value ? e.t("لغو انتخاب", "Cancel") : e.t("انتخاب چند فایل", "Select files")), 9, ay),
        N.value.length ? (u(), m("button", {
          key: 2,
          disabled: p.value,
          onClick: X[7] || (X[7] = (de) => x("move"))
        }, c(e.t("انتقال", "Move")) + " · " + c(N.value.length.toLocaleString(e.t("fa", "en"))), 9, ny)) : P("", !0)
      ])),
      j(qt, {
        modelValue: be.value,
        "onUpdate:modelValue": X[10] || (X[10] = (de) => be.value = de),
        title: e.t("مدیریت پوشه‌ها", "Manage folders")
      }, {
        default: se(() => [
          v("form", {
            class: "staff-card-form",
            onSubmit: De(w, ["prevent"])
          }, [
            J.value === "remove" ? (u(), m("p", iy, [
              W(c(e.t("پوشهٔ خالی حذف شود؟", "Delete empty folder?")) + " ", 1),
              v("bdi", null, c(f.value), 1)
            ])) : J.value === "move" ? (u(), m("label", sy, [
              W(c(e.t("مقصد", "Destination")), 1),
              j(Ze, null, {
                default: se(() => [
                  ke(v("select", {
                    "onUpdate:modelValue": X[8] || (X[8] = (de) => he.value = de),
                    dir: "ltr",
                    class: "folder-path"
                  }, [
                    v("option", oy, c(e.t("ریشه", "Root")), 1),
                    (u(!0), m(q, null, ie(ye.value, (de) => (u(), m("option", { key: de }, c(de), 1))), 128))
                  ], 512), [
                    [it, he.value]
                  ])
                ]),
                _: 1
              })
            ])) : (u(), ce(_e, {
              key: 2,
              modelValue: he.value,
              "onUpdate:modelValue": X[9] || (X[9] = (de) => he.value = de),
              dir: "ltr",
              class: "folder-path",
              label: e.t("مسیر جدید پوشه", "New folder path"),
              required: "",
              maxlength: "180"
            }, null, 8, ["modelValue", "label"])),
            g.value ? (u(), m("p", uy, c(g.value), 1)) : P("", !0),
            v("button", { disabled: p.value }, c(J.value === "remove" ? e.t("حذف", "Delete") : e.t("ذخیره", "Save")), 9, ry)
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"]),
      a.value.length ? (u(), m("nav", {
        key: 3,
        class: "folder-strip",
        "aria-label": e.t("پوشه‌ها", "Folders")
      }, [
        (u(!0), m(q, null, ie(["", ...K.value, ...oe.value], (de) => (u(), m("button", {
          type: "button",
          "aria-pressed": f.value === de,
          disabled: p.value,
          onClick: (I) => _(de)
        }, [
          j(Be, {
            name: "folder-open",
            size: 17
          }),
          W(c(de.split("/").pop() || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, cy))), 256))
      ], 8, dy)) : P("", !0),
      v("form", {
        class: "media-tools media-search",
        onSubmit: X[15] || (X[15] = De((de) => L(() => C()), ["prevent"]))
      }, [
        j(_e, {
          modelValue: r.value,
          "onUpdate:modelValue": X[11] || (X[11] = (de) => r.value = de),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        v("label", null, [
          W(c(e.t("پوشه", "Folder")), 1),
          j(Ze, null, {
            default: se(() => [
              ke(v("select", {
                "onUpdate:modelValue": X[12] || (X[12] = (de) => f.value = de),
                onChange: X[13] || (X[13] = (de) => _(f.value))
              }, [
                v("option", fy, c(e.t("همه", "All")), 1),
                (u(!0), m(q, null, ie(ye.value, (de) => (u(), m("option", { key: de }, c(de), 1))), 128))
              ], 544), [
                [it, f.value]
              ])
            ]),
            _: 1
          })
        ]),
        j(fl, {
          modelValue: h.value,
          "onUpdate:modelValue": X[14] || (X[14] = (de) => h.value = de)
        }, {
          default: se(() => [
            W(c(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        v("button", { disabled: p.value }, c(e.t("جست‌وجو در رسانه", "Find media")), 9, vy)
      ], 32),
      g.value && !S.value && !be.value ? (u(), m("p", my, c(g.value), 1)) : P("", !0),
      v("p", hy, c(p.value ? e.t("در حال پردازش…", "Working…") : y.value), 1),
      v("div", py, [
        (u(!0), m(q, null, ie(n.value, (de) => (u(), m("button", {
          key: de.id,
          type: "button",
          class: "asset",
          "aria-pressed": Z.value ? N.value.includes(de) : void 0,
          onClick: (I) => H(de)
        }, [
          Z.value ? (u(), m("span", gy, c(N.value.includes(de) ? e.t("✓ انتخاب شد", "✓ Selected") : e.t("انتخاب", "Select")), 1)) : P("", !0),
          de.thumbnail ? (u(), m("img", {
            key: 1,
            src: k(de.id) + "?thumb=1",
            alt: de.alt,
            loading: "lazy"
          }, null, 8, by)) : (u(), m("bdi", ky, c(de.mime), 1)),
          X[25] || (X[25] = W()),
          v("bdi", null, c(de.name), 1),
          v("small", null, c(de.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + c(D(de.size + de.thumbnail)) + " · " + c(de.references) + " " + c(e.t("ارجاع", "links")), 1)
        ], 8, yy))), 128))
      ]),
      !o.value && !p.value ? (u(), m("p", wy, c(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : P("", !0),
      o.value > 30 ? (u(), m("div", Cy, [
        v("button", {
          type: "button",
          disabled: !d.value,
          onClick: X[16] || (X[16] = (de) => L(() => C(d.value - 30)))
        }, c(e.t("قبلی", "Previous")), 9, $y),
        v("button", {
          type: "button",
          disabled: d.value + 30 >= o.value,
          onClick: X[17] || (X[17] = (de) => L(() => C(d.value + 30)))
        }, c(e.t("بعدی", "Next")), 9, Sy)
      ])) : P("", !0),
      j(qt, {
        modelValue: S.value,
        "onUpdate:modelValue": X[24] || (X[24] = (de) => S.value = de),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: se(() => [
          V.value ? (u(), m("form", {
            key: 0,
            onSubmit: X[23] || (X[23] = De((de) => at(), ["prevent"]))
          }, [
            v("bdi", null, c(V.value.id), 1),
            V.value.thumbnail ? (u(), m("img", {
              key: 0,
              src: k(V.value.id) + "?thumb=1",
              alt: V.value.alt
            }, null, 8, xy)) : P("", !0),
            j(_e, {
              required: "",
              modelValue: V.value.name,
              "onUpdate:modelValue": X[18] || (X[18] = (de) => V.value.name = de),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            j(_e, {
              modelValue: V.value.folder,
              "onUpdate:modelValue": X[19] || (X[19] = (de) => V.value.folder = de),
              dir: "ltr",
              class: "folder-path",
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            j(_e, {
              modelValue: V.value.alt,
              "onUpdate:modelValue": X[20] || (X[20] = (de) => V.value.alt = de),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            j(fl, {
              modelValue: V.value.public,
              "onUpdate:modelValue": X[21] || (X[21] = (de) => V.value.public = de),
              disabled: !!V.value.references
            }, {
              default: se(() => [
                W(c(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            v("a", {
              href: k(V.value.id) + "?download=1"
            }, c(e.t("دریافت فایل", "Download")), 9, Vy),
            g.value ? (u(), m("p", Iy, c(g.value), 1)) : P("", !0),
            v("button", { disabled: p.value }, c(e.t("ذخیرهٔ فایل", "Save file")), 9, Py),
            v("button", {
              class: "link",
              type: "button",
              disabled: p.value || !!V.value.references,
              onClick: X[22] || (X[22] = (de) => at(!0))
            }, c(e.t("حذف فایل", "Delete file")), 9, Ty)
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
    return (i, s) => a ? (u(), m(q, { key: 0 }, [
      v("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => l.value = !0)
      }, c(e.label), 1),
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
            }, null, 8, ["t"])) : P("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64)) : P("", !0);
  }
}), Ay = ["id"], Uy = ["aria-pressed", "onClick"], Ey = { class: "pub-grid" }, Oy = ["placeholder", "aria-label"], Ry = { class: "pub-line" }, My = { key: 0 }, Ny = ["onClick", "aria-pressed"], jy = ["title"], Dy = {
  key: 0,
  "aria-hidden": "true"
}, Ly = ["value"], qy = { key: 0 }, Fy = { key: 0 }, By = { class: "pub-line" }, zy = ["aria-label"], Wy = {
  key: 0,
  class: "pub-check"
}, Hy = ["onUpdate:modelValue"], Ky = ["value"], Jy = { class: "pub-line" }, Gy = ["src"], Xy = ["onClick"], Yy = { key: 6 }, Qy = { class: "pub-line" }, Zy = ["onUpdate:modelValue", "aria-label"], _y = { class: "pub-check" }, eg = ["disabled"], tg = ["href"], lg = ["disabled"], ag = {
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
    }, i = T([]), s = T([]), o = T([]), d = T([]), r = T({}), f = T("page"), h = T("header"), p = T(!1), g = T(""), y = T(""), S = T(""), V = T(""), b = T({}), A = T({}), U = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function k(x) {
      const w = x ? { ...i.value.find((C) => C.id === x.id) || x } : t ? {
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
      r.value = {
        title: "",
        parent: "",
        position: 0,
        image: "",
        published: !1,
        ...w
      }, V.value = (w.tags || []).join("، ");
      for (const C of Object.keys(U)) {
        const $ = w[C] ? new Date(w[C]) : null, ne = $ ? new Date($.getTime() - $.getTimezoneOffset() * 6e4).toISOString() : "";
        b.value[C] = ne.slice(0, 10), A.value[C] = ne.slice(11, 16) || "00:00";
      }
    }
    k();
    async function D(x, w = "GET", C) {
      const $ = await fetch(x, {
        method: w,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: C ? JSON.stringify(C) : void 0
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
    async function M(x) {
      if (!p.value) {
        p.value = !0, g.value = "";
        try {
          await x();
        } catch (w) {
          g.value = w.message;
        } finally {
          p.value = !1;
        }
      }
    }
    async function L() {
      const [x, w, C] = await Promise.all([
        D(l),
        D("/api/v1/catalog/taxonomy"),
        t ? D("/api/v1/content") : null
      ]);
      i.value = x, o.value = w.terms, s.value = C || x, await N();
    }
    async function N() {
      const x = await D(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(S.value)
      ), w = d.value.filter(
        (C) => {
          var $;
          return r.value.target === C.id || (($ = r.value.products) == null ? void 0 : $.includes(C.id));
        }
      );
      d.value = [
        ...new Map([...w, ...x].map((C) => [C.id, C])).values()
      ];
    }
    function Z(x) {
      t ? h.value = x : f.value = x, y.value = "", g.value = "", k();
    }
    const J = te(
      () => i.value.filter(
        (x) => t ? x.location === h.value : x.kind === f.value
      )
    );
    function he(x, w) {
      const C = [x.title || x.name];
      let $ = x.parent;
      for (; $ && C.length < 10; ) {
        const ne = w.find((Re) => Re.id === $);
        if (!ne) break;
        C.unshift(ne.title || ne.name), $ = ne.parent;
      }
      return C.join(" / ");
    }
    const be = te(() => {
      const x = t ? J.value : i.value.filter((Me) => Me.kind === "category"), w = /* @__PURE__ */ new Map(), C = new Set(x.map((Me) => Me.id));
      for (const Me of x) {
        const Le = C.has(Me.parent) ? Me.parent : "";
        w.has(Le) || w.set(Le, []), w.get(Le).push(Me);
      }
      const $ = [], ne = /* @__PURE__ */ new Set();
      function Re(Me, Le, Fe) {
        for (const Ue of (w.get(Me) || []).sort((at, ge) => at.position - ge.position || at.title.localeCompare(ge.title, "fa"))) {
          if (ne.has(Ue.id)) continue;
          ne.add(Ue.id);
          const at = Fe || Ue.id === r.value.id;
          $.push({ ...Ue, depth: Le, omit: at, label: he(Ue, x), branch: w.has(Ue.id) }), Re(Ue.id, Le + 1, at);
        }
      }
      return Re("", 0, !1), $;
    }), ye = te(() => be.value.filter((x) => !x.omit)), oe = te(() => (t || f.value === "category" ? be.value : J.value.map((w) => ({ ...w, label: he(w, i.value), depth: 0 }))).filter((w) => jt(w.label).includes(jt(y.value))));
    function K(x) {
      const w = x === "product" ? d.value : x === "brand" || x === "category" ? o.value.filter(($) => $.kind === x) : s.value.filter(
        ($) => $.kind === (x === "topic" ? "category" : x)
      ), C = w.map(($) => ({ value: $.id, label: he($, w) }));
      if (x === "product")
        for (const $ of t ? [r.value.target] : r.value.products || [])
          $ && !C.some((ne) => ne.value === $) && C.push({
            value: $,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + $.slice(0, 8)
          });
      return C;
    }
    async function _(x = !1) {
      if (!x && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        g.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const w = { ...r.value };
      delete w.label, !(x && !await Xt(e.t("این مورد حذف شود؟", "Delete this entry?"))) && M(async () => {
        if (!t) {
          w.tags = V.value.split(/[,،]/).map((C) => C.trim()).filter(Boolean);
          for (const C of Object.keys(U))
            w[C] = b.value[C] ? (/* @__PURE__ */ new Date(
              b.value[C] + "T" + (A.value[C] || "00:00")
            )).toISOString() : null;
        }
        await D(
          l + (w.id ? "/" + w.id : ""),
          x ? "DELETE" : w.id ? "PUT" : "POST",
          x ? { revision: w.revision } : w
        ), k(), await L(), g.value = x ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function H(x) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[x.kind] + "/" + encodeURIComponent(x.slug);
    }
    return (x, w) => (u(), m("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: w[25] || (w[25] = De((C) => C.target.open && M(L), ["self"]))
    }, [
      v("summary", null, c(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      v("nav", null, [
        (u(!0), m(q, null, ie(t ? a : n, (C, $) => (u(), m("button", {
          "aria-pressed": $ === (t ? h.value : f.value),
          onClick: (ne) => Z(String($))
        }, c(C), 9, Uy))), 256))
      ]),
      v("div", Ey, [
        v("div", null, [
          ke(v("input", {
            type: "search",
            "onUpdate:modelValue": w[0] || (w[0] = (C) => y.value = C),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, Oy), [
            [He, y.value]
          ]),
          v("div", Ry, [
            v("button", {
              class: "link",
              onClick: w[1] || (w[1] = (C) => k())
            }, c(e.t("＋ مورد جدید", "New entry")), 1),
            v("button", {
              class: "link",
              onClick: w[2] || (w[2] = (C) => M(L))
            }, c(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !oe.value.length && !p.value ? (u(), m("p", My, c(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : P("", !0),
          v("ul", null, [
            (u(!0), m(q, null, ie(oe.value, (C) => (u(), m("li", {
              key: C.id,
              class: nt({ child: C.depth }),
              style: rl({ paddingInlineStart: Math.min(C.depth, 5) * 14 + "px" })
            }, [
              v("button", {
                type: "button",
                class: "link",
                onClick: ($) => k(C),
                "aria-pressed": r.value.id === C.id
              }, [
                v("bdi", {
                  title: C.label
                }, [
                  C.depth ? (u(), m("span", Dy, "↳ ")) : P("", !0),
                  W(c(C.depth && !y.value ? C.title : C.label), 1)
                ], 8, jy),
                v("small", null, c(C.published ? C.start && Date.parse(C.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : C.end && Date.parse(C.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, Ny)
            ], 6))), 128))
          ])
        ]),
        (u(), m("form", {
          onSubmit: w[24] || (w[24] = De((C) => _(), ["prevent"])),
          key: r.value.id || f.value + h.value
        }, [
          v("label", null, [
            W(c(e.t("عنوان", "Title")), 1),
            ke(v("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": w[3] || (w[3] = (C) => r.value.title = C),
              dir: "auto"
            }, null, 512), [
              [He, r.value.title]
            ])
          ]),
          t ? (u(), m(q, { key: 0 }, [
            v("label", null, [
              W(c(e.t("نوع مقصد", "Destination type")), 1),
              j(Ze, null, {
                default: se(() => [
                  ke(v("select", {
                    name: "destination",
                    "onUpdate:modelValue": w[4] || (w[4] = (C) => r.value.kind = C),
                    onChange: w[5] || (w[5] = (C) => {
                      r.value.target = "", r.value.auto = !1;
                    })
                  }, [
                    (u(), m(q, null, ie(n, (C, $) => v("option", { value: $ }, c(C), 9, Ly)), 64))
                  ], 544), [
                    [it, r.value.kind]
                  ])
                ]),
                _: 1
              })
            ]),
            r.value.kind === "link" ? (u(), m("label", qy, [
              W(c(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              ke(v("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": w[6] || (w[6] = (C) => r.value.target = C),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [He, r.value.target]
              ])
            ])) : P("", !0)
          ], 64)) : (u(), m(q, { key: 1 }, [
            v("label", null, [
              W(c(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              ke(v("input", {
                name: "slug",
                "onUpdate:modelValue": w[7] || (w[7] = (C) => r.value.slug = C),
                dir: "auto"
              }, null, 512), [
                [He, r.value.slug]
              ])
            ]),
            f.value === "banner" ? (u(), m("label", Fy, [
              W(c(e.t("پیوند بنر", "Banner URL")), 1),
              ke(v("input", {
                dir: "ltr",
                "onUpdate:modelValue": w[8] || (w[8] = (C) => r.value.link = C)
              }, null, 512), [
                [He, r.value.link]
              ])
            ])) : (u(), m(q, { key: 1 }, [
              v("label", null, [
                W(c(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                ke(v("textarea", {
                  "onUpdate:modelValue": w[9] || (w[9] = (C) => r.value.summary = C),
                  rows: "2"
                }, null, 512), [
                  [He, r.value.summary]
                ])
              ]),
              v("label", null, [
                W(c(e.t("متن", "Body")), 1),
                ke(v("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": w[10] || (w[10] = (C) => r.value.body = C),
                  rows: "6"
                }, null, 512), [
                  [He, r.value.body]
                ])
              ])
            ], 64)),
            f.value === "article" ? (u(), m(q, { key: 2 }, [
              v("label", null, [
                W(c(e.t("نویسنده", "Author")), 1),
                ke(v("input", {
                  "onUpdate:modelValue": w[11] || (w[11] = (C) => r.value.author = C)
                }, null, 512), [
                  [He, r.value.author]
                ])
              ]),
              v("label", null, [
                W(c(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                ke(v("input", {
                  "onUpdate:modelValue": w[12] || (w[12] = (C) => V.value = C)
                }, null, 512), [
                  [He, V.value]
                ])
              ])
            ], 64)) : P("", !0)
          ], 64)),
          t || f.value === "category" || f.value === "article" ? (u(), ce(Kt, {
            key: 2,
            searchable: "",
            modelValue: r.value.parent,
            "onUpdate:modelValue": w[13] || (w[13] = (C) => r.value.parent = C),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...ye.value.map((C) => ({ label: C.label, value: C.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : P("", !0),
          (t ? r.value.kind === "product" : ["collection", "article", "page"].includes(f.value)) ? (u(), m(q, { key: 3 }, [
            v("div", By, [
              ke(v("input", {
                "onUpdate:modelValue": w[14] || (w[14] = (C) => S.value = C),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: w[15] || (w[15] = Gt(De((C) => M(N), ["prevent"]), ["enter"]))
              }, null, 40, zy), [
                [He, S.value]
              ]),
              v("button", {
                type: "button",
                class: "link",
                onClick: w[16] || (w[16] = (C) => M(N))
              }, c(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? P("", !0) : (u(), ce(Kt, {
              key: 0,
              modelValue: r.value.products,
              "onUpdate:modelValue": w[17] || (w[17] = (C) => r.value.products = C),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: K("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : P("", !0),
          t && !["group", "link"].includes(r.value.kind) ? (u(), m(q, { key: 4 }, [
            j(Kt, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: r.value.target,
              "onUpdate:modelValue": w[18] || (w[18] = (C) => r.value.target = C),
              options: K(r.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(r.value.kind) ? (u(), m("label", Wy, [
              ke(v("input", {
                type: "checkbox",
                "onUpdate:modelValue": w[19] || (w[19] = (C) => r.value.auto = C)
              }, null, 512), [
                [La, r.value.auto]
              ]),
              W(c(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : P("", !0)
          ], 64)) : P("", !0),
          !t && f.value === "collection" ? (u(), m(q, { key: 5 }, [
            (u(), m(q, null, ie(["category", "brand"], (C) => v("label", null, [
              W(c(C === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              j(Ze, null, {
                default: se(() => [
                  ke(v("select", {
                    "onUpdate:modelValue": ($) => r.value[C] = $
                  }, [
                    w[26] || (w[26] = v("option", { value: "" }, "—", -1)),
                    (u(!0), m(q, null, ie(K(C), ($) => (u(), m("option", {
                      value: $.value
                    }, c($.label), 9, Ky))), 256))
                  ], 8, Hy), [
                    [it, r.value[C]]
                  ])
                ]),
                _: 2
              }, 1024)
            ])), 64)),
            v("label", null, [
              W(c(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              ke(v("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": w[20] || (w[20] = (C) => r.value.maxPrice = C)
              }, null, 512), [
                [
                  He,
                  r.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : P("", !0),
          (u(!0), m(q, null, ie(t ? ["image", "icon"] : f.value === "banner" ? ["image", "mobile"] : ["image"], (C) => (u(), m("div", Jy, [
            r.value[C] ? (u(), m("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + r.value[C] + "?thumb=1",
              alt: ""
            }, null, 8, Gy)) : P("", !0),
            j(Wa, {
              t: e.t,
              label: C === "icon" ? e.t("انتخاب آیکون", "Pick icon") : C === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: ($) => r.value[C] = $
            }, null, 8, ["t", "label", "onPick"]),
            r.value[C] ? (u(), m("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: ($) => r.value[C] = ""
            }, c(e.t("برداشتن", "Remove")), 9, Xy)) : P("", !0)
          ]))), 256)),
          v("label", null, [
            W(c(e.t("ترتیب", "Position")), 1),
            ke(v("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": w[21] || (w[21] = (C) => r.value.position = C),
              required: ""
            }, null, 512), [
              [
                He,
                r.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? P("", !0) : (u(), m("details", Yy, [
            v("summary", null, c(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (u(), m(q, null, ie(U, (C, $) => v("div", Qy, [
              j(Fa, {
                modelValue: b.value[$],
                "onUpdate:modelValue": (ne) => b.value[$] = ne,
                label: C,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              ke(v("input", {
                type: "time",
                "onUpdate:modelValue": (ne) => A.value[$] = ne,
                "aria-label": C
              }, null, 8, Zy), [
                [He, A.value[$]]
              ])
            ])), 64))
          ])),
          v("label", _y, [
            ke(v("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": w[22] || (w[22] = (C) => r.value.published = C)
            }, null, 512), [
              [La, r.value.published]
            ]),
            W(c(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          v("button", { disabled: p.value }, c(e.t("ذخیره تغییرها", "Save entry")), 9, eg),
          !t && r.value.id && r.value.published && f.value !== "banner" ? (u(), m("a", {
            key: 7,
            href: H(r.value),
            target: "_blank",
            rel: "noopener"
          }, c(e.t("مشاهده در فروشگاه", "Open storefront")), 9, tg)) : P("", !0),
          r.value.id ? (u(), m("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: p.value,
            onClick: w[23] || (w[23] = (C) => _(!0))
          }, c(e.t("حذف مورد", "Delete entry")), 9, lg)) : P("", !0),
          v("p", ag, c(p.value ? e.t("در حال دریافت…", "Loading…") : g.value), 1)
        ], 32))
      ])
    ], 40, Ay));
  }
}), ng = (e) => () => me(No, { t: e, module: "content" }), ig = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
  return () => me("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    me("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? me(Mo, { t: e }) : null
  ]);
}, hg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mg
}, Symbol.toStringTag, { value: "Module" })), pg = It("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), yg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: pg
}, Symbol.toStringTag, { value: "Module" })), gg = (e) => () => me(fi, { t: e, depth: 0, anchor: "locations" }), bg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: gg
}, Symbol.toStringTag, { value: "Module" })), kg = It("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), wg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: kg
}, Symbol.toStringTag, { value: "Module" })), Cg = (e) => () => me(No, { t: e, module: "navigation" }), $g = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
    var g, y;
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
    ], o = new Set((y = (g = document.querySelector("#app")) == null ? void 0 : g.dataset.pages) == null ? void 0 : y.split(/\s+/)), d = T({}), r = T({});
    o.has("popular") && s.splice(4, 0, { key: "likes", label: t.t("علاقه‌مندی", "Saved"), width: 105 });
    function f(S, V) {
      location.hash = V + "?item=" + encodeURIComponent(S.id);
    }
    async function h(S) {
      var A, U;
      const V = S.filter((k) => !(k.id in d.value)).map((k) => k.id);
      if (o.has("popular") && V.length) {
        for (const k of V) d.value[k] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams(V.map((k) => ["item", k]))).then((k) => k.ok ? k.json() : null).then((k) => {
          if (k != null && k.counts) for (const D of V) d.value[D] = k.counts[D] ?? 0;
        }).catch(() => {
        });
      }
      const b = new URLSearchParams();
      for (const k of S) !k.photo && !(k.id in r.value) && (r.value[k.id] = null, b.append("preview", k.id));
      if (b.size)
        try {
          const k = await fetch("/api/v1/catalog/variants?" + b);
          if (!k.ok) throw Error();
          for (const D of (await k.json()).rows) r.value[D.item.id] = ((U = (A = D.images) == null ? void 0 : A[0]) == null ? void 0 : U.url) || null;
        } catch {
        }
    }
    const p = te(() => t.rows.map((S) => {
      var V, b;
      return {
        likes: d.value[S.item.id] ?? "—",
        id: S.item.id,
        title: S.item.title,
        code: S.item.code,
        price: S.price / (i ? 10 : 1),
        stock: S.item.totalInventory,
        barcode: S.item.barcode,
        photo: ((b = (V = S.images) == null ? void 0 : V[0]) == null ? void 0 : b.url) || r.value[S.item.id],
        state: S.item.isActive ? S.item.isSellable ? S.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: S
      };
    }));
    return (S, V) => (u(), ce(Il, {
      "action-width": 198,
      onVisible: h,
      rows: p.value,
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
          onClick: V[0] || (V[0] = (b) => l())
        }, {
          default: se(() => [
            W(c(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": se(({ row: b }) => [
        v("span", {
          class: nt(["state-chip", b.source.item.isActive && b.source.item.isSellable && b.stock > 0 ? "success" : "warning"])
        }, c(b.state), 3)
      ]),
      "cell-price": se(({ value: b }) => [
        W(c(z(a).format(b)), 1)
      ]),
      "cell-stock": se(({ value: b }) => [
        W(c(z(a).format(b)), 1)
      ]),
      actions: se(({ row: b }) => [
        v("div", Ag, [
          z(o).has("ratings") ? (u(), ce(xt, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: (A) => f(b, "ratings")
          }, null, 8, ["label", "onClick"])) : P("", !0),
          z(o).has("reviews") ? (u(), ce(xt, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: (A) => f(b, "reviews")
          }, null, 8, ["label", "onClick"])) : P("", !0),
          j(xt, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + b.title,
            onClick: (A) => S.$emit("edit", b.source)
          }, null, 8, ["label", "onClick"]),
          j(xt, {
            icon: "trash",
            tone: "danger",
            label: e.t("حذف ", "Delete ") + b.title,
            onClick: (A) => S.$emit("remove", b.source)
          }, null, 8, ["label", "onClick"])
        ])
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function Eg(e) {
  const t = T(""), l = T(), n = T([]), a = T([]), i = T(), s = T(""), o = T(!1);
  async function d(g) {
    if (!(o.value || !await Xt(e("این قلم حذف شود؟ ", "Delete this item? ") + g.item.title + " · " + g.item.code))) {
      o.value = !0;
      try {
        const y = await fetch("/v1/api/Item/" + encodeURIComponent(g.item.id), { method: "DELETE", headers: { "X-Carvanak": "1", "Content-Type": "application/json" } });
        if (!y.ok) {
          s.value = y.status === 409 ? e("کالا موجودی یا دادهٔ وابسته دارد.", "Item still in use.") : e("حذف انجام نشد. مجوز و وابستگی‌ها را بررسی کنید.", "Could not delete item.");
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
    const y = await g.json();
    n.value = y.rows, a.value = y.units;
  }
  function f() {
    var y;
    const g = location.hash.slice(1);
    if (g === "products" && (i.value = void 0), g.startsWith("products-edit-")) {
      i.value = n.value.find((V) => V.item.id === g.slice(14)), l.value = void 0, t.value = "";
      const S = i.value;
      S && !((y = S.images) != null && y.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(S.item.id)).then((V) => V.json()).then((V) => {
        var b, A, U;
        i.value === S && (t.value = ((U = (A = (b = V.rows[0]) == null ? void 0 : b.images) == null ? void 0 : A[0]) == null ? void 0 : U.url) || "");
      }).catch(() => {
      });
    }
  }
  window.addEventListener("hashchange", f), window.addEventListener("product-created", async () => {
    try {
      await r(), s.value = e("کالا ثبت شد.", "Product created.");
    } catch {
      s.value = e("فهرست را تازه کنید.", "Refresh the list.");
    }
  }), r().then(f).catch(() => s.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function h(g) {
    g.preventDefault();
    const y = i.value;
    if (!y || o.value) return;
    const S = new FormData(g.target), V = (A) => S.get(A) === "" ? null : Number(S.get(A)), b = {
      Media: l.value,
      Revision: y.revision,
      Code: S.get("code"),
      Barcode: S.get("barcode") || null,
      IsActive: S.has("active"),
      IsSellable: S.has("sellable"),
      Price: V("price"),
      Stock: V("stock"),
      TaxRate: V("tax"),
      DutyRate: V("duty"),
      PrimaryUnitId: S.get("primary") || null,
      SecondaryUnitId: S.get("secondary") || null,
      UnitsRatio: V("ratio"),
      ConsumerFee: V("consumerFee"),
      Weight: V("weight"),
      Volume: V("volume")
    };
    o.value = !0;
    try {
      const A = await fetch("/api/v1/catalog/variants/" + y.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(b) });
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
  function p(g) {
    var A, U;
    const y = g.item, S = (k, D, M, L = "number", N = {}) => me("label", [k, me("input", { type: L, name: D, value: M, dir: "ltr", min: 0, step: "any", ...N })]), V = (k, D, M) => me("label", [k, me(Ze, {}, () => me("select", { name: D, value: (M == null ? void 0 : M.id) || "" }, [me("option", { value: "" }, "—"), ...a.value.map((L) => me("option", { value: L.id }, L.title))]))]), b = (k, D, M) => me("label", { class: "check" }, [me("input", { type: "checkbox", name: k, checked: M }), D]);
    return me("form", { key: y.id, onSubmit: h }, [
      me("h2", y.title),
      t.value && !((A = l.value) != null && A.length) ? me("img", { src: t.value, alt: y.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : me("div", { class: "gallery" }, (l.value ?? ((U = g.images) == null ? void 0 : U.map((k) => k.url)) ?? []).map((k, D, M) => me("div", { key: k }, [
        me("img", { src: k, alt: y.title, width: 72, height: 72 }),
        me("button", { type: "button", class: "link", disabled: D === 0, onClick: () => l.value = [k, ...M.filter((L) => L !== k)] }, e("تصویر اصلی", "Cover")),
        me("button", { type: "button", class: "link", onClick: () => l.value = M.filter((L) => L !== k) }, e("برداشتن", "Remove"))
      ]))),
      me(Wa, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (k) => {
        var M;
        const D = l.value ?? ((M = g.images) == null ? void 0 : M.map((L) => L.url)) ?? [];
        l.value = Array.from(/* @__PURE__ */ new Set([...D, "/media/library/" + k]));
      } }),
      me("div", { class: "pair" }, [S(e("کد کالا", "SKU"), "code", y.code, "text", { required: !0 }), S(e("بارکد", "Barcode"), "barcode", y.barcode, "text")]),
      me("div", { class: "pair" }, [S(e("قیمت به ریال", "Price in IRR"), "price", g.price, "number", { required: !0, min: 1, step: 1 }), S(e("موجودی", "Stock"), "stock", y.totalInventory, "number", { required: !0, step: 1 })]),
      me("div", { class: "pair" }, [V(e("واحد اصلی", "Primary unit"), "primary", y.primaryUnit), V(e("واحد دوم", "Secondary unit"), "secondary", y.secondaryUnit)]),
      me("div", { class: "pair" }, [S(e("وزن", "Weight"), "weight", y.weight), S(e("حجم", "Volume"), "volume", y.volume)]),
      S(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", y.consumerFee),
      S(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", y.unitsRatio),
      me("div", { class: "pair" }, [S(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", y.taxRate), S(e("نرخ عوارض", "Duty rate"), "duty", y.dutyRate)]),
      me("div", { class: "pair" }, [b("active", e("فعال", "Active"), y.isActive), b("sellable", e("قابل فروش", "Sellable"), y.isSellable)]),
      me("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      me("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => me("section", { id: "products" }, [
    s.value ? me("p", { role: "status" }, s.value) : null,
    i.value ? p(i.value) : me(Ug, { rows: n.value, t: e, onRemove: d, onEdit: (g) => {
      s.value = "", location.hash = "products-edit-" + g.item.id;
    } })
  ]);
}
const Og = "after", Rg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Eg,
  placement: Og
}, Symbol.toStringTag, { value: "Module" })), Mg = (e) => () => me(fi, { t: e, depth: 1, anchor: "provinces" }), Ng = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Mg
}, Symbol.toStringTag, { value: "Module" })), jg = ["id"], Dg = {
  key: 0,
  class: "subject-heading"
}, Lg = ["src"], qg = ["href"], Fg = { href: "#products" }, Bg = {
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
    const t = e.kind === "reviews", l = "/checkout/api/" + (t ? "moderation" : "ratings/pending"), n = t ? e.t("بررسی دیدگاه‌ها", "Reviews") : e.t("بررسی امتیازها", "Ratings"), a = T([]), i = T(!1), s = T(""), o = T(""), d = T(), r = T(""), f = T(!1), h = T(), p = [
      { key: "title", label: e.t("محصول", "Product"), width: 210 },
      { key: "code", label: e.t("کد", "Code"), width: 110 },
      ...t ? [{ key: "author", label: e.t("مشتری", "Customer"), width: 150 }, { key: "text", label: e.t("دیدگاه", "Review"), width: 260 }, { key: "reply", label: e.t("پاسخ", "Reply"), width: 190 }] : [{ key: "score", label: e.t("امتیاز", "Rating"), width: 140 }]
    ];
    let g = 0;
    async function y() {
      var k, D;
      const [V, b] = location.hash.slice(1).split("?"), A = ++g;
      if (V !== e.kind) return;
      const U = o.value = new URLSearchParams(b).get("item") || "";
      i.value = !0, s.value = "", a.value = [], d.value = null;
      try {
        const M = await Je(l + "?authors=1&item=" + encodeURIComponent(U)), L = t ? M.reviews : M, N = new Set(L.map((he) => t ? he.item : he.kind === "product" ? he.key : null).filter(Boolean));
        U && N.add(U);
        const Z = new URLSearchParams();
        for (const he of N) Z.append("preview", he);
        const J = /* @__PURE__ */ new Map();
        if (Z.size) {
          const he = await Je("/api/v1/catalog/variants?" + Z).catch(() => null);
          for (const be of (he == null ? void 0 : he.rows) || []) J.set(be.item.id, { title: be.item.title, code: be.item.code, photo: (D = (k = be.images) == null ? void 0 : k[0]) == null ? void 0 : D.url });
        }
        if (A !== g) return;
        d.value = J.get(U), a.value = L.map((he, be) => {
          var ye, oe, K, _;
          return { ...he, ...J.get(he.item || he.key) || { title: ((oe = (ye = M.items) == null ? void 0 : ye[be]) == null ? void 0 : oe.name) || (he.kind === "seller" ? e.t("فروشگاه", "Store") : e.t("کالای خارج از دسترس", "Unavailable product")), code: ((_ = (K = M.items) == null ? void 0 : K[be]) == null ? void 0 : _.code) || "–" }, author: he.author || e.t("مشتری", "Customer"), score: "★".repeat(he.stars || 0) };
        }), U || window.dispatchEvent(new CustomEvent(e.kind + "-count", { detail: L.length }));
      } catch {
        A === g && (s.value = e.t("صف بررسی در دسترس نیست.", "Queue unavailable."));
      } finally {
        A === g && (i.value = !1);
      }
    }
    async function S(V, b) {
      if (!(i.value || b === !1 && !await Xt(e.t("این مورد رد شود؟", "Reject this entry?")))) {
        i.value = !0, s.value = "";
        try {
          await Je(l + "/" + V.id, "put", b === void 0 ? { reply: r.value.trim() } : { approve: b }), f.value = !1, await y();
        } catch {
          s.value = e.t("تغییر ثبت نشد. دوباره تلاش کنید.", "Could not save.");
        } finally {
          i.value = !1;
        }
      }
    }
    return Vt(() => {
      window.addEventListener("hashchange", y), y();
    }), Ft(() => {
      g++, window.removeEventListener("hashchange", y);
    }), (V, b) => {
      var A, U, k;
      return u(), m("section", { id: e.kind }, [
        v("h2", null, c(z(n)), 1),
        o.value ? (u(), m("div", Dg, [
          (A = d.value) != null && A.photo ? (u(), m("img", {
            key: 0,
            src: d.value.photo,
            alt: "",
            width: "50",
            height: "50"
          }, null, 8, Lg)) : P("", !0),
          v("strong", null, c((U = d.value) == null ? void 0 : U.title) + " · " + c((k = d.value) == null ? void 0 : k.code), 1),
          v("a", {
            href: "#" + e.kind
          }, c(e.t("همه", "All")), 9, qg),
          v("a", Fg, c(e.t("بازگشت به کالاها", "Products")), 1)
        ])) : P("", !0),
        s.value && !f.value ? (u(), m("p", Bg, c(s.value), 1)) : i.value ? (u(), m("p", zg, c(e.t("در حال دریافت…", "Loading…")), 1)) : a.value.length ? (u(), ce(Il, {
          key: 3,
          columns: p,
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
            v("div", Wg, [
              t ? (u(), ce(xt, {
                key: 0,
                icon: "reply",
                label: e.t("پاسخ", "Reply"),
                onClick: (M) => {
                  h.value = D, r.value = D.reply || "", f.value = !0;
                }
              }, null, 8, ["label", "onClick"])) : P("", !0),
              j(xt, {
                icon: "check",
                tone: "success",
                label: e.t("انتشار", "Publish"),
                onClick: (M) => S(D, !0)
              }, null, 8, ["label", "onClick"]),
              j(xt, {
                icon: "x",
                tone: "danger",
                label: e.t("رد", "Reject"),
                onClick: (M) => S(D, !1)
              }, null, 8, ["label", "onClick"])
            ])
          ]),
          _: 1
        }, 8, ["rows", "title", "locale"])) : (u(), m("p", Hg, c(e.t("موردی در انتظار بررسی نیست.", "Queue empty.")), 1)),
        t ? (u(), ce(qt, {
          key: 5,
          modelValue: f.value,
          "onUpdate:modelValue": b[2] || (b[2] = (D) => f.value = D),
          title: e.t("پاسخ به دیدگاه", "Reply to review")
        }, {
          default: se(() => {
            var D;
            return [
              v("form", {
                class: "reply-editor",
                onSubmit: b[1] || (b[1] = De((M) => S(h.value), ["prevent"]))
              }, [
                v("blockquote", null, c((D = h.value) == null ? void 0 : D.text), 1),
                v("label", null, [
                  W(c(e.t("پاسخ تا زمان انتشار فقط برای نویسنده دیده می‌شود.", "Only the author sees this until publication.")), 1),
                  ke(v("textarea", {
                    required: "",
                    maxlength: "1000",
                    "onUpdate:modelValue": b[0] || (b[0] = (M) => r.value = M)
                  }, null, 512), [
                    [He, r.value]
                  ])
                ]),
                s.value ? (u(), m("p", Kg, c(s.value), 1)) : P("", !0),
                v("button", {
                  class: "add-action",
                  disabled: i.value || !r.value.trim()
                }, c(e.t("ثبت پاسخ", "Save reply")), 9, Jg)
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
    return (t, l) => (u(), ce(jo, {
      t: e.t,
      kind: "ratings"
    }, null, 8, ["t"]));
  }
}, Xg = (e) => () => me(Gg, { t: e }), Yg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Xg
}, Symbol.toStringTag, { value: "Module" })), Qg = It("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), Zg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Qg
}, Symbol.toStringTag, { value: "Module" })), _g = {
  __name: "Reviews",
  props: ["t"],
  setup(e) {
    return (t, l) => (u(), ce(jo, {
      t: e.t,
      kind: "reviews"
    }, null, 8, ["t"]));
  }
}, eb = (e) => () => me(_g, { t: e }), tb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
}, fb = ["inert"], vb = { key: 0 }, mb = { value: "" }, hb = ["disabled", "value"], pb = {
  key: 1,
  class: "pair"
}, yb = {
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
    ], n = T("category"), a = T([]), i = T([]), s = T(), o = T(""), d = T(!1), r = T(""), f = T(""), h = T(!1), p = T([]), g = T(), y = T(), S = T(""), V = T(""), b = te(() => {
      const H = [];
      function x(w, C) {
        for (const $ of w) {
          const ne = C + $.name;
          H.push({ id: $.id, name: ne }), x($.children || [], ne + " / ");
        }
      }
      return x(i.value, ""), H;
    }), A = te(() => a.value.filter((H) => H.kind === "brand")), U = te(() => a.value.filter((H) => H.kind === "attribute")), k = te(() => {
      const H = new Map(b.value.map((x) => [x.id, x.name]));
      return a.value.filter((x) => x.kind === n.value).map((x) => {
        var w;
        return {
          id: x.id,
          name: x.name,
          slug: x.slug,
          position: x.position,
          parent: H.get(x.parent || "") || e.t("ریشه", "Root"),
          type: ((w = l.find(([C]) => C === x.type)) == null ? void 0 : w[1]) || "—"
        };
      });
    }), D = te(() => [
      { key: "name", label: e.t("نام", "Name") },
      ...n.value === "category" ? [{ key: "parent", label: e.t("مسیر والد", "Parent path") }] : [],
      ...n.value === "attribute" ? [{ key: "type", label: e.t("نوع مقدار", "Value type") }] : [{ key: "slug", label: e.t("نامک", "Slug") }],
      { key: "position", label: e.t("ترتیب", "Position"), type: "number" }
    ]);
    function M(H) {
      var C;
      const x = new Map(a.value.map(($) => [$.id, $.parent])), w = /* @__PURE__ */ new Set();
      for (; H && !w.has(H); ) {
        if (H === ((C = s.value) == null ? void 0 : C.id)) return !0;
        w.add(H), H = x.get(H) || "";
      }
      return !1;
    }
    async function L(H, x = "GET", w) {
      const C = await fetch("/api/v1/catalog/" + H, {
        method: x,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(w),
        cache: "no-store"
      });
      if (!C.ok) throw C.status;
      if (C.status !== 204) return C.json();
    }
    async function N(H) {
      if (!d.value) {
        d.value = !0, r.value = "", f.value = "";
        try {
          await H();
        } catch (x) {
          f.value = x === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : x === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : x === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          d.value = !1;
        }
      }
    }
    async function Z() {
      const H = await L("taxonomy");
      a.value = H.terms, i.value = H.tree, h.value = !0;
    }
    function J(H = "") {
      var w;
      const x = a.value.find((C) => C.id === H);
      s.value = x ? { ...x, parent: x.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: n.value,
        ...n.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((w = x == null ? void 0 : x.options) == null ? void 0 : w.join(`
`)) || "";
    }
    function he(H) {
      N(async () => {
        n.value = H, s.value = void 0, g.value = void 0, y.value = void 0, await Z(), H === "group" && await oe("");
      });
    }
    function be() {
      N(async () => {
        const H = { ...s.value };
        H.kind === "attribute" && (H.options = H.type === "choice" ? o.value.split(/\r?\n/).map((x) => x.trim()).filter(Boolean) : []), await L(H.id ? "terms/" + H.id : "terms", H.id ? "PUT" : "POST", H), s.value = void 0, await Z(), r.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function ye(H) {
      const x = a.value.find((w) => w.id === H);
      await Xt(e.t("حذف شود؟ ", "Delete? ") + x.name) && N(async () => {
        await L("terms/" + x.id, "DELETE", { revision: x.revision }), s.value = void 0, await Z(), r.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function oe(H) {
      const x = await L(
        "groups?" + (H ? "after=" + H + "&" : "") + "q=" + encodeURIComponent(S.value)
      );
      p.value = x, V.value = H, g.value = void 0, y.value = void 0;
    }
    function K(H) {
      N(async () => {
        const x = await L("groups/" + H.id);
        g.value = H, y.value = x;
      });
    }
    function _() {
      N(async () => {
        const H = y.value, x = Object.fromEntries(
          Object.entries(H.values).filter(([, w]) => w == null ? void 0 : w.trim())
        );
        await L("groups/" + g.value.id, "PUT", {
          ...H,
          values: x,
          primary: H.categories.length === 1 ? H.categories[0] : H.categories.length ? H.primary : ""
        }), H.revision++, r.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (H, x) => {
      var w, C;
      return u(), m("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: x[21] || (x[21] = ($) => {
          $.target.open && !h.value && he("category");
        })
      }, [
        v("summary", null, c(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        s.value ? (u(), m("div", ub, [
          v("strong", null, c(s.value.id ? e.t("ویرایش", "Edit") : e.t("افزودن", "Add")) + " · " + c((w = t.find(($) => $[0] === n.value)) == null ? void 0 : w[1]), 1),
          v("button", {
            class: "return-list",
            "aria-label": e.t("بازگشت به فهرست", "Back to list"),
            onClick: x[2] || (x[2] = ($) => s.value = void 0)
          }, [
            j(Be, { name: "chevron-left" })
          ], 8, rb)
        ])) : (u(), m("div", nb, [
          j(Ze, null, {
            default: se(() => [
              v("select", {
                class: "resource-list",
                value: n.value,
                disabled: d.value,
                "aria-label": e.t("نوع فهرست", "List type"),
                onChange: x[0] || (x[0] = ($) => he($.target.value))
              }, [
                (u(), m(q, null, ie(t, ([$, ne]) => v("option", {
                  key: $,
                  value: $
                }, c(ne), 9, sb)), 64))
              ], 40, ib)
            ]),
            _: 1
          }),
          n.value !== "group" ? (u(), m("button", {
            key: 0,
            type: "button",
            class: "add-action",
            disabled: d.value,
            onClick: x[1] || (x[1] = ($) => J())
          }, [
            j(Be, { name: "plus" }),
            W(c(e.t("افزودن", "Add")), 1)
          ], 8, ob)) : P("", !0)
        ])),
        f.value ? (u(), m("p", db, c(f.value), 1)) : P("", !0),
        r.value ? (u(), m("p", cb, c(r.value), 1)) : P("", !0),
        h.value ? (u(), m("div", {
          key: 4,
          class: "tax-grid",
          inert: d.value
        }, [
          n.value !== "group" ? (u(), m(q, { key: 0 }, [
            s.value ? (u(), m("form", {
              key: s.value.id,
              class: "term-editor",
              onSubmit: De(be, ["prevent"])
            }, [
              j(_e, {
                modelValue: s.value.name,
                "onUpdate:modelValue": x[4] || (x[4] = ($) => s.value.name = $),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              j(_e, {
                modelValue: s.value.slug,
                "onUpdate:modelValue": x[5] || (x[5] = ($) => s.value.slug = $),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              j(_e, {
                modelValue: s.value.position,
                "onUpdate:modelValue": x[6] || (x[6] = ($) => s.value.position = $),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              n.value === "category" ? (u(), m("label", vb, [
                W(c(e.t("والد", "Parent")), 1),
                j(Ze, null, {
                  default: se(() => [
                    ke(v("select", {
                      "onUpdate:modelValue": x[7] || (x[7] = ($) => s.value.parent = $)
                    }, [
                      v("option", mb, c(e.t("ریشه", "Root")), 1),
                      (u(!0), m(q, null, ie(b.value, ($) => (u(), m("option", {
                        key: $.id,
                        disabled: M($.id),
                        value: $.id
                      }, c($.name), 9, hb))), 128))
                    ], 512), [
                      [it, s.value.parent]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              n.value !== "attribute" ? (u(), m("div", pb, [
                j(_e, {
                  modelValue: s.value.image,
                  "onUpdate:modelValue": x[8] || (x[8] = ($) => s.value.image = $),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                j(_e, {
                  modelValue: s.value.icon,
                  "onUpdate:modelValue": x[9] || (x[9] = ($) => s.value.icon = $),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                j(Wa, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: x[10] || (x[10] = ($) => {
                    s.value && (s.value.image = $);
                  })
                }, null, 8, ["t", "label"]),
                j(Wa, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: x[11] || (x[11] = ($) => {
                    s.value && (s.value.icon = $);
                  })
                }, null, 8, ["t", "label"]),
                s.value.image ? (u(), m("small", yb, "media/taxonomy/" + c(s.value.image) + ".webp", 1)) : P("", !0),
                s.value.icon ? (u(), m("small", gb, "media/icons/" + c(s.value.icon) + ".webp", 1)) : P("", !0)
              ])) : (u(), m(q, { key: 2 }, [
                v("label", null, [
                  W(c(e.t("نوع مقدار", "Value type")), 1),
                  j(Ze, null, {
                    default: se(() => [
                      ke(v("select", {
                        "onUpdate:modelValue": x[12] || (x[12] = ($) => s.value.type = $)
                      }, [
                        (u(), m(q, null, ie(l, ([$, ne]) => v("option", {
                          key: $,
                          value: $
                        }, c(ne), 9, bb)), 64))
                      ], 512), [
                        [it, s.value.type]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                s.value.type === "choice" ? (u(), m("label", kb, [
                  W(c(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                  ke(v("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": x[13] || (x[13] = ($) => o.value = $)
                  }, null, 512), [
                    [He, o.value]
                  ])
                ])) : P("", !0)
              ], 64)),
              v("div", wb, [
                v("button", Cb, [
                  j(Be, { name: "check" }),
                  W(c(e.t("ذخیره", "Save")), 1)
                ])
              ])
            ], 32)) : (u(), ce(Il, {
              key: n.value,
              columns: D.value,
              rows: k.value,
              title: (C = t.find(($) => $[0] === n.value)) == null ? void 0 : C[1],
              "row-key": "id",
              views: ["table", "cards"],
              features: { actions: !0, filters: !0 },
              locale: e.t("fa", "en"),
              onOpen: x[3] || (x[3] = ($) => J($.id))
            }, {
              actions: se(({ row: $ }) => [
                j(xt, {
                  icon: "pencil",
                  label: e.t("ویرایش", "Edit"),
                  onClick: (ne) => J($.id)
                }, null, 8, ["label", "onClick"]),
                j(xt, {
                  icon: "trash",
                  tone: "danger",
                  label: e.t("حذف", "Delete"),
                  onClick: (ne) => ye($.id)
                }, null, 8, ["label", "onClick"])
              ]),
              _: 1
            }, 8, ["columns", "rows", "title", "locale"]))
          ], 64)) : (u(), m(q, { key: 1 }, [
            v("div", null, [
              v("form", {
                class: "tax-search",
                onSubmit: x[15] || (x[15] = De(($) => N(() => oe("")), ["prevent"]))
              }, [
                j(_e, {
                  modelValue: S.value,
                  "onUpdate:modelValue": x[14] || (x[14] = ($) => S.value = $),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                v("button", null, c(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              v("ul", null, [
                (u(!0), m(q, null, ie(p.value, ($) => {
                  var ne;
                  return u(), m("li", {
                    key: $.id
                  }, [
                    v("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": $.id === ((ne = g.value) == null ? void 0 : ne.id),
                      onClick: (Re) => K($)
                    }, c($.name) + " · " + c($.id), 9, $b)
                  ]);
                }), 128))
              ]),
              p.value.length ? P("", !0) : (u(), m("p", Sb, c(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              V.value ? (u(), m("button", {
                key: 1,
                class: "link",
                onClick: x[16] || (x[16] = ($) => N(() => oe("")))
              }, c(e.t("از ابتدا", "First page")), 1)) : P("", !0),
              p.value.length === 50 ? (u(), m("button", {
                key: 2,
                onClick: x[17] || (x[17] = ($) => N(() => oe(p.value.at(-1).id)))
              }, c(e.t("ادامه", "More")), 1)) : P("", !0)
            ]),
            y.value && g.value ? (u(), m("form", {
              key: 0,
              onSubmit: De(_, ["prevent"])
            }, [
              v("h2", null, c(g.value.name), 1),
              v("label", null, [
                W(c(e.t("برند", "Brand")), 1),
                j(Ze, null, {
                  default: se(() => [
                    ke(v("select", {
                      "onUpdate:modelValue": x[18] || (x[18] = ($) => y.value.brand = $)
                    }, [
                      x[22] || (x[22] = v("option", { value: "" }, "—", -1)),
                      (u(!0), m(q, null, ie(A.value, ($) => (u(), m("option", {
                        key: $.id,
                        value: $.id
                      }, c($.name), 9, xb))), 128))
                    ], 512), [
                      [it, y.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              b.value.length ? (u(), m("fieldset", Vb, [
                v("legend", null, c(e.t("دسته‌ها", "Categories")), 1),
                (u(!0), m(q, null, ie(b.value, ($) => (u(), ce(fl, {
                  key: $.id,
                  value: $.id,
                  modelValue: y.value.categories,
                  "onUpdate:modelValue": x[19] || (x[19] = (ne) => y.value.categories = ne)
                }, {
                  default: se(() => [
                    W(c($.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : P("", !0),
              y.value.categories.length > 1 ? (u(), m("label", Ib, [
                W(c(e.t("دستهٔ اصلی", "Primary category")), 1),
                j(Ze, null, {
                  default: se(() => [
                    ke(v("select", {
                      required: "",
                      "onUpdate:modelValue": x[20] || (x[20] = ($) => y.value.primary = $)
                    }, [
                      (u(!0), m(q, null, ie(b.value.filter(
                        ($) => y.value.categories.includes($.id)
                      ), ($) => (u(), m("option", {
                        key: $.id,
                        value: $.id
                      }, c($.name), 9, Pb))), 128))
                    ], 512), [
                      [it, y.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              (u(!0), m(q, null, ie(U.value, ($) => (u(), m("label", {
                key: $.id
              }, [
                W(c($.name) + " ", 1),
                $.type === "choice" || $.type === "boolean" ? (u(), ce(Ze, { key: 0 }, {
                  default: se(() => [
                    ke(v("select", {
                      "onUpdate:modelValue": (ne) => y.value.values[$.id] = ne
                    }, [
                      x[23] || (x[23] = v("option", { value: "" }, "—", -1)),
                      (u(!0), m(q, null, ie($.type === "choice" ? $.options : ["true", "false"], (ne) => (u(), m("option", {
                        key: ne,
                        value: ne
                      }, c($.type === "boolean" ? ne === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : ne), 9, Ab))), 128))
                    ], 8, Tb), [
                      [it, y.value.values[$.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : ke((u(), m("input", {
                  key: 1,
                  "onUpdate:modelValue": (ne) => y.value.values[$.id] = ne,
                  inputmode: $.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, Ub)), [
                  [He, y.value.values[$.id]]
                ])
              ]))), 128)),
              v("button", null, c(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
            ], 32)) : P("", !0)
          ], 64))
        ], 8, fb)) : P("", !0)
      ], 32);
    };
  }
}), Ob = (e) => () => me(Eb, { t: e }), Rb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ob
}, Symbol.toStringTag, { value: "Module" })), Mb = It("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), Nb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Mb
}, Symbol.toStringTag, { value: "Module" })), jb = { class: "home-editor" }, Db = ["disabled"], Lb = ["onUpdate:modelValue"], qb = ["onUpdate:modelValue"], Fb = { key: 0 }, Bb = ["onUpdate:modelValue", "required"], zb = { value: "" }, Wb = ["value"], Hb = ["value"], Kb = ["disabled", "onClick"], Jb = ["disabled", "onClick"], Gb = ["onClick"], Xb = ["disabled", "onClick"], Yb = ["onClick"], Qb = ["value"], Zb = ["disabled"], _b = { role: "status" }, e1 = ["disabled"], ns = "/api/v1/themes/home", t1 = /* @__PURE__ */ zl({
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
        const [f, h] = await Promise.all([
          fetch(ns),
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
    async function d() {
      s.value = !0;
      try {
        const f = await fetch(ns, {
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
    function r(f, h) {
      const p = l.value.sections;
      p.splice(f + h, 0, p.splice(f, 1)[0]);
    }
    return Vt(o), (f, h) => (u(), m("details", jb, [
      v("summary", null, c(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      v("p", null, c(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      l.value ? (u(), m("form", {
        key: 0,
        onSubmit: De(d, ["prevent"])
      }, [
        v("fieldset", { disabled: s.value }, [
          (u(!0), m(q, null, ie(l.value.sections, (p, g) => (u(), m("div", {
            key: g,
            class: "section-row"
          }, [
            v("strong", null, c(g + 1) + " · " + c(t[p.kind]), 1),
            v("label", null, [
              W(c(e.t("عنوان دلخواه", "Heading")), 1),
              ke(v("input", {
                "onUpdate:modelValue": (y) => p.heading = y,
                maxlength: "90"
              }, null, 8, Lb), [
                [He, p.heading]
              ])
            ]),
            v("label", null, [
              W(c(p.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              ke(v("input", {
                type: "number",
                "onUpdate:modelValue": (y) => p.limit = y,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, qb), [
                [
                  He,
                  p.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(p.kind) ? (u(), m("label", Fb, [
              W(c(e.t("منبع", "Source")) + " ", 1),
              j(Ze, null, {
                default: se(() => [
                  ke(v("select", {
                    "onUpdate:modelValue": (y) => p.target = y,
                    required: p.kind === "showcase"
                  }, [
                    v("option", zb, c(p.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (u(!0), m(q, null, ie(n.value.filter(
                      (y) => y.kind === (p.kind === "showcase" ? "collection" : p.kind)
                    ), (y) => (u(), m("option", {
                      key: y.id,
                      value: y.id
                    }, c(y.title), 9, Wb))), 128)),
                    p.target && !n.value.some((y) => y.id === p.target) ? (u(), m("option", {
                      key: 0,
                      value: p.target,
                      disabled: ""
                    }, c(e.t("حذف شده", "Deleted")), 9, Hb)) : P("", !0)
                  ], 8, Bb), [
                    [it, p.target]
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
                onClick: (y) => r(g, -1)
              }, c(e.t("بالاتر", "Up")), 9, Kb),
              v("button", {
                class: "link",
                type: "button",
                disabled: g === l.value.sections.length - 1,
                onClick: (y) => r(g, 1)
              }, c(e.t("پایین‌تر", "Down")), 9, Jb),
              p.kind !== "products" ? (u(), m(q, { key: 0 }, [
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (y) => p.hidden = !p.hidden
                }, c(p.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, Gb),
                v("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (y) => l.value.sections.splice(g + 1, 0, { ...p })
                }, c(e.t("تکثیر", "Duplicate")), 9, Xb),
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (y) => l.value.sections.splice(g, 1)
                }, c(e.t("حذف", "Delete")), 9, Yb)
              ], 64)) : P("", !0)
            ])
          ]))), 128)),
          v("label", null, [
            W(c(e.t("بخش جدید", "New section")), 1),
            j(Ze, null, {
              default: se(() => [
                ke(v("select", {
                  "onUpdate:modelValue": h[0] || (h[0] = (p) => a.value = p)
                }, [
                  (u(!0), m(q, null, ie(Object.keys(t).filter((p) => p !== "products"), (p) => (u(), m("option", {
                    key: p,
                    value: p
                  }, c(t[p]), 9, Qb))), 128))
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
              onClick: h[1] || (h[1] = (p) => l.value.sections.push({
                kind: a.value,
                heading: "",
                hidden: !1,
                limit: 1,
                target: ""
              }))
            }, c(e.t("افزودن بخش", "Add section")), 9, Zb),
            v("button", null, c(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, Db)
      ], 32)) : P("", !0),
      v("p", _b, c(i.value), 1),
      v("button", {
        type: "button",
        disabled: s.value,
        class: "link",
        onClick: o
      }, c(e.t("بازخوانی", "Reload")), 9, e1)
    ]));
  }
}), l1 = { class: "theme-panel" }, a1 = ["disabled"], n1 = { role: "status" }, i1 = { key: 0 }, s1 = ["href"], o1 = ["disabled"], u1 = ["disabled", "onClick"], is = "/api/v1/themes", r1 = /* @__PURE__ */ zl({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = T(), l = T(!1), n = T(""), a = T(), i = te(() => {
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
    async function o(r, f) {
      var h;
      if (!l.value) {
        l.value = !0, n.value = "";
        try {
          if (r !== void 0) {
            const p = await fetch(is + r, {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": f ? "application/zip" : "application/json"
              },
              body: f ?? JSON.stringify({ revision: (h = t.value) == null ? void 0 : h.revision })
            });
            if (p.status === 409)
              n.value = f ? e.t("این نسخه قبلاً نصب شده است.", "Already installed.") : e.t(
                "وضعیت تغییر کرده است. دوباره بررسی کنید.",
                "State changed. Review again."
              );
            else if (p.status === 400 || p.status === 413)
              n.value = e.t(
                "ساختار یا اندازهٔ بسته مجاز نیست.",
                "Invalid archive or size."
              );
            else if (p.ok) n.value = f ? e.t(
              "نصب شد. قالب فعال تغییری نکرد.",
              "Installed. Active theme unchanged."
            ) : e.t("قالب فروشگاه تغییر کرد.", "Storefront theme changed."), f && a.value && (a.value = void 0);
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
    return Vt(() => o()), (r, f) => (u(), m("div", l1, [
      j(t1, { t: e.t }, null, 8, ["t"]),
      v("form", {
        onSubmit: De(d, ["prevent"])
      }, [
        j(ci, {
          modelValue: a.value,
          "onUpdate:modelValue": f[0] || (f[0] = (h) => a.value = h),
          disabled: l.value,
          accept: ".zip",
          limit: 262144,
          label: e.t("قالب ZIP معتبر تا ۲۵۶ کیلوبایت", "Trusted ZIP up to 256 KiB")
        }, null, 8, ["modelValue", "disabled", "label"]),
        v("button", {
          class: "add-action",
          disabled: l.value || !a.value
        }, c(e.t("نصب قالب", "Install theme")), 9, a1)
      ], 32),
      v("p", n1, c(n.value), 1),
      t.value ? (u(!0), m(q, { key: 0 }, ie(i.value, (h) => (u(), m("div", {
        class: "theme-version",
        key: h.id
      }, [
        v("strong", null, [
          v("bdi", null, c(h.name), 1),
          f[3] || (f[3] = W()),
          v("bdi", null, c(h.version), 1)
        ]),
        t.value.active === h.id ? (u(), m("small", i1, c(e.t("فعال", "Active")), 1)) : P("", !0),
        v("a", {
          href: "/?theme_preview=" + h.id,
          target: "_blank",
          rel: "noopener"
        }, c(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, s1),
        t.value.previous === h.id ? (u(), m("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: f[1] || (f[1] = (p) => o("/rollback"))
        }, c(e.t("بازگشت به این نسخه", "Restore this version")), 9, o1)) : t.value.active !== h.id ? (u(), m("button", {
          key: 2,
          disabled: l.value,
          onClick: (p) => o("/" + h.id + "/activate")
        }, c(e.t("فعال‌سازی", "Activate")), 9, u1)) : P("", !0)
      ]))), 128)) : l.value ? P("", !0) : (u(), m("button", {
        key: 1,
        onClick: f[2] || (f[2] = (h) => o())
      }, c(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), d1 = (e) => {
  const t = T(!1);
  return () => me("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    me("summary", e("قالب فروشگاه", "Themes")),
    t.value ? me(r1, { t: e }) : null
  ]);
}, c1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: d1
}, Symbol.toStringTag, { value: "Module" })), f1 = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": Mp, "./pages/cities.ts": Fp, "./pages/connections.ts": zp, "./pages/content.ts": ig, "./pages/coupons.ts": og, "./pages/customers.ts": rg, "./pages/inventory.ts": cg, "./pages/invoices.ts": vg, "./pages/library.ts": hg, "./pages/licenses.ts": yg, "./pages/locations.ts": bg, "./pages/messages.ts": wg, "./pages/navigation.ts": $g, "./pages/orders.ts": xg, "./pages/payments.ts": Ig, "./pages/popular.ts": Tg, "./pages/products.ts": Rg, "./pages/provinces.ts": Ng, "./pages/ratings.ts": Yg, "./pages/referrals.ts": Zg, "./pages/reviews.ts": tb, "./pages/support.ts": ab, "./pages/taxonomy.ts": Rb, "./pages/team.ts": Nb, "./pages/themes.ts": c1 });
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
  for (const d of e) {
    const r = f1["./pages/" + d + ".ts"];
    if (!r) continue;
    const f = r.placement === "after" ? i : a, h = n[d];
    h && !l.includes("owner") && !l.includes(h[0] + ".write") ? f.push(It(h[0], d, h[1], h[2], h[3])(t)) : f.push(r.default(t));
  }
  return { before: a, after: i };
}
const m1 = { class: "dash-title" }, h1 = {
  key: 0,
  role: "status"
}, p1 = {
  key: 0,
  href: "#orders"
}, y1 = { class: "metrics" }, g1 = ["href"], b1 = { class: "plots" }, k1 = { class: "order-amounts" }, w1 = { class: "amount-heading" }, C1 = { id: "amount-title" }, $1 = {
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
    }), d = te(() => {
      var k;
      return ((k = l.value) == null ? void 0 : k.items) || [];
    }), r = te(() => d.value.filter((k) => k.closed).length), f = new Intl.NumberFormat(document.documentElement.lang, { style: "percent", maximumFractionDigits: 1 }), h = te(() => l.value.totalCount > d.value.length), p = te(() => [
      [
        "shopping-bag",
        e.t("کل سفارش‌ها", "All orders"),
        a.format(l.value.totalCount)
      ],
      [
        "wallet",
        h.value ? e.t("مبلغ سفارش‌های اخیر", "Recent order total") : e.t("مبلغ سفارش‌ها", "Order total"),
        s(d.value.reduce((k, D) => k + (D.netPrice ?? D.price), 0))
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
    ]), g = T(0), y = (k) => k.netPrice ?? k.price, S = te(() => Math.max(0, ...d.value.map(y)));
    function V(k, D) {
      return [
        k.number || e.t("سفارش", "Order") + " " + a.format(D + 1),
        o.format(new Date(k.date)),
        s(y(k))
      ].join(" · ");
    }
    function b(k, D) {
      const M = { Home: 0, End: d.value.length - 1 }, L = k.currentTarget.matches(":dir(rtl)");
      M.ArrowRight = D + (L ? -1 : 1), M.ArrowLeft = D + (L ? 1 : -1), Object.hasOwn(M, k.key) && (k.preventDefault(), g.value = Math.max(0, Math.min(d.value.length - 1, M[k.key])), k.currentTarget.parentElement.children[g.value].focus());
    }
    function A(k) {
      var D;
      location.hash = "orders", (D = document.getElementById("orders")) == null || D.dispatchEvent(new CustomEvent("record", {
        detail: { path: "/v1/api/Order/{id}", key: "id", value: k }
      }));
    }
    async function U() {
      n.value = !1;
      try {
        l.value = await Je("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        n.value = !0;
      }
    }
    return Vt(() => {
      e.pages.has("orders") && U();
    }), (k, D) => (u(), m(q, null, [
      v("div", m1, [
        v("div", null, [
          v("h1", null, [
            W(c(e.t("پیشخوان", "Overview")), 1),
            z(t) ? (u(), m(q, { key: 0 }, [
              D[0] || (D[0] = W(" · ", -1)),
              v("bdi", null, c(z(t)), 1)
            ], 64)) : P("", !0)
          ]),
          e.pages.has("orders") ? (u(), m("small", h1, [
            n.value ? (u(), m(q, { key: 0 }, [
              W(c(e.t("دریافت سفارش‌ها ناموفق بود.", "Could not load orders.")), 1)
            ], 64)) : l.value ? d.value.length && h.value ? (u(), m(q, { key: 2 }, [
              W(c(e.t("مبنای مبلغ و وضعیت", "Amount and status cover")) + " " + c(z(a).format(d.value.length)) + " " + c(e.t("سفارش اخیر از", "latest orders of")) + " " + c(z(a).format(l.value.totalCount)), 1)
            ], 64)) : d.value.length ? (u(), m(q, { key: 3 }, [
              W(c(e.t("گزارش همهٔ سفارش‌ها", "Report covers all orders")), 1)
            ], 64)) : P("", !0) : (u(), m(q, { key: 1 }, [
              W(c(e.t("در حال دریافت سفارش‌ها…", "Loading orders…")), 1)
            ], 64))
          ])) : P("", !0)
        ]),
        e.pages.has("orders") ? (u(), m("a", p1, [
          W(c(e.t("مدیریت سفارش‌ها", "Manage orders")), 1),
          j(Be, {
            name: "chevron-left",
            size: 16
          })
        ])) : P("", !0)
      ]),
      n.value ? (u(), m("button", {
        key: 0,
        class: "dash-retry",
        onClick: U
      }, c(e.t("تلاش دوباره", "Retry")), 1)) : l.value ? (u(), m(q, { key: 1 }, [
        v("div", y1, [
          (u(!0), m(q, null, ie(p.value, ([M, L, N]) => (u(), m("article", { key: M }, [
            (u(), m("svg", null, [
              v("use", {
                href: "/assets/navigation.svg#" + M
              }, null, 8, g1)
            ])),
            v("span", null, c(L), 1),
            v("strong", null, [
              v("bdi", null, c(N), 1)
            ])
          ]))), 128))
        ]),
        d.value.length ? (u(), m(q, { key: 0 }, [
          v("div", b1, [
            v("article", k1, [
              v("div", w1, [
                v("h2", C1, c(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
                v("strong", null, c(s(y(d.value[g.value]))), 1)
              ]),
              v("div", $1, [
                v("bdi", null, c(d.value[g.value].number || e.t("سفارش", "Order") + " " + z(a).format(g.value + 1)), 1),
                W(" · " + c(z(o).format(new Date(d.value[g.value].date))) + " · " + c(e.t("از جدید به قدیم", "Newest first")), 1)
              ]),
              v("div", S1, [
                v("div", x1, [
                  v("span", null, c(z(a).format(S.value / (i ? 10 : 1))), 1),
                  S.value ? (u(), m("span", V1, c(z(a).format(S.value / (i ? 20 : 2))), 1)) : P("", !0),
                  S.value ? (u(), m("span", I1, c(z(a).format(0)), 1)) : P("", !0)
                ]),
                v("div", P1, [
                  (u(!0), m(q, null, ie(d.value, (M, L) => (u(), m("button", {
                    key: M.id,
                    type: "button",
                    "aria-label": V(M, L),
                    "aria-pressed": L === g.value,
                    tabindex: L === g.value ? 0 : -1,
                    onClick: (N) => g.value = L,
                    onKeydown: (N) => b(N, L)
                  }, [
                    v("span", {
                      style: rl({ height: (S.value ? y(M) * 100 / S.value : 0) + "%" })
                    }, null, 4),
                    v("small", null, c(z(a).format(L + 1)), 1)
                  ], 40, T1))), 128))
                ])
              ])
            ]),
            v("article", null, [
              v("h2", null, c(e.t("وضعیت سفارش‌ها", "Order breakdown")), 1),
              v("div", A1, [
                (u(), m("svg", U1, [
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
                  }, null, 8, E1)
                ])),
                v("b", null, [
                  W(c(z(a).format(d.value.length)) + " ", 1),
                  v("small", null, c(e.t("سفارش", "orders")), 1)
                ])
              ]),
              v("dl", O1, [
                (u(!0), m(q, null, ie([d.value.length - r.value, r.value], (M, L) => (u(), m("div", { key: L }, [
                  v("dt", null, c(L ? e.t("بسته", "Closed") : e.t("باز", "Open")), 1),
                  v("dd", null, [
                    W(c(z(a).format(M)) + " ", 1),
                    v("bdi", null, "(" + c(z(f).format(M / d.value.length)) + ")", 1)
                  ])
                ]))), 128))
              ])
            ])
          ]),
          v("article", R1, [
            v("h2", null, c(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            v("table", null, [
              v("thead", null, [
                v("tr", null, [
                  (u(!0), m(q, null, ie([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (M) => (u(), m("th", { key: M }, c(M), 1))), 128))
                ])
              ]),
              v("tbody", null, [
                (u(!0), m(q, null, ie(d.value.slice(0, 6), (M, L) => (u(), m("tr", {
                  key: M.id
                }, [
                  v("td", null, [
                    v("button", {
                      type: "button",
                      class: "order-link",
                      onClick: (N) => A(M.id),
                      "aria-label": V(M, L)
                    }, [
                      v("bdi", null, c(M.number || e.t("سفارش", "Order") + " " + z(a).format(L + 1)), 1),
                      j(Be, {
                        name: "chevron-left",
                        size: 14
                      })
                    ], 8, M1)
                  ]),
                  v("td", null, c(z(o).format(new Date(M.date))), 1),
                  v("td", null, c(s(M.netPrice ?? M.price)), 1),
                  v("td", null, [
                    v("span", {
                      class: nt({ closed: M.closed })
                    }, c(M.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 3)
                  ])
                ]))), 128))
              ])
            ])
          ])
        ], 64)) : (u(), m("article", N1, c(e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")), 1))
      ], 64)) : P("", !0)
    ], 64));
  }
}, { mode: vi, unit: D1, name: L1 } = document.body.dataset, bl = vi === "setup", At = vi === "admin", Ha = T(document.documentElement.lang), Ve = (e, t) => Ha.value === "fa" ? e : t, ta = T(""), Ka = T(!1), mi = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), kl = T([mi()]), Ja = T(D1 || "IRT");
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
    ta.value = n.status === 429 ? Ve("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : At ? Ve("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : Ve("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    ta.value = Ve("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    Ka.value = !1;
  }
}
function q1(e) {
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
const F1 = () => Ja.value === "IRT" ? Ve("تومان", "Toman") : Ve("ریال", "Rial"), B1 = document.querySelector("#workspace-search");
var os, us;
const wl = new Set((us = (os = document.getElementById("app")) == null ? void 0 : os.dataset.pages) == null ? void 0 : us.trim().split(/\s+/));
var rs, ds;
const Ga = ((ds = (rs = document.getElementById("app")) == null ? void 0 : rs.dataset.grants) == null ? void 0 : ds.split(" ")) || [], z1 = Ga.includes("owner") || Ga.includes("catalog.write");
function Do(e, t = e) {
  const l = [...t.querySelectorAll("article")], n = new Map(l.map((s) => [s.id, s.querySelector("h2").textContent])), a = l.map((s) => {
    var f;
    const o = [...s.querySelectorAll("a")].map((h) => ({ href: h.getAttribute("href"), text: h.textContent })), d = o.filter((h) => h.href.startsWith("/admin#")), r = o.filter((h) => !d.includes(h));
    return {
      id: s.id,
      name: n.get(s.id),
      guide: s.querySelector("p").textContent,
      requires: ((f = s.dataset.requires) == null ? void 0 : f.trim().split(/\s+/).filter(Boolean).map((h) => n.get(h) || h).join("، ")) || "—",
      pages: d.map((h) => h.text).join(" "),
      docs: r.map((h) => h.text).join(" "),
      controls: d,
      references: r
    };
  }), i = Dl(ov, { rows: a, t: Ve });
  i.config.idPrefix = "registry", i.mount(e);
}
vi === "guides" ? Do(document.querySelector(".module-index")) : Dl({ setup() {
  const e = v1(wl, Ve);
  return () => [...e.before.map((t) => t()), At && (!wl.has("products") || !z1) ? null : me("form", { id: At ? "products-new" : void 0, class: At ? "create-product" : "access-form", onSubmit: q1 }, [
    me("small", bl ? "CARVANAK   /   01" : L1),
    me("h1", At ? Ve("افزودن کالا", "New product") : bl ? Ve("فروشگاه‌تان را بسازید", "Create your store") : Ve("ورود مدیر", "Admin sign in")),
    ...bl ? [
      Cn(Ve("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], Ha.value, (t) => {
        Ha.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      Qt(Ve("نام فروشگاه", "Store name"), "Name"),
      me("div", { class: "pair" }, [Cn(Ve("نوع فروشگاه", "Store type"), "Kind", [["physical", Ve("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), Cn(Ve("واحد نمایش", "Display currency"), "Unit", [["IRT", Ve("تومان", "Toman")], ["IRR", Ve("ریال", "Rial")]], Ja.value, (t) => Ja.value = t)]),
      Qt(Ve("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...At ? [
      me("a", { href: "#products" }, Ve("بازگشت به کالاها", "Back to products")),
      Qt(Ve("نام کالا", "Product name"), "Name"),
      ...kl.value.map((t, l) => me("fieldset", { key: l }, [
        me("legend", Ve("قلم ", "Item ") + (l + 1)),
        me("div", { class: "pair" }, [Qt(Ve("رنگ", "Color"), "color" + l, "text", { required: !1 }), Qt(Ve("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        me("div", { class: "pair" }, [Qt(Ve("قیمت", "Price") + " (" + F1() + ")", "price" + l, "number", { min: 1 }), Qt(Ve("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      me("button", { type: "button", class: "link", disabled: kl.value.length >= 100, onClick: () => kl.value.push(mi()) }, Ve("+ افزودن تنوع", "+ Add variant")),
      kl.value.length > 1 ? me("button", { type: "button", class: "link", onClick: () => kl.value.pop() }, Ve("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Qt(Ve("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), Qt(bl ? Ve("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : Ve("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: bl ? "new-password" : "current-password" })],
    ta.value ? me("span", { role: "alert" }, ta.value) : null,
    me("button", { disabled: Ka.value }, Ka.value ? "…" : At ? Ve("انتشار کالا", "Publish product") : bl ? Ve("ساخت فروشگاه", "Create store") : Ve("ورود", "Sign in"))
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
    document.body.classList.toggle("nav-small", !V.matches && U), S.setAttribute("aria-controls", V.matches ? y.id : s.id), S.setAttribute("aria-expanded", String(V.matches ? y.open : !U)), S.setAttribute("aria-label", V.matches ? Ve("باز کردن منو", "Open menu") : U ? Ve("گسترش منو", "Expand menu") : Ve("جمع کردن منو", "Collapse menu"));
  }, t = function() {
    y.close(), V.matches ? (o.prepend(S), y.append(s), g.prepend(b)) : (b.remove(), A.after(s), g.prepend(S)), e();
  }, l = function(w, C, $) {
    w.title = $, w.setAttribute("aria-label", $), w.classList.add("head-icon"), w.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + C + '"/></svg>';
  }, n = function(w) {
    document.body.classList.toggle("dark", w), J.setAttribute("aria-pressed", String(w)), document.querySelectorAll('iframe[src*="?panel=1"]').forEach((C) => {
      const $ = new URL(C.src);
      $.searchParams.set("mode", w ? "dark" : "light"), C.src = $.href;
    }), J.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (w ? "sun" : "moon") + '"/></svg>';
  }, a = function(w, C) {
    const $ = document.createElement("a");
    $.href = C, $.textContent = w, _.append($);
  }, i = function() {
    const w = location.hash.slice(1), C = H && /^reference-[a-z]+$/.test(w) ? w.slice(10) : "", $ = C ? "reference" : ["ratings", "reviews"].includes(w.split("?")[0]) ? w.split("?")[0] : w.startsWith("products-edit-") ? "products" : w, ne = [...ye.children].find((Fe) => Fe.id === $ && $);
    for (const Fe of ye.children) Fe.classList.toggle("current-page", Fe === ne);
    document.body.classList.toggle("focused", !!ne), _.replaceChildren(), K.replaceChildren();
    const Re = $ === "products-new" ? "products" : $, Me = [...s.querySelectorAll("a")].find((Fe) => Fe.hash === "#" + Re), Le = Me == null ? void 0 : Me.dataset.module;
    if (ne && (a(Ve("پیشخوان", "Overview"), "#overview"), Me && a(Me.textContent || "", Me.hash), H && Le && (a("Scalar", "#reference-" + Le), a("OpenAPI", "/admin/docs/" + Le + "/openapi.json")), $ === "registry" && x(), C)) {
      a(Ve("ماژول‌ها", "Modules"), "#registry"), a("OpenAPI", "/admin/docs/" + C + "/openapi.json");
      const Fe = document.createElement("iframe");
      Fe.title = "Scalar · " + C, Fe.src = "/admin/docs/" + C + "?panel=1&mode=" + (document.body.classList.contains("dark") ? "dark" : "light"), K.append(Fe);
    }
    window.scrollTo(0, 0), p(ne ? "#" + Re : "#overview");
  };
  const s = document.querySelector(".workbar"), o = document.querySelector("body>header"), d = document.createElement("a");
  d.href = "#overview", d.textContent = Ve("پیشخوان", "Overview"), s.prepend(d);
  const r = o.querySelector('a[href="#registry"]'), f = o.querySelector('a[href="#reference-integration"]');
  r && s.append(r), f && s.append(f), (cs = o.querySelector(".brand svg")) == null || cs.remove();
  const h = s.querySelector('a[href="#popular"]');
  h && wl.has("products") && h.remove(), $d();
  const p = Bd(s, B1, Ve, "carvanak.nav.v1"), g = document.createElement("div");
  g.className = "staff-card", s.prepend(g), Dl(Ld, { t: Ve, owner: Ga.includes("owner") }).mount(g);
  const y = document.createElement("dialog");
  y.className = "nav-drawer", y.id = "management-drawer", s.id || (s.id = "management-links"), y.setAttribute("aria-label", Ve("منوی مدیریت", "Management menu"));
  const S = document.createElement("button");
  S.type = "button", S.className = "nav-toggle", S.setAttribute("aria-label", Ve("منوی مدیریت", "Management menu")), S.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const V = matchMedia("(max-width:1050px)"), b = document.createElement("button");
  b.type = "button", b.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#x"/></svg>', b.setAttribute("aria-label", Ve("بستن منو", "Close menu")), b.onclick = () => y.close(), y.append(b);
  const A = document.createComment("workspace");
  s.before(A), document.body.append(y), o.querySelector(".brand").replaceWith(S);
  let U = !1;
  t(), V.addEventListener("change", t), S.onclick = () => {
    V.matches ? (y.showModal(), b.focus()) : U = !U, e();
  }, y.onclose = () => {
    e(), V.matches && !y.open && S.focus({ preventScroll: !0 });
  }, y.onclick = (w) => {
    w.target === y && y.close();
  };
  for (const w of s.querySelectorAll("a"))
    w.setAttribute("aria-label", ((fs = w.textContent) == null ? void 0 : fs.trim()) || ""), w.addEventListener("click", () => {
      y.close(), location.hash === w.hash && Fn();
    });
  const k = document.createElement("button");
  k.className = "sign-out", k.textContent = Ve("خروج", "Sign out");
  const D = document.createElement("span");
  D.className = "logout-error", D.setAttribute("role", "alert"), D.hidden = !0, k.onclick = async () => {
    k.disabled = !0, D.hidden = !0;
    try {
      if ((await fetch("/logout", { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: "{}" })).status === 204) {
        location.replace("/admin");
        return;
      }
    } catch {
    }
    k.disabled = !1, D.textContent = Ve("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again."), D.hidden = !1;
  }, l(k, "log-out", k.textContent);
  const M = o.querySelector('a[href="/"]:not(.brand)');
  if (M && l(M, "globe", M.textContent), ["messages", "reviews", "ratings"].some((w) => wl.has(w))) {
    const w = document.createElement("div");
    w.className = "notice-host", o.append(w), Dl(Cd, { pages: wl, t: Ve, locale: Ha.value }).mount(w);
  }
  k.append(document.createTextNode(Ve("خروج", "Sign out"))), s.append(k, D);
  const L = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const w of s.querySelectorAll("a")) {
    const C = w.hash.slice(1);
    w.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (L[C] || "layers") + '"/></svg>');
  }
  const N = document.querySelector(".admin-search");
  N.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), V.matches ? S.after(N) : o.prepend(N);
  const Z = document.createElement("strong");
  Z.className = "admin-wordmark", Z.textContent = Ve("کاروانک", "Carvanak"), N.before(Z);
  const J = document.createElement("button");
  J.type = "button", J.setAttribute("aria-label", Ve("تغییر روشنایی", "Toggle theme")), J.onclick = () => {
    n(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, n(localStorage.getItem("admin-theme") === "dark"), o.append(J), Dl(j1, { pages: wl, t: Ve }).mount("#overview");
  const he = document.createElement("span");
  he.className = "copy-status", he.setAttribute("role", "status"), document.body.append(he);
  const be = /* @__PURE__ */ new WeakMap();
  document.addEventListener("click", async (w) => {
    const C = w.target.closest('a[href$="/openapi.json"]');
    if (!(!C || !C.href.startsWith(location.origin + "/admin/docs/")) && (w.preventDefault(), !C.dataset.copying)) {
      C.dataset.copying = "true", clearTimeout(be.get(C)), delete C.dataset.copied, he.textContent = "";
      try {
        await navigator.clipboard.writeText(C.href);
        const $ = Ve("نشانی کپی شد", "Address copied");
        he.textContent = $, C.dataset.copied = $, be.set(C, window.setTimeout(() => delete C.dataset.copied, 2200));
      } catch {
        const $ = document.createElement("dialog");
        $.className = "copy-fallback";
        const ne = document.createElement("label");
        ne.textContent = Ve("کپی خودکار ممکن نشد. نشانی را دستی کپی کنید.", "Automatic copy unavailable. Copy the address manually."), $.setAttribute("aria-label", Ve("کپی نشانی OpenAPI", "Copy OpenAPI address"));
        const Re = document.createElement("input");
        Re.readOnly = !0, Re.dir = "ltr", Re.value = C.href, Re.onclick = () => Re.select(), ne.append(Re);
        const Me = document.createElement("button");
        Me.textContent = Ve("بستن", "Close"), Me.onclick = () => $.close(), $.onclose = () => {
          $.remove(), C.focus();
        }, $.append(ne, Me), document.body.append($), $.showModal(), Re.select();
      } finally {
        delete C.dataset.copying;
      }
    }
  });
  const ye = document.getElementById("app"), oe = document.createElement("section");
  oe.className = "module-index", oe.id = "registry";
  const K = document.createElement("section");
  K.id = "reference";
  const _ = document.createElement("nav");
  _.className = "page-tools";
  const H = Ga.includes("owner");
  H && ye.append(oe, K), ye.before(_), oe.addEventListener("click", (w) => {
    const C = w.target.closest("a");
    C && /^[/]admin[/]docs[/][a-z]+$/.test(C.pathname) && !w.ctrlKey && !w.metaKey && (w.preventDefault(), location.hash = "reference-" + C.pathname.split("/").pop());
  });
  async function x() {
    if (!oe.hasChildNodes()) {
      oe.textContent = Ve("در حال دریافت…", "Loading…");
      try {
        const w = await fetch("/admin/modules");
        if (!w.ok) throw Error();
        const C = new DOMParser().parseFromString(await w.text(), "text/html").querySelector(".module-index");
        if (!C) throw Error();
        Do(oe, C);
      } catch {
        oe.textContent = Ve("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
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
