function Vt(e) {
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
const Ve = {}, nl = [], kt = () => {
}, Ti = () => !1, gn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), da = (e) => e.startsWith("onUpdate:"), We = Object.assign, fa = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, zs = Object.prototype.hasOwnProperty, Ie = (e, t) => zs.call(e, t), me = Array.isArray, al = (e) => Rl(e) === "[object Map]", vl = (e) => Rl(e) === "[object Set]", Ma = (e) => Rl(e) === "[object Date]", ke = (e) => typeof e == "function", Be = (e) => typeof e == "string", mt = (e) => typeof e == "symbol", Re = (e) => e !== null && typeof e == "object", Vi = (e) => (Re(e) || ke(e)) && ke(e.then) && ke(e.catch), Pi = Object.prototype.toString, Rl = (e) => Pi.call(e), Hs = (e) => Rl(e).slice(8, -1), Oi = (e) => Rl(e) === "[object Object]", va = (e) => Be(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, kl = /* @__PURE__ */ ca(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), bn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((l) => t[l] || (t[l] = e(l)));
}, Ks = /-\w/g, rt = bn(
  (e) => e.replace(Ks, (t) => t.slice(1).toUpperCase())
), Ws = /\B([A-Z])/g, Mt = bn(
  (e) => e.replace(Ws, "-$1").toLowerCase()
), yn = bn((e) => e.charAt(0).toUpperCase() + e.slice(1)), Un = bn(
  (e) => e ? `on${yn(e)}` : ""
), nt = (e, t) => !Object.is(e, t), Wl = (e, ...t) => {
  for (let l = 0; l < e.length; l++)
    e[l](...t);
}, Ii = (e, t, l, n = !1) => {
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
let Ra;
const kn = () => Ra || (Ra = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Pl(e) {
  if (me(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
      const n = e[l], a = Be(n) ? Ys(n) : Pl(n);
      if (a)
        for (const i in a)
          t[i] = a[i];
    }
    return t;
  } else if (Be(e) || Re(e))
    return e;
}
const Js = /;(?![^(]*\))/g, Gs = /:([^]+)/, Xs = /\/\*[^]*?\*\//g;
function Ys(e) {
  const t = {};
  return e.replace(Xs, "").split(Js).forEach((l) => {
    if (l) {
      const n = l.split(Gs);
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
  else if (Re(e))
    for (const l in e)
      e[l] && (t += l + " ");
  return t.trim();
}
const Zs = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Qs = /* @__PURE__ */ ca(Zs);
function Ai(e) {
  return !!e || e === "";
}
function eo(e, t) {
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
    return l && n ? eo(e, t) : !1;
  if (l = Re(e), n = Re(t), l || n) {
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
const Ui = (e) => !!(e && e.__v_isRef === !0), h = (e) => Be(e) ? e : e == null ? "" : me(e) || Re(e) && (e.toString === Pi || !ke(e.toString)) ? Ui(e) ? h(e.value) : JSON.stringify(e, Ei, 2) : String(e), Ei = (e, t) => Ui(t) ? Ei(e, t.value) : al(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [n, a], i) => (l[En(n, i) + " =>"] = a, l),
    {}
  )
} : vl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => En(l))
} : mt(t) ? En(t) : Re(t) && !me(t) && !Oi(t) ? String(t) : t, En = (e, t = "") => {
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
class to {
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
function lo() {
  return tt;
}
let je;
const Mn = /* @__PURE__ */ new WeakSet();
class Mi {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, tt && tt.active && tt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Mn.has(this) && (Mn.delete(this), this.trigger()));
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
    this.flags |= 2, _a(this), ji(this);
    const t = je, l = vt;
    je = this, vt = !0;
    try {
      return this.fn();
    } finally {
      Ni(this), je = t, vt = l, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ga(t);
      this.deps = this.depsTail = void 0, _a(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Mn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Kn(this) && this.run();
  }
  get dirty() {
    return Kn(this);
  }
}
let Ri = 0, wl, $l;
function _i(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = $l, $l = e;
    return;
  }
  e.next = wl, wl = e;
}
function ha() {
  Ri++;
}
function pa() {
  if (--Ri > 0)
    return;
  if ($l) {
    let t = $l;
    for ($l = void 0; t; ) {
      const l = t.next;
      t.next = void 0, t.flags &= -9, t = l;
    }
  }
  let e;
  for (; wl; ) {
    let t = wl;
    for (wl = void 0; t; ) {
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
function ji(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ni(e) {
  let t, l = e.depsTail, n = l;
  for (; n; ) {
    const a = n.prevDep;
    n.version === -1 ? (n === l && (l = a), ga(n), no(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = a;
  }
  e.deps = t, e.depsTail = l;
}
function Kn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Di(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Di(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ol) || (e.globalVersion = Ol, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Kn(e))))
    return;
  e.flags |= 2;
  const t = e.dep, l = je, n = vt;
  je = e, vt = !0;
  try {
    ji(e);
    const a = e.fn(e._value);
    (t.version === 0 || nt(a, e._value)) && (e.flags |= 128, e._value = a, t.version++);
  } catch (a) {
    throw t.version++, a;
  } finally {
    je = l, vt = n, Ni(e), e.flags &= -3;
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
function no(e) {
  const { prevDep: t, nextDep: l } = e;
  t && (t.nextDep = l, e.prevDep = void 0), l && (l.prevDep = t, e.nextDep = void 0);
}
let vt = !0;
const Fi = [];
function At() {
  Fi.push(vt), vt = !1;
}
function Ut() {
  const e = Fi.pop();
  vt = e === void 0 ? !0 : e;
}
function _a(e) {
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
class ao {
  constructor(t, l) {
    this.sub = t, this.dep = l, this.version = l.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class wn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!je || !vt || je === this.computed)
      return;
    let l = this.activeLink;
    if (l === void 0 || l.sub !== je)
      l = this.activeLink = new ao(je, this), je.deps ? (l.prevDep = je.depsTail, je.depsTail.nextDep = l, je.depsTail = l) : je.deps = je.depsTail = l, Li(l);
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
function Li(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        Li(n);
    }
    const l = e.dep.subs;
    l !== e && (e.prevSub = l, l && (l.nextSub = e)), e.dep.subs = e;
  }
}
const Wn = /* @__PURE__ */ new WeakMap(), Gt = Symbol(
  ""
), Jn = Symbol(
  ""
), Il = Symbol(
  ""
);
function Je(e, t, l) {
  if (vt && je) {
    let n = Wn.get(e);
    n || Wn.set(e, n = /* @__PURE__ */ new Map());
    let a = n.get(l);
    a || (n.set(l, a = new wn()), a.map = n, a.key = l), a.track();
  }
}
function Pt(e, t, l, n, a, i) {
  const s = Wn.get(e);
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
        (m === "length" || m === Il || !mt(m) && m >= v) && o(p);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), u && o(s.get(Il)), t) {
        case "add":
          r ? u && o(s.get("length")) : (o(s.get(Gt)), al(e) && o(s.get(Jn)));
          break;
        case "delete":
          r || (o(s.get(Gt)), al(e) && o(s.get(Jn)));
          break;
        case "set":
          al(e) && o(s.get(Gt));
          break;
      }
  }
  pa();
}
function Zt(e) {
  const t = Oe(e);
  return t === e ? t : (Je(t, "iterate", Il), ct(e) ? t : t.map(He));
}
function $n(e) {
  return Je(e = Oe(e), "iterate", Il), e;
}
const io = {
  __proto__: null,
  [Symbol.iterator]() {
    return Rn(this, Symbol.iterator, He);
  },
  concat(...e) {
    return Zt(this).concat(
      ...e.map((t) => me(t) ? Zt(t) : t)
    );
  },
  entries() {
    return Rn(this, "entries", (e) => (e[1] = He(e[1]), e));
  },
  every(e, t) {
    return St(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return St(this, "filter", e, t, (l) => l.map(He), arguments);
  },
  find(e, t) {
    return St(this, "find", e, t, He, arguments);
  },
  findIndex(e, t) {
    return St(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return St(this, "findLast", e, t, He, arguments);
  },
  findLastIndex(e, t) {
    return St(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return St(this, "forEach", e, t, void 0, arguments);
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
    return St(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return hl(this, "pop");
  },
  push(...e) {
    return hl(this, "push", e);
  },
  reduce(e, ...t) {
    return ja(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return ja(this, "reduceRight", e, t);
  },
  shift() {
    return hl(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return St(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return hl(this, "splice", e);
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
    return hl(this, "unshift", e);
  },
  values() {
    return Rn(this, "values", He);
  }
};
function Rn(e, t, l) {
  const n = $n(e), a = n[t]();
  return n !== e && !ct(e) && (a._next = a.next, a.next = () => {
    const i = a._next();
    return i.done || (i.value = l(i.value)), i;
  }), a;
}
const so = Array.prototype;
function St(e, t, l, n, a, i) {
  const s = $n(e), o = s !== e && !ct(e), r = s[t];
  if (r !== so[t]) {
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
  const a = $n(e);
  let i = l;
  return a !== e && (ct(e) ? l.length > 3 && (i = function(s, o, r) {
    return l.call(this, s, o, r, e);
  }) : i = function(s, o, r) {
    return l.call(this, s, He(o), r, e);
  }), a[t](i, ...n);
}
function _n(e, t, l) {
  const n = Oe(e);
  Je(n, "iterate", Il);
  const a = n[t](...l);
  return (a === -1 || a === !1) && wa(l[0]) ? (l[0] = Oe(l[0]), n[t](...l)) : a;
}
function hl(e, t, l = []) {
  At(), ha();
  const n = Oe(e)[t].apply(e, l);
  return pa(), Ut(), n;
}
const oo = /* @__PURE__ */ ca("__proto__,__v_isRef,__isVue"), Bi = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(mt)
);
function ro(e) {
  mt(e) || (e = String(e));
  const t = Oe(this);
  return Je(t, "has", e), t.hasOwnProperty(e);
}
class qi {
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
      return n === (a ? i ? yo : Wi : i ? Ki : Hi).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const s = me(t);
    if (!a) {
      let r;
      if (s && (r = io[l]))
        return r;
      if (l === "hasOwnProperty")
        return ro;
    }
    const o = Reflect.get(
      t,
      l,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Xe(t) ? t : n
    );
    if ((mt(l) ? Bi.has(l) : oo(l)) || (a || Je(t, "get", l), i))
      return o;
    if (Xe(o)) {
      const r = s && va(l) ? o : o.value;
      return a && Re(r) ? Xn(r) : r;
    }
    return Re(o) ? a ? Xn(o) : ya(o) : o;
  }
}
class zi extends qi {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, l, n, a) {
    let i = t[l];
    if (!this._isShallow) {
      const r = Bt(i);
      if (!ct(n) && !Bt(n) && (i = Oe(i), n = Oe(n)), !me(t) && Xe(i) && !Xe(n))
        return r || (i.value = n), !0;
    }
    const s = me(t) && va(l) ? Number(l) < t.length : Ie(t, l), o = Reflect.set(
      t,
      l,
      n,
      Xe(t) ? t : a
    );
    return t === Oe(a) && (s ? nt(n, i) && Pt(t, "set", l, n) : Pt(t, "add", l, n)), o;
  }
  deleteProperty(t, l) {
    const n = Ie(t, l);
    t[l];
    const a = Reflect.deleteProperty(t, l);
    return a && n && Pt(t, "delete", l, void 0), a;
  }
  has(t, l) {
    const n = Reflect.has(t, l);
    return (!mt(l) || !Bi.has(l)) && Je(t, "has", l), n;
  }
  ownKeys(t) {
    return Je(
      t,
      "iterate",
      me(t) ? "length" : Gt
    ), Reflect.ownKeys(t);
  }
}
class uo extends qi {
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
const co = /* @__PURE__ */ new zi(), fo = /* @__PURE__ */ new uo(), vo = /* @__PURE__ */ new zi(!0);
const Gn = (e) => e, Dl = (e) => Reflect.getPrototypeOf(e);
function mo(e, t, l) {
  return function(...n) {
    const a = this.__v_raw, i = Oe(a), s = al(i), o = e === "entries" || e === Symbol.iterator && s, r = e === "keys" && s, u = a[e](...n), v = l ? Gn : t ? en : He;
    return !t && Je(
      i,
      "iterate",
      r ? Jn : Gt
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
function ho(e, t) {
  const l = {
    get(a) {
      const i = this.__v_raw, s = Oe(i), o = Oe(a);
      e || (nt(a, o) && Je(s, "get", a), Je(s, "get", o));
      const { has: r } = Dl(s), u = t ? Gn : e ? en : He;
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
      const s = this, o = s.__v_raw, r = Oe(o), u = t ? Gn : e ? en : He;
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
        !t && !ct(a) && !Bt(a) && (a = Oe(a));
        const i = Oe(this);
        return Dl(i).has.call(i, a) || (i.add(a), Pt(i, "add", a, a)), this;
      },
      set(a, i) {
        !t && !ct(i) && !Bt(i) && (i = Oe(i));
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
    l[a] = mo(a, e, t);
  }), l;
}
function ba(e, t) {
  const l = ho(e, t);
  return (n, a, i) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? n : Reflect.get(
    Ie(l, a) && a in n ? l : n,
    a,
    i
  );
}
const po = {
  get: /* @__PURE__ */ ba(!1, !1)
}, go = {
  get: /* @__PURE__ */ ba(!1, !0)
}, bo = {
  get: /* @__PURE__ */ ba(!0, !1)
};
const Hi = /* @__PURE__ */ new WeakMap(), Ki = /* @__PURE__ */ new WeakMap(), Wi = /* @__PURE__ */ new WeakMap(), yo = /* @__PURE__ */ new WeakMap();
function ko(e) {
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
function wo(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : ko(Hs(e));
}
function ya(e) {
  return Bt(e) ? e : ka(
    e,
    !1,
    co,
    po,
    Hi
  );
}
function $o(e) {
  return ka(
    e,
    !1,
    vo,
    go,
    Ki
  );
}
function Xn(e) {
  return ka(
    e,
    !0,
    fo,
    bo,
    Wi
  );
}
function ka(e, t, l, n, a) {
  if (!Re(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = wo(e);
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
function il(e) {
  return Bt(e) ? il(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Bt(e) {
  return !!(e && e.__v_isReadonly);
}
function ct(e) {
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
  return !Ie(e, "__v_skip") && Object.isExtensible(e) && Ii(e, "__v_skip", !0), e;
}
const He = (e) => Re(e) ? ya(e) : e, en = (e) => Re(e) ? Xn(e) : e;
function Xe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function T(e) {
  return Ji(e, !1);
}
function bl(e) {
  return Ji(e, !0);
}
function Ji(e, t) {
  return Xe(e) ? e : new So(e, t);
}
class So {
  constructor(t, l) {
    this.dep = new wn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = l ? t : Oe(t), this._value = l ? t : He(t), this.__v_isShallow = l;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const l = this._rawValue, n = this.__v_isShallow || ct(t) || Bt(t);
    t = n ? t : Oe(t), nt(t, l) && (this._rawValue = t, this._value = n ? t : He(t), this.dep.trigger());
  }
}
function ne(e) {
  return Xe(e) ? e.value : e;
}
const xo = {
  get: (e, t, l) => t === "__v_raw" ? e : ne(Reflect.get(e, t, l)),
  set: (e, t, l, n) => {
    const a = e[t];
    return Xe(a) && !Xe(l) ? (a.value = l, !0) : Reflect.set(e, t, l, n);
  }
};
function Gi(e) {
  return il(e) ? e : new Proxy(e, xo);
}
class To {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const l = this.dep = new wn(), { get: n, set: a } = t(l.track.bind(l), l.trigger.bind(l));
    this._get = n, this._set = a;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Vo(e) {
  return new To(e);
}
class Po {
  constructor(t, l, n) {
    this.fn = t, this.setter = l, this._value = void 0, this.dep = new wn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ol - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !l, this.isSSR = n;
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
    return Di(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Oo(e, t, l = !1) {
  let n, a;
  return ke(e) ? n = e : (n = e.get, a = e.set), new Po(n, a, l);
}
const Ll = {}, tn = /* @__PURE__ */ new WeakMap();
let Wt;
function Io(e, t = !1, l = Wt) {
  if (l) {
    let n = tn.get(l);
    n || tn.set(l, n = []), n.push(e);
  }
}
function Ao(e, t, l = Ve) {
  const { immediate: n, deep: a, once: i, scheduler: s, augmentJob: o, call: r } = l, u = (I) => a ? I : ct(I) || a === !1 || a === 0 ? Ot(I, 1) : Ot(I);
  let v, p, m, g, y = !1, x = !1;
  if (Xe(e) ? (p = () => e.value, y = ct(e)) : il(e) ? (p = () => u(e), y = !0) : me(e) ? (x = !0, y = e.some((I) => il(I) || ct(I)), p = () => e.map((I) => {
    if (Xe(I))
      return I.value;
    if (il(I))
      return u(I);
    if (ke(I))
      return r ? r(I, 2) : I();
  })) : ke(e) ? t ? p = r ? () => r(e, 2) : e : p = () => {
    if (m) {
      At();
      try {
        m();
      } finally {
        Ut();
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
    const I = p, ie = a === !0 ? 1 / 0 : a;
    p = () => Ot(I(), ie);
  }
  const A = lo(), j = () => {
    v.stop(), A && A.active && fa(A.effects, v);
  };
  if (i && t) {
    const I = t;
    t = (...ie) => {
      I(...ie), j();
    };
  }
  let te = x ? new Array(e.length).fill(Ll) : Ll;
  const W = (I) => {
    if (!(!(v.flags & 1) || !v.dirty && !I))
      if (t) {
        const ie = v.run();
        if (a || y || (x ? ie.some((ue, le) => nt(ue, te[le])) : nt(ie, te))) {
          m && m();
          const ue = Wt;
          Wt = v;
          try {
            const le = [
              ie,
              // pass undefined as the old value when it's changed for the first time
              te === Ll ? void 0 : x && te[0] === Ll ? [] : te,
              g
            ];
            te = ie, r ? r(t, 3, le) : (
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
  return o && o(W), v = new Mi(p), v.scheduler = s ? () => s(W, !1) : W, g = (I) => Io(I, !1, v), m = v.onStop = () => {
    const I = tn.get(v);
    if (I) {
      if (r)
        r(I, 4);
      else
        for (const ie of I) ie();
      tn.delete(v);
    }
  }, t ? n ? W(!0) : te = v.run() : s ? s(W.bind(null, !0), !0) : v.run(), j.pause = v.pause.bind(v), j.resume = v.resume.bind(v), j.stop = j, j;
}
function Ot(e, t = 1 / 0, l) {
  if (t <= 0 || !Re(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, Xe(e))
    Ot(e.value, t, l);
  else if (me(e))
    for (let n = 0; n < e.length; n++)
      Ot(e[n], t, l);
  else if (vl(e) || al(e))
    e.forEach((n) => {
      Ot(n, t, l);
    });
  else if (Oi(e)) {
    for (const n in e)
      Ot(e[n], t, l);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && Ot(e[n], t, l);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function _l(e, t, l, n) {
  try {
    return n ? e(...n) : e();
  } catch (a) {
    Cn(a, t, l);
  }
}
function wt(e, t, l, n) {
  if (ke(e)) {
    const a = _l(e, t, l, n);
    return a && Vi(a) && a.catch((i) => {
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
  const a = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Ve;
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
      At(), _l(i, null, 10, [
        e,
        r,
        u
      ]), Ut();
      return;
    }
  }
  Uo(e, l, a, n, s);
}
function Uo(e, t, l, n = !0, a = !1) {
  if (a)
    throw e;
  console.error(e);
}
const Qe = [];
let gt = -1;
const sl = [];
let Nt = null, Qt = 0;
const Xi = /* @__PURE__ */ Promise.resolve();
let ln = null;
function Sn(e) {
  const t = ln || Xi;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Eo(e) {
  let t = gt + 1, l = Qe.length;
  for (; t < l; ) {
    const n = t + l >>> 1, a = Qe[n], i = Al(a);
    i < e || i === e && a.flags & 2 ? t = n + 1 : l = n;
  }
  return t;
}
function $a(e) {
  if (!(e.flags & 1)) {
    const t = Al(e), l = Qe[Qe.length - 1];
    !l || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Al(l) ? Qe.push(e) : Qe.splice(Eo(t), 0, e), e.flags |= 1, Yi();
  }
}
function Yi() {
  ln || (ln = Xi.then(Qi));
}
function Mo(e) {
  me(e) ? sl.push(...e) : Nt && e.id === -1 ? Nt.splice(Qt + 1, 0, e) : e.flags & 1 || (sl.push(e), e.flags |= 1), Yi();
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
function Zi(e) {
  if (sl.length) {
    const t = [...new Set(sl)].sort(
      (l, n) => Al(l) - Al(n)
    );
    if (sl.length = 0, Nt) {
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
const Al = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Qi(e) {
  try {
    for (gt = 0; gt < Qe.length; gt++) {
      const t = Qe[gt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), _l(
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
    gt = -1, Qe.length = 0, Zi(), ln = null, (Qe.length || sl.length) && Qi();
  }
}
let Ke = null, es = null;
function nn(e) {
  const t = Ke;
  return Ke = e, es = e && e.type.__scopeId || null, t;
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
    let [i, s, o, r = Ve] = t[a];
    i && (ke(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && Ot(s), n.push({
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
    ]), Ut());
  }
}
const ts = Symbol("_vte"), Ro = (e) => e.__isTeleport, Cl = (e) => e && (e.disabled || e.disabled === ""), Da = (e) => e && (e.defer || e.defer === ""), Fa = (e) => typeof SVGElement < "u" && e instanceof SVGElement, La = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Yn = (e, t) => {
  const l = e && e.to;
  return Be(l) ? t ? t(l) : null : l;
}, ls = {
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
      const ie = t.el = x(""), ue = t.anchor = x("");
      g(ie, l, n), g(ue, l, n);
      const le = (ye, $e) => {
        te & 16 && v(
          W,
          ye,
          $e,
          a,
          i,
          s,
          o,
          r
        );
      }, be = () => {
        const ye = t.target = Yn(t.props, y), $e = ns(ye, t, x, g);
        ye && (s !== "svg" && Fa(ye) ? s = "svg" : s !== "mathml" && La(ye) && (s = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(ye), j || (le(ye, $e), Jl(t, !1)));
      };
      j && (le(l, ue), Jl(t, !0)), Da(t.props) ? (t.el.__isMounted = !1, Ze(() => {
        be(), delete t.el.__isMounted;
      }, i)) : be();
    } else {
      if (Da(t.props) && e.el.__isMounted === !1) {
        Ze(() => {
          ls.process(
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
      const ie = t.anchor = e.anchor, ue = t.target = e.target, le = t.targetAnchor = e.targetAnchor, be = Cl(e.props), ye = be ? l : ue, $e = be ? ie : le;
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
        $e,
        a,
        i,
        s,
        o,
        !1
      ), j)
        be ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Bl(
          t,
          l,
          ie,
          u,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const xe = t.target = Yn(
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
  const g = t.target = Yn(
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
        t.targetAnchor || ns(g, t, v, u), p(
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
const jo = ls;
function Jl(e, t) {
  const l = e.ctx;
  if (l && l.ut) {
    let n, a;
    for (t ? (n = e.el, a = e.anchor) : (n = e.targetStart, a = e.targetAnchor); n && n !== a; )
      n.nodeType === 1 && n.setAttribute("data-v-owner", l.uid), n = n.nextSibling;
    l.ut();
  }
}
function ns(e, t, l, n) {
  const a = t.targetStart = l(""), i = t.targetAnchor = l("");
  return a[ts] = i, e && (n(a, e), n(i, e)), i;
}
const No = Symbol("_leaveCb");
function Ca(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Ca(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Rt(e, t) {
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
function as(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const an = /* @__PURE__ */ new WeakMap();
function Sl(e, t, l, n, a = !1) {
  if (me(e)) {
    e.forEach(
      (y, x) => Sl(
        y,
        t && (me(t) ? t[x] : t),
        l,
        n,
        a
      )
    );
    return;
  }
  if (ol(n) && !a) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && Sl(e, t, l, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? Pn(n.component) : n.el, s = a ? null : i, { i: o, r } = e, u = t && t.r, v = o.refs === Ve ? o.refs = {} : o.refs, p = o.setupState, m = Oe(p), g = p === Ve ? Ti : (y) => Ie(m, y);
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
    _l(r, o, 12, [s, v]);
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
kn().requestIdleCallback;
kn().cancelIdleCallback;
const ol = (e) => !!e.type.__asyncLoader, is = (e) => e.type.__isKeepAlive;
function Do(e, t) {
  ss(e, "a", t);
}
function Fo(e, t) {
  ss(e, "da", t);
}
function ss(e, t, l = Ge) {
  const n = e.__wdc || (e.__wdc = () => {
    let a = l;
    for (; a; ) {
      if (a.isDeactivated)
        return;
      a = a.parent;
    }
    return e();
  });
  if (xn(t, n, l), l) {
    let a = l.parent;
    for (; a && a.parent; )
      is(a.parent.vnode) && Lo(n, t, l, a), a = a.parent;
  }
}
function Lo(e, t, l, n) {
  const a = xn(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  ml(() => {
    fa(n[t], a);
  }, l);
}
function xn(e, t, l = Ge, n = !1) {
  if (l) {
    const a = l[e] || (l[e] = []), i = t.__weh || (t.__weh = (...s) => {
      At();
      const o = Nl(l), r = wt(t, l, e, s);
      return o(), Ut(), r;
    });
    return n ? a.unshift(i) : a.push(i), i;
  }
}
const _t = (e) => (t, l = Ge) => {
  (!Ml || e === "sp") && xn(e, (...n) => t(...n), l);
}, Bo = _t("bm"), jt = _t("m"), qo = _t(
  "bu"
), zo = _t("u"), Ho = _t(
  "bum"
), ml = _t("um"), Ko = _t(
  "sp"
), Wo = _t("rtg"), Jo = _t("rtc");
function Go(e, t = Ge) {
  xn("ec", e, t);
}
const Xo = "components";
function os(e, t) {
  return Zo(Xo, e, !0, t) || e;
}
const Yo = Symbol.for("v-ndc");
function Zo(e, t, l = !0, n = !1) {
  const a = Ke || Ge;
  if (a) {
    const i = a.type;
    {
      const o = Dr(
        i,
        !1
      );
      if (o && (o === t || o === rt(t) || o === yn(rt(t))))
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
  return e && (e[t] || e[rt(t)] || e[yn(rt(t))]);
}
function ee(e, t, l, n) {
  let a;
  const i = l, s = me(e);
  if (s || Be(e)) {
    const o = s && il(e);
    let r = !1, u = !1;
    o && (r = !ct(e), u = Bt(e), e = $n(e)), a = new Array(e.length);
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
  } else if (Re(e))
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
  if (Ke.ce || Ke.parent && ol(Ke.parent) && Ke.parent.ce) {
    const u = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), c(), Ae(
      M,
      null,
      [oe("slot", l, n && n())],
      u ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), c();
  const s = i && rs(i(l)), o = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, r = Ae(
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
function rs(e) {
  return e.some((t) => El(t) ? !(t.type === Et || t.type === M && !rs(t.children)) : !0) ? e : null;
}
const Zn = (e) => e ? Vs(e) ? Pn(e) : Zn(e.parent) : null, xl = (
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
    $parent: (e) => Zn(e.parent),
    $root: (e) => Zn(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => cs(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      $a(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Sn.bind(e.proxy)),
    $watch: (e) => wr.bind(e)
  })
), jn = (e, t) => e !== Ve && !e.__isScriptSetup && Ie(e, t), Qo = {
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
        if (jn(n, t))
          return s[t] = 1, n[t];
        if (a !== Ve && Ie(a, t))
          return s[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (u = e.propsOptions[0]) && Ie(u, t)
        )
          return s[t] = 3, i[t];
        if (l !== Ve && Ie(l, t))
          return s[t] = 4, l[t];
        Qn && (s[t] = 0);
      }
    }
    const v = xl[t];
    let p, m;
    if (v)
      return t === "$attrs" && Je(e.attrs, "get", ""), v(e);
    if (
      // css module (injected by vue-loader)
      (p = o.__cssModules) && (p = p[t])
    )
      return p;
    if (l !== Ve && Ie(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      m = r.config.globalProperties, Ie(m, t)
    )
      return m[t];
  },
  set({ _: e }, t, l) {
    const { data: n, setupState: a, ctx: i } = e;
    return jn(a, t) ? (a[t] = l, !0) : n !== Ve && Ie(n, t) ? (n[t] = l, !0) : Ie(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: n, appContext: a, propsOptions: i, type: s }
  }, o) {
    let r, u;
    return !!(l[o] || e !== Ve && o[0] !== "$" && Ie(e, o) || jn(t, o) || (r = i[0]) && Ie(r, o) || Ie(n, o) || Ie(xl, o) || Ie(a.config.globalProperties, o) || (u = s.__cssModules) && u[o]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : Ie(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function sn(e) {
  return me(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function ut(e, t) {
  return !e || !t ? e || t : me(e) && me(t) ? e.concat(t) : We({}, sn(e), sn(t));
}
let Qn = !0;
function er(e) {
  const t = cs(e), l = e.proxy, n = e.ctx;
  Qn = !1, t.beforeCreate && za(t.beforeCreate, e, "bc");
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
    render: ie,
    renderTracked: ue,
    renderTriggered: le,
    errorCaptured: be,
    serverPrefetch: ye,
    // public API
    expose: $e,
    inheritAttrs: xe,
    // assets
    components: E,
    directives: N,
    filters: R
  } = t;
  if (u && tr(u, n, null), s)
    for (const $ in s) {
      const k = s[$];
      ke(k) && (n[$] = k.bind(l));
    }
  if (a) {
    const $ = a.call(l, l);
    Re($) && (e.data = ya($));
  }
  if (Qn = !0, i)
    for (const $ in i) {
      const k = i[$], C = ke(k) ? k.bind(l, l) : ke(k.get) ? k.get.bind(l, l) : kt, D = !ke(k) && ke(k.set) ? k.set.bind(l) : kt, ge = se({
        get: C,
        set: D
      });
      Object.defineProperty(n, $, {
        enumerable: !0,
        configurable: !0,
        get: () => ge.value,
        set: (Ne) => ge.value = Ne
      });
    }
  if (o)
    for (const $ in o)
      us(o[$], n, l, $);
  if (r) {
    const $ = ke(r) ? r.call(l) : r;
    Reflect.ownKeys($).forEach((k) => {
      or(k, $[k]);
    });
  }
  v && za(v, e, "c");
  function F($, k) {
    me(k) ? k.forEach((C) => $(C.bind(l))) : k && $(k.bind(l));
  }
  if (F(Bo, p), F(jt, m), F(qo, g), F(zo, y), F(Do, x), F(Fo, A), F(Go, be), F(Jo, ue), F(Wo, le), F(Ho, te), F(ml, I), F(Ko, ye), me($e))
    if ($e.length) {
      const $ = e.exposed || (e.exposed = {});
      $e.forEach((k) => {
        Object.defineProperty($, k, {
          get: () => l[k],
          set: (C) => l[k] = C,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  ie && e.render === kt && (e.render = ie), xe != null && (e.inheritAttrs = xe), E && (e.components = E), N && (e.directives = N), ye && as(e);
}
function tr(e, t, l = kt) {
  me(e) && (e = ea(e));
  for (const n in e) {
    const a = e[n];
    let i;
    Re(a) ? "default" in a ? i = Gl(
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
function us(e, t, l, n) {
  let a = n.includes(".") ? ws(l, n) : () => l[n];
  if (Be(e)) {
    const i = t[e];
    ke(i) && Fe(a, i);
  } else if (ke(e))
    Fe(a, e.bind(l));
  else if (Re(e))
    if (me(e))
      e.forEach((i) => us(i, t, l, n));
    else {
      const i = ke(e.handler) ? e.handler.bind(l) : t[e.handler];
      ke(i) && Fe(a, i, e);
    }
}
function cs(e) {
  const t = e.type, { mixins: l, extends: n } = t, {
    mixins: a,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, o = i.get(t);
  let r;
  return o ? r = o : !a.length && !l && !n ? r = t : (r = {}, a.length && a.forEach(
    (u) => on(r, u, s, !0)
  ), on(r, t, s)), Re(t) && i.set(t, r), r;
}
function on(e, t, l, n = !1) {
  const { mixins: a, extends: i } = t;
  i && on(e, i, l, !0), a && a.forEach(
    (s) => on(e, s, l, !0)
  );
  for (const s in t)
    if (!(n && s === "expose")) {
      const o = lr[s] || l && l[s];
      e[s] = o ? o(e[s], t[s]) : t[s];
    }
  return e;
}
const lr = {
  data: Ha,
  props: Ka,
  emits: Ka,
  // objects
  methods: yl,
  computed: yl,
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
  components: yl,
  directives: yl,
  // watch
  watch: ar,
  // provide / inject
  provide: Ha,
  inject: nr
};
function Ha(e, t) {
  return t ? e ? function() {
    return We(
      ke(e) ? e.call(this, this) : e,
      ke(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function nr(e, t) {
  return yl(ea(e), ea(t));
}
function ea(e) {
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
function yl(e, t) {
  return e ? We(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ka(e, t) {
  return e ? me(e) && me(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : We(
    /* @__PURE__ */ Object.create(null),
    sn(e),
    sn(t ?? {})
  ) : t;
}
function ar(e, t) {
  if (!e) return t;
  if (!t) return e;
  const l = We(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    l[n] = Ye(e[n], t[n]);
  return l;
}
function ds() {
  return {
    app: null,
    config: {
      isNativeTag: Ti,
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
let ir = 0;
function sr(e, t) {
  return function(n, a = null) {
    ke(n) || (n = We({}, n)), a != null && !Re(a) && (a = null);
    const i = ds(), s = /* @__PURE__ */ new WeakSet(), o = [];
    let r = !1;
    const u = i.app = {
      _uid: ir++,
      _component: n,
      _props: a,
      _container: null,
      _context: i,
      _instance: null,
      version: Lr,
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
          const g = u._ceVNode || oe(n, a);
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
        const p = rl;
        rl = u;
        try {
          return v();
        } finally {
          rl = p;
        }
      }
    };
    return u;
  };
}
let rl = null;
function or(e, t) {
  if (Ge) {
    let l = Ge.provides;
    const n = Ge.parent && Ge.parent.provides;
    n === l && (l = Ge.provides = Object.create(n)), l[e] = t;
  }
}
function Gl(e, t, l = !1) {
  const n = Oa();
  if (n || rl) {
    let a = rl ? rl._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return l && ke(t) ? t.call(n && n.proxy) : t;
  }
}
const fs = {}, vs = () => Object.create(fs), ms = (e) => Object.getPrototypeOf(e) === fs;
function rr(e, t, l, n = !1) {
  const a = {}, i = vs();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), hs(e, t, a, i);
  for (const s in e.propsOptions[0])
    s in a || (a[s] = void 0);
  l ? e.props = n ? a : $o(a) : e.type.props ? e.props = a : e.props = i, e.attrs = i;
}
function ur(e, t, l, n) {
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
        if (Tn(e.emitsOptions, m))
          continue;
        const g = t[m];
        if (r)
          if (Ie(i, m))
            g !== i[m] && (i[m] = g, u = !0);
          else {
            const y = rt(m);
            a[y] = ta(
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
    hs(e, t, a, i) && (u = !0);
    let v;
    for (const p in o)
      (!t || // for camelCase
      !Ie(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((v = Mt(p)) === p || !Ie(t, v))) && (r ? l && // for camelCase
      (l[p] !== void 0 || // for kebab-case
      l[v] !== void 0) && (a[p] = ta(
        r,
        o,
        p,
        void 0,
        e,
        !0
      )) : delete a[p]);
    if (i !== o)
      for (const p in i)
        (!t || !Ie(t, p)) && (delete i[p], u = !0);
  }
  u && Pt(e.attrs, "set", "");
}
function hs(e, t, l, n) {
  const [a, i] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let r in t) {
      if (kl(r))
        continue;
      const u = t[r];
      let v;
      a && Ie(a, v = rt(r)) ? !i || !i.includes(v) ? l[v] = u : (o || (o = {}))[v] = u : Tn(e.emitsOptions, r) || (!(r in n) || u !== n[r]) && (n[r] = u, s = !0);
    }
  if (i) {
    const r = Oe(l), u = o || Ve;
    for (let v = 0; v < i.length; v++) {
      const p = i[v];
      l[p] = ta(
        a,
        r,
        p,
        u[p],
        e,
        !Ie(u, p)
      );
    }
  }
  return s;
}
function ta(e, t, l, n, a, i) {
  const s = e[l];
  if (s != null) {
    const o = Ie(s, "default");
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
    ] && (n === "" || n === Mt(l)) && (n = !0));
  }
  return n;
}
const cr = /* @__PURE__ */ new WeakMap();
function ps(e, t, l = !1) {
  const n = l ? cr : t.propsCache, a = n.get(e);
  if (a)
    return a;
  const i = e.props, s = {}, o = [];
  let r = !1;
  if (!ke(e)) {
    const v = (p) => {
      r = !0;
      const [m, g] = ps(p, t, !0);
      We(s, m), g && o.push(...g);
    };
    !l && t.mixins.length && t.mixins.forEach(v), e.extends && v(e.extends), e.mixins && e.mixins.forEach(v);
  }
  if (!i && !r)
    return Re(e) && n.set(e, nl), nl;
  if (me(i))
    for (let v = 0; v < i.length; v++) {
      const p = rt(i[v]);
      Wa(p) && (s[p] = Ve);
    }
  else if (i)
    for (const v in i) {
      const p = rt(v);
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
        ] = A, (x || Ie(g, "default")) && o.push(p);
      }
    }
  const u = [s, o];
  return Re(e) && n.set(e, u), u;
}
function Wa(e) {
  return e[0] !== "$" && !kl(e);
}
const Sa = (e) => e === "_" || e === "_ctx" || e === "$stable", xa = (e) => me(e) ? e.map(yt) : [yt(e)], dr = (e, t, l) => {
  if (t._n)
    return t;
  const n = De((...a) => xa(t(...a)), l);
  return n._c = !1, n;
}, gs = (e, t, l) => {
  const n = e._ctx;
  for (const a in e) {
    if (Sa(a)) continue;
    const i = e[a];
    if (ke(i))
      t[a] = dr(a, i, n);
    else if (i != null) {
      const s = xa(i);
      t[a] = () => s;
    }
  }
}, bs = (e, t) => {
  const l = xa(t);
  e.slots.default = () => l;
}, ys = (e, t, l) => {
  for (const n in t)
    (l || !Sa(n)) && (e[n] = t[n]);
}, fr = (e, t, l) => {
  const n = e.slots = vs();
  if (e.vnode.shapeFlag & 32) {
    const a = t._;
    a ? (ys(n, t, l), l && Ii(n, "_", a, !0)) : gs(t, n);
  } else t && bs(e, t);
}, vr = (e, t, l) => {
  const { vnode: n, slots: a } = e;
  let i = !0, s = Ve;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? l && o === 1 ? i = !1 : ys(a, t, l) : (i = !t.$stable, gs(t, a)), s = t;
  } else t && (bs(e, t), s = { default: 1 });
  if (i)
    for (const o in a)
      !Sa(o) && s[o] == null && delete a[o];
}, Ze = Pr;
function mr(e) {
  return hr(e);
}
function hr(e, t) {
  const l = kn();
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
  } = e, x = (b, w, V, B = null, L = null, _ = null, X = void 0, J = null, K = !!w.dynamicChildren) => {
    if (b === w)
      return;
    b && !pl(b, w) && (B = re(b), Ne(b, L, _, !0), b = null), w.patchFlag === -2 && (K = !1, w.dynamicChildren = null);
    const { type: z, ref: ve, shapeFlag: Q } = w;
    switch (z) {
      case Vn:
        A(b, w, V, B);
        break;
      case Et:
        j(b, w, V, B);
        break;
      case Dn:
        b == null && te(w, V, B, X);
        break;
      case M:
        E(
          b,
          w,
          V,
          B,
          L,
          _,
          X,
          J,
          K
        );
        break;
      default:
        Q & 1 ? ie(
          b,
          w,
          V,
          B,
          L,
          _,
          X,
          J,
          K
        ) : Q & 6 ? N(
          b,
          w,
          V,
          B,
          L,
          _,
          X,
          J,
          K
        ) : (Q & 64 || Q & 128) && z.process(
          b,
          w,
          V,
          B,
          L,
          _,
          X,
          J,
          K,
          ae
        );
    }
    ve != null && L ? Sl(ve, b && b.ref, _, w || b, !w) : ve == null && b && b.ref != null && Sl(b.ref, null, _, b, !0);
  }, A = (b, w, V, B) => {
    if (b == null)
      n(
        w.el = o(w.children),
        V,
        B
      );
    else {
      const L = w.el = b.el;
      w.children !== b.children && u(L, w.children);
    }
  }, j = (b, w, V, B) => {
    b == null ? n(
      w.el = r(w.children || ""),
      V,
      B
    ) : w.el = b.el;
  }, te = (b, w, V, B) => {
    [b.el, b.anchor] = y(
      b.children,
      w,
      V,
      B,
      b.el,
      b.anchor
    );
  }, W = ({ el: b, anchor: w }, V, B) => {
    let L;
    for (; b && b !== w; )
      L = m(b), n(b, V, B), b = L;
    n(w, V, B);
  }, I = ({ el: b, anchor: w }) => {
    let V;
    for (; b && b !== w; )
      V = m(b), a(b), b = V;
    a(w);
  }, ie = (b, w, V, B, L, _, X, J, K) => {
    w.type === "svg" ? X = "svg" : w.type === "math" && (X = "mathml"), b == null ? ue(
      w,
      V,
      B,
      L,
      _,
      X,
      J,
      K
    ) : ye(
      b,
      w,
      L,
      _,
      X,
      J,
      K
    );
  }, ue = (b, w, V, B, L, _, X, J) => {
    let K, z;
    const { props: ve, shapeFlag: Q, transition: ce, dirs: he } = b;
    if (K = b.el = s(
      b.type,
      _,
      ve && ve.is,
      ve
    ), Q & 8 ? v(K, b.children) : Q & 16 && be(
      b.children,
      K,
      null,
      B,
      L,
      Nn(b, _),
      X,
      J
    ), he && Ht(b, null, B, "created"), le(K, b, b.scopeId, X, B), ve) {
      for (const Ue in ve)
        Ue !== "value" && !kl(Ue) && i(K, Ue, null, ve[Ue], _, B);
      "value" in ve && i(K, "value", null, ve.value, _), (z = ve.onVnodeBeforeMount) && ht(z, B, b);
    }
    he && Ht(b, null, B, "beforeMount");
    const we = pr(L, ce);
    we && ce.beforeEnter(K), n(K, w, V), ((z = ve && ve.onVnodeMounted) || we || he) && Ze(() => {
      z && ht(z, B, b), we && ce.enter(K), he && Ht(b, null, B, "mounted");
    }, L);
  }, le = (b, w, V, B, L) => {
    if (V && g(b, V), B)
      for (let _ = 0; _ < B.length; _++)
        g(b, B[_]);
    if (L) {
      let _ = L.subTree;
      if (w === _ || Ss(_.type) && (_.ssContent === w || _.ssFallback === w)) {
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
  }, be = (b, w, V, B, L, _, X, J, K = 0) => {
    for (let z = K; z < b.length; z++) {
      const ve = b[z] = J ? Dt(b[z]) : yt(b[z]);
      x(
        null,
        ve,
        w,
        V,
        B,
        L,
        _,
        X,
        J
      );
    }
  }, ye = (b, w, V, B, L, _, X) => {
    const J = w.el = b.el;
    let { patchFlag: K, dynamicChildren: z, dirs: ve } = w;
    K |= b.patchFlag & 16;
    const Q = b.props || Ve, ce = w.props || Ve;
    let he;
    if (V && Kt(V, !1), (he = ce.onVnodeBeforeUpdate) && ht(he, V, w, b), ve && Ht(w, b, V, "beforeUpdate"), V && Kt(V, !0), (Q.innerHTML && ce.innerHTML == null || Q.textContent && ce.textContent == null) && v(J, ""), z ? $e(
      b.dynamicChildren,
      z,
      J,
      V,
      B,
      Nn(w, L),
      _
    ) : X || k(
      b,
      w,
      J,
      null,
      V,
      B,
      Nn(w, L),
      _,
      !1
    ), K > 0) {
      if (K & 16)
        xe(J, Q, ce, V, L);
      else if (K & 2 && Q.class !== ce.class && i(J, "class", null, ce.class, L), K & 4 && i(J, "style", Q.style, ce.style, L), K & 8) {
        const we = w.dynamicProps;
        for (let Ue = 0; Ue < we.length; Ue++) {
          const Se = we[Ue], q = Q[Se], O = ce[Se];
          (O !== q || Se === "value") && i(J, Se, q, O, L, V);
        }
      }
      K & 1 && b.children !== w.children && v(J, w.children);
    } else !X && z == null && xe(J, Q, ce, V, L);
    ((he = ce.onVnodeUpdated) || ve) && Ze(() => {
      he && ht(he, V, w, b), ve && Ht(w, b, V, "updated");
    }, B);
  }, $e = (b, w, V, B, L, _, X) => {
    for (let J = 0; J < w.length; J++) {
      const K = b[J], z = w[J], ve = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        K.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (K.type === M || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !pl(K, z) || // - In the case of a component, it could contain anything.
        K.shapeFlag & 198) ? p(K.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          V
        )
      );
      x(
        K,
        z,
        ve,
        null,
        B,
        L,
        _,
        X,
        !0
      );
    }
  }, xe = (b, w, V, B, L) => {
    if (w !== V) {
      if (w !== Ve)
        for (const _ in w)
          !kl(_) && !(_ in V) && i(
            b,
            _,
            w[_],
            null,
            L,
            B
          );
      for (const _ in V) {
        if (kl(_)) continue;
        const X = V[_], J = w[_];
        X !== J && _ !== "value" && i(b, _, J, X, L, B);
      }
      "value" in V && i(b, "value", w.value, V.value, L);
    }
  }, E = (b, w, V, B, L, _, X, J, K) => {
    const z = w.el = b ? b.el : o(""), ve = w.anchor = b ? b.anchor : o("");
    let { patchFlag: Q, dynamicChildren: ce, slotScopeIds: he } = w;
    he && (J = J ? J.concat(he) : he), b == null ? (n(z, V, B), n(ve, V, B), be(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      w.children || [],
      V,
      ve,
      L,
      _,
      X,
      J,
      K
    )) : Q > 0 && Q & 64 && ce && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    b.dynamicChildren ? ($e(
      b.dynamicChildren,
      ce,
      V,
      L,
      _,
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
      V,
      ve,
      L,
      _,
      X,
      J,
      K
    );
  }, N = (b, w, V, B, L, _, X, J, K) => {
    w.slotScopeIds = J, b == null ? w.shapeFlag & 512 ? L.ctx.activate(
      w,
      V,
      B,
      X,
      K
    ) : R(
      w,
      V,
      B,
      L,
      _,
      X,
      K
    ) : H(b, w, K);
  }, R = (b, w, V, B, L, _, X) => {
    const J = b.component = Mr(
      b,
      B,
      L
    );
    if (is(b) && (J.ctx.renderer = ae), Rr(J, !1, X), J.asyncDep) {
      if (L && L.registerDep(J, F, X), !b.el) {
        const K = J.subTree = oe(Et);
        j(null, K, w, V), b.placeholder = K.el;
      }
    } else
      F(
        J,
        b,
        w,
        V,
        L,
        _,
        X
      );
  }, H = (b, w, V) => {
    const B = w.component = b.component;
    if (Tr(b, w, V))
      if (B.asyncDep && !B.asyncResolved) {
        $(B, w, V);
        return;
      } else
        B.next = w, B.update();
    else
      w.el = b.el, B.vnode = w;
  }, F = (b, w, V, B, L, _, X) => {
    const J = () => {
      if (b.isMounted) {
        let { next: Q, bu: ce, u: he, parent: we, vnode: Ue } = b;
        {
          const de = ks(b);
          if (de) {
            Q && (Q.el = Ue.el, $(b, Q, X)), de.asyncDep.then(() => {
              b.isUnmounted || J();
            });
            return;
          }
        }
        let Se = Q, q;
        Kt(b, !1), Q ? (Q.el = Ue.el, $(b, Q, X)) : Q = Ue, ce && Wl(ce), (q = Q.props && Q.props.onVnodeBeforeUpdate) && ht(q, we, Q, Ue), Kt(b, !0);
        const O = Ga(b), S = b.subTree;
        b.subTree = O, x(
          S,
          O,
          // parent may have changed if it's in a teleport
          p(S.el),
          // anchor may have changed if it's in a fragment
          re(S),
          b,
          L,
          _
        ), Q.el = O.el, Se === null && Vr(b, O.el), he && Ze(he, L), (q = Q.props && Q.props.onVnodeUpdated) && Ze(
          () => ht(q, we, Q, Ue),
          L
        );
      } else {
        let Q;
        const { el: ce, props: he } = w, { bm: we, m: Ue, parent: Se, root: q, type: O } = b, S = ol(w);
        Kt(b, !1), we && Wl(we), !S && (Q = he && he.onVnodeBeforeMount) && ht(Q, Se, w), Kt(b, !0);
        {
          q.ce && // @ts-expect-error _def is private
          q.ce._def.shadowRoot !== !1 && q.ce._injectChildStyle(O);
          const de = b.subTree = Ga(b);
          x(
            null,
            de,
            V,
            B,
            b,
            L,
            _
          ), w.el = de.el;
        }
        if (Ue && Ze(Ue, L), !S && (Q = he && he.onVnodeMounted)) {
          const de = w;
          Ze(
            () => ht(Q, Se, de),
            L
          );
        }
        (w.shapeFlag & 256 || Se && ol(Se.vnode) && Se.vnode.shapeFlag & 256) && b.a && Ze(b.a, L), b.isMounted = !0, w = V = B = null;
      }
    };
    b.scope.on();
    const K = b.effect = new Mi(J);
    b.scope.off();
    const z = b.update = K.run.bind(K), ve = b.job = K.runIfDirty.bind(K);
    ve.i = b, ve.id = b.uid, K.scheduler = () => $a(ve), Kt(b, !0), z();
  }, $ = (b, w, V) => {
    w.component = b;
    const B = b.vnode.props;
    b.vnode = w, b.next = null, ur(b, w.props, B, V), vr(b, w.children, V), At(), Na(b), Ut();
  }, k = (b, w, V, B, L, _, X, J, K = !1) => {
    const z = b && b.children, ve = b ? b.shapeFlag : 0, Q = w.children, { patchFlag: ce, shapeFlag: he } = w;
    if (ce > 0) {
      if (ce & 128) {
        D(
          z,
          Q,
          V,
          B,
          L,
          _,
          X,
          J,
          K
        );
        return;
      } else if (ce & 256) {
        C(
          z,
          Q,
          V,
          B,
          L,
          _,
          X,
          J,
          K
        );
        return;
      }
    }
    he & 8 ? (ve & 16 && Y(z, L, _), Q !== z && v(V, Q)) : ve & 16 ? he & 16 ? D(
      z,
      Q,
      V,
      B,
      L,
      _,
      X,
      J,
      K
    ) : Y(z, L, _, !0) : (ve & 8 && v(V, ""), he & 16 && be(
      Q,
      V,
      B,
      L,
      _,
      X,
      J,
      K
    ));
  }, C = (b, w, V, B, L, _, X, J, K) => {
    b = b || nl, w = w || nl;
    const z = b.length, ve = w.length, Q = Math.min(z, ve);
    let ce;
    for (ce = 0; ce < Q; ce++) {
      const he = w[ce] = K ? Dt(w[ce]) : yt(w[ce]);
      x(
        b[ce],
        he,
        V,
        null,
        L,
        _,
        X,
        J,
        K
      );
    }
    z > ve ? Y(
      b,
      L,
      _,
      !0,
      !1,
      Q
    ) : be(
      w,
      V,
      B,
      L,
      _,
      X,
      J,
      K,
      Q
    );
  }, D = (b, w, V, B, L, _, X, J, K) => {
    let z = 0;
    const ve = w.length;
    let Q = b.length - 1, ce = ve - 1;
    for (; z <= Q && z <= ce; ) {
      const he = b[z], we = w[z] = K ? Dt(w[z]) : yt(w[z]);
      if (pl(he, we))
        x(
          he,
          we,
          V,
          null,
          L,
          _,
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
      if (pl(he, we))
        x(
          he,
          we,
          V,
          null,
          L,
          _,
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
            V,
            we,
            L,
            _,
            X,
            J,
            K
          ), z++;
      }
    } else if (z > ce)
      for (; z <= Q; )
        Ne(b[z], L, _, !0), z++;
    else {
      const he = z, we = z, Ue = /* @__PURE__ */ new Map();
      for (z = we; z <= ce; z++) {
        const _e = w[z] = K ? Dt(w[z]) : yt(w[z]);
        _e.key != null && Ue.set(_e.key, z);
      }
      let Se, q = 0;
      const O = ce - we + 1;
      let S = !1, de = 0;
      const qe = new Array(O);
      for (z = 0; z < O; z++) qe[z] = 0;
      for (z = he; z <= Q; z++) {
        const _e = b[z];
        if (q >= O) {
          Ne(_e, L, _, !0);
          continue;
        }
        let ze;
        if (_e.key != null)
          ze = Ue.get(_e.key);
        else
          for (Se = we; Se <= ce; Se++)
            if (qe[Se - we] === 0 && pl(_e, w[Se])) {
              ze = Se;
              break;
            }
        ze === void 0 ? Ne(_e, L, _, !0) : (qe[ze - we] = z + 1, ze >= de ? de = ze : S = !0, x(
          _e,
          w[ze],
          V,
          null,
          L,
          _,
          X,
          J,
          K
        ), q++);
      }
      const Ct = S ? gr(qe) : nl;
      for (Se = Ct.length - 1, z = O - 1; z >= 0; z--) {
        const _e = we + z, ze = w[_e], Ua = w[_e + 1], Ea = _e + 1 < ve ? (
          // #13559, fallback to el placeholder for unresolved async component
          Ua.el || Ua.placeholder
        ) : B;
        qe[z] === 0 ? x(
          null,
          ze,
          V,
          Ea,
          L,
          _,
          X,
          J,
          K
        ) : S && (Se < 0 || z !== Ct[Se] ? ge(ze, V, Ea, 2) : Se--);
      }
    }
  }, ge = (b, w, V, B, L = null) => {
    const { el: _, type: X, transition: J, children: K, shapeFlag: z } = b;
    if (z & 6) {
      ge(b.component.subTree, w, V, B);
      return;
    }
    if (z & 128) {
      b.suspense.move(w, V, B);
      return;
    }
    if (z & 64) {
      X.move(b, w, V, ae);
      return;
    }
    if (X === M) {
      n(_, w, V);
      for (let Q = 0; Q < K.length; Q++)
        ge(K[Q], w, V, B);
      n(b.anchor, w, V);
      return;
    }
    if (X === Dn) {
      W(b, w, V);
      return;
    }
    if (B !== 2 && z & 1 && J)
      if (B === 0)
        J.beforeEnter(_), n(_, w, V), Ze(() => J.enter(_), L);
      else {
        const { leave: Q, delayLeave: ce, afterLeave: he } = J, we = () => {
          b.ctx.isUnmounted ? a(_) : n(_, w, V);
        }, Ue = () => {
          _._isLeaving && _[No](
            !0
            /* cancelled */
          ), Q(_, () => {
            we(), he && he();
          });
        };
        ce ? ce(_, we, Ue) : Ue();
      }
    else
      n(_, w, V);
  }, Ne = (b, w, V, B = !1, L = !1) => {
    const {
      type: _,
      props: X,
      ref: J,
      children: K,
      dynamicChildren: z,
      shapeFlag: ve,
      patchFlag: Q,
      dirs: ce,
      cacheIndex: he
    } = b;
    if (Q === -2 && (L = !1), J != null && (At(), Sl(J, null, V, b, !0), Ut()), he != null && (w.renderCache[he] = void 0), ve & 256) {
      w.ctx.deactivate(b);
      return;
    }
    const we = ve & 1 && ce, Ue = !ol(b);
    let Se;
    if (Ue && (Se = X && X.onVnodeBeforeUnmount) && ht(Se, w, b), ve & 6)
      U(b.component, V, B);
    else {
      if (ve & 128) {
        b.suspense.unmount(V, B);
        return;
      }
      we && Ht(b, null, w, "beforeUnmount"), ve & 64 ? b.type.remove(
        b,
        w,
        V,
        ae,
        B
      ) : z && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !z.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (_ !== M || Q > 0 && Q & 64) ? Y(
        z,
        w,
        V,
        !1,
        !0
      ) : (_ === M && Q & 384 || !L && ve & 16) && Y(K, w, V), B && zt(b);
    }
    (Ue && (Se = X && X.onVnodeUnmounted) || we) && Ze(() => {
      Se && ht(Se, w, b), we && Ht(b, null, w, "unmounted");
    }, V);
  }, zt = (b) => {
    const { type: w, el: V, anchor: B, transition: L } = b;
    if (w === M) {
      ft(V, B);
      return;
    }
    if (w === Dn) {
      I(b);
      return;
    }
    const _ = () => {
      a(V), L && !L.persisted && L.afterLeave && L.afterLeave();
    };
    if (b.shapeFlag & 1 && L && !L.persisted) {
      const { leave: X, delayLeave: J } = L, K = () => X(V, _);
      J ? J(b.el, _, K) : K();
    } else
      _();
  }, ft = (b, w) => {
    let V;
    for (; b !== w; )
      V = m(b), a(b), b = V;
    a(w);
  }, U = (b, w, V) => {
    const { bum: B, scope: L, job: _, subTree: X, um: J, m: K, a: z } = b;
    Ja(K), Ja(z), B && Wl(B), L.stop(), _ && (_.flags |= 8, Ne(X, b, w, V)), J && Ze(J, w), Ze(() => {
      b.isUnmounted = !0;
    }, w);
  }, Y = (b, w, V, B = !1, L = !1, _ = 0) => {
    for (let X = _; X < b.length; X++)
      Ne(b[X], w, V, B, L);
  }, re = (b) => {
    if (b.shapeFlag & 6)
      return re(b.component.subTree);
    if (b.shapeFlag & 128)
      return b.suspense.next();
    const w = m(b.anchor || b.el), V = w && w[ts];
    return V ? m(V) : w;
  };
  let pe = !1;
  const Te = (b, w, V) => {
    b == null ? w._vnode && Ne(w._vnode, null, null, !0) : x(
      w._vnode || null,
      b,
      w,
      null,
      null,
      null,
      V
    ), w._vnode = b, pe || (pe = !0, Na(), Zi(), pe = !1);
  }, ae = {
    p: x,
    um: Ne,
    m: ge,
    r: zt,
    mt: R,
    mc: be,
    pc: k,
    pbc: $e,
    n: re,
    o: e
  };
  return {
    render: Te,
    hydrate: void 0,
    createApp: sr(Te)
  };
}
function Nn({ type: e, props: t }, l) {
  return l === "svg" && e === "foreignObject" || l === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : l;
}
function Kt({ effect: e, job: t }, l) {
  l ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function pr(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ta(e, t, l = !1) {
  const n = e.children, a = t.children;
  if (me(n) && me(a))
    for (let i = 0; i < n.length; i++) {
      const s = n[i];
      let o = a[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = a[i] = Dt(a[i]), o.el = s.el), !l && o.patchFlag !== -2 && Ta(s, o)), o.type === Vn && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = s.el), o.type === Et && !o.el && (o.el = s.el);
    }
}
function gr(e) {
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
function ks(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : ks(t);
}
function Ja(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const br = Symbol.for("v-scx"), yr = () => Gl(br);
function kr(e, t) {
  return Va(
    e,
    null,
    { flush: "sync" }
  );
}
function Fe(e, t, l) {
  return Va(e, t, l);
}
function Va(e, t, l = Ve) {
  const { immediate: n, deep: a, flush: i, once: s } = l, o = We({}, l), r = t && n || !t && i !== "post";
  let u;
  if (Ml) {
    if (i === "sync") {
      const g = yr();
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
    y ? g() : $a(g);
  }), o.augmentJob = (g) => {
    t && (g.flags |= 4), p && (g.flags |= 2, v && (g.id = v.uid, g.i = v));
  };
  const m = Ao(e, t, o);
  return Ml && (u ? u.push(m) : r && m()), m;
}
function wr(e, t, l) {
  const n = this.proxy, a = Be(e) ? e.includes(".") ? ws(n, e) : () => n[e] : e.bind(n, n);
  let i;
  ke(t) ? i = t : (i = t.handler, l = t);
  const s = Nl(this), o = Va(a, i.bind(n), l);
  return s(), o;
}
function ws(e, t) {
  const l = t.split(".");
  return () => {
    let n = e;
    for (let a = 0; a < l.length && n; a++)
      n = n[l[a]];
    return n;
  };
}
function $t(e, t, l = Ve) {
  const n = Oa(), a = rt(t), i = Mt(t), s = $s(e, a), o = Vo((r, u) => {
    let v, p = Ve, m;
    return kr(() => {
      const g = e[a];
      nt(v, g) && (v = g, u());
    }), {
      get() {
        return r(), l.get ? l.get(v) : v;
      },
      set(g) {
        const y = l.set ? l.set(g) : g;
        if (!nt(y, v) && !(p !== Ve && nt(g, p)))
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
        return r < 2 ? { value: r++ ? s || Ve : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const $s = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${rt(t)}Modifiers`] || e[`${Mt(t)}Modifiers`];
function $r(e, t, ...l) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Ve;
  let a = l;
  const i = t.startsWith("update:"), s = i && $s(n, t.slice(7));
  s && (s.trim && (a = l.map((v) => Be(v) ? v.trim() : v)), s.number && (a = l.map(Ql)));
  let o, r = n[o = Un(t)] || // also try camelCase event handler (#2249)
  n[o = Un(rt(t))];
  !r && i && (r = n[o = Un(Mt(t))]), r && wt(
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
  return !i && !o ? (Re(e) && n.set(e, null), null) : (me(i) ? i.forEach((r) => s[r] = null) : We(s, i), Re(e) && n.set(e, s), s);
}
function Tn(e, t) {
  return !e || !gn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Ie(e, t[0].toLowerCase() + t.slice(1)) || Ie(e, Mt(t)) || Ie(e, t));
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
      const I = a || n, ie = I;
      j = yt(
        u.call(
          ie,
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
      ), te = t.props ? o : Sr(o);
    }
  } catch (I) {
    Tl.length = 0, Cn(I, e, 1), j = oe(Et);
  }
  let W = j;
  if (te && x !== !1) {
    const I = Object.keys(te), { shapeFlag: ie } = W;
    I.length && ie & 7 && (i && I.some(da) && (te = xr(
      te,
      i
    )), W = cl(W, te, !1, !0));
  }
  return l.dirs && (W = cl(W, null, !1, !0), W.dirs = W.dirs ? W.dirs.concat(l.dirs) : l.dirs), l.transition && Ca(W, l.transition), j = W, nn(A), j;
}
const Sr = (e) => {
  let t;
  for (const l in e)
    (l === "class" || l === "style" || gn(l)) && ((t || (t = {}))[l] = e[l]);
  return t;
}, xr = (e, t) => {
  const l = {};
  for (const n in e)
    (!da(n) || !(n.slice(9) in t)) && (l[n] = e[n]);
  return l;
};
function Tr(e, t, l) {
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
        if (s[m] !== n[m] && !Tn(u, m))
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
    if (t[i] !== e[i] && !Tn(l, i))
      return !0;
  }
  return !1;
}
function Vr({ vnode: e, parent: t }, l) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = l, t = t.parent;
    else
      break;
  }
}
const Ss = (e) => e.__isSuspense;
function Pr(e, t) {
  t && t.pendingBranch ? me(e) ? t.effects.push(...e) : t.effects.push(e) : Mo(e);
}
const M = Symbol.for("v-fgt"), Vn = Symbol.for("v-txt"), Et = Symbol.for("v-cmt"), Dn = Symbol.for("v-stc"), Tl = [];
let ot = null;
function c(e = !1) {
  Tl.push(ot = e ? null : []);
}
function Or() {
  Tl.pop(), ot = Tl[Tl.length - 1] || null;
}
let Ul = 1;
function rn(e, t = !1) {
  Ul += e, e < 0 && ot && t && (ot.hasOnce = !0);
}
function xs(e) {
  return e.dynamicChildren = Ul > 0 ? ot || nl : null, Or(), Ul > 0 && ot && ot.push(e), e;
}
function f(e, t, l, n, a, i) {
  return xs(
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
function Ae(e, t, l, n, a) {
  return xs(
    oe(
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
function pl(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Ts = ({ key: e }) => e ?? null, Xl = ({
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
    key: t && Ts(t),
    ref: t && Xl(t),
    scopeId: es,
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
  return o ? (Pa(r, l), i & 128 && e.normalize(r)) : l && (r.shapeFlag |= Be(l) ? 8 : 16), Ul > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  ot && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (r.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  r.patchFlag !== 32 && ot.push(r), r;
}
const oe = Ir;
function Ir(e, t = null, l = null, n = 0, a = null, i = !1) {
  if ((!e || e === Yo) && (e = Et), El(e)) {
    const o = cl(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && Pa(o, l), Ul > 0 && !i && ot && (o.shapeFlag & 6 ? ot[ot.indexOf(e)] = o : ot.push(o)), o.patchFlag = -2, o;
  }
  if (Fr(e) && (e = e.__vccOpts), t) {
    t = Ar(t);
    let { class: o, style: r } = t;
    o && !Be(o) && (t.class = it(o)), Re(r) && (wa(r) && !me(r) && (r = We({}, r)), t.style = Pl(r));
  }
  const s = Be(e) ? 1 : Ss(e) ? 128 : Ro(e) ? 64 : Re(e) ? 4 : ke(e) ? 2 : 0;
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
  return e ? wa(e) || ms(e) ? We({}, e) : e : null;
}
function cl(e, t, l = !1, n = !1) {
  const { props: a, ref: i, patchFlag: s, children: o, transition: r } = e, u = t ? ul(a || {}, t) : a, v = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && Ts(u),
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
    ssContent: e.ssContent && cl(e.ssContent),
    ssFallback: e.ssFallback && cl(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return r && n && Ca(
    v,
    r.clone(v)
  ), v;
}
function G(e = " ", t = 0) {
  return oe(Vn, null, e, t);
}
function P(e = "", t = !1) {
  return t ? (c(), Ae(Et, null, e)) : oe(Et, null, e);
}
function yt(e) {
  return e == null || typeof e == "boolean" ? oe(Et) : me(e) ? oe(
    M,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : El(e) ? Dt(e) : oe(Vn, null, String(e));
}
function Dt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : cl(e);
}
function Pa(e, t) {
  let l = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (me(t))
    l = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), Pa(e, a()), a._c && (a._d = !0));
      return;
    } else {
      l = 32;
      const a = t._;
      !a && !ms(t) ? t._ctx = Ke : a === 3 && Ke && (Ke.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else ke(t) ? (t = { default: t, _ctx: Ke }, l = 32) : (t = String(t), n & 64 ? (l = 16, t = [G(t)]) : l = 8);
  e.children = t, e.shapeFlag |= l;
}
function ul(...e) {
  const t = {};
  for (let l = 0; l < e.length; l++) {
    const n = e[l];
    for (const a in n)
      if (a === "class")
        t.class !== n.class && (t.class = it([t.class, n.class]));
      else if (a === "style")
        t.style = Pl([t.style, n.style]);
      else if (gn(a)) {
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
const Ur = ds();
let Er = 0;
function Mr(e, t, l) {
  const n = e.type, a = (t ? t.appContext : e.appContext) || Ur, i = {
    uid: Er++,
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
    scope: new to(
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
    propsOptions: ps(n, a),
    emitsOptions: Cs(n, a),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Ve,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: Ve,
    data: Ve,
    props: Ve,
    attrs: Ve,
    slots: Ve,
    refs: Ve,
    setupState: Ve,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = $r.bind(null, i), e.ce && e.ce(i), i;
}
let Ge = null;
const Oa = () => Ge || Ke;
let un, la;
{
  const e = kn(), t = (l, n) => {
    let a;
    return (a = e[l]) || (a = e[l] = []), a.push(n), (i) => {
      a.length > 1 ? a.forEach((s) => s(i)) : a[0](i);
    };
  };
  un = t(
    "__VUE_INSTANCE_SETTERS__",
    (l) => Ge = l
  ), la = t(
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
function Vs(e) {
  return e.vnode.shapeFlag & 4;
}
let Ml = !1;
function Rr(e, t = !1, l = !1) {
  t && la(t);
  const { props: n, children: a } = e.vnode, i = Vs(e);
  rr(e, n, i, t), fr(e, a, l || t);
  const s = i ? _r(e, t) : void 0;
  return t && la(!1), s;
}
function _r(e, t) {
  const l = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Qo);
  const { setup: n } = l;
  if (n) {
    At();
    const a = e.setupContext = n.length > 1 ? Nr(e) : null, i = Nl(e), s = _l(
      n,
      e,
      0,
      [
        e.props,
        a
      ]
    ), o = Vi(s);
    if (Ut(), i(), (o || e.sp) && !ol(e) && as(e), o) {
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
  ke(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Re(t) && (e.setupState = Gi(t)), Ps(e);
}
function Ps(e, t, l) {
  const n = e.type;
  e.render || (e.render = n.render || kt);
  {
    const a = Nl(e);
    At();
    try {
      er(e);
    } finally {
      Ut(), a();
    }
  }
}
const jr = {
  get(e, t) {
    return Je(e, "get", ""), e[t];
  }
};
function Nr(e) {
  const t = (l) => {
    e.exposed = l || {};
  };
  return {
    attrs: new Proxy(e.attrs, jr),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Pn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Gi(Co(e.exposed)), {
    get(t, l) {
      if (l in t)
        return t[l];
      if (l in xl)
        return xl[l](e);
    },
    has(t, l) {
      return l in t || l in xl;
    }
  })) : e.proxy;
}
function Dr(e, t = !0) {
  return ke(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Fr(e) {
  return ke(e) && "__vccOpts" in e;
}
const se = (e, t) => Oo(e, t, Ml);
function Z(e, t, l) {
  try {
    rn(-1);
    const n = arguments.length;
    return n === 2 ? Re(t) && !me(t) ? El(t) ? oe(e, null, [t]) : oe(e, t) : oe(e, null, t) : (n > 3 ? l = Array.prototype.slice.call(arguments, 2) : n === 3 && El(l) && (l = [l]), oe(e, t, l));
  } finally {
    rn(1);
  }
}
const Lr = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let na;
const Qa = typeof window < "u" && window.trustedTypes;
if (Qa)
  try {
    na = /* @__PURE__ */ Qa.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Os = na ? (e) => na.createHTML(e) : (e) => e, Br = "http://www.w3.org/2000/svg", qr = "http://www.w3.org/1998/Math/MathML", Tt = typeof document < "u" ? document : null, ei = Tt && /* @__PURE__ */ Tt.createElement("template"), zr = {
  insert: (e, t, l) => {
    t.insertBefore(e, l || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, l, n) => {
    const a = t === "svg" ? Tt.createElementNS(Br, e) : t === "mathml" ? Tt.createElementNS(qr, e) : l ? Tt.createElement(e, { is: l }) : Tt.createElement(e);
    return e === "select" && n && n.multiple != null && a.setAttribute("multiple", n.multiple), a;
  },
  createText: (e) => Tt.createTextNode(e),
  createComment: (e) => Tt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Tt.querySelector(e),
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
      ei.innerHTML = Os(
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
}, Hr = Symbol("_vtc");
function Kr(e, t, l) {
  const n = e[Hr];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : l ? e.setAttribute("class", t) : e.className = t;
}
const cn = Symbol("_vod"), Is = Symbol("_vsh"), Wr = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: l }) {
    e[cn] = e.style.display === "none" ? "" : e.style.display, l && t ? l.beforeEnter(e) : gl(e, t);
  },
  mounted(e, { value: t }, { transition: l }) {
    l && t && l.enter(e);
  },
  updated(e, { value: t, oldValue: l }, { transition: n }) {
    !t != !l && (n ? t ? (n.beforeEnter(e), gl(e, !0), n.enter(e)) : n.leave(e, () => {
      gl(e, !1);
    }) : gl(e, t));
  },
  beforeUnmount(e, { value: t }) {
    gl(e, t);
  }
};
function gl(e, t) {
  e.style.display = t ? e[cn] : "none", e[Is] = !t;
}
const Jr = Symbol(""), Gr = /(?:^|;)\s*display\s*:/;
function Xr(e, t, l) {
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
      const s = n[Jr];
      s && (l += ";" + s), n.cssText = l, i = Gr.test(l);
    }
  } else t && e.removeAttribute("style");
  cn in e && (e[cn] = i ? n.display : "", e[Is] && (n.display = "none"));
}
const ti = /\s*!important$/;
function Yl(e, t, l) {
  if (me(l))
    l.forEach((n) => Yl(e, t, n));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const n = Yr(e, t);
    ti.test(l) ? e.setProperty(
      Mt(n),
      l.replace(ti, ""),
      "important"
    ) : e[n] = l;
  }
}
const li = ["Webkit", "Moz", "ms"], Fn = {};
function Yr(e, t) {
  const l = Fn[t];
  if (l)
    return l;
  let n = rt(t);
  if (n !== "filter" && n in e)
    return Fn[t] = n;
  n = yn(n);
  for (let a = 0; a < li.length; a++) {
    const i = li[a] + n;
    if (i in e)
      return Fn[t] = i;
  }
  return t;
}
const ni = "http://www.w3.org/1999/xlink";
function ai(e, t, l, n, a, i = Qs(t)) {
  n && t.startsWith("xlink:") ? l == null ? e.removeAttributeNS(ni, t.slice(6, t.length)) : e.setAttributeNS(ni, t, l) : l == null || i && !Ai(l) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : mt(l) ? String(l) : l
  );
}
function ii(e, t, l, n, a) {
  if (t === "innerHTML" || t === "textContent") {
    l != null && (e[t] = t === "innerHTML" ? Os(l) : l);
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
function It(e, t, l, n) {
  e.addEventListener(t, l, n);
}
function Zr(e, t, l, n) {
  e.removeEventListener(t, l, n);
}
const si = Symbol("_vei");
function Qr(e, t, l, n, a = null) {
  const i = e[si] || (e[si] = {}), s = i[t];
  if (n && s)
    s.value = n;
  else {
    const [o, r] = eu(t);
    if (n) {
      const u = i[t] = nu(
        n,
        a
      );
      It(e, o, u, r);
    } else s && (Zr(e, o, s, r), i[t] = void 0);
  }
}
const oi = /(?:Once|Passive|Capture)$/;
function eu(e) {
  let t;
  if (oi.test(e)) {
    t = {};
    let n;
    for (; n = e.match(oi); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Mt(e.slice(2)), t];
}
let Ln = 0;
const tu = /* @__PURE__ */ Promise.resolve(), lu = () => Ln || (tu.then(() => Ln = 0), Ln = Date.now());
function nu(e, t) {
  const l = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= l.attached)
      return;
    wt(
      au(n, l.value),
      t,
      5,
      [n]
    );
  };
  return l.value = e, l.attached = lu(), l;
}
function au(e, t) {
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
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, iu = (e, t, l, n, a, i) => {
  const s = a === "svg";
  t === "class" ? Kr(e, n, s) : t === "style" ? Xr(e, l, n) : gn(t) ? da(t) || Qr(e, t, l, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : su(e, t, n, s)) ? (ii(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ai(e, t, n, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Be(n)) ? ii(e, rt(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), ai(e, t, n, s));
};
function su(e, t, l, n) {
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
function ou(e) {
  e.target.composing = !0;
}
function ui(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const dt = Symbol("_assign"), Me = {
  created(e, { modifiers: { lazy: t, trim: l, number: n } }, a) {
    e[dt] = qt(a);
    const i = n || a.props && a.props.type === "number";
    It(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let o = e.value;
      l && (o = o.trim()), i && (o = Ql(o)), e[dt](o);
    }), l && It(e, "change", () => {
      e.value = e.value.trim();
    }), t || (It(e, "compositionstart", ou), It(e, "compositionend", ui), It(e, "change", ui));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: l, modifiers: { lazy: n, trim: a, number: i } }, s) {
    if (e[dt] = qt(s), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? Ql(e.value) : e.value, r = t ?? "";
    o !== r && (document.activeElement === e && e.type !== "range" && (n && t === l || a && e.value.trim() === r) || (e.value = r));
  }
}, dl = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[dt] = qt(l), It(e, "change", () => {
      const n = e._modelValue, a = fl(e), i = e.checked, s = e[dt];
      if (me(n)) {
        const o = ma(n, a), r = o !== -1;
        if (i && !r)
          s(n.concat(a));
        else if (!i && r) {
          const u = [...n];
          u.splice(o, 1), s(u);
        }
      } else if (vl(n)) {
        const o = new Set(n);
        i ? o.add(a) : o.delete(a), s(o);
      } else
        s(Us(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: ci,
  beforeUpdate(e, t, l) {
    e[dt] = qt(l), ci(e, t, l);
  }
};
function ci(e, { value: t, oldValue: l }, n) {
  e._modelValue = t;
  let a;
  if (me(t))
    a = ma(t, n.props.value) > -1;
  else if (vl(t))
    a = t.has(n.props.value);
  else {
    if (t === l) return;
    a = Xt(t, Us(e, !0));
  }
  e.checked !== a && (e.checked = a);
}
const As = {
  created(e, { value: t }, l) {
    e.checked = Xt(t, l.props.value), e[dt] = qt(l), It(e, "change", () => {
      e[dt](fl(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: l }, n) {
    e[dt] = qt(n), t !== l && (e.checked = Xt(t, n.props.value));
  }
}, Le = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: l } }, n) {
    const a = vl(t);
    It(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => l ? Ql(fl(s)) : fl(s)
      );
      e[dt](
        e.multiple ? a ? new Set(i) : i : i[0]
      ), e._assigning = !0, Sn(() => {
        e._assigning = !1;
      });
    }), e[dt] = qt(n);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    di(e, t);
  },
  beforeUpdate(e, t, l) {
    e[dt] = qt(l);
  },
  updated(e, { value: t }) {
    e._assigning || di(e, t);
  }
};
function di(e, t) {
  const l = e.multiple, n = me(t);
  if (!(l && !n && !vl(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const s = e.options[a], o = fl(s);
      if (l)
        if (n) {
          const r = typeof o;
          r === "string" || r === "number" ? s.selected = t.some((u) => String(u) === String(o)) : s.selected = ma(t, o) > -1;
        } else
          s.selected = t.has(o);
      else if (Xt(fl(s), t)) {
        e.selectedIndex !== a && (e.selectedIndex = a);
        return;
      }
    }
    !l && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function fl(e) {
  return "_value" in e ? e._value : e.value;
}
function Us(e, t) {
  const l = t ? "_trueValue" : "_falseValue";
  return l in e ? e[l] : t;
}
const Es = {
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
function ru(e, t) {
  switch (e) {
    case "SELECT":
      return Le;
    case "TEXTAREA":
      return Me;
    default:
      switch (t) {
        case "checkbox":
          return dl;
        case "radio":
          return As;
        default:
          return Me;
      }
  }
}
function ql(e, t, l, n, a) {
  const s = ru(
    e.tagName,
    l.props && l.props.type
  )[a];
  s && s(e, t, l, n);
}
const uu = ["ctrl", "shift", "alt", "meta"], cu = {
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
  exact: (e, t) => uu.some((l) => e[`${l}Key`] && !t.includes(l))
}, Ee = (e, t) => {
  const l = e._withMods || (e._withMods = {}), n = t.join(".");
  return l[n] || (l[n] = ((a, ...i) => {
    for (let s = 0; s < t.length; s++) {
      const o = cu[t[s]];
      if (o && o(a, t)) return;
    }
    return e(a, ...i);
  }));
}, du = {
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
    const i = Mt(a.key);
    if (t.some(
      (s) => s === i || du[s] === i
    ))
      return e(a);
  }));
}, fu = /* @__PURE__ */ We({ patchProp: iu }, zr);
let fi;
function vu() {
  return fi || (fi = mr(fu));
}
const Ms = ((...e) => {
  const t = vu().createApp(...e), { mount: l } = t;
  return t.mount = (n) => {
    const a = hu(n);
    if (!a) return;
    const i = t._component;
    !ke(i) && !i.render && !i.template && (i.template = a.innerHTML), a.nodeType === 1 && (a.textContent = "");
    const s = l(a, !1, mu(a));
    return a instanceof Element && (a.removeAttribute("v-cloak"), a.setAttribute("data-v-app", "")), s;
  }, t;
});
function mu(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function hu(e) {
  return Be(e) ? document.querySelector(e) : e;
}
const pu = ["width", "height", "innerHTML"], pt = {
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
      innerHTML: ne(t)[e.name]
    }, null, 8, pu));
  }
}, gu = { class: "dt-photo" }, bu = ["src", "alt"], vi = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, l = T(!1);
    return Fe(
      () => t.src,
      () => l.value = !1
    ), (n, a) => (c(), f("span", gu, [
      e.src && !l.value ? (c(), f("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: a[0] || (a[0] = (i) => l.value = !0)
      }, null, 40, bu)) : (c(), Ae(pt, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function yu(e, t, { search: l = "", filters: n = {}, sort: a = [], locale: i = "fa" }) {
  const s = Vt(l), o = t.filter((p) => p.searchable !== !1), r = [];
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
      } else if (Vt(g)) {
        const y = Vt(g);
        r.push((x) => Vt(x[p]).includes(y));
      }
    }
  }
  const u = s || r.length ? e.filter(
    (p) => r.every((m) => m(p)) && (!s || o.some((m) => Vt(p[m.key]).includes(s)))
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
function ku(e, t, l) {
  return l ? e.slice((t - 1) * l, t * l) : e;
}
function wu(e, t, l) {
  const n = e.find((i) => i.key === t), a = l ? e.slice() : [];
  return n ? n.desc ? a.filter((i) => i.key !== t) : l ? a.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...a, { key: t, desc: !1 }];
}
function $u(e, t) {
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
const Ia = ({ tone: e = "info", toast: t }, { slots: l, emit: n }) => {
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
Ia.props = { tone: String, toast: Boolean };
Ia.emits = ["dismiss"];
const aa = ({ skeleton: e, label: t = "در حال بارگذاری" }) => Z("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  Z("span", { class: e ? "ck-hidden" : "ck-spin" }),
  Z("span", { class: e ? "ck-hidden" : "" }, t)
]);
aa.props = { skeleton: Boolean, label: String };
const Rs = ({ title: e }, { slots: t }) => {
  var l, n;
  return Z("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    Z("h3", e),
    (n = t.default) == null ? void 0 : n.call(t)
  ]);
};
Rs.props = ["title"];
const Aa = ({ modelValue: e, total: t, edges: l, label: n = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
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
Aa.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
Aa.emits = ["update:modelValue"];
const Cu = ["aria-labelledby"], Su = { class: "between" }, xu = ["id"], On = {
  __name: "Overlay",
  props: /* @__PURE__ */ ut({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = $t(e, "modelValue"), l = T(), n = jl();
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
      "aria-labelledby": ne(n),
      onClose: i[1] || (i[1] = (s) => t.value = !1),
      onClick: i[2] || (i[2] = Ee((s) => l.value.close(), ["self"]))
    }, [
      d("div", null, [
        d("div", Su, [
          d("h2", { id: ne(n) }, h(e.title), 9, xu),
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
}, Tu = { class: "ck-search" }, Vu = ["aria-label", "placeholder", "onKeydown"], Pu = {
  __name: "SearchBox",
  props: /* @__PURE__ */ ut({
    label: { default: "جست‌وجو" },
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = $t(e, "modelValue"), n = T(l.value);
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
    return ml(() => clearTimeout(a)), (r, u) => (c(), f("label", Tu, [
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
      }, null, 40, Vu), [
        [Me, n.value]
      ])
    ]));
  }
}, Ou = ["aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], Iu = {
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
      e.busy ? (c(), f("span", Iu)) : lt(t.$slots, "icon", { key: 1 }),
      lt(t.$slots, "default")
    ], 10, Ou));
  }
}, Au = ["for"], Uu = { class: "ck-entry" }, Eu = ["id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], Mu = ["disabled"], Ru = ["aria-label", "disabled"], _u = ["aria-label", "aria-multiselectable", "aria-busy", "id"], ju = ["role", "aria-label"], Nu = { key: 0 }, Du = ["id", "aria-selected", "aria-disabled", "data-active", "onClick"], Fu = { "aria-hidden": "true" }, Lu = {
  key: 0,
  role: "status"
}, Bu = {
  key: 0,
  class: "ck-chips"
}, qu = ["disabled", "aria-label", "onClick"], zu = {
  key: 1,
  "aria-live": "polite"
}, _s = {
  __name: "ComboBox",
  props: /* @__PURE__ */ ut({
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
  emits: /* @__PURE__ */ ut(["search"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = $t(e, "modelValue"), a = t, i = jl(), s = T(), o = T(), r = T(!1), u = T(""), v = T(-1), p = se(
      () => l.multiple ? n.value ?? [] : n.value == null ? [] : [n.value]
    ), m = se(
      () => l.options.map(
        (E) => typeof E == "string" ? { value: E, label: E } : E
      )
    ), g = se(
      () => new Map(m.value.map((E) => [E.value, E.label]))
    ), y = se(
      () => m.value.map((E) => {
        const N = l.grouped ? E.group || "سایر" : "";
        return {
          item: E,
          key: N,
          term: Vt(E.label + " " + N + " " + (E.keywords || ""))
        };
      })
    ), x = se(() => {
      const E = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const N = Vt(u.value);
      for (const { item: H, key: F, term: $ } of y.value)
        $.includes(N) && (E.has(F) || E.set(F, []), E.get(F).push(H));
      let R = 0;
      return Array.from(E, ([H, F]) => ({
        name: H,
        rows: F.map(($) => ({ ...$, index: R++ }))
      }));
    }), A = se(() => x.value.flatMap((E) => E.rows)), j = (E) => p.value.includes(E.value), te = (E) => E.disabled || !j(E) && l.multiple && l.max != null && p.value.length >= l.max, W = se(() => A.value.filter((E) => !te(E)));
    function I(E) {
      v.value = E, Sn(
        () => {
          var N, R;
          return (R = (N = s.value) == null ? void 0 : N.querySelector('[data-active="true"]')) == null ? void 0 : R.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function ie() {
      var E;
      I(((E = W.value.find(j) || W.value[0]) == null ? void 0 : E.index) ?? -1);
    }
    Fe(W, () => {
      r.value && ie();
    }), Fe(u, (E) => a("search", E)), Fe(
      () => l.disabled,
      (E) => {
        E && le();
      }
    );
    function ue() {
      l.disabled || r.value || (r.value = !0, ie());
    }
    function le() {
      r.value = !1, u.value = "", v.value = -1;
    }
    function be(E) {
      n.value = p.value.filter((N) => N !== E), o.value.focus();
    }
    function ye(E) {
      !E || te(E) || (l.multiple ? (j(E) ? be(E.value) : n.value = [...p.value, E.value], u.value = "") : (n.value = E.value, le()), o.value.focus());
    }
    function $e(E) {
      if (E.isComposing) return;
      if (E.key === "Backspace" && l.multiple && !u.value && p.value.length) {
        E.preventDefault(), be(p.value.at(-1));
        return;
      }
      if (E.key === "Escape" && r.value) {
        E.preventDefault(), E.stopPropagation(), le();
        return;
      }
      if (E.key === "Tab") {
        le();
        return;
      }
      if (E.key === "Enter" || !l.searchable && E.key === " ") {
        E.preventDefault(), r.value ? ye(A.value[v.value]) : ue();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(E.key) || l.searchable && ["Home", "End"].includes(E.key) && u.value)
        return;
      E.preventDefault();
      const N = W.value, R = r.value;
      if (ue(), !N.length) return;
      const H = N.findIndex(($) => $.index === v.value), F = E.key === "Home" ? 0 : E.key === "End" ? N.length - 1 : R ? (H + (E.key === "ArrowDown" ? 1 : -1) + N.length) % N.length : E.key === "ArrowUp" ? N.length - 1 : Math.max(H, 0);
      I(N[F].index);
    }
    function xe(E) {
      s.value.contains(E.target) || le();
    }
    return jt(() => document.addEventListener("pointerdown", xe)), ml(() => document.removeEventListener("pointerdown", xe)), (E, N) => (c(), f("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: N[5] || (N[5] = (R) => {
        s.value.contains(R.relatedTarget) || le();
      })
    }, [
      d("label", { for: ne(i) }, h(e.label), 9, Au),
      d("div", Uu, [
        d("input", {
          role: "combobox",
          id: ne(i),
          "aria-expanded": r.value,
          "aria-controls": ne(i) + "-list",
          "aria-activedescendant": r.value && v.value >= 0 ? ne(i) + "-opt" + v.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: r.value ? u.value : e.multiple ? "" : g.value.get(n.value) ?? n.value ?? "",
          placeholder: r.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: $e,
          onClick: ue,
          onInput: N[0] || (N[0] = (R) => {
            ue(), u.value = R.target.value;
          })
        }, null, 40, Eu),
        e.clearable && p.value.length ? (c(), f("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: N[1] || (N[1] = (R) => {
            n.value = e.multiple ? [] : null, le(), o.value.focus();
          })
        }, " × ", 8, Mu)) : P("", !0),
        d("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": r.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: N[2] || (N[2] = Ee(() => {
          }, ["prevent"])),
          onClick: N[3] || (N[3] = (R) => {
            o.value.focus(), r.value ? le() : ue();
          })
        }, " ⌄ ", 40, Ru)
      ]),
      fe(d("div", {
        class: "ck-list",
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: ne(i) + "-list",
        onMousedown: N[4] || (N[4] = Ee(() => {
        }, ["prevent"]))
      }, [
        (c(!0), f(M, null, ee(x.value, (R) => (c(), f("div", {
          key: R.name,
          role: R.name ? "group" : void 0,
          "aria-label": R.name || void 0
        }, [
          R.name ? (c(), f("strong", Nu, h(R.name), 1)) : P("", !0),
          (c(!0), f(M, null, ee(R.rows, (H) => (c(), f("div", {
            key: H.value,
            role: "option",
            id: ne(i) + "-opt" + H.index,
            "aria-selected": j(H),
            "aria-disabled": !!te(H),
            "data-active": v.value === H.index,
            onClick: (F) => ye(H)
          }, [
            G(h(H.label), 1),
            d("span", Fu, h(j(H) ? "✓" : ""), 1)
          ], 8, Du))), 128))
        ], 8, ju))), 128)),
        A.value.length ? P("", !0) : (c(), f("p", Lu, h(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, _u), [
        [Wr, r.value]
      ]),
      e.multiple && p.value.length ? (c(), f("div", Bu, [
        (c(!0), f(M, null, ee(p.value, (R) => (c(), f("span", {
          class: "pill",
          key: R
        }, [
          G(h(g.value.get(R) ?? R), 1),
          d("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (g.value.get(R) ?? R),
            onClick: (H) => be(R)
          }, " × ", 8, qu)
        ]))), 128))
      ])) : P("", !0),
      e.multiple && e.max != null ? (c(), f("small", zu, h(p.value.length) + " از " + h(e.max) + " انتخاب شده", 1)) : P("", !0)
    ], 544));
  }
}, Lt = 864e5, Hu = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), Ku = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), tl = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function In(e) {
  const {
    month: t,
    day: l,
    year: n
  } = Object.fromEntries(
    Hu.formatToParts(e * Lt).map((a) => [a.type, Number(a.value)])
  );
  return { year: n, month: t, date: l };
}
const ia = (e) => new Date(e * Lt).toISOString().slice(0, 10), Hl = (e) => Date.parse(e + "T00:00:00Z") / Lt;
function Bn() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / Lt;
}
function Wu(e) {
  const { year: t, month: l, date: n } = In(e);
  return tl(
    [t, String(l).padStart(2, "0"), String(n).padStart(2, "0")].join(
      "/"
    )
  );
}
function An(e, t = 1) {
  const l = Date.UTC(e + 621, 2, 25) / Lt;
  return l - In(l).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const mi = An(1200), hi = An(1600) - 1, qn = (e) => (e % 7 + 12) % 7;
function js(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (l) => l.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function Ju(e) {
  const t = js(e);
  if (!t) return null;
  const [l, n, a] = t;
  if (l < 1200 || l > 1599 || n < 1 || n > 12 || a < 1 || a > 31) return null;
  const i = An(l, n) + a - 1;
  return In(i).month === n ? i : null;
}
const Gu = { months: Ku, parts: In, start: An, display: Wu, parse: Ju }, Ns = {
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
    return tl(ia(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = js(e);
    if (!t) return null;
    const [l, n, a] = t;
    if (l < 1e3 || n < 1 || n > 12 || a < 1 || a > 31) return null;
    const i = Date.UTC(l, n - 1, a) / Lt;
    return Ns.parts(i).month === n ? i : null;
  }
}, Xu = { class: "ck-field" }, Yu = ["for"], Zu = { class: "ck-date" }, Qu = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], ec = ["aria-label", "disabled"], tc = ["id"], lc = ["aria-label"], nc = { class: "between" }, ac = { class: "ck-month" }, ic = ["disabled"], sc = ["value"], oc = ["value", "disabled"], rc = ["value"], uc = ["value"], cc = ["disabled"], dc = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], fc = { class: "ck-actions" }, vc = ["disabled"], dn = {
  __name: "DatePicker",
  props: /* @__PURE__ */ ut({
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
      () => t.calendar === "gregory" ? Ns : Gu
    ), n = (k) => l.value.parts(k), a = (k, C) => l.value.start(k, C), i = (k) => l.value.display(k), s = (k) => l.value.parse(k), o = se(() => l.value.months), r = $t(e, "modelValue"), u = jl(), v = T(), p = T(), m = T(""), g = T(""), y = T(Bn()), x = T(Bn()), A = se(
      () => t.min ? Math.max(mi, Hl(t.min)) : mi
    ), j = se(
      () => t.max ? Math.min(hi, Hl(t.max)) : hi
    ), te = se(() => r.value ? Hl(r.value) : null), W = se(() => n(y.value)), I = se(() => a(W.value.year, W.value.month)), ie = se(
      () => W.value.month === 12 ? a(W.value.year + 1) : a(W.value.year, W.value.month + 1)
    ), ue = se(
      () => Array.from(
        { length: Math.max(0, n(j.value).year - n(A.value).year + 1) },
        (k, C) => n(A.value).year + C
      )
    );
    function le(k) {
      return k >= A.value && k <= j.value;
    }
    function be(k = "") {
      var C;
      g.value = k, (C = p.value) == null || C.setCustomValidity(k);
    }
    function ye(k) {
      be(
        k == null ? m.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : le(k) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    Fe(
      [r, p, l],
      ([k]) => {
        const C = k ? Hl(k) : null;
        m.value = C === null ? "" : Number.isFinite(C) ? i(C) : k, k ? ye(C) : be();
      },
      { immediate: !0 }
    ), Fe([A, j], () => ye(s(m.value)));
    function $e() {
      const k = s(m.value);
      ye(k), g.value || (r.value = k === null ? "" : ia(k), k !== null && (m.value = i(k)));
    }
    function xe(k) {
      le(k) && (r.value = ia(k), m.value = i(k), be(), v.value.close());
    }
    function E() {
      m.value = "", r.value = "", be(), v.value.close(), p.value.focus();
    }
    function N(k, C = !0) {
      y.value = Math.max(A.value, Math.min(j.value, k)), C && Sn(() => {
        var D;
        return (D = v.value.querySelector('[tabindex="0"]')) == null ? void 0 : D.focus();
      });
    }
    function R() {
      x.value = Bn(), v.value.showModal(), N(Number.isFinite(te.value) ? te.value : x.value);
    }
    function H(k, C, D = !1) {
      const ge = C === 12 ? a(k + 1) : a(k, C + 1);
      N(Math.min(a(k, C) + W.value.date - 1, ge - 1), D);
    }
    function F(k, C = !1) {
      const { year: D, month: ge } = n(k > 0 ? ie.value : I.value - 1);
      H(D, ge, C);
    }
    function $(k) {
      const C = y.value, D = getComputedStyle(v.value).direction === "rtl", ge = {
        ArrowLeft: D ? 1 : -1,
        ArrowRight: D ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -qn(C),
        End: 6 - qn(C)
      }[k.key];
      if (ge !== void 0) N(C + ge);
      else if (["PageUp", "PageDown"].includes(k.key)) {
        const Ne = k.key === "PageUp" ? -1 : 1;
        k.shiftKey ? H(W.value.year + Ne, W.value.month, !0) : F(Ne, !0);
      } else return;
      k.preventDefault();
    }
    return (k, C) => (c(), f("div", Xu, [
      d("label", { for: ne(u) }, h(e.label), 9, Yu),
      d("div", Zu, [
        fe(d("input", {
          ref_key: "input",
          ref: p,
          id: ne(u),
          "onUpdate:modelValue": C[0] || (C[0] = (D) => m.value = D),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!g.value,
          "aria-describedby": ne(u) + "hint",
          onInput: C[1] || (C[1] = (D) => be()),
          onInvalid: C[2] || (C[2] = (D) => ye(s(m.value))),
          onBlur: $e,
          onKeydown: [
            Yt(Ee($e, ["prevent"]), ["enter"]),
            Yt(Ee(R, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, Qu), [
          [Me, m.value]
        ]),
        d("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || A.value > j.value,
          onClick: R
        }, [...C[10] || (C[10] = [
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
        ])], 8, ec)
      ]),
      d("small", {
        id: ne(u) + "hint",
        "aria-live": "polite",
        class: it({ "ck-error": g.value })
      }, h(g.value || "سال / ماه / روز"), 11, tc),
      d("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: v,
        "aria-label": "انتخاب " + e.label,
        onClick: C[9] || (C[9] = Ee((D) => v.value.close(), ["self"]))
      }, [
        d("div", null, [
          d("div", nc, [
            d("strong", null, h(e.label), 1),
            d("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: C[3] || (C[3] = (D) => v.value.close())
            }, " × ")
          ]),
          d("div", ac, [
            d("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: I.value <= A.value,
              onClick: C[4] || (C[4] = (D) => F(-1))
            }, " ‹ ", 8, ic),
            d("select", {
              "aria-label": "ماه",
              value: W.value.month,
              onChange: C[5] || (C[5] = (D) => H(W.value.year, +D.target.value))
            }, [
              (c(!0), f(M, null, ee(o.value, (D, ge) => (c(), f("option", {
                key: D,
                value: ge + 1,
                disabled: ge + 1 < (W.value.year === n(A.value).year ? n(A.value).month : 1) || ge + 1 > (W.value.year === n(j.value).year ? n(j.value).month : 12)
              }, h(D), 9, oc))), 128))
            ], 40, sc),
            d("select", {
              "aria-label": "سال",
              value: W.value.year,
              onChange: C[6] || (C[6] = (D) => H(+D.target.value, W.value.month))
            }, [
              (c(!0), f(M, null, ee(ue.value, (D) => (c(), f("option", {
                key: D,
                value: D
              }, h(ne(tl)(D)), 9, uc))), 128))
            ], 40, rc),
            d("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: ie.value > j.value,
              onClick: C[7] || (C[7] = (D) => F(1))
            }, " › ", 8, cc)
          ]),
          d("div", {
            class: "ck-grid",
            onKeydown: $
          }, [
            (c(), f(M, null, ee(["ش", "ی", "د", "س", "چ", "پ", "ج"], (D) => d("small", { key: D }, h(D), 1)), 64)),
            (c(!0), f(M, null, ee(ne(qn)(I.value), (D) => (c(), f("span", {
              key: "pad" + D
            }))), 128)),
            (c(!0), f(M, null, ee(ie.value - I.value, (D) => (c(), f("button", {
              type: "button",
              key: D,
              "aria-label": ne(tl)(D) + " " + o.value[W.value.month - 1] + " " + ne(tl)(W.value.year),
              tabindex: I.value + D - 1 === y.value ? 0 : -1,
              disabled: !le(I.value + D - 1),
              "aria-current": I.value + D - 1 === x.value ? "date" : void 0,
              "aria-pressed": I.value + D - 1 === te.value,
              onClick: (ge) => xe(I.value + D - 1)
            }, h(ne(tl)(D)), 9, dc))), 128))
          ], 32),
          d("div", fc, [
            d("button", {
              type: "button",
              disabled: !le(x.value),
              onClick: C[8] || (C[8] = (D) => xe(x.value))
            }, " امروز", 8, vc),
            e.required ? P("", !0) : (c(), f("button", {
              key: 0,
              type: "button",
              onClick: E
            }, " پاک کردن "))
          ])
        ])
      ], 8, lc)
    ]));
  }
}, mc = { class: "ck-field" }, hc = ["for"], pc = ["id", "aria-describedby", "aria-invalid"], gc = ["value"], bc = ["id", "aria-describedby", "aria-invalid"], yc = ["id", "aria-describedby", "aria-invalid"], kc = ["id"], wc = { key: 0 }, at = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ ut({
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
    const t = $t(e, "modelValue"), l = jl();
    return (n, a) => (c(), f("div", mc, [
      d("label", { for: ne(l) }, h(e.label), 9, hc),
      e.options ? fe((c(), f("select", ul({ key: 0 }, n.$attrs, {
        id: ne(l),
        "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
        "aria-describedby": ne(l) + "-hint",
        "aria-invalid": !!e.error
      }), [
        (c(!0), f(M, null, ee(e.options, (i) => (c(), f("option", {
          key: i,
          value: i
        }, h(i), 9, gc))), 128))
      ], 16, pc)), [
        [Le, t.value]
      ]) : e.multiline ? fe((c(), f("textarea", ul({ key: 1 }, n.$attrs, {
        id: ne(l),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": ne(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, bc)), [
        [Me, t.value]
      ]) : fe((c(), f("input", ul({ key: 2 }, n.$attrs, {
        id: ne(l),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": ne(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, yc)), [
        [Es, t.value]
      ]),
      d("small", {
        id: ne(l) + "-hint",
        "aria-live": "polite"
      }, [
        G(h(e.error || e.help), 1),
        e.counter && !e.error && n.$attrs.maxlength ? (c(), f("span", wc, h(String(t.value ?? "").length) + " از " + h(n.$attrs.maxlength) + " نویسه", 1)) : P("", !0)
      ], 8, kc)
    ]));
  }
}), $c = { key: 1 }, Cc = { class: "row" }, Sc = {
  __name: "TableFilters",
  props: /* @__PURE__ */ ut({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ut(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = $t(e, "modelValue"), a = t, i = T({});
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
    return (o, r) => (c(), Ae(On, {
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
            u.options ? (c(), Ae(_s, {
              key: 0,
              modelValue: i.value[u.key],
              "onUpdate:modelValue": (v) => i.value[u.key] = v,
              label: u.label,
              options: u.options,
              searchable: "",
              multiple: "",
              clearable: ""
            }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : u.type === "date" || u.type === "number" ? (c(), f("fieldset", $c, [
              d("legend", null, h(u.label), 1),
              u.type === "date" ? (c(), f(M, { key: 0 }, [
                oe(dn, {
                  label: "از تاریخ",
                  modelValue: i.value[u.key].min,
                  "onUpdate:modelValue": (v) => i.value[u.key].min = v
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                oe(dn, {
                  label: "تا تاریخ",
                  min: i.value[u.key].min,
                  modelValue: i.value[u.key].max,
                  "onUpdate:modelValue": (v) => i.value[u.key].max = v
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (c(), f(M, { key: 1 }, [
                oe(at, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: i.value[u.key].min,
                  "onUpdate:modelValue": (v) => i.value[u.key].min = v
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                oe(at, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: i.value[u.key].min,
                  modelValue: i.value[u.key].max,
                  "onUpdate:modelValue": (v) => i.value[u.key].max = v
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (c(), Ae(at, {
              key: 2,
              label: u.label,
              modelValue: i.value[u.key],
              "onUpdate:modelValue": (v) => i.value[u.key] = v
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          d("div", Cc, [
            oe(bt, { type: "submit" }, {
              default: De(() => [...r[2] || (r[2] = [
                G("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            oe(bt, {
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
        ], 32)) : P("", !0)
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}, xc = ["data-view", "data-density"], Tc = { class: "dt-head" }, Vc = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, Pc = ["title", "aria-label", "aria-pressed", "onClick"], Oc = {
  key: 0,
  class: "dt-tools dt-primary"
}, Ic = { key: 0 }, Ac = ["aria-expanded"], Uc = {
  key: 1,
  class: "dt-tools"
}, Ec = ["onClick"], Mc = {
  key: 2,
  class: "dt-tools dt-selection"
}, Rc = {
  key: 3,
  class: "dt-cardtools"
}, _c = { key: 0 }, jc = ["disabled", "checked", "indeterminate"], Nc = ["value"], Dc = ["onClick"], Fc = {
  key: 4,
  class: "dt-records"
}, Lc = { class: "dt-record-top" }, Bc = ["type", "name", "aria-label", "checked", "onChange"], qc = { class: "dt-record-title" }, zc = ["aria-expanded", "onClick"], Hc = {
  key: 1,
  class: "dt-description"
}, Kc = ["aria-label", "aria-busy"], Wc = ["aria-label"], Jc = {
  key: 0,
  style: { width: "48px" }
}, Gc = {
  key: 1,
  style: { width: "48px" }
}, Xc = {
  key: 2,
  style: { width: "48px" }
}, Yc = {
  key: 0,
  scope: "col"
}, Zc = ["disabled", "checked", "indeterminate"], Qc = {
  key: 1,
  class: "ck-hidden"
}, ed = {
  key: 1,
  scope: "col"
}, td = ["aria-sort"], ld = ["onClick", "title"], nd = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], ad = {
  key: 2,
  scope: "col"
}, id = { key: 0 }, sd = { key: 0 }, od = ["type", "name", "aria-label", "checked", "onChange"], rd = { key: 1 }, ud = ["aria-label", "aria-expanded", "onClick"], cd = { key: 2 }, dd = { key: 0 }, fd = ["colspan"], vd = {
  key: 6,
  class: "dt-message"
}, md = {
  key: 7,
  class: "dt-message"
}, hd = {
  key: 8,
  class: "dt-message"
}, pd = {
  key: 9,
  class: "dt-foot"
}, gd = { key: 0 }, bd = ["value"], yd = { "aria-live": "polite" }, kd = { class: "dt-form" }, wd = { key: 0 }, $d = { key: 1 }, Cd = ["checked", "disabled", "onChange"], Sd = ["aria-pressed", "aria-label", "onClick"], xd = ["disabled", "aria-label", "onClick"], Td = ["disabled", "aria-label", "onClick"], Vd = { key: 2 }, Pd = {
  __name: "DataTable",
  props: /* @__PURE__ */ ut({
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
  emits: /* @__PURE__ */ ut(["retry", "loaded", "load-error"], ["update:selected"]),
  setup(e, { emit: t }) {
    const l = e, n = t, a = $t(e, "selected"), i = se(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), s = T(!1), o = jl(), r = T(1), u = T(l.sizes[0]), v = T(""), p = T({}), m = T([]), g = T(/* @__PURE__ */ new Set()), y = T(!1), x = T(!1), A = bl({ rows: [], total: 0 }), j = T(!1), te = T(!1), W = T(0), I = se(() => l.loading || j.value), ie = se(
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
    }), $e = se(() => i.value.pagination ? u.value : 0);
    Fe(
      [ye, $e],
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
      () => l.loadPage ? A.value.rows : yu(l.rows, l.columns, ye.value)
    ), E = se(
      () => l.loadPage ? A.value.total : xe.value.length
    ), N = se(
      () => $e.value ? Math.max(1, Math.ceil(E.value / $e.value)) : 1
    );
    Fe([r], () => g.value.clear()), Fe(N, (q) => {
      r.value > q && (r.value = q);
    });
    const R = se(
      () => l.loadPage ? xe.value : ku(xe.value, r.value, $e.value)
    );
    Fe(
      [() => l.loadPage, ye, r, $e, W],
      async ([q, O, S, de], qe, Ct) => {
        if (j.value = !1, te.value = !1, !q) return;
        const _e = new AbortController();
        Ct(() => _e.abort()), j.value = !0;
        try {
          const ze = await q(
            {
              ...O,
              sort: JSON.parse(JSON.stringify(O.sort)),
              filters: JSON.parse(JSON.stringify(O.filters)),
              page: S,
              size: de
            },
            _e.signal
          );
          if (_e.signal.aborted) return;
          if (!Array.isArray(ze.rows) || !Number.isSafeInteger(ze.total) || ze.total < 0)
            throw Error("Invalid page");
          A.value = ze, n("loaded", ze.total);
        } catch (ze) {
          _e.signal.aborted || (te.value = !0, n("load-error", ze));
        } finally {
          _e.signal.aborted || (j.value = !1);
        }
      },
      { immediate: !0 }
    );
    function H() {
      W.value++, n("retry");
    }
    const F = se(() => new Set(a.value)), $ = se(
      () => R.value.filter((q) => F.value.has(le(q))).length
    );
    function k(q) {
      const O = new Set(a.value);
      for (const S of R.value)
        q ? O.add(le(S)) : O.delete(le(S));
      a.value = [...O];
    }
    function C(q, O) {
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
    const ft = zt();
    l.sizes.includes(ft == null ? void 0 : ft.size) && (u.value = ft.size);
    const U = T(zl(l.columns, ft));
    Fe(ge, () => {
      Ne.value = !0;
      const q = zt();
      U.value = zl(l.columns, q), u.value = l.sizes.includes(q == null ? void 0 : q.size) ? q.size : l.sizes[0];
    }), Fe(
      () => l.columns,
      (q) => U.value = zl(q, U.value)
    );
    const Y = T(!1);
    Fe(
      [U, u, Y],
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
    const re = se(
      () => ["density", "hide", "reorder", "pin"].some((q) => i.value[q])
    ), pe = se(() => new Map(l.columns.map((q) => [q.key, q]))), Te = se(() => i.value.pin ? U.value.pin : null), ae = se(() => (i.value.reorder ? U.value.order : [...pe.value.keys()]).filter((O) => !i.value.hide || !U.value.hidden.includes(O)).map((O) => pe.value.get(O)).sort((O, S) => +(S.key === Te.value) - +(O.key === Te.value))), Pe = se(
      () => +!!i.value.selection + +!!i.value.details + +!!i.value.actions
    );
    function b(q, O) {
      const S = U.value.order;
      S.splice(q + O, 0, ...S.splice(q, 1));
    }
    function w(q) {
      return i.value.resize ? U.value.widths[q.key] : q.width || 150;
    }
    function V(q, O) {
      U.value.widths[q.key] = Math.max(100, Math.min(600, O));
    }
    function B(q) {
      return getComputedStyle(q).direction === "rtl";
    }
    function L(q, O) {
      const S = q.currentTarget, de = B(S) ? -1 : 1, qe = w(O), Ct = q.clientX;
      S.setPointerCapture(q.pointerId), Y.value = !0, S.onpointermove = (_e) => V(O, qe + de * (_e.clientX - Ct)), S.onlostpointercapture = () => {
        S.onpointermove = null, Y.value = !1;
      };
    }
    function _(q) {
      return ye.value.sort.find((O) => O.key === q.key);
    }
    function X(q, O) {
      m.value = wu(
        m.value,
        q.key,
        i.value.multiSort && (O.shiftKey || s.value)
      );
    }
    function J() {
      const q = $u(
        l.loadPage ? R.value : xe.value,
        ae.value.filter((S) => S.exportable !== !1)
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
    jt(() => {
      l.views.length > 1 && (we = new ResizeObserver(
        ([q]) => z.value = q.contentRect.width < 580
      ), we.observe(K.value));
    }), ml(() => we == null ? void 0 : we.disconnect());
    const Ue = se(() => l.imageKey && i.value.images !== !1), Se = T("");
    return (q, O) => (c(), f("section", {
      ref_key: "host",
      ref: K,
      class: it(["dt", { "dt-more": Q.value }]),
      "data-view": he.value,
      "data-density": i.value.density ? U.value.density : "normal"
    }, [
      d("div", Tc, [
        d("h2", null, [
          G(h(e.title) + " ", 1),
          d("small", null, h(ue(E.value)), 1)
        ]),
        e.views.length > 1 ? (c(), f("div", Vc, [
          (c(!0), f(M, null, ee(e.views, (S) => (c(), f("button", {
            type: "button",
            key: S,
            title: ce[S][0],
            "aria-label": ce[S][0],
            "aria-pressed": he.value === S,
            onClick: (de) => ve.value = S
          }, [
            oe(pt, {
              name: ce[S][1],
              size: 17
            }, null, 8, ["name"]),
            d("span", null, h(ce[S][0]), 1)
          ], 8, Pc))), 128))
        ])) : P("", !0),
        lt(q.$slots, "toolbar")
      ]),
      i.value.search || i.value.filters || re.value || i.value.csv || i.value.multiSort && i.value.sort ? (c(), f("div", Oc, [
        i.value.search ? (c(), Ae(Pu, {
          key: 0,
          delay: e.delay,
          modelValue: v.value,
          "onUpdate:modelValue": O[0] || (O[0] = (S) => v.value = S),
          label: "جست‌وجو در " + e.title
        }, {
          default: De(() => [
            oe(pt, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["delay", "modelValue", "label"])) : P("", !0),
        i.value.filters ? (c(), Ae(bt, {
          key: 1,
          size: "sm",
          variant: "outline",
          onClick: O[1] || (O[1] = (S) => x.value = !0)
        }, {
          default: De(() => [
            oe(pt, {
              name: "funnel",
              size: 16
            }),
            O[20] || (O[20] = G("فیلتر ", -1)),
            Object.keys(p.value).length ? (c(), f("span", Ic, h(ue(Object.keys(p.value).length)), 1)) : P("", !0)
          ]),
          _: 1
        })) : P("", !0),
        re.value || i.value.csv || i.value.sort && i.value.multiSort ? (c(), f("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": Q.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: O[2] || (O[2] = (S) => Q.value = !Q.value)
        }, [
          oe(pt, { name: "ellipsis" })
        ], 8, Ac)) : P("", !0),
        i.value.sort && i.value.multiSort ? (c(), Ae(bt, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": s.value,
          size: "sm",
          variant: s.value ? "soft" : "outline",
          onClick: O[3] || (O[3] = (S) => s.value = !s.value)
        }, {
          default: De(() => [
            oe(pt, {
              name: "list-filter",
              size: 16
            }),
            O[21] || (O[21] = G("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])) : P("", !0),
        re.value ? (c(), Ae(bt, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          onClick: O[4] || (O[4] = (S) => y.value = !0)
        }, {
          default: De(() => [
            oe(pt, {
              name: "sliders-horizontal",
              size: 16
            }),
            O[22] || (O[22] = G("نمایش", -1))
          ]),
          _: 1
        })) : P("", !0),
        i.value.csv ? (c(), Ae(bt, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: I.value || !!ie.value || !R.value.length,
          onClick: J
        }, {
          default: De(() => [
            oe(pt, {
              name: "download",
              size: 16
            }),
            G(h(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])) : P("", !0)
      ])) : P("", !0),
      Object.keys(ye.value.filters).length ? (c(), f("div", Uc, [
        (c(!0), f(M, null, ee(Object.keys(ye.value.filters), (S) => {
          var de;
          return c(), f("button", {
            type: "button",
            class: "pill",
            key: S,
            onClick: (qe) => delete p.value[S]
          }, h((de = pe.value.get(S)) == null ? void 0 : de.label) + " × ", 9, Ec);
        }), 128))
      ])) : P("", !0),
      a.value.length && i.value.selection ? (c(), f("div", Mc, [
        d("strong", null, h(ue(a.value.length)) + " انتخاب", 1),
        i.value.bulk && !I.value && !ie.value ? lt(q.$slots, "bulk", {
          key: 0,
          ids: a.value
        }) : P("", !0),
        d("button", {
          type: "button",
          onClick: O[5] || (O[5] = (S) => a.value = [])
        }, "لغو انتخاب")
      ])) : P("", !0),
      he.value !== "table" ? (c(), f("div", Rc, [
        i.value.selection === "multiple" ? (c(), f("label", _c, [
          d("input", {
            type: "checkbox",
            disabled: I.value || !!ie.value || !R.value.length,
            checked: !!R.value.length && $.value === R.value.length,
            indeterminate: $.value > 0 && $.value < R.value.length,
            onChange: O[6] || (O[6] = (S) => k(S.target.checked))
          }, null, 40, jc),
          O[23] || (O[23] = G(" انتخاب صفحه", -1))
        ])) : P("", !0),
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
          (c(!0), f(M, null, ee(ae.value.filter((S) => S.sortable !== !1), (S) => (c(), f("option", {
            key: S.key,
            value: S.key
          }, h(S.label) + " " + h(_(S) ? _(S).desc ? "↓" : "↑" : ""), 9, Nc))), 128))
        ], 544)), [
          [Le, Se.value]
        ]) : P("", !0),
        (c(!0), f(M, null, ee(ye.value.sort, (S) => (c(), f("button", {
          key: S.key,
          type: "button",
          class: "pill",
          onClick: (de) => X(pe.value.get(S.key), de)
        }, h(pe.value.get(S.key).label) + " " + h(S.desc ? "↓" : "↑"), 9, Dc))), 128)),
        ye.value.sort.length ? (c(), f("button", {
          key: 2,
          type: "button",
          onClick: O[9] || (O[9] = (S) => m.value = [])
        }, " پاک کردن ترتیب ")) : P("", !0)
      ])) : P("", !0),
      he.value !== "table" && !I.value && !ie.value && R.value.length ? (c(), f("div", Fc, [
        (c(!0), f(M, null, ee(R.value, (S) => (c(), f("article", {
          key: le(S),
          class: it({ "dt-chosen": F.value.has(le(S)) })
        }, [
          d("div", Lc, [
            i.value.selection ? (c(), f("input", {
              key: 0,
              type: i.value.selection === "single" ? "radio" : "checkbox",
              name: ne(o),
              "aria-label": "انتخاب " + le(S),
              checked: F.value.has(le(S)),
              onChange: (de) => C(S, de.target.checked)
            }, null, 40, Bc)) : P("", !0),
            Ue.value ? (c(), Ae(vi, {
              key: 1,
              src: S[e.imageKey],
              alt: S[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : P("", !0),
            d("div", qc, [
              lt(q.$slots, "heading", { row: S }, () => [
                d("bdi", null, h(S[ae.value[0].key]), 1)
              ])
            ]),
            i.value.actions ? lt(q.$slots, "actions", {
              key: 2,
              row: S
            }) : P("", !0)
          ]),
          d("dl", null, [
            (c(!0), f(M, null, ee(ae.value, (de) => (c(), f("div", {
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
            oe(pt, {
              name: "chevron-down",
              size: 15
            })
          ], 8, zc)) : P("", !0),
          i.value.details && g.value.has(le(S)) ? (c(), f("div", Hc, [
            lt(q.$slots, "details", { row: S })
          ])) : P("", !0)
        ], 2))), 128))
      ])) : P("", !0),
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
          style: Pl({
            width: ae.value.reduce((S, de) => S + w(de), Pe.value * 48) + "px"
          })
        }, [
          d("colgroup", null, [
            i.value.selection ? (c(), f("col", Jc)) : P("", !0),
            i.value.details ? (c(), f("col", Gc)) : P("", !0),
            (c(!0), f(M, null, ee(ae.value, (S) => (c(), f("col", {
              key: S.key,
              style: Pl({ width: w(S) + "px" })
            }, null, 4))), 128)),
            i.value.actions ? (c(), f("col", Xc)) : P("", !0)
          ]),
          d("thead", null, [
            d("tr", null, [
              i.value.selection ? (c(), f("th", Yc, [
                i.value.selection === "multiple" ? (c(), f("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: I.value || !!ie.value || !R.value.length,
                  checked: !!R.value.length && $.value === R.value.length,
                  indeterminate: $.value > 0 && $.value < R.value.length,
                  onChange: O[10] || (O[10] = (S) => k(S.target.checked))
                }, null, 40, Zc)) : (c(), f("span", Qc, "انتخاب"))
              ])) : P("", !0),
              i.value.details ? (c(), f("th", ed, [...O[25] || (O[25] = [
                d("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : P("", !0),
              (c(!0), f(M, null, ee(ae.value, (S) => {
                var de;
                return c(), f("th", {
                  key: S.key,
                  scope: "col",
                  class: it({ "dt-pin": Te.value === S.key }),
                  "aria-sort": _(S) && ((de = ye.value.sort[0]) == null ? void 0 : de.key) === S.key ? _(S).desc ? "descending" : "ascending" : void 0
                }, [
                  i.value.sort && S.sortable !== !1 ? (c(), f("button", {
                    key: 0,
                    type: "button",
                    onClick: (qe) => X(S, qe),
                    title: i.value.multiSort ? "با Shift چند ستون را مرتب کنید" : S.label
                  }, [
                    G(h(S.label) + " ", 1),
                    d("span", null, h(_(S) ? _(S).desc ? "↓" : "↑" : "↕") + h(_(S) && m.value.length > 1 ? ue(m.value.indexOf(_(S)) + 1) : ""), 1)
                  ], 8, ld)) : (c(), f(M, { key: 1 }, [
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
                      Yt(Ee((qe) => V(S, w(S) + (B(qe.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      Yt(Ee((qe) => V(S, w(S) + (B(qe.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, nd)) : P("", !0)
                ], 10, td);
              }), 128)),
              i.value.actions ? (c(), f("th", ad, [...O[26] || (O[26] = [
                d("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : P("", !0)
            ])
          ]),
          !I.value && !ie.value ? (c(), f("tbody", id, [
            (c(!0), f(M, null, ee(R.value, (S) => (c(), f(M, {
              key: le(S)
            }, [
              d("tr", {
                class: it({ "dt-chosen": F.value.has(le(S)) })
              }, [
                i.value.selection ? (c(), f("td", sd, [
                  d("input", {
                    type: i.value.selection === "single" ? "radio" : "checkbox",
                    name: ne(o),
                    "aria-label": "انتخاب " + le(S),
                    checked: F.value.has(le(S)),
                    onChange: (de) => C(S, de.target.checked)
                  }, null, 40, od)
                ])) : P("", !0),
                i.value.details ? (c(), f("td", rd, [
                  d("button", {
                    type: "button",
                    "aria-label": "جزئیات " + le(S),
                    "aria-expanded": g.value.has(le(S)),
                    onClick: (de) => D(le(S))
                  }, [
                    oe(pt, {
                      name: g.value.has(le(S)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, ud)
                ])) : P("", !0),
                (c(!0), f(M, null, ee(ae.value, (de) => (c(), f("td", {
                  key: de.key,
                  class: it({ "dt-pin": Te.value === de.key })
                }, [
                  Ue.value && de.key === ae.value[0].key ? (c(), Ae(vi, {
                    key: 0,
                    src: S[e.imageKey],
                    alt: S[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : P("", !0),
                  lt(q.$slots, "cell-" + de.key, {
                    row: S,
                    value: S[de.key]
                  }, () => [
                    d("bdi", null, h(de.format ? de.format(S[de.key]) : S[de.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                i.value.actions ? (c(), f("td", cd, [
                  lt(q.$slots, "actions", { row: S })
                ])) : P("", !0)
              ], 2),
              i.value.details && g.value.has(le(S)) ? (c(), f("tr", dd, [
                d("td", {
                  colspan: ae.value.length + Pe.value
                }, [
                  lt(q.$slots, "details", { row: S })
                ], 8, fd)
              ])) : P("", !0)
            ], 64))), 128))
          ])) : P("", !0)
        ], 14, Wc)
      ], 8, Kc)) : P("", !0),
      I.value ? (c(), f("div", vd, [
        oe(ne(aa), { skeleton: "" }),
        oe(ne(aa))
      ])) : ie.value ? (c(), f("div", md, [
        oe(ne(Ia), { tone: "danger" }, {
          default: De(() => [
            G(h(ie.value), 1)
          ]),
          _: 1
        }),
        oe(bt, {
          size: "sm",
          onClick: H
        }, {
          default: De(() => [...O[27] || (O[27] = [
            G("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : R.value.length ? P("", !0) : (c(), f("div", hd, [
        oe(ne(Rs), { title: "نتیجه‌ای پیدا نشد" }, {
          default: De(() => [
            v.value || Object.keys(ye.value.filters).length ? (c(), Ae(bt, {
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
            })) : P("", !0)
          ]),
          _: 1
        })
      ])),
      i.value.pagination ? (c(), f("div", pd, [
        i.value.size ? (c(), f("label", gd, [
          O[29] || (O[29] = G("ردیف ", -1)),
          fe(d("select", {
            "onUpdate:modelValue": O[12] || (O[12] = (S) => u.value = S),
            "aria-label": "تعداد ردیف"
          }, [
            (c(!0), f(M, null, ee(e.sizes, (S) => (c(), f("option", {
              key: S,
              value: S
            }, h(ue(S)), 9, bd))), 128))
          ], 512), [
            [Le, u.value]
          ])
        ])) : P("", !0),
        d("span", yd, h(ue(E.value ? (r.value - 1) * u.value + 1 : 0)) + " تا " + h(ue(Math.min(r.value * u.value, E.value))) + " از " + h(ue(E.value)), 1),
        N.value > 1 ? (c(), Ae(ne(Aa), {
          key: 1,
          total: N.value,
          modelValue: r.value,
          "onUpdate:modelValue": O[13] || (O[13] = (S) => r.value = S),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : P("", !0)
      ])) : P("", !0),
      i.value.filters ? (c(), Ae(Sc, {
        key: 10,
        modelValue: x.value,
        "onUpdate:modelValue": O[14] || (O[14] = (S) => x.value = S),
        columns: be.value,
        filters: p.value,
        onApply: O[15] || (O[15] = (S) => p.value = S)
      }, null, 8, ["modelValue", "columns", "filters"])) : P("", !0),
      oe(On, {
        modelValue: y.value,
        "onUpdate:modelValue": O[19] || (O[19] = (S) => y.value = S),
        title: "تنظیمات نمایش",
        drawer: ""
      }, {
        default: De(() => [
          d("div", kd, [
            i.value.density ? (c(), f("label", wd, [
              O[31] || (O[31] = G("تراکم ردیف‌ها ", -1)),
              fe(d("select", {
                "onUpdate:modelValue": O[16] || (O[16] = (S) => U.value.density = S)
              }, [...O[30] || (O[30] = [
                d("option", { value: "compact" }, "فشرده", -1),
                d("option", { value: "normal" }, "معمولی", -1),
                d("option", { value: "comfortable" }, "باز", -1)
              ])], 512), [
                [Le, U.value.density]
              ])
            ])) : P("", !0),
            i.value.pin ? (c(), f("p", $d, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : P("", !0),
            (c(!0), f(M, null, ee(U.value.order, (S, de) => {
              var qe, Ct;
              return c(), f("div", {
                class: "dt-config",
                key: S
              }, [
                d("label", null, [
                  i.value.hide ? (c(), f("input", {
                    key: 0,
                    type: "checkbox",
                    checked: !U.value.hidden.includes(S),
                    disabled: ae.value.length === 1 && ae.value[0].key === S,
                    onChange: (_e) => U.value.hidden = _e.target.checked ? U.value.hidden.filter((ze) => ze !== S) : [...U.value.hidden, S]
                  }, null, 40, Cd)) : P("", !0),
                  G(h((qe = pe.value.get(S)) == null ? void 0 : qe.label), 1)
                ]),
                i.value.pin ? (c(), f("button", {
                  key: 0,
                  type: "button",
                  "aria-pressed": U.value.pin === S,
                  "aria-label": "ثابت کردن " + ((Ct = pe.value.get(S)) == null ? void 0 : Ct.label),
                  onClick: (_e) => U.value.pin = U.value.pin === S ? null : S
                }, h(U.value.pin === S ? "آزاد" : "ثابت"), 9, Sd)) : P("", !0),
                i.value.reorder ? (c(), f(M, { key: 1 }, [
                  d("button", {
                    type: "button",
                    disabled: de === 0,
                    "aria-label": "بالا " + S,
                    onClick: (_e) => b(de, -1)
                  }, " ↑", 8, xd),
                  d("button", {
                    type: "button",
                    disabled: de === U.value.order.length - 1,
                    "aria-label": "پایین " + S,
                    onClick: (_e) => b(de, 1)
                  }, " ↓ ", 8, Td)
                ], 64)) : P("", !0)
              ]);
            }), 128)),
            Ne.value ? P("", !0) : (c(), f("p", Vd, "ذخیرهٔ محلی در دسترس نیست.")),
            oe(bt, {
              variant: "outline",
              onClick: O[17] || (O[17] = (S) => {
                U.value = ne(zl)(l.columns), u.value = e.sizes[0];
              })
            }, {
              default: De(() => [...O[32] || (O[32] = [
                G("بازنشانی نمایش", -1)
              ])]),
              _: 1
            }),
            oe(bt, {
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
    ], 10, xc));
  }
}, Od = { class: "operation-date" }, Id = ["aria-label", "value", "disabled", "required"], Ad = ["name", "value"], Ud = {
  __name: "OperationDate",
  props: /* @__PURE__ */ ut([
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
    const t = e, l = $t(e, "modelValue"), n = T(""), a = T("");
    Fe(
      l,
      (s) => {
        if (!s || !t.withTime) {
          n.value = s || "", a.value = "";
          return;
        }
        const o = new Date(s);
        if (!Number.isFinite(o.getTime())) return;
        const r = new Date(
          o.getTime() - o.getTimezoneOffset() * 6e4
        ).toISOString();
        n.value = r.slice(0, 10), a.value = r.slice(11, 16);
      },
      { immediate: !0 }
    );
    function i(s, o) {
      n.value = s, a.value = s ? o : "", l.value = t.withTime && s ? (/* @__PURE__ */ new Date(s + "T" + (o || "00:00"))).toISOString() : s;
    }
    return (s, o) => (c(), f("div", Od, [
      oe(dn, {
        label: e.label,
        calendar: e.calendar,
        required: e.required,
        "model-value": n.value,
        "onUpdate:modelValue": o[0] || (o[0] = (r) => i(r, a.value))
      }, null, 8, ["label", "calendar", "required", "model-value"]),
      e.withTime ? (c(), f("input", {
        key: 0,
        type: "time",
        "aria-label": e.label,
        value: a.value,
        disabled: !n.value,
        required: !!n.value,
        onChange: o[1] || (o[1] = (r) => i(n.value, r.target.value))
      }, null, 40, Id)) : P("", !0),
      d("input", {
        type: "hidden",
        name: e.field,
        value: l.value
      }, null, 8, Ad)
    ]));
  }
}, Ed = {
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
}, Ds = {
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
}, ll = (e, t) => t(Ed[e] || Ds[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), Md = {
  "/v1/api/products/{sku}/verify": "بررسی اعتبار کد محصول",
  "/v1/api/Product/WithoutImageExcel/Download/{trackId}": "دریافت فایل محصولات بدون تصویر",
  "/v1/api/Defaults": "نمایش پیش‌فرض‌های کاتالوگ",
  "/v1/api/City/ByProvince/{provinceId}": "شهرهای استان",
  "/v1/api/Province/ByCountry/{countryId}": "استان‌های کشور",
  "/checkout/api/moderation": "صف بررسی دیدگاه‌ها",
  "/checkout/api/ratings/pending": "صف بررسی امتیازها"
};
function Rd(e, t, l, n, a, i) {
  var o, r;
  const s = [];
  for (const [u, v] of Object.entries(e.paths))
    if (!(u.includes("/Me/") || u.startsWith("/my-") || u.includes("WalletTopUps") || u.includes("/Debug/") || u.includes("/Callback/") || u.startsWith("/callback/")) && !(t === "wishlist" && u !== "/admin/api/popular-wishes") && !(t === "identity" && !u.startsWith("/admin/api/sessions")) && !(t === "catalog" && !u.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && u !== "/checkout/api/moderation" || t === "ratings" && u !== "/checkout/api/ratings/pending") && !(t === "notification" && u !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(u)) && !(t === "integration" && !u.startsWith("/integration/")) && !(t === "payment" && u === "/v1/api/Payment") && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(u) || !a && u.startsWith("/signing-keys/"))))
      for (const [p, m] of Object.entries(v)) {
        if (!n && p !== "get") continue;
        const g = u.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((ie) => !ie.startsWith("{")), y = g[0], x = g.at(-1), A = {
          get: u.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[p], j = l(
          Md[u] || (pi[x] ? (["keys", "Preferences"].includes(x) ? A + " " : "") + pi[x] : g.length > 1 ? A + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[x] || x) : A) + " " + (Ds[y] || { api: "فروشگاه", media: "رسانه" }[y] || y),
          p.toUpperCase() + " · " + g.join(" / ")
        ), te = ((o = m.requestBody) == null ? void 0 : o.content) || {}, W = sa(e, ((r = te["application/json"]) == null ? void 0 : r.schema) || {}), I = (m.parameters || []).filter(
          (ie) => ["path", "query"].includes(ie.in)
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
const _d = {
  key: 0,
  class: "wide"
}, jd = ["checked", "onChange"], Nd = ["onClick"], Dd = {
  key: 1,
  class: "wide"
}, Fd = {
  key: 1,
  class: "op-fields"
}, Ld = { key: 3 }, Bd = {
  key: 0,
  "aria-hidden": "true",
  class: "required-mark"
}, qd = ["name", "required"], zd = ["value"], Hd = ["name", "required"], Kd = { value: !0 }, Wd = { value: !1 }, Jd = ["name", "required"], Gd = ["name", "type", "step", "min", "max", "required", "maxlength"], zn = {
  __name: "OpField",
  props: /* @__PURE__ */ ut(["doc", "schema", "field", "t", "required", "path"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = $t(e, "modelValue"), n = se(() => sa(t.doc, t.schema) || {}), a = se(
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
      const u = os("OpField", !0);
      return n.value.type === "array" ? (c(), f("fieldset", _d, [
        d("legend", null, h(ne(ll)(e.field, e.t)), 1),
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
            }, null, 40, jd),
            G(h(p), 1)
          ]);
        }), 128)) : (c(), f(M, { key: 1 }, [
          (c(!0), f(M, null, ee(l.value, (p, m) => (c(), f("div", { key: m }, [
            oe(u, {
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
            }, h(e.t("حذف ردیف", "Remove row")), 9, Nd)
          ]))), 128)),
          d("button", {
            type: "button",
            class: "link",
            onClick: s
          }, h(e.t("افزودن ردیف", "Add row")), 1)
        ], 64))
      ])) : n.value.properties ? (c(), f("fieldset", Dd, [
        d("legend", null, h(ne(ll)(e.field, e.t)), 1),
        l.value ? (c(), f("div", Fd, [
          (c(!0), f(M, null, ee(n.value.properties, (p, m) => (c(), Ae(u, {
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
      ])) : ["date", "date-time"].includes(n.value.format) && !a.value ? (c(), Ae(Ud, {
        key: 2,
        modelValue: l.value,
        "onUpdate:modelValue": r[1] || (r[1] = (p) => l.value = p),
        field: e.field,
        label: ne(ll)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": n.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (c(), f("label", Ld, [
        d("span", null, [
          G(h(ne(ll)(e.field, e.t)), 1),
          e.required ? (c(), f("b", Bd, " *")) : P("", !0)
        ]),
        a.value ? fe((c(), f("select", {
          key: 0,
          name: e.field,
          "onUpdate:modelValue": r[2] || (r[2] = (p) => l.value = p),
          required: e.required
        }, [
          r[6] || (r[6] = d("option", { value: "" }, "—", -1)),
          (c(!0), f(M, null, ee(a.value, (p) => (c(), f("option", { value: p }, h(e.t(i[p] || p, p)), 9, zd))), 256))
        ], 8, qd)), [
          [Le, l.value]
        ]) : n.value.type === "boolean" ? fe((c(), f("select", {
          key: 1,
          name: e.field,
          "onUpdate:modelValue": r[3] || (r[3] = (p) => l.value = p),
          required: e.required
        }, [
          r[7] || (r[7] = d("option", { value: "" }, "—", -1)),
          d("option", Kd, h(e.t("بله", "Yes")), 1),
          d("option", Wd, h(e.t("خیر", "No")), 1)
        ], 8, Hd)), [
          [Le, l.value]
        ]) : ["text", "body", "description", "reason"].includes(e.field) ? fe((c(), f("textarea", {
          key: 2,
          name: e.field,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": r[4] || (r[4] = (p) => l.value = p),
          required: e.required
        }, null, 8, Jd)), [
          [Me, l.value]
        ]) : fe((c(), f("input", {
          key: 3,
          name: e.field,
          type: ["integer", "number"].includes(n.value.type) ? "number" : n.value.format === "date" ? "date" : "text",
          step: n.value.type === "integer" ? 1 : "any",
          min: n.value.minimum,
          max: n.value.maximum,
          required: e.required,
          maxlength: n.value.maxLength,
          dir: "auto",
          "onUpdate:modelValue": r[5] || (r[5] = (p) => l.value = p)
        }, null, 8, Gd)), [
          [Es, l.value]
        ])
      ]));
    };
  }
}, Xd = { key: 0 }, Yd = { key: 1 }, Zd = { key: 2 }, Qd = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const n = os("OpValue", !0);
      return Array.isArray(e.value) ? (c(), f("ol", Xd, [
        (c(!0), f(M, null, ee(e.value, (a, i) => (c(), f("li", { key: i }, [
          oe(n, {
            value: a,
            t: e.t
          }, null, 8, ["value", "t"])
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (c(), f("dl", Yd, [
        (c(!0), f(M, null, ee(e.value, (a, i) => (c(), f(M, null, [
          a != null && a !== "" ? (c(), f(M, { key: 0 }, [
            d("dt", null, h(ne(ll)(i, e.t)), 1),
            d("dd", null, [
              oe(n, {
                value: a,
                t: e.t
              }, null, 8, ["value", "t"])
            ])
          ], 64)) : P("", !0)
        ], 64))), 256))
      ])) : (c(), f("bdi", Zd, h(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, ef = {
  key: 0,
  role: "alert"
}, tf = {
  key: 1,
  class: "team"
}, lf = { class: "op-actions" }, nf = ["disabled"], af = { class: "op-fields" }, sf = ["value"], of = ["disabled"], rf = ["required"], uf = ["value"], cf = { class: "check" }, df = ["disabled"], ff = ["onClick"], vf = ["disabled", "onClick"], mf = { class: "op-actions" }, hf = ["onClick"], pf = { key: 2 }, gf = { class: "op-actions" }, gi = "/admin/api/team", bf = {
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
    return jt(() => o()), (p, m) => {
      var g;
      return c(), f(M, null, [
        i.value ? (c(), f("p", ef, h(i.value), 1)) : P("", !0),
        t.value ? (c(), f("div", tf, [
          d("p", null, h(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          d("div", lf, [
            d("button", {
              onClick: m[0] || (m[0] = (y) => {
                l.value = { name: "", scopes: [] }, n.value = null, a.value = "";
              })
            }, h(e.t("نقش جدید", "New role")), 1),
            d("button", {
              disabled: !t.value.roles.length,
              onClick: m[1] || (m[1] = (y) => r({ email: "", roleId: "", active: !0 }))
            }, h(e.t("همکار جدید", "Add staff")), 9, nf)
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
            d("div", af, [
              (c(!0), f(M, null, ee(t.value.available, (y) => (c(), f("label", {
                class: "check",
                key: y
              }, [
                fe(d("input", {
                  type: "checkbox",
                  "onUpdate:modelValue": m[3] || (m[3] = (x) => l.value.scopes = x),
                  value: y
                }, null, 8, sf), [
                  [dl, l.value.scopes]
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
            }, h(e.t("ذخیره نقش", "Save role")), 9, of),
            d("button", {
              type: "button",
              class: "link",
              onClick: m[4] || (m[4] = (y) => l.value = null)
            }, h(e.t("لغو", "Cancel")), 1)
          ], 32)) : P("", !0),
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
              }, null, 8, rf), [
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
                }, h(y.name), 9, uf))), 256))
              ], 512), [
                [Le, n.value.roleId]
              ])
            ]),
            d("label", cf, [
              fe(d("input", {
                type: "checkbox",
                "onUpdate:modelValue": m[9] || (m[9] = (y) => n.value.active = y)
              }, null, 512), [
                [dl, n.value.active]
              ]),
              G(h(e.t("دسترسی فعال", "Enabled")), 1)
            ]),
            d("button", { disabled: s.value }, h(e.t("ذخیره همکار", "Save staff")), 9, df),
            d("button", {
              type: "button",
              class: "link",
              onClick: m[10] || (m[10] = (y) => {
                n.value = null, a.value = "";
              })
            }, h(e.t("لغو", "Cancel")), 1)
          ], 32)) : P("", !0),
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
            }, h(e.t("ویرایش نقش", "Edit role")), 9, ff),
            d("button", {
              class: "link",
              disabled: s.value || t.value.members.some((x) => x.roleId === y.id),
              onClick: (x) => u(y)
            }, h(e.t("حذف نقش", "Remove role")), 9, vf)
          ]))), 128)),
          (c(!0), f(M, null, ee(t.value.members, (y) => {
            var x;
            return c(), f("div", mf, [
              d("bdi", null, h(y.email), 1),
              G(h((x = t.value.roles.find((A) => A.id === y.roleId)) == null ? void 0 : x.name) + " · " + h(y.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              d("button", {
                class: "link",
                onClick: (A) => r(y)
              }, h(e.t("ویرایش همکار", "Edit staff")), 9, hf)
            ]);
          }), 256)),
          (g = t.value.events) != null && g.length ? (c(), f("details", pf, [
            d("summary", null, h(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (c(!0), f(M, null, ee(t.value.events, (y) => {
              var x;
              return c(), f("div", gf, [
                d("time", null, h(new Date(y.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                d("bdi", null, h(y.actor === "owner" ? e.t("مالک", "Owner") : ((x = t.value.members.find((A) => A.id === y.actor)) == null ? void 0 : x.email) || y.actor), 1),
                d("bdi", null, h(y.operation), 1),
                d("strong", null, h(y.status), 1)
              ]);
            }), 256))
          ])) : P("", !0)
        ])) : P("", !0)
      ], 64);
    };
  }
}, yf = ["id"], kf = { key: 0 }, wf = {
  key: 1,
  role: "alert"
}, $f = {
  key: 2,
  role: "status"
}, Cf = { class: "op-actions" }, Sf = ["disabled"], xf = ["href"], Tf = ["data-method"], Vf = { class: "action-heading" }, Pf = ["value", "disabled"], Of = ["value"], If = ["disabled"], Af = { key: 1 }, Uf = ["required"], Ef = { key: 0 }, Mf = ["disabled"], Rf = ["disabled", "aria-label", "onClick"], _f = { key: 1 }, jf = {
  key: 2,
  class: "op-actions"
}, Nf = ["disabled"], Df = ["disabled"], Ff = {
  key: 1,
  class: "op-actions"
}, Lf = ["onClick"], Bf = {
  key: 2,
  role: "status"
}, qf = ["href"], zf = {
  key: 5,
  class: "op-actions"
}, Hf = ["disabled", "onClick"], Kf = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    const t = e, l = t.t, n = bl(), a = bl([]), i = T(""), s = T({}), o = T({}), r = bl(), u = bl(), v = T(!1), p = T(""), m = T(""), g = T(!1), y = T(), x = T(), A = T(), j = document.querySelector("#app").dataset.grants.split(" "), te = j.includes("owner"), W = te || j.includes(t.module + ".write"), I = se(() => a.value.find((U) => U.key === i.value)), ie = se(() => {
      var Te, ae;
      const U = ft.value;
      if (!U) return [];
      const Y = U.orderId || (t.module === "order" ? U.id : null), re = U.invoiceId || (t.module === "invoice" ? U.id : null), pe = U.customerId;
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
          re,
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
          t.module === "customer" && ((ae = (Te = I.value) == null ? void 0 : Te.resource) != null && ae.endsWith("Customer")) ? U.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([Pe, , , b]) => b && Pe !== t.anchor && document.getElementById(Pe));
    });
    let ue;
    function le([U, Y, re, pe]) {
      const Te = document.getElementById(U);
      Te && (location.hash && (location.hash = U), Te.dispatchEvent(
        new CustomEvent("record", { detail: { path: Y, key: re, value: pe } })
      ), Te.scrollIntoView({ block: "start" }));
    }
    function be() {
      if (!ue || v.value) return;
      const { path: U, key: Y, value: re } = ue;
      ue = null;
      const pe = a.value.find((Te) => Te.method === "get" && Te.path === U);
      pe && (k(pe), s.value[Y] = re, ge());
    }
    function ye(U) {
      v.value || (ue = U.detail, A.value.open ? be() : A.value.open = !0);
    }
    jt(() => A.value.addEventListener("record", ye)), ml(() => {
      ue = null;
    });
    const $e = se(() => {
      const U = r.value;
      return Array.isArray(U) ? U : Array.isArray(U == null ? void 0 : U.items) && !U.id && !U.ticket ? U.items : Array.isArray(U == null ? void 0 : U.keys) ? U.keys : null;
    }), xe = se(
      () => {
        var U;
        return ((U = $e.value) == null ? void 0 : U.map((Y, re) => ({ ...Y, _idx: re }))) || [];
      }
    ), E = se(() => {
      const U = Object.keys(xe.value[0] || {}).filter(
        (re) => re !== "_idx" && xe.value.some((pe) => pe[re] != null && typeof pe[re] != "object")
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
      return [...new Set(Y.concat(U))].filter((re) => U.includes(re)).slice(0, 5).map((re) => ({
        key: re,
        label: ll(re, l),
        width: 150,
        type: typeof xe.value[0][re] == "number" ? "number" : "text",
        format: (pe) => typeof pe == "boolean" ? pe ? l("بله", "Yes") : l("خیر", "No") : pe
      }));
    }), N = se(() => {
      var U, Y, re;
      return ((re = (Y = (U = n.value) == null ? void 0 : U.servers) == null ? void 0 : Y[0]) == null ? void 0 : re.url) || "";
    }), R = se(
      () => a.value.filter(
        (U) => {
          var Y, re, pe;
          return U.resource === ((Y = I.value) == null ? void 0 : Y.resource) && U !== I.value && (U.path.includes("{") || U.params.some((Te) => Te.name === "id") || ((re = U.schema.properties) == null ? void 0 : re.id) || ((pe = U.schema.properties) == null ? void 0 : pe.paymentId)) && !U.path.endsWith("/upload") && !U.path.endsWith("/download");
        }
      )
    ), H = se(() => Number(s.value.pageNumber) || 1), F = se(
      () => {
        var U;
        return (U = I.value) == null ? void 0 : U.params.some((Y) => Y.name === "pageNumber");
      }
    ), $ = se(
      () => {
        var U, Y, re;
        return ((U = r.value) == null ? void 0 : U.hasNext) ?? (((Y = r.value) == null ? void 0 : Y.totalCount) != null ? H.value * (r.value.pageSize || s.value.pageSize || 20) < r.value.totalCount : ((re = $e.value) == null ? void 0 : re.length) >= (s.value.pageSize || 20));
      }
    );
    function k(U, Y) {
      var re, pe, Te;
      if (U) {
        i.value = U.key, s.value = {}, o.value = U.schema.type === "array" ? [] : {}, r.value = u.value = x.value = y.value = void 0, p.value = m.value = "";
        for (const ae of U.params) {
          const Pe = (Y == null ? void 0 : Y[ae.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local" }[ae.name];
          Pe != null && (s.value[ae.name] = Pe);
        }
        if ((re = U.schema.properties) != null && re.tenantId && (o.value.tenantId = "local"), Y) {
          if (U.method === "put" && !U.path.endsWith("/Status"))
            for (const ae in U.schema.properties)
              Y[ae] != null && (o.value[ae] = JSON.parse(JSON.stringify(Y[ae])));
          (pe = U.schema.properties) != null && pe.id && (o.value.id = Y.id), (Te = U.schema.properties) != null && Te.paymentId && (o.value.paymentId = Y.id), U.path === "/tickets/reply" && (x.value = Y.id), U.method === "get" && U.params.every((ae) => !ae.required || s.value[ae.name]) && ge(), A.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function C(U) {
      if (g.value = U.target.open, !g.value) {
        u.value = r.value = void 0, y.value = null, s.value = {}, o.value = {};
        return;
      }
      if (v.value) return;
      if (!n.value)
        try {
          n.value = await Ft("/admin/docs/" + t.module + "/openapi.json"), a.value = Rd(n.value, t.module, l, W, te, t.anchor);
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
      const Y = a.value.find((re) => re.path === t.home && re.method === "get") || a.value.find((re) => re.method === "get");
      k(Y), Y && await ge();
    }
    function D(U) {
      let Y = U.path;
      const re = new URLSearchParams();
      for (const pe of U.params) {
        const Te = s.value[pe.name];
        if (pe.in === "path") {
          if (!Te || [".", ".."].includes(Te) || /[/?#\\]/.test(Te))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          Y = Y.replace("{" + pe.name + "}", encodeURIComponent(Te));
        } else Te != null && Te !== "" && re.set(pe.name, Te);
      }
      return N.value + Y + (re.size ? "?" + re : "");
    }
    async function ge() {
      if (v.value) return;
      const U = I.value;
      if (!(U.method !== "get" && !confirm(
        [
          U.title,
          s.value.id || o.value.id || o.value.paymentId || o.value.code,
          o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
          l("تغییر ثبت شود؟", "Apply this change?")
        ].filter(Boolean).join(" · ")
      ))) {
        v.value = !0, p.value = m.value = "", r.value = u.value = void 0;
        try {
          let Y = oa(o.value);
          if (U.binary && (Y = y.value), U.path === "/tickets/reply" && y.value) {
            const pe = await Ft(
              N.value + "/tickets/upload?" + new URLSearchParams({ id: Y.id, name: y.value.name }),
              "post",
              y.value
            );
            Y.attachment = "media:" + pe.id;
          }
          const re = await Ft(
            D(U),
            U.method,
            U.method === "get" ? void 0 : Y
          );
          if (!g.value) return;
          r.value = re, U.method !== "get" && (m.value = l("عملیات انجام شد.", "Saved."), U.path === "/tickets/reply" ? (k(a.value.find((pe) => pe.path === "/tickets/find")), s.value.id = Y.id, r.value = await Ft(D(I.value))) : re || (k(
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
    function Ne(U) {
      s.value.pageNumber = H.value + U, ge();
    }
    function zt(U) {
      u.value = $e.value[U._idx];
      const Y = R.value.find(
        (re) => re.method === "get" && (re.path.endsWith("/{id}") || re.path.endsWith("/find"))
      );
      Y && u.value.id && k(Y, u.value);
    }
    const ft = se(
      () => {
        var U, Y, re;
        return u.value || ((U = r.value) == null ? void 0 : U.ticket) || ((Y = r.value) != null && Y.id || (re = r.value) != null && re.code ? r.value : null);
      }
    );
    return (U, Y) => {
      var re, pe, Te;
      return c(), f("details", {
        ref_key: "root",
        ref: A,
        class: "op",
        id: e.anchor,
        onToggle: Ee(C, ["self"])
      }, [
        d("summary", null, [
          G(h(e.title) + " ", 1),
          ne(W) ? P("", !0) : (c(), f("small", kf, h(ne(l)("فقط خواندن", "Read only")), 1))
        ]),
        g.value ? (c(), f(M, { key: 0 }, [
          e.module === "identity" ? (c(), Ae(bf, {
            key: 0,
            t: ne(l)
          }, null, 8, ["t"])) : P("", !0),
          p.value ? (c(), f("p", wf, h(p.value), 1)) : P("", !0),
          m.value ? (c(), f("p", $f, h(m.value), 1)) : P("", !0),
          I.value ? (c(), f(M, { key: 3 }, [
            d("div", Cf, [
              d("button", {
                disabled: v.value,
                class: "link",
                onClick: Y[0] || (Y[0] = (ae) => {
                  k(
                    a.value.find((Pe) => Pe.path === e.home && Pe.method === "get") || a.value.find((Pe) => Pe.method === "get")
                  ), ge();
                })
              }, h(ne(l)("بازگشت به فهرست", "Back to list")), 9, Sf),
              d("a", {
                href: "/admin/docs/" + e.module
              }, "Scalar ↗", 8, xf)
            ]),
            d("form", {
              class: "action-form",
              "data-method": I.value.method,
              onSubmit: Ee(ge, ["prevent"])
            }, [
              d("div", Vf, [
                d("strong", null, h(I.value.title), 1),
                d("span", null, h(I.value.method === "get" ? ne(l)("مشاهده", "Read") : I.value.method === "delete" ? ne(l)("حذف", "Delete") : I.value.method === "post" ? ne(l)("ثبت یا اجرا", "Submit") : ne(l)("ویرایش", "Edit")), 1)
              ]),
              d("label", null, [
                G(h(ne(l)("عملیات", "Action")), 1),
                d("select", {
                  value: i.value,
                  disabled: v.value,
                  onChange: Y[1] || (Y[1] = (ae) => k(a.value.find((Pe) => Pe.key === ae.target.value)))
                }, [
                  (c(!0), f(M, null, ee(a.value, (ae) => (c(), f("option", {
                    key: ae.key,
                    value: ae.key
                  }, h(ae.title), 9, Of))), 128))
                ], 40, Pf)
              ]),
              (c(), f("fieldset", {
                key: i.value,
                disabled: v.value,
                class: "op-fields"
              }, [
                (c(!0), f(M, null, ee(I.value.params, (ae) => (c(), Ae(zn, {
                  key: ae.name,
                  schema: ae.schema,
                  doc: n.value,
                  field: ae.name,
                  modelValue: s.value[ae.name],
                  "onUpdate:modelValue": (Pe) => s.value[ae.name] = Pe,
                  required: ae.required,
                  path: I.value.path,
                  t: ne(l)
                }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                (c(!0), f(M, null, ee(I.value.schema.properties, (ae, Pe) => {
                  var b;
                  return c(), Ae(zn, {
                    key: "b" + Pe,
                    schema: ae,
                    doc: n.value,
                    field: Pe,
                    modelValue: o.value[Pe],
                    "onUpdate:modelValue": (w) => o.value[Pe] = w,
                    required: (b = I.value.schema.required) == null ? void 0 : b.includes(Pe),
                    path: I.value.path,
                    t: ne(l)
                  }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]);
                }), 128)),
                I.value.schema.type === "array" ? (c(), Ae(zn, {
                  key: 0,
                  schema: I.value.schema,
                  doc: n.value,
                  field: "items",
                  modelValue: o.value,
                  "onUpdate:modelValue": Y[2] || (Y[2] = (ae) => o.value = ae),
                  path: I.value.path,
                  t: ne(l)
                }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : P("", !0),
                I.value.binary || I.value.path === "/tickets/reply" ? (c(), f("label", Af, [
                  G(h(ne(l)("پیوست خصوصی", "Private attachment")), 1),
                  d("input", {
                    type: "file",
                    required: I.value.binary,
                    onChange: Y[3] || (Y[3] = (ae) => y.value = ae.target.files[0])
                  }, null, 40, Uf)
                ])) : P("", !0)
              ], 8, If)),
              I.value.method !== "get" ? (c(), f("small", Ef, h(ne(l)(
                "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                "Amounts in IRR. Review before submitting."
              )), 1)) : P("", !0),
              d("button", {
                class: "execute",
                disabled: v.value
              }, h(v.value ? ne(l)("در حال اجرا…", "Working…") : I.value.title), 9, Mf)
            ], 40, Tf),
            $e.value ? (c(), f(M, { key: 0 }, [
              E.value.length ? (c(), Ae(Pd, {
                key: i.value + H.value,
                title: e.title,
                columns: E.value,
                rows: xe.value,
                "row-key": "_idx",
                views: ["table", "cards", "list"],
                features: { actions: !0, filters: !0 },
                locale: ne(l)("fa", "en")
              }, {
                actions: De(({ row: ae }) => [
                  d("button", {
                    type: "button",
                    class: "link",
                    disabled: v.value,
                    "aria-label": ne(l)("جزئیات", "Details"),
                    onClick: (Pe) => zt(ae)
                  }, " ••• ", 8, Rf)
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "locale"])) : (c(), f("p", _f, h(ne(l)("هنوز رکوردی وجود ندارد.", "No records yet.")), 1)),
              F.value ? (c(), f("div", jf, [
                d("button", {
                  disabled: v.value || H.value <= 1,
                  onClick: Y[4] || (Y[4] = (ae) => Ne(-1))
                }, h(ne(l)("قبلی", "Previous")), 9, Nf),
                G(h(H.value), 1),
                d("button", {
                  disabled: v.value || !$.value,
                  onClick: Y[5] || (Y[5] = (ae) => Ne(1))
                }, h(ne(l)("بعدی", "Next")), 9, Df)
              ])) : P("", !0)
            ], 64)) : P("", !0),
            ie.value.length ? (c(), f("div", Ff, [
              (c(!0), f(M, null, ee(ie.value, (ae) => (c(), f("button", {
                class: "link",
                onClick: (Pe) => le(ae)
              }, h(ae[4]), 9, Lf))), 256))
            ])) : P("", !0),
            (re = r.value) != null && re.token || (pe = r.value) != null && pe.activationKey ? (c(), f("p", Bf, h(ne(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : P("", !0),
            u.value || !$e.value && r.value ? (c(), Ae(Qd, {
              key: 3,
              value: u.value || r.value,
              t: ne(l)
            }, null, 8, ["value", "t"])) : P("", !0),
            (Te = r.value) != null && Te.ticket ? (c(!0), f(M, { key: 4 }, ee(r.value.messages, (ae) => {
              var Pe;
              return c(), f(M, null, [
                (Pe = ae.attachment) != null && Pe.startsWith("media:") ? (c(), f("a", {
                  key: 0,
                  href: N.value + "/tickets/download?id=" + encodeURIComponent(r.value.ticket.id) + "&file=" + encodeURIComponent(ae.attachment.slice(6)),
                  download: ""
                }, h(ne(l)("دریافت پیوست", "Download attachment")) + " · " + h(ae.authorName), 9, qf)) : P("", !0)
              ], 64);
            }), 256)) : P("", !0),
            ft.value ? (c(), f("div", zf, [
              (c(!0), f(M, null, ee(R.value, (ae) => (c(), f("button", {
                key: ae.key,
                disabled: v.value,
                onClick: (Pe) => k(ae, ft.value)
              }, h(ae.title), 9, Hf))), 128))
            ])) : P("", !0)
          ], 64)) : P("", !0)
        ], 64)) : P("", !0)
      ], 40, yf);
    };
  }
};
function et(e, t, l, n, a) {
  return (i) => () => Z(Kf, { module: e, anchor: t, title: i(l, n), home: a, t: i });
}
const Wf = et("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), Jf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Wf
}, Symbol.toStringTag, { value: "Module" })), Gf = et("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), Xf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Gf
}, Symbol.toStringTag, { value: "Module" })), Yf = { class: "ck-choice" }, Zf = ["value"], Qf = ["indeterminate", "role"], Zl = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ ut({
    kind: { default: "checkbox" },
    option: [String, Number],
    mixed: Boolean
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = $t(e, "modelValue");
    return (l, n) => (c(), f("label", Yf, [
      e.kind === "radio" ? fe((c(), f("input", ul({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": n[0] || (n[0] = (a) => t.value = a),
        value: e.option
      }, l.$attrs), null, 16, Zf)), [
        [As, t.value]
      ]) : fe((c(), f("input", ul({
        key: 1,
        type: "checkbox",
        indeterminate: e.mixed,
        "onUpdate:modelValue": n[1] || (n[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, Qf)), [
        [dl, t.value]
      ]),
      lt(l.$slots, "default")
    ]));
  }
}), ev = { class: "library" }, tv = { class: "media-space" }, lv = ["max", "value", "aria-label"], nv = ["accept"], av = ["disabled"], iv = { value: "" }, sv = ["disabled"], ov = {
  key: 0,
  role: "alert"
}, rv = { role: "status" }, uv = { class: "media-cards" }, cv = ["onClick"], dv = ["src", "alt"], fv = { key: 1 }, vv = { key: 1 }, mv = {
  key: 2,
  class: "pair"
}, hv = ["disabled"], pv = ["disabled"], gv = ["src", "alt"], bv = ["href"], yv = {
  key: 1,
  role: "alert"
}, kv = ["disabled"], wv = ["disabled"], Fs = /* @__PURE__ */ Rt({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, n = T([]), a = T([]), i = T(0), s = T(0), o = T(0), r = T(0), u = T(""), v = T(""), p = T(!1), m = T(!1), g = T(""), y = T(""), x = T(!1), A = T(), j = T(), te = T(""), W = T(!!e.picker), I = (E) => "/media/library/" + E;
    function ie(E) {
      return Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        E >= 1073741824 ? E / 1073741824 : E >= 1048576 ? E / 1048576 : E / 1024
      ) + (E >= 1073741824 ? " GiB" : E >= 1048576 ? " MiB" : " KiB");
    }
    async function ue(E, N = "GET", R) {
      const H = await fetch("/api/v1/media" + E, {
        method: N,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": R instanceof File ? "application/octet-stream" : "application/json"
        },
        body: R,
        cache: "no-store"
      });
      if (!H.ok) throw H.status;
      if (H.status !== 204) return H.json();
    }
    async function le(E) {
      if (!m.value) {
        m.value = !0, g.value = "", y.value = "";
        try {
          await E();
        } catch (N) {
          const R = {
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
          g.value = R[Number(N)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          m.value = !1;
        }
      }
    }
    async function be(E = 0) {
      const N = await ue(
        "?" + new URLSearchParams({
          q: u.value,
          folder: v.value,
          unused: p.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(E)
        })
      );
      n.value = N.files, a.value = N.folders, i.value = N.used, s.value = N.quota, o.value = N.total, r.value = E;
    }
    jt(() => le(() => be()));
    function ye() {
      var N, R;
      const E = (R = (N = j.value) == null ? void 0 : N.files) == null ? void 0 : R[0];
      E && le(async () => {
        const H = await ue(
          "?" + new URLSearchParams({
            name: E.name,
            imageOnly: String(!!e.picker),
            public: String(W.value),
            folder: te.value
          }),
          "POST",
          E
        );
        u.value = "", v.value = "", p.value = !1, j.value.value = "", await be(), y.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + H.name, e.picker && H.thumbnail && l("pick", H.id);
      });
    }
    function $e(E) {
      g.value = "", A.value = { ...E }, x.value = !0;
    }
    function xe(E = !1) {
      const N = A.value;
      E && !confirm(e.t("فایل حذف شود؟ ", "Delete file? ") + N.name) || le(async () => {
        await ue(
          "/" + N.id,
          E ? "DELETE" : "PUT",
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
    return (E, N) => (c(), f("div", ev, [
      d("div", tv, [
        d("strong", null, h(e.t("فضای مصرف‌شده", "Storage used")), 1),
        d("bdi", null, h(ie(i.value)) + " / " + h(ie(s.value)), 1),
        d("progress", {
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 8, lv)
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
          }, null, 8, nv)
        ]),
        oe(at, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: te.value,
          "onUpdate:modelValue": N[0] || (N[0] = (R) => te.value = R),
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? P("", !0) : (c(), Ae(Zl, {
          key: 0,
          kind: "switch",
          modelValue: W.value,
          "onUpdate:modelValue": N[1] || (N[1] = (R) => W.value = R)
        }, {
          default: De(() => [
            G(h(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        d("button", { disabled: m.value }, h(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, av)
      ], 32),
      d("small", null, h(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      d("form", {
        class: "media-tools",
        onSubmit: N[5] || (N[5] = Ee((R) => le(() => be()), ["prevent"]))
      }, [
        oe(at, {
          modelValue: u.value,
          "onUpdate:modelValue": N[2] || (N[2] = (R) => u.value = R),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        d("label", null, [
          G(h(e.t("پوشه", "Folder")), 1),
          fe(d("select", {
            "onUpdate:modelValue": N[3] || (N[3] = (R) => v.value = R)
          }, [
            d("option", iv, h(e.t("همه", "All")), 1),
            (c(!0), f(M, null, ee(a.value, (R) => (c(), f("option", { key: R }, h(R), 1))), 128))
          ], 512), [
            [Le, v.value]
          ])
        ]),
        oe(Zl, {
          modelValue: p.value,
          "onUpdate:modelValue": N[4] || (N[4] = (R) => p.value = R)
        }, {
          default: De(() => [
            G(h(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        d("button", { disabled: m.value }, h(e.t("جست‌وجو در رسانه", "Find media")), 9, sv)
      ], 32),
      g.value && !x.value ? (c(), f("p", ov, h(g.value), 1)) : P("", !0),
      d("p", rv, h(m.value ? e.t("در حال پردازش…", "Working…") : y.value), 1),
      d("div", uv, [
        (c(!0), f(M, null, ee(n.value, (R) => (c(), f("button", {
          key: R.id,
          type: "button",
          class: "asset",
          onClick: (H) => e.picker ? l("pick", R.id) : $e(R)
        }, [
          R.thumbnail ? (c(), f("img", {
            key: 0,
            src: I(R.id) + "?thumb=1",
            alt: R.alt,
            loading: "lazy"
          }, null, 8, dv)) : (c(), f("bdi", fv, h(R.mime), 1)),
          N[15] || (N[15] = G()),
          d("bdi", null, h(R.name), 1),
          d("small", null, h(R.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + h(ie(R.size + R.thumbnail)) + " · " + h(R.references) + " " + h(e.t("ارجاع", "links")), 1)
        ], 8, cv))), 128))
      ]),
      !o.value && !m.value ? (c(), f("p", vv, h(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : P("", !0),
      o.value > 30 ? (c(), f("div", mv, [
        d("button", {
          type: "button",
          disabled: !r.value,
          onClick: N[6] || (N[6] = (R) => le(() => be(r.value - 30)))
        }, h(e.t("قبلی", "Previous")), 9, hv),
        d("button", {
          type: "button",
          disabled: r.value + 30 >= o.value,
          onClick: N[7] || (N[7] = (R) => le(() => be(r.value + 30)))
        }, h(e.t("بعدی", "Next")), 9, pv)
      ])) : P("", !0),
      oe(On, {
        modelValue: x.value,
        "onUpdate:modelValue": N[14] || (N[14] = (R) => x.value = R),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: De(() => [
          A.value ? (c(), f("form", {
            key: 0,
            onSubmit: N[13] || (N[13] = Ee((R) => xe(), ["prevent"]))
          }, [
            d("bdi", null, h(A.value.id), 1),
            A.value.thumbnail ? (c(), f("img", {
              key: 0,
              src: I(A.value.id) + "?thumb=1",
              alt: A.value.alt
            }, null, 8, gv)) : P("", !0),
            oe(at, {
              required: "",
              modelValue: A.value.name,
              "onUpdate:modelValue": N[8] || (N[8] = (R) => A.value.name = R),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            oe(at, {
              modelValue: A.value.folder,
              "onUpdate:modelValue": N[9] || (N[9] = (R) => A.value.folder = R),
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            oe(at, {
              modelValue: A.value.alt,
              "onUpdate:modelValue": N[10] || (N[10] = (R) => A.value.alt = R),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            oe(Zl, {
              modelValue: A.value.public,
              "onUpdate:modelValue": N[11] || (N[11] = (R) => A.value.public = R),
              disabled: !!A.value.references
            }, {
              default: De(() => [
                G(h(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            d("a", {
              href: I(A.value.id) + "?download=1"
            }, h(e.t("دریافت فایل", "Download")), 9, bv),
            g.value ? (c(), f("p", yv, h(g.value), 1)) : P("", !0),
            d("button", { disabled: m.value }, h(e.t("ذخیرهٔ فایل", "Save file")), 9, kv),
            d("button", {
              class: "link",
              type: "button",
              disabled: m.value || !!A.value.references,
              onClick: N[12] || (N[12] = (R) => xe(!0))
            }, h(e.t("حذف فایل", "Delete file")), 9, wv)
          ], 32)) : P("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), fn = /* @__PURE__ */ Rt({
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
      (c(), Ae(jo, { to: "body" }, [
        oe(On, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: De(() => [
            l.value ? (c(), Ae(Fs, {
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
}), $v = ["id"], Cv = ["aria-pressed", "onClick"], Sv = { class: "pub-grid" }, xv = ["placeholder", "aria-label"], Tv = { class: "pub-line" }, Vv = { key: 0 }, Pv = ["onClick", "aria-pressed"], Ov = ["value"], Iv = { key: 0 }, Av = { key: 0 }, Uv = { key: 2 }, Ev = { value: "" }, Mv = ["value"], Rv = { class: "pub-line" }, _v = ["aria-label"], jv = ["value"], Nv = {
  key: 0,
  class: "pub-check"
}, Dv = ["onUpdate:modelValue"], Fv = ["value"], Lv = { class: "pub-line" }, Bv = ["src"], qv = ["onClick"], zv = { key: 6 }, Hv = { class: "pub-line" }, Kv = ["onUpdate:modelValue", "aria-label"], Wv = { class: "pub-check" }, Jv = ["disabled"], Gv = ["href"], Xv = ["disabled"], Yv = {
  role: "status",
  "aria-live": "polite"
}, Ls = /* @__PURE__ */ Rt({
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
    function I($) {
      const k = $ ? { ...$ } : t ? {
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
      for (const C of Object.keys(W)) {
        const D = k[C] ? new Date(k[C]) : null, ge = D ? new Date(D.getTime() - D.getTimezoneOffset() * 6e4).toISOString() : "";
        j.value[C] = ge.slice(0, 10), te.value[C] = ge.slice(11, 16) || "00:00";
      }
    }
    I();
    async function ie($, k = "GET", C) {
      const D = await fetch($, {
        method: k,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: C ? JSON.stringify(C) : void 0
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
    async function ue($) {
      if (!m.value) {
        m.value = !0, g.value = "";
        try {
          await $();
        } catch (k) {
          g.value = k.message;
        } finally {
          m.value = !1;
        }
      }
    }
    async function le() {
      const [$, k, C] = await Promise.all([
        ie(l),
        ie("/api/v1/catalog/taxonomy"),
        t ? ie("/api/v1/content") : null
      ]);
      i.value = $, o.value = k.terms, s.value = C || $, await be();
    }
    async function be() {
      const $ = await ie(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(x.value)
      ), k = r.value.filter(
        (C) => {
          var D;
          return u.value.target === C.id || ((D = u.value.products) == null ? void 0 : D.includes(C.id));
        }
      );
      r.value = [
        ...new Map([...k, ...$].map((C) => [C.id, C])).values()
      ];
    }
    function ye($) {
      t ? p.value = $ : v.value = $, y.value = "", g.value = "", I();
    }
    const $e = se(
      () => i.value.filter(
        ($) => t ? $.location === p.value : $.kind === v.value
      )
    );
    function xe($, k) {
      const C = [$.title || $.name];
      let D = $.parent;
      for (; D && C.length < 10; ) {
        const ge = k.find((Ne) => Ne.id === D);
        if (!ge) break;
        C.unshift(ge.title || ge.name), D = ge.parent;
      }
      return C.join(" / ");
    }
    const E = se(
      () => (t ? $e.value : i.value.filter(($) => $.kind === "category")).filter(
        ($) => $.id !== u.value.id
      )
    ), N = se(
      () => $e.value.filter(($) => $.title.includes(y.value)).map(($) => ({ ...$, label: xe($, t ? $e.value : i.value) })).sort(($, k) => $.label.localeCompare(k.label))
    );
    function R($) {
      const k = $ === "product" ? r.value : $ === "brand" || $ === "category" ? o.value.filter((D) => D.kind === $) : s.value.filter(
        (D) => D.kind === ($ === "topic" ? "category" : $)
      ), C = k.map((D) => ({ value: D.id, label: xe(D, k) }));
      if ($ === "product")
        for (const D of t ? [u.value.target] : u.value.products || [])
          D && !C.some((ge) => ge.value === D) && C.push({
            value: D,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + D.slice(0, 8)
          });
      return C;
    }
    function H($ = !1) {
      if (!$ && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        g.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const k = { ...u.value };
      delete k.label, !($ && !confirm(e.t("این مورد حذف شود؟", "Delete this entry?"))) && ue(async () => {
        if (!t) {
          k.tags = A.value.split(/[,،]/).map((C) => C.trim()).filter(Boolean);
          for (const C of Object.keys(W))
            k[C] = j.value[C] ? (/* @__PURE__ */ new Date(
              j.value[C] + "T" + (te.value[C] || "00:00")
            )).toISOString() : null;
        }
        await ie(
          l + (k.id ? "/" + k.id : ""),
          $ ? "DELETE" : k.id ? "PUT" : "POST",
          $ ? { revision: k.revision } : k
        ), I(), await le(), g.value = $ ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function F($) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[$.kind] + "/" + encodeURIComponent($.slug);
    }
    return ($, k) => (c(), f("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: k[25] || (k[25] = Ee((C) => C.target.open && ue(le), ["self"]))
    }, [
      d("summary", null, h(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      d("nav", null, [
        (c(!0), f(M, null, ee(t ? a : n, (C, D) => (c(), f("button", {
          "aria-pressed": D === (t ? p.value : v.value),
          onClick: (ge) => ye(String(D))
        }, h(C), 9, Cv))), 256))
      ]),
      d("div", Sv, [
        d("div", null, [
          fe(d("input", {
            type: "search",
            "onUpdate:modelValue": k[0] || (k[0] = (C) => y.value = C),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, xv), [
            [Me, y.value]
          ]),
          d("div", Tv, [
            d("button", {
              class: "link",
              onClick: k[1] || (k[1] = (C) => I())
            }, h(e.t("＋ مورد جدید", "New entry")), 1),
            d("button", {
              class: "link",
              onClick: k[2] || (k[2] = (C) => ue(le))
            }, h(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !N.value.length && !m.value ? (c(), f("p", Vv, h(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : P("", !0),
          d("ul", null, [
            (c(!0), f(M, null, ee(N.value, (C) => (c(), f("li", {
              key: C.id
            }, [
              d("button", {
                type: "button",
                class: "link",
                onClick: (D) => I(C),
                "aria-pressed": u.value.id === C.id
              }, [
                d("bdi", null, h(C.label), 1),
                d("small", null, h(C.published ? C.start && Date.parse(C.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : C.end && Date.parse(C.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, Pv)
            ]))), 128))
          ])
        ]),
        (c(), f("form", {
          onSubmit: k[24] || (k[24] = Ee((C) => H(), ["prevent"])),
          key: u.value.id || v.value + p.value
        }, [
          d("label", null, [
            G(h(e.t("عنوان", "Title")), 1),
            fe(d("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": k[3] || (k[3] = (C) => u.value.title = C),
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
                "onUpdate:modelValue": k[4] || (k[4] = (C) => u.value.kind = C),
                onChange: k[5] || (k[5] = (C) => {
                  u.value.target = "", u.value.auto = !1;
                })
              }, [
                (c(), f(M, null, ee(n, (C, D) => d("option", { value: D }, h(C), 9, Ov)), 64))
              ], 544), [
                [Le, u.value.kind]
              ])
            ]),
            u.value.kind === "link" ? (c(), f("label", Iv, [
              G(h(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              fe(d("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": k[6] || (k[6] = (C) => u.value.target = C),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [Me, u.value.target]
              ])
            ])) : P("", !0)
          ], 64)) : (c(), f(M, { key: 1 }, [
            d("label", null, [
              G(h(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              fe(d("input", {
                name: "slug",
                "onUpdate:modelValue": k[7] || (k[7] = (C) => u.value.slug = C),
                dir: "auto"
              }, null, 512), [
                [Me, u.value.slug]
              ])
            ]),
            v.value === "banner" ? (c(), f("label", Av, [
              G(h(e.t("پیوند بنر", "Banner URL")), 1),
              fe(d("input", {
                dir: "ltr",
                "onUpdate:modelValue": k[8] || (k[8] = (C) => u.value.link = C)
              }, null, 512), [
                [Me, u.value.link]
              ])
            ])) : (c(), f(M, { key: 1 }, [
              d("label", null, [
                G(h(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                fe(d("textarea", {
                  "onUpdate:modelValue": k[9] || (k[9] = (C) => u.value.summary = C),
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
                  "onUpdate:modelValue": k[10] || (k[10] = (C) => u.value.body = C),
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
                  "onUpdate:modelValue": k[11] || (k[11] = (C) => u.value.author = C)
                }, null, 512), [
                  [Me, u.value.author]
                ])
              ]),
              d("label", null, [
                G(h(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                fe(d("input", {
                  "onUpdate:modelValue": k[12] || (k[12] = (C) => A.value = C)
                }, null, 512), [
                  [Me, A.value]
                ])
              ])
            ], 64)) : P("", !0)
          ], 64)),
          t || v.value === "category" || v.value === "article" ? (c(), f("label", Uv, [
            G(h(t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic")), 1),
            fe(d("select", {
              name: "parent",
              "onUpdate:modelValue": k[13] || (k[13] = (C) => u.value.parent = C)
            }, [
              d("option", Ev, h(e.t("ریشه", "Root")), 1),
              (c(!0), f(M, null, ee(E.value, (C) => (c(), f("option", {
                value: C.id
              }, h(xe(C, E.value)), 9, Mv))), 256))
            ], 512), [
              [Le, u.value.parent]
            ])
          ])) : P("", !0),
          (t ? u.value.kind === "product" : ["collection", "article", "page"].includes(v.value)) ? (c(), f(M, { key: 3 }, [
            d("div", Rv, [
              fe(d("input", {
                "onUpdate:modelValue": k[14] || (k[14] = (C) => x.value = C),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: k[15] || (k[15] = Yt(Ee((C) => ue(be), ["prevent"]), ["enter"]))
              }, null, 40, _v), [
                [Me, x.value]
              ]),
              d("button", {
                type: "button",
                class: "link",
                onClick: k[16] || (k[16] = (C) => ue(be))
              }, h(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? P("", !0) : (c(), Ae(_s, {
              key: 0,
              modelValue: u.value.products,
              "onUpdate:modelValue": k[17] || (k[17] = (C) => u.value.products = C),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: R("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : P("", !0),
          t && !["group", "link"].includes(u.value.kind) ? (c(), f(M, { key: 4 }, [
            d("label", null, [
              G(h(e.t("مقصد", "Destination")), 1),
              fe(d("select", {
                required: "",
                "onUpdate:modelValue": k[18] || (k[18] = (C) => u.value.target = C),
                name: "target"
              }, [
                k[26] || (k[26] = d("option", { value: "" }, "—", -1)),
                (c(!0), f(M, null, ee(R(u.value.kind), (C) => (c(), f("option", {
                  value: C.value
                }, h(C.label), 9, jv))), 256))
              ], 512), [
                [Le, u.value.target]
              ])
            ]),
            ["topic", "category"].includes(u.value.kind) ? (c(), f("label", Nv, [
              fe(d("input", {
                type: "checkbox",
                "onUpdate:modelValue": k[19] || (k[19] = (C) => u.value.auto = C)
              }, null, 512), [
                [dl, u.value.auto]
              ]),
              G(h(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : P("", !0)
          ], 64)) : P("", !0),
          !t && v.value === "collection" ? (c(), f(M, { key: 5 }, [
            (c(), f(M, null, ee(["category", "brand"], (C) => d("label", null, [
              G(h(C === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              fe(d("select", {
                "onUpdate:modelValue": (D) => u.value[C] = D
              }, [
                k[27] || (k[27] = d("option", { value: "" }, "—", -1)),
                (c(!0), f(M, null, ee(R(C), (D) => (c(), f("option", {
                  value: D.value
                }, h(D.label), 9, Fv))), 256))
              ], 8, Dv), [
                [Le, u.value[C]]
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
                "onUpdate:modelValue": k[20] || (k[20] = (C) => u.value.maxPrice = C)
              }, null, 512), [
                [
                  Me,
                  u.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : P("", !0),
          (c(!0), f(M, null, ee(t ? ["image", "icon"] : v.value === "banner" ? ["image", "mobile"] : ["image"], (C) => (c(), f("div", Lv, [
            u.value[C] ? (c(), f("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + u.value[C] + "?thumb=1",
              alt: ""
            }, null, 8, Bv)) : P("", !0),
            oe(fn, {
              t: e.t,
              label: C === "icon" ? e.t("انتخاب آیکون", "Pick icon") : C === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (D) => u.value[C] = D
            }, null, 8, ["t", "label", "onPick"]),
            u.value[C] ? (c(), f("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (D) => u.value[C] = ""
            }, h(e.t("برداشتن", "Remove")), 9, qv)) : P("", !0)
          ]))), 256)),
          d("label", null, [
            G(h(e.t("ترتیب", "Position")), 1),
            fe(d("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": k[21] || (k[21] = (C) => u.value.position = C),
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
          t ? P("", !0) : (c(), f("details", zv, [
            d("summary", null, h(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (c(), f(M, null, ee(W, (C, D) => d("div", Hv, [
              oe(dn, {
                modelValue: j.value[D],
                "onUpdate:modelValue": (ge) => j.value[D] = ge,
                label: C,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              fe(d("input", {
                type: "time",
                "onUpdate:modelValue": (ge) => te.value[D] = ge,
                "aria-label": C
              }, null, 8, Kv), [
                [Me, te.value[D]]
              ])
            ])), 64))
          ])),
          d("label", Wv, [
            fe(d("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": k[22] || (k[22] = (C) => u.value.published = C)
            }, null, 512), [
              [dl, u.value.published]
            ]),
            G(h(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          d("button", { disabled: m.value }, h(e.t("ذخیره تغییرها", "Save entry")), 9, Jv),
          !t && u.value.id && u.value.published && v.value !== "banner" ? (c(), f("a", {
            key: 7,
            href: F(u.value),
            target: "_blank",
            rel: "noopener"
          }, h(e.t("مشاهده در فروشگاه", "Open storefront")), 9, Gv)) : P("", !0),
          u.value.id ? (c(), f("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: m.value,
            onClick: k[23] || (k[23] = (C) => H(!0))
          }, h(e.t("حذف مورد", "Delete entry")), 9, Xv)) : P("", !0),
          d("p", Yv, h(m.value ? e.t("در حال دریافت…", "Loading…") : g.value), 1)
        ], 32))
      ])
    ], 40, $v));
  }
}), Zv = (e) => () => Z(Ls, { t: e, module: "content" }), Qv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Zv
}, Symbol.toStringTag, { value: "Module" })), em = et("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), tm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: em
}, Symbol.toStringTag, { value: "Module" })), lm = et("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), nm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: lm
}, Symbol.toStringTag, { value: "Module" })), am = et("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), im = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: am
}, Symbol.toStringTag, { value: "Module" })), sm = et("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), om = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: sm
}, Symbol.toStringTag, { value: "Module" })), rm = (e) => {
  const t = T(!1);
  return () => Z("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    Z("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? Z(Fs, { t: e }) : null
  ]);
}, um = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: rm
}, Symbol.toStringTag, { value: "Module" })), cm = et("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), dm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: cm
}, Symbol.toStringTag, { value: "Module" })), fm = ["disabled"], vm = { value: "" }, mm = ["value"], hm = { key: 0 }, pm = ["disabled"], gm = { value: "" }, bm = ["value"], ym = { key: 1 }, km = ["disabled"], wm = ["disabled"], $m = { role: "status" }, Cm = /* @__PURE__ */ Rt({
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
            d("option", vm, h(e.t("کشور جدید", "New country")), 1),
            (c(!0), f(M, null, ee(l.value, (g) => (c(), f("option", {
              key: g.id,
              value: g.id
            }, h(g.name), 9, mm))), 128))
          ], 40, fm), [
            [Le, i.value]
          ])
        ]),
        i.value ? (c(), f("label", hm, [
          G(h(e.t("استان", "Province")), 1),
          fe(d("select", {
            disabled: t.value,
            "onUpdate:modelValue": m[2] || (m[2] = (g) => s.value = g),
            onChange: m[3] || (m[3] = (g) => v())
          }, [
            d("option", gm, h(e.t("استان جدید", "New province")), 1),
            (c(!0), f(M, null, ee(n.value, (g) => (c(), f("option", {
              key: g.id,
              value: g.id
            }, h(g.name), 9, bm))), 128))
          ], 40, pm), [
            [Le, s.value]
          ])
        ])) : P("", !0),
        a.value.length ? (c(), f("p", ym, h(a.value.map((g) => g.name).join("، ")), 1)) : P("", !0),
        d("label", null, [
          G(h(s.value ? e.t("نام شهر", "City name") : i.value ? e.t("نام استان", "Province name") : e.t("نام کشور", "Country name")), 1),
          fe(d("input", {
            required: "",
            maxlength: "100",
            "onUpdate:modelValue": m[4] || (m[4] = (g) => o.value = g),
            disabled: t.value
          }, null, 8, km), [
            [Me, o.value]
          ])
        ]),
        d("button", { disabled: t.value }, h(e.t("ثبت موقعیت", "Save location")), 9, wm),
        d("p", $m, h(r.value), 1)
      ], 32)
    ], 32));
  }
}), Sm = (e) => () => Z(Cm, { t: e }), xm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Sm
}, Symbol.toStringTag, { value: "Module" })), Tm = et("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), Vm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Tm
}, Symbol.toStringTag, { value: "Module" })), Pm = (e) => () => Z(Ls, { t: e, module: "navigation" }), Om = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Pm
}, Symbol.toStringTag, { value: "Module" })), Im = et("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), Am = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Im
}, Symbol.toStringTag, { value: "Module" })), Um = et("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), Em = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Um
}, Symbol.toStringTag, { value: "Module" })), Mm = et("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), Rm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Mm
}, Symbol.toStringTag, { value: "Module" }));
function _m(e) {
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
    const m = p.item, g = (j, te, W, I = "number", ie = {}) => Z("label", [j, Z("input", { type: I, name: te, value: W, dir: "ltr", min: 0, step: "any", ...ie })]), y = (j, te, W) => Z("label", [j, Z("select", { name: te, value: (W == null ? void 0 : W.id) || "" }, [Z("option", { value: "" }, "—"), ...n.value.map((I) => Z("option", { value: I.id }, I.title))])]), x = (j, te, W) => Z("label", { class: "check" }, [Z("input", { type: "checkbox", name: j, checked: W }), te]);
    return Z("form", { key: m.id, onSubmit: u }, [
      Z("h2", m.title),
      document.body.dataset.media === "false" ? null : Z("div", { class: "gallery" }, (t.value ?? ((A = p.images) == null ? void 0 : A.map((j) => j.url)) ?? []).map((j, te, W) => Z("div", { key: j }, [
        Z("img", { src: j, alt: m.title, width: 72, height: 72 }),
        Z("button", { type: "button", class: "link", disabled: te === 0, onClick: () => t.value = [j, ...W.filter((I) => I !== j)] }, e("تصویر اصلی", "Cover")),
        Z("button", { type: "button", class: "link", onClick: () => t.value = W.filter((I) => I !== j) }, e("برداشتن", "Remove"))
      ]))),
      Z(fn, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (j) => {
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
const jm = "after", Nm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _m,
  placement: jm
}, Symbol.toStringTag, { value: "Module" })), Dm = { id: "ratings" }, Fm = ["disabled"], Lm = { role: "status" }, Bm = ["disabled", "onClick"], qm = ["disabled", "onClick"], zm = /* @__PURE__ */ Rt({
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
    return (i, s) => (c(), f("section", Dm, [
      d("h2", null, h(e.t("بررسی امتیازها", "Rating moderation")), 1),
      d("button", {
        disabled: l.value,
        onClick: s[0] || (s[0] = (o) => a())
      }, h(e.t("دریافت امتیازها", "Load pending ratings")), 9, Fm),
      d("p", Lm, h(n.value), 1),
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
        }, h(e.t("انتشار", "Publish")), 9, Bm),
        d("button", {
          disabled: l.value,
          onClick: (u) => a(o.id, !1)
        }, h(e.t("رد", "Decline")), 9, qm)
      ]))), 128))
    ]));
  }
}), Hm = (e) => () => Z(zm, { t: e }), Km = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Hm
}, Symbol.toStringTag, { value: "Module" })), Wm = et("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), Jm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Wm
}, Symbol.toStringTag, { value: "Module" })), Gm = { id: "reviews" }, Xm = ["disabled"], Ym = { role: "status" }, Zm = {
  dir: "auto",
  style: { "overflow-wrap": "anywhere" }
}, Qm = ["disabled", "onClick"], eh = ["disabled", "onClick"], th = /* @__PURE__ */ Rt({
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
    return (s, o) => (c(), f("section", Gm, [
      d("h2", null, h(e.t("بررسی دیدگاه‌ها", "Review moderation")), 1),
      d("button", {
        disabled: n.value,
        onClick: o[0] || (o[0] = (r) => i())
      }, h(e.t("دریافت دیدگاه‌ها", "Load pending reviews")), 9, Xm),
      d("p", Ym, h(a.value), 1),
      (c(!0), f(M, null, ee(t.value, (r, u) => {
        var v, p;
        return c(), f("div", {
          key: r.id
        }, [
          d("b", null, h((v = l.value[u]) == null ? void 0 : v.name) + " · " + h((p = l.value[u]) == null ? void 0 : p.code), 1),
          d("p", Zm, h(r.text), 1),
          d("button", {
            disabled: n.value,
            onClick: (m) => i(r.id, !0)
          }, h(e.t("انتشار", "Publish")), 9, Qm),
          d("button", {
            disabled: n.value,
            onClick: (m) => i(r.id, !1)
          }, h(e.t("رد", "Decline")), 9, eh)
        ]);
      }), 128))
    ]));
  }
}), lh = (e) => () => Z(th, { t: e }), nh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: lh
}, Symbol.toStringTag, { value: "Module" })), ah = et("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), ih = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ah
}, Symbol.toStringTag, { value: "Module" })), sh = ["disabled", "aria-pressed", "onClick"], oh = {
  key: 0,
  role: "alert"
}, rh = {
  key: 1,
  role: "status"
}, uh = ["inert"], ch = ["aria-pressed", "onClick"], dh = { key: 0 }, fh = { value: "" }, vh = ["disabled", "value"], mh = {
  key: 1,
  class: "pair"
}, hh = {
  key: 0,
  class: "tax-asset"
}, ph = {
  key: 1,
  class: "tax-asset"
}, gh = ["value"], bh = { key: 0 }, yh = { key: 1 }, kh = ["aria-pressed", "onClick"], wh = { key: 0 }, $h = ["value"], Ch = { key: 0 }, Sh = { key: 1 }, xh = ["value"], Th = ["onUpdate:modelValue"], Vh = ["value"], Ph = ["onUpdate:modelValue", "inputmode"], Oh = /* @__PURE__ */ Rt({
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
      function F($, k) {
        for (const C of $) {
          const D = k + C.name;
          H.push({ id: C.id, name: D }), F(C.children || [], D + " / ");
        }
      }
      return F(i.value, ""), H;
    }), te = se(() => a.value.filter((H) => H.kind === "brand")), W = se(() => a.value.filter((H) => H.kind === "attribute")), I = se(
      () => n.value === "category" ? j.value : n.value === "brand" ? te.value : W.value
    );
    async function ie(H, F = "GET", $) {
      const k = await fetch("/api/v1/catalog/" + H, {
        method: F,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify($),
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
      const H = await ie("taxonomy");
      a.value = H.terms, i.value = H.tree, p.value = !0;
    }
    function be(H = "") {
      var $;
      const F = a.value.find((k) => k.id === H);
      s.value = F ? { ...F, parent: F.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: n.value,
        ...n.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = (($ = F == null ? void 0 : F.options) == null ? void 0 : $.join(`
`)) || "";
    }
    function ye(H) {
      ue(async () => {
        n.value = H, s.value = void 0, g.value = void 0, y.value = void 0, await le(), H === "group" && await E("");
      });
    }
    function $e() {
      ue(async () => {
        const H = { ...s.value };
        H.kind === "attribute" && (H.options = H.type === "choice" ? o.value.split(/\r?\n/).map((F) => F.trim()).filter(Boolean) : []), await ie(H.id ? "terms/" + H.id : "terms", H.id ? "PUT" : "POST", H), s.value = void 0, await le(), u.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    function xe() {
      const H = s.value;
      confirm(e.t("حذف شود؟ ", "Delete? ") + H.name) && ue(async () => {
        await ie("terms/" + H.id, "DELETE", { revision: H.revision }), s.value = void 0, await le(), u.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function E(H) {
      const F = await ie(
        "groups?" + (H ? "after=" + H + "&" : "") + "q=" + encodeURIComponent(x.value)
      );
      m.value = F, A.value = H, g.value = void 0, y.value = void 0;
    }
    function N(H) {
      ue(async () => {
        const F = await ie("groups/" + H.id);
        g.value = H, y.value = F;
      });
    }
    function R() {
      ue(async () => {
        const H = y.value, F = Object.fromEntries(
          Object.entries(H.values).filter(([, $]) => $ == null ? void 0 : $.trim())
        );
        await ie("groups/" + g.value.id, "PUT", {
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
      onToggle: F[18] || (F[18] = ($) => {
        $.target.open && !p.value && ye("category");
      })
    }, [
      d("summary", null, h(e.t(
        "مدیریت دسته‌ها، برند و ویژگی‌ها",
        "Manage categories, brands and attributes"
      )), 1),
      d("nav", null, [
        (c(), f(M, null, ee(t, ([$, k]) => d("button", {
          key: $,
          type: "button",
          disabled: r.value,
          "aria-pressed": n.value === $,
          onClick: (C) => ye($)
        }, h(k), 9, sh)), 64))
      ]),
      v.value ? (c(), f("p", oh, h(v.value), 1)) : P("", !0),
      u.value ? (c(), f("p", rh, h(u.value), 1)) : P("", !0),
      p.value ? (c(), f("div", {
        key: 2,
        class: "tax-grid",
        inert: r.value
      }, [
        n.value !== "group" ? (c(), f(M, { key: 0 }, [
          d("div", null, [
            d("button", {
              type: "button",
              onClick: F[0] || (F[0] = ($) => be())
            }, h(e.t("افزودن", "Add")), 1),
            d("ul", null, [
              (c(!0), f(M, null, ee(I.value, ($) => {
                var k;
                return c(), f("li", {
                  key: $.id
                }, [
                  d("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": $.id === ((k = s.value) == null ? void 0 : k.id),
                    onClick: (C) => be($.id)
                  }, h($.name), 9, ch)
                ]);
              }), 128))
            ])
          ]),
          s.value ? (c(), f("form", {
            key: s.value.id,
            onSubmit: Ee($e, ["prevent"])
          }, [
            oe(at, {
              modelValue: s.value.name,
              "onUpdate:modelValue": F[1] || (F[1] = ($) => s.value.name = $),
              label: e.t("نام", "Name"),
              required: "",
              maxlength: "100"
            }, null, 8, ["modelValue", "label"]),
            oe(at, {
              modelValue: s.value.slug,
              "onUpdate:modelValue": F[2] || (F[2] = ($) => s.value.slug = $),
              label: e.t("نامک", "Slug"),
              help: e.t(
                "در صورت خالی بودن از نام ساخته می‌شود.",
                "Leave blank to generate from name."
              ),
              maxlength: "120"
            }, null, 8, ["modelValue", "label", "help"]),
            oe(at, {
              modelValue: s.value.position,
              "onUpdate:modelValue": F[3] || (F[3] = ($) => s.value.position = $),
              type: "number",
              min: "0",
              max: "1000000",
              required: "",
              label: e.t("ترتیب", "Position")
            }, null, 8, ["modelValue", "label"]),
            n.value === "category" ? (c(), f("label", dh, [
              G(h(e.t("والد", "Parent")), 1),
              fe(d("select", {
                "onUpdate:modelValue": F[4] || (F[4] = ($) => s.value.parent = $)
              }, [
                d("option", fh, h(e.t("ریشه", "Root")), 1),
                (c(!0), f(M, null, ee(j.value, ($) => (c(), f("option", {
                  key: $.id,
                  disabled: $.id === s.value.id,
                  value: $.id
                }, h($.name), 9, vh))), 128))
              ], 512), [
                [Le, s.value.parent]
              ])
            ])) : P("", !0),
            n.value !== "attribute" ? (c(), f("div", mh, [
              oe(at, {
                modelValue: s.value.image,
                "onUpdate:modelValue": F[5] || (F[5] = ($) => s.value.image = $),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("شناسهٔ تصویر", "Image ID")
              }, null, 8, ["modelValue", "label"]),
              oe(at, {
                modelValue: s.value.icon,
                "onUpdate:modelValue": F[6] || (F[6] = ($) => s.value.icon = $),
                pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                dir: "ltr",
                label: e.t("کلید آیکون", "Icon key")
              }, null, 8, ["modelValue", "label"]),
              oe(fn, {
                t: e.t,
                label: e.t("انتخاب تصویر", "Pick image"),
                onPick: F[7] || (F[7] = ($) => {
                  s.value && (s.value.image = $);
                })
              }, null, 8, ["t", "label"]),
              oe(fn, {
                t: e.t,
                label: e.t("انتخاب آیکون", "Pick icon"),
                onPick: F[8] || (F[8] = ($) => {
                  s.value && (s.value.icon = $);
                })
              }, null, 8, ["t", "label"]),
              s.value.image ? (c(), f("small", hh, "media/taxonomy/" + h(s.value.image) + ".webp", 1)) : P("", !0),
              s.value.icon ? (c(), f("small", ph, "media/icons/" + h(s.value.icon) + ".webp", 1)) : P("", !0)
            ])) : (c(), f(M, { key: 2 }, [
              d("label", null, [
                G(h(e.t("نوع مقدار", "Value type")), 1),
                fe(d("select", {
                  "onUpdate:modelValue": F[9] || (F[9] = ($) => s.value.type = $)
                }, [
                  (c(), f(M, null, ee(l, ([$, k]) => d("option", {
                    key: $,
                    value: $
                  }, h(k), 9, gh)), 64))
                ], 512), [
                  [Le, s.value.type]
                ])
              ]),
              s.value.type === "choice" ? (c(), f("label", bh, [
                G(h(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                fe(d("textarea", {
                  required: "",
                  rows: "4",
                  "onUpdate:modelValue": F[10] || (F[10] = ($) => o.value = $)
                }, null, 512), [
                  [Me, o.value]
                ])
              ])) : P("", !0)
            ], 64)),
            d("button", null, h(e.t("ذخیره", "Save")), 1),
            s.value.id ? (c(), f("button", {
              key: 3,
              type: "button",
              class: "link",
              onClick: xe
            }, h(e.t("حذف", "Delete")), 1)) : P("", !0)
          ], 32)) : (c(), f("p", yh, h(e.t(
            "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
            "Select an entry or create one."
          )), 1))
        ], 64)) : (c(), f(M, { key: 1 }, [
          d("div", null, [
            d("form", {
              class: "tax-search",
              onSubmit: F[12] || (F[12] = Ee(($) => ue(() => E("")), ["prevent"]))
            }, [
              oe(at, {
                modelValue: x.value,
                "onUpdate:modelValue": F[11] || (F[11] = ($) => x.value = $),
                type: "search",
                label: e.t("نام محصول", "Product name")
              }, null, 8, ["modelValue", "label"]),
              d("button", null, h(e.t("جست‌وجو", "Find")), 1)
            ], 32),
            d("ul", null, [
              (c(!0), f(M, null, ee(m.value, ($) => {
                var k;
                return c(), f("li", {
                  key: $.id
                }, [
                  d("button", {
                    type: "button",
                    class: "tax-entry",
                    "aria-pressed": $.id === ((k = g.value) == null ? void 0 : k.id),
                    onClick: (C) => N($)
                  }, h($.name) + " · " + h($.id), 9, kh)
                ]);
              }), 128))
            ]),
            m.value.length ? P("", !0) : (c(), f("p", wh, h(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
            A.value ? (c(), f("button", {
              key: 1,
              class: "link",
              onClick: F[13] || (F[13] = ($) => ue(() => E("")))
            }, h(e.t("از ابتدا", "First page")), 1)) : P("", !0),
            m.value.length === 50 ? (c(), f("button", {
              key: 2,
              onClick: F[14] || (F[14] = ($) => ue(() => E(m.value.at(-1).id)))
            }, h(e.t("ادامه", "More")), 1)) : P("", !0)
          ]),
          y.value && g.value ? (c(), f("form", {
            key: 0,
            onSubmit: Ee(R, ["prevent"])
          }, [
            d("h2", null, h(g.value.name), 1),
            d("label", null, [
              G(h(e.t("برند", "Brand")), 1),
              fe(d("select", {
                "onUpdate:modelValue": F[15] || (F[15] = ($) => y.value.brand = $)
              }, [
                F[19] || (F[19] = d("option", { value: "" }, "—", -1)),
                (c(!0), f(M, null, ee(te.value, ($) => (c(), f("option", {
                  key: $.id,
                  value: $.id
                }, h($.name), 9, $h))), 128))
              ], 512), [
                [Le, y.value.brand]
              ])
            ]),
            j.value.length ? (c(), f("fieldset", Ch, [
              d("legend", null, h(e.t("دسته‌ها", "Categories")), 1),
              (c(!0), f(M, null, ee(j.value, ($) => (c(), Ae(Zl, {
                key: $.id,
                value: $.id,
                modelValue: y.value.categories,
                "onUpdate:modelValue": F[16] || (F[16] = (k) => y.value.categories = k)
              }, {
                default: De(() => [
                  G(h($.name), 1)
                ]),
                _: 2
              }, 1032, ["value", "modelValue"]))), 128))
            ])) : P("", !0),
            y.value.categories.length > 1 ? (c(), f("label", Sh, [
              G(h(e.t("دستهٔ اصلی", "Primary category")), 1),
              fe(d("select", {
                required: "",
                "onUpdate:modelValue": F[17] || (F[17] = ($) => y.value.primary = $)
              }, [
                (c(!0), f(M, null, ee(j.value.filter(
                  ($) => y.value.categories.includes($.id)
                ), ($) => (c(), f("option", {
                  key: $.id,
                  value: $.id
                }, h($.name), 9, xh))), 128))
              ], 512), [
                [Le, y.value.primary]
              ])
            ])) : P("", !0),
            (c(!0), f(M, null, ee(W.value, ($) => (c(), f("label", {
              key: $.id
            }, [
              G(h($.name) + " ", 1),
              $.type === "choice" || $.type === "boolean" ? fe((c(), f("select", {
                key: 0,
                "onUpdate:modelValue": (k) => y.value.values[$.id] = k
              }, [
                F[20] || (F[20] = d("option", { value: "" }, "—", -1)),
                (c(!0), f(M, null, ee($.type === "choice" ? $.options : ["true", "false"], (k) => (c(), f("option", {
                  key: k,
                  value: k
                }, h($.type === "boolean" ? k === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : k), 9, Vh))), 128))
              ], 8, Th)), [
                [Le, y.value.values[$.id]]
              ]) : fe((c(), f("input", {
                key: 1,
                "onUpdate:modelValue": (k) => y.value.values[$.id] = k,
                inputmode: $.type === "number" ? "decimal" : "text",
                maxlength: "300"
              }, null, 8, Ph)), [
                [Me, y.value.values[$.id]]
              ])
            ]))), 128)),
            d("button", null, h(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
          ], 32)) : P("", !0)
        ], 64))
      ], 8, uh)) : P("", !0)
    ], 32));
  }
}), Ih = (e) => () => Z(Oh, { t: e }), Ah = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ih
}, Symbol.toStringTag, { value: "Module" })), Uh = et("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), Eh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Uh
}, Symbol.toStringTag, { value: "Module" })), Mh = { class: "home-editor" }, Rh = ["disabled"], _h = ["onUpdate:modelValue"], jh = ["onUpdate:modelValue"], Nh = { key: 0 }, Dh = ["onUpdate:modelValue", "required"], Fh = { value: "" }, Lh = ["value"], Bh = ["value"], qh = ["disabled", "onClick"], zh = ["disabled", "onClick"], Hh = ["onClick"], Kh = ["disabled", "onClick"], Wh = ["onClick"], Jh = ["value"], Gh = ["disabled"], Xh = { role: "status" }, Yh = ["disabled"], bi = "/api/v1/themes/home", Zh = /* @__PURE__ */ Rt({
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
    return jt(o), (v, p) => (c(), f("details", Mh, [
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
              }, null, 8, _h), [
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
              }, null, 8, jh), [
                [
                  Me,
                  m.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(m.kind) ? (c(), f("label", Nh, [
              G(h(e.t("منبع", "Source")) + " ", 1),
              fe(d("select", {
                "onUpdate:modelValue": (y) => m.target = y,
                required: m.kind === "showcase"
              }, [
                d("option", Fh, h(m.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                (c(!0), f(M, null, ee(n.value.filter(
                  (y) => y.kind === (m.kind === "showcase" ? "collection" : m.kind)
                ), (y) => (c(), f("option", {
                  key: y.id,
                  value: y.id
                }, h(y.title), 9, Lh))), 128)),
                m.target && !n.value.some((y) => y.id === m.target) ? (c(), f("option", {
                  key: 0,
                  value: m.target,
                  disabled: ""
                }, h(e.t("حذف شده", "Deleted")), 9, Bh)) : P("", !0)
              ], 8, Dh), [
                [Le, m.target]
              ])
            ])) : P("", !0),
            d("nav", null, [
              d("button", {
                class: "link",
                type: "button",
                disabled: !g,
                onClick: (y) => u(g, -1)
              }, h(e.t("بالاتر", "Up")), 9, qh),
              d("button", {
                class: "link",
                type: "button",
                disabled: g === l.value.sections.length - 1,
                onClick: (y) => u(g, 1)
              }, h(e.t("پایین‌تر", "Down")), 9, zh),
              m.kind !== "products" ? (c(), f(M, { key: 0 }, [
                d("button", {
                  class: "link",
                  type: "button",
                  onClick: (y) => m.hidden = !m.hidden
                }, h(m.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, Hh),
                d("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (y) => l.value.sections.splice(g + 1, 0, { ...m })
                }, h(e.t("تکثیر", "Duplicate")), 9, Kh),
                d("button", {
                  class: "link",
                  type: "button",
                  onClick: (y) => l.value.sections.splice(g, 1)
                }, h(e.t("حذف", "Delete")), 9, Wh)
              ], 64)) : P("", !0)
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
              }, h(t[m]), 9, Jh))), 128))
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
            }, h(e.t("افزودن بخش", "Add section")), 9, Gh),
            d("button", null, h(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, Rh)
      ], 32)) : P("", !0),
      d("p", Xh, h(i.value), 1),
      d("button", {
        type: "button",
        disabled: s.value,
        class: "link",
        onClick: o
      }, h(e.t("بازخوانی", "Reload")), 9, Yh)
    ]));
  }
}), Qh = { class: "theme-panel" }, ep = ["disabled"], tp = { role: "status" }, lp = { key: 0 }, np = ["href"], ap = ["disabled"], ip = ["disabled", "onClick"], yi = "/api/v1/themes", sp = /* @__PURE__ */ Rt({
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
    return jt(() => o()), (u, v) => (c(), f("div", Qh, [
      oe(Zh, { t: e.t }, null, 8, ["t"]),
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
        d("button", { disabled: l.value }, h(e.t("نصب قالب", "Install theme")), 9, ep)
      ], 32),
      d("p", tp, h(n.value), 1),
      t.value ? (c(!0), f(M, { key: 0 }, ee(i.value, (p) => (c(), f("div", {
        class: "theme-version",
        key: p.id
      }, [
        d("strong", null, [
          d("bdi", null, h(p.name), 1),
          v[2] || (v[2] = G()),
          d("bdi", null, h(p.version), 1)
        ]),
        t.value.active === p.id ? (c(), f("small", lp, h(e.t("فعال", "Active")), 1)) : P("", !0),
        d("a", {
          href: "/?theme_preview=" + p.id,
          target: "_blank",
          rel: "noopener"
        }, h(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, np),
        t.value.previous === p.id ? (c(), f("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: v[0] || (v[0] = (m) => o("/rollback"))
        }, h(e.t("بازگشت به این نسخه", "Restore this version")), 9, ap)) : t.value.active !== p.id ? (c(), f("button", {
          key: 2,
          disabled: l.value,
          onClick: (m) => o("/" + p.id + "/activate")
        }, h(e.t("فعال‌سازی", "Activate")), 9, ip)) : P("", !0)
      ]))), 128)) : l.value ? P("", !0) : (c(), f("button", {
        key: 1,
        onClick: v[1] || (v[1] = (p) => o())
      }, h(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), op = (e) => {
  const t = T(!1);
  return () => Z("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    Z("summary", e("قالب فروشگاه", "Themes")),
    t.value ? Z(sp, { t: e }) : null
  ]);
}, rp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: op
}, Symbol.toStringTag, { value: "Module" })), up = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": Jf, "./pages/connections.ts": Xf, "./pages/content.ts": Qv, "./pages/coupons.ts": tm, "./pages/customers.ts": nm, "./pages/inventory.ts": im, "./pages/invoices.ts": om, "./pages/library.ts": um, "./pages/licenses.ts": dm, "./pages/locations.ts": xm, "./pages/messages.ts": Vm, "./pages/navigation.ts": Om, "./pages/orders.ts": Am, "./pages/payments.ts": Em, "./pages/popular.ts": Rm, "./pages/products.ts": Nm, "./pages/ratings.ts": Km, "./pages/referrals.ts": Jm, "./pages/reviews.ts": nh, "./pages/support.ts": ih, "./pages/taxonomy.ts": Ah, "./pages/team.ts": Eh, "./pages/themes.ts": rp });
function cp(e, t) {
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
    const u = up["./pages/" + r + ".ts"];
    if (!u) continue;
    const v = u.placement === "after" ? i : a, p = n[r];
    p && !l.includes("owner") && !l.includes(p[0] + ".write") ? v.push(et(p[0], r, p[1], p[2], p[3])(t)) : v.push(u.default(t));
  }
  return { before: a, after: i };
}
const dp = { class: "dash-title" }, fp = {
  key: 0,
  href: "#orders"
}, vp = { key: 0 }, mp = { class: "metrics" }, hp = ["href"], pp = { class: "plots" }, gp = {
  viewBox: "0 0 600 155",
  class: "trend",
  "aria-hidden": "true"
}, bp = ["points"], yp = ["cx", "cy"], kp = { class: "ring" }, wp = { viewBox: "0 0 100 100" }, $p = ["stroke-dasharray"], Cp = { class: "key" }, Sp = { class: "latest" }, xp = { href: "#orders" }, Tp = { key: 1 }, Vp = {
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
    return jt(() => {
      e.pages.has("orders") && m();
    }), (g, y) => (c(), f(M, null, [
      d("div", dp, [
        d("div", null, [
          d("h1", null, h(e.t("پیشخوان فروشگاه", "Store overview")), 1),
          d("small", null, h(e.t("نمای کلی فروشگاه", "Store overview")) + " · " + h(ne(t)), 1)
        ]),
        e.pages.has("orders") ? (c(), f("a", fp, h(e.t("مدیریت سفارش‌ها", "Manage orders")), 1)) : P("", !0)
      ]),
      n.value ? (c(), f("p", vp, [
        G(h(e.t("بارگذاری سفارش‌ها انجام نشد", "Orders unavailable")) + " ", 1),
        d("button", { onClick: m }, h(e.t("تلاش دوباره", "Retry")), 1)
      ])) : l.value ? (c(), f(M, { key: 1 }, [
        d("div", mp, [
          (c(!0), f(M, null, ee(v.value, ([x, A, j]) => (c(), f("article", { key: x }, [
            (c(), f("svg", null, [
              d("use", {
                href: "/assets/navigation.svg#" + x
              }, null, 8, hp)
            ])),
            G(h(A), 1),
            d("strong", null, h(j), 1)
          ]))), 128))
        ]),
        r.value.length ? (c(), f(M, { key: 0 }, [
          d("div", pp, [
            d("article", null, [
              d("h2", null, h(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
              d("small", null, h(e.t(
                "تا ۲۰ سفارش اخیر، از قدیمی به جدید",
                "Up to 20 recent orders, oldest first"
              )), 1),
              (c(), f("svg", gp, [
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
                }, null, 8, bp),
                (c(!0), f(M, null, ee(p.value, ([x, A]) => (c(), f("circle", {
                  key: x,
                  cx: x,
                  cy: A,
                  r: "5",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  fill: "var(--bg)"
                }, null, 8, yp))), 128))
              ]))
            ]),
            d("article", null, [
              d("h2", null, h(e.t("وضعیت همین سفارش‌ها", "Order breakdown")), 1),
              d("div", kp, [
                (c(), f("svg", wp, [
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
                  }, null, 8, $p)
                ])),
                d("b", null, h(ne(a).format(r.value.length)), 1)
              ]),
              d("div", Cp, h(e.t("باز", "Open")) + " " + h(ne(a).format(r.value.length - u.value)) + " · " + h(e.t("بسته", "Closed")) + " " + h(ne(a).format(u.value)), 1)
            ])
          ]),
          d("article", Sp, [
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
                    d("a", xp, [
                      d("bdi", null, h(x.number || x.id.slice(0, 8)), 1)
                    ])
                  ]),
                  d("td", null, h(ne(o).format(new Date(x.date))), 1),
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
        ], 64)) : (c(), f("article", Tp, h(e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")), 1))
      ], 64)) : P("", !0)
    ], 64));
  }
}, { mode: Bs, unit: Pp, name: Op } = document.body.dataset, Jt = Bs === "setup", st = Bs === "admin", ra = T(document.documentElement.lang), Ce = (e, t) => ra.value === "fa" ? e : t, Vl = T(""), vn = T(!1), qs = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), el = T([qs()]), mn = T(Pp || "IRT");
function xt(e, t, l = "text", n = {}) {
  return Z("label", [e, Z("input", { name: t, type: l, required: !0, ...n })]);
}
async function hn(e, t) {
  vn.value = !0, Vl.value = "";
  try {
    const l = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (l.ok) {
      location.assign(e.includes("products") || e === "/logout" ? "/" : "/admin");
      return;
    }
    if (st && l.status === 401) {
      location.reload();
      return;
    }
    Vl.value = l.status === 429 ? Ce("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : st ? Ce("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : Ce("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    Vl.value = Ce("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    vn.value = !1;
  }
}
function Ip(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (st) {
    const l = el.value.map((n, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (mn.value === "IRT" ? 10 : 1) }));
    return hn("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  hn(Jt ? "/setup" : "/login", Object.fromEntries(t));
}
function Hn(e, t, l, n, a) {
  return Z("label", [e, Z("select", { name: t, value: n, onChange: (i) => a(i.target.value) }, l.map(([i, s]) => Z("option", { value: i }, s)))]);
}
const Ap = () => mn.value === "IRT" ? Ce("تومان", "Toman") : Ce("ریال", "Rial"), Kl = document.querySelector("#workspace-search");
if (Kl) {
  const e = Array.from(document.querySelectorAll(".workbar a"));
  Kl.addEventListener("input", () => {
    for (const t of e) t.hidden = !Vt(t.textContent + " " + t.hash + (t.hash === "#support" ? " تیکت" : "")).includes(Vt(Kl.value));
  }), Kl.addEventListener("keydown", (t) => {
    var l;
    t.key === "Enter" && ((l = e.find((n) => !n.hidden)) == null || l.click());
  });
  for (const t of e) t.addEventListener("click", () => {
    location.hash === t.hash && ua();
  });
}
var wi, $i;
const pn = new Set(($i = (wi = document.getElementById("app")) == null ? void 0 : wi.dataset.pages) == null ? void 0 : $i.trim().split(/\s+/));
var Ci, Si;
const ki = ((Si = (Ci = document.getElementById("app")) == null ? void 0 : Ci.dataset.grants) == null ? void 0 : Si.split(" ")) || [], Up = ki.includes("owner") || ki.includes("catalog.write");
Ms({ setup() {
  const e = cp(pn, Ce);
  return () => [...e.before.map((t) => t()), st && (!pn.has("products") || !Up) ? Z("button", { type: "button", onClick: () => hn("/logout", {}) }, Ce("خروج", "Sign out")) : Z("form", { class: st ? "create-product" : "access-form", onSubmit: Ip }, [
    Z("small", Jt ? "CARVANAK   /   01" : Op),
    Z("h1", st ? Ce("افزودن کالا", "New product") : Jt ? Ce("فروشگاه‌تان را بسازید", "Create your store") : Ce("ورود مدیر", "Admin sign in")),
    ...Jt ? [
      Hn(Ce("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], ra.value, (t) => {
        ra.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      xt(Ce("نام فروشگاه", "Store name"), "Name"),
      Z("div", { class: "pair" }, [Hn(Ce("نوع فروشگاه", "Store type"), "Kind", [["physical", Ce("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), Hn(Ce("واحد نمایش", "Display currency"), "Unit", [["IRT", Ce("تومان", "Toman")], ["IRR", Ce("ریال", "Rial")]], mn.value, (t) => mn.value = t)]),
      xt(Ce("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...st ? [
      xt(Ce("نام کالا", "Product name"), "Name"),
      ...el.value.map((t, l) => Z("fieldset", { key: l }, [
        Z("legend", Ce("قلم ", "Item ") + (l + 1)),
        Z("div", { class: "pair" }, [xt(Ce("رنگ", "Color"), "color" + l, "text", { required: !1 }), xt(Ce("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        Z("div", { class: "pair" }, [xt(Ce("قیمت", "Price") + " (" + Ap() + ")", "price" + l, "number", { min: 1 }), xt(Ce("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      Z("button", { type: "button", class: "link", disabled: el.value.length >= 100, onClick: () => el.value.push(qs()) }, Ce("+ افزودن تنوع", "+ Add variant")),
      el.value.length > 1 ? Z("button", { type: "button", class: "link", onClick: () => el.value.pop() }, Ce("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [xt(Ce("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), xt(Jt ? Ce("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : Ce("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: Jt ? "new-password" : "current-password" })],
    Vl.value ? Z("span", { role: "alert" }, Vl.value) : null,
    Z("button", { disabled: vn.value }, vn.value ? "…" : st ? Ce("انتشار کالا", "Publish product") : Jt ? Ce("ساخت فروشگاه", "Create store") : Ce("ورود", "Sign in")),
    st ? Z("button", { class: "link", type: "button", onClick: () => hn("/logout", {}) }, Ce("خروج", "Sign out")) : null
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function ua() {
  const e = location.hash.slice(1);
  if (!st || !pn.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
st && (ua(), window.addEventListener("hashchange", ua));
if (st) {
  let e = function(o) {
    document.body.classList.toggle("dark", o), s.setAttribute("aria-pressed", String(o)), s.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (o ? "sun" : "moon") + '"/></svg>';
  }, t = function() {
    var v;
    const o = location.hash || "#overview", r = document.getElementById(o.slice(1)), u = !!r && ((v = r.parentElement) == null ? void 0 : v.id) === "app";
    document.body.classList.toggle("focused", u), document.body.classList.toggle("catalog-editor", u && o === "#products"), u && window.scrollTo(0, 0);
    for (const p of l.querySelectorAll("a"))
      p.hash === o ? (p.setAttribute("aria-current", "page"), l.scrollTop = p.offsetTop - l.clientHeight / 2) : p.removeAttribute("aria-current");
  };
  const l = document.querySelector(".workbar"), n = document.querySelector("body>header"), a = document.createElement("a");
  a.href = "#overview", a.textContent = Ce("پیشخوان", "Overview"), l.prepend(a);
  const i = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", reviews: "messages-square", themes: "store" };
  for (const o of l.querySelectorAll("a")) {
    const r = o.hash.slice(1);
    o.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (i[r] || "layers") + '"/></svg>');
  }
  n.prepend(document.querySelector(".admin-search"));
  const s = document.createElement("button");
  s.type = "button", s.setAttribute("aria-label", Ce("تغییر روشنایی", "Toggle theme")), s.onclick = () => {
    e(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, e(localStorage.getItem("admin-theme") === "dark"), n.append(s), Ms(Vp, { pages: pn, t: Ce }).mount("#overview"), t(), window.addEventListener("hashchange", t);
}
var xi;
st && ((xi = document.getElementById("app")) == null || xi.addEventListener("toggle", (e) => {
  var l, n, a;
  const t = e.target;
  !(t instanceof HTMLDetailsElement) || t.open || ((l = t.parentElement) == null ? void 0 : l.id) !== "app" || location.hash !== "#" + t.id || (history.replaceState(null, "", location.pathname + location.search), document.body.classList.remove("focused", "catalog-editor"), (n = document.querySelector(".workbar [aria-current]")) == null || n.removeAttribute("aria-current"), (a = document.querySelector('.workbar [href="#overview"]')) == null || a.setAttribute("aria-current", "page"), t.scrollIntoView({ block: "nearest" }));
}, !0));
