function Tt(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function ca(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const l of e.split(",")) t[l] = 1;
  return (l) => l in t;
}
const Pe = {}, ll = [], kt = () => {
}, xi = () => !1, pn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), da = (e) => e.startsWith("onUpdate:"), We = Object.assign, fa = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, qs = Object.prototype.hasOwnProperty, Ae = (e, t) => qs.call(e, t), me = Array.isArray, nl = (e) => _l(e) === "[object Map]", fl = (e) => _l(e) === "[object Set]", Ma = (e) => _l(e) === "[object Date]", ke = (e) => typeof e == "function", Be = (e) => typeof e == "string", mt = (e) => typeof e == "symbol", _e = (e) => e !== null && typeof e == "object", Ti = (e) => (_e(e) || ke(e)) && ke(e.then) && ke(e.catch), Pi = Object.prototype.toString, _l = (e) => Pi.call(e), zs = (e) => _l(e).slice(8, -1), Vi = (e) => _l(e) === "[object Object]", va = (e) => Be(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, yl = /* @__PURE__ */ ca(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), gn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((l) => t[l] || (t[l] = e(l)));
}, Hs = /-\w/g, ot = gn(
  (e) => e.replace(Hs, (t) => t.slice(1).toUpperCase())
), Ks = /\B([A-Z])/g, Et = gn(
  (e) => e.replace(Ks, "-$1").toLowerCase()
), bn = gn((e) => e.charAt(0).toUpperCase() + e.slice(1)), In = gn(
  (e) => e ? `on${bn(e)}` : ""
), nt = (e, t) => !Object.is(e, t), Wl = (e, ...t) => {
  for (let l = 0; l < e.length; l++)
    e[l](...t);
}, Oi = (e, t, l, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: l
  });
}, Ql = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let _a;
const yn = () => _a || (_a = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Vl(e) {
  if (me(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
      const n = e[l], a = Be(n) ? Xs(n) : Vl(n);
      if (a)
        for (const i in a)
          t[i] = a[i];
    }
    return t;
  } else if (Be(e) || _e(e))
    return e;
}
const Ws = /;(?![^(]*\))/g, Js = /:([^]+)/, Gs = /\/\*[^]*?\*\//g;
function Xs(e) {
  const t = {};
  return e.replace(Gs, "").split(Ws).forEach((l) => {
    if (l) {
      const n = l.split(Js);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function it(e) {
  let t = "";
  if (Be(e))
    t = e;
  else if (me(e))
    for (let l = 0; l < e.length; l++) {
      const n = it(e[l]);
      n && (t += n + " ");
    }
  else if (_e(e))
    for (const l in e)
      e[l] && (t += l + " ");
  return t.trim();
}
const Ys = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Zs = /* @__PURE__ */ ca(Ys);
function Ai(e) {
  return !!e || e === "";
}
function Qs(e, t) {
  if (e.length !== t.length) return !1;
  let l = !0;
  for (let n = 0; l && n < e.length; n++)
    l = Xt(e[n], t[n]);
  return l;
}
function Xt(e, t) {
  if (e === t) return !0;
  let l = Ma(e), n = Ma(t);
  if (l || n)
    return l && n ? e.getTime() === t.getTime() : !1;
  if (l = mt(e), n = mt(t), l || n)
    return e === t;
  if (l = me(e), n = me(t), l || n)
    return l && n ? Qs(e, t) : !1;
  if (l = _e(e), n = _e(t), l || n) {
    if (!l || !n)
      return !1;
    const a = Object.keys(e).length, i = Object.keys(t).length;
    if (a !== i)
      return !1;
    for (const s in e) {
      const o = e.hasOwnProperty(s), r = t.hasOwnProperty(s);
      if (o && !r || !o && r || !Xt(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function ma(e, t) {
  return e.findIndex((l) => Xt(l, t));
}
const Ii = (e) => !!(e && e.__v_isRef === !0), h = (e) => Be(e) ? e : e == null ? "" : me(e) || _e(e) && (e.toString === Pi || !ke(e.toString)) ? Ii(e) ? h(e.value) : JSON.stringify(e, Ui, 2) : String(e), Ui = (e, t) => Ii(t) ? Ui(e, t.value) : nl(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [n, a], i) => (l[Un(n, i) + " =>"] = a, l),
    {}
  )
} : fl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => Un(l))
} : mt(t) ? Un(t) : _e(t) && !me(t) && !Vi(t) ? String(t) : t, Un = (e, t = "") => {
  var l;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    mt(e) ? `Symbol(${(l = e.description) != null ? l : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let tt;
class eo {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = tt, !t && tt && (this.index = (tt.scopes || (tt.scopes = [])).push(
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
      const l = tt;
      try {
        return tt = this, t();
      } finally {
        tt = l;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = tt, tt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (tt = this.prevScope, this.prevScope = void 0);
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
function to() {
  return tt;
}
let je;
const En = /* @__PURE__ */ new WeakSet();
class Ei {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, tt && tt.active && tt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, En.has(this) && (En.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || _i(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ra(this), Ri(this);
    const t = je, l = vt;
    je = this, vt = !0;
    try {
      return this.fn();
    } finally {
      ji(this), je = t, vt = l, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ga(t);
      this.deps = this.depsTail = void 0, Ra(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? En.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Hn(this) && this.run();
  }
  get dirty() {
    return Hn(this);
  }
}
let Mi = 0, kl, wl;
function _i(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = wl, wl = e;
    return;
  }
  e.next = kl, kl = e;
}
function ha() {
  Mi++;
}
function pa() {
  if (--Mi > 0)
    return;
  if (wl) {
    let t = wl;
    for (wl = void 0; t; ) {
      const l = t.next;
      t.next = void 0, t.flags &= -9, t = l;
    }
  }
  let e;
  for (; kl; ) {
    let t = kl;
    for (kl = void 0; t; ) {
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
function Ri(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function ji(e) {
  let t, l = e.depsTail, n = l;
  for (; n; ) {
    const a = n.prevDep;
    n.version === -1 ? (n === l && (l = a), ga(n), lo(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = a;
  }
  e.deps = t, e.depsTail = l;
}
function Hn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Ni(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Ni(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ol) || (e.globalVersion = Ol, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Hn(e))))
    return;
  e.flags |= 2;
  const t = e.dep, l = je, n = vt;
  je = e, vt = !0;
  try {
    Ri(e);
    const a = e.fn(e._value);
    (t.version === 0 || nt(a, e._value)) && (e.flags |= 128, e._value = a, t.version++);
  } catch (a) {
    throw t.version++, a;
  } finally {
    je = l, vt = n, ji(e), e.flags &= -3;
  }
}
function ga(e, t = !1) {
  const { dep: l, prevSub: n, nextSub: a } = e;
  if (n && (n.nextSub = a, e.prevSub = void 0), a && (a.prevSub = n, e.nextSub = void 0), l.subs === e && (l.subs = n, !n && l.computed)) {
    l.computed.flags &= -5;
    for (let i = l.computed.deps; i; i = i.nextDep)
      ga(i, !0);
  }
  !t && !--l.sc && l.map && l.map.delete(l.key);
}
function lo(e) {
  const { prevDep: t, nextDep: l } = e;
  t && (t.nextDep = l, e.prevDep = void 0), l && (l.prevDep = t, e.nextDep = void 0);
}
let vt = !0;
const Di = [];
function At() {
  Di.push(vt), vt = !1;
}
function It() {
  const e = Di.pop();
  vt = e === void 0 ? !0 : e;
}
function Ra(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const l = je;
    je = void 0;
    try {
      t();
    } finally {
      je = l;
    }
  }
}
let Ol = 0;
class no {
  constructor(t, l) {
    this.sub = t, this.dep = l, this.version = l.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class kn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!je || !vt || je === this.computed)
      return;
    let l = this.activeLink;
    if (l === void 0 || l.sub !== je)
      l = this.activeLink = new no(je, this), je.deps ? (l.prevDep = je.depsTail, je.depsTail.nextDep = l, je.depsTail = l) : je.deps = je.depsTail = l, Fi(l);
    else if (l.version === -1 && (l.version = this.version, l.nextDep)) {
      const n = l.nextDep;
      n.prevDep = l.prevDep, l.prevDep && (l.prevDep.nextDep = n), l.prevDep = je.depsTail, l.nextDep = void 0, je.depsTail.nextDep = l, je.depsTail = l, je.deps === l && (je.deps = n);
    }
    return l;
  }
  trigger(t) {
    this.version++, Ol++, this.notify(t);
  }
  notify(t) {
    ha();
    try {
      for (let l = this.subs; l; l = l.prevSub)
        l.sub.notify() && l.sub.dep.notify();
    } finally {
      pa();
    }
  }
}
function Fi(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        Fi(n);
    }
    const l = e.dep.subs;
    l !== e && (e.prevSub = l, l && (l.nextSub = e)), e.dep.subs = e;
  }
}
const Kn = /* @__PURE__ */ new WeakMap(), Gt = Symbol(
  ""
), Wn = Symbol(
  ""
), Al = Symbol(
  ""
);
function Je(e, t, l) {
  if (vt && je) {
    let n = Kn.get(e);
    n || Kn.set(e, n = /* @__PURE__ */ new Map());
    let a = n.get(l);
    a || (n.set(l, a = new kn()), a.map = n, a.key = l), a.track();
  }
}
function Pt(e, t, l, n, a, i) {
  const s = Kn.get(e);
  if (!s) {
    Ol++;
    return;
  }
  const o = (r) => {
    r && r.trigger();
  };
  if (ha(), t === "clear")
    s.forEach(o);
  else {
    const r = me(e), u = r && va(l);
    if (r && l === "length") {
      const v = Number(n);
      s.forEach((p, m) => {
        (m === "length" || m === Al || !mt(m) && m >= v) && o(p);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), u && o(s.get(Al)), t) {
        case "add":
          r ? u && o(s.get("length")) : (o(s.get(Gt)), nl(e) && o(s.get(Wn)));
          break;
        case "delete":
          r || (o(s.get(Gt)), nl(e) && o(s.get(Wn)));
          break;
        case "set":
          nl(e) && o(s.get(Gt));
          break;
      }
  }
  pa();
}
function Zt(e) {
  const t = Oe(e);
  return t === e ? t : (Je(t, "iterate", Al), rt(e) ? t : t.map(He));
}
function wn(e) {
  return Je(e = Oe(e), "iterate", Al), e;
}
const ao = {
  __proto__: null,
  [Symbol.iterator]() {
    return Mn(this, Symbol.iterator, He);
  },
  concat(...e) {
    return Zt(this).concat(
      ...e.map((t) => me(t) ? Zt(t) : t)
    );
  },
  entries() {
    return Mn(this, "entries", (e) => (e[1] = He(e[1]), e));
  },
  every(e, t) {
    return $t(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return $t(this, "filter", e, t, (l) => l.map(He), arguments);
  },
  find(e, t) {
    return $t(this, "find", e, t, He, arguments);
  },
  findIndex(e, t) {
    return $t(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return $t(this, "findLast", e, t, He, arguments);
  },
  findLastIndex(e, t) {
    return $t(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return $t(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return _n(this, "includes", e);
  },
  indexOf(...e) {
    return _n(this, "indexOf", e);
  },
  join(e) {
    return Zt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return _n(this, "lastIndexOf", e);
  },
  map(e, t) {
    return $t(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return ml(this, "pop");
  },
  push(...e) {
    return ml(this, "push", e);
  },
  reduce(e, ...t) {
    return ja(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return ja(this, "reduceRight", e, t);
  },
  shift() {
    return ml(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return $t(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return ml(this, "splice", e);
  },
  toReversed() {
    return Zt(this).toReversed();
  },
  toSorted(e) {
    return Zt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Zt(this).toSpliced(...e);
  },
  unshift(...e) {
    return ml(this, "unshift", e);
  },
  values() {
    return Mn(this, "values", He);
  }
};
function Mn(e, t, l) {
  const n = wn(e), a = n[t]();
  return n !== e && !rt(e) && (a._next = a.next, a.next = () => {
    const i = a._next();
    return i.done || (i.value = l(i.value)), i;
  }), a;
}
const io = Array.prototype;
function $t(e, t, l, n, a, i) {
  const s = wn(e), o = s !== e && !rt(e), r = s[t];
  if (r !== io[t]) {
    const p = r.apply(e, i);
    return o ? He(p) : p;
  }
  let u = l;
  s !== e && (o ? u = function(p, m) {
    return l.call(this, He(p), m, e);
  } : l.length > 2 && (u = function(p, m) {
    return l.call(this, p, m, e);
  }));
  const v = r.call(s, u, n);
  return o && a ? a(v) : v;
}
function ja(e, t, l, n) {
  const a = wn(e);
  let i = l;
  return a !== e && (rt(e) ? l.length > 3 && (i = function(s, o, r) {
    return l.call(this, s, o, r, e);
  }) : i = function(s, o, r) {
    return l.call(this, s, He(o), r, e);
  }), a[t](i, ...n);
}
function _n(e, t, l) {
  const n = Oe(e);
  Je(n, "iterate", Al);
  const a = n[t](...l);
  return (a === -1 || a === !1) && wa(l[0]) ? (l[0] = Oe(l[0]), n[t](...l)) : a;
}
function ml(e, t, l = []) {
  At(), ha();
  const n = Oe(e)[t].apply(e, l);
  return pa(), It(), n;
}
const so = /* @__PURE__ */ ca("__proto__,__v_isRef,__isVue"), Li = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(mt)
);
function oo(e) {
  mt(e) || (e = String(e));
  const t = Oe(this);
  return Je(t, "has", e), t.hasOwnProperty(e);
}
class Bi {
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
      return n === (a ? i ? bo : Ki : i ? Hi : zi).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const s = me(t);
    if (!a) {
      let r;
      if (s && (r = ao[l]))
        return r;
      if (l === "hasOwnProperty")
        return oo;
    }
    const o = Reflect.get(
      t,
      l,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Xe(t) ? t : n
    );
    if ((mt(l) ? Li.has(l) : so(l)) || (a || Je(t, "get", l), i))
      return o;
    if (Xe(o)) {
      const r = s && va(l) ? o : o.value;
      return a && _e(r) ? Gn(r) : r;
    }
    return _e(o) ? a ? Gn(o) : ya(o) : o;
  }
}
class qi extends Bi {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, l, n, a) {
    let i = t[l];
    if (!this._isShallow) {
      const r = Bt(i);
      if (!rt(n) && !Bt(n) && (i = Oe(i), n = Oe(n)), !me(t) && Xe(i) && !Xe(n))
        return r || (i.value = n), !0;
    }
    const s = me(t) && va(l) ? Number(l) < t.length : Ae(t, l), o = Reflect.set(
      t,
      l,
      n,
      Xe(t) ? t : a
    );
    return t === Oe(a) && (s ? nt(n, i) && Pt(t, "set", l, n) : Pt(t, "add", l, n)), o;
  }
  deleteProperty(t, l) {
    const n = Ae(t, l);
    t[l];
    const a = Reflect.deleteProperty(t, l);
    return a && n && Pt(t, "delete", l, void 0), a;
  }
  has(t, l) {
    const n = Reflect.has(t, l);
    return (!mt(l) || !Li.has(l)) && Je(t, "has", l), n;
  }
  ownKeys(t) {
    return Je(
      t,
      "iterate",
      me(t) ? "length" : Gt
    ), Reflect.ownKeys(t);
  }
}
class ro extends Bi {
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
const uo = /* @__PURE__ */ new qi(), co = /* @__PURE__ */ new ro(), fo = /* @__PURE__ */ new qi(!0);
const Jn = (e) => e, Dl = (e) => Reflect.getPrototypeOf(e);
function vo(e, t, l) {
  return function(...n) {
    const a = this.__v_raw, i = Oe(a), s = nl(i), o = e === "entries" || e === Symbol.iterator && s, r = e === "keys" && s, u = a[e](...n), v = l ? Jn : t ? en : He;
    return !t && Je(
      i,
      "iterate",
      r ? Wn : Gt
    ), {
      // iterator protocol
      next() {
        const { value: p, done: m } = u.next();
        return m ? { value: p, done: m } : {
          value: o ? [v(p[0]), v(p[1])] : v(p),
          done: m
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function Fl(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function mo(e, t) {
  const l = {
    get(a) {
      const i = this.__v_raw, s = Oe(i), o = Oe(a);
      e || (nt(a, o) && Je(s, "get", a), Je(s, "get", o));
      const { has: r } = Dl(s), u = t ? Jn : e ? en : He;
      if (r.call(s, a))
        return u(i.get(a));
      if (r.call(s, o))
        return u(i.get(o));
      i !== s && i.get(a);
    },
    get size() {
      const a = this.__v_raw;
      return !e && Je(Oe(a), "iterate", Gt), a.size;
    },
    has(a) {
      const i = this.__v_raw, s = Oe(i), o = Oe(a);
      return e || (nt(a, o) && Je(s, "has", a), Je(s, "has", o)), a === o ? i.has(a) : i.has(a) || i.has(o);
    },
    forEach(a, i) {
      const s = this, o = s.__v_raw, r = Oe(o), u = t ? Jn : e ? en : He;
      return !e && Je(r, "iterate", Gt), o.forEach((v, p) => a.call(i, u(v), u(p), s));
    }
  };
  return We(
    l,
    e ? {
      add: Fl("add"),
      set: Fl("set"),
      delete: Fl("delete"),
      clear: Fl("clear")
    } : {
      add(a) {
        !t && !rt(a) && !Bt(a) && (a = Oe(a));
        const i = Oe(this);
        return Dl(i).has.call(i, a) || (i.add(a), Pt(i, "add", a, a)), this;
      },
      set(a, i) {
        !t && !rt(i) && !Bt(i) && (i = Oe(i));
        const s = Oe(this), { has: o, get: r } = Dl(s);
        let u = o.call(s, a);
        u || (a = Oe(a), u = o.call(s, a));
        const v = r.call(s, a);
        return s.set(a, i), u ? nt(i, v) && Pt(s, "set", a, i) : Pt(s, "add", a, i), this;
      },
      delete(a) {
        const i = Oe(this), { has: s, get: o } = Dl(i);
        let r = s.call(i, a);
        r || (a = Oe(a), r = s.call(i, a)), o && o.call(i, a);
        const u = i.delete(a);
        return r && Pt(i, "delete", a, void 0), u;
      },
      clear() {
        const a = Oe(this), i = a.size !== 0, s = a.clear();
        return i && Pt(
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
    l[a] = vo(a, e, t);
  }), l;
}
function ba(e, t) {
  const l = mo(e, t);
  return (n, a, i) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? n : Reflect.get(
    Ae(l, a) && a in n ? l : n,
    a,
    i
  );
}
const ho = {
  get: /* @__PURE__ */ ba(!1, !1)
}, po = {
  get: /* @__PURE__ */ ba(!1, !0)
}, go = {
  get: /* @__PURE__ */ ba(!0, !1)
};
const zi = /* @__PURE__ */ new WeakMap(), Hi = /* @__PURE__ */ new WeakMap(), Ki = /* @__PURE__ */ new WeakMap(), bo = /* @__PURE__ */ new WeakMap();
function yo(e) {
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
function ko(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : yo(zs(e));
}
function ya(e) {
  return Bt(e) ? e : ka(
    e,
    !1,
    uo,
    ho,
    zi
  );
}
function wo(e) {
  return ka(
    e,
    !1,
    fo,
    po,
    Hi
  );
}
function Gn(e) {
  return ka(
    e,
    !0,
    co,
    go,
    Ki
  );
}
function ka(e, t, l, n, a) {
  if (!_e(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = ko(e);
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
function al(e) {
  return Bt(e) ? al(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Bt(e) {
  return !!(e && e.__v_isReadonly);
}
function rt(e) {
  return !!(e && e.__v_isShallow);
}
function wa(e) {
  return e ? !!e.__v_raw : !1;
}
function Oe(e) {
  const t = e && e.__v_raw;
  return t ? Oe(t) : e;
}
function Co(e) {
  return !Ae(e, "__v_skip") && Object.isExtensible(e) && Oi(e, "__v_skip", !0), e;
}
const He = (e) => _e(e) ? ya(e) : e, en = (e) => _e(e) ? Gn(e) : e;
function Xe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function T(e) {
  return Wi(e, !1);
}
function gl(e) {
  return Wi(e, !0);
}
function Wi(e, t) {
  return Xe(e) ? e : new $o(e, t);
}
class $o {
  constructor(t, l) {
    this.dep = new kn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = l ? t : Oe(t), this._value = l ? t : He(t), this.__v_isShallow = l;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const l = this._rawValue, n = this.__v_isShallow || rt(t) || Bt(t);
    t = n ? t : Oe(t), nt(t, l) && (this._rawValue = t, this._value = n ? t : He(t), this.dep.trigger());
  }
}
function ie(e) {
  return Xe(e) ? e.value : e;
}
const So = {
  get: (e, t, l) => t === "__v_raw" ? e : ie(Reflect.get(e, t, l)),
  set: (e, t, l, n) => {
    const a = e[t];
    return Xe(a) && !Xe(l) ? (a.value = l, !0) : Reflect.set(e, t, l, n);
  }
};
function Ji(e) {
  return al(e) ? e : new Proxy(e, So);
}
class xo {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const l = this.dep = new kn(), { get: n, set: a } = t(l.track.bind(l), l.trigger.bind(l));
    this._get = n, this._set = a;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function To(e) {
  return new xo(e);
}
class Po {
  constructor(t, l, n) {
    this.fn = t, this.setter = l, this._value = void 0, this.dep = new kn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ol - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !l, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    je !== this)
      return _i(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Ni(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Vo(e, t, l = !1) {
  let n, a;
  return ke(e) ? n = e : (n = e.get, a = e.set), new Po(n, a, l);
}
const Ll = {}, tn = /* @__PURE__ */ new WeakMap();
let Wt;
function Oo(e, t = !1, l = Wt) {
  if (l) {
    let n = tn.get(l);
    n || tn.set(l, n = []), n.push(e);
  }
}
function Ao(e, t, l = Pe) {
  const { immediate: n, deep: a, once: i, scheduler: s, augmentJob: o, call: r } = l, u = (I) => a ? I : rt(I) || a === !1 || a === 0 ? Vt(I, 1) : Vt(I);
  let v, p, m, g, y = !1, x = !1;
  if (Xe(e) ? (p = () => e.value, y = rt(e)) : al(e) ? (p = () => u(e), y = !0) : me(e) ? (x = !0, y = e.some((I) => al(I) || rt(I)), p = () => e.map((I) => {
    if (Xe(I))
      return I.value;
    if (al(I))
      return u(I);
    if (ke(I))
      return r ? r(I, 2) : I();
  })) : ke(e) ? t ? p = r ? () => r(e, 2) : e : p = () => {
    if (m) {
      At();
      try {
        m();
      } finally {
        It();
      }
    }
    const I = Wt;
    Wt = v;
    try {
      return r ? r(e, 3, [g]) : e(g);
    } finally {
      Wt = I;
    }
  } : p = kt, t && a) {
    const I = p, ae = a === !0 ? 1 / 0 : a;
    p = () => Vt(I(), ae);
  }
  const A = to(), j = () => {
    v.stop(), A && A.active && fa(A.effects, v);
  };
  if (i && t) {
    const I = t;
    t = (...ae) => {
      I(...ae), j();
    };
  }
  let te = x ? new Array(e.length).fill(Ll) : Ll;
  const W = (I) => {
    if (!(!(v.flags & 1) || !v.dirty && !I))
      if (t) {
        const ae = v.run();
        if (a || y || (x ? ae.some((ue, le) => nt(ue, te[le])) : nt(ae, te))) {
          m && m();
          const ue = Wt;
          Wt = v;
          try {
            const le = [
              ae,
              // pass undefined as the old value when it's changed for the first time
              te === Ll ? void 0 : x && te[0] === Ll ? [] : te,
              g
            ];
            te = ae, r ? r(t, 3, le) : (
              // @ts-expect-error
              t(...le)
            );
          } finally {
            Wt = ue;
          }
        }
      } else
        v.run();
  };
  return o && o(W), v = new Ei(p), v.scheduler = s ? () => s(W, !1) : W, g = (I) => Oo(I, !1, v), m = v.onStop = () => {
    const I = tn.get(v);
    if (I) {
      if (r)
        r(I, 4);
      else
        for (const ae of I) ae();
      tn.delete(v);
    }
  }, t ? n ? W(!0) : te = v.run() : s ? s(W.bind(null, !0), !0) : v.run(), j.pause = v.pause.bind(v), j.resume = v.resume.bind(v), j.stop = j, j;
}
function Vt(e, t = 1 / 0, l) {
  if (t <= 0 || !_e(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, Xe(e))
    Vt(e.value, t, l);
  else if (me(e))
    for (let n = 0; n < e.length; n++)
      Vt(e[n], t, l);
  else if (fl(e) || nl(e))
    e.forEach((n) => {
      Vt(n, t, l);
    });
  else if (Vi(e)) {
    for (const n in e)
      Vt(e[n], t, l);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && Vt(e[n], t, l);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Rl(e, t, l, n) {
  try {
    return n ? e(...n) : e();
  } catch (a) {
    Cn(a, t, l);
  }
}
function wt(e, t, l, n) {
  if (ke(e)) {
    const a = Rl(e, t, l, n);
    return a && Ti(a) && a.catch((i) => {
      Cn(i, t, l);
    }), a;
  }
  if (me(e)) {
    const a = [];
    for (let i = 0; i < e.length; i++)
      a.push(wt(e[i], t, l, n));
    return a;
  }
}
function Cn(e, t, l, n = !0) {
  const a = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Pe;
  if (t) {
    let o = t.parent;
    const r = t.proxy, u = `https://vuejs.org/error-reference/#runtime-${l}`;
    for (; o; ) {
      const v = o.ec;
      if (v) {
        for (let p = 0; p < v.length; p++)
          if (v[p](e, r, u) === !1)
            return;
      }
      o = o.parent;
    }
    if (i) {
      At(), Rl(i, null, 10, [
        e,
        r,
        u
      ]), It();
      return;
    }
  }
  Io(e, l, a, n, s);
}
function Io(e, t, l, n = !0, a = !1) {
  if (a)
    throw e;
  console.error(e);
}
const Qe = [];
let gt = -1;
const il = [];
let Nt = null, Qt = 0;
const Gi = /* @__PURE__ */ Promise.resolve();
let ln = null;
function $n(e) {
  const t = ln || Gi;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Uo(e) {
  let t = gt + 1, l = Qe.length;
  for (; t < l; ) {
    const n = t + l >>> 1, a = Qe[n], i = Il(a);
    i < e || i === e && a.flags & 2 ? t = n + 1 : l = n;
  }
  return t;
}
function Ca(e) {
  if (!(e.flags & 1)) {
    const t = Il(e), l = Qe[Qe.length - 1];
    !l || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Il(l) ? Qe.push(e) : Qe.splice(Uo(t), 0, e), e.flags |= 1, Xi();
  }
}
function Xi() {
  ln || (ln = Gi.then(Zi));
}
function Eo(e) {
  me(e) ? il.push(...e) : Nt && e.id === -1 ? Nt.splice(Qt + 1, 0, e) : e.flags & 1 || (il.push(e), e.flags |= 1), Xi();
}
function Na(e, t, l = gt + 1) {
  for (; l < Qe.length; l++) {
    const n = Qe[l];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      Qe.splice(l, 1), l--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function Yi(e) {
  if (il.length) {
    const t = [...new Set(il)].sort(
      (l, n) => Il(l) - Il(n)
    );
    if (il.length = 0, Nt) {
      Nt.push(...t);
      return;
    }
    for (Nt = t, Qt = 0; Qt < Nt.length; Qt++) {
      const l = Nt[Qt];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    Nt = null, Qt = 0;
  }
}
const Il = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Zi(e) {
  try {
    for (gt = 0; gt < Qe.length; gt++) {
      const t = Qe[gt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Rl(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; gt < Qe.length; gt++) {
      const t = Qe[gt];
      t && (t.flags &= -2);
    }
    gt = -1, Qe.length = 0, Yi(), ln = null, (Qe.length || il.length) && Zi();
  }
}
let Ke = null, Qi = null;
function nn(e) {
  const t = Ke;
  return Ke = e, Qi = e && e.type.__scopeId || null, t;
}
function De(e, t = Ke, l) {
  if (!t || e._n)
    return e;
  const n = (...a) => {
    n._d && rn(-1);
    const i = nn(t);
    let s;
    try {
      s = e(...a);
    } finally {
      nn(i), n._d && rn(1);
    }
    return s;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function fe(e, t) {
  if (Ke === null)
    return e;
  const l = Pn(Ke), n = e.dirs || (e.dirs = []);
  for (let a = 0; a < t.length; a++) {
    let [i, s, o, r = Pe] = t[a];
    i && (ke(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && Vt(s), n.push({
      dir: i,
      instance: l,
      value: s,
      oldValue: void 0,
      arg: o,
      modifiers: r
    }));
  }
  return e;
}
function Ht(e, t, l, n) {
  const a = e.dirs, i = t && t.dirs;
  for (let s = 0; s < a.length; s++) {
    const o = a[s];
    i && (o.oldValue = i[s].value);
    let r = o.dir[n];
    r && (At(), wt(r, l, 8, [
      e.el,
      o,
      e,
      t
    ]), It());
  }
}
const es = Symbol("_vte"), Mo = (e) => e.__isTeleport, Cl = (e) => e && (e.disabled || e.disabled === ""), Da = (e) => e && (e.defer || e.defer === ""), Fa = (e) => typeof SVGElement < "u" && e instanceof SVGElement, La = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Xn = (e, t) => {
  const l = e && e.to;
  return Be(l) ? t ? t(l) : null : l;
}, ts = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, l, n, a, i, s, o, r, u) {
    const {
      mc: v,
      pc: p,
      pbc: m,
      o: { insert: g, querySelector: y, createText: x, createComment: A }
    } = u, j = Cl(t.props);
    let { shapeFlag: te, children: W, dynamicChildren: I } = t;
    if (e == null) {
      const ae = t.el = x(""), ue = t.anchor = x("");
      g(ae, l, n), g(ue, l, n);
      const le = (ye, Ce) => {
        te & 16 && v(
          W,
          ye,
          Ce,
          a,
          i,
          s,
          o,
          r
        );
      }, be = () => {
        const ye = t.target = Xn(t.props, y), Ce = ls(ye, t, x, g);
        ye && (s !== "svg" && Fa(ye) ? s = "svg" : s !== "mathml" && La(ye) && (s = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(ye), j || (le(ye, Ce), Jl(t, !1)));
      };
      j && (le(l, ue), Jl(t, !0)), Da(t.props) ? (t.el.__isMounted = !1, Ze(() => {
        be(), delete t.el.__isMounted;
      }, i)) : be();
    } else {
      if (Da(t.props) && e.el.__isMounted === !1) {
        Ze(() => {
          ts.process(
            e,
            t,
            l,
            n,
            a,
            i,
            s,
            o,
            r,
            u
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const ae = t.anchor = e.anchor, ue = t.target = e.target, le = t.targetAnchor = e.targetAnchor, be = Cl(e.props), ye = be ? l : ue, Ce = be ? ae : le;
      if (s === "svg" || Fa(ue) ? s = "svg" : (s === "mathml" || La(ue)) && (s = "mathml"), I ? (m(
        e.dynamicChildren,
        I,
        ye,
        a,
        i,
        s,
        o
      ), Ta(e, t, !0)) : r || p(
        e,
        t,
        ye,
        Ce,
        a,
        i,
        s,
        o,
        !1
      ), j)
        be ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Bl(
          t,
          l,
          ae,
          u,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const xe = t.target = Xn(
          t.props,
          y
        );
        xe && Bl(
          t,
          xe,
          null,
          u,
          0
        );
      } else be && Bl(
        t,
        ue,
        le,
        u,
        1
      );
      Jl(t, j);
    }
  },
  remove(e, t, l, { um: n, o: { remove: a } }, i) {
    const {
      shapeFlag: s,
      children: o,
      anchor: r,
      targetStart: u,
      targetAnchor: v,
      target: p,
      props: m
    } = e;
    if (p && (a(u), a(v)), i && a(r), s & 16) {
      const g = i || !Cl(m);
      for (let y = 0; y < o.length; y++) {
        const x = o[y];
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
  move: Bl,
  hydrate: _o
};
function Bl(e, t, l, { o: { insert: n }, m: a }, i = 2) {
  i === 0 && n(e.targetAnchor, t, l);
  const { el: s, anchor: o, shapeFlag: r, children: u, props: v } = e, p = i === 2;
  if (p && n(s, t, l), (!p || Cl(v)) && r & 16)
    for (let m = 0; m < u.length; m++)
      a(
        u[m],
        t,
        l,
        2
      );
  p && n(o, t, l);
}
function _o(e, t, l, n, a, i, {
  o: { nextSibling: s, parentNode: o, querySelector: r, insert: u, createText: v }
}, p) {
  function m(x, A, j, te) {
    A.anchor = p(
      s(x),
      A,
      o(x),
      l,
      n,
      a,
      i
    ), A.targetStart = j, A.targetAnchor = te;
  }
  const g = t.target = Xn(
    t.props,
    r
  ), y = Cl(t.props);
  if (g) {
    const x = g._lpa || g.firstChild;
    if (t.shapeFlag & 16)
      if (y)
        m(
          e,
          t,
          x,
          x && s(x)
        );
      else {
        t.anchor = s(e);
        let A = x;
        for (; A; ) {
          if (A && A.nodeType === 8) {
            if (A.data === "teleport start anchor")
              t.targetStart = A;
            else if (A.data === "teleport anchor") {
              t.targetAnchor = A, g._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          A = s(A);
        }
        t.targetAnchor || ls(g, t, v, u), p(
          x && s(x),
          t,
          g,
          l,
          n,
          a,
          i
        );
      }
    Jl(t, y);
  } else y && t.shapeFlag & 16 && m(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const Ro = ts;
function Jl(e, t) {
  const l = e.ctx;
  if (l && l.ut) {
    let n, a;
    for (t ? (n = e.el, a = e.anchor) : (n = e.targetStart, a = e.targetAnchor); n && n !== a; )
      n.nodeType === 1 && n.setAttribute("data-v-owner", l.uid), n = n.nextSibling;
    l.ut();
  }
}
function ls(e, t, l, n) {
  const a = t.targetStart = l(""), i = t.targetAnchor = l("");
  return a[es] = i, e && (n(a, e), n(i, e)), i;
}
const jo = Symbol("_leaveCb");
function $a(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, $a(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Mt(e, t) {
  return ke(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    We({ name: e.name }, t, { setup: e })
  ) : e;
}
function jl() {
  const e = Oa();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function ns(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const an = /* @__PURE__ */ new WeakMap();
function $l(e, t, l, n, a = !1) {
  if (me(e)) {
    e.forEach(
      (y, x) => $l(
        y,
        t && (me(t) ? t[x] : t),
        l,
        n,
        a
      )
    );
    return;
  }
  if (sl(n) && !a) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && $l(e, t, l, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? Pn(n.component) : n.el, s = a ? null : i, { i: o, r } = e, u = t && t.r, v = o.refs === Pe ? o.refs = {} : o.refs, p = o.setupState, m = Oe(p), g = p === Pe ? xi : (y) => Ae(m, y);
  if (u != null && u !== r) {
    if (Ba(t), Be(u))
      v[u] = null, g(u) && (p[u] = null);
    else if (Xe(u)) {
      u.value = null;
      const y = t;
      y.k && (v[y.k] = null);
    }
  }
  if (ke(r))
    Rl(r, o, 12, [s, v]);
  else {
    const y = Be(r), x = Xe(r);
    if (y || x) {
      const A = () => {
        if (e.f) {
          const j = y ? g(r) ? p[r] : v[r] : r.value;
          if (a)
            me(j) && fa(j, i);
          else if (me(j))
            j.includes(i) || j.push(i);
          else if (y)
            v[r] = [i], g(r) && (p[r] = v[r]);
          else {
            const te = [i];
            r.value = te, e.k && (v[e.k] = te);
          }
        } else y ? (v[r] = s, g(r) && (p[r] = s)) : x && (r.value = s, e.k && (v[e.k] = s));
      };
      if (s) {
        const j = () => {
          A(), an.delete(e);
        };
        j.id = -1, an.set(e, j), Ze(j, l);
      } else
        Ba(e), A();
    }
  }
}
function Ba(e) {
  const t = an.get(e);
  t && (t.flags |= 8, an.delete(e));
}
yn().requestIdleCallback;
yn().cancelIdleCallback;
const sl = (e) => !!e.type.__asyncLoader, as = (e) => e.type.__isKeepAlive;
function No(e, t) {
  is(e, "a", t);
}
function Do(e, t) {
  is(e, "da", t);
}
function is(e, t, l = Ge) {
  const n = e.__wdc || (e.__wdc = () => {
    let a = l;
    for (; a; ) {
      if (a.isDeactivated)
        return;
      a = a.parent;
    }
    return e();
  });
  if (Sn(t, n, l), l) {
    let a = l.parent;
    for (; a && a.parent; )
      as(a.parent.vnode) && Fo(n, t, l, a), a = a.parent;
  }
}
function Fo(e, t, l, n) {
  const a = Sn(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  vl(() => {
    fa(n[t], a);
  }, l);
}
function Sn(e, t, l = Ge, n = !1) {
  if (l) {
    const a = l[e] || (l[e] = []), i = t.__weh || (t.__weh = (...s) => {
      At();
      const o = Nl(l), r = wt(t, l, e, s);
      return o(), It(), r;
    });
    return n ? a.unshift(i) : a.push(i), i;
  }
}
const _t = (e) => (t, l = Ge) => {
  (!Ml || e === "sp") && Sn(e, (...n) => t(...n), l);
}, Lo = _t("bm"), Rt = _t("m"), Bo = _t(
  "bu"
), qo = _t("u"), zo = _t(
  "bum"
), vl = _t("um"), Ho = _t(
  "sp"
), Ko = _t("rtg"), Wo = _t("rtc");
function Jo(e, t = Ge) {
  Sn("ec", e, t);
}
const Go = "components";
function ss(e, t) {
  return Yo(Go, e, !0, t) || e;
}
const Xo = Symbol.for("v-ndc");
function Yo(e, t, l = !0, n = !1) {
  const a = Ke || Ge;
  if (a) {
    const i = a.type;
    {
      const o = Nr(
        i,
        !1
      );
      if (o && (o === t || o === ot(t) || o === bn(ot(t))))
        return i;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      qa(a[e] || i[e], t) || // global registration
      qa(a.appContext[e], t)
    );
    return !s && n ? i : s;
  }
}
function qa(e, t) {
  return e && (e[t] || e[ot(t)] || e[bn(ot(t))]);
}
function ee(e, t, l, n) {
  let a;
  const i = l, s = me(e);
  if (s || Be(e)) {
    const o = s && al(e);
    let r = !1, u = !1;
    o && (r = !rt(e), u = Bt(e), e = wn(e)), a = new Array(e.length);
    for (let v = 0, p = e.length; v < p; v++)
      a[v] = t(
        r ? u ? en(He(e[v])) : He(e[v]) : e[v],
        v,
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
        (o, r) => t(o, r, void 0, i)
      );
    else {
      const o = Object.keys(e);
      a = new Array(o.length);
      for (let r = 0, u = o.length; r < u; r++) {
        const v = o[r];
        a[r] = t(e[v], v, r, i);
      }
    }
  else
    a = [];
  return a;
}
function lt(e, t, l = {}, n, a) {
  if (Ke.ce || Ke.parent && sl(Ke.parent) && Ke.parent.ce) {
    const u = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), c(), Ue(
      M,
      null,
      [re("slot", l, n && n())],
      u ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), c();
  const s = i && os(i(l)), o = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, r = Ue(
    M,
    {
      key: (o && !mt(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && n ? "_fb" : "")
    },
    s || (n ? n() : []),
    s && e._ === 1 ? 64 : -2
  );
  return r.scopeId && (r.slotScopeIds = [r.scopeId + "-s"]), i && i._c && (i._d = !0), r;
}
function os(e) {
  return e.some((t) => El(t) ? !(t.type === Ut || t.type === M && !os(t.children)) : !0) ? e : null;
}
const Yn = (e) => e ? Ts(e) ? Pn(e) : Yn(e.parent) : null, Sl = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ We(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Yn(e.parent),
    $root: (e) => Yn(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => us(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Ca(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = $n.bind(e.proxy)),
    $watch: (e) => kr.bind(e)
  })
), Rn = (e, t) => e !== Pe && !e.__isScriptSetup && Ae(e, t), Zo = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: l, setupState: n, data: a, props: i, accessCache: s, type: o, appContext: r } = e;
    let u;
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
        if (Rn(n, t))
          return s[t] = 1, n[t];
        if (a !== Pe && Ae(a, t))
          return s[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (u = e.propsOptions[0]) && Ae(u, t)
        )
          return s[t] = 3, i[t];
        if (l !== Pe && Ae(l, t))
          return s[t] = 4, l[t];
        Zn && (s[t] = 0);
      }
    }
    const v = Sl[t];
    let p, m;
    if (v)
      return t === "$attrs" && Je(e.attrs, "get", ""), v(e);
    if (
      // css module (injected by vue-loader)
      (p = o.__cssModules) && (p = p[t])
    )
      return p;
    if (l !== Pe && Ae(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      m = r.config.globalProperties, Ae(m, t)
    )
      return m[t];
  },
  set({ _: e }, t, l) {
    const { data: n, setupState: a, ctx: i } = e;
    return Rn(a, t) ? (a[t] = l, !0) : n !== Pe && Ae(n, t) ? (n[t] = l, !0) : Ae(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: n, appContext: a, propsOptions: i, type: s }
  }, o) {
    let r, u;
    return !!(l[o] || e !== Pe && o[0] !== "$" && Ae(e, o) || Rn(t, o) || (r = i[0]) && Ae(r, o) || Ae(n, o) || Ae(Sl, o) || Ae(a.config.globalProperties, o) || (u = s.__cssModules) && u[o]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : Ae(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function sn(e) {
  return me(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function ct(e, t) {
  return !e || !t ? e || t : me(e) && me(t) ? e.concat(t) : We({}, sn(e), sn(t));
}
let Zn = !0;
function Qo(e) {
  const t = us(e), l = e.proxy, n = e.ctx;
  Zn = !1, t.beforeCreate && za(t.beforeCreate, e, "bc");
  const {
    // state
    data: a,
    computed: i,
    methods: s,
    watch: o,
    provide: r,
    inject: u,
    // lifecycle
    created: v,
    beforeMount: p,
    mounted: m,
    beforeUpdate: g,
    updated: y,
    activated: x,
    deactivated: A,
    beforeDestroy: j,
    beforeUnmount: te,
    destroyed: W,
    unmounted: I,
    render: ae,
    renderTracked: ue,
    renderTriggered: le,
    errorCaptured: be,
    serverPrefetch: ye,
    // public API
    expose: Ce,
    inheritAttrs: xe,
    // assets
    components: U,
    directives: N,
    filters: _
  } = t;
  if (u && er(u, n, null), s)
    for (const C in s) {
      const k = s[C];
      ke(k) && (n[C] = k.bind(l));
    }
  if (a) {
    const C = a.call(l, l);
    _e(C) && (e.data = ya(C));
  }
  if (Zn = !0, i)
    for (const C in i) {
      const k = i[C], $ = ke(k) ? k.bind(l, l) : ke(k.get) ? k.get.bind(l, l) : kt, D = !ke(k) && ke(k.set) ? k.set.bind(l) : kt, ge = se({
        get: $,
        set: D
      });
      Object.defineProperty(n, C, {
        enumerable: !0,
        configurable: !0,
        get: () => ge.value,
        set: (Ne) => ge.value = Ne
      });
    }
  if (o)
    for (const C in o)
      rs(o[C], n, l, C);
  if (r) {
    const C = ke(r) ? r.call(l) : r;
    Reflect.ownKeys(C).forEach((k) => {
      sr(k, C[k]);
    });
  }
  v && za(v, e, "c");
  function F(C, k) {
    me(k) ? k.forEach(($) => C($.bind(l))) : k && C(k.bind(l));
  }
  if (F(Lo, p), F(Rt, m), F(Bo, g), F(qo, y), F(No, x), F(Do, A), F(Jo, be), F(Wo, ue), F(Ko, le), F(zo, te), F(vl, I), F(Ho, ye), me(Ce))
    if (Ce.length) {
      const C = e.exposed || (e.exposed = {});
      Ce.forEach((k) => {
        Object.defineProperty(C, k, {
          get: () => l[k],
          set: ($) => l[k] = $,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  ae && e.render === kt && (e.render = ae), xe != null && (e.inheritAttrs = xe), U && (e.components = U), N && (e.directives = N), ye && ns(e);
}
function er(e, t, l = kt) {
  me(e) && (e = Qn(e));
  for (const n in e) {
    const a = e[n];
    let i;
    _e(a) ? "default" in a ? i = Gl(
      a.from || n,
      a.default,
      !0
    ) : i = Gl(a.from || n) : i = Gl(a), Xe(i) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (s) => i.value = s
    }) : t[n] = i;
  }
}
function za(e, t, l) {
  wt(
    me(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function rs(e, t, l, n) {
  let a = n.includes(".") ? ks(l, n) : () => l[n];
  if (Be(e)) {
    const i = t[e];
    ke(i) && Fe(a, i);
  } else if (ke(e))
    Fe(a, e.bind(l));
  else if (_e(e))
    if (me(e))
      e.forEach((i) => rs(i, t, l, n));
    else {
      const i = ke(e.handler) ? e.handler.bind(l) : t[e.handler];
      ke(i) && Fe(a, i, e);
    }
}
function us(e) {
  const t = e.type, { mixins: l, extends: n } = t, {
    mixins: a,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, o = i.get(t);
  let r;
  return o ? r = o : !a.length && !l && !n ? r = t : (r = {}, a.length && a.forEach(
    (u) => on(r, u, s, !0)
  ), on(r, t, s)), _e(t) && i.set(t, r), r;
}
function on(e, t, l, n = !1) {
  const { mixins: a, extends: i } = t;
  i && on(e, i, l, !0), a && a.forEach(
    (s) => on(e, s, l, !0)
  );
  for (const s in t)
    if (!(n && s === "expose")) {
      const o = tr[s] || l && l[s];
      e[s] = o ? o(e[s], t[s]) : t[s];
    }
  return e;
}
const tr = {
  data: Ha,
  props: Ka,
  emits: Ka,
  // objects
  methods: bl,
  computed: bl,
  // lifecycle
  beforeCreate: Ye,
  created: Ye,
  beforeMount: Ye,
  mounted: Ye,
  beforeUpdate: Ye,
  updated: Ye,
  beforeDestroy: Ye,
  beforeUnmount: Ye,
  destroyed: Ye,
  unmounted: Ye,
  activated: Ye,
  deactivated: Ye,
  errorCaptured: Ye,
  serverPrefetch: Ye,
  // assets
  components: bl,
  directives: bl,
  // watch
  watch: nr,
  // provide / inject
  provide: Ha,
  inject: lr
};
function Ha(e, t) {
  return t ? e ? function() {
    return We(
      ke(e) ? e.call(this, this) : e,
      ke(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function lr(e, t) {
  return bl(Qn(e), Qn(t));
}
function Qn(e) {
  if (me(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++)
      t[e[l]] = e[l];
    return t;
  }
  return e;
}
function Ye(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function bl(e, t) {
  return e ? We(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ka(e, t) {
  return e ? me(e) && me(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : We(
    /* @__PURE__ */ Object.create(null),
    sn(e),
    sn(t ?? {})
  ) : t;
}
function nr(e, t) {
  if (!e) return t;
  if (!t) return e;
  const l = We(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    l[n] = Ye(e[n], t[n]);
  return l;
}
function cs() {
  return {
    app: null,
    config: {
      isNativeTag: xi,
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
let ar = 0;
function ir(e, t) {
  return function(n, a = null) {
    ke(n) || (n = We({}, n)), a != null && !_e(a) && (a = null);
    const i = cs(), s = /* @__PURE__ */ new WeakSet(), o = [];
    let r = !1;
    const u = i.app = {
      _uid: ar++,
      _component: n,
      _props: a,
      _container: null,
      _context: i,
      _instance: null,
      version: Fr,
      get config() {
        return i.config;
      },
      set config(v) {
      },
      use(v, ...p) {
        return s.has(v) || (v && ke(v.install) ? (s.add(v), v.install(u, ...p)) : ke(v) && (s.add(v), v(u, ...p))), u;
      },
      mixin(v) {
        return i.mixins.includes(v) || i.mixins.push(v), u;
      },
      component(v, p) {
        return p ? (i.components[v] = p, u) : i.components[v];
      },
      directive(v, p) {
        return p ? (i.directives[v] = p, u) : i.directives[v];
      },
      mount(v, p, m) {
        if (!r) {
          const g = u._ceVNode || re(n, a);
          return g.appContext = i, m === !0 ? m = "svg" : m === !1 && (m = void 0), e(g, v, m), r = !0, u._container = v, v.__vue_app__ = u, Pn(g.component);
        }
      },
      onUnmount(v) {
        o.push(v);
      },
      unmount() {
        r && (wt(
          o,
          u._instance,
          16
        ), e(null, u._container), delete u._container.__vue_app__);
      },
      provide(v, p) {
        return i.provides[v] = p, u;
      },
      runWithContext(v) {
        const p = ol;
        ol = u;
        try {
          return v();
        } finally {
          ol = p;
        }
      }
    };
    return u;
  };
}
let ol = null;
function sr(e, t) {
  if (Ge) {
    let l = Ge.provides;
    const n = Ge.parent && Ge.parent.provides;
    n === l && (l = Ge.provides = Object.create(n)), l[e] = t;
  }
}
function Gl(e, t, l = !1) {
  const n = Oa();
  if (n || ol) {
    let a = ol ? ol._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return l && ke(t) ? t.call(n && n.proxy) : t;
  }
}
const ds = {}, fs = () => Object.create(ds), vs = (e) => Object.getPrototypeOf(e) === ds;
function or(e, t, l, n = !1) {
  const a = {}, i = fs();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), ms(e, t, a, i);
  for (const s in e.propsOptions[0])
    s in a || (a[s] = void 0);
  l ? e.props = n ? a : wo(a) : e.type.props ? e.props = a : e.props = i, e.attrs = i;
}
function rr(e, t, l, n) {
  const {
    props: a,
    attrs: i,
    vnode: { patchFlag: s }
  } = e, o = Oe(a), [r] = e.propsOptions;
  let u = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || s > 0) && !(s & 16)
  ) {
    if (s & 8) {
      const v = e.vnode.dynamicProps;
      for (let p = 0; p < v.length; p++) {
        let m = v[p];
        if (xn(e.emitsOptions, m))
          continue;
        const g = t[m];
        if (r)
          if (Ae(i, m))
            g !== i[m] && (i[m] = g, u = !0);
          else {
            const y = ot(m);
            a[y] = ea(
              r,
              o,
              y,
              g,
              e,
              !1
            );
          }
        else
          g !== i[m] && (i[m] = g, u = !0);
      }
    }
  } else {
    ms(e, t, a, i) && (u = !0);
    let v;
    for (const p in o)
      (!t || // for camelCase
      !Ae(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((v = Et(p)) === p || !Ae(t, v))) && (r ? l && // for camelCase
      (l[p] !== void 0 || // for kebab-case
      l[v] !== void 0) && (a[p] = ea(
        r,
        o,
        p,
        void 0,
        e,
        !0
      )) : delete a[p]);
    if (i !== o)
      for (const p in i)
        (!t || !Ae(t, p)) && (delete i[p], u = !0);
  }
  u && Pt(e.attrs, "set", "");
}
function ms(e, t, l, n) {
  const [a, i] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let r in t) {
      if (yl(r))
        continue;
      const u = t[r];
      let v;
      a && Ae(a, v = ot(r)) ? !i || !i.includes(v) ? l[v] = u : (o || (o = {}))[v] = u : xn(e.emitsOptions, r) || (!(r in n) || u !== n[r]) && (n[r] = u, s = !0);
    }
  if (i) {
    const r = Oe(l), u = o || Pe;
    for (let v = 0; v < i.length; v++) {
      const p = i[v];
      l[p] = ea(
        a,
        r,
        p,
        u[p],
        e,
        !Ae(u, p)
      );
    }
  }
  return s;
}
function ea(e, t, l, n, a, i) {
  const s = e[l];
  if (s != null) {
    const o = Ae(s, "default");
    if (o && n === void 0) {
      const r = s.default;
      if (s.type !== Function && !s.skipFactory && ke(r)) {
        const { propsDefaults: u } = a;
        if (l in u)
          n = u[l];
        else {
          const v = Nl(a);
          n = u[l] = r.call(
            null,
            t
          ), v();
        }
      } else
        n = r;
      a.ce && a.ce._setProp(l, n);
    }
    s[
      0
      /* shouldCast */
    ] && (i && !o ? n = !1 : s[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === Et(l)) && (n = !0));
  }
  return n;
}
const ur = /* @__PURE__ */ new WeakMap();
function hs(e, t, l = !1) {
  const n = l ? ur : t.propsCache, a = n.get(e);
  if (a)
    return a;
  const i = e.props, s = {}, o = [];
  let r = !1;
  if (!ke(e)) {
    const v = (p) => {
      r = !0;
      const [m, g] = hs(p, t, !0);
      We(s, m), g && o.push(...g);
    };
    !l && t.mixins.length && t.mixins.forEach(v), e.extends && v(e.extends), e.mixins && e.mixins.forEach(v);
  }
  if (!i && !r)
    return _e(e) && n.set(e, ll), ll;
  if (me(i))
    for (let v = 0; v < i.length; v++) {
      const p = ot(i[v]);
      Wa(p) && (s[p] = Pe);
    }
  else if (i)
    for (const v in i) {
      const p = ot(v);
      if (Wa(p)) {
        const m = i[v], g = s[p] = me(m) || ke(m) ? { type: m } : We({}, m), y = g.type;
        let x = !1, A = !0;
        if (me(y))
          for (let j = 0; j < y.length; ++j) {
            const te = y[j], W = ke(te) && te.name;
            if (W === "Boolean") {
              x = !0;
              break;
            } else W === "String" && (A = !1);
          }
        else
          x = ke(y) && y.name === "Boolean";
        g[
          0
          /* shouldCast */
        ] = x, g[
          1
          /* shouldCastTrue */
        ] = A, (x || Ae(g, "default")) && o.push(p);
      }
    }
  const u = [s, o];
  return _e(e) && n.set(e, u), u;
}
function Wa(e) {
  return e[0] !== "$" && !yl(e);
}
const Sa = (e) => e === "_" || e === "_ctx" || e === "$stable", xa = (e) => me(e) ? e.map(yt) : [yt(e)], cr = (e, t, l) => {
  if (t._n)
    return t;
  const n = De((...a) => xa(t(...a)), l);
  return n._c = !1, n;
}, ps = (e, t, l) => {
  const n = e._ctx;
  for (const a in e) {
    if (Sa(a)) continue;
    const i = e[a];
    if (ke(i))
      t[a] = cr(a, i, n);
    else if (i != null) {
      const s = xa(i);
      t[a] = () => s;
    }
  }
}, gs = (e, t) => {
  const l = xa(t);
  e.slots.default = () => l;
}, bs = (e, t, l) => {
  for (const n in t)
    (l || !Sa(n)) && (e[n] = t[n]);
}, dr = (e, t, l) => {
  const n = e.slots = fs();
  if (e.vnode.shapeFlag & 32) {
    const a = t._;
    a ? (bs(n, t, l), l && Oi(n, "_", a, !0)) : ps(t, n);
  } else t && gs(e, t);
}, fr = (e, t, l) => {
  const { vnode: n, slots: a } = e;
  let i = !0, s = Pe;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? l && o === 1 ? i = !1 : bs(a, t, l) : (i = !t.$stable, ps(t, a)), s = t;
  } else t && (gs(e, t), s = { default: 1 });
  if (i)
    for (const o in a)
      !Sa(o) && s[o] == null && delete a[o];
}, Ze = Pr;
function vr(e) {
  return mr(e);
}
function mr(e, t) {
  const l = yn();
  l.__VUE__ = !0;
  const {
    insert: n,
    remove: a,
    patchProp: i,
    createElement: s,
    createText: o,
    createComment: r,
    setText: u,
    setElementText: v,
    parentNode: p,
    nextSibling: m,
    setScopeId: g = kt,
    insertStaticContent: y
  } = e, x = (b, w, P, B = null, L = null, R = null, X = void 0, J = null, K = !!w.dynamicChildren) => {
    if (b === w)
      return;
    b && !hl(b, w) && (B = oe(b), Ne(b, L, R, !0), b = null), w.patchFlag === -2 && (K = !1, w.dynamicChildren = null);
    const { type: z, ref: ve, shapeFlag: Q } = w;
    switch (z) {
      case Tn:
        A(b, w, P, B);
        break;
      case Ut:
        j(b, w, P, B);
        break;
      case Nn:
        b == null && te(w, P, B, X);
        break;
      case M:
        U(
          b,
          w,
          P,
          B,
          L,
          R,
          X,
          J,
          K
        );
        break;
      default:
        Q & 1 ? ae(
          b,
          w,
          P,
          B,
          L,
          R,
          X,
          J,
          K
        ) : Q & 6 ? N(
          b,
          w,
          P,
          B,
          L,
          R,
          X,
          J,
          K
        ) : (Q & 64 || Q & 128) && z.process(
          b,
          w,
          P,
          B,
          L,
          R,
          X,
          J,
          K,
          ne
        );
    }
    ve != null && L ? $l(ve, b && b.ref, R, w || b, !w) : ve == null && b && b.ref != null && $l(b.ref, null, R, b, !0);
  }, A = (b, w, P, B) => {
    if (b == null)
      n(
        w.el = o(w.children),
        P,
        B
      );
    else {
      const L = w.el = b.el;
      w.children !== b.children && u(L, w.children);
    }
  }, j = (b, w, P, B) => {
    b == null ? n(
      w.el = r(w.children || ""),
      P,
      B
    ) : w.el = b.el;
  }, te = (b, w, P, B) => {
    [b.el, b.anchor] = y(
      b.children,
      w,
      P,
      B,
      b.el,
      b.anchor
    );
  }, W = ({ el: b, anchor: w }, P, B) => {
    let L;
    for (; b && b !== w; )
      L = m(b), n(b, P, B), b = L;
    n(w, P, B);
  }, I = ({ el: b, anchor: w }) => {
    let P;
    for (; b && b !== w; )
      P = m(b), a(b), b = P;
    a(w);
  }, ae = (b, w, P, B, L, R, X, J, K) => {
    w.type === "svg" ? X = "svg" : w.type === "math" && (X = "mathml"), b == null ? ue(
      w,
      P,
      B,
      L,
      R,
      X,
      J,
      K
    ) : ye(
      b,
      w,
      L,
      R,
      X,
      J,
      K
    );
  }, ue = (b, w, P, B, L, R, X, J) => {
    let K, z;
    const { props: ve, shapeFlag: Q, transition: ce, dirs: he } = b;
    if (K = b.el = s(
      b.type,
      R,
      ve && ve.is,
      ve
    ), Q & 8 ? v(K, b.children) : Q & 16 && be(
      b.children,
      K,
      null,
      B,
      L,
      jn(b, R),
      X,
      J
    ), he && Ht(b, null, B, "created"), le(K, b, b.scopeId, X, B), ve) {
      for (const Ie in ve)
        Ie !== "value" && !yl(Ie) && i(K, Ie, null, ve[Ie], R, B);
      "value" in ve && i(K, "value", null, ve.value, R), (z = ve.onVnodeBeforeMount) && ht(z, B, b);
    }
    he && Ht(b, null, B, "beforeMount");
    const we = hr(L, ce);
    we && ce.beforeEnter(K), n(K, w, P), ((z = ve && ve.onVnodeMounted) || we || he) && Ze(() => {
      z && ht(z, B, b), we && ce.enter(K), he && Ht(b, null, B, "mounted");
    }, L);
  }, le = (b, w, P, B, L) => {
    if (P && g(b, P), B)
      for (let R = 0; R < B.length; R++)
        g(b, B[R]);
    if (L) {
      let R = L.subTree;
      if (w === R || $s(R.type) && (R.ssContent === w || R.ssFallback === w)) {
        const X = L.vnode;
        le(
          b,
          X,
          X.scopeId,
          X.slotScopeIds,
          L.parent
        );
      }
    }
  }, be = (b, w, P, B, L, R, X, J, K = 0) => {
    for (let z = K; z < b.length; z++) {
      const ve = b[z] = J ? Dt(b[z]) : yt(b[z]);
      x(
        null,
        ve,
        w,
        P,
        B,
        L,
        R,
        X,
        J
      );
    }
  }, ye = (b, w, P, B, L, R, X) => {
    const J = w.el = b.el;
    let { patchFlag: K, dynamicChildren: z, dirs: ve } = w;
    K |= b.patchFlag & 16;
    const Q = b.props || Pe, ce = w.props || Pe;
    let he;
    if (P && Kt(P, !1), (he = ce.onVnodeBeforeUpdate) && ht(he, P, w, b), ve && Ht(w, b, P, "beforeUpdate"), P && Kt(P, !0), (Q.innerHTML && ce.innerHTML == null || Q.textContent && ce.textContent == null) && v(J, ""), z ? Ce(
      b.dynamicChildren,
      z,
      J,
      P,
      B,
      jn(w, L),
      R
    ) : X || k(
      b,
      w,
      J,
      null,
      P,
      B,
      jn(w, L),
      R,
      !1
    ), K > 0) {
      if (K & 16)
        xe(J, Q, ce, P, L);
      else if (K & 2 && Q.class !== ce.class && i(J, "class", null, ce.class, L), K & 4 && i(J, "style", Q.style, ce.style, L), K & 8) {
        const we = w.dynamicProps;
        for (let Ie = 0; Ie < we.length; Ie++) {
          const Se = we[Ie], q = Q[Se], O = ce[Se];
          (O !== q || Se === "value") && i(J, Se, q, O, L, P);
        }
      }
      K & 1 && b.children !== w.children && v(J, w.children);
    } else !X && z == null && xe(J, Q, ce, P, L);
    ((he = ce.onVnodeUpdated) || ve) && Ze(() => {
      he && ht(he, P, w, b), ve && Ht(w, b, P, "updated");
    }, B);
  }, Ce = (b, w, P, B, L, R, X) => {
    for (let J = 0; J < w.length; J++) {
      const K = b[J], z = w[J], ve = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        K.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (K.type === M || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !hl(K, z) || // - In the case of a component, it could contain anything.
        K.shapeFlag & 198) ? p(K.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          P
        )
      );
      x(
        K,
        z,
        ve,
        null,
        B,
        L,
        R,
        X,
        !0
      );
    }
  }, xe = (b, w, P, B, L) => {
    if (w !== P) {
      if (w !== Pe)
        for (const R in w)
          !yl(R) && !(R in P) && i(
            b,
            R,
            w[R],
            null,
            L,
            B
          );
      for (const R in P) {
        if (yl(R)) continue;
        const X = P[R], J = w[R];
        X !== J && R !== "value" && i(b, R, J, X, L, B);
      }
      "value" in P && i(b, "value", w.value, P.value, L);
    }
  }, U = (b, w, P, B, L, R, X, J, K) => {
    const z = w.el = b ? b.el : o(""), ve = w.anchor = b ? b.anchor : o("");
    let { patchFlag: Q, dynamicChildren: ce, slotScopeIds: he } = w;
    he && (J = J ? J.concat(he) : he), b == null ? (n(z, P, B), n(ve, P, B), be(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      w.children || [],
      P,
      ve,
      L,
      R,
      X,
      J,
      K
    )) : Q > 0 && Q & 64 && ce && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    b.dynamicChildren ? (Ce(
      b.dynamicChildren,
      ce,
      P,
      L,
      R,
      X,
      J
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (w.key != null || L && w === L.subTree) && Ta(
      b,
      w,
      !0
      /* shallow */
    )) : k(
      b,
      w,
      P,
      ve,
      L,
      R,
      X,
      J,
      K
    );
  }, N = (b, w, P, B, L, R, X, J, K) => {
    w.slotScopeIds = J, b == null ? w.shapeFlag & 512 ? L.ctx.activate(
      w,
      P,
      B,
      X,
      K
    ) : _(
      w,
      P,
      B,
      L,
      R,
      X,
      K
    ) : H(b, w, K);
  }, _ = (b, w, P, B, L, R, X) => {
    const J = b.component = Er(
      b,
      B,
      L
    );
    if (as(b) && (J.ctx.renderer = ne), Mr(J, !1, X), J.asyncDep) {
      if (L && L.registerDep(J, F, X), !b.el) {
        const K = J.subTree = re(Ut);
        j(null, K, w, P), b.placeholder = K.el;
      }
    } else
      F(
        J,
        b,
        w,
        P,
        L,
        R,
        X
      );
  }, H = (b, w, P) => {
    const B = w.component = b.component;
    if (xr(b, w, P))
      if (B.asyncDep && !B.asyncResolved) {
        C(B, w, P);
        return;
      } else
        B.next = w, B.update();
    else
      w.el = b.el, B.vnode = w;
  }, F = (b, w, P, B, L, R, X) => {
    const J = () => {
      if (b.isMounted) {
        let { next: Q, bu: ce, u: he, parent: we, vnode: Ie } = b;
        {
          const de = ys(b);
          if (de) {
            Q && (Q.el = Ie.el, C(b, Q, X)), de.asyncDep.then(() => {
              b.isUnmounted || J();
            });
            return;
          }
        }
        let Se = Q, q;
        Kt(b, !1), Q ? (Q.el = Ie.el, C(b, Q, X)) : Q = Ie, ce && Wl(ce), (q = Q.props && Q.props.onVnodeBeforeUpdate) && ht(q, we, Q, Ie), Kt(b, !0);
        const O = Ga(b), S = b.subTree;
        b.subTree = O, x(
          S,
          O,
          // parent may have changed if it's in a teleport
          p(S.el),
          // anchor may have changed if it's in a fragment
          oe(S),
          b,
          L,
          R
        ), Q.el = O.el, Se === null && Tr(b, O.el), he && Ze(he, L), (q = Q.props && Q.props.onVnodeUpdated) && Ze(
          () => ht(q, we, Q, Ie),
          L
        );
      } else {
        let Q;
        const { el: ce, props: he } = w, { bm: we, m: Ie, parent: Se, root: q, type: O } = b, S = sl(w);
        Kt(b, !1), we && Wl(we), !S && (Q = he && he.onVnodeBeforeMount) && ht(Q, Se, w), Kt(b, !0);
        {
          q.ce && // @ts-expect-error _def is private
          q.ce._def.shadowRoot !== !1 && q.ce._injectChildStyle(O);
          const de = b.subTree = Ga(b);
          x(
            null,
            de,
            P,
            B,
            b,
            L,
            R
          ), w.el = de.el;
        }
        if (Ie && Ze(Ie, L), !S && (Q = he && he.onVnodeMounted)) {
          const de = w;
          Ze(
            () => ht(Q, Se, de),
            L
          );
        }
        (w.shapeFlag & 256 || Se && sl(Se.vnode) && Se.vnode.shapeFlag & 256) && b.a && Ze(b.a, L), b.isMounted = !0, w = P = B = null;
      }
    };
    b.scope.on();
    const K = b.effect = new Ei(J);
    b.scope.off();
    const z = b.update = K.run.bind(K), ve = b.job = K.runIfDirty.bind(K);
    ve.i = b, ve.id = b.uid, K.scheduler = () => Ca(ve), Kt(b, !0), z();
  }, C = (b, w, P) => {
    w.component = b;
    const B = b.vnode.props;
    b.vnode = w, b.next = null, rr(b, w.props, B, P), fr(b, w.children, P), At(), Na(b), It();
  }, k = (b, w, P, B, L, R, X, J, K = !1) => {
    const z = b && b.children, ve = b ? b.shapeFlag : 0, Q = w.children, { patchFlag: ce, shapeFlag: he } = w;
    if (ce > 0) {
      if (ce & 128) {
        D(
          z,
          Q,
          P,
          B,
          L,
          R,
          X,
          J,
          K
        );
        return;
      } else if (ce & 256) {
        $(
          z,
          Q,
          P,
          B,
          L,
          R,
          X,
          J,
          K
        );
        return;
      }
    }
    he & 8 ? (ve & 16 && Y(z, L, R), Q !== z && v(P, Q)) : ve & 16 ? he & 16 ? D(
      z,
      Q,
      P,
      B,
      L,
      R,
      X,
      J,
      K
    ) : Y(z, L, R, !0) : (ve & 8 && v(P, ""), he & 16 && be(
      Q,
      P,
      B,
      L,
      R,
      X,
      J,
      K
    ));
  }, $ = (b, w, P, B, L, R, X, J, K) => {
    b = b || ll, w = w || ll;
    const z = b.length, ve = w.length, Q = Math.min(z, ve);
    let ce;
    for (ce = 0; ce < Q; ce++) {
      const he = w[ce] = K ? Dt(w[ce]) : yt(w[ce]);
      x(
        b[ce],
        he,
        P,
        null,
        L,
        R,
        X,
        J,
        K
      );
    }
    z > ve ? Y(
      b,
      L,
      R,
      !0,
      !1,
      Q
    ) : be(
      w,
      P,
      B,
      L,
      R,
      X,
      J,
      K,
      Q
    );
  }, D = (b, w, P, B, L, R, X, J, K) => {
    let z = 0;
    const ve = w.length;
    let Q = b.length - 1, ce = ve - 1;
    for (; z <= Q && z <= ce; ) {
      const he = b[z], we = w[z] = K ? Dt(w[z]) : yt(w[z]);
      if (hl(he, we))
        x(
          he,
          we,
          P,
          null,
          L,
          R,
          X,
          J,
          K
        );
      else
        break;
      z++;
    }
    for (; z <= Q && z <= ce; ) {
      const he = b[Q], we = w[ce] = K ? Dt(w[ce]) : yt(w[ce]);
      if (hl(he, we))
        x(
          he,
          we,
          P,
          null,
          L,
          R,
          X,
          J,
          K
        );
      else
        break;
      Q--, ce--;
    }
    if (z > Q) {
      if (z <= ce) {
        const he = ce + 1, we = he < ve ? w[he].el : B;
        for (; z <= ce; )
          x(
            null,
            w[z] = K ? Dt(w[z]) : yt(w[z]),
            P,
            we,
            L,
            R,
            X,
            J,
            K
          ), z++;
      }
    } else if (z > ce)
      for (; z <= Q; )
        Ne(b[z], L, R, !0), z++;
    else {
      const he = z, we = z, Ie = /* @__PURE__ */ new Map();
      for (z = we; z <= ce; z++) {
        const Re = w[z] = K ? Dt(w[z]) : yt(w[z]);
        Re.key != null && Ie.set(Re.key, z);
      }
      let Se, q = 0;
      const O = ce - we + 1;
      let S = !1, de = 0;
      const qe = new Array(O);
      for (z = 0; z < O; z++) qe[z] = 0;
      for (z = he; z <= Q; z++) {
        const Re = b[z];
        if (q >= O) {
          Ne(Re, L, R, !0);
          continue;
        }
        let ze;
        if (Re.key != null)
          ze = Ie.get(Re.key);
        else
          for (Se = we; Se <= ce; Se++)
            if (qe[Se - we] === 0 && hl(Re, w[Se])) {
              ze = Se;
              break;
            }
        ze === void 0 ? Ne(Re, L, R, !0) : (qe[ze - we] = z + 1, ze >= de ? de = ze : S = !0, x(
          Re,
          w[ze],
          P,
          null,
          L,
          R,
          X,
          J,
          K
        ), q++);
      }
      const Ct = S ? pr(qe) : ll;
      for (Se = Ct.length - 1, z = O - 1; z >= 0; z--) {
        const Re = we + z, ze = w[Re], Ua = w[Re + 1], Ea = Re + 1 < ve ? (
          // #13559, fallback to el placeholder for unresolved async component
          Ua.el || Ua.placeholder
        ) : B;
        qe[z] === 0 ? x(
          null,
          ze,
          P,
          Ea,
          L,
          R,
          X,
          J,
          K
        ) : S && (Se < 0 || z !== Ct[Se] ? ge(ze, P, Ea, 2) : Se--);
      }
    }
  }, ge = (b, w, P, B, L = null) => {
    const { el: R, type: X, transition: J, children: K, shapeFlag: z } = b;
    if (z & 6) {
      ge(b.component.subTree, w, P, B);
      return;
    }
    if (z & 128) {
      b.suspense.move(w, P, B);
      return;
    }
    if (z & 64) {
      X.move(b, w, P, ne);
      return;
    }
    if (X === M) {
      n(R, w, P);
      for (let Q = 0; Q < K.length; Q++)
        ge(K[Q], w, P, B);
      n(b.anchor, w, P);
      return;
    }
    if (X === Nn) {
      W(b, w, P);
      return;
    }
    if (B !== 2 && z & 1 && J)
      if (B === 0)
        J.beforeEnter(R), n(R, w, P), Ze(() => J.enter(R), L);
      else {
        const { leave: Q, delayLeave: ce, afterLeave: he } = J, we = () => {
          b.ctx.isUnmounted ? a(R) : n(R, w, P);
        }, Ie = () => {
          R._isLeaving && R[jo](
            !0
            /* cancelled */
          ), Q(R, () => {
            we(), he && he();
          });
        };
        ce ? ce(R, we, Ie) : Ie();
      }
    else
      n(R, w, P);
  }, Ne = (b, w, P, B = !1, L = !1) => {
    const {
      type: R,
      props: X,
      ref: J,
      children: K,
      dynamicChildren: z,
      shapeFlag: ve,
      patchFlag: Q,
      dirs: ce,
      cacheIndex: he
    } = b;
    if (Q === -2 && (L = !1), J != null && (At(), $l(J, null, P, b, !0), It()), he != null && (w.renderCache[he] = void 0), ve & 256) {
      w.ctx.deactivate(b);
      return;
    }
    const we = ve & 1 && ce, Ie = !sl(b);
    let Se;
    if (Ie && (Se = X && X.onVnodeBeforeUnmount) && ht(Se, w, b), ve & 6)
      E(b.component, P, B);
    else {
      if (ve & 128) {
        b.suspense.unmount(P, B);
        return;
      }
      we && Ht(b, null, w, "beforeUnmount"), ve & 64 ? b.type.remove(
        b,
        w,
        P,
        ne,
        B
      ) : z && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !z.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (R !== M || Q > 0 && Q & 64) ? Y(
        z,
        w,
        P,
        !1,
        !0
      ) : (R === M && Q & 384 || !L && ve & 16) && Y(K, w, P), B && zt(b);
    }
    (Ie && (Se = X && X.onVnodeUnmounted) || we) && Ze(() => {
      Se && ht(Se, w, b), we && Ht(b, null, w, "unmounted");
    }, P);
  }, zt = (b) => {
    const { type: w, el: P, anchor: B, transition: L } = b;
    if (w === M) {
      dt(P, B);
      return;
    }
    if (w === Nn) {
      I(b);
      return;
    }
    const R = () => {
      a(P), L && !L.persisted && L.afterLeave && L.afterLeave();
    };
    if (b.shapeFlag & 1 && L && !L.persisted) {
      const { leave: X, delayLeave: J } = L, K = () => X(P, R);
      J ? J(b.el, R, K) : K();
    } else
      R();
  }, dt = (b, w) => {
    let P;
    for (; b !== w; )
      P = m(b), a(b), b = P;
    a(w);
  }, E = (b, w, P) => {
    const { bum: B, scope: L, job: R, subTree: X, um: J, m: K, a: z } = b;
    Ja(K), Ja(z), B && Wl(B), L.stop(), R && (R.flags |= 8, Ne(X, b, w, P)), J && Ze(J, w), Ze(() => {
      b.isUnmounted = !0;
    }, w);
  }, Y = (b, w, P, B = !1, L = !1, R = 0) => {
    for (let X = R; X < b.length; X++)
      Ne(b[X], w, P, B, L);
  }, oe = (b) => {
    if (b.shapeFlag & 6)
      return oe(b.component.subTree);
    if (b.shapeFlag & 128)
      return b.suspense.next();
    const w = m(b.anchor || b.el), P = w && w[es];
    return P ? m(P) : w;
  };
  let pe = !1;
  const Te = (b, w, P) => {
    b == null ? w._vnode && Ne(w._vnode, null, null, !0) : x(
      w._vnode || null,
      b,
      w,
      null,
      null,
      null,
      P
    ), w._vnode = b, pe || (pe = !0, Na(), Yi(), pe = !1);
  }, ne = {
    p: x,
    um: Ne,
    m: ge,
    r: zt,
    mt: _,
    mc: be,
    pc: k,
    pbc: Ce,
    n: oe,
    o: e
  };
  return {
    render: Te,
    hydrate: void 0,
    createApp: ir(Te)
  };
}
function jn({ type: e, props: t }, l) {
  return l === "svg" && e === "foreignObject" || l === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : l;
}
function Kt({ effect: e, job: t }, l) {
  l ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function hr(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ta(e, t, l = !1) {
  const n = e.children, a = t.children;
  if (me(n) && me(a))
    for (let i = 0; i < n.length; i++) {
      const s = n[i];
      let o = a[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = a[i] = Dt(a[i]), o.el = s.el), !l && o.patchFlag !== -2 && Ta(s, o)), o.type === Tn && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = s.el), o.type === Ut && !o.el && (o.el = s.el);
    }
}
function pr(e) {
  const t = e.slice(), l = [0];
  let n, a, i, s, o;
  const r = e.length;
  for (n = 0; n < r; n++) {
    const u = e[n];
    if (u !== 0) {
      if (a = l[l.length - 1], e[a] < u) {
        t[n] = a, l.push(n);
        continue;
      }
      for (i = 0, s = l.length - 1; i < s; )
        o = i + s >> 1, e[l[o]] < u ? i = o + 1 : s = o;
      u < e[l[i]] && (i > 0 && (t[n] = l[i - 1]), l[i] = n);
    }
  }
  for (i = l.length, s = l[i - 1]; i-- > 0; )
    l[i] = s, s = t[s];
  return l;
}
function ys(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : ys(t);
}
function Ja(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const gr = Symbol.for("v-scx"), br = () => Gl(gr);
function yr(e, t) {
  return Pa(
    e,
    null,
    { flush: "sync" }
  );
}
function Fe(e, t, l) {
  return Pa(e, t, l);
}
function Pa(e, t, l = Pe) {
  const { immediate: n, deep: a, flush: i, once: s } = l, o = We({}, l), r = t && n || !t && i !== "post";
  let u;
  if (Ml) {
    if (i === "sync") {
      const g = br();
      u = g.__watcherHandles || (g.__watcherHandles = []);
    } else if (!r) {
      const g = () => {
      };
      return g.stop = kt, g.resume = kt, g.pause = kt, g;
    }
  }
  const v = Ge;
  o.call = (g, y, x) => wt(g, v, y, x);
  let p = !1;
  i === "post" ? o.scheduler = (g) => {
    Ze(g, v && v.suspense);
  } : i !== "sync" && (p = !0, o.scheduler = (g, y) => {
    y ? g() : Ca(g);
  }), o.augmentJob = (g) => {
    t && (g.flags |= 4), p && (g.flags |= 2, v && (g.id = v.uid, g.i = v));
  };
  const m = Ao(e, t, o);
  return Ml && (u ? u.push(m) : r && m()), m;
}
function kr(e, t, l) {
  const n = this.proxy, a = Be(e) ? e.includes(".") ? ks(n, e) : () => n[e] : e.bind(n, n);
  let i;
  ke(t) ? i = t : (i = t.handler, l = t);
  const s = Nl(this), o = Pa(a, i.bind(n), l);
  return s(), o;
}
function ks(e, t) {
  const l = t.split(".");
  return () => {
    let n = e;
    for (let a = 0; a < l.length && n; a++)
      n = n[l[a]];
    return n;
  };
}
function jt(e, t, l = Pe) {
  const n = Oa(), a = ot(t), i = Et(t), s = ws(e, a), o = To((r, u) => {
    let v, p = Pe, m;
    return yr(() => {
      const g = e[a];
      nt(v, g) && (v = g, u());
    }), {
      get() {
        return r(), l.get ? l.get(v) : v;
      },
      set(g) {
        const y = l.set ? l.set(g) : g;
        if (!nt(y, v) && !(p !== Pe && nt(g, p)))
          return;
        const x = n.vnode.props;
        x && // check if parent has passed v-model
        (t in x || a in x || i in x) && (`onUpdate:${t}` in x || `onUpdate:${a}` in x || `onUpdate:${i}` in x) || (v = g, u()), n.emit(`update:${t}`, y), nt(g, y) && nt(g, p) && !nt(y, m) && u(), p = g, m = y;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let r = 0;
    return {
      next() {
        return r < 2 ? { value: r++ ? s || Pe : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const ws = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ot(t)}Modifiers`] || e[`${Et(t)}Modifiers`];
function wr(e, t, ...l) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Pe;
  let a = l;
  const i = t.startsWith("update:"), s = i && ws(n, t.slice(7));
  s && (s.trim && (a = l.map((v) => Be(v) ? v.trim() : v)), s.number && (a = l.map(Ql)));
  let o, r = n[o = In(t)] || // also try camelCase event handler (#2249)
  n[o = In(ot(t))];
  !r && i && (r = n[o = In(Et(t))]), r && wt(
    r,
    e,
    6,
    a
  );
  const u = n[o + "Once"];
  if (u) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, wt(
      u,
      e,
      6,
      a
    );
  }
}
const Cr = /* @__PURE__ */ new WeakMap();
function Cs(e, t, l = !1) {
  const n = l ? Cr : t.emitsCache, a = n.get(e);
  if (a !== void 0)
    return a;
  const i = e.emits;
  let s = {}, o = !1;
  if (!ke(e)) {
    const r = (u) => {
      const v = Cs(u, t, !0);
      v && (o = !0, We(s, v));
    };
    !l && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
  }
  return !i && !o ? (_e(e) && n.set(e, null), null) : (me(i) ? i.forEach((r) => s[r] = null) : We(s, i), _e(e) && n.set(e, s), s);
}
function xn(e, t) {
  return !e || !pn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Ae(e, t[0].toLowerCase() + t.slice(1)) || Ae(e, Et(t)) || Ae(e, t));
}
function Ga(e) {
  const {
    type: t,
    vnode: l,
    proxy: n,
    withProxy: a,
    propsOptions: [i],
    slots: s,
    attrs: o,
    emit: r,
    render: u,
    renderCache: v,
    props: p,
    data: m,
    setupState: g,
    ctx: y,
    inheritAttrs: x
  } = e, A = nn(e);
  let j, te;
  try {
    if (l.shapeFlag & 4) {
      const I = a || n, ae = I;
      j = yt(
        u.call(
          ae,
          I,
          v,
          p,
          g,
          m,
          y
        )
      ), te = o;
    } else {
      const I = t;
      j = yt(
        I.length > 1 ? I(
          p,
          { attrs: o, slots: s, emit: r }
        ) : I(
          p,
          null
        )
      ), te = t.props ? o : $r(o);
    }
  } catch (I) {
    xl.length = 0, Cn(I, e, 1), j = re(Ut);
  }
  let W = j;
  if (te && x !== !1) {
    const I = Object.keys(te), { shapeFlag: ae } = W;
    I.length && ae & 7 && (i && I.some(da) && (te = Sr(
      te,
      i
    )), W = ul(W, te, !1, !0));
  }
  return l.dirs && (W = ul(W, null, !1, !0), W.dirs = W.dirs ? W.dirs.concat(l.dirs) : l.dirs), l.transition && $a(W, l.transition), j = W, nn(A), j;
}
const $r = (e) => {
  let t;
  for (const l in e)
    (l === "class" || l === "style" || pn(l)) && ((t || (t = {}))[l] = e[l]);
  return t;
}, Sr = (e, t) => {
  const l = {};
  for (const n in e)
    (!da(n) || !(n.slice(9) in t)) && (l[n] = e[n]);
  return l;
};
function xr(e, t, l) {
  const { props: n, children: a, component: i } = e, { props: s, children: o, patchFlag: r } = t, u = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (l && r >= 0) {
    if (r & 1024)
      return !0;
    if (r & 16)
      return n ? Xa(n, s, u) : !!s;
    if (r & 8) {
      const v = t.dynamicProps;
      for (let p = 0; p < v.length; p++) {
        const m = v[p];
        if (s[m] !== n[m] && !xn(u, m))
          return !0;
      }
    }
  } else
    return (a || o) && (!o || !o.$stable) ? !0 : n === s ? !1 : n ? s ? Xa(n, s, u) : !0 : !!s;
  return !1;
}
function Xa(e, t, l) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let a = 0; a < n.length; a++) {
    const i = n[a];
    if (t[i] !== e[i] && !xn(l, i))
      return !0;
  }
  return !1;
}
function Tr({ vnode: e, parent: t }, l) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = l, t = t.parent;
    else
      break;
  }
}
const $s = (e) => e.__isSuspense;
function Pr(e, t) {
  t && t.pendingBranch ? me(e) ? t.effects.push(...e) : t.effects.push(e) : Eo(e);
}
const M = Symbol.for("v-fgt"), Tn = Symbol.for("v-txt"), Ut = Symbol.for("v-cmt"), Nn = Symbol.for("v-stc"), xl = [];
let st = null;
function c(e = !1) {
  xl.push(st = e ? null : []);
}
function Vr() {
  xl.pop(), st = xl[xl.length - 1] || null;
}
let Ul = 1;
function rn(e, t = !1) {
  Ul += e, e < 0 && st && t && (st.hasOnce = !0);
}
function Ss(e) {
  return e.dynamicChildren = Ul > 0 ? st || ll : null, Vr(), Ul > 0 && st && st.push(e), e;
}
function f(e, t, l, n, a, i) {
  return Ss(
    d(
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
function Ue(e, t, l, n, a) {
  return Ss(
    re(
      e,
      t,
      l,
      n,
      a,
      !0
    )
  );
}
function El(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function hl(e, t) {
  return e.type === t.type && e.key === t.key;
}
const xs = ({ key: e }) => e ?? null, Xl = ({
  ref: e,
  ref_key: t,
  ref_for: l
}) => (typeof e == "number" && (e = "" + e), e != null ? Be(e) || Xe(e) || ke(e) ? { i: Ke, r: e, k: t, f: !!l } : e : null);
function d(e, t = null, l = null, n = 0, a = null, i = e === M ? 0 : 1, s = !1, o = !1) {
  const r = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && xs(t),
    ref: t && Xl(t),
    scopeId: Qi,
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
    ctx: Ke
  };
  return o ? (Va(r, l), i & 128 && e.normalize(r)) : l && (r.shapeFlag |= Be(l) ? 8 : 16), Ul > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  st && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (r.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  r.patchFlag !== 32 && st.push(r), r;
}
const re = Or;
function Or(e, t = null, l = null, n = 0, a = null, i = !1) {
  if ((!e || e === Xo) && (e = Ut), El(e)) {
    const o = ul(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && Va(o, l), Ul > 0 && !i && st && (o.shapeFlag & 6 ? st[st.indexOf(e)] = o : st.push(o)), o.patchFlag = -2, o;
  }
  if (Dr(e) && (e = e.__vccOpts), t) {
    t = Ar(t);
    let { class: o, style: r } = t;
    o && !Be(o) && (t.class = it(o)), _e(r) && (wa(r) && !me(r) && (r = We({}, r)), t.style = Vl(r));
  }
  const s = Be(e) ? 1 : $s(e) ? 128 : Mo(e) ? 64 : _e(e) ? 4 : ke(e) ? 2 : 0;
  return d(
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
function Ar(e) {
  return e ? wa(e) || vs(e) ? We({}, e) : e : null;
}
function ul(e, t, l = !1, n = !1) {
  const { props: a, ref: i, patchFlag: s, children: o, transition: r } = e, u = t ? rl(a || {}, t) : a, v = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && xs(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      l && i ? me(i) ? i.concat(Xl(t)) : [i, Xl(t)] : Xl(t)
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
    patchFlag: t && e.type !== M ? s === -1 ? 16 : s | 16 : s,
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
    ssContent: e.ssContent && ul(e.ssContent),
    ssFallback: e.ssFallback && ul(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return r && n && $a(
    v,
    r.clone(v)
  ), v;
}
function G(e = " ", t = 0) {
  return re(Tn, null, e, t);
}
function V(e = "", t = !1) {
  return t ? (c(), Ue(Ut, null, e)) : re(Ut, null, e);
}
function yt(e) {
  return e == null || typeof e == "boolean" ? re(Ut) : me(e) ? re(
    M,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : El(e) ? Dt(e) : re(Tn, null, String(e));
}
function Dt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : ul(e);
}
function Va(e, t) {
  let l = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (me(t))
    l = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), Va(e, a()), a._c && (a._d = !0));
      return;
    } else {
      l = 32;
      const a = t._;
      !a && !vs(t) ? t._ctx = Ke : a === 3 && Ke && (Ke.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else ke(t) ? (t = { default: t, _ctx: Ke }, l = 32) : (t = String(t), n & 64 ? (l = 16, t = [G(t)]) : l = 8);
  e.children = t, e.shapeFlag |= l;
}
function rl(...e) {
  const t = {};
  for (let l = 0; l < e.length; l++) {
    const n = e[l];
    for (const a in n)
      if (a === "class")
        t.class !== n.class && (t.class = it([t.class, n.class]));
      else if (a === "style")
        t.style = Vl([t.style, n.style]);
      else if (pn(a)) {
        const i = t[a], s = n[a];
        s && i !== s && !(me(i) && i.includes(s)) && (t[a] = i ? [].concat(i, s) : s);
      } else a !== "" && (t[a] = n[a]);
  }
  return t;
}
function ht(e, t, l, n = null) {
  wt(e, t, 7, [
    l,
    n
  ]);
}
const Ir = cs();
let Ur = 0;
function Er(e, t, l) {
  const n = e.type, a = (t ? t.appContext : e.appContext) || Ir, i = {
    uid: Ur++,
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
    scope: new eo(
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
    propsOptions: hs(n, a),
    emitsOptions: Cs(n, a),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Pe,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: Pe,
    data: Pe,
    props: Pe,
    attrs: Pe,
    slots: Pe,
    refs: Pe,
    setupState: Pe,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = wr.bind(null, i), e.ce && e.ce(i), i;
}
let Ge = null;
const Oa = () => Ge || Ke;
let un, ta;
{
  const e = yn(), t = (l, n) => {
    let a;
    return (a = e[l]) || (a = e[l] = []), a.push(n), (i) => {
      a.length > 1 ? a.forEach((s) => s(i)) : a[0](i);
    };
  };
  un = t(
    "__VUE_INSTANCE_SETTERS__",
    (l) => Ge = l
  ), ta = t(
    "__VUE_SSR_SETTERS__",
    (l) => Ml = l
  );
}
const Nl = (e) => {
  const t = Ge;
  return un(e), e.scope.on(), () => {
    e.scope.off(), un(t);
  };
}, Ya = () => {
  Ge && Ge.scope.off(), un(null);
};
function Ts(e) {
  return e.vnode.shapeFlag & 4;
}
let Ml = !1;
function Mr(e, t = !1, l = !1) {
  t && ta(t);
  const { props: n, children: a } = e.vnode, i = Ts(e);
  or(e, n, i, t), dr(e, a, l || t);
  const s = i ? _r(e, t) : void 0;
  return t && ta(!1), s;
}
function _r(e, t) {
  const l = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Zo);
  const { setup: n } = l;
  if (n) {
    At();
    const a = e.setupContext = n.length > 1 ? jr(e) : null, i = Nl(e), s = Rl(
      n,
      e,
      0,
      [
        e.props,
        a
      ]
    ), o = Ti(s);
    if (It(), i(), (o || e.sp) && !sl(e) && ns(e), o) {
      if (s.then(Ya, Ya), t)
        return s.then((r) => {
          Za(e, r);
        }).catch((r) => {
          Cn(r, e, 0);
        });
      e.asyncDep = s;
    } else
      Za(e, s);
  } else
    Ps(e);
}
function Za(e, t, l) {
  ke(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : _e(t) && (e.setupState = Ji(t)), Ps(e);
}
function Ps(e, t, l) {
  const n = e.type;
  e.render || (e.render = n.render || kt);
  {
    const a = Nl(e);
    At();
    try {
      Qo(e);
    } finally {
      It(), a();
    }
  }
}
const Rr = {
  get(e, t) {
    return Je(e, "get", ""), e[t];
  }
};
function jr(e) {
  const t = (l) => {
    e.exposed = l || {};
  };
  return {
    attrs: new Proxy(e.attrs, Rr),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Pn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Ji(Co(e.exposed)), {
    get(t, l) {
      if (l in t)
        return t[l];
      if (l in Sl)
        return Sl[l](e);
    },
    has(t, l) {
      return l in t || l in Sl;
    }
  })) : e.proxy;
}
function Nr(e, t = !0) {
  return ke(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Dr(e) {
  return ke(e) && "__vccOpts" in e;
}
const se = (e, t) => Vo(e, t, Ml);
function Z(e, t, l) {
  try {
    rn(-1);
    const n = arguments.length;
    return n === 2 ? _e(t) && !me(t) ? El(t) ? re(e, null, [t]) : re(e, t) : re(e, null, t) : (n > 3 ? l = Array.prototype.slice.call(arguments, 2) : n === 3 && El(l) && (l = [l]), re(e, t, l));
  } finally {
    rn(1);
  }
}
const Fr = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let la;
const Qa = typeof window < "u" && window.trustedTypes;
if (Qa)
  try {
    la = /* @__PURE__ */ Qa.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Vs = la ? (e) => la.createHTML(e) : (e) => e, Lr = "http://www.w3.org/2000/svg", Br = "http://www.w3.org/1998/Math/MathML", xt = typeof document < "u" ? document : null, ei = xt && /* @__PURE__ */ xt.createElement("template"), qr = {
  insert: (e, t, l) => {
    t.insertBefore(e, l || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, l, n) => {
    const a = t === "svg" ? xt.createElementNS(Lr, e) : t === "mathml" ? xt.createElementNS(Br, e) : l ? xt.createElement(e, { is: l }) : xt.createElement(e);
    return e === "select" && n && n.multiple != null && a.setAttribute("multiple", n.multiple), a;
  },
  createText: (e) => xt.createTextNode(e),
  createComment: (e) => xt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => xt.querySelector(e),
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
      ei.innerHTML = Vs(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = ei.content;
      if (n === "svg" || n === "mathml") {
        const r = o.firstChild;
        for (; r.firstChild; )
          o.appendChild(r.firstChild);
        o.removeChild(r);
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
}, zr = Symbol("_vtc");
function Hr(e, t, l) {
  const n = e[zr];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : l ? e.setAttribute("class", t) : e.className = t;
}
const cn = Symbol("_vod"), Os = Symbol("_vsh"), Kr = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: l }) {
    e[cn] = e.style.display === "none" ? "" : e.style.display, l && t ? l.beforeEnter(e) : pl(e, t);
  },
  mounted(e, { value: t }, { transition: l }) {
    l && t && l.enter(e);
  },
  updated(e, { value: t, oldValue: l }, { transition: n }) {
    !t != !l && (n ? t ? (n.beforeEnter(e), pl(e, !0), n.enter(e)) : n.leave(e, () => {
      pl(e, !1);
    }) : pl(e, t));
  },
  beforeUnmount(e, { value: t }) {
    pl(e, t);
  }
};
function pl(e, t) {
  e.style.display = t ? e[cn] : "none", e[Os] = !t;
}
const Wr = Symbol(""), Jr = /(?:^|;)\s*display\s*:/;
function Gr(e, t, l) {
  const n = e.style, a = Be(l);
  let i = !1;
  if (l && !a) {
    if (t)
      if (Be(t))
        for (const s of t.split(";")) {
          const o = s.slice(0, s.indexOf(":")).trim();
          l[o] == null && Yl(n, o, "");
        }
      else
        for (const s in t)
          l[s] == null && Yl(n, s, "");
    for (const s in l)
      s === "display" && (i = !0), Yl(n, s, l[s]);
  } else if (a) {
    if (t !== l) {
      const s = n[Wr];
      s && (l += ";" + s), n.cssText = l, i = Jr.test(l);
    }
  } else t && e.removeAttribute("style");
  cn in e && (e[cn] = i ? n.display : "", e[Os] && (n.display = "none"));
}
const ti = /\s*!important$/;
function Yl(e, t, l) {
  if (me(l))
    l.forEach((n) => Yl(e, t, n));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const n = Xr(e, t);
    ti.test(l) ? e.setProperty(
      Et(n),
      l.replace(ti, ""),
      "important"
    ) : e[n] = l;
  }
}
const li = ["Webkit", "Moz", "ms"], Dn = {};
function Xr(e, t) {
  const l = Dn[t];
  if (l)
    return l;
  let n = ot(t);
  if (n !== "filter" && n in e)
    return Dn[t] = n;
  n = bn(n);
  for (let a = 0; a < li.length; a++) {
    const i = li[a] + n;
    if (i in e)
      return Dn[t] = i;
  }
  return t;
}
const ni = "http://www.w3.org/1999/xlink";
function ai(e, t, l, n, a, i = Zs(t)) {
  n && t.startsWith("xlink:") ? l == null ? e.removeAttributeNS(ni, t.slice(6, t.length)) : e.setAttributeNS(ni, t, l) : l == null || i && !Ai(l) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : mt(l) ? String(l) : l
  );
}
function ii(e, t, l, n, a) {
  if (t === "innerHTML" || t === "textContent") {
    l != null && (e[t] = t === "innerHTML" ? Vs(l) : l);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const o = i === "OPTION" ? e.getAttribute("value") || "" : e.value, r = l == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(l);
    (o !== r || !("_value" in e)) && (e.value = r), l == null && e.removeAttribute(t), e._value = l;
    return;
  }
  let s = !1;
  if (l === "" || l == null) {
    const o = typeof e[t];
    o === "boolean" ? l = Ai(l) : l == null && o === "string" ? (l = "", s = !0) : o === "number" && (l = 0, s = !0);
  }
  try {
    e[t] = l;
  } catch {
  }
  s && e.removeAttribute(a || t);
}
function Ot(e, t, l, n) {
  e.addEventListener(t, l, n);
}
function Yr(e, t, l, n) {
  e.removeEventListener(t, l, n);
}
const si = Symbol("_vei");
function Zr(e, t, l, n, a = null) {
  const i = e[si] || (e[si] = {}), s = i[t];
  if (n && s)
    s.value = n;
  else {
    const [o, r] = Qr(t);
    if (n) {
      const u = i[t] = lu(
        n,
        a
      );
      Ot(e, o, u, r);
    } else s && (Yr(e, o, s, r), i[t] = void 0);
  }
}
const oi = /(?:Once|Passive|Capture)$/;
function Qr(e) {
  let t;
  if (oi.test(e)) {
    t = {};
    let n;
    for (; n = e.match(oi); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Et(e.slice(2)), t];
}
let Fn = 0;
const eu = /* @__PURE__ */ Promise.resolve(), tu = () => Fn || (eu.then(() => Fn = 0), Fn = Date.now());
function lu(e, t) {
  const l = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= l.attached)
      return;
    wt(
      nu(n, l.value),
      t,
      5,
      [n]
    );
  };
  return l.value = e, l.attached = tu(), l;
}
function nu(e, t) {
  if (me(t)) {
    const l = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      l.call(e), e._stopped = !0;
    }, t.map(
      (n) => (a) => !a._stopped && n && n(a)
    );
  } else
    return t;
}
const ri = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, au = (e, t, l, n, a, i) => {
  const s = a === "svg";
  t === "class" ? Hr(e, n, s) : t === "style" ? Gr(e, l, n) : pn(t) ? da(t) || Zr(e, t, l, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : iu(e, t, n, s)) ? (ii(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ai(e, t, n, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Be(n)) ? ii(e, ot(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), ai(e, t, n, s));
};
function iu(e, t, l, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && ri(t) && ke(l));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return ri(t) && Be(l) ? !1 : t in e;
}
const qt = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return me(t) ? (l) => Wl(t, l) : t;
};
function su(e) {
  e.target.composing = !0;
}
function ui(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const ut = Symbol("_assign"), Me = {
  created(e, { modifiers: { lazy: t, trim: l, number: n } }, a) {
    e[ut] = qt(a);
    const i = n || a.props && a.props.type === "number";
    Ot(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let o = e.value;
      l && (o = o.trim()), i && (o = Ql(o)), e[ut](o);
    }), l && Ot(e, "change", () => {
      e.value = e.value.trim();
    }), t || (Ot(e, "compositionstart", su), Ot(e, "compositionend", ui), Ot(e, "change", ui));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: l, modifiers: { lazy: n, trim: a, number: i } }, s) {
    if (e[ut] = qt(s), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? Ql(e.value) : e.value, r = t ?? "";
    o !== r && (document.activeElement === e && e.type !== "range" && (n && t === l || a && e.value.trim() === r) || (e.value = r));
  }
}, cl = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[ut] = qt(l), Ot(e, "change", () => {
      const n = e._modelValue, a = dl(e), i = e.checked, s = e[ut];
      if (me(n)) {
        const o = ma(n, a), r = o !== -1;
        if (i && !r)
          s(n.concat(a));
        else if (!i && r) {
          const u = [...n];
          u.splice(o, 1), s(u);
        }
      } else if (fl(n)) {
        const o = new Set(n);
        i ? o.add(a) : o.delete(a), s(o);
      } else
        s(Is(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: ci,
  beforeUpdate(e, t, l) {
    e[ut] = qt(l), ci(e, t, l);
  }
};
function ci(e, { value: t, oldValue: l }, n) {
  e._modelValue = t;
  let a;
  if (me(t))
    a = ma(t, n.props.value) > -1;
  else if (fl(t))
    a = t.has(n.props.value);
  else {
    if (t === l) return;
    a = Xt(t, Is(e, !0));
  }
  e.checked !== a && (e.checked = a);
}
const As = {
  created(e, { value: t }, l) {
    e.checked = Xt(t, l.props.value), e[ut] = qt(l), Ot(e, "change", () => {
      e[ut](dl(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: l }, n) {
    e[ut] = qt(n), t !== l && (e.checked = Xt(t, n.props.value));
  }
}, Le = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: l } }, n) {
    const a = fl(t);
    Ot(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => l ? Ql(dl(s)) : dl(s)
      );
      e[ut](
        e.multiple ? a ? new Set(i) : i : i[0]
      ), e._assigning = !0, $n(() => {
        e._assigning = !1;
      });
    }), e[ut] = qt(n);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    di(e, t);
  },
  beforeUpdate(e, t, l) {
    e[ut] = qt(l);
  },
  updated(e, { value: t }) {
    e._assigning || di(e, t);
  }
};
function di(e, t) {
  const l = e.multiple, n = me(t);
  if (!(l && !n && !fl(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const s = e.options[a], o = dl(s);
      if (l)
        if (n) {
          const r = typeof o;
          r === "string" || r === "number" ? s.selected = t.some((u) => String(u) === String(o)) : s.selected = ma(t, o) > -1;
        } else
          s.selected = t.has(o);
      else if (Xt(dl(s), t)) {
        e.selectedIndex !== a && (e.selectedIndex = a);
        return;
      }
    }
    !l && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function dl(e) {
  return "_value" in e ? e._value : e.value;
}
function Is(e, t) {
  const l = t ? "_trueValue" : "_falseValue";
  return l in e ? e[l] : t;
}
const Us = {
  created(e, t, l) {
    ql(e, t, l, null, "created");
  },
  mounted(e, t, l) {
    ql(e, t, l, null, "mounted");
  },
  beforeUpdate(e, t, l, n) {
    ql(e, t, l, n, "beforeUpdate");
  },
  updated(e, t, l, n) {
    ql(e, t, l, n, "updated");
  }
};
function ou(e, t) {
  switch (e) {
    case "SELECT":
      return Le;
    case "TEXTAREA":
      return Me;
    default:
      switch (t) {
        case "checkbox":
          return cl;
        case "radio":
          return As;
        default:
          return Me;
      }
  }
}
function ql(e, t, l, n, a) {
  const s = ou(
    e.tagName,
    l.props && l.props.type
  )[a];
  s && s(e, t, l, n);
}
const ru = ["ctrl", "shift", "alt", "meta"], uu = {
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
  exact: (e, t) => ru.some((l) => e[`${l}Key`] && !t.includes(l))
}, Ee = (e, t) => {
  const l = e._withMods || (e._withMods = {}), n = t.join(".");
  return l[n] || (l[n] = ((a, ...i) => {
    for (let s = 0; s < t.length; s++) {
      const o = uu[t[s]];
      if (o && o(a, t)) return;
    }
    return e(a, ...i);
  }));
}, cu = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Yt = (e, t) => {
  const l = e._withKeys || (e._withKeys = {}), n = t.join(".");
  return l[n] || (l[n] = ((a) => {
    if (!("key" in a))
      return;
    const i = Et(a.key);
    if (t.some(
      (s) => s === i || cu[s] === i
    ))
      return e(a);
  }));
}, du = /* @__PURE__ */ We({ patchProp: au }, qr);
let fi;
function fu() {
  return fi || (fi = vr(du));
}
const Es = ((...e) => {
  const t = fu().createApp(...e), { mount: l } = t;
  return t.mount = (n) => {
    const a = mu(n);
    if (!a) return;
    const i = t._component;
    !ke(i) && !i.render && !i.template && (i.template = a.innerHTML), a.nodeType === 1 && (a.textContent = "");
    const s = l(a, !1, vu(a));
    return a instanceof Element && (a.removeAttribute("v-cloak"), a.setAttribute("data-v-app", "")), s;
  }, t;
});
function vu(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function mu(e) {
  return Be(e) ? document.querySelector(e) : e;
}
const hu = ["width", "height", "innerHTML"], pt = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = icons;
    return (l, n) => (c(), f("svg", {
      "aria-hidden": "true",
      width: e.size,
      height: e.size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "1.8",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      innerHTML: ie(t)[e.name]
    }, null, 8, hu));
  }
}, pu = { class: "dt-photo" }, gu = ["src", "alt"], vi = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, l = T(!1);
    return Fe(
      () => t.src,
      () => l.value = !1
    ), (n, a) => (c(), f("span", pu, [
      e.src && !l.value ? (c(), f("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: a[0] || (a[0] = (i) => l.value = !0)
      }, null, 40, gu)) : (c(), Ue(pt, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function bu(e, t, { search: l = "", filters: n = {}, sort: a = [], locale: i = "fa" }) {
  const s = Tt(l), o = t.filter((p) => p.searchable !== !1), r = [];
  for (const { key: p, type: m } of t) {
    const g = n[p];
    if (g != null) {
      if (m === "number" || m === "date") {
        const y = m === "number" ? (x) => Number(
          String(x).replace(/[۰-۹٠-٩]/g, (A) => A.charCodeAt(0) & 15)
        ) : String;
        for (const x of ["min", "max"]) {
          if (g[x] == null || g[x] === "") continue;
          const A = y(g[x]);
          r.push(
            (j) => j[p] != null && j[p] !== "" && (x === "min" ? y(j[p]) >= A : y(j[p]) <= A)
          );
        }
      } else if (Array.isArray(g)) {
        if (g.length) {
          const y = new Set(g);
          r.push((x) => y.has(x[p]));
        }
      } else if (Tt(g)) {
        const y = Tt(g);
        r.push((x) => Tt(x[p]).includes(y));
      }
    }
  }
  const u = s || r.length ? e.filter(
    (p) => r.every((m) => m(p)) && (!s || o.some((m) => Tt(p[m.key]).includes(s)))
  ) : e;
  if (!a.length) return u;
  const v = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return u.slice().sort((p, m) => {
    for (const { key: g, desc: y } of a) {
      const x = p[g], A = m[g];
      if (x == null && A == null) continue;
      if (x == null || A == null) return x == null ? 1 : -1;
      const j = typeof x == "number" && typeof A == "number" ? x - A : v(x, A);
      if (j) return y ? -j : j;
    }
    return 0;
  });
}
function yu(e, t, l) {
  return l ? e.slice((t - 1) * l, t * l) : e;
}
function ku(e, t, l) {
  const n = e.find((i) => i.key === t), a = l ? e.slice() : [];
  return n ? n.desc ? a.filter((i) => i.key !== t) : l ? a.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...a, { key: t, desc: !1 }];
}
function wu(e, t) {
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
function zl(e, t = {}) {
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
const Aa = ({ tone: e = "info", toast: t }, { slots: l, emit: n }) => {
  var a;
  return Z(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (a = l.default) == null ? void 0 : a.call(l),
      t && Z(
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
Aa.props = { tone: String, toast: Boolean };
Aa.emits = ["dismiss"];
const na = ({ skeleton: e, label: t = "در حال بارگذاری" }) => Z("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  Z("span", { class: e ? "ck-hidden" : "ck-spin" }),
  Z("span", { class: e ? "ck-hidden" : "" }, t)
]);
na.props = { skeleton: Boolean, label: String };
const Ms = ({ title: e }, { slots: t }) => {
  var l, n;
  return Z("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    Z("h3", e),
    (n = t.default) == null ? void 0 : n.call(t)
  ]);
};
Ms.props = ["title"];
const Ia = ({ modelValue: e, total: t, edges: l, label: n = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
  const s = (r, u) => Z(
    "button",
    {
      type: "button",
      "aria-label": u || "صفحهٔ " + r.toLocaleString(a),
      disabled: r < 1 || r > t || l && !!u && r === e,
      "aria-current": !u && e === r ? "page" : void 0,
      onClick: () => i("update:modelValue", r)
    },
    u || r.toLocaleString(a)
  ), o = Math.max(1, Math.min(e - 1, t - 2));
  return Z("nav", { class: "ck-pages", "aria-label": n }, [
    l && s(1, "اول"),
    s(e - 1, "قبلی"),
    ...Array.from({ length: Math.min(3, t) }, (r, u) => s(o + u)),
    s(e + 1, "بعدی"),
    l && s(t, "آخر")
  ]);
};
Ia.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
Ia.emits = ["update:modelValue"];
const Cu = ["aria-labelledby"], $u = { class: "between" }, Su = ["id"], Vn = {
  __name: "Overlay",
  props: /* @__PURE__ */ ct({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = jt(e, "modelValue"), l = T(), n = jl();
    return Fe(
      [t, l],
      ([a, i]) => {
        i && (a ? i.showModal() : i.close());
      },
      { flush: "post" }
    ), (a, i) => (c(), f("dialog", {
      ref_key: "el",
      ref: l,
      class: it(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": ie(n),
      onClose: i[1] || (i[1] = (s) => t.value = !1),
      onClick: i[2] || (i[2] = Ee((s) => l.value.close(), ["self"]))
    }, [
      d("div", null, [
        d("div", $u, [
          d("h2", { id: ie(n) }, h(e.title), 9, Su),
          d("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: i[0] || (i[0] = (s) => l.value.close())
          }, " × ")
        ]),
        lt(a.$slots, "default")
      ])
    ], 42, Cu));
  }
}, xu = { class: "ck-search" }, Tu = ["aria-label", "placeholder", "onKeydown"], Pu = {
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
    const t = e, l = jt(e, "modelValue"), n = T(l.value);
    let a;
    Fe(l, (r) => {
      clearTimeout(a), n.value = r;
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
    return vl(() => clearTimeout(a)), (r, u) => (c(), f("label", xu, [
      lt(r.$slots, "default"),
      fe(d("input", {
        type: "search",
        "onUpdate:modelValue": u[0] || (u[0] = (v) => n.value = v),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: o,
        onKeydown: [
          Yt(Ee(i, ["prevent"]), ["enter"]),
          Yt(Ee(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, Tu), [
        [Me, n.value]
      ])
    ]));
  }
}, Vu = ["aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], Ou = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, bt = {
  __name: "Button",
  props: {
    tone: { default: "primary" },
    variant: { default: "solid" },
    size: { default: "md" },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, l) => (c(), f("button", {
      type: "button",
      class: it(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (c(), f("span", Ou)) : lt(t.$slots, "icon", { key: 1 }),
      lt(t.$slots, "default")
    ], 10, Vu));
  }
}, Au = ["for"], Iu = { class: "ck-entry" }, Uu = ["id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], Eu = ["disabled"], Mu = ["aria-label", "disabled"], _u = ["aria-label", "aria-multiselectable", "aria-busy", "id"], Ru = ["role", "aria-label"], ju = { key: 0 }, Nu = ["id", "aria-selected", "aria-disabled", "data-active", "onClick"], Du = { "aria-hidden": "true" }, Fu = {
  key: 0,
  role: "status"
}, Lu = {
  key: 0,
  class: "ck-chips"
}, Bu = ["disabled", "aria-label", "onClick"], qu = {
  key: 1,
  "aria-live": "polite"
}, _s = {
  __name: "ComboBox",
  props: /* @__PURE__ */ ct({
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
  emits: /* @__PURE__ */ ct(["search"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = jt(e, "modelValue"), a = t, i = jl(), s = T(), o = T(), r = T(!1), u = T(""), v = T(-1), p = se(
      () => l.multiple ? n.value ?? [] : n.value == null ? [] : [n.value]
    ), m = se(
      () => l.options.map(
        (U) => typeof U == "string" ? { value: U, label: U } : U
      )
    ), g = se(
      () => new Map(m.value.map((U) => [U.value, U.label]))
    ), y = se(
      () => m.value.map((U) => {
        const N = l.grouped ? U.group || "سایر" : "";
        return {
          item: U,
          key: N,
          term: Tt(U.label + " " + N + " " + (U.keywords || ""))
        };
      })
    ), x = se(() => {
      const U = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const N = Tt(u.value);
      for (const { item: H, key: F, term: C } of y.value)
        C.includes(N) && (U.has(F) || U.set(F, []), U.get(F).push(H));
      let _ = 0;
      return Array.from(U, ([H, F]) => ({
        name: H,
        rows: F.map((C) => ({ ...C, index: _++ }))
      }));
    }), A = se(() => x.value.flatMap((U) => U.rows)), j = (U) => p.value.includes(U.value), te = (U) => U.disabled || !j(U) && l.multiple && l.max != null && p.value.length >= l.max, W = se(() => A.value.filter((U) => !te(U)));
    function I(U) {
      v.value = U, $n(
        () => {
          var N, _;
          return (_ = (N = s.value) == null ? void 0 : N.querySelector('[data-active="true"]')) == null ? void 0 : _.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function ae() {
      var U;
      I(((U = W.value.find(j) || W.value[0]) == null ? void 0 : U.index) ?? -1);
    }
    Fe(W, () => {
      r.value && ae();
    }), Fe(u, (U) => a("search", U)), Fe(
      () => l.disabled,
      (U) => {
        U && le();
      }
    );
    function ue() {
      l.disabled || r.value || (r.value = !0, ae());
    }
    function le() {
      r.value = !1, u.value = "", v.value = -1;
    }
    function be(U) {
      n.value = p.value.filter((N) => N !== U), o.value.focus();
    }
    function ye(U) {
      !U || te(U) || (l.multiple ? (j(U) ? be(U.value) : n.value = [...p.value, U.value], u.value = "") : (n.value = U.value, le()), o.value.focus());
    }
    function Ce(U) {
      if (U.isComposing) return;
      if (U.key === "Backspace" && l.multiple && !u.value && p.value.length) {
        U.preventDefault(), be(p.value.at(-1));
        return;
      }
      if (U.key === "Escape" && r.value) {
        U.preventDefault(), U.stopPropagation(), le();
        return;
      }
      if (U.key === "Tab") {
        le();
        return;
      }
      if (U.key === "Enter" || !l.searchable && U.key === " ") {
        U.preventDefault(), r.value ? ye(A.value[v.value]) : ue();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(U.key) || l.searchable && ["Home", "End"].includes(U.key) && u.value)
        return;
      U.preventDefault();
      const N = W.value, _ = r.value;
      if (ue(), !N.length) return;
      const H = N.findIndex((C) => C.index === v.value), F = U.key === "Home" ? 0 : U.key === "End" ? N.length - 1 : _ ? (H + (U.key === "ArrowDown" ? 1 : -1) + N.length) % N.length : U.key === "ArrowUp" ? N.length - 1 : Math.max(H, 0);
      I(N[F].index);
    }
    function xe(U) {
      s.value.contains(U.target) || le();
    }
    return Rt(() => document.addEventListener("pointerdown", xe)), vl(() => document.removeEventListener("pointerdown", xe)), (U, N) => (c(), f("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: N[5] || (N[5] = (_) => {
        s.value.contains(_.relatedTarget) || le();
      })
    }, [
      d("label", { for: ie(i) }, h(e.label), 9, Au),
      d("div", Iu, [
        d("input", {
          role: "combobox",
          id: ie(i),
          "aria-expanded": r.value,
          "aria-controls": ie(i) + "-list",
          "aria-activedescendant": r.value && v.value >= 0 ? ie(i) + "-opt" + v.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: r.value ? u.value : e.multiple ? "" : g.value.get(n.value) ?? n.value ?? "",
          placeholder: r.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: Ce,
          onClick: ue,
          onInput: N[0] || (N[0] = (_) => {
            ue(), u.value = _.target.value;
          })
        }, null, 40, Uu),
        e.clearable && p.value.length ? (c(), f("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: N[1] || (N[1] = (_) => {
            n.value = e.multiple ? [] : null, le(), o.value.focus();
          })
        }, " × ", 8, Eu)) : V("", !0),
        d("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": r.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: N[2] || (N[2] = Ee(() => {
          }, ["prevent"])),
          onClick: N[3] || (N[3] = (_) => {
            o.value.focus(), r.value ? le() : ue();
          })
        }, " ⌄ ", 40, Mu)
      ]),
      fe(d("div", {
        class: "ck-list",
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: ie(i) + "-list",
        onMousedown: N[4] || (N[4] = Ee(() => {
        }, ["prevent"]))
      }, [
        (c(!0), f(M, null, ee(x.value, (_) => (c(), f("div", {
          key: _.name,
          role: _.name ? "group" : void 0,
          "aria-label": _.name || void 0
        }, [
          _.name ? (c(), f("strong", ju, h(_.name), 1)) : V("", !0),
          (c(!0), f(M, null, ee(_.rows, (H) => (c(), f("div", {
            key: H.value,
            role: "option",
            id: ie(i) + "-opt" + H.index,
            "aria-selected": j(H),
            "aria-disabled": !!te(H),
            "data-active": v.value === H.index,
            onClick: (F) => ye(H)
          }, [
            G(h(H.label), 1),
            d("span", Du, h(j(H) ? "✓" : ""), 1)
          ], 8, Nu))), 128))
        ], 8, Ru))), 128)),
        A.value.length ? V("", !0) : (c(), f("p", Fu, h(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, _u), [
        [Kr, r.value]
      ]),
      e.multiple && p.value.length ? (c(), f("div", Lu, [
        (c(!0), f(M, null, ee(p.value, (_) => (c(), f("span", {
          class: "pill",
          key: _
        }, [
          G(h(g.value.get(_) ?? _), 1),
          d("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (g.value.get(_) ?? _),
            onClick: (H) => be(_)
          }, " × ", 8, Bu)
        ]))), 128))
      ])) : V("", !0),
      e.multiple && e.max != null ? (c(), f("small", qu, h(p.value.length) + " از " + h(e.max) + " انتخاب شده", 1)) : V("", !0)
    ], 544));
  }
}, Lt = 864e5, zu = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), Hu = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), tl = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function On(e) {
  const {
    month: t,
    day: l,
    year: n
  } = Object.fromEntries(
    zu.formatToParts(e * Lt).map((a) => [a.type, Number(a.value)])
  );
  return { year: n, month: t, date: l };
}
const aa = (e) => new Date(e * Lt).toISOString().slice(0, 10), Hl = (e) => Date.parse(e + "T00:00:00Z") / Lt;
function Ln() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / Lt;
}
function Ku(e) {
  const { year: t, month: l, date: n } = On(e);
  return tl(
    [t, String(l).padStart(2, "0"), String(n).padStart(2, "0")].join(
      "/"
    )
  );
}
function An(e, t = 1) {
  const l = Date.UTC(e + 621, 2, 25) / Lt;
  return l - On(l).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const mi = An(1200), hi = An(1600) - 1, Bn = (e) => (e % 7 + 12) % 7;
function Rs(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (l) => l.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function Wu(e) {
  const t = Rs(e);
  if (!t) return null;
  const [l, n, a] = t;
  if (l < 1200 || l > 1599 || n < 1 || n > 12 || a < 1 || a > 31) return null;
  const i = An(l, n) + a - 1;
  return On(i).month === n ? i : null;
}
const Ju = { months: Hu, parts: On, start: An, display: Ku, parse: Wu }, js = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * Lt);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / Lt;
  },
  display(e) {
    return tl(aa(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = Rs(e);
    if (!t) return null;
    const [l, n, a] = t;
    if (l < 1e3 || n < 1 || n > 12 || a < 1 || a > 31) return null;
    const i = Date.UTC(l, n - 1, a) / Lt;
    return js.parts(i).month === n ? i : null;
  }
}, Gu = { class: "ck-field" }, Xu = ["for"], Yu = { class: "ck-date" }, Zu = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], Qu = ["aria-label", "disabled"], ec = ["id"], tc = ["aria-label"], lc = { class: "between" }, nc = { class: "ck-month" }, ac = ["disabled"], ic = ["value"], sc = ["value", "disabled"], oc = ["value"], rc = ["value"], uc = ["disabled"], cc = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], dc = { class: "ck-actions" }, fc = ["disabled"], ia = {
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
    const t = e, l = se(
      () => t.calendar === "gregory" ? js : Ju
    ), n = (k) => l.value.parts(k), a = (k, $) => l.value.start(k, $), i = (k) => l.value.display(k), s = (k) => l.value.parse(k), o = se(() => l.value.months), r = jt(e, "modelValue"), u = jl(), v = T(), p = T(), m = T(""), g = T(""), y = T(Ln()), x = T(Ln()), A = se(
      () => t.min ? Math.max(mi, Hl(t.min)) : mi
    ), j = se(
      () => t.max ? Math.min(hi, Hl(t.max)) : hi
    ), te = se(() => r.value ? Hl(r.value) : null), W = se(() => n(y.value)), I = se(() => a(W.value.year, W.value.month)), ae = se(
      () => W.value.month === 12 ? a(W.value.year + 1) : a(W.value.year, W.value.month + 1)
    ), ue = se(
      () => Array.from(
        { length: Math.max(0, n(j.value).year - n(A.value).year + 1) },
        (k, $) => n(A.value).year + $
      )
    );
    function le(k) {
      return k >= A.value && k <= j.value;
    }
    function be(k = "") {
      var $;
      g.value = k, ($ = p.value) == null || $.setCustomValidity(k);
    }
    function ye(k) {
      be(
        k == null ? m.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : le(k) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    Fe(
      [r, p, l],
      ([k]) => {
        const $ = k ? Hl(k) : null;
        m.value = $ === null ? "" : Number.isFinite($) ? i($) : k, k ? ye($) : be();
      },
      { immediate: !0 }
    ), Fe([A, j], () => ye(s(m.value)));
    function Ce() {
      const k = s(m.value);
      ye(k), g.value || (r.value = k === null ? "" : aa(k), k !== null && (m.value = i(k)));
    }
    function xe(k) {
      le(k) && (r.value = aa(k), m.value = i(k), be(), v.value.close());
    }
    function U() {
      m.value = "", r.value = "", be(), v.value.close(), p.value.focus();
    }
    function N(k, $ = !0) {
      y.value = Math.max(A.value, Math.min(j.value, k)), $ && $n(() => {
        var D;
        return (D = v.value.querySelector('[tabindex="0"]')) == null ? void 0 : D.focus();
      });
    }
    function _() {
      x.value = Ln(), v.value.showModal(), N(Number.isFinite(te.value) ? te.value : x.value);
    }
    function H(k, $, D = !1) {
      const ge = $ === 12 ? a(k + 1) : a(k, $ + 1);
      N(Math.min(a(k, $) + W.value.date - 1, ge - 1), D);
    }
    function F(k, $ = !1) {
      const { year: D, month: ge } = n(k > 0 ? ae.value : I.value - 1);
      H(D, ge, $);
    }
    function C(k) {
      const $ = y.value, D = getComputedStyle(v.value).direction === "rtl", ge = {
        ArrowLeft: D ? 1 : -1,
        ArrowRight: D ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -Bn($),
        End: 6 - Bn($)
      }[k.key];
      if (ge !== void 0) N($ + ge);
      else if (["PageUp", "PageDown"].includes(k.key)) {
        const Ne = k.key === "PageUp" ? -1 : 1;
        k.shiftKey ? H(W.value.year + Ne, W.value.month, !0) : F(Ne, !0);
      } else return;
      k.preventDefault();
    }
    return (k, $) => (c(), f("div", Gu, [
      d("label", { for: ie(u) }, h(e.label), 9, Xu),
      d("div", Yu, [
        fe(d("input", {
          ref_key: "input",
          ref: p,
          id: ie(u),
          "onUpdate:modelValue": $[0] || ($[0] = (D) => m.value = D),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!g.value,
          "aria-describedby": ie(u) + "hint",
          onInput: $[1] || ($[1] = (D) => be()),
          onInvalid: $[2] || ($[2] = (D) => ye(s(m.value))),
          onBlur: Ce,
          onKeydown: [
            Yt(Ee(Ce, ["prevent"]), ["enter"]),
            Yt(Ee(_, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, Zu), [
          [Me, m.value]
        ]),
        d("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || A.value > j.value,
          onClick: _
        }, [...$[10] || ($[10] = [
          d("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            d("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            d("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, Qu)
      ]),
      d("small", {
        id: ie(u) + "hint",
        "aria-live": "polite",
        class: it({ "ck-error": g.value })
      }, h(g.value || "سال / ماه / روز"), 11, ec),
      d("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: v,
        "aria-label": "انتخاب " + e.label,
        onClick: $[9] || ($[9] = Ee((D) => v.value.close(), ["self"]))
      }, [
        d("div", null, [
          d("div", lc, [
            d("strong", null, h(e.label), 1),
            d("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: $[3] || ($[3] = (D) => v.value.close())
            }, " × ")
          ]),
          d("div", nc, [
            d("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: I.value <= A.value,
              onClick: $[4] || ($[4] = (D) => F(-1))
            }, " ‹ ", 8, ac),
            d("select", {
              "aria-label": "ماه",
              value: W.value.month,
              onChange: $[5] || ($[5] = (D) => H(W.value.year, +D.target.value))
            }, [
              (c(!0), f(M, null, ee(o.value, (D, ge) => (c(), f("option", {
                key: D,
                value: ge + 1,
                disabled: ge + 1 < (W.value.year === n(A.value).year ? n(A.value).month : 1) || ge + 1 > (W.value.year === n(j.value).year ? n(j.value).month : 12)
              }, h(D), 9, sc))), 128))
            ], 40, ic),
            d("select", {
              "aria-label": "سال",
              value: W.value.year,
              onChange: $[6] || ($[6] = (D) => H(+D.target.value, W.value.month))
            }, [
              (c(!0), f(M, null, ee(ue.value, (D) => (c(), f("option", {
                key: D,
                value: D
              }, h(ie(tl)(D)), 9, rc))), 128))
            ], 40, oc),
            d("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: ae.value > j.value,
              onClick: $[7] || ($[7] = (D) => F(1))
            }, " › ", 8, uc)
          ]),
          d("div", {
            class: "ck-grid",
            onKeydown: C
          }, [
            (c(), f(M, null, ee(["ش", "ی", "د", "س", "چ", "پ", "ج"], (D) => d("small", { key: D }, h(D), 1)), 64)),
            (c(!0), f(M, null, ee(ie(Bn)(I.value), (D) => (c(), f("span", {
              key: "pad" + D
            }))), 128)),
            (c(!0), f(M, null, ee(ae.value - I.value, (D) => (c(), f("button", {
              type: "button",
              key: D,
              "aria-label": ie(tl)(D) + " " + o.value[W.value.month - 1] + " " + ie(tl)(W.value.year),
              tabindex: I.value + D - 1 === y.value ? 0 : -1,
              disabled: !le(I.value + D - 1),
              "aria-current": I.value + D - 1 === x.value ? "date" : void 0,
              "aria-pressed": I.value + D - 1 === te.value,
              onClick: (ge) => xe(I.value + D - 1)
            }, h(ie(tl)(D)), 9, cc))), 128))
          ], 32),
          d("div", dc, [
            d("button", {
              type: "button",
              disabled: !le(x.value),
              onClick: $[8] || ($[8] = (D) => xe(x.value))
            }, " امروز", 8, fc),
            e.required ? V("", !0) : (c(), f("button", {
              key: 0,
              type: "button",
              onClick: U
            }, " پاک کردن "))
          ])
        ])
      ], 8, tc)
    ]));
  }
}, vc = { class: "ck-field" }, mc = ["for"], hc = ["id", "aria-describedby", "aria-invalid"], pc = ["value"], gc = ["id", "aria-describedby", "aria-invalid"], bc = ["id", "aria-describedby", "aria-invalid"], yc = ["id"], kc = { key: 0 }, at = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = jt(e, "modelValue"), l = jl();
    return (n, a) => (c(), f("div", vc, [
      d("label", { for: ie(l) }, h(e.label), 9, mc),
      e.options ? fe((c(), f("select", rl({ key: 0 }, n.$attrs, {
        id: ie(l),
        "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
        "aria-describedby": ie(l) + "-hint",
        "aria-invalid": !!e.error
      }), [
        (c(!0), f(M, null, ee(e.options, (i) => (c(), f("option", {
          key: i,
          value: i
        }, h(i), 9, pc))), 128))
      ], 16, hc)), [
        [Le, t.value]
      ]) : e.multiline ? fe((c(), f("textarea", rl({ key: 1 }, n.$attrs, {
        id: ie(l),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": ie(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, gc)), [
        [Me, t.value]
      ]) : fe((c(), f("input", rl({ key: 2 }, n.$attrs, {
        id: ie(l),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": ie(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, bc)), [
        [Us, t.value]
      ]),
      d("small", {
        id: ie(l) + "-hint",
        "aria-live": "polite"
      }, [
        G(h(e.error || e.help), 1),
        e.counter && !e.error && n.$attrs.maxlength ? (c(), f("span", kc, h(String(t.value ?? "").length) + " از " + h(n.$attrs.maxlength) + " نویسه", 1)) : V("", !0)
      ], 8, yc)
    ]));
  }
}), wc = { key: 1 }, Cc = { class: "row" }, $c = {
  __name: "TableFilters",
  props: /* @__PURE__ */ ct({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ct(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = jt(e, "modelValue"), a = t, i = T({});
    Fe(n, (o) => {
      o && (i.value = Object.fromEntries(
        l.columns.map((r) => [
          r.key,
          JSON.parse(
            JSON.stringify(
              l.filters[r.key] ?? (r.options ? [] : ["number", "date"].includes(r.type) ? {} : "")
            )
          )
        ])
      ));
    });
    function s() {
      const o = {};
      for (const [r, u] of Object.entries(i.value))
        u != null && (typeof u == "object" ? Object.values(u).some((v) => v != null && v !== "") : String(u).trim()) && (o[r] = u);
      a("apply", o), n.value = !1;
    }
    return (o, r) => (c(), Ue(Vn, {
      title: "فیلتر ستون‌ها",
      drawer: "",
      modelValue: n.value,
      "onUpdate:modelValue": r[1] || (r[1] = (u) => n.value = u)
    }, {
      default: De(() => [
        n.value ? (c(), f("form", {
          key: 0,
          class: "dt-form",
          onSubmit: Ee(s, ["prevent"])
        }, [
          (c(!0), f(M, null, ee(e.columns, (u) => (c(), f(M, {
            key: u.key
          }, [
            u.options ? (c(), Ue(_s, {
              key: 0,
              modelValue: i.value[u.key],
              "onUpdate:modelValue": (v) => i.value[u.key] = v,
              label: u.label,
              options: u.options,
              searchable: "",
              multiple: "",
              clearable: ""
            }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : u.type === "date" || u.type === "number" ? (c(), f("fieldset", wc, [
              d("legend", null, h(u.label), 1),
              u.type === "date" ? (c(), f(M, { key: 0 }, [
                re(ia, {
                  label: "از تاریخ",
                  modelValue: i.value[u.key].min,
                  "onUpdate:modelValue": (v) => i.value[u.key].min = v
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                re(ia, {
                  label: "تا تاریخ",
                  min: i.value[u.key].min,
                  modelValue: i.value[u.key].max,
                  "onUpdate:modelValue": (v) => i.value[u.key].max = v
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (c(), f(M, { key: 1 }, [
                re(at, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: i.value[u.key].min,
                  "onUpdate:modelValue": (v) => i.value[u.key].min = v
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                re(at, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: i.value[u.key].min,
                  modelValue: i.value[u.key].max,
                  "onUpdate:modelValue": (v) => i.value[u.key].max = v
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (c(), Ue(at, {
              key: 2,
              label: u.label,
              modelValue: i.value[u.key],
              "onUpdate:modelValue": (v) => i.value[u.key] = v
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          d("div", Cc, [
            re(bt, { type: "submit" }, {
              default: De(() => [...r[2] || (r[2] = [
                G("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            re(bt, {
              variant: "ghost",
              onClick: r[0] || (r[0] = (u) => {
                a("apply", {}), n.value = !1;
              })
            }, {
              default: De(() => [...r[3] || (r[3] = [
                G("پاک کردن همه", -1)
              ])]),
              _: 1
            })
          ])
        ], 32)) : V("", !0)
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}, Sc = ["data-view", "data-density"], xc = { class: "dt-head" }, Tc = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, Pc = ["title", "aria-label", "aria-pressed", "onClick"], Vc = {
  key: 0,
  class: "dt-tools dt-primary"
}, Oc = { key: 0 }, Ac = ["aria-expanded"], Ic = {
  key: 1,
  class: "dt-tools"
}, Uc = ["onClick"], Ec = {
  key: 2,
  class: "dt-tools dt-selection"
}, Mc = {
  key: 3,
  class: "dt-cardtools"
}, _c = { key: 0 }, Rc = ["disabled", "checked", "indeterminate"], jc = ["value"], Nc = ["onClick"], Dc = {
  key: 4,
  class: "dt-records"
}, Fc = { class: "dt-record-top" }, Lc = ["type", "name", "aria-label", "checked", "onChange"], Bc = { class: "dt-record-title" }, qc = ["aria-expanded", "onClick"], zc = {
  key: 1,
  class: "dt-description"
}, Hc = ["aria-label", "aria-busy"], Kc = ["aria-label"], Wc = {
  key: 0,
  style: { width: "48px" }
}, Jc = {
  key: 1,
  style: { width: "48px" }
}, Gc = {
  key: 2,
  style: { width: "48px" }
}, Xc = {
  key: 0,
  scope: "col"
}, Yc = ["disabled", "checked", "indeterminate"], Zc = {
  key: 1,
  class: "ck-hidden"
}, Qc = {
  key: 1,
  scope: "col"
}, ed = ["aria-sort"], td = ["onClick", "title"], ld = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], nd = {
  key: 2,
  scope: "col"
}, ad = { key: 0 }, id = { key: 0 }, sd = ["type", "name", "aria-label", "checked", "onChange"], od = { key: 1 }, rd = ["aria-label", "aria-expanded", "onClick"], ud = { key: 2 }, cd = { key: 0 }, dd = ["colspan"], fd = {
  key: 6,
  class: "dt-message"
}, vd = {
  key: 7,
  class: "dt-message"
}, md = {
  key: 8,
  class: "dt-message"
}, hd = {
  key: 9,
  class: "dt-foot"
}, pd = { key: 0 }, gd = ["value"], bd = { "aria-live": "polite" }, yd = { class: "dt-form" }, kd = { key: 0 }, wd = { key: 1 }, Cd = ["checked", "disabled", "onChange"], $d = ["aria-pressed", "aria-label", "onClick"], Sd = ["disabled", "aria-label", "onClick"], xd = ["disabled", "aria-label", "onClick"], Td = { key: 2 }, Pd = {
  __name: "DataTable",
  props: /* @__PURE__ */ ct({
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
  emits: /* @__PURE__ */ ct(["retry", "loaded", "load-error"], ["update:selected"]),
  setup(e, { emit: t }) {
    const l = e, n = t, a = jt(e, "selected"), i = se(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), s = T(!1), o = jl(), r = T(1), u = T(l.sizes[0]), v = T(""), p = T({}), m = T([]), g = T(/* @__PURE__ */ new Set()), y = T(!1), x = T(!1), A = gl({ rows: [], total: 0 }), j = T(!1), te = T(!1), W = T(0), I = se(() => l.loading || j.value), ae = se(
      () => l.error || (te.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), ue = (q) => q.toLocaleString(l.locale), le = (q) => q[l.rowKey], be = se(
      () => l.columns.filter((q) => q.filterable !== !1)
    ), ye = se((q) => {
      const O = {
        locale: l.locale,
        search: i.value.search ? v.value : "",
        sort: i.value.sort ? m.value : [],
        filters: i.value.filters ? { ...p.value } : {}
      };
      return q && q.search === O.search && q.locale === O.locale && JSON.stringify(q.sort) === JSON.stringify(O.sort) && JSON.stringify(q.filters) === JSON.stringify(O.filters) ? q : O;
    }), Ce = se(() => i.value.pagination ? u.value : 0);
    Fe(
      [ye, Ce],
      () => {
        r.value = 1, g.value.clear();
      },
      { flush: "sync" }
    ), Fe(
      () => l.sizes,
      (q) => {
        q.includes(u.value) || (u.value = q[0]);
      }
    ), Fe(
      () => i.value.selection,
      () => a.value = []
    ), Fe(
      () => i.value.multiSort,
      (q) => {
        q || (m.value = m.value.slice(0, 1));
      }
    );
    const xe = se(
      () => l.loadPage ? A.value.rows : bu(l.rows, l.columns, ye.value)
    ), U = se(
      () => l.loadPage ? A.value.total : xe.value.length
    ), N = se(
      () => Ce.value ? Math.max(1, Math.ceil(U.value / Ce.value)) : 1
    );
    Fe([r], () => g.value.clear()), Fe(N, (q) => {
      r.value > q && (r.value = q);
    });
    const _ = se(
      () => l.loadPage ? xe.value : yu(xe.value, r.value, Ce.value)
    );
    Fe(
      [() => l.loadPage, ye, r, Ce, W],
      async ([q, O, S, de], qe, Ct) => {
        if (j.value = !1, te.value = !1, !q) return;
        const Re = new AbortController();
        Ct(() => Re.abort()), j.value = !0;
        try {
          const ze = await q(
            {
              ...O,
              sort: JSON.parse(JSON.stringify(O.sort)),
              filters: JSON.parse(JSON.stringify(O.filters)),
              page: S,
              size: de
            },
            Re.signal
          );
          if (Re.signal.aborted) return;
          if (!Array.isArray(ze.rows) || !Number.isSafeInteger(ze.total) || ze.total < 0)
            throw Error("Invalid page");
          A.value = ze, n("loaded", ze.total);
        } catch (ze) {
          Re.signal.aborted || (te.value = !0, n("load-error", ze));
        } finally {
          Re.signal.aborted || (j.value = !1);
        }
      },
      { immediate: !0 }
    );
    function H() {
      W.value++, n("retry");
    }
    const F = se(() => new Set(a.value)), C = se(
      () => _.value.filter((q) => F.value.has(le(q))).length
    );
    function k(q) {
      const O = new Set(a.value);
      for (const S of _.value)
        q ? O.add(le(S)) : O.delete(le(S));
      a.value = [...O];
    }
    function $(q, O) {
      const S = le(q);
      a.value = i.value.selection === "single" ? [S] : O ? [...a.value, S] : a.value.filter((de) => de !== S);
    }
    function D(q) {
      g.value.has(q) ? g.value.delete(q) : g.value.add(q);
    }
    const ge = se(
      () => l.storageKey && i.value.persist ? "ck:table:1:" + l.storageKey : null
    ), Ne = T(!0);
    function zt() {
      try {
        return ge.value ? JSON.parse(localStorage.getItem(ge.value)) : null;
      } catch {
        return Ne.value = !1, null;
      }
    }
    const dt = zt();
    l.sizes.includes(dt == null ? void 0 : dt.size) && (u.value = dt.size);
    const E = T(zl(l.columns, dt));
    Fe(ge, () => {
      Ne.value = !0;
      const q = zt();
      E.value = zl(l.columns, q), u.value = l.sizes.includes(q == null ? void 0 : q.size) ? q.size : l.sizes[0];
    }), Fe(
      () => l.columns,
      (q) => E.value = zl(q, E.value)
    );
    const Y = T(!1);
    Fe(
      [E, u, Y],
      ([q, O, S]) => {
        if (ge.value && !S)
          try {
            localStorage.setItem(ge.value, JSON.stringify({ ...q, size: O })), Ne.value = !0;
          } catch {
            Ne.value = !1;
          }
      },
      { deep: !0 }
    );
    const oe = se(
      () => ["density", "hide", "reorder", "pin"].some((q) => i.value[q])
    ), pe = se(() => new Map(l.columns.map((q) => [q.key, q]))), Te = se(() => i.value.pin ? E.value.pin : null), ne = se(() => (i.value.reorder ? E.value.order : [...pe.value.keys()]).filter((O) => !i.value.hide || !E.value.hidden.includes(O)).map((O) => pe.value.get(O)).sort((O, S) => +(S.key === Te.value) - +(O.key === Te.value))), Ve = se(
      () => +!!i.value.selection + +!!i.value.details + +!!i.value.actions
    );
    function b(q, O) {
      const S = E.value.order;
      S.splice(q + O, 0, ...S.splice(q, 1));
    }
    function w(q) {
      return i.value.resize ? E.value.widths[q.key] : q.width || 150;
    }
    function P(q, O) {
      E.value.widths[q.key] = Math.max(100, Math.min(600, O));
    }
    function B(q) {
      return getComputedStyle(q).direction === "rtl";
    }
    function L(q, O) {
      const S = q.currentTarget, de = B(S) ? -1 : 1, qe = w(O), Ct = q.clientX;
      S.setPointerCapture(q.pointerId), Y.value = !0, S.onpointermove = (Re) => P(O, qe + de * (Re.clientX - Ct)), S.onlostpointercapture = () => {
        S.onpointermove = null, Y.value = !1;
      };
    }
    function R(q) {
      return ye.value.sort.find((O) => O.key === q.key);
    }
    function X(q, O) {
      m.value = ku(
        m.value,
        q.key,
        i.value.multiSort && (O.shiftKey || s.value)
      );
    }
    function J() {
      const q = wu(
        l.loadPage ? _.value : xe.value,
        ne.value.filter((S) => S.exportable !== !1)
      ), O = document.createElement("a");
      O.href = URL.createObjectURL(
        new Blob([q], { type: "text/csv;charset=utf-8" })
      ), O.download = l.title + ".csv", O.click(), setTimeout(() => URL.revokeObjectURL(O.href), 1e3);
    }
    const K = T(), z = T(!1), ve = T(""), Q = T(!1), ce = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, he = se(
      () => l.views.includes(ve.value) ? ve.value : z.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let we;
    Rt(() => {
      l.views.length > 1 && (we = new ResizeObserver(
        ([q]) => z.value = q.contentRect.width < 580
      ), we.observe(K.value));
    }), vl(() => we == null ? void 0 : we.disconnect());
    const Ie = se(() => l.imageKey && i.value.images !== !1), Se = T("");
    return (q, O) => (c(), f("section", {
      ref_key: "host",
      ref: K,
      class: it(["dt", { "dt-more": Q.value }]),
      "data-view": he.value,
      "data-density": i.value.density ? E.value.density : "normal"
    }, [
      d("div", xc, [
        d("h2", null, [
          G(h(e.title) + " ", 1),
          d("small", null, h(ue(U.value)), 1)
        ]),
        e.views.length > 1 ? (c(), f("div", Tc, [
          (c(!0), f(M, null, ee(e.views, (S) => (c(), f("button", {
            type: "button",
            key: S,
            title: ce[S][0],
            "aria-label": ce[S][0],
            "aria-pressed": he.value === S,
            onClick: (de) => ve.value = S
          }, [
            re(pt, {
              name: ce[S][1],
              size: 17
            }, null, 8, ["name"]),
            d("span", null, h(ce[S][0]), 1)
          ], 8, Pc))), 128))
        ])) : V("", !0),
        lt(q.$slots, "toolbar")
      ]),
      i.value.search || i.value.filters || oe.value || i.value.csv || i.value.multiSort && i.value.sort ? (c(), f("div", Vc, [
        i.value.search ? (c(), Ue(Pu, {
          key: 0,
          delay: e.delay,
          modelValue: v.value,
          "onUpdate:modelValue": O[0] || (O[0] = (S) => v.value = S),
          label: "جست‌وجو در " + e.title
        }, {
          default: De(() => [
            re(pt, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["delay", "modelValue", "label"])) : V("", !0),
        i.value.filters ? (c(), Ue(bt, {
          key: 1,
          size: "sm",
          variant: "outline",
          onClick: O[1] || (O[1] = (S) => x.value = !0)
        }, {
          default: De(() => [
            re(pt, {
              name: "funnel",
              size: 16
            }),
            O[20] || (O[20] = G("فیلتر ", -1)),
            Object.keys(p.value).length ? (c(), f("span", Oc, h(ue(Object.keys(p.value).length)), 1)) : V("", !0)
          ]),
          _: 1
        })) : V("", !0),
        oe.value || i.value.csv || i.value.sort && i.value.multiSort ? (c(), f("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": Q.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: O[2] || (O[2] = (S) => Q.value = !Q.value)
        }, [
          re(pt, { name: "ellipsis" })
        ], 8, Ac)) : V("", !0),
        i.value.sort && i.value.multiSort ? (c(), Ue(bt, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": s.value,
          size: "sm",
          variant: s.value ? "soft" : "outline",
          onClick: O[3] || (O[3] = (S) => s.value = !s.value)
        }, {
          default: De(() => [
            re(pt, {
              name: "list-filter",
              size: 16
            }),
            O[21] || (O[21] = G("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])) : V("", !0),
        oe.value ? (c(), Ue(bt, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          onClick: O[4] || (O[4] = (S) => y.value = !0)
        }, {
          default: De(() => [
            re(pt, {
              name: "sliders-horizontal",
              size: 16
            }),
            O[22] || (O[22] = G("نمایش", -1))
          ]),
          _: 1
        })) : V("", !0),
        i.value.csv ? (c(), Ue(bt, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: I.value || !!ae.value || !_.value.length,
          onClick: J
        }, {
          default: De(() => [
            re(pt, {
              name: "download",
              size: 16
            }),
            G(h(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])) : V("", !0)
      ])) : V("", !0),
      Object.keys(ye.value.filters).length ? (c(), f("div", Ic, [
        (c(!0), f(M, null, ee(Object.keys(ye.value.filters), (S) => {
          var de;
          return c(), f("button", {
            type: "button",
            class: "pill",
            key: S,
            onClick: (qe) => delete p.value[S]
          }, h((de = pe.value.get(S)) == null ? void 0 : de.label) + " × ", 9, Uc);
        }), 128))
      ])) : V("", !0),
      a.value.length && i.value.selection ? (c(), f("div", Ec, [
        d("strong", null, h(ue(a.value.length)) + " انتخاب", 1),
        i.value.bulk && !I.value && !ae.value ? lt(q.$slots, "bulk", {
          key: 0,
          ids: a.value
        }) : V("", !0),
        d("button", {
          type: "button",
          onClick: O[5] || (O[5] = (S) => a.value = [])
        }, "لغو انتخاب")
      ])) : V("", !0),
      he.value !== "table" ? (c(), f("div", Mc, [
        i.value.selection === "multiple" ? (c(), f("label", _c, [
          d("input", {
            type: "checkbox",
            disabled: I.value || !!ae.value || !_.value.length,
            checked: !!_.value.length && C.value === _.value.length,
            indeterminate: C.value > 0 && C.value < _.value.length,
            onChange: O[6] || (O[6] = (S) => k(S.target.checked))
          }, null, 40, Rc),
          O[23] || (O[23] = G(" انتخاب صفحه", -1))
        ])) : V("", !0),
        i.value.sort ? fe((c(), f("select", {
          key: 1,
          "aria-label": "مرتب‌سازی",
          "onUpdate:modelValue": O[7] || (O[7] = (S) => Se.value = S),
          onChange: O[8] || (O[8] = (S) => {
            Se.value ? X(pe.value.get(Se.value), S) : m.value = [], Se.value = "";
          })
        }, [
          O[24] || (O[24] = d("option", {
            disabled: "",
            value: ""
          }, "مرتب‌سازی", -1)),
          (c(!0), f(M, null, ee(ne.value.filter((S) => S.sortable !== !1), (S) => (c(), f("option", {
            key: S.key,
            value: S.key
          }, h(S.label) + " " + h(R(S) ? R(S).desc ? "↓" : "↑" : ""), 9, jc))), 128))
        ], 544)), [
          [Le, Se.value]
        ]) : V("", !0),
        (c(!0), f(M, null, ee(ye.value.sort, (S) => (c(), f("button", {
          key: S.key,
          type: "button",
          class: "pill",
          onClick: (de) => X(pe.value.get(S.key), de)
        }, h(pe.value.get(S.key).label) + " " + h(S.desc ? "↓" : "↑"), 9, Nc))), 128)),
        ye.value.sort.length ? (c(), f("button", {
          key: 2,
          type: "button",
          onClick: O[9] || (O[9] = (S) => m.value = [])
        }, " پاک کردن ترتیب ")) : V("", !0)
      ])) : V("", !0),
      he.value !== "table" && !I.value && !ae.value && _.value.length ? (c(), f("div", Dc, [
        (c(!0), f(M, null, ee(_.value, (S) => (c(), f("article", {
          key: le(S),
          class: it({ "dt-chosen": F.value.has(le(S)) })
        }, [
          d("div", Fc, [
            i.value.selection ? (c(), f("input", {
              key: 0,
              type: i.value.selection === "single" ? "radio" : "checkbox",
              name: ie(o),
              "aria-label": "انتخاب " + le(S),
              checked: F.value.has(le(S)),
              onChange: (de) => $(S, de.target.checked)
            }, null, 40, Lc)) : V("", !0),
            Ie.value ? (c(), Ue(vi, {
              key: 1,
              src: S[e.imageKey],
              alt: S[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : V("", !0),
            d("div", Bc, [
              lt(q.$slots, "heading", { row: S }, () => [
                d("bdi", null, h(S[ne.value[0].key]), 1)
              ])
            ]),
            i.value.actions ? lt(q.$slots, "actions", {
              key: 2,
              row: S
            }) : V("", !0)
          ]),
          d("dl", null, [
            (c(!0), f(M, null, ee(ne.value, (de) => (c(), f("div", {
              key: de.key
            }, [
              d("dt", null, h(de.label), 1),
              d("dd", null, [
                lt(q.$slots, "cell-" + de.key, {
                  row: S,
                  value: S[de.key]
                }, () => [
                  d("bdi", null, h(de.format ? de.format(S[de.key]) : S[de.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          i.value.details ? (c(), f("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": g.value.has(le(S)),
            onClick: (de) => D(le(S))
          }, [
            G(h(g.value.has(le(S)) ? "بستن جزئیات" : "جزئیات"), 1),
            re(pt, {
              name: "chevron-down",
              size: 15
            })
          ], 8, qc)) : V("", !0),
          i.value.details && g.value.has(le(S)) ? (c(), f("div", zc, [
            lt(q.$slots, "details", { row: S })
          ])) : V("", !0)
        ], 2))), 128))
      ])) : V("", !0),
      he.value === "table" ? (c(), f("div", {
        key: 5,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": I.value
      }, [
        d("table", {
          "aria-label": e.title,
          class: it({ "dt-sticky": i.value.sticky }),
          style: Vl({
            width: ne.value.reduce((S, de) => S + w(de), Ve.value * 48) + "px"
          })
        }, [
          d("colgroup", null, [
            i.value.selection ? (c(), f("col", Wc)) : V("", !0),
            i.value.details ? (c(), f("col", Jc)) : V("", !0),
            (c(!0), f(M, null, ee(ne.value, (S) => (c(), f("col", {
              key: S.key,
              style: Vl({ width: w(S) + "px" })
            }, null, 4))), 128)),
            i.value.actions ? (c(), f("col", Gc)) : V("", !0)
          ]),
          d("thead", null, [
            d("tr", null, [
              i.value.selection ? (c(), f("th", Xc, [
                i.value.selection === "multiple" ? (c(), f("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: I.value || !!ae.value || !_.value.length,
                  checked: !!_.value.length && C.value === _.value.length,
                  indeterminate: C.value > 0 && C.value < _.value.length,
                  onChange: O[10] || (O[10] = (S) => k(S.target.checked))
                }, null, 40, Yc)) : (c(), f("span", Zc, "انتخاب"))
              ])) : V("", !0),
              i.value.details ? (c(), f("th", Qc, [...O[25] || (O[25] = [
                d("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : V("", !0),
              (c(!0), f(M, null, ee(ne.value, (S) => {
                var de;
                return c(), f("th", {
                  key: S.key,
                  scope: "col",
                  class: it({ "dt-pin": Te.value === S.key }),
                  "aria-sort": R(S) && ((de = ye.value.sort[0]) == null ? void 0 : de.key) === S.key ? R(S).desc ? "descending" : "ascending" : void 0
                }, [
                  i.value.sort && S.sortable !== !1 ? (c(), f("button", {
                    key: 0,
                    type: "button",
                    onClick: (qe) => X(S, qe),
                    title: i.value.multiSort ? "با Shift چند ستون را مرتب کنید" : S.label
                  }, [
                    G(h(S.label) + " ", 1),
                    d("span", null, h(R(S) ? R(S).desc ? "↓" : "↑" : "↕") + h(R(S) && m.value.length > 1 ? ue(m.value.indexOf(R(S)) + 1) : ""), 1)
                  ], 8, td)) : (c(), f(M, { key: 1 }, [
                    G(h(S.label), 1)
                  ], 64)),
                  i.value.resize && S.resizable !== !1 ? (c(), f("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + S.label,
                    "aria-valuenow": w(S),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Ee((qe) => L(qe, S), ["prevent"]),
                    onKeydown: [
                      Yt(Ee((qe) => P(S, w(S) + (B(qe.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      Yt(Ee((qe) => P(S, w(S) + (B(qe.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, ld)) : V("", !0)
                ], 10, ed);
              }), 128)),
              i.value.actions ? (c(), f("th", nd, [...O[26] || (O[26] = [
                d("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : V("", !0)
            ])
          ]),
          !I.value && !ae.value ? (c(), f("tbody", ad, [
            (c(!0), f(M, null, ee(_.value, (S) => (c(), f(M, {
              key: le(S)
            }, [
              d("tr", {
                class: it({ "dt-chosen": F.value.has(le(S)) })
              }, [
                i.value.selection ? (c(), f("td", id, [
                  d("input", {
                    type: i.value.selection === "single" ? "radio" : "checkbox",
                    name: ie(o),
                    "aria-label": "انتخاب " + le(S),
                    checked: F.value.has(le(S)),
                    onChange: (de) => $(S, de.target.checked)
                  }, null, 40, sd)
                ])) : V("", !0),
                i.value.details ? (c(), f("td", od, [
                  d("button", {
                    type: "button",
                    "aria-label": "جزئیات " + le(S),
                    "aria-expanded": g.value.has(le(S)),
                    onClick: (de) => D(le(S))
                  }, [
                    re(pt, {
                      name: g.value.has(le(S)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, rd)
                ])) : V("", !0),
                (c(!0), f(M, null, ee(ne.value, (de) => (c(), f("td", {
                  key: de.key,
                  class: it({ "dt-pin": Te.value === de.key })
                }, [
                  Ie.value && de.key === ne.value[0].key ? (c(), Ue(vi, {
                    key: 0,
                    src: S[e.imageKey],
                    alt: S[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : V("", !0),
                  lt(q.$slots, "cell-" + de.key, {
                    row: S,
                    value: S[de.key]
                  }, () => [
                    d("bdi", null, h(de.format ? de.format(S[de.key]) : S[de.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                i.value.actions ? (c(), f("td", ud, [
                  lt(q.$slots, "actions", { row: S })
                ])) : V("", !0)
              ], 2),
              i.value.details && g.value.has(le(S)) ? (c(), f("tr", cd, [
                d("td", {
                  colspan: ne.value.length + Ve.value
                }, [
                  lt(q.$slots, "details", { row: S })
                ], 8, dd)
              ])) : V("", !0)
            ], 64))), 128))
          ])) : V("", !0)
        ], 14, Kc)
      ], 8, Hc)) : V("", !0),
      I.value ? (c(), f("div", fd, [
        re(ie(na), { skeleton: "" }),
        re(ie(na))
      ])) : ae.value ? (c(), f("div", vd, [
        re(ie(Aa), { tone: "danger" }, {
          default: De(() => [
            G(h(ae.value), 1)
          ]),
          _: 1
        }),
        re(bt, {
          size: "sm",
          onClick: H
        }, {
          default: De(() => [...O[27] || (O[27] = [
            G("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : _.value.length ? V("", !0) : (c(), f("div", md, [
        re(ie(Ms), { title: "نتیجه‌ای پیدا نشد" }, {
          default: De(() => [
            v.value || Object.keys(ye.value.filters).length ? (c(), Ue(bt, {
              key: 0,
              variant: "soft",
              onClick: O[11] || (O[11] = (S) => {
                p.value = {}, v.value = "";
              })
            }, {
              default: De(() => [...O[28] || (O[28] = [
                G("پاک کردن فیلترها", -1)
              ])]),
              _: 1
            })) : V("", !0)
          ]),
          _: 1
        })
      ])),
      i.value.pagination ? (c(), f("div", hd, [
        i.value.size ? (c(), f("label", pd, [
          O[29] || (O[29] = G("ردیف ", -1)),
          fe(d("select", {
            "onUpdate:modelValue": O[12] || (O[12] = (S) => u.value = S),
            "aria-label": "تعداد ردیف"
          }, [
            (c(!0), f(M, null, ee(e.sizes, (S) => (c(), f("option", {
              key: S,
              value: S
            }, h(ue(S)), 9, gd))), 128))
          ], 512), [
            [Le, u.value]
          ])
        ])) : V("", !0),
        d("span", bd, h(ue(U.value ? (r.value - 1) * u.value + 1 : 0)) + " تا " + h(ue(Math.min(r.value * u.value, U.value))) + " از " + h(ue(U.value)), 1),
        N.value > 1 ? (c(), Ue(ie(Ia), {
          key: 1,
          total: N.value,
          modelValue: r.value,
          "onUpdate:modelValue": O[13] || (O[13] = (S) => r.value = S),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : V("", !0)
      ])) : V("", !0),
      i.value.filters ? (c(), Ue($c, {
        key: 10,
        modelValue: x.value,
        "onUpdate:modelValue": O[14] || (O[14] = (S) => x.value = S),
        columns: be.value,
        filters: p.value,
        onApply: O[15] || (O[15] = (S) => p.value = S)
      }, null, 8, ["modelValue", "columns", "filters"])) : V("", !0),
      re(Vn, {
        modelValue: y.value,
        "onUpdate:modelValue": O[19] || (O[19] = (S) => y.value = S),
        title: "تنظیمات نمایش",
        drawer: ""
      }, {
        default: De(() => [
          d("div", yd, [
            i.value.density ? (c(), f("label", kd, [
              O[31] || (O[31] = G("تراکم ردیف‌ها ", -1)),
              fe(d("select", {
                "onUpdate:modelValue": O[16] || (O[16] = (S) => E.value.density = S)
              }, [...O[30] || (O[30] = [
                d("option", { value: "compact" }, "فشرده", -1),
                d("option", { value: "normal" }, "معمولی", -1),
                d("option", { value: "comfortable" }, "باز", -1)
              ])], 512), [
                [Le, E.value.density]
              ])
            ])) : V("", !0),
            i.value.pin ? (c(), f("p", wd, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : V("", !0),
            (c(!0), f(M, null, ee(E.value.order, (S, de) => {
              var qe, Ct;
              return c(), f("div", {
                class: "dt-config",
                key: S
              }, [
                d("label", null, [
                  i.value.hide ? (c(), f("input", {
                    key: 0,
                    type: "checkbox",
                    checked: !E.value.hidden.includes(S),
                    disabled: ne.value.length === 1 && ne.value[0].key === S,
                    onChange: (Re) => E.value.hidden = Re.target.checked ? E.value.hidden.filter((ze) => ze !== S) : [...E.value.hidden, S]
                  }, null, 40, Cd)) : V("", !0),
                  G(h((qe = pe.value.get(S)) == null ? void 0 : qe.label), 1)
                ]),
                i.value.pin ? (c(), f("button", {
                  key: 0,
                  type: "button",
                  "aria-pressed": E.value.pin === S,
                  "aria-label": "ثابت کردن " + ((Ct = pe.value.get(S)) == null ? void 0 : Ct.label),
                  onClick: (Re) => E.value.pin = E.value.pin === S ? null : S
                }, h(E.value.pin === S ? "آزاد" : "ثابت"), 9, $d)) : V("", !0),
                i.value.reorder ? (c(), f(M, { key: 1 }, [
                  d("button", {
                    type: "button",
                    disabled: de === 0,
                    "aria-label": "بالا " + S,
                    onClick: (Re) => b(de, -1)
                  }, " ↑", 8, Sd),
                  d("button", {
                    type: "button",
                    disabled: de === E.value.order.length - 1,
                    "aria-label": "پایین " + S,
                    onClick: (Re) => b(de, 1)
                  }, " ↓ ", 8, xd)
                ], 64)) : V("", !0)
              ]);
            }), 128)),
            Ne.value ? V("", !0) : (c(), f("p", Td, "ذخیرهٔ محلی در دسترس نیست.")),
            re(bt, {
              variant: "outline",
              onClick: O[17] || (O[17] = (S) => {
                E.value = ie(zl)(l.columns), u.value = e.sizes[0];
              })
            }, {
              default: De(() => [...O[32] || (O[32] = [
                G("بازنشانی نمایش", -1)
              ])]),
              _: 1
            }),
            re(bt, {
              onClick: O[18] || (O[18] = (S) => y.value = !1)
            }, {
              default: De(() => [...O[33] || (O[33] = [
                G("پایان", -1)
              ])]),
              _: 1
            })
          ])
        ]),
        _: 1
      }, 8, ["modelValue"])
    ], 10, Sc));
  }
}, Vd = {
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
  drafts: "پیش‌نویس‌ها",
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
  purchaseId: "شناسه خرید",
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
}, Ns = {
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
}, pi = {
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
}, Tl = (e, t) => t(Vd[e] || Ns[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2"));
function Od(e, t, l, n, a, i) {
  var o, r;
  const s = [];
  for (const [u, v] of Object.entries(e.paths))
    if (!(u.includes("/Me/") || u.startsWith("/my-") || u.includes("WalletTopUps") || u.includes("/Debug/") || u.includes("/Callback/") || u.startsWith("/callback/")) && !(t === "wishlist" && u !== "/admin/api/popular-wishes") && !(t === "identity" && !u.startsWith("/admin/api/sessions")) && !(t === "catalog" && !u.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && u !== "/checkout/api/moderation" || t === "ratings" && u !== "/checkout/api/ratings/pending") && !(t === "notification" && u !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(u)) && !(t === "integration" && !u.startsWith("/integration/")) && !(t === "payment" && u === "/v1/api/Payment") && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(u) || !a && u.startsWith("/signing-keys/"))))
      for (const [p, m] of Object.entries(v)) {
        if (!n && p !== "get") continue;
        const g = u.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((ae) => !ae.startsWith("{")), y = g[0], x = g.at(-1), A = {
          get: u.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[p], j = l(
          (pi[x] ? (["keys", "Preferences"].includes(x) ? A + " " : "") + pi[x] : g.length > 1 ? A + " " + x : A) + " " + (Ns[y] || y),
          p.toUpperCase() + " · " + g.join(" / ")
        ), te = ((o = m.requestBody) == null ? void 0 : o.content) || {}, W = sa(e, ((r = te["application/json"]) == null ? void 0 : r.schema) || {}), I = (m.parameters || []).filter(
          (ae) => ["path", "query"].includes(ae.in)
        );
        s.push({
          title: j,
          method: p,
          path: u,
          resource: y,
          params: I,
          schema: W,
          binary: !!m.requestBody && !te["application/json"],
          key: p + " " + u
        });
      }
  return s;
}
function sa(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function oa(e) {
  return Array.isArray(e) ? e.map(oa) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, l]) => [t, oa(l)])
  ) : e;
}
async function Ft(e, t = "get", l) {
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
const Ad = {
  key: 0,
  class: "wide"
}, Id = ["checked", "onChange"], Ud = ["onClick"], Ed = {
  key: 1,
  class: "wide"
}, Md = {
  key: 1,
  class: "op-fields"
}, _d = { key: 2 }, Rd = ["name", "required"], jd = ["value"], Nd = ["name", "required"], Dd = { value: !0 }, Fd = { value: !1 }, Ld = ["name", "required"], Bd = ["name", "value", "required"], qd = ["name", "type", "step", "min", "max", "required", "maxlength"], qn = {
  __name: "OpField",
  props: /* @__PURE__ */ ct(["doc", "schema", "field", "t", "required", "path"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = jt(e, "modelValue"), n = se(() => sa(t.doc, t.schema) || {}), a = se(
      () => n.value.enum || {
        kind: ["percent", "fixed"],
        priority: ["Low", "Normal", "High", "Urgent"],
        category: t.path.startsWith("/tickets/") ? ["Technical", "Billing", "Training", "Feature", "Other"] : null,
        status: t.path.startsWith("/tickets/") ? ["Open", "AwaitingSupport", "AwaitingCustomer", "Resolved", "Closed"] : t.path.startsWith("/v1/api/Order/") ? [1, 2, 3, 4, 5] : null
      }[t.field]
    ), i = {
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
    function s() {
      var o;
      l.value = [
        ...l.value || [],
        ((o = sa(t.doc, n.value.items)) == null ? void 0 : o.type) === "object" ? {} : ""
      ];
    }
    return (o, r) => {
      var v;
      const u = ss("OpField", !0);
      return n.value.type === "array" ? (c(), f("fieldset", Ad, [
        d("legend", null, h(ie(Tl)(e.field, e.t)), 1),
        (v = n.value.items) != null && v.enum ? (c(!0), f(M, { key: 0 }, ee(n.value.items.enum, (p) => {
          var m;
          return c(), f("label", {
            key: p,
            class: "check"
          }, [
            d("input", {
              type: "checkbox",
              checked: (m = l.value) == null ? void 0 : m.includes(p),
              onChange: (g) => l.value = g.target.checked ? [...l.value || [], p] : l.value.filter((y) => y !== p)
            }, null, 40, Id),
            G(h(p), 1)
          ]);
        }), 128)) : (c(), f(M, { key: 1 }, [
          (c(!0), f(M, null, ee(l.value, (p, m) => (c(), f("div", { key: m }, [
            re(u, {
              schema: n.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: l.value[m],
              "onUpdate:modelValue": (g) => l.value[m] = g,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            d("button", {
              type: "button",
              class: "link",
              onClick: (g) => l.value.splice(m, 1)
            }, h(e.t("حذف ردیف", "Remove row")), 9, Ud)
          ]))), 128)),
          d("button", {
            type: "button",
            class: "link",
            onClick: s
          }, h(e.t("افزودن ردیف", "Add row")), 1)
        ], 64))
      ])) : n.value.properties ? (c(), f("fieldset", Ed, [
        d("legend", null, h(ie(Tl)(e.field, e.t)), 1),
        l.value ? (c(), f("div", Md, [
          (c(!0), f(M, null, ee(n.value.properties, (p, m) => (c(), Ue(u, {
            key: m,
            field: m,
            schema: p,
            doc: e.doc,
            t: e.t,
            path: e.path,
            modelValue: l.value[m],
            "onUpdate:modelValue": (g) => l.value[m] = g
          }, null, 8, ["field", "schema", "doc", "t", "path", "modelValue", "onUpdate:modelValue"]))), 128))
        ])) : (c(), f("button", {
          key: 0,
          type: "button",
          onClick: r[0] || (r[0] = (p) => l.value = {})
        }, h(e.t("افزودن", "Add")), 1))
      ])) : (c(), f("label", _d, [
        G(h(ie(Tl)(e.field, e.t)) + h(e.required ? " *" : "") + " ", 1),
        a.value ? fe((c(), f("select", {
          key: 0,
          name: e.field,
          "onUpdate:modelValue": r[1] || (r[1] = (p) => l.value = p),
          required: e.required
        }, [
          r[6] || (r[6] = d("option", { value: "" }, "—", -1)),
          (c(!0), f(M, null, ee(a.value, (p) => (c(), f("option", { value: p }, h(e.t(i[p] || p, p)), 9, jd))), 256))
        ], 8, Rd)), [
          [Le, l.value]
        ]) : n.value.type === "boolean" ? fe((c(), f("select", {
          key: 1,
          name: e.field,
          "onUpdate:modelValue": r[2] || (r[2] = (p) => l.value = p),
          required: e.required
        }, [
          r[7] || (r[7] = d("option", { value: "" }, "—", -1)),
          d("option", Dd, h(e.t("بله", "Yes")), 1),
          d("option", Fd, h(e.t("خیر", "No")), 1)
        ], 8, Nd)), [
          [Le, l.value]
        ]) : ["text", "body", "description", "reason"].includes(e.field) ? fe((c(), f("textarea", {
          key: 2,
          name: e.field,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": r[3] || (r[3] = (p) => l.value = p),
          required: e.required
        }, null, 8, Ld)), [
          [Me, l.value]
        ]) : n.value.format === "date-time" ? (c(), f("input", {
          key: 3,
          name: e.field,
          type: "datetime-local",
          value: l.value ? new Date(
            Date.parse(l.value) - new Date(l.value).getTimezoneOffset() * 6e4
          ).toISOString().slice(0, 16) : "",
          onChange: r[4] || (r[4] = (p) => l.value = p.target.value ? new Date(p.target.value).toISOString() : ""),
          required: e.required
        }, null, 40, Bd)) : fe((c(), f("input", {
          key: 4,
          name: e.field,
          type: ["integer", "number"].includes(n.value.type) ? "number" : n.value.format === "date" ? "date" : "text",
          step: n.value.type === "integer" ? 1 : "any",
          min: n.value.minimum,
          max: n.value.maximum,
          required: e.required,
          maxlength: n.value.maxLength,
          dir: "auto",
          "onUpdate:modelValue": r[5] || (r[5] = (p) => l.value = p)
        }, null, 8, qd)), [
          [Us, l.value]
        ])
      ]));
    };
  }
}, zd = { key: 0 }, Hd = { key: 1 }, Kd = { key: 2 }, Wd = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const n = ss("OpValue", !0);
      return Array.isArray(e.value) ? (c(), f("ol", zd, [
        (c(!0), f(M, null, ee(e.value, (a, i) => (c(), f("li", { key: i }, [
          re(n, {
            value: a,
            t: e.t
          }, null, 8, ["value", "t"])
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (c(), f("dl", Hd, [
        (c(!0), f(M, null, ee(e.value, (a, i) => (c(), f(M, null, [
          a != null && a !== "" ? (c(), f(M, { key: 0 }, [
            d("dt", null, h(ie(Tl)(i, e.t)), 1),
            d("dd", null, [
              re(n, {
                value: a,
                t: e.t
              }, null, 8, ["value", "t"])
            ])
          ], 64)) : V("", !0)
        ], 64))), 256))
      ])) : (c(), f("bdi", Kd, h(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, Jd = {
  key: 0,
  role: "alert"
}, Gd = {
  key: 1,
  class: "team"
}, Xd = { class: "op-actions" }, Yd = ["disabled"], Zd = { class: "op-fields" }, Qd = ["value"], ef = ["disabled"], tf = ["required"], lf = ["value"], nf = { class: "check" }, af = ["disabled"], sf = ["onClick"], of = ["disabled", "onClick"], rf = { class: "op-actions" }, uf = ["onClick"], cf = { key: 2 }, df = { class: "op-actions" }, gi = "/admin/api/team", ff = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = T(), l = T(), n = T(), a = T(""), i = T(""), s = T(!1);
    async function o(p) {
      if (!s.value) {
        s.value = !0, i.value = "";
        try {
          p && await Ft(gi, "post", p), l.value = n.value = null, a.value = "", t.value = await Ft(gi);
        } catch (m) {
          i.value = m.status === 409 ? e.t(
            "نام یا ایمیل تکراری است یا نقش هنوز عضو دارد.",
            "Duplicate name, email or assigned role."
          ) : e.t("اطلاعات و مجوزها را بررسی کنید.", "Check input and permissions.");
        } finally {
          s.value = !1;
        }
      }
    }
    function r(p) {
      n.value = { ...p }, a.value = "", l.value = null;
    }
    function u(p) {
      confirm(e.t("این نقش حذف شود؟", "Delete role?")) && o({ role: p, remove: !0 });
    }
    const v = {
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
    return Rt(() => o()), (p, m) => {
      var g;
      return c(), f(M, null, [
        i.value ? (c(), f("p", Jd, h(i.value), 1)) : V("", !0),
        t.value ? (c(), f("div", Gd, [
          d("p", null, h(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          d("div", Xd, [
            d("button", {
              onClick: m[0] || (m[0] = (y) => {
                l.value = { name: "", scopes: [] }, n.value = null, a.value = "";
              })
            }, h(e.t("نقش جدید", "New role")), 1),
            d("button", {
              disabled: !t.value.roles.length,
              onClick: m[1] || (m[1] = (y) => r({ email: "", roleId: "", active: !0 }))
            }, h(e.t("همکار جدید", "Add staff")), 9, Yd)
          ]),
          l.value ? (c(), f("form", {
            key: 0,
            onSubmit: m[5] || (m[5] = Ee((y) => o({ role: l.value }), ["prevent"]))
          }, [
            d("label", null, [
              G(h(e.t("نام نقش", "Role name")), 1),
              fe(d("input", {
                required: "",
                "onUpdate:modelValue": m[2] || (m[2] = (y) => l.value.name = y),
                name: "roleName",
                maxlength: "60"
              }, null, 512), [
                [
                  Me,
                  l.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            d("div", Zd, [
              (c(!0), f(M, null, ee(t.value.available, (y) => (c(), f("label", {
                class: "check",
                key: y
              }, [
                fe(d("input", {
                  type: "checkbox",
                  "onUpdate:modelValue": m[3] || (m[3] = (x) => l.value.scopes = x),
                  value: y
                }, null, 8, Qd), [
                  [cl, l.value.scopes]
                ]),
                G(h(e.t(
                  (y.endsWith(".read") ? "خواندن " : "نوشتن ") + (v[y.split(".")[0]] || y),
                  y
                )), 1)
              ]))), 128))
            ]),
            (c(!0), f(M, null, ee(l.value.scopes.filter((y) => !t.value.available.includes(y)), (y) => (c(), f("small", null, h(y) + " · " + h(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            d("button", {
              disabled: s.value || !l.value.scopes.length
            }, h(e.t("ذخیره نقش", "Save role")), 9, ef),
            d("button", {
              type: "button",
              class: "link",
              onClick: m[4] || (m[4] = (y) => l.value = null)
            }, h(e.t("لغو", "Cancel")), 1)
          ], 32)) : V("", !0),
          n.value ? (c(), f("form", {
            key: 1,
            onSubmit: m[11] || (m[11] = Ee((y) => o({ member: n.value, password: a.value }), ["prevent"]))
          }, [
            d("label", null, [
              G(h(e.t("ایمیل همکار", "Staff email")), 1),
              fe(d("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": m[6] || (m[6] = (y) => n.value.email = y)
              }, null, 512), [
                [
                  Me,
                  n.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            d("label", null, [
              G(h(e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)")), 1),
              fe(d("input", {
                type: "password",
                name: "staffPassword",
                minlength: "12",
                maxlength: "256",
                autocomplete: "new-password",
                required: !n.value.id,
                "onUpdate:modelValue": m[7] || (m[7] = (y) => a.value = y)
              }, null, 8, tf), [
                [Me, a.value]
              ])
            ]),
            d("label", null, [
              G(h(e.t("نقش", "Role")), 1),
              fe(d("select", {
                name: "roleId",
                "onUpdate:modelValue": m[8] || (m[8] = (y) => n.value.roleId = y),
                required: ""
              }, [
                m[12] || (m[12] = d("option", { value: "" }, "—", -1)),
                (c(!0), f(M, null, ee(t.value.roles, (y) => (c(), f("option", {
                  value: y.id
                }, h(y.name), 9, lf))), 256))
              ], 512), [
                [Le, n.value.roleId]
              ])
            ]),
            d("label", nf, [
              fe(d("input", {
                type: "checkbox",
                "onUpdate:modelValue": m[9] || (m[9] = (y) => n.value.active = y)
              }, null, 512), [
                [cl, n.value.active]
              ]),
              G(h(e.t("دسترسی فعال", "Enabled")), 1)
            ]),
            d("button", { disabled: s.value }, h(e.t("ذخیره همکار", "Save staff")), 9, af),
            d("button", {
              type: "button",
              class: "link",
              onClick: m[10] || (m[10] = (y) => {
                n.value = null, a.value = "";
              })
            }, h(e.t("لغو", "Cancel")), 1)
          ], 32)) : V("", !0),
          (c(!0), f(M, null, ee(t.value.roles, (y) => (c(), f("div", {
            key: y.id,
            class: "op-actions"
          }, [
            d("strong", null, h(y.name), 1),
            d("button", {
              class: "link",
              onClick: (x) => {
                l.value = { ...y, scopes: [...y.scopes] }, n.value = null, a.value = "";
              }
            }, h(e.t("ویرایش نقش", "Edit role")), 9, sf),
            d("button", {
              class: "link",
              disabled: s.value || t.value.members.some((x) => x.roleId === y.id),
              onClick: (x) => u(y)
            }, h(e.t("حذف نقش", "Remove role")), 9, of)
          ]))), 128)),
          (c(!0), f(M, null, ee(t.value.members, (y) => {
            var x;
            return c(), f("div", rf, [
              d("bdi", null, h(y.email), 1),
              G(h((x = t.value.roles.find((A) => A.id === y.roleId)) == null ? void 0 : x.name) + " · " + h(y.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              d("button", {
                class: "link",
                onClick: (A) => r(y)
              }, h(e.t("ویرایش همکار", "Edit staff")), 9, uf)
            ]);
          }), 256)),
          (g = t.value.events) != null && g.length ? (c(), f("details", cf, [
            d("summary", null, h(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (c(!0), f(M, null, ee(t.value.events, (y) => {
              var x;
              return c(), f("div", df, [
                d("time", null, h(new Date(y.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                d("bdi", null, h(y.actor === "owner" ? e.t("مالک", "Owner") : ((x = t.value.members.find((A) => A.id === y.actor)) == null ? void 0 : x.email) || y.actor), 1),
                d("bdi", null, h(y.operation), 1),
                d("strong", null, h(y.status), 1)
              ]);
            }), 256))
          ])) : V("", !0)
        ])) : V("", !0)
      ], 64);
    };
  }
}, vf = ["id"], mf = { key: 0 }, hf = {
  key: 1,
  role: "alert"
}, pf = {
  key: 2,
  role: "status"
}, gf = { class: "op-actions" }, bf = ["disabled"], yf = ["href"], kf = ["value", "disabled"], wf = ["value"], Cf = ["disabled"], $f = { key: 1 }, Sf = ["required"], xf = { key: 0 }, Tf = ["disabled"], Pf = ["disabled", "aria-label", "onClick"], Vf = { key: 1 }, Of = {
  key: 2,
  class: "op-actions"
}, Af = ["disabled"], If = ["disabled"], Uf = {
  key: 1,
  class: "op-actions"
}, Ef = ["onClick"], Mf = {
  key: 2,
  role: "status"
}, _f = ["href"], Rf = {
  key: 5,
  class: "op-actions"
}, jf = ["disabled", "onClick"], Nf = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    const t = e, l = t.t, n = gl(), a = gl([]), i = T(""), s = T({}), o = T({}), r = gl(), u = gl(), v = T(!1), p = T(""), m = T(""), g = T(!1), y = T(), x = T(), A = T(), j = document.querySelector("#app").dataset.grants.split(" "), te = j.includes("owner"), W = te || j.includes(t.module + ".write"), I = se(() => a.value.find((E) => E.key === i.value)), ae = se(() => {
      var Te, ne;
      const E = dt.value;
      if (!E) return [];
      const Y = E.orderId || (t.module === "order" ? E.id : null), oe = E.invoiceId || (t.module === "invoice" ? E.id : null), pe = E.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          Y,
          l("سفارش مرتبط", "Linked order")
        ],
        [
          "customers",
          "/v1/api/Customer/{id}",
          "id",
          pe,
          l("پرونده مشتری", "Customer record")
        ],
        [
          "invoices",
          "/v1/api/Invoice/{id}",
          "id",
          oe,
          l("فاکتور مرتبط", "Linked invoice")
        ],
        [
          "invoices",
          "/v1/api/Invoice/Paged",
          "orderId",
          Y,
          l("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((ne = (Te = I.value) == null ? void 0 : Te.resource) != null && ne.endsWith("Customer")) ? E.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([Ve, , , b]) => b && Ve !== t.anchor && document.getElementById(Ve));
    });
    let ue;
    function le([E, Y, oe, pe]) {
      const Te = document.getElementById(E);
      Te && (Te.dispatchEvent(
        new CustomEvent("record", { detail: { path: Y, key: oe, value: pe } })
      ), Te.scrollIntoView({ block: "start" }));
    }
    function be() {
      if (!ue || v.value) return;
      const { path: E, key: Y, value: oe } = ue;
      ue = null;
      const pe = a.value.find((Te) => Te.method === "get" && Te.path === E);
      pe && (k(pe), s.value[Y] = oe, ge());
    }
    function ye(E) {
      v.value || (ue = E.detail, A.value.open ? be() : A.value.open = !0);
    }
    Rt(() => A.value.addEventListener("record", ye)), vl(() => {
      ue = null;
    });
    const Ce = se(() => {
      const E = r.value;
      return Array.isArray(E) ? E : Array.isArray(E == null ? void 0 : E.items) && !E.id && !E.ticket ? E.items : Array.isArray(E == null ? void 0 : E.keys) ? E.keys : null;
    }), xe = se(
      () => {
        var E;
        return ((E = Ce.value) == null ? void 0 : E.map((Y, oe) => ({ ...Y, _idx: oe }))) || [];
      }
    ), U = se(() => {
      const E = Object.keys(xe.value[0] || {}).filter(
        (oe) => oe !== "_idx" && xe.value.some((pe) => pe[oe] != null && typeof pe[oe] != "object")
      ), Y = [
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
      return [...new Set(Y.concat(E))].filter((oe) => E.includes(oe)).slice(0, 5).map((oe) => ({
        key: oe,
        label: Tl(oe, l),
        width: 150,
        type: typeof xe.value[0][oe] == "number" ? "number" : "text",
        format: (pe) => typeof pe == "boolean" ? pe ? l("بله", "Yes") : l("خیر", "No") : pe
      }));
    }), N = se(() => {
      var E, Y, oe;
      return ((oe = (Y = (E = n.value) == null ? void 0 : E.servers) == null ? void 0 : Y[0]) == null ? void 0 : oe.url) || "";
    }), _ = se(
      () => a.value.filter(
        (E) => {
          var Y, oe, pe;
          return E.resource === ((Y = I.value) == null ? void 0 : Y.resource) && E !== I.value && (E.path.includes("{") || E.params.some((Te) => Te.name === "id") || ((oe = E.schema.properties) == null ? void 0 : oe.id) || ((pe = E.schema.properties) == null ? void 0 : pe.paymentId)) && !E.path.endsWith("/upload") && !E.path.endsWith("/download");
        }
      )
    ), H = se(() => Number(s.value.pageNumber) || 1), F = se(
      () => {
        var E;
        return (E = I.value) == null ? void 0 : E.params.some((Y) => Y.name === "pageNumber");
      }
    ), C = se(
      () => {
        var E, Y, oe;
        return ((E = r.value) == null ? void 0 : E.hasNext) ?? (((Y = r.value) == null ? void 0 : Y.totalCount) != null ? H.value * (r.value.pageSize || s.value.pageSize || 20) < r.value.totalCount : ((oe = Ce.value) == null ? void 0 : oe.length) >= (s.value.pageSize || 20));
      }
    );
    function k(E, Y) {
      var oe, pe, Te;
      if (E) {
        i.value = E.key, s.value = {}, o.value = E.schema.type === "array" ? [] : {}, r.value = u.value = x.value = y.value = void 0, p.value = m.value = "";
        for (const ne of E.params) {
          const Ve = (Y == null ? void 0 : Y[ne.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local" }[ne.name];
          Ve != null && (s.value[ne.name] = Ve);
        }
        if ((oe = E.schema.properties) != null && oe.tenantId && (o.value.tenantId = "local"), Y) {
          if (E.method === "put" && !E.path.endsWith("/Status"))
            for (const ne in E.schema.properties)
              Y[ne] != null && (o.value[ne] = JSON.parse(JSON.stringify(Y[ne])));
          (pe = E.schema.properties) != null && pe.id && (o.value.id = Y.id), (Te = E.schema.properties) != null && Te.paymentId && (o.value.paymentId = Y.id), E.path === "/tickets/reply" && (x.value = Y.id), E.method === "get" && E.params.every((ne) => !ne.required || s.value[ne.name]) && ge(), A.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function $(E) {
      if (g.value = E.target.open, !g.value) {
        u.value = r.value = void 0, y.value = null, s.value = {}, o.value = {};
        return;
      }
      if (v.value) return;
      if (!n.value)
        try {
          n.value = await Ft("/admin/docs/" + t.module + "/openapi.json"), a.value = Od(n.value, t.module, l, W, te, t.anchor);
        } catch {
          p.value = l(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (ue) {
        be();
        return;
      }
      const Y = a.value.find((oe) => oe.path === t.home && oe.method === "get") || a.value.find((oe) => oe.method === "get");
      k(Y), Y && await ge();
    }
    function D(E) {
      let Y = E.path;
      const oe = new URLSearchParams();
      for (const pe of E.params) {
        const Te = s.value[pe.name];
        if (pe.in === "path") {
          if (!Te || [".", ".."].includes(Te) || /[/?#\\]/.test(Te))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          Y = Y.replace("{" + pe.name + "}", encodeURIComponent(Te));
        } else Te != null && Te !== "" && oe.set(pe.name, Te);
      }
      return N.value + Y + (oe.size ? "?" + oe : "");
    }
    async function ge() {
      if (v.value) return;
      const E = I.value;
      if (!(E.method !== "get" && !confirm(
        [
          E.title,
          s.value.id || o.value.id || o.value.paymentId || o.value.code,
          o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
          l("تغییر ثبت شود؟", "Apply this change?")
        ].filter(Boolean).join(" · ")
      ))) {
        v.value = !0, p.value = m.value = "", r.value = u.value = void 0;
        try {
          let Y = oa(o.value);
          if (E.binary && (Y = y.value), E.path === "/tickets/reply" && y.value) {
            const pe = await Ft(
              N.value + "/tickets/upload?" + new URLSearchParams({ id: Y.id, name: y.value.name }),
              "post",
              y.value
            );
            Y.attachment = "media:" + pe.id;
          }
          const oe = await Ft(
            D(E),
            E.method,
            E.method === "get" ? void 0 : Y
          );
          if (!g.value) return;
          r.value = oe, E.method !== "get" && (m.value = l("عملیات انجام شد.", "Saved."), E.path === "/tickets/reply" ? (k(a.value.find((pe) => pe.path === "/tickets/find")), s.value.id = Y.id, r.value = await Ft(D(I.value))) : oe || (k(
            a.value.find((pe) => pe.path === t.home && pe.method === "get") || a.value.find((pe) => pe.method === "get")
          ), r.value = await Ft(D(I.value)), m.value = l("تغییر ثبت شد.", "Saved.")));
        } catch (Y) {
          p.value = {
            401: l("دوباره وارد شوید.", "Please sign in again."),
            403: l("اجازه این عملیات را ندارید.", "Access denied."),
            404: l("موردی پیدا نشد.", "Not found."),
            409: l("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
          }[Y.status] || Y.message || l("درخواست انجام نشد.", "Request failed.");
        } finally {
          v.value = !1;
        }
      }
    }
    function Ne(E) {
      s.value.pageNumber = H.value + E, ge();
    }
    function zt(E) {
      u.value = Ce.value[E._idx];
      const Y = _.value.find(
        (oe) => oe.method === "get" && (oe.path.endsWith("/{id}") || oe.path.endsWith("/find"))
      );
      Y && u.value.id && k(Y, u.value);
    }
    const dt = se(
      () => {
        var E, Y, oe;
        return u.value || ((E = r.value) == null ? void 0 : E.ticket) || ((Y = r.value) != null && Y.id || (oe = r.value) != null && oe.code ? r.value : null);
      }
    );
    return (E, Y) => {
      var oe, pe, Te;
      return c(), f("details", {
        ref_key: "root",
        ref: A,
        class: "op",
        id: e.anchor,
        onToggle: Ee($, ["self"])
      }, [
        d("summary", null, [
          G(h(e.title) + " ", 1),
          ie(W) ? V("", !0) : (c(), f("small", mf, h(ie(l)("فقط خواندن", "Read only")), 1))
        ]),
        g.value ? (c(), f(M, { key: 0 }, [
          e.module === "identity" ? (c(), Ue(ff, {
            key: 0,
            t: ie(l)
          }, null, 8, ["t"])) : V("", !0),
          p.value ? (c(), f("p", hf, h(p.value), 1)) : V("", !0),
          m.value ? (c(), f("p", pf, h(m.value), 1)) : V("", !0),
          I.value ? (c(), f(M, { key: 3 }, [
            d("div", gf, [
              d("button", {
                disabled: v.value,
                class: "link",
                onClick: Y[0] || (Y[0] = (ne) => {
                  k(
                    a.value.find((Ve) => Ve.path === e.home && Ve.method === "get") || a.value.find((Ve) => Ve.method === "get")
                  ), ge();
                })
              }, h(ie(l)("بازگشت به فهرست", "Back to list")), 9, bf),
              d("a", {
                href: "/admin/docs/" + e.module
              }, "Scalar ↗", 8, yf)
            ]),
            d("form", {
              onSubmit: Ee(ge, ["prevent"])
            }, [
              d("label", null, [
                G(h(ie(l)("عملیات", "Action")), 1),
                d("select", {
                  value: i.value,
                  disabled: v.value,
                  onChange: Y[1] || (Y[1] = (ne) => k(a.value.find((Ve) => Ve.key === ne.target.value)))
                }, [
                  (c(!0), f(M, null, ee(a.value, (ne) => (c(), f("option", {
                    key: ne.key,
                    value: ne.key
                  }, h(ne.title), 9, wf))), 128))
                ], 40, kf)
              ]),
              (c(), f("fieldset", {
                key: i.value,
                disabled: v.value,
                class: "op-fields"
              }, [
                (c(!0), f(M, null, ee(I.value.params, (ne) => (c(), Ue(qn, {
                  key: ne.name,
                  schema: ne.schema,
                  doc: n.value,
                  field: ne.name,
                  modelValue: s.value[ne.name],
                  "onUpdate:modelValue": (Ve) => s.value[ne.name] = Ve,
                  required: ne.required,
                  path: I.value.path,
                  t: ie(l)
                }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                (c(!0), f(M, null, ee(I.value.schema.properties, (ne, Ve) => {
                  var b;
                  return c(), Ue(qn, {
                    key: "b" + Ve,
                    schema: ne,
                    doc: n.value,
                    field: Ve,
                    modelValue: o.value[Ve],
                    "onUpdate:modelValue": (w) => o.value[Ve] = w,
                    required: (b = I.value.schema.required) == null ? void 0 : b.includes(Ve),
                    path: I.value.path,
                    t: ie(l)
                  }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]);
                }), 128)),
                I.value.schema.type === "array" ? (c(), Ue(qn, {
                  key: 0,
                  schema: I.value.schema,
                  doc: n.value,
                  field: "items",
                  modelValue: o.value,
                  "onUpdate:modelValue": Y[2] || (Y[2] = (ne) => o.value = ne),
                  path: I.value.path,
                  t: ie(l)
                }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : V("", !0),
                I.value.binary || I.value.path === "/tickets/reply" ? (c(), f("label", $f, [
                  G(h(ie(l)("پیوست خصوصی", "Private attachment")), 1),
                  d("input", {
                    type: "file",
                    required: I.value.binary,
                    onChange: Y[3] || (Y[3] = (ne) => y.value = ne.target.files[0])
                  }, null, 40, Sf)
                ])) : V("", !0)
              ], 8, Cf)),
              I.value.method !== "get" ? (c(), f("small", xf, h(ie(l)(
                "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                "Amounts in IRR. Review before submitting."
              )), 1)) : V("", !0),
              d("button", { disabled: v.value }, h(v.value ? ie(l)("در حال اجرا…", "Working…") : I.value.title), 9, Tf)
            ], 32),
            Ce.value ? (c(), f(M, { key: 0 }, [
              U.value.length ? (c(), Ue(Pd, {
                key: i.value + H.value,
                title: e.title,
                columns: U.value,
                rows: xe.value,
                "row-key": "_idx",
                views: ["table", "cards", "list"],
                features: { actions: !0, filters: !0 },
                locale: ie(l)("fa", "en")
              }, {
                actions: De(({ row: ne }) => [
                  d("button", {
                    type: "button",
                    class: "link",
                    disabled: v.value,
                    "aria-label": ie(l)("جزئیات", "Details"),
                    onClick: (Ve) => zt(ne)
                  }, " ••• ", 8, Pf)
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "locale"])) : (c(), f("p", Vf, h(ie(l)("هنوز رکوردی وجود ندارد.", "No records yet.")), 1)),
              F.value ? (c(), f("div", Of, [
                d("button", {
                  disabled: v.value || H.value <= 1,
                  onClick: Y[4] || (Y[4] = (ne) => Ne(-1))
                }, h(ie(l)("قبلی", "Previous")), 9, Af),
                G(h(H.value), 1),
                d("button", {
                  disabled: v.value || !C.value,
                  onClick: Y[5] || (Y[5] = (ne) => Ne(1))
                }, h(ie(l)("بعدی", "Next")), 9, If)
              ])) : V("", !0)
            ], 64)) : V("", !0),
            ae.value.length ? (c(), f("div", Uf, [
              (c(!0), f(M, null, ee(ae.value, (ne) => (c(), f("button", {
                class: "link",
                onClick: (Ve) => le(ne)
              }, h(ne[4]), 9, Ef))), 256))
            ])) : V("", !0),
            (oe = r.value) != null && oe.token || (pe = r.value) != null && pe.activationKey ? (c(), f("p", Mf, h(ie(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : V("", !0),
            u.value || !Ce.value && r.value ? (c(), Ue(Wd, {
              key: 3,
              value: u.value || r.value,
              t: ie(l)
            }, null, 8, ["value", "t"])) : V("", !0),
            (Te = r.value) != null && Te.ticket ? (c(!0), f(M, { key: 4 }, ee(r.value.messages, (ne) => {
              var Ve;
              return c(), f(M, null, [
                (Ve = ne.attachment) != null && Ve.startsWith("media:") ? (c(), f("a", {
                  key: 0,
                  href: N.value + "/tickets/download?id=" + encodeURIComponent(r.value.ticket.id) + "&file=" + encodeURIComponent(ne.attachment.slice(6)),
                  download: ""
                }, h(ie(l)("دریافت پیوست", "Download attachment")) + " · " + h(ne.authorName), 9, _f)) : V("", !0)
              ], 64);
            }), 256)) : V("", !0),
            dt.value ? (c(), f("div", Rf, [
              (c(!0), f(M, null, ee(_.value, (ne) => (c(), f("button", {
                key: ne.key,
                disabled: v.value,
                onClick: (Ve) => k(ne, dt.value)
              }, h(ne.title), 9, jf))), 128))
            ])) : V("", !0)
          ], 64)) : V("", !0)
        ], 64)) : V("", !0)
      ], 40, vf);
    };
  }
};
function et(e, t, l, n, a) {
  return (i) => () => Z(Nf, { module: e, anchor: t, title: i(l, n), home: a, t: i });
}
const Df = et("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), Ff = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Df
}, Symbol.toStringTag, { value: "Module" })), Lf = et("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), Bf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Lf
}, Symbol.toStringTag, { value: "Module" })), qf = { class: "ck-choice" }, zf = ["value"], Hf = ["indeterminate", "role"], Zl = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = jt(e, "modelValue");
    return (l, n) => (c(), f("label", qf, [
      e.kind === "radio" ? fe((c(), f("input", rl({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": n[0] || (n[0] = (a) => t.value = a),
        value: e.option
      }, l.$attrs), null, 16, zf)), [
        [As, t.value]
      ]) : fe((c(), f("input", rl({
        key: 1,
        type: "checkbox",
        indeterminate: e.mixed,
        "onUpdate:modelValue": n[1] || (n[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, Hf)), [
        [cl, t.value]
      ]),
      lt(l.$slots, "default")
    ]));
  }
}), Kf = { class: "library" }, Wf = { class: "media-space" }, Jf = ["max", "value", "aria-label"], Gf = ["accept"], Xf = ["disabled"], Yf = { value: "" }, Zf = ["disabled"], Qf = {
  key: 0,
  role: "alert"
}, ev = { role: "status" }, tv = { class: "media-cards" }, lv = ["onClick"], nv = ["src", "alt"], av = { key: 1 }, iv = { key: 1 }, sv = {
  key: 2,
  class: "pair"
}, ov = ["disabled"], rv = ["disabled"], uv = ["src", "alt"], cv = ["href"], dv = {
  key: 1,
  role: "alert"
}, fv = ["disabled"], vv = ["disabled"], Ds = /* @__PURE__ */ Mt({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, n = T([]), a = T([]), i = T(0), s = T(0), o = T(0), r = T(0), u = T(""), v = T(""), p = T(!1), m = T(!1), g = T(""), y = T(""), x = T(!1), A = T(), j = T(), te = T(""), W = T(!!e.picker), I = (U) => "/media/library/" + U;
    function ae(U) {
      return Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        U >= 1073741824 ? U / 1073741824 : U >= 1048576 ? U / 1048576 : U / 1024
      ) + (U >= 1073741824 ? " GiB" : U >= 1048576 ? " MiB" : " KiB");
    }
    async function ue(U, N = "GET", _) {
      const H = await fetch("/api/v1/media" + U, {
        method: N,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": _ instanceof File ? "application/octet-stream" : "application/json"
        },
        body: _,
        cache: "no-store"
      });
      if (!H.ok) throw H.status;
      if (H.status !== 204) return H.json();
    }
    async function le(U) {
      if (!m.value) {
        m.value = !0, g.value = "", y.value = "";
        try {
          await U();
        } catch (N) {
          const _ = {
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
          g.value = _[Number(N)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          m.value = !1;
        }
      }
    }
    async function be(U = 0) {
      const N = await ue(
        "?" + new URLSearchParams({
          q: u.value,
          folder: v.value,
          unused: p.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(U)
        })
      );
      n.value = N.files, a.value = N.folders, i.value = N.used, s.value = N.quota, o.value = N.total, r.value = U;
    }
    Rt(() => le(() => be()));
    function ye() {
      var N, _;
      const U = (_ = (N = j.value) == null ? void 0 : N.files) == null ? void 0 : _[0];
      U && le(async () => {
        const H = await ue(
          "?" + new URLSearchParams({
            name: U.name,
            imageOnly: String(!!e.picker),
            public: String(W.value),
            folder: te.value
          }),
          "POST",
          U
        );
        u.value = "", v.value = "", p.value = !1, j.value.value = "", await be(), y.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + H.name, e.picker && H.thumbnail && l("pick", H.id);
      });
    }
    function Ce(U) {
      g.value = "", A.value = { ...U }, x.value = !0;
    }
    function xe(U = !1) {
      const N = A.value;
      U && !confirm(e.t("فایل حذف شود؟ ", "Delete file? ") + N.name) || le(async () => {
        await ue(
          "/" + N.id,
          U ? "DELETE" : "PUT",
          JSON.stringify({
            name: N.name,
            folder: N.folder,
            public: N.public,
            alt: N.alt,
            revision: N.revision
          })
        ), x.value = !1, await be(), y.value = e.t("انجام شد.", "Done.");
      });
    }
    return (U, N) => (c(), f("div", Kf, [
      d("div", Wf, [
        d("strong", null, h(e.t("فضای مصرف‌شده", "Storage used")), 1),
        d("bdi", null, h(ae(i.value)) + " / " + h(ae(s.value)), 1),
        d("progress", {
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 8, Jf)
      ]),
      d("form", {
        class: "media-tools",
        onSubmit: Ee(ye, ["prevent"])
      }, [
        d("label", null, [
          G(h(e.t("فایل", "File")), 1),
          d("input", {
            ref_key: "input",
            ref: j,
            type: "file",
            required: "",
            accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0
          }, null, 8, Gf)
        ]),
        re(at, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: te.value,
          "onUpdate:modelValue": N[0] || (N[0] = (_) => te.value = _),
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? V("", !0) : (c(), Ue(Zl, {
          key: 0,
          kind: "switch",
          modelValue: W.value,
          "onUpdate:modelValue": N[1] || (N[1] = (_) => W.value = _)
        }, {
          default: De(() => [
            G(h(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        d("button", { disabled: m.value }, h(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, Xf)
      ], 32),
      d("small", null, h(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      d("form", {
        class: "media-tools",
        onSubmit: N[5] || (N[5] = Ee((_) => le(() => be()), ["prevent"]))
      }, [
        re(at, {
          modelValue: u.value,
          "onUpdate:modelValue": N[2] || (N[2] = (_) => u.value = _),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        d("label", null, [
          G(h(e.t("پوشه", "Folder")), 1),
          fe(d("select", {
            "onUpdate:modelValue": N[3] || (N[3] = (_) => v.value = _)
          }, [
            d("option", Yf, h(e.t("همه", "All")), 1),
            (c(!0), f(M, null, ee(a.value, (_) => (c(), f("option", { key: _ }, h(_), 1))), 128))
          ], 512), [
            [Le, v.value]
          ])
        ]),
        re(Zl, {
          modelValue: p.value,
          "onUpdate:modelValue": N[4] || (N[4] = (_) => p.value = _)
        }, {
          default: De(() => [
            G(h(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        d("button", { disabled: m.value }, h(e.t("جست‌وجو در رسانه", "Find media")), 9, Zf)
      ], 32),
      g.value && !x.value ? (c(), f("p", Qf, h(g.value), 1)) : V("", !0),
      d("p", ev, h(m.value ? e.t("در حال پردازش…", "Working…") : y.value), 1),
      d("div", tv, [
        (c(!0), f(M, null, ee(n.value, (_) => (c(), f("button", {
          key: _.id,
          type: "button",
          class: "asset",
          onClick: (H) => e.picker ? l("pick", _.id) : Ce(_)
        }, [
          _.thumbnail ? (c(), f("img", {
            key: 0,
            src: I(_.id) + "?thumb=1",
            alt: _.alt,
            loading: "lazy"
          }, null, 8, nv)) : (c(), f("bdi", av, h(_.mime), 1)),
          N[15] || (N[15] = G()),
          d("bdi", null, h(_.name), 1),
          d("small", null, h(_.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + h(ae(_.size + _.thumbnail)) + " · " + h(_.references) + " " + h(e.t("ارجاع", "links")), 1)
        ], 8, lv))), 128))
      ]),
      !o.value && !m.value ? (c(), f("p", iv, h(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : V("", !0),
      o.value > 30 ? (c(), f("div", sv, [
        d("button", {
          type: "button",
          disabled: !r.value,
          onClick: N[6] || (N[6] = (_) => le(() => be(r.value - 30)))
        }, h(e.t("قبلی", "Previous")), 9, ov),
        d("button", {
          type: "button",
          disabled: r.value + 30 >= o.value,
          onClick: N[7] || (N[7] = (_) => le(() => be(r.value + 30)))
        }, h(e.t("بعدی", "Next")), 9, rv)
      ])) : V("", !0),
      re(Vn, {
        modelValue: x.value,
        "onUpdate:modelValue": N[14] || (N[14] = (_) => x.value = _),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: De(() => [
          A.value ? (c(), f("form", {
            key: 0,
            onSubmit: N[13] || (N[13] = Ee((_) => xe(), ["prevent"]))
          }, [
            d("bdi", null, h(A.value.id), 1),
            A.value.thumbnail ? (c(), f("img", {
              key: 0,
              src: I(A.value.id) + "?thumb=1",
              alt: A.value.alt
            }, null, 8, uv)) : V("", !0),
            re(at, {
              required: "",
              modelValue: A.value.name,
              "onUpdate:modelValue": N[8] || (N[8] = (_) => A.value.name = _),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            re(at, {
              modelValue: A.value.folder,
              "onUpdate:modelValue": N[9] || (N[9] = (_) => A.value.folder = _),
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            re(at, {
              modelValue: A.value.alt,
              "onUpdate:modelValue": N[10] || (N[10] = (_) => A.value.alt = _),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            re(Zl, {
              modelValue: A.value.public,
              "onUpdate:modelValue": N[11] || (N[11] = (_) => A.value.public = _),
              disabled: !!A.value.references
            }, {
              default: De(() => [
                G(h(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            d("a", {
              href: I(A.value.id) + "?download=1"
            }, h(e.t("دریافت فایل", "Download")), 9, cv),
            g.value ? (c(), f("p", dv, h(g.value), 1)) : V("", !0),
            d("button", { disabled: m.value }, h(e.t("ذخیرهٔ فایل", "Save file")), 9, fv),
            d("button", {
              class: "link",
              type: "button",
              disabled: m.value || !!A.value.references,
              onClick: N[12] || (N[12] = (_) => xe(!0))
            }, h(e.t("حذف فایل", "Delete file")), 9, vv)
          ], 32)) : V("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), dn = /* @__PURE__ */ Mt({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = T(!1), n = t, a = document.body.dataset.media !== "false";
    return (i, s) => a ? (c(), f(M, { key: 0 }, [
      d("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => l.value = !0)
      }, h(e.label), 1),
      (c(), Ue(Ro, { to: "body" }, [
        re(Vn, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: De(() => [
            l.value ? (c(), Ue(Ds, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: s[1] || (s[1] = (o) => {
                n("pick", o), l.value = !1;
              })
            }, null, 8, ["t"])) : V("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64)) : V("", !0);
  }
}), mv = ["id"], hv = ["aria-pressed", "onClick"], pv = { class: "pub-grid" }, gv = ["placeholder", "aria-label"], bv = { class: "pub-line" }, yv = { key: 0 }, kv = ["onClick", "aria-pressed"], wv = ["value"], Cv = { key: 0 }, $v = { key: 0 }, Sv = { key: 2 }, xv = { value: "" }, Tv = ["value"], Pv = { class: "pub-line" }, Vv = ["aria-label"], Ov = ["value"], Av = {
  key: 0,
  class: "pub-check"
}, Iv = ["onUpdate:modelValue"], Uv = ["value"], Ev = { class: "pub-line" }, Mv = ["src"], _v = ["onClick"], Rv = { key: 6 }, jv = { class: "pub-line" }, Nv = ["onUpdate:modelValue", "aria-label"], Dv = { class: "pub-check" }, Fv = ["disabled"], Lv = ["href"], Bv = ["disabled"], qv = {
  role: "status",
  "aria-live": "polite"
}, Fs = /* @__PURE__ */ Mt({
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
    }, i = T([]), s = T([]), o = T([]), r = T([]), u = T({}), v = T("page"), p = T("header"), m = T(!1), g = T(""), y = T(""), x = T(""), A = T(""), j = T({}), te = T({}), W = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function I(C) {
      const k = C ? { ...C } : t ? {
        location: p.value,
        kind: "link",
        target: "",
        auto: !1,
        icon: ""
      } : {
        kind: v.value,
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
        ...k
      }, A.value = (k.tags || []).join("، ");
      for (const $ of Object.keys(W)) {
        const D = k[$] ? new Date(k[$]) : null, ge = D ? new Date(D.getTime() - D.getTimezoneOffset() * 6e4).toISOString() : "";
        j.value[$] = ge.slice(0, 10), te.value[$] = ge.slice(11, 16) || "00:00";
      }
    }
    I();
    async function ae(C, k = "GET", $) {
      const D = await fetch(C, {
        method: k,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: $ ? JSON.stringify($) : void 0
      });
      if (!D.ok)
        throw new Error(
          D.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : D.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return D.status === 204 ? null : D.json();
    }
    async function ue(C) {
      if (!m.value) {
        m.value = !0, g.value = "";
        try {
          await C();
        } catch (k) {
          g.value = k.message;
        } finally {
          m.value = !1;
        }
      }
    }
    async function le() {
      const [C, k, $] = await Promise.all([
        ae(l),
        ae("/api/v1/catalog/taxonomy"),
        t ? ae("/api/v1/content") : null
      ]);
      i.value = C, o.value = k.terms, s.value = $ || C, await be();
    }
    async function be() {
      const C = await ae(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(x.value)
      ), k = r.value.filter(
        ($) => {
          var D;
          return u.value.target === $.id || ((D = u.value.products) == null ? void 0 : D.includes($.id));
        }
      );
      r.value = [
        ...new Map([...k, ...C].map(($) => [$.id, $])).values()
      ];
    }
    function ye(C) {
      t ? p.value = C : v.value = C, y.value = "", g.value = "", I();
    }
    const Ce = se(
      () => i.value.filter(
        (C) => t ? C.location === p.value : C.kind === v.value
      )
    );
    function xe(C, k) {
      const $ = [C.title || C.name];
      let D = C.parent;
      for (; D && $.length < 10; ) {
        const ge = k.find((Ne) => Ne.id === D);
        if (!ge) break;
        $.unshift(ge.title || ge.name), D = ge.parent;
      }
      return $.join(" / ");
    }
    const U = se(
      () => (t ? Ce.value : i.value.filter((C) => C.kind === "category")).filter(
        (C) => C.id !== u.value.id
      )
    ), N = se(
      () => Ce.value.filter((C) => C.title.includes(y.value)).map((C) => ({ ...C, label: xe(C, t ? Ce.value : i.value) })).sort((C, k) => C.label.localeCompare(k.label))
    );
    function _(C) {
      const k = C === "product" ? r.value : C === "brand" || C === "category" ? o.value.filter((D) => D.kind === C) : s.value.filter(
        (D) => D.kind === (C === "topic" ? "category" : C)
      ), $ = k.map((D) => ({ value: D.id, label: xe(D, k) }));
      if (C === "product")
        for (const D of t ? [u.value.target] : u.value.products || [])
          D && !$.some((ge) => ge.value === D) && $.push({
            value: D,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + D.slice(0, 8)
          });
      return $;
    }
    function H(C = !1) {
      if (!C && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        g.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const k = { ...u.value };
      delete k.label, !(C && !confirm(e.t("این مورد حذف شود؟", "Delete this entry?"))) && ue(async () => {
        if (!t) {
          k.tags = A.value.split(/[,،]/).map(($) => $.trim()).filter(Boolean);
          for (const $ of Object.keys(W))
            k[$] = j.value[$] ? (/* @__PURE__ */ new Date(
              j.value[$] + "T" + (te.value[$] || "00:00")
            )).toISOString() : null;
        }
        await ae(
          l + (k.id ? "/" + k.id : ""),
          C ? "DELETE" : k.id ? "PUT" : "POST",
          C ? { revision: k.revision } : k
        ), I(), await le(), g.value = C ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function F(C) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[C.kind] + "/" + encodeURIComponent(C.slug);
    }
    return (C, k) => (c(), f("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: k[25] || (k[25] = Ee(($) => $.target.open && ue(le), ["self"]))
    }, [
      d("summary", null, h(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      d("nav", null, [
        (c(!0), f(M, null, ee(t ? a : n, ($, D) => (c(), f("button", {
          "aria-pressed": D === (t ? p.value : v.value),
          onClick: (ge) => ye(String(D))
        }, h($), 9, hv))), 256))
      ]),
      d("div", pv, [
        d("div", null, [
          fe(d("input", {
            type: "search",
            "onUpdate:modelValue": k[0] || (k[0] = ($) => y.value = $),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, gv), [
            [Me, y.value]
          ]),
          d("div", bv, [
            d("button", {
              class: "link",
              onClick: k[1] || (k[1] = ($) => I())
            }, h(e.t("＋ مورد جدید", "New entry")), 1),
            d("button", {
              class: "link",
              onClick: k[2] || (k[2] = ($) => ue(le))
            }, h(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !N.value.length && !m.value ? (c(), f("p", yv, h(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : V("", !0),
          d("ul", null, [
            (c(!0), f(M, null, ee(N.value, ($) => (c(), f("li", {
              key: $.id
            }, [
              d("button", {
                type: "button",
                class: "link",
                onClick: (D) => I($),
                "aria-pressed": u.value.id === $.id
              }, [
                d("bdi", null, h($.label), 1),
                d("small", null, h($.published ? $.start && Date.parse($.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : $.end && Date.parse($.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, kv)
            ]))), 128))
          ])
        ]),
        (c(), f("form", {
          onSubmit: k[24] || (k[24] = Ee(($) => H(), ["prevent"])),
          key: u.value.id || v.value + p.value
        }, [
          d("label", null, [
            G(h(e.t("عنوان", "Title")), 1),
            fe(d("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": k[3] || (k[3] = ($) => u.value.title = $),
              dir: "auto"
            }, null, 512), [
              [Me, u.value.title]
            ])
          ]),
          t ? (c(), f(M, { key: 0 }, [
            d("label", null, [
              G(h(e.t("نوع مقصد", "Destination type")), 1),
              fe(d("select", {
                name: "destination",
                "onUpdate:modelValue": k[4] || (k[4] = ($) => u.value.kind = $),
                onChange: k[5] || (k[5] = ($) => {
                  u.value.target = "", u.value.auto = !1;
                })
              }, [
                (c(), f(M, null, ee(n, ($, D) => d("option", { value: D }, h($), 9, wv)), 64))
              ], 544), [
                [Le, u.value.kind]
              ])
            ]),
            u.value.kind === "link" ? (c(), f("label", Cv, [
              G(h(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              fe(d("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": k[6] || (k[6] = ($) => u.value.target = $),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [Me, u.value.target]
              ])
            ])) : V("", !0)
          ], 64)) : (c(), f(M, { key: 1 }, [
            d("label", null, [
              G(h(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              fe(d("input", {
                name: "slug",
                "onUpdate:modelValue": k[7] || (k[7] = ($) => u.value.slug = $),
                dir: "auto"
              }, null, 512), [
                [Me, u.value.slug]
              ])
            ]),
            v.value === "banner" ? (c(), f("label", $v, [
              G(h(e.t("پیوند بنر", "Banner URL")), 1),
              fe(d("input", {
                dir: "ltr",
                "onUpdate:modelValue": k[8] || (k[8] = ($) => u.value.link = $)
              }, null, 512), [
                [Me, u.value.link]
              ])
            ])) : (c(), f(M, { key: 1 }, [
              d("label", null, [
                G(h(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                fe(d("textarea", {
                  "onUpdate:modelValue": k[9] || (k[9] = ($) => u.value.summary = $),
                  rows: "2"
                }, null, 512), [
                  [Me, u.value.summary]
                ])
              ]),
              d("label", null, [
                G(h(e.t("متن", "Body")), 1),
                fe(d("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": k[10] || (k[10] = ($) => u.value.body = $),
                  rows: "6"
                }, null, 512), [
                  [Me, u.value.body]
                ])
              ])
            ], 64)),
            v.value === "article" ? (c(), f(M, { key: 2 }, [
              d("label", null, [
                G(h(e.t("نویسنده", "Author")), 1),
                fe(d("input", {
                  "onUpdate:modelValue": k[11] || (k[11] = ($) => u.value.author = $)
                }, null, 512), [
                  [Me, u.value.author]
                ])
              ]),
              d("label", null, [
                G(h(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                fe(d("input", {
                  "onUpdate:modelValue": k[12] || (k[12] = ($) => A.value = $)
                }, null, 512), [
                  [Me, A.value]
                ])
              ])
            ], 64)) : V("", !0)
          ], 64)),
          t || v.value === "category" || v.value === "article" ? (c(), f("label", Sv, [
            G(h(t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic")), 1),
            fe(d("select", {
              name: "parent",
              "onUpdate:modelValue": k[13] || (k[13] = ($) => u.value.parent = $)
            }, [
              d("option", xv, h(e.t("ریشه", "Root")), 1),
              (c(!0), f(M, null, ee(U.value, ($) => (c(), f("option", {
                value: $.id
              }, h(xe($, U.value)), 9, Tv))), 256))
            ], 512), [
              [Le, u.value.parent]
            ])
          ])) : V("", !0),
          (t ? u.value.kind === "product" : ["collection", "article", "page"].includes(v.value)) ? (c(), f(M, { key: 3 }, [
            d("div", Pv, [
              fe(d("input", {
                "onUpdate:modelValue": k[14] || (k[14] = ($) => x.value = $),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: k[15] || (k[15] = Yt(Ee(($) => ue(be), ["prevent"]), ["enter"]))
              }, null, 40, Vv), [
                [Me, x.value]
              ]),
              d("button", {
                type: "button",
                class: "link",
                onClick: k[16] || (k[16] = ($) => ue(be))
              }, h(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? V("", !0) : (c(), Ue(_s, {
              key: 0,
              modelValue: u.value.products,
              "onUpdate:modelValue": k[17] || (k[17] = ($) => u.value.products = $),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: _("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : V("", !0),
          t && !["group", "link"].includes(u.value.kind) ? (c(), f(M, { key: 4 }, [
            d("label", null, [
              G(h(e.t("مقصد", "Destination")), 1),
              fe(d("select", {
                required: "",
                "onUpdate:modelValue": k[18] || (k[18] = ($) => u.value.target = $),
                name: "target"
              }, [
                k[26] || (k[26] = d("option", { value: "" }, "—", -1)),
                (c(!0), f(M, null, ee(_(u.value.kind), ($) => (c(), f("option", {
                  value: $.value
                }, h($.label), 9, Ov))), 256))
              ], 512), [
                [Le, u.value.target]
              ])
            ]),
            ["topic", "category"].includes(u.value.kind) ? (c(), f("label", Av, [
              fe(d("input", {
                type: "checkbox",
                "onUpdate:modelValue": k[19] || (k[19] = ($) => u.value.auto = $)
              }, null, 512), [
                [cl, u.value.auto]
              ]),
              G(h(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : V("", !0)
          ], 64)) : V("", !0),
          !t && v.value === "collection" ? (c(), f(M, { key: 5 }, [
            (c(), f(M, null, ee(["category", "brand"], ($) => d("label", null, [
              G(h($ === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              fe(d("select", {
                "onUpdate:modelValue": (D) => u.value[$] = D
              }, [
                k[27] || (k[27] = d("option", { value: "" }, "—", -1)),
                (c(!0), f(M, null, ee(_($), (D) => (c(), f("option", {
                  value: D.value
                }, h(D.label), 9, Uv))), 256))
              ], 8, Iv), [
                [Le, u.value[$]]
              ])
            ])), 64)),
            d("label", null, [
              G(h(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              fe(d("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": k[20] || (k[20] = ($) => u.value.maxPrice = $)
              }, null, 512), [
                [
                  Me,
                  u.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : V("", !0),
          (c(!0), f(M, null, ee(t ? ["image", "icon"] : v.value === "banner" ? ["image", "mobile"] : ["image"], ($) => (c(), f("div", Ev, [
            u.value[$] ? (c(), f("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + u.value[$] + "?thumb=1",
              alt: ""
            }, null, 8, Mv)) : V("", !0),
            re(dn, {
              t: e.t,
              label: $ === "icon" ? e.t("انتخاب آیکون", "Pick icon") : $ === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (D) => u.value[$] = D
            }, null, 8, ["t", "label", "onPick"]),
            u.value[$] ? (c(), f("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (D) => u.value[$] = ""
            }, h(e.t("برداشتن", "Remove")), 9, _v)) : V("", !0)
          ]))), 256)),
          d("label", null, [
            G(h(e.t("ترتیب", "Position")), 1),
            fe(d("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": k[21] || (k[21] = ($) => u.value.position = $),
              required: ""
            }, null, 512), [
              [
                Me,
                u.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? V("", !0) : (c(), f("details", Rv, [
            d("summary", null, h(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (c(), f(M, null, ee(W, ($, D) => d("div", jv, [
              re(ia, {
                modelValue: j.value[D],
                "onUpdate:modelValue": (ge) => j.value[D] = ge,
                label: $,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              fe(d("input", {
                type: "time",
                "onUpdate:modelValue": (ge) => te.value[D] = ge,
                "aria-label": $
              }, null, 8, Nv), [
                [Me, te.value[D]]
              ])
            ])), 64))
          ])),
          d("label", Dv, [
            fe(d("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": k[22] || (k[22] = ($) => u.value.published = $)
            }, null, 512), [
              [cl, u.value.published]
            ]),
            G(h(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          d("button", { disabled: m.value }, h(e.t("ذخیره تغییرها", "Save entry")), 9, Fv),
          !t && u.value.id && u.value.published && v.value !== "banner" ? (c(), f("a", {
            key: 7,
            href: F(u.value),
            target: "_blank",
            rel: "noopener"
          }, h(e.t("مشاهده در فروشگاه", "Open storefront")), 9, Lv)) : V("", !0),
          u.value.id ? (c(), f("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: m.value,
            onClick: k[23] || (k[23] = ($) => H(!0))
          }, h(e.t("حذف مورد", "Delete entry")), 9, Bv)) : V("", !0),
          d("p", qv, h(m.value ? e.t("در حال دریافت…", "Loading…") : g.value), 1)
        ], 32))
      ])
    ], 40, mv));
  }
}), zv = (e) => () => Z(Fs, { t: e, module: "content" }), Hv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: zv
}, Symbol.toStringTag, { value: "Module" })), Kv = et("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), Wv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Kv
}, Symbol.toStringTag, { value: "Module" })), Jv = et("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), Gv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Jv
}, Symbol.toStringTag, { value: "Module" })), Xv = et("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), Yv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Xv
}, Symbol.toStringTag, { value: "Module" })), Zv = et("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), Qv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Zv
}, Symbol.toStringTag, { value: "Module" })), em = (e) => {
  const t = T(!1);
  return () => Z("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    Z("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? Z(Ds, { t: e }) : null
  ]);
}, tm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: em
}, Symbol.toStringTag, { value: "Module" })), lm = et("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), nm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: lm
}, Symbol.toStringTag, { value: "Module" })), am = ["disabled"], im = { value: "" }, sm = ["value"], om = { key: 0 }, rm = ["disabled"], um = { value: "" }, cm = ["value"], dm = { key: 1 }, fm = ["disabled"], vm = ["disabled"], mm = { role: "status" }, hm = /* @__PURE__ */ Mt({
  __name: "Locations",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = T(!1), l = T([]), n = T([]), a = T([]), i = T(""), s = T(""), o = T(""), r = T("");
    async function u(p, m) {
      const g = await fetch("/v1/api/" + p, {
        method: m ? "POST" : "GET",
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: m ? JSON.stringify(m) : void 0
      });
      if (!g.ok) throw Error();
      return g.json();
    }
    async function v(p = !1) {
      if (!t.value) {
        t.value = !0, r.value = "";
        try {
          if (p) {
            const m = o.value.trim();
            if (!m) throw Error();
            const g = { name: m, countryId: i.value };
            i.value ? s.value ? await u("City", { ...g, provinceId: s.value }) : s.value = (await u("Province", g)).id : i.value = (await u("Country", { name: m })).id, o.value = "";
          }
          l.value = await u("Country"), n.value = i.value ? await u("Province/ByCountry/" + i.value) : [], a.value = s.value ? await u("City/ByProvince/" + s.value) : [];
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
    return (p, m) => (c(), f("details", {
      id: "locations",
      class: "tax",
      onToggle: m[6] || (m[6] = (g) => g.target.open && v())
    }, [
      d("summary", null, h(e.t("کشور، استان و شهر", "Address locations")), 1),
      d("form", {
        onSubmit: m[5] || (m[5] = Ee((g) => v(!0), ["prevent"]))
      }, [
        d("label", null, [
          G(h(e.t("کشور", "Country")), 1),
          fe(d("select", {
            disabled: t.value,
            "onUpdate:modelValue": m[0] || (m[0] = (g) => i.value = g),
            onChange: m[1] || (m[1] = (g) => {
              s.value = "", v();
            })
          }, [
            d("option", im, h(e.t("کشور جدید", "New country")), 1),
            (c(!0), f(M, null, ee(l.value, (g) => (c(), f("option", {
              key: g.id,
              value: g.id
            }, h(g.name), 9, sm))), 128))
          ], 40, am), [
            [Le, i.value]
          ])
        ]),
        i.value ? (c(), f("label", om, [
          G(h(e.t("استان", "Province")), 1),
          fe(d("select", {
            disabled: t.value,
            "onUpdate:modelValue": m[2] || (m[2] = (g) => s.value = g),
            onChange: m[3] || (m[3] = (g) => v())
          }, [
            d("option", um, h(e.t("استان جدید", "New province")), 1),
            (c(!0), f(M, null, ee(n.value, (g) => (c(), f("option", {
              key: g.id,
              value: g.id
            }, h(g.name), 9, cm))), 128))
          ], 40, rm), [
            [Le, s.value]
          ])
        ])) : V("", !0),
        a.value.length ? (c(), f("p", dm, h(a.value.map((g) => g.name).join("، ")), 1)) : V("", !0),
        d("label", null, [
          G(h(s.value ? e.t("نام شهر", "City name") : i.value ? e.t("نام استان", "Province name") : e.t("نام کشور", "Country name")), 1),
          fe(d("input", {
            required: "",
            maxlength: "100",
            "onUpdate:modelValue": m[4] || (m[4] = (g) => o.value = g),
            disabled: t.value
          }, null, 8, fm), [
            [Me, o.value]
          ])
        ]),
        d("button", { disabled: t.value }, h(e.t("ثبت موقعیت", "Save location")), 9, vm),
        d("p", mm, h(r.value), 1)
      ], 32)
    ], 32));
  }
}), pm = (e) => () => Z(hm, { t: e }), gm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: pm
}, Symbol.toStringTag, { value: "Module" })), bm = et("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), ym = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: bm
}, Symbol.toStringTag, { value: "Module" })), km = (e) => () => Z(Fs, { t: e, module: "navigation" }), wm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: km
}, Symbol.toStringTag, { value: "Module" })), Cm = et("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), $m = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Cm
}, Symbol.toStringTag, { value: "Module" })), Sm = et("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), xm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Sm
}, Symbol.toStringTag, { value: "Module" })), Tm = et("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), Pm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Tm
}, Symbol.toStringTag, { value: "Module" }));
function Vm(e) {
  const t = T(), l = T([]), n = T([]), a = T(""), i = T(), s = T(""), o = T(!1);
  async function r() {
    const p = await fetch("/api/v1/catalog/variants");
    if (!p.ok) throw Error();
    const m = await p.json();
    l.value = m.rows, n.value = m.units;
  }
  r().catch(() => s.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function u(p) {
    p.preventDefault();
    const m = i.value;
    if (!m || o.value) return;
    const g = new FormData(p.target), y = (A) => g.get(A) === "" ? null : Number(g.get(A)), x = {
      Media: t.value,
      Revision: m.revision,
      Code: g.get("code"),
      Barcode: g.get("barcode") || null,
      IsActive: g.has("active"),
      IsSellable: g.has("sellable"),
      Price: y("price"),
      Stock: y("stock"),
      TaxRate: y("tax"),
      DutyRate: y("duty"),
      PrimaryUnitId: g.get("primary") || null,
      SecondaryUnitId: g.get("secondary") || null,
      UnitsRatio: y("ratio"),
      ConsumerFee: m.item.consumerFee,
      Weight: m.item.weight,
      Volume: m.item.volume
    };
    o.value = !0;
    try {
      const A = await fetch("/api/v1/catalog/variants/" + m.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(x) });
      if (A.status === 409) {
        s.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!A.ok) throw Error();
      await r(), i.value = void 0, s.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      s.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      o.value = !1;
    }
  }
  function v(p) {
    var A;
    const m = p.item, g = (j, te, W, I = "number", ae = {}) => Z("label", [j, Z("input", { type: I, name: te, value: W, dir: "ltr", min: 0, step: "any", ...ae })]), y = (j, te, W) => Z("label", [j, Z("select", { name: te, value: (W == null ? void 0 : W.id) || "" }, [Z("option", { value: "" }, "—"), ...n.value.map((I) => Z("option", { value: I.id }, I.title))])]), x = (j, te, W) => Z("label", { class: "check" }, [Z("input", { type: "checkbox", name: j, checked: W }), te]);
    return Z("form", { key: m.id, onSubmit: u }, [
      Z("h2", m.title),
      document.body.dataset.media === "false" ? null : Z("div", { class: "gallery" }, (t.value ?? ((A = p.images) == null ? void 0 : A.map((j) => j.url)) ?? []).map((j, te, W) => Z("div", { key: j }, [
        Z("img", { src: j, alt: m.title, width: 72, height: 72 }),
        Z("button", { type: "button", class: "link", disabled: te === 0, onClick: () => t.value = [j, ...W.filter((I) => I !== j)] }, e("تصویر اصلی", "Cover")),
        Z("button", { type: "button", class: "link", onClick: () => t.value = W.filter((I) => I !== j) }, e("برداشتن", "Remove"))
      ]))),
      Z(dn, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (j) => {
        var W;
        const te = t.value ?? ((W = p.images) == null ? void 0 : W.map((I) => I.url)) ?? [];
        t.value = Array.from(/* @__PURE__ */ new Set([...te, "/media/library/" + j]));
      } }),
      Z("div", { class: "pair" }, [g(e("کد کالا", "SKU"), "code", m.code, "text", { required: !0 }), g(e("بارکد", "Barcode"), "barcode", m.barcode, "text")]),
      Z("div", { class: "pair" }, [g(e("قیمت به ریال", "Price in IRR"), "price", p.price, "number", { required: !0, min: 1, step: 1 }), g(e("موجودی", "Stock"), "stock", m.totalInventory, "number", { required: !0, step: 1 })]),
      Z("div", { class: "pair" }, [y(e("واحد اصلی", "Primary unit"), "primary", m.primaryUnit), y(e("واحد دوم", "Secondary unit"), "secondary", m.secondaryUnit)]),
      g(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", m.unitsRatio),
      Z("div", { class: "pair" }, [g(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", m.taxRate), g(e("نرخ عوارض", "Duty rate"), "duty", m.dutyRate)]),
      Z("div", { class: "pair" }, [x("active", e("فعال", "Active"), m.isActive), x("sellable", e("قابل فروش", "Sellable"), m.isSellable)]),
      Z("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      Z("button", { type: "button", class: "link", onClick: () => {
        i.value = void 0, s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => {
    const p = l.value.filter((m) => (m.item.title + " " + m.item.code).toLowerCase().includes(a.value.toLowerCase()));
    return Z("aside", { id: "products" }, [
      Z("h2", e("مدیریت کالاها", "Manage products")),
      s.value ? Z("p", { role: "status" }, s.value) : null,
      i.value ? v(i.value) : Z("div", [
        Z("input", { type: "search", placeholder: e("جست‌وجو در نام و کد", "Search by title or SKU"), value: a.value, onInput: (m) => a.value = m.target.value }),
        Z("p", e("تعداد اقلام", "Items") + " · " + p.length),
        ...p.slice(0, 100).map((m) => Z("button", { key: m.item.id, class: "variant", onClick: () => {
          t.value = void 0, i.value = m, s.value = "";
        } }, [
          Z("strong", m.item.title),
          Z("bdi", m.item.code),
          Z("span", m.item.isActive && m.item.isSellable ? e("موجودی ", "Stock ") + m.item.totalInventory : e("غیرفعال", "Inactive"))
        ])),
        p.length > 100 ? Z("p", e("۱۰۰ نتیجه اول نمایش داده شده. جست‌وجو را دقیق‌تر کنید.", "Showing the first 100 matches. Refine your search.")) : null
      ])
    ]);
  };
}
const Om = "after", Am = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Vm,
  placement: Om
}, Symbol.toStringTag, { value: "Module" })), Im = { id: "ratings" }, Um = ["disabled"], Em = { role: "status" }, Mm = ["disabled", "onClick"], _m = ["disabled", "onClick"], Rm = /* @__PURE__ */ Mt({
  __name: "Ratings",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = T([]), l = T(!1), n = T("");
    async function a(i = "", s = !1) {
      if (!l.value) {
        l.value = !0, n.value = "";
        try {
          const o = "/checkout/api/ratings/pending";
          if (i && !(await fetch(o + "/" + i, {
            method: "PUT",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify({ approve: s })
          })).ok)
            throw Error();
          const r = await fetch(o);
          if (!r.ok) throw Error();
          const u = await r.json();
          t.value = u, t.value.length || (n.value = e.t("امتیازی در صف نیست.", "Queue empty."));
        } catch {
          n.value = e.t("فهرست را دوباره دریافت کنید.", "Please reload.");
        } finally {
          l.value = !1;
        }
      }
    }
    return (i, s) => (c(), f("section", Im, [
      d("h2", null, h(e.t("بررسی امتیازها", "Rating moderation")), 1),
      d("button", {
        disabled: l.value,
        onClick: s[0] || (s[0] = (o) => a())
      }, h(e.t("دریافت امتیازها", "Load pending ratings")), 9, Um),
      d("p", Em, h(n.value), 1),
      (c(!0), f(M, null, ee(t.value, (o, r) => (c(), f("div", {
        key: o.id
      }, [
        d("b", null, [
          G(h(o.kind === "seller" ? e.t("فروشگاه", "Store") : o.kind === "product" ? e.t("کالا", "Product") : o.kind) + " · ", 1),
          d("bdi", null, h(o.key), 1),
          G(" · " + h("★".repeat(o.stars)), 1)
        ]),
        d("button", {
          disabled: l.value,
          onClick: (u) => a(o.id, !0)
        }, h(e.t("انتشار", "Publish")), 9, Mm),
        d("button", {
          disabled: l.value,
          onClick: (u) => a(o.id, !1)
        }, h(e.t("رد", "Decline")), 9, _m)
      ]))), 128))
    ]));
  }
}), jm = (e) => () => Z(Rm, { t: e }), Nm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: jm
}, Symbol.toStringTag, { value: "Module" })), Dm = et("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), Fm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Dm
}, Symbol.toStringTag, { value: "Module" })), Lm = { id: "reviews" }, Bm = ["disabled"], qm = { role: "status" }, zm = {
  dir: "auto",
  style: { "overflow-wrap": "anywhere" }
}, Hm = ["disabled", "onClick"], Km = ["disabled", "onClick"], Wm = /* @__PURE__ */ Mt({
  __name: "Reviews",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = T([]), l = T([]), n = T(!1), a = T("");
    async function i(s = "", o = !1) {
      if (!n.value) {
        n.value = !0, a.value = "";
        try {
          const r = "/checkout/api/moderation";
          if (s && !(await fetch(r + "/" + s, {
            method: "PUT",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify({ approve: o })
          })).ok)
            throw Error();
          const u = await fetch(r);
          if (!u.ok) throw Error();
          const v = await u.json();
          t.value = v.reviews, l.value = v.items, t.value.length || (a.value = e.t("صف بررسی خالی است.", "Queue empty."));
        } catch {
          a.value = e.t("فهرست را دوباره دریافت کنید.", "Please reload.");
        } finally {
          n.value = !1;
        }
      }
    }
    return (s, o) => (c(), f("section", Lm, [
      d("h2", null, h(e.t("بررسی دیدگاه‌ها", "Review moderation")), 1),
      d("button", {
        disabled: n.value,
        onClick: o[0] || (o[0] = (r) => i())
      }, h(e.t("دریافت دیدگاه‌ها", "Load pending reviews")), 9, Bm),
      d("p", qm, h(a.value), 1),
      (c(!0), f(M, null, ee(t.value, (r, u) => {
        var v, p;
        return c(), f("div", {
          key: r.id
        }, [
          d("b", null, h((v = l.value[u]) == null ? void 0 : v.name) + " · " + h((p = l.value[u]) == null ? void 0 : p.code), 1),
          d("p", zm, h(r.text), 1),
          d("button", {
            disabled: n.value,
            onClick: (m) => i(r.id, !0)
          }, h(e.t("انتشار", "Publish")), 9, Hm),
          d("button", {
            disabled: n.value,
            onClick: (m) => i(r.id, !1)
          }, h(e.t("رد", "Decline")), 9, Km)
        ]);
      }), 128))
    ]));
  }
}), Jm = (e) => () => Z(Wm, { t: e }), Gm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Jm
}, Symbol.toStringTag, { value: "Module" })), Xm = et("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), Ym = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Xm
}, Symbol.toStringTag, { value: "Module" })), Zm = ["disabled", "aria-pressed", "onClick"], Qm = {
  key: 0,
  role: "alert"
}, eh = {
  key: 1,
  role: "status"
}, th = ["inert"], lh = ["aria-pressed", "onClick"], nh = { key: 0 }, ah = { value: "" }, ih = ["disabled", "value"], sh = {
  key: 1,
  class: "pair"
}, oh = {
  key: 0,
  class: "tax-asset"
}, rh = {
  key: 1,
  class: "tax-asset"
}, uh = ["value"], ch = { key: 0 }, dh = { key: 1 }, fh = ["aria-pressed", "onClick"], vh = { key: 0 }, mh = ["value"], hh = { key: 0 }, ph = { key: 1 }, gh = ["value"], bh = ["onUpdate:modelValue"], yh = ["value"], kh = ["onUpdate:modelValue", "inputmode"], wh = /* @__PURE__ */ Mt({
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
    ], n = T("category"), a = T([]), i = T([]), s = T(), o = T(""), r = T(!1), u = T(""), v = T(""), p = T(!1), m = T([]), g = T(), y = T(), x = T(""), A = T(""), j = se(() => {
      const H = [];
      function F(C, k) {
        for (const $ of C) {
          const D = k + $.name;
          H.push({ id: $.id, name: D }), F($.children || [], D + " / ");
        }
      }
      return F(i.value, ""), H;
    }), te = se(() => a.value.filter((H) => H.kind === "brand")), W = se(() => a.value.filter((H) => H.kind === "attribute")), I = se(
      () => n.value === "category" ? j.value : n.value === "brand" ? te.value : W.value
    );
    async function ae(H, F = "GET", C) {
      const k = await fetch("/api/v1/catalog/" + H, {
        method: F,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(C),
        cache: "no-store"
      });
      if (!k.ok) throw k.status;
      if (k.status !== 204) return k.json();
    }
    async function ue(H) {
      if (!r.value) {
        r.value = !0, u.value = "", v.value = "";
        try {
          await H();
        } catch (F) {
          v.value = F === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : F === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : F === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          r.value = !1;
        }
      }
    }
    async function le() {
      const H = await ae("taxonomy");
      a.value = H.terms, i.value = H.tree, p.value = !0;
    }
    function be(H = "") {
      var C;
      const F = a.value.find((k) => k.id === H);
      s.value = F ? { ...F, parent: F.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: n.value,
        ...n.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((C = F == null ? void 0 : F.options) == null ? void 0 : C.join(`
`)) || "";
    }
    function ye(H) {
      ue(async () => {
        n.value = H, s.value = void 0, g.value = void 0, y.value = void 0, await le(), H === "group" && await U("");
      });
    }
    function Ce() {
      ue(async () => {
        const H = { ...s.value };
        H.kind === "attribute" && (H.options = H.type === "choice" ? o.value.split(/\r?\n/).map((F) => F.trim()).filter(Boolean) : []), await ae(H.id ? "terms/" + H.id : "terms", H.id ? "PUT" : "POST", H), s.value = void 0, await le(), u.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    function xe() {
      const H = s.value;
      confirm(e.t("حذف شود؟ ", "Delete? ") + H.name) && ue(async () => {
        await ae("terms/" + H.id, "DELETE", { revision: H.revision }), s.value = void 0, await le(), u.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function U(H) {
      const F = await ae(
        "groups?" + (H ? "after=" + H + "&" : "") + "q=" + encodeURIComponent(x.value)
      );
      m.value = F, A.value = H, g.value = void 0, y.value = void 0;
    }
    function N(H) {
      ue(async () => {
        const F = await ae("groups/" + H.id);
        g.value = H, y.value = F;
      });
    }
    function _() {
      ue(async () => {
        const H = y.value, F = Object.fromEntries(
          Object.entries(H.values).filter(([, C]) => C == null ? void 0 : C.trim())
        );
        await ae("groups/" + g.value.id, "PUT", {
          ...H,
          values: F,
          primary: H.categories.length === 1 ? H.categories[0] : H.categories.length ? H.primary : ""
        }), H.revision++, u.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (H, F) => (c(), f("details", {
      id: "taxonomy",
      class: "tax",
      onToggle: F[18] || (F[18] = (C) => {
        C.target.open && !p.value && ye("category");
      })
    }, [
      d("summary", null, h(e.t(
        "مدیریت دسته‌ها، برند و ویژگی‌ها",
        "Manage categories, brands and attributes"
      )), 1),
      d("nav", null, [
        (c(), f(M, null, ee(t, ([C, k]) => d("button", {
          key: C,
          type: "button",
          disabled: r.value,
          "aria-pressed": n.value === C,
          onClick: ($) => ye(C)
        }, h(k), 9, Zm)), 64))
      ]),
      v.value ? (c(), f("p", Qm, h(v.value), 1)) : V("", !0),
      u.value ? (c(), f("p", eh, h(u.value), 1)) : V("", !0),
      p.value ? (c(), f("div", {
        key: 2,
        class: "tax-grid",
        inert: r.value
      }, [
        n.value !== "group" ? (c(), f(M, { key: 0 }, [
          d("div", null, [
            d("button", {
              type: "button",
              onClick: F[0] || (F[0] = (C) => be())
            }, h(e.t("افزودن", "Add")), 1),
            d("ul", null, [
              (c(!0), f(M, null, ee(I.value, (C) => {
                var k;
                return c(), f("li", {
                  key: C.id
                }, [
                  d("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": C.id === ((k = s.value) == null ? void 0 : k.id),
                    onClick: ($) => be(C.id)
                  }, h(C.name), 9, lh)
                ]);
              }), 128))
            ])
          ]),
          s.value ? (c(), f("form", {
            key: s.value.id,
            onSubmit: Ee(Ce, ["prevent"])
          }, [
            re(at, {
              modelValue: s.value.name,
              "onUpdate:modelValue": F[1] || (F[1] = (C) => s.value.name = C),
              label: e.t("نام", "Name"),
              required: "",
              maxlength: "100"
            }, null, 8, ["modelValue", "label"]),
            re(at, {
              modelValue: s.value.slug,
              "onUpdate:modelValue": F[2] || (F[2] = (C) => s.value.slug = C),
              label: e.t("نامک", "Slug"),
              help: e.t(
                "در صورت خالی بودن از نام ساخته می‌شود.",
                "Leave blank to generate from name."
              ),
              maxlength: "120"
            }, null, 8, ["modelValue", "label", "help"]),
            re(at, {
              modelValue: s.value.position,
              "onUpdate:modelValue": F[3] || (F[3] = (C) => s.value.position = C),
              type: "number",
              min: "0",
              max: "1000000",
              required: "",
              label: e.t("ترتیب", "Position")
            }, null, 8, ["modelValue", "label"]),
            n.value === "category" ? (c(), f("label", nh, [
              G(h(e.t("والد", "Parent")), 1),
              fe(d("select", {
                "onUpdate:modelValue": F[4] || (F[4] = (C) => s.value.parent = C)
              }, [
                d("option", ah, h(e.t("ریشه", "Root")), 1),
                (c(!0), f(M, null, ee(j.value, (C) => (c(), f("option", {
                  key: C.id,
                  disabled: C.id === s.value.id,
                  value: C.id
                }, h(C.name), 9, ih))), 128))
              ], 512), [
                [Le, s.value.parent]
              ])
            ])) : V("", !0),
            n.value !== "attribute" ? (c(), f("div", sh, [
              re(at, {
                modelValue: s.value.image,
                "onUpdate:modelValue": F[5] || (F[5] = (C) => s.value.image = C),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("شناسهٔ تصویر", "Image ID")
              }, null, 8, ["modelValue", "label"]),
              re(at, {
                modelValue: s.value.icon,
                "onUpdate:modelValue": F[6] || (F[6] = (C) => s.value.icon = C),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("کلید آیکون", "Icon key")
              }, null, 8, ["modelValue", "label"]),
              re(dn, {
                t: e.t,
                label: e.t("انتخاب تصویر", "Pick image"),
                onPick: F[7] || (F[7] = (C) => {
                  s.value && (s.value.image = C);
                })
              }, null, 8, ["t", "label"]),
              re(dn, {
                t: e.t,
                label: e.t("انتخاب آیکون", "Pick icon"),
                onPick: F[8] || (F[8] = (C) => {
                  s.value && (s.value.icon = C);
                })
              }, null, 8, ["t", "label"]),
              s.value.image ? (c(), f("small", oh, "media/taxonomy/" + h(s.value.image) + ".webp", 1)) : V("", !0),
              s.value.icon ? (c(), f("small", rh, "media/icons/" + h(s.value.icon) + ".webp", 1)) : V("", !0)
            ])) : (c(), f(M, { key: 2 }, [
              d("label", null, [
                G(h(e.t("نوع مقدار", "Value type")), 1),
                fe(d("select", {
                  "onUpdate:modelValue": F[9] || (F[9] = (C) => s.value.type = C)
                }, [
                  (c(), f(M, null, ee(l, ([C, k]) => d("option", {
                    key: C,
                    value: C
                  }, h(k), 9, uh)), 64))
                ], 512), [
                  [Le, s.value.type]
                ])
              ]),
              s.value.type === "choice" ? (c(), f("label", ch, [
                G(h(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                fe(d("textarea", {
                  required: "",
                  rows: "4",
                  "onUpdate:modelValue": F[10] || (F[10] = (C) => o.value = C)
                }, null, 512), [
                  [Me, o.value]
                ])
              ])) : V("", !0)
            ], 64)),
            d("button", null, h(e.t("ذخیره", "Save")), 1),
            s.value.id ? (c(), f("button", {
              key: 3,
              type: "button",
              class: "link",
              onClick: xe
            }, h(e.t("حذف", "Delete")), 1)) : V("", !0)
          ], 32)) : (c(), f("p", dh, h(e.t(
            "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
            "Select an entry or create one."
          )), 1))
        ], 64)) : (c(), f(M, { key: 1 }, [
          d("div", null, [
            d("form", {
              class: "tax-search",
              onSubmit: F[12] || (F[12] = Ee((C) => ue(() => U("")), ["prevent"]))
            }, [
              re(at, {
                modelValue: x.value,
                "onUpdate:modelValue": F[11] || (F[11] = (C) => x.value = C),
                type: "search",
                label: e.t("نام محصول", "Product name")
              }, null, 8, ["modelValue", "label"]),
              d("button", null, h(e.t("جست‌وجو", "Find")), 1)
            ], 32),
            d("ul", null, [
              (c(!0), f(M, null, ee(m.value, (C) => {
                var k;
                return c(), f("li", {
                  key: C.id
                }, [
                  d("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": C.id === ((k = g.value) == null ? void 0 : k.id),
                    onClick: ($) => N(C)
                  }, h(C.name) + " · " + h(C.id), 9, fh)
                ]);
              }), 128))
            ]),
            m.value.length ? V("", !0) : (c(), f("p", vh, h(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
            A.value ? (c(), f("button", {
              key: 1,
              class: "link",
              onClick: F[13] || (F[13] = (C) => ue(() => U("")))
            }, h(e.t("از ابتدا", "First page")), 1)) : V("", !0),
            m.value.length === 50 ? (c(), f("button", {
              key: 2,
              onClick: F[14] || (F[14] = (C) => ue(() => U(m.value.at(-1).id)))
            }, h(e.t("ادامه", "More")), 1)) : V("", !0)
          ]),
          y.value && g.value ? (c(), f("form", {
            key: 0,
            onSubmit: Ee(_, ["prevent"])
          }, [
            d("h2", null, h(g.value.name), 1),
            d("label", null, [
              G(h(e.t("برند", "Brand")), 1),
              fe(d("select", {
                "onUpdate:modelValue": F[15] || (F[15] = (C) => y.value.brand = C)
              }, [
                F[19] || (F[19] = d("option", { value: "" }, "—", -1)),
                (c(!0), f(M, null, ee(te.value, (C) => (c(), f("option", {
                  key: C.id,
                  value: C.id
                }, h(C.name), 9, mh))), 128))
              ], 512), [
                [Le, y.value.brand]
              ])
            ]),
            j.value.length ? (c(), f("fieldset", hh, [
              d("legend", null, h(e.t("دسته‌ها", "Categories")), 1),
              (c(!0), f(M, null, ee(j.value, (C) => (c(), Ue(Zl, {
                key: C.id,
                value: C.id,
                modelValue: y.value.categories,
                "onUpdate:modelValue": F[16] || (F[16] = (k) => y.value.categories = k)
              }, {
                default: De(() => [
                  G(h(C.name), 1)
                ]),
                _: 2
              }, 1032, ["value", "modelValue"]))), 128))
            ])) : V("", !0),
            y.value.categories.length > 1 ? (c(), f("label", ph, [
              G(h(e.t("دستهٔ اصلی", "Primary category")), 1),
              fe(d("select", {
                required: "",
                "onUpdate:modelValue": F[17] || (F[17] = (C) => y.value.primary = C)
              }, [
                (c(!0), f(M, null, ee(j.value.filter(
                  (C) => y.value.categories.includes(C.id)
                ), (C) => (c(), f("option", {
                  key: C.id,
                  value: C.id
                }, h(C.name), 9, gh))), 128))
              ], 512), [
                [Le, y.value.primary]
              ])
            ])) : V("", !0),
            (c(!0), f(M, null, ee(W.value, (C) => (c(), f("label", {
              key: C.id
            }, [
              G(h(C.name) + " ", 1),
              C.type === "choice" || C.type === "boolean" ? fe((c(), f("select", {
                key: 0,
                "onUpdate:modelValue": (k) => y.value.values[C.id] = k
              }, [
                F[20] || (F[20] = d("option", { value: "" }, "—", -1)),
                (c(!0), f(M, null, ee(C.type === "choice" ? C.options : ["true", "false"], (k) => (c(), f("option", {
                  key: k,
                  value: k
                }, h(C.type === "boolean" ? k === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : k), 9, yh))), 128))
              ], 8, bh)), [
                [Le, y.value.values[C.id]]
              ]) : fe((c(), f("input", {
                key: 1,
                "onUpdate:modelValue": (k) => y.value.values[C.id] = k,
                inputmode: C.type === "number" ? "decimal" : "text",
                maxlength: "300"
              }, null, 8, kh)), [
                [Me, y.value.values[C.id]]
              ])
            ]))), 128)),
            d("button", null, h(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
          ], 32)) : V("", !0)
        ], 64))
      ], 8, th)) : V("", !0)
    ], 32));
  }
}), Ch = (e) => () => Z(wh, { t: e }), $h = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ch
}, Symbol.toStringTag, { value: "Module" })), Sh = et("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), xh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Sh
}, Symbol.toStringTag, { value: "Module" })), Th = { class: "home-editor" }, Ph = ["disabled"], Vh = ["onUpdate:modelValue"], Oh = ["onUpdate:modelValue"], Ah = { key: 0 }, Ih = ["onUpdate:modelValue", "required"], Uh = { value: "" }, Eh = ["value"], Mh = ["value"], _h = ["disabled", "onClick"], Rh = ["disabled", "onClick"], jh = ["onClick"], Nh = ["disabled", "onClick"], Dh = ["onClick"], Fh = ["value"], Lh = ["disabled"], Bh = { role: "status" }, qh = ["disabled"], bi = "/api/v1/themes/home", zh = /* @__PURE__ */ Mt({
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
        const [v, p] = await Promise.all([
          fetch(bi),
          fetch("/api/v1/content")
        ]);
        if (!v.ok || !p.ok) throw Error();
        l.value = await v.json(), n.value = await p.json(), i.value = "";
      } catch {
        i.value = e.t("دریافت بخش‌ها ممکن نشد.", "Could not load sections.");
      } finally {
        s.value = !1;
      }
    }
    async function r() {
      s.value = !0;
      try {
        const v = await fetch(bi, {
          method: "PUT",
          headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
          body: JSON.stringify(l.value)
        });
        if (v.status === 409) {
          i.value = e.t(
            "نسخه تغییر کرده است. ابتدا بازخوانی کنید.",
            "Layout changed. Reload first."
          );
          return;
        }
        if (!v.ok || !l.value) throw Error();
        l.value.revision++, i.value = e.t("چیدمان منتشر شد.", "Layout published.");
      } catch {
        i.value = e.t("تنظیمات ذخیره نشد.", "Could not save layout.");
      } finally {
        s.value = !1;
      }
    }
    function u(v, p) {
      const m = l.value.sections;
      m.splice(v + p, 0, m.splice(v, 1)[0]);
    }
    return Rt(o), (v, p) => (c(), f("details", Th, [
      d("summary", null, h(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      d("p", null, h(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      l.value ? (c(), f("form", {
        key: 0,
        onSubmit: Ee(r, ["prevent"])
      }, [
        d("fieldset", { disabled: s.value }, [
          (c(!0), f(M, null, ee(l.value.sections, (m, g) => (c(), f("div", {
            key: g,
            class: "section-row"
          }, [
            d("strong", null, h(g + 1) + " · " + h(t[m.kind]), 1),
            d("label", null, [
              G(h(e.t("عنوان دلخواه", "Heading")), 1),
              fe(d("input", {
                "onUpdate:modelValue": (y) => m.heading = y,
                maxlength: "90"
              }, null, 8, Vh), [
                [Me, m.heading]
              ])
            ]),
            d("label", null, [
              G(h(m.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              fe(d("input", {
                type: "number",
                "onUpdate:modelValue": (y) => m.limit = y,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, Oh), [
                [
                  Me,
                  m.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(m.kind) ? (c(), f("label", Ah, [
              G(h(e.t("منبع", "Source")) + " ", 1),
              fe(d("select", {
                "onUpdate:modelValue": (y) => m.target = y,
                required: m.kind === "showcase"
              }, [
                d("option", Uh, h(m.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                (c(!0), f(M, null, ee(n.value.filter(
                  (y) => y.kind === (m.kind === "showcase" ? "collection" : m.kind)
                ), (y) => (c(), f("option", {
                  key: y.id,
                  value: y.id
                }, h(y.title), 9, Eh))), 128)),
                m.target && !n.value.some((y) => y.id === m.target) ? (c(), f("option", {
                  key: 0,
                  value: m.target,
                  disabled: ""
                }, h(e.t("حذف شده", "Deleted")), 9, Mh)) : V("", !0)
              ], 8, Ih), [
                [Le, m.target]
              ])
            ])) : V("", !0),
            d("nav", null, [
              d("button", {
                class: "link",
                type: "button",
                disabled: !g,
                onClick: (y) => u(g, -1)
              }, h(e.t("بالاتر", "Up")), 9, _h),
              d("button", {
                class: "link",
                type: "button",
                disabled: g === l.value.sections.length - 1,
                onClick: (y) => u(g, 1)
              }, h(e.t("پایین‌تر", "Down")), 9, Rh),
              m.kind !== "products" ? (c(), f(M, { key: 0 }, [
                d("button", {
                  class: "link",
                  type: "button",
                  onClick: (y) => m.hidden = !m.hidden
                }, h(m.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, jh),
                d("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (y) => l.value.sections.splice(g + 1, 0, { ...m })
                }, h(e.t("تکثیر", "Duplicate")), 9, Nh),
                d("button", {
                  class: "link",
                  type: "button",
                  onClick: (y) => l.value.sections.splice(g, 1)
                }, h(e.t("حذف", "Delete")), 9, Dh)
              ], 64)) : V("", !0)
            ])
          ]))), 128)),
          d("label", null, [
            G(h(e.t("بخش جدید", "New section")), 1),
            fe(d("select", {
              "onUpdate:modelValue": p[0] || (p[0] = (m) => a.value = m)
            }, [
              (c(!0), f(M, null, ee(Object.keys(t).filter((m) => m !== "products"), (m) => (c(), f("option", {
                key: m,
                value: m
              }, h(t[m]), 9, Fh))), 128))
            ], 512), [
              [Le, a.value]
            ])
          ]),
          d("nav", null, [
            d("button", {
              type: "button",
              class: "link",
              disabled: l.value.sections.length >= 16,
              onClick: p[1] || (p[1] = (m) => l.value.sections.push({
                kind: a.value,
                heading: "",
                hidden: !1,
                limit: 1,
                target: ""
              }))
            }, h(e.t("افزودن بخش", "Add section")), 9, Lh),
            d("button", null, h(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, Ph)
      ], 32)) : V("", !0),
      d("p", Bh, h(i.value), 1),
      d("button", {
        type: "button",
        disabled: s.value,
        class: "link",
        onClick: o
      }, h(e.t("بازخوانی", "Reload")), 9, qh)
    ]));
  }
}), Hh = { class: "theme-panel" }, Kh = ["disabled"], Wh = { role: "status" }, Jh = { key: 0 }, Gh = ["href"], Xh = ["disabled"], Yh = ["disabled", "onClick"], yi = "/api/v1/themes", Zh = /* @__PURE__ */ Mt({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = T(), l = T(!1), n = T(""), a = T(), i = se(() => {
      var u;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((u = t.value) == null ? void 0 : u.themes) ?? []
      ];
    });
    async function s() {
      const u = await fetch(yi);
      if (!u.ok) throw Error();
      t.value = await u.json();
    }
    async function o(u, v) {
      var p;
      if (!l.value) {
        l.value = !0, n.value = "";
        try {
          if (u !== void 0) {
            const m = await fetch(yi + u, {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": v ? "application/zip" : "application/json"
              },
              body: v ?? JSON.stringify({ revision: (p = t.value) == null ? void 0 : p.revision })
            });
            if (m.status === 409)
              n.value = v ? e.t("این نسخه قبلاً نصب شده است.", "Already installed.") : e.t(
                "وضعیت تغییر کرده است. دوباره بررسی کنید.",
                "State changed. Review again."
              );
            else if (m.status === 400 || m.status === 413)
              n.value = e.t(
                "ساختار یا اندازهٔ بسته مجاز نیست.",
                "Invalid archive or size."
              );
            else if (m.ok) n.value = v ? e.t(
              "نصب شد. قالب فعال تغییری نکرد.",
              "Installed. Active theme unchanged."
            ) : e.t("قالب فروشگاه تغییر کرد.", "Storefront theme changed."), v && a.value && (a.value.value = "");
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
    function r() {
      var v, p;
      const u = (p = (v = a.value) == null ? void 0 : v.files) == null ? void 0 : p[0];
      u && o("", u);
    }
    return Rt(() => o()), (u, v) => (c(), f("div", Hh, [
      re(zh, { t: e.t }, null, 8, ["t"]),
      d("form", {
        onSubmit: Ee(r, ["prevent"])
      }, [
        d("label", null, [
          G(h(e.t(
            "فقط قالب مورد اعتماد · ZIP حداکثر ۲۵۶ کیلوبایت",
            "Trusted ZIP only · up to 256 KiB"
          )), 1),
          d("input", {
            ref_key: "upload",
            ref: a,
            type: "file",
            accept: ".zip",
            required: ""
          }, null, 512)
        ]),
        d("button", { disabled: l.value }, h(e.t("نصب قالب", "Install theme")), 9, Kh)
      ], 32),
      d("p", Wh, h(n.value), 1),
      t.value ? (c(!0), f(M, { key: 0 }, ee(i.value, (p) => (c(), f("div", {
        class: "theme-version",
        key: p.id
      }, [
        d("strong", null, [
          d("bdi", null, h(p.name), 1),
          v[2] || (v[2] = G()),
          d("bdi", null, h(p.version), 1)
        ]),
        t.value.active === p.id ? (c(), f("small", Jh, h(e.t("فعال", "Active")), 1)) : V("", !0),
        d("a", {
          href: "/?theme_preview=" + p.id,
          target: "_blank",
          rel: "noopener"
        }, h(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, Gh),
        t.value.previous === p.id ? (c(), f("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: v[0] || (v[0] = (m) => o("/rollback"))
        }, h(e.t("بازگشت به این نسخه", "Restore this version")), 9, Xh)) : t.value.active !== p.id ? (c(), f("button", {
          key: 2,
          disabled: l.value,
          onClick: (m) => o("/" + p.id + "/activate")
        }, h(e.t("فعال‌سازی", "Activate")), 9, Yh)) : V("", !0)
      ]))), 128)) : l.value ? V("", !0) : (c(), f("button", {
        key: 1,
        onClick: v[1] || (v[1] = (p) => o())
      }, h(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), Qh = (e) => {
  const t = T(!1);
  return () => Z("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    Z("summary", e("قالب فروشگاه", "Themes")),
    t.value ? Z(Zh, { t: e }) : null
  ]);
}, ep = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Qh
}, Symbol.toStringTag, { value: "Module" })), tp = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": Ff, "./pages/connections.ts": Bf, "./pages/content.ts": Hv, "./pages/coupons.ts": Wv, "./pages/customers.ts": Gv, "./pages/inventory.ts": Yv, "./pages/invoices.ts": Qv, "./pages/library.ts": tm, "./pages/licenses.ts": nm, "./pages/locations.ts": gm, "./pages/messages.ts": ym, "./pages/navigation.ts": wm, "./pages/orders.ts": $m, "./pages/payments.ts": xm, "./pages/popular.ts": Pm, "./pages/products.ts": Am, "./pages/ratings.ts": Nm, "./pages/referrals.ts": Fm, "./pages/reviews.ts": Gm, "./pages/support.ts": Ym, "./pages/taxonomy.ts": $h, "./pages/team.ts": xh, "./pages/themes.ts": ep });
function lp(e, t) {
  var s, o;
  const l = ((o = (s = document.getElementById("app")) == null ? void 0 : s.dataset.grants) == null ? void 0 : o.split(" ")) || [], n = {
    taxonomy: ["catalog", "طبقه‌بندی", "Taxonomy", "/api/v1/catalog/taxonomy"],
    products: ["catalog", "محصولات", "Products", "/api/v1/catalog/variants"],
    locations: ["customer", "مناطق", "Locations", "/v1/api/Country/Paged"],
    library: ["media", "کتابخانه", "Library", "/api/v1/media"],
    content: ["content", "محتوا", "Content", "/api/v1/content"],
    navigation: ["navigation", "منوها", "Navigation", "/api/v1/navigation"],
    reviews: ["reviews", "دیدگاه‌ها", "Reviews", "/checkout/api/moderation"],
    ratings: ["ratings", "امتیازها", "Ratings", "/checkout/api/ratings/pending"]
  }, a = [], i = [];
  for (const r of e) {
    const u = tp["./pages/" + r + ".ts"];
    if (!u) continue;
    const v = u.placement === "after" ? i : a, p = n[r];
    p && !l.includes("owner") && !l.includes(p[0] + ".write") ? v.push(et(p[0], r, p[1], p[2], p[3])(t)) : v.push(u.default(t));
  }
  return { before: a, after: i };
}
const np = { class: "dash-title" }, ap = {
  key: 0,
  href: "#orders"
}, ip = { key: 0 }, sp = { class: "metrics" }, op = ["href"], rp = { class: "plots" }, up = {
  viewBox: "0 0 600 155",
  class: "trend",
  "aria-hidden": "true"
}, cp = ["points"], dp = ["cx", "cy"], fp = { class: "ring" }, vp = { viewBox: "0 0 100 100" }, mp = ["stroke-dasharray"], hp = { class: "key" }, pp = { class: "latest" }, gp = { href: "#orders" }, bp = { key: 1 }, yp = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, l = T(), n = T(!1), a = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", s = (g) => a.format(g / (i ? 10 : 1)) + " " + (i ? e.t("تومان", "Toman") : e.t("ریال", "Rial")), o = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), r = se(() => {
      var g;
      return ((g = l.value) == null ? void 0 : g.items) || [];
    }), u = se(() => r.value.filter((g) => g.closed).length), v = se(() => [
      [
        "shopping-bag",
        e.t("کل سفارش‌ها", "All orders"),
        a.format(l.value.totalCount)
      ],
      [
        "wallet",
        e.t("مبلغ این صفحه", "Page total"),
        s(r.value.reduce((g, y) => g + (y.netPrice ?? y.price), 0))
      ],
      [
        "package",
        e.t("باز در این صفحه", "Open on page"),
        a.format(r.value.length - u.value)
      ],
      [
        "badge-check",
        e.t("بسته در این صفحه", "Closed on page"),
        a.format(u.value)
      ]
    ]), p = se(() => {
      const g = r.value.slice().reverse().map((x) => x.netPrice ?? x.price), y = Math.max(1, ...g);
      return g.map((x, A) => [
        g.length === 1 ? 300 : 10 + 580 * A / (g.length - 1),
        140 - 125 * x / y
      ]);
    });
    async function m() {
      n.value = !1;
      try {
        l.value = await Ft("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        n.value = !0;
      }
    }
    return Rt(() => {
      e.pages.has("orders") && m();
    }), (g, y) => (c(), f(M, null, [
      d("div", np, [
        d("div", null, [
          d("h1", null, h(e.t("پیشخوان فروشگاه", "Store overview")), 1),
          d("small", null, h(e.t("نمای کلی فروشگاه", "Store overview")) + " · " + h(ie(t)), 1)
        ]),
        e.pages.has("orders") ? (c(), f("a", ap, h(e.t("مدیریت سفارش‌ها", "Manage orders")), 1)) : V("", !0)
      ]),
      n.value ? (c(), f("p", ip, [
        G(h(e.t("بارگذاری سفارش‌ها انجام نشد", "Orders unavailable")) + " ", 1),
        d("button", { onClick: m }, h(e.t("تلاش دوباره", "Retry")), 1)
      ])) : l.value ? (c(), f(M, { key: 1 }, [
        d("div", sp, [
          (c(!0), f(M, null, ee(v.value, ([x, A, j]) => (c(), f("article", { key: x }, [
            (c(), f("svg", null, [
              d("use", {
                href: "/assets/navigation.svg#" + x
              }, null, 8, op)
            ])),
            G(h(A), 1),
            d("strong", null, h(j), 1)
          ]))), 128))
        ]),
        r.value.length ? (c(), f(M, { key: 0 }, [
          d("div", rp, [
            d("article", null, [
              d("h2", null, h(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
              d("small", null, h(e.t(
                "تا ۲۰ سفارش اخیر، از قدیمی به جدید",
                "Up to 20 recent orders, oldest first"
              )), 1),
              (c(), f("svg", up, [
                y[0] || (y[0] = d("path", {
                  d: "M0 15H600M0 77H600M0 140H600",
                  stroke: "var(--line)",
                  "stroke-dasharray": "4 4"
                }, null, -1)),
                d("polyline", {
                  points: p.value.join(" "),
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "3"
                }, null, 8, cp),
                (c(!0), f(M, null, ee(p.value, ([x, A]) => (c(), f("circle", {
                  key: x,
                  cx: x,
                  cy: A,
                  r: "5",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  fill: "var(--bg)"
                }, null, 8, dp))), 128))
              ]))
            ]),
            d("article", null, [
              d("h2", null, h(e.t("وضعیت همین سفارش‌ها", "Order breakdown")), 1),
              d("div", fp, [
                (c(), f("svg", vp, [
                  y[1] || (y[1] = d("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    stroke: "var(--info)"
                  }, null, -1)),
                  d("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    pathLength: "100",
                    "stroke-dasharray": u.value * 100 / r.value.length + " 100",
                    stroke: "var(--success)"
                  }, null, 8, mp)
                ])),
                d("b", null, h(ie(a).format(r.value.length)), 1)
              ]),
              d("div", hp, h(e.t("باز", "Open")) + " " + h(ie(a).format(r.value.length - u.value)) + " · " + h(e.t("بسته", "Closed")) + " " + h(ie(a).format(u.value)), 1)
            ])
          ]),
          d("article", pp, [
            d("h2", null, h(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            d("table", null, [
              d("thead", null, [
                d("tr", null, [
                  (c(!0), f(M, null, ee([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (x) => (c(), f("th", { key: x }, h(x), 1))), 128))
                ])
              ]),
              d("tbody", null, [
                (c(!0), f(M, null, ee(r.value.slice(0, 6), (x) => (c(), f("tr", {
                  key: x.id
                }, [
                  d("td", null, [
                    d("a", gp, [
                      d("bdi", null, h(x.number || x.id.slice(0, 8)), 1)
                    ])
                  ]),
                  d("td", null, h(ie(o).format(new Date(x.date))), 1),
                  d("td", null, h(s(x.netPrice ?? x.price)), 1),
                  d("td", null, [
                    d("span", {
                      class: it({ closed: x.closed })
                    }, h(x.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 3)
                  ])
                ]))), 128))
              ])
            ])
          ])
        ], 64)) : (c(), f("article", bp, h(e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")), 1))
      ], 64)) : V("", !0)
    ], 64));
  }
}, { mode: Ls, unit: kp, name: wp } = document.body.dataset, Jt = Ls === "setup", ft = Ls === "admin", ra = T(document.documentElement.lang), $e = (e, t) => ra.value === "fa" ? e : t, Pl = T(""), fn = T(!1), Bs = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), el = T([Bs()]), vn = T(kp || "IRT");
function St(e, t, l = "text", n = {}) {
  return Z("label", [e, Z("input", { name: t, type: l, required: !0, ...n })]);
}
async function mn(e, t) {
  fn.value = !0, Pl.value = "";
  try {
    const l = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (l.ok) {
      location.assign(e.includes("products") || e === "/logout" ? "/" : "/admin");
      return;
    }
    if (ft && l.status === 401) {
      location.reload();
      return;
    }
    Pl.value = l.status === 429 ? $e("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : ft ? $e("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : $e("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    Pl.value = $e("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    fn.value = !1;
  }
}
function Cp(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (ft) {
    const l = el.value.map((n, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (vn.value === "IRT" ? 10 : 1) }));
    return mn("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  mn(Jt ? "/setup" : "/login", Object.fromEntries(t));
}
function zn(e, t, l, n, a) {
  return Z("label", [e, Z("select", { name: t, value: n, onChange: (i) => a(i.target.value) }, l.map(([i, s]) => Z("option", { value: i }, s)))]);
}
const $p = () => vn.value === "IRT" ? $e("تومان", "Toman") : $e("ریال", "Rial"), Kl = document.querySelector("#workspace-search");
if (Kl) {
  const e = Array.from(document.querySelectorAll(".workbar a"));
  Kl.addEventListener("input", () => {
    for (const t of e) t.hidden = !Tt(t.textContent + " " + t.hash + (t.hash === "#support" ? " تیکت" : "")).includes(Tt(Kl.value));
  }), Kl.addEventListener("keydown", (t) => {
    var l;
    t.key === "Enter" && ((l = e.find((n) => !n.hidden)) == null || l.click());
  });
  for (const t of e) t.addEventListener("click", () => {
    location.hash === t.hash && ua();
  });
}
var wi, Ci;
const hn = new Set((Ci = (wi = document.getElementById("app")) == null ? void 0 : wi.dataset.pages) == null ? void 0 : Ci.trim().split(/\s+/));
var $i, Si;
const ki = ((Si = ($i = document.getElementById("app")) == null ? void 0 : $i.dataset.grants) == null ? void 0 : Si.split(" ")) || [], Sp = ki.includes("owner") || ki.includes("catalog.write");
Es({ setup() {
  const e = lp(hn, $e);
  return () => [...e.before.map((t) => t()), ft && (!hn.has("products") || !Sp) ? Z("button", { type: "button", onClick: () => mn("/logout", {}) }, $e("خروج", "Sign out")) : Z("form", { onSubmit: Cp }, [
    Z("small", Jt ? "CARVANAK   /   01" : wp),
    Z("h1", ft ? $e("افزودن کالا", "New product") : Jt ? $e("فروشگاه‌تان را بسازید", "Create your store") : $e("ورود مدیر", "Admin sign in")),
    ...Jt ? [
      zn($e("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], ra.value, (t) => {
        ra.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      St($e("نام فروشگاه", "Store name"), "Name"),
      Z("div", { class: "pair" }, [zn($e("نوع فروشگاه", "Store type"), "Kind", [["physical", $e("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), zn($e("واحد نمایش", "Display currency"), "Unit", [["IRT", $e("تومان", "Toman")], ["IRR", $e("ریال", "Rial")]], vn.value, (t) => vn.value = t)]),
      St($e("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...ft ? [
      St($e("نام کالا", "Product name"), "Name"),
      ...el.value.map((t, l) => Z("fieldset", { key: l }, [
        Z("legend", $e("قلم ", "Item ") + (l + 1)),
        Z("div", { class: "pair" }, [St($e("رنگ", "Color"), "color" + l, "text", { required: !1 }), St($e("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        Z("div", { class: "pair" }, [St($e("قیمت", "Price") + " (" + $p() + ")", "price" + l, "number", { min: 1 }), St($e("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      Z("button", { type: "button", class: "link", disabled: el.value.length >= 100, onClick: () => el.value.push(Bs()) }, $e("+ افزودن تنوع", "+ Add variant")),
      el.value.length > 1 ? Z("button", { type: "button", class: "link", onClick: () => el.value.pop() }, $e("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [St($e("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), St(Jt ? $e("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : $e("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: Jt ? "new-password" : "current-password" })],
    Pl.value ? Z("span", { role: "alert" }, Pl.value) : null,
    Z("button", { disabled: fn.value }, fn.value ? "…" : ft ? $e("انتشار کالا", "Publish product") : Jt ? $e("ساخت فروشگاه", "Create store") : $e("ورود", "Sign in")),
    ft ? Z("button", { class: "link", type: "button", onClick: () => mn("/logout", {}) }, $e("خروج", "Sign out")) : null
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function ua() {
  const e = location.hash.slice(1);
  if (!ft || !hn.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
ft && (ua(), window.addEventListener("hashchange", ua));
if (ft) {
  let e = function(o) {
    document.body.classList.toggle("dark", o), s.setAttribute("aria-pressed", String(o)), s.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (o ? "sun" : "moon") + '"/></svg>';
  }, t = function() {
    const o = location.hash || "#overview";
    for (const r of l.querySelectorAll("a"))
      r.hash === o ? (r.setAttribute("aria-current", "page"), l.scrollTop = r.offsetTop - l.clientHeight / 2) : r.removeAttribute("aria-current");
  };
  const l = document.querySelector(".workbar"), n = document.querySelector("body>header"), a = document.createElement("a");
  a.href = "#overview", a.textContent = $e("پیشخوان", "Overview"), l.prepend(a);
  const i = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", reviews: "messages-square", themes: "store" };
  for (const o of l.querySelectorAll("a")) {
    const r = o.hash.slice(1);
    o.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (i[r] || "layers") + '"/></svg>');
  }
  n.prepend(document.querySelector(".admin-search"));
  const s = document.createElement("button");
  s.type = "button", s.setAttribute("aria-label", $e("تغییر روشنایی", "Toggle theme")), s.onclick = () => {
    e(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, e(localStorage.getItem("admin-theme") === "dark"), n.append(s), Es(yp, { pages: hn, t: $e }).mount("#overview"), t(), window.addEventListener("hashchange", t);
}
