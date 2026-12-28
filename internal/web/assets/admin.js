/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function zn(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const l of e.split(",")) t[l] = 1;
  return (l) => l in t;
}
const Je = {}, El = [], Wt = () => {
}, ys = () => !1, Xa = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Hn = (e) => e.startsWith("onUpdate:"), ht = Object.assign, Wn = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, zo = Object.prototype.hasOwnProperty, Ye = (e, t) => zo.call(e, t), Ie = Array.isArray, Ol = (e) => ra(e) === "[object Map]", Bl = (e) => ra(e) === "[object Set]", gi = (e) => ra(e) === "[object Date]", Re = (e) => typeof e == "function", ut = (e) => typeof e == "string", Dt = (e) => typeof e == "symbol", et = (e) => e !== null && typeof e == "object", ps = (e) => (et(e) || Re(e)) && Re(e.then) && Re(e.catch), gs = Object.prototype.toString, ra = (e) => gs.call(e), Ho = (e) => ra(e).slice(8, -1), bs = (e) => ra(e) === "[object Object]", Kn = (e) => ut(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Xl = /* @__PURE__ */ zn(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Ya = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((l) => t[l] || (t[l] = e(l)));
}, Wo = /-\w/g, Et = Ya(
  (e) => e.replace(Wo, (t) => t.slice(1).toUpperCase())
), Ko = /\B([A-Z])/g, il = Ya(
  (e) => e.replace(Ko, "-$1").toLowerCase()
), Qa = Ya((e) => e.charAt(0).toUpperCase() + e.slice(1)), rn = Ya(
  (e) => e ? `on${Qa(e)}` : ""
), Pt = (e, t) => !Object.is(e, t), wa = (e, ...t) => {
  for (let l = 0; l < e.length; l++)
    e[l](...t);
}, ks = (e, t, l, n = !1) => {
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
let bi;
const Za = () => bi || (bi = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function rl(e) {
  if (Ie(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
      const n = e[l], a = ut(n) ? Yo(n) : rl(n);
      if (a)
        for (const i in a)
          t[i] = a[i];
    }
    return t;
  } else if (ut(e) || et(e))
    return e;
}
const Jo = /;(?![^(]*\))/g, Go = /:([^]+)/, Xo = /\/\*[^]*?\*\//g;
function Yo(e) {
  const t = {};
  return e.replace(Xo, "").split(Jo).forEach((l) => {
    if (l) {
      const n = l.split(Go);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function at(e) {
  let t = "";
  if (ut(e))
    t = e;
  else if (Ie(e))
    for (let l = 0; l < e.length; l++) {
      const n = at(e[l]);
      n && (t += n + " ");
    }
  else if (et(e))
    for (const l in e)
      e[l] && (t += l + " ");
  return t.trim();
}
const Qo = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Zo = /* @__PURE__ */ zn(Qo);
function ws(e) {
  return !!e || e === "";
}
function _o(e, t) {
  if (e.length !== t.length) return !1;
  let l = !0;
  for (let n = 0; l && n < e.length; n++)
    l = Sl(e[n], t[n]);
  return l;
}
function Sl(e, t) {
  if (e === t) return !0;
  let l = gi(e), n = gi(t);
  if (l || n)
    return l && n ? e.getTime() === t.getTime() : !1;
  if (l = Dt(e), n = Dt(t), l || n)
    return e === t;
  if (l = Ie(e), n = Ie(t), l || n)
    return l && n ? _o(e, t) : !1;
  if (l = et(e), n = et(t), l || n) {
    if (!l || !n)
      return !1;
    const a = Object.keys(e).length, i = Object.keys(t).length;
    if (a !== i)
      return !1;
    for (const s in e) {
      const o = e.hasOwnProperty(s), v = t.hasOwnProperty(s);
      if (o && !v || !o && v || !Sl(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Jn(e, t) {
  return e.findIndex((l) => Sl(l, t));
}
const Cs = (e) => !!(e && e.__v_isRef === !0), c = (e) => ut(e) ? e : e == null ? "" : Ie(e) || et(e) && (e.toString === gs || !Re(e.toString)) ? Cs(e) ? c(e.value) : JSON.stringify(e, $s, 2) : String(e), $s = (e, t) => Cs(t) ? $s(e, t.value) : Ol(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [n, a], i) => (l[dn(n, i) + " =>"] = a, l),
    {}
  )
} : Bl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => dn(l))
} : Dt(t) ? dn(t) : et(t) && !Ie(t) && !bs(t) ? String(t) : t, dn = (e, t = "") => {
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
class eu {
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
function tu() {
  return It;
}
let tt;
const cn = /* @__PURE__ */ new WeakSet();
class Ss {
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
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Vs(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, ki(this), Is(this);
    const t = tt, l = jt;
    tt = this, jt = !0;
    try {
      return this.fn();
    } finally {
      Ps(this), tt = t, jt = l, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Yn(t);
      this.deps = this.depsTail = void 0, ki(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? cn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Sn(this) && this.run();
  }
  get dirty() {
    return Sn(this);
  }
}
let xs = 0, Yl, Ql;
function Vs(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Ql, Ql = e;
    return;
  }
  e.next = Yl, Yl = e;
}
function Gn() {
  xs++;
}
function Xn() {
  if (--xs > 0)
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
function Is(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ps(e) {
  let t, l = e.depsTail, n = l;
  for (; n; ) {
    const a = n.prevDep;
    n.version === -1 ? (n === l && (l = a), Yn(n), lu(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = a;
  }
  e.deps = t, e.depsTail = l;
}
function Sn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Ts(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Ts(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === aa) || (e.globalVersion = aa, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Sn(e))))
    return;
  e.flags |= 2;
  const t = e.dep, l = tt, n = jt;
  tt = e, jt = !0;
  try {
    Is(e);
    const a = e.fn(e._value);
    (t.version === 0 || Pt(a, e._value)) && (e.flags |= 128, e._value = a, t.version++);
  } catch (a) {
    throw t.version++, a;
  } finally {
    tt = l, jt = n, Ps(e), e.flags &= -3;
  }
}
function Yn(e, t = !1) {
  const { dep: l, prevSub: n, nextSub: a } = e;
  if (n && (n.nextSub = a, e.prevSub = void 0), a && (a.prevSub = n, e.nextSub = void 0), l.subs === e && (l.subs = n, !n && l.computed)) {
    l.computed.flags &= -5;
    for (let i = l.computed.deps; i; i = i.nextDep)
      Yn(i, !0);
  }
  !t && !--l.sc && l.map && l.map.delete(l.key);
}
function lu(e) {
  const { prevDep: t, nextDep: l } = e;
  t && (t.nextDep = l, e.prevDep = void 0), l && (l.prevDep = t, e.nextDep = void 0);
}
let jt = !0;
const As = [];
function ll() {
  As.push(jt), jt = !1;
}
function al() {
  const e = As.pop();
  jt = e === void 0 ? !0 : e;
}
function ki(e) {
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
let aa = 0;
class au {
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
    if (!tt || !jt || tt === this.computed)
      return;
    let l = this.activeLink;
    if (l === void 0 || l.sub !== tt)
      l = this.activeLink = new au(tt, this), tt.deps ? (l.prevDep = tt.depsTail, tt.depsTail.nextDep = l, tt.depsTail = l) : tt.deps = tt.depsTail = l, Us(l);
    else if (l.version === -1 && (l.version = this.version, l.nextDep)) {
      const n = l.nextDep;
      n.prevDep = l.prevDep, l.prevDep && (l.prevDep.nextDep = n), l.prevDep = tt.depsTail, l.nextDep = void 0, tt.depsTail.nextDep = l, tt.depsTail = l, tt.deps === l && (tt.deps = n);
    }
    return l;
  }
  trigger(t) {
    this.version++, aa++, this.notify(t);
  }
  notify(t) {
    Gn();
    try {
      for (let l = this.subs; l; l = l.prevSub)
        l.sub.notify() && l.sub.dep.notify();
    } finally {
      Xn();
    }
  }
}
function Us(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        Us(n);
    }
    const l = e.dep.subs;
    l !== e && (e.prevSub = l, l && (l.nextSub = e)), e.dep.subs = e;
  }
}
const xn = /* @__PURE__ */ new WeakMap(), Cl = Symbol(
  ""
), Vn = Symbol(
  ""
), na = Symbol(
  ""
);
function gt(e, t, l) {
  if (jt && tt) {
    let n = xn.get(e);
    n || xn.set(e, n = /* @__PURE__ */ new Map());
    let a = n.get(l);
    a || (n.set(l, a = new _a()), a.map = n, a.key = l), a.track();
  }
}
function _t(e, t, l, n, a, i) {
  const s = xn.get(e);
  if (!s) {
    aa++;
    return;
  }
  const o = (v) => {
    v && v.trigger();
  };
  if (Gn(), t === "clear")
    s.forEach(o);
  else {
    const v = Ie(e), d = v && Kn(l);
    if (v && l === "length") {
      const r = Number(n);
      s.forEach((h, y) => {
        (y === "length" || y === na || !Dt(y) && y >= r) && o(h);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), d && o(s.get(na)), t) {
        case "add":
          v ? d && o(s.get("length")) : (o(s.get(Cl)), Ol(e) && o(s.get(Vn)));
          break;
        case "delete":
          v || (o(s.get(Cl)), Ol(e) && o(s.get(Vn)));
          break;
        case "set":
          Ol(e) && o(s.get(Cl));
          break;
      }
  }
  Xn();
}
function Pl(e) {
  const t = Xe(e);
  return t === e ? t : (gt(t, "iterate", na), Ot(e) ? t : t.map(ft));
}
function en(e) {
  return gt(e = Xe(e), "iterate", na), e;
}
const nu = {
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
    return Hl(this, "pop");
  },
  push(...e) {
    return Hl(this, "push", e);
  },
  reduce(e, ...t) {
    return wi(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return wi(this, "reduceRight", e, t);
  },
  shift() {
    return Hl(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Yt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Hl(this, "splice", e);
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
    return Hl(this, "unshift", e);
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
const iu = Array.prototype;
function Yt(e, t, l, n, a, i) {
  const s = en(e), o = s !== e && !Ot(e), v = s[t];
  if (v !== iu[t]) {
    const h = v.apply(e, i);
    return o ? ft(h) : h;
  }
  let d = l;
  s !== e && (o ? d = function(h, y) {
    return l.call(this, ft(h), y, e);
  } : l.length > 2 && (d = function(h, y) {
    return l.call(this, h, y, e);
  }));
  const r = v.call(s, d, n);
  return o && a ? a(r) : r;
}
function wi(e, t, l, n) {
  const a = en(e);
  let i = l;
  return a !== e && (Ot(e) ? l.length > 3 && (i = function(s, o, v) {
    return l.call(this, s, o, v, e);
  }) : i = function(s, o, v) {
    return l.call(this, s, ft(o), v, e);
  }), a[t](i, ...n);
}
function vn(e, t, l) {
  const n = Xe(e);
  gt(n, "iterate", na);
  const a = n[t](...l);
  return (a === -1 || a === !1) && ei(l[0]) ? (l[0] = Xe(l[0]), n[t](...l)) : a;
}
function Hl(e, t, l = []) {
  ll(), Gn();
  const n = Xe(e)[t].apply(e, l);
  return Xn(), al(), n;
}
const su = /* @__PURE__ */ zn("__proto__,__v_isRef,__isVue"), Es = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Dt)
);
function ou(e) {
  Dt(e) || (e = String(e));
  const t = Xe(this);
  return gt(t, "has", e), t.hasOwnProperty(e);
}
class Os {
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
      return n === (a ? i ? pu : js : i ? Ns : Ms).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const s = Ie(t);
    if (!a) {
      let v;
      if (s && (v = nu[l]))
        return v;
      if (l === "hasOwnProperty")
        return ou;
    }
    const o = Reflect.get(
      t,
      l,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      mt(t) ? t : n
    );
    if ((Dt(l) ? Es.has(l) : su(l)) || (a || gt(t, "get", l), i))
      return o;
    if (mt(o)) {
      const v = s && Kn(l) ? o : o.value;
      return a && et(v) ? Pn(v) : v;
    }
    return et(o) ? a ? Pn(o) : Zn(o) : o;
  }
}
class Rs extends Os {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, l, n, a) {
    let i = t[l];
    if (!this._isShallow) {
      const v = vl(i);
      if (!Ot(n) && !vl(n) && (i = Xe(i), n = Xe(n)), !Ie(t) && mt(i) && !mt(n))
        return v || (i.value = n), !0;
    }
    const s = Ie(t) && Kn(l) ? Number(l) < t.length : Ye(t, l), o = Reflect.set(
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
    return (!Dt(l) || !Es.has(l)) && gt(t, "has", l), n;
  }
  ownKeys(t) {
    return gt(
      t,
      "iterate",
      Ie(t) ? "length" : Cl
    ), Reflect.ownKeys(t);
  }
}
class uu extends Os {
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
const ru = /* @__PURE__ */ new Rs(), du = /* @__PURE__ */ new uu(), cu = /* @__PURE__ */ new Rs(!0);
const In = (e) => e, ma = (e) => Reflect.getPrototypeOf(e);
function fu(e, t, l) {
  return function(...n) {
    const a = this.__v_raw, i = Xe(a), s = Ol(i), o = e === "entries" || e === Symbol.iterator && s, v = e === "keys" && s, d = a[e](...n), r = l ? In : t ? Ta : ft;
    return !t && gt(
      i,
      "iterate",
      v ? Vn : Cl
    ), {
      // iterator protocol
      next() {
        const { value: h, done: y } = d.next();
        return y ? { value: h, done: y } : {
          value: o ? [r(h[0]), r(h[1])] : r(h),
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
function vu(e, t) {
  const l = {
    get(a) {
      const i = this.__v_raw, s = Xe(i), o = Xe(a);
      e || (Pt(a, o) && gt(s, "get", a), gt(s, "get", o));
      const { has: v } = ma(s), d = t ? In : e ? Ta : ft;
      if (v.call(s, a))
        return d(i.get(a));
      if (v.call(s, o))
        return d(i.get(o));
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
      const s = this, o = s.__v_raw, v = Xe(o), d = t ? In : e ? Ta : ft;
      return !e && gt(v, "iterate", Cl), o.forEach((r, h) => a.call(i, d(r), d(h), s));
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
        const s = Xe(this), { has: o, get: v } = ma(s);
        let d = o.call(s, a);
        d || (a = Xe(a), d = o.call(s, a));
        const r = v.call(s, a);
        return s.set(a, i), d ? Pt(i, r) && _t(s, "set", a, i) : _t(s, "add", a, i), this;
      },
      delete(a) {
        const i = Xe(this), { has: s, get: o } = ma(i);
        let v = s.call(i, a);
        v || (a = Xe(a), v = s.call(i, a)), o && o.call(i, a);
        const d = i.delete(a);
        return v && _t(i, "delete", a, void 0), d;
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
    l[a] = fu(a, e, t);
  }), l;
}
function Qn(e, t) {
  const l = vu(e, t);
  return (n, a, i) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? n : Reflect.get(
    Ye(l, a) && a in n ? l : n,
    a,
    i
  );
}
const mu = {
  get: /* @__PURE__ */ Qn(!1, !1)
}, hu = {
  get: /* @__PURE__ */ Qn(!1, !0)
}, yu = {
  get: /* @__PURE__ */ Qn(!0, !1)
};
const Ms = /* @__PURE__ */ new WeakMap(), Ns = /* @__PURE__ */ new WeakMap(), js = /* @__PURE__ */ new WeakMap(), pu = /* @__PURE__ */ new WeakMap();
function gu(e) {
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
function bu(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : gu(Ho(e));
}
function Zn(e) {
  return vl(e) ? e : _n(
    e,
    !1,
    ru,
    mu,
    Ms
  );
}
function ku(e) {
  return _n(
    e,
    !1,
    cu,
    hu,
    Ns
  );
}
function Pn(e) {
  return _n(
    e,
    !0,
    du,
    yu,
    js
  );
}
function _n(e, t, l, n, a) {
  if (!et(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = bu(e);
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
function ei(e) {
  return e ? !!e.__v_raw : !1;
}
function Xe(e) {
  const t = e && e.__v_raw;
  return t ? Xe(t) : e;
}
function wu(e) {
  return !Ye(e, "__v_skip") && Object.isExtensible(e) && ks(e, "__v_skip", !0), e;
}
const ft = (e) => et(e) ? Zn(e) : e, Ta = (e) => et(e) ? Pn(e) : e;
function mt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function U(e) {
  return Ds(e, !1);
}
function Al(e) {
  return Ds(e, !0);
}
function Ds(e, t) {
  return mt(e) ? e : new Cu(e, t);
}
class Cu {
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
const $u = {
  get: (e, t, l) => t === "__v_raw" ? e : B(Reflect.get(e, t, l)),
  set: (e, t, l, n) => {
    const a = e[t];
    return mt(a) && !mt(l) ? (a.value = l, !0) : Reflect.set(e, t, l, n);
  }
};
function Ls(e) {
  return Rl(e) ? e : new Proxy(e, $u);
}
class Su {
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
function xu(e) {
  return new Su(e);
}
class Vu {
  constructor(t, l, n) {
    this.fn = t, this.setter = l, this._value = void 0, this.dep = new _a(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = aa - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !l, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    tt !== this)
      return Vs(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Ts(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Iu(e, t, l = !1) {
  let n, a;
  return Re(e) ? n = e : (n = e.get, a = e.set), new Vu(n, a, l);
}
const ya = {}, Aa = /* @__PURE__ */ new WeakMap();
let gl;
function Pu(e, t = !1, l = gl) {
  if (l) {
    let n = Aa.get(l);
    n || Aa.set(l, n = []), n.push(e);
  }
}
function Tu(e, t, l = Je) {
  const { immediate: n, deep: a, once: i, scheduler: s, augmentJob: o, call: v } = l, d = (x) => a ? x : Ot(x) || a === !1 || a === 0 ? el(x, 1) : el(x);
  let r, h, y, g, w = !1, S = !1;
  if (mt(e) ? (h = () => e.value, w = Ot(e)) : Rl(e) ? (h = () => d(e), w = !0) : Ie(e) ? (S = !0, w = e.some((x) => Rl(x) || Ot(x)), h = () => e.map((x) => {
    if (mt(x))
      return x.value;
    if (Rl(x))
      return d(x);
    if (Re(x))
      return v ? v(x, 2) : x();
  })) : Re(e) ? t ? h = v ? () => v(e, 2) : e : h = () => {
    if (y) {
      ll();
      try {
        y();
      } finally {
        al();
      }
    }
    const x = gl;
    gl = r;
    try {
      return v ? v(e, 3, [g]) : e(g);
    } finally {
      gl = x;
    }
  } : h = Wt, t && a) {
    const x = h, L = a === !0 ? 1 / 0 : a;
    h = () => el(x(), L);
  }
  const V = tu(), b = () => {
    r.stop(), V && V.active && Wn(V.effects, r);
  };
  if (i && t) {
    const x = t;
    t = (...L) => {
      x(...L), b();
    };
  }
  let E = S ? new Array(e.length).fill(ya) : ya;
  const R = (x) => {
    if (!(!(r.flags & 1) || !r.dirty && !x))
      if (t) {
        const L = r.run();
        if (a || w || (S ? L.some((N, D) => Pt(N, E[D])) : Pt(L, E))) {
          y && y();
          const N = gl;
          gl = r;
          try {
            const D = [
              L,
              // pass undefined as the old value when it's changed for the first time
              E === ya ? void 0 : S && E[0] === ya ? [] : E,
              g
            ];
            E = L, v ? v(t, 3, D) : (
              // @ts-expect-error
              t(...D)
            );
          } finally {
            gl = N;
          }
        }
      } else
        r.run();
  };
  return o && o(R), r = new Ss(h), r.scheduler = s ? () => s(R, !1) : R, g = (x) => Pu(x, !1, r), y = r.onStop = () => {
    const x = Aa.get(r);
    if (x) {
      if (v)
        v(x, 4);
      else
        for (const L of x) L();
      Aa.delete(r);
    }
  }, t ? n ? R(!0) : E = r.run() : s ? s(R.bind(null, !0), !0) : r.run(), b.pause = r.pause.bind(r), b.resume = r.resume.bind(r), b.stop = b, b;
}
function el(e, t = 1 / 0, l) {
  if (t <= 0 || !et(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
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
  else if (bs(e)) {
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
  if (Re(e)) {
    const a = da(e, t, l, n);
    return a && ps(a) && a.catch((i) => {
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
    const v = t.proxy, d = `https://vuejs.org/error-reference/#runtime-${l}`;
    for (; o; ) {
      const r = o.ec;
      if (r) {
        for (let h = 0; h < r.length; h++)
          if (r[h](e, v, d) === !1)
            return;
      }
      o = o.parent;
    }
    if (i) {
      ll(), da(i, null, 10, [
        e,
        v,
        d
      ]), al();
      return;
    }
  }
  Au(e, l, a, n, s);
}
function Au(e, t, l, n = !0, a = !1) {
  if (a)
    throw e;
  console.error(e);
}
const Ct = [];
let zt = -1;
const Ml = [];
let ol = null, Tl = 0;
const qs = /* @__PURE__ */ Promise.resolve();
let Ua = null;
function xl(e) {
  const t = Ua || qs;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Uu(e) {
  let t = zt + 1, l = Ct.length;
  for (; t < l; ) {
    const n = t + l >>> 1, a = Ct[n], i = ia(a);
    i < e || i === e && a.flags & 2 ? t = n + 1 : l = n;
  }
  return t;
}
function ti(e) {
  if (!(e.flags & 1)) {
    const t = ia(e), l = Ct[Ct.length - 1];
    !l || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= ia(l) ? Ct.push(e) : Ct.splice(Uu(t), 0, e), e.flags |= 1, Fs();
  }
}
function Fs() {
  Ua || (Ua = qs.then(zs));
}
function Eu(e) {
  Ie(e) ? Ml.push(...e) : ol && e.id === -1 ? ol.splice(Tl + 1, 0, e) : e.flags & 1 || (Ml.push(e), e.flags |= 1), Fs();
}
function Ci(e, t, l = zt + 1) {
  for (; l < Ct.length; l++) {
    const n = Ct[l];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      Ct.splice(l, 1), l--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function Bs(e) {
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
function zs(e) {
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
    zt = -1, Ct.length = 0, Bs(), Ua = null, (Ct.length || Ml.length) && zs();
  }
}
let vt = null, Hs = null;
function Ea(e) {
  const t = vt;
  return vt = e, Hs = e && e.type.__scopeId || null, t;
}
function ae(e, t = vt, l) {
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
    let [i, s, o, v = Je] = t[a];
    i && (Re(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && el(s), n.push({
      dir: i,
      instance: l,
      value: s,
      oldValue: void 0,
      arg: o,
      modifiers: v
    }));
  }
  return e;
}
function yl(e, t, l, n) {
  const a = e.dirs, i = t && t.dirs;
  for (let s = 0; s < a.length; s++) {
    const o = a[s];
    i && (o.oldValue = i[s].value);
    let v = o.dir[n];
    v && (ll(), Jt(v, l, 8, [
      e.el,
      o,
      e,
      t
    ]), al());
  }
}
const Ws = Symbol("_vte"), Ou = (e) => e.__isTeleport, Zl = (e) => e && (e.disabled || e.disabled === ""), $i = (e) => e && (e.defer || e.defer === ""), Si = (e) => typeof SVGElement < "u" && e instanceof SVGElement, xi = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Tn = (e, t) => {
  const l = e && e.to;
  return ut(l) ? t ? t(l) : null : l;
}, Ks = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, l, n, a, i, s, o, v, d) {
    const {
      mc: r,
      pc: h,
      pbc: y,
      o: { insert: g, querySelector: w, createText: S, createComment: V }
    } = d, b = Zl(t.props);
    let { shapeFlag: E, children: R, dynamicChildren: x } = t;
    if (e == null) {
      const L = t.el = S(""), N = t.anchor = S("");
      g(L, l, n), g(N, l, n);
      const D = (G, K) => {
        E & 16 && r(
          R,
          G,
          K,
          a,
          i,
          s,
          o,
          v
        );
      }, M = () => {
        const G = t.target = Tn(t.props, w), K = Gs(G, t, S, g);
        G && (s !== "svg" && Si(G) ? s = "svg" : s !== "mathml" && xi(G) && (s = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(G), b || (D(G, K), Ca(t, !1)));
      };
      b && (D(l, N), Ca(t, !0)), $i(t.props) ? (t.el.__isMounted = !1, wt(() => {
        M(), delete t.el.__isMounted;
      }, i)) : M();
    } else {
      if ($i(t.props) && e.el.__isMounted === !1) {
        wt(() => {
          Ks.process(
            e,
            t,
            l,
            n,
            a,
            i,
            s,
            o,
            v,
            d
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const L = t.anchor = e.anchor, N = t.target = e.target, D = t.targetAnchor = e.targetAnchor, M = Zl(e.props), G = M ? l : N, K = M ? L : D;
      if (s === "svg" || Si(N) ? s = "svg" : (s === "mathml" || xi(N)) && (s = "mathml"), x ? (y(
        e.dynamicChildren,
        x,
        G,
        a,
        i,
        s,
        o
      ), si(e, t, !0)) : v || h(
        e,
        t,
        G,
        K,
        a,
        i,
        s,
        o,
        !1
      ), b)
        M ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : pa(
          t,
          l,
          L,
          d,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const me = t.target = Tn(
          t.props,
          w
        );
        me && pa(
          t,
          me,
          null,
          d,
          0
        );
      } else M && pa(
        t,
        N,
        D,
        d,
        1
      );
      Ca(t, b);
    }
  },
  remove(e, t, l, { um: n, o: { remove: a } }, i) {
    const {
      shapeFlag: s,
      children: o,
      anchor: v,
      targetStart: d,
      targetAnchor: r,
      target: h,
      props: y
    } = e;
    if (h && (a(d), a(r)), i && a(v), s & 16) {
      const g = i || !Zl(y);
      for (let w = 0; w < o.length; w++) {
        const S = o[w];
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
  hydrate: Ru
};
function pa(e, t, l, { o: { insert: n }, m: a }, i = 2) {
  i === 0 && n(e.targetAnchor, t, l);
  const { el: s, anchor: o, shapeFlag: v, children: d, props: r } = e, h = i === 2;
  if (h && n(s, t, l), (!h || Zl(r)) && v & 16)
    for (let y = 0; y < d.length; y++)
      a(
        d[y],
        t,
        l,
        2
      );
  h && n(o, t, l);
}
function Ru(e, t, l, n, a, i, {
  o: { nextSibling: s, parentNode: o, querySelector: v, insert: d, createText: r }
}, h) {
  function y(S, V, b, E) {
    V.anchor = h(
      s(S),
      V,
      o(S),
      l,
      n,
      a,
      i
    ), V.targetStart = b, V.targetAnchor = E;
  }
  const g = t.target = Tn(
    t.props,
    v
  ), w = Zl(t.props);
  if (g) {
    const S = g._lpa || g.firstChild;
    if (t.shapeFlag & 16)
      if (w)
        y(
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
        t.targetAnchor || Gs(g, t, r, d), h(
          S && s(S),
          t,
          g,
          l,
          n,
          a,
          i
        );
      }
    Ca(t, w);
  } else w && t.shapeFlag & 16 && y(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const Js = Ks;
function Ca(e, t) {
  const l = e.ctx;
  if (l && l.ut) {
    let n, a;
    for (t ? (n = e.el, a = e.anchor) : (n = e.targetStart, a = e.targetAnchor); n && n !== a; )
      n.nodeType === 1 && n.setAttribute("data-v-owner", l.uid), n = n.nextSibling;
    l.ut();
  }
}
function Gs(e, t, l, n) {
  const a = t.targetStart = l(""), i = t.targetAnchor = l("");
  return a[Ws] = i, e && (n(a, e), n(i, e)), i;
}
const Mu = Symbol("_leaveCb");
function li(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, li(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function zl(e, t) {
  return Re(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    ht({ name: e.name }, t, { setup: e })
  ) : e;
}
function ca() {
  const e = ri();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Xs(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Oa = /* @__PURE__ */ new WeakMap();
function _l(e, t, l, n, a = !1) {
  if (Ie(e)) {
    e.forEach(
      (w, S) => _l(
        w,
        t && (Ie(t) ? t[S] : t),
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
  const i = n.shapeFlag & 4 ? sn(n.component) : n.el, s = a ? null : i, { i: o, r: v } = e, d = t && t.r, r = o.refs === Je ? o.refs = {} : o.refs, h = o.setupState, y = Xe(h), g = h === Je ? ys : (w) => Ye(y, w);
  if (d != null && d !== v) {
    if (Vi(t), ut(d))
      r[d] = null, g(d) && (h[d] = null);
    else if (mt(d)) {
      d.value = null;
      const w = t;
      w.k && (r[w.k] = null);
    }
  }
  if (Re(v))
    da(v, o, 12, [s, r]);
  else {
    const w = ut(v), S = mt(v);
    if (w || S) {
      const V = () => {
        if (e.f) {
          const b = w ? g(v) ? h[v] : r[v] : v.value;
          if (a)
            Ie(b) && Wn(b, i);
          else if (Ie(b))
            b.includes(i) || b.push(i);
          else if (w)
            r[v] = [i], g(v) && (h[v] = r[v]);
          else {
            const E = [i];
            v.value = E, e.k && (r[e.k] = E);
          }
        } else w ? (r[v] = s, g(v) && (h[v] = s)) : S && (v.value = s, e.k && (r[e.k] = s));
      };
      if (s) {
        const b = () => {
          V(), Oa.delete(e);
        };
        b.id = -1, Oa.set(e, b), wt(b, l);
      } else
        Vi(e), V();
    }
  }
}
function Vi(e) {
  const t = Oa.get(e);
  t && (t.flags |= 8, Oa.delete(e));
}
Za().requestIdleCallback;
Za().cancelIdleCallback;
const Nl = (e) => !!e.type.__asyncLoader, Ys = (e) => e.type.__isKeepAlive;
function Nu(e, t) {
  Qs(e, "a", t);
}
function ju(e, t) {
  Qs(e, "da", t);
}
function Qs(e, t, l = bt) {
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
      Ys(a.parent.vnode) && Du(n, t, l, a), a = a.parent;
  }
}
function Du(e, t, l, n) {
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
      const o = fa(l), v = Jt(t, l, e, s);
      return o(), al(), v;
    });
    return n ? a.unshift(i) : a.push(i), i;
  }
}
const sl = (e) => (t, l = bt) => {
  (!ua || e === "sp") && ln(e, (...n) => t(...n), l);
}, Lu = sl("bm"), St = sl("m"), qu = sl(
  "bu"
), Zs = sl("u"), ai = sl(
  "bum"
), qt = sl("um"), Fu = sl(
  "sp"
), Bu = sl("rtg"), zu = sl("rtc");
function Hu(e, t = bt) {
  ln("ec", e, t);
}
const _s = "components";
function eo(e, t) {
  return ao(_s, e, !0, t) || e;
}
const to = Symbol.for("v-ndc");
function lo(e) {
  return ut(e) ? ao(_s, e, !1) || e : e || to;
}
function ao(e, t, l = !0, n = !1) {
  const a = vt || bt;
  if (a) {
    const i = a.type;
    {
      const o = Ur(
        i,
        !1
      );
      if (o && (o === t || o === Et(t) || o === Qa(Et(t))))
        return i;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      Ii(a[e] || i[e], t) || // global registration
      Ii(a.appContext[e], t)
    );
    return !s && n ? i : s;
  }
}
function Ii(e, t) {
  return e && (e[t] || e[Et(t)] || e[Qa(Et(t))]);
}
function se(e, t, l, n) {
  let a;
  const i = l, s = Ie(e);
  if (s || ut(e)) {
    const o = s && Rl(e);
    let v = !1, d = !1;
    o && (v = !Ot(e), d = vl(e), e = en(e)), a = new Array(e.length);
    for (let r = 0, h = e.length; r < h; r++)
      a[r] = t(
        v ? d ? Ta(ft(e[r])) : ft(e[r]) : e[r],
        r,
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
        (o, v) => t(o, v, void 0, i)
      );
    else {
      const o = Object.keys(e);
      a = new Array(o.length);
      for (let v = 0, d = o.length; v < d; v++) {
        const r = o[v];
        a[v] = t(e[r], r, v, i);
      }
    }
  else
    a = [];
  return a;
}
function it(e, t, l = {}, n, a) {
  if (vt.ce || vt.parent && Nl(vt.parent) && vt.parent.ce) {
    const d = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), u(), ue(
      q,
      null,
      [j("slot", l, n && n())],
      d ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), u();
  const s = i && no(i(l)), o = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, v = ue(
    q,
    {
      key: (o && !Dt(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && n ? "_fb" : "")
    },
    s || (n ? n() : []),
    s && e._ === 1 ? 64 : -2
  );
  return v.scopeId && (v.slotScopeIds = [v.scopeId + "-s"]), i && i._c && (i._d = !0), v;
}
function no(e) {
  return e.some((t) => oa(t) ? !(t.type === nl || t.type === q && !no(t.children)) : !0) ? e : null;
}
const An = (e) => e ? xo(e) ? sn(e) : An(e.parent) : null, ea = (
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
    $parent: (e) => An(e.parent),
    $root: (e) => An(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => so(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ti(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = xl.bind(e.proxy)),
    $watch: (e) => vr.bind(e)
  })
), mn = (e, t) => e !== Je && !e.__isScriptSetup && Ye(e, t), Wu = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: l, setupState: n, data: a, props: i, accessCache: s, type: o, appContext: v } = e;
    let d;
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
          (d = e.propsOptions[0]) && Ye(d, t)
        )
          return s[t] = 3, i[t];
        if (l !== Je && Ye(l, t))
          return s[t] = 4, l[t];
        Un && (s[t] = 0);
      }
    }
    const r = ea[t];
    let h, y;
    if (r)
      return t === "$attrs" && gt(e.attrs, "get", ""), r(e);
    if (
      // css module (injected by vue-loader)
      (h = o.__cssModules) && (h = h[t])
    )
      return h;
    if (l !== Je && Ye(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      y = v.config.globalProperties, Ye(y, t)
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
    let v, d;
    return !!(l[o] || e !== Je && o[0] !== "$" && Ye(e, o) || mn(t, o) || (v = i[0]) && Ye(v, o) || Ye(n, o) || Ye(ea, o) || Ye(a.config.globalProperties, o) || (d = s.__cssModules) && d[o]);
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
let Un = !0;
function Ku(e) {
  const t = so(e), l = e.proxy, n = e.ctx;
  Un = !1, t.beforeCreate && Pi(t.beforeCreate, e, "bc");
  const {
    // state
    data: a,
    computed: i,
    methods: s,
    watch: o,
    provide: v,
    inject: d,
    // lifecycle
    created: r,
    beforeMount: h,
    mounted: y,
    beforeUpdate: g,
    updated: w,
    activated: S,
    deactivated: V,
    beforeDestroy: b,
    beforeUnmount: E,
    destroyed: R,
    unmounted: x,
    render: L,
    renderTracked: N,
    renderTriggered: D,
    errorCaptured: M,
    serverPrefetch: G,
    // public API
    expose: K,
    inheritAttrs: me,
    // assets
    components: he,
    directives: ye,
    filters: de
  } = t;
  if (d && Ju(d, n, null), s)
    for (const H in s) {
      const I = s[H];
      Re(I) && (n[H] = I.bind(l));
    }
  if (a) {
    const H = a.call(l, l);
    et(H) && (e.data = Zn(H));
  }
  if (Un = !0, i)
    for (const H in i) {
      const I = i[H], T = Re(I) ? I.bind(l, l) : Re(I.get) ? I.get.bind(l, l) : Wt, k = !Re(I) && Re(I.set) ? I.set.bind(l) : Wt, $ = ee({
        get: T,
        set: k
      });
      Object.defineProperty(n, H, {
        enumerable: !0,
        configurable: !0,
        get: () => $.value,
        set: (Y) => $.value = Y
      });
    }
  if (o)
    for (const H in o)
      io(o[H], n, l, H);
  if (v) {
    const H = Re(v) ? v.call(l) : v;
    Reflect.ownKeys(H).forEach((I) => {
      _u(I, H[I]);
    });
  }
  r && Pi(r, e, "c");
  function _(H, I) {
    Ie(I) ? I.forEach((T) => H(T.bind(l))) : I && H(I.bind(l));
  }
  if (_(Lu, h), _(St, y), _(qu, g), _(Zs, w), _(Nu, S), _(ju, V), _(Hu, M), _(zu, N), _(Bu, D), _(ai, E), _(qt, x), _(Fu, G), Ie(K))
    if (K.length) {
      const H = e.exposed || (e.exposed = {});
      K.forEach((I) => {
        Object.defineProperty(H, I, {
          get: () => l[I],
          set: (T) => l[I] = T,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  L && e.render === Wt && (e.render = L), me != null && (e.inheritAttrs = me), he && (e.components = he), ye && (e.directives = ye), G && Xs(e);
}
function Ju(e, t, l = Wt) {
  Ie(e) && (e = En(e));
  for (const n in e) {
    const a = e[n];
    let i;
    et(a) ? "default" in a ? i = $a(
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
function Pi(e, t, l) {
  Jt(
    Ie(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function io(e, t, l, n) {
  let a = n.includes(".") ? go(l, n) : () => l[n];
  if (ut(e)) {
    const i = t[e];
    Re(i) && Be(a, i);
  } else if (Re(e))
    Be(a, e.bind(l));
  else if (et(e))
    if (Ie(e))
      e.forEach((i) => io(i, t, l, n));
    else {
      const i = Re(e.handler) ? e.handler.bind(l) : t[e.handler];
      Re(i) && Be(a, i, e);
    }
}
function so(e) {
  const t = e.type, { mixins: l, extends: n } = t, {
    mixins: a,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, o = i.get(t);
  let v;
  return o ? v = o : !a.length && !l && !n ? v = t : (v = {}, a.length && a.forEach(
    (d) => Ma(v, d, s, !0)
  ), Ma(v, t, s)), et(t) && i.set(t, v), v;
}
function Ma(e, t, l, n = !1) {
  const { mixins: a, extends: i } = t;
  i && Ma(e, i, l, !0), a && a.forEach(
    (s) => Ma(e, s, l, !0)
  );
  for (const s in t)
    if (!(n && s === "expose")) {
      const o = Gu[s] || l && l[s];
      e[s] = o ? o(e[s], t[s]) : t[s];
    }
  return e;
}
const Gu = {
  data: Ti,
  props: Ai,
  emits: Ai,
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
  watch: Yu,
  // provide / inject
  provide: Ti,
  inject: Xu
};
function Ti(e, t) {
  return t ? e ? function() {
    return ht(
      Re(e) ? e.call(this, this) : e,
      Re(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Xu(e, t) {
  return Gl(En(e), En(t));
}
function En(e) {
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
function Ai(e, t) {
  return e ? Ie(e) && Ie(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ht(
    /* @__PURE__ */ Object.create(null),
    Ra(e),
    Ra(t ?? {})
  ) : t;
}
function Yu(e, t) {
  if (!e) return t;
  if (!t) return e;
  const l = ht(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    l[n] = kt(e[n], t[n]);
  return l;
}
function oo() {
  return {
    app: null,
    config: {
      isNativeTag: ys,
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
let Qu = 0;
function Zu(e, t) {
  return function(n, a = null) {
    Re(n) || (n = ht({}, n)), a != null && !et(a) && (a = null);
    const i = oo(), s = /* @__PURE__ */ new WeakSet(), o = [];
    let v = !1;
    const d = i.app = {
      _uid: Qu++,
      _component: n,
      _props: a,
      _container: null,
      _context: i,
      _instance: null,
      version: Or,
      get config() {
        return i.config;
      },
      set config(r) {
      },
      use(r, ...h) {
        return s.has(r) || (r && Re(r.install) ? (s.add(r), r.install(d, ...h)) : Re(r) && (s.add(r), r(d, ...h))), d;
      },
      mixin(r) {
        return i.mixins.includes(r) || i.mixins.push(r), d;
      },
      component(r, h) {
        return h ? (i.components[r] = h, d) : i.components[r];
      },
      directive(r, h) {
        return h ? (i.directives[r] = h, d) : i.directives[r];
      },
      mount(r, h, y) {
        if (!v) {
          const g = d._ceVNode || j(n, a);
          return g.appContext = i, y === !0 ? y = "svg" : y === !1 && (y = void 0), e(g, r, y), v = !0, d._container = r, r.__vue_app__ = d, sn(g.component);
        }
      },
      onUnmount(r) {
        o.push(r);
      },
      unmount() {
        v && (Jt(
          o,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(r, h) {
        return i.provides[r] = h, d;
      },
      runWithContext(r) {
        const h = jl;
        jl = d;
        try {
          return r();
        } finally {
          jl = h;
        }
      }
    };
    return d;
  };
}
let jl = null;
function _u(e, t) {
  if (bt) {
    let l = bt.provides;
    const n = bt.parent && bt.parent.provides;
    n === l && (l = bt.provides = Object.create(n)), l[e] = t;
  }
}
function $a(e, t, l = !1) {
  const n = ri();
  if (n || jl) {
    let a = jl ? jl._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return l && Re(t) ? t.call(n && n.proxy) : t;
  }
}
const uo = {}, ro = () => Object.create(uo), co = (e) => Object.getPrototypeOf(e) === uo;
function er(e, t, l, n = !1) {
  const a = {}, i = ro();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), fo(e, t, a, i);
  for (const s in e.propsOptions[0])
    s in a || (a[s] = void 0);
  l ? e.props = n ? a : ku(a) : e.type.props ? e.props = a : e.props = i, e.attrs = i;
}
function tr(e, t, l, n) {
  const {
    props: a,
    attrs: i,
    vnode: { patchFlag: s }
  } = e, o = Xe(a), [v] = e.propsOptions;
  let d = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || s > 0) && !(s & 16)
  ) {
    if (s & 8) {
      const r = e.vnode.dynamicProps;
      for (let h = 0; h < r.length; h++) {
        let y = r[h];
        if (an(e.emitsOptions, y))
          continue;
        const g = t[y];
        if (v)
          if (Ye(i, y))
            g !== i[y] && (i[y] = g, d = !0);
          else {
            const w = Et(y);
            a[w] = On(
              v,
              o,
              w,
              g,
              e,
              !1
            );
          }
        else
          g !== i[y] && (i[y] = g, d = !0);
      }
    }
  } else {
    fo(e, t, a, i) && (d = !0);
    let r;
    for (const h in o)
      (!t || // for camelCase
      !Ye(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((r = il(h)) === h || !Ye(t, r))) && (v ? l && // for camelCase
      (l[h] !== void 0 || // for kebab-case
      l[r] !== void 0) && (a[h] = On(
        v,
        o,
        h,
        void 0,
        e,
        !0
      )) : delete a[h]);
    if (i !== o)
      for (const h in i)
        (!t || !Ye(t, h)) && (delete i[h], d = !0);
  }
  d && _t(e.attrs, "set", "");
}
function fo(e, t, l, n) {
  const [a, i] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let v in t) {
      if (Xl(v))
        continue;
      const d = t[v];
      let r;
      a && Ye(a, r = Et(v)) ? !i || !i.includes(r) ? l[r] = d : (o || (o = {}))[r] = d : an(e.emitsOptions, v) || (!(v in n) || d !== n[v]) && (n[v] = d, s = !0);
    }
  if (i) {
    const v = Xe(l), d = o || Je;
    for (let r = 0; r < i.length; r++) {
      const h = i[r];
      l[h] = On(
        a,
        v,
        h,
        d[h],
        e,
        !Ye(d, h)
      );
    }
  }
  return s;
}
function On(e, t, l, n, a, i) {
  const s = e[l];
  if (s != null) {
    const o = Ye(s, "default");
    if (o && n === void 0) {
      const v = s.default;
      if (s.type !== Function && !s.skipFactory && Re(v)) {
        const { propsDefaults: d } = a;
        if (l in d)
          n = d[l];
        else {
          const r = fa(a);
          n = d[l] = v.call(
            null,
            t
          ), r();
        }
      } else
        n = v;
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
const lr = /* @__PURE__ */ new WeakMap();
function vo(e, t, l = !1) {
  const n = l ? lr : t.propsCache, a = n.get(e);
  if (a)
    return a;
  const i = e.props, s = {}, o = [];
  let v = !1;
  if (!Re(e)) {
    const r = (h) => {
      v = !0;
      const [y, g] = vo(h, t, !0);
      ht(s, y), g && o.push(...g);
    };
    !l && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
  }
  if (!i && !v)
    return et(e) && n.set(e, El), El;
  if (Ie(i))
    for (let r = 0; r < i.length; r++) {
      const h = Et(i[r]);
      Ui(h) && (s[h] = Je);
    }
  else if (i)
    for (const r in i) {
      const h = Et(r);
      if (Ui(h)) {
        const y = i[r], g = s[h] = Ie(y) || Re(y) ? { type: y } : ht({}, y), w = g.type;
        let S = !1, V = !0;
        if (Ie(w))
          for (let b = 0; b < w.length; ++b) {
            const E = w[b], R = Re(E) && E.name;
            if (R === "Boolean") {
              S = !0;
              break;
            } else R === "String" && (V = !1);
          }
        else
          S = Re(w) && w.name === "Boolean";
        g[
          0
          /* shouldCast */
        ] = S, g[
          1
          /* shouldCastTrue */
        ] = V, (S || Ye(g, "default")) && o.push(h);
      }
    }
  const d = [s, o];
  return et(e) && n.set(e, d), d;
}
function Ui(e) {
  return e[0] !== "$" && !Xl(e);
}
const ni = (e) => e === "_" || e === "_ctx" || e === "$stable", ii = (e) => Ie(e) ? e.map(Ht) : [Ht(e)], ar = (e, t, l) => {
  if (t._n)
    return t;
  const n = ae((...a) => ii(t(...a)), l);
  return n._c = !1, n;
}, mo = (e, t, l) => {
  const n = e._ctx;
  for (const a in e) {
    if (ni(a)) continue;
    const i = e[a];
    if (Re(i))
      t[a] = ar(a, i, n);
    else if (i != null) {
      const s = ii(i);
      t[a] = () => s;
    }
  }
}, ho = (e, t) => {
  const l = ii(t);
  e.slots.default = () => l;
}, yo = (e, t, l) => {
  for (const n in t)
    (l || !ni(n)) && (e[n] = t[n]);
}, nr = (e, t, l) => {
  const n = e.slots = ro();
  if (e.vnode.shapeFlag & 32) {
    const a = t._;
    a ? (yo(n, t, l), l && ks(n, "_", a, !0)) : mo(t, n);
  } else t && ho(e, t);
}, ir = (e, t, l) => {
  const { vnode: n, slots: a } = e;
  let i = !0, s = Je;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? l && o === 1 ? i = !1 : yo(a, t, l) : (i = !t.$stable, mo(t, a)), s = t;
  } else t && (ho(e, t), s = { default: 1 });
  if (i)
    for (const o in a)
      !ni(o) && s[o] == null && delete a[o];
}, wt = kr;
function sr(e) {
  return or(e);
}
function or(e, t) {
  const l = Za();
  l.__VUE__ = !0;
  const {
    insert: n,
    remove: a,
    patchProp: i,
    createElement: s,
    createText: o,
    createComment: v,
    setText: d,
    setElementText: r,
    parentNode: h,
    nextSibling: y,
    setScopeId: g = Wt,
    insertStaticContent: w
  } = e, S = (P, O, F, ne = null, Z = null, te = null, ce = void 0, re = null, oe = !!O.dynamicChildren) => {
    if (P === O)
      return;
    P && !Wl(P, O) && (ne = be(P), Y(P, Z, te, !0), P = null), O.patchFlag === -2 && (oe = !1, O.dynamicChildren = null);
    const { type: le, ref: xe, shapeFlag: fe } = O;
    switch (le) {
      case nn:
        V(P, O, F, ne);
        break;
      case nl:
        b(P, O, F, ne);
        break;
      case Sa:
        P == null && E(O, F, ne, ce);
        break;
      case q:
        he(
          P,
          O,
          F,
          ne,
          Z,
          te,
          ce,
          re,
          oe
        );
        break;
      default:
        fe & 1 ? L(
          P,
          O,
          F,
          ne,
          Z,
          te,
          ce,
          re,
          oe
        ) : fe & 6 ? ye(
          P,
          O,
          F,
          ne,
          Z,
          te,
          ce,
          re,
          oe
        ) : (fe & 64 || fe & 128) && le.process(
          P,
          O,
          F,
          ne,
          Z,
          te,
          ce,
          re,
          oe,
          Q
        );
    }
    xe != null && Z ? _l(xe, P && P.ref, te, O || P, !O) : xe == null && P && P.ref != null && _l(P.ref, null, te, P, !0);
  }, V = (P, O, F, ne) => {
    if (P == null)
      n(
        O.el = o(O.children),
        F,
        ne
      );
    else {
      const Z = O.el = P.el;
      O.children !== P.children && d(Z, O.children);
    }
  }, b = (P, O, F, ne) => {
    P == null ? n(
      O.el = v(O.children || ""),
      F,
      ne
    ) : O.el = P.el;
  }, E = (P, O, F, ne) => {
    [P.el, P.anchor] = w(
      P.children,
      O,
      F,
      ne,
      P.el,
      P.anchor
    );
  }, R = ({ el: P, anchor: O }, F, ne) => {
    let Z;
    for (; P && P !== O; )
      Z = y(P), n(P, F, ne), P = Z;
    n(O, F, ne);
  }, x = ({ el: P, anchor: O }) => {
    let F;
    for (; P && P !== O; )
      F = y(P), a(P), P = F;
    a(O);
  }, L = (P, O, F, ne, Z, te, ce, re, oe) => {
    O.type === "svg" ? ce = "svg" : O.type === "math" && (ce = "mathml"), P == null ? N(
      O,
      F,
      ne,
      Z,
      te,
      ce,
      re,
      oe
    ) : G(
      P,
      O,
      Z,
      te,
      ce,
      re,
      oe
    );
  }, N = (P, O, F, ne, Z, te, ce, re) => {
    let oe, le;
    const { props: xe, shapeFlag: fe, transition: Ve, dirs: $e } = P;
    if (oe = P.el = s(
      P.type,
      te,
      xe && xe.is,
      xe
    ), fe & 8 ? r(oe, P.children) : fe & 16 && M(
      P.children,
      oe,
      null,
      ne,
      Z,
      hn(P, te),
      ce,
      re
    ), $e && yl(P, null, ne, "created"), D(oe, P, P.scopeId, ce, ne), xe) {
      for (const ze in xe)
        ze !== "value" && !Xl(ze) && i(oe, ze, null, xe[ze], te, ne);
      "value" in xe && i(oe, "value", null, xe.value, te), (le = xe.onVnodeBeforeMount) && Bt(le, ne, P);
    }
    $e && yl(P, null, ne, "beforeMount");
    const Ue = ur(Z, Ve);
    Ue && Ve.beforeEnter(oe), n(oe, O, F), ((le = xe && xe.onVnodeMounted) || Ue || $e) && wt(() => {
      le && Bt(le, ne, P), Ue && Ve.enter(oe), $e && yl(P, null, ne, "mounted");
    }, Z);
  }, D = (P, O, F, ne, Z) => {
    if (F && g(P, F), ne)
      for (let te = 0; te < ne.length; te++)
        g(P, ne[te]);
    if (Z) {
      let te = Z.subTree;
      if (O === te || wo(te.type) && (te.ssContent === O || te.ssFallback === O)) {
        const ce = Z.vnode;
        D(
          P,
          ce,
          ce.scopeId,
          ce.slotScopeIds,
          Z.parent
        );
      }
    }
  }, M = (P, O, F, ne, Z, te, ce, re, oe = 0) => {
    for (let le = oe; le < P.length; le++) {
      const xe = P[le] = re ? ul(P[le]) : Ht(P[le]);
      S(
        null,
        xe,
        O,
        F,
        ne,
        Z,
        te,
        ce,
        re
      );
    }
  }, G = (P, O, F, ne, Z, te, ce) => {
    const re = O.el = P.el;
    let { patchFlag: oe, dynamicChildren: le, dirs: xe } = O;
    oe |= P.patchFlag & 16;
    const fe = P.props || Je, Ve = O.props || Je;
    let $e;
    if (F && pl(F, !1), ($e = Ve.onVnodeBeforeUpdate) && Bt($e, F, O, P), xe && yl(O, P, F, "beforeUpdate"), F && pl(F, !0), (fe.innerHTML && Ve.innerHTML == null || fe.textContent && Ve.textContent == null) && r(re, ""), le ? K(
      P.dynamicChildren,
      le,
      re,
      F,
      ne,
      hn(O, Z),
      te
    ) : ce || I(
      P,
      O,
      re,
      null,
      F,
      ne,
      hn(O, Z),
      te,
      !1
    ), oe > 0) {
      if (oe & 16)
        me(re, fe, Ve, F, Z);
      else if (oe & 2 && fe.class !== Ve.class && i(re, "class", null, Ve.class, Z), oe & 4 && i(re, "style", fe.style, Ve.style, Z), oe & 8) {
        const Ue = O.dynamicProps;
        for (let ze = 0; ze < Ue.length; ze++) {
          const Te = Ue[ze], dt = fe[Te], He = Ve[Te];
          (He !== dt || Te === "value") && i(re, Te, dt, He, Z, F);
        }
      }
      oe & 1 && P.children !== O.children && r(re, O.children);
    } else !ce && le == null && me(re, fe, Ve, F, Z);
    (($e = Ve.onVnodeUpdated) || xe) && wt(() => {
      $e && Bt($e, F, O, P), xe && yl(O, P, F, "updated");
    }, ne);
  }, K = (P, O, F, ne, Z, te, ce) => {
    for (let re = 0; re < O.length; re++) {
      const oe = P[re], le = O[re], xe = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        oe.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (oe.type === q || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Wl(oe, le) || // - In the case of a component, it could contain anything.
        oe.shapeFlag & 198) ? h(oe.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          F
        )
      );
      S(
        oe,
        le,
        xe,
        null,
        ne,
        Z,
        te,
        ce,
        !0
      );
    }
  }, me = (P, O, F, ne, Z) => {
    if (O !== F) {
      if (O !== Je)
        for (const te in O)
          !Xl(te) && !(te in F) && i(
            P,
            te,
            O[te],
            null,
            Z,
            ne
          );
      for (const te in F) {
        if (Xl(te)) continue;
        const ce = F[te], re = O[te];
        ce !== re && te !== "value" && i(P, te, re, ce, Z, ne);
      }
      "value" in F && i(P, "value", O.value, F.value, Z);
    }
  }, he = (P, O, F, ne, Z, te, ce, re, oe) => {
    const le = O.el = P ? P.el : o(""), xe = O.anchor = P ? P.anchor : o("");
    let { patchFlag: fe, dynamicChildren: Ve, slotScopeIds: $e } = O;
    $e && (re = re ? re.concat($e) : $e), P == null ? (n(le, F, ne), n(xe, F, ne), M(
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
      re,
      oe
    )) : fe > 0 && fe & 64 && Ve && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    P.dynamicChildren ? (K(
      P.dynamicChildren,
      Ve,
      F,
      Z,
      te,
      ce,
      re
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (O.key != null || Z && O === Z.subTree) && si(
      P,
      O,
      !0
      /* shallow */
    )) : I(
      P,
      O,
      F,
      xe,
      Z,
      te,
      ce,
      re,
      oe
    );
  }, ye = (P, O, F, ne, Z, te, ce, re, oe) => {
    O.slotScopeIds = re, P == null ? O.shapeFlag & 512 ? Z.ctx.activate(
      O,
      F,
      ne,
      ce,
      oe
    ) : de(
      O,
      F,
      ne,
      Z,
      te,
      ce,
      oe
    ) : W(P, O, oe);
  }, de = (P, O, F, ne, Z, te, ce) => {
    const re = P.component = Vr(
      P,
      ne,
      Z
    );
    if (Ys(P) && (re.ctx.renderer = Q), Ir(re, !1, ce), re.asyncDep) {
      if (Z && Z.registerDep(re, _, ce), !P.el) {
        const oe = re.subTree = j(nl);
        b(null, oe, O, F), P.placeholder = oe.el;
      }
    } else
      _(
        re,
        P,
        O,
        F,
        Z,
        te,
        ce
      );
  }, W = (P, O, F) => {
    const ne = O.component = P.component;
    if (gr(P, O, F))
      if (ne.asyncDep && !ne.asyncResolved) {
        H(ne, O, F);
        return;
      } else
        ne.next = O, ne.update();
    else
      O.el = P.el, ne.vnode = O;
  }, _ = (P, O, F, ne, Z, te, ce) => {
    const re = () => {
      if (P.isMounted) {
        let { next: fe, bu: Ve, u: $e, parent: Ue, vnode: ze } = P;
        {
          const ot = po(P);
          if (ot) {
            fe && (fe.el = ze.el, H(P, fe, ce)), ot.asyncDep.then(() => {
              P.isUnmounted || re();
            });
            return;
          }
        }
        let Te = fe, dt;
        pl(P, !1), fe ? (fe.el = ze.el, H(P, fe, ce)) : fe = ze, Ve && wa(Ve), (dt = fe.props && fe.props.onVnodeBeforeUpdate) && Bt(dt, Ue, fe, ze), pl(P, !0);
        const He = Oi(P), lt = P.subTree;
        P.subTree = He, S(
          lt,
          He,
          // parent may have changed if it's in a teleport
          h(lt.el),
          // anchor may have changed if it's in a fragment
          be(lt),
          P,
          Z,
          te
        ), fe.el = He.el, Te === null && br(P, He.el), $e && wt($e, Z), (dt = fe.props && fe.props.onVnodeUpdated) && wt(
          () => Bt(dt, Ue, fe, ze),
          Z
        );
      } else {
        let fe;
        const { el: Ve, props: $e } = O, { bm: Ue, m: ze, parent: Te, root: dt, type: He } = P, lt = Nl(O);
        pl(P, !1), Ue && wa(Ue), !lt && (fe = $e && $e.onVnodeBeforeMount) && Bt(fe, Te, O), pl(P, !0);
        {
          dt.ce && // @ts-expect-error _def is private
          dt.ce._def.shadowRoot !== !1 && dt.ce._injectChildStyle(He);
          const ot = P.subTree = Oi(P);
          S(
            null,
            ot,
            F,
            ne,
            P,
            Z,
            te
          ), O.el = ot.el;
        }
        if (ze && wt(ze, Z), !lt && (fe = $e && $e.onVnodeMounted)) {
          const ot = O;
          wt(
            () => Bt(fe, Te, ot),
            Z
          );
        }
        (O.shapeFlag & 256 || Te && Nl(Te.vnode) && Te.vnode.shapeFlag & 256) && P.a && wt(P.a, Z), P.isMounted = !0, O = F = ne = null;
      }
    };
    P.scope.on();
    const oe = P.effect = new Ss(re);
    P.scope.off();
    const le = P.update = oe.run.bind(oe), xe = P.job = oe.runIfDirty.bind(oe);
    xe.i = P, xe.id = P.uid, oe.scheduler = () => ti(xe), pl(P, !0), le();
  }, H = (P, O, F) => {
    O.component = P;
    const ne = P.vnode.props;
    P.vnode = O, P.next = null, tr(P, O.props, ne, F), ir(P, O.children, F), ll(), Ci(P), al();
  }, I = (P, O, F, ne, Z, te, ce, re, oe = !1) => {
    const le = P && P.children, xe = P ? P.shapeFlag : 0, fe = O.children, { patchFlag: Ve, shapeFlag: $e } = O;
    if (Ve > 0) {
      if (Ve & 128) {
        k(
          le,
          fe,
          F,
          ne,
          Z,
          te,
          ce,
          re,
          oe
        );
        return;
      } else if (Ve & 256) {
        T(
          le,
          fe,
          F,
          ne,
          Z,
          te,
          ce,
          re,
          oe
        );
        return;
      }
    }
    $e & 8 ? (xe & 16 && Ke(le, Z, te), fe !== le && r(F, fe)) : xe & 16 ? $e & 16 ? k(
      le,
      fe,
      F,
      ne,
      Z,
      te,
      ce,
      re,
      oe
    ) : Ke(le, Z, te, !0) : (xe & 8 && r(F, ""), $e & 16 && M(
      fe,
      F,
      ne,
      Z,
      te,
      ce,
      re,
      oe
    ));
  }, T = (P, O, F, ne, Z, te, ce, re, oe) => {
    P = P || El, O = O || El;
    const le = P.length, xe = O.length, fe = Math.min(le, xe);
    let Ve;
    for (Ve = 0; Ve < fe; Ve++) {
      const $e = O[Ve] = oe ? ul(O[Ve]) : Ht(O[Ve]);
      S(
        P[Ve],
        $e,
        F,
        null,
        Z,
        te,
        ce,
        re,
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
    ) : M(
      O,
      F,
      ne,
      Z,
      te,
      ce,
      re,
      oe,
      fe
    );
  }, k = (P, O, F, ne, Z, te, ce, re, oe) => {
    let le = 0;
    const xe = O.length;
    let fe = P.length - 1, Ve = xe - 1;
    for (; le <= fe && le <= Ve; ) {
      const $e = P[le], Ue = O[le] = oe ? ul(O[le]) : Ht(O[le]);
      if (Wl($e, Ue))
        S(
          $e,
          Ue,
          F,
          null,
          Z,
          te,
          ce,
          re,
          oe
        );
      else
        break;
      le++;
    }
    for (; le <= fe && le <= Ve; ) {
      const $e = P[fe], Ue = O[Ve] = oe ? ul(O[Ve]) : Ht(O[Ve]);
      if (Wl($e, Ue))
        S(
          $e,
          Ue,
          F,
          null,
          Z,
          te,
          ce,
          re,
          oe
        );
      else
        break;
      fe--, Ve--;
    }
    if (le > fe) {
      if (le <= Ve) {
        const $e = Ve + 1, Ue = $e < xe ? O[$e].el : ne;
        for (; le <= Ve; )
          S(
            null,
            O[le] = oe ? ul(O[le]) : Ht(O[le]),
            F,
            Ue,
            Z,
            te,
            ce,
            re,
            oe
          ), le++;
      }
    } else if (le > Ve)
      for (; le <= fe; )
        Y(P[le], Z, te, !0), le++;
    else {
      const $e = le, Ue = le, ze = /* @__PURE__ */ new Map();
      for (le = Ue; le <= Ve; le++) {
        const Ee = O[le] = oe ? ul(O[le]) : Ht(O[le]);
        Ee.key != null && ze.set(Ee.key, le);
      }
      let Te, dt = 0;
      const He = Ve - Ue + 1;
      let lt = !1, ot = 0;
      const Vt = new Array(He);
      for (le = 0; le < He; le++) Vt[le] = 0;
      for (le = $e; le <= fe; le++) {
        const Ee = P[le];
        if (dt >= He) {
          Y(Ee, Z, te, !0);
          continue;
        }
        let X;
        if (Ee.key != null)
          X = ze.get(Ee.key);
        else
          for (Te = Ue; Te <= Ve; Te++)
            if (Vt[Te - Ue] === 0 && Wl(Ee, O[Te])) {
              X = Te;
              break;
            }
        X === void 0 ? Y(Ee, Z, te, !0) : (Vt[X - Ue] = le + 1, X >= ot ? ot = X : lt = !0, S(
          Ee,
          O[X],
          F,
          null,
          Z,
          te,
          ce,
          re,
          oe
        ), dt++);
      }
      const Ft = lt ? rr(Vt) : El;
      for (Te = Ft.length - 1, le = He - 1; le >= 0; le--) {
        const Ee = Ue + le, X = O[Ee], C = O[Ee + 1], p = Ee + 1 < xe ? (
          // #13559, fallback to el placeholder for unresolved async component
          C.el || C.placeholder
        ) : ne;
        Vt[le] === 0 ? S(
          null,
          X,
          F,
          p,
          Z,
          te,
          ce,
          re,
          oe
        ) : lt && (Te < 0 || le !== Ft[Te] ? $(X, F, p, 2) : Te--);
      }
    }
  }, $ = (P, O, F, ne, Z = null) => {
    const { el: te, type: ce, transition: re, children: oe, shapeFlag: le } = P;
    if (le & 6) {
      $(P.component.subTree, O, F, ne);
      return;
    }
    if (le & 128) {
      P.suspense.move(O, F, ne);
      return;
    }
    if (le & 64) {
      ce.move(P, O, F, Q);
      return;
    }
    if (ce === q) {
      n(te, O, F);
      for (let fe = 0; fe < oe.length; fe++)
        $(oe[fe], O, F, ne);
      n(P.anchor, O, F);
      return;
    }
    if (ce === Sa) {
      R(P, O, F);
      return;
    }
    if (ne !== 2 && le & 1 && re)
      if (ne === 0)
        re.beforeEnter(te), n(te, O, F), wt(() => re.enter(te), Z);
      else {
        const { leave: fe, delayLeave: Ve, afterLeave: $e } = re, Ue = () => {
          P.ctx.isUnmounted ? a(te) : n(te, O, F);
        }, ze = () => {
          te._isLeaving && te[Mu](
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
  }, Y = (P, O, F, ne = !1, Z = !1) => {
    const {
      type: te,
      props: ce,
      ref: re,
      children: oe,
      dynamicChildren: le,
      shapeFlag: xe,
      patchFlag: fe,
      dirs: Ve,
      cacheIndex: $e
    } = P;
    if (fe === -2 && (Z = !1), re != null && (ll(), _l(re, null, F, P, !0), al()), $e != null && (O.renderCache[$e] = void 0), xe & 256) {
      O.ctx.deactivate(P);
      return;
    }
    const Ue = xe & 1 && Ve, ze = !Nl(P);
    let Te;
    if (ze && (Te = ce && ce.onVnodeBeforeUnmount) && Bt(Te, O, P), xe & 6)
      Pe(P.component, F, ne);
    else {
      if (xe & 128) {
        P.suspense.unmount(F, ne);
        return;
      }
      Ue && yl(P, null, O, "beforeUnmount"), xe & 64 ? P.type.remove(
        P,
        O,
        F,
        Q,
        ne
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
      ) : (te === q && fe & 384 || !Z && xe & 16) && Ke(oe, O, F), ne && Oe(P);
    }
    (ze && (Te = ce && ce.onVnodeUnmounted) || Ue) && wt(() => {
      Te && Bt(Te, O, P), Ue && yl(P, null, O, "unmounted");
    }, F);
  }, Oe = (P) => {
    const { type: O, el: F, anchor: ne, transition: Z } = P;
    if (O === q) {
      Ae(F, ne);
      return;
    }
    if (O === Sa) {
      x(P);
      return;
    }
    const te = () => {
      a(F), Z && !Z.persisted && Z.afterLeave && Z.afterLeave();
    };
    if (P.shapeFlag & 1 && Z && !Z.persisted) {
      const { leave: ce, delayLeave: re } = Z, oe = () => ce(F, te);
      re ? re(P.el, te, oe) : oe();
    } else
      te();
  }, Ae = (P, O) => {
    let F;
    for (; P !== O; )
      F = y(P), a(P), P = F;
    a(O);
  }, Pe = (P, O, F) => {
    const { bum: ne, scope: Z, job: te, subTree: ce, um: re, m: oe, a: le } = P;
    Ei(oe), Ei(le), ne && wa(ne), Z.stop(), te && (te.flags |= 8, Y(ce, P, O, F)), re && wt(re, O), wt(() => {
      P.isUnmounted = !0;
    }, O);
  }, Ke = (P, O, F, ne = !1, Z = !1, te = 0) => {
    for (let ce = te; ce < P.length; ce++)
      Y(P[ce], O, F, ne, Z);
  }, be = (P) => {
    if (P.shapeFlag & 6)
      return be(P.component.subTree);
    if (P.shapeFlag & 128)
      return P.suspense.next();
    const O = y(P.anchor || P.el), F = O && O[Ws];
    return F ? y(F) : O;
  };
  let nt = !1;
  const pe = (P, O, F) => {
    P == null ? O._vnode && Y(O._vnode, null, null, !0) : S(
      O._vnode || null,
      P,
      O,
      null,
      null,
      null,
      F
    ), O._vnode = P, nt || (nt = !0, Ci(), Bs(), nt = !1);
  }, Q = {
    p: S,
    um: Y,
    m: $,
    r: Oe,
    mt: de,
    mc: M,
    pc: I,
    pbc: K,
    n: be,
    o: e
  };
  return {
    render: pe,
    hydrate: void 0,
    createApp: Zu(pe)
  };
}
function hn({ type: e, props: t }, l) {
  return l === "svg" && e === "foreignObject" || l === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : l;
}
function pl({ effect: e, job: t }, l) {
  l ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function ur(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function si(e, t, l = !1) {
  const n = e.children, a = t.children;
  if (Ie(n) && Ie(a))
    for (let i = 0; i < n.length; i++) {
      const s = n[i];
      let o = a[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = a[i] = ul(a[i]), o.el = s.el), !l && o.patchFlag !== -2 && si(s, o)), o.type === nn && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = s.el), o.type === nl && !o.el && (o.el = s.el);
    }
}
function rr(e) {
  const t = e.slice(), l = [0];
  let n, a, i, s, o;
  const v = e.length;
  for (n = 0; n < v; n++) {
    const d = e[n];
    if (d !== 0) {
      if (a = l[l.length - 1], e[a] < d) {
        t[n] = a, l.push(n);
        continue;
      }
      for (i = 0, s = l.length - 1; i < s; )
        o = i + s >> 1, e[l[o]] < d ? i = o + 1 : s = o;
      d < e[l[i]] && (i > 0 && (t[n] = l[i - 1]), l[i] = n);
    }
  }
  for (i = l.length, s = l[i - 1]; i-- > 0; )
    l[i] = s, s = t[s];
  return l;
}
function po(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : po(t);
}
function Ei(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const dr = Symbol.for("v-scx"), cr = () => $a(dr);
function fr(e, t) {
  return oi(
    e,
    null,
    { flush: "sync" }
  );
}
function Be(e, t, l) {
  return oi(e, t, l);
}
function oi(e, t, l = Je) {
  const { immediate: n, deep: a, flush: i, once: s } = l, o = ht({}, l), v = t && n || !t && i !== "post";
  let d;
  if (ua) {
    if (i === "sync") {
      const g = cr();
      d = g.__watcherHandles || (g.__watcherHandles = []);
    } else if (!v) {
      const g = () => {
      };
      return g.stop = Wt, g.resume = Wt, g.pause = Wt, g;
    }
  }
  const r = bt;
  o.call = (g, w, S) => Jt(g, r, w, S);
  let h = !1;
  i === "post" ? o.scheduler = (g) => {
    wt(g, r && r.suspense);
  } : i !== "sync" && (h = !0, o.scheduler = (g, w) => {
    w ? g() : ti(g);
  }), o.augmentJob = (g) => {
    t && (g.flags |= 4), h && (g.flags |= 2, r && (g.id = r.uid, g.i = r));
  };
  const y = Tu(e, t, o);
  return ua && (d ? d.push(y) : v && y()), y;
}
function vr(e, t, l) {
  const n = this.proxy, a = ut(e) ? e.includes(".") ? go(n, e) : () => n[e] : e.bind(n, n);
  let i;
  Re(t) ? i = t : (i = t.handler, l = t);
  const s = fa(this), o = oi(a, i.bind(n), l);
  return s(), o;
}
function go(e, t) {
  const l = t.split(".");
  return () => {
    let n = e;
    for (let a = 0; a < l.length && n; a++)
      n = n[l[a]];
    return n;
  };
}
function yt(e, t, l = Je) {
  const n = ri(), a = Et(t), i = il(t), s = bo(e, a), o = xu((v, d) => {
    let r, h = Je, y;
    return fr(() => {
      const g = e[a];
      Pt(r, g) && (r = g, d());
    }), {
      get() {
        return v(), l.get ? l.get(r) : r;
      },
      set(g) {
        const w = l.set ? l.set(g) : g;
        if (!Pt(w, r) && !(h !== Je && Pt(g, h)))
          return;
        const S = n.vnode.props;
        S && // check if parent has passed v-model
        (t in S || a in S || i in S) && (`onUpdate:${t}` in S || `onUpdate:${a}` in S || `onUpdate:${i}` in S) || (r = g, d()), n.emit(`update:${t}`, w), Pt(g, w) && Pt(g, h) && !Pt(w, y) && d(), h = g, y = w;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let v = 0;
    return {
      next() {
        return v < 2 ? { value: v++ ? s || Je : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const bo = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Et(t)}Modifiers`] || e[`${il(t)}Modifiers`];
function mr(e, t, ...l) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Je;
  let a = l;
  const i = t.startsWith("update:"), s = i && bo(n, t.slice(7));
  s && (s.trim && (a = l.map((r) => ut(r) ? r.trim() : r)), s.number && (a = l.map(Pa)));
  let o, v = n[o = rn(t)] || // also try camelCase event handler (#2249)
  n[o = rn(Et(t))];
  !v && i && (v = n[o = rn(il(t))]), v && Jt(
    v,
    e,
    6,
    a
  );
  const d = n[o + "Once"];
  if (d) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, Jt(
      d,
      e,
      6,
      a
    );
  }
}
const hr = /* @__PURE__ */ new WeakMap();
function ko(e, t, l = !1) {
  const n = l ? hr : t.emitsCache, a = n.get(e);
  if (a !== void 0)
    return a;
  const i = e.emits;
  let s = {}, o = !1;
  if (!Re(e)) {
    const v = (d) => {
      const r = ko(d, t, !0);
      r && (o = !0, ht(s, r));
    };
    !l && t.mixins.length && t.mixins.forEach(v), e.extends && v(e.extends), e.mixins && e.mixins.forEach(v);
  }
  return !i && !o ? (et(e) && n.set(e, null), null) : (Ie(i) ? i.forEach((v) => s[v] = null) : ht(s, i), et(e) && n.set(e, s), s);
}
function an(e, t) {
  return !e || !Xa(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Ye(e, t[0].toLowerCase() + t.slice(1)) || Ye(e, il(t)) || Ye(e, t));
}
function Oi(e) {
  const {
    type: t,
    vnode: l,
    proxy: n,
    withProxy: a,
    propsOptions: [i],
    slots: s,
    attrs: o,
    emit: v,
    render: d,
    renderCache: r,
    props: h,
    data: y,
    setupState: g,
    ctx: w,
    inheritAttrs: S
  } = e, V = Ea(e);
  let b, E;
  try {
    if (l.shapeFlag & 4) {
      const x = a || n, L = x;
      b = Ht(
        d.call(
          L,
          x,
          r,
          h,
          g,
          y,
          w
        )
      ), E = o;
    } else {
      const x = t;
      b = Ht(
        x.length > 1 ? x(
          h,
          { attrs: o, slots: s, emit: v }
        ) : x(
          h,
          null
        )
      ), E = t.props ? o : yr(o);
    }
  } catch (x) {
    ta.length = 0, tn(x, e, 1), b = j(nl);
  }
  let R = b;
  if (E && S !== !1) {
    const x = Object.keys(E), { shapeFlag: L } = R;
    x.length && L & 7 && (i && x.some(Hn) && (E = pr(
      E,
      i
    )), R = Ll(R, E, !1, !0));
  }
  return l.dirs && (R = Ll(R, null, !1, !0), R.dirs = R.dirs ? R.dirs.concat(l.dirs) : l.dirs), l.transition && li(R, l.transition), b = R, Ea(V), b;
}
const yr = (e) => {
  let t;
  for (const l in e)
    (l === "class" || l === "style" || Xa(l)) && ((t || (t = {}))[l] = e[l]);
  return t;
}, pr = (e, t) => {
  const l = {};
  for (const n in e)
    (!Hn(n) || !(n.slice(9) in t)) && (l[n] = e[n]);
  return l;
};
function gr(e, t, l) {
  const { props: n, children: a, component: i } = e, { props: s, children: o, patchFlag: v } = t, d = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (l && v >= 0) {
    if (v & 1024)
      return !0;
    if (v & 16)
      return n ? Ri(n, s, d) : !!s;
    if (v & 8) {
      const r = t.dynamicProps;
      for (let h = 0; h < r.length; h++) {
        const y = r[h];
        if (s[y] !== n[y] && !an(d, y))
          return !0;
      }
    }
  } else
    return (a || o) && (!o || !o.$stable) ? !0 : n === s ? !1 : n ? s ? Ri(n, s, d) : !0 : !!s;
  return !1;
}
function Ri(e, t, l) {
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
function br({ vnode: e, parent: t }, l) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = l, t = t.parent;
    else
      break;
  }
}
const wo = (e) => e.__isSuspense;
function kr(e, t) {
  t && t.pendingBranch ? Ie(e) ? t.effects.push(...e) : t.effects.push(e) : Eu(e);
}
const q = Symbol.for("v-fgt"), nn = Symbol.for("v-txt"), nl = Symbol.for("v-cmt"), Sa = Symbol.for("v-stc"), ta = [];
let Ut = null;
function u(e = !1) {
  ta.push(Ut = e ? null : []);
}
function wr() {
  ta.pop(), Ut = ta[ta.length - 1] || null;
}
let sa = 1;
function Na(e, t = !1) {
  sa += e, e < 0 && Ut && t && (Ut.hasOnce = !0);
}
function Co(e) {
  return e.dynamicChildren = sa > 0 ? Ut || El : null, wr(), sa > 0 && Ut && Ut.push(e), e;
}
function m(e, t, l, n, a, i) {
  return Co(
    f(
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
function ue(e, t, l, n, a) {
  return Co(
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
function Wl(e, t) {
  return e.type === t.type && e.key === t.key;
}
const $o = ({ key: e }) => e ?? null, xa = ({
  ref: e,
  ref_key: t,
  ref_for: l
}) => (typeof e == "number" && (e = "" + e), e != null ? ut(e) || mt(e) || Re(e) ? { i: vt, r: e, k: t, f: !!l } : e : null);
function f(e, t = null, l = null, n = 0, a = null, i = e === q ? 0 : 1, s = !1, o = !1) {
  const v = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && $o(t),
    ref: t && xa(t),
    scopeId: Hs,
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
  return o ? (ui(v, l), i & 128 && e.normalize(v)) : l && (v.shapeFlag |= ut(l) ? 8 : 16), sa > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  Ut && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (v.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  v.patchFlag !== 32 && Ut.push(v), v;
}
const j = Cr;
function Cr(e, t = null, l = null, n = 0, a = null, i = !1) {
  if ((!e || e === to) && (e = nl), oa(e)) {
    const o = Ll(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && ui(o, l), sa > 0 && !i && Ut && (o.shapeFlag & 6 ? Ut[Ut.indexOf(e)] = o : Ut.push(o)), o.patchFlag = -2, o;
  }
  if (Er(e) && (e = e.__vccOpts), t) {
    t = $r(t);
    let { class: o, style: v } = t;
    o && !ut(o) && (t.class = at(o)), et(v) && (ei(v) && !Ie(v) && (v = ht({}, v)), t.style = rl(v));
  }
  const s = ut(e) ? 1 : wo(e) ? 128 : Ou(e) ? 64 : et(e) ? 4 : Re(e) ? 2 : 0;
  return f(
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
function $r(e) {
  return e ? ei(e) || co(e) ? ht({}, e) : e : null;
}
function Ll(e, t, l = !1, n = !1) {
  const { props: a, ref: i, patchFlag: s, children: o, transition: v } = e, d = t ? dl(a || {}, t) : a, r = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && $o(d),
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
    transition: v,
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
  return v && n && li(
    r,
    v.clone(r)
  ), r;
}
function z(e = " ", t = 0) {
  return j(nn, null, e, t);
}
function So(e, t) {
  const l = j(Sa, null, e);
  return l.staticCount = t, l;
}
function A(e = "", t = !1) {
  return t ? (u(), ue(nl, null, e)) : j(nl, null, e);
}
function Ht(e) {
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
function ui(e, t) {
  let l = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (Ie(t))
    l = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), ui(e, a()), a._c && (a._d = !0));
      return;
    } else {
      l = 32;
      const a = t._;
      !a && !co(t) ? t._ctx = vt : a === 3 && vt && (vt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Re(t) ? (t = { default: t, _ctx: vt }, l = 32) : (t = String(t), n & 64 ? (l = 16, t = [z(t)]) : l = 8);
  e.children = t, e.shapeFlag |= l;
}
function dl(...e) {
  const t = {};
  for (let l = 0; l < e.length; l++) {
    const n = e[l];
    for (const a in n)
      if (a === "class")
        t.class !== n.class && (t.class = at([t.class, n.class]));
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
const Sr = oo();
let xr = 0;
function Vr(e, t, l) {
  const n = e.type, a = (t ? t.appContext : e.appContext) || Sr, i = {
    uid: xr++,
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
    scope: new eu(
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
    propsOptions: vo(n, a),
    emitsOptions: ko(n, a),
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = mr.bind(null, i), e.ce && e.ce(i), i;
}
let bt = null;
const ri = () => bt || vt;
let ja, Rn;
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
  ), Rn = t(
    "__VUE_SSR_SETTERS__",
    (l) => ua = l
  );
}
const fa = (e) => {
  const t = bt;
  return ja(e), e.scope.on(), () => {
    e.scope.off(), ja(t);
  };
}, Mi = () => {
  bt && bt.scope.off(), ja(null);
};
function xo(e) {
  return e.vnode.shapeFlag & 4;
}
let ua = !1;
function Ir(e, t = !1, l = !1) {
  t && Rn(t);
  const { props: n, children: a } = e.vnode, i = xo(e);
  er(e, n, i, t), nr(e, a, l || t);
  const s = i ? Pr(e, t) : void 0;
  return t && Rn(!1), s;
}
function Pr(e, t) {
  const l = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Wu);
  const { setup: n } = l;
  if (n) {
    ll();
    const a = e.setupContext = n.length > 1 ? Ar(e) : null, i = fa(e), s = da(
      n,
      e,
      0,
      [
        e.props,
        a
      ]
    ), o = ps(s);
    if (al(), i(), (o || e.sp) && !Nl(e) && Xs(e), o) {
      if (s.then(Mi, Mi), t)
        return s.then((v) => {
          Ni(e, v);
        }).catch((v) => {
          tn(v, e, 0);
        });
      e.asyncDep = s;
    } else
      Ni(e, s);
  } else
    Vo(e);
}
function Ni(e, t, l) {
  Re(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : et(t) && (e.setupState = Ls(t)), Vo(e);
}
function Vo(e, t, l) {
  const n = e.type;
  e.render || (e.render = n.render || Wt);
  {
    const a = fa(e);
    ll();
    try {
      Ku(e);
    } finally {
      al(), a();
    }
  }
}
const Tr = {
  get(e, t) {
    return gt(e, "get", ""), e[t];
  }
};
function Ar(e) {
  const t = (l) => {
    e.exposed = l || {};
  };
  return {
    attrs: new Proxy(e.attrs, Tr),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function sn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Ls(wu(e.exposed)), {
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
function Ur(e, t = !0) {
  return Re(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Er(e) {
  return Re(e) && "__vccOpts" in e;
}
const ee = (e, t) => Iu(e, t, ua);
function ve(e, t, l) {
  try {
    Na(-1);
    const n = arguments.length;
    return n === 2 ? et(t) && !Ie(t) ? oa(t) ? j(e, null, [t]) : j(e, t) : j(e, null, t) : (n > 3 ? l = Array.prototype.slice.call(arguments, 2) : n === 3 && oa(l) && (l = [l]), j(e, t, l));
  } finally {
    Na(1);
  }
}
const Or = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Mn;
const ji = typeof window < "u" && window.trustedTypes;
if (ji)
  try {
    Mn = /* @__PURE__ */ ji.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Io = Mn ? (e) => Mn.createHTML(e) : (e) => e, Rr = "http://www.w3.org/2000/svg", Mr = "http://www.w3.org/1998/Math/MathML", Zt = typeof document < "u" ? document : null, Di = Zt && /* @__PURE__ */ Zt.createElement("template"), Nr = {
  insert: (e, t, l) => {
    t.insertBefore(e, l || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, l, n) => {
    const a = t === "svg" ? Zt.createElementNS(Rr, e) : t === "mathml" ? Zt.createElementNS(Mr, e) : l ? Zt.createElement(e, { is: l }) : Zt.createElement(e);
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
      Di.innerHTML = Io(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = Di.content;
      if (n === "svg" || n === "mathml") {
        const v = o.firstChild;
        for (; v.firstChild; )
          o.appendChild(v.firstChild);
        o.removeChild(v);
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
}, jr = Symbol("_vtc");
function Dr(e, t, l) {
  const n = e[jr];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : l ? e.setAttribute("class", t) : e.className = t;
}
const Da = Symbol("_vod"), Po = Symbol("_vsh"), $l = {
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
  e.style.display = t ? e[Da] : "none", e[Po] = !t;
}
const Lr = Symbol(""), qr = /(?:^|;)\s*display\s*:/;
function Fr(e, t, l) {
  const n = e.style, a = ut(l);
  let i = !1;
  if (l && !a) {
    if (t)
      if (ut(t))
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
      const s = n[Lr];
      s && (l += ";" + s), n.cssText = l, i = qr.test(l);
    }
  } else t && e.removeAttribute("style");
  Da in e && (e[Da] = i ? n.display : "", e[Po] && (n.display = "none"));
}
const Li = /\s*!important$/;
function Va(e, t, l) {
  if (Ie(l))
    l.forEach((n) => Va(e, t, n));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const n = Br(e, t);
    Li.test(l) ? e.setProperty(
      il(n),
      l.replace(Li, ""),
      "important"
    ) : e[n] = l;
  }
}
const qi = ["Webkit", "Moz", "ms"], yn = {};
function Br(e, t) {
  const l = yn[t];
  if (l)
    return l;
  let n = Et(t);
  if (n !== "filter" && n in e)
    return yn[t] = n;
  n = Qa(n);
  for (let a = 0; a < qi.length; a++) {
    const i = qi[a] + n;
    if (i in e)
      return yn[t] = i;
  }
  return t;
}
const Fi = "http://www.w3.org/1999/xlink";
function Bi(e, t, l, n, a, i = Zo(t)) {
  n && t.startsWith("xlink:") ? l == null ? e.removeAttributeNS(Fi, t.slice(6, t.length)) : e.setAttributeNS(Fi, t, l) : l == null || i && !ws(l) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : Dt(l) ? String(l) : l
  );
}
function zi(e, t, l, n, a) {
  if (t === "innerHTML" || t === "textContent") {
    l != null && (e[t] = t === "innerHTML" ? Io(l) : l);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const o = i === "OPTION" ? e.getAttribute("value") || "" : e.value, v = l == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(l);
    (o !== v || !("_value" in e)) && (e.value = v), l == null && e.removeAttribute(t), e._value = l;
    return;
  }
  let s = !1;
  if (l === "" || l == null) {
    const o = typeof e[t];
    o === "boolean" ? l = ws(l) : l == null && o === "string" ? (l = "", s = !0) : o === "number" && (l = 0, s = !0);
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
function zr(e, t, l, n) {
  e.removeEventListener(t, l, n);
}
const Hi = Symbol("_vei");
function Hr(e, t, l, n, a = null) {
  const i = e[Hi] || (e[Hi] = {}), s = i[t];
  if (n && s)
    s.value = n;
  else {
    const [o, v] = Wr(t);
    if (n) {
      const d = i[t] = Gr(
        n,
        a
      );
      tl(e, o, d, v);
    } else s && (zr(e, o, s, v), i[t] = void 0);
  }
}
const Wi = /(?:Once|Passive|Capture)$/;
function Wr(e) {
  let t;
  if (Wi.test(e)) {
    t = {};
    let n;
    for (; n = e.match(Wi); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : il(e.slice(2)), t];
}
let pn = 0;
const Kr = /* @__PURE__ */ Promise.resolve(), Jr = () => pn || (Kr.then(() => pn = 0), pn = Date.now());
function Gr(e, t) {
  const l = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= l.attached)
      return;
    Jt(
      Xr(n, l.value),
      t,
      5,
      [n]
    );
  };
  return l.value = e, l.attached = Jr(), l;
}
function Xr(e, t) {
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
const Ki = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Yr = (e, t, l, n, a, i) => {
  const s = a === "svg";
  t === "class" ? Dr(e, n, s) : t === "style" ? Fr(e, l, n) : Xa(t) ? Hn(t) || Hr(e, t, l, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Qr(e, t, n, s)) ? (zi(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Bi(e, t, n, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !ut(n)) ? zi(e, Et(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), Bi(e, t, n, s));
};
function Qr(e, t, l, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Ki(t) && Re(l));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return Ki(t) && ut(l) ? !1 : t in e;
}
const ml = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Ie(t) ? (l) => wa(t, l) : t;
};
function Zr(e) {
  e.target.composing = !0;
}
function Ji(e) {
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
    }), t || (tl(e, "compositionstart", Zr), tl(e, "compositionend", Ji), tl(e, "change", Ji));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: l, modifiers: { lazy: n, trim: a, number: i } }, s) {
    if (e[Rt] = ml(s), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? Pa(e.value) : e.value, v = t ?? "";
    o !== v && (document.activeElement === e && e.type !== "range" && (n && t === l || a && e.value.trim() === v) || (e.value = v));
  }
}, La = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[Rt] = ml(l), tl(e, "change", () => {
      const n = e._modelValue, a = ql(e), i = e.checked, s = e[Rt];
      if (Ie(n)) {
        const o = Jn(n, a), v = o !== -1;
        if (i && !v)
          s(n.concat(a));
        else if (!i && v) {
          const d = [...n];
          d.splice(o, 1), s(d);
        }
      } else if (Bl(n)) {
        const o = new Set(n);
        i ? o.add(a) : o.delete(a), s(o);
      } else
        s(Ao(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Gi,
  beforeUpdate(e, t, l) {
    e[Rt] = ml(l), Gi(e, t, l);
  }
};
function Gi(e, { value: t, oldValue: l }, n) {
  e._modelValue = t;
  let a;
  if (Ie(t))
    a = Jn(t, n.props.value) > -1;
  else if (Bl(t))
    a = t.has(n.props.value);
  else {
    if (t === l) return;
    a = Sl(t, Ao(e, !0));
  }
  e.checked !== a && (e.checked = a);
}
const To = {
  created(e, { value: t }, l) {
    e.checked = Sl(t, l.props.value), e[Rt] = ml(l), tl(e, "change", () => {
      e[Rt](ql(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: l }, n) {
    e[Rt] = ml(n), t !== l && (e.checked = Sl(t, n.props.value));
  }
}, st = {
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
    Xi(e, t);
  },
  beforeUpdate(e, t, l) {
    e[Rt] = ml(l);
  },
  updated(e, { value: t }) {
    e._assigning || Xi(e, t);
  }
};
function Xi(e, t) {
  const l = e.multiple, n = Ie(t);
  if (!(l && !n && !Bl(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const s = e.options[a], o = ql(s);
      if (l)
        if (n) {
          const v = typeof o;
          v === "string" || v === "number" ? s.selected = t.some((d) => String(d) === String(o)) : s.selected = Jn(t, o) > -1;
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
function Ao(e, t) {
  const l = t ? "_trueValue" : "_falseValue";
  return l in e ? e[l] : t;
}
const Uo = {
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
function _r(e, t) {
  switch (e) {
    case "SELECT":
      return st;
    case "TEXTAREA":
      return qe;
    default:
      switch (t) {
        case "checkbox":
          return La;
        case "radio":
          return To;
        default:
          return qe;
      }
  }
}
function ga(e, t, l, n, a) {
  const s = _r(
    e.tagName,
    l.props && l.props.type
  )[a];
  s && s(e, t, l, n);
}
const ed = ["ctrl", "shift", "alt", "meta"], td = {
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
  exact: (e, t) => ed.some((l) => e[`${l}Key`] && !t.includes(l))
}, Ne = (e, t) => {
  const l = e._withMods || (e._withMods = {}), n = t.join(".");
  return l[n] || (l[n] = ((a, ...i) => {
    for (let s = 0; s < t.length; s++) {
      const o = td[t[s]];
      if (o && o(a, t)) return;
    }
    return e(a, ...i);
  }));
}, ld = {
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
      (s) => s === i || ld[s] === i
    ))
      return e(a);
  }));
}, ad = /* @__PURE__ */ ht({ patchProp: Yr }, Nr);
let Yi;
function nd() {
  return Yi || (Yi = sr(ad));
}
const Dl = ((...e) => {
  const t = nd().createApp(...e), { mount: l } = t;
  return t.mount = (n) => {
    const a = sd(n);
    if (!a) return;
    const i = t._component;
    !Re(i) && !i.render && !i.template && (i.template = a.innerHTML), a.nodeType === 1 && (a.textContent = "");
    const s = l(a, !1, id(a));
    return a instanceof Element && (a.removeAttribute("v-cloak"), a.setAttribute("data-v-app", "")), s;
  }, t;
});
function id(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function sd(e) {
  return ut(e) ? document.querySelector(e) : e;
}
const od = ["aria-labelledby"], ud = { class: "between" }, rd = ["id"], Lt = {
  __name: "Overlay",
  props: /* @__PURE__ */ ct({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = yt(e, "modelValue"), l = U(), n = ca();
    let a;
    return ai(() => {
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
      class: at(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": B(n),
      onClose: s[2] || (s[2] = (o) => {
        var v;
        t.value = !1, (v = B(a)) == null || v.focus();
      }),
      onClick: s[3] || (s[3] = Ne((o) => l.value.close(), ["self"]))
    }, [
      f("div", null, [
        f("div", ud, [
          f("h2", { id: B(n) }, c(e.title), 9, rd),
          f("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = Ne((o) => l.value.close(), ["stop"])),
            onMousedown: s[1] || (s[1] = Ne(() => {
            }, ["prevent"]))
          }, " × ", 32)
        ]),
        it(i.$slots, "default")
      ])
    ], 42, od));
  }
}, dd = ["aria-label"], cd = { key: 0 }, fd = {
  key: 0,
  role: "alert"
}, vd = { key: 1 }, md = { key: 2 }, hd = {
  key: 3,
  class: "notice-list"
}, yd = ["disabled", "onClick"], pd = { dir: "auto" }, gd = { key: 0 }, bd = { dir: "auto" }, kd = ["href"], wd = {
  key: 1,
  role: "status"
}, Cd = {
  key: 2,
  role: "alert"
}, $d = ["disabled"], Qi = "/admin/api/me/notices", Sd = {
  __name: "NoticeMenu",
  props: ["pages", "t", "locale"],
  setup(e) {
    const t = [
      { key: "reviews", title: e.t("دیدگاه", "Review"), path: "/checkout/api/moderation" },
      { key: "ratings", title: e.t("امتیاز", "Rating"), path: "/checkout/api/ratings/pending" }
    ].filter((D) => e.pages.has(D.key)), l = U(), n = U(), a = U(!1), i = U(), s = U(), o = U([]), v = U(/* @__PURE__ */ new Set()), d = U(!1), r = U(!1), h = U(""), y = U(!1), g = ee(() => o.value.filter((D) => !v.value.has(D.key)).length), w = (D) => D.toLocaleString(e.locale);
    let S = 0, V = 0;
    async function b(D) {
      const M = await fetch(D, { cache: "no-store" });
      if (!M.ok) throw Error();
      return M.json();
    }
    async function E(D, M = !1) {
      const G = await b(D.path + (M ? "?authors=1&item=" : ""));
      return (G.reviews || G).map((K, me) => {
        var he, ye;
        return {
          source: D,
          key: D.key + "/" + K.id,
          id: K.id,
          author: K.author,
          item: K.item || (K.kind === "product" ? K.key : ""),
          name: (ye = (he = G.items) == null ? void 0 : he[me]) == null ? void 0 : ye.name,
          text: D.key === "reviews" ? K.text : K.stars ? w(K.stars) + e.t(" از ۵", " / 5") : ""
        };
      });
    }
    async function R() {
      const D = ++S;
      try {
        const [M, G] = await Promise.all([b(Qi), Promise.all(t.map((K) => E(K)))]);
        if (D !== S) return;
        o.value = G.flat(), v.value = /* @__PURE__ */ new Set([...v.value, ...M]), r.value = !0, d.value = !1;
      } catch {
        D === S && (d.value = !0);
      }
    }
    async function x(D) {
      if (!(y.value || v.value.has(D.key))) {
        y.value = !0;
        try {
          if ((await fetch(Qi, { method: "PUT", headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: JSON.stringify({ keys: [D.key] }) })).status !== 204) throw Error();
          v.value.add(D.key), i.value === D && (h.value = "");
        } catch {
          i.value === D && (h.value = e.t("خواندن ثبت نشد.", "Read status was not saved."));
        } finally {
          y.value = !1;
        }
      }
    }
    async function L(D) {
      var G, K, me, he;
      const M = ++V;
      l.value.open = !1, n.value.focus(), i.value = null, h.value = "", a.value = !0;
      try {
        const ye = (await E(D.source, !0)).find((de) => de.key === D.key);
        if (!(ye != null && ye.text)) throw Error();
        if (M !== V || !a.value) return;
        if (ye.item && !ye.name) {
          const de = await b("/api/v1/catalog/variants?preview=" + encodeURIComponent(ye.item)).catch(() => null);
          ye.name = (K = (G = de == null ? void 0 : de.rows) == null ? void 0 : G.find((W) => W.item.id === ye.item)) == null ? void 0 : K.item.title;
        }
        if (M !== V || !a.value) return;
        i.value = ye, await xl(), await new Promise((de) => requestAnimationFrame(() => requestAnimationFrame(de))), M === V && a.value && ((me = s.value) != null && me.getClientRects().length) && ((he = s.value.closest("dialog")) != null && he.open) && await x(i.value);
      } catch {
        M === V && (h.value = e.t("این اعلان در دسترس نیست.", "Notification unavailable."));
      }
    }
    function N(D) {
      l.value.contains(D.target) || (l.value.open = !1);
    }
    return St(() => {
      R(), document.addEventListener("pointerdown", N);
      for (const D of t) window.addEventListener(D.key + "-count", R);
    }), qt(() => {
      S++, V++, document.removeEventListener("pointerdown", N);
      for (const D of t) window.removeEventListener(D.key + "-count", R);
    }), (D, M) => {
      var G;
      return u(), m(q, null, [
        f("details", {
          ref_key: "menu",
          ref: l,
          class: "head-queue",
          onToggle: M[1] || (M[1] = (K) => l.value.open && R()),
          onKeydown: M[2] || (M[2] = Gt((K) => {
            l.value.open = !1, n.value.focus();
          }, ["esc"]))
        }, [
          f("summary", {
            ref_key: "bell",
            ref: n,
            class: "head-icon",
            "aria-label": e.t("اعلان‌ها", "Notifications") + (r.value && !d.value ? " · " + w(g.value) + e.t(" جدید", " new") : "")
          }, [
            M[6] || (M[6] = f("svg", { "aria-hidden": "true" }, [
              f("use", { href: "/assets/navigation.svg#bell" })
            ], -1)),
            r.value && !d.value && g.value ? (u(), m("small", cd, c(w(g.value)), 1)) : A("", !0)
          ], 8, dd),
          f("div", null, [
            f("strong", null, c(e.t("اعلان‌ها", "Notifications")), 1),
            d.value ? (u(), m("p", fd, [
              z(c(e.t("دریافت اعلان‌ها ناموفق بود.", "Could not load notifications.")) + " ", 1),
              f("button", { onClick: R }, c(e.t("تلاش دوباره", "Retry")), 1)
            ])) : r.value ? o.value.length ? (u(), m("div", hd, [
              (u(!0), m(q, null, se(o.value, (K) => (u(), m("button", {
                key: K.key,
                class: at(["notice-row", { pending: !v.value.has(K.key) }]),
                disabled: y.value,
                onClick: (me) => L(K)
              }, [
                f("span", null, c(K.source.title) + " " + c(K.name || K.author || ""), 1),
                f("small", null, c(v.value.has(K.key) ? e.t("خوانده شده", "Read") : e.t("جدید", "New")), 1),
                f("bdi", pd, c(K.text), 1)
              ], 10, yd))), 128))
            ])) : (u(), m("p", md, c(e.t("اعلانی در انتظار بررسی نیست.", "No pending notifications.")), 1)) : (u(), m("p", vd, c(e.t("در حال دریافت…", "Loading…")), 1)),
            e.pages.has("messages") ? (u(), m("a", {
              key: 4,
              href: "#messages",
              onClick: M[0] || (M[0] = (K) => l.value.open = !1)
            }, c(e.t("مدیریت اعلان‌ها", "Manage notifications")), 1)) : A("", !0)
          ])
        ], 544),
        (u(), ue(Js, { to: "body" }, [
          j(Lt, {
            modelValue: a.value,
            "onUpdate:modelValue": M[5] || (M[5] = (K) => a.value = K),
            class: "notice-detail",
            title: ((G = i.value) == null ? void 0 : G.source.title) || e.t("اعلان", "Notification")
          }, {
            default: ae(() => [
              i.value ? (u(), m("div", {
                key: 0,
                class: "notice-content",
                ref_key: "content",
                ref: s
              }, [
                i.value.author || i.value.name ? (u(), m("strong", gd, c([i.value.author, i.value.name].filter(Boolean).join(" · ")), 1)) : A("", !0),
                f("p", bd, c(i.value.text), 1),
                f("a", {
                  href: "#" + i.value.source.key + (i.value.item ? "?item=" + encodeURIComponent(i.value.item) : ""),
                  onClick: M[3] || (M[3] = (K) => a.value = !1)
                }, c(e.t("رفتن به صف بررسی", "Open moderation queue")), 9, kd)
              ], 512)) : h.value ? A("", !0) : (u(), m("p", wd, c(e.t("در حال دریافت…", "Loading…")), 1)),
              h.value ? (u(), m("p", Cd, [
                z(c(h.value) + " ", 1),
                i.value ? (u(), m("button", {
                  key: 0,
                  disabled: y.value,
                  onClick: M[4] || (M[4] = (K) => x(i.value))
                }, c(e.t("ثبت دوباره", "Retry")), 9, $d)) : A("", !0)
              ])) : A("", !0)
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ]))
      ], 64);
    };
  }
};
function xd() {
  const e = document.createElement("div");
  e.className = "admin-hint", e.setAttribute("aria-hidden", "true"), e.hidden = !0, document.body.append(e);
  let t = null, l;
  function n() {
    clearTimeout(l), e.hidden = !0, t != null && t.dataset.hintTitle && (t.title = t.dataset.hintTitle, delete t.dataset.hintTitle), t = null;
  }
  function a(i) {
    var d;
    const s = (d = i.target) == null ? void 0 : d.closest("button[aria-label],a[aria-label],summary[aria-label],.workbar a[title]");
    if (!s || t === s || !s.querySelector("svg") || s.closest("dialog") || i.type === "focusin" && !s.matches(":focus-visible")) return;
    const o = s.getAttribute("aria-label") || s.title, v = s.closest(".nav-small .workbar");
    !o || !v && (s.closest(".workbar") || s.innerText.trim()) || (n(), t = s, s.title && (s.dataset.hintTitle = s.title, s.removeAttribute("title")), l = window.setTimeout(() => {
      var S;
      if (!s.isConnected) return n();
      e.textContent = o, e.hidden = !1;
      const r = s.getBoundingClientRect(), h = e.offsetWidth, y = e.offsetHeight;
      let g = r.left + (r.width - h) / 2, w = r.top - y - 8;
      if (v) {
        const V = v.getBoundingClientRect();
        g = v.matches(":dir(rtl)") ? V.left - h - 8 : V.right + 8;
        const b = (S = document.querySelector("body > header")) == null ? void 0 : S.getBoundingClientRect();
        w = Math.max(r.top + (r.height - y) / 2, ((b == null ? void 0 : b.bottom) ?? 0) + 4);
      } else s.closest(".workbar") ? (g = r.left > h + 8 ? r.left - h - 8 : r.right + 8, w = r.top + (r.height - y) / 2) : w < 6 && (w = r.bottom + 8);
      e.style.left = Math.max(6, Math.min(g, innerWidth - h - 6)) + "px", e.style.top = Math.max(6, Math.min(w, innerHeight - y - 6)) + "px";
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
const Vd = ["width", "height"], Id = ["innerHTML"], Pd = ["href"], De = {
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
      }, null, 8, Id)) : (u(), m("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, Pd))
    ], 8, Vd));
  }
}, Td = {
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
}, Eo = {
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
}, Zi = {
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
}, At = (e, t) => t(Td[e] || Eo[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), Ad = {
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
function Ud(e, t, l, n, a, i) {
  var o, v;
  const s = [];
  for (const [d, r] of Object.entries(e.paths))
    if (!(d === "/admin/api/ticket-assignees" || d.includes("/Me/") || d.startsWith("/my-") || d.includes("WalletTopUps") && t !== "order" || d.includes("/Debug/") || d.includes("/Callback/") || d.startsWith("/callback/")) && !(t === "wishlist" && d !== "/admin/api/popular-wishes") && !(t === "identity" && !d.startsWith("/admin/api/sessions")) && !(t === "catalog" && !d.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && d !== "/checkout/api/moderation" || t === "ratings" && d !== "/checkout/api/ratings/pending") && !(t === "notification" && d !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(d)) && !(t === "integration" && !d.startsWith("/integration/")) && !(t === "payment" && ["/v1/api/Payment", "/v1/api/Payment/Refund"].includes(d)) && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(d) || !a && d.startsWith("/signing-keys/"))))
      for (const [h, y] of Object.entries(r)) {
        if (!n && h !== "get") continue;
        const g = d.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((L) => !L.startsWith("{")), w = g[0], S = g.at(-1), V = {
          get: d.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[h], b = l(
          Ad[d] || (Zi[S] ? (["keys", "Preferences"].includes(S) ? V + " " : "") + Zi[S] : g.length > 1 ? V + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[S] || S) : V) + " " + (Eo[w] || { api: "فروشگاه", media: "رسانه" }[w] || w),
          h.toUpperCase() + " · " + g.join(" / ")
        ), E = ((o = y.requestBody) == null ? void 0 : o.content) || {};
        let R = Nn(e, ((v = E["application/json"]) == null ? void 0 : v.schema) || {});
        if (d === "/attributions/record" && t === "referral") {
          const { purchaseId: L, code: N } = R.properties;
          R = { type: "object", properties: { purchaseId: L, code: N }, required: ["purchaseId", "code"] };
        }
        const x = (y.parameters || []).filter(
          (L) => ["path", "query"].includes(L.in) && !(d === "/tickets/search" && L.name === "preview")
        );
        s.push({
          title: b,
          method: h,
          path: d,
          resource: w,
          params: x,
          schema: R,
          binary: !!y.requestBody && !E["application/json"],
          key: h + " " + d
        });
      }
  return s;
}
function Nn(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function qa(e) {
  return Array.isArray(e) ? e.map(qa) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, l]) => [t, qa(l)])
  ) : e;
}
async function We(e, t = "get", l) {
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
const Ed = ["aria-label", "disabled"], Od = ["src"], Rd = { class: "portrait-editor" }, Md = ["src"], Nd = ["disabled"], jd = ["disabled"], Dd = ["value"], Ld = ["value"], qd = {
  key: 0,
  role: "alert"
}, Fd = ["disabled"], gn = "/admin/api/me", Bd = {
  __name: "StaffCard",
  props: ["t", "owner"],
  setup(e) {
    const t = U(), l = U({}), n = U(!1), a = U(!1), i = U("");
    async function s() {
      i.value = "";
      try {
        t.value = await We(gn);
      } catch {
        i.value = e.t("بارگیری نمایه ممکن نشد.", "Could not load profile.");
      }
    }
    St(s);
    async function o(d) {
      const r = d.target.files[0];
      if (d.target.value = "", !r) return;
      a.value = !0, i.value = "";
      let h;
      try {
        if (r.size > 8388608 || !["image/png", "image/jpeg", "image/webp"].includes(r.type)) throw Error();
        h = await createImageBitmap(r);
        const y = document.createElement("canvas"), g = Math.min(h.width, h.height);
        y.width = y.height = 256;
        const w = y.getContext("2d");
        w.fillStyle = "#fff", w.fillRect(0, 0, 256, 256), w.drawImage(h, (h.width - g) / 2, (h.height - g) / 2, g, g, 0, 0, 256, 256), l.value.portrait = y.toDataURL("image/jpeg", 0.88).split(",")[1];
      } catch {
        i.value = e.t("تصویر معتبر تا ۸ مگابایت انتخاب کنید.", "Choose an image up to 8 MiB.");
      } finally {
        h == null || h.close(), a.value = !1;
      }
    }
    async function v() {
      if (!a.value) {
        a.value = !0;
        try {
          const d = { name: (l.value.name || "").trim(), phone: (l.value.phone || "").replace(/[۰-۹٠-٩]/g, (r) => r.charCodeAt(0) & 15).trim() };
          l.value.portrait !== t.value.portrait && (d.portrait = l.value.portrait), await We(gn, "put", d), t.value = await We(gn), n.value = !1;
        } catch {
          i.value = e.t("نام و شماره تماس را بررسی کنید.", "Check your details.");
        } finally {
          a.value = !1;
        }
      }
    }
    return (d, r) => {
      var h, y;
      return u(), m(q, null, [
        f("button", {
          class: "profile-button",
          "aria-haspopup": "dialog",
          "aria-label": e.t("نمایهٔ من", "My profile") + " " + (((h = t.value) == null ? void 0 : h.name) || ""),
          disabled: !t.value && !i.value,
          onClick: r[0] || (r[0] = (g) => t.value ? (l.value = { ...t.value }, i.value = "", n.value = !0) : s())
        }, [
          (y = t.value) != null && y.portrait ? (u(), m("img", {
            key: 0,
            class: "staff-photo",
            src: "data:image/jpeg;base64," + t.value.portrait,
            alt: ""
          }, null, 8, Od)) : (u(), ue(De, {
            key: 1,
            class: "staff-placeholder",
            name: "user-round",
            size: 24
          })),
          f("span", null, c(!t.value && i.value ? e.t("تلاش دوباره", "Retry") : e.t("نمایهٔ من", "My profile")), 1)
        ], 8, Ed),
        j(Lt, {
          modelValue: n.value,
          "onUpdate:modelValue": r[5] || (r[5] = (g) => n.value = g),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: ae(() => [
            f("form", {
              class: "staff-card-form",
              onSubmit: Ne(v, ["prevent"])
            }, [
              f("div", Rd, [
                l.value.portrait ? (u(), m("img", {
                  key: 0,
                  class: "staff-photo",
                  src: "data:image/jpeg;base64," + l.value.portrait,
                  alt: ""
                }, null, 8, Md)) : (u(), ue(De, {
                  key: 1,
                  class: "staff-placeholder",
                  name: "user-round",
                  size: 32
                })),
                f("input", {
                  hidden: "",
                  ref: "photoInput",
                  type: "file",
                  accept: "image/png,image/jpeg,image/webp",
                  onChange: o
                }, null, 544),
                f("button", {
                  type: "button",
                  disabled: a.value,
                  onClick: r[1] || (r[1] = (g) => d.$refs.photoInput.click())
                }, c(e.t("انتخاب عکس", "Choose photo")), 9, Nd),
                l.value.portrait ? (u(), m("button", {
                  key: 2,
                  type: "button",
                  disabled: a.value,
                  onClick: r[2] || (r[2] = (g) => l.value.portrait = "")
                }, c(e.t("حذف عکس", "Remove photo")), 9, jd)) : A("", !0)
              ]),
              f("label", null, [
                z(c(e.t("ایمیل ورود", "Sign-in email")), 1),
                f("input", {
                  type: "email",
                  dir: "ltr",
                  readonly: "",
                  value: l.value.email
                }, null, 8, Dd)
              ]),
              f("label", null, [
                z(c(e.t("نقش", "Role")), 1),
                f("input", {
                  readonly: "",
                  value: e.owner ? e.t("مالک", "Owner") : l.value.role
                }, null, 8, Ld)
              ]),
              f("label", null, [
                z(c(e.t("نام و نام خانوادگی", "Full name")), 1),
                ge(f("input", {
                  "onUpdate:modelValue": r[3] || (r[3] = (g) => l.value.name = g),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [qe, l.value.name]
                ])
              ]),
              f("label", null, [
                z(c(e.t("شماره تماس", "Phone")), 1),
                ge(f("input", {
                  "onUpdate:modelValue": r[4] || (r[4] = (g) => l.value.phone = g),
                  type: "tel",
                  dir: "ltr",
                  maxlength: "20",
                  autocomplete: "tel"
                }, null, 512), [
                  [qe, l.value.phone]
                ])
              ]),
              i.value ? (u(), m("p", qd, c(i.value), 1)) : A("", !0),
              f("button", { disabled: a.value }, c(e.t("ذخیره", "Save")), 9, Fd)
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
function zd(e, t, l) {
  const n = e.closest(".admin-search"), a = document.createElement("div"), i = document.createElement("div"), s = document.createElement("div");
  a.className = "workspace-results", a.hidden = !0, i.id = "workspace-options", i.setAttribute("role", "listbox"), i.setAttribute("aria-label", l("بخش‌های مدیریت", "Workspaces")), s.className = "search-empty", s.setAttribute("role", "status"), a.append(i, s), n.append(a), e.setAttribute("role", "combobox"), e.setAttribute("aria-autocomplete", "list"), e.setAttribute("aria-expanded", "false"), e.setAttribute("aria-controls", i.id);
  const o = t.map((S) => {
    var R, x, L;
    const V = S.textContent.trim(), b = ((L = (x = (R = S.closest("details")) == null ? void 0 : R.querySelector("summary")) == null ? void 0 : x.firstChild) == null ? void 0 : L.textContent) || "", E = S.hash === "#support" ? "تیکت ticket" : S.hash === "#payments" ? "کیف پول wallet" : "";
    return { link: S, title: V, group: b, terms: [V, b, S.hash.slice(1), E].map(Nt) };
  });
  let v = -1, d = [];
  function r() {
    v = -1, a.hidden = !0, e.removeAttribute("aria-activedescendant"), e.setAttribute("aria-expanded", "false");
  }
  function h() {
    e.value = "", r();
  }
  function y(S) {
    var b;
    if (!d.length) return;
    (b = i.children[v]) == null || b.setAttribute("aria-selected", "false"), v = (S + d.length) % d.length;
    const V = i.children[v];
    V.setAttribute("aria-selected", "true"), e.setAttribute("aria-activedescendant", V.id), V.scrollIntoView({ block: "nearest" });
  }
  function g(S) {
    var b;
    const V = (b = d[S]) == null ? void 0 : b.link;
    V && (h(), V.click(), e.blur());
  }
  function w() {
    const S = Nt(e.value);
    if (!S) return r();
    d = o.filter((V) => V.terms.some((b) => b.includes(S))).sort((V, b) => Number(b.terms[0].includes(S)) - Number(V.terms[0].includes(S))), i.replaceChildren(), v = -1, e.removeAttribute("aria-activedescendant"), d.forEach(({ title: V, group: b }, E) => {
      const R = document.createElement("div");
      if (R.id = "workspace-option-" + E, R.setAttribute("role", "option"), R.setAttribute("aria-selected", "false"), R.textContent = V, b) {
        const x = document.createElement("small");
        x.textContent = b, R.append(x);
      }
      R.onclick = () => g(E), i.append(R);
    }), s.hidden = d.length > 0, s.textContent = d.length ? "" : l("بخشی پیدا نشد. نام کوتاه‌تری بنویسید.", "No match. Try a shorter name."), a.hidden = !1, a.scrollTop = 0, e.setAttribute("aria-expanded", "true"), y(0);
  }
  a.onmousedown = (S) => S.preventDefault(), e.addEventListener("input", w), e.addEventListener("focus", w), e.addEventListener("blur", r), e.addEventListener("keydown", (S) => {
    if (!S.isComposing) {
      if (S.key === "Escape") {
        S.preventDefault(), h();
        return;
      }
      a.hidden || (S.key === "Enter" && (S.preventDefault(), g(v)), (S.key === "ArrowDown" || S.key === "ArrowUp") && (S.preventDefault(), y(v + (S.key === "ArrowDown" ? 1 : -1))));
    }
  });
  for (const S of t) S.addEventListener("click", h);
}
const Hd = [
  ["فروش و مالی", "Sales", "orders baskets invoices payments"],
  ["کالا و انبار", "Catalog", "products taxonomy inventory library"],
  ["ارتباط با مشتری", "Customers", "customers support messages reviews ratings"],
  ["موقعیت‌ها", "Locations", "locations provinces cities"],
  ["بازاریابی", "Marketing", "coupons referrals popular"],
  ["ویترین و محتوا", "Storefront", "navigation content themes"],
  ["مدیریت و اتصال", "Administration", "team connections licenses registry reference-integration"]
];
function Wd(e, t, l, n) {
  const a = [...e.querySelectorAll("a")], i = [], s = new Set(a.filter((d) => d.hash !== "#overview"));
  let o = {};
  try {
    o = JSON.parse(localStorage.getItem(n) || "{}") || {};
  } catch {
  }
  function v() {
    try {
      localStorage.setItem(n, JSON.stringify(o));
    } catch {
    }
  }
  for (const [d, r, h] of [...Hd, ["سایر", "Other", ""]]) {
    const y = [...s].filter((E) => !h || h.split(" ").includes(E.hash.slice(1)));
    if (!y.length) continue;
    const g = document.createElement("details"), w = document.createElement("summary");
    g.dataset.group = r, w.textContent = l(d, r);
    const S = document.createElement("small");
    S.className = "nav-count", S.textContent = y.length.toLocaleString(document.documentElement.lang), w.append(S), g.append(w);
    const V = /* @__PURE__ */ new Map(), b = { catalog: l("کاتالوگ", "Catalog"), customer: l("مشتریان", "Customers"), identity: l("هویت", "Identity"), content: l("محتوا", "Content") };
    for (const E of y) {
      const R = E.dataset.module || "";
      if (r === "Locations" || !b[R] || y.filter((x) => x.dataset.module === R).length < 2) {
        g.append(E);
        continue;
      }
      if (!V.has(R)) {
        const x = document.createElement("details"), L = document.createElement("summary");
        x.dataset.group = r + "-" + R;
        const N = document.createElement("span");
        N.textContent = b[R], N.className = "branch-title", L.append(N), x.append(L), g.append(x), V.set(R, x), i.push(x), x.open = o[x.dataset.group] ?? !0, o[x.dataset.group] = x.open, L.addEventListener("click", () => {
          o[x.dataset.group] = !x.open, v();
        });
      }
      V.get(R).append(E);
    }
    for (const E of y) s.delete(E);
    g.open = o[r] ?? i.length === 0, o[r] = g.open, w.addEventListener("click", () => {
      o[r] = !g.open, v();
    }), i.push(g), e.append(g);
  }
  return zd(t, a, l), function(r) {
    var h;
    for (const y of a)
      if (y.hash === r) {
        y.setAttribute("aria-current", "page");
        const g = y.closest("details");
        if (g) {
          g.open = !0;
          const w = (h = g.parentElement) == null ? void 0 : h.closest("details");
          w && (w.open = !0);
        }
        e.clientHeight && (e.scrollTop += y.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else y.removeAttribute("aria-current");
  };
}
const Kd = ["for"], Jd = { class: "ck-entry" }, Gd = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], Xd = ["disabled"], Yd = ["aria-label", "disabled"], Qd = ["aria-label", "aria-multiselectable", "aria-busy", "id"], Zd = ["role", "aria-label"], _d = { key: 0 }, ec = ["data-value", "id", "aria-selected", "aria-disabled", "data-active", "onClick"], tc = { "aria-hidden": "true" }, lc = {
  key: 0,
  role: "status"
}, ac = {
  key: 0,
  class: "ck-chips"
}, nc = ["disabled", "aria-label", "onClick"], ic = {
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
    const l = e, n = yt(e, "modelValue"), a = t, i = ca(), s = U(), o = U(), v = U(!1), d = U(""), r = U(-1), h = ee(
      () => l.multiple ? n.value ?? [] : n.value == null ? [] : [n.value]
    ), y = ee(
      () => l.options.map(
        (W) => typeof W == "string" ? { value: W, label: W } : W
      )
    ), g = ee(
      () => new Map(y.value.map((W) => [W.value, W.label]))
    ), w = ee(
      () => y.value.map((W) => {
        const _ = l.grouped ? W.group || "سایر" : "";
        return {
          item: W,
          key: _,
          term: Nt(W.label + " " + _ + " " + (W.keywords || ""))
        };
      })
    ), S = ee(() => {
      const W = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const _ = Nt(d.value);
      for (const { item: I, key: T, term: k } of w.value)
        k.includes(_) && (W.has(T) || W.set(T, []), W.get(T).push(I));
      let H = 0;
      return Array.from(W, ([I, T]) => ({
        name: I,
        rows: T.map((k) => ({ ...k, index: H++ }))
      }));
    }), V = ee(() => S.value.flatMap((W) => W.rows)), b = (W) => h.value.includes(W.value), E = (W) => W.disabled || !b(W) && l.multiple && l.max != null && h.value.length >= l.max, R = ee(() => V.value.filter((W) => !E(W)));
    function x(W) {
      r.value = W, xl(
        () => {
          var _, H;
          return (H = (_ = s.value) == null ? void 0 : _.querySelector('[data-active="true"]')) == null ? void 0 : H.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function L() {
      var W;
      x(((W = R.value.find(b) || R.value[0]) == null ? void 0 : W.index) ?? -1);
    }
    Be(R, () => {
      v.value && L();
    }), Be(d, (W) => a("search", W)), Be(
      () => l.disabled,
      (W) => {
        W && K();
      }
    );
    function N() {
      o.value.focus(), v.value ? K() : G();
    }
    const D = U();
    function M() {
      if (!v.value || !D.value) return;
      const W = s.value.getBoundingClientRect(), _ = D.value, H = Math.max(W.width, 184), I = getComputedStyle(s.value).direction === "rtl" ? W.right - H : W.left, T = innerHeight - W.bottom < 190 && W.top > innerHeight - W.bottom;
      Object.assign(_.style, {
        width: H + "px",
        left: Math.max(8, Math.min(I, innerWidth - H - 8)) + "px",
        top: T ? "auto" : W.bottom + 5 + "px",
        bottom: T ? innerHeight - W.top + 5 + "px" : "auto"
      });
    }
    Be(v, (W, _, H) => {
      !l.navigation || !W || (M(), window.addEventListener("scroll", M, !0), window.addEventListener("resize", M), H(() => {
        window.removeEventListener("scroll", M, !0), window.removeEventListener("resize", M);
      }));
    }, { flush: "post" });
    function G() {
      l.disabled || v.value || (v.value = !0, L());
    }
    function K() {
      v.value = !1, d.value = "", r.value = -1;
    }
    function me(W) {
      n.value = h.value.filter((_) => _ !== W), o.value.focus();
    }
    function he(W) {
      !W || E(W) || (l.multiple ? (b(W) ? me(W.value) : n.value = [...h.value, W.value], d.value = "") : (l.navigation ? a("navigate", W.value) : n.value = W.value, K()), o.value.focus());
    }
    function ye(W) {
      if (W.isComposing) return;
      if (W.key === "Backspace" && l.multiple && !d.value && h.value.length) {
        W.preventDefault(), me(h.value.at(-1));
        return;
      }
      if (W.key === "Escape" && v.value) {
        W.preventDefault(), W.stopPropagation(), K();
        return;
      }
      if (W.key === "Tab") {
        K();
        return;
      }
      if (W.key === "Enter" || !l.searchable && W.key === " ") {
        W.preventDefault(), v.value ? he(V.value[r.value]) : G();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(W.key) || l.searchable && ["Home", "End"].includes(W.key) && d.value)
        return;
      W.preventDefault();
      const _ = R.value, H = v.value;
      if (G(), !_.length) return;
      const I = _.findIndex((k) => k.index === r.value), T = W.key === "Home" ? 0 : W.key === "End" ? _.length - 1 : H ? (I + (W.key === "ArrowDown" ? 1 : -1) + _.length) % _.length : W.key === "ArrowUp" ? _.length - 1 : Math.max(I, 0);
      x(_[T].index);
    }
    function de(W) {
      var _;
      !s.value.contains(W.target) && !((_ = s.value.closest("dialog")) != null && _.contains(W.target)) && K();
    }
    return St(() => document.addEventListener("pointerdown", de)), qt(() => document.removeEventListener("pointerdown", de)), (W, _) => (u(), m("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: _[4] || (_[4] = (H) => {
        s.value.contains(H.relatedTarget) || K();
      })
    }, [
      f("label", { for: B(i) }, c(e.label), 9, Kd),
      f("div", Jd, [
        f("input", {
          ref_key: "input",
          ref: o,
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !h.value.some((H) => H != null && H !== ""),
          id: B(i),
          "aria-expanded": v.value,
          "aria-controls": B(i) + "-list",
          "aria-activedescendant": v.value && r.value >= 0 ? B(i) + "-opt" + r.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: v.value && e.searchable ? d.value : e.multiple ? "" : g.value.get(n.value) ?? n.value ?? "",
          placeholder: v.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: ye,
          onClick: G,
          onInput: _[0] || (_[0] = (H) => {
            G(), d.value = H.target.value;
          })
        }, null, 40, Gd),
        e.clearable && h.value.length ? (u(), m("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: _[1] || (_[1] = (H) => {
            n.value = e.multiple ? [] : null, K(), o.value.focus();
          })
        }, " × ", 8, Xd)) : A("", !0),
        f("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": v.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: _[2] || (_[2] = Ne(() => {
          }, ["prevent"])),
          onClick: N
        }, [..._[5] || (_[5] = [
          f("svg", {
            width: "14",
            height: "14",
            viewBox: "0 0 16 16",
            "aria-hidden": "true"
          }, [
            f("path", {
              d: "M3 6l5 5 5-5",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5"
            })
          ], -1)
        ])], 40, Yd)
      ]),
      ge(f("div", {
        class: "ck-list",
        ref_key: "popup",
        ref: D,
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: B(i) + "-list",
        onMousedown: _[3] || (_[3] = Ne(() => {
        }, ["prevent"]))
      }, [
        (u(!0), m(q, null, se(S.value, (H) => (u(), m("div", {
          key: H.name,
          role: H.name ? "group" : void 0,
          "aria-label": H.name || void 0
        }, [
          H.name ? (u(), m("strong", _d, c(H.name), 1)) : A("", !0),
          (u(!0), m(q, null, se(H.rows, (I) => (u(), m("div", {
            key: I.value,
            "data-value": I.value,
            role: "option",
            id: B(i) + "-opt" + I.index,
            "aria-selected": b(I),
            "aria-disabled": !!E(I),
            "data-active": r.value === I.index,
            onClick: (T) => he(I)
          }, [
            z(c(I.label), 1),
            f("span", tc, c(b(I) ? "✓" : ""), 1)
          ], 8, ec))), 128))
        ], 8, Zd))), 128)),
        V.value.length ? A("", !0) : (u(), m("p", lc, c(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Qd), [
        [$l, v.value]
      ]),
      e.multiple && h.value.length ? (u(), m("div", ac, [
        (u(!0), m(q, null, se(h.value, (H) => (u(), m("span", {
          class: "pill",
          key: H
        }, [
          z(c(g.value.get(H) ?? H), 1),
          f("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (g.value.get(H) ?? H),
            onClick: (I) => me(H)
          }, " × ", 8, nc)
        ]))), 128))
      ])) : A("", !0),
      e.multiple && e.max != null ? (u(), m("small", ic, c(h.value.length) + " از " + c(e.max) + " انتخاب شده", 1)) : A("", !0)
    ], 544));
  }
}, Qe = {
  __name: "SelectBox",
  setup(e) {
    const t = U(), l = Al([]), n = U(), a = U(""), i = U(!1), s = U(!1);
    let o = "";
    function v() {
      var w, S, V;
      const r = (w = t.value) == null ? void 0 : w.querySelector("select");
      if (!r) return;
      const h = Array.from(r.options, (b, E) => ({ label: b.label, value: E, disabled: b.disabled })), y = JSON.stringify(h);
      y !== o && (l.value = h, o = y), n.value = r.selectedIndex < 0 ? null : r.selectedIndex, i.value = r.disabled, s.value = r.required && !r.value;
      const g = r.closest("label");
      a.value = r.getAttribute("aria-label") || ((V = (S = g == null ? void 0 : g.firstChild) == null ? void 0 : S.textContent) == null ? void 0 : V.trim()) || r.name || "انتخاب";
    }
    function d(r) {
      const h = t.value.querySelector("select");
      h.selectedIndex = r, h.dispatchEvent(new Event("change", { bubbles: !0 })), xl(v);
    }
    return St(v), Zs(v), (r, h) => (u(), m("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      f("span", {
        hidden: "",
        onChange: v,
        onInvalidCapture: h[0] || (h[0] = Ne((y) => {
          var g;
          return (g = t.value.querySelector("input")) == null ? void 0 : g.focus();
        }, ["prevent"]))
      }, [
        it(r.$slots, "default")
      ], 32),
      j(Kt, {
        label: a.value,
        options: l.value,
        disabled: i.value,
        required: s.value,
        searchable: l.value.length > 6,
        "model-value": n.value,
        "onUpdate:modelValue": d
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, sc = { class: "dt-photo" }, oc = ["src", "alt"], _i = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, l = U(!1);
    return Be(
      () => t.src,
      () => l.value = !1
    ), (n, a) => (u(), m("span", sc, [
      e.src && !l.value ? (u(), m("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: a[0] || (a[0] = (i) => l.value = !0)
      }, null, 40, oc)) : (u(), ue(De, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function uc(e, t, { search: l = "", filters: n = {}, sort: a = [], locale: i = "fa" }) {
  const s = Nt(l), o = t.filter((h) => h.searchable !== !1), v = [];
  for (const { key: h, type: y } of t) {
    const g = n[h];
    if (g != null) {
      if (y === "number" || y === "date") {
        const w = y === "number" ? (S) => Number(
          String(S).replace(/[۰-۹٠-٩]/g, (V) => V.charCodeAt(0) & 15)
        ) : String;
        for (const S of ["min", "max"]) {
          if (g[S] == null || g[S] === "") continue;
          const V = w(g[S]);
          v.push(
            (b) => b[h] != null && b[h] !== "" && (S === "min" ? w(b[h]) >= V : w(b[h]) <= V)
          );
        }
      } else if (Array.isArray(g)) {
        if (g.length) {
          const w = new Set(g);
          v.push((S) => w.has(S[h]));
        }
      } else if (Nt(g)) {
        const w = Nt(g);
        v.push((S) => Nt(S[h]).includes(w));
      }
    }
  }
  const d = s || v.length ? e.filter(
    (h) => v.every((y) => y(h)) && (!s || o.some((y) => Nt(h[y.key]).includes(s)))
  ) : e;
  if (!a.length) return d;
  const r = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return d.slice().sort((h, y) => {
    for (const { key: g, desc: w } of a) {
      const S = h[g], V = y[g];
      if (S == null && V == null) continue;
      if (S == null || V == null) return S == null ? 1 : -1;
      const b = typeof S == "number" && typeof V == "number" ? S - V : r(S, V);
      if (b) return w ? -b : b;
    }
    return 0;
  });
}
function rc(e, t, l) {
  return l ? e.slice((t - 1) * l, t * l) : e;
}
function dc(e, t, l) {
  const n = e.find((i) => i.key === t), a = l ? e.slice() : [];
  return n ? n.desc ? a.filter((i) => i.key !== t) : l ? a.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...a, { key: t, desc: !1 }];
}
function cc(e, t) {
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
const di = ({ tone: e = "neutral", removeLabel: t }, { slots: l, emit: n }) => {
  var a;
  return ve("span", { class: "pill", "data-tone": e }, [
    (a = l.default) == null ? void 0 : a.call(l),
    t && ve(
      "button",
      {
        type: "button",
        "aria-label": t,
        onClick: () => n("remove")
      },
      "×"
    )
  ]);
};
di.props = ["tone", "removeLabel"];
di.emits = ["remove"];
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
const jn = ({ skeleton: e, label: t = "در حال بارگذاری" }) => ve("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  ve("span", { class: e ? "ck-hidden" : "ck-spin" }),
  ve("span", { class: e ? "ck-hidden" : "" }, t)
]);
jn.props = { skeleton: Boolean, label: String };
const ci = ({ title: e }, { slots: t }) => {
  var l, n;
  return ve("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    ve("h3", e),
    (n = t.default) == null ? void 0 : n.call(t)
  ]);
};
ci.props = ["title"];
const va = ({ modelValue: e, total: t, edges: l, label: n = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
  const s = (v, d) => ve(
    "button",
    {
      type: "button",
      "aria-label": d || (a === "fa" ? "صفحهٔ " : "Page ") + v.toLocaleString(a),
      disabled: v < 1 || v > t || l && !!d && v === e,
      "aria-current": !d && e === v ? "page" : void 0,
      onClick: () => i("update:modelValue", v)
    },
    d ? ve("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": !0, style: { transform: ["اول", "First", "قبلی", "Previous"].includes(d) === (a === "fa") ? "rotate(180deg)" : "none" } }, [ve("path", { fill: "none", stroke: "currentColor", "stroke-width": 2, d: ["اول", "First", "آخر", "Last"].includes(d) ? "M12 6l-6 6 6 6 M19 6l-6 6 6 6" : "M15 6l-6 6 6 6" })]) : v.toLocaleString(a)
  ), o = Math.max(1, Math.min(e - 1, t - 2));
  return ve("nav", { class: "ck-pages", "aria-label": n }, [
    l && s(1, a === "fa" ? "اول" : "First"),
    s(e - 1, a === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (v, d) => s(o + d)),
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
const fc = ["aria-label", "placeholder", "onKeydown"], vc = ["aria-label"], mc = {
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
    Be(l, (d) => {
      clearTimeout(i), n.value = d;
    });
    function s() {
      clearTimeout(i), l.value = n.value;
    }
    function o() {
      n.value = "", s();
    }
    function v() {
      clearTimeout(i), i = setTimeout(s, t.delay);
    }
    return qt(() => clearTimeout(i)), (d, r) => (u(), m("div", {
      class: "ck-search",
      onClick: r[2] || (r[2] = (h) => a.value.focus())
    }, [
      it(d.$slots, "default"),
      ge(f("input", {
        ref_key: "field",
        ref: a,
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": r[0] || (r[0] = (h) => n.value = h),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: v,
        onKeydown: [
          Gt(Ne(s, ["prevent"]), ["enter"]),
          Gt(Ne(o, ["prevent"]), ["esc"])
        ]
      }, null, 40, fc), [
        [qe, n.value]
      ]),
      e.clearLabel && n.value ? (u(), m("button", {
        key: 0,
        type: "button",
        class: "clear-query",
        "aria-label": e.clearLabel,
        onClick: r[1] || (r[1] = (h) => {
          o(), a.value.focus();
        })
      }, [...r[3] || (r[3] = [
        f("svg", {
          "aria-hidden": "true",
          width: "16",
          height: "16",
          viewBox: "0 0 16 16"
        }, [
          f("path", {
            d: "M4 4l8 8m0-8-8 8",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round"
          })
        ], -1)
      ])], 8, vc)) : A("", !0)
    ]));
  }
}, hc = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], yc = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Ze = {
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
      class: at(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (u(), m("span", yc)) : it(t.$slots, "icon", { key: 1 }),
      it(t.$slots, "default")
    ], 10, hc));
  }
}, cl = 864e5, pc = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), gc = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), Ul = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function on(e) {
  const {
    month: t,
    day: l,
    year: n
  } = Object.fromEntries(
    pc.formatToParts(e * cl).map((a) => [a.type, Number(a.value)])
  );
  return { year: n, month: t, date: l };
}
const Dn = (e) => new Date(e * cl).toISOString().slice(0, 10), ba = (e) => Date.parse(e + "T00:00:00Z") / cl;
function bn() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / cl;
}
function bc(e) {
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
const es = un(1200), ts = un(1600) - 1, kn = (e) => (e % 7 + 12) % 7;
function Oo(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (l) => l.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function kc(e) {
  const t = Oo(e);
  if (!t) return null;
  const [l, n, a] = t;
  if (l < 1200 || l > 1599 || n < 1 || n > 12 || a < 1 || a > 31) return null;
  const i = un(l, n) + a - 1;
  return on(i).month === n ? i : null;
}
const wc = { months: gc, parts: on, start: un, display: bc, parse: kc }, Ro = {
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
    return Ul(Dn(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = Oo(e);
    if (!t) return null;
    const [l, n, a] = t;
    if (l < 1e3 || n < 1 || n > 12 || a < 1 || a > 31) return null;
    const i = Date.UTC(l, n - 1, a) / cl;
    return Ro.parts(i).month === n ? i : null;
  }
}, Cc = { class: "ck-field" }, $c = ["for"], Sc = { class: "ck-date" }, xc = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], Vc = ["aria-label", "disabled"], Ic = ["id"], Pc = ["aria-label"], Tc = { class: "between" }, Ac = { class: "ck-month" }, Uc = ["disabled"], Ec = ["value"], Oc = ["value", "disabled"], Rc = ["value"], Mc = ["value"], Nc = ["disabled"], jc = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], Dc = { class: "ck-actions" }, Lc = ["disabled"], Fa = {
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
      () => t.calendar === "gregory" ? Ro : wc
    ), n = (I) => l.value.parts(I), a = (I, T) => l.value.start(I, T), i = (I) => l.value.display(I), s = (I) => l.value.parse(I), o = ee(() => l.value.months), v = yt(e, "modelValue"), d = ca(), r = U(), h = U(), y = U(""), g = U(""), w = U(bn()), S = U(bn()), V = ee(
      () => t.min ? Math.max(es, ba(t.min)) : es
    ), b = ee(
      () => t.max ? Math.min(ts, ba(t.max)) : ts
    ), E = ee(() => v.value ? ba(v.value) : null), R = ee(() => n(w.value)), x = ee(() => a(R.value.year, R.value.month)), L = ee(
      () => R.value.month === 12 ? a(R.value.year + 1) : a(R.value.year, R.value.month + 1)
    ), N = ee(
      () => Array.from(
        { length: Math.max(0, n(b.value).year - n(V.value).year + 1) },
        (I, T) => n(V.value).year + T
      )
    );
    function D(I) {
      return I >= V.value && I <= b.value;
    }
    function M(I = "") {
      var T;
      g.value = I, (T = h.value) == null || T.setCustomValidity(I);
    }
    function G(I) {
      M(
        I == null ? y.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : D(I) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    Be(
      [v, h, l],
      ([I]) => {
        const T = I ? ba(I) : null;
        y.value = T === null ? "" : Number.isFinite(T) ? i(T) : I, I ? G(T) : M();
      },
      { immediate: !0 }
    ), Be([V, b], () => G(s(y.value)));
    function K() {
      const I = s(y.value);
      G(I), g.value || (v.value = I === null ? "" : Dn(I), I !== null && (y.value = i(I)));
    }
    function me(I) {
      D(I) && (v.value = Dn(I), y.value = i(I), M(), r.value.close());
    }
    function he() {
      y.value = "", v.value = "", M(), r.value.close(), h.value.focus();
    }
    function ye(I, T = !0) {
      w.value = Math.max(V.value, Math.min(b.value, I)), T && xl(() => {
        var k;
        return (k = r.value.querySelector('[tabindex="0"]')) == null ? void 0 : k.focus();
      });
    }
    function de() {
      S.value = bn(), r.value.showModal(), ye(Number.isFinite(E.value) ? E.value : S.value);
    }
    function W(I, T, k = !1) {
      const $ = T === 12 ? a(I + 1) : a(I, T + 1);
      ye(Math.min(a(I, T) + R.value.date - 1, $ - 1), k);
    }
    function _(I, T = !1) {
      const { year: k, month: $ } = n(I > 0 ? L.value : x.value - 1);
      W(k, $, T);
    }
    function H(I) {
      const T = w.value, k = getComputedStyle(r.value).direction === "rtl", $ = {
        ArrowLeft: k ? 1 : -1,
        ArrowRight: k ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -kn(T),
        End: 6 - kn(T)
      }[I.key];
      if ($ !== void 0) ye(T + $);
      else if (["PageUp", "PageDown"].includes(I.key)) {
        const Y = I.key === "PageUp" ? -1 : 1;
        I.shiftKey ? W(R.value.year + Y, R.value.month, !0) : _(Y, !0);
      } else return;
      I.preventDefault();
    }
    return (I, T) => (u(), m("div", Cc, [
      f("label", { for: B(d) }, c(e.label), 9, $c),
      f("div", Sc, [
        ge(f("input", {
          ref_key: "input",
          ref: h,
          id: B(d),
          "onUpdate:modelValue": T[0] || (T[0] = (k) => y.value = k),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!g.value,
          "aria-describedby": B(d) + "hint",
          onInput: T[1] || (T[1] = (k) => M()),
          onInvalid: T[2] || (T[2] = (k) => G(s(y.value))),
          onBlur: K,
          onKeydown: [
            Gt(Ne(K, ["prevent"]), ["enter"]),
            Gt(Ne(de, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, xc), [
          [qe, y.value]
        ]),
        f("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || V.value > b.value,
          onClick: de
        }, [...T[10] || (T[10] = [
          f("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            f("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            f("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, Vc)
      ]),
      f("small", {
        id: B(d) + "hint",
        "aria-live": "polite",
        class: at({ "ck-error": g.value })
      }, c(g.value || "سال / ماه / روز"), 11, Ic),
      f("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: r,
        "aria-label": "انتخاب " + e.label,
        onClick: T[9] || (T[9] = Ne((k) => r.value.close(), ["self"]))
      }, [
        f("div", null, [
          f("div", Tc, [
            f("strong", null, c(e.label), 1),
            f("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: T[3] || (T[3] = (k) => r.value.close())
            }, " × ")
          ]),
          f("div", Ac, [
            f("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: x.value <= V.value,
              onClick: T[4] || (T[4] = (k) => _(-1))
            }, " ‹ ", 8, Uc),
            j(Qe, null, {
              default: ae(() => [
                f("select", {
                  "aria-label": "ماه",
                  value: R.value.month,
                  onChange: T[5] || (T[5] = (k) => W(R.value.year, +k.target.value))
                }, [
                  (u(!0), m(q, null, se(o.value, (k, $) => (u(), m("option", {
                    key: k,
                    value: $ + 1,
                    disabled: $ + 1 < (R.value.year === n(V.value).year ? n(V.value).month : 1) || $ + 1 > (R.value.year === n(b.value).year ? n(b.value).month : 12)
                  }, c(k), 9, Oc))), 128))
                ], 40, Ec)
              ]),
              _: 1
            }),
            j(Qe, null, {
              default: ae(() => [
                f("select", {
                  "aria-label": "سال",
                  value: R.value.year,
                  onChange: T[6] || (T[6] = (k) => W(+k.target.value, R.value.month))
                }, [
                  (u(!0), m(q, null, se(N.value, (k) => (u(), m("option", {
                    key: k,
                    value: k
                  }, c(B(Ul)(k)), 9, Mc))), 128))
                ], 40, Rc)
              ]),
              _: 1
            }),
            f("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: L.value > b.value,
              onClick: T[7] || (T[7] = (k) => _(1))
            }, " › ", 8, Nc)
          ]),
          f("div", {
            class: "ck-grid",
            onKeydown: H
          }, [
            (u(), m(q, null, se(["ش", "ی", "د", "س", "چ", "پ", "ج"], (k) => f("small", { key: k }, c(k), 1)), 64)),
            (u(!0), m(q, null, se(B(kn)(x.value), (k) => (u(), m("span", {
              key: "pad" + k
            }))), 128)),
            (u(!0), m(q, null, se(L.value - x.value, (k) => (u(), m("button", {
              type: "button",
              key: k,
              "aria-label": B(Ul)(k) + " " + o.value[R.value.month - 1] + " " + B(Ul)(R.value.year),
              tabindex: x.value + k - 1 === w.value ? 0 : -1,
              disabled: !D(x.value + k - 1),
              "aria-current": x.value + k - 1 === S.value ? "date" : void 0,
              "aria-pressed": x.value + k - 1 === E.value,
              onClick: ($) => me(x.value + k - 1)
            }, c(B(Ul)(k)), 9, jc))), 128))
          ], 32),
          f("div", Dc, [
            f("button", {
              type: "button",
              disabled: !D(S.value),
              onClick: T[8] || (T[8] = (k) => me(S.value))
            }, " امروز", 8, Lc),
            e.required ? A("", !0) : (u(), m("button", {
              key: 0,
              type: "button",
              onClick: he
            }, " پاک کردن "))
          ])
        ])
      ], 8, Pc)
    ]));
  }
}, qc = { class: "ck-field" }, Fc = ["for"], Bc = ["aria-required", "id", "aria-describedby", "aria-invalid"], zc = ["value"], Hc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Wc = ["aria-required", "id", "aria-describedby", "aria-invalid"], Kc = ["id"], Jc = { key: 0 }, _e = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    return (n, a) => (u(), m("div", qc, [
      f("label", { for: B(l) }, c(e.label), 9, Fc),
      e.options ? (u(), ue(Qe, { key: 0 }, {
        default: ae(() => [
          ge(f("select", dl(n.$attrs, {
            "aria-required": !!n.$attrs.required || n.$attrs.required === "",
            id: B(l),
            "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
            "aria-describedby": B(l) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (u(!0), m(q, null, se(e.options, (i) => (u(), m("option", {
              key: i,
              value: i
            }, c(i), 9, zc))), 128))
          ], 16, Bc), [
            [st, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? ge((u(), m("textarea", dl({ key: 1 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: B(l),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": B(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Hc)), [
        [qe, t.value]
      ]) : ge((u(), m("input", dl({ key: 2 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: B(l),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": B(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Wc)), [
        [Uo, t.value]
      ]),
      f("small", {
        id: B(l) + "-hint",
        class: at({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        z(c(e.error || e.help), 1),
        e.counter && !e.error && n.$attrs.maxlength ? (u(), m("span", Jc, c(String(t.value ?? "").length) + " از " + c(n.$attrs.maxlength) + " نویسه", 1)) : A("", !0)
      ], 10, Kc)
    ]));
  }
}), Gc = {
  key: 0,
  role: "group",
  class: "inline-filters",
  "aria-label": "فیلتر ستون‌ها"
}, Xc = { key: 1 }, Yc = { class: "row" }, Qc = {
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
        l.columns.map((v) => [
          v.key,
          JSON.parse(
            JSON.stringify(
              l.filters[v.key] ?? (v.options ? [] : ["number", "date"].includes(v.type) ? {} : "")
            )
          )
        ])
      ));
    });
    function s() {
      const o = {};
      for (const [v, d] of Object.entries(i.value))
        d != null && (typeof d == "object" ? Object.values(d).some((r) => r != null && r !== "") : String(d).trim()) && (o[v] = d);
      a("apply", o), n.value = !1;
    }
    return (o, v) => n.value ? (u(), m("div", Gc, [
      n.value ? (u(), m("form", {
        key: 0,
        class: "dt-form",
        onSubmit: Ne(s, ["prevent"])
      }, [
        (u(!0), m(q, null, se(e.columns, (d) => (u(), m(q, {
          key: d.key
        }, [
          d.options ? (u(), ue(Kt, {
            key: 0,
            modelValue: i.value[d.key],
            "onUpdate:modelValue": (r) => i.value[d.key] = r,
            label: d.label,
            options: d.options,
            searchable: "",
            multiple: "",
            clearable: ""
          }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : d.type === "date" || d.type === "number" ? (u(), m("fieldset", Xc, [
            f("legend", null, c(d.label), 1),
            d.type === "date" ? (u(), m(q, { key: 0 }, [
              j(Fa, {
                label: "از تاریخ",
                modelValue: i.value[d.key].min,
                "onUpdate:modelValue": (r) => i.value[d.key].min = r
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              j(Fa, {
                label: "تا تاریخ",
                min: i.value[d.key].min,
                modelValue: i.value[d.key].max,
                "onUpdate:modelValue": (r) => i.value[d.key].max = r
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64)) : (u(), m(q, { key: 1 }, [
              j(_e, {
                label: "حداقل",
                type: "number",
                step: "any",
                modelValue: i.value[d.key].min,
                "onUpdate:modelValue": (r) => i.value[d.key].min = r
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              j(_e, {
                label: "حداکثر",
                type: "number",
                step: "any",
                min: i.value[d.key].min,
                modelValue: i.value[d.key].max,
                "onUpdate:modelValue": (r) => i.value[d.key].max = r
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64))
          ])) : (u(), ue(_e, {
            key: 2,
            label: d.label,
            modelValue: i.value[d.key],
            "onUpdate:modelValue": (r) => i.value[d.key] = r
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        f("div", Yc, [
          j(Ze, { type: "submit" }, {
            default: ae(() => [...v[1] || (v[1] = [
              z("اعمال فیلتر", -1)
            ])]),
            _: 1
          }),
          j(Ze, {
            variant: "ghost",
            onClick: v[0] || (v[0] = (d) => {
              a("apply", {}), n.value = !1;
            })
          }, {
            default: ae(() => [...v[2] || (v[2] = [
              z("پاک کردن همه", -1)
            ])]),
            _: 1
          })
        ])
      ], 32)) : A("", !0)
    ])) : A("", !0);
  }
}, Zc = ["data-view", "data-density"], _c = { class: "dt-head" }, ef = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, tf = ["title", "aria-label", "aria-pressed", "onClick"], lf = {
  key: 0,
  class: "dt-tools dt-primary"
}, af = { key: 0 }, nf = ["aria-expanded"], sf = {
  class: "inline-config",
  role: "group",
  "aria-label": "تنظیمات نمایش"
}, of = { class: "dt-form" }, uf = { key: 0 }, rf = { key: 1 }, df = ["checked", "disabled", "onChange"], cf = ["aria-pressed", "aria-label", "onClick"], ff = ["disabled", "aria-label", "onClick"], vf = ["disabled", "aria-label", "onClick"], mf = { key: 2 }, hf = {
  key: 3,
  class: "dt-tools"
}, yf = ["onClick"], pf = {
  key: 4,
  class: "dt-tools dt-selection"
}, gf = {
  key: 5,
  class: "dt-cardtools"
}, bf = { key: 0 }, kf = ["disabled", "checked", "indeterminate"], wf = ["value"], Cf = ["onClick"], $f = {
  key: 6,
  class: "dt-records"
}, Sf = ["onClick"], xf = { class: "dt-record-top" }, Vf = ["type", "name", "aria-label", "checked", "onChange"], If = { class: "dt-record-title" }, Pf = ["aria-expanded", "onClick"], Tf = {
  key: 1,
  class: "dt-description"
}, Af = ["aria-label", "aria-busy"], Uf = ["aria-label"], Ef = {
  key: 0,
  style: { width: "48px" }
}, Of = {
  key: 1,
  style: { width: "48px" }
}, Rf = {
  key: 0,
  scope: "col"
}, Mf = ["disabled", "checked", "indeterminate"], Nf = {
  key: 1,
  class: "ck-hidden"
}, jf = {
  key: 1,
  scope: "col"
}, Df = ["aria-sort"], Lf = ["onClick", "title"], qf = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], Ff = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, Bf = { key: 0 }, zf = ["onClick"], Hf = { key: 0 }, Wf = ["type", "name", "aria-label", "checked", "onChange"], Kf = { key: 1 }, Jf = ["aria-label", "aria-expanded", "onClick"], Gf = {
  key: 2,
  class: "dt-actions"
}, Xf = { class: "record-actions" }, Yf = { key: 0 }, Qf = ["colspan"], Zf = { class: "dt-message" }, _f = {
  key: 9,
  class: "dt-message"
}, ev = {
  key: 10,
  class: "dt-message"
}, tv = {
  key: 11,
  class: "dt-foot"
}, lv = {
  key: 0,
  class: "page-size"
}, av = ["value"], nv = { "aria-live": "polite" }, Il = {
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
    function a(X, C) {
      var p;
      !X.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((p = window.getSelection()) != null && p.toString()) && n("open", C);
    }
    const i = yt(e, "selected"), s = ee(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), o = U(!1), v = ca(), d = U(1), r = U(l.sizes[0]), h = U(""), y = U({}), g = U([]), w = U(/* @__PURE__ */ new Set()), S = U(!1), V = U(!1), b = Al({ rows: [], total: 0 }), E = U(!1), R = U(!1), x = U(0), L = ee(() => l.loading || E.value), N = ee(
      () => l.error || (R.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), D = (X) => X.toLocaleString(l.locale), M = (X) => X[l.rowKey], G = ee(
      () => l.columns.filter((X) => X.filterable !== !1)
    ), K = ee((X) => {
      const C = {
        locale: l.locale,
        search: s.value.search ? h.value : "",
        sort: s.value.sort ? g.value : [],
        filters: s.value.filters ? { ...y.value } : {}
      };
      return X && X.search === C.search && X.locale === C.locale && JSON.stringify(X.sort) === JSON.stringify(C.sort) && JSON.stringify(X.filters) === JSON.stringify(C.filters) ? X : C;
    }), me = ee(() => [...l.sizes].sort((X, C) => X - C)), he = ee(() => s.value.pagination ? r.value : 0);
    Be(
      [K, he],
      () => {
        d.value = 1, w.value.clear();
      },
      { flush: "sync" }
    ), Be(
      () => l.sizes,
      (X) => {
        X.includes(r.value) || (r.value = X[0]);
      }
    ), Be(
      () => s.value.selection,
      () => i.value = []
    ), Be(
      () => s.value.multiSort,
      (X) => {
        X || (g.value = g.value.slice(0, 1));
      }
    );
    const ye = ee(
      () => l.loadPage ? b.value.rows : uc(l.rows, l.columns, K.value)
    ), de = ee(
      () => l.loadPage ? b.value.total : ye.value.length
    ), W = ee(
      () => he.value ? Math.max(1, Math.ceil(de.value / he.value)) : 1
    );
    Be([d], () => w.value.clear()), Be(W, (X) => {
      d.value > X && (d.value = X);
    });
    const _ = ee(
      () => l.loadPage ? ye.value : rc(ye.value, d.value, he.value)
    );
    Be(_, (X) => n("visible", X), { immediate: !0 }), Be(
      [() => l.loadPage, K, d, he, x],
      async ([X, C, p, J], we, ke) => {
        if (E.value = !1, R.value = !1, !X) return;
        const Fe = new AbortController();
        ke(() => Fe.abort()), E.value = !0;
        try {
          const Ge = await X(
            {
              ...C,
              sort: JSON.parse(JSON.stringify(C.sort)),
              filters: JSON.parse(JSON.stringify(C.filters)),
              page: p,
              size: J
            },
            Fe.signal
          );
          if (Fe.signal.aborted) return;
          if (!Array.isArray(Ge.rows) || !Number.isSafeInteger(Ge.total) || Ge.total < 0)
            throw Error("Invalid page");
          b.value = Ge, n("loaded", Ge.total);
        } catch (Ge) {
          Fe.signal.aborted || (R.value = !0, n("load-error", Ge));
        } finally {
          Fe.signal.aborted || (E.value = !1);
        }
      },
      { immediate: !0 }
    );
    function H() {
      x.value++, n("retry");
    }
    const I = ee(() => new Set(i.value)), T = ee(
      () => _.value.filter((X) => I.value.has(M(X))).length
    );
    function k(X) {
      const C = new Set(i.value);
      for (const p of _.value)
        X ? C.add(M(p)) : C.delete(M(p));
      i.value = [...C];
    }
    function $(X, C) {
      const p = M(X);
      i.value = s.value.selection === "single" ? [p] : C ? [...i.value, p] : i.value.filter((J) => J !== p);
    }
    function Y(X) {
      w.value.has(X) ? w.value.delete(X) : w.value.add(X);
    }
    const Oe = ee(
      () => l.storageKey && s.value.persist ? "ck:table:1:" + l.storageKey : null
    ), Ae = U(!0);
    function Pe() {
      try {
        return Oe.value ? JSON.parse(localStorage.getItem(Oe.value)) : null;
      } catch {
        return Ae.value = !1, null;
      }
    }
    const Ke = Pe();
    l.sizes.includes(Ke == null ? void 0 : Ke.size) && (r.value = Ke.size);
    const be = U(Jl(l.columns, Ke));
    Be(Oe, () => {
      Ae.value = !0;
      const X = Pe();
      be.value = Jl(l.columns, X), r.value = l.sizes.includes(X == null ? void 0 : X.size) ? X.size : l.sizes[0];
    }), Be(
      () => l.columns,
      (X) => be.value = Jl(X, be.value)
    );
    const nt = U(!1);
    Be(
      [be, r, nt],
      ([X, C, p]) => {
        if (Oe.value && !p)
          try {
            localStorage.setItem(Oe.value, JSON.stringify({ ...X, size: C })), Ae.value = !0;
          } catch {
            Ae.value = !1;
          }
      },
      { deep: !0 }
    );
    const pe = ee(
      () => ["density", "hide", "reorder", "pin"].some((X) => s.value[X])
    ), Q = ee(() => new Map(l.columns.map((X) => [X.key, X]))), ie = ee(() => s.value.pin ? be.value.pin : null), P = ee(() => (s.value.reorder ? be.value.order : [...Q.value.keys()]).filter((C) => !s.value.hide || !be.value.hidden.includes(C)).map((C) => Q.value.get(C)).sort((C, p) => +(p.key === ie.value) - +(C.key === ie.value))), O = ee(
      () => +!!s.value.selection + +!!s.value.details + +!!s.value.actions
    ), F = ee(() => {
      const X = s.value.reorder ? be.value.order : [...Q.value.keys()];
      return ie.value ? [ie.value, ...X.filter((C) => C !== ie.value)] : X;
    });
    function ne(X, C) {
      const p = [...F.value];
      !p[X + C] || p[X] === ie.value || p[X + C] === ie.value || (p.splice(X + C, 0, ...p.splice(X, 1)), be.value.order = p);
    }
    function Z(X) {
      X.some((C) => Q.value.has(C)) && (be.value.hidden = be.value.order.filter((C) => !X.includes(C)), be.value.hidden.includes(ie.value) && (be.value.pin = null));
    }
    function te() {
      be.value = Jl(l.columns), r.value = l.sizes[0];
    }
    function ce(X, C) {
      const p = be.value.order;
      p.splice(X + C, 0, ...p.splice(X, 1));
    }
    function re(X) {
      return s.value.resize ? be.value.widths[X.key] : X.width || 150;
    }
    function oe(X, C) {
      be.value.widths[X.key] = Math.max(100, Math.min(600, C));
    }
    function le(X) {
      return getComputedStyle(X).direction === "rtl";
    }
    function xe(X, C) {
      const p = X.currentTarget, J = le(p) ? -1 : 1, we = re(C), ke = X.clientX;
      p.setPointerCapture(X.pointerId), nt.value = !0, p.onpointermove = (Fe) => oe(C, we + J * (Fe.clientX - ke)), p.onlostpointercapture = () => {
        p.onpointermove = null, nt.value = !1;
      };
    }
    function fe(X) {
      return K.value.sort.find((C) => C.key === X.key);
    }
    function Ve() {
      g.value = [];
    }
    function $e(X, C) {
      g.value = dc(
        g.value,
        X.key,
        s.value.multiSort && (C.shiftKey || o.value)
      );
    }
    function Ue() {
      const X = cc(
        l.loadPage ? _.value : ye.value,
        P.value.filter((p) => p.exportable !== !1)
      ), C = document.createElement("a");
      C.href = URL.createObjectURL(
        new Blob([X], { type: "text/csv;charset=utf-8" })
      ), C.download = l.title + ".csv", C.click(), setTimeout(() => URL.revokeObjectURL(C.href), 1e3);
    }
    const ze = U(), Te = U(!1), dt = U(""), He = U(!1), lt = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, ot = ee(
      () => l.views.includes(dt.value) ? dt.value : Te.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let Vt;
    St(() => {
      l.views.length > 1 && (Vt = new ResizeObserver(
        ([X]) => Te.value = X.contentRect.width < 580
      ), Vt.observe(ze.value));
    }), qt(() => Vt == null ? void 0 : Vt.disconnect());
    const Ft = ee(() => l.imageKey && s.value.images !== !1), Ee = U("");
    return (X, C) => (u(), m("section", {
      ref_key: "host",
      ref: ze,
      class: at(["dt", { "dt-more": He.value }]),
      "data-view": ot.value,
      "data-density": s.value.density ? be.value.density : "normal"
    }, [
      f("div", _c, [
        f("h2", null, [
          z(c(e.title) + " ", 1),
          f("small", null, c(D(de.value)), 1)
        ]),
        e.views.length > 1 ? (u(), m("div", ef, [
          (u(!0), m(q, null, se(e.views, (p) => (u(), m("button", {
            type: "button",
            key: p,
            title: lt[p][0],
            "aria-label": lt[p][0],
            "aria-pressed": ot.value === p,
            onClick: (J) => dt.value = p
          }, [
            j(De, {
              name: lt[p][1],
              size: 17
            }, null, 8, ["name"]),
            f("span", null, c(lt[p][0]), 1)
          ], 8, tf))), 128))
        ])) : A("", !0),
        s.value.sort && s.value.multiSort && ot.value === "table" ? it(X.$slots, "sortTools", {
          key: 1,
          clear: Ve,
          orders: K.value.sort
        }) : A("", !0),
        it(X.$slots, "toolbar")
      ]),
      s.value.search || s.value.filters || pe.value || s.value.csv || s.value.multiSort && s.value.sort ? (u(), m("div", lf, [
        s.value.search ? (u(), ue(mc, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: h.value,
          "onUpdate:modelValue": C[0] || (C[0] = (p) => h.value = p),
          label: "جست‌وجو در " + e.title
        }, {
          default: ae(() => [
            j(De, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["clear-label", "delay", "modelValue", "label"])) : A("", !0),
        s.value.filters ? (u(), ue(Ze, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": V.value,
          onClick: C[1] || (C[1] = (p) => {
            V.value = !V.value, S.value = !1, He.value = !1;
          })
        }, {
          default: ae(() => [
            j(De, {
              name: "funnel",
              size: 16
            }),
            C[19] || (C[19] = z("فیلتر ", -1)),
            Object.keys(y.value).length ? (u(), m("span", af, c(D(Object.keys(y.value).length)), 1)) : A("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : A("", !0),
        pe.value || s.value.csv || s.value.sort && s.value.multiSort ? (u(), m("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": He.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: C[2] || (C[2] = (p) => {
            He.value = !He.value, S.value = !1, V.value = !1;
          })
        }, [
          j(De, { name: "ellipsis" })
        ], 8, nf)) : A("", !0),
        s.value.sort && s.value.multiSort && !X.$slots.sortTools ? ge((u(), ue(Ze, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": o.value,
          size: "sm",
          variant: o.value ? "soft" : "outline",
          onClick: C[3] || (C[3] = (p) => o.value = !o.value)
        }, {
          default: ae(() => [
            j(De, {
              name: "list-filter",
              size: 16
            }),
            C[20] || (C[20] = z("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [$l, He.value]
        ]) : A("", !0),
        pe.value ? ge((u(), ue(Ze, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": S.value,
          onClick: C[4] || (C[4] = (p) => {
            S.value = !S.value, V.value = !1;
          })
        }, {
          default: ae(() => [
            j(De, {
              name: "sliders-horizontal",
              size: 16
            }),
            C[21] || (C[21] = z("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [$l, He.value]
        ]) : A("", !0),
        s.value.csv ? ge((u(), ue(Ze, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: L.value || !!N.value || !_.value.length,
          onClick: Ue
        }, {
          default: ae(() => [
            j(De, {
              name: "download",
              size: 16
            }),
            z(c(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [$l, He.value]
        ]) : A("", !0)
      ])) : A("", !0),
      s.value.filters ? (u(), ue(Qc, {
        key: 1,
        modelValue: V.value,
        "onUpdate:modelValue": C[5] || (C[5] = (p) => V.value = p),
        columns: G.value,
        filters: y.value,
        onApply: C[6] || (C[6] = (p) => y.value = p)
      }, null, 8, ["modelValue", "columns", "filters"])) : A("", !0),
      S.value ? it(X.$slots, "displaySettings", {
        key: 2,
        pinned: ie.value,
        ordered: F.value,
        shown: P.value.map((p) => p.key),
        choose: Z,
        prefs: be.value,
        features: s.value,
        move: ne,
        reset: te,
        saved: Ae.value,
        close: () => S.value = !1
      }, () => [
        f("div", sf, [
          f("div", of, [
            s.value.density ? (u(), m("label", uf, [
              C[23] || (C[23] = z("تراکم ردیف‌ها ", -1)),
              j(Qe, null, {
                default: ae(() => [
                  ge(f("select", {
                    "onUpdate:modelValue": C[7] || (C[7] = (p) => be.value.density = p)
                  }, [...C[22] || (C[22] = [
                    f("option", { value: "compact" }, "فشرده", -1),
                    f("option", { value: "normal" }, "معمولی", -1),
                    f("option", { value: "comfortable" }, "باز", -1)
                  ])], 512), [
                    [st, be.value.density]
                  ])
                ]),
                _: 1
              })
            ])) : A("", !0),
            s.value.pin ? (u(), m("p", rf, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : A("", !0),
            (u(!0), m(q, null, se(be.value.order, (p, J) => {
              var we, ke;
              return u(), m("div", {
                class: "dt-config",
                key: p
              }, [
                f("label", null, [
                  s.value.hide ? (u(), m("input", {
                    key: 0,
                    type: "checkbox",
                    checked: !be.value.hidden.includes(p),
                    disabled: P.value.length === 1 && P.value[0].key === p,
                    onChange: (Fe) => be.value.hidden = Fe.target.checked ? be.value.hidden.filter((Ge) => Ge !== p) : [...be.value.hidden, p]
                  }, null, 40, df)) : A("", !0),
                  z(c((we = Q.value.get(p)) == null ? void 0 : we.label), 1)
                ]),
                s.value.pin ? (u(), m("button", {
                  key: 0,
                  type: "button",
                  "aria-pressed": be.value.pin === p,
                  "aria-label": "ثابت کردن " + ((ke = Q.value.get(p)) == null ? void 0 : ke.label),
                  onClick: (Fe) => be.value.pin = be.value.pin === p ? null : p
                }, c(be.value.pin === p ? "آزاد" : "ثابت"), 9, cf)) : A("", !0),
                s.value.reorder ? (u(), m(q, { key: 1 }, [
                  f("button", {
                    type: "button",
                    disabled: J === 0,
                    "aria-label": "بالا " + p,
                    onClick: (Fe) => ce(J, -1)
                  }, " ↑", 8, ff),
                  f("button", {
                    type: "button",
                    disabled: J === be.value.order.length - 1,
                    "aria-label": "پایین " + p,
                    onClick: (Fe) => ce(J, 1)
                  }, " ↓ ", 8, vf)
                ], 64)) : A("", !0)
              ]);
            }), 128)),
            Ae.value ? A("", !0) : (u(), m("p", mf, "ذخیرهٔ محلی در دسترس نیست.")),
            j(Ze, {
              variant: "outline",
              onClick: C[8] || (C[8] = (p) => {
                be.value = B(Jl)(l.columns), r.value = e.sizes[0];
              })
            }, {
              default: ae(() => [...C[24] || (C[24] = [
                z("بازنشانی نمایش", -1)
              ])]),
              _: 1
            }),
            j(Ze, {
              onClick: C[9] || (C[9] = (p) => S.value = !1)
            }, {
              default: ae(() => [...C[25] || (C[25] = [
                z("پایان", -1)
              ])]),
              _: 1
            })
          ])
        ])
      ]) : A("", !0),
      Object.keys(K.value.filters).length ? (u(), m("div", hf, [
        (u(!0), m(q, null, se(Object.keys(K.value.filters), (p) => {
          var J;
          return u(), m("button", {
            type: "button",
            class: "pill",
            key: p,
            onClick: (we) => delete y.value[p]
          }, c((J = Q.value.get(p)) == null ? void 0 : J.label) + " × ", 9, yf);
        }), 128))
      ])) : A("", !0),
      i.value.length && s.value.selection ? (u(), m("div", pf, [
        f("strong", null, c(D(i.value.length)) + " انتخاب", 1),
        s.value.bulk && !L.value && !N.value ? it(X.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : A("", !0),
        f("button", {
          type: "button",
          onClick: C[10] || (C[10] = (p) => i.value = [])
        }, "لغو انتخاب")
      ])) : A("", !0),
      ot.value !== "table" ? (u(), m("div", gf, [
        s.value.selection === "multiple" ? (u(), m("label", bf, [
          f("input", {
            type: "checkbox",
            disabled: L.value || !!N.value || !_.value.length,
            checked: !!_.value.length && T.value === _.value.length,
            indeterminate: T.value > 0 && T.value < _.value.length,
            onChange: C[11] || (C[11] = (p) => k(p.target.checked))
          }, null, 40, kf),
          C[26] || (C[26] = z(" انتخاب صفحه", -1))
        ])) : A("", !0),
        s.value.sort ? (u(), ue(Qe, { key: 1 }, {
          default: ae(() => [
            ge(f("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": C[12] || (C[12] = (p) => Ee.value = p),
              onChange: C[13] || (C[13] = (p) => {
                Ee.value ? $e(Q.value.get(Ee.value), p) : g.value = [], Ee.value = "";
              })
            }, [
              C[27] || (C[27] = f("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (u(!0), m(q, null, se(P.value.filter((p) => p.sortable !== !1), (p) => (u(), m("option", {
                key: p.key,
                value: p.key
              }, c(p.label) + " " + c(fe(p) ? fe(p).desc ? "↓" : "↑" : ""), 9, wf))), 128))
            ], 544), [
              [st, Ee.value]
            ])
          ]),
          _: 1
        })) : A("", !0),
        (u(!0), m(q, null, se(K.value.sort, (p) => (u(), m("button", {
          key: p.key,
          type: "button",
          class: "pill",
          onClick: (J) => $e(Q.value.get(p.key), J)
        }, c(Q.value.get(p.key).label) + " " + c(p.desc ? "↓" : "↑"), 9, Cf))), 128)),
        K.value.sort.length ? (u(), m("button", {
          key: 2,
          type: "button",
          onClick: C[14] || (C[14] = (p) => g.value = [])
        }, " پاک کردن ترتیب ")) : A("", !0)
      ])) : A("", !0),
      ot.value !== "table" && !L.value && !N.value && _.value.length ? (u(), m("div", $f, [
        (u(!0), m(q, null, se(_.value, (p) => (u(), m("article", {
          onClick: (J) => a(J, p),
          key: M(p),
          class: at({ "dt-chosen": I.value.has(M(p)) })
        }, [
          f("div", xf, [
            s.value.selection ? (u(), m("input", {
              key: 0,
              type: s.value.selection === "single" ? "radio" : "checkbox",
              name: B(v),
              "aria-label": "انتخاب " + M(p),
              checked: I.value.has(M(p)),
              onChange: (J) => $(p, J.target.checked)
            }, null, 40, Vf)) : A("", !0),
            Ft.value ? (u(), ue(_i, {
              key: 1,
              src: p[e.imageKey],
              alt: p[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : A("", !0),
            f("div", If, [
              it(X.$slots, "heading", { row: p }, () => [
                f("bdi", null, c(p[P.value[0].key]), 1)
              ])
            ]),
            s.value.actions ? it(X.$slots, "actions", {
              key: 2,
              row: p
            }) : A("", !0)
          ]),
          f("dl", null, [
            (u(!0), m(q, null, se(P.value.slice(1), (J) => (u(), m("div", {
              key: J.key
            }, [
              f("dt", null, c(J.label), 1),
              f("dd", null, [
                it(X.$slots, "cell-" + J.key, {
                  row: p,
                  value: p[J.key]
                }, () => [
                  f("bdi", null, c(J.format ? J.format(p[J.key]) : p[J.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          s.value.details ? (u(), m("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": w.value.has(M(p)),
            onClick: (J) => Y(M(p))
          }, [
            z(c(w.value.has(M(p)) ? "بستن جزئیات" : "جزئیات"), 1),
            j(De, {
              name: "chevron-down",
              size: 15
            })
          ], 8, Pf)) : A("", !0),
          s.value.details && w.value.has(M(p)) ? (u(), m("div", Tf, [
            it(X.$slots, "details", { row: p })
          ])) : A("", !0)
        ], 10, Sf))), 128))
      ])) : A("", !0),
      ot.value === "table" ? (u(), m("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": L.value
      }, [
        f("table", {
          "aria-label": e.title,
          class: at({ "dt-sticky": s.value.sticky }),
          style: rl({
            width: P.value.reduce((p, J) => p + re(J), O.value * 48 + (s.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          f("colgroup", null, [
            s.value.selection ? (u(), m("col", Ef)) : A("", !0),
            s.value.details ? (u(), m("col", Of)) : A("", !0),
            (u(!0), m(q, null, se(P.value, (p) => (u(), m("col", {
              key: p.key,
              style: rl({ width: re(p) + "px" })
            }, null, 4))), 128)),
            s.value.actions ? (u(), m("col", {
              key: 2,
              style: rl({ width: e.actionWidth + "px" })
            }, null, 4)) : A("", !0)
          ]),
          f("thead", null, [
            f("tr", null, [
              s.value.selection ? (u(), m("th", Rf, [
                s.value.selection === "multiple" ? (u(), m("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: L.value || !!N.value || !_.value.length,
                  checked: !!_.value.length && T.value === _.value.length,
                  indeterminate: T.value > 0 && T.value < _.value.length,
                  onChange: C[15] || (C[15] = (p) => k(p.target.checked))
                }, null, 40, Mf)) : (u(), m("span", Nf, "انتخاب"))
              ])) : A("", !0),
              s.value.details ? (u(), m("th", jf, [...C[28] || (C[28] = [
                f("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : A("", !0),
              (u(!0), m(q, null, se(P.value, (p) => {
                var J;
                return u(), m("th", {
                  key: p.key,
                  scope: "col",
                  class: at({ "dt-pin": ie.value === p.key }),
                  "aria-sort": fe(p) && ((J = K.value.sort[0]) == null ? void 0 : J.key) === p.key ? fe(p).desc ? "descending" : "ascending" : void 0
                }, [
                  s.value.sort && p.sortable !== !1 ? (u(), m("button", {
                    key: 0,
                    type: "button",
                    onClick: (we) => $e(p, we),
                    title: s.value.multiSort ? "با Shift چند ستون را مرتب کنید" : p.label
                  }, [
                    it(X.$slots, "sortLabel", {
                      column: p,
                      order: fe(p),
                      rank: K.value.sort.indexOf(fe(p)) + 1,
                      multi: o.value && s.value.multiSort
                    }, () => [
                      z(c(p.label) + " ", 1),
                      f("span", null, c(fe(p) ? fe(p).desc ? "↓" : "↑" : "") + c(fe(p) && g.value.length > 1 ? D(g.value.indexOf(fe(p)) + 1) : ""), 1)
                    ])
                  ], 8, Lf)) : (u(), m(q, { key: 1 }, [
                    z(c(p.label), 1)
                  ], 64)),
                  s.value.resize && p.resizable !== !1 ? (u(), m("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + p.label,
                    "aria-valuenow": re(p),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Ne((we) => xe(we, p), ["prevent"]),
                    onKeydown: [
                      Gt(Ne((we) => oe(p, re(p) + (le(we.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      Gt(Ne((we) => oe(p, re(p) + (le(we.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, qf)) : A("", !0)
                ], 10, Df);
              }), 128)),
              s.value.actions ? (u(), m("th", Ff, [...C[29] || (C[29] = [
                f("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : A("", !0)
            ])
          ]),
          !L.value && !N.value ? (u(), m("tbody", Bf, [
            (u(!0), m(q, null, se(_.value, (p) => (u(), m(q, {
              key: M(p)
            }, [
              f("tr", {
                onClick: (J) => a(J, p),
                class: at({ "dt-chosen": I.value.has(M(p)) })
              }, [
                s.value.selection ? (u(), m("td", Hf, [
                  f("input", {
                    type: s.value.selection === "single" ? "radio" : "checkbox",
                    name: B(v),
                    "aria-label": "انتخاب " + M(p),
                    checked: I.value.has(M(p)),
                    onChange: (J) => $(p, J.target.checked)
                  }, null, 40, Wf)
                ])) : A("", !0),
                s.value.details ? (u(), m("td", Kf, [
                  f("button", {
                    type: "button",
                    "aria-label": "جزئیات " + M(p),
                    "aria-expanded": w.value.has(M(p)),
                    onClick: (J) => Y(M(p))
                  }, [
                    j(De, {
                      name: w.value.has(M(p)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, Jf)
                ])) : A("", !0),
                (u(!0), m(q, null, se(P.value, (J) => (u(), m("td", {
                  key: J.key,
                  class: at({ "dt-pin": ie.value === J.key })
                }, [
                  Ft.value && J.key === P.value[0].key ? (u(), ue(_i, {
                    key: 0,
                    src: p[e.imageKey],
                    alt: p[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : A("", !0),
                  it(X.$slots, "cell-" + J.key, {
                    row: p,
                    value: p[J.key]
                  }, () => [
                    f("bdi", null, c(J.format ? J.format(p[J.key]) : p[J.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                s.value.actions ? (u(), m("td", Gf, [
                  f("div", Xf, [
                    it(X.$slots, "actions", { row: p })
                  ])
                ])) : A("", !0)
              ], 10, zf),
              s.value.details && w.value.has(M(p)) ? (u(), m("tr", Yf, [
                f("td", {
                  colspan: P.value.length + O.value
                }, [
                  it(X.$slots, "details", { row: p })
                ], 8, Qf)
              ])) : A("", !0)
            ], 64))), 128))
          ])) : A("", !0),
          L.value ? it(X.$slots, "loadingRows", {
            key: 1,
            columns: P.value,
            features: s.value,
            size: r.value
          }) : A("", !0)
        ], 14, Uf)
      ], 8, Af)) : A("", !0),
      L.value ? it(X.$slots, "loading", {
        key: 8,
        view: ot.value,
        columns: P.value,
        features: s.value,
        photo: Ft.value,
        size: r.value
      }, () => [
        f("div", Zf, [
          j(B(jn), { skeleton: "" }),
          j(B(jn))
        ])
      ]) : N.value ? (u(), m("div", _f, [
        it(X.$slots, "failure", {
          error: N.value,
          retry: H
        }, () => [
          j(B(Vl), { tone: "danger" }, {
            default: ae(() => [
              z(c(N.value), 1)
            ]),
            _: 1
          }),
          j(Ze, {
            size: "sm",
            onClick: H
          }, {
            default: ae(() => [...C[30] || (C[30] = [
              z("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : _.value.length ? A("", !0) : (u(), m("div", ev, [
        j(B(ci), { title: "نتیجه‌ای پیدا نشد" }, {
          default: ae(() => [
            h.value || Object.keys(K.value.filters).length ? (u(), ue(Ze, {
              key: 0,
              variant: "soft",
              onClick: C[16] || (C[16] = (p) => {
                y.value = {}, h.value = "";
              })
            }, {
              default: ae(() => [
                z(c(h.value && !Object.keys(K.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : A("", !0)
          ]),
          _: 1
        })
      ])),
      s.value.pagination ? (u(), m("div", tv, [
        s.value.size ? (u(), m("label", lv, [
          C[31] || (C[31] = z("ردیف ", -1)),
          j(Qe, null, {
            default: ae(() => [
              ge(f("select", {
                "onUpdate:modelValue": C[17] || (C[17] = (p) => r.value = p),
                "aria-label": "تعداد ردیف"
              }, [
                (u(!0), m(q, null, se(me.value, (p) => (u(), m("option", {
                  key: p,
                  value: p
                }, c(D(p)), 9, av))), 128))
              ], 512), [
                [st, r.value]
              ])
            ]),
            _: 1
          })
        ])) : A("", !0),
        f("span", nv, c(D(de.value ? (d.value - 1) * r.value + 1 : 0)) + " تا " + c(D(Math.min(d.value * r.value, de.value))) + " از " + c(D(de.value)), 1),
        W.value > 1 ? (u(), ue(B(va), {
          key: 1,
          total: W.value,
          modelValue: d.value,
          "onUpdate:modelValue": C[18] || (C[18] = (p) => d.value = p),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : A("", !0)
      ])) : A("", !0)
    ], 10, Zc));
  }
}, iv = ["id", "data-module-id"], sv = ["data-module-id", "id"], ov = ["href"], uv = { key: 2 }, rv = ["href"], dv = {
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
    return (a, i) => (u(), ue(Il, {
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
      heading: ae(({ row: s }) => [
        f("strong", {
          id: l ? void 0 : s.id,
          "data-module-id": s.id
        }, c(s.name), 9, iv)
      ]),
      "cell-name": ae(({ row: s }) => [
        f("strong", {
          "data-module-id": s.id,
          id: l ? void 0 : s.id
        }, c(s.name), 9, sv)
      ]),
      "cell-pages": ae(({ row: s }) => [
        s.controls.length > 1 ? (u(), ue(Kt, {
          key: 0,
          class: "module-picker",
          searchable: "",
          navigation: "",
          label: s.name,
          placeholder: e.t("انتخاب بخش", "Choose section"),
          options: s.controls.map((o) => ({ value: o.href, label: o.text })),
          onNavigate: t
        }, null, 8, ["label", "placeholder", "options"])) : (u(!0), m(q, { key: 1 }, se(s.controls, (o) => (u(), m("a", {
          key: o.href,
          href: o.href
        }, c(o.text), 9, ov))), 128)),
        s.controls.length ? A("", !0) : (u(), m("span", uv, "—"))
      ]),
      "cell-docs": ae(({ row: s }) => [
        (u(!0), m(q, null, se(s.references, (o) => (u(), m("a", {
          key: o.href,
          href: o.href
        }, c(o.text), 9, rv))), 128))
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
async function fi(e, t) {
  const l = await fetch("/admin/api/me", { cache: "no-store" }), n = l.headers.get("X-Admin-Scope");
  if (!l.ok || !n) throw Error();
  const a = n + (t ? "/ticket/" + t : e ? "/image" : "/library"), i = await hl(a);
  return i && Date.now() - i.at > 864e5 ? (await hl(a, null), { key: a }) : { key: a, pending: i };
}
async function cv(e, t, l) {
  const n = { file: t, params: l, at: Date.now(), id: crypto.randomUUID() };
  return await hl(e, n), n;
}
async function za(e, t, l, n, a = !1) {
  const { file: i, params: s, id: o } = t, v = (h, y = 0, g) => l("?" + new URLSearchParams({ ...s, upload: o, total: String(i.size), part: h, offset: String(y) }), "POST", g);
  if (a) {
    await v("cancel"), e && await hl(e, null);
    return;
  }
  let { offset: d } = await Ba(() => v("status"));
  for (n(d); d < i.size; ) {
    const h = i.slice(d, d + 1048576), y = await Ba(() => v("append", d, h));
    if (y.offset !== d + h.size) throw Error();
    d = y.offset, n(d);
  }
  const r = await v("finish");
  return e && await hl(e, null), r;
}
const ls = /* @__PURE__ */ new WeakMap();
async function fv(e, t, l) {
  const n = [];
  for (const a of l) {
    const i = ls.get(a);
    if ((i == null ? void 0 : i.ticket) === t) {
      n.push(i.key);
      continue;
    }
    const s = new URLSearchParams({ id: t, name: a.name }), v = "media:" + (await Ba(() => We(e + "/tickets/upload?" + s, "post", a))).id;
    ls.set(a, { ticket: t, key: v }), n.push(v);
  }
  return n;
}
function Mo(e) {
  return (e.attachments || [e.attachment]).filter((t) => t == null ? void 0 : t.startsWith("media:"));
}
const Ln = /* @__PURE__ */ new WeakMap(), No = (e) => (t, l, n) => We(e + "/tickets/upload" + t, l, n ? new File([n], "chunk") : void 0);
async function vv(e) {
  const { key: t, pending: l } = await fi(!1, e);
  if (l) {
    for (const n of l.jobs) Ln.set(n.file, n);
    return { key: t, ...l };
  }
}
async function as(e, t) {
  await hl(t.key, null), await Promise.allSettled(t.jobs.filter((l) => !l.asset).map((l) => za(null, l, No(e), () => {
  }, !0)));
}
async function mv(e, t, l, n, a) {
  const { key: i } = await fi(!1, t), s = l.map((r) => {
    const h = Ln.get(r);
    if ((h == null ? void 0 : h.params.id) === t) return h;
    const y = { file: r, params: { id: t, name: r.name }, id: crypto.randomUUID() };
    return Ln.set(r, y), y;
  }), o = () => hl(i, { at: Date.now(), jobs: s, text: n });
  await o();
  const v = s.reduce((r, h) => r + h.file.size, 0);
  let d = 0;
  for (const r of s) {
    if (!r.asset) {
      const h = await za(null, r, No(e), (y) => a(d + y, v));
      r.asset = "media:" + h.id, await o();
    }
    d += r.file.size;
  }
  return { attachments: s.map((r) => r.asset), clear: () => hl(i, null) };
}
const hv = { class: "wide wallet-order" }, yv = { class: "op-fields" }, pv = { key: 0 }, gv = {
  key: 1,
  role: "alert"
}, bv = {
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
      const v = t.value.phoneNumber;
      let d = !1;
      const r = setTimeout(async () => {
        if (/^09\d{9}$/.test(v))
          try {
            const h = await We("/v1/api/Customer/ByPhone/" + v);
            if (d) return;
            if (!(h != null && h.id)) throw Error();
            t.value.userId = h.id, n.value = [h.companyName, h.firstName, h.lastName].filter(Boolean).join(" ") || v;
          } catch {
            d || (a.value = e.t("مشتری پیدا نشد یا اجازهٔ مشاهده ندارید.", "Customer unavailable or access denied."));
          }
      }, 300);
      o(() => {
        d = !0, clearTimeout(r);
      });
    }), (i, s) => (u(), m("div", hv, [
      f("p", null, c(e.t("فقط سفارش شارژ ثبت می‌شود. اعتبار کیف پول پس از پرداخت موفق تغییر می‌کند.", "Creates a top-up order only. Credit requires successful payment.")), 1),
      f("div", yv, [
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
      n.value ? (u(), m("strong", pv, c(n.value) + " · " + c(Number(t.value.amount || 0).toLocaleString(e.t("fa", "en"))) + " " + c(e.t("ریال", "IRR")), 1)) : A("", !0),
      a.value ? (u(), m("small", gv, c(a.value), 1)) : A("", !0)
    ]));
  }
}, kv = ["data-relation"], wv = { key: 1 }, Cv = ["required"], Ia = {
  __name: "RelationPicker",
  props: /* @__PURE__ */ ct(["field", "kind", "label", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = yt(e, "modelValue"), n = ["Customer", "RealCustomer", "LegalCustomer"].includes(t.kind), a = "/v1/api/" + t.kind, i = t.kind.startsWith("referrer"), s = U([]), o = U(!1), v = U(!1), d = U(1), r = U(1), h = U("");
    let y, g = 0;
    function w(b) {
      var R, x, L, N, D;
      if (["Address", "Phone", "Price"].includes(t.kind)) {
        const M = t.kind === "Address" ? [b.title, (R = b.city) == null ? void 0 : R.name, b.address] : t.kind === "Phone" ? [b.title, b.number] : [(x = b.item) == null ? void 0 : x.title, (L = b.item) == null ? void 0 : L.code, (N = b.saleType) == null ? void 0 : N.title, b.fee, (D = b.currency) == null ? void 0 : D.title];
        return { value: b.id, label: M.filter((G) => G != null && G !== "").join(" · ") || t.t("بدون عنوان", "Untitled") };
      }
      if (["Payment", "Order", "Invoice"].includes(t.kind)) {
        const M = new Date(b.date || b.createdAt), G = Number.isNaN(M.valueOf()) ? "" : M.toLocaleDateString(t.t("fa-IR", "en")), K = Number(b.amount ?? b.netPrice ?? b.totalAmount), me = b.number || b.providerTrackingCode || b.providerPaymentId || String(b.id).slice(-8);
        return { value: b.id, label: [me, b.provider, G, Number.isFinite(K) ? K.toLocaleString(t.t("fa", "en")) : ""].filter(Boolean).join(" · ") };
      }
      const E = i ? b.displayName || b.name : n ? [b.firstName, b.lastName, b.companyName].filter(Boolean).join(" ") : b.title || b.name;
      return { value: b.id, label: [E, b.code, n && (b.phoneNumber || b.phone)].filter(Boolean).join(" · ") || t.t("بدون عنوان", "Untitled"), keywords: b.barcode || "" };
    }
    function S(b = "", E = 1) {
      h.value = b, b = b.trim().replace(/[۰-۹٠-٩]/g, (L) => L.charCodeAt(0) & 15), clearTimeout(y);
      const R = ++g, x = l.value;
      y = setTimeout(async () => {
        v.value = !0;
        try {
          const L = !b || !n && t.kind !== "Item" ? [""] : n ? /^\d/.test(b) ? ["phone", "code"] : t.kind === "RealCustomer" ? ["firstName", "lastName"] : t.kind === "LegalCustomer" ? ["companyName", "title"] : ["firstName", "lastName", "companyName"] : ["title", "code", "barcode"], N = await Promise.all(L.map((G) => We(a + (i ? "/search" : "/Paged") + "?pageSize=100" + (t.kind === "Item" ? "&includeInactive=true" : "") + "&pageNumber=" + E + (G ? "&" + G + "=" + encodeURIComponent(b) : "")))), D = new Map(N.flatMap((G) => G.items || []).map((G) => [G.id, w(G)])), M = Math.max(1, ...N.map((G) => Math.ceil(G.totalCount / (G.pageSize || 100)) || 1));
          if (x && !D.has(x)) {
            const G = s.value.find((K) => K.value === x);
            D.set(x, G || (i ? { value: x, label: t.t("انتخاب قبلی", "Previous selection") } : w(await We(a + "/" + encodeURIComponent(x)))));
          }
          R === g && (d.value = E, r.value = M, s.value = [...D.values()], o.value = !1);
        } catch {
          R === g && (o.value = !0);
        } finally {
          R === g && (v.value = !1);
        }
      }, b ? 260 : 0);
    }
    function V(b) {
      (n || t.kind === "Item") && S(b);
    }
    return Be(l, () => {
      (!s.value.length || l.value && !s.value.some((b) => b.value === l.value)) && S();
    }, { immediate: !0 }), qt(() => {
      clearTimeout(y), g++;
    }), (b, E) => o.value ? (u(), m("label", wv, [
      z(c(e.label), 1),
      ge(f("input", {
        "onUpdate:modelValue": E[2] || (E[2] = (R) => l.value = R),
        required: e.required,
        dir: "ltr"
      }, null, 8, Cv), [
        [qe, l.value]
      ]),
      f("small", null, c(e.t("فهرست در دسترس نیست. شناسه را وارد کنید.", "List unavailable. Enter the ID.")), 1)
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
        loading: v.value,
        required: e.required,
        searchable: "",
        clearable: "",
        placeholder: B(n) || e.kind === "Item" ? e.t("جست‌وجو با نام یا کد", "Search by name or code") : e.t("جست‌وجو در این صفحه", "Filter this page"),
        onSearch: V
      }, null, 8, ["modelValue", "label", "options", "loading", "required", "placeholder"]),
      r.value > 1 ? (u(), ue(B(va), {
        key: 0,
        "model-value": d.value,
        total: r.value,
        label: e.label,
        locale: e.t("fa", "en"),
        "onUpdate:modelValue": E[1] || (E[1] = (R) => S(h.value, R))
      }, null, 8, ["model-value", "total", "label", "locale"])) : A("", !0)
    ], 8, kv));
  }
}, $v = {
  key: 0,
  role: "alert"
}, jo = {
  __name: "CustomerAddressPicker",
  props: /* @__PURE__ */ ct(["customer", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = yt(e, "modelValue"), n = U([]), a = U(!1), i = U(!1);
    return Be(() => t.customer, async (s, o, v) => {
      let d = !1;
      if (v(() => {
        d = !0;
      }), o && o !== s && (l.value = ""), n.value = [], i.value = a.value = !1, !!s) {
        a.value = !0;
        try {
          const r = await We("/v1/api/Customer/" + encodeURIComponent(s));
          if (d) return;
          n.value = (r.addresses || []).map((h) => {
            var y;
            return { value: h.id, label: [h.title, (y = h.city) == null ? void 0 : y.name, h.address].filter(Boolean).join(" · ") };
          }), l.value && !n.value.some((h) => h.value === l.value) && n.value.push({ value: l.value, label: t.t("نشانی ثبت‌شدهٔ قبلی", "Previous address") });
        } catch {
          d || (i.value = !0);
        } finally {
          d || (a.value = !1);
        }
      }
    }, { immediate: !0 }), (s, o) => (u(), m("div", null, [
      j(Kt, {
        modelValue: l.value,
        "onUpdate:modelValue": o[0] || (o[0] = (v) => l.value = v),
        label: e.t("نشانی مشتری", "Customer address"),
        options: n.value,
        required: e.required,
        loading: a.value,
        searchable: "",
        clearable: "",
        disabled: !e.customer || a.value,
        placeholder: e.t("انتخاب نشانی", "Select address")
      }, null, 8, ["modelValue", "label", "options", "required", "loading", "disabled", "placeholder"]),
      i.value ? (u(), m("small", $v, c(e.t("نشانی‌ها دریافت نشدند.", "Could not load addresses.")), 1)) : A("", !0)
    ]));
  }
}, Sv = { class: "invoice-editor wide" }, xv = { class: "op-fields" }, Vv = ["min", "required", "name", "onUpdate:modelValue"], Iv = { class: "wide" }, Pv = { class: "op-fields" }, Tv = ["onUpdate:modelValue"], Av = ["onUpdate:modelValue"], Uv = ["onClick"], Ev = { class: "invoice-totals" }, Ov = {
  key: 0,
  role: "alert"
}, Rv = {
  __name: "InvoiceEditor",
  props: /* @__PURE__ */ ct(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var v;
    const t = yt(e, "modelValue"), l = () => ({ quantity: 1, fee: 0, discount: 0 });
    (v = t.value.items) != null && v.length || (t.value.items = [l()]);
    const n = ["quantity", "fee", "discount", "tax", "duty", "addition"], a = ["price", "discount", "tax", "duty", "addition", "netPrice"], i = (d) => new Intl.NumberFormat(e.t("fa", "en"), { maximumFractionDigits: 6 }).format(d), s = (d) => Number(d.toFixed(6)), o = ee(() => t.value.items.some((d) => d.netPrice < 0 || !Number.isSafeInteger(Math.trunc(d.price)) || !Number.isSafeInteger(Math.trunc(d.netPrice))) || !Number.isSafeInteger(Math.trunc(t.value.netPrice)));
    return Be(() => t.value.items, (d) => {
      for (const r of d)
        r.price = s((r.quantity || 0) * (r.fee || 0)), r.netPrice = s(r.price - (r.discount || 0) + (r.tax || 0) + (r.duty || 0) + (r.addition || 0));
      for (const r of a) t.value[r] = s(d.reduce((h, y) => h + (y[r] || 0), 0));
    }, { deep: !0, immediate: !0 }), (d, r) => (u(), m("div", Sv, [
      f("div", xv, [
        (u(), m(q, null, se([["customerId", "Customer"], ["currencyId", "Currency"], ["saleTypeId", "SaleType"]], ([h, y]) => j(Ia, {
          key: h,
          kind: y,
          field: h,
          t: e.t,
          label: h === "customerId" ? e.t("خریدار", "Buyer") : B(At)(h, e.t),
          required: "",
          modelValue: t.value[h],
          "onUpdate:modelValue": (g) => t.value[h] = g
        }, null, 8, ["kind", "field", "t", "label", "modelValue", "onUpdate:modelValue"])), 64)),
        j(jo, {
          customer: t.value.customerId,
          modelValue: t.value.addressId,
          "onUpdate:modelValue": r[0] || (r[0] = (h) => t.value.addressId = h),
          t: e.t
        }, null, 8, ["customer", "modelValue", "t"])
      ]),
      (u(!0), m(q, null, se(t.value.items, (h, y) => (u(), m("fieldset", {
        key: y,
        class: "op-fields nested-row"
      }, [
        f("legend", null, c(e.t("قلم", "Line")) + " " + c(i(y + 1)), 1),
        j(Ia, {
          kind: "Item",
          field: "itemId",
          t: e.t,
          label: e.t("کالا", "Item"),
          required: "",
          modelValue: h.itemId,
          "onUpdate:modelValue": (g) => h.itemId = g
        }, null, 8, ["t", "label", "modelValue", "onUpdate:modelValue"]),
        (u(), m(q, null, se(n, (g) => f("label", { key: g }, [
          z(c(B(At)(g, e.t)), 1),
          ge(f("input", {
            type: "number",
            step: "0.000001",
            min: g === "quantity" ? 1e-6 : 0,
            required: ["quantity", "fee"].includes(g),
            name: g,
            "onUpdate:modelValue": (w) => h[g] = w
          }, null, 8, Vv), [
            [
              qe,
              h[g],
              void 0,
              { number: !0 }
            ]
          ])
        ])), 64)),
        f("details", Iv, [
          f("summary", null, c(e.t("انبار، ردیابی و تعداد دوم", "Stock, tracing and secondary quantity")), 1),
          f("div", Pv, [
            j(Ia, {
              kind: "Stock",
              field: "stockId",
              label: e.t("انبار", "Stock"),
              t: e.t,
              modelValue: h.stockId,
              "onUpdate:modelValue": (g) => h.stockId = g
            }, null, 8, ["label", "t", "modelValue", "onUpdate:modelValue"]),
            f("label", null, [
              z(c(B(At)("tracingId", e.t)), 1),
              ge(f("input", {
                "onUpdate:modelValue": (g) => h.tracingId = g
              }, null, 8, Tv), [
                [qe, h.tracingId]
              ])
            ]),
            f("label", null, [
              z(c(B(At)("secondaryQuantity", e.t)), 1),
              ge(f("input", {
                type: "number",
                min: "0",
                step: "any",
                "onUpdate:modelValue": (g) => h.secondaryQuantity = g
              }, null, 8, Av), [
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
        f("output", null, c(e.t("خالص", "Net")) + " · " + c(i(h.netPrice)), 1),
        t.value.items.length > 1 ? (u(), m("button", {
          key: 0,
          type: "button",
          class: "link",
          onClick: (g) => t.value.items.splice(y, 1)
        }, c(e.t("حذف ردیف", "Remove line")), 9, Uv)) : A("", !0)
      ]))), 128)),
      f("button", {
        type: "button",
        class: "link",
        onClick: r[1] || (r[1] = (h) => t.value.items.push(l()))
      }, c(e.t("افزودن ردیف", "Add line")), 1),
      f("div", Ev, [
        (u(), m(q, null, se(a, (h) => f("span", { key: h }, c(B(At)(h, e.t)) + " · " + c(i(t.value[h])), 1)), 64))
      ]),
      o.value ? (u(), m("p", Ov, c(e.t("مبالغ یا تخفیف ردیف را بررسی کنید.", "Check amounts and discounts.")), 1)) : A("", !0)
    ]));
  }
}, Mv = { class: "commerce-doc" }, Nv = { class: "paper-title" }, jv = { key: 0 }, Dv = ["disabled"], Lv = {
  key: 0,
  role: "alert"
}, qv = { class: "paper-meta" }, Fv = { key: 0 }, Bv = { key: 0 }, zv = { scope: "row" }, Hv = { key: 0 }, Wv = { key: 1 }, Kv = ["data-label"], Jv = { key: 0 }, Gv = { class: "paper-foot" }, Xv = { class: "paper-note" }, Yv = { key: 0 }, Qv = { key: 1 }, Zv = { class: "paper-sign" }, _v = {
  __name: "CommerceDocument",
  props: ["record", "module", "t"],
  setup(e) {
    const t = e, l = t.t("fa-IR", "en"), n = new Intl.NumberFormat(l, { maximumFractionDigits: 12 }), a = (N) => N == null ? "—" : n.format(N), i = (N) => N && !isNaN(Date.parse(N)) ? new Date(N).toLocaleDateString(l) : "—", s = new Set(document.querySelector("#app").dataset.pages.split(/\s+/)), o = U(), v = U(), d = U(!1), r = U({}), h = ee(() => t.module === "payment"), y = ee(() => t.module === "invoice"), g = ee(() => h.value ? t.t("گزارش پرداخت", "Payment report") : y.value ? t.t("فاکتور فروش", "Invoice") : t.t("سفارش", "Order")), w = ee(() => {
      var N, D;
      return (D = (N = o.value) == null ? void 0 : N.addresses) == null ? void 0 : D.find((M) => M.id === t.record.addressId);
    }), S = ee(() => {
      var N, D, M;
      return [(N = o.value) == null ? void 0 : N.companyName, (D = o.value) == null ? void 0 : D.firstName, (M = o.value) == null ? void 0 : M.lastName].filter(Boolean).join(" ");
    }), V = [["quantity", "تعداد", "Qty"], ["fee", "فی", "Unit price"], ["price", "مبلغ", "Gross"], ["discount", "تخفیف", "Discount"], ["tax", "مالیات", "Tax"], ["duty", "عوارض", "Duty"], ["addition", "اضافات", "Extra"], ["netPrice", "خالص", "Net"]], b = ee(() => V.filter(([N]) => {
      var D;
      return !["tax", "addition", "duty", "discount"].includes(N) || ((D = t.record.items) == null ? void 0 : D.some((M) => Number(M[N])));
    })), E = ee(() => V.slice(2).filter(([N]) => t.record[N] != null && (N === "price" || N === "netPrice" || Number(t.record[N])))), R = ee(() => h.value ? ["", t.t("ایجادشده", "Created"), t.t("در انتظار", "Pending"), t.t("موفق", "Succeeded"), t.t("ناموفق", "Failed"), t.t("لغوشده", "Cancelled"), t.t("منقضی", "Expired")][t.record.status] : y.value ? t.record.isPaid ? t.t("پرداخت شده", "Paid") : t.t("پرداخت نشده", "Unpaid") : t.record.closed ? t.t("بسته", "Closed") : t.t("باز", "Open"));
    Be(() => t.record, async (N, D, M) => {
      let G = !1;
      M(() => G = !0), d.value = !0, o.value = v.value = null, r.value = {};
      const K = (de, W, _) => _ && s.has(de) ? We("/v1/api/" + W + "/" + encodeURIComponent(_)).catch(() => null) : null, [me, he] = await Promise.all([K("customers", "Customer", N.customerId), K("inventory", "Currency", N.currencyId)]);
      if (G) return;
      o.value = me, v.value = he;
      const ye = [...new Set((N.items || []).filter((de) => !de.itemTitle && de.itemId).map((de) => de.itemId))];
      for (; ye.length && !G; )
        await Promise.all(ye.splice(0, 4).map(async (de) => {
          const W = await K("inventory", "Item", de);
          G || (r.value[de] = W);
        }));
      G || (d.value = !1);
    }, { immediate: !0 });
    function x(N) {
      var M;
      const D = N.productCode || ((M = r.value[N.itemId]) == null ? void 0 : M.code);
      return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(D) ? "" : D;
    }
    function L() {
      window.print();
    }
    return (N, D) => {
      var M, G, K, me, he;
      return u(), m("div", Mv, [
        f("div", Nv, [
          f("strong", null, [
            z(c(g.value) + " ", 1),
            e.record.number != null ? (u(), m("bdi", jv, "#" + c(a(e.record.number)), 1)) : A("", !0)
          ]),
          f("span", null, c(i(e.record.date || e.record.createdAt)), 1),
          f("b", null, c(R.value), 1),
          f("button", {
            type: "button",
            disabled: d.value,
            onClick: L
          }, c(e.t("چاپ / ذخیره PDF", "Print / Save PDF")), 9, Dv)
        ]),
        h.value ? (u(), m(q, { key: 0 }, [
          f("p", null, c(e.t("درگاه", "Provider")) + " · " + c(e.record.provider === 1 ? e.t("سپ", "SEP") : e.record.provider === 2 ? e.t("ایران تراکنش", "Iran Tarakonesh") : "—"), 1),
          f("p", null, [
            z(c(e.t("کد پیگیری", "Tracking")) + " · ", 1),
            f("bdi", null, c(e.record.providerTrackingCode || "—"), 1)
          ]),
          f("strong", null, c(e.t("مبلغ (ریال)", "Amount (IRR)")) + " · " + c(a(e.record.amount)), 1),
          e.record.lastOrchestrationError ? (u(), m("p", Lv, c(e.record.lastOrchestrationError), 1)) : A("", !0)
        ], 64)) : (u(), m(q, { key: 1 }, [
          f("div", qv, [
            f("p", null, [
              z(c(e.t("خریدار", "Buyer")) + " · " + c(S.value || "—") + " ", 1),
              f("bdi", null, c((M = o.value) == null ? void 0 : M.phone), 1)
            ]),
            w.value ? (u(), m("p", Fv, [
              z(c((G = w.value.city) == null ? void 0 : G.name) + " " + c(w.value.address) + " ", 1),
              f("bdi", null, c(w.value.postalCode), 1)
            ])) : A("", !0),
            f("p", null, [
              z(c(e.t("واحد پول", "Currency")) + " · " + c(((K = v.value) == null ? void 0 : K.title) || (e.record.currencyId ? "—" : e.t("ریال", "IRR"))) + " ", 1),
              e.record.rate != null ? (u(), m("span", Bv, " · " + c(e.t("نرخ", "Rate")) + " " + c(a(e.record.rate)), 1)) : A("", !0)
            ])
          ]),
          f("table", null, [
            f("thead", null, [
              f("tr", null, [
                f("th", null, c(e.t("شرح کالا", "Item")), 1),
                (u(!0), m(q, null, se(b.value, ([ye, de, W]) => (u(), m("th", { key: ye }, c(e.t(de, W)), 1))), 128))
              ])
            ]),
            f("tbody", null, [
              (u(!0), m(q, null, se(e.record.items, (ye, de) => {
                var W;
                return u(), m("tr", { key: de }, [
                  f("th", zv, [
                    z(c(a(de + 1)) + " · " + c(ye.itemTitle || ((W = r.value[ye.itemId]) == null ? void 0 : W.title) || e.t("بدون عنوان", "Untitled")) + " ", 1),
                    x(ye) ? (u(), m("small", Hv, c(x(ye)), 1)) : A("", !0),
                    ye.secondaryQuantity != null ? (u(), m("small", Wv, c(e.t("تعداد دوم", "Secondary quantity")) + " " + c(a(ye.secondaryQuantity)), 1)) : A("", !0)
                  ]),
                  (u(!0), m(q, null, se(b.value, ([_, H, I]) => (u(), m("td", {
                    key: _,
                    "data-label": e.t(H, I)
                  }, c(a(ye[_])), 9, Kv))), 128))
                ]);
              }), 128))
            ])
          ]),
          (me = e.record.items) != null && me.length ? A("", !0) : (u(), m("p", Jv, c(e.t("قلمی در سند ثبت نشده است.", "No lines recorded.")), 1)),
          f("div", Gv, [
            f("div", Xv, [
              f("strong", null, c(e.t("تعداد اقلام", "Lines")) + " · " + c(a(((he = e.record.items) == null ? void 0 : he.length) || 0)), 1),
              e.record.description ? (u(), m("p", Yv, c(e.record.description), 1)) : A("", !0),
              e.record.notes && e.record.notes !== e.record.description ? (u(), m("p", Qv, c(e.record.notes), 1)) : A("", !0)
            ]),
            f("dl", null, [
              (u(!0), m(q, null, se(E.value, ([ye, de, W]) => (u(), m("div", { key: ye }, [
                f("dt", null, c(e.t(de, W)), 1),
                f("dd", null, c(a(e.record[ye])), 1)
              ]))), 128))
            ])
          ]),
          f("div", Zv, [
            z(c(e.t("امضای فروشنده", "Seller signature")) + " ", 1),
            f("span", null, c(e.t("امضای خریدار", "Buyer signature")), 1)
          ])
        ], 64))
      ]);
    };
  }
}, em = { key: 0 }, tm = { key: 1 }, lm = {
  key: 0,
  class: "record-group"
}, am = { key: 2 }, nm = { key: 3 }, qn = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const n = eo("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (u(), m("span", em, c("—"))) : Array.isArray(e.value) ? (u(), m("ol", tm, [
        (u(!0), m(q, null, se(e.value, (a, i) => (u(), m("li", { key: i }, [
          a && typeof a == "object" ? (u(), m("details", lm, [
            f("summary", null, c(a.title || a.name || a.subject || a.number || e.t("ردیف", "Row") + " " + (i + 1)), 1),
            j(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])) : (u(), ue(n, {
            key: 1,
            value: a,
            t: e.t
          }, null, 8, ["value", "t"]))
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (u(), m("dl", am, [
        (u(!0), m(q, null, se(e.value, (a, i) => (u(), m(q, { key: i }, [
          f("dt", null, c(B(At)(i, e.t)), 1),
          f("dd", null, [
            j(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])
        ], 64))), 128))
      ])) : (u(), m("bdi", nm, c(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, im = { class: "record-details" }, sm = ["open"], om = {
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
    return (n, a) => (u(), m("div", im, [
      (u(!0), m(q, null, se(l.value, (i) => (u(), m("details", {
        class: "record-group",
        key: i.name,
        open: i === l.value[0]
      }, [
        f("summary", null, c(i.name), 1),
        j(qn, {
          value: i.fields,
          t: e.t
        }, null, 8, ["value", "t"])
      ], 8, sm))), 128))
    ]));
  }
};
function Xt(e, t = !0) {
  const l = document.documentElement.lang === "fa", n = document.activeElement, a = document.createElement("div");
  return document.body.append(a), new Promise((i) => {
    let s = !1;
    function o(r) {
      s || (s = !0, window.removeEventListener("hashchange", v), d.unmount(), a.remove(), n instanceof HTMLElement && n.focus(), i(r));
    }
    const v = () => o(!1), d = Dl({ render: () => ve(Lt, {
      title: t ? l ? "تأیید حذف" : "Confirm deletion" : l ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": v,
      class: "confirm-action"
    }, () => [ve("p", { dir: "auto" }, e), ve("div", { class: "confirm-buttons" }, [
      ve(Ze, { variant: "outline", onClick: v }, () => l ? "انصراف" : "Cancel"),
      ve(Ze, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => o(!0) }, () => l ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", v), d.mount(a);
  });
}
const um = {
  key: 0,
  role: "alert"
}, rm = {
  key: 1,
  class: "queued-files"
}, dm = ["disabled", "aria-label", "onClick"], cm = { class: "write-bar" }, fm = ["disabled", "aria-label"], vm = ["disabled", "aria-label", "placeholder"], mm = ["disabled"], hm = ["disabled", "aria-label"], ym = {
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
    function v() {
      const d = [...a.value || [], ...s.value.files];
      if (s.value.value = "", o.value = "", d.length > 5 || d.some((r) => !r.size || r.size > 8388608)) {
        o.value = l.t("تا ۵ فایل غیرخالی، هرکدام تا ۸ مگابایت.", "Up to five files, 8 MiB each.");
        return;
      }
      a.value = d;
    }
    return (d, r) => {
      var h;
      return u(), m("form", {
        class: "composer",
        onSubmit: r[3] || (r[3] = Ne((y) => i("send"), ["prevent"]))
      }, [
        o.value ? (u(), m("p", um, c(o.value), 1)) : A("", !0),
        (h = a.value) != null && h.length ? (u(), m("div", rm, [
          (u(!0), m(q, null, se(a.value, (y, g) => (u(), m("button", {
            type: "button",
            disabled: e.busy,
            key: g,
            "aria-label": e.t("حذف ", "Remove ") + y.name,
            onClick: (w) => {
              a.value = a.value.filter((S, V) => g !== V), o.value = "";
            }
          }, [
            f("bdi", null, c(y.name), 1),
            j(De, {
              name: "x",
              size: 15
            })
          ], 8, dm))), 128))
        ])) : A("", !0),
        f("div", cm, [
          f("button", {
            class: "send-message",
            disabled: e.busy || !n.value.trim(),
            "aria-label": e.t("ارسال", "Send")
          }, [
            j(De, { name: "send" })
          ], 8, fm),
          ge(f("textarea", {
            "onUpdate:modelValue": r[0] || (r[0] = (y) => n.value = y),
            dir: "auto",
            rows: "1",
            maxlength: "2000",
            required: "",
            disabled: e.busy,
            "aria-label": e.t("متن پیام", "Message"),
            placeholder: e.t("پیام بنویسید…", "Write a message…"),
            onKeydown: r[1] || (r[1] = Gt(Ne((y) => !e.busy && n.value.trim() && i("send"), ["ctrl", "prevent"]), ["enter"]))
          }, null, 40, vm), [
            [qe, n.value]
          ]),
          f("input", {
            hidden: "",
            ref_key: "input",
            ref: s,
            disabled: e.busy,
            type: "file",
            multiple: "",
            onChange: v
          }, null, 40, mm),
          f("button", {
            type: "button",
            disabled: e.busy,
            "aria-label": e.t("افزودن پیوست", "Attach files"),
            onClick: r[2] || (r[2] = (y) => s.value.click())
          }, [
            j(De, { name: "paperclip" })
          ], 8, hm)
        ])
      ], 32);
    };
  }
}, pm = (e, t) => {
  const l = e.__vccOpts || e;
  for (const [n, a] of t)
    l[n] = a;
  return l;
}, gm = {
  key: 0,
  role: "alert"
}, bm = ["disabled", "onClick", "aria-pressed"], km = { class: "avatar" }, wm = ["title"], Cm = ["disabled"], $m = { key: 0 }, Sm = { key: 0 }, xm = { class: "chat-head" }, Vm = ["aria-label", "disabled"], Im = { class: "avatar" }, Pm = ["disabled", "aria-expanded"], Tm = ["disabled"], Am = {
  key: 2,
  class: "ticket-routing"
}, Um = {
  key: 0,
  class: "delegate"
}, Em = { value: "" }, Om = ["value"], Rm = ["disabled"], Mm = ["disabled"], Nm = ["disabled"], jm = ["value"], Dm = ["value"], Lm = ["disabled"], qm = { dir: "auto" }, Fm = ["href"], Bm = ["datetime"], zm = { key: 0 }, Hm = ["value", "max", "aria-label"], Wm = {
  key: 1,
  class: "resume-media"
}, Km = ["disabled"], Jm = ["disabled"], Gm = { key: 1 }, Xm = {
  __name: "TicketInbox",
  props: ["base", "write", "t", "initial"],
  setup(e) {
    const t = e, l = U([]), n = U(), a = U(""), i = U(), s = U(""), o = U(!1), v = U(!1), d = U(!1), r = U(), h = U();
    let y;
    const g = U(), w = U();
    function S() {
      y = g.value, a.value = g.value.text, i.value = g.value.jobs.map((T) => T.file), g.value = void 0;
    }
    async function V() {
      o.value = !0;
      try {
        await as(t.base, g.value), g.value = void 0;
      } catch (T) {
        L(T);
      } finally {
        o.value = !1;
      }
    }
    const b = document.documentElement.lang === "fa", E = (T) => b && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[T] || T, R = (T) => new Date(T).toLocaleString(b ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), x = (T, k) => t.base + "/tickets/" + T + (k ? "?id=" + encodeURIComponent(k) : ""), L = (T) => s.value = T.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let N = 1, D, M = 0, G;
    Be(() => t.initial, (T) => {
      l.value = [...(T == null ? void 0 : T.items) || []], N = 1, d.value = l.value.length < ((T == null ? void 0 : T.totalCount) || 0);
    }, { immediate: !0 });
    async function K() {
      if (!(!d.value || v.value)) {
        v.value = !0;
        try {
          const T = await We(x("search") + "?preview=1&pageNumber=" + (N + 1) + "&pageSize=20"), k = new Set(l.value.map(($) => $.id));
          l.value.push(...T.items.filter(($) => !k.has($.id))), d.value = ++N * 20 < T.totalCount;
        } catch (T) {
          L(T);
        } finally {
          v.value = !1;
        }
      }
    }
    async function me(T, k = !1) {
      var Y, Oe, Ae, Pe, Ke, be, nt, pe;
      if (!k && ((Y = n.value) == null ? void 0 : Y.ticket.id) === T.id || !k && (a.value || (Oe = i.value) != null && Oe.length) && !await Xt(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const $ = ++M;
      try {
        const Q = await We(x("find", T.id) + "&view=chat");
        if ($ !== M) return;
        const ie = !k || ((Pe = (Ae = n.value) == null ? void 0 : Ae.messages) == null ? void 0 : Pe.length) !== ((Ke = Q.messages) == null ? void 0 : Ke.length);
        if (n.value = Q, Object.assign(T, Q.ticket, { lastText: (nt = (be = Q.messages) == null ? void 0 : be.at(-1)) == null ? void 0 : nt.text }), T.unread = 0, !k && (he.value = null, a.value = "", i.value = null, s.value = "", g.value = void 0, t.write)) {
          const P = await vv(T.id).catch(() => null);
          if ($ !== M) return;
          P && !a.value && !((pe = i.value) != null && pe.length) && (g.value = P);
        }
        await xl(), ie && h.value && (h.value.scrollTop = h.value.scrollHeight);
      } catch (Q) {
        $ === M && L(Q);
      }
    }
    const he = U(null), ye = U([]), de = U("");
    async function W() {
      var k;
      if (he.value) {
        he.value = null;
        return;
      }
      const T = n.value.ticket;
      he.value = { category: T.category, priority: T.priority }, ye.value = [], de.value = "";
      try {
        const $ = await We("/admin/api/ticket-assignees");
        he.value && ((k = n.value) == null ? void 0 : k.ticket.id) === T.id && (ye.value = $.filter((Y) => Y.id !== T.assigneeId));
      } catch ($) {
        he.value && L($);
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
    async function I(T, k = "") {
      var Y, Oe, Ae;
      if (o.value) return;
      const $ = n.value.ticket.id;
      if (!(T !== "reply" && !await Xt(k ? t.t("واگذاری تیکت به ", "Assign ticket to ") + ((Y = ye.value.find((Pe) => Pe.id === k)) == null ? void 0 : Y.label) + "؟" : t.t(...H[T])))) {
        o.value = !0, s.value = "";
        try {
          const Pe = T === "triage" ? { id: $, ...he.value } : { id: $ };
          k && (Pe.assigneeId = k);
          let Ke;
          T === "reply" && (Pe.text = a.value.trim(), (Oe = i.value) != null && Oe.length && (Ke = await mv(t.base, $, i.value, Pe.text, (be, nt) => w.value = { n: be, total: nt }), Pe.attachments = Ke.attachments)), await We(x(T), "post", Pe), he.value = null, T === "reply" && (a.value = "", i.value = null, Ke ? await Ke.clear().catch(() => {
          }) : ((Ae = y == null ? void 0 : y.jobs[0]) == null ? void 0 : Ae.params.id) === $ && await as(t.base, y).catch(() => {
          }), y = void 0), await me(l.value.find((be) => be.id === $), !0);
        } catch (Pe) {
          L(Pe);
        } finally {
          o.value = !1, w.value = void 0;
        }
      }
    }
    return St(() => {
      D = new IntersectionObserver((T) => {
        T[0].isIntersecting && K();
      }), D.observe(r.value), G = setInterval(() => {
        var k;
        const T = l.value.find(($) => {
          var Y;
          return $.id === ((Y = n.value) == null ? void 0 : Y.ticket.id);
        });
        (k = h.value) != null && k.getClientRects().length && T && !o.value && !document.hidden && me(T, !0);
      }, 3e4);
    }), qt(() => {
      M++, D.disconnect(), clearInterval(G);
    }), (T, k) => (u(), m(q, null, [
      s.value ? (u(), m("p", gm, c(s.value), 1)) : A("", !0),
      f("div", {
        class: at(["inbox", { reading: n.value }])
      }, [
        f("aside", null, [
          (u(!0), m(q, null, se(l.value, ($) => {
            var Y;
            return u(), m("button", {
              type: "button",
              key: $.id,
              disabled: o.value,
              onClick: (Oe) => me($),
              "aria-pressed": ((Y = n.value) == null ? void 0 : Y.ticket.id) === $.id
            }, [
              f("span", km, c(($.ownerName || "؟").slice(0, 1)), 1),
              f("span", null, [
                f("b", null, c($.ownerName || $.subject), 1),
                f("small", null, c($.lastText || $.subject), 1)
              ]),
              f("span", {
                class: at(["priority", $.priority])
              }, [
                z(c(E($.priority)), 1),
                $.unread ? (u(), m("i", {
                  key: 0,
                  title: e.t("خوانده نشده", "Unread")
                }, " · " + c($.unread.toLocaleString(e.t("fa", "en"))), 9, wm)) : A("", !0)
              ], 2)
            ], 8, bm);
          }), 128)),
          f("div", {
            ref_key: "sentinel",
            ref: r
          }, [
            d.value ? (u(), m("button", {
              key: 0,
              disabled: v.value,
              onClick: K
            }, c(e.t("بیشتر", "More")), 9, Cm)) : A("", !0)
          ], 512),
          l.value.length ? A("", !0) : (u(), m("p", $m, c(e.t("تیکتی ثبت نشده است.", "No tickets yet.")), 1))
        ]),
        n.value ? (u(), m("section", Sm, [
          f("div", xm, [
            f("button", {
              class: "to-chats",
              "aria-label": e.t("فهرست", "List"),
              disabled: o.value,
              onClick: k[0] || (k[0] = ($) => {
                n.value = null, mt(M) ? M.value++ : M++;
              })
            }, [
              j(De, { name: "chevron-left" })
            ], 8, Vm),
            f("span", Im, c((n.value.ticket.ownerName || "؟").slice(0, 1)), 1),
            f("strong", null, [
              z(c(n.value.ticket.ownerName), 1),
              f("small", null, c(n.value.ticket.subject), 1)
            ]),
            f("span", {
              class: at(["priority", n.value.ticket.priority])
            }, c(E(n.value.ticket.priority)), 3),
            e.write && n.value.ticket.status !== "Closed" ? (u(), m("button", {
              key: 0,
              disabled: o.value,
              "data-routing": "",
              "aria-expanded": !!he.value,
              onClick: W
            }, c(n.value.ticket.assigneeName || e.t("مدیریت تیکت", "Manage ticket")), 9, Pm)) : A("", !0),
            e.write ? (u(), m("button", {
              key: 1,
              disabled: o.value,
              onClick: k[1] || (k[1] = ($) => I(["Closed", "Resolved"].includes(n.value.ticket.status) ? "reopen" : "close"))
            }, c(["Closed", "Resolved"].includes(n.value.ticket.status) ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, Tm)) : A("", !0),
            he.value && e.write ? (u(), m("div", Am, [
              ye.value.length ? (u(), m("div", Um, [
                f("label", null, [
                  z(c(e.t("مسئول جدید", "New assignee")), 1),
                  j(Qe, null, {
                    default: ae(() => [
                      ge(f("select", {
                        "onUpdate:modelValue": k[2] || (k[2] = ($) => de.value = $),
                        name: "assigneeId"
                      }, [
                        f("option", Em, c(e.t("انتخاب همکار", "Select staff")), 1),
                        (u(!0), m(q, null, se(ye.value, ($) => (u(), m("option", {
                          key: $.id,
                          value: $.id
                        }, c($.label), 9, Om))), 128))
                      ], 512), [
                        [st, de.value]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                f("button", {
                  "data-delegate": "",
                  disabled: o.value || !de.value || de.value === n.value.ticket.assigneeId,
                  onClick: k[3] || (k[3] = ($) => I("assign", de.value))
                }, c(e.t("واگذاری", "Assign")), 9, Rm)
              ])) : A("", !0),
              n.value.ticket.status !== "Resolved" ? (u(), m("button", {
                key: 1,
                disabled: o.value,
                "data-resolve": "",
                onClick: k[4] || (k[4] = ($) => I("resolve"))
              }, c(e.t("حل شد", "Resolve")), 9, Mm)) : A("", !0),
              f("button", {
                disabled: o.value,
                "data-assign": "",
                onClick: k[5] || (k[5] = ($) => I(n.value.ticket.assigneeId ? "release" : "assign"))
              }, c(n.value.ticket.assigneeId ? e.t("حذف مسئول", "Release") : e.t("واگذاری به من", "Assign to me")), 9, Nm),
              f("label", null, [
                z(c(e.t("دسته", "Category")), 1),
                j(Qe, null, {
                  default: ae(() => [
                    ge(f("select", {
                      name: "category",
                      "onUpdate:modelValue": k[6] || (k[6] = ($) => he.value.category = $)
                    }, [
                      (u(), m(q, null, se(_, ($, Y) => f("option", { value: Y }, c(e.t($, Y)), 9, jm)), 64))
                    ], 512), [
                      [st, he.value.category]
                    ])
                  ]),
                  _: 1
                })
              ]),
              f("label", null, [
                z(c(e.t("اولویت", "Priority")), 1),
                j(Qe, null, {
                  default: ae(() => [
                    ge(f("select", {
                      name: "priority",
                      "onUpdate:modelValue": k[7] || (k[7] = ($) => he.value.priority = $)
                    }, [
                      (u(), m(q, null, se(["Low", "Normal", "High", "Urgent"], ($) => f("option", { value: $ }, c(E($)), 9, Dm)), 64))
                    ], 512), [
                      [st, he.value.priority]
                    ])
                  ]),
                  _: 1
                })
              ]),
              f("button", {
                disabled: o.value,
                "data-triage": "",
                onClick: k[8] || (k[8] = ($) => I("triage"))
              }, c(e.t("ذخیره", "Save")), 9, Lm)
            ])) : A("", !0)
          ]),
          f("div", {
            ref_key: "history",
            ref: h,
            class: "history",
            role: "log"
          }, [
            (u(!0), m(q, null, se(n.value.messages, ($) => (u(), m("article", {
              key: $.id,
              class: at({ out: $.author === "Support", note: $.isInternal })
            }, [
              f("b", null, c($.authorName) + " " + c($.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
              f("p", qm, c($.text), 1),
              (u(!0), m(q, null, se(B(Mo)($), (Y, Oe) => (u(), m("a", {
                key: Y,
                href: x("download", n.value.ticket.id) + "&file=" + encodeURIComponent(Y.slice(6)),
                download: ""
              }, c(e.t("دریافت پیوست", "Download")) + " " + c((Oe + 1).toLocaleString(e.t("fa", "en"))), 9, Fm))), 128)),
              f("time", {
                datetime: $.postedAtUtc
              }, [
                z(c(R($.postedAtUtc)), 1),
                $.author === "Support" && !$.isInternal ? (u(), m("span", zm, " · " + c($.read ? e.t("خوانده شد", "Read") : e.t("ارسال شد", "Sent")), 1)) : A("", !0)
              ], 8, Bm)
            ], 2))), 128))
          ], 512),
          w.value ? (u(), m("progress", {
            key: 0,
            value: w.value.n,
            max: w.value.total,
            "aria-label": e.t("ارسال پیوست", "Attachment upload")
          }, null, 8, Hm)) : A("", !0),
          g.value ? (u(), m("div", Wm, [
            f("span", null, c(e.t("پیش‌نویس ارسال‌نشده", "Unsent draft")) + " · " + c(g.value.jobs.length.toLocaleString(e.t("fa", "en"))) + " " + c(e.t("پیوست", "files")), 1),
            f("button", {
              disabled: o.value,
              onClick: S
            }, c(e.t("بازیابی پیش‌نویس", "Restore draft")), 9, Km),
            f("button", {
              disabled: o.value,
              onClick: V
            }, c(e.t("حذف پیش‌نویس", "Discard draft")), 9, Jm)
          ])) : e.write && n.value.ticket.status !== "Closed" ? (u(), ue(ym, {
            key: 2,
            modelValue: a.value,
            "onUpdate:modelValue": k[9] || (k[9] = ($) => a.value = $),
            files: i.value,
            "onUpdate:files": k[10] || (k[10] = ($) => i.value = $),
            busy: o.value,
            t: e.t,
            onSend: k[11] || (k[11] = ($) => I("reply"))
          }, null, 8, ["modelValue", "files", "busy", "t"])) : A("", !0)
        ])) : (u(), m("p", Gm, c(e.t("یک گفتگو را انتخاب کنید.", "Select a conversation.")), 1))
      ], 2)
    ], 64));
  }
}, Ym = /* @__PURE__ */ pm(Xm, [["__scopeId", "data-v-4c279c77"]]), Qm = ["title", "aria-label"], $t = {
  __name: "RowAction",
  props: { label: String, icon: String, tone: { default: "info" } },
  setup(e) {
    return (t, l) => (u(), m("button", {
      type: "button",
      class: at(["row-action", e.icon === "pencil" ? "warning" : e.tone]),
      title: e.label,
      "aria-label": e.label
    }, [
      j(De, {
        name: e.icon,
        size: 17
      }, null, 8, ["name"])
    ], 10, Qm));
  }
}, Zm = { class: "ck-choice" }, _m = ["value"], eh = ["aria-checked", "indeterminate", "role"], fl = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    return (l, n) => (u(), m("label", Zm, [
      e.kind === "radio" ? ge((u(), m("input", dl({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": n[0] || (n[0] = (a) => t.value = a),
        value: e.option
      }, l.$attrs), null, 16, _m)), [
        [To, t.value]
      ]) : ge((u(), m("input", dl({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": n[1] || (n[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, eh)), [
        [La, t.value]
      ]),
      it(l.$slots, "default")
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
    }, { immediate: !0 }), ai(() => clearTimeout(s)), (v, d) => e.message ? (u(), ue(B(Vl), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: o,
      onMouseenter: d[0] || (d[0] = (r) => a.value = !0),
      onMouseleave: d[1] || (d[1] = (r) => a.value = !1),
      onFocusin: d[2] || (d[2] = (r) => i.value = !0),
      onFocusout: d[3] || (d[3] = (r) => i.value = !1),
      onKeydown: Gt(o, ["esc"])
    }, {
      default: ae(() => [
        z(c(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : A("", !0);
  }
};
async function Fn(e, t) {
  const l = [];
  for (let n = 1; ; n++) {
    const a = await fetch("/v1/api/" + e + "/Paged?pageSize=100&pageNumber=" + n, { headers: { "X-Carvanak": "1" }, signal: t });
    if (!a.ok) throw Error();
    const i = await a.json();
    if (l.push(...i.items), l.length >= i.totalCount || !i.items.length) return l;
  }
}
function ns(e) {
  var t;
  return { value: e.id, label: [e.name, (t = e.country) == null ? void 0 : t.name].filter(Boolean).join(" · ") };
}
const th = { class: "contacts" }, lh = { class: "op-actions" }, ah = { class: "place-actions" }, nh = { class: "op-fields" }, ih = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const l = t, n = U(""), a = U(null), i = U([]), s = U(!1), o = U(""), v = U(""), d = ee(() => n.value === "Phone"), r = ee(() => d.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), h = ee(() => d.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), y = ee(() => h.value.map((V) => ({ key: V, label: At(V, e.t), width: V === "address" ? 280 : 155, format: (b) => typeof b == "boolean" ? b ? e.t("بله", "Yes") : e.t("خیر", "No") : b })));
    function g(V) {
      n.value = V, a.value = null, o.value = v.value = "";
    }
    async function w(V = {}) {
      var b, E;
      if (o.value = v.value = "", a.value = { ...V, cityId: (b = V.city) == null ? void 0 : b.id }, !d.value) {
        s.value = !0;
        try {
          i.value = (await Fn("City")).map((R) => {
            var x, L, N;
            return { value: R.id, label: [R.name, (x = R.province) == null ? void 0 : x.name, (N = (L = R.province) == null ? void 0 : L.country) == null ? void 0 : N.name].filter(Boolean).join(" · ") };
          }), (E = V.city) != null && E.id && !i.value.some((R) => R.value === V.city.id) && i.value.push({ value: V.city.id, label: V.city.name });
        } catch {
          o.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          s.value = !1;
        }
      }
    }
    async function S(V, b = !1) {
      if (!e.write || s.value || !V || b && !await Xt(e.t("حذف شود؟ ", "Delete? ") + (V.number || V.title || V.address))) return;
      const E = { customerId: e.customer.id };
      for (const R of h.value) E[R] = V[R];
      d.value || (E.cityId = V.cityId), s.value = !0;
      try {
        await We("/v1/api/" + n.value + (V.id ? "/" + V.id : ""), b ? "delete" : V.id ? "put" : "post", b ? void 0 : qa(E)), a.value = null, o.value = "", v.value = e.t("تغییر ثبت شد.", "Saved."), l("reload");
      } catch (R) {
        o.value = R.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        s.value = !1;
      }
    }
    return (V, b) => (u(), m("div", th, [
      f("div", lh, [
        j(Ze, {
          disabled: s.value,
          variant: "outline",
          onClick: b[0] || (b[0] = (E) => g("Phone"))
        }, {
          default: ae(() => {
            var E;
            return [
              z(c(e.t("تلفن‌ها", "Phones")) + " (" + c(((E = e.customer.phones) == null ? void 0 : E.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        j(Ze, {
          disabled: s.value,
          variant: "outline",
          onClick: b[1] || (b[1] = (E) => g("Address"))
        }, {
          default: ae(() => {
            var E;
            return [
              z(c(e.t("نشانی‌ها", "Addresses")) + " (" + c(((E = e.customer.addresses) == null ? void 0 : E.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      a.value ? A("", !0) : (u(), ue(Fl, {
        key: 0,
        message: o.value,
        tone: "danger",
        onDismiss: b[2] || (b[2] = (E) => o.value = "")
      }, null, 8, ["message"])),
      j(Fl, {
        message: v.value,
        tone: "success",
        duration: 5e3,
        onDismiss: b[3] || (b[3] = (E) => v.value = "")
      }, null, 8, ["message"]),
      n.value && (!a.value || d.value) ? (u(), ue(Il, {
        key: n.value,
        title: r.value,
        columns: y.value,
        rows: (d.value ? e.customer.phones : e.customer.addresses) || [],
        "row-key": "id",
        "action-width": 178,
        features: { actions: e.write, filters: !0 },
        views: ["table", "cards"],
        locale: e.t("fa", "en")
      }, {
        toolbar: ae(() => [
          e.write ? (u(), ue(Ze, {
            key: 0,
            class: "add-action",
            disabled: s.value,
            onClick: b[4] || (b[4] = (E) => w())
          }, {
            default: ae(() => [
              z(c(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : A("", !0)
        ]),
        actions: ae(({ row: E }) => [
          f("div", ah, [
            j($t, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: s.value,
              onClick: (R) => w(E)
            }, null, 8, ["label", "disabled", "onClick"]),
            j($t, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: s.value,
              onClick: (R) => S(E, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : A("", !0),
      a.value ? (u(), ue(lo(d.value ? Lt : "div"), dl({ key: 2 }, d.value ? { modelValue: !0, title: r.value } : {}, {
        "onUpdate:modelValue": b[18] || (b[18] = (E) => {
          a.value = null, o.value = "";
        })
      }), {
        default: ae(() => [
          f("form", {
            onSubmit: b[17] || (b[17] = Ne((E) => S(a.value), ["prevent"]))
          }, [
            o.value ? (u(), ue(B(Vl), {
              key: 0,
              tone: "danger"
            }, {
              default: ae(() => [
                z(c(o.value), 1)
              ]),
              _: 1
            })) : A("", !0),
            f("div", nh, [
              d.value ? (u(), m(q, { key: 0 }, [
                j(_e, {
                  modelValue: a.value.number,
                  "onUpdate:modelValue": b[5] || (b[5] = (E) => a.value.number = E),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                j(_e, {
                  modelValue: a.value.type,
                  "onUpdate:modelValue": b[6] || (b[6] = (E) => a.value.type = E),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                j(fl, {
                  modelValue: a.value.isPrimary,
                  "onUpdate:modelValue": b[7] || (b[7] = (E) => a.value.isPrimary = E)
                }, {
                  default: ae(() => [
                    z(c(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (u(), m(q, { key: 1 }, [
                j(_e, {
                  modelValue: a.value.title,
                  "onUpdate:modelValue": b[8] || (b[8] = (E) => a.value.title = E),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                j(Kt, {
                  modelValue: a.value.cityId,
                  "onUpdate:modelValue": b[9] || (b[9] = (E) => a.value.cityId = E),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: s.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                j(_e, {
                  modelValue: a.value.address,
                  "onUpdate:modelValue": b[10] || (b[10] = (E) => a.value.address = E),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                j(_e, {
                  modelValue: a.value.postalCode,
                  "onUpdate:modelValue": b[11] || (b[11] = (E) => a.value.postalCode = E),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                j(_e, {
                  modelValue: a.value.latitude,
                  "onUpdate:modelValue": b[12] || (b[12] = (E) => a.value.latitude = E),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                j(_e, {
                  modelValue: a.value.longitude,
                  "onUpdate:modelValue": b[13] || (b[13] = (E) => a.value.longitude = E),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                j(fl, {
                  modelValue: a.value.isMain,
                  "onUpdate:modelValue": b[14] || (b[14] = (E) => a.value.isMain = E)
                }, {
                  default: ae(() => [
                    z(c(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              j(_e, {
                modelValue: a.value.description,
                "onUpdate:modelValue": b[15] || (b[15] = (E) => a.value.description = E),
                maxlength: "512",
                multiline: "",
                label: e.t("توضیح", "Description")
              }, null, 8, ["modelValue", "label"])
            ]),
            j(Ze, {
              type: "submit",
              busy: s.value
            }, {
              default: ae(() => [
                z(c(e.t("ذخیره", "Save")), 1)
              ]),
              _: 1
            }, 8, ["busy"]),
            j(Ze, {
              variant: "outline",
              disabled: s.value,
              onClick: b[16] || (b[16] = (E) => {
                a.value = null, o.value = "";
              })
            }, {
              default: ae(() => [
                z(c(e.t("انصراف", "Cancel")), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 32)
        ]),
        _: 1
      }, 16)) : A("", !0)
    ]));
  }
}, sh = ["multiple", "accept", "disabled"], oh = ["disabled"], uh = {
  key: 0,
  class: "queued-files"
}, rh = ["disabled", "onClick", "aria-label"], dh = ["aria-label", "disabled"], ch = {
  key: 2,
  role: "alert"
}, vi = {
  __name: "DropFile",
  props: /* @__PURE__ */ ct({ label: String, accept: String, disabled: Boolean, limit: Number, max: { type: Number, default: 1 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = yt(e, "modelValue"), n = U(), a = U(!1), i = U(""), s = document.documentElement.lang === "fa";
    function o(v) {
      if (i.value = "", t.max === 1 && (l.value = null), !(v != null && v.length)) return;
      if (t.max > 1) {
        const r = [...l.value || [], ...v];
        r.length > t.max ? i.value = s ? "حداکثر " + t.max.toLocaleString("fa") + " فایل" : "Up to " + t.max + " files" : r.some((h) => !h.size || h.size > (t.limit || (h.type.startsWith("image/") ? 12 : 64) * 1048576)) ? i.value = s ? "اندازهٔ فایل نامعتبر است." : "Invalid file size." : l.value = r, n.value.value = "";
        return;
      }
      const d = v[0];
      v.length !== 1 ? i.value = s ? "هر بار یک فایل انتخاب کنید." : "Choose one file." : t.accept && !t.accept.split(",").some((r) => r.startsWith(".") ? d.name.toLowerCase().endsWith(r) : r === d.type) ? i.value = s ? "نوع فایل مجاز نیست." : "Unsupported type." : d.size > (t.limit || (d.type.startsWith("image/") ? 12 : 64) * 1048576) ? i.value = s ? "حجم فایل بیش از حد مجاز است." : "File too large." : l.value = d, n.value.value = "";
    }
    return (v, d) => {
      var r;
      return u(), m("div", {
        class: at(["drop-file", { over: a.value }]),
        onDragover: d[3] || (d[3] = Ne((h) => a.value = !e.disabled, ["prevent"])),
        onDragleave: d[4] || (d[4] = (h) => a.value = !1),
        onDrop: d[5] || (d[5] = Ne((h) => {
          a.value = !1, e.disabled || o(h.dataTransfer.files);
        }, ["prevent"]))
      }, [
        f("input", {
          hidden: "",
          ref_key: "input",
          ref: n,
          type: "file",
          multiple: e.max > 1,
          accept: e.accept,
          disabled: e.disabled,
          onChange: d[0] || (d[0] = (h) => o(h.target.files))
        }, null, 40, sh),
        f("button", {
          type: "button",
          class: "drop-target",
          disabled: e.disabled,
          onClick: d[1] || (d[1] = (h) => n.value.click())
        }, [
          d[6] || (d[6] = So('<svg aria-hidden="true" width="82" height="58" viewBox="0 0 96 66" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><ellipse cx="48" cy="56" rx="40" ry="6" fill="currentColor" opacity=".09" stroke="none"></ellipse><path d="M17 49V16q0-4 4-4h18l7 7h27q5 0 5 5v25" opacity=".6"></path><path d="M20 53l-5-23q-1-4 4-4h58q5 0 4 4l-5 23Z" fill="currentColor" fill-opacity=".08"></path><circle cx="48" cy="36" r="15" fill="var(--bg)"></circle><path d="M48 44V29m-7 7 7-7 7 7M7 14h8m-4-4v8m70-8h8m-4-4v8"></path></svg>', 1)),
          f("span", null, [
            f("strong", null, c(e.max === 1 && l.value ? l.value.name : e.label), 1),
            f("small", null, c(e.max === 1 && l.value ? Math.ceil(l.value.size / 1024).toLocaleString(s ? "fa" : "en") + " KiB" : s ? "فایل را اینجا رها کنید یا برای انتخاب کلیک کنید" : "Drop a file or click to browse"), 1)
          ])
        ], 8, oh),
        e.max > 1 && ((r = l.value) != null && r.length) ? (u(), m("div", uh, [
          (u(!0), m(q, null, se(l.value, (h, y) => (u(), m("button", {
            key: y,
            type: "button",
            disabled: e.disabled,
            onClick: (g) => l.value = l.value.filter((w, S) => S !== y),
            "aria-label": (s ? "حذف " : "Remove ") + h.name
          }, [
            f("bdi", null, c(h.name), 1),
            j(De, { name: "trash" })
          ], 8, rh))), 128))
        ])) : A("", !0),
        e.max === 1 && l.value ? (u(), m("button", {
          key: 1,
          type: "button",
          class: "row-action danger",
          "aria-label": s ? "برداشتن فایل" : "Remove file",
          disabled: e.disabled,
          onClick: d[2] || (d[2] = (h) => l.value = null)
        }, [
          j(De, { name: "trash" })
        ], 8, dh)) : A("", !0),
        i.value ? (u(), m("small", ch, c(i.value), 1)) : A("", !0)
      ], 34);
    };
  }
}, fh = { class: "operation-date" }, vh = ["aria-label", "value", "disabled", "required"], mh = ["name", "value"], hh = {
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
        const v = new Date(
          o.getTime() - o.getTimezoneOffset() * 6e4
        ).toISOString();
        n.value = v.slice(0, 10), a.value = v.slice(11, 16);
      },
      { immediate: !0 }
    );
    function i(s, o) {
      n.value = s, a.value = s ? o : "", l.value = t.withTime && s ? (/* @__PURE__ */ new Date(s + "T" + (o || "00:00"))).toISOString() : s;
    }
    return (s, o) => (u(), m("div", fh, [
      j(Fa, {
        label: e.label,
        calendar: e.calendar,
        required: e.required,
        "model-value": n.value,
        "onUpdate:modelValue": o[0] || (o[0] = (v) => i(v, a.value))
      }, null, 8, ["label", "calendar", "required", "model-value"]),
      e.withTime ? (u(), m("input", {
        key: 0,
        type: "time",
        "aria-label": e.label,
        value: a.value,
        disabled: !n.value,
        required: !!n.value,
        onChange: o[1] || (o[1] = (v) => i(n.value, v.target.value))
      }, null, 40, vh)) : A("", !0),
      f("input", {
        type: "hidden",
        name: e.field,
        value: l.value
      }, null, 8, mh)
    ]));
  }
}, yh = ["data-array"], ph = ["checked", "onChange"], gh = ["disabled", "onClick"], bh = ["disabled"], kh = {
  key: 1,
  class: "wide"
}, wh = {
  key: 1,
  class: "op-fields"
}, Ch = { key: 5 }, $h = {
  key: 0,
  "aria-hidden": "true",
  class: "required-mark"
}, Sh = ["name", "required"], xh = ["value"], Vh = ["name", "required"], Ih = { value: !0 }, Ph = { value: !1 }, Th = ["name", "minlength", "maxlength", "required"], Ah = ["name", "type", "step", "min", "max", "required", "maxlength", "minlength", "inputmode", "autocomplete", "dir"], ka = {
  __name: "OpField",
  props: /* @__PURE__ */ ct(["doc", "schema", "field", "t", "required", "path", "customer"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var d, r;
    const t = e, l = new Set((r = (d = document.querySelector("#app")) == null ? void 0 : d.dataset.pages) == null ? void 0 : r.split(/\s+/)), n = ee(() => {
      var S;
      if (i.value.type !== "string") return;
      const h = (S = t.path.match(/^\/v1\/api\/(Address|Phone|Price|RealCustomer|LegalCustomer|Order|Payment|Invoice|Item|Customer|Stock|SaleType|Unit|Currency|Country|City|Province|CustomerCategory)\/\{id\}/)) == null ? void 0 : S[1], y = t.path.startsWith("/referrer") || t.path.startsWith("/attributions"), g = t.field === "categoryId" && /\/(RealCustomer|LegalCustomer)/.test(t.path) ? "CustomerCategory" : y && (t.field === "typeId" || t.field === "id" && t.path.startsWith("/referrer-types/")) ? "referrer-types" : y && (t.field === "referrerId" || t.field === "id" && t.path.startsWith("/referrers/")) ? "referrers" : t.field === "id" ? h : { addressId: "Address", phoneId: "Phone", priceId: "Price", purchaseId: "Invoice", quotationId: "Order", orderId: "Order", invoiceId: "Invoice", paymentId: "Payment", customerId: "Customer", itemId: "Item", unitId: "Unit", primaryUnitId: "Unit", secondaryUnitId: "Unit", stockId: "Stock", currencyId: "Currency", saleTypeId: "SaleType", customerCategoryId: "CustomerCategory", provinceId: "Province", cityId: "City", countryId: "Country" }[t.field], w = { Address: "customers", Phone: "customers", RealCustomer: "customers", LegalCustomer: "customers", referrers: "referrals", "referrer-types": "referrals", Order: "orders", Invoice: "invoices", Payment: "payments", Customer: "customers", CustomerCategory: "customers", Province: "provinces", City: "cities", Country: "locations" }[g] || "inventory";
      return l.has(w) ? g : void 0;
    }), a = yt(e, "modelValue"), i = ee(() => Nn(t.doc, t.schema) || {}), s = ee(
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
    function v() {
      var h;
      a.value = [
        ...a.value || [],
        ((h = Nn(t.doc, i.value.items)) == null ? void 0 : h.type) === "object" ? {} : ""
      ];
    }
    return (h, y) => {
      var w, S;
      const g = eo("OpField", !0);
      return i.value.type === "array" ? (u(), m("fieldset", {
        key: 0,
        "data-array": e.field,
        class: "wide"
      }, [
        f("legend", null, c(B(At)(e.field, e.t)), 1),
        (w = i.value.items) != null && w.enum ? (u(!0), m(q, { key: 0 }, se(i.value.items.enum, (V) => {
          var b;
          return u(), m("label", {
            key: V,
            class: "check"
          }, [
            f("input", {
              type: "checkbox",
              checked: (b = a.value) == null ? void 0 : b.includes(V),
              onChange: (E) => a.value = E.target.checked ? [...a.value || [], V] : a.value.filter((R) => R !== V)
            }, null, 40, ph),
            z(c(V), 1)
          ]);
        }), 128)) : (u(), m(q, { key: 1 }, [
          (u(!0), m(q, null, se(a.value, (V, b) => (u(), m("fieldset", {
            class: "nested-row",
            key: b
          }, [
            f("legend", null, c(e.t("ردیف", "Row")) + " " + c((b + 1).toLocaleString(e.t("fa", "en"))), 1),
            j(g, {
              schema: i.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: a.value[b],
              "onUpdate:modelValue": (E) => a.value[b] = E,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            f("button", {
              type: "button",
              class: "link",
              disabled: a.value.length <= (i.value.minItems || 0),
              onClick: (E) => a.value.splice(b, 1)
            }, c(e.t("حذف ردیف", "Remove row")), 9, gh)
          ]))), 128)),
          f("button", {
            type: "button",
            class: "link",
            disabled: ((S = a.value) == null ? void 0 : S.length) >= i.value.maxItems,
            onClick: v
          }, c(e.t("افزودن ردیف", "Add row")), 9, bh)
        ], 64))
      ], 8, yh)) : i.value.properties ? (u(), m("fieldset", kh, [
        f("legend", null, c(B(At)(e.field, e.t)), 1),
        a.value ? (u(), m("div", wh, [
          (u(!0), m(q, null, se(i.value.properties, (V, b) => {
            var E;
            return u(), ue(g, {
              key: b,
              field: b,
              customer: i.value.properties.customerId ? a.value.customerId || "" : void 0,
              schema: V,
              doc: e.doc,
              t: e.t,
              path: e.path,
              required: (E = i.value.required) == null ? void 0 : E.includes(b),
              modelValue: a.value[b],
              "onUpdate:modelValue": (R) => a.value[b] = R
            }, null, 8, ["field", "customer", "schema", "doc", "t", "path", "required", "modelValue", "onUpdate:modelValue"]);
          }), 128))
        ])) : (u(), m("button", {
          key: 0,
          type: "button",
          onClick: y[0] || (y[0] = (V) => a.value = {})
        }, c(e.t("افزودن", "Add")), 1))
      ])) : e.field === "addressId" && B(l).has("customers") && e.customer !== void 0 ? (u(), ue(jo, {
        key: 2,
        modelValue: a.value,
        "onUpdate:modelValue": y[1] || (y[1] = (V) => a.value = V),
        customer: e.customer,
        t: e.t,
        required: e.required
      }, null, 8, ["modelValue", "customer", "t", "required"])) : n.value ? (u(), ue(Ia, {
        field: e.field,
        key: n.value,
        kind: n.value,
        label: B(At)(e.field, e.t),
        required: e.required,
        t: e.t,
        modelValue: a.value,
        "onUpdate:modelValue": y[2] || (y[2] = (V) => a.value = V)
      }, null, 8, ["field", "kind", "label", "required", "t", "modelValue"])) : (["date", "date-time"].includes(i.value.format) || e.field === "date" && e.path.startsWith("/v1/api/Receipt")) && !s.value ? (u(), ue(hh, {
        key: 4,
        modelValue: a.value,
        "onUpdate:modelValue": y[3] || (y[3] = (V) => a.value = V),
        field: e.field,
        label: B(At)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": i.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (u(), m("label", Ch, [
        f("span", null, [
          z(c(B(At)(e.field, e.t)), 1),
          e.required ? (u(), m("b", $h, " *")) : A("", !0)
        ]),
        s.value ? (u(), ue(Qe, { key: 0 }, {
          default: ae(() => [
            ge(f("select", {
              name: e.field,
              "onUpdate:modelValue": y[4] || (y[4] = (V) => a.value = V),
              required: e.required
            }, [
              y[8] || (y[8] = f("option", { value: "" }, "—", -1)),
              (u(!0), m(q, null, se(s.value, (V) => (u(), m("option", { value: V }, c(e.t(o[V] || V, V)), 9, xh))), 256))
            ], 8, Sh), [
              [st, a.value]
            ])
          ]),
          _: 1
        })) : i.value.type === "boolean" ? (u(), ue(Qe, { key: 1 }, {
          default: ae(() => [
            ge(f("select", {
              name: e.field,
              "onUpdate:modelValue": y[5] || (y[5] = (V) => a.value = V),
              required: e.required
            }, [
              y[9] || (y[9] = f("option", { value: "" }, "—", -1)),
              f("option", Ih, c(e.t("بله", "Yes")), 1),
              f("option", Ph, c(e.t("خیر", "No")), 1)
            ], 8, Vh), [
              [st, a.value]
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
          "onUpdate:modelValue": y[6] || (y[6] = (V) => a.value = V),
          required: e.required
        }, null, 8, Th)), [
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
          "onUpdate:modelValue": y[7] || (y[7] = (V) => a.value = V)
        }, null, 8, Ah)), [
          [Uo, a.value]
        ])
      ]));
    };
  }
}, Uh = {
  key: 0,
  role: "alert"
}, Eh = {
  key: 1,
  class: "team"
}, Oh = { class: "op-actions" }, Rh = ["disabled"], Mh = { class: "op-fields" }, Nh = ["disabled"], jh = ["required"], Dh = ["value"], Lh = ["disabled"], qh = { key: 2 }, Fh = { key: 3 }, Bh = ["onClick"], zh = ["disabled", "onClick"], Hh = { key: 4 }, Wh = { class: "op-actions" }, Kh = ["onClick"], Jh = { key: 5 }, Gh = { class: "op-actions" }, is = "/admin/api/team", Xh = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = U(), l = U(), n = U(), a = U(""), i = U(""), s = U(!1);
    async function o(h) {
      if (!s.value) {
        s.value = !0, i.value = "";
        try {
          h && await We(is, "post", h), l.value = n.value = null, a.value = "", t.value = await We(is);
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
    function v(h) {
      n.value = { ...h }, a.value = "", l.value = null;
    }
    async function d(h) {
      await Xt(e.t("این نقش حذف شود؟", "Delete role?")) && o({ role: h, remove: !0 });
    }
    const r = {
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
        i.value ? (u(), m("p", Uh, c(i.value), 1)) : A("", !0),
        t.value ? (u(), m("div", Eh, [
          f("p", null, c(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          f("div", Oh, [
            f("button", {
              onClick: y[0] || (y[0] = (w) => {
                l.value = { name: "", scopes: [] }, n.value = null, a.value = "";
              })
            }, [
              j(De, {
                name: "plus",
                size: 16
              }),
              z(c(e.t("نقش جدید", "New role")), 1)
            ]),
            f("button", {
              disabled: !t.value.roles.length,
              onClick: y[1] || (y[1] = (w) => v({ email: "", roleId: "", active: !0 }))
            }, [
              j(De, {
                name: "plus",
                size: 16
              }),
              z(c(e.t("همکار جدید", "Add staff")), 1)
            ], 8, Rh)
          ]),
          l.value ? (u(), m("form", {
            key: 0,
            onSubmit: y[5] || (y[5] = Ne((w) => o({ role: l.value }), ["prevent"]))
          }, [
            f("label", null, [
              z(c(e.t("نام نقش", "Role name")), 1),
              ge(f("input", {
                required: "",
                "onUpdate:modelValue": y[2] || (y[2] = (w) => l.value.name = w),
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
            f("div", Mh, [
              (u(!0), m(q, null, se(t.value.available, (w) => (u(), ue(fl, {
                class: "check",
                key: w,
                modelValue: l.value.scopes,
                "onUpdate:modelValue": y[3] || (y[3] = (S) => l.value.scopes = S),
                value: w
              }, {
                default: ae(() => [
                  z(c(e.t(
                    (w.endsWith(".read") ? "خواندن " : "نوشتن ") + (r[w.split(".")[0]] || w),
                    w
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (u(!0), m(q, null, se(l.value.scopes.filter((w) => !t.value.available.includes(w)), (w) => (u(), m("small", null, c(w) + " · " + c(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            f("button", {
              disabled: s.value || !l.value.scopes.length
            }, [
              j(De, {
                name: "badge-check",
                size: 16
              }),
              z(c(e.t("ذخیره نقش", "Save role")), 1)
            ], 8, Nh),
            f("button", {
              type: "button",
              class: "link",
              onClick: y[4] || (y[4] = (w) => l.value = null)
            }, c(e.t("لغو", "Cancel")), 1)
          ], 32)) : A("", !0),
          n.value ? (u(), m("form", {
            key: 1,
            onSubmit: y[11] || (y[11] = Ne((w) => o({ member: n.value, password: a.value }), ["prevent"]))
          }, [
            f("label", null, [
              z(c(e.t("ایمیل همکار", "Staff email")), 1),
              ge(f("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": y[6] || (y[6] = (w) => n.value.email = w)
              }, null, 512), [
                [
                  qe,
                  n.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            f("label", null, [
              z(c(e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)")), 1),
              ge(f("input", {
                type: "password",
                name: "staffPassword",
                minlength: "12",
                maxlength: "256",
                autocomplete: "new-password",
                required: !n.value.id,
                "onUpdate:modelValue": y[7] || (y[7] = (w) => a.value = w)
              }, null, 8, jh), [
                [qe, a.value]
              ])
            ]),
            f("label", null, [
              z(c(e.t("نقش", "Role")), 1),
              j(Qe, null, {
                default: ae(() => [
                  ge(f("select", {
                    name: "roleId",
                    "onUpdate:modelValue": y[8] || (y[8] = (w) => n.value.roleId = w),
                    required: ""
                  }, [
                    y[12] || (y[12] = f("option", { value: "" }, "—", -1)),
                    (u(!0), m(q, null, se(t.value.roles, (w) => (u(), m("option", {
                      value: w.id
                    }, c(w.name), 9, Dh))), 256))
                  ], 512), [
                    [st, n.value.roleId]
                  ])
                ]),
                _: 1
              })
            ]),
            j(fl, {
              kind: "switch",
              modelValue: n.value.active,
              "onUpdate:modelValue": y[9] || (y[9] = (w) => n.value.active = w)
            }, {
              default: ae(() => [
                z(c(e.t("دسترسی فعال", "Enabled")), 1)
              ]),
              _: 1
            }, 8, ["modelValue"]),
            f("button", { disabled: s.value }, [
              j(De, {
                name: "badge-check",
                size: 16
              }),
              z(c(e.t("ذخیره همکار", "Save staff")), 1)
            ], 8, Lh),
            f("button", {
              type: "button",
              class: "link",
              onClick: y[10] || (y[10] = (w) => {
                n.value = null, a.value = "";
              })
            }, c(e.t("لغو", "Cancel")), 1)
          ], 32)) : A("", !0),
          !t.value.roles.length && !l.value ? (u(), m("p", qh, c(e.t("برای افزودن همکار، ابتدا یک نقش بسازید و دسترسی‌های آن را مشخص کنید.", "Create a role before adding staff.")), 1)) : A("", !0),
          t.value.roles.length ? (u(), m("h3", Fh, c(e.t("نقش‌ها", "Roles")), 1)) : A("", !0),
          (u(!0), m(q, null, se(t.value.roles, (w) => (u(), m("div", {
            key: w.id,
            class: "op-actions"
          }, [
            f("strong", null, c(w.name), 1),
            f("button", {
              class: "link",
              onClick: (S) => {
                l.value = { ...w, scopes: [...w.scopes] }, n.value = null, a.value = "";
              }
            }, [
              j(De, {
                name: "pencil",
                size: 16
              }),
              z(c(e.t("ویرایش نقش", "Edit role")), 1)
            ], 8, Bh),
            f("button", {
              class: "link",
              disabled: s.value || t.value.members.some((S) => S.roleId === w.id),
              onClick: (S) => d(w)
            }, [
              j(De, {
                name: "trash",
                size: 16
              }),
              z(c(e.t("حذف نقش", "Remove role")), 1)
            ], 8, zh)
          ]))), 128)),
          t.value.members.length ? (u(), m("h3", Hh, c(e.t("همکاران", "Staff")), 1)) : A("", !0),
          (u(!0), m(q, null, se(t.value.members, (w) => {
            var S;
            return u(), m("div", Wh, [
              f("bdi", null, c(w.email), 1),
              z(c((S = t.value.roles.find((V) => V.id === w.roleId)) == null ? void 0 : S.name) + " · " + c(w.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              f("button", {
                class: "link",
                onClick: (V) => v(w)
              }, [
                j(De, {
                  name: "pencil",
                  size: 16
                }),
                z(c(e.t("ویرایش همکار", "Edit staff")), 1)
              ], 8, Kh)
            ]);
          }), 256)),
          (g = t.value.events) != null && g.length ? (u(), m("details", Jh, [
            f("summary", null, c(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (u(!0), m(q, null, se(t.value.events, (w) => {
              var S;
              return u(), m("div", Gh, [
                f("time", null, c(new Date(w.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                f("bdi", null, c(w.actor === "owner" ? e.t("مالک", "Owner") : ((S = t.value.members.find((V) => V.id === w.actor)) == null ? void 0 : S.email) || w.actor), 1),
                f("bdi", null, c(w.operation), 1),
                f("strong", null, c(w.status), 1)
              ]);
            }), 256))
          ])) : A("", !0)
        ])) : A("", !0)
      ], 64);
    };
  }
}, Yh = ["id"], Qh = { key: 0 }, Zh = {
  key: 1,
  class: "session-bar"
}, _h = { class: "list-tools" }, ey = {
  key: 0,
  class: "resource-bar"
}, ty = ["disabled", "aria-label"], ly = { value: "" }, ay = { value: "wallet" }, ny = { value: "checkout" }, iy = {
  key: 1,
  class: "resource-bar"
}, sy = ["value", "disabled", "aria-label"], oy = ["value"], uy = { class: "op-actions" }, ry = ["aria-expanded"], dy = ["disabled"], cy = { class: "op-actions" }, fy = ["data-method"], vy = { class: "action-heading" }, my = { key: 0 }, hy = ["value", "disabled"], yy = ["value"], py = ["disabled"], gy = {
  key: 0,
  class: "wide"
}, by = {
  key: 1,
  class: "wide",
  role: "status"
}, ky = { key: 0 }, wy = { key: 0 }, Cy = { key: 0 }, $y = {
  key: 4,
  class: "dt server-footer"
}, Sy = { class: "dt-foot" }, xy = {
  key: 0,
  class: "page-size"
}, Vy = ["disabled"], Iy = ["value"], Py = { "aria-live": "polite" }, Ty = {
  key: 3,
  class: "op-actions"
}, Ay = ["onClick"], Uy = {
  key: 4,
  role: "status"
}, Ey = ["href"], Oy = {
  key: 10,
  role: "note"
}, Ry = {
  key: 11,
  class: "op-actions"
}, My = ["data-action", "disabled", "onClick"], wn = "/v1/api/Receipt/BasedOnInvoice", Ny = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    var X;
    const t = e, l = t.t, n = Al(), a = Al([]), i = U(""), s = U({}), o = U({}), v = Al(), d = Al(), r = U(!1), h = U(""), y = U(""), g = U(!1), w = U(), S = U(), V = U(), b = document.querySelector("#app").dataset.grants.split(" "), E = b.includes("owner"), R = E || b.includes(t.module + ".write"), x = ee(() => a.value.find((C) => C.key === i.value)), L = new Set((X = document.querySelector("#app").dataset.pages) == null ? void 0 : X.split(/\s+/)), N = ee(() => {
      var C;
      return ((C = x.value) == null ? void 0 : C.path) === "/v1/api/Order/WalletTopUps";
    }), D = ee(() => {
      var C;
      return ((C = x.value) == null ? void 0 : C.key) === "post /v1/api/Invoice" && L.has("customers") && L.has("inventory");
    }), M = U(!1), G = U(!1), K = ee(() => a.value.find((C) => C.path === t.home && C.method === "get") || a.value.find((C) => C.method === "get")), me = ee(() => a.value.filter((C) => C.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|WalletTopUps|Invoice|Receipt|issue|Send)$/.test(C.path))), he = ee(() => a.value.filter((C) => C.method === "get" && (t.module === "referral" ? C.path.endsWith("/search") : C.path.endsWith("/Paged") && (t.module === "catalog" ? ["Item", "Unit", "Price", "Currency", "SaleType", "Stock"] : t.module === "customer" ? ["Customer", "CustomerCategory", "RealCustomer", "LegalCustomer", "Phone", "Address"] : []).includes(C.resource)))), ye = ee(() => he.value.includes(x.value)), de = U(), W = ee(() => {
      var C;
      return ((C = x.value) == null ? void 0 : C.path) === "/v1/api/Receipt" && x.value.method === "post";
    }), _ = ee(() => {
      var C, p;
      return ((C = x.value) == null ? void 0 : C.path) === wn && ((p = de.value) == null ? void 0 : p.id);
    }), H = ee(() => {
      var C, p;
      return Number(((C = o.value) == null ? void 0 : C.discount) || 0) + (((p = o.value) == null ? void 0 : p.drafts) || []).reduce((J, we) => J + Number(we.amount || 0), 0);
    }), I = ee(() => {
      var C;
      return (_.value || W.value) && (!((C = o.value.drafts) != null && C.length) || o.value.drafts.some((p) => {
        var J, we;
        return !((J = p.number) != null && J.trim()) || !((we = p.bankAccountId) != null && we.trim()) || !p.date || !(p.amount > 0);
      }) || !o.value.date || _.value && H.value !== Number(de.value.netPrice) || W.value && !o.value.customerId && !o.value.phoneNumber);
    }), T = {
      "/v1/api/Coupons": { put: "/v1/api/Coupons/{code}" },
      "/referrer-types/search": { put: "/referrer-types/update", post: "/referrer-types/create" }
    };
    function k(C) {
      var we, ke;
      const p = (we = x.value) == null ? void 0 : we.path;
      if (!p || x.value.method !== "get") return;
      const J = ((ke = T[p]) == null ? void 0 : ke[C]) || (ye.value && p.endsWith("/Paged") ? p.replace("/Paged", C === "put" ? "/{id}" : "") : null);
      return a.value.find((Fe) => Fe.method === C && Fe.path === J);
    }
    const $ = ee(() => k("put")), Y = ee(() => k("post"));
    function Oe(C) {
      const p = he.value.find((J) => J.key === C);
      !p || r.value || (M.value = !1, Pe.value = void 0, Te(p), lt());
    }
    function Ae(C, p) {
      Ke();
      const J = Object.values(C.schema.properties || {});
      G.value = C.method !== "get" && !C.binary && C.schema.type !== "array" && J.length + C.params.length <= 5 && !J.some((we) => we.$ref || ["object", "array"].includes(we.type)), Te(C, p);
    }
    const Pe = U();
    function Ke() {
      var C;
      F.value && ((C = x.value) == null ? void 0 : C.method) === "get" && (Pe.value = { key: i.value, params: { ...s.value } });
    }
    async function be() {
      const C = Ee.value;
      try {
        const p = await We("/v1/api/Customer/" + encodeURIComponent(C.id));
        if (Ee.value !== C) return;
        d.value ? d.value = p : v.value = p;
      } catch {
        h.value = l("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function nt() {
      if (r.value) return;
      G.value = M.value = !1;
      const C = Pe.value;
      Pe.value = void 0, C ? (Te(a.value.find((p) => p.key === C.key)), s.value = C.params, lt()) : K.value && (Te(K.value), lt());
    }
    const pe = ee(() => {
      var ke, Fe;
      const C = Ee.value;
      if (!C) return [];
      const p = C.orderId || (t.module === "order" ? C.id : null), J = C.invoiceId || (t.module === "invoice" ? C.id : null), we = C.customerId;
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
          J,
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
          t.module === "customer" && ((Fe = (ke = x.value) == null ? void 0 : ke.resource) != null && Fe.endsWith("Customer")) ? C.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([Ge, , , Le]) => Le && Ge !== t.anchor && document.getElementById(Ge));
    });
    let Q;
    function ie([C, p, J, we]) {
      const ke = document.getElementById(C);
      ke && (location.hash && (location.hash = C), ke.dispatchEvent(
        new CustomEvent("record", { detail: { path: p, key: J, value: we } })
      ), ke.scrollIntoView({ block: "start" }));
    }
    function P() {
      if (!Q || r.value) return;
      const { path: C, key: p, value: J } = Q;
      Q = null;
      const we = a.value.find((ke) => ke.method === "get" && ke.path === C);
      we && (Te(we), s.value[p] = J, lt());
    }
    function O(C) {
      r.value || (Q = C.detail, V.value.open ? P() : V.value.open = !0);
    }
    St(() => V.value.addEventListener("record", O)), qt(() => {
      Q = null;
    });
    const F = ee(() => {
      const C = v.value;
      return Array.isArray(C) ? C : Array.isArray(C == null ? void 0 : C.items) && !C.id && !C.ticket ? C.items : Array.isArray(C == null ? void 0 : C.keys) ? C.keys : null;
    }), ne = U({}), Z = ee(
      () => {
        var C;
        return ((C = F.value) == null ? void 0 : C.map((p, J) => ({
          ...p,
          ...Object.fromEntries(["item", "currency", "saleType", "unit", "category", "city", "province", "country", "primaryUnit", "secondaryUnit"].filter((we) => {
            var ke, Fe;
            return ((ke = p[we]) == null ? void 0 : ke.title) || ((Fe = p[we]) == null ? void 0 : Fe.name);
          }).map((we) => [we, p[we].title || p[we].name])),
          ...t.module === "referral" && p.typeId ? { referralType: ne.value[p.typeId] || "—" } : {},
          _idx: J
        }))) || [];
      }
    ), te = ee(() => {
      const C = Array.from(new Set(Z.value.flatMap((J) => Object.keys(J)))).filter(
        (J) => J !== "_idx" && !(["referral", "customer", "discount", "invoice", "order", "payment", "catalog", "licensing"].includes(t.module) && (/Id$/.test(J) || J === "id")) && !(t.module === "payment" && ["callbackUrl", "returnUrl"].includes(J)) && Z.value.some((we) => we[J] != null && typeof we[J] != "object")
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
      return [...new Set(p.concat(C))].filter((J) => C.includes(J)).map((J) => {
        var we;
        return {
          key: J,
          label: At(J, l),
          width: 150,
          type: typeof ((we = Z.value.find((ke) => ke[J] != null)) == null ? void 0 : we[J]) == "number" ? "number" : "text",
          format: (ke) => ke == null || ke === "" ? "—" : t.module === "licensing" && J === "status" ? l({ Active: "فعال", Suspended: "معلق", Revoked: "باطل‌شده", Expired: "منقضی" }[ke] || ke, ke) : t.module === "payment" && J === "provider" ? { 1: l("سپ", "SEP"), 2: l("ایران تراکنش", "Iran Tarakonesh") }[ke] || ke : t.module === "payment" && J === "status" ? [null, l("ایجادشده", "Created"), l("در انتظار", "Pending"), l("موفق", "Succeeded"), l("ناموفق", "Failed"), l("لغوشده", "Cancelled"), l("منقضی", "Expired")][ke] || ke : J === "customerType" && [1, 2].includes(Number(ke)) ? Number(ke) === 1 ? l("حقیقی", "Individual") : l("حقوقی", "Company") : typeof ke == "boolean" ? ke ? l("بله", "Yes") : l("خیر", "No") : /At(Utc)?$/.test(J) && typeof ke == "string" && Number.isFinite(Date.parse(ke)) ? new Date(ke).toLocaleString(l("fa-IR", "en"), { dateStyle: "short", timeStyle: "short" }) : t.module === "referral" && J === "status" && ["settled", "accrued", "cancelled"].includes(ke) ? l({ settled: "تسویه‌شده", accrued: "در انتظار تسویه", cancelled: "لغوشده" }[ke], ke) : t.module === "referral" && J === "status" && [1, 2].includes(ke) ? ke === 1 ? l("فعال", "Active") : l("معلق", "Suspended") : ke
        };
      });
    }), ce = ee(() => {
      var C, p, J;
      return ((J = (p = (C = n.value) == null ? void 0 : C.servers) == null ? void 0 : p[0]) == null ? void 0 : J.url) || "";
    }), re = ee(
      () => a.value.filter(
        (C) => {
          var p, J, we, ke, Fe, Ge, Le, je, rt, Mt;
          return C.path === wn && ((p = x.value) == null ? void 0 : p.resource) === "Invoice" && x.value.method === "get" && ((J = Ee.value) == null ? void 0 : J.id) && !Ee.value.isPaid && Ee.value.netPrice > 0 || C.resource === ((we = x.value) == null ? void 0 : we.resource) && C !== x.value && (C.path.includes("{") || C.params.some((Ce) => Ce.name === "id") || ((ke = C.schema.properties) == null ? void 0 : ke.id) || ((Fe = C.schema.properties) == null ? void 0 : Fe.paymentId)) && !(t.module === "order" && C.path.endsWith((Ge = Ee.value) != null && Ge.closed ? "/Close" : "/Unclose")) && !(t.module === "licensing" && ((Le = Ee.value) == null ? void 0 : Le.status) === "Revoked" && C.method !== "get") && !(t.module === "licensing" && (C.path.endsWith("/resume") && ((je = Ee.value) == null ? void 0 : je.status) !== "Suspended" || C.path.endsWith("/suspend") && ((rt = Ee.value) == null ? void 0 : rt.status) !== "Active")) && !(C.path.startsWith("/attributions/") && ((Mt = Ee.value) == null ? void 0 : Mt.status) !== "accrued") && !C.path.endsWith("/upload") && !C.path.endsWith("/download");
        }
      )
    ), oe = U(!1), le = U({}), xe = ee(() => {
      var C;
      return ((C = x.value) == null ? void 0 : C.method) === "get" ? x.value.params.filter((p) => p.in === "query" && !["pageSize", "pageNumber", "purpose"].includes(p.name)) : [];
    }), fe = ee(() => xe.value.filter((C) => s.value[C.name] != null && s.value[C.name] !== ""));
    function Ve(C = !1) {
      const p = { ...s.value };
      for (const { name: J } of xe.value) p[J] = C ? void 0 : le.value[J];
      Ue.value && (p.pageNumber = 1), s.value = p, oe.value = !1, lt();
    }
    const $e = ee(() => Number(s.value.pageNumber) || 1), Ue = ee(
      () => {
        var C;
        return (C = x.value) == null ? void 0 : C.params.some((p) => p.name === "pageNumber");
      }
    ), ze = ee(
      () => {
        var C, p, J;
        return ((C = v.value) == null ? void 0 : C.hasNext) ?? (((p = v.value) == null ? void 0 : p.totalCount) != null ? $e.value * (v.value.pageSize || s.value.pageSize || 20) < v.value.totalCount : ((J = F.value) == null ? void 0 : J.length) >= (s.value.pageSize || 20));
      }
    );
    function Te(C, p) {
      var J, we, ke, Fe, Ge;
      if (C) {
        de.value = p, i.value = C.key, s.value = t.module === "payment" && C === K.value ? { purpose: "" } : {}, o.value = C.schema.type === "array" ? [] : {}, v.value = d.value = S.value = w.value = void 0, h.value = y.value = "";
        for (const Le of C.params) {
          const je = (p == null ? void 0 : p[Le.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local", includeInactive: t.module === "catalog" ? !0 : void 0 }[Le.name];
          je != null && (s.value[Le.name] = je);
        }
        if (W.value) {
          const Le = /* @__PURE__ */ new Date(), je = new Date(Le.getTime() - Le.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
          o.value = { date: je, idempotencyKey: crypto.randomUUID(), drafts: [{ date: je }] };
        }
        if ((J = C.schema.properties) != null && J.tenantId && (o.value.tenantId = "local"), p) {
          if (C.method === "put" && !C.path.endsWith("/Status") || C.path === "/licenses/amend")
            for (const Le in C.schema.properties)
              p[Le] != null && (o.value[Le] = JSON.parse(JSON.stringify(p[Le])));
          if (C.method === "put") for (const Le of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit", "currency", "saleType", "item", "unit", "customer"])
            (we = C.schema.properties) != null && we[Le + "Id"] && ((ke = p[Le]) != null && ke.id) && (o.value[Le + "Id"] = p[Le].id);
          if ((Fe = C.schema.properties) != null && Fe.id && (o.value.id = p.id), C.path === wn) {
            const Le = /* @__PURE__ */ new Date(), je = new Date(Le.getTime() - Le.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
            o.value = { invoiceId: p.id, date: je, discount: 0, drafts: [{ date: je, amount: p.netPrice }] };
          }
          (Ge = C.schema.properties) != null && Ge.paymentId && (o.value.paymentId = p.id), C.path === "/tickets/reply" && (S.value = p.id), C.method === "get" && C.params.every((Le) => !Le.required || s.value[Le.name]) && lt(), V.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function dt(C) {
      if (g.value = C.target.open, !g.value) {
        Pe.value = void 0, G.value = M.value = !1, d.value = v.value = void 0, w.value = null, s.value = {}, o.value = {};
        return;
      }
      if (r.value) return;
      if (!n.value)
        try {
          n.value = await We("/admin/docs/" + t.module + "/openapi.json"), a.value = Ud(n.value, t.module, l, R, E, t.anchor);
        } catch {
          h.value = l(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (Q) {
        P();
        return;
      }
      const p = a.value.find((J) => J.path === t.home && J.method === "get") || a.value.find((J) => J.method === "get");
      Te(p), p && await lt();
    }
    function He(C) {
      let p = C.path;
      const J = new URLSearchParams();
      for (const we of C.params) {
        const ke = s.value[we.name];
        if (we.in === "path") {
          if (!ke || [".", ".."].includes(ke) || /[/?#\\]/.test(ke))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          p = p.replace("{" + we.name + "}", encodeURIComponent(ke));
        } else ke != null && ke !== "" && J.set(we.name, ke);
      }
      return C.path === "/tickets/search" && J.set("preview", "1"), ce.value + p + (J.size ? "?" + J : "");
    }
    async function lt() {
      var p, J, we, ke, Fe;
      if (r.value) return;
      const C = x.value;
      if (!I.value) {
        if (C.binary && !w.value) {
          h.value = l("فایل را انتخاب کنید.", "Choose a file.");
          return;
        }
        if (!(C.method !== "get" && !await Xt(
          [
            C.title,
            N.value ? o.value.phoneNumber : ((p = de.value) == null ? void 0 : p.serialNumber) || ((J = de.value) == null ? void 0 : J.number) || ((we = de.value) == null ? void 0 : we.code) || s.value.id || o.value.id || o.value.paymentId || o.value.code,
            C.path === "/licenses/renew" && !o.value.expiresAtUtc ? l("با تاریخ خالی مجوز بدون انقضا خواهد بود.", "An empty date removes expiry.") : "",
            C.path.startsWith("/attributions/") && de.value ? l("کمیسیون", "Commission") + " " + Number(de.value.commission).toLocaleString(l("fa", "en")) + " " + (o.value.settlementRef || "") : "",
            W.value ? H.value.toLocaleString(l("fa", "en")) : "",
            _.value ? l("با ثبت رسید، فاکتور تسویه می‌شود.", "This receipt settles the invoice.") : "",
            o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
            l("تغییر ثبت شود؟", "Apply this change?")
          ].filter(Boolean).join(" · "),
          C.method === "delete"
        ))) {
          r.value = !0, h.value = y.value = "", v.value = d.value = void 0;
          try {
            let Ge = qa(o.value);
            C.binary && (Ge = w.value), C.path === "/tickets/reply" && ((ke = w.value) != null && ke.length) && (Ge.attachments = await fv(ce.value, Ge.id, w.value));
            const Le = await We(
              He(C),
              C.method,
              C.method === "get" ? void 0 : Ge
            );
            if (!g.value) return;
            if (v.value = Le, t.module === "referral" && C.path === "/referrers/search" && We(ce.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((je) => {
              ne.value = Object.fromEntries(((je == null ? void 0 : je.items) || []).map((rt) => [rt.id, rt.name]));
            }).catch(() => {
            }), C.method !== "get")
              if (G.value = !1, y.value = l("عملیات انجام شد.", "Saved."), Pe.value && a.value.some((je) => je.key === Pe.value.key && (he.value.includes(je) || T[je.path]) && je.resource === C.resource) && ["put", "post"].includes(C.method)) {
                const je = Pe.value;
                Pe.value = void 0, M.value = !1, Te(a.value.find((rt) => rt.key === je.key)), s.value = je.params, v.value = await We(He(x.value)), y.value = l("تغییر ثبت شد.", "Saved.");
              } else if (W.value) {
                Te(K.value);
                try {
                  v.value = await We(He(K.value)), y.value = l("رسید مستقل ثبت شد.", "Standalone receipt saved.");
                } catch {
                  h.value = l("رسید ثبت شد. فهرست را دوباره باز کنید.", "Receipt saved. Reopen the list.");
                }
              } else if (_.value) {
                const je = de.value.id, rt = a.value.find((Mt) => Mt.method === "get" && Mt.path === "/v1/api/Invoice/{id}");
                if (rt) {
                  Te(rt), s.value.id = je;
                  try {
                    v.value = await We(He(rt)), y.value = l("رسید ثبت شد.", "Receipt recorded.");
                  } catch {
                    h.value = l("رسید ثبت شد. فاکتور را دوباره باز کنید.", "Receipt saved. Reopen the invoice.");
                  }
                }
              } else if ((Fe = de.value) != null && Fe.id && (t.module === "order" && C.path.startsWith("/v1/api/Order/{id}") && C.method !== "delete" || t.module === "licensing" && C.path.startsWith("/licenses/"))) {
                const je = de.value.id, rt = a.value.find((Mt) => Mt.method === "get" && Mt.path === (t.module === "order" ? "/v1/api/Order/{id}" : "/licenses/find"));
                if (rt) {
                  Te(rt), s.value.id = je;
                  try {
                    v.value = await We(He(rt)), y.value = l("تغییر ثبت شد.", "Saved.");
                  } catch {
                    h.value = l("تغییر ثبت شد. فهرست را دوباره باز کنید.", "Saved. Reopen the list.");
                  }
                }
              } else if ((["/v1/api/Invoice", "/v1/api/Invoice/BasedOnQuotation", "/v1/api/Invoice/BasedOnOrder"].includes(C.path) || N.value) && (Le != null && Le.id)) {
                const je = a.value.find((rt) => rt.method === "get" && rt.path === (N.value ? "/v1/api/Order/{id}" : "/v1/api/Invoice/{id}"));
                if (je) {
                  Te(je), s.value.id = Le.id;
                  try {
                    v.value = await We(He(je));
                  } catch {
                    h.value = l("سند ثبت شد. نمایش سند ممکن نشد. فهرست را باز کنید.", "Document saved. Open the list to retry viewing it.");
                  }
                }
              } else C.path === "/tickets/reply" ? (Te(a.value.find((je) => je.path === "/tickets/find")), s.value.id = Ge.id, v.value = await We(He(x.value))) : Le || (Te(
                a.value.find((je) => je.path === t.home && je.method === "get") || a.value.find((je) => je.method === "get")
              ), v.value = await We(He(x.value)), y.value = l("تغییر ثبت شد.", "Saved."));
          } catch (Ge) {
            h.value = {
              401: l("دوباره وارد شوید.", "Please sign in again."),
              403: l("اجازه این عملیات را ندارید.", "Access denied."),
              404: l("موردی پیدا نشد.", "Not found."),
              409: l("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
            }[Ge.status] || Ge.message || l("درخواست انجام نشد.", "Request failed.");
          } finally {
            r.value = !1;
          }
        }
      }
    }
    function ot(C) {
      s.value.pageNumber = $e.value + C, lt();
    }
    function Vt(C) {
      Ke(), d.value = F.value[C._idx];
      const p = re.value.find(
        (J) => J.method === "get" && (J.path.endsWith("/{id}") || J.path.endsWith("/find"))
      );
      p && d.value.id && Te(p, d.value);
    }
    const Ft = ee(() => x.value && (x.value !== K.value && !ye.value || !!d.value)), Ee = ee(
      () => {
        var C, p, J;
        return d.value || ((C = v.value) == null ? void 0 : C.ticket) || ((p = v.value) != null && p.id || (J = v.value) != null && J.code ? v.value : null);
      }
    );
    return (C, p) => {
      var J, we, ke, Fe, Ge, Le, je, rt, Mt;
      return u(), m("details", {
        ref_key: "root",
        ref: V,
        class: "op",
        id: e.anchor,
        onToggle: Ne(dt, ["self"])
      }, [
        f("summary", null, [
          z(c(e.title) + " ", 1),
          B(R) ? A("", !0) : (u(), m("small", Qh, c(B(l)("فقط خواندن", "Read only")), 1)),
          Ft.value ? (u(), ue(Ze, {
            key: 1,
            class: "return-list",
            "icon-label": B(l)("بازگشت به فهرست", "Back to list"),
            disabled: r.value,
            onClick: Ne(nt, ["stop", "prevent"])
          }, {
            default: ae(() => [
              j(De, { name: "chevron-left" })
            ]),
            _: 1
          }, 8, ["icon-label", "disabled"])) : A("", !0)
        ]),
        g.value ? (u(), m(q, { key: 0 }, [
          e.module === "identity" ? (u(), ue(Xh, {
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
          e.module === "identity" && x.value === K.value && !M.value ? (u(), m("div", Zh, [
            f("span", null, c(B(l)("نشست‌های فعال مالک", "Active owner sessions")) + " · " + c(((J = v.value) == null ? void 0 : J.activeSessions) ?? "–"), 1),
            B(R) && ((we = v.value) == null ? void 0 : we.activeSessions) > 1 ? (u(), m("button", {
              key: 0,
              onClick: p[2] || (p[2] = (Ce) => Ae(a.value.find((Me) => Me.path === "/admin/api/sessions/others")))
            }, [
              j(De, { name: "log-out" }),
              z(c(B(l)("خروج سایر نشست‌ها", "End other sessions")), 1)
            ])) : A("", !0)
          ])) : A("", !0),
          x.value ? (u(), m(q, { key: 2 }, [
            f("div", _h, [
              e.module === "payment" && x.value === K.value && !d.value ? (u(), m("div", ey, [
                j(Qe, null, {
                  default: ae(() => [
                    ge(f("select", {
                      "onUpdate:modelValue": p[3] || (p[3] = (Ce) => s.value.purpose = Ce),
                      disabled: r.value,
                      "aria-label": B(l)("نوع پرداخت", "Payment purpose"),
                      onChange: p[4] || (p[4] = (Ce) => ot(1 - $e.value))
                    }, [
                      f("option", ly, c(B(l)("همهٔ پرداخت‌ها", "All payments")), 1),
                      f("option", ay, c(B(l)("شارژ کیف پول", "Wallet top-ups")), 1),
                      f("option", ny, c(B(l)("خرید", "Checkout")), 1)
                    ], 40, ty), [
                      [st, s.value.purpose]
                    ])
                  ]),
                  _: 1
                })
              ])) : A("", !0),
              ye.value && !d.value ? (u(), m("div", iy, [
                j(Qe, null, {
                  default: ae(() => [
                    f("select", {
                      class: "resource-list",
                      value: i.value,
                      disabled: r.value,
                      "aria-label": B(l)("نوع فهرست", "List type"),
                      onChange: p[5] || (p[5] = (Ce) => Oe(Ce.target.value))
                    }, [
                      (u(!0), m(q, null, se(he.value, (Ce) => (u(), m("option", {
                        key: Ce.key,
                        value: Ce.key
                      }, c(Ce.title), 9, oy))), 128))
                    ], 40, sy)
                  ]),
                  _: 1
                }),
                Y.value && !me.value.includes(Y.value) ? (u(), ue(Ze, {
                  key: 0,
                  class: "add-action",
                  disabled: r.value,
                  onClick: p[6] || (p[6] = (Ce) => Ae(Y.value))
                }, {
                  default: ae(() => [
                    j(De, { name: "plus" }),
                    z(c(Y.value.title), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"])) : A("", !0)
              ])) : A("", !0),
              f("div", uy, [
                Ft.value ? A("", !0) : (u(), m(q, { key: 0 }, [
                  (u(!0), m(q, null, se(ye.value && x.value !== K.value ? me.value.filter((Ce) => Ce === Y.value) : me.value, (Ce) => (u(), ue(Ze, {
                    class: "add-action",
                    key: Ce.key,
                    disabled: r.value,
                    onClick: (Me) => Ae(Ce)
                  }, {
                    default: ae(() => [
                      j(De, {
                        name: "plus",
                        size: 16
                      }),
                      z(c(Ce.title), 1)
                    ]),
                    _: 2
                  }, 1032, ["disabled", "onClick"]))), 128)),
                  f("button", {
                    type: "button",
                    class: "link advanced",
                    "aria-expanded": M.value,
                    onClick: p[7] || (p[7] = (Ce) => M.value = !M.value)
                  }, c(B(l)("عملیات پیشرفته", "Advanced actions")), 9, ry)
                ], 64))
              ]),
              !Ft.value && !M.value && xe.value.length ? (u(), m("button", {
                key: 2,
                class: "server-filter",
                disabled: r.value,
                onClick: p[8] || (p[8] = (Ce) => {
                  le.value = { ...s.value }, oe.value = !0;
                })
              }, [
                j(De, { name: "funnel" }),
                z(c(B(l)("فیلتر", "Filter")) + " " + c(fe.value.length || ""), 1)
              ], 8, dy)) : A("", !0)
            ]),
            oe.value ? (u(), ue(Lt, {
              key: 0,
              modelValue: oe.value,
              "onUpdate:modelValue": p[11] || (p[11] = (Ce) => oe.value = Ce),
              drawer: "",
              title: B(l)("فیلتر همهٔ صفحات", "Filter all pages")
            }, {
              default: ae(() => [
                f("form", {
                  class: "server-query",
                  onSubmit: p[10] || (p[10] = Ne((Ce) => Ve(), ["prevent"]))
                }, [
                  (u(!0), m(q, null, se(xe.value, (Ce) => (u(), ue(ka, {
                    key: Ce.name,
                    schema: Ce.schema,
                    doc: n.value,
                    field: Ce.name,
                    modelValue: le.value[Ce.name],
                    "onUpdate:modelValue": (Me) => le.value[Ce.name] = Me,
                    path: x.value.path,
                    t: B(l)
                  }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]))), 128)),
                  f("div", cy, [
                    j(Ze, { type: "submit" }, {
                      default: ae(() => [
                        z(c(B(l)("اعمال فیلتر", "Apply")), 1)
                      ]),
                      _: 1
                    }),
                    f("button", {
                      type: "button",
                      class: "link",
                      onClick: p[9] || (p[9] = (Ce) => Ve(!0))
                    }, c(B(l)("پاک کردن", "Clear")), 1)
                  ])
                ], 32)
              ]),
              _: 1
            }, 8, ["modelValue", "title"])) : A("", !0),
            (u(), ue(lo(G.value ? Lt : "div"), dl(G.value ? { modelValue: !0, title: x.value.title } : {}, {
              "onUpdate:modelValue": p[17] || (p[17] = (Ce) => {
                Ce || nt();
              })
            }), {
              default: ae(() => {
                var Ce;
                return [
                  G.value && h.value ? (u(), ue(B(Vl), {
                    key: 0,
                    tone: "danger"
                  }, {
                    default: ae(() => [
                      z(c(h.value), 1)
                    ]),
                    _: 1
                  })) : A("", !0),
                  ge(f("form", {
                    class: "action-form",
                    "data-method": x.value.method,
                    onSubmit: Ne(lt, ["prevent"])
                  }, [
                    f("div", vy, [
                      f("strong", null, [
                        z(c(x.value.title) + " ", 1),
                        de.value ? (u(), m("bdi", my, c(de.value.serialNumber || de.value.number || de.value.code || de.value.title || de.value.name), 1)) : A("", !0)
                      ]),
                      f("span", null, c(x.value.method === "get" ? B(l)("مشاهده", "Read") : x.value.method === "delete" ? B(l)("حذف", "Delete") : x.value.method === "post" ? B(l)("ثبت یا اجرا", "Submit") : B(l)("ویرایش", "Edit")), 1)
                    ]),
                    ge(f("label", null, [
                      z(c(B(l)("عملیات", "Action")), 1),
                      j(Qe, null, {
                        default: ae(() => [
                          f("select", {
                            value: i.value,
                            disabled: r.value,
                            onChange: p[12] || (p[12] = (Me) => Te(a.value.find((pt) => pt.key === Me.target.value)))
                          }, [
                            (u(!0), m(q, null, se(a.value, (Me) => (u(), m("option", {
                              key: Me.key,
                              value: Me.key
                            }, c(Me.title), 9, yy))), 128))
                          ], 40, hy)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [$l, M.value || !G.value && !F.value && x.value === K.value]
                    ]),
                    (u(), m("fieldset", {
                      key: i.value,
                      disabled: r.value,
                      class: "op-fields"
                    }, [
                      (u(!0), m(q, null, se(x.value.params.filter((Me) => !(de.value && Me.in === "path") && (!Ue.value || !["pageNumber", "pageSize"].includes(Me.name))), (Me) => (u(), ue(ka, {
                        key: Me.name,
                        schema: Me.schema,
                        doc: n.value,
                        field: Me.name,
                        modelValue: s.value[Me.name],
                        "onUpdate:modelValue": (pt) => s.value[Me.name] = pt,
                        required: Me.required,
                        path: x.value.path,
                        t: B(l)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                      W.value ? (u(), m("p", gy, c(B(l)("مشتری یا شمارهٔ همراه او را وارد کنید. جمع واریزها و تخفیف", "Enter a customer or mobile. Payments plus discount")) + " · " + c(H.value.toLocaleString(B(l)("fa", "en"))), 1)) : A("", !0),
                      _.value ? (u(), m("p", by, [
                        z(c(B(l)("مبلغ فاکتور", "Invoice total")) + " " + c(Number(de.value.netPrice).toLocaleString(B(l)("fa", "en"))) + " · " + c(B(l)("جمع واریزها و تخفیف", "Payments plus discount")) + " " + c(H.value.toLocaleString(B(l)("fa", "en"))) + " ", 1),
                        I.value ? (u(), m("span", ky, c(B(l)("مشخصات واریز را کامل کنید. جمع باید برابر مبلغ فاکتور باشد.", "Complete the deposits and match the invoice total.")), 1)) : A("", !0)
                      ])) : A("", !0),
                      N.value ? (u(), ue(bv, {
                        key: 2,
                        modelValue: o.value,
                        "onUpdate:modelValue": p[13] || (p[13] = (Me) => o.value = Me),
                        t: B(l)
                      }, null, 8, ["modelValue", "t"])) : A("", !0),
                      D.value ? (u(), ue(Rv, {
                        key: 3,
                        modelValue: o.value,
                        "onUpdate:modelValue": p[14] || (p[14] = (Me) => o.value = Me),
                        t: B(l)
                      }, null, 8, ["modelValue", "t"])) : A("", !0),
                      (u(!0), m(q, null, se(D.value || N.value ? {} : _.value ? Object.fromEntries(Object.entries(x.value.schema.properties).filter(([Me]) => ["drafts", "date", "description", "discount"].includes(Me))) : x.value.schema.properties, (Me, pt) => {
                        var pi;
                        return ge((u(), ue(ka, {
                          key: "b" + pt,
                          schema: Me,
                          doc: n.value,
                          field: pt,
                          customer: x.value.schema.properties.customerId ? o.value.customerId || "" : void 0,
                          modelValue: o.value[pt],
                          "onUpdate:modelValue": (Bo) => o.value[pt] = Bo,
                          required: (pi = x.value.schema.required) == null ? void 0 : pi.includes(pt),
                          path: x.value.path,
                          t: B(l)
                        }, null, 8, ["schema", "doc", "field", "customer", "modelValue", "onUpdate:modelValue", "required", "path", "t"])), [
                          [$l, !(W.value && ["idempotencyKey", "invoiceId"].includes(pt)) && !(de.value && pt === "id" && ["licensing", "referral"].includes(e.module)) && !(Pe.value && x.value.method === "put" && (e.module === "referral" && pt === "id" || e.module === "discount" && pt === "code")) && (x.value.path !== "/tickets/reply" || !["attachment", "attachments"].includes(pt))]
                        ]);
                      }), 128)),
                      x.value.schema.type === "array" ? (u(), ue(ka, {
                        key: 4,
                        schema: x.value.schema,
                        doc: n.value,
                        field: "items",
                        modelValue: o.value,
                        "onUpdate:modelValue": p[15] || (p[15] = (Me) => o.value = Me),
                        path: x.value.path,
                        t: B(l)
                      }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : A("", !0),
                      x.value.binary || x.value.path === "/tickets/reply" ? (u(), ue(vi, {
                        key: 5,
                        modelValue: w.value,
                        "onUpdate:modelValue": p[16] || (p[16] = (Me) => w.value = Me),
                        max: x.value.path === "/tickets/reply" ? 5 : 1,
                        limit: x.value.path === "/tickets/reply" ? 8388608 : void 0,
                        label: B(l)("پیوست خصوصی", "Private attachment"),
                        disabled: r.value
                      }, null, 8, ["modelValue", "max", "limit", "label", "disabled"])) : A("", !0)
                    ], 8, py)),
                    x.value.method !== "get" ? (u(), m("small", wy, c(B(l)(
                      "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                      "Amounts in IRR. Review before submitting."
                    )), 1)) : A("", !0),
                    j(Ze, {
                      disabled: I.value || (N.value ? !o.value.userId : D.value && (!((Ce = o.value.items) != null && Ce.length) || o.value.items.some((Me) => Me.netPrice < 0 || !Me.itemId) || !Number.isSafeInteger(Math.trunc(o.value.netPrice)))),
                      class: "execute",
                      type: "submit",
                      tone: x.value.method === "delete" ? "danger" : "primary",
                      busy: r.value
                    }, {
                      default: ae(() => [
                        z(c(r.value ? B(l)("در حال اجرا…", "Working…") : x.value.title), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled", "tone", "busy"])
                  ], 40, fy), [
                    [$l, M.value || e.module !== "identity" && (x.value.method !== "get" || !Ee.value) && (x.value !== K.value && !ye.value || !F.value && !r.value)]
                  ])
                ];
              }),
              _: 1
            }, 16)),
            e.module === "ticketing" && x.value === K.value && F.value && !M.value ? (u(), ue(Ym, {
              key: 1,
              initial: v.value,
              base: ce.value,
              t: B(l),
              write: B(R)
            }, null, 8, ["initial", "base", "t", "write"])) : F.value && !d.value ? (u(), m(q, { key: 2 }, [
              Ue.value && F.value.length ? (u(), m("small", Cy, c(B(l)("جست‌وجو و مرتب‌سازی در صفحهٔ فعلی", "Search and sort this page.")), 1)) : A("", !0),
              te.value.length ? (u(), ue(Il, {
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
                actions: ae(({ row: Ce }) => [
                  $.value ? (u(), ue($t, {
                    key: 0,
                    icon: "pencil",
                    label: B(l)("ویرایش", "Edit"),
                    disabled: r.value,
                    onClick: (Me) => Ae($.value, F.value[Ce._idx])
                  }, null, 8, ["label", "disabled", "onClick"])) : A("", !0),
                  j($t, {
                    icon: "eye",
                    label: B(l)("جزئیات", "Details"),
                    disabled: r.value,
                    onClick: (Me) => Vt(Ce)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : F.value.length ? (u(), ue(qn, {
                key: 2,
                value: F.value,
                t: B(l)
              }, null, 8, ["value", "t"])) : (u(), ue(B(ci), {
                key: 3,
                title: B(l)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              Ue.value ? (u(), m("div", $y, [
                f("div", Sy, [
                  x.value.params.some((Ce) => Ce.name === "pageSize") ? (u(), m("label", xy, [
                    z(c(B(l)("ردیف", "Rows")) + " ", 1),
                    j(Qe, null, {
                      default: ae(() => [
                        ge(f("select", {
                          "onUpdate:modelValue": p[18] || (p[18] = (Ce) => s.value.pageSize = Ce),
                          disabled: r.value,
                          onChange: p[19] || (p[19] = (Ce) => ot(1 - $e.value))
                        }, [
                          (u(), m(q, null, se([10, 20, 50, 100], (Ce) => f("option", {
                            key: Ce,
                            value: Ce
                          }, c(Ce.toLocaleString(B(l)("fa", "en"))), 9, Iy)), 64))
                        ], 40, Vy), [
                          [
                            st,
                            s.value.pageSize,
                            void 0,
                            { number: !0 }
                          ]
                        ])
                      ]),
                      _: 1
                    })
                  ])) : A("", !0),
                  f("span", Py, c(B(l)("صفحهٔ ", "Page ")) + c($e.value.toLocaleString(B(l)("fa", "en"))), 1),
                  $e.value > 1 || ze.value ? (u(), ue(B(va), {
                    key: 1,
                    "model-value": $e.value,
                    locale: B(l)("fa", "en"),
                    total: Math.max($e.value + +!!ze.value, Math.ceil((((ke = v.value) == null ? void 0 : ke.totalCount) || 0) / (s.value.pageSize || 20))),
                    "onUpdate:modelValue": p[20] || (p[20] = (Ce) => !r.value && ot(Ce - $e.value))
                  }, null, 8, ["model-value", "locale", "total"])) : A("", !0)
                ])
              ])) : A("", !0)
            ], 64)) : A("", !0),
            pe.value.length ? (u(), m("div", Ty, [
              (u(!0), m(q, null, se(pe.value, (Ce) => (u(), m("button", {
                class: "link",
                onClick: (Me) => ie(Ce)
              }, c(Ce[4]), 9, Ay))), 256))
            ])) : A("", !0),
            (Fe = v.value) != null && Fe.token || (Ge = v.value) != null && Ge.activationKey ? (u(), m("p", Uy, c(B(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : A("", !0),
            e.module === "customer" && ((Le = Ee.value) != null && Le.id) && ((je = x.value.resource) != null && je.endsWith("Customer")) && x.value.method === "get" ? (u(), ue(ih, {
              key: Ee.value.id,
              customer: Ee.value,
              write: B(R),
              t: B(l),
              onReload: be
            }, null, 8, ["customer", "write", "t"])) : A("", !0),
            Ee.value && x.value.method === "get" && (["order", "invoice"].includes(e.module) && Array.isArray(Ee.value.items) || e.module === "payment" && Ee.value.amount != null) ? (u(), ue(_v, {
              key: 6,
              record: Ee.value,
              module: e.module,
              t: B(l)
            }, null, 8, ["record", "module", "t"])) : Ee.value && ["customer", "referral", "discount"].includes(e.module) ? (u(), ue(om, {
              key: 7,
              record: Ee.value,
              types: ne.value,
              module: e.module,
              t: B(l)
            }, null, 8, ["record", "types", "module", "t"])) : (e.module !== "identity" || M.value) && (d.value != null || !F.value && v.value != null) ? (u(), ue(qn, {
              key: 8,
              value: d.value ?? v.value,
              t: B(l)
            }, null, 8, ["value", "t"])) : A("", !0),
            (rt = v.value) != null && rt.ticket ? (u(!0), m(q, { key: 9 }, se(v.value.messages, (Ce) => (u(), m(q, null, [
              (u(!0), m(q, null, se(B(Mo)(Ce), (Me, pt) => (u(), m("a", {
                key: Me,
                href: ce.value + "/tickets/download?id=" + encodeURIComponent(v.value.ticket.id) + "&file=" + encodeURIComponent(Me.slice(6)),
                download: ""
              }, c(B(l)("دریافت پیوست", "Download attachment")) + " · " + c(Ce.authorName) + " · " + c(pt + 1), 9, Ey))), 128))
            ], 64))), 256)) : A("", !0),
            e.module === "payment" && ((Mt = Ee.value) == null ? void 0 : Mt.status) === 3 && B(R) ? (u(), m("p", Oy, c(B(l)("برای استرداد، مرجع پرداخت و مبلغ را با پنل درگاه سپ تطبیق دهید و بازپرداخت را همان‌جا انجام دهید. استرداد خودکار در دسترس نیست.", "Verify the reference and amount in the SEP dashboard and issue the refund there. Automatic refunds are unavailable.")), 1)) : A("", !0),
            Ee.value ? (u(), m("div", Ry, [
              (u(!0), m(q, null, se(re.value, (Ce) => (u(), m("button", {
                "data-action": Ce.key,
                key: Ce.key,
                disabled: r.value,
                onClick: (Me) => Ae(Ce, Ee.value)
              }, c(Ce.title), 9, My))), 128))
            ])) : A("", !0)
          ], 64)) : A("", !0)
        ], 64)) : A("", !0)
      ], 40, Yh);
    };
  }
};
function xt(e, t, l, n, a) {
  return (i) => () => ve(Ny, { module: e, anchor: t, title: i(l, n), home: a, t: i });
}
const jy = xt("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), Dy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: jy
}, Symbol.toStringTag, { value: "Module" })), Ly = ["id"], qy = { class: "place-actions" }, Fy = { key: 1 }, By = { key: 1 }, mi = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], l = U([]), n = U([]), a = U(!1), i = U(""), s = U(""), o = U({}), v = U(!1), d = U(!1), r = ee(() => l.value.map(ns)), h = ee(() => t[e.depth]), y = ee(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...h.value.code ? [{ key: h.value.code, label: h.value.caption, width: 140 }] : []]);
    async function g(E, R = "GET", x) {
      const L = await fetch("/v1/api/" + E, { method: R, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: x && JSON.stringify(x) });
      if (!L.ok) throw Error(L.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return R === "GET" ? L.json() : null;
    }
    let w;
    async function S() {
      w == null || w.abort();
      const E = w = new AbortController(), R = e.depth;
      a.value = !0, i.value = "";
      try {
        const [x, L] = await Promise.all([Fn(t[R].api, E.signal), R ? Fn(t[R - 1].api, E.signal) : []]);
        if (E.signal.aborted) return;
        n.value = x.map((N) => ({ ...N, parent: ns(N.province || N.country || {}).label })), l.value = L;
      } catch {
        E.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        E === w && (a.value = !1);
      }
    }
    function V(E = {}, R = !1) {
      var x, L;
      i.value = s.value = "", o.value = { ...E, parentId: ((x = E.province) == null ? void 0 : x.id) || ((L = E.country) == null ? void 0 : L.id) }, d.value = R, v.value = !0;
    }
    async function b() {
      var M, G;
      if (a.value) return;
      const { id: E, name: R } = o.value;
      if (!(R != null && R.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: x, code: L } = h.value, N = l.value.find((K) => K.id === o.value.parentId);
      if (e.depth && !N && !d.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const D = { name: R.trim(), countryId: e.depth === 1 ? N == null ? void 0 : N.id : (M = N == null ? void 0 : N.country) == null ? void 0 : M.id, provinceId: e.depth === 2 ? N == null ? void 0 : N.id : void 0 };
      L && (D[L] = ((G = o.value[L]) == null ? void 0 : G.trim()) || null), a.value = !0;
      try {
        await g(x + (E ? "/" + E : ""), d.value ? "DELETE" : E ? "PUT" : "POST", d.value ? void 0 : D), v.value = !1, s.value = d.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (K) {
        i.value = K.message;
        return;
      } finally {
        a.value = !1;
      }
      await S();
    }
    return (E, R) => (u(), m("details", {
      id: e.anchor,
      class: "places",
      onToggle: R[8] || (R[8] = Ne((x) => x.target.open && S(), ["self"]))
    }, [
      f("summary", null, c(h.value.title), 1),
      v.value ? A("", !0) : (u(), ue(Fl, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: R[0] || (R[0] = (x) => i.value = "")
      }, null, 8, ["message"])),
      j(Fl, {
        tone: "success",
        message: s.value,
        duration: 5e3,
        onDismiss: R[1] || (R[1] = (x) => s.value = "")
      }, null, 8, ["message"]),
      (u(), ue(Il, {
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
        toolbar: ae(() => [
          j(Ze, {
            class: "add-action",
            disabled: a.value,
            onClick: R[2] || (R[2] = (x) => V())
          }, {
            default: ae(() => [
              z(c(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: ae(({ row: x }) => [
          f("div", qy, [
            j($t, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: a.value,
              onClick: (L) => V(x)
            }, null, 8, ["label", "disabled", "onClick"]),
            j($t, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: a.value,
              onClick: (L) => V(x, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      j(Lt, {
        modelValue: v.value,
        "onUpdate:modelValue": [
          R[6] || (R[6] = (x) => v.value = x),
          R[7] || (R[7] = (x) => i.value = "")
        ],
        title: h.value.title
      }, {
        default: ae(() => [
          f("form", {
            onSubmit: Ne(b, ["prevent"])
          }, [
            i.value ? (u(), ue(B(Vl), {
              key: 0,
              tone: "danger"
            }, {
              default: ae(() => [
                z(c(i.value), 1)
              ]),
              _: 1
            })) : A("", !0),
            d.value ? (u(), m("p", Fy, c(o.value.name) + " · " + c(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (u(), m(q, { key: 2 }, [
              j(_e, {
                modelValue: o.value.name,
                "onUpdate:modelValue": R[3] || (R[3] = (x) => o.value.name = x),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (u(), ue(Kt, {
                key: 0,
                modelValue: o.value.parentId,
                "onUpdate:modelValue": R[4] || (R[4] = (x) => o.value.parentId = x),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: r.value,
                disabled: !!o.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : A("", !0),
              e.depth && o.value.id ? (u(), m("small", By, c(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : A("", !0),
              h.value.code ? (u(), ue(_e, {
                key: 2,
                modelValue: o.value[h.value.code],
                "onUpdate:modelValue": R[5] || (R[5] = (x) => o.value[h.value.code] = x),
                name: h.value.code,
                label: h.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : A("", !0)
            ], 64)),
            j(Ze, {
              type: "submit",
              tone: d.value ? "danger" : "primary",
              busy: a.value
            }, {
              default: ae(() => [
                z(c(d.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
              ]),
              _: 1
            }, 8, ["tone", "busy"])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 40, Ly));
  }
}, zy = (e) => () => ve(mi, { t: e, depth: 2, anchor: "cities" }), Hy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: zy
}, Symbol.toStringTag, { value: "Module" })), Wy = xt("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), Ky = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Wy
}, Symbol.toStringTag, { value: "Module" })), Jy = { class: "library" }, Gy = ["data-bytes"], Xy = { dir: "ltr" }, Yy = ["max", "value", "aria-label"], Qy = {
  key: 0,
  class: "resume-media"
}, Zy = ["max", "value", "aria-label"], _y = ["disabled"], ep = ["disabled"], tp = ["disabled"], lp = {
  key: 2,
  class: "file-actions"
}, ap = ["disabled"], np = ["disabled"], ip = ["disabled"], sp = ["disabled", "aria-pressed"], op = ["disabled"], up = { key: 0 }, rp = { key: 1 }, dp = { value: "" }, cp = {
  key: 3,
  role: "alert"
}, fp = ["disabled"], vp = ["aria-label"], mp = ["aria-pressed", "disabled", "onClick"], hp = { value: "" }, yp = ["disabled"], pp = {
  key: 4,
  role: "alert"
}, gp = { role: "status" }, bp = { class: "media-cards" }, kp = ["aria-pressed", "onClick"], wp = { key: 0 }, Cp = ["src", "alt"], $p = { key: 2 }, Sp = { key: 5 }, xp = {
  key: 6,
  class: "pair"
}, Vp = ["disabled"], Ip = ["disabled"], Pp = ["src", "alt"], Tp = ["href"], Ap = {
  key: 1,
  role: "alert"
}, Up = ["disabled"], Ep = ["disabled"], Do = /* @__PURE__ */ zl({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, n = U([]), a = U([]), i = U(0), s = U(0), o = U(0), v = U(0), d = U(""), r = U(""), h = U(!1), y = U(!1), g = U(""), w = U(""), S = U(!1), V = U(), b = U(), E = U(""), R = U(!!e.picker), x = (pe) => "/media/library/" + pe;
    function L(pe) {
      return pe < 1024 ? pe.toLocaleString(e.t("fa", "en")) + " B" : Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        pe >= 1073741824 ? pe / 1073741824 : pe >= 1048576 ? pe / 1048576 : pe / 1024
      ) + (pe >= 1073741824 ? " GiB" : pe >= 1048576 ? " MiB" : " KiB");
    }
    async function N(pe, Q = "GET", ie) {
      const P = await fetch("/api/v1/media" + pe, {
        method: Q,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": ie instanceof Blob ? "application/octet-stream" : "application/json"
        },
        body: ie,
        cache: "no-store"
      });
      if (!P.ok) throw P.status;
      if (P.status !== 204) return P.json();
    }
    async function D(pe) {
      if (!y.value) {
        y.value = !0, g.value = "", w.value = "";
        try {
          await pe();
        } catch (Q) {
          const ie = {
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
          g.value = ie[Number(Q)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          y.value = !1;
        }
      }
    }
    const M = U([]), G = U(!1), K = U(""), me = U(""), he = U(!1), ye = ee(() => Array.from(new Set(a.value.flatMap((pe) => pe.split("/").map((Q, ie, P) => P.slice(0, ie + 1).join("/")))))), de = ee(() => ye.value.filter((pe) => pe.split("/").slice(0, -1).join("/") === r.value)), W = ee(() => r.value ? r.value.split("/").map((pe, Q, ie) => ie.slice(0, Q + 1).join("/")) : []);
    function _(pe) {
      r.value = E.value = pe, d.value = "", h.value = !1, D(() => k());
    }
    function H(pe) {
      if (e.picker) return l("pick", pe.id);
      if (!G.value) return be(pe);
      M.value = M.value.includes(pe) ? M.value.filter((Q) => Q !== pe) : [...M.value, pe];
    }
    function I(pe) {
      g.value = "", K.value = pe, me.value = pe === "rename" ? r.value : pe === "create" && r.value ? r.value + "/" : "", he.value = !0;
    }
    function T() {
      D(async () => {
        const pe = K.value === "move";
        await N("?organize=1", "POST", JSON.stringify({
          action: K.value,
          source: pe || K.value === "create" ? "" : r.value,
          destination: me.value.trim(),
          files: pe ? M.value.map(({ id: Q, revision: ie }) => ({ id: Q, revision: ie })) : []
        })), r.value = E.value = K.value === "remove" ? W.value.at(-2) || "" : me.value.trim(), he.value = G.value = !1, d.value = "", h.value = !1, await k(), w.value = e.t("تغییرات ذخیره شد.", "Changes saved.");
      });
    }
    async function k(pe = 0) {
      const Q = await N(
        "?" + new URLSearchParams({
          q: d.value,
          folder: r.value,
          unused: h.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(pe)
        })
      );
      M.value = [], n.value = Q.files, a.value = Q.folders, i.value = Q.used, s.value = Q.quota, o.value = Q.total, v.value = pe;
    }
    const $ = U(), Y = U(0);
    let Oe = "";
    function Ae() {
      location.hash === "#library" && !e.picker && D(() => k());
    }
    St(() => window.addEventListener("hashchange", Ae)), qt(() => window.removeEventListener("hashchange", Ae)), St(() => D(async () => {
      await k();
      try {
        const pe = await fi(e.picker);
        Oe = pe.key, $.value = pe.pending;
      } catch {
        Oe = "";
      }
    }));
    function Pe() {
      D(async () => {
        await za(Oe, $.value, N, () => {
        }, !0), $.value = void 0, b.value = void 0;
      });
    }
    function Ke() {
      var Q;
      const pe = ((Q = $.value) == null ? void 0 : Q.file) || b.value;
      pe && D(async () => {
        var O;
        const ie = ((O = $.value) == null ? void 0 : O.params) || { name: pe.name, imageOnly: String(!!e.picker), public: String(R.value), folder: E.value };
        if (!$.value && Oe && pe.size > 0 && pe.size <= 67108864 && crypto.randomUUID)
          try {
            $.value = await cv(Oe, pe, ie);
          } catch {
            Oe = "";
          }
        const P = $.value ? await za(Oe, $.value, N, (F) => Y.value = F) : await Ba(() => N("?" + new URLSearchParams(ie), "POST", pe));
        $.value = void 0, E.value = ie.folder, d.value = "", r.value = E.value, h.value = !1, b.value = void 0, await k(), w.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + P.name, e.picker && P.thumbnail && l("pick", P.id);
      });
    }
    function be(pe) {
      g.value = "", V.value = { ...pe }, S.value = !0;
    }
    async function nt(pe = !1) {
      const Q = V.value;
      pe && !await Xt(e.t("فایل حذف شود؟ ", "Delete file? ") + Q.name) || D(async () => {
        await N(
          "/" + Q.id,
          pe ? "DELETE" : "PUT",
          JSON.stringify({
            name: Q.name,
            folder: Q.folder,
            public: Q.public,
            alt: Q.alt,
            revision: Q.revision
          })
        ), S.value = !1, await k(), w.value = e.t("انجام شد.", "Done.");
      });
    }
    return (pe, Q) => (u(), m("div", Jy, [
      f("div", {
        class: "media-space",
        "data-bytes": i.value
      }, [
        f("strong", null, c(e.t("فضای مصرف‌شده", "Storage used")), 1),
        f("span", null, c((s.value ? i.value / s.value : 0).toLocaleString(e.t("fa", "en"), { style: "percent", maximumFractionDigits: 3 })), 1),
        f("bdi", Xy, c(L(i.value)) + " / " + c(L(s.value)), 1),
        f("small", null, c(i.value.toLocaleString(e.t("fa", "en"))) + " " + c(e.t("بایت با احتساب پیش‌نمایش‌ها و پیوست‌ها", "bytes including previews and attachments")), 1),
        f("progress", {
          class: at({ occupied: i.value > 0 }),
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 10, Yy)
      ], 8, Gy),
      $.value ? (u(), m("div", Qy, [
        f("bdi", null, c($.value.file.name), 1),
        f("span", null, c($.value.params.folder || e.t("ریشه", "Root")) + " · " + c($.value.params.public === "true" ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")), 1),
        f("progress", {
          max: $.value.file.size,
          value: Y.value,
          "aria-label": e.t("بارگذاری", "Upload")
        }, null, 8, Zy),
        f("button", {
          disabled: y.value,
          onClick: Ke
        }, c(e.t("ادامهٔ بارگذاری", "Resume upload")), 9, _y),
        f("button", {
          disabled: y.value,
          onClick: Pe
        }, c(e.t("لغو", "Cancel")), 9, ep)
      ])) : (u(), m("form", {
        key: 1,
        class: "media-tools",
        onSubmit: Ne(Ke, ["prevent"])
      }, [
        j(vi, {
          modelValue: b.value,
          "onUpdate:modelValue": Q[0] || (Q[0] = (ie) => b.value = ie),
          disabled: y.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        j(_e, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: E.value,
          "onUpdate:modelValue": Q[1] || (Q[1] = (ie) => E.value = ie),
          dir: "ltr",
          class: "folder-path",
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? A("", !0) : (u(), ue(fl, {
          key: 0,
          kind: "switch",
          modelValue: R.value,
          "onUpdate:modelValue": Q[2] || (Q[2] = (ie) => R.value = ie)
        }, {
          default: ae(() => [
            z(c(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        f("button", {
          class: "add-action",
          disabled: y.value || !b.value
        }, c(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, tp)
      ], 32)),
      f("small", null, c(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      e.picker ? A("", !0) : (u(), m("div", lp, [
        f("button", {
          class: "add-action",
          disabled: y.value,
          onClick: Q[3] || (Q[3] = (ie) => I("create"))
        }, c(e.t("پوشهٔ جدید", "New folder")), 9, ap),
        r.value ? (u(), m("button", {
          key: 0,
          disabled: y.value,
          onClick: Q[4] || (Q[4] = (ie) => I("rename"))
        }, c(e.t("تغییر مسیر پوشه", "Rename folder")), 9, np)) : A("", !0),
        r.value && !de.value.length && !o.value ? (u(), m("button", {
          key: 1,
          disabled: y.value,
          onClick: Q[5] || (Q[5] = (ie) => I("remove"))
        }, c(e.t("حذف پوشهٔ خالی", "Remove empty folder")), 9, ip)) : A("", !0),
        f("button", {
          disabled: y.value,
          "aria-pressed": G.value,
          onClick: Q[6] || (Q[6] = (ie) => {
            G.value = !G.value, M.value = [];
          })
        }, c(G.value ? e.t("لغو انتخاب", "Cancel") : e.t("انتخاب چند فایل", "Select files")), 9, sp),
        M.value.length ? (u(), m("button", {
          key: 2,
          disabled: y.value,
          onClick: Q[7] || (Q[7] = (ie) => I("move"))
        }, c(e.t("انتقال", "Move")) + " · " + c(M.value.length.toLocaleString(e.t("fa", "en"))), 9, op)) : A("", !0)
      ])),
      j(Lt, {
        modelValue: he.value,
        "onUpdate:modelValue": Q[10] || (Q[10] = (ie) => he.value = ie),
        title: e.t("مدیریت پوشه‌ها", "Manage folders")
      }, {
        default: ae(() => [
          f("form", {
            class: "staff-card-form",
            onSubmit: Ne(T, ["prevent"])
          }, [
            K.value === "remove" ? (u(), m("p", up, [
              z(c(e.t("پوشهٔ خالی حذف شود؟", "Delete empty folder?")) + " ", 1),
              f("bdi", null, c(r.value), 1)
            ])) : K.value === "move" ? (u(), m("label", rp, [
              z(c(e.t("مقصد", "Destination")), 1),
              j(Qe, null, {
                default: ae(() => [
                  ge(f("select", {
                    "onUpdate:modelValue": Q[8] || (Q[8] = (ie) => me.value = ie),
                    dir: "ltr",
                    class: "folder-path"
                  }, [
                    f("option", dp, c(e.t("ریشه", "Root")), 1),
                    (u(!0), m(q, null, se(ye.value, (ie) => (u(), m("option", { key: ie }, c(ie), 1))), 128))
                  ], 512), [
                    [st, me.value]
                  ])
                ]),
                _: 1
              })
            ])) : (u(), ue(_e, {
              key: 2,
              modelValue: me.value,
              "onUpdate:modelValue": Q[9] || (Q[9] = (ie) => me.value = ie),
              dir: "ltr",
              class: "folder-path",
              label: e.t("مسیر جدید پوشه", "New folder path"),
              required: "",
              maxlength: "180"
            }, null, 8, ["modelValue", "label"])),
            g.value ? (u(), m("p", cp, c(g.value), 1)) : A("", !0),
            f("button", { disabled: y.value }, c(K.value === "remove" ? e.t("حذف", "Delete") : e.t("ذخیره", "Save")), 9, fp)
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"]),
      a.value.length ? (u(), m("nav", {
        key: 3,
        class: "folder-strip",
        "aria-label": e.t("پوشه‌ها", "Folders")
      }, [
        (u(!0), m(q, null, se(["", ...W.value, ...de.value], (ie) => (u(), m("button", {
          type: "button",
          "aria-pressed": r.value === ie,
          disabled: y.value,
          onClick: (P) => _(ie)
        }, [
          j(De, {
            name: "folder-open",
            size: 17
          }),
          z(c(ie.split("/").pop() || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, mp))), 256))
      ], 8, vp)) : A("", !0),
      f("form", {
        class: "media-tools media-search",
        onSubmit: Q[15] || (Q[15] = Ne((ie) => D(() => k()), ["prevent"]))
      }, [
        j(_e, {
          modelValue: d.value,
          "onUpdate:modelValue": Q[11] || (Q[11] = (ie) => d.value = ie),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        f("label", null, [
          z(c(e.t("پوشه", "Folder")), 1),
          j(Qe, null, {
            default: ae(() => [
              ge(f("select", {
                "onUpdate:modelValue": Q[12] || (Q[12] = (ie) => r.value = ie),
                onChange: Q[13] || (Q[13] = (ie) => _(r.value))
              }, [
                f("option", hp, c(e.t("همه", "All")), 1),
                (u(!0), m(q, null, se(ye.value, (ie) => (u(), m("option", { key: ie }, c(ie), 1))), 128))
              ], 544), [
                [st, r.value]
              ])
            ]),
            _: 1
          })
        ]),
        j(fl, {
          modelValue: h.value,
          "onUpdate:modelValue": Q[14] || (Q[14] = (ie) => h.value = ie)
        }, {
          default: ae(() => [
            z(c(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        f("button", { disabled: y.value }, c(e.t("جست‌وجو در رسانه", "Find media")), 9, yp)
      ], 32),
      g.value && !S.value && !he.value ? (u(), m("p", pp, c(g.value), 1)) : A("", !0),
      f("p", gp, c(y.value ? e.t("در حال پردازش…", "Working…") : w.value), 1),
      f("div", bp, [
        (u(!0), m(q, null, se(n.value, (ie) => (u(), m("button", {
          key: ie.id,
          type: "button",
          class: "asset",
          "aria-pressed": G.value ? M.value.includes(ie) : void 0,
          onClick: (P) => H(ie)
        }, [
          G.value ? (u(), m("span", wp, c(M.value.includes(ie) ? e.t("✓ انتخاب شد", "✓ Selected") : e.t("انتخاب", "Select")), 1)) : A("", !0),
          ie.thumbnail ? (u(), m("img", {
            key: 1,
            src: x(ie.id) + "?thumb=1",
            alt: ie.alt,
            loading: "lazy"
          }, null, 8, Cp)) : (u(), m("bdi", $p, c(ie.mime), 1)),
          Q[25] || (Q[25] = z()),
          f("bdi", null, c(ie.name), 1),
          f("small", null, c(ie.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + c(L(ie.size + ie.thumbnail)) + " · " + c(ie.references) + " " + c(e.t("ارجاع", "links")), 1)
        ], 8, kp))), 128))
      ]),
      !o.value && !y.value ? (u(), m("p", Sp, c(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : A("", !0),
      o.value > 30 ? (u(), m("div", xp, [
        f("button", {
          type: "button",
          disabled: !v.value,
          onClick: Q[16] || (Q[16] = (ie) => D(() => k(v.value - 30)))
        }, c(e.t("قبلی", "Previous")), 9, Vp),
        f("button", {
          type: "button",
          disabled: v.value + 30 >= o.value,
          onClick: Q[17] || (Q[17] = (ie) => D(() => k(v.value + 30)))
        }, c(e.t("بعدی", "Next")), 9, Ip)
      ])) : A("", !0),
      j(Lt, {
        modelValue: S.value,
        "onUpdate:modelValue": Q[24] || (Q[24] = (ie) => S.value = ie),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: ae(() => [
          V.value ? (u(), m("form", {
            key: 0,
            onSubmit: Q[23] || (Q[23] = Ne((ie) => nt(), ["prevent"]))
          }, [
            f("bdi", null, c(V.value.id), 1),
            V.value.thumbnail ? (u(), m("img", {
              key: 0,
              src: x(V.value.id) + "?thumb=1",
              alt: V.value.alt
            }, null, 8, Pp)) : A("", !0),
            j(_e, {
              required: "",
              modelValue: V.value.name,
              "onUpdate:modelValue": Q[18] || (Q[18] = (ie) => V.value.name = ie),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            j(_e, {
              modelValue: V.value.folder,
              "onUpdate:modelValue": Q[19] || (Q[19] = (ie) => V.value.folder = ie),
              dir: "ltr",
              class: "folder-path",
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            j(_e, {
              modelValue: V.value.alt,
              "onUpdate:modelValue": Q[20] || (Q[20] = (ie) => V.value.alt = ie),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            j(fl, {
              modelValue: V.value.public,
              "onUpdate:modelValue": Q[21] || (Q[21] = (ie) => V.value.public = ie),
              disabled: !!V.value.references
            }, {
              default: ae(() => [
                z(c(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            f("a", {
              href: x(V.value.id) + "?download=1"
            }, c(e.t("دریافت فایل", "Download")), 9, Tp),
            g.value ? (u(), m("p", Ap, c(g.value), 1)) : A("", !0),
            f("button", { disabled: y.value }, c(e.t("ذخیرهٔ فایل", "Save file")), 9, Up),
            f("button", {
              class: "link",
              type: "button",
              disabled: y.value || !!V.value.references,
              onClick: Q[22] || (Q[22] = (ie) => nt(!0))
            }, c(e.t("حذف فایل", "Delete file")), 9, Ep)
          ], 32)) : A("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), Ha = /* @__PURE__ */ zl({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = U(!1), n = t, a = document.body.dataset.media !== "false";
    return (i, s) => a ? (u(), m(q, { key: 0 }, [
      f("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => l.value = !0)
      }, c(e.label), 1),
      (u(), ue(Js, { to: "body" }, [
        j(Lt, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: ae(() => [
            l.value ? (u(), ue(Do, {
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
}), Op = ["id"], Rp = ["aria-pressed", "onClick"], Mp = { class: "pub-grid" }, Np = ["placeholder", "aria-label"], jp = { class: "pub-line" }, Dp = { key: 0 }, Lp = ["onClick", "aria-pressed"], qp = ["title"], Fp = {
  key: 0,
  "aria-hidden": "true"
}, Bp = ["value"], zp = { key: 0 }, Hp = { key: 0 }, Wp = { class: "pub-line" }, Kp = ["aria-label"], Jp = {
  key: 0,
  class: "pub-check"
}, Gp = ["onUpdate:modelValue"], Xp = ["value"], Yp = { class: "pub-line" }, Qp = ["src"], Zp = ["onClick"], _p = { key: 6 }, eg = { class: "pub-line" }, tg = ["onUpdate:modelValue", "aria-label"], lg = { class: "pub-check" }, ag = ["disabled"], ng = ["href"], ig = ["disabled"], sg = {
  role: "status",
  "aria-live": "polite"
}, Lo = /* @__PURE__ */ zl({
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
    }, i = U([]), s = U([]), o = U([]), v = U([]), d = U({}), r = U("page"), h = U("header"), y = U(!1), g = U(""), w = U(""), S = U(""), V = U(""), b = U({}), E = U({}), R = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function x(I) {
      const T = I ? { ...i.value.find((k) => k.id === I.id) || I } : t ? {
        location: h.value,
        kind: "link",
        target: "",
        auto: !1,
        icon: ""
      } : {
        kind: r.value,
        products: [],
        tags: [],
        brand: "",
        category: "",
        maxPrice: 0
      };
      d.value = {
        title: "",
        parent: "",
        position: 0,
        image: "",
        published: !1,
        ...T
      }, V.value = (T.tags || []).join("، ");
      for (const k of Object.keys(R)) {
        const $ = T[k] ? new Date(T[k]) : null, Y = $ ? new Date($.getTime() - $.getTimezoneOffset() * 6e4).toISOString() : "";
        b.value[k] = Y.slice(0, 10), E.value[k] = Y.slice(11, 16) || "00:00";
      }
    }
    x();
    async function L(I, T = "GET", k) {
      const $ = await fetch(I, {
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
    async function N(I) {
      if (!y.value) {
        y.value = !0, g.value = "";
        try {
          await I();
        } catch (T) {
          g.value = T.message;
        } finally {
          y.value = !1;
        }
      }
    }
    async function D() {
      const [I, T, k] = await Promise.all([
        L(l),
        L("/api/v1/catalog/taxonomy"),
        t ? L("/api/v1/content") : null
      ]);
      i.value = I, o.value = T.terms, s.value = k || I, await M();
    }
    async function M() {
      const I = await L(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(S.value)
      ), T = v.value.filter(
        (k) => {
          var $;
          return d.value.target === k.id || (($ = d.value.products) == null ? void 0 : $.includes(k.id));
        }
      );
      v.value = [
        ...new Map([...T, ...I].map((k) => [k.id, k])).values()
      ];
    }
    function G(I) {
      t ? h.value = I : r.value = I, w.value = "", g.value = "", x();
    }
    const K = ee(
      () => i.value.filter(
        (I) => t ? I.location === h.value : I.kind === r.value
      )
    );
    function me(I, T) {
      const k = [I.title || I.name];
      let $ = I.parent;
      for (; $ && k.length < 10; ) {
        const Y = T.find((Oe) => Oe.id === $);
        if (!Y) break;
        k.unshift(Y.title || Y.name), $ = Y.parent;
      }
      return k.join(" / ");
    }
    const he = ee(() => {
      const I = t ? K.value : i.value.filter((Ae) => Ae.kind === "category"), T = /* @__PURE__ */ new Map(), k = new Set(I.map((Ae) => Ae.id));
      for (const Ae of I) {
        const Pe = k.has(Ae.parent) ? Ae.parent : "";
        T.has(Pe) || T.set(Pe, []), T.get(Pe).push(Ae);
      }
      const $ = [], Y = /* @__PURE__ */ new Set();
      function Oe(Ae, Pe, Ke) {
        for (const be of (T.get(Ae) || []).sort((nt, pe) => nt.position - pe.position || nt.title.localeCompare(pe.title, "fa"))) {
          if (Y.has(be.id)) continue;
          Y.add(be.id);
          const nt = Ke || be.id === d.value.id;
          $.push({ ...be, depth: Pe, omit: nt, label: me(be, I), branch: T.has(be.id) }), Oe(be.id, Pe + 1, nt);
        }
      }
      return Oe("", 0, !1), $;
    }), ye = ee(() => he.value.filter((I) => !I.omit)), de = ee(() => (t || r.value === "category" ? he.value : K.value.map((T) => ({ ...T, label: me(T, i.value), depth: 0 }))).filter((T) => Nt(T.label).includes(Nt(w.value))));
    function W(I) {
      const T = I === "product" ? v.value : I === "brand" || I === "category" ? o.value.filter(($) => $.kind === I) : s.value.filter(
        ($) => $.kind === (I === "topic" ? "category" : I)
      ), k = T.map(($) => ({ value: $.id, label: me($, T) }));
      if (I === "product")
        for (const $ of t ? [d.value.target] : d.value.products || [])
          $ && !k.some((Y) => Y.value === $) && k.push({
            value: $,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + $.slice(0, 8)
          });
      return k;
    }
    async function _(I = !1) {
      if (!I && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        g.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const T = { ...d.value };
      delete T.label, !(I && !await Xt(e.t("این مورد حذف شود؟", "Delete this entry?"))) && N(async () => {
        if (!t) {
          T.tags = V.value.split(/[,،]/).map((k) => k.trim()).filter(Boolean);
          for (const k of Object.keys(R))
            T[k] = b.value[k] ? (/* @__PURE__ */ new Date(
              b.value[k] + "T" + (E.value[k] || "00:00")
            )).toISOString() : null;
        }
        await L(
          l + (T.id ? "/" + T.id : ""),
          I ? "DELETE" : T.id ? "PUT" : "POST",
          I ? { revision: T.revision } : T
        ), x(), await D(), g.value = I ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function H(I) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[I.kind] + "/" + encodeURIComponent(I.slug);
    }
    return (I, T) => (u(), m("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: T[25] || (T[25] = Ne((k) => k.target.open && N(D), ["self"]))
    }, [
      f("summary", null, c(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      f("nav", null, [
        (u(!0), m(q, null, se(t ? a : n, (k, $) => (u(), m("button", {
          "aria-pressed": $ === (t ? h.value : r.value),
          onClick: (Y) => G(String($))
        }, c(k), 9, Rp))), 256))
      ]),
      f("div", Mp, [
        f("div", null, [
          ge(f("input", {
            type: "search",
            "onUpdate:modelValue": T[0] || (T[0] = (k) => w.value = k),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, Np), [
            [qe, w.value]
          ]),
          f("div", jp, [
            f("button", {
              class: "link",
              onClick: T[1] || (T[1] = (k) => x())
            }, c(e.t("＋ مورد جدید", "New entry")), 1),
            f("button", {
              class: "link",
              onClick: T[2] || (T[2] = (k) => N(D))
            }, c(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !de.value.length && !y.value ? (u(), m("p", Dp, c(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : A("", !0),
          f("ul", null, [
            (u(!0), m(q, null, se(de.value, (k) => (u(), m("li", {
              key: k.id,
              class: at({ child: k.depth }),
              style: rl({ paddingInlineStart: Math.min(k.depth, 5) * 14 + "px" })
            }, [
              f("button", {
                type: "button",
                class: "link",
                onClick: ($) => x(k),
                "aria-pressed": d.value.id === k.id
              }, [
                f("bdi", {
                  title: k.label
                }, [
                  k.depth ? (u(), m("span", Fp, "↳ ")) : A("", !0),
                  z(c(k.depth && !w.value ? k.title : k.label), 1)
                ], 8, qp),
                f("small", null, c(k.published ? k.start && Date.parse(k.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : k.end && Date.parse(k.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, Lp)
            ], 6))), 128))
          ])
        ]),
        (u(), m("form", {
          onSubmit: T[24] || (T[24] = Ne((k) => _(), ["prevent"])),
          key: d.value.id || r.value + h.value
        }, [
          f("label", null, [
            z(c(e.t("عنوان", "Title")), 1),
            ge(f("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": T[3] || (T[3] = (k) => d.value.title = k),
              dir: "auto"
            }, null, 512), [
              [qe, d.value.title]
            ])
          ]),
          t ? (u(), m(q, { key: 0 }, [
            f("label", null, [
              z(c(e.t("نوع مقصد", "Destination type")), 1),
              j(Qe, null, {
                default: ae(() => [
                  ge(f("select", {
                    name: "destination",
                    "onUpdate:modelValue": T[4] || (T[4] = (k) => d.value.kind = k),
                    onChange: T[5] || (T[5] = (k) => {
                      d.value.target = "", d.value.auto = !1;
                    })
                  }, [
                    (u(), m(q, null, se(n, (k, $) => f("option", { value: $ }, c(k), 9, Bp)), 64))
                  ], 544), [
                    [st, d.value.kind]
                  ])
                ]),
                _: 1
              })
            ]),
            d.value.kind === "link" ? (u(), m("label", zp, [
              z(c(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              ge(f("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": T[6] || (T[6] = (k) => d.value.target = k),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [qe, d.value.target]
              ])
            ])) : A("", !0)
          ], 64)) : (u(), m(q, { key: 1 }, [
            f("label", null, [
              z(c(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              ge(f("input", {
                name: "slug",
                "onUpdate:modelValue": T[7] || (T[7] = (k) => d.value.slug = k),
                dir: "auto"
              }, null, 512), [
                [qe, d.value.slug]
              ])
            ]),
            r.value === "banner" ? (u(), m("label", Hp, [
              z(c(e.t("پیوند بنر", "Banner URL")), 1),
              ge(f("input", {
                dir: "ltr",
                "onUpdate:modelValue": T[8] || (T[8] = (k) => d.value.link = k)
              }, null, 512), [
                [qe, d.value.link]
              ])
            ])) : (u(), m(q, { key: 1 }, [
              f("label", null, [
                z(c(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                ge(f("textarea", {
                  "onUpdate:modelValue": T[9] || (T[9] = (k) => d.value.summary = k),
                  rows: "2"
                }, null, 512), [
                  [qe, d.value.summary]
                ])
              ]),
              f("label", null, [
                z(c(e.t("متن", "Body")), 1),
                ge(f("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": T[10] || (T[10] = (k) => d.value.body = k),
                  rows: "6"
                }, null, 512), [
                  [qe, d.value.body]
                ])
              ])
            ], 64)),
            r.value === "article" ? (u(), m(q, { key: 2 }, [
              f("label", null, [
                z(c(e.t("نویسنده", "Author")), 1),
                ge(f("input", {
                  "onUpdate:modelValue": T[11] || (T[11] = (k) => d.value.author = k)
                }, null, 512), [
                  [qe, d.value.author]
                ])
              ]),
              f("label", null, [
                z(c(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                ge(f("input", {
                  "onUpdate:modelValue": T[12] || (T[12] = (k) => V.value = k)
                }, null, 512), [
                  [qe, V.value]
                ])
              ])
            ], 64)) : A("", !0)
          ], 64)),
          t || r.value === "category" || r.value === "article" ? (u(), ue(Kt, {
            key: 2,
            searchable: "",
            modelValue: d.value.parent,
            "onUpdate:modelValue": T[13] || (T[13] = (k) => d.value.parent = k),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...ye.value.map((k) => ({ label: k.label, value: k.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : A("", !0),
          (t ? d.value.kind === "product" : ["collection", "article", "page"].includes(r.value)) ? (u(), m(q, { key: 3 }, [
            f("div", Wp, [
              ge(f("input", {
                "onUpdate:modelValue": T[14] || (T[14] = (k) => S.value = k),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: T[15] || (T[15] = Gt(Ne((k) => N(M), ["prevent"]), ["enter"]))
              }, null, 40, Kp), [
                [qe, S.value]
              ]),
              f("button", {
                type: "button",
                class: "link",
                onClick: T[16] || (T[16] = (k) => N(M))
              }, c(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? A("", !0) : (u(), ue(Kt, {
              key: 0,
              modelValue: d.value.products,
              "onUpdate:modelValue": T[17] || (T[17] = (k) => d.value.products = k),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: W("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : A("", !0),
          t && !["group", "link"].includes(d.value.kind) ? (u(), m(q, { key: 4 }, [
            j(Kt, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: d.value.target,
              "onUpdate:modelValue": T[18] || (T[18] = (k) => d.value.target = k),
              options: W(d.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(d.value.kind) ? (u(), m("label", Jp, [
              ge(f("input", {
                type: "checkbox",
                "onUpdate:modelValue": T[19] || (T[19] = (k) => d.value.auto = k)
              }, null, 512), [
                [La, d.value.auto]
              ]),
              z(c(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : A("", !0)
          ], 64)) : A("", !0),
          !t && r.value === "collection" ? (u(), m(q, { key: 5 }, [
            (u(), m(q, null, se(["category", "brand"], (k) => f("label", null, [
              z(c(k === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              j(Qe, null, {
                default: ae(() => [
                  ge(f("select", {
                    "onUpdate:modelValue": ($) => d.value[k] = $
                  }, [
                    T[26] || (T[26] = f("option", { value: "" }, "—", -1)),
                    (u(!0), m(q, null, se(W(k), ($) => (u(), m("option", {
                      value: $.value
                    }, c($.label), 9, Xp))), 256))
                  ], 8, Gp), [
                    [st, d.value[k]]
                  ])
                ]),
                _: 2
              }, 1024)
            ])), 64)),
            f("label", null, [
              z(c(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              ge(f("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": T[20] || (T[20] = (k) => d.value.maxPrice = k)
              }, null, 512), [
                [
                  qe,
                  d.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : A("", !0),
          (u(!0), m(q, null, se(t ? ["image", "icon"] : r.value === "banner" ? ["image", "mobile"] : ["image"], (k) => (u(), m("div", Yp, [
            d.value[k] ? (u(), m("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + d.value[k] + "?thumb=1",
              alt: ""
            }, null, 8, Qp)) : A("", !0),
            j(Ha, {
              t: e.t,
              label: k === "icon" ? e.t("انتخاب آیکون", "Pick icon") : k === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: ($) => d.value[k] = $
            }, null, 8, ["t", "label", "onPick"]),
            d.value[k] ? (u(), m("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: ($) => d.value[k] = ""
            }, c(e.t("برداشتن", "Remove")), 9, Zp)) : A("", !0)
          ]))), 256)),
          f("label", null, [
            z(c(e.t("ترتیب", "Position")), 1),
            ge(f("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": T[21] || (T[21] = (k) => d.value.position = k),
              required: ""
            }, null, 512), [
              [
                qe,
                d.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? A("", !0) : (u(), m("details", _p, [
            f("summary", null, c(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (u(), m(q, null, se(R, (k, $) => f("div", eg, [
              j(Fa, {
                modelValue: b.value[$],
                "onUpdate:modelValue": (Y) => b.value[$] = Y,
                label: k,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              ge(f("input", {
                type: "time",
                "onUpdate:modelValue": (Y) => E.value[$] = Y,
                "aria-label": k
              }, null, 8, tg), [
                [qe, E.value[$]]
              ])
            ])), 64))
          ])),
          f("label", lg, [
            ge(f("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": T[22] || (T[22] = (k) => d.value.published = k)
            }, null, 512), [
              [La, d.value.published]
            ]),
            z(c(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          f("button", { disabled: y.value }, c(e.t("ذخیره تغییرها", "Save entry")), 9, ag),
          !t && d.value.id && d.value.published && r.value !== "banner" ? (u(), m("a", {
            key: 7,
            href: H(d.value),
            target: "_blank",
            rel: "noopener"
          }, c(e.t("مشاهده در فروشگاه", "Open storefront")), 9, ng)) : A("", !0),
          d.value.id ? (u(), m("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: y.value,
            onClick: T[23] || (T[23] = (k) => _(!0))
          }, c(e.t("حذف مورد", "Delete entry")), 9, ig)) : A("", !0),
          f("p", sg, c(y.value ? e.t("در حال دریافت…", "Loading…") : g.value), 1)
        ], 32))
      ])
    ], 40, Op));
  }
}), og = (e) => () => ve(Lo, { t: e, module: "content" }), ug = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: og
}, Symbol.toStringTag, { value: "Module" })), rg = xt("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), dg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: rg
}, Symbol.toStringTag, { value: "Module" })), cg = xt("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), fg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: cg
}, Symbol.toStringTag, { value: "Module" })), vg = xt("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), mg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: vg
}, Symbol.toStringTag, { value: "Module" })), hg = xt("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), yg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: hg
}, Symbol.toStringTag, { value: "Module" })), pg = (e) => {
  const t = U(!1);
  return () => ve("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ve("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? ve(Do, { t: e }) : null
  ]);
}, gg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: pg
}, Symbol.toStringTag, { value: "Module" })), bg = xt("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), kg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: bg
}, Symbol.toStringTag, { value: "Module" })), wg = (e) => () => ve(mi, { t: e, depth: 0, anchor: "locations" }), Cg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: wg
}, Symbol.toStringTag, { value: "Module" })), $g = xt("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), Sg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $g
}, Symbol.toStringTag, { value: "Module" })), xg = (e) => () => ve(Lo, { t: e, module: "navigation" }), Vg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: xg
}, Symbol.toStringTag, { value: "Module" })), Ig = xt("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), Pg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ig
}, Symbol.toStringTag, { value: "Module" })), Tg = xt("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), Ag = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Tg
}, Symbol.toStringTag, { value: "Module" })), Ug = xt("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), Eg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ug
}, Symbol.toStringTag, { value: "Module" })), Og = { class: "place-actions" }, Rg = {
  __name: "ProductGrid",
  props: ["rows", "t"],
  emits: ["edit", "remove"],
  setup(e) {
    var g, w;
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
    ], o = new Set((w = (g = document.querySelector("#app")) == null ? void 0 : g.dataset.pages) == null ? void 0 : w.split(/\s+/)), v = U({}), d = U({});
    o.has("popular") && s.splice(4, 0, { key: "likes", label: t.t("علاقه‌مندی", "Saved"), width: 105 });
    function r(S, V) {
      location.hash = V + "?item=" + encodeURIComponent(S.id);
    }
    async function h(S) {
      var E, R;
      const V = S.filter((x) => !(x.id in v.value)).map((x) => x.id);
      if (o.has("popular") && V.length) {
        for (const x of V) v.value[x] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams(V.map((x) => ["item", x]))).then((x) => x.ok ? x.json() : null).then((x) => {
          if (x != null && x.counts) for (const L of V) v.value[L] = x.counts[L] ?? 0;
        }).catch(() => {
        });
      }
      const b = new URLSearchParams();
      for (const x of S) !x.photo && !(x.id in d.value) && (d.value[x.id] = null, b.append("preview", x.id));
      if (b.size)
        try {
          const x = await fetch("/api/v1/catalog/variants?" + b);
          if (!x.ok) throw Error();
          for (const L of (await x.json()).rows) d.value[L.item.id] = ((R = (E = L.images) == null ? void 0 : E[0]) == null ? void 0 : R.url) || null;
        } catch {
        }
    }
    const y = ee(() => t.rows.map((S) => {
      var V, b;
      return {
        likes: v.value[S.item.id] ?? "—",
        id: S.item.id,
        title: S.item.title,
        code: S.item.code,
        price: S.price / (i ? 10 : 1),
        stock: S.item.totalInventory,
        barcode: S.item.barcode,
        photo: ((b = (V = S.images) == null ? void 0 : V[0]) == null ? void 0 : b.url) || d.value[S.item.id],
        state: S.item.isActive ? S.item.isSellable ? S.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: S
      };
    }));
    return (S, V) => (u(), ue(Il, {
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
      toolbar: ae(() => [
        j(Ze, {
          class: "add-action",
          onClick: V[0] || (V[0] = (b) => l())
        }, {
          default: ae(() => [
            z(c(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": ae(({ row: b }) => [
        f("span", {
          class: at(["state-chip", b.source.item.isActive && b.source.item.isSellable && b.stock > 0 ? "success" : "warning"])
        }, c(b.state), 3)
      ]),
      "cell-price": ae(({ value: b }) => [
        z(c(B(a).format(b)), 1)
      ]),
      "cell-stock": ae(({ value: b }) => [
        z(c(B(a).format(b)), 1)
      ]),
      actions: ae(({ row: b }) => [
        f("div", Og, [
          B(o).has("ratings") ? (u(), ue($t, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: (E) => r(b, "ratings")
          }, null, 8, ["label", "onClick"])) : A("", !0),
          B(o).has("reviews") ? (u(), ue($t, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: (E) => r(b, "reviews")
          }, null, 8, ["label", "onClick"])) : A("", !0),
          j($t, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + b.title,
            onClick: (E) => S.$emit("edit", b.source)
          }, null, 8, ["label", "onClick"]),
          j($t, {
            icon: "trash",
            tone: "danger",
            label: e.t("حذف ", "Delete ") + b.title,
            onClick: (E) => S.$emit("remove", b.source)
          }, null, 8, ["label", "onClick"])
        ])
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function Mg(e) {
  const t = U(""), l = U(), n = U([]), a = U([]), i = U(), s = U(""), o = U(!1);
  async function v(g) {
    if (!(o.value || !await Xt(e("این قلم حذف شود؟ ", "Delete this item? ") + g.item.title + " · " + g.item.code))) {
      o.value = !0;
      try {
        const w = await fetch("/v1/api/Item/" + encodeURIComponent(g.item.id), { method: "DELETE", headers: { "X-Carvanak": "1", "Content-Type": "application/json" } });
        if (!w.ok) {
          s.value = w.status === 409 ? e("کالا موجودی یا دادهٔ وابسته دارد.", "Item still in use.") : e("حذف انجام نشد. مجوز و وابستگی‌ها را بررسی کنید.", "Could not delete item.");
          return;
        }
        await d(), s.value = e("قلم حذف شد.", "Item deleted.");
      } catch {
        s.value = e("فهرست را دوباره بررسی کنید.", "Reload to verify.");
      } finally {
        o.value = !1;
      }
    }
  }
  async function d() {
    const g = await fetch("/api/v1/catalog/variants");
    if (!g.ok) throw Error();
    const w = await g.json();
    n.value = w.rows, a.value = w.units;
  }
  function r() {
    var w;
    const g = location.hash.slice(1);
    if (g === "products" && (i.value = void 0), g.startsWith("products-edit-")) {
      i.value = n.value.find((V) => V.item.id === g.slice(14)), l.value = void 0, t.value = "";
      const S = i.value;
      S && !((w = S.images) != null && w.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(S.item.id)).then((V) => V.json()).then((V) => {
        var b, E, R;
        i.value === S && (t.value = ((R = (E = (b = V.rows[0]) == null ? void 0 : b.images) == null ? void 0 : E[0]) == null ? void 0 : R.url) || "");
      }).catch(() => {
      });
    }
  }
  window.addEventListener("hashchange", r), window.addEventListener("product-created", async () => {
    try {
      await d(), s.value = e("کالا ثبت شد.", "Product created.");
    } catch {
      s.value = e("فهرست را تازه کنید.", "Refresh the list.");
    }
  }), d().then(r).catch(() => s.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function h(g) {
    g.preventDefault();
    const w = i.value;
    if (!w || o.value) return;
    const S = new FormData(g.target), V = (E) => S.get(E) === "" ? null : Number(S.get(E)), b = {
      Media: l.value,
      Revision: w.revision,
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
      const E = await fetch("/api/v1/catalog/variants/" + w.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(b) });
      if (E.status === 409) {
        s.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!E.ok) throw Error();
      await d(), location.hash = "products", i.value = void 0, s.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      s.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      o.value = !1;
    }
  }
  function y(g) {
    var E, R;
    const w = g.item, S = (x, L, N, D = "number", M = {}) => ve("label", [x, ve("input", { type: D, name: L, value: N, dir: "ltr", min: 0, step: "any", ...M })]), V = (x, L, N) => ve("label", [x, ve(Qe, {}, () => ve("select", { name: L, value: (N == null ? void 0 : N.id) || "" }, [ve("option", { value: "" }, "—"), ...a.value.map((D) => ve("option", { value: D.id }, D.title))]))]), b = (x, L, N) => ve("label", { class: "check" }, [ve("input", { type: "checkbox", name: x, checked: N }), L]);
    return ve("form", { key: w.id, onSubmit: h }, [
      ve("h2", w.title),
      t.value && !((E = l.value) != null && E.length) ? ve("img", { src: t.value, alt: w.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : ve("div", { class: "gallery" }, (l.value ?? ((R = g.images) == null ? void 0 : R.map((x) => x.url)) ?? []).map((x, L, N) => ve("div", { key: x }, [
        ve("img", { src: x, alt: w.title, width: 72, height: 72 }),
        ve("button", { type: "button", class: "link", disabled: L === 0, onClick: () => l.value = [x, ...N.filter((D) => D !== x)] }, e("تصویر اصلی", "Cover")),
        ve("button", { type: "button", class: "link", onClick: () => l.value = N.filter((D) => D !== x) }, e("برداشتن", "Remove"))
      ]))),
      ve(Ha, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (x) => {
        var N;
        const L = l.value ?? ((N = g.images) == null ? void 0 : N.map((D) => D.url)) ?? [];
        l.value = Array.from(/* @__PURE__ */ new Set([...L, "/media/library/" + x]));
      } }),
      ve("div", { class: "pair" }, [S(e("کد کالا", "SKU"), "code", w.code, "text", { required: !0 }), S(e("بارکد", "Barcode"), "barcode", w.barcode, "text")]),
      ve("div", { class: "pair" }, [S(e("قیمت به ریال", "Price in IRR"), "price", g.price, "number", { required: !0, min: 1, step: 1 }), S(e("موجودی", "Stock"), "stock", w.totalInventory, "number", { required: !0, step: 1 })]),
      ve("div", { class: "pair" }, [V(e("واحد اصلی", "Primary unit"), "primary", w.primaryUnit), V(e("واحد دوم", "Secondary unit"), "secondary", w.secondaryUnit)]),
      ve("div", { class: "pair" }, [S(e("وزن", "Weight"), "weight", w.weight), S(e("حجم", "Volume"), "volume", w.volume)]),
      S(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", w.consumerFee),
      S(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", w.unitsRatio),
      ve("div", { class: "pair" }, [S(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", w.taxRate), S(e("نرخ عوارض", "Duty rate"), "duty", w.dutyRate)]),
      ve("div", { class: "pair" }, [b("active", e("فعال", "Active"), w.isActive), b("sellable", e("قابل فروش", "Sellable"), w.isSellable)]),
      ve("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      ve("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => ve("section", { id: "products" }, [
    s.value ? ve("p", { role: "status" }, s.value) : null,
    i.value ? y(i.value) : ve(Rg, { rows: n.value, t: e, onRemove: v, onEdit: (g) => {
      s.value = "", location.hash = "products-edit-" + g.item.id;
    } })
  ]);
}
const Ng = "after", jg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Mg,
  placement: Ng
}, Symbol.toStringTag, { value: "Module" })), Dg = (e) => () => ve(mi, { t: e, depth: 1, anchor: "provinces" }), Lg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Dg
}, Symbol.toStringTag, { value: "Module" })), qg = ["id"], Fg = {
  key: 0,
  class: "subject-heading"
}, Bg = ["src"], zg = ["href"], Hg = { href: "#products" }, Wg = {
  key: 1,
  role: "alert"
}, Kg = {
  key: 2,
  role: "status"
}, Jg = { class: "place-actions" }, Gg = { key: 4 }, Xg = {
  key: 0,
  role: "alert"
}, Yg = ["disabled"], qo = {
  __name: "ModerationGrid",
  props: ["kind", "t"],
  setup(e) {
    const t = e.kind === "reviews", l = "/checkout/api/" + (t ? "moderation" : "ratings/pending"), n = t ? e.t("بررسی دیدگاه‌ها", "Reviews") : e.t("بررسی امتیازها", "Ratings"), a = U([]), i = U(!1), s = U(""), o = U(""), v = U(), d = U(""), r = U(!1), h = U(), y = [
      { key: "title", label: e.t("محصول", "Product"), width: 210 },
      { key: "code", label: e.t("کد", "Code"), width: 110 },
      ...t ? [{ key: "author", label: e.t("مشتری", "Customer"), width: 150 }, { key: "text", label: e.t("دیدگاه", "Review"), width: 260 }, { key: "reply", label: e.t("پاسخ", "Reply"), width: 190 }] : [{ key: "score", label: e.t("امتیاز", "Rating"), width: 140 }]
    ];
    let g = 0;
    async function w() {
      var x, L;
      const [V, b] = location.hash.slice(1).split("?"), E = ++g;
      if (V !== e.kind) return;
      const R = o.value = new URLSearchParams(b).get("item") || "";
      i.value = !0, s.value = "", a.value = [], v.value = null;
      try {
        const N = await We(l + "?authors=1&item=" + encodeURIComponent(R)), D = t ? N.reviews : N, M = new Set(D.map((me) => t ? me.item : me.kind === "product" ? me.key : null).filter(Boolean));
        R && M.add(R);
        const G = new URLSearchParams();
        for (const me of M) G.append("preview", me);
        const K = /* @__PURE__ */ new Map();
        if (G.size) {
          const me = await We("/api/v1/catalog/variants?" + G).catch(() => null);
          for (const he of (me == null ? void 0 : me.rows) || []) K.set(he.item.id, { title: he.item.title, code: he.item.code, photo: (L = (x = he.images) == null ? void 0 : x[0]) == null ? void 0 : L.url });
        }
        if (E !== g) return;
        v.value = K.get(R), a.value = D.map((me, he) => {
          var ye, de, W, _;
          return { ...me, ...K.get(me.item || me.key) || { title: ((de = (ye = N.items) == null ? void 0 : ye[he]) == null ? void 0 : de.name) || (me.kind === "seller" ? e.t("فروشگاه", "Store") : e.t("کالای خارج از دسترس", "Unavailable product")), code: ((_ = (W = N.items) == null ? void 0 : W[he]) == null ? void 0 : _.code) || "–" }, author: me.author || e.t("مشتری", "Customer"), score: "★".repeat(me.stars || 0) };
        }), R || window.dispatchEvent(new CustomEvent(e.kind + "-count", { detail: D.length }));
      } catch {
        E === g && (s.value = e.t("صف بررسی در دسترس نیست.", "Queue unavailable."));
      } finally {
        E === g && (i.value = !1);
      }
    }
    async function S(V, b) {
      if (!(i.value || b === !1 && !await Xt(e.t("این مورد رد شود؟", "Reject this entry?")))) {
        i.value = !0, s.value = "";
        try {
          await We(l + "/" + V.id, "put", b === void 0 ? { reply: d.value.trim() } : { approve: b }), r.value = !1, await w();
        } catch {
          s.value = e.t("تغییر ثبت نشد. دوباره تلاش کنید.", "Could not save.");
        } finally {
          i.value = !1;
        }
      }
    }
    return St(() => {
      window.addEventListener("hashchange", w), w();
    }), qt(() => {
      g++, window.removeEventListener("hashchange", w);
    }), (V, b) => {
      var E, R, x;
      return u(), m("section", { id: e.kind }, [
        f("h2", null, c(B(n)), 1),
        o.value ? (u(), m("div", Fg, [
          (E = v.value) != null && E.photo ? (u(), m("img", {
            key: 0,
            src: v.value.photo,
            alt: "",
            width: "50",
            height: "50"
          }, null, 8, Bg)) : A("", !0),
          f("strong", null, c((R = v.value) == null ? void 0 : R.title) + " · " + c((x = v.value) == null ? void 0 : x.code), 1),
          f("a", {
            href: "#" + e.kind
          }, c(e.t("همه", "All")), 9, zg),
          f("a", Hg, c(e.t("بازگشت به کالاها", "Products")), 1)
        ])) : A("", !0),
        s.value && !r.value ? (u(), m("p", Wg, c(s.value), 1)) : i.value ? (u(), m("p", Kg, c(e.t("در حال دریافت…", "Loading…")), 1)) : a.value.length ? (u(), ue(Il, {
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
          actions: ae(({ row: L }) => [
            f("div", Jg, [
              t ? (u(), ue($t, {
                key: 0,
                icon: "reply",
                label: e.t("پاسخ", "Reply"),
                onClick: (N) => {
                  h.value = L, d.value = L.reply || "", r.value = !0;
                }
              }, null, 8, ["label", "onClick"])) : A("", !0),
              j($t, {
                icon: "check",
                tone: "success",
                label: e.t("انتشار", "Publish"),
                onClick: (N) => S(L, !0)
              }, null, 8, ["label", "onClick"]),
              j($t, {
                icon: "x",
                tone: "danger",
                label: e.t("رد", "Reject"),
                onClick: (N) => S(L, !1)
              }, null, 8, ["label", "onClick"])
            ])
          ]),
          _: 1
        }, 8, ["rows", "title", "locale"])) : (u(), m("p", Gg, c(e.t("موردی در انتظار بررسی نیست.", "Queue empty.")), 1)),
        t ? (u(), ue(Lt, {
          key: 5,
          modelValue: r.value,
          "onUpdate:modelValue": b[2] || (b[2] = (L) => r.value = L),
          title: e.t("پاسخ به دیدگاه", "Reply to review")
        }, {
          default: ae(() => {
            var L;
            return [
              f("form", {
                class: "reply-editor",
                onSubmit: b[1] || (b[1] = Ne((N) => S(h.value), ["prevent"]))
              }, [
                f("blockquote", null, c((L = h.value) == null ? void 0 : L.text), 1),
                f("label", null, [
                  z(c(e.t("پاسخ تا زمان انتشار فقط برای نویسنده دیده می‌شود.", "Only the author sees this until publication.")), 1),
                  ge(f("textarea", {
                    required: "",
                    maxlength: "1000",
                    "onUpdate:modelValue": b[0] || (b[0] = (N) => d.value = N)
                  }, null, 512), [
                    [qe, d.value]
                  ])
                ]),
                s.value ? (u(), m("p", Xg, c(s.value), 1)) : A("", !0),
                f("button", {
                  class: "add-action",
                  disabled: i.value || !d.value.trim()
                }, c(e.t("ثبت پاسخ", "Save reply")), 9, Yg)
              ], 32)
            ];
          }),
          _: 1
        }, 8, ["modelValue", "title"])) : A("", !0)
      ], 8, qg);
    };
  }
}, Qg = {
  __name: "Ratings",
  props: ["t"],
  setup(e) {
    return (t, l) => (u(), ue(qo, {
      t: e.t,
      kind: "ratings"
    }, null, 8, ["t"]));
  }
}, Zg = (e) => () => ve(Qg, { t: e }), _g = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Zg
}, Symbol.toStringTag, { value: "Module" })), eb = xt("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), tb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: eb
}, Symbol.toStringTag, { value: "Module" })), lb = {
  __name: "Reviews",
  props: ["t"],
  setup(e) {
    return (t, l) => (u(), ue(qo, {
      t: e.t,
      kind: "reviews"
    }, null, 8, ["t"]));
  }
}, ab = (e) => () => ve(lb, { t: e }), nb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ab
}, Symbol.toStringTag, { value: "Module" })), ib = xt("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), sb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ib
}, Symbol.toStringTag, { value: "Module" })), ob = {
  key: 0,
  class: "resource-bar"
}, ub = ["value", "disabled", "aria-label"], rb = ["value"], db = ["disabled"], cb = {
  key: 1,
  class: "term-heading"
}, fb = ["aria-label"], vb = {
  key: 2,
  role: "alert"
}, mb = {
  key: 3,
  role: "status"
}, hb = ["inert"], yb = { key: 0 }, pb = { value: "" }, gb = ["disabled", "value"], bb = {
  key: 1,
  class: "pair"
}, kb = {
  key: 0,
  class: "tax-asset"
}, wb = {
  key: 1,
  class: "tax-asset"
}, Cb = ["value"], $b = { key: 0 }, Sb = { class: "term-actions" }, xb = {
  type: "submit",
  class: "add-action"
}, Vb = ["aria-pressed", "onClick"], Ib = { key: 0 }, Pb = ["value"], Tb = { key: 0 }, Ab = { key: 1 }, Ub = ["value"], Eb = ["onUpdate:modelValue"], Ob = ["value"], Rb = ["onUpdate:modelValue", "inputmode"], Mb = /* @__PURE__ */ zl({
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
    ], n = U("category"), a = U([]), i = U([]), s = U(), o = U(""), v = U(!1), d = U(""), r = U(""), h = U(!1), y = U([]), g = U(), w = U(), S = U(""), V = U(""), b = ee(() => {
      const H = [];
      function I(T, k) {
        for (const $ of T) {
          const Y = k + $.name;
          H.push({ id: $.id, name: Y }), I($.children || [], Y + " / ");
        }
      }
      return I(i.value, ""), H;
    }), E = ee(() => a.value.filter((H) => H.kind === "brand")), R = ee(() => a.value.filter((H) => H.kind === "attribute")), x = ee(() => {
      const H = new Map(b.value.map((I) => [I.id, I.name]));
      return a.value.filter((I) => I.kind === n.value).map((I) => {
        var T;
        return {
          id: I.id,
          name: I.name,
          slug: I.slug,
          position: I.position,
          parent: H.get(I.parent || "") || e.t("ریشه", "Root"),
          type: ((T = l.find(([k]) => k === I.type)) == null ? void 0 : T[1]) || "—"
        };
      });
    }), L = ee(() => [
      { key: "name", label: e.t("نام", "Name") },
      ...n.value === "category" ? [{ key: "parent", label: e.t("مسیر والد", "Parent path") }] : [],
      ...n.value === "attribute" ? [{ key: "type", label: e.t("نوع مقدار", "Value type") }] : [{ key: "slug", label: e.t("نامک", "Slug") }],
      { key: "position", label: e.t("ترتیب", "Position"), type: "number" }
    ]);
    function N(H) {
      var k;
      const I = new Map(a.value.map(($) => [$.id, $.parent])), T = /* @__PURE__ */ new Set();
      for (; H && !T.has(H); ) {
        if (H === ((k = s.value) == null ? void 0 : k.id)) return !0;
        T.add(H), H = I.get(H) || "";
      }
      return !1;
    }
    async function D(H, I = "GET", T) {
      const k = await fetch("/api/v1/catalog/" + H, {
        method: I,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(T),
        cache: "no-store"
      });
      if (!k.ok) throw k.status;
      if (k.status !== 204) return k.json();
    }
    async function M(H) {
      if (!v.value) {
        v.value = !0, d.value = "", r.value = "";
        try {
          await H();
        } catch (I) {
          r.value = I === 409 ? e.t(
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
          v.value = !1;
        }
      }
    }
    async function G() {
      const H = await D("taxonomy");
      a.value = H.terms, i.value = H.tree, h.value = !0;
    }
    function K(H = "") {
      var T;
      const I = a.value.find((k) => k.id === H);
      s.value = I ? { ...I, parent: I.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: n.value,
        ...n.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((T = I == null ? void 0 : I.options) == null ? void 0 : T.join(`
`)) || "";
    }
    function me(H) {
      M(async () => {
        n.value = H, s.value = void 0, g.value = void 0, w.value = void 0, await G(), H === "group" && await de("");
      });
    }
    function he() {
      M(async () => {
        const H = { ...s.value };
        H.kind === "attribute" && (H.options = H.type === "choice" ? o.value.split(/\r?\n/).map((I) => I.trim()).filter(Boolean) : []), await D(H.id ? "terms/" + H.id : "terms", H.id ? "PUT" : "POST", H), s.value = void 0, await G(), d.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function ye(H) {
      const I = a.value.find((T) => T.id === H);
      await Xt(e.t("حذف شود؟ ", "Delete? ") + I.name) && M(async () => {
        await D("terms/" + I.id, "DELETE", { revision: I.revision }), s.value = void 0, await G(), d.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function de(H) {
      const I = await D(
        "groups?" + (H ? "after=" + H + "&" : "") + "q=" + encodeURIComponent(S.value)
      );
      y.value = I, V.value = H, g.value = void 0, w.value = void 0;
    }
    function W(H) {
      M(async () => {
        const I = await D("groups/" + H.id);
        g.value = H, w.value = I;
      });
    }
    function _() {
      M(async () => {
        const H = w.value, I = Object.fromEntries(
          Object.entries(H.values).filter(([, T]) => T == null ? void 0 : T.trim())
        );
        await D("groups/" + g.value.id, "PUT", {
          ...H,
          values: I,
          primary: H.categories.length === 1 ? H.categories[0] : H.categories.length ? H.primary : ""
        }), H.revision++, d.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (H, I) => {
      var T, k;
      return u(), m("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: I[21] || (I[21] = ($) => {
          $.target.open && !h.value && me("category");
        })
      }, [
        f("summary", null, c(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        s.value ? (u(), m("div", cb, [
          f("strong", null, c(s.value.id ? e.t("ویرایش", "Edit") : e.t("افزودن", "Add")) + " · " + c((T = t.find(($) => $[0] === n.value)) == null ? void 0 : T[1]), 1),
          f("button", {
            class: "return-list",
            "aria-label": e.t("بازگشت به فهرست", "Back to list"),
            onClick: I[2] || (I[2] = ($) => s.value = void 0)
          }, [
            j(De, { name: "chevron-left" })
          ], 8, fb)
        ])) : (u(), m("div", ob, [
          j(Qe, null, {
            default: ae(() => [
              f("select", {
                class: "resource-list",
                value: n.value,
                disabled: v.value,
                "aria-label": e.t("نوع فهرست", "List type"),
                onChange: I[0] || (I[0] = ($) => me($.target.value))
              }, [
                (u(), m(q, null, se(t, ([$, Y]) => f("option", {
                  key: $,
                  value: $
                }, c(Y), 9, rb)), 64))
              ], 40, ub)
            ]),
            _: 1
          }),
          n.value !== "group" ? (u(), m("button", {
            key: 0,
            type: "button",
            class: "add-action",
            disabled: v.value,
            onClick: I[1] || (I[1] = ($) => K())
          }, [
            j(De, { name: "plus" }),
            z(c(e.t("افزودن", "Add")), 1)
          ], 8, db)) : A("", !0)
        ])),
        r.value ? (u(), m("p", vb, c(r.value), 1)) : A("", !0),
        d.value ? (u(), m("p", mb, c(d.value), 1)) : A("", !0),
        h.value ? (u(), m("div", {
          key: 4,
          class: "tax-grid",
          inert: v.value
        }, [
          n.value !== "group" ? (u(), m(q, { key: 0 }, [
            s.value ? (u(), m("form", {
              key: s.value.id,
              class: "term-editor",
              onSubmit: Ne(he, ["prevent"])
            }, [
              j(_e, {
                modelValue: s.value.name,
                "onUpdate:modelValue": I[4] || (I[4] = ($) => s.value.name = $),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              j(_e, {
                modelValue: s.value.slug,
                "onUpdate:modelValue": I[5] || (I[5] = ($) => s.value.slug = $),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              j(_e, {
                modelValue: s.value.position,
                "onUpdate:modelValue": I[6] || (I[6] = ($) => s.value.position = $),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              n.value === "category" ? (u(), m("label", yb, [
                z(c(e.t("والد", "Parent")), 1),
                j(Qe, null, {
                  default: ae(() => [
                    ge(f("select", {
                      "onUpdate:modelValue": I[7] || (I[7] = ($) => s.value.parent = $)
                    }, [
                      f("option", pb, c(e.t("ریشه", "Root")), 1),
                      (u(!0), m(q, null, se(b.value, ($) => (u(), m("option", {
                        key: $.id,
                        disabled: N($.id),
                        value: $.id
                      }, c($.name), 9, gb))), 128))
                    ], 512), [
                      [st, s.value.parent]
                    ])
                  ]),
                  _: 1
                })
              ])) : A("", !0),
              n.value !== "attribute" ? (u(), m("div", bb, [
                j(_e, {
                  modelValue: s.value.image,
                  "onUpdate:modelValue": I[8] || (I[8] = ($) => s.value.image = $),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                j(_e, {
                  modelValue: s.value.icon,
                  "onUpdate:modelValue": I[9] || (I[9] = ($) => s.value.icon = $),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                j(Ha, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: I[10] || (I[10] = ($) => {
                    s.value && (s.value.image = $);
                  })
                }, null, 8, ["t", "label"]),
                j(Ha, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: I[11] || (I[11] = ($) => {
                    s.value && (s.value.icon = $);
                  })
                }, null, 8, ["t", "label"]),
                s.value.image ? (u(), m("small", kb, "media/taxonomy/" + c(s.value.image) + ".webp", 1)) : A("", !0),
                s.value.icon ? (u(), m("small", wb, "media/icons/" + c(s.value.icon) + ".webp", 1)) : A("", !0)
              ])) : (u(), m(q, { key: 2 }, [
                f("label", null, [
                  z(c(e.t("نوع مقدار", "Value type")), 1),
                  j(Qe, null, {
                    default: ae(() => [
                      ge(f("select", {
                        "onUpdate:modelValue": I[12] || (I[12] = ($) => s.value.type = $)
                      }, [
                        (u(), m(q, null, se(l, ([$, Y]) => f("option", {
                          key: $,
                          value: $
                        }, c(Y), 9, Cb)), 64))
                      ], 512), [
                        [st, s.value.type]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                s.value.type === "choice" ? (u(), m("label", $b, [
                  z(c(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                  ge(f("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": I[13] || (I[13] = ($) => o.value = $)
                  }, null, 512), [
                    [qe, o.value]
                  ])
                ])) : A("", !0)
              ], 64)),
              f("div", Sb, [
                f("button", xb, [
                  j(De, { name: "check" }),
                  z(c(e.t("ذخیره", "Save")), 1)
                ])
              ])
            ], 32)) : (u(), ue(Il, {
              key: n.value,
              columns: L.value,
              rows: x.value,
              title: (k = t.find(($) => $[0] === n.value)) == null ? void 0 : k[1],
              "row-key": "id",
              views: ["table", "cards"],
              features: { actions: !0, filters: !0 },
              locale: e.t("fa", "en"),
              onOpen: I[3] || (I[3] = ($) => K($.id))
            }, {
              actions: ae(({ row: $ }) => [
                j($t, {
                  icon: "pencil",
                  label: e.t("ویرایش", "Edit"),
                  onClick: (Y) => K($.id)
                }, null, 8, ["label", "onClick"]),
                j($t, {
                  icon: "trash",
                  tone: "danger",
                  label: e.t("حذف", "Delete"),
                  onClick: (Y) => ye($.id)
                }, null, 8, ["label", "onClick"])
              ]),
              _: 1
            }, 8, ["columns", "rows", "title", "locale"]))
          ], 64)) : (u(), m(q, { key: 1 }, [
            f("div", null, [
              f("form", {
                class: "tax-search",
                onSubmit: I[15] || (I[15] = Ne(($) => M(() => de("")), ["prevent"]))
              }, [
                j(_e, {
                  modelValue: S.value,
                  "onUpdate:modelValue": I[14] || (I[14] = ($) => S.value = $),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                f("button", null, c(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              f("ul", null, [
                (u(!0), m(q, null, se(y.value, ($) => {
                  var Y;
                  return u(), m("li", {
                    key: $.id
                  }, [
                    f("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": $.id === ((Y = g.value) == null ? void 0 : Y.id),
                      onClick: (Oe) => W($)
                    }, c($.name) + " · " + c($.id), 9, Vb)
                  ]);
                }), 128))
              ]),
              y.value.length ? A("", !0) : (u(), m("p", Ib, c(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              V.value ? (u(), m("button", {
                key: 1,
                class: "link",
                onClick: I[16] || (I[16] = ($) => M(() => de("")))
              }, c(e.t("از ابتدا", "First page")), 1)) : A("", !0),
              y.value.length === 50 ? (u(), m("button", {
                key: 2,
                onClick: I[17] || (I[17] = ($) => M(() => de(y.value.at(-1).id)))
              }, c(e.t("ادامه", "More")), 1)) : A("", !0)
            ]),
            w.value && g.value ? (u(), m("form", {
              key: 0,
              onSubmit: Ne(_, ["prevent"])
            }, [
              f("h2", null, c(g.value.name), 1),
              f("label", null, [
                z(c(e.t("برند", "Brand")), 1),
                j(Qe, null, {
                  default: ae(() => [
                    ge(f("select", {
                      "onUpdate:modelValue": I[18] || (I[18] = ($) => w.value.brand = $)
                    }, [
                      I[22] || (I[22] = f("option", { value: "" }, "—", -1)),
                      (u(!0), m(q, null, se(E.value, ($) => (u(), m("option", {
                        key: $.id,
                        value: $.id
                      }, c($.name), 9, Pb))), 128))
                    ], 512), [
                      [st, w.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              b.value.length ? (u(), m("fieldset", Tb, [
                f("legend", null, c(e.t("دسته‌ها", "Categories")), 1),
                (u(!0), m(q, null, se(b.value, ($) => (u(), ue(fl, {
                  key: $.id,
                  value: $.id,
                  modelValue: w.value.categories,
                  "onUpdate:modelValue": I[19] || (I[19] = (Y) => w.value.categories = Y)
                }, {
                  default: ae(() => [
                    z(c($.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : A("", !0),
              w.value.categories.length > 1 ? (u(), m("label", Ab, [
                z(c(e.t("دستهٔ اصلی", "Primary category")), 1),
                j(Qe, null, {
                  default: ae(() => [
                    ge(f("select", {
                      required: "",
                      "onUpdate:modelValue": I[20] || (I[20] = ($) => w.value.primary = $)
                    }, [
                      (u(!0), m(q, null, se(b.value.filter(
                        ($) => w.value.categories.includes($.id)
                      ), ($) => (u(), m("option", {
                        key: $.id,
                        value: $.id
                      }, c($.name), 9, Ub))), 128))
                    ], 512), [
                      [st, w.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : A("", !0),
              (u(!0), m(q, null, se(R.value, ($) => (u(), m("label", {
                key: $.id
              }, [
                z(c($.name) + " ", 1),
                $.type === "choice" || $.type === "boolean" ? (u(), ue(Qe, { key: 0 }, {
                  default: ae(() => [
                    ge(f("select", {
                      "onUpdate:modelValue": (Y) => w.value.values[$.id] = Y
                    }, [
                      I[23] || (I[23] = f("option", { value: "" }, "—", -1)),
                      (u(!0), m(q, null, se($.type === "choice" ? $.options : ["true", "false"], (Y) => (u(), m("option", {
                        key: Y,
                        value: Y
                      }, c($.type === "boolean" ? Y === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : Y), 9, Ob))), 128))
                    ], 8, Eb), [
                      [st, w.value.values[$.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : ge((u(), m("input", {
                  key: 1,
                  "onUpdate:modelValue": (Y) => w.value.values[$.id] = Y,
                  inputmode: $.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, Rb)), [
                  [qe, w.value.values[$.id]]
                ])
              ]))), 128)),
              f("button", null, c(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
            ], 32)) : A("", !0)
          ], 64))
        ], 8, hb)) : A("", !0)
      ], 32);
    };
  }
}), Nb = (e) => () => ve(Mb, { t: e }), jb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Nb
}, Symbol.toStringTag, { value: "Module" })), Db = xt("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), Lb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Db
}, Symbol.toStringTag, { value: "Module" })), qb = { class: "home-editor" }, Fb = ["disabled"], Bb = ["onUpdate:modelValue"], zb = ["onUpdate:modelValue"], Hb = { key: 0 }, Wb = ["onUpdate:modelValue", "required"], Kb = { value: "" }, Jb = ["value"], Gb = ["value"], Xb = ["disabled", "onClick"], Yb = ["disabled", "onClick"], Qb = ["onClick"], Zb = ["disabled", "onClick"], _b = ["onClick"], e1 = ["value"], t1 = ["disabled"], l1 = { role: "status" }, a1 = ["disabled"], ss = "/api/v1/themes/home", n1 = /* @__PURE__ */ zl({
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
        const [r, h] = await Promise.all([
          fetch(ss),
          fetch("/api/v1/content")
        ]);
        if (!r.ok || !h.ok) throw Error();
        l.value = await r.json(), n.value = await h.json(), i.value = "";
      } catch {
        i.value = e.t("دریافت بخش‌ها ممکن نشد.", "Could not load sections.");
      } finally {
        s.value = !1;
      }
    }
    async function v() {
      s.value = !0;
      try {
        const r = await fetch(ss, {
          method: "PUT",
          headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
          body: JSON.stringify(l.value)
        });
        if (r.status === 409) {
          i.value = e.t(
            "نسخه تغییر کرده است. ابتدا بازخوانی کنید.",
            "Layout changed. Reload first."
          );
          return;
        }
        if (!r.ok || !l.value) throw Error();
        l.value.revision++, i.value = e.t("چیدمان منتشر شد.", "Layout published.");
      } catch {
        i.value = e.t("تنظیمات ذخیره نشد.", "Could not save layout.");
      } finally {
        s.value = !1;
      }
    }
    function d(r, h) {
      const y = l.value.sections;
      y.splice(r + h, 0, y.splice(r, 1)[0]);
    }
    return St(o), (r, h) => (u(), m("details", qb, [
      f("summary", null, c(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      f("p", null, c(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      l.value ? (u(), m("form", {
        key: 0,
        onSubmit: Ne(v, ["prevent"])
      }, [
        f("fieldset", { disabled: s.value }, [
          (u(!0), m(q, null, se(l.value.sections, (y, g) => (u(), m("div", {
            key: g,
            class: "section-row"
          }, [
            f("strong", null, c(g + 1) + " · " + c(t[y.kind]), 1),
            f("label", null, [
              z(c(e.t("عنوان دلخواه", "Heading")), 1),
              ge(f("input", {
                "onUpdate:modelValue": (w) => y.heading = w,
                maxlength: "90"
              }, null, 8, Bb), [
                [qe, y.heading]
              ])
            ]),
            f("label", null, [
              z(c(y.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              ge(f("input", {
                type: "number",
                "onUpdate:modelValue": (w) => y.limit = w,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, zb), [
                [
                  qe,
                  y.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(y.kind) ? (u(), m("label", Hb, [
              z(c(e.t("منبع", "Source")) + " ", 1),
              j(Qe, null, {
                default: ae(() => [
                  ge(f("select", {
                    "onUpdate:modelValue": (w) => y.target = w,
                    required: y.kind === "showcase"
                  }, [
                    f("option", Kb, c(y.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (u(!0), m(q, null, se(n.value.filter(
                      (w) => w.kind === (y.kind === "showcase" ? "collection" : y.kind)
                    ), (w) => (u(), m("option", {
                      key: w.id,
                      value: w.id
                    }, c(w.title), 9, Jb))), 128)),
                    y.target && !n.value.some((w) => w.id === y.target) ? (u(), m("option", {
                      key: 0,
                      value: y.target,
                      disabled: ""
                    }, c(e.t("حذف شده", "Deleted")), 9, Gb)) : A("", !0)
                  ], 8, Wb), [
                    [st, y.target]
                  ])
                ]),
                _: 2
              }, 1024)
            ])) : A("", !0),
            f("nav", null, [
              f("button", {
                class: "link",
                type: "button",
                disabled: !g,
                onClick: (w) => d(g, -1)
              }, c(e.t("بالاتر", "Up")), 9, Xb),
              f("button", {
                class: "link",
                type: "button",
                disabled: g === l.value.sections.length - 1,
                onClick: (w) => d(g, 1)
              }, c(e.t("پایین‌تر", "Down")), 9, Yb),
              y.kind !== "products" ? (u(), m(q, { key: 0 }, [
                f("button", {
                  class: "link",
                  type: "button",
                  onClick: (w) => y.hidden = !y.hidden
                }, c(y.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, Qb),
                f("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (w) => l.value.sections.splice(g + 1, 0, { ...y })
                }, c(e.t("تکثیر", "Duplicate")), 9, Zb),
                f("button", {
                  class: "link",
                  type: "button",
                  onClick: (w) => l.value.sections.splice(g, 1)
                }, c(e.t("حذف", "Delete")), 9, _b)
              ], 64)) : A("", !0)
            ])
          ]))), 128)),
          f("label", null, [
            z(c(e.t("بخش جدید", "New section")), 1),
            j(Qe, null, {
              default: ae(() => [
                ge(f("select", {
                  "onUpdate:modelValue": h[0] || (h[0] = (y) => a.value = y)
                }, [
                  (u(!0), m(q, null, se(Object.keys(t).filter((y) => y !== "products"), (y) => (u(), m("option", {
                    key: y,
                    value: y
                  }, c(t[y]), 9, e1))), 128))
                ], 512), [
                  [st, a.value]
                ])
              ]),
              _: 1
            })
          ]),
          f("nav", null, [
            f("button", {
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
            }, c(e.t("افزودن بخش", "Add section")), 9, t1),
            f("button", null, c(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, Fb)
      ], 32)) : A("", !0),
      f("p", l1, c(i.value), 1),
      f("button", {
        type: "button",
        disabled: s.value,
        class: "link",
        onClick: o
      }, c(e.t("بازخوانی", "Reload")), 9, a1)
    ]));
  }
}), i1 = { class: "theme-panel" }, s1 = ["disabled"], o1 = { role: "status" }, u1 = { key: 0 }, r1 = ["href"], d1 = ["disabled"], c1 = ["disabled", "onClick"], os = "/api/v1/themes", f1 = /* @__PURE__ */ zl({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = U(), l = U(!1), n = U(""), a = U(), i = ee(() => {
      var d;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((d = t.value) == null ? void 0 : d.themes) ?? []
      ];
    });
    async function s() {
      const d = await fetch(os);
      if (!d.ok) throw Error();
      t.value = await d.json();
    }
    async function o(d, r) {
      var h;
      if (!l.value) {
        l.value = !0, n.value = "";
        try {
          if (d !== void 0) {
            const y = await fetch(os + d, {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": r ? "application/zip" : "application/json"
              },
              body: r ?? JSON.stringify({ revision: (h = t.value) == null ? void 0 : h.revision })
            });
            if (y.status === 409)
              n.value = r ? e.t("این نسخه قبلاً نصب شده است.", "Already installed.") : e.t(
                "وضعیت تغییر کرده است. دوباره بررسی کنید.",
                "State changed. Review again."
              );
            else if (y.status === 400 || y.status === 413)
              n.value = e.t(
                "ساختار یا اندازهٔ بسته مجاز نیست.",
                "Invalid archive or size."
              );
            else if (y.ok) n.value = r ? e.t(
              "نصب شد. قالب فعال تغییری نکرد.",
              "Installed. Active theme unchanged."
            ) : e.t("قالب فروشگاه تغییر کرد.", "Storefront theme changed."), r && a.value && (a.value = void 0);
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
    function v() {
      const d = a.value;
      d && o("", d);
    }
    return St(() => o()), (d, r) => (u(), m("div", i1, [
      j(n1, { t: e.t }, null, 8, ["t"]),
      f("form", {
        onSubmit: Ne(v, ["prevent"])
      }, [
        j(vi, {
          modelValue: a.value,
          "onUpdate:modelValue": r[0] || (r[0] = (h) => a.value = h),
          disabled: l.value,
          accept: ".zip",
          limit: 262144,
          label: e.t("قالب ZIP معتبر تا ۲۵۶ کیلوبایت", "Trusted ZIP up to 256 KiB")
        }, null, 8, ["modelValue", "disabled", "label"]),
        f("button", {
          class: "add-action",
          disabled: l.value || !a.value
        }, c(e.t("نصب قالب", "Install theme")), 9, s1)
      ], 32),
      f("p", o1, c(n.value), 1),
      t.value ? (u(!0), m(q, { key: 0 }, se(i.value, (h) => (u(), m("div", {
        class: "theme-version",
        key: h.id
      }, [
        f("strong", null, [
          f("bdi", null, c(h.name), 1),
          r[3] || (r[3] = z()),
          f("bdi", null, c(h.version), 1)
        ]),
        t.value.active === h.id ? (u(), m("small", u1, c(e.t("فعال", "Active")), 1)) : A("", !0),
        f("a", {
          href: "/?theme_preview=" + h.id,
          target: "_blank",
          rel: "noopener"
        }, c(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, r1),
        t.value.previous === h.id ? (u(), m("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: r[1] || (r[1] = (y) => o("/rollback"))
        }, c(e.t("بازگشت به این نسخه", "Restore this version")), 9, d1)) : t.value.active !== h.id ? (u(), m("button", {
          key: 2,
          disabled: l.value,
          onClick: (y) => o("/" + h.id + "/activate")
        }, c(e.t("فعال‌سازی", "Activate")), 9, c1)) : A("", !0)
      ]))), 128)) : l.value ? A("", !0) : (u(), m("button", {
        key: 1,
        onClick: r[2] || (r[2] = (h) => o())
      }, c(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), v1 = (e) => {
  const t = U(!1);
  return () => ve("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ve("summary", e("قالب فروشگاه", "Themes")),
    t.value ? ve(f1, { t: e }) : null
  ]);
}, m1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: v1
}, Symbol.toStringTag, { value: "Module" })), h1 = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": Dy, "./pages/cities.ts": Hy, "./pages/connections.ts": Ky, "./pages/content.ts": ug, "./pages/coupons.ts": dg, "./pages/customers.ts": fg, "./pages/inventory.ts": mg, "./pages/invoices.ts": yg, "./pages/library.ts": gg, "./pages/licenses.ts": kg, "./pages/locations.ts": Cg, "./pages/messages.ts": Sg, "./pages/navigation.ts": Vg, "./pages/orders.ts": Pg, "./pages/payments.ts": Ag, "./pages/popular.ts": Eg, "./pages/products.ts": jg, "./pages/provinces.ts": Lg, "./pages/ratings.ts": _g, "./pages/referrals.ts": tb, "./pages/reviews.ts": nb, "./pages/support.ts": sb, "./pages/taxonomy.ts": jb, "./pages/team.ts": Lb, "./pages/themes.ts": m1 });
function y1(e, t) {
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
  for (const v of e) {
    const d = h1["./pages/" + v + ".ts"];
    if (!d) continue;
    const r = d.placement === "after" ? i : a, h = n[v];
    h && !l.includes("owner") && !l.includes(h[0] + ".write") ? r.push(xt(h[0], v, h[1], h[2], h[3])(t)) : r.push(d.default(t));
  }
  return { before: a, after: i };
}
const p1 = ["role"], g1 = {
  "aria-hidden": "true",
  width: "100",
  height: "76",
  viewBox: "0 0 100 76",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": "2"
}, b1 = ["stroke"], k1 = {
  key: 0,
  d: "M69 40v7m0 5h.1"
}, w1 = {
  key: 1,
  d: "m79 56 10 10"
}, Cn = {
  __name: "Empty",
  props: { title: String, error: Boolean },
  setup(e) {
    return (t, l) => (u(), m("div", {
      class: "lab-result",
      role: e.error ? "alert" : "status"
    }, [
      it(t.$slots, "icon", {}, () => [
        (u(), m("svg", g1, [
          l[1] || (l[1] = So('<ellipse cx="49" cy="67" rx="38" ry="4" fill="var(--soft)"></ellipse><g stroke="var(--primary-text)"><path d="M22 20q0-5 5-5h13l6 7h27q5 0 5 5v30H22Z" fill="var(--primary-soft)"></path><rect x="30" y="12" width="37" height="41" rx="4" fill="var(--bg)" transform="rotate(-7 49 32)"></rect><path d="m38 23 19-2m-18 9 12-1" opacity=".6"></path><path d="M16 36q-1-4 4-4h52q4 0 5 4l4 24H25q-4 0-5-4Z" fill="var(--primary-soft)"></path></g><path d="M12 16h8m-4-4v8m62-8 3-4m3 11 5-1" stroke="var(--accent)"></path>', 3)),
          f("g", {
            stroke: e.error ? "var(--danger-text)" : "var(--primary-text)",
            "stroke-width": "3"
          }, [
            l[0] || (l[0] = f("circle", {
              cx: "69",
              cy: "46",
              r: "13",
              fill: "var(--bg)"
            }, null, -1)),
            e.error ? (u(), m("path", k1)) : (u(), m("path", w1))
          ], 8, b1)
        ]))
      ]),
      f("strong", null, c(e.title), 1),
      it(t.$slots, "default")
    ], 8, p1));
  }
}, C1 = ["aria-label", "aria-pressed"], $1 = {
  __name: "ChartPoint",
  props: { label: String, selected: Boolean, percent: Number, bar: Boolean },
  setup(e) {
    return (t, l) => (u(), m("button", {
      type: "button",
      "aria-label": e.label,
      "aria-pressed": e.selected
    }, [
      f("i", {
        class: at({ bar: e.bar }),
        style: rl({ "--v": e.percent + "%" }),
        "aria-hidden": "true"
      }, null, 6),
      f("span", null, [
        it(t.$slots, "default")
      ])
    ], 8, C1));
  }
}, S1 = ["data-tone"], x1 = { key: 0 }, V1 = { key: 1 }, I1 = {
  __name: "MetricCard",
  props: {
    title: String,
    icon: String,
    value: String,
    tone: String,
    unit: String,
    description: String,
    stacked: Boolean
  },
  setup(e) {
    return (t, l) => (u(), m("article", {
      class: at(["metric-card", { stacked: e.stacked }]),
      "data-tone": e.tone
    }, [
      e.icon ? (u(), ue(De, {
        key: 0,
        name: e.icon
      }, null, 8, ["name"])) : A("", !0),
      f("span", null, c(e.title), 1),
      f("strong", null, [
        f("bdi", null, c(e.value), 1),
        e.unit ? (u(), m("small", x1, c(e.unit), 1)) : A("", !0)
      ]),
      e.description ? (u(), m("small", V1, c(e.description), 1)) : A("", !0)
    ], 10, S1));
  }
}, P1 = { class: "dash-title" }, T1 = { class: "dash-identity" }, A1 = {
  key: 0,
  class: "dash-store"
}, U1 = {
  key: 0,
  role: "status"
}, E1 = {
  key: 0,
  href: "#orders"
}, O1 = { class: "metrics" }, R1 = { class: "plots" }, M1 = { class: "order-amounts" }, N1 = { class: "amount-heading" }, j1 = { id: "amount-title" }, D1 = {
  class: "amount-caption",
  "aria-live": "polite"
}, L1 = { class: "amount-plot" }, q1 = {
  class: "amount-scale",
  "aria-hidden": "true"
}, F1 = { key: 0 }, B1 = { key: 1 }, z1 = {
  class: "amount-bars",
  role: "group",
  "aria-labelledby": "amount-title"
}, H1 = { class: "ring" }, W1 = {
  "aria-hidden": "true",
  viewBox: "0 0 100 100"
}, K1 = ["stroke-dasharray"], J1 = { class: "order-key" }, G1 = { class: "latest" }, X1 = ["aria-label"], Y1 = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, l = U(), n = U(!1), a = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", s = i ? e.t("تومان", "Toman") : e.t("ریال", "Rial"), o = (N) => a.format(N / (i ? 10 : 1)), v = (N) => o(N) + " " + s, d = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), r = ee(() => {
      var N;
      return ((N = l.value) == null ? void 0 : N.items) || [];
    }), h = ee(() => r.value.filter((N) => N.closed).length), y = new Intl.NumberFormat(document.documentElement.lang, { style: "percent", maximumFractionDigits: 1 }), g = ee(() => l.value.totalCount > r.value.length), w = ee(() => [
      [
        "shopping-bag",
        "info",
        e.t("کل سفارش‌ها", "All orders"),
        a.format(l.value.totalCount)
      ],
      [
        "wallet",
        "primary",
        g.value ? e.t("مبلغ سفارش‌های اخیر", "Recent order total") : e.t("مبلغ سفارش‌ها", "Order total"),
        o(r.value.reduce((N, D) => N + V(D), 0)),
        s
      ],
      [
        "package",
        "warning",
        g.value ? e.t("باز از سفارش‌های اخیر", "Recent open orders") : e.t("سفارش باز", "Open orders"),
        a.format(r.value.length - h.value)
      ],
      [
        "badge-check",
        "success",
        g.value ? e.t("بسته از سفارش‌های اخیر", "Recent closed orders") : e.t("سفارش بسته", "Closed orders"),
        a.format(h.value)
      ]
    ]), S = U(0), V = (N) => N.netPrice ?? N.price, b = ee(() => Math.max(0, ...r.value.map(V)));
    function E(N, D) {
      return [
        N.number || e.t("سفارش", "Order") + " " + a.format(D + 1),
        d.format(new Date(N.date)),
        v(V(N))
      ].join(" · ");
    }
    function R(N, D) {
      const M = { Home: 0, End: r.value.length - 1 }, G = N.currentTarget.matches(":dir(rtl)");
      M.ArrowRight = D + (G ? -1 : 1), M.ArrowLeft = D + (G ? 1 : -1), Object.hasOwn(M, N.key) && (N.preventDefault(), S.value = Math.max(0, Math.min(r.value.length - 1, M[N.key])), N.currentTarget.parentElement.children[S.value].focus());
    }
    function x(N) {
      var D;
      location.hash = "orders", (D = document.getElementById("orders")) == null || D.dispatchEvent(new CustomEvent("record", {
        detail: { path: "/v1/api/Order/{id}", key: "id", value: N }
      }));
    }
    async function L() {
      n.value = !1;
      try {
        l.value = await We("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        n.value = !0;
      }
    }
    return St(() => {
      e.pages.has("orders") && L();
    }), (N, D) => (u(), m(q, null, [
      f("div", P1, [
        f("div", null, [
          f("div", T1, [
            f("h1", null, c(e.t("پیشخوان", "Overview")), 1),
            B(t) ? (u(), m("span", A1, [
              j(De, {
                name: "store",
                size: 16
              }),
              f("bdi", null, c(B(t)), 1)
            ])) : A("", !0)
          ]),
          e.pages.has("orders") && !n.value ? (u(), m("small", U1, [
            l.value ? r.value.length && g.value ? (u(), m(q, { key: 1 }, [
              z(c(e.t("مبنای مبلغ و وضعیت", "Amount and status cover")) + " " + c(B(a).format(r.value.length)) + " " + c(e.t("سفارش اخیر از", "latest orders of")) + " " + c(B(a).format(l.value.totalCount)), 1)
            ], 64)) : r.value.length ? (u(), m(q, { key: 2 }, [
              z(c(e.t("گزارش همهٔ سفارش‌ها", "Report covers all orders")), 1)
            ], 64)) : A("", !0) : (u(), m(q, { key: 0 }, [
              z(c(e.t("در حال دریافت سفارش‌ها…", "Loading orders…")), 1)
            ], 64))
          ])) : A("", !0)
        ]),
        e.pages.has("orders") ? (u(), m("a", E1, [
          z(c(e.t("مدیریت سفارش‌ها", "Manage orders")), 1),
          j(De, {
            name: "chevron-left",
            size: 16
          })
        ])) : A("", !0)
      ]),
      e.pages.has("orders") ? n.value ? (u(), ue(Cn, {
        key: 1,
        error: "",
        title: e.t("دریافت سفارش‌ها ناموفق بود.", "Could not load orders.")
      }, {
        default: ae(() => [
          j(Ze, {
            class: "dash-retry",
            onClick: L
          }, {
            default: ae(() => [
              z(c(e.t("تلاش دوباره", "Retry")), 1)
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["title"])) : l.value ? (u(), m(q, { key: 2 }, [
        f("div", O1, [
          (u(!0), m(q, null, se(w.value, ([M, G, K, me, he]) => (u(), ue(I1, {
            key: M,
            stacked: "",
            icon: M,
            title: K,
            tone: G,
            value: me,
            unit: he
          }, null, 8, ["icon", "title", "tone", "value", "unit"]))), 128))
        ]),
        r.value.length ? (u(), m(q, { key: 0 }, [
          f("div", R1, [
            f("article", M1, [
              f("div", N1, [
                f("h2", j1, c(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
                f("strong", null, c(v(V(r.value[S.value]))), 1)
              ]),
              f("div", D1, [
                f("bdi", null, c(r.value[S.value].number || e.t("سفارش", "Order") + " " + B(a).format(S.value + 1)), 1),
                z(" · " + c(B(d).format(new Date(r.value[S.value].date))) + " · " + c(e.t("از جدید به قدیم", "Newest first")), 1)
              ]),
              f("div", L1, [
                f("div", q1, [
                  f("span", null, c(B(a).format(b.value / (i ? 10 : 1))), 1),
                  b.value ? (u(), m("span", F1, c(B(a).format(b.value / (i ? 20 : 2))), 1)) : A("", !0),
                  b.value ? (u(), m("span", B1, c(B(a).format(0)), 1)) : A("", !0)
                ]),
                f("div", z1, [
                  (u(!0), m(q, null, se(r.value, (M, G) => (u(), ue($1, {
                    key: M.id,
                    bar: "",
                    label: E(M, G),
                    selected: G === S.value,
                    percent: b.value ? V(M) * 100 / b.value : 0,
                    tabindex: G === S.value ? 0 : -1,
                    onClick: (K) => S.value = G,
                    onKeydown: (K) => R(K, G)
                  }, {
                    default: ae(() => [
                      z(c(B(a).format(G + 1)), 1)
                    ]),
                    _: 2
                  }, 1032, ["label", "selected", "percent", "tabindex", "onClick", "onKeydown"]))), 128))
                ])
              ])
            ]),
            f("article", null, [
              f("h2", null, c(e.t("وضعیت سفارش‌ها", "Order breakdown")), 1),
              f("div", H1, [
                (u(), m("svg", W1, [
                  D[0] || (D[0] = f("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    stroke: "var(--warning)"
                  }, null, -1)),
                  f("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    pathLength: "100",
                    "stroke-dasharray": h.value * 100 / r.value.length + " 100",
                    stroke: "var(--success)"
                  }, null, 8, K1)
                ])),
                f("b", null, [
                  z(c(B(a).format(r.value.length)) + " ", 1),
                  f("small", null, c(e.t("سفارش", "orders")), 1)
                ])
              ]),
              f("dl", J1, [
                (u(!0), m(q, null, se([r.value.length - h.value, h.value], (M, G) => (u(), m("div", { key: G }, [
                  f("dt", null, c(G ? e.t("بسته", "Closed") : e.t("باز", "Open")), 1),
                  f("dd", null, [
                    z(c(B(a).format(M)) + " ", 1),
                    f("bdi", null, "(" + c(B(y).format(M / r.value.length)) + ")", 1)
                  ])
                ]))), 128))
              ])
            ])
          ]),
          f("article", G1, [
            f("h2", null, c(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            f("table", {
              "aria-label": e.t("آخرین سفارش‌ها", "Recent orders")
            }, [
              f("thead", null, [
                f("tr", null, [
                  (u(!0), m(q, null, se([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (M) => (u(), m("th", { key: M }, c(M), 1))), 128))
                ])
              ]),
              f("tbody", null, [
                (u(!0), m(q, null, se(r.value.slice(0, 6), (M, G) => (u(), m("tr", {
                  key: M.id
                }, [
                  f("td", null, [
                    j(Ze, {
                      variant: "ghost",
                      class: "order-link",
                      onClick: (K) => x(M.id),
                      "aria-label": E(M, G)
                    }, {
                      default: ae(() => [
                        f("bdi", null, c(M.number || e.t("سفارش", "Order") + " " + B(a).format(G + 1)), 1),
                        j(De, {
                          name: "chevron-left",
                          size: 14
                        })
                      ]),
                      _: 2
                    }, 1032, ["onClick", "aria-label"])
                  ]),
                  f("td", null, c(B(d).format(new Date(M.date))), 1),
                  f("td", null, c(v(M.netPrice ?? M.price)), 1),
                  f("td", null, [
                    j(B(di), {
                      tone: M.closed ? "success" : "warning"
                    }, {
                      default: ae(() => [
                        z(c(M.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 1)
                      ]),
                      _: 2
                    }, 1032, ["tone"])
                  ])
                ]))), 128))
              ])
            ], 8, X1)
          ])
        ], 64)) : (u(), ue(Cn, {
          key: 1,
          title: e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")
        }, null, 8, ["title"]))
      ], 64)) : A("", !0) : (u(), ue(Cn, {
        key: 0,
        class: "dashboard-empty",
        title: e.t("هنوز گزارشی برای نمایش وجود ندارد.", "No reports to display yet.")
      }, {
        icon: ae(() => [
          j(De, {
            name: "layout-dashboard",
            size: 42
          })
        ]),
        default: ae(() => [
          f("p", null, c(e.t("گزارش‌های بخش‌های فعال و در دسترس شما اینجا نمایش داده می‌شوند.", "Reports from available modules will appear here.")), 1)
        ]),
        _: 1
      }, 8, ["title"]))
    ], 64));
  }
}, { mode: hi, unit: Q1, name: Z1 } = document.body.dataset, bl = hi === "setup", Tt = hi === "admin", Wa = U(document.documentElement.lang), Se = (e, t) => Wa.value === "fa" ? e : t, la = U(""), Ka = U(!1), yi = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), kl = U([yi()]), Ja = U(Q1 || "IRT");
function Qt(e, t, l = "text", n = {}) {
  return ve("label", [e, ve("input", { name: t, type: l, required: !0, ...n })]);
}
async function us(e, t) {
  var l;
  Ka.value = !0, la.value = "";
  try {
    const n = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (n.ok) {
      e.includes("products") ? (kl.value = [yi()], (l = document.querySelector(".create-product")) == null || l.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign("/admin");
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
function _1(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (Tt) {
    const l = kl.value.map((n, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (Ja.value === "IRT" ? 10 : 1) }));
    return us("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  us(bl ? "/setup" : "/login", Object.fromEntries(t));
}
function $n(e, t, l, n, a) {
  return ve("label", [e, ve("select", { name: t, value: n, onChange: (i) => a(i.target.value) }, l.map(([i, s]) => ve("option", { value: i }, s)))]);
}
const ek = () => Ja.value === "IRT" ? Se("تومان", "Toman") : Se("ریال", "Rial"), tk = document.querySelector("#workspace-search");
var rs, ds;
const wl = new Set((ds = (rs = document.getElementById("app")) == null ? void 0 : rs.dataset.pages) == null ? void 0 : ds.trim().split(/\s+/));
var cs, fs;
const Ga = ((fs = (cs = document.getElementById("app")) == null ? void 0 : cs.dataset.grants) == null ? void 0 : fs.split(" ")) || [], lk = Ga.includes("owner") || Ga.includes("catalog.write");
function Fo(e, t = e) {
  const l = [...t.querySelectorAll("article")], n = new Map(l.map((s) => [s.id, s.querySelector("h2").textContent])), a = l.map((s) => {
    var r;
    const o = [...s.querySelectorAll("a")].map((h) => ({ href: h.getAttribute("href"), text: h.textContent })), v = o.filter((h) => h.href.startsWith("/admin#")), d = o.filter((h) => !v.includes(h));
    return {
      id: s.id,
      name: n.get(s.id),
      guide: s.querySelector("p").textContent,
      requires: ((r = s.dataset.requires) == null ? void 0 : r.trim().split(/\s+/).filter(Boolean).map((h) => n.get(h) || h).join("، ")) || "—",
      pages: v.map((h) => h.text).join(" "),
      docs: d.map((h) => h.text).join(" "),
      controls: v,
      references: d
    };
  }), i = Dl(dv, { rows: a, t: Se });
  i.config.idPrefix = "registry", i.mount(e);
}
hi === "guides" ? Fo(document.querySelector(".module-index")) : Dl({ setup() {
  const e = y1(wl, Se);
  return () => [...e.before.map((t) => t()), Tt && (!wl.has("products") || !lk) ? null : ve("form", { id: Tt ? "products-new" : void 0, class: Tt ? "create-product" : "access-form", onSubmit: _1 }, [
    ve("small", bl ? "CARVANAK   /   01" : Z1),
    ve("h1", Tt ? Se("افزودن کالا", "New product") : bl ? Se("فروشگاه‌تان را بسازید", "Create your store") : Se("ورود مدیر", "Admin sign in")),
    ...bl ? [
      $n(Se("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], Wa.value, (t) => {
        Wa.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      Qt(Se("نام فروشگاه", "Store name"), "Name"),
      ve("div", { class: "pair" }, [$n(Se("نوع فروشگاه", "Store type"), "Kind", [["physical", Se("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), $n(Se("واحد نمایش", "Display currency"), "Unit", [["IRT", Se("تومان", "Toman")], ["IRR", Se("ریال", "Rial")]], Ja.value, (t) => Ja.value = t)]),
      Qt(Se("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...Tt ? [
      ve("a", { href: "#products" }, Se("بازگشت به کالاها", "Back to products")),
      Qt(Se("نام کالا", "Product name"), "Name"),
      ...kl.value.map((t, l) => ve("fieldset", { key: l }, [
        ve("legend", Se("قلم ", "Item ") + (l + 1)),
        ve("div", { class: "pair" }, [Qt(Se("رنگ", "Color"), "color" + l, "text", { required: !1 }), Qt(Se("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        ve("div", { class: "pair" }, [Qt(Se("قیمت", "Price") + " (" + ek() + ")", "price" + l, "number", { min: 1 }), Qt(Se("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      ve("button", { type: "button", class: "link", disabled: kl.value.length >= 100, onClick: () => kl.value.push(yi()) }, Se("+ افزودن تنوع", "+ Add variant")),
      kl.value.length > 1 ? ve("button", { type: "button", class: "link", onClick: () => kl.value.pop() }, Se("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Qt(Se("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), Qt(bl ? Se("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : Se("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: bl ? "new-password" : "current-password" })],
    la.value ? ve("span", { role: "alert" }, la.value) : null,
    ve("button", { disabled: Ka.value }, Ka.value ? "…" : Tt ? Se("انتشار کالا", "Publish product") : bl ? Se("ساخت فروشگاه", "Create store") : Se("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function Bn() {
  const e = location.hash.slice(1);
  if (!Tt || !wl.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
Tt && (Bn(), window.addEventListener("hashchange", Bn));
var vs, ms;
if (Tt) {
  let e = function() {
    document.body.classList.toggle("nav-small", !b.matches && x), V.setAttribute("aria-controls", b.matches ? S.id : s.id), V.setAttribute("aria-expanded", String(b.matches ? S.open : !x)), V.setAttribute("aria-label", b.matches ? Se("باز کردن منو", "Open menu") : x ? Se("گسترش منو", "Expand menu") : Se("جمع کردن منو", "Collapse menu"));
  }, t = function() {
    S.close(), b.matches ? (o.prepend(V), S.append(s), g.prepend(E)) : (E.remove(), R.after(s), g.prepend(V)), e();
  }, l = function(k, $, Y) {
    k.title = Y, k.setAttribute("aria-label", Y), k.classList.add("head-icon"), k.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + $ + '"/></svg>';
  }, n = function(k) {
    document.body.classList.toggle("dark", k), me.setAttribute("aria-pressed", String(k)), document.querySelectorAll('iframe[src*="?panel=1"]').forEach(($) => {
      const Y = new URL($.src);
      Y.searchParams.set("mode", k ? "dark" : "light"), $.src = Y.href;
    }), me.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (k ? "sun" : "moon") + '"/></svg>';
  }, a = function(k, $) {
    const Y = document.createElement("a");
    Y.href = $, Y.textContent = k, H.append(Y);
  }, i = function() {
    const k = location.hash.slice(1), $ = I && /^reference-[a-z]+$/.test(k) ? k.slice(10) : "", Y = $ ? "reference" : ["ratings", "reviews"].includes(k.split("?")[0]) ? k.split("?")[0] : k.startsWith("products-edit-") ? "products" : k, Oe = [...de.children].find((be) => be.id === Y && Y);
    for (const be of de.children) be.classList.toggle("current-page", be === Oe);
    document.body.classList.toggle("focused", !!Oe), document.body.classList.toggle("ds-v1", !Oe), H.replaceChildren(), _.replaceChildren();
    const Ae = Y === "products-new" ? "products" : Y, Pe = [...s.querySelectorAll("a")].find((be) => be.hash === "#" + Ae), Ke = Pe == null ? void 0 : Pe.dataset.module;
    if (Oe && (a(Se("پیشخوان", "Overview"), "#overview"), Pe && a(Pe.textContent || "", Pe.hash), I && Ke && (a("Scalar", "#reference-" + Ke), a("OpenAPI", "/admin/docs/" + Ke + "/openapi.json")), Y === "registry" && T(), $)) {
      a(Se("ماژول‌ها", "Modules"), "#registry"), a("OpenAPI", "/admin/docs/" + $ + "/openapi.json");
      const be = document.createElement("iframe");
      be.title = "Scalar · " + $, be.src = "/admin/docs/" + $ + "?panel=1&mode=" + (document.body.classList.contains("dark") ? "dark" : "light"), _.append(be);
    }
    window.scrollTo(0, 0), y(Oe ? "#" + Ae : "#overview");
  };
  const s = document.querySelector(".workbar"), o = document.querySelector("body>header"), v = document.createElement("a");
  v.href = "#overview", v.textContent = Se("پیشخوان", "Overview"), s.prepend(v);
  const d = o.querySelector('a[href="#registry"]'), r = o.querySelector('a[href="#reference-integration"]');
  d && s.append(d), r && s.append(r), (vs = o.querySelector(".brand svg")) == null || vs.remove();
  const h = s.querySelector('a[href="#popular"]');
  h && wl.has("products") && h.remove(), xd();
  const y = Wd(s, tk, Se, "carvanak.nav.v1"), g = document.createElement("div");
  g.className = "staff-card menu-brand", s.prepend(g);
  const w = document.createElement("div");
  w.className = "staff-card account-nav", Dl(Bd, { t: Se, owner: Ga.includes("owner") }).mount(w);
  const S = document.createElement("dialog");
  S.className = "nav-drawer", S.id = "management-drawer", s.id || (s.id = "management-links"), S.setAttribute("aria-label", Se("منوی مدیریت", "Management menu"));
  const V = document.createElement("button");
  V.type = "button", V.className = "nav-toggle", V.setAttribute("aria-label", Se("منوی مدیریت", "Management menu")), V.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const b = matchMedia("(max-width:1050px)"), E = document.createElement("button");
  E.type = "button", E.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#x"/></svg>', E.setAttribute("aria-label", Se("بستن منو", "Close menu")), E.onclick = () => S.close(), S.append(E);
  const R = document.createComment("workspace");
  s.before(R), document.body.append(S), o.querySelector(".brand").replaceWith(V);
  let x = !1;
  t(), b.addEventListener("change", t), V.onclick = () => {
    b.matches ? (S.showModal(), E.focus()) : x = !x, e();
  }, S.onclose = () => {
    e(), b.matches && !S.open && V.focus({ preventScroll: !0 });
  }, S.onclick = (k) => {
    k.target === S && S.close();
  };
  for (const k of s.querySelectorAll("a"))
    k.setAttribute("aria-label", ((ms = k.textContent) == null ? void 0 : ms.trim()) || ""), k.addEventListener("click", () => {
      S.close(), location.hash === k.hash && Bn();
    });
  const L = document.createElement("button");
  L.className = "sign-out", L.textContent = Se("خروج", "Sign out");
  const N = document.createElement("span");
  N.className = "logout-error", N.setAttribute("role", "alert"), N.hidden = !0, L.onclick = async () => {
    L.disabled = !0, N.hidden = !0;
    try {
      if ((await fetch("/logout", { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: "{}" })).status === 204) {
        location.replace("/admin");
        return;
      }
    } catch {
    }
    L.disabled = !1, N.textContent = Se("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again."), N.hidden = !1;
  }, l(L, "log-out", L.textContent);
  const D = o.querySelector('a[href="/"]:not(.brand)');
  if (D && l(D, "globe", D.textContent), ["messages", "reviews", "ratings"].some((k) => wl.has(k))) {
    const k = document.createElement("div");
    k.className = "notice-host", o.append(k), Dl(Sd, { pages: wl, t: Se, locale: Wa.value }).mount(k);
  }
  L.append(document.createTextNode(Se("خروج", "Sign out"))), s.append(w, L, N);
  const M = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const k of s.querySelectorAll("a")) {
    const $ = k.hash.slice(1);
    k.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (M[$] || "layers") + '"/></svg>');
  }
  const G = document.querySelector(".admin-search");
  G.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), b.matches ? V.after(G) : o.prepend(G);
  const K = document.createElement("strong");
  K.className = "admin-wordmark", K.textContent = Se("کاروانک", "Carvanak"), g.append(K);
  const me = document.createElement("button");
  me.type = "button", me.setAttribute("aria-label", Se("تغییر روشنایی", "Toggle theme")), me.onclick = () => {
    n(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, n(localStorage.getItem("admin-theme") === "dark"), o.append(me), Dl(Y1, { pages: wl, t: Se }).mount("#overview");
  const he = document.createElement("span");
  he.className = "copy-status", he.setAttribute("role", "status"), document.body.append(he);
  const ye = /* @__PURE__ */ new WeakMap();
  document.addEventListener("click", async (k) => {
    const $ = k.target.closest('a[href$="/openapi.json"]');
    if (!(!$ || !$.href.startsWith(location.origin + "/admin/docs/")) && (k.preventDefault(), !$.dataset.copying)) {
      $.dataset.copying = "true", clearTimeout(ye.get($)), delete $.dataset.copied, he.textContent = "";
      try {
        await navigator.clipboard.writeText($.href);
        const Y = Se("نشانی کپی شد", "Address copied");
        he.textContent = Y, $.dataset.copied = Y, ye.set($, window.setTimeout(() => delete $.dataset.copied, 2200));
      } catch {
        const Y = document.createElement("dialog");
        Y.className = "copy-fallback";
        const Oe = document.createElement("label");
        Oe.textContent = Se("کپی خودکار ممکن نشد. نشانی را دستی کپی کنید.", "Automatic copy unavailable. Copy the address manually."), Y.setAttribute("aria-label", Se("کپی نشانی OpenAPI", "Copy OpenAPI address"));
        const Ae = document.createElement("input");
        Ae.readOnly = !0, Ae.dir = "ltr", Ae.value = $.href, Ae.onclick = () => Ae.select(), Oe.append(Ae);
        const Pe = document.createElement("button");
        Pe.textContent = Se("بستن", "Close"), Pe.onclick = () => Y.close(), Y.onclose = () => {
          Y.remove(), $.focus();
        }, Y.append(Oe, Pe), document.body.append(Y), Y.showModal(), Ae.select();
      } finally {
        delete $.dataset.copying;
      }
    }
  });
  const de = document.getElementById("app"), W = document.createElement("section");
  W.className = "module-index", W.id = "registry";
  const _ = document.createElement("section");
  _.id = "reference";
  const H = document.createElement("nav");
  H.className = "page-tools";
  const I = Ga.includes("owner");
  I && de.append(W, _), de.before(H), W.addEventListener("click", (k) => {
    const $ = k.target.closest("a");
    $ && /^[/]admin[/]docs[/][a-z]+$/.test($.pathname) && !k.ctrlKey && !k.metaKey && (k.preventDefault(), location.hash = "reference-" + $.pathname.split("/").pop());
  });
  async function T() {
    if (!W.hasChildNodes()) {
      W.textContent = Se("در حال دریافت…", "Loading…");
      try {
        const k = await fetch("/admin/modules");
        if (!k.ok) throw Error();
        const $ = new DOMParser().parseFromString(await k.text(), "text/html").querySelector(".module-index");
        if (!$) throw Error();
        Fo(W, $);
      } catch {
        W.textContent = Se("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
      }
    }
  }
  i(), window.addEventListener("hashchange", i);
}
var hs;
Tt && ((hs = document.getElementById("app")) == null || hs.addEventListener("toggle", (e) => {
  var l, n, a;
  const t = e.target;
  !(t instanceof HTMLDetailsElement) || t.open || ((l = t.parentElement) == null ? void 0 : l.id) !== "app" || location.hash !== "#" + t.id || (history.replaceState(null, "", location.pathname + location.search), window.dispatchEvent(new Event("hashchange")), (n = document.querySelector(".workbar [aria-current]")) == null || n.removeAttribute("aria-current"), (a = document.querySelector('.workbar [href="#overview"]')) == null || a.setAttribute("aria-current", "page"), t.scrollIntoView({ block: "nearest" }));
}, !0));
