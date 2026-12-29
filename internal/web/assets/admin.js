var of = Object.defineProperty;
var er = (e) => {
  throw TypeError(e);
};
var sf = (e, t, n) => t in e ? of(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Zt = (e, t, n) => sf(e, typeof t != "symbol" ? t + "" : t, n), rf = (e, t, n) => t.has(e) || er("Cannot " + n);
var Yl = (e, t, n) => (rf(e, t, "read from private field"), n ? n.call(e) : t.get(e)), tr = (e, t, n) => t.has(e) ? er("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function cs(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const lt = {}, Al = [], mn = () => {
}, Eu = () => !1, Ti = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), fs = (e) => e.startsWith("onUpdate:"), At = Object.assign, vs = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, uf = Object.prototype.hasOwnProperty, ot = (e, t) => uf.call(e, t), De = Array.isArray, Tl = (e) => xa(e) === "[object Map]", zl = (e) => xa(e) === "[object Set]", nr = (e) => xa(e) === "[object Date]", ze = (e) => typeof e == "function", gt = (e) => typeof e == "string", rn = (e) => typeof e == "symbol", ft = (e) => e !== null && typeof e == "object", Ou = (e) => (ft(e) || ze(e)) && ze(e.then) && ze(e.catch), Iu = Object.prototype.toString, xa = (e) => Iu.call(e), df = (e) => xa(e).slice(8, -1), Pu = (e) => xa(e) === "[object Object]", ms = (e) => gt(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, ia = /* @__PURE__ */ cs(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Vi = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, cf = /-\w/g, Ht = Vi(
  (e) => e.replace(cf, (t) => t.slice(1).toUpperCase())
), ff = /\B([A-Z])/g, An = Vi(
  (e) => e.replace(ff, "-$1").toLowerCase()
), Ri = Vi((e) => e.charAt(0).toUpperCase() + e.slice(1)), oa = Vi(
  (e) => e ? `on${Ri(e)}` : ""
), Ut = (e, t) => !Object.is(e, t), Ka = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Au = (e, t, n, l = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: l,
    value: n
  });
}, ai = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let lr;
const qi = () => lr || (lr = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function on(e) {
  if (De(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const l = e[n], a = gt(l) ? hf(l) : on(l);
      if (a)
        for (const i in a)
          t[i] = a[i];
    }
    return t;
  } else if (gt(e) || ft(e))
    return e;
}
const vf = /;(?![^(]*\))/g, mf = /:([^]+)/, pf = /\/\*[^]*?\*\//g;
function hf(e) {
  const t = {};
  return e.replace(pf, "").split(vf).forEach((n) => {
    if (n) {
      const l = n.split(mf);
      l.length > 1 && (t[l[0].trim()] = l[1].trim());
    }
  }), t;
}
function rt(e) {
  let t = "";
  if (gt(e))
    t = e;
  else if (De(e))
    for (let n = 0; n < e.length; n++) {
      const l = rt(e[n]);
      l && (t += l + " ");
    }
  else if (ft(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function vl(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !gt(t) && (e.class = rt(t)), n && (e.style = on(n)), e;
}
const gf = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", yf = /* @__PURE__ */ cs(gf);
function Tu(e) {
  return !!e || e === "";
}
function bf(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let l = 0; n && l < e.length; l++)
    n = sl(e[l], t[l]);
  return n;
}
function sl(e, t) {
  if (e === t) return !0;
  let n = nr(e), l = nr(t);
  if (n || l)
    return n && l ? e.getTime() === t.getTime() : !1;
  if (n = rn(e), l = rn(t), n || l)
    return e === t;
  if (n = De(e), l = De(t), n || l)
    return n && l ? bf(e, t) : !1;
  if (n = ft(e), l = ft(t), n || l) {
    if (!n || !l)
      return !1;
    const a = Object.keys(e).length, i = Object.keys(t).length;
    if (a !== i)
      return !1;
    for (const o in e) {
      const s = e.hasOwnProperty(o), u = t.hasOwnProperty(o);
      if (s && !u || !s && u || !sl(e[o], t[o]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function ps(e, t) {
  return e.findIndex((n) => sl(n, t));
}
const Vu = (e) => !!(e && e.__v_isRef === !0), h = (e) => gt(e) ? e : e == null ? "" : De(e) || ft(e) && (e.toString === Iu || !ze(e.toString)) ? Vu(e) ? h(e.value) : JSON.stringify(e, Ru, 2) : String(e), Ru = (e, t) => Vu(t) ? Ru(e, t.value) : Tl(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [l, a], i) => (n[so(l, i) + " =>"] = a, n),
    {}
  )
} : zl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => so(n))
} : rn(t) ? so(t) : ft(t) && !De(t) && !Pu(t) ? String(t) : t, so = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    rn(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Vt;
class qu {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = Vt, !t && Vt && (this.index = (Vt.scopes || (Vt.scopes = [])).push(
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
      const n = Vt;
      try {
        return Vt = this, t();
      } finally {
        Vt = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Vt, Vt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (Vt = this.prevScope, this.prevScope = void 0);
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
        const a = this.parent.scopes.pop();
        a && a !== this && (this.parent.scopes[this.index] = a, a.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Mu(e) {
  return new qu(e);
}
function Hl() {
  return Vt;
}
function $a(e, t = !1) {
  Vt && Vt.cleanups.push(e);
}
let vt;
const ro = /* @__PURE__ */ new WeakSet();
class Du {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Vt && Vt.active && Vt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, ro.has(this) && (ro.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Lu(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, ar(this), Fu(this);
    const t = vt, n = sn;
    vt = this, sn = !0;
    try {
      return this.fn();
    } finally {
      Uu(this), vt = t, sn = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ys(t);
      this.deps = this.depsTail = void 0, ar(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? ro.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Vo(this) && this.run();
  }
  get dirty() {
    return Vo(this);
  }
}
let Nu = 0, sa, ra;
function Lu(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = ra, ra = e;
    return;
  }
  e.next = sa, sa = e;
}
function hs() {
  Nu++;
}
function gs() {
  if (--Nu > 0)
    return;
  if (ra) {
    let t = ra;
    for (ra = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; sa; ) {
    let t = sa;
    for (sa = void 0; t; ) {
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
function Fu(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Uu(e) {
  let t, n = e.depsTail, l = n;
  for (; l; ) {
    const a = l.prevDep;
    l.version === -1 ? (l === n && (n = a), ys(l), kf(l)) : t = l, l.dep.activeLink = l.prevActiveLink, l.prevActiveLink = void 0, l = a;
  }
  e.deps = t, e.depsTail = n;
}
function Vo(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Bu(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Bu(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === pa) || (e.globalVersion = pa, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Vo(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = vt, l = sn;
  vt = e, sn = !0;
  try {
    Fu(e);
    const a = e.fn(e._value);
    (t.version === 0 || Ut(a, e._value)) && (e.flags |= 128, e._value = a, t.version++);
  } catch (a) {
    throw t.version++, a;
  } finally {
    vt = n, sn = l, Uu(e), e.flags &= -3;
  }
}
function ys(e, t = !1) {
  const { dep: n, prevSub: l, nextSub: a } = e;
  if (l && (l.nextSub = a, e.prevSub = void 0), a && (a.prevSub = l, e.nextSub = void 0), n.subs === e && (n.subs = l, !l && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      ys(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function kf(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let sn = !0;
const ju = [];
function $n() {
  ju.push(sn), sn = !1;
}
function En() {
  const e = ju.pop();
  sn = e === void 0 ? !0 : e;
}
function ar(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = vt;
    vt = void 0;
    try {
      t();
    } finally {
      vt = n;
    }
  }
}
let pa = 0;
class wf {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Mi {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!vt || !sn || vt === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== vt)
      n = this.activeLink = new wf(vt, this), vt.deps ? (n.prevDep = vt.depsTail, vt.depsTail.nextDep = n, vt.depsTail = n) : vt.deps = vt.depsTail = n, zu(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const l = n.nextDep;
      l.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = l), n.prevDep = vt.depsTail, n.nextDep = void 0, vt.depsTail.nextDep = n, vt.depsTail = n, vt.deps === n && (vt.deps = l);
    }
    return n;
  }
  trigger(t) {
    this.version++, pa++, this.notify(t);
  }
  notify(t) {
    hs();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      gs();
    }
  }
}
function zu(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let l = t.deps; l; l = l.nextDep)
        zu(l);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const ii = /* @__PURE__ */ new WeakMap(), al = Symbol(
  ""
), Ro = Symbol(
  ""
), ha = Symbol(
  ""
);
function Rt(e, t, n) {
  if (sn && vt) {
    let l = ii.get(e);
    l || ii.set(e, l = /* @__PURE__ */ new Map());
    let a = l.get(n);
    a || (l.set(n, a = new Mi()), a.map = l, a.key = n), a.track();
  }
}
function wn(e, t, n, l, a, i) {
  const o = ii.get(e);
  if (!o) {
    pa++;
    return;
  }
  const s = (u) => {
    u && u.trigger();
  };
  if (hs(), t === "clear")
    o.forEach(s);
  else {
    const u = De(e), d = u && ms(n);
    if (u && n === "length") {
      const r = Number(l);
      o.forEach((c, v) => {
        (v === "length" || v === ha || !rn(v) && v >= r) && s(c);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), d && s(o.get(ha)), t) {
        case "add":
          u ? d && s(o.get("length")) : (s(o.get(al)), Tl(e) && s(o.get(Ro)));
          break;
        case "delete":
          u || (s(o.get(al)), Tl(e) && s(o.get(Ro)));
          break;
        case "set":
          Tl(e) && s(o.get(al));
          break;
      }
  }
  gs();
}
function Cf(e, t) {
  const n = ii.get(e);
  return n && n.get(t);
}
function Cl(e) {
  const t = Xe(e);
  return t === e ? t : (Rt(t, "iterate", ha), Qt(e) ? t : t.map(Ot));
}
function Di(e) {
  return Rt(e = Xe(e), "iterate", ha), e;
}
const Sf = {
  __proto__: null,
  [Symbol.iterator]() {
    return uo(this, Symbol.iterator, Ot);
  },
  concat(...e) {
    return Cl(this).concat(
      ...e.map((t) => De(t) ? Cl(t) : t)
    );
  },
  entries() {
    return uo(this, "entries", (e) => (e[1] = Ot(e[1]), e));
  },
  every(e, t) {
    return bn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return bn(this, "filter", e, t, (n) => n.map(Ot), arguments);
  },
  find(e, t) {
    return bn(this, "find", e, t, Ot, arguments);
  },
  findIndex(e, t) {
    return bn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return bn(this, "findLast", e, t, Ot, arguments);
  },
  findLastIndex(e, t) {
    return bn(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return bn(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return co(this, "includes", e);
  },
  indexOf(...e) {
    return co(this, "indexOf", e);
  },
  join(e) {
    return Cl(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return co(this, "lastIndexOf", e);
  },
  map(e, t) {
    return bn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Xl(this, "pop");
  },
  push(...e) {
    return Xl(this, "push", e);
  },
  reduce(e, ...t) {
    return ir(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return ir(this, "reduceRight", e, t);
  },
  shift() {
    return Xl(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return bn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Xl(this, "splice", e);
  },
  toReversed() {
    return Cl(this).toReversed();
  },
  toSorted(e) {
    return Cl(this).toSorted(e);
  },
  toSpliced(...e) {
    return Cl(this).toSpliced(...e);
  },
  unshift(...e) {
    return Xl(this, "unshift", e);
  },
  values() {
    return uo(this, "values", Ot);
  }
};
function uo(e, t, n) {
  const l = Di(e), a = l[t]();
  return l !== e && !Qt(e) && (a._next = a.next, a.next = () => {
    const i = a._next();
    return i.done || (i.value = n(i.value)), i;
  }), a;
}
const xf = Array.prototype;
function bn(e, t, n, l, a, i) {
  const o = Di(e), s = o !== e && !Qt(e), u = o[t];
  if (u !== xf[t]) {
    const c = u.apply(e, i);
    return s ? Ot(c) : c;
  }
  let d = n;
  o !== e && (s ? d = function(c, v) {
    return n.call(this, Ot(c), v, e);
  } : n.length > 2 && (d = function(c, v) {
    return n.call(this, c, v, e);
  }));
  const r = u.call(o, d, l);
  return s && a ? a(r) : r;
}
function ir(e, t, n, l) {
  const a = Di(e);
  let i = n;
  return a !== e && (Qt(e) ? n.length > 3 && (i = function(o, s, u) {
    return n.call(this, o, s, u, e);
  }) : i = function(o, s, u) {
    return n.call(this, o, Ot(s), u, e);
  }), a[t](i, ...l);
}
function co(e, t, n) {
  const l = Xe(e);
  Rt(l, "iterate", ha);
  const a = l[t](...n);
  return (a === -1 || a === !1) && bs(n[0]) ? (n[0] = Xe(n[0]), l[t](...n)) : a;
}
function Xl(e, t, n = []) {
  $n(), hs();
  const l = Xe(e)[t].apply(e, n);
  return gs(), En(), l;
}
const $f = /* @__PURE__ */ cs("__proto__,__v_isRef,__isVue"), Hu = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(rn)
);
function Ef(e) {
  rn(e) || (e = String(e));
  const t = Xe(this);
  return Rt(t, "has", e), t.hasOwnProperty(e);
}
class Wu {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, l) {
    if (n === "__v_skip") return t.__v_skip;
    const a = this._isReadonly, i = this._isShallow;
    if (n === "__v_isReactive")
      return !a;
    if (n === "__v_isReadonly")
      return a;
    if (n === "__v_isShallow")
      return i;
    if (n === "__v_raw")
      return l === (a ? i ? Xu : Yu : i ? Ju : Gu).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(l) ? t : void 0;
    const o = De(t);
    if (!a) {
      let u;
      if (o && (u = Sf[n]))
        return u;
      if (n === "hasOwnProperty")
        return Ef;
    }
    const s = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      wt(t) ? t : l
    );
    if ((rn(n) ? Hu.has(n) : $f(n)) || (a || Rt(t, "get", n), i))
      return s;
    if (wt(s)) {
      const u = o && ms(n) ? s : s.value;
      return a && ft(u) ? Mo(u) : u;
    }
    return ft(s) ? a ? Mo(s) : Wl(s) : s;
  }
}
class Ku extends Wu {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, l, a) {
    let i = t[n];
    if (!this._isShallow) {
      const u = Wn(i);
      if (!Qt(l) && !Wn(l) && (i = Xe(i), l = Xe(l)), !De(t) && wt(i) && !wt(l))
        return u || (i.value = l), !0;
    }
    const o = De(t) && ms(n) ? Number(n) < t.length : ot(t, n), s = Reflect.set(
      t,
      n,
      l,
      wt(t) ? t : a
    );
    return t === Xe(a) && (o ? Ut(l, i) && wn(t, "set", n, l) : wn(t, "add", n, l)), s;
  }
  deleteProperty(t, n) {
    const l = ot(t, n);
    t[n];
    const a = Reflect.deleteProperty(t, n);
    return a && l && wn(t, "delete", n, void 0), a;
  }
  has(t, n) {
    const l = Reflect.has(t, n);
    return (!rn(n) || !Hu.has(n)) && Rt(t, "has", n), l;
  }
  ownKeys(t) {
    return Rt(
      t,
      "iterate",
      De(t) ? "length" : al
    ), Reflect.ownKeys(t);
  }
}
class _u extends Wu {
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
const Of = /* @__PURE__ */ new Ku(), If = /* @__PURE__ */ new _u(), Pf = /* @__PURE__ */ new Ku(!0), Af = /* @__PURE__ */ new _u(!0), qo = (e) => e, Va = (e) => Reflect.getPrototypeOf(e);
function Tf(e, t, n) {
  return function(...l) {
    const a = this.__v_raw, i = Xe(a), o = Tl(i), s = e === "entries" || e === Symbol.iterator && o, u = e === "keys" && o, d = a[e](...l), r = n ? qo : t ? oi : Ot;
    return !t && Rt(
      i,
      "iterate",
      u ? Ro : al
    ), {
      // iterator protocol
      next() {
        const { value: c, done: v } = d.next();
        return v ? { value: c, done: v } : {
          value: s ? [r(c[0]), r(c[1])] : r(c),
          done: v
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function Ra(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Vf(e, t) {
  const n = {
    get(a) {
      const i = this.__v_raw, o = Xe(i), s = Xe(a);
      e || (Ut(a, s) && Rt(o, "get", a), Rt(o, "get", s));
      const { has: u } = Va(o), d = t ? qo : e ? oi : Ot;
      if (u.call(o, a))
        return d(i.get(a));
      if (u.call(o, s))
        return d(i.get(s));
      i !== o && i.get(a);
    },
    get size() {
      const a = this.__v_raw;
      return !e && Rt(Xe(a), "iterate", al), a.size;
    },
    has(a) {
      const i = this.__v_raw, o = Xe(i), s = Xe(a);
      return e || (Ut(a, s) && Rt(o, "has", a), Rt(o, "has", s)), a === s ? i.has(a) : i.has(a) || i.has(s);
    },
    forEach(a, i) {
      const o = this, s = o.__v_raw, u = Xe(s), d = t ? qo : e ? oi : Ot;
      return !e && Rt(u, "iterate", al), s.forEach((r, c) => a.call(i, d(r), d(c), o));
    }
  };
  return At(
    n,
    e ? {
      add: Ra("add"),
      set: Ra("set"),
      delete: Ra("delete"),
      clear: Ra("clear")
    } : {
      add(a) {
        !t && !Qt(a) && !Wn(a) && (a = Xe(a));
        const i = Xe(this);
        return Va(i).has.call(i, a) || (i.add(a), wn(i, "add", a, a)), this;
      },
      set(a, i) {
        !t && !Qt(i) && !Wn(i) && (i = Xe(i));
        const o = Xe(this), { has: s, get: u } = Va(o);
        let d = s.call(o, a);
        d || (a = Xe(a), d = s.call(o, a));
        const r = u.call(o, a);
        return o.set(a, i), d ? Ut(i, r) && wn(o, "set", a, i) : wn(o, "add", a, i), this;
      },
      delete(a) {
        const i = Xe(this), { has: o, get: s } = Va(i);
        let u = o.call(i, a);
        u || (a = Xe(a), u = o.call(i, a)), s && s.call(i, a);
        const d = i.delete(a);
        return u && wn(i, "delete", a, void 0), d;
      },
      clear() {
        const a = Xe(this), i = a.size !== 0, o = a.clear();
        return i && wn(
          a,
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
  ].forEach((a) => {
    n[a] = Tf(a, e, t);
  }), n;
}
function Ni(e, t) {
  const n = Vf(e, t);
  return (l, a, i) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? l : Reflect.get(
    ot(n, a) && a in l ? n : l,
    a,
    i
  );
}
const Rf = {
  get: /* @__PURE__ */ Ni(!1, !1)
}, qf = {
  get: /* @__PURE__ */ Ni(!1, !0)
}, Mf = {
  get: /* @__PURE__ */ Ni(!0, !1)
}, Df = {
  get: /* @__PURE__ */ Ni(!0, !0)
}, Gu = /* @__PURE__ */ new WeakMap(), Ju = /* @__PURE__ */ new WeakMap(), Yu = /* @__PURE__ */ new WeakMap(), Xu = /* @__PURE__ */ new WeakMap();
function Nf(e) {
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
function Lf(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Nf(df(e));
}
function Wl(e) {
  return Wn(e) ? e : Li(
    e,
    !1,
    Of,
    Rf,
    Gu
  );
}
function Ff(e) {
  return Li(
    e,
    !1,
    Pf,
    qf,
    Ju
  );
}
function Mo(e) {
  return Li(
    e,
    !0,
    If,
    Mf,
    Yu
  );
}
function Sl(e) {
  return Li(
    e,
    !0,
    Af,
    Df,
    Xu
  );
}
function Li(e, t, n, l, a) {
  if (!ft(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = Lf(e);
  if (i === 0)
    return e;
  const o = a.get(e);
  if (o)
    return o;
  const s = new Proxy(
    e,
    i === 2 ? l : n
  );
  return a.set(e, s), s;
}
function Nn(e) {
  return Wn(e) ? Nn(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Wn(e) {
  return !!(e && e.__v_isReadonly);
}
function Qt(e) {
  return !!(e && e.__v_isShallow);
}
function bs(e) {
  return e ? !!e.__v_raw : !1;
}
function Xe(e) {
  const t = e && e.__v_raw;
  return t ? Xe(t) : e;
}
function Do(e) {
  return !ot(e, "__v_skip") && Object.isExtensible(e) && Au(e, "__v_skip", !0), e;
}
const Ot = (e) => ft(e) ? Wl(e) : e, oi = (e) => ft(e) ? Mo(e) : e;
function wt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function A(e) {
  return Zu(e, !1);
}
function It(e) {
  return Zu(e, !0);
}
function Zu(e, t) {
  return wt(e) ? e : new Uf(e, t);
}
class Uf {
  constructor(t, n) {
    this.dep = new Mi(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Xe(t), this._value = n ? t : Ot(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, l = this.__v_isShallow || Qt(t) || Wn(t);
    t = l ? t : Xe(t), Ut(t, n) && (this._rawValue = t, this._value = l ? t : Ot(t), this.dep.trigger());
  }
}
function Bf(e) {
  e.dep && e.dep.trigger();
}
function S(e) {
  return wt(e) ? e.value : e;
}
function yt(e) {
  return ze(e) ? e() : S(e);
}
const jf = {
  get: (e, t, n) => t === "__v_raw" ? e : S(Reflect.get(e, t, n)),
  set: (e, t, n, l) => {
    const a = e[t];
    return wt(a) && !wt(n) ? (a.value = n, !0) : Reflect.set(e, t, n, l);
  }
};
function Qu(e) {
  return Nn(e) ? e : new Proxy(e, jf);
}
class zf {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new Mi(), { get: l, set: a } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = l, this._set = a;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function ed(e) {
  return new zf(e);
}
function ml(e) {
  const t = De(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = td(e, n);
  return t;
}
class Hf {
  constructor(t, n, l) {
    this._object = t, this._key = n, this._defaultValue = l, this.__v_isRef = !0, this._value = void 0;
  }
  get value() {
    const t = this._object[this._key];
    return this._value = t === void 0 ? this._defaultValue : t;
  }
  set value(t) {
    this._object[this._key] = t;
  }
  get dep() {
    return Cf(Xe(this._object), this._key);
  }
}
class Wf {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
function Kf(e, t, n) {
  return wt(e) ? e : ze(e) ? new Wf(e) : ft(e) && arguments.length > 1 ? td(e, t, n) : A(e);
}
function td(e, t, n) {
  const l = e[t];
  return wt(l) ? l : new Hf(e, t, n);
}
class _f {
  constructor(t, n, l) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Mi(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = pa - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = l;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    vt !== this)
      return Lu(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Bu(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Gf(e, t, n = !1) {
  let l, a;
  return ze(e) ? l = e : (l = e.get, a = e.set), new _f(l, a, n);
}
const qa = {}, si = /* @__PURE__ */ new WeakMap();
let tl;
function Jf(e, t = !1, n = tl) {
  if (n) {
    let l = si.get(n);
    l || si.set(n, l = []), l.push(e);
  }
}
function Yf(e, t, n = lt) {
  const { immediate: l, deep: a, once: i, scheduler: o, augmentJob: s, call: u } = n, d = (C) => a ? C : Qt(C) || a === !1 || a === 0 ? Cn(C, 1) : Cn(C);
  let r, c, v, m, p = !1, b = !1;
  if (wt(e) ? (c = () => e.value, p = Qt(e)) : Nn(e) ? (c = () => d(e), p = !0) : De(e) ? (b = !0, p = e.some((C) => Nn(C) || Qt(C)), c = () => e.map((C) => {
    if (wt(C))
      return C.value;
    if (Nn(C))
      return d(C);
    if (ze(C))
      return u ? u(C, 2) : C();
  })) : ze(e) ? t ? c = u ? () => u(e, 2) : e : c = () => {
    if (v) {
      $n();
      try {
        v();
      } finally {
        En();
      }
    }
    const C = tl;
    tl = r;
    try {
      return u ? u(e, 3, [m]) : e(m);
    } finally {
      tl = C;
    }
  } : c = mn, t && a) {
    const C = c, L = a === !0 ? 1 / 0 : a;
    c = () => Cn(C(), L);
  }
  const w = Hl(), k = () => {
    r.stop(), w && w.active && vs(w.effects, r);
  };
  if (i && t) {
    const C = t;
    t = (...L) => {
      C(...L), k();
    };
  }
  let $ = b ? new Array(e.length).fill(qa) : qa;
  const x = (C) => {
    if (!(!(r.flags & 1) || !r.dirty && !C))
      if (t) {
        const L = r.run();
        if (a || p || (b ? L.some((R, N) => Ut(R, $[N])) : Ut(L, $))) {
          v && v();
          const R = tl;
          tl = r;
          try {
            const N = [
              L,
              // pass undefined as the old value when it's changed for the first time
              $ === qa ? void 0 : b && $[0] === qa ? [] : $,
              m
            ];
            $ = L, u ? u(t, 3, N) : (
              // @ts-expect-error
              t(...N)
            );
          } finally {
            tl = R;
          }
        }
      } else
        r.run();
  };
  return s && s(x), r = new Du(c), r.scheduler = o ? () => o(x, !1) : x, m = (C) => Jf(C, !1, r), v = r.onStop = () => {
    const C = si.get(r);
    if (C) {
      if (u)
        u(C, 4);
      else
        for (const L of C) L();
      si.delete(r);
    }
  }, t ? l ? x(!0) : $ = r.run() : o ? o(x.bind(null, !0), !0) : r.run(), k.pause = r.pause.bind(r), k.resume = r.resume.bind(r), k.stop = k, k;
}
function Cn(e, t = 1 / 0, n) {
  if (t <= 0 || !ft(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, wt(e))
    Cn(e.value, t, n);
  else if (De(e))
    for (let l = 0; l < e.length; l++)
      Cn(e[l], t, n);
  else if (zl(e) || Tl(e))
    e.forEach((l) => {
      Cn(l, t, n);
    });
  else if (Pu(e)) {
    for (const l in e)
      Cn(e[l], t, n);
    for (const l of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, l) && Cn(e[l], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Ea(e, t, n, l) {
  try {
    return l ? e(...l) : e();
  } catch (a) {
    Fi(a, t, n);
  }
}
function pn(e, t, n, l) {
  if (ze(e)) {
    const a = Ea(e, t, n, l);
    return a && Ou(a) && a.catch((i) => {
      Fi(i, t, n);
    }), a;
  }
  if (De(e)) {
    const a = [];
    for (let i = 0; i < e.length; i++)
      a.push(pn(e[i], t, n, l));
    return a;
  }
}
function Fi(e, t, n, l = !0) {
  const a = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: o } = t && t.appContext.config || lt;
  if (t) {
    let s = t.parent;
    const u = t.proxy, d = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; s; ) {
      const r = s.ec;
      if (r) {
        for (let c = 0; c < r.length; c++)
          if (r[c](e, u, d) === !1)
            return;
      }
      s = s.parent;
    }
    if (i) {
      $n(), Ea(i, null, 10, [
        e,
        u,
        d
      ]), En();
      return;
    }
  }
  Xf(e, n, a, l, o);
}
function Xf(e, t, n, l = !0, a = !1) {
  if (a)
    throw e;
  console.error(e);
}
const Bt = [];
let fn = -1;
const Vl = [];
let qn = null, Ol = 0;
const nd = /* @__PURE__ */ Promise.resolve();
let ri = null;
function ut(e) {
  const t = ri || nd;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Zf(e) {
  let t = fn + 1, n = Bt.length;
  for (; t < n; ) {
    const l = t + n >>> 1, a = Bt[l], i = ga(a);
    i < e || i === e && a.flags & 2 ? t = l + 1 : n = l;
  }
  return t;
}
function ks(e) {
  if (!(e.flags & 1)) {
    const t = ga(e), n = Bt[Bt.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= ga(n) ? Bt.push(e) : Bt.splice(Zf(t), 0, e), e.flags |= 1, ld();
  }
}
function ld() {
  ri || (ri = nd.then(id));
}
function Qf(e) {
  De(e) ? Vl.push(...e) : qn && e.id === -1 ? qn.splice(Ol + 1, 0, e) : e.flags & 1 || (Vl.push(e), e.flags |= 1), ld();
}
function or(e, t, n = fn + 1) {
  for (; n < Bt.length; n++) {
    const l = Bt[n];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid)
        continue;
      Bt.splice(n, 1), n--, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function ad(e) {
  if (Vl.length) {
    const t = [...new Set(Vl)].sort(
      (n, l) => ga(n) - ga(l)
    );
    if (Vl.length = 0, qn) {
      qn.push(...t);
      return;
    }
    for (qn = t, Ol = 0; Ol < qn.length; Ol++) {
      const n = qn[Ol];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    qn = null, Ol = 0;
  }
}
const ga = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function id(e) {
  try {
    for (fn = 0; fn < Bt.length; fn++) {
      const t = Bt[fn];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Ea(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; fn < Bt.length; fn++) {
      const t = Bt[fn];
      t && (t.flags &= -2);
    }
    fn = -1, Bt.length = 0, ad(), ri = null, (Bt.length || Vl.length) && id();
  }
}
let Pt = null, od = null;
function ui(e) {
  const t = Pt;
  return Pt = e, od = e && e.type.__scopeId || null, t;
}
function H(e, t = Pt, n) {
  if (!t || e._n)
    return e;
  const l = (...a) => {
    l._d && fi(-1);
    const i = ui(t);
    let o;
    try {
      o = e(...a);
    } finally {
      ui(i), l._d && fi(1);
    }
    return o;
  };
  return l._n = !0, l._c = !0, l._d = !0, l;
}
function xe(e, t) {
  if (Pt === null)
    return e;
  const n = _i(Pt), l = e.dirs || (e.dirs = []);
  for (let a = 0; a < t.length; a++) {
    let [i, o, s, u = lt] = t[a];
    i && (ze(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && Cn(o), l.push({
      dir: i,
      instance: n,
      value: o,
      oldValue: void 0,
      arg: s,
      modifiers: u
    }));
  }
  return e;
}
function Zn(e, t, n, l) {
  const a = e.dirs, i = t && t.dirs;
  for (let o = 0; o < a.length; o++) {
    const s = a[o];
    i && (s.oldValue = i[o].value);
    let u = s.dir[l];
    u && ($n(), pn(u, n, 8, [
      e.el,
      s,
      e,
      t
    ]), En());
  }
}
const sd = Symbol("_vte"), ev = (e) => e.__isTeleport, ua = (e) => e && (e.disabled || e.disabled === ""), sr = (e) => e && (e.defer || e.defer === ""), rr = (e) => typeof SVGElement < "u" && e instanceof SVGElement, ur = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, No = (e, t) => {
  const n = e && e.to;
  return gt(n) ? t ? t(n) : null : n;
}, rd = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, l, a, i, o, s, u, d) {
    const {
      mc: r,
      pc: c,
      pbc: v,
      o: { insert: m, querySelector: p, createText: b, createComment: w }
    } = d, k = ua(t.props);
    let { shapeFlag: $, children: x, dynamicChildren: C } = t;
    if (e == null) {
      const L = t.el = b(""), R = t.anchor = b("");
      m(L, n, l), m(R, n, l);
      const N = (B, W) => {
        $ & 16 && r(
          x,
          B,
          W,
          a,
          i,
          o,
          s,
          u
        );
      }, M = () => {
        const B = t.target = No(t.props, p), W = ud(B, t, b, m);
        B && (o !== "svg" && rr(B) ? o = "svg" : o !== "mathml" && ur(B) && (o = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(B), k || (N(B, W), _a(t, !1)));
      };
      k && (N(n, R), _a(t, !0)), sr(t.props) ? (t.el.__isMounted = !1, Lt(() => {
        M(), delete t.el.__isMounted;
      }, i)) : M();
    } else {
      if (sr(t.props) && e.el.__isMounted === !1) {
        Lt(() => {
          rd.process(
            e,
            t,
            n,
            l,
            a,
            i,
            o,
            s,
            u,
            d
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const L = t.anchor = e.anchor, R = t.target = e.target, N = t.targetAnchor = e.targetAnchor, M = ua(e.props), B = M ? n : R, W = M ? L : N;
      if (o === "svg" || rr(R) ? o = "svg" : (o === "mathml" || ur(R)) && (o = "mathml"), C ? (v(
        e.dynamicChildren,
        C,
        B,
        a,
        i,
        o,
        s
      ), Es(e, t, !0)) : u || c(
        e,
        t,
        B,
        W,
        a,
        i,
        o,
        s,
        !1
      ), k)
        M ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Ma(
          t,
          n,
          L,
          d,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ie = t.target = No(
          t.props,
          p
        );
        ie && Ma(
          t,
          ie,
          null,
          d,
          0
        );
      } else M && Ma(
        t,
        R,
        N,
        d,
        1
      );
      _a(t, k);
    }
  },
  remove(e, t, n, { um: l, o: { remove: a } }, i) {
    const {
      shapeFlag: o,
      children: s,
      anchor: u,
      targetStart: d,
      targetAnchor: r,
      target: c,
      props: v
    } = e;
    if (c && (a(d), a(r)), i && a(u), o & 16) {
      const m = i || !ua(v);
      for (let p = 0; p < s.length; p++) {
        const b = s[p];
        l(
          b,
          t,
          n,
          m,
          !!b.dynamicChildren
        );
      }
    }
  },
  move: Ma,
  hydrate: tv
};
function Ma(e, t, n, { o: { insert: l }, m: a }, i = 2) {
  i === 0 && l(e.targetAnchor, t, n);
  const { el: o, anchor: s, shapeFlag: u, children: d, props: r } = e, c = i === 2;
  if (c && l(o, t, n), (!c || ua(r)) && u & 16)
    for (let v = 0; v < d.length; v++)
      a(
        d[v],
        t,
        n,
        2
      );
  c && l(s, t, n);
}
function tv(e, t, n, l, a, i, {
  o: { nextSibling: o, parentNode: s, querySelector: u, insert: d, createText: r }
}, c) {
  function v(b, w, k, $) {
    w.anchor = c(
      o(b),
      w,
      s(b),
      n,
      l,
      a,
      i
    ), w.targetStart = k, w.targetAnchor = $;
  }
  const m = t.target = No(
    t.props,
    u
  ), p = ua(t.props);
  if (m) {
    const b = m._lpa || m.firstChild;
    if (t.shapeFlag & 16)
      if (p)
        v(
          e,
          t,
          b,
          b && o(b)
        );
      else {
        t.anchor = o(e);
        let w = b;
        for (; w; ) {
          if (w && w.nodeType === 8) {
            if (w.data === "teleport start anchor")
              t.targetStart = w;
            else if (w.data === "teleport anchor") {
              t.targetAnchor = w, m._lpa = t.targetAnchor && o(t.targetAnchor);
              break;
            }
          }
          w = o(w);
        }
        t.targetAnchor || ud(m, t, r, d), c(
          b && o(b),
          t,
          m,
          n,
          l,
          a,
          i
        );
      }
    _a(t, p);
  } else p && t.shapeFlag & 16 && v(e, t, e, o(e));
  return t.anchor && o(t.anchor);
}
const Ui = rd;
function _a(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let l, a;
    for (t ? (l = e.el, a = e.anchor) : (l = e.targetStart, a = e.targetAnchor); l && l !== a; )
      l.nodeType === 1 && l.setAttribute("data-v-owner", n.uid), l = l.nextSibling;
    n.ut();
  }
}
function ud(e, t, n, l) {
  const a = t.targetStart = n(""), i = t.targetAnchor = n("");
  return a[sd] = i, e && (l(a, e), l(i, e)), i;
}
const nv = Symbol("_leaveCb");
function ws(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, ws(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function qe(e, t) {
  return ze(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    At({ name: e.name }, t, { setup: e })
  ) : e;
}
function pl() {
  const e = Et();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function dd(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const di = /* @__PURE__ */ new WeakMap();
function da(e, t, n, l, a = !1) {
  if (De(e)) {
    e.forEach(
      (p, b) => da(
        p,
        t && (De(t) ? t[b] : t),
        n,
        l,
        a
      )
    );
    return;
  }
  if (Rl(l) && !a) {
    l.shapeFlag & 512 && l.type.__asyncResolved && l.component.subTree.component && da(e, t, n, l.component.subTree);
    return;
  }
  const i = l.shapeFlag & 4 ? _i(l.component) : l.el, o = a ? null : i, { i: s, r: u } = e, d = t && t.r, r = s.refs === lt ? s.refs = {} : s.refs, c = s.setupState, v = Xe(c), m = c === lt ? Eu : (p) => ot(v, p);
  if (d != null && d !== u) {
    if (dr(t), gt(d))
      r[d] = null, m(d) && (c[d] = null);
    else if (wt(d)) {
      d.value = null;
      const p = t;
      p.k && (r[p.k] = null);
    }
  }
  if (ze(u))
    Ea(u, s, 12, [o, r]);
  else {
    const p = gt(u), b = wt(u);
    if (p || b) {
      const w = () => {
        if (e.f) {
          const k = p ? m(u) ? c[u] : r[u] : u.value;
          if (a)
            De(k) && vs(k, i);
          else if (De(k))
            k.includes(i) || k.push(i);
          else if (p)
            r[u] = [i], m(u) && (c[u] = r[u]);
          else {
            const $ = [i];
            u.value = $, e.k && (r[e.k] = $);
          }
        } else p ? (r[u] = o, m(u) && (c[u] = o)) : b && (u.value = o, e.k && (r[e.k] = o));
      };
      if (o) {
        const k = () => {
          w(), di.delete(e);
        };
        k.id = -1, di.set(e, k), Lt(k, n);
      } else
        dr(e), w();
    }
  }
}
function dr(e) {
  const t = di.get(e);
  t && (t.flags |= 8, di.delete(e));
}
qi().requestIdleCallback;
qi().cancelIdleCallback;
const Rl = (e) => !!e.type.__asyncLoader, cd = (e) => e.type.__isKeepAlive;
function Cs(e, t) {
  fd(e, "a", t);
}
function Ss(e, t) {
  fd(e, "da", t);
}
function fd(e, t, n = Mt) {
  const l = e.__wdc || (e.__wdc = () => {
    let a = n;
    for (; a; ) {
      if (a.isDeactivated)
        return;
      a = a.parent;
    }
    return e();
  });
  if (Bi(t, l, n), n) {
    let a = n.parent;
    for (; a && a.parent; )
      cd(a.parent.vnode) && lv(l, t, n, a), a = a.parent;
  }
}
function lv(e, t, n, l) {
  const a = Bi(
    t,
    e,
    l,
    !0
    /* prepend */
  );
  $t(() => {
    vs(l[t], a);
  }, n);
}
function Bi(e, t, n = Mt, l = !1) {
  if (n) {
    const a = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...o) => {
      $n();
      const s = Pa(n), u = pn(t, n, e, o);
      return s(), En(), u;
    });
    return l ? a.unshift(i) : a.push(i), i;
  }
}
const Tn = (e) => (t, n = Mt) => {
  (!ka || e === "sp") && Bi(e, (...l) => t(...l), n);
}, vd = Tn("bm"), Qe = Tn("m"), ji = Tn(
  "bu"
), rl = Tn("u"), Jt = Tn(
  "bum"
), $t = Tn("um"), av = Tn(
  "sp"
), iv = Tn("rtg"), ov = Tn("rtc");
function sv(e, t = Mt) {
  Bi("ec", e, t);
}
const md = "components";
function pd(e, t) {
  return gd(md, e, !0, t) || e;
}
const hd = Symbol.for("v-ndc");
function Oa(e) {
  return gt(e) ? gd(md, e, !1) || e : e || hd;
}
function gd(e, t, n = !0, l = !1) {
  const a = Pt || Mt;
  if (a) {
    const i = a.type;
    {
      const s = _v(
        i,
        !1
      );
      if (s && (s === t || s === Ht(t) || s === Ri(Ht(t))))
        return i;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      cr(a[e] || i[e], t) || // global registration
      cr(a.appContext[e], t)
    );
    return !o && l ? i : o;
  }
}
function cr(e, t) {
  return e && (e[t] || e[Ht(t)] || e[Ri(Ht(t))]);
}
function ve(e, t, n, l) {
  let a;
  const i = n, o = De(e);
  if (o || gt(e)) {
    const s = o && Nn(e);
    let u = !1, d = !1;
    s && (u = !Qt(e), d = Wn(e), e = Di(e)), a = new Array(e.length);
    for (let r = 0, c = e.length; r < c; r++)
      a[r] = t(
        u ? d ? oi(Ot(e[r])) : Ot(e[r]) : e[r],
        r,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    a = new Array(e);
    for (let s = 0; s < e; s++)
      a[s] = t(s + 1, s, void 0, i);
  } else if (ft(e))
    if (e[Symbol.iterator])
      a = Array.from(
        e,
        (s, u) => t(s, u, void 0, i)
      );
    else {
      const s = Object.keys(e);
      a = new Array(s.length);
      for (let u = 0, d = s.length; u < d; u++) {
        const r = s[u];
        a[u] = t(e[r], r, u, i);
      }
    }
  else
    a = [];
  return a;
}
function Se(e, t, n = {}, l, a) {
  if (Pt.ce || Pt.parent && Rl(Pt.parent) && Pt.parent.ce) {
    const d = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), f(), _(
      J,
      null,
      [F("slot", n, l && l())],
      d ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), f();
  const o = i && yd(i(n)), s = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  o && o.key, u = _(
    J,
    {
      key: (s && !rn(s) ? s : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!o && l ? "_fb" : "")
    },
    o || (l ? l() : []),
    o && e._ === 1 ? 64 : -2
  );
  return u.scopeId && (u.slotScopeIds = [u.scopeId + "-s"]), i && i._c && (i._d = !0), u;
}
function yd(e) {
  return e.some((t) => ba(t) ? !(t.type === hn || t.type === J && !yd(t.children)) : !0) ? e : null;
}
function rv(e, t) {
  const n = {};
  for (const l in e)
    n[oa(l)] = e[l];
  return n;
}
const Lo = (e) => e ? Ud(e) ? _i(e) : Lo(e.parent) : null, ca = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ At(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Lo(e.parent),
    $root: (e) => Lo(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => kd(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ks(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = ut.bind(e.proxy)),
    $watch: (e) => Tv.bind(e)
  })
), fo = (e, t) => e !== lt && !e.__isScriptSetup && ot(e, t), uv = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: l, data: a, props: i, accessCache: o, type: s, appContext: u } = e;
    let d;
    if (t[0] !== "$") {
      const m = o[t];
      if (m !== void 0)
        switch (m) {
          case 1:
            return l[t];
          case 2:
            return a[t];
          case 4:
            return n[t];
          case 3:
            return i[t];
        }
      else {
        if (fo(l, t))
          return o[t] = 1, l[t];
        if (a !== lt && ot(a, t))
          return o[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (d = e.propsOptions[0]) && ot(d, t)
        )
          return o[t] = 3, i[t];
        if (n !== lt && ot(n, t))
          return o[t] = 4, n[t];
        Fo && (o[t] = 0);
      }
    }
    const r = ca[t];
    let c, v;
    if (r)
      return t === "$attrs" && Rt(e.attrs, "get", ""), r(e);
    if (
      // css module (injected by vue-loader)
      (c = s.__cssModules) && (c = c[t])
    )
      return c;
    if (n !== lt && ot(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      v = u.config.globalProperties, ot(v, t)
    )
      return v[t];
  },
  set({ _: e }, t, n) {
    const { data: l, setupState: a, ctx: i } = e;
    return fo(a, t) ? (a[t] = n, !0) : l !== lt && ot(l, t) ? (l[t] = n, !0) : ot(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: l, appContext: a, propsOptions: i, type: o }
  }, s) {
    let u, d;
    return !!(n[s] || e !== lt && s[0] !== "$" && ot(e, s) || fo(t, s) || (u = i[0]) && ot(u, s) || ot(l, s) || ot(ca, s) || ot(a.config.globalProperties, s) || (d = o.__cssModules) && d[s]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ot(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function zi() {
  return dv().attrs;
}
function dv(e) {
  const t = Et();
  return t.setupContext || (t.setupContext = jd(t));
}
function ya(e) {
  return De(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function cv(e, t) {
  const n = ya(e);
  for (const l in t) {
    if (l.startsWith("__skip")) continue;
    let a = n[l];
    a ? De(a) || ze(a) ? a = n[l] = { type: a, default: t[l] } : a.default = t[l] : a === null && (a = n[l] = { default: t[l] }), a && t[`__skip_${l}`] && (a.skipFactory = !0);
  }
  return n;
}
function mt(e, t) {
  return !e || !t ? e || t : De(e) && De(t) ? e.concat(t) : At({}, ya(e), ya(t));
}
let Fo = !0;
function fv(e) {
  const t = kd(e), n = e.proxy, l = e.ctx;
  Fo = !1, t.beforeCreate && fr(t.beforeCreate, e, "bc");
  const {
    // state
    data: a,
    computed: i,
    methods: o,
    watch: s,
    provide: u,
    inject: d,
    // lifecycle
    created: r,
    beforeMount: c,
    mounted: v,
    beforeUpdate: m,
    updated: p,
    activated: b,
    deactivated: w,
    beforeDestroy: k,
    beforeUnmount: $,
    destroyed: x,
    unmounted: C,
    render: L,
    renderTracked: R,
    renderTriggered: N,
    errorCaptured: M,
    serverPrefetch: B,
    // public API
    expose: W,
    inheritAttrs: ie,
    // assets
    components: ue,
    directives: pe,
    filters: Y
  } = t;
  if (d && vv(d, l, null), o)
    for (const j in o) {
      const P = o[j];
      ze(P) && (l[j] = P.bind(n));
    }
  if (a) {
    const j = a.call(n, n);
    ft(j) && (e.data = Wl(j));
  }
  if (Fo = !0, i)
    for (const j in i) {
      const P = i[j], V = ze(P) ? P.bind(n, n) : ze(P.get) ? P.get.bind(n, n) : mn, E = !ze(P) && ze(P.set) ? P.set.bind(n) : mn, I = U({
        get: V,
        set: E
      });
      Object.defineProperty(l, j, {
        enumerable: !0,
        configurable: !0,
        get: () => I.value,
        set: (Q) => I.value = Q
      });
    }
  if (s)
    for (const j in s)
      bd(s[j], l, n, j);
  if (u) {
    const j = ze(u) ? u.call(n) : u;
    Reflect.ownKeys(j).forEach((P) => {
      Hi(P, j[P]);
    });
  }
  r && fr(r, e, "c");
  function ee(j, P) {
    De(P) ? P.forEach((V) => j(V.bind(n))) : P && j(P.bind(n));
  }
  if (ee(vd, c), ee(Qe, v), ee(ji, m), ee(rl, p), ee(Cs, b), ee(Ss, w), ee(sv, M), ee(ov, R), ee(iv, N), ee(Jt, $), ee($t, C), ee(av, B), De(W))
    if (W.length) {
      const j = e.exposed || (e.exposed = {});
      W.forEach((P) => {
        Object.defineProperty(j, P, {
          get: () => n[P],
          set: (V) => n[P] = V,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  L && e.render === mn && (e.render = L), ie != null && (e.inheritAttrs = ie), ue && (e.components = ue), pe && (e.directives = pe), B && dd(e);
}
function vv(e, t, n = mn) {
  De(e) && (e = Uo(e));
  for (const l in e) {
    const a = e[l];
    let i;
    ft(a) ? "default" in a ? i = Ln(
      a.from || l,
      a.default,
      !0
    ) : i = Ln(a.from || l) : i = Ln(a), wt(i) ? Object.defineProperty(t, l, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (o) => i.value = o
    }) : t[l] = i;
  }
}
function fr(e, t, n) {
  pn(
    De(e) ? e.map((l) => l.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function bd(e, t, n, l) {
  let a = l.includes(".") ? Rd(n, l) : () => n[l];
  if (gt(e)) {
    const i = t[e];
    ze(i) && Ce(a, i);
  } else if (ze(e))
    Ce(a, e.bind(n));
  else if (ft(e))
    if (De(e))
      e.forEach((i) => bd(i, t, n, l));
    else {
      const i = ze(e.handler) ? e.handler.bind(n) : t[e.handler];
      ze(i) && Ce(a, i, e);
    }
}
function kd(e) {
  const t = e.type, { mixins: n, extends: l } = t, {
    mixins: a,
    optionsCache: i,
    config: { optionMergeStrategies: o }
  } = e.appContext, s = i.get(t);
  let u;
  return s ? u = s : !a.length && !n && !l ? u = t : (u = {}, a.length && a.forEach(
    (d) => ci(u, d, o, !0)
  ), ci(u, t, o)), ft(t) && i.set(t, u), u;
}
function ci(e, t, n, l = !1) {
  const { mixins: a, extends: i } = t;
  i && ci(e, i, n, !0), a && a.forEach(
    (o) => ci(e, o, n, !0)
  );
  for (const o in t)
    if (!(l && o === "expose")) {
      const s = mv[o] || n && n[o];
      e[o] = s ? s(e[o], t[o]) : t[o];
    }
  return e;
}
const mv = {
  data: vr,
  props: mr,
  emits: mr,
  // objects
  methods: la,
  computed: la,
  // lifecycle
  beforeCreate: Nt,
  created: Nt,
  beforeMount: Nt,
  mounted: Nt,
  beforeUpdate: Nt,
  updated: Nt,
  beforeDestroy: Nt,
  beforeUnmount: Nt,
  destroyed: Nt,
  unmounted: Nt,
  activated: Nt,
  deactivated: Nt,
  errorCaptured: Nt,
  serverPrefetch: Nt,
  // assets
  components: la,
  directives: la,
  // watch
  watch: hv,
  // provide / inject
  provide: vr,
  inject: pv
};
function vr(e, t) {
  return t ? e ? function() {
    return At(
      ze(e) ? e.call(this, this) : e,
      ze(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function pv(e, t) {
  return la(Uo(e), Uo(t));
}
function Uo(e) {
  if (De(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Nt(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function la(e, t) {
  return e ? At(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function mr(e, t) {
  return e ? De(e) && De(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : At(
    /* @__PURE__ */ Object.create(null),
    ya(e),
    ya(t ?? {})
  ) : t;
}
function hv(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = At(/* @__PURE__ */ Object.create(null), e);
  for (const l in t)
    n[l] = Nt(e[l], t[l]);
  return n;
}
function wd() {
  return {
    app: null,
    config: {
      isNativeTag: Eu,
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
let gv = 0;
function yv(e, t) {
  return function(l, a = null) {
    ze(l) || (l = At({}, l)), a != null && !ft(a) && (a = null);
    const i = wd(), o = /* @__PURE__ */ new WeakSet(), s = [];
    let u = !1;
    const d = i.app = {
      _uid: gv++,
      _component: l,
      _props: a,
      _container: null,
      _context: i,
      _instance: null,
      version: Yv,
      get config() {
        return i.config;
      },
      set config(r) {
      },
      use(r, ...c) {
        return o.has(r) || (r && ze(r.install) ? (o.add(r), r.install(d, ...c)) : ze(r) && (o.add(r), r(d, ...c))), d;
      },
      mixin(r) {
        return i.mixins.includes(r) || i.mixins.push(r), d;
      },
      component(r, c) {
        return c ? (i.components[r] = c, d) : i.components[r];
      },
      directive(r, c) {
        return c ? (i.directives[r] = c, d) : i.directives[r];
      },
      mount(r, c, v) {
        if (!u) {
          const m = d._ceVNode || F(l, a);
          return m.appContext = i, v === !0 ? v = "svg" : v === !1 && (v = void 0), e(m, r, v), u = !0, d._container = r, r.__vue_app__ = d, _i(m.component);
        }
      },
      onUnmount(r) {
        s.push(r);
      },
      unmount() {
        u && (pn(
          s,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(r, c) {
        return i.provides[r] = c, d;
      },
      runWithContext(r) {
        const c = ql;
        ql = d;
        try {
          return r();
        } finally {
          ql = c;
        }
      }
    };
    return d;
  };
}
let ql = null;
function Hi(e, t) {
  if (Mt) {
    let n = Mt.provides;
    const l = Mt.parent && Mt.parent.provides;
    l === n && (n = Mt.provides = Object.create(l)), n[e] = t;
  }
}
function Ln(e, t, n = !1) {
  const l = Et();
  if (l || ql) {
    let a = ql ? ql._context.provides : l ? l.parent == null || l.ce ? l.vnode.appContext && l.vnode.appContext.provides : l.parent.provides : void 0;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return n && ze(t) ? t.call(l && l.proxy) : t;
  }
}
const Cd = {}, Sd = () => Object.create(Cd), xd = (e) => Object.getPrototypeOf(e) === Cd;
function bv(e, t, n, l = !1) {
  const a = {}, i = Sd();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), $d(e, t, a, i);
  for (const o in e.propsOptions[0])
    o in a || (a[o] = void 0);
  n ? e.props = l ? a : Ff(a) : e.type.props ? e.props = a : e.props = i, e.attrs = i;
}
function kv(e, t, n, l) {
  const {
    props: a,
    attrs: i,
    vnode: { patchFlag: o }
  } = e, s = Xe(a), [u] = e.propsOptions;
  let d = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (l || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const r = e.vnode.dynamicProps;
      for (let c = 0; c < r.length; c++) {
        let v = r[c];
        if (Wi(e.emitsOptions, v))
          continue;
        const m = t[v];
        if (u)
          if (ot(i, v))
            m !== i[v] && (i[v] = m, d = !0);
          else {
            const p = Ht(v);
            a[p] = Bo(
              u,
              s,
              p,
              m,
              e,
              !1
            );
          }
        else
          m !== i[v] && (i[v] = m, d = !0);
      }
    }
  } else {
    $d(e, t, a, i) && (d = !0);
    let r;
    for (const c in s)
      (!t || // for camelCase
      !ot(t, c) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((r = An(c)) === c || !ot(t, r))) && (u ? n && // for camelCase
      (n[c] !== void 0 || // for kebab-case
      n[r] !== void 0) && (a[c] = Bo(
        u,
        s,
        c,
        void 0,
        e,
        !0
      )) : delete a[c]);
    if (i !== s)
      for (const c in i)
        (!t || !ot(t, c)) && (delete i[c], d = !0);
  }
  d && wn(e.attrs, "set", "");
}
function $d(e, t, n, l) {
  const [a, i] = e.propsOptions;
  let o = !1, s;
  if (t)
    for (let u in t) {
      if (ia(u))
        continue;
      const d = t[u];
      let r;
      a && ot(a, r = Ht(u)) ? !i || !i.includes(r) ? n[r] = d : (s || (s = {}))[r] = d : Wi(e.emitsOptions, u) || (!(u in l) || d !== l[u]) && (l[u] = d, o = !0);
    }
  if (i) {
    const u = Xe(n), d = s || lt;
    for (let r = 0; r < i.length; r++) {
      const c = i[r];
      n[c] = Bo(
        a,
        u,
        c,
        d[c],
        e,
        !ot(d, c)
      );
    }
  }
  return o;
}
function Bo(e, t, n, l, a, i) {
  const o = e[n];
  if (o != null) {
    const s = ot(o, "default");
    if (s && l === void 0) {
      const u = o.default;
      if (o.type !== Function && !o.skipFactory && ze(u)) {
        const { propsDefaults: d } = a;
        if (n in d)
          l = d[n];
        else {
          const r = Pa(a);
          l = d[n] = u.call(
            null,
            t
          ), r();
        }
      } else
        l = u;
      a.ce && a.ce._setProp(n, l);
    }
    o[
      0
      /* shouldCast */
    ] && (i && !s ? l = !1 : o[
      1
      /* shouldCastTrue */
    ] && (l === "" || l === An(n)) && (l = !0));
  }
  return l;
}
const wv = /* @__PURE__ */ new WeakMap();
function Ed(e, t, n = !1) {
  const l = n ? wv : t.propsCache, a = l.get(e);
  if (a)
    return a;
  const i = e.props, o = {}, s = [];
  let u = !1;
  if (!ze(e)) {
    const r = (c) => {
      u = !0;
      const [v, m] = Ed(c, t, !0);
      At(o, v), m && s.push(...m);
    };
    !n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
  }
  if (!i && !u)
    return ft(e) && l.set(e, Al), Al;
  if (De(i))
    for (let r = 0; r < i.length; r++) {
      const c = Ht(i[r]);
      pr(c) && (o[c] = lt);
    }
  else if (i)
    for (const r in i) {
      const c = Ht(r);
      if (pr(c)) {
        const v = i[r], m = o[c] = De(v) || ze(v) ? { type: v } : At({}, v), p = m.type;
        let b = !1, w = !0;
        if (De(p))
          for (let k = 0; k < p.length; ++k) {
            const $ = p[k], x = ze($) && $.name;
            if (x === "Boolean") {
              b = !0;
              break;
            } else x === "String" && (w = !1);
          }
        else
          b = ze(p) && p.name === "Boolean";
        m[
          0
          /* shouldCast */
        ] = b, m[
          1
          /* shouldCastTrue */
        ] = w, (b || ot(m, "default")) && s.push(c);
      }
    }
  const d = [o, s];
  return ft(e) && l.set(e, d), d;
}
function pr(e) {
  return e[0] !== "$" && !ia(e);
}
const xs = (e) => e === "_" || e === "_ctx" || e === "$stable", $s = (e) => De(e) ? e.map(vn) : [vn(e)], Cv = (e, t, n) => {
  if (t._n)
    return t;
  const l = H((...a) => $s(t(...a)), n);
  return l._c = !1, l;
}, Od = (e, t, n) => {
  const l = e._ctx;
  for (const a in e) {
    if (xs(a)) continue;
    const i = e[a];
    if (ze(i))
      t[a] = Cv(a, i, l);
    else if (i != null) {
      const o = $s(i);
      t[a] = () => o;
    }
  }
}, Id = (e, t) => {
  const n = $s(t);
  e.slots.default = () => n;
}, Pd = (e, t, n) => {
  for (const l in t)
    (n || !xs(l)) && (e[l] = t[l]);
}, Sv = (e, t, n) => {
  const l = e.slots = Sd();
  if (e.vnode.shapeFlag & 32) {
    const a = t._;
    a ? (Pd(l, t, n), n && Au(l, "_", a, !0)) : Od(t, l);
  } else t && Id(e, t);
}, xv = (e, t, n) => {
  const { vnode: l, slots: a } = e;
  let i = !0, o = lt;
  if (l.shapeFlag & 32) {
    const s = t._;
    s ? n && s === 1 ? i = !1 : Pd(a, t, n) : (i = !t.$stable, Od(t, a)), o = t;
  } else t && (Id(e, t), o = { default: 1 });
  if (i)
    for (const s in a)
      !xs(s) && o[s] == null && delete a[s];
}, Lt = Lv;
function $v(e) {
  return Ev(e);
}
function Ev(e, t) {
  const n = qi();
  n.__VUE__ = !0;
  const {
    insert: l,
    remove: a,
    patchProp: i,
    createElement: o,
    createText: s,
    createComment: u,
    setText: d,
    setElementText: r,
    parentNode: c,
    nextSibling: v,
    setScopeId: m = mn,
    insertStaticContent: p
  } = e, b = (q, z, X, de = null, ae = null, oe = null, ke = void 0, ye = null, ge = !!z.dynamicChildren) => {
    if (q === z)
      return;
    q && !Zl(q, z) && (de = ce(q), Q(q, ae, oe, !0), q = null), z.patchFlag === -2 && (ge = !1, z.dynamicChildren = null);
    const { type: se, ref: Ve, shapeFlag: be } = z;
    switch (se) {
      case Ki:
        w(q, z, X, de);
        break;
      case hn:
        k(q, z, X, de);
        break;
      case Ga:
        q == null && $(z, X, de, ke);
        break;
      case J:
        ue(
          q,
          z,
          X,
          de,
          ae,
          oe,
          ke,
          ye,
          ge
        );
        break;
      default:
        be & 1 ? L(
          q,
          z,
          X,
          de,
          ae,
          oe,
          ke,
          ye,
          ge
        ) : be & 6 ? pe(
          q,
          z,
          X,
          de,
          ae,
          oe,
          ke,
          ye,
          ge
        ) : (be & 64 || be & 128) && se.process(
          q,
          z,
          X,
          de,
          ae,
          oe,
          ke,
          ye,
          ge,
          le
        );
    }
    Ve != null && ae ? da(Ve, q && q.ref, oe, z || q, !z) : Ve == null && q && q.ref != null && da(q.ref, null, oe, q, !0);
  }, w = (q, z, X, de) => {
    if (q == null)
      l(
        z.el = s(z.children),
        X,
        de
      );
    else {
      const ae = z.el = q.el;
      z.children !== q.children && d(ae, z.children);
    }
  }, k = (q, z, X, de) => {
    q == null ? l(
      z.el = u(z.children || ""),
      X,
      de
    ) : z.el = q.el;
  }, $ = (q, z, X, de) => {
    [q.el, q.anchor] = p(
      q.children,
      z,
      X,
      de,
      q.el,
      q.anchor
    );
  }, x = ({ el: q, anchor: z }, X, de) => {
    let ae;
    for (; q && q !== z; )
      ae = v(q), l(q, X, de), q = ae;
    l(z, X, de);
  }, C = ({ el: q, anchor: z }) => {
    let X;
    for (; q && q !== z; )
      X = v(q), a(q), q = X;
    a(z);
  }, L = (q, z, X, de, ae, oe, ke, ye, ge) => {
    z.type === "svg" ? ke = "svg" : z.type === "math" && (ke = "mathml"), q == null ? R(
      z,
      X,
      de,
      ae,
      oe,
      ke,
      ye,
      ge
    ) : B(
      q,
      z,
      ae,
      oe,
      ke,
      ye,
      ge
    );
  }, R = (q, z, X, de, ae, oe, ke, ye) => {
    let ge, se;
    const { props: Ve, shapeFlag: be, transition: Re, dirs: Pe } = q;
    if (ge = q.el = o(
      q.type,
      oe,
      Ve && Ve.is,
      Ve
    ), be & 8 ? r(ge, q.children) : be & 16 && M(
      q.children,
      ge,
      null,
      de,
      ae,
      vo(q, oe),
      ke,
      ye
    ), Pe && Zn(q, null, de, "created"), N(ge, q, q.scopeId, ke, de), Ve) {
      for (const me in Ve)
        me !== "value" && !ia(me) && i(ge, me, null, Ve[me], oe, de);
      "value" in Ve && i(ge, "value", null, Ve.value, oe), (se = Ve.onVnodeBeforeMount) && cn(se, de, q);
    }
    Pe && Zn(q, null, de, "beforeMount");
    const te = Ov(ae, Re);
    te && Re.beforeEnter(ge), l(ge, z, X), ((se = Ve && Ve.onVnodeMounted) || te || Pe) && Lt(() => {
      se && cn(se, de, q), te && Re.enter(ge), Pe && Zn(q, null, de, "mounted");
    }, ae);
  }, N = (q, z, X, de, ae) => {
    if (X && m(q, X), de)
      for (let oe = 0; oe < de.length; oe++)
        m(q, de[oe]);
    if (ae) {
      let oe = ae.subTree;
      if (z === oe || Dd(oe.type) && (oe.ssContent === z || oe.ssFallback === z)) {
        const ke = ae.vnode;
        N(
          q,
          ke,
          ke.scopeId,
          ke.slotScopeIds,
          ae.parent
        );
      }
    }
  }, M = (q, z, X, de, ae, oe, ke, ye, ge = 0) => {
    for (let se = ge; se < q.length; se++) {
      const Ve = q[se] = ye ? Mn(q[se]) : vn(q[se]);
      b(
        null,
        Ve,
        z,
        X,
        de,
        ae,
        oe,
        ke,
        ye
      );
    }
  }, B = (q, z, X, de, ae, oe, ke) => {
    const ye = z.el = q.el;
    let { patchFlag: ge, dynamicChildren: se, dirs: Ve } = z;
    ge |= q.patchFlag & 16;
    const be = q.props || lt, Re = z.props || lt;
    let Pe;
    if (X && Qn(X, !1), (Pe = Re.onVnodeBeforeUpdate) && cn(Pe, X, z, q), Ve && Zn(z, q, X, "beforeUpdate"), X && Qn(X, !0), (be.innerHTML && Re.innerHTML == null || be.textContent && Re.textContent == null) && r(ye, ""), se ? W(
      q.dynamicChildren,
      se,
      ye,
      X,
      de,
      vo(z, ae),
      oe
    ) : ke || P(
      q,
      z,
      ye,
      null,
      X,
      de,
      vo(z, ae),
      oe,
      !1
    ), ge > 0) {
      if (ge & 16)
        ie(ye, be, Re, X, ae);
      else if (ge & 2 && be.class !== Re.class && i(ye, "class", null, Re.class, ae), ge & 4 && i(ye, "style", be.style, Re.style, ae), ge & 8) {
        const te = z.dynamicProps;
        for (let me = 0; me < te.length; me++) {
          const re = te[me], Ae = be[re], Ie = Re[re];
          (Ie !== Ae || re === "value") && i(ye, re, Ae, Ie, ae, X);
        }
      }
      ge & 1 && q.children !== z.children && r(ye, z.children);
    } else !ke && se == null && ie(ye, be, Re, X, ae);
    ((Pe = Re.onVnodeUpdated) || Ve) && Lt(() => {
      Pe && cn(Pe, X, z, q), Ve && Zn(z, q, X, "updated");
    }, de);
  }, W = (q, z, X, de, ae, oe, ke) => {
    for (let ye = 0; ye < z.length; ye++) {
      const ge = q[ye], se = z[ye], Ve = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ge.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (ge.type === J || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Zl(ge, se) || // - In the case of a component, it could contain anything.
        ge.shapeFlag & 198) ? c(ge.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          X
        )
      );
      b(
        ge,
        se,
        Ve,
        null,
        de,
        ae,
        oe,
        ke,
        !0
      );
    }
  }, ie = (q, z, X, de, ae) => {
    if (z !== X) {
      if (z !== lt)
        for (const oe in z)
          !ia(oe) && !(oe in X) && i(
            q,
            oe,
            z[oe],
            null,
            ae,
            de
          );
      for (const oe in X) {
        if (ia(oe)) continue;
        const ke = X[oe], ye = z[oe];
        ke !== ye && oe !== "value" && i(q, oe, ye, ke, ae, de);
      }
      "value" in X && i(q, "value", z.value, X.value, ae);
    }
  }, ue = (q, z, X, de, ae, oe, ke, ye, ge) => {
    const se = z.el = q ? q.el : s(""), Ve = z.anchor = q ? q.anchor : s("");
    let { patchFlag: be, dynamicChildren: Re, slotScopeIds: Pe } = z;
    Pe && (ye = ye ? ye.concat(Pe) : Pe), q == null ? (l(se, X, de), l(Ve, X, de), M(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      z.children || [],
      X,
      Ve,
      ae,
      oe,
      ke,
      ye,
      ge
    )) : be > 0 && be & 64 && Re && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    q.dynamicChildren ? (W(
      q.dynamicChildren,
      Re,
      X,
      ae,
      oe,
      ke,
      ye
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (z.key != null || ae && z === ae.subTree) && Es(
      q,
      z,
      !0
      /* shallow */
    )) : P(
      q,
      z,
      X,
      Ve,
      ae,
      oe,
      ke,
      ye,
      ge
    );
  }, pe = (q, z, X, de, ae, oe, ke, ye, ge) => {
    z.slotScopeIds = ye, q == null ? z.shapeFlag & 512 ? ae.ctx.activate(
      z,
      X,
      de,
      ke,
      ge
    ) : Y(
      z,
      X,
      de,
      ae,
      oe,
      ke,
      ge
    ) : K(q, z, ge);
  }, Y = (q, z, X, de, ae, oe, ke) => {
    const ye = q.component = zv(
      q,
      de,
      ae
    );
    if (cd(q) && (ye.ctx.renderer = le), Hv(ye, !1, ke), ye.asyncDep) {
      if (ae && ae.registerDep(ye, ee, ke), !q.el) {
        const ge = ye.subTree = F(hn);
        k(null, ge, z, X), q.placeholder = ge.el;
      }
    } else
      ee(
        ye,
        q,
        z,
        X,
        ae,
        oe,
        ke
      );
  }, K = (q, z, X) => {
    const de = z.component = q.component;
    if (Dv(q, z, X))
      if (de.asyncDep && !de.asyncResolved) {
        j(de, z, X);
        return;
      } else
        de.next = z, de.update();
    else
      z.el = q.el, de.vnode = z;
  }, ee = (q, z, X, de, ae, oe, ke) => {
    const ye = () => {
      if (q.isMounted) {
        let { next: be, bu: Re, u: Pe, parent: te, vnode: me } = q;
        {
          const Ye = Ad(q);
          if (Ye) {
            be && (be.el = me.el, j(q, be, ke)), Ye.asyncDep.then(() => {
              q.isUnmounted || ye();
            });
            return;
          }
        }
        let re = be, Ae;
        Qn(q, !1), be ? (be.el = me.el, j(q, be, ke)) : be = me, Re && Ka(Re), (Ae = be.props && be.props.onVnodeBeforeUpdate) && cn(Ae, te, be, me), Qn(q, !0);
        const Ie = gr(q), je = q.subTree;
        q.subTree = Ie, b(
          je,
          Ie,
          // parent may have changed if it's in a teleport
          c(je.el),
          // anchor may have changed if it's in a fragment
          ce(je),
          q,
          ae,
          oe
        ), be.el = Ie.el, re === null && Nv(q, Ie.el), Pe && Lt(Pe, ae), (Ae = be.props && be.props.onVnodeUpdated) && Lt(
          () => cn(Ae, te, be, me),
          ae
        );
      } else {
        let be;
        const { el: Re, props: Pe } = z, { bm: te, m: me, parent: re, root: Ae, type: Ie } = q, je = Rl(z);
        Qn(q, !1), te && Ka(te), !je && (be = Pe && Pe.onVnodeBeforeMount) && cn(be, re, z), Qn(q, !0);
        {
          Ae.ce && // @ts-expect-error _def is private
          Ae.ce._def.shadowRoot !== !1 && Ae.ce._injectChildStyle(Ie);
          const Ye = q.subTree = gr(q);
          b(
            null,
            Ye,
            X,
            de,
            q,
            ae,
            oe
          ), z.el = Ye.el;
        }
        if (me && Lt(me, ae), !je && (be = Pe && Pe.onVnodeMounted)) {
          const Ye = z;
          Lt(
            () => cn(be, re, Ye),
            ae
          );
        }
        (z.shapeFlag & 256 || re && Rl(re.vnode) && re.vnode.shapeFlag & 256) && q.a && Lt(q.a, ae), q.isMounted = !0, z = X = de = null;
      }
    };
    q.scope.on();
    const ge = q.effect = new Du(ye);
    q.scope.off();
    const se = q.update = ge.run.bind(ge), Ve = q.job = ge.runIfDirty.bind(ge);
    Ve.i = q, Ve.id = q.uid, ge.scheduler = () => ks(Ve), Qn(q, !0), se();
  }, j = (q, z, X) => {
    z.component = q;
    const de = q.vnode.props;
    q.vnode = z, q.next = null, kv(q, z.props, de, X), xv(q, z.children, X), $n(), or(q), En();
  }, P = (q, z, X, de, ae, oe, ke, ye, ge = !1) => {
    const se = q && q.children, Ve = q ? q.shapeFlag : 0, be = z.children, { patchFlag: Re, shapeFlag: Pe } = z;
    if (Re > 0) {
      if (Re & 128) {
        E(
          se,
          be,
          X,
          de,
          ae,
          oe,
          ke,
          ye,
          ge
        );
        return;
      } else if (Re & 256) {
        V(
          se,
          be,
          X,
          de,
          ae,
          oe,
          ke,
          ye,
          ge
        );
        return;
      }
    }
    Pe & 8 ? (Ve & 16 && We(se, ae, oe), be !== se && r(X, be)) : Ve & 16 ? Pe & 16 ? E(
      se,
      be,
      X,
      de,
      ae,
      oe,
      ke,
      ye,
      ge
    ) : We(se, ae, oe, !0) : (Ve & 8 && r(X, ""), Pe & 16 && M(
      be,
      X,
      de,
      ae,
      oe,
      ke,
      ye,
      ge
    ));
  }, V = (q, z, X, de, ae, oe, ke, ye, ge) => {
    q = q || Al, z = z || Al;
    const se = q.length, Ve = z.length, be = Math.min(se, Ve);
    let Re;
    for (Re = 0; Re < be; Re++) {
      const Pe = z[Re] = ge ? Mn(z[Re]) : vn(z[Re]);
      b(
        q[Re],
        Pe,
        X,
        null,
        ae,
        oe,
        ke,
        ye,
        ge
      );
    }
    se > Ve ? We(
      q,
      ae,
      oe,
      !0,
      !1,
      be
    ) : M(
      z,
      X,
      de,
      ae,
      oe,
      ke,
      ye,
      ge,
      be
    );
  }, E = (q, z, X, de, ae, oe, ke, ye, ge) => {
    let se = 0;
    const Ve = z.length;
    let be = q.length - 1, Re = Ve - 1;
    for (; se <= be && se <= Re; ) {
      const Pe = q[se], te = z[se] = ge ? Mn(z[se]) : vn(z[se]);
      if (Zl(Pe, te))
        b(
          Pe,
          te,
          X,
          null,
          ae,
          oe,
          ke,
          ye,
          ge
        );
      else
        break;
      se++;
    }
    for (; se <= be && se <= Re; ) {
      const Pe = q[be], te = z[Re] = ge ? Mn(z[Re]) : vn(z[Re]);
      if (Zl(Pe, te))
        b(
          Pe,
          te,
          X,
          null,
          ae,
          oe,
          ke,
          ye,
          ge
        );
      else
        break;
      be--, Re--;
    }
    if (se > be) {
      if (se <= Re) {
        const Pe = Re + 1, te = Pe < Ve ? z[Pe].el : de;
        for (; se <= Re; )
          b(
            null,
            z[se] = ge ? Mn(z[se]) : vn(z[se]),
            X,
            te,
            ae,
            oe,
            ke,
            ye,
            ge
          ), se++;
      }
    } else if (se > Re)
      for (; se <= be; )
        Q(q[se], ae, oe, !0), se++;
    else {
      const Pe = se, te = se, me = /* @__PURE__ */ new Map();
      for (se = te; se <= Re; se++) {
        const Fe = z[se] = ge ? Mn(z[se]) : vn(z[se]);
        Fe.key != null && me.set(Fe.key, se);
      }
      let re, Ae = 0;
      const Ie = Re - te + 1;
      let je = !1, Ye = 0;
      const ct = new Array(Ie);
      for (se = 0; se < Ie; se++) ct[se] = 0;
      for (se = Pe; se <= be; se++) {
        const Fe = q[se];
        if (Ae >= Ie) {
          Q(Fe, ae, oe, !0);
          continue;
        }
        let ne;
        if (Fe.key != null)
          ne = me.get(Fe.key);
        else
          for (re = te; re <= Re; re++)
            if (ct[re - te] === 0 && Zl(Fe, z[re])) {
              ne = re;
              break;
            }
        ne === void 0 ? Q(Fe, ae, oe, !0) : (ct[ne - te] = se + 1, ne >= Ye ? Ye = ne : je = !0, b(
          Fe,
          z[ne],
          X,
          null,
          ae,
          oe,
          ke,
          ye,
          ge
        ), Ae++);
      }
      const Ct = je ? Iv(ct) : Al;
      for (re = Ct.length - 1, se = Ie - 1; se >= 0; se--) {
        const Fe = te + se, ne = z[Fe], T = z[Fe + 1], O = Fe + 1 < Ve ? (
          // #13559, fallback to el placeholder for unresolved async component
          T.el || T.placeholder
        ) : de;
        ct[se] === 0 ? b(
          null,
          ne,
          X,
          O,
          ae,
          oe,
          ke,
          ye,
          ge
        ) : je && (re < 0 || se !== Ct[re] ? I(ne, X, O, 2) : re--);
      }
    }
  }, I = (q, z, X, de, ae = null) => {
    const { el: oe, type: ke, transition: ye, children: ge, shapeFlag: se } = q;
    if (se & 6) {
      I(q.component.subTree, z, X, de);
      return;
    }
    if (se & 128) {
      q.suspense.move(z, X, de);
      return;
    }
    if (se & 64) {
      ke.move(q, z, X, le);
      return;
    }
    if (ke === J) {
      l(oe, z, X);
      for (let be = 0; be < ge.length; be++)
        I(ge[be], z, X, de);
      l(q.anchor, z, X);
      return;
    }
    if (ke === Ga) {
      x(q, z, X);
      return;
    }
    if (de !== 2 && se & 1 && ye)
      if (de === 0)
        ye.beforeEnter(oe), l(oe, z, X), Lt(() => ye.enter(oe), ae);
      else {
        const { leave: be, delayLeave: Re, afterLeave: Pe } = ye, te = () => {
          q.ctx.isUnmounted ? a(oe) : l(oe, z, X);
        }, me = () => {
          oe._isLeaving && oe[nv](
            !0
            /* cancelled */
          ), be(oe, () => {
            te(), Pe && Pe();
          });
        };
        Re ? Re(oe, te, me) : me();
      }
    else
      l(oe, z, X);
  }, Q = (q, z, X, de = !1, ae = !1) => {
    const {
      type: oe,
      props: ke,
      ref: ye,
      children: ge,
      dynamicChildren: se,
      shapeFlag: Ve,
      patchFlag: be,
      dirs: Re,
      cacheIndex: Pe
    } = q;
    if (be === -2 && (ae = !1), ye != null && ($n(), da(ye, null, X, q, !0), En()), Pe != null && (z.renderCache[Pe] = void 0), Ve & 256) {
      z.ctx.deactivate(q);
      return;
    }
    const te = Ve & 1 && Re, me = !Rl(q);
    let re;
    if (me && (re = ke && ke.onVnodeBeforeUnmount) && cn(re, z, q), Ve & 6)
      $e(q.component, X, de);
    else {
      if (Ve & 128) {
        q.suspense.unmount(X, de);
        return;
      }
      te && Zn(q, null, z, "beforeUnmount"), Ve & 64 ? q.type.remove(
        q,
        z,
        X,
        le,
        de
      ) : se && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !se.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (oe !== J || be > 0 && be & 64) ? We(
        se,
        z,
        X,
        !1,
        !0
      ) : (oe === J && be & 384 || !ae && Ve & 16) && We(ge, z, X), de && Ne(q);
    }
    (me && (re = ke && ke.onVnodeUnmounted) || te) && Lt(() => {
      re && cn(re, z, q), te && Zn(q, null, z, "unmounted");
    }, X);
  }, Ne = (q) => {
    const { type: z, el: X, anchor: de, transition: ae } = q;
    if (z === J) {
      Me(X, de);
      return;
    }
    if (z === Ga) {
      C(q);
      return;
    }
    const oe = () => {
      a(X), ae && !ae.persisted && ae.afterLeave && ae.afterLeave();
    };
    if (q.shapeFlag & 1 && ae && !ae.persisted) {
      const { leave: ke, delayLeave: ye } = ae, ge = () => ke(X, oe);
      ye ? ye(q.el, oe, ge) : ge();
    } else
      oe();
  }, Me = (q, z) => {
    let X;
    for (; q !== z; )
      X = v(q), a(q), q = X;
    a(z);
  }, $e = (q, z, X) => {
    const { bum: de, scope: ae, job: oe, subTree: ke, um: ye, m: ge, a: se } = q;
    hr(ge), hr(se), de && Ka(de), ae.stop(), oe && (oe.flags |= 8, Q(ke, q, z, X)), ye && Lt(ye, z), Lt(() => {
      q.isUnmounted = !0;
    }, z);
  }, We = (q, z, X, de = !1, ae = !1, oe = 0) => {
    for (let ke = oe; ke < q.length; ke++)
      Q(q[ke], z, X, de, ae);
  }, ce = (q) => {
    if (q.shapeFlag & 6)
      return ce(q.component.subTree);
    if (q.shapeFlag & 128)
      return q.suspense.next();
    const z = v(q.anchor || q.el), X = z && z[sd];
    return X ? v(X) : z;
  };
  let Ke = !1;
  const he = (q, z, X) => {
    q == null ? z._vnode && Q(z._vnode, null, null, !0) : b(
      z._vnode || null,
      q,
      z,
      null,
      null,
      null,
      X
    ), z._vnode = q, Ke || (Ke = !0, or(), ad(), Ke = !1);
  }, le = {
    p: b,
    um: Q,
    m: I,
    r: Ne,
    mt: Y,
    mc: M,
    pc: P,
    pbc: W,
    n: ce,
    o: e
  };
  return {
    render: he,
    hydrate: void 0,
    createApp: yv(he)
  };
}
function vo({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Qn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ov(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Es(e, t, n = !1) {
  const l = e.children, a = t.children;
  if (De(l) && De(a))
    for (let i = 0; i < l.length; i++) {
      const o = l[i];
      let s = a[i];
      s.shapeFlag & 1 && !s.dynamicChildren && ((s.patchFlag <= 0 || s.patchFlag === 32) && (s = a[i] = Mn(a[i]), s.el = o.el), !n && s.patchFlag !== -2 && Es(o, s)), s.type === Ki && // avoid cached text nodes retaining detached dom nodes
      s.patchFlag !== -1 && (s.el = o.el), s.type === hn && !s.el && (s.el = o.el);
    }
}
function Iv(e) {
  const t = e.slice(), n = [0];
  let l, a, i, o, s;
  const u = e.length;
  for (l = 0; l < u; l++) {
    const d = e[l];
    if (d !== 0) {
      if (a = n[n.length - 1], e[a] < d) {
        t[l] = a, n.push(l);
        continue;
      }
      for (i = 0, o = n.length - 1; i < o; )
        s = i + o >> 1, e[n[s]] < d ? i = s + 1 : o = s;
      d < e[n[i]] && (i > 0 && (t[l] = n[i - 1]), n[i] = l);
    }
  }
  for (i = n.length, o = n[i - 1]; i-- > 0; )
    n[i] = o, o = t[o];
  return n;
}
function Ad(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Ad(t);
}
function hr(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Pv = Symbol.for("v-scx"), Av = () => Ln(Pv);
function On(e, t) {
  return Ia(e, null, t);
}
function Td(e, t) {
  return Ia(
    e,
    null,
    { flush: "post" }
  );
}
function Vd(e, t) {
  return Ia(
    e,
    null,
    { flush: "sync" }
  );
}
function Ce(e, t, n) {
  return Ia(e, t, n);
}
function Ia(e, t, n = lt) {
  const { immediate: l, deep: a, flush: i, once: o } = n, s = At({}, n), u = t && l || !t && i !== "post";
  let d;
  if (ka) {
    if (i === "sync") {
      const m = Av();
      d = m.__watcherHandles || (m.__watcherHandles = []);
    } else if (!u) {
      const m = () => {
      };
      return m.stop = mn, m.resume = mn, m.pause = mn, m;
    }
  }
  const r = Mt;
  s.call = (m, p, b) => pn(m, r, p, b);
  let c = !1;
  i === "post" ? s.scheduler = (m) => {
    Lt(m, r && r.suspense);
  } : i !== "sync" && (c = !0, s.scheduler = (m, p) => {
    p ? m() : ks(m);
  }), s.augmentJob = (m) => {
    t && (m.flags |= 4), c && (m.flags |= 2, r && (m.id = r.uid, m.i = r));
  };
  const v = Yf(e, t, s);
  return ka && (d ? d.push(v) : u && v()), v;
}
function Tv(e, t, n) {
  const l = this.proxy, a = gt(e) ? e.includes(".") ? Rd(l, e) : () => l[e] : e.bind(l, l);
  let i;
  ze(t) ? i = t : (i = t.handler, n = t);
  const o = Pa(this), s = Ia(a, i.bind(l), n);
  return o(), s;
}
function Rd(e, t) {
  const n = t.split(".");
  return () => {
    let l = e;
    for (let a = 0; a < n.length && l; a++)
      l = l[n[a]];
    return l;
  };
}
function bt(e, t, n = lt) {
  const l = Et(), a = Ht(t), i = An(t), o = qd(e, a), s = ed((u, d) => {
    let r, c = lt, v;
    return Vd(() => {
      const m = e[a];
      Ut(r, m) && (r = m, d());
    }), {
      get() {
        return u(), n.get ? n.get(r) : r;
      },
      set(m) {
        const p = n.set ? n.set(m) : m;
        if (!Ut(p, r) && !(c !== lt && Ut(m, c)))
          return;
        const b = l.vnode.props;
        b && // check if parent has passed v-model
        (t in b || a in b || i in b) && (`onUpdate:${t}` in b || `onUpdate:${a}` in b || `onUpdate:${i}` in b) || (r = m, d()), l.emit(`update:${t}`, p), Ut(m, p) && Ut(m, c) && !Ut(p, v) && d(), c = m, v = p;
      }
    };
  });
  return s[Symbol.iterator] = () => {
    let u = 0;
    return {
      next() {
        return u < 2 ? { value: u++ ? o || lt : s, done: !1 } : { done: !0 };
      }
    };
  }, s;
}
const qd = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ht(t)}Modifiers`] || e[`${An(t)}Modifiers`];
function Vv(e, t, ...n) {
  if (e.isUnmounted) return;
  const l = e.vnode.props || lt;
  let a = n;
  const i = t.startsWith("update:"), o = i && qd(l, t.slice(7));
  o && (o.trim && (a = n.map((r) => gt(r) ? r.trim() : r)), o.number && (a = n.map(ai)));
  let s, u = l[s = oa(t)] || // also try camelCase event handler (#2249)
  l[s = oa(Ht(t))];
  !u && i && (u = l[s = oa(An(t))]), u && pn(
    u,
    e,
    6,
    a
  );
  const d = l[s + "Once"];
  if (d) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[s])
      return;
    e.emitted[s] = !0, pn(
      d,
      e,
      6,
      a
    );
  }
}
const Rv = /* @__PURE__ */ new WeakMap();
function Md(e, t, n = !1) {
  const l = n ? Rv : t.emitsCache, a = l.get(e);
  if (a !== void 0)
    return a;
  const i = e.emits;
  let o = {}, s = !1;
  if (!ze(e)) {
    const u = (d) => {
      const r = Md(d, t, !0);
      r && (s = !0, At(o, r));
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  return !i && !s ? (ft(e) && l.set(e, null), null) : (De(i) ? i.forEach((u) => o[u] = null) : At(o, i), ft(e) && l.set(e, o), o);
}
function Wi(e, t) {
  return !e || !Ti(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), ot(e, t[0].toLowerCase() + t.slice(1)) || ot(e, An(t)) || ot(e, t));
}
function gr(e) {
  const {
    type: t,
    vnode: n,
    proxy: l,
    withProxy: a,
    propsOptions: [i],
    slots: o,
    attrs: s,
    emit: u,
    render: d,
    renderCache: r,
    props: c,
    data: v,
    setupState: m,
    ctx: p,
    inheritAttrs: b
  } = e, w = ui(e);
  let k, $;
  try {
    if (n.shapeFlag & 4) {
      const C = a || l, L = C;
      k = vn(
        d.call(
          L,
          C,
          r,
          c,
          m,
          v,
          p
        )
      ), $ = s;
    } else {
      const C = t;
      k = vn(
        C.length > 1 ? C(
          c,
          { attrs: s, slots: o, emit: u }
        ) : C(
          c,
          null
        )
      ), $ = t.props ? s : qv(s);
    }
  } catch (C) {
    fa.length = 0, Fi(C, e, 1), k = F(hn);
  }
  let x = k;
  if ($ && b !== !1) {
    const C = Object.keys($), { shapeFlag: L } = x;
    C.length && L & 7 && (i && C.some(fs) && ($ = Mv(
      $,
      i
    )), x = ul(x, $, !1, !0));
  }
  return n.dirs && (x = ul(x, null, !1, !0), x.dirs = x.dirs ? x.dirs.concat(n.dirs) : n.dirs), n.transition && ws(x, n.transition), k = x, ui(w), k;
}
const qv = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Ti(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Mv = (e, t) => {
  const n = {};
  for (const l in e)
    (!fs(l) || !(l.slice(9) in t)) && (n[l] = e[l]);
  return n;
};
function Dv(e, t, n) {
  const { props: l, children: a, component: i } = e, { props: o, children: s, patchFlag: u } = t, d = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && u >= 0) {
    if (u & 1024)
      return !0;
    if (u & 16)
      return l ? yr(l, o, d) : !!o;
    if (u & 8) {
      const r = t.dynamicProps;
      for (let c = 0; c < r.length; c++) {
        const v = r[c];
        if (o[v] !== l[v] && !Wi(d, v))
          return !0;
      }
    }
  } else
    return (a || s) && (!s || !s.$stable) ? !0 : l === o ? !1 : l ? o ? yr(l, o, d) : !0 : !!o;
  return !1;
}
function yr(e, t, n) {
  const l = Object.keys(t);
  if (l.length !== Object.keys(e).length)
    return !0;
  for (let a = 0; a < l.length; a++) {
    const i = l[a];
    if (t[i] !== e[i] && !Wi(n, i))
      return !0;
  }
  return !1;
}
function Nv({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const l = t.subTree;
    if (l.suspense && l.suspense.activeBranch === e && (l.el = e.el), l === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Dd = (e) => e.__isSuspense;
function Lv(e, t) {
  t && t.pendingBranch ? De(e) ? t.effects.push(...e) : t.effects.push(e) : Qf(e);
}
const J = Symbol.for("v-fgt"), Ki = Symbol.for("v-txt"), hn = Symbol.for("v-cmt"), Ga = Symbol.for("v-stc"), fa = [];
let jt = null;
function f(e = !1) {
  fa.push(jt = e ? null : []);
}
function Fv() {
  fa.pop(), jt = fa[fa.length - 1] || null;
}
let Dl = 1;
function fi(e, t = !1) {
  Dl += e, e < 0 && jt && t && (jt.hasOnce = !0);
}
function Nd(e) {
  return e.dynamicChildren = Dl > 0 ? jt || Al : null, Fv(), Dl > 0 && jt && jt.push(e), e;
}
function y(e, t, n, l, a, i) {
  return Nd(
    g(
      e,
      t,
      n,
      l,
      a,
      i,
      !0
    )
  );
}
function _(e, t, n, l, a) {
  return Nd(
    F(
      e,
      t,
      n,
      l,
      a,
      !0
    )
  );
}
function ba(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Zl(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Ld = ({ key: e }) => e ?? null, Ja = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? gt(e) || wt(e) || ze(e) ? { i: Pt, r: e, k: t, f: !!n } : e : null);
function g(e, t = null, n = null, l = 0, a = null, i = e === J ? 0 : 1, o = !1, s = !1) {
  const u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Ld(t),
    ref: t && Ja(t),
    scopeId: od,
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
    shapeFlag: i,
    patchFlag: l,
    dynamicProps: a,
    dynamicChildren: null,
    appContext: null,
    ctx: Pt
  };
  return s ? (Os(u, n), i & 128 && e.normalize(u)) : n && (u.shapeFlag |= gt(n) ? 8 : 16), Dl > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  jt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (u.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  u.patchFlag !== 32 && jt.push(u), u;
}
const F = Uv;
function Uv(e, t = null, n = null, l = 0, a = null, i = !1) {
  if ((!e || e === hd) && (e = hn), ba(e)) {
    const s = ul(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Os(s, n), Dl > 0 && !i && jt && (s.shapeFlag & 6 ? jt[jt.indexOf(e)] = s : jt.push(s)), s.patchFlag = -2, s;
  }
  if (Gv(e) && (e = e.__vccOpts), t) {
    t = Yn(t);
    let { class: s, style: u } = t;
    s && !gt(s) && (t.class = rt(s)), ft(u) && (bs(u) && !De(u) && (u = At({}, u)), t.style = on(u));
  }
  const o = gt(e) ? 1 : Dd(e) ? 128 : ev(e) ? 64 : ft(e) ? 4 : ze(e) ? 2 : 0;
  return g(
    e,
    t,
    n,
    l,
    a,
    o,
    i,
    !0
  );
}
function Yn(e) {
  return e ? bs(e) || xd(e) ? At({}, e) : e : null;
}
function ul(e, t, n = !1, l = !1) {
  const { props: a, ref: i, patchFlag: o, children: s, transition: u } = e, d = t ? He(a || {}, t) : a, r = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && Ld(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? De(i) ? i.concat(Ja(t)) : [i, Ja(t)] : Ja(t)
    ) : i,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: s,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== J ? o === -1 ? 16 : o | 16 : o,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: u,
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
  return u && l && ws(
    r,
    u.clone(r)
  ), r;
}
function G(e = " ", t = 0) {
  return F(Ki, null, e, t);
}
function Fd(e, t) {
  const n = F(Ga, null, e);
  return n.staticCount = t, n;
}
function D(e = "", t = !1) {
  return t ? (f(), _(hn, null, e)) : F(hn, null, e);
}
function vn(e) {
  return e == null || typeof e == "boolean" ? F(hn) : De(e) ? F(
    J,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : ba(e) ? Mn(e) : F(Ki, null, String(e));
}
function Mn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : ul(e);
}
function Os(e, t) {
  let n = 0;
  const { shapeFlag: l } = e;
  if (t == null)
    t = null;
  else if (De(t))
    n = 16;
  else if (typeof t == "object")
    if (l & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), Os(e, a()), a._c && (a._d = !0));
      return;
    } else {
      n = 32;
      const a = t._;
      !a && !xd(t) ? t._ctx = Pt : a === 3 && Pt && (Pt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else ze(t) ? (t = { default: t, _ctx: Pt }, n = 32) : (t = String(t), l & 64 ? (n = 16, t = [G(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function He(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const l = e[n];
    for (const a in l)
      if (a === "class")
        t.class !== l.class && (t.class = rt([t.class, l.class]));
      else if (a === "style")
        t.style = on([t.style, l.style]);
      else if (Ti(a)) {
        const i = t[a], o = l[a];
        o && i !== o && !(De(i) && i.includes(o)) && (t[a] = i ? [].concat(i, o) : o);
      } else a !== "" && (t[a] = l[a]);
  }
  return t;
}
function cn(e, t, n, l = null) {
  pn(e, t, 7, [
    n,
    l
  ]);
}
const Bv = wd();
let jv = 0;
function zv(e, t, n) {
  const l = e.type, a = (t ? t.appContext : e.appContext) || Bv, i = {
    uid: jv++,
    vnode: e,
    type: l,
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
    scope: new qu(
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
    propsOptions: Ed(l, a),
    emitsOptions: Md(l, a),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: lt,
    // inheritAttrs
    inheritAttrs: l.inheritAttrs,
    // state
    ctx: lt,
    data: lt,
    props: lt,
    attrs: lt,
    slots: lt,
    refs: lt,
    setupState: lt,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Vv.bind(null, i), e.ce && e.ce(i), i;
}
let Mt = null;
const Et = () => Mt || Pt;
let vi, jo;
{
  const e = qi(), t = (n, l) => {
    let a;
    return (a = e[n]) || (a = e[n] = []), a.push(l), (i) => {
      a.length > 1 ? a.forEach((o) => o(i)) : a[0](i);
    };
  };
  vi = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Mt = n
  ), jo = t(
    "__VUE_SSR_SETTERS__",
    (n) => ka = n
  );
}
const Pa = (e) => {
  const t = Mt;
  return vi(e), e.scope.on(), () => {
    e.scope.off(), vi(t);
  };
}, br = () => {
  Mt && Mt.scope.off(), vi(null);
};
function Ud(e) {
  return e.vnode.shapeFlag & 4;
}
let ka = !1;
function Hv(e, t = !1, n = !1) {
  t && jo(t);
  const { props: l, children: a } = e.vnode, i = Ud(e);
  bv(e, l, i, t), Sv(e, a, n || t);
  const o = i ? Wv(e, t) : void 0;
  return t && jo(!1), o;
}
function Wv(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, uv);
  const { setup: l } = n;
  if (l) {
    $n();
    const a = e.setupContext = l.length > 1 ? jd(e) : null, i = Pa(e), o = Ea(
      l,
      e,
      0,
      [
        e.props,
        a
      ]
    ), s = Ou(o);
    if (En(), i(), (s || e.sp) && !Rl(e) && dd(e), s) {
      if (o.then(br, br), t)
        return o.then((u) => {
          kr(e, u);
        }).catch((u) => {
          Fi(u, e, 0);
        });
      e.asyncDep = o;
    } else
      kr(e, o);
  } else
    Bd(e);
}
function kr(e, t, n) {
  ze(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ft(t) && (e.setupState = Qu(t)), Bd(e);
}
function Bd(e, t, n) {
  const l = e.type;
  e.render || (e.render = l.render || mn);
  {
    const a = Pa(e);
    $n();
    try {
      fv(e);
    } finally {
      En(), a();
    }
  }
}
const Kv = {
  get(e, t) {
    return Rt(e, "get", ""), e[t];
  }
};
function jd(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Kv),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function _i(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Qu(Do(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in ca)
        return ca[n](e);
    },
    has(t, n) {
      return n in t || n in ca;
    }
  })) : e.proxy;
}
function _v(e, t = !0) {
  return ze(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Gv(e) {
  return ze(e) && "__vccOpts" in e;
}
const U = (e, t) => Gf(e, t, ka);
function we(e, t, n) {
  try {
    fi(-1);
    const l = arguments.length;
    return l === 2 ? ft(t) && !De(t) ? ba(t) ? F(e, null, [t]) : F(e, t) : F(e, null, t) : (l > 3 ? n = Array.prototype.slice.call(arguments, 2) : l === 3 && ba(n) && (n = [n]), F(e, t, n));
  } finally {
    fi(1);
  }
}
function Is(e, t, n, l) {
  const a = n[l];
  if (a && Jv(a, e))
    return a;
  const i = t();
  return i.memo = e.slice(), i.cacheIndex = l, n[l] = i;
}
function Jv(e, t) {
  const n = e.memo;
  if (n.length != t.length)
    return !1;
  for (let l = 0; l < n.length; l++)
    if (Ut(n[l], t[l]))
      return !1;
  return Dl > 0 && jt && jt.push(e), !0;
}
const Yv = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let zo;
const wr = typeof window < "u" && window.trustedTypes;
if (wr)
  try {
    zo = /* @__PURE__ */ wr.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const zd = zo ? (e) => zo.createHTML(e) : (e) => e, Xv = "http://www.w3.org/2000/svg", Zv = "http://www.w3.org/1998/Math/MathML", kn = typeof document < "u" ? document : null, Cr = kn && /* @__PURE__ */ kn.createElement("template"), Qv = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, l) => {
    const a = t === "svg" ? kn.createElementNS(Xv, e) : t === "mathml" ? kn.createElementNS(Zv, e) : n ? kn.createElement(e, { is: n }) : kn.createElement(e);
    return e === "select" && l && l.multiple != null && a.setAttribute("multiple", l.multiple), a;
  },
  createText: (e) => kn.createTextNode(e),
  createComment: (e) => kn.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => kn.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, l, a, i) {
    const o = n ? n.previousSibling : t.lastChild;
    if (a && (a === i || a.nextSibling))
      for (; t.insertBefore(a.cloneNode(!0), n), !(a === i || !(a = a.nextSibling)); )
        ;
    else {
      Cr.innerHTML = zd(
        l === "svg" ? `<svg>${e}</svg>` : l === "mathml" ? `<math>${e}</math>` : e
      );
      const s = Cr.content;
      if (l === "svg" || l === "mathml") {
        const u = s.firstChild;
        for (; u.firstChild; )
          s.appendChild(u.firstChild);
        s.removeChild(u);
      }
      t.insertBefore(s, n);
    }
    return [
      // first
      o ? o.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, em = Symbol("_vtc");
function tm(e, t, n) {
  const l = e[em];
  l && (t = (t ? [t, ...l] : [...l]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const mi = Symbol("_vod"), Hd = Symbol("_vsh"), qt = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[mi] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Ql(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: l }) {
    !t != !n && (l ? t ? (l.beforeEnter(e), Ql(e, !0), l.enter(e)) : l.leave(e, () => {
      Ql(e, !1);
    }) : Ql(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Ql(e, t);
  }
};
function Ql(e, t) {
  e.style.display = t ? e[mi] : "none", e[Hd] = !t;
}
const nm = Symbol(""), lm = /(?:^|;)\s*display\s*:/;
function am(e, t, n) {
  const l = e.style, a = gt(n);
  let i = !1;
  if (n && !a) {
    if (t)
      if (gt(t))
        for (const o of t.split(";")) {
          const s = o.slice(0, o.indexOf(":")).trim();
          n[s] == null && Ya(l, s, "");
        }
      else
        for (const o in t)
          n[o] == null && Ya(l, o, "");
    for (const o in n)
      o === "display" && (i = !0), Ya(l, o, n[o]);
  } else if (a) {
    if (t !== n) {
      const o = l[nm];
      o && (n += ";" + o), l.cssText = n, i = lm.test(n);
    }
  } else t && e.removeAttribute("style");
  mi in e && (e[mi] = i ? l.display : "", e[Hd] && (l.display = "none"));
}
const Sr = /\s*!important$/;
function Ya(e, t, n) {
  if (De(n))
    n.forEach((l) => Ya(e, t, l));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const l = im(e, t);
    Sr.test(n) ? e.setProperty(
      An(l),
      n.replace(Sr, ""),
      "important"
    ) : e[l] = n;
  }
}
const xr = ["Webkit", "Moz", "ms"], mo = {};
function im(e, t) {
  const n = mo[t];
  if (n)
    return n;
  let l = Ht(t);
  if (l !== "filter" && l in e)
    return mo[t] = l;
  l = Ri(l);
  for (let a = 0; a < xr.length; a++) {
    const i = xr[a] + l;
    if (i in e)
      return mo[t] = i;
  }
  return t;
}
const $r = "http://www.w3.org/1999/xlink";
function Er(e, t, n, l, a, i = yf(t)) {
  l && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS($r, t.slice(6, t.length)) : e.setAttributeNS($r, t, n) : n == null || i && !Tu(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : rn(n) ? String(n) : n
  );
}
function Or(e, t, n, l, a) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? zd(n) : n);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const s = i === "OPTION" ? e.getAttribute("value") || "" : e.value, u = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (s !== u || !("_value" in e)) && (e.value = u), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let o = !1;
  if (n === "" || n == null) {
    const s = typeof e[t];
    s === "boolean" ? n = Tu(n) : n == null && s === "string" ? (n = "", o = !0) : s === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(a || t);
}
function Sn(e, t, n, l) {
  e.addEventListener(t, n, l);
}
function om(e, t, n, l) {
  e.removeEventListener(t, n, l);
}
const Ir = Symbol("_vei");
function sm(e, t, n, l, a = null) {
  const i = e[Ir] || (e[Ir] = {}), o = i[t];
  if (l && o)
    o.value = l;
  else {
    const [s, u] = rm(t);
    if (l) {
      const d = i[t] = cm(
        l,
        a
      );
      Sn(e, s, d, u);
    } else o && (om(e, s, o, u), i[t] = void 0);
  }
}
const Pr = /(?:Once|Passive|Capture)$/;
function rm(e) {
  let t;
  if (Pr.test(e)) {
    t = {};
    let l;
    for (; l = e.match(Pr); )
      e = e.slice(0, e.length - l[0].length), t[l[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : An(e.slice(2)), t];
}
let po = 0;
const um = /* @__PURE__ */ Promise.resolve(), dm = () => po || (um.then(() => po = 0), po = Date.now());
function cm(e, t) {
  const n = (l) => {
    if (!l._vts)
      l._vts = Date.now();
    else if (l._vts <= n.attached)
      return;
    pn(
      fm(l, n.value),
      t,
      5,
      [l]
    );
  };
  return n.value = e, n.attached = dm(), n;
}
function fm(e, t) {
  if (De(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (l) => (a) => !a._stopped && l && l(a)
    );
  } else
    return t;
}
const Ar = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, vm = (e, t, n, l, a, i) => {
  const o = a === "svg";
  t === "class" ? tm(e, l, o) : t === "style" ? am(e, n, l) : Ti(t) ? fs(t) || sm(e, t, n, l, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : mm(e, t, l, o)) ? (Or(e, t, l), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Er(e, t, l, o, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !gt(l)) ? Or(e, Ht(t), l, i, t) : (t === "true-value" ? e._trueValue = l : t === "false-value" && (e._falseValue = l), Er(e, t, l, o));
};
function mm(e, t, n, l) {
  if (l)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Ar(t) && ze(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return Ar(t) && gt(n) ? !1 : t in e;
}
const Kn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return De(t) ? (n) => Ka(t, n) : t;
};
function pm(e) {
  e.target.composing = !0;
}
function Tr(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const en = Symbol("_assign"), Ze = {
  created(e, { modifiers: { lazy: t, trim: n, number: l } }, a) {
    e[en] = Kn(a);
    const i = l || a.props && a.props.type === "number";
    Sn(e, t ? "change" : "input", (o) => {
      if (o.target.composing) return;
      let s = e.value;
      n && (s = s.trim()), i && (s = ai(s)), e[en](s);
    }), n && Sn(e, "change", () => {
      e.value = e.value.trim();
    }), t || (Sn(e, "compositionstart", pm), Sn(e, "compositionend", Tr), Sn(e, "change", Tr));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: l, trim: a, number: i } }, o) {
    if (e[en] = Kn(o), e.composing) return;
    const s = (i || e.type === "number") && !/^0\d/.test(e.value) ? ai(e.value) : e.value, u = t ?? "";
    s !== u && (document.activeElement === e && e.type !== "range" && (l && t === n || a && e.value.trim() === u) || (e.value = u));
  }
}, pi = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[en] = Kn(n), Sn(e, "change", () => {
      const l = e._modelValue, a = Nl(e), i = e.checked, o = e[en];
      if (De(l)) {
        const s = ps(l, a), u = s !== -1;
        if (i && !u)
          o(l.concat(a));
        else if (!i && u) {
          const d = [...l];
          d.splice(s, 1), o(d);
        }
      } else if (zl(l)) {
        const s = new Set(l);
        i ? s.add(a) : s.delete(a), o(s);
      } else
        o(Kd(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Vr,
  beforeUpdate(e, t, n) {
    e[en] = Kn(n), Vr(e, t, n);
  }
};
function Vr(e, { value: t, oldValue: n }, l) {
  e._modelValue = t;
  let a;
  if (De(t))
    a = ps(t, l.props.value) > -1;
  else if (zl(t))
    a = t.has(l.props.value);
  else {
    if (t === n) return;
    a = sl(t, Kd(e, !0));
  }
  e.checked !== a && (e.checked = a);
}
const Wd = {
  created(e, { value: t }, n) {
    e.checked = sl(t, n.props.value), e[en] = Kn(n), Sn(e, "change", () => {
      e[en](Nl(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, l) {
    e[en] = Kn(l), t !== n && (e.checked = sl(t, l.props.value));
  }
}, pt = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, l) {
    const a = zl(t);
    Sn(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (o) => o.selected).map(
        (o) => n ? ai(Nl(o)) : Nl(o)
      );
      e[en](
        e.multiple ? a ? new Set(i) : i : i[0]
      ), e._assigning = !0, ut(() => {
        e._assigning = !1;
      });
    }), e[en] = Kn(l);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Rr(e, t);
  },
  beforeUpdate(e, t, n) {
    e[en] = Kn(n);
  },
  updated(e, { value: t }) {
    e._assigning || Rr(e, t);
  }
};
function Rr(e, t) {
  const n = e.multiple, l = De(t);
  if (!(n && !l && !zl(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const o = e.options[a], s = Nl(o);
      if (n)
        if (l) {
          const u = typeof s;
          u === "string" || u === "number" ? o.selected = t.some((d) => String(d) === String(s)) : o.selected = ps(t, s) > -1;
        } else
          o.selected = t.has(s);
      else if (sl(Nl(o), t)) {
        e.selectedIndex !== a && (e.selectedIndex = a);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Nl(e) {
  return "_value" in e ? e._value : e.value;
}
function Kd(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Ps = {
  created(e, t, n) {
    Da(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    Da(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, l) {
    Da(e, t, n, l, "beforeUpdate");
  },
  updated(e, t, n, l) {
    Da(e, t, n, l, "updated");
  }
};
function hm(e, t) {
  switch (e) {
    case "SELECT":
      return pt;
    case "TEXTAREA":
      return Ze;
    default:
      switch (t) {
        case "checkbox":
          return pi;
        case "radio":
          return Wd;
        default:
          return Ze;
      }
  }
}
function Da(e, t, n, l, a) {
  const o = hm(
    e.tagName,
    n.props && n.props.type
  )[a];
  o && o(e, t, n, l);
}
const gm = ["ctrl", "shift", "alt", "meta"], ym = {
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
  exact: (e, t) => gm.some((n) => e[`${n}Key`] && !t.includes(n))
}, Ue = (e, t) => {
  const n = e._withMods || (e._withMods = {}), l = t.join(".");
  return n[l] || (n[l] = ((a, ...i) => {
    for (let o = 0; o < t.length; o++) {
      const s = ym[t[o]];
      if (s && s(a, t)) return;
    }
    return e(a, ...i);
  }));
}, bm = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, xt = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), l = t.join(".");
  return n[l] || (n[l] = ((a) => {
    if (!("key" in a))
      return;
    const i = An(a.key);
    if (t.some(
      (o) => o === i || bm[o] === i
    ))
      return e(a);
  }));
}, km = /* @__PURE__ */ At({ patchProp: vm }, Qv);
let qr;
function wm() {
  return qr || (qr = $v(km));
}
const il = ((...e) => {
  const t = wm().createApp(...e), { mount: n } = t;
  return t.mount = (l) => {
    const a = Sm(l);
    if (!a) return;
    const i = t._component;
    !ze(i) && !i.render && !i.template && (i.template = a.innerHTML), a.nodeType === 1 && (a.textContent = "");
    const o = n(a, !1, Cm(a));
    return a instanceof Element && (a.removeAttribute("v-cloak"), a.setAttribute("data-v-app", "")), o;
  }, t;
});
function Cm(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Sm(e) {
  return gt(e) ? document.querySelector(e) : e;
}
function Ho(e) {
  return typeof e == "string" ? `'${e}'` : new $m().serialize(e);
}
const xm = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", Na = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[xm.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function ho(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let l = 0;
  for (let a = 0; a < n; a++) {
    const i = e.charCodeAt(a), o = t.charCodeAt(a);
    if (i === o) continue;
    const s = i < 128 && Na[i] ? Na[i] : i + 128, u = o < 128 && Na[o] ? Na[o] : o + 128;
    if (s !== u) return s < u ? -1 : 1;
    l === 0 && (l = i > o ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : l;
}
const $m = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      tr(this, t, /* @__PURE__ */ new Map());
    }
    compare(l, a) {
      const i = typeof l, o = typeof a;
      return i === "string" && o === "string" ? ho(l, a) : i === "number" && o === "number" ? l - a : ho(this.serialize(l, !0), this.serialize(a, !0));
    }
    serialize(l, a) {
      if (l === null) return "null";
      switch (typeof l) {
        case "string":
          return a ? l : `'${l}'`;
        case "bigint":
          return `${l}n`;
        case "object":
          return this.$object(l);
        case "function":
          return this.$function(l);
      }
      return String(l);
    }
    serializeObject(l) {
      const a = Object.prototype.toString.call(l);
      if (a !== "[object Object]") return this.serializeBuiltInType(a.length < 10 ? `unknown:${a}` : a.slice(8, -1), l);
      const i = l.constructor, o = i === Object || i === void 0 ? "" : i.name;
      if (o !== "" && globalThis[o] === i) return this.serializeBuiltInType(o, l);
      if ("toJSON" in l && typeof l.toJSON == "function") {
        const d = l.toJSON();
        return o + (d !== null && typeof d == "object" ? this.$object(d) : `(${this.serialize(d)})`);
      }
      const s = Object.keys(l).sort(ho);
      let u = `${o}{`;
      for (let d = 0; d < s.length; d++) {
        const r = s[d];
        u += `${r}:${this.serialize(l[r])}`, d < s.length - 1 && (u += ",");
      }
      return u + "}";
    }
    serializeBuiltInType(l, a) {
      const i = this["$" + l];
      if (i) return i.call(this, a);
      if (typeof a.entries == "function") return this.serializeObjectEntries(l, a.entries());
      throw new Error(`Cannot serialize ${l}`);
    }
    serializeObjectEntries(l, a) {
      const i = Array.from(a).sort((s, u) => this.compare(s[0], u[0]));
      let o = `${l}{`;
      for (let s = 0; s < i.length; s++) {
        const [u, d] = i[s];
        o += `${this.serialize(u, !0)}:${this.serialize(d)}`, s < i.length - 1 && (o += ",");
      }
      return o + "}";
    }
    $object(l) {
      let a = Yl(this, t).get(l);
      return a === void 0 && (Yl(this, t).set(l, `#${Yl(this, t).size}`), a = this.serializeObject(l), Yl(this, t).set(l, a)), a;
    }
    $function(l) {
      const a = Function.prototype.toString.call(l);
      return a.slice(-15) === "[native code] }" ? `${l.name || ""}()[native]` : `${l.name}(${l.length})${a.replace(/\s*\n\s*/g, "")}`;
    }
    $Array(l) {
      let a = "[";
      for (let i = 0; i < l.length; i++)
        a += this.serialize(l[i]), i < l.length - 1 && (a += ",");
      return a + "]";
    }
    $Date(l) {
      try {
        return `Date(${l.toISOString()})`;
      } catch {
        return "Date(null)";
      }
    }
    $ArrayBuffer(l) {
      return `ArrayBuffer[${new Uint8Array(l).join(",")}]`;
    }
    $Set(l) {
      return `Set${this.$Array(Array.from(l).sort((a, i) => this.compare(a, i)))}`;
    }
    $Map(l) {
      return this.serializeObjectEntries("Map", l.entries());
    }
  }
  t = new WeakMap();
  for (const n of [
    "Error",
    "RegExp",
    "URL"
  ]) e.prototype["$" + n] = function(l) {
    return `${n}(${l})`;
  };
  for (const n of [
    "Int8Array",
    "Uint8Array",
    "Uint8ClampedArray",
    "Int16Array",
    "Uint16Array",
    "Int32Array",
    "Uint32Array",
    "Float32Array",
    "Float64Array"
  ]) e.prototype["$" + n] = function(l) {
    return `${n}[${l.join(",")}]`;
  };
  for (const n of ["BigInt64Array", "BigUint64Array"]) e.prototype["$" + n] = function(l) {
    return `${n}[${l.join("n,")}${l.length > 0 ? "n" : ""}]`;
  };
  return e;
})();
function Fn(e, t) {
  return e === t || Ho(e) === Ho(t);
}
function Em(e, t, n) {
  const l = e.findIndex((s) => Fn(s, t)), a = e.findIndex((s) => Fn(s, n));
  if (l === -1 || a === -1) return [];
  const [i, o] = [l, a].sort((s, u) => s - u);
  return e.slice(i, o + 1);
}
function go(e, t = Number.NEGATIVE_INFINITY, n = Number.POSITIVE_INFINITY) {
  return Math.min(n, Math.max(t, e));
}
const Om = "2.13.1";
function Im(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function Pm(e, t) {
  return [(a) => {
    const i = Ln(t, a);
    if (i || i === null) return i;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (a) => (Hi(t, a), a)];
}
function Am(e, t, n) {
  const l = Symbol.for(`reka-ui@${e}:${Im(t, n)}`);
  return Pm(t, l);
}
function Dt(e, t) {
  return Am(Om, e, t);
}
function As(e) {
  return typeof e == "string" && !e.includes("-");
}
function hl(e, t, n) {
  return !n && t !== "template" && As(t) ? e || void 0 : e;
}
const Tm = [
  "button",
  "input",
  "select",
  "textarea",
  "fieldset",
  "option",
  "optgroup"
];
function _d(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && As(e) && e !== "template" && !Tm.includes(e) ? "true" : void 0;
}
function St() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function Ts(e, t, n) {
  const l = n.originalEvent.target, a = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && l.addEventListener(e, t, { once: !0 }), l.dispatchEvent(a);
}
function va(e) {
  return e == null;
}
function Dn(e, t) {
  return va(e) ? !1 : Array.isArray(e) ? e.some((n) => Fn(n, t)) : Fn(e, t);
}
function Gi(e, t) {
  return Hl() ? ($a(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function Xa() {
  const e = /* @__PURE__ */ new Set(), t = (i) => {
    e.delete(i);
  };
  return {
    on: (i) => {
      e.add(i);
      const o = () => t(i);
      return Gi(o), { off: o };
    },
    off: t,
    trigger: (...i) => Promise.all(Array.from(e).map((o) => o(...i))),
    clear: () => {
      e.clear();
    }
  };
}
// @__NO_SIDE_EFFECTS__
function Vm(e) {
  let t = !1, n;
  const l = Mu(!0);
  return ((...a) => (t || (n = l.run(() => e(...a)), t = !0), n));
}
const Wt = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const Rm = (e) => typeof e < "u", qm = (e) => e != null, Mm = Object.prototype.toString, Dm = (e) => Mm.call(e) === "[object Object]", Mr = /* @__PURE__ */ Nm();
function Nm() {
  var e, t, n;
  return Wt && !!(!((e = window) === null || e === void 0 || (e = e.navigator) === null || e === void 0) && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) === null || t === void 0 || (t = t.navigator) === null || t === void 0 ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test((n = window) === null || n === void 0 ? void 0 : n.navigator.userAgent));
}
function Za(e) {
  return Array.isArray(e) ? e : [e];
}
function Lm(e) {
  return Et();
}
// @__NO_SIDE_EFFECTS__
function Fm(e) {
  if (!Wt) return e;
  let t = 0, n, l;
  const a = () => {
    t -= 1, l && t <= 0 && (l.stop(), n = void 0, l = void 0);
  };
  return ((...i) => (t += 1, l || (l = Mu(!0), n = l.run(() => e(...i))), Gi(a), n));
}
function Gd(e, t = 1e4) {
  return ed((n, l) => {
    let a = yt(e), i;
    const o = () => setTimeout(() => {
      a = yt(e), l();
    }, yt(t));
    return Gi(() => {
      clearTimeout(i);
    }), {
      get() {
        return n(), a;
      },
      set(s) {
        a = s, l(), clearTimeout(i), i = o();
      }
    };
  });
}
function Um(e, t) {
  Lm() && Jt(e, t);
}
function Bm(e, t, n) {
  return Ce(e, t, {
    ...n,
    immediate: !0
  });
}
const Ji = Wt ? window : void 0;
function gl(e) {
  var t;
  const n = yt(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function wa(...e) {
  const t = (l, a, i, o) => (l.addEventListener(a, i, o), () => l.removeEventListener(a, i, o)), n = U(() => {
    const l = Za(yt(e[0])).filter((a) => a != null);
    return l.every((a) => typeof a != "string") ? l : void 0;
  });
  return Bm(() => {
    var l, a;
    return [
      (l = (a = n.value) === null || a === void 0 ? void 0 : a.map((i) => gl(i))) !== null && l !== void 0 ? l : [Ji].filter((i) => i != null),
      Za(yt(n.value ? e[1] : e[0])),
      Za(S(n.value ? e[2] : e[1])),
      yt(n.value ? e[3] : e[2])
    ];
  }, ([l, a, i, o], s, u) => {
    if (!(l != null && l.length) || !(a != null && a.length) || !(i != null && i.length)) return;
    const d = Dm(o) ? { ...o } : o, r = l.flatMap((c) => a.flatMap((v) => i.map((m) => t(c, v, m, d))));
    u(() => {
      r.forEach((c) => c());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function Jd() {
  const e = It(!1), t = Et();
  return t && Qe(() => {
    e.value = !0;
  }, t), e;
}
// @__NO_SIDE_EFFECTS__
function jm(e) {
  const t = /* @__PURE__ */ Jd();
  return U(() => (t.value, !!e()));
}
function zm(e, t, n = {}) {
  const { window: l = Ji, ...a } = n;
  let i;
  const o = /* @__PURE__ */ jm(() => l && "MutationObserver" in l), s = () => {
    i && (i.disconnect(), i = void 0);
  }, u = Ce(U(() => {
    const c = Za(yt(e)).map(gl).filter(qm);
    return new Set(c);
  }), (c) => {
    s(), o.value && c.size && (i = new MutationObserver(t), c.forEach((v) => i.observe(v, a)));
  }, {
    immediate: !0,
    flush: "post"
  }), d = () => i == null ? void 0 : i.takeRecords(), r = () => {
    u(), s();
  };
  return Gi(r), {
    isSupported: o,
    stop: r,
    takeRecords: d
  };
}
function Hm(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function Wm(...e) {
  let t, n, l = {};
  e.length === 3 ? (t = e[0], n = e[1], l = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], l = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const { target: a = Ji, eventName: i = "keydown", passive: o = !1, dedupe: s = !1 } = l, u = Hm(t);
  return wa(a, i, (r) => {
    r.repeat && yt(s) || u(r) && n(r);
  }, o);
}
function Km(e) {
  return JSON.parse(JSON.stringify(e));
}
// @__NO_SIDE_EFFECTS__
function _n(e, t, n, l = {}) {
  var a, i;
  const { clone: o = !1, passive: s = !1, eventName: u, deep: d = !1, defaultValue: r, shouldEmit: c } = l, v = Et(), m = n || (v == null ? void 0 : v.emit) || (v == null || (a = v.$emit) === null || a === void 0 ? void 0 : a.bind(v)) || (v == null || (i = v.proxy) === null || i === void 0 || (i = i.$emit) === null || i === void 0 ? void 0 : i.bind(v == null ? void 0 : v.proxy));
  let p = u;
  t || (t = "modelValue"), p = p || `update:${t.toString()}`;
  const b = ($) => o ? typeof o == "function" ? o($) : Km($) : $, w = () => Rm(e[t]) ? b(e[t]) : r, k = ($) => {
    c ? c($) && m(p, $) : m(p, $);
  };
  if (s) {
    const $ = A(w());
    let x = !1;
    return Ce(() => e[t], (C) => {
      x || (x = !0, $.value = b(C), ut(() => x = !1));
    }), Ce($, (C) => {
      !x && (C !== e[t] || d) && k(C);
    }, { deep: d }), $;
  } else return U({
    get() {
      return w();
    },
    set($) {
      k($);
    }
  });
}
function Vs(e) {
  return e ? e.flatMap((t) => t.type === J ? Vs(t.children) : [t]) : [];
}
const _m = /* @__PURE__ */ Object.freeze({
  calendarLabel: "Event Date",
  calendarPrev: "Previous page",
  calendarNext: "Next page",
  carouselRoleDescription: "carousel",
  carouselSlideRoleDescription: "slide",
  carouselSlideLabel: "{index} of {total}",
  carouselPrev: "Previous slide",
  carouselNext: "Next slide",
  carouselIndicatorGroup: "Choose slide to display",
  carouselIndicator: "Go to slide {index}",
  carouselIndicatorTab: "Slide {index}",
  carouselStopRotation: "Stop slide rotation",
  carouselStartRotation: "Start slide rotation",
  colorAreaRoleDescription: "Color picker",
  colorAreaThumbRoleDescription: "Color thumb",
  colorChannelRed: "Red",
  colorChannelGreen: "Green",
  colorChannelBlue: "Blue",
  colorChannelHue: "Hue",
  colorChannelSaturation: "Saturation",
  colorChannelLightness: "Lightness",
  colorChannelBrightness: "Brightness",
  colorChannelAlpha: "Alpha",
  colorSwatchRoleDescription: "color swatch",
  colorSwatchTransparent: "transparent",
  comboboxTrigger: "Show popup",
  dateFieldDay: "day,",
  dateFieldMonth: "month, ",
  dateFieldYear: "year, ",
  dateFieldHour: "hour, ",
  dateFieldMinute: "minute, ",
  dateFieldSecond: "second, ",
  dateFieldDayPeriod: "AM/PM",
  dateFieldTimeZoneName: "timezone, ",
  dateFieldEra: "era",
  dateFieldEmpty: "Empty",
  editableInput: "editable input",
  editableEdit: "edit",
  editableSubmit: "submit",
  editableCancel: "cancel",
  monthPickerLabel: "Month Picker",
  monthPickerPrev: "Previous year",
  monthPickerNext: "Next year",
  numberFieldRoleDescription: "Number field",
  numberFieldIncrement: "Increase",
  numberFieldDecrement: "Decrease",
  paginationLabel: "pagination",
  paginationFirst: "First Page",
  paginationPrev: "Previous Page",
  paginationNext: "Next Page",
  paginationLast: "Last Page",
  paginationPage: "Page {page}",
  pinInputLabel: "pin input",
  pinInputLabelIndexed: "pin input {index} of {total}",
  sliderMinimum: "Minimum",
  sliderMaximum: "Maximum",
  sliderValue: "Value {index} of {total}",
  sliderAreaRoleDescription: "2D slider",
  stepperLabel: "progress",
  stepperAnnouncement: "Step {step} of {total}",
  tagGroupRemove: "Remove",
  toastLabel: "Notification",
  toastViewportLabel: "Notifications ({hotkey})",
  yearPickerLabel: "Year Picker",
  yearPickerPrev: "Previous page",
  yearPickerNext: "Next page"
}), Gm = /\{(\w+)\}/g;
function Jm(e, t, n = {}) {
  return typeof t == "function" ? t(n) : t.replace(Gm, (l, a) => a in n ? String(n[a]) : l);
}
const Ym = (e, ...t) => Jm(e, _m[e], t[0]), [Kl, BI] = /* @__PURE__ */ Dt("ConfigProvider"), hi = /* @__PURE__ */ new WeakMap();
function Yd(e, t) {
  let n = hi.get(e);
  n || (n = {
    owners: /* @__PURE__ */ new Set(),
    original: e.body.style.pointerEvents
  }, hi.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function Xd(e, t) {
  const n = hi.get(e);
  n != null && n.owners.delete(t) && n.owners.size === 0 && (hi.delete(e), e.body.style.pointerEvents = n.original);
}
const Dr = Symbol("useBodyScrollLock"), Xm = /* @__PURE__ */ Fm(() => {
  const e = A(/* @__PURE__ */ new Map()), t = A();
  let n, l, a = 0;
  const i = U(() => {
    for (const r of e.value.values()) if (r) return !0;
    return !1;
  }), o = Kl({ scrollBody: A(!0) });
  let s = null;
  const u = () => {
    if (n && (document.body.style.paddingRight = n.paddingRight, document.body.style.marginRight = n.marginRight, n = void 0), Xd(document, Dr), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", l !== void 0) {
      const { style: r } = document.documentElement;
      r.removeProperty("overflow");
      for (const { property: c, value: v, priority: m } of l) r.setProperty(c, v, m);
      l = void 0;
    }
    Mr && (s == null || s()), t.value = void 0;
  }, d = (r) => {
    if (document.body.style.overflow = "hidden", r && l === void 0) {
      const { style: c } = document.documentElement;
      l = Zm(c), c.overflow = "hidden";
    }
  };
  return Ce(i, (r, c) => {
    var b;
    if (!Wt) return;
    if (a++, !r) {
      c && u();
      return;
    }
    const v = a;
    t.value === void 0 && (t.value = document.body.style.overflow);
    const m = window.innerWidth - document.documentElement.clientWidth, p = Nr(document.documentElement) || Nr(document.body);
    if (m > 0) {
      const { style: w } = document.body;
      n ?? (n = {
        paddingRight: w.paddingRight,
        marginRight: w.marginRight
      });
      const k = (b = o.scrollBody) == null ? void 0 : b.value;
      if (k) {
        const $ = typeof k == "object" ? k : {}, { padding: x = $.margin !== !0, margin: C = !1 } = $, L = getComputedStyle(document.body), R = (B, W) => B === !0 ? `${(Number.parseFloat(W) || 0) + m}px` : typeof B == "number" ? `${B}px` : String(B), N = x === !1 ? void 0 : R(x, L.paddingRight), M = C === !1 ? void 0 : R(C, L.marginRight);
        N !== void 0 && (w.paddingRight = N), M !== void 0 && (w.marginRight = M);
      }
      document.documentElement.style.setProperty("--scrollbar-width", `${m}px`), d(p);
    }
    if (Mr) {
      let w;
      const k = wa(document, [
        "touchstart",
        "touchend",
        "touchcancel"
      ], (x) => {
        const C = x.touches[0];
        w = x.type === "touchstart" && x.touches.length === 1 ? {
          identifier: C.identifier,
          x: C.clientX,
          y: C.clientY
        } : void 0;
      }, { passive: !0 }), $ = wa(document, "touchmove", (x) => {
        const C = x.touches[0];
        w && x.touches.length === 1 && C.identifier === w.identifier && Math.hypot(C.clientX - w.x, C.clientY - w.y) <= 0.01 || (w = void 0, ep(x));
      }, { passive: !1 });
      s = () => {
        k(), $();
      };
    }
    ut(() => {
      !i.value || v !== a || (Yd(document, Dr), d(p));
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function Rs(e) {
  const t = Math.random().toString(36).substring(2, 7), n = Xm();
  n.value.set(t, e ?? !1);
  const l = U({
    get: () => n.value.get(t) ?? !1,
    set: (a) => n.value.set(t, a)
  });
  return Um(() => {
    n.value.delete(t);
  }), l;
}
function Zm(e) {
  const t = (l) => ({
    property: l,
    value: e.getPropertyValue(l),
    priority: e.getPropertyPriority(l)
  }), n = [t("overflow-x"), t("overflow-y")].filter(({ value: l }) => l);
  return n.length ? n : [t("overflow")].filter(({ value: l }) => l);
}
const Qm = /\bsize\b/;
function Nr(e) {
  const { contain: t, containerType: n, contentVisibility: l } = getComputedStyle(e);
  return !!t && t !== "none" || Qm.test(n ?? "") || !!l && l !== "visible";
}
function Zd(e) {
  const t = window.getComputedStyle(e);
  if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
  {
    const n = e.parentNode;
    return !(n instanceof Element) || n.tagName === "BODY" ? !1 : Zd(n);
  }
}
function ep(e) {
  const t = e || window.event, n = t.target;
  return n instanceof Element && Zd(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
const tp = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, np = /android/i;
function lp() {
  return typeof navigator < "u" && np.test(navigator.userAgent);
}
function Qd(e) {
  const t = A(!1), n = A(!0), l = A(!1), a = U(() => t.value && n.value);
  function i() {
    t.value = !0, n.value = !0, l.value = !1;
  }
  function o(u) {
    u.data && (tp.test(u.data) ? (n.value = !0, l.value = !0) : lp() && !l.value && (n.value = !1));
  }
  function s(u) {
    ut(() => {
      t.value = !1, e == null || e(u);
    });
  }
  return {
    isComposing: t,
    shouldDeferInput: a,
    handleCompositionStart: i,
    handleCompositionUpdate: o,
    handleCompositionEnd: s
  };
}
function qs(e) {
  const t = Kl({ dir: A("ltr") });
  return U(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function Yi(e) {
  const t = Et(), n = t == null ? void 0 : t.type.emits, l = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((a) => {
    l[oa(Ht(a))] = (...i) => e(a, ...i);
  }), l;
}
const Lr = /^[\x20-\x7E]*$/, Wo = new RegExp("\\p{M}", "gu"), ap = /[\p{P}\s]/u, ip = new RegExp("\\p{Decimal_Number}{2}", "u");
function Fr(e, t) {
  if (t != null && t.ignorePunctuation && ap.test(e) || t != null && t.numeric && ip.test(e)) return !0;
  if (Lr.test(e)) return !1;
  const n = e.normalize("NFD").replace(Wo, "");
  return n.length !== e.length || !Lr.test(n);
}
function op(e) {
  const t = U(() => S(e)), n = U(() => new Intl.Collator("en", {
    usage: "search",
    ...t.value
  })), l = U(() => {
    var s;
    const i = n.value.compare;
    if (((s = t.value) == null ? void 0 : s.usage) !== "sort") return i;
    const o = new Intl.Collator("en", {
      ...t.value,
      usage: "search"
    }).compare;
    return (u, d) => {
      const r = i(u, d);
      return r === 0 ? 0 : o(u, d) || r;
    };
  });
  function a(i, o, s) {
    if (o.length === 0) return !0;
    i = i.normalize("NFC"), o = o.normalize("NFC");
    const u = n.value.compare;
    if (i[s](o)) return !0;
    if (!i.length) return !1;
    const d = Math.min(i.length, o.length), r = i.length - d, c = s === "endsWith" ? r : 0, v = s === "startsWith" ? 0 : r;
    for (let $ = c; $ <= v; $++) if (u(i.slice($, $ + d), o) === 0) return !0;
    const m = t.value;
    if (!Fr(i, m) && !Fr(o, m)) return !1;
    const p = [0];
    for (const $ of i) p.push(p.at(-1) + $.length);
    const b = l.value, w = s === "startsWith" ? 1 : p.length - 1, k = s !== "startsWith" && i.search(Wo) < 0 && o.search(Wo) < 0;
    for (let $ = 0; $ < w; $++) {
      const x = p[$], C = i.slice(x, p[$ + 1]);
      if (k && $ + 1 < w && u(C, "") === 0) {
        if (s === "includes" && u(C, o) === 0) return !0;
        continue;
      }
      const L = b(i.slice(x), o);
      if (L === 0) return !0;
      if (s === "endsWith" || $ + 2 === p.length) continue;
      const R = b(C, o);
      if (R === 0) return !0;
      if (R > 0 || L < 0) continue;
      let N = $ + 2, M = p.length - 2;
      for (; N <= M; ) {
        const B = Math.floor((N + M) / 2), W = b(i.slice(x, p[B]), o);
        if (W === 0) return !0;
        W < 0 ? N = B + 1 : M = B - 1;
      }
    }
    return !1;
  }
  return {
    startsWith: (i, o) => a(i, o, "startsWith"),
    endsWith: (i, o) => a(i, o, "endsWith"),
    contains: (i, o) => a(i, o, "includes")
  };
}
let yo = 0;
function sp(e = !0) {
  On((t) => {
    if (!Wt || !yt(e)) return;
    const n = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", n[0] ?? gi()), document.body.insertAdjacentElement("beforeend", n[1] ?? gi()), yo++, t(() => {
      yo === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((l) => l.remove()), yo--;
    });
  });
}
function gi(e = "data-reka-focus-guard") {
  const t = document.createElement("span");
  return t.setAttribute(e, ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
function ec(e) {
  return U(() => {
    var t;
    return yt(e) ? !!((t = gl(e)) != null && t.closest("form")) : !0;
  });
}
function tc(e, t) {
  if (!t.default) return null;
  const n = Vs(t.default()), l = n.findIndex((u) => u.type !== hn);
  if (l === -1) return n;
  const a = n[l], i = a.props ? He(e, a.props) : e;
  i !== e && delete i.ref;
  const o = ul({
    ...a,
    props: {}
  }, i);
  o.props.disabled === !1 && As(o.type) && (o.props.disabled = void 0);
  const s = _d(o.type, o.props);
  return s && (o.props["aria-disabled"] = s), n.length === 1 ? o : (n[l] = o, n);
}
const Ur = /* @__PURE__ */ qe({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup() {
    const { attrs: e, slots: t } = Et();
    return () => tc(e, t);
  }
}), rp = [
  "area",
  "img",
  "input"
];
function Ko(e) {
  return !!e && typeof e == "object" && (!!e.template || Ko(e.extends) || Array.isArray(e.mixins) && e.mixins.some(Ko));
}
function up(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : Ko(t);
}
const dp = /^[a-z][\w.-]*$/i, cp = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, fp = /[_.]/;
function vp(e) {
  return !dp.test(e) || cp.test(e) ? !1 : e.includes("-") || !fp.test(e);
}
function mp(e) {
  return typeof e == "string" ? !vp(e) : up(e);
}
const tt = /* @__PURE__ */ qe({
  name: "Primitive",
  inheritAttrs: !1,
  props: {
    asChild: {
      type: Boolean,
      default: !1
    },
    as: {
      type: [String, Object],
      default: "div"
    }
  },
  setup(e) {
    const { attrs: t, slots: n } = Et(), l = Xe(e);
    return () => {
      const a = l.as;
      if (l.asChild || a === "template") return tc(t, n);
      if (typeof a == "string" && rp.includes(a)) return we(a, t);
      const o = mp(a) ? "div" : a, s = _d(o, t);
      return we(o, s ? {
        ...t,
        "aria-disabled": s
      } : t, { default: n.default });
    };
  }
});
function nc(e) {
  var t;
  if (e && "$el" in e && ["#text", "#comment"].includes((t = e.$el) == null ? void 0 : t.nodeName)) {
    let n = e.$.subTree;
    for (; n.component; ) n = n.component.subTree;
    const l = e.$el.nextElementSibling;
    return n.anchor && l && l.compareDocumentPosition(n.anchor) & 4 ? l : void 0;
  }
  return gl(e);
}
function Gn() {
  const e = A(), t = U(() => nc(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function at() {
  const e = Et(), t = A(), n = U(() => o());
  function l() {
    var p;
    i((p = t.value) == null ? void 0 : p.$), n.value !== o() && Bf(t);
  }
  rl(l);
  let a;
  function i(p) {
    var b;
    for (; p; p = (b = p.subTree) == null ? void 0 : b.component)
      p.type === tt && !p.props.asChild && p.props.as !== "template" || (a ?? (a = /* @__PURE__ */ new WeakSet()), a.has(p) || (a.add(p), rl(l, p)));
  }
  function o() {
    return nc(t.value);
  }
  if (!Wt) return {
    forwardRef: (p) => {
      t.value = p;
    },
    currentRef: t,
    currentElement: n
  };
  const s = Object.assign({}, e.exposed), u = {};
  for (const p in e.props) Object.defineProperty(u, p, {
    enumerable: !0,
    configurable: !0,
    get: () => e.props[p]
  });
  if (Object.keys(s).length > 0) for (const p in s) Object.defineProperty(u, p, {
    enumerable: !0,
    configurable: !0,
    get: () => s[p]
  });
  Object.defineProperty(u, "$el", {
    enumerable: !0,
    configurable: !0,
    get: () => {
      const p = t.value;
      return p ? p instanceof Element ? p : p.$el : e.vnode.el;
    }
  }), e.exposed = u;
  let d, r, c = [];
  function v(p) {
    let b = 0;
    for (const w in p) if (c[b++] !== w) return !1;
    return b === c.length;
  }
  function m(p) {
    if (p && p === d && p.$.exposed === r && p.$.vnode.el && v(r)) {
      t.value = p;
      return;
    }
    const b = !p || "$el" in p && !(p.$ ? p.$.vnode.el : p.$el);
    if (t.value = b ? null : p, d = void 0, r = void 0, c = [], b) {
      e.exposed = u, n.value;
      return;
    }
    if (i(p.$), !(p instanceof Element) && !Object.hasOwn(p, "$el")) {
      const w = p.$.exposed;
      let k = u;
      for (const $ in w) {
        c.push($), k === u && (k = Object.defineProperties({}, Object.getOwnPropertyDescriptors(u)));
        const x = Object.getOwnPropertyDescriptor(u, $);
        Object.defineProperty(k, $, {
          enumerable: !0,
          configurable: !0,
          get: () => {
            var R, N;
            const C = t.value, L = C instanceof Element || (R = C == null ? void 0 : C.$) == null ? void 0 : R.exposed;
            return L && $ in L ? L[$] : (N = x == null ? void 0 : x.get) == null ? void 0 : N.call(x);
          }
        });
      }
      e.exposed = k, d = p, r = w;
    }
  }
  return {
    forwardRef: m,
    currentRef: t,
    currentElement: n
  };
}
function lc(e) {
  const t = Et(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((o, s) => {
    const u = (t == null ? void 0 : t.type.props[s]).default;
    return u !== void 0 && (o[s] = u), o;
  }, {}), l = [];
  let a;
  if (t) {
    const o = a = It(0);
    ji(() => {
      let s = 0;
      for (const u in t.vnode.props) if (l[s++] !== u) {
        o.value++;
        return;
      }
      s !== l.length && o.value++;
    });
  }
  const i = Kf(e);
  return U(() => {
    a == null || a.value;
    const o = {}, s = (t == null ? void 0 : t.vnode.props) ?? {};
    return l.length = 0, Object.keys(s).forEach((u) => {
      l.push(u), o[Ht(u)] = s[u];
    }), Object.keys({
      ...n,
      ...o
    }).reduce((u, d) => (i.value[d] !== void 0 && (u[d] = i.value[d]), u), {});
  });
}
function pp(e, t) {
  const n = lc(e), l = t ? Yi(t) : {};
  return U(() => ({
    ...n.value,
    ...l
  }));
}
function hp() {
  var t, n;
  const e = (n = (t = Et()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const bo = Symbol.for("reka-ui:agent"), xn = globalThis[bo] || (globalThis[bo] = {});
function Aa(e, t, n, l, a) {
  var i;
  (i = xn.root) == null || i.call(xn, e, t, n, l, a);
}
function ac(e, t, n, l) {
  var a;
  (a = xn.item) == null || a.call(xn, e, t, n, l);
}
var gp = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, xl = /* @__PURE__ */ new WeakMap(), La = /* @__PURE__ */ new WeakMap(), Fa = {}, ko = 0, ic = function(e) {
  return e && (e.host || ic(e.parentNode));
}, yp = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var l = ic(n);
    return l && e.contains(l) ? l : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, bp = function(e, t, n, l) {
  var a = yp(t, Array.isArray(e) ? e : [e]);
  Fa[n] || (Fa[n] = /* @__PURE__ */ new WeakMap());
  var i = Fa[n], o = [], s = /* @__PURE__ */ new Set(), u = new Set(a), d = function(c) {
    !c || s.has(c) || (s.add(c), d(c.parentNode));
  };
  a.forEach(d);
  var r = function(c) {
    !c || u.has(c) || Array.prototype.forEach.call(c.children, function(v) {
      if (s.has(v))
        r(v);
      else
        try {
          var m = v.getAttribute(l), p = m !== null && m !== "false", b = (xl.get(v) || 0) + 1, w = (i.get(v) || 0) + 1;
          xl.set(v, b), i.set(v, w), o.push(v), b === 1 && p && La.set(v, !0), w === 1 && v.setAttribute(n, "true"), p || v.setAttribute(l, "true");
        } catch (k) {
          console.error("aria-hidden: cannot operate on ", v, k);
        }
    });
  };
  return r(t), s.clear(), ko++, function() {
    o.forEach(function(c) {
      var v = xl.get(c) - 1, m = i.get(c) - 1;
      xl.set(c, v), i.set(c, m), v || (La.has(c) || c.removeAttribute(l), La.delete(c)), m || c.removeAttribute(n);
    }), ko--, ko || (xl = /* @__PURE__ */ new WeakMap(), xl = /* @__PURE__ */ new WeakMap(), La = /* @__PURE__ */ new WeakMap(), Fa = {});
  };
}, kp = function(e, t, n) {
  n === void 0 && (n = "data-aria-hidden");
  var l = Array.from(Array.isArray(e) ? e : [e]), a = gp(e);
  return a ? (l.push.apply(l, Array.from(a.querySelectorAll("[aria-live], script"))), bp(l, a, n, "aria-hidden")) : function() {
    return null;
  };
};
function wp(e) {
  let t;
  function n() {
    t == null || t(), t = void 0;
  }
  Ce(() => gl(e), async (l, a, i) => {
    var u;
    if (n(), !l) return;
    let o = !1;
    if (i(() => {
      o = !0;
    }), await ut(), await ut(), o) return;
    let s = !1;
    try {
      s = !!(l != null && l.closest("[popover]:not(:popover-open)"));
    } catch {
    }
    s || ((u = xn.hiding) == null || u.call(xn), t = kp(l));
  }, { flush: "sync" }), Jt(n);
}
function In(e, t = "reka") {
  const n = Kl({ useId: void 0 }), l = n.useId ? n.useId() : pl();
  return t ? `${t}-${l}` : l;
}
function Cp() {
  return {
    ALT: "Alt",
    ARROW_DOWN: "ArrowDown",
    ARROW_LEFT: "ArrowLeft",
    ARROW_RIGHT: "ArrowRight",
    ARROW_UP: "ArrowUp",
    BACKSPACE: "Backspace",
    CAPS_LOCK: "CapsLock",
    CONTROL: "Control",
    DELETE: "Delete",
    END: "End",
    ENTER: "Enter",
    ESCAPE: "Escape",
    F1: "F1",
    F10: "F10",
    F11: "F11",
    F12: "F12",
    F2: "F2",
    F3: "F3",
    F4: "F4",
    F5: "F5",
    F6: "F6",
    F7: "F7",
    F8: "F8",
    F9: "F9",
    HOME: "Home",
    META: "Meta",
    PAGE_DOWN: "PageDown",
    PAGE_UP: "PageUp",
    SHIFT: "Shift",
    SPACE: " ",
    TAB: "Tab",
    CTRL: "Control",
    ASTERISK: "*",
    SPACE_CODE: "Space"
  };
}
const _o = /* @__PURE__ */ new WeakMap();
function Sp(e, t, n) {
  let l = _o.get(e);
  l || _o.set(e, l = {});
  let a = l[t];
  if (a) return a;
  if (a = l[t] = {
    claims: /* @__PURE__ */ new Map(),
    types: /* @__PURE__ */ new Set(),
    id: It()
  }, n) {
    const i = Object.getOwnPropertyDescriptor(e, t);
    let o = i == null ? void 0 : i.value;
    const s = i != null && i.get ? () => i.get.call(e) : () => o, { types: u, id: d } = a;
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !0,
      get() {
        const r = Et(), c = s();
        return r && u.has(r.type) ? c : d.value || c;
      },
      set: i != null && i.set ? (r) => {
        i.set.call(e, r);
      } : (r) => {
        o = r;
      }
    });
  }
  return a;
}
function Br(e) {
  const t = e.claims.values().next().value;
  e.id.value !== t && (e.id.value = t);
}
function oc(e) {
  const t = e.attrs.id;
  return typeof t == "string" && t ? t : void 0;
}
function jr(e) {
  return e.provides;
}
function xp(e, t) {
  for (let n = e.parent; n; n = n.parent) {
    const l = jr(n);
    if (!(n.parent && l === jr(n.parent)) && Object.getOwnPropertySymbols(l).some((a) => l[a] === t))
      return n;
  }
}
function aa(e, t) {
  if (e) {
    if (e.component)
      t(e.component), aa(e.component.subTree, t);
    else if (e.suspense)
      aa(e.suspense.activeBranch, t), aa(e.suspense.pendingBranch, t);
    else if (Array.isArray(e.children)) for (const n of e.children) aa(n, t);
  }
}
function $p(e, t) {
  var l;
  const n = xp(e, t);
  !n || !n.update || ((l = n.proxy) == null || l.$forceUpdate(), aa(n.subTree, (a) => {
    var i;
    a !== e && !a.isUnmounted && a.update && ((i = a.proxy) == null || i.$forceUpdate());
  }));
}
function sc(e) {
  var l, a;
  const t = (l = e.subTree) == null ? void 0 : l.el, n = t == null ? void 0 : t.id;
  return n && n !== ((a = e.subTree.props) == null ? void 0 : a.id) ? n : void 0;
}
function zr(e, t, n, l, a, i) {
  var c;
  const o = !((c = _o.get(t)) != null && c[n]), s = Sp(t, n, l);
  s.types.add(e.type);
  const u = () => {
    const v = a && sc(e) || oc(e);
    v ? s.claims.set(e, v) : s.claims.delete(e), Br(s);
  };
  u(), o && l && $p(e, t);
  let d, r;
  if (a) {
    const v = () => {
      var p;
      u();
      const m = (p = e.subTree) == null ? void 0 : p.el;
      m === r || typeof MutationObserver > "u" || (r = m ?? void 0, d ?? (d = new MutationObserver(u)), d.disconnect(), m instanceof Element && d.observe(m, {
        attributes: !0,
        attributeFilter: ["id"]
      }));
    };
    i ? Qe(v, e) : v(), rl(v, e);
  } else ji(u, e);
  Jt(() => {
    d == null || d.disconnect(), s.claims.delete(e), Br(s);
  }, e);
}
function rc(e, t, n = !0) {
  const l = Et();
  if (!l) return;
  const a = !!l.props.asChild;
  oc(l) ? zr(l, e, t, n, a, !0) : a && Qe(() => {
    sc(l) && zr(l, e, t, n, !0, !1);
  });
}
function Ep(e) {
  const t = A(), n = U(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.width) ?? 0;
  }), l = U(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.height) ?? 0;
  });
  let a;
  return Qe(() => {
    const i = gl(e);
    i ? (t.value = {
      width: i.offsetWidth,
      height: i.offsetHeight
    }, a = new ResizeObserver((o) => {
      if (!Array.isArray(o) || !o.length) return;
      const s = o[0];
      let u, d;
      if ("borderBoxSize" in s) {
        const r = s.borderBoxSize, c = Array.isArray(r) ? r[0] : r;
        u = c.inlineSize, d = c.blockSize;
      } else
        u = i.offsetWidth, d = i.offsetHeight;
      t.value = {
        width: u,
        height: d
      };
    }), a.observe(i, { box: "border-box" })) : t.value = void 0;
  }), $t(() => {
    a == null || a.disconnect(), a = void 0;
  }), {
    width: n,
    height: l
  };
}
function Op(e, t) {
  const n = A(e);
  function l(i) {
    return t[n.value][i] ?? n.value;
  }
  return {
    state: n,
    dispatch: (i) => {
      n.value = l(i);
    }
  };
}
function yl() {
  var e;
  return ((e = Kl(null)) == null ? void 0 : e.translate) ?? Ym;
}
const Hr = /* @__PURE__ */ new WeakMap();
function uc(e) {
  let t = Hr.get(e);
  return t || (t = A(0), Hr.set(e, t)), t;
}
function dc(e, t) {
  for (const n of t) {
    const l = A(e[n]);
    Object.defineProperty(e, n, {
      enumerable: !0,
      get: () => l.value,
      set: (a) => {
        l.value = a;
      }
    });
  }
  return e;
}
function Ip(e, t, n) {
  const l = zi();
  let a = l.id;
  typeof a == "string" && a ? e.triggerId = a : e.triggerId, ji(() => {
    l.id !== a && (a = l.id, typeof a == "string" && a && (e.triggerId = a));
  });
  const i = () => {
    var s;
    const o = (s = t.value) == null ? void 0 : s.id;
    o && o !== e.triggerId && (e.triggerId = o);
  };
  Qe(i), rl(i);
}
function cc(e, t) {
  Ip({
    get triggerId() {
      return e.contentId;
    },
    set triggerId(n) {
      e.contentId = n;
    }
  }, t), Pp(e, t);
}
function Pp(e, t) {
  Ce(t, (n) => {
    n != null && n.id && n.id !== e.contentId && (e.contentId = n.id);
  }, { flush: "post" });
}
function fc(e, t) {
  const n = uc(e), l = Et();
  let a = !1;
  const i = (v) => {
    v !== a && (a = v, n.value += v ? 1 : -1);
  };
  let o = !1;
  const s = () => {
    const v = t.value;
    return !!v && (o ? v.isConnected : !!v.parentNode);
  };
  let u, d;
  const r = () => {
    var m;
    if (u ?? (u = new MutationObserver(() => {
      var p;
      s() ? !o && t.value.parentNode !== d && r() : (i(!1), o ? u.disconnect() : (p = l.proxy) == null || p.$forceUpdate());
    })), u.disconnect(), o) {
      a && u.observe(t.value.getRootNode(), {
        childList: !0,
        subtree: !0
      });
      return;
    }
    d = (m = t.value) == null ? void 0 : m.parentNode;
    const v = l.vnode.el;
    for (const p of d ? [d] : [v, v == null ? void 0 : v.parentNode]) p && u.observe(p, { childList: !0 });
  }, c = () => {
    i(s()), r();
  };
  vd(() => {
    for (let v = l.parent; v && !o; v = v.parent) o = !!v.isDeactivated;
    i(!o);
  }), Qe(c), Ce(t, c, { flush: "post" }), Cs(() => {
    o = !1, c();
  }), Ss(() => {
    o = !0, c();
  }), Jt(() => {
    u == null || u.disconnect(), i(!1);
  });
}
function vc(e, t = e) {
  const n = uc(t);
  return U(() => n.value > 0 && e.contentId || void 0);
}
function Ap(e) {
  var t, n;
  return ((t = e.value) == null ? void 0 : t.textValue) || ((n = e.ref.textContent) == null ? void 0 : n.trim()) || "";
}
function Tp(e) {
  const t = Gd("", 1e3), n = (i, o, s) => (t.value = t.value + i, Rp(o, t.value, s, Ap));
  return {
    search: t,
    handleTypeaheadSearch: (i, o) => {
      const s = n(i, o, o.find((u) => u.ref === St()));
      return s && s.ref.focus(), s == null ? void 0 : s.ref;
    },
    findTypeaheadMatch: n,
    resetTypeahead: () => {
      t.value = "";
    }
  };
}
function Vp(e, t) {
  return e.map((n, l) => e[(t + l) % e.length]);
}
function Rp(e, t, n, l = String) {
  const i = t.length > 1 && Array.from(t).every((r) => r === t[0]) ? t[0] : t, o = n ? e.indexOf(n) : -1;
  let s = Vp(e, Math.max(o, 0));
  i.length === 1 && (s = s.filter((r) => r !== n));
  const d = s.find((r) => l(r).toLowerCase().startsWith(i.toLowerCase()));
  return d !== n ? d : void 0;
}
function qp(e, t) {
  var $;
  const n = A(), l = A("none"), a = A(e), i = e.value ? "mounted" : "unmounted";
  let o;
  const s = (($ = t.value) == null ? void 0 : $.ownerDocument.defaultView) ?? Ji, { state: u, dispatch: d } = Op(i, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: { MOUNT: "mounted" }
  }), r = (x) => {
    var C;
    if (Wt) {
      const L = new CustomEvent(x, {
        bubbles: !1,
        cancelable: !1
      });
      (C = t.value) == null || C.dispatchEvent(L);
    }
  };
  let c = !1;
  const v = () => {
    r("enter"), ea(t.value) === "none" && r("after-enter");
  };
  Ce(e, async (x, C) => {
    var R;
    const L = C !== x;
    if (await ut(), L) {
      c = !1;
      const N = l.value, M = ea(t.value);
      x ? (d("MOUNT"), t.value ? v() : c = !0) : M === "none" || M === "undefined" || ((R = n.value) == null ? void 0 : R.display) === "none" ? (d("UNMOUNT"), r("leave"), r("after-leave")) : C && N !== M ? (d("ANIMATION_OUT"), r("leave")) : (d("UNMOUNT"), r("after-leave"));
    }
  }, { immediate: !0 });
  const m = (x) => {
    if (x.target !== t.value) return;
    const C = ea(t.value), L = C.includes(CSS.escape(x.animationName)), R = u.value === "mounted" ? "enter" : "leave";
    if (L && (r(`after-${R}`), d("ANIMATION_END"), !a.value)) {
      const N = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", o = s == null ? void 0 : s.setTimeout(() => {
        var M;
        ((M = t.value) == null ? void 0 : M.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = N);
      });
    }
    C === "none" && d("ANIMATION_END");
  }, p = (x) => {
    x.target === t.value && (l.value = ea(t.value));
  }, b = Ce(t, (x, C, L) => {
    x ? (n.value = getComputedStyle(x), x.addEventListener("animationstart", p), x.addEventListener("animationcancel", m), x.addEventListener("animationend", m), L(() => {
      n.value = void 0, o !== void 0 && (s == null || s.clearTimeout(o)), x.removeEventListener("animationstart", p), x.removeEventListener("animationcancel", m), x.removeEventListener("animationend", m);
    }), c && (c = !1, v())) : d("ANIMATION_END");
  }, { immediate: !0 }), w = Ce(u, (x) => {
    l.value = x === "mounted" ? ea(t.value) : "none";
  });
  return $t(() => {
    b(), w(), o !== void 0 && (s == null || s.clearTimeout(o));
  }), { isPresent: U(() => ["mounted", "unmountSuspended"].includes(u.value)) };
}
function ea(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var Ta = /* @__PURE__ */ qe({
  name: "Presence",
  props: {
    present: {
      type: Boolean,
      required: !0
    },
    forceMount: { type: Boolean }
  },
  slots: {},
  setup(e, { slots: t, expose: n }) {
    var d;
    const { present: l, forceMount: a } = ml(e), i = A(), { isPresent: o } = qp(l, i);
    n({ present: o });
    let s = t.default({ present: o.value });
    s = Vs(s || []);
    const u = Et();
    if (s && (s == null ? void 0 : s.length) > 1) {
      const r = (d = u == null ? void 0 : u.parent) != null && d.type.name ? `<${u.parent.type.name} />` : "component";
      throw new Error([
        `Detected an invalid children for \`${r}\` for  \`Presence\` component.`,
        "",
        "Note: Presence works similarly to `v-if` directly, but it waits for animation/transition to finished before unmounting. So it expect only one direct child of valid VNode type.",
        "You can apply a few solutions:",
        ["Provide a single child element so that `presence` directive attach correctly.", "Ensure the first child is an actual element instead of a raw text node or comment node."].map((c) => `  - ${c}`).join(`
`)
      ].join(`
`));
    }
    return () => a.value || l.value || o.value ? we(t.default({ present: o.value })[0], { ref: (r) => {
      const c = gl(r);
      return c ? (typeof (c == null ? void 0 : c.hasAttribute) > "u" || (c != null && c.hasAttribute("data-reka-popper-content-wrapper") ? i.value = c.firstElementChild : i.value = c), c) : (i.value = void 0, c);
    } }) : null;
  }
});
function mc(e) {
  const t = Object.keys(e), n = Hl(), l = It(0);
  let a = !1;
  function i() {
    if (a = !0, !Wt || n && !n.active) return;
    const o = () => Ce(t.map((s) => e[s]), () => {
      l.value++;
    }, {
      flush: "sync",
      once: !0
    });
    n ? n.run(o) : o();
  }
  return () => {
    const o = {};
    if (a) {
      for (const s of t) o[s] = e[s]();
      return o;
    }
    l.value;
    for (const s of t) {
      let u = !1, d;
      Object.defineProperty(o, s, {
        enumerable: !0,
        configurable: !0,
        get() {
          return u || (u = !0, d = e[s](), a || i()), d;
        }
      });
    }
    return o;
  };
}
const [Vn, Mp] = /* @__PURE__ */ Dt("DialogRoot");
var Dp = /* @__PURE__ */ qe({
  inheritAttrs: !1,
  __name: "DialogRoot",
  props: {
    open: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    defaultOpen: {
      type: Boolean,
      required: !1,
      default: !1
    },
    modal: {
      type: Boolean,
      required: !1,
      default: !0
    },
    unmountOnHide: {
      type: Boolean,
      required: !1,
      default: !0
    }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, a = /* @__PURE__ */ _n(n, "open", t, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), i = A(), o = A(), s = A(!1), { modal: u, unmountOnHide: d } = ml(n), r = Vn(null), c = A(0);
    let v;
    if (r) {
      const p = Symbol("nestedDialog");
      Ce([a, c], ([b, w]) => r.onNestedOpenChange(p, w + (b ? 1 : 0)), { immediate: !0 }), Jt(() => r.onNestedOpenChange(p, 0));
    }
    const m = Mp(dc({
      open: a,
      modal: u,
      unmountOnHide: d,
      openModal: () => {
        a.value = !0;
      },
      onOpenChange: (p) => {
        a.value = p;
      },
      onOpenToggle: () => {
        a.value = !a.value;
      },
      contentId: "",
      titleId: "",
      descriptionId: "",
      triggerElement: i,
      contentElement: o,
      overlayPresent: s,
      nestedOpenDialogCount: c,
      onNestedOpenChange: (p, b) => {
        v ?? (v = /* @__PURE__ */ new Map()), b > 0 ? v.set(p, b) : v.delete(p);
        let w = 0;
        for (const k of v.values()) w += k;
        c.value = w;
      }
    }, ["contentId"]));
    return Aa("dialog", m, n), (p, b) => Se(p.$slots, "default", {
      open: S(a),
      close: () => a.value = !1
    });
  }
}), Np = Dp, Lp = /* @__PURE__ */ qe({
  __name: "DialogClose",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "button"
    }
  },
  setup(e) {
    const t = e;
    at();
    const n = Vn();
    return (l, a) => (f(), _(S(tt), He(t, {
      type: e.as === "button" ? "button" : void 0,
      onClick: a[0] || (a[0] = (i) => S(n).onOpenChange(!1))
    }), {
      default: H(() => [Se(l.$slots, "default")]),
      _: 3
    }, 16, ["type"]));
  }
}), Fp = Lp;
const Up = "kept", $l = (e) => e.arg === Up, pc = (e) => ({
  ...e,
  transition: null
}), Wr = (e) => {
  var t;
  return (t = e.transition) != null && t.persisted ? e : pc(e);
}, hc = {
  name: "show",
  beforeMount(e, t, n, l) {
    $l(t) && qt.beforeMount(e, t, Wr(n), l);
  },
  mounted(e, t, n, l) {
    $l(t) && qt.mounted(e, t, Wr(n), l);
  },
  updated(e, t, n, l) {
    var i;
    const a = ((i = l.dirs) == null ? void 0 : i.some((o) => o.dir === hc && $l(o))) ?? !1;
    $l(t) ? a ? qt.updated(e, t, n, l) : qt.beforeMount(e, t, pc(n), null) : a && qt.updated(e, {
      ...t,
      value: !0
    }, n, l);
  },
  beforeUnmount(e, t, n, l) {
    $l(t) && qt.beforeUnmount(e, t, n, l);
  },
  getSSRProps(e) {
    return $l(e) && !e.value ? { style: { display: "none" } } : {};
  }
}, wo = "focusScope.autoFocusOnMount", Co = "focusScope.autoFocusOnUnmount", Kr = {
  bubbles: !1,
  cancelable: !0
}, Go = /* @__PURE__ */ new WeakMap();
function Ll(e) {
  var a;
  const t = e == null ? void 0 : e.ownerDocument;
  if (!t) return !1;
  const n = Go.get(e);
  for (let i = n == null ? void 0 : n.parent; i; i = i.parent) if (i.focusLeftAtUnmount !== void 0) return i.focusLeftAtUnmount;
  let l = t.activeElement;
  for (; (a = l == null ? void 0 : l.shadowRoot) != null && a.activeElement; ) l = l.shadowRoot.activeElement;
  if (!l || l === t.body || l === t.documentElement) return !1;
  for (let i = l; i; i = i.parentElement ?? i.getRootNode().host ?? null) {
    if (i === e) return !1;
    for (let o = Go.get(i); o; o = o.parent) if (o === n) return !1;
  }
  return !0;
}
function Qa(e, t) {
  let n = t;
  for (; n; ) {
    if (e.contains(n)) return !0;
    n = n.getRootNode().host ?? null;
  }
  return !1;
}
function Bp(e, { select: t = !1 } = {}) {
  const n = St();
  for (const l of e)
    if (Ft(l, { select: t }), St() !== n) return !0;
}
function _r(e, t = Jo(e)) {
  const n = Xo(t, e), l = Xo([...t].reverse(), e);
  return [n, l];
}
function Jo(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (l) => {
    if (l.hasAttribute("inert")) return NodeFilter.FILTER_REJECT;
    const a = l.tagName === "INPUT" && l.type === "hidden";
    return jp(l) || l.hidden || a ? NodeFilter.FILTER_SKIP : l.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
  } });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return zp(t, e).sort((l, a) => l.tabIndex === a.tabIndex ? 0 : l.tabIndex === 0 ? 1 : a.tabIndex === 0 ? -1 : l.tabIndex - a.tabIndex);
}
function jp(e) {
  return !!e.disabled || e.matches(":disabled");
}
function Fl(e) {
  return (e == null ? void 0 : e.tagName) === "INPUT" && e.type === "radio";
}
function Yo(e, t) {
  return Fl(e) && Fl(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function zp(e, t) {
  const n = e.filter((a) => Fl(a) && a.checked && a.name !== "" && !Ms(a, { upTo: t }));
  if (!n.length) return e;
  const l = St();
  return e.filter((a) => !Fl(a) || a === l || n.includes(a) || !n.some((i) => Yo(i, a)));
}
function Hp(e, t) {
  let n = e.indexOf(t);
  n === -1 && (n = e.findIndex((a) => Yo(a, t)));
  const l = Fl(t) ? [t] : [];
  return e.filter((a, i) => !Fl(a) || a.name === "" ? i > n : Ms(a, {}) || !a.checked && l.some((o) => Yo(o, a)) ? !1 : (l.push(a), i > n));
}
function Xo(e, t) {
  for (const n of e) if (!Ms(n, { upTo: t })) return n;
}
function Ms(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function Wp(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function Ft(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = St();
    e.focus({ preventScroll: !0 }), e !== n && Wp(e) && t && e.select();
  }
}
const ln = /* @__PURE__ */ Wl({
  layersRoot: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), Kp = "dismissableLayer.pointerDownOutside", _p = "dismissableLayer.focusOutside";
function Gp(e) {
  var n;
  if (typeof e != "object" || e === null) return !1;
  const t = (n = e.ownerDocument) == null ? void 0 : n.defaultView;
  return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function gc(e, t) {
  if (!Gp(t)) return !1;
  if (e.contains(t)) return !0;
  const n = t.closest("[data-dismissable-layer]"), l = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]");
  if (l != null && l.hasAttribute("data-editable-root") && (n != null && n.hasAttribute("data-editable-root")) && ![...ln.layersRoot].some((o) => o.contains(t) && !o.contains(e)))
    return !1;
  const a = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (l === n || a.indexOf(l) < a.indexOf(n)));
}
function Jp(e, t, n = !0, l = () => !0) {
  const a = A(!1), i = A(() => {
  }), o = /* @__PURE__ */ new WeakMap();
  let s = !1, u = [], d = () => {
  };
  function r() {
    s = !1, d();
    const v = u;
    u = [], v.forEach((m) => m());
  }
  function c(v) {
    s ? u.push(v) : v();
  }
  return On((v) => {
    var $;
    if (!Wt || !yt(n)) return;
    const m = (($ = t == null ? void 0 : t.value) == null ? void 0 : $.ownerDocument) ?? globalThis.document, p = () => r(), b = (x) => {
      s && r(), o.set(x, l());
    }, w = async (x) => {
      const C = x.target;
      if (!(!(t != null && t.value) || !C)) {
        if (!(o.get(x) ?? l())) {
          m.removeEventListener("click", i.value), a.value = !1;
          return;
        }
        if (gc(t.value, C)) {
          m.removeEventListener("click", i.value), a.value = !1;
          return;
        }
        if (x.target && !a.value) {
          let N = function() {
            Ts(Kp, e, R);
          };
          var L = N;
          const R = { originalEvent: x };
          if (x.pointerType === "touch") {
            m.removeEventListener("click", i.value), i.value = () => {
              N(), r();
            }, m.addEventListener("click", i.value, { once: !0 }), s = !0, d();
            let M;
            const B = () => {
              window.clearTimeout(M), M = window.setTimeout(r);
            };
            m.addEventListener("click", B, !0), d = () => {
              window.clearTimeout(M), m.removeEventListener("click", B, !0), d = () => {
              };
            };
          } else N();
        } else m.removeEventListener("click", i.value);
        a.value = !1;
      }
    }, k = window.setTimeout(() => {
      m.addEventListener("pointerdown", b, !0), m.addEventListener("pointerdown", w), m.addEventListener("pointercancel", p, !0);
    }, 0);
    v(() => {
      window.clearTimeout(k), m.removeEventListener("pointerdown", b, !0), m.removeEventListener("pointerdown", w), m.removeEventListener("pointercancel", p, !0), m.removeEventListener("click", i.value), s = !1, u = [], d();
    });
  }), {
    onPointerDownCapture: () => {
      yt(n) && (a.value = !0);
    },
    runAfterTouchPress: c
  };
}
function Yp(e, t, n = !0) {
  const l = A(!1);
  return On((a) => {
    var s;
    if (!Wt || !yt(n)) return;
    const i = ((s = t == null ? void 0 : t.value) == null ? void 0 : s.ownerDocument) ?? globalThis.document, o = async (u) => {
      if (!(t != null && t.value)) return;
      await ut(), await ut();
      const d = u.target;
      !t.value || !d || gc(t.value, d) || u.target && !l.value && Ts(_p, e, { originalEvent: u });
    };
    i.addEventListener("focusin", o), a(() => i.removeEventListener("focusin", o));
  }), {
    onFocusCapture: () => {
      yt(n) && (l.value = !0);
    },
    onBlurCapture: () => {
      yt(n) && (l.value = !1);
    }
  };
}
var Xp = /* @__PURE__ */ qe({
  __name: "DismissableLayer",
  props: {
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1,
      default: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    present: {
      type: Boolean,
      required: !1,
      default: !0
    },
    exiting: {
      type: Boolean,
      required: !1,
      default: !1
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "dismiss"
  ],
  setup(e, { emit: t }) {
    const n = e, l = t, a = U(() => n.present && !n.exiting), { forwardRef: i, currentElement: o } = at(), s = U(() => {
      var m;
      return ((m = o.value) == null ? void 0 : m.ownerDocument) ?? globalThis.document;
    }), u = U(() => [...ln.layersRoot].filter((m) => m.ownerDocument === s.value)), d = U(() => [...ln.layersWithOutsidePointerEventsDisabled].filter((m) => m.ownerDocument === s.value)), r = U(() => {
      let m = -1;
      return u.value.forEach((p, b) => {
        d.value.includes(p) && (m = b);
      }), !!o.value && u.value.indexOf(o.value) >= m;
    }), c = Jp(async (m) => {
      const p = [...ln.branches].some((b) => b == null ? void 0 : b.contains(m.target));
      !a.value || p || (l("pointerDownOutside", m), l("interactOutside", m), await ut(), m.defaultPrevented || l("dismiss"));
    }, o, () => a.value, () => r.value), v = Yp((m) => c.runAfterTouchPress(() => {
      const p = [...ln.branches].some((b) => b == null ? void 0 : b.contains(m.target));
      !a.value || p || (l("focusOutside", m), l("interactOutside", m), m.defaultPrevented || l("dismiss"));
    }), o);
    return wa(o, "focus", v.onFocusCapture, { capture: !0 }), wa(o, "blur", v.onBlurCapture, { capture: !0 }), Wm("Escape", (m) => {
      !a.value || !o.value || u.value.at(-1) !== o.value || (l("escapeKeyDown", m), m.defaultPrevented || (m.preventDefault(), l("dismiss")));
    }, { target: () => {
      var m;
      return ((m = s.value) == null ? void 0 : m.defaultView) ?? globalThis.window;
    } }), Ce([
      o,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([m, p, b], w, k) => {
      if (!(!m || !b) && p) {
        const $ = m.ownerDocument;
        Yd($, m), ln.layersWithOutsidePointerEventsDisabled.add(m), k(() => {
          ln.layersWithOutsidePointerEventsDisabled.delete(m), Xd($, m);
        });
      }
    }, { immediate: !0 }), Ce([o, a], ([m, p], b, w) => {
      !m || !p || (ln.layersRoot.add(m), w(() => {
        ln.layersRoot.delete(m);
      }));
    }, { immediate: !0 }), On((m) => {
      m(() => {
        o.value && (ln.layersRoot.delete(o.value), ln.layersWithOutsidePointerEventsDisabled.delete(o.value));
      });
    }), (m, p) => (f(), _(S(tt), {
      ref: S(i),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: on({ pointerEvents: d.value.length ? r.value ? "auto" : "none" : void 0 }),
      onPointerdownCapture: S(c).onPointerDownCapture
    }, {
      default: H(() => [Se(m.$slots, "default")]),
      _: 3
    }, 8, [
      "as-child",
      "as",
      "style",
      "onPointerdownCapture"
    ]));
  }
}), yc = Xp;
const Zp = /* @__PURE__ */ Vm(() => A([]));
function Qp() {
  const e = Zp();
  return {
    add(t) {
      const n = e.value[0];
      t !== n && (n == null || n.pause()), e.value = Gr(e.value, t), e.value.unshift(t), t.resume();
    },
    remove(t) {
      var n;
      e.value = Gr(e.value, t), (n = e.value[0]) == null || n.resume();
    }
  };
}
function Gr(e, t) {
  const n = [...e], l = n.indexOf(t);
  return l !== -1 && n.splice(l, 1), n;
}
const Jr = Symbol("FocusScopeNode");
var eh = /* @__PURE__ */ qe({
  __name: "FocusScope",
  props: {
    loop: {
      type: Boolean,
      required: !1,
      default: !1
    },
    trapped: {
      type: Boolean,
      required: !1,
      default: !1
    },
    present: {
      type: Boolean,
      required: !1,
      default: !0
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  emits: ["mountAutoFocus", "unmountAutoFocus"],
  setup(e, { emit: t }) {
    const n = e, l = t, { currentRef: a, currentElement: i } = at(), o = A(null), s = Qp(), u = { parent: Ln(Jr, void 0) };
    Hi(Jr, u), Ce(i, (p) => {
      p && Go.set(p, u);
    }, { immediate: !0 });
    let d;
    const r = /* @__PURE__ */ Wl({
      paused: !1,
      pause() {
        this.paused = !0, d == null || d();
      },
      resume() {
        this.paused = !1, d == null || d(), c();
      }
    });
    function c() {
      const p = i.value, b = o.value;
      if (!n.trapped || r.paused || !p || b === null) return;
      const w = St();
      if (w && Qa(p, w)) {
        o.value = w;
        return;
      }
      p.contains(b) || Ft(p);
    }
    On((p) => {
      var ue, pe;
      if (!Wt) return;
      const b = i.value;
      if (!n.trapped) return;
      const w = (b == null ? void 0 : b.ownerDocument) ?? document, k = b ? b.getRootNode() : w;
      let $ = [], x;
      function C() {
        $.forEach((Y) => Y.remove()), $ = [];
      }
      function L() {
        const Y = St();
        r.paused || !b || $.length || (Y == null ? void 0 : Y.tagName) !== "IFRAME" || !Qa(b, Y) || (o.value ?? (o.value = Y), $ = [gi("data-reka-focus-scope-guard"), gi("data-reka-focus-scope-guard")], b.before($[0]), b.after($[1]));
      }
      d = () => r.paused ? C() : L();
      function R() {
        clearTimeout(x), x = setTimeout(L, 0);
      }
      function N(Y) {
        const K = Y.target, ee = $.indexOf(K);
        if (C(), !(r.paused || !b))
          if (ee !== -1 && n.loop) {
            const [j, P] = _r(b);
            o.value = (ee === 0 ? P : j) ?? o.value, Ft(o.value, { select: !0 });
          } else b.contains(K) ? o.value = K : Ft(o.value, { select: !0 });
      }
      function M(Y) {
        if (r.paused || !b) return;
        const K = Y.relatedTarget;
        K !== null && (b.contains(K) || Ft(o.value, { select: !0 }));
      }
      function B(Y) {
        Y.some((K) => K.removedNodes.length > 0) && c();
      }
      function W(Y) {
        if (r.paused || !b) return;
        const K = Y.composedPath()[0];
        Qa(b, K) || Ft(o.value, { select: !0 });
      }
      k.addEventListener("focusin", N), k.addEventListener("focusout", M), k !== w && w.addEventListener("focusin", W), (ue = w.defaultView) == null || ue.addEventListener("blur", R), ((pe = St()) == null ? void 0 : pe.tagName) === "IFRAME" && R();
      const ie = new MutationObserver(B);
      b && ie.observe(b, {
        childList: !0,
        subtree: !0
      }), p(() => {
        var Y;
        k.removeEventListener("focusin", N), k.removeEventListener("focusout", M), k !== w && w.removeEventListener("focusin", W), (Y = w.defaultView) == null || Y.removeEventListener("blur", R), clearTimeout(x), d = void 0, C(), ie.disconnect();
      });
    });
    function v(p, b) {
      const w = new CustomEvent(wo, Kr), k = ($) => l("mountAutoFocus", $);
      p.addEventListener(wo, k), p.dispatchEvent(w), p.removeEventListener(wo, k), w.defaultPrevented || (Bp(Jo(p), { select: !0 }), St() === b && Ft(p));
    }
    On(async (p) => {
      const b = i.value;
      let w = !1;
      if (p(() => {
        w = !0;
      }), await ut(), !b || w) return;
      n.present !== !1 && s.add(r);
      const k = St();
      !b.contains(k) && n.present !== !1 && v(b, k), p(() => {
        const x = new CustomEvent(Co, Kr), C = (L) => {
          l("unmountAutoFocus", L);
        };
        b.addEventListener(Co, C), u.focusLeftAtUnmount = Ll(b), b.dispatchEvent(x), b.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          !x.defaultPrevented && !Ll(b) && Ft(k ?? document.body, { select: !0 }), b.removeEventListener(Co, C), s.remove(r), b.removeAttribute("data-focus-scope-unmounting"), u.focusLeftAtUnmount = void 0;
        }, 0);
      });
    }), Ce(() => n.present, async (p, b) => {
      if (!Wt) return;
      if (p === !1 && b === !0) {
        s.remove(r);
        return;
      }
      if (p !== !0 || b !== !1) return;
      s.add(r), await ut();
      const w = i.value;
      if (!w) return;
      const k = St();
      w.contains(k) || v(w, k);
    });
    function m(p) {
      if (!n.loop && !n.trapped || r.paused || p.defaultPrevented) return;
      const b = p.key === "Tab" && !p.altKey && !p.ctrlKey && !p.metaKey, w = St();
      if (b && w) {
        const k = p.currentTarget, $ = Jo(k), [x, C] = _r(k, $);
        if (!(x && C))
          w === k && p.preventDefault();
        else {
          const R = p.shiftKey ? [...$].reverse() : $;
          Xo(Hp(R, w), k) || (p.preventDefault(), n.loop && Ft(p.shiftKey ? C : x, { select: !0 }));
        }
      }
    }
    return (p, b) => (f(), _(S(tt), {
      ref_key: "currentRef",
      ref: a,
      tabindex: "-1",
      "as-child": e.asChild,
      as: e.as,
      onKeydown: m
    }, {
      default: H(() => [Se(p.$slots, "default")]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), bc = eh;
function th(e) {
  return e ? "open" : "closed";
}
const kc = /* @__PURE__ */ new WeakMap(), nh = /* @__PURE__ */ new WeakSet();
function lh(e, t) {
  if (nh.delete(e)) return;
  const n = St();
  n && t && Qa(t, n) || kc.set(e, n && n !== n.ownerDocument.body ? n : null);
}
function wc(e) {
  return kc.get(e) ?? void 0;
}
function yi(e) {
  return [wc(e), e.triggerElement.value].find((t) => t == null ? void 0 : t.isConnected);
}
var ah = /* @__PURE__ */ qe({
  __name: "DialogContentImpl",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    trapFocus: {
      type: Boolean,
      required: !1
    },
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    present: {
      type: Boolean,
      required: !1
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "openAutoFocus",
    "closeAutoFocus"
  ],
  setup(e, { emit: t }) {
    const n = e, l = t, a = Vn(), { forwardRef: i, currentElement: o } = at();
    return cc(a, o), fc(a, o), a.titleId || (a.titleId = In(void 0, "reka-dialog-title")), a.descriptionId || (a.descriptionId = In(void 0, "reka-dialog-description")), Qe(() => {
      a.contentElement = o;
    }), Ce(a.open, (s) => {
      s && Wt && lh(a, o.value);
    }, {
      immediate: !0,
      flush: "sync"
    }), $t(() => {
      a.contentElement === o && (a.contentElement = It());
    }), (s, u) => (f(), _(S(bc), {
      "as-child": "",
      loop: "",
      trapped: n.trapFocus,
      present: n.present,
      onMountAutoFocus: u[5] || (u[5] = (d) => l("openAutoFocus", d)),
      onUnmountAutoFocus: u[6] || (u[6] = (d) => l("closeAutoFocus", d))
    }, {
      default: H(() => [F(S(yc), He({
        id: S(a).contentId,
        ref: S(i),
        as: e.as,
        "as-child": e.asChild,
        present: S(a).open.value && n.present,
        "disable-outside-pointer-events": e.disableOutsidePointerEvents,
        role: "dialog",
        "aria-describedby": S(a).descriptionId,
        "aria-labelledby": S(a).titleId,
        "data-state": S(th)(S(a).open.value),
        "data-nested-dialog-open": S(a).nestedOpenDialogCount.value > 0 ? "" : void 0,
        style: { "--nested-dialogs": S(a).nestedOpenDialogCount.value }
      }, s.$attrs, {
        onDismiss: u[0] || (u[0] = (d) => S(a).onOpenChange(!1)),
        onEscapeKeyDown: u[1] || (u[1] = (d) => l("escapeKeyDown", d)),
        onFocusOutside: u[2] || (u[2] = (d) => l("focusOutside", d)),
        onInteractOutside: u[3] || (u[3] = (d) => l("interactOutside", d)),
        onPointerDownOutside: u[4] || (u[4] = (d) => l("pointerDownOutside", d))
      }), {
        default: H(() => [Se(s.$slots, "default")]),
        _: 3
      }, 16, [
        "id",
        "as",
        "as-child",
        "present",
        "disable-outside-pointer-events",
        "aria-describedby",
        "aria-labelledby",
        "data-state",
        "data-nested-dialog-open",
        "style"
      ])]),
      _: 3
    }, 8, ["trapped", "present"]));
  }
}), Cc = ah, ih = /* @__PURE__ */ qe({
  __name: "DialogContentModal",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    trapFocus: {
      type: Boolean,
      required: !1
    },
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1,
      default: !0
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    present: {
      type: Boolean,
      required: !0
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "openAutoFocus",
    "closeAutoFocus"
  ],
  setup(e, { emit: t }) {
    const n = e, l = t, a = Vn(), i = Rs(!1);
    Ce([
      () => n.present,
      a.overlayPresent,
      a.open
    ], ([c, v, m]) => {
      c ? v ? i.value = !0 : m && (i.value = !1) : i.value = !1;
    }, {
      immediate: !0,
      flush: "post"
    });
    const o = Yi(l), { forwardRef: s, currentElement: u } = at(), d = U(() => a.open.value && n.present ? u.value : void 0);
    wp(d);
    const r = U(() => {
      const { present: c, ...v } = n;
      return v;
    });
    return Ce(() => n.present, (c, v) => {
      !c && v && !Ll(a.contentElement.value ?? null) && Ft(yi(a));
    }), (c, v) => (f(), _(Cc, He({
      ...r.value,
      ...S(o)
    }, {
      ref: S(s),
      present: e.present,
      "trap-focus": S(a).open.value,
      "disable-outside-pointer-events": n.disableOutsidePointerEvents,
      onCloseAutoFocus: v[0] || (v[0] = (m) => {
        m.defaultPrevented || (m.preventDefault(), S(Ll)(m.target) || S(Ft)(S(yi)(S(a))));
      }),
      onPointerDownOutside: v[1] || (v[1] = (m) => {
        const p = m.detail.originalEvent, b = p.button === 0 && p.ctrlKey === !0;
        (p.button === 2 || b) && m.preventDefault();
      }),
      onFocusOutside: v[2] || (v[2] = (m) => {
        m.preventDefault();
      })
    }), {
      default: H(() => [Se(c.$slots, "default")]),
      _: 3
    }, 16, [
      "present",
      "trap-focus",
      "disable-outside-pointer-events"
    ]));
  }
}), oh = ih, sh = /* @__PURE__ */ qe({
  __name: "DialogContentNonModal",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    trapFocus: {
      type: Boolean,
      required: !1
    },
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    present: {
      type: Boolean,
      required: !0
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "openAutoFocus",
    "closeAutoFocus"
  ],
  setup(e, { emit: t }) {
    const n = e, a = Yi(t);
    at();
    const i = Vn(), o = A(!1), s = A(!1), u = U(() => {
      const { present: d, ...r } = n;
      return r;
    });
    return Ce(() => n.present, (d, r) => {
      !d && r && (!o.value && !Ll(i.contentElement.value ?? null) && Ft(yi(i)), o.value = !1, s.value = !1);
    }), (d, r) => (f(), _(Cc, He({
      ...u.value,
      ...S(a)
    }, {
      present: e.present,
      "trap-focus": !1,
      "disable-outside-pointer-events": !1,
      onCloseAutoFocus: r[0] || (r[0] = (c) => {
        c.defaultPrevented || (!o.value && !S(Ll)(c.target) && S(Ft)(S(yi)(S(i))), c.preventDefault()), o.value = !1, s.value = !1;
      }),
      onInteractOutside: r[1] || (r[1] = (c) => {
        c.defaultPrevented || (o.value = !0, c.detail.originalEvent.type === "pointerdown" && (s.value = !0));
        const v = c.target;
        [S(i).triggerElement.value, S(wc)(S(i))].some((p) => p == null ? void 0 : p.contains(v)) && c.preventDefault(), c.detail.originalEvent.type === "focusin" && s.value && c.preventDefault();
      })
    }), {
      default: H(() => [Se(d.$slots, "default")]),
      _: 3
    }, 16, ["present"]));
  }
}), rh = sh, uh = /* @__PURE__ */ qe({
  __name: "DialogContent",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "openAutoFocus",
    "closeAutoFocus"
  ],
  setup(e, { emit: t }) {
    const n = e, l = t, a = Vn(), i = Yi(l), { forwardRef: o } = at(), s = U(() => n.forceMount || !a.unmountOnHide.value), u = U(() => !n.forceMount && !a.unmountOnHide.value), d = U(() => u.value ? "kept" : null), r = U(() => a.modal.value ? oh : rh);
    return (c, v) => (f(), _(S(Ta), {
      present: S(a).open.value,
      "force-mount": s.value
    }, {
      default: H(({ present: m }) => [xe((f(), _(Oa(r.value), He({
        ref: S(o),
        present: s.value ? m : !0
      }, {
        ...n,
        ...S(i),
        ...c.$attrs
      }), {
        default: H(() => [Se(c.$slots, "default")]),
        _: 3
      }, 16, ["present"])), [[
        S(hc),
        u.value ? m : !0,
        d.value
      ]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), dh = uh, ch = /* @__PURE__ */ qe({
  __name: "DialogOverlayImpl",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    present: {
      type: Boolean,
      required: !1,
      default: !0
    }
  },
  setup(e) {
    const t = e, n = Vn(), l = Rs(t.present);
    return Ce(() => t.present, (a) => l.value = a), Ce(() => t.present || n.open.value, (a) => n.overlayPresent.value = a, { immediate: !0 }), Jt(() => n.overlayPresent.value = !1), at(), (a, i) => (f(), _(S(tt), {
      as: e.as,
      "as-child": e.asChild,
      "data-state": S(n).open.value ? "open" : "closed",
      style: { "pointer-events": "auto" },
      onPointerdown: i[0] || (i[0] = Ue(() => {
      }, [
        "left",
        "self",
        "prevent"
      ]))
    }, {
      default: H(() => [Se(a.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-state"
    ]));
  }
}), fh = ch, vh = /* @__PURE__ */ qe({
  __name: "DialogOverlay",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  setup(e) {
    const t = e, n = Vn(), { forwardRef: l } = at(), a = U(() => t.forceMount || !n.unmountOnHide.value);
    return (i, o) => {
      var s;
      return (s = S(n)) != null && s.modal.value ? (f(), _(S(Ta), {
        key: 0,
        present: S(n).open.value,
        "force-mount": a.value
      }, {
        default: H(({ present: u }) => [xe(F(fh, He(i.$attrs, {
          ref: S(l),
          as: e.as,
          "as-child": e.asChild,
          present: a.value ? u : !0
        }), {
          default: H(() => [Se(i.$slots, "default")]),
          _: 3
        }, 16, [
          "as",
          "as-child",
          "present"
        ]), [[qt, e.forceMount || S(n).unmountOnHide.value || u]])]),
        _: 3
      }, 8, ["present", "force-mount"])) : D("v-if", !0);
    };
  }
}), mh = vh, ph = /* @__PURE__ */ qe({
  __name: "Teleport",
  props: {
    to: {
      type: null,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    defer: {
      type: Boolean,
      required: !1
    },
    forceMount: {
      type: Boolean,
      required: !1
    }
  },
  setup(e) {
    const t = e, n = Kl({}), l = U(() => {
      var i;
      return t.to ?? ((i = n.teleportTo) == null ? void 0 : i.value) ?? "body";
    }), a = /* @__PURE__ */ Jd();
    return Aa("portal", t, t), (i, o) => S(a) || e.forceMount ? (f(), _(Ui, {
      key: 0,
      to: l.value,
      disabled: e.disabled,
      defer: e.defer
    }, [Se(i.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : D("v-if", !0);
  }
}), Sc = ph, hh = /* @__PURE__ */ qe({
  __name: "DialogPortal",
  props: {
    to: {
      type: null,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    defer: {
      type: Boolean,
      required: !1
    },
    forceMount: {
      type: Boolean,
      required: !1
    }
  },
  setup(e) {
    const t = e;
    return (n, l) => (f(), _(S(Sc), vl(Yn(t)), {
      default: H(() => [Se(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), gh = hh, yh = /* @__PURE__ */ qe({
  __name: "DialogTitle",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "h2"
    }
  },
  setup(e) {
    const t = e, n = Vn();
    return rc(n, "titleId"), at(), (l, a) => (f(), _(S(tt), He(t, { id: S(n).titleId }), {
      default: H(() => [Se(l.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), Yr = yh;
const Xi = "data-reka-collection-item", xc = `[${Xi}]`, Zo = "data-disabled";
function bh(e) {
  return e.getAttribute(Zo) !== "";
}
function kh(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (n.nodeType === 1 && (n.hasAttribute(Xi) || n.querySelector(xc))) return !0;
  }
  return !1;
}
function wh(e) {
  for (let t = 0; t < e.length; t++) if (e[t].nodeType === 1) return !0;
  return !1;
}
let Xr, Ua = !1;
function Ch(e) {
  const t = typeof MutationObserver > "u" ? void 0 : MutationObserver;
  if (t !== Xr && (Xr = t, Ua = !1, t))
    try {
      const n = e.ownerDocument, l = n.createElement("div"), a = new t(() => {
      });
      a.observe(l, { childList: !0 }), l.appendChild(n.createElement("div"));
      const i = a.takeRecords();
      a.disconnect(), Ua = i.length === 1 && i[0].addedNodes.length === 1;
    } catch {
      Ua = !1;
    }
  return Ua ? t : void 0;
}
function Sh(e, t) {
  let n = null, l = [], a = null, i = !1, o = null, s, u = null;
  function d() {
    n = null, a = null, l = [];
  }
  function r() {
    if (d(), u) {
      try {
        o.disconnect();
      } catch {
      }
      u = null;
    }
  }
  function c(b) {
    for (let w = 0; w < b.length; w++) {
      const k = b[w];
      if (k.type === "attributes") {
        if (k.attributeName === Zo) {
          a = null;
          continue;
        }
      } else if (!kh(k.addedNodes) && !wh(k.removedNodes)) continue;
      d();
      return;
    }
  }
  function v(b) {
    const w = Xe(e.value), k = b.querySelectorAll(xc), $ = [];
    for (let x = 0; x < k.length; x++) w.has(k[x]) && $.push(k[x]);
    if (i = $.length === w.size, i) l = $;
    else {
      const x = new Set($);
      l = [];
      for (const C of w.keys()) x.has(C) || l.push(C);
      for (let C = 0; C < $.length; C++) l.push($[C]);
    }
    n = l.map((x) => /* @__PURE__ */ Wl(w.get(x))), a = null;
  }
  function m() {
    const b = [];
    for (let w = 0; w < l.length; w++) bh(l[w]) && b.push(n[w]);
    return b;
  }
  function p(b = !1) {
    const w = t.value;
    if (!w)
      return u && r(), [];
    const k = e.value.size, $ = Ch(w);
    if (!$) {
      u && r(), v(w);
      const x = b ? n : m();
      return d(), x;
    }
    if (u !== w || s !== $)
      r(), s !== $ && (o = new $(c), s = $), o.observe(w, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: [Xi, Zo]
      }), u = w;
    else {
      const x = o.takeRecords();
      x.length && c(x);
    }
    return (!n || n.length !== k) && v(w), b ? n.slice() : i ? (a ?? (a = m())).slice() : m();
  }
  return {
    getItems: p,
    invalidate: d,
    reset: r
  };
}
function $c() {
  const e = A(/* @__PURE__ */ new Map()), t = A(), n = Sh(e, t), l = (d, r = !1) => {
    if (!t.value) return;
    const c = e.value.get(d);
    return c && (r || c.ref.dataset.disabled !== "") ? c : void 0;
  }, a = /* @__PURE__ */ qe({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(d, { slots: r, attrs: c }) {
      const { primitiveElement: v, currentElement: m } = Gn();
      return Ce(m, () => {
        t.value = m.value, n.reset();
      }), Jt(() => {
        t.value === m.value && (t.value = void 0, n.reset());
      }), () => we(Ur, {
        ref: v,
        ...c
      }, r);
    }
  });
  function i(d, r) {
    let c;
    function v() {
      c && (e.value.delete(c), n.invalidate(), c = void 0);
    }
    function m() {
      const p = d.value ?? void 0;
      p !== c && (v(), p && (c = Do(p), e.value.set(c, {
        ref: p,
        get value() {
          return r();
        }
      }), n.invalidate()));
    }
    Qe(m), rl(m), Jt(v);
  }
  const o = /* @__PURE__ */ qe({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(d, { slots: r, attrs: c }) {
      const { primitiveElement: v, currentElement: m } = Gn();
      return On((p) => {
        if (m.value) {
          const b = Do(m.value);
          e.value.set(b, {
            ref: m.value,
            value: d.value
          }), n.invalidate(), p(() => {
            e.value.delete(b), n.invalidate();
          });
        }
      }), () => we(Ur, {
        ...c,
        [Xi]: "",
        ref: v
      }, r);
    }
  }), s = U(() => Array.from(e.value.values())), u = U(() => e.value.size);
  return {
    collectionRef: t,
    itemMap: e,
    order: n,
    registerItem: i,
    api: {
      getItems: n.getItems,
      getItem: l,
      reactiveItems: s,
      itemMapSize: u,
      CollectionSlot: a,
      CollectionItem: o
    }
  };
}
function xh(e) {
  return Ln(`${e}CollectionProvider`) ?? $c();
}
function Ds(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, l = `${t}CollectionProvider`;
  let a;
  if (n) {
    a = $c(), Hi(l, a);
    const { order: c } = a;
    $a(c.reset);
  } else a = xh(t);
  const { getItems: i, getItem: o, reactiveItems: s, itemMapSize: u, CollectionSlot: d, CollectionItem: r } = a.api;
  return {
    getItems: i,
    getItem: o,
    reactiveItems: s,
    itemMapSize: u,
    CollectionSlot: d,
    CollectionItem: r
  };
}
const Zr = /* @__PURE__ */ new Set();
var Ec = class {
  constructor(e, t) {
    Zt(this, "strong");
    Zt(this, "weak");
    /** The raw current key (single) or key set (multiple). */
    Zt(this, "current");
    /** Tracked by readers that hold no cell. */
    Zt(this, "currentRef");
    Zt(this, "activeRef");
    /** Watches the source on first use (see `createKeyedSelector`). */
    Zt(this, "pending");
    /** `true` while `update` runs, and the source a call made meanwhile asked for. */
    Zt(this, "updating", !1);
    Zt(this, "queued");
    this.multiple = e, arguments.length > 1 && this.start(t);
  }
  start(e) {
    this.current = e, this.currentRef = It(e), this.activeRef = It(this.isActive(e));
  }
  /** Starts a lazy selector: its first reader pays for the watcher and refs. */
  init() {
    const e = this.pending;
    e && (this.pending = void 0, e());
  }
  isActive(e) {
    return this.multiple ? !!e && e.size > 0 : e != null;
  }
  matches(e, t) {
    return e == null ? !1 : this.multiple ? e.has(t) : e === t;
  }
  cell(e) {
    var t, n;
    return typeof e == "object" || typeof e == "function" ? (t = this.weak) == null ? void 0 : t.get(e) : (n = this.strong) == null ? void 0 : n.get(e);
  }
  get active() {
    return this.init(), this.activeRef.value;
  }
  is(e) {
    if (e == null) return !1;
    this.init();
    const t = this.cell(e);
    return t ? t.ref.value : this.matches(this.currentRef.value, e);
  }
  hold(e) {
    this.init();
    const t = this.cell(e);
    if (t) {
      t.holders++;
      return;
    }
    const n = {
      ref: It(this.matches(this.current, e)),
      holders: 1
    };
    typeof e == "object" || typeof e == "function" ? (this.weak ?? (this.weak = /* @__PURE__ */ new WeakMap())).set(e, n) : (this.strong ?? (this.strong = /* @__PURE__ */ new Map())).set(e, n);
  }
  release(e) {
    const t = this.cell(e);
    !t || --t.holders > 0 || (typeof e == "object" || typeof e == "function" ? this.weak.delete(e) : this.strong.delete(e));
  }
  flip(e, t) {
    if (e == null) return;
    const n = this.cell(e);
    n && (n.ref.value = t);
  }
  /**
  * Moves the cells and refs from the current source to `next`.
  *
  * A reader that runs synchronously on a flip may change the source again, which calls this
  * again before the first call is done. That call only records its source: the running one
  * applies it once its own flips are out, so cells and refs always end on the latest source,
  * never on the one an interrupted call started with.
  */
  update(e) {
    if (this.queued = { next: e }, !this.updating) {
      this.updating = !0;
      try {
        let t;
        for (; t = this.queued; )
          this.queued = void 0, this.apply(t.next);
      } finally {
        this.updating = !1, this.queued = void 0;
      }
    }
  }
  apply(e) {
    const t = this.current;
    if (this.current = e, this.multiple) {
      const n = t ?? Zr, l = e ?? Zr;
      for (const a of n) l.has(a) || this.flip(a, !1);
      for (const a of l) n.has(a) || this.flip(a, !0);
    } else t !== e && (this.flip(t, !1), this.flip(e, this.matches(e, e)));
    this.currentRef.value = e, this.activeRef.value = this.isActive(e);
  }
};
function $h(e) {
  return Oc(new Ec(!1), e);
}
function Oc(e, t, n) {
  const l = Hl();
  return e.pending = () => {
    let a = !1;
    const i = () => Ce(t, (o) => {
      if (!a) {
        a = !0, e.start(o);
        return;
      }
      e.update(o), n == null || n(e.current);
    }, {
      flush: "sync",
      immediate: !0
    });
    l ? l.run(i) : i();
  }, e;
}
var Ic = class {
  constructor(e) {
    Zt(this, "key");
    this.selector = e;
  }
  read(e) {
    return this.set(e), this.selector.is(e);
  }
  set(e) {
    const t = this.key;
    e !== t && (e != null && this.selector.hold(e), t != null && this.selector.release(t), this.key = e);
  }
  release() {
    this.set(void 0);
  }
};
function Eh(e, t) {
  const n = new Ic(e);
  return Hl() && $a(() => n.release()), () => n.key == null && !e.active ? !1 : n.read(t() ?? null);
}
var Oh = /* @__PURE__ */ qe({
  __name: "VisuallyHidden",
  props: {
    feature: {
      type: String,
      required: !1,
      default: "focusable"
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "span"
    }
  },
  setup(e) {
    const t = e;
    function n(l) {
      const { name: a } = l;
      return (t.feature === "fully-hidden" || String(l["aria-hidden"]) === "true") && typeof a == "string" && a ? a : void 0;
    }
    return (l, a) => (f(), _(S(tt), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": n(l.$attrs),
      "aria-hidden": e.feature === "fully-hidden" ? "true" : void 0,
      "data-hidden": e.feature === "fully-hidden" ? "" : void 0,
      tabindex: e.feature === "fully-hidden" ? "-1" : void 0,
      style: {
        position: "absolute",
        border: 0,
        width: "1px",
        height: "1px",
        padding: 0,
        margin: "-1px",
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        clipPath: "inset(50%)",
        whiteSpace: "nowrap",
        wordWrap: "normal",
        top: "-1px",
        left: "-1px"
      }
    }, {
      default: H(() => [Se(l.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "aria-label",
      "aria-hidden",
      "data-hidden",
      "tabindex"
    ]));
  }
}), Ih = Oh, Ph = /* @__PURE__ */ qe({
  inheritAttrs: !1,
  __name: "VisuallyHiddenInputBubble",
  props: {
    name: {
      type: String,
      required: !0
    },
    value: {
      type: null,
      required: !0
    },
    checked: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    required: {
      type: Boolean,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    feature: {
      type: String,
      required: !1,
      default: "fully-hidden"
    }
  },
  setup(e) {
    const t = e, { primitiveElement: n, currentElement: l } = Gn(), a = U(() => t.checked ?? t.value);
    return Ce(a, (i, o) => {
      if (!l.value) return;
      const s = l.value, u = window.HTMLInputElement.prototype, d = t.checked === void 0 ? "value" : "checked", c = Object.getOwnPropertyDescriptor(u, d).set;
      if (c && i !== o) {
        const v = new Event("input", { bubbles: !0 }), m = new Event("change", { bubbles: !0 });
        c.call(s, i ?? ""), s.dispatchEvent(v), s.dispatchEvent(m);
      }
    }, { flush: "post" }), (i, o) => (f(), _(Ih, He({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...i.$attrs
    }, { as: "input" }), null, 16));
  }
}), Qr = Ph, Ah = /* @__PURE__ */ qe({
  inheritAttrs: !1,
  __name: "VisuallyHiddenInput",
  props: {
    name: {
      type: String,
      required: !0
    },
    value: {
      type: null,
      required: !0
    },
    checked: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    required: {
      type: Boolean,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    feature: {
      type: String,
      required: !1,
      default: "fully-hidden"
    }
  },
  setup(e) {
    const t = e, n = U(() => typeof t.value == "object" && Array.isArray(t.value) && t.value.length === 0 && t.required), l = U(() => typeof t.value == "string" || typeof t.value == "number" || typeof t.value == "boolean" || t.value === null || t.value === void 0 ? [{
      name: t.name,
      value: t.value
    }] : typeof t.value == "object" && Array.isArray(t.value) ? t.value.flatMap((a, i) => a !== null && typeof a == "object" ? Object.entries(a).map(([o, s]) => ({
      name: `${t.name}[${i}][${o}]`,
      value: s
    })) : {
      name: `${t.name}[${i}]`,
      value: a
    }) : t.value !== null && typeof t.value == "object" && !Array.isArray(t.value) ? Object.entries(t.value).map(([a, i]) => ({
      name: `${t.name}[${a}]`,
      value: i
    })) : []);
    return (a, i) => n.value ? (f(), _(Qr, He({ key: e.name }, {
      ...t,
      ...a.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (f(!0), y(J, { key: 1 }, ve(l.value, (o) => (f(), _(Qr, He({ key: o.name }, { ref_for: !0 }, {
      ...t,
      ...a.$attrs
    }, {
      name: o.name,
      value: o.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), Pc = Ah;
function ei(e, t, n) {
  return e === void 0 ? !1 : Array.isArray(e) ? e.some((l) => Il(l, t, n)) : Il(e, t, n);
}
function Il(e, t, n) {
  return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? (e == null ? void 0 : e[n]) === (t == null ? void 0 : t[n]) : Fn(e, t);
}
const Th = /* @__PURE__ */ new Set([
  "[object Object]",
  "[object Array]",
  "[object Map]",
  "[object Set]"
]);
function ti(e, t, n) {
  if (e === null || typeof e != "object" || t.has(e)) return !0;
  const l = Object.prototype.toString.call(e);
  if (!Th.has(l) || n && !Nn(e)) return !1;
  if (t.add(e), l === "[object Map]") {
    for (const [i, o] of e) if (!ti(i, t, n) || !ti(o, t, n)) return !1;
    return !0;
  }
  const a = l === "[object Object]" ? Object.values(e) : e;
  for (const i of a) if (!ti(i, t, n)) return !1;
  return !0;
}
function eu(e, t, n) {
  if (e === void 0) return null;
  if (typeof t != "function") {
    if (typeof t == "string") {
      if (typeof e == "string") return n ? `s:${e}` : void 0;
      if (n && e !== null && typeof e == "object" && !Nn(e)) return;
      const l = e == null ? void 0 : e[t];
      switch (typeof l) {
        case "undefined":
          return "k:u";
        case "string":
          return `k:s:${l}`;
        case "boolean":
          return `k:b:${l}`;
        case "bigint":
          return `k:i:${l}`;
        case "number":
          return Number.isNaN(l) ? void 0 : `k:d:${l}`;
        default:
          return l === null ? "k:n" : void 0;
      }
    }
    if (typeof e == "string") return `s:${e}`;
    try {
      return ti(e, /* @__PURE__ */ new Set(), n) ? `h:${Ho(e)}` : void 0;
    } catch {
      return;
    }
  }
}
var Vh = class {
  constructor(e, t) {
    Zt(this, "selector");
    /** `false` while the model holds a value without an exact key. */
    Zt(this, "keyed");
    if (this.model = e, this.by = t, typeof t == "function" || !Wt) return;
    const n = this.selector = new Ec(!0);
    Oc(n, () => this.modelKeys(), (a) => {
      this.keyed.value = a !== null;
    });
    const l = n.pending;
    n.pending = () => {
      l(), this.keyed = It(n.current !== null);
    };
  }
  /** The model's keys, or `null` when one of its values has no exact key. */
  modelKeys() {
    const e = this.model(), t = /* @__PURE__ */ new Set();
    for (const n of Array.isArray(e) ? e : [e]) {
      const l = eu(n, this.by, !0);
      if (l === void 0) return null;
      l !== null && t.add(l);
    }
    return t;
  }
  /** A reader's hold for `isSelected`; `release()` it when the reader unmounts. */
  createHold() {
    return this.selector && new Ic(this.selector);
  }
  /** Tracked: whether `value` is (part of) the selection, matched with `by`. */
  isSelected(e, t) {
    const n = this.selector;
    if (!n) return ei(this.model(), e, this.by);
    if (n.init(), !this.keyed.value)
      return t == null || t.release(), ei(this.model(), e, this.by);
    if ((t == null ? void 0 : t.key) == null && !n.active) return !1;
    const l = eu(e, this.by, !1);
    return l === null ? (t == null || t.release(), !1) : l === void 0 ? (t == null || t.release(), ei(this.model(), e, this.by)) : t ? t.read(l) : n.is(l);
  }
};
const Rh = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function qh(e, t) {
  return t !== "rtl" ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
function Mh(e, t, n) {
  const l = qh(e.key, n);
  if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(l)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(l)))
    return Rh[l];
}
const [Zi, Dh] = /* @__PURE__ */ Dt("ListboxRoot"), [Nh, Ac] = /* @__PURE__ */ Dt("ListboxHighlightScroll");
var Lh = /* @__PURE__ */ qe({
  __name: "ListboxRoot",
  props: {
    modelValue: {
      type: null,
      required: !1
    },
    defaultValue: {
      type: null,
      required: !1
    },
    multiple: {
      type: Boolean,
      required: !1
    },
    max: {
      type: Number,
      required: !1,
      default: 0
    },
    orientation: {
      type: String,
      required: !1,
      default: "vertical"
    },
    dir: {
      type: String,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    selectionBehavior: {
      type: String,
      required: !1,
      default: "toggle"
    },
    highlightOnHover: {
      type: Boolean,
      required: !1
    },
    loop: {
      type: Boolean,
      required: !1
    },
    by: {
      type: [String, Function],
      required: !1
    },
    keepFocusOnValueChange: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    name: {
      type: String,
      required: !1
    },
    required: {
      type: Boolean,
      required: !1
    }
  },
  emits: [
    "update:modelValue",
    "highlight",
    "entryFocus",
    "leave",
    "invalid"
  ],
  setup(e, { expose: t, emit: n }) {
    const l = e, a = n, { multiple: i, max: o, highlightOnHover: s, loop: u, orientation: d, disabled: r, selectionBehavior: c, dir: v } = ml(l), { getItems: m, getItem: p } = Ds({ isProvider: !0 }), { handleTypeaheadSearch: b } = Tp(), { primitiveElement: w, currentElement: k } = Gn(), $ = Cp(), x = qs(v), C = Nh(null);
    Ac({
      suppressHighlightScroll: A(!1),
      onHighlightScrollRequest: () => {
      }
    });
    const L = ec(k), R = A(), N = A(!1), M = A(!0), B = /* @__PURE__ */ _n(l, "modelValue", a, {
      defaultValue: l.defaultValue ?? (i.value ? [] : void 0),
      passive: l.modelValue === void 0,
      deep: !0
    }), W = new Vh(() => B.value, l.by), ie = mc({ modelValue: () => B.value });
    function ue(te) {
      return !i.value || !o.value || te.length <= o.value ? !1 : (a("invalid", te[o.value]), !0);
    }
    function pe(te) {
      if (l.multiple) {
        const me = Array.isArray(B.value) ? [...B.value] : [], re = me.findIndex((Ae) => Il(Ae, te, l.by));
        if (l.selectionBehavior === "toggle" && re === -1 && ue([...me, te])) return !1;
        N.value = !0, l.selectionBehavior === "toggle" ? (re === -1 ? me.push(te) : me.splice(re, 1), B.value = me) : (B.value = [te], R.value = te);
      } else
        N.value = !0, l.selectionBehavior === "toggle" && Il(B.value, te, l.by) ? B.value = void 0 : B.value = te;
      return setTimeout(() => {
        N.value = !1;
      }, 1), !0;
    }
    const Y = A(null), K = $h(() => Y.value), ee = A(null), j = A(!1), P = A(!1);
    let V = 0, E;
    const I = /* @__PURE__ */ Xa(), Q = /* @__PURE__ */ Xa(), Ne = /* @__PURE__ */ Xa();
    function Me() {
      return m().map((te) => te.ref);
    }
    function $e(te, me = !0, re) {
      if (!te) return;
      Y.value = te;
      const Ae = (C == null ? void 0 : C.suppressHighlightScroll.value) ?? !1;
      (re ?? M.value) && (Ae ? Y.value.focus({ preventScroll: !0 }) : Y.value.focus()), Ae ? C == null || C.onHighlightScrollRequest(me ? () => {
        const je = Y.value;
        je != null && je.isConnected && je.scrollIntoView({ block: "nearest" });
      } : void 0) : me && Y.value.scrollIntoView({ block: "nearest" });
      const Ie = p(te);
      a("highlight", Ie);
    }
    function We() {
      V++, E = void 0;
    }
    function ce(te) {
      var T;
      if (V !== te) return;
      const me = E;
      if (!me || me.token !== te) return;
      E = void 0;
      const re = k.value, Ae = St(), Ie = !Ae || Ae === document.body || Ae === document.documentElement, je = !!me.activeElement && me.selectedElement.contains(me.activeElement);
      if (j.value || r.value || !M.value || !(re != null && re.isConnected) || !Ie || !je || me.selectedElement.isConnected || Y.value && Y.value !== me.selectedElement) return;
      const Ye = m(), ct = me.candidates.findIndex((O) => O.ref === me.selectedElement);
      if (ct === -1) return;
      (ee.value === me.selectedElement || !((T = ee.value) != null && T.isConnected)) && (ee.value = null);
      const Ct = (O) => {
        const Z = Ye.find((Oe) => Il(Oe.value, O.value, l.by));
        return Z != null && Z.ref.isConnected ? Z : void 0;
      }, Fe = [...me.candidates.slice(ct + 1), ...me.candidates.slice(0, ct).reverse()];
      let ne;
      for (const O of Fe) {
        const Z = Ct(O);
        if (Z) {
          ne = Z;
          break;
        }
      }
      ne && $e(ne.ref);
    }
    function Ke(te, me) {
      const re = ++V;
      E = void 0;
      const Ae = St(), Ie = !!Ae && te.contains(Ae), je = Ie && !j.value && !r.value && M.value && (te != null && te.isConnected) ? m(!0) : [], Ye = Ie && je.some((Ct) => Ct.ref === te) ? {
        token: re,
        selectedElement: te,
        candidates: je.map((Ct) => ({
          ref: Ct.ref,
          value: Ct.value
        })),
        activeElement: Ae
      } : void 0;
      if (!me()) {
        V === re && (E = void 0, $e(te));
        return;
      }
      if (V !== re) return;
      const ct = St() !== Ae;
      ct || $e(te), Ye && !ct && V === re && (E = Ye, ut(() => ce(re)));
    }
    function he(te, me = {}) {
      const re = me.focus === !1 ? !1 : void 0;
      if (j.value) Ne.trigger({
        value: te,
        focus: re
      });
      else {
        const Ae = m().find((Ie) => Il(Ie.value, te, l.by));
        Ae && $e(Ae.ref, !0, re);
      }
    }
    function le(te) {
      if (Y.value && Y.value.isConnected) {
        if (te.ctrlKey || te.metaKey || te.altKey) return;
        te.preventDefault(), te.stopPropagation(), P.value || Y.value.click();
      }
    }
    function fe(te) {
      if (M.value) {
        if (N.value = !0, j.value) Q.trigger(te);
        else {
          const me = te.altKey || te.ctrlKey || te.metaKey;
          if (me && te.key === "a" && i.value) {
            const re = m(), Ae = re.map((je) => je.value);
            te.preventDefault(), ue(Ae) || (B.value = [...Ae]);
            const Ie = re.at(-1);
            Ie && $e(Ie.ref);
          } else if (!me && te.key.length === 1) {
            const re = b(te.key, m());
            re && $e(re);
          }
        }
        setTimeout(() => {
          N.value = !1;
        }, 1);
      }
    }
    function q() {
      P.value = !0;
    }
    function z() {
      ut(() => {
        P.value = !1;
      });
    }
    function X() {
      ut(() => {
        const te = new KeyboardEvent("keydown", { key: "PageUp" });
        ye(te);
      });
    }
    function de(te) {
      We();
      const me = Y.value;
      me != null && me.isConnected && (ee.value = me), Y.value = null, a("leave", te);
    }
    async function ae(te) {
      const me = te.relatedTarget || te.target;
      await ut();
      const re = k.value;
      Y.value && re && !re.contains(me) && !re.contains(St()) && de(te);
    }
    function oe(te) {
      var re, Ae;
      We();
      const me = new CustomEvent("listbox.entryFocus", {
        bubbles: !1,
        cancelable: !0
      });
      if ((re = te.currentTarget) == null || re.dispatchEvent(me), a("entryFocus", me), !me.defaultPrevented)
        if (ee.value) $e(ee.value);
        else {
          const Ie = (Ae = Me()) == null ? void 0 : Ae[0];
          $e(Ie);
        }
    }
    function ke(te) {
      const me = m(!0).map((je) => je.ref), re = te === "next" ? me.at(-1) : me[0];
      if (!re) return !1;
      const Ae = Number(re.getAttribute("aria-posinset")), Ie = Number(re.getAttribute("aria-setsize"));
      return te === "next" ? Ae === Ie : Ae === 1;
    }
    function ye(te) {
      const me = Mh(te, d.value, x.value);
      if (!me) return;
      let re = Me();
      if (Y.value) {
        if (me === "last") re.reverse();
        else if (me === "prev" || me === "next") {
          me === "prev" && re.reverse();
          const Ae = re.indexOf(Y.value), Ie = u.value && Ae === re.length - 1;
          if (Ie && j.value) {
            if (ke(me)) {
              const je = me === "next" ? $.HOME : $.END;
              return Q.trigger(new KeyboardEvent("keydown", {
                key: je,
                shiftKey: te.shiftKey
              }));
            }
            re = [];
          } else re = Ie ? re.slice(0, 1) : re.slice(Ae + 1);
        }
        ge(te, re[0]);
      }
      if (re.length) {
        const Ae = !Y.value && me === "prev" ? re.length - 1 : 0;
        $e(re[Ae]);
      }
      if (j.value) return Q.trigger(te);
    }
    function ge(te, me) {
      var Ae, Ie, je;
      if (!(j.value || l.selectionBehavior !== "replace" || !i.value || !Array.isArray(B.value) || (te.altKey || te.ctrlKey || te.metaKey) && !te.shiftKey) && te.shiftKey) {
        const Ye = m().filter((Fe) => Fe.ref.dataset.disabled !== "");
        let ct = (Ae = Ye.find((Fe) => Fe.ref === me)) == null ? void 0 : Ae.value;
        if (te.key === $.END ? ct = (Ie = Ye.at(-1)) == null ? void 0 : Ie.value : te.key === $.HOME && (ct = (je = Ye[0]) == null ? void 0 : je.value), ct === void 0 || R.value === void 0) return;
        const Ct = Em(Ye.map((Fe) => Fe.value), R.value, ct);
        ue(Ct) || (B.value = Ct);
      }
    }
    function se(te, me = !0) {
      return Ve(te, me, !1);
    }
    async function Ve(te, me, re, Ae) {
      if (Wt && (await ut(), !(Ae != null && Ae())))
        if (j.value) I.trigger({
          event: te,
          scroll: me,
          keepFocus: re,
          isStale: Ae
        });
        else {
          const Ie = Me(), je = Ie.find((ct) => ct.dataset.state === "checked"), Ye = me ? void 0 : !1;
          je ? $e(je, me, Ye) : Ie.length && $e(Ie[0], me, Ye);
        }
    }
    let be = !1, Re = 0;
    Ce(B, () => {
      var te;
      if (!N.value) {
        const me = be;
        be = !0;
        const re = me && !!l.keepFocusOnValueChange && !((te = k.value) != null && te.contains(St())), Ae = l.keepFocusOnValueChange ? ++Re : void 0, Ie = Ae === void 0 ? void 0 : () => Ae !== Re;
        ut(() => {
          Ie != null && Ie() || Ve(void 0, me && !re, re, Ie);
        });
      }
    }, {
      immediate: !0,
      deep: !0
    }), t({
      highlightedElement: Y,
      highlightItem: he,
      highlightFirstItem: X,
      highlightSelected: se,
      getItems: m
    });
    const Pe = Dh({
      modelValue: B,
      onValueChange: pe,
      onSelection: Ke,
      multiple: i,
      max: o,
      exceedsMax: ue,
      orientation: d,
      dir: x,
      disabled: r,
      highlightOnHover: s,
      loop: u,
      highlightedElement: Y,
      highlight: K,
      selection: W,
      isVirtual: j,
      virtualFocusHook: I,
      virtualKeydownHook: Q,
      virtualHighlightHook: Ne,
      by: l.by,
      firstValue: R,
      selectionBehavior: c,
      focusable: M,
      onLeave: de,
      onEnter: oe,
      changeHighlight: $e,
      onKeydownEnter: le,
      onKeydownNavigation: ye,
      onKeydownTypeAhead: fe,
      onCompositionStart: q,
      onCompositionEnd: z,
      highlightFirstItem: X
    });
    return Aa("listbox", Pe, l, k), (te, me) => (f(), _(S(tt), {
      ref_key: "primitiveElement",
      ref: w,
      as: e.as,
      "as-child": e.asChild,
      dir: S(x),
      "data-disabled": S(r) ? "" : void 0,
      onPointerleave: de,
      onFocusout: ae
    }, {
      default: H(() => [Se(te.$slots, "default", vl(Yn(S(ie)()))), S(L) && e.name ? (f(), _(S(Pc), {
        key: 0,
        name: e.name,
        value: S(B),
        disabled: S(r),
        required: e.required
      }, null, 8, [
        "name",
        "value",
        "disabled",
        "required"
      ])) : D("v-if", !0)]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "dir",
      "data-disabled"
    ]));
  }
}), Fh = Lh, Uh = /* @__PURE__ */ qe({
  __name: "ListboxContent",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  setup(e) {
    const { CollectionSlot: t } = Ds(), n = Zi(), l = Gd(!1, 10), a = U(() => n.focusable.value && !n.highlightedElement.value ? "0" : "-1");
    return (i, o) => (f(), _(S(t), null, {
      default: H(() => [F(S(tt), {
        role: "listbox",
        as: e.as,
        "as-child": e.asChild,
        tabindex: a.value,
        "aria-orientation": S(n).orientation.value,
        "aria-multiselectable": !!S(n).multiple.value,
        "data-orientation": S(n).orientation.value,
        onMousedown: o[0] || (o[0] = Ue((s) => l.value = !0, ["left"])),
        onFocus: o[1] || (o[1] = (s) => {
          S(l) || S(n).onEnter(s);
        }),
        onKeydown: [
          o[2] || (o[2] = xt((s) => {
            S(n).orientation.value === "vertical" && (s.key === "ArrowLeft" || s.key === "ArrowRight") || S(n).orientation.value === "horizontal" && (s.key === "ArrowUp" || s.key === "ArrowDown") || (s.preventDefault(), S(n).focusable.value && S(n).onKeydownNavigation(s));
          }, [
            "down",
            "up",
            "left",
            "right",
            "home",
            "end"
          ])),
          xt(S(n).onKeydownEnter, ["enter"]),
          S(n).onKeydownTypeAhead
        ]
      }, {
        default: H(() => [Se(i.$slots, "default")]),
        _: 3
      }, 8, [
        "as",
        "as-child",
        "tabindex",
        "aria-orientation",
        "aria-multiselectable",
        "data-orientation",
        "onKeydown"
      ])]),
      _: 3
    }));
  }
}), Bh = Uh, jh = /* @__PURE__ */ qe({
  __name: "ListboxFilter",
  props: {
    modelValue: {
      type: String,
      required: !1
    },
    autoFocus: {
      type: Boolean,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "input"
    }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, a = /* @__PURE__ */ _n(n, "modelValue", t, {
      defaultValue: "",
      passive: n.modelValue === void 0
    }), i = Zi(), { primitiveElement: o, currentElement: s } = Gn(), u = U(() => n.disabled || i.disabled.value || !1), d = A();
    Vd(() => {
      var x;
      return d.value = (x = i.highlightedElement.value) == null ? void 0 : x.id;
    }), Qe(() => {
      i.focusable.value = !1, setTimeout(() => {
        var x;
        n.autoFocus && ((x = s.value) == null || x.focus());
      }, 1);
    }), $t(() => {
      i.focusable.value = !0;
    });
    const { isComposing: r, shouldDeferInput: c, handleCompositionStart: v, handleCompositionUpdate: m, handleCompositionEnd: p } = Qd((x) => {
      a.value = x.target.value, i.onCompositionEnd(), i.highlightFirstItem();
    });
    function b() {
      i.onCompositionStart(), v();
    }
    function w(x) {
      c.value || (a.value = x.target.value, i.highlightFirstItem());
    }
    function k(x) {
      r.value || (x.preventDefault(), i.onKeydownNavigation(x));
    }
    function $(x) {
      r.value || i.onKeydownEnter(x);
    }
    return (x, C) => (f(), _(S(tt), {
      ref_key: "primitiveElement",
      ref: o,
      as: e.as,
      "as-child": e.asChild,
      value: S(a),
      disabled: u.value ? "" : void 0,
      "data-disabled": u.value ? "" : void 0,
      "aria-disabled": u.value ?? void 0,
      "aria-activedescendant": d.value,
      type: "text",
      onKeydown: [xt(k, [
        "down",
        "up",
        "home",
        "end"
      ]), xt($, ["enter"])],
      onInput: w,
      onCompositionstart: b,
      onCompositionupdate: S(m),
      onCompositionend: S(p)
    }, {
      default: H(() => [Se(x.$slots, "default", { modelValue: S(a) })]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "value",
      "disabled",
      "data-disabled",
      "aria-disabled",
      "aria-activedescendant",
      "onCompositionupdate",
      "onCompositionend"
    ]));
  }
}), zh = jh;
const [jI, Hh] = /* @__PURE__ */ Dt("ListboxGroup");
var Wh = /* @__PURE__ */ qe({
  __name: "ListboxGroup",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  setup(e) {
    const t = e, n = Hh({ id: In(void 0, "reka-listbox-group") });
    return (l, a) => (f(), _(S(tt), He({ role: "group" }, t, { "aria-labelledby": S(n).id }), {
      default: H(() => [Se(l.$slots, "default")]),
      _: 3
    }, 16, ["aria-labelledby"]));
  }
}), Kh = Wh;
const _h = "listbox.select", [Gh, Jh] = /* @__PURE__ */ Dt("ListboxItem");
var Yh = /* @__PURE__ */ qe({
  __name: "ListboxItem",
  props: {
    value: {
      type: null,
      required: !0
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "div"
    }
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const n = e, l = t, a = In(void 0, "reka-listbox-item"), { CollectionItem: i } = Ds(), { forwardRef: o, currentElement: s } = at(), u = Zi();
    ac(u, n, s);
    const d = U(u.highlight ? Eh(u.highlight, () => s.value) : () => s.value != null && s.value === u.highlightedElement.value), r = u.selection, c = r == null ? void 0 : r.createHold();
    c && $a(() => c.release());
    const v = U(() => r ? r.isSelected(n.value, c) : ei(u.modelValue.value, n.value, u.by)), m = U(() => u.disabled.value || n.disabled);
    Jt(() => {
      !u.isVirtual.value && u.highlightedElement.value === s.value && (u.highlightedElement.value = null);
    });
    async function p(w) {
      if (l("select", w), w != null && w.defaultPrevented) return;
      const k = s.value;
      k && !m.value && w && u.onSelection(k, () => u.onValueChange(n.value));
    }
    function b(w) {
      const k = {
        originalEvent: w,
        value: n.value
      };
      Ts(_h, p, k);
    }
    return Jh({ isSelected: v }), (w, k) => (f(), _(S(i), { value: e.value }, {
      default: H(() => [Is([
        d.value,
        v.value,
        m.value,
        S(u).focusable.value,
        ...Object.entries(w.$attrs).flat()
      ], () => F(S(tt), He({ id: S(a) }, w.$attrs, {
        ref: S(o),
        role: "option",
        tabindex: S(u).focusable.value ? d.value ? "0" : "-1" : -1,
        "aria-selected": v.value,
        "aria-disabled": m.value || void 0,
        as: e.as,
        "as-child": e.asChild,
        disabled: m.value ? "" : void 0,
        "data-disabled": m.value ? "" : void 0,
        "data-highlighted": d.value ? "" : void 0,
        "data-state": v.value ? "checked" : "unchecked",
        onClick: b,
        onKeydown: xt(Ue(b, ["prevent"]), ["space"]),
        onPointermove: k[0] || (k[0] = () => {
          S(u).highlightedElement.value !== S(s) && S(u).highlightOnHover.value && S(u).changeHighlight(S(s), !1, !1);
        })
      }), {
        default: H(() => [Se(w.$slots, "default", { selected: v.value })]),
        _: 3
      }, 16, [
        "id",
        "tabindex",
        "aria-selected",
        "aria-disabled",
        "as",
        "as-child",
        "disabled",
        "data-disabled",
        "data-highlighted",
        "data-state",
        "onKeydown"
      ]), k, 1)]),
      _: 3
    }, 8, ["value"]));
  }
}), Xh = Yh, Zh = /* @__PURE__ */ qe({
  __name: "ListboxItemIndicator",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "span"
    }
  },
  setup(e) {
    const { forwardRef: t } = at(), n = Gh();
    return (l, a) => (f(), _(S(Ta), { present: e.forceMount || S(n).isSelected.value }, {
      default: H(() => [F(S(tt), {
        ref: S(t),
        "aria-hidden": "true",
        "data-state": S(n).isSelected.value ? "checked" : "unchecked",
        as: e.as,
        "as-child": e.asChild
      }, {
        default: H(() => [Se(l.$slots, "default")]),
        _: 3
      }, 8, [
        "data-state",
        "as",
        "as-child"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), Qh = Zh;
const Tc = /* @__PURE__ */ Dt("PopperRoot"), tu = /* @__PURE__ */ new Map();
function Vc(e) {
  let t = tu.get(e);
  return t || (t = /* @__PURE__ */ Dt(`PopperRoot (${e})`), tu.set(e, t)), t;
}
function Rc(e) {
  return (e ? Vc(e) : Tc)[0]();
}
function eg(e, t) {
  Tc[1](e), t && Vc(t)[1](e);
}
var tg = /* @__PURE__ */ qe({
  __name: "PopperAnchor",
  props: {
    reference: {
      type: null,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    scope: {
      type: String,
      required: !1
    }
  },
  setup(e) {
    const t = e, { forwardRef: n, currentElement: l } = at(), a = Rc(t.scope);
    return Td(() => {
      a.onAnchorChange(t.reference ?? l.value);
    }), (i, o) => (f(), _(S(tt), {
      ref: S(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: H(() => [Se(i.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), ng = tg;
const [zI, lg] = /* @__PURE__ */ Dt("PopperContent");
function ag(e) {
  return e !== null;
}
function ig(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var k, $, x;
      const { placement: n, rects: l, middlewareData: a } = t, o = ((k = a.arrow) == null ? void 0 : k.centerOffset) !== 0, s = o ? 0 : e.arrowWidth, u = o ? 0 : e.arrowHeight, [d, r] = Qo(n), c = {
        start: e.dir === "rtl" ? "100%" : "0%",
        center: "50%",
        end: e.dir === "rtl" ? "0%" : "100%"
      }[r], v = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[r], m = ((($ = a.arrow) == null ? void 0 : $.x) ?? 0) + s / 2, p = (((x = a.arrow) == null ? void 0 : x.y) ?? 0) + u / 2;
      let b = "", w = "";
      return d === "bottom" ? (b = o ? c : `${m}px`, w = `${-u}px`) : d === "top" ? (b = o ? c : `${m}px`, w = `${l.floating.height + u}px`) : d === "right" ? (b = `${-u}px`, w = o ? v : `${p}px`) : d === "left" && (b = `${l.floating.width + u}px`, w = o ? v : `${p}px`), { data: {
        x: b,
        y: w
      } };
    }
  };
}
function Qo(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const og = ["top", "right", "bottom", "left"], dl = Math.min, Un = Math.max, bi = Math.round, Ba = Math.floor, Bn = (e) => ({
  x: e,
  y: e
}), sg = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Ns(e, t, n) {
  return Un(e, dl(t, n));
}
function Pn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function cl(e) {
  return e.split("-")[0];
}
function _l(e) {
  return e.split("-")[1];
}
function Ls(e) {
  return e === "x" ? "y" : "x";
}
function ki(e) {
  return e === "y" ? "height" : "width";
}
function an(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function Fs(e) {
  return Ls(an(e));
}
function rg(e, t, n) {
  n === void 0 && (n = !1);
  const l = _l(e), a = Fs(e), i = ki(a);
  let o = a === "x" ? l === (n ? "end" : "start") ? "right" : "left" : l === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (o = wi(o)), [o, wi(o)];
}
function ug(e) {
  const t = wi(e);
  return [es(e), t, es(t)];
}
function es(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function dg(e, t, n) {
  return an(e) === "y" ? t !== !!n ? ["left", "right"] : ["right", "left"] : t ? ["top", "bottom"] : ["bottom", "top"];
}
function cg(e, t, n, l) {
  const a = _l(e);
  let i = dg(e, n === "start", l);
  return a && (i = i.map((o) => o + "-" + a), t && (i = i.concat(i.map(es)))), i;
}
function wi(e) {
  const t = cl(e);
  return sg[t] + e.slice(t.length);
}
function fg(e) {
  var t, n, l, a;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (l = e.bottom) != null ? l : 0,
    left: (a = e.left) != null ? a : 0
  };
}
function qc(e) {
  return typeof e != "number" ? fg(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function Ci(e) {
  const {
    x: t,
    y: n,
    width: l,
    height: a
  } = e;
  return {
    width: l,
    height: a,
    top: n,
    left: t,
    right: t + l,
    bottom: n + a,
    x: t,
    y: n
  };
}
function nu(e, t, n) {
  let {
    reference: l,
    floating: a
  } = e;
  const i = an(t), o = Fs(t), s = ki(i), u = ki(o), d = cl(t), r = _l(t), c = l[u] / 2 - a[u] / 2;
  return {
    [i]: d === "top" || d === "left" ? l[i] - a[s] : l[i] + l[s],
    [o]: l[o] + l[u] / 2 - a[u] / 2 + (r ? c * (r === "end" ? 1 : -1) * (n && i === "y" ? -1 : 1) : 0)
  };
}
async function vg(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: l,
    y: a,
    platform: i,
    rects: o,
    elements: s,
    strategy: u
  } = e, {
    boundary: d = "clippingAncestors",
    rootBoundary: r = "viewport",
    elementContext: c = "floating",
    altBoundary: v = !1,
    padding: m = 0
  } = Pn(t, e), p = qc(m), w = s[v ? c === "floating" ? "reference" : "floating" : c], k = Ci(await i.getClippingRect({
    element: (n = await (i.isElement == null ? void 0 : i.isElement(w))) == null || n ? w : w.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(s.floating)),
    boundary: d,
    rootBoundary: r,
    strategy: u
  })), $ = c === "floating" ? {
    x: l,
    y: a,
    width: o.floating.width,
    height: o.floating.height
  } : o.reference, x = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(s.floating)), C = Ci(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: s,
    rect: $,
    offsetParent: x,
    strategy: u
  }) : $), L = $.width ? C.width / $.width : 0, R = $.height ? C.height / $.height : 0, N = await (i.isElement == null ? void 0 : i.isElement(x)) && await (i.getScale == null ? void 0 : i.getScale(x)) || {
    x: L || R || 1,
    y: R || L || 1
  };
  return {
    top: (k.top - C.top + p.top) / N.y,
    bottom: (C.bottom - k.bottom + p.bottom) / N.y,
    left: (k.left - C.left + p.left) / N.x,
    right: (C.right - k.right + p.right) / N.x
  };
}
const mg = 50, pg = async (e, t, n) => {
  const {
    placement: l = "bottom",
    strategy: a = "absolute",
    middleware: i = [],
    platform: o
  } = n, s = o.detectOverflow ? o : {
    ...o,
    detectOverflow: vg
  }, u = await (o.isRTL == null ? void 0 : o.isRTL(t));
  let d = await o.getElementRects({
    reference: e,
    floating: t,
    strategy: a
  }), {
    x: r,
    y: c
  } = nu(d, l, u), v = l, m = 0;
  const p = {};
  for (let b = 0; b < i.length; b++) {
    const w = i[b];
    if (!w)
      continue;
    const {
      name: k,
      fn: $
    } = w, {
      x,
      y: C,
      data: L,
      reset: R
    } = await $({
      x: r,
      y: c,
      initialPlacement: l,
      placement: v,
      strategy: a,
      middlewareData: p,
      rects: d,
      platform: s,
      elements: {
        reference: e,
        floating: t
      }
    });
    r = x ?? r, c = C ?? c, p[k] = {
      ...p[k],
      ...L
    }, R && m < mg && (m++, typeof R == "object" && (R.placement && (v = R.placement), R.rects && (d = R.rects === !0 ? await o.getElementRects({
      reference: e,
      floating: t,
      strategy: a
    }) : R.rects), {
      x: r,
      y: c
    } = nu(d, v, u)), b = -1);
  }
  return {
    x: r,
    y: c,
    placement: v,
    strategy: a,
    middlewareData: p
  };
}, hg = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      placement: n,
      rects: l,
      platform: a,
      elements: i,
      middlewareData: o
    } = t, {
      element: s,
      padding: u = 0
    } = Pn(e, t) || {};
    if (s == null)
      return {};
    const d = qc(u), r = Fs(n), c = ki(r), v = await a.getDimensions(s), m = r === "y", p = m ? "top" : "left", b = m ? "bottom" : "right", w = m ? "clientHeight" : "clientWidth", k = l.reference[c] + l.reference[r] - t[r] - l.floating[c], $ = t[r] - l.reference[r], x = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(s));
    let C = x ? x[w] : 0;
    (!C || !await (a.isElement == null ? void 0 : a.isElement(x))) && (C = i.floating[w] || l.floating[c]);
    const L = k / 2 - $ / 2, R = C / 2 - v[c] / 2 - 1, N = dl(d[p], R), M = dl(d[b], R), B = C - v[c] - M, W = C / 2 - v[c] / 2 + L, ie = Ns(N, W, B), ue = !o.arrow && _l(n) != null && W !== ie && l.reference[c] / 2 - (W < N ? N : M) - v[c] / 2 < 0, pe = ue ? W < N ? W - N : W - B : 0;
    return {
      [r]: t[r] + pe,
      data: {
        [r]: ie,
        centerOffset: W - ie - pe,
        ...ue && {
          alignmentOffset: pe
        }
      },
      reset: ue
    };
  }
}), gg = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, l;
      const {
        placement: a,
        middlewareData: i,
        rects: o,
        initialPlacement: s,
        platform: u,
        elements: d
      } = t, {
        mainAxis: r = !0,
        crossAxis: c = !0,
        fallbackPlacements: v,
        fallbackStrategy: m = "bestFit",
        fallbackAxisSideDirection: p = "none",
        flipAlignment: b = !0,
        ...w
      } = Pn(e, t);
      if ((n = i.arrow) != null && n.alignmentOffset)
        return {};
      const k = cl(a), $ = an(s), x = cl(s) === s, C = await (u.isRTL == null ? void 0 : u.isRTL(d.floating)), L = v || (x || !b ? [wi(s)] : ug(s)), R = p !== "none";
      !v && R && L.push(...cg(s, b, p, C));
      const N = [s, ...L], M = await u.detectOverflow(t, w), B = [];
      let W = ((l = i.flip) == null ? void 0 : l.overflows) || [];
      if (r && B.push(M[k]), c) {
        const Y = rg(a, o, C);
        B.push(M[Y[0]], M[Y[1]]);
      }
      if (W = [...W, {
        placement: a,
        overflows: B
      }], !B.every((Y) => Y <= 0)) {
        var ie, ue;
        const Y = (((ie = i.flip) == null ? void 0 : ie.index) || 0) + 1, K = N[Y];
        if (K && (!(c === "alignment" ? $ !== an(K) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        W.every((P) => an(P.placement) === $ ? P.overflows[0] > 0 : !0)))
          return {
            data: {
              index: Y,
              overflows: W
            },
            reset: {
              placement: K
            }
          };
        let ee = (ue = W.filter((j) => j.overflows[0] <= 0).sort((j, P) => j.overflows[1] - P.overflows[1])[0]) == null ? void 0 : ue.placement;
        if (!ee)
          if (m === "bestFit") {
            var pe;
            ee = (pe = W.filter((j) => {
              const P = an(j.placement);
              return !R || P === $ || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              P === "y";
            }).map((j) => [j.placement, j.overflows.reduce((P, V) => P + (V > 0 ? V : 0), 0)]).sort((j, P) => j[1] - P[1])[0]) == null ? void 0 : pe[0];
          } else m === "initialPlacement" && (ee = s);
        if (a !== ee)
          return {
            reset: {
              placement: ee
            }
          };
      }
      return {};
    }
  };
};
function yg(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function bg(e) {
  return og.some((t) => e[t] >= 0);
}
const kg = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: n,
        platform: l
      } = t, {
        strategy: a = "referenceHidden",
        ...i
      } = Pn(e, t), o = a === "escaped", s = await l.detectOverflow(t, {
        ...i,
        ...o ? {
          altBoundary: !0
        } : {
          elementContext: "reference"
        }
      }), u = yg(s, o ? n.floating : n.reference);
      return {
        data: {
          [a + "Offsets"]: u,
          [a]: bg(u)
        }
      };
    }
  };
}, Mc = /* @__PURE__ */ new Set(["left", "top"]);
async function wg(e, t) {
  const {
    placement: n,
    platform: l,
    elements: a
  } = e, i = await (l.isRTL == null ? void 0 : l.isRTL(a.floating)), o = cl(n), s = _l(n), u = an(n) === "y", d = Mc.has(o) ? -1 : 1, r = i && u ? -1 : 1, c = Pn(t, e);
  let v, m = 0, p;
  return typeof c == "number" ? v = c : (v = c.mainAxis || 0, m = c.crossAxis || 0, p = c.alignmentAxis), s && typeof p == "number" && (m = s === "end" ? p * -1 : p), u ? {
    x: m * r,
    y: v * d
  } : {
    x: v * d,
    y: m * r
  };
}
const Cg = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, l;
      const {
        x: a,
        y: i,
        placement: o,
        middlewareData: s
      } = t, u = await wg(t, e);
      return o === ((n = s.offset) == null ? void 0 : n.placement) && (l = s.arrow) != null && l.alignmentOffset ? {} : {
        x: a + u.x,
        y: i + u.y,
        data: {
          ...u,
          placement: o
        }
      };
    }
  };
}, Sg = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: n,
        y: l,
        placement: a,
        platform: i
      } = t, {
        mainAxis: o = !0,
        crossAxis: s = !1,
        limiter: u = {
          fn: (k) => {
            let {
              x: $,
              y: x
            } = k;
            return {
              x: $,
              y: x
            };
          }
        },
        ...d
      } = Pn(e, t), r = await i.detectOverflow(t, d), c = an(a), v = Ls(c);
      let m = t[v], p = t[c];
      const b = (k, $) => Ns($ + r[k === "y" ? "top" : "left"], $, $ - r[k === "y" ? "bottom" : "right"]);
      o && (m = b(v, m)), s && (p = b(c, p));
      const w = u.fn({
        ...t,
        [v]: m,
        [c]: p
      });
      return {
        ...w,
        data: {
          x: w.x - n,
          y: w.y - l,
          enabled: {
            [v]: o,
            [c]: s
          }
        }
      };
    }
  };
}, xg = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      const {
        placement: n,
        rects: l,
        middlewareData: a
      } = t, {
        offset: i = 0,
        mainAxis: o = !0,
        crossAxis: s = !0
      } = Pn(e, t), u = an(n), d = Ls(u);
      let r = t[d], c = t[u];
      const v = Pn(i, t), {
        mainAxis: m = 0,
        crossAxis: p = 0
      } = typeof v == "number" ? {
        mainAxis: v
      } : v;
      if (o) {
        const w = d === "y" ? "height" : "width", k = l.reference[d] - l.floating[w] + m, $ = l.reference[d] + l.reference[w] - m;
        r < k ? r = k : r > $ && (r = $);
      }
      if (s) {
        var b;
        const w = d === "y" ? "width" : "height", k = Mc.has(cl(n)), $ = ((b = a.offset) == null ? void 0 : b[u]) || 0, x = l.reference[u] - l.floating[w] + (k ? $ : p), C = l.reference[u] + l.reference[w] + (k ? -p : $);
        c < x ? c = x : c > C && (c = C);
      }
      return {
        [d]: r,
        [u]: c
      };
    }
  };
}, $g = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      const {
        placement: n,
        rects: l,
        platform: a,
        elements: i
      } = t, {
        apply: o = () => {
        },
        ...s
      } = Pn(e, t), u = await a.detectOverflow(t, s), d = cl(n), r = _l(n), c = an(n) === "y", {
        width: v,
        height: m
      } = l.floating;
      let p, b;
      c ? (p = d, b = r === (await (a.isRTL == null ? void 0 : a.isRTL(i.floating)) ? "start" : "end") ? "left" : "right") : (b = d, p = r === "end" ? "top" : "bottom");
      const w = m - u.top - u.bottom, k = v - u.left - u.right, $ = dl(m - u[p], w), x = dl(v - u[b], k), C = t.middlewareData.shift, L = !C;
      let R = $, N = x;
      C != null && C.enabled.x && (N = k), C != null && C.enabled.y && (R = w), L && !r && (c ? N = v - 2 * Un(u.left, u.right) : R = m - 2 * Un(u.top, u.bottom)), await o({
        ...t,
        availableWidth: N,
        availableHeight: R
      });
      const M = await a.getDimensions(i.floating);
      return v !== M.width || m !== M.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Qi() {
  return typeof window < "u";
}
function Gl(e) {
  return Us(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Gt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function yn(e) {
  var t;
  return (t = (Us(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function Us(e) {
  return Qi() ? e instanceof Node || e instanceof Gt(e).Node : !1;
}
function tn(e) {
  return Qi() ? e instanceof Element || e instanceof Gt(e).Element : !1;
}
function Xn(e) {
  return Qi() ? e instanceof HTMLElement || e instanceof Gt(e).HTMLElement : !1;
}
function lu(e) {
  return !Qi() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Gt(e).ShadowRoot;
}
function eo(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: l,
    display: a
  } = un(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + l + n) && a !== "inline" && a !== "contents";
}
function Eg(e) {
  return /^(table|td|th)$/.test(Gl(e));
}
const So = [":popover-open", ":modal"];
function to(e) {
  if (typeof e.matches != "function")
    return !1;
  for (let t = 0; t < So.length; )
    try {
      if (e.matches(So[t]))
        return !0;
      t++;
    } catch {
      So.splice(t, 1);
    }
  return !1;
}
const Og = /transform|translate|scale|rotate|perspective|filter/, Ig = /paint|layout|strict|content/, el = (e) => !!e && e !== "none";
let xo;
function Bs(e) {
  const t = tn(e) ? un(e) : e;
  return el(t.transform) || el(t.translate) || el(t.scale) || el(t.rotate) || el(t.perspective) || !js() && (el(t.backdropFilter) || el(t.filter)) || Og.test(t.willChange || "") || Ig.test(t.contain || "");
}
function Pg(e) {
  let t = fl(e);
  for (; Xn(t) && !Ul(t); ) {
    if (Bs(t))
      return t;
    if (to(t))
      return null;
    t = fl(t);
  }
  return null;
}
function js() {
  return xo == null && (xo = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), xo;
}
function Ul(e) {
  return /^(html|body|#document)$/.test(Gl(e));
}
function un(e) {
  return Gt(e).getComputedStyle(e);
}
function zs(e) {
  return tn(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function fl(e) {
  if (Gl(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    lu(e) && e.host || // Fallback.
    yn(e)
  );
  return lu(t) ? t.host : t;
}
function Dc(e) {
  const t = fl(e);
  return Ul(t) ? (e.ownerDocument || e).body || yn(e) : Xn(t) && eo(t) ? t : Dc(t);
}
function Bl(e, t, n) {
  var l;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const a = Dc(e), i = a === ((l = e.ownerDocument) == null ? void 0 : l.body) || a === yn(e), o = Gt(a);
  if (i) {
    const s = ts(o);
    return t.concat(
      o,
      o.visualViewport || [],
      // A template content document has neither a body nor a document element.
      a && eo(a) ? a : [],
      s && n ? Bl(s) : []
    );
  } else
    return t.concat(a, Bl(a, [], n));
}
function ts(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Nc(e) {
  const t = un(e);
  let n = parseFloat(t.width) || 0, l = parseFloat(t.height) || 0;
  const a = Xn(e), i = a ? e.offsetWidth : n, o = a ? e.offsetHeight : l, s = bi(n) !== i || bi(l) !== o;
  return s && (n = i, l = o), {
    width: n,
    height: l,
    $: s
  };
}
function Hs(e) {
  return tn(e) ? e : e.contextElement;
}
function Ca(e) {
  const t = Hs(e);
  if (!Xn(t))
    return Bn(1);
  const n = t.getBoundingClientRect(), {
    width: l,
    height: a,
    $: i
  } = Nc(t), o = (i ? bi(n.width) : n.width) / l, s = (i ? bi(n.height) : n.height) / a;
  return {
    x: o && Number.isFinite(o) ? o : 1,
    y: s && Number.isFinite(s) ? s : 1
  };
}
const Ag = /* @__PURE__ */ Bn(0);
function Lc(e) {
  const t = Gt(e);
  return !js() || !t.visualViewport ? Ag : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function Tg(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === Gt(e);
}
function Sa(e, t, n, l) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const a = e.getBoundingClientRect(), i = Hs(e), o = t && (!l || tn(l)) ? Ca(l || e) : Bn(1), s = Tg(i, n, l) ? Lc(i) : Bn(0);
  let u = (a.left + s.x) / o.x, d = (a.top + s.y) / o.y, r = a.width / o.x, c = a.height / o.y;
  if (i && l) {
    const v = Gt(i), m = tn(l) ? Gt(l) : l;
    let p = v, b = ts(p);
    for (; b && m !== p; ) {
      const w = Ca(b), k = b.getBoundingClientRect(), $ = un(b), x = k.left + (b.clientLeft + parseFloat($.paddingLeft)) * w.x, C = k.top + (b.clientTop + parseFloat($.paddingTop)) * w.y;
      u *= w.x, d *= w.y, r *= w.x, c *= w.y, u += x, d += C, p = Gt(b), b = ts(p);
    }
  }
  return Ci({
    width: r,
    height: c,
    x: u,
    y: d
  });
}
function Si(e) {
  return e.currentCSSZoom || 1;
}
function no(e, t) {
  return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function Fc(e, t) {
  const n = e.getBoundingClientRect(), l = n.left + t.scrollLeft - no(e, n), a = n.top + t.scrollTop;
  return {
    x: l,
    y: a
  };
}
function Vg(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: l,
    strategy: a
  } = e;
  const i = a === "fixed", o = yn(l);
  if (l === o)
    return n;
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = Bn(1), d = 0, r = 0;
  const c = Xn(l);
  if ((c || !i) && ((Gl(l) !== "body" || eo(o)) && (s = zs(l)), c)) {
    const m = Sa(l);
    u = Ca(l), d = m.x + l.clientLeft * u.x, r = m.y + l.clientTop * u.y;
  }
  const v = !c && !i ? Fc(o, s) : Bn(0);
  return !tn(l) && t && (u = Bn(Si(t.floating))), {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - s.scrollLeft * (c ? u.x : 1) + d + v.x,
    y: n.y * u.y - s.scrollTop * (c ? u.y : 1) + r + v.y
  };
}
function Rg(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function qg(e) {
  const t = zs(e), n = e.ownerDocument.body || e, l = Un(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), a = Un(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let i = -t.scrollLeft + no(e);
  const o = -t.scrollTop;
  return un(n).direction === "rtl" && (i += Un(e.clientWidth, n.clientWidth) - l), {
    width: l,
    height: a,
    x: i,
    y: o
  };
}
const Mg = 25;
function Dg(e, t, n) {
  n === void 0 && (n = "viewport");
  const l = n === "layoutViewport", a = Gt(e), i = yn(e), o = a.visualViewport;
  let s = i.clientWidth, u = i.clientHeight, d = 0, r = 0;
  if (o) {
    const p = !js() || t === "fixed";
    l ? p || (d = -o.offsetLeft, r = -o.offsetTop) : (s = o.width, u = o.height, p && (d = o.offsetLeft, r = o.offsetTop));
  }
  const c = i.getBoundingClientRect(), v = no(i, c), m = a.document.compatMode === "BackCompat" ? s - i.clientWidth : i.clientWidth - i.offsetWidth * Si(i);
  if (v <= 0 && m > 0 && m / Si(i.ownerDocument.body || i) <= Mg) {
    const p = un(i).scrollbarGutter;
    p && p !== "auto" && (s -= m);
  }
  return {
    width: s,
    height: u,
    x: d,
    y: r
  };
}
function Ng(e, t) {
  const n = Sa(e, !0, t === "fixed"), l = n.top + e.clientTop, a = n.left + e.clientLeft, i = Ca(e), o = e.clientWidth * i.x, s = e.clientHeight * i.y, u = a * i.x, d = l * i.y;
  return {
    width: o,
    height: s,
    x: u,
    y: d
  };
}
function au(e, t, n) {
  let l;
  if (t === "viewport" || t === "layoutViewport")
    l = Dg(e, n, t);
  else if (t === "document")
    l = qg(yn(e));
  else if (tn(t))
    l = Ng(t, n);
  else {
    const a = Lc(e);
    l = {
      x: t.x - a.x,
      y: t.y - a.y,
      width: t.width,
      height: t.height
    };
  }
  return Ci(l);
}
function Lg(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let l = Bl(e, [], !1).filter((s) => tn(s) && !Ul(s)), a = null;
  const i = un(e).position === "fixed";
  let o = i ? fl(e) : e;
  for (; tn(o) && !Ul(o); ) {
    const s = un(o), u = Bs(o), d = a ? a.position : i ? "fixed" : "";
    if (!u && (d === "fixed" || d === "absolute" && s.position === "static") ? l = l.filter((c) => c !== o) : a = s, to(o)) {
      const c = Bl(o, [], !1);
      l = l.filter((v) => !c.includes(v));
      break;
    }
    o = fl(o);
  }
  return t.set(e, l), l;
}
function Fg(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: l,
    strategy: a
  } = e;
  const o = [...n === "clippingAncestors" ? to(t) ? [] : Lg(t, this._c) : [].concat(n), l], s = au(t, o[0], a);
  let u = s.top, d = s.right, r = s.bottom, c = s.left;
  for (let v = 1; v < o.length; v++) {
    const m = au(t, o[v], a);
    u = Un(m.top, u), d = dl(m.right, d), r = dl(m.bottom, r), c = Un(m.left, c);
  }
  return {
    width: d - c,
    height: r - u,
    x: c,
    y: u
  };
}
function Ug(e) {
  const {
    width: t,
    height: n
  } = Nc(e);
  return {
    width: t,
    height: n
  };
}
function Bg(e, t, n, l) {
  const a = Xn(t), i = yn(t), o = n === "fixed", s = Sa(e, !0, o, t);
  let u = {
    scrollLeft: 0,
    scrollTop: 0
  }, d = 0, r = 0;
  if ((a || !o) && ((Gl(t) !== "body" || eo(i)) && (u = zs(t)), a)) {
    const m = Sa(t, !0, o, t);
    d = m.x + t.clientLeft, r = m.y + t.clientTop;
  }
  a || (d = no(i));
  const c = !a && !o ? Fc(i, u) : Bn(0), v = tn(t) ? 1 : Si(l);
  return {
    x: (s.left + u.scrollLeft - d - c.x) / v,
    y: (s.top + u.scrollTop - r - c.y) / v,
    width: s.width / v,
    height: s.height / v
  };
}
function $o(e) {
  return un(e).position === "static";
}
function iu(e, t) {
  if (!Xn(e) || un(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return yn(e) === n && (n = n.ownerDocument.body), n;
}
function Uc(e, t) {
  const n = Gt(e);
  if (to(e))
    return n;
  if (!Xn(e)) {
    let a = fl(e);
    for (; a && !Ul(a); ) {
      if (tn(a) && !$o(a))
        return a;
      a = fl(a);
    }
    return n;
  }
  let l = iu(e, t);
  for (; l && Eg(l) && $o(l); )
    l = iu(l, t);
  return l && Ul(l) && $o(l) && !Bs(l) ? n : l || Pg(e) || n;
}
const jg = async function(e) {
  const t = this.getOffsetParent || Uc, n = this.getDimensions, l = await n(e.floating);
  return {
    reference: Bg(e.reference, await t(e.floating), e.strategy, e.floating),
    floating: {
      x: 0,
      y: 0,
      width: l.width,
      height: l.height
    }
  };
};
function zg(e) {
  return un(e).direction === "rtl";
}
const Hg = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Vg,
  getDocumentElement: yn,
  getClippingRect: Fg,
  getOffsetParent: Uc,
  getElementRects: jg,
  getClientRects: Rg,
  getDimensions: Ug,
  getScale: Ca,
  isElement: tn,
  isRTL: zg
};
function Bc(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Wg(e, t, n) {
  let l = null, a;
  const i = yn(e);
  function o() {
    var r;
    clearTimeout(a), (r = l) == null || r.disconnect(), l = null;
  }
  function s(r, c) {
    r === void 0 && (r = !1), c === void 0 && (c = 1), o();
    const v = e.getBoundingClientRect(), {
      left: m,
      top: p,
      width: b,
      height: w
    } = v;
    if (r || t(), !b || !w)
      return;
    const k = Ba(p), $ = Ba(i.clientWidth - (m + b)), x = Ba(i.clientHeight - (p + w)), C = Ba(m), R = {
      rootMargin: -k + "px " + -$ + "px " + -x + "px " + -C + "px",
      threshold: Ns(0, c, 1) || 1
    };
    let N = !0;
    function M(B) {
      const W = B[0].intersectionRatio;
      if (!Bc(v, e.getBoundingClientRect()))
        return s();
      if (W !== c) {
        if (!N)
          return s();
        W ? s(!1, W) : a = setTimeout(() => {
          s(!1, 1e-7);
        }, 1e3);
      }
      N = !1;
    }
    try {
      l = new IntersectionObserver(M, {
        ...R,
        // Handle <iframe>s
        root: i.ownerDocument
      });
    } catch {
      l = new IntersectionObserver(M, R);
    }
    l.observe(e);
  }
  const u = Gt(e), d = () => s(n);
  return u.addEventListener("resize", d), s(!0), () => {
    u.removeEventListener("resize", d), o();
  };
}
function Kg(e, t, n, l) {
  l === void 0 && (l = {});
  const {
    ancestorScroll: a = !0,
    ancestorResize: i = !0,
    elementResize: o = typeof ResizeObserver == "function",
    layoutShift: s = typeof IntersectionObserver == "function",
    animationFrame: u = !1
  } = l, d = Hs(e), r = a || i ? [...d ? Bl(d) : [], ...t ? Bl(t) : []] : [];
  r.forEach((L) => {
    a && L.addEventListener("scroll", n), i && L.addEventListener("resize", n);
  });
  const c = d && s ? Wg(d, n, i) : null;
  let v = -1, m = null, p = -1, b = -1, w = !1;
  o && (m = new ResizeObserver((L) => {
    let R = !1, N = !1;
    L.forEach((M) => {
      let {
        target: B,
        contentRect: W
      } = M;
      if (B !== t) {
        R = !0, N = !0;
        return;
      }
      w && (w = !1, R = !0);
      const {
        width: ie,
        height: ue
      } = W;
      (ie !== p || ue !== b) && (R = !0), p = ie, b = ue;
    }), R && (m && t && (m.unobserve(t), cancelAnimationFrame(v), v = requestAnimationFrame(() => {
      var M;
      (M = m) == null || M.observe(t);
    }), w = N), n());
  }), d && !u && m.observe(d), t && m.observe(t));
  let k, $ = null, x = !1;
  u && C();
  function C() {
    const L = Sa(e);
    $ && !Bc($, L) && n(), $ = L, x || (k = requestAnimationFrame(C));
  }
  return n(), () => {
    var L;
    r.forEach((R) => {
      a && R.removeEventListener("scroll", n), i && R.removeEventListener("resize", n);
    }), c == null || c(), (L = m) == null || L.disconnect(), m = null, u && (x = !0, cancelAnimationFrame(k));
  };
}
const _g = Cg, Gg = Sg, ou = gg, Jg = $g, Yg = kg, Xg = hg, Zg = xg, Qg = (e, t, n) => {
  const l = /* @__PURE__ */ new Map(), a = n ?? {}, i = {
    ...Hg,
    ...a.platform,
    _c: l
  };
  return pg(e, t, {
    ...a,
    platform: i
  });
};
function ey(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function ns(e) {
  if (ey(e)) {
    const t = e.$el;
    return Us(t) && Gl(t) === "#comment" ? null : t;
  }
  return e;
}
function ty(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = ns(yt(e.element));
      return n == null ? {} : Xg({
        element: n,
        padding: e.padding
      }).fn(t);
    }
  };
}
function jc(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function su(e, t) {
  const n = jc(e);
  return Math.round(t * n) / n;
}
function ny(e, t, n) {
  n === void 0 && (n = {});
  const l = n.whileElementsMounted, a = U(() => {
    var N;
    return (N = yt(n.open)) != null ? N : !0;
  }), i = U(() => yt(n.middleware)), o = U(() => {
    var N;
    return (N = yt(n.placement)) != null ? N : "bottom";
  }), s = U(() => {
    var N;
    return (N = yt(n.strategy)) != null ? N : "absolute";
  }), u = U(() => {
    var N;
    return (N = yt(n.transform)) != null ? N : !0;
  }), d = U(() => ns(e.value)), r = U(() => ns(t.value)), c = A(0), v = A(0), m = A(s.value), p = A(o.value), b = It({}), w = A(!1), k = U(() => {
    const N = {
      position: m.value,
      left: "0",
      top: "0"
    };
    if (!r.value)
      return N;
    const M = su(r.value, c.value), B = su(r.value, v.value);
    return u.value ? {
      ...N,
      transform: "translate(" + M + "px, " + B + "px)",
      ...jc(r.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: m.value,
      left: M + "px",
      top: B + "px"
    };
  });
  let $;
  function x() {
    if (d.value == null || r.value == null)
      return;
    const N = a.value;
    Qg(d.value, r.value, {
      middleware: i.value,
      placement: o.value,
      strategy: s.value
    }).then((M) => {
      c.value = M.x, v.value = M.y, m.value = M.strategy, p.value = M.placement, b.value = M.middlewareData, w.value = N !== !1;
    });
  }
  function C() {
    typeof $ == "function" && ($(), $ = void 0);
  }
  function L() {
    if (C(), l === void 0) {
      x();
      return;
    }
    if (d.value != null && r.value != null) {
      $ = l(d.value, r.value, x);
      return;
    }
  }
  function R() {
    a.value || (w.value = !1);
  }
  return Ce([i, o, s, a], x, {
    flush: "sync"
  }), Ce([d, r], L, {
    flush: "sync"
  }), Ce(a, R, {
    flush: "sync"
  }), Hl() && $a(C), {
    x: Sl(c),
    y: Sl(v),
    strategy: Sl(m),
    placement: Sl(p),
    middlewareData: Sl(b),
    isPositioned: Sl(w),
    floatingStyles: k,
    update: x
  };
}
const ly = ["dir"], ay = {
  side: "bottom",
  sideOffset: 0,
  sideFlip: !0,
  fallbackAxisSideDirection: "none",
  align: "center",
  alignOffset: 0,
  alignFlip: !0,
  arrowPadding: 0,
  hideShiftedArrow: !0,
  avoidCollisions: !0,
  collisionBoundary: () => [],
  collisionPadding: 0,
  sticky: "partial",
  hideWhenDetached: !1,
  positionStrategy: "fixed",
  updatePositionStrategy: "optimized",
  prioritizePosition: !1
};
var iy = /* @__PURE__ */ qe({
  inheritAttrs: !1,
  __name: "PopperContent",
  props: /* @__PURE__ */ cv({
    memoDependencies: {
      type: Array,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    sideFlip: {
      type: Boolean,
      required: !1
    },
    fallbackAxisSideDirection: {
      type: String,
      required: !1
    },
    align: {
      type: null,
      required: !1
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    alignFlip: {
      type: Boolean,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    hideShiftedArrow: {
      type: Boolean,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    },
    disableUpdateOnLayoutShift: {
      type: Boolean,
      required: !1
    },
    prioritizePosition: {
      type: Boolean,
      required: !1
    },
    reference: {
      type: null,
      required: !1
    },
    dir: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    scope: {
      type: String,
      required: !1
    },
    present: {
      type: Boolean,
      required: !1
    }
  }, {
    present: !0,
    ...ay
  }),
  emits: ["placed"],
  setup(e, { emit: t }) {
    const n = e, l = t, a = Rc(n.scope), { forwardRef: i, currentElement: o } = at(), s = qs(U(() => n.dir)), u = A(), d = A(), { width: r, height: c } = Ep(d), v = U(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), m = U(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), p = U(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), b = U(() => ({
      padding: m.value,
      boundary: p.value.filter(ag),
      altBoundary: p.value.length > 0
    })), w = U(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip,
      fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
    })), k = U(() => [
      _g({
        mainAxis: n.sideOffset + c.value,
        alignmentAxis: n.alignOffset
      }),
      n.prioritizePosition && n.avoidCollisions && ou({
        ...b.value,
        ...w.value
      }),
      n.avoidCollisions && Gg({
        mainAxis: !0,
        crossAxis: !!n.prioritizePosition,
        limiter: n.sticky === "partial" ? Zg() : void 0,
        ...b.value
      }),
      !n.prioritizePosition && n.avoidCollisions && ou({
        ...b.value,
        ...w.value
      }),
      Jg({
        ...b.value,
        apply: ({ elements: E, rects: I, availableWidth: Q, availableHeight: Ne }) => {
          const { width: Me, height: $e } = I.reference, We = E.floating.style;
          We.setProperty("--reka-popper-available-width", `${Q}px`), We.setProperty("--reka-popper-available-height", `${Ne}px`), We.setProperty("--reka-popper-anchor-width", `${Me}px`), We.setProperty("--reka-popper-anchor-height", `${$e}px`);
        }
      }),
      d.value && ty({
        element: d.value,
        padding: n.arrowPadding
      }),
      ig({
        arrowWidth: r.value,
        arrowHeight: c.value,
        dir: s.value
      }),
      n.hideWhenDetached && Yg({
        strategy: "referenceHidden",
        ...b.value
      })
    ]), $ = A(!1);
    Ss(() => $.value = !0), Cs(() => $.value = !1);
    const x = U(() => n.present && !$.value ? n.reference ?? a.anchor.value : void 0), { floatingStyles: C, placement: L, isPositioned: R, middlewareData: N } = ny(x, u, {
      strategy: n.positionStrategy,
      placement: v,
      whileElementsMounted: (...E) => Kg(...E, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: k
    }), M = U(() => Qo(L.value)[0]), B = U(() => Qo(L.value)[1]);
    Td(() => {
      R.value && l("placed");
    });
    const W = U(() => {
      var I;
      const E = ((I = N.value.arrow) == null ? void 0 : I.centerOffset) !== 0;
      return n.hideShiftedArrow && E;
    });
    On(() => {
      o.value && u.value && (u.value.style.zIndex = window.getComputedStyle(o.value).zIndex);
    });
    const ie = U(() => C.value.position), ue = U(() => C.value.left), pe = U(() => C.value.top), Y = U(() => R.value ? C.value.transform : "translate(0, -200%)"), K = U(() => C.value.willChange), ee = U(() => {
      var E, I;
      return [(E = N.value.transformOrigin) == null ? void 0 : E.x, (I = N.value.transformOrigin) == null ? void 0 : I.y].join(" ");
    }), j = U(() => {
      var E;
      return !!((E = N.value.hide) != null && E.referenceHidden);
    }), P = U(() => {
      var E;
      return ((E = N.value.arrow) == null ? void 0 : E.x) ?? 0;
    }), V = U(() => {
      var E;
      return ((E = N.value.arrow) == null ? void 0 : E.y) ?? 0;
    });
    return lg({
      placedSide: M,
      onArrowChange: (E) => d.value = E,
      arrowX: P,
      arrowY: V,
      shouldHideArrow: W
    }), (E, I) => (f(), y("div", {
      ref_key: "floatingRef",
      ref: u,
      "data-reka-popper-content-wrapper": "",
      dir: S(s),
      style: on({
        position: ie.value,
        left: ue.value,
        top: pe.value,
        transform: Y.value,
        ...K.value && { willChange: K.value },
        minWidth: "max-content",
        "--reka-popper-transform-origin": ee.value,
        ...j.value && {
          visibility: "hidden",
          pointerEvents: "none"
        }
      })
    }, [n.memoDependencies ? Is([
      n.asChild,
      n.as,
      M.value,
      B.value,
      S(s),
      S(R),
      ...Object.values(E.$attrs),
      ...n.memoDependencies
    ], () => (f(), _(S(tt), He({
      key: 0,
      ref: S(i)
    }, E.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": M.value,
      "data-align": B.value,
      dir: S(s),
      style: { animation: S(R) ? void 0 : "none" }
    }), {
      default: H(() => [Se(E.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ])), I, 0) : (f(), _(S(tt), He({
      key: 1,
      ref: S(i)
    }, E.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": M.value,
      "data-align": B.value,
      dir: S(s),
      style: { animation: S(R) ? void 0 : "none" }
    }), {
      default: H(() => [Se(E.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ]))], 12, ly));
  }
}), oy = iy, sy = /* @__PURE__ */ qe({
  inheritAttrs: !1,
  __name: "PopperRoot",
  props: { scope: {
    type: String,
    required: !1
  } },
  setup(e) {
    const t = e, n = A();
    return eg({
      anchor: n,
      onAnchorChange: (l) => n.value = l
    }, t.scope), (l, a) => Se(l.$slots, "default");
  }
}), ry = sy;
function uy(e) {
  const t = A("inline"), n = A(!1), l = A(), a = U(() => t.value === "popper" && !n.value);
  let i;
  Ac({
    suppressHighlightScroll: a,
    onHighlightScrollRequest(d) {
      i = d;
    }
  });
  function o(d, r) {
    (l.value !== d || t.value !== r) && (n.value = !1, i = void 0), l.value = d, t.value = r;
  }
  function s(d) {
    if (l.value !== d || t.value !== "popper" || n.value) return;
    n.value = !0;
    const r = i;
    i = void 0, e.value && (r == null || r());
  }
  function u(d) {
    l.value === d && (l.value = void 0, t.value = "inline", n.value = !1, i = void 0);
  }
  return {
    onContentPositionChange: o,
    onContentPlaced: s,
    onContentUnmount: u
  };
}
const [bl, dy] = /* @__PURE__ */ Dt("ComboboxRoot");
var cy = /* @__PURE__ */ qe({
  __name: "ComboboxRoot",
  props: {
    open: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    defaultOpen: {
      type: Boolean,
      required: !1
    },
    resetSearchTermOnBlur: {
      type: Boolean,
      required: !1,
      default: !0
    },
    resetSearchTermOnSelect: {
      type: Boolean,
      required: !1,
      default: !0
    },
    openOnFocus: {
      type: Boolean,
      required: !1,
      default: !1
    },
    openOnClick: {
      type: Boolean,
      required: !1,
      default: !1
    },
    ignoreFilter: {
      type: Boolean,
      required: !1
    },
    resetModelValueOnClear: {
      type: Boolean,
      required: !1,
      default: !1
    },
    clearValue: {
      type: Function,
      required: !1
    },
    unmountOnHide: {
      type: Boolean,
      required: !1,
      default: !0
    },
    modelValue: {
      type: null,
      required: !1
    },
    defaultValue: {
      type: null,
      required: !1
    },
    multiple: {
      type: Boolean,
      required: !1
    },
    max: {
      type: Number,
      required: !1,
      default: 0
    },
    dir: {
      type: String,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    highlightOnHover: {
      type: Boolean,
      required: !1,
      default: !0
    },
    loop: {
      type: Boolean,
      required: !1
    },
    by: {
      type: [String, Function],
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    name: {
      type: String,
      required: !1
    },
    required: {
      type: Boolean,
      required: !1
    }
  },
  emits: [
    "update:modelValue",
    "highlight",
    "update:open",
    "invalid"
  ],
  setup(e, { expose: t, emit: n }) {
    var Me, $e, We;
    const l = e, a = n, { primitiveElement: i, currentElement: o } = Gn(), { multiple: s, disabled: u, ignoreFilter: d, resetSearchTermOnSelect: r, openOnFocus: c, openOnClick: v, dir: m, resetModelValueOnClear: p, highlightOnHover: b, loop: w, unmountOnHide: k } = ml(l), $ = qs(m), x = /* @__PURE__ */ _n(l, "modelValue", a, {
      defaultValue: l.defaultValue ?? (s.value ? [] : void 0),
      passive: l.modelValue === void 0,
      deep: !0
    }), C = /* @__PURE__ */ _n(l, "open", a, {
      defaultValue: l.defaultOpen,
      passive: l.open === void 0
    }), L = mc({
      open: () => C.value,
      modelValue: () => x.value
    });
    let R = !1;
    async function N(ce) {
      var Ke, he;
      R = ce, C.value = ce, V.value = "", ce ? (await ut(), R = !1, (Ke = i.value) == null || Ke.highlightSelected(), B.value = !0, ue.value && ((he = ie.value) == null || he.focus())) : (B.value = !1, setTimeout(() => {
        !ce && l.resetSearchTermOnBlur && M.trigger();
      }, 1));
    }
    const M = /* @__PURE__ */ Xa(), B = A(!1), W = A(!1), ie = A(), ue = A(!0), pe = A(), Y = U(() => {
      var ce;
      return ((ce = i.value) == null ? void 0 : ce.highlightedElement) ?? void 0;
    }), K = uy(C);
    Ce([C, Y], ([ce], [Ke]) => {
      const he = i.value;
      he && (ce ? !Ke && !R && !Y.value && he.getItems().length && he.highlightSelected() : Y.value && (he.highlightedElement = null));
    });
    const ee = A(/* @__PURE__ */ new Map()), j = A(/* @__PURE__ */ new Map()), { contains: P } = op({ sensitivity: "base" }), V = A(""), E = U((ce) => {
      if (!V.value || l.ignoreFilter || W.value) return {
        count: ee.value.size,
        items: (ce == null ? void 0 : ce.items) ?? /* @__PURE__ */ new Map(),
        groups: (ce == null ? void 0 : ce.groups) ?? new Set(j.value.keys())
      };
      let Ke = 0;
      const he = /* @__PURE__ */ new Map(), le = /* @__PURE__ */ new Set();
      for (const [fe, q] of ee.value) {
        const z = P(q, V.value);
        he.set(fe, z ? 1 : 0), z && Ke++;
      }
      for (const [fe, q] of j.value) for (const z of q) if (he.get(z) > 0) {
        le.add(fe);
        break;
      }
      return {
        count: Ke,
        items: he,
        groups: le
      };
    });
    function I() {
      const ce = l.clearValue ? l.clearValue() : null;
      return s.value ? Array.isArray(ce) ? ce : [] : ce;
    }
    const Q = Et();
    Qe(() => {
      var ce, Ke, he;
      Q != null && Q.exposed && (Q.exposed.highlightItem = (ce = i.value) == null ? void 0 : ce.highlightItem, Q.exposed.highlightFirstItem = (Ke = i.value) == null ? void 0 : Ke.highlightFirstItem, Q.exposed.highlightSelected = (he = i.value) == null ? void 0 : he.highlightSelected);
    }), t({
      filtered: E,
      highlightedElement: Y,
      highlightItem: (Me = i.value) == null ? void 0 : Me.highlightItem,
      highlightFirstItem: ($e = i.value) == null ? void 0 : $e.highlightFirstItem,
      highlightSelected: (We = i.value) == null ? void 0 : We.highlightSelected
    });
    const Ne = dy(dc({
      modelValue: x,
      multiple: s,
      disabled: u,
      open: C,
      onOpenChange: N,
      ...K,
      contentId: "",
      isUserInputted: B,
      isVirtual: W,
      inputElement: ie,
      highlightedElement: Y,
      onInputElementChange: (ce) => ie.value = ce,
      focusInputOnOpen: ue,
      triggerElement: pe,
      onTriggerElementChange: (ce) => pe.value = ce,
      parentElement: o,
      resetSearchTermOnSelect: r,
      onResetSearchTerm: M.on,
      allItems: ee,
      allGroups: j,
      filterSearch: V,
      filterState: E,
      ignoreFilter: d,
      openOnFocus: c,
      openOnClick: v,
      resetModelValueOnClear: p,
      getClearValue: I,
      unmountOnHide: k
    }, ["contentId"]));
    return Aa("combobox", Ne, l, o), (ce, Ke) => (f(), _(S(ry), { scope: "combobox" }, {
      default: H(() => [F(S(Fh), He({
        ref_key: "primitiveElement",
        ref: i
      }, ce.$attrs, {
        modelValue: S(x),
        "onUpdate:modelValue": Ke[0] || (Ke[0] = (he) => wt(x) ? x.value = he : null),
        style: { pointerEvents: S(C) ? "auto" : void 0 },
        as: e.as,
        "as-child": e.asChild,
        dir: S($),
        multiple: S(s),
        max: l.max,
        name: e.name,
        required: e.required,
        disabled: S(u),
        "highlight-on-hover": S(b),
        loop: S(w),
        by: l.by,
        onInvalid: Ke[1] || (Ke[1] = (he) => a("invalid", he)),
        onHighlight: Ke[2] || (Ke[2] = (he) => a("highlight", he))
      }), {
        default: H(() => [Se(ce.$slots, "default", vl(Yn(S(L)())))]),
        _: 3
      }, 16, [
        "modelValue",
        "style",
        "as",
        "as-child",
        "dir",
        "multiple",
        "max",
        "name",
        "required",
        "disabled",
        "highlight-on-hover",
        "loop",
        "by"
      ])]),
      _: 3
    }));
  }
}), fy = cy, vy = /* @__PURE__ */ qe({
  __name: "ComboboxAnchor",
  props: {
    reference: {
      type: null,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  setup(e) {
    const { forwardRef: t } = at();
    return (n, l) => (f(), _(S(ng), {
      scope: "combobox",
      "as-child": "",
      reference: e.reference
    }, {
      default: H(() => [F(S(tt), He({
        ref: S(t),
        "as-child": e.asChild,
        as: e.as
      }, n.$attrs), {
        default: H(() => [Se(n.$slots, "default")]),
        _: 3
      }, 16, ["as-child", "as"])]),
      _: 3
    }, 8, ["reference"]));
  }
}), my = vy;
const [HI, py] = /* @__PURE__ */ Dt("ComboboxContent");
var hy = /* @__PURE__ */ qe({
  __name: "ComboboxContentImpl",
  props: {
    position: {
      type: String,
      required: !1,
      default: "inline"
    },
    bodyLock: {
      type: Boolean,
      required: !1
    },
    hideWhenEmpty: {
      type: Boolean,
      required: !1
    },
    memoDependencies: {
      type: Array,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    sideFlip: {
      type: Boolean,
      required: !1
    },
    fallbackAxisSideDirection: {
      type: String,
      required: !1
    },
    align: {
      type: null,
      required: !1
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    alignFlip: {
      type: Boolean,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    hideShiftedArrow: {
      type: Boolean,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    },
    disableUpdateOnLayoutShift: {
      type: Boolean,
      required: !1
    },
    prioritizePosition: {
      type: Boolean,
      required: !1
    },
    reference: {
      type: null,
      required: !1
    },
    dir: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1
    },
    present: {
      type: Boolean,
      required: !1,
      default: !0
    },
    layerPresent: {
      type: Boolean,
      required: !1,
      default: void 0
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside"
  ],
  setup(e, { emit: t }) {
    const n = e, l = t, { position: a } = ml(n), i = bl(), o = Symbol("ComboboxContent");
    Ce(a, ($) => i.onContentPositionChange(o, $), { immediate: !0 });
    const s = U(() => i.ignoreFilter.value ? i.allItems.value.size === 0 : i.filterState.value.count === 0), { forwardRef: u, currentElement: d } = at();
    cc(i, d), fc(i, d);
    const r = Rs(n.present && n.bodyLock);
    Ce([() => n.present, () => n.bodyLock], ([$, x]) => r.value = $ && x), sp();
    const c = U(() => {
      if (n.position === "popper") {
        const { present: $, layerPresent: x, ...C } = n;
        return C;
      } else return {};
    }), v = lc(c), m = {
      boxSizing: "border-box",
      "--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
      "--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
      "--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
      "--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
      "--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
    };
    py({ position: a });
    const p = A(!1);
    Qe(() => {
      var $;
      i.inputElement.value && (p.value = (($ = d.value) == null ? void 0 : $.contains(i.inputElement.value)) ?? !1, n.present && p.value && i.focusInputOnOpen.value && i.inputElement.value.focus());
    }), Ce(() => n.present, async ($, x) => {
      var L, R;
      if ($) {
        !x && p.value && (await ut(), n.present && i.focusInputOnOpen.value && ((L = i.inputElement.value) == null || L.focus()));
        return;
      }
      if (!x) return;
      const C = St();
      !C || !((R = d.value) != null && R.contains(C)) || (await ut(), Ft(i.triggerElement.value));
    }), $t(() => {
      i.onContentUnmount(o);
      const $ = St();
      p.value && (!$ || $ === document.body) && Ft(i.triggerElement.value);
    });
    function b($) {
      var L, R;
      if ((L = i.parentElement.value) != null && L.contains($)) return !0;
      const x = $ instanceof Element ? $.closest("label") : null, C = x == null ? void 0 : x.control;
      return !!C && !!((R = i.parentElement.value) != null && R.contains(C));
    }
    const w = [], k = { placed: () => i.onContentPlaced(o) };
    return ($, x) => (f(), _(S(Bh), { "as-child": "" }, {
      default: H(() => [F(S(bc), {
        "as-child": "",
        present: n.present,
        onMountAutoFocus: x[5] || (x[5] = Ue(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: x[6] || (x[6] = Ue(() => {
        }, ["prevent"]))
      }, {
        default: H(() => [F(S(yc), {
          "as-child": "",
          present: n.layerPresent ?? n.present,
          "disable-outside-pointer-events": e.disableOutsidePointerEvents,
          onDismiss: x[0] || (x[0] = (C) => S(i).onOpenChange(!1)),
          onFocusOutside: x[1] || (x[1] = (C) => {
            b(C.target) && C.preventDefault(), l("focusOutside", C);
          }),
          onInteractOutside: x[2] || (x[2] = (C) => l("interactOutside", C)),
          onEscapeKeyDown: x[3] || (x[3] = (C) => l("escapeKeyDown", C)),
          onPointerDownOutside: x[4] || (x[4] = (C) => {
            b(C.target) && C.preventDefault(), l("pointerDownOutside", C);
          })
        }, {
          default: H(() => [(f(), _(Oa(S(a) === "popper" ? S(oy) : S(tt)), He({
            ...$.$attrs,
            ...S(v)
          }, {
            id: S(i).contentId,
            ref: S(u),
            scope: S(a) === "popper" ? "combobox" : void 0,
            "memo-dependencies": S(a) === "popper" ? w : void 0,
            "data-state": S(i).open.value ? "open" : "closed",
            "data-empty": s.value ? "" : void 0,
            style: {
              display: n.hideWhenEmpty && s.value ? "none" : "flex",
              flexDirection: "column",
              outline: "none",
              ...S(a) === "popper" ? m : {}
            }
          }, rv(S(a) === "popper" ? k : {})), {
            default: H(() => [Se($.$slots, "default")]),
            _: 3
          }, 16, [
            "id",
            "scope",
            "memo-dependencies",
            "data-state",
            "data-empty",
            "style"
          ]))]),
          _: 3
        }, 8, ["present", "disable-outside-pointer-events"])]),
        _: 3
      }, 8, ["present"])]),
      _: 3
    }));
  }
}), gy = hy, yy = /* @__PURE__ */ qe({
  __name: "ComboboxContent",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    position: {
      type: String,
      required: !1
    },
    bodyLock: {
      type: Boolean,
      required: !1
    },
    hideWhenEmpty: {
      type: Boolean,
      required: !1
    },
    memoDependencies: {
      type: Array,
      required: !1
    },
    side: {
      type: null,
      required: !1
    },
    sideOffset: {
      type: Number,
      required: !1
    },
    sideFlip: {
      type: Boolean,
      required: !1
    },
    fallbackAxisSideDirection: {
      type: String,
      required: !1
    },
    align: {
      type: null,
      required: !1
    },
    alignOffset: {
      type: Number,
      required: !1
    },
    alignFlip: {
      type: Boolean,
      required: !1
    },
    avoidCollisions: {
      type: Boolean,
      required: !1
    },
    collisionBoundary: {
      type: null,
      required: !1
    },
    collisionPadding: {
      type: [Number, Object],
      required: !1
    },
    arrowPadding: {
      type: Number,
      required: !1
    },
    hideShiftedArrow: {
      type: Boolean,
      required: !1
    },
    sticky: {
      type: String,
      required: !1
    },
    hideWhenDetached: {
      type: Boolean,
      required: !1
    },
    positionStrategy: {
      type: String,
      required: !1
    },
    updatePositionStrategy: {
      type: String,
      required: !1
    },
    disableUpdateOnLayoutShift: {
      type: Boolean,
      required: !1
    },
    prioritizePosition: {
      type: Boolean,
      required: !1
    },
    reference: {
      type: null,
      required: !1
    },
    dir: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    },
    disableOutsidePointerEvents: {
      type: Boolean,
      required: !1
    }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside"
  ],
  setup(e, { emit: t }) {
    const n = e, a = pp(n, t), { forwardRef: i } = at(), o = bl();
    ac(o, zi(), void 0, "content"), o.contentId || (o.contentId = In(void 0, "reka-combobox-content"));
    const s = U(() => o.open.value || !!n.forceMount);
    return (u, d) => (f(), _(S(Ta), {
      present: e.forceMount || S(o).open.value,
      "force-mount": e.forceMount || !S(o).unmountOnHide.value
    }, {
      default: H(({ present: r }) => [xe(F(gy, He({
        ...S(a),
        ...u.$attrs
      }, {
        ref: S(i),
        present: S(o).unmountOnHide.value || r,
        "layer-present": (S(o).unmountOnHide.value || r) && s.value
      }), {
        default: H(() => [Se(u.$slots, "default")]),
        _: 3
      }, 16, ["present", "layer-present"]), [[qt, S(o).unmountOnHide.value || r]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), by = yy;
const [zc, ky] = /* @__PURE__ */ Dt("ComboboxGroup");
var wy = /* @__PURE__ */ qe({
  __name: "ComboboxGroup",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  setup(e) {
    const t = e, n = In(void 0, "reka-combobox-group"), l = bl(), a = U(() => l.ignoreFilter.value ? !0 : l.filterSearch.value ? l.filterState.value.groups.has(n) : !0), i = ky({
      id: n,
      labelId: ""
    });
    return Qe(() => {
      l.allGroups.value.has(n) || l.allGroups.value.set(n, /* @__PURE__ */ new Set());
    }), $t(() => {
      l.allGroups.value.delete(n);
    }), (o, s) => (f(), _(S(Kh), He({
      id: S(n),
      "aria-labelledby": S(i).labelId
    }, t, { hidden: a.value ? void 0 : !0 }), {
      default: H(() => [Se(o.$slots, "default")]),
      _: 3
    }, 16, [
      "id",
      "aria-labelledby",
      "hidden"
    ]));
  }
}), Cy = wy, Sy = /* @__PURE__ */ qe({
  __name: "ComboboxInput",
  props: {
    displayValue: {
      type: Function,
      required: !1
    },
    focusOnOpen: {
      type: Boolean,
      required: !1,
      default: !0
    },
    modelValue: {
      type: String,
      required: !1
    },
    autoFocus: {
      type: Boolean,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "input"
    }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, l = t, a = bl(), i = vc(a), o = Zi(), { primitiveElement: s, currentElement: u } = Gn(), d = /* @__PURE__ */ _n(n, "modelValue", l, { passive: n.modelValue === void 0 });
    Ce(() => n.focusOnOpen, (B) => a.focusInputOnOpen.value = B, { immediate: !0 }), Qe(() => {
      u.value && a.onInputElementChange(u.value);
    });
    let r;
    const { isComposing: c, shouldDeferInput: v, handleCompositionStart: m, handleCompositionUpdate: p, handleCompositionEnd: b } = Qd((B) => {
      const W = B.target;
      W && (B.data !== "" || W.value !== r) && k(W.value);
    });
    function w(B) {
      c.value || (B.preventDefault(), a.open.value || a.onOpenChange(!0));
    }
    function k(B) {
      r = void 0, a.open.value ? a.filterSearch.value = B : (a.onOpenChange(!0), ut(() => {
        B && (a.filterSearch.value = B, o.highlightFirstItem());
      }));
    }
    function $(B) {
      v.value || k(B.target.value);
    }
    function x() {
      a.openOnFocus.value && !a.open.value && a.onOpenChange(!0);
    }
    function C(B) {
      var pe, Y;
      if (!a.open.value) return;
      const W = B.relatedTarget;
      if (!W) return;
      const ie = (pe = a.parentElement.value) == null ? void 0 : pe.contains(W), ue = (Y = document.getElementById(a.contentId)) == null ? void 0 : Y.contains(W);
      !ie && !ue && requestAnimationFrame(() => {
        var j, P;
        if (!a.open.value) return;
        const K = document.activeElement;
        !((j = a.parentElement.value) != null && j.contains(K)) && !((P = document.getElementById(a.contentId)) != null && P.contains(K)) && a.onOpenChange(!1);
      });
    }
    function L() {
      a.openOnClick.value && !a.open.value && a.onOpenChange(!0);
    }
    function R() {
      const B = a.modelValue.value;
      return n.displayValue ? n.displayValue(B) : !a.multiple.value && B != null && typeof B != "object" ? B.toString() : "";
    }
    const N = U(() => {
      if (a.resetSearchTermOnSelect.value && !a.isUserInputted.value) return R();
    });
    function M(B = R()) {
      r = B, d.value = B, ut(() => {
        d.value = d.value;
      });
    }
    return a.onResetSearchTerm(() => {
      M();
    }), Ce(a.modelValue, () => {
      !c.value && N.value !== void 0 && M(N.value);
    }, {
      immediate: !0,
      deep: !0
    }), Ce([N, c], ([B, W]) => {
      W || B === void 0 || r === void 0 || B !== r && d.value === r && M(B);
    }), Ce(a.filterState, (B, W) => {
      !a.isVirtual.value && W.count === 0 && o.highlightFirstItem();
    }), (B, W) => {
      var ie;
      return f(), _(S(zh), {
        ref_key: "primitiveElement",
        ref: s,
        modelValue: S(d),
        "onUpdate:modelValue": W[0] || (W[0] = (ue) => wt(d) ? d.value = ue : null),
        as: e.as,
        "as-child": e.asChild,
        "auto-focus": e.autoFocus,
        disabled: e.disabled,
        "aria-expanded": S(a).open.value,
        "aria-controls": S(a).open.value ? S(i) : void 0,
        "aria-activedescendant": S(a).open.value ? (ie = S(o).highlightedElement.value) == null ? void 0 : ie.id : void 0,
        "aria-autocomplete": "list",
        role: "combobox",
        autocomplete: "off",
        onClick: L,
        onInput: $,
        onKeydown: xt(w, ["down", "up"]),
        onFocus: x,
        onBlur: C,
        onCompositionstart: S(m),
        onCompositionupdate: S(p),
        onCompositionend: S(b)
      }, {
        default: H(() => [Se(B.$slots, "default")]),
        _: 3
      }, 8, [
        "modelValue",
        "as",
        "as-child",
        "auto-focus",
        "disabled",
        "aria-expanded",
        "aria-controls",
        "aria-activedescendant",
        "onCompositionstart",
        "onCompositionupdate",
        "onCompositionend"
      ]);
    };
  }
}), xy = Sy, $y = /* @__PURE__ */ qe({
  __name: "ComboboxItem",
  props: {
    textValue: {
      type: String,
      required: !1
    },
    value: {
      type: null,
      required: !0
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const n = e, l = t, a = In(void 0, "reka-combobox-item"), i = bl(), o = zc(null), { primitiveElement: s, currentElement: u } = Gn();
    if (n.value === "") throw new Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
    const d = U(() => {
      if (i.isVirtual.value || i.ignoreFilter.value || !i.filterSearch.value) return !0;
      {
        const r = i.filterState.value.items.get(a);
        return r === void 0 ? !0 : r > 0;
      }
    });
    return Qe(() => {
      var c, v, m;
      i.allItems.value.set(a, n.textValue || ((c = u.value) == null ? void 0 : c.textContent) || ((v = u.value) == null ? void 0 : v.innerText));
      const r = o == null ? void 0 : o.id;
      r && (i.allGroups.value.has(r) ? (m = i.allGroups.value.get(r)) == null || m.add(a) : i.allGroups.value.set(r, /* @__PURE__ */ new Set([a])));
    }), $t(() => {
      var r;
      i.allItems.value.delete(a), o != null && o.id && ((r = i.allGroups.value.get(o.id)) == null || r.delete(a));
    }), (r, c) => d.value ? Is([
      d.value,
      S(i).disabled.value,
      e.disabled,
      n.value,
      n.as,
      n.asChild,
      ...Object.values(r.$attrs)
    ], () => (f(), _(S(Xh), He({ key: 0 }, n, {
      id: S(a),
      ref_key: "primitiveElement",
      ref: s,
      disabled: S(i).disabled.value || e.disabled,
      onSelect: c[0] || (c[0] = (v) => {
        var m;
        l("select", v), !v.defaultPrevented && (!S(i).multiple.value && !e.disabled && !S(i).disabled.value ? (v.preventDefault(), S(i).onOpenChange(!1), S(i).modelValue.value = n.value) : S(i).multiple.value && ((m = S(i).inputElement.value) == null || m.focus()));
      })
    }), {
      default: H((v) => [Se(r.$slots, "default", vl(Yn(v)), () => [G(h(e.value), 1)])]),
      _: 3
    }, 16, ["id", "disabled"])), c, 1) : D("v-if", !0);
  }
}), Ey = $y, Oy = /* @__PURE__ */ qe({
  __name: "ComboboxItemIndicator",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "span"
    }
  },
  setup(e) {
    const t = e;
    return (n, l) => (f(), _(S(Qh), vl(Yn(t)), {
      default: H(() => [Se(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Iy = Oy, Py = /* @__PURE__ */ qe({
  __name: "ComboboxLabel",
  props: {
    for: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "div"
    }
  },
  setup(e) {
    const t = e;
    at();
    const n = zc({
      id: "",
      labelId: ""
    });
    return n.labelId || (n.labelId = In(void 0, "reka-combobox-group-label")), rc(n, "labelId"), (l, a) => (f(), _(S(tt), He(t, { id: S(n).labelId }), {
      default: H(() => [Se(l.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), Ay = Py, Ty = /* @__PURE__ */ qe({
  __name: "ComboboxPortal",
  props: {
    to: {
      type: null,
      required: !1
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    defer: {
      type: Boolean,
      required: !1
    },
    forceMount: {
      type: Boolean,
      required: !1
    }
  },
  setup(e) {
    const t = e;
    return (n, l) => (f(), _(S(Sc), vl(Yn(t)), {
      default: H(() => [Se(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Vy = Ty, Ry = /* @__PURE__ */ qe({
  __name: "ComboboxTrigger",
  props: {
    disabled: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "button"
    }
  },
  setup(e) {
    const t = e, n = yl(), { forwardRef: l, currentElement: a } = at(), i = bl(), o = vc(i), s = U(() => t.disabled || i.disabled.value || !1);
    Qe(() => {
      a.value && i.onTriggerElementChange(a.value);
    });
    function u(d) {
      !i.open.value || i.focusInputOnOpen.value || !i.inputElement.value || (d.preventDefault(), i.inputElement.value.focus());
    }
    return (d, r) => (f(), _(S(tt), He(t, {
      ref: S(l),
      type: e.as === "button" ? "button" : void 0,
      tabindex: "-1",
      "aria-label": S(n)("comboboxTrigger"),
      "aria-haspopup": "listbox",
      "aria-expanded": S(i).open.value,
      "aria-controls": S(i).open.value ? S(o) : void 0,
      "data-state": S(i).open.value ? "open" : "closed",
      disabled: S(hl)(s.value, t.as, t.asChild),
      "data-disabled": s.value ? "" : void 0,
      "aria-disabled": s.value ?? void 0,
      onClick: r[0] || (r[0] = (c) => S(i).onOpenChange(!S(i).open.value)),
      onKeydown: xt(u, ["down", "up"])
    }), {
      default: H(() => [Se(d.$slots, "default")]),
      _: 3
    }, 16, [
      "type",
      "aria-label",
      "aria-expanded",
      "aria-controls",
      "data-state",
      "disabled",
      "data-disabled",
      "aria-disabled"
    ]));
  }
}), qy = Ry;
function My(e) {
  const t = Kl({ nonce: A() });
  return U(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
var Dy = /* @__PURE__ */ qe({
  __name: "ComboboxViewport",
  props: {
    nonce: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  setup(e) {
    const t = e, { forwardRef: n } = at(), { nonce: l } = ml(t), a = My(l), i = bl();
    return (o, s) => (f(), y(J, null, [F(S(tt), He({
      ...o.$attrs,
      ...t
    }, {
      ref: S(n),
      "data-reka-combobox-viewport": "",
      role: "presentation",
      style: {
        position: "relative",
        flex: S(i).isVirtual.value ? void 0 : 1,
        overflow: "auto"
      }
    }), {
      default: H(() => [Se(o.$slots, "default")]),
      _: 3
    }, 16, ["style"]), F(S(tt), {
      as: "style",
      nonce: S(a)
    }, {
      default: H(() => [...s[0] || (s[0] = [G(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), Ny = Dy;
const [Ly, WI] = /* @__PURE__ */ Dt("CheckboxGroupRoot"), [Fy, KI] = /* @__PURE__ */ Dt("FieldRoot");
var Uy = /* @__PURE__ */ qe({
  __name: "Label",
  props: {
    for: {
      type: String,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "label"
    }
  },
  setup(e) {
    const t = e;
    return at(), (n, l) => (f(), _(S(tt), He(t, { onMousedown: l[0] || (l[0] = (a) => {
      !a.defaultPrevented && a.detail > 1 && a.preventDefault();
    }) }), {
      default: H(() => [Se(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), By = Uy;
function Ws(e) {
  return e === "indeterminate";
}
function Hc(e) {
  return Ws(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function Wc(e, t) {
  let n = 0;
  for (const l of e) Dn(t, l) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function jy(e, t, n, l) {
  const a = e.filter((o) => !n(o)), i = t.filter((o) => !Dn(a, o));
  if (Wc(e, t) !== !0) {
    const o = [...t];
    for (const s of a) {
      if (!va(l) && o.length >= l) break;
      Dn(o, s) || o.push(s);
    }
    if (o.length !== t.length) return o;
  }
  return i;
}
function zy(e, t, n) {
  const l = e.modelValue !== void 0;
  let a = !1;
  const i = /* @__PURE__ */ _n(e, "modelValue", t, {
    defaultValue: n,
    passive: !l,
    shouldEmit: () => !a
  });
  return l ? i : (Ce(i, (o) => {
    a = !1, e.modelValue !== void 0 && Xe(o) !== Xe(e.modelValue) && (a = !0, i.value = e.modelValue);
  }, { flush: "post" }), U({
    get: () => e.modelValue !== void 0 ? e.modelValue : i.value,
    set: (o) => i.value = o
  }));
}
const [Hy, Wy] = /* @__PURE__ */ Dt("CheckboxRoot");
let Ky = 0;
var _y = /* @__PURE__ */ qe({
  inheritAttrs: !1,
  __name: "CheckboxRoot",
  props: {
    defaultValue: {
      type: null,
      required: !1
    },
    modelValue: {
      type: null,
      required: !1,
      default: void 0
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    parent: {
      type: Boolean,
      required: !1
    },
    value: {
      type: null,
      required: !1,
      default: "on"
    },
    id: {
      type: String,
      required: !1
    },
    trueValue: {
      type: null,
      required: !1,
      default: () => !0
    },
    falseValue: {
      type: null,
      required: !1,
      default: () => !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "button"
    },
    name: {
      type: String,
      required: !1
    },
    required: {
      type: Boolean,
      required: !1
    }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, l = t, { forwardRef: a, currentElement: i } = at(), o = Ly(null), s = U(() => !!(o && n.parent)), u = () => !!(o != null && o.allValues.value && !n.parent), d = It(u() ? In(void 0, "reka-checkbox") : void 0), r = Fy(null), c = zy(n, l, n.defaultValue ?? n.falseValue), v = U(() => {
      const j = o == null ? void 0 : o.max.value;
      if (va(j) || s.value) return !1;
      const P = o.modelValue.value ?? [];
      return !Dn(P, n.value) && P.length >= j;
    }), m = U(() => !!(o != null && o.disabled.value || n.disabled || r != null && r.disabled.value)), p = U(() => m.value || v.value), b = { value: !!r && !o }, w = U(() => n.id ?? (b.value ? r == null ? void 0 : r.fieldId.value : d.value)), k = U(() => n.name ?? (r == null ? void 0 : r.name.value)), $ = U(() => r ? n.required || r.required.value : n.required), x = U(() => Fn(c.value, n.trueValue)), C = U(() => va(o == null ? void 0 : o.modelValue.value) ? c.value === "indeterminate" ? "indeterminate" : x.value : s.value ? Wc(o.allValues.value ?? [], o.modelValue.value) : Dn(o.modelValue.value, n.value));
    function L(j) {
      if (p.value) return;
      const P = typeof j == "boolean" ? j : void 0;
      if (P !== void 0 && C.value === P) return;
      const V = P ?? C.value !== !0;
      if (va(o == null ? void 0 : o.modelValue.value))
        c.value === "indeterminate" ? c.value = P === !1 ? n.falseValue : n.trueValue : c.value = x.value ? n.falseValue : n.trueValue;
      else {
        let E = [...o.modelValue.value || []];
        if (s.value) {
          const I = Y().filter(($e) => $e.disabled()), Q = ($e) => I.some((We) => Fn(We.value(), $e)), Ne = o.allValues.value ?? [], Me = jy(Ne, E, Q, o.max.value);
          if (P === !0 && Me.length <= E.length) return;
          E = P === !1 && C.value !== !0 ? E.filter(($e) => Q($e) || !Dn(Ne, $e)) : Me;
        } else if (Dn(E, n.value)) {
          const I = E.findIndex((Q) => Fn(Q, n.value));
          E.splice(I, 1);
        } else E.push(n.value);
        o.modelValue.value = E;
      }
      b.value && (r == null || r.handleControlInput({ value: V }));
    }
    b.value && Ce(C, (j) => {
      r == null || r.reportControlState({ filled: j === !0 });
    });
    const R = ec(i), N = hp(), M = zi(), B = U(() => {
      var j;
      if (!M["aria-label"])
        return w.value && i.value ? (j = document.querySelector(`[for="${w.value}"]`)) == null ? void 0 : j.innerText : void 0;
    });
    function W() {
      const j = (P, V) => [P, V].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": j(M["aria-labelledby"], b.value ? r == null ? void 0 : r.labelId.value : void 0),
        "aria-describedby": j(M["aria-describedby"], r == null ? void 0 : r.describedBy.value),
        "aria-invalid": M["aria-invalid"] ?? ((r == null ? void 0 : r.invalid.value) || void 0)
      };
    }
    function ie() {
      r == null || r.handleControlFocus();
    }
    function ue() {
      b.value ? r == null || r.handleControlBlur() : r == null || r.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let pe;
    Qe(() => {
      b.value && (pe = r == null ? void 0 : r.registerControl({
        id: () => w.value,
        element: () => i.value,
        getValue: () => C.value,
        required: () => n.required,
        isFilled: (j) => j === !0
      }));
    }), Jt(() => pe == null ? void 0 : pe());
    function Y() {
      const j = o.allValues.value ?? [];
      return [...o.items].filter((P) => Dn(j, P.value()));
    }
    const K = U(() => s.value && Y().map((j) => j.id()).filter(Boolean).join(" ") || void 0);
    if (o) {
      const j = o.items, P = {
        value: () => n.value,
        disabled: () => m.value,
        id: () => w.value
      };
      let V = d.value;
      Qe(() => {
        u() && j.add(P);
      }), Ce(u, (E) => {
        E ? (V ?? (V = `reka-checkbox-late-${++Ky}`), d.value = V, j.add(P)) : (d.value = void 0, j.delete(P));
      }), Jt(() => j.delete(P));
    }
    const ee = Wy({
      disabled: m,
      state: C
    });
    return Aa("checkbox", ee, n, i, L), (j, P) => {
      var V, E, I;
      return f(), y(J, null, [(f(), _(Oa((V = S(o)) != null && V.rovingFocus.value ? S(o).RovingFocusItem : S(tt)), He({
        ...(E = S(r)) == null ? void 0 : E.dataAttributes.value,
        "aria-controls": K.value,
        ...j.$attrs,
        ...S(N),
        ...W()
      }, {
        id: w.value,
        ref: S(a),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": S(Ws)(C.value) ? "mixed" : C.value,
        "aria-required": $.value,
        "aria-label": j.$attrs["aria-label"] || B.value,
        "data-state": S(Hc)(C.value),
        "aria-disabled": p.value ? "true" : void 0,
        "data-disabled": m.value ? "" : void 0,
        disabled: S(hl)(m.value, n.as, n.asChild),
        focusable: (I = S(o)) != null && I.rovingFocus.value ? !m.value : void 0,
        onKeydown: xt(Ue(() => {
        }, ["prevent"]), ["enter"]),
        onClick: L,
        onFocus: ie,
        onBlur: ue
      }), {
        default: H(() => [Se(j.$slots, "default", {
          modelValue: S(c),
          state: C.value
        })]),
        _: 3
      }, 16, [
        "id",
        "as-child",
        "as",
        "type",
        "aria-checked",
        "aria-required",
        "aria-label",
        "data-state",
        "aria-disabled",
        "data-disabled",
        "disabled",
        "focusable",
        "onKeydown"
      ])), !S(o) && k.value && S(R) ? (f(), _(S(Pc), He({
        key: 0,
        type: "checkbox",
        checked: !!C.value,
        name: k.value,
        value: e.value,
        disabled: m.value,
        required: $.value
      }, S(N)), null, 16, [
        "checked",
        "name",
        "value",
        "disabled",
        "required"
      ])) : D("v-if", !0)], 64);
    };
  }
}), Gy = _y, Jy = /* @__PURE__ */ qe({
  __name: "CheckboxIndicator",
  props: {
    forceMount: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "span"
    }
  },
  setup(e) {
    const { forwardRef: t } = at(), n = Hy();
    return (l, a) => (f(), _(S(Ta), { present: e.forceMount || S(Ws)(S(n).state.value) || S(n).state.value === !0 }, {
      default: H(() => [F(S(tt), He({
        ref: S(t),
        "data-state": S(Hc)(S(n).state.value),
        "data-disabled": S(n).disabled.value ? "" : void 0,
        style: { pointerEvents: "none" },
        "as-child": e.asChild,
        as: e.as
      }, l.$attrs), {
        default: H(() => [Se(l.$slots, "default")]),
        _: 3
      }, 16, [
        "data-state",
        "data-disabled",
        "as-child",
        "as"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), Yy = Jy, Xy = /* @__PURE__ */ qe({
  __name: "PaginationEllipsis",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  setup(e) {
    const t = e, { forwardRef: n, currentElement: l } = at(), a = A(!1), i = 'img[alt]:not([alt=""]), [aria-label], [aria-labelledby], [title]', o = "a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]";
    function s() {
      var v;
      const u = l.value;
      if (!u || typeof u.matches != "function") {
        a.value = !1;
        return;
      }
      const d = ((v = u.textContent) == null ? void 0 : v.trim()) ?? "", r = u.matches(o) || !!u.querySelector(o), c = u.matches(i) || !!u.querySelector(i);
      a.value = !r && !c && (d === "" || d === "…" || d === "...");
    }
    return Qe(s), zm(l, s, {
      childList: !0,
      subtree: !0,
      characterData: !0,
      attributeFilter: [
        "href",
        "tabindex",
        "contenteditable",
        "alt",
        "aria-label",
        "aria-labelledby",
        "title"
      ]
    }), (u, d) => (f(), _(S(tt), He(t, {
      ref: S(n),
      "data-type": "ellipsis",
      "aria-hidden": a.value ? !0 : void 0
    }), {
      default: H(() => [Se(u.$slots, "default", {}, () => [d[0] || (d[0] = G("…", -1))])]),
      _: 3
    }, 16, ["aria-hidden"]));
  }
}), Zy = Xy;
const [Jl, Qy] = /* @__PURE__ */ Dt("PaginationRoot");
var eb = /* @__PURE__ */ qe({
  __name: "PaginationRoot",
  props: {
    page: {
      type: Number,
      required: !1
    },
    defaultPage: {
      type: Number,
      required: !1,
      default: 1
    },
    itemsPerPage: {
      type: Number,
      required: !0
    },
    total: {
      type: Number,
      required: !1,
      default: 0
    },
    siblingCount: {
      type: Number,
      required: !1,
      default: 2
    },
    disabled: {
      type: Boolean,
      required: !1
    },
    showEdges: {
      type: Boolean,
      required: !1,
      default: !1
    },
    clampPage: {
      type: Boolean,
      required: !1
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "nav"
    }
  },
  emits: ["update:page"],
  setup(e, { emit: t }) {
    const n = e, l = t, a = yl(), i = zi(), o = U(() => n.as === "nav" && !n.asChild && !i["aria-labelledby"] ? a("paginationLabel") : void 0), { siblingCount: s, disabled: u, showEdges: d } = ml(n);
    at();
    let r;
    const c = /* @__PURE__ */ _n(n, "page", l, {
      defaultValue: n.defaultPage,
      passive: n.page === void 0,
      shouldEmit: (p) => p !== r
    }), v = U(() => Math.max(1, Math.ceil(n.total / (n.itemsPerPage || 1)))), m = U({
      get: () => n.clampPage ? go(c.value, 1, v.value) : c.value,
      set(p) {
        c.value = go(p, 1, v.value);
      }
    });
    return Ce([
      () => n.clampPage,
      c,
      v
    ], ([p, b, w]) => {
      const k = go(b, 1, w);
      !p || b === k || (r = k, l("update:page", k), c.value = k, ut(() => r = void 0));
    }, { immediate: !0 }), Qy({
      page: m,
      onPageChange(p) {
        m.value = p;
      },
      pageCount: v,
      siblingCount: s,
      disabled: u,
      showEdges: d
    }), (p, b) => (f(), _(S(tt), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": o.value
    }, {
      default: H(() => [Se(p.$slots, "default", {
        page: m.value,
        pageCount: v.value
      })]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "aria-label"
    ]));
  }
}), tb = eb, nb = /* @__PURE__ */ qe({
  __name: "PaginationFirst",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "button"
    }
  },
  setup(e) {
    const t = e, n = yl(), l = Jl();
    at();
    const a = U(() => l.page.value === 1 || l.disabled.value);
    return (i, o) => (f(), _(S(tt), He(t, {
      "aria-label": S(n)("paginationFirst"),
      type: e.as === "button" ? "button" : void 0,
      disabled: S(hl)(a.value, t.as, t.asChild),
      onClick: o[0] || (o[0] = (s) => !a.value && S(l).onPageChange(1))
    }), {
      default: H(() => [Se(i.$slots, "default", {}, () => [o[1] || (o[1] = G("First page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), lb = nb, ab = /* @__PURE__ */ qe({
  __name: "PaginationLast",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "button"
    }
  },
  setup(e) {
    const t = e, n = yl(), l = Jl();
    at();
    const a = U(() => l.page.value === l.pageCount.value || l.disabled.value);
    return (i, o) => (f(), _(S(tt), He(t, {
      "aria-label": S(n)("paginationLast"),
      type: e.as === "button" ? "button" : void 0,
      disabled: S(hl)(a.value, t.as, t.asChild),
      onClick: o[0] || (o[0] = (s) => !a.value && S(l).onPageChange(S(l).pageCount.value))
    }), {
      default: H(() => [Se(i.$slots, "default", {}, () => [o[1] || (o[1] = G("Last page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), ib = ab;
function Rn(e, t) {
  const n = t - e + 1;
  return Array.from({ length: n }, (l, a) => a + e);
}
function ob(e) {
  return e.map((t) => typeof t == "number" ? {
    type: "page",
    value: t
  } : { type: "ellipsis" });
}
const ja = "ellipsis";
function sb(e, t, n, l) {
  const i = t, o = Math.max(e - n, 1), s = Math.min(e + n, i);
  if (l) {
    const d = Math.min(2 * n + 5, t) - 2, r = o > 3 && Math.abs(i - d - 1 + 1) > 2 && Math.abs(o - 1) > 2, c = s < i - 2 && Math.abs(i - d) > 2 && Math.abs(i - s) > 2;
    if (!r && c)
      return [
        ...Rn(1, d),
        ja,
        i
      ];
    if (r && !c) {
      const m = Rn(i - d + 1, i);
      return [
        1,
        ja,
        ...m
      ];
    }
    if (r && c) {
      const m = Rn(o, s);
      return [
        1,
        ja,
        ...m,
        ja,
        i
      ];
    }
    return Rn(1, i);
  } else {
    const u = n * 2 + 1;
    return t < u ? Rn(1, i) : e <= n + 1 ? Rn(1, u) : t - e <= n ? Rn(t - u + 1, i) : Rn(o, s);
  }
}
var rb = /* @__PURE__ */ qe({
  __name: "PaginationList",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1
    }
  },
  setup(e) {
    const t = e;
    at();
    const n = Jl(), l = U(() => ob(sb(n.page.value, n.pageCount.value, n.siblingCount.value, n.showEdges.value)));
    return (a, i) => (f(), _(S(tt), vl(Yn(t)), {
      default: H(() => [Se(a.$slots, "default", { items: l.value })]),
      _: 3
    }, 16));
  }
}), ub = rb, db = /* @__PURE__ */ qe({
  __name: "PaginationListItem",
  props: {
    value: {
      type: Number,
      required: !0
    },
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "button"
    }
  },
  setup(e) {
    const t = e, n = yl();
    at();
    const l = Jl(), a = U(() => l.page.value === t.value), i = U(() => l.disabled.value);
    return (o, s) => (f(), _(S(tt), He(t, {
      "data-type": "page",
      "aria-label": S(n)("paginationPage", { page: e.value }),
      "aria-current": a.value ? "page" : void 0,
      "data-selected": a.value ? "true" : void 0,
      disabled: S(hl)(i.value, t.as, t.asChild),
      type: e.as === "button" ? "button" : void 0,
      onClick: s[0] || (s[0] = (u) => !i.value && S(l).onPageChange(e.value))
    }), {
      default: H(() => [Se(o.$slots, "default", {}, () => [G(h(e.value), 1)])]),
      _: 3
    }, 16, [
      "aria-label",
      "aria-current",
      "data-selected",
      "disabled",
      "type"
    ]));
  }
}), cb = db, fb = /* @__PURE__ */ qe({
  __name: "PaginationNext",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "button"
    }
  },
  setup(e) {
    const t = e, n = yl();
    at();
    const l = Jl(), a = U(() => l.page.value >= l.pageCount.value || l.disabled.value);
    return (i, o) => (f(), _(S(tt), He(t, {
      "aria-label": S(n)("paginationNext"),
      type: e.as === "button" ? "button" : void 0,
      disabled: S(hl)(a.value, t.as, t.asChild),
      onClick: o[0] || (o[0] = (s) => !a.value && S(l).onPageChange(S(l).page.value + 1))
    }), {
      default: H(() => [Se(i.$slots, "default", {}, () => [o[1] || (o[1] = G("Next page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), vb = fb, mb = /* @__PURE__ */ qe({
  __name: "PaginationPrev",
  props: {
    asChild: {
      type: Boolean,
      required: !1
    },
    as: {
      type: [
        String,
        Object,
        Function
      ],
      required: !1,
      default: "button"
    }
  },
  setup(e) {
    const t = e, n = yl();
    at();
    const l = Jl(), a = U(() => l.page.value <= 1 || l.disabled.value);
    return (i, o) => (f(), _(S(tt), He(t, {
      "aria-label": S(n)("paginationPrev"),
      type: e.as === "button" ? "button" : void 0,
      disabled: S(hl)(a.value, t.as, t.asChild),
      onClick: o[0] || (o[0] = (s) => !a.value && S(l).onPageChange(S(l).page.value - 1))
    }), {
      default: H(() => [Se(i.$slots, "default", {}, () => [o[1] || (o[1] = G("Prev page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), pb = mb;
const ta = Object.freeze({
  searchable: !0,
  grouped: !0,
  clearable: !0,
  multiple: !1,
  placeholder: "انتخاب کنید"
}), hb = ["width", "height"], gb = ["innerHTML"], yb = ["href"], Le = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = Ln("carvanak-icons", typeof icons > "u" ? null : icons);
    return (n, l) => (f(), y("svg", {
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
      S(t) ? (f(), y("g", {
        key: 0,
        innerHTML: Object.hasOwn(S(t), e.name) ? S(t)[e.name] : null
      }, null, 8, gb)) : (f(), y("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, yb))
    ], 8, hb));
  }
};
function Xt(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const bb = {
  key: 0,
  class: "lab-caption"
}, kb = ["disabled", "onClick"], wb = ["disabled"], Cb = { key: 0 }, Sb = { key: 1 }, xb = {
  key: 0,
  class: "lab-choice option-check",
  "aria-hidden": "true",
  inert: ""
}, xi = {
  __name: "ComboBox",
  props: /* @__PURE__ */ mt({
    showLabel: Boolean,
    label: String,
    options: Array,
    searchable: { type: Boolean, default: ta.searchable },
    multiple: { type: Boolean, default: ta.multiple },
    grouped: { type: Boolean, default: ta.grouped },
    clearable: { type: Boolean, default: ta.clearable },
    disabled: Boolean,
    required: Boolean,
    loading: Boolean,
    max: Number,
    navigation: Boolean,
    placeholder: { default: ta.placeholder }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ mt(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = A(), a = A(document.documentElement.dir || "rtl"), i = A(!1), o = A(!1);
    Qe(() => {
      var k, $, x, C;
      a.value = getComputedStyle(l.value.$el.closest(".lab-combo").parentElement).direction, i.value = !!(($ = (k = l.value) == null ? void 0 : k.$el) != null && $.closest(".page-size")), o.value = !!((C = (x = l.value) == null ? void 0 : x.$el) != null && C.closest("dialog"));
    });
    const s = bt(e, "modelValue"), u = t, d = A(""), r = U(
      () => n.options.map(
        (k) => typeof k == "string" ? { label: k, value: k } : k
      )
    ), c = U(
      () => n.multiple ? s.value ?? [] : [s.value]
    ), v = U(() => {
      const k = /* @__PURE__ */ new Map();
      for (const $ of r.value) {
        if (!Xt($.label).includes(Xt(d.value))) continue;
        const x = n.grouped ? $.group || "سایر" : "";
        k.has(x) || k.set(x, []), k.get(x).push($);
      }
      return Array.from(k);
    });
    function m(k) {
      var $;
      return (($ = r.value.find((x) => x.value === k)) == null ? void 0 : $.label) ?? "";
    }
    function p(k) {
      n.navigation ? u("navigate", k) : s.value = k, d.value = "";
    }
    function b(k) {
      d.value = k, u("search", k);
    }
    function w() {
      n.multiple && !d.value && p(c.value.slice(0, -1));
    }
    return (k, $) => (f(), y(J, null, [
      e.showLabel ? (f(), y("span", bb, h(e.label), 1)) : D("", !0),
      F(S(fy), {
        class: "lab-combo",
        dir: a.value,
        multiple: e.multiple,
        "model-value": s.value,
        disabled: e.disabled,
        "open-on-click": "",
        "ignore-filter": "",
        "onUpdate:modelValue": p,
        "onUpdate:open": $[2] || ($[2] = (x) => !x && b(""))
      }, {
        default: H(() => [
          F(S(my), {
            ref_key: "anchor",
            ref: l,
            class: "lab-anchor"
          }, {
            default: H(() => [
              e.multiple ? (f(!0), y(J, { key: 0 }, ve(c.value, (x) => (f(), y("button", {
                key: x,
                class: "lab-token",
                type: "button",
                disabled: e.disabled,
                onClick: Ue((C) => p(c.value.filter((L) => L !== x)), ["stop"])
              }, h(m(x)) + " × ", 9, kb))), 128)) : D("", !0),
              F(S(xy), {
                "aria-label": e.label,
                "aria-required": e.required,
                readonly: !e.searchable,
                "display-value": e.multiple ? () => "" : m,
                placeholder: e.multiple && c.value.length ? "" : e.placeholder,
                onInput: $[0] || ($[0] = (x) => b(x.target.value)),
                onKeydown: xt(w, ["backspace"])
              }, null, 8, ["aria-label", "aria-required", "readonly", "display-value", "placeholder"]),
              e.clearable && c.value.some((x) => x != null) ? (f(), y("button", {
                key: 1,
                type: "button",
                "aria-label": "پاک کردن انتخاب",
                disabled: e.disabled,
                onClick: $[1] || ($[1] = Ue((x) => p(e.multiple ? [] : null), ["stop"]))
              }, " × ", 8, wb)) : D("", !0),
              F(S(qy), { "aria-label": "گزینه‌ها" }, {
                default: H(() => [
                  F(Le, {
                    name: "chevron-down",
                    size: 16
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 512),
          F(S(Vy), { disabled: o.value }, {
            default: H(() => [
              F(S(by), {
                class: rt(["lab-popup lab-options", { "lab-page-options": i.value }]),
                dir: a.value,
                position: "popper",
                "side-offset": 5,
                "collision-padding": 10
              }, {
                default: H(() => [
                  F(S(Ny), null, {
                    default: H(() => [
                      e.loading ? (f(), y("p", Cb, "در حال بارگذاری…")) : v.value.length ? (f(!0), y(J, { key: 2 }, ve(v.value, ([x, C]) => (f(), _(S(Cy), { key: x }, {
                        default: H(() => [
                          x ? (f(), _(S(Ay), { key: 0 }, {
                            default: H(() => [
                              G(h(x), 1)
                            ]),
                            _: 2
                          }, 1024)) : D("", !0),
                          (f(!0), y(J, null, ve(C, (L) => (f(), _(S(Ey), {
                            key: L.value,
                            value: L.value,
                            disabled: L.disabled || !!(e.multiple && e.max && c.value.length >= e.max && !c.value.includes(L.value))
                          }, {
                            default: H(() => [
                              e.multiple ? (f(), y("span", xb, [
                                F(S(Gy), {
                                  as: "span",
                                  tabindex: "-1",
                                  "model-value": c.value.includes(L.value)
                                }, {
                                  default: H(() => [
                                    F(S(Yy), null, {
                                      default: H(() => [
                                        F(Le, {
                                          name: "check",
                                          size: 14
                                        })
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["model-value"])
                              ])) : D("", !0),
                              G(" " + h(L.label), 1),
                              !i.value && !e.multiple ? (f(), _(S(Iy), { key: 1 }, {
                                default: H(() => [
                                  F(Le, {
                                    name: "check",
                                    size: 14
                                  })
                                ]),
                                _: 1
                              })) : D("", !0)
                            ]),
                            _: 2
                          }, 1032, ["value", "disabled"]))), 128))
                        ]),
                        _: 2
                      }, 1024))), 128)) : (f(), y("p", Sb, "نتیجه‌ای پیدا نشد"))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["dir", "class"])
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        _: 1
      }, 8, ["dir", "multiple", "model-value", "disabled"])
    ], 64));
  }
}, dt = {
  __name: "SelectBox",
  setup(e) {
    const t = A(), n = It([]), l = A(), a = A(""), i = A(!1), o = A(!1);
    let s = "";
    function u() {
      var p, b, w;
      const r = (p = t.value) == null ? void 0 : p.querySelector("select");
      if (!r) return;
      const c = Array.from(r.options, (k, $) => ({ label: k.label, value: $, disabled: k.disabled })), v = JSON.stringify(c);
      v !== s && (n.value = c, s = v), l.value = r.selectedIndex < 0 ? null : r.selectedIndex, i.value = r.disabled, o.value = r.required && !r.value;
      const m = r.closest("label");
      a.value = r.getAttribute("aria-label") || ((w = (b = m == null ? void 0 : m.firstChild) == null ? void 0 : b.textContent) == null ? void 0 : w.trim()) || r.name || "انتخاب";
    }
    function d(r) {
      const c = t.value.querySelector("select");
      c.selectedIndex = r, c.dispatchEvent(new Event("change", { bubbles: !0 })), ut(u);
    }
    return Qe(u), rl(u), (r, c) => (f(), y("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      g("span", {
        hidden: "",
        onChange: u,
        onInvalidCapture: c[0] || (c[0] = Ue((v) => {
          var m;
          return (m = t.value.querySelector("input")) == null ? void 0 : m.focus();
        }, ["prevent"]))
      }, [
        Se(r.$slots, "default")
      ], 32),
      F(xi, {
        label: a.value,
        options: n.value,
        disabled: i.value,
        required: o.value,
        searchable: n.value.length > 6,
        grouped: !1,
        clearable: !1,
        "model-value": l.value,
        "onUpdate:modelValue": d
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, $b = { class: "ck-field" }, Eb = ["aria-required", "id", "aria-describedby", "aria-invalid"], Ob = ["value"], Ib = ["aria-required", "id", "aria-describedby", "aria-invalid"], Pb = ["aria-required", "id", "aria-describedby", "aria-invalid"], Ab = ["id", "role"], Tb = { key: 1 }, ol = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ mt({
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
    const t = bt(e, "modelValue"), n = pl();
    return (l, a) => (f(), y("div", $b, [
      F(S(By), { for: S(n) }, {
        default: H(() => [
          G(h(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (f(), _(dt, { key: 0 }, {
        default: H(() => [
          xe(g("select", He(l.$attrs, {
            "aria-required": !!l.$attrs.required || l.$attrs.required === "",
            id: S(n),
            "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
            "aria-describedby": S(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (f(!0), y(J, null, ve(e.options, (i) => (f(), y("option", {
              key: i,
              value: i
            }, h(i), 9, Ob))), 128))
          ], 16, Eb), [
            [pt, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? xe((f(), y("textarea", He({ key: 1 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: S(n),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": S(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Ib)), [
        [Ze, t.value]
      ]) : xe((f(), y("input", He({ key: 2 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: S(n),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": S(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Pb)), [
        [Ps, t.value]
      ]),
      Se(l.$slots, "action", { id: S(n) }),
      xe(g("small", {
        id: S(n) + "-hint",
        class: rt({ "ck-error": e.error }),
        role: e.error ? "alert" : e.help ? "status" : void 0
      }, [
        !e.error && e.help ? Se(l.$slots, "hintIcon", { key: 0 }) : D("", !0),
        G(h(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (f(), y("span", Tb, h(String(t.value ?? "").length) + " از " + h(l.$attrs.maxlength) + " نویسه", 1)) : D("", !0)
      ], 10, Ab), [
        [qt, e.error || e.help || e.counter]
      ])
    ]));
  }
}), Eo = Object.freeze({
  tone: "primary",
  variant: "solid",
  size: "md",
  state: "normal"
}), Vb = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], Rb = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, st = {
  __name: "Button",
  props: {
    type: { default: "button" },
    tone: { default: Eo.tone },
    variant: { default: Eo.variant },
    size: { default: Eo.size },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, n) => (f(), y("button", {
      type: e.type,
      class: rt(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (f(), y("span", Rb)) : Se(t.$slots, "icon", { key: 1 }),
      Se(t.$slots, "default")
    ], 10, Vb));
  }
}, lo = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ mt({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = bt(e, "modelValue"), n = A(!1);
    return Ce(t, (l) => {
      l || (n.value = !1);
    }), (l, a) => (f(), _(ol, He({
      modelValue: t.value,
      "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i)
    }, l.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: H(({ id: i }) => [
        F(st, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": i,
          "aria-pressed": n.value,
          onClick: a[0] || (a[0] = (o) => n.value = !n.value)
        }, {
          default: H(() => [
            F(Le, {
              name: n.value ? "eye" : "eye-off",
              size: 17
            }, null, 8, ["name"])
          ]),
          _: 1
        }, 8, ["icon-label", "aria-controls", "aria-pressed"])
      ]),
      _: 1
    }, 16, ["modelValue", "type"]));
  }
}), qb = { class: "setup-bar" }, Mb = { class: "setup-heading" }, Db = { class: "setup-grid" }, Nb = { class: "lab-caption" }, Lb = { class: "setup-product" }, Fb = { class: "setup-grid" }, Ub = { class: "setup-grid" }, Bb = {
  key: 0,
  role: "alert"
}, jb = {
  __name: "Setup",
  props: ["busy", "error"],
  emits: ["install"],
  setup(e, { emit: t }) {
    const n = e, l = t, a = A("fa"), i = A("IRT"), o = A(""), s = A(""), u = A(""), d = A(""), r = A(localStorage.getItem("admin-theme") === "dark"), c = ($, x) => a.value === "fa" ? $ : x, v = A(!1), m = ($) => new TextEncoder().encode($).length, p = U(
      () => !o.value.trim() || m(o.value.trim()) > 250
    ), b = U(
      () => d.value.length < 12 || m(d.value) > 256
    );
    On(() => {
      document.documentElement.lang = a.value, document.documentElement.dir = c("rtl", "ltr"), document.body.classList.toggle("dark", r.value), document.title = c("نصب کاروانک", "Install Carvanak");
    });
    function w() {
      r.value = !r.value, localStorage.setItem("admin-theme", r.value ? "dark" : "light");
    }
    function k($) {
      if (n.busy) return;
      v.value = !0;
      const x = $.currentTarget;
      if (p.value) return x.elements.Name.focus();
      if (b.value) return x.elements.Password.focus();
      if (!s.value.trim()) return x.elements.Code.focus();
      l("install", {
        Name: o.value.trim(),
        Lang: a.value,
        Kind: "physical",
        Unit: i.value,
        Email: u.value.trim(),
        Password: d.value,
        Code: s.value.trim()
      });
    }
    return ($, x) => (f(), y(J, null, [
      (f(), _(Ui, { to: "body > header" }, [
        g("div", qb, [
          g("strong", null, h(c("کاروانک", "Carvanak")), 1),
          g("b", null, h(c("نصب فروشگاه", "Store setup")), 1),
          F(st, {
            variant: "outline",
            size: "sm",
            "icon-label": c("تغییر روشنایی", "Toggle theme"),
            "aria-pressed": r.value,
            onClick: w
          }, {
            default: H(() => [
              F(Le, {
                name: r.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ]),
            _: 1
          }, 8, ["icon-label", "aria-pressed"])
        ])
      ])),
      g("form", {
        class: "setup-form",
        onSubmit: Ue(k, ["prevent"])
      }, [
        g("div", Mb, [
          g("h1", null, h(c("فروشگاه‌تان را بسازید", "Create your store")), 1),
          g("p", null, h(c(
            "برای شروع، مشخصات فروشگاه و مدیر اصلی را وارد کنید.",
            "Enter your store details and the owner’s credentials."
          )), 1)
        ]),
        g("section", null, [
          g("h2", null, [
            F(Le, { name: "store" }),
            G(h(c("مشخصات فروشگاه", "Store details")), 1)
          ]),
          g("div", Db, [
            F(ol, {
              modelValue: o.value,
              "onUpdate:modelValue": x[0] || (x[0] = (C) => o.value = C),
              name: "Name",
              required: "",
              autocomplete: "organization",
              label: c("نام فروشگاه", "Store name"),
              error: v.value && p.value ? c(
                "نام معتبر و کوتاه‌تری وارد کنید.",
                "Enter a valid, shorter name."
              ) : ""
            }, null, 8, ["modelValue", "label", "error"]),
            g("div", null, [
              F(xi, {
                "show-label": "",
                modelValue: a.value,
                "onUpdate:modelValue": x[1] || (x[1] = (C) => a.value = C),
                label: c("زبان", "Language"),
                options: [
                  { value: "fa", label: "فارسی" },
                  { value: "en", label: "English" }
                ]
              }, null, 8, ["modelValue", "label"])
            ]),
            g("div", null, [
              F(xi, {
                "show-label": "",
                modelValue: i.value,
                "onUpdate:modelValue": x[2] || (x[2] = (C) => i.value = C),
                label: c("واحد نمایش", "Display currency"),
                options: [
                  { value: "IRT", label: c("تومان", "Toman") },
                  { value: "IRR", label: c("ریال", "Rial") }
                ]
              }, null, 8, ["modelValue", "label", "options"])
            ]),
            g("div", null, [
              g("span", Nb, h(c("نوع فروشگاه", "Store type")), 1),
              g("div", Lb, [
                F(Le, {
                  name: "package",
                  size: 16
                }),
                G(h(c("کالای فیزیکی", "Physical goods")), 1)
              ])
            ])
          ])
        ]),
        g("section", null, [
          g("h2", null, [
            F(Le, { name: "user-round" }),
            G(h(c("مدیر فروشگاه", "Store owner")), 1)
          ]),
          g("div", Fb, [
            F(ol, {
              modelValue: u.value,
              "onUpdate:modelValue": x[3] || (x[3] = (C) => u.value = C),
              name: "Email",
              dir: "ltr",
              type: "email",
              maxlength: "254",
              required: "",
              autocomplete: "username",
              label: c("ایمیل مدیر", "Admin email")
            }, null, 8, ["modelValue", "label"]),
            F(lo, {
              modelValue: d.value,
              "onUpdate:modelValue": x[4] || (x[4] = (C) => d.value = C),
              name: "Password",
              "show-label": c("نمایش رمز عبور", "Show password"),
              required: "",
              autocomplete: "new-password",
              label: c("رمز عبور", "Password"),
              help: c("حداقل ۱۲ نویسه", "At least 12 characters"),
              error: v.value && b.value ? c(
                "حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت وارد کنید.",
                "Use 12 characters or more, up to 256 bytes."
              ) : ""
            }, null, 8, ["modelValue", "show-label", "label", "help", "error"])
          ])
        ]),
        g("section", null, [
          g("h2", null, [
            F(Le, { name: "shield-check" }),
            G(h(c("تأیید نصب", "Verify installation")), 1)
          ]),
          g("div", Ub, [
            F(ol, {
              modelValue: s.value,
              "onUpdate:modelValue": x[5] || (x[5] = (C) => s.value = C),
              name: "Code",
              help: c("کد یک‌بارمصرف را از فایل ⁦setup.key⁩ در پوشهٔ داده‌های سرور بردارید.", "Copy the single-use code from setup.key in the server data directory."),
              required: "",
              dir: "ltr",
              autocomplete: "off",
              type: "password",
              label: c("کد نصب", "Setup code"),
              error: v.value && !s.value.trim() ? c("کد نصب را وارد کنید.", "Enter the setup code.") : ""
            }, {
              hintIcon: H(() => [
                F(Le, {
                  name: "info",
                  size: 14
                })
              ]),
              _: 1
            }, 8, ["modelValue", "help", "label", "error"])
          ])
        ]),
        g("footer", null, [
          e.error ? (f(), y("span", Bb, h(e.error), 1)) : D("", !0),
          F(st, {
            type: "submit",
            size: "sm",
            busy: e.busy
          }, {
            default: H(() => [
              G(h(c("ساخت فروشگاه", "Create store")), 1),
              F(Le, {
                name: "chevron-left",
                size: 16
              })
            ]),
            _: 1
          }, 8, ["busy"])
        ])
      ], 32)
    ], 64));
  }
}, zb = ["aria-labelledby"], Hb = { class: "between" }, Wb = ["id"], dn = {
  __name: "Overlay",
  props: /* @__PURE__ */ mt({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = bt(e, "modelValue"), n = A(), l = pl();
    let a;
    return Jt(() => {
      var i;
      (i = n.value) != null && i.open && n.value.close();
    }), Ce(
      [t, n],
      ([i, o]) => {
        o && (i && !o.open ? (a = document.activeElement, o.showModal()) : !i && o.open && o.close());
      },
      { flush: "post" }
    ), (i, o) => (f(), y("dialog", {
      ref_key: "el",
      ref: n,
      class: rt(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": S(l),
      onClose: o[2] || (o[2] = (s) => {
        var u;
        t.value = !1, (u = S(a)) == null || u.focus();
      }),
      onClick: o[3] || (o[3] = Ue((s) => n.value.close(), ["self"]))
    }, [
      g("div", null, [
        g("div", Hb, [
          g("h2", { id: S(l) }, h(e.title), 9, Wb),
          g("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: o[0] || (o[0] = Ue((s) => n.value.close(), ["stop"])),
            onMousedown: o[1] || (o[1] = Ue(() => {
            }, ["prevent"]))
          }, " × ", 32)
        ]),
        Se(i.$slots, "default")
      ])
    ], 42, zb));
  }
}, Kb = ["aria-label"], _b = { key: 0 }, Gb = {
  key: 0,
  role: "alert"
}, Jb = { key: 1 }, Yb = { key: 2 }, Xb = {
  key: 3,
  class: "notice-list"
}, Zb = ["disabled", "onClick"], Qb = { dir: "auto" }, e1 = { key: 0 }, t1 = { dir: "auto" }, n1 = ["href"], l1 = {
  key: 1,
  role: "status"
}, a1 = {
  key: 2,
  role: "alert"
}, i1 = ["disabled"], ru = "/admin/api/me/notices", o1 = {
  __name: "NoticeMenu",
  props: ["pages", "t", "locale"],
  setup(e) {
    const t = [
      { key: "reviews", title: e.t("دیدگاه", "Review"), path: "/checkout/api/moderation" },
      { key: "ratings", title: e.t("امتیاز", "Rating"), path: "/checkout/api/ratings/pending" }
    ].filter((N) => e.pages.has(N.key)), n = A(), l = A(), a = A(!1), i = A(), o = A(), s = A([]), u = A(/* @__PURE__ */ new Set()), d = A(!1), r = A(!1), c = A(""), v = A(!1), m = U(() => s.value.filter((N) => !u.value.has(N.key)).length), p = (N) => N.toLocaleString(e.locale);
    let b = 0, w = 0;
    async function k(N) {
      const M = await fetch(N, { cache: "no-store" });
      if (!M.ok) throw Error();
      return M.json();
    }
    async function $(N, M = !1) {
      const B = await k(N.path + (M ? "?authors=1&item=" : ""));
      return (B.reviews || B).map((W, ie) => {
        var ue, pe;
        return {
          source: N,
          key: N.key + "/" + W.id,
          id: W.id,
          author: W.author,
          item: W.item || (W.kind === "product" ? W.key : ""),
          name: (pe = (ue = B.items) == null ? void 0 : ue[ie]) == null ? void 0 : pe.name,
          text: N.key === "reviews" ? W.text : W.stars ? p(W.stars) + e.t(" از ۵", " / 5") : ""
        };
      });
    }
    async function x() {
      const N = ++b;
      try {
        const [M, B] = await Promise.all([k(ru), Promise.all(t.map((W) => $(W)))]);
        if (N !== b) return;
        s.value = B.flat(), u.value = /* @__PURE__ */ new Set([...u.value, ...M]), r.value = !0, d.value = !1;
      } catch {
        N === b && (d.value = !0);
      }
    }
    async function C(N) {
      if (!(v.value || u.value.has(N.key))) {
        v.value = !0;
        try {
          if ((await fetch(ru, { method: "PUT", headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: JSON.stringify({ keys: [N.key] }) })).status !== 204) throw Error();
          u.value.add(N.key), i.value === N && (c.value = "");
        } catch {
          i.value === N && (c.value = e.t("خواندن ثبت نشد.", "Read status was not saved."));
        } finally {
          v.value = !1;
        }
      }
    }
    async function L(N) {
      var B, W, ie, ue;
      const M = ++w;
      n.value.open = !1, l.value.focus(), i.value = null, c.value = "", a.value = !0;
      try {
        const pe = (await $(N.source, !0)).find((Y) => Y.key === N.key);
        if (!(pe != null && pe.text)) throw Error();
        if (M !== w || !a.value) return;
        if (pe.item && !pe.name) {
          const Y = await k("/api/v1/catalog/variants?preview=" + encodeURIComponent(pe.item)).catch(() => null);
          pe.name = (W = (B = Y == null ? void 0 : Y.rows) == null ? void 0 : B.find((K) => K.item.id === pe.item)) == null ? void 0 : W.item.title;
        }
        if (M !== w || !a.value) return;
        i.value = pe, await ut(), await new Promise((Y) => requestAnimationFrame(() => requestAnimationFrame(Y))), M === w && a.value && ((ie = o.value) != null && ie.getClientRects().length) && ((ue = o.value.closest("dialog")) != null && ue.open) && await C(i.value);
      } catch {
        M === w && (c.value = e.t("این اعلان در دسترس نیست.", "Notification unavailable."));
      }
    }
    function R(N) {
      n.value.contains(N.target) || (n.value.open = !1);
    }
    return Qe(() => {
      x(), document.addEventListener("pointerdown", R);
      for (const N of t) window.addEventListener(N.key + "-count", x);
    }), $t(() => {
      b++, w++, document.removeEventListener("pointerdown", R);
      for (const N of t) window.removeEventListener(N.key + "-count", x);
    }), (N, M) => {
      var B;
      return f(), y(J, null, [
        g("details", {
          ref_key: "menu",
          ref: n,
          class: "head-queue",
          onToggle: M[1] || (M[1] = (W) => n.value.open && x()),
          onKeydown: M[2] || (M[2] = xt((W) => {
            n.value.open = !1, l.value.focus();
          }, ["esc"]))
        }, [
          g("summary", {
            ref_key: "bell",
            ref: l,
            class: "head-icon",
            "aria-label": e.t("اعلان‌ها", "Notifications") + (r.value && !d.value ? " · " + p(m.value) + e.t(" جدید", " new") : "")
          }, [
            M[6] || (M[6] = g("svg", { "aria-hidden": "true" }, [
              g("use", { href: "/assets/navigation.svg#bell" })
            ], -1)),
            r.value && !d.value && m.value ? (f(), y("small", _b, h(p(m.value)), 1)) : D("", !0)
          ], 8, Kb),
          g("div", null, [
            g("strong", null, h(e.t("اعلان‌ها", "Notifications")), 1),
            d.value ? (f(), y("p", Gb, [
              G(h(e.t("دریافت اعلان‌ها ناموفق بود.", "Could not load notifications.")) + " ", 1),
              g("button", { onClick: x }, h(e.t("تلاش دوباره", "Retry")), 1)
            ])) : r.value ? s.value.length ? (f(), y("div", Xb, [
              (f(!0), y(J, null, ve(s.value, (W) => (f(), y("button", {
                key: W.key,
                class: rt(["notice-row", { pending: !u.value.has(W.key) }]),
                disabled: v.value,
                onClick: (ie) => L(W)
              }, [
                g("span", null, h(W.source.title) + " " + h(W.name || W.author || ""), 1),
                g("small", null, h(u.value.has(W.key) ? e.t("خوانده شده", "Read") : e.t("جدید", "New")), 1),
                g("bdi", Qb, h(W.text), 1)
              ], 10, Zb))), 128))
            ])) : (f(), y("p", Yb, h(e.t("اعلانی در انتظار بررسی نیست.", "No pending notifications.")), 1)) : (f(), y("p", Jb, h(e.t("در حال دریافت…", "Loading…")), 1)),
            e.pages.has("messages") ? (f(), y("a", {
              key: 4,
              href: "#messages",
              onClick: M[0] || (M[0] = (W) => n.value.open = !1)
            }, h(e.t("مدیریت اعلان‌ها", "Manage notifications")), 1)) : D("", !0)
          ])
        ], 544),
        (f(), _(Ui, { to: "body" }, [
          F(dn, {
            modelValue: a.value,
            "onUpdate:modelValue": M[5] || (M[5] = (W) => a.value = W),
            class: "notice-detail",
            title: ((B = i.value) == null ? void 0 : B.source.title) || e.t("اعلان", "Notification")
          }, {
            default: H(() => [
              i.value ? (f(), y("div", {
                key: 0,
                class: "notice-content",
                ref_key: "content",
                ref: o
              }, [
                i.value.author || i.value.name ? (f(), y("strong", e1, h([i.value.author, i.value.name].filter(Boolean).join(" · ")), 1)) : D("", !0),
                g("p", t1, h(i.value.text), 1),
                g("a", {
                  href: "#" + i.value.source.key + (i.value.item ? "?item=" + encodeURIComponent(i.value.item) : ""),
                  onClick: M[3] || (M[3] = (W) => a.value = !1)
                }, h(e.t("رفتن به صف بررسی", "Open moderation queue")), 9, n1)
              ], 512)) : c.value ? D("", !0) : (f(), y("p", l1, h(e.t("در حال دریافت…", "Loading…")), 1)),
              c.value ? (f(), y("p", a1, [
                G(h(c.value) + " ", 1),
                i.value ? (f(), y("button", {
                  key: 0,
                  disabled: v.value,
                  onClick: M[4] || (M[4] = (W) => C(i.value))
                }, h(e.t("ثبت دوباره", "Retry")), 9, i1)) : D("", !0)
              ])) : D("", !0)
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ]))
      ], 64);
    };
  }
};
function s1() {
  const e = document.createElement("div");
  e.className = "admin-hint", e.setAttribute("aria-hidden", "true"), e.hidden = !0, document.body.append(e);
  let t = null, n;
  function l() {
    clearTimeout(n), e.hidden = !0, t != null && t.dataset.hintTitle && (t.title = t.dataset.hintTitle, delete t.dataset.hintTitle), t = null;
  }
  function a(i) {
    var d;
    const o = (d = i.target) == null ? void 0 : d.closest("button[aria-label],a[aria-label],summary[aria-label],.workbar a[title]");
    if (!o || t === o || !o.querySelector("svg") || o.closest("dialog") || i.type === "focusin" && !o.matches(":focus-visible")) return;
    const s = o.getAttribute("aria-label") || o.title, u = o.closest(".nav-small .workbar");
    !s || !u && (o.closest(".workbar") || o.innerText.trim()) || (l(), t = o, o.title && (o.dataset.hintTitle = o.title, o.removeAttribute("title")), n = window.setTimeout(() => {
      var b;
      if (!o.isConnected) return l();
      e.textContent = s, e.hidden = !1;
      const r = o.getBoundingClientRect(), c = e.offsetWidth, v = e.offsetHeight;
      let m = r.left + (r.width - c) / 2, p = r.top - v - 8;
      if (u) {
        const w = u.getBoundingClientRect();
        m = u.matches(":dir(rtl)") ? w.left - c - 8 : w.right + 8;
        const k = (b = document.querySelector("body > header")) == null ? void 0 : b.getBoundingClientRect();
        p = Math.max(r.top + (r.height - v) / 2, ((k == null ? void 0 : k.bottom) ?? 0) + 4);
      } else o.closest(".workbar") ? (m = r.left > c + 8 ? r.left - c - 8 : r.right + 8, p = r.top + (r.height - v) / 2) : p < 6 && (p = r.bottom + 8);
      e.style.left = Math.max(6, Math.min(m, innerWidth - c - 6)) + "px", e.style.top = Math.max(6, Math.min(p, innerHeight - v - 6)) + "px";
    }, 280));
  }
  document.addEventListener("pointerover", (i) => {
    i.pointerType === "mouse" && a(i);
  }), document.addEventListener("focusin", a);
  for (const i of ["pointerout", "focusout"]) document.addEventListener(i, (o) => {
    t && !t.contains(o.relatedTarget) && l();
  });
  document.addEventListener("keydown", (i) => {
    i.key === "Escape" && l();
  }), document.addEventListener("input", l, !0), document.addEventListener("scroll", l, !0), document.addEventListener("click", l, !0), window.addEventListener("resize", l);
}
const r1 = {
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
}, Kc = {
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
}, uu = {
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
}, _t = (e, t) => t(r1[e] || Kc[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), u1 = {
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
function d1(e, t, n, l, a, i) {
  var s, u;
  const o = [];
  for (const [d, r] of Object.entries(e.paths))
    if (!(d === "/admin/api/ticket-assignees" || d.includes("/Me/") || d.startsWith("/my-") || d.includes("WalletTopUps") && t !== "order" || d.includes("/Debug/") || d.includes("/Callback/") || d.startsWith("/callback/")) && !(t === "wishlist" && d !== "/admin/api/popular-wishes") && !(t === "identity" && !d.startsWith("/admin/api/sessions")) && !(t === "catalog" && !d.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && d !== "/checkout/api/moderation" || t === "ratings" && d !== "/checkout/api/ratings/pending") && !(t === "notification" && d !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(d)) && !(t === "integration" && !d.startsWith("/integration/")) && !(t === "payment" && ["/v1/api/Payment", "/v1/api/Payment/Refund"].includes(d)) && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(d) || !a && d.startsWith("/signing-keys/"))))
      for (const [c, v] of Object.entries(r)) {
        if (!l && c !== "get") continue;
        const m = d.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((L) => !L.startsWith("{")), p = m[0], b = m.at(-1), w = {
          get: d.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[c], k = n(
          u1[d] || (uu[b] ? (["keys", "Preferences"].includes(b) ? w + " " : "") + uu[b] : m.length > 1 ? w + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[b] || b) : w) + " " + (Kc[p] || { api: "فروشگاه", media: "رسانه" }[p] || p),
          c.toUpperCase() + " · " + m.join(" / ")
        ), $ = ((s = v.requestBody) == null ? void 0 : s.content) || {};
        let x = ls(e, ((u = $["application/json"]) == null ? void 0 : u.schema) || {});
        if (d === "/attributions/record" && t === "referral") {
          const { purchaseId: L, code: R } = x.properties;
          x = { type: "object", properties: { purchaseId: L, code: R }, required: ["purchaseId", "code"] };
        }
        const C = (v.parameters || []).filter(
          (L) => ["path", "query"].includes(L.in) && !(d === "/tickets/search" && L.name === "preview")
        );
        o.push({
          title: k,
          method: c,
          path: d,
          resource: p,
          params: C,
          schema: x,
          binary: !!v.requestBody && !$["application/json"],
          key: c + " " + d
        });
      }
  return o;
}
function ls(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function $i(e) {
  return Array.isArray(e) ? e.map($i) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, n]) => [t, $i(n)])
  ) : e;
}
async function nt(e, t = "get", n) {
  var o;
  const l = n instanceof File, a = await fetch(e, {
    method: t.toUpperCase(),
    cache: "no-store",
    redirect: "error",
    headers: {
      "X-Carvanak": "1",
      "Content-Type": l ? "application/octet-stream" : "application/json"
    },
    body: l ? n : n === void 0 ? void 0 : JSON.stringify(n)
  });
  if (!a.ok) {
    const s = await a.json().catch(() => ({}));
    throw Object.assign(
      new Error(s.detail || s.message || s.code || ""),
      { status: a.status }
    );
  }
  if (a.status === 204) return null;
  if (a.headers.get("content-disposition") || (o = a.headers.get("content-type")) != null && o.includes("spreadsheet")) {
    const s = document.createElement("a");
    return s.href = URL.createObjectURL(await a.blob()), s.download = "download", s.click(), setTimeout(() => URL.revokeObjectURL(s.href), 3e4), null;
  }
  const i = await a.text();
  if (!i) return null;
  try {
    return JSON.parse(i);
  } catch {
    return i;
  }
}
const c1 = ["aria-label", "disabled"], f1 = ["src"], v1 = { class: "portrait-editor" }, m1 = ["src"], p1 = ["disabled"], h1 = ["disabled"], g1 = ["value"], y1 = ["value"], b1 = {
  key: 0,
  role: "alert"
}, k1 = ["disabled"], Oo = "/admin/api/me", w1 = {
  __name: "StaffCard",
  props: ["t", "owner"],
  setup(e) {
    const t = A(), n = A({}), l = A(!1), a = A(!1), i = A("");
    async function o() {
      i.value = "";
      try {
        t.value = await nt(Oo);
      } catch {
        i.value = e.t("بارگیری نمایه ممکن نشد.", "Could not load profile.");
      }
    }
    Qe(o);
    async function s(d) {
      const r = d.target.files[0];
      if (d.target.value = "", !r) return;
      a.value = !0, i.value = "";
      let c;
      try {
        if (r.size > 8388608 || !["image/png", "image/jpeg", "image/webp"].includes(r.type)) throw Error();
        c = await createImageBitmap(r);
        const v = document.createElement("canvas"), m = Math.min(c.width, c.height);
        v.width = v.height = 256;
        const p = v.getContext("2d");
        p.fillStyle = "#fff", p.fillRect(0, 0, 256, 256), p.drawImage(c, (c.width - m) / 2, (c.height - m) / 2, m, m, 0, 0, 256, 256), n.value.portrait = v.toDataURL("image/jpeg", 0.88).split(",")[1];
      } catch {
        i.value = e.t("تصویر معتبر تا ۸ مگابایت انتخاب کنید.", "Choose an image up to 8 MiB.");
      } finally {
        c == null || c.close(), a.value = !1;
      }
    }
    async function u() {
      if (!a.value) {
        a.value = !0;
        try {
          const d = { name: (n.value.name || "").trim(), phone: (n.value.phone || "").replace(/[۰-۹٠-٩]/g, (r) => r.charCodeAt(0) & 15).trim() };
          n.value.portrait !== t.value.portrait && (d.portrait = n.value.portrait), await nt(Oo, "put", d), t.value = await nt(Oo), l.value = !1;
        } catch {
          i.value = e.t("نام و شماره تماس را بررسی کنید.", "Check your details.");
        } finally {
          a.value = !1;
        }
      }
    }
    return (d, r) => {
      var c, v;
      return f(), y(J, null, [
        g("button", {
          class: "profile-button",
          "aria-haspopup": "dialog",
          "aria-label": e.t("نمایهٔ من", "My profile") + " " + (((c = t.value) == null ? void 0 : c.name) || ""),
          disabled: !t.value && !i.value,
          onClick: r[0] || (r[0] = (m) => t.value ? (n.value = { ...t.value }, i.value = "", l.value = !0) : o())
        }, [
          (v = t.value) != null && v.portrait ? (f(), y("img", {
            key: 0,
            class: "staff-photo",
            src: "data:image/jpeg;base64," + t.value.portrait,
            alt: ""
          }, null, 8, f1)) : (f(), _(Le, {
            key: 1,
            class: "staff-placeholder",
            name: "user-round",
            size: 24
          })),
          g("span", null, h(!t.value && i.value ? e.t("تلاش دوباره", "Retry") : e.t("نمایهٔ من", "My profile")), 1)
        ], 8, c1),
        F(dn, {
          modelValue: l.value,
          "onUpdate:modelValue": r[5] || (r[5] = (m) => l.value = m),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: H(() => [
            g("form", {
              class: "staff-card-form",
              onSubmit: Ue(u, ["prevent"])
            }, [
              g("div", v1, [
                n.value.portrait ? (f(), y("img", {
                  key: 0,
                  class: "staff-photo",
                  src: "data:image/jpeg;base64," + n.value.portrait,
                  alt: ""
                }, null, 8, m1)) : (f(), _(Le, {
                  key: 1,
                  class: "staff-placeholder",
                  name: "user-round",
                  size: 32
                })),
                g("input", {
                  hidden: "",
                  ref: "photoInput",
                  type: "file",
                  accept: "image/png,image/jpeg,image/webp",
                  onChange: s
                }, null, 544),
                g("button", {
                  type: "button",
                  disabled: a.value,
                  onClick: r[1] || (r[1] = (m) => d.$refs.photoInput.click())
                }, h(e.t("انتخاب عکس", "Choose photo")), 9, p1),
                n.value.portrait ? (f(), y("button", {
                  key: 2,
                  type: "button",
                  disabled: a.value,
                  onClick: r[2] || (r[2] = (m) => n.value.portrait = "")
                }, h(e.t("حذف عکس", "Remove photo")), 9, h1)) : D("", !0)
              ]),
              g("label", null, [
                G(h(e.t("ایمیل ورود", "Sign-in email")), 1),
                g("input", {
                  type: "email",
                  dir: "ltr",
                  readonly: "",
                  value: n.value.email
                }, null, 8, g1)
              ]),
              g("label", null, [
                G(h(e.t("نقش", "Role")), 1),
                g("input", {
                  readonly: "",
                  value: e.owner ? e.t("مالک", "Owner") : n.value.role
                }, null, 8, y1)
              ]),
              g("label", null, [
                G(h(e.t("نام و نام خانوادگی", "Full name")), 1),
                xe(g("input", {
                  "onUpdate:modelValue": r[3] || (r[3] = (m) => n.value.name = m),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [Ze, n.value.name]
                ])
              ]),
              g("label", null, [
                G(h(e.t("شماره تماس", "Phone")), 1),
                xe(g("input", {
                  "onUpdate:modelValue": r[4] || (r[4] = (m) => n.value.phone = m),
                  type: "tel",
                  dir: "ltr",
                  maxlength: "20",
                  autocomplete: "tel"
                }, null, 512), [
                  [Ze, n.value.phone]
                ])
              ]),
              i.value ? (f(), y("p", b1, h(i.value), 1)) : D("", !0),
              g("button", { disabled: a.value }, h(e.t("ذخیره", "Save")), 9, k1)
            ], 32)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ], 64);
    };
  }
};
function C1(e, t, n) {
  const l = e.closest(".admin-search"), a = document.createElement("div"), i = document.createElement("div"), o = document.createElement("div");
  a.className = "workspace-results", a.hidden = !0, i.id = "workspace-options", i.setAttribute("role", "listbox"), i.setAttribute("aria-label", n("بخش‌های مدیریت", "Workspaces")), o.className = "search-empty", o.setAttribute("role", "status"), a.append(i, o), l.append(a), e.setAttribute("role", "combobox"), e.setAttribute("aria-autocomplete", "list"), e.setAttribute("aria-expanded", "false"), e.setAttribute("aria-controls", i.id);
  const s = t.map((b) => {
    var x, C, L;
    const w = b.textContent.trim(), k = ((L = (C = (x = b.closest("details")) == null ? void 0 : x.querySelector("summary")) == null ? void 0 : C.firstChild) == null ? void 0 : L.textContent) || "", $ = b.hash === "#support" ? "تیکت ticket" : b.hash === "#payments" ? "کیف پول wallet" : "";
    return { link: b, title: w, group: k, terms: [w, k, b.hash.slice(1), $].map(Xt) };
  });
  let u = -1, d = [];
  function r() {
    u = -1, a.hidden = !0, e.removeAttribute("aria-activedescendant"), e.setAttribute("aria-expanded", "false");
  }
  function c() {
    e.value = "", r();
  }
  function v(b) {
    var k;
    if (!d.length) return;
    (k = i.children[u]) == null || k.setAttribute("aria-selected", "false"), u = (b + d.length) % d.length;
    const w = i.children[u];
    w.setAttribute("aria-selected", "true"), e.setAttribute("aria-activedescendant", w.id), w.scrollIntoView({ block: "nearest" });
  }
  function m(b) {
    var k;
    const w = (k = d[b]) == null ? void 0 : k.link;
    w && (c(), w.click(), e.blur());
  }
  function p() {
    const b = Xt(e.value);
    if (!b) return r();
    d = s.filter((w) => w.terms.some((k) => k.includes(b))).sort((w, k) => Number(k.terms[0].includes(b)) - Number(w.terms[0].includes(b))), i.replaceChildren(), u = -1, e.removeAttribute("aria-activedescendant"), d.forEach(({ title: w, group: k }, $) => {
      const x = document.createElement("div");
      if (x.id = "workspace-option-" + $, x.setAttribute("role", "option"), x.setAttribute("aria-selected", "false"), x.textContent = w, k) {
        const C = document.createElement("small");
        C.textContent = k, x.append(C);
      }
      x.onclick = () => m($), i.append(x);
    }), o.hidden = d.length > 0, o.textContent = d.length ? "" : n("بخشی پیدا نشد. نام کوتاه‌تری بنویسید.", "No match. Try a shorter name."), a.hidden = !1, a.scrollTop = 0, e.setAttribute("aria-expanded", "true"), v(0);
  }
  a.onmousedown = (b) => b.preventDefault(), e.addEventListener("input", p), e.addEventListener("focus", p), e.addEventListener("blur", r), e.addEventListener("keydown", (b) => {
    if (!b.isComposing) {
      if (b.key === "Escape") {
        b.preventDefault(), c();
        return;
      }
      a.hidden || (b.key === "Enter" && (b.preventDefault(), m(u)), (b.key === "ArrowDown" || b.key === "ArrowUp") && (b.preventDefault(), v(u + (b.key === "ArrowDown" ? 1 : -1))));
    }
  });
  for (const b of t) b.addEventListener("click", c);
}
const S1 = [
  ["فروش و مالی", "Sales", "orders baskets invoices payments"],
  ["کالا و انبار", "Catalog", "products taxonomy inventory library"],
  ["ارتباط با مشتری", "Customers", "customers support messages reviews ratings"],
  ["موقعیت‌ها", "Locations", "locations provinces cities"],
  ["بازاریابی", "Marketing", "coupons referrals popular"],
  ["ویترین و محتوا", "Storefront", "navigation content themes"],
  ["مدیریت و اتصال", "Administration", "team connections licenses registry reference-integration"]
];
function x1(e, t, n, l) {
  const a = [...e.querySelectorAll("a")], i = [], o = new Set(a.filter((d) => d.hash !== "#overview"));
  let s = {};
  try {
    s = JSON.parse(localStorage.getItem(l) || "{}") || {};
  } catch {
  }
  function u() {
    try {
      localStorage.setItem(l, JSON.stringify(s));
    } catch {
    }
  }
  for (const [d, r, c] of [...S1, ["سایر", "Other", ""]]) {
    const v = [...o].filter(($) => !c || c.split(" ").includes($.hash.slice(1)));
    if (!v.length) continue;
    const m = document.createElement("details"), p = document.createElement("summary");
    m.dataset.group = r, p.textContent = n(d, r);
    const b = document.createElement("small");
    b.className = "nav-count", b.textContent = v.length.toLocaleString(document.documentElement.lang), p.append(b), m.append(p);
    const w = /* @__PURE__ */ new Map(), k = { catalog: n("کاتالوگ", "Catalog"), customer: n("مشتریان", "Customers"), identity: n("هویت", "Identity"), content: n("محتوا", "Content") };
    for (const $ of v) {
      const x = $.dataset.module || "";
      if (r === "Locations" || !k[x] || v.filter((C) => C.dataset.module === x).length < 2) {
        m.append($);
        continue;
      }
      if (!w.has(x)) {
        const C = document.createElement("details"), L = document.createElement("summary");
        C.dataset.group = r + "-" + x;
        const R = document.createElement("span");
        R.textContent = k[x], R.className = "branch-title", L.append(R), C.append(L), m.append(C), w.set(x, C), i.push(C), C.open = s[C.dataset.group] ?? !0, s[C.dataset.group] = C.open, L.addEventListener("click", () => {
          s[C.dataset.group] = !C.open, u();
        });
      }
      w.get(x).append($);
    }
    for (const $ of v) o.delete($);
    m.open = s[r] ?? i.length === 0, s[r] = m.open, p.addEventListener("click", () => {
      s[r] = !m.open, u();
    }), i.push(m), e.append(m);
  }
  return C1(t, a, n), function(r) {
    var c;
    for (const v of a)
      if (v.hash === r) {
        v.setAttribute("aria-current", "page");
        const m = v.closest("details");
        if (m) {
          m.open = !0;
          const p = (c = m.parentElement) == null ? void 0 : c.closest("details");
          p && (p.open = !0);
        }
        e.clientHeight && (e.scrollTop += v.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else v.removeAttribute("aria-current");
  };
}
const $1 = ["for"], E1 = { class: "ck-entry" }, O1 = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], I1 = ["disabled"], P1 = ["aria-label", "disabled"], A1 = ["aria-label", "aria-multiselectable", "aria-busy", "id"], T1 = ["role", "aria-label"], V1 = { key: 0 }, R1 = ["data-value", "id", "aria-selected", "aria-disabled", "data-active", "onClick"], q1 = { "aria-hidden": "true" }, M1 = {
  key: 0,
  role: "status"
}, D1 = {
  key: 0,
  class: "ck-chips"
}, N1 = ["disabled", "aria-label", "onClick"], L1 = {
  key: 1,
  "aria-live": "polite"
}, jn = {
  __name: "ComboBox",
  props: /* @__PURE__ */ mt({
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
  emits: /* @__PURE__ */ mt(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = bt(e, "modelValue"), a = t, i = pl(), o = A(), s = A(), u = A(!1), d = A(""), r = A(-1), c = U(
      () => n.multiple ? l.value ?? [] : l.value == null ? [] : [l.value]
    ), v = U(
      () => n.options.map(
        (K) => typeof K == "string" ? { value: K, label: K } : K
      )
    ), m = U(
      () => new Map(v.value.map((K) => [K.value, K.label]))
    ), p = U(
      () => v.value.map((K) => {
        const ee = n.grouped ? K.group || "سایر" : "";
        return {
          item: K,
          key: ee,
          term: Xt(K.label + " " + ee + " " + (K.keywords || ""))
        };
      })
    ), b = U(() => {
      const K = /* @__PURE__ */ new Map();
      if (n.loading) return [];
      const ee = Xt(d.value);
      for (const { item: P, key: V, term: E } of p.value)
        E.includes(ee) && (K.has(V) || K.set(V, []), K.get(V).push(P));
      let j = 0;
      return Array.from(K, ([P, V]) => ({
        name: P,
        rows: V.map((E) => ({ ...E, index: j++ }))
      }));
    }), w = U(() => b.value.flatMap((K) => K.rows)), k = (K) => c.value.includes(K.value), $ = (K) => K.disabled || !k(K) && n.multiple && n.max != null && c.value.length >= n.max, x = U(() => w.value.filter((K) => !$(K)));
    function C(K) {
      r.value = K, ut(
        () => {
          var ee, j;
          return (j = (ee = o.value) == null ? void 0 : ee.querySelector('[data-active="true"]')) == null ? void 0 : j.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function L() {
      var K;
      C(((K = x.value.find(k) || x.value[0]) == null ? void 0 : K.index) ?? -1);
    }
    Ce(x, () => {
      u.value && L();
    }), Ce(d, (K) => a("search", K)), Ce(
      () => n.disabled,
      (K) => {
        K && W();
      }
    );
    function R() {
      s.value.focus(), u.value ? W() : B();
    }
    const N = A();
    function M() {
      if (!u.value || !N.value) return;
      const K = o.value.getBoundingClientRect(), ee = N.value, j = Math.max(K.width, 184), P = getComputedStyle(o.value).direction === "rtl" ? K.right - j : K.left, V = innerHeight - K.bottom < 190 && K.top > innerHeight - K.bottom;
      Object.assign(ee.style, {
        width: j + "px",
        left: Math.max(8, Math.min(P, innerWidth - j - 8)) + "px",
        top: V ? "auto" : K.bottom + 5 + "px",
        bottom: V ? innerHeight - K.top + 5 + "px" : "auto"
      });
    }
    Ce(u, (K, ee, j) => {
      !n.navigation || !K || (M(), window.addEventListener("scroll", M, !0), window.addEventListener("resize", M), j(() => {
        window.removeEventListener("scroll", M, !0), window.removeEventListener("resize", M);
      }));
    }, { flush: "post" });
    function B() {
      n.disabled || u.value || (u.value = !0, L());
    }
    function W() {
      u.value = !1, d.value = "", r.value = -1;
    }
    function ie(K) {
      l.value = c.value.filter((ee) => ee !== K), s.value.focus();
    }
    function ue(K) {
      !K || $(K) || (n.multiple ? (k(K) ? ie(K.value) : l.value = [...c.value, K.value], d.value = "") : (n.navigation ? a("navigate", K.value) : l.value = K.value, W()), s.value.focus());
    }
    function pe(K) {
      if (K.isComposing) return;
      if (K.key === "Backspace" && n.multiple && !d.value && c.value.length) {
        K.preventDefault(), ie(c.value.at(-1));
        return;
      }
      if (K.key === "Escape" && u.value) {
        K.preventDefault(), K.stopPropagation(), W();
        return;
      }
      if (K.key === "Tab") {
        W();
        return;
      }
      if (K.key === "Enter" || !n.searchable && K.key === " ") {
        K.preventDefault(), u.value ? ue(w.value[r.value]) : B();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(K.key) || n.searchable && ["Home", "End"].includes(K.key) && d.value)
        return;
      K.preventDefault();
      const ee = x.value, j = u.value;
      if (B(), !ee.length) return;
      const P = ee.findIndex((E) => E.index === r.value), V = K.key === "Home" ? 0 : K.key === "End" ? ee.length - 1 : j ? (P + (K.key === "ArrowDown" ? 1 : -1) + ee.length) % ee.length : K.key === "ArrowUp" ? ee.length - 1 : Math.max(P, 0);
      C(ee[V].index);
    }
    function Y(K) {
      var ee;
      !o.value.contains(K.target) && !((ee = o.value.closest("dialog")) != null && ee.contains(K.target)) && W();
    }
    return Qe(() => document.addEventListener("pointerdown", Y)), $t(() => document.removeEventListener("pointerdown", Y)), (K, ee) => (f(), y("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: o,
      onFocusout: ee[4] || (ee[4] = (j) => {
        o.value.contains(j.relatedTarget) || W();
      })
    }, [
      g("label", { for: S(i) }, h(e.label), 9, $1),
      g("div", E1, [
        g("input", {
          ref_key: "input",
          ref: s,
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !c.value.some((j) => j != null && j !== ""),
          id: S(i),
          "aria-expanded": u.value,
          "aria-controls": S(i) + "-list",
          "aria-activedescendant": u.value && r.value >= 0 ? S(i) + "-opt" + r.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: u.value && e.searchable ? d.value : e.multiple ? "" : m.value.get(l.value) ?? l.value ?? "",
          placeholder: u.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: pe,
          onClick: B,
          onInput: ee[0] || (ee[0] = (j) => {
            B(), d.value = j.target.value;
          })
        }, null, 40, O1),
        e.clearable && c.value.length ? (f(), y("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: ee[1] || (ee[1] = (j) => {
            l.value = e.multiple ? [] : null, W(), s.value.focus();
          })
        }, " × ", 8, I1)) : D("", !0),
        g("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": u.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: ee[2] || (ee[2] = Ue(() => {
          }, ["prevent"])),
          onClick: R
        }, [...ee[5] || (ee[5] = [
          g("svg", {
            width: "14",
            height: "14",
            viewBox: "0 0 16 16",
            "aria-hidden": "true"
          }, [
            g("path", {
              d: "M3 6l5 5 5-5",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5"
            })
          ], -1)
        ])], 40, P1)
      ]),
      xe(g("div", {
        class: "ck-list",
        ref_key: "popup",
        ref: N,
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: S(i) + "-list",
        onMousedown: ee[3] || (ee[3] = Ue(() => {
        }, ["prevent"]))
      }, [
        (f(!0), y(J, null, ve(b.value, (j) => (f(), y("div", {
          key: j.name,
          role: j.name ? "group" : void 0,
          "aria-label": j.name || void 0
        }, [
          j.name ? (f(), y("strong", V1, h(j.name), 1)) : D("", !0),
          (f(!0), y(J, null, ve(j.rows, (P) => (f(), y("div", {
            key: P.value,
            "data-value": P.value,
            role: "option",
            id: S(i) + "-opt" + P.index,
            "aria-selected": k(P),
            "aria-disabled": !!$(P),
            "data-active": r.value === P.index,
            onClick: (V) => ue(P)
          }, [
            G(h(P.label), 1),
            g("span", q1, h(k(P) ? "✓" : ""), 1)
          ], 8, R1))), 128))
        ], 8, T1))), 128)),
        w.value.length ? D("", !0) : (f(), y("p", M1, h(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, A1), [
        [qt, u.value]
      ]),
      e.multiple && c.value.length ? (f(), y("div", D1, [
        (f(!0), y(J, null, ve(c.value, (j) => (f(), y("span", {
          class: "pill",
          key: j
        }, [
          G(h(m.value.get(j) ?? j), 1),
          g("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (m.value.get(j) ?? j),
            onClick: (P) => ie(j)
          }, " × ", 8, N1)
        ]))), 128))
      ])) : D("", !0),
      e.multiple && e.max != null ? (f(), y("small", L1, h(c.value.length) + " از " + h(e.max) + " انتخاب شده", 1)) : D("", !0)
    ], 544));
  }
}, F1 = {
  pagination: !0,
  size: !0,
  sort: !0,
  search: !0
}, U1 = { class: "dt-photo" }, B1 = ["src", "alt"], du = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, n = A(!1);
    return Ce(
      () => t.src,
      () => n.value = !1
    ), (l, a) => (f(), y("span", U1, [
      e.src && !n.value ? (f(), y("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: a[0] || (a[0] = (i) => n.value = !0)
      }, null, 40, B1)) : (f(), _(Le, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function j1(e, t, { search: n = "", filters: l = {}, sort: a = [], locale: i = "fa" }) {
  const o = Xt(n), s = t.filter((c) => c.searchable !== !1), u = [];
  for (const { key: c, type: v } of t) {
    const m = l[c];
    if (m != null) {
      if (v === "number" || v === "date") {
        const p = v === "number" ? (b) => Number(
          String(b).replace(/[۰-۹٠-٩]/g, (w) => w.charCodeAt(0) & 15)
        ) : String;
        for (const b of ["min", "max"]) {
          if (m[b] == null || m[b] === "") continue;
          const w = p(m[b]);
          u.push(
            (k) => k[c] != null && k[c] !== "" && (b === "min" ? p(k[c]) >= w : p(k[c]) <= w)
          );
        }
      } else if (Array.isArray(m)) {
        if (m.length) {
          const p = new Set(m);
          u.push((b) => p.has(b[c]));
        }
      } else if (Xt(m)) {
        const p = Xt(m);
        u.push((b) => Xt(b[c]).includes(p));
      }
    }
  }
  const d = o || u.length ? e.filter(
    (c) => u.every((v) => v(c)) && (!o || s.some((v) => Xt(c[v.key]).includes(o)))
  ) : e;
  if (!a.length) return d;
  const r = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return d.slice().sort((c, v) => {
    for (const { key: m, desc: p } of a) {
      const b = c[m], w = v[m];
      if (b == null && w == null) continue;
      if (b == null || w == null) return b == null ? 1 : -1;
      const k = typeof b == "number" && typeof w == "number" ? b - w : r(b, w);
      if (k) return p ? -k : k;
    }
    return 0;
  });
}
function z1(e, t, n) {
  return n ? e.slice((t - 1) * n, t * n) : e;
}
function H1(e, t, n) {
  const l = e.find((i) => i.key === t), a = n ? e.slice() : [];
  return l ? l.desc ? a.filter((i) => i.key !== t) : n ? a.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...a, { key: t, desc: !1 }];
}
function W1(e, t) {
  const n = (a) => {
    let i = String(a ?? "");
    return typeof a != "number" && /^[\s\u0000-\u001f]*[=+\-@]/.test(i) && (i = "'" + i), '"' + i.replaceAll('"', '""') + '"';
  }, l = (a) => a.map(n).join(",");
  return "\uFEFF" + [
    l(t.map((a) => a.label)),
    ...e.map((a) => l(t.map((i) => a[i.key])))
  ].join(`\r
`);
}
function na(e, t = {}) {
  const n = e.map((i) => i.key), l = (i) => Array.isArray(i) ? [...new Set(i.filter((o) => n.includes(o)))] : [], a = l(t == null ? void 0 : t.hidden);
  return {
    order: [.../* @__PURE__ */ new Set([...l(t == null ? void 0 : t.order), ...n])],
    hidden: a.length === n.length ? [] : a,
    pin: n.includes(t == null ? void 0 : t.pin) ? t.pin : null,
    widths: Object.fromEntries(
      e.map((i) => {
        var o;
        return [
          i.key,
          Math.min(
            600,
            Math.max(100, Number((o = t == null ? void 0 : t.widths) == null ? void 0 : o[i.key]) || i.width || 150)
          )
        ];
      })
    ),
    density: ["compact", "normal", "comfortable"].includes(t == null ? void 0 : t.density) ? t.density : "normal"
  };
}
const Ks = ({ tone: e = "neutral", removeLabel: t }, { slots: n, emit: l }) => {
  var a;
  return we("span", { class: "pill", "data-tone": e }, [
    (a = n.default) == null ? void 0 : a.call(n),
    t && we(
      "button",
      {
        type: "button",
        "aria-label": t,
        onClick: () => l("remove")
      },
      "×"
    )
  ]);
};
Ks.props = ["tone", "removeLabel"];
Ks.emits = ["remove"];
const kl = ({ tone: e = "info", toast: t }, { slots: n, emit: l }) => {
  var a;
  return we(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (a = n.default) == null ? void 0 : a.call(n),
      t && we(
        "button",
        {
          type: "button",
          "aria-label": "بستن پیام",
          onClick: () => l("dismiss")
        },
        "×"
      )
    ]
  );
};
kl.props = { tone: String, toast: Boolean };
kl.emits = ["dismiss"];
const as = ({ skeleton: e, label: t = "در حال بارگذاری" }) => we("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  we("span", { class: e ? "ck-hidden" : "ck-spin" }),
  we("span", { class: e ? "ck-hidden" : "" }, t)
]);
as.props = { skeleton: Boolean, label: String };
const _c = ({ title: e }, { slots: t }) => {
  var n, l;
  return we("div", { class: "ck-empty" }, [
    (n = t.icon) == null ? void 0 : n.call(t),
    we("h3", e),
    (l = t.default) == null ? void 0 : l.call(t)
  ]);
};
_c.props = ["title"];
const ao = ({ modelValue: e, total: t, edges: n, label: l = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
  const o = (u, d) => we(
    "button",
    {
      type: "button",
      "aria-label": d || (a === "fa" ? "صفحهٔ " : "Page ") + u.toLocaleString(a),
      disabled: u < 1 || u > t || n && !!d && u === e,
      "aria-current": !d && e === u ? "page" : void 0,
      onClick: () => i("update:modelValue", u)
    },
    d ? we("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": !0, style: { transform: ["اول", "First", "قبلی", "Previous"].includes(d) === (a === "fa") ? "rotate(180deg)" : "none" } }, [we("path", { fill: "none", stroke: "currentColor", "stroke-width": 2, d: ["اول", "First", "آخر", "Last"].includes(d) ? "M12 6l-6 6 6 6 M19 6l-6 6 6 6" : "M15 6l-6 6 6 6" })]) : u.toLocaleString(a)
  ), s = Math.max(1, Math.min(e - 1, t - 2));
  return we("nav", { class: "ck-pages", "aria-label": l }, [
    n && o(1, a === "fa" ? "اول" : "First"),
    o(e - 1, a === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (u, d) => o(s + d)),
    o(e + 1, a === "fa" ? "بعدی" : "Next"),
    n && o(t, a === "fa" ? "آخر" : "Last")
  ]);
};
ao.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
ao.emits = ["update:modelValue"];
const Io = Object.freeze({
  edges: !0,
  locale: "fa",
  siblings: 1
}), K1 = {
  __name: "Pagination",
  props: /* @__PURE__ */ mt({
    total: Number,
    edges: { type: Boolean, default: Io.edges },
    siblings: { type: Number, default: Io.siblings },
    label: { default: "صفحه‌بندی" },
    locale: { default: Io.locale }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = bt(e, "modelValue");
    return (n, l) => (f(), _(S(tb), {
      page: t.value,
      "onUpdate:page": l[0] || (l[0] = (a) => t.value = a),
      total: e.total,
      "items-per-page": 1,
      "aria-label": e.label,
      "show-edges": !1,
      "sibling-count": e.siblings
    }, {
      default: H(() => [
        F(S(ub), { class: "ck-pages lab-pages" }, {
          default: H(({ items: a }) => [
            e.edges ? (f(), _(S(lb), {
              key: 0,
              "aria-label": "اول"
            }, {
              default: H(() => [...l[1] || (l[1] = [
                g("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  g("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
                ], -1)
              ])]),
              _: 1
            })) : D("", !0),
            F(S(pb), { "aria-label": "قبلی" }, {
              default: H(() => [
                F(Le, { name: "chevron-left" })
              ]),
              _: 1
            }),
            (f(!0), y(J, null, ve(a, (i, o) => (f(), y(J, { key: o }, [
              i.type === "page" ? (f(), _(S(cb), {
                key: 0,
                value: i.value,
                "aria-label": "صفحهٔ " + i.value.toLocaleString(e.locale)
              }, {
                default: H(() => [
                  G(h(i.value.toLocaleString(e.locale)), 1)
                ]),
                _: 2
              }, 1032, ["value", "aria-label"])) : (f(), _(S(Zy), {
                key: 1,
                index: o
              }, {
                default: H(() => [...l[2] || (l[2] = [
                  G("…", -1)
                ])]),
                _: 1
              }, 8, ["index"]))
            ], 64))), 128)),
            F(S(vb), { "aria-label": "بعدی" }, {
              default: H(() => [
                F(Le, { name: "chevron-left" })
              ]),
              _: 1
            }),
            e.edges ? (f(), _(S(ib), {
              key: 1,
              "aria-label": "آخر"
            }, {
              default: H(() => [...l[3] || (l[3] = [
                g("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  g("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
                ], -1)
              ])]),
              _: 1
            })) : D("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["page", "total", "aria-label", "sibling-count"]));
  }
}, _1 = ["role"], G1 = {
  "aria-hidden": "true",
  width: "100",
  height: "76",
  viewBox: "0 0 100 76",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": "2"
}, J1 = ["stroke"], Y1 = {
  key: 0,
  d: "M69 40v7m0 5h.1"
}, X1 = {
  key: 1,
  d: "m79 56 10 10"
}, ni = {
  __name: "Empty",
  props: { title: String, error: Boolean },
  setup(e) {
    return (t, n) => (f(), y("div", {
      class: "lab-result",
      role: e.error ? "alert" : "status"
    }, [
      Se(t.$slots, "icon", {}, () => [
        (f(), y("svg", G1, [
          n[1] || (n[1] = Fd('<ellipse cx="49" cy="67" rx="38" ry="4" fill="var(--soft)"></ellipse><g stroke="var(--primary-text)"><path d="M22 20q0-5 5-5h13l6 7h27q5 0 5 5v30H22Z" fill="var(--primary-soft)"></path><rect x="30" y="12" width="37" height="41" rx="4" fill="var(--bg)" transform="rotate(-7 49 32)"></rect><path d="m38 23 19-2m-18 9 12-1" opacity=".6"></path><path d="M16 36q-1-4 4-4h52q4 0 5 4l4 24H25q-4 0-5-4Z" fill="var(--primary-soft)"></path></g><path d="M12 16h8m-4-4v8m62-8 3-4m3 11 5-1" stroke="var(--accent)"></path>', 3)),
          g("g", {
            stroke: e.error ? "var(--danger-text)" : "var(--primary-text)",
            "stroke-width": "3"
          }, [
            n[0] || (n[0] = g("circle", {
              cx: "69",
              cy: "46",
              r: "13",
              fill: "var(--bg)"
            }, null, -1)),
            e.error ? (f(), y("path", Y1)) : (f(), y("path", X1))
          ], 8, J1)
        ]))
      ]),
      g("strong", null, h(e.title), 1),
      Se(t.$slots, "default")
    ], 8, _1));
  }
}, Z1 = ["aria-label", "placeholder", "onKeydown"], Q1 = ["aria-label"], e0 = {
  __name: "SearchBox",
  props: /* @__PURE__ */ mt({
    label: { default: "جست‌وجو" },
    clearLabel: String,
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = bt(e, "modelValue"), l = A(n.value), a = A();
    let i;
    Ce(n, (d) => {
      clearTimeout(i), l.value = d;
    });
    function o() {
      clearTimeout(i), n.value = l.value;
    }
    function s() {
      l.value = "", o();
    }
    function u() {
      clearTimeout(i), i = setTimeout(o, t.delay);
    }
    return $t(() => clearTimeout(i)), (d, r) => (f(), y("div", {
      class: "ck-search",
      onClick: r[2] || (r[2] = (c) => a.value.focus())
    }, [
      Se(d.$slots, "default"),
      xe(g("input", {
        ref_key: "field",
        ref: a,
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": r[0] || (r[0] = (c) => l.value = c),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: u,
        onKeydown: [
          xt(Ue(o, ["prevent"]), ["enter"]),
          xt(Ue(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, Z1), [
        [Ze, l.value]
      ]),
      e.clearLabel && l.value ? (f(), y("button", {
        key: 0,
        type: "button",
        class: "clear-query",
        "aria-label": e.clearLabel,
        onClick: r[1] || (r[1] = (c) => {
          s(), a.value.focus();
        })
      }, [...r[3] || (r[3] = [
        g("svg", {
          "aria-hidden": "true",
          width: "16",
          height: "16",
          viewBox: "0 0 16 16"
        }, [
          g("path", {
            d: "M4 4l8 8m0-8-8 8",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round"
          })
        ], -1)
      ])], 8, Q1)) : D("", !0)
    ]));
  }
}, za = Object.freeze({
  drawer: !1,
  header: !0,
  close: !0,
  footer: !0
}), t0 = {
  key: 0,
  class: "dialog-head"
}, n0 = { class: "dialog-body" }, l0 = {
  key: 2,
  class: "dialog-actions"
}, a0 = {
  __name: "Overlay",
  props: /* @__PURE__ */ mt({
    title: String,
    drawer: { type: Boolean, default: za.drawer },
    header: { type: Boolean, default: za.header },
    close: { type: Boolean, default: za.close },
    footer: { type: Boolean, default: za.footer },
    label: { type: String, default: "پنجره" }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = bt(e, "modelValue");
    let n;
    function l() {
      n = document.activeElement;
    }
    function a(i) {
      n != null && n.isConnected && (i.preventDefault(), n.focus());
    }
    return (i, o) => (f(), _(S(Np), {
      open: t.value,
      "onUpdate:open": o[0] || (o[0] = (s) => t.value = s)
    }, {
      default: H(() => [
        F(S(gh), null, {
          default: H(() => [
            F(S(mh), { class: "lab-mask" }),
            F(S(dh), {
              class: rt(["lab-dialog", { "lab-drawer": e.drawer }]),
              "aria-describedby": void 0,
              onOpenAutoFocus: l,
              onCloseAutoFocus: a
            }, {
              default: H(() => [
                e.header && (e.title || e.close) ? (f(), y("div", t0, [
                  e.title ? (f(), _(S(Yr), { key: 0 }, {
                    default: H(() => [
                      G(h(e.title), 1)
                    ]),
                    _: 1
                  })) : D("", !0),
                  e.close ? (f(), _(S(Fp), {
                    key: 1,
                    "aria-label": "بستن"
                  }, {
                    default: H(() => [...o[1] || (o[1] = [
                      G("×", -1)
                    ])]),
                    _: 1
                  })) : D("", !0)
                ])) : D("", !0),
                !e.header || !e.title ? (f(), _(S(Yr), {
                  key: 1,
                  class: "dialog-hidden"
                }, {
                  default: H(() => [
                    G(h(e.label), 1)
                  ]),
                  _: 1
                })) : D("", !0),
                g("div", n0, [
                  Se(i.$slots, "default")
                ]),
                e.footer && i.$slots.footer ? (f(), y("div", l0, [
                  Se(i.$slots, "footer")
                ])) : D("", !0)
              ]),
              _: 3
            }, 8, ["class"])
          ]),
          _: 3
        })
      ]),
      _: 3
    }, 8, ["open"]));
  }
}, i0 = Object.freeze({ calendar: "persian" }), zn = 864e5, o0 = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), s0 = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), Pl = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function io(e) {
  const {
    month: t,
    day: n,
    year: l
  } = Object.fromEntries(
    o0.formatToParts(e * zn).map((a) => [a.type, Number(a.value)])
  );
  return { year: l, month: t, date: n };
}
const is = (e) => new Date(e * zn).toISOString().slice(0, 10), Ha = (e) => Date.parse(e + "T00:00:00Z") / zn;
function Po() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / zn;
}
function r0(e) {
  const { year: t, month: n, date: l } = io(e);
  return Pl(
    [t, String(n).padStart(2, "0"), String(l).padStart(2, "0")].join(
      "/"
    )
  );
}
function oo(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / zn;
  return n - io(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const cu = oo(1200), fu = oo(1600) - 1, Ao = (e) => (e % 7 + 12) % 7;
function Gc(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function u0(e) {
  const t = Gc(e);
  if (!t) return null;
  const [n, l, a] = t;
  if (n < 1200 || n > 1599 || l < 1 || l > 12 || a < 1 || a > 31) return null;
  const i = oo(n, l) + a - 1;
  return io(i).month === l ? i : null;
}
const d0 = { months: s0, parts: io, start: oo, display: r0, parse: u0 }, Jc = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * zn);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / zn;
  },
  display(e) {
    return Pl(is(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = Gc(e);
    if (!t) return null;
    const [n, l, a] = t;
    if (n < 1e3 || l < 1 || l > 12 || a < 1 || a > 31) return null;
    const i = Date.UTC(n, l - 1, a) / zn;
    return Jc.parts(i).month === l ? i : null;
  }
}, c0 = { class: "ck-field" }, f0 = ["for"], v0 = { class: "ck-date" }, m0 = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], p0 = ["aria-label", "disabled"], h0 = ["id"], g0 = ["aria-label"], y0 = { class: "between" }, b0 = { class: "ck-month" }, k0 = ["disabled"], w0 = ["value"], C0 = ["value", "disabled"], S0 = ["value"], x0 = ["value"], $0 = ["disabled"], E0 = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], O0 = { class: "ck-actions" }, I0 = ["disabled"], Ei = {
  __name: "DatePicker",
  props: /* @__PURE__ */ mt({
    label: { default: "تاریخ" },
    calendar: { default: i0.calendar },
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
    const t = e, n = U(
      () => t.calendar === "gregory" ? Jc : d0
    ), l = (P) => n.value.parts(P), a = (P, V) => n.value.start(P, V), i = (P) => n.value.display(P), o = (P) => n.value.parse(P), s = U(() => n.value.months), u = bt(e, "modelValue"), d = pl(), r = A(), c = A(), v = A(""), m = A(""), p = A(Po()), b = A(Po()), w = U(
      () => t.min ? Math.max(cu, Ha(t.min)) : cu
    ), k = U(
      () => t.max ? Math.min(fu, Ha(t.max)) : fu
    ), $ = U(() => u.value ? Ha(u.value) : null), x = U(() => l(p.value)), C = U(() => a(x.value.year, x.value.month)), L = U(
      () => x.value.month === 12 ? a(x.value.year + 1) : a(x.value.year, x.value.month + 1)
    ), R = U(
      () => Array.from(
        { length: Math.max(0, l(k.value).year - l(w.value).year + 1) },
        (P, V) => l(w.value).year + V
      )
    );
    function N(P) {
      return P >= w.value && P <= k.value;
    }
    function M(P = "") {
      var V;
      m.value = P, (V = c.value) == null || V.setCustomValidity(P);
    }
    function B(P) {
      M(
        P == null ? v.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : N(P) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    Ce(
      [u, c, n],
      ([P]) => {
        const V = P ? Ha(P) : null;
        v.value = V === null ? "" : Number.isFinite(V) ? i(V) : P, P ? B(V) : M();
      },
      { immediate: !0 }
    ), Ce([w, k], () => B(o(v.value)));
    function W() {
      const P = o(v.value);
      B(P), m.value || (u.value = P === null ? "" : is(P), P !== null && (v.value = i(P)));
    }
    function ie(P) {
      N(P) && (u.value = is(P), v.value = i(P), M(), r.value.close());
    }
    function ue() {
      v.value = "", u.value = "", M(), r.value.close(), c.value.focus();
    }
    function pe(P, V = !0) {
      p.value = Math.max(w.value, Math.min(k.value, P)), V && ut(() => {
        var E;
        return (E = r.value.querySelector('[tabindex="0"]')) == null ? void 0 : E.focus();
      });
    }
    function Y() {
      b.value = Po(), r.value.showModal(), pe(Number.isFinite($.value) ? $.value : b.value);
    }
    function K(P, V, E = !1) {
      const I = V === 12 ? a(P + 1) : a(P, V + 1);
      pe(Math.min(a(P, V) + x.value.date - 1, I - 1), E);
    }
    function ee(P, V = !1) {
      const { year: E, month: I } = l(P > 0 ? L.value : C.value - 1);
      K(E, I, V);
    }
    function j(P) {
      const V = p.value, E = getComputedStyle(r.value).direction === "rtl", I = {
        ArrowLeft: E ? 1 : -1,
        ArrowRight: E ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -Ao(V),
        End: 6 - Ao(V)
      }[P.key];
      if (I !== void 0) pe(V + I);
      else if (["PageUp", "PageDown"].includes(P.key)) {
        const Q = P.key === "PageUp" ? -1 : 1;
        P.shiftKey ? K(x.value.year + Q, x.value.month, !0) : ee(Q, !0);
      } else return;
      P.preventDefault();
    }
    return (P, V) => (f(), y("div", c0, [
      g("label", { for: S(d) }, h(e.label), 9, f0),
      g("div", v0, [
        xe(g("input", {
          ref_key: "input",
          ref: c,
          id: S(d),
          "onUpdate:modelValue": V[0] || (V[0] = (E) => v.value = E),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!m.value,
          "aria-describedby": S(d) + "hint",
          onInput: V[1] || (V[1] = (E) => M()),
          onInvalid: V[2] || (V[2] = (E) => B(o(v.value))),
          onBlur: W,
          onKeydown: [
            xt(Ue(W, ["prevent"]), ["enter"]),
            xt(Ue(Y, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, m0), [
          [Ze, v.value]
        ]),
        g("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || w.value > k.value,
          onClick: Y
        }, [...V[10] || (V[10] = [
          g("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            g("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            g("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, p0)
      ]),
      g("small", {
        id: S(d) + "hint",
        "aria-live": "polite",
        class: rt({ "ck-error": m.value })
      }, h(m.value || "سال / ماه / روز"), 11, h0),
      g("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: r,
        "aria-label": "انتخاب " + e.label,
        onClick: V[9] || (V[9] = Ue((E) => r.value.close(), ["self"]))
      }, [
        g("div", null, [
          g("div", y0, [
            g("strong", null, h(e.label), 1),
            g("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: V[3] || (V[3] = (E) => r.value.close())
            }, " × ")
          ]),
          g("div", b0, [
            g("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: C.value <= w.value,
              onClick: V[4] || (V[4] = (E) => ee(-1))
            }, " ‹ ", 8, k0),
            F(dt, null, {
              default: H(() => [
                g("select", {
                  "aria-label": "ماه",
                  value: x.value.month,
                  onChange: V[5] || (V[5] = (E) => K(x.value.year, +E.target.value))
                }, [
                  (f(!0), y(J, null, ve(s.value, (E, I) => (f(), y("option", {
                    key: E,
                    value: I + 1,
                    disabled: I + 1 < (x.value.year === l(w.value).year ? l(w.value).month : 1) || I + 1 > (x.value.year === l(k.value).year ? l(k.value).month : 12)
                  }, h(E), 9, C0))), 128))
                ], 40, w0)
              ]),
              _: 1
            }),
            F(dt, null, {
              default: H(() => [
                g("select", {
                  "aria-label": "سال",
                  value: x.value.year,
                  onChange: V[6] || (V[6] = (E) => K(+E.target.value, x.value.month))
                }, [
                  (f(!0), y(J, null, ve(R.value, (E) => (f(), y("option", {
                    key: E,
                    value: E
                  }, h(S(Pl)(E)), 9, x0))), 128))
                ], 40, S0)
              ]),
              _: 1
            }),
            g("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: L.value > k.value,
              onClick: V[7] || (V[7] = (E) => ee(1))
            }, " › ", 8, $0)
          ]),
          g("div", {
            class: "ck-grid",
            onKeydown: j
          }, [
            (f(), y(J, null, ve(["ش", "ی", "د", "س", "چ", "پ", "ج"], (E) => g("small", { key: E }, h(E), 1)), 64)),
            (f(!0), y(J, null, ve(S(Ao)(C.value), (E) => (f(), y("span", {
              key: "pad" + E
            }))), 128)),
            (f(!0), y(J, null, ve(L.value - C.value, (E) => (f(), y("button", {
              type: "button",
              key: E,
              "aria-label": S(Pl)(E) + " " + s.value[x.value.month - 1] + " " + S(Pl)(x.value.year),
              tabindex: C.value + E - 1 === p.value ? 0 : -1,
              disabled: !N(C.value + E - 1),
              "aria-current": C.value + E - 1 === b.value ? "date" : void 0,
              "aria-pressed": C.value + E - 1 === $.value,
              onClick: (I) => ie(C.value + E - 1)
            }, h(S(Pl)(E)), 9, E0))), 128))
          ], 32),
          g("div", O0, [
            g("button", {
              type: "button",
              disabled: !N(b.value),
              onClick: V[8] || (V[8] = (E) => ie(b.value))
            }, " امروز", 8, I0),
            e.required ? D("", !0) : (f(), y("button", {
              key: 0,
              type: "button",
              onClick: ue
            }, " پاک کردن "))
          ])
        ])
      ], 8, g0)
    ]));
  }
}, P0 = { key: 0 }, A0 = { key: 1 }, T0 = { class: "row" }, V0 = {
  __name: "TableFilters",
  props: /* @__PURE__ */ mt({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ mt(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = bt(e, "modelValue"), a = t, i = A({});
    Ce(l, (s) => {
      s && (i.value = Object.fromEntries(
        n.columns.map((u) => [
          u.key,
          JSON.parse(
            JSON.stringify(
              n.filters[u.key] ?? (u.options ? [] : ["number", "date"].includes(u.type) ? {} : "")
            )
          )
        ])
      ));
    });
    function o() {
      const s = {};
      for (const [u, d] of Object.entries(i.value))
        d != null && (typeof d == "object" ? Object.values(d).some((r) => r != null && r !== "") : String(d).trim()) && (s[u] = d);
      a("apply", s), l.value = !1;
    }
    return (s, u) => (f(), _(a0, {
      modelValue: l.value,
      "onUpdate:modelValue": u[1] || (u[1] = (d) => l.value = d),
      drawer: "",
      title: "فیلتر ستون‌ها"
    }, {
      default: H(() => [
        l.value ? (f(), y("form", {
          key: 0,
          class: "lab-filter",
          onSubmit: Ue(o, ["prevent"])
        }, [
          (f(!0), y(J, null, ve(e.columns, (d) => (f(), y(J, {
            key: d.key
          }, [
            d.options ? (f(), y("div", P0, [
              F(xi, {
                "show-label": "",
                modelValue: i.value[d.key],
                "onUpdate:modelValue": (r) => i.value[d.key] = r,
                label: d.label,
                options: d.options,
                searchable: "",
                multiple: "",
                grouped: !1,
                clearable: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])
            ])) : d.type === "date" || d.type === "number" ? (f(), y("fieldset", A0, [
              g("legend", null, h(d.label), 1),
              d.type === "date" ? (f(), y(J, { key: 0 }, [
                F(Ei, {
                  label: "از تاریخ",
                  modelValue: i.value[d.key].min,
                  "onUpdate:modelValue": (r) => i.value[d.key].min = r
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                F(Ei, {
                  label: "تا تاریخ",
                  min: i.value[d.key].min,
                  modelValue: i.value[d.key].max,
                  "onUpdate:modelValue": (r) => i.value[d.key].max = r
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (f(), y(J, { key: 1 }, [
                F(ol, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: i.value[d.key].min,
                  "onUpdate:modelValue": (r) => i.value[d.key].min = r
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                F(ol, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: i.value[d.key].min,
                  modelValue: i.value[d.key].max,
                  "onUpdate:modelValue": (r) => i.value[d.key].max = r
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (f(), _(ol, {
              key: 2,
              label: d.label,
              modelValue: i.value[d.key],
              "onUpdate:modelValue": (r) => i.value[d.key] = r
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          g("div", T0, [
            F(st, { type: "submit" }, {
              default: H(() => [...u[2] || (u[2] = [
                G("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            F(st, {
              variant: "ghost",
              onClick: u[0] || (u[0] = (d) => {
                a("apply", {}), l.value = !1;
              })
            }, {
              default: H(() => [...u[3] || (u[3] = [
                G("پاک کردن همه", -1)
              ])]),
              _: 1
            })
          ])
        ], 32)) : D("", !0)
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}, R0 = ["data-view", "data-density"], q0 = { class: "dt-head" }, M0 = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, D0 = ["title", "aria-label", "aria-pressed", "onClick"], N0 = {
  key: 0,
  class: "dt-tools dt-primary"
}, L0 = { key: 0 }, F0 = ["aria-expanded"], U0 = {
  class: "inline-config",
  role: "group",
  "aria-label": "تنظیمات نمایش"
}, B0 = { class: "dt-form" }, j0 = { key: 0 }, z0 = { key: 1 }, H0 = ["checked", "disabled", "onChange"], W0 = ["aria-pressed", "aria-label", "onClick"], K0 = ["disabled", "aria-label", "onClick"], _0 = ["disabled", "aria-label", "onClick"], G0 = { key: 2 }, J0 = {
  key: 3,
  class: "dt-tools"
}, Y0 = ["onClick"], X0 = {
  key: 4,
  class: "dt-tools dt-selection"
}, Z0 = {
  key: 5,
  class: "dt-cardtools"
}, Q0 = { key: 0 }, ek = ["disabled", "checked", "indeterminate"], tk = ["value"], nk = ["onClick"], lk = {
  key: 6,
  class: "dt-records"
}, ak = ["onClick"], ik = { class: "dt-record-top" }, ok = ["type", "name", "aria-label", "checked", "onChange"], sk = { class: "dt-record-title" }, rk = ["aria-expanded", "onClick"], uk = {
  key: 1,
  class: "dt-description"
}, dk = ["aria-label", "aria-busy"], ck = ["aria-label"], fk = {
  key: 0,
  style: { width: "48px" }
}, vk = {
  key: 1,
  style: { width: "48px" }
}, mk = {
  key: 0,
  scope: "col"
}, pk = ["disabled", "checked", "indeterminate"], hk = {
  key: 1,
  class: "ck-hidden"
}, gk = {
  key: 1,
  scope: "col"
}, yk = ["aria-sort"], bk = ["onClick", "title"], kk = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], wk = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, Ck = { key: 0 }, Sk = ["onClick"], xk = { key: 0 }, $k = ["type", "name", "aria-label", "checked", "onChange"], Ek = { key: 1 }, Ok = ["aria-label", "aria-expanded", "onClick"], Ik = {
  key: 2,
  class: "dt-actions"
}, Pk = { class: "record-actions" }, Ak = { key: 0 }, Tk = ["colspan"], Vk = { class: "dt-message" }, Rk = {
  key: 9,
  class: "dt-message"
}, qk = {
  key: 10,
  class: "dt-message"
}, Mk = {
  key: 11,
  class: "dt-foot"
}, Dk = {
  key: 0,
  class: "page-size"
}, Nk = ["value"], Lk = { "aria-live": "polite" }, wl = {
  __name: "DataTable",
  props: /* @__PURE__ */ mt({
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
  emits: /* @__PURE__ */ mt(["open", "retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const n = e, l = t;
    function a(ne, T) {
      var O;
      !ne.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((O = window.getSelection()) != null && O.toString()) && l("open", T);
    }
    const i = bt(e, "selected"), o = U(() => ({
      ...F1,
      ...n.features
    })), s = A(!1), u = pl(), d = A(1), r = A(n.sizes[0]), c = A(""), v = A({}), m = A([]), p = A(/* @__PURE__ */ new Set()), b = A(!1), w = A(!1), k = It({ rows: [], total: 0 }), $ = A(!1), x = A(!1), C = A(0), L = U(() => n.loading || $.value), R = U(
      () => n.error || (x.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), N = (ne) => ne.toLocaleString(n.locale), M = (ne) => ne[n.rowKey], B = U(
      () => n.columns.filter((ne) => ne.filterable !== !1)
    ), W = U((ne) => {
      const T = {
        locale: n.locale,
        search: o.value.search ? c.value : "",
        sort: o.value.sort ? m.value : [],
        filters: o.value.filters ? { ...v.value } : {}
      };
      return ne && ne.search === T.search && ne.locale === T.locale && JSON.stringify(ne.sort) === JSON.stringify(T.sort) && JSON.stringify(ne.filters) === JSON.stringify(T.filters) ? ne : T;
    }), ie = U(() => [...n.sizes].sort((ne, T) => ne - T)), ue = U(() => o.value.pagination ? r.value : 0);
    Ce(
      [W, ue],
      () => {
        d.value = 1, p.value.clear();
      },
      { flush: "sync" }
    ), Ce(
      () => n.sizes,
      (ne) => {
        ne.includes(r.value) || (r.value = ne[0]);
      }
    ), Ce(
      () => o.value.selection,
      () => i.value = []
    ), Ce(
      () => o.value.multiSort,
      (ne) => {
        ne || (m.value = m.value.slice(0, 1));
      }
    );
    const pe = U(
      () => n.loadPage ? k.value.rows : j1(n.rows, n.columns, W.value)
    ), Y = U(
      () => n.loadPage ? k.value.total : pe.value.length
    ), K = U(
      () => ue.value ? Math.max(1, Math.ceil(Y.value / ue.value)) : 1
    );
    Ce([d], () => p.value.clear()), Ce(K, (ne) => {
      d.value > ne && (d.value = ne);
    });
    const ee = U(
      () => n.loadPage ? pe.value : z1(pe.value, d.value, ue.value)
    );
    Ce(ee, (ne) => l("visible", ne), { immediate: !0 }), Ce(
      [() => n.loadPage, W, d, ue, C],
      async ([ne, T, O, Z], Oe, Ee) => {
        if ($.value = !1, x.value = !1, !ne) return;
        const et = new AbortController();
        Ee(() => et.abort()), $.value = !0;
        try {
          const it = await ne(
            {
              ...T,
              sort: JSON.parse(JSON.stringify(T.sort)),
              filters: JSON.parse(JSON.stringify(T.filters)),
              page: O,
              size: Z
            },
            et.signal
          );
          if (et.signal.aborted) return;
          if (!Array.isArray(it.rows) || !Number.isSafeInteger(it.total) || it.total < 0)
            throw Error("Invalid page");
          k.value = it, l("loaded", it.total);
        } catch (it) {
          et.signal.aborted || (x.value = !0, l("load-error", it));
        } finally {
          et.signal.aborted || ($.value = !1);
        }
      },
      { immediate: !0 }
    );
    function j() {
      C.value++, l("retry");
    }
    const P = U(() => new Set(i.value)), V = U(
      () => ee.value.filter((ne) => P.value.has(M(ne))).length
    );
    function E(ne) {
      const T = new Set(i.value);
      for (const O of ee.value)
        ne ? T.add(M(O)) : T.delete(M(O));
      i.value = [...T];
    }
    function I(ne, T) {
      const O = M(ne);
      i.value = o.value.selection === "single" ? [O] : T ? [...i.value, O] : i.value.filter((Z) => Z !== O);
    }
    function Q(ne) {
      p.value.has(ne) ? p.value.delete(ne) : p.value.add(ne);
    }
    const Ne = U(
      () => n.storageKey && o.value.persist ? "ck:table:1:" + n.storageKey : null
    ), Me = A(!0);
    function $e() {
      try {
        return Ne.value ? JSON.parse(localStorage.getItem(Ne.value)) : null;
      } catch {
        return Me.value = !1, null;
      }
    }
    const We = $e();
    n.sizes.includes(We == null ? void 0 : We.size) && (r.value = We.size);
    const ce = A(na(n.columns, We));
    Ce(Ne, () => {
      Me.value = !0;
      const ne = $e();
      ce.value = na(n.columns, ne), r.value = n.sizes.includes(ne == null ? void 0 : ne.size) ? ne.size : n.sizes[0];
    }), Ce(
      () => n.columns,
      (ne) => ce.value = na(ne, ce.value)
    );
    const Ke = A(!1);
    Ce(
      [ce, r, Ke],
      ([ne, T, O]) => {
        if (Ne.value && !O)
          try {
            localStorage.setItem(Ne.value, JSON.stringify({ ...ne, size: T })), Me.value = !0;
          } catch {
            Me.value = !1;
          }
      },
      { deep: !0 }
    );
    const he = U(
      () => ["density", "hide", "reorder", "pin"].some((ne) => o.value[ne])
    ), le = U(() => new Map(n.columns.map((ne) => [ne.key, ne]))), fe = U(() => o.value.pin ? ce.value.pin : null), q = U(() => (o.value.reorder ? ce.value.order : [...le.value.keys()]).filter((T) => !o.value.hide || !ce.value.hidden.includes(T)).map((T) => le.value.get(T)).sort((T, O) => +(O.key === fe.value) - +(T.key === fe.value))), z = U(
      () => +!!o.value.selection + +!!o.value.details + +!!o.value.actions
    ), X = U(() => {
      const ne = o.value.reorder ? ce.value.order : [...le.value.keys()];
      return fe.value ? [fe.value, ...ne.filter((T) => T !== fe.value)] : ne;
    });
    function de(ne, T) {
      const O = [...X.value];
      !O[ne + T] || O[ne] === fe.value || O[ne + T] === fe.value || (O.splice(ne + T, 0, ...O.splice(ne, 1)), ce.value.order = O);
    }
    function ae(ne) {
      ne.some((T) => le.value.has(T)) && (ce.value.hidden = ce.value.order.filter((T) => !ne.includes(T)), ce.value.hidden.includes(fe.value) && (ce.value.pin = null));
    }
    function oe() {
      ce.value = na(n.columns), r.value = n.sizes[0];
    }
    function ke(ne, T) {
      const O = ce.value.order;
      O.splice(ne + T, 0, ...O.splice(ne, 1));
    }
    function ye(ne) {
      return o.value.resize ? ce.value.widths[ne.key] : ne.width || 150;
    }
    function ge(ne, T) {
      ce.value.widths[ne.key] = Math.max(100, Math.min(600, T));
    }
    function se(ne) {
      return getComputedStyle(ne).direction === "rtl";
    }
    function Ve(ne, T) {
      const O = ne.currentTarget, Z = se(O) ? -1 : 1, Oe = ye(T), Ee = ne.clientX;
      O.setPointerCapture(ne.pointerId), Ke.value = !0, O.onpointermove = (et) => ge(T, Oe + Z * (et.clientX - Ee)), O.onlostpointercapture = () => {
        O.onpointermove = null, Ke.value = !1;
      };
    }
    function be(ne) {
      return W.value.sort.find((T) => T.key === ne.key);
    }
    function Re() {
      m.value = [];
    }
    function Pe(ne, T) {
      m.value = H1(
        m.value,
        ne.key,
        o.value.multiSort && (T.shiftKey || s.value)
      );
    }
    function te() {
      const ne = W1(
        n.loadPage ? ee.value : pe.value,
        q.value.filter((O) => O.exportable !== !1)
      ), T = document.createElement("a");
      T.href = URL.createObjectURL(
        new Blob([ne], { type: "text/csv;charset=utf-8" })
      ), T.download = n.title + ".csv", T.click(), setTimeout(() => URL.revokeObjectURL(T.href), 1e3);
    }
    const me = A(), re = A(!1), Ae = A(""), Ie = A(!1), je = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, Ye = U(
      () => n.views.includes(Ae.value) ? Ae.value : re.value && n.views.includes("cards") ? "cards" : n.views[0] || "table"
    );
    let ct;
    Qe(() => {
      n.views.length > 1 && (ct = new ResizeObserver(
        ([ne]) => re.value = ne.contentRect.width < 580
      ), ct.observe(me.value));
    }), $t(() => ct == null ? void 0 : ct.disconnect());
    const Ct = U(() => n.imageKey && o.value.images !== !1), Fe = A("");
    return (ne, T) => (f(), y("section", {
      ref_key: "host",
      ref: me,
      class: rt(["dt", { "dt-more": Ie.value }]),
      "data-view": Ye.value,
      "data-density": o.value.density ? ce.value.density : "normal"
    }, [
      g("div", q0, [
        g("h2", null, [
          G(h(e.title) + " ", 1),
          g("small", null, h(N(Y.value)), 1)
        ]),
        e.views.length > 1 ? (f(), y("div", M0, [
          (f(!0), y(J, null, ve(e.views, (O) => (f(), y("button", {
            type: "button",
            key: O,
            title: je[O][0],
            "aria-label": je[O][0],
            "aria-pressed": Ye.value === O,
            onClick: (Z) => Ae.value = O
          }, [
            F(Le, {
              name: je[O][1],
              size: 17
            }, null, 8, ["name"]),
            g("span", null, h(je[O][0]), 1)
          ], 8, D0))), 128))
        ])) : D("", !0),
        o.value.sort && o.value.multiSort && Ye.value === "table" ? Se(ne.$slots, "sortTools", {
          key: 1,
          clear: Re,
          orders: W.value.sort
        }) : D("", !0),
        Se(ne.$slots, "toolbar")
      ]),
      o.value.search || o.value.filters || he.value || o.value.csv || o.value.multiSort && o.value.sort ? (f(), y("div", N0, [
        o.value.search ? (f(), _(e0, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: c.value,
          "onUpdate:modelValue": T[0] || (T[0] = (O) => c.value = O),
          label: "جست‌وجو در " + e.title
        }, {
          default: H(() => [
            F(Le, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["clear-label", "delay", "modelValue", "label"])) : D("", !0),
        o.value.filters ? (f(), _(st, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": w.value,
          onClick: T[1] || (T[1] = (O) => {
            w.value = !w.value, b.value = !1, Ie.value = !1;
          })
        }, {
          default: H(() => [
            F(Le, {
              name: "funnel",
              size: 16
            }),
            T[19] || (T[19] = G("فیلتر ", -1)),
            Object.keys(v.value).length ? (f(), y("span", L0, h(N(Object.keys(v.value).length)), 1)) : D("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : D("", !0),
        he.value || o.value.csv || o.value.sort && o.value.multiSort ? (f(), y("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": Ie.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: T[2] || (T[2] = (O) => {
            Ie.value = !Ie.value, b.value = !1, w.value = !1;
          })
        }, [
          F(Le, { name: "ellipsis" })
        ], 8, F0)) : D("", !0),
        o.value.sort && o.value.multiSort && !ne.$slots.sortTools ? xe((f(), _(st, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": s.value,
          size: "sm",
          variant: s.value ? "soft" : "outline",
          onClick: T[3] || (T[3] = (O) => s.value = !s.value)
        }, {
          default: H(() => [
            F(Le, {
              name: "list-filter",
              size: 16
            }),
            T[20] || (T[20] = G("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [qt, Ie.value]
        ]) : D("", !0),
        he.value ? xe((f(), _(st, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": b.value,
          onClick: T[4] || (T[4] = (O) => {
            b.value = !b.value, w.value = !1;
          })
        }, {
          default: H(() => [
            F(Le, {
              name: "sliders-horizontal",
              size: 16
            }),
            T[21] || (T[21] = G("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [qt, Ie.value]
        ]) : D("", !0),
        o.value.csv ? xe((f(), _(st, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: L.value || !!R.value || !ee.value.length,
          onClick: te
        }, {
          default: H(() => [
            F(Le, {
              name: "download",
              size: 16
            }),
            G(h(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [qt, Ie.value]
        ]) : D("", !0)
      ])) : D("", !0),
      o.value.filters ? (f(), _(V0, {
        key: 1,
        modelValue: w.value,
        "onUpdate:modelValue": T[5] || (T[5] = (O) => w.value = O),
        columns: B.value,
        filters: v.value,
        onApply: T[6] || (T[6] = (O) => v.value = O)
      }, null, 8, ["modelValue", "columns", "filters"])) : D("", !0),
      b.value ? Se(ne.$slots, "displaySettings", {
        key: 2,
        pinned: fe.value,
        ordered: X.value,
        shown: q.value.map((O) => O.key),
        choose: ae,
        prefs: ce.value,
        features: o.value,
        move: de,
        reset: oe,
        saved: Me.value,
        close: () => b.value = !1
      }, () => [
        g("div", U0, [
          g("div", B0, [
            o.value.density ? (f(), y("label", j0, [
              T[23] || (T[23] = G("تراکم ردیف‌ها ", -1)),
              F(dt, null, {
                default: H(() => [
                  xe(g("select", {
                    "onUpdate:modelValue": T[7] || (T[7] = (O) => ce.value.density = O)
                  }, [...T[22] || (T[22] = [
                    g("option", { value: "compact" }, "فشرده", -1),
                    g("option", { value: "normal" }, "معمولی", -1),
                    g("option", { value: "comfortable" }, "باز", -1)
                  ])], 512), [
                    [pt, ce.value.density]
                  ])
                ]),
                _: 1
              })
            ])) : D("", !0),
            o.value.pin ? (f(), y("p", z0, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : D("", !0),
            (f(!0), y(J, null, ve(ce.value.order, (O, Z) => {
              var Oe, Ee;
              return f(), y("div", {
                class: "dt-config",
                key: O
              }, [
                g("label", null, [
                  o.value.hide ? (f(), y("input", {
                    key: 0,
                    type: "checkbox",
                    checked: !ce.value.hidden.includes(O),
                    disabled: q.value.length === 1 && q.value[0].key === O,
                    onChange: (et) => ce.value.hidden = et.target.checked ? ce.value.hidden.filter((it) => it !== O) : [...ce.value.hidden, O]
                  }, null, 40, H0)) : D("", !0),
                  G(h((Oe = le.value.get(O)) == null ? void 0 : Oe.label), 1)
                ]),
                o.value.pin ? (f(), y("button", {
                  key: 0,
                  type: "button",
                  "aria-pressed": ce.value.pin === O,
                  "aria-label": "ثابت کردن " + ((Ee = le.value.get(O)) == null ? void 0 : Ee.label),
                  onClick: (et) => ce.value.pin = ce.value.pin === O ? null : O
                }, h(ce.value.pin === O ? "آزاد" : "ثابت"), 9, W0)) : D("", !0),
                o.value.reorder ? (f(), y(J, { key: 1 }, [
                  g("button", {
                    type: "button",
                    disabled: Z === 0,
                    "aria-label": "بالا " + O,
                    onClick: (et) => ke(Z, -1)
                  }, " ↑", 8, K0),
                  g("button", {
                    type: "button",
                    disabled: Z === ce.value.order.length - 1,
                    "aria-label": "پایین " + O,
                    onClick: (et) => ke(Z, 1)
                  }, " ↓ ", 8, _0)
                ], 64)) : D("", !0)
              ]);
            }), 128)),
            Me.value ? D("", !0) : (f(), y("p", G0, "ذخیرهٔ محلی در دسترس نیست.")),
            F(st, {
              variant: "outline",
              onClick: T[8] || (T[8] = (O) => {
                ce.value = S(na)(n.columns), r.value = e.sizes[0];
              })
            }, {
              default: H(() => [...T[24] || (T[24] = [
                G("بازنشانی نمایش", -1)
              ])]),
              _: 1
            }),
            F(st, {
              onClick: T[9] || (T[9] = (O) => b.value = !1)
            }, {
              default: H(() => [...T[25] || (T[25] = [
                G("پایان", -1)
              ])]),
              _: 1
            })
          ])
        ])
      ]) : D("", !0),
      Object.keys(W.value.filters).length ? (f(), y("div", J0, [
        (f(!0), y(J, null, ve(Object.keys(W.value.filters), (O) => {
          var Z;
          return f(), y("button", {
            type: "button",
            class: "pill",
            key: O,
            onClick: (Oe) => delete v.value[O]
          }, h((Z = le.value.get(O)) == null ? void 0 : Z.label) + " × ", 9, Y0);
        }), 128))
      ])) : D("", !0),
      i.value.length && o.value.selection ? (f(), y("div", X0, [
        g("strong", null, h(N(i.value.length)) + " انتخاب", 1),
        o.value.bulk && !L.value && !R.value ? Se(ne.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : D("", !0),
        g("button", {
          type: "button",
          onClick: T[10] || (T[10] = (O) => i.value = [])
        }, "لغو انتخاب")
      ])) : D("", !0),
      Ye.value !== "table" ? (f(), y("div", Z0, [
        o.value.selection === "multiple" ? (f(), y("label", Q0, [
          g("input", {
            type: "checkbox",
            disabled: L.value || !!R.value || !ee.value.length,
            checked: !!ee.value.length && V.value === ee.value.length,
            indeterminate: V.value > 0 && V.value < ee.value.length,
            onChange: T[11] || (T[11] = (O) => E(O.target.checked))
          }, null, 40, ek),
          T[26] || (T[26] = G(" انتخاب صفحه", -1))
        ])) : D("", !0),
        o.value.sort ? (f(), _(dt, { key: 1 }, {
          default: H(() => [
            xe(g("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": T[12] || (T[12] = (O) => Fe.value = O),
              onChange: T[13] || (T[13] = (O) => {
                Fe.value ? Pe(le.value.get(Fe.value), O) : m.value = [], Fe.value = "";
              })
            }, [
              T[27] || (T[27] = g("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (f(!0), y(J, null, ve(q.value.filter((O) => O.sortable !== !1), (O) => (f(), y("option", {
                key: O.key,
                value: O.key
              }, h(O.label) + " " + h(be(O) ? be(O).desc ? "↓" : "↑" : ""), 9, tk))), 128))
            ], 544), [
              [pt, Fe.value]
            ])
          ]),
          _: 1
        })) : D("", !0),
        (f(!0), y(J, null, ve(W.value.sort, (O) => (f(), y("button", {
          key: O.key,
          type: "button",
          class: "pill",
          onClick: (Z) => Pe(le.value.get(O.key), Z)
        }, h(le.value.get(O.key).label) + " " + h(O.desc ? "↓" : "↑"), 9, nk))), 128)),
        W.value.sort.length ? (f(), y("button", {
          key: 2,
          type: "button",
          onClick: T[14] || (T[14] = (O) => m.value = [])
        }, " پاک کردن ترتیب ")) : D("", !0)
      ])) : D("", !0),
      Ye.value !== "table" && !L.value && !R.value && ee.value.length ? (f(), y("div", lk, [
        (f(!0), y(J, null, ve(ee.value, (O) => (f(), y("article", {
          onClick: (Z) => a(Z, O),
          key: M(O),
          class: rt({ "dt-chosen": P.value.has(M(O)) })
        }, [
          g("div", ik, [
            o.value.selection ? (f(), y("input", {
              key: 0,
              type: o.value.selection === "single" ? "radio" : "checkbox",
              name: S(u),
              "aria-label": "انتخاب " + M(O),
              checked: P.value.has(M(O)),
              onChange: (Z) => I(O, Z.target.checked)
            }, null, 40, ok)) : D("", !0),
            Ct.value ? (f(), _(du, {
              key: 1,
              src: O[e.imageKey],
              alt: O[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : D("", !0),
            g("div", sk, [
              Se(ne.$slots, "heading", { row: O }, () => [
                g("bdi", null, h(O[q.value[0].key]), 1)
              ])
            ]),
            o.value.actions ? Se(ne.$slots, "actions", {
              key: 2,
              row: O
            }) : D("", !0)
          ]),
          g("dl", null, [
            (f(!0), y(J, null, ve(q.value.slice(1), (Z) => (f(), y("div", {
              key: Z.key
            }, [
              g("dt", null, h(Z.label), 1),
              g("dd", null, [
                Se(ne.$slots, "cell-" + Z.key, {
                  row: O,
                  value: O[Z.key]
                }, () => [
                  g("bdi", null, h(Z.format ? Z.format(O[Z.key]) : O[Z.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          o.value.details ? (f(), y("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": p.value.has(M(O)),
            onClick: (Z) => Q(M(O))
          }, [
            G(h(p.value.has(M(O)) ? "بستن جزئیات" : "جزئیات"), 1),
            F(Le, {
              name: "chevron-down",
              size: 15
            })
          ], 8, rk)) : D("", !0),
          o.value.details && p.value.has(M(O)) ? (f(), y("div", uk, [
            Se(ne.$slots, "details", { row: O })
          ])) : D("", !0)
        ], 10, ak))), 128))
      ])) : D("", !0),
      Ye.value === "table" ? (f(), y("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": L.value
      }, [
        g("table", {
          "aria-label": e.title,
          class: rt({ "dt-sticky": o.value.sticky }),
          style: on({
            width: q.value.reduce((O, Z) => O + ye(Z), z.value * 48 + (o.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          g("colgroup", null, [
            o.value.selection ? (f(), y("col", fk)) : D("", !0),
            o.value.details ? (f(), y("col", vk)) : D("", !0),
            (f(!0), y(J, null, ve(q.value, (O) => (f(), y("col", {
              key: O.key,
              style: on({ width: ye(O) + "px" })
            }, null, 4))), 128)),
            o.value.actions ? (f(), y("col", {
              key: 2,
              style: on({ width: e.actionWidth + "px" })
            }, null, 4)) : D("", !0)
          ]),
          g("thead", null, [
            g("tr", null, [
              o.value.selection ? (f(), y("th", mk, [
                o.value.selection === "multiple" ? (f(), y("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: L.value || !!R.value || !ee.value.length,
                  checked: !!ee.value.length && V.value === ee.value.length,
                  indeterminate: V.value > 0 && V.value < ee.value.length,
                  onChange: T[15] || (T[15] = (O) => E(O.target.checked))
                }, null, 40, pk)) : (f(), y("span", hk, "انتخاب"))
              ])) : D("", !0),
              o.value.details ? (f(), y("th", gk, [...T[28] || (T[28] = [
                g("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : D("", !0),
              (f(!0), y(J, null, ve(q.value, (O) => {
                var Z;
                return f(), y("th", {
                  key: O.key,
                  scope: "col",
                  class: rt({ "dt-pin": fe.value === O.key }),
                  "aria-sort": be(O) && ((Z = W.value.sort[0]) == null ? void 0 : Z.key) === O.key ? be(O).desc ? "descending" : "ascending" : void 0
                }, [
                  o.value.sort && O.sortable !== !1 ? (f(), y("button", {
                    key: 0,
                    type: "button",
                    onClick: (Oe) => Pe(O, Oe),
                    title: o.value.multiSort ? "با Shift چند ستون را مرتب کنید" : O.label
                  }, [
                    Se(ne.$slots, "sortLabel", {
                      column: O,
                      order: be(O),
                      rank: W.value.sort.indexOf(be(O)) + 1,
                      multi: s.value && o.value.multiSort
                    }, () => [
                      G(h(O.label) + " ", 1),
                      g("span", null, h(be(O) ? be(O).desc ? "↓" : "↑" : "") + h(be(O) && m.value.length > 1 ? N(m.value.indexOf(be(O)) + 1) : ""), 1)
                    ])
                  ], 8, bk)) : (f(), y(J, { key: 1 }, [
                    G(h(O.label), 1)
                  ], 64)),
                  o.value.resize && O.resizable !== !1 ? (f(), y("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + O.label,
                    "aria-valuenow": ye(O),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Ue((Oe) => Ve(Oe, O), ["prevent"]),
                    onKeydown: [
                      xt(Ue((Oe) => ge(O, ye(O) + (se(Oe.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      xt(Ue((Oe) => ge(O, ye(O) + (se(Oe.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, kk)) : D("", !0)
                ], 10, yk);
              }), 128)),
              o.value.actions ? (f(), y("th", wk, [
                g("span", null, h(e.locale === "en" ? "Actions" : "عملیات"), 1)
              ])) : D("", !0)
            ])
          ]),
          !L.value && !R.value ? (f(), y("tbody", Ck, [
            (f(!0), y(J, null, ve(ee.value, (O) => (f(), y(J, {
              key: M(O)
            }, [
              g("tr", {
                onClick: (Z) => a(Z, O),
                class: rt({ "dt-chosen": P.value.has(M(O)) })
              }, [
                o.value.selection ? (f(), y("td", xk, [
                  g("input", {
                    type: o.value.selection === "single" ? "radio" : "checkbox",
                    name: S(u),
                    "aria-label": "انتخاب " + M(O),
                    checked: P.value.has(M(O)),
                    onChange: (Z) => I(O, Z.target.checked)
                  }, null, 40, $k)
                ])) : D("", !0),
                o.value.details ? (f(), y("td", Ek, [
                  g("button", {
                    type: "button",
                    "aria-label": "جزئیات " + M(O),
                    "aria-expanded": p.value.has(M(O)),
                    onClick: (Z) => Q(M(O))
                  }, [
                    F(Le, {
                      name: p.value.has(M(O)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, Ok)
                ])) : D("", !0),
                (f(!0), y(J, null, ve(q.value, (Z) => (f(), y("td", {
                  key: Z.key,
                  class: rt({ "dt-pin": fe.value === Z.key })
                }, [
                  Ct.value && Z.key === q.value[0].key ? (f(), _(du, {
                    key: 0,
                    src: O[e.imageKey],
                    alt: O[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : D("", !0),
                  Se(ne.$slots, "cell-" + Z.key, {
                    row: O,
                    value: O[Z.key]
                  }, () => [
                    g("bdi", null, h(Z.format ? Z.format(O[Z.key]) : O[Z.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                o.value.actions ? (f(), y("td", Ik, [
                  g("div", Pk, [
                    Se(ne.$slots, "actions", { row: O })
                  ])
                ])) : D("", !0)
              ], 10, Sk),
              o.value.details && p.value.has(M(O)) ? (f(), y("tr", Ak, [
                g("td", {
                  colspan: q.value.length + z.value
                }, [
                  Se(ne.$slots, "details", { row: O })
                ], 8, Tk)
              ])) : D("", !0)
            ], 64))), 128))
          ])) : D("", !0),
          L.value ? Se(ne.$slots, "loadingRows", {
            key: 1,
            columns: q.value,
            features: o.value,
            size: r.value
          }) : D("", !0)
        ], 14, ck)
      ], 8, dk)) : D("", !0),
      L.value ? Se(ne.$slots, "loading", {
        key: 8,
        view: Ye.value,
        columns: q.value,
        features: o.value,
        photo: Ct.value,
        size: r.value
      }, () => [
        g("div", Vk, [
          F(S(as), { skeleton: "" }),
          F(S(as))
        ])
      ]) : R.value ? (f(), y("div", Rk, [
        Se(ne.$slots, "failure", {
          error: R.value,
          retry: j
        }, () => [
          F(S(kl), { tone: "danger" }, {
            default: H(() => [
              G(h(R.value), 1)
            ]),
            _: 1
          }),
          F(st, {
            size: "sm",
            onClick: j
          }, {
            default: H(() => [...T[29] || (T[29] = [
              G("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : ee.value.length ? D("", !0) : (f(), y("div", qk, [
        F(S(ni), { title: "نتیجه‌ای پیدا نشد" }, {
          default: H(() => [
            c.value || Object.keys(W.value.filters).length ? (f(), _(st, {
              key: 0,
              variant: "soft",
              onClick: T[16] || (T[16] = (O) => {
                v.value = {}, c.value = "";
              })
            }, {
              default: H(() => [
                G(h(c.value && !Object.keys(W.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : D("", !0)
          ]),
          _: 1
        })
      ])),
      o.value.pagination ? (f(), y("div", Mk, [
        o.value.size ? (f(), y("label", Dk, [
          T[30] || (T[30] = G("ردیف ", -1)),
          F(dt, null, {
            default: H(() => [
              xe(g("select", {
                "onUpdate:modelValue": T[17] || (T[17] = (O) => r.value = O),
                "aria-label": "تعداد ردیف"
              }, [
                (f(!0), y(J, null, ve(ie.value, (O) => (f(), y("option", {
                  key: O,
                  value: O
                }, h(N(O)), 9, Nk))), 128))
              ], 512), [
                [pt, r.value]
              ])
            ]),
            _: 1
          })
        ])) : D("", !0),
        g("span", Lk, h(N(Y.value ? (d.value - 1) * r.value + 1 : 0)) + " تا " + h(N(Math.min(d.value * r.value, Y.value))) + " از " + h(N(Y.value)), 1),
        F(S(K1), {
          total: K.value,
          modelValue: d.value,
          "onUpdate:modelValue": T[18] || (T[18] = (O) => d.value = O),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])
      ])) : D("", !0)
    ], 10, R0));
  }
}, Fk = ["id", "data-module-id"], Uk = ["data-module-id", "id"], Bk = ["href"], jk = { key: 2 }, zk = ["href"], Hk = {
  __name: "ModuleGrid",
  props: ["rows", "t"],
  setup(e) {
    function t(a) {
      a != null && a.startsWith("/admin#") && location.assign(a);
    }
    const n = document.body.dataset.mode === "admin", l = [
      { key: "name", label: e.t("ماژول", "Module"), width: 170 },
      { key: "guide", label: e.t("کاربرد", "Purpose"), width: 320 },
      { key: "requires", label: e.t("وابسته به", "Requires"), width: 180 },
      { key: "pages", label: e.t("مدیریت", "Manage"), width: 200 },
      { key: "docs", label: e.t("مستندات", "Documentation"), width: 165 }
    ];
    return (a, i) => (f(), _(wl, {
      title: e.t("ماژول‌های فعال", "Active modules"),
      rows: e.rows,
      columns: l,
      "row-key": "id",
      locale: e.t("fa", "en"),
      sizes: [25, 10, 50],
      views: ["table", "cards"],
      features: { filters: !0, hide: !0, reorder: !0, density: !0, persist: !0 },
      "storage-key": "modules"
    }, {
      heading: H(({ row: o }) => [
        g("strong", {
          id: n ? void 0 : o.id,
          "data-module-id": o.id
        }, h(o.name), 9, Fk)
      ]),
      "cell-name": H(({ row: o }) => [
        g("strong", {
          "data-module-id": o.id,
          id: n ? void 0 : o.id
        }, h(o.name), 9, Uk)
      ]),
      "cell-pages": H(({ row: o }) => [
        o.controls.length > 1 ? (f(), _(jn, {
          key: 0,
          class: "module-picker",
          searchable: "",
          navigation: "",
          label: o.name,
          placeholder: e.t("انتخاب بخش", "Choose section"),
          options: o.controls.map((s) => ({ value: s.href, label: s.text })),
          onNavigate: t
        }, null, 8, ["label", "placeholder", "options"])) : (f(!0), y(J, { key: 1 }, ve(o.controls, (s) => (f(), y("a", {
          key: s.href,
          href: s.href
        }, h(s.text), 9, Bk))), 128)),
        o.controls.length ? D("", !0) : (f(), y("span", jk, "—"))
      ]),
      "cell-docs": H(({ row: o }) => [
        (f(!0), y(J, null, ve(o.references, (s) => (f(), y("a", {
          key: s.href,
          href: s.href
        }, h(s.text), 9, zk))), 128))
      ]),
      _: 1
    }, 8, ["title", "rows", "locale"]));
  }
};
async function Oi(e) {
  for (let t = 0; ; t++)
    try {
      return await e();
    } catch (n) {
      const l = (n == null ? void 0 : n.status) ?? n;
      if (t >= 2 || !(n instanceof TypeError) && ![408, 502, 503, 504].includes(l)) throw n;
      await new Promise((a) => setTimeout(a, 500 * 2 ** t));
    }
}
async function Jn(e, t) {
  const n = await new Promise((l, a) => {
    const i = indexedDB.open("carvanak-admin-transfers", 1);
    i.onupgradeneeded = () => i.result.createObjectStore("pending"), i.onsuccess = () => l(i.result), i.onerror = () => a(i.error);
  });
  try {
    return await new Promise((l, a) => {
      const i = n.transaction("pending", t === void 0 ? "readonly" : "readwrite"), o = i.objectStore("pending"), s = t === void 0 ? o.get(e) : t === null ? o.delete(e) : o.put(t, e);
      i.oncomplete = () => l(s.result), i.onabort = () => a(i.error);
    });
  } finally {
    n.close();
  }
}
async function _s(e, t) {
  const n = await fetch("/admin/api/me", { cache: "no-store" }), l = n.headers.get("X-Admin-Scope");
  if (!n.ok || !l) throw Error();
  const a = l + (t ? "/ticket/" + t : e ? "/image" : "/library"), i = await Jn(a);
  return i && Date.now() - i.at > 864e5 ? (await Jn(a, null), { key: a }) : { key: a, pending: i };
}
async function Wk(e, t, n) {
  const l = { file: t, params: n, at: Date.now(), id: crypto.randomUUID() };
  return await Jn(e, l), l;
}
async function Ii(e, t, n, l, a = !1) {
  const { file: i, params: o, id: s } = t, u = (c, v = 0, m) => n("?" + new URLSearchParams({ ...o, upload: s, total: String(i.size), part: c, offset: String(v) }), "POST", m);
  if (a) {
    await u("cancel"), e && await Jn(e, null);
    return;
  }
  let { offset: d } = await Oi(() => u("status"));
  for (l(d); d < i.size; ) {
    const c = i.slice(d, d + 1048576), v = await Oi(() => u("append", d, c));
    if (v.offset !== d + c.size) throw Error();
    d = v.offset, l(d);
  }
  const r = await u("finish");
  return e && await Jn(e, null), r;
}
const vu = /* @__PURE__ */ new WeakMap();
async function Kk(e, t, n) {
  const l = [];
  for (const a of n) {
    const i = vu.get(a);
    if ((i == null ? void 0 : i.ticket) === t) {
      l.push(i.key);
      continue;
    }
    const o = new URLSearchParams({ id: t, name: a.name }), u = "media:" + (await Oi(() => nt(e + "/tickets/upload?" + o, "post", a))).id;
    vu.set(a, { ticket: t, key: u }), l.push(u);
  }
  return l;
}
function Yc(e) {
  return (e.attachments || [e.attachment]).filter((t) => t == null ? void 0 : t.startsWith("media:"));
}
const os = /* @__PURE__ */ new WeakMap(), Xc = (e) => (t, n, l) => nt(e + "/tickets/upload" + t, n, l ? new File([l], "chunk") : void 0);
async function _k(e) {
  const { key: t, pending: n } = await _s(!1, e);
  if (n) {
    for (const l of n.jobs) os.set(l.file, l);
    return { key: t, ...n };
  }
}
async function mu(e, t) {
  await Jn(t.key, null), await Promise.allSettled(t.jobs.filter((n) => !n.asset).map((n) => Ii(null, n, Xc(e), () => {
  }, !0)));
}
async function Gk(e, t, n, l, a) {
  const { key: i } = await _s(!1, t), o = n.map((r) => {
    const c = os.get(r);
    if ((c == null ? void 0 : c.params.id) === t) return c;
    const v = { file: r, params: { id: t, name: r.name }, id: crypto.randomUUID() };
    return os.set(r, v), v;
  }), s = () => Jn(i, { at: Date.now(), jobs: o, text: l });
  await s();
  const u = o.reduce((r, c) => r + c.file.size, 0);
  let d = 0;
  for (const r of o) {
    if (!r.asset) {
      const c = await Ii(null, r, Xc(e), (v) => a(d + v, u));
      r.asset = "media:" + c.id, await s();
    }
    d += r.file.size;
  }
  return { attachments: o.map((r) => r.asset), clear: () => Jn(i, null) };
}
const Jk = { class: "ck-field" }, Yk = ["for"], Xk = ["aria-required", "id", "aria-describedby", "aria-invalid"], Zk = ["value"], Qk = ["aria-required", "id", "aria-describedby", "aria-invalid"], ew = ["aria-required", "id", "aria-describedby", "aria-invalid"], tw = ["id"], nw = { key: 0 }, ht = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ mt({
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
    const t = bt(e, "modelValue"), n = pl();
    return (l, a) => (f(), y("div", Jk, [
      g("label", { for: S(n) }, h(e.label), 9, Yk),
      e.options ? (f(), _(dt, { key: 0 }, {
        default: H(() => [
          xe(g("select", He(l.$attrs, {
            "aria-required": !!l.$attrs.required || l.$attrs.required === "",
            id: S(n),
            "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
            "aria-describedby": S(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (f(!0), y(J, null, ve(e.options, (i) => (f(), y("option", {
              key: i,
              value: i
            }, h(i), 9, Zk))), 128))
          ], 16, Xk), [
            [pt, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? xe((f(), y("textarea", He({ key: 1 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: S(n),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": S(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Qk)), [
        [Ze, t.value]
      ]) : xe((f(), y("input", He({ key: 2 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: S(n),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": S(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, ew)), [
        [Ps, t.value]
      ]),
      g("small", {
        id: S(n) + "-hint",
        class: rt({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        G(h(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (f(), y("span", nw, h(String(t.value ?? "").length) + " از " + h(l.$attrs.maxlength) + " نویسه", 1)) : D("", !0)
      ], 10, tw)
    ]));
  }
}), lw = { class: "wide wallet-order" }, aw = { class: "op-fields" }, iw = { key: 0 }, ow = {
  key: 1,
  role: "alert"
}, sw = {
  __name: "WalletOrder",
  props: /* @__PURE__ */ mt(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = bt(e, "modelValue"), n = A(""), l = A(""), a = A("");
    return Ce([n, () => t.value.amount], ([i]) => {
      t.value.topUpIntentId = crypto.randomUUID();
      const o = i.trim().replace(/[۰-۹٠-٩]/g, (s) => s.charCodeAt(0) & 15);
      t.value.phoneNumber !== o && (t.value.phoneNumber = o, t.value.userId = "", l.value = a.value = "");
    }), Ce(n, (i, o, s) => {
      const u = t.value.phoneNumber;
      let d = !1;
      const r = setTimeout(async () => {
        if (/^09\d{9}$/.test(u))
          try {
            const c = await nt("/v1/api/Customer/ByPhone/" + u);
            if (d) return;
            if (!(c != null && c.id)) throw Error();
            t.value.userId = c.id, l.value = [c.companyName, c.firstName, c.lastName].filter(Boolean).join(" ") || u;
          } catch {
            d || (a.value = e.t("مشتری پیدا نشد یا اجازهٔ مشاهده ندارید.", "Customer unavailable or access denied."));
          }
      }, 300);
      s(() => {
        d = !0, clearTimeout(r);
      });
    }), (i, o) => (f(), y("div", lw, [
      g("p", null, h(e.t("فقط سفارش شارژ ثبت می‌شود. اعتبار کیف پول پس از پرداخت موفق تغییر می‌کند.", "Creates a top-up order only. Credit requires successful payment.")), 1),
      g("div", aw, [
        F(ht, {
          modelValue: n.value,
          "onUpdate:modelValue": o[0] || (o[0] = (s) => n.value = s),
          name: "phoneNumber",
          type: "tel",
          inputmode: "tel",
          required: "",
          maxlength: "11",
          dir: "ltr",
          label: e.t("شماره همراه مشتری", "Customer mobile"),
          placeholder: "09xxxxxxxxx"
        }, null, 8, ["modelValue", "label"]),
        F(ht, {
          modelValue: t.value.amount,
          "onUpdate:modelValue": o[1] || (o[1] = (s) => t.value.amount = s),
          name: "amount",
          type: "number",
          min: "1000",
          max: "500000000000",
          step: "1",
          required: "",
          label: e.t("مبلغ شارژ (ریال)", "Amount (IRR)")
        }, null, 8, ["modelValue", "label"])
      ]),
      l.value ? (f(), y("strong", iw, h(l.value) + " · " + h(Number(t.value.amount || 0).toLocaleString(e.t("fa", "en"))) + " " + h(e.t("ریال", "IRR")), 1)) : D("", !0),
      a.value ? (f(), y("small", ow, h(a.value), 1)) : D("", !0)
    ]));
  }
}, rw = ["data-relation"], uw = { key: 1 }, dw = ["required"], li = {
  __name: "RelationPicker",
  props: /* @__PURE__ */ mt(["field", "kind", "label", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = bt(e, "modelValue"), l = ["Customer", "RealCustomer", "LegalCustomer"].includes(t.kind), a = "/v1/api/" + t.kind, i = t.kind.startsWith("referrer"), o = A([]), s = A(!1), u = A(!1), d = A(1), r = A(1), c = A("");
    let v, m = 0;
    function p(k) {
      var x, C, L, R, N;
      if (["Address", "Phone", "Price"].includes(t.kind)) {
        const M = t.kind === "Address" ? [k.title, (x = k.city) == null ? void 0 : x.name, k.address] : t.kind === "Phone" ? [k.title, k.number] : [(C = k.item) == null ? void 0 : C.title, (L = k.item) == null ? void 0 : L.code, (R = k.saleType) == null ? void 0 : R.title, k.fee, (N = k.currency) == null ? void 0 : N.title];
        return { value: k.id, label: M.filter((B) => B != null && B !== "").join(" · ") || t.t("بدون عنوان", "Untitled") };
      }
      if (["Payment", "Order", "Invoice"].includes(t.kind)) {
        const M = new Date(k.date || k.createdAt), B = Number.isNaN(M.valueOf()) ? "" : M.toLocaleDateString(t.t("fa-IR", "en")), W = Number(k.amount ?? k.netPrice ?? k.totalAmount), ie = k.number || k.providerTrackingCode || k.providerPaymentId || String(k.id).slice(-8);
        return { value: k.id, label: [ie, k.provider, B, Number.isFinite(W) ? W.toLocaleString(t.t("fa", "en")) : ""].filter(Boolean).join(" · ") };
      }
      const $ = i ? k.displayName || k.name : l ? [k.firstName, k.lastName, k.companyName].filter(Boolean).join(" ") : k.title || k.name;
      return { value: k.id, label: [$, k.code, l && (k.phoneNumber || k.phone)].filter(Boolean).join(" · ") || t.t("بدون عنوان", "Untitled"), keywords: k.barcode || "" };
    }
    function b(k = "", $ = 1) {
      c.value = k, k = k.trim().replace(/[۰-۹٠-٩]/g, (L) => L.charCodeAt(0) & 15), clearTimeout(v);
      const x = ++m, C = n.value;
      v = setTimeout(async () => {
        u.value = !0;
        try {
          const L = !k || !l && t.kind !== "Item" ? [""] : l ? /^\d/.test(k) ? ["phone", "code"] : t.kind === "RealCustomer" ? ["firstName", "lastName"] : t.kind === "LegalCustomer" ? ["companyName", "title"] : ["firstName", "lastName", "companyName"] : ["title", "code", "barcode"], R = await Promise.all(L.map((B) => nt(a + (i ? "/search" : "/Paged") + "?pageSize=100" + (t.kind === "Item" ? "&includeInactive=true" : "") + "&pageNumber=" + $ + (B ? "&" + B + "=" + encodeURIComponent(k) : "")))), N = new Map(R.flatMap((B) => B.items || []).map((B) => [B.id, p(B)])), M = Math.max(1, ...R.map((B) => Math.ceil(B.totalCount / (B.pageSize || 100)) || 1));
          if (C && !N.has(C)) {
            const B = o.value.find((W) => W.value === C);
            N.set(C, B || (i ? { value: C, label: t.t("انتخاب قبلی", "Previous selection") } : p(await nt(a + "/" + encodeURIComponent(C)))));
          }
          x === m && (d.value = $, r.value = M, o.value = [...N.values()], s.value = !1);
        } catch {
          x === m && (s.value = !0);
        } finally {
          x === m && (u.value = !1);
        }
      }, k ? 260 : 0);
    }
    function w(k) {
      (l || t.kind === "Item") && b(k);
    }
    return Ce(n, () => {
      (!o.value.length || n.value && !o.value.some((k) => k.value === n.value)) && b();
    }, { immediate: !0 }), $t(() => {
      clearTimeout(v), m++;
    }), (k, $) => s.value ? (f(), y("label", uw, [
      G(h(e.label), 1),
      xe(g("input", {
        "onUpdate:modelValue": $[2] || ($[2] = (x) => n.value = x),
        required: e.required,
        dir: "ltr"
      }, null, 8, dw), [
        [Ze, n.value]
      ]),
      g("small", null, h(e.t("فهرست در دسترس نیست. شناسه را وارد کنید.", "List unavailable. Enter the ID.")), 1)
    ])) : (f(), y("div", {
      key: 0,
      class: "relation-picker",
      "data-relation": e.field
    }, [
      F(jn, {
        modelValue: n.value,
        "onUpdate:modelValue": $[0] || ($[0] = (x) => n.value = x),
        label: e.label,
        options: o.value,
        loading: u.value,
        required: e.required,
        searchable: "",
        clearable: "",
        placeholder: S(l) || e.kind === "Item" ? e.t("جست‌وجو با نام یا کد", "Search by name or code") : e.t("جست‌وجو در این صفحه", "Filter this page"),
        onSearch: w
      }, null, 8, ["modelValue", "label", "options", "loading", "required", "placeholder"]),
      r.value > 1 ? (f(), _(S(ao), {
        key: 0,
        "model-value": d.value,
        total: r.value,
        label: e.label,
        locale: e.t("fa", "en"),
        "onUpdate:modelValue": $[1] || ($[1] = (x) => b(c.value, x))
      }, null, 8, ["model-value", "total", "label", "locale"])) : D("", !0)
    ], 8, rw));
  }
}, cw = {
  key: 0,
  role: "alert"
}, Zc = {
  __name: "CustomerAddressPicker",
  props: /* @__PURE__ */ mt(["customer", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = bt(e, "modelValue"), l = A([]), a = A(!1), i = A(!1);
    return Ce(() => t.customer, async (o, s, u) => {
      let d = !1;
      if (u(() => {
        d = !0;
      }), s && s !== o && (n.value = ""), l.value = [], i.value = a.value = !1, !!o) {
        a.value = !0;
        try {
          const r = await nt("/v1/api/Customer/" + encodeURIComponent(o));
          if (d) return;
          l.value = (r.addresses || []).map((c) => {
            var v;
            return { value: c.id, label: [c.title, (v = c.city) == null ? void 0 : v.name, c.address].filter(Boolean).join(" · ") };
          }), n.value && !l.value.some((c) => c.value === n.value) && l.value.push({ value: n.value, label: t.t("نشانی ثبت‌شدهٔ قبلی", "Previous address") });
        } catch {
          d || (i.value = !0);
        } finally {
          d || (a.value = !1);
        }
      }
    }, { immediate: !0 }), (o, s) => (f(), y("div", null, [
      F(jn, {
        modelValue: n.value,
        "onUpdate:modelValue": s[0] || (s[0] = (u) => n.value = u),
        label: e.t("نشانی مشتری", "Customer address"),
        options: l.value,
        required: e.required,
        loading: a.value,
        searchable: "",
        clearable: "",
        disabled: !e.customer || a.value,
        placeholder: e.t("انتخاب نشانی", "Select address")
      }, null, 8, ["modelValue", "label", "options", "required", "loading", "disabled", "placeholder"]),
      i.value ? (f(), y("small", cw, h(e.t("نشانی‌ها دریافت نشدند.", "Could not load addresses.")), 1)) : D("", !0)
    ]));
  }
}, fw = { class: "invoice-editor wide" }, vw = { class: "op-fields" }, mw = ["min", "required", "name", "onUpdate:modelValue"], pw = { class: "wide" }, hw = { class: "op-fields" }, gw = ["onUpdate:modelValue"], yw = ["onUpdate:modelValue"], bw = ["onClick"], kw = { class: "invoice-totals" }, ww = {
  key: 0,
  role: "alert"
}, Cw = {
  __name: "InvoiceEditor",
  props: /* @__PURE__ */ mt(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var u;
    const t = bt(e, "modelValue"), n = () => ({ quantity: 1, fee: 0, discount: 0 });
    (u = t.value.items) != null && u.length || (t.value.items = [n()]);
    const l = ["quantity", "fee", "discount", "tax", "duty", "addition"], a = ["price", "discount", "tax", "duty", "addition", "netPrice"], i = (d) => new Intl.NumberFormat(e.t("fa", "en"), { maximumFractionDigits: 6 }).format(d), o = (d) => Number(d.toFixed(6)), s = U(() => t.value.items.some((d) => d.netPrice < 0 || !Number.isSafeInteger(Math.trunc(d.price)) || !Number.isSafeInteger(Math.trunc(d.netPrice))) || !Number.isSafeInteger(Math.trunc(t.value.netPrice)));
    return Ce(() => t.value.items, (d) => {
      for (const r of d)
        r.price = o((r.quantity || 0) * (r.fee || 0)), r.netPrice = o(r.price - (r.discount || 0) + (r.tax || 0) + (r.duty || 0) + (r.addition || 0));
      for (const r of a) t.value[r] = o(d.reduce((c, v) => c + (v[r] || 0), 0));
    }, { deep: !0, immediate: !0 }), (d, r) => (f(), y("div", fw, [
      g("div", vw, [
        (f(), y(J, null, ve([["customerId", "Customer"], ["currencyId", "Currency"], ["saleTypeId", "SaleType"]], ([c, v]) => F(li, {
          key: c,
          kind: v,
          field: c,
          t: e.t,
          label: c === "customerId" ? e.t("خریدار", "Buyer") : S(_t)(c, e.t),
          required: "",
          modelValue: t.value[c],
          "onUpdate:modelValue": (m) => t.value[c] = m
        }, null, 8, ["kind", "field", "t", "label", "modelValue", "onUpdate:modelValue"])), 64)),
        F(Zc, {
          customer: t.value.customerId,
          modelValue: t.value.addressId,
          "onUpdate:modelValue": r[0] || (r[0] = (c) => t.value.addressId = c),
          t: e.t
        }, null, 8, ["customer", "modelValue", "t"])
      ]),
      (f(!0), y(J, null, ve(t.value.items, (c, v) => (f(), y("fieldset", {
        key: v,
        class: "op-fields nested-row"
      }, [
        g("legend", null, h(e.t("قلم", "Line")) + " " + h(i(v + 1)), 1),
        F(li, {
          kind: "Item",
          field: "itemId",
          t: e.t,
          label: e.t("کالا", "Item"),
          required: "",
          modelValue: c.itemId,
          "onUpdate:modelValue": (m) => c.itemId = m
        }, null, 8, ["t", "label", "modelValue", "onUpdate:modelValue"]),
        (f(), y(J, null, ve(l, (m) => g("label", { key: m }, [
          G(h(S(_t)(m, e.t)), 1),
          xe(g("input", {
            type: "number",
            step: "0.000001",
            min: m === "quantity" ? 1e-6 : 0,
            required: ["quantity", "fee"].includes(m),
            name: m,
            "onUpdate:modelValue": (p) => c[m] = p
          }, null, 8, mw), [
            [
              Ze,
              c[m],
              void 0,
              { number: !0 }
            ]
          ])
        ])), 64)),
        g("details", pw, [
          g("summary", null, h(e.t("انبار، ردیابی و تعداد دوم", "Stock, tracing and secondary quantity")), 1),
          g("div", hw, [
            F(li, {
              kind: "Stock",
              field: "stockId",
              label: e.t("انبار", "Stock"),
              t: e.t,
              modelValue: c.stockId,
              "onUpdate:modelValue": (m) => c.stockId = m
            }, null, 8, ["label", "t", "modelValue", "onUpdate:modelValue"]),
            g("label", null, [
              G(h(S(_t)("tracingId", e.t)), 1),
              xe(g("input", {
                "onUpdate:modelValue": (m) => c.tracingId = m
              }, null, 8, gw), [
                [Ze, c.tracingId]
              ])
            ]),
            g("label", null, [
              G(h(S(_t)("secondaryQuantity", e.t)), 1),
              xe(g("input", {
                type: "number",
                min: "0",
                step: "any",
                "onUpdate:modelValue": (m) => c.secondaryQuantity = m
              }, null, 8, yw), [
                [
                  Ze,
                  c.secondaryQuantity,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ])
        ]),
        g("output", null, h(e.t("خالص", "Net")) + " · " + h(i(c.netPrice)), 1),
        t.value.items.length > 1 ? (f(), y("button", {
          key: 0,
          type: "button",
          class: "link",
          onClick: (m) => t.value.items.splice(v, 1)
        }, h(e.t("حذف ردیف", "Remove line")), 9, bw)) : D("", !0)
      ]))), 128)),
      g("button", {
        type: "button",
        class: "link",
        onClick: r[1] || (r[1] = (c) => t.value.items.push(n()))
      }, h(e.t("افزودن ردیف", "Add line")), 1),
      g("div", kw, [
        (f(), y(J, null, ve(a, (c) => g("span", { key: c }, h(S(_t)(c, e.t)) + " · " + h(i(t.value[c])), 1)), 64))
      ]),
      s.value ? (f(), y("p", ww, h(e.t("مبالغ یا تخفیف ردیف را بررسی کنید.", "Check amounts and discounts.")), 1)) : D("", !0)
    ]));
  }
}, Sw = { class: "commerce-doc" }, xw = { class: "paper-title" }, $w = { key: 0 }, Ew = ["disabled"], Ow = {
  key: 0,
  role: "alert"
}, Iw = { class: "paper-meta" }, Pw = { key: 0 }, Aw = { key: 0 }, Tw = { scope: "row" }, Vw = { key: 0 }, Rw = { key: 1 }, qw = ["data-label"], Mw = { key: 0 }, Dw = { class: "paper-foot" }, Nw = { class: "paper-note" }, Lw = { key: 0 }, Fw = { key: 1 }, Uw = { class: "paper-sign" }, Bw = {
  __name: "CommerceDocument",
  props: ["record", "module", "t"],
  setup(e) {
    const t = e, n = t.t("fa-IR", "en"), l = new Intl.NumberFormat(n, { maximumFractionDigits: 12 }), a = (R) => R == null ? "—" : l.format(R), i = (R) => R && !isNaN(Date.parse(R)) ? new Date(R).toLocaleDateString(n) : "—", o = new Set(document.querySelector("#app").dataset.pages.split(/\s+/)), s = A(), u = A(), d = A(!1), r = A({}), c = U(() => t.module === "payment"), v = U(() => t.module === "invoice"), m = U(() => c.value ? t.t("گزارش پرداخت", "Payment report") : v.value ? t.t("فاکتور فروش", "Invoice") : t.t("سفارش", "Order")), p = U(() => {
      var R, N;
      return (N = (R = s.value) == null ? void 0 : R.addresses) == null ? void 0 : N.find((M) => M.id === t.record.addressId);
    }), b = U(() => {
      var R, N, M;
      return [(R = s.value) == null ? void 0 : R.companyName, (N = s.value) == null ? void 0 : N.firstName, (M = s.value) == null ? void 0 : M.lastName].filter(Boolean).join(" ");
    }), w = [["quantity", "تعداد", "Qty"], ["fee", "فی", "Unit price"], ["price", "مبلغ", "Gross"], ["discount", "تخفیف", "Discount"], ["tax", "مالیات", "Tax"], ["duty", "عوارض", "Duty"], ["addition", "اضافات", "Extra"], ["netPrice", "خالص", "Net"]], k = U(() => w.filter(([R]) => {
      var N;
      return !["tax", "addition", "duty", "discount"].includes(R) || ((N = t.record.items) == null ? void 0 : N.some((M) => Number(M[R])));
    })), $ = U(() => w.slice(2).filter(([R]) => t.record[R] != null && (R === "price" || R === "netPrice" || Number(t.record[R])))), x = U(() => c.value ? ["", t.t("ایجادشده", "Created"), t.t("در انتظار", "Pending"), t.t("موفق", "Succeeded"), t.t("ناموفق", "Failed"), t.t("لغوشده", "Cancelled"), t.t("منقضی", "Expired")][t.record.status] : v.value ? t.record.isPaid ? t.t("پرداخت شده", "Paid") : t.t("پرداخت نشده", "Unpaid") : t.record.closed ? t.t("بسته", "Closed") : t.t("باز", "Open"));
    Ce(() => t.record, async (R, N, M) => {
      let B = !1;
      M(() => B = !0), d.value = !0, s.value = u.value = null, r.value = {};
      const W = (Y, K, ee) => ee && o.has(Y) ? nt("/v1/api/" + K + "/" + encodeURIComponent(ee)).catch(() => null) : null, [ie, ue] = await Promise.all([W("customers", "Customer", R.customerId), W("inventory", "Currency", R.currencyId)]);
      if (B) return;
      s.value = ie, u.value = ue;
      const pe = [...new Set((R.items || []).filter((Y) => !Y.itemTitle && Y.itemId).map((Y) => Y.itemId))];
      for (; pe.length && !B; )
        await Promise.all(pe.splice(0, 4).map(async (Y) => {
          const K = await W("inventory", "Item", Y);
          B || (r.value[Y] = K);
        }));
      B || (d.value = !1);
    }, { immediate: !0 });
    function C(R) {
      var M;
      const N = R.productCode || ((M = r.value[R.itemId]) == null ? void 0 : M.code);
      return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(N) ? "" : N;
    }
    function L() {
      window.print();
    }
    return (R, N) => {
      var M, B, W, ie, ue;
      return f(), y("div", Sw, [
        g("div", xw, [
          g("strong", null, [
            G(h(m.value) + " ", 1),
            e.record.number != null ? (f(), y("bdi", $w, "#" + h(a(e.record.number)), 1)) : D("", !0)
          ]),
          g("span", null, h(i(e.record.date || e.record.createdAt)), 1),
          g("b", null, h(x.value), 1),
          g("button", {
            type: "button",
            disabled: d.value,
            onClick: L
          }, h(e.t("چاپ / ذخیره PDF", "Print / Save PDF")), 9, Ew)
        ]),
        c.value ? (f(), y(J, { key: 0 }, [
          g("p", null, h(e.t("درگاه", "Provider")) + " · " + h(e.record.provider === 1 ? e.t("سپ", "SEP") : e.record.provider === 2 ? e.t("ایران تراکنش", "Iran Tarakonesh") : "—"), 1),
          g("p", null, [
            G(h(e.t("کد پیگیری", "Tracking")) + " · ", 1),
            g("bdi", null, h(e.record.providerTrackingCode || "—"), 1)
          ]),
          g("strong", null, h(e.t("مبلغ (ریال)", "Amount (IRR)")) + " · " + h(a(e.record.amount)), 1),
          e.record.lastOrchestrationError ? (f(), y("p", Ow, h(e.record.lastOrchestrationError), 1)) : D("", !0)
        ], 64)) : (f(), y(J, { key: 1 }, [
          g("div", Iw, [
            g("p", null, [
              G(h(e.t("خریدار", "Buyer")) + " · " + h(b.value || "—") + " ", 1),
              g("bdi", null, h((M = s.value) == null ? void 0 : M.phone), 1)
            ]),
            p.value ? (f(), y("p", Pw, [
              G(h((B = p.value.city) == null ? void 0 : B.name) + " " + h(p.value.address) + " ", 1),
              g("bdi", null, h(p.value.postalCode), 1)
            ])) : D("", !0),
            g("p", null, [
              G(h(e.t("واحد پول", "Currency")) + " · " + h(((W = u.value) == null ? void 0 : W.title) || (e.record.currencyId ? "—" : e.t("ریال", "IRR"))) + " ", 1),
              e.record.rate != null ? (f(), y("span", Aw, " · " + h(e.t("نرخ", "Rate")) + " " + h(a(e.record.rate)), 1)) : D("", !0)
            ])
          ]),
          g("table", null, [
            g("thead", null, [
              g("tr", null, [
                g("th", null, h(e.t("شرح کالا", "Item")), 1),
                (f(!0), y(J, null, ve(k.value, ([pe, Y, K]) => (f(), y("th", { key: pe }, h(e.t(Y, K)), 1))), 128))
              ])
            ]),
            g("tbody", null, [
              (f(!0), y(J, null, ve(e.record.items, (pe, Y) => {
                var K;
                return f(), y("tr", { key: Y }, [
                  g("th", Tw, [
                    G(h(a(Y + 1)) + " · " + h(pe.itemTitle || ((K = r.value[pe.itemId]) == null ? void 0 : K.title) || e.t("بدون عنوان", "Untitled")) + " ", 1),
                    C(pe) ? (f(), y("small", Vw, h(C(pe)), 1)) : D("", !0),
                    pe.secondaryQuantity != null ? (f(), y("small", Rw, h(e.t("تعداد دوم", "Secondary quantity")) + " " + h(a(pe.secondaryQuantity)), 1)) : D("", !0)
                  ]),
                  (f(!0), y(J, null, ve(k.value, ([ee, j, P]) => (f(), y("td", {
                    key: ee,
                    "data-label": e.t(j, P)
                  }, h(a(pe[ee])), 9, qw))), 128))
                ]);
              }), 128))
            ])
          ]),
          (ie = e.record.items) != null && ie.length ? D("", !0) : (f(), y("p", Mw, h(e.t("قلمی در سند ثبت نشده است.", "No lines recorded.")), 1)),
          g("div", Dw, [
            g("div", Nw, [
              g("strong", null, h(e.t("تعداد اقلام", "Lines")) + " · " + h(a(((ue = e.record.items) == null ? void 0 : ue.length) || 0)), 1),
              e.record.description ? (f(), y("p", Lw, h(e.record.description), 1)) : D("", !0),
              e.record.notes && e.record.notes !== e.record.description ? (f(), y("p", Fw, h(e.record.notes), 1)) : D("", !0)
            ]),
            g("dl", null, [
              (f(!0), y(J, null, ve($.value, ([pe, Y, K]) => (f(), y("div", { key: pe }, [
                g("dt", null, h(e.t(Y, K)), 1),
                g("dd", null, h(a(e.record[pe])), 1)
              ]))), 128))
            ])
          ]),
          g("div", Uw, [
            G(h(e.t("امضای فروشنده", "Seller signature")) + " ", 1),
            g("span", null, h(e.t("امضای خریدار", "Buyer signature")), 1)
          ])
        ], 64))
      ]);
    };
  }
}, jw = { key: 0 }, zw = { key: 1 }, Hw = {
  key: 0,
  class: "record-group"
}, Ww = { key: 2 }, Kw = { key: 3 }, ss = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, n) => {
      const l = pd("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (f(), y("span", jw, h("—"))) : Array.isArray(e.value) ? (f(), y("ol", zw, [
        (f(!0), y(J, null, ve(e.value, (a, i) => (f(), y("li", { key: i }, [
          a && typeof a == "object" ? (f(), y("details", Hw, [
            g("summary", null, h(a.title || a.name || a.subject || a.number || e.t("ردیف", "Row") + " " + (i + 1)), 1),
            F(l, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])) : (f(), _(l, {
            key: 1,
            value: a,
            t: e.t
          }, null, 8, ["value", "t"]))
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (f(), y("dl", Ww, [
        (f(!0), y(J, null, ve(e.value, (a, i) => (f(), y(J, { key: i }, [
          g("dt", null, h(S(_t)(i, e.t)), 1),
          g("dd", null, [
            F(l, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])
        ], 64))), 128))
      ])) : (f(), y("bdi", Kw, h(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, _w = { class: "record-details" }, Gw = ["open"], Jw = {
  __name: "RecordDetails",
  props: ["record", "module", "t", "types"],
  setup(e) {
    const t = e, n = U(() => {
      const l = [{ name: t.t("مشخصات", "Details"), fields: {} }, { name: t.t("اطلاعات تماس", "Contact information"), fields: {} }, { name: t.t("مبالغ و شرایط", "Amounts and terms"), fields: {} }, { name: t.t("سوابق و شناسه‌ها", "History and identifiers"), fields: {} }];
      for (const [a, i] of Object.entries(t.record)) {
        if (t.module === "customer" && ["phones", "addresses"].includes(a)) continue;
        if (a === "customerType" && [1, 2].includes(Number(i))) {
          l[0].fields[a] = Number(i) === 1 ? t.t("حقیقی", "Individual") : t.t("حقوقی", "Company");
          continue;
        }
        if (a === "typeId" && t.types[i]) {
          l[0].fields.referralType = t.types[i];
          continue;
        }
        const o = /^(id|tenantId)$|Id$|At(Utc)?$|revision/.test(a) ? 3 : /email|phone|address|postal/i.test(a) ? 1 : /amount|limit|price|minimum|maximum|discount|percent|reward|fee|commission|remainder|credit/i.test(a) ? 2 : 0;
        l[o].fields[a] = i;
      }
      return l.filter((a) => Object.keys(a.fields).length);
    });
    return (l, a) => (f(), y("div", _w, [
      (f(!0), y(J, null, ve(n.value, (i) => (f(), y("details", {
        class: "record-group",
        key: i.name,
        open: i === n.value[0]
      }, [
        g("summary", null, h(i.name), 1),
        F(ss, {
          value: i.fields,
          t: e.t
        }, null, 8, ["value", "t"])
      ], 8, Gw))), 128))
    ]));
  }
};
function gn(e, t = !0) {
  const n = document.documentElement.lang === "fa", l = document.activeElement, a = document.createElement("div");
  return document.body.append(a), new Promise((i) => {
    let o = !1;
    function s(r) {
      o || (o = !0, window.removeEventListener("hashchange", u), d.unmount(), a.remove(), l instanceof HTMLElement && l.focus(), i(r));
    }
    const u = () => s(!1), d = il({ render: () => we(dn, {
      title: t ? n ? "تأیید حذف" : "Confirm deletion" : n ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": u,
      class: "confirm-action"
    }, () => [we("p", { dir: "auto" }, e), we("div", { class: "confirm-buttons" }, [
      we(st, { variant: "outline", onClick: u }, () => n ? "انصراف" : "Cancel"),
      we(st, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => s(!0) }, () => n ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", u), d.mount(a);
  });
}
const Yw = {
  key: 0,
  role: "alert"
}, Xw = {
  key: 1,
  class: "queued-files"
}, Zw = ["disabled", "aria-label", "onClick"], Qw = { class: "write-bar" }, eC = ["disabled", "aria-label"], tC = ["maxlength", "disabled", "aria-label", "placeholder"], nC = ["disabled"], lC = ["disabled", "aria-label"], aC = {
  __name: "MessageComposer",
  props: /* @__PURE__ */ mt({ busy: Boolean, t: { type: Function, default: (e) => e }, maxFiles: { type: Number, default: 5 }, maxMB: { type: Number, default: 8 }, maxLength: { type: Number, default: 2e3 }, tall: Boolean }, {
    modelValue: { default: "" },
    modelModifiers: {},
    files: { default: () => [] },
    filesModifiers: {}
  }),
  emits: /* @__PURE__ */ mt(["send"], ["update:modelValue", "update:files"]),
  setup(e, { emit: t }) {
    const n = e, l = bt(e, "modelValue"), a = bt(e, "files"), i = t, o = A(), s = A("");
    function u() {
      const d = [...a.value || [], ...o.value.files];
      if (o.value.value = "", s.value = "", d.length > n.maxFiles || d.some((r) => !r.size || r.size > n.maxMB * 1048576)) {
        s.value = n.t(`تا ${n.maxFiles.toLocaleString("fa")} فایل غیرخالی، هرکدام تا ${n.maxMB.toLocaleString("fa")} مگابایت.`, `Up to ${n.maxFiles} files, ${n.maxMB} MiB each.`);
        return;
      }
      a.value = d;
    }
    return (d, r) => {
      var c;
      return f(), y("form", {
        class: rt(["composer", { tall: e.tall }]),
        onSubmit: r[3] || (r[3] = Ue((v) => i("send"), ["prevent"]))
      }, [
        s.value ? (f(), y("p", Yw, h(s.value), 1)) : D("", !0),
        (c = a.value) != null && c.length ? (f(), y("div", Xw, [
          (f(!0), y(J, null, ve(a.value, (v, m) => (f(), y("button", {
            type: "button",
            disabled: e.busy,
            key: m,
            "aria-label": e.t("حذف ", "Remove ") + v.name,
            onClick: (p) => {
              a.value = a.value.filter((b, w) => m !== w), s.value = "";
            }
          }, [
            g("bdi", null, h(v.name), 1),
            F(Le, {
              name: "x",
              size: 15
            })
          ], 8, Zw))), 128))
        ])) : D("", !0),
        g("div", Qw, [
          g("button", {
            class: "send-message",
            disabled: e.busy || !l.value.trim(),
            "aria-label": e.t("ارسال", "Send")
          }, [
            F(Le, { name: "send" })
          ], 8, eC),
          xe(g("textarea", {
            "onUpdate:modelValue": r[0] || (r[0] = (v) => l.value = v),
            dir: "auto",
            rows: "1",
            maxlength: e.maxLength,
            required: "",
            disabled: e.busy,
            "aria-label": e.t("متن پیام", "Message"),
            placeholder: e.t("پیام بنویسید…", "Write a message…"),
            onKeydown: r[1] || (r[1] = xt(Ue((v) => !e.busy && l.value.trim() && i("send"), ["ctrl", "prevent"]), ["enter"]))
          }, null, 40, tC), [
            [Ze, l.value]
          ]),
          g("input", {
            hidden: "",
            ref_key: "input",
            ref: o,
            disabled: e.busy,
            type: "file",
            multiple: "",
            onChange: u
          }, null, 40, nC),
          g("button", {
            type: "button",
            disabled: e.busy,
            "aria-label": e.t("افزودن پیوست", "Attach files"),
            onClick: r[2] || (r[2] = (v) => o.value.click())
          }, [
            F(Le, { name: "paperclip" })
          ], 8, lC)
        ])
      ], 34);
    };
  }
}, iC = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [l, a] of t)
    n[l] = a;
  return n;
}, oC = {
  key: 0,
  role: "alert"
}, sC = ["disabled", "onClick", "aria-pressed"], rC = { class: "avatar" }, uC = ["title"], dC = ["disabled"], cC = { key: 0 }, fC = { key: 0 }, vC = { class: "chat-head" }, mC = ["aria-label", "disabled"], pC = { class: "avatar" }, hC = ["disabled", "aria-expanded"], gC = ["disabled"], yC = {
  key: 2,
  class: "ticket-routing"
}, bC = {
  key: 0,
  class: "delegate"
}, kC = { value: "" }, wC = ["value"], CC = ["disabled"], SC = ["disabled"], xC = ["disabled"], $C = ["value"], EC = ["value"], OC = ["disabled"], IC = { dir: "auto" }, PC = ["href"], AC = ["datetime"], TC = { key: 0 }, VC = ["value", "max", "aria-label"], RC = {
  key: 1,
  class: "resume-media"
}, qC = ["disabled"], MC = ["disabled"], DC = { key: 1 }, NC = {
  __name: "TicketInbox",
  props: ["base", "write", "t", "initial"],
  setup(e) {
    const t = e, n = A([]), l = A(), a = A(""), i = A(), o = A(""), s = A(!1), u = A(!1), d = A(!1), r = A(), c = A();
    let v;
    const m = A(), p = A();
    function b() {
      v = m.value, a.value = m.value.text, i.value = m.value.jobs.map((V) => V.file), m.value = void 0;
    }
    async function w() {
      s.value = !0;
      try {
        await mu(t.base, m.value), m.value = void 0;
      } catch (V) {
        L(V);
      } finally {
        s.value = !1;
      }
    }
    const k = document.documentElement.lang === "fa", $ = (V) => k && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[V] || V, x = (V) => new Date(V).toLocaleString(k ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), C = (V, E) => t.base + "/tickets/" + V + (E ? "?id=" + encodeURIComponent(E) : ""), L = (V) => o.value = V.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let R = 1, N, M = 0, B;
    Ce(() => t.initial, (V) => {
      n.value = [...(V == null ? void 0 : V.items) || []], R = 1, d.value = n.value.length < ((V == null ? void 0 : V.totalCount) || 0);
    }, { immediate: !0 });
    async function W() {
      if (!(!d.value || u.value)) {
        u.value = !0;
        try {
          const V = await nt(C("search") + "?preview=1&pageNumber=" + (R + 1) + "&pageSize=20"), E = new Set(n.value.map((I) => I.id));
          n.value.push(...V.items.filter((I) => !E.has(I.id))), d.value = ++R * 20 < V.totalCount;
        } catch (V) {
          L(V);
        } finally {
          u.value = !1;
        }
      }
    }
    async function ie(V, E = !1) {
      var Q, Ne, Me, $e, We, ce, Ke, he;
      if (!E && ((Q = l.value) == null ? void 0 : Q.ticket.id) === V.id || !E && (a.value || (Ne = i.value) != null && Ne.length) && !await gn(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const I = ++M;
      try {
        const le = await nt(C("find", V.id) + "&view=chat");
        if (I !== M) return;
        const fe = !E || (($e = (Me = l.value) == null ? void 0 : Me.messages) == null ? void 0 : $e.length) !== ((We = le.messages) == null ? void 0 : We.length);
        if (l.value = le, Object.assign(V, le.ticket, { lastText: (Ke = (ce = le.messages) == null ? void 0 : ce.at(-1)) == null ? void 0 : Ke.text }), V.unread = 0, !E && (ue.value = null, a.value = "", i.value = null, o.value = "", m.value = void 0, t.write)) {
          const q = await _k(V.id).catch(() => null);
          if (I !== M) return;
          q && !a.value && !((he = i.value) != null && he.length) && (m.value = q);
        }
        await ut(), fe && c.value && (c.value.scrollTop = c.value.scrollHeight);
      } catch (le) {
        I === M && L(le);
      }
    }
    const ue = A(null), pe = A([]), Y = A("");
    async function K() {
      var E;
      if (ue.value) {
        ue.value = null;
        return;
      }
      const V = l.value.ticket;
      ue.value = { category: V.category, priority: V.priority }, pe.value = [], Y.value = "";
      try {
        const I = await nt("/admin/api/ticket-assignees");
        ue.value && ((E = l.value) == null ? void 0 : E.ticket.id) === V.id && (pe.value = I.filter((Q) => Q.id !== V.assigneeId));
      } catch (I) {
        ue.value && L(I);
      }
    }
    const ee = { Technical: "فنی", Billing: "مالی", Training: "آموزش", Feature: "درخواست قابلیت", Other: "سایر" }, j = {
      assign: ["این تیکت به شما واگذار شود؟", "Assign this ticket to yourself?"],
      release: ["مسئول تیکت برداشته شود؟", "Release this ticket?"],
      triage: ["دسته و اولویت ذخیره شود؟", "Save category and priority?"],
      resolve: ["تیکت حل‌شده علامت بخورد؟", "Mark as resolved?"],
      close: ["تیکت بسته شود؟", "Close ticket?"],
      reopen: ["تیکت باز شود؟", "Reopen ticket?"]
    };
    async function P(V, E = "") {
      var Q, Ne, Me;
      if (s.value) return;
      const I = l.value.ticket.id;
      if (!(V !== "reply" && !await gn(E ? t.t("واگذاری تیکت به ", "Assign ticket to ") + ((Q = pe.value.find(($e) => $e.id === E)) == null ? void 0 : Q.label) + "؟" : t.t(...j[V])))) {
        s.value = !0, o.value = "";
        try {
          const $e = V === "triage" ? { id: I, ...ue.value } : { id: I };
          E && ($e.assigneeId = E);
          let We;
          V === "reply" && ($e.text = a.value.trim(), (Ne = i.value) != null && Ne.length && (We = await Gk(t.base, I, i.value, $e.text, (ce, Ke) => p.value = { n: ce, total: Ke }), $e.attachments = We.attachments)), await nt(C(V), "post", $e), ue.value = null, V === "reply" && (a.value = "", i.value = null, We ? await We.clear().catch(() => {
          }) : ((Me = v == null ? void 0 : v.jobs[0]) == null ? void 0 : Me.params.id) === I && await mu(t.base, v).catch(() => {
          }), v = void 0), await ie(n.value.find((ce) => ce.id === I), !0);
        } catch ($e) {
          L($e);
        } finally {
          s.value = !1, p.value = void 0;
        }
      }
    }
    return Qe(() => {
      N = new IntersectionObserver((V) => {
        V[0].isIntersecting && W();
      }), N.observe(r.value), B = setInterval(() => {
        var E;
        const V = n.value.find((I) => {
          var Q;
          return I.id === ((Q = l.value) == null ? void 0 : Q.ticket.id);
        });
        (E = c.value) != null && E.getClientRects().length && V && !s.value && !document.hidden && ie(V, !0);
      }, 3e4);
    }), $t(() => {
      M++, N.disconnect(), clearInterval(B);
    }), (V, E) => (f(), y(J, null, [
      o.value ? (f(), y("p", oC, h(o.value), 1)) : D("", !0),
      g("div", {
        class: rt(["inbox", { reading: l.value }])
      }, [
        g("aside", null, [
          (f(!0), y(J, null, ve(n.value, (I) => {
            var Q;
            return f(), y("button", {
              type: "button",
              key: I.id,
              disabled: s.value,
              onClick: (Ne) => ie(I),
              "aria-pressed": ((Q = l.value) == null ? void 0 : Q.ticket.id) === I.id
            }, [
              g("span", rC, h((I.ownerName || "؟").slice(0, 1)), 1),
              g("span", null, [
                g("b", null, h(I.ownerName || I.subject), 1),
                g("small", null, h(I.lastText || I.subject), 1)
              ]),
              g("span", {
                class: rt(["priority", I.priority])
              }, [
                G(h($(I.priority)), 1),
                I.unread ? (f(), y("i", {
                  key: 0,
                  title: e.t("خوانده نشده", "Unread")
                }, " · " + h(I.unread.toLocaleString(e.t("fa", "en"))), 9, uC)) : D("", !0)
              ], 2)
            ], 8, sC);
          }), 128)),
          g("div", {
            ref_key: "sentinel",
            ref: r
          }, [
            d.value ? (f(), y("button", {
              key: 0,
              disabled: u.value,
              onClick: W
            }, h(e.t("بیشتر", "More")), 9, dC)) : D("", !0)
          ], 512),
          n.value.length ? D("", !0) : (f(), y("p", cC, h(e.t("تیکتی ثبت نشده است.", "No tickets yet.")), 1))
        ]),
        l.value ? (f(), y("section", fC, [
          g("div", vC, [
            g("button", {
              class: "to-chats",
              "aria-label": e.t("فهرست", "List"),
              disabled: s.value,
              onClick: E[0] || (E[0] = (I) => {
                l.value = null, wt(M) ? M.value++ : M++;
              })
            }, [
              F(Le, { name: "chevron-left" })
            ], 8, mC),
            g("span", pC, h((l.value.ticket.ownerName || "؟").slice(0, 1)), 1),
            g("strong", null, [
              G(h(l.value.ticket.ownerName), 1),
              g("small", null, h(l.value.ticket.subject), 1)
            ]),
            g("span", {
              class: rt(["priority", l.value.ticket.priority])
            }, h($(l.value.ticket.priority)), 3),
            e.write && l.value.ticket.status !== "Closed" ? (f(), y("button", {
              key: 0,
              disabled: s.value,
              "data-routing": "",
              "aria-expanded": !!ue.value,
              onClick: K
            }, h(l.value.ticket.assigneeName || e.t("مدیریت تیکت", "Manage ticket")), 9, hC)) : D("", !0),
            e.write ? (f(), y("button", {
              key: 1,
              disabled: s.value,
              onClick: E[1] || (E[1] = (I) => P(["Closed", "Resolved"].includes(l.value.ticket.status) ? "reopen" : "close"))
            }, h(["Closed", "Resolved"].includes(l.value.ticket.status) ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, gC)) : D("", !0),
            ue.value && e.write ? (f(), y("div", yC, [
              pe.value.length ? (f(), y("div", bC, [
                g("label", null, [
                  G(h(e.t("مسئول جدید", "New assignee")), 1),
                  F(dt, null, {
                    default: H(() => [
                      xe(g("select", {
                        "onUpdate:modelValue": E[2] || (E[2] = (I) => Y.value = I),
                        name: "assigneeId"
                      }, [
                        g("option", kC, h(e.t("انتخاب همکار", "Select staff")), 1),
                        (f(!0), y(J, null, ve(pe.value, (I) => (f(), y("option", {
                          key: I.id,
                          value: I.id
                        }, h(I.label), 9, wC))), 128))
                      ], 512), [
                        [pt, Y.value]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                g("button", {
                  "data-delegate": "",
                  disabled: s.value || !Y.value || Y.value === l.value.ticket.assigneeId,
                  onClick: E[3] || (E[3] = (I) => P("assign", Y.value))
                }, h(e.t("واگذاری", "Assign")), 9, CC)
              ])) : D("", !0),
              l.value.ticket.status !== "Resolved" ? (f(), y("button", {
                key: 1,
                disabled: s.value,
                "data-resolve": "",
                onClick: E[4] || (E[4] = (I) => P("resolve"))
              }, h(e.t("حل شد", "Resolve")), 9, SC)) : D("", !0),
              g("button", {
                disabled: s.value,
                "data-assign": "",
                onClick: E[5] || (E[5] = (I) => P(l.value.ticket.assigneeId ? "release" : "assign"))
              }, h(l.value.ticket.assigneeId ? e.t("حذف مسئول", "Release") : e.t("واگذاری به من", "Assign to me")), 9, xC),
              g("label", null, [
                G(h(e.t("دسته", "Category")), 1),
                F(dt, null, {
                  default: H(() => [
                    xe(g("select", {
                      name: "category",
                      "onUpdate:modelValue": E[6] || (E[6] = (I) => ue.value.category = I)
                    }, [
                      (f(), y(J, null, ve(ee, (I, Q) => g("option", { value: Q }, h(e.t(I, Q)), 9, $C)), 64))
                    ], 512), [
                      [pt, ue.value.category]
                    ])
                  ]),
                  _: 1
                })
              ]),
              g("label", null, [
                G(h(e.t("اولویت", "Priority")), 1),
                F(dt, null, {
                  default: H(() => [
                    xe(g("select", {
                      name: "priority",
                      "onUpdate:modelValue": E[7] || (E[7] = (I) => ue.value.priority = I)
                    }, [
                      (f(), y(J, null, ve(["Low", "Normal", "High", "Urgent"], (I) => g("option", { value: I }, h($(I)), 9, EC)), 64))
                    ], 512), [
                      [pt, ue.value.priority]
                    ])
                  ]),
                  _: 1
                })
              ]),
              g("button", {
                disabled: s.value,
                "data-triage": "",
                onClick: E[8] || (E[8] = (I) => P("triage"))
              }, h(e.t("ذخیره", "Save")), 9, OC)
            ])) : D("", !0)
          ]),
          g("div", {
            ref_key: "history",
            ref: c,
            class: "history",
            role: "log"
          }, [
            (f(!0), y(J, null, ve(l.value.messages, (I) => (f(), y("article", {
              key: I.id,
              class: rt({ out: I.author === "Support", note: I.isInternal })
            }, [
              g("b", null, h(I.authorName) + " " + h(I.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
              g("p", IC, h(I.text), 1),
              (f(!0), y(J, null, ve(S(Yc)(I), (Q, Ne) => (f(), y("a", {
                key: Q,
                href: C("download", l.value.ticket.id) + "&file=" + encodeURIComponent(Q.slice(6)),
                download: ""
              }, h(e.t("دریافت پیوست", "Download")) + " " + h((Ne + 1).toLocaleString(e.t("fa", "en"))), 9, PC))), 128)),
              g("time", {
                datetime: I.postedAtUtc
              }, [
                G(h(x(I.postedAtUtc)), 1),
                I.author === "Support" && !I.isInternal ? (f(), y("span", TC, " · " + h(I.read ? e.t("خوانده شد", "Read") : e.t("ارسال شد", "Sent")), 1)) : D("", !0)
              ], 8, AC)
            ], 2))), 128))
          ], 512),
          p.value ? (f(), y("progress", {
            key: 0,
            value: p.value.n,
            max: p.value.total,
            "aria-label": e.t("ارسال پیوست", "Attachment upload")
          }, null, 8, VC)) : D("", !0),
          m.value ? (f(), y("div", RC, [
            g("span", null, h(e.t("پیش‌نویس ارسال‌نشده", "Unsent draft")) + " · " + h(m.value.jobs.length.toLocaleString(e.t("fa", "en"))) + " " + h(e.t("پیوست", "files")), 1),
            g("button", {
              disabled: s.value,
              onClick: b
            }, h(e.t("بازیابی پیش‌نویس", "Restore draft")), 9, qC),
            g("button", {
              disabled: s.value,
              onClick: w
            }, h(e.t("حذف پیش‌نویس", "Discard draft")), 9, MC)
          ])) : e.write && l.value.ticket.status !== "Closed" ? (f(), _(aC, {
            key: 2,
            modelValue: a.value,
            "onUpdate:modelValue": E[9] || (E[9] = (I) => a.value = I),
            files: i.value,
            "onUpdate:files": E[10] || (E[10] = (I) => i.value = I),
            busy: s.value,
            t: e.t,
            onSend: E[11] || (E[11] = (I) => P("reply"))
          }, null, 8, ["modelValue", "files", "busy", "t"])) : D("", !0)
        ])) : (f(), y("p", DC, h(e.t("یک گفتگو را انتخاب کنید.", "Select a conversation.")), 1))
      ], 2)
    ], 64));
  }
}, LC = /* @__PURE__ */ iC(NC, [["__scopeId", "data-v-4c279c77"]]), FC = ["title", "aria-label"], zt = {
  __name: "RowAction",
  props: { label: String, icon: String, tone: { default: "info" } },
  setup(e) {
    return (t, n) => (f(), y("button", {
      type: "button",
      class: rt(["row-action", e.icon === "pencil" ? "warning" : e.tone]),
      title: e.label,
      "aria-label": e.label
    }, [
      F(Le, {
        name: e.icon,
        size: 17
      }, null, 8, ["name"])
    ], 10, FC));
  }
}, UC = { class: "ck-choice" }, BC = ["value"], jC = ["aria-checked", "indeterminate", "role"], Hn = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ mt({
    kind: { default: "checkbox" },
    option: [String, Number],
    mixed: Boolean
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = bt(e, "modelValue");
    return (n, l) => (f(), y("label", UC, [
      e.kind === "radio" ? xe((f(), y("input", He({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": l[0] || (l[0] = (a) => t.value = a),
        value: e.option
      }, n.$attrs), null, 16, BC)), [
        [Wd, t.value]
      ]) : xe((f(), y("input", He({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": l[1] || (l[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, n.$attrs), null, 16, jC)), [
        [pi, t.value]
      ]),
      Se(n.$slots, "default")
    ]));
  }
}), jl = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: "info" }, duration: { type: Number, default: 0 } },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const n = e, l = t, a = A(!1), i = A(!1);
    let o;
    function s() {
      clearTimeout(o), a.value = i.value = !1, l("dismiss");
    }
    return Ce(() => [n.message, n.duration, n.tone, a.value, i.value], () => {
      clearTimeout(o), n.message && n.duration > 0 && !a.value && !i.value && (o = setTimeout(s, n.duration));
    }, { immediate: !0 }), Jt(() => clearTimeout(o)), (u, d) => e.message ? (f(), _(S(kl), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: s,
      onMouseenter: d[0] || (d[0] = (r) => a.value = !0),
      onMouseleave: d[1] || (d[1] = (r) => a.value = !1),
      onFocusin: d[2] || (d[2] = (r) => i.value = !0),
      onFocusout: d[3] || (d[3] = (r) => i.value = !1),
      onKeydown: xt(s, ["esc"])
    }, {
      default: H(() => [
        G(h(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : D("", !0);
  }
};
async function rs(e, t) {
  const n = [];
  for (let l = 1; ; l++) {
    const a = await fetch("/v1/api/" + e + "/Paged?pageSize=100&pageNumber=" + l, { headers: { "X-Carvanak": "1" }, signal: t });
    if (!a.ok) throw Error();
    const i = await a.json();
    if (n.push(...i.items), n.length >= i.totalCount || !i.items.length) return n;
  }
}
function pu(e) {
  var t;
  return { value: e.id, label: [e.name, (t = e.country) == null ? void 0 : t.name].filter(Boolean).join(" · ") };
}
const zC = { class: "contacts" }, HC = { class: "op-actions" }, WC = { class: "place-actions" }, KC = { class: "op-fields" }, _C = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const n = t, l = A(""), a = A(null), i = A([]), o = A(!1), s = A(""), u = A(""), d = U(() => l.value === "Phone"), r = U(() => d.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), c = U(() => d.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), v = U(() => c.value.map((w) => ({ key: w, label: _t(w, e.t), width: w === "address" ? 280 : 155, format: (k) => typeof k == "boolean" ? k ? e.t("بله", "Yes") : e.t("خیر", "No") : k })));
    function m(w) {
      l.value = w, a.value = null, s.value = u.value = "";
    }
    async function p(w = {}) {
      var k, $;
      if (s.value = u.value = "", a.value = { ...w, cityId: (k = w.city) == null ? void 0 : k.id }, !d.value) {
        o.value = !0;
        try {
          i.value = (await rs("City")).map((x) => {
            var C, L, R;
            return { value: x.id, label: [x.name, (C = x.province) == null ? void 0 : C.name, (R = (L = x.province) == null ? void 0 : L.country) == null ? void 0 : R.name].filter(Boolean).join(" · ") };
          }), ($ = w.city) != null && $.id && !i.value.some((x) => x.value === w.city.id) && i.value.push({ value: w.city.id, label: w.city.name });
        } catch {
          s.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          o.value = !1;
        }
      }
    }
    async function b(w, k = !1) {
      if (!e.write || o.value || !w || k && !await gn(e.t("حذف شود؟ ", "Delete? ") + (w.number || w.title || w.address))) return;
      const $ = { customerId: e.customer.id };
      for (const x of c.value) $[x] = w[x];
      d.value || ($.cityId = w.cityId), o.value = !0;
      try {
        await nt("/v1/api/" + l.value + (w.id ? "/" + w.id : ""), k ? "delete" : w.id ? "put" : "post", k ? void 0 : $i($)), a.value = null, s.value = "", u.value = e.t("تغییر ثبت شد.", "Saved."), n("reload");
      } catch (x) {
        s.value = x.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        o.value = !1;
      }
    }
    return (w, k) => (f(), y("div", zC, [
      g("div", HC, [
        F(st, {
          disabled: o.value,
          variant: "outline",
          onClick: k[0] || (k[0] = ($) => m("Phone"))
        }, {
          default: H(() => {
            var $;
            return [
              G(h(e.t("تلفن‌ها", "Phones")) + " (" + h((($ = e.customer.phones) == null ? void 0 : $.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        F(st, {
          disabled: o.value,
          variant: "outline",
          onClick: k[1] || (k[1] = ($) => m("Address"))
        }, {
          default: H(() => {
            var $;
            return [
              G(h(e.t("نشانی‌ها", "Addresses")) + " (" + h((($ = e.customer.addresses) == null ? void 0 : $.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      a.value ? D("", !0) : (f(), _(jl, {
        key: 0,
        message: s.value,
        tone: "danger",
        onDismiss: k[2] || (k[2] = ($) => s.value = "")
      }, null, 8, ["message"])),
      F(jl, {
        message: u.value,
        tone: "success",
        duration: 5e3,
        onDismiss: k[3] || (k[3] = ($) => u.value = "")
      }, null, 8, ["message"]),
      l.value && (!a.value || d.value) ? (f(), _(wl, {
        key: l.value,
        title: r.value,
        columns: v.value,
        rows: (d.value ? e.customer.phones : e.customer.addresses) || [],
        "row-key": "id",
        "action-width": 178,
        features: { actions: e.write, filters: !0 },
        views: ["table", "cards"],
        locale: e.t("fa", "en")
      }, {
        toolbar: H(() => [
          e.write ? (f(), _(st, {
            key: 0,
            class: "add-action",
            disabled: o.value,
            onClick: k[4] || (k[4] = ($) => p())
          }, {
            default: H(() => [
              G(h(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : D("", !0)
        ]),
        actions: H(({ row: $ }) => [
          g("div", WC, [
            F(zt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: o.value,
              onClick: (x) => p($)
            }, null, 8, ["label", "disabled", "onClick"]),
            F(zt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: o.value,
              onClick: (x) => b($, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : D("", !0),
      a.value ? (f(), _(Oa(d.value ? dn : "div"), He({ key: 2 }, d.value ? { modelValue: !0, title: r.value } : {}, {
        "onUpdate:modelValue": k[18] || (k[18] = ($) => {
          a.value = null, s.value = "";
        })
      }), {
        default: H(() => [
          g("form", {
            onSubmit: k[17] || (k[17] = Ue(($) => b(a.value), ["prevent"]))
          }, [
            s.value ? (f(), _(S(kl), {
              key: 0,
              tone: "danger"
            }, {
              default: H(() => [
                G(h(s.value), 1)
              ]),
              _: 1
            })) : D("", !0),
            g("div", KC, [
              d.value ? (f(), y(J, { key: 0 }, [
                F(ht, {
                  modelValue: a.value.number,
                  "onUpdate:modelValue": k[5] || (k[5] = ($) => a.value.number = $),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                F(ht, {
                  modelValue: a.value.type,
                  "onUpdate:modelValue": k[6] || (k[6] = ($) => a.value.type = $),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                F(Hn, {
                  modelValue: a.value.isPrimary,
                  "onUpdate:modelValue": k[7] || (k[7] = ($) => a.value.isPrimary = $)
                }, {
                  default: H(() => [
                    G(h(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (f(), y(J, { key: 1 }, [
                F(ht, {
                  modelValue: a.value.title,
                  "onUpdate:modelValue": k[8] || (k[8] = ($) => a.value.title = $),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                F(jn, {
                  modelValue: a.value.cityId,
                  "onUpdate:modelValue": k[9] || (k[9] = ($) => a.value.cityId = $),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: o.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                F(ht, {
                  modelValue: a.value.address,
                  "onUpdate:modelValue": k[10] || (k[10] = ($) => a.value.address = $),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                F(ht, {
                  modelValue: a.value.postalCode,
                  "onUpdate:modelValue": k[11] || (k[11] = ($) => a.value.postalCode = $),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                F(ht, {
                  modelValue: a.value.latitude,
                  "onUpdate:modelValue": k[12] || (k[12] = ($) => a.value.latitude = $),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                F(ht, {
                  modelValue: a.value.longitude,
                  "onUpdate:modelValue": k[13] || (k[13] = ($) => a.value.longitude = $),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                F(Hn, {
                  modelValue: a.value.isMain,
                  "onUpdate:modelValue": k[14] || (k[14] = ($) => a.value.isMain = $)
                }, {
                  default: H(() => [
                    G(h(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              F(ht, {
                modelValue: a.value.description,
                "onUpdate:modelValue": k[15] || (k[15] = ($) => a.value.description = $),
                maxlength: "512",
                multiline: "",
                label: e.t("توضیح", "Description")
              }, null, 8, ["modelValue", "label"])
            ]),
            F(st, {
              type: "submit",
              busy: o.value
            }, {
              default: H(() => [
                G(h(e.t("ذخیره", "Save")), 1)
              ]),
              _: 1
            }, 8, ["busy"]),
            F(st, {
              variant: "outline",
              disabled: o.value,
              onClick: k[16] || (k[16] = ($) => {
                a.value = null, s.value = "";
              })
            }, {
              default: H(() => [
                G(h(e.t("انصراف", "Cancel")), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 32)
        ]),
        _: 1
      }, 16)) : D("", !0)
    ]));
  }
}, GC = ["multiple", "accept", "disabled"], JC = ["disabled"], YC = {
  key: 0,
  class: "queued-files"
}, XC = ["disabled", "onClick", "aria-label"], ZC = ["aria-label", "disabled"], QC = {
  key: 2,
  role: "alert"
}, Gs = {
  __name: "DropFile",
  props: /* @__PURE__ */ mt({ label: String, accept: String, disabled: Boolean, limit: Number, max: { type: Number, default: 1 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = bt(e, "modelValue"), l = A(), a = A(!1), i = A(""), o = document.documentElement.lang === "fa";
    function s(u) {
      if (i.value = "", t.max === 1 && (n.value = null), !(u != null && u.length)) return;
      if (t.max > 1) {
        const r = [...n.value || [], ...u];
        r.length > t.max ? i.value = o ? "حداکثر " + t.max.toLocaleString("fa") + " فایل" : "Up to " + t.max + " files" : r.some((c) => !c.size || c.size > (t.limit || (c.type.startsWith("image/") ? 12 : 64) * 1048576)) ? i.value = o ? "اندازهٔ فایل نامعتبر است." : "Invalid file size." : n.value = r, l.value.value = "";
        return;
      }
      const d = u[0];
      u.length !== 1 ? i.value = o ? "هر بار یک فایل انتخاب کنید." : "Choose one file." : t.accept && !t.accept.split(",").some((r) => r.startsWith(".") ? d.name.toLowerCase().endsWith(r) : r === d.type) ? i.value = o ? "نوع فایل مجاز نیست." : "Unsupported type." : d.size > (t.limit || (d.type.startsWith("image/") ? 12 : 64) * 1048576) ? i.value = o ? "حجم فایل بیش از حد مجاز است." : "File too large." : n.value = d, l.value.value = "";
    }
    return (u, d) => {
      var r;
      return f(), y("div", {
        class: rt(["drop-file", { over: a.value }]),
        onDragover: d[3] || (d[3] = Ue((c) => a.value = !e.disabled, ["prevent"])),
        onDragleave: d[4] || (d[4] = (c) => a.value = !1),
        onDrop: d[5] || (d[5] = Ue((c) => {
          a.value = !1, e.disabled || s(c.dataTransfer.files);
        }, ["prevent"]))
      }, [
        g("input", {
          hidden: "",
          ref_key: "input",
          ref: l,
          type: "file",
          multiple: e.max > 1,
          accept: e.accept,
          disabled: e.disabled,
          onChange: d[0] || (d[0] = (c) => s(c.target.files))
        }, null, 40, GC),
        g("button", {
          type: "button",
          class: "drop-target",
          disabled: e.disabled,
          onClick: d[1] || (d[1] = (c) => l.value.click())
        }, [
          d[6] || (d[6] = Fd('<svg aria-hidden="true" width="82" height="58" viewBox="0 0 96 66" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><ellipse cx="48" cy="56" rx="40" ry="6" fill="currentColor" opacity=".09" stroke="none"></ellipse><path d="M17 49V16q0-4 4-4h18l7 7h27q5 0 5 5v25" opacity=".6"></path><path d="M20 53l-5-23q-1-4 4-4h58q5 0 4 4l-5 23Z" fill="currentColor" fill-opacity=".08"></path><circle cx="48" cy="36" r="15" fill="var(--bg)"></circle><path d="M48 44V29m-7 7 7-7 7 7M7 14h8m-4-4v8m70-8h8m-4-4v8"></path></svg>', 1)),
          g("span", null, [
            g("strong", null, h(e.max === 1 && n.value ? n.value.name : e.label), 1),
            g("small", null, h(e.max === 1 && n.value ? Math.ceil(n.value.size / 1024).toLocaleString(o ? "fa" : "en") + " KiB" : o ? "فایل را اینجا رها کنید یا برای انتخاب کلیک کنید" : "Drop a file or click to browse"), 1)
          ])
        ], 8, JC),
        e.max > 1 && ((r = n.value) != null && r.length) ? (f(), y("div", YC, [
          (f(!0), y(J, null, ve(n.value, (c, v) => (f(), y("button", {
            key: v,
            type: "button",
            disabled: e.disabled,
            onClick: (m) => n.value = n.value.filter((p, b) => b !== v),
            "aria-label": (o ? "حذف " : "Remove ") + c.name
          }, [
            g("bdi", null, h(c.name), 1),
            F(Le, { name: "trash" })
          ], 8, XC))), 128))
        ])) : D("", !0),
        e.max === 1 && n.value ? (f(), y("button", {
          key: 1,
          type: "button",
          class: "row-action danger",
          "aria-label": o ? "برداشتن فایل" : "Remove file",
          disabled: e.disabled,
          onClick: d[2] || (d[2] = (c) => n.value = null)
        }, [
          F(Le, { name: "trash" })
        ], 8, ZC)) : D("", !0),
        i.value ? (f(), y("small", QC, h(i.value), 1)) : D("", !0)
      ], 34);
    };
  }
}, eS = { class: "operation-date" }, tS = ["aria-label", "value", "disabled", "required"], nS = ["name", "value"], lS = {
  __name: "OperationDate",
  props: /* @__PURE__ */ mt([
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
    const t = e, n = bt(e, "modelValue"), l = A(""), a = A("");
    Ce(
      n,
      (o) => {
        if (!o || !t.withTime) {
          l.value = o || "", a.value = "";
          return;
        }
        const s = new Date(o);
        if (!Number.isFinite(s.getTime())) return;
        const u = new Date(
          s.getTime() - s.getTimezoneOffset() * 6e4
        ).toISOString();
        l.value = u.slice(0, 10), a.value = u.slice(11, 16);
      },
      { immediate: !0 }
    );
    function i(o, s) {
      l.value = o, a.value = o ? s : "", n.value = t.withTime && o ? (/* @__PURE__ */ new Date(o + "T" + (s || "00:00"))).toISOString() : o;
    }
    return (o, s) => (f(), y("div", eS, [
      F(Ei, {
        label: e.label,
        calendar: e.calendar,
        required: e.required,
        "model-value": l.value,
        "onUpdate:modelValue": s[0] || (s[0] = (u) => i(u, a.value))
      }, null, 8, ["label", "calendar", "required", "model-value"]),
      e.withTime ? (f(), y("input", {
        key: 0,
        type: "time",
        "aria-label": e.label,
        value: a.value,
        disabled: !l.value,
        required: !!l.value,
        onChange: s[1] || (s[1] = (u) => i(l.value, u.target.value))
      }, null, 40, tS)) : D("", !0),
      g("input", {
        type: "hidden",
        name: e.field,
        value: n.value
      }, null, 8, nS)
    ]));
  }
}, aS = ["data-array"], iS = ["checked", "onChange"], oS = ["disabled", "onClick"], sS = ["disabled"], rS = {
  key: 1,
  class: "wide"
}, uS = {
  key: 1,
  class: "op-fields"
}, dS = { key: 6 }, cS = {
  key: 0,
  "aria-hidden": "true",
  class: "required-mark"
}, fS = ["name", "required"], vS = ["value"], mS = ["name", "required"], pS = { value: !0 }, hS = { value: !1 }, gS = ["name", "minlength", "maxlength", "required"], yS = ["name", "type", "step", "min", "max", "required", "maxlength", "minlength", "inputmode", "dir"], Wa = {
  __name: "OpField",
  props: /* @__PURE__ */ mt(["doc", "schema", "field", "t", "required", "path", "customer"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var d, r;
    const t = e, n = new Set((r = (d = document.querySelector("#app")) == null ? void 0 : d.dataset.pages) == null ? void 0 : r.split(/\s+/)), l = U(() => {
      var b;
      if (i.value.type !== "string") return;
      const c = (b = t.path.match(/^\/v1\/api\/(Address|Phone|Price|RealCustomer|LegalCustomer|Order|Payment|Invoice|Item|Customer|Stock|SaleType|Unit|Currency|Country|City|Province|CustomerCategory)\/\{id\}/)) == null ? void 0 : b[1], v = t.path.startsWith("/referrer") || t.path.startsWith("/attributions"), m = t.field === "categoryId" && /\/(RealCustomer|LegalCustomer)/.test(t.path) ? "CustomerCategory" : v && (t.field === "typeId" || t.field === "id" && t.path.startsWith("/referrer-types/")) ? "referrer-types" : v && (t.field === "referrerId" || t.field === "id" && t.path.startsWith("/referrers/")) ? "referrers" : t.field === "id" ? c : { addressId: "Address", phoneId: "Phone", priceId: "Price", purchaseId: "Invoice", quotationId: "Order", orderId: "Order", invoiceId: "Invoice", paymentId: "Payment", customerId: "Customer", itemId: "Item", unitId: "Unit", primaryUnitId: "Unit", secondaryUnitId: "Unit", stockId: "Stock", currencyId: "Currency", saleTypeId: "SaleType", customerCategoryId: "CustomerCategory", provinceId: "Province", cityId: "City", countryId: "Country" }[t.field], p = { Address: "customers", Phone: "customers", RealCustomer: "customers", LegalCustomer: "customers", referrers: "referrals", "referrer-types": "referrals", Order: "orders", Invoice: "invoices", Payment: "payments", Customer: "customers", CustomerCategory: "customers", Province: "provinces", City: "cities", Country: "locations" }[m] || "inventory";
      return n.has(p) ? m : void 0;
    }), a = bt(e, "modelValue"), i = U(() => ls(t.doc, t.schema) || {}), o = U(
      () => i.value.enum || {
        market: t.path.startsWith("/v1/api/SaleType") ? [1, 2] : null,
        kind: ["percent", "fixed"],
        priority: ["Low", "Normal", "High", "Urgent"],
        category: t.path.startsWith("/tickets/") ? ["Technical", "Billing", "Training", "Feature", "Other"] : null,
        status: t.path.startsWith("/tickets/") ? ["Open", "AwaitingSupport", "AwaitingCustomer", "Resolved", "Closed"] : t.path.startsWith("/v1/api/Order/") ? [1, 2, 3, 4, 5] : null
      }[t.field]
    ), s = {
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
    function u() {
      var c;
      a.value = [
        ...a.value || [],
        ((c = ls(t.doc, i.value.items)) == null ? void 0 : c.type) === "object" ? {} : ""
      ];
    }
    return (c, v) => {
      var p, b;
      const m = pd("OpField", !0);
      return i.value.type === "array" ? (f(), y("fieldset", {
        key: 0,
        "data-array": e.field,
        class: "wide"
      }, [
        g("legend", null, h(S(_t)(e.field, e.t)), 1),
        (p = i.value.items) != null && p.enum ? (f(!0), y(J, { key: 0 }, ve(i.value.items.enum, (w) => {
          var k;
          return f(), y("label", {
            key: w,
            class: "check"
          }, [
            g("input", {
              type: "checkbox",
              checked: (k = a.value) == null ? void 0 : k.includes(w),
              onChange: ($) => a.value = $.target.checked ? [...a.value || [], w] : a.value.filter((x) => x !== w)
            }, null, 40, iS),
            G(h(w), 1)
          ]);
        }), 128)) : (f(), y(J, { key: 1 }, [
          (f(!0), y(J, null, ve(a.value, (w, k) => (f(), y("fieldset", {
            class: "nested-row",
            key: k
          }, [
            g("legend", null, h(e.t("ردیف", "Row")) + " " + h((k + 1).toLocaleString(e.t("fa", "en"))), 1),
            F(m, {
              schema: i.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: a.value[k],
              "onUpdate:modelValue": ($) => a.value[k] = $,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            g("button", {
              type: "button",
              class: "link",
              disabled: a.value.length <= (i.value.minItems || 0),
              onClick: ($) => a.value.splice(k, 1)
            }, h(e.t("حذف ردیف", "Remove row")), 9, oS)
          ]))), 128)),
          g("button", {
            type: "button",
            class: "link",
            disabled: ((b = a.value) == null ? void 0 : b.length) >= i.value.maxItems,
            onClick: u
          }, h(e.t("افزودن ردیف", "Add row")), 9, sS)
        ], 64))
      ], 8, aS)) : i.value.properties ? (f(), y("fieldset", rS, [
        g("legend", null, h(S(_t)(e.field, e.t)), 1),
        a.value ? (f(), y("div", uS, [
          (f(!0), y(J, null, ve(i.value.properties, (w, k) => {
            var $;
            return f(), _(m, {
              key: k,
              field: k,
              customer: i.value.properties.customerId ? a.value.customerId || "" : void 0,
              schema: w,
              doc: e.doc,
              t: e.t,
              path: e.path,
              required: ($ = i.value.required) == null ? void 0 : $.includes(k),
              modelValue: a.value[k],
              "onUpdate:modelValue": (x) => a.value[k] = x
            }, null, 8, ["field", "customer", "schema", "doc", "t", "path", "required", "modelValue", "onUpdate:modelValue"]);
          }), 128))
        ])) : (f(), y("button", {
          key: 0,
          type: "button",
          onClick: v[0] || (v[0] = (w) => a.value = {})
        }, h(e.t("افزودن", "Add")), 1))
      ])) : e.field === "addressId" && S(n).has("customers") && e.customer !== void 0 ? (f(), _(Zc, {
        key: 2,
        modelValue: a.value,
        "onUpdate:modelValue": v[1] || (v[1] = (w) => a.value = w),
        customer: e.customer,
        t: e.t,
        required: e.required
      }, null, 8, ["modelValue", "customer", "t", "required"])) : l.value ? (f(), _(li, {
        field: e.field,
        key: l.value,
        kind: l.value,
        label: S(_t)(e.field, e.t),
        required: e.required,
        t: e.t,
        modelValue: a.value,
        "onUpdate:modelValue": v[2] || (v[2] = (w) => a.value = w)
      }, null, 8, ["field", "kind", "label", "required", "t", "modelValue"])) : (["date", "date-time"].includes(i.value.format) || e.field === "date" && e.path.startsWith("/v1/api/Receipt")) && !o.value ? (f(), _(lS, {
        key: 4,
        modelValue: a.value,
        "onUpdate:modelValue": v[3] || (v[3] = (w) => a.value = w),
        field: e.field,
        label: S(_t)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": i.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : i.value.format === "password" && !o.value ? (f(), _(lo, {
        key: 5,
        modelValue: a.value,
        "onUpdate:modelValue": v[4] || (v[4] = (w) => a.value = w),
        name: e.field,
        label: S(_t)(e.field, e.t) + (e.required ? " *" : ""),
        "show-label": e.t("نمایش رمز عبور", "Show password"),
        autocomplete: "new-password",
        required: e.required,
        maxlength: i.value.maxLength,
        minlength: i.value.minLength
      }, null, 8, ["modelValue", "name", "label", "show-label", "required", "maxlength", "minlength"])) : (f(), y("label", dS, [
        g("span", null, [
          G(h(S(_t)(e.field, e.t)), 1),
          e.required ? (f(), y("b", cS, " *")) : D("", !0)
        ]),
        o.value ? (f(), _(dt, { key: 0 }, {
          default: H(() => [
            xe(g("select", {
              name: e.field,
              "onUpdate:modelValue": v[5] || (v[5] = (w) => a.value = w),
              required: e.required
            }, [
              v[9] || (v[9] = g("option", { value: "" }, "—", -1)),
              (f(!0), y(J, null, ve(o.value, (w) => (f(), y("option", { value: w }, h(e.t(s[w] || w, w)), 9, vS))), 256))
            ], 8, fS), [
              [pt, a.value]
            ])
          ]),
          _: 1
        })) : i.value.type === "boolean" ? (f(), _(dt, { key: 1 }, {
          default: H(() => [
            xe(g("select", {
              name: e.field,
              "onUpdate:modelValue": v[6] || (v[6] = (w) => a.value = w),
              required: e.required
            }, [
              v[10] || (v[10] = g("option", { value: "" }, "—", -1)),
              g("option", pS, h(e.t("بله", "Yes")), 1),
              g("option", hS, h(e.t("خیر", "No")), 1)
            ], 8, mS), [
              [pt, a.value]
            ])
          ]),
          _: 1
        })) : ["text", "body", "description", "reason"].includes(e.field) ? xe((f(), y("textarea", {
          key: 2,
          name: e.field,
          minlength: i.value.minLength,
          maxlength: i.value.maxLength,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": v[7] || (v[7] = (w) => a.value = w),
          required: e.required
        }, null, 8, gS)), [
          [Ze, a.value]
        ]) : xe((f(), y("input", {
          key: 3,
          name: e.field,
          type: ["integer", "number"].includes(i.value.type) ? "number" : ["date", "email", "url"].includes(i.value.format) ? i.value.format : "text",
          step: i.value.type === "integer" ? 1 : "any",
          min: i.value.minimum,
          max: i.value.maximum,
          required: e.required,
          maxlength: i.value.maxLength,
          minlength: i.value.minLength,
          inputmode: i.value.type === "integer" ? "numeric" : i.value.type === "number" ? "decimal" : void 0,
          dir: /(email|phone|mobile|barcode|url|sku|Id$)/i.test(e.field) ? "ltr" : "auto",
          "onUpdate:modelValue": v[8] || (v[8] = (w) => a.value = w)
        }, null, 8, yS)), [
          [Ps, a.value]
        ])
      ]));
    };
  }
}, bS = {
  key: 0,
  role: "alert"
}, kS = {
  key: 1,
  class: "team"
}, wS = { class: "op-actions" }, CS = ["disabled"], SS = { class: "op-fields" }, xS = ["disabled"], $S = ["value"], ES = ["disabled"], OS = { key: 2 }, IS = { key: 3 }, PS = ["onClick"], AS = ["disabled", "onClick"], TS = { key: 4 }, VS = { class: "op-actions" }, RS = ["onClick"], qS = { key: 5 }, MS = { class: "op-actions" }, hu = "/admin/api/team", DS = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = A(), n = A(), l = A(), a = A(""), i = A(""), o = A(!1);
    async function s(c) {
      if (!o.value) {
        o.value = !0, i.value = "";
        try {
          c && await nt(hu, "post", c), n.value = l.value = null, a.value = "", t.value = await nt(hu);
        } catch (v) {
          i.value = v.status === 409 ? e.t(
            "نام یا ایمیل تکراری است یا نقش هنوز عضو دارد.",
            "Duplicate name, email or assigned role."
          ) : e.t("اطلاعات و مجوزها را بررسی کنید.", "Check input and permissions.");
        } finally {
          o.value = !1;
        }
      }
    }
    function u(c) {
      l.value = { ...c }, a.value = "", n.value = null;
    }
    async function d(c) {
      await gn(e.t("این نقش حذف شود؟", "Delete role?")) && s({ role: c, remove: !0 });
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
    return Qe(() => s()), (c, v) => {
      var m;
      return f(), y(J, null, [
        i.value ? (f(), y("p", bS, h(i.value), 1)) : D("", !0),
        t.value ? (f(), y("div", kS, [
          g("p", null, h(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          g("div", wS, [
            g("button", {
              onClick: v[0] || (v[0] = (p) => {
                n.value = { name: "", scopes: [] }, l.value = null, a.value = "";
              })
            }, [
              F(Le, {
                name: "plus",
                size: 16
              }),
              G(h(e.t("نقش جدید", "New role")), 1)
            ]),
            g("button", {
              disabled: !t.value.roles.length,
              onClick: v[1] || (v[1] = (p) => u({ email: "", roleId: "", active: !0 }))
            }, [
              F(Le, {
                name: "plus",
                size: 16
              }),
              G(h(e.t("همکار جدید", "Add staff")), 1)
            ], 8, CS)
          ]),
          n.value ? (f(), y("form", {
            key: 0,
            onSubmit: v[5] || (v[5] = Ue((p) => s({ role: n.value }), ["prevent"]))
          }, [
            g("label", null, [
              G(h(e.t("نام نقش", "Role name")), 1),
              xe(g("input", {
                required: "",
                "onUpdate:modelValue": v[2] || (v[2] = (p) => n.value.name = p),
                name: "roleName",
                maxlength: "60"
              }, null, 512), [
                [
                  Ze,
                  n.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            g("div", SS, [
              (f(!0), y(J, null, ve(t.value.available, (p) => (f(), _(Hn, {
                class: "check",
                key: p,
                modelValue: n.value.scopes,
                "onUpdate:modelValue": v[3] || (v[3] = (b) => n.value.scopes = b),
                value: p
              }, {
                default: H(() => [
                  G(h(e.t(
                    (p.endsWith(".read") ? "خواندن " : "نوشتن ") + (r[p.split(".")[0]] || p),
                    p
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (f(!0), y(J, null, ve(n.value.scopes.filter((p) => !t.value.available.includes(p)), (p) => (f(), y("small", null, h(p) + " · " + h(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            g("button", {
              disabled: o.value || !n.value.scopes.length
            }, [
              F(Le, {
                name: "badge-check",
                size: 16
              }),
              G(h(e.t("ذخیره نقش", "Save role")), 1)
            ], 8, xS),
            g("button", {
              type: "button",
              class: "link",
              onClick: v[4] || (v[4] = (p) => n.value = null)
            }, h(e.t("لغو", "Cancel")), 1)
          ], 32)) : D("", !0),
          l.value ? (f(), y("form", {
            key: 1,
            onSubmit: v[11] || (v[11] = Ue((p) => s({ member: l.value, password: a.value }), ["prevent"]))
          }, [
            g("label", null, [
              G(h(e.t("ایمیل همکار", "Staff email")), 1),
              xe(g("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": v[6] || (v[6] = (p) => l.value.email = p)
              }, null, 512), [
                [
                  Ze,
                  l.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            F(lo, {
              label: e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)"),
              "show-label": e.t("نمایش رمز عبور", "Show password"),
              name: "staffPassword",
              minlength: "12",
              maxlength: "256",
              autocomplete: "new-password",
              required: !l.value.id,
              modelValue: a.value,
              "onUpdate:modelValue": v[7] || (v[7] = (p) => a.value = p)
            }, null, 8, ["label", "show-label", "required", "modelValue"]),
            g("label", null, [
              G(h(e.t("نقش", "Role")), 1),
              F(dt, null, {
                default: H(() => [
                  xe(g("select", {
                    name: "roleId",
                    "onUpdate:modelValue": v[8] || (v[8] = (p) => l.value.roleId = p),
                    required: ""
                  }, [
                    v[12] || (v[12] = g("option", { value: "" }, "—", -1)),
                    (f(!0), y(J, null, ve(t.value.roles, (p) => (f(), y("option", {
                      value: p.id
                    }, h(p.name), 9, $S))), 256))
                  ], 512), [
                    [pt, l.value.roleId]
                  ])
                ]),
                _: 1
              })
            ]),
            F(Hn, {
              kind: "switch",
              modelValue: l.value.active,
              "onUpdate:modelValue": v[9] || (v[9] = (p) => l.value.active = p)
            }, {
              default: H(() => [
                G(h(e.t("دسترسی فعال", "Enabled")), 1)
              ]),
              _: 1
            }, 8, ["modelValue"]),
            g("button", { disabled: o.value }, [
              F(Le, {
                name: "badge-check",
                size: 16
              }),
              G(h(e.t("ذخیره همکار", "Save staff")), 1)
            ], 8, ES),
            g("button", {
              type: "button",
              class: "link",
              onClick: v[10] || (v[10] = (p) => {
                l.value = null, a.value = "";
              })
            }, h(e.t("لغو", "Cancel")), 1)
          ], 32)) : D("", !0),
          !t.value.roles.length && !n.value ? (f(), y("p", OS, h(e.t("برای افزودن همکار، ابتدا یک نقش بسازید و دسترسی‌های آن را مشخص کنید.", "Create a role before adding staff.")), 1)) : D("", !0),
          t.value.roles.length ? (f(), y("h3", IS, h(e.t("نقش‌ها", "Roles")), 1)) : D("", !0),
          (f(!0), y(J, null, ve(t.value.roles, (p) => (f(), y("div", {
            key: p.id,
            class: "op-actions"
          }, [
            g("strong", null, h(p.name), 1),
            g("button", {
              class: "link",
              onClick: (b) => {
                n.value = { ...p, scopes: [...p.scopes] }, l.value = null, a.value = "";
              }
            }, [
              F(Le, {
                name: "pencil",
                size: 16
              }),
              G(h(e.t("ویرایش نقش", "Edit role")), 1)
            ], 8, PS),
            g("button", {
              class: "link",
              disabled: o.value || t.value.members.some((b) => b.roleId === p.id),
              onClick: (b) => d(p)
            }, [
              F(Le, {
                name: "trash",
                size: 16
              }),
              G(h(e.t("حذف نقش", "Remove role")), 1)
            ], 8, AS)
          ]))), 128)),
          t.value.members.length ? (f(), y("h3", TS, h(e.t("همکاران", "Staff")), 1)) : D("", !0),
          (f(!0), y(J, null, ve(t.value.members, (p) => {
            var b;
            return f(), y("div", VS, [
              g("bdi", null, h(p.email), 1),
              G(h((b = t.value.roles.find((w) => w.id === p.roleId)) == null ? void 0 : b.name) + " · " + h(p.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              g("button", {
                class: "link",
                onClick: (w) => u(p)
              }, [
                F(Le, {
                  name: "pencil",
                  size: 16
                }),
                G(h(e.t("ویرایش همکار", "Edit staff")), 1)
              ], 8, RS)
            ]);
          }), 256)),
          (m = t.value.events) != null && m.length ? (f(), y("details", qS, [
            g("summary", null, h(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (f(!0), y(J, null, ve(t.value.events, (p) => {
              var b;
              return f(), y("div", MS, [
                g("time", null, h(new Date(p.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                g("bdi", null, h(p.actor === "owner" ? e.t("مالک", "Owner") : ((b = t.value.members.find((w) => w.id === p.actor)) == null ? void 0 : b.email) || p.actor), 1),
                g("bdi", null, h(p.operation), 1),
                g("strong", null, h(p.status), 1)
              ]);
            }), 256))
          ])) : D("", !0)
        ])) : D("", !0)
      ], 64);
    };
  }
}, NS = ["id"], LS = { key: 0 }, FS = {
  key: 1,
  class: "session-bar"
}, US = { class: "list-tools" }, BS = {
  key: 0,
  class: "resource-bar"
}, jS = ["disabled", "aria-label"], zS = { value: "" }, HS = { value: "wallet" }, WS = { value: "checkout" }, KS = {
  key: 1,
  class: "resource-bar"
}, _S = ["value", "disabled", "aria-label"], GS = ["value"], JS = { class: "op-actions" }, YS = ["aria-expanded"], XS = ["disabled"], ZS = { class: "op-actions" }, QS = ["data-method"], ex = { class: "action-heading" }, tx = { key: 0 }, nx = ["value", "disabled"], lx = ["value"], ax = ["disabled"], ix = {
  key: 0,
  class: "wide"
}, ox = {
  key: 1,
  class: "wide",
  role: "status"
}, sx = { key: 0 }, rx = { key: 0 }, ux = { key: 0 }, dx = {
  key: 4,
  class: "dt server-footer"
}, cx = { class: "dt-foot" }, fx = {
  key: 0,
  class: "page-size"
}, vx = ["disabled"], mx = ["value"], px = { "aria-live": "polite" }, hx = {
  key: 3,
  class: "op-actions"
}, gx = ["onClick"], yx = {
  key: 4,
  role: "status"
}, bx = ["href"], kx = {
  key: 10,
  role: "note"
}, wx = {
  key: 11,
  class: "op-actions"
}, Cx = ["data-action", "disabled", "onClick"], To = "/v1/api/Receipt/BasedOnInvoice", Sx = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    var ne;
    const t = e, n = t.t, l = It(), a = It([]), i = A(""), o = A({}), s = A({}), u = It(), d = It(), r = A(!1), c = A(""), v = A(""), m = A(!1), p = A(), b = A(), w = A(), k = document.querySelector("#app").dataset.grants.split(" "), $ = k.includes("owner"), x = $ || k.includes(t.module + ".write"), C = U(() => a.value.find((T) => T.key === i.value)), L = new Set((ne = document.querySelector("#app").dataset.pages) == null ? void 0 : ne.split(/\s+/)), R = U(() => {
      var T;
      return ((T = C.value) == null ? void 0 : T.path) === "/v1/api/Order/WalletTopUps";
    }), N = U(() => {
      var T;
      return ((T = C.value) == null ? void 0 : T.key) === "post /v1/api/Invoice" && L.has("customers") && L.has("inventory");
    }), M = A(!1), B = A(!1), W = U(() => a.value.find((T) => T.path === t.home && T.method === "get") || a.value.find((T) => T.method === "get")), ie = U(() => a.value.filter((T) => T.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|WalletTopUps|Invoice|Receipt|issue|Send)$/.test(T.path))), ue = U(() => a.value.filter((T) => T.method === "get" && (t.module === "referral" ? T.path.endsWith("/search") : T.path.endsWith("/Paged") && (t.module === "catalog" ? ["Item", "Unit", "Price", "Currency", "SaleType", "Stock"] : t.module === "customer" ? ["Customer", "CustomerCategory", "RealCustomer", "LegalCustomer", "Phone", "Address"] : []).includes(T.resource)))), pe = U(() => ue.value.includes(C.value)), Y = A(), K = U(() => {
      var T;
      return ((T = C.value) == null ? void 0 : T.path) === "/v1/api/Receipt" && C.value.method === "post";
    }), ee = U(() => {
      var T, O;
      return ((T = C.value) == null ? void 0 : T.path) === To && ((O = Y.value) == null ? void 0 : O.id);
    }), j = U(() => {
      var T, O;
      return Number(((T = s.value) == null ? void 0 : T.discount) || 0) + (((O = s.value) == null ? void 0 : O.drafts) || []).reduce((Z, Oe) => Z + Number(Oe.amount || 0), 0);
    }), P = U(() => {
      var T;
      return (ee.value || K.value) && (!((T = s.value.drafts) != null && T.length) || s.value.drafts.some((O) => {
        var Z, Oe;
        return !((Z = O.number) != null && Z.trim()) || !((Oe = O.bankAccountId) != null && Oe.trim()) || !O.date || !(O.amount > 0);
      }) || !s.value.date || ee.value && j.value !== Number(Y.value.netPrice) || K.value && !s.value.customerId && !s.value.phoneNumber);
    }), V = {
      "/v1/api/Coupons": { put: "/v1/api/Coupons/{code}" },
      "/referrer-types/search": { put: "/referrer-types/update", post: "/referrer-types/create" }
    };
    function E(T) {
      var Oe, Ee;
      const O = (Oe = C.value) == null ? void 0 : Oe.path;
      if (!O || C.value.method !== "get") return;
      const Z = ((Ee = V[O]) == null ? void 0 : Ee[T]) || (pe.value && O.endsWith("/Paged") ? O.replace("/Paged", T === "put" ? "/{id}" : "") : null);
      return a.value.find((et) => et.method === T && et.path === Z);
    }
    const I = U(() => E("put")), Q = U(() => E("post"));
    function Ne(T) {
      const O = ue.value.find((Z) => Z.key === T);
      !O || r.value || (M.value = !1, $e.value = void 0, re(O), je());
    }
    function Me(T, O) {
      We();
      const Z = Object.values(T.schema.properties || {});
      B.value = T.method !== "get" && !T.binary && T.schema.type !== "array" && Z.length + T.params.length <= 5 && !Z.some((Oe) => Oe.$ref || ["object", "array"].includes(Oe.type)), re(T, O);
    }
    const $e = A();
    function We() {
      var T;
      X.value && ((T = C.value) == null ? void 0 : T.method) === "get" && ($e.value = { key: i.value, params: { ...o.value } });
    }
    async function ce() {
      const T = Fe.value;
      try {
        const O = await nt("/v1/api/Customer/" + encodeURIComponent(T.id));
        if (Fe.value !== T) return;
        d.value ? d.value = O : u.value = O;
      } catch {
        c.value = n("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function Ke() {
      if (r.value) return;
      B.value = M.value = !1;
      const T = $e.value;
      $e.value = void 0, T ? (re(a.value.find((O) => O.key === T.key)), o.value = T.params, je()) : W.value && (re(W.value), je());
    }
    const he = U(() => {
      var Ee, et;
      const T = Fe.value;
      if (!T) return [];
      const O = T.orderId || (t.module === "order" ? T.id : null), Z = T.invoiceId || (t.module === "invoice" ? T.id : null), Oe = T.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          O,
          n("سفارش مرتبط", "Linked order")
        ],
        [
          "customers",
          "/v1/api/Customer/{id}",
          "id",
          Oe,
          n("پرونده مشتری", "Customer record")
        ],
        [
          "invoices",
          "/v1/api/Invoice/{id}",
          "id",
          Z,
          n("فاکتور مرتبط", "Linked invoice")
        ],
        [
          "invoices",
          "/v1/api/Invoice/Paged",
          "orderId",
          O,
          n("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((et = (Ee = C.value) == null ? void 0 : Ee.resource) != null && et.endsWith("Customer")) ? T.id : null,
          n("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([it, , , Je]) => Je && it !== t.anchor && document.getElementById(it));
    });
    let le;
    function fe([T, O, Z, Oe]) {
      const Ee = document.getElementById(T);
      Ee && (location.hash && (location.hash = T), Ee.dispatchEvent(
        new CustomEvent("record", { detail: { path: O, key: Z, value: Oe } })
      ), Ee.scrollIntoView({ block: "start" }));
    }
    function q() {
      if (!le || r.value) return;
      const { path: T, key: O, value: Z } = le;
      le = null;
      const Oe = a.value.find((Ee) => Ee.method === "get" && Ee.path === T);
      Oe && (re(Oe), o.value[O] = Z, je());
    }
    function z(T) {
      r.value || (le = T.detail, w.value.open ? q() : w.value.open = !0);
    }
    Qe(() => w.value.addEventListener("record", z)), $t(() => {
      le = null;
    });
    const X = U(() => {
      const T = u.value;
      return Array.isArray(T) ? T : Array.isArray(T == null ? void 0 : T.items) && !T.id && !T.ticket ? T.items : Array.isArray(T == null ? void 0 : T.keys) ? T.keys : null;
    }), de = A({}), ae = U(
      () => {
        var T;
        return ((T = X.value) == null ? void 0 : T.map((O, Z) => ({
          ...O,
          ...Object.fromEntries(["item", "currency", "saleType", "unit", "category", "city", "province", "country", "primaryUnit", "secondaryUnit"].filter((Oe) => {
            var Ee, et;
            return ((Ee = O[Oe]) == null ? void 0 : Ee.title) || ((et = O[Oe]) == null ? void 0 : et.name);
          }).map((Oe) => [Oe, O[Oe].title || O[Oe].name])),
          ...t.module === "referral" && O.typeId ? { referralType: de.value[O.typeId] || "—" } : {},
          _idx: Z
        }))) || [];
      }
    ), oe = U(() => {
      const T = Array.from(new Set(ae.value.flatMap((Z) => Object.keys(Z)))).filter(
        (Z) => Z !== "_idx" && !(["referral", "customer", "discount", "invoice", "order", "payment", "catalog", "licensing"].includes(t.module) && (/Id$/.test(Z) || Z === "id")) && !(t.module === "payment" && ["callbackUrl", "returnUrl"].includes(Z)) && ae.value.some((Oe) => Oe[Z] != null && typeof Oe[Z] != "object")
      ), O = [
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
      return [...new Set(O.concat(T))].filter((Z) => T.includes(Z)).map((Z) => {
        var Oe;
        return {
          key: Z,
          label: _t(Z, n),
          width: 150,
          type: typeof ((Oe = ae.value.find((Ee) => Ee[Z] != null)) == null ? void 0 : Oe[Z]) == "number" ? "number" : "text",
          format: (Ee) => Ee == null || Ee === "" ? "—" : t.module === "licensing" && Z === "status" ? n({ Active: "فعال", Suspended: "معلق", Revoked: "باطل‌شده", Expired: "منقضی" }[Ee] || Ee, Ee) : t.module === "payment" && Z === "provider" ? { 1: n("سپ", "SEP"), 2: n("ایران تراکنش", "Iran Tarakonesh") }[Ee] || Ee : t.module === "payment" && Z === "status" ? [null, n("ایجادشده", "Created"), n("در انتظار", "Pending"), n("موفق", "Succeeded"), n("ناموفق", "Failed"), n("لغوشده", "Cancelled"), n("منقضی", "Expired")][Ee] || Ee : Z === "customerType" && [1, 2].includes(Number(Ee)) ? Number(Ee) === 1 ? n("حقیقی", "Individual") : n("حقوقی", "Company") : typeof Ee == "boolean" ? Ee ? n("بله", "Yes") : n("خیر", "No") : /At(Utc)?$/.test(Z) && typeof Ee == "string" && Number.isFinite(Date.parse(Ee)) ? new Date(Ee).toLocaleString(n("fa-IR", "en"), { dateStyle: "short", timeStyle: "short" }) : t.module === "referral" && Z === "status" && ["settled", "accrued", "cancelled"].includes(Ee) ? n({ settled: "تسویه‌شده", accrued: "در انتظار تسویه", cancelled: "لغوشده" }[Ee], Ee) : t.module === "referral" && Z === "status" && [1, 2].includes(Ee) ? Ee === 1 ? n("فعال", "Active") : n("معلق", "Suspended") : Ee
        };
      });
    }), ke = U(() => {
      var T, O, Z;
      return ((Z = (O = (T = l.value) == null ? void 0 : T.servers) == null ? void 0 : O[0]) == null ? void 0 : Z.url) || "";
    }), ye = U(
      () => a.value.filter(
        (T) => {
          var O, Z, Oe, Ee, et, it, Je, Ge, kt, nn;
          return T.path === To && ((O = C.value) == null ? void 0 : O.resource) === "Invoice" && C.value.method === "get" && ((Z = Fe.value) == null ? void 0 : Z.id) && !Fe.value.isPaid && Fe.value.netPrice > 0 || T.resource === ((Oe = C.value) == null ? void 0 : Oe.resource) && T !== C.value && (T.path.includes("{") || T.params.some((Te) => Te.name === "id") || ((Ee = T.schema.properties) == null ? void 0 : Ee.id) || ((et = T.schema.properties) == null ? void 0 : et.paymentId)) && !(t.module === "order" && T.path.endsWith((it = Fe.value) != null && it.closed ? "/Close" : "/Unclose")) && !(t.module === "licensing" && ((Je = Fe.value) == null ? void 0 : Je.status) === "Revoked" && T.method !== "get") && !(t.module === "licensing" && (T.path.endsWith("/resume") && ((Ge = Fe.value) == null ? void 0 : Ge.status) !== "Suspended" || T.path.endsWith("/suspend") && ((kt = Fe.value) == null ? void 0 : kt.status) !== "Active")) && !(T.path.startsWith("/attributions/") && ((nn = Fe.value) == null ? void 0 : nn.status) !== "accrued") && !T.path.endsWith("/upload") && !T.path.endsWith("/download");
        }
      )
    ), ge = A(!1), se = A({}), Ve = U(() => {
      var T;
      return ((T = C.value) == null ? void 0 : T.method) === "get" ? C.value.params.filter((O) => O.in === "query" && !["pageSize", "pageNumber", "purpose"].includes(O.name)) : [];
    }), be = U(() => Ve.value.filter((T) => o.value[T.name] != null && o.value[T.name] !== ""));
    function Re(T = !1) {
      const O = { ...o.value };
      for (const { name: Z } of Ve.value) O[Z] = T ? void 0 : se.value[Z];
      te.value && (O.pageNumber = 1), o.value = O, ge.value = !1, je();
    }
    const Pe = U(() => Number(o.value.pageNumber) || 1), te = U(
      () => {
        var T;
        return (T = C.value) == null ? void 0 : T.params.some((O) => O.name === "pageNumber");
      }
    ), me = U(
      () => {
        var T, O, Z;
        return ((T = u.value) == null ? void 0 : T.hasNext) ?? (((O = u.value) == null ? void 0 : O.totalCount) != null ? Pe.value * (u.value.pageSize || o.value.pageSize || 20) < u.value.totalCount : ((Z = X.value) == null ? void 0 : Z.length) >= (o.value.pageSize || 20));
      }
    );
    function re(T, O) {
      var Z, Oe, Ee, et, it;
      if (T) {
        Y.value = O, i.value = T.key, o.value = t.module === "payment" && T === W.value ? { purpose: "" } : {}, s.value = T.schema.type === "array" ? [] : {}, u.value = d.value = b.value = p.value = void 0, c.value = v.value = "";
        for (const Je of T.params) {
          const Ge = (O == null ? void 0 : O[Je.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local", includeInactive: t.module === "catalog" ? !0 : void 0 }[Je.name];
          Ge != null && (o.value[Je.name] = Ge);
        }
        if (K.value) {
          const Je = /* @__PURE__ */ new Date(), Ge = new Date(Je.getTime() - Je.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
          s.value = { date: Ge, idempotencyKey: crypto.randomUUID(), drafts: [{ date: Ge }] };
        }
        if ((Z = T.schema.properties) != null && Z.tenantId && (s.value.tenantId = "local"), O) {
          if (T.method === "put" && !T.path.endsWith("/Status") || T.path === "/licenses/amend")
            for (const Je in T.schema.properties)
              O[Je] != null && (s.value[Je] = JSON.parse(JSON.stringify(O[Je])));
          if (T.method === "put") for (const Je of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit", "currency", "saleType", "item", "unit", "customer"])
            (Oe = T.schema.properties) != null && Oe[Je + "Id"] && ((Ee = O[Je]) != null && Ee.id) && (s.value[Je + "Id"] = O[Je].id);
          if ((et = T.schema.properties) != null && et.id && (s.value.id = O.id), T.path === To) {
            const Je = /* @__PURE__ */ new Date(), Ge = new Date(Je.getTime() - Je.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
            s.value = { invoiceId: O.id, date: Ge, discount: 0, drafts: [{ date: Ge, amount: O.netPrice }] };
          }
          (it = T.schema.properties) != null && it.paymentId && (s.value.paymentId = O.id), T.path === "/tickets/reply" && (b.value = O.id), T.method === "get" && T.params.every((Je) => !Je.required || o.value[Je.name]) && je(), w.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function Ae(T) {
      if (m.value = T.target.open, !m.value) {
        $e.value = void 0, B.value = M.value = !1, d.value = u.value = void 0, p.value = null, o.value = {}, s.value = {};
        return;
      }
      if (r.value) return;
      if (!l.value)
        try {
          l.value = await nt("/admin/docs/" + t.module + "/openapi.json"), a.value = d1(l.value, t.module, n, x, $, t.anchor);
        } catch {
          c.value = n(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (le) {
        q();
        return;
      }
      const O = a.value.find((Z) => Z.path === t.home && Z.method === "get") || a.value.find((Z) => Z.method === "get");
      re(O), O && await je();
    }
    function Ie(T) {
      let O = T.path;
      const Z = new URLSearchParams();
      for (const Oe of T.params) {
        const Ee = o.value[Oe.name];
        if (Oe.in === "path") {
          if (!Ee || [".", ".."].includes(Ee) || /[/?#\\]/.test(Ee))
            throw Error(n("شناسه را بررسی کنید.", "Check the identifier."));
          O = O.replace("{" + Oe.name + "}", encodeURIComponent(Ee));
        } else Ee != null && Ee !== "" && Z.set(Oe.name, Ee);
      }
      return T.path === "/tickets/search" && Z.set("preview", "1"), ke.value + O + (Z.size ? "?" + Z : "");
    }
    async function je() {
      var O, Z, Oe, Ee, et;
      if (r.value) return;
      const T = C.value;
      if (!P.value) {
        if (T.binary && !p.value) {
          c.value = n("فایل را انتخاب کنید.", "Choose a file.");
          return;
        }
        if (!(T.method !== "get" && !await gn(
          [
            T.title,
            R.value ? s.value.phoneNumber : ((O = Y.value) == null ? void 0 : O.serialNumber) || ((Z = Y.value) == null ? void 0 : Z.number) || ((Oe = Y.value) == null ? void 0 : Oe.code) || o.value.id || s.value.id || s.value.paymentId || s.value.code,
            T.path === "/licenses/renew" && !s.value.expiresAtUtc ? n("با تاریخ خالی مجوز بدون انقضا خواهد بود.", "An empty date removes expiry.") : "",
            T.path.startsWith("/attributions/") && Y.value ? n("کمیسیون", "Commission") + " " + Number(Y.value.commission).toLocaleString(n("fa", "en")) + " " + (s.value.settlementRef || "") : "",
            K.value ? j.value.toLocaleString(n("fa", "en")) : "",
            ee.value ? n("با ثبت رسید، فاکتور تسویه می‌شود.", "This receipt settles the invoice.") : "",
            s.value.broadcast ? n("ارسال به همه", "Broadcast to everyone") : "",
            n("تغییر ثبت شود؟", "Apply this change?")
          ].filter(Boolean).join(" · "),
          T.method === "delete"
        ))) {
          r.value = !0, c.value = v.value = "", u.value = d.value = void 0;
          try {
            let it = $i(s.value);
            T.binary && (it = p.value), T.path === "/tickets/reply" && ((Ee = p.value) != null && Ee.length) && (it.attachments = await Kk(ke.value, it.id, p.value));
            const Je = await nt(
              Ie(T),
              T.method,
              T.method === "get" ? void 0 : it
            );
            if (!m.value) return;
            if (u.value = Je, t.module === "referral" && T.path === "/referrers/search" && nt(ke.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((Ge) => {
              de.value = Object.fromEntries(((Ge == null ? void 0 : Ge.items) || []).map((kt) => [kt.id, kt.name]));
            }).catch(() => {
            }), T.method !== "get")
              if (B.value = !1, v.value = n("عملیات انجام شد.", "Saved."), $e.value && a.value.some((Ge) => Ge.key === $e.value.key && (ue.value.includes(Ge) || V[Ge.path]) && Ge.resource === T.resource) && ["put", "post"].includes(T.method)) {
                const Ge = $e.value;
                $e.value = void 0, M.value = !1, re(a.value.find((kt) => kt.key === Ge.key)), o.value = Ge.params, u.value = await nt(Ie(C.value)), v.value = n("تغییر ثبت شد.", "Saved.");
              } else if (K.value) {
                re(W.value);
                try {
                  u.value = await nt(Ie(W.value)), v.value = n("رسید مستقل ثبت شد.", "Standalone receipt saved.");
                } catch {
                  c.value = n("رسید ثبت شد. فهرست را دوباره باز کنید.", "Receipt saved. Reopen the list.");
                }
              } else if (ee.value) {
                const Ge = Y.value.id, kt = a.value.find((nn) => nn.method === "get" && nn.path === "/v1/api/Invoice/{id}");
                if (kt) {
                  re(kt), o.value.id = Ge;
                  try {
                    u.value = await nt(Ie(kt)), v.value = n("رسید ثبت شد.", "Receipt recorded.");
                  } catch {
                    c.value = n("رسید ثبت شد. فاکتور را دوباره باز کنید.", "Receipt saved. Reopen the invoice.");
                  }
                }
              } else if ((et = Y.value) != null && et.id && (t.module === "order" && T.path.startsWith("/v1/api/Order/{id}") && T.method !== "delete" || t.module === "licensing" && T.path.startsWith("/licenses/"))) {
                const Ge = Y.value.id, kt = a.value.find((nn) => nn.method === "get" && nn.path === (t.module === "order" ? "/v1/api/Order/{id}" : "/licenses/find"));
                if (kt) {
                  re(kt), o.value.id = Ge;
                  try {
                    u.value = await nt(Ie(kt)), v.value = n("تغییر ثبت شد.", "Saved.");
                  } catch {
                    c.value = n("تغییر ثبت شد. فهرست را دوباره باز کنید.", "Saved. Reopen the list.");
                  }
                }
              } else if ((["/v1/api/Invoice", "/v1/api/Invoice/BasedOnQuotation", "/v1/api/Invoice/BasedOnOrder"].includes(T.path) || R.value) && (Je != null && Je.id)) {
                const Ge = a.value.find((kt) => kt.method === "get" && kt.path === (R.value ? "/v1/api/Order/{id}" : "/v1/api/Invoice/{id}"));
                if (Ge) {
                  re(Ge), o.value.id = Je.id;
                  try {
                    u.value = await nt(Ie(Ge));
                  } catch {
                    c.value = n("سند ثبت شد. نمایش سند ممکن نشد. فهرست را باز کنید.", "Document saved. Open the list to retry viewing it.");
                  }
                }
              } else T.path === "/tickets/reply" ? (re(a.value.find((Ge) => Ge.path === "/tickets/find")), o.value.id = it.id, u.value = await nt(Ie(C.value))) : Je || (re(
                a.value.find((Ge) => Ge.path === t.home && Ge.method === "get") || a.value.find((Ge) => Ge.method === "get")
              ), u.value = await nt(Ie(C.value)), v.value = n("تغییر ثبت شد.", "Saved."));
          } catch (it) {
            c.value = {
              401: n("دوباره وارد شوید.", "Please sign in again."),
              403: n("اجازه این عملیات را ندارید.", "Access denied."),
              404: n("موردی پیدا نشد.", "Not found."),
              409: n("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
            }[it.status] || it.message || n("درخواست انجام نشد.", "Request failed.");
          } finally {
            r.value = !1;
          }
        }
      }
    }
    function Ye(T) {
      o.value.pageNumber = Pe.value + T, je();
    }
    function ct(T) {
      We(), d.value = X.value[T._idx];
      const O = ye.value.find(
        (Z) => Z.method === "get" && (Z.path.endsWith("/{id}") || Z.path.endsWith("/find"))
      );
      O && d.value.id && re(O, d.value);
    }
    const Ct = U(() => C.value && (C.value !== W.value && !pe.value || !!d.value)), Fe = U(
      () => {
        var T, O, Z;
        return d.value || ((T = u.value) == null ? void 0 : T.ticket) || ((O = u.value) != null && O.id || (Z = u.value) != null && Z.code ? u.value : null);
      }
    );
    return (T, O) => {
      var Z, Oe, Ee, et, it, Je, Ge, kt, nn;
      return f(), y("details", {
        ref_key: "root",
        ref: w,
        class: "op",
        id: e.anchor,
        onToggle: Ue(Ae, ["self"])
      }, [
        g("summary", null, [
          G(h(e.title) + " ", 1),
          S(x) ? D("", !0) : (f(), y("small", LS, h(S(n)("فقط خواندن", "Read only")), 1)),
          Ct.value ? (f(), _(st, {
            key: 1,
            class: "return-list",
            "icon-label": S(n)("بازگشت به فهرست", "Back to list"),
            disabled: r.value,
            onClick: Ue(Ke, ["stop", "prevent"])
          }, {
            default: H(() => [
              F(Le, { name: "chevron-left" })
            ]),
            _: 1
          }, 8, ["icon-label", "disabled"])) : D("", !0)
        ]),
        m.value ? (f(), y(J, { key: 0 }, [
          e.module === "identity" ? (f(), _(DS, {
            key: 0,
            t: S(n)
          }, null, 8, ["t"])) : D("", !0),
          F(jl, {
            message: c.value,
            tone: "danger",
            onDismiss: O[0] || (O[0] = (Te) => c.value = "")
          }, null, 8, ["message"]),
          F(jl, {
            message: v.value,
            tone: "success",
            duration: 5e3,
            onDismiss: O[1] || (O[1] = (Te) => v.value = "")
          }, null, 8, ["message"]),
          e.module === "identity" && C.value === W.value && !M.value ? (f(), y("div", FS, [
            g("span", null, h(S(n)("نشست‌های فعال مالک", "Active owner sessions")) + " · " + h(((Z = u.value) == null ? void 0 : Z.activeSessions) ?? "–"), 1),
            S(x) && ((Oe = u.value) == null ? void 0 : Oe.activeSessions) > 1 ? (f(), y("button", {
              key: 0,
              onClick: O[2] || (O[2] = (Te) => Me(a.value.find((_e) => _e.path === "/admin/api/sessions/others")))
            }, [
              F(Le, { name: "log-out" }),
              G(h(S(n)("خروج سایر نشست‌ها", "End other sessions")), 1)
            ])) : D("", !0)
          ])) : D("", !0),
          C.value ? (f(), y(J, { key: 2 }, [
            g("div", US, [
              e.module === "payment" && C.value === W.value && !d.value ? (f(), y("div", BS, [
                F(dt, null, {
                  default: H(() => [
                    xe(g("select", {
                      "onUpdate:modelValue": O[3] || (O[3] = (Te) => o.value.purpose = Te),
                      disabled: r.value,
                      "aria-label": S(n)("نوع پرداخت", "Payment purpose"),
                      onChange: O[4] || (O[4] = (Te) => Ye(1 - Pe.value))
                    }, [
                      g("option", zS, h(S(n)("همهٔ پرداخت‌ها", "All payments")), 1),
                      g("option", HS, h(S(n)("شارژ کیف پول", "Wallet top-ups")), 1),
                      g("option", WS, h(S(n)("خرید", "Checkout")), 1)
                    ], 40, jS), [
                      [pt, o.value.purpose]
                    ])
                  ]),
                  _: 1
                })
              ])) : D("", !0),
              pe.value && !d.value ? (f(), y("div", KS, [
                F(dt, null, {
                  default: H(() => [
                    g("select", {
                      class: "resource-list",
                      value: i.value,
                      disabled: r.value,
                      "aria-label": S(n)("نوع فهرست", "List type"),
                      onChange: O[5] || (O[5] = (Te) => Ne(Te.target.value))
                    }, [
                      (f(!0), y(J, null, ve(ue.value, (Te) => (f(), y("option", {
                        key: Te.key,
                        value: Te.key
                      }, h(Te.title), 9, GS))), 128))
                    ], 40, _S)
                  ]),
                  _: 1
                }),
                Q.value && !ie.value.includes(Q.value) ? (f(), _(st, {
                  key: 0,
                  class: "add-action",
                  disabled: r.value,
                  onClick: O[6] || (O[6] = (Te) => Me(Q.value))
                }, {
                  default: H(() => [
                    F(Le, { name: "plus" }),
                    G(h(Q.value.title), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"])) : D("", !0)
              ])) : D("", !0),
              g("div", JS, [
                Ct.value ? D("", !0) : (f(), y(J, { key: 0 }, [
                  (f(!0), y(J, null, ve(pe.value && C.value !== W.value ? ie.value.filter((Te) => Te === Q.value) : ie.value, (Te) => (f(), _(st, {
                    class: "add-action",
                    key: Te.key,
                    disabled: r.value,
                    onClick: (_e) => Me(Te)
                  }, {
                    default: H(() => [
                      F(Le, {
                        name: "plus",
                        size: 16
                      }),
                      G(h(Te.title), 1)
                    ]),
                    _: 2
                  }, 1032, ["disabled", "onClick"]))), 128)),
                  g("button", {
                    type: "button",
                    class: "link advanced",
                    "aria-expanded": M.value,
                    onClick: O[7] || (O[7] = (Te) => M.value = !M.value)
                  }, h(S(n)("عملیات پیشرفته", "Advanced actions")), 9, YS)
                ], 64))
              ]),
              !Ct.value && !M.value && Ve.value.length ? (f(), y("button", {
                key: 2,
                class: "server-filter",
                disabled: r.value,
                onClick: O[8] || (O[8] = (Te) => {
                  se.value = { ...o.value }, ge.value = !0;
                })
              }, [
                F(Le, { name: "funnel" }),
                G(h(S(n)("فیلتر", "Filter")) + " " + h(be.value.length || ""), 1)
              ], 8, XS)) : D("", !0)
            ]),
            ge.value ? (f(), _(dn, {
              key: 0,
              modelValue: ge.value,
              "onUpdate:modelValue": O[11] || (O[11] = (Te) => ge.value = Te),
              drawer: "",
              title: S(n)("فیلتر همهٔ صفحات", "Filter all pages")
            }, {
              default: H(() => [
                g("form", {
                  class: "server-query",
                  onSubmit: O[10] || (O[10] = Ue((Te) => Re(), ["prevent"]))
                }, [
                  (f(!0), y(J, null, ve(Ve.value, (Te) => (f(), _(Wa, {
                    key: Te.name,
                    schema: Te.schema,
                    doc: l.value,
                    field: Te.name,
                    modelValue: se.value[Te.name],
                    "onUpdate:modelValue": (_e) => se.value[Te.name] = _e,
                    path: C.value.path,
                    t: S(n)
                  }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]))), 128)),
                  g("div", ZS, [
                    F(st, { type: "submit" }, {
                      default: H(() => [
                        G(h(S(n)("اعمال فیلتر", "Apply")), 1)
                      ]),
                      _: 1
                    }),
                    g("button", {
                      type: "button",
                      class: "link",
                      onClick: O[9] || (O[9] = (Te) => Re(!0))
                    }, h(S(n)("پاک کردن", "Clear")), 1)
                  ])
                ], 32)
              ]),
              _: 1
            }, 8, ["modelValue", "title"])) : D("", !0),
            (f(), _(Oa(B.value ? dn : "div"), He(B.value ? { modelValue: !0, title: C.value.title } : {}, {
              "onUpdate:modelValue": O[17] || (O[17] = (Te) => {
                Te || Ke();
              })
            }), {
              default: H(() => {
                var Te;
                return [
                  B.value && c.value ? (f(), _(S(kl), {
                    key: 0,
                    tone: "danger"
                  }, {
                    default: H(() => [
                      G(h(c.value), 1)
                    ]),
                    _: 1
                  })) : D("", !0),
                  xe(g("form", {
                    class: "action-form",
                    "data-method": C.value.method,
                    onSubmit: Ue(je, ["prevent"])
                  }, [
                    g("div", ex, [
                      g("strong", null, [
                        G(h(C.value.title) + " ", 1),
                        Y.value ? (f(), y("bdi", tx, h(Y.value.serialNumber || Y.value.number || Y.value.code || Y.value.title || Y.value.name), 1)) : D("", !0)
                      ]),
                      g("span", null, h(C.value.method === "get" ? S(n)("مشاهده", "Read") : C.value.method === "delete" ? S(n)("حذف", "Delete") : C.value.method === "post" ? S(n)("ثبت یا اجرا", "Submit") : S(n)("ویرایش", "Edit")), 1)
                    ]),
                    xe(g("label", null, [
                      G(h(S(n)("عملیات", "Action")), 1),
                      F(dt, null, {
                        default: H(() => [
                          g("select", {
                            value: i.value,
                            disabled: r.value,
                            onChange: O[12] || (O[12] = (_e) => re(a.value.find((Tt) => Tt.key === _e.target.value)))
                          }, [
                            (f(!0), y(J, null, ve(a.value, (_e) => (f(), y("option", {
                              key: _e.key,
                              value: _e.key
                            }, h(_e.title), 9, lx))), 128))
                          ], 40, nx)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [qt, M.value || !B.value && !X.value && C.value === W.value]
                    ]),
                    (f(), y("fieldset", {
                      key: i.value,
                      disabled: r.value,
                      class: "op-fields"
                    }, [
                      (f(!0), y(J, null, ve(C.value.params.filter((_e) => !(Y.value && _e.in === "path") && (!te.value || !["pageNumber", "pageSize"].includes(_e.name))), (_e) => (f(), _(Wa, {
                        key: _e.name,
                        schema: _e.schema,
                        doc: l.value,
                        field: _e.name,
                        modelValue: o.value[_e.name],
                        "onUpdate:modelValue": (Tt) => o.value[_e.name] = Tt,
                        required: _e.required,
                        path: C.value.path,
                        t: S(n)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                      K.value ? (f(), y("p", ix, h(S(n)("مشتری یا شمارهٔ همراه او را وارد کنید. جمع واریزها و تخفیف", "Enter a customer or mobile. Payments plus discount")) + " · " + h(j.value.toLocaleString(S(n)("fa", "en"))), 1)) : D("", !0),
                      ee.value ? (f(), y("p", ox, [
                        G(h(S(n)("مبلغ فاکتور", "Invoice total")) + " " + h(Number(Y.value.netPrice).toLocaleString(S(n)("fa", "en"))) + " · " + h(S(n)("جمع واریزها و تخفیف", "Payments plus discount")) + " " + h(j.value.toLocaleString(S(n)("fa", "en"))) + " ", 1),
                        P.value ? (f(), y("span", sx, h(S(n)("مشخصات واریز را کامل کنید. جمع باید برابر مبلغ فاکتور باشد.", "Complete the deposits and match the invoice total.")), 1)) : D("", !0)
                      ])) : D("", !0),
                      R.value ? (f(), _(sw, {
                        key: 2,
                        modelValue: s.value,
                        "onUpdate:modelValue": O[13] || (O[13] = (_e) => s.value = _e),
                        t: S(n)
                      }, null, 8, ["modelValue", "t"])) : D("", !0),
                      N.value ? (f(), _(Cw, {
                        key: 3,
                        modelValue: s.value,
                        "onUpdate:modelValue": O[14] || (O[14] = (_e) => s.value = _e),
                        t: S(n)
                      }, null, 8, ["modelValue", "t"])) : D("", !0),
                      (f(!0), y(J, null, ve(N.value || R.value ? {} : ee.value ? Object.fromEntries(Object.entries(C.value.schema.properties).filter(([_e]) => ["drafts", "date", "description", "discount"].includes(_e))) : C.value.schema.properties, (_e, Tt) => {
                        var Qs;
                        return xe((f(), _(Wa, {
                          key: "b" + Tt,
                          schema: _e,
                          doc: l.value,
                          field: Tt,
                          customer: C.value.schema.properties.customerId ? s.value.customerId || "" : void 0,
                          modelValue: s.value[Tt],
                          "onUpdate:modelValue": (af) => s.value[Tt] = af,
                          required: (Qs = C.value.schema.required) == null ? void 0 : Qs.includes(Tt),
                          path: C.value.path,
                          t: S(n)
                        }, null, 8, ["schema", "doc", "field", "customer", "modelValue", "onUpdate:modelValue", "required", "path", "t"])), [
                          [qt, !(K.value && ["idempotencyKey", "invoiceId"].includes(Tt)) && !(Y.value && Tt === "id" && ["licensing", "referral"].includes(e.module)) && !($e.value && C.value.method === "put" && (e.module === "referral" && Tt === "id" || e.module === "discount" && Tt === "code")) && (C.value.path !== "/tickets/reply" || !["attachment", "attachments"].includes(Tt))]
                        ]);
                      }), 128)),
                      C.value.schema.type === "array" ? (f(), _(Wa, {
                        key: 4,
                        schema: C.value.schema,
                        doc: l.value,
                        field: "items",
                        modelValue: s.value,
                        "onUpdate:modelValue": O[15] || (O[15] = (_e) => s.value = _e),
                        path: C.value.path,
                        t: S(n)
                      }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : D("", !0),
                      C.value.binary || C.value.path === "/tickets/reply" ? (f(), _(Gs, {
                        key: 5,
                        modelValue: p.value,
                        "onUpdate:modelValue": O[16] || (O[16] = (_e) => p.value = _e),
                        max: C.value.path === "/tickets/reply" ? 5 : 1,
                        limit: C.value.path === "/tickets/reply" ? 8388608 : void 0,
                        label: S(n)("پیوست خصوصی", "Private attachment"),
                        disabled: r.value
                      }, null, 8, ["modelValue", "max", "limit", "label", "disabled"])) : D("", !0)
                    ], 8, ax)),
                    C.value.method !== "get" ? (f(), y("small", rx, h(S(n)(
                      "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                      "Amounts in IRR. Review before submitting."
                    )), 1)) : D("", !0),
                    F(st, {
                      disabled: P.value || (R.value ? !s.value.userId : N.value && (!((Te = s.value.items) != null && Te.length) || s.value.items.some((_e) => _e.netPrice < 0 || !_e.itemId) || !Number.isSafeInteger(Math.trunc(s.value.netPrice)))),
                      class: "execute",
                      type: "submit",
                      tone: C.value.method === "delete" ? "danger" : "primary",
                      busy: r.value
                    }, {
                      default: H(() => [
                        G(h(r.value ? S(n)("در حال اجرا…", "Working…") : C.value.title), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled", "tone", "busy"])
                  ], 40, QS), [
                    [qt, M.value || e.module !== "identity" && (C.value.method !== "get" || !Fe.value) && (C.value !== W.value && !pe.value || !X.value && !r.value)]
                  ])
                ];
              }),
              _: 1
            }, 16)),
            e.module === "ticketing" && C.value === W.value && X.value && !M.value ? (f(), _(LC, {
              key: 1,
              initial: u.value,
              base: ke.value,
              t: S(n),
              write: S(x)
            }, null, 8, ["initial", "base", "t", "write"])) : X.value && !d.value ? (f(), y(J, { key: 2 }, [
              te.value && X.value.length ? (f(), y("small", ux, h(S(n)("جست‌وجو و مرتب‌سازی در صفحهٔ فعلی", "Search and sort this page.")), 1)) : D("", !0),
              oe.value.length ? (f(), _(wl, {
                key: i.value + Pe.value,
                title: e.title,
                columns: oe.value,
                rows: ae.value,
                "row-key": "_idx",
                onOpen: ct,
                views: ["table", "cards"],
                features: { actions: !0, filters: !te.value, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !te.value, size: !te.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: S(n)("fa", "en")
              }, {
                actions: H(({ row: Te }) => [
                  I.value ? (f(), _(zt, {
                    key: 0,
                    icon: "pencil",
                    label: S(n)("ویرایش", "Edit"),
                    disabled: r.value,
                    onClick: (_e) => Me(I.value, X.value[Te._idx])
                  }, null, 8, ["label", "disabled", "onClick"])) : D("", !0),
                  F(zt, {
                    icon: "eye",
                    label: S(n)("جزئیات", "Details"),
                    disabled: r.value,
                    onClick: (_e) => ct(Te)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : X.value.length ? (f(), _(ss, {
                key: 2,
                value: X.value,
                t: S(n)
              }, null, 8, ["value", "t"])) : (f(), _(S(_c), {
                key: 3,
                title: S(n)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              te.value ? (f(), y("div", dx, [
                g("div", cx, [
                  C.value.params.some((Te) => Te.name === "pageSize") ? (f(), y("label", fx, [
                    G(h(S(n)("ردیف", "Rows")) + " ", 1),
                    F(dt, null, {
                      default: H(() => [
                        xe(g("select", {
                          "onUpdate:modelValue": O[18] || (O[18] = (Te) => o.value.pageSize = Te),
                          disabled: r.value,
                          onChange: O[19] || (O[19] = (Te) => Ye(1 - Pe.value))
                        }, [
                          (f(), y(J, null, ve([10, 20, 50, 100], (Te) => g("option", {
                            key: Te,
                            value: Te
                          }, h(Te.toLocaleString(S(n)("fa", "en"))), 9, mx)), 64))
                        ], 40, vx), [
                          [
                            pt,
                            o.value.pageSize,
                            void 0,
                            { number: !0 }
                          ]
                        ])
                      ]),
                      _: 1
                    })
                  ])) : D("", !0),
                  g("span", px, h(S(n)("صفحهٔ ", "Page ")) + h(Pe.value.toLocaleString(S(n)("fa", "en"))), 1),
                  Pe.value > 1 || me.value ? (f(), _(S(ao), {
                    key: 1,
                    "model-value": Pe.value,
                    locale: S(n)("fa", "en"),
                    total: Math.max(Pe.value + +!!me.value, Math.ceil((((Ee = u.value) == null ? void 0 : Ee.totalCount) || 0) / (o.value.pageSize || 20))),
                    "onUpdate:modelValue": O[20] || (O[20] = (Te) => !r.value && Ye(Te - Pe.value))
                  }, null, 8, ["model-value", "locale", "total"])) : D("", !0)
                ])
              ])) : D("", !0)
            ], 64)) : D("", !0),
            he.value.length ? (f(), y("div", hx, [
              (f(!0), y(J, null, ve(he.value, (Te) => (f(), y("button", {
                class: "link",
                onClick: (_e) => fe(Te)
              }, h(Te[4]), 9, gx))), 256))
            ])) : D("", !0),
            (et = u.value) != null && et.token || (it = u.value) != null && it.activationKey ? (f(), y("p", yx, h(S(n)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : D("", !0),
            e.module === "customer" && ((Je = Fe.value) != null && Je.id) && ((Ge = C.value.resource) != null && Ge.endsWith("Customer")) && C.value.method === "get" ? (f(), _(_C, {
              key: Fe.value.id,
              customer: Fe.value,
              write: S(x),
              t: S(n),
              onReload: ce
            }, null, 8, ["customer", "write", "t"])) : D("", !0),
            Fe.value && C.value.method === "get" && (["order", "invoice"].includes(e.module) && Array.isArray(Fe.value.items) || e.module === "payment" && Fe.value.amount != null) ? (f(), _(Bw, {
              key: 6,
              record: Fe.value,
              module: e.module,
              t: S(n)
            }, null, 8, ["record", "module", "t"])) : Fe.value && ["customer", "referral", "discount"].includes(e.module) ? (f(), _(Jw, {
              key: 7,
              record: Fe.value,
              types: de.value,
              module: e.module,
              t: S(n)
            }, null, 8, ["record", "types", "module", "t"])) : (e.module !== "identity" || M.value) && (d.value != null || !X.value && u.value != null) ? (f(), _(ss, {
              key: 8,
              value: d.value ?? u.value,
              t: S(n)
            }, null, 8, ["value", "t"])) : D("", !0),
            (kt = u.value) != null && kt.ticket ? (f(!0), y(J, { key: 9 }, ve(u.value.messages, (Te) => (f(), y(J, null, [
              (f(!0), y(J, null, ve(S(Yc)(Te), (_e, Tt) => (f(), y("a", {
                key: _e,
                href: ke.value + "/tickets/download?id=" + encodeURIComponent(u.value.ticket.id) + "&file=" + encodeURIComponent(_e.slice(6)),
                download: ""
              }, h(S(n)("دریافت پیوست", "Download attachment")) + " · " + h(Te.authorName) + " · " + h(Tt + 1), 9, bx))), 128))
            ], 64))), 256)) : D("", !0),
            e.module === "payment" && ((nn = Fe.value) == null ? void 0 : nn.status) === 3 && S(x) ? (f(), y("p", kx, h(S(n)("برای استرداد، مرجع پرداخت و مبلغ را با پنل درگاه سپ تطبیق دهید و بازپرداخت را همان‌جا انجام دهید. استرداد خودکار در دسترس نیست.", "Verify the reference and amount in the SEP dashboard and issue the refund there. Automatic refunds are unavailable.")), 1)) : D("", !0),
            Fe.value ? (f(), y("div", wx, [
              (f(!0), y(J, null, ve(ye.value, (Te) => (f(), y("button", {
                "data-action": Te.key,
                key: Te.key,
                disabled: r.value,
                onClick: (_e) => Me(Te, Fe.value)
              }, h(Te.title), 9, Cx))), 128))
            ])) : D("", !0)
          ], 64)) : D("", !0)
        ], 64)) : D("", !0)
      ], 40, NS);
    };
  }
};
function Kt(e, t, n, l, a) {
  return (i) => () => we(Sx, { module: e, anchor: t, title: i(n, l), home: a, t: i });
}
const xx = Kt("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), $x = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: xx
}, Symbol.toStringTag, { value: "Module" })), Ex = ["id"], Ox = { class: "place-actions" }, Ix = { key: 1 }, Px = { key: 1 }, Js = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], n = A([]), l = A([]), a = A(!1), i = A(""), o = A(""), s = A({}), u = A(!1), d = A(!1), r = U(() => n.value.map(pu)), c = U(() => t[e.depth]), v = U(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...c.value.code ? [{ key: c.value.code, label: c.value.caption, width: 140 }] : []]);
    async function m($, x = "GET", C) {
      const L = await fetch("/v1/api/" + $, { method: x, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: C && JSON.stringify(C) });
      if (!L.ok) throw Error(L.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return x === "GET" ? L.json() : null;
    }
    let p;
    async function b() {
      p == null || p.abort();
      const $ = p = new AbortController(), x = e.depth;
      a.value = !0, i.value = "";
      try {
        const [C, L] = await Promise.all([rs(t[x].api, $.signal), x ? rs(t[x - 1].api, $.signal) : []]);
        if ($.signal.aborted) return;
        l.value = C.map((R) => ({ ...R, parent: pu(R.province || R.country || {}).label })), n.value = L;
      } catch {
        $.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        $ === p && (a.value = !1);
      }
    }
    function w($ = {}, x = !1) {
      var C, L;
      i.value = o.value = "", s.value = { ...$, parentId: ((C = $.province) == null ? void 0 : C.id) || ((L = $.country) == null ? void 0 : L.id) }, d.value = x, u.value = !0;
    }
    async function k() {
      var M, B;
      if (a.value) return;
      const { id: $, name: x } = s.value;
      if (!(x != null && x.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: C, code: L } = c.value, R = n.value.find((W) => W.id === s.value.parentId);
      if (e.depth && !R && !d.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const N = { name: x.trim(), countryId: e.depth === 1 ? R == null ? void 0 : R.id : (M = R == null ? void 0 : R.country) == null ? void 0 : M.id, provinceId: e.depth === 2 ? R == null ? void 0 : R.id : void 0 };
      L && (N[L] = ((B = s.value[L]) == null ? void 0 : B.trim()) || null), a.value = !0;
      try {
        await m(C + ($ ? "/" + $ : ""), d.value ? "DELETE" : $ ? "PUT" : "POST", d.value ? void 0 : N), u.value = !1, o.value = d.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (W) {
        i.value = W.message;
        return;
      } finally {
        a.value = !1;
      }
      await b();
    }
    return ($, x) => (f(), y("details", {
      id: e.anchor,
      class: "places",
      onToggle: x[8] || (x[8] = Ue((C) => C.target.open && b(), ["self"]))
    }, [
      g("summary", null, h(c.value.title), 1),
      u.value ? D("", !0) : (f(), _(jl, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: x[0] || (x[0] = (C) => i.value = "")
      }, null, 8, ["message"])),
      F(jl, {
        tone: "success",
        message: o.value,
        duration: 5e3,
        onDismiss: x[1] || (x[1] = (C) => o.value = "")
      }, null, 8, ["message"]),
      (f(), _(wl, {
        "action-width": 170,
        key: e.depth,
        title: c.value.title,
        rows: l.value,
        columns: v.value,
        "row-key": "id",
        locale: e.t("fa", "en"),
        views: ["table", "cards"],
        features: { actions: !0, filters: !0, density: !0, persist: !0 },
        "storage-key": "places-" + e.depth,
        "aria-busy": a.value
      }, {
        toolbar: H(() => [
          F(st, {
            class: "add-action",
            disabled: a.value,
            onClick: x[2] || (x[2] = (C) => w())
          }, {
            default: H(() => [
              G(h(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: H(({ row: C }) => [
          g("div", Ox, [
            F(zt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: a.value,
              onClick: (L) => w(C)
            }, null, 8, ["label", "disabled", "onClick"]),
            F(zt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: a.value,
              onClick: (L) => w(C, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      F(dn, {
        modelValue: u.value,
        "onUpdate:modelValue": [
          x[6] || (x[6] = (C) => u.value = C),
          x[7] || (x[7] = (C) => i.value = "")
        ],
        title: c.value.title
      }, {
        default: H(() => [
          g("form", {
            onSubmit: Ue(k, ["prevent"])
          }, [
            i.value ? (f(), _(S(kl), {
              key: 0,
              tone: "danger"
            }, {
              default: H(() => [
                G(h(i.value), 1)
              ]),
              _: 1
            })) : D("", !0),
            d.value ? (f(), y("p", Ix, h(s.value.name) + " · " + h(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (f(), y(J, { key: 2 }, [
              F(ht, {
                modelValue: s.value.name,
                "onUpdate:modelValue": x[3] || (x[3] = (C) => s.value.name = C),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (f(), _(jn, {
                key: 0,
                modelValue: s.value.parentId,
                "onUpdate:modelValue": x[4] || (x[4] = (C) => s.value.parentId = C),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: r.value,
                disabled: !!s.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : D("", !0),
              e.depth && s.value.id ? (f(), y("small", Px, h(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : D("", !0),
              c.value.code ? (f(), _(ht, {
                key: 2,
                modelValue: s.value[c.value.code],
                "onUpdate:modelValue": x[5] || (x[5] = (C) => s.value[c.value.code] = C),
                name: c.value.code,
                label: c.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : D("", !0)
            ], 64)),
            F(st, {
              type: "submit",
              tone: d.value ? "danger" : "primary",
              busy: a.value
            }, {
              default: H(() => [
                G(h(d.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
              ]),
              _: 1
            }, 8, ["tone", "busy"])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 40, Ex));
  }
}, Ax = (e) => () => we(Js, { t: e, depth: 2, anchor: "cities" }), Tx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ax
}, Symbol.toStringTag, { value: "Module" })), Vx = Kt("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), Rx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Vx
}, Symbol.toStringTag, { value: "Module" })), qx = { class: "library" }, Mx = ["data-bytes"], Dx = { dir: "ltr" }, Nx = ["max", "value", "aria-label"], Lx = {
  key: 0,
  class: "resume-media"
}, Fx = ["max", "value", "aria-label"], Ux = ["disabled"], Bx = ["disabled"], jx = ["disabled"], zx = {
  key: 2,
  class: "file-actions"
}, Hx = ["disabled"], Wx = ["disabled"], Kx = ["disabled"], _x = ["disabled", "aria-pressed"], Gx = ["disabled"], Jx = { key: 0 }, Yx = { key: 1 }, Xx = { value: "" }, Zx = {
  key: 3,
  role: "alert"
}, Qx = ["disabled"], e$ = ["aria-label"], t$ = ["aria-pressed", "disabled", "onClick"], n$ = { value: "" }, l$ = ["disabled"], a$ = {
  key: 4,
  role: "alert"
}, i$ = { role: "status" }, o$ = { class: "media-cards" }, s$ = ["aria-pressed", "onClick"], r$ = { key: 0 }, u$ = ["src", "alt"], d$ = { key: 2 }, c$ = { key: 5 }, f$ = {
  key: 6,
  class: "pair"
}, v$ = ["disabled"], m$ = ["disabled"], p$ = ["src", "alt"], h$ = ["href"], g$ = {
  key: 1,
  role: "alert"
}, y$ = ["disabled"], b$ = ["disabled"], Qc = /* @__PURE__ */ qe({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = t, l = A([]), a = A([]), i = A(0), o = A(0), s = A(0), u = A(0), d = A(""), r = A(""), c = A(!1), v = A(!1), m = A(""), p = A(""), b = A(!1), w = A(), k = A(), $ = A(""), x = A(!!e.picker), C = (he) => "/media/library/" + he;
    function L(he) {
      return he < 1024 ? he.toLocaleString(e.t("fa", "en")) + " B" : Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        he >= 1073741824 ? he / 1073741824 : he >= 1048576 ? he / 1048576 : he / 1024
      ) + (he >= 1073741824 ? " GiB" : he >= 1048576 ? " MiB" : " KiB");
    }
    async function R(he, le = "GET", fe) {
      const q = await fetch("/api/v1/media" + he, {
        method: le,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": fe instanceof Blob ? "application/octet-stream" : "application/json"
        },
        body: fe,
        cache: "no-store"
      });
      if (!q.ok) throw q.status;
      if (q.status !== 204) return q.json();
    }
    async function N(he) {
      if (!v.value) {
        v.value = !0, m.value = "", p.value = "";
        try {
          await he();
        } catch (le) {
          const fe = {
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
          m.value = fe[Number(le)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          v.value = !1;
        }
      }
    }
    const M = A([]), B = A(!1), W = A(""), ie = A(""), ue = A(!1), pe = U(() => Array.from(new Set(a.value.flatMap((he) => he.split("/").map((le, fe, q) => q.slice(0, fe + 1).join("/")))))), Y = U(() => pe.value.filter((he) => he.split("/").slice(0, -1).join("/") === r.value)), K = U(() => r.value ? r.value.split("/").map((he, le, fe) => fe.slice(0, le + 1).join("/")) : []);
    function ee(he) {
      r.value = $.value = he, d.value = "", c.value = !1, N(() => E());
    }
    function j(he) {
      if (e.picker) return n("pick", he.id);
      if (!B.value) return ce(he);
      M.value = M.value.includes(he) ? M.value.filter((le) => le !== he) : [...M.value, he];
    }
    function P(he) {
      m.value = "", W.value = he, ie.value = he === "rename" ? r.value : he === "create" && r.value ? r.value + "/" : "", ue.value = !0;
    }
    function V() {
      N(async () => {
        const he = W.value === "move";
        await R("?organize=1", "POST", JSON.stringify({
          action: W.value,
          source: he || W.value === "create" ? "" : r.value,
          destination: ie.value.trim(),
          files: he ? M.value.map(({ id: le, revision: fe }) => ({ id: le, revision: fe })) : []
        })), r.value = $.value = W.value === "remove" ? K.value.at(-2) || "" : ie.value.trim(), ue.value = B.value = !1, d.value = "", c.value = !1, await E(), p.value = e.t("تغییرات ذخیره شد.", "Changes saved.");
      });
    }
    async function E(he = 0) {
      const le = await R(
        "?" + new URLSearchParams({
          q: d.value,
          folder: r.value,
          unused: c.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(he)
        })
      );
      M.value = [], l.value = le.files, a.value = le.folders, i.value = le.used, o.value = le.quota, s.value = le.total, u.value = he;
    }
    const I = A(), Q = A(0);
    let Ne = "";
    function Me() {
      location.hash === "#library" && !e.picker && N(() => E());
    }
    Qe(() => window.addEventListener("hashchange", Me)), $t(() => window.removeEventListener("hashchange", Me)), Qe(() => N(async () => {
      await E();
      try {
        const he = await _s(e.picker);
        Ne = he.key, I.value = he.pending;
      } catch {
        Ne = "";
      }
    }));
    function $e() {
      N(async () => {
        await Ii(Ne, I.value, R, () => {
        }, !0), I.value = void 0, k.value = void 0;
      });
    }
    function We() {
      var le;
      const he = ((le = I.value) == null ? void 0 : le.file) || k.value;
      he && N(async () => {
        var z;
        const fe = ((z = I.value) == null ? void 0 : z.params) || { name: he.name, imageOnly: String(!!e.picker), public: String(x.value), folder: $.value };
        if (!I.value && Ne && he.size > 0 && he.size <= 67108864 && crypto.randomUUID)
          try {
            I.value = await Wk(Ne, he, fe);
          } catch {
            Ne = "";
          }
        const q = I.value ? await Ii(Ne, I.value, R, (X) => Q.value = X) : await Oi(() => R("?" + new URLSearchParams(fe), "POST", he));
        I.value = void 0, $.value = fe.folder, d.value = "", r.value = $.value, c.value = !1, k.value = void 0, await E(), p.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + q.name, e.picker && q.thumbnail && n("pick", q.id);
      });
    }
    function ce(he) {
      m.value = "", w.value = { ...he }, b.value = !0;
    }
    async function Ke(he = !1) {
      const le = w.value;
      he && !await gn(e.t("فایل حذف شود؟ ", "Delete file? ") + le.name) || N(async () => {
        await R(
          "/" + le.id,
          he ? "DELETE" : "PUT",
          JSON.stringify({
            name: le.name,
            folder: le.folder,
            public: le.public,
            alt: le.alt,
            revision: le.revision
          })
        ), b.value = !1, await E(), p.value = e.t("انجام شد.", "Done.");
      });
    }
    return (he, le) => (f(), y("div", qx, [
      g("div", {
        class: "media-space",
        "data-bytes": i.value
      }, [
        g("strong", null, h(e.t("فضای مصرف‌شده", "Storage used")), 1),
        g("span", null, h((o.value ? i.value / o.value : 0).toLocaleString(e.t("fa", "en"), { style: "percent", maximumFractionDigits: 3 })), 1),
        g("bdi", Dx, h(L(i.value)) + " / " + h(L(o.value)), 1),
        g("small", null, h(i.value.toLocaleString(e.t("fa", "en"))) + " " + h(e.t("بایت با احتساب پیش‌نمایش‌ها و پیوست‌ها", "bytes including previews and attachments")), 1),
        g("progress", {
          class: rt({ occupied: i.value > 0 }),
          max: o.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 10, Nx)
      ], 8, Mx),
      I.value ? (f(), y("div", Lx, [
        g("bdi", null, h(I.value.file.name), 1),
        g("span", null, h(I.value.params.folder || e.t("ریشه", "Root")) + " · " + h(I.value.params.public === "true" ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")), 1),
        g("progress", {
          max: I.value.file.size,
          value: Q.value,
          "aria-label": e.t("بارگذاری", "Upload")
        }, null, 8, Fx),
        g("button", {
          disabled: v.value,
          onClick: We
        }, h(e.t("ادامهٔ بارگذاری", "Resume upload")), 9, Ux),
        g("button", {
          disabled: v.value,
          onClick: $e
        }, h(e.t("لغو", "Cancel")), 9, Bx)
      ])) : (f(), y("form", {
        key: 1,
        class: "media-tools",
        onSubmit: Ue(We, ["prevent"])
      }, [
        F(Gs, {
          modelValue: k.value,
          "onUpdate:modelValue": le[0] || (le[0] = (fe) => k.value = fe),
          disabled: v.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        F(ht, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: $.value,
          "onUpdate:modelValue": le[1] || (le[1] = (fe) => $.value = fe),
          dir: "ltr",
          class: "folder-path",
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? D("", !0) : (f(), _(Hn, {
          key: 0,
          kind: "switch",
          modelValue: x.value,
          "onUpdate:modelValue": le[2] || (le[2] = (fe) => x.value = fe)
        }, {
          default: H(() => [
            G(h(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        g("button", {
          class: "add-action",
          disabled: v.value || !k.value
        }, h(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, jx)
      ], 32)),
      g("small", null, h(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      e.picker ? D("", !0) : (f(), y("div", zx, [
        g("button", {
          class: "add-action",
          disabled: v.value,
          onClick: le[3] || (le[3] = (fe) => P("create"))
        }, h(e.t("پوشهٔ جدید", "New folder")), 9, Hx),
        r.value ? (f(), y("button", {
          key: 0,
          disabled: v.value,
          onClick: le[4] || (le[4] = (fe) => P("rename"))
        }, h(e.t("تغییر مسیر پوشه", "Rename folder")), 9, Wx)) : D("", !0),
        r.value && !Y.value.length && !s.value ? (f(), y("button", {
          key: 1,
          disabled: v.value,
          onClick: le[5] || (le[5] = (fe) => P("remove"))
        }, h(e.t("حذف پوشهٔ خالی", "Remove empty folder")), 9, Kx)) : D("", !0),
        g("button", {
          disabled: v.value,
          "aria-pressed": B.value,
          onClick: le[6] || (le[6] = (fe) => {
            B.value = !B.value, M.value = [];
          })
        }, h(B.value ? e.t("لغو انتخاب", "Cancel") : e.t("انتخاب چند فایل", "Select files")), 9, _x),
        M.value.length ? (f(), y("button", {
          key: 2,
          disabled: v.value,
          onClick: le[7] || (le[7] = (fe) => P("move"))
        }, h(e.t("انتقال", "Move")) + " · " + h(M.value.length.toLocaleString(e.t("fa", "en"))), 9, Gx)) : D("", !0)
      ])),
      F(dn, {
        modelValue: ue.value,
        "onUpdate:modelValue": le[10] || (le[10] = (fe) => ue.value = fe),
        title: e.t("مدیریت پوشه‌ها", "Manage folders")
      }, {
        default: H(() => [
          g("form", {
            class: "staff-card-form",
            onSubmit: Ue(V, ["prevent"])
          }, [
            W.value === "remove" ? (f(), y("p", Jx, [
              G(h(e.t("پوشهٔ خالی حذف شود؟", "Delete empty folder?")) + " ", 1),
              g("bdi", null, h(r.value), 1)
            ])) : W.value === "move" ? (f(), y("label", Yx, [
              G(h(e.t("مقصد", "Destination")), 1),
              F(dt, null, {
                default: H(() => [
                  xe(g("select", {
                    "onUpdate:modelValue": le[8] || (le[8] = (fe) => ie.value = fe),
                    dir: "ltr",
                    class: "folder-path"
                  }, [
                    g("option", Xx, h(e.t("ریشه", "Root")), 1),
                    (f(!0), y(J, null, ve(pe.value, (fe) => (f(), y("option", { key: fe }, h(fe), 1))), 128))
                  ], 512), [
                    [pt, ie.value]
                  ])
                ]),
                _: 1
              })
            ])) : (f(), _(ht, {
              key: 2,
              modelValue: ie.value,
              "onUpdate:modelValue": le[9] || (le[9] = (fe) => ie.value = fe),
              dir: "ltr",
              class: "folder-path",
              label: e.t("مسیر جدید پوشه", "New folder path"),
              required: "",
              maxlength: "180"
            }, null, 8, ["modelValue", "label"])),
            m.value ? (f(), y("p", Zx, h(m.value), 1)) : D("", !0),
            g("button", { disabled: v.value }, h(W.value === "remove" ? e.t("حذف", "Delete") : e.t("ذخیره", "Save")), 9, Qx)
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"]),
      a.value.length ? (f(), y("nav", {
        key: 3,
        class: "folder-strip",
        "aria-label": e.t("پوشه‌ها", "Folders")
      }, [
        (f(!0), y(J, null, ve(["", ...K.value, ...Y.value], (fe) => (f(), y("button", {
          type: "button",
          "aria-pressed": r.value === fe,
          disabled: v.value,
          onClick: (q) => ee(fe)
        }, [
          F(Le, {
            name: "folder-open",
            size: 17
          }),
          G(h(fe.split("/").pop() || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, t$))), 256))
      ], 8, e$)) : D("", !0),
      g("form", {
        class: "media-tools media-search",
        onSubmit: le[15] || (le[15] = Ue((fe) => N(() => E()), ["prevent"]))
      }, [
        F(ht, {
          modelValue: d.value,
          "onUpdate:modelValue": le[11] || (le[11] = (fe) => d.value = fe),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        g("label", null, [
          G(h(e.t("پوشه", "Folder")), 1),
          F(dt, null, {
            default: H(() => [
              xe(g("select", {
                "onUpdate:modelValue": le[12] || (le[12] = (fe) => r.value = fe),
                onChange: le[13] || (le[13] = (fe) => ee(r.value))
              }, [
                g("option", n$, h(e.t("همه", "All")), 1),
                (f(!0), y(J, null, ve(pe.value, (fe) => (f(), y("option", { key: fe }, h(fe), 1))), 128))
              ], 544), [
                [pt, r.value]
              ])
            ]),
            _: 1
          })
        ]),
        F(Hn, {
          modelValue: c.value,
          "onUpdate:modelValue": le[14] || (le[14] = (fe) => c.value = fe)
        }, {
          default: H(() => [
            G(h(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        g("button", { disabled: v.value }, h(e.t("جست‌وجو در رسانه", "Find media")), 9, l$)
      ], 32),
      m.value && !b.value && !ue.value ? (f(), y("p", a$, h(m.value), 1)) : D("", !0),
      g("p", i$, h(v.value ? e.t("در حال پردازش…", "Working…") : p.value), 1),
      g("div", o$, [
        (f(!0), y(J, null, ve(l.value, (fe) => (f(), y("button", {
          key: fe.id,
          type: "button",
          class: "asset",
          "aria-pressed": B.value ? M.value.includes(fe) : void 0,
          onClick: (q) => j(fe)
        }, [
          B.value ? (f(), y("span", r$, h(M.value.includes(fe) ? e.t("✓ انتخاب شد", "✓ Selected") : e.t("انتخاب", "Select")), 1)) : D("", !0),
          fe.thumbnail ? (f(), y("img", {
            key: 1,
            src: C(fe.id) + "?thumb=1",
            alt: fe.alt,
            loading: "lazy"
          }, null, 8, u$)) : (f(), y("bdi", d$, h(fe.mime), 1)),
          le[25] || (le[25] = G()),
          g("bdi", null, h(fe.name), 1),
          g("small", null, h(fe.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + h(L(fe.size + fe.thumbnail)) + " · " + h(fe.references) + " " + h(e.t("ارجاع", "links")), 1)
        ], 8, s$))), 128))
      ]),
      !s.value && !v.value ? (f(), y("p", c$, h(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : D("", !0),
      s.value > 30 ? (f(), y("div", f$, [
        g("button", {
          type: "button",
          disabled: !u.value,
          onClick: le[16] || (le[16] = (fe) => N(() => E(u.value - 30)))
        }, h(e.t("قبلی", "Previous")), 9, v$),
        g("button", {
          type: "button",
          disabled: u.value + 30 >= s.value,
          onClick: le[17] || (le[17] = (fe) => N(() => E(u.value + 30)))
        }, h(e.t("بعدی", "Next")), 9, m$)
      ])) : D("", !0),
      F(dn, {
        modelValue: b.value,
        "onUpdate:modelValue": le[24] || (le[24] = (fe) => b.value = fe),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: H(() => [
          w.value ? (f(), y("form", {
            key: 0,
            onSubmit: le[23] || (le[23] = Ue((fe) => Ke(), ["prevent"]))
          }, [
            g("bdi", null, h(w.value.id), 1),
            w.value.thumbnail ? (f(), y("img", {
              key: 0,
              src: C(w.value.id) + "?thumb=1",
              alt: w.value.alt
            }, null, 8, p$)) : D("", !0),
            F(ht, {
              required: "",
              modelValue: w.value.name,
              "onUpdate:modelValue": le[18] || (le[18] = (fe) => w.value.name = fe),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            F(ht, {
              modelValue: w.value.folder,
              "onUpdate:modelValue": le[19] || (le[19] = (fe) => w.value.folder = fe),
              dir: "ltr",
              class: "folder-path",
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            F(ht, {
              modelValue: w.value.alt,
              "onUpdate:modelValue": le[20] || (le[20] = (fe) => w.value.alt = fe),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            F(Hn, {
              modelValue: w.value.public,
              "onUpdate:modelValue": le[21] || (le[21] = (fe) => w.value.public = fe),
              disabled: !!w.value.references
            }, {
              default: H(() => [
                G(h(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            g("a", {
              href: C(w.value.id) + "?download=1"
            }, h(e.t("دریافت فایل", "Download")), 9, h$),
            m.value ? (f(), y("p", g$, h(m.value), 1)) : D("", !0),
            g("button", { disabled: v.value }, h(e.t("ذخیرهٔ فایل", "Save file")), 9, y$),
            g("button", {
              class: "link",
              type: "button",
              disabled: v.value || !!w.value.references,
              onClick: le[22] || (le[22] = (fe) => Ke(!0))
            }, h(e.t("حذف فایل", "Delete file")), 9, b$)
          ], 32)) : D("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), Pi = /* @__PURE__ */ qe({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = A(!1), l = t, a = document.body.dataset.media !== "false";
    return (i, o) => a ? (f(), y(J, { key: 0 }, [
      g("button", {
        type: "button",
        class: "link",
        onClick: o[0] || (o[0] = (s) => n.value = !0)
      }, h(e.label), 1),
      (f(), _(Ui, { to: "body" }, [
        F(dn, {
          modelValue: n.value,
          "onUpdate:modelValue": o[2] || (o[2] = (s) => n.value = s),
          title: e.label
        }, {
          default: H(() => [
            n.value ? (f(), _(Qc, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: o[1] || (o[1] = (s) => {
                l("pick", s), n.value = !1;
              })
            }, null, 8, ["t"])) : D("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64)) : D("", !0);
  }
}), k$ = ["id"], w$ = ["aria-pressed", "onClick"], C$ = { class: "pub-grid" }, S$ = ["placeholder", "aria-label"], x$ = { class: "pub-line" }, $$ = { key: 0 }, E$ = ["onClick", "aria-pressed"], O$ = ["title"], I$ = {
  key: 0,
  "aria-hidden": "true"
}, P$ = ["value"], A$ = { key: 0 }, T$ = { key: 0 }, V$ = { class: "pub-line" }, R$ = ["aria-label"], q$ = {
  key: 0,
  class: "pub-check"
}, M$ = ["onUpdate:modelValue"], D$ = ["value"], N$ = { class: "pub-line" }, L$ = ["src"], F$ = ["onClick"], U$ = { key: 6 }, B$ = { class: "pub-line" }, j$ = ["onUpdate:modelValue", "aria-label"], z$ = { class: "pub-check" }, H$ = ["disabled"], W$ = ["href"], K$ = ["disabled"], _$ = {
  role: "status",
  "aria-live": "polite"
}, ef = /* @__PURE__ */ qe({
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
    }, a = {
      header: e.t("بالای سایت", "Header"),
      mobile: e.t("موبایل", "Mobile"),
      account: e.t("حساب", "Account"),
      footer: e.t("پایین سایت", "Footer")
    }, i = A([]), o = A([]), s = A([]), u = A([]), d = A({}), r = A("page"), c = A("header"), v = A(!1), m = A(""), p = A(""), b = A(""), w = A(""), k = A({}), $ = A({}), x = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function C(P) {
      const V = P ? { ...i.value.find((E) => E.id === P.id) || P } : t ? {
        location: c.value,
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
        ...V
      }, w.value = (V.tags || []).join("، ");
      for (const E of Object.keys(x)) {
        const I = V[E] ? new Date(V[E]) : null, Q = I ? new Date(I.getTime() - I.getTimezoneOffset() * 6e4).toISOString() : "";
        k.value[E] = Q.slice(0, 10), $.value[E] = Q.slice(11, 16) || "00:00";
      }
    }
    C();
    async function L(P, V = "GET", E) {
      const I = await fetch(P, {
        method: V,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: E ? JSON.stringify(E) : void 0
      });
      if (!I.ok)
        throw new Error(
          I.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : I.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return I.status === 204 ? null : I.json();
    }
    async function R(P) {
      if (!v.value) {
        v.value = !0, m.value = "";
        try {
          await P();
        } catch (V) {
          m.value = V.message;
        } finally {
          v.value = !1;
        }
      }
    }
    async function N() {
      const [P, V, E] = await Promise.all([
        L(n),
        L("/api/v1/catalog/taxonomy"),
        t ? L("/api/v1/content") : null
      ]);
      i.value = P, s.value = V.terms, o.value = E || P, await M();
    }
    async function M() {
      const P = await L(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(b.value)
      ), V = u.value.filter(
        (E) => {
          var I;
          return d.value.target === E.id || ((I = d.value.products) == null ? void 0 : I.includes(E.id));
        }
      );
      u.value = [
        ...new Map([...V, ...P].map((E) => [E.id, E])).values()
      ];
    }
    function B(P) {
      t ? c.value = P : r.value = P, p.value = "", m.value = "", C();
    }
    const W = U(
      () => i.value.filter(
        (P) => t ? P.location === c.value : P.kind === r.value
      )
    );
    function ie(P, V) {
      const E = [P.title || P.name];
      let I = P.parent;
      for (; I && E.length < 10; ) {
        const Q = V.find((Ne) => Ne.id === I);
        if (!Q) break;
        E.unshift(Q.title || Q.name), I = Q.parent;
      }
      return E.join(" / ");
    }
    const ue = U(() => {
      const P = t ? W.value : i.value.filter((Me) => Me.kind === "category"), V = /* @__PURE__ */ new Map(), E = new Set(P.map((Me) => Me.id));
      for (const Me of P) {
        const $e = E.has(Me.parent) ? Me.parent : "";
        V.has($e) || V.set($e, []), V.get($e).push(Me);
      }
      const I = [], Q = /* @__PURE__ */ new Set();
      function Ne(Me, $e, We) {
        for (const ce of (V.get(Me) || []).sort((Ke, he) => Ke.position - he.position || Ke.title.localeCompare(he.title, "fa"))) {
          if (Q.has(ce.id)) continue;
          Q.add(ce.id);
          const Ke = We || ce.id === d.value.id;
          I.push({ ...ce, depth: $e, omit: Ke, label: ie(ce, P), branch: V.has(ce.id) }), Ne(ce.id, $e + 1, Ke);
        }
      }
      return Ne("", 0, !1), I;
    }), pe = U(() => ue.value.filter((P) => !P.omit)), Y = U(() => (t || r.value === "category" ? ue.value : W.value.map((V) => ({ ...V, label: ie(V, i.value), depth: 0 }))).filter((V) => Xt(V.label).includes(Xt(p.value))));
    function K(P) {
      const V = P === "product" ? u.value : P === "brand" || P === "category" ? s.value.filter((I) => I.kind === P) : o.value.filter(
        (I) => I.kind === (P === "topic" ? "category" : P)
      ), E = V.map((I) => ({ value: I.id, label: ie(I, V) }));
      if (P === "product")
        for (const I of t ? [d.value.target] : d.value.products || [])
          I && !E.some((Q) => Q.value === I) && E.push({
            value: I,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + I.slice(0, 8)
          });
      return E;
    }
    async function ee(P = !1) {
      if (!P && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        m.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const V = { ...d.value };
      delete V.label, !(P && !await gn(e.t("این مورد حذف شود؟", "Delete this entry?"))) && R(async () => {
        if (!t) {
          V.tags = w.value.split(/[,،]/).map((E) => E.trim()).filter(Boolean);
          for (const E of Object.keys(x))
            V[E] = k.value[E] ? (/* @__PURE__ */ new Date(
              k.value[E] + "T" + ($.value[E] || "00:00")
            )).toISOString() : null;
        }
        await L(
          n + (V.id ? "/" + V.id : ""),
          P ? "DELETE" : V.id ? "PUT" : "POST",
          P ? { revision: V.revision } : V
        ), C(), await N(), m.value = P ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function j(P) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[P.kind] + "/" + encodeURIComponent(P.slug);
    }
    return (P, V) => (f(), y("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: V[25] || (V[25] = Ue((E) => E.target.open && R(N), ["self"]))
    }, [
      g("summary", null, h(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      g("nav", null, [
        (f(!0), y(J, null, ve(t ? a : l, (E, I) => (f(), y("button", {
          "aria-pressed": I === (t ? c.value : r.value),
          onClick: (Q) => B(String(I))
        }, h(E), 9, w$))), 256))
      ]),
      g("div", C$, [
        g("div", null, [
          xe(g("input", {
            type: "search",
            "onUpdate:modelValue": V[0] || (V[0] = (E) => p.value = E),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, S$), [
            [Ze, p.value]
          ]),
          g("div", x$, [
            g("button", {
              class: "link",
              onClick: V[1] || (V[1] = (E) => C())
            }, h(e.t("＋ مورد جدید", "New entry")), 1),
            g("button", {
              class: "link",
              onClick: V[2] || (V[2] = (E) => R(N))
            }, h(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !Y.value.length && !v.value ? (f(), y("p", $$, h(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : D("", !0),
          g("ul", null, [
            (f(!0), y(J, null, ve(Y.value, (E) => (f(), y("li", {
              key: E.id,
              class: rt({ child: E.depth }),
              style: on({ paddingInlineStart: Math.min(E.depth, 5) * 14 + "px" })
            }, [
              g("button", {
                type: "button",
                class: "link",
                onClick: (I) => C(E),
                "aria-pressed": d.value.id === E.id
              }, [
                g("bdi", {
                  title: E.label
                }, [
                  E.depth ? (f(), y("span", I$, "↳ ")) : D("", !0),
                  G(h(E.depth && !p.value ? E.title : E.label), 1)
                ], 8, O$),
                g("small", null, h(E.published ? E.start && Date.parse(E.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : E.end && Date.parse(E.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, E$)
            ], 6))), 128))
          ])
        ]),
        (f(), y("form", {
          onSubmit: V[24] || (V[24] = Ue((E) => ee(), ["prevent"])),
          key: d.value.id || r.value + c.value
        }, [
          g("label", null, [
            G(h(e.t("عنوان", "Title")), 1),
            xe(g("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": V[3] || (V[3] = (E) => d.value.title = E),
              dir: "auto"
            }, null, 512), [
              [Ze, d.value.title]
            ])
          ]),
          t ? (f(), y(J, { key: 0 }, [
            g("label", null, [
              G(h(e.t("نوع مقصد", "Destination type")), 1),
              F(dt, null, {
                default: H(() => [
                  xe(g("select", {
                    name: "destination",
                    "onUpdate:modelValue": V[4] || (V[4] = (E) => d.value.kind = E),
                    onChange: V[5] || (V[5] = (E) => {
                      d.value.target = "", d.value.auto = !1;
                    })
                  }, [
                    (f(), y(J, null, ve(l, (E, I) => g("option", { value: I }, h(E), 9, P$)), 64))
                  ], 544), [
                    [pt, d.value.kind]
                  ])
                ]),
                _: 1
              })
            ]),
            d.value.kind === "link" ? (f(), y("label", A$, [
              G(h(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              xe(g("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": V[6] || (V[6] = (E) => d.value.target = E),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [Ze, d.value.target]
              ])
            ])) : D("", !0)
          ], 64)) : (f(), y(J, { key: 1 }, [
            g("label", null, [
              G(h(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              xe(g("input", {
                name: "slug",
                "onUpdate:modelValue": V[7] || (V[7] = (E) => d.value.slug = E),
                dir: "auto"
              }, null, 512), [
                [Ze, d.value.slug]
              ])
            ]),
            r.value === "banner" ? (f(), y("label", T$, [
              G(h(e.t("پیوند بنر", "Banner URL")), 1),
              xe(g("input", {
                dir: "ltr",
                "onUpdate:modelValue": V[8] || (V[8] = (E) => d.value.link = E)
              }, null, 512), [
                [Ze, d.value.link]
              ])
            ])) : (f(), y(J, { key: 1 }, [
              g("label", null, [
                G(h(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                xe(g("textarea", {
                  "onUpdate:modelValue": V[9] || (V[9] = (E) => d.value.summary = E),
                  rows: "2"
                }, null, 512), [
                  [Ze, d.value.summary]
                ])
              ]),
              g("label", null, [
                G(h(e.t("متن", "Body")), 1),
                xe(g("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": V[10] || (V[10] = (E) => d.value.body = E),
                  rows: "6"
                }, null, 512), [
                  [Ze, d.value.body]
                ])
              ])
            ], 64)),
            r.value === "article" ? (f(), y(J, { key: 2 }, [
              g("label", null, [
                G(h(e.t("نویسنده", "Author")), 1),
                xe(g("input", {
                  "onUpdate:modelValue": V[11] || (V[11] = (E) => d.value.author = E)
                }, null, 512), [
                  [Ze, d.value.author]
                ])
              ]),
              g("label", null, [
                G(h(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                xe(g("input", {
                  "onUpdate:modelValue": V[12] || (V[12] = (E) => w.value = E)
                }, null, 512), [
                  [Ze, w.value]
                ])
              ])
            ], 64)) : D("", !0)
          ], 64)),
          t || r.value === "category" || r.value === "article" ? (f(), _(jn, {
            key: 2,
            searchable: "",
            modelValue: d.value.parent,
            "onUpdate:modelValue": V[13] || (V[13] = (E) => d.value.parent = E),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...pe.value.map((E) => ({ label: E.label, value: E.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : D("", !0),
          (t ? d.value.kind === "product" : ["collection", "article", "page"].includes(r.value)) ? (f(), y(J, { key: 3 }, [
            g("div", V$, [
              xe(g("input", {
                "onUpdate:modelValue": V[14] || (V[14] = (E) => b.value = E),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: V[15] || (V[15] = xt(Ue((E) => R(M), ["prevent"]), ["enter"]))
              }, null, 40, R$), [
                [Ze, b.value]
              ]),
              g("button", {
                type: "button",
                class: "link",
                onClick: V[16] || (V[16] = (E) => R(M))
              }, h(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? D("", !0) : (f(), _(jn, {
              key: 0,
              modelValue: d.value.products,
              "onUpdate:modelValue": V[17] || (V[17] = (E) => d.value.products = E),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: K("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : D("", !0),
          t && !["group", "link"].includes(d.value.kind) ? (f(), y(J, { key: 4 }, [
            F(jn, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: d.value.target,
              "onUpdate:modelValue": V[18] || (V[18] = (E) => d.value.target = E),
              options: K(d.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(d.value.kind) ? (f(), y("label", q$, [
              xe(g("input", {
                type: "checkbox",
                "onUpdate:modelValue": V[19] || (V[19] = (E) => d.value.auto = E)
              }, null, 512), [
                [pi, d.value.auto]
              ]),
              G(h(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : D("", !0)
          ], 64)) : D("", !0),
          !t && r.value === "collection" ? (f(), y(J, { key: 5 }, [
            (f(), y(J, null, ve(["category", "brand"], (E) => g("label", null, [
              G(h(E === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              F(dt, null, {
                default: H(() => [
                  xe(g("select", {
                    "onUpdate:modelValue": (I) => d.value[E] = I
                  }, [
                    V[26] || (V[26] = g("option", { value: "" }, "—", -1)),
                    (f(!0), y(J, null, ve(K(E), (I) => (f(), y("option", {
                      value: I.value
                    }, h(I.label), 9, D$))), 256))
                  ], 8, M$), [
                    [pt, d.value[E]]
                  ])
                ]),
                _: 2
              }, 1024)
            ])), 64)),
            g("label", null, [
              G(h(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              xe(g("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": V[20] || (V[20] = (E) => d.value.maxPrice = E)
              }, null, 512), [
                [
                  Ze,
                  d.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : D("", !0),
          (f(!0), y(J, null, ve(t ? ["image", "icon"] : r.value === "banner" ? ["image", "mobile"] : ["image"], (E) => (f(), y("div", N$, [
            d.value[E] ? (f(), y("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + d.value[E] + "?thumb=1",
              alt: ""
            }, null, 8, L$)) : D("", !0),
            F(Pi, {
              t: e.t,
              label: E === "icon" ? e.t("انتخاب آیکون", "Pick icon") : E === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (I) => d.value[E] = I
            }, null, 8, ["t", "label", "onPick"]),
            d.value[E] ? (f(), y("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (I) => d.value[E] = ""
            }, h(e.t("برداشتن", "Remove")), 9, F$)) : D("", !0)
          ]))), 256)),
          g("label", null, [
            G(h(e.t("ترتیب", "Position")), 1),
            xe(g("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": V[21] || (V[21] = (E) => d.value.position = E),
              required: ""
            }, null, 512), [
              [
                Ze,
                d.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? D("", !0) : (f(), y("details", U$, [
            g("summary", null, h(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (f(), y(J, null, ve(x, (E, I) => g("div", B$, [
              F(Ei, {
                modelValue: k.value[I],
                "onUpdate:modelValue": (Q) => k.value[I] = Q,
                label: E,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              xe(g("input", {
                type: "time",
                "onUpdate:modelValue": (Q) => $.value[I] = Q,
                "aria-label": E
              }, null, 8, j$), [
                [Ze, $.value[I]]
              ])
            ])), 64))
          ])),
          g("label", z$, [
            xe(g("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": V[22] || (V[22] = (E) => d.value.published = E)
            }, null, 512), [
              [pi, d.value.published]
            ]),
            G(h(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          g("button", { disabled: v.value }, h(e.t("ذخیره تغییرها", "Save entry")), 9, H$),
          !t && d.value.id && d.value.published && r.value !== "banner" ? (f(), y("a", {
            key: 7,
            href: j(d.value),
            target: "_blank",
            rel: "noopener"
          }, h(e.t("مشاهده در فروشگاه", "Open storefront")), 9, W$)) : D("", !0),
          d.value.id ? (f(), y("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: v.value,
            onClick: V[23] || (V[23] = (E) => ee(!0))
          }, h(e.t("حذف مورد", "Delete entry")), 9, K$)) : D("", !0),
          g("p", _$, h(v.value ? e.t("در حال دریافت…", "Loading…") : m.value), 1)
        ], 32))
      ])
    ], 40, k$));
  }
}), G$ = (e) => () => we(ef, { t: e, module: "content" }), J$ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: G$
}, Symbol.toStringTag, { value: "Module" })), Y$ = Kt("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), X$ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Y$
}, Symbol.toStringTag, { value: "Module" })), Z$ = Kt("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), Q$ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Z$
}, Symbol.toStringTag, { value: "Module" })), eE = Kt("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), tE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: eE
}, Symbol.toStringTag, { value: "Module" })), nE = Kt("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), lE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: nE
}, Symbol.toStringTag, { value: "Module" })), aE = (e) => {
  const t = A(!1);
  return () => we("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (n) => t.value = n.target.open
  }, [
    we("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? we(Qc, { t: e }) : null
  ]);
}, iE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: aE
}, Symbol.toStringTag, { value: "Module" })), oE = Kt("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), sE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: oE
}, Symbol.toStringTag, { value: "Module" })), rE = (e) => () => we(Js, { t: e, depth: 0, anchor: "locations" }), uE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: rE
}, Symbol.toStringTag, { value: "Module" })), dE = Kt("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), cE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dE
}, Symbol.toStringTag, { value: "Module" })), fE = (e) => () => we(ef, { t: e, module: "navigation" }), vE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: fE
}, Symbol.toStringTag, { value: "Module" })), mE = Kt("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), pE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mE
}, Symbol.toStringTag, { value: "Module" })), hE = Kt("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), gE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: hE
}, Symbol.toStringTag, { value: "Module" })), yE = Kt("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), bE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yE
}, Symbol.toStringTag, { value: "Module" })), kE = { class: "place-actions" }, wE = {
  __name: "ProductGrid",
  props: ["rows", "t"],
  emits: ["edit", "remove"],
  setup(e) {
    var m, p;
    const t = e;
    function n() {
      window.location.hash = "products-new";
    }
    const l = document.documentElement.lang, a = new Intl.NumberFormat(l), i = document.body.dataset.unit === "IRT", o = [
      { key: "title", label: t.t("نام کالا", "Product"), width: 240 },
      { key: "code", label: t.t("کد کالا", "SKU"), width: 126 },
      { key: "price", label: i ? t.t("قیمت (تومان)", "Price (IRT)") : t.t("قیمت (ریال)", "Price (IRR)"), width: 145 },
      { key: "stock", label: t.t("موجودی", "Stock"), width: 105 },
      { key: "state", label: t.t("وضعیت", "Status"), width: 115 },
      { key: "barcode", label: t.t("بارکد", "Barcode"), width: 130 }
    ], s = new Set((p = (m = document.querySelector("#app")) == null ? void 0 : m.dataset.pages) == null ? void 0 : p.split(/\s+/)), u = A({}), d = A({});
    s.has("popular") && o.splice(4, 0, { key: "likes", label: t.t("علاقه‌مندی", "Saved"), width: 105 });
    function r(b, w) {
      location.hash = w + "?item=" + encodeURIComponent(b.id);
    }
    async function c(b) {
      var $, x;
      const w = b.filter((C) => !(C.id in u.value)).map((C) => C.id);
      if (s.has("popular") && w.length) {
        for (const C of w) u.value[C] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams(w.map((C) => ["item", C]))).then((C) => C.ok ? C.json() : null).then((C) => {
          if (C != null && C.counts) for (const L of w) u.value[L] = C.counts[L] ?? 0;
        }).catch(() => {
        });
      }
      const k = new URLSearchParams();
      for (const C of b) !C.photo && !(C.id in d.value) && (d.value[C.id] = null, k.append("preview", C.id));
      if (k.size)
        try {
          const C = await fetch("/api/v1/catalog/variants?" + k);
          if (!C.ok) throw Error();
          for (const L of (await C.json()).rows) d.value[L.item.id] = ((x = ($ = L.images) == null ? void 0 : $[0]) == null ? void 0 : x.url) || null;
        } catch {
        }
    }
    const v = U(() => t.rows.map((b) => {
      var w, k;
      return {
        likes: u.value[b.item.id] ?? "—",
        id: b.item.id,
        title: b.item.title,
        code: b.item.code,
        price: b.price / (i ? 10 : 1),
        stock: b.item.totalInventory,
        barcode: b.item.barcode,
        photo: ((k = (w = b.images) == null ? void 0 : w[0]) == null ? void 0 : k.url) || d.value[b.item.id],
        state: b.item.isActive ? b.item.isSellable ? b.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: b
      };
    }));
    return (b, w) => (f(), _(wl, {
      "action-width": 198,
      onVisible: c,
      rows: v.value,
      columns: o,
      locale: S(l),
      "row-key": "id",
      "image-key": "photo",
      "image-alt-key": "title",
      title: e.t("کالاها و تنوع‌ها", "Products and variants"),
      views: ["table", "cards"],
      "storage-key": "catalog-products",
      features: { actions: !0, filters: !0, hide: !0, persist: !0, density: !0, reorder: !0, pin: !0 }
    }, {
      toolbar: H(() => [
        F(st, {
          class: "add-action",
          onClick: w[0] || (w[0] = (k) => n())
        }, {
          default: H(() => [
            G(h(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": H(({ row: k }) => [
        g("span", {
          class: rt(["state-chip", k.source.item.isActive && k.source.item.isSellable && k.stock > 0 ? "success" : "warning"])
        }, h(k.state), 3)
      ]),
      "cell-price": H(({ value: k }) => [
        G(h(S(a).format(k)), 1)
      ]),
      "cell-stock": H(({ value: k }) => [
        G(h(S(a).format(k)), 1)
      ]),
      actions: H(({ row: k }) => [
        g("div", kE, [
          S(s).has("ratings") ? (f(), _(zt, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: ($) => r(k, "ratings")
          }, null, 8, ["label", "onClick"])) : D("", !0),
          S(s).has("reviews") ? (f(), _(zt, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: ($) => r(k, "reviews")
          }, null, 8, ["label", "onClick"])) : D("", !0),
          F(zt, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + k.title,
            onClick: ($) => b.$emit("edit", k.source)
          }, null, 8, ["label", "onClick"]),
          F(zt, {
            icon: "trash",
            tone: "danger",
            label: e.t("حذف ", "Delete ") + k.title,
            onClick: ($) => b.$emit("remove", k.source)
          }, null, 8, ["label", "onClick"])
        ])
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function CE(e) {
  const t = A(""), n = A(), l = A([]), a = A([]), i = A(), o = A(""), s = A(!1);
  async function u(m) {
    if (!(s.value || !await gn(e("این قلم حذف شود؟ ", "Delete this item? ") + m.item.title + " · " + m.item.code))) {
      s.value = !0;
      try {
        const p = await fetch("/v1/api/Item/" + encodeURIComponent(m.item.id), { method: "DELETE", headers: { "X-Carvanak": "1", "Content-Type": "application/json" } });
        if (!p.ok) {
          o.value = p.status === 409 ? e("کالا موجودی یا دادهٔ وابسته دارد.", "Item still in use.") : e("حذف انجام نشد. مجوز و وابستگی‌ها را بررسی کنید.", "Could not delete item.");
          return;
        }
        await d(), o.value = e("قلم حذف شد.", "Item deleted.");
      } catch {
        o.value = e("فهرست را دوباره بررسی کنید.", "Reload to verify.");
      } finally {
        s.value = !1;
      }
    }
  }
  async function d() {
    const m = await fetch("/api/v1/catalog/variants");
    if (!m.ok) throw Error();
    const p = await m.json();
    l.value = p.rows, a.value = p.units;
  }
  function r() {
    var p;
    const m = location.hash.slice(1);
    if (m === "products" && (i.value = void 0), m.startsWith("products-edit-")) {
      i.value = l.value.find((w) => w.item.id === m.slice(14)), n.value = void 0, t.value = "";
      const b = i.value;
      b && !((p = b.images) != null && p.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(b.item.id)).then((w) => w.json()).then((w) => {
        var k, $, x;
        i.value === b && (t.value = ((x = ($ = (k = w.rows[0]) == null ? void 0 : k.images) == null ? void 0 : $[0]) == null ? void 0 : x.url) || "");
      }).catch(() => {
      });
    }
  }
  window.addEventListener("hashchange", r), window.addEventListener("product-created", async () => {
    try {
      await d(), o.value = e("کالا ثبت شد.", "Product created.");
    } catch {
      o.value = e("فهرست را تازه کنید.", "Refresh the list.");
    }
  }), d().then(r).catch(() => o.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function c(m) {
    m.preventDefault();
    const p = i.value;
    if (!p || s.value) return;
    const b = new FormData(m.target), w = ($) => b.get($) === "" ? null : Number(b.get($)), k = {
      Media: n.value,
      Revision: p.revision,
      Code: b.get("code"),
      Barcode: b.get("barcode") || null,
      IsActive: b.has("active"),
      IsSellable: b.has("sellable"),
      Price: w("price"),
      Stock: w("stock"),
      TaxRate: w("tax"),
      DutyRate: w("duty"),
      PrimaryUnitId: b.get("primary") || null,
      SecondaryUnitId: b.get("secondary") || null,
      UnitsRatio: w("ratio"),
      ConsumerFee: w("consumerFee"),
      Weight: w("weight"),
      Volume: w("volume")
    };
    s.value = !0;
    try {
      const $ = await fetch("/api/v1/catalog/variants/" + p.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(k) });
      if ($.status === 409) {
        o.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!$.ok) throw Error();
      await d(), location.hash = "products", i.value = void 0, o.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      o.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      s.value = !1;
    }
  }
  function v(m) {
    var $, x;
    const p = m.item, b = (C, L, R, N = "number", M = {}) => we("label", [C, we("input", { type: N, name: L, value: R, dir: "ltr", min: 0, step: "any", ...M })]), w = (C, L, R) => we("label", [C, we(dt, {}, () => we("select", { name: L, value: (R == null ? void 0 : R.id) || "" }, [we("option", { value: "" }, "—"), ...a.value.map((N) => we("option", { value: N.id }, N.title))]))]), k = (C, L, R) => we("label", { class: "check" }, [we("input", { type: "checkbox", name: C, checked: R }), L]);
    return we("form", { key: p.id, onSubmit: c }, [
      we("h2", p.title),
      t.value && !(($ = n.value) != null && $.length) ? we("img", { src: t.value, alt: p.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : we("div", { class: "gallery" }, (n.value ?? ((x = m.images) == null ? void 0 : x.map((C) => C.url)) ?? []).map((C, L, R) => we("div", { key: C }, [
        we("img", { src: C, alt: p.title, width: 72, height: 72 }),
        we("button", { type: "button", class: "link", disabled: L === 0, onClick: () => n.value = [C, ...R.filter((N) => N !== C)] }, e("تصویر اصلی", "Cover")),
        we("button", { type: "button", class: "link", onClick: () => n.value = R.filter((N) => N !== C) }, e("برداشتن", "Remove"))
      ]))),
      we(Pi, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (C) => {
        var R;
        const L = n.value ?? ((R = m.images) == null ? void 0 : R.map((N) => N.url)) ?? [];
        n.value = Array.from(/* @__PURE__ */ new Set([...L, "/media/library/" + C]));
      } }),
      we("div", { class: "pair" }, [b(e("کد کالا", "SKU"), "code", p.code, "text", { required: !0 }), b(e("بارکد", "Barcode"), "barcode", p.barcode, "text")]),
      we("div", { class: "pair" }, [b(e("قیمت به ریال", "Price in IRR"), "price", m.price, "number", { required: !0, min: 1, step: 1 }), b(e("موجودی", "Stock"), "stock", p.totalInventory, "number", { required: !0, step: 1 })]),
      we("div", { class: "pair" }, [w(e("واحد اصلی", "Primary unit"), "primary", p.primaryUnit), w(e("واحد دوم", "Secondary unit"), "secondary", p.secondaryUnit)]),
      we("div", { class: "pair" }, [b(e("وزن", "Weight"), "weight", p.weight), b(e("حجم", "Volume"), "volume", p.volume)]),
      b(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", p.consumerFee),
      b(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", p.unitsRatio),
      we("div", { class: "pair" }, [b(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", p.taxRate), b(e("نرخ عوارض", "Duty rate"), "duty", p.dutyRate)]),
      we("div", { class: "pair" }, [k("active", e("فعال", "Active"), p.isActive), k("sellable", e("قابل فروش", "Sellable"), p.isSellable)]),
      we("button", { disabled: s.value }, e("ذخیره تغییرات", "Save changes")),
      we("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", o.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => we("section", { id: "products" }, [
    o.value ? we("p", { role: "status" }, o.value) : null,
    i.value ? v(i.value) : we(wE, { rows: l.value, t: e, onRemove: u, onEdit: (m) => {
      o.value = "", location.hash = "products-edit-" + m.item.id;
    } })
  ]);
}
const SE = "after", xE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: CE,
  placement: SE
}, Symbol.toStringTag, { value: "Module" })), $E = (e) => () => we(Js, { t: e, depth: 1, anchor: "provinces" }), EE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $E
}, Symbol.toStringTag, { value: "Module" })), OE = ["id"], IE = {
  key: 0,
  class: "subject-heading"
}, PE = ["src"], AE = ["href"], TE = { href: "#products" }, VE = {
  key: 1,
  role: "alert"
}, RE = {
  key: 2,
  role: "status"
}, qE = { class: "place-actions" }, ME = { key: 4 }, DE = {
  key: 0,
  role: "alert"
}, NE = ["disabled"], tf = {
  __name: "ModerationGrid",
  props: ["kind", "t"],
  setup(e) {
    const t = e.kind === "reviews", n = "/checkout/api/" + (t ? "moderation" : "ratings/pending"), l = t ? e.t("بررسی دیدگاه‌ها", "Reviews") : e.t("بررسی امتیازها", "Ratings"), a = A([]), i = A(!1), o = A(""), s = A(""), u = A(), d = A(""), r = A(!1), c = A(), v = [
      { key: "title", label: e.t("محصول", "Product"), width: 210 },
      { key: "code", label: e.t("کد", "Code"), width: 110 },
      ...t ? [{ key: "author", label: e.t("مشتری", "Customer"), width: 150 }, { key: "text", label: e.t("دیدگاه", "Review"), width: 260 }, { key: "reply", label: e.t("پاسخ", "Reply"), width: 190 }] : [{ key: "score", label: e.t("امتیاز", "Rating"), width: 140 }]
    ];
    let m = 0;
    async function p() {
      var C, L;
      const [w, k] = location.hash.slice(1).split("?"), $ = ++m;
      if (w !== e.kind) return;
      const x = s.value = new URLSearchParams(k).get("item") || "";
      i.value = !0, o.value = "", a.value = [], u.value = null;
      try {
        const R = await nt(n + "?authors=1&item=" + encodeURIComponent(x)), N = t ? R.reviews : R, M = new Set(N.map((ie) => t ? ie.item : ie.kind === "product" ? ie.key : null).filter(Boolean));
        x && M.add(x);
        const B = new URLSearchParams();
        for (const ie of M) B.append("preview", ie);
        const W = /* @__PURE__ */ new Map();
        if (B.size) {
          const ie = await nt("/api/v1/catalog/variants?" + B).catch(() => null);
          for (const ue of (ie == null ? void 0 : ie.rows) || []) W.set(ue.item.id, { title: ue.item.title, code: ue.item.code, photo: (L = (C = ue.images) == null ? void 0 : C[0]) == null ? void 0 : L.url });
        }
        if ($ !== m) return;
        u.value = W.get(x), a.value = N.map((ie, ue) => {
          var pe, Y, K, ee;
          return { ...ie, ...W.get(ie.item || ie.key) || { title: ((Y = (pe = R.items) == null ? void 0 : pe[ue]) == null ? void 0 : Y.name) || (ie.kind === "seller" ? e.t("فروشگاه", "Store") : e.t("کالای خارج از دسترس", "Unavailable product")), code: ((ee = (K = R.items) == null ? void 0 : K[ue]) == null ? void 0 : ee.code) || "–" }, author: ie.author || e.t("مشتری", "Customer"), score: "★".repeat(ie.stars || 0) };
        }), x || window.dispatchEvent(new CustomEvent(e.kind + "-count", { detail: N.length }));
      } catch {
        $ === m && (o.value = e.t("صف بررسی در دسترس نیست.", "Queue unavailable."));
      } finally {
        $ === m && (i.value = !1);
      }
    }
    async function b(w, k) {
      if (!(i.value || k === !1 && !await gn(e.t("این مورد رد شود؟", "Reject this entry?")))) {
        i.value = !0, o.value = "";
        try {
          await nt(n + "/" + w.id, "put", k === void 0 ? { reply: d.value.trim() } : { approve: k }), r.value = !1, await p();
        } catch {
          o.value = e.t("تغییر ثبت نشد. دوباره تلاش کنید.", "Could not save.");
        } finally {
          i.value = !1;
        }
      }
    }
    return Qe(() => {
      window.addEventListener("hashchange", p), p();
    }), $t(() => {
      m++, window.removeEventListener("hashchange", p);
    }), (w, k) => {
      var $, x, C;
      return f(), y("section", { id: e.kind }, [
        g("h2", null, h(S(l)), 1),
        s.value ? (f(), y("div", IE, [
          ($ = u.value) != null && $.photo ? (f(), y("img", {
            key: 0,
            src: u.value.photo,
            alt: "",
            width: "50",
            height: "50"
          }, null, 8, PE)) : D("", !0),
          g("strong", null, h((x = u.value) == null ? void 0 : x.title) + " · " + h((C = u.value) == null ? void 0 : C.code), 1),
          g("a", {
            href: "#" + e.kind
          }, h(e.t("همه", "All")), 9, AE),
          g("a", TE, h(e.t("بازگشت به کالاها", "Products")), 1)
        ])) : D("", !0),
        o.value && !r.value ? (f(), y("p", VE, h(o.value), 1)) : i.value ? (f(), y("p", RE, h(e.t("در حال دریافت…", "Loading…")), 1)) : a.value.length ? (f(), _(wl, {
          key: 3,
          columns: v,
          rows: a.value,
          title: S(l),
          "row-key": "id",
          "action-width": 145,
          features: { actions: !0, filters: !0 },
          locale: e.t("fa", "en"),
          views: ["table", "cards"],
          "image-key": "photo",
          "image-alt-key": "title"
        }, {
          actions: H(({ row: L }) => [
            g("div", qE, [
              t ? (f(), _(zt, {
                key: 0,
                icon: "reply",
                label: e.t("پاسخ", "Reply"),
                onClick: (R) => {
                  c.value = L, d.value = L.reply || "", r.value = !0;
                }
              }, null, 8, ["label", "onClick"])) : D("", !0),
              F(zt, {
                icon: "check",
                tone: "success",
                label: e.t("انتشار", "Publish"),
                onClick: (R) => b(L, !0)
              }, null, 8, ["label", "onClick"]),
              F(zt, {
                icon: "x",
                tone: "danger",
                label: e.t("رد", "Reject"),
                onClick: (R) => b(L, !1)
              }, null, 8, ["label", "onClick"])
            ])
          ]),
          _: 1
        }, 8, ["rows", "title", "locale"])) : (f(), y("p", ME, h(e.t("موردی در انتظار بررسی نیست.", "Queue empty.")), 1)),
        t ? (f(), _(dn, {
          key: 5,
          modelValue: r.value,
          "onUpdate:modelValue": k[2] || (k[2] = (L) => r.value = L),
          title: e.t("پاسخ به دیدگاه", "Reply to review")
        }, {
          default: H(() => {
            var L;
            return [
              g("form", {
                class: "reply-editor",
                onSubmit: k[1] || (k[1] = Ue((R) => b(c.value), ["prevent"]))
              }, [
                g("blockquote", null, h((L = c.value) == null ? void 0 : L.text), 1),
                g("label", null, [
                  G(h(e.t("پاسخ تا زمان انتشار فقط برای نویسنده دیده می‌شود.", "Only the author sees this until publication.")), 1),
                  xe(g("textarea", {
                    required: "",
                    maxlength: "1000",
                    "onUpdate:modelValue": k[0] || (k[0] = (R) => d.value = R)
                  }, null, 512), [
                    [Ze, d.value]
                  ])
                ]),
                o.value ? (f(), y("p", DE, h(o.value), 1)) : D("", !0),
                g("button", {
                  class: "add-action",
                  disabled: i.value || !d.value.trim()
                }, h(e.t("ثبت پاسخ", "Save reply")), 9, NE)
              ], 32)
            ];
          }),
          _: 1
        }, 8, ["modelValue", "title"])) : D("", !0)
      ], 8, OE);
    };
  }
}, LE = {
  __name: "Ratings",
  props: ["t"],
  setup(e) {
    return (t, n) => (f(), _(tf, {
      t: e.t,
      kind: "ratings"
    }, null, 8, ["t"]));
  }
}, FE = (e) => () => we(LE, { t: e }), UE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: FE
}, Symbol.toStringTag, { value: "Module" })), BE = Kt("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), jE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: BE
}, Symbol.toStringTag, { value: "Module" })), zE = {
  __name: "Reviews",
  props: ["t"],
  setup(e) {
    return (t, n) => (f(), _(tf, {
      t: e.t,
      kind: "reviews"
    }, null, 8, ["t"]));
  }
}, HE = (e) => () => we(zE, { t: e }), WE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: HE
}, Symbol.toStringTag, { value: "Module" })), KE = Kt("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), _E = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: KE
}, Symbol.toStringTag, { value: "Module" })), GE = {
  key: 0,
  class: "resource-bar"
}, JE = ["value", "disabled", "aria-label"], YE = ["value"], XE = ["disabled"], ZE = {
  key: 1,
  class: "term-heading"
}, QE = ["aria-label"], eO = {
  key: 2,
  role: "alert"
}, tO = {
  key: 3,
  role: "status"
}, nO = ["inert"], lO = { key: 0 }, aO = { value: "" }, iO = ["disabled", "value"], oO = {
  key: 1,
  class: "pair"
}, sO = {
  key: 0,
  class: "tax-asset"
}, rO = {
  key: 1,
  class: "tax-asset"
}, uO = ["value"], dO = { key: 0 }, cO = { class: "term-actions" }, fO = {
  type: "submit",
  class: "add-action"
}, vO = ["aria-pressed", "onClick"], mO = { key: 0 }, pO = ["value"], hO = { key: 0 }, gO = { key: 1 }, yO = ["value"], bO = ["onUpdate:modelValue"], kO = ["value"], wO = ["onUpdate:modelValue", "inputmode"], CO = /* @__PURE__ */ qe({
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
    ], l = A("category"), a = A([]), i = A([]), o = A(), s = A(""), u = A(!1), d = A(""), r = A(""), c = A(!1), v = A([]), m = A(), p = A(), b = A(""), w = A(""), k = U(() => {
      const j = [];
      function P(V, E) {
        for (const I of V) {
          const Q = E + I.name;
          j.push({ id: I.id, name: Q }), P(I.children || [], Q + " / ");
        }
      }
      return P(i.value, ""), j;
    }), $ = U(() => a.value.filter((j) => j.kind === "brand")), x = U(() => a.value.filter((j) => j.kind === "attribute")), C = U(() => {
      const j = new Map(k.value.map((P) => [P.id, P.name]));
      return a.value.filter((P) => P.kind === l.value).map((P) => {
        var V;
        return {
          id: P.id,
          name: P.name,
          slug: P.slug,
          position: P.position,
          parent: j.get(P.parent || "") || e.t("ریشه", "Root"),
          type: ((V = n.find(([E]) => E === P.type)) == null ? void 0 : V[1]) || "—"
        };
      });
    }), L = U(() => [
      { key: "name", label: e.t("نام", "Name") },
      ...l.value === "category" ? [{ key: "parent", label: e.t("مسیر والد", "Parent path") }] : [],
      ...l.value === "attribute" ? [{ key: "type", label: e.t("نوع مقدار", "Value type") }] : [{ key: "slug", label: e.t("نامک", "Slug") }],
      { key: "position", label: e.t("ترتیب", "Position"), type: "number" }
    ]);
    function R(j) {
      var E;
      const P = new Map(a.value.map((I) => [I.id, I.parent])), V = /* @__PURE__ */ new Set();
      for (; j && !V.has(j); ) {
        if (j === ((E = o.value) == null ? void 0 : E.id)) return !0;
        V.add(j), j = P.get(j) || "";
      }
      return !1;
    }
    async function N(j, P = "GET", V) {
      const E = await fetch("/api/v1/catalog/" + j, {
        method: P,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(V),
        cache: "no-store"
      });
      if (!E.ok) throw E.status;
      if (E.status !== 204) return E.json();
    }
    async function M(j) {
      if (!u.value) {
        u.value = !0, d.value = "", r.value = "";
        try {
          await j();
        } catch (P) {
          r.value = P === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : P === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : P === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          u.value = !1;
        }
      }
    }
    async function B() {
      const j = await N("taxonomy");
      a.value = j.terms, i.value = j.tree, c.value = !0;
    }
    function W(j = "") {
      var V;
      const P = a.value.find((E) => E.id === j);
      o.value = P ? { ...P, parent: P.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: l.value,
        ...l.value === "attribute" ? { type: "text" } : { parent: "" }
      }, s.value = ((V = P == null ? void 0 : P.options) == null ? void 0 : V.join(`
`)) || "";
    }
    function ie(j) {
      M(async () => {
        l.value = j, o.value = void 0, m.value = void 0, p.value = void 0, await B(), j === "group" && await Y("");
      });
    }
    function ue() {
      M(async () => {
        const j = { ...o.value };
        j.kind === "attribute" && (j.options = j.type === "choice" ? s.value.split(/\r?\n/).map((P) => P.trim()).filter(Boolean) : []), await N(j.id ? "terms/" + j.id : "terms", j.id ? "PUT" : "POST", j), o.value = void 0, await B(), d.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function pe(j) {
      const P = a.value.find((V) => V.id === j);
      await gn(e.t("حذف شود؟ ", "Delete? ") + P.name) && M(async () => {
        await N("terms/" + P.id, "DELETE", { revision: P.revision }), o.value = void 0, await B(), d.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function Y(j) {
      const P = await N(
        "groups?" + (j ? "after=" + j + "&" : "") + "q=" + encodeURIComponent(b.value)
      );
      v.value = P, w.value = j, m.value = void 0, p.value = void 0;
    }
    function K(j) {
      M(async () => {
        const P = await N("groups/" + j.id);
        m.value = j, p.value = P;
      });
    }
    function ee() {
      M(async () => {
        const j = p.value, P = Object.fromEntries(
          Object.entries(j.values).filter(([, V]) => V == null ? void 0 : V.trim())
        );
        await N("groups/" + m.value.id, "PUT", {
          ...j,
          values: P,
          primary: j.categories.length === 1 ? j.categories[0] : j.categories.length ? j.primary : ""
        }), j.revision++, d.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (j, P) => {
      var V, E;
      return f(), y("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: P[21] || (P[21] = (I) => {
          I.target.open && !c.value && ie("category");
        })
      }, [
        g("summary", null, h(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        o.value ? (f(), y("div", ZE, [
          g("strong", null, h(o.value.id ? e.t("ویرایش", "Edit") : e.t("افزودن", "Add")) + " · " + h((V = t.find((I) => I[0] === l.value)) == null ? void 0 : V[1]), 1),
          g("button", {
            class: "return-list",
            "aria-label": e.t("بازگشت به فهرست", "Back to list"),
            onClick: P[2] || (P[2] = (I) => o.value = void 0)
          }, [
            F(Le, { name: "chevron-left" })
          ], 8, QE)
        ])) : (f(), y("div", GE, [
          F(dt, null, {
            default: H(() => [
              g("select", {
                class: "resource-list",
                value: l.value,
                disabled: u.value,
                "aria-label": e.t("نوع فهرست", "List type"),
                onChange: P[0] || (P[0] = (I) => ie(I.target.value))
              }, [
                (f(), y(J, null, ve(t, ([I, Q]) => g("option", {
                  key: I,
                  value: I
                }, h(Q), 9, YE)), 64))
              ], 40, JE)
            ]),
            _: 1
          }),
          l.value !== "group" ? (f(), y("button", {
            key: 0,
            type: "button",
            class: "add-action",
            disabled: u.value,
            onClick: P[1] || (P[1] = (I) => W())
          }, [
            F(Le, { name: "plus" }),
            G(h(e.t("افزودن", "Add")), 1)
          ], 8, XE)) : D("", !0)
        ])),
        r.value ? (f(), y("p", eO, h(r.value), 1)) : D("", !0),
        d.value ? (f(), y("p", tO, h(d.value), 1)) : D("", !0),
        c.value ? (f(), y("div", {
          key: 4,
          class: "tax-grid",
          inert: u.value
        }, [
          l.value !== "group" ? (f(), y(J, { key: 0 }, [
            o.value ? (f(), y("form", {
              key: o.value.id,
              class: "term-editor",
              onSubmit: Ue(ue, ["prevent"])
            }, [
              F(ht, {
                modelValue: o.value.name,
                "onUpdate:modelValue": P[4] || (P[4] = (I) => o.value.name = I),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              F(ht, {
                modelValue: o.value.slug,
                "onUpdate:modelValue": P[5] || (P[5] = (I) => o.value.slug = I),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              F(ht, {
                modelValue: o.value.position,
                "onUpdate:modelValue": P[6] || (P[6] = (I) => o.value.position = I),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              l.value === "category" ? (f(), y("label", lO, [
                G(h(e.t("والد", "Parent")), 1),
                F(dt, null, {
                  default: H(() => [
                    xe(g("select", {
                      "onUpdate:modelValue": P[7] || (P[7] = (I) => o.value.parent = I)
                    }, [
                      g("option", aO, h(e.t("ریشه", "Root")), 1),
                      (f(!0), y(J, null, ve(k.value, (I) => (f(), y("option", {
                        key: I.id,
                        disabled: R(I.id),
                        value: I.id
                      }, h(I.name), 9, iO))), 128))
                    ], 512), [
                      [pt, o.value.parent]
                    ])
                  ]),
                  _: 1
                })
              ])) : D("", !0),
              l.value !== "attribute" ? (f(), y("div", oO, [
                F(ht, {
                  modelValue: o.value.image,
                  "onUpdate:modelValue": P[8] || (P[8] = (I) => o.value.image = I),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                F(ht, {
                  modelValue: o.value.icon,
                  "onUpdate:modelValue": P[9] || (P[9] = (I) => o.value.icon = I),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                F(Pi, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: P[10] || (P[10] = (I) => {
                    o.value && (o.value.image = I);
                  })
                }, null, 8, ["t", "label"]),
                F(Pi, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: P[11] || (P[11] = (I) => {
                    o.value && (o.value.icon = I);
                  })
                }, null, 8, ["t", "label"]),
                o.value.image ? (f(), y("small", sO, "media/taxonomy/" + h(o.value.image) + ".webp", 1)) : D("", !0),
                o.value.icon ? (f(), y("small", rO, "media/icons/" + h(o.value.icon) + ".webp", 1)) : D("", !0)
              ])) : (f(), y(J, { key: 2 }, [
                g("label", null, [
                  G(h(e.t("نوع مقدار", "Value type")), 1),
                  F(dt, null, {
                    default: H(() => [
                      xe(g("select", {
                        "onUpdate:modelValue": P[12] || (P[12] = (I) => o.value.type = I)
                      }, [
                        (f(), y(J, null, ve(n, ([I, Q]) => g("option", {
                          key: I,
                          value: I
                        }, h(Q), 9, uO)), 64))
                      ], 512), [
                        [pt, o.value.type]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                o.value.type === "choice" ? (f(), y("label", dO, [
                  G(h(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                  xe(g("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": P[13] || (P[13] = (I) => s.value = I)
                  }, null, 512), [
                    [Ze, s.value]
                  ])
                ])) : D("", !0)
              ], 64)),
              g("div", cO, [
                g("button", fO, [
                  F(Le, { name: "check" }),
                  G(h(e.t("ذخیره", "Save")), 1)
                ])
              ])
            ], 32)) : (f(), _(wl, {
              key: l.value,
              columns: L.value,
              rows: C.value,
              title: (E = t.find((I) => I[0] === l.value)) == null ? void 0 : E[1],
              "row-key": "id",
              views: ["table", "cards"],
              features: { actions: !0, filters: !0 },
              locale: e.t("fa", "en"),
              onOpen: P[3] || (P[3] = (I) => W(I.id))
            }, {
              actions: H(({ row: I }) => [
                F(zt, {
                  icon: "pencil",
                  label: e.t("ویرایش", "Edit"),
                  onClick: (Q) => W(I.id)
                }, null, 8, ["label", "onClick"]),
                F(zt, {
                  icon: "trash",
                  tone: "danger",
                  label: e.t("حذف", "Delete"),
                  onClick: (Q) => pe(I.id)
                }, null, 8, ["label", "onClick"])
              ]),
              _: 1
            }, 8, ["columns", "rows", "title", "locale"]))
          ], 64)) : (f(), y(J, { key: 1 }, [
            g("div", null, [
              g("form", {
                class: "tax-search",
                onSubmit: P[15] || (P[15] = Ue((I) => M(() => Y("")), ["prevent"]))
              }, [
                F(ht, {
                  modelValue: b.value,
                  "onUpdate:modelValue": P[14] || (P[14] = (I) => b.value = I),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                g("button", null, h(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              g("ul", null, [
                (f(!0), y(J, null, ve(v.value, (I) => {
                  var Q;
                  return f(), y("li", {
                    key: I.id
                  }, [
                    g("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": I.id === ((Q = m.value) == null ? void 0 : Q.id),
                      onClick: (Ne) => K(I)
                    }, h(I.name) + " · " + h(I.id), 9, vO)
                  ]);
                }), 128))
              ]),
              v.value.length ? D("", !0) : (f(), y("p", mO, h(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              w.value ? (f(), y("button", {
                key: 1,
                class: "link",
                onClick: P[16] || (P[16] = (I) => M(() => Y("")))
              }, h(e.t("از ابتدا", "First page")), 1)) : D("", !0),
              v.value.length === 50 ? (f(), y("button", {
                key: 2,
                onClick: P[17] || (P[17] = (I) => M(() => Y(v.value.at(-1).id)))
              }, h(e.t("ادامه", "More")), 1)) : D("", !0)
            ]),
            p.value && m.value ? (f(), y("form", {
              key: 0,
              onSubmit: Ue(ee, ["prevent"])
            }, [
              g("h2", null, h(m.value.name), 1),
              g("label", null, [
                G(h(e.t("برند", "Brand")), 1),
                F(dt, null, {
                  default: H(() => [
                    xe(g("select", {
                      "onUpdate:modelValue": P[18] || (P[18] = (I) => p.value.brand = I)
                    }, [
                      P[22] || (P[22] = g("option", { value: "" }, "—", -1)),
                      (f(!0), y(J, null, ve($.value, (I) => (f(), y("option", {
                        key: I.id,
                        value: I.id
                      }, h(I.name), 9, pO))), 128))
                    ], 512), [
                      [pt, p.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              k.value.length ? (f(), y("fieldset", hO, [
                g("legend", null, h(e.t("دسته‌ها", "Categories")), 1),
                (f(!0), y(J, null, ve(k.value, (I) => (f(), _(Hn, {
                  key: I.id,
                  value: I.id,
                  modelValue: p.value.categories,
                  "onUpdate:modelValue": P[19] || (P[19] = (Q) => p.value.categories = Q)
                }, {
                  default: H(() => [
                    G(h(I.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : D("", !0),
              p.value.categories.length > 1 ? (f(), y("label", gO, [
                G(h(e.t("دستهٔ اصلی", "Primary category")), 1),
                F(dt, null, {
                  default: H(() => [
                    xe(g("select", {
                      required: "",
                      "onUpdate:modelValue": P[20] || (P[20] = (I) => p.value.primary = I)
                    }, [
                      (f(!0), y(J, null, ve(k.value.filter(
                        (I) => p.value.categories.includes(I.id)
                      ), (I) => (f(), y("option", {
                        key: I.id,
                        value: I.id
                      }, h(I.name), 9, yO))), 128))
                    ], 512), [
                      [pt, p.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : D("", !0),
              (f(!0), y(J, null, ve(x.value, (I) => (f(), y("label", {
                key: I.id
              }, [
                G(h(I.name) + " ", 1),
                I.type === "choice" || I.type === "boolean" ? (f(), _(dt, { key: 0 }, {
                  default: H(() => [
                    xe(g("select", {
                      "onUpdate:modelValue": (Q) => p.value.values[I.id] = Q
                    }, [
                      P[23] || (P[23] = g("option", { value: "" }, "—", -1)),
                      (f(!0), y(J, null, ve(I.type === "choice" ? I.options : ["true", "false"], (Q) => (f(), y("option", {
                        key: Q,
                        value: Q
                      }, h(I.type === "boolean" ? Q === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : Q), 9, kO))), 128))
                    ], 8, bO), [
                      [pt, p.value.values[I.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : xe((f(), y("input", {
                  key: 1,
                  "onUpdate:modelValue": (Q) => p.value.values[I.id] = Q,
                  inputmode: I.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, wO)), [
                  [Ze, p.value.values[I.id]]
                ])
              ]))), 128)),
              g("button", null, h(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
            ], 32)) : D("", !0)
          ], 64))
        ], 8, nO)) : D("", !0)
      ], 32);
    };
  }
}), SO = (e) => () => we(CO, { t: e }), xO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: SO
}, Symbol.toStringTag, { value: "Module" })), $O = Kt("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), EO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $O
}, Symbol.toStringTag, { value: "Module" })), OO = { class: "home-editor" }, IO = ["disabled"], PO = ["onUpdate:modelValue"], AO = ["onUpdate:modelValue"], TO = { key: 0 }, VO = ["onUpdate:modelValue", "required"], RO = { value: "" }, qO = ["value"], MO = ["value"], DO = ["disabled", "onClick"], NO = ["disabled", "onClick"], LO = ["onClick"], FO = ["disabled", "onClick"], UO = ["onClick"], BO = ["value"], jO = ["disabled"], zO = { role: "status" }, HO = ["disabled"], gu = "/api/v1/themes/home", WO = /* @__PURE__ */ qe({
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
    }, n = A(), l = A([]), a = A("banner"), i = A(""), o = A(!1);
    async function s() {
      o.value = !0;
      try {
        const [r, c] = await Promise.all([
          fetch(gu),
          fetch("/api/v1/content")
        ]);
        if (!r.ok || !c.ok) throw Error();
        n.value = await r.json(), l.value = await c.json(), i.value = "";
      } catch {
        i.value = e.t("دریافت بخش‌ها ممکن نشد.", "Could not load sections.");
      } finally {
        o.value = !1;
      }
    }
    async function u() {
      o.value = !0;
      try {
        const r = await fetch(gu, {
          method: "PUT",
          headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
          body: JSON.stringify(n.value)
        });
        if (r.status === 409) {
          i.value = e.t(
            "نسخه تغییر کرده است. ابتدا بازخوانی کنید.",
            "Layout changed. Reload first."
          );
          return;
        }
        if (!r.ok || !n.value) throw Error();
        n.value.revision++, i.value = e.t("چیدمان منتشر شد.", "Layout published.");
      } catch {
        i.value = e.t("تنظیمات ذخیره نشد.", "Could not save layout.");
      } finally {
        o.value = !1;
      }
    }
    function d(r, c) {
      const v = n.value.sections;
      v.splice(r + c, 0, v.splice(r, 1)[0]);
    }
    return Qe(s), (r, c) => (f(), y("details", OO, [
      g("summary", null, h(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      g("p", null, h(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      n.value ? (f(), y("form", {
        key: 0,
        onSubmit: Ue(u, ["prevent"])
      }, [
        g("fieldset", { disabled: o.value }, [
          (f(!0), y(J, null, ve(n.value.sections, (v, m) => (f(), y("div", {
            key: m,
            class: "section-row"
          }, [
            g("strong", null, h(m + 1) + " · " + h(t[v.kind]), 1),
            g("label", null, [
              G(h(e.t("عنوان دلخواه", "Heading")), 1),
              xe(g("input", {
                "onUpdate:modelValue": (p) => v.heading = p,
                maxlength: "90"
              }, null, 8, PO), [
                [Ze, v.heading]
              ])
            ]),
            g("label", null, [
              G(h(v.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              xe(g("input", {
                type: "number",
                "onUpdate:modelValue": (p) => v.limit = p,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, AO), [
                [
                  Ze,
                  v.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(v.kind) ? (f(), y("label", TO, [
              G(h(e.t("منبع", "Source")) + " ", 1),
              F(dt, null, {
                default: H(() => [
                  xe(g("select", {
                    "onUpdate:modelValue": (p) => v.target = p,
                    required: v.kind === "showcase"
                  }, [
                    g("option", RO, h(v.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (f(!0), y(J, null, ve(l.value.filter(
                      (p) => p.kind === (v.kind === "showcase" ? "collection" : v.kind)
                    ), (p) => (f(), y("option", {
                      key: p.id,
                      value: p.id
                    }, h(p.title), 9, qO))), 128)),
                    v.target && !l.value.some((p) => p.id === v.target) ? (f(), y("option", {
                      key: 0,
                      value: v.target,
                      disabled: ""
                    }, h(e.t("حذف شده", "Deleted")), 9, MO)) : D("", !0)
                  ], 8, VO), [
                    [pt, v.target]
                  ])
                ]),
                _: 2
              }, 1024)
            ])) : D("", !0),
            g("nav", null, [
              g("button", {
                class: "link",
                type: "button",
                disabled: !m,
                onClick: (p) => d(m, -1)
              }, h(e.t("بالاتر", "Up")), 9, DO),
              g("button", {
                class: "link",
                type: "button",
                disabled: m === n.value.sections.length - 1,
                onClick: (p) => d(m, 1)
              }, h(e.t("پایین‌تر", "Down")), 9, NO),
              v.kind !== "products" ? (f(), y(J, { key: 0 }, [
                g("button", {
                  class: "link",
                  type: "button",
                  onClick: (p) => v.hidden = !v.hidden
                }, h(v.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, LO),
                g("button", {
                  class: "link",
                  type: "button",
                  disabled: n.value.sections.length >= 16,
                  onClick: (p) => n.value.sections.splice(m + 1, 0, { ...v })
                }, h(e.t("تکثیر", "Duplicate")), 9, FO),
                g("button", {
                  class: "link",
                  type: "button",
                  onClick: (p) => n.value.sections.splice(m, 1)
                }, h(e.t("حذف", "Delete")), 9, UO)
              ], 64)) : D("", !0)
            ])
          ]))), 128)),
          g("label", null, [
            G(h(e.t("بخش جدید", "New section")), 1),
            F(dt, null, {
              default: H(() => [
                xe(g("select", {
                  "onUpdate:modelValue": c[0] || (c[0] = (v) => a.value = v)
                }, [
                  (f(!0), y(J, null, ve(Object.keys(t).filter((v) => v !== "products"), (v) => (f(), y("option", {
                    key: v,
                    value: v
                  }, h(t[v]), 9, BO))), 128))
                ], 512), [
                  [pt, a.value]
                ])
              ]),
              _: 1
            })
          ]),
          g("nav", null, [
            g("button", {
              type: "button",
              class: "link",
              disabled: n.value.sections.length >= 16,
              onClick: c[1] || (c[1] = (v) => n.value.sections.push({
                kind: a.value,
                heading: "",
                hidden: !1,
                limit: 1,
                target: ""
              }))
            }, h(e.t("افزودن بخش", "Add section")), 9, jO),
            g("button", null, h(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, IO)
      ], 32)) : D("", !0),
      g("p", zO, h(i.value), 1),
      g("button", {
        type: "button",
        disabled: o.value,
        class: "link",
        onClick: s
      }, h(e.t("بازخوانی", "Reload")), 9, HO)
    ]));
  }
}), KO = { class: "theme-panel" }, _O = ["disabled"], GO = { role: "status" }, JO = { key: 0 }, YO = ["href"], XO = ["disabled"], ZO = ["disabled", "onClick"], yu = "/api/v1/themes", QO = /* @__PURE__ */ qe({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = A(), n = A(!1), l = A(""), a = A(), i = U(() => {
      var d;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((d = t.value) == null ? void 0 : d.themes) ?? []
      ];
    });
    async function o() {
      const d = await fetch(yu);
      if (!d.ok) throw Error();
      t.value = await d.json();
    }
    async function s(d, r) {
      var c;
      if (!n.value) {
        n.value = !0, l.value = "";
        try {
          if (d !== void 0) {
            const v = await fetch(yu + d, {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": r ? "application/zip" : "application/json"
              },
              body: r ?? JSON.stringify({ revision: (c = t.value) == null ? void 0 : c.revision })
            });
            if (v.status === 409)
              l.value = r ? e.t("این نسخه قبلاً نصب شده است.", "Already installed.") : e.t(
                "وضعیت تغییر کرده است. دوباره بررسی کنید.",
                "State changed. Review again."
              );
            else if (v.status === 400 || v.status === 413)
              l.value = e.t(
                "ساختار یا اندازهٔ بسته مجاز نیست.",
                "Invalid archive or size."
              );
            else if (v.ok) l.value = r ? e.t(
              "نصب شد. قالب فعال تغییری نکرد.",
              "Installed. Active theme unchanged."
            ) : e.t("قالب فروشگاه تغییر کرد.", "Storefront theme changed."), r && a.value && (a.value = void 0);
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
    function u() {
      const d = a.value;
      d && s("", d);
    }
    return Qe(() => s()), (d, r) => (f(), y("div", KO, [
      F(WO, { t: e.t }, null, 8, ["t"]),
      g("form", {
        onSubmit: Ue(u, ["prevent"])
      }, [
        F(Gs, {
          modelValue: a.value,
          "onUpdate:modelValue": r[0] || (r[0] = (c) => a.value = c),
          disabled: n.value,
          accept: ".zip",
          limit: 262144,
          label: e.t("قالب ZIP معتبر تا ۲۵۶ کیلوبایت", "Trusted ZIP up to 256 KiB")
        }, null, 8, ["modelValue", "disabled", "label"]),
        g("button", {
          class: "add-action",
          disabled: n.value || !a.value
        }, h(e.t("نصب قالب", "Install theme")), 9, _O)
      ], 32),
      g("p", GO, h(l.value), 1),
      t.value ? (f(!0), y(J, { key: 0 }, ve(i.value, (c) => (f(), y("div", {
        class: "theme-version",
        key: c.id
      }, [
        g("strong", null, [
          g("bdi", null, h(c.name), 1),
          r[3] || (r[3] = G()),
          g("bdi", null, h(c.version), 1)
        ]),
        t.value.active === c.id ? (f(), y("small", JO, h(e.t("فعال", "Active")), 1)) : D("", !0),
        g("a", {
          href: "/?theme_preview=" + c.id,
          target: "_blank",
          rel: "noopener"
        }, h(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, YO),
        t.value.previous === c.id ? (f(), y("button", {
          key: 1,
          class: "link",
          disabled: n.value,
          onClick: r[1] || (r[1] = (v) => s("/rollback"))
        }, h(e.t("بازگشت به این نسخه", "Restore this version")), 9, XO)) : t.value.active !== c.id ? (f(), y("button", {
          key: 2,
          disabled: n.value,
          onClick: (v) => s("/" + c.id + "/activate")
        }, h(e.t("فعال‌سازی", "Activate")), 9, ZO)) : D("", !0)
      ]))), 128)) : n.value ? D("", !0) : (f(), y("button", {
        key: 1,
        onClick: r[2] || (r[2] = (c) => s())
      }, h(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), eI = (e) => {
  const t = A(!1);
  return () => we("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (n) => t.value = n.target.open
  }, [
    we("summary", e("قالب فروشگاه", "Themes")),
    t.value ? we(QO, { t: e }) : null
  ]);
}, tI = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: eI
}, Symbol.toStringTag, { value: "Module" })), nI = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": $x, "./pages/cities.ts": Tx, "./pages/connections.ts": Rx, "./pages/content.ts": J$, "./pages/coupons.ts": X$, "./pages/customers.ts": Q$, "./pages/inventory.ts": tE, "./pages/invoices.ts": lE, "./pages/library.ts": iE, "./pages/licenses.ts": sE, "./pages/locations.ts": uE, "./pages/messages.ts": cE, "./pages/navigation.ts": vE, "./pages/orders.ts": pE, "./pages/payments.ts": gE, "./pages/popular.ts": bE, "./pages/products.ts": xE, "./pages/provinces.ts": EE, "./pages/ratings.ts": UE, "./pages/referrals.ts": jE, "./pages/reviews.ts": WE, "./pages/support.ts": _E, "./pages/taxonomy.ts": xO, "./pages/team.ts": EO, "./pages/themes.ts": tI });
function lI(e, t) {
  var o, s;
  const n = ((s = (o = document.getElementById("app")) == null ? void 0 : o.dataset.grants) == null ? void 0 : s.split(" ")) || [], l = {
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
  for (const u of e) {
    const d = nI["./pages/" + u + ".ts"];
    if (!d) continue;
    const r = d.placement === "after" ? i : a, c = l[u];
    c && !n.includes("owner") && !n.includes(c[0] + ".write") ? r.push(Kt(c[0], u, c[1], c[2], c[3])(t)) : r.push(d.default(t));
  }
  return { before: a, after: i };
}
const aI = ["aria-label", "aria-pressed"], iI = {
  __name: "ChartPoint",
  props: { label: String, selected: Boolean, percent: Number, bar: Boolean },
  setup(e) {
    return (t, n) => (f(), y("button", {
      type: "button",
      "aria-label": e.label,
      "aria-pressed": e.selected
    }, [
      g("i", {
        class: rt({ bar: e.bar }),
        style: on({ "--v": e.percent + "%" }),
        "aria-hidden": "true"
      }, null, 6),
      g("span", null, [
        Se(t.$slots, "default")
      ])
    ], 8, aI));
  }
}, oI = ["data-tone"], sI = { key: 0 }, rI = { key: 1 }, uI = {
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
    return (t, n) => (f(), y("article", {
      class: rt(["metric-card", { stacked: e.stacked }]),
      "data-tone": e.tone
    }, [
      e.icon ? (f(), _(Le, {
        key: 0,
        name: e.icon
      }, null, 8, ["name"])) : D("", !0),
      g("span", null, h(e.title), 1),
      g("strong", null, [
        g("bdi", null, h(e.value), 1),
        e.unit ? (f(), y("small", sI, h(e.unit), 1)) : D("", !0)
      ]),
      e.description ? (f(), y("small", rI, h(e.description), 1)) : D("", !0)
    ], 10, oI));
  }
}, dI = { class: "dash-title" }, cI = { class: "dash-identity" }, fI = {
  key: 0,
  class: "dash-store"
}, vI = {
  key: 0,
  role: "status"
}, mI = {
  key: 0,
  href: "#orders"
}, pI = { class: "metrics" }, hI = { class: "plots" }, gI = { class: "order-amounts" }, yI = { class: "amount-heading" }, bI = { id: "amount-title" }, kI = {
  class: "amount-caption",
  "aria-live": "polite"
}, wI = { class: "amount-plot" }, CI = {
  class: "amount-scale",
  "aria-hidden": "true"
}, SI = { key: 0 }, xI = { key: 1 }, $I = {
  class: "amount-bars",
  role: "group",
  "aria-labelledby": "amount-title"
}, EI = { class: "ring" }, OI = {
  "aria-hidden": "true",
  viewBox: "0 0 100 100"
}, II = ["stroke-dasharray"], PI = { class: "order-key" }, AI = { class: "latest" }, TI = ["aria-label"], VI = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, n = A(), l = A(!1), a = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", o = i ? e.t("تومان", "Toman") : e.t("ریال", "Rial"), s = (R) => a.format(R / (i ? 10 : 1)), u = (R) => s(R) + " " + o, d = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), r = U(() => {
      var R;
      return ((R = n.value) == null ? void 0 : R.items) || [];
    }), c = U(() => r.value.filter((R) => R.closed).length), v = new Intl.NumberFormat(document.documentElement.lang, { style: "percent", maximumFractionDigits: 1 }), m = U(() => n.value.totalCount > r.value.length), p = U(() => [
      [
        "shopping-bag",
        "info",
        e.t("کل سفارش‌ها", "All orders"),
        a.format(n.value.totalCount)
      ],
      [
        "wallet",
        "primary",
        m.value ? e.t("مبلغ سفارش‌های اخیر", "Recent order total") : e.t("مبلغ سفارش‌ها", "Order total"),
        s(r.value.reduce((R, N) => R + w(N), 0)),
        o
      ],
      [
        "package",
        "warning",
        m.value ? e.t("باز از سفارش‌های اخیر", "Recent open orders") : e.t("سفارش باز", "Open orders"),
        a.format(r.value.length - c.value)
      ],
      [
        "badge-check",
        "success",
        m.value ? e.t("بسته از سفارش‌های اخیر", "Recent closed orders") : e.t("سفارش بسته", "Closed orders"),
        a.format(c.value)
      ]
    ]), b = A(0), w = (R) => R.netPrice ?? R.price, k = U(() => Math.max(0, ...r.value.map(w)));
    function $(R, N) {
      return [
        R.number || e.t("سفارش", "Order") + " " + a.format(N + 1),
        d.format(new Date(R.date)),
        u(w(R))
      ].join(" · ");
    }
    function x(R, N) {
      const M = { Home: 0, End: r.value.length - 1 }, B = R.currentTarget.matches(":dir(rtl)");
      M.ArrowRight = N + (B ? -1 : 1), M.ArrowLeft = N + (B ? 1 : -1), Object.hasOwn(M, R.key) && (R.preventDefault(), b.value = Math.max(0, Math.min(r.value.length - 1, M[R.key])), R.currentTarget.parentElement.children[b.value].focus());
    }
    function C(R) {
      var N;
      location.hash = "orders", (N = document.getElementById("orders")) == null || N.dispatchEvent(new CustomEvent("record", {
        detail: { path: "/v1/api/Order/{id}", key: "id", value: R }
      }));
    }
    async function L() {
      l.value = !1;
      try {
        n.value = await nt("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        l.value = !0;
      }
    }
    return Qe(() => {
      e.pages.has("orders") && L();
    }), (R, N) => (f(), y(J, null, [
      g("div", dI, [
        g("div", null, [
          g("div", cI, [
            g("h1", null, h(e.t("پیشخوان", "Overview")), 1),
            S(t) ? (f(), y("span", fI, [
              F(Le, {
                name: "store",
                size: 16
              }),
              g("bdi", null, h(S(t)), 1)
            ])) : D("", !0)
          ]),
          e.pages.has("orders") && !l.value ? (f(), y("small", vI, [
            n.value ? r.value.length && m.value ? (f(), y(J, { key: 1 }, [
              G(h(e.t("مبنای مبلغ و وضعیت", "Amount and status cover")) + " " + h(S(a).format(r.value.length)) + " " + h(e.t("سفارش اخیر از", "latest orders of")) + " " + h(S(a).format(n.value.totalCount)), 1)
            ], 64)) : r.value.length ? (f(), y(J, { key: 2 }, [
              G(h(e.t("گزارش همهٔ سفارش‌ها", "Report covers all orders")), 1)
            ], 64)) : D("", !0) : (f(), y(J, { key: 0 }, [
              G(h(e.t("در حال دریافت سفارش‌ها…", "Loading orders…")), 1)
            ], 64))
          ])) : D("", !0)
        ]),
        e.pages.has("orders") ? (f(), y("a", mI, [
          G(h(e.t("مدیریت سفارش‌ها", "Manage orders")), 1),
          F(Le, {
            name: "chevron-left",
            size: 16
          })
        ])) : D("", !0)
      ]),
      e.pages.has("orders") ? l.value ? (f(), _(ni, {
        key: 1,
        error: "",
        title: e.t("دریافت سفارش‌ها ناموفق بود.", "Could not load orders.")
      }, {
        default: H(() => [
          F(st, {
            class: "dash-retry",
            onClick: L
          }, {
            default: H(() => [
              G(h(e.t("تلاش دوباره", "Retry")), 1)
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["title"])) : n.value ? (f(), y(J, { key: 2 }, [
        g("div", pI, [
          (f(!0), y(J, null, ve(p.value, ([M, B, W, ie, ue]) => (f(), _(uI, {
            key: M,
            stacked: "",
            icon: M,
            title: W,
            tone: B,
            value: ie,
            unit: ue
          }, null, 8, ["icon", "title", "tone", "value", "unit"]))), 128))
        ]),
        r.value.length ? (f(), y(J, { key: 0 }, [
          g("div", hI, [
            g("article", gI, [
              g("div", yI, [
                g("h2", bI, h(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
                g("strong", null, h(u(w(r.value[b.value]))), 1)
              ]),
              g("div", kI, [
                g("bdi", null, h(r.value[b.value].number || e.t("سفارش", "Order") + " " + S(a).format(b.value + 1)), 1),
                G(" · " + h(S(d).format(new Date(r.value[b.value].date))) + " · " + h(e.t("از جدید به قدیم", "Newest first")), 1)
              ]),
              g("div", wI, [
                g("div", CI, [
                  g("span", null, h(S(a).format(k.value / (i ? 10 : 1))), 1),
                  k.value ? (f(), y("span", SI, h(S(a).format(k.value / (i ? 20 : 2))), 1)) : D("", !0),
                  k.value ? (f(), y("span", xI, h(S(a).format(0)), 1)) : D("", !0)
                ]),
                g("div", $I, [
                  (f(!0), y(J, null, ve(r.value, (M, B) => (f(), _(iI, {
                    key: M.id,
                    bar: "",
                    label: $(M, B),
                    selected: B === b.value,
                    percent: k.value ? w(M) * 100 / k.value : 0,
                    tabindex: B === b.value ? 0 : -1,
                    onClick: (W) => b.value = B,
                    onKeydown: (W) => x(W, B)
                  }, {
                    default: H(() => [
                      G(h(S(a).format(B + 1)), 1)
                    ]),
                    _: 2
                  }, 1032, ["label", "selected", "percent", "tabindex", "onClick", "onKeydown"]))), 128))
                ])
              ])
            ]),
            g("article", null, [
              g("h2", null, h(e.t("وضعیت سفارش‌ها", "Order breakdown")), 1),
              g("div", EI, [
                (f(), y("svg", OI, [
                  N[0] || (N[0] = g("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    stroke: "var(--warning)"
                  }, null, -1)),
                  g("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    pathLength: "100",
                    "stroke-dasharray": c.value * 100 / r.value.length + " 100",
                    stroke: "var(--success)"
                  }, null, 8, II)
                ])),
                g("b", null, [
                  G(h(S(a).format(r.value.length)) + " ", 1),
                  g("small", null, h(e.t("سفارش", "orders")), 1)
                ])
              ]),
              g("dl", PI, [
                (f(!0), y(J, null, ve([r.value.length - c.value, c.value], (M, B) => (f(), y("div", { key: B }, [
                  g("dt", null, h(B ? e.t("بسته", "Closed") : e.t("باز", "Open")), 1),
                  g("dd", null, [
                    G(h(S(a).format(M)) + " ", 1),
                    g("bdi", null, "(" + h(S(v).format(M / r.value.length)) + ")", 1)
                  ])
                ]))), 128))
              ])
            ])
          ]),
          g("article", AI, [
            g("h2", null, h(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            g("table", {
              "aria-label": e.t("آخرین سفارش‌ها", "Recent orders")
            }, [
              g("thead", null, [
                g("tr", null, [
                  (f(!0), y(J, null, ve([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (M) => (f(), y("th", { key: M }, h(M), 1))), 128))
                ])
              ]),
              g("tbody", null, [
                (f(!0), y(J, null, ve(r.value.slice(0, 6), (M, B) => (f(), y("tr", {
                  key: M.id
                }, [
                  g("td", null, [
                    F(st, {
                      variant: "ghost",
                      class: "order-link",
                      onClick: (W) => C(M.id),
                      "aria-label": $(M, B)
                    }, {
                      default: H(() => [
                        g("bdi", null, h(M.number || e.t("سفارش", "Order") + " " + S(a).format(B + 1)), 1),
                        F(Le, {
                          name: "chevron-left",
                          size: 14
                        })
                      ]),
                      _: 2
                    }, 1032, ["onClick", "aria-label"])
                  ]),
                  g("td", null, h(S(d).format(new Date(M.date))), 1),
                  g("td", null, h(u(M.netPrice ?? M.price)), 1),
                  g("td", null, [
                    F(S(Ks), {
                      tone: M.closed ? "success" : "warning"
                    }, {
                      default: H(() => [
                        G(h(M.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 1)
                      ]),
                      _: 2
                    }, 1032, ["tone"])
                  ])
                ]))), 128))
              ])
            ], 8, TI)
          ])
        ], 64)) : (f(), _(ni, {
          key: 1,
          title: e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")
        }, null, 8, ["title"]))
      ], 64)) : D("", !0) : (f(), _(ni, {
        key: 0,
        class: "dashboard-empty",
        title: e.t("هنوز گزارشی برای نمایش وجود ندارد.", "No reports to display yet.")
      }, {
        icon: H(() => [
          F(Le, {
            name: "layout-dashboard",
            size: 42
          })
        ]),
        default: H(() => [
          g("p", null, h(e.t("گزارش‌های بخش‌های فعال و در دسترس شما اینجا نمایش داده می‌شوند.", "Reports from available modules will appear here.")), 1)
        ]),
        _: 1
      }, 8, ["title"]))
    ], 64));
  }
}, { mode: Ys, unit: RI, name: qI } = document.body.dataset, MI = Ys === "setup", Yt = Ys === "admin", Xs = A(document.documentElement.lang), Be = (e, t) => Xs.value === "fa" ? e : t, Ml = A(""), ma = A(!1), Zs = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), nl = A([Zs()]), nf = A(RI || "IRT");
function El(e, t, n = "text", l = {}) {
  return we("label", [e, we("input", { name: t, type: n, required: !0, ...l })]);
}
async function us(e, t) {
  var n;
  ma.value = !0, Ml.value = "";
  try {
    const l = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (l.ok) {
      e.includes("products") ? (nl.value = [Zs()], (n = document.querySelector(".create-product")) == null || n.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign("/admin");
      return;
    }
    if (Yt && l.status === 401) {
      location.reload();
      return;
    }
    Ml.value = l.status === 429 ? Be("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : Yt ? Be("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : Be("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    Ml.value = Be("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    ma.value = !1;
  }
}
function DI(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (Yt) {
    const n = nl.value.map((l, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (nf.value === "IRT" ? 10 : 1) }));
    return us("/api/v1/products", { Name: t.get("Name"), Items: n });
  }
  us("/login", Object.fromEntries(t));
}
const NI = () => nf.value === "IRT" ? Be("تومان", "Toman") : Be("ریال", "Rial"), LI = document.querySelector("#workspace-search");
var bu, ku;
const ll = new Set((ku = (bu = document.getElementById("app")) == null ? void 0 : bu.dataset.pages) == null ? void 0 : ku.trim().split(/\s+/));
var wu, Cu;
const Ai = ((Cu = (wu = document.getElementById("app")) == null ? void 0 : wu.dataset.grants) == null ? void 0 : Cu.split(" ")) || [], FI = Ai.includes("owner") || Ai.includes("catalog.write");
function lf(e, t = e) {
  const n = [...t.querySelectorAll("article")], l = new Map(n.map((o) => [o.id, o.querySelector("h2").textContent])), a = n.map((o) => {
    var r;
    const s = [...o.querySelectorAll("a")].map((c) => ({ href: c.getAttribute("href"), text: c.textContent })), u = s.filter((c) => c.href.startsWith("/admin#")), d = s.filter((c) => !u.includes(c));
    return {
      id: o.id,
      name: l.get(o.id),
      guide: o.querySelector("p").textContent,
      requires: ((r = o.dataset.requires) == null ? void 0 : r.trim().split(/\s+/).filter(Boolean).map((c) => l.get(c) || c).join("، ")) || "—",
      pages: u.map((c) => c.text).join(" "),
      docs: d.map((c) => c.text).join(" "),
      controls: u,
      references: d
    };
  }), i = il(Hk, { rows: a, t: Be });
  i.config.idPrefix = "registry", i.mount(e);
}
Ys === "guides" ? lf(document.querySelector(".module-index")) : MI ? (document.getElementById("app").id = "setup-root", document.body.classList.add("ds-v1"), document.querySelector("body > header").replaceChildren(), il({ render: () => we(jb, { busy: ma.value, error: Ml.value, onInstall: (e) => {
  Xs.value = e.Lang, us("/setup", e);
} }) }).mount("#setup-root")) : il({ setup() {
  const e = lI(ll, Be);
  return () => [...e.before.map((t) => t()), Yt && (!ll.has("products") || !FI) ? null : we("form", { id: Yt ? "products-new" : void 0, class: Yt ? "create-product" : "access-form", onSubmit: DI }, [
    we("small", qI),
    we("h1", Yt ? Be("افزودن کالا", "New product") : Be("ورود مدیر", "Admin sign in")),
    ...Yt ? [
      we("a", { href: "#products" }, Be("بازگشت به کالاها", "Back to products")),
      El(Be("نام کالا", "Product name"), "Name"),
      ...nl.value.map((t, n) => we("fieldset", { key: n }, [
        we("legend", Be("قلم ", "Item ") + (n + 1)),
        we("div", { class: "pair" }, [El(Be("رنگ", "Color"), "color" + n, "text", { required: !1 }), El(Be("سایز", "Size"), "size" + n, "text", { required: !1 })]),
        we("div", { class: "pair" }, [El(Be("قیمت", "Price") + " (" + NI() + ")", "price" + n, "number", { min: 1 }), El(Be("موجودی", "Stock"), "stock" + n, "number", { min: 0 })])
      ])),
      we("button", { type: "button", class: "link", disabled: nl.value.length >= 100, onClick: () => nl.value.push(Zs()) }, Be("+ افزودن تنوع", "+ Add variant")),
      nl.value.length > 1 ? we("button", { type: "button", class: "link", onClick: () => nl.value.pop() }, Be("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [El(Be("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), we(lo, { name: "Password", label: Be("رمز عبور", "Password"), showLabel: Be("نمایش رمز عبور", "Show password"), required: !0, minlength: 12, autocomplete: "current-password" })],
    Ml.value ? we("span", { role: "alert" }, Ml.value) : null,
    we("button", { disabled: ma.value }, ma.value ? "…" : Yt ? Be("انتشار کالا", "Publish product") : Be("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function ds() {
  const e = location.hash.slice(1);
  if (!Yt || !ll.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
Yt && (ds(), window.addEventListener("hashchange", ds));
var Su, xu;
if (Yt) {
  let e = function() {
    document.body.classList.toggle("nav-small", !k.matches && C), w.setAttribute("aria-controls", k.matches ? b.id : o.id), w.setAttribute("aria-expanded", String(k.matches ? b.open : !C)), w.setAttribute("aria-label", k.matches ? Be("باز کردن منو", "Open menu") : C ? Be("گسترش منو", "Expand menu") : Be("جمع کردن منو", "Collapse menu"));
  }, t = function() {
    b.close(), k.matches ? (s.prepend(w), b.append(o), m.prepend($)) : ($.remove(), x.after(o), m.prepend(w)), e();
  }, n = function(E, I, Q) {
    E.title = Q, E.setAttribute("aria-label", Q), E.classList.add("head-icon"), E.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + I + '"/></svg>';
  }, l = function(E) {
    document.body.classList.toggle("dark", E), ie.setAttribute("aria-pressed", String(E)), document.querySelectorAll('iframe[src*="?panel=1"]').forEach((I) => {
      const Q = new URL(I.src);
      Q.searchParams.set("mode", E ? "dark" : "light"), I.src = Q.href;
    }), ie.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (E ? "sun" : "moon") + '"/></svg>';
  }, a = function(E, I) {
    const Q = document.createElement("a");
    Q.href = I, Q.textContent = E, j.append(Q);
  }, i = function() {
    const E = location.hash.slice(1), I = P && /^reference-[a-z]+$/.test(E) ? E.slice(10) : "", Q = I ? "reference" : ["ratings", "reviews"].includes(E.split("?")[0]) ? E.split("?")[0] : E.startsWith("products-edit-") ? "products" : E, Ne = [...Y.children].find((ce) => ce.id === Q && Q);
    for (const ce of Y.children) ce.classList.toggle("current-page", ce === Ne);
    document.body.classList.toggle("focused", !!Ne), document.body.classList.toggle("ds-v1", !Ne), j.replaceChildren(), ee.replaceChildren();
    const Me = Q === "products-new" ? "products" : Q, $e = [...o.querySelectorAll("a")].find((ce) => ce.hash === "#" + Me), We = $e == null ? void 0 : $e.dataset.module;
    if (Ne && (a(Be("پیشخوان", "Overview"), "#overview"), $e && a($e.textContent || "", $e.hash), P && We && (a("Scalar", "#reference-" + We), a("OpenAPI", "/admin/docs/" + We + "/openapi.json")), Q === "registry" && V(), I)) {
      a(Be("ماژول‌ها", "Modules"), "#registry"), a("OpenAPI", "/admin/docs/" + I + "/openapi.json");
      const ce = document.createElement("iframe");
      ce.title = "Scalar · " + I, ce.src = "/admin/docs/" + I + "?panel=1&mode=" + (document.body.classList.contains("dark") ? "dark" : "light"), ee.append(ce);
    }
    window.scrollTo(0, 0), v(Ne ? "#" + Me : "#overview");
  };
  const o = document.querySelector(".workbar"), s = document.querySelector("body>header"), u = document.createElement("a");
  u.href = "#overview", u.textContent = Be("پیشخوان", "Overview"), o.prepend(u);
  const d = s.querySelector('a[href="#registry"]'), r = s.querySelector('a[href="#reference-integration"]');
  d && o.append(d), r && o.append(r), (Su = s.querySelector(".brand svg")) == null || Su.remove();
  const c = o.querySelector('a[href="#popular"]');
  c && ll.has("products") && c.remove(), s1();
  const v = x1(o, LI, Be, "carvanak.nav.v1"), m = document.createElement("div");
  m.className = "staff-card menu-brand", o.prepend(m);
  const p = document.createElement("div");
  p.className = "staff-card account-nav", il(w1, { t: Be, owner: Ai.includes("owner") }).mount(p);
  const b = document.createElement("dialog");
  b.className = "nav-drawer", b.id = "management-drawer", o.id || (o.id = "management-links"), b.setAttribute("aria-label", Be("منوی مدیریت", "Management menu"));
  const w = document.createElement("button");
  w.type = "button", w.className = "nav-toggle", w.setAttribute("aria-label", Be("منوی مدیریت", "Management menu")), w.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const k = matchMedia("(max-width:1050px)"), $ = document.createElement("button");
  $.type = "button", $.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#x"/></svg>', $.setAttribute("aria-label", Be("بستن منو", "Close menu")), $.onclick = () => b.close(), b.append($);
  const x = document.createComment("workspace");
  o.before(x), document.body.append(b), s.querySelector(".brand").replaceWith(w);
  let C = !1;
  t(), k.addEventListener("change", t), w.onclick = () => {
    k.matches ? (b.showModal(), $.focus()) : C = !C, e();
  }, b.onclose = () => {
    e(), k.matches && !b.open && w.focus({ preventScroll: !0 });
  }, b.onclick = (E) => {
    E.target === b && b.close();
  };
  for (const E of o.querySelectorAll("a"))
    E.setAttribute("aria-label", ((xu = E.textContent) == null ? void 0 : xu.trim()) || ""), E.addEventListener("click", () => {
      b.close(), location.hash === E.hash && ds();
    });
  const L = document.createElement("button");
  L.className = "sign-out", L.textContent = Be("خروج", "Sign out");
  const R = document.createElement("span");
  R.className = "logout-error", R.setAttribute("role", "alert"), R.hidden = !0, L.onclick = async () => {
    L.disabled = !0, R.hidden = !0;
    try {
      if ((await fetch("/logout", { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: "{}" })).status === 204) {
        location.replace("/admin");
        return;
      }
    } catch {
    }
    L.disabled = !1, R.textContent = Be("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again."), R.hidden = !1;
  }, n(L, "log-out", L.textContent);
  const N = s.querySelector('a[href="/"]:not(.brand)');
  if (N && n(N, "globe", N.textContent), ["messages", "reviews", "ratings"].some((E) => ll.has(E))) {
    const E = document.createElement("div");
    E.className = "notice-host", s.append(E), il(o1, { pages: ll, t: Be, locale: Xs.value }).mount(E);
  }
  L.append(document.createTextNode(Be("خروج", "Sign out"))), o.append(p, L, R);
  const M = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const E of o.querySelectorAll("a")) {
    const I = E.hash.slice(1);
    E.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (M[I] || "layers") + '"/></svg>');
  }
  const B = document.querySelector(".admin-search");
  B.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), k.matches ? w.after(B) : s.prepend(B);
  const W = document.createElement("strong");
  W.className = "admin-wordmark", W.textContent = Be("کاروانک", "Carvanak"), m.append(W);
  const ie = document.createElement("button");
  ie.type = "button", ie.setAttribute("aria-label", Be("تغییر روشنایی", "Toggle theme")), ie.onclick = () => {
    l(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, l(localStorage.getItem("admin-theme") === "dark"), s.append(ie), il(VI, { pages: ll, t: Be }).mount("#overview");
  const ue = document.createElement("span");
  ue.className = "copy-status", ue.setAttribute("role", "status"), document.body.append(ue);
  const pe = /* @__PURE__ */ new WeakMap();
  document.addEventListener("click", async (E) => {
    const I = E.target.closest('a[href$="/openapi.json"]');
    if (!(!I || !I.href.startsWith(location.origin + "/admin/docs/")) && (E.preventDefault(), !I.dataset.copying)) {
      I.dataset.copying = "true", clearTimeout(pe.get(I)), delete I.dataset.copied, ue.textContent = "";
      try {
        await navigator.clipboard.writeText(I.href);
        const Q = Be("نشانی کپی شد", "Address copied");
        ue.textContent = Q, I.dataset.copied = Q, pe.set(I, window.setTimeout(() => delete I.dataset.copied, 2200));
      } catch {
        const Q = document.createElement("dialog");
        Q.className = "copy-fallback";
        const Ne = document.createElement("label");
        Ne.textContent = Be("کپی خودکار ممکن نشد. نشانی را دستی کپی کنید.", "Automatic copy unavailable. Copy the address manually."), Q.setAttribute("aria-label", Be("کپی نشانی OpenAPI", "Copy OpenAPI address"));
        const Me = document.createElement("input");
        Me.readOnly = !0, Me.dir = "ltr", Me.value = I.href, Me.onclick = () => Me.select(), Ne.append(Me);
        const $e = document.createElement("button");
        $e.textContent = Be("بستن", "Close"), $e.onclick = () => Q.close(), Q.onclose = () => {
          Q.remove(), I.focus();
        }, Q.append(Ne, $e), document.body.append(Q), Q.showModal(), Me.select();
      } finally {
        delete I.dataset.copying;
      }
    }
  });
  const Y = document.getElementById("app"), K = document.createElement("section");
  K.className = "module-index", K.id = "registry";
  const ee = document.createElement("section");
  ee.id = "reference";
  const j = document.createElement("nav");
  j.className = "page-tools";
  const P = Ai.includes("owner");
  P && Y.append(K, ee), Y.before(j), K.addEventListener("click", (E) => {
    const I = E.target.closest("a");
    I && /^[/]admin[/]docs[/][a-z]+$/.test(I.pathname) && !E.ctrlKey && !E.metaKey && (E.preventDefault(), location.hash = "reference-" + I.pathname.split("/").pop());
  });
  async function V() {
    if (!K.hasChildNodes()) {
      K.textContent = Be("در حال دریافت…", "Loading…");
      try {
        const E = await fetch("/admin/modules");
        if (!E.ok) throw Error();
        const I = new DOMParser().parseFromString(await E.text(), "text/html").querySelector(".module-index");
        if (!I) throw Error();
        lf(K, I);
      } catch {
        K.textContent = Be("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
      }
    }
  }
  i(), window.addEventListener("hashchange", i);
}
var $u;
Yt && (($u = document.getElementById("app")) == null || $u.addEventListener("toggle", (e) => {
  var n, l, a;
  const t = e.target;
  !(t instanceof HTMLDetailsElement) || t.open || ((n = t.parentElement) == null ? void 0 : n.id) !== "app" || location.hash !== "#" + t.id || (history.replaceState(null, "", location.pathname + location.search), window.dispatchEvent(new Event("hashchange")), (l = document.querySelector(".workbar [aria-current]")) == null || l.removeAttribute("aria-current"), (a = document.querySelector('.workbar [href="#overview"]')) == null || a.setAttribute("aria-current", "page"), t.scrollIntoView({ block: "nearest" }));
}, !0));
