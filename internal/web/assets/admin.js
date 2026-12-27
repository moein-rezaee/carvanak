/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Pa(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const l of e.split(",")) t[l] = 1;
  return (l) => l in t;
}
const Re = {}, yl = [], Ut = () => {
}, Yi = () => !1, Nn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ta = (e) => e.startsWith("onUpdate:"), at = Object.assign, Ua = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, wo = Object.prototype.hasOwnProperty, qe = (e, t) => wo.call(e, t), Pe = Array.isArray, gl = (e) => Ql(e) === "[object Map]", Il = (e) => Ql(e) === "[object Set]", ti = (e) => Ql(e) === "[object Date]", Te = (e) => typeof e == "function", Ze = (e) => typeof e == "string", Vt = (e) => typeof e == "symbol", ze = (e) => e !== null && typeof e == "object", Qi = (e) => (ze(e) || Te(e)) && Te(e.then) && Te(e.catch), Zi = Object.prototype.toString, Ql = (e) => Zi.call(e), Co = (e) => Ql(e).slice(8, -1), _i = (e) => Ql(e) === "[object Object]", Ea = (e) => Ze(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Rl = /* @__PURE__ */ Pa(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), jn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((l) => t[l] || (t[l] = e(l)));
}, $o = /-\w/g, wt = jn(
  (e) => e.replace($o, (t) => t.slice(1).toUpperCase())
), So = /\B([A-Z])/g, Kt = jn(
  (e) => e.replace(So, "-$1").toLowerCase()
), qn = jn((e) => e.charAt(0).toUpperCase() + e.slice(1)), Xn = jn(
  (e) => e ? `on${qn(e)}` : ""
), ht = (e, t) => !Object.is(e, t), dn = (e, ...t) => {
  for (let l = 0; l < e.length; l++)
    e[l](...t);
}, es = (e, t, l, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: l
  });
}, yn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let li;
const Dn = () => li || (li = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Yt(e) {
  if (Pe(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
      const n = e[l], a = Ze(n) ? Po(n) : Yt(n);
      if (a)
        for (const i in a)
          t[i] = a[i];
    }
    return t;
  } else if (Ze(e) || ze(e))
    return e;
}
const xo = /;(?![^(]*\))/g, Vo = /:([^]+)/, Io = /\/\*[^]*?\*\//g;
function Po(e) {
  const t = {};
  return e.replace(Io, "").split(xo).forEach((l) => {
    if (l) {
      const n = l.split(Vo);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function Qe(e) {
  let t = "";
  if (Ze(e))
    t = e;
  else if (Pe(e))
    for (let l = 0; l < e.length; l++) {
      const n = Qe(e[l]);
      n && (t += n + " ");
    }
  else if (ze(e))
    for (const l in e)
      e[l] && (t += l + " ");
  return t.trim();
}
const To = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Uo = /* @__PURE__ */ Pa(To);
function ts(e) {
  return !!e || e === "";
}
function Eo(e, t) {
  if (e.length !== t.length) return !1;
  let l = !0;
  for (let n = 0; l && n < e.length; n++)
    l = dl(e[n], t[n]);
  return l;
}
function dl(e, t) {
  if (e === t) return !0;
  let l = ti(e), n = ti(t);
  if (l || n)
    return l && n ? e.getTime() === t.getTime() : !1;
  if (l = Vt(e), n = Vt(t), l || n)
    return e === t;
  if (l = Pe(e), n = Pe(t), l || n)
    return l && n ? Eo(e, t) : !1;
  if (l = ze(e), n = ze(t), l || n) {
    if (!l || !n)
      return !1;
    const a = Object.keys(e).length, i = Object.keys(t).length;
    if (a !== i)
      return !1;
    for (const s in e) {
      const o = e.hasOwnProperty(s), d = t.hasOwnProperty(s);
      if (o && !d || !o && d || !dl(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Oa(e, t) {
  return e.findIndex((l) => dl(l, t));
}
const ls = (e) => !!(e && e.__v_isRef === !0), v = (e) => Ze(e) ? e : e == null ? "" : Pe(e) || ze(e) && (e.toString === Zi || !Te(e.toString)) ? ls(e) ? v(e.value) : JSON.stringify(e, ns, 2) : String(e), ns = (e, t) => ls(t) ? ns(e, t.value) : gl(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [n, a], i) => (l[Yn(n, i) + " =>"] = a, l),
    {}
  )
} : Il(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => Yn(l))
} : Vt(t) ? Yn(t) : ze(t) && !Pe(t) && !_i(t) ? String(t) : t, Yn = (e, t = "") => {
  var l;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Vt(e) ? `Symbol(${(l = e.description) != null ? l : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let mt;
class Oo {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = mt, !t && mt && (this.index = (mt.scopes || (mt.scopes = [])).push(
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
      const l = mt;
      try {
        return mt = this, t();
      } finally {
        mt = l;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = mt, mt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (mt = this.prevScope, this.prevScope = void 0);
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
function Ao() {
  return mt;
}
let Ke;
const Qn = /* @__PURE__ */ new WeakSet();
class as {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, mt && mt.active && mt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Qn.has(this) && (Qn.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ss(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, ni(this), os(this);
    const t = Ke, l = xt;
    Ke = this, xt = !0;
    try {
      return this.fn();
    } finally {
      us(this), Ke = t, xt = l, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Ra(t);
      this.deps = this.depsTail = void 0, ni(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Qn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    ra(this) && this.run();
  }
  get dirty() {
    return ra(this);
  }
}
let is = 0, Nl, jl;
function ss(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = jl, jl = e;
    return;
  }
  e.next = Nl, Nl = e;
}
function Aa() {
  is++;
}
function Ma() {
  if (--is > 0)
    return;
  if (jl) {
    let t = jl;
    for (jl = void 0; t; ) {
      const l = t.next;
      t.next = void 0, t.flags &= -9, t = l;
    }
  }
  let e;
  for (; Nl; ) {
    let t = Nl;
    for (Nl = void 0; t; ) {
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
function os(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function us(e) {
  let t, l = e.depsTail, n = l;
  for (; n; ) {
    const a = n.prevDep;
    n.version === -1 ? (n === l && (l = a), Ra(n), Mo(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = a;
  }
  e.deps = t, e.depsTail = l;
}
function ra(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (rs(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function rs(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === zl) || (e.globalVersion = zl, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ra(e))))
    return;
  e.flags |= 2;
  const t = e.dep, l = Ke, n = xt;
  Ke = e, xt = !0;
  try {
    os(e);
    const a = e.fn(e._value);
    (t.version === 0 || ht(a, e._value)) && (e.flags |= 128, e._value = a, t.version++);
  } catch (a) {
    throw t.version++, a;
  } finally {
    Ke = l, xt = n, us(e), e.flags &= -3;
  }
}
function Ra(e, t = !1) {
  const { dep: l, prevSub: n, nextSub: a } = e;
  if (n && (n.nextSub = a, e.prevSub = void 0), a && (a.prevSub = n, e.nextSub = void 0), l.subs === e && (l.subs = n, !n && l.computed)) {
    l.computed.flags &= -5;
    for (let i = l.computed.deps; i; i = i.nextDep)
      Ra(i, !0);
  }
  !t && !--l.sc && l.map && l.map.delete(l.key);
}
function Mo(e) {
  const { prevDep: t, nextDep: l } = e;
  t && (t.nextDep = l, e.prevDep = void 0), l && (l.prevDep = t, e.nextDep = void 0);
}
let xt = !0;
const ds = [];
function Lt() {
  ds.push(xt), xt = !1;
}
function Ft() {
  const e = ds.pop();
  xt = e === void 0 ? !0 : e;
}
function ni(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const l = Ke;
    Ke = void 0;
    try {
      t();
    } finally {
      Ke = l;
    }
  }
}
let zl = 0;
class Ro {
  constructor(t, l) {
    this.sub = t, this.dep = l, this.version = l.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Ln {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Ke || !xt || Ke === this.computed)
      return;
    let l = this.activeLink;
    if (l === void 0 || l.sub !== Ke)
      l = this.activeLink = new Ro(Ke, this), Ke.deps ? (l.prevDep = Ke.depsTail, Ke.depsTail.nextDep = l, Ke.depsTail = l) : Ke.deps = Ke.depsTail = l, cs(l);
    else if (l.version === -1 && (l.version = this.version, l.nextDep)) {
      const n = l.nextDep;
      n.prevDep = l.prevDep, l.prevDep && (l.prevDep.nextDep = n), l.prevDep = Ke.depsTail, l.nextDep = void 0, Ke.depsTail.nextDep = l, Ke.depsTail = l, Ke.deps === l && (Ke.deps = n);
    }
    return l;
  }
  trigger(t) {
    this.version++, zl++, this.notify(t);
  }
  notify(t) {
    Aa();
    try {
      for (let l = this.subs; l; l = l.prevSub)
        l.sub.notify() && l.sub.dep.notify();
    } finally {
      Ma();
    }
  }
}
function cs(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        cs(n);
    }
    const l = e.dep.subs;
    l !== e && (e.prevSub = l, l && (l.nextSub = e)), e.dep.subs = e;
  }
}
const da = /* @__PURE__ */ new WeakMap(), ul = Symbol(
  ""
), ca = Symbol(
  ""
), Hl = Symbol(
  ""
);
function it(e, t, l) {
  if (xt && Ke) {
    let n = da.get(e);
    n || da.set(e, n = /* @__PURE__ */ new Map());
    let a = n.get(l);
    a || (n.set(l, a = new Ln()), a.map = n, a.key = l), a.track();
  }
}
function jt(e, t, l, n, a, i) {
  const s = da.get(e);
  if (!s) {
    zl++;
    return;
  }
  const o = (d) => {
    d && d.trigger();
  };
  if (Aa(), t === "clear")
    s.forEach(o);
  else {
    const d = Pe(e), u = d && Ea(l);
    if (d && l === "length") {
      const c = Number(n);
      s.forEach((h, p) => {
        (p === "length" || p === Hl || !Vt(p) && p >= c) && o(h);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), u && o(s.get(Hl)), t) {
        case "add":
          d ? u && o(s.get("length")) : (o(s.get(ul)), gl(e) && o(s.get(ca)));
          break;
        case "delete":
          d || (o(s.get(ul)), gl(e) && o(s.get(ca)));
          break;
        case "set":
          gl(e) && o(s.get(ul));
          break;
      }
  }
  Ma();
}
function fl(e) {
  const t = je(e);
  return t === e ? t : (it(t, "iterate", Hl), $t(e) ? t : t.map(tt));
}
function Fn(e) {
  return it(e = je(e), "iterate", Hl), e;
}
const No = {
  __proto__: null,
  [Symbol.iterator]() {
    return Zn(this, Symbol.iterator, tt);
  },
  concat(...e) {
    return fl(this).concat(
      ...e.map((t) => Pe(t) ? fl(t) : t)
    );
  },
  entries() {
    return Zn(this, "entries", (e) => (e[1] = tt(e[1]), e));
  },
  every(e, t) {
    return Mt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Mt(this, "filter", e, t, (l) => l.map(tt), arguments);
  },
  find(e, t) {
    return Mt(this, "find", e, t, tt, arguments);
  },
  findIndex(e, t) {
    return Mt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Mt(this, "findLast", e, t, tt, arguments);
  },
  findLastIndex(e, t) {
    return Mt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Mt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return _n(this, "includes", e);
  },
  indexOf(...e) {
    return _n(this, "indexOf", e);
  },
  join(e) {
    return fl(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return _n(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Mt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return El(this, "pop");
  },
  push(...e) {
    return El(this, "push", e);
  },
  reduce(e, ...t) {
    return ai(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return ai(this, "reduceRight", e, t);
  },
  shift() {
    return El(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Mt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return El(this, "splice", e);
  },
  toReversed() {
    return fl(this).toReversed();
  },
  toSorted(e) {
    return fl(this).toSorted(e);
  },
  toSpliced(...e) {
    return fl(this).toSpliced(...e);
  },
  unshift(...e) {
    return El(this, "unshift", e);
  },
  values() {
    return Zn(this, "values", tt);
  }
};
function Zn(e, t, l) {
  const n = Fn(e), a = n[t]();
  return n !== e && !$t(e) && (a._next = a.next, a.next = () => {
    const i = a._next();
    return i.done || (i.value = l(i.value)), i;
  }), a;
}
const jo = Array.prototype;
function Mt(e, t, l, n, a, i) {
  const s = Fn(e), o = s !== e && !$t(e), d = s[t];
  if (d !== jo[t]) {
    const h = d.apply(e, i);
    return o ? tt(h) : h;
  }
  let u = l;
  s !== e && (o ? u = function(h, p) {
    return l.call(this, tt(h), p, e);
  } : l.length > 2 && (u = function(h, p) {
    return l.call(this, h, p, e);
  }));
  const c = d.call(s, u, n);
  return o && a ? a(c) : c;
}
function ai(e, t, l, n) {
  const a = Fn(e);
  let i = l;
  return a !== e && ($t(e) ? l.length > 3 && (i = function(s, o, d) {
    return l.call(this, s, o, d, e);
  }) : i = function(s, o, d) {
    return l.call(this, s, tt(o), d, e);
  }), a[t](i, ...n);
}
function _n(e, t, l) {
  const n = je(e);
  it(n, "iterate", Hl);
  const a = n[t](...l);
  return (a === -1 || a === !1) && Da(l[0]) ? (l[0] = je(l[0]), n[t](...l)) : a;
}
function El(e, t, l = []) {
  Lt(), Aa();
  const n = je(e)[t].apply(e, l);
  return Ma(), Ft(), n;
}
const qo = /* @__PURE__ */ Pa("__proto__,__v_isRef,__isVue"), fs = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Vt)
);
function Do(e) {
  Vt(e) || (e = String(e));
  const t = je(this);
  return it(t, "has", e), t.hasOwnProperty(e);
}
class vs {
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
      return n === (a ? i ? Xo : ys : i ? ps : hs).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const s = Pe(t);
    if (!a) {
      let d;
      if (s && (d = No[l]))
        return d;
      if (l === "hasOwnProperty")
        return Do;
    }
    const o = Reflect.get(
      t,
      l,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      nt(t) ? t : n
    );
    if ((Vt(l) ? fs.has(l) : qo(l)) || (a || it(t, "get", l), i))
      return o;
    if (nt(o)) {
      const d = s && Ea(l) ? o : o.value;
      return a && ze(d) ? va(d) : d;
    }
    return ze(o) ? a ? va(o) : ja(o) : o;
  }
}
class ms extends vs {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, l, n, a) {
    let i = t[l];
    if (!this._isShallow) {
      const d = el(i);
      if (!$t(n) && !el(n) && (i = je(i), n = je(n)), !Pe(t) && nt(i) && !nt(n))
        return d || (i.value = n), !0;
    }
    const s = Pe(t) && Ea(l) ? Number(l) < t.length : qe(t, l), o = Reflect.set(
      t,
      l,
      n,
      nt(t) ? t : a
    );
    return t === je(a) && (s ? ht(n, i) && jt(t, "set", l, n) : jt(t, "add", l, n)), o;
  }
  deleteProperty(t, l) {
    const n = qe(t, l);
    t[l];
    const a = Reflect.deleteProperty(t, l);
    return a && n && jt(t, "delete", l, void 0), a;
  }
  has(t, l) {
    const n = Reflect.has(t, l);
    return (!Vt(l) || !fs.has(l)) && it(t, "has", l), n;
  }
  ownKeys(t) {
    return it(
      t,
      "iterate",
      Pe(t) ? "length" : ul
    ), Reflect.ownKeys(t);
  }
}
class Lo extends vs {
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
const Fo = /* @__PURE__ */ new ms(), Bo = /* @__PURE__ */ new Lo(), zo = /* @__PURE__ */ new ms(!0);
const fa = (e) => e, ln = (e) => Reflect.getPrototypeOf(e);
function Ho(e, t, l) {
  return function(...n) {
    const a = this.__v_raw, i = je(a), s = gl(i), o = e === "entries" || e === Symbol.iterator && s, d = e === "keys" && s, u = a[e](...n), c = l ? fa : t ? gn : tt;
    return !t && it(
      i,
      "iterate",
      d ? ca : ul
    ), {
      // iterator protocol
      next() {
        const { value: h, done: p } = u.next();
        return p ? { value: h, done: p } : {
          value: o ? [c(h[0]), c(h[1])] : c(h),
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
function nn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Ko(e, t) {
  const l = {
    get(a) {
      const i = this.__v_raw, s = je(i), o = je(a);
      e || (ht(a, o) && it(s, "get", a), it(s, "get", o));
      const { has: d } = ln(s), u = t ? fa : e ? gn : tt;
      if (d.call(s, a))
        return u(i.get(a));
      if (d.call(s, o))
        return u(i.get(o));
      i !== s && i.get(a);
    },
    get size() {
      const a = this.__v_raw;
      return !e && it(je(a), "iterate", ul), a.size;
    },
    has(a) {
      const i = this.__v_raw, s = je(i), o = je(a);
      return e || (ht(a, o) && it(s, "has", a), it(s, "has", o)), a === o ? i.has(a) : i.has(a) || i.has(o);
    },
    forEach(a, i) {
      const s = this, o = s.__v_raw, d = je(o), u = t ? fa : e ? gn : tt;
      return !e && it(d, "iterate", ul), o.forEach((c, h) => a.call(i, u(c), u(h), s));
    }
  };
  return at(
    l,
    e ? {
      add: nn("add"),
      set: nn("set"),
      delete: nn("delete"),
      clear: nn("clear")
    } : {
      add(a) {
        !t && !$t(a) && !el(a) && (a = je(a));
        const i = je(this);
        return ln(i).has.call(i, a) || (i.add(a), jt(i, "add", a, a)), this;
      },
      set(a, i) {
        !t && !$t(i) && !el(i) && (i = je(i));
        const s = je(this), { has: o, get: d } = ln(s);
        let u = o.call(s, a);
        u || (a = je(a), u = o.call(s, a));
        const c = d.call(s, a);
        return s.set(a, i), u ? ht(i, c) && jt(s, "set", a, i) : jt(s, "add", a, i), this;
      },
      delete(a) {
        const i = je(this), { has: s, get: o } = ln(i);
        let d = s.call(i, a);
        d || (a = je(a), d = s.call(i, a)), o && o.call(i, a);
        const u = i.delete(a);
        return d && jt(i, "delete", a, void 0), u;
      },
      clear() {
        const a = je(this), i = a.size !== 0, s = a.clear();
        return i && jt(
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
    l[a] = Ho(a, e, t);
  }), l;
}
function Na(e, t) {
  const l = Ko(e, t);
  return (n, a, i) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? n : Reflect.get(
    qe(l, a) && a in n ? l : n,
    a,
    i
  );
}
const Wo = {
  get: /* @__PURE__ */ Na(!1, !1)
}, Jo = {
  get: /* @__PURE__ */ Na(!1, !0)
}, Go = {
  get: /* @__PURE__ */ Na(!0, !1)
};
const hs = /* @__PURE__ */ new WeakMap(), ps = /* @__PURE__ */ new WeakMap(), ys = /* @__PURE__ */ new WeakMap(), Xo = /* @__PURE__ */ new WeakMap();
function Yo(e) {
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
function Qo(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Yo(Co(e));
}
function ja(e) {
  return el(e) ? e : qa(
    e,
    !1,
    Fo,
    Wo,
    hs
  );
}
function Zo(e) {
  return qa(
    e,
    !1,
    zo,
    Jo,
    ps
  );
}
function va(e) {
  return qa(
    e,
    !0,
    Bo,
    Go,
    ys
  );
}
function qa(e, t, l, n, a) {
  if (!ze(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = Qo(e);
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
function bl(e) {
  return el(e) ? bl(e.__v_raw) : !!(e && e.__v_isReactive);
}
function el(e) {
  return !!(e && e.__v_isReadonly);
}
function $t(e) {
  return !!(e && e.__v_isShallow);
}
function Da(e) {
  return e ? !!e.__v_raw : !1;
}
function je(e) {
  const t = e && e.__v_raw;
  return t ? je(t) : e;
}
function _o(e) {
  return !qe(e, "__v_skip") && Object.isExtensible(e) && es(e, "__v_skip", !0), e;
}
const tt = (e) => ze(e) ? ja(e) : e, gn = (e) => ze(e) ? va(e) : e;
function nt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function I(e) {
  return gs(e, !1);
}
function hl(e) {
  return gs(e, !0);
}
function gs(e, t) {
  return nt(e) ? e : new eu(e, t);
}
class eu {
  constructor(t, l) {
    this.dep = new Ln(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = l ? t : je(t), this._value = l ? t : tt(t), this.__v_isShallow = l;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const l = this._rawValue, n = this.__v_isShallow || $t(t) || el(t);
    t = n ? t : je(t), ht(t, l) && (this._rawValue = t, this._value = n ? t : tt(t), this.dep.trigger());
  }
}
function Z(e) {
  return nt(e) ? e.value : e;
}
const tu = {
  get: (e, t, l) => t === "__v_raw" ? e : Z(Reflect.get(e, t, l)),
  set: (e, t, l, n) => {
    const a = e[t];
    return nt(a) && !nt(l) ? (a.value = l, !0) : Reflect.set(e, t, l, n);
  }
};
function bs(e) {
  return bl(e) ? e : new Proxy(e, tu);
}
class lu {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const l = this.dep = new Ln(), { get: n, set: a } = t(l.track.bind(l), l.trigger.bind(l));
    this._get = n, this._set = a;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function nu(e) {
  return new lu(e);
}
class au {
  constructor(t, l, n) {
    this.fn = t, this.setter = l, this._value = void 0, this.dep = new Ln(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = zl - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !l, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Ke !== this)
      return ss(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return rs(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function iu(e, t, l = !1) {
  let n, a;
  return Te(e) ? n = e : (n = e.get, a = e.set), new au(n, a, l);
}
const an = {}, bn = /* @__PURE__ */ new WeakMap();
let al;
function su(e, t = !1, l = al) {
  if (l) {
    let n = bn.get(l);
    n || bn.set(l, n = []), n.push(e);
  }
}
function ou(e, t, l = Re) {
  const { immediate: n, deep: a, once: i, scheduler: s, augmentJob: o, call: d } = l, u = (S) => a ? S : $t(S) || a === !1 || a === 0 ? qt(S, 1) : qt(S);
  let c, h, p, y, g = !1, k = !1;
  if (nt(e) ? (h = () => e.value, g = $t(e)) : bl(e) ? (h = () => u(e), g = !0) : Pe(e) ? (k = !0, g = e.some((S) => bl(S) || $t(S)), h = () => e.map((S) => {
    if (nt(S))
      return S.value;
    if (bl(S))
      return u(S);
    if (Te(S))
      return d ? d(S, 2) : S();
  })) : Te(e) ? t ? h = d ? () => d(e, 2) : e : h = () => {
    if (p) {
      Lt();
      try {
        p();
      } finally {
        Ft();
      }
    }
    const S = al;
    al = c;
    try {
      return d ? d(e, 3, [y]) : e(y);
    } finally {
      al = S;
    }
  } : h = Ut, t && a) {
    const S = h, M = a === !0 ? 1 / 0 : a;
    h = () => qt(S(), M);
  }
  const w = Ao(), b = () => {
    c.stop(), w && w.active && Ua(w.effects, c);
  };
  if (i && t) {
    const S = t;
    t = (...M) => {
      S(...M), b();
    };
  }
  let T = k ? new Array(e.length).fill(an) : an;
  const A = (S) => {
    if (!(!(c.flags & 1) || !c.dirty && !S))
      if (t) {
        const M = c.run();
        if (a || g || (k ? M.some((q, z) => ht(q, T[z])) : ht(M, T))) {
          p && p();
          const q = al;
          al = c;
          try {
            const z = [
              M,
              // pass undefined as the old value when it's changed for the first time
              T === an ? void 0 : k && T[0] === an ? [] : T,
              y
            ];
            T = M, d ? d(t, 3, z) : (
              // @ts-expect-error
              t(...z)
            );
          } finally {
            al = q;
          }
        }
      } else
        c.run();
  };
  return o && o(A), c = new as(h), c.scheduler = s ? () => s(A, !1) : A, y = (S) => su(S, !1, c), p = c.onStop = () => {
    const S = bn.get(c);
    if (S) {
      if (d)
        d(S, 4);
      else
        for (const M of S) M();
      bn.delete(c);
    }
  }, t ? n ? A(!0) : T = c.run() : s ? s(A.bind(null, !0), !0) : c.run(), b.pause = c.pause.bind(c), b.resume = c.resume.bind(c), b.stop = b, b;
}
function qt(e, t = 1 / 0, l) {
  if (t <= 0 || !ze(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, nt(e))
    qt(e.value, t, l);
  else if (Pe(e))
    for (let n = 0; n < e.length; n++)
      qt(e[n], t, l);
  else if (Il(e) || gl(e))
    e.forEach((n) => {
      qt(n, t, l);
    });
  else if (_i(e)) {
    for (const n in e)
      qt(e[n], t, l);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && qt(e[n], t, l);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Zl(e, t, l, n) {
  try {
    return n ? e(...n) : e();
  } catch (a) {
    Bn(a, t, l);
  }
}
function Ot(e, t, l, n) {
  if (Te(e)) {
    const a = Zl(e, t, l, n);
    return a && Qi(a) && a.catch((i) => {
      Bn(i, t, l);
    }), a;
  }
  if (Pe(e)) {
    const a = [];
    for (let i = 0; i < e.length; i++)
      a.push(Ot(e[i], t, l, n));
    return a;
  }
}
function Bn(e, t, l, n = !0) {
  const a = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Re;
  if (t) {
    let o = t.parent;
    const d = t.proxy, u = `https://vuejs.org/error-reference/#runtime-${l}`;
    for (; o; ) {
      const c = o.ec;
      if (c) {
        for (let h = 0; h < c.length; h++)
          if (c[h](e, d, u) === !1)
            return;
      }
      o = o.parent;
    }
    if (i) {
      Lt(), Zl(i, null, 10, [
        e,
        d,
        u
      ]), Ft();
      return;
    }
  }
  uu(e, l, a, n, s);
}
function uu(e, t, l, n = !0, a = !1) {
  if (a)
    throw e;
  console.error(e);
}
const ct = [];
let Pt = -1;
const kl = [];
let Gt = null, ml = 0;
const ks = /* @__PURE__ */ Promise.resolve();
let kn = null;
function Pl(e) {
  const t = kn || ks;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function ru(e) {
  let t = Pt + 1, l = ct.length;
  for (; t < l; ) {
    const n = t + l >>> 1, a = ct[n], i = Kl(a);
    i < e || i === e && a.flags & 2 ? t = n + 1 : l = n;
  }
  return t;
}
function La(e) {
  if (!(e.flags & 1)) {
    const t = Kl(e), l = ct[ct.length - 1];
    !l || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Kl(l) ? ct.push(e) : ct.splice(ru(t), 0, e), e.flags |= 1, ws();
  }
}
function ws() {
  kn || (kn = ks.then($s));
}
function du(e) {
  Pe(e) ? kl.push(...e) : Gt && e.id === -1 ? Gt.splice(ml + 1, 0, e) : e.flags & 1 || (kl.push(e), e.flags |= 1), ws();
}
function ii(e, t, l = Pt + 1) {
  for (; l < ct.length; l++) {
    const n = ct[l];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      ct.splice(l, 1), l--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function Cs(e) {
  if (kl.length) {
    const t = [...new Set(kl)].sort(
      (l, n) => Kl(l) - Kl(n)
    );
    if (kl.length = 0, Gt) {
      Gt.push(...t);
      return;
    }
    for (Gt = t, ml = 0; ml < Gt.length; ml++) {
      const l = Gt[ml];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    Gt = null, ml = 0;
  }
}
const Kl = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function $s(e) {
  try {
    for (Pt = 0; Pt < ct.length; Pt++) {
      const t = ct[Pt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Zl(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Pt < ct.length; Pt++) {
      const t = ct[Pt];
      t && (t.flags &= -2);
    }
    Pt = -1, ct.length = 0, Cs(), kn = null, (ct.length || kl.length) && $s();
  }
}
let lt = null, Ss = null;
function wn(e) {
  const t = lt;
  return lt = e, Ss = e && e.type.__scopeId || null, t;
}
function he(e, t = lt, l) {
  if (!t || e._n)
    return e;
  const n = (...a) => {
    n._d && xn(-1);
    const i = wn(t);
    let s;
    try {
      s = e(...a);
    } finally {
      wn(i), n._d && xn(1);
    }
    return s;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function Ce(e, t) {
  if (lt === null)
    return e;
  const l = Wn(lt), n = e.dirs || (e.dirs = []);
  for (let a = 0; a < t.length; a++) {
    let [i, s, o, d = Re] = t[a];
    i && (Te(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && qt(s), n.push({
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
function ll(e, t, l, n) {
  const a = e.dirs, i = t && t.dirs;
  for (let s = 0; s < a.length; s++) {
    const o = a[s];
    i && (o.oldValue = i[s].value);
    let d = o.dir[n];
    d && (Lt(), Ot(d, l, 8, [
      e.el,
      o,
      e,
      t
    ]), Ft());
  }
}
const xs = Symbol("_vte"), cu = (e) => e.__isTeleport, ql = (e) => e && (e.disabled || e.disabled === ""), si = (e) => e && (e.defer || e.defer === ""), oi = (e) => typeof SVGElement < "u" && e instanceof SVGElement, ui = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, ma = (e, t) => {
  const l = e && e.to;
  return Ze(l) ? t ? t(l) : null : l;
}, Vs = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, l, n, a, i, s, o, d, u) {
    const {
      mc: c,
      pc: h,
      pbc: p,
      o: { insert: y, querySelector: g, createText: k, createComment: w }
    } = u, b = ql(t.props);
    let { shapeFlag: T, children: A, dynamicChildren: S } = t;
    if (e == null) {
      const M = t.el = k(""), q = t.anchor = k("");
      y(M, l, n), y(q, l, n);
      const z = (Q, Y) => {
        T & 16 && c(
          A,
          Q,
          Y,
          a,
          i,
          s,
          o,
          d
        );
      }, N = () => {
        const Q = t.target = ma(t.props, g), Y = Is(Q, t, k, y);
        Q && (s !== "svg" && oi(Q) ? s = "svg" : s !== "mathml" && ui(Q) && (s = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(Q), b || (z(Q, Y), cn(t, !1)));
      };
      b && (z(l, q), cn(t, !0)), si(t.props) ? (t.el.__isMounted = !1, rt(() => {
        N(), delete t.el.__isMounted;
      }, i)) : N();
    } else {
      if (si(t.props) && e.el.__isMounted === !1) {
        rt(() => {
          Vs.process(
            e,
            t,
            l,
            n,
            a,
            i,
            s,
            o,
            d,
            u
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const M = t.anchor = e.anchor, q = t.target = e.target, z = t.targetAnchor = e.targetAnchor, N = ql(e.props), Q = N ? l : q, Y = N ? M : z;
      if (s === "svg" || oi(q) ? s = "svg" : (s === "mathml" || ui(q)) && (s = "mathml"), S ? (p(
        e.dynamicChildren,
        S,
        Q,
        a,
        i,
        s,
        o
      ), Ka(e, t, !0)) : d || h(
        e,
        t,
        Q,
        Y,
        a,
        i,
        s,
        o,
        !1
      ), b)
        N ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : sn(
          t,
          l,
          M,
          u,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const re = t.target = ma(
          t.props,
          g
        );
        re && sn(
          t,
          re,
          null,
          u,
          0
        );
      } else N && sn(
        t,
        q,
        z,
        u,
        1
      );
      cn(t, b);
    }
  },
  remove(e, t, l, { um: n, o: { remove: a } }, i) {
    const {
      shapeFlag: s,
      children: o,
      anchor: d,
      targetStart: u,
      targetAnchor: c,
      target: h,
      props: p
    } = e;
    if (h && (a(u), a(c)), i && a(d), s & 16) {
      const y = i || !ql(p);
      for (let g = 0; g < o.length; g++) {
        const k = o[g];
        n(
          k,
          t,
          l,
          y,
          !!k.dynamicChildren
        );
      }
    }
  },
  move: sn,
  hydrate: fu
};
function sn(e, t, l, { o: { insert: n }, m: a }, i = 2) {
  i === 0 && n(e.targetAnchor, t, l);
  const { el: s, anchor: o, shapeFlag: d, children: u, props: c } = e, h = i === 2;
  if (h && n(s, t, l), (!h || ql(c)) && d & 16)
    for (let p = 0; p < u.length; p++)
      a(
        u[p],
        t,
        l,
        2
      );
  h && n(o, t, l);
}
function fu(e, t, l, n, a, i, {
  o: { nextSibling: s, parentNode: o, querySelector: d, insert: u, createText: c }
}, h) {
  function p(k, w, b, T) {
    w.anchor = h(
      s(k),
      w,
      o(k),
      l,
      n,
      a,
      i
    ), w.targetStart = b, w.targetAnchor = T;
  }
  const y = t.target = ma(
    t.props,
    d
  ), g = ql(t.props);
  if (y) {
    const k = y._lpa || y.firstChild;
    if (t.shapeFlag & 16)
      if (g)
        p(
          e,
          t,
          k,
          k && s(k)
        );
      else {
        t.anchor = s(e);
        let w = k;
        for (; w; ) {
          if (w && w.nodeType === 8) {
            if (w.data === "teleport start anchor")
              t.targetStart = w;
            else if (w.data === "teleport anchor") {
              t.targetAnchor = w, y._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          w = s(w);
        }
        t.targetAnchor || Is(y, t, c, u), h(
          k && s(k),
          t,
          y,
          l,
          n,
          a,
          i
        );
      }
    cn(t, g);
  } else g && t.shapeFlag & 16 && p(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const vu = Vs;
function cn(e, t) {
  const l = e.ctx;
  if (l && l.ut) {
    let n, a;
    for (t ? (n = e.el, a = e.anchor) : (n = e.targetStart, a = e.targetAnchor); n && n !== a; )
      n.nodeType === 1 && n.setAttribute("data-v-owner", l.uid), n = n.nextSibling;
    l.ut();
  }
}
function Is(e, t, l, n) {
  const a = t.targetStart = l(""), i = t.targetAnchor = l("");
  return a[xs] = i, e && (n(a, e), n(i, e)), i;
}
const mu = Symbol("_leaveCb");
function Fa(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Fa(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Tl(e, t) {
  return Te(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    at({ name: e.name }, t, { setup: e })
  ) : e;
}
function _l() {
  const e = Ga();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Ps(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Cn = /* @__PURE__ */ new WeakMap();
function Dl(e, t, l, n, a = !1) {
  if (Pe(e)) {
    e.forEach(
      (g, k) => Dl(
        g,
        t && (Pe(t) ? t[k] : t),
        l,
        n,
        a
      )
    );
    return;
  }
  if (wl(n) && !a) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && Dl(e, t, l, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? Wn(n.component) : n.el, s = a ? null : i, { i: o, r: d } = e, u = t && t.r, c = o.refs === Re ? o.refs = {} : o.refs, h = o.setupState, p = je(h), y = h === Re ? Yi : (g) => qe(p, g);
  if (u != null && u !== d) {
    if (ri(t), Ze(u))
      c[u] = null, y(u) && (h[u] = null);
    else if (nt(u)) {
      u.value = null;
      const g = t;
      g.k && (c[g.k] = null);
    }
  }
  if (Te(d))
    Zl(d, o, 12, [s, c]);
  else {
    const g = Ze(d), k = nt(d);
    if (g || k) {
      const w = () => {
        if (e.f) {
          const b = g ? y(d) ? h[d] : c[d] : d.value;
          if (a)
            Pe(b) && Ua(b, i);
          else if (Pe(b))
            b.includes(i) || b.push(i);
          else if (g)
            c[d] = [i], y(d) && (h[d] = c[d]);
          else {
            const T = [i];
            d.value = T, e.k && (c[e.k] = T);
          }
        } else g ? (c[d] = s, y(d) && (h[d] = s)) : k && (d.value = s, e.k && (c[e.k] = s));
      };
      if (s) {
        const b = () => {
          w(), Cn.delete(e);
        };
        b.id = -1, Cn.set(e, b), rt(b, l);
      } else
        ri(e), w();
    }
  }
}
function ri(e) {
  const t = Cn.get(e);
  t && (t.flags |= 8, Cn.delete(e));
}
Dn().requestIdleCallback;
Dn().cancelIdleCallback;
const wl = (e) => !!e.type.__asyncLoader, Ts = (e) => e.type.__isKeepAlive;
function hu(e, t) {
  Us(e, "a", t);
}
function pu(e, t) {
  Us(e, "da", t);
}
function Us(e, t, l = st) {
  const n = e.__wdc || (e.__wdc = () => {
    let a = l;
    for (; a; ) {
      if (a.isDeactivated)
        return;
      a = a.parent;
    }
    return e();
  });
  if (zn(t, n, l), l) {
    let a = l.parent;
    for (; a && a.parent; )
      Ts(a.parent.vnode) && yu(n, t, l, a), a = a.parent;
  }
}
function yu(e, t, l, n) {
  const a = zn(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  Jt(() => {
    Ua(n[t], a);
  }, l);
}
function zn(e, t, l = st, n = !1) {
  if (l) {
    const a = l[e] || (l[e] = []), i = t.__weh || (t.__weh = (...s) => {
      Lt();
      const o = en(l), d = Ot(t, l, e, s);
      return o(), Ft(), d;
    });
    return n ? a.unshift(i) : a.push(i), i;
  }
}
const Wt = (e) => (t, l = st) => {
  (!Gl || e === "sp") && zn(e, (...n) => t(...n), l);
}, gu = Wt("bm"), Ct = Wt("m"), bu = Wt(
  "bu"
), Es = Wt("u"), Ba = Wt(
  "bum"
), Jt = Wt("um"), ku = Wt(
  "sp"
), wu = Wt("rtg"), Cu = Wt("rtc");
function $u(e, t = st) {
  zn("ec", e, t);
}
const Os = "components";
function As(e, t) {
  return Ns(Os, e, !0, t) || e;
}
const Ms = Symbol.for("v-ndc");
function Rs(e) {
  return Ze(e) ? Ns(Os, e, !1) || e : e || Ms;
}
function Ns(e, t, l = !0, n = !1) {
  const a = lt || st;
  if (a) {
    const i = a.type;
    {
      const o = cr(
        i,
        !1
      );
      if (o && (o === t || o === wt(t) || o === qn(wt(t))))
        return i;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      di(a[e] || i[e], t) || // global registration
      di(a.appContext[e], t)
    );
    return !s && n ? i : s;
  }
}
function di(e, t) {
  return e && (e[t] || e[wt(t)] || e[qn(wt(t))]);
}
function fe(e, t, l, n) {
  let a;
  const i = l, s = Pe(e);
  if (s || Ze(e)) {
    const o = s && bl(e);
    let d = !1, u = !1;
    o && (d = !$t(e), u = el(e), e = Fn(e)), a = new Array(e.length);
    for (let c = 0, h = e.length; c < h; c++)
      a[c] = t(
        d ? u ? gn(tt(e[c])) : tt(e[c]) : e[c],
        c,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    a = new Array(e);
    for (let o = 0; o < e; o++)
      a[o] = t(o + 1, o, void 0, i);
  } else if (ze(e))
    if (e[Symbol.iterator])
      a = Array.from(
        e,
        (o, d) => t(o, d, void 0, i)
      );
    else {
      const o = Object.keys(e);
      a = new Array(o.length);
      for (let d = 0, u = o.length; d < u; d++) {
        const c = o[d];
        a[d] = t(e[c], c, d, i);
      }
    }
  else
    a = [];
  return a;
}
function dt(e, t, l = {}, n, a) {
  if (lt.ce || lt.parent && wl(lt.parent) && lt.parent.ce) {
    const u = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), r(), ye(
      D,
      null,
      [j("slot", l, n && n())],
      u ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), r();
  const s = i && js(i(l)), o = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, d = ye(
    D,
    {
      key: (o && !Vt(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && n ? "_fb" : "")
    },
    s || (n ? n() : []),
    s && e._ === 1 ? 64 : -2
  );
  return d.scopeId && (d.slotScopeIds = [d.scopeId + "-s"]), i && i._c && (i._d = !0), d;
}
function js(e) {
  return e.some((t) => Jl(t) ? !(t.type === Bt || t.type === D && !js(t.children)) : !0) ? e : null;
}
const ha = (e) => e ? lo(e) ? Wn(e) : ha(e.parent) : null, Ll = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ at(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => ha(e.parent),
    $root: (e) => ha(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Ds(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      La(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Pl.bind(e.proxy)),
    $watch: (e) => Wu.bind(e)
  })
), ea = (e, t) => e !== Re && !e.__isScriptSetup && qe(e, t), Su = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: l, setupState: n, data: a, props: i, accessCache: s, type: o, appContext: d } = e;
    let u;
    if (t[0] !== "$") {
      const y = s[t];
      if (y !== void 0)
        switch (y) {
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
        if (ea(n, t))
          return s[t] = 1, n[t];
        if (a !== Re && qe(a, t))
          return s[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (u = e.propsOptions[0]) && qe(u, t)
        )
          return s[t] = 3, i[t];
        if (l !== Re && qe(l, t))
          return s[t] = 4, l[t];
        pa && (s[t] = 0);
      }
    }
    const c = Ll[t];
    let h, p;
    if (c)
      return t === "$attrs" && it(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (h = o.__cssModules) && (h = h[t])
    )
      return h;
    if (l !== Re && qe(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      p = d.config.globalProperties, qe(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, l) {
    const { data: n, setupState: a, ctx: i } = e;
    return ea(a, t) ? (a[t] = l, !0) : n !== Re && qe(n, t) ? (n[t] = l, !0) : qe(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: n, appContext: a, propsOptions: i, type: s }
  }, o) {
    let d, u;
    return !!(l[o] || e !== Re && o[0] !== "$" && qe(e, o) || ea(t, o) || (d = i[0]) && qe(d, o) || qe(n, o) || qe(Ll, o) || qe(a.config.globalProperties, o) || (u = s.__cssModules) && u[o]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : qe(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function $n(e) {
  return Pe(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function et(e, t) {
  return !e || !t ? e || t : Pe(e) && Pe(t) ? e.concat(t) : at({}, $n(e), $n(t));
}
let pa = !0;
function xu(e) {
  const t = Ds(e), l = e.proxy, n = e.ctx;
  pa = !1, t.beforeCreate && ci(t.beforeCreate, e, "bc");
  const {
    // state
    data: a,
    computed: i,
    methods: s,
    watch: o,
    provide: d,
    inject: u,
    // lifecycle
    created: c,
    beforeMount: h,
    mounted: p,
    beforeUpdate: y,
    updated: g,
    activated: k,
    deactivated: w,
    beforeDestroy: b,
    beforeUnmount: T,
    destroyed: A,
    unmounted: S,
    render: M,
    renderTracked: q,
    renderTriggered: z,
    errorCaptured: N,
    serverPrefetch: Q,
    // public API
    expose: Y,
    inheritAttrs: re,
    // assets
    components: K,
    directives: F,
    filters: te
  } = t;
  if (u && Vu(u, n, null), s)
    for (const be in s) {
      const C = s[be];
      Te(C) && (n[be] = C.bind(l));
    }
  if (a) {
    const be = a.call(l, l);
    ze(be) && (e.data = ja(be));
  }
  if (pa = !0, i)
    for (const be in i) {
      const C = i[be], E = Te(C) ? C.bind(l, l) : Te(C.get) ? C.get.bind(l, l) : Ut, V = !Te(C) && Te(C.set) ? C.set.bind(l) : Ut, oe = de({
        get: E,
        set: V
      });
      Object.defineProperty(n, be, {
        enumerable: !0,
        configurable: !0,
        get: () => oe.value,
        set: (we) => oe.value = we
      });
    }
  if (o)
    for (const be in o)
      qs(o[be], n, l, be);
  if (d) {
    const be = Te(d) ? d.call(l) : d;
    Reflect.ownKeys(be).forEach((C) => {
      Ou(C, be[C]);
    });
  }
  c && ci(c, e, "c");
  function H(be, C) {
    Pe(C) ? C.forEach((E) => be(E.bind(l))) : C && be(C.bind(l));
  }
  if (H(gu, h), H(Ct, p), H(bu, y), H(Es, g), H(hu, k), H(pu, w), H($u, N), H(Cu, q), H(wu, z), H(Ba, T), H(Jt, S), H(ku, Q), Pe(Y))
    if (Y.length) {
      const be = e.exposed || (e.exposed = {});
      Y.forEach((C) => {
        Object.defineProperty(be, C, {
          get: () => l[C],
          set: (E) => l[C] = E,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  M && e.render === Ut && (e.render = M), re != null && (e.inheritAttrs = re), K && (e.components = K), F && (e.directives = F), Q && Ps(e);
}
function Vu(e, t, l = Ut) {
  Pe(e) && (e = ya(e));
  for (const n in e) {
    const a = e[n];
    let i;
    ze(a) ? "default" in a ? i = fn(
      a.from || n,
      a.default,
      !0
    ) : i = fn(a.from || n) : i = fn(a), nt(i) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (s) => i.value = s
    }) : t[n] = i;
  }
}
function ci(e, t, l) {
  Ot(
    Pe(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function qs(e, t, l, n) {
  let a = n.includes(".") ? Ys(l, n) : () => l[n];
  if (Ze(e)) {
    const i = t[e];
    Te(i) && De(a, i);
  } else if (Te(e))
    De(a, e.bind(l));
  else if (ze(e))
    if (Pe(e))
      e.forEach((i) => qs(i, t, l, n));
    else {
      const i = Te(e.handler) ? e.handler.bind(l) : t[e.handler];
      Te(i) && De(a, i, e);
    }
}
function Ds(e) {
  const t = e.type, { mixins: l, extends: n } = t, {
    mixins: a,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, o = i.get(t);
  let d;
  return o ? d = o : !a.length && !l && !n ? d = t : (d = {}, a.length && a.forEach(
    (u) => Sn(d, u, s, !0)
  ), Sn(d, t, s)), ze(t) && i.set(t, d), d;
}
function Sn(e, t, l, n = !1) {
  const { mixins: a, extends: i } = t;
  i && Sn(e, i, l, !0), a && a.forEach(
    (s) => Sn(e, s, l, !0)
  );
  for (const s in t)
    if (!(n && s === "expose")) {
      const o = Iu[s] || l && l[s];
      e[s] = o ? o(e[s], t[s]) : t[s];
    }
  return e;
}
const Iu = {
  data: fi,
  props: vi,
  emits: vi,
  // objects
  methods: Ml,
  computed: Ml,
  // lifecycle
  beforeCreate: ut,
  created: ut,
  beforeMount: ut,
  mounted: ut,
  beforeUpdate: ut,
  updated: ut,
  beforeDestroy: ut,
  beforeUnmount: ut,
  destroyed: ut,
  unmounted: ut,
  activated: ut,
  deactivated: ut,
  errorCaptured: ut,
  serverPrefetch: ut,
  // assets
  components: Ml,
  directives: Ml,
  // watch
  watch: Tu,
  // provide / inject
  provide: fi,
  inject: Pu
};
function fi(e, t) {
  return t ? e ? function() {
    return at(
      Te(e) ? e.call(this, this) : e,
      Te(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Pu(e, t) {
  return Ml(ya(e), ya(t));
}
function ya(e) {
  if (Pe(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++)
      t[e[l]] = e[l];
    return t;
  }
  return e;
}
function ut(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Ml(e, t) {
  return e ? at(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function vi(e, t) {
  return e ? Pe(e) && Pe(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : at(
    /* @__PURE__ */ Object.create(null),
    $n(e),
    $n(t ?? {})
  ) : t;
}
function Tu(e, t) {
  if (!e) return t;
  if (!t) return e;
  const l = at(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    l[n] = ut(e[n], t[n]);
  return l;
}
function Ls() {
  return {
    app: null,
    config: {
      isNativeTag: Yi,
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
let Uu = 0;
function Eu(e, t) {
  return function(n, a = null) {
    Te(n) || (n = at({}, n)), a != null && !ze(a) && (a = null);
    const i = Ls(), s = /* @__PURE__ */ new WeakSet(), o = [];
    let d = !1;
    const u = i.app = {
      _uid: Uu++,
      _component: n,
      _props: a,
      _container: null,
      _context: i,
      _instance: null,
      version: vr,
      get config() {
        return i.config;
      },
      set config(c) {
      },
      use(c, ...h) {
        return s.has(c) || (c && Te(c.install) ? (s.add(c), c.install(u, ...h)) : Te(c) && (s.add(c), c(u, ...h))), u;
      },
      mixin(c) {
        return i.mixins.includes(c) || i.mixins.push(c), u;
      },
      component(c, h) {
        return h ? (i.components[c] = h, u) : i.components[c];
      },
      directive(c, h) {
        return h ? (i.directives[c] = h, u) : i.directives[c];
      },
      mount(c, h, p) {
        if (!d) {
          const y = u._ceVNode || j(n, a);
          return y.appContext = i, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(y, c, p), d = !0, u._container = c, c.__vue_app__ = u, Wn(y.component);
        }
      },
      onUnmount(c) {
        o.push(c);
      },
      unmount() {
        d && (Ot(
          o,
          u._instance,
          16
        ), e(null, u._container), delete u._container.__vue_app__);
      },
      provide(c, h) {
        return i.provides[c] = h, u;
      },
      runWithContext(c) {
        const h = Cl;
        Cl = u;
        try {
          return c();
        } finally {
          Cl = h;
        }
      }
    };
    return u;
  };
}
let Cl = null;
function Ou(e, t) {
  if (st) {
    let l = st.provides;
    const n = st.parent && st.parent.provides;
    n === l && (l = st.provides = Object.create(n)), l[e] = t;
  }
}
function fn(e, t, l = !1) {
  const n = Ga();
  if (n || Cl) {
    let a = Cl ? Cl._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return l && Te(t) ? t.call(n && n.proxy) : t;
  }
}
const Fs = {}, Bs = () => Object.create(Fs), zs = (e) => Object.getPrototypeOf(e) === Fs;
function Au(e, t, l, n = !1) {
  const a = {}, i = Bs();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Hs(e, t, a, i);
  for (const s in e.propsOptions[0])
    s in a || (a[s] = void 0);
  l ? e.props = n ? a : Zo(a) : e.type.props ? e.props = a : e.props = i, e.attrs = i;
}
function Mu(e, t, l, n) {
  const {
    props: a,
    attrs: i,
    vnode: { patchFlag: s }
  } = e, o = je(a), [d] = e.propsOptions;
  let u = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || s > 0) && !(s & 16)
  ) {
    if (s & 8) {
      const c = e.vnode.dynamicProps;
      for (let h = 0; h < c.length; h++) {
        let p = c[h];
        if (Hn(e.emitsOptions, p))
          continue;
        const y = t[p];
        if (d)
          if (qe(i, p))
            y !== i[p] && (i[p] = y, u = !0);
          else {
            const g = wt(p);
            a[g] = ga(
              d,
              o,
              g,
              y,
              e,
              !1
            );
          }
        else
          y !== i[p] && (i[p] = y, u = !0);
      }
    }
  } else {
    Hs(e, t, a, i) && (u = !0);
    let c;
    for (const h in o)
      (!t || // for camelCase
      !qe(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = Kt(h)) === h || !qe(t, c))) && (d ? l && // for camelCase
      (l[h] !== void 0 || // for kebab-case
      l[c] !== void 0) && (a[h] = ga(
        d,
        o,
        h,
        void 0,
        e,
        !0
      )) : delete a[h]);
    if (i !== o)
      for (const h in i)
        (!t || !qe(t, h)) && (delete i[h], u = !0);
  }
  u && jt(e.attrs, "set", "");
}
function Hs(e, t, l, n) {
  const [a, i] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let d in t) {
      if (Rl(d))
        continue;
      const u = t[d];
      let c;
      a && qe(a, c = wt(d)) ? !i || !i.includes(c) ? l[c] = u : (o || (o = {}))[c] = u : Hn(e.emitsOptions, d) || (!(d in n) || u !== n[d]) && (n[d] = u, s = !0);
    }
  if (i) {
    const d = je(l), u = o || Re;
    for (let c = 0; c < i.length; c++) {
      const h = i[c];
      l[h] = ga(
        a,
        d,
        h,
        u[h],
        e,
        !qe(u, h)
      );
    }
  }
  return s;
}
function ga(e, t, l, n, a, i) {
  const s = e[l];
  if (s != null) {
    const o = qe(s, "default");
    if (o && n === void 0) {
      const d = s.default;
      if (s.type !== Function && !s.skipFactory && Te(d)) {
        const { propsDefaults: u } = a;
        if (l in u)
          n = u[l];
        else {
          const c = en(a);
          n = u[l] = d.call(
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
    ] && (n === "" || n === Kt(l)) && (n = !0));
  }
  return n;
}
const Ru = /* @__PURE__ */ new WeakMap();
function Ks(e, t, l = !1) {
  const n = l ? Ru : t.propsCache, a = n.get(e);
  if (a)
    return a;
  const i = e.props, s = {}, o = [];
  let d = !1;
  if (!Te(e)) {
    const c = (h) => {
      d = !0;
      const [p, y] = Ks(h, t, !0);
      at(s, p), y && o.push(...y);
    };
    !l && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!i && !d)
    return ze(e) && n.set(e, yl), yl;
  if (Pe(i))
    for (let c = 0; c < i.length; c++) {
      const h = wt(i[c]);
      mi(h) && (s[h] = Re);
    }
  else if (i)
    for (const c in i) {
      const h = wt(c);
      if (mi(h)) {
        const p = i[c], y = s[h] = Pe(p) || Te(p) ? { type: p } : at({}, p), g = y.type;
        let k = !1, w = !0;
        if (Pe(g))
          for (let b = 0; b < g.length; ++b) {
            const T = g[b], A = Te(T) && T.name;
            if (A === "Boolean") {
              k = !0;
              break;
            } else A === "String" && (w = !1);
          }
        else
          k = Te(g) && g.name === "Boolean";
        y[
          0
          /* shouldCast */
        ] = k, y[
          1
          /* shouldCastTrue */
        ] = w, (k || qe(y, "default")) && o.push(h);
      }
    }
  const u = [s, o];
  return ze(e) && n.set(e, u), u;
}
function mi(e) {
  return e[0] !== "$" && !Rl(e);
}
const za = (e) => e === "_" || e === "_ctx" || e === "$stable", Ha = (e) => Pe(e) ? e.map(Tt) : [Tt(e)], Nu = (e, t, l) => {
  if (t._n)
    return t;
  const n = he((...a) => Ha(t(...a)), l);
  return n._c = !1, n;
}, Ws = (e, t, l) => {
  const n = e._ctx;
  for (const a in e) {
    if (za(a)) continue;
    const i = e[a];
    if (Te(i))
      t[a] = Nu(a, i, n);
    else if (i != null) {
      const s = Ha(i);
      t[a] = () => s;
    }
  }
}, Js = (e, t) => {
  const l = Ha(t);
  e.slots.default = () => l;
}, Gs = (e, t, l) => {
  for (const n in t)
    (l || !za(n)) && (e[n] = t[n]);
}, ju = (e, t, l) => {
  const n = e.slots = Bs();
  if (e.vnode.shapeFlag & 32) {
    const a = t._;
    a ? (Gs(n, t, l), l && es(n, "_", a, !0)) : Ws(t, n);
  } else t && Js(e, t);
}, qu = (e, t, l) => {
  const { vnode: n, slots: a } = e;
  let i = !0, s = Re;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? l && o === 1 ? i = !1 : Gs(a, t, l) : (i = !t.$stable, Ws(t, a)), s = t;
  } else t && (Js(e, t), s = { default: 1 });
  if (i)
    for (const o in a)
      !za(o) && s[o] == null && delete a[o];
}, rt = _u;
function Du(e) {
  return Lu(e);
}
function Lu(e, t) {
  const l = Dn();
  l.__VUE__ = !0;
  const {
    insert: n,
    remove: a,
    patchProp: i,
    createElement: s,
    createText: o,
    createComment: d,
    setText: u,
    setElementText: c,
    parentNode: h,
    nextSibling: p,
    setScopeId: y = Ut,
    insertStaticContent: g
  } = e, k = ($, U, L, ee = null, ne = null, le = null, ce = void 0, me = null, ve = !!U.dynamicChildren) => {
    if ($ === U)
      return;
    $ && !Ol($, U) && (ee = Be($), we($, ne, le, !0), $ = null), U.patchFlag === -2 && (ve = !1, U.dynamicChildren = null);
    const { type: _, ref: xe, shapeFlag: x } = U;
    switch (_) {
      case Kn:
        w($, U, L, ee);
        break;
      case Bt:
        b($, U, L, ee);
        break;
      case vn:
        $ == null && T(U, L, ee, ce);
        break;
      case D:
        K(
          $,
          U,
          L,
          ee,
          ne,
          le,
          ce,
          me,
          ve
        );
        break;
      default:
        x & 1 ? M(
          $,
          U,
          L,
          ee,
          ne,
          le,
          ce,
          me,
          ve
        ) : x & 6 ? F(
          $,
          U,
          L,
          ee,
          ne,
          le,
          ce,
          me,
          ve
        ) : (x & 64 || x & 128) && _.process(
          $,
          U,
          L,
          ee,
          ne,
          le,
          ce,
          me,
          ve,
          se
        );
    }
    xe != null && ne ? Dl(xe, $ && $.ref, le, U || $, !U) : xe == null && $ && $.ref != null && Dl($.ref, null, le, $, !0);
  }, w = ($, U, L, ee) => {
    if ($ == null)
      n(
        U.el = o(U.children),
        L,
        ee
      );
    else {
      const ne = U.el = $.el;
      U.children !== $.children && u(ne, U.children);
    }
  }, b = ($, U, L, ee) => {
    $ == null ? n(
      U.el = d(U.children || ""),
      L,
      ee
    ) : U.el = $.el;
  }, T = ($, U, L, ee) => {
    [$.el, $.anchor] = g(
      $.children,
      U,
      L,
      ee,
      $.el,
      $.anchor
    );
  }, A = ({ el: $, anchor: U }, L, ee) => {
    let ne;
    for (; $ && $ !== U; )
      ne = p($), n($, L, ee), $ = ne;
    n(U, L, ee);
  }, S = ({ el: $, anchor: U }) => {
    let L;
    for (; $ && $ !== U; )
      L = p($), a($), $ = L;
    a(U);
  }, M = ($, U, L, ee, ne, le, ce, me, ve) => {
    U.type === "svg" ? ce = "svg" : U.type === "math" && (ce = "mathml"), $ == null ? q(
      U,
      L,
      ee,
      ne,
      le,
      ce,
      me,
      ve
    ) : Q(
      $,
      U,
      ne,
      le,
      ce,
      me,
      ve
    );
  }, q = ($, U, L, ee, ne, le, ce, me) => {
    let ve, _;
    const { props: xe, shapeFlag: x, transition: R, dirs: J } = $;
    if (ve = $.el = s(
      $.type,
      le,
      xe && xe.is,
      xe
    ), x & 8 ? c(ve, $.children) : x & 16 && N(
      $.children,
      ve,
      null,
      ee,
      ne,
      ta($, le),
      ce,
      me
    ), J && ll($, null, ee, "created"), z(ve, $, $.scopeId, ce, ee), xe) {
      for (const ue in xe)
        ue !== "value" && !Rl(ue) && i(ve, ue, null, xe[ue], le, ee);
      "value" in xe && i(ve, "value", null, xe.value, le), (_ = xe.onVnodeBeforeMount) && It(_, ee, $);
    }
    J && ll($, null, ee, "beforeMount");
    const pe = Fu(ne, R);
    pe && R.beforeEnter(ve), n(ve, U, L), ((_ = xe && xe.onVnodeMounted) || pe || J) && rt(() => {
      _ && It(_, ee, $), pe && R.enter(ve), J && ll($, null, ee, "mounted");
    }, ne);
  }, z = ($, U, L, ee, ne) => {
    if (L && y($, L), ee)
      for (let le = 0; le < ee.length; le++)
        y($, ee[le]);
    if (ne) {
      let le = ne.subTree;
      if (U === le || _s(le.type) && (le.ssContent === U || le.ssFallback === U)) {
        const ce = ne.vnode;
        z(
          $,
          ce,
          ce.scopeId,
          ce.slotScopeIds,
          ne.parent
        );
      }
    }
  }, N = ($, U, L, ee, ne, le, ce, me, ve = 0) => {
    for (let _ = ve; _ < $.length; _++) {
      const xe = $[_] = me ? Xt($[_]) : Tt($[_]);
      k(
        null,
        xe,
        U,
        L,
        ee,
        ne,
        le,
        ce,
        me
      );
    }
  }, Q = ($, U, L, ee, ne, le, ce) => {
    const me = U.el = $.el;
    let { patchFlag: ve, dynamicChildren: _, dirs: xe } = U;
    ve |= $.patchFlag & 16;
    const x = $.props || Re, R = U.props || Re;
    let J;
    if (L && nl(L, !1), (J = R.onVnodeBeforeUpdate) && It(J, L, U, $), xe && ll(U, $, L, "beforeUpdate"), L && nl(L, !0), (x.innerHTML && R.innerHTML == null || x.textContent && R.textContent == null) && c(me, ""), _ ? Y(
      $.dynamicChildren,
      _,
      me,
      L,
      ee,
      ta(U, ne),
      le
    ) : ce || C(
      $,
      U,
      me,
      null,
      L,
      ee,
      ta(U, ne),
      le,
      !1
    ), ve > 0) {
      if (ve & 16)
        re(me, x, R, L, ne);
      else if (ve & 2 && x.class !== R.class && i(me, "class", null, R.class, ne), ve & 4 && i(me, "style", x.style, R.style, ne), ve & 8) {
        const pe = U.dynamicProps;
        for (let ue = 0; ue < pe.length; ue++) {
          const Ie = pe[ue], Le = x[Ie], G = R[Ie];
          (G !== Le || Ie === "value") && i(me, Ie, Le, G, ne, L);
        }
      }
      ve & 1 && $.children !== U.children && c(me, U.children);
    } else !ce && _ == null && re(me, x, R, L, ne);
    ((J = R.onVnodeUpdated) || xe) && rt(() => {
      J && It(J, L, U, $), xe && ll(U, $, L, "updated");
    }, ee);
  }, Y = ($, U, L, ee, ne, le, ce) => {
    for (let me = 0; me < U.length; me++) {
      const ve = $[me], _ = U[me], xe = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ve.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (ve.type === D || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Ol(ve, _) || // - In the case of a component, it could contain anything.
        ve.shapeFlag & 198) ? h(ve.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          L
        )
      );
      k(
        ve,
        _,
        xe,
        null,
        ee,
        ne,
        le,
        ce,
        !0
      );
    }
  }, re = ($, U, L, ee, ne) => {
    if (U !== L) {
      if (U !== Re)
        for (const le in U)
          !Rl(le) && !(le in L) && i(
            $,
            le,
            U[le],
            null,
            ne,
            ee
          );
      for (const le in L) {
        if (Rl(le)) continue;
        const ce = L[le], me = U[le];
        ce !== me && le !== "value" && i($, le, me, ce, ne, ee);
      }
      "value" in L && i($, "value", U.value, L.value, ne);
    }
  }, K = ($, U, L, ee, ne, le, ce, me, ve) => {
    const _ = U.el = $ ? $.el : o(""), xe = U.anchor = $ ? $.anchor : o("");
    let { patchFlag: x, dynamicChildren: R, slotScopeIds: J } = U;
    J && (me = me ? me.concat(J) : J), $ == null ? (n(_, L, ee), n(xe, L, ee), N(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      U.children || [],
      L,
      xe,
      ne,
      le,
      ce,
      me,
      ve
    )) : x > 0 && x & 64 && R && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    $.dynamicChildren ? (Y(
      $.dynamicChildren,
      R,
      L,
      ne,
      le,
      ce,
      me
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (U.key != null || ne && U === ne.subTree) && Ka(
      $,
      U,
      !0
      /* shallow */
    )) : C(
      $,
      U,
      L,
      xe,
      ne,
      le,
      ce,
      me,
      ve
    );
  }, F = ($, U, L, ee, ne, le, ce, me, ve) => {
    U.slotScopeIds = me, $ == null ? U.shapeFlag & 512 ? ne.ctx.activate(
      U,
      L,
      ee,
      ce,
      ve
    ) : te(
      U,
      L,
      ee,
      ne,
      le,
      ce,
      ve
    ) : B($, U, ve);
  }, te = ($, U, L, ee, ne, le, ce) => {
    const me = $.component = sr(
      $,
      ee,
      ne
    );
    if (Ts($) && (me.ctx.renderer = se), or(me, !1, ce), me.asyncDep) {
      if (ne && ne.registerDep(me, H, ce), !$.el) {
        const ve = me.subTree = j(Bt);
        b(null, ve, U, L), $.placeholder = ve.el;
      }
    } else
      H(
        me,
        $,
        U,
        L,
        ne,
        le,
        ce
      );
  }, B = ($, U, L) => {
    const ee = U.component = $.component;
    if (Qu($, U, L))
      if (ee.asyncDep && !ee.asyncResolved) {
        be(ee, U, L);
        return;
      } else
        ee.next = U, ee.update();
    else
      U.el = $.el, ee.vnode = U;
  }, H = ($, U, L, ee, ne, le, ce) => {
    const me = () => {
      if ($.isMounted) {
        let { next: x, bu: R, u: J, parent: pe, vnode: ue } = $;
        {
          const O = Xs($);
          if (O) {
            x && (x.el = ue.el, be($, x, ce)), O.asyncDep.then(() => {
              $.isUnmounted || me();
            });
            return;
          }
        }
        let Ie = x, Le;
        nl($, !1), x ? (x.el = ue.el, be($, x, ce)) : x = ue, R && dn(R), (Le = x.props && x.props.onVnodeBeforeUpdate) && It(Le, pe, x, ue), nl($, !0);
        const G = pi($), W = $.subTree;
        $.subTree = G, k(
          W,
          G,
          // parent may have changed if it's in a teleport
          h(W.el),
          // anchor may have changed if it's in a fragment
          Be(W),
          $,
          ne,
          le
        ), x.el = G.el, Ie === null && Zu($, G.el), J && rt(J, ne), (Le = x.props && x.props.onVnodeUpdated) && rt(
          () => It(Le, pe, x, ue),
          ne
        );
      } else {
        let x;
        const { el: R, props: J } = U, { bm: pe, m: ue, parent: Ie, root: Le, type: G } = $, W = wl(U);
        nl($, !1), pe && dn(pe), !W && (x = J && J.onVnodeBeforeMount) && It(x, Ie, U), nl($, !0);
        {
          Le.ce && // @ts-expect-error _def is private
          Le.ce._def.shadowRoot !== !1 && Le.ce._injectChildStyle(G);
          const O = $.subTree = pi($);
          k(
            null,
            O,
            L,
            ee,
            $,
            ne,
            le
          ), U.el = O.el;
        }
        if (ue && rt(ue, ne), !W && (x = J && J.onVnodeMounted)) {
          const O = U;
          rt(
            () => It(x, Ie, O),
            ne
          );
        }
        (U.shapeFlag & 256 || Ie && wl(Ie.vnode) && Ie.vnode.shapeFlag & 256) && $.a && rt($.a, ne), $.isMounted = !0, U = L = ee = null;
      }
    };
    $.scope.on();
    const ve = $.effect = new as(me);
    $.scope.off();
    const _ = $.update = ve.run.bind(ve), xe = $.job = ve.runIfDirty.bind(ve);
    xe.i = $, xe.id = $.uid, ve.scheduler = () => La(xe), nl($, !0), _();
  }, be = ($, U, L) => {
    U.component = $;
    const ee = $.vnode.props;
    $.vnode = U, $.next = null, Mu($, U.props, ee, L), qu($, U.children, L), Lt(), ii($), Ft();
  }, C = ($, U, L, ee, ne, le, ce, me, ve = !1) => {
    const _ = $ && $.children, xe = $ ? $.shapeFlag : 0, x = U.children, { patchFlag: R, shapeFlag: J } = U;
    if (R > 0) {
      if (R & 128) {
        V(
          _,
          x,
          L,
          ee,
          ne,
          le,
          ce,
          me,
          ve
        );
        return;
      } else if (R & 256) {
        E(
          _,
          x,
          L,
          ee,
          ne,
          le,
          ce,
          me,
          ve
        );
        return;
      }
    }
    J & 8 ? (xe & 16 && $e(_, ne, le), x !== _ && c(L, x)) : xe & 16 ? J & 16 ? V(
      _,
      x,
      L,
      ee,
      ne,
      le,
      ce,
      me,
      ve
    ) : $e(_, ne, le, !0) : (xe & 8 && c(L, ""), J & 16 && N(
      x,
      L,
      ee,
      ne,
      le,
      ce,
      me,
      ve
    ));
  }, E = ($, U, L, ee, ne, le, ce, me, ve) => {
    $ = $ || yl, U = U || yl;
    const _ = $.length, xe = U.length, x = Math.min(_, xe);
    let R;
    for (R = 0; R < x; R++) {
      const J = U[R] = ve ? Xt(U[R]) : Tt(U[R]);
      k(
        $[R],
        J,
        L,
        null,
        ne,
        le,
        ce,
        me,
        ve
      );
    }
    _ > xe ? $e(
      $,
      ne,
      le,
      !0,
      !1,
      x
    ) : N(
      U,
      L,
      ee,
      ne,
      le,
      ce,
      me,
      ve,
      x
    );
  }, V = ($, U, L, ee, ne, le, ce, me, ve) => {
    let _ = 0;
    const xe = U.length;
    let x = $.length - 1, R = xe - 1;
    for (; _ <= x && _ <= R; ) {
      const J = $[_], pe = U[_] = ve ? Xt(U[_]) : Tt(U[_]);
      if (Ol(J, pe))
        k(
          J,
          pe,
          L,
          null,
          ne,
          le,
          ce,
          me,
          ve
        );
      else
        break;
      _++;
    }
    for (; _ <= x && _ <= R; ) {
      const J = $[x], pe = U[R] = ve ? Xt(U[R]) : Tt(U[R]);
      if (Ol(J, pe))
        k(
          J,
          pe,
          L,
          null,
          ne,
          le,
          ce,
          me,
          ve
        );
      else
        break;
      x--, R--;
    }
    if (_ > x) {
      if (_ <= R) {
        const J = R + 1, pe = J < xe ? U[J].el : ee;
        for (; _ <= R; )
          k(
            null,
            U[_] = ve ? Xt(U[_]) : Tt(U[_]),
            L,
            pe,
            ne,
            le,
            ce,
            me,
            ve
          ), _++;
      }
    } else if (_ > R)
      for (; _ <= x; )
        we($[_], ne, le, !0), _++;
    else {
      const J = _, pe = _, ue = /* @__PURE__ */ new Map();
      for (_ = pe; _ <= R; _++) {
        const Ae = U[_] = ve ? Xt(U[_]) : Tt(U[_]);
        Ae.key != null && ue.set(Ae.key, _);
      }
      let Ie, Le = 0;
      const G = R - pe + 1;
      let W = !1, O = 0;
      const ie = new Array(G);
      for (_ = 0; _ < G; _++) ie[_] = 0;
      for (_ = J; _ <= x; _++) {
        const Ae = $[_];
        if (Le >= G) {
          we(Ae, ne, le, !0);
          continue;
        }
        let He;
        if (Ae.key != null)
          He = ue.get(Ae.key);
        else
          for (Ie = pe; Ie <= R; Ie++)
            if (ie[Ie - pe] === 0 && Ol(Ae, U[Ie])) {
              He = Ie;
              break;
            }
        He === void 0 ? we(Ae, ne, le, !0) : (ie[He - pe] = _ + 1, He >= O ? O = He : W = !0, k(
          Ae,
          U[He],
          L,
          null,
          ne,
          le,
          ce,
          me,
          ve
        ), Le++);
      }
      const Ve = W ? Bu(ie) : yl;
      for (Ie = Ve.length - 1, _ = G - 1; _ >= 0; _--) {
        const Ae = pe + _, He = U[Ae], vt = U[Ae + 1], ei = Ae + 1 < xe ? (
          // #13559, fallback to el placeholder for unresolved async component
          vt.el || vt.placeholder
        ) : ee;
        ie[_] === 0 ? k(
          null,
          He,
          L,
          ei,
          ne,
          le,
          ce,
          me,
          ve
        ) : W && (Ie < 0 || _ !== Ve[Ie] ? oe(He, L, ei, 2) : Ie--);
      }
    }
  }, oe = ($, U, L, ee, ne = null) => {
    const { el: le, type: ce, transition: me, children: ve, shapeFlag: _ } = $;
    if (_ & 6) {
      oe($.component.subTree, U, L, ee);
      return;
    }
    if (_ & 128) {
      $.suspense.move(U, L, ee);
      return;
    }
    if (_ & 64) {
      ce.move($, U, L, se);
      return;
    }
    if (ce === D) {
      n(le, U, L);
      for (let x = 0; x < ve.length; x++)
        oe(ve[x], U, L, ee);
      n($.anchor, U, L);
      return;
    }
    if (ce === vn) {
      A($, U, L);
      return;
    }
    if (ee !== 2 && _ & 1 && me)
      if (ee === 0)
        me.beforeEnter(le), n(le, U, L), rt(() => me.enter(le), ne);
      else {
        const { leave: x, delayLeave: R, afterLeave: J } = me, pe = () => {
          $.ctx.isUnmounted ? a(le) : n(le, U, L);
        }, ue = () => {
          le._isLeaving && le[mu](
            !0
            /* cancelled */
          ), x(le, () => {
            pe(), J && J();
          });
        };
        R ? R(le, pe, ue) : ue();
      }
    else
      n(le, U, L);
  }, we = ($, U, L, ee = !1, ne = !1) => {
    const {
      type: le,
      props: ce,
      ref: me,
      children: ve,
      dynamicChildren: _,
      shapeFlag: xe,
      patchFlag: x,
      dirs: R,
      cacheIndex: J
    } = $;
    if (x === -2 && (ne = !1), me != null && (Lt(), Dl(me, null, L, $, !0), Ft()), J != null && (U.renderCache[J] = void 0), xe & 256) {
      U.ctx.deactivate($);
      return;
    }
    const pe = xe & 1 && R, ue = !wl($);
    let Ie;
    if (ue && (Ie = ce && ce.onVnodeBeforeUnmount) && It(Ie, U, $), xe & 6)
      Fe($.component, L, ee);
    else {
      if (xe & 128) {
        $.suspense.unmount(L, ee);
        return;
      }
      pe && ll($, null, U, "beforeUnmount"), xe & 64 ? $.type.remove(
        $,
        U,
        L,
        se,
        ee
      ) : _ && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !_.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (le !== D || x > 0 && x & 64) ? $e(
        _,
        U,
        L,
        !1,
        !0
      ) : (le === D && x & 384 || !ne && xe & 16) && $e(ve, U, L), ee && Ne($);
    }
    (ue && (Ie = ce && ce.onVnodeUnmounted) || pe) && rt(() => {
      Ie && It(Ie, U, $), pe && ll($, null, U, "unmounted");
    }, L);
  }, Ne = ($) => {
    const { type: U, el: L, anchor: ee, transition: ne } = $;
    if (U === D) {
      Ye(L, ee);
      return;
    }
    if (U === vn) {
      S($);
      return;
    }
    const le = () => {
      a(L), ne && !ne.persisted && ne.afterLeave && ne.afterLeave();
    };
    if ($.shapeFlag & 1 && ne && !ne.persisted) {
      const { leave: ce, delayLeave: me } = ne, ve = () => ce(L, le);
      me ? me($.el, le, ve) : ve();
    } else
      le();
  }, Ye = ($, U) => {
    let L;
    for (; $ !== U; )
      L = p($), a($), $ = L;
    a(U);
  }, Fe = ($, U, L) => {
    const { bum: ee, scope: ne, job: le, subTree: ce, um: me, m: ve, a: _ } = $;
    hi(ve), hi(_), ee && dn(ee), ne.stop(), le && (le.flags |= 8, we(ce, $, U, L)), me && rt(me, U), rt(() => {
      $.isUnmounted = !0;
    }, U);
  }, $e = ($, U, L, ee = !1, ne = !1, le = 0) => {
    for (let ce = le; ce < $.length; ce++)
      we($[ce], U, L, ee, ne);
  }, Be = ($) => {
    if ($.shapeFlag & 6)
      return Be($.component.subTree);
    if ($.shapeFlag & 128)
      return $.suspense.next();
    const U = p($.anchor || $.el), L = U && U[xs];
    return L ? p(L) : U;
  };
  let ke = !1;
  const ae = ($, U, L) => {
    $ == null ? U._vnode && we(U._vnode, null, null, !0) : k(
      U._vnode || null,
      $,
      U,
      null,
      null,
      null,
      L
    ), U._vnode = $, ke || (ke = !0, ii(), Cs(), ke = !1);
  }, se = {
    p: k,
    um: we,
    m: oe,
    r: Ne,
    mt: te,
    mc: N,
    pc: C,
    pbc: Y,
    n: Be,
    o: e
  };
  return {
    render: ae,
    hydrate: void 0,
    createApp: Eu(ae)
  };
}
function ta({ type: e, props: t }, l) {
  return l === "svg" && e === "foreignObject" || l === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : l;
}
function nl({ effect: e, job: t }, l) {
  l ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Fu(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ka(e, t, l = !1) {
  const n = e.children, a = t.children;
  if (Pe(n) && Pe(a))
    for (let i = 0; i < n.length; i++) {
      const s = n[i];
      let o = a[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = a[i] = Xt(a[i]), o.el = s.el), !l && o.patchFlag !== -2 && Ka(s, o)), o.type === Kn && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = s.el), o.type === Bt && !o.el && (o.el = s.el);
    }
}
function Bu(e) {
  const t = e.slice(), l = [0];
  let n, a, i, s, o;
  const d = e.length;
  for (n = 0; n < d; n++) {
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
function Xs(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Xs(t);
}
function hi(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const zu = Symbol.for("v-scx"), Hu = () => fn(zu);
function Ku(e, t) {
  return Wa(
    e,
    null,
    { flush: "sync" }
  );
}
function De(e, t, l) {
  return Wa(e, t, l);
}
function Wa(e, t, l = Re) {
  const { immediate: n, deep: a, flush: i, once: s } = l, o = at({}, l), d = t && n || !t && i !== "post";
  let u;
  if (Gl) {
    if (i === "sync") {
      const y = Hu();
      u = y.__watcherHandles || (y.__watcherHandles = []);
    } else if (!d) {
      const y = () => {
      };
      return y.stop = Ut, y.resume = Ut, y.pause = Ut, y;
    }
  }
  const c = st;
  o.call = (y, g, k) => Ot(y, c, g, k);
  let h = !1;
  i === "post" ? o.scheduler = (y) => {
    rt(y, c && c.suspense);
  } : i !== "sync" && (h = !0, o.scheduler = (y, g) => {
    g ? y() : La(y);
  }), o.augmentJob = (y) => {
    t && (y.flags |= 4), h && (y.flags |= 2, c && (y.id = c.uid, y.i = c));
  };
  const p = ou(e, t, o);
  return Gl && (u ? u.push(p) : d && p()), p;
}
function Wu(e, t, l) {
  const n = this.proxy, a = Ze(e) ? e.includes(".") ? Ys(n, e) : () => n[e] : e.bind(n, n);
  let i;
  Te(t) ? i = t : (i = t.handler, l = t);
  const s = en(this), o = Wa(a, i.bind(n), l);
  return s(), o;
}
function Ys(e, t) {
  const l = t.split(".");
  return () => {
    let n = e;
    for (let a = 0; a < l.length && n; a++)
      n = n[l[a]];
    return n;
  };
}
function ot(e, t, l = Re) {
  const n = Ga(), a = wt(t), i = Kt(t), s = Qs(e, a), o = nu((d, u) => {
    let c, h = Re, p;
    return Ku(() => {
      const y = e[a];
      ht(c, y) && (c = y, u());
    }), {
      get() {
        return d(), l.get ? l.get(c) : c;
      },
      set(y) {
        const g = l.set ? l.set(y) : y;
        if (!ht(g, c) && !(h !== Re && ht(y, h)))
          return;
        const k = n.vnode.props;
        k && // check if parent has passed v-model
        (t in k || a in k || i in k) && (`onUpdate:${t}` in k || `onUpdate:${a}` in k || `onUpdate:${i}` in k) || (c = y, u()), n.emit(`update:${t}`, g), ht(y, g) && ht(y, h) && !ht(g, p) && u(), h = y, p = g;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let d = 0;
    return {
      next() {
        return d < 2 ? { value: d++ ? s || Re : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const Qs = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${wt(t)}Modifiers`] || e[`${Kt(t)}Modifiers`];
function Ju(e, t, ...l) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Re;
  let a = l;
  const i = t.startsWith("update:"), s = i && Qs(n, t.slice(7));
  s && (s.trim && (a = l.map((c) => Ze(c) ? c.trim() : c)), s.number && (a = l.map(yn)));
  let o, d = n[o = Xn(t)] || // also try camelCase event handler (#2249)
  n[o = Xn(wt(t))];
  !d && i && (d = n[o = Xn(Kt(t))]), d && Ot(
    d,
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
    e.emitted[o] = !0, Ot(
      u,
      e,
      6,
      a
    );
  }
}
const Gu = /* @__PURE__ */ new WeakMap();
function Zs(e, t, l = !1) {
  const n = l ? Gu : t.emitsCache, a = n.get(e);
  if (a !== void 0)
    return a;
  const i = e.emits;
  let s = {}, o = !1;
  if (!Te(e)) {
    const d = (u) => {
      const c = Zs(u, t, !0);
      c && (o = !0, at(s, c));
    };
    !l && t.mixins.length && t.mixins.forEach(d), e.extends && d(e.extends), e.mixins && e.mixins.forEach(d);
  }
  return !i && !o ? (ze(e) && n.set(e, null), null) : (Pe(i) ? i.forEach((d) => s[d] = null) : at(s, i), ze(e) && n.set(e, s), s);
}
function Hn(e, t) {
  return !e || !Nn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), qe(e, t[0].toLowerCase() + t.slice(1)) || qe(e, Kt(t)) || qe(e, t));
}
function pi(e) {
  const {
    type: t,
    vnode: l,
    proxy: n,
    withProxy: a,
    propsOptions: [i],
    slots: s,
    attrs: o,
    emit: d,
    render: u,
    renderCache: c,
    props: h,
    data: p,
    setupState: y,
    ctx: g,
    inheritAttrs: k
  } = e, w = wn(e);
  let b, T;
  try {
    if (l.shapeFlag & 4) {
      const S = a || n, M = S;
      b = Tt(
        u.call(
          M,
          S,
          c,
          h,
          y,
          p,
          g
        )
      ), T = o;
    } else {
      const S = t;
      b = Tt(
        S.length > 1 ? S(
          h,
          { attrs: o, slots: s, emit: d }
        ) : S(
          h,
          null
        )
      ), T = t.props ? o : Xu(o);
    }
  } catch (S) {
    Fl.length = 0, Bn(S, e, 1), b = j(Bt);
  }
  let A = b;
  if (T && k !== !1) {
    const S = Object.keys(T), { shapeFlag: M } = A;
    S.length && M & 7 && (i && S.some(Ta) && (T = Yu(
      T,
      i
    )), A = Sl(A, T, !1, !0));
  }
  return l.dirs && (A = Sl(A, null, !1, !0), A.dirs = A.dirs ? A.dirs.concat(l.dirs) : l.dirs), l.transition && Fa(A, l.transition), b = A, wn(w), b;
}
const Xu = (e) => {
  let t;
  for (const l in e)
    (l === "class" || l === "style" || Nn(l)) && ((t || (t = {}))[l] = e[l]);
  return t;
}, Yu = (e, t) => {
  const l = {};
  for (const n in e)
    (!Ta(n) || !(n.slice(9) in t)) && (l[n] = e[n]);
  return l;
};
function Qu(e, t, l) {
  const { props: n, children: a, component: i } = e, { props: s, children: o, patchFlag: d } = t, u = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (l && d >= 0) {
    if (d & 1024)
      return !0;
    if (d & 16)
      return n ? yi(n, s, u) : !!s;
    if (d & 8) {
      const c = t.dynamicProps;
      for (let h = 0; h < c.length; h++) {
        const p = c[h];
        if (s[p] !== n[p] && !Hn(u, p))
          return !0;
      }
    }
  } else
    return (a || o) && (!o || !o.$stable) ? !0 : n === s ? !1 : n ? s ? yi(n, s, u) : !0 : !!s;
  return !1;
}
function yi(e, t, l) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let a = 0; a < n.length; a++) {
    const i = n[a];
    if (t[i] !== e[i] && !Hn(l, i))
      return !0;
  }
  return !1;
}
function Zu({ vnode: e, parent: t }, l) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = l, t = t.parent;
    else
      break;
  }
}
const _s = (e) => e.__isSuspense;
function _u(e, t) {
  t && t.pendingBranch ? Pe(e) ? t.effects.push(...e) : t.effects.push(e) : du(e);
}
const D = Symbol.for("v-fgt"), Kn = Symbol.for("v-txt"), Bt = Symbol.for("v-cmt"), vn = Symbol.for("v-stc"), Fl = [];
let bt = null;
function r(e = !1) {
  Fl.push(bt = e ? null : []);
}
function er() {
  Fl.pop(), bt = Fl[Fl.length - 1] || null;
}
let Wl = 1;
function xn(e, t = !1) {
  Wl += e, e < 0 && bt && t && (bt.hasOnce = !0);
}
function eo(e) {
  return e.dynamicChildren = Wl > 0 ? bt || yl : null, er(), Wl > 0 && bt && bt.push(e), e;
}
function m(e, t, l, n, a, i) {
  return eo(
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
function ye(e, t, l, n, a) {
  return eo(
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
function Jl(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Ol(e, t) {
  return e.type === t.type && e.key === t.key;
}
const to = ({ key: e }) => e ?? null, mn = ({
  ref: e,
  ref_key: t,
  ref_for: l
}) => (typeof e == "number" && (e = "" + e), e != null ? Ze(e) || nt(e) || Te(e) ? { i: lt, r: e, k: t, f: !!l } : e : null);
function f(e, t = null, l = null, n = 0, a = null, i = e === D ? 0 : 1, s = !1, o = !1) {
  const d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && to(t),
    ref: t && mn(t),
    scopeId: Ss,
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
    ctx: lt
  };
  return o ? (Ja(d, l), i & 128 && e.normalize(d)) : l && (d.shapeFlag |= Ze(l) ? 8 : 16), Wl > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  bt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (d.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  d.patchFlag !== 32 && bt.push(d), d;
}
const j = tr;
function tr(e, t = null, l = null, n = 0, a = null, i = !1) {
  if ((!e || e === Ms) && (e = Bt), Jl(e)) {
    const o = Sl(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && Ja(o, l), Wl > 0 && !i && bt && (o.shapeFlag & 6 ? bt[bt.indexOf(e)] = o : bt.push(o)), o.patchFlag = -2, o;
  }
  if (fr(e) && (e = e.__vccOpts), t) {
    t = lr(t);
    let { class: o, style: d } = t;
    o && !Ze(o) && (t.class = Qe(o)), ze(d) && (Da(d) && !Pe(d) && (d = at({}, d)), t.style = Yt(d));
  }
  const s = Ze(e) ? 1 : _s(e) ? 128 : cu(e) ? 64 : ze(e) ? 4 : Te(e) ? 2 : 0;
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
function lr(e) {
  return e ? Da(e) || zs(e) ? at({}, e) : e : null;
}
function Sl(e, t, l = !1, n = !1) {
  const { props: a, ref: i, patchFlag: s, children: o, transition: d } = e, u = t ? Qt(a || {}, t) : a, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && to(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      l && i ? Pe(i) ? i.concat(mn(t)) : [i, mn(t)] : mn(t)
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
    patchFlag: t && e.type !== D ? s === -1 ? 16 : s | 16 : s,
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
    ssContent: e.ssContent && Sl(e.ssContent),
    ssFallback: e.ssFallback && Sl(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return d && n && Fa(
    c,
    d.clone(c)
  ), c;
}
function X(e = " ", t = 0) {
  return j(Kn, null, e, t);
}
function nr(e, t) {
  const l = j(vn, null, e);
  return l.staticCount = t, l;
}
function P(e = "", t = !1) {
  return t ? (r(), ye(Bt, null, e)) : j(Bt, null, e);
}
function Tt(e) {
  return e == null || typeof e == "boolean" ? j(Bt) : Pe(e) ? j(
    D,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Jl(e) ? Xt(e) : j(Kn, null, String(e));
}
function Xt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Sl(e);
}
function Ja(e, t) {
  let l = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (Pe(t))
    l = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), Ja(e, a()), a._c && (a._d = !0));
      return;
    } else {
      l = 32;
      const a = t._;
      !a && !zs(t) ? t._ctx = lt : a === 3 && lt && (lt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Te(t) ? (t = { default: t, _ctx: lt }, l = 32) : (t = String(t), n & 64 ? (l = 16, t = [X(t)]) : l = 8);
  e.children = t, e.shapeFlag |= l;
}
function Qt(...e) {
  const t = {};
  for (let l = 0; l < e.length; l++) {
    const n = e[l];
    for (const a in n)
      if (a === "class")
        t.class !== n.class && (t.class = Qe([t.class, n.class]));
      else if (a === "style")
        t.style = Yt([t.style, n.style]);
      else if (Nn(a)) {
        const i = t[a], s = n[a];
        s && i !== s && !(Pe(i) && i.includes(s)) && (t[a] = i ? [].concat(i, s) : s);
      } else a !== "" && (t[a] = n[a]);
  }
  return t;
}
function It(e, t, l, n = null) {
  Ot(e, t, 7, [
    l,
    n
  ]);
}
const ar = Ls();
let ir = 0;
function sr(e, t, l) {
  const n = e.type, a = (t ? t.appContext : e.appContext) || ar, i = {
    uid: ir++,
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
    scope: new Oo(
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
    propsOptions: Ks(n, a),
    emitsOptions: Zs(n, a),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Re,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: Re,
    data: Re,
    props: Re,
    attrs: Re,
    slots: Re,
    refs: Re,
    setupState: Re,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Ju.bind(null, i), e.ce && e.ce(i), i;
}
let st = null;
const Ga = () => st || lt;
let Vn, ba;
{
  const e = Dn(), t = (l, n) => {
    let a;
    return (a = e[l]) || (a = e[l] = []), a.push(n), (i) => {
      a.length > 1 ? a.forEach((s) => s(i)) : a[0](i);
    };
  };
  Vn = t(
    "__VUE_INSTANCE_SETTERS__",
    (l) => st = l
  ), ba = t(
    "__VUE_SSR_SETTERS__",
    (l) => Gl = l
  );
}
const en = (e) => {
  const t = st;
  return Vn(e), e.scope.on(), () => {
    e.scope.off(), Vn(t);
  };
}, gi = () => {
  st && st.scope.off(), Vn(null);
};
function lo(e) {
  return e.vnode.shapeFlag & 4;
}
let Gl = !1;
function or(e, t = !1, l = !1) {
  t && ba(t);
  const { props: n, children: a } = e.vnode, i = lo(e);
  Au(e, n, i, t), ju(e, a, l || t);
  const s = i ? ur(e, t) : void 0;
  return t && ba(!1), s;
}
function ur(e, t) {
  const l = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Su);
  const { setup: n } = l;
  if (n) {
    Lt();
    const a = e.setupContext = n.length > 1 ? dr(e) : null, i = en(e), s = Zl(
      n,
      e,
      0,
      [
        e.props,
        a
      ]
    ), o = Qi(s);
    if (Ft(), i(), (o || e.sp) && !wl(e) && Ps(e), o) {
      if (s.then(gi, gi), t)
        return s.then((d) => {
          bi(e, d);
        }).catch((d) => {
          Bn(d, e, 0);
        });
      e.asyncDep = s;
    } else
      bi(e, s);
  } else
    no(e);
}
function bi(e, t, l) {
  Te(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ze(t) && (e.setupState = bs(t)), no(e);
}
function no(e, t, l) {
  const n = e.type;
  e.render || (e.render = n.render || Ut);
  {
    const a = en(e);
    Lt();
    try {
      xu(e);
    } finally {
      Ft(), a();
    }
  }
}
const rr = {
  get(e, t) {
    return it(e, "get", ""), e[t];
  }
};
function dr(e) {
  const t = (l) => {
    e.exposed = l || {};
  };
  return {
    attrs: new Proxy(e.attrs, rr),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Wn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(bs(_o(e.exposed)), {
    get(t, l) {
      if (l in t)
        return t[l];
      if (l in Ll)
        return Ll[l](e);
    },
    has(t, l) {
      return l in t || l in Ll;
    }
  })) : e.proxy;
}
function cr(e, t = !0) {
  return Te(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function fr(e) {
  return Te(e) && "__vccOpts" in e;
}
const de = (e, t) => iu(e, t, Gl);
function ge(e, t, l) {
  try {
    xn(-1);
    const n = arguments.length;
    return n === 2 ? ze(t) && !Pe(t) ? Jl(t) ? j(e, null, [t]) : j(e, t) : j(e, null, t) : (n > 3 ? l = Array.prototype.slice.call(arguments, 2) : n === 3 && Jl(l) && (l = [l]), j(e, t, l));
  } finally {
    xn(1);
  }
}
const vr = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ka;
const ki = typeof window < "u" && window.trustedTypes;
if (ki)
  try {
    ka = /* @__PURE__ */ ki.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const ao = ka ? (e) => ka.createHTML(e) : (e) => e, mr = "http://www.w3.org/2000/svg", hr = "http://www.w3.org/1998/Math/MathML", Nt = typeof document < "u" ? document : null, wi = Nt && /* @__PURE__ */ Nt.createElement("template"), pr = {
  insert: (e, t, l) => {
    t.insertBefore(e, l || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, l, n) => {
    const a = t === "svg" ? Nt.createElementNS(mr, e) : t === "mathml" ? Nt.createElementNS(hr, e) : l ? Nt.createElement(e, { is: l }) : Nt.createElement(e);
    return e === "select" && n && n.multiple != null && a.setAttribute("multiple", n.multiple), a;
  },
  createText: (e) => Nt.createTextNode(e),
  createComment: (e) => Nt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Nt.querySelector(e),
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
      wi.innerHTML = ao(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = wi.content;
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
}, yr = Symbol("_vtc");
function gr(e, t, l) {
  const n = e[yr];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : l ? e.setAttribute("class", t) : e.className = t;
}
const In = Symbol("_vod"), io = Symbol("_vsh"), rl = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: l }) {
    e[In] = e.style.display === "none" ? "" : e.style.display, l && t ? l.beforeEnter(e) : Al(e, t);
  },
  mounted(e, { value: t }, { transition: l }) {
    l && t && l.enter(e);
  },
  updated(e, { value: t, oldValue: l }, { transition: n }) {
    !t != !l && (n ? t ? (n.beforeEnter(e), Al(e, !0), n.enter(e)) : n.leave(e, () => {
      Al(e, !1);
    }) : Al(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Al(e, t);
  }
};
function Al(e, t) {
  e.style.display = t ? e[In] : "none", e[io] = !t;
}
const br = Symbol(""), kr = /(?:^|;)\s*display\s*:/;
function wr(e, t, l) {
  const n = e.style, a = Ze(l);
  let i = !1;
  if (l && !a) {
    if (t)
      if (Ze(t))
        for (const s of t.split(";")) {
          const o = s.slice(0, s.indexOf(":")).trim();
          l[o] == null && hn(n, o, "");
        }
      else
        for (const s in t)
          l[s] == null && hn(n, s, "");
    for (const s in l)
      s === "display" && (i = !0), hn(n, s, l[s]);
  } else if (a) {
    if (t !== l) {
      const s = n[br];
      s && (l += ";" + s), n.cssText = l, i = kr.test(l);
    }
  } else t && e.removeAttribute("style");
  In in e && (e[In] = i ? n.display : "", e[io] && (n.display = "none"));
}
const Ci = /\s*!important$/;
function hn(e, t, l) {
  if (Pe(l))
    l.forEach((n) => hn(e, t, n));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const n = Cr(e, t);
    Ci.test(l) ? e.setProperty(
      Kt(n),
      l.replace(Ci, ""),
      "important"
    ) : e[n] = l;
  }
}
const $i = ["Webkit", "Moz", "ms"], la = {};
function Cr(e, t) {
  const l = la[t];
  if (l)
    return l;
  let n = wt(t);
  if (n !== "filter" && n in e)
    return la[t] = n;
  n = qn(n);
  for (let a = 0; a < $i.length; a++) {
    const i = $i[a] + n;
    if (i in e)
      return la[t] = i;
  }
  return t;
}
const Si = "http://www.w3.org/1999/xlink";
function xi(e, t, l, n, a, i = Uo(t)) {
  n && t.startsWith("xlink:") ? l == null ? e.removeAttributeNS(Si, t.slice(6, t.length)) : e.setAttributeNS(Si, t, l) : l == null || i && !ts(l) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : Vt(l) ? String(l) : l
  );
}
function Vi(e, t, l, n, a) {
  if (t === "innerHTML" || t === "textContent") {
    l != null && (e[t] = t === "innerHTML" ? ao(l) : l);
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
    o === "boolean" ? l = ts(l) : l == null && o === "string" ? (l = "", s = !0) : o === "number" && (l = 0, s = !0);
  }
  try {
    e[t] = l;
  } catch {
  }
  s && e.removeAttribute(a || t);
}
function Dt(e, t, l, n) {
  e.addEventListener(t, l, n);
}
function $r(e, t, l, n) {
  e.removeEventListener(t, l, n);
}
const Ii = Symbol("_vei");
function Sr(e, t, l, n, a = null) {
  const i = e[Ii] || (e[Ii] = {}), s = i[t];
  if (n && s)
    s.value = n;
  else {
    const [o, d] = xr(t);
    if (n) {
      const u = i[t] = Pr(
        n,
        a
      );
      Dt(e, o, u, d);
    } else s && ($r(e, o, s, d), i[t] = void 0);
  }
}
const Pi = /(?:Once|Passive|Capture)$/;
function xr(e) {
  let t;
  if (Pi.test(e)) {
    t = {};
    let n;
    for (; n = e.match(Pi); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Kt(e.slice(2)), t];
}
let na = 0;
const Vr = /* @__PURE__ */ Promise.resolve(), Ir = () => na || (Vr.then(() => na = 0), na = Date.now());
function Pr(e, t) {
  const l = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= l.attached)
      return;
    Ot(
      Tr(n, l.value),
      t,
      5,
      [n]
    );
  };
  return l.value = e, l.attached = Ir(), l;
}
function Tr(e, t) {
  if (Pe(t)) {
    const l = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      l.call(e), e._stopped = !0;
    }, t.map(
      (n) => (a) => !a._stopped && n && n(a)
    );
  } else
    return t;
}
const Ti = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Ur = (e, t, l, n, a, i) => {
  const s = a === "svg";
  t === "class" ? gr(e, n, s) : t === "style" ? wr(e, l, n) : Nn(t) ? Ta(t) || Sr(e, t, l, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Er(e, t, n, s)) ? (Vi(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && xi(e, t, n, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Ze(n)) ? Vi(e, wt(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), xi(e, t, n, s));
};
function Er(e, t, l, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Ti(t) && Te(l));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return Ti(t) && Ze(l) ? !1 : t in e;
}
const tl = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Pe(t) ? (l) => dn(t, l) : t;
};
function Or(e) {
  e.target.composing = !0;
}
function Ui(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const St = Symbol("_assign"), Oe = {
  created(e, { modifiers: { lazy: t, trim: l, number: n } }, a) {
    e[St] = tl(a);
    const i = n || a.props && a.props.type === "number";
    Dt(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let o = e.value;
      l && (o = o.trim()), i && (o = yn(o)), e[St](o);
    }), l && Dt(e, "change", () => {
      e.value = e.value.trim();
    }), t || (Dt(e, "compositionstart", Or), Dt(e, "compositionend", Ui), Dt(e, "change", Ui));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: l, modifiers: { lazy: n, trim: a, number: i } }, s) {
    if (e[St] = tl(s), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? yn(e.value) : e.value, d = t ?? "";
    o !== d && (document.activeElement === e && e.type !== "range" && (n && t === l || a && e.value.trim() === d) || (e.value = d));
  }
}, Pn = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[St] = tl(l), Dt(e, "change", () => {
      const n = e._modelValue, a = xl(e), i = e.checked, s = e[St];
      if (Pe(n)) {
        const o = Oa(n, a), d = o !== -1;
        if (i && !d)
          s(n.concat(a));
        else if (!i && d) {
          const u = [...n];
          u.splice(o, 1), s(u);
        }
      } else if (Il(n)) {
        const o = new Set(n);
        i ? o.add(a) : o.delete(a), s(o);
      } else
        s(oo(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Ei,
  beforeUpdate(e, t, l) {
    e[St] = tl(l), Ei(e, t, l);
  }
};
function Ei(e, { value: t, oldValue: l }, n) {
  e._modelValue = t;
  let a;
  if (Pe(t))
    a = Oa(t, n.props.value) > -1;
  else if (Il(t))
    a = t.has(n.props.value);
  else {
    if (t === l) return;
    a = dl(t, oo(e, !0));
  }
  e.checked !== a && (e.checked = a);
}
const so = {
  created(e, { value: t }, l) {
    e.checked = dl(t, l.props.value), e[St] = tl(l), Dt(e, "change", () => {
      e[St](xl(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: l }, n) {
    e[St] = tl(n), t !== l && (e.checked = dl(t, n.props.value));
  }
}, _e = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: l } }, n) {
    const a = Il(t);
    Dt(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => l ? yn(xl(s)) : xl(s)
      );
      e[St](
        e.multiple ? a ? new Set(i) : i : i[0]
      ), e._assigning = !0, Pl(() => {
        e._assigning = !1;
      });
    }), e[St] = tl(n);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Oi(e, t);
  },
  beforeUpdate(e, t, l) {
    e[St] = tl(l);
  },
  updated(e, { value: t }) {
    e._assigning || Oi(e, t);
  }
};
function Oi(e, t) {
  const l = e.multiple, n = Pe(t);
  if (!(l && !n && !Il(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const s = e.options[a], o = xl(s);
      if (l)
        if (n) {
          const d = typeof o;
          d === "string" || d === "number" ? s.selected = t.some((u) => String(u) === String(o)) : s.selected = Oa(t, o) > -1;
        } else
          s.selected = t.has(o);
      else if (dl(xl(s), t)) {
        e.selectedIndex !== a && (e.selectedIndex = a);
        return;
      }
    }
    !l && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function xl(e) {
  return "_value" in e ? e._value : e.value;
}
function oo(e, t) {
  const l = t ? "_trueValue" : "_falseValue";
  return l in e ? e[l] : t;
}
const uo = {
  created(e, t, l) {
    on(e, t, l, null, "created");
  },
  mounted(e, t, l) {
    on(e, t, l, null, "mounted");
  },
  beforeUpdate(e, t, l, n) {
    on(e, t, l, n, "beforeUpdate");
  },
  updated(e, t, l, n) {
    on(e, t, l, n, "updated");
  }
};
function Ar(e, t) {
  switch (e) {
    case "SELECT":
      return _e;
    case "TEXTAREA":
      return Oe;
    default:
      switch (t) {
        case "checkbox":
          return Pn;
        case "radio":
          return so;
        default:
          return Oe;
      }
  }
}
function on(e, t, l, n, a) {
  const s = Ar(
    e.tagName,
    l.props && l.props.type
  )[a];
  s && s(e, t, l, n);
}
const Mr = ["ctrl", "shift", "alt", "meta"], Rr = {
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
  exact: (e, t) => Mr.some((l) => e[`${l}Key`] && !t.includes(l))
}, Ue = (e, t) => {
  const l = e._withMods || (e._withMods = {}), n = t.join(".");
  return l[n] || (l[n] = ((a, ...i) => {
    for (let s = 0; s < t.length; s++) {
      const o = Rr[t[s]];
      if (o && o(a, t)) return;
    }
    return e(a, ...i);
  }));
}, Nr = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, zt = (e, t) => {
  const l = e._withKeys || (e._withKeys = {}), n = t.join(".");
  return l[n] || (l[n] = ((a) => {
    if (!("key" in a))
      return;
    const i = Kt(a.key);
    if (t.some(
      (s) => s === i || Nr[s] === i
    ))
      return e(a);
  }));
}, jr = /* @__PURE__ */ at({ patchProp: Ur }, pr);
let Ai;
function qr() {
  return Ai || (Ai = Du(jr));
}
const Xl = ((...e) => {
  const t = qr().createApp(...e), { mount: l } = t;
  return t.mount = (n) => {
    const a = Lr(n);
    if (!a) return;
    const i = t._component;
    !Te(i) && !i.render && !i.template && (i.template = a.innerHTML), a.nodeType === 1 && (a.textContent = "");
    const s = l(a, !1, Dr(a));
    return a instanceof Element && (a.removeAttribute("v-cloak"), a.setAttribute("data-v-app", "")), s;
  }, t;
});
function Dr(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Lr(e) {
  return Ze(e) ? document.querySelector(e) : e;
}
const Fr = ["aria-labelledby"], Br = { class: "between" }, zr = ["id"], Ht = {
  __name: "Overlay",
  props: /* @__PURE__ */ et({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = ot(e, "modelValue"), l = I(), n = _l();
    let a;
    return Ba(() => {
      var i;
      (i = l.value) != null && i.open && l.value.close();
    }), De(
      [t, l],
      ([i, s]) => {
        s && (i && !s.open ? (a = document.activeElement, s.showModal()) : !i && s.open && s.close());
      },
      { flush: "post" }
    ), (i, s) => (r(), m("dialog", {
      ref_key: "el",
      ref: l,
      class: Qe(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": Z(n),
      onClose: s[2] || (s[2] = (o) => {
        var d;
        t.value = !1, (d = Z(a)) == null || d.focus();
      }),
      onClick: s[3] || (s[3] = Ue((o) => l.value.close(), ["self"]))
    }, [
      f("div", null, [
        f("div", Br, [
          f("h2", { id: Z(n) }, v(e.title), 9, zr),
          f("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = Ue((o) => l.value.close(), ["stop"])),
            onMousedown: s[1] || (s[1] = Ue(() => {
            }, ["prevent"]))
          }, " × ", 32)
        ]),
        dt(i.$slots, "default")
      ])
    ], 42, Fr));
  }
}, Hr = {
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
}, ro = {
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
}, Mi = {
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
}, gt = (e, t) => t(Hr[e] || ro[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), Kr = {
  "/v1/api/products/{sku}/verify": "بررسی اعتبار کد محصول",
  "/v1/api/Product/WithoutImageExcel/Download/{trackId}": "دریافت فایل محصولات بدون تصویر",
  "/v1/api/Defaults": "نمایش پیش‌فرض‌های کاتالوگ",
  "/v1/api/City/ByProvince/{provinceId}": "شهرهای استان",
  "/v1/api/Province/ByCountry/{countryId}": "استان‌های کشور",
  "/checkout/api/moderation": "صف بررسی دیدگاه‌ها",
  "/checkout/api/ratings/pending": "صف بررسی امتیازها"
};
function Wr(e, t, l, n, a, i) {
  var o, d;
  const s = [];
  for (const [u, c] of Object.entries(e.paths))
    if (!(u.includes("/Me/") || u.startsWith("/my-") || u.includes("WalletTopUps") || u.includes("/Debug/") || u.includes("/Callback/") || u.startsWith("/callback/")) && !(t === "wishlist" && u !== "/admin/api/popular-wishes") && !(t === "identity" && !u.startsWith("/admin/api/sessions")) && !(t === "catalog" && !u.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && u !== "/checkout/api/moderation" || t === "ratings" && u !== "/checkout/api/ratings/pending") && !(t === "notification" && u !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(u)) && !(t === "integration" && !u.startsWith("/integration/")) && !(t === "payment" && u === "/v1/api/Payment") && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(u) || !a && u.startsWith("/signing-keys/"))))
      for (const [h, p] of Object.entries(c)) {
        if (!n && h !== "get") continue;
        const y = u.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((M) => !M.startsWith("{")), g = y[0], k = y.at(-1), w = {
          get: u.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[h], b = l(
          Kr[u] || (Mi[k] ? (["keys", "Preferences"].includes(k) ? w + " " : "") + Mi[k] : y.length > 1 ? w + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[k] || k) : w) + " " + (ro[g] || { api: "فروشگاه", media: "رسانه" }[g] || g),
          h.toUpperCase() + " · " + y.join(" / ")
        ), T = ((o = p.requestBody) == null ? void 0 : o.content) || {}, A = wa(e, ((d = T["application/json"]) == null ? void 0 : d.schema) || {}), S = (p.parameters || []).filter(
          (M) => ["path", "query"].includes(M.in) && !(u === "/tickets/search" && M.name === "preview")
        );
        s.push({
          title: b,
          method: h,
          path: u,
          resource: g,
          params: S,
          schema: A,
          binary: !!p.requestBody && !T["application/json"],
          key: h + " " + u
        });
      }
  return s;
}
function wa(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function Tn(e) {
  return Array.isArray(e) ? e.map(Tn) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, l]) => [t, Tn(l)])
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
const Jr = ["title", "disabled"], Gr = ["src"], Xr = { key: 0 }, Yr = { class: "portrait-editor" }, Qr = ["src"], Zr = ["disabled"], _r = ["disabled"], ed = {
  key: 0,
  role: "alert"
}, td = ["disabled"], aa = "/admin/api/me", ld = {
  __name: "StaffCard",
  props: ["t", "owner"],
  setup(e) {
    const t = I(), l = I({}), n = I(!1), a = I(!1), i = I("");
    Ct(async () => {
      try {
        t.value = await We(aa);
      } catch {
        i.value = e.t("بارگیری نمایه ممکن نشد.", "Could not load profile.");
      }
    });
    async function s(d) {
      const u = d.target.files[0];
      if (d.target.value = "", !u) return;
      a.value = !0, i.value = "";
      let c;
      try {
        if (u.size > 8388608 || !["image/png", "image/jpeg", "image/webp"].includes(u.type)) throw Error();
        c = await createImageBitmap(u);
        const h = document.createElement("canvas"), p = Math.min(c.width, c.height);
        h.width = h.height = 256;
        const y = h.getContext("2d");
        y.fillStyle = "#fff", y.fillRect(0, 0, 256, 256), y.drawImage(c, (c.width - p) / 2, (c.height - p) / 2, p, p, 0, 0, 256, 256), l.value.portrait = h.toDataURL("image/jpeg", 0.88).split(",")[1];
      } catch {
        i.value = e.t("تصویر معتبر تا ۸ مگابایت انتخاب کنید.", "Choose an image up to 8 MiB.");
      } finally {
        c == null || c.close(), a.value = !1;
      }
    }
    async function o() {
      if (!a.value) {
        a.value = !0;
        try {
          const d = { name: l.value.name.trim(), phone: l.value.phone.replace(/[۰-۹٠-٩]/g, (u) => u.charCodeAt(0) & 15).trim() };
          l.value.portrait !== t.value.portrait && (d.portrait = l.value.portrait), await We(aa, "put", d), t.value = await We(aa), n.value = !1;
        } catch {
          i.value = e.t("نام و شماره تماس را بررسی کنید.", "Check your details.");
        } finally {
          a.value = !1;
        }
      }
    }
    return (d, u) => {
      var c, h, p;
      return r(), m(D, null, [
        f("button", {
          class: "profile-button",
          title: i.value || e.t("نمایهٔ من", "My profile"),
          disabled: !t.value,
          onClick: u[0] || (u[0] = (y) => {
            l.value = { ...t.value }, i.value = "", n.value = !0;
          })
        }, [
          (c = t.value) != null && c.portrait ? (r(), m("img", {
            key: 0,
            class: "staff-photo",
            src: "data:image/jpeg;base64," + t.value.portrait,
            alt: ""
          }, null, 8, Gr)) : P("", !0),
          f("span", null, [
            f("b", null, v(e.t("کاروانک", "Carvanak")), 1),
            f("small", null, v((h = t.value) == null ? void 0 : h.name), 1),
            (p = t.value) != null && p.phone ? (r(), m("bdi", Xr, v(t.value.phone), 1)) : P("", !0)
          ])
        ], 8, Jr),
        j(Ht, {
          modelValue: n.value,
          "onUpdate:modelValue": u[5] || (u[5] = (y) => n.value = y),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: he(() => [
            f("form", {
              class: "staff-card-form",
              onSubmit: Ue(o, ["prevent"])
            }, [
              f("div", Yr, [
                l.value.portrait ? (r(), m("img", {
                  key: 0,
                  class: "staff-photo",
                  src: "data:image/jpeg;base64," + l.value.portrait,
                  alt: ""
                }, null, 8, Qr)) : P("", !0),
                f("input", {
                  hidden: "",
                  ref: "photoInput",
                  type: "file",
                  accept: "image/png,image/jpeg,image/webp",
                  onChange: s
                }, null, 544),
                f("button", {
                  type: "button",
                  disabled: a.value,
                  onClick: u[1] || (u[1] = (y) => d.$refs.photoInput.click())
                }, v(e.t("انتخاب عکس", "Choose photo")), 9, Zr),
                l.value.portrait ? (r(), m("button", {
                  key: 1,
                  type: "button",
                  disabled: a.value,
                  onClick: u[2] || (u[2] = (y) => l.value.portrait = "")
                }, v(e.t("حذف عکس", "Remove photo")), 9, _r)) : P("", !0)
              ]),
              f("label", null, [
                X(v(e.t("نام و نام خانوادگی", "Full name")), 1),
                Ce(f("input", {
                  "onUpdate:modelValue": u[3] || (u[3] = (y) => l.value.name = y),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [Oe, l.value.name]
                ])
              ]),
              f("label", null, [
                X(v(e.t("شماره تماس", "Phone")), 1),
                Ce(f("input", {
                  "onUpdate:modelValue": u[4] || (u[4] = (y) => l.value.phone = y),
                  type: "tel",
                  dir: "ltr",
                  maxlength: "20",
                  autocomplete: "tel"
                }, null, 512), [
                  [Oe, l.value.phone]
                ])
              ]),
              i.value ? (r(), m("p", ed, v(i.value), 1)) : P("", !0),
              f("button", { disabled: a.value }, v(e.t("ذخیره", "Save")), 9, td)
            ], 32)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ], 64);
    };
  }
};
function pt(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const nd = [
  ["فروش و مالی", "Sales", "orders baskets invoices payments"],
  ["کالا و انبار", "Catalog", "products taxonomy inventory library"],
  ["ارتباط با مشتری", "Customers", "customers support messages reviews ratings"],
  ["موقعیت‌ها", "Locations", "locations provinces cities"],
  ["بازاریابی", "Marketing", "coupons referrals popular"],
  ["ویترین و محتوا", "Storefront", "navigation content themes"],
  ["مدیریت و اتصال", "Administration", "team connections licenses registry reference-integration"]
];
function ad(e, t, l, n) {
  const a = [...e.querySelectorAll("a")], i = [], s = new Set(a.filter((p) => p.hash !== "#overview"));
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
  const u = () => {
    var y, g;
    const p = pt(t.value);
    for (const k of a) k.hidden = !pt(k.textContent + " " + k.hash + (k.hash === "#support" ? " تیکت" : "") + " " + (((g = (y = k.closest("details")) == null ? void 0 : y.querySelector("summary")) == null ? void 0 : g.textContent) || "")).includes(p);
    for (const k of i)
      k.hidden = !k.querySelector("a:not([hidden])"), k.open = p ? !k.hidden : !!o[k.dataset.group] || !!k.querySelector("[aria-current]");
    c.textContent = a.some((k) => !k.hidden) ? "" : l("بخشی پیدا نشد", "No matching section");
  };
  for (const [p, y, g] of [...nd, ["سایر", "Other", ""]]) {
    const k = [...s].filter((M) => !g || g.split(" ").includes(M.hash.slice(1)));
    if (!k.length) continue;
    const w = document.createElement("details"), b = document.createElement("summary");
    w.dataset.group = y, b.textContent = l(p, y);
    const T = document.createElement("small");
    T.className = "nav-count", T.textContent = k.length.toLocaleString(document.documentElement.lang), b.append(T), w.append(b);
    const A = /* @__PURE__ */ new Map(), S = { catalog: l("کاتالوگ", "Catalog"), customer: l("مشتریان", "Customers"), identity: l("هویت", "Identity"), content: l("محتوا", "Content") };
    for (const M of k) {
      const q = M.dataset.module || "";
      if (y === "Locations" || !S[q] || k.filter((z) => z.dataset.module === q).length < 2) {
        w.append(M);
        continue;
      }
      if (!A.has(q)) {
        const z = document.createElement("details"), N = document.createElement("summary");
        z.dataset.group = y + "-" + q, N.textContent = S[q], z.append(N), w.append(z), A.set(q, z), i.push(z), z.open = o[z.dataset.group] ?? !0, o[z.dataset.group] = z.open, N.addEventListener("click", () => {
          t.value || (o[z.dataset.group] = !z.open, d());
        });
      }
      A.get(q).append(M);
    }
    for (const M of k) s.delete(M);
    w.open = o[y] ?? i.length === 0, o[y] = w.open, b.addEventListener("click", () => {
      pt(t.value) || (o[y] = !w.open, d());
    }), i.push(w), e.append(w);
  }
  const c = document.createElement("span");
  c.className = "search-empty", c.setAttribute("role", "status"), e.append(c);
  const h = () => {
    t.value = "", u();
  };
  t.addEventListener("input", u), t.addEventListener("keydown", (p) => {
    var y;
    p.isComposing || (p.key === "Escape" && h(), p.key === "Enter" && ((y = e.querySelector("a:not([hidden])")) == null || y.click()));
  });
  for (const p of a) p.addEventListener("click", h);
  return function(y) {
    var g;
    for (const k of a)
      if (k.hash === y) {
        k.setAttribute("aria-current", "page");
        const w = k.closest("details");
        if (w) {
          w.open = !0;
          const b = (g = w.parentElement) == null ? void 0 : g.closest("details");
          b && (b.open = !0);
        }
        e.clientHeight && (e.scrollTop += k.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else k.removeAttribute("aria-current");
  };
}
const id = ["for"], sd = { class: "ck-entry" }, od = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], ud = ["disabled"], rd = ["aria-label", "disabled"], dd = ["aria-label", "aria-multiselectable", "aria-busy", "id"], cd = ["role", "aria-label"], fd = { key: 0 }, vd = ["id", "aria-selected", "aria-disabled", "data-active", "onClick"], md = { "aria-hidden": "true" }, hd = {
  key: 0,
  role: "status"
}, pd = {
  key: 0,
  class: "ck-chips"
}, yd = ["disabled", "aria-label", "onClick"], gd = {
  key: 1,
  "aria-live": "polite"
}, Et = {
  __name: "ComboBox",
  props: /* @__PURE__ */ et({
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
  emits: /* @__PURE__ */ et(["search"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = ot(e, "modelValue"), a = t, i = _l(), s = I(), o = I(), d = I(!1), u = I(""), c = I(-1), h = de(
      () => l.multiple ? n.value ?? [] : n.value == null ? [] : [n.value]
    ), p = de(
      () => l.options.map(
        (K) => typeof K == "string" ? { value: K, label: K } : K
      )
    ), y = de(
      () => new Map(p.value.map((K) => [K.value, K.label]))
    ), g = de(
      () => p.value.map((K) => {
        const F = l.grouped ? K.group || "سایر" : "";
        return {
          item: K,
          key: F,
          term: pt(K.label + " " + F + " " + (K.keywords || ""))
        };
      })
    ), k = de(() => {
      const K = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const F = pt(u.value);
      for (const { item: B, key: H, term: be } of g.value)
        be.includes(F) && (K.has(H) || K.set(H, []), K.get(H).push(B));
      let te = 0;
      return Array.from(K, ([B, H]) => ({
        name: B,
        rows: H.map((be) => ({ ...be, index: te++ }))
      }));
    }), w = de(() => k.value.flatMap((K) => K.rows)), b = (K) => h.value.includes(K.value), T = (K) => K.disabled || !b(K) && l.multiple && l.max != null && h.value.length >= l.max, A = de(() => w.value.filter((K) => !T(K)));
    function S(K) {
      c.value = K, Pl(
        () => {
          var F, te;
          return (te = (F = s.value) == null ? void 0 : F.querySelector('[data-active="true"]')) == null ? void 0 : te.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function M() {
      var K;
      S(((K = A.value.find(b) || A.value[0]) == null ? void 0 : K.index) ?? -1);
    }
    De(A, () => {
      d.value && M();
    }), De(u, (K) => a("search", K)), De(
      () => l.disabled,
      (K) => {
        K && z();
      }
    );
    function q() {
      l.disabled || d.value || (d.value = !0, M());
    }
    function z() {
      d.value = !1, u.value = "", c.value = -1;
    }
    function N(K) {
      n.value = h.value.filter((F) => F !== K), o.value.focus();
    }
    function Q(K) {
      !K || T(K) || (l.multiple ? (b(K) ? N(K.value) : n.value = [...h.value, K.value], u.value = "") : (n.value = K.value, z()), o.value.focus());
    }
    function Y(K) {
      if (K.isComposing) return;
      if (K.key === "Backspace" && l.multiple && !u.value && h.value.length) {
        K.preventDefault(), N(h.value.at(-1));
        return;
      }
      if (K.key === "Escape" && d.value) {
        K.preventDefault(), K.stopPropagation(), z();
        return;
      }
      if (K.key === "Tab") {
        z();
        return;
      }
      if (K.key === "Enter" || !l.searchable && K.key === " ") {
        K.preventDefault(), d.value ? Q(w.value[c.value]) : q();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(K.key) || l.searchable && ["Home", "End"].includes(K.key) && u.value)
        return;
      K.preventDefault();
      const F = A.value, te = d.value;
      if (q(), !F.length) return;
      const B = F.findIndex((be) => be.index === c.value), H = K.key === "Home" ? 0 : K.key === "End" ? F.length - 1 : te ? (B + (K.key === "ArrowDown" ? 1 : -1) + F.length) % F.length : K.key === "ArrowUp" ? F.length - 1 : Math.max(B, 0);
      S(F[H].index);
    }
    function re(K) {
      var F;
      !s.value.contains(K.target) && !((F = s.value.closest("dialog")) != null && F.contains(K.target)) && z();
    }
    return Ct(() => document.addEventListener("pointerdown", re)), Jt(() => document.removeEventListener("pointerdown", re)), (K, F) => (r(), m("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: F[5] || (F[5] = (te) => {
        s.value.contains(te.relatedTarget) || z();
      })
    }, [
      f("label", { for: Z(i) }, v(e.label), 9, id),
      f("div", sd, [
        f("input", {
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !h.value.some((te) => te != null && te !== ""),
          id: Z(i),
          "aria-expanded": d.value,
          "aria-controls": Z(i) + "-list",
          "aria-activedescendant": d.value && c.value >= 0 ? Z(i) + "-opt" + c.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: d.value ? u.value : e.multiple ? "" : y.value.get(n.value) ?? n.value ?? "",
          placeholder: d.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: Y,
          onClick: q,
          onInput: F[0] || (F[0] = (te) => {
            q(), u.value = te.target.value;
          })
        }, null, 40, od),
        e.clearable && h.value.length ? (r(), m("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: F[1] || (F[1] = (te) => {
            n.value = e.multiple ? [] : null, z(), o.value.focus();
          })
        }, " × ", 8, ud)) : P("", !0),
        f("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": d.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: F[2] || (F[2] = Ue(() => {
          }, ["prevent"])),
          onClick: F[3] || (F[3] = (te) => {
            o.value.focus(), d.value ? z() : q();
          })
        }, [...F[6] || (F[6] = [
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
        ])], 40, rd)
      ]),
      Ce(f("div", {
        class: "ck-list",
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: Z(i) + "-list",
        onMousedown: F[4] || (F[4] = Ue(() => {
        }, ["prevent"]))
      }, [
        (r(!0), m(D, null, fe(k.value, (te) => (r(), m("div", {
          key: te.name,
          role: te.name ? "group" : void 0,
          "aria-label": te.name || void 0
        }, [
          te.name ? (r(), m("strong", fd, v(te.name), 1)) : P("", !0),
          (r(!0), m(D, null, fe(te.rows, (B) => (r(), m("div", {
            key: B.value,
            role: "option",
            id: Z(i) + "-opt" + B.index,
            "aria-selected": b(B),
            "aria-disabled": !!T(B),
            "data-active": c.value === B.index,
            onClick: (H) => Q(B)
          }, [
            X(v(B.label), 1),
            f("span", md, v(b(B) ? "✓" : ""), 1)
          ], 8, vd))), 128))
        ], 8, cd))), 128)),
        w.value.length ? P("", !0) : (r(), m("p", hd, v(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, dd), [
        [rl, d.value]
      ]),
      e.multiple && h.value.length ? (r(), m("div", pd, [
        (r(!0), m(D, null, fe(h.value, (te) => (r(), m("span", {
          class: "pill",
          key: te
        }, [
          X(v(y.value.get(te) ?? te), 1),
          f("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (y.value.get(te) ?? te),
            onClick: (B) => N(te)
          }, " × ", 8, yd)
        ]))), 128))
      ])) : P("", !0),
      e.multiple && e.max != null ? (r(), m("small", gd, v(h.value.length) + " از " + v(e.max) + " انتخاب شده", 1)) : P("", !0)
    ], 544));
  }
}, Xe = {
  __name: "SelectBox",
  setup(e) {
    const t = I(), l = hl([]), n = I(), a = I(""), i = I(!1), s = I(!1);
    let o = "";
    function d() {
      var g, k, w;
      const c = (g = t.value) == null ? void 0 : g.querySelector("select");
      if (!c) return;
      const h = Array.from(c.options, (b, T) => ({ label: b.label, value: T, disabled: b.disabled })), p = JSON.stringify(h);
      p !== o && (l.value = h, o = p), n.value = c.selectedIndex < 0 ? null : c.selectedIndex, i.value = c.disabled, s.value = c.required && !c.value;
      const y = c.closest("label");
      a.value = c.getAttribute("aria-label") || ((w = (k = y == null ? void 0 : y.firstChild) == null ? void 0 : k.textContent) == null ? void 0 : w.trim()) || c.name || "انتخاب";
    }
    function u(c) {
      const h = t.value.querySelector("select");
      h.selectedIndex = c, h.dispatchEvent(new Event("change", { bubbles: !0 })), Pl(d);
    }
    return Ct(d), Es(d), (c, h) => (r(), m("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      f("span", {
        hidden: "",
        onChange: d,
        onInvalidCapture: h[0] || (h[0] = Ue((p) => {
          var y;
          return (y = t.value.querySelector("input")) == null ? void 0 : y.focus();
        }, ["prevent"]))
      }, [
        dt(c.$slots, "default")
      ], 32),
      j(Et, {
        label: a.value,
        options: l.value,
        disabled: i.value,
        required: s.value,
        searchable: l.value.length > 6,
        "model-value": n.value,
        "onUpdate:modelValue": u
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, bd = ["width", "height"], kd = ["innerHTML"], wd = ["href"], Me = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = typeof icons > "u" ? null : icons;
    return (l, n) => (r(), m("svg", {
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
      Z(t) ? (r(), m("g", {
        key: 0,
        innerHTML: Z(t)[e.name]
      }, null, 8, kd)) : (r(), m("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, wd))
    ], 8, bd));
  }
}, Cd = { class: "dt-photo" }, $d = ["src", "alt"], Ri = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, l = I(!1);
    return De(
      () => t.src,
      () => l.value = !1
    ), (n, a) => (r(), m("span", Cd, [
      e.src && !l.value ? (r(), m("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: a[0] || (a[0] = (i) => l.value = !0)
      }, null, 40, $d)) : (r(), ye(Me, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function Sd(e, t, { search: l = "", filters: n = {}, sort: a = [], locale: i = "fa" }) {
  const s = pt(l), o = t.filter((h) => h.searchable !== !1), d = [];
  for (const { key: h, type: p } of t) {
    const y = n[h];
    if (y != null) {
      if (p === "number" || p === "date") {
        const g = p === "number" ? (k) => Number(
          String(k).replace(/[۰-۹٠-٩]/g, (w) => w.charCodeAt(0) & 15)
        ) : String;
        for (const k of ["min", "max"]) {
          if (y[k] == null || y[k] === "") continue;
          const w = g(y[k]);
          d.push(
            (b) => b[h] != null && b[h] !== "" && (k === "min" ? g(b[h]) >= w : g(b[h]) <= w)
          );
        }
      } else if (Array.isArray(y)) {
        if (y.length) {
          const g = new Set(y);
          d.push((k) => g.has(k[h]));
        }
      } else if (pt(y)) {
        const g = pt(y);
        d.push((k) => pt(k[h]).includes(g));
      }
    }
  }
  const u = s || d.length ? e.filter(
    (h) => d.every((p) => p(h)) && (!s || o.some((p) => pt(h[p.key]).includes(s)))
  ) : e;
  if (!a.length) return u;
  const c = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return u.slice().sort((h, p) => {
    for (const { key: y, desc: g } of a) {
      const k = h[y], w = p[y];
      if (k == null && w == null) continue;
      if (k == null || w == null) return k == null ? 1 : -1;
      const b = typeof k == "number" && typeof w == "number" ? k - w : c(k, w);
      if (b) return g ? -b : b;
    }
    return 0;
  });
}
function xd(e, t, l) {
  return l ? e.slice((t - 1) * l, t * l) : e;
}
function Vd(e, t, l) {
  const n = e.find((i) => i.key === t), a = l ? e.slice() : [];
  return n ? n.desc ? a.filter((i) => i.key !== t) : l ? a.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...a, { key: t, desc: !1 }];
}
function Id(e, t) {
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
function un(e, t = {}) {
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
const cl = ({ tone: e = "info", toast: t }, { slots: l, emit: n }) => {
  var a;
  return ge(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (a = l.default) == null ? void 0 : a.call(l),
      t && ge(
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
cl.props = { tone: String, toast: Boolean };
cl.emits = ["dismiss"];
const Ca = ({ skeleton: e, label: t = "در حال بارگذاری" }) => ge("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  ge("span", { class: e ? "ck-hidden" : "ck-spin" }),
  ge("span", { class: e ? "ck-hidden" : "" }, t)
]);
Ca.props = { skeleton: Boolean, label: String };
const Xa = ({ title: e }, { slots: t }) => {
  var l, n;
  return ge("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    ge("h3", e),
    (n = t.default) == null ? void 0 : n.call(t)
  ]);
};
Xa.props = ["title"];
const tn = ({ modelValue: e, total: t, edges: l, label: n = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
  const s = (d, u) => ge(
    "button",
    {
      type: "button",
      "aria-label": u || (a === "fa" ? "صفحهٔ " : "Page ") + d.toLocaleString(a),
      disabled: d < 1 || d > t || l && !!u && d === e,
      "aria-current": !u && e === d ? "page" : void 0,
      onClick: () => i("update:modelValue", d)
    },
    u ? ge("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": !0, style: { transform: ["اول", "First", "قبلی", "Previous"].includes(u) === (a === "fa") ? "rotate(180deg)" : "none" } }, [ge("path", { fill: "none", stroke: "currentColor", "stroke-width": 2, d: ["اول", "First", "آخر", "Last"].includes(u) ? "M12 6l-6 6 6 6 M19 6l-6 6 6 6" : "M15 6l-6 6 6 6" })]) : d.toLocaleString(a)
  ), o = Math.max(1, Math.min(e - 1, t - 2));
  return ge("nav", { class: "ck-pages", "aria-label": n }, [
    l && s(1, a === "fa" ? "اول" : "First"),
    s(e - 1, a === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (d, u) => s(o + u)),
    s(e + 1, a === "fa" ? "بعدی" : "Next"),
    l && s(t, a === "fa" ? "آخر" : "Last")
  ]);
};
tn.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
tn.emits = ["update:modelValue"];
const Pd = { class: "ck-search" }, Td = ["aria-label", "placeholder", "onKeydown"], co = {
  __name: "SearchBox",
  props: /* @__PURE__ */ et({
    label: { default: "جست‌وجو" },
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = ot(e, "modelValue"), n = I(l.value);
    let a;
    De(l, (d) => {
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
    return Jt(() => clearTimeout(a)), (d, u) => (r(), m("label", Pd, [
      dt(d.$slots, "default"),
      Ce(f("input", {
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": u[0] || (u[0] = (c) => n.value = c),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: o,
        onKeydown: [
          zt(Ue(i, ["prevent"]), ["enter"]),
          zt(Ue(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, Td), [
        [Oe, n.value]
      ])
    ]));
  }
}, Ud = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], Ed = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Ge = {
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
    return (t, l) => (r(), m("button", {
      type: e.type,
      class: Qe(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (r(), m("span", Ed)) : dt(t.$slots, "icon", { key: 1 }),
      dt(t.$slots, "default")
    ], 10, Ud));
  }
}, Zt = 864e5, Od = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), Ad = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), pl = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function Jn(e) {
  const {
    month: t,
    day: l,
    year: n
  } = Object.fromEntries(
    Od.formatToParts(e * Zt).map((a) => [a.type, Number(a.value)])
  );
  return { year: n, month: t, date: l };
}
const $a = (e) => new Date(e * Zt).toISOString().slice(0, 10), rn = (e) => Date.parse(e + "T00:00:00Z") / Zt;
function ia() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / Zt;
}
function Md(e) {
  const { year: t, month: l, date: n } = Jn(e);
  return pl(
    [t, String(l).padStart(2, "0"), String(n).padStart(2, "0")].join(
      "/"
    )
  );
}
function Gn(e, t = 1) {
  const l = Date.UTC(e + 621, 2, 25) / Zt;
  return l - Jn(l).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const Ni = Gn(1200), ji = Gn(1600) - 1, sa = (e) => (e % 7 + 12) % 7;
function fo(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (l) => l.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function Rd(e) {
  const t = fo(e);
  if (!t) return null;
  const [l, n, a] = t;
  if (l < 1200 || l > 1599 || n < 1 || n > 12 || a < 1 || a > 31) return null;
  const i = Gn(l, n) + a - 1;
  return Jn(i).month === n ? i : null;
}
const Nd = { months: Ad, parts: Jn, start: Gn, display: Md, parse: Rd }, vo = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * Zt);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / Zt;
  },
  display(e) {
    return pl($a(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = fo(e);
    if (!t) return null;
    const [l, n, a] = t;
    if (l < 1e3 || n < 1 || n > 12 || a < 1 || a > 31) return null;
    const i = Date.UTC(l, n - 1, a) / Zt;
    return vo.parts(i).month === n ? i : null;
  }
}, jd = { class: "ck-field" }, qd = ["for"], Dd = { class: "ck-date" }, Ld = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], Fd = ["aria-label", "disabled"], Bd = ["id"], zd = ["aria-label"], Hd = { class: "between" }, Kd = { class: "ck-month" }, Wd = ["disabled"], Jd = ["value"], Gd = ["value", "disabled"], Xd = ["value"], Yd = ["value"], Qd = ["disabled"], Zd = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], _d = { class: "ck-actions" }, ec = ["disabled"], Un = {
  __name: "DatePicker",
  props: /* @__PURE__ */ et({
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
    const t = e, l = de(
      () => t.calendar === "gregory" ? vo : Nd
    ), n = (C) => l.value.parts(C), a = (C, E) => l.value.start(C, E), i = (C) => l.value.display(C), s = (C) => l.value.parse(C), o = de(() => l.value.months), d = ot(e, "modelValue"), u = _l(), c = I(), h = I(), p = I(""), y = I(""), g = I(ia()), k = I(ia()), w = de(
      () => t.min ? Math.max(Ni, rn(t.min)) : Ni
    ), b = de(
      () => t.max ? Math.min(ji, rn(t.max)) : ji
    ), T = de(() => d.value ? rn(d.value) : null), A = de(() => n(g.value)), S = de(() => a(A.value.year, A.value.month)), M = de(
      () => A.value.month === 12 ? a(A.value.year + 1) : a(A.value.year, A.value.month + 1)
    ), q = de(
      () => Array.from(
        { length: Math.max(0, n(b.value).year - n(w.value).year + 1) },
        (C, E) => n(w.value).year + E
      )
    );
    function z(C) {
      return C >= w.value && C <= b.value;
    }
    function N(C = "") {
      var E;
      y.value = C, (E = h.value) == null || E.setCustomValidity(C);
    }
    function Q(C) {
      N(
        C == null ? p.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : z(C) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    De(
      [d, h, l],
      ([C]) => {
        const E = C ? rn(C) : null;
        p.value = E === null ? "" : Number.isFinite(E) ? i(E) : C, C ? Q(E) : N();
      },
      { immediate: !0 }
    ), De([w, b], () => Q(s(p.value)));
    function Y() {
      const C = s(p.value);
      Q(C), y.value || (d.value = C === null ? "" : $a(C), C !== null && (p.value = i(C)));
    }
    function re(C) {
      z(C) && (d.value = $a(C), p.value = i(C), N(), c.value.close());
    }
    function K() {
      p.value = "", d.value = "", N(), c.value.close(), h.value.focus();
    }
    function F(C, E = !0) {
      g.value = Math.max(w.value, Math.min(b.value, C)), E && Pl(() => {
        var V;
        return (V = c.value.querySelector('[tabindex="0"]')) == null ? void 0 : V.focus();
      });
    }
    function te() {
      k.value = ia(), c.value.showModal(), F(Number.isFinite(T.value) ? T.value : k.value);
    }
    function B(C, E, V = !1) {
      const oe = E === 12 ? a(C + 1) : a(C, E + 1);
      F(Math.min(a(C, E) + A.value.date - 1, oe - 1), V);
    }
    function H(C, E = !1) {
      const { year: V, month: oe } = n(C > 0 ? M.value : S.value - 1);
      B(V, oe, E);
    }
    function be(C) {
      const E = g.value, V = getComputedStyle(c.value).direction === "rtl", oe = {
        ArrowLeft: V ? 1 : -1,
        ArrowRight: V ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -sa(E),
        End: 6 - sa(E)
      }[C.key];
      if (oe !== void 0) F(E + oe);
      else if (["PageUp", "PageDown"].includes(C.key)) {
        const we = C.key === "PageUp" ? -1 : 1;
        C.shiftKey ? B(A.value.year + we, A.value.month, !0) : H(we, !0);
      } else return;
      C.preventDefault();
    }
    return (C, E) => (r(), m("div", jd, [
      f("label", { for: Z(u) }, v(e.label), 9, qd),
      f("div", Dd, [
        Ce(f("input", {
          ref_key: "input",
          ref: h,
          id: Z(u),
          "onUpdate:modelValue": E[0] || (E[0] = (V) => p.value = V),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!y.value,
          "aria-describedby": Z(u) + "hint",
          onInput: E[1] || (E[1] = (V) => N()),
          onInvalid: E[2] || (E[2] = (V) => Q(s(p.value))),
          onBlur: Y,
          onKeydown: [
            zt(Ue(Y, ["prevent"]), ["enter"]),
            zt(Ue(te, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, Ld), [
          [Oe, p.value]
        ]),
        f("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || w.value > b.value,
          onClick: te
        }, [...E[10] || (E[10] = [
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
        ])], 8, Fd)
      ]),
      f("small", {
        id: Z(u) + "hint",
        "aria-live": "polite",
        class: Qe({ "ck-error": y.value })
      }, v(y.value || "سال / ماه / روز"), 11, Bd),
      f("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: c,
        "aria-label": "انتخاب " + e.label,
        onClick: E[9] || (E[9] = Ue((V) => c.value.close(), ["self"]))
      }, [
        f("div", null, [
          f("div", Hd, [
            f("strong", null, v(e.label), 1),
            f("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: E[3] || (E[3] = (V) => c.value.close())
            }, " × ")
          ]),
          f("div", Kd, [
            f("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: S.value <= w.value,
              onClick: E[4] || (E[4] = (V) => H(-1))
            }, " ‹ ", 8, Wd),
            j(Xe, null, {
              default: he(() => [
                f("select", {
                  "aria-label": "ماه",
                  value: A.value.month,
                  onChange: E[5] || (E[5] = (V) => B(A.value.year, +V.target.value))
                }, [
                  (r(!0), m(D, null, fe(o.value, (V, oe) => (r(), m("option", {
                    key: V,
                    value: oe + 1,
                    disabled: oe + 1 < (A.value.year === n(w.value).year ? n(w.value).month : 1) || oe + 1 > (A.value.year === n(b.value).year ? n(b.value).month : 12)
                  }, v(V), 9, Gd))), 128))
                ], 40, Jd)
              ]),
              _: 1
            }),
            j(Xe, null, {
              default: he(() => [
                f("select", {
                  "aria-label": "سال",
                  value: A.value.year,
                  onChange: E[6] || (E[6] = (V) => B(+V.target.value, A.value.month))
                }, [
                  (r(!0), m(D, null, fe(q.value, (V) => (r(), m("option", {
                    key: V,
                    value: V
                  }, v(Z(pl)(V)), 9, Yd))), 128))
                ], 40, Xd)
              ]),
              _: 1
            }),
            f("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: M.value > b.value,
              onClick: E[7] || (E[7] = (V) => H(1))
            }, " › ", 8, Qd)
          ]),
          f("div", {
            class: "ck-grid",
            onKeydown: be
          }, [
            (r(), m(D, null, fe(["ش", "ی", "د", "س", "چ", "پ", "ج"], (V) => f("small", { key: V }, v(V), 1)), 64)),
            (r(!0), m(D, null, fe(Z(sa)(S.value), (V) => (r(), m("span", {
              key: "pad" + V
            }))), 128)),
            (r(!0), m(D, null, fe(M.value - S.value, (V) => (r(), m("button", {
              type: "button",
              key: V,
              "aria-label": Z(pl)(V) + " " + o.value[A.value.month - 1] + " " + Z(pl)(A.value.year),
              tabindex: S.value + V - 1 === g.value ? 0 : -1,
              disabled: !z(S.value + V - 1),
              "aria-current": S.value + V - 1 === k.value ? "date" : void 0,
              "aria-pressed": S.value + V - 1 === T.value,
              onClick: (oe) => re(S.value + V - 1)
            }, v(Z(pl)(V)), 9, Zd))), 128))
          ], 32),
          f("div", _d, [
            f("button", {
              type: "button",
              disabled: !z(k.value),
              onClick: E[8] || (E[8] = (V) => re(k.value))
            }, " امروز", 8, ec),
            e.required ? P("", !0) : (r(), m("button", {
              key: 0,
              type: "button",
              onClick: K
            }, " پاک کردن "))
          ])
        ])
      ], 8, zd)
    ]));
  }
}, tc = { class: "ck-field" }, lc = ["for"], nc = ["aria-required", "id", "aria-describedby", "aria-invalid"], ac = ["value"], ic = ["aria-required", "id", "aria-describedby", "aria-invalid"], sc = ["aria-required", "id", "aria-describedby", "aria-invalid"], oc = ["id"], uc = { key: 0 }, Je = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ et({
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
    const t = ot(e, "modelValue"), l = _l();
    return (n, a) => (r(), m("div", tc, [
      f("label", { for: Z(l) }, v(e.label), 9, lc),
      e.options ? (r(), ye(Xe, { key: 0 }, {
        default: he(() => [
          Ce(f("select", Qt(n.$attrs, {
            "aria-required": !!n.$attrs.required || n.$attrs.required === "",
            id: Z(l),
            "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
            "aria-describedby": Z(l) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (r(!0), m(D, null, fe(e.options, (i) => (r(), m("option", {
              key: i,
              value: i
            }, v(i), 9, ac))), 128))
          ], 16, nc), [
            [_e, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? Ce((r(), m("textarea", Qt({ key: 1 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: Z(l),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": Z(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, ic)), [
        [Oe, t.value]
      ]) : Ce((r(), m("input", Qt({ key: 2 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: Z(l),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": Z(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, sc)), [
        [uo, t.value]
      ]),
      f("small", {
        id: Z(l) + "-hint",
        class: Qe({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        X(v(e.error || e.help), 1),
        e.counter && !e.error && n.$attrs.maxlength ? (r(), m("span", uc, v(String(t.value ?? "").length) + " از " + v(n.$attrs.maxlength) + " نویسه", 1)) : P("", !0)
      ], 10, oc)
    ]));
  }
}), rc = {
  key: 0,
  role: "group",
  class: "inline-filters",
  "aria-label": "فیلتر ستون‌ها"
}, dc = { key: 1 }, cc = { class: "row" }, fc = {
  __name: "TableFilters",
  props: /* @__PURE__ */ et({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ et(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = ot(e, "modelValue"), a = t, i = I({});
    De(n, (o) => {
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
      for (const [d, u] of Object.entries(i.value))
        u != null && (typeof u == "object" ? Object.values(u).some((c) => c != null && c !== "") : String(u).trim()) && (o[d] = u);
      a("apply", o), n.value = !1;
    }
    return (o, d) => n.value ? (r(), m("div", rc, [
      n.value ? (r(), m("form", {
        key: 0,
        class: "dt-form",
        onSubmit: Ue(s, ["prevent"])
      }, [
        (r(!0), m(D, null, fe(e.columns, (u) => (r(), m(D, {
          key: u.key
        }, [
          u.options ? (r(), ye(Et, {
            key: 0,
            modelValue: i.value[u.key],
            "onUpdate:modelValue": (c) => i.value[u.key] = c,
            label: u.label,
            options: u.options,
            searchable: "",
            multiple: "",
            clearable: ""
          }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : u.type === "date" || u.type === "number" ? (r(), m("fieldset", dc, [
            f("legend", null, v(u.label), 1),
            u.type === "date" ? (r(), m(D, { key: 0 }, [
              j(Un, {
                label: "از تاریخ",
                modelValue: i.value[u.key].min,
                "onUpdate:modelValue": (c) => i.value[u.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              j(Un, {
                label: "تا تاریخ",
                min: i.value[u.key].min,
                modelValue: i.value[u.key].max,
                "onUpdate:modelValue": (c) => i.value[u.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64)) : (r(), m(D, { key: 1 }, [
              j(Je, {
                label: "حداقل",
                type: "number",
                step: "any",
                modelValue: i.value[u.key].min,
                "onUpdate:modelValue": (c) => i.value[u.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              j(Je, {
                label: "حداکثر",
                type: "number",
                step: "any",
                min: i.value[u.key].min,
                modelValue: i.value[u.key].max,
                "onUpdate:modelValue": (c) => i.value[u.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64))
          ])) : (r(), ye(Je, {
            key: 2,
            label: u.label,
            modelValue: i.value[u.key],
            "onUpdate:modelValue": (c) => i.value[u.key] = c
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        f("div", cc, [
          j(Ge, { type: "submit" }, {
            default: he(() => [...d[1] || (d[1] = [
              X("اعمال فیلتر", -1)
            ])]),
            _: 1
          }),
          j(Ge, {
            variant: "ghost",
            onClick: d[0] || (d[0] = (u) => {
              a("apply", {}), n.value = !1;
            })
          }, {
            default: he(() => [...d[2] || (d[2] = [
              X("پاک کردن همه", -1)
            ])]),
            _: 1
          })
        ])
      ], 32)) : P("", !0)
    ])) : P("", !0);
  }
}, vc = ["data-view", "data-density"], mc = { class: "dt-head" }, hc = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, pc = ["title", "aria-label", "aria-pressed", "onClick"], yc = {
  key: 0,
  class: "dt-tools dt-primary"
}, gc = { key: 0 }, bc = ["aria-expanded"], kc = {
  key: 2,
  class: "inline-config",
  role: "group",
  "aria-label": "تنظیمات نمایش"
}, wc = { class: "dt-form" }, Cc = { key: 0 }, $c = { key: 1 }, Sc = ["checked", "disabled", "onChange"], xc = ["aria-pressed", "aria-label", "onClick"], Vc = ["disabled", "aria-label", "onClick"], Ic = ["disabled", "aria-label", "onClick"], Pc = { key: 2 }, Tc = {
  key: 3,
  class: "dt-tools"
}, Uc = ["onClick"], Ec = {
  key: 4,
  class: "dt-tools dt-selection"
}, Oc = {
  key: 5,
  class: "dt-cardtools"
}, Ac = { key: 0 }, Mc = ["disabled", "checked", "indeterminate"], Rc = ["value"], Nc = ["onClick"], jc = {
  key: 6,
  class: "dt-records"
}, qc = ["onClick"], Dc = { class: "dt-record-top" }, Lc = ["type", "name", "aria-label", "checked", "onChange"], Fc = { class: "dt-record-title" }, Bc = ["aria-expanded", "onClick"], zc = {
  key: 1,
  class: "dt-description"
}, Hc = ["aria-label", "aria-busy"], Kc = ["aria-label"], Wc = {
  key: 0,
  style: { width: "48px" }
}, Jc = {
  key: 1,
  style: { width: "48px" }
}, Gc = {
  key: 0,
  scope: "col"
}, Xc = ["disabled", "checked", "indeterminate"], Yc = {
  key: 1,
  class: "ck-hidden"
}, Qc = {
  key: 1,
  scope: "col"
}, Zc = ["aria-sort"], _c = ["onClick", "title"], ef = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], tf = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, lf = { key: 0 }, nf = ["onClick"], af = { key: 0 }, sf = ["type", "name", "aria-label", "checked", "onChange"], of = { key: 1 }, uf = ["aria-label", "aria-expanded", "onClick"], rf = {
  key: 2,
  class: "dt-actions"
}, df = { key: 0 }, cf = ["colspan"], ff = {
  key: 8,
  class: "dt-message"
}, vf = {
  key: 9,
  class: "dt-message"
}, mf = {
  key: 10,
  class: "dt-message"
}, hf = {
  key: 11,
  class: "dt-foot"
}, pf = {
  key: 0,
  class: "page-size"
}, yf = ["value"], gf = { "aria-live": "polite" }, Ul = {
  __name: "DataTable",
  props: /* @__PURE__ */ et({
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
  emits: /* @__PURE__ */ et(["open", "retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const l = e, n = t;
    function a(G, W) {
      var O;
      !G.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((O = window.getSelection()) != null && O.toString()) && n("open", W);
    }
    const i = ot(e, "selected"), s = de(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), o = I(!1), d = _l(), u = I(1), c = I(l.sizes[0]), h = I(""), p = I({}), y = I([]), g = I(/* @__PURE__ */ new Set()), k = I(!1), w = I(!1), b = hl({ rows: [], total: 0 }), T = I(!1), A = I(!1), S = I(0), M = de(() => l.loading || T.value), q = de(
      () => l.error || (A.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), z = (G) => G.toLocaleString(l.locale), N = (G) => G[l.rowKey], Q = de(
      () => l.columns.filter((G) => G.filterable !== !1)
    ), Y = de((G) => {
      const W = {
        locale: l.locale,
        search: s.value.search ? h.value : "",
        sort: s.value.sort ? y.value : [],
        filters: s.value.filters ? { ...p.value } : {}
      };
      return G && G.search === W.search && G.locale === W.locale && JSON.stringify(G.sort) === JSON.stringify(W.sort) && JSON.stringify(G.filters) === JSON.stringify(W.filters) ? G : W;
    }), re = de(() => s.value.pagination ? c.value : 0);
    De(
      [Y, re],
      () => {
        u.value = 1, g.value.clear();
      },
      { flush: "sync" }
    ), De(
      () => l.sizes,
      (G) => {
        G.includes(c.value) || (c.value = G[0]);
      }
    ), De(
      () => s.value.selection,
      () => i.value = []
    ), De(
      () => s.value.multiSort,
      (G) => {
        G || (y.value = y.value.slice(0, 1));
      }
    );
    const K = de(
      () => l.loadPage ? b.value.rows : Sd(l.rows, l.columns, Y.value)
    ), F = de(
      () => l.loadPage ? b.value.total : K.value.length
    ), te = de(
      () => re.value ? Math.max(1, Math.ceil(F.value / re.value)) : 1
    );
    De([u], () => g.value.clear()), De(te, (G) => {
      u.value > G && (u.value = G);
    });
    const B = de(
      () => l.loadPage ? K.value : xd(K.value, u.value, re.value)
    );
    De(B, (G) => n("visible", G), { immediate: !0 }), De(
      [() => l.loadPage, Y, u, re, S],
      async ([G, W, O, ie], Ve, Ae) => {
        if (T.value = !1, A.value = !1, !G) return;
        const He = new AbortController();
        Ae(() => He.abort()), T.value = !0;
        try {
          const vt = await G(
            {
              ...W,
              sort: JSON.parse(JSON.stringify(W.sort)),
              filters: JSON.parse(JSON.stringify(W.filters)),
              page: O,
              size: ie
            },
            He.signal
          );
          if (He.signal.aborted) return;
          if (!Array.isArray(vt.rows) || !Number.isSafeInteger(vt.total) || vt.total < 0)
            throw Error("Invalid page");
          b.value = vt, n("loaded", vt.total);
        } catch (vt) {
          He.signal.aborted || (A.value = !0, n("load-error", vt));
        } finally {
          He.signal.aborted || (T.value = !1);
        }
      },
      { immediate: !0 }
    );
    function H() {
      S.value++, n("retry");
    }
    const be = de(() => new Set(i.value)), C = de(
      () => B.value.filter((G) => be.value.has(N(G))).length
    );
    function E(G) {
      const W = new Set(i.value);
      for (const O of B.value)
        G ? W.add(N(O)) : W.delete(N(O));
      i.value = [...W];
    }
    function V(G, W) {
      const O = N(G);
      i.value = s.value.selection === "single" ? [O] : W ? [...i.value, O] : i.value.filter((ie) => ie !== O);
    }
    function oe(G) {
      g.value.has(G) ? g.value.delete(G) : g.value.add(G);
    }
    const we = de(
      () => l.storageKey && s.value.persist ? "ck:table:1:" + l.storageKey : null
    ), Ne = I(!0);
    function Ye() {
      try {
        return we.value ? JSON.parse(localStorage.getItem(we.value)) : null;
      } catch {
        return Ne.value = !1, null;
      }
    }
    const Fe = Ye();
    l.sizes.includes(Fe == null ? void 0 : Fe.size) && (c.value = Fe.size);
    const $e = I(un(l.columns, Fe));
    De(we, () => {
      Ne.value = !0;
      const G = Ye();
      $e.value = un(l.columns, G), c.value = l.sizes.includes(G == null ? void 0 : G.size) ? G.size : l.sizes[0];
    }), De(
      () => l.columns,
      (G) => $e.value = un(G, $e.value)
    );
    const Be = I(!1);
    De(
      [$e, c, Be],
      ([G, W, O]) => {
        if (we.value && !O)
          try {
            localStorage.setItem(we.value, JSON.stringify({ ...G, size: W })), Ne.value = !0;
          } catch {
            Ne.value = !1;
          }
      },
      { deep: !0 }
    );
    const ke = de(
      () => ["density", "hide", "reorder", "pin"].some((G) => s.value[G])
    ), ae = de(() => new Map(l.columns.map((G) => [G.key, G]))), se = de(() => s.value.pin ? $e.value.pin : null), Ee = de(() => (s.value.reorder ? $e.value.order : [...ae.value.keys()]).filter((W) => !s.value.hide || !$e.value.hidden.includes(W)).map((W) => ae.value.get(W)).sort((W, O) => +(O.key === se.value) - +(W.key === se.value))), $ = de(
      () => +!!s.value.selection + +!!s.value.details + +!!s.value.actions
    );
    function U(G, W) {
      const O = $e.value.order;
      O.splice(G + W, 0, ...O.splice(G, 1));
    }
    function L(G) {
      return s.value.resize ? $e.value.widths[G.key] : G.width || 150;
    }
    function ee(G, W) {
      $e.value.widths[G.key] = Math.max(100, Math.min(600, W));
    }
    function ne(G) {
      return getComputedStyle(G).direction === "rtl";
    }
    function le(G, W) {
      const O = G.currentTarget, ie = ne(O) ? -1 : 1, Ve = L(W), Ae = G.clientX;
      O.setPointerCapture(G.pointerId), Be.value = !0, O.onpointermove = (He) => ee(W, Ve + ie * (He.clientX - Ae)), O.onlostpointercapture = () => {
        O.onpointermove = null, Be.value = !1;
      };
    }
    function ce(G) {
      return Y.value.sort.find((W) => W.key === G.key);
    }
    function me(G, W) {
      y.value = Vd(
        y.value,
        G.key,
        s.value.multiSort && (W.shiftKey || o.value)
      );
    }
    function ve() {
      const G = Id(
        l.loadPage ? B.value : K.value,
        Ee.value.filter((O) => O.exportable !== !1)
      ), W = document.createElement("a");
      W.href = URL.createObjectURL(
        new Blob([G], { type: "text/csv;charset=utf-8" })
      ), W.download = l.title + ".csv", W.click(), setTimeout(() => URL.revokeObjectURL(W.href), 1e3);
    }
    const _ = I(), xe = I(!1), x = I(""), R = I(!1), J = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, pe = de(
      () => l.views.includes(x.value) ? x.value : xe.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let ue;
    Ct(() => {
      l.views.length > 1 && (ue = new ResizeObserver(
        ([G]) => xe.value = G.contentRect.width < 580
      ), ue.observe(_.value));
    }), Jt(() => ue == null ? void 0 : ue.disconnect());
    const Ie = de(() => l.imageKey && s.value.images !== !1), Le = I("");
    return (G, W) => (r(), m("section", {
      ref_key: "host",
      ref: _,
      class: Qe(["dt", { "dt-more": R.value }]),
      "data-view": pe.value,
      "data-density": s.value.density ? $e.value.density : "normal"
    }, [
      f("div", mc, [
        f("h2", null, [
          X(v(e.title) + " ", 1),
          f("small", null, v(z(F.value)), 1)
        ]),
        e.views.length > 1 ? (r(), m("div", hc, [
          (r(!0), m(D, null, fe(e.views, (O) => (r(), m("button", {
            type: "button",
            key: O,
            title: J[O][0],
            "aria-label": J[O][0],
            "aria-pressed": pe.value === O,
            onClick: (ie) => x.value = O
          }, [
            j(Me, {
              name: J[O][1],
              size: 17
            }, null, 8, ["name"]),
            f("span", null, v(J[O][0]), 1)
          ], 8, pc))), 128))
        ])) : P("", !0),
        dt(G.$slots, "toolbar")
      ]),
      s.value.search || s.value.filters || ke.value || s.value.csv || s.value.multiSort && s.value.sort ? (r(), m("div", yc, [
        s.value.search ? (r(), ye(co, {
          key: 0,
          delay: e.delay,
          modelValue: h.value,
          "onUpdate:modelValue": W[0] || (W[0] = (O) => h.value = O),
          label: "جست‌وجو در " + e.title
        }, {
          default: he(() => [
            j(Me, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["delay", "modelValue", "label"])) : P("", !0),
        s.value.filters ? (r(), ye(Ge, {
          key: 1,
          size: "sm",
          variant: "outline",
          "aria-expanded": w.value,
          onClick: W[1] || (W[1] = (O) => {
            w.value = !w.value, k.value = !1, R.value = !1;
          })
        }, {
          default: he(() => [
            j(Me, {
              name: "funnel",
              size: 16
            }),
            W[19] || (W[19] = X("فیلتر ", -1)),
            Object.keys(p.value).length ? (r(), m("span", gc, v(z(Object.keys(p.value).length)), 1)) : P("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : P("", !0),
        ke.value || s.value.csv || s.value.sort && s.value.multiSort ? (r(), m("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": R.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: W[2] || (W[2] = (O) => {
            R.value = !R.value, k.value = !1, w.value = !1;
          })
        }, [
          j(Me, { name: "ellipsis" })
        ], 8, bc)) : P("", !0),
        s.value.sort && s.value.multiSort ? Ce((r(), ye(Ge, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": o.value,
          size: "sm",
          variant: o.value ? "soft" : "outline",
          onClick: W[3] || (W[3] = (O) => o.value = !o.value)
        }, {
          default: he(() => [
            j(Me, {
              name: "list-filter",
              size: 16
            }),
            W[20] || (W[20] = X("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [rl, R.value]
        ]) : P("", !0),
        ke.value ? Ce((r(), ye(Ge, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": k.value,
          onClick: W[4] || (W[4] = (O) => {
            k.value = !k.value, w.value = !1;
          })
        }, {
          default: he(() => [
            j(Me, {
              name: "sliders-horizontal",
              size: 16
            }),
            W[21] || (W[21] = X("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [rl, R.value]
        ]) : P("", !0),
        s.value.csv ? Ce((r(), ye(Ge, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: M.value || !!q.value || !B.value.length,
          onClick: ve
        }, {
          default: he(() => [
            j(Me, {
              name: "download",
              size: 16
            }),
            X(v(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [rl, R.value]
        ]) : P("", !0)
      ])) : P("", !0),
      s.value.filters ? (r(), ye(fc, {
        key: 1,
        modelValue: w.value,
        "onUpdate:modelValue": W[5] || (W[5] = (O) => w.value = O),
        columns: Q.value,
        filters: p.value,
        onApply: W[6] || (W[6] = (O) => p.value = O)
      }, null, 8, ["modelValue", "columns", "filters"])) : P("", !0),
      k.value ? (r(), m("div", kc, [
        f("div", wc, [
          s.value.density ? (r(), m("label", Cc, [
            W[23] || (W[23] = X("تراکم ردیف‌ها ", -1)),
            j(Xe, null, {
              default: he(() => [
                Ce(f("select", {
                  "onUpdate:modelValue": W[7] || (W[7] = (O) => $e.value.density = O)
                }, [...W[22] || (W[22] = [
                  f("option", { value: "compact" }, "فشرده", -1),
                  f("option", { value: "normal" }, "معمولی", -1),
                  f("option", { value: "comfortable" }, "باز", -1)
                ])], 512), [
                  [_e, $e.value.density]
                ])
              ]),
              _: 1
            })
          ])) : P("", !0),
          s.value.pin ? (r(), m("p", $c, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : P("", !0),
          (r(!0), m(D, null, fe($e.value.order, (O, ie) => {
            var Ve, Ae;
            return r(), m("div", {
              class: "dt-config",
              key: O
            }, [
              f("label", null, [
                s.value.hide ? (r(), m("input", {
                  key: 0,
                  type: "checkbox",
                  checked: !$e.value.hidden.includes(O),
                  disabled: Ee.value.length === 1 && Ee.value[0].key === O,
                  onChange: (He) => $e.value.hidden = He.target.checked ? $e.value.hidden.filter((vt) => vt !== O) : [...$e.value.hidden, O]
                }, null, 40, Sc)) : P("", !0),
                X(v((Ve = ae.value.get(O)) == null ? void 0 : Ve.label), 1)
              ]),
              s.value.pin ? (r(), m("button", {
                key: 0,
                type: "button",
                "aria-pressed": $e.value.pin === O,
                "aria-label": "ثابت کردن " + ((Ae = ae.value.get(O)) == null ? void 0 : Ae.label),
                onClick: (He) => $e.value.pin = $e.value.pin === O ? null : O
              }, v($e.value.pin === O ? "آزاد" : "ثابت"), 9, xc)) : P("", !0),
              s.value.reorder ? (r(), m(D, { key: 1 }, [
                f("button", {
                  type: "button",
                  disabled: ie === 0,
                  "aria-label": "بالا " + O,
                  onClick: (He) => U(ie, -1)
                }, " ↑", 8, Vc),
                f("button", {
                  type: "button",
                  disabled: ie === $e.value.order.length - 1,
                  "aria-label": "پایین " + O,
                  onClick: (He) => U(ie, 1)
                }, " ↓ ", 8, Ic)
              ], 64)) : P("", !0)
            ]);
          }), 128)),
          Ne.value ? P("", !0) : (r(), m("p", Pc, "ذخیرهٔ محلی در دسترس نیست.")),
          j(Ge, {
            variant: "outline",
            onClick: W[8] || (W[8] = (O) => {
              $e.value = Z(un)(l.columns), c.value = e.sizes[0];
            })
          }, {
            default: he(() => [...W[24] || (W[24] = [
              X("بازنشانی نمایش", -1)
            ])]),
            _: 1
          }),
          j(Ge, {
            onClick: W[9] || (W[9] = (O) => k.value = !1)
          }, {
            default: he(() => [...W[25] || (W[25] = [
              X("پایان", -1)
            ])]),
            _: 1
          })
        ])
      ])) : P("", !0),
      Object.keys(Y.value.filters).length ? (r(), m("div", Tc, [
        (r(!0), m(D, null, fe(Object.keys(Y.value.filters), (O) => {
          var ie;
          return r(), m("button", {
            type: "button",
            class: "pill",
            key: O,
            onClick: (Ve) => delete p.value[O]
          }, v((ie = ae.value.get(O)) == null ? void 0 : ie.label) + " × ", 9, Uc);
        }), 128))
      ])) : P("", !0),
      i.value.length && s.value.selection ? (r(), m("div", Ec, [
        f("strong", null, v(z(i.value.length)) + " انتخاب", 1),
        s.value.bulk && !M.value && !q.value ? dt(G.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : P("", !0),
        f("button", {
          type: "button",
          onClick: W[10] || (W[10] = (O) => i.value = [])
        }, "لغو انتخاب")
      ])) : P("", !0),
      pe.value !== "table" ? (r(), m("div", Oc, [
        s.value.selection === "multiple" ? (r(), m("label", Ac, [
          f("input", {
            type: "checkbox",
            disabled: M.value || !!q.value || !B.value.length,
            checked: !!B.value.length && C.value === B.value.length,
            indeterminate: C.value > 0 && C.value < B.value.length,
            onChange: W[11] || (W[11] = (O) => E(O.target.checked))
          }, null, 40, Mc),
          W[26] || (W[26] = X(" انتخاب صفحه", -1))
        ])) : P("", !0),
        s.value.sort ? (r(), ye(Xe, { key: 1 }, {
          default: he(() => [
            Ce(f("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": W[12] || (W[12] = (O) => Le.value = O),
              onChange: W[13] || (W[13] = (O) => {
                Le.value ? me(ae.value.get(Le.value), O) : y.value = [], Le.value = "";
              })
            }, [
              W[27] || (W[27] = f("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (r(!0), m(D, null, fe(Ee.value.filter((O) => O.sortable !== !1), (O) => (r(), m("option", {
                key: O.key,
                value: O.key
              }, v(O.label) + " " + v(ce(O) ? ce(O).desc ? "↓" : "↑" : ""), 9, Rc))), 128))
            ], 544), [
              [_e, Le.value]
            ])
          ]),
          _: 1
        })) : P("", !0),
        (r(!0), m(D, null, fe(Y.value.sort, (O) => (r(), m("button", {
          key: O.key,
          type: "button",
          class: "pill",
          onClick: (ie) => me(ae.value.get(O.key), ie)
        }, v(ae.value.get(O.key).label) + " " + v(O.desc ? "↓" : "↑"), 9, Nc))), 128)),
        Y.value.sort.length ? (r(), m("button", {
          key: 2,
          type: "button",
          onClick: W[14] || (W[14] = (O) => y.value = [])
        }, " پاک کردن ترتیب ")) : P("", !0)
      ])) : P("", !0),
      pe.value !== "table" && !M.value && !q.value && B.value.length ? (r(), m("div", jc, [
        (r(!0), m(D, null, fe(B.value, (O) => (r(), m("article", {
          onClick: (ie) => a(ie, O),
          key: N(O),
          class: Qe({ "dt-chosen": be.value.has(N(O)) })
        }, [
          f("div", Dc, [
            s.value.selection ? (r(), m("input", {
              key: 0,
              type: s.value.selection === "single" ? "radio" : "checkbox",
              name: Z(d),
              "aria-label": "انتخاب " + N(O),
              checked: be.value.has(N(O)),
              onChange: (ie) => V(O, ie.target.checked)
            }, null, 40, Lc)) : P("", !0),
            Ie.value ? (r(), ye(Ri, {
              key: 1,
              src: O[e.imageKey],
              alt: O[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : P("", !0),
            f("div", Fc, [
              dt(G.$slots, "heading", { row: O }, () => [
                f("bdi", null, v(O[Ee.value[0].key]), 1)
              ])
            ]),
            s.value.actions ? dt(G.$slots, "actions", {
              key: 2,
              row: O
            }) : P("", !0)
          ]),
          f("dl", null, [
            (r(!0), m(D, null, fe(Ee.value.slice(1), (ie) => (r(), m("div", {
              key: ie.key
            }, [
              f("dt", null, v(ie.label), 1),
              f("dd", null, [
                dt(G.$slots, "cell-" + ie.key, {
                  row: O,
                  value: O[ie.key]
                }, () => [
                  f("bdi", null, v(ie.format ? ie.format(O[ie.key]) : O[ie.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          s.value.details ? (r(), m("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": g.value.has(N(O)),
            onClick: (ie) => oe(N(O))
          }, [
            X(v(g.value.has(N(O)) ? "بستن جزئیات" : "جزئیات"), 1),
            j(Me, {
              name: "chevron-down",
              size: 15
            })
          ], 8, Bc)) : P("", !0),
          s.value.details && g.value.has(N(O)) ? (r(), m("div", zc, [
            dt(G.$slots, "details", { row: O })
          ])) : P("", !0)
        ], 10, qc))), 128))
      ])) : P("", !0),
      pe.value === "table" ? (r(), m("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": M.value
      }, [
        f("table", {
          "aria-label": e.title,
          class: Qe({ "dt-sticky": s.value.sticky }),
          style: Yt({
            width: Ee.value.reduce((O, ie) => O + L(ie), $.value * 48 + (s.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          f("colgroup", null, [
            s.value.selection ? (r(), m("col", Wc)) : P("", !0),
            s.value.details ? (r(), m("col", Jc)) : P("", !0),
            (r(!0), m(D, null, fe(Ee.value, (O) => (r(), m("col", {
              key: O.key,
              style: Yt({ width: L(O) + "px" })
            }, null, 4))), 128)),
            s.value.actions ? (r(), m("col", {
              key: 2,
              style: Yt({ width: e.actionWidth + "px" })
            }, null, 4)) : P("", !0)
          ]),
          f("thead", null, [
            f("tr", null, [
              s.value.selection ? (r(), m("th", Gc, [
                s.value.selection === "multiple" ? (r(), m("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: M.value || !!q.value || !B.value.length,
                  checked: !!B.value.length && C.value === B.value.length,
                  indeterminate: C.value > 0 && C.value < B.value.length,
                  onChange: W[15] || (W[15] = (O) => E(O.target.checked))
                }, null, 40, Xc)) : (r(), m("span", Yc, "انتخاب"))
              ])) : P("", !0),
              s.value.details ? (r(), m("th", Qc, [...W[28] || (W[28] = [
                f("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : P("", !0),
              (r(!0), m(D, null, fe(Ee.value, (O) => {
                var ie;
                return r(), m("th", {
                  key: O.key,
                  scope: "col",
                  class: Qe({ "dt-pin": se.value === O.key }),
                  "aria-sort": ce(O) && ((ie = Y.value.sort[0]) == null ? void 0 : ie.key) === O.key ? ce(O).desc ? "descending" : "ascending" : void 0
                }, [
                  s.value.sort && O.sortable !== !1 ? (r(), m("button", {
                    key: 0,
                    type: "button",
                    onClick: (Ve) => me(O, Ve),
                    title: s.value.multiSort ? "با Shift چند ستون را مرتب کنید" : O.label
                  }, [
                    X(v(O.label) + " ", 1),
                    f("span", null, v(ce(O) ? ce(O).desc ? "↓" : "↑" : "") + v(ce(O) && y.value.length > 1 ? z(y.value.indexOf(ce(O)) + 1) : ""), 1)
                  ], 8, _c)) : (r(), m(D, { key: 1 }, [
                    X(v(O.label), 1)
                  ], 64)),
                  s.value.resize && O.resizable !== !1 ? (r(), m("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + O.label,
                    "aria-valuenow": L(O),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Ue((Ve) => le(Ve, O), ["prevent"]),
                    onKeydown: [
                      zt(Ue((Ve) => ee(O, L(O) + (ne(Ve.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      zt(Ue((Ve) => ee(O, L(O) + (ne(Ve.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, ef)) : P("", !0)
                ], 10, Zc);
              }), 128)),
              s.value.actions ? (r(), m("th", tf, [...W[29] || (W[29] = [
                f("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : P("", !0)
            ])
          ]),
          !M.value && !q.value ? (r(), m("tbody", lf, [
            (r(!0), m(D, null, fe(B.value, (O) => (r(), m(D, {
              key: N(O)
            }, [
              f("tr", {
                onClick: (ie) => a(ie, O),
                class: Qe({ "dt-chosen": be.value.has(N(O)) })
              }, [
                s.value.selection ? (r(), m("td", af, [
                  f("input", {
                    type: s.value.selection === "single" ? "radio" : "checkbox",
                    name: Z(d),
                    "aria-label": "انتخاب " + N(O),
                    checked: be.value.has(N(O)),
                    onChange: (ie) => V(O, ie.target.checked)
                  }, null, 40, sf)
                ])) : P("", !0),
                s.value.details ? (r(), m("td", of, [
                  f("button", {
                    type: "button",
                    "aria-label": "جزئیات " + N(O),
                    "aria-expanded": g.value.has(N(O)),
                    onClick: (ie) => oe(N(O))
                  }, [
                    j(Me, {
                      name: g.value.has(N(O)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, uf)
                ])) : P("", !0),
                (r(!0), m(D, null, fe(Ee.value, (ie) => (r(), m("td", {
                  key: ie.key,
                  class: Qe({ "dt-pin": se.value === ie.key })
                }, [
                  Ie.value && ie.key === Ee.value[0].key ? (r(), ye(Ri, {
                    key: 0,
                    src: O[e.imageKey],
                    alt: O[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : P("", !0),
                  dt(G.$slots, "cell-" + ie.key, {
                    row: O,
                    value: O[ie.key]
                  }, () => [
                    f("bdi", null, v(ie.format ? ie.format(O[ie.key]) : O[ie.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                s.value.actions ? (r(), m("td", rf, [
                  dt(G.$slots, "actions", { row: O })
                ])) : P("", !0)
              ], 10, nf),
              s.value.details && g.value.has(N(O)) ? (r(), m("tr", df, [
                f("td", {
                  colspan: Ee.value.length + $.value
                }, [
                  dt(G.$slots, "details", { row: O })
                ], 8, cf)
              ])) : P("", !0)
            ], 64))), 128))
          ])) : P("", !0)
        ], 14, Kc)
      ], 8, Hc)) : P("", !0),
      M.value ? (r(), m("div", ff, [
        j(Z(Ca), { skeleton: "" }),
        j(Z(Ca))
      ])) : q.value ? (r(), m("div", vf, [
        j(Z(cl), { tone: "danger" }, {
          default: he(() => [
            X(v(q.value), 1)
          ]),
          _: 1
        }),
        j(Ge, {
          size: "sm",
          onClick: H
        }, {
          default: he(() => [...W[30] || (W[30] = [
            X("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : B.value.length ? P("", !0) : (r(), m("div", mf, [
        j(Z(Xa), { title: "نتیجه‌ای پیدا نشد" }, {
          default: he(() => [
            h.value || Object.keys(Y.value.filters).length ? (r(), ye(Ge, {
              key: 0,
              variant: "soft",
              onClick: W[16] || (W[16] = (O) => {
                p.value = {}, h.value = "";
              })
            }, {
              default: he(() => [...W[31] || (W[31] = [
                X("پاک کردن فیلترها", -1)
              ])]),
              _: 1
            })) : P("", !0)
          ]),
          _: 1
        })
      ])),
      s.value.pagination ? (r(), m("div", hf, [
        s.value.size ? (r(), m("label", pf, [
          W[32] || (W[32] = X("ردیف ", -1)),
          j(Xe, null, {
            default: he(() => [
              Ce(f("select", {
                "onUpdate:modelValue": W[17] || (W[17] = (O) => c.value = O),
                "aria-label": "تعداد ردیف"
              }, [
                (r(!0), m(D, null, fe(e.sizes, (O) => (r(), m("option", {
                  key: O,
                  value: O
                }, v(z(O)), 9, yf))), 128))
              ], 512), [
                [_e, c.value]
              ])
            ]),
            _: 1
          })
        ])) : P("", !0),
        f("span", gf, v(z(F.value ? (u.value - 1) * c.value + 1 : 0)) + " تا " + v(z(Math.min(u.value * c.value, F.value))) + " از " + v(z(F.value)), 1),
        te.value > 1 ? (r(), ye(Z(tn), {
          key: 1,
          total: te.value,
          modelValue: u.value,
          "onUpdate:modelValue": W[18] || (W[18] = (O) => u.value = O),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : P("", !0)
      ])) : P("", !0)
    ], 10, vc));
  }
}, bf = ["id", "data-module-id"], kf = ["data-module-id", "id"], wf = ["href"], Cf = { key: 2 }, $f = ["href"], Sf = {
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
    return (a, i) => (r(), ye(Ul, {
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
      heading: he(({ row: s }) => [
        f("strong", {
          id: l ? void 0 : s.id,
          "data-module-id": s.id
        }, v(s.name), 9, bf)
      ]),
      "cell-name": he(({ row: s }) => [
        f("strong", {
          "data-module-id": s.id,
          id: l ? void 0 : s.id
        }, v(s.name), 9, kf)
      ]),
      "cell-pages": he(({ row: s }) => [
        s.controls.length > 1 ? (r(), ye(Et, {
          key: 0,
          label: s.name,
          placeholder: e.t("انتخاب بخش", "Choose section"),
          options: s.controls.map((o) => ({ value: o.href, label: o.text })),
          "onUpdate:modelValue": t
        }, null, 8, ["label", "placeholder", "options"])) : (r(!0), m(D, { key: 1 }, fe(s.controls, (o) => (r(), m("a", {
          key: o.href,
          href: o.href
        }, v(o.text), 9, wf))), 128)),
        s.controls.length ? P("", !0) : (r(), m("span", Cf, "—"))
      ]),
      "cell-docs": he(({ row: s }) => [
        (r(!0), m(D, null, fe(s.references, (o) => (r(), m("a", {
          key: o.href,
          href: o.href
        }, v(o.text), 9, $f))), 128))
      ]),
      _: 1
    }, 8, ["title", "rows", "locale"]));
  }
};
async function En(e) {
  for (let t = 0; ; t++)
    try {
      return await e();
    } catch (l) {
      const n = (l == null ? void 0 : l.status) ?? l;
      if (t >= 2 || !(l instanceof TypeError) && ![408, 502, 503, 504].includes(n)) throw l;
      await new Promise((a) => setTimeout(a, 500 * 2 ** t));
    }
}
const qi = /* @__PURE__ */ new WeakMap();
async function mo(e, t, l) {
  const n = [];
  for (const a of l) {
    const i = qi.get(a);
    if ((i == null ? void 0 : i.ticket) === t) {
      n.push(i.key);
      continue;
    }
    const s = new URLSearchParams({ id: t, name: a.name }), d = "media:" + (await En(() => We(e + "/tickets/upload?" + s, "post", a))).id;
    qi.set(a, { ticket: t, key: d }), n.push(d);
  }
  return n;
}
function ho(e) {
  return (e.attachments || [e.attachment]).filter((t) => t == null ? void 0 : t.startsWith("media:"));
}
const xf = ["data-relation"], Vf = { key: 1 }, If = ["required"], pn = {
  __name: "RelationPicker",
  props: /* @__PURE__ */ et(["field", "kind", "label", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = ot(e, "modelValue"), n = ["Customer", "RealCustomer", "LegalCustomer"].includes(t.kind), a = "/v1/api/" + t.kind, i = t.kind.startsWith("referrer"), s = I([]), o = I(!1), d = I(!1), u = I(1), c = I(1), h = I("");
    let p, y = 0;
    function g(b) {
      var A, S, M, q, z;
      if (["Address", "Phone", "Price"].includes(t.kind)) {
        const N = t.kind === "Address" ? [b.title, (A = b.city) == null ? void 0 : A.name, b.address] : t.kind === "Phone" ? [b.title, b.number] : [(S = b.item) == null ? void 0 : S.title, (M = b.item) == null ? void 0 : M.code, (q = b.saleType) == null ? void 0 : q.title, b.fee, (z = b.currency) == null ? void 0 : z.title];
        return { value: b.id, label: N.filter((Q) => Q != null && Q !== "").join(" · ") || t.t("بدون عنوان", "Untitled") };
      }
      if (["Payment", "Order", "Invoice"].includes(t.kind)) {
        const N = new Date(b.date || b.createdAt), Q = Number.isNaN(N.valueOf()) ? "" : N.toLocaleDateString(t.t("fa-IR", "en")), Y = Number(b.amount ?? b.netPrice), re = b.number || b.providerTrackingCode || b.providerPaymentId || String(b.id).slice(-8);
        return { value: b.id, label: [re, b.provider, Q, Number.isFinite(Y) ? Y.toLocaleString(t.t("fa", "en")) : ""].filter(Boolean).join(" · ") };
      }
      const T = i ? b.displayName || b.name : n ? [b.firstName, b.lastName, b.companyName].filter(Boolean).join(" ") : b.title || b.name;
      return { value: b.id, label: [T, b.code, n && (b.phoneNumber || b.phone)].filter(Boolean).join(" · ") || t.t("بدون عنوان", "Untitled"), keywords: b.barcode || "" };
    }
    function k(b = "", T = 1) {
      h.value = b, b = b.trim().replace(/[۰-۹٠-٩]/g, (M) => M.charCodeAt(0) & 15), clearTimeout(p);
      const A = ++y, S = l.value;
      p = setTimeout(async () => {
        d.value = !0;
        try {
          const M = !b || !n && t.kind !== "Item" ? [""] : n ? /^\d/.test(b) ? ["phone", "code"] : t.kind === "RealCustomer" ? ["firstName", "lastName"] : t.kind === "LegalCustomer" ? ["companyName", "title"] : ["firstName", "lastName", "companyName"] : ["title", "code", "barcode"], q = await Promise.all(M.map((Q) => We(a + (i ? "/search" : "/Paged") + "?pageSize=100" + (t.kind === "Item" ? "&includeInactive=true" : "") + "&pageNumber=" + T + (Q ? "&" + Q + "=" + encodeURIComponent(b) : "")))), z = new Map(q.flatMap((Q) => Q.items || []).map((Q) => [Q.id, g(Q)])), N = Math.max(1, ...q.map((Q) => Math.ceil(Q.totalCount / (Q.pageSize || 100)) || 1));
          if (S && !z.has(S)) {
            const Q = s.value.find((Y) => Y.value === S);
            z.set(S, Q || (i ? { value: S, label: t.t("انتخاب قبلی", "Previous selection") } : g(await We(a + "/" + encodeURIComponent(S)))));
          }
          A === y && (u.value = T, c.value = N, s.value = [...z.values()], o.value = !1);
        } catch {
          A === y && (o.value = !0);
        } finally {
          A === y && (d.value = !1);
        }
      }, b ? 260 : 0);
    }
    function w(b) {
      (n || t.kind === "Item") && k(b);
    }
    return De(l, () => {
      (!s.value.length || l.value && !s.value.some((b) => b.value === l.value)) && k();
    }, { immediate: !0 }), Jt(() => {
      clearTimeout(p), y++;
    }), (b, T) => o.value ? (r(), m("label", Vf, [
      X(v(e.label), 1),
      Ce(f("input", {
        "onUpdate:modelValue": T[2] || (T[2] = (A) => l.value = A),
        required: e.required,
        dir: "ltr"
      }, null, 8, If), [
        [Oe, l.value]
      ]),
      f("small", null, v(e.t("فهرست در دسترس نیست. شناسه را وارد کنید.", "List unavailable. Enter the ID.")), 1)
    ])) : (r(), m("div", {
      key: 0,
      class: "relation-picker",
      "data-relation": e.field
    }, [
      j(Et, {
        modelValue: l.value,
        "onUpdate:modelValue": T[0] || (T[0] = (A) => l.value = A),
        label: e.label,
        options: s.value,
        loading: d.value,
        required: e.required,
        searchable: "",
        clearable: "",
        placeholder: Z(n) || e.kind === "Item" ? e.t("جست‌وجو با نام یا کد", "Search by name or code") : e.t("جست‌وجو در این صفحه", "Filter this page"),
        onSearch: w
      }, null, 8, ["modelValue", "label", "options", "loading", "required", "placeholder"]),
      c.value > 1 ? (r(), ye(Z(tn), {
        key: 0,
        "model-value": u.value,
        total: c.value,
        label: e.label,
        locale: e.t("fa", "en"),
        "onUpdate:modelValue": T[1] || (T[1] = (A) => k(h.value, A))
      }, null, 8, ["model-value", "total", "label", "locale"])) : P("", !0)
    ], 8, xf));
  }
}, Pf = {
  key: 0,
  role: "alert"
}, po = {
  __name: "CustomerAddressPicker",
  props: /* @__PURE__ */ et(["customer", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = ot(e, "modelValue"), n = I([]), a = I(!1), i = I(!1);
    return De(() => t.customer, async (s, o, d) => {
      let u = !1;
      if (d(() => {
        u = !0;
      }), o && o !== s && (l.value = ""), n.value = [], i.value = a.value = !1, !!s) {
        a.value = !0;
        try {
          const c = await We("/v1/api/Customer/" + encodeURIComponent(s));
          if (u) return;
          n.value = (c.addresses || []).map((h) => {
            var p;
            return { value: h.id, label: [h.title, (p = h.city) == null ? void 0 : p.name, h.address].filter(Boolean).join(" · ") };
          }), l.value && !n.value.some((h) => h.value === l.value) && n.value.push({ value: l.value, label: t.t("نشانی ثبت‌شدهٔ قبلی", "Previous address") });
        } catch {
          u || (i.value = !0);
        } finally {
          u || (a.value = !1);
        }
      }
    }, { immediate: !0 }), (s, o) => (r(), m("div", null, [
      j(Et, {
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
      i.value ? (r(), m("small", Pf, v(e.t("نشانی‌ها دریافت نشدند.", "Could not load addresses.")), 1)) : P("", !0)
    ]));
  }
}, Tf = { class: "invoice-editor wide" }, Uf = { class: "op-fields" }, Ef = ["min", "required", "name", "onUpdate:modelValue"], Of = { class: "wide" }, Af = { class: "op-fields" }, Mf = ["onUpdate:modelValue"], Rf = ["onUpdate:modelValue"], Nf = ["onClick"], jf = { class: "invoice-totals" }, qf = {
  key: 0,
  role: "alert"
}, Df = {
  __name: "InvoiceEditor",
  props: /* @__PURE__ */ et(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var d;
    const t = ot(e, "modelValue"), l = () => ({ quantity: 1, fee: 0, discount: 0 });
    (d = t.value.items) != null && d.length || (t.value.items = [l()]);
    const n = ["quantity", "fee", "discount", "tax", "duty", "addition"], a = ["price", "discount", "tax", "duty", "addition", "netPrice"], i = (u) => new Intl.NumberFormat(e.t("fa", "en"), { maximumFractionDigits: 6 }).format(u), s = (u) => Number(u.toFixed(6)), o = de(() => t.value.items.some((u) => u.netPrice < 0 || !Number.isSafeInteger(Math.trunc(u.price)) || !Number.isSafeInteger(Math.trunc(u.netPrice))) || !Number.isSafeInteger(Math.trunc(t.value.netPrice)));
    return De(() => t.value.items, (u) => {
      for (const c of u)
        c.price = s((c.quantity || 0) * (c.fee || 0)), c.netPrice = s(c.price - (c.discount || 0) + (c.tax || 0) + (c.duty || 0) + (c.addition || 0));
      for (const c of a) t.value[c] = s(u.reduce((h, p) => h + (p[c] || 0), 0));
    }, { deep: !0, immediate: !0 }), (u, c) => (r(), m("div", Tf, [
      f("div", Uf, [
        (r(), m(D, null, fe([["customerId", "Customer"], ["currencyId", "Currency"], ["saleTypeId", "SaleType"]], ([h, p]) => j(pn, {
          key: h,
          kind: p,
          field: h,
          t: e.t,
          label: h === "customerId" ? e.t("خریدار", "Buyer") : Z(gt)(h, e.t),
          required: "",
          modelValue: t.value[h],
          "onUpdate:modelValue": (y) => t.value[h] = y
        }, null, 8, ["kind", "field", "t", "label", "modelValue", "onUpdate:modelValue"])), 64)),
        j(po, {
          customer: t.value.customerId,
          modelValue: t.value.addressId,
          "onUpdate:modelValue": c[0] || (c[0] = (h) => t.value.addressId = h),
          t: e.t
        }, null, 8, ["customer", "modelValue", "t"])
      ]),
      (r(!0), m(D, null, fe(t.value.items, (h, p) => (r(), m("fieldset", {
        key: p,
        class: "op-fields nested-row"
      }, [
        f("legend", null, v(e.t("قلم", "Line")) + " " + v(i(p + 1)), 1),
        j(pn, {
          kind: "Item",
          field: "itemId",
          t: e.t,
          label: e.t("کالا", "Item"),
          required: "",
          modelValue: h.itemId,
          "onUpdate:modelValue": (y) => h.itemId = y
        }, null, 8, ["t", "label", "modelValue", "onUpdate:modelValue"]),
        (r(), m(D, null, fe(n, (y) => f("label", { key: y }, [
          X(v(Z(gt)(y, e.t)), 1),
          Ce(f("input", {
            type: "number",
            step: "0.000001",
            min: y === "quantity" ? 1e-6 : 0,
            required: ["quantity", "fee"].includes(y),
            name: y,
            "onUpdate:modelValue": (g) => h[y] = g
          }, null, 8, Ef), [
            [
              Oe,
              h[y],
              void 0,
              { number: !0 }
            ]
          ])
        ])), 64)),
        f("details", Of, [
          f("summary", null, v(e.t("انبار، ردیابی و تعداد دوم", "Stock, tracing and secondary quantity")), 1),
          f("div", Af, [
            j(pn, {
              kind: "Stock",
              field: "stockId",
              label: e.t("انبار", "Stock"),
              t: e.t,
              modelValue: h.stockId,
              "onUpdate:modelValue": (y) => h.stockId = y
            }, null, 8, ["label", "t", "modelValue", "onUpdate:modelValue"]),
            f("label", null, [
              X(v(Z(gt)("tracingId", e.t)), 1),
              Ce(f("input", {
                "onUpdate:modelValue": (y) => h.tracingId = y
              }, null, 8, Mf), [
                [Oe, h.tracingId]
              ])
            ]),
            f("label", null, [
              X(v(Z(gt)("secondaryQuantity", e.t)), 1),
              Ce(f("input", {
                type: "number",
                min: "0",
                step: "any",
                "onUpdate:modelValue": (y) => h.secondaryQuantity = y
              }, null, 8, Rf), [
                [
                  Oe,
                  h.secondaryQuantity,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ])
        ]),
        f("output", null, v(e.t("خالص", "Net")) + " · " + v(i(h.netPrice)), 1),
        t.value.items.length > 1 ? (r(), m("button", {
          key: 0,
          type: "button",
          class: "link",
          onClick: (y) => t.value.items.splice(p, 1)
        }, v(e.t("حذف ردیف", "Remove line")), 9, Nf)) : P("", !0)
      ]))), 128)),
      f("button", {
        type: "button",
        class: "link",
        onClick: c[1] || (c[1] = (h) => t.value.items.push(l()))
      }, v(e.t("افزودن ردیف", "Add line")), 1),
      f("div", jf, [
        (r(), m(D, null, fe(a, (h) => f("span", { key: h }, v(Z(gt)(h, e.t)) + " · " + v(i(t.value[h])), 1)), 64))
      ]),
      o.value ? (r(), m("p", qf, v(e.t("مبالغ یا تخفیف ردیف را بررسی کنید.", "Check amounts and discounts.")), 1)) : P("", !0)
    ]));
  }
}, Lf = { class: "commerce-doc" }, Ff = { class: "paper-title" }, Bf = { key: 0 }, zf = ["disabled"], Hf = {
  key: 0,
  role: "alert"
}, Kf = { key: 0 }, Wf = { key: 0 }, Jf = { scope: "row" }, Gf = { key: 0 }, Xf = { key: 1 }, Yf = ["data-label"], Qf = { key: 1 }, Zf = { key: 2 }, _f = {
  __name: "CommerceDocument",
  props: ["record", "module", "t"],
  setup(e) {
    const t = e, l = t.t("fa-IR", "en"), n = new Intl.NumberFormat(l, { maximumFractionDigits: 12 }), a = (M) => M == null ? "—" : n.format(M), i = (M) => M && !isNaN(Date.parse(M)) ? new Date(M).toLocaleDateString(l) : "—", s = new Set(document.querySelector("#app").dataset.pages.split(/\s+/)), o = I(), d = I(), u = I(!1), c = I({}), h = de(() => t.module === "payment"), p = de(() => t.module === "invoice"), y = de(() => h.value ? t.t("گزارش پرداخت", "Payment report") : p.value ? t.t("فاکتور فروش", "Invoice") : t.t("سفارش", "Order")), g = de(() => {
      var M, q;
      return (q = (M = o.value) == null ? void 0 : M.addresses) == null ? void 0 : q.find((z) => z.id === t.record.addressId);
    }), k = de(() => {
      var M, q, z;
      return [(M = o.value) == null ? void 0 : M.companyName, (q = o.value) == null ? void 0 : q.firstName, (z = o.value) == null ? void 0 : z.lastName].filter(Boolean).join(" ");
    }), w = [["quantity", "تعداد", "Qty"], ["fee", "فی", "Unit price"], ["price", "مبلغ", "Gross"], ["discount", "تخفیف", "Discount"], ["tax", "مالیات", "Tax"], ["duty", "عوارض", "Duty"], ["addition", "اضافات", "Extra"], ["netPrice", "خالص", "Net"]], b = de(() => w.slice(2).filter(([M]) => t.record[M] != null)), T = de(() => h.value ? ["", t.t("ایجادشده", "Created"), t.t("در انتظار", "Pending"), t.t("موفق", "Succeeded"), t.t("ناموفق", "Failed"), t.t("لغوشده", "Cancelled"), t.t("منقضی", "Expired")][t.record.status] : p.value ? t.record.isPaid ? t.t("پرداخت شده", "Paid") : t.t("پرداخت نشده", "Unpaid") : t.record.closed ? t.t("بسته", "Closed") : t.t("باز", "Open"));
    De(() => t.record, async (M, q, z) => {
      let N = !1;
      z(() => N = !0), u.value = !0, o.value = d.value = null, c.value = {};
      const Q = (F, te, B) => B && s.has(F) ? We("/v1/api/" + te + "/" + encodeURIComponent(B)).catch(() => null) : null, [Y, re] = await Promise.all([Q("customers", "Customer", M.customerId), Q("inventory", "Currency", M.currencyId)]);
      if (N) return;
      o.value = Y, d.value = re;
      const K = [...new Set((M.items || []).filter((F) => !F.itemTitle && F.itemId).map((F) => F.itemId))];
      for (; K.length && !N; )
        await Promise.all(K.splice(0, 4).map(async (F) => {
          const te = await Q("inventory", "Item", F);
          N || (c.value[F] = te);
        }));
      N || (u.value = !1);
    }, { immediate: !0 });
    function A(M) {
      var z;
      const q = M.productCode || ((z = c.value[M.itemId]) == null ? void 0 : z.code);
      return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(q) ? "" : q;
    }
    function S() {
      window.print();
    }
    return (M, q) => {
      var z, N, Q, Y;
      return r(), m("div", Lf, [
        f("div", Ff, [
          f("strong", null, [
            X(v(y.value) + " ", 1),
            e.record.number != null ? (r(), m("bdi", Bf, "#" + v(a(e.record.number)), 1)) : P("", !0)
          ]),
          f("span", null, v(i(e.record.date || e.record.createdAt)), 1),
          f("b", null, v(T.value), 1),
          f("button", {
            type: "button",
            disabled: u.value,
            onClick: S
          }, v(e.t("چاپ / ذخیره PDF", "Print / Save PDF")), 9, zf)
        ]),
        h.value ? (r(), m(D, { key: 0 }, [
          f("p", null, v(e.t("درگاه", "Provider")) + " · " + v(e.record.provider === 1 ? e.t("سپ", "SEP") : e.record.provider === 2 ? e.t("ایران تراکنش", "Iran Tarakonesh") : "—"), 1),
          f("p", null, [
            X(v(e.t("کد پیگیری", "Tracking")) + " · ", 1),
            f("bdi", null, v(e.record.providerTrackingCode || "—"), 1)
          ]),
          f("strong", null, v(e.t("مبلغ (ریال)", "Amount (IRR)")) + " · " + v(a(e.record.amount)), 1),
          e.record.lastOrchestrationError ? (r(), m("p", Hf, v(e.record.lastOrchestrationError), 1)) : P("", !0)
        ], 64)) : (r(), m(D, { key: 1 }, [
          f("p", null, [
            X(v(e.t("خریدار", "Buyer")) + " · " + v(k.value || "—") + " ", 1),
            f("bdi", null, v((z = o.value) == null ? void 0 : z.phone), 1)
          ]),
          g.value ? (r(), m("p", Kf, [
            X(v((N = g.value.city) == null ? void 0 : N.name) + " " + v(g.value.address) + " ", 1),
            f("bdi", null, v(g.value.postalCode), 1)
          ])) : P("", !0),
          f("p", null, [
            X(v(e.t("واحد پول", "Currency")) + " · " + v(((Q = d.value) == null ? void 0 : Q.title) || (e.record.currencyId ? "—" : e.t("ریال", "IRR"))) + " ", 1),
            e.record.rate != null ? (r(), m("span", Wf, " · " + v(e.t("نرخ", "Rate")) + " " + v(a(e.record.rate)), 1)) : P("", !0)
          ]),
          f("table", null, [
            f("thead", null, [
              f("tr", null, [
                f("th", null, v(e.t("شرح کالا", "Item")), 1),
                (r(), m(D, null, fe(w, ([re, K, F]) => f("th", { key: re }, v(e.t(K, F)), 1)), 64))
              ])
            ]),
            f("tbody", null, [
              (r(!0), m(D, null, fe(e.record.items, (re, K) => {
                var F;
                return r(), m("tr", { key: K }, [
                  f("th", Jf, [
                    X(v(a(K + 1)) + " · " + v(re.itemTitle || ((F = c.value[re.itemId]) == null ? void 0 : F.title) || e.t("بدون عنوان", "Untitled")) + " ", 1),
                    A(re) ? (r(), m("small", Gf, v(A(re)), 1)) : P("", !0),
                    re.secondaryQuantity != null ? (r(), m("small", Xf, v(e.t("تعداد دوم", "Secondary quantity")) + " " + v(a(re.secondaryQuantity)), 1)) : P("", !0)
                  ]),
                  (r(), m(D, null, fe(w, ([te, B, H]) => f("td", {
                    key: te,
                    "data-label": e.t(B, H)
                  }, v(a(re[te])), 9, Yf)), 64))
                ]);
              }), 128))
            ])
          ]),
          (Y = e.record.items) != null && Y.length ? P("", !0) : (r(), m("p", Qf, v(e.t("قلمی در سند ثبت نشده است.", "No lines recorded.")), 1)),
          f("dl", null, [
            (r(!0), m(D, null, fe(b.value, ([re, K, F]) => (r(), m("div", { key: re }, [
              f("dt", null, v(e.t(K, F)), 1),
              f("dd", null, v(a(e.record[re])), 1)
            ]))), 128))
          ]),
          e.record.description ? (r(), m("p", Zf, v(e.record.description), 1)) : P("", !0)
        ], 64))
      ]);
    };
  }
}, ev = { key: 0 }, tv = { key: 1 }, lv = {
  key: 0,
  class: "record-group"
}, nv = { key: 2 }, av = { key: 3 }, Sa = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const n = As("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (r(), m("span", ev, v("—"))) : Array.isArray(e.value) ? (r(), m("ol", tv, [
        (r(!0), m(D, null, fe(e.value, (a, i) => (r(), m("li", { key: i }, [
          a && typeof a == "object" ? (r(), m("details", lv, [
            f("summary", null, v(a.title || a.name || a.subject || a.number || e.t("ردیف", "Row") + " " + (i + 1)), 1),
            j(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])) : (r(), ye(n, {
            key: 1,
            value: a,
            t: e.t
          }, null, 8, ["value", "t"]))
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (r(), m("dl", nv, [
        (r(!0), m(D, null, fe(e.value, (a, i) => (r(), m(D, { key: i }, [
          f("dt", null, v(Z(gt)(i, e.t)), 1),
          f("dd", null, [
            j(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])
        ], 64))), 128))
      ])) : (r(), m("bdi", av, v(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, iv = { class: "record-details" }, sv = ["open"], ov = {
  __name: "RecordDetails",
  props: ["record", "module", "t", "types"],
  setup(e) {
    const t = e, l = de(() => {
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
    return (n, a) => (r(), m("div", iv, [
      (r(!0), m(D, null, fe(l.value, (i) => (r(), m("details", {
        class: "record-group",
        key: i.name,
        open: i === l.value[0]
      }, [
        f("summary", null, v(i.name), 1),
        j(Sa, {
          value: i.fields,
          t: e.t
        }, null, 8, ["value", "t"])
      ], 8, sv))), 128))
    ]));
  }
};
function At(e, t = !0) {
  const l = document.documentElement.lang === "fa", n = document.activeElement, a = document.createElement("div");
  return document.body.append(a), new Promise((i) => {
    let s = !1;
    function o(c) {
      s || (s = !0, window.removeEventListener("hashchange", d), u.unmount(), a.remove(), n instanceof HTMLElement && n.focus(), i(c));
    }
    const d = () => o(!1), u = Xl({ render: () => ge(Ht, {
      title: t ? l ? "تأیید حذف" : "Confirm deletion" : l ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": d,
      class: "confirm-action"
    }, () => [ge("p", { dir: "auto" }, e), ge("div", { class: "confirm-buttons" }, [
      ge(Ge, { variant: "outline", onClick: d }, () => l ? "انصراف" : "Cancel"),
      ge(Ge, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => o(!0) }, () => l ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", d), u.mount(a);
  });
}
const uv = {
  key: 0,
  role: "alert"
}, rv = {
  key: 1,
  class: "queued-files"
}, dv = ["disabled", "aria-label", "onClick"], cv = { class: "write-bar" }, fv = ["disabled", "aria-label"], vv = ["disabled", "aria-label", "placeholder"], mv = ["disabled"], hv = ["disabled", "aria-label"], pv = {
  __name: "MessageComposer",
  props: /* @__PURE__ */ et(["busy", "t"], {
    modelValue: {},
    modelModifiers: {},
    files: {},
    filesModifiers: {}
  }),
  emits: /* @__PURE__ */ et(["send"], ["update:modelValue", "update:files"]),
  setup(e, { emit: t }) {
    const l = e, n = ot(e, "modelValue"), a = ot(e, "files"), i = t, s = I(), o = I("");
    function d() {
      const u = [...a.value || [], ...s.value.files];
      if (s.value.value = "", o.value = "", u.length > 5 || u.some((c) => !c.size || c.size > 8388608)) {
        o.value = l.t("تا ۵ فایل غیرخالی، هرکدام تا ۸ مگابایت.", "Up to five files, 8 MiB each.");
        return;
      }
      a.value = u;
    }
    return (u, c) => {
      var h;
      return r(), m("form", {
        class: "composer",
        onSubmit: c[3] || (c[3] = Ue((p) => i("send"), ["prevent"]))
      }, [
        o.value ? (r(), m("p", uv, v(o.value), 1)) : P("", !0),
        (h = a.value) != null && h.length ? (r(), m("div", rv, [
          (r(!0), m(D, null, fe(a.value, (p, y) => (r(), m("button", {
            type: "button",
            disabled: e.busy,
            key: y,
            "aria-label": e.t("حذف ", "Remove ") + p.name,
            onClick: (g) => {
              a.value = a.value.filter((k, w) => y !== w), o.value = "";
            }
          }, [
            f("bdi", null, v(p.name), 1),
            j(Me, {
              name: "x",
              size: 15
            })
          ], 8, dv))), 128))
        ])) : P("", !0),
        f("div", cv, [
          f("button", {
            class: "send-message",
            disabled: e.busy || !n.value.trim(),
            "aria-label": e.t("ارسال", "Send")
          }, [
            j(Me, { name: "send" })
          ], 8, fv),
          Ce(f("textarea", {
            "onUpdate:modelValue": c[0] || (c[0] = (p) => n.value = p),
            dir: "auto",
            rows: "1",
            maxlength: "2000",
            required: "",
            disabled: e.busy,
            "aria-label": e.t("متن پیام", "Message"),
            placeholder: e.t("پیام بنویسید…", "Write a message…"),
            onKeydown: c[1] || (c[1] = zt(Ue((p) => !e.busy && n.value.trim() && i("send"), ["ctrl", "prevent"]), ["enter"]))
          }, null, 40, vv), [
            [Oe, n.value]
          ]),
          f("input", {
            hidden: "",
            ref_key: "input",
            ref: s,
            disabled: e.busy,
            type: "file",
            multiple: "",
            onChange: d
          }, null, 40, mv),
          f("button", {
            type: "button",
            disabled: e.busy,
            "aria-label": e.t("افزودن پیوست", "Attach files"),
            onClick: c[2] || (c[2] = (p) => s.value.click())
          }, [
            j(Me, { name: "paperclip" })
          ], 8, hv)
        ])
      ], 32);
    };
  }
}, yv = {
  key: 0,
  role: "alert"
}, gv = ["disabled", "onClick", "aria-pressed"], bv = { class: "avatar" }, kv = ["title"], wv = ["disabled"], Cv = { key: 0 }, $v = { key: 0 }, Sv = { class: "chat-head" }, xv = ["aria-label", "disabled"], Vv = { class: "avatar" }, Iv = ["disabled"], Pv = { dir: "auto" }, Tv = ["href"], Uv = ["datetime"], Ev = { key: 0 }, Ov = { key: 1 }, Av = {
  __name: "TicketInbox",
  props: ["base", "write", "t", "initial"],
  setup(e) {
    const t = e, l = I([]), n = I(), a = I(""), i = I(), s = I(""), o = I(!1), d = I(!1), u = I(!1), c = I(), h = I(), p = document.documentElement.lang === "fa", y = (N) => p && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[N] || N, g = (N) => new Date(N).toLocaleString(p ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), k = (N, Q) => t.base + "/tickets/" + N + (Q ? "?id=" + encodeURIComponent(Q) : ""), w = (N) => s.value = N.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let b = 1, T, A = 0, S;
    De(() => t.initial, (N) => {
      l.value = [...(N == null ? void 0 : N.items) || []], b = 1, u.value = l.value.length < ((N == null ? void 0 : N.totalCount) || 0);
    }, { immediate: !0 });
    async function M() {
      if (!(!u.value || d.value)) {
        d.value = !0;
        try {
          const N = await We(k("search") + "?preview=1&pageNumber=" + (b + 1) + "&pageSize=20"), Q = new Set(l.value.map((Y) => Y.id));
          l.value.push(...N.items.filter((Y) => !Q.has(Y.id))), u.value = ++b * 20 < N.totalCount;
        } catch (N) {
          w(N);
        } finally {
          d.value = !1;
        }
      }
    }
    async function q(N, Q = !1) {
      var re, K, F, te, B, H, be;
      if (!Q && ((re = n.value) == null ? void 0 : re.ticket.id) === N.id || !Q && (a.value || (K = i.value) != null && K.length) && !await At(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const Y = ++A;
      try {
        const C = await We(k("find", N.id) + "&view=chat");
        if (Y !== A) return;
        const E = !Q || ((te = (F = n.value) == null ? void 0 : F.messages) == null ? void 0 : te.length) !== ((B = C.messages) == null ? void 0 : B.length);
        n.value = C, Object.assign(N, C.ticket, { lastText: (be = (H = C.messages) == null ? void 0 : H.at(-1)) == null ? void 0 : be.text }), N.unread = 0, Q || (a.value = "", i.value = null, s.value = ""), await Pl(), E && h.value && (h.value.scrollTop = h.value.scrollHeight);
      } catch (C) {
        Y === A && w(C);
      }
    }
    async function z(N) {
      var Y;
      if (o.value) return;
      const Q = n.value.ticket.id;
      if (!(N !== "reply" && !await At(N === "close" ? t.t("تیکت بسته شود؟", "Close ticket?") : t.t("تیکت باز شود؟", "Reopen ticket?")))) {
        o.value = !0, s.value = "";
        try {
          const re = { id: Q };
          N === "reply" && (re.text = a.value.trim(), (Y = i.value) != null && Y.length && (re.attachments = await mo(t.base, Q, i.value))), await We(k(N), "post", re), N === "reply" && (a.value = "", i.value = null), await q(l.value.find((K) => K.id === Q), !0);
        } catch (re) {
          w(re);
        } finally {
          o.value = !1;
        }
      }
    }
    return Ct(() => {
      T = new IntersectionObserver((N) => {
        N[0].isIntersecting && M();
      }), T.observe(c.value), S = setInterval(() => {
        var Q;
        const N = l.value.find((Y) => {
          var re;
          return Y.id === ((re = n.value) == null ? void 0 : re.ticket.id);
        });
        (Q = h.value) != null && Q.getClientRects().length && N && !o.value && !document.hidden && q(N, !0);
      }, 3e4);
    }), Jt(() => {
      A++, T.disconnect(), clearInterval(S);
    }), (N, Q) => (r(), m(D, null, [
      s.value ? (r(), m("p", yv, v(s.value), 1)) : P("", !0),
      f("div", {
        class: Qe(["inbox", { reading: n.value }])
      }, [
        f("aside", null, [
          (r(!0), m(D, null, fe(l.value, (Y) => {
            var re;
            return r(), m("button", {
              type: "button",
              key: Y.id,
              disabled: o.value,
              onClick: (K) => q(Y),
              "aria-pressed": ((re = n.value) == null ? void 0 : re.ticket.id) === Y.id
            }, [
              f("span", bv, v((Y.ownerName || "؟").slice(0, 1)), 1),
              f("span", null, [
                f("b", null, v(Y.ownerName || Y.subject), 1),
                f("small", null, v(Y.lastText || Y.subject), 1)
              ]),
              f("span", {
                class: Qe(["priority", Y.priority])
              }, [
                X(v(y(Y.priority)), 1),
                Y.unread ? (r(), m("i", {
                  key: 0,
                  title: e.t("خوانده نشده", "Unread")
                }, " · " + v(Y.unread.toLocaleString(e.t("fa", "en"))), 9, kv)) : P("", !0)
              ], 2)
            ], 8, gv);
          }), 128)),
          f("div", {
            ref_key: "sentinel",
            ref: c
          }, [
            u.value ? (r(), m("button", {
              key: 0,
              disabled: d.value,
              onClick: M
            }, v(e.t("بیشتر", "More")), 9, wv)) : P("", !0)
          ], 512),
          l.value.length ? P("", !0) : (r(), m("p", Cv, v(e.t("تیکتی ثبت نشده است.", "No tickets yet.")), 1))
        ]),
        n.value ? (r(), m("section", $v, [
          f("div", Sv, [
            f("button", {
              class: "to-chats",
              "aria-label": e.t("فهرست", "List"),
              disabled: o.value,
              onClick: Q[0] || (Q[0] = (Y) => {
                n.value = null, nt(A) ? A.value++ : A++;
              })
            }, [
              j(Me, { name: "chevron-left" })
            ], 8, xv),
            f("span", Vv, v((n.value.ticket.ownerName || "؟").slice(0, 1)), 1),
            f("strong", null, [
              X(v(n.value.ticket.ownerName), 1),
              f("small", null, v(n.value.ticket.subject), 1)
            ]),
            f("span", {
              class: Qe(["priority", n.value.ticket.priority])
            }, v(y(n.value.ticket.priority)), 3),
            e.write ? (r(), m("button", {
              key: 0,
              disabled: o.value,
              onClick: Q[1] || (Q[1] = (Y) => z(n.value.ticket.status === "Closed" ? "reopen" : "close"))
            }, v(n.value.ticket.status === "Closed" ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, Iv)) : P("", !0)
          ]),
          f("div", {
            ref_key: "history",
            ref: h,
            class: "history",
            role: "log"
          }, [
            (r(!0), m(D, null, fe(n.value.messages, (Y) => (r(), m("article", {
              key: Y.id,
              class: Qe({ out: Y.author === "Support", note: Y.isInternal })
            }, [
              f("b", null, v(Y.authorName) + " " + v(Y.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
              f("p", Pv, v(Y.text), 1),
              (r(!0), m(D, null, fe(Z(ho)(Y), (re, K) => (r(), m("a", {
                key: re,
                href: k("download", n.value.ticket.id) + "&file=" + encodeURIComponent(re.slice(6)),
                download: ""
              }, v(e.t("دریافت پیوست", "Download")) + " " + v((K + 1).toLocaleString(e.t("fa", "en"))), 9, Tv))), 128)),
              f("time", {
                datetime: Y.postedAtUtc
              }, [
                X(v(g(Y.postedAtUtc)), 1),
                Y.author === "Support" && !Y.isInternal ? (r(), m("span", Ev, " · " + v(Y.read ? e.t("خوانده شد", "Read") : e.t("ارسال شد", "Sent")), 1)) : P("", !0)
              ], 8, Uv)
            ], 2))), 128))
          ], 512),
          e.write && n.value.ticket.status !== "Closed" ? (r(), ye(pv, {
            key: 0,
            modelValue: a.value,
            "onUpdate:modelValue": Q[2] || (Q[2] = (Y) => a.value = Y),
            files: i.value,
            "onUpdate:files": Q[3] || (Q[3] = (Y) => i.value = Y),
            busy: o.value,
            t: e.t,
            onSend: Q[4] || (Q[4] = (Y) => z("reply"))
          }, null, 8, ["modelValue", "files", "busy", "t"])) : P("", !0)
        ])) : (r(), m("p", Ov, v(e.t("یک گفتگو را انتخاب کنید.", "Select a conversation.")), 1))
      ], 2)
    ], 64));
  }
}, Mv = ["title", "aria-label"], kt = {
  __name: "RowAction",
  props: { label: String, icon: String, tone: { default: "info" } },
  setup(e) {
    return (t, l) => (r(), m("button", {
      type: "button",
      class: Qe(["row-action", e.icon === "pencil" ? "warning" : e.tone]),
      title: e.label,
      "aria-label": e.label
    }, [
      j(Me, {
        name: e.icon,
        size: 17
      }, null, 8, ["name"])
    ], 10, Mv));
  }
}, Rv = { class: "ck-choice" }, Nv = ["value"], jv = ["aria-checked", "indeterminate", "role"], _t = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ et({
    kind: { default: "checkbox" },
    option: [String, Number],
    mixed: Boolean
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = ot(e, "modelValue");
    return (l, n) => (r(), m("label", Rv, [
      e.kind === "radio" ? Ce((r(), m("input", Qt({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": n[0] || (n[0] = (a) => t.value = a),
        value: e.option
      }, l.$attrs), null, 16, Nv)), [
        [so, t.value]
      ]) : Ce((r(), m("input", Qt({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": n[1] || (n[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, jv)), [
        [Pn, t.value]
      ]),
      dt(l.$slots, "default")
    ]));
  }
}), Vl = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: "info" }, duration: { type: Number, default: 0 } },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const l = e, n = t, a = I(!1), i = I(!1);
    let s;
    function o() {
      clearTimeout(s), a.value = i.value = !1, n("dismiss");
    }
    return De(() => [l.message, l.duration, l.tone, a.value, i.value], () => {
      clearTimeout(s), l.message && l.duration > 0 && !a.value && !i.value && (s = setTimeout(o, l.duration));
    }, { immediate: !0 }), Ba(() => clearTimeout(s)), (d, u) => e.message ? (r(), ye(Z(cl), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: o,
      onMouseenter: u[0] || (u[0] = (c) => a.value = !0),
      onMouseleave: u[1] || (u[1] = (c) => a.value = !1),
      onFocusin: u[2] || (u[2] = (c) => i.value = !0),
      onFocusout: u[3] || (u[3] = (c) => i.value = !1),
      onKeydown: zt(o, ["esc"])
    }, {
      default: he(() => [
        X(v(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : P("", !0);
  }
};
async function xa(e, t) {
  const l = [];
  for (let n = 1; ; n++) {
    const a = await fetch("/v1/api/" + e + "/Paged?pageSize=100&pageNumber=" + n, { headers: { "X-Carvanak": "1" }, signal: t });
    if (!a.ok) throw Error();
    const i = await a.json();
    if (l.push(...i.items), l.length >= i.totalCount || !i.items.length) return l;
  }
}
function Di(e) {
  var t;
  return { value: e.id, label: [e.name, (t = e.country) == null ? void 0 : t.name].filter(Boolean).join(" · ") };
}
const qv = { class: "contacts" }, Dv = { class: "op-actions" }, Lv = { class: "place-actions" }, Fv = { class: "op-fields" }, Bv = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const l = t, n = I(""), a = I(null), i = I([]), s = I(!1), o = I(""), d = I(""), u = de(() => n.value === "Phone"), c = de(() => u.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), h = de(() => u.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), p = de(() => h.value.map((w) => ({ key: w, label: gt(w, e.t), width: w === "address" ? 280 : 155, format: (b) => typeof b == "boolean" ? b ? e.t("بله", "Yes") : e.t("خیر", "No") : b })));
    function y(w) {
      n.value = w, a.value = null, o.value = d.value = "";
    }
    async function g(w = {}) {
      var b, T;
      if (o.value = d.value = "", a.value = { ...w, cityId: (b = w.city) == null ? void 0 : b.id }, !u.value) {
        s.value = !0;
        try {
          i.value = (await xa("City")).map((A) => {
            var S, M, q;
            return { value: A.id, label: [A.name, (S = A.province) == null ? void 0 : S.name, (q = (M = A.province) == null ? void 0 : M.country) == null ? void 0 : q.name].filter(Boolean).join(" · ") };
          }), (T = w.city) != null && T.id && !i.value.some((A) => A.value === w.city.id) && i.value.push({ value: w.city.id, label: w.city.name });
        } catch {
          o.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          s.value = !1;
        }
      }
    }
    async function k(w, b = !1) {
      if (!e.write || s.value || !w || b && !await At(e.t("حذف شود؟ ", "Delete? ") + (w.number || w.title || w.address))) return;
      const T = { customerId: e.customer.id };
      for (const A of h.value) T[A] = w[A];
      u.value || (T.cityId = w.cityId), s.value = !0;
      try {
        await We("/v1/api/" + n.value + (w.id ? "/" + w.id : ""), b ? "delete" : w.id ? "put" : "post", b ? void 0 : Tn(T)), a.value = null, o.value = "", d.value = e.t("تغییر ثبت شد.", "Saved."), l("reload");
      } catch (A) {
        o.value = A.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        s.value = !1;
      }
    }
    return (w, b) => (r(), m("div", qv, [
      f("div", Dv, [
        j(Ge, {
          disabled: s.value,
          variant: "outline",
          onClick: b[0] || (b[0] = (T) => y("Phone"))
        }, {
          default: he(() => {
            var T;
            return [
              X(v(e.t("تلفن‌ها", "Phones")) + " (" + v(((T = e.customer.phones) == null ? void 0 : T.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        j(Ge, {
          disabled: s.value,
          variant: "outline",
          onClick: b[1] || (b[1] = (T) => y("Address"))
        }, {
          default: he(() => {
            var T;
            return [
              X(v(e.t("نشانی‌ها", "Addresses")) + " (" + v(((T = e.customer.addresses) == null ? void 0 : T.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      a.value ? P("", !0) : (r(), ye(Vl, {
        key: 0,
        message: o.value,
        tone: "danger",
        onDismiss: b[2] || (b[2] = (T) => o.value = "")
      }, null, 8, ["message"])),
      j(Vl, {
        message: d.value,
        tone: "success",
        duration: 5e3,
        onDismiss: b[3] || (b[3] = (T) => d.value = "")
      }, null, 8, ["message"]),
      n.value && (!a.value || u.value) ? (r(), ye(Ul, {
        key: n.value,
        title: c.value,
        columns: p.value,
        rows: (u.value ? e.customer.phones : e.customer.addresses) || [],
        "row-key": "id",
        "action-width": 178,
        features: { actions: e.write, filters: !0 },
        views: ["table", "cards"],
        locale: e.t("fa", "en")
      }, {
        toolbar: he(() => [
          e.write ? (r(), ye(Ge, {
            key: 0,
            class: "add-action",
            disabled: s.value,
            onClick: b[4] || (b[4] = (T) => g())
          }, {
            default: he(() => [
              X(v(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : P("", !0)
        ]),
        actions: he(({ row: T }) => [
          f("div", Lv, [
            j(kt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: s.value,
              onClick: (A) => g(T)
            }, null, 8, ["label", "disabled", "onClick"]),
            j(kt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: s.value,
              onClick: (A) => k(T, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : P("", !0),
      a.value ? (r(), ye(Rs(u.value ? Ht : "div"), Qt({ key: 2 }, u.value ? { modelValue: !0, title: c.value } : {}, {
        "onUpdate:modelValue": b[18] || (b[18] = (T) => {
          a.value = null, o.value = "";
        })
      }), {
        default: he(() => [
          f("form", {
            onSubmit: b[17] || (b[17] = Ue((T) => k(a.value), ["prevent"]))
          }, [
            o.value ? (r(), ye(Z(cl), {
              key: 0,
              tone: "danger"
            }, {
              default: he(() => [
                X(v(o.value), 1)
              ]),
              _: 1
            })) : P("", !0),
            f("div", Fv, [
              u.value ? (r(), m(D, { key: 0 }, [
                j(Je, {
                  modelValue: a.value.number,
                  "onUpdate:modelValue": b[5] || (b[5] = (T) => a.value.number = T),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                j(Je, {
                  modelValue: a.value.type,
                  "onUpdate:modelValue": b[6] || (b[6] = (T) => a.value.type = T),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                j(_t, {
                  modelValue: a.value.isPrimary,
                  "onUpdate:modelValue": b[7] || (b[7] = (T) => a.value.isPrimary = T)
                }, {
                  default: he(() => [
                    X(v(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (r(), m(D, { key: 1 }, [
                j(Je, {
                  modelValue: a.value.title,
                  "onUpdate:modelValue": b[8] || (b[8] = (T) => a.value.title = T),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                j(Et, {
                  modelValue: a.value.cityId,
                  "onUpdate:modelValue": b[9] || (b[9] = (T) => a.value.cityId = T),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: s.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                j(Je, {
                  modelValue: a.value.address,
                  "onUpdate:modelValue": b[10] || (b[10] = (T) => a.value.address = T),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                j(Je, {
                  modelValue: a.value.postalCode,
                  "onUpdate:modelValue": b[11] || (b[11] = (T) => a.value.postalCode = T),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                j(Je, {
                  modelValue: a.value.latitude,
                  "onUpdate:modelValue": b[12] || (b[12] = (T) => a.value.latitude = T),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                j(Je, {
                  modelValue: a.value.longitude,
                  "onUpdate:modelValue": b[13] || (b[13] = (T) => a.value.longitude = T),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                j(_t, {
                  modelValue: a.value.isMain,
                  "onUpdate:modelValue": b[14] || (b[14] = (T) => a.value.isMain = T)
                }, {
                  default: he(() => [
                    X(v(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              j(Je, {
                modelValue: a.value.description,
                "onUpdate:modelValue": b[15] || (b[15] = (T) => a.value.description = T),
                maxlength: "512",
                multiline: "",
                label: e.t("توضیح", "Description")
              }, null, 8, ["modelValue", "label"])
            ]),
            j(Ge, {
              type: "submit",
              busy: s.value
            }, {
              default: he(() => [
                X(v(e.t("ذخیره", "Save")), 1)
              ]),
              _: 1
            }, 8, ["busy"]),
            j(Ge, {
              variant: "outline",
              disabled: s.value,
              onClick: b[16] || (b[16] = (T) => {
                a.value = null, o.value = "";
              })
            }, {
              default: he(() => [
                X(v(e.t("انصراف", "Cancel")), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 32)
        ]),
        _: 1
      }, 16)) : P("", !0)
    ]));
  }
}, zv = ["multiple", "accept", "disabled"], Hv = ["disabled"], Kv = {
  key: 0,
  class: "queued-files"
}, Wv = ["disabled", "onClick", "aria-label"], Jv = ["aria-label", "disabled"], Gv = {
  key: 2,
  role: "alert"
}, Ya = {
  __name: "DropFile",
  props: /* @__PURE__ */ et({ label: String, accept: String, disabled: Boolean, limit: Number, max: { type: Number, default: 1 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = ot(e, "modelValue"), n = I(), a = I(!1), i = I(""), s = document.documentElement.lang === "fa";
    function o(d) {
      if (i.value = "", t.max === 1 && (l.value = null), !(d != null && d.length)) return;
      if (t.max > 1) {
        const c = [...l.value || [], ...d];
        c.length > t.max ? i.value = s ? "حداکثر " + t.max.toLocaleString("fa") + " فایل" : "Up to " + t.max + " files" : c.some((h) => !h.size || h.size > (t.limit || (h.type.startsWith("image/") ? 12 : 64) * 1048576)) ? i.value = s ? "اندازهٔ فایل نامعتبر است." : "Invalid file size." : l.value = c, n.value.value = "";
        return;
      }
      const u = d[0];
      d.length !== 1 ? i.value = s ? "هر بار یک فایل انتخاب کنید." : "Choose one file." : t.accept && !t.accept.split(",").some((c) => c.startsWith(".") ? u.name.toLowerCase().endsWith(c) : c === u.type) ? i.value = s ? "نوع فایل مجاز نیست." : "Unsupported type." : u.size > (t.limit || (u.type.startsWith("image/") ? 12 : 64) * 1048576) ? i.value = s ? "حجم فایل بیش از حد مجاز است." : "File too large." : l.value = u, n.value.value = "";
    }
    return (d, u) => {
      var c;
      return r(), m("div", {
        class: Qe(["drop-file", { over: a.value }]),
        onDragover: u[3] || (u[3] = Ue((h) => a.value = !e.disabled, ["prevent"])),
        onDragleave: u[4] || (u[4] = (h) => a.value = !1),
        onDrop: u[5] || (u[5] = Ue((h) => {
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
          onChange: u[0] || (u[0] = (h) => o(h.target.files))
        }, null, 40, zv),
        f("button", {
          type: "button",
          class: "drop-target",
          disabled: e.disabled,
          onClick: u[1] || (u[1] = (h) => n.value.click())
        }, [
          u[6] || (u[6] = nr('<svg aria-hidden="true" width="82" height="58" viewBox="0 0 96 66" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><ellipse cx="48" cy="56" rx="40" ry="6" fill="currentColor" opacity=".09" stroke="none"></ellipse><path d="M17 49V16q0-4 4-4h18l7 7h27q5 0 5 5v25" opacity=".6"></path><path d="M20 53l-5-23q-1-4 4-4h58q5 0 4 4l-5 23Z" fill="currentColor" fill-opacity=".08"></path><circle cx="48" cy="36" r="15" fill="var(--bg)"></circle><path d="M48 44V29m-7 7 7-7 7 7M7 14h8m-4-4v8m70-8h8m-4-4v8"></path></svg>', 1)),
          f("span", null, [
            f("strong", null, v(e.max === 1 && l.value ? l.value.name : e.label), 1),
            f("small", null, v(e.max === 1 && l.value ? Math.ceil(l.value.size / 1024).toLocaleString(s ? "fa" : "en") + " KiB" : s ? "فایل را اینجا رها کنید یا برای انتخاب کلیک کنید" : "Drop a file or click to browse"), 1)
          ])
        ], 8, Hv),
        e.max > 1 && ((c = l.value) != null && c.length) ? (r(), m("div", Kv, [
          (r(!0), m(D, null, fe(l.value, (h, p) => (r(), m("button", {
            key: p,
            type: "button",
            disabled: e.disabled,
            onClick: (y) => l.value = l.value.filter((g, k) => k !== p),
            "aria-label": (s ? "حذف " : "Remove ") + h.name
          }, [
            f("bdi", null, v(h.name), 1),
            j(Me, { name: "trash" })
          ], 8, Wv))), 128))
        ])) : P("", !0),
        e.max === 1 && l.value ? (r(), m("button", {
          key: 1,
          type: "button",
          class: "row-action danger",
          "aria-label": s ? "برداشتن فایل" : "Remove file",
          disabled: e.disabled,
          onClick: u[2] || (u[2] = (h) => l.value = null)
        }, [
          j(Me, { name: "trash" })
        ], 8, Jv)) : P("", !0),
        i.value ? (r(), m("small", Gv, v(i.value), 1)) : P("", !0)
      ], 34);
    };
  }
}, Xv = { class: "operation-date" }, Yv = ["aria-label", "value", "disabled", "required"], Qv = ["name", "value"], Zv = {
  __name: "OperationDate",
  props: /* @__PURE__ */ et([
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
    const t = e, l = ot(e, "modelValue"), n = I(""), a = I("");
    De(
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
    return (s, o) => (r(), m("div", Xv, [
      j(Un, {
        label: e.label,
        calendar: e.calendar,
        required: e.required,
        "model-value": n.value,
        "onUpdate:modelValue": o[0] || (o[0] = (d) => i(d, a.value))
      }, null, 8, ["label", "calendar", "required", "model-value"]),
      e.withTime ? (r(), m("input", {
        key: 0,
        type: "time",
        "aria-label": e.label,
        value: a.value,
        disabled: !n.value,
        required: !!n.value,
        onChange: o[1] || (o[1] = (d) => i(n.value, d.target.value))
      }, null, 40, Yv)) : P("", !0),
      f("input", {
        type: "hidden",
        name: e.field,
        value: l.value
      }, null, 8, Qv)
    ]));
  }
}, _v = {
  key: 0,
  class: "wide"
}, em = ["checked", "onChange"], tm = ["disabled", "onClick"], lm = ["disabled"], nm = {
  key: 1,
  class: "wide"
}, am = {
  key: 1,
  class: "op-fields"
}, im = { key: 5 }, sm = {
  key: 0,
  "aria-hidden": "true",
  class: "required-mark"
}, om = ["name", "required"], um = ["value"], rm = ["name", "required"], dm = { value: !0 }, cm = { value: !1 }, fm = ["name", "minlength", "maxlength", "required"], vm = ["name", "type", "step", "min", "max", "required", "maxlength", "minlength", "inputmode", "autocomplete", "dir"], oa = {
  __name: "OpField",
  props: /* @__PURE__ */ et(["doc", "schema", "field", "t", "required", "path", "customer"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var u, c;
    const t = e, l = new Set((c = (u = document.querySelector("#app")) == null ? void 0 : u.dataset.pages) == null ? void 0 : c.split(/\s+/)), n = de(() => {
      var k;
      if (i.value.type !== "string") return;
      const h = (k = t.path.match(/^\/v1\/api\/(Address|Phone|Price|RealCustomer|LegalCustomer|Order|Payment|Invoice|Item|Customer|Stock|SaleType|Unit|Currency|Country|City|Province|CustomerCategory)\/\{id\}/)) == null ? void 0 : k[1], p = t.path.startsWith("/referrer") || t.path.startsWith("/attributions"), y = t.field === "categoryId" && /\/(RealCustomer|LegalCustomer)/.test(t.path) ? "CustomerCategory" : p && (t.field === "typeId" || t.field === "id" && t.path.startsWith("/referrer-types/")) ? "referrer-types" : p && (t.field === "referrerId" || t.field === "id" && t.path.startsWith("/referrers/")) ? "referrers" : t.field === "id" ? h : { addressId: "Address", phoneId: "Phone", priceId: "Price", orderId: "Order", invoiceId: "Invoice", paymentId: "Payment", customerId: "Customer", itemId: "Item", unitId: "Unit", primaryUnitId: "Unit", secondaryUnitId: "Unit", stockId: "Stock", currencyId: "Currency", saleTypeId: "SaleType", customerCategoryId: "CustomerCategory", provinceId: "Province", cityId: "City", countryId: "Country" }[t.field], g = { Address: "customers", Phone: "customers", RealCustomer: "customers", LegalCustomer: "customers", referrers: "referrals", "referrer-types": "referrals", Order: "orders", Invoice: "invoices", Payment: "payments", Customer: "customers", CustomerCategory: "customers", Province: "provinces", City: "cities", Country: "locations" }[y] || "inventory";
      return l.has(g) ? y : void 0;
    }), a = ot(e, "modelValue"), i = de(() => wa(t.doc, t.schema) || {}), s = de(
      () => i.value.enum || {
        market: t.path.startsWith("/v1/api/SaleType") ? [1, 2] : null,
        kind: ["percent", "fixed"],
        priority: ["Low", "Normal", "High", "Urgent"],
        category: t.path.startsWith("/tickets/") ? ["Technical", "Billing", "Training", "Feature", "Other"] : null,
        status: t.path.startsWith("/tickets/") ? ["Open", "AwaitingSupport", "AwaitingCustomer", "Resolved", "Closed"] : t.path.startsWith("/v1/api/Order/") ? [1, 2, 3, 4, 5] : null
      }[t.field]
    ), o = {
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
        ((h = wa(t.doc, i.value.items)) == null ? void 0 : h.type) === "object" ? {} : ""
      ];
    }
    return (h, p) => {
      var g, k;
      const y = As("OpField", !0);
      return i.value.type === "array" ? (r(), m("fieldset", _v, [
        f("legend", null, v(Z(gt)(e.field, e.t)), 1),
        (g = i.value.items) != null && g.enum ? (r(!0), m(D, { key: 0 }, fe(i.value.items.enum, (w) => {
          var b;
          return r(), m("label", {
            key: w,
            class: "check"
          }, [
            f("input", {
              type: "checkbox",
              checked: (b = a.value) == null ? void 0 : b.includes(w),
              onChange: (T) => a.value = T.target.checked ? [...a.value || [], w] : a.value.filter((A) => A !== w)
            }, null, 40, em),
            X(v(w), 1)
          ]);
        }), 128)) : (r(), m(D, { key: 1 }, [
          (r(!0), m(D, null, fe(a.value, (w, b) => (r(), m("fieldset", {
            class: "nested-row",
            key: b
          }, [
            f("legend", null, v(e.t("ردیف", "Row")) + " " + v((b + 1).toLocaleString(e.t("fa", "en"))), 1),
            j(y, {
              schema: i.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: a.value[b],
              "onUpdate:modelValue": (T) => a.value[b] = T,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            f("button", {
              type: "button",
              class: "link",
              disabled: a.value.length <= (i.value.minItems || 0),
              onClick: (T) => a.value.splice(b, 1)
            }, v(e.t("حذف ردیف", "Remove row")), 9, tm)
          ]))), 128)),
          f("button", {
            type: "button",
            class: "link",
            disabled: ((k = a.value) == null ? void 0 : k.length) >= i.value.maxItems,
            onClick: d
          }, v(e.t("افزودن ردیف", "Add row")), 9, lm)
        ], 64))
      ])) : i.value.properties ? (r(), m("fieldset", nm, [
        f("legend", null, v(Z(gt)(e.field, e.t)), 1),
        a.value ? (r(), m("div", am, [
          (r(!0), m(D, null, fe(i.value.properties, (w, b) => {
            var T;
            return r(), ye(y, {
              key: b,
              field: b,
              customer: i.value.properties.customerId ? a.value.customerId || "" : void 0,
              schema: w,
              doc: e.doc,
              t: e.t,
              path: e.path,
              required: (T = i.value.required) == null ? void 0 : T.includes(b),
              modelValue: a.value[b],
              "onUpdate:modelValue": (A) => a.value[b] = A
            }, null, 8, ["field", "customer", "schema", "doc", "t", "path", "required", "modelValue", "onUpdate:modelValue"]);
          }), 128))
        ])) : (r(), m("button", {
          key: 0,
          type: "button",
          onClick: p[0] || (p[0] = (w) => a.value = {})
        }, v(e.t("افزودن", "Add")), 1))
      ])) : e.field === "addressId" && Z(l).has("customers") && e.customer !== void 0 ? (r(), ye(po, {
        key: 2,
        modelValue: a.value,
        "onUpdate:modelValue": p[1] || (p[1] = (w) => a.value = w),
        customer: e.customer,
        t: e.t,
        required: e.required
      }, null, 8, ["modelValue", "customer", "t", "required"])) : n.value ? (r(), ye(pn, {
        field: e.field,
        key: n.value,
        kind: n.value,
        label: Z(gt)(e.field, e.t),
        required: e.required,
        t: e.t,
        modelValue: a.value,
        "onUpdate:modelValue": p[2] || (p[2] = (w) => a.value = w)
      }, null, 8, ["field", "kind", "label", "required", "t", "modelValue"])) : ["date", "date-time"].includes(i.value.format) && !s.value ? (r(), ye(Zv, {
        key: 4,
        modelValue: a.value,
        "onUpdate:modelValue": p[3] || (p[3] = (w) => a.value = w),
        field: e.field,
        label: Z(gt)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": i.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (r(), m("label", im, [
        f("span", null, [
          X(v(Z(gt)(e.field, e.t)), 1),
          e.required ? (r(), m("b", sm, " *")) : P("", !0)
        ]),
        s.value ? (r(), ye(Xe, { key: 0 }, {
          default: he(() => [
            Ce(f("select", {
              name: e.field,
              "onUpdate:modelValue": p[4] || (p[4] = (w) => a.value = w),
              required: e.required
            }, [
              p[8] || (p[8] = f("option", { value: "" }, "—", -1)),
              (r(!0), m(D, null, fe(s.value, (w) => (r(), m("option", { value: w }, v(e.t(o[w] || w, w)), 9, um))), 256))
            ], 8, om), [
              [_e, a.value]
            ])
          ]),
          _: 1
        })) : i.value.type === "boolean" ? (r(), ye(Xe, { key: 1 }, {
          default: he(() => [
            Ce(f("select", {
              name: e.field,
              "onUpdate:modelValue": p[5] || (p[5] = (w) => a.value = w),
              required: e.required
            }, [
              p[9] || (p[9] = f("option", { value: "" }, "—", -1)),
              f("option", dm, v(e.t("بله", "Yes")), 1),
              f("option", cm, v(e.t("خیر", "No")), 1)
            ], 8, rm), [
              [_e, a.value]
            ])
          ]),
          _: 1
        })) : ["text", "body", "description", "reason"].includes(e.field) ? Ce((r(), m("textarea", {
          key: 2,
          name: e.field,
          minlength: i.value.minLength,
          maxlength: i.value.maxLength,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": p[6] || (p[6] = (w) => a.value = w),
          required: e.required
        }, null, 8, fm)), [
          [Oe, a.value]
        ]) : Ce((r(), m("input", {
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
          "onUpdate:modelValue": p[7] || (p[7] = (w) => a.value = w)
        }, null, 8, vm)), [
          [uo, a.value]
        ])
      ]));
    };
  }
}, mm = {
  key: 0,
  role: "alert"
}, hm = {
  key: 1,
  class: "team"
}, pm = { class: "op-actions" }, ym = ["disabled"], gm = { class: "op-fields" }, bm = ["disabled"], km = ["required"], wm = ["value"], Cm = ["disabled"], $m = { key: 2 }, Sm = { key: 3 }, xm = ["onClick"], Vm = ["disabled", "onClick"], Im = { key: 4 }, Pm = { class: "op-actions" }, Tm = ["onClick"], Um = { key: 5 }, Em = { class: "op-actions" }, Li = "/admin/api/team", Om = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = I(), l = I(), n = I(), a = I(""), i = I(""), s = I(!1);
    async function o(h) {
      if (!s.value) {
        s.value = !0, i.value = "";
        try {
          h && await We(Li, "post", h), l.value = n.value = null, a.value = "", t.value = await We(Li);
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
    async function u(h) {
      await At(e.t("این نقش حذف شود؟", "Delete role?")) && o({ role: h, remove: !0 });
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
    return Ct(() => o()), (h, p) => {
      var y;
      return r(), m(D, null, [
        i.value ? (r(), m("p", mm, v(i.value), 1)) : P("", !0),
        t.value ? (r(), m("div", hm, [
          f("p", null, v(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          f("div", pm, [
            f("button", {
              onClick: p[0] || (p[0] = (g) => {
                l.value = { name: "", scopes: [] }, n.value = null, a.value = "";
              })
            }, [
              j(Me, {
                name: "plus",
                size: 16
              }),
              X(v(e.t("نقش جدید", "New role")), 1)
            ]),
            f("button", {
              disabled: !t.value.roles.length,
              onClick: p[1] || (p[1] = (g) => d({ email: "", roleId: "", active: !0 }))
            }, [
              j(Me, {
                name: "plus",
                size: 16
              }),
              X(v(e.t("همکار جدید", "Add staff")), 1)
            ], 8, ym)
          ]),
          l.value ? (r(), m("form", {
            key: 0,
            onSubmit: p[5] || (p[5] = Ue((g) => o({ role: l.value }), ["prevent"]))
          }, [
            f("label", null, [
              X(v(e.t("نام نقش", "Role name")), 1),
              Ce(f("input", {
                required: "",
                "onUpdate:modelValue": p[2] || (p[2] = (g) => l.value.name = g),
                name: "roleName",
                maxlength: "60"
              }, null, 512), [
                [
                  Oe,
                  l.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            f("div", gm, [
              (r(!0), m(D, null, fe(t.value.available, (g) => (r(), ye(_t, {
                class: "check",
                key: g,
                modelValue: l.value.scopes,
                "onUpdate:modelValue": p[3] || (p[3] = (k) => l.value.scopes = k),
                value: g
              }, {
                default: he(() => [
                  X(v(e.t(
                    (g.endsWith(".read") ? "خواندن " : "نوشتن ") + (c[g.split(".")[0]] || g),
                    g
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (r(!0), m(D, null, fe(l.value.scopes.filter((g) => !t.value.available.includes(g)), (g) => (r(), m("small", null, v(g) + " · " + v(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            f("button", {
              disabled: s.value || !l.value.scopes.length
            }, [
              j(Me, {
                name: "badge-check",
                size: 16
              }),
              X(v(e.t("ذخیره نقش", "Save role")), 1)
            ], 8, bm),
            f("button", {
              type: "button",
              class: "link",
              onClick: p[4] || (p[4] = (g) => l.value = null)
            }, v(e.t("لغو", "Cancel")), 1)
          ], 32)) : P("", !0),
          n.value ? (r(), m("form", {
            key: 1,
            onSubmit: p[11] || (p[11] = Ue((g) => o({ member: n.value, password: a.value }), ["prevent"]))
          }, [
            f("label", null, [
              X(v(e.t("ایمیل همکار", "Staff email")), 1),
              Ce(f("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": p[6] || (p[6] = (g) => n.value.email = g)
              }, null, 512), [
                [
                  Oe,
                  n.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            f("label", null, [
              X(v(e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)")), 1),
              Ce(f("input", {
                type: "password",
                name: "staffPassword",
                minlength: "12",
                maxlength: "256",
                autocomplete: "new-password",
                required: !n.value.id,
                "onUpdate:modelValue": p[7] || (p[7] = (g) => a.value = g)
              }, null, 8, km), [
                [Oe, a.value]
              ])
            ]),
            f("label", null, [
              X(v(e.t("نقش", "Role")), 1),
              j(Xe, null, {
                default: he(() => [
                  Ce(f("select", {
                    name: "roleId",
                    "onUpdate:modelValue": p[8] || (p[8] = (g) => n.value.roleId = g),
                    required: ""
                  }, [
                    p[12] || (p[12] = f("option", { value: "" }, "—", -1)),
                    (r(!0), m(D, null, fe(t.value.roles, (g) => (r(), m("option", {
                      value: g.id
                    }, v(g.name), 9, wm))), 256))
                  ], 512), [
                    [_e, n.value.roleId]
                  ])
                ]),
                _: 1
              })
            ]),
            j(_t, {
              kind: "switch",
              modelValue: n.value.active,
              "onUpdate:modelValue": p[9] || (p[9] = (g) => n.value.active = g)
            }, {
              default: he(() => [
                X(v(e.t("دسترسی فعال", "Enabled")), 1)
              ]),
              _: 1
            }, 8, ["modelValue"]),
            f("button", { disabled: s.value }, [
              j(Me, {
                name: "badge-check",
                size: 16
              }),
              X(v(e.t("ذخیره همکار", "Save staff")), 1)
            ], 8, Cm),
            f("button", {
              type: "button",
              class: "link",
              onClick: p[10] || (p[10] = (g) => {
                n.value = null, a.value = "";
              })
            }, v(e.t("لغو", "Cancel")), 1)
          ], 32)) : P("", !0),
          !t.value.roles.length && !l.value ? (r(), m("p", $m, v(e.t("برای افزودن همکار، ابتدا یک نقش بسازید و دسترسی‌های آن را مشخص کنید.", "Create a role before adding staff.")), 1)) : P("", !0),
          t.value.roles.length ? (r(), m("h3", Sm, v(e.t("نقش‌ها", "Roles")), 1)) : P("", !0),
          (r(!0), m(D, null, fe(t.value.roles, (g) => (r(), m("div", {
            key: g.id,
            class: "op-actions"
          }, [
            f("strong", null, v(g.name), 1),
            f("button", {
              class: "link",
              onClick: (k) => {
                l.value = { ...g, scopes: [...g.scopes] }, n.value = null, a.value = "";
              }
            }, [
              j(Me, {
                name: "pencil",
                size: 16
              }),
              X(v(e.t("ویرایش نقش", "Edit role")), 1)
            ], 8, xm),
            f("button", {
              class: "link",
              disabled: s.value || t.value.members.some((k) => k.roleId === g.id),
              onClick: (k) => u(g)
            }, [
              j(Me, {
                name: "trash",
                size: 16
              }),
              X(v(e.t("حذف نقش", "Remove role")), 1)
            ], 8, Vm)
          ]))), 128)),
          t.value.members.length ? (r(), m("h3", Im, v(e.t("همکاران", "Staff")), 1)) : P("", !0),
          (r(!0), m(D, null, fe(t.value.members, (g) => {
            var k;
            return r(), m("div", Pm, [
              f("bdi", null, v(g.email), 1),
              X(v((k = t.value.roles.find((w) => w.id === g.roleId)) == null ? void 0 : k.name) + " · " + v(g.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              f("button", {
                class: "link",
                onClick: (w) => d(g)
              }, [
                j(Me, {
                  name: "pencil",
                  size: 16
                }),
                X(v(e.t("ویرایش همکار", "Edit staff")), 1)
              ], 8, Tm)
            ]);
          }), 256)),
          (y = t.value.events) != null && y.length ? (r(), m("details", Um, [
            f("summary", null, v(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (r(!0), m(D, null, fe(t.value.events, (g) => {
              var k;
              return r(), m("div", Em, [
                f("time", null, v(new Date(g.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                f("bdi", null, v(g.actor === "owner" ? e.t("مالک", "Owner") : ((k = t.value.members.find((w) => w.id === g.actor)) == null ? void 0 : k.email) || g.actor), 1),
                f("bdi", null, v(g.operation), 1),
                f("strong", null, v(g.status), 1)
              ]);
            }), 256))
          ])) : P("", !0)
        ])) : P("", !0)
      ], 64);
    };
  }
}, Am = ["id"], Mm = { key: 0 }, Rm = {
  key: 1,
  class: "session-bar"
}, Nm = {
  key: 0,
  class: "resource-bar"
}, jm = ["value", "disabled", "aria-label"], qm = ["value"], Dm = { class: "op-actions" }, Lm = ["aria-expanded"], Fm = ["data-method"], Bm = { class: "action-heading" }, zm = ["value", "disabled"], Hm = ["value"], Km = ["disabled"], Wm = { key: 0 }, Jm = { key: 0 }, Gm = {
  key: 4,
  class: "dt server-footer"
}, Xm = { class: "dt-foot" }, Ym = {
  key: 0,
  class: "page-size"
}, Qm = ["disabled"], Zm = ["value"], _m = { "aria-live": "polite" }, eh = {
  key: 3,
  class: "op-actions"
}, th = ["onClick"], lh = {
  key: 4,
  role: "status"
}, nh = ["href"], ah = {
  key: 10,
  class: "op-actions"
}, ih = ["disabled", "onClick"], sh = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    var xe;
    const t = e, l = t.t, n = hl(), a = hl([]), i = I(""), s = I({}), o = I({}), d = hl(), u = hl(), c = I(!1), h = I(""), p = I(""), y = I(!1), g = I(), k = I(), w = I(), b = document.querySelector("#app").dataset.grants.split(" "), T = b.includes("owner"), A = T || b.includes(t.module + ".write"), S = de(() => a.value.find((x) => x.key === i.value)), M = new Set((xe = document.querySelector("#app").dataset.pages) == null ? void 0 : xe.split(/\s+/)), q = de(() => {
      var x;
      return ((x = S.value) == null ? void 0 : x.key) === "post /v1/api/Invoice" && M.has("customers") && M.has("inventory");
    }), z = I(!1), N = I(!1), Q = de(() => a.value.find((x) => x.path === t.home && x.method === "get") || a.value.find((x) => x.method === "get")), Y = de(() => a.value.filter((x) => x.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|Invoice|issue|Send)$/.test(x.path))), re = de(() => a.value.filter((x) => x.method === "get" && x.path.endsWith("/Paged") && (t.module === "catalog" ? ["Item", "Unit", "Price", "Currency", "SaleType", "Stock"] : t.module === "customer" ? ["Customer", "CustomerCategory", "RealCustomer", "LegalCustomer", "Phone", "Address"] : []).includes(x.resource))), K = de(() => re.value.includes(S.value)), F = de(() => K.value && a.value.find((x) => x.method === "put" && x.path === S.value.path.replace("/Paged", "/{id}"))), te = de(() => K.value && a.value.find((x) => x.method === "post" && x.path === S.value.path.replace("/Paged", "")));
    function B(x) {
      const R = re.value.find((J) => J.key === x);
      !R || c.value || (z.value = !1, be.value = void 0, ee(R), ce());
    }
    function H(x, R) {
      C();
      const J = Object.values(x.schema.properties || {});
      N.value = x.method !== "get" && !x.binary && x.schema.type !== "array" && J.length + x.params.length <= 5 && !J.some((pe) => pe.$ref || ["object", "array"].includes(pe.type)), ee(x, R);
    }
    const be = I();
    function C() {
      var x;
      $e.value && ((x = S.value) == null ? void 0 : x.method) === "get" && (be.value = { key: i.value, params: { ...s.value } });
    }
    async function E() {
      const x = _.value;
      try {
        const R = await We("/v1/api/Customer/" + encodeURIComponent(x.id));
        if (_.value !== x) return;
        u.value ? u.value = R : d.value = R;
      } catch {
        h.value = l("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function V() {
      if (c.value) return;
      N.value = z.value = !1;
      const x = be.value;
      be.value = void 0, x ? (ee(a.value.find((R) => R.key === x.key)), s.value = x.params, ce()) : Q.value && (ee(Q.value), ce());
    }
    const oe = de(() => {
      var ue, Ie;
      const x = _.value;
      if (!x) return [];
      const R = x.orderId || (t.module === "order" ? x.id : null), J = x.invoiceId || (t.module === "invoice" ? x.id : null), pe = x.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          R,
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
          J,
          l("فاکتور مرتبط", "Linked invoice")
        ],
        [
          "invoices",
          "/v1/api/Invoice/Paged",
          "orderId",
          R,
          l("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((Ie = (ue = S.value) == null ? void 0 : ue.resource) != null && Ie.endsWith("Customer")) ? x.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([Le, , , G]) => G && Le !== t.anchor && document.getElementById(Le));
    });
    let we;
    function Ne([x, R, J, pe]) {
      const ue = document.getElementById(x);
      ue && (location.hash && (location.hash = x), ue.dispatchEvent(
        new CustomEvent("record", { detail: { path: R, key: J, value: pe } })
      ), ue.scrollIntoView({ block: "start" }));
    }
    function Ye() {
      if (!we || c.value) return;
      const { path: x, key: R, value: J } = we;
      we = null;
      const pe = a.value.find((ue) => ue.method === "get" && ue.path === x);
      pe && (ee(pe), s.value[R] = J, ce());
    }
    function Fe(x) {
      c.value || (we = x.detail, w.value.open ? Ye() : w.value.open = !0);
    }
    Ct(() => w.value.addEventListener("record", Fe)), Jt(() => {
      we = null;
    });
    const $e = de(() => {
      const x = d.value;
      return Array.isArray(x) ? x : Array.isArray(x == null ? void 0 : x.items) && !x.id && !x.ticket ? x.items : Array.isArray(x == null ? void 0 : x.keys) ? x.keys : null;
    }), Be = I({}), ke = de(
      () => {
        var x;
        return ((x = $e.value) == null ? void 0 : x.map((R, J) => ({
          ...R,
          ...Object.fromEntries(["item", "currency", "saleType", "unit", "category", "city", "province", "country", "primaryUnit", "secondaryUnit"].filter((pe) => {
            var ue, Ie;
            return ((ue = R[pe]) == null ? void 0 : ue.title) || ((Ie = R[pe]) == null ? void 0 : Ie.name);
          }).map((pe) => [pe, R[pe].title || R[pe].name])),
          ...t.module === "referral" && R.typeId ? { referralType: Be.value[R.typeId] || "—" } : {},
          _idx: J
        }))) || [];
      }
    ), ae = de(() => {
      const x = Array.from(new Set(ke.value.flatMap((J) => Object.keys(J)))).filter(
        (J) => J !== "_idx" && !(["referral", "customer", "discount", "invoice", "order", "payment", "catalog"].includes(t.module) && (/Id$/.test(J) || J === "id")) && ke.value.some((pe) => pe[J] != null && typeof pe[J] != "object")
      ), R = [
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
      return [...new Set(R.concat(x))].filter((J) => x.includes(J)).map((J) => {
        var pe;
        return {
          key: J,
          label: gt(J, l),
          width: 150,
          type: typeof ((pe = ke.value.find((ue) => ue[J] != null)) == null ? void 0 : pe[J]) == "number" ? "number" : "text",
          format: (ue) => ue == null || ue === "" ? "—" : J === "customerType" && [1, 2].includes(Number(ue)) ? Number(ue) === 1 ? l("حقیقی", "Individual") : l("حقوقی", "Company") : typeof ue == "boolean" ? ue ? l("بله", "Yes") : l("خیر", "No") : /At(Utc)?$/.test(J) && typeof ue == "string" && Number.isFinite(Date.parse(ue)) ? new Date(ue).toLocaleString(l("fa-IR", "en"), { dateStyle: "short", timeStyle: "short" }) : t.module === "referral" && J === "status" && [1, 2].includes(ue) ? ue === 1 ? l("فعال", "Active") : l("معلق", "Suspended") : ue
        };
      });
    }), se = de(() => {
      var x, R, J;
      return ((J = (R = (x = n.value) == null ? void 0 : x.servers) == null ? void 0 : R[0]) == null ? void 0 : J.url) || "";
    }), Ee = de(
      () => a.value.filter(
        (x) => {
          var R, J, pe;
          return x.resource === ((R = S.value) == null ? void 0 : R.resource) && x !== S.value && (x.path.includes("{") || x.params.some((ue) => ue.name === "id") || ((J = x.schema.properties) == null ? void 0 : J.id) || ((pe = x.schema.properties) == null ? void 0 : pe.paymentId)) && !x.path.endsWith("/upload") && !x.path.endsWith("/download");
        }
      )
    ), $ = de(() => Number(s.value.pageNumber) || 1), U = de(
      () => {
        var x;
        return (x = S.value) == null ? void 0 : x.params.some((R) => R.name === "pageNumber");
      }
    ), L = de(
      () => {
        var x, R, J;
        return ((x = d.value) == null ? void 0 : x.hasNext) ?? (((R = d.value) == null ? void 0 : R.totalCount) != null ? $.value * (d.value.pageSize || s.value.pageSize || 20) < d.value.totalCount : ((J = $e.value) == null ? void 0 : J.length) >= (s.value.pageSize || 20));
      }
    );
    function ee(x, R) {
      var J, pe, ue, Ie, Le;
      if (x) {
        i.value = x.key, s.value = {}, o.value = x.schema.type === "array" ? [] : {}, d.value = u.value = k.value = g.value = void 0, h.value = p.value = "";
        for (const G of x.params) {
          const W = (R == null ? void 0 : R[G.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local", includeInactive: t.module === "catalog" ? !0 : void 0 }[G.name];
          W != null && (s.value[G.name] = W);
        }
        if ((J = x.schema.properties) != null && J.tenantId && (o.value.tenantId = "local"), R) {
          if (x.method === "put" && !x.path.endsWith("/Status"))
            for (const G in x.schema.properties)
              R[G] != null && (o.value[G] = JSON.parse(JSON.stringify(R[G])));
          if (x.method === "put") for (const G of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit", "currency", "saleType", "item", "unit", "customer"])
            (pe = x.schema.properties) != null && pe[G + "Id"] && ((ue = R[G]) != null && ue.id) && (o.value[G + "Id"] = R[G].id);
          (Ie = x.schema.properties) != null && Ie.id && (o.value.id = R.id), (Le = x.schema.properties) != null && Le.paymentId && (o.value.paymentId = R.id), x.path === "/tickets/reply" && (k.value = R.id), x.method === "get" && x.params.every((G) => !G.required || s.value[G.name]) && ce(), w.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function ne(x) {
      if (y.value = x.target.open, !y.value) {
        be.value = void 0, N.value = z.value = !1, u.value = d.value = void 0, g.value = null, s.value = {}, o.value = {};
        return;
      }
      if (c.value) return;
      if (!n.value)
        try {
          n.value = await We("/admin/docs/" + t.module + "/openapi.json"), a.value = Wr(n.value, t.module, l, A, T, t.anchor);
        } catch {
          h.value = l(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (we) {
        Ye();
        return;
      }
      const R = a.value.find((J) => J.path === t.home && J.method === "get") || a.value.find((J) => J.method === "get");
      ee(R), R && await ce();
    }
    function le(x) {
      let R = x.path;
      const J = new URLSearchParams();
      for (const pe of x.params) {
        const ue = s.value[pe.name];
        if (pe.in === "path") {
          if (!ue || [".", ".."].includes(ue) || /[/?#\\]/.test(ue))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          R = R.replace("{" + pe.name + "}", encodeURIComponent(ue));
        } else ue != null && ue !== "" && J.set(pe.name, ue);
      }
      return x.path === "/tickets/search" && J.set("preview", "1"), se.value + R + (J.size ? "?" + J : "");
    }
    async function ce() {
      var R;
      if (c.value) return;
      const x = S.value;
      if (x.binary && !g.value) {
        h.value = l("فایل را انتخاب کنید.", "Choose a file.");
        return;
      }
      if (!(x.method !== "get" && !await At(
        [
          x.title,
          s.value.id || o.value.id || o.value.paymentId || o.value.code,
          o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
          l("تغییر ثبت شود؟", "Apply this change?")
        ].filter(Boolean).join(" · "),
        x.method === "delete"
      ))) {
        c.value = !0, h.value = p.value = "", d.value = u.value = void 0;
        try {
          let J = Tn(o.value);
          x.binary && (J = g.value), x.path === "/tickets/reply" && ((R = g.value) != null && R.length) && (J.attachments = await mo(se.value, J.id, g.value));
          const pe = await We(
            le(x),
            x.method,
            x.method === "get" ? void 0 : J
          );
          if (!y.value) return;
          if (d.value = pe, t.module === "referral" && x.path === "/referrers/search" && We(se.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((ue) => {
            Be.value = Object.fromEntries(((ue == null ? void 0 : ue.items) || []).map((Ie) => [Ie.id, Ie.name]));
          }).catch(() => {
          }), x.method !== "get")
            if (N.value = !1, p.value = l("عملیات انجام شد.", "Saved."), be.value && re.value.some((ue) => ue.key === be.value.key && ue.resource === x.resource) && ["put", "post"].includes(x.method)) {
              const ue = be.value;
              be.value = void 0, z.value = !1, ee(re.value.find((Ie) => Ie.key === ue.key)), s.value = ue.params, d.value = await We(le(S.value)), p.value = l("تغییر ثبت شد.", "Saved.");
            } else if (x.path === "/v1/api/Invoice" && (pe != null && pe.id)) {
              const ue = a.value.find((Ie) => Ie.method === "get" && Ie.path === "/v1/api/Invoice/{id}");
              if (ue) {
                ee(ue), s.value.id = pe.id;
                try {
                  d.value = await We(le(ue));
                } catch {
                  h.value = l("فاکتور ثبت شد. نمایش سند ممکن نشد. فهرست را باز کنید.", "Invoice saved. Open the list to retry viewing it.");
                }
              }
            } else x.path === "/tickets/reply" ? (ee(a.value.find((ue) => ue.path === "/tickets/find")), s.value.id = J.id, d.value = await We(le(S.value))) : pe || (ee(
              a.value.find((ue) => ue.path === t.home && ue.method === "get") || a.value.find((ue) => ue.method === "get")
            ), d.value = await We(le(S.value)), p.value = l("تغییر ثبت شد.", "Saved."));
        } catch (J) {
          h.value = {
            401: l("دوباره وارد شوید.", "Please sign in again."),
            403: l("اجازه این عملیات را ندارید.", "Access denied."),
            404: l("موردی پیدا نشد.", "Not found."),
            409: l("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
          }[J.status] || J.message || l("درخواست انجام نشد.", "Request failed.");
        } finally {
          c.value = !1;
        }
      }
    }
    function me(x) {
      s.value.pageNumber = $.value + x, ce();
    }
    function ve(x) {
      C(), u.value = $e.value[x._idx];
      const R = Ee.value.find(
        (J) => J.method === "get" && (J.path.endsWith("/{id}") || J.path.endsWith("/find"))
      );
      R && u.value.id && ee(R, u.value);
    }
    const _ = de(
      () => {
        var x, R, J;
        return u.value || ((x = d.value) == null ? void 0 : x.ticket) || ((R = d.value) != null && R.id || (J = d.value) != null && J.code ? d.value : null);
      }
    );
    return (x, R) => {
      var J, pe, ue, Ie, Le, G, W, O;
      return r(), m("details", {
        ref_key: "root",
        ref: w,
        class: "op",
        id: e.anchor,
        onToggle: Ue(ne, ["self"])
      }, [
        f("summary", null, [
          X(v(e.title) + " ", 1),
          Z(A) ? P("", !0) : (r(), m("small", Mm, v(Z(l)("فقط خواندن", "Read only")), 1))
        ]),
        y.value ? (r(), m(D, { key: 0 }, [
          e.module === "identity" ? (r(), ye(Om, {
            key: 0,
            t: Z(l)
          }, null, 8, ["t"])) : P("", !0),
          j(Vl, {
            message: h.value,
            tone: "danger",
            onDismiss: R[0] || (R[0] = (ie) => h.value = "")
          }, null, 8, ["message"]),
          j(Vl, {
            message: p.value,
            tone: "success",
            duration: 5e3,
            onDismiss: R[1] || (R[1] = (ie) => p.value = "")
          }, null, 8, ["message"]),
          e.module === "identity" && S.value === Q.value && !z.value ? (r(), m("div", Rm, [
            f("span", null, v(Z(l)("نشست‌های فعال مالک", "Active owner sessions")) + " · " + v(((J = d.value) == null ? void 0 : J.activeSessions) ?? "–"), 1),
            Z(A) && ((pe = d.value) == null ? void 0 : pe.activeSessions) > 1 ? (r(), m("button", {
              key: 0,
              onClick: R[2] || (R[2] = (ie) => H(a.value.find((Ve) => Ve.path === "/admin/api/sessions/others")))
            }, [
              j(Me, { name: "log-out" }),
              X(v(Z(l)("خروج سایر نشست‌ها", "End other sessions")), 1)
            ])) : P("", !0)
          ])) : P("", !0),
          S.value ? (r(), m(D, { key: 2 }, [
            K.value && !u.value ? (r(), m("div", Nm, [
              j(Xe, null, {
                default: he(() => [
                  f("select", {
                    class: "resource-list",
                    value: i.value,
                    disabled: c.value,
                    "aria-label": Z(l)("نوع فهرست", "List type"),
                    onChange: R[3] || (R[3] = (ie) => B(ie.target.value))
                  }, [
                    (r(!0), m(D, null, fe(re.value, (ie) => (r(), m("option", {
                      key: ie.key,
                      value: ie.key
                    }, v(ie.title), 9, qm))), 128))
                  ], 40, jm)
                ]),
                _: 1
              }),
              te.value && !Y.value.includes(te.value) ? (r(), ye(Ge, {
                key: 0,
                class: "add-action",
                disabled: c.value,
                onClick: R[4] || (R[4] = (ie) => H(te.value))
              }, {
                default: he(() => [
                  j(Me, { name: "plus" }),
                  X(v(te.value.title), 1)
                ]),
                _: 1
              }, 8, ["disabled"])) : P("", !0)
            ])) : P("", !0),
            f("div", Dm, [
              S.value !== Q.value && !K.value || u.value ? (r(), ye(Ge, {
                key: 0,
                class: "return-list",
                disabled: c.value,
                variant: "outline",
                onClick: V
              }, {
                default: he(() => [
                  X(v(Z(l)("بازگشت به فهرست", "Back to list")), 1),
                  j(Me, {
                    name: "rotate-ccw",
                    size: 16
                  })
                ]),
                _: 1
              }, 8, ["disabled"])) : (r(), m(D, { key: 1 }, [
                (r(!0), m(D, null, fe(K.value && S.value !== Q.value ? Y.value.filter((ie) => ie === te.value) : Y.value, (ie) => (r(), ye(Ge, {
                  class: "add-action",
                  key: ie.key,
                  disabled: c.value,
                  onClick: (Ve) => H(ie)
                }, {
                  default: he(() => [
                    j(Me, {
                      name: "plus",
                      size: 16
                    }),
                    X(v(ie.title), 1)
                  ]),
                  _: 2
                }, 1032, ["disabled", "onClick"]))), 128)),
                f("button", {
                  type: "button",
                  class: "link advanced",
                  "aria-expanded": z.value,
                  onClick: R[5] || (R[5] = (ie) => z.value = !z.value)
                }, v(Z(l)("فیلترها و عملیات دیگر", "Filters and more actions")), 9, Lm)
              ], 64))
            ]),
            (r(), ye(Rs(N.value ? Ht : "div"), Qt(N.value ? { modelValue: !0, title: S.value.title } : {}, {
              "onUpdate:modelValue": R[10] || (R[10] = (ie) => {
                ie || V();
              })
            }), {
              default: he(() => {
                var ie;
                return [
                  N.value && h.value ? (r(), ye(Z(cl), {
                    key: 0,
                    tone: "danger"
                  }, {
                    default: he(() => [
                      X(v(h.value), 1)
                    ]),
                    _: 1
                  })) : P("", !0),
                  Ce(f("form", {
                    class: "action-form",
                    "data-method": S.value.method,
                    onSubmit: Ue(ce, ["prevent"])
                  }, [
                    f("div", Bm, [
                      f("strong", null, v(S.value.title), 1),
                      f("span", null, v(S.value.method === "get" ? Z(l)("مشاهده", "Read") : S.value.method === "delete" ? Z(l)("حذف", "Delete") : S.value.method === "post" ? Z(l)("ثبت یا اجرا", "Submit") : Z(l)("ویرایش", "Edit")), 1)
                    ]),
                    Ce(f("label", null, [
                      X(v(Z(l)("عملیات", "Action")), 1),
                      j(Xe, null, {
                        default: he(() => [
                          f("select", {
                            value: i.value,
                            disabled: c.value,
                            onChange: R[6] || (R[6] = (Ve) => ee(a.value.find((Ae) => Ae.key === Ve.target.value)))
                          }, [
                            (r(!0), m(D, null, fe(a.value, (Ve) => (r(), m("option", {
                              key: Ve.key,
                              value: Ve.key
                            }, v(Ve.title), 9, Hm))), 128))
                          ], 40, zm)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [rl, z.value || !N.value && !$e.value && S.value === Q.value]
                    ]),
                    (r(), m("fieldset", {
                      key: i.value,
                      disabled: c.value,
                      class: "op-fields"
                    }, [
                      (r(!0), m(D, null, fe(S.value.params.filter((Ve) => !U.value || !["pageNumber", "pageSize"].includes(Ve.name)), (Ve) => (r(), ye(oa, {
                        key: Ve.name,
                        schema: Ve.schema,
                        doc: n.value,
                        field: Ve.name,
                        modelValue: s.value[Ve.name],
                        "onUpdate:modelValue": (Ae) => s.value[Ve.name] = Ae,
                        required: Ve.required,
                        path: S.value.path,
                        t: Z(l)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                      q.value ? (r(), ye(Df, {
                        key: 0,
                        modelValue: o.value,
                        "onUpdate:modelValue": R[7] || (R[7] = (Ve) => o.value = Ve),
                        t: Z(l)
                      }, null, 8, ["modelValue", "t"])) : P("", !0),
                      (r(!0), m(D, null, fe(q.value ? {} : S.value.schema.properties, (Ve, Ae) => {
                        var He;
                        return Ce((r(), ye(oa, {
                          key: "b" + Ae,
                          schema: Ve,
                          doc: n.value,
                          field: Ae,
                          customer: S.value.schema.properties.customerId ? o.value.customerId || "" : void 0,
                          modelValue: o.value[Ae],
                          "onUpdate:modelValue": (vt) => o.value[Ae] = vt,
                          required: (He = S.value.schema.required) == null ? void 0 : He.includes(Ae),
                          path: S.value.path,
                          t: Z(l)
                        }, null, 8, ["schema", "doc", "field", "customer", "modelValue", "onUpdate:modelValue", "required", "path", "t"])), [
                          [rl, S.value.path !== "/tickets/reply" || !["attachment", "attachments"].includes(Ae)]
                        ]);
                      }), 128)),
                      S.value.schema.type === "array" ? (r(), ye(oa, {
                        key: 1,
                        schema: S.value.schema,
                        doc: n.value,
                        field: "items",
                        modelValue: o.value,
                        "onUpdate:modelValue": R[8] || (R[8] = (Ve) => o.value = Ve),
                        path: S.value.path,
                        t: Z(l)
                      }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : P("", !0),
                      S.value.binary || S.value.path === "/tickets/reply" ? (r(), ye(Ya, {
                        key: 2,
                        modelValue: g.value,
                        "onUpdate:modelValue": R[9] || (R[9] = (Ve) => g.value = Ve),
                        max: S.value.path === "/tickets/reply" ? 5 : 1,
                        limit: S.value.path === "/tickets/reply" ? 8388608 : void 0,
                        label: Z(l)("پیوست خصوصی", "Private attachment"),
                        disabled: c.value
                      }, null, 8, ["modelValue", "max", "limit", "label", "disabled"])) : P("", !0)
                    ], 8, Km)),
                    S.value.method !== "get" ? (r(), m("small", Wm, v(Z(l)(
                      "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                      "Amounts in IRR. Review before submitting."
                    )), 1)) : P("", !0),
                    j(Ge, {
                      disabled: q.value && (!((ie = o.value.items) != null && ie.length) || o.value.items.some((Ve) => Ve.netPrice < 0 || !Ve.itemId) || !Number.isSafeInteger(Math.trunc(o.value.netPrice))),
                      class: "execute",
                      type: "submit",
                      tone: S.value.method === "delete" ? "danger" : "primary",
                      busy: c.value
                    }, {
                      default: he(() => [
                        X(v(c.value ? Z(l)("در حال اجرا…", "Working…") : S.value.title), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled", "tone", "busy"])
                  ], 40, Fm), [
                    [rl, z.value || e.module !== "identity" && (S.value.method !== "get" || !_.value) && (S.value !== Q.value || !$e.value && !c.value)]
                  ])
                ];
              }),
              _: 1
            }, 16)),
            e.module === "ticketing" && S.value === Q.value && $e.value && !z.value ? (r(), ye(Av, {
              key: 1,
              initial: d.value,
              base: se.value,
              t: Z(l),
              write: Z(A)
            }, null, 8, ["initial", "base", "t", "write"])) : $e.value && !u.value ? (r(), m(D, { key: 2 }, [
              U.value && $e.value.length ? (r(), m("small", Jm, v(Z(l)("جست‌وجو، فیلتر و مرتب‌سازی جدول روی همین صفحه انجام می‌شود.", "Table search, filters and sorting apply to this page.")), 1)) : P("", !0),
              ae.value.length ? (r(), ye(Ul, {
                key: i.value + $.value,
                title: e.title,
                columns: ae.value,
                rows: ke.value,
                "row-key": "_idx",
                onOpen: ve,
                views: ["table", "cards"],
                features: { actions: !0, filters: !0, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !U.value, size: !U.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: Z(l)("fa", "en")
              }, {
                actions: he(({ row: ie }) => [
                  F.value ? (r(), ye(kt, {
                    key: 0,
                    icon: "pencil",
                    label: Z(l)("ویرایش", "Edit"),
                    disabled: c.value,
                    onClick: (Ve) => H(F.value, $e.value[ie._idx])
                  }, null, 8, ["label", "disabled", "onClick"])) : P("", !0),
                  j(kt, {
                    icon: "eye",
                    label: Z(l)("جزئیات", "Details"),
                    disabled: c.value,
                    onClick: (Ve) => ve(ie)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : $e.value.length ? (r(), ye(Sa, {
                key: 2,
                value: $e.value,
                t: Z(l)
              }, null, 8, ["value", "t"])) : (r(), ye(Z(Xa), {
                key: 3,
                title: Z(l)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              U.value ? (r(), m("div", Gm, [
                f("div", Xm, [
                  S.value.params.some((ie) => ie.name === "pageSize") ? (r(), m("label", Ym, [
                    X(v(Z(l)("ردیف", "Rows")) + " ", 1),
                    j(Xe, null, {
                      default: he(() => [
                        Ce(f("select", {
                          "onUpdate:modelValue": R[11] || (R[11] = (ie) => s.value.pageSize = ie),
                          disabled: c.value,
                          onChange: R[12] || (R[12] = (ie) => me(1 - $.value))
                        }, [
                          (r(), m(D, null, fe([10, 20, 50, 100], (ie) => f("option", {
                            key: ie,
                            value: ie
                          }, v(ie.toLocaleString(Z(l)("fa", "en"))), 9, Zm)), 64))
                        ], 40, Qm), [
                          [
                            _e,
                            s.value.pageSize,
                            void 0,
                            { number: !0 }
                          ]
                        ])
                      ]),
                      _: 1
                    })
                  ])) : P("", !0),
                  f("span", _m, v(Z(l)("صفحهٔ ", "Page ")) + v($.value.toLocaleString(Z(l)("fa", "en"))), 1),
                  $.value > 1 || L.value ? (r(), ye(Z(tn), {
                    key: 1,
                    "model-value": $.value,
                    locale: Z(l)("fa", "en"),
                    total: Math.max($.value + +!!L.value, Math.ceil((((ue = d.value) == null ? void 0 : ue.totalCount) || 0) / (s.value.pageSize || 20))),
                    "onUpdate:modelValue": R[13] || (R[13] = (ie) => !c.value && me(ie - $.value))
                  }, null, 8, ["model-value", "locale", "total"])) : P("", !0)
                ])
              ])) : P("", !0)
            ], 64)) : P("", !0),
            oe.value.length ? (r(), m("div", eh, [
              (r(!0), m(D, null, fe(oe.value, (ie) => (r(), m("button", {
                class: "link",
                onClick: (Ve) => Ne(ie)
              }, v(ie[4]), 9, th))), 256))
            ])) : P("", !0),
            (Ie = d.value) != null && Ie.token || (Le = d.value) != null && Le.activationKey ? (r(), m("p", lh, v(Z(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : P("", !0),
            e.module === "customer" && ((G = _.value) != null && G.id) && ((W = S.value.resource) != null && W.endsWith("Customer")) && S.value.method === "get" ? (r(), ye(Bv, {
              key: _.value.id,
              customer: _.value,
              write: Z(A),
              t: Z(l),
              onReload: E
            }, null, 8, ["customer", "write", "t"])) : P("", !0),
            _.value && S.value.method === "get" && (["order", "invoice"].includes(e.module) && Array.isArray(_.value.items) || e.module === "payment" && _.value.amount != null) ? (r(), ye(_f, {
              key: 6,
              record: _.value,
              module: e.module,
              t: Z(l)
            }, null, 8, ["record", "module", "t"])) : _.value && ["customer", "referral", "discount"].includes(e.module) ? (r(), ye(ov, {
              key: 7,
              record: _.value,
              types: Be.value,
              module: e.module,
              t: Z(l)
            }, null, 8, ["record", "types", "module", "t"])) : (e.module !== "identity" || z.value) && (u.value != null || !$e.value && d.value != null) ? (r(), ye(Sa, {
              key: 8,
              value: u.value ?? d.value,
              t: Z(l)
            }, null, 8, ["value", "t"])) : P("", !0),
            (O = d.value) != null && O.ticket ? (r(!0), m(D, { key: 9 }, fe(d.value.messages, (ie) => (r(), m(D, null, [
              (r(!0), m(D, null, fe(Z(ho)(ie), (Ve, Ae) => (r(), m("a", {
                key: Ve,
                href: se.value + "/tickets/download?id=" + encodeURIComponent(d.value.ticket.id) + "&file=" + encodeURIComponent(Ve.slice(6)),
                download: ""
              }, v(Z(l)("دریافت پیوست", "Download attachment")) + " · " + v(ie.authorName) + " · " + v(Ae + 1), 9, nh))), 128))
            ], 64))), 256)) : P("", !0),
            _.value ? (r(), m("div", ah, [
              (r(!0), m(D, null, fe(Ee.value, (ie) => (r(), m("button", {
                key: ie.key,
                disabled: c.value,
                onClick: (Ve) => H(ie, _.value)
              }, v(ie.title), 9, ih))), 128))
            ])) : P("", !0)
          ], 64)) : P("", !0)
        ], 64)) : P("", !0)
      ], 40, Am);
    };
  }
};
function ft(e, t, l, n, a) {
  return (i) => () => ge(sh, { module: e, anchor: t, title: i(l, n), home: a, t: i });
}
const oh = ft("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), uh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: oh
}, Symbol.toStringTag, { value: "Module" })), rh = ["id"], dh = { class: "place-actions" }, ch = { key: 1 }, fh = { key: 1 }, Qa = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], l = I([]), n = I([]), a = I(!1), i = I(""), s = I(""), o = I({}), d = I(!1), u = I(!1), c = de(() => l.value.map(Di)), h = de(() => t[e.depth]), p = de(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...h.value.code ? [{ key: h.value.code, label: h.value.caption, width: 140 }] : []]);
    async function y(T, A = "GET", S) {
      const M = await fetch("/v1/api/" + T, { method: A, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: S && JSON.stringify(S) });
      if (!M.ok) throw Error(M.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return A === "GET" ? M.json() : null;
    }
    let g;
    async function k() {
      g == null || g.abort();
      const T = g = new AbortController(), A = e.depth;
      a.value = !0, i.value = "";
      try {
        const [S, M] = await Promise.all([xa(t[A].api, T.signal), A ? xa(t[A - 1].api, T.signal) : []]);
        if (T.signal.aborted) return;
        n.value = S.map((q) => ({ ...q, parent: Di(q.province || q.country || {}).label })), l.value = M;
      } catch {
        T.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        T === g && (a.value = !1);
      }
    }
    function w(T = {}, A = !1) {
      var S, M;
      i.value = s.value = "", o.value = { ...T, parentId: ((S = T.province) == null ? void 0 : S.id) || ((M = T.country) == null ? void 0 : M.id) }, u.value = A, d.value = !0;
    }
    async function b() {
      var N, Q;
      if (a.value) return;
      const { id: T, name: A } = o.value;
      if (!(A != null && A.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: S, code: M } = h.value, q = l.value.find((Y) => Y.id === o.value.parentId);
      if (e.depth && !q && !u.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const z = { name: A.trim(), countryId: e.depth === 1 ? q == null ? void 0 : q.id : (N = q == null ? void 0 : q.country) == null ? void 0 : N.id, provinceId: e.depth === 2 ? q == null ? void 0 : q.id : void 0 };
      M && (z[M] = ((Q = o.value[M]) == null ? void 0 : Q.trim()) || null), a.value = !0;
      try {
        await y(S + (T ? "/" + T : ""), u.value ? "DELETE" : T ? "PUT" : "POST", u.value ? void 0 : z), d.value = !1, s.value = u.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (Y) {
        i.value = Y.message;
        return;
      } finally {
        a.value = !1;
      }
      await k();
    }
    return (T, A) => (r(), m("details", {
      id: e.anchor,
      class: "places",
      onToggle: A[8] || (A[8] = Ue((S) => S.target.open && k(), ["self"]))
    }, [
      f("summary", null, v(h.value.title), 1),
      d.value ? P("", !0) : (r(), ye(Vl, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: A[0] || (A[0] = (S) => i.value = "")
      }, null, 8, ["message"])),
      j(Vl, {
        tone: "success",
        message: s.value,
        duration: 5e3,
        onDismiss: A[1] || (A[1] = (S) => s.value = "")
      }, null, 8, ["message"]),
      (r(), ye(Ul, {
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
        toolbar: he(() => [
          j(Ge, {
            class: "add-action",
            disabled: a.value,
            onClick: A[2] || (A[2] = (S) => w())
          }, {
            default: he(() => [
              X(v(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: he(({ row: S }) => [
          f("div", dh, [
            j(kt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: a.value,
              onClick: (M) => w(S)
            }, null, 8, ["label", "disabled", "onClick"]),
            j(kt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: a.value,
              onClick: (M) => w(S, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      j(Ht, {
        modelValue: d.value,
        "onUpdate:modelValue": [
          A[6] || (A[6] = (S) => d.value = S),
          A[7] || (A[7] = (S) => i.value = "")
        ],
        title: h.value.title
      }, {
        default: he(() => [
          f("form", {
            onSubmit: Ue(b, ["prevent"])
          }, [
            i.value ? (r(), ye(Z(cl), {
              key: 0,
              tone: "danger"
            }, {
              default: he(() => [
                X(v(i.value), 1)
              ]),
              _: 1
            })) : P("", !0),
            u.value ? (r(), m("p", ch, v(o.value.name) + " · " + v(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (r(), m(D, { key: 2 }, [
              j(Je, {
                modelValue: o.value.name,
                "onUpdate:modelValue": A[3] || (A[3] = (S) => o.value.name = S),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (r(), ye(Et, {
                key: 0,
                modelValue: o.value.parentId,
                "onUpdate:modelValue": A[4] || (A[4] = (S) => o.value.parentId = S),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: c.value,
                disabled: !!o.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : P("", !0),
              e.depth && o.value.id ? (r(), m("small", fh, v(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : P("", !0),
              h.value.code ? (r(), ye(Je, {
                key: 2,
                modelValue: o.value[h.value.code],
                "onUpdate:modelValue": A[5] || (A[5] = (S) => o.value[h.value.code] = S),
                name: h.value.code,
                label: h.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : P("", !0)
            ], 64)),
            j(Ge, {
              type: "submit",
              tone: u.value ? "danger" : "primary",
              busy: a.value
            }, {
              default: he(() => [
                X(v(u.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
              ]),
              _: 1
            }, 8, ["tone", "busy"])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 40, rh));
  }
}, vh = (e) => () => ge(Qa, { t: e, depth: 2, anchor: "cities" }), mh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: vh
}, Symbol.toStringTag, { value: "Module" })), hh = ft("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), ph = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: hh
}, Symbol.toStringTag, { value: "Module" }));
async function Yl(e, t) {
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
async function yh(e) {
  const t = await fetch("/admin/api/me", { cache: "no-store" }), l = t.headers.get("X-Admin-Scope");
  if (!t.ok || !l) throw Error();
  const n = l + (e ? "/image" : "/library"), a = await Yl(n);
  return a && Date.now() - a.at > 864e5 ? (await Yl(n, null), { key: n }) : { key: n, pending: a };
}
async function gh(e, t, l) {
  const n = { file: t, params: l, at: Date.now(), id: crypto.randomUUID() };
  return await Yl(e, n), n;
}
async function Fi(e, t, l, n, a = !1) {
  const { file: i, params: s, id: o } = t, d = (h, p = 0, y) => l("?" + new URLSearchParams({ ...s, upload: o, total: String(i.size), part: h, offset: String(p) }), "POST", y);
  if (a) {
    await d("cancel"), await Yl(e, null);
    return;
  }
  let { offset: u } = await En(() => d("status"));
  for (n(u); u < i.size; ) {
    const h = i.slice(u, u + 1048576), p = await En(() => d("append", u, h));
    if (p.offset !== u + h.size) throw Error();
    u = p.offset, n(u);
  }
  const c = await d("finish");
  return await Yl(e, null), c;
}
const bh = { class: "library" }, kh = { class: "media-space" }, wh = ["max", "value", "aria-label"], Ch = {
  key: 0,
  class: "resume-media"
}, $h = ["max", "value", "aria-label"], Sh = ["disabled"], xh = ["disabled"], Vh = ["disabled"], Ih = {
  key: 2,
  class: "file-actions"
}, Ph = ["disabled"], Th = ["disabled"], Uh = ["disabled"], Eh = ["disabled", "aria-pressed"], Oh = ["disabled"], Ah = { key: 0 }, Mh = { key: 1 }, Rh = { value: "" }, Nh = {
  key: 3,
  role: "alert"
}, jh = ["disabled"], qh = ["aria-label"], Dh = ["aria-pressed", "disabled", "onClick"], Lh = { value: "" }, Fh = ["disabled"], Bh = {
  key: 4,
  role: "alert"
}, zh = { role: "status" }, Hh = { class: "media-cards" }, Kh = ["aria-pressed", "onClick"], Wh = { key: 0 }, Jh = ["src", "alt"], Gh = { key: 2 }, Xh = { key: 5 }, Yh = {
  key: 6,
  class: "pair"
}, Qh = ["disabled"], Zh = ["disabled"], _h = ["src", "alt"], ep = ["href"], tp = {
  key: 1,
  role: "alert"
}, lp = ["disabled"], np = ["disabled"], yo = /* @__PURE__ */ Tl({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, n = I([]), a = I([]), i = I(0), s = I(0), o = I(0), d = I(0), u = I(""), c = I(""), h = I(!1), p = I(!1), y = I(""), g = I(""), k = I(!1), w = I(), b = I(), T = I(""), A = I(!!e.picker), S = (ke) => "/media/library/" + ke;
    function M(ke) {
      return Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        ke >= 1073741824 ? ke / 1073741824 : ke >= 1048576 ? ke / 1048576 : ke / 1024
      ) + (ke >= 1073741824 ? " GiB" : ke >= 1048576 ? " MiB" : " KiB");
    }
    async function q(ke, ae = "GET", se) {
      const Ee = await fetch("/api/v1/media" + ke, {
        method: ae,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": se instanceof Blob ? "application/octet-stream" : "application/json"
        },
        body: se,
        cache: "no-store"
      });
      if (!Ee.ok) throw Ee.status;
      if (Ee.status !== 204) return Ee.json();
    }
    async function z(ke) {
      if (!p.value) {
        p.value = !0, y.value = "", g.value = "";
        try {
          await ke();
        } catch (ae) {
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
          y.value = se[Number(ae)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          p.value = !1;
        }
      }
    }
    const N = I([]), Q = I(!1), Y = I(""), re = I(""), K = I(!1), F = de(() => Array.from(new Set(a.value.flatMap((ke) => ke.split("/").map((ae, se, Ee) => Ee.slice(0, se + 1).join("/")))))), te = de(() => F.value.filter((ke) => ke.split("/").slice(0, -1).join("/") === c.value)), B = de(() => c.value ? c.value.split("/").map((ke, ae, se) => se.slice(0, ae + 1).join("/")) : []);
    function H(ke) {
      c.value = T.value = ke, u.value = "", h.value = !1, z(() => V());
    }
    function be(ke) {
      if (e.picker) return l("pick", ke.id);
      if (!Q.value) return $e(ke);
      N.value = N.value.includes(ke) ? N.value.filter((ae) => ae !== ke) : [...N.value, ke];
    }
    function C(ke) {
      y.value = "", Y.value = ke, re.value = ke === "rename" ? c.value : ke === "create" && c.value ? c.value + "/" : "", K.value = !0;
    }
    function E() {
      z(async () => {
        const ke = Y.value === "move";
        await q("?organize=1", "POST", JSON.stringify({
          action: Y.value,
          source: ke || Y.value === "create" ? "" : c.value,
          destination: re.value.trim(),
          files: ke ? N.value.map(({ id: ae, revision: se }) => ({ id: ae, revision: se })) : []
        })), c.value = T.value = Y.value === "remove" ? B.value.at(-2) || "" : re.value.trim(), K.value = Q.value = !1, u.value = "", h.value = !1, await V(), g.value = e.t("تغییرات ذخیره شد.", "Changes saved.");
      });
    }
    async function V(ke = 0) {
      const ae = await q(
        "?" + new URLSearchParams({
          q: u.value,
          folder: c.value,
          unused: h.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(ke)
        })
      );
      N.value = [], n.value = ae.files, a.value = ae.folders, i.value = ae.used, s.value = ae.quota, o.value = ae.total, d.value = ke;
    }
    const oe = I(), we = I(0);
    let Ne = "";
    Ct(() => z(async () => {
      await V();
      try {
        const ke = await yh(e.picker);
        Ne = ke.key, oe.value = ke.pending;
      } catch {
        Ne = "";
      }
    }));
    function Ye() {
      z(async () => {
        await Fi(Ne, oe.value, q, () => {
        }, !0), oe.value = void 0, b.value = void 0;
      });
    }
    function Fe() {
      var ae;
      const ke = ((ae = oe.value) == null ? void 0 : ae.file) || b.value;
      ke && z(async () => {
        var $;
        const se = (($ = oe.value) == null ? void 0 : $.params) || { name: ke.name, imageOnly: String(!!e.picker), public: String(A.value), folder: T.value };
        if (!oe.value && Ne && ke.size > 0 && ke.size <= 67108864 && crypto.randomUUID)
          try {
            oe.value = await gh(Ne, ke, se);
          } catch {
            Ne = "";
          }
        const Ee = oe.value ? await Fi(Ne, oe.value, q, (U) => we.value = U) : await En(() => q("?" + new URLSearchParams(se), "POST", ke));
        oe.value = void 0, T.value = se.folder, u.value = "", c.value = T.value, h.value = !1, b.value = void 0, await V(), g.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + Ee.name, e.picker && Ee.thumbnail && l("pick", Ee.id);
      });
    }
    function $e(ke) {
      y.value = "", w.value = { ...ke }, k.value = !0;
    }
    async function Be(ke = !1) {
      const ae = w.value;
      ke && !await At(e.t("فایل حذف شود؟ ", "Delete file? ") + ae.name) || z(async () => {
        await q(
          "/" + ae.id,
          ke ? "DELETE" : "PUT",
          JSON.stringify({
            name: ae.name,
            folder: ae.folder,
            public: ae.public,
            alt: ae.alt,
            revision: ae.revision
          })
        ), k.value = !1, await V(), g.value = e.t("انجام شد.", "Done.");
      });
    }
    return (ke, ae) => (r(), m("div", bh, [
      f("div", kh, [
        f("strong", null, v(e.t("فضای مصرف‌شده", "Storage used")), 1),
        f("span", null, v((s.value ? i.value / s.value : 0).toLocaleString(e.t("fa", "en"), { style: "percent", maximumFractionDigits: 3 })), 1),
        f("bdi", null, v(M(i.value)) + " / " + v(M(s.value)), 1),
        f("progress", {
          class: Qe({ occupied: i.value > 0 }),
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 10, wh)
      ]),
      oe.value ? (r(), m("div", Ch, [
        f("bdi", null, v(oe.value.file.name), 1),
        f("span", null, v(oe.value.params.folder || e.t("ریشه", "Root")) + " · " + v(oe.value.params.public === "true" ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")), 1),
        f("progress", {
          max: oe.value.file.size,
          value: we.value,
          "aria-label": e.t("بارگذاری", "Upload")
        }, null, 8, $h),
        f("button", {
          disabled: p.value,
          onClick: Fe
        }, v(e.t("ادامهٔ بارگذاری", "Resume upload")), 9, Sh),
        f("button", {
          disabled: p.value,
          onClick: Ye
        }, v(e.t("لغو", "Cancel")), 9, xh)
      ])) : (r(), m("form", {
        key: 1,
        class: "media-tools",
        onSubmit: Ue(Fe, ["prevent"])
      }, [
        j(Ya, {
          modelValue: b.value,
          "onUpdate:modelValue": ae[0] || (ae[0] = (se) => b.value = se),
          disabled: p.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        j(Je, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: T.value,
          "onUpdate:modelValue": ae[1] || (ae[1] = (se) => T.value = se),
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? P("", !0) : (r(), ye(_t, {
          key: 0,
          kind: "switch",
          modelValue: A.value,
          "onUpdate:modelValue": ae[2] || (ae[2] = (se) => A.value = se)
        }, {
          default: he(() => [
            X(v(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        f("button", {
          class: "add-action",
          disabled: p.value || !b.value
        }, v(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, Vh)
      ], 32)),
      f("small", null, v(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      e.picker ? P("", !0) : (r(), m("div", Ih, [
        f("button", {
          class: "add-action",
          disabled: p.value,
          onClick: ae[3] || (ae[3] = (se) => C("create"))
        }, v(e.t("پوشهٔ جدید", "New folder")), 9, Ph),
        c.value ? (r(), m("button", {
          key: 0,
          disabled: p.value,
          onClick: ae[4] || (ae[4] = (se) => C("rename"))
        }, v(e.t("تغییر مسیر پوشه", "Rename folder")), 9, Th)) : P("", !0),
        c.value && !te.value.length && !o.value ? (r(), m("button", {
          key: 1,
          disabled: p.value,
          onClick: ae[5] || (ae[5] = (se) => C("remove"))
        }, v(e.t("حذف پوشهٔ خالی", "Remove empty folder")), 9, Uh)) : P("", !0),
        f("button", {
          disabled: p.value,
          "aria-pressed": Q.value,
          onClick: ae[6] || (ae[6] = (se) => {
            Q.value = !Q.value, N.value = [];
          })
        }, v(Q.value ? e.t("لغو انتخاب", "Cancel") : e.t("انتخاب چند فایل", "Select files")), 9, Eh),
        N.value.length ? (r(), m("button", {
          key: 2,
          disabled: p.value,
          onClick: ae[7] || (ae[7] = (se) => C("move"))
        }, v(e.t("انتقال", "Move")) + " · " + v(N.value.length.toLocaleString(e.t("fa", "en"))), 9, Oh)) : P("", !0)
      ])),
      j(Ht, {
        modelValue: K.value,
        "onUpdate:modelValue": ae[10] || (ae[10] = (se) => K.value = se),
        title: e.t("مدیریت پوشه‌ها", "Manage folders")
      }, {
        default: he(() => [
          f("form", {
            class: "staff-card-form",
            onSubmit: Ue(E, ["prevent"])
          }, [
            Y.value === "remove" ? (r(), m("p", Ah, [
              X(v(e.t("پوشهٔ خالی حذف شود؟", "Delete empty folder?")) + " ", 1),
              f("bdi", null, v(c.value), 1)
            ])) : Y.value === "move" ? (r(), m("label", Mh, [
              X(v(e.t("مقصد", "Destination")), 1),
              j(Xe, null, {
                default: he(() => [
                  Ce(f("select", {
                    "onUpdate:modelValue": ae[8] || (ae[8] = (se) => re.value = se)
                  }, [
                    f("option", Rh, v(e.t("ریشه", "Root")), 1),
                    (r(!0), m(D, null, fe(F.value, (se) => (r(), m("option", { key: se }, v(se), 1))), 128))
                  ], 512), [
                    [_e, re.value]
                  ])
                ]),
                _: 1
              })
            ])) : (r(), ye(Je, {
              key: 2,
              modelValue: re.value,
              "onUpdate:modelValue": ae[9] || (ae[9] = (se) => re.value = se),
              label: e.t("مسیر جدید پوشه", "New folder path"),
              required: "",
              maxlength: "180"
            }, null, 8, ["modelValue", "label"])),
            y.value ? (r(), m("p", Nh, v(y.value), 1)) : P("", !0),
            f("button", { disabled: p.value }, v(Y.value === "remove" ? e.t("حذف", "Delete") : e.t("ذخیره", "Save")), 9, jh)
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"]),
      a.value.length ? (r(), m("nav", {
        key: 3,
        class: "folder-strip",
        "aria-label": e.t("پوشه‌ها", "Folders")
      }, [
        (r(!0), m(D, null, fe(["", ...B.value, ...te.value], (se) => (r(), m("button", {
          type: "button",
          "aria-pressed": c.value === se,
          disabled: p.value,
          onClick: (Ee) => H(se)
        }, [
          j(Me, {
            name: "folder-open",
            size: 17
          }),
          X(v(se.split("/").pop() || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, Dh))), 256))
      ], 8, qh)) : P("", !0),
      f("form", {
        class: "media-tools media-search",
        onSubmit: ae[15] || (ae[15] = Ue((se) => z(() => V()), ["prevent"]))
      }, [
        j(Je, {
          modelValue: u.value,
          "onUpdate:modelValue": ae[11] || (ae[11] = (se) => u.value = se),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        f("label", null, [
          X(v(e.t("پوشه", "Folder")), 1),
          j(Xe, null, {
            default: he(() => [
              Ce(f("select", {
                "onUpdate:modelValue": ae[12] || (ae[12] = (se) => c.value = se),
                onChange: ae[13] || (ae[13] = (se) => H(c.value))
              }, [
                f("option", Lh, v(e.t("همه", "All")), 1),
                (r(!0), m(D, null, fe(F.value, (se) => (r(), m("option", { key: se }, v(se), 1))), 128))
              ], 544), [
                [_e, c.value]
              ])
            ]),
            _: 1
          })
        ]),
        j(_t, {
          modelValue: h.value,
          "onUpdate:modelValue": ae[14] || (ae[14] = (se) => h.value = se)
        }, {
          default: he(() => [
            X(v(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        f("button", { disabled: p.value }, v(e.t("جست‌وجو در رسانه", "Find media")), 9, Fh)
      ], 32),
      y.value && !k.value && !K.value ? (r(), m("p", Bh, v(y.value), 1)) : P("", !0),
      f("p", zh, v(p.value ? e.t("در حال پردازش…", "Working…") : g.value), 1),
      f("div", Hh, [
        (r(!0), m(D, null, fe(n.value, (se) => (r(), m("button", {
          key: se.id,
          type: "button",
          class: "asset",
          "aria-pressed": Q.value ? N.value.includes(se) : void 0,
          onClick: (Ee) => be(se)
        }, [
          Q.value ? (r(), m("span", Wh, v(N.value.includes(se) ? e.t("✓ انتخاب شد", "✓ Selected") : e.t("انتخاب", "Select")), 1)) : P("", !0),
          se.thumbnail ? (r(), m("img", {
            key: 1,
            src: S(se.id) + "?thumb=1",
            alt: se.alt,
            loading: "lazy"
          }, null, 8, Jh)) : (r(), m("bdi", Gh, v(se.mime), 1)),
          ae[25] || (ae[25] = X()),
          f("bdi", null, v(se.name), 1),
          f("small", null, v(se.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + v(M(se.size + se.thumbnail)) + " · " + v(se.references) + " " + v(e.t("ارجاع", "links")), 1)
        ], 8, Kh))), 128))
      ]),
      !o.value && !p.value ? (r(), m("p", Xh, v(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : P("", !0),
      o.value > 30 ? (r(), m("div", Yh, [
        f("button", {
          type: "button",
          disabled: !d.value,
          onClick: ae[16] || (ae[16] = (se) => z(() => V(d.value - 30)))
        }, v(e.t("قبلی", "Previous")), 9, Qh),
        f("button", {
          type: "button",
          disabled: d.value + 30 >= o.value,
          onClick: ae[17] || (ae[17] = (se) => z(() => V(d.value + 30)))
        }, v(e.t("بعدی", "Next")), 9, Zh)
      ])) : P("", !0),
      j(Ht, {
        modelValue: k.value,
        "onUpdate:modelValue": ae[24] || (ae[24] = (se) => k.value = se),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: he(() => [
          w.value ? (r(), m("form", {
            key: 0,
            onSubmit: ae[23] || (ae[23] = Ue((se) => Be(), ["prevent"]))
          }, [
            f("bdi", null, v(w.value.id), 1),
            w.value.thumbnail ? (r(), m("img", {
              key: 0,
              src: S(w.value.id) + "?thumb=1",
              alt: w.value.alt
            }, null, 8, _h)) : P("", !0),
            j(Je, {
              required: "",
              modelValue: w.value.name,
              "onUpdate:modelValue": ae[18] || (ae[18] = (se) => w.value.name = se),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            j(Je, {
              modelValue: w.value.folder,
              "onUpdate:modelValue": ae[19] || (ae[19] = (se) => w.value.folder = se),
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            j(Je, {
              modelValue: w.value.alt,
              "onUpdate:modelValue": ae[20] || (ae[20] = (se) => w.value.alt = se),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            j(_t, {
              modelValue: w.value.public,
              "onUpdate:modelValue": ae[21] || (ae[21] = (se) => w.value.public = se),
              disabled: !!w.value.references
            }, {
              default: he(() => [
                X(v(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            f("a", {
              href: S(w.value.id) + "?download=1"
            }, v(e.t("دریافت فایل", "Download")), 9, ep),
            y.value ? (r(), m("p", tp, v(y.value), 1)) : P("", !0),
            f("button", { disabled: p.value }, v(e.t("ذخیرهٔ فایل", "Save file")), 9, lp),
            f("button", {
              class: "link",
              type: "button",
              disabled: p.value || !!w.value.references,
              onClick: ae[22] || (ae[22] = (se) => Be(!0))
            }, v(e.t("حذف فایل", "Delete file")), 9, np)
          ], 32)) : P("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), On = /* @__PURE__ */ Tl({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = I(!1), n = t, a = document.body.dataset.media !== "false";
    return (i, s) => a ? (r(), m(D, { key: 0 }, [
      f("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => l.value = !0)
      }, v(e.label), 1),
      (r(), ye(vu, { to: "body" }, [
        j(Ht, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: he(() => [
            l.value ? (r(), ye(yo, {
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
}), ap = ["id"], ip = ["aria-pressed", "onClick"], sp = { class: "pub-grid" }, op = ["placeholder", "aria-label"], up = { class: "pub-line" }, rp = { key: 0 }, dp = ["onClick", "aria-pressed"], cp = ["title"], fp = {
  key: 0,
  "aria-hidden": "true"
}, vp = ["value"], mp = { key: 0 }, hp = { key: 0 }, pp = { class: "pub-line" }, yp = ["aria-label"], gp = {
  key: 0,
  class: "pub-check"
}, bp = ["onUpdate:modelValue"], kp = ["value"], wp = { class: "pub-line" }, Cp = ["src"], $p = ["onClick"], Sp = { key: 6 }, xp = { class: "pub-line" }, Vp = ["onUpdate:modelValue", "aria-label"], Ip = { class: "pub-check" }, Pp = ["disabled"], Tp = ["href"], Up = ["disabled"], Ep = {
  role: "status",
  "aria-live": "polite"
}, go = /* @__PURE__ */ Tl({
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
    }, i = I([]), s = I([]), o = I([]), d = I([]), u = I({}), c = I("page"), h = I("header"), p = I(!1), y = I(""), g = I(""), k = I(""), w = I(""), b = I({}), T = I({}), A = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function S(C) {
      const E = C ? { ...i.value.find((V) => V.id === C.id) || C } : t ? {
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
      u.value = {
        title: "",
        parent: "",
        position: 0,
        image: "",
        published: !1,
        ...E
      }, w.value = (E.tags || []).join("، ");
      for (const V of Object.keys(A)) {
        const oe = E[V] ? new Date(E[V]) : null, we = oe ? new Date(oe.getTime() - oe.getTimezoneOffset() * 6e4).toISOString() : "";
        b.value[V] = we.slice(0, 10), T.value[V] = we.slice(11, 16) || "00:00";
      }
    }
    S();
    async function M(C, E = "GET", V) {
      const oe = await fetch(C, {
        method: E,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: V ? JSON.stringify(V) : void 0
      });
      if (!oe.ok)
        throw new Error(
          oe.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : oe.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return oe.status === 204 ? null : oe.json();
    }
    async function q(C) {
      if (!p.value) {
        p.value = !0, y.value = "";
        try {
          await C();
        } catch (E) {
          y.value = E.message;
        } finally {
          p.value = !1;
        }
      }
    }
    async function z() {
      const [C, E, V] = await Promise.all([
        M(l),
        M("/api/v1/catalog/taxonomy"),
        t ? M("/api/v1/content") : null
      ]);
      i.value = C, o.value = E.terms, s.value = V || C, await N();
    }
    async function N() {
      const C = await M(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(k.value)
      ), E = d.value.filter(
        (V) => {
          var oe;
          return u.value.target === V.id || ((oe = u.value.products) == null ? void 0 : oe.includes(V.id));
        }
      );
      d.value = [
        ...new Map([...E, ...C].map((V) => [V.id, V])).values()
      ];
    }
    function Q(C) {
      t ? h.value = C : c.value = C, g.value = "", y.value = "", S();
    }
    const Y = de(
      () => i.value.filter(
        (C) => t ? C.location === h.value : C.kind === c.value
      )
    );
    function re(C, E) {
      const V = [C.title || C.name];
      let oe = C.parent;
      for (; oe && V.length < 10; ) {
        const we = E.find((Ne) => Ne.id === oe);
        if (!we) break;
        V.unshift(we.title || we.name), oe = we.parent;
      }
      return V.join(" / ");
    }
    const K = de(() => {
      const C = t ? Y.value : i.value.filter((Ye) => Ye.kind === "category"), E = /* @__PURE__ */ new Map(), V = new Set(C.map((Ye) => Ye.id));
      for (const Ye of C) {
        const Fe = V.has(Ye.parent) ? Ye.parent : "";
        E.has(Fe) || E.set(Fe, []), E.get(Fe).push(Ye);
      }
      const oe = [], we = /* @__PURE__ */ new Set();
      function Ne(Ye, Fe, $e) {
        for (const Be of (E.get(Ye) || []).sort((ke, ae) => ke.position - ae.position || ke.title.localeCompare(ae.title, "fa"))) {
          if (we.has(Be.id)) continue;
          we.add(Be.id);
          const ke = $e || Be.id === u.value.id;
          oe.push({ ...Be, depth: Fe, omit: ke, label: re(Be, C), branch: E.has(Be.id) }), Ne(Be.id, Fe + 1, ke);
        }
      }
      return Ne("", 0, !1), oe;
    }), F = de(() => K.value.filter((C) => !C.omit)), te = de(() => (t || c.value === "category" ? K.value : Y.value.map((E) => ({ ...E, label: re(E, i.value), depth: 0 }))).filter((E) => pt(E.label).includes(pt(g.value))));
    function B(C) {
      const E = C === "product" ? d.value : C === "brand" || C === "category" ? o.value.filter((oe) => oe.kind === C) : s.value.filter(
        (oe) => oe.kind === (C === "topic" ? "category" : C)
      ), V = E.map((oe) => ({ value: oe.id, label: re(oe, E) }));
      if (C === "product")
        for (const oe of t ? [u.value.target] : u.value.products || [])
          oe && !V.some((we) => we.value === oe) && V.push({
            value: oe,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + oe.slice(0, 8)
          });
      return V;
    }
    async function H(C = !1) {
      if (!C && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        y.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const E = { ...u.value };
      delete E.label, !(C && !await At(e.t("این مورد حذف شود؟", "Delete this entry?"))) && q(async () => {
        if (!t) {
          E.tags = w.value.split(/[,،]/).map((V) => V.trim()).filter(Boolean);
          for (const V of Object.keys(A))
            E[V] = b.value[V] ? (/* @__PURE__ */ new Date(
              b.value[V] + "T" + (T.value[V] || "00:00")
            )).toISOString() : null;
        }
        await M(
          l + (E.id ? "/" + E.id : ""),
          C ? "DELETE" : E.id ? "PUT" : "POST",
          C ? { revision: E.revision } : E
        ), S(), await z(), y.value = C ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function be(C) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[C.kind] + "/" + encodeURIComponent(C.slug);
    }
    return (C, E) => (r(), m("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: E[25] || (E[25] = Ue((V) => V.target.open && q(z), ["self"]))
    }, [
      f("summary", null, v(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      f("nav", null, [
        (r(!0), m(D, null, fe(t ? a : n, (V, oe) => (r(), m("button", {
          "aria-pressed": oe === (t ? h.value : c.value),
          onClick: (we) => Q(String(oe))
        }, v(V), 9, ip))), 256))
      ]),
      f("div", sp, [
        f("div", null, [
          Ce(f("input", {
            type: "search",
            "onUpdate:modelValue": E[0] || (E[0] = (V) => g.value = V),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, op), [
            [Oe, g.value]
          ]),
          f("div", up, [
            f("button", {
              class: "link",
              onClick: E[1] || (E[1] = (V) => S())
            }, v(e.t("＋ مورد جدید", "New entry")), 1),
            f("button", {
              class: "link",
              onClick: E[2] || (E[2] = (V) => q(z))
            }, v(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !te.value.length && !p.value ? (r(), m("p", rp, v(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : P("", !0),
          f("ul", null, [
            (r(!0), m(D, null, fe(te.value, (V) => (r(), m("li", {
              key: V.id,
              class: Qe({ child: V.depth }),
              style: Yt({ paddingInlineStart: Math.min(V.depth, 5) * 14 + "px" })
            }, [
              f("button", {
                type: "button",
                class: "link",
                onClick: (oe) => S(V),
                "aria-pressed": u.value.id === V.id
              }, [
                f("bdi", {
                  title: V.label
                }, [
                  V.depth ? (r(), m("span", fp, "↳ ")) : P("", !0),
                  X(v(V.depth && !g.value ? V.title : V.label), 1)
                ], 8, cp),
                f("small", null, v(V.published ? V.start && Date.parse(V.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : V.end && Date.parse(V.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, dp)
            ], 6))), 128))
          ])
        ]),
        (r(), m("form", {
          onSubmit: E[24] || (E[24] = Ue((V) => H(), ["prevent"])),
          key: u.value.id || c.value + h.value
        }, [
          f("label", null, [
            X(v(e.t("عنوان", "Title")), 1),
            Ce(f("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": E[3] || (E[3] = (V) => u.value.title = V),
              dir: "auto"
            }, null, 512), [
              [Oe, u.value.title]
            ])
          ]),
          t ? (r(), m(D, { key: 0 }, [
            f("label", null, [
              X(v(e.t("نوع مقصد", "Destination type")), 1),
              j(Xe, null, {
                default: he(() => [
                  Ce(f("select", {
                    name: "destination",
                    "onUpdate:modelValue": E[4] || (E[4] = (V) => u.value.kind = V),
                    onChange: E[5] || (E[5] = (V) => {
                      u.value.target = "", u.value.auto = !1;
                    })
                  }, [
                    (r(), m(D, null, fe(n, (V, oe) => f("option", { value: oe }, v(V), 9, vp)), 64))
                  ], 544), [
                    [_e, u.value.kind]
                  ])
                ]),
                _: 1
              })
            ]),
            u.value.kind === "link" ? (r(), m("label", mp, [
              X(v(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              Ce(f("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": E[6] || (E[6] = (V) => u.value.target = V),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [Oe, u.value.target]
              ])
            ])) : P("", !0)
          ], 64)) : (r(), m(D, { key: 1 }, [
            f("label", null, [
              X(v(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              Ce(f("input", {
                name: "slug",
                "onUpdate:modelValue": E[7] || (E[7] = (V) => u.value.slug = V),
                dir: "auto"
              }, null, 512), [
                [Oe, u.value.slug]
              ])
            ]),
            c.value === "banner" ? (r(), m("label", hp, [
              X(v(e.t("پیوند بنر", "Banner URL")), 1),
              Ce(f("input", {
                dir: "ltr",
                "onUpdate:modelValue": E[8] || (E[8] = (V) => u.value.link = V)
              }, null, 512), [
                [Oe, u.value.link]
              ])
            ])) : (r(), m(D, { key: 1 }, [
              f("label", null, [
                X(v(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                Ce(f("textarea", {
                  "onUpdate:modelValue": E[9] || (E[9] = (V) => u.value.summary = V),
                  rows: "2"
                }, null, 512), [
                  [Oe, u.value.summary]
                ])
              ]),
              f("label", null, [
                X(v(e.t("متن", "Body")), 1),
                Ce(f("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": E[10] || (E[10] = (V) => u.value.body = V),
                  rows: "6"
                }, null, 512), [
                  [Oe, u.value.body]
                ])
              ])
            ], 64)),
            c.value === "article" ? (r(), m(D, { key: 2 }, [
              f("label", null, [
                X(v(e.t("نویسنده", "Author")), 1),
                Ce(f("input", {
                  "onUpdate:modelValue": E[11] || (E[11] = (V) => u.value.author = V)
                }, null, 512), [
                  [Oe, u.value.author]
                ])
              ]),
              f("label", null, [
                X(v(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                Ce(f("input", {
                  "onUpdate:modelValue": E[12] || (E[12] = (V) => w.value = V)
                }, null, 512), [
                  [Oe, w.value]
                ])
              ])
            ], 64)) : P("", !0)
          ], 64)),
          t || c.value === "category" || c.value === "article" ? (r(), ye(Et, {
            key: 2,
            searchable: "",
            modelValue: u.value.parent,
            "onUpdate:modelValue": E[13] || (E[13] = (V) => u.value.parent = V),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...F.value.map((V) => ({ label: V.label, value: V.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : P("", !0),
          (t ? u.value.kind === "product" : ["collection", "article", "page"].includes(c.value)) ? (r(), m(D, { key: 3 }, [
            f("div", pp, [
              Ce(f("input", {
                "onUpdate:modelValue": E[14] || (E[14] = (V) => k.value = V),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: E[15] || (E[15] = zt(Ue((V) => q(N), ["prevent"]), ["enter"]))
              }, null, 40, yp), [
                [Oe, k.value]
              ]),
              f("button", {
                type: "button",
                class: "link",
                onClick: E[16] || (E[16] = (V) => q(N))
              }, v(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? P("", !0) : (r(), ye(Et, {
              key: 0,
              modelValue: u.value.products,
              "onUpdate:modelValue": E[17] || (E[17] = (V) => u.value.products = V),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: B("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : P("", !0),
          t && !["group", "link"].includes(u.value.kind) ? (r(), m(D, { key: 4 }, [
            j(Et, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: u.value.target,
              "onUpdate:modelValue": E[18] || (E[18] = (V) => u.value.target = V),
              options: B(u.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(u.value.kind) ? (r(), m("label", gp, [
              Ce(f("input", {
                type: "checkbox",
                "onUpdate:modelValue": E[19] || (E[19] = (V) => u.value.auto = V)
              }, null, 512), [
                [Pn, u.value.auto]
              ]),
              X(v(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : P("", !0)
          ], 64)) : P("", !0),
          !t && c.value === "collection" ? (r(), m(D, { key: 5 }, [
            (r(), m(D, null, fe(["category", "brand"], (V) => f("label", null, [
              X(v(V === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              j(Xe, null, {
                default: he(() => [
                  Ce(f("select", {
                    "onUpdate:modelValue": (oe) => u.value[V] = oe
                  }, [
                    E[26] || (E[26] = f("option", { value: "" }, "—", -1)),
                    (r(!0), m(D, null, fe(B(V), (oe) => (r(), m("option", {
                      value: oe.value
                    }, v(oe.label), 9, kp))), 256))
                  ], 8, bp), [
                    [_e, u.value[V]]
                  ])
                ]),
                _: 2
              }, 1024)
            ])), 64)),
            f("label", null, [
              X(v(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              Ce(f("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": E[20] || (E[20] = (V) => u.value.maxPrice = V)
              }, null, 512), [
                [
                  Oe,
                  u.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : P("", !0),
          (r(!0), m(D, null, fe(t ? ["image", "icon"] : c.value === "banner" ? ["image", "mobile"] : ["image"], (V) => (r(), m("div", wp, [
            u.value[V] ? (r(), m("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + u.value[V] + "?thumb=1",
              alt: ""
            }, null, 8, Cp)) : P("", !0),
            j(On, {
              t: e.t,
              label: V === "icon" ? e.t("انتخاب آیکون", "Pick icon") : V === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (oe) => u.value[V] = oe
            }, null, 8, ["t", "label", "onPick"]),
            u.value[V] ? (r(), m("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (oe) => u.value[V] = ""
            }, v(e.t("برداشتن", "Remove")), 9, $p)) : P("", !0)
          ]))), 256)),
          f("label", null, [
            X(v(e.t("ترتیب", "Position")), 1),
            Ce(f("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": E[21] || (E[21] = (V) => u.value.position = V),
              required: ""
            }, null, 512), [
              [
                Oe,
                u.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? P("", !0) : (r(), m("details", Sp, [
            f("summary", null, v(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (r(), m(D, null, fe(A, (V, oe) => f("div", xp, [
              j(Un, {
                modelValue: b.value[oe],
                "onUpdate:modelValue": (we) => b.value[oe] = we,
                label: V,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              Ce(f("input", {
                type: "time",
                "onUpdate:modelValue": (we) => T.value[oe] = we,
                "aria-label": V
              }, null, 8, Vp), [
                [Oe, T.value[oe]]
              ])
            ])), 64))
          ])),
          f("label", Ip, [
            Ce(f("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": E[22] || (E[22] = (V) => u.value.published = V)
            }, null, 512), [
              [Pn, u.value.published]
            ]),
            X(v(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          f("button", { disabled: p.value }, v(e.t("ذخیره تغییرها", "Save entry")), 9, Pp),
          !t && u.value.id && u.value.published && c.value !== "banner" ? (r(), m("a", {
            key: 7,
            href: be(u.value),
            target: "_blank",
            rel: "noopener"
          }, v(e.t("مشاهده در فروشگاه", "Open storefront")), 9, Tp)) : P("", !0),
          u.value.id ? (r(), m("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: p.value,
            onClick: E[23] || (E[23] = (V) => H(!0))
          }, v(e.t("حذف مورد", "Delete entry")), 9, Up)) : P("", !0),
          f("p", Ep, v(p.value ? e.t("در حال دریافت…", "Loading…") : y.value), 1)
        ], 32))
      ])
    ], 40, ap));
  }
}), Op = (e) => () => ge(go, { t: e, module: "content" }), Ap = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Op
}, Symbol.toStringTag, { value: "Module" })), Mp = ft("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), Rp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Mp
}, Symbol.toStringTag, { value: "Module" })), Np = ft("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), jp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Np
}, Symbol.toStringTag, { value: "Module" })), qp = ft("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), Dp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: qp
}, Symbol.toStringTag, { value: "Module" })), Lp = ft("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), Fp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Lp
}, Symbol.toStringTag, { value: "Module" })), Bp = (e) => {
  const t = I(!1);
  return () => ge("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ge("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? ge(yo, { t: e }) : null
  ]);
}, zp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Bp
}, Symbol.toStringTag, { value: "Module" })), Hp = ft("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), Kp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Hp
}, Symbol.toStringTag, { value: "Module" })), Wp = (e) => () => ge(Qa, { t: e, depth: 0, anchor: "locations" }), Jp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Wp
}, Symbol.toStringTag, { value: "Module" })), Gp = ft("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), Xp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Gp
}, Symbol.toStringTag, { value: "Module" })), Yp = (e) => () => ge(go, { t: e, module: "navigation" }), Qp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Yp
}, Symbol.toStringTag, { value: "Module" })), Zp = ft("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), _p = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Zp
}, Symbol.toStringTag, { value: "Module" })), ey = ft("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), ty = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ey
}, Symbol.toStringTag, { value: "Module" })), ly = ft("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), ny = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ly
}, Symbol.toStringTag, { value: "Module" })), ay = { class: "place-actions" }, iy = {
  __name: "ProductGrid",
  props: ["rows", "t"],
  emits: ["edit", "remove"],
  setup(e) {
    var y, g;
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
    ], o = new Set((g = (y = document.querySelector("#app")) == null ? void 0 : y.dataset.pages) == null ? void 0 : g.split(/\s+/)), d = I({}), u = I({});
    o.has("popular") && s.splice(4, 0, { key: "likes", label: t.t("علاقه‌مندی", "Saved"), width: 105 });
    function c(k, w) {
      location.hash = w + "?item=" + encodeURIComponent(k.id);
    }
    async function h(k) {
      var T, A;
      const w = k.filter((S) => !(S.id in d.value)).map((S) => S.id);
      if (o.has("popular") && w.length) {
        for (const S of w) d.value[S] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams(w.map((S) => ["item", S]))).then((S) => S.ok ? S.json() : null).then((S) => {
          if (S != null && S.counts) for (const M of w) d.value[M] = S.counts[M] ?? 0;
        }).catch(() => {
        });
      }
      const b = new URLSearchParams();
      for (const S of k) !S.photo && !(S.id in u.value) && (u.value[S.id] = null, b.append("preview", S.id));
      if (b.size)
        try {
          const S = await fetch("/api/v1/catalog/variants?" + b);
          if (!S.ok) throw Error();
          for (const M of (await S.json()).rows) u.value[M.item.id] = ((A = (T = M.images) == null ? void 0 : T[0]) == null ? void 0 : A.url) || null;
        } catch {
        }
    }
    const p = de(() => t.rows.map((k) => {
      var w, b;
      return {
        likes: d.value[k.item.id] ?? "—",
        id: k.item.id,
        title: k.item.title,
        code: k.item.code,
        price: k.price / (i ? 10 : 1),
        stock: k.item.totalInventory,
        barcode: k.item.barcode,
        photo: ((b = (w = k.images) == null ? void 0 : w[0]) == null ? void 0 : b.url) || u.value[k.item.id],
        state: k.item.isActive ? k.item.isSellable ? k.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: k
      };
    }));
    return (k, w) => (r(), ye(Ul, {
      "action-width": 198,
      onVisible: h,
      rows: p.value,
      columns: s,
      locale: Z(n),
      "row-key": "id",
      "image-key": "photo",
      "image-alt-key": "title",
      title: e.t("کالاها و تنوع‌ها", "Products and variants"),
      views: ["table", "cards"],
      "storage-key": "catalog-products",
      features: { actions: !0, filters: !0, hide: !0, persist: !0, density: !0, reorder: !0, pin: !0 }
    }, {
      toolbar: he(() => [
        j(Ge, {
          class: "add-action",
          onClick: w[0] || (w[0] = (b) => l())
        }, {
          default: he(() => [
            X(v(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": he(({ row: b }) => [
        f("span", {
          class: Qe(["state-chip", b.source.item.isActive && b.source.item.isSellable && b.stock > 0 ? "success" : "warning"])
        }, v(b.state), 3)
      ]),
      "cell-price": he(({ value: b }) => [
        X(v(Z(a).format(b)), 1)
      ]),
      "cell-stock": he(({ value: b }) => [
        X(v(Z(a).format(b)), 1)
      ]),
      actions: he(({ row: b }) => [
        f("div", ay, [
          Z(o).has("ratings") ? (r(), ye(kt, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: (T) => c(b, "ratings")
          }, null, 8, ["label", "onClick"])) : P("", !0),
          Z(o).has("reviews") ? (r(), ye(kt, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: (T) => c(b, "reviews")
          }, null, 8, ["label", "onClick"])) : P("", !0),
          j(kt, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + b.title,
            onClick: (T) => k.$emit("edit", b.source)
          }, null, 8, ["label", "onClick"]),
          j(kt, {
            icon: "trash",
            tone: "danger",
            label: e.t("حذف ", "Delete ") + b.title,
            onClick: (T) => k.$emit("remove", b.source)
          }, null, 8, ["label", "onClick"])
        ])
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function sy(e) {
  const t = I(""), l = I(), n = I([]), a = I([]), i = I(), s = I(""), o = I(!1);
  async function d(y) {
    if (!(o.value || !await At(e("این قلم حذف شود؟ ", "Delete this item? ") + y.item.title + " · " + y.item.code))) {
      o.value = !0;
      try {
        const g = await fetch("/v1/api/Item/" + encodeURIComponent(y.item.id), { method: "DELETE", headers: { "X-Carvanak": "1", "Content-Type": "application/json" } });
        if (!g.ok) {
          s.value = g.status === 409 ? e("کالا موجودی یا دادهٔ وابسته دارد.", "Item still in use.") : e("حذف انجام نشد. مجوز و وابستگی‌ها را بررسی کنید.", "Could not delete item.");
          return;
        }
        await u(), s.value = e("قلم حذف شد.", "Item deleted.");
      } catch {
        s.value = e("فهرست را دوباره بررسی کنید.", "Reload to verify.");
      } finally {
        o.value = !1;
      }
    }
  }
  async function u() {
    const y = await fetch("/api/v1/catalog/variants");
    if (!y.ok) throw Error();
    const g = await y.json();
    n.value = g.rows, a.value = g.units;
  }
  function c() {
    var g;
    const y = location.hash.slice(1);
    if (y === "products" && (i.value = void 0), y.startsWith("products-edit-")) {
      i.value = n.value.find((w) => w.item.id === y.slice(14)), l.value = void 0, t.value = "";
      const k = i.value;
      k && !((g = k.images) != null && g.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(k.item.id)).then((w) => w.json()).then((w) => {
        var b, T, A;
        i.value === k && (t.value = ((A = (T = (b = w.rows[0]) == null ? void 0 : b.images) == null ? void 0 : T[0]) == null ? void 0 : A.url) || "");
      }).catch(() => {
      });
    }
  }
  window.addEventListener("hashchange", c), window.addEventListener("product-created", async () => {
    try {
      await u(), s.value = e("کالا ثبت شد.", "Product created.");
    } catch {
      s.value = e("فهرست را تازه کنید.", "Refresh the list.");
    }
  }), u().then(c).catch(() => s.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function h(y) {
    y.preventDefault();
    const g = i.value;
    if (!g || o.value) return;
    const k = new FormData(y.target), w = (T) => k.get(T) === "" ? null : Number(k.get(T)), b = {
      Media: l.value,
      Revision: g.revision,
      Code: k.get("code"),
      Barcode: k.get("barcode") || null,
      IsActive: k.has("active"),
      IsSellable: k.has("sellable"),
      Price: w("price"),
      Stock: w("stock"),
      TaxRate: w("tax"),
      DutyRate: w("duty"),
      PrimaryUnitId: k.get("primary") || null,
      SecondaryUnitId: k.get("secondary") || null,
      UnitsRatio: w("ratio"),
      ConsumerFee: w("consumerFee"),
      Weight: w("weight"),
      Volume: w("volume")
    };
    o.value = !0;
    try {
      const T = await fetch("/api/v1/catalog/variants/" + g.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(b) });
      if (T.status === 409) {
        s.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!T.ok) throw Error();
      await u(), location.hash = "products", i.value = void 0, s.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      s.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      o.value = !1;
    }
  }
  function p(y) {
    var T, A;
    const g = y.item, k = (S, M, q, z = "number", N = {}) => ge("label", [S, ge("input", { type: z, name: M, value: q, dir: "ltr", min: 0, step: "any", ...N })]), w = (S, M, q) => ge("label", [S, ge(Xe, {}, () => ge("select", { name: M, value: (q == null ? void 0 : q.id) || "" }, [ge("option", { value: "" }, "—"), ...a.value.map((z) => ge("option", { value: z.id }, z.title))]))]), b = (S, M, q) => ge("label", { class: "check" }, [ge("input", { type: "checkbox", name: S, checked: q }), M]);
    return ge("form", { key: g.id, onSubmit: h }, [
      ge("h2", g.title),
      t.value && !((T = l.value) != null && T.length) ? ge("img", { src: t.value, alt: g.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : ge("div", { class: "gallery" }, (l.value ?? ((A = y.images) == null ? void 0 : A.map((S) => S.url)) ?? []).map((S, M, q) => ge("div", { key: S }, [
        ge("img", { src: S, alt: g.title, width: 72, height: 72 }),
        ge("button", { type: "button", class: "link", disabled: M === 0, onClick: () => l.value = [S, ...q.filter((z) => z !== S)] }, e("تصویر اصلی", "Cover")),
        ge("button", { type: "button", class: "link", onClick: () => l.value = q.filter((z) => z !== S) }, e("برداشتن", "Remove"))
      ]))),
      ge(On, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (S) => {
        var q;
        const M = l.value ?? ((q = y.images) == null ? void 0 : q.map((z) => z.url)) ?? [];
        l.value = Array.from(/* @__PURE__ */ new Set([...M, "/media/library/" + S]));
      } }),
      ge("div", { class: "pair" }, [k(e("کد کالا", "SKU"), "code", g.code, "text", { required: !0 }), k(e("بارکد", "Barcode"), "barcode", g.barcode, "text")]),
      ge("div", { class: "pair" }, [k(e("قیمت به ریال", "Price in IRR"), "price", y.price, "number", { required: !0, min: 1, step: 1 }), k(e("موجودی", "Stock"), "stock", g.totalInventory, "number", { required: !0, step: 1 })]),
      ge("div", { class: "pair" }, [w(e("واحد اصلی", "Primary unit"), "primary", g.primaryUnit), w(e("واحد دوم", "Secondary unit"), "secondary", g.secondaryUnit)]),
      ge("div", { class: "pair" }, [k(e("وزن", "Weight"), "weight", g.weight), k(e("حجم", "Volume"), "volume", g.volume)]),
      k(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", g.consumerFee),
      k(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", g.unitsRatio),
      ge("div", { class: "pair" }, [k(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", g.taxRate), k(e("نرخ عوارض", "Duty rate"), "duty", g.dutyRate)]),
      ge("div", { class: "pair" }, [b("active", e("فعال", "Active"), g.isActive), b("sellable", e("قابل فروش", "Sellable"), g.isSellable)]),
      ge("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      ge("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => ge("section", { id: "products" }, [
    s.value ? ge("p", { role: "status" }, s.value) : null,
    i.value ? p(i.value) : ge(iy, { rows: n.value, t: e, onRemove: d, onEdit: (y) => {
      s.value = "", location.hash = "products-edit-" + y.item.id;
    } })
  ]);
}
const oy = "after", uy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: sy,
  placement: oy
}, Symbol.toStringTag, { value: "Module" })), ry = (e) => () => ge(Qa, { t: e, depth: 1, anchor: "provinces" }), dy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ry
}, Symbol.toStringTag, { value: "Module" })), cy = ["id"], fy = {
  key: 0,
  class: "subject-heading"
}, vy = ["src"], my = ["href"], hy = { href: "#products" }, py = {
  key: 1,
  role: "alert"
}, yy = {
  key: 2,
  role: "status"
}, gy = { class: "place-actions" }, by = { key: 4 }, ky = {
  key: 0,
  role: "alert"
}, wy = ["disabled"], bo = {
  __name: "ModerationGrid",
  props: ["kind", "t"],
  setup(e) {
    const t = e.kind === "reviews", l = "/checkout/api/" + (t ? "moderation" : "ratings/pending"), n = t ? e.t("بررسی دیدگاه‌ها", "Reviews") : e.t("بررسی امتیازها", "Ratings"), a = I([]), i = I(!1), s = I(""), o = I(""), d = I(), u = I(""), c = I(!1), h = I(), p = [
      { key: "title", label: e.t("محصول", "Product"), width: 210 },
      { key: "code", label: e.t("کد", "Code"), width: 110 },
      ...t ? [{ key: "author", label: e.t("مشتری", "Customer"), width: 150 }, { key: "text", label: e.t("دیدگاه", "Review"), width: 260 }, { key: "reply", label: e.t("پاسخ", "Reply"), width: 190 }] : [{ key: "score", label: e.t("امتیاز", "Rating"), width: 140 }]
    ];
    let y = 0;
    async function g() {
      var S, M;
      const [w, b] = location.hash.slice(1).split("?"), T = ++y;
      if (w !== e.kind) return;
      const A = o.value = new URLSearchParams(b).get("item") || "";
      i.value = !0, s.value = "", a.value = [], d.value = null;
      try {
        const q = await We(l + "?authors=1&item=" + encodeURIComponent(A)), z = t ? q.reviews : q, N = new Set(z.map((re) => t ? re.item : re.kind === "product" ? re.key : null).filter(Boolean));
        A && N.add(A);
        const Q = new URLSearchParams();
        for (const re of N) Q.append("preview", re);
        const Y = /* @__PURE__ */ new Map();
        if (Q.size) {
          const re = await We("/api/v1/catalog/variants?" + Q).catch(() => null);
          for (const K of (re == null ? void 0 : re.rows) || []) Y.set(K.item.id, { title: K.item.title, code: K.item.code, photo: (M = (S = K.images) == null ? void 0 : S[0]) == null ? void 0 : M.url });
        }
        if (T !== y) return;
        d.value = Y.get(A), a.value = z.map((re, K) => {
          var F, te, B, H;
          return { ...re, ...Y.get(re.item || re.key) || { title: ((te = (F = q.items) == null ? void 0 : F[K]) == null ? void 0 : te.name) || (re.kind === "seller" ? e.t("فروشگاه", "Store") : e.t("کالای خارج از دسترس", "Unavailable product")), code: ((H = (B = q.items) == null ? void 0 : B[K]) == null ? void 0 : H.code) || "–" }, author: re.author || e.t("مشتری", "Customer"), score: "★".repeat(re.stars || 0) };
        }), A || window.dispatchEvent(new CustomEvent(e.kind + "-count", { detail: z.length }));
      } catch {
        T === y && (s.value = e.t("صف بررسی در دسترس نیست.", "Queue unavailable."));
      } finally {
        T === y && (i.value = !1);
      }
    }
    async function k(w, b) {
      if (!(i.value || b === !1 && !await At(e.t("این مورد رد شود؟", "Reject this entry?")))) {
        i.value = !0, s.value = "";
        try {
          await We(l + "/" + w.id, "put", b === void 0 ? { reply: u.value.trim() } : { approve: b }), c.value = !1, await g();
        } catch {
          s.value = e.t("تغییر ثبت نشد. دوباره تلاش کنید.", "Could not save.");
        } finally {
          i.value = !1;
        }
      }
    }
    return Ct(() => {
      window.addEventListener("hashchange", g), g();
    }), Jt(() => {
      y++, window.removeEventListener("hashchange", g);
    }), (w, b) => {
      var T, A, S;
      return r(), m("section", { id: e.kind }, [
        f("h2", null, v(Z(n)), 1),
        o.value ? (r(), m("div", fy, [
          (T = d.value) != null && T.photo ? (r(), m("img", {
            key: 0,
            src: d.value.photo,
            alt: "",
            width: "50",
            height: "50"
          }, null, 8, vy)) : P("", !0),
          f("strong", null, v((A = d.value) == null ? void 0 : A.title) + " · " + v((S = d.value) == null ? void 0 : S.code), 1),
          f("a", {
            href: "#" + e.kind
          }, v(e.t("همه", "All")), 9, my),
          f("a", hy, v(e.t("بازگشت به کالاها", "Products")), 1)
        ])) : P("", !0),
        s.value && !c.value ? (r(), m("p", py, v(s.value), 1)) : i.value ? (r(), m("p", yy, v(e.t("در حال دریافت…", "Loading…")), 1)) : a.value.length ? (r(), ye(Ul, {
          key: 3,
          columns: p,
          rows: a.value,
          title: Z(n),
          "row-key": "id",
          "action-width": 145,
          features: { actions: !0, filters: !0 },
          locale: e.t("fa", "en"),
          views: ["table", "cards"],
          "image-key": "photo",
          "image-alt-key": "title"
        }, {
          actions: he(({ row: M }) => [
            f("div", gy, [
              t ? (r(), ye(kt, {
                key: 0,
                icon: "reply",
                label: e.t("پاسخ", "Reply"),
                onClick: (q) => {
                  h.value = M, u.value = M.reply || "", c.value = !0;
                }
              }, null, 8, ["label", "onClick"])) : P("", !0),
              j(kt, {
                icon: "badge-check",
                tone: "success",
                label: e.t("انتشار", "Publish"),
                onClick: (q) => k(M, !0)
              }, null, 8, ["label", "onClick"]),
              j(kt, {
                icon: "x",
                tone: "danger",
                label: e.t("رد", "Reject"),
                onClick: (q) => k(M, !1)
              }, null, 8, ["label", "onClick"])
            ])
          ]),
          _: 1
        }, 8, ["rows", "title", "locale"])) : (r(), m("p", by, v(e.t("موردی در انتظار بررسی نیست.", "Queue empty.")), 1)),
        t ? (r(), ye(Ht, {
          key: 5,
          modelValue: c.value,
          "onUpdate:modelValue": b[2] || (b[2] = (M) => c.value = M),
          title: e.t("پاسخ به دیدگاه", "Reply to review")
        }, {
          default: he(() => {
            var M;
            return [
              f("form", {
                class: "reply-editor",
                onSubmit: b[1] || (b[1] = Ue((q) => k(h.value), ["prevent"]))
              }, [
                f("blockquote", null, v((M = h.value) == null ? void 0 : M.text), 1),
                f("label", null, [
                  X(v(e.t("پاسخ تا زمان انتشار فقط برای نویسنده دیده می‌شود.", "Only the author sees this until publication.")), 1),
                  Ce(f("textarea", {
                    required: "",
                    maxlength: "1000",
                    "onUpdate:modelValue": b[0] || (b[0] = (q) => u.value = q)
                  }, null, 512), [
                    [Oe, u.value]
                  ])
                ]),
                s.value ? (r(), m("p", ky, v(s.value), 1)) : P("", !0),
                f("button", {
                  class: "add-action",
                  disabled: i.value || !u.value.trim()
                }, v(e.t("ثبت پاسخ", "Save reply")), 9, wy)
              ], 32)
            ];
          }),
          _: 1
        }, 8, ["modelValue", "title"])) : P("", !0)
      ], 8, cy);
    };
  }
}, Cy = {
  __name: "Ratings",
  props: ["t"],
  setup(e) {
    return (t, l) => (r(), ye(bo, {
      t: e.t,
      kind: "ratings"
    }, null, 8, ["t"]));
  }
}, $y = (e) => () => ge(Cy, { t: e }), Sy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $y
}, Symbol.toStringTag, { value: "Module" })), xy = ft("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), Vy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: xy
}, Symbol.toStringTag, { value: "Module" })), Iy = {
  __name: "Reviews",
  props: ["t"],
  setup(e) {
    return (t, l) => (r(), ye(bo, {
      t: e.t,
      kind: "reviews"
    }, null, 8, ["t"]));
  }
}, Py = (e) => () => ge(Iy, { t: e }), Ty = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Py
}, Symbol.toStringTag, { value: "Module" })), Uy = ft("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), Ey = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Uy
}, Symbol.toStringTag, { value: "Module" })), Oy = { class: "term-tree" }, Ay = ["aria-expanded", "disabled", "aria-label", "onClick"], My = ["aria-pressed", "onClick"], Ry = { key: 0 }, Ny = { key: 0 }, jy = {
  __name: "TermTree",
  props: ["nodes", "selected", "t"],
  emits: ["pick"],
  setup(e) {
    const t = e, l = I(""), n = I(/* @__PURE__ */ new Set()), a = de(() => {
      const s = pt(l.value);
      function o(d, u) {
        return d.flatMap((c) => {
          const h = c.children || [], p = !!s || !n.value.has(c.id), y = p ? o(h, u + 1) : [];
          return s && !pt(c.name).includes(s) && !y.length ? [] : [{ ...c, depth: u, open: p, count: h.length }, ...y];
        });
      }
      return o(t.nodes, 0);
    });
    function i(s) {
      n.value.delete(s) || n.value.add(s);
    }
    return (s, o) => (r(), m("div", Oy, [
      j(co, {
        modelValue: l.value,
        "onUpdate:modelValue": o[0] || (o[0] = (d) => l.value = d),
        label: e.t("جست‌وجوی عنوان", "Search by name")
      }, {
        default: he(() => [
          j(Me, { name: "search" })
        ]),
        _: 1
      }, 8, ["modelValue", "label"]),
      f("ul", null, [
        (r(!0), m(D, null, fe(a.value, (d) => (r(), m("li", {
          key: d.id,
          style: Yt({ paddingInlineStart: Math.min(d.depth, 8) * 14 + "px" })
        }, [
          d.count ? (r(), m("button", {
            key: 0,
            type: "button",
            "aria-expanded": d.open,
            disabled: !!l.value,
            "aria-label": e.t("زیرشاخه‌های ", "Children of ") + d.name,
            onClick: (u) => i(d.id)
          }, [
            j(Me, {
              name: d.open ? "chevron-down" : "chevron-left"
            }, null, 8, ["name"])
          ], 8, Ay)) : (r(), ye(Me, {
            key: 1,
            name: "tags",
            size: 15
          })),
          f("button", {
            type: "button",
            class: "tax-entry",
            "aria-pressed": d.id === e.selected,
            onClick: (u) => s.$emit("pick", d.id)
          }, [
            X(v(d.name), 1),
            d.count ? (r(), m("small", Ry, v(d.count.toLocaleString("fa")), 1)) : P("", !0)
          ], 8, My)
        ], 4))), 128))
      ]),
      a.value.length ? P("", !0) : (r(), m("p", Ny, v(e.t("موردی پیدا نشد.", "No matches.")), 1))
    ]));
  }
}, qy = ["disabled", "aria-pressed", "onClick"], Dy = {
  key: 0,
  role: "alert"
}, Ly = {
  key: 1,
  role: "status"
}, Fy = ["inert"], By = { key: 0 }, zy = { value: "" }, Hy = ["disabled", "value"], Ky = {
  key: 1,
  class: "pair"
}, Wy = {
  key: 0,
  class: "tax-asset"
}, Jy = {
  key: 1,
  class: "tax-asset"
}, Gy = ["value"], Xy = { key: 0 }, Yy = { key: 1 }, Qy = ["aria-pressed", "onClick"], Zy = { key: 0 }, _y = ["value"], eg = { key: 0 }, tg = { key: 1 }, lg = ["value"], ng = ["onUpdate:modelValue"], ag = ["value"], ig = ["onUpdate:modelValue", "inputmode"], sg = /* @__PURE__ */ Tl({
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
    ], n = I("category"), a = I([]), i = I([]), s = I(), o = I(""), d = I(!1), u = I(""), c = I(""), h = I(!1), p = I([]), y = I(), g = I(), k = I(""), w = I(""), b = de(() => {
      const B = [];
      function H(be, C) {
        for (const E of be) {
          const V = C + E.name;
          B.push({ id: E.id, name: V }), H(E.children || [], V + " / ");
        }
      }
      return H(i.value, ""), B;
    }), T = de(() => a.value.filter((B) => B.kind === "brand")), A = de(() => a.value.filter((B) => B.kind === "attribute")), S = de(
      () => n.value === "category" ? b.value : n.value === "brand" ? T.value : A.value
    );
    async function M(B, H = "GET", be) {
      const C = await fetch("/api/v1/catalog/" + B, {
        method: H,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(be),
        cache: "no-store"
      });
      if (!C.ok) throw C.status;
      if (C.status !== 204) return C.json();
    }
    async function q(B) {
      if (!d.value) {
        d.value = !0, u.value = "", c.value = "";
        try {
          await B();
        } catch (H) {
          c.value = H === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : H === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : H === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          d.value = !1;
        }
      }
    }
    async function z() {
      const B = await M("taxonomy");
      a.value = B.terms, i.value = B.tree, h.value = !0;
    }
    function N(B = "") {
      var be;
      const H = a.value.find((C) => C.id === B);
      s.value = H ? { ...H, parent: H.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: n.value,
        ...n.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((be = H == null ? void 0 : H.options) == null ? void 0 : be.join(`
`)) || "";
    }
    function Q(B) {
      q(async () => {
        n.value = B, s.value = void 0, y.value = void 0, g.value = void 0, await z(), B === "group" && await K("");
      });
    }
    function Y() {
      q(async () => {
        const B = { ...s.value };
        B.kind === "attribute" && (B.options = B.type === "choice" ? o.value.split(/\r?\n/).map((H) => H.trim()).filter(Boolean) : []), await M(B.id ? "terms/" + B.id : "terms", B.id ? "PUT" : "POST", B), s.value = void 0, await z(), u.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function re() {
      const B = s.value;
      await At(e.t("حذف شود؟ ", "Delete? ") + B.name) && q(async () => {
        await M("terms/" + B.id, "DELETE", { revision: B.revision }), s.value = void 0, await z(), u.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function K(B) {
      const H = await M(
        "groups?" + (B ? "after=" + B + "&" : "") + "q=" + encodeURIComponent(k.value)
      );
      p.value = H, w.value = B, y.value = void 0, g.value = void 0;
    }
    function F(B) {
      q(async () => {
        const H = await M("groups/" + B.id);
        y.value = B, g.value = H;
      });
    }
    function te() {
      q(async () => {
        const B = g.value, H = Object.fromEntries(
          Object.entries(B.values).filter(([, be]) => be == null ? void 0 : be.trim())
        );
        await M("groups/" + y.value.id, "PUT", {
          ...B,
          values: H,
          primary: B.categories.length === 1 ? B.categories[0] : B.categories.length ? B.primary : ""
        }), B.revision++, u.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (B, H) => {
      var be;
      return r(), m("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: H[18] || (H[18] = (C) => {
          C.target.open && !h.value && Q("category");
        })
      }, [
        f("summary", null, v(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        f("nav", null, [
          (r(), m(D, null, fe(t, ([C, E]) => f("button", {
            key: C,
            type: "button",
            disabled: d.value,
            "aria-pressed": n.value === C,
            onClick: (V) => Q(C)
          }, v(E), 9, qy)), 64))
        ]),
        c.value ? (r(), m("p", Dy, v(c.value), 1)) : P("", !0),
        u.value ? (r(), m("p", Ly, v(u.value), 1)) : P("", !0),
        h.value ? (r(), m("div", {
          key: 2,
          class: "tax-grid",
          inert: d.value
        }, [
          n.value !== "group" ? (r(), m(D, { key: 0 }, [
            f("div", null, [
              f("button", {
                type: "button",
                class: "add-action",
                onClick: H[0] || (H[0] = (C) => N())
              }, v(e.t("افزودن", "Add")), 1),
              (r(), ye(jy, {
                key: n.value,
                nodes: n.value === "category" ? i.value : S.value,
                selected: (be = s.value) == null ? void 0 : be.id,
                t: e.t,
                onPick: N
              }, null, 8, ["nodes", "selected", "t"]))
            ]),
            s.value ? (r(), m("form", {
              key: s.value.id,
              onSubmit: Ue(Y, ["prevent"])
            }, [
              j(Je, {
                modelValue: s.value.name,
                "onUpdate:modelValue": H[1] || (H[1] = (C) => s.value.name = C),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              j(Je, {
                modelValue: s.value.slug,
                "onUpdate:modelValue": H[2] || (H[2] = (C) => s.value.slug = C),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              j(Je, {
                modelValue: s.value.position,
                "onUpdate:modelValue": H[3] || (H[3] = (C) => s.value.position = C),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              n.value === "category" ? (r(), m("label", By, [
                X(v(e.t("والد", "Parent")), 1),
                j(Xe, null, {
                  default: he(() => [
                    Ce(f("select", {
                      "onUpdate:modelValue": H[4] || (H[4] = (C) => s.value.parent = C)
                    }, [
                      f("option", zy, v(e.t("ریشه", "Root")), 1),
                      (r(!0), m(D, null, fe(b.value, (C) => (r(), m("option", {
                        key: C.id,
                        disabled: C.id === s.value.id,
                        value: C.id
                      }, v(C.name), 9, Hy))), 128))
                    ], 512), [
                      [_e, s.value.parent]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              n.value !== "attribute" ? (r(), m("div", Ky, [
                j(Je, {
                  modelValue: s.value.image,
                  "onUpdate:modelValue": H[5] || (H[5] = (C) => s.value.image = C),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                j(Je, {
                  modelValue: s.value.icon,
                  "onUpdate:modelValue": H[6] || (H[6] = (C) => s.value.icon = C),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                j(On, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: H[7] || (H[7] = (C) => {
                    s.value && (s.value.image = C);
                  })
                }, null, 8, ["t", "label"]),
                j(On, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: H[8] || (H[8] = (C) => {
                    s.value && (s.value.icon = C);
                  })
                }, null, 8, ["t", "label"]),
                s.value.image ? (r(), m("small", Wy, "media/taxonomy/" + v(s.value.image) + ".webp", 1)) : P("", !0),
                s.value.icon ? (r(), m("small", Jy, "media/icons/" + v(s.value.icon) + ".webp", 1)) : P("", !0)
              ])) : (r(), m(D, { key: 2 }, [
                f("label", null, [
                  X(v(e.t("نوع مقدار", "Value type")), 1),
                  j(Xe, null, {
                    default: he(() => [
                      Ce(f("select", {
                        "onUpdate:modelValue": H[9] || (H[9] = (C) => s.value.type = C)
                      }, [
                        (r(), m(D, null, fe(l, ([C, E]) => f("option", {
                          key: C,
                          value: C
                        }, v(E), 9, Gy)), 64))
                      ], 512), [
                        [_e, s.value.type]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                s.value.type === "choice" ? (r(), m("label", Xy, [
                  X(v(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                  Ce(f("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": H[10] || (H[10] = (C) => o.value = C)
                  }, null, 512), [
                    [Oe, o.value]
                  ])
                ])) : P("", !0)
              ], 64)),
              f("button", null, v(e.t("ذخیره", "Save")), 1),
              s.value.id ? (r(), m("button", {
                key: 3,
                type: "button",
                class: "link",
                onClick: re
              }, v(e.t("حذف", "Delete")), 1)) : P("", !0)
            ], 32)) : (r(), m("p", Yy, v(e.t(
              "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
              "Select an entry or create one."
            )), 1))
          ], 64)) : (r(), m(D, { key: 1 }, [
            f("div", null, [
              f("form", {
                class: "tax-search",
                onSubmit: H[12] || (H[12] = Ue((C) => q(() => K("")), ["prevent"]))
              }, [
                j(Je, {
                  modelValue: k.value,
                  "onUpdate:modelValue": H[11] || (H[11] = (C) => k.value = C),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                f("button", null, v(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              f("ul", null, [
                (r(!0), m(D, null, fe(p.value, (C) => {
                  var E;
                  return r(), m("li", {
                    key: C.id
                  }, [
                    f("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": C.id === ((E = y.value) == null ? void 0 : E.id),
                      onClick: (V) => F(C)
                    }, v(C.name) + " · " + v(C.id), 9, Qy)
                  ]);
                }), 128))
              ]),
              p.value.length ? P("", !0) : (r(), m("p", Zy, v(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              w.value ? (r(), m("button", {
                key: 1,
                class: "link",
                onClick: H[13] || (H[13] = (C) => q(() => K("")))
              }, v(e.t("از ابتدا", "First page")), 1)) : P("", !0),
              p.value.length === 50 ? (r(), m("button", {
                key: 2,
                onClick: H[14] || (H[14] = (C) => q(() => K(p.value.at(-1).id)))
              }, v(e.t("ادامه", "More")), 1)) : P("", !0)
            ]),
            g.value && y.value ? (r(), m("form", {
              key: 0,
              onSubmit: Ue(te, ["prevent"])
            }, [
              f("h2", null, v(y.value.name), 1),
              f("label", null, [
                X(v(e.t("برند", "Brand")), 1),
                j(Xe, null, {
                  default: he(() => [
                    Ce(f("select", {
                      "onUpdate:modelValue": H[15] || (H[15] = (C) => g.value.brand = C)
                    }, [
                      H[19] || (H[19] = f("option", { value: "" }, "—", -1)),
                      (r(!0), m(D, null, fe(T.value, (C) => (r(), m("option", {
                        key: C.id,
                        value: C.id
                      }, v(C.name), 9, _y))), 128))
                    ], 512), [
                      [_e, g.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              b.value.length ? (r(), m("fieldset", eg, [
                f("legend", null, v(e.t("دسته‌ها", "Categories")), 1),
                (r(!0), m(D, null, fe(b.value, (C) => (r(), ye(_t, {
                  key: C.id,
                  value: C.id,
                  modelValue: g.value.categories,
                  "onUpdate:modelValue": H[16] || (H[16] = (E) => g.value.categories = E)
                }, {
                  default: he(() => [
                    X(v(C.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : P("", !0),
              g.value.categories.length > 1 ? (r(), m("label", tg, [
                X(v(e.t("دستهٔ اصلی", "Primary category")), 1),
                j(Xe, null, {
                  default: he(() => [
                    Ce(f("select", {
                      required: "",
                      "onUpdate:modelValue": H[17] || (H[17] = (C) => g.value.primary = C)
                    }, [
                      (r(!0), m(D, null, fe(b.value.filter(
                        (C) => g.value.categories.includes(C.id)
                      ), (C) => (r(), m("option", {
                        key: C.id,
                        value: C.id
                      }, v(C.name), 9, lg))), 128))
                    ], 512), [
                      [_e, g.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              (r(!0), m(D, null, fe(A.value, (C) => (r(), m("label", {
                key: C.id
              }, [
                X(v(C.name) + " ", 1),
                C.type === "choice" || C.type === "boolean" ? (r(), ye(Xe, { key: 0 }, {
                  default: he(() => [
                    Ce(f("select", {
                      "onUpdate:modelValue": (E) => g.value.values[C.id] = E
                    }, [
                      H[20] || (H[20] = f("option", { value: "" }, "—", -1)),
                      (r(!0), m(D, null, fe(C.type === "choice" ? C.options : ["true", "false"], (E) => (r(), m("option", {
                        key: E,
                        value: E
                      }, v(C.type === "boolean" ? E === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : E), 9, ag))), 128))
                    ], 8, ng), [
                      [_e, g.value.values[C.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : Ce((r(), m("input", {
                  key: 1,
                  "onUpdate:modelValue": (E) => g.value.values[C.id] = E,
                  inputmode: C.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, ig)), [
                  [Oe, g.value.values[C.id]]
                ])
              ]))), 128)),
              f("button", null, v(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
            ], 32)) : P("", !0)
          ], 64))
        ], 8, Fy)) : P("", !0)
      ], 32);
    };
  }
}), og = (e) => () => ge(sg, { t: e }), ug = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: og
}, Symbol.toStringTag, { value: "Module" })), rg = ft("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), dg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: rg
}, Symbol.toStringTag, { value: "Module" })), cg = { class: "home-editor" }, fg = ["disabled"], vg = ["onUpdate:modelValue"], mg = ["onUpdate:modelValue"], hg = { key: 0 }, pg = ["onUpdate:modelValue", "required"], yg = { value: "" }, gg = ["value"], bg = ["value"], kg = ["disabled", "onClick"], wg = ["disabled", "onClick"], Cg = ["onClick"], $g = ["disabled", "onClick"], Sg = ["onClick"], xg = ["value"], Vg = ["disabled"], Ig = { role: "status" }, Pg = ["disabled"], Bi = "/api/v1/themes/home", Tg = /* @__PURE__ */ Tl({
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
    }, l = I(), n = I([]), a = I("banner"), i = I(""), s = I(!1);
    async function o() {
      s.value = !0;
      try {
        const [c, h] = await Promise.all([
          fetch(Bi),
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
        const c = await fetch(Bi, {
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
    function u(c, h) {
      const p = l.value.sections;
      p.splice(c + h, 0, p.splice(c, 1)[0]);
    }
    return Ct(o), (c, h) => (r(), m("details", cg, [
      f("summary", null, v(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      f("p", null, v(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      l.value ? (r(), m("form", {
        key: 0,
        onSubmit: Ue(d, ["prevent"])
      }, [
        f("fieldset", { disabled: s.value }, [
          (r(!0), m(D, null, fe(l.value.sections, (p, y) => (r(), m("div", {
            key: y,
            class: "section-row"
          }, [
            f("strong", null, v(y + 1) + " · " + v(t[p.kind]), 1),
            f("label", null, [
              X(v(e.t("عنوان دلخواه", "Heading")), 1),
              Ce(f("input", {
                "onUpdate:modelValue": (g) => p.heading = g,
                maxlength: "90"
              }, null, 8, vg), [
                [Oe, p.heading]
              ])
            ]),
            f("label", null, [
              X(v(p.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              Ce(f("input", {
                type: "number",
                "onUpdate:modelValue": (g) => p.limit = g,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, mg), [
                [
                  Oe,
                  p.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(p.kind) ? (r(), m("label", hg, [
              X(v(e.t("منبع", "Source")) + " ", 1),
              j(Xe, null, {
                default: he(() => [
                  Ce(f("select", {
                    "onUpdate:modelValue": (g) => p.target = g,
                    required: p.kind === "showcase"
                  }, [
                    f("option", yg, v(p.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (r(!0), m(D, null, fe(n.value.filter(
                      (g) => g.kind === (p.kind === "showcase" ? "collection" : p.kind)
                    ), (g) => (r(), m("option", {
                      key: g.id,
                      value: g.id
                    }, v(g.title), 9, gg))), 128)),
                    p.target && !n.value.some((g) => g.id === p.target) ? (r(), m("option", {
                      key: 0,
                      value: p.target,
                      disabled: ""
                    }, v(e.t("حذف شده", "Deleted")), 9, bg)) : P("", !0)
                  ], 8, pg), [
                    [_e, p.target]
                  ])
                ]),
                _: 2
              }, 1024)
            ])) : P("", !0),
            f("nav", null, [
              f("button", {
                class: "link",
                type: "button",
                disabled: !y,
                onClick: (g) => u(y, -1)
              }, v(e.t("بالاتر", "Up")), 9, kg),
              f("button", {
                class: "link",
                type: "button",
                disabled: y === l.value.sections.length - 1,
                onClick: (g) => u(y, 1)
              }, v(e.t("پایین‌تر", "Down")), 9, wg),
              p.kind !== "products" ? (r(), m(D, { key: 0 }, [
                f("button", {
                  class: "link",
                  type: "button",
                  onClick: (g) => p.hidden = !p.hidden
                }, v(p.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, Cg),
                f("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (g) => l.value.sections.splice(y + 1, 0, { ...p })
                }, v(e.t("تکثیر", "Duplicate")), 9, $g),
                f("button", {
                  class: "link",
                  type: "button",
                  onClick: (g) => l.value.sections.splice(y, 1)
                }, v(e.t("حذف", "Delete")), 9, Sg)
              ], 64)) : P("", !0)
            ])
          ]))), 128)),
          f("label", null, [
            X(v(e.t("بخش جدید", "New section")), 1),
            j(Xe, null, {
              default: he(() => [
                Ce(f("select", {
                  "onUpdate:modelValue": h[0] || (h[0] = (p) => a.value = p)
                }, [
                  (r(!0), m(D, null, fe(Object.keys(t).filter((p) => p !== "products"), (p) => (r(), m("option", {
                    key: p,
                    value: p
                  }, v(t[p]), 9, xg))), 128))
                ], 512), [
                  [_e, a.value]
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
              onClick: h[1] || (h[1] = (p) => l.value.sections.push({
                kind: a.value,
                heading: "",
                hidden: !1,
                limit: 1,
                target: ""
              }))
            }, v(e.t("افزودن بخش", "Add section")), 9, Vg),
            f("button", null, v(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, fg)
      ], 32)) : P("", !0),
      f("p", Ig, v(i.value), 1),
      f("button", {
        type: "button",
        disabled: s.value,
        class: "link",
        onClick: o
      }, v(e.t("بازخوانی", "Reload")), 9, Pg)
    ]));
  }
}), Ug = { class: "theme-panel" }, Eg = ["disabled"], Og = { role: "status" }, Ag = { key: 0 }, Mg = ["href"], Rg = ["disabled"], Ng = ["disabled", "onClick"], zi = "/api/v1/themes", jg = /* @__PURE__ */ Tl({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = I(), l = I(!1), n = I(""), a = I(), i = de(() => {
      var u;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((u = t.value) == null ? void 0 : u.themes) ?? []
      ];
    });
    async function s() {
      const u = await fetch(zi);
      if (!u.ok) throw Error();
      t.value = await u.json();
    }
    async function o(u, c) {
      var h;
      if (!l.value) {
        l.value = !0, n.value = "";
        try {
          if (u !== void 0) {
            const p = await fetch(zi + u, {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": c ? "application/zip" : "application/json"
              },
              body: c ?? JSON.stringify({ revision: (h = t.value) == null ? void 0 : h.revision })
            });
            if (p.status === 409)
              n.value = c ? e.t("این نسخه قبلاً نصب شده است.", "Already installed.") : e.t(
                "وضعیت تغییر کرده است. دوباره بررسی کنید.",
                "State changed. Review again."
              );
            else if (p.status === 400 || p.status === 413)
              n.value = e.t(
                "ساختار یا اندازهٔ بسته مجاز نیست.",
                "Invalid archive or size."
              );
            else if (p.ok) n.value = c ? e.t(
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
      const u = a.value;
      u && o("", u);
    }
    return Ct(() => o()), (u, c) => (r(), m("div", Ug, [
      j(Tg, { t: e.t }, null, 8, ["t"]),
      f("form", {
        onSubmit: Ue(d, ["prevent"])
      }, [
        j(Ya, {
          modelValue: a.value,
          "onUpdate:modelValue": c[0] || (c[0] = (h) => a.value = h),
          disabled: l.value,
          accept: ".zip",
          limit: 262144,
          label: e.t("قالب ZIP معتبر تا ۲۵۶ کیلوبایت", "Trusted ZIP up to 256 KiB")
        }, null, 8, ["modelValue", "disabled", "label"]),
        f("button", {
          class: "add-action",
          disabled: l.value || !a.value
        }, v(e.t("نصب قالب", "Install theme")), 9, Eg)
      ], 32),
      f("p", Og, v(n.value), 1),
      t.value ? (r(!0), m(D, { key: 0 }, fe(i.value, (h) => (r(), m("div", {
        class: "theme-version",
        key: h.id
      }, [
        f("strong", null, [
          f("bdi", null, v(h.name), 1),
          c[3] || (c[3] = X()),
          f("bdi", null, v(h.version), 1)
        ]),
        t.value.active === h.id ? (r(), m("small", Ag, v(e.t("فعال", "Active")), 1)) : P("", !0),
        f("a", {
          href: "/?theme_preview=" + h.id,
          target: "_blank",
          rel: "noopener"
        }, v(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, Mg),
        t.value.previous === h.id ? (r(), m("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: c[1] || (c[1] = (p) => o("/rollback"))
        }, v(e.t("بازگشت به این نسخه", "Restore this version")), 9, Rg)) : t.value.active !== h.id ? (r(), m("button", {
          key: 2,
          disabled: l.value,
          onClick: (p) => o("/" + h.id + "/activate")
        }, v(e.t("فعال‌سازی", "Activate")), 9, Ng)) : P("", !0)
      ]))), 128)) : l.value ? P("", !0) : (r(), m("button", {
        key: 1,
        onClick: c[2] || (c[2] = (h) => o())
      }, v(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), qg = (e) => {
  const t = I(!1);
  return () => ge("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    ge("summary", e("قالب فروشگاه", "Themes")),
    t.value ? ge(jg, { t: e }) : null
  ]);
}, Dg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: qg
}, Symbol.toStringTag, { value: "Module" })), Lg = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": uh, "./pages/cities.ts": mh, "./pages/connections.ts": ph, "./pages/content.ts": Ap, "./pages/coupons.ts": Rp, "./pages/customers.ts": jp, "./pages/inventory.ts": Dp, "./pages/invoices.ts": Fp, "./pages/library.ts": zp, "./pages/licenses.ts": Kp, "./pages/locations.ts": Jp, "./pages/messages.ts": Xp, "./pages/navigation.ts": Qp, "./pages/orders.ts": _p, "./pages/payments.ts": ty, "./pages/popular.ts": ny, "./pages/products.ts": uy, "./pages/provinces.ts": dy, "./pages/ratings.ts": Sy, "./pages/referrals.ts": Vy, "./pages/reviews.ts": Ty, "./pages/support.ts": Ey, "./pages/taxonomy.ts": ug, "./pages/team.ts": dg, "./pages/themes.ts": Dg });
function Fg(e, t) {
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
    const u = Lg["./pages/" + d + ".ts"];
    if (!u) continue;
    const c = u.placement === "after" ? i : a, h = n[d];
    h && !l.includes("owner") && !l.includes(h[0] + ".write") ? c.push(ft(h[0], d, h[1], h[2], h[3])(t)) : c.push(u.default(t));
  }
  return { before: a, after: i };
}
const Bg = { class: "dash-title" }, zg = {
  key: 0,
  href: "#orders"
}, Hg = { key: 0 }, Kg = { class: "metrics" }, Wg = ["href"], Jg = { class: "plots" }, Gg = {
  viewBox: "0 0 600 155",
  class: "trend",
  "aria-hidden": "true"
}, Xg = ["points"], Yg = ["cx", "cy"], Qg = { class: "ring" }, Zg = { viewBox: "0 0 100 100" }, _g = ["stroke-dasharray"], eb = { class: "key" }, tb = { class: "latest" }, lb = { href: "#orders" }, nb = { key: 1 }, ab = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, l = I(), n = I(!1), a = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", s = (y) => a.format(y / (i ? 10 : 1)) + " " + (i ? e.t("تومان", "Toman") : e.t("ریال", "Rial")), o = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), d = de(() => {
      var y;
      return ((y = l.value) == null ? void 0 : y.items) || [];
    }), u = de(() => d.value.filter((y) => y.closed).length), c = de(() => [
      [
        "shopping-bag",
        e.t("کل سفارش‌ها", "All orders"),
        a.format(l.value.totalCount)
      ],
      [
        "wallet",
        e.t("مبلغ این صفحه", "Page total"),
        s(d.value.reduce((y, g) => y + (g.netPrice ?? g.price), 0))
      ],
      [
        "package",
        e.t("باز در این صفحه", "Open on page"),
        a.format(d.value.length - u.value)
      ],
      [
        "badge-check",
        e.t("بسته در این صفحه", "Closed on page"),
        a.format(u.value)
      ]
    ]), h = de(() => {
      const y = d.value.slice().reverse().map((k) => k.netPrice ?? k.price), g = Math.max(1, ...y);
      return y.map((k, w) => [
        y.length === 1 ? 300 : 10 + 580 * w / (y.length - 1),
        140 - 125 * k / g
      ]);
    });
    async function p() {
      n.value = !1;
      try {
        l.value = await We("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        n.value = !0;
      }
    }
    return Ct(() => {
      e.pages.has("orders") && p();
    }), (y, g) => (r(), m(D, null, [
      f("div", Bg, [
        f("div", null, [
          f("h1", null, v(e.t("پیشخوان فروشگاه", "Store overview")), 1),
          f("small", null, v(e.t("نمای کلی فروشگاه", "Store overview")) + " · " + v(Z(t)), 1)
        ]),
        e.pages.has("orders") ? (r(), m("a", zg, v(e.t("مدیریت سفارش‌ها", "Manage orders")), 1)) : P("", !0)
      ]),
      n.value ? (r(), m("p", Hg, [
        X(v(e.t("بارگذاری سفارش‌ها انجام نشد", "Orders unavailable")) + " ", 1),
        f("button", { onClick: p }, v(e.t("تلاش دوباره", "Retry")), 1)
      ])) : l.value ? (r(), m(D, { key: 1 }, [
        f("div", Kg, [
          (r(!0), m(D, null, fe(c.value, ([k, w, b]) => (r(), m("article", { key: k }, [
            (r(), m("svg", null, [
              f("use", {
                href: "/assets/navigation.svg#" + k
              }, null, 8, Wg)
            ])),
            X(v(w), 1),
            f("strong", null, v(b), 1)
          ]))), 128))
        ]),
        d.value.length ? (r(), m(D, { key: 0 }, [
          f("div", Jg, [
            f("article", null, [
              f("h2", null, v(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
              f("small", null, v(e.t(
                "تا ۲۰ سفارش اخیر، از قدیمی به جدید",
                "Up to 20 recent orders, oldest first"
              )), 1),
              (r(), m("svg", Gg, [
                g[0] || (g[0] = f("path", {
                  d: "M0 15H600M0 77H600M0 140H600",
                  stroke: "var(--line)",
                  "stroke-dasharray": "4 4"
                }, null, -1)),
                f("polyline", {
                  points: h.value.join(" "),
                  fill: "none",
                  stroke: "var(--secondary,#cb6484)",
                  "stroke-width": "3"
                }, null, 8, Xg),
                (r(!0), m(D, null, fe(h.value, ([k, w]) => (r(), m("circle", {
                  key: k,
                  cx: k,
                  cy: w,
                  r: "5",
                  stroke: "var(--secondary,#cb6484)",
                  "stroke-width": "2",
                  fill: "var(--bg)"
                }, null, 8, Yg))), 128))
              ]))
            ]),
            f("article", null, [
              f("h2", null, v(e.t("وضعیت همین سفارش‌ها", "Order breakdown")), 1),
              f("div", Qg, [
                (r(), m("svg", Zg, [
                  g[1] || (g[1] = f("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    stroke: "var(--secondary,#cb6484)"
                  }, null, -1)),
                  f("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    pathLength: "100",
                    "stroke-dasharray": u.value * 100 / d.value.length + " 100",
                    stroke: "var(--accent)"
                  }, null, 8, _g)
                ])),
                f("b", null, v(Z(a).format(d.value.length)), 1)
              ]),
              f("div", eb, v(e.t("باز", "Open")) + " " + v(Z(a).format(d.value.length - u.value)) + " · " + v(e.t("بسته", "Closed")) + " " + v(Z(a).format(u.value)), 1)
            ])
          ]),
          f("article", tb, [
            f("h2", null, v(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            f("table", null, [
              f("thead", null, [
                f("tr", null, [
                  (r(!0), m(D, null, fe([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (k) => (r(), m("th", { key: k }, v(k), 1))), 128))
                ])
              ]),
              f("tbody", null, [
                (r(!0), m(D, null, fe(d.value.slice(0, 6), (k) => (r(), m("tr", {
                  key: k.id
                }, [
                  f("td", null, [
                    f("a", lb, [
                      f("bdi", null, v(k.number || k.id.slice(0, 8)), 1)
                    ])
                  ]),
                  f("td", null, v(Z(o).format(new Date(k.date))), 1),
                  f("td", null, v(s(k.netPrice ?? k.price)), 1),
                  f("td", null, [
                    f("span", {
                      class: Qe({ closed: k.closed })
                    }, v(k.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 3)
                  ])
                ]))), 128))
              ])
            ])
          ])
        ], 64)) : (r(), m("article", nb, v(e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")), 1))
      ], 64)) : P("", !0)
    ], 64));
  }
}, { mode: Za, unit: ib, name: sb } = document.body.dataset, il = Za === "setup", yt = Za === "admin", $l = I(document.documentElement.lang), Se = (e, t) => $l.value === "fa" ? e : t, Bl = I(""), An = I(!1), _a = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), sl = I([_a()]), Mn = I(ib || "IRT");
function Rt(e, t, l = "text", n = {}) {
  return ge("label", [e, ge("input", { name: t, type: l, required: !0, ...n })]);
}
async function Va(e, t) {
  var l;
  An.value = !0, Bl.value = "";
  try {
    const n = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (n.ok) {
      e.includes("products") ? (sl.value = [_a()], (l = document.querySelector(".create-product")) == null || l.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign(e === "/logout" ? "/" : "/admin");
      return;
    }
    if (yt && n.status === 401) {
      location.reload();
      return;
    }
    Bl.value = n.status === 429 ? Se("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : yt ? Se("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : Se("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    Bl.value = Se("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    An.value = !1;
  }
}
function ob(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (yt) {
    const l = sl.value.map((n, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (Mn.value === "IRT" ? 10 : 1) }));
    return Va("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  Va(il ? "/setup" : "/login", Object.fromEntries(t));
}
function ua(e, t, l, n, a) {
  return ge("label", [e, ge("select", { name: t, value: n, onChange: (i) => a(i.target.value) }, l.map(([i, s]) => ge("option", { value: i }, s)))]);
}
const ub = () => Mn.value === "IRT" ? Se("تومان", "Toman") : Se("ریال", "Rial"), vl = document.querySelector("#workspace-search");
var Hi, Ki;
const ol = new Set((Ki = (Hi = document.getElementById("app")) == null ? void 0 : Hi.dataset.pages) == null ? void 0 : Ki.trim().split(/\s+/));
var Wi, Ji;
const Rn = ((Ji = (Wi = document.getElementById("app")) == null ? void 0 : Wi.dataset.grants) == null ? void 0 : Ji.split(" ")) || [], rb = Rn.includes("owner") || Rn.includes("catalog.write");
function ko(e, t = e) {
  const l = [...t.querySelectorAll("article")], n = new Map(l.map((i) => [i.id, i.querySelector("h2").textContent])), a = l.map((i) => {
    var u;
    const s = [...i.querySelectorAll("a")].map((c) => ({ href: c.getAttribute("href"), text: c.textContent })), o = s.filter((c) => c.href.startsWith("/admin#")), d = s.filter((c) => !o.includes(c));
    return {
      id: i.id,
      name: n.get(i.id),
      guide: i.querySelector("p").textContent,
      requires: ((u = i.dataset.requires) == null ? void 0 : u.trim().split(/\s+/).filter(Boolean).map((c) => n.get(c) || c).join("، ")) || "—",
      pages: o.map((c) => c.text).join(" "),
      docs: d.map((c) => c.text).join(" "),
      controls: o,
      references: d
    };
  });
  Xl(Sf, { rows: a, t: Se }).mount(e);
}
Za === "guides" ? ko(document.querySelector(".module-index")) : Xl({ setup() {
  const e = Fg(ol, Se);
  return () => [...e.before.map((t) => t()), yt && (!ol.has("products") || !rb) ? null : ge("form", { id: yt ? "products-new" : void 0, class: yt ? "create-product" : "access-form", onSubmit: ob }, [
    ge("small", il ? "CARVANAK   /   01" : sb),
    ge("h1", yt ? Se("افزودن کالا", "New product") : il ? Se("فروشگاه‌تان را بسازید", "Create your store") : Se("ورود مدیر", "Admin sign in")),
    ...il ? [
      ua(Se("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], $l.value, (t) => {
        $l.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      Rt(Se("نام فروشگاه", "Store name"), "Name"),
      ge("div", { class: "pair" }, [ua(Se("نوع فروشگاه", "Store type"), "Kind", [["physical", Se("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), ua(Se("واحد نمایش", "Display currency"), "Unit", [["IRT", Se("تومان", "Toman")], ["IRR", Se("ریال", "Rial")]], Mn.value, (t) => Mn.value = t)]),
      Rt(Se("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...yt ? [
      ge("a", { href: "#products" }, Se("بازگشت به کالاها", "Back to products")),
      Rt(Se("نام کالا", "Product name"), "Name"),
      ...sl.value.map((t, l) => ge("fieldset", { key: l }, [
        ge("legend", Se("قلم ", "Item ") + (l + 1)),
        ge("div", { class: "pair" }, [Rt(Se("رنگ", "Color"), "color" + l, "text", { required: !1 }), Rt(Se("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        ge("div", { class: "pair" }, [Rt(Se("قیمت", "Price") + " (" + ub() + ")", "price" + l, "number", { min: 1 }), Rt(Se("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      ge("button", { type: "button", class: "link", disabled: sl.value.length >= 100, onClick: () => sl.value.push(_a()) }, Se("+ افزودن تنوع", "+ Add variant")),
      sl.value.length > 1 ? ge("button", { type: "button", class: "link", onClick: () => sl.value.pop() }, Se("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Rt(Se("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), Rt(il ? Se("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : Se("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: il ? "new-password" : "current-password" })],
    Bl.value ? ge("span", { role: "alert" }, Bl.value) : null,
    ge("button", { disabled: An.value }, An.value ? "…" : yt ? Se("انتشار کالا", "Publish product") : il ? Se("ساخت فروشگاه", "Create store") : Se("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function Ia() {
  const e = location.hash.slice(1);
  if (!yt || !ol.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
yt && (Ia(), window.addEventListener("hashchange", Ia));
var Gi;
if (yt) {
  let e = function() {
    y.close(), k.matches ? (s.prepend(g), y.append(i), p.prepend(w)) : (w.remove(), b.after(i), p.prepend(g)), g.setAttribute("aria-expanded", String(!k.matches && !document.body.classList.contains("nav-small")));
  }, t = function(F, te, B) {
    F.title = B, F.setAttribute("aria-label", B), F.classList.add("head-icon"), F.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + te + '"/></svg>';
  }, l = function(F) {
    document.body.classList.toggle("dark", F), q.setAttribute("aria-pressed", String(F)), document.querySelectorAll('iframe[src*="?panel=1"]').forEach((te) => {
      const B = new URL(te.src);
      B.searchParams.set("mode", F ? "dark" : "light"), te.src = B.href;
    }), q.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (F ? "sun" : "moon") + '"/></svg>';
  }, n = function(F, te) {
    const B = document.createElement("a");
    B.href = te, B.textContent = F, Y.append(B);
  }, a = function() {
    const F = location.hash.slice(1), te = re && /^reference-[a-z]+$/.test(F) ? F.slice(10) : "", B = te ? "reference" : ["ratings", "reviews"].includes(F.split("?")[0]) ? F.split("?")[0] : F.startsWith("products-edit-") ? "products" : F, H = [...z.children].find((V) => V.id === B && B);
    for (const V of z.children) V.classList.toggle("current-page", V === H);
    document.body.classList.toggle("focused", !!H), Y.replaceChildren(), Q.replaceChildren();
    const be = B === "products-new" ? "products" : B, C = [...i.querySelectorAll("a")].find((V) => V.hash === "#" + be), E = C == null ? void 0 : C.dataset.module;
    if (H && (n(Se("پیشخوان", "Overview"), "#overview"), C && n(C.textContent || "", C.hash), re && E && (n("Scalar", "#reference-" + E), n("OpenAPI", "/admin/docs/" + E + "/openapi.json")), B === "registry" && K(), te)) {
      n(Se("ماژول‌ها", "Modules"), "#registry"), n("OpenAPI", "/admin/docs/" + te + "/openapi.json");
      const V = document.createElement("iframe");
      V.title = "Scalar · " + te, V.src = "/admin/docs/" + te + "?panel=1&mode=" + (document.body.classList.contains("dark") ? "dark" : "light"), Q.append(V);
    }
    window.scrollTo(0, 0), h(H ? "#" + be : "#overview");
  };
  const i = document.querySelector(".workbar"), s = document.querySelector("body>header"), o = document.createElement("a");
  o.href = "#overview", o.textContent = Se("پیشخوان", "Overview"), i.prepend(o);
  const d = s.querySelector('a[href="#registry"]'), u = s.querySelector('a[href="#reference-integration"]');
  d && i.append(d), u && i.append(u), (Gi = s.querySelector(".brand svg")) == null || Gi.remove();
  const c = i.querySelector('a[href="#popular"]');
  c && ol.has("products") && c.remove();
  const h = ad(i, vl, Se, "carvanak.nav.v1"), p = document.createElement("div");
  p.className = "staff-card", i.prepend(p), Xl(ld, { t: Se, owner: Rn.includes("owner") }).mount(p);
  const y = document.createElement("dialog");
  y.className = "nav-drawer", y.setAttribute("aria-label", Se("منوی مدیریت", "Management menu"));
  const g = document.createElement("button");
  g.type = "button", g.className = "nav-toggle", g.setAttribute("aria-label", Se("منوی مدیریت", "Management menu")), g.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const k = matchMedia("(max-width:1050px)"), w = document.createElement("button");
  w.innerHTML = g.innerHTML, w.setAttribute("aria-label", Se("بستن منو", "Close menu")), w.onclick = () => y.close(), y.append(w);
  const b = document.createComment("workspace");
  i.before(b), document.body.append(y), s.querySelector(".brand").replaceWith(g), e(), k.addEventListener("change", e), g.onclick = () => {
    k.matches ? (y.showModal(), g.setAttribute("aria-expanded", "true")) : g.setAttribute("aria-expanded", String(!document.body.classList.toggle("nav-small")));
  }, y.onclose = () => {
    k.matches && g.setAttribute("aria-expanded", "false");
  }, y.onclick = (F) => {
    F.target === y && y.close();
  }, vl.addEventListener("input", () => {
    k.matches && vl.value && !y.open && (y.showModal(), g.setAttribute("aria-expanded", "true"), y.prepend(vl.closest(".admin-search")), vl.focus());
  }), y.addEventListener("close", () => {
    y.querySelector(".admin-search") && s.prepend(vl.closest(".admin-search"));
  });
  for (const F of i.querySelectorAll("a"))
    F.title = F.textContent || "", F.addEventListener("click", () => {
      y.close(), location.hash === F.hash && Ia();
    });
  const T = document.createElement("button");
  T.className = "sign-out", T.textContent = Se("خروج", "Sign out"), T.onclick = async () => {
    T.disabled = !0, await Va("/logout", {}), T.disabled = !1;
  }, t(T, "log-out", T.textContent);
  const A = s.querySelector('a[href="/"]:not(.brand)');
  if (A && t(A, "globe", A.textContent), ol.has("messages")) {
    const F = document.createElement("a");
    F.href = "#messages", t(F, "bell", Se("اعلان‌ها", "Notifications")), s.append(F);
    const te = document.createElement("details");
    te.className = "head-queue";
    const B = document.createElement("summary");
    t(B, "bell", Se("اعلان‌ها و موارد در انتظار بررسی", "Notifications and pending reviews"));
    const H = document.createElement("div");
    H.append(F), F.textContent = Se("مدیریت اعلان‌ها", "Manage notifications"), F.className = "", te.append(B, H), s.append(te);
    const be = document.createElement("small");
    B.append(be);
    const C = "/admin/api/me/notices", E = /* @__PURE__ */ new Set(), V = /* @__PURE__ */ new Map(), oe = () => {
      let we = 0;
      for (const { link: Ne, title: Ye, keys: Fe } of V.values()) {
        const $e = Fe.filter((Be) => !E.has(Be)).length;
        we += $e, Ne.classList.toggle("pending", $e > 0), Ne.textContent = Ye + " · " + Fe.length.toLocaleString($l.value) + ($e ? " · " + $e.toLocaleString($l.value) + Se(" جدید", " new") : Fe.length ? Se(" · خوانده شده", " · Read") : "");
      }
      be.hidden = !we, be.textContent = we.toLocaleString($l.value), B.setAttribute("aria-label", Se("اعلان‌های خوانده‌نشده ", "Unread notifications ") + be.textContent);
    };
    oe(), fetch(C, { cache: "no-store" }).then((we) => we.ok ? we.json() : []).then((we) => {
      for (const Ne of we) E.add(Ne);
      oe();
    }).catch(() => {
    });
    for (const [we, Ne, Ye] of [["reviews", "/checkout/api/moderation", Se("دیدگاه‌ها", "Reviews")], ["ratings", "/checkout/api/ratings/pending", Se("امتیازها", "Ratings")]]) {
      if (!ol.has(we)) continue;
      const Fe = document.createElement("a");
      Fe.href = "#" + we, H.append(Fe);
      const $e = { link: Fe, title: Ye, keys: [] };
      V.set(we, $e);
      let Be = 0;
      async function ke() {
        const se = ++Be, Ee = await fetch(Ne, { cache: "no-store" });
        if (!Ee.ok) return;
        const $ = await Ee.json();
        se === Be && ($e.keys = ($.reviews || $).map((U) => we + "/" + U.id), oe());
      }
      Fe.onclick = async () => {
        const se = $e.keys.filter((Ee) => !E.has(Ee));
        if (se.length)
          try {
            (await fetch(C, { method: "PUT", headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: JSON.stringify({ keys: se }) })).ok && (se.forEach(($) => E.add($)), oe());
          } catch {
          }
      };
      const ae = () => ke().catch(() => {
      });
      ae(), te.addEventListener("toggle", () => {
        te.open && ae();
      }), window.addEventListener(we + "-count", ae);
    }
    H.onclick = () => te.open = !1, document.addEventListener("pointerdown", (we) => {
      te.contains(we.target) || (te.open = !1);
    }), te.onkeydown = (we) => {
      we.key === "Escape" && (te.open = !1, B.focus());
    };
  }
  T.append(document.createTextNode(Se("خروج", "Sign out"))), i.append(T);
  const S = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const F of i.querySelectorAll("a")) {
    const te = F.hash.slice(1);
    F.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (S[te] || "layers") + '"/></svg>');
  }
  const M = document.querySelector(".admin-search");
  M.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), k.matches ? g.after(M) : s.prepend(M);
  const q = document.createElement("button");
  q.type = "button", q.setAttribute("aria-label", Se("تغییر روشنایی", "Toggle theme")), q.onclick = () => {
    l(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, l(localStorage.getItem("admin-theme") === "dark"), s.append(q), Xl(ab, { pages: ol, t: Se }).mount("#overview"), document.addEventListener("click", async (F) => {
    const te = F.target.closest('a[href$="/openapi.json"]');
    if (!(!te || !te.href.startsWith(location.origin + "/admin/docs/"))) {
      F.preventDefault();
      try {
        await navigator.clipboard.writeText(te.href), te.dataset.copied = "true", setTimeout(() => delete te.dataset.copied, 2e3);
      } catch {
        window.prompt(Se("کپی نشانی", "Copy address"), te.href);
      }
    }
  });
  const z = document.getElementById("app"), N = document.createElement("section");
  N.className = "module-index", N.id = "registry";
  const Q = document.createElement("section");
  Q.id = "reference";
  const Y = document.createElement("nav");
  Y.className = "page-tools";
  const re = Rn.includes("owner");
  re && z.append(N, Q), z.before(Y), N.addEventListener("click", (F) => {
    const te = F.target.closest("a");
    te && /^[/]admin[/]docs[/][a-z]+$/.test(te.pathname) && !F.ctrlKey && !F.metaKey && (F.preventDefault(), location.hash = "reference-" + te.pathname.split("/").pop());
  });
  async function K() {
    if (!N.hasChildNodes()) {
      N.textContent = Se("در حال دریافت…", "Loading…");
      try {
        const F = await fetch("/admin/modules");
        if (!F.ok) throw Error();
        const te = new DOMParser().parseFromString(await F.text(), "text/html").querySelector(".module-index");
        if (!te) throw Error();
        ko(N, te);
      } catch {
        N.textContent = Se("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
      }
    }
  }
  a(), window.addEventListener("hashchange", a);
}
var Xi;
yt && ((Xi = document.getElementById("app")) == null || Xi.addEventListener("toggle", (e) => {
  var l, n, a;
  const t = e.target;
  !(t instanceof HTMLDetailsElement) || t.open || ((l = t.parentElement) == null ? void 0 : l.id) !== "app" || location.hash !== "#" + t.id || (history.replaceState(null, "", location.pathname + location.search), window.dispatchEvent(new Event("hashchange")), (n = document.querySelector(".workbar [aria-current]")) == null || n.removeAttribute("aria-current"), (a = document.querySelector('.workbar [href="#overview"]')) == null || a.setAttribute("aria-current", "page"), t.scrollIntoView({ block: "nearest" }));
}, !0));
