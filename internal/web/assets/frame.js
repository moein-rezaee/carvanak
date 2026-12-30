var Kd = Object.defineProperty;
var La = (e) => {
  throw TypeError(e);
};
var zd = (e, t, n) => t in e ? Kd(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Rt = (e, t, n) => zd(e, typeof t != "symbol" ? t + "" : t, n), Wd = (e, t, n) => t.has(e) || La("Cannot " + n);
var No = (e, t, n) => (Wd(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Va = (e, t, n) => t.has(e) ? La("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Zi(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const De = {}, ho = [], tn = () => {
}, uu = () => !1, Cr = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Qi = (e) => e.startsWith("onUpdate:"), it = Object.assign, ea = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Gd = Object.prototype.hasOwnProperty, Le = (e, t) => Gd.call(e, t), Ce = Array.isArray, go = (e) => gl(e) === "[object Map]", Po = (e) => gl(e) === "[object Set]", Ba = (e) => gl(e) === "[object Date]", Ae = (e) => typeof e == "function", tt = (e) => typeof e == "string", Wt = (e) => typeof e == "symbol", He = (e) => e !== null && typeof e == "object", cu = (e) => (He(e) || Ae(e)) && Ae(e.then) && Ae(e.catch), du = Object.prototype.toString, gl = (e) => du.call(e), Yd = (e) => gl(e).slice(8, -1), fu = (e) => gl(e) === "[object Object]", ta = (e) => tt(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Jo = /* @__PURE__ */ Zi(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), _r = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, Jd = /-\w/g, Et = _r(
  (e) => e.replace(Jd, (t) => t.slice(1).toUpperCase())
), Xd = /\B([A-Z])/g, gn = _r(
  (e) => e.replace(Xd, "-$1").toLowerCase()
), xr = _r((e) => e.charAt(0).toUpperCase() + e.slice(1)), Xo = _r(
  (e) => e ? `on${xr(e)}` : ""
), _t = (e, t) => !Object.is(e, t), Nl = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, pu = (e, t, n, o = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: o,
    value: n
  });
}, Zl = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, Zd = (e) => {
  const t = tt(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let Na;
const Sr = () => Na || (Na = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Kt(e) {
  if (Ce(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const o = e[n], l = tt(o) ? nf(o) : Kt(o);
      if (l)
        for (const r in l)
          t[r] = l[r];
    }
    return t;
  } else if (tt(e) || He(e))
    return e;
}
const Qd = /;(?![^(]*\))/g, ef = /:([^]+)/, tf = /\/\*[^]*?\*\//g;
function nf(e) {
  const t = {};
  return e.replace(tf, "").split(Qd).forEach((n) => {
    if (n) {
      const o = n.split(ef);
      o.length > 1 && (t[o[0].trim()] = o[1].trim());
    }
  }), t;
}
function lt(e) {
  let t = "";
  if (tt(e))
    t = e;
  else if (Ce(e))
    for (let n = 0; n < e.length; n++) {
      const o = lt(e[n]);
      o && (t += o + " ");
    }
  else if (He(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function Ln(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !tt(t) && (e.class = lt(t)), n && (e.style = Kt(n)), e;
}
const of = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", lf = /* @__PURE__ */ Zi(of);
function vu(e) {
  return !!e || e === "";
}
function rf(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let o = 0; n && o < e.length; o++)
    n = to(e[o], t[o]);
  return n;
}
function to(e, t) {
  if (e === t) return !0;
  let n = Ba(e), o = Ba(t);
  if (n || o)
    return n && o ? e.getTime() === t.getTime() : !1;
  if (n = Wt(e), o = Wt(t), n || o)
    return e === t;
  if (n = Ce(e), o = Ce(t), n || o)
    return n && o ? rf(e, t) : !1;
  if (n = He(e), o = He(t), n || o) {
    if (!n || !o)
      return !1;
    const l = Object.keys(e).length, r = Object.keys(t).length;
    if (l !== r)
      return !1;
    for (const i in e) {
      const a = e.hasOwnProperty(i), s = t.hasOwnProperty(i);
      if (a && !s || !a && s || !to(e[i], t[i]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function na(e, t) {
  return e.findIndex((n) => to(n, t));
}
const mu = (e) => !!(e && e.__v_isRef === !0), oe = (e) => tt(e) ? e : e == null ? "" : Ce(e) || He(e) && (e.toString === du || !Ae(e.toString)) ? mu(e) ? oe(e.value) : JSON.stringify(e, hu, 2) : String(e), hu = (e, t) => mu(t) ? hu(e, t.value) : go(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [o, l], r) => (n[Gr(o, r) + " =>"] = l, n),
    {}
  )
} : Po(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Gr(n))
} : Wt(t) ? Gr(t) : He(t) && !Ce(t) && !fu(t) ? String(t) : t, Gr = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Wt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let mt;
class gu {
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
      const n = mt;
      try {
        return mt = this, t();
      } finally {
        mt = n;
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
      let n, o;
      for (n = 0, o = this.effects.length; n < o; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, o = this.cleanups.length; n < o; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        for (n = 0, o = this.scopes.length; n < o; n++)
          this.scopes[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const l = this.parent.scopes.pop();
        l && l !== this && (this.parent.scopes[this.index] = l, l.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function yu(e) {
  return new gu(e);
}
function To() {
  return mt;
}
function $o(e, t = !1) {
  mt && mt.cleanups.push(e);
}
let Ye;
const Yr = /* @__PURE__ */ new WeakSet();
class bu {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, mt && mt.active && mt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Yr.has(this) && (Yr.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Cu(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, ja(this), _u(this);
    const t = Ye, n = zt;
    Ye = this, zt = !0;
    try {
      return this.fn();
    } finally {
      xu(this), Ye = t, zt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ra(t);
      this.deps = this.depsTail = void 0, ja(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Yr.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ci(this) && this.run();
  }
  get dirty() {
    return Ci(this);
  }
}
let wu = 0, Zo, Qo;
function Cu(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Qo, Qo = e;
    return;
  }
  e.next = Zo, Zo = e;
}
function oa() {
  wu++;
}
function la() {
  if (--wu > 0)
    return;
  if (Qo) {
    let t = Qo;
    for (Qo = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Zo; ) {
    let t = Zo;
    for (Zo = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (o) {
          e || (e = o);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function _u(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function xu(e) {
  let t, n = e.depsTail, o = n;
  for (; o; ) {
    const l = o.prevDep;
    o.version === -1 ? (o === n && (n = l), ra(o), af(o)) : t = o, o.dep.activeLink = o.prevActiveLink, o.prevActiveLink = void 0, o = l;
  }
  e.deps = t, e.depsTail = n;
}
function Ci(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Su(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Su(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === il) || (e.globalVersion = il, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ci(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Ye, o = zt;
  Ye = e, zt = !0;
  try {
    _u(e);
    const l = e.fn(e._value);
    (t.version === 0 || _t(l, e._value)) && (e.flags |= 128, e._value = l, t.version++);
  } catch (l) {
    throw t.version++, l;
  } finally {
    Ye = n, zt = o, xu(e), e.flags &= -3;
  }
}
function ra(e, t = !1) {
  const { dep: n, prevSub: o, nextSub: l } = e;
  if (o && (o.nextSub = l, e.prevSub = void 0), l && (l.prevSub = o, e.nextSub = void 0), n.subs === e && (n.subs = o, !o && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      ra(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function af(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let zt = !0;
const ku = [];
function pn() {
  ku.push(zt), zt = !1;
}
function vn() {
  const e = ku.pop();
  zt = e === void 0 ? !0 : e;
}
function ja(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = Ye;
    Ye = void 0;
    try {
      t();
    } finally {
      Ye = n;
    }
  }
}
let il = 0;
class sf {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class kr {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Ye || !zt || Ye === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Ye)
      n = this.activeLink = new sf(Ye, this), Ye.deps ? (n.prevDep = Ye.depsTail, Ye.depsTail.nextDep = n, Ye.depsTail = n) : Ye.deps = Ye.depsTail = n, Eu(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const o = n.nextDep;
      o.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = o), n.prevDep = Ye.depsTail, n.nextDep = void 0, Ye.depsTail.nextDep = n, Ye.depsTail = n, Ye.deps === n && (Ye.deps = o);
    }
    return n;
  }
  trigger(t) {
    this.version++, il++, this.notify(t);
  }
  notify(t) {
    oa();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      la();
    }
  }
}
function Eu(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let o = t.deps; o; o = o.nextDep)
        Eu(o);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Ql = /* @__PURE__ */ new WeakMap(), Qn = Symbol(
  ""
), _i = Symbol(
  ""
), al = Symbol(
  ""
);
function ht(e, t, n) {
  if (zt && Ye) {
    let o = Ql.get(e);
    o || Ql.set(e, o = /* @__PURE__ */ new Map());
    let l = o.get(n);
    l || (o.set(n, l = new kr()), l.map = o, l.key = n), l.track();
  }
}
function sn(e, t, n, o, l, r) {
  const i = Ql.get(e);
  if (!i) {
    il++;
    return;
  }
  const a = (s) => {
    s && s.trigger();
  };
  if (oa(), t === "clear")
    i.forEach(a);
  else {
    const s = Ce(e), c = s && ta(n);
    if (s && n === "length") {
      const u = Number(o);
      i.forEach((d, p) => {
        (p === "length" || p === al || !Wt(p) && p >= u) && a(d);
      });
    } else
      switch ((n !== void 0 || i.has(void 0)) && a(i.get(n)), c && a(i.get(al)), t) {
        case "add":
          s ? c && a(i.get("length")) : (a(i.get(Qn)), go(e) && a(i.get(_i)));
          break;
        case "delete":
          s || (a(i.get(Qn)), go(e) && a(i.get(_i)));
          break;
        case "set":
          go(e) && a(i.get(Qn));
          break;
      }
  }
  la();
}
function uf(e, t) {
  const n = Ql.get(e);
  return n && n.get(t);
}
function so(e) {
  const t = Fe(e);
  return t === e ? t : (ht(t, "iterate", al), Mt(e) ? t : t.map(dt));
}
function Er(e) {
  return ht(e = Fe(e), "iterate", al), e;
}
const cf = {
  __proto__: null,
  [Symbol.iterator]() {
    return Jr(this, Symbol.iterator, dt);
  },
  concat(...e) {
    return so(this).concat(
      ...e.map((t) => Ce(t) ? so(t) : t)
    );
  },
  entries() {
    return Jr(this, "entries", (e) => (e[1] = dt(e[1]), e));
  },
  every(e, t) {
    return rn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return rn(this, "filter", e, t, (n) => n.map(dt), arguments);
  },
  find(e, t) {
    return rn(this, "find", e, t, dt, arguments);
  },
  findIndex(e, t) {
    return rn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return rn(this, "findLast", e, t, dt, arguments);
  },
  findLastIndex(e, t) {
    return rn(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return rn(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Xr(this, "includes", e);
  },
  indexOf(...e) {
    return Xr(this, "indexOf", e);
  },
  join(e) {
    return so(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Xr(this, "lastIndexOf", e);
  },
  map(e, t) {
    return rn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return jo(this, "pop");
  },
  push(...e) {
    return jo(this, "push", e);
  },
  reduce(e, ...t) {
    return Ua(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ua(this, "reduceRight", e, t);
  },
  shift() {
    return jo(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return rn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return jo(this, "splice", e);
  },
  toReversed() {
    return so(this).toReversed();
  },
  toSorted(e) {
    return so(this).toSorted(e);
  },
  toSpliced(...e) {
    return so(this).toSpliced(...e);
  },
  unshift(...e) {
    return jo(this, "unshift", e);
  },
  values() {
    return Jr(this, "values", dt);
  }
};
function Jr(e, t, n) {
  const o = Er(e), l = o[t]();
  return o !== e && !Mt(e) && (l._next = l.next, l.next = () => {
    const r = l._next();
    return r.done || (r.value = n(r.value)), r;
  }), l;
}
const df = Array.prototype;
function rn(e, t, n, o, l, r) {
  const i = Er(e), a = i !== e && !Mt(e), s = i[t];
  if (s !== df[t]) {
    const d = s.apply(e, r);
    return a ? dt(d) : d;
  }
  let c = n;
  i !== e && (a ? c = function(d, p) {
    return n.call(this, dt(d), p, e);
  } : n.length > 2 && (c = function(d, p) {
    return n.call(this, d, p, e);
  }));
  const u = s.call(i, c, o);
  return a && l ? l(u) : u;
}
function Ua(e, t, n, o) {
  const l = Er(e);
  let r = n;
  return l !== e && (Mt(e) ? n.length > 3 && (r = function(i, a, s) {
    return n.call(this, i, a, s, e);
  }) : r = function(i, a, s) {
    return n.call(this, i, dt(a), s, e);
  }), l[t](r, ...o);
}
function Xr(e, t, n) {
  const o = Fe(e);
  ht(o, "iterate", al);
  const l = o[t](...n);
  return (l === -1 || l === !1) && ia(n[0]) ? (n[0] = Fe(n[0]), o[t](...n)) : l;
}
function jo(e, t, n = []) {
  pn(), oa();
  const o = Fe(e)[t].apply(e, n);
  return la(), vn(), o;
}
const ff = /* @__PURE__ */ Zi("__proto__,__v_isRef,__isVue"), Ou = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Wt)
);
function pf(e) {
  Wt(e) || (e = String(e));
  const t = Fe(this);
  return ht(t, "has", e), t.hasOwnProperty(e);
}
class Au {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, o) {
    if (n === "__v_skip") return t.__v_skip;
    const l = this._isReadonly, r = this._isShallow;
    if (n === "__v_isReactive")
      return !l;
    if (n === "__v_isReadonly")
      return l;
    if (n === "__v_isShallow")
      return r;
    if (n === "__v_raw")
      return o === (l ? r ? Fu : Ru : r ? Iu : $u).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(o) ? t : void 0;
    const i = Ce(t);
    if (!l) {
      let s;
      if (i && (s = cf[n]))
        return s;
      if (n === "hasOwnProperty")
        return pf;
    }
    const a = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      rt(t) ? t : o
    );
    if ((Wt(n) ? Ou.has(n) : ff(n)) || (l || ht(t, "get", n), r))
      return a;
    if (rt(a)) {
      const s = i && ta(n) ? a : a.value;
      return l && He(s) ? Si(s) : s;
    }
    return He(a) ? l ? Si(a) : Vn(a) : a;
  }
}
class Pu extends Au {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, o, l) {
    let r = t[n];
    if (!this._isShallow) {
      const s = Rn(r);
      if (!Mt(o) && !Rn(o) && (r = Fe(r), o = Fe(o)), !Ce(t) && rt(r) && !rt(o))
        return s || (r.value = o), !0;
    }
    const i = Ce(t) && ta(n) ? Number(n) < t.length : Le(t, n), a = Reflect.set(
      t,
      n,
      o,
      rt(t) ? t : l
    );
    return t === Fe(l) && (i ? _t(o, r) && sn(t, "set", n, o) : sn(t, "add", n, o)), a;
  }
  deleteProperty(t, n) {
    const o = Le(t, n);
    t[n];
    const l = Reflect.deleteProperty(t, n);
    return l && o && sn(t, "delete", n, void 0), l;
  }
  has(t, n) {
    const o = Reflect.has(t, n);
    return (!Wt(n) || !Ou.has(n)) && ht(t, "has", n), o;
  }
  ownKeys(t) {
    return ht(
      t,
      "iterate",
      Ce(t) ? "length" : Qn
    ), Reflect.ownKeys(t);
  }
}
class Tu extends Au {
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
const vf = /* @__PURE__ */ new Pu(), mf = /* @__PURE__ */ new Tu(), hf = /* @__PURE__ */ new Pu(!0), gf = /* @__PURE__ */ new Tu(!0), xi = (e) => e, xl = (e) => Reflect.getPrototypeOf(e);
function yf(e, t, n) {
  return function(...o) {
    const l = this.__v_raw, r = Fe(l), i = go(r), a = e === "entries" || e === Symbol.iterator && i, s = e === "keys" && i, c = l[e](...o), u = n ? xi : t ? er : dt;
    return !t && ht(
      r,
      "iterate",
      s ? _i : Qn
    ), {
      // iterator protocol
      next() {
        const { value: d, done: p } = c.next();
        return p ? { value: d, done: p } : {
          value: a ? [u(d[0]), u(d[1])] : u(d),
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
function Sl(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function bf(e, t) {
  const n = {
    get(l) {
      const r = this.__v_raw, i = Fe(r), a = Fe(l);
      e || (_t(l, a) && ht(i, "get", l), ht(i, "get", a));
      const { has: s } = xl(i), c = t ? xi : e ? er : dt;
      if (s.call(i, l))
        return c(r.get(l));
      if (s.call(i, a))
        return c(r.get(a));
      r !== i && r.get(l);
    },
    get size() {
      const l = this.__v_raw;
      return !e && ht(Fe(l), "iterate", Qn), l.size;
    },
    has(l) {
      const r = this.__v_raw, i = Fe(r), a = Fe(l);
      return e || (_t(l, a) && ht(i, "has", l), ht(i, "has", a)), l === a ? r.has(l) : r.has(l) || r.has(a);
    },
    forEach(l, r) {
      const i = this, a = i.__v_raw, s = Fe(a), c = t ? xi : e ? er : dt;
      return !e && ht(s, "iterate", Qn), a.forEach((u, d) => l.call(r, c(u), c(d), i));
    }
  };
  return it(
    n,
    e ? {
      add: Sl("add"),
      set: Sl("set"),
      delete: Sl("delete"),
      clear: Sl("clear")
    } : {
      add(l) {
        !t && !Mt(l) && !Rn(l) && (l = Fe(l));
        const r = Fe(this);
        return xl(r).has.call(r, l) || (r.add(l), sn(r, "add", l, l)), this;
      },
      set(l, r) {
        !t && !Mt(r) && !Rn(r) && (r = Fe(r));
        const i = Fe(this), { has: a, get: s } = xl(i);
        let c = a.call(i, l);
        c || (l = Fe(l), c = a.call(i, l));
        const u = s.call(i, l);
        return i.set(l, r), c ? _t(r, u) && sn(i, "set", l, r) : sn(i, "add", l, r), this;
      },
      delete(l) {
        const r = Fe(this), { has: i, get: a } = xl(r);
        let s = i.call(r, l);
        s || (l = Fe(l), s = i.call(r, l)), a && a.call(r, l);
        const c = r.delete(l);
        return s && sn(r, "delete", l, void 0), c;
      },
      clear() {
        const l = Fe(this), r = l.size !== 0, i = l.clear();
        return r && sn(
          l,
          "clear",
          void 0,
          void 0
        ), i;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((l) => {
    n[l] = yf(l, e, t);
  }), n;
}
function Or(e, t) {
  const n = bf(e, t);
  return (o, l, r) => l === "__v_isReactive" ? !e : l === "__v_isReadonly" ? e : l === "__v_raw" ? o : Reflect.get(
    Le(n, l) && l in o ? n : o,
    l,
    r
  );
}
const wf = {
  get: /* @__PURE__ */ Or(!1, !1)
}, Cf = {
  get: /* @__PURE__ */ Or(!1, !0)
}, _f = {
  get: /* @__PURE__ */ Or(!0, !1)
}, xf = {
  get: /* @__PURE__ */ Or(!0, !0)
}, $u = /* @__PURE__ */ new WeakMap(), Iu = /* @__PURE__ */ new WeakMap(), Ru = /* @__PURE__ */ new WeakMap(), Fu = /* @__PURE__ */ new WeakMap();
function Sf(e) {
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
function kf(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Sf(Yd(e));
}
function Vn(e) {
  return Rn(e) ? e : Ar(
    e,
    !1,
    vf,
    wf,
    $u
  );
}
function qu(e) {
  return Ar(
    e,
    !1,
    hf,
    Cf,
    Iu
  );
}
function Si(e) {
  return Ar(
    e,
    !0,
    mf,
    _f,
    Ru
  );
}
function Sn(e) {
  return Ar(
    e,
    !0,
    gf,
    xf,
    Fu
  );
}
function Ar(e, t, n, o, l) {
  if (!He(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = kf(e);
  if (r === 0)
    return e;
  const i = l.get(e);
  if (i)
    return i;
  const a = new Proxy(
    e,
    r === 2 ? o : n
  );
  return l.set(e, a), a;
}
function An(e) {
  return Rn(e) ? An(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Rn(e) {
  return !!(e && e.__v_isReadonly);
}
function Mt(e) {
  return !!(e && e.__v_isShallow);
}
function ia(e) {
  return e ? !!e.__v_raw : !1;
}
function Fe(e) {
  const t = e && e.__v_raw;
  return t ? Fe(t) : e;
}
function ki(e) {
  return !Le(e, "__v_skip") && Object.isExtensible(e) && pu(e, "__v_skip", !0), e;
}
const dt = (e) => He(e) ? Vn(e) : e, er = (e) => He(e) ? Si(e) : e;
function rt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function q(e) {
  return Mu(e, !1);
}
function ct(e) {
  return Mu(e, !0);
}
function Mu(e, t) {
  return rt(e) ? e : new Ef(e, t);
}
class Ef {
  constructor(t, n) {
    this.dep = new kr(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Fe(t), this._value = n ? t : dt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, o = this.__v_isShallow || Mt(t) || Rn(t);
    t = o ? t : Fe(t), _t(t, n) && (this._rawValue = t, this._value = o ? t : dt(t), this.dep.trigger());
  }
}
function Of(e) {
  e.dep && e.dep.trigger();
}
function v(e) {
  return rt(e) ? e.value : e;
}
function Xe(e) {
  return Ae(e) ? e() : v(e);
}
const Af = {
  get: (e, t, n) => t === "__v_raw" ? e : v(Reflect.get(e, t, n)),
  set: (e, t, n, o) => {
    const l = e[t];
    return rt(l) && !rt(n) ? (l.value = n, !0) : Reflect.set(e, t, n, o);
  }
};
function Du(e) {
  return An(e) ? e : new Proxy(e, Af);
}
class Pf {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new kr(), { get: o, set: l } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = o, this._set = l;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Lu(e) {
  return new Pf(e);
}
function on(e) {
  const t = Ce(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = Bu(e, n);
  return t;
}
class Tf {
  constructor(t, n, o) {
    this._object = t, this._key = n, this._defaultValue = o, this.__v_isRef = !0, this._value = void 0;
  }
  get value() {
    const t = this._object[this._key];
    return this._value = t === void 0 ? this._defaultValue : t;
  }
  set value(t) {
    this._object[this._key] = t;
  }
  get dep() {
    return uf(Fe(this._object), this._key);
  }
}
class $f {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
function Vu(e, t, n) {
  return rt(e) ? e : Ae(e) ? new $f(e) : He(e) && arguments.length > 1 ? Bu(e, t, n) : q(e);
}
function Bu(e, t, n) {
  const o = e[t];
  return rt(o) ? o : new Tf(e, t, n);
}
class If {
  constructor(t, n, o) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new kr(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = il - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = o;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Ye !== this)
      return Cu(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Su(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Rf(e, t, n = !1) {
  let o, l;
  return Ae(e) ? o = e : (o = e.get, l = e.set), new If(o, l, n);
}
const kl = {}, tr = /* @__PURE__ */ new WeakMap();
let Jn;
function Ff(e, t = !1, n = Jn) {
  if (n) {
    let o = tr.get(n);
    o || tr.set(n, o = []), o.push(e);
  }
}
function qf(e, t, n = De) {
  const { immediate: o, deep: l, once: r, scheduler: i, augmentJob: a, call: s } = n, c = (C) => l ? C : Mt(C) || l === !1 || l === 0 ? un(C, 1) : un(C);
  let u, d, p, f, m = !1, h = !1;
  if (rt(e) ? (d = () => e.value, m = Mt(e)) : An(e) ? (d = () => c(e), m = !0) : Ce(e) ? (h = !0, m = e.some((C) => An(C) || Mt(C)), d = () => e.map((C) => {
    if (rt(C))
      return C.value;
    if (An(C))
      return c(C);
    if (Ae(C))
      return s ? s(C, 2) : C();
  })) : Ae(e) ? t ? d = s ? () => s(e, 2) : e : d = () => {
    if (p) {
      pn();
      try {
        p();
      } finally {
        vn();
      }
    }
    const C = Jn;
    Jn = u;
    try {
      return s ? s(e, 3, [f]) : e(f);
    } finally {
      Jn = C;
    }
  } : d = tn, t && l) {
    const C = d, I = l === !0 ? 1 / 0 : l;
    d = () => un(C(), I);
  }
  const y = To(), b = () => {
    u.stop(), y && y.active && ea(y.effects, u);
  };
  if (r && t) {
    const C = t;
    t = (...I) => {
      C(...I), b();
    };
  }
  let _ = h ? new Array(e.length).fill(kl) : kl;
  const g = (C) => {
    if (!(!(u.flags & 1) || !u.dirty && !C))
      if (t) {
        const I = u.run();
        if (l || m || (h ? I.some((M, L) => _t(M, _[L])) : _t(I, _))) {
          p && p();
          const M = Jn;
          Jn = u;
          try {
            const L = [
              I,
              // pass undefined as the old value when it's changed for the first time
              _ === kl ? void 0 : h && _[0] === kl ? [] : _,
              f
            ];
            _ = I, s ? s(t, 3, L) : (
              // @ts-expect-error
              t(...L)
            );
          } finally {
            Jn = M;
          }
        }
      } else
        u.run();
  };
  return a && a(g), u = new bu(d), u.scheduler = i ? () => i(g, !1) : g, f = (C) => Ff(C, !1, u), p = u.onStop = () => {
    const C = tr.get(u);
    if (C) {
      if (s)
        s(C, 4);
      else
        for (const I of C) I();
      tr.delete(u);
    }
  }, t ? o ? g(!0) : _ = u.run() : i ? i(g.bind(null, !0), !0) : u.run(), b.pause = u.pause.bind(u), b.resume = u.resume.bind(u), b.stop = b, b;
}
function un(e, t = 1 / 0, n) {
  if (t <= 0 || !He(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, rt(e))
    un(e.value, t, n);
  else if (Ce(e))
    for (let o = 0; o < e.length; o++)
      un(e[o], t, n);
  else if (Po(e) || go(e))
    e.forEach((o) => {
      un(o, t, n);
    });
  else if (fu(e)) {
    for (const o in e)
      un(e[o], t, n);
    for (const o of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, o) && un(e[o], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function yl(e, t, n, o) {
  try {
    return o ? e(...o) : e();
  } catch (l) {
    Pr(l, t, n);
  }
}
function Gt(e, t, n, o) {
  if (Ae(e)) {
    const l = yl(e, t, n, o);
    return l && cu(l) && l.catch((r) => {
      Pr(r, t, n);
    }), l;
  }
  if (Ce(e)) {
    const l = [];
    for (let r = 0; r < e.length; r++)
      l.push(Gt(e[r], t, n, o));
    return l;
  }
}
function Pr(e, t, n, o = !0) {
  const l = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: i } = t && t.appContext.config || De;
  if (t) {
    let a = t.parent;
    const s = t.proxy, c = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const u = a.ec;
      if (u) {
        for (let d = 0; d < u.length; d++)
          if (u[d](e, s, c) === !1)
            return;
      }
      a = a.parent;
    }
    if (r) {
      pn(), yl(r, null, 10, [
        e,
        s,
        c
      ]), vn();
      return;
    }
  }
  Mf(e, n, l, o, i);
}
function Mf(e, t, n, o = !0, l = !1) {
  if (l)
    throw e;
  console.error(e);
}
const xt = [];
let Qt = -1;
const yo = [];
let kn = null, fo = 0;
const Nu = /* @__PURE__ */ Promise.resolve();
let nr = null;
function We(e) {
  const t = nr || Nu;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Df(e) {
  let t = Qt + 1, n = xt.length;
  for (; t < n; ) {
    const o = t + n >>> 1, l = xt[o], r = sl(l);
    r < e || r === e && l.flags & 2 ? t = o + 1 : n = o;
  }
  return t;
}
function aa(e) {
  if (!(e.flags & 1)) {
    const t = sl(e), n = xt[xt.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= sl(n) ? xt.push(e) : xt.splice(Df(t), 0, e), e.flags |= 1, ju();
  }
}
function ju() {
  nr || (nr = Nu.then(Hu));
}
function Lf(e) {
  Ce(e) ? yo.push(...e) : kn && e.id === -1 ? kn.splice(fo + 1, 0, e) : e.flags & 1 || (yo.push(e), e.flags |= 1), ju();
}
function Ha(e, t, n = Qt + 1) {
  for (; n < xt.length; n++) {
    const o = xt[n];
    if (o && o.flags & 2) {
      if (e && o.id !== e.uid)
        continue;
      xt.splice(n, 1), n--, o.flags & 4 && (o.flags &= -2), o(), o.flags & 4 || (o.flags &= -2);
    }
  }
}
function Uu(e) {
  if (yo.length) {
    const t = [...new Set(yo)].sort(
      (n, o) => sl(n) - sl(o)
    );
    if (yo.length = 0, kn) {
      kn.push(...t);
      return;
    }
    for (kn = t, fo = 0; fo < kn.length; fo++) {
      const n = kn[fo];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    kn = null, fo = 0;
  }
}
const sl = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Hu(e) {
  try {
    for (Qt = 0; Qt < xt.length; Qt++) {
      const t = xt[Qt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), yl(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Qt < xt.length; Qt++) {
      const t = xt[Qt];
      t && (t.flags &= -2);
    }
    Qt = -1, xt.length = 0, Uu(), nr = null, (xt.length || yo.length) && Hu();
  }
}
let ft = null, Ku = null;
function or(e) {
  const t = ft;
  return ft = e, Ku = e && e.type.__scopeId || null, t;
}
function P(e, t = ft, n) {
  if (!t || e._n)
    return e;
  const o = (...l) => {
    o._d && ir(-1);
    const r = or(t);
    let i;
    try {
      i = e(...l);
    } finally {
      or(r), o._d && ir(1);
    }
    return i;
  };
  return o._n = !0, o._c = !0, o._d = !0, o;
}
function St(e, t) {
  if (ft === null)
    return e;
  const n = Dr(ft), o = e.dirs || (e.dirs = []);
  for (let l = 0; l < t.length; l++) {
    let [r, i, a, s = De] = t[l];
    r && (Ae(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && un(i), o.push({
      dir: r,
      instance: n,
      value: i,
      oldValue: void 0,
      arg: a,
      modifiers: s
    }));
  }
  return e;
}
function Kn(e, t, n, o) {
  const l = e.dirs, r = t && t.dirs;
  for (let i = 0; i < l.length; i++) {
    const a = l[i];
    r && (a.oldValue = r[i].value);
    let s = a.dir[o];
    s && (pn(), Gt(s, n, 8, [
      e.el,
      a,
      e,
      t
    ]), vn());
  }
}
const zu = Symbol("_vte"), Vf = (e) => e.__isTeleport, el = (e) => e && (e.disabled || e.disabled === ""), Ka = (e) => e && (e.defer || e.defer === ""), za = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Wa = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Ei = (e, t) => {
  const n = e && e.to;
  return tt(n) ? t ? t(n) : null : n;
}, Wu = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, o, l, r, i, a, s, c) {
    const {
      mc: u,
      pc: d,
      pbc: p,
      o: { insert: f, querySelector: m, createText: h, createComment: y }
    } = c, b = el(t.props);
    let { shapeFlag: _, children: g, dynamicChildren: C } = t;
    if (e == null) {
      const I = t.el = h(""), M = t.anchor = h("");
      f(I, n, o), f(M, n, o);
      const L = (x, D) => {
        _ & 16 && u(
          g,
          x,
          D,
          l,
          r,
          i,
          a,
          s
        );
      }, j = () => {
        const x = t.target = Ei(t.props, m), D = Gu(x, t, h, f);
        x && (i !== "svg" && za(x) ? i = "svg" : i !== "mathml" && Wa(x) && (i = "mathml"), l && l.isCE && (l.ce._teleportTargets || (l.ce._teleportTargets = /* @__PURE__ */ new Set())).add(x), b || (L(x, D), jl(t, !1)));
      };
      b && (L(n, M), jl(t, !0)), Ka(t.props) ? (t.el.__isMounted = !1, wt(() => {
        j(), delete t.el.__isMounted;
      }, r)) : j();
    } else {
      if (Ka(t.props) && e.el.__isMounted === !1) {
        wt(() => {
          Wu.process(
            e,
            t,
            n,
            o,
            l,
            r,
            i,
            a,
            s,
            c
          );
        }, r);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const I = t.anchor = e.anchor, M = t.target = e.target, L = t.targetAnchor = e.targetAnchor, j = el(e.props), x = j ? n : M, D = j ? I : L;
      if (i === "svg" || za(M) ? i = "svg" : (i === "mathml" || Wa(M)) && (i = "mathml"), C ? (p(
        e.dynamicChildren,
        C,
        x,
        l,
        r,
        i,
        a
      ), pa(e, t, !0)) : s || d(
        e,
        t,
        x,
        D,
        l,
        r,
        i,
        a,
        !1
      ), b)
        j ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : El(
          t,
          n,
          I,
          c,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ee = t.target = Ei(
          t.props,
          m
        );
        ee && El(
          t,
          ee,
          null,
          c,
          0
        );
      } else j && El(
        t,
        M,
        L,
        c,
        1
      );
      jl(t, b);
    }
  },
  remove(e, t, n, { um: o, o: { remove: l } }, r) {
    const {
      shapeFlag: i,
      children: a,
      anchor: s,
      targetStart: c,
      targetAnchor: u,
      target: d,
      props: p
    } = e;
    if (d && (l(c), l(u)), r && l(s), i & 16) {
      const f = r || !el(p);
      for (let m = 0; m < a.length; m++) {
        const h = a[m];
        o(
          h,
          t,
          n,
          f,
          !!h.dynamicChildren
        );
      }
    }
  },
  move: El,
  hydrate: Bf
};
function El(e, t, n, { o: { insert: o }, m: l }, r = 2) {
  r === 0 && o(e.targetAnchor, t, n);
  const { el: i, anchor: a, shapeFlag: s, children: c, props: u } = e, d = r === 2;
  if (d && o(i, t, n), (!d || el(u)) && s & 16)
    for (let p = 0; p < c.length; p++)
      l(
        c[p],
        t,
        n,
        2
      );
  d && o(a, t, n);
}
function Bf(e, t, n, o, l, r, {
  o: { nextSibling: i, parentNode: a, querySelector: s, insert: c, createText: u }
}, d) {
  function p(h, y, b, _) {
    y.anchor = d(
      i(h),
      y,
      a(h),
      n,
      o,
      l,
      r
    ), y.targetStart = b, y.targetAnchor = _;
  }
  const f = t.target = Ei(
    t.props,
    s
  ), m = el(t.props);
  if (f) {
    const h = f._lpa || f.firstChild;
    if (t.shapeFlag & 16)
      if (m)
        p(
          e,
          t,
          h,
          h && i(h)
        );
      else {
        t.anchor = i(e);
        let y = h;
        for (; y; ) {
          if (y && y.nodeType === 8) {
            if (y.data === "teleport start anchor")
              t.targetStart = y;
            else if (y.data === "teleport anchor") {
              t.targetAnchor = y, f._lpa = t.targetAnchor && i(t.targetAnchor);
              break;
            }
          }
          y = i(y);
        }
        t.targetAnchor || Gu(f, t, u, c), d(
          h && i(h),
          t,
          f,
          n,
          o,
          l,
          r
        );
      }
    jl(t, m);
  } else m && t.shapeFlag & 16 && p(e, t, e, i(e));
  return t.anchor && i(t.anchor);
}
const sa = Wu;
function jl(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let o, l;
    for (t ? (o = e.el, l = e.anchor) : (o = e.targetStart, l = e.targetAnchor); o && o !== l; )
      o.nodeType === 1 && o.setAttribute("data-v-owner", n.uid), o = o.nextSibling;
    n.ut();
  }
}
function Gu(e, t, n, o) {
  const l = t.targetStart = n(""), r = t.targetAnchor = n("");
  return l[zu] = r, e && (o(l, e), o(r, e)), r;
}
const Xn = Symbol("_leaveCb"), Ol = Symbol("_enterCb");
function Nf() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return Ge(() => {
    e.isMounted = !0;
  }), Tt(() => {
    e.isUnmounting = !0;
  }), e;
}
const Ft = [Function, Array], jf = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: Ft,
  onEnter: Ft,
  onAfterEnter: Ft,
  onEnterCancelled: Ft,
  // leave
  onBeforeLeave: Ft,
  onLeave: Ft,
  onAfterLeave: Ft,
  onLeaveCancelled: Ft,
  // appear
  onBeforeAppear: Ft,
  onAppear: Ft,
  onAfterAppear: Ft,
  onAppearCancelled: Ft
};
function Uf(e, t) {
  const { leavingVNodes: n } = e;
  let o = n.get(t.type);
  return o || (o = /* @__PURE__ */ Object.create(null), n.set(t.type, o)), o;
}
function Oi(e, t, n, o, l) {
  const {
    appear: r,
    mode: i,
    persisted: a = !1,
    onBeforeEnter: s,
    onEnter: c,
    onAfterEnter: u,
    onEnterCancelled: d,
    onBeforeLeave: p,
    onLeave: f,
    onAfterLeave: m,
    onLeaveCancelled: h,
    onBeforeAppear: y,
    onAppear: b,
    onAfterAppear: _,
    onAppearCancelled: g
  } = t, C = String(e.key), I = Uf(n, e), M = (x, D) => {
    x && Gt(
      x,
      o,
      9,
      D
    );
  }, L = (x, D) => {
    const ee = D[1];
    M(x, D), Ce(x) ? x.every((U) => U.length <= 1) && ee() : x.length <= 1 && ee();
  }, j = {
    mode: i,
    persisted: a,
    beforeEnter(x) {
      let D = s;
      if (!n.isMounted)
        if (r)
          D = y || s;
        else
          return;
      x[Xn] && x[Xn](
        !0
        /* cancelled */
      );
      const ee = I[C];
      ee && po(e, ee) && ee.el[Xn] && ee.el[Xn](), M(D, [x]);
    },
    enter(x) {
      let D = c, ee = u, U = d;
      if (!n.isMounted)
        if (r)
          D = b || c, ee = _ || u, U = g || d;
        else
          return;
      let re = !1;
      const V = x[Ol] = (T) => {
        re || (re = !0, T ? M(U, [x]) : M(ee, [x]), j.delayedLeave && j.delayedLeave(), x[Ol] = void 0);
      };
      D ? L(D, [x, V]) : V();
    },
    leave(x, D) {
      const ee = String(e.key);
      if (x[Ol] && x[Ol](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return D();
      M(p, [x]);
      let U = !1;
      const re = x[Xn] = (V) => {
        U || (U = !0, D(), V ? M(h, [x]) : M(m, [x]), x[Xn] = void 0, I[ee] === e && delete I[ee]);
      };
      I[ee] = e, f ? L(f, [x, re]) : re();
    },
    clone(x) {
      return Oi(
        x,
        t,
        n,
        o
      );
    }
  };
  return j;
}
function ul(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, ul(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function Yu(e, t = !1, n) {
  let o = [], l = 0;
  for (let r = 0; r < e.length; r++) {
    let i = e[r];
    const a = n == null ? i.key : String(n) + String(i.key != null ? i.key : r);
    i.type === pe ? (i.patchFlag & 128 && l++, o = o.concat(
      Yu(i.children, t, a)
    )) : (t || i.type !== Yt) && o.push(a != null ? qn(i, { key: a }) : i);
  }
  if (l > 1)
    for (let r = 0; r < o.length; r++)
      o[r].patchFlag = -2;
  return o;
}
// @__NO_SIDE_EFFECTS__
function ve(e, t) {
  return Ae(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    it({ name: e.name }, t, { setup: e })
  ) : e;
}
function Tr() {
  const e = st();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Ju(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const lr = /* @__PURE__ */ new WeakMap();
function tl(e, t, n, o, l = !1) {
  if (Ce(e)) {
    e.forEach(
      (m, h) => tl(
        m,
        t && (Ce(t) ? t[h] : t),
        n,
        o,
        l
      )
    );
    return;
  }
  if (bo(o) && !l) {
    o.shapeFlag & 512 && o.type.__asyncResolved && o.component.subTree.component && tl(e, t, n, o.component.subTree);
    return;
  }
  const r = o.shapeFlag & 4 ? Dr(o.component) : o.el, i = l ? null : r, { i: a, r: s } = e, c = t && t.r, u = a.refs === De ? a.refs = {} : a.refs, d = a.setupState, p = Fe(d), f = d === De ? uu : (m) => Le(p, m);
  if (c != null && c !== s) {
    if (Ga(t), tt(c))
      u[c] = null, f(c) && (d[c] = null);
    else if (rt(c)) {
      c.value = null;
      const m = t;
      m.k && (u[m.k] = null);
    }
  }
  if (Ae(s))
    yl(s, a, 12, [i, u]);
  else {
    const m = tt(s), h = rt(s);
    if (m || h) {
      const y = () => {
        if (e.f) {
          const b = m ? f(s) ? d[s] : u[s] : s.value;
          if (l)
            Ce(b) && ea(b, r);
          else if (Ce(b))
            b.includes(r) || b.push(r);
          else if (m)
            u[s] = [r], f(s) && (d[s] = u[s]);
          else {
            const _ = [r];
            s.value = _, e.k && (u[e.k] = _);
          }
        } else m ? (u[s] = i, f(s) && (d[s] = i)) : h && (s.value = i, e.k && (u[e.k] = i));
      };
      if (i) {
        const b = () => {
          y(), lr.delete(e);
        };
        b.id = -1, lr.set(e, b), wt(b, n);
      } else
        Ga(e), y();
    }
  }
}
function Ga(e) {
  const t = lr.get(e);
  t && (t.flags |= 8, lr.delete(e));
}
Sr().requestIdleCallback;
Sr().cancelIdleCallback;
const bo = (e) => !!e.type.__asyncLoader, Xu = (e) => e.type.__isKeepAlive;
function ua(e, t) {
  Zu(e, "a", t);
}
function ca(e, t) {
  Zu(e, "da", t);
}
function Zu(e, t, n = gt) {
  const o = e.__wdc || (e.__wdc = () => {
    let l = n;
    for (; l; ) {
      if (l.isDeactivated)
        return;
      l = l.parent;
    }
    return e();
  });
  if ($r(t, o, n), n) {
    let l = n.parent;
    for (; l && l.parent; )
      Xu(l.parent.vnode) && Hf(o, t, n, l), l = l.parent;
  }
}
function Hf(e, t, n, o) {
  const l = $r(
    t,
    e,
    o,
    !0
    /* prepend */
  );
  At(() => {
    ea(o[t], l);
  }, n);
}
function $r(e, t, n = gt, o = !1) {
  if (n) {
    const l = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...i) => {
      pn();
      const a = Cl(n), s = Gt(t, n, e, i);
      return a(), vn(), s;
    });
    return o ? l.unshift(r) : l.push(r), r;
  }
}
const yn = (e) => (t, n = gt) => {
  (!fl || e === "sp") && $r(e, (...o) => t(...o), n);
}, Qu = yn("bm"), Ge = yn("m"), Ir = yn(
  "bu"
), Fn = yn("u"), Tt = yn(
  "bum"
), At = yn("um"), Kf = yn(
  "sp"
), zf = yn("rtg"), Wf = yn("rtc");
function Gf(e, t = gt) {
  $r("ec", e, t);
}
const Yf = "components", ec = Symbol.for("v-ndc");
function Rr(e) {
  return tt(e) ? Jf(Yf, e, !1) || e : e || ec;
}
function Jf(e, t, n = !0, o = !1) {
  const l = ft || gt;
  if (l) {
    const r = l.type;
    {
      const a = Dp(
        r,
        !1
      );
      if (a && (a === t || a === Et(t) || a === xr(Et(t))))
        return r;
    }
    const i = (
      // local registration
      // check instance[type] first which is resolved for options API
      Ya(l[e] || r[e], t) || // global registration
      Ya(l.appContext[e], t)
    );
    return !i && o ? r : i;
  }
}
function Ya(e, t) {
  return e && (e[t] || e[Et(t)] || e[xr(Et(t))]);
}
function Ve(e, t, n, o) {
  let l;
  const r = n, i = Ce(e);
  if (i || tt(e)) {
    const a = i && An(e);
    let s = !1, c = !1;
    a && (s = !Mt(e), c = Rn(e), e = Er(e)), l = new Array(e.length);
    for (let u = 0, d = e.length; u < d; u++)
      l[u] = t(
        s ? c ? er(dt(e[u])) : dt(e[u]) : e[u],
        u,
        void 0,
        r
      );
  } else if (typeof e == "number") {
    l = new Array(e);
    for (let a = 0; a < e; a++)
      l[a] = t(a + 1, a, void 0, r);
  } else if (He(e))
    if (e[Symbol.iterator])
      l = Array.from(
        e,
        (a, s) => t(a, s, void 0, r)
      );
    else {
      const a = Object.keys(e);
      l = new Array(a.length);
      for (let s = 0, c = a.length; s < c; s++) {
        const u = a[s];
        l[s] = t(e[u], u, s, r);
      }
    }
  else
    l = [];
  return l;
}
function ie(e, t, n = {}, o, l) {
  if (ft.ce || ft.parent && bo(ft.parent) && ft.parent.ce) {
    const c = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), w(), K(
      pe,
      null,
      [N("slot", n, o && o())],
      c ? -2 : 64
    );
  }
  let r = e[t];
  r && r._c && (r._d = !1), w();
  const i = r && tc(r(n)), a = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  i && i.key, s = K(
    pe,
    {
      key: (a && !Wt(a) ? a : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!i && o ? "_fb" : "")
    },
    i || (o ? o() : []),
    i && e._ === 1 ? 64 : -2
  );
  return s.scopeId && (s.slotScopeIds = [s.scopeId + "-s"]), r && r._c && (r._d = !0), s;
}
function tc(e) {
  return e.some((t) => dl(t) ? !(t.type === Yt || t.type === pe && !tc(t.children)) : !0) ? e : null;
}
function Xf(e, t) {
  const n = {};
  for (const o in e)
    n[Xo(o)] = e[o];
  return n;
}
const Ai = (e) => e ? _c(e) ? Dr(e) : Ai(e.parent) : null, nl = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ it(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Ai(e.parent),
    $root: (e) => Ai(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => lc(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      aa(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = We.bind(e.proxy)),
    $watch: (e) => wp.bind(e)
  })
), Zr = (e, t) => e !== De && !e.__isScriptSetup && Le(e, t), Zf = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: o, data: l, props: r, accessCache: i, type: a, appContext: s } = e;
    let c;
    if (t[0] !== "$") {
      const f = i[t];
      if (f !== void 0)
        switch (f) {
          case 1:
            return o[t];
          case 2:
            return l[t];
          case 4:
            return n[t];
          case 3:
            return r[t];
        }
      else {
        if (Zr(o, t))
          return i[t] = 1, o[t];
        if (l !== De && Le(l, t))
          return i[t] = 2, l[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (c = e.propsOptions[0]) && Le(c, t)
        )
          return i[t] = 3, r[t];
        if (n !== De && Le(n, t))
          return i[t] = 4, n[t];
        Pi && (i[t] = 0);
      }
    }
    const u = nl[t];
    let d, p;
    if (u)
      return t === "$attrs" && ht(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (d = a.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== De && Le(n, t))
      return i[t] = 4, n[t];
    if (
      // global properties
      p = s.config.globalProperties, Le(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, n) {
    const { data: o, setupState: l, ctx: r } = e;
    return Zr(l, t) ? (l[t] = n, !0) : o !== De && Le(o, t) ? (o[t] = n, !0) : Le(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: o, appContext: l, propsOptions: r, type: i }
  }, a) {
    let s, c;
    return !!(n[a] || e !== De && a[0] !== "$" && Le(e, a) || Zr(t, a) || (s = r[0]) && Le(s, a) || Le(o, a) || Le(nl, a) || Le(l.config.globalProperties, a) || (c = i.__cssModules) && c[a]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Le(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Qf() {
  return nc().slots;
}
function Fr() {
  return nc().attrs;
}
function nc(e) {
  const t = st();
  return t.setupContext || (t.setupContext = Sc(t));
}
function cl(e) {
  return Ce(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function ep(e, t) {
  const n = cl(e);
  for (const o in t) {
    if (o.startsWith("__skip")) continue;
    let l = n[o];
    l ? Ce(l) || Ae(l) ? l = n[o] = { type: l, default: t[o] } : l.default = t[o] : l === null && (l = n[o] = { default: t[o] }), l && t[`__skip_${o}`] && (l.skipFactory = !0);
  }
  return n;
}
function Ot(e, t) {
  return !e || !t ? e || t : Ce(e) && Ce(t) ? e.concat(t) : it({}, cl(e), cl(t));
}
let Pi = !0;
function tp(e) {
  const t = lc(e), n = e.proxy, o = e.ctx;
  Pi = !1, t.beforeCreate && Ja(t.beforeCreate, e, "bc");
  const {
    // state
    data: l,
    computed: r,
    methods: i,
    watch: a,
    provide: s,
    inject: c,
    // lifecycle
    created: u,
    beforeMount: d,
    mounted: p,
    beforeUpdate: f,
    updated: m,
    activated: h,
    deactivated: y,
    beforeDestroy: b,
    beforeUnmount: _,
    destroyed: g,
    unmounted: C,
    render: I,
    renderTracked: M,
    renderTriggered: L,
    errorCaptured: j,
    serverPrefetch: x,
    // public API
    expose: D,
    inheritAttrs: ee,
    // assets
    components: U,
    directives: re,
    filters: V
  } = t;
  if (c && np(c, o, null), i)
    for (const F in i) {
      const R = i[F];
      Ae(R) && (o[F] = R.bind(n));
    }
  if (l) {
    const F = l.call(n, n);
    He(F) && (e.data = Vn(F));
  }
  if (Pi = !0, r)
    for (const F in r) {
      const R = r[F], J = Ae(R) ? R.bind(n, n) : Ae(R.get) ? R.get.bind(n, n) : tn, G = !Ae(R) && Ae(R.set) ? R.set.bind(n) : tn, he = A({
        get: J,
        set: G
      });
      Object.defineProperty(o, F, {
        enumerable: !0,
        configurable: !0,
        get: () => he.value,
        set: (xe) => he.value = xe
      });
    }
  if (a)
    for (const F in a)
      oc(a[F], o, n, F);
  if (s) {
    const F = Ae(s) ? s.call(n) : s;
    Reflect.ownKeys(F).forEach((R) => {
      bl(R, F[R]);
    });
  }
  u && Ja(u, e, "c");
  function E(F, R) {
    Ce(R) ? R.forEach((J) => F(J.bind(n))) : R && F(R.bind(n));
  }
  if (E(Qu, d), E(Ge, p), E(Ir, f), E(Fn, m), E(ua, h), E(ca, y), E(Gf, j), E(Wf, M), E(zf, L), E(Tt, _), E(At, C), E(Kf, x), Ce(D))
    if (D.length) {
      const F = e.exposed || (e.exposed = {});
      D.forEach((R) => {
        Object.defineProperty(F, R, {
          get: () => n[R],
          set: (J) => n[R] = J,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  I && e.render === tn && (e.render = I), ee != null && (e.inheritAttrs = ee), U && (e.components = U), re && (e.directives = re), x && Ju(e);
}
function np(e, t, n = tn) {
  Ce(e) && (e = Ti(e));
  for (const o in e) {
    const l = e[o];
    let r;
    He(l) ? "default" in l ? r = dn(
      l.from || o,
      l.default,
      !0
    ) : r = dn(l.from || o) : r = dn(l), rt(r) ? Object.defineProperty(t, o, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (i) => r.value = i
    }) : t[o] = r;
  }
}
function Ja(e, t, n) {
  Gt(
    Ce(e) ? e.map((o) => o.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function oc(e, t, n, o) {
  let l = o.includes(".") ? hc(n, o) : () => n[o];
  if (tt(e)) {
    const r = t[e];
    Ae(r) && fe(l, r);
  } else if (Ae(e))
    fe(l, e.bind(n));
  else if (He(e))
    if (Ce(e))
      e.forEach((r) => oc(r, t, n, o));
    else {
      const r = Ae(e.handler) ? e.handler.bind(n) : t[e.handler];
      Ae(r) && fe(l, r, e);
    }
}
function lc(e) {
  const t = e.type, { mixins: n, extends: o } = t, {
    mixins: l,
    optionsCache: r,
    config: { optionMergeStrategies: i }
  } = e.appContext, a = r.get(t);
  let s;
  return a ? s = a : !l.length && !n && !o ? s = t : (s = {}, l.length && l.forEach(
    (c) => rr(s, c, i, !0)
  ), rr(s, t, i)), He(t) && r.set(t, s), s;
}
function rr(e, t, n, o = !1) {
  const { mixins: l, extends: r } = t;
  r && rr(e, r, n, !0), l && l.forEach(
    (i) => rr(e, i, n, !0)
  );
  for (const i in t)
    if (!(o && i === "expose")) {
      const a = op[i] || n && n[i];
      e[i] = a ? a(e[i], t[i]) : t[i];
    }
  return e;
}
const op = {
  data: Xa,
  props: Za,
  emits: Za,
  // objects
  methods: Wo,
  computed: Wo,
  // lifecycle
  beforeCreate: bt,
  created: bt,
  beforeMount: bt,
  mounted: bt,
  beforeUpdate: bt,
  updated: bt,
  beforeDestroy: bt,
  beforeUnmount: bt,
  destroyed: bt,
  unmounted: bt,
  activated: bt,
  deactivated: bt,
  errorCaptured: bt,
  serverPrefetch: bt,
  // assets
  components: Wo,
  directives: Wo,
  // watch
  watch: rp,
  // provide / inject
  provide: Xa,
  inject: lp
};
function Xa(e, t) {
  return t ? e ? function() {
    return it(
      Ae(e) ? e.call(this, this) : e,
      Ae(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function lp(e, t) {
  return Wo(Ti(e), Ti(t));
}
function Ti(e) {
  if (Ce(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function bt(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Wo(e, t) {
  return e ? it(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Za(e, t) {
  return e ? Ce(e) && Ce(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : it(
    /* @__PURE__ */ Object.create(null),
    cl(e),
    cl(t ?? {})
  ) : t;
}
function rp(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = it(/* @__PURE__ */ Object.create(null), e);
  for (const o in t)
    n[o] = bt(e[o], t[o]);
  return n;
}
function rc() {
  return {
    app: null,
    config: {
      isNativeTag: uu,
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
let ip = 0;
function ap(e, t) {
  return function(o, l = null) {
    Ae(o) || (o = it({}, o)), l != null && !He(l) && (l = null);
    const r = rc(), i = /* @__PURE__ */ new WeakSet(), a = [];
    let s = !1;
    const c = r.app = {
      _uid: ip++,
      _component: o,
      _props: l,
      _container: null,
      _context: r,
      _instance: null,
      version: Bp,
      get config() {
        return r.config;
      },
      set config(u) {
      },
      use(u, ...d) {
        return i.has(u) || (u && Ae(u.install) ? (i.add(u), u.install(c, ...d)) : Ae(u) && (i.add(u), u(c, ...d))), c;
      },
      mixin(u) {
        return r.mixins.includes(u) || r.mixins.push(u), c;
      },
      component(u, d) {
        return d ? (r.components[u] = d, c) : r.components[u];
      },
      directive(u, d) {
        return d ? (r.directives[u] = d, c) : r.directives[u];
      },
      mount(u, d, p) {
        if (!s) {
          const f = c._ceVNode || N(o, l);
          return f.appContext = r, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(f, u, p), s = !0, c._container = u, u.__vue_app__ = c, Dr(f.component);
        }
      },
      onUnmount(u) {
        a.push(u);
      },
      unmount() {
        s && (Gt(
          a,
          c._instance,
          16
        ), e(null, c._container), delete c._container.__vue_app__);
      },
      provide(u, d) {
        return r.provides[u] = d, c;
      },
      runWithContext(u) {
        const d = wo;
        wo = c;
        try {
          return u();
        } finally {
          wo = d;
        }
      }
    };
    return c;
  };
}
let wo = null;
function bl(e, t) {
  if (gt) {
    let n = gt.provides;
    const o = gt.parent && gt.parent.provides;
    o === n && (n = gt.provides = Object.create(o)), n[e] = t;
  }
}
function dn(e, t, n = !1) {
  const o = st();
  if (o || wo) {
    let l = wo ? wo._context.provides : o ? o.parent == null || o.ce ? o.vnode.appContext && o.vnode.appContext.provides : o.parent.provides : void 0;
    if (l && e in l)
      return l[e];
    if (arguments.length > 1)
      return n && Ae(t) ? t.call(o && o.proxy) : t;
  }
}
const ic = {}, ac = () => Object.create(ic), sc = (e) => Object.getPrototypeOf(e) === ic;
function sp(e, t, n, o = !1) {
  const l = {}, r = ac();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), uc(e, t, l, r);
  for (const i in e.propsOptions[0])
    i in l || (l[i] = void 0);
  n ? e.props = o ? l : qu(l) : e.type.props ? e.props = l : e.props = r, e.attrs = r;
}
function up(e, t, n, o) {
  const {
    props: l,
    attrs: r,
    vnode: { patchFlag: i }
  } = e, a = Fe(l), [s] = e.propsOptions;
  let c = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (o || i > 0) && !(i & 16)
  ) {
    if (i & 8) {
      const u = e.vnode.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        let p = u[d];
        if (qr(e.emitsOptions, p))
          continue;
        const f = t[p];
        if (s)
          if (Le(r, p))
            f !== r[p] && (r[p] = f, c = !0);
          else {
            const m = Et(p);
            l[m] = $i(
              s,
              a,
              m,
              f,
              e,
              !1
            );
          }
        else
          f !== r[p] && (r[p] = f, c = !0);
      }
    }
  } else {
    uc(e, t, l, r) && (c = !0);
    let u;
    for (const d in a)
      (!t || // for camelCase
      !Le(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = gn(d)) === d || !Le(t, u))) && (s ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[u] !== void 0) && (l[d] = $i(
        s,
        a,
        d,
        void 0,
        e,
        !0
      )) : delete l[d]);
    if (r !== a)
      for (const d in r)
        (!t || !Le(t, d)) && (delete r[d], c = !0);
  }
  c && sn(e.attrs, "set", "");
}
function uc(e, t, n, o) {
  const [l, r] = e.propsOptions;
  let i = !1, a;
  if (t)
    for (let s in t) {
      if (Jo(s))
        continue;
      const c = t[s];
      let u;
      l && Le(l, u = Et(s)) ? !r || !r.includes(u) ? n[u] = c : (a || (a = {}))[u] = c : qr(e.emitsOptions, s) || (!(s in o) || c !== o[s]) && (o[s] = c, i = !0);
    }
  if (r) {
    const s = Fe(n), c = a || De;
    for (let u = 0; u < r.length; u++) {
      const d = r[u];
      n[d] = $i(
        l,
        s,
        d,
        c[d],
        e,
        !Le(c, d)
      );
    }
  }
  return i;
}
function $i(e, t, n, o, l, r) {
  const i = e[n];
  if (i != null) {
    const a = Le(i, "default");
    if (a && o === void 0) {
      const s = i.default;
      if (i.type !== Function && !i.skipFactory && Ae(s)) {
        const { propsDefaults: c } = l;
        if (n in c)
          o = c[n];
        else {
          const u = Cl(l);
          o = c[n] = s.call(
            null,
            t
          ), u();
        }
      } else
        o = s;
      l.ce && l.ce._setProp(n, o);
    }
    i[
      0
      /* shouldCast */
    ] && (r && !a ? o = !1 : i[
      1
      /* shouldCastTrue */
    ] && (o === "" || o === gn(n)) && (o = !0));
  }
  return o;
}
const cp = /* @__PURE__ */ new WeakMap();
function cc(e, t, n = !1) {
  const o = n ? cp : t.propsCache, l = o.get(e);
  if (l)
    return l;
  const r = e.props, i = {}, a = [];
  let s = !1;
  if (!Ae(e)) {
    const u = (d) => {
      s = !0;
      const [p, f] = cc(d, t, !0);
      it(i, p), f && a.push(...f);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!r && !s)
    return He(e) && o.set(e, ho), ho;
  if (Ce(r))
    for (let u = 0; u < r.length; u++) {
      const d = Et(r[u]);
      Qa(d) && (i[d] = De);
    }
  else if (r)
    for (const u in r) {
      const d = Et(u);
      if (Qa(d)) {
        const p = r[u], f = i[d] = Ce(p) || Ae(p) ? { type: p } : it({}, p), m = f.type;
        let h = !1, y = !0;
        if (Ce(m))
          for (let b = 0; b < m.length; ++b) {
            const _ = m[b], g = Ae(_) && _.name;
            if (g === "Boolean") {
              h = !0;
              break;
            } else g === "String" && (y = !1);
          }
        else
          h = Ae(m) && m.name === "Boolean";
        f[
          0
          /* shouldCast */
        ] = h, f[
          1
          /* shouldCastTrue */
        ] = y, (h || Le(f, "default")) && a.push(d);
      }
    }
  const c = [i, a];
  return He(e) && o.set(e, c), c;
}
function Qa(e) {
  return e[0] !== "$" && !Jo(e);
}
const da = (e) => e === "_" || e === "_ctx" || e === "$stable", fa = (e) => Ce(e) ? e.map(en) : [en(e)], dp = (e, t, n) => {
  if (t._n)
    return t;
  const o = P((...l) => fa(t(...l)), n);
  return o._c = !1, o;
}, dc = (e, t, n) => {
  const o = e._ctx;
  for (const l in e) {
    if (da(l)) continue;
    const r = e[l];
    if (Ae(r))
      t[l] = dp(l, r, o);
    else if (r != null) {
      const i = fa(r);
      t[l] = () => i;
    }
  }
}, fc = (e, t) => {
  const n = fa(t);
  e.slots.default = () => n;
}, pc = (e, t, n) => {
  for (const o in t)
    (n || !da(o)) && (e[o] = t[o]);
}, fp = (e, t, n) => {
  const o = e.slots = ac();
  if (e.vnode.shapeFlag & 32) {
    const l = t._;
    l ? (pc(o, t, n), n && pu(o, "_", l, !0)) : dc(t, o);
  } else t && fc(e, t);
}, pp = (e, t, n) => {
  const { vnode: o, slots: l } = e;
  let r = !0, i = De;
  if (o.shapeFlag & 32) {
    const a = t._;
    a ? n && a === 1 ? r = !1 : pc(l, t, n) : (r = !t.$stable, dc(t, l)), i = t;
  } else t && (fc(e, t), i = { default: 1 });
  if (r)
    for (const a in l)
      !da(a) && i[a] == null && delete l[a];
}, wt = Op;
function vp(e) {
  return mp(e);
}
function mp(e, t) {
  const n = Sr();
  n.__VUE__ = !0;
  const {
    insert: o,
    remove: l,
    patchProp: r,
    createElement: i,
    createText: a,
    createComment: s,
    setText: c,
    setElementText: u,
    parentNode: d,
    nextSibling: p,
    setScopeId: f = tn,
    insertStaticContent: m
  } = e, h = (S, k, B, Q = null, Z = null, X = null, ce = void 0, ue = null, ae = !!k.dynamicChildren) => {
    if (S === k)
      return;
    S && !po(S, k) && (Q = Se(S), xe(S, Z, X, !0), S = null), k.patchFlag === -2 && (ae = !1, k.dynamicChildren = null);
    const { type: te, ref: be, shapeFlag: de } = k;
    switch (te) {
      case Mr:
        y(S, k, B, Q);
        break;
      case Yt:
        b(S, k, B, Q);
        break;
      case Ul:
        S == null && _(k, B, Q, ce);
        break;
      case pe:
        U(
          S,
          k,
          B,
          Q,
          Z,
          X,
          ce,
          ue,
          ae
        );
        break;
      default:
        de & 1 ? I(
          S,
          k,
          B,
          Q,
          Z,
          X,
          ce,
          ue,
          ae
        ) : de & 6 ? re(
          S,
          k,
          B,
          Q,
          Z,
          X,
          ce,
          ue,
          ae
        ) : (de & 64 || de & 128) && te.process(
          S,
          k,
          B,
          Q,
          Z,
          X,
          ce,
          ue,
          ae,
          Ke
        );
    }
    be != null && Z ? tl(be, S && S.ref, X, k || S, !k) : be == null && S && S.ref != null && tl(S.ref, null, X, S, !0);
  }, y = (S, k, B, Q) => {
    if (S == null)
      o(
        k.el = a(k.children),
        B,
        Q
      );
    else {
      const Z = k.el = S.el;
      k.children !== S.children && c(Z, k.children);
    }
  }, b = (S, k, B, Q) => {
    S == null ? o(
      k.el = s(k.children || ""),
      B,
      Q
    ) : k.el = S.el;
  }, _ = (S, k, B, Q) => {
    [S.el, S.anchor] = m(
      S.children,
      k,
      B,
      Q,
      S.el,
      S.anchor
    );
  }, g = ({ el: S, anchor: k }, B, Q) => {
    let Z;
    for (; S && S !== k; )
      Z = p(S), o(S, B, Q), S = Z;
    o(k, B, Q);
  }, C = ({ el: S, anchor: k }) => {
    let B;
    for (; S && S !== k; )
      B = p(S), l(S), S = B;
    l(k);
  }, I = (S, k, B, Q, Z, X, ce, ue, ae) => {
    k.type === "svg" ? ce = "svg" : k.type === "math" && (ce = "mathml"), S == null ? M(
      k,
      B,
      Q,
      Z,
      X,
      ce,
      ue,
      ae
    ) : x(
      S,
      k,
      Z,
      X,
      ce,
      ue,
      ae
    );
  }, M = (S, k, B, Q, Z, X, ce, ue) => {
    let ae, te;
    const { props: be, shapeFlag: de, transition: we, dirs: ye } = S;
    if (ae = S.el = i(
      S.type,
      X,
      be && be.is,
      be
    ), de & 8 ? u(ae, S.children) : de & 16 && j(
      S.children,
      ae,
      null,
      Q,
      Z,
      Qr(S, X),
      ce,
      ue
    ), ye && Kn(S, null, Q, "created"), L(ae, S, S.scopeId, ce, Q), be) {
      for (const le in be)
        le !== "value" && !Jo(le) && r(ae, le, null, be[le], X, Q);
      "value" in be && r(ae, "value", null, be.value, X), (te = be.onVnodeBeforeMount) && Xt(te, Q, S);
    }
    ye && Kn(S, null, Q, "beforeMount");
    const W = hp(Z, we);
    W && we.beforeEnter(ae), o(ae, k, B), ((te = be && be.onVnodeMounted) || W || ye) && wt(() => {
      te && Xt(te, Q, S), W && we.enter(ae), ye && Kn(S, null, Q, "mounted");
    }, Z);
  }, L = (S, k, B, Q, Z) => {
    if (B && f(S, B), Q)
      for (let X = 0; X < Q.length; X++)
        f(S, Q[X]);
    if (Z) {
      let X = Z.subTree;
      if (k === X || bc(X.type) && (X.ssContent === k || X.ssFallback === k)) {
        const ce = Z.vnode;
        L(
          S,
          ce,
          ce.scopeId,
          ce.slotScopeIds,
          Z.parent
        );
      }
    }
  }, j = (S, k, B, Q, Z, X, ce, ue, ae = 0) => {
    for (let te = ae; te < S.length; te++) {
      const be = S[te] = ue ? En(S[te]) : en(S[te]);
      h(
        null,
        be,
        k,
        B,
        Q,
        Z,
        X,
        ce,
        ue
      );
    }
  }, x = (S, k, B, Q, Z, X, ce) => {
    const ue = k.el = S.el;
    let { patchFlag: ae, dynamicChildren: te, dirs: be } = k;
    ae |= S.patchFlag & 16;
    const de = S.props || De, we = k.props || De;
    let ye;
    if (B && zn(B, !1), (ye = we.onVnodeBeforeUpdate) && Xt(ye, B, k, S), be && Kn(k, S, B, "beforeUpdate"), B && zn(B, !0), (de.innerHTML && we.innerHTML == null || de.textContent && we.textContent == null) && u(ue, ""), te ? D(
      S.dynamicChildren,
      te,
      ue,
      B,
      Q,
      Qr(k, Z),
      X
    ) : ce || R(
      S,
      k,
      ue,
      null,
      B,
      Q,
      Qr(k, Z),
      X,
      !1
    ), ae > 0) {
      if (ae & 16)
        ee(ue, de, we, B, Z);
      else if (ae & 2 && de.class !== we.class && r(ue, "class", null, we.class, Z), ae & 4 && r(ue, "style", de.style, we.style, Z), ae & 8) {
        const W = k.dynamicProps;
        for (let le = 0; le < W.length; le++) {
          const se = W[le], ge = de[se], Oe = we[se];
          (Oe !== ge || se === "value") && r(ue, se, ge, Oe, Z, B);
        }
      }
      ae & 1 && S.children !== k.children && u(ue, k.children);
    } else !ce && te == null && ee(ue, de, we, B, Z);
    ((ye = we.onVnodeUpdated) || be) && wt(() => {
      ye && Xt(ye, B, k, S), be && Kn(k, S, B, "updated");
    }, Q);
  }, D = (S, k, B, Q, Z, X, ce) => {
    for (let ue = 0; ue < k.length; ue++) {
      const ae = S[ue], te = k[ue], be = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ae.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (ae.type === pe || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !po(ae, te) || // - In the case of a component, it could contain anything.
        ae.shapeFlag & 198) ? d(ae.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          B
        )
      );
      h(
        ae,
        te,
        be,
        null,
        Q,
        Z,
        X,
        ce,
        !0
      );
    }
  }, ee = (S, k, B, Q, Z) => {
    if (k !== B) {
      if (k !== De)
        for (const X in k)
          !Jo(X) && !(X in B) && r(
            S,
            X,
            k[X],
            null,
            Z,
            Q
          );
      for (const X in B) {
        if (Jo(X)) continue;
        const ce = B[X], ue = k[X];
        ce !== ue && X !== "value" && r(S, X, ue, ce, Z, Q);
      }
      "value" in B && r(S, "value", k.value, B.value, Z);
    }
  }, U = (S, k, B, Q, Z, X, ce, ue, ae) => {
    const te = k.el = S ? S.el : a(""), be = k.anchor = S ? S.anchor : a("");
    let { patchFlag: de, dynamicChildren: we, slotScopeIds: ye } = k;
    ye && (ue = ue ? ue.concat(ye) : ye), S == null ? (o(te, B, Q), o(be, B, Q), j(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      k.children || [],
      B,
      be,
      Z,
      X,
      ce,
      ue,
      ae
    )) : de > 0 && de & 64 && we && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    S.dynamicChildren ? (D(
      S.dynamicChildren,
      we,
      B,
      Z,
      X,
      ce,
      ue
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (k.key != null || Z && k === Z.subTree) && pa(
      S,
      k,
      !0
      /* shallow */
    )) : R(
      S,
      k,
      B,
      be,
      Z,
      X,
      ce,
      ue,
      ae
    );
  }, re = (S, k, B, Q, Z, X, ce, ue, ae) => {
    k.slotScopeIds = ue, S == null ? k.shapeFlag & 512 ? Z.ctx.activate(
      k,
      B,
      Q,
      ce,
      ae
    ) : V(
      k,
      B,
      Q,
      Z,
      X,
      ce,
      ae
    ) : T(S, k, ae);
  }, V = (S, k, B, Q, Z, X, ce) => {
    const ue = S.component = Rp(
      S,
      Q,
      Z
    );
    if (Xu(S) && (ue.ctx.renderer = Ke), Fp(ue, !1, ce), ue.asyncDep) {
      if (Z && Z.registerDep(ue, E, ce), !S.el) {
        const ae = ue.subTree = N(Yt);
        b(null, ae, k, B), S.placeholder = ae.el;
      }
    } else
      E(
        ue,
        S,
        k,
        B,
        Z,
        X,
        ce
      );
  }, T = (S, k, B) => {
    const Q = k.component = S.component;
    if (kp(S, k, B))
      if (Q.asyncDep && !Q.asyncResolved) {
        F(Q, k, B);
        return;
      } else
        Q.next = k, Q.update();
    else
      k.el = S.el, Q.vnode = k;
  }, E = (S, k, B, Q, Z, X, ce) => {
    const ue = () => {
      if (S.isMounted) {
        let { next: de, bu: we, u: ye, parent: W, vnode: le } = S;
        {
          const Me = vc(S);
          if (Me) {
            de && (de.el = le.el, F(S, de, ce)), Me.asyncDep.then(() => {
              S.isUnmounted || ue();
            });
            return;
          }
        }
        let se = de, ge;
        zn(S, !1), de ? (de.el = le.el, F(S, de, ce)) : de = le, we && Nl(we), (ge = de.props && de.props.onVnodeBeforeUpdate) && Xt(ge, W, de, le), zn(S, !0);
        const Oe = ts(S), Re = S.subTree;
        S.subTree = Oe, h(
          Re,
          Oe,
          // parent may have changed if it's in a teleport
          d(Re.el),
          // anchor may have changed if it's in a fragment
          Se(Re),
          S,
          Z,
          X
        ), de.el = Oe.el, se === null && Ep(S, Oe.el), ye && wt(ye, Z), (ge = de.props && de.props.onVnodeUpdated) && wt(
          () => Xt(ge, W, de, le),
          Z
        );
      } else {
        let de;
        const { el: we, props: ye } = k, { bm: W, m: le, parent: se, root: ge, type: Oe } = S, Re = bo(k);
        zn(S, !1), W && Nl(W), !Re && (de = ye && ye.onVnodeBeforeMount) && Xt(de, se, k), zn(S, !0);
        {
          ge.ce && // @ts-expect-error _def is private
          ge.ce._def.shadowRoot !== !1 && ge.ce._injectChildStyle(Oe);
          const Me = S.subTree = ts(S);
          h(
            null,
            Me,
            B,
            Q,
            S,
            Z,
            X
          ), k.el = Me.el;
        }
        if (le && wt(le, Z), !Re && (de = ye && ye.onVnodeMounted)) {
          const Me = k;
          wt(
            () => Xt(de, se, Me),
            Z
          );
        }
        (k.shapeFlag & 256 || se && bo(se.vnode) && se.vnode.shapeFlag & 256) && S.a && wt(S.a, Z), S.isMounted = !0, k = B = Q = null;
      }
    };
    S.scope.on();
    const ae = S.effect = new bu(ue);
    S.scope.off();
    const te = S.update = ae.run.bind(ae), be = S.job = ae.runIfDirty.bind(ae);
    be.i = S, be.id = S.uid, ae.scheduler = () => aa(be), zn(S, !0), te();
  }, F = (S, k, B) => {
    k.component = S;
    const Q = S.vnode.props;
    S.vnode = k, S.next = null, up(S, k.props, Q, B), pp(S, k.children, B), pn(), Ha(S), vn();
  }, R = (S, k, B, Q, Z, X, ce, ue, ae = !1) => {
    const te = S && S.children, be = S ? S.shapeFlag : 0, de = k.children, { patchFlag: we, shapeFlag: ye } = k;
    if (we > 0) {
      if (we & 128) {
        G(
          te,
          de,
          B,
          Q,
          Z,
          X,
          ce,
          ue,
          ae
        );
        return;
      } else if (we & 256) {
        J(
          te,
          de,
          B,
          Q,
          Z,
          X,
          ce,
          ue,
          ae
        );
        return;
      }
    }
    ye & 8 ? (be & 16 && Ne(te, Z, X), de !== te && u(B, de)) : be & 16 ? ye & 16 ? G(
      te,
      de,
      B,
      Q,
      Z,
      X,
      ce,
      ue,
      ae
    ) : Ne(te, Z, X, !0) : (be & 8 && u(B, ""), ye & 16 && j(
      de,
      B,
      Q,
      Z,
      X,
      ce,
      ue,
      ae
    ));
  }, J = (S, k, B, Q, Z, X, ce, ue, ae) => {
    S = S || ho, k = k || ho;
    const te = S.length, be = k.length, de = Math.min(te, be);
    let we;
    for (we = 0; we < de; we++) {
      const ye = k[we] = ae ? En(k[we]) : en(k[we]);
      h(
        S[we],
        ye,
        B,
        null,
        Z,
        X,
        ce,
        ue,
        ae
      );
    }
    te > be ? Ne(
      S,
      Z,
      X,
      !0,
      !1,
      de
    ) : j(
      k,
      B,
      Q,
      Z,
      X,
      ce,
      ue,
      ae,
      de
    );
  }, G = (S, k, B, Q, Z, X, ce, ue, ae) => {
    let te = 0;
    const be = k.length;
    let de = S.length - 1, we = be - 1;
    for (; te <= de && te <= we; ) {
      const ye = S[te], W = k[te] = ae ? En(k[te]) : en(k[te]);
      if (po(ye, W))
        h(
          ye,
          W,
          B,
          null,
          Z,
          X,
          ce,
          ue,
          ae
        );
      else
        break;
      te++;
    }
    for (; te <= de && te <= we; ) {
      const ye = S[de], W = k[we] = ae ? En(k[we]) : en(k[we]);
      if (po(ye, W))
        h(
          ye,
          W,
          B,
          null,
          Z,
          X,
          ce,
          ue,
          ae
        );
      else
        break;
      de--, we--;
    }
    if (te > de) {
      if (te <= we) {
        const ye = we + 1, W = ye < be ? k[ye].el : Q;
        for (; te <= we; )
          h(
            null,
            k[te] = ae ? En(k[te]) : en(k[te]),
            B,
            W,
            Z,
            X,
            ce,
            ue,
            ae
          ), te++;
      }
    } else if (te > we)
      for (; te <= de; )
        xe(S[te], Z, X, !0), te++;
    else {
      const ye = te, W = te, le = /* @__PURE__ */ new Map();
      for (te = W; te <= we; te++) {
        const ze = k[te] = ae ? En(k[te]) : en(k[te]);
        ze.key != null && le.set(ze.key, te);
      }
      let se, ge = 0;
      const Oe = we - W + 1;
      let Re = !1, Me = 0;
      const Qe = new Array(Oe);
      for (te = 0; te < Oe; te++) Qe[te] = 0;
      for (te = ye; te <= de; te++) {
        const ze = S[te];
        if (ge >= Oe) {
          xe(ze, Z, X, !0);
          continue;
        }
        let ut;
        if (ze.key != null)
          ut = le.get(ze.key);
        else
          for (se = W; se <= we; se++)
            if (Qe[se - W] === 0 && po(ze, k[se])) {
              ut = se;
              break;
            }
        ut === void 0 ? xe(ze, Z, X, !0) : (Qe[ut - W] = te + 1, ut >= Me ? Me = ut : Re = !0, h(
          ze,
          k[ut],
          B,
          null,
          Z,
          X,
          ce,
          ue,
          ae
        ), ge++);
      }
      const ot = Re ? gp(Qe) : ho;
      for (se = ot.length - 1, te = Oe - 1; te >= 0; te--) {
        const ze = W + te, ut = k[ze], jt = k[ze + 1], Y = ze + 1 < be ? (
          // #13559, fallback to el placeholder for unresolved async component
          jt.el || jt.placeholder
        ) : Q;
        Qe[te] === 0 ? h(
          null,
          ut,
          B,
          Y,
          Z,
          X,
          ce,
          ue,
          ae
        ) : Re && (se < 0 || te !== ot[se] ? he(ut, B, Y, 2) : se--);
      }
    }
  }, he = (S, k, B, Q, Z = null) => {
    const { el: X, type: ce, transition: ue, children: ae, shapeFlag: te } = S;
    if (te & 6) {
      he(S.component.subTree, k, B, Q);
      return;
    }
    if (te & 128) {
      S.suspense.move(k, B, Q);
      return;
    }
    if (te & 64) {
      ce.move(S, k, B, Ke);
      return;
    }
    if (ce === pe) {
      o(X, k, B);
      for (let de = 0; de < ae.length; de++)
        he(ae[de], k, B, Q);
      o(S.anchor, k, B);
      return;
    }
    if (ce === Ul) {
      g(S, k, B);
      return;
    }
    if (Q !== 2 && te & 1 && ue)
      if (Q === 0)
        ue.beforeEnter(X), o(X, k, B), wt(() => ue.enter(X), Z);
      else {
        const { leave: de, delayLeave: we, afterLeave: ye } = ue, W = () => {
          S.ctx.isUnmounted ? l(X) : o(X, k, B);
        }, le = () => {
          X._isLeaving && X[Xn](
            !0
            /* cancelled */
          ), de(X, () => {
            W(), ye && ye();
          });
        };
        we ? we(X, W, le) : le();
      }
    else
      o(X, k, B);
  }, xe = (S, k, B, Q = !1, Z = !1) => {
    const {
      type: X,
      props: ce,
      ref: ue,
      children: ae,
      dynamicChildren: te,
      shapeFlag: be,
      patchFlag: de,
      dirs: we,
      cacheIndex: ye
    } = S;
    if (de === -2 && (Z = !1), ue != null && (pn(), tl(ue, null, B, S, !0), vn()), ye != null && (k.renderCache[ye] = void 0), be & 256) {
      k.ctx.deactivate(S);
      return;
    }
    const W = be & 1 && we, le = !bo(S);
    let se;
    if (le && (se = ce && ce.onVnodeBeforeUnmount) && Xt(se, k, S), be & 6)
      $e(S.component, B, Q);
    else {
      if (be & 128) {
        S.suspense.unmount(B, Q);
        return;
      }
      W && Kn(S, null, k, "beforeUnmount"), be & 64 ? S.type.remove(
        S,
        k,
        B,
        Ke,
        Q
      ) : te && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !te.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (X !== pe || de > 0 && de & 64) ? Ne(
        te,
        k,
        B,
        !1,
        !0
      ) : (X === pe && de & 384 || !Z && be & 16) && Ne(ae, k, B), Q && Be(S);
    }
    (le && (se = ce && ce.onVnodeUnmounted) || W) && wt(() => {
      se && Xt(se, k, S), W && Kn(S, null, k, "unmounted");
    }, B);
  }, Be = (S) => {
    const { type: k, el: B, anchor: Q, transition: Z } = S;
    if (k === pe) {
      qe(B, Q);
      return;
    }
    if (k === Ul) {
      C(S);
      return;
    }
    const X = () => {
      l(B), Z && !Z.persisted && Z.afterLeave && Z.afterLeave();
    };
    if (S.shapeFlag & 1 && Z && !Z.persisted) {
      const { leave: ce, delayLeave: ue } = Z, ae = () => ce(B, X);
      ue ? ue(S.el, X, ae) : ae();
    } else
      X();
  }, qe = (S, k) => {
    let B;
    for (; S !== k; )
      B = p(S), l(S), S = B;
    l(k);
  }, $e = (S, k, B) => {
    const { bum: Q, scope: Z, job: X, subTree: ce, um: ue, m: ae, a: te } = S;
    es(ae), es(te), Q && Nl(Q), Z.stop(), X && (X.flags |= 8, xe(ce, S, k, B)), ue && wt(ue, k), wt(() => {
      S.isUnmounted = !0;
    }, k);
  }, Ne = (S, k, B, Q = !1, Z = !1, X = 0) => {
    for (let ce = X; ce < S.length; ce++)
      xe(S[ce], k, B, Q, Z);
  }, Se = (S) => {
    if (S.shapeFlag & 6)
      return Se(S.component.subTree);
    if (S.shapeFlag & 128)
      return S.suspense.next();
    const k = p(S.anchor || S.el), B = k && k[zu];
    return B ? p(B) : k;
  };
  let me = !1;
  const Ie = (S, k, B) => {
    S == null ? k._vnode && xe(k._vnode, null, null, !0) : h(
      k._vnode || null,
      S,
      k,
      null,
      null,
      null,
      B
    ), k._vnode = S, me || (me = !0, Ha(), Uu(), me = !1);
  }, Ke = {
    p: h,
    um: xe,
    m: he,
    r: Be,
    mt: V,
    mc: j,
    pc: R,
    pbc: D,
    n: Se,
    o: e
  };
  return {
    render: Ie,
    hydrate: void 0,
    createApp: ap(Ie)
  };
}
function Qr({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function zn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function hp(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function pa(e, t, n = !1) {
  const o = e.children, l = t.children;
  if (Ce(o) && Ce(l))
    for (let r = 0; r < o.length; r++) {
      const i = o[r];
      let a = l[r];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = l[r] = En(l[r]), a.el = i.el), !n && a.patchFlag !== -2 && pa(i, a)), a.type === Mr && // avoid cached text nodes retaining detached dom nodes
      a.patchFlag !== -1 && (a.el = i.el), a.type === Yt && !a.el && (a.el = i.el);
    }
}
function gp(e) {
  const t = e.slice(), n = [0];
  let o, l, r, i, a;
  const s = e.length;
  for (o = 0; o < s; o++) {
    const c = e[o];
    if (c !== 0) {
      if (l = n[n.length - 1], e[l] < c) {
        t[o] = l, n.push(o);
        continue;
      }
      for (r = 0, i = n.length - 1; r < i; )
        a = r + i >> 1, e[n[a]] < c ? r = a + 1 : i = a;
      c < e[n[r]] && (r > 0 && (t[o] = n[r - 1]), n[r] = o);
    }
  }
  for (r = n.length, i = n[r - 1]; r-- > 0; )
    n[r] = i, i = t[i];
  return n;
}
function vc(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : vc(t);
}
function es(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const yp = Symbol.for("v-scx"), bp = () => dn(yp);
function Vt(e, t) {
  return wl(e, null, t);
}
function va(e, t) {
  return wl(
    e,
    null,
    { flush: "post" }
  );
}
function mc(e, t) {
  return wl(
    e,
    null,
    { flush: "sync" }
  );
}
function fe(e, t, n) {
  return wl(e, t, n);
}
function wl(e, t, n = De) {
  const { immediate: o, deep: l, flush: r, once: i } = n, a = it({}, n), s = t && o || !t && r !== "post";
  let c;
  if (fl) {
    if (r === "sync") {
      const f = bp();
      c = f.__watcherHandles || (f.__watcherHandles = []);
    } else if (!s) {
      const f = () => {
      };
      return f.stop = tn, f.resume = tn, f.pause = tn, f;
    }
  }
  const u = gt;
  a.call = (f, m, h) => Gt(f, u, m, h);
  let d = !1;
  r === "post" ? a.scheduler = (f) => {
    wt(f, u && u.suspense);
  } : r !== "sync" && (d = !0, a.scheduler = (f, m) => {
    m ? f() : aa(f);
  }), a.augmentJob = (f) => {
    t && (f.flags |= 4), d && (f.flags |= 2, u && (f.id = u.uid, f.i = u));
  };
  const p = qf(e, t, a);
  return fl && (c ? c.push(p) : s && p()), p;
}
function wp(e, t, n) {
  const o = this.proxy, l = tt(e) ? e.includes(".") ? hc(o, e) : () => o[e] : e.bind(o, o);
  let r;
  Ae(t) ? r = t : (r = t.handler, n = t);
  const i = Cl(this), a = wl(l, r.bind(o), n);
  return i(), a;
}
function hc(e, t) {
  const n = t.split(".");
  return () => {
    let o = e;
    for (let l = 0; l < n.length && o; l++)
      o = o[n[l]];
    return o;
  };
}
function Bt(e, t, n = De) {
  const o = st(), l = Et(t), r = gn(t), i = gc(e, l), a = Lu((s, c) => {
    let u, d = De, p;
    return mc(() => {
      const f = e[l];
      _t(u, f) && (u = f, c());
    }), {
      get() {
        return s(), n.get ? n.get(u) : u;
      },
      set(f) {
        const m = n.set ? n.set(f) : f;
        if (!_t(m, u) && !(d !== De && _t(f, d)))
          return;
        const h = o.vnode.props;
        h && // check if parent has passed v-model
        (t in h || l in h || r in h) && (`onUpdate:${t}` in h || `onUpdate:${l}` in h || `onUpdate:${r}` in h) || (u = f, c()), o.emit(`update:${t}`, m), _t(f, m) && _t(f, d) && !_t(m, p) && c(), d = f, p = m;
      }
    };
  });
  return a[Symbol.iterator] = () => {
    let s = 0;
    return {
      next() {
        return s < 2 ? { value: s++ ? i || De : a, done: !1 } : { done: !0 };
      }
    };
  }, a;
}
const gc = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Et(t)}Modifiers`] || e[`${gn(t)}Modifiers`];
function Cp(e, t, ...n) {
  if (e.isUnmounted) return;
  const o = e.vnode.props || De;
  let l = n;
  const r = t.startsWith("update:"), i = r && gc(o, t.slice(7));
  i && (i.trim && (l = n.map((u) => tt(u) ? u.trim() : u)), i.number && (l = n.map(Zl)));
  let a, s = o[a = Xo(t)] || // also try camelCase event handler (#2249)
  o[a = Xo(Et(t))];
  !s && r && (s = o[a = Xo(gn(t))]), s && Gt(
    s,
    e,
    6,
    l
  );
  const c = o[a + "Once"];
  if (c) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[a])
      return;
    e.emitted[a] = !0, Gt(
      c,
      e,
      6,
      l
    );
  }
}
const _p = /* @__PURE__ */ new WeakMap();
function yc(e, t, n = !1) {
  const o = n ? _p : t.emitsCache, l = o.get(e);
  if (l !== void 0)
    return l;
  const r = e.emits;
  let i = {}, a = !1;
  if (!Ae(e)) {
    const s = (c) => {
      const u = yc(c, t, !0);
      u && (a = !0, it(i, u));
    };
    !n && t.mixins.length && t.mixins.forEach(s), e.extends && s(e.extends), e.mixins && e.mixins.forEach(s);
  }
  return !r && !a ? (He(e) && o.set(e, null), null) : (Ce(r) ? r.forEach((s) => i[s] = null) : it(i, r), He(e) && o.set(e, i), i);
}
function qr(e, t) {
  return !e || !Cr(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Le(e, t[0].toLowerCase() + t.slice(1)) || Le(e, gn(t)) || Le(e, t));
}
function ts(e) {
  const {
    type: t,
    vnode: n,
    proxy: o,
    withProxy: l,
    propsOptions: [r],
    slots: i,
    attrs: a,
    emit: s,
    render: c,
    renderCache: u,
    props: d,
    data: p,
    setupState: f,
    ctx: m,
    inheritAttrs: h
  } = e, y = or(e);
  let b, _;
  try {
    if (n.shapeFlag & 4) {
      const C = l || o, I = C;
      b = en(
        c.call(
          I,
          C,
          u,
          d,
          f,
          p,
          m
        )
      ), _ = a;
    } else {
      const C = t;
      b = en(
        C.length > 1 ? C(
          d,
          { attrs: a, slots: i, emit: s }
        ) : C(
          d,
          null
        )
      ), _ = t.props ? a : xp(a);
    }
  } catch (C) {
    ol.length = 0, Pr(C, e, 1), b = N(Yt);
  }
  let g = b;
  if (_ && h !== !1) {
    const C = Object.keys(_), { shapeFlag: I } = g;
    C.length && I & 7 && (r && C.some(Qi) && (_ = Sp(
      _,
      r
    )), g = qn(g, _, !1, !0));
  }
  return n.dirs && (g = qn(g, null, !1, !0), g.dirs = g.dirs ? g.dirs.concat(n.dirs) : n.dirs), n.transition && ul(g, n.transition), b = g, or(y), b;
}
const xp = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Cr(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Sp = (e, t) => {
  const n = {};
  for (const o in e)
    (!Qi(o) || !(o.slice(9) in t)) && (n[o] = e[o]);
  return n;
};
function kp(e, t, n) {
  const { props: o, children: l, component: r } = e, { props: i, children: a, patchFlag: s } = t, c = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && s >= 0) {
    if (s & 1024)
      return !0;
    if (s & 16)
      return o ? ns(o, i, c) : !!i;
    if (s & 8) {
      const u = t.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        const p = u[d];
        if (i[p] !== o[p] && !qr(c, p))
          return !0;
      }
    }
  } else
    return (l || a) && (!a || !a.$stable) ? !0 : o === i ? !1 : o ? i ? ns(o, i, c) : !0 : !!i;
  return !1;
}
function ns(e, t, n) {
  const o = Object.keys(t);
  if (o.length !== Object.keys(e).length)
    return !0;
  for (let l = 0; l < o.length; l++) {
    const r = o[l];
    if (t[r] !== e[r] && !qr(n, r))
      return !0;
  }
  return !1;
}
function Ep({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const o = t.subTree;
    if (o.suspense && o.suspense.activeBranch === e && (o.el = e.el), o === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const bc = (e) => e.__isSuspense;
function Op(e, t) {
  t && t.pendingBranch ? Ce(e) ? t.effects.push(...e) : t.effects.push(e) : Lf(e);
}
const pe = Symbol.for("v-fgt"), Mr = Symbol.for("v-txt"), Yt = Symbol.for("v-cmt"), Ul = Symbol.for("v-stc"), ol = [];
let kt = null;
function w(e = !1) {
  ol.push(kt = e ? null : []);
}
function Ap() {
  ol.pop(), kt = ol[ol.length - 1] || null;
}
let _o = 1;
function ir(e, t = !1) {
  _o += e, e < 0 && kt && t && (kt.hasOnce = !0);
}
function wc(e) {
  return e.dynamicChildren = _o > 0 ? kt || ho : null, Ap(), _o > 0 && kt && kt.push(e), e;
}
function $(e, t, n, o, l, r) {
  return wc(
    H(
      e,
      t,
      n,
      o,
      l,
      r,
      !0
    )
  );
}
function K(e, t, n, o, l) {
  return wc(
    N(
      e,
      t,
      n,
      o,
      l,
      !0
    )
  );
}
function dl(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function po(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Cc = ({ key: e }) => e ?? null, Hl = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? tt(e) || rt(e) || Ae(e) ? { i: ft, r: e, k: t, f: !!n } : e : null);
function H(e, t = null, n = null, o = 0, l = null, r = e === pe ? 0 : 1, i = !1, a = !1) {
  const s = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Cc(t),
    ref: t && Hl(t),
    scopeId: Ku,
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
    shapeFlag: r,
    patchFlag: o,
    dynamicProps: l,
    dynamicChildren: null,
    appContext: null,
    ctx: ft
  };
  return a ? (ma(s, n), r & 128 && e.normalize(s)) : n && (s.shapeFlag |= tt(n) ? 8 : 16), _o > 0 && // avoid a block node from tracking itself
  !i && // has current parent block
  kt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (s.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  s.patchFlag !== 32 && kt.push(s), s;
}
const N = Pp;
function Pp(e, t = null, n = null, o = 0, l = null, r = !1) {
  if ((!e || e === ec) && (e = Yt), dl(e)) {
    const a = qn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && ma(a, n), _o > 0 && !r && kt && (a.shapeFlag & 6 ? kt[kt.indexOf(e)] = a : kt.push(a)), a.patchFlag = -2, a;
  }
  if (Lp(e) && (e = e.__vccOpts), t) {
    t = Bn(t);
    let { class: a, style: s } = t;
    a && !tt(a) && (t.class = lt(a)), He(s) && (ia(s) && !Ce(s) && (s = it({}, s)), t.style = Kt(s));
  }
  const i = tt(e) ? 1 : bc(e) ? 128 : Vf(e) ? 64 : He(e) ? 4 : Ae(e) ? 2 : 0;
  return H(
    e,
    t,
    n,
    o,
    l,
    i,
    r,
    !0
  );
}
function Bn(e) {
  return e ? ia(e) || sc(e) ? it({}, e) : e : null;
}
function qn(e, t, n = !1, o = !1) {
  const { props: l, ref: r, patchFlag: i, children: a, transition: s } = e, c = t ? Ee(l || {}, t) : l, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && Cc(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? Ce(r) ? r.concat(Hl(t)) : [r, Hl(t)] : Hl(t)
    ) : r,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: a,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== pe ? i === -1 ? 16 : i | 16 : i,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: s,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && qn(e.ssContent),
    ssFallback: e.ssFallback && qn(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return s && o && ul(
    u,
    s.clone(u)
  ), u;
}
function _e(e = " ", t = 0) {
  return N(Mr, null, e, t);
}
function Tp(e, t) {
  const n = N(Ul, null, e);
  return n.staticCount = t, n;
}
function ne(e = "", t = !1) {
  return t ? (w(), K(Yt, null, e)) : N(Yt, null, e);
}
function en(e) {
  return e == null || typeof e == "boolean" ? N(Yt) : Ce(e) ? N(
    pe,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : dl(e) ? En(e) : N(Mr, null, String(e));
}
function En(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : qn(e);
}
function ma(e, t) {
  let n = 0;
  const { shapeFlag: o } = e;
  if (t == null)
    t = null;
  else if (Ce(t))
    n = 16;
  else if (typeof t == "object")
    if (o & 65) {
      const l = t.default;
      l && (l._c && (l._d = !1), ma(e, l()), l._c && (l._d = !0));
      return;
    } else {
      n = 32;
      const l = t._;
      !l && !sc(t) ? t._ctx = ft : l === 3 && ft && (ft.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Ae(t) ? (t = { default: t, _ctx: ft }, n = 32) : (t = String(t), o & 64 ? (n = 16, t = [_e(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Ee(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const o = e[n];
    for (const l in o)
      if (l === "class")
        t.class !== o.class && (t.class = lt([t.class, o.class]));
      else if (l === "style")
        t.style = Kt([t.style, o.style]);
      else if (Cr(l)) {
        const r = t[l], i = o[l];
        i && r !== i && !(Ce(r) && r.includes(i)) && (t[l] = r ? [].concat(r, i) : i);
      } else l !== "" && (t[l] = o[l]);
  }
  return t;
}
function Xt(e, t, n, o = null) {
  Gt(e, t, 7, [
    n,
    o
  ]);
}
const $p = rc();
let Ip = 0;
function Rp(e, t, n) {
  const o = e.type, l = (t ? t.appContext : e.appContext) || $p, r = {
    uid: Ip++,
    vnode: e,
    type: o,
    parent: t,
    appContext: l,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new gu(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(l.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: cc(o, l),
    emitsOptions: yc(o, l),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: De,
    // inheritAttrs
    inheritAttrs: o.inheritAttrs,
    // state
    ctx: De,
    data: De,
    props: De,
    attrs: De,
    slots: De,
    refs: De,
    setupState: De,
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = Cp.bind(null, r), e.ce && e.ce(r), r;
}
let gt = null;
const st = () => gt || ft;
let ar, Ii;
{
  const e = Sr(), t = (n, o) => {
    let l;
    return (l = e[n]) || (l = e[n] = []), l.push(o), (r) => {
      l.length > 1 ? l.forEach((i) => i(r)) : l[0](r);
    };
  };
  ar = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => gt = n
  ), Ii = t(
    "__VUE_SSR_SETTERS__",
    (n) => fl = n
  );
}
const Cl = (e) => {
  const t = gt;
  return ar(e), e.scope.on(), () => {
    e.scope.off(), ar(t);
  };
}, os = () => {
  gt && gt.scope.off(), ar(null);
};
function _c(e) {
  return e.vnode.shapeFlag & 4;
}
let fl = !1;
function Fp(e, t = !1, n = !1) {
  t && Ii(t);
  const { props: o, children: l } = e.vnode, r = _c(e);
  sp(e, o, r, t), fp(e, l, n || t);
  const i = r ? qp(e, t) : void 0;
  return t && Ii(!1), i;
}
function qp(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Zf);
  const { setup: o } = n;
  if (o) {
    pn();
    const l = e.setupContext = o.length > 1 ? Sc(e) : null, r = Cl(e), i = yl(
      o,
      e,
      0,
      [
        e.props,
        l
      ]
    ), a = cu(i);
    if (vn(), r(), (a || e.sp) && !bo(e) && Ju(e), a) {
      if (i.then(os, os), t)
        return i.then((s) => {
          ls(e, s);
        }).catch((s) => {
          Pr(s, e, 0);
        });
      e.asyncDep = i;
    } else
      ls(e, i);
  } else
    xc(e);
}
function ls(e, t, n) {
  Ae(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : He(t) && (e.setupState = Du(t)), xc(e);
}
function xc(e, t, n) {
  const o = e.type;
  e.render || (e.render = o.render || tn);
  {
    const l = Cl(e);
    pn();
    try {
      tp(e);
    } finally {
      vn(), l();
    }
  }
}
const Mp = {
  get(e, t) {
    return ht(e, "get", ""), e[t];
  }
};
function Sc(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Mp),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Dr(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Du(ki(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in nl)
        return nl[n](e);
    },
    has(t, n) {
      return n in t || n in nl;
    }
  })) : e.proxy;
}
function Dp(e, t = !0) {
  return Ae(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Lp(e) {
  return Ae(e) && "__vccOpts" in e;
}
const A = (e, t) => Rf(e, t, fl);
function pt(e, t, n) {
  try {
    ir(-1);
    const o = arguments.length;
    return o === 2 ? He(t) && !Ce(t) ? dl(t) ? N(e, null, [t]) : N(e, t) : N(e, null, t) : (o > 3 ? n = Array.prototype.slice.call(arguments, 2) : o === 3 && dl(n) && (n = [n]), N(e, t, n));
  } finally {
    ir(1);
  }
}
function ha(e, t, n, o) {
  const l = n[o];
  if (l && Vp(l, e))
    return l;
  const r = t();
  return r.memo = e.slice(), r.cacheIndex = o, n[o] = r;
}
function Vp(e, t) {
  const n = e.memo;
  if (n.length != t.length)
    return !1;
  for (let o = 0; o < n.length; o++)
    if (_t(n[o], t[o]))
      return !1;
  return _o > 0 && kt && kt.push(e), !0;
}
const Bp = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ri;
const rs = typeof window < "u" && window.trustedTypes;
if (rs)
  try {
    Ri = /* @__PURE__ */ rs.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const kc = Ri ? (e) => Ri.createHTML(e) : (e) => e, Np = "http://www.w3.org/2000/svg", jp = "http://www.w3.org/1998/Math/MathML", an = typeof document < "u" ? document : null, is = an && /* @__PURE__ */ an.createElement("template"), Up = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, o) => {
    const l = t === "svg" ? an.createElementNS(Np, e) : t === "mathml" ? an.createElementNS(jp, e) : n ? an.createElement(e, { is: n }) : an.createElement(e);
    return e === "select" && o && o.multiple != null && l.setAttribute("multiple", o.multiple), l;
  },
  createText: (e) => an.createTextNode(e),
  createComment: (e) => an.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => an.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, o, l, r) {
    const i = n ? n.previousSibling : t.lastChild;
    if (l && (l === r || l.nextSibling))
      for (; t.insertBefore(l.cloneNode(!0), n), !(l === r || !(l = l.nextSibling)); )
        ;
    else {
      is.innerHTML = kc(
        o === "svg" ? `<svg>${e}</svg>` : o === "mathml" ? `<math>${e}</math>` : e
      );
      const a = is.content;
      if (o === "svg" || o === "mathml") {
        const s = a.firstChild;
        for (; s.firstChild; )
          a.appendChild(s.firstChild);
        a.removeChild(s);
      }
      t.insertBefore(a, n);
    }
    return [
      // first
      i ? i.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, Cn = "transition", Uo = "animation", xo = Symbol("_vtc"), Ec = {
  name: String,
  type: String,
  css: {
    type: Boolean,
    default: !0
  },
  duration: [String, Number, Object],
  enterFromClass: String,
  enterActiveClass: String,
  enterToClass: String,
  appearFromClass: String,
  appearActiveClass: String,
  appearToClass: String,
  leaveFromClass: String,
  leaveActiveClass: String,
  leaveToClass: String
}, Hp = /* @__PURE__ */ it(
  {},
  jf,
  Ec
), Wn = (e, t = []) => {
  Ce(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, as = (e) => e ? Ce(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function Kp(e) {
  const t = {};
  for (const U in e)
    U in Ec || (t[U] = e[U]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: o,
    duration: l,
    enterFromClass: r = `${n}-enter-from`,
    enterActiveClass: i = `${n}-enter-active`,
    enterToClass: a = `${n}-enter-to`,
    appearFromClass: s = r,
    appearActiveClass: c = i,
    appearToClass: u = a,
    leaveFromClass: d = `${n}-leave-from`,
    leaveActiveClass: p = `${n}-leave-active`,
    leaveToClass: f = `${n}-leave-to`
  } = e, m = zp(l), h = m && m[0], y = m && m[1], {
    onBeforeEnter: b,
    onEnter: _,
    onEnterCancelled: g,
    onLeave: C,
    onLeaveCancelled: I,
    onBeforeAppear: M = b,
    onAppear: L = _,
    onAppearCancelled: j = g
  } = t, x = (U, re, V, T) => {
    U._enterCancelled = T, xn(U, re ? u : a), xn(U, re ? c : i), V && V();
  }, D = (U, re) => {
    U._isLeaving = !1, xn(U, d), xn(U, f), xn(U, p), re && re();
  }, ee = (U) => (re, V) => {
    const T = U ? L : _, E = () => x(re, U, V);
    Wn(T, [re, E]), ss(() => {
      xn(re, U ? s : r), Zt(re, U ? u : a), as(T) || us(re, o, h, E);
    });
  };
  return it(t, {
    onBeforeEnter(U) {
      Wn(b, [U]), Zt(U, r), Zt(U, i);
    },
    onBeforeAppear(U) {
      Wn(M, [U]), Zt(U, s), Zt(U, c);
    },
    onEnter: ee(!1),
    onAppear: ee(!0),
    onLeave(U, re) {
      U._isLeaving = !0;
      const V = () => D(U, re);
      Zt(U, d), U._enterCancelled ? (Zt(U, p), Fi(U)) : (Fi(U), Zt(U, p)), ss(() => {
        U._isLeaving && (xn(U, d), Zt(U, f), as(C) || us(U, o, y, V));
      }), Wn(C, [U, V]);
    },
    onEnterCancelled(U) {
      x(U, !1, void 0, !0), Wn(g, [U]);
    },
    onAppearCancelled(U) {
      x(U, !0, void 0, !0), Wn(j, [U]);
    },
    onLeaveCancelled(U) {
      D(U), Wn(I, [U]);
    }
  });
}
function zp(e) {
  if (e == null)
    return null;
  if (He(e))
    return [ei(e.enter), ei(e.leave)];
  {
    const t = ei(e);
    return [t, t];
  }
}
function ei(e) {
  return Zd(e);
}
function Zt(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[xo] || (e[xo] = /* @__PURE__ */ new Set())).add(t);
}
function xn(e, t) {
  t.split(/\s+/).forEach((o) => o && e.classList.remove(o));
  const n = e[xo];
  n && (n.delete(t), n.size || (e[xo] = void 0));
}
function ss(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let Wp = 0;
function us(e, t, n, o) {
  const l = e._endId = ++Wp, r = () => {
    l === e._endId && o();
  };
  if (n != null)
    return setTimeout(r, n);
  const { type: i, timeout: a, propCount: s } = Oc(e, t);
  if (!i)
    return o();
  const c = i + "end";
  let u = 0;
  const d = () => {
    e.removeEventListener(c, p), r();
  }, p = (f) => {
    f.target === e && ++u >= s && d();
  };
  setTimeout(() => {
    u < s && d();
  }, a + 1), e.addEventListener(c, p);
}
function Oc(e, t) {
  const n = window.getComputedStyle(e), o = (m) => (n[m] || "").split(", "), l = o(`${Cn}Delay`), r = o(`${Cn}Duration`), i = cs(l, r), a = o(`${Uo}Delay`), s = o(`${Uo}Duration`), c = cs(a, s);
  let u = null, d = 0, p = 0;
  t === Cn ? i > 0 && (u = Cn, d = i, p = r.length) : t === Uo ? c > 0 && (u = Uo, d = c, p = s.length) : (d = Math.max(i, c), u = d > 0 ? i > c ? Cn : Uo : null, p = u ? u === Cn ? r.length : s.length : 0);
  const f = u === Cn && /\b(?:transform|all)(?:,|$)/.test(
    o(`${Cn}Property`).toString()
  );
  return {
    type: u,
    timeout: d,
    propCount: p,
    hasTransform: f
  };
}
function cs(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, o) => ds(n) + ds(e[o])));
}
function ds(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Fi(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Gp(e, t, n) {
  const o = e[xo];
  o && (t = (t ? [t, ...o] : [...o]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const sr = Symbol("_vod"), Ac = Symbol("_vsh"), qt = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[sr] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Ho(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: o }) {
    !t != !n && (o ? t ? (o.beforeEnter(e), Ho(e, !0), o.enter(e)) : o.leave(e, () => {
      Ho(e, !1);
    }) : Ho(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Ho(e, t);
  }
};
function Ho(e, t) {
  e.style.display = t ? e[sr] : "none", e[Ac] = !t;
}
const Yp = Symbol(""), Jp = /(?:^|;)\s*display\s*:/;
function Xp(e, t, n) {
  const o = e.style, l = tt(n);
  let r = !1;
  if (n && !l) {
    if (t)
      if (tt(t))
        for (const i of t.split(";")) {
          const a = i.slice(0, i.indexOf(":")).trim();
          n[a] == null && Kl(o, a, "");
        }
      else
        for (const i in t)
          n[i] == null && Kl(o, i, "");
    for (const i in n)
      i === "display" && (r = !0), Kl(o, i, n[i]);
  } else if (l) {
    if (t !== n) {
      const i = o[Yp];
      i && (n += ";" + i), o.cssText = n, r = Jp.test(n);
    }
  } else t && e.removeAttribute("style");
  sr in e && (e[sr] = r ? o.display : "", e[Ac] && (o.display = "none"));
}
const fs = /\s*!important$/;
function Kl(e, t, n) {
  if (Ce(n))
    n.forEach((o) => Kl(e, t, o));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const o = Zp(e, t);
    fs.test(n) ? e.setProperty(
      gn(o),
      n.replace(fs, ""),
      "important"
    ) : e[o] = n;
  }
}
const ps = ["Webkit", "Moz", "ms"], ti = {};
function Zp(e, t) {
  const n = ti[t];
  if (n)
    return n;
  let o = Et(t);
  if (o !== "filter" && o in e)
    return ti[t] = o;
  o = xr(o);
  for (let l = 0; l < ps.length; l++) {
    const r = ps[l] + o;
    if (r in e)
      return ti[t] = r;
  }
  return t;
}
const vs = "http://www.w3.org/1999/xlink";
function ms(e, t, n, o, l, r = lf(t)) {
  o && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(vs, t.slice(6, t.length)) : e.setAttributeNS(vs, t, n) : n == null || r && !vu(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : Wt(n) ? String(n) : n
  );
}
function hs(e, t, n, o, l) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? kc(n) : n);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const a = r === "OPTION" ? e.getAttribute("value") || "" : e.value, s = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (a !== s || !("_value" in e)) && (e.value = s), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let i = !1;
  if (n === "" || n == null) {
    const a = typeof e[t];
    a === "boolean" ? n = vu(n) : n == null && a === "string" ? (n = "", i = !0) : a === "number" && (n = 0, i = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  i && e.removeAttribute(l || t);
}
function cn(e, t, n, o) {
  e.addEventListener(t, n, o);
}
function Qp(e, t, n, o) {
  e.removeEventListener(t, n, o);
}
const gs = Symbol("_vei");
function ev(e, t, n, o, l = null) {
  const r = e[gs] || (e[gs] = {}), i = r[t];
  if (o && i)
    i.value = o;
  else {
    const [a, s] = tv(t);
    if (o) {
      const c = r[t] = lv(
        o,
        l
      );
      cn(e, a, c, s);
    } else i && (Qp(e, a, i, s), r[t] = void 0);
  }
}
const ys = /(?:Once|Passive|Capture)$/;
function tv(e) {
  let t;
  if (ys.test(e)) {
    t = {};
    let o;
    for (; o = e.match(ys); )
      e = e.slice(0, e.length - o[0].length), t[o[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : gn(e.slice(2)), t];
}
let ni = 0;
const nv = /* @__PURE__ */ Promise.resolve(), ov = () => ni || (nv.then(() => ni = 0), ni = Date.now());
function lv(e, t) {
  const n = (o) => {
    if (!o._vts)
      o._vts = Date.now();
    else if (o._vts <= n.attached)
      return;
    Gt(
      rv(o, n.value),
      t,
      5,
      [o]
    );
  };
  return n.value = e, n.attached = ov(), n;
}
function rv(e, t) {
  if (Ce(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (o) => (l) => !l._stopped && o && o(l)
    );
  } else
    return t;
}
const bs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, iv = (e, t, n, o, l, r) => {
  const i = l === "svg";
  t === "class" ? Gp(e, o, i) : t === "style" ? Xp(e, n, o) : Cr(t) ? Qi(t) || ev(e, t, n, o, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : av(e, t, o, i)) ? (hs(e, t, o), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ms(e, t, o, i, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !tt(o)) ? hs(e, Et(t), o, r, t) : (t === "true-value" ? e._trueValue = o : t === "false-value" && (e._falseValue = o), ms(e, t, o, i));
};
function av(e, t, n, o) {
  if (o)
    return !!(t === "innerHTML" || t === "textContent" || t in e && bs(t) && Ae(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const l = e.tagName;
    if (l === "IMG" || l === "VIDEO" || l === "CANVAS" || l === "SOURCE")
      return !1;
  }
  return bs(t) && tt(n) ? !1 : t in e;
}
const Pc = /* @__PURE__ */ new WeakMap(), Tc = /* @__PURE__ */ new WeakMap(), ur = Symbol("_moveCb"), ws = Symbol("_enterCb"), sv = (e) => (delete e.props.mode, e), uv = /* @__PURE__ */ sv({
  name: "TransitionGroup",
  props: /* @__PURE__ */ it({}, Hp, {
    tag: String,
    moveClass: String
  }),
  setup(e, { slots: t }) {
    const n = st(), o = Nf();
    let l, r;
    return Fn(() => {
      if (!l.length)
        return;
      const i = e.moveClass || `${e.name || "v"}-move`;
      if (!vv(
        l[0].el,
        n.vnode.el,
        i
      )) {
        l = [];
        return;
      }
      l.forEach(dv), l.forEach(fv);
      const a = l.filter(pv);
      Fi(n.vnode.el), a.forEach((s) => {
        const c = s.el, u = c.style;
        Zt(c, i), u.transform = u.webkitTransform = u.transitionDuration = "";
        const d = c[ur] = (p) => {
          p && p.target !== c || (!p || p.propertyName.endsWith("transform")) && (c.removeEventListener("transitionend", d), c[ur] = null, xn(c, i));
        };
        c.addEventListener("transitionend", d);
      }), l = [];
    }), () => {
      const i = Fe(e), a = Kp(i);
      let s = i.tag || pe;
      if (l = [], r)
        for (let c = 0; c < r.length; c++) {
          const u = r[c];
          u.el && u.el instanceof Element && (l.push(u), ul(
            u,
            Oi(
              u,
              a,
              o,
              n
            )
          ), Pc.set(
            u,
            u.el.getBoundingClientRect()
          ));
        }
      r = t.default ? Yu(t.default()) : [];
      for (let c = 0; c < r.length; c++) {
        const u = r[c];
        u.key != null && ul(
          u,
          Oi(u, a, o, n)
        );
      }
      return N(s, null, r);
    };
  }
}), cv = uv;
function dv(e) {
  const t = e.el;
  t[ur] && t[ur](), t[ws] && t[ws]();
}
function fv(e) {
  Tc.set(e, e.el.getBoundingClientRect());
}
function pv(e) {
  const t = Pc.get(e), n = Tc.get(e), o = t.left - n.left, l = t.top - n.top;
  if (o || l) {
    const r = e.el.style;
    return r.transform = r.webkitTransform = `translate(${o}px,${l}px)`, r.transitionDuration = "0s", e;
  }
}
function vv(e, t, n) {
  const o = e.cloneNode(), l = e[xo];
  l && l.forEach((a) => {
    a.split(/\s+/).forEach((s) => s && o.classList.remove(s));
  }), n.split(/\s+/).forEach((a) => a && o.classList.add(a)), o.style.display = "none";
  const r = t.nodeType === 1 ? t : t.parentNode;
  r.appendChild(o);
  const { hasTransform: i } = Oc(o);
  return r.removeChild(o), i;
}
const Mn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Ce(t) ? (n) => Nl(t, n) : t;
};
function mv(e) {
  e.target.composing = !0;
}
function Cs(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Dt = Symbol("_assign"), pl = {
  created(e, { modifiers: { lazy: t, trim: n, number: o } }, l) {
    e[Dt] = Mn(l);
    const r = o || l.props && l.props.type === "number";
    cn(e, t ? "change" : "input", (i) => {
      if (i.target.composing) return;
      let a = e.value;
      n && (a = a.trim()), r && (a = Zl(a)), e[Dt](a);
    }), n && cn(e, "change", () => {
      e.value = e.value.trim();
    }), t || (cn(e, "compositionstart", mv), cn(e, "compositionend", Cs), cn(e, "change", Cs));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: o, trim: l, number: r } }, i) {
    if (e[Dt] = Mn(i), e.composing) return;
    const a = (r || e.type === "number") && !/^0\d/.test(e.value) ? Zl(e.value) : e.value, s = t ?? "";
    a !== s && (document.activeElement === e && e.type !== "range" && (o && t === n || l && e.value.trim() === s) || (e.value = s));
  }
}, hv = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Dt] = Mn(n), cn(e, "change", () => {
      const o = e._modelValue, l = So(e), r = e.checked, i = e[Dt];
      if (Ce(o)) {
        const a = na(o, l), s = a !== -1;
        if (r && !s)
          i(o.concat(l));
        else if (!r && s) {
          const c = [...o];
          c.splice(a, 1), i(c);
        }
      } else if (Po(o)) {
        const a = new Set(o);
        r ? a.add(l) : a.delete(l), i(a);
      } else
        i($c(e, r));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: _s,
  beforeUpdate(e, t, n) {
    e[Dt] = Mn(n), _s(e, t, n);
  }
};
function _s(e, { value: t, oldValue: n }, o) {
  e._modelValue = t;
  let l;
  if (Ce(t))
    l = na(t, o.props.value) > -1;
  else if (Po(t))
    l = t.has(o.props.value);
  else {
    if (t === n) return;
    l = to(t, $c(e, !0));
  }
  e.checked !== l && (e.checked = l);
}
const gv = {
  created(e, { value: t }, n) {
    e.checked = to(t, n.props.value), e[Dt] = Mn(n), cn(e, "change", () => {
      e[Dt](So(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, o) {
    e[Dt] = Mn(o), t !== n && (e.checked = to(t, o.props.value));
  }
}, ll = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, o) {
    const l = Po(t);
    cn(e, "change", () => {
      const r = Array.prototype.filter.call(e.options, (i) => i.selected).map(
        (i) => n ? Zl(So(i)) : So(i)
      );
      e[Dt](
        e.multiple ? l ? new Set(r) : r : r[0]
      ), e._assigning = !0, We(() => {
        e._assigning = !1;
      });
    }), e[Dt] = Mn(o);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    xs(e, t);
  },
  beforeUpdate(e, t, n) {
    e[Dt] = Mn(n);
  },
  updated(e, { value: t }) {
    e._assigning || xs(e, t);
  }
};
function xs(e, t) {
  const n = e.multiple, o = Ce(t);
  if (!(n && !o && !Po(t))) {
    for (let l = 0, r = e.options.length; l < r; l++) {
      const i = e.options[l], a = So(i);
      if (n)
        if (o) {
          const s = typeof a;
          s === "string" || s === "number" ? i.selected = t.some((c) => String(c) === String(a)) : i.selected = na(t, a) > -1;
        } else
          i.selected = t.has(a);
      else if (to(So(i), t)) {
        e.selectedIndex !== l && (e.selectedIndex = l);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function So(e) {
  return "_value" in e ? e._value : e.value;
}
function $c(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const yv = {
  created(e, t, n) {
    Al(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    Al(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, o) {
    Al(e, t, n, o, "beforeUpdate");
  },
  updated(e, t, n, o) {
    Al(e, t, n, o, "updated");
  }
};
function bv(e, t) {
  switch (e) {
    case "SELECT":
      return ll;
    case "TEXTAREA":
      return pl;
    default:
      switch (t) {
        case "checkbox":
          return hv;
        case "radio":
          return gv;
        default:
          return pl;
      }
  }
}
function Al(e, t, n, o, l) {
  const i = bv(
    e.tagName,
    n.props && n.props.type
  )[l];
  i && i(e, t, n, o);
}
const wv = ["ctrl", "shift", "alt", "meta"], Cv = {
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
  exact: (e, t) => wv.some((n) => e[`${n}Key`] && !t.includes(n))
}, Ze = (e, t) => {
  const n = e._withMods || (e._withMods = {}), o = t.join(".");
  return n[o] || (n[o] = ((l, ...r) => {
    for (let i = 0; i < t.length; i++) {
      const a = Cv[t[i]];
      if (a && a(l, t)) return;
    }
    return e(l, ...r);
  }));
}, _v = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, yt = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), o = t.join(".");
  return n[o] || (n[o] = ((l) => {
    if (!("key" in l))
      return;
    const r = gn(l.key);
    if (t.some(
      (i) => i === r || _v[i] === r
    ))
      return e(l);
  }));
}, xv = /* @__PURE__ */ it({ patchProp: iv }, Up);
let Ss;
function Sv() {
  return Ss || (Ss = vp(xv));
}
const kv = ((...e) => {
  const t = Sv().createApp(...e), { mount: n } = t;
  return t.mount = (o) => {
    const l = Ov(o);
    if (!l) return;
    const r = t._component;
    !Ae(r) && !r.render && !r.template && (r.template = l.innerHTML), l.nodeType === 1 && (l.textContent = "");
    const i = n(l, !1, Ev(l));
    return l instanceof Element && (l.removeAttribute("v-cloak"), l.setAttribute("data-v-app", "")), i;
  }, t;
});
function Ev(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Ov(e) {
  return tt(e) ? document.querySelector(e) : e;
}
function qi(e) {
  return typeof e == "string" ? `'${e}'` : new Pv().serialize(e);
}
const Av = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", Pl = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[Av.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function oi(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let o = 0;
  for (let l = 0; l < n; l++) {
    const r = e.charCodeAt(l), i = t.charCodeAt(l);
    if (r === i) continue;
    const a = r < 128 && Pl[r] ? Pl[r] : r + 128, s = i < 128 && Pl[i] ? Pl[i] : i + 128;
    if (a !== s) return a < s ? -1 : 1;
    o === 0 && (o = r > i ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : o;
}
const Pv = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      Va(this, t, /* @__PURE__ */ new Map());
    }
    compare(o, l) {
      const r = typeof o, i = typeof l;
      return r === "string" && i === "string" ? oi(o, l) : r === "number" && i === "number" ? o - l : oi(this.serialize(o, !0), this.serialize(l, !0));
    }
    serialize(o, l) {
      if (o === null) return "null";
      switch (typeof o) {
        case "string":
          return l ? o : `'${o}'`;
        case "bigint":
          return `${o}n`;
        case "object":
          return this.$object(o);
        case "function":
          return this.$function(o);
      }
      return String(o);
    }
    serializeObject(o) {
      const l = Object.prototype.toString.call(o);
      if (l !== "[object Object]") return this.serializeBuiltInType(l.length < 10 ? `unknown:${l}` : l.slice(8, -1), o);
      const r = o.constructor, i = r === Object || r === void 0 ? "" : r.name;
      if (i !== "" && globalThis[i] === r) return this.serializeBuiltInType(i, o);
      if ("toJSON" in o && typeof o.toJSON == "function") {
        const c = o.toJSON();
        return i + (c !== null && typeof c == "object" ? this.$object(c) : `(${this.serialize(c)})`);
      }
      const a = Object.keys(o).sort(oi);
      let s = `${i}{`;
      for (let c = 0; c < a.length; c++) {
        const u = a[c];
        s += `${u}:${this.serialize(o[u])}`, c < a.length - 1 && (s += ",");
      }
      return s + "}";
    }
    serializeBuiltInType(o, l) {
      const r = this["$" + o];
      if (r) return r.call(this, l);
      if (typeof l.entries == "function") return this.serializeObjectEntries(o, l.entries());
      throw new Error(`Cannot serialize ${o}`);
    }
    serializeObjectEntries(o, l) {
      const r = Array.from(l).sort((a, s) => this.compare(a[0], s[0]));
      let i = `${o}{`;
      for (let a = 0; a < r.length; a++) {
        const [s, c] = r[a];
        i += `${this.serialize(s, !0)}:${this.serialize(c)}`, a < r.length - 1 && (i += ",");
      }
      return i + "}";
    }
    $object(o) {
      let l = No(this, t).get(o);
      return l === void 0 && (No(this, t).set(o, `#${No(this, t).size}`), l = this.serializeObject(o), No(this, t).set(o, l)), l;
    }
    $function(o) {
      const l = Function.prototype.toString.call(o);
      return l.slice(-15) === "[native code] }" ? `${o.name || ""}()[native]` : `${o.name}(${o.length})${l.replace(/\s*\n\s*/g, "")}`;
    }
    $Array(o) {
      let l = "[";
      for (let r = 0; r < o.length; r++)
        l += this.serialize(o[r]), r < o.length - 1 && (l += ",");
      return l + "]";
    }
    $Date(o) {
      try {
        return `Date(${o.toISOString()})`;
      } catch {
        return "Date(null)";
      }
    }
    $ArrayBuffer(o) {
      return `ArrayBuffer[${new Uint8Array(o).join(",")}]`;
    }
    $Set(o) {
      return `Set${this.$Array(Array.from(o).sort((l, r) => this.compare(l, r)))}`;
    }
    $Map(o) {
      return this.serializeObjectEntries("Map", o.entries());
    }
  }
  t = new WeakMap();
  for (const n of [
    "Error",
    "RegExp",
    "URL"
  ]) e.prototype["$" + n] = function(o) {
    return `${n}(${o})`;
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
  ]) e.prototype["$" + n] = function(o) {
    return `${n}[${o.join(",")}]`;
  };
  for (const n of ["BigInt64Array", "BigUint64Array"]) e.prototype["$" + n] = function(o) {
    return `${n}[${o.join("n,")}${o.length > 0 ? "n" : ""}]`;
  };
  return e;
})();
function Pn(e, t) {
  return e === t || qi(e) === qi(t);
}
function Tv(e, t, n) {
  const o = e.findIndex((a) => Pn(a, t)), l = e.findIndex((a) => Pn(a, n));
  if (o === -1 || l === -1) return [];
  const [r, i] = [o, l].sort((a, s) => a - s);
  return e.slice(r, i + 1);
}
function li(e, t = Number.NEGATIVE_INFINITY, n = Number.POSITIVE_INFINITY) {
  return Math.min(n, Math.max(t, e));
}
const $v = "2.13.1";
function Iv(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function Rv(e, t) {
  return [(l) => {
    const r = dn(t, l);
    if (r || r === null) return r;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (l) => (bl(t, l), l)];
}
function Fv(e, t, n) {
  const o = Symbol.for(`reka-ui@${e}:${Iv(t, n)}`);
  return Rv(t, o);
}
function nt(e, t) {
  return Fv($v, e, t);
}
function ga(e) {
  return typeof e == "string" && !e.includes("-");
}
function Nn(e, t, n) {
  return !n && t !== "template" && ga(t) ? e || void 0 : e;
}
const qv = [
  "button",
  "input",
  "select",
  "textarea",
  "fieldset",
  "option",
  "optgroup"
];
function Ic(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && ga(e) && e !== "template" && !qv.includes(e) ? "true" : void 0;
}
function Je() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function ya(e, t, n) {
  const o = n.originalEvent.target, l = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && o.addEventListener(e, t, { once: !0 }), o.dispatchEvent(l);
}
function Mv(e) {
  var n;
  if (typeof window > "u" || typeof e != "object" || e === null) return !1;
  const t = ((n = e.ownerDocument) == null ? void 0 : n.defaultView) ?? window;
  return e instanceof HTMLElement || e instanceof t.HTMLElement;
}
function eo(e) {
  return e == null;
}
function On(e, t) {
  return eo(e) ? !1 : Array.isArray(e) ? e.some((n) => Pn(n, t)) : Pn(e, t);
}
function io(e, t) {
  return To() ? ($o(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function zl() {
  const e = /* @__PURE__ */ new Set(), t = (r) => {
    e.delete(r);
  };
  return {
    on: (r) => {
      e.add(r);
      const i = () => t(r);
      return io(i), { off: i };
    },
    off: t,
    trigger: (...r) => Promise.all(Array.from(e).map((i) => i(...r))),
    clear: () => {
      e.clear();
    }
  };
}
// @__NO_SIDE_EFFECTS__
function Dv(e) {
  let t = !1, n;
  const o = yu(!0);
  return ((...l) => (t || (n = o.run(() => e(...l)), t = !0), n));
}
const at = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const Lv = (e) => typeof e < "u", Vv = (e) => e != null, Bv = Object.prototype.toString, Nv = (e) => Bv.call(e) === "[object Object]", jv = () => {
}, ks = /* @__PURE__ */ Uv();
function Uv() {
  var e, t, n;
  return at && !!(!((e = window) === null || e === void 0 || (e = e.navigator) === null || e === void 0) && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) === null || t === void 0 || (t = t.navigator) === null || t === void 0 ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test((n = window) === null || n === void 0 ? void 0 : n.navigator.userAgent));
}
function Wl(e) {
  return Array.isArray(e) ? e : [e];
}
function Hv(e) {
  return st();
}
// @__NO_SIDE_EFFECTS__
function Kv(e) {
  if (!at) return e;
  let t = 0, n, o;
  const l = () => {
    t -= 1, o && t <= 0 && (o.stop(), n = void 0, o = void 0);
  };
  return ((...r) => (t += 1, o || (o = yu(!0), n = o.run(() => e(...r))), io(l), n));
}
function Rc(e, t = 1e4) {
  return Lu((n, o) => {
    let l = Xe(e), r;
    const i = () => setTimeout(() => {
      l = Xe(e), o();
    }, Xe(t));
    return io(() => {
      clearTimeout(r);
    }), {
      get() {
        return n(), l;
      },
      set(a) {
        l = a, o(), clearTimeout(r), r = i();
      }
    };
  });
}
function zv(e, t) {
  Hv() && Tt(e, t);
}
function Wv(e, t, n = {}) {
  const { immediate: o = !0, immediateCallback: l = !1 } = n, r = ct(!1);
  let i;
  function a() {
    i && (clearTimeout(i), i = void 0);
  }
  function s() {
    r.value = !1, a();
  }
  function c(...u) {
    l && e(), a(), r.value = !0, i = setTimeout(() => {
      r.value = !1, i = void 0, e(...u);
    }, Xe(t));
  }
  return o && (r.value = !0, at && c()), io(s), {
    isPending: Sn(r),
    start: c,
    stop: s
  };
}
function Gv(e = 1e3, t = {}) {
  const { controls: n = !1, callback: o } = t, l = Wv(o ?? jv, e, t), r = A(() => !l.isPending.value);
  return n ? {
    ready: r,
    ...l
  } : r;
}
function Yv(e, t, n) {
  return fe(e, t, {
    ...n,
    immediate: !0
  });
}
const Io = at ? window : void 0;
function Lt(e) {
  var t;
  const n = Xe(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function no(...e) {
  const t = (o, l, r, i) => (o.addEventListener(l, r, i), () => o.removeEventListener(l, r, i)), n = A(() => {
    const o = Wl(Xe(e[0])).filter((l) => l != null);
    return o.every((l) => typeof l != "string") ? o : void 0;
  });
  return Yv(() => {
    var o, l;
    return [
      (o = (l = n.value) === null || l === void 0 ? void 0 : l.map((r) => Lt(r))) !== null && o !== void 0 ? o : [Io].filter((r) => r != null),
      Wl(Xe(n.value ? e[1] : e[0])),
      Wl(v(n.value ? e[2] : e[1])),
      Xe(n.value ? e[3] : e[2])
    ];
  }, ([o, l, r, i], a, s) => {
    if (!(o != null && o.length) || !(l != null && l.length) || !(r != null && r.length)) return;
    const c = Nv(i) ? { ...i } : i, u = o.flatMap((d) => l.flatMap((p) => r.map((f) => t(d, p, f, c))));
    s(() => {
      u.forEach((d) => d());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function Fc() {
  const e = ct(!1), t = st();
  return t && Ge(() => {
    e.value = !0;
  }, t), e;
}
// @__NO_SIDE_EFFECTS__
function qc(e) {
  const t = /* @__PURE__ */ Fc();
  return A(() => (t.value, !!e()));
}
function Jv(e, t, n = {}) {
  const { window: o = Io, ...l } = n;
  let r;
  const i = /* @__PURE__ */ qc(() => o && "MutationObserver" in o), a = () => {
    r && (r.disconnect(), r = void 0);
  }, s = fe(A(() => {
    const d = Wl(Xe(e)).map(Lt).filter(Vv);
    return new Set(d);
  }), (d) => {
    a(), i.value && d.size && (r = new MutationObserver(t), d.forEach((p) => r.observe(p, l)));
  }, {
    immediate: !0,
    flush: "post"
  }), c = () => r == null ? void 0 : r.takeRecords(), u = () => {
    s(), a();
  };
  return io(u), {
    isSupported: i,
    stop: u,
    takeRecords: c
  };
}
function Xv(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function Mc(...e) {
  let t, n, o = {};
  e.length === 3 ? (t = e[0], n = e[1], o = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], o = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const { target: l = Io, eventName: r = "keydown", passive: i = !1, dedupe: a = !1 } = o, s = Xv(t);
  return no(l, r, (u) => {
    u.repeat && Xe(a) || s(u) && n(u);
  }, i);
}
function Zv(e, t = {}) {
  const { immediate: n = !0, fpsLimit: o = null, window: l = Io, once: r = !1 } = t, i = ct(!1), a = A(() => {
    const f = Xe(o);
    return f ? 1e3 / f : null;
  });
  let s = 0, c = null;
  function u(f) {
    if (!i.value || !l) return;
    s || (s = f);
    const m = f - s;
    if (a.value && m < a.value) {
      c = l.requestAnimationFrame(u);
      return;
    }
    if (s = f, e({
      delta: m,
      timestamp: f
    }), r) {
      i.value = !1, c = null;
      return;
    }
    c = l.requestAnimationFrame(u);
  }
  function d() {
    !i.value && l && (i.value = !0, s = 0, c = l.requestAnimationFrame(u));
  }
  function p() {
    i.value = !1, c != null && l && (l.cancelAnimationFrame(c), c = null);
  }
  return n && d(), io(p), {
    isActive: Sn(i),
    pause: p,
    resume: d
  };
}
function Qv(e) {
  return JSON.parse(JSON.stringify(e));
}
function em(e, t, n = {}) {
  const { window: o = Io, ...l } = n;
  let r;
  const i = /* @__PURE__ */ qc(() => o && "ResizeObserver" in o), a = () => {
    r && (r.disconnect(), r = void 0);
  }, s = fe(A(() => {
    const u = Xe(e);
    return Array.isArray(u) ? u.map((d) => Lt(d)) : [Lt(u)];
  }), (u) => {
    if (a(), i.value && o) {
      r = new ResizeObserver(t);
      for (const d of u) d && r.observe(d, l);
    }
  }, {
    immediate: !0,
    flush: "post"
  }), c = () => {
    a(), s();
  };
  return io(c), {
    isSupported: i,
    stop: c
  };
}
// @__NO_SIDE_EFFECTS__
function nn(e, t, n, o = {}) {
  var l, r;
  const { clone: i = !1, passive: a = !1, eventName: s, deep: c = !1, defaultValue: u, shouldEmit: d } = o, p = st(), f = n || (p == null ? void 0 : p.emit) || (p == null || (l = p.$emit) === null || l === void 0 ? void 0 : l.bind(p)) || (p == null || (r = p.proxy) === null || r === void 0 || (r = r.$emit) === null || r === void 0 ? void 0 : r.bind(p == null ? void 0 : p.proxy));
  let m = s;
  t || (t = "modelValue"), m = m || `update:${t.toString()}`;
  const h = (_) => i ? typeof i == "function" ? i(_) : Qv(_) : _, y = () => Lv(e[t]) ? h(e[t]) : u, b = (_) => {
    d ? d(_) && f(m, _) : f(m, _);
  };
  if (a) {
    const _ = q(y());
    let g = !1;
    return fe(() => e[t], (C) => {
      g || (g = !0, _.value = h(C), We(() => g = !1));
    }), fe(_, (C) => {
      !g && (C !== e[t] || c) && b(C);
    }, { deep: c }), _;
  } else return A({
    get() {
      return y();
    },
    set(_) {
      b(_);
    }
  });
}
function ba(e) {
  return e ? e.flatMap((t) => t.type === pe ? ba(t.children) : [t]) : [];
}
const tm = /* @__PURE__ */ Object.freeze({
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
}), nm = /\{(\w+)\}/g;
function om(e, t, n = {}) {
  return typeof t == "function" ? t(n) : t.replace(nm, (o, l) => l in n ? String(n[l]) : o);
}
const lm = (e, ...t) => om(e, tm[e], t[0]), [Ro, OC] = /* @__PURE__ */ nt("ConfigProvider"), cr = /* @__PURE__ */ new WeakMap();
function Dc(e, t) {
  let n = cr.get(e);
  n || (n = {
    owners: /* @__PURE__ */ new Set(),
    original: e.body.style.pointerEvents
  }, cr.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function Lc(e, t) {
  const n = cr.get(e);
  n != null && n.owners.delete(t) && n.owners.size === 0 && (cr.delete(e), e.body.style.pointerEvents = n.original);
}
const Es = Symbol("useBodyScrollLock"), rm = /* @__PURE__ */ Kv(() => {
  const e = q(/* @__PURE__ */ new Map()), t = q();
  let n, o, l = 0;
  const r = A(() => {
    for (const u of e.value.values()) if (u) return !0;
    return !1;
  }), i = Ro({ scrollBody: q(!0) });
  let a = null;
  const s = () => {
    if (n && (document.body.style.paddingRight = n.paddingRight, document.body.style.marginRight = n.marginRight, n = void 0), Lc(document, Es), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", o !== void 0) {
      const { style: u } = document.documentElement;
      u.removeProperty("overflow");
      for (const { property: d, value: p, priority: f } of o) u.setProperty(d, p, f);
      o = void 0;
    }
    ks && (a == null || a()), t.value = void 0;
  }, c = (u) => {
    if (document.body.style.overflow = "hidden", u && o === void 0) {
      const { style: d } = document.documentElement;
      o = im(d), d.overflow = "hidden";
    }
  };
  return fe(r, (u, d) => {
    var h;
    if (!at) return;
    if (l++, !u) {
      d && s();
      return;
    }
    const p = l;
    t.value === void 0 && (t.value = document.body.style.overflow);
    const f = window.innerWidth - document.documentElement.clientWidth, m = Os(document.documentElement) || Os(document.body);
    if (f > 0) {
      const { style: y } = document.body;
      n ?? (n = {
        paddingRight: y.paddingRight,
        marginRight: y.marginRight
      });
      const b = (h = i.scrollBody) == null ? void 0 : h.value;
      if (b) {
        const _ = typeof b == "object" ? b : {}, { padding: g = _.margin !== !0, margin: C = !1 } = _, I = getComputedStyle(document.body), M = (x, D) => x === !0 ? `${(Number.parseFloat(D) || 0) + f}px` : typeof x == "number" ? `${x}px` : String(x), L = g === !1 ? void 0 : M(g, I.paddingRight), j = C === !1 ? void 0 : M(C, I.marginRight);
        L !== void 0 && (y.paddingRight = L), j !== void 0 && (y.marginRight = j);
      }
      document.documentElement.style.setProperty("--scrollbar-width", `${f}px`), c(m);
    }
    if (ks) {
      let y;
      const b = no(document, [
        "touchstart",
        "touchend",
        "touchcancel"
      ], (g) => {
        const C = g.touches[0];
        y = g.type === "touchstart" && g.touches.length === 1 ? {
          identifier: C.identifier,
          x: C.clientX,
          y: C.clientY
        } : void 0;
      }, { passive: !0 }), _ = no(document, "touchmove", (g) => {
        const C = g.touches[0];
        y && g.touches.length === 1 && C.identifier === y.identifier && Math.hypot(C.clientX - y.x, C.clientY - y.y) <= 0.01 || (y = void 0, sm(g));
      }, { passive: !1 });
      a = () => {
        b(), _();
      };
    }
    We(() => {
      !r.value || p !== l || (Dc(document, Es), c(m));
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function wa(e) {
  const t = Math.random().toString(36).substring(2, 7), n = rm();
  n.value.set(t, e ?? !1);
  const o = A({
    get: () => n.value.get(t) ?? !1,
    set: (l) => n.value.set(t, l)
  });
  return zv(() => {
    n.value.delete(t);
  }), o;
}
function im(e) {
  const t = (o) => ({
    property: o,
    value: e.getPropertyValue(o),
    priority: e.getPropertyPriority(o)
  }), n = [t("overflow-x"), t("overflow-y")].filter(({ value: o }) => o);
  return n.length ? n : [t("overflow")].filter(({ value: o }) => o);
}
const am = /\bsize\b/;
function Os(e) {
  const { contain: t, containerType: n, contentVisibility: o } = getComputedStyle(e);
  return !!t && t !== "none" || am.test(n ?? "") || !!o && o !== "visible";
}
function Vc(e) {
  const t = window.getComputedStyle(e);
  if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
  {
    const n = e.parentNode;
    return !(n instanceof Element) || n.tagName === "BODY" ? !1 : Vc(n);
  }
}
function sm(e) {
  const t = e || window.event, n = t.target;
  return n instanceof Element && Vc(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
const um = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, cm = /android/i;
function dm() {
  return typeof navigator < "u" && cm.test(navigator.userAgent);
}
function Bc(e) {
  const t = q(!1), n = q(!0), o = q(!1), l = A(() => t.value && n.value);
  function r() {
    t.value = !0, n.value = !0, o.value = !1;
  }
  function i(s) {
    s.data && (um.test(s.data) ? (n.value = !0, o.value = !0) : dm() && !o.value && (n.value = !1));
  }
  function a(s) {
    We(() => {
      t.value = !1, e == null || e(s);
    });
  }
  return {
    isComposing: t,
    shouldDeferInput: l,
    handleCompositionStart: r,
    handleCompositionUpdate: i,
    handleCompositionEnd: a
  };
}
function Ca(e) {
  const t = Ro({ dir: q("ltr") });
  return A(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function Lr(e) {
  const t = st(), n = t == null ? void 0 : t.type.emits, o = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((l) => {
    o[Xo(Et(l))] = (...r) => e(l, ...r);
  }), o;
}
const As = /^[\x20-\x7E]*$/, Mi = new RegExp("\\p{M}", "gu"), fm = /[\p{P}\s]/u, pm = new RegExp("\\p{Decimal_Number}{2}", "u");
function Ps(e, t) {
  if (t != null && t.ignorePunctuation && fm.test(e) || t != null && t.numeric && pm.test(e)) return !0;
  if (As.test(e)) return !1;
  const n = e.normalize("NFD").replace(Mi, "");
  return n.length !== e.length || !As.test(n);
}
function vm(e) {
  const t = A(() => v(e)), n = A(() => new Intl.Collator("en", {
    usage: "search",
    ...t.value
  })), o = A(() => {
    var a;
    const r = n.value.compare;
    if (((a = t.value) == null ? void 0 : a.usage) !== "sort") return r;
    const i = new Intl.Collator("en", {
      ...t.value,
      usage: "search"
    }).compare;
    return (s, c) => {
      const u = r(s, c);
      return u === 0 ? 0 : i(s, c) || u;
    };
  });
  function l(r, i, a) {
    if (i.length === 0) return !0;
    r = r.normalize("NFC"), i = i.normalize("NFC");
    const s = n.value.compare;
    if (r[a](i)) return !0;
    if (!r.length) return !1;
    const c = Math.min(r.length, i.length), u = r.length - c, d = a === "endsWith" ? u : 0, p = a === "startsWith" ? 0 : u;
    for (let _ = d; _ <= p; _++) if (s(r.slice(_, _ + c), i) === 0) return !0;
    const f = t.value;
    if (!Ps(r, f) && !Ps(i, f)) return !1;
    const m = [0];
    for (const _ of r) m.push(m.at(-1) + _.length);
    const h = o.value, y = a === "startsWith" ? 1 : m.length - 1, b = a !== "startsWith" && r.search(Mi) < 0 && i.search(Mi) < 0;
    for (let _ = 0; _ < y; _++) {
      const g = m[_], C = r.slice(g, m[_ + 1]);
      if (b && _ + 1 < y && s(C, "") === 0) {
        if (a === "includes" && s(C, i) === 0) return !0;
        continue;
      }
      const I = h(r.slice(g), i);
      if (I === 0) return !0;
      if (a === "endsWith" || _ + 2 === m.length) continue;
      const M = h(C, i);
      if (M === 0) return !0;
      if (M > 0 || I < 0) continue;
      let L = _ + 2, j = m.length - 2;
      for (; L <= j; ) {
        const x = Math.floor((L + j) / 2), D = h(r.slice(g, m[x]), i);
        if (D === 0) return !0;
        D < 0 ? L = x + 1 : j = x - 1;
      }
    }
    return !1;
  }
  return {
    startsWith: (r, i) => l(r, i, "startsWith"),
    endsWith: (r, i) => l(r, i, "endsWith"),
    contains: (r, i) => l(r, i, "includes")
  };
}
let ri = 0;
function mm(e = !0) {
  Vt((t) => {
    if (!at || !Xe(e)) return;
    const n = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", n[0] ?? dr()), document.body.insertAdjacentElement("beforeend", n[1] ?? dr()), ri++, t(() => {
      ri === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((o) => o.remove()), ri--;
    });
  });
}
function dr(e = "data-reka-focus-guard") {
  const t = document.createElement("span");
  return t.setAttribute(e, ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
function _a(e) {
  return A(() => {
    var t;
    return Xe(e) ? !!((t = Lt(e)) != null && t.closest("form")) : !0;
  });
}
function Nc(e, t) {
  if (!t.default) return null;
  const n = ba(t.default()), o = n.findIndex((s) => s.type !== Yt);
  if (o === -1) return n;
  const l = n[o], r = l.props ? Ee(e, l.props) : e;
  r !== e && delete r.ref;
  const i = qn({
    ...l,
    props: {}
  }, r);
  i.props.disabled === !1 && ga(i.type) && (i.props.disabled = void 0);
  const a = Ic(i.type, i.props);
  return a && (i.props["aria-disabled"] = a), n.length === 1 ? i : (n[o] = i, n);
}
const Ts = /* @__PURE__ */ ve({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup() {
    const { attrs: e, slots: t } = st();
    return () => Nc(e, t);
  }
}), hm = [
  "area",
  "img",
  "input"
];
function Di(e) {
  return !!e && typeof e == "object" && (!!e.template || Di(e.extends) || Array.isArray(e.mixins) && e.mixins.some(Di));
}
function gm(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : Di(t);
}
const ym = /^[a-z][\w.-]*$/i, bm = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, wm = /[_.]/;
function Cm(e) {
  return !ym.test(e) || bm.test(e) ? !1 : e.includes("-") || !wm.test(e);
}
function _m(e) {
  return typeof e == "string" ? !Cm(e) : gm(e);
}
const Pe = /* @__PURE__ */ ve({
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
    const { attrs: t, slots: n } = st(), o = Fe(e);
    return () => {
      const l = o.as;
      if (o.asChild || l === "template") return Nc(t, n);
      if (typeof l == "string" && hm.includes(l)) return pt(l, t);
      const i = _m(l) ? "div" : l, a = Ic(i, t);
      return pt(i, a ? {
        ...t,
        "aria-disabled": a
      } : t, { default: n.default });
    };
  }
});
function xa(e) {
  var t;
  if (e && "$el" in e && ["#text", "#comment"].includes((t = e.$el) == null ? void 0 : t.nodeName)) {
    let n = e.$.subTree;
    for (; n.component; ) n = n.component.subTree;
    const o = e.$el.nextElementSibling;
    return n.anchor && o && o.compareDocumentPosition(n.anchor) & 4 ? o : void 0;
  }
  return Lt(e);
}
function Dn() {
  const e = q(), t = A(() => xa(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function Te() {
  const e = st(), t = q(), n = A(() => i());
  function o() {
    var m;
    r((m = t.value) == null ? void 0 : m.$), n.value !== i() && Of(t);
  }
  Fn(o);
  let l;
  function r(m) {
    var h;
    for (; m; m = (h = m.subTree) == null ? void 0 : h.component)
      m.type === Pe && !m.props.asChild && m.props.as !== "template" || (l ?? (l = /* @__PURE__ */ new WeakSet()), l.has(m) || (l.add(m), Fn(o, m)));
  }
  function i() {
    return xa(t.value);
  }
  if (!at) return {
    forwardRef: (m) => {
      t.value = m;
    },
    currentRef: t,
    currentElement: n
  };
  const a = Object.assign({}, e.exposed), s = {};
  for (const m in e.props) Object.defineProperty(s, m, {
    enumerable: !0,
    configurable: !0,
    get: () => e.props[m]
  });
  if (Object.keys(a).length > 0) for (const m in a) Object.defineProperty(s, m, {
    enumerable: !0,
    configurable: !0,
    get: () => a[m]
  });
  Object.defineProperty(s, "$el", {
    enumerable: !0,
    configurable: !0,
    get: () => {
      const m = t.value;
      return m ? m instanceof Element ? m : m.$el : e.vnode.el;
    }
  }), e.exposed = s;
  let c, u, d = [];
  function p(m) {
    let h = 0;
    for (const y in m) if (d[h++] !== y) return !1;
    return h === d.length;
  }
  function f(m) {
    if (m && m === c && m.$.exposed === u && m.$.vnode.el && p(u)) {
      t.value = m;
      return;
    }
    const h = !m || "$el" in m && !(m.$ ? m.$.vnode.el : m.$el);
    if (t.value = h ? null : m, c = void 0, u = void 0, d = [], h) {
      e.exposed = s, n.value;
      return;
    }
    if (r(m.$), !(m instanceof Element) && !Object.hasOwn(m, "$el")) {
      const y = m.$.exposed;
      let b = s;
      for (const _ in y) {
        d.push(_), b === s && (b = Object.defineProperties({}, Object.getOwnPropertyDescriptors(s)));
        const g = Object.getOwnPropertyDescriptor(s, _);
        Object.defineProperty(b, _, {
          enumerable: !0,
          configurable: !0,
          get: () => {
            var M, L;
            const C = t.value, I = C instanceof Element || (M = C == null ? void 0 : C.$) == null ? void 0 : M.exposed;
            return I && _ in I ? I[_] : (L = g == null ? void 0 : g.get) == null ? void 0 : L.call(g);
          }
        });
      }
      e.exposed = b, c = m, u = y;
    }
  }
  return {
    forwardRef: f,
    currentRef: t,
    currentElement: n
  };
}
function jc(e) {
  const t = st(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((i, a) => {
    const s = (t == null ? void 0 : t.type.props[a]).default;
    return s !== void 0 && (i[a] = s), i;
  }, {}), o = [];
  let l;
  if (t) {
    const i = l = ct(0);
    Ir(() => {
      let a = 0;
      for (const s in t.vnode.props) if (o[a++] !== s) {
        i.value++;
        return;
      }
      a !== o.length && i.value++;
    });
  }
  const r = Vu(e);
  return A(() => {
    l == null || l.value;
    const i = {}, a = (t == null ? void 0 : t.vnode.props) ?? {};
    return o.length = 0, Object.keys(a).forEach((s) => {
      o.push(s), i[Et(s)] = a[s];
    }), Object.keys({
      ...n,
      ...i
    }).reduce((s, c) => (r.value[c] !== void 0 && (s[c] = r.value[c]), s), {});
  });
}
function xm(e, t) {
  const n = jc(e), o = t ? Lr(t) : {};
  return A(() => ({
    ...n.value,
    ...o
  }));
}
function Uc() {
  var t, n;
  const e = (n = (t = st()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const ii = Symbol.for("reka-ui:agent"), fn = globalThis[ii] || (globalThis[ii] = {});
function Fo(e, t, n, o, l) {
  var r;
  (r = fn.root) == null || r.call(fn, e, t, n, o, l);
}
function Hc(e, t, n, o) {
  var l;
  (l = fn.item) == null || l.call(fn, e, t, n, o);
}
var Sm = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, uo = /* @__PURE__ */ new WeakMap(), Tl = /* @__PURE__ */ new WeakMap(), $l = {}, ai = 0, Kc = function(e) {
  return e && (e.host || Kc(e.parentNode));
}, km = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var o = Kc(n);
    return o && e.contains(o) ? o : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, Em = function(e, t, n, o) {
  var l = km(t, Array.isArray(e) ? e : [e]);
  $l[n] || ($l[n] = /* @__PURE__ */ new WeakMap());
  var r = $l[n], i = [], a = /* @__PURE__ */ new Set(), s = new Set(l), c = function(d) {
    !d || a.has(d) || (a.add(d), c(d.parentNode));
  };
  l.forEach(c);
  var u = function(d) {
    !d || s.has(d) || Array.prototype.forEach.call(d.children, function(p) {
      if (a.has(p))
        u(p);
      else
        try {
          var f = p.getAttribute(o), m = f !== null && f !== "false", h = (uo.get(p) || 0) + 1, y = (r.get(p) || 0) + 1;
          uo.set(p, h), r.set(p, y), i.push(p), h === 1 && m && Tl.set(p, !0), y === 1 && p.setAttribute(n, "true"), m || p.setAttribute(o, "true");
        } catch (b) {
          console.error("aria-hidden: cannot operate on ", p, b);
        }
    });
  };
  return u(t), a.clear(), ai++, function() {
    i.forEach(function(d) {
      var p = uo.get(d) - 1, f = r.get(d) - 1;
      uo.set(d, p), r.set(d, f), p || (Tl.has(d) || d.removeAttribute(o), Tl.delete(d)), f || d.removeAttribute(n);
    }), ai--, ai || (uo = /* @__PURE__ */ new WeakMap(), uo = /* @__PURE__ */ new WeakMap(), Tl = /* @__PURE__ */ new WeakMap(), $l = {});
  };
}, Om = function(e, t, n) {
  n === void 0 && (n = "data-aria-hidden");
  var o = Array.from(Array.isArray(e) ? e : [e]), l = Sm(e);
  return l ? (o.push.apply(o, Array.from(l.querySelectorAll("[aria-live], script"))), Em(o, l, n, "aria-hidden")) : function() {
    return null;
  };
};
function Am(e) {
  let t;
  function n() {
    t == null || t(), t = void 0;
  }
  fe(() => Lt(e), async (o, l, r) => {
    var s;
    if (n(), !o) return;
    let i = !1;
    if (r(() => {
      i = !0;
    }), await We(), await We(), i) return;
    let a = !1;
    try {
      a = !!(o != null && o.closest("[popover]:not(:popover-open)"));
    } catch {
    }
    a || ((s = fn.hiding) == null || s.call(fn), t = Om(o));
  }, { flush: "sync" }), Tt(n);
}
function mn(e, t = "reka") {
  const n = Ro({ useId: void 0 }), o = n.useId ? n.useId() : Tr();
  return t ? `${t}-${o}` : o;
}
function Pm() {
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
const Li = /* @__PURE__ */ new WeakMap();
function Tm(e, t, n) {
  let o = Li.get(e);
  o || Li.set(e, o = {});
  let l = o[t];
  if (l) return l;
  if (l = o[t] = {
    claims: /* @__PURE__ */ new Map(),
    types: /* @__PURE__ */ new Set(),
    id: ct()
  }, n) {
    const r = Object.getOwnPropertyDescriptor(e, t);
    let i = r == null ? void 0 : r.value;
    const a = r != null && r.get ? () => r.get.call(e) : () => i, { types: s, id: c } = l;
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !0,
      get() {
        const u = st(), d = a();
        return u && s.has(u.type) ? d : c.value || d;
      },
      set: r != null && r.set ? (u) => {
        r.set.call(e, u);
      } : (u) => {
        i = u;
      }
    });
  }
  return l;
}
function $s(e) {
  const t = e.claims.values().next().value;
  e.id.value !== t && (e.id.value = t);
}
function zc(e) {
  const t = e.attrs.id;
  return typeof t == "string" && t ? t : void 0;
}
function Is(e) {
  return e.provides;
}
function $m(e, t) {
  for (let n = e.parent; n; n = n.parent) {
    const o = Is(n);
    if (!(n.parent && o === Is(n.parent)) && Object.getOwnPropertySymbols(o).some((l) => o[l] === t))
      return n;
  }
}
function Go(e, t) {
  if (e) {
    if (e.component)
      t(e.component), Go(e.component.subTree, t);
    else if (e.suspense)
      Go(e.suspense.activeBranch, t), Go(e.suspense.pendingBranch, t);
    else if (Array.isArray(e.children)) for (const n of e.children) Go(n, t);
  }
}
function Im(e, t) {
  var o;
  const n = $m(e, t);
  !n || !n.update || ((o = n.proxy) == null || o.$forceUpdate(), Go(n.subTree, (l) => {
    var r;
    l !== e && !l.isUnmounted && l.update && ((r = l.proxy) == null || r.$forceUpdate());
  }));
}
function Wc(e) {
  var o, l;
  const t = (o = e.subTree) == null ? void 0 : o.el, n = t == null ? void 0 : t.id;
  return n && n !== ((l = e.subTree.props) == null ? void 0 : l.id) ? n : void 0;
}
function Rs(e, t, n, o, l, r) {
  var d;
  const i = !((d = Li.get(t)) != null && d[n]), a = Tm(t, n, o);
  a.types.add(e.type);
  const s = () => {
    const p = l && Wc(e) || zc(e);
    p ? a.claims.set(e, p) : a.claims.delete(e), $s(a);
  };
  s(), i && o && Im(e, t);
  let c, u;
  if (l) {
    const p = () => {
      var m;
      s();
      const f = (m = e.subTree) == null ? void 0 : m.el;
      f === u || typeof MutationObserver > "u" || (u = f ?? void 0, c ?? (c = new MutationObserver(s)), c.disconnect(), f instanceof Element && c.observe(f, {
        attributes: !0,
        attributeFilter: ["id"]
      }));
    };
    r ? Ge(p, e) : p(), Fn(p, e);
  } else Ir(s, e);
  Tt(() => {
    c == null || c.disconnect(), a.claims.delete(e), $s(a);
  }, e);
}
function Gc(e, t, n = !0) {
  const o = st();
  if (!o) return;
  const l = !!o.props.asChild;
  zc(o) ? Rs(o, e, t, n, l, !0) : l && Ge(() => {
    Wc(o) && Rs(o, e, t, n, !0, !1);
  });
}
function Rm(e) {
  const t = q(), n = A(() => {
    var r;
    return ((r = t.value) == null ? void 0 : r.width) ?? 0;
  }), o = A(() => {
    var r;
    return ((r = t.value) == null ? void 0 : r.height) ?? 0;
  });
  let l;
  return Ge(() => {
    const r = Lt(e);
    r ? (t.value = {
      width: r.offsetWidth,
      height: r.offsetHeight
    }, l = new ResizeObserver((i) => {
      if (!Array.isArray(i) || !i.length) return;
      const a = i[0];
      let s, c;
      if ("borderBoxSize" in a) {
        const u = a.borderBoxSize, d = Array.isArray(u) ? u[0] : u;
        s = d.inlineSize, c = d.blockSize;
      } else
        s = r.offsetWidth, c = r.offsetHeight;
      t.value = {
        width: s,
        height: c
      };
    }), l.observe(r, { box: "border-box" })) : t.value = void 0;
  }), At(() => {
    l == null || l.disconnect(), l = void 0;
  }), {
    width: n,
    height: o
  };
}
function Fm(e, t) {
  const n = q(e);
  function o(r) {
    return t[n.value][r] ?? n.value;
  }
  return {
    state: n,
    dispatch: (r) => {
      n.value = o(r);
    }
  };
}
function bn() {
  var e;
  return ((e = Ro(null)) == null ? void 0 : e.translate) ?? lm;
}
const Fs = /* @__PURE__ */ new WeakMap();
function Yc(e) {
  let t = Fs.get(e);
  return t || (t = q(0), Fs.set(e, t)), t;
}
function Jc(e, t) {
  for (const n of t) {
    const o = q(e[n]);
    Object.defineProperty(e, n, {
      enumerable: !0,
      get: () => o.value,
      set: (l) => {
        o.value = l;
      }
    });
  }
  return e;
}
function qm(e, t, n) {
  const o = Fr();
  let l = o.id;
  typeof l == "string" && l ? e.triggerId = l : e.triggerId, Ir(() => {
    o.id !== l && (l = o.id, typeof l == "string" && l && (e.triggerId = l));
  });
  const r = () => {
    var a;
    const i = (a = t.value) == null ? void 0 : a.id;
    i && i !== e.triggerId && (e.triggerId = i);
  };
  Ge(r), Fn(r);
}
function Xc(e, t) {
  qm({
    get triggerId() {
      return e.contentId;
    },
    set triggerId(n) {
      e.contentId = n;
    }
  }, t), Mm(e, t);
}
function Mm(e, t) {
  fe(t, (n) => {
    n != null && n.id && n.id !== e.contentId && (e.contentId = n.id);
  }, { flush: "post" });
}
function Zc(e, t) {
  const n = Yc(e), o = st();
  let l = !1;
  const r = (p) => {
    p !== l && (l = p, n.value += p ? 1 : -1);
  };
  let i = !1;
  const a = () => {
    const p = t.value;
    return !!p && (i ? p.isConnected : !!p.parentNode);
  };
  let s, c;
  const u = () => {
    var f;
    if (s ?? (s = new MutationObserver(() => {
      var m;
      a() ? !i && t.value.parentNode !== c && u() : (r(!1), i ? s.disconnect() : (m = o.proxy) == null || m.$forceUpdate());
    })), s.disconnect(), i) {
      l && s.observe(t.value.getRootNode(), {
        childList: !0,
        subtree: !0
      });
      return;
    }
    c = (f = t.value) == null ? void 0 : f.parentNode;
    const p = o.vnode.el;
    for (const m of c ? [c] : [p, p == null ? void 0 : p.parentNode]) m && s.observe(m, { childList: !0 });
  }, d = () => {
    r(a()), u();
  };
  Qu(() => {
    for (let p = o.parent; p && !i; p = p.parent) i = !!p.isDeactivated;
    r(!i);
  }), Ge(d), fe(t, d, { flush: "post" }), ua(() => {
    i = !1, d();
  }), ca(() => {
    i = !0, d();
  }), Tt(() => {
    s == null || s.disconnect(), r(!1);
  });
}
function Qc(e, t = e) {
  const n = Yc(t);
  return A(() => n.value > 0 && e.contentId || void 0);
}
function Dm(e) {
  var t, n;
  return ((t = e.value) == null ? void 0 : t.textValue) || ((n = e.ref.textContent) == null ? void 0 : n.trim()) || "";
}
function Lm(e) {
  const t = Rc("", 1e3), n = (r, i, a) => (t.value = t.value + r, Bm(i, t.value, a, Dm));
  return {
    search: t,
    handleTypeaheadSearch: (r, i) => {
      const a = n(r, i, i.find((s) => s.ref === Je()));
      return a && a.ref.focus(), a == null ? void 0 : a.ref;
    },
    findTypeaheadMatch: n,
    resetTypeahead: () => {
      t.value = "";
    }
  };
}
function Vm(e, t) {
  return e.map((n, o) => e[(t + o) % e.length]);
}
function Bm(e, t, n, o = String) {
  const r = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1;
  let a = Vm(e, Math.max(i, 0));
  r.length === 1 && (a = a.filter((u) => u !== n));
  const c = a.find((u) => o(u).toLowerCase().startsWith(r.toLowerCase()));
  return c !== n ? c : void 0;
}
function Nm(e, t) {
  var _;
  const n = q(), o = q("none"), l = q(e), r = e.value ? "mounted" : "unmounted";
  let i;
  const a = ((_ = t.value) == null ? void 0 : _.ownerDocument.defaultView) ?? Io, { state: s, dispatch: c } = Fm(r, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: { MOUNT: "mounted" }
  }), u = (g) => {
    var C;
    if (at) {
      const I = new CustomEvent(g, {
        bubbles: !1,
        cancelable: !1
      });
      (C = t.value) == null || C.dispatchEvent(I);
    }
  };
  let d = !1;
  const p = () => {
    u("enter"), Ko(t.value) === "none" && u("after-enter");
  };
  fe(e, async (g, C) => {
    var M;
    const I = C !== g;
    if (await We(), I) {
      d = !1;
      const L = o.value, j = Ko(t.value);
      g ? (c("MOUNT"), t.value ? p() : d = !0) : j === "none" || j === "undefined" || ((M = n.value) == null ? void 0 : M.display) === "none" ? (c("UNMOUNT"), u("leave"), u("after-leave")) : C && L !== j ? (c("ANIMATION_OUT"), u("leave")) : (c("UNMOUNT"), u("after-leave"));
    }
  }, { immediate: !0 });
  const f = (g) => {
    if (g.target !== t.value) return;
    const C = Ko(t.value), I = C.includes(CSS.escape(g.animationName)), M = s.value === "mounted" ? "enter" : "leave";
    if (I && (u(`after-${M}`), c("ANIMATION_END"), !l.value)) {
      const L = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", i = a == null ? void 0 : a.setTimeout(() => {
        var j;
        ((j = t.value) == null ? void 0 : j.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = L);
      });
    }
    C === "none" && c("ANIMATION_END");
  }, m = (g) => {
    g.target === t.value && (o.value = Ko(t.value));
  }, h = fe(t, (g, C, I) => {
    g ? (n.value = getComputedStyle(g), g.addEventListener("animationstart", m), g.addEventListener("animationcancel", f), g.addEventListener("animationend", f), I(() => {
      n.value = void 0, i !== void 0 && (a == null || a.clearTimeout(i)), g.removeEventListener("animationstart", m), g.removeEventListener("animationcancel", f), g.removeEventListener("animationend", f);
    }), d && (d = !1, p())) : c("ANIMATION_END");
  }, { immediate: !0 }), y = fe(s, (g) => {
    o.value = g === "mounted" ? Ko(t.value) : "none";
  });
  return At(() => {
    h(), y(), i !== void 0 && (a == null || a.clearTimeout(i));
  }), { isPresent: A(() => ["mounted", "unmountSuspended"].includes(s.value)) };
}
function Ko(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var qo = /* @__PURE__ */ ve({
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
    var c;
    const { present: o, forceMount: l } = on(e), r = q(), { isPresent: i } = Nm(o, r);
    n({ present: i });
    let a = t.default({ present: i.value });
    a = ba(a || []);
    const s = st();
    if (a && (a == null ? void 0 : a.length) > 1) {
      const u = (c = s == null ? void 0 : s.parent) != null && c.type.name ? `<${s.parent.type.name} />` : "component";
      throw new Error([
        `Detected an invalid children for \`${u}\` for  \`Presence\` component.`,
        "",
        "Note: Presence works similarly to `v-if` directly, but it waits for animation/transition to finished before unmounting. So it expect only one direct child of valid VNode type.",
        "You can apply a few solutions:",
        ["Provide a single child element so that `presence` directive attach correctly.", "Ensure the first child is an actual element instead of a raw text node or comment node."].map((d) => `  - ${d}`).join(`
`)
      ].join(`
`));
    }
    return () => l.value || o.value || i.value ? pt(t.default({ present: i.value })[0], { ref: (u) => {
      const d = Lt(u);
      return d ? (typeof (d == null ? void 0 : d.hasAttribute) > "u" || (d != null && d.hasAttribute("data-reka-popper-content-wrapper") ? r.value = d.firstElementChild : r.value = d), d) : (r.value = void 0, d);
    } }) : null;
  }
});
function ed(e) {
  const t = Object.keys(e), n = To(), o = ct(0);
  let l = !1;
  function r() {
    if (l = !0, !at || n && !n.active) return;
    const i = () => fe(t.map((a) => e[a]), () => {
      o.value++;
    }, {
      flush: "sync",
      once: !0
    });
    n ? n.run(i) : i();
  }
  return () => {
    const i = {};
    if (l) {
      for (const a of t) i[a] = e[a]();
      return i;
    }
    o.value;
    for (const a of t) {
      let s = !1, c;
      Object.defineProperty(i, a, {
        enumerable: !0,
        configurable: !0,
        get() {
          return s || (s = !0, c = e[a](), l || r()), c;
        }
      });
    }
    return i;
  };
}
const [wn, jm] = /* @__PURE__ */ nt("DialogRoot");
var Um = /* @__PURE__ */ ve({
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
    const n = e, l = /* @__PURE__ */ nn(n, "open", t, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), r = q(), i = q(), a = q(!1), { modal: s, unmountOnHide: c } = on(n), u = wn(null), d = q(0);
    let p;
    if (u) {
      const m = Symbol("nestedDialog");
      fe([l, d], ([h, y]) => u.onNestedOpenChange(m, y + (h ? 1 : 0)), { immediate: !0 }), Tt(() => u.onNestedOpenChange(m, 0));
    }
    const f = jm(Jc({
      open: l,
      modal: s,
      unmountOnHide: c,
      openModal: () => {
        l.value = !0;
      },
      onOpenChange: (m) => {
        l.value = m;
      },
      onOpenToggle: () => {
        l.value = !l.value;
      },
      contentId: "",
      titleId: "",
      descriptionId: "",
      triggerElement: r,
      contentElement: i,
      overlayPresent: a,
      nestedOpenDialogCount: d,
      onNestedOpenChange: (m, h) => {
        p ?? (p = /* @__PURE__ */ new Map()), h > 0 ? p.set(m, h) : p.delete(m);
        let y = 0;
        for (const b of p.values()) y += b;
        d.value = y;
      }
    }, ["contentId"]));
    return Fo("dialog", f, n), (m, h) => ie(m.$slots, "default", {
      open: v(l),
      close: () => l.value = !1
    });
  }
}), Hm = Um, Km = /* @__PURE__ */ ve({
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
    Te();
    const n = wn();
    return (o, l) => (w(), K(v(Pe), Ee(t, {
      type: e.as === "button" ? "button" : void 0,
      onClick: l[0] || (l[0] = (r) => v(n).onOpenChange(!1))
    }), {
      default: P(() => [ie(o.$slots, "default")]),
      _: 3
    }, 16, ["type"]));
  }
}), zm = Km;
const Wm = "kept", co = (e) => e.arg === Wm, td = (e) => ({
  ...e,
  transition: null
}), qs = (e) => {
  var t;
  return (t = e.transition) != null && t.persisted ? e : td(e);
}, nd = {
  name: "show",
  beforeMount(e, t, n, o) {
    co(t) && qt.beforeMount(e, t, qs(n), o);
  },
  mounted(e, t, n, o) {
    co(t) && qt.mounted(e, t, qs(n), o);
  },
  updated(e, t, n, o) {
    var r;
    const l = ((r = o.dirs) == null ? void 0 : r.some((i) => i.dir === nd && co(i))) ?? !1;
    co(t) ? l ? qt.updated(e, t, n, o) : qt.beforeMount(e, t, td(n), null) : l && qt.updated(e, {
      ...t,
      value: !0
    }, n, o);
  },
  beforeUnmount(e, t, n, o) {
    co(t) && qt.beforeUnmount(e, t, n, o);
  },
  getSSRProps(e) {
    return co(e) && !e.value ? { style: { display: "none" } } : {};
  }
}, si = "focusScope.autoFocusOnMount", ui = "focusScope.autoFocusOnUnmount", Ms = {
  bubbles: !1,
  cancelable: !0
}, Vi = /* @__PURE__ */ new WeakMap();
function ko(e) {
  var l;
  const t = e == null ? void 0 : e.ownerDocument;
  if (!t) return !1;
  const n = Vi.get(e);
  for (let r = n == null ? void 0 : n.parent; r; r = r.parent) if (r.focusLeftAtUnmount !== void 0) return r.focusLeftAtUnmount;
  let o = t.activeElement;
  for (; (l = o == null ? void 0 : o.shadowRoot) != null && l.activeElement; ) o = o.shadowRoot.activeElement;
  if (!o || o === t.body || o === t.documentElement) return !1;
  for (let r = o; r; r = r.parentElement ?? r.getRootNode().host ?? null) {
    if (r === e) return !1;
    for (let i = Vi.get(r); i; i = i.parent) if (i === n) return !1;
  }
  return !0;
}
function Gl(e, t) {
  let n = t;
  for (; n; ) {
    if (e.contains(n)) return !0;
    n = n.getRootNode().host ?? null;
  }
  return !1;
}
function Yl(e, { select: t = !1 } = {}) {
  const n = Je();
  for (const o of e)
    if (Ct(o, { select: t }), Je() !== n) return !0;
}
function Ds(e, t = fr(e)) {
  const n = Ni(t, e), o = Ni([...t].reverse(), e);
  return [n, o];
}
function fr(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (o) => {
    if (o.hasAttribute("inert")) return NodeFilter.FILTER_REJECT;
    const l = o.tagName === "INPUT" && o.type === "hidden";
    return Gm(o) || o.hidden || l ? NodeFilter.FILTER_SKIP : o.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
  } });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return Ym(t, e).sort((o, l) => o.tabIndex === l.tabIndex ? 0 : o.tabIndex === 0 ? 1 : l.tabIndex === 0 ? -1 : o.tabIndex - l.tabIndex);
}
function Gm(e) {
  return !!e.disabled || e.matches(":disabled");
}
function Eo(e) {
  return (e == null ? void 0 : e.tagName) === "INPUT" && e.type === "radio";
}
function Bi(e, t) {
  return Eo(e) && Eo(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function Ym(e, t) {
  const n = e.filter((l) => Eo(l) && l.checked && l.name !== "" && !Sa(l, { upTo: t }));
  if (!n.length) return e;
  const o = Je();
  return e.filter((l) => !Eo(l) || l === o || n.includes(l) || !n.some((r) => Bi(r, l)));
}
function od(e, t) {
  let n = e.indexOf(t);
  n === -1 && (n = e.findIndex((l) => Bi(l, t)));
  const o = Eo(t) ? [t] : [];
  return e.filter((l, r) => !Eo(l) || l.name === "" ? r > n : Sa(l, {}) || !l.checked && o.some((i) => Bi(i, l)) ? !1 : (o.push(l), r > n));
}
function Ni(e, t) {
  for (const n of e) if (!Sa(n, { upTo: t })) return n;
}
function Sa(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function Jm(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function Ct(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = Je();
    e.focus({ preventScroll: !0 }), e !== n && Jm(e) && t && e.select();
  }
}
const It = /* @__PURE__ */ Vn({
  layersRoot: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), Xm = "dismissableLayer.pointerDownOutside", Zm = "dismissableLayer.focusOutside";
function Qm(e) {
  var n;
  if (typeof e != "object" || e === null) return !1;
  const t = (n = e.ownerDocument) == null ? void 0 : n.defaultView;
  return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function ld(e, t) {
  if (!Qm(t)) return !1;
  if (e.contains(t)) return !0;
  const n = t.closest("[data-dismissable-layer]"), o = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]");
  if (o != null && o.hasAttribute("data-editable-root") && (n != null && n.hasAttribute("data-editable-root")) && ![...It.layersRoot].some((i) => i.contains(t) && !i.contains(e)))
    return !1;
  const l = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (o === n || l.indexOf(o) < l.indexOf(n)));
}
function eh(e, t, n = !0, o = () => !0) {
  const l = q(!1), r = q(() => {
  }), i = /* @__PURE__ */ new WeakMap();
  let a = !1, s = [], c = () => {
  };
  function u() {
    a = !1, c();
    const p = s;
    s = [], p.forEach((f) => f());
  }
  function d(p) {
    a ? s.push(p) : p();
  }
  return Vt((p) => {
    var _;
    if (!at || !Xe(n)) return;
    const f = ((_ = t == null ? void 0 : t.value) == null ? void 0 : _.ownerDocument) ?? globalThis.document, m = () => u(), h = (g) => {
      a && u(), i.set(g, o());
    }, y = async (g) => {
      const C = g.target;
      if (!(!(t != null && t.value) || !C)) {
        if (!(i.get(g) ?? o())) {
          f.removeEventListener("click", r.value), l.value = !1;
          return;
        }
        if (ld(t.value, C)) {
          f.removeEventListener("click", r.value), l.value = !1;
          return;
        }
        if (g.target && !l.value) {
          let L = function() {
            ya(Xm, e, M);
          };
          var I = L;
          const M = { originalEvent: g };
          if (g.pointerType === "touch") {
            f.removeEventListener("click", r.value), r.value = () => {
              L(), u();
            }, f.addEventListener("click", r.value, { once: !0 }), a = !0, c();
            let j;
            const x = () => {
              window.clearTimeout(j), j = window.setTimeout(u);
            };
            f.addEventListener("click", x, !0), c = () => {
              window.clearTimeout(j), f.removeEventListener("click", x, !0), c = () => {
              };
            };
          } else L();
        } else f.removeEventListener("click", r.value);
        l.value = !1;
      }
    }, b = window.setTimeout(() => {
      f.addEventListener("pointerdown", h, !0), f.addEventListener("pointerdown", y), f.addEventListener("pointercancel", m, !0);
    }, 0);
    p(() => {
      window.clearTimeout(b), f.removeEventListener("pointerdown", h, !0), f.removeEventListener("pointerdown", y), f.removeEventListener("pointercancel", m, !0), f.removeEventListener("click", r.value), a = !1, s = [], c();
    });
  }), {
    onPointerDownCapture: () => {
      Xe(n) && (l.value = !0);
    },
    runAfterTouchPress: d
  };
}
function th(e, t, n = !0) {
  const o = q(!1);
  return Vt((l) => {
    var a;
    if (!at || !Xe(n)) return;
    const r = ((a = t == null ? void 0 : t.value) == null ? void 0 : a.ownerDocument) ?? globalThis.document, i = async (s) => {
      if (!(t != null && t.value)) return;
      await We(), await We();
      const c = s.target;
      !t.value || !c || ld(t.value, c) || s.target && !o.value && ya(Zm, e, { originalEvent: s });
    };
    r.addEventListener("focusin", i), l(() => r.removeEventListener("focusin", i));
  }), {
    onFocusCapture: () => {
      Xe(n) && (o.value = !0);
    },
    onBlurCapture: () => {
      Xe(n) && (o.value = !1);
    }
  };
}
var nh = /* @__PURE__ */ ve({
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
    const n = e, o = t, l = A(() => n.present && !n.exiting), { forwardRef: r, currentElement: i } = Te(), a = A(() => {
      var f;
      return ((f = i.value) == null ? void 0 : f.ownerDocument) ?? globalThis.document;
    }), s = A(() => [...It.layersRoot].filter((f) => f.ownerDocument === a.value)), c = A(() => [...It.layersWithOutsidePointerEventsDisabled].filter((f) => f.ownerDocument === a.value)), u = A(() => {
      let f = -1;
      return s.value.forEach((m, h) => {
        c.value.includes(m) && (f = h);
      }), !!i.value && s.value.indexOf(i.value) >= f;
    }), d = eh(async (f) => {
      const m = [...It.branches].some((h) => h == null ? void 0 : h.contains(f.target));
      !l.value || m || (o("pointerDownOutside", f), o("interactOutside", f), await We(), f.defaultPrevented || o("dismiss"));
    }, i, () => l.value, () => u.value), p = th((f) => d.runAfterTouchPress(() => {
      const m = [...It.branches].some((h) => h == null ? void 0 : h.contains(f.target));
      !l.value || m || (o("focusOutside", f), o("interactOutside", f), f.defaultPrevented || o("dismiss"));
    }), i);
    return no(i, "focus", p.onFocusCapture, { capture: !0 }), no(i, "blur", p.onBlurCapture, { capture: !0 }), Mc("Escape", (f) => {
      !l.value || !i.value || s.value.at(-1) !== i.value || (o("escapeKeyDown", f), f.defaultPrevented || (f.preventDefault(), o("dismiss")));
    }, { target: () => {
      var f;
      return ((f = a.value) == null ? void 0 : f.defaultView) ?? globalThis.window;
    } }), fe([
      i,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([f, m, h], y, b) => {
      if (!(!f || !h) && m) {
        const _ = f.ownerDocument;
        Dc(_, f), It.layersWithOutsidePointerEventsDisabled.add(f), b(() => {
          It.layersWithOutsidePointerEventsDisabled.delete(f), Lc(_, f);
        });
      }
    }, { immediate: !0 }), fe([i, l], ([f, m], h, y) => {
      !f || !m || (It.layersRoot.add(f), y(() => {
        It.layersRoot.delete(f);
      }));
    }, { immediate: !0 }), Vt((f) => {
      f(() => {
        i.value && (It.layersRoot.delete(i.value), It.layersWithOutsidePointerEventsDisabled.delete(i.value));
      });
    }), (f, m) => (w(), K(v(Pe), {
      ref: v(r),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: Kt({ pointerEvents: c.value.length ? u.value ? "auto" : "none" : void 0 }),
      onPointerdownCapture: v(d).onPointerDownCapture
    }, {
      default: P(() => [ie(f.$slots, "default")]),
      _: 3
    }, 8, [
      "as-child",
      "as",
      "style",
      "onPointerdownCapture"
    ]));
  }
}), rd = nh, oh = /* @__PURE__ */ ve({
  __name: "DismissableLayerBranch",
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
    const t = e, { forwardRef: n, currentElement: o } = Te();
    let l = null;
    return Ge(() => {
      l = o.value, l && It.branches.add(l);
    }), At(() => {
      l && (It.branches.delete(l), l = null);
    }), (r, i) => (w(), K(v(Pe), Ee({ ref: v(n) }, t), {
      default: P(() => [ie(r.$slots, "default")]),
      _: 3
    }, 16));
  }
}), lh = oh;
const rh = /* @__PURE__ */ Dv(() => q([]));
function ih() {
  const e = rh();
  return {
    add(t) {
      const n = e.value[0];
      t !== n && (n == null || n.pause()), e.value = Ls(e.value, t), e.value.unshift(t), t.resume();
    },
    remove(t) {
      var n;
      e.value = Ls(e.value, t), (n = e.value[0]) == null || n.resume();
    }
  };
}
function Ls(e, t) {
  const n = [...e], o = n.indexOf(t);
  return o !== -1 && n.splice(o, 1), n;
}
const Vs = Symbol("FocusScopeNode");
var ah = /* @__PURE__ */ ve({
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
    const n = e, o = t, { currentRef: l, currentElement: r } = Te(), i = q(null), a = ih(), s = { parent: dn(Vs, void 0) };
    bl(Vs, s), fe(r, (m) => {
      m && Vi.set(m, s);
    }, { immediate: !0 });
    let c;
    const u = /* @__PURE__ */ Vn({
      paused: !1,
      pause() {
        this.paused = !0, c == null || c();
      },
      resume() {
        this.paused = !1, c == null || c(), d();
      }
    });
    function d() {
      const m = r.value, h = i.value;
      if (!n.trapped || u.paused || !m || h === null) return;
      const y = Je();
      if (y && Gl(m, y)) {
        i.value = y;
        return;
      }
      m.contains(h) || Ct(m);
    }
    Vt((m) => {
      var U, re;
      if (!at) return;
      const h = r.value;
      if (!n.trapped) return;
      const y = (h == null ? void 0 : h.ownerDocument) ?? document, b = h ? h.getRootNode() : y;
      let _ = [], g;
      function C() {
        _.forEach((V) => V.remove()), _ = [];
      }
      function I() {
        const V = Je();
        u.paused || !h || _.length || (V == null ? void 0 : V.tagName) !== "IFRAME" || !Gl(h, V) || (i.value ?? (i.value = V), _ = [dr("data-reka-focus-scope-guard"), dr("data-reka-focus-scope-guard")], h.before(_[0]), h.after(_[1]));
      }
      c = () => u.paused ? C() : I();
      function M() {
        clearTimeout(g), g = setTimeout(I, 0);
      }
      function L(V) {
        const T = V.target, E = _.indexOf(T);
        if (C(), !(u.paused || !h))
          if (E !== -1 && n.loop) {
            const [F, R] = Ds(h);
            i.value = (E === 0 ? R : F) ?? i.value, Ct(i.value, { select: !0 });
          } else h.contains(T) ? i.value = T : Ct(i.value, { select: !0 });
      }
      function j(V) {
        if (u.paused || !h) return;
        const T = V.relatedTarget;
        T !== null && (h.contains(T) || Ct(i.value, { select: !0 }));
      }
      function x(V) {
        V.some((T) => T.removedNodes.length > 0) && d();
      }
      function D(V) {
        if (u.paused || !h) return;
        const T = V.composedPath()[0];
        Gl(h, T) || Ct(i.value, { select: !0 });
      }
      b.addEventListener("focusin", L), b.addEventListener("focusout", j), b !== y && y.addEventListener("focusin", D), (U = y.defaultView) == null || U.addEventListener("blur", M), ((re = Je()) == null ? void 0 : re.tagName) === "IFRAME" && M();
      const ee = new MutationObserver(x);
      h && ee.observe(h, {
        childList: !0,
        subtree: !0
      }), m(() => {
        var V;
        b.removeEventListener("focusin", L), b.removeEventListener("focusout", j), b !== y && y.removeEventListener("focusin", D), (V = y.defaultView) == null || V.removeEventListener("blur", M), clearTimeout(g), c = void 0, C(), ee.disconnect();
      });
    });
    function p(m, h) {
      const y = new CustomEvent(si, Ms), b = (_) => o("mountAutoFocus", _);
      m.addEventListener(si, b), m.dispatchEvent(y), m.removeEventListener(si, b), y.defaultPrevented || (Yl(fr(m), { select: !0 }), Je() === h && Ct(m));
    }
    Vt(async (m) => {
      const h = r.value;
      let y = !1;
      if (m(() => {
        y = !0;
      }), await We(), !h || y) return;
      n.present !== !1 && a.add(u);
      const b = Je();
      !h.contains(b) && n.present !== !1 && p(h, b), m(() => {
        const g = new CustomEvent(ui, Ms), C = (I) => {
          o("unmountAutoFocus", I);
        };
        h.addEventListener(ui, C), s.focusLeftAtUnmount = ko(h), h.dispatchEvent(g), h.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          !g.defaultPrevented && !ko(h) && Ct(b ?? document.body, { select: !0 }), h.removeEventListener(ui, C), a.remove(u), h.removeAttribute("data-focus-scope-unmounting"), s.focusLeftAtUnmount = void 0;
        }, 0);
      });
    }), fe(() => n.present, async (m, h) => {
      if (!at) return;
      if (m === !1 && h === !0) {
        a.remove(u);
        return;
      }
      if (m !== !0 || h !== !1) return;
      a.add(u), await We();
      const y = r.value;
      if (!y) return;
      const b = Je();
      y.contains(b) || p(y, b);
    });
    function f(m) {
      if (!n.loop && !n.trapped || u.paused || m.defaultPrevented) return;
      const h = m.key === "Tab" && !m.altKey && !m.ctrlKey && !m.metaKey, y = Je();
      if (h && y) {
        const b = m.currentTarget, _ = fr(b), [g, C] = Ds(b, _);
        if (!(g && C))
          y === b && m.preventDefault();
        else {
          const M = m.shiftKey ? [..._].reverse() : _;
          Ni(od(M, y), b) || (m.preventDefault(), n.loop && Ct(m.shiftKey ? C : g, { select: !0 }));
        }
      }
    }
    return (m, h) => (w(), K(v(Pe), {
      ref_key: "currentRef",
      ref: l,
      tabindex: "-1",
      "as-child": e.asChild,
      as: e.as,
      onKeydown: f
    }, {
      default: P(() => [ie(m.$slots, "default")]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), id = ah;
function sh(e) {
  return e ? "open" : "closed";
}
const ad = /* @__PURE__ */ new WeakMap(), uh = /* @__PURE__ */ new WeakSet();
function ch(e, t) {
  if (uh.delete(e)) return;
  const n = Je();
  n && t && Gl(t, n) || ad.set(e, n && n !== n.ownerDocument.body ? n : null);
}
function sd(e) {
  return ad.get(e) ?? void 0;
}
function pr(e) {
  return [sd(e), e.triggerElement.value].find((t) => t == null ? void 0 : t.isConnected);
}
var dh = /* @__PURE__ */ ve({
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
    const n = e, o = t, l = wn(), { forwardRef: r, currentElement: i } = Te();
    return Xc(l, i), Zc(l, i), l.titleId || (l.titleId = mn(void 0, "reka-dialog-title")), l.descriptionId || (l.descriptionId = mn(void 0, "reka-dialog-description")), Ge(() => {
      l.contentElement = i;
    }), fe(l.open, (a) => {
      a && at && ch(l, i.value);
    }, {
      immediate: !0,
      flush: "sync"
    }), At(() => {
      l.contentElement === i && (l.contentElement = ct());
    }), (a, s) => (w(), K(v(id), {
      "as-child": "",
      loop: "",
      trapped: n.trapFocus,
      present: n.present,
      onMountAutoFocus: s[5] || (s[5] = (c) => o("openAutoFocus", c)),
      onUnmountAutoFocus: s[6] || (s[6] = (c) => o("closeAutoFocus", c))
    }, {
      default: P(() => [N(v(rd), Ee({
        id: v(l).contentId,
        ref: v(r),
        as: e.as,
        "as-child": e.asChild,
        present: v(l).open.value && n.present,
        "disable-outside-pointer-events": e.disableOutsidePointerEvents,
        role: "dialog",
        "aria-describedby": v(l).descriptionId,
        "aria-labelledby": v(l).titleId,
        "data-state": v(sh)(v(l).open.value),
        "data-nested-dialog-open": v(l).nestedOpenDialogCount.value > 0 ? "" : void 0,
        style: { "--nested-dialogs": v(l).nestedOpenDialogCount.value }
      }, a.$attrs, {
        onDismiss: s[0] || (s[0] = (c) => v(l).onOpenChange(!1)),
        onEscapeKeyDown: s[1] || (s[1] = (c) => o("escapeKeyDown", c)),
        onFocusOutside: s[2] || (s[2] = (c) => o("focusOutside", c)),
        onInteractOutside: s[3] || (s[3] = (c) => o("interactOutside", c)),
        onPointerDownOutside: s[4] || (s[4] = (c) => o("pointerDownOutside", c))
      }), {
        default: P(() => [ie(a.$slots, "default")]),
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
}), ud = dh, fh = /* @__PURE__ */ ve({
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
    const n = e, o = t, l = wn(), r = wa(!1);
    fe([
      () => n.present,
      l.overlayPresent,
      l.open
    ], ([d, p, f]) => {
      d ? p ? r.value = !0 : f && (r.value = !1) : r.value = !1;
    }, {
      immediate: !0,
      flush: "post"
    });
    const i = Lr(o), { forwardRef: a, currentElement: s } = Te(), c = A(() => l.open.value && n.present ? s.value : void 0);
    Am(c);
    const u = A(() => {
      const { present: d, ...p } = n;
      return p;
    });
    return fe(() => n.present, (d, p) => {
      !d && p && !ko(l.contentElement.value ?? null) && Ct(pr(l));
    }), (d, p) => (w(), K(ud, Ee({
      ...u.value,
      ...v(i)
    }, {
      ref: v(a),
      present: e.present,
      "trap-focus": v(l).open.value,
      "disable-outside-pointer-events": n.disableOutsidePointerEvents,
      onCloseAutoFocus: p[0] || (p[0] = (f) => {
        f.defaultPrevented || (f.preventDefault(), v(ko)(f.target) || v(Ct)(v(pr)(v(l))));
      }),
      onPointerDownOutside: p[1] || (p[1] = (f) => {
        const m = f.detail.originalEvent, h = m.button === 0 && m.ctrlKey === !0;
        (m.button === 2 || h) && f.preventDefault();
      }),
      onFocusOutside: p[2] || (p[2] = (f) => {
        f.preventDefault();
      })
    }), {
      default: P(() => [ie(d.$slots, "default")]),
      _: 3
    }, 16, [
      "present",
      "trap-focus",
      "disable-outside-pointer-events"
    ]));
  }
}), ph = fh, vh = /* @__PURE__ */ ve({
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
    const n = e, l = Lr(t);
    Te();
    const r = wn(), i = q(!1), a = q(!1), s = A(() => {
      const { present: c, ...u } = n;
      return u;
    });
    return fe(() => n.present, (c, u) => {
      !c && u && (!i.value && !ko(r.contentElement.value ?? null) && Ct(pr(r)), i.value = !1, a.value = !1);
    }), (c, u) => (w(), K(ud, Ee({
      ...s.value,
      ...v(l)
    }, {
      present: e.present,
      "trap-focus": !1,
      "disable-outside-pointer-events": !1,
      onCloseAutoFocus: u[0] || (u[0] = (d) => {
        d.defaultPrevented || (!i.value && !v(ko)(d.target) && v(Ct)(v(pr)(v(r))), d.preventDefault()), i.value = !1, a.value = !1;
      }),
      onInteractOutside: u[1] || (u[1] = (d) => {
        d.defaultPrevented || (i.value = !0, d.detail.originalEvent.type === "pointerdown" && (a.value = !0));
        const p = d.target;
        [v(r).triggerElement.value, v(sd)(v(r))].some((m) => m == null ? void 0 : m.contains(p)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && a.value && d.preventDefault();
      })
    }), {
      default: P(() => [ie(c.$slots, "default")]),
      _: 3
    }, 16, ["present"]));
  }
}), mh = vh, hh = /* @__PURE__ */ ve({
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
    const n = e, o = t, l = wn(), r = Lr(o), { forwardRef: i } = Te(), a = A(() => n.forceMount || !l.unmountOnHide.value), s = A(() => !n.forceMount && !l.unmountOnHide.value), c = A(() => s.value ? "kept" : null), u = A(() => l.modal.value ? ph : mh);
    return (d, p) => (w(), K(v(qo), {
      present: v(l).open.value,
      "force-mount": a.value
    }, {
      default: P(({ present: f }) => [St((w(), K(Rr(u.value), Ee({
        ref: v(i),
        present: a.value ? f : !0
      }, {
        ...n,
        ...v(r),
        ...d.$attrs
      }), {
        default: P(() => [ie(d.$slots, "default")]),
        _: 3
      }, 16, ["present"])), [[
        v(nd),
        s.value ? f : !0,
        c.value
      ]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), gh = hh, yh = /* @__PURE__ */ ve({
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
    const t = e, n = wn(), o = wa(t.present);
    return fe(() => t.present, (l) => o.value = l), fe(() => t.present || n.open.value, (l) => n.overlayPresent.value = l, { immediate: !0 }), Tt(() => n.overlayPresent.value = !1), Te(), (l, r) => (w(), K(v(Pe), {
      as: e.as,
      "as-child": e.asChild,
      "data-state": v(n).open.value ? "open" : "closed",
      style: { "pointer-events": "auto" },
      onPointerdown: r[0] || (r[0] = Ze(() => {
      }, [
        "left",
        "self",
        "prevent"
      ]))
    }, {
      default: P(() => [ie(l.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-state"
    ]));
  }
}), bh = yh, wh = /* @__PURE__ */ ve({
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
    const t = e, n = wn(), { forwardRef: o } = Te(), l = A(() => t.forceMount || !n.unmountOnHide.value);
    return (r, i) => {
      var a;
      return (a = v(n)) != null && a.modal.value ? (w(), K(v(qo), {
        key: 0,
        present: v(n).open.value,
        "force-mount": l.value
      }, {
        default: P(({ present: s }) => [St(N(bh, Ee(r.$attrs, {
          ref: v(o),
          as: e.as,
          "as-child": e.asChild,
          present: l.value ? s : !0
        }), {
          default: P(() => [ie(r.$slots, "default")]),
          _: 3
        }, 16, [
          "as",
          "as-child",
          "present"
        ]), [[qt, e.forceMount || v(n).unmountOnHide.value || s]])]),
        _: 3
      }, 8, ["present", "force-mount"])) : ne("v-if", !0);
    };
  }
}), Ch = wh, _h = /* @__PURE__ */ ve({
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
    const t = e, n = Ro({}), o = A(() => {
      var r;
      return t.to ?? ((r = n.teleportTo) == null ? void 0 : r.value) ?? "body";
    }), l = /* @__PURE__ */ Fc();
    return Fo("portal", t, t), (r, i) => v(l) || e.forceMount ? (w(), K(sa, {
      key: 0,
      to: o.value,
      disabled: e.disabled,
      defer: e.defer
    }, [ie(r.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : ne("v-if", !0);
  }
}), cd = _h, xh = /* @__PURE__ */ ve({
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
    return (n, o) => (w(), K(v(cd), Ln(Bn(t)), {
      default: P(() => [ie(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Sh = xh, kh = /* @__PURE__ */ ve({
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
    const t = e, n = wn();
    return Gc(n, "titleId"), Te(), (o, l) => (w(), K(v(Pe), Ee(t, { id: v(n).titleId }), {
      default: P(() => [ie(o.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), Bs = kh;
const Vr = "data-reka-collection-item", dd = `[${Vr}]`, ji = "data-disabled";
function Eh(e) {
  return e.getAttribute(ji) !== "";
}
function Oh(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (n.nodeType === 1 && (n.hasAttribute(Vr) || n.querySelector(dd))) return !0;
  }
  return !1;
}
function Ah(e) {
  for (let t = 0; t < e.length; t++) if (e[t].nodeType === 1) return !0;
  return !1;
}
let Ns, Il = !1;
function Ph(e) {
  const t = typeof MutationObserver > "u" ? void 0 : MutationObserver;
  if (t !== Ns && (Ns = t, Il = !1, t))
    try {
      const n = e.ownerDocument, o = n.createElement("div"), l = new t(() => {
      });
      l.observe(o, { childList: !0 }), o.appendChild(n.createElement("div"));
      const r = l.takeRecords();
      l.disconnect(), Il = r.length === 1 && r[0].addedNodes.length === 1;
    } catch {
      Il = !1;
    }
  return Il ? t : void 0;
}
function Th(e, t) {
  let n = null, o = [], l = null, r = !1, i = null, a, s = null;
  function c() {
    n = null, l = null, o = [];
  }
  function u() {
    if (c(), s) {
      try {
        i.disconnect();
      } catch {
      }
      s = null;
    }
  }
  function d(h) {
    for (let y = 0; y < h.length; y++) {
      const b = h[y];
      if (b.type === "attributes") {
        if (b.attributeName === ji) {
          l = null;
          continue;
        }
      } else if (!Oh(b.addedNodes) && !Ah(b.removedNodes)) continue;
      c();
      return;
    }
  }
  function p(h) {
    const y = Fe(e.value), b = h.querySelectorAll(dd), _ = [];
    for (let g = 0; g < b.length; g++) y.has(b[g]) && _.push(b[g]);
    if (r = _.length === y.size, r) o = _;
    else {
      const g = new Set(_);
      o = [];
      for (const C of y.keys()) g.has(C) || o.push(C);
      for (let C = 0; C < _.length; C++) o.push(_[C]);
    }
    n = o.map((g) => /* @__PURE__ */ Vn(y.get(g))), l = null;
  }
  function f() {
    const h = [];
    for (let y = 0; y < o.length; y++) Eh(o[y]) && h.push(n[y]);
    return h;
  }
  function m(h = !1) {
    const y = t.value;
    if (!y)
      return s && u(), [];
    const b = e.value.size, _ = Ph(y);
    if (!_) {
      s && u(), p(y);
      const g = h ? n : f();
      return c(), g;
    }
    if (s !== y || a !== _)
      u(), a !== _ && (i = new _(d), a = _), i.observe(y, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: [Vr, ji]
      }), s = y;
    else {
      const g = i.takeRecords();
      g.length && d(g);
    }
    return (!n || n.length !== b) && p(y), h ? n.slice() : r ? (l ?? (l = f())).slice() : f();
  }
  return {
    getItems: m,
    invalidate: c,
    reset: u
  };
}
function fd() {
  const e = q(/* @__PURE__ */ new Map()), t = q(), n = Th(e, t), o = (c, u = !1) => {
    if (!t.value) return;
    const d = e.value.get(c);
    return d && (u || d.ref.dataset.disabled !== "") ? d : void 0;
  }, l = /* @__PURE__ */ ve({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(c, { slots: u, attrs: d }) {
      const { primitiveElement: p, currentElement: f } = Dn();
      return fe(f, () => {
        t.value = f.value, n.reset();
      }), Tt(() => {
        t.value === f.value && (t.value = void 0, n.reset());
      }), () => pt(Ts, {
        ref: p,
        ...d
      }, u);
    }
  });
  function r(c, u) {
    let d;
    function p() {
      d && (e.value.delete(d), n.invalidate(), d = void 0);
    }
    function f() {
      const m = c.value ?? void 0;
      m !== d && (p(), m && (d = ki(m), e.value.set(d, {
        ref: m,
        get value() {
          return u();
        }
      }), n.invalidate()));
    }
    Ge(f), Fn(f), Tt(p);
  }
  const i = /* @__PURE__ */ ve({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(c, { slots: u, attrs: d }) {
      const { primitiveElement: p, currentElement: f } = Dn();
      return Vt((m) => {
        if (f.value) {
          const h = ki(f.value);
          e.value.set(h, {
            ref: f.value,
            value: c.value
          }), n.invalidate(), m(() => {
            e.value.delete(h), n.invalidate();
          });
        }
      }), () => pt(Ts, {
        ...d,
        [Vr]: "",
        ref: p
      }, u);
    }
  }), a = A(() => Array.from(e.value.values())), s = A(() => e.value.size);
  return {
    collectionRef: t,
    itemMap: e,
    order: n,
    registerItem: r,
    api: {
      getItems: n.getItems,
      getItem: o,
      reactiveItems: a,
      itemMapSize: s,
      CollectionSlot: l,
      CollectionItem: i
    }
  };
}
function $h(e) {
  return dn(`${e}CollectionProvider`) ?? fd();
}
function Mo(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, o = `${t}CollectionProvider`;
  let l;
  if (n) {
    l = fd(), bl(o, l);
    const { order: d } = l;
    $o(d.reset);
  } else l = $h(t);
  const { getItems: r, getItem: i, reactiveItems: a, itemMapSize: s, CollectionSlot: c, CollectionItem: u } = l.api;
  return {
    getItems: r,
    getItem: i,
    reactiveItems: a,
    itemMapSize: s,
    CollectionSlot: c,
    CollectionItem: u
  };
}
const js = /* @__PURE__ */ new Set();
var pd = class {
  constructor(e, t) {
    Rt(this, "strong");
    Rt(this, "weak");
    /** The raw current key (single) or key set (multiple). */
    Rt(this, "current");
    /** Tracked by readers that hold no cell. */
    Rt(this, "currentRef");
    Rt(this, "activeRef");
    /** Watches the source on first use (see `createKeyedSelector`). */
    Rt(this, "pending");
    /** `true` while `update` runs, and the source a call made meanwhile asked for. */
    Rt(this, "updating", !1);
    Rt(this, "queued");
    this.multiple = e, arguments.length > 1 && this.start(t);
  }
  start(e) {
    this.current = e, this.currentRef = ct(e), this.activeRef = ct(this.isActive(e));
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
      ref: ct(this.matches(this.current, e)),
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
      const n = t ?? js, o = e ?? js;
      for (const l of n) o.has(l) || this.flip(l, !1);
      for (const l of o) n.has(l) || this.flip(l, !0);
    } else t !== e && (this.flip(t, !1), this.flip(e, this.matches(e, e)));
    this.currentRef.value = e, this.activeRef.value = this.isActive(e);
  }
};
function Ih(e) {
  return vd(new pd(!1), e);
}
function vd(e, t, n) {
  const o = To();
  return e.pending = () => {
    let l = !1;
    const r = () => fe(t, (i) => {
      if (!l) {
        l = !0, e.start(i);
        return;
      }
      e.update(i), n == null || n(e.current);
    }, {
      flush: "sync",
      immediate: !0
    });
    o ? o.run(r) : r();
  }, e;
}
var md = class {
  constructor(e) {
    Rt(this, "key");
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
function Rh(e, t) {
  const n = new md(e);
  return To() && $o(() => n.release()), () => n.key == null && !e.active ? !1 : n.read(t() ?? null);
}
var Fh = /* @__PURE__ */ ve({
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
    function n(o) {
      const { name: l } = o;
      return (t.feature === "fully-hidden" || String(o["aria-hidden"]) === "true") && typeof l == "string" && l ? l : void 0;
    }
    return (o, l) => (w(), K(v(Pe), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": n(o.$attrs),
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
      default: P(() => [ie(o.$slots, "default")]),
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
}), ka = Fh, qh = /* @__PURE__ */ ve({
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
    const t = e, { primitiveElement: n, currentElement: o } = Dn(), l = A(() => t.checked ?? t.value);
    return fe(l, (r, i) => {
      if (!o.value) return;
      const a = o.value, s = window.HTMLInputElement.prototype, c = t.checked === void 0 ? "value" : "checked", d = Object.getOwnPropertyDescriptor(s, c).set;
      if (d && r !== i) {
        const p = new Event("input", { bubbles: !0 }), f = new Event("change", { bubbles: !0 });
        d.call(a, r ?? ""), a.dispatchEvent(p), a.dispatchEvent(f);
      }
    }, { flush: "post" }), (r, i) => (w(), K(ka, Ee({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...r.$attrs
    }, { as: "input" }), null, 16));
  }
}), Us = qh, Mh = /* @__PURE__ */ ve({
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
    const t = e, n = A(() => typeof t.value == "object" && Array.isArray(t.value) && t.value.length === 0 && t.required), o = A(() => typeof t.value == "string" || typeof t.value == "number" || typeof t.value == "boolean" || t.value === null || t.value === void 0 ? [{
      name: t.name,
      value: t.value
    }] : typeof t.value == "object" && Array.isArray(t.value) ? t.value.flatMap((l, r) => l !== null && typeof l == "object" ? Object.entries(l).map(([i, a]) => ({
      name: `${t.name}[${r}][${i}]`,
      value: a
    })) : {
      name: `${t.name}[${r}]`,
      value: l
    }) : t.value !== null && typeof t.value == "object" && !Array.isArray(t.value) ? Object.entries(t.value).map(([l, r]) => ({
      name: `${t.name}[${l}]`,
      value: r
    })) : []);
    return (l, r) => n.value ? (w(), K(Us, Ee({ key: e.name }, {
      ...t,
      ...l.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (w(!0), $(pe, { key: 1 }, Ve(o.value, (i) => (w(), K(Us, Ee({ key: i.name }, { ref_for: !0 }, {
      ...t,
      ...l.$attrs
    }, {
      name: i.name,
      value: i.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), Ea = Mh;
function Jl(e, t, n) {
  return e === void 0 ? !1 : Array.isArray(e) ? e.some((o) => vo(o, t, n)) : vo(e, t, n);
}
function vo(e, t, n) {
  return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? (e == null ? void 0 : e[n]) === (t == null ? void 0 : t[n]) : Pn(e, t);
}
const Dh = /* @__PURE__ */ new Set([
  "[object Object]",
  "[object Array]",
  "[object Map]",
  "[object Set]"
]);
function Xl(e, t, n) {
  if (e === null || typeof e != "object" || t.has(e)) return !0;
  const o = Object.prototype.toString.call(e);
  if (!Dh.has(o) || n && !An(e)) return !1;
  if (t.add(e), o === "[object Map]") {
    for (const [r, i] of e) if (!Xl(r, t, n) || !Xl(i, t, n)) return !1;
    return !0;
  }
  const l = o === "[object Object]" ? Object.values(e) : e;
  for (const r of l) if (!Xl(r, t, n)) return !1;
  return !0;
}
function Hs(e, t, n) {
  if (e === void 0) return null;
  if (typeof t != "function") {
    if (typeof t == "string") {
      if (typeof e == "string") return n ? `s:${e}` : void 0;
      if (n && e !== null && typeof e == "object" && !An(e)) return;
      const o = e == null ? void 0 : e[t];
      switch (typeof o) {
        case "undefined":
          return "k:u";
        case "string":
          return `k:s:${o}`;
        case "boolean":
          return `k:b:${o}`;
        case "bigint":
          return `k:i:${o}`;
        case "number":
          return Number.isNaN(o) ? void 0 : `k:d:${o}`;
        default:
          return o === null ? "k:n" : void 0;
      }
    }
    if (typeof e == "string") return `s:${e}`;
    try {
      return Xl(e, /* @__PURE__ */ new Set(), n) ? `h:${qi(e)}` : void 0;
    } catch {
      return;
    }
  }
}
var Lh = class {
  constructor(e, t) {
    Rt(this, "selector");
    /** `false` while the model holds a value without an exact key. */
    Rt(this, "keyed");
    if (this.model = e, this.by = t, typeof t == "function" || !at) return;
    const n = this.selector = new pd(!0);
    vd(n, () => this.modelKeys(), (l) => {
      this.keyed.value = l !== null;
    });
    const o = n.pending;
    n.pending = () => {
      o(), this.keyed = ct(n.current !== null);
    };
  }
  /** The model's keys, or `null` when one of its values has no exact key. */
  modelKeys() {
    const e = this.model(), t = /* @__PURE__ */ new Set();
    for (const n of Array.isArray(e) ? e : [e]) {
      const o = Hs(n, this.by, !0);
      if (o === void 0) return null;
      o !== null && t.add(o);
    }
    return t;
  }
  /** A reader's hold for `isSelected`; `release()` it when the reader unmounts. */
  createHold() {
    return this.selector && new md(this.selector);
  }
  /** Tracked: whether `value` is (part of) the selection, matched with `by`. */
  isSelected(e, t) {
    const n = this.selector;
    if (!n) return Jl(this.model(), e, this.by);
    if (n.init(), !this.keyed.value)
      return t == null || t.release(), Jl(this.model(), e, this.by);
    if ((t == null ? void 0 : t.key) == null && !n.active) return !1;
    const o = Hs(e, this.by, !1);
    return o === null ? (t == null || t.release(), !1) : o === void 0 ? (t == null || t.release(), Jl(this.model(), e, this.by)) : t ? t.read(o) : n.is(o);
  }
};
const Vh = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function Bh(e, t) {
  return t !== "rtl" ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
function Nh(e, t, n) {
  const o = Bh(e.key, n);
  if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(o)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(o)))
    return Vh[o];
}
const [Br, jh] = /* @__PURE__ */ nt("ListboxRoot"), [Uh, hd] = /* @__PURE__ */ nt("ListboxHighlightScroll");
var Hh = /* @__PURE__ */ ve({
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
    const o = e, l = n, { multiple: r, max: i, highlightOnHover: a, loop: s, orientation: c, disabled: u, selectionBehavior: d, dir: p } = on(o), { getItems: f, getItem: m } = Mo({ isProvider: !0 }), { handleTypeaheadSearch: h } = Lm(), { primitiveElement: y, currentElement: b } = Dn(), _ = Pm(), g = Ca(p), C = Uh(null);
    hd({
      suppressHighlightScroll: q(!1),
      onHighlightScrollRequest: () => {
      }
    });
    const I = _a(b), M = q(), L = q(!1), j = q(!0), x = /* @__PURE__ */ nn(o, "modelValue", l, {
      defaultValue: o.defaultValue ?? (r.value ? [] : void 0),
      passive: o.modelValue === void 0,
      deep: !0
    }), D = new Lh(() => x.value, o.by), ee = ed({ modelValue: () => x.value });
    function U(W) {
      return !r.value || !i.value || W.length <= i.value ? !1 : (l("invalid", W[i.value]), !0);
    }
    function re(W) {
      if (o.multiple) {
        const le = Array.isArray(x.value) ? [...x.value] : [], se = le.findIndex((ge) => vo(ge, W, o.by));
        if (o.selectionBehavior === "toggle" && se === -1 && U([...le, W])) return !1;
        L.value = !0, o.selectionBehavior === "toggle" ? (se === -1 ? le.push(W) : le.splice(se, 1), x.value = le) : (x.value = [W], M.value = W);
      } else
        L.value = !0, o.selectionBehavior === "toggle" && vo(x.value, W, o.by) ? x.value = void 0 : x.value = W;
      return setTimeout(() => {
        L.value = !1;
      }, 1), !0;
    }
    const V = q(null), T = Ih(() => V.value), E = q(null), F = q(!1), R = q(!1);
    let J = 0, G;
    const he = /* @__PURE__ */ zl(), xe = /* @__PURE__ */ zl(), Be = /* @__PURE__ */ zl();
    function qe() {
      return f().map((W) => W.ref);
    }
    function $e(W, le = !0, se) {
      if (!W) return;
      V.value = W;
      const ge = (C == null ? void 0 : C.suppressHighlightScroll.value) ?? !1;
      (se ?? j.value) && (ge ? V.value.focus({ preventScroll: !0 }) : V.value.focus()), ge ? C == null || C.onHighlightScrollRequest(le ? () => {
        const Re = V.value;
        Re != null && Re.isConnected && Re.scrollIntoView({ block: "nearest" });
      } : void 0) : le && V.value.scrollIntoView({ block: "nearest" });
      const Oe = m(W);
      l("highlight", Oe);
    }
    function Ne() {
      J++, G = void 0;
    }
    function Se(W) {
      var jt;
      if (J !== W) return;
      const le = G;
      if (!le || le.token !== W) return;
      G = void 0;
      const se = b.value, ge = Je(), Oe = !ge || ge === document.body || ge === document.documentElement, Re = !!le.activeElement && le.selectedElement.contains(le.activeElement);
      if (F.value || u.value || !j.value || !(se != null && se.isConnected) || !Oe || !Re || le.selectedElement.isConnected || V.value && V.value !== le.selectedElement) return;
      const Me = f(), Qe = le.candidates.findIndex((Y) => Y.ref === le.selectedElement);
      if (Qe === -1) return;
      (E.value === le.selectedElement || !((jt = E.value) != null && jt.isConnected)) && (E.value = null);
      const ot = (Y) => {
        const z = Me.find((O) => vo(O.value, Y.value, o.by));
        return z != null && z.ref.isConnected ? z : void 0;
      }, ze = [...le.candidates.slice(Qe + 1), ...le.candidates.slice(0, Qe).reverse()];
      let ut;
      for (const Y of ze) {
        const z = ot(Y);
        if (z) {
          ut = z;
          break;
        }
      }
      ut && $e(ut.ref);
    }
    function me(W, le) {
      const se = ++J;
      G = void 0;
      const ge = Je(), Oe = !!ge && W.contains(ge), Re = Oe && !F.value && !u.value && j.value && (W != null && W.isConnected) ? f(!0) : [], Me = Oe && Re.some((ot) => ot.ref === W) ? {
        token: se,
        selectedElement: W,
        candidates: Re.map((ot) => ({
          ref: ot.ref,
          value: ot.value
        })),
        activeElement: ge
      } : void 0;
      if (!le()) {
        J === se && (G = void 0, $e(W));
        return;
      }
      if (J !== se) return;
      const Qe = Je() !== ge;
      Qe || $e(W), Me && !Qe && J === se && (G = Me, We(() => Se(se)));
    }
    function Ie(W, le = {}) {
      const se = le.focus === !1 ? !1 : void 0;
      if (F.value) Be.trigger({
        value: W,
        focus: se
      });
      else {
        const ge = f().find((Oe) => vo(Oe.value, W, o.by));
        ge && $e(ge.ref, !0, se);
      }
    }
    function Ke(W) {
      if (V.value && V.value.isConnected) {
        if (W.ctrlKey || W.metaKey || W.altKey) return;
        W.preventDefault(), W.stopPropagation(), R.value || V.value.click();
      }
    }
    function je(W) {
      if (j.value) {
        if (L.value = !0, F.value) xe.trigger(W);
        else {
          const le = W.altKey || W.ctrlKey || W.metaKey;
          if (le && W.key === "a" && r.value) {
            const se = f(), ge = se.map((Re) => Re.value);
            W.preventDefault(), U(ge) || (x.value = [...ge]);
            const Oe = se.at(-1);
            Oe && $e(Oe.ref);
          } else if (!le && W.key.length === 1) {
            const se = h(W.key, f());
            se && $e(se);
          }
        }
        setTimeout(() => {
          L.value = !1;
        }, 1);
      }
    }
    function S() {
      R.value = !0;
    }
    function k() {
      We(() => {
        R.value = !1;
      });
    }
    function B() {
      We(() => {
        const W = new KeyboardEvent("keydown", { key: "PageUp" });
        ue(W);
      });
    }
    function Q(W) {
      Ne();
      const le = V.value;
      le != null && le.isConnected && (E.value = le), V.value = null, l("leave", W);
    }
    async function Z(W) {
      const le = W.relatedTarget || W.target;
      await We();
      const se = b.value;
      V.value && se && !se.contains(le) && !se.contains(Je()) && Q(W);
    }
    function X(W) {
      var se, ge;
      Ne();
      const le = new CustomEvent("listbox.entryFocus", {
        bubbles: !1,
        cancelable: !0
      });
      if ((se = W.currentTarget) == null || se.dispatchEvent(le), l("entryFocus", le), !le.defaultPrevented)
        if (E.value) $e(E.value);
        else {
          const Oe = (ge = qe()) == null ? void 0 : ge[0];
          $e(Oe);
        }
    }
    function ce(W) {
      const le = f(!0).map((Re) => Re.ref), se = W === "next" ? le.at(-1) : le[0];
      if (!se) return !1;
      const ge = Number(se.getAttribute("aria-posinset")), Oe = Number(se.getAttribute("aria-setsize"));
      return W === "next" ? ge === Oe : ge === 1;
    }
    function ue(W) {
      const le = Nh(W, c.value, g.value);
      if (!le) return;
      let se = qe();
      if (V.value) {
        if (le === "last") se.reverse();
        else if (le === "prev" || le === "next") {
          le === "prev" && se.reverse();
          const ge = se.indexOf(V.value), Oe = s.value && ge === se.length - 1;
          if (Oe && F.value) {
            if (ce(le)) {
              const Re = le === "next" ? _.HOME : _.END;
              return xe.trigger(new KeyboardEvent("keydown", {
                key: Re,
                shiftKey: W.shiftKey
              }));
            }
            se = [];
          } else se = Oe ? se.slice(0, 1) : se.slice(ge + 1);
        }
        ae(W, se[0]);
      }
      if (se.length) {
        const ge = !V.value && le === "prev" ? se.length - 1 : 0;
        $e(se[ge]);
      }
      if (F.value) return xe.trigger(W);
    }
    function ae(W, le) {
      var ge, Oe, Re;
      if (!(F.value || o.selectionBehavior !== "replace" || !r.value || !Array.isArray(x.value) || (W.altKey || W.ctrlKey || W.metaKey) && !W.shiftKey) && W.shiftKey) {
        const Me = f().filter((ze) => ze.ref.dataset.disabled !== "");
        let Qe = (ge = Me.find((ze) => ze.ref === le)) == null ? void 0 : ge.value;
        if (W.key === _.END ? Qe = (Oe = Me.at(-1)) == null ? void 0 : Oe.value : W.key === _.HOME && (Qe = (Re = Me[0]) == null ? void 0 : Re.value), Qe === void 0 || M.value === void 0) return;
        const ot = Tv(Me.map((ze) => ze.value), M.value, Qe);
        U(ot) || (x.value = ot);
      }
    }
    function te(W, le = !0) {
      return be(W, le, !1);
    }
    async function be(W, le, se, ge) {
      if (at && (await We(), !(ge != null && ge())))
        if (F.value) he.trigger({
          event: W,
          scroll: le,
          keepFocus: se,
          isStale: ge
        });
        else {
          const Oe = qe(), Re = Oe.find((Qe) => Qe.dataset.state === "checked"), Me = le ? void 0 : !1;
          Re ? $e(Re, le, Me) : Oe.length && $e(Oe[0], le, Me);
        }
    }
    let de = !1, we = 0;
    fe(x, () => {
      var W;
      if (!L.value) {
        const le = de;
        de = !0;
        const se = le && !!o.keepFocusOnValueChange && !((W = b.value) != null && W.contains(Je())), ge = o.keepFocusOnValueChange ? ++we : void 0, Oe = ge === void 0 ? void 0 : () => ge !== we;
        We(() => {
          Oe != null && Oe() || be(void 0, le && !se, se, Oe);
        });
      }
    }, {
      immediate: !0,
      deep: !0
    }), t({
      highlightedElement: V,
      highlightItem: Ie,
      highlightFirstItem: B,
      highlightSelected: te,
      getItems: f
    });
    const ye = jh({
      modelValue: x,
      onValueChange: re,
      onSelection: me,
      multiple: r,
      max: i,
      exceedsMax: U,
      orientation: c,
      dir: g,
      disabled: u,
      highlightOnHover: a,
      loop: s,
      highlightedElement: V,
      highlight: T,
      selection: D,
      isVirtual: F,
      virtualFocusHook: he,
      virtualKeydownHook: xe,
      virtualHighlightHook: Be,
      by: o.by,
      firstValue: M,
      selectionBehavior: d,
      focusable: j,
      onLeave: Q,
      onEnter: X,
      changeHighlight: $e,
      onKeydownEnter: Ke,
      onKeydownNavigation: ue,
      onKeydownTypeAhead: je,
      onCompositionStart: S,
      onCompositionEnd: k,
      highlightFirstItem: B
    });
    return Fo("listbox", ye, o, b), (W, le) => (w(), K(v(Pe), {
      ref_key: "primitiveElement",
      ref: y,
      as: e.as,
      "as-child": e.asChild,
      dir: v(g),
      "data-disabled": v(u) ? "" : void 0,
      onPointerleave: Q,
      onFocusout: Z
    }, {
      default: P(() => [ie(W.$slots, "default", Ln(Bn(v(ee)()))), v(I) && e.name ? (w(), K(v(Ea), {
        key: 0,
        name: e.name,
        value: v(x),
        disabled: v(u),
        required: e.required
      }, null, 8, [
        "name",
        "value",
        "disabled",
        "required"
      ])) : ne("v-if", !0)]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "dir",
      "data-disabled"
    ]));
  }
}), Kh = Hh, zh = /* @__PURE__ */ ve({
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
    const { CollectionSlot: t } = Mo(), n = Br(), o = Rc(!1, 10), l = A(() => n.focusable.value && !n.highlightedElement.value ? "0" : "-1");
    return (r, i) => (w(), K(v(t), null, {
      default: P(() => [N(v(Pe), {
        role: "listbox",
        as: e.as,
        "as-child": e.asChild,
        tabindex: l.value,
        "aria-orientation": v(n).orientation.value,
        "aria-multiselectable": !!v(n).multiple.value,
        "data-orientation": v(n).orientation.value,
        onMousedown: i[0] || (i[0] = Ze((a) => o.value = !0, ["left"])),
        onFocus: i[1] || (i[1] = (a) => {
          v(o) || v(n).onEnter(a);
        }),
        onKeydown: [
          i[2] || (i[2] = yt((a) => {
            v(n).orientation.value === "vertical" && (a.key === "ArrowLeft" || a.key === "ArrowRight") || v(n).orientation.value === "horizontal" && (a.key === "ArrowUp" || a.key === "ArrowDown") || (a.preventDefault(), v(n).focusable.value && v(n).onKeydownNavigation(a));
          }, [
            "down",
            "up",
            "left",
            "right",
            "home",
            "end"
          ])),
          yt(v(n).onKeydownEnter, ["enter"]),
          v(n).onKeydownTypeAhead
        ]
      }, {
        default: P(() => [ie(r.$slots, "default")]),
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
}), Wh = zh, Gh = /* @__PURE__ */ ve({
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
    const n = e, l = /* @__PURE__ */ nn(n, "modelValue", t, {
      defaultValue: "",
      passive: n.modelValue === void 0
    }), r = Br(), { primitiveElement: i, currentElement: a } = Dn(), s = A(() => n.disabled || r.disabled.value || !1), c = q();
    mc(() => {
      var g;
      return c.value = (g = r.highlightedElement.value) == null ? void 0 : g.id;
    }), Ge(() => {
      r.focusable.value = !1, setTimeout(() => {
        var g;
        n.autoFocus && ((g = a.value) == null || g.focus());
      }, 1);
    }), At(() => {
      r.focusable.value = !0;
    });
    const { isComposing: u, shouldDeferInput: d, handleCompositionStart: p, handleCompositionUpdate: f, handleCompositionEnd: m } = Bc((g) => {
      l.value = g.target.value, r.onCompositionEnd(), r.highlightFirstItem();
    });
    function h() {
      r.onCompositionStart(), p();
    }
    function y(g) {
      d.value || (l.value = g.target.value, r.highlightFirstItem());
    }
    function b(g) {
      u.value || (g.preventDefault(), r.onKeydownNavigation(g));
    }
    function _(g) {
      u.value || r.onKeydownEnter(g);
    }
    return (g, C) => (w(), K(v(Pe), {
      ref_key: "primitiveElement",
      ref: i,
      as: e.as,
      "as-child": e.asChild,
      value: v(l),
      disabled: s.value ? "" : void 0,
      "data-disabled": s.value ? "" : void 0,
      "aria-disabled": s.value ?? void 0,
      "aria-activedescendant": c.value,
      type: "text",
      onKeydown: [yt(b, [
        "down",
        "up",
        "home",
        "end"
      ]), yt(_, ["enter"])],
      onInput: y,
      onCompositionstart: h,
      onCompositionupdate: v(f),
      onCompositionend: v(m)
    }, {
      default: P(() => [ie(g.$slots, "default", { modelValue: v(l) })]),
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
}), Yh = Gh;
const [AC, Jh] = /* @__PURE__ */ nt("ListboxGroup");
var Xh = /* @__PURE__ */ ve({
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
    const t = e, n = Jh({ id: mn(void 0, "reka-listbox-group") });
    return (o, l) => (w(), K(v(Pe), Ee({ role: "group" }, t, { "aria-labelledby": v(n).id }), {
      default: P(() => [ie(o.$slots, "default")]),
      _: 3
    }, 16, ["aria-labelledby"]));
  }
}), Zh = Xh;
const Qh = "listbox.select", [eg, tg] = /* @__PURE__ */ nt("ListboxItem");
var ng = /* @__PURE__ */ ve({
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
    const n = e, o = t, l = mn(void 0, "reka-listbox-item"), { CollectionItem: r } = Mo(), { forwardRef: i, currentElement: a } = Te(), s = Br();
    Hc(s, n, a);
    const c = A(s.highlight ? Rh(s.highlight, () => a.value) : () => a.value != null && a.value === s.highlightedElement.value), u = s.selection, d = u == null ? void 0 : u.createHold();
    d && $o(() => d.release());
    const p = A(() => u ? u.isSelected(n.value, d) : Jl(s.modelValue.value, n.value, s.by)), f = A(() => s.disabled.value || n.disabled);
    Tt(() => {
      !s.isVirtual.value && s.highlightedElement.value === a.value && (s.highlightedElement.value = null);
    });
    async function m(y) {
      if (o("select", y), y != null && y.defaultPrevented) return;
      const b = a.value;
      b && !f.value && y && s.onSelection(b, () => s.onValueChange(n.value));
    }
    function h(y) {
      const b = {
        originalEvent: y,
        value: n.value
      };
      ya(Qh, m, b);
    }
    return tg({ isSelected: p }), (y, b) => (w(), K(v(r), { value: e.value }, {
      default: P(() => [ha([
        c.value,
        p.value,
        f.value,
        v(s).focusable.value,
        ...Object.entries(y.$attrs).flat()
      ], () => N(v(Pe), Ee({ id: v(l) }, y.$attrs, {
        ref: v(i),
        role: "option",
        tabindex: v(s).focusable.value ? c.value ? "0" : "-1" : -1,
        "aria-selected": p.value,
        "aria-disabled": f.value || void 0,
        as: e.as,
        "as-child": e.asChild,
        disabled: f.value ? "" : void 0,
        "data-disabled": f.value ? "" : void 0,
        "data-highlighted": c.value ? "" : void 0,
        "data-state": p.value ? "checked" : "unchecked",
        onClick: h,
        onKeydown: yt(Ze(h, ["prevent"]), ["space"]),
        onPointermove: b[0] || (b[0] = () => {
          v(s).highlightedElement.value !== v(a) && v(s).highlightOnHover.value && v(s).changeHighlight(v(a), !1, !1);
        })
      }), {
        default: P(() => [ie(y.$slots, "default", { selected: p.value })]),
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
      ]), b, 1)]),
      _: 3
    }, 8, ["value"]));
  }
}), og = ng, lg = /* @__PURE__ */ ve({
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
    const { forwardRef: t } = Te(), n = eg();
    return (o, l) => (w(), K(v(qo), { present: e.forceMount || v(n).isSelected.value }, {
      default: P(() => [N(v(Pe), {
        ref: v(t),
        "aria-hidden": "true",
        "data-state": v(n).isSelected.value ? "checked" : "unchecked",
        as: e.as,
        "as-child": e.asChild
      }, {
        default: P(() => [ie(o.$slots, "default")]),
        _: 3
      }, 8, [
        "data-state",
        "as",
        "as-child"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), rg = lg;
const gd = /* @__PURE__ */ nt("PopperRoot"), Ks = /* @__PURE__ */ new Map();
function yd(e) {
  let t = Ks.get(e);
  return t || (t = /* @__PURE__ */ nt(`PopperRoot (${e})`), Ks.set(e, t)), t;
}
function bd(e) {
  return (e ? yd(e) : gd)[0]();
}
function ig(e, t) {
  gd[1](e), t && yd(t)[1](e);
}
var ag = /* @__PURE__ */ ve({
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
    const t = e, { forwardRef: n, currentElement: o } = Te(), l = bd(t.scope);
    return va(() => {
      l.onAnchorChange(t.reference ?? o.value);
    }), (r, i) => (w(), K(v(Pe), {
      ref: v(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: P(() => [ie(r.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), sg = ag;
const [PC, ug] = /* @__PURE__ */ nt("PopperContent");
function cg(e) {
  return e !== null;
}
function dg(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var b, _, g;
      const { placement: n, rects: o, middlewareData: l } = t, i = ((b = l.arrow) == null ? void 0 : b.centerOffset) !== 0, a = i ? 0 : e.arrowWidth, s = i ? 0 : e.arrowHeight, [c, u] = Ui(n), d = {
        start: e.dir === "rtl" ? "100%" : "0%",
        center: "50%",
        end: e.dir === "rtl" ? "0%" : "100%"
      }[u], p = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[u], f = (((_ = l.arrow) == null ? void 0 : _.x) ?? 0) + a / 2, m = (((g = l.arrow) == null ? void 0 : g.y) ?? 0) + s / 2;
      let h = "", y = "";
      return c === "bottom" ? (h = i ? d : `${f}px`, y = `${-s}px`) : c === "top" ? (h = i ? d : `${f}px`, y = `${o.floating.height + s}px`) : c === "right" ? (h = `${-s}px`, y = i ? p : `${m}px`) : c === "left" && (h = `${o.floating.width + s}px`, y = i ? p : `${m}px`), { data: {
        x: h,
        y
      } };
    }
  };
}
function Ui(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const fg = ["top", "right", "bottom", "left"], oo = Math.min, Tn = Math.max, vr = Math.round, Rl = Math.floor, $n = (e) => ({
  x: e,
  y: e
}), pg = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Oa(e, t, n) {
  return Tn(e, oo(t, n));
}
function hn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function lo(e) {
  return e.split("-")[0];
}
function Do(e) {
  return e.split("-")[1];
}
function Aa(e) {
  return e === "x" ? "y" : "x";
}
function mr(e) {
  return e === "y" ? "height" : "width";
}
function Ht(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function Pa(e) {
  return Aa(Ht(e));
}
function vg(e, t, n) {
  n === void 0 && (n = !1);
  const o = Do(e), l = Pa(e), r = mr(l);
  let i = l === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[r] > t.floating[r] && (i = hr(i)), [i, hr(i)];
}
function mg(e) {
  const t = hr(e);
  return [Hi(e), t, Hi(t)];
}
function Hi(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function hg(e, t, n) {
  return Ht(e) === "y" ? t !== !!n ? ["left", "right"] : ["right", "left"] : t ? ["top", "bottom"] : ["bottom", "top"];
}
function gg(e, t, n, o) {
  const l = Do(e);
  let r = hg(e, n === "start", o);
  return l && (r = r.map((i) => i + "-" + l), t && (r = r.concat(r.map(Hi)))), r;
}
function hr(e) {
  const t = lo(e);
  return pg[t] + e.slice(t.length);
}
function yg(e) {
  var t, n, o, l;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (l = e.left) != null ? l : 0
  };
}
function wd(e) {
  return typeof e != "number" ? yg(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function gr(e) {
  const {
    x: t,
    y: n,
    width: o,
    height: l
  } = e;
  return {
    width: o,
    height: l,
    top: n,
    left: t,
    right: t + o,
    bottom: n + l,
    x: t,
    y: n
  };
}
function zs(e, t, n) {
  let {
    reference: o,
    floating: l
  } = e;
  const r = Ht(t), i = Pa(t), a = mr(r), s = mr(i), c = lo(t), u = Do(t), d = o[s] / 2 - l[s] / 2;
  return {
    [r]: c === "top" || c === "left" ? o[r] - l[a] : o[r] + o[a],
    [i]: o[i] + o[s] / 2 - l[s] / 2 + (u ? d * (u === "end" ? 1 : -1) * (n && r === "y" ? -1 : 1) : 0)
  };
}
async function bg(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: o,
    y: l,
    platform: r,
    rects: i,
    elements: a,
    strategy: s
  } = e, {
    boundary: c = "clippingAncestors",
    rootBoundary: u = "viewport",
    elementContext: d = "floating",
    altBoundary: p = !1,
    padding: f = 0
  } = hn(t, e), m = wd(f), y = a[p ? d === "floating" ? "reference" : "floating" : d], b = gr(await r.getClippingRect({
    element: (n = await (r.isElement == null ? void 0 : r.isElement(y))) == null || n ? y : y.contextElement || await (r.getDocumentElement == null ? void 0 : r.getDocumentElement(a.floating)),
    boundary: c,
    rootBoundary: u,
    strategy: s
  })), _ = d === "floating" ? {
    x: o,
    y: l,
    width: i.floating.width,
    height: i.floating.height
  } : i.reference, g = await (r.getOffsetParent == null ? void 0 : r.getOffsetParent(a.floating)), C = gr(r.convertOffsetParentRelativeRectToViewportRelativeRect ? await r.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: a,
    rect: _,
    offsetParent: g,
    strategy: s
  }) : _), I = _.width ? C.width / _.width : 0, M = _.height ? C.height / _.height : 0, L = await (r.isElement == null ? void 0 : r.isElement(g)) && await (r.getScale == null ? void 0 : r.getScale(g)) || {
    x: I || M || 1,
    y: M || I || 1
  };
  return {
    top: (b.top - C.top + m.top) / L.y,
    bottom: (C.bottom - b.bottom + m.bottom) / L.y,
    left: (b.left - C.left + m.left) / L.x,
    right: (C.right - b.right + m.right) / L.x
  };
}
const wg = 50, Cg = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: l = "absolute",
    middleware: r = [],
    platform: i
  } = n, a = i.detectOverflow ? i : {
    ...i,
    detectOverflow: bg
  }, s = await (i.isRTL == null ? void 0 : i.isRTL(t));
  let c = await i.getElementRects({
    reference: e,
    floating: t,
    strategy: l
  }), {
    x: u,
    y: d
  } = zs(c, o, s), p = o, f = 0;
  const m = {};
  for (let h = 0; h < r.length; h++) {
    const y = r[h];
    if (!y)
      continue;
    const {
      name: b,
      fn: _
    } = y, {
      x: g,
      y: C,
      data: I,
      reset: M
    } = await _({
      x: u,
      y: d,
      initialPlacement: o,
      placement: p,
      strategy: l,
      middlewareData: m,
      rects: c,
      platform: a,
      elements: {
        reference: e,
        floating: t
      }
    });
    u = g ?? u, d = C ?? d, m[b] = {
      ...m[b],
      ...I
    }, M && f < wg && (f++, typeof M == "object" && (M.placement && (p = M.placement), M.rects && (c = M.rects === !0 ? await i.getElementRects({
      reference: e,
      floating: t,
      strategy: l
    }) : M.rects), {
      x: u,
      y: d
    } = zs(c, p, s)), h = -1);
  }
  return {
    x: u,
    y: d,
    placement: p,
    strategy: l,
    middlewareData: m
  };
}, _g = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      placement: n,
      rects: o,
      platform: l,
      elements: r,
      middlewareData: i
    } = t, {
      element: a,
      padding: s = 0
    } = hn(e, t) || {};
    if (a == null)
      return {};
    const c = wd(s), u = Pa(n), d = mr(u), p = await l.getDimensions(a), f = u === "y", m = f ? "top" : "left", h = f ? "bottom" : "right", y = f ? "clientHeight" : "clientWidth", b = o.reference[d] + o.reference[u] - t[u] - o.floating[d], _ = t[u] - o.reference[u], g = await (l.getOffsetParent == null ? void 0 : l.getOffsetParent(a));
    let C = g ? g[y] : 0;
    (!C || !await (l.isElement == null ? void 0 : l.isElement(g))) && (C = r.floating[y] || o.floating[d]);
    const I = b / 2 - _ / 2, M = C / 2 - p[d] / 2 - 1, L = oo(c[m], M), j = oo(c[h], M), x = C - p[d] - j, D = C / 2 - p[d] / 2 + I, ee = Oa(L, D, x), U = !i.arrow && Do(n) != null && D !== ee && o.reference[d] / 2 - (D < L ? L : j) - p[d] / 2 < 0, re = U ? D < L ? D - L : D - x : 0;
    return {
      [u]: t[u] + re,
      data: {
        [u]: ee,
        centerOffset: D - ee - re,
        ...U && {
          alignmentOffset: re
        }
      },
      reset: U
    };
  }
}), xg = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, o;
      const {
        placement: l,
        middlewareData: r,
        rects: i,
        initialPlacement: a,
        platform: s,
        elements: c
      } = t, {
        mainAxis: u = !0,
        crossAxis: d = !0,
        fallbackPlacements: p,
        fallbackStrategy: f = "bestFit",
        fallbackAxisSideDirection: m = "none",
        flipAlignment: h = !0,
        ...y
      } = hn(e, t);
      if ((n = r.arrow) != null && n.alignmentOffset)
        return {};
      const b = lo(l), _ = Ht(a), g = lo(a) === a, C = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), I = p || (g || !h ? [hr(a)] : mg(a)), M = m !== "none";
      !p && M && I.push(...gg(a, h, m, C));
      const L = [a, ...I], j = await s.detectOverflow(t, y), x = [];
      let D = ((o = r.flip) == null ? void 0 : o.overflows) || [];
      if (u && x.push(j[b]), d) {
        const V = vg(l, i, C);
        x.push(j[V[0]], j[V[1]]);
      }
      if (D = [...D, {
        placement: l,
        overflows: x
      }], !x.every((V) => V <= 0)) {
        var ee, U;
        const V = (((ee = r.flip) == null ? void 0 : ee.index) || 0) + 1, T = L[V];
        if (T && (!(d === "alignment" ? _ !== Ht(T) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        D.every((R) => Ht(R.placement) === _ ? R.overflows[0] > 0 : !0)))
          return {
            data: {
              index: V,
              overflows: D
            },
            reset: {
              placement: T
            }
          };
        let E = (U = D.filter((F) => F.overflows[0] <= 0).sort((F, R) => F.overflows[1] - R.overflows[1])[0]) == null ? void 0 : U.placement;
        if (!E)
          if (f === "bestFit") {
            var re;
            E = (re = D.filter((F) => {
              const R = Ht(F.placement);
              return !M || R === _ || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              R === "y";
            }).map((F) => [F.placement, F.overflows.reduce((R, J) => R + (J > 0 ? J : 0), 0)]).sort((F, R) => F[1] - R[1])[0]) == null ? void 0 : re[0];
          } else f === "initialPlacement" && (E = a);
        if (l !== E)
          return {
            reset: {
              placement: E
            }
          };
      }
      return {};
    }
  };
};
function Sg(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function kg(e) {
  return fg.some((t) => e[t] >= 0);
}
const Eg = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: n,
        platform: o
      } = t, {
        strategy: l = "referenceHidden",
        ...r
      } = hn(e, t), i = l === "escaped", a = await o.detectOverflow(t, {
        ...r,
        ...i ? {
          altBoundary: !0
        } : {
          elementContext: "reference"
        }
      }), s = Sg(a, i ? n.floating : n.reference);
      return {
        data: {
          [l + "Offsets"]: s,
          [l]: kg(s)
        }
      };
    }
  };
}, Cd = /* @__PURE__ */ new Set(["left", "top"]);
async function Og(e, t) {
  const {
    placement: n,
    platform: o,
    elements: l
  } = e, r = await (o.isRTL == null ? void 0 : o.isRTL(l.floating)), i = lo(n), a = Do(n), s = Ht(n) === "y", c = Cd.has(i) ? -1 : 1, u = r && s ? -1 : 1, d = hn(t, e);
  let p, f = 0, m;
  return typeof d == "number" ? p = d : (p = d.mainAxis || 0, f = d.crossAxis || 0, m = d.alignmentAxis), a && typeof m == "number" && (f = a === "end" ? m * -1 : m), s ? {
    x: f * u,
    y: p * c
  } : {
    x: p * c,
    y: f * u
  };
}
const Ag = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, o;
      const {
        x: l,
        y: r,
        placement: i,
        middlewareData: a
      } = t, s = await Og(t, e);
      return i === ((n = a.offset) == null ? void 0 : n.placement) && (o = a.arrow) != null && o.alignmentOffset ? {} : {
        x: l + s.x,
        y: r + s.y,
        data: {
          ...s,
          placement: i
        }
      };
    }
  };
}, Pg = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: n,
        y: o,
        placement: l,
        platform: r
      } = t, {
        mainAxis: i = !0,
        crossAxis: a = !1,
        limiter: s = {
          fn: (b) => {
            let {
              x: _,
              y: g
            } = b;
            return {
              x: _,
              y: g
            };
          }
        },
        ...c
      } = hn(e, t), u = await r.detectOverflow(t, c), d = Ht(l), p = Aa(d);
      let f = t[p], m = t[d];
      const h = (b, _) => Oa(_ + u[b === "y" ? "top" : "left"], _, _ - u[b === "y" ? "bottom" : "right"]);
      i && (f = h(p, f)), a && (m = h(d, m));
      const y = s.fn({
        ...t,
        [p]: f,
        [d]: m
      });
      return {
        ...y,
        data: {
          x: y.x - n,
          y: y.y - o,
          enabled: {
            [p]: i,
            [d]: a
          }
        }
      };
    }
  };
}, Tg = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      const {
        placement: n,
        rects: o,
        middlewareData: l
      } = t, {
        offset: r = 0,
        mainAxis: i = !0,
        crossAxis: a = !0
      } = hn(e, t), s = Ht(n), c = Aa(s);
      let u = t[c], d = t[s];
      const p = hn(r, t), {
        mainAxis: f = 0,
        crossAxis: m = 0
      } = typeof p == "number" ? {
        mainAxis: p
      } : p;
      if (i) {
        const y = c === "y" ? "height" : "width", b = o.reference[c] - o.floating[y] + f, _ = o.reference[c] + o.reference[y] - f;
        u < b ? u = b : u > _ && (u = _);
      }
      if (a) {
        var h;
        const y = c === "y" ? "width" : "height", b = Cd.has(lo(n)), _ = ((h = l.offset) == null ? void 0 : h[s]) || 0, g = o.reference[s] - o.floating[y] + (b ? _ : m), C = o.reference[s] + o.reference[y] + (b ? -m : _);
        d < g ? d = g : d > C && (d = C);
      }
      return {
        [c]: u,
        [s]: d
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
        rects: o,
        platform: l,
        elements: r
      } = t, {
        apply: i = () => {
        },
        ...a
      } = hn(e, t), s = await l.detectOverflow(t, a), c = lo(n), u = Do(n), d = Ht(n) === "y", {
        width: p,
        height: f
      } = o.floating;
      let m, h;
      d ? (m = c, h = u === (await (l.isRTL == null ? void 0 : l.isRTL(r.floating)) ? "start" : "end") ? "left" : "right") : (h = c, m = u === "end" ? "top" : "bottom");
      const y = f - s.top - s.bottom, b = p - s.left - s.right, _ = oo(f - s[m], y), g = oo(p - s[h], b), C = t.middlewareData.shift, I = !C;
      let M = _, L = g;
      C != null && C.enabled.x && (L = b), C != null && C.enabled.y && (M = y), I && !u && (d ? L = p - 2 * Tn(s.left, s.right) : M = f - 2 * Tn(s.top, s.bottom)), await i({
        ...t,
        availableWidth: L,
        availableHeight: M
      });
      const j = await l.getDimensions(r.floating);
      return p !== j.width || f !== j.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Nr() {
  return typeof window < "u";
}
function Lo(e) {
  return Ta(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Pt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function ln(e) {
  var t;
  return (t = (Ta(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function Ta(e) {
  return Nr() ? e instanceof Node || e instanceof Pt(e).Node : !1;
}
function Nt(e) {
  return Nr() ? e instanceof Element || e instanceof Pt(e).Element : !1;
}
function jn(e) {
  return Nr() ? e instanceof HTMLElement || e instanceof Pt(e).HTMLElement : !1;
}
function Ws(e) {
  return !Nr() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Pt(e).ShadowRoot;
}
function jr(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: l
  } = Jt(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && l !== "inline" && l !== "contents";
}
function Ig(e) {
  return /^(table|td|th)$/.test(Lo(e));
}
const ci = [":popover-open", ":modal"];
function Ur(e) {
  if (typeof e.matches != "function")
    return !1;
  for (let t = 0; t < ci.length; )
    try {
      if (e.matches(ci[t]))
        return !0;
      t++;
    } catch {
      ci.splice(t, 1);
    }
  return !1;
}
const Rg = /transform|translate|scale|rotate|perspective|filter/, Fg = /paint|layout|strict|content/, Gn = (e) => !!e && e !== "none";
let di;
function $a(e) {
  const t = Nt(e) ? Jt(e) : e;
  return Gn(t.transform) || Gn(t.translate) || Gn(t.scale) || Gn(t.rotate) || Gn(t.perspective) || !Ia() && (Gn(t.backdropFilter) || Gn(t.filter)) || Rg.test(t.willChange || "") || Fg.test(t.contain || "");
}
function qg(e) {
  let t = ro(e);
  for (; jn(t) && !Oo(t); ) {
    if ($a(t))
      return t;
    if (Ur(t))
      return null;
    t = ro(t);
  }
  return null;
}
function Ia() {
  return di == null && (di = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), di;
}
function Oo(e) {
  return /^(html|body|#document)$/.test(Lo(e));
}
function Jt(e) {
  return Pt(e).getComputedStyle(e);
}
function Ra(e) {
  return Nt(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function ro(e) {
  if (Lo(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    Ws(e) && e.host || // Fallback.
    ln(e)
  );
  return Ws(t) ? t.host : t;
}
function _d(e) {
  const t = ro(e);
  return Oo(t) ? (e.ownerDocument || e).body || ln(e) : jn(t) && jr(t) ? t : _d(t);
}
function Ao(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const l = _d(e), r = l === ((o = e.ownerDocument) == null ? void 0 : o.body) || l === ln(e), i = Pt(l);
  if (r) {
    const a = Ki(i);
    return t.concat(
      i,
      i.visualViewport || [],
      // A template content document has neither a body nor a document element.
      l && jr(l) ? l : [],
      a && n ? Ao(a) : []
    );
  } else
    return t.concat(l, Ao(l, [], n));
}
function Ki(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function xd(e) {
  const t = Jt(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const l = jn(e), r = l ? e.offsetWidth : n, i = l ? e.offsetHeight : o, a = vr(n) !== r || vr(o) !== i;
  return a && (n = r, o = i), {
    width: n,
    height: o,
    $: a
  };
}
function Fa(e) {
  return Nt(e) ? e : e.contextElement;
}
function vl(e) {
  const t = Fa(e);
  if (!jn(t))
    return $n(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: l,
    $: r
  } = xd(t), i = (r ? vr(n.width) : n.width) / o, a = (r ? vr(n.height) : n.height) / l;
  return {
    x: i && Number.isFinite(i) ? i : 1,
    y: a && Number.isFinite(a) ? a : 1
  };
}
const Mg = /* @__PURE__ */ $n(0);
function Sd(e) {
  const t = Pt(e);
  return !Ia() || !t.visualViewport ? Mg : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function Dg(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === Pt(e);
}
function ml(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const l = e.getBoundingClientRect(), r = Fa(e), i = t && (!o || Nt(o)) ? vl(o || e) : $n(1), a = Dg(r, n, o) ? Sd(r) : $n(0);
  let s = (l.left + a.x) / i.x, c = (l.top + a.y) / i.y, u = l.width / i.x, d = l.height / i.y;
  if (r && o) {
    const p = Pt(r), f = Nt(o) ? Pt(o) : o;
    let m = p, h = Ki(m);
    for (; h && f !== m; ) {
      const y = vl(h), b = h.getBoundingClientRect(), _ = Jt(h), g = b.left + (h.clientLeft + parseFloat(_.paddingLeft)) * y.x, C = b.top + (h.clientTop + parseFloat(_.paddingTop)) * y.y;
      s *= y.x, c *= y.y, u *= y.x, d *= y.y, s += g, c += C, m = Pt(h), h = Ki(m);
    }
  }
  return gr({
    width: u,
    height: d,
    x: s,
    y: c
  });
}
function yr(e) {
  return e.currentCSSZoom || 1;
}
function Hr(e, t) {
  return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function kd(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - Hr(e, n), l = n.top + t.scrollTop;
  return {
    x: o,
    y: l
  };
}
function Lg(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: l
  } = e;
  const r = l === "fixed", i = ln(o);
  if (o === i)
    return n;
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  }, s = $n(1), c = 0, u = 0;
  const d = jn(o);
  if ((d || !r) && ((Lo(o) !== "body" || jr(i)) && (a = Ra(o)), d)) {
    const f = ml(o);
    s = vl(o), c = f.x + o.clientLeft * s.x, u = f.y + o.clientTop * s.y;
  }
  const p = !d && !r ? kd(i, a) : $n(0);
  return !Nt(o) && t && (s = $n(yr(t.floating))), {
    width: n.width * s.x,
    height: n.height * s.y,
    x: n.x * s.x - a.scrollLeft * (d ? s.x : 1) + c + p.x,
    y: n.y * s.y - a.scrollTop * (d ? s.y : 1) + u + p.y
  };
}
function Vg(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Bg(e) {
  const t = Ra(e), n = e.ownerDocument.body || e, o = Tn(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), l = Tn(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let r = -t.scrollLeft + Hr(e);
  const i = -t.scrollTop;
  return Jt(n).direction === "rtl" && (r += Tn(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: l,
    x: r,
    y: i
  };
}
const Ng = 25;
function jg(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", l = Pt(e), r = ln(e), i = l.visualViewport;
  let a = r.clientWidth, s = r.clientHeight, c = 0, u = 0;
  if (i) {
    const m = !Ia() || t === "fixed";
    o ? m || (c = -i.offsetLeft, u = -i.offsetTop) : (a = i.width, s = i.height, m && (c = i.offsetLeft, u = i.offsetTop));
  }
  const d = r.getBoundingClientRect(), p = Hr(r, d), f = l.document.compatMode === "BackCompat" ? a - r.clientWidth : r.clientWidth - r.offsetWidth * yr(r);
  if (p <= 0 && f > 0 && f / yr(r.ownerDocument.body || r) <= Ng) {
    const m = Jt(r).scrollbarGutter;
    m && m !== "auto" && (a -= f);
  }
  return {
    width: a,
    height: s,
    x: c,
    y: u
  };
}
function Ug(e, t) {
  const n = ml(e, !0, t === "fixed"), o = n.top + e.clientTop, l = n.left + e.clientLeft, r = vl(e), i = e.clientWidth * r.x, a = e.clientHeight * r.y, s = l * r.x, c = o * r.y;
  return {
    width: i,
    height: a,
    x: s,
    y: c
  };
}
function Gs(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = jg(e, n, t);
  else if (t === "document")
    o = Bg(ln(e));
  else if (Nt(t))
    o = Ug(t, n);
  else {
    const l = Sd(e);
    o = {
      x: t.x - l.x,
      y: t.y - l.y,
      width: t.width,
      height: t.height
    };
  }
  return gr(o);
}
function Hg(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = Ao(e, [], !1).filter((a) => Nt(a) && !Oo(a)), l = null;
  const r = Jt(e).position === "fixed";
  let i = r ? ro(e) : e;
  for (; Nt(i) && !Oo(i); ) {
    const a = Jt(i), s = $a(i), c = l ? l.position : r ? "fixed" : "";
    if (!s && (c === "fixed" || c === "absolute" && a.position === "static") ? o = o.filter((d) => d !== i) : l = a, Ur(i)) {
      const d = Ao(i, [], !1);
      o = o.filter((p) => !d.includes(p));
      break;
    }
    i = ro(i);
  }
  return t.set(e, o), o;
}
function Kg(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: l
  } = e;
  const i = [...n === "clippingAncestors" ? Ur(t) ? [] : Hg(t, this._c) : [].concat(n), o], a = Gs(t, i[0], l);
  let s = a.top, c = a.right, u = a.bottom, d = a.left;
  for (let p = 1; p < i.length; p++) {
    const f = Gs(t, i[p], l);
    s = Tn(f.top, s), c = oo(f.right, c), u = oo(f.bottom, u), d = Tn(f.left, d);
  }
  return {
    width: c - d,
    height: u - s,
    x: d,
    y: s
  };
}
function zg(e) {
  const {
    width: t,
    height: n
  } = xd(e);
  return {
    width: t,
    height: n
  };
}
function Wg(e, t, n, o) {
  const l = jn(t), r = ln(t), i = n === "fixed", a = ml(e, !0, i, t);
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  }, c = 0, u = 0;
  if ((l || !i) && ((Lo(t) !== "body" || jr(r)) && (s = Ra(t)), l)) {
    const f = ml(t, !0, i, t);
    c = f.x + t.clientLeft, u = f.y + t.clientTop;
  }
  l || (c = Hr(r));
  const d = !l && !i ? kd(r, s) : $n(0), p = Nt(t) ? 1 : yr(o);
  return {
    x: (a.left + s.scrollLeft - c - d.x) / p,
    y: (a.top + s.scrollTop - u - d.y) / p,
    width: a.width / p,
    height: a.height / p
  };
}
function fi(e) {
  return Jt(e).position === "static";
}
function Ys(e, t) {
  if (!jn(e) || Jt(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return ln(e) === n && (n = n.ownerDocument.body), n;
}
function Ed(e, t) {
  const n = Pt(e);
  if (Ur(e))
    return n;
  if (!jn(e)) {
    let l = ro(e);
    for (; l && !Oo(l); ) {
      if (Nt(l) && !fi(l))
        return l;
      l = ro(l);
    }
    return n;
  }
  let o = Ys(e, t);
  for (; o && Ig(o) && fi(o); )
    o = Ys(o, t);
  return o && Oo(o) && fi(o) && !$a(o) ? n : o || qg(e) || n;
}
const Gg = async function(e) {
  const t = this.getOffsetParent || Ed, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: Wg(e.reference, await t(e.floating), e.strategy, e.floating),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function Yg(e) {
  return Jt(e).direction === "rtl";
}
const Jg = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Lg,
  getDocumentElement: ln,
  getClippingRect: Kg,
  getOffsetParent: Ed,
  getElementRects: Gg,
  getClientRects: Vg,
  getDimensions: zg,
  getScale: vl,
  isElement: Nt,
  isRTL: Yg
};
function Od(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Xg(e, t, n) {
  let o = null, l;
  const r = ln(e);
  function i() {
    var u;
    clearTimeout(l), (u = o) == null || u.disconnect(), o = null;
  }
  function a(u, d) {
    u === void 0 && (u = !1), d === void 0 && (d = 1), i();
    const p = e.getBoundingClientRect(), {
      left: f,
      top: m,
      width: h,
      height: y
    } = p;
    if (u || t(), !h || !y)
      return;
    const b = Rl(m), _ = Rl(r.clientWidth - (f + h)), g = Rl(r.clientHeight - (m + y)), C = Rl(f), M = {
      rootMargin: -b + "px " + -_ + "px " + -g + "px " + -C + "px",
      threshold: Oa(0, d, 1) || 1
    };
    let L = !0;
    function j(x) {
      const D = x[0].intersectionRatio;
      if (!Od(p, e.getBoundingClientRect()))
        return a();
      if (D !== d) {
        if (!L)
          return a();
        D ? a(!1, D) : l = setTimeout(() => {
          a(!1, 1e-7);
        }, 1e3);
      }
      L = !1;
    }
    try {
      o = new IntersectionObserver(j, {
        ...M,
        // Handle <iframe>s
        root: r.ownerDocument
      });
    } catch {
      o = new IntersectionObserver(j, M);
    }
    o.observe(e);
  }
  const s = Pt(e), c = () => a(n);
  return s.addEventListener("resize", c), a(!0), () => {
    s.removeEventListener("resize", c), i();
  };
}
function Zg(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: l = !0,
    ancestorResize: r = !0,
    elementResize: i = typeof ResizeObserver == "function",
    layoutShift: a = typeof IntersectionObserver == "function",
    animationFrame: s = !1
  } = o, c = Fa(e), u = l || r ? [...c ? Ao(c) : [], ...t ? Ao(t) : []] : [];
  u.forEach((I) => {
    l && I.addEventListener("scroll", n), r && I.addEventListener("resize", n);
  });
  const d = c && a ? Xg(c, n, r) : null;
  let p = -1, f = null, m = -1, h = -1, y = !1;
  i && (f = new ResizeObserver((I) => {
    let M = !1, L = !1;
    I.forEach((j) => {
      let {
        target: x,
        contentRect: D
      } = j;
      if (x !== t) {
        M = !0, L = !0;
        return;
      }
      y && (y = !1, M = !0);
      const {
        width: ee,
        height: U
      } = D;
      (ee !== m || U !== h) && (M = !0), m = ee, h = U;
    }), M && (f && t && (f.unobserve(t), cancelAnimationFrame(p), p = requestAnimationFrame(() => {
      var j;
      (j = f) == null || j.observe(t);
    }), y = L), n());
  }), c && !s && f.observe(c), t && f.observe(t));
  let b, _ = null, g = !1;
  s && C();
  function C() {
    const I = ml(e);
    _ && !Od(_, I) && n(), _ = I, g || (b = requestAnimationFrame(C));
  }
  return n(), () => {
    var I;
    u.forEach((M) => {
      l && M.removeEventListener("scroll", n), r && M.removeEventListener("resize", n);
    }), d == null || d(), (I = f) == null || I.disconnect(), f = null, s && (g = !0, cancelAnimationFrame(b));
  };
}
const Qg = Ag, ey = Pg, Js = xg, ty = $g, ny = Eg, oy = _g, ly = Tg, ry = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), l = n ?? {}, r = {
    ...Jg,
    ...l.platform,
    _c: o
  };
  return Cg(e, t, {
    ...l,
    platform: r
  });
};
function iy(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function zi(e) {
  if (iy(e)) {
    const t = e.$el;
    return Ta(t) && Lo(t) === "#comment" ? null : t;
  }
  return e;
}
function ay(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = zi(Xe(e.element));
      return n == null ? {} : oy({
        element: n,
        padding: e.padding
      }).fn(t);
    }
  };
}
function Ad(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Xs(e, t) {
  const n = Ad(e);
  return Math.round(t * n) / n;
}
function sy(e, t, n) {
  n === void 0 && (n = {});
  const o = n.whileElementsMounted, l = A(() => {
    var L;
    return (L = Xe(n.open)) != null ? L : !0;
  }), r = A(() => Xe(n.middleware)), i = A(() => {
    var L;
    return (L = Xe(n.placement)) != null ? L : "bottom";
  }), a = A(() => {
    var L;
    return (L = Xe(n.strategy)) != null ? L : "absolute";
  }), s = A(() => {
    var L;
    return (L = Xe(n.transform)) != null ? L : !0;
  }), c = A(() => zi(e.value)), u = A(() => zi(t.value)), d = q(0), p = q(0), f = q(a.value), m = q(i.value), h = ct({}), y = q(!1), b = A(() => {
    const L = {
      position: f.value,
      left: "0",
      top: "0"
    };
    if (!u.value)
      return L;
    const j = Xs(u.value, d.value), x = Xs(u.value, p.value);
    return s.value ? {
      ...L,
      transform: "translate(" + j + "px, " + x + "px)",
      ...Ad(u.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: f.value,
      left: j + "px",
      top: x + "px"
    };
  });
  let _;
  function g() {
    if (c.value == null || u.value == null)
      return;
    const L = l.value;
    ry(c.value, u.value, {
      middleware: r.value,
      placement: i.value,
      strategy: a.value
    }).then((j) => {
      d.value = j.x, p.value = j.y, f.value = j.strategy, m.value = j.placement, h.value = j.middlewareData, y.value = L !== !1;
    });
  }
  function C() {
    typeof _ == "function" && (_(), _ = void 0);
  }
  function I() {
    if (C(), o === void 0) {
      g();
      return;
    }
    if (c.value != null && u.value != null) {
      _ = o(c.value, u.value, g);
      return;
    }
  }
  function M() {
    l.value || (y.value = !1);
  }
  return fe([r, i, a, l], g, {
    flush: "sync"
  }), fe([c, u], I, {
    flush: "sync"
  }), fe(l, M, {
    flush: "sync"
  }), To() && $o(C), {
    x: Sn(d),
    y: Sn(p),
    strategy: Sn(f),
    placement: Sn(m),
    middlewareData: Sn(h),
    isPositioned: Sn(y),
    floatingStyles: b,
    update: g
  };
}
const uy = ["dir"], cy = {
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
var dy = /* @__PURE__ */ ve({
  inheritAttrs: !1,
  __name: "PopperContent",
  props: /* @__PURE__ */ ep({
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
    ...cy
  }),
  emits: ["placed"],
  setup(e, { emit: t }) {
    const n = e, o = t, l = bd(n.scope), { forwardRef: r, currentElement: i } = Te(), a = Ca(A(() => n.dir)), s = q(), c = q(), { width: u, height: d } = Rm(c), p = A(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), f = A(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), m = A(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), h = A(() => ({
      padding: f.value,
      boundary: m.value.filter(cg),
      altBoundary: m.value.length > 0
    })), y = A(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip,
      fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
    })), b = A(() => [
      Qg({
        mainAxis: n.sideOffset + d.value,
        alignmentAxis: n.alignOffset
      }),
      n.prioritizePosition && n.avoidCollisions && Js({
        ...h.value,
        ...y.value
      }),
      n.avoidCollisions && ey({
        mainAxis: !0,
        crossAxis: !!n.prioritizePosition,
        limiter: n.sticky === "partial" ? ly() : void 0,
        ...h.value
      }),
      !n.prioritizePosition && n.avoidCollisions && Js({
        ...h.value,
        ...y.value
      }),
      ty({
        ...h.value,
        apply: ({ elements: G, rects: he, availableWidth: xe, availableHeight: Be }) => {
          const { width: qe, height: $e } = he.reference, Ne = G.floating.style;
          Ne.setProperty("--reka-popper-available-width", `${xe}px`), Ne.setProperty("--reka-popper-available-height", `${Be}px`), Ne.setProperty("--reka-popper-anchor-width", `${qe}px`), Ne.setProperty("--reka-popper-anchor-height", `${$e}px`);
        }
      }),
      c.value && ay({
        element: c.value,
        padding: n.arrowPadding
      }),
      dg({
        arrowWidth: u.value,
        arrowHeight: d.value,
        dir: a.value
      }),
      n.hideWhenDetached && ny({
        strategy: "referenceHidden",
        ...h.value
      })
    ]), _ = q(!1);
    ca(() => _.value = !0), ua(() => _.value = !1);
    const g = A(() => n.present && !_.value ? n.reference ?? l.anchor.value : void 0), { floatingStyles: C, placement: I, isPositioned: M, middlewareData: L } = sy(g, s, {
      strategy: n.positionStrategy,
      placement: p,
      whileElementsMounted: (...G) => Zg(...G, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: b
    }), j = A(() => Ui(I.value)[0]), x = A(() => Ui(I.value)[1]);
    va(() => {
      M.value && o("placed");
    });
    const D = A(() => {
      var he;
      const G = ((he = L.value.arrow) == null ? void 0 : he.centerOffset) !== 0;
      return n.hideShiftedArrow && G;
    });
    Vt(() => {
      i.value && s.value && (s.value.style.zIndex = window.getComputedStyle(i.value).zIndex);
    });
    const ee = A(() => C.value.position), U = A(() => C.value.left), re = A(() => C.value.top), V = A(() => M.value ? C.value.transform : "translate(0, -200%)"), T = A(() => C.value.willChange), E = A(() => {
      var G, he;
      return [(G = L.value.transformOrigin) == null ? void 0 : G.x, (he = L.value.transformOrigin) == null ? void 0 : he.y].join(" ");
    }), F = A(() => {
      var G;
      return !!((G = L.value.hide) != null && G.referenceHidden);
    }), R = A(() => {
      var G;
      return ((G = L.value.arrow) == null ? void 0 : G.x) ?? 0;
    }), J = A(() => {
      var G;
      return ((G = L.value.arrow) == null ? void 0 : G.y) ?? 0;
    });
    return ug({
      placedSide: j,
      onArrowChange: (G) => c.value = G,
      arrowX: R,
      arrowY: J,
      shouldHideArrow: D
    }), (G, he) => (w(), $("div", {
      ref_key: "floatingRef",
      ref: s,
      "data-reka-popper-content-wrapper": "",
      dir: v(a),
      style: Kt({
        position: ee.value,
        left: U.value,
        top: re.value,
        transform: V.value,
        ...T.value && { willChange: T.value },
        minWidth: "max-content",
        "--reka-popper-transform-origin": E.value,
        ...F.value && {
          visibility: "hidden",
          pointerEvents: "none"
        }
      })
    }, [n.memoDependencies ? ha([
      n.asChild,
      n.as,
      j.value,
      x.value,
      v(a),
      v(M),
      ...Object.values(G.$attrs),
      ...n.memoDependencies
    ], () => (w(), K(v(Pe), Ee({
      key: 0,
      ref: v(r)
    }, G.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": j.value,
      "data-align": x.value,
      dir: v(a),
      style: { animation: v(M) ? void 0 : "none" }
    }), {
      default: P(() => [ie(G.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ])), he, 0) : (w(), K(v(Pe), Ee({
      key: 1,
      ref: v(r)
    }, G.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": j.value,
      "data-align": x.value,
      dir: v(a),
      style: { animation: v(M) ? void 0 : "none" }
    }), {
      default: P(() => [ie(G.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ]))], 12, uy));
  }
}), fy = dy, py = /* @__PURE__ */ ve({
  inheritAttrs: !1,
  __name: "PopperRoot",
  props: { scope: {
    type: String,
    required: !1
  } },
  setup(e) {
    const t = e, n = q();
    return ig({
      anchor: n,
      onAnchorChange: (o) => n.value = o
    }, t.scope), (o, l) => ie(o.$slots, "default");
  }
}), vy = py;
function my(e) {
  const t = q("inline"), n = q(!1), o = q(), l = A(() => t.value === "popper" && !n.value);
  let r;
  hd({
    suppressHighlightScroll: l,
    onHighlightScrollRequest(c) {
      r = c;
    }
  });
  function i(c, u) {
    (o.value !== c || t.value !== u) && (n.value = !1, r = void 0), o.value = c, t.value = u;
  }
  function a(c) {
    if (o.value !== c || t.value !== "popper" || n.value) return;
    n.value = !0;
    const u = r;
    r = void 0, e.value && (u == null || u());
  }
  function s(c) {
    o.value === c && (o.value = void 0, t.value = "inline", n.value = !1, r = void 0);
  }
  return {
    onContentPositionChange: i,
    onContentPlaced: a,
    onContentUnmount: s
  };
}
const [ao, hy] = /* @__PURE__ */ nt("ComboboxRoot");
var gy = /* @__PURE__ */ ve({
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
    var qe, $e, Ne;
    const o = e, l = n, { primitiveElement: r, currentElement: i } = Dn(), { multiple: a, disabled: s, ignoreFilter: c, resetSearchTermOnSelect: u, openOnFocus: d, openOnClick: p, dir: f, resetModelValueOnClear: m, highlightOnHover: h, loop: y, unmountOnHide: b } = on(o), _ = Ca(f), g = /* @__PURE__ */ nn(o, "modelValue", l, {
      defaultValue: o.defaultValue ?? (a.value ? [] : void 0),
      passive: o.modelValue === void 0,
      deep: !0
    }), C = /* @__PURE__ */ nn(o, "open", l, {
      defaultValue: o.defaultOpen,
      passive: o.open === void 0
    }), I = ed({
      open: () => C.value,
      modelValue: () => g.value
    });
    let M = !1;
    async function L(Se) {
      var me, Ie;
      M = Se, C.value = Se, J.value = "", Se ? (await We(), M = !1, (me = r.value) == null || me.highlightSelected(), x.value = !0, U.value && ((Ie = ee.value) == null || Ie.focus())) : (x.value = !1, setTimeout(() => {
        !Se && o.resetSearchTermOnBlur && j.trigger();
      }, 1));
    }
    const j = /* @__PURE__ */ zl(), x = q(!1), D = q(!1), ee = q(), U = q(!0), re = q(), V = A(() => {
      var Se;
      return ((Se = r.value) == null ? void 0 : Se.highlightedElement) ?? void 0;
    }), T = my(C);
    fe([C, V], ([Se], [me]) => {
      const Ie = r.value;
      Ie && (Se ? !me && !M && !V.value && Ie.getItems().length && Ie.highlightSelected() : V.value && (Ie.highlightedElement = null));
    });
    const E = q(/* @__PURE__ */ new Map()), F = q(/* @__PURE__ */ new Map()), { contains: R } = vm({ sensitivity: "base" }), J = q(""), G = A((Se) => {
      if (!J.value || o.ignoreFilter || D.value) return {
        count: E.value.size,
        items: (Se == null ? void 0 : Se.items) ?? /* @__PURE__ */ new Map(),
        groups: (Se == null ? void 0 : Se.groups) ?? new Set(F.value.keys())
      };
      let me = 0;
      const Ie = /* @__PURE__ */ new Map(), Ke = /* @__PURE__ */ new Set();
      for (const [je, S] of E.value) {
        const k = R(S, J.value);
        Ie.set(je, k ? 1 : 0), k && me++;
      }
      for (const [je, S] of F.value) for (const k of S) if (Ie.get(k) > 0) {
        Ke.add(je);
        break;
      }
      return {
        count: me,
        items: Ie,
        groups: Ke
      };
    });
    function he() {
      const Se = o.clearValue ? o.clearValue() : null;
      return a.value ? Array.isArray(Se) ? Se : [] : Se;
    }
    const xe = st();
    Ge(() => {
      var Se, me, Ie;
      xe != null && xe.exposed && (xe.exposed.highlightItem = (Se = r.value) == null ? void 0 : Se.highlightItem, xe.exposed.highlightFirstItem = (me = r.value) == null ? void 0 : me.highlightFirstItem, xe.exposed.highlightSelected = (Ie = r.value) == null ? void 0 : Ie.highlightSelected);
    }), t({
      filtered: G,
      highlightedElement: V,
      highlightItem: (qe = r.value) == null ? void 0 : qe.highlightItem,
      highlightFirstItem: ($e = r.value) == null ? void 0 : $e.highlightFirstItem,
      highlightSelected: (Ne = r.value) == null ? void 0 : Ne.highlightSelected
    });
    const Be = hy(Jc({
      modelValue: g,
      multiple: a,
      disabled: s,
      open: C,
      onOpenChange: L,
      ...T,
      contentId: "",
      isUserInputted: x,
      isVirtual: D,
      inputElement: ee,
      highlightedElement: V,
      onInputElementChange: (Se) => ee.value = Se,
      focusInputOnOpen: U,
      triggerElement: re,
      onTriggerElementChange: (Se) => re.value = Se,
      parentElement: i,
      resetSearchTermOnSelect: u,
      onResetSearchTerm: j.on,
      allItems: E,
      allGroups: F,
      filterSearch: J,
      filterState: G,
      ignoreFilter: c,
      openOnFocus: d,
      openOnClick: p,
      resetModelValueOnClear: m,
      getClearValue: he,
      unmountOnHide: b
    }, ["contentId"]));
    return Fo("combobox", Be, o, i), (Se, me) => (w(), K(v(vy), { scope: "combobox" }, {
      default: P(() => [N(v(Kh), Ee({
        ref_key: "primitiveElement",
        ref: r
      }, Se.$attrs, {
        modelValue: v(g),
        "onUpdate:modelValue": me[0] || (me[0] = (Ie) => rt(g) ? g.value = Ie : null),
        style: { pointerEvents: v(C) ? "auto" : void 0 },
        as: e.as,
        "as-child": e.asChild,
        dir: v(_),
        multiple: v(a),
        max: o.max,
        name: e.name,
        required: e.required,
        disabled: v(s),
        "highlight-on-hover": v(h),
        loop: v(y),
        by: o.by,
        onInvalid: me[1] || (me[1] = (Ie) => l("invalid", Ie)),
        onHighlight: me[2] || (me[2] = (Ie) => l("highlight", Ie))
      }), {
        default: P(() => [ie(Se.$slots, "default", Ln(Bn(v(I)())))]),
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
}), yy = gy, by = /* @__PURE__ */ ve({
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
    const { forwardRef: t } = Te();
    return (n, o) => (w(), K(v(sg), {
      scope: "combobox",
      "as-child": "",
      reference: e.reference
    }, {
      default: P(() => [N(v(Pe), Ee({
        ref: v(t),
        "as-child": e.asChild,
        as: e.as
      }, n.$attrs), {
        default: P(() => [ie(n.$slots, "default")]),
        _: 3
      }, 16, ["as-child", "as"])]),
      _: 3
    }, 8, ["reference"]));
  }
}), wy = by;
const [TC, Cy] = /* @__PURE__ */ nt("ComboboxContent");
var _y = /* @__PURE__ */ ve({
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
    const n = e, o = t, { position: l } = on(n), r = ao(), i = Symbol("ComboboxContent");
    fe(l, (_) => r.onContentPositionChange(i, _), { immediate: !0 });
    const a = A(() => r.ignoreFilter.value ? r.allItems.value.size === 0 : r.filterState.value.count === 0), { forwardRef: s, currentElement: c } = Te();
    Xc(r, c), Zc(r, c);
    const u = wa(n.present && n.bodyLock);
    fe([() => n.present, () => n.bodyLock], ([_, g]) => u.value = _ && g), mm();
    const d = A(() => {
      if (n.position === "popper") {
        const { present: _, layerPresent: g, ...C } = n;
        return C;
      } else return {};
    }), p = jc(d), f = {
      boxSizing: "border-box",
      "--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
      "--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
      "--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
      "--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
      "--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
    };
    Cy({ position: l });
    const m = q(!1);
    Ge(() => {
      var _;
      r.inputElement.value && (m.value = ((_ = c.value) == null ? void 0 : _.contains(r.inputElement.value)) ?? !1, n.present && m.value && r.focusInputOnOpen.value && r.inputElement.value.focus());
    }), fe(() => n.present, async (_, g) => {
      var I, M;
      if (_) {
        !g && m.value && (await We(), n.present && r.focusInputOnOpen.value && ((I = r.inputElement.value) == null || I.focus()));
        return;
      }
      if (!g) return;
      const C = Je();
      !C || !((M = c.value) != null && M.contains(C)) || (await We(), Ct(r.triggerElement.value));
    }), At(() => {
      r.onContentUnmount(i);
      const _ = Je();
      m.value && (!_ || _ === document.body) && Ct(r.triggerElement.value);
    });
    function h(_) {
      var I, M;
      if ((I = r.parentElement.value) != null && I.contains(_)) return !0;
      const g = _ instanceof Element ? _.closest("label") : null, C = g == null ? void 0 : g.control;
      return !!C && !!((M = r.parentElement.value) != null && M.contains(C));
    }
    const y = [], b = { placed: () => r.onContentPlaced(i) };
    return (_, g) => (w(), K(v(Wh), { "as-child": "" }, {
      default: P(() => [N(v(id), {
        "as-child": "",
        present: n.present,
        onMountAutoFocus: g[5] || (g[5] = Ze(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: g[6] || (g[6] = Ze(() => {
        }, ["prevent"]))
      }, {
        default: P(() => [N(v(rd), {
          "as-child": "",
          present: n.layerPresent ?? n.present,
          "disable-outside-pointer-events": e.disableOutsidePointerEvents,
          onDismiss: g[0] || (g[0] = (C) => v(r).onOpenChange(!1)),
          onFocusOutside: g[1] || (g[1] = (C) => {
            h(C.target) && C.preventDefault(), o("focusOutside", C);
          }),
          onInteractOutside: g[2] || (g[2] = (C) => o("interactOutside", C)),
          onEscapeKeyDown: g[3] || (g[3] = (C) => o("escapeKeyDown", C)),
          onPointerDownOutside: g[4] || (g[4] = (C) => {
            h(C.target) && C.preventDefault(), o("pointerDownOutside", C);
          })
        }, {
          default: P(() => [(w(), K(Rr(v(l) === "popper" ? v(fy) : v(Pe)), Ee({
            ..._.$attrs,
            ...v(p)
          }, {
            id: v(r).contentId,
            ref: v(s),
            scope: v(l) === "popper" ? "combobox" : void 0,
            "memo-dependencies": v(l) === "popper" ? y : void 0,
            "data-state": v(r).open.value ? "open" : "closed",
            "data-empty": a.value ? "" : void 0,
            style: {
              display: n.hideWhenEmpty && a.value ? "none" : "flex",
              flexDirection: "column",
              outline: "none",
              ...v(l) === "popper" ? f : {}
            }
          }, Xf(v(l) === "popper" ? b : {})), {
            default: P(() => [ie(_.$slots, "default")]),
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
}), xy = _y, Sy = /* @__PURE__ */ ve({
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
    const n = e, l = xm(n, t), { forwardRef: r } = Te(), i = ao();
    Hc(i, Fr(), void 0, "content"), i.contentId || (i.contentId = mn(void 0, "reka-combobox-content"));
    const a = A(() => i.open.value || !!n.forceMount);
    return (s, c) => (w(), K(v(qo), {
      present: e.forceMount || v(i).open.value,
      "force-mount": e.forceMount || !v(i).unmountOnHide.value
    }, {
      default: P(({ present: u }) => [St(N(xy, Ee({
        ...v(l),
        ...s.$attrs
      }, {
        ref: v(r),
        present: v(i).unmountOnHide.value || u,
        "layer-present": (v(i).unmountOnHide.value || u) && a.value
      }), {
        default: P(() => [ie(s.$slots, "default")]),
        _: 3
      }, 16, ["present", "layer-present"]), [[qt, v(i).unmountOnHide.value || u]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), ky = Sy;
const [Pd, Ey] = /* @__PURE__ */ nt("ComboboxGroup");
var Oy = /* @__PURE__ */ ve({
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
    const t = e, n = mn(void 0, "reka-combobox-group"), o = ao(), l = A(() => o.ignoreFilter.value ? !0 : o.filterSearch.value ? o.filterState.value.groups.has(n) : !0), r = Ey({
      id: n,
      labelId: ""
    });
    return Ge(() => {
      o.allGroups.value.has(n) || o.allGroups.value.set(n, /* @__PURE__ */ new Set());
    }), At(() => {
      o.allGroups.value.delete(n);
    }), (i, a) => (w(), K(v(Zh), Ee({
      id: v(n),
      "aria-labelledby": v(r).labelId
    }, t, { hidden: l.value ? void 0 : !0 }), {
      default: P(() => [ie(i.$slots, "default")]),
      _: 3
    }, 16, [
      "id",
      "aria-labelledby",
      "hidden"
    ]));
  }
}), Ay = Oy, Py = /* @__PURE__ */ ve({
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
    const n = e, o = t, l = ao(), r = Qc(l), i = Br(), { primitiveElement: a, currentElement: s } = Dn(), c = /* @__PURE__ */ nn(n, "modelValue", o, { passive: n.modelValue === void 0 });
    fe(() => n.focusOnOpen, (x) => l.focusInputOnOpen.value = x, { immediate: !0 }), Ge(() => {
      s.value && l.onInputElementChange(s.value);
    });
    let u;
    const { isComposing: d, shouldDeferInput: p, handleCompositionStart: f, handleCompositionUpdate: m, handleCompositionEnd: h } = Bc((x) => {
      const D = x.target;
      D && (x.data !== "" || D.value !== u) && b(D.value);
    });
    function y(x) {
      d.value || (x.preventDefault(), l.open.value || l.onOpenChange(!0));
    }
    function b(x) {
      u = void 0, l.open.value ? l.filterSearch.value = x : (l.onOpenChange(!0), We(() => {
        x && (l.filterSearch.value = x, i.highlightFirstItem());
      }));
    }
    function _(x) {
      p.value || b(x.target.value);
    }
    function g() {
      l.openOnFocus.value && !l.open.value && l.onOpenChange(!0);
    }
    function C(x) {
      var re, V;
      if (!l.open.value) return;
      const D = x.relatedTarget;
      if (!D) return;
      const ee = (re = l.parentElement.value) == null ? void 0 : re.contains(D), U = (V = document.getElementById(l.contentId)) == null ? void 0 : V.contains(D);
      !ee && !U && requestAnimationFrame(() => {
        var F, R;
        if (!l.open.value) return;
        const T = document.activeElement;
        !((F = l.parentElement.value) != null && F.contains(T)) && !((R = document.getElementById(l.contentId)) != null && R.contains(T)) && l.onOpenChange(!1);
      });
    }
    function I() {
      l.openOnClick.value && !l.open.value && l.onOpenChange(!0);
    }
    function M() {
      const x = l.modelValue.value;
      return n.displayValue ? n.displayValue(x) : !l.multiple.value && x != null && typeof x != "object" ? x.toString() : "";
    }
    const L = A(() => {
      if (l.resetSearchTermOnSelect.value && !l.isUserInputted.value) return M();
    });
    function j(x = M()) {
      u = x, c.value = x, We(() => {
        c.value = c.value;
      });
    }
    return l.onResetSearchTerm(() => {
      j();
    }), fe(l.modelValue, () => {
      !d.value && L.value !== void 0 && j(L.value);
    }, {
      immediate: !0,
      deep: !0
    }), fe([L, d], ([x, D]) => {
      D || x === void 0 || u === void 0 || x !== u && c.value === u && j(x);
    }), fe(l.filterState, (x, D) => {
      !l.isVirtual.value && D.count === 0 && i.highlightFirstItem();
    }), (x, D) => {
      var ee;
      return w(), K(v(Yh), {
        ref_key: "primitiveElement",
        ref: a,
        modelValue: v(c),
        "onUpdate:modelValue": D[0] || (D[0] = (U) => rt(c) ? c.value = U : null),
        as: e.as,
        "as-child": e.asChild,
        "auto-focus": e.autoFocus,
        disabled: e.disabled,
        "aria-expanded": v(l).open.value,
        "aria-controls": v(l).open.value ? v(r) : void 0,
        "aria-activedescendant": v(l).open.value ? (ee = v(i).highlightedElement.value) == null ? void 0 : ee.id : void 0,
        "aria-autocomplete": "list",
        role: "combobox",
        autocomplete: "off",
        onClick: I,
        onInput: _,
        onKeydown: yt(y, ["down", "up"]),
        onFocus: g,
        onBlur: C,
        onCompositionstart: v(f),
        onCompositionupdate: v(m),
        onCompositionend: v(h)
      }, {
        default: P(() => [ie(x.$slots, "default")]),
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
}), Ty = Py, $y = /* @__PURE__ */ ve({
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
    const n = e, o = t, l = mn(void 0, "reka-combobox-item"), r = ao(), i = Pd(null), { primitiveElement: a, currentElement: s } = Dn();
    if (n.value === "") throw new Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
    const c = A(() => {
      if (r.isVirtual.value || r.ignoreFilter.value || !r.filterSearch.value) return !0;
      {
        const u = r.filterState.value.items.get(l);
        return u === void 0 ? !0 : u > 0;
      }
    });
    return Ge(() => {
      var d, p, f;
      r.allItems.value.set(l, n.textValue || ((d = s.value) == null ? void 0 : d.textContent) || ((p = s.value) == null ? void 0 : p.innerText));
      const u = i == null ? void 0 : i.id;
      u && (r.allGroups.value.has(u) ? (f = r.allGroups.value.get(u)) == null || f.add(l) : r.allGroups.value.set(u, /* @__PURE__ */ new Set([l])));
    }), At(() => {
      var u;
      r.allItems.value.delete(l), i != null && i.id && ((u = r.allGroups.value.get(i.id)) == null || u.delete(l));
    }), (u, d) => c.value ? ha([
      c.value,
      v(r).disabled.value,
      e.disabled,
      n.value,
      n.as,
      n.asChild,
      ...Object.values(u.$attrs)
    ], () => (w(), K(v(og), Ee({ key: 0 }, n, {
      id: v(l),
      ref_key: "primitiveElement",
      ref: a,
      disabled: v(r).disabled.value || e.disabled,
      onSelect: d[0] || (d[0] = (p) => {
        var f;
        o("select", p), !p.defaultPrevented && (!v(r).multiple.value && !e.disabled && !v(r).disabled.value ? (p.preventDefault(), v(r).onOpenChange(!1), v(r).modelValue.value = n.value) : v(r).multiple.value && ((f = v(r).inputElement.value) == null || f.focus()));
      })
    }), {
      default: P((p) => [ie(u.$slots, "default", Ln(Bn(p)), () => [_e(oe(e.value), 1)])]),
      _: 3
    }, 16, ["id", "disabled"])), d, 1) : ne("v-if", !0);
  }
}), Iy = $y, Ry = /* @__PURE__ */ ve({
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
    return (n, o) => (w(), K(v(rg), Ln(Bn(t)), {
      default: P(() => [ie(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Fy = Ry, qy = /* @__PURE__ */ ve({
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
    Te();
    const n = Pd({
      id: "",
      labelId: ""
    });
    return n.labelId || (n.labelId = mn(void 0, "reka-combobox-group-label")), Gc(n, "labelId"), (o, l) => (w(), K(v(Pe), Ee(t, { id: v(n).labelId }), {
      default: P(() => [ie(o.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), My = qy, Dy = /* @__PURE__ */ ve({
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
    return (n, o) => (w(), K(v(cd), Ln(Bn(t)), {
      default: P(() => [ie(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Ly = Dy, Vy = /* @__PURE__ */ ve({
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
    const t = e, n = bn(), { forwardRef: o, currentElement: l } = Te(), r = ao(), i = Qc(r), a = A(() => t.disabled || r.disabled.value || !1);
    Ge(() => {
      l.value && r.onTriggerElementChange(l.value);
    });
    function s(c) {
      !r.open.value || r.focusInputOnOpen.value || !r.inputElement.value || (c.preventDefault(), r.inputElement.value.focus());
    }
    return (c, u) => (w(), K(v(Pe), Ee(t, {
      ref: v(o),
      type: e.as === "button" ? "button" : void 0,
      tabindex: "-1",
      "aria-label": v(n)("comboboxTrigger"),
      "aria-haspopup": "listbox",
      "aria-expanded": v(r).open.value,
      "aria-controls": v(r).open.value ? v(i) : void 0,
      "data-state": v(r).open.value ? "open" : "closed",
      disabled: v(Nn)(a.value, t.as, t.asChild),
      "data-disabled": a.value ? "" : void 0,
      "aria-disabled": a.value ?? void 0,
      onClick: u[0] || (u[0] = (d) => v(r).onOpenChange(!v(r).open.value)),
      onKeydown: yt(s, ["down", "up"])
    }), {
      default: P(() => [ie(c.$slots, "default")]),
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
}), By = Vy;
function Ny(e) {
  const t = Ro({ nonce: q() });
  return A(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
var jy = /* @__PURE__ */ ve({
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
    const t = e, { forwardRef: n } = Te(), { nonce: o } = on(t), l = Ny(o), r = ao();
    return (i, a) => (w(), $(pe, null, [N(v(Pe), Ee({
      ...i.$attrs,
      ...t
    }, {
      ref: v(n),
      "data-reka-combobox-viewport": "",
      role: "presentation",
      style: {
        position: "relative",
        flex: v(r).isVirtual.value ? void 0 : 1,
        overflow: "auto"
      }
    }), {
      default: P(() => [ie(i.$slots, "default")]),
      _: 3
    }, 16, ["style"]), N(v(Pe), {
      as: "style",
      nonce: v(l)
    }, {
      default: P(() => [...a[0] || (a[0] = [_e(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), Uy = jy;
const [Hy, $C] = /* @__PURE__ */ nt("CheckboxGroupRoot"), [Ky, IC] = /* @__PURE__ */ nt("FieldRoot");
var zy = /* @__PURE__ */ ve({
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
    return Te(), (n, o) => (w(), K(v(Pe), Ee(t, { onMousedown: o[0] || (o[0] = (l) => {
      !l.defaultPrevented && l.detail > 1 && l.preventDefault();
    }) }), {
      default: P(() => [ie(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Wy = zy;
function qa(e) {
  return e === "indeterminate";
}
function Td(e) {
  return qa(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function $d(e, t) {
  let n = 0;
  for (const o of e) On(t, o) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function Gy(e, t, n, o) {
  const l = e.filter((i) => !n(i)), r = t.filter((i) => !On(l, i));
  if ($d(e, t) !== !0) {
    const i = [...t];
    for (const a of l) {
      if (!eo(o) && i.length >= o) break;
      On(i, a) || i.push(a);
    }
    if (i.length !== t.length) return i;
  }
  return r;
}
function Id(e, t, n) {
  const o = e.modelValue !== void 0;
  let l = !1;
  const r = /* @__PURE__ */ nn(e, "modelValue", t, {
    defaultValue: n,
    passive: !o,
    shouldEmit: () => !l
  });
  return o ? r : (fe(r, (i) => {
    l = !1, e.modelValue !== void 0 && Fe(i) !== Fe(e.modelValue) && (l = !0, r.value = e.modelValue);
  }, { flush: "post" }), A({
    get: () => e.modelValue !== void 0 ? e.modelValue : r.value,
    set: (i) => r.value = i
  }));
}
const [Yy, Jy] = /* @__PURE__ */ nt("CheckboxRoot");
let Xy = 0;
var Zy = /* @__PURE__ */ ve({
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
    const n = e, o = t, { forwardRef: l, currentElement: r } = Te(), i = Hy(null), a = A(() => !!(i && n.parent)), s = () => !!(i != null && i.allValues.value && !n.parent), c = ct(s() ? mn(void 0, "reka-checkbox") : void 0), u = Ky(null), d = Id(n, o, n.defaultValue ?? n.falseValue), p = A(() => {
      const F = i == null ? void 0 : i.max.value;
      if (eo(F) || a.value) return !1;
      const R = i.modelValue.value ?? [];
      return !On(R, n.value) && R.length >= F;
    }), f = A(() => !!(i != null && i.disabled.value || n.disabled || u != null && u.disabled.value)), m = A(() => f.value || p.value), h = { value: !!u && !i }, y = A(() => n.id ?? (h.value ? u == null ? void 0 : u.fieldId.value : c.value)), b = A(() => n.name ?? (u == null ? void 0 : u.name.value)), _ = A(() => u ? n.required || u.required.value : n.required), g = A(() => Pn(d.value, n.trueValue)), C = A(() => eo(i == null ? void 0 : i.modelValue.value) ? d.value === "indeterminate" ? "indeterminate" : g.value : a.value ? $d(i.allValues.value ?? [], i.modelValue.value) : On(i.modelValue.value, n.value));
    function I(F) {
      if (m.value) return;
      const R = typeof F == "boolean" ? F : void 0;
      if (R !== void 0 && C.value === R) return;
      const J = R ?? C.value !== !0;
      if (eo(i == null ? void 0 : i.modelValue.value))
        d.value === "indeterminate" ? d.value = R === !1 ? n.falseValue : n.trueValue : d.value = g.value ? n.falseValue : n.trueValue;
      else {
        let G = [...i.modelValue.value || []];
        if (a.value) {
          const he = V().filter(($e) => $e.disabled()), xe = ($e) => he.some((Ne) => Pn(Ne.value(), $e)), Be = i.allValues.value ?? [], qe = Gy(Be, G, xe, i.max.value);
          if (R === !0 && qe.length <= G.length) return;
          G = R === !1 && C.value !== !0 ? G.filter(($e) => xe($e) || !On(Be, $e)) : qe;
        } else if (On(G, n.value)) {
          const he = G.findIndex((xe) => Pn(xe, n.value));
          G.splice(he, 1);
        } else G.push(n.value);
        i.modelValue.value = G;
      }
      h.value && (u == null || u.handleControlInput({ value: J }));
    }
    h.value && fe(C, (F) => {
      u == null || u.reportControlState({ filled: F === !0 });
    });
    const M = _a(r), L = Uc(), j = Fr(), x = A(() => {
      var F;
      if (!j["aria-label"])
        return y.value && r.value ? (F = document.querySelector(`[for="${y.value}"]`)) == null ? void 0 : F.innerText : void 0;
    });
    function D() {
      const F = (R, J) => [R, J].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": F(j["aria-labelledby"], h.value ? u == null ? void 0 : u.labelId.value : void 0),
        "aria-describedby": F(j["aria-describedby"], u == null ? void 0 : u.describedBy.value),
        "aria-invalid": j["aria-invalid"] ?? ((u == null ? void 0 : u.invalid.value) || void 0)
      };
    }
    function ee() {
      u == null || u.handleControlFocus();
    }
    function U() {
      h.value ? u == null || u.handleControlBlur() : u == null || u.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let re;
    Ge(() => {
      h.value && (re = u == null ? void 0 : u.registerControl({
        id: () => y.value,
        element: () => r.value,
        getValue: () => C.value,
        required: () => n.required,
        isFilled: (F) => F === !0
      }));
    }), Tt(() => re == null ? void 0 : re());
    function V() {
      const F = i.allValues.value ?? [];
      return [...i.items].filter((R) => On(F, R.value()));
    }
    const T = A(() => a.value && V().map((F) => F.id()).filter(Boolean).join(" ") || void 0);
    if (i) {
      const F = i.items, R = {
        value: () => n.value,
        disabled: () => f.value,
        id: () => y.value
      };
      let J = c.value;
      Ge(() => {
        s() && F.add(R);
      }), fe(s, (G) => {
        G ? (J ?? (J = `reka-checkbox-late-${++Xy}`), c.value = J, F.add(R)) : (c.value = void 0, F.delete(R));
      }), Tt(() => F.delete(R));
    }
    const E = Jy({
      disabled: f,
      state: C
    });
    return Fo("checkbox", E, n, r, I), (F, R) => {
      var J, G, he;
      return w(), $(pe, null, [(w(), K(Rr((J = v(i)) != null && J.rovingFocus.value ? v(i).RovingFocusItem : v(Pe)), Ee({
        ...(G = v(u)) == null ? void 0 : G.dataAttributes.value,
        "aria-controls": T.value,
        ...F.$attrs,
        ...v(L),
        ...D()
      }, {
        id: y.value,
        ref: v(l),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": v(qa)(C.value) ? "mixed" : C.value,
        "aria-required": _.value,
        "aria-label": F.$attrs["aria-label"] || x.value,
        "data-state": v(Td)(C.value),
        "aria-disabled": m.value ? "true" : void 0,
        "data-disabled": f.value ? "" : void 0,
        disabled: v(Nn)(f.value, n.as, n.asChild),
        focusable: (he = v(i)) != null && he.rovingFocus.value ? !f.value : void 0,
        onKeydown: yt(Ze(() => {
        }, ["prevent"]), ["enter"]),
        onClick: I,
        onFocus: ee,
        onBlur: U
      }), {
        default: P(() => [ie(F.$slots, "default", {
          modelValue: v(d),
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
      ])), !v(i) && b.value && v(M) ? (w(), K(v(Ea), Ee({
        key: 0,
        type: "checkbox",
        checked: !!C.value,
        name: b.value,
        value: e.value,
        disabled: f.value,
        required: _.value
      }, v(L)), null, 16, [
        "checked",
        "name",
        "value",
        "disabled",
        "required"
      ])) : ne("v-if", !0)], 64);
    };
  }
}), Rd = Zy, Qy = /* @__PURE__ */ ve({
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
    const { forwardRef: t } = Te(), n = Yy();
    return (o, l) => (w(), K(v(qo), { present: e.forceMount || v(qa)(v(n).state.value) || v(n).state.value === !0 }, {
      default: P(() => [N(v(Pe), Ee({
        ref: v(t),
        "data-state": v(Td)(v(n).state.value),
        "data-disabled": v(n).disabled.value ? "" : void 0,
        style: { pointerEvents: "none" },
        "as-child": e.asChild,
        as: e.as
      }, o.$attrs), {
        default: P(() => [ie(o.$slots, "default")]),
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
}), Fd = Qy, eb = /* @__PURE__ */ ve({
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
    const t = e, { forwardRef: n, currentElement: o } = Te(), l = q(!1), r = 'img[alt]:not([alt=""]), [aria-label], [aria-labelledby], [title]', i = "a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]";
    function a() {
      var p;
      const s = o.value;
      if (!s || typeof s.matches != "function") {
        l.value = !1;
        return;
      }
      const c = ((p = s.textContent) == null ? void 0 : p.trim()) ?? "", u = s.matches(i) || !!s.querySelector(i), d = s.matches(r) || !!s.querySelector(r);
      l.value = !u && !d && (c === "" || c === "…" || c === "...");
    }
    return Ge(a), Jv(o, a, {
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
    }), (s, c) => (w(), K(v(Pe), Ee(t, {
      ref: v(n),
      "data-type": "ellipsis",
      "aria-hidden": l.value ? !0 : void 0
    }), {
      default: P(() => [ie(s.$slots, "default", {}, () => [c[0] || (c[0] = _e("…", -1))])]),
      _: 3
    }, 16, ["aria-hidden"]));
  }
}), tb = eb;
const [Vo, nb] = /* @__PURE__ */ nt("PaginationRoot");
var ob = /* @__PURE__ */ ve({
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
    const n = e, o = t, l = bn(), r = Fr(), i = A(() => n.as === "nav" && !n.asChild && !r["aria-labelledby"] ? l("paginationLabel") : void 0), { siblingCount: a, disabled: s, showEdges: c } = on(n);
    Te();
    let u;
    const d = /* @__PURE__ */ nn(n, "page", o, {
      defaultValue: n.defaultPage,
      passive: n.page === void 0,
      shouldEmit: (m) => m !== u
    }), p = A(() => Math.max(1, Math.ceil(n.total / (n.itemsPerPage || 1)))), f = A({
      get: () => n.clampPage ? li(d.value, 1, p.value) : d.value,
      set(m) {
        d.value = li(m, 1, p.value);
      }
    });
    return fe([
      () => n.clampPage,
      d,
      p
    ], ([m, h, y]) => {
      const b = li(h, 1, y);
      !m || h === b || (u = b, o("update:page", b), d.value = b, We(() => u = void 0));
    }, { immediate: !0 }), nb({
      page: f,
      onPageChange(m) {
        f.value = m;
      },
      pageCount: p,
      siblingCount: a,
      disabled: s,
      showEdges: c
    }), (m, h) => (w(), K(v(Pe), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": i.value
    }, {
      default: P(() => [ie(m.$slots, "default", {
        page: f.value,
        pageCount: p.value
      })]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "aria-label"
    ]));
  }
}), lb = ob, rb = /* @__PURE__ */ ve({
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
    const t = e, n = bn(), o = Vo();
    Te();
    const l = A(() => o.page.value === 1 || o.disabled.value);
    return (r, i) => (w(), K(v(Pe), Ee(t, {
      "aria-label": v(n)("paginationFirst"),
      type: e.as === "button" ? "button" : void 0,
      disabled: v(Nn)(l.value, t.as, t.asChild),
      onClick: i[0] || (i[0] = (a) => !l.value && v(o).onPageChange(1))
    }), {
      default: P(() => [ie(r.$slots, "default", {}, () => [i[1] || (i[1] = _e("First page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), ib = rb, ab = /* @__PURE__ */ ve({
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
    const t = e, n = bn(), o = Vo();
    Te();
    const l = A(() => o.page.value === o.pageCount.value || o.disabled.value);
    return (r, i) => (w(), K(v(Pe), Ee(t, {
      "aria-label": v(n)("paginationLast"),
      type: e.as === "button" ? "button" : void 0,
      disabled: v(Nn)(l.value, t.as, t.asChild),
      onClick: i[0] || (i[0] = (a) => !l.value && v(o).onPageChange(v(o).pageCount.value))
    }), {
      default: P(() => [ie(r.$slots, "default", {}, () => [i[1] || (i[1] = _e("Last page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), sb = ab;
function _n(e, t) {
  const n = t - e + 1;
  return Array.from({ length: n }, (o, l) => l + e);
}
function ub(e) {
  return e.map((t) => typeof t == "number" ? {
    type: "page",
    value: t
  } : { type: "ellipsis" });
}
const Fl = "ellipsis";
function cb(e, t, n, o) {
  const r = t, i = Math.max(e - n, 1), a = Math.min(e + n, r);
  if (o) {
    const c = Math.min(2 * n + 5, t) - 2, u = i > 3 && Math.abs(r - c - 1 + 1) > 2 && Math.abs(i - 1) > 2, d = a < r - 2 && Math.abs(r - c) > 2 && Math.abs(r - a) > 2;
    if (!u && d)
      return [
        ..._n(1, c),
        Fl,
        r
      ];
    if (u && !d) {
      const f = _n(r - c + 1, r);
      return [
        1,
        Fl,
        ...f
      ];
    }
    if (u && d) {
      const f = _n(i, a);
      return [
        1,
        Fl,
        ...f,
        Fl,
        r
      ];
    }
    return _n(1, r);
  } else {
    const s = n * 2 + 1;
    return t < s ? _n(1, r) : e <= n + 1 ? _n(1, s) : t - e <= n ? _n(t - s + 1, r) : _n(i, a);
  }
}
var db = /* @__PURE__ */ ve({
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
    Te();
    const n = Vo(), o = A(() => ub(cb(n.page.value, n.pageCount.value, n.siblingCount.value, n.showEdges.value)));
    return (l, r) => (w(), K(v(Pe), Ln(Bn(t)), {
      default: P(() => [ie(l.$slots, "default", { items: o.value })]),
      _: 3
    }, 16));
  }
}), fb = db, pb = /* @__PURE__ */ ve({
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
    const t = e, n = bn();
    Te();
    const o = Vo(), l = A(() => o.page.value === t.value), r = A(() => o.disabled.value);
    return (i, a) => (w(), K(v(Pe), Ee(t, {
      "data-type": "page",
      "aria-label": v(n)("paginationPage", { page: e.value }),
      "aria-current": l.value ? "page" : void 0,
      "data-selected": l.value ? "true" : void 0,
      disabled: v(Nn)(r.value, t.as, t.asChild),
      type: e.as === "button" ? "button" : void 0,
      onClick: a[0] || (a[0] = (s) => !r.value && v(o).onPageChange(e.value))
    }), {
      default: P(() => [ie(i.$slots, "default", {}, () => [_e(oe(e.value), 1)])]),
      _: 3
    }, 16, [
      "aria-label",
      "aria-current",
      "data-selected",
      "disabled",
      "type"
    ]));
  }
}), vb = pb, mb = /* @__PURE__ */ ve({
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
    const t = e, n = bn();
    Te();
    const o = Vo(), l = A(() => o.page.value >= o.pageCount.value || o.disabled.value);
    return (r, i) => (w(), K(v(Pe), Ee(t, {
      "aria-label": v(n)("paginationNext"),
      type: e.as === "button" ? "button" : void 0,
      disabled: v(Nn)(l.value, t.as, t.asChild),
      onClick: i[0] || (i[0] = (a) => !l.value && v(o).onPageChange(v(o).page.value + 1))
    }), {
      default: P(() => [ie(r.$slots, "default", {}, () => [i[1] || (i[1] = _e("Next page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), hb = mb, gb = /* @__PURE__ */ ve({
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
    const t = e, n = bn();
    Te();
    const o = Vo(), l = A(() => o.page.value <= 1 || o.disabled.value);
    return (r, i) => (w(), K(v(Pe), Ee(t, {
      "aria-label": v(n)("paginationPrev"),
      type: e.as === "button" ? "button" : void 0,
      disabled: v(Nn)(l.value, t.as, t.asChild),
      onClick: i[0] || (i[0] = (a) => !l.value && v(o).onPageChange(v(o).page.value - 1))
    }), {
      default: P(() => [ie(r.$slots, "default", {}, () => [i[1] || (i[1] = _e("Prev page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), yb = gb;
const hl = 100, [bb, wb] = /* @__PURE__ */ nt("ProgressRoot"), br = (e) => typeof e == "number";
function Cb(e, t) {
  return eo(e) || br(e) && !Number.isNaN(e) && e <= t && e >= 0 ? e : (console.error(`Invalid prop \`value\` of value \`${e}\` supplied to \`ProgressRoot\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${hl} if no \`max\` prop is set)
  - \`null\`  or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`), null);
}
function _b(e) {
  return br(e) && !Number.isNaN(e) && e > 0 ? e : (console.error(`Invalid prop \`max\` of value \`${e}\` supplied to \`ProgressRoot\`. Only numbers greater than 0 are valid max values. Defaulting to \`${hl}\`.`), hl);
}
var xb = /* @__PURE__ */ ve({
  __name: "ProgressRoot",
  props: {
    modelValue: {
      type: [Number, null],
      required: !1
    },
    max: {
      type: Number,
      required: !1,
      default: hl
    },
    getValueLabel: {
      type: Function,
      required: !1,
      default: (e, t) => br(e) ? `${Math.round(e / t * hl)}%` : void 0
    },
    getValueText: {
      type: Function,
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
  emits: ["update:modelValue", "update:max"],
  setup(e, { emit: t }) {
    const n = e, o = t;
    Te();
    const l = /* @__PURE__ */ nn(n, "modelValue", o), r = A(() => _b(n.max)), i = A(() => Cb(l.value, r.value));
    Vt(() => {
      r.value !== n.max && o("update:max", r.value);
    }), va(() => {
      i.value !== l.value && (l.value = i.value);
    });
    const a = A(() => eo(i.value) ? "indeterminate" : i.value === r.value ? "complete" : "loading");
    return wb({
      modelValue: i,
      max: r,
      progressState: a
    }), (s, c) => {
      var u;
      return w(), K(v(Pe), {
        "as-child": e.asChild,
        as: e.as,
        "aria-valuemax": r.value,
        "aria-valuemin": 0,
        "aria-valuenow": br(i.value) ? i.value : void 0,
        "aria-valuetext": (u = e.getValueText) == null ? void 0 : u.call(e, i.value, r.value),
        "aria-label": e.getValueLabel(i.value, r.value),
        role: "progressbar",
        "data-state": a.value,
        "data-value": i.value ?? void 0,
        "data-max": r.value
      }, {
        default: P(() => [ie(s.$slots, "default", { modelValue: i.value })]),
        _: 3
      }, 8, [
        "as-child",
        "as",
        "aria-valuemax",
        "aria-valuenow",
        "aria-valuetext",
        "aria-label",
        "data-state",
        "data-value",
        "data-max"
      ]);
    };
  }
}), Sb = xb, kb = /* @__PURE__ */ ve({
  __name: "ProgressIndicator",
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
    const t = e, n = bb();
    return Te(), (o, l) => {
      var r;
      return w(), K(v(Pe), Ee(t, {
        "data-state": v(n).progressState.value,
        "data-value": ((r = v(n).modelValue) == null ? void 0 : r.value) ?? void 0,
        "data-max": v(n).max.value
      }), {
        default: P(() => [ie(o.$slots, "default")]),
        _: 3
      }, 16, [
        "data-state",
        "data-value",
        "data-max"
      ]);
    };
  }
}), Eb = kb;
const [Ob, Ab] = /* @__PURE__ */ nt("SwitchRoot");
var Pb = /* @__PURE__ */ ve({
  inheritAttrs: !1,
  __name: "SwitchRoot",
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
    id: {
      type: String,
      required: !1
    },
    value: {
      type: String,
      required: !1,
      default: "on"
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
    const n = e, o = t, { disabled: l } = on(n), r = Id(n, o, n.defaultValue ?? n.falseValue), i = A(() => r.value === n.trueValue);
    function a() {
      l.value || (r.value = i.value ? n.falseValue : n.trueValue);
    }
    const { forwardRef: s, currentElement: c } = Te(), u = _a(c), d = Uc(), p = A(() => {
      var m;
      return n.id && c.value ? (m = document.querySelector(`[for="${n.id}"]`)) == null ? void 0 : m.innerText : void 0;
    }), f = Ab({
      checked: i,
      toggleCheck: a,
      disabled: l
    });
    return Fo("switch", f, n, c), (m, h) => (w(), $(pe, null, [N(v(Pe), Ee({
      id: e.id,
      ref: v(s),
      role: "switch",
      type: e.as === "button" ? "button" : void 0,
      value: e.value,
      "aria-label": m.$attrs["aria-label"] || p.value,
      "aria-checked": i.value,
      "aria-required": e.required,
      "data-state": i.value ? "checked" : "unchecked",
      "data-disabled": v(l) ? "" : void 0,
      "as-child": e.asChild,
      as: e.as,
      disabled: v(Nn)(v(l), n.as, n.asChild)
    }, {
      ...v(d),
      ...m.$attrs
    }, {
      onClick: a,
      onKeydown: yt(Ze(a, ["prevent"]), ["enter"])
    }), {
      default: P(() => [ie(m.$slots, "default", {
        modelValue: v(r),
        checked: i.value
      })]),
      _: 3
    }, 16, [
      "id",
      "type",
      "value",
      "aria-label",
      "aria-checked",
      "aria-required",
      "data-state",
      "data-disabled",
      "as-child",
      "as",
      "disabled",
      "onKeydown"
    ]), v(u) && e.name ? (w(), K(v(Ea), Ee({
      key: 0,
      type: "checkbox",
      name: e.name,
      disabled: v(l),
      required: e.required,
      value: e.value,
      checked: i.value
    }, v(d)), null, 16, [
      "name",
      "disabled",
      "required",
      "value",
      "checked"
    ])) : ne("v-if", !0)], 64));
  }
}), Tb = Pb, $b = /* @__PURE__ */ ve({
  __name: "SwitchThumb",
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
      default: "span"
    }
  },
  setup(e) {
    const t = Ob();
    return Te(), (n, o) => (w(), K(v(Pe), {
      "data-state": v(t).checked.value ? "checked" : "unchecked",
      "data-disabled": v(t).disabled.value ? "" : void 0,
      "as-child": e.asChild,
      as: e.as
    }, {
      default: P(() => [ie(n.$slots, "default")]),
      _: 3
    }, 8, [
      "data-state",
      "data-disabled",
      "as-child",
      "as"
    ]));
  }
}), Ib = $b;
const Rb = Symbol("ToastManagerSubscribe");
let pi = 0;
function Fb() {
  return pi = (pi + 1) % Number.MAX_SAFE_INTEGER, `reka-toast-${pi}`;
}
function Zs(e, t) {
  const n = typeof e == "function" ? e(t) : e;
  return typeof n == "string" ? { description: n } : n;
}
function qb(e, t, n, o) {
  const l = typeof t.loading == "string" ? { description: t.loading } : t.loading, r = Symbol(), i = n({
    ...l,
    status: "loading"
  }, r);
  return e.then((a) => (o(i, {
    ...Zs(t.success, a),
    status: "success"
  }, r), a), (a) => {
    throw o(i, {
      ...Zs(t.error, a),
      status: "error"
    }, r), a;
  });
}
var Mb = /* @__PURE__ */ ve({
  __name: "ToastAnnounceExclude",
  props: {
    altText: {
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
    return (t, n) => (w(), K(v(Pe), {
      as: e.as,
      "as-child": e.asChild,
      "data-reka-toast-announce-exclude": "",
      "data-reka-toast-announce-alt": e.altText || void 0
    }, {
      default: P(() => [ie(t.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-reka-toast-announce-alt"
    ]));
  }
}), Db = Mb;
function Lb() {
  const e = ct([]), t = /* @__PURE__ */ Vn(/* @__PURE__ */ new Map()), n = /* @__PURE__ */ new Map();
  function o(c) {
    return e.value.find((u) => u.id === c);
  }
  function l(c, u) {
    e.value = e.value.map((d) => d.id === c ? u : d);
  }
  function r(c) {
    var d;
    const u = o(c);
    !u || u.open || (n.delete(c), e.value = e.value.filter((p) => p.id !== c), t.delete(c), (d = u.onRemove) == null || d.call(u));
  }
  function i(c, u) {
    const d = c.id ?? Fb(), p = o(d);
    if (u ? n.set(d, u) : p != null && p.open || n.delete(d), p != null && p.open) {
      const { id: m, ...h } = c;
      return l(d, {
        ...p,
        ...h,
        updateKey: p.updateKey + 1
      }), t.set(d, (t.get(d) ?? 0) + 1), d;
    }
    const f = p ? e.value.filter((m) => m.id !== d) : e.value;
    return e.value = [{
      ...c,
      id: d,
      open: !0,
      updateKey: 0
    }, ...f], d;
  }
  function a(c) {
    const u = e.value.filter((d) => d.open && (c === void 0 || d.id === c));
    u.length && (e.value = e.value.map((d) => u.includes(d) ? {
      ...d,
      open: !1
    } : d), u.forEach((d) => {
      var p;
      return (p = d.onClose) == null ? void 0 : p.call(d);
    }));
  }
  function s(c, u, d) {
    if (d) {
      if (n.get(c) !== d) return;
      n.delete(c);
    }
    const p = o(c);
    if (!(p != null && p.open)) return;
    const f = typeof u == "function" ? u(p) : u, m = o(c);
    m != null && m.open && l(c, {
      ...m,
      ...f,
      id: c,
      open: !0,
      updateKey: m.updateKey + 1
    });
  }
  return {
    onManagerEvent(c) {
      c.action === "add" ? i(c.options, c.promiseKey) : c.action === "close" ? a(c.id) : s(c.id, c.updates, c.promiseKey);
    },
    toasts: e,
    add: i,
    close: a,
    update: s,
    promise: (c, u) => qb(c, u, i, s),
    remove: r,
    getRestartKey: (c) => t.get(c) ?? 0
  };
}
const [_l, Vb] = /* @__PURE__ */ nt("ToastProvider");
var Bb = /* @__PURE__ */ ve({
  inheritAttrs: !1,
  __name: "ToastProvider",
  props: {
    label: {
      type: String,
      required: !1
    },
    duration: {
      type: Number,
      required: !1,
      default: 5e3
    },
    disableSwipe: {
      type: Boolean,
      required: !1
    },
    swipeDirection: {
      type: String,
      required: !1,
      default: "right"
    },
    swipeThreshold: {
      type: Number,
      required: !1,
      default: 50
    },
    disableHoverPause: {
      type: Boolean,
      required: !1
    },
    disableWindowBlurPause: {
      type: Boolean,
      required: !1
    },
    limit: {
      type: Number,
      required: !1
    },
    toastManager: {
      type: Object,
      required: !1
    }
  },
  setup(e) {
    const t = e, n = bn(), o = A(() => t.label ?? n("toastLabel")), { duration: l, disableSwipe: r, swipeDirection: i, swipeThreshold: a, disableHoverPause: s, disableWindowBlurPause: c } = on(t);
    Mo({ isProvider: !0 });
    const u = q(), d = q(0), p = q(!1), f = q(!1), m = Lb();
    Ge(() => {
      fe(() => t.toastManager, (C, I, M) => {
        if (!C) return;
        const L = C[Rb](m.onManagerEvent);
        M(L);
      }, { immediate: !0 });
    });
    const h = qu([]);
    let y = 0;
    const b = A(() => {
      const C = [...h].sort((j, x) => x.seq - j.seq), I = /* @__PURE__ */ new Map();
      let M = 0, L = 0;
      return C.forEach((j, x) => {
        const D = !j.open;
        I.set(j, {
          index: D ? x : M,
          offsetY: L,
          limited: !D && t.limit !== void 0 && M >= t.limit
        }), D || (L += j.height, M++);
      }), {
        ordered: C,
        states: I
      };
    }), _ = q(!1), g = q(!1);
    if (t.label && typeof t.label == "string" && !t.label.trim()) {
      const C = "Invalid prop `label` supplied to `ToastProvider`. Expected non-empty `string`.";
      throw new Error(C);
    }
    return Vb({
      label: o,
      duration: l,
      disableSwipe: r,
      swipeDirection: i,
      swipeThreshold: a,
      disableHoverPause: s,
      disableWindowBlurPause: c,
      toastCount: d,
      viewport: u,
      onViewportChange(C) {
        u.value = C;
      },
      onToastAdd() {
        d.value++;
      },
      onToastRemove() {
        d.value--;
      },
      isFocusedToastEscapeKeyDownRef: p,
      isClosePausedRef: f,
      toastStore: m,
      hovering: _,
      focused: g,
      expanded: A(() => _.value || g.value),
      frontmostHeight: A(() => {
        var C;
        return ((C = b.value.ordered.find((I) => I.open)) == null ? void 0 : C.height) || void 0;
      }),
      closingCount: A(() => h.filter((C) => !C.open).length),
      registerToast(C) {
        return C.seq = ++y, h.push(C), () => {
          const I = h.indexOf(C);
          I !== -1 && h.splice(I, 1);
        };
      },
      reopenToast(C) {
        C.seq = ++y;
      },
      getToastStack(C) {
        return b.value.states.get(C) ?? {
          index: 0,
          offsetY: 0,
          limited: !1
        };
      }
    }), (C, I) => ie(C.$slots, "default");
  }
}), Nb = Bb, jb = /* @__PURE__ */ ve({
  __name: "ToastAnnounce",
  setup(e) {
    const t = _l(), n = Gv(1e3), o = q(!1);
    let l = 0, r = 0;
    return at && (l = requestAnimationFrame(() => {
      r = requestAnimationFrame(() => {
        o.value = !0;
      });
    }), $o(() => {
      cancelAnimationFrame(l), cancelAnimationFrame(r);
    })), (i, a) => v(n) || o.value ? (w(), K(v(ka), { key: 0 }, {
      default: P(() => [_e(oe(v(t).label.value) + " ", 1), ie(i.$slots, "default")]),
      _: 3
    })) : ne("v-if", !0);
  }
}), Ub = jb;
const [Hb, RC] = /* @__PURE__ */ nt("ToastPositioner"), Kb = "toast.swipeStart", zb = "toast.swipeMove", Wb = "toast.swipeCancel", Gb = "toast.swipeEnd", Wi = "toast.viewportPause", Gi = "toast.viewportResume";
function ql(e, t, n) {
  const o = n.originalEvent.currentTarget, l = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && o.addEventListener(e, t, { once: !0 }), o.dispatchEvent(l);
}
function Qs(e, t, n = 0) {
  const o = Math.abs(e.x), l = Math.abs(e.y), r = o > l;
  return t === "left" || t === "right" ? r && o > n : !r && l > n;
}
function qd(e) {
  const t = [];
  return Array.from(e.childNodes).forEach((o) => {
    if (o.nodeType === o.TEXT_NODE && o.textContent && t.push(o.textContent), Mv(o)) {
      const l = o.ariaHidden || o.hidden || o.style.display === "none", r = o.dataset.rekaToastAnnounceExclude === "";
      if (!l) if (r) {
        const i = o.dataset.rekaToastAnnounceAlt;
        i && t.push(i);
      } else t.push(...qd(o));
    }
  }), t;
}
const [Md, Yb] = /* @__PURE__ */ nt("ToastRoot");
var Jb = /* @__PURE__ */ ve({
  inheritAttrs: !1,
  __name: "ToastRootImpl",
  props: {
    type: {
      type: String,
      required: !1
    },
    open: {
      type: Boolean,
      required: !1,
      default: !1
    },
    duration: {
      type: Number,
      required: !1
    },
    toast: {
      type: Object,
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
      default: "li"
    }
  },
  emits: [
    "close",
    "escapeKeyDown",
    "pause",
    "resume",
    "swipeStart",
    "swipeMove",
    "swipeCancel",
    "swipeEnd"
  ],
  setup(e, { emit: t }) {
    const n = e, o = t, { forwardRef: l, currentElement: r } = Te(), { CollectionItem: i } = Mo(), a = _l(), s = q(null), c = q(null), u = A(() => typeof n.duration == "number" ? n.duration : a.duration.value), d = q(0), p = q(u.value), f = q(0), m = q(u.value), h = Zv(() => {
      const x = Date.now() - d.value;
      m.value = Math.max(p.value - x, 0);
    }, { fpsLimit: 60 });
    function y(x) {
      x <= 0 || x === Number.POSITIVE_INFINITY || at && (window.clearTimeout(f.value), d.value = Date.now(), f.value = window.setTimeout(b, x));
    }
    function b(x) {
      var U, re;
      const D = !(x != null && x.pointerType);
      ((U = r.value) == null ? void 0 : U.contains(Je())) && D && ((re = a.viewport.value) == null || re.focus()), o("close");
    }
    const _ = Hb(null), g = ct(null);
    fe([r, () => {
      var x;
      return (x = n.toast) == null ? void 0 : x.updateKey;
    }], ([x]) => {
      g.value = x ? qd(x) : null;
    }, {
      flush: "post",
      immediate: !0
    });
    const C = /* @__PURE__ */ Vn({
      seq: 0,
      height: 0,
      open: n.open
    }), I = A(() => a.getToastStack(C));
    function M() {
      const x = r.value;
      if (!x) return;
      const D = x.style.height;
      x.style.height = "auto", C.height = x.offsetHeight, x.style.height = D;
    }
    if (em(r, M), fe(() => {
      var x;
      return (x = n.toast) == null ? void 0 : x.updateKey;
    }, M, { flush: "post" }), fe(() => n.open, (x, D) => {
      C.open = x, x && !D && a.reopenToast(C);
    }), n.type && !["foreground", "background"].includes(n.type)) {
      const x = "Invalid prop `type` supplied to `Toast`. Expected `foreground | background`.";
      throw new Error(x);
    }
    Vt((x) => {
      const D = a.viewport.value;
      if (D) {
        const ee = () => {
          n.open && y(p.value), h.resume(), o("resume");
        }, U = () => {
          const re = Date.now() - d.value;
          p.value = p.value - re, window.clearTimeout(f.value), h.pause(), o("pause");
        };
        D.addEventListener(Wi, U), D.addEventListener(Gi, ee), x(() => {
          D.removeEventListener(Wi, U), D.removeEventListener(Gi, ee);
        });
      }
    });
    const L = A(() => n.toast ? a.toastStore.getRestartKey(n.toast.id) : 0);
    fe([
      () => n.open,
      u,
      L
    ], () => {
      at && window.clearTimeout(f.value), p.value = u.value, n.open && !a.isClosePausedRef.value && y(u.value);
    }, { immediate: !0 }), Mc("Escape", (x) => {
      var ee, U, re;
      const D = (U = (ee = x.target) == null ? void 0 : ee.closest) == null ? void 0 : U.call(ee, "[data-dismissable-layer]");
      D && ((re = r.value) != null && re.contains(D)) || (x.stopPropagation(), o("escapeKeyDown", x), x.defaultPrevented || (x.preventDefault(), a.isFocusedToastEscapeKeyDownRef.value = !0, b()));
    }, { target: r });
    let j;
    return Ge(() => {
      a.onToastAdd(), j = a.registerToast(C), M();
    }), At(() => {
      window.clearTimeout(f.value), a.onToastRemove(), j == null || j();
    }), Yb({
      onClose: b,
      toast: Vu(n, "toast")
    }), (x, D) => {
      var ee;
      return w(), $(pe, null, [g.value ? (w(), K(Ub, {
        key: ((ee = e.toast) == null ? void 0 : ee.updateKey) ?? 0,
        role: "alert",
        "aria-live": e.type === "foreground" ? "assertive" : "polite"
      }, {
        default: P(() => [(w(!0), $(pe, null, Ve(g.value, (U, re) => (w(), $(pe, { key: re }, [_e(oe(U), 1)], 64))), 128))]),
        _: 1
      }, 8, ["aria-live"])) : ne("v-if", !0), v(a).viewport.value || v(_) ? (w(), K(sa, {
        key: 1,
        to: v(a).viewport.value ?? "body",
        disabled: !!v(_)
      }, [N(v(i), null, {
        default: P(() => {
          var U;
          return [N(v(Pe), Ee({
            ref: v(l),
            tabindex: "0"
          }, x.$attrs, {
            as: e.as,
            "as-child": e.asChild,
            "data-state": e.open ? "open" : "closed",
            "data-swipe-direction": v(a).swipeDirection.value,
            "data-status": (U = e.toast) == null ? void 0 : U.status,
            "data-expanded": v(a).expanded.value ? "" : void 0,
            "data-limited": I.value.limited ? "" : void 0,
            inert: I.value.limited || void 0,
            style: {
              ...v(a).disableSwipe.value ? void 0 : {
                userSelect: "none",
                touchAction: "none"
              },
              "--reka-toast-index": I.value.index,
              "--reka-toast-offset-y": `${I.value.offsetY}px`,
              "--reka-toast-height": C.height ? `${C.height}px` : void 0
            },
            onPointerdown: D[0] || (D[0] = Ze((re) => {
              v(a).disableSwipe.value || (s.value = {
                x: re.clientX,
                y: re.clientY
              });
            }, ["left"])),
            onPointermove: D[1] || (D[1] = (re) => {
              if (v(a).disableSwipe.value || !s.value) return;
              const V = re.clientX - s.value.x, T = re.clientY - s.value.y, E = !!c.value, F = ["left", "right"].includes(v(a).swipeDirection.value), R = ["left", "up"].includes(v(a).swipeDirection.value) ? Math.min : Math.max, J = F ? R(0, V) : 0, G = F ? 0 : R(0, T), he = re.pointerType === "touch" ? 10 : 2, xe = {
                x: J,
                y: G
              }, Be = {
                originalEvent: re,
                delta: xe
              };
              E ? (c.value = xe, v(ql)(v(zb), (qe) => o("swipeMove", qe), Be)) : v(Qs)(xe, v(a).swipeDirection.value, he) ? (c.value = xe, v(ql)(v(Kb), (qe) => o("swipeStart", qe), Be), re.target.setPointerCapture(re.pointerId)) : (Math.abs(V) > he || Math.abs(T) > he) && (s.value = null);
            }),
            onPointerup: D[2] || (D[2] = (re) => {
              if (v(a).disableSwipe.value) return;
              const V = c.value, T = re.target;
              if (T.hasPointerCapture(re.pointerId) && T.releasePointerCapture(re.pointerId), c.value = null, s.value = null, V) {
                const E = re.currentTarget, F = {
                  originalEvent: re,
                  delta: V
                };
                v(Qs)(V, v(a).swipeDirection.value, v(a).swipeThreshold.value) ? v(ql)(v(Gb), (R) => o("swipeEnd", R), F) : v(ql)(v(Wb), (R) => o("swipeCancel", R), F), E == null || E.addEventListener("click", (R) => R.preventDefault(), { once: !0 });
              }
            })
          }), {
            default: P(() => [ie(x.$slots, "default", {
              remaining: m.value,
              duration: u.value
            })]),
            _: 3
          }, 16, [
            "as",
            "as-child",
            "data-state",
            "data-swipe-direction",
            "data-status",
            "data-expanded",
            "data-limited",
            "inert",
            "style"
          ])];
        }),
        _: 3
      })], 8, ["to", "disabled"])) : ne("v-if", !0)], 64);
    };
  }
}), Xb = Jb, Zb = /* @__PURE__ */ ve({
  __name: "ToastClose",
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
    const t = e, n = Md(), { forwardRef: o } = Te();
    return (l, r) => (w(), K(Db, { "as-child": "" }, {
      default: P(() => [N(v(Pe), Ee(t, {
        ref: v(o),
        type: e.as === "button" ? "button" : void 0,
        onClick: v(n).onClose
      }), {
        default: P(() => [ie(l.$slots, "default")]),
        _: 3
      }, 16, ["type", "onClick"])]),
      _: 3
    }));
  }
}), Qb = Zb, e0 = /* @__PURE__ */ ve({
  __name: "ToastDescription",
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
    Te();
    const n = Md(null);
    return (o, l) => {
      var r;
      return o.$slots.default || !((r = v(n)) != null && r.toast.value) || v(n).toast.value.description ? (w(), K(v(Pe), Ln(Ee({ key: 0 }, t)), {
        default: P(() => [ie(o.$slots, "default", {}, () => {
          var i, a;
          return [_e(oe((a = (i = v(n)) == null ? void 0 : i.toast.value) == null ? void 0 : a.description), 1)];
        })]),
        _: 3
      }, 16)) : ne("v-if", !0);
    };
  }
}), t0 = e0, n0 = /* @__PURE__ */ ve({
  __name: "ToastRoot",
  props: {
    defaultOpen: {
      type: Boolean,
      required: !1,
      default: !0
    },
    forceMount: {
      type: Boolean,
      required: !1
    },
    type: {
      type: String,
      required: !1,
      default: "foreground"
    },
    open: {
      type: Boolean,
      required: !1,
      default: void 0
    },
    duration: {
      type: Number,
      required: !1
    },
    toast: {
      type: Object,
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
      default: "li"
    }
  },
  emits: [
    "escapeKeyDown",
    "pause",
    "resume",
    "swipeStart",
    "swipeMove",
    "swipeCancel",
    "swipeEnd",
    "update:open"
  ],
  setup(e, { emit: t }) {
    const n = e, o = t, { forwardRef: l } = Te(), r = /* @__PURE__ */ nn(n, "open", o, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), i = _l(), a = A(() => n.toast ? n.toast.open : r.value), s = A(() => {
      var p;
      return ((p = n.toast) == null ? void 0 : p.type) ?? n.type;
    }), c = A(() => {
      var p, f;
      return ((p = n.toast) == null ? void 0 : p.status) === "loading" ? Number.POSITIVE_INFINITY : ((f = n.toast) == null ? void 0 : f.duration) ?? n.duration;
    });
    function u() {
      n.toast ? (i.toastStore.close(n.toast.id), o("update:open", !1)) : r.value = !1;
    }
    const d = q(!1);
    return fe([() => n.toast, d], ([p, f]) => {
      p && !p.open && !f && i.toastStore.remove(p.id);
    }, { immediate: !0 }), (p, f) => (w(), K(v(qo), { present: e.forceMount || a.value }, {
      default: P(() => [N(Xb, Ee({
        ref: v(l),
        open: a.value,
        type: s.value,
        as: e.as,
        "as-child": e.asChild,
        duration: c.value,
        toast: e.toast
      }, p.$attrs, {
        onVnodeMounted: f[0] || (f[0] = (m) => d.value = !0),
        onVnodeUnmounted: f[1] || (f[1] = (m) => d.value = !1),
        onClose: u,
        onPause: f[2] || (f[2] = (m) => o("pause")),
        onResume: f[3] || (f[3] = (m) => o("resume")),
        onEscapeKeyDown: f[4] || (f[4] = (m) => o("escapeKeyDown", m)),
        onSwipeStart: f[5] || (f[5] = (m) => {
          o("swipeStart", m), m.defaultPrevented || m.currentTarget.setAttribute("data-swipe", "start");
        }),
        onSwipeMove: f[6] || (f[6] = (m) => {
          if (o("swipeMove", m), !m.defaultPrevented) {
            const { x: h, y } = m.detail.delta, b = m.currentTarget;
            b.setAttribute("data-swipe", "move"), b.style.setProperty("--reka-toast-swipe-move-x", `${h}px`), b.style.setProperty("--reka-toast-swipe-move-y", `${y}px`);
          }
        }),
        onSwipeCancel: f[7] || (f[7] = (m) => {
          if (o("swipeCancel", m), !m.defaultPrevented) {
            const h = m.currentTarget;
            h.setAttribute("data-swipe", "cancel"), h.style.removeProperty("--reka-toast-swipe-move-x"), h.style.removeProperty("--reka-toast-swipe-move-y"), h.style.removeProperty("--reka-toast-swipe-end-x"), h.style.removeProperty("--reka-toast-swipe-end-y");
          }
        }),
        onSwipeEnd: f[8] || (f[8] = (m) => {
          if (o("swipeEnd", m), !m.defaultPrevented) {
            const { x: h, y } = m.detail.delta, b = m.currentTarget;
            b.setAttribute("data-swipe", "end"), b.style.removeProperty("--reka-toast-swipe-move-x"), b.style.removeProperty("--reka-toast-swipe-move-y"), b.style.setProperty("--reka-toast-swipe-end-x", `${h}px`), b.style.setProperty("--reka-toast-swipe-end-y", `${y}px`), u();
          }
        })
      }), {
        default: P(({ remaining: m, duration: h }) => [ie(p.$slots, "default", {
          remaining: m,
          duration: h,
          open: a.value
        })]),
        _: 3
      }, 16, [
        "open",
        "type",
        "as",
        "as-child",
        "duration",
        "toast"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), o0 = n0, l0 = /* @__PURE__ */ ve({
  __name: "FocusProxy",
  emits: ["focusFromOutsideViewport"],
  setup(e, { emit: t }) {
    const n = t, o = _l();
    return (l, r) => (w(), K(v(ka), {
      tabindex: "0",
      style: { position: "fixed" },
      onFocus: r[0] || (r[0] = (i) => {
        var c;
        const a = i.relatedTarget;
        !((c = v(o).viewport.value) != null && c.contains(a)) && n("focusFromOutsideViewport");
      })
    }, {
      default: P(() => [ie(l.$slots, "default")]),
      _: 3
    }));
  }
}), eu = l0, r0 = /* @__PURE__ */ ve({
  inheritAttrs: !1,
  __name: "ToastViewport",
  props: {
    hotkey: {
      type: Array,
      required: !1,
      default: () => ["F8"]
    },
    label: {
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
      required: !1,
      default: "ol"
    }
  },
  setup(e) {
    const t = e, n = bn(), { hotkey: o, label: l } = on(t), { forwardRef: r, currentElement: i } = Te(), { CollectionSlot: a, getItems: s } = Mo(), c = _l(), u = A(() => c.toastCount.value > 0), d = q(), p = q(), f = q(!1);
    let m = !1;
    const h = /Key/g, y = /Digit/g, b = A(() => o.value.join("+").replace(h, "").replace(y, "")), _ = q();
    let g = null;
    const C = ct();
    let I;
    function M(T) {
      g = T, r(T);
    }
    const L = [
      "altKey",
      "ctrlKey",
      "metaKey",
      "shiftKey"
    ];
    function j(T, E) {
      return L.includes(E) ? T[E] : T.code === E || T.key === E;
    }
    no("keydown", (T) => {
      var F;
      o.value.length !== 0 && o.value.every((R) => j(T, R)) && ((F = C.value) == null || F.focus());
    }), Ge(() => {
      c.onViewportChange(i.value), C.value = i.value, I = new MutationObserver(() => {
        const T = xa(g);
        T instanceof HTMLElement ? C.value = T : C.value && (c.focused.value = !1, x.value = !0, U() || ee(C.value));
      }), I.observe(Lt(_), { childList: !0 });
    }), Tt(() => I == null ? void 0 : I.disconnect());
    const x = q(!1);
    fe(C, (T) => {
      const E = c.viewport.value;
      if (!(!T || T === E)) {
        if (!E) {
          c.onViewportChange(T);
          return;
        }
        U() || ee(E), c.focused.value = T.contains(Je()), x.value = !0, c.onViewportChange(T);
      }
    }, { flush: "post" }), fe([x, c.closingCount], ([T, E]) => {
      T && E === 0 && (c.hovering.value = !1, x.value = !1);
    }), fe(u, (T) => {
      T || (c.hovering.value = !1, c.focused.value = !1, x.value = !1);
    });
    function D(T) {
      c.isClosePausedRef.value || (T == null || T.dispatchEvent(new CustomEvent(Wi)), c.isClosePausedRef.value = !0);
    }
    function ee(T) {
      c.isClosePausedRef.value && (T == null || T.dispatchEvent(new CustomEvent(Gi)), c.isClosePausedRef.value = !1);
    }
    function U() {
      return !c.disableWindowBlurPause.value && !document.hasFocus();
    }
    no("focus", () => {
      f.value = !1;
      const T = C.value;
      u.value && T && (c.focused.value = T.contains(Je())), re() || ee(T);
    });
    function re() {
      const { focused: T, hovering: E, disableHoverPause: F, disableWindowBlurPause: R } = c;
      return T.value || m || !F.value && E.value && !x.value || !R.value && f.value;
    }
    fe([c.disableHoverPause, c.disableWindowBlurPause], () => {
      u.value && (re() ? D(C.value) : ee(C.value));
    }), Vt((T) => {
      const E = C.value;
      if (u.value && E) {
        const F = () => D(E), R = () => {
          c.disableHoverPause.value || D(E);
        }, J = () => {
          f.value = !0, c.disableWindowBlurPause.value || D(E);
        }, G = () => ee(E), he = () => {
          c.disableHoverPause.value && (m = !0, D(E));
        }, xe = () => {
          m && (m = !1, re() || G());
        }, Be = (me) => {
          const Ie = !E.contains(me.relatedTarget), Ke = c.disableWindowBlurPause.value && E.contains(Je());
          Ie && !Ke && (c.focused.value = !1, re() || G());
        }, qe = () => {
          x.value = !0;
          const me = E.contains(Je()), Ie = !c.disableWindowBlurPause.value && f.value;
          !me && !m && !Ie && G();
        }, $e = () => {
          x.value = !1, c.hovering.value = !0;
        }, Ne = () => {
          c.focused.value = !0;
        }, Se = (me) => {
          var je, S, k;
          const Ie = me.altKey || me.ctrlKey || me.metaKey;
          if (me.key === "Tab" && !Ie) {
            const B = Je(), Q = me.shiftKey;
            if (me.target === E && Q) {
              (je = d.value) == null || je.focus();
              return;
            }
            const ce = V({ tabbingDirection: Q ? "backwards" : "forwards" });
            Yl(od(ce, B)) ? me.preventDefault() : Q ? (S = d.value) == null || S.focus() : (k = p.value) == null || k.focus();
          }
        };
        E.addEventListener("focusin", F), E.addEventListener("focusin", Ne), E.addEventListener("focusout", Be), E.addEventListener("pointermove", R), E.addEventListener("pointermove", $e), E.addEventListener("pointerleave", qe), E.addEventListener("keydown", Se), E.addEventListener("pointerdown", he), window.addEventListener("pointerup", xe), window.addEventListener("pointercancel", xe), window.addEventListener("blur", J), T(() => {
          E.removeEventListener("focusin", F), E.removeEventListener("focusin", Ne), E.removeEventListener("focusout", Be), E.removeEventListener("pointermove", R), E.removeEventListener("pointermove", $e), E.removeEventListener("pointerleave", qe), E.removeEventListener("keydown", Se), E.removeEventListener("pointerdown", he), window.removeEventListener("pointerup", xe), window.removeEventListener("pointercancel", xe), window.removeEventListener("blur", J), m = !1, U() || ee(E);
        });
      }
    });
    function V({ tabbingDirection: T }) {
      const F = s().map((R) => R.ref).map((R) => {
        const J = [R, ...fr(R)];
        return T === "forwards" ? J : J.reverse();
      });
      return (T === "forwards" ? F.reverse() : F).flat();
    }
    return (T, E) => (w(), K(v(lh), {
      ref_key: "branchRef",
      ref: _,
      role: "region",
      "aria-label": v(l) === void 0 ? v(n)("toastViewportLabel", { hotkey: b.value }) : typeof v(l) == "string" ? v(l).replace("{hotkey}", b.value) : v(l)(b.value),
      tabindex: "-1",
      style: Kt({ pointerEvents: u.value ? void 0 : "none" })
    }, {
      default: P(() => [
        u.value ? (w(), K(eu, {
          key: 0,
          ref: (F) => {
            F && (d.value = v(Lt)(F));
          },
          onFocusFromOutsideViewport: E[0] || (E[0] = () => {
            const F = V({ tabbingDirection: "forwards" });
            v(Yl)(F);
          })
        }, null, 512)) : ne("v-if", !0),
        N(v(a), null, {
          default: P(() => [N(v(Pe), Ee({
            ref: M,
            tabindex: "-1",
            as: e.as,
            "as-child": e.asChild,
            "data-expanded": v(c).expanded.value ? "" : void 0,
            style: { "--reka-toast-frontmost-height": v(c).frontmostHeight.value ? `${v(c).frontmostHeight.value}px` : void 0 }
          }, T.$attrs), {
            default: P(() => [ie(T.$slots, "default")]),
            _: 3
          }, 16, [
            "as",
            "as-child",
            "data-expanded",
            "style"
          ])]),
          _: 3
        }),
        u.value ? (w(), K(eu, {
          key: 1,
          ref: (F) => {
            F && (p.value = v(Lt)(F));
          },
          onFocusFromOutsideViewport: E[1] || (E[1] = () => {
            const F = V({ tabbingDirection: "backwards" });
            v(Yl)(F);
          })
        }, null, 512)) : ne("v-if", !0)
      ]),
      _: 3
    }, 8, ["aria-label", "style"]));
  }
}), i0 = r0;
const tu = Object.freeze({ tone: "success", duration: 0 }), a0 = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: tu.tone }, duration: { type: Number, default: tu.duration } },
  emits: ["dismiss"],
  setup(e) {
    return (t, n) => (w(), $(pe, null, [
      N(v(o0), {
        duration: e.duration || 1 / 0,
        class: "lab-toast",
        "data-tone": e.tone,
        "onUpdate:open": n[0] || (n[0] = (o) => !o && t.$emit("dismiss"))
      }, {
        default: P(() => [
          N(v(t0), null, {
            default: P(() => [
              _e(oe(e.message), 1)
            ]),
            _: 1
          }),
          N(v(Qb), { "aria-label": "بستن" }, {
            default: P(() => [...n[1] || (n[1] = [
              _e("×", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["duration", "data-tone"]),
      N(v(i0), { class: "lab-toasts" })
    ], 64));
  }
}, vi = { fa: { requestError: "درخواست انجام نشد. دوباره تلاش کنید.", logout: "خروج انجام نشد. دوباره تلاش کنید.", login: "ایمیل یا رمز عبور درست نیست.", signup: "ایجاد حساب کاربری ممکن نشد. اطلاعات فرم را بررسی کنید.", rate: "کمی صبر کنید و دوباره تلاش کنید.", connection: "ارتباط با سرور برقرار نشد. دوباره تلاش کنید." } }, nu = document.documentElement.lang, Yi = vi[nu] ?? vi[nu.split("-")[0]] ?? vi.fa, Dd = Symbol("panel-feedback");
function Ld() {
  return dn(Dd);
}
class Yo extends Error {
}
async function Vd(e) {
  var o;
  if (!((o = e.headers.get("content-type")) != null && o.startsWith("application/problem+json")))
    return "";
  const t = await e.json().catch(() => null);
  if (!(t != null && t.errorCode) || t.status !== e.status) return "";
  const n = document.documentElement.lang === "fa" ? t.messageFa || (e.headers.get("content-language") === "fa" ? t.detail : "") : t.detail;
  return typeof n == "string" ? n : "";
}
async function Ml(e) {
  if (!e.ok)
    throw new Yo(await Vd(e) || Yi.requestError);
}
const s0 = {
  class: "panel-feedback",
  dir: "rtl"
}, u0 = {
  __name: "PanelFeedback",
  setup(e) {
    const t = q([]);
    let n = 0;
    return bl(Dd, (o) => {
      !o || t.value.some((l) => l.message === o) || t.value.push({ message: o, id: ++n });
    }), (o, l) => (w(), K(v(Nb), { label: "پیام" }, {
      default: P(() => [
        ie(o.$slots, "default"),
        (w(), K(sa, { to: "body" }, [
          H("div", s0, [
            t.value.length ? (w(), K(a0, {
              key: t.value[0].id,
              message: t.value[0].message,
              tone: "danger",
              duration: 5500,
              onDismiss: l[0] || (l[0] = (r) => t.value.shift())
            }, null, 8, ["message"])) : ne("", !0)
          ])
        ]))
      ]),
      _: 3
    }));
  }
}, mi = { fa: { loadError: "دریافت فهرست کاربران ممکن نشد. دوباره تلاش کنید.", pending: "در انتظار تأیید", active: "فعال", disabled: "غیرفعال", profileError: "خواندن نمایه ممکن نشد.", decodeError: "تصویر قابل خواندن نیست.", removeError: "حذف تصویر انجام نشد.", nameError: "نام معتبر وارد کنید.", phoneError: "شماره همراه ۱۱ رقمی با ۰۹ شروع می‌شود.", emailError: "ایمیل معتبر وارد کنید.", passwordError: "رمز باید حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت باشد.", confirmationError: "رمز و تکرار آن یکسان نیستند.", saveError: "ذخیره انجام نشد. دوباره تلاش کنید." } }, ou = document.documentElement.lang, $t = mi[ou] ?? mi[ou.split("-")[0]] ?? mi.fa, Yn = {
  create: { label: "ایجاد", tone: "success", icon: "plus" },
  save: { label: "ثبت", tone: "success", icon: "check" },
  approve: { label: "تأیید", tone: "success", icon: "check" },
  view: { label: "مشاهده", tone: "info", icon: "eye" },
  edit: { label: "ویرایش", tone: "warning", icon: "pencil" },
  reject: { label: "رد", tone: "danger", icon: "x" },
  delete: { label: "حذف", tone: "danger", icon: "trash" },
  favorite: { label: "نشان‌کردن", tone: "accent", icon: "star" },
  cancel: { label: "انصراف", tone: "neutral", icon: "x" }
}, c0 = ["width", "height"], d0 = ["innerHTML"], f0 = ["href"], Ue = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = dn("carvanak-icons", typeof icons > "u" ? null : icons);
    return (n, o) => (w(), $("svg", {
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
      v(t) ? (w(), $("g", {
        key: 0,
        innerHTML: Object.hasOwn(v(t), e.name) ? v(t)[e.name] : null
      }, null, 8, d0)) : (w(), $("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, f0))
    ], 8, c0));
  }
}, p0 = { class: "lab-choice" }, v0 = { key: 0 }, Ma = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ Ot({ kind: String, mixed: Boolean }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Bt(e, "modelValue");
    return (n, o) => (w(), $("label", p0, [
      e.kind === "switch" ? (w(), K(v(Tb), Ee({
        key: 0,
        modelValue: t.value,
        "onUpdate:modelValue": o[0] || (o[0] = (l) => t.value = l)
      }, n.$attrs), {
        default: P(() => [
          N(v(Ib))
        ]),
        _: 1
      }, 16, ["modelValue"])) : (w(), K(v(Rd), Ee({ key: 1 }, n.$attrs, {
        "model-value": e.mixed ? "indeterminate" : t.value,
        "onUpdate:modelValue": o[1] || (o[1] = (l) => t.value = l)
      }), {
        default: P(() => [
          N(v(Fd), null, {
            default: P(() => [
              e.mixed ? (w(), $("span", v0, "−")) : (w(), K(Ue, {
                key: 1,
                name: "check",
                size: 14
              }))
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 16, ["model-value"])),
      ie(n.$slots, "default")
    ]));
  }
}), hi = Object.freeze({
  maxMB: 8,
  maxFiles: 5,
  automatic: !1
}), gi = Object.freeze({
  tone: "primary",
  variant: "solid",
  size: "md",
  state: "normal"
}), m0 = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], h0 = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, et = {
  __name: "Button",
  props: {
    type: { default: "button" },
    tone: { default: gi.tone },
    variant: { default: gi.variant },
    size: { default: gi.size },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, n) => (w(), $("button", {
      type: e.type,
      class: lt(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (w(), $("span", h0)) : ie(t.$slots, "icon", { key: 1 }),
      ie(t.$slots, "default")
    ], 10, m0));
  }
}, g0 = ["role"], y0 = {
  "aria-hidden": "true",
  width: "100",
  height: "76",
  viewBox: "0 0 100 76",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": "2"
}, b0 = ["stroke"], w0 = {
  key: 0,
  d: "M69 40v7m0 5h.1"
}, C0 = {
  key: 1,
  d: "m79 56 10 10"
}, Bd = {
  __name: "Empty",
  props: { title: String, error: Boolean },
  setup(e) {
    return (t, n) => (w(), $("div", {
      class: "lab-result",
      role: e.error ? "alert" : "status"
    }, [
      ie(t.$slots, "icon", {}, () => [
        (w(), $("svg", y0, [
          n[1] || (n[1] = Tp('<ellipse cx="49" cy="67" rx="38" ry="4" fill="var(--soft)"></ellipse><g stroke="var(--primary-text)"><path d="M22 20q0-5 5-5h13l6 7h27q5 0 5 5v30H22Z" fill="var(--primary-soft)"></path><rect x="30" y="12" width="37" height="41" rx="4" fill="var(--bg)" transform="rotate(-7 49 32)"></rect><path d="m38 23 19-2m-18 9 12-1" opacity=".6"></path><path d="M16 36q-1-4 4-4h52q4 0 5 4l4 24H25q-4 0-5-4Z" fill="var(--primary-soft)"></path></g><path d="M12 16h8m-4-4v8m62-8 3-4m3 11 5-1" stroke="var(--accent)"></path>', 3)),
          H("g", {
            stroke: e.error ? "var(--danger-text)" : "var(--primary-text)",
            "stroke-width": "3"
          }, [
            n[0] || (n[0] = H("circle", {
              cx: "69",
              cy: "46",
              r: "13",
              fill: "var(--bg)"
            }, null, -1)),
            e.error ? (w(), $("path", w0)) : (w(), $("path", C0))
          ], 8, b0)
        ]))
      ]),
      H("strong", null, oe(e.title), 1),
      ie(t.$slots, "default")
    ], 8, g0));
  }
}, _0 = ["multiple", "accept"], x0 = { key: 0 }, S0 = { key: 1 }, k0 = {
  key: 0,
  role: "alert"
}, E0 = ["data-state"], O0 = ["src", "onError"], A0 = { class: "between" }, P0 = { role: "status" }, T0 = { dir: "ltr" }, $0 = {
  key: 2,
  class: "row"
}, I0 = {
  key: 2,
  role: "status"
}, R0 = { key: 3 }, F0 = {
  __name: "UploadDemo",
  props: {
    preview: Boolean,
    upload: Function,
    single: Boolean,
    automatic: { type: Boolean, default: hi.automatic },
    maxFiles: { type: Number, default: hi.maxFiles },
    extensions: String,
    destination: String,
    maxMB: { type: Number, default: hi.maxMB }
  },
  emits: ["complete"],
  setup(e, { emit: t }) {
    const n = e, o = t, l = q([]), r = q(), i = q(!1), a = q(!1), s = q([]);
    let c = 0;
    const u = {
      ready: "آماده",
      sending: "در حال ارسال",
      paused: "متوقف",
      failed: "ارتباط قطع شد",
      done: "تکمیل شد",
      cancelled: "لغو شد"
    }, d = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
    function p(b) {
      if (i.value = !1, s.value = [], n.single && b.length > 1) {
        s.value = ["یک فایل انتخاب کنید"], r.value.value = "";
        return;
      }
      for (const _ of b) {
        const g = _.name.lastIndexOf("."), I = (n.extensions ? g > 0 && n.extensions.split(",").includes(_.name.slice(g).toLowerCase()) : d.includes(_.type)) ? _.size ? _.size > n.maxMB * 1048576 ? "بیش از " + n.maxMB.toLocaleString("fa") + " مگابایت" : l.value.some(
          (M) => M.file.name === _.name && M.file.size === _.size && M.file.lastModified === _.lastModified
        ) ? "فایل تکراری است" : !n.automatic && l.value.length >= n.maxFiles ? "حداکثر " + n.maxFiles.toLocaleString("fa") + " فایل" : "" : "فایل خالی است" : "نوع فایل مجاز نیست";
        if (I) {
          s.value.push(_.name + " · " + I);
          continue;
        }
        if (n.single) for (const M of l.value) m(M);
        l.value.push({
          id: ++c,
          file: _,
          url: !n.single && _.type.startsWith("image/") ? URL.createObjectURL(_) : null,
          destination: n.destination,
          state: "ready",
          percent: 0
        }), n.automatic && h(l.value.at(-1));
      }
      r.value.value = "";
    }
    function f(b) {
      URL.revokeObjectURL(b.url), b.url = null;
    }
    function m(b) {
      var _;
      (_ = b.controller) == null || _.abort(), b.url && URL.revokeObjectURL(b.url), l.value = l.value.filter((g) => g.id !== b.id);
    }
    async function h(b) {
      if (b.state === "cancelled" && (b.percent = 0), b.state = "sending", n.preview) return;
      const _ = new AbortController();
      b.controller = _;
      try {
        if (n.upload && await n.upload(b.file, {
          signal: _.signal,
          destination: b.destination,
          progress: (g) => {
            _.signal.aborted || (b.percent = Math.max(0, Math.min(100, g)));
          }
        }), _.signal.aborted) return;
        b.percent = 100, b.state = "done", o("complete", b.file, b.destination);
      } catch {
        _.signal.aborted || (b.state = "failed");
      }
    }
    const y = n.preview && setInterval(() => {
      for (const b of l.value)
        if (b.state === "sending") {
          if (a.value && b.percent >= 30) {
            b.state = "failed", a.value = !1;
            continue;
          }
          b.percent = Math.min(b.percent + 5, 100), b.percent === 100 && (b.state = "done", o("complete", b.file, b.destination));
        }
    }, 180);
    return At(() => {
      clearInterval(y), l.value.forEach((b) => {
        var _;
        (_ = b.controller) == null || _.abort(), b.url && URL.revokeObjectURL(b.url);
      });
    }), (b, _) => (w(), $("div", {
      class: lt(["upload-demo", { single: e.single }])
    }, [
      H("input", {
        type: "file",
        multiple: !e.single,
        hidden: "",
        ref_key: "input",
        ref: r,
        accept: e.extensions || d.join(","),
        onChange: _[0] || (_[0] = (g) => p(g.target.files))
      }, null, 40, _0),
      H("button", {
        type: "button",
        class: lt(["upload-zone", { over: i.value }]),
        onClick: _[1] || (_[1] = (g) => r.value.click()),
        onDragover: _[2] || (_[2] = Ze((g) => i.value = !0, ["prevent"])),
        onDragleave: _[3] || (_[3] = (g) => i.value = !1),
        onDrop: _[4] || (_[4] = Ze((g) => p(g.dataTransfer.files), ["prevent"]))
      }, [
        N(Bd, { title: "انتخاب فایل یا رها کردن اینجا" }),
        e.extensions ? (w(), $("small", x0, "هر فایل تا " + oe(e.maxMB.toLocaleString("fa")) + " مگابایت", 1)) : (w(), $("small", S0, "تا " + oe(e.maxFiles.toLocaleString("fa")) + " فایل JPG، PNG، WebP یا PDF · هر فایل تا " + oe(e.maxMB.toLocaleString("fa")) + " مگابایت", 1))
      ], 34),
      s.value.length ? (w(), $("div", k0, [
        (w(!0), $(pe, null, Ve(s.value, (g, C) => (w(), $("p", { key: C }, [
          H("bdi", null, oe(g), 1)
        ]))), 128))
      ])) : ne("", !0),
      (w(!0), $(pe, null, Ve(l.value, (g) => (w(), $("article", {
        key: g.id,
        "data-state": g.state
      }, [
        g.url ? (w(), $("img", {
          key: 0,
          src: g.url,
          alt: "",
          onError: (C) => f(g)
        }, null, 40, O0)) : (w(), K(Ue, {
          key: 1,
          name: "clipboard-list",
          size: 24
        })),
        H("div", null, [
          H("bdi", null, oe(g.file.name), 1),
          N(v(Sb), {
            "model-value": g.percent,
            "aria-label": g.file.name
          }, {
            default: P(() => [
              N(v(Eb), {
                style: Kt({ width: g.percent + "%" })
              }, null, 8, ["style"])
            ]),
            _: 2
          }, 1032, ["model-value", "aria-label"]),
          H("div", A0, [
            H("small", P0, oe(u[g.state]) + " · " + oe(g.percent.toLocaleString("fa")) + "٪", 1),
            H("small", T0, oe(g.file.size >= 1048576 ? (g.file.size / 1048576).toFixed(1) + "M" : Math.ceil(g.file.size / 1024) + "k"), 1)
          ])
        ]),
        e.automatic ? ne("", !0) : (w(), $("div", $0, [
          g.state === "sending" ? (w(), K(et, {
            key: 0,
            tone: "warning",
            size: "sm",
            variant: "soft",
            onClick: (C) => {
              var I;
              (I = g.controller) == null || I.abort(), g.state = "paused";
            }
          }, {
            default: P(() => [..._[6] || (_[6] = [
              _e("توقف", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : g.state !== "done" ? (w(), K(et, {
            key: 1,
            size: "sm",
            onClick: (C) => h(g)
          }, {
            default: P(() => [
              _e(oe({ failed: "تلاش مجدد", paused: "ادامه", cancelled: "شروع دوباره" }[g.state] || "بارگذاری"), 1)
            ]),
            _: 2
          }, 1032, ["onClick"])) : ne("", !0),
          ["paused", "sending"].includes(g.state) ? (w(), K(et, {
            key: 2,
            size: "sm",
            variant: "soft",
            tone: "danger",
            onClick: (C) => {
              var I;
              (I = g.controller) == null || I.abort(), g.state = "cancelled", g.percent = 0;
            }
          }, {
            default: P(() => [..._[7] || (_[7] = [
              _e("لغو", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : (w(), K(et, {
            key: 3,
            size: "sm",
            variant: "solid",
            tone: "danger",
            "icon-label": "حذف " + g.file.name,
            onClick: (C) => m(g)
          }, {
            icon: P(() => [
              N(Ue, { name: "trash" })
            ]),
            _: 1
          }, 8, ["icon-label", "onClick"]))
        ]))
      ], 8, E0))), 128)),
      e.preview && !e.automatic ? (w(), K(Ma, {
        key: 1,
        kind: "switch",
        modelValue: a.value,
        "onUpdate:modelValue": _[5] || (_[5] = (g) => a.value = g)
      }, {
        default: P(() => [..._[8] || (_[8] = [
          _e("شبیه‌سازی یک بار قطع ارتباط", -1)
        ])]),
        _: 1
      }, 8, ["modelValue"])) : ne("", !0),
      e.automatic && l.value.some((g) => g.state === "sending") ? (w(), $("small", I0, "با بستن پنجره، بارگذاری‌های ناتمام لغو می‌شوند.")) : ne("", !0),
      e.preview && !e.automatic ? (w(), $("small", R0, "این نمونه محلی است. فایلی ارسال یا ذخیره نمی‌شود.")) : ne("", !0)
    ], 2));
  }
}, zo = Object.freeze({
  searchable: !0,
  grouped: !0,
  clearable: !0,
  multiple: !1,
  placeholder: "انتخاب کنید"
});
function Zn(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const q0 = {
  key: 0,
  class: "lab-caption"
}, M0 = ["disabled", "onClick"], D0 = ["disabled"], L0 = { key: 0 }, V0 = { key: 1 }, B0 = {
  key: 0,
  class: "lab-choice option-check",
  "aria-hidden": "true",
  inert: ""
}, Da = {
  __name: "ComboBox",
  props: /* @__PURE__ */ Ot({
    showLabel: Boolean,
    label: String,
    options: Array,
    searchable: { type: Boolean, default: zo.searchable },
    multiple: { type: Boolean, default: zo.multiple },
    grouped: { type: Boolean, default: zo.grouped },
    clearable: { type: Boolean, default: zo.clearable },
    disabled: Boolean,
    required: Boolean,
    loading: Boolean,
    max: Number,
    navigation: Boolean,
    placeholder: { default: zo.placeholder }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ Ot(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, o = q(), l = q(document.documentElement.dir || "rtl"), r = q(!1), i = q(!1);
    Ge(() => {
      var b, _, g, C;
      l.value = getComputedStyle(o.value.$el.closest(".lab-combo").parentElement).direction, r.value = !!((_ = (b = o.value) == null ? void 0 : b.$el) != null && _.closest(".page-size")), i.value = !!((C = (g = o.value) == null ? void 0 : g.$el) != null && C.closest("dialog"));
    });
    const a = Bt(e, "modelValue"), s = t, c = q(""), u = A(
      () => n.options.map(
        (b) => typeof b == "string" ? { label: b, value: b } : b
      )
    ), d = A(
      () => n.multiple ? a.value ?? [] : [a.value]
    ), p = A(() => {
      const b = /* @__PURE__ */ new Map();
      for (const _ of u.value) {
        if (!Zn(_.label).includes(Zn(c.value))) continue;
        const g = n.grouped ? _.group || "سایر" : "";
        b.has(g) || b.set(g, []), b.get(g).push(_);
      }
      return Array.from(b);
    });
    function f(b) {
      var _;
      return ((_ = u.value.find((g) => g.value === b)) == null ? void 0 : _.label) ?? "";
    }
    function m(b) {
      n.navigation ? s("navigate", b) : a.value = b, c.value = "";
    }
    function h(b) {
      c.value = b, s("search", b);
    }
    function y() {
      n.multiple && !c.value && m(d.value.slice(0, -1));
    }
    return (b, _) => (w(), $(pe, null, [
      e.showLabel ? (w(), $("span", q0, oe(e.label), 1)) : ne("", !0),
      N(v(yy), {
        class: "lab-combo",
        dir: l.value,
        multiple: e.multiple,
        "model-value": a.value,
        disabled: e.disabled,
        "open-on-click": "",
        "ignore-filter": "",
        "onUpdate:modelValue": m,
        "onUpdate:open": _[2] || (_[2] = (g) => !g && h(""))
      }, {
        default: P(() => [
          N(v(wy), {
            ref_key: "anchor",
            ref: o,
            class: "lab-anchor"
          }, {
            default: P(() => [
              e.multiple ? (w(!0), $(pe, { key: 0 }, Ve(d.value, (g) => (w(), $("button", {
                key: g,
                class: "lab-token",
                type: "button",
                disabled: e.disabled,
                onClick: Ze((C) => m(d.value.filter((I) => I !== g)), ["stop"])
              }, oe(f(g)) + " × ", 9, M0))), 128)) : ne("", !0),
              N(v(Ty), {
                "aria-label": e.label,
                "aria-required": e.required,
                readonly: !e.searchable,
                "display-value": e.multiple ? () => "" : f,
                placeholder: e.multiple && d.value.length ? "" : e.placeholder,
                onInput: _[0] || (_[0] = (g) => h(g.target.value)),
                onKeydown: yt(y, ["backspace"])
              }, null, 8, ["aria-label", "aria-required", "readonly", "display-value", "placeholder"]),
              e.clearable && d.value.some((g) => g != null) ? (w(), $("button", {
                key: 1,
                type: "button",
                "aria-label": "پاک کردن انتخاب",
                disabled: e.disabled,
                onClick: _[1] || (_[1] = Ze((g) => m(e.multiple ? [] : null), ["stop"]))
              }, " × ", 8, D0)) : ne("", !0),
              N(v(By), { "aria-label": "گزینه‌ها" }, {
                default: P(() => [
                  N(Ue, {
                    name: "chevron-down",
                    size: 16
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 512),
          N(v(Ly), { disabled: i.value }, {
            default: P(() => [
              N(v(ky), {
                class: lt(["lab-popup lab-options", { "lab-page-options": r.value }]),
                dir: l.value,
                position: "popper",
                "side-offset": 5,
                "collision-padding": 10
              }, {
                default: P(() => [
                  N(v(Uy), null, {
                    default: P(() => [
                      e.loading ? (w(), $("p", L0, "در حال بارگذاری…")) : p.value.length ? (w(!0), $(pe, { key: 2 }, Ve(p.value, ([g, C]) => (w(), K(v(Ay), { key: g }, {
                        default: P(() => [
                          g ? (w(), K(v(My), { key: 0 }, {
                            default: P(() => [
                              _e(oe(g), 1)
                            ]),
                            _: 2
                          }, 1024)) : ne("", !0),
                          (w(!0), $(pe, null, Ve(C, (I) => (w(), K(v(Iy), {
                            key: I.value,
                            value: I.value,
                            disabled: I.disabled || !!(e.multiple && e.max && d.value.length >= e.max && !d.value.includes(I.value))
                          }, {
                            default: P(() => [
                              e.multiple ? (w(), $("span", B0, [
                                N(v(Rd), {
                                  as: "span",
                                  tabindex: "-1",
                                  "model-value": d.value.includes(I.value)
                                }, {
                                  default: P(() => [
                                    N(v(Fd), null, {
                                      default: P(() => [
                                        N(Ue, {
                                          name: "check",
                                          size: 14
                                        })
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["model-value"])
                              ])) : ne("", !0),
                              _e(" " + oe(I.label), 1),
                              !r.value && !e.multiple ? (w(), K(v(Fy), { key: 1 }, {
                                default: P(() => [
                                  N(Ue, {
                                    name: "check",
                                    size: 14
                                  })
                                ]),
                                _: 1
                              })) : ne("", !0)
                            ]),
                            _: 2
                          }, 1032, ["value", "disabled"]))), 128))
                        ]),
                        _: 2
                      }, 1024))), 128)) : (w(), $("p", V0, "نتیجه‌ای پیدا نشد"))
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
}, Co = {
  __name: "SelectBox",
  setup(e) {
    const t = q(), n = ct([]), o = q(), l = q(""), r = q(!1), i = q(!1);
    let a = "";
    function s() {
      var m, h, y;
      const u = (m = t.value) == null ? void 0 : m.querySelector("select");
      if (!u) return;
      const d = Array.from(u.options, (b, _) => ({ label: b.label, value: _, disabled: b.disabled })), p = JSON.stringify(d);
      p !== a && (n.value = d, a = p), o.value = u.selectedIndex < 0 ? null : u.selectedIndex, r.value = u.disabled, i.value = u.required && !u.value;
      const f = u.closest("label");
      l.value = u.getAttribute("aria-label") || ((y = (h = f == null ? void 0 : f.firstChild) == null ? void 0 : h.textContent) == null ? void 0 : y.trim()) || u.name || "انتخاب";
    }
    function c(u) {
      const d = t.value.querySelector("select");
      d.selectedIndex = u, d.dispatchEvent(new Event("change", { bubbles: !0 })), We(s);
    }
    return Ge(s), Fn(s), (u, d) => (w(), $("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      H("span", {
        hidden: "",
        onChange: s,
        onInvalidCapture: d[0] || (d[0] = Ze((p) => {
          var f;
          return (f = t.value.querySelector("input")) == null ? void 0 : f.focus();
        }, ["prevent"]))
      }, [
        ie(u.$slots, "default")
      ], 32),
      N(Da, {
        label: l.value,
        options: n.value,
        disabled: r.value,
        required: i.value,
        searchable: n.value.length > 6,
        grouped: !1,
        clearable: !1,
        "model-value": o.value,
        "onUpdate:modelValue": c
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, N0 = { class: "ck-field" }, j0 = ["aria-required", "id", "aria-describedby", "aria-invalid"], U0 = ["value"], H0 = ["aria-required", "id", "aria-describedby", "aria-invalid"], K0 = ["aria-required", "id", "aria-describedby", "aria-invalid"], z0 = ["id", "role"], W0 = { key: 1 }, Ut = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ Ot({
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
    const t = Bt(e, "modelValue"), n = Tr();
    return (o, l) => (w(), $("div", N0, [
      N(v(Wy), { for: v(n) }, {
        default: P(() => [
          _e(oe(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (w(), K(Co, { key: 0 }, {
        default: P(() => [
          St(H("select", Ee(o.$attrs, {
            "aria-required": !!o.$attrs.required || o.$attrs.required === "",
            id: v(n),
            "onUpdate:modelValue": l[0] || (l[0] = (r) => t.value = r),
            "aria-describedby": v(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (w(!0), $(pe, null, Ve(e.options, (r) => (w(), $("option", {
              key: r,
              value: r
            }, oe(r), 9, U0))), 128))
          ], 16, j0), [
            [ll, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? St((w(), $("textarea", Ee({ key: 1 }, o.$attrs, {
        "aria-required": !!o.$attrs.required || o.$attrs.required === "",
        id: v(n),
        "onUpdate:modelValue": l[1] || (l[1] = (r) => t.value = r),
        "aria-describedby": v(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, H0)), [
        [pl, t.value]
      ]) : St((w(), $("input", Ee({ key: 2 }, o.$attrs, {
        "aria-required": !!o.$attrs.required || o.$attrs.required === "",
        id: v(n),
        "onUpdate:modelValue": l[2] || (l[2] = (r) => t.value = r),
        "aria-describedby": v(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, K0)), [
        [yv, t.value]
      ]),
      ie(o.$slots, "action", { id: v(n) }),
      St(H("small", {
        id: v(n) + "-hint",
        class: lt({ "ck-error": e.error }),
        role: e.error ? "alert" : e.help ? "status" : void 0
      }, [
        !e.error && e.help ? ie(o.$slots, "hintIcon", { key: 0 }) : ne("", !0),
        _e(oe(e.error || e.help), 1),
        e.counter && !e.error && o.$attrs.maxlength ? (w(), $("span", W0, oe(String(t.value ?? "").length) + " از " + oe(o.$attrs.maxlength) + " نویسه", 1)) : ne("", !0)
      ], 10, z0), [
        [qt, e.error || e.help || e.counter]
      ])
    ]));
  }
}), lu = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ Ot({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Bt(e, "modelValue"), n = q(!1);
    return fe(t, (o) => {
      o || (n.value = !1);
    }), (o, l) => (w(), K(Ut, Ee({
      modelValue: t.value,
      "onUpdate:modelValue": l[1] || (l[1] = (r) => t.value = r)
    }, o.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: P(({ id: r }) => [
        N(et, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": r,
          "aria-pressed": n.value,
          onClick: l[0] || (l[0] = (i) => n.value = !n.value)
        }, {
          default: P(() => [
            N(Ue, {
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
}), Dl = Object.freeze({
  drawer: !1,
  header: !0,
  close: !0,
  footer: !0
}), G0 = {
  key: 0,
  class: "dialog-head"
}, Y0 = { class: "dialog-body" }, J0 = {
  key: 2,
  class: "dialog-actions"
}, wr = {
  __name: "Overlay",
  props: /* @__PURE__ */ Ot({
    title: String,
    drawer: { type: Boolean, default: Dl.drawer },
    header: { type: Boolean, default: Dl.header },
    close: { type: Boolean, default: Dl.close },
    footer: { type: Boolean, default: Dl.footer },
    label: { type: String, default: "پنجره" }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Bt(e, "modelValue");
    let n;
    function o() {
      n = document.activeElement;
    }
    function l(r) {
      n != null && n.isConnected && (r.preventDefault(), n.focus());
    }
    return (r, i) => (w(), K(v(Hm), {
      open: t.value,
      "onUpdate:open": i[0] || (i[0] = (a) => t.value = a)
    }, {
      default: P(() => [
        N(v(Sh), null, {
          default: P(() => [
            N(v(Ch), { class: "lab-mask" }),
            N(v(gh), {
              class: lt(["lab-dialog", { "lab-drawer": e.drawer }]),
              "aria-describedby": void 0,
              onOpenAutoFocus: o,
              onCloseAutoFocus: l
            }, {
              default: P(() => [
                e.header && (e.title || e.close) ? (w(), $("div", G0, [
                  e.title ? (w(), K(v(Bs), { key: 0 }, {
                    default: P(() => [
                      _e(oe(e.title), 1)
                    ]),
                    _: 1
                  })) : ne("", !0),
                  e.close ? (w(), K(v(zm), {
                    key: 1,
                    "aria-label": "بستن"
                  }, {
                    default: P(() => [...i[1] || (i[1] = [
                      _e("×", -1)
                    ])]),
                    _: 1
                  })) : ne("", !0)
                ])) : ne("", !0),
                !e.header || !e.title ? (w(), K(v(Bs), {
                  key: 1,
                  class: "dialog-hidden"
                }, {
                  default: P(() => [
                    _e(oe(e.label), 1)
                  ]),
                  _: 1
                })) : ne("", !0),
                H("div", Y0, [
                  ie(r.$slots, "default")
                ]),
                e.footer && r.$slots.footer ? (w(), $("div", J0, [
                  ie(r.$slots, "footer")
                ])) : ne("", !0)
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
}, X0 = {
  pagination: !0,
  size: !0,
  sort: !0,
  search: !0
}, Z0 = { class: "dt-photo" }, Q0 = ["src", "alt"], ru = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, n = q(!1);
    return fe(
      () => t.src,
      () => n.value = !1
    ), (o, l) => (w(), $("span", Z0, [
      e.src && !n.value ? (w(), $("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: l[0] || (l[0] = (r) => n.value = !0)
      }, null, 40, Q0)) : (w(), K(Ue, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function ew(e, t, { search: n = "", filters: o = {}, sort: l = [], locale: r = "fa" }) {
  const i = Zn(n), a = t.filter((d) => d.searchable !== !1), s = [];
  for (const { key: d, type: p } of t) {
    const f = o[d];
    if (f != null) {
      if (p === "number" || p === "date") {
        const m = p === "number" ? (h) => Number(
          String(h).replace(/[۰-۹٠-٩]/g, (y) => y.charCodeAt(0) & 15)
        ) : String;
        for (const h of ["min", "max"]) {
          if (f[h] == null || f[h] === "") continue;
          const y = m(f[h]);
          s.push(
            (b) => b[d] != null && b[d] !== "" && (h === "min" ? m(b[d]) >= y : m(b[d]) <= y)
          );
        }
      } else if (Array.isArray(f)) {
        if (f.length) {
          const m = new Set(f);
          s.push((h) => m.has(h[d]));
        }
      } else if (Zn(f)) {
        const m = Zn(f);
        s.push((h) => Zn(h[d]).includes(m));
      }
    }
  }
  const c = i || s.length ? e.filter(
    (d) => s.every((p) => p(d)) && (!i || a.some((p) => Zn(d[p.key]).includes(i)))
  ) : e;
  if (!l.length) return c;
  const u = new Intl.Collator(r, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return c.slice().sort((d, p) => {
    for (const { key: f, desc: m } of l) {
      const h = d[f], y = p[f];
      if (h == null && y == null) continue;
      if (h == null || y == null) return h == null ? 1 : -1;
      const b = typeof h == "number" && typeof y == "number" ? h - y : u(h, y);
      if (b) return m ? -b : b;
    }
    return 0;
  });
}
function tw(e, t, n) {
  return n ? e.slice((t - 1) * n, t * n) : e;
}
function nw(e, t, n) {
  const o = e.find((r) => r.key === t), l = n ? e.slice() : [];
  return o ? o.desc ? l.filter((r) => r.key !== t) : n ? l.map((r) => r.key === t ? { key: t, desc: !0 } : r) : [{ key: t, desc: !0 }] : [...l, { key: t, desc: !1 }];
}
function ow(e, t) {
  const n = (l) => {
    let r = String(l ?? "");
    return typeof l != "number" && /^[\s\u0000-\u001f]*[=+\-@]/.test(r) && (r = "'" + r), '"' + r.replaceAll('"', '""') + '"';
  }, o = (l) => l.map(n).join(",");
  return "\uFEFF" + [
    o(t.map((l) => l.label)),
    ...e.map((l) => o(t.map((r) => l[r.key])))
  ].join(`\r
`);
}
function Ll(e, t = {}) {
  const n = e.map((r) => r.key), o = (r) => Array.isArray(r) ? [...new Set(r.filter((i) => n.includes(i)))] : [], l = o(t == null ? void 0 : t.hidden);
  return {
    order: [.../* @__PURE__ */ new Set([...o(t == null ? void 0 : t.order), ...n])],
    hidden: l.length === n.length ? [] : l,
    pin: n.includes(t == null ? void 0 : t.pin) ? t.pin : null,
    widths: Object.fromEntries(
      e.map((r) => {
        var i;
        return [
          r.key,
          Math.min(
            600,
            Math.max(100, Number((i = t == null ? void 0 : t.widths) == null ? void 0 : i[r.key]) || r.width || 150)
          )
        ];
      })
    ),
    density: ["compact", "normal", "comfortable"].includes(t == null ? void 0 : t.density) ? t.density : "normal"
  };
}
const rl = ({ tone: e = "neutral", removeLabel: t }, { slots: n, emit: o }) => {
  var l;
  return pt("span", { class: "pill", "data-tone": e }, [
    (l = n.default) == null ? void 0 : l.call(n),
    t && pt(
      "button",
      {
        type: "button",
        "aria-label": t,
        onClick: () => o("remove")
      },
      "×"
    )
  ]);
};
rl.props = ["tone", "removeLabel"];
rl.emits = ["remove"];
const Kr = ({ tone: e = "info", toast: t, dismissible: n }, { slots: o, emit: l }) => {
  var r;
  return pt(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (r = o.default) == null ? void 0 : r.call(o),
      (t || n) && pt(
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
Kr.props = { tone: String, toast: Boolean, dismissible: Boolean };
Kr.emits = ["dismiss"];
const Ji = ({ skeleton: e, label: t = "در حال بارگذاری" }) => pt("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  pt("span", { class: e ? "ck-hidden" : "ck-spin" }),
  pt("span", { class: e ? "ck-hidden" : "" }, t)
]);
Ji.props = { skeleton: Boolean, label: String };
const Nd = ({ items: e, label: t = "مسیر صفحه" }) => pt(
  "nav",
  { "aria-label": t, class: "ck-path" },
  e.map(
    ({ text: n, href: o, onClick: l }, r) => r === e.length - 1 ? pt("span", { "aria-current": "page" }, n) : pt("a", { href: o, onClick: l }, n)
  )
);
Nd.props = ["items", "label"];
const yi = Object.freeze({
  edges: !0,
  locale: "fa",
  siblings: 1
}), lw = {
  __name: "Pagination",
  props: /* @__PURE__ */ Ot({
    total: Number,
    edges: { type: Boolean, default: yi.edges },
    siblings: { type: Number, default: yi.siblings },
    label: { default: "صفحه‌بندی" },
    locale: { default: yi.locale }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Bt(e, "modelValue");
    return (n, o) => (w(), K(v(lb), {
      page: t.value,
      "onUpdate:page": o[0] || (o[0] = (l) => t.value = l),
      total: e.total,
      "items-per-page": 1,
      "aria-label": e.label,
      "show-edges": !1,
      "sibling-count": e.siblings
    }, {
      default: P(() => [
        N(v(fb), { class: "ck-pages lab-pages" }, {
          default: P(({ items: l }) => [
            e.edges ? (w(), K(v(ib), {
              key: 0,
              "aria-label": "اول"
            }, {
              default: P(() => [...o[1] || (o[1] = [
                H("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  H("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
                ], -1)
              ])]),
              _: 1
            })) : ne("", !0),
            N(v(yb), { "aria-label": "قبلی" }, {
              default: P(() => [
                N(Ue, { name: "chevron-left" })
              ]),
              _: 1
            }),
            (w(!0), $(pe, null, Ve(l, (r, i) => (w(), $(pe, { key: i }, [
              r.type === "page" ? (w(), K(v(vb), {
                key: 0,
                value: r.value,
                "aria-label": "صفحهٔ " + r.value.toLocaleString(e.locale)
              }, {
                default: P(() => [
                  _e(oe(r.value.toLocaleString(e.locale)), 1)
                ]),
                _: 2
              }, 1032, ["value", "aria-label"])) : (w(), K(v(tb), {
                key: 1,
                index: i
              }, {
                default: P(() => [...o[2] || (o[2] = [
                  _e("…", -1)
                ])]),
                _: 1
              }, 8, ["index"]))
            ], 64))), 128)),
            N(v(hb), { "aria-label": "بعدی" }, {
              default: P(() => [
                N(Ue, { name: "chevron-left" })
              ]),
              _: 1
            }),
            e.edges ? (w(), K(v(sb), {
              key: 1,
              "aria-label": "آخر"
            }, {
              default: P(() => [...o[3] || (o[3] = [
                H("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  H("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
                ], -1)
              ])]),
              _: 1
            })) : ne("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["page", "total", "aria-label", "sibling-count"]));
  }
}, rw = ["aria-label", "placeholder", "onKeydown"], iw = ["aria-label"], aw = {
  __name: "SearchBox",
  props: /* @__PURE__ */ Ot({
    label: { default: "جست‌وجو" },
    clearLabel: String,
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = Bt(e, "modelValue"), o = q(n.value), l = q();
    let r;
    fe(n, (c) => {
      clearTimeout(r), o.value = c;
    });
    function i() {
      clearTimeout(r), n.value = o.value;
    }
    function a() {
      o.value = "", i();
    }
    function s() {
      clearTimeout(r), r = setTimeout(i, t.delay);
    }
    return At(() => clearTimeout(r)), (c, u) => (w(), $("div", {
      class: "ck-search",
      onClick: u[2] || (u[2] = (d) => l.value.focus())
    }, [
      ie(c.$slots, "default"),
      St(H("input", {
        ref_key: "field",
        ref: l,
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": u[0] || (u[0] = (d) => o.value = d),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: s,
        onKeydown: [
          yt(Ze(i, ["prevent"]), ["enter"]),
          yt(Ze(a, ["prevent"]), ["esc"])
        ]
      }, null, 40, rw), [
        [pl, o.value]
      ]),
      e.clearLabel && o.value ? (w(), $("button", {
        key: 0,
        type: "button",
        class: "clear-query",
        "aria-label": e.clearLabel,
        onClick: u[1] || (u[1] = (d) => {
          a(), l.value.focus();
        })
      }, [...u[3] || (u[3] = [
        H("svg", {
          "aria-hidden": "true",
          width: "16",
          height: "16",
          viewBox: "0 0 16 16"
        }, [
          H("path", {
            d: "M4 4l8 8m0-8-8 8",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round"
          })
        ], -1)
      ])], 8, iw)) : ne("", !0)
    ]));
  }
}, sw = Object.freeze({ calendar: "persian" }), In = 864e5, uw = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), cw = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), mo = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function zr(e) {
  const {
    month: t,
    day: n,
    year: o
  } = Object.fromEntries(
    uw.formatToParts(e * In).map((l) => [l.type, Number(l.value)])
  );
  return { year: o, month: t, date: n };
}
const Xi = (e) => new Date(e * In).toISOString().slice(0, 10), Vl = (e) => Date.parse(e + "T00:00:00Z") / In;
function bi() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / In;
}
function dw(e) {
  const { year: t, month: n, date: o } = zr(e);
  return mo(
    [t, String(n).padStart(2, "0"), String(o).padStart(2, "0")].join(
      "/"
    )
  );
}
function Wr(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / In;
  return n - zr(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const iu = Wr(1200), au = Wr(1600) - 1, wi = (e) => (e % 7 + 12) % 7;
function jd(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function fw(e) {
  const t = jd(e);
  if (!t) return null;
  const [n, o, l] = t;
  if (n < 1200 || n > 1599 || o < 1 || o > 12 || l < 1 || l > 31) return null;
  const r = Wr(n, o) + l - 1;
  return zr(r).month === o ? r : null;
}
const pw = { months: cw, parts: zr, start: Wr, display: dw, parse: fw }, Ud = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * In);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / In;
  },
  display(e) {
    return mo(Xi(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = jd(e);
    if (!t) return null;
    const [n, o, l] = t;
    if (n < 1e3 || o < 1 || o > 12 || l < 1 || l > 31) return null;
    const r = Date.UTC(n, o - 1, l) / In;
    return Ud.parts(r).month === o ? r : null;
  }
}, vw = { class: "ck-field" }, mw = ["for"], hw = { class: "ck-date" }, gw = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], yw = ["aria-label", "disabled"], bw = ["id"], ww = ["aria-label"], Cw = { class: "between" }, _w = { class: "ck-month" }, xw = ["disabled"], Sw = ["value"], kw = ["value", "disabled"], Ew = ["value"], Ow = ["value"], Aw = ["disabled"], Pw = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], Tw = { class: "ck-actions" }, $w = ["disabled"], su = {
  __name: "DatePicker",
  props: /* @__PURE__ */ Ot({
    label: { default: "تاریخ" },
    calendar: { default: sw.calendar },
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
    const t = e, n = A(
      () => t.calendar === "gregory" ? Ud : pw
    ), o = (R) => n.value.parts(R), l = (R, J) => n.value.start(R, J), r = (R) => n.value.display(R), i = (R) => n.value.parse(R), a = A(() => n.value.months), s = Bt(e, "modelValue"), c = Tr(), u = q(), d = q(), p = q(""), f = q(""), m = q(bi()), h = q(bi()), y = A(
      () => t.min ? Math.max(iu, Vl(t.min)) : iu
    ), b = A(
      () => t.max ? Math.min(au, Vl(t.max)) : au
    ), _ = A(() => s.value ? Vl(s.value) : null), g = A(() => o(m.value)), C = A(() => l(g.value.year, g.value.month)), I = A(
      () => g.value.month === 12 ? l(g.value.year + 1) : l(g.value.year, g.value.month + 1)
    ), M = A(
      () => Array.from(
        { length: Math.max(0, o(b.value).year - o(y.value).year + 1) },
        (R, J) => o(y.value).year + J
      )
    );
    function L(R) {
      return R >= y.value && R <= b.value;
    }
    function j(R = "") {
      var J;
      f.value = R, (J = d.value) == null || J.setCustomValidity(R);
    }
    function x(R) {
      j(
        R == null ? p.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : L(R) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    fe(
      [s, d, n],
      ([R]) => {
        const J = R ? Vl(R) : null;
        p.value = J === null ? "" : Number.isFinite(J) ? r(J) : R, R ? x(J) : j();
      },
      { immediate: !0 }
    ), fe([y, b], () => x(i(p.value)));
    function D() {
      const R = i(p.value);
      x(R), f.value || (s.value = R === null ? "" : Xi(R), R !== null && (p.value = r(R)));
    }
    function ee(R) {
      L(R) && (s.value = Xi(R), p.value = r(R), j(), u.value.close());
    }
    function U() {
      p.value = "", s.value = "", j(), u.value.close(), d.value.focus();
    }
    function re(R, J = !0) {
      m.value = Math.max(y.value, Math.min(b.value, R)), J && We(() => {
        var G;
        return (G = u.value.querySelector('[tabindex="0"]')) == null ? void 0 : G.focus();
      });
    }
    function V() {
      h.value = bi(), u.value.showModal(), re(Number.isFinite(_.value) ? _.value : h.value);
    }
    function T(R, J, G = !1) {
      const he = J === 12 ? l(R + 1) : l(R, J + 1);
      re(Math.min(l(R, J) + g.value.date - 1, he - 1), G);
    }
    function E(R, J = !1) {
      const { year: G, month: he } = o(R > 0 ? I.value : C.value - 1);
      T(G, he, J);
    }
    function F(R) {
      const J = m.value, G = getComputedStyle(u.value).direction === "rtl", he = {
        ArrowLeft: G ? 1 : -1,
        ArrowRight: G ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -wi(J),
        End: 6 - wi(J)
      }[R.key];
      if (he !== void 0) re(J + he);
      else if (["PageUp", "PageDown"].includes(R.key)) {
        const xe = R.key === "PageUp" ? -1 : 1;
        R.shiftKey ? T(g.value.year + xe, g.value.month, !0) : E(xe, !0);
      } else return;
      R.preventDefault();
    }
    return (R, J) => (w(), $("div", vw, [
      H("label", { for: v(c) }, oe(e.label), 9, mw),
      H("div", hw, [
        St(H("input", {
          ref_key: "input",
          ref: d,
          id: v(c),
          "onUpdate:modelValue": J[0] || (J[0] = (G) => p.value = G),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!f.value,
          "aria-describedby": v(c) + "hint",
          onInput: J[1] || (J[1] = (G) => j()),
          onInvalid: J[2] || (J[2] = (G) => x(i(p.value))),
          onBlur: D,
          onKeydown: [
            yt(Ze(D, ["prevent"]), ["enter"]),
            yt(Ze(V, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, gw), [
          [pl, p.value]
        ]),
        H("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || y.value > b.value,
          onClick: V
        }, [...J[10] || (J[10] = [
          H("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            H("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            H("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, yw)
      ]),
      H("small", {
        id: v(c) + "hint",
        "aria-live": "polite",
        class: lt({ "ck-error": f.value })
      }, oe(f.value || "سال / ماه / روز"), 11, bw),
      H("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: u,
        "aria-label": "انتخاب " + e.label,
        onClick: J[9] || (J[9] = Ze((G) => u.value.close(), ["self"]))
      }, [
        H("div", null, [
          H("div", Cw, [
            H("strong", null, oe(e.label), 1),
            H("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: J[3] || (J[3] = (G) => u.value.close())
            }, " × ")
          ]),
          H("div", _w, [
            H("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: C.value <= y.value,
              onClick: J[4] || (J[4] = (G) => E(-1))
            }, " ‹ ", 8, xw),
            N(Co, null, {
              default: P(() => [
                H("select", {
                  "aria-label": "ماه",
                  value: g.value.month,
                  onChange: J[5] || (J[5] = (G) => T(g.value.year, +G.target.value))
                }, [
                  (w(!0), $(pe, null, Ve(a.value, (G, he) => (w(), $("option", {
                    key: G,
                    value: he + 1,
                    disabled: he + 1 < (g.value.year === o(y.value).year ? o(y.value).month : 1) || he + 1 > (g.value.year === o(b.value).year ? o(b.value).month : 12)
                  }, oe(G), 9, kw))), 128))
                ], 40, Sw)
              ]),
              _: 1
            }),
            N(Co, null, {
              default: P(() => [
                H("select", {
                  "aria-label": "سال",
                  value: g.value.year,
                  onChange: J[6] || (J[6] = (G) => T(+G.target.value, g.value.month))
                }, [
                  (w(!0), $(pe, null, Ve(M.value, (G) => (w(), $("option", {
                    key: G,
                    value: G
                  }, oe(v(mo)(G)), 9, Ow))), 128))
                ], 40, Ew)
              ]),
              _: 1
            }),
            H("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: I.value > b.value,
              onClick: J[7] || (J[7] = (G) => E(1))
            }, " › ", 8, Aw)
          ]),
          H("div", {
            class: "ck-grid",
            onKeydown: F
          }, [
            (w(), $(pe, null, Ve(["ش", "ی", "د", "س", "چ", "پ", "ج"], (G) => H("small", { key: G }, oe(G), 1)), 64)),
            (w(!0), $(pe, null, Ve(v(wi)(C.value), (G) => (w(), $("span", {
              key: "pad" + G
            }))), 128)),
            (w(!0), $(pe, null, Ve(I.value - C.value, (G) => (w(), $("button", {
              type: "button",
              key: G,
              "aria-label": v(mo)(G) + " " + a.value[g.value.month - 1] + " " + v(mo)(g.value.year),
              tabindex: C.value + G - 1 === m.value ? 0 : -1,
              disabled: !L(C.value + G - 1),
              "aria-current": C.value + G - 1 === h.value ? "date" : void 0,
              "aria-pressed": C.value + G - 1 === _.value,
              onClick: (he) => ee(C.value + G - 1)
            }, oe(v(mo)(G)), 9, Pw))), 128))
          ], 32),
          H("div", Tw, [
            H("button", {
              type: "button",
              disabled: !L(h.value),
              onClick: J[8] || (J[8] = (G) => ee(h.value))
            }, " امروز", 8, $w),
            e.required ? ne("", !0) : (w(), $("button", {
              key: 0,
              type: "button",
              onClick: U
            }, " پاک کردن "))
          ])
        ])
      ], 8, ww)
    ]));
  }
}, Iw = { key: 0 }, Rw = { key: 1 }, Fw = { class: "row" }, qw = {
  __name: "TableFilters",
  props: /* @__PURE__ */ Ot({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ Ot(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, o = Bt(e, "modelValue"), l = t, r = q({});
    fe(o, (a) => {
      a && (r.value = Object.fromEntries(
        n.columns.map((s) => [
          s.key,
          JSON.parse(
            JSON.stringify(
              n.filters[s.key] ?? (s.options ? [] : ["number", "date"].includes(s.type) ? {} : "")
            )
          )
        ])
      ));
    });
    function i() {
      const a = {};
      for (const [s, c] of Object.entries(r.value))
        c != null && (typeof c == "object" ? Object.values(c).some((u) => u != null && u !== "") : String(c).trim()) && (a[s] = c);
      l("apply", a), o.value = !1;
    }
    return (a, s) => (w(), K(wr, {
      modelValue: o.value,
      "onUpdate:modelValue": s[1] || (s[1] = (c) => o.value = c),
      drawer: "",
      title: "فیلتر ستون‌ها"
    }, {
      default: P(() => [
        o.value ? (w(), $("form", {
          key: 0,
          class: "lab-filter",
          onSubmit: Ze(i, ["prevent"])
        }, [
          (w(!0), $(pe, null, Ve(e.columns, (c) => (w(), $(pe, {
            key: c.key
          }, [
            c.options ? (w(), $("div", Iw, [
              N(Da, {
                "show-label": "",
                modelValue: r.value[c.key],
                "onUpdate:modelValue": (u) => r.value[c.key] = u,
                label: c.label,
                options: c.options,
                searchable: "",
                multiple: "",
                grouped: !1,
                clearable: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])
            ])) : c.type === "date" || c.type === "number" ? (w(), $("fieldset", Rw, [
              H("legend", null, oe(c.label), 1),
              c.type === "date" ? (w(), $(pe, { key: 0 }, [
                N(su, {
                  label: "از تاریخ",
                  modelValue: r.value[c.key].min,
                  "onUpdate:modelValue": (u) => r.value[c.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                N(su, {
                  label: "تا تاریخ",
                  min: r.value[c.key].min,
                  modelValue: r.value[c.key].max,
                  "onUpdate:modelValue": (u) => r.value[c.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (w(), $(pe, { key: 1 }, [
                N(Ut, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: r.value[c.key].min,
                  "onUpdate:modelValue": (u) => r.value[c.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                N(Ut, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: r.value[c.key].min,
                  modelValue: r.value[c.key].max,
                  "onUpdate:modelValue": (u) => r.value[c.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (w(), K(Ut, {
              key: 2,
              label: c.label,
              modelValue: r.value[c.key],
              "onUpdate:modelValue": (u) => r.value[c.key] = u
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          H("div", Fw, [
            N(et, { type: "submit" }, {
              default: P(() => [...s[2] || (s[2] = [
                _e("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            N(et, {
              variant: "ghost",
              onClick: s[0] || (s[0] = (c) => {
                l("apply", {}), o.value = !1;
              })
            }, {
              default: P(() => [...s[3] || (s[3] = [
                _e("پاک کردن همه", -1)
              ])]),
              _: 1
            })
          ])
        ], 32)) : ne("", !0)
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}, Mw = ["data-view", "data-density"], Dw = { class: "dt-head" }, Lw = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, Vw = ["title", "aria-label", "aria-pressed", "onClick"], Bw = {
  key: 0,
  class: "dt-tools dt-primary"
}, Nw = { key: 0 }, jw = ["aria-expanded"], Uw = { class: "lab-layout" }, Hw = { key: 0 }, Kw = { key: 1 }, zw = { key: 1 }, Ww = ["disabled", "aria-pressed", "onClick"], Gw = ["disabled", "aria-label", "onClick"], Yw = ["disabled", "aria-label", "onClick"], Jw = { key: 3 }, Xw = { class: "layout-actions" }, Zw = {
  key: 3,
  class: "dt-tools"
}, Qw = ["onClick"], e1 = {
  key: 4,
  class: "dt-tools dt-selection"
}, t1 = {
  key: 5,
  class: "dt-cardtools"
}, n1 = { key: 0 }, o1 = ["disabled", "checked", "indeterminate"], l1 = ["value"], r1 = ["onClick"], i1 = {
  key: 6,
  class: "dt-records"
}, a1 = ["onClick"], s1 = { class: "dt-record-top" }, u1 = ["type", "name", "aria-label", "checked", "onChange"], c1 = { class: "dt-record-title" }, d1 = ["aria-expanded", "onClick"], f1 = {
  key: 1,
  class: "dt-description"
}, p1 = ["aria-label", "aria-busy"], v1 = ["aria-label"], m1 = {
  key: 0,
  style: { width: "48px" }
}, h1 = {
  key: 1,
  style: { width: "48px" }
}, g1 = {
  key: 0,
  scope: "col"
}, y1 = ["disabled", "checked", "indeterminate"], b1 = {
  key: 1,
  class: "ck-hidden"
}, w1 = {
  key: 1,
  scope: "col"
}, C1 = ["aria-sort"], _1 = ["onClick", "title"], x1 = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], S1 = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, k1 = { key: 0 }, E1 = ["onClick"], O1 = { key: 0 }, A1 = ["type", "name", "aria-label", "checked", "onChange"], P1 = { key: 1 }, T1 = ["aria-label", "aria-expanded", "onClick"], $1 = {
  key: 2,
  class: "dt-actions"
}, I1 = { class: "record-actions" }, R1 = { key: 0 }, F1 = ["colspan"], q1 = { class: "dt-message" }, M1 = {
  key: 9,
  class: "dt-message"
}, D1 = {
  key: 10,
  class: "dt-message"
}, L1 = {
  key: 11,
  class: "dt-foot"
}, V1 = {
  key: 0,
  class: "page-size"
}, B1 = ["value"], N1 = { "aria-live": "polite" }, j1 = {
  __name: "DataTable",
  props: /* @__PURE__ */ Ot({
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
  emits: /* @__PURE__ */ Ot(["open", "retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const n = Qf(), o = e, l = t;
    function r(Y, z) {
      var O;
      !Y.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((O = window.getSelection()) != null && O.toString()) && l("open", z);
    }
    const i = Bt(e, "selected"), a = A(() => ({
      ...X0,
      ...o.features
    })), s = q(!1), c = Tr(), u = q(1), d = q(o.sizes[0]), p = q(""), f = q({}), m = q([]), h = q(/* @__PURE__ */ new Set()), y = q(!1), b = q(!1), _ = ct({ rows: [], total: 0 }), g = q(!1), C = q(!1), I = q(0), M = A(() => o.loading || g.value), L = A(
      () => o.error || (C.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), j = (Y) => Y.toLocaleString(o.locale), x = (Y) => Y[o.rowKey], D = A(
      () => o.columns.filter((Y) => Y.filterable !== !1)
    ), ee = A((Y) => {
      const z = {
        locale: o.locale,
        search: a.value.search ? p.value : "",
        sort: a.value.sort ? m.value : [],
        filters: a.value.filters ? { ...f.value } : {}
      };
      return Y && Y.search === z.search && Y.locale === z.locale && JSON.stringify(Y.sort) === JSON.stringify(z.sort) && JSON.stringify(Y.filters) === JSON.stringify(z.filters) ? Y : z;
    }), U = A(() => [...o.sizes].sort((Y, z) => Y - z)), re = A(() => a.value.pagination ? d.value : 0);
    fe(
      [ee, re],
      () => {
        u.value = 1, h.value.clear();
      },
      { flush: "sync" }
    ), fe(
      () => o.sizes,
      (Y) => {
        Y.includes(d.value) || (d.value = Y[0]);
      }
    ), fe(
      () => a.value.selection,
      () => i.value = []
    ), fe(
      () => a.value.multiSort,
      (Y) => {
        Y || (m.value = m.value.slice(0, 1));
      }
    );
    const V = A(
      () => o.loadPage ? _.value.rows : ew(o.rows, o.columns, ee.value)
    ), T = A(
      () => o.loadPage ? _.value.total : V.value.length
    ), E = A(
      () => re.value ? Math.max(1, Math.ceil(T.value / re.value)) : 1
    );
    fe([u], () => h.value.clear()), fe(E, (Y) => {
      u.value > Y && (u.value = Y);
    });
    const F = A(
      () => o.loadPage ? V.value : tw(V.value, u.value, re.value)
    );
    fe(F, (Y) => l("visible", Y), { immediate: !0 }), fe(
      [() => o.loadPage, ee, u, re, I],
      async ([Y, z, O, ke], vt, Bo) => {
        if (g.value = !1, C.value = !1, !Y) return;
        const Un = new AbortController();
        Bo(() => Un.abort()), g.value = !0;
        try {
          const Hn = await Y(
            {
              ...z,
              sort: JSON.parse(JSON.stringify(z.sort)),
              filters: JSON.parse(JSON.stringify(z.filters)),
              page: O,
              size: ke
            },
            Un.signal
          );
          if (Un.signal.aborted) return;
          if (!Array.isArray(Hn.rows) || !Number.isSafeInteger(Hn.total) || Hn.total < 0)
            throw Error("Invalid page");
          _.value = Hn, l("loaded", Hn.total);
        } catch (Hn) {
          Un.signal.aborted || (C.value = !0, l("load-error", Hn));
        } finally {
          Un.signal.aborted || (g.value = !1);
        }
      },
      { immediate: !0 }
    );
    function R() {
      I.value++, l("retry");
    }
    const J = A(() => new Set(i.value)), G = A(
      () => F.value.filter((Y) => J.value.has(x(Y))).length
    );
    function he(Y) {
      const z = new Set(i.value);
      for (const O of F.value)
        Y ? z.add(x(O)) : z.delete(x(O));
      i.value = [...z];
    }
    function xe(Y, z) {
      const O = x(Y);
      i.value = a.value.selection === "single" ? [O] : z ? [...i.value, O] : i.value.filter((ke) => ke !== O);
    }
    function Be(Y) {
      h.value.has(Y) ? h.value.delete(Y) : h.value.add(Y);
    }
    const qe = A(
      () => o.storageKey && a.value.persist ? "ck:table:1:" + o.storageKey : null
    ), $e = q(!0);
    function Ne() {
      try {
        return qe.value ? JSON.parse(localStorage.getItem(qe.value)) : null;
      } catch {
        return $e.value = !1, null;
      }
    }
    const Se = Ne();
    o.sizes.includes(Se == null ? void 0 : Se.size) && (d.value = Se.size);
    const me = q(Ll(o.columns, Se));
    fe(qe, () => {
      $e.value = !0;
      const Y = Ne();
      me.value = Ll(o.columns, Y), d.value = o.sizes.includes(Y == null ? void 0 : Y.size) ? Y.size : o.sizes[0];
    }), fe(
      () => o.columns,
      (Y) => me.value = Ll(Y, me.value)
    );
    const Ie = q(!1);
    fe(
      [me, d, Ie],
      ([Y, z, O]) => {
        if (qe.value && !O)
          try {
            localStorage.setItem(qe.value, JSON.stringify({ ...Y, size: z })), $e.value = !0;
          } catch {
            $e.value = !1;
          }
      },
      { deep: !0 }
    );
    const Ke = A(
      () => ["density", "hide", "reorder", "pin"].some((Y) => a.value[Y])
    ), je = A(() => new Map(o.columns.map((Y) => [Y.key, Y]))), S = A(() => a.value.pin ? me.value.pin : null), k = A(() => (a.value.reorder ? me.value.order : [...je.value.keys()]).filter((z) => !a.value.hide || !me.value.hidden.includes(z)).map((z) => je.value.get(z)).sort((z, O) => +(O.key === S.value) - +(z.key === S.value))), B = A(() => k.value.map((Y) => Y.key)), Q = A(() => a.value.csv || a.value.sort && a.value.multiSort && !n.sortTools), Z = A(
      () => +!!a.value.selection + +!!a.value.details + +!!a.value.actions
    ), X = A(() => {
      const Y = a.value.reorder ? me.value.order : [...je.value.keys()];
      return S.value ? [S.value, ...Y.filter((z) => z !== S.value)] : Y;
    });
    function ce(Y, z) {
      const O = [...X.value];
      !O[Y + z] || O[Y] === S.value || O[Y + z] === S.value || (O.splice(Y + z, 0, ...O.splice(Y, 1)), me.value.order = O);
    }
    function ue(Y) {
      Y.some((z) => je.value.has(z)) && (me.value.hidden = me.value.order.filter((z) => !Y.includes(z)), me.value.hidden.includes(S.value) && (me.value.pin = null));
    }
    function ae() {
      me.value = Ll(o.columns), d.value = o.sizes[0];
    }
    function te(Y) {
      return a.value.resize ? me.value.widths[Y.key] : Y.width || 150;
    }
    function be(Y, z) {
      me.value.widths[Y.key] = Math.max(100, Math.min(600, z));
    }
    function de(Y) {
      return getComputedStyle(Y).direction === "rtl";
    }
    function we(Y, z) {
      const O = Y.currentTarget, ke = de(O) ? -1 : 1, vt = te(z), Bo = Y.clientX;
      O.setPointerCapture(Y.pointerId), Ie.value = !0, O.onpointermove = (Un) => be(z, vt + ke * (Un.clientX - Bo)), O.onlostpointercapture = () => {
        O.onpointermove = null, Ie.value = !1;
      };
    }
    function ye(Y) {
      return ee.value.sort.find((z) => z.key === Y.key);
    }
    function W() {
      m.value = [];
    }
    function le(Y, z) {
      m.value = nw(
        m.value,
        Y.key,
        a.value.multiSort && (z.shiftKey || s.value)
      );
    }
    function se() {
      const Y = ow(
        o.loadPage ? F.value : V.value,
        k.value.filter((O) => O.exportable !== !1)
      ), z = document.createElement("a");
      z.href = URL.createObjectURL(
        new Blob([Y], { type: "text/csv;charset=utf-8" })
      ), z.download = o.title + ".csv", z.click(), setTimeout(() => URL.revokeObjectURL(z.href), 1e3);
    }
    const ge = q(), Oe = q(!1), Re = q(""), Me = q(!1), Qe = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, ot = A(
      () => o.views.includes(Re.value) ? Re.value : Oe.value && o.views.includes("cards") ? "cards" : o.views[0] || "table"
    );
    let ze;
    Ge(() => {
      o.views.length > 1 && (ze = new ResizeObserver(
        ([Y]) => Oe.value = Y.contentRect.width < 580
      ), ze.observe(ge.value));
    }), At(() => ze == null ? void 0 : ze.disconnect());
    const ut = A(() => o.imageKey && a.value.images !== !1), jt = q("");
    return (Y, z) => (w(), $("section", {
      ref_key: "host",
      ref: ge,
      class: lt(["dt", { "dt-more": Me.value }]),
      "data-view": ot.value,
      "data-density": a.value.density ? me.value.density : "normal"
    }, [
      H("div", Dw, [
        H("h2", null, oe(e.title), 1),
        e.views.length > 1 ? (w(), $("div", Lw, [
          (w(!0), $(pe, null, Ve(e.views, (O) => (w(), $("button", {
            type: "button",
            key: O,
            title: Qe[O][0],
            "aria-label": Qe[O][0],
            "aria-pressed": ot.value === O,
            onClick: (ke) => Re.value = O
          }, [
            N(Ue, {
              name: Qe[O][1],
              size: 17
            }, null, 8, ["name"]),
            H("span", null, oe(Qe[O][0]), 1)
          ], 8, Vw))), 128))
        ])) : ne("", !0),
        a.value.sort && a.value.multiSort && ot.value === "table" ? ie(Y.$slots, "sortTools", {
          key: 1,
          clear: W,
          orders: ee.value.sort
        }) : ne("", !0),
        ie(Y.$slots, "toolbar")
      ]),
      a.value.search || a.value.filters || Ke.value || a.value.csv || a.value.multiSort && a.value.sort ? (w(), $("div", Bw, [
        a.value.search ? (w(), K(aw, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: p.value,
          "onUpdate:modelValue": z[0] || (z[0] = (O) => p.value = O),
          label: "جست‌وجو در " + e.title
        }, {
          default: P(() => [
            N(Ue, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["clear-label", "delay", "modelValue", "label"])) : ne("", !0),
        a.value.filters ? (w(), K(et, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": b.value,
          onClick: z[1] || (z[1] = (O) => {
            b.value = !b.value, y.value = !1, Me.value = !1;
          })
        }, {
          default: P(() => [
            N(Ue, {
              name: "funnel",
              size: 16
            }),
            z[19] || (z[19] = _e("فیلتر ", -1)),
            Object.keys(f.value).length ? (w(), $("span", Nw, oe(j(Object.keys(f.value).length)), 1)) : ne("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : ne("", !0),
        Q.value ? (w(), $("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": Me.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: z[2] || (z[2] = (O) => {
            Me.value = !Me.value, y.value = !1, b.value = !1;
          })
        }, [
          N(Ue, { name: "ellipsis" })
        ], 8, jw)) : ne("", !0),
        a.value.sort && a.value.multiSort && !Y.$slots.sortTools ? St((w(), K(et, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": s.value,
          size: "sm",
          variant: s.value ? "soft" : "outline",
          onClick: z[3] || (z[3] = (O) => s.value = !s.value)
        }, {
          default: P(() => [
            N(Ue, {
              name: "list-filter",
              size: 16
            }),
            z[20] || (z[20] = _e("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [qt, Me.value]
        ]) : ne("", !0),
        Ke.value ? St((w(), K(et, {
          key: 4,
          class: lt({ "dt-extra": Q.value }),
          size: "sm",
          variant: "outline",
          "aria-expanded": y.value,
          onClick: z[4] || (z[4] = (O) => {
            y.value = !y.value, b.value = !1;
          })
        }, {
          default: P(() => [
            N(Ue, {
              name: "sliders-horizontal",
              size: 16
            }),
            z[21] || (z[21] = _e("نمایش", -1))
          ]),
          _: 1
        }, 8, ["class", "aria-expanded"])), [
          [qt, Me.value || !Q.value]
        ]) : ne("", !0),
        a.value.csv ? St((w(), K(et, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: M.value || !!L.value || !F.value.length,
          onClick: se
        }, {
          default: P(() => [
            N(Ue, {
              name: "download",
              size: 16
            }),
            _e(oe(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [qt, Me.value]
        ]) : ne("", !0)
      ])) : ne("", !0),
      a.value.filters ? (w(), K(qw, {
        key: 1,
        modelValue: b.value,
        "onUpdate:modelValue": z[5] || (z[5] = (O) => b.value = O),
        columns: D.value,
        filters: f.value,
        onApply: z[6] || (z[6] = (O) => f.value = O)
      }, null, 8, ["modelValue", "columns", "filters"])) : ne("", !0),
      y.value ? ie(Y.$slots, "displaySettings", {
        key: 2,
        pinned: S.value,
        ordered: X.value,
        shown: B.value,
        choose: ue,
        prefs: me.value,
        features: a.value,
        move: ce,
        reset: ae,
        saved: $e.value,
        close: () => y.value = !1
      }, () => [
        N(wr, {
          drawer: "",
          title: "تنظیمات نمایش",
          "model-value": !0,
          "onUpdate:modelValue": z[9] || (z[9] = (O) => y.value = !1)
        }, {
          default: P(() => [
            H("div", Uw, [
              a.value.density ? (w(), $("label", Hw, [
                z[23] || (z[23] = _e("تراکم ردیف‌ها ", -1)),
                N(Co, null, {
                  default: P(() => [
                    St(H("select", {
                      "aria-label": "تراکم ردیف‌ها",
                      "onUpdate:modelValue": z[7] || (z[7] = (O) => me.value.density = O)
                    }, [...z[22] || (z[22] = [
                      H("option", { value: "compact" }, "فشرده", -1),
                      H("option", { value: "normal" }, "معمولی", -1),
                      H("option", { value: "comfortable" }, "باز", -1)
                    ])], 512), [
                      [ll, me.value.density]
                    ])
                  ]),
                  _: 1
                })
              ])) : ne("", !0),
              a.value.hide || a.value.reorder || a.value.pin ? (w(), $("strong", Kw, "چیدمان ستون‌ها")) : ne("", !0),
              a.value.hide || a.value.reorder || a.value.pin ? (w(), K(cv, {
                key: 2,
                tag: "div",
                name: "position",
                class: "lab-positions"
              }, {
                default: P(() => [
                  (w(!0), $(pe, null, Ve(X.value, (O, ke) => (w(), $("div", {
                    key: O,
                    class: "lab-position"
                  }, [
                    a.value.hide ? (w(), K(Ma, {
                      key: 0,
                      "model-value": B.value.includes(O),
                      disabled: B.value.length === 1 && B.value.includes(O),
                      "onUpdate:modelValue": (vt) => ue(vt ? [...B.value, O] : B.value.filter((Bo) => Bo !== O))
                    }, {
                      default: P(() => [
                        _e(oe(je.value.get(O).label), 1)
                      ]),
                      _: 2
                    }, 1032, ["model-value", "disabled", "onUpdate:modelValue"])) : (w(), $("span", zw, oe(je.value.get(O).label), 1)),
                    a.value.pin ? (w(), $("button", {
                      key: 2,
                      disabled: a.value.hide && me.value.hidden.includes(O),
                      "aria-pressed": me.value.pin === O,
                      onClick: (vt) => me.value.pin = me.value.pin === O ? null : O
                    }, oe(me.value.pin === O ? "آزاد کردن" : "ثابت"), 9, Ww)) : ne("", !0),
                    a.value.reorder ? (w(), $(pe, { key: 3 }, [
                      H("button", {
                        disabled: !ke || X.value[ke - 1] === S.value,
                        "aria-label": "بالا بردن " + je.value.get(O).label,
                        onClick: (vt) => ce(ke, -1)
                      }, "↑", 8, Gw),
                      H("button", {
                        disabled: O === S.value || ke === X.value.length - 1,
                        "aria-label": "پایین بردن " + je.value.get(O).label,
                        onClick: (vt) => ce(ke, 1)
                      }, "↓", 8, Yw)
                    ], 64)) : ne("", !0)
                  ]))), 128))
                ]),
                _: 1
              })) : ne("", !0),
              $e.value ? ne("", !0) : (w(), $("p", Jw, "ذخیرهٔ محلی در دسترس نیست.")),
              H("div", Xw, [
                N(et, {
                  variant: "ghost",
                  onClick: ae
                }, {
                  default: P(() => [...z[24] || (z[24] = [
                    _e("بازنشانی نمایش", -1)
                  ])]),
                  _: 1
                }),
                N(et, {
                  onClick: z[8] || (z[8] = (O) => y.value = !1)
                }, {
                  default: P(() => [...z[25] || (z[25] = [
                    _e("پایان", -1)
                  ])]),
                  _: 1
                })
              ])
            ])
          ]),
          _: 1
        })
      ]) : ne("", !0),
      Object.keys(ee.value.filters).length ? (w(), $("div", Zw, [
        (w(!0), $(pe, null, Ve(Object.keys(ee.value.filters), (O) => {
          var ke;
          return w(), $("button", {
            type: "button",
            class: "pill",
            key: O,
            onClick: (vt) => delete f.value[O]
          }, oe((ke = je.value.get(O)) == null ? void 0 : ke.label) + " × ", 9, Qw);
        }), 128))
      ])) : ne("", !0),
      i.value.length && a.value.selection ? (w(), $("div", e1, [
        H("strong", null, oe(j(i.value.length)) + " انتخاب", 1),
        a.value.bulk && !M.value && !L.value ? ie(Y.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : ne("", !0),
        H("button", {
          type: "button",
          onClick: z[10] || (z[10] = (O) => i.value = [])
        }, "لغو انتخاب")
      ])) : ne("", !0),
      ot.value !== "table" ? (w(), $("div", t1, [
        a.value.selection === "multiple" ? (w(), $("label", n1, [
          H("input", {
            type: "checkbox",
            disabled: M.value || !!L.value || !F.value.length,
            checked: !!F.value.length && G.value === F.value.length,
            indeterminate: G.value > 0 && G.value < F.value.length,
            onChange: z[11] || (z[11] = (O) => he(O.target.checked))
          }, null, 40, o1),
          z[26] || (z[26] = _e(" انتخاب صفحه", -1))
        ])) : ne("", !0),
        a.value.sort ? (w(), K(Co, { key: 1 }, {
          default: P(() => [
            St(H("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": z[12] || (z[12] = (O) => jt.value = O),
              onChange: z[13] || (z[13] = (O) => {
                jt.value ? le(je.value.get(jt.value), O) : m.value = [], jt.value = "";
              })
            }, [
              z[27] || (z[27] = H("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (w(!0), $(pe, null, Ve(k.value.filter((O) => O.sortable !== !1), (O) => (w(), $("option", {
                key: O.key,
                value: O.key
              }, oe(O.label) + " " + oe(ye(O) ? ye(O).desc ? "↓" : "↑" : ""), 9, l1))), 128))
            ], 544), [
              [ll, jt.value]
            ])
          ]),
          _: 1
        })) : ne("", !0),
        (w(!0), $(pe, null, Ve(ee.value.sort, (O) => (w(), $("button", {
          key: O.key,
          type: "button",
          class: "pill",
          onClick: (ke) => le(je.value.get(O.key), ke)
        }, oe(je.value.get(O.key).label) + " " + oe(O.desc ? "↓" : "↑"), 9, r1))), 128)),
        ee.value.sort.length ? (w(), $("button", {
          key: 2,
          type: "button",
          onClick: z[14] || (z[14] = (O) => m.value = [])
        }, " پاک کردن ترتیب ")) : ne("", !0)
      ])) : ne("", !0),
      ot.value !== "table" && !M.value && !L.value && F.value.length ? (w(), $("div", i1, [
        (w(!0), $(pe, null, Ve(F.value, (O) => (w(), $("article", {
          onClick: (ke) => r(ke, O),
          key: x(O),
          class: lt({ "dt-chosen": J.value.has(x(O)) })
        }, [
          H("div", s1, [
            a.value.selection ? (w(), $("input", {
              key: 0,
              type: a.value.selection === "single" ? "radio" : "checkbox",
              name: v(c),
              "aria-label": "انتخاب " + x(O),
              checked: J.value.has(x(O)),
              onChange: (ke) => xe(O, ke.target.checked)
            }, null, 40, u1)) : ne("", !0),
            ut.value ? (w(), K(ru, {
              key: 1,
              src: O[e.imageKey],
              alt: O[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : ne("", !0),
            H("div", c1, [
              ie(Y.$slots, "heading", { row: O }, () => [
                H("bdi", null, oe(O[k.value[0].key]), 1)
              ])
            ]),
            a.value.actions ? ie(Y.$slots, "actions", {
              key: 2,
              row: O
            }) : ne("", !0)
          ]),
          H("dl", null, [
            (w(!0), $(pe, null, Ve(k.value.slice(1), (ke) => (w(), $("div", {
              key: ke.key
            }, [
              H("dt", null, oe(ke.label), 1),
              H("dd", null, [
                ie(Y.$slots, "cell-" + ke.key, {
                  row: O,
                  value: O[ke.key]
                }, () => [
                  H("bdi", null, oe(ke.format ? ke.format(O[ke.key]) : O[ke.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          a.value.details ? (w(), $("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": h.value.has(x(O)),
            onClick: (ke) => Be(x(O))
          }, [
            _e(oe(h.value.has(x(O)) ? "بستن جزئیات" : "جزئیات"), 1),
            N(Ue, {
              name: "chevron-down",
              size: 15
            })
          ], 8, d1)) : ne("", !0),
          a.value.details && h.value.has(x(O)) ? (w(), $("div", f1, [
            ie(Y.$slots, "details", { row: O })
          ])) : ne("", !0)
        ], 10, a1))), 128))
      ])) : ne("", !0),
      ot.value === "table" ? (w(), $("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": M.value
      }, [
        H("table", {
          "aria-label": e.title,
          class: lt({ "dt-sticky": a.value.sticky }),
          style: Kt({
            width: k.value.reduce((O, ke) => O + te(ke), Z.value * 48 + (a.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          H("colgroup", null, [
            a.value.selection ? (w(), $("col", m1)) : ne("", !0),
            a.value.details ? (w(), $("col", h1)) : ne("", !0),
            (w(!0), $(pe, null, Ve(k.value, (O) => (w(), $("col", {
              key: O.key,
              style: Kt({ width: te(O) + "px" })
            }, null, 4))), 128)),
            a.value.actions ? (w(), $("col", {
              key: 2,
              style: Kt({ width: e.actionWidth + "px" })
            }, null, 4)) : ne("", !0)
          ]),
          H("thead", null, [
            H("tr", null, [
              a.value.selection ? (w(), $("th", g1, [
                a.value.selection === "multiple" ? (w(), $("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: M.value || !!L.value || !F.value.length,
                  checked: !!F.value.length && G.value === F.value.length,
                  indeterminate: G.value > 0 && G.value < F.value.length,
                  onChange: z[15] || (z[15] = (O) => he(O.target.checked))
                }, null, 40, y1)) : (w(), $("span", b1, "انتخاب"))
              ])) : ne("", !0),
              a.value.details ? (w(), $("th", w1, [...z[28] || (z[28] = [
                H("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : ne("", !0),
              (w(!0), $(pe, null, Ve(k.value, (O) => {
                var ke;
                return w(), $("th", {
                  key: O.key,
                  scope: "col",
                  class: lt({ "dt-pin": S.value === O.key }),
                  "aria-sort": ye(O) && ((ke = ee.value.sort[0]) == null ? void 0 : ke.key) === O.key ? ye(O).desc ? "descending" : "ascending" : void 0
                }, [
                  a.value.sort && O.sortable !== !1 ? (w(), $("button", {
                    key: 0,
                    type: "button",
                    onClick: (vt) => le(O, vt),
                    title: a.value.multiSort ? "با Shift چند ستون را مرتب کنید" : O.label
                  }, [
                    ie(Y.$slots, "sortLabel", {
                      column: O,
                      order: ye(O),
                      rank: ee.value.sort.indexOf(ye(O)) + 1,
                      multi: s.value && a.value.multiSort
                    }, () => [
                      _e(oe(O.label) + " ", 1),
                      H("span", null, oe(ye(O) ? ye(O).desc ? "↓" : "↑" : "") + oe(ye(O) && m.value.length > 1 ? j(m.value.indexOf(ye(O)) + 1) : ""), 1)
                    ])
                  ], 8, _1)) : (w(), $(pe, { key: 1 }, [
                    _e(oe(O.label), 1)
                  ], 64)),
                  a.value.resize && O.resizable !== !1 ? (w(), $("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + O.label,
                    "aria-valuenow": te(O),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Ze((vt) => we(vt, O), ["prevent"]),
                    onKeydown: [
                      yt(Ze((vt) => be(O, te(O) + (de(vt.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      yt(Ze((vt) => be(O, te(O) + (de(vt.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, x1)) : ne("", !0)
                ], 10, C1);
              }), 128)),
              a.value.actions ? (w(), $("th", S1, [
                H("span", null, oe(e.locale === "en" ? "Actions" : "عملیات"), 1)
              ])) : ne("", !0)
            ])
          ]),
          !M.value && !L.value ? (w(), $("tbody", k1, [
            (w(!0), $(pe, null, Ve(F.value, (O) => (w(), $(pe, {
              key: x(O)
            }, [
              H("tr", {
                onClick: (ke) => r(ke, O),
                class: lt({ "dt-chosen": J.value.has(x(O)) })
              }, [
                a.value.selection ? (w(), $("td", O1, [
                  H("input", {
                    type: a.value.selection === "single" ? "radio" : "checkbox",
                    name: v(c),
                    "aria-label": "انتخاب " + x(O),
                    checked: J.value.has(x(O)),
                    onChange: (ke) => xe(O, ke.target.checked)
                  }, null, 40, A1)
                ])) : ne("", !0),
                a.value.details ? (w(), $("td", P1, [
                  H("button", {
                    type: "button",
                    "aria-label": "جزئیات " + x(O),
                    "aria-expanded": h.value.has(x(O)),
                    onClick: (ke) => Be(x(O))
                  }, [
                    N(Ue, {
                      name: h.value.has(x(O)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, T1)
                ])) : ne("", !0),
                (w(!0), $(pe, null, Ve(k.value, (ke) => (w(), $("td", {
                  key: ke.key,
                  class: lt({ "dt-pin": S.value === ke.key })
                }, [
                  ut.value && ke.key === k.value[0].key ? (w(), K(ru, {
                    key: 0,
                    src: O[e.imageKey],
                    alt: O[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : ne("", !0),
                  ie(Y.$slots, "cell-" + ke.key, {
                    row: O,
                    value: O[ke.key]
                  }, () => [
                    H("bdi", null, oe(ke.format ? ke.format(O[ke.key]) : O[ke.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                a.value.actions ? (w(), $("td", $1, [
                  H("div", I1, [
                    ie(Y.$slots, "actions", { row: O })
                  ])
                ])) : ne("", !0)
              ], 10, E1),
              a.value.details && h.value.has(x(O)) ? (w(), $("tr", R1, [
                H("td", {
                  colspan: k.value.length + Z.value
                }, [
                  ie(Y.$slots, "details", { row: O })
                ], 8, F1)
              ])) : ne("", !0)
            ], 64))), 128))
          ])) : ne("", !0),
          M.value ? ie(Y.$slots, "loadingRows", {
            key: 1,
            columns: k.value,
            features: a.value,
            size: d.value
          }) : ne("", !0)
        ], 14, v1)
      ], 8, p1)) : ne("", !0),
      M.value ? ie(Y.$slots, "loading", {
        key: 8,
        view: ot.value,
        columns: k.value,
        features: a.value,
        photo: ut.value,
        size: d.value
      }, () => [
        H("div", q1, [
          N(v(Ji), { skeleton: "" }),
          N(v(Ji))
        ])
      ]) : L.value ? (w(), $("div", M1, [
        ie(Y.$slots, "failure", {
          error: L.value,
          retry: R
        }, () => [
          N(v(Kr), { tone: "danger" }, {
            default: P(() => [
              _e(oe(L.value), 1)
            ]),
            _: 1
          }),
          N(et, {
            size: "sm",
            onClick: R
          }, {
            default: P(() => [...z[29] || (z[29] = [
              _e("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : F.value.length ? ne("", !0) : (w(), $("div", D1, [
        N(v(Bd), { title: "نتیجه‌ای پیدا نشد" }, {
          default: P(() => [
            p.value || Object.keys(ee.value.filters).length ? (w(), K(et, {
              key: 0,
              variant: "soft",
              onClick: z[16] || (z[16] = (O) => {
                f.value = {}, p.value = "";
              })
            }, {
              default: P(() => [
                _e(oe(p.value && !Object.keys(ee.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : ne("", !0)
          ]),
          _: 1
        })
      ])),
      a.value.pagination ? (w(), $("div", L1, [
        a.value.size ? (w(), $("label", V1, [
          z[30] || (z[30] = _e("ردیف ", -1)),
          N(Co, null, {
            default: P(() => [
              St(H("select", {
                "onUpdate:modelValue": z[17] || (z[17] = (O) => d.value = O),
                "aria-label": "تعداد ردیف"
              }, [
                (w(!0), $(pe, null, Ve(U.value, (O) => (w(), $("option", {
                  key: O,
                  value: O
                }, oe(j(O)), 9, B1))), 128))
              ], 512), [
                [ll, d.value]
              ])
            ]),
            _: 1
          })
        ])) : ne("", !0),
        H("span", N1, oe(j(T.value ? (u.value - 1) * d.value + 1 : 0)) + " تا " + oe(j(Math.min(u.value * d.value, T.value))) + " از " + oe(j(T.value)), 1),
        N(v(lw), {
          total: E.value,
          modelValue: u.value,
          "onUpdate:modelValue": z[18] || (z[18] = (O) => u.value = O),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])
      ])) : ne("", !0)
    ], 10, Mw));
  }
}, Hd = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [o, l] of t)
    n[o] = l;
  return n;
}, U1 = { class: "member-name" }, H1 = ["src"], K1 = {
  key: 1,
  "aria-hidden": "true"
}, z1 = { dir: "ltr" }, W1 = { dir: "ltr" }, G1 = { key: 1 }, Y1 = { class: "member-name profile-summary" }, J1 = ["src"], X1 = {
  key: 1,
  "aria-hidden": "true"
}, Z1 = { class: "profile-identity" }, Q1 = { dir: "ltr" }, eC = { dir: "ltr" }, tC = { class: "portrait-upload" }, nC = {
  key: 7,
  class: "profile-actions"
}, oC = { class: "remove-actions" }, Bl = "/admin/api/modules/users/members", lC = {
  __name: "users",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (V, T) => t ? V : T, o = Ld(), l = {
      pending: { label: n($t.pending, "Pending"), tone: "warning" },
      active: { label: n($t.active, "Active"), tone: "success" },
      disabled: { label: n($t.disabled, "Disabled"), tone: "danger" }
    }, r = q(!0), i = q([]), a = q(!1), s = q(0), c = q(!1), u = q(!1), d = q({});
    fe(c, (V) => {
      V || (a.value = !1, d.value.password = "", d.value.confirmation = "", delete d.value.portrait);
    });
    const p = q("");
    function f(V) {
      p.value = V instanceof Yo ? V.message : $t.loadError, o(p.value);
    }
    const m = q(re), h = q([]), y = q("profile"), b = {
      create: [
        n("افزودن کاربر", "Add user"),
        Yn.create.icon,
        Yn.create.tone
      ],
      details: [n("مشاهدهٔ نمایه", "View profile"), "eye", "info"],
      profile: [
        n("ویرایش نمایه", "Edit profile"),
        Yn.edit.icon,
        Yn.edit.tone
      ],
      approve: [n("تأیید عضویت", "Approve membership"), "check", "success"],
      activate: [n("فعال‌سازی", "Activate"), "check", "success"],
      suspend: [n("غیرفعال‌سازی", "Deactivate"), "x", "danger"],
      role: [n("تغییر نقش", "Change role"), "shield-check", "primary"],
      password: [n("تغییر رمز", "Change password"), "rotate-ccw", "warning"]
    };
    function _(V) {
      const T = ["profile"];
      return V.id === "owner" || (V.status !== "pending" && T.push("password"), h.value.length && (V.status !== "active" && T.push(V.status === "pending" ? "approve" : "activate"), V.status !== "pending" && h.value.some((E) => E.value !== V.roleId) && T.push("role")), V.status === "active" && T.push("suspend")), T;
    }
    async function g(V, T = "details") {
      if (!(u.value || !["create", "details"].includes(T) && !_(V).includes(T))) {
        if (T === "details")
          try {
            const E = await fetch(Bl + "/" + encodeURIComponent(V.id));
            await Ml(E), V = await E.json();
          } catch (E) {
            o(
              E instanceof Yo ? E.message : n($t.profileError, "Could not load profile.")
            );
            return;
          }
        r.value = !0, y.value = T, d.value = {
          name: "",
          phone: "",
          email: "",
          firstName: "",
          lastName: "",
          ...V,
          enabled: V.status === "active",
          nextRole: T === "activate" && h.value.some((E) => E.value === V.roleId) ? V.roleId : null,
          password: "",
          confirmation: ""
        }, c.value = !0;
      }
    }
    const C = A(() => d.value.id === "owner"), I = A(
      () => ["create", "approve", "activate", "role"].includes(y.value)
    ), M = A(
      () => !C.value && (d.value.status === "active" || d.value.status === "disabled" && h.value.some((V) => V.value === d.value.roleId))
    ), L = q(!1);
    async function j(V) {
      if (L.value) throw Error();
      const T = d.value;
      L.value = !0;
      try {
        if (!["image/jpeg", "image/png", "image/webp"].includes(V.type))
          throw Error();
        const E = await createImageBitmap(V);
        try {
          const F = document.createElement("canvas");
          F.width = F.height = 256;
          const R = F.getContext("2d"), J = Math.min(E.width, E.height);
          R.drawImage(
            E,
            (E.width - J) / 2,
            (E.height - J) / 2,
            J,
            J,
            0,
            0,
            256,
            256
          ), T.portrait = F.toDataURL("image/jpeg", 0.85).split(",")[1];
        } finally {
          E.close();
        }
      } catch {
        throw o(n($t.decodeError, "Cannot decode image.")), Error();
      } finally {
        L.value = !1;
      }
    }
    const x = A(() => d.value.portrait ?? d.value.thumbnail);
    async function D() {
      const V = d.value;
      if (!(u.value || L.value)) {
        u.value = !0;
        try {
          if (V.thumbnail) {
            const T = await fetch(Bl + "/" + encodeURIComponent(V.id), {
              method: "PATCH",
              headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
              body: JSON.stringify(
                V.id === "owner" ? { portrait: "" } : { portrait: "", roleId: V.roleId, status: V.status }
              )
            });
            await Ml(T), m.value = (...E) => re(...E);
          }
          V.thumbnail = "", delete V.portrait, s.value++;
        } catch (T) {
          o(
            T instanceof Yo ? T.message : n($t.removeError, "Could not remove photo.")
          );
        } finally {
          u.value = !1, a.value = !1;
        }
      }
    }
    async function ee() {
      if (u.value || L.value || y.value === "details") return;
      const { id: V, roleId: T, status: E, nextRole: F, password: R, confirmation: J, portrait: G } = d.value, he = y.value === "create", xe = d.value.name.trim(), Be = d.value.firstName.trim(), qe = d.value.lastName.trim(), $e = d.value.email.trim().toLowerCase(), Ne = d.value.phone.trim().replace(/[۰-۹٠-٩]/g, (Ke) => String(Ke.charCodeAt(0) % 16)), Se = (Ke, je) => {
        o(n(Ke, je));
      };
      if (he || y.value === "profile") {
        const Ke = he ? [Be, qe] : [xe];
        if (Ke.some((je) => !/[\p{L}]/u.test(je) || /[\p{Cc}]/u.test(je)) || he && new TextEncoder().encode(Ke.join(" ")).length > 150)
          return Se($t.nameError, "Enter a valid name.");
        if ((he || Ne) && !/^09[0-9]{9}$/.test(Ne))
          return Se($t.phoneError, "Enter 11 digits starting with 09.");
        if (he && (!/^[^@\s]+@[^@\s]+$/.test($e) || $e.length > 254))
          return Se($t.emailError, "Enter a valid email.");
      }
      if (he || y.value === "password") {
        if ([...R].length < 12 || new TextEncoder().encode(R).length > 256)
          return Se(
            $t.passwordError,
            "Use at least 12 characters and at most 256 bytes."
          );
        if (R !== J)
          return Se($t.confirmationError, "Passwords must match.");
      }
      if (I.value && !F) return;
      const me = y.value === "profile", Ie = he ? { firstName: Be, lastName: qe, email: $e, phone: Ne, password: R, confirmation: J, nextRole: F } : {
        ...C.value ? {} : { roleId: T, status: E },
        ...me ? {
          name: xe,
          phone: Ne,
          portrait: G,
          ...M.value && d.value.enabled !== (E === "active") ? { nextStatus: d.value.enabled ? "active" : "disabled" } : {}
        } : I.value ? { nextRole: F } : y.value === "password" ? { password: R, confirmation: J } : {}
      };
      u.value = !0;
      try {
        const Ke = await fetch(
          he ? Bl : Bl + "/" + encodeURIComponent(V) + (me ? "" : "/" + y.value),
          {
            method: me ? "PATCH" : "POST",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify(Ie)
          }
        );
        await Ml(Ke), m.value = (...je) => re(...je), c.value = !1;
      } catch (Ke) {
        o(
          Ke instanceof Yo ? Ke.message : n($t.saveError, "Could not save. Try again.")
        );
      } finally {
        u.value = !1;
      }
    }
    const U = A(() => [
      {
        key: "name",
        label: n("نام و نام خانوادگی", "Full name"),
        filterable: !1,
        width: 142
      },
      { key: "email", label: n("ایمیل", "Email"), filterable: !1, width: 160 },
      { key: "phone", label: n("همراه", "Phone"), filterable: !1, width: 108 },
      { key: "role", label: n("نقش", "Role"), options: i.value, width: 100 },
      {
        key: "status",
        label: n("وضعیت", "Status"),
        options: Object.entries(l).map(([V, { label: T }]) => ({
          value: V,
          label: T
        })),
        width: 110
      }
    ]);
    async function re({ page: V, size: T, search: E, sort: F, filters: R }, J) {
      const G = new URLSearchParams({ page: V, size: T, search: E });
      for (const { key: Be, desc: qe } of F)
        G.append("sort", (qe ? "-" : "") + Be);
      for (const Be of ["status", "role"])
        for (const qe of R[Be] ?? []) G.append(Be, qe);
      const he = await fetch("/admin/api/modules/users/members?" + G, {
        signal: J
      });
      await Ml(he);
      const xe = await he.json();
      return J.aborted || (i.value = xe.roles, h.value = xe.assignable || []), xe;
    }
    return (V, T) => (w(), $(pe, null, [
      N(j1, {
        error: p.value,
        onLoaded: T[1] || (T[1] = (E) => p.value = ""),
        onLoadError: f,
        class: "users-directory",
        title: n("فهرست کاربران", "User list"),
        locale: t ? "fa" : "en",
        columns: U.value,
        "storage-key": "users-directory",
        features: {
          filters: !0,
          actions: !0,
          hide: !0,
          pin: !0,
          reorder: !0,
          density: !0,
          persist: !0
        },
        "action-width": 164,
        "load-page": m.value,
        onOpen: T[2] || (T[2] = (E) => g(E))
      }, {
        toolbar: P(() => [
          N(et, {
            variant: "soft",
            tone: v(Yn).create.tone,
            onClick: T[0] || (T[0] = (E) => g({}, "create"))
          }, {
            default: P(() => [
              _e(oe(b.create[0]), 1),
              N(Ue, { name: "plus" })
            ]),
            _: 1
          }, 8, ["tone"])
        ]),
        actions: P(({ row: E }) => [
          (w(!0), $(pe, null, Ve(_(E), (F) => (w(), K(et, {
            key: F,
            size: "sm",
            variant: "soft",
            tone: b[F][2],
            "icon-label": E.id === "owner" ? n("ویرایش نمایهٔ مالک", "Edit owner profile") : b[F][0],
            title: b[F][0],
            onClick: Ze((R) => g(E, F), ["stop"])
          }, {
            icon: P(() => [
              N(Ue, {
                name: b[F][1],
                size: 16
              }, null, 8, ["name"])
            ]),
            _: 2
          }, 1032, ["tone", "icon-label", "title", "onClick"]))), 128))
        ]),
        "cell-name": P(({ row: E }) => [
          H("span", U1, [
            E.thumbnail ? (w(), $("img", {
              key: 0,
              alt: "",
              src: "data:image/jpeg;base64," + E.thumbnail
            }, null, 8, H1)) : (w(), $("span", K1, oe(Array.from(E.name || E.email)[0]), 1)),
            N(et, {
              size: "sm",
              variant: "ghost",
              tone: "info",
              "aria-label": b.details[0] + " " + E.email,
              onClick: Ze((F) => g(E, "details"), ["stop"])
            }, {
              default: P(() => [
                H("bdi", null, oe(E.name || "—"), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"])
          ])
        ]),
        "cell-email": P(({ value: E }) => [
          H("bdi", z1, oe(E), 1)
        ]),
        "cell-phone": P(({ value: E }) => [
          H("bdi", W1, oe(E || "—"), 1)
        ]),
        "cell-role": P(({ row: E }) => [
          E.id === "owner" ? (w(), K(v(rl), {
            key: 0,
            tone: "info"
          }, {
            default: P(() => [
              _e(oe(n("مالک", "Owner")), 1)
            ]),
            _: 1
          })) : (w(), $("bdi", G1, oe(E.role || "—"), 1))
        ]),
        "cell-status": P(({ value: E }) => [
          N(v(rl), {
            tone: l[E].tone
          }, {
            default: P(() => [
              _e(oe(l[E].label), 1)
            ]),
            _: 2
          }, 1032, ["tone"])
        ]),
        _: 1
      }, 8, ["error", "title", "locale", "columns", "load-page"]),
      N(wr, {
        modelValue: c.value,
        "onUpdate:modelValue": T[19] || (T[19] = (E) => c.value = E),
        title: ["profile", "details"].includes(y.value) ? n("نمایه کاربر", "User profile") : b[y.value][0],
        drawer: ""
      }, {
        default: P(() => [
          H("form", {
            class: "owner-profile",
            onSubmit: Ze(ee, ["prevent"])
          }, [
            y.value === "create" && !h.value.length && r.value ? (w(), K(v(Kr), {
              key: 0,
              dismissible: "",
              tone: "info",
              class: "role-help",
              onDismiss: T[3] || (T[3] = (E) => r.value = !1)
            }, {
              default: P(() => [
                N(Ue, {
                  name: "info",
                  size: 18
                }),
                H("span", null, oe(n(
                  "برای افزودن یا تأیید کاربر، ابتدا یک نقش قابل واگذاری در مدیریت دسترسی تعریف کنید.",
                  "Create an assignable IAM role to add or approve members."
                )), 1)
              ]),
              _: 1
            })) : ne("", !0),
            y.value === "profile" || y.value === "details" ? (w(), $(pe, { key: 1 }, [
              H("div", Y1, [
                x.value ? (w(), $("img", {
                  key: 0,
                  src: "data:image/jpeg;base64," + x.value,
                  alt: ""
                }, null, 8, J1)) : (w(), $("span", X1, oe((d.value.name || d.value.email || "—")[0]), 1)),
                H("div", Z1, [
                  H("strong", null, [
                    H("bdi", null, oe(d.value.name || "—"), 1)
                  ]),
                  H("small", null, oe(d.value.role || "—"), 1)
                ]),
                y.value === "profile" ? (w(), K(Ma, {
                  key: 2,
                  kind: "switch",
                  modelValue: d.value.enabled,
                  "onUpdate:modelValue": T[4] || (T[4] = (E) => d.value.enabled = E),
                  disabled: u.value || !M.value,
                  "aria-label": n("وضعیت کاربر", "User status")
                }, {
                  default: P(() => [
                    _e(oe(l[d.value.status === "pending" ? "pending" : d.value.enabled ? "active" : "disabled"].label), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue", "disabled", "aria-label"])) : d.value.status ? (w(), K(v(rl), {
                  key: 3,
                  tone: l[d.value.status].tone
                }, {
                  default: P(() => [
                    _e(oe(l[d.value.status].label), 1)
                  ]),
                  _: 1
                }, 8, ["tone"])) : ne("", !0)
              ]),
              y.value === "details" ? (w(), $(pe, { key: 0 }, [
                H("bdi", Q1, oe(d.value.email || "—"), 1),
                H("bdi", eC, oe(d.value.phone || "—"), 1)
              ], 64)) : ne("", !0)
            ], 64)) : y.value === "create" ? (w(), $(pe, { key: 2 }, [
              N(Ut, {
                modelValue: d.value.firstName,
                "onUpdate:modelValue": T[5] || (T[5] = (E) => d.value.firstName = E),
                label: n("نام", "First name"),
                required: "",
                maxlength: "90",
                autocomplete: "given-name"
              }, null, 8, ["modelValue", "label"]),
              N(Ut, {
                modelValue: d.value.lastName,
                "onUpdate:modelValue": T[6] || (T[6] = (E) => d.value.lastName = E),
                label: n("نام خانوادگی", "Last name"),
                required: "",
                maxlength: "90",
                autocomplete: "family-name"
              }, null, 8, ["modelValue", "label"]),
              N(Ut, {
                modelValue: d.value.email,
                "onUpdate:modelValue": T[7] || (T[7] = (E) => d.value.email = E),
                label: n("ایمیل", "Email"),
                type: "email",
                required: "",
                maxlength: "254",
                dir: "ltr",
                autocomplete: "email"
              }, null, 8, ["modelValue", "label"]),
              N(Ut, {
                modelValue: d.value.phone,
                "onUpdate:modelValue": T[8] || (T[8] = (E) => d.value.phone = E),
                label: n("شماره همراه", "Mobile"),
                type: "tel",
                required: "",
                maxlength: "11",
                dir: "ltr",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"])
            ], 64)) : (w(), $(pe, { key: 3 }, [
              H("bdi", null, oe(d.value.name || d.value.email), 1),
              H("small", null, oe(y.value === "approve" ? n(
                "با تأیید، ورود با نقش انتخابی ممکن می‌شود.",
                "Approval enables sign-in with this role."
              ) : n(
                "نشست‌های قبلی این کاربر بسته می‌شوند.",
                "Existing sessions will end."
              )), 1)
            ], 64)),
            I.value ? (w(), K(Da, {
              key: 4,
              modelValue: d.value.nextRole,
              "onUpdate:modelValue": T[9] || (T[9] = (E) => d.value.nextRole = E),
              options: h.value.filter(
                (E) => y.value !== "role" || E.value !== d.value.roleId
              ),
              "show-label": "",
              label: n("نقش", "Role"),
              grouped: !1,
              required: ""
            }, null, 8, ["modelValue", "options", "label"])) : ne("", !0),
            y.value === "password" || y.value === "create" ? (w(), $(pe, { key: 5 }, [
              N(lu, {
                modelValue: d.value.password,
                "onUpdate:modelValue": T[10] || (T[10] = (E) => d.value.password = E),
                "show-label": n("نمایش رمز", "Show password"),
                label: n("رمز جدید", "New password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"]),
              N(lu, {
                modelValue: d.value.confirmation,
                "onUpdate:modelValue": T[11] || (T[11] = (E) => d.value.confirmation = E),
                "show-label": n("نمایش تکرار رمز", "Show confirmation"),
                label: n("تکرار رمز", "Confirm password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"])
            ], 64)) : ne("", !0),
            y.value === "profile" ? (w(), $(pe, { key: 6 }, [
              N(Ut, {
                modelValue: d.value.name,
                "onUpdate:modelValue": T[12] || (T[12] = (E) => d.value.name = E),
                label: n("نام و نام خانوادگی", "Full name"),
                required: "",
                maxlength: "90",
                autocomplete: "name"
              }, null, 8, ["modelValue", "label"]),
              N(Ut, {
                modelValue: d.value.phone,
                "onUpdate:modelValue": T[13] || (T[13] = (E) => d.value.phone = E),
                label: n("شمارهٔ تماس", "Phone"),
                type: "tel",
                dir: "ltr",
                maxlength: "11",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"]),
              N(Ut, {
                modelValue: d.value.email,
                "onUpdate:modelValue": T[14] || (T[14] = (E) => d.value.email = E),
                label: n("ایمیل ورود", "Sign-in email"),
                readonly: "",
                dir: "ltr"
              }, null, 8, ["modelValue", "label"]),
              H("div", tC, [
                (w(), K(F0, {
                  key: d.value.id + s.value,
                  single: "",
                  automatic: "",
                  extensions: ".jpg,.jpeg,.png,.webp",
                  "max-m-b": 5,
                  upload: j
                })),
                x.value ? (w(), K(et, {
                  key: 0,
                  class: "remove-photo",
                  variant: "soft",
                  tone: v(Yn).delete.tone,
                  disabled: u.value || L.value,
                  size: "sm",
                  "icon-label": n("حذف تصویر", "Remove photo"),
                  onClick: T[15] || (T[15] = (E) => a.value = !0)
                }, {
                  icon: P(() => [
                    N(Ue, { name: "trash" })
                  ]),
                  _: 1
                }, 8, ["tone", "disabled", "icon-label"])) : ne("", !0)
              ])
            ], 64)) : ne("", !0),
            y.value !== "details" ? (w(), $("div", nC, [
              N(et, {
                type: "submit",
                disabled: L.value || I.value && !d.value.nextRole,
                tone: y.value === "profile" ? "success" : b[y.value][2],
                variant: y.value === "profile" ? "ghost" : "solid",
                busy: u.value
              }, {
                default: P(() => [
                  _e(oe(y.value === "profile" ? n("ذخیره", "Save") : b[y.value][0]), 1)
                ]),
                _: 1
              }, 8, ["disabled", "tone", "variant", "busy"]),
              N(et, {
                variant: "ghost",
                tone: y.value === "profile" ? "neutral" : "primary",
                disabled: u.value,
                onClick: T[16] || (T[16] = (E) => c.value = !1)
              }, {
                default: P(() => [
                  _e(oe(n("انصراف", "Cancel")), 1)
                ]),
                _: 1
              }, 8, ["tone", "disabled"])
            ])) : ne("", !0)
          ], 32),
          N(wr, {
            modelValue: a.value,
            "onUpdate:modelValue": T[18] || (T[18] = (E) => a.value = E),
            title: n("تصویر نمایه حذف شود؟", "Remove profile photo?")
          }, {
            default: P(() => [
              H("div", oC, [
                N(et, {
                  variant: "ghost",
                  onClick: T[17] || (T[17] = (E) => a.value = !1)
                }, {
                  default: P(() => [
                    _e(oe(n("انصراف", "Cancel")), 1)
                  ]),
                  _: 1
                }),
                N(et, {
                  tone: v(Yn).delete.tone,
                  busy: u.value,
                  onClick: D
                }, {
                  default: P(() => [
                    _e(oe(n("تأیید حذف", "Confirm removal")), 1)
                  ]),
                  _: 1
                }, 8, ["tone", "busy"])
              ])
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 64));
  }
}, rC = /* @__PURE__ */ Hd(lC, [["__scopeId", "data-v-5ec9cfcd"]]), iC = { class: "between" }, aC = { class: "row" }, sC = ["href"], uC = { class: "row" }, cC = ["aria-label", "aria-pressed"], dC = { class: "between catalog-top" }, fC = { key: 0 }, pC = ["aria-label", "aria-expanded"], vC = {
  __name: "Frame",
  props: /* @__PURE__ */ Ot({
    home: String,
    title: String,
    menu: String,
    brand: { default: "کاروانک" },
    lightLabel: { default: "حالت روشن" },
    darkLabel: { default: "حالت تاریک" },
    expandLabel: { default: "باز کردن فهرست" },
    collapseLabel: { default: "جمع کردن فهرست" }
  }, {
    dark: {},
    darkModifiers: {},
    rail: {},
    railModifiers: {}
  }),
  emits: /* @__PURE__ */ Ot(["toggle"], ["update:dark", "update:rail"]),
  setup(e) {
    const t = Bt(e, "dark"), n = Bt(e, "rail");
    return (o, l) => (w(), $(pe, null, [
      H("header", null, [
        H("div", iC, [
          H("div", aC, [
            H("a", {
              class: "brand",
              href: e.home
            }, oe(e.brand), 9, sC),
            l[2] || (l[2] = H("span", { class: "divider" }, null, -1)),
            H("strong", null, oe(e.title), 1),
            ie(o.$slots, "version")
          ]),
          H("div", uC, [
            ie(o.$slots, "actions"),
            H("button", {
              class: "icon outline",
              "aria-label": t.value ? e.lightLabel : e.darkLabel,
              "aria-pressed": t.value,
              onClick: l[0] || (l[0] = (r) => t.value = !t.value)
            }, [
              N(Ue, {
                name: t.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ], 8, cC)
          ])
        ])
      ]),
      H("div", {
        class: lt(["layout", { rail: n.value }])
      }, [
        H("aside", null, [
          H("div", dC, [
            n.value ? ne("", !0) : (w(), $("b", fC, oe(e.menu), 1)),
            H("button", {
              "aria-label": n.value ? e.expandLabel : e.collapseLabel,
              "aria-expanded": !n.value,
              onClick: l[1] || (l[1] = (r) => {
                n.value = !n.value, o.$emit("toggle");
              })
            }, [
              N(Ue, {
                name: "panel-right",
                size: 18
              })
            ], 8, pC)
          ]),
          ie(o.$slots, "navigation")
        ]),
        H("main", null, [
          ie(o.$slots, "default")
        ])
      ], 2)
    ], 64));
  }
}, mC = ["disabled"], hC = ["aria-current", "aria-label", "title"], gC = { key: 0 }, yC = { key: 0 }, bC = ["href", "aria-current", "title", "aria-label"], wC = { key: 0 }, CC = { class: "heading" }, _C = { class: "between page-path" }, xC = ["title", "src"], SC = {
  __name: "Panel",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (x, D) => t ? x : D, o = n("مستندات توسعه", "Developer documentation"), l = n("پیشخوان", "Dashboard"), r = /* @__PURE__ */ Object.assign({
      "./modules/users/pages/users.vue": rC
    }), i = Array.from(
      document.querySelectorAll("template[data-page]"),
      ({ dataset: x }) => ({
        ...x,
        component: r["./modules/" + x.module + "/pages/" + x.page + ".vue"]
      })
    ).filter((x) => x.component), a = [...new Set(i.map((x) => x.group))], s = q(location.hash.slice(1)), c = q(""), u = q(null), d = {
      panel: n("رابط پنل", "Panel API"),
      service: n("سرویس مستقل", "Standalone API"),
      iam: n("ارتباط بین سرویس‌ها", "Service to service"),
      identity: n("راهنمای احراز هویت", "Authentication guide")
    };
    function p(x) {
      const D = x.currentTarget.contentDocument;
      if (!D) return;
      const ee = new URL(D.URL);
      c.value = ee.pathname === "/admin/docs/identity" && ee.searchParams.get("guide") === "auth" ? d.identity : d[D.documentElement.dataset.source] || d.panel;
    }
    function f(x) {
      x.preventDefault();
      const D = u.value;
      D && D.contentWindow.location.replace(D.src);
    }
    const m = () => {
      c.value = "", s.value = location.hash.slice(1);
    };
    window.addEventListener("hashchange", m), At(() => window.removeEventListener("hashchange", m));
    const h = A(() => s.value.endsWith("/scalar")), y = A(
      () => i.find((x) => x.page === s.value.replace(/\/scalar$/, ""))
    ), b = A(() => {
      var D;
      const x = (D = y.value) == null ? void 0 : D.moduleTitle;
      return x ? n("ماژول " + x, x + " module") : l;
    }), _ = A(() => {
      var x;
      return ((x = y.value) == null ? void 0 : x.title) ?? l;
    }), g = q(localStorage.getItem("admin-theme") === "dark"), C = q(!1), I = q(!1), M = Ld();
    Vt(() => {
      document.body.classList.toggle("dark", g.value), localStorage.setItem("admin-theme", g.value ? "dark" : "light");
    });
    async function L() {
      I.value = !0;
      try {
        const x = await fetch("/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
          body: "{}"
        });
        if (x.status === 204) return location.replace("/admin");
        M(await Vd(x) || Yi.logout);
      } catch {
        M(Yi.connection);
      }
      I.value = !1;
    }
    function j() {
      location.hash = y.value.page + (h.value ? "" : "/scalar");
    }
    return (x, D) => (w(), K(vC, {
      dark: g.value,
      "onUpdate:dark": D[0] || (D[0] = (ee) => g.value = ee),
      rail: C.value,
      "onUpdate:rail": D[1] || (D[1] = (ee) => C.value = ee),
      home: "/admin",
      brand: n("کاروانک", "Carvanak"),
      title: n("پنل مدیریت", "Administration"),
      menu: n("فهرست مدیریت", "Navigation"),
      "light-label": n("حالت روشن", "Light mode"),
      "dark-label": n("حالت تاریک", "Dark mode"),
      "expand-label": n("باز کردن فهرست", "Expand navigation"),
      "collapse-label": n("جمع کردن فهرست", "Collapse navigation")
    }, {
      actions: P(() => [
        H("button", {
          type: "button",
          class: "guide sign-out",
          disabled: I.value,
          onClick: L
        }, [
          N(Ue, { name: "log-out" }),
          _e(oe(n("خروج", "Sign out")), 1)
        ], 8, mC)
      ]),
      navigation: P(() => [
        H("nav", {
          class: lt(C.value ? "mini-nav" : "catalog-nav")
        }, [
          H("a", {
            href: "/admin",
            "aria-current": y.value ? void 0 : "page",
            "aria-label": v(l),
            title: v(l)
          }, [
            N(Ue, {
              name: "layout-dashboard",
              size: 17
            }),
            C.value ? ne("", !0) : (w(), $("span", gC, oe(v(l)), 1))
          ], 8, hC),
          (w(), $(pe, null, Ve(a, (ee) => (w(), $(pe, { key: ee }, [
            C.value ? ne("", !0) : (w(), $("h3", yC, oe(ee), 1)),
            (w(!0), $(pe, null, Ve(v(i).filter((U) => U.group === ee), (U) => (w(), $("a", {
              key: U.page,
              href: "#" + U.page,
              "aria-current": y.value === U ? "page" : void 0,
              title: U.title,
              "aria-label": U.title
            }, [
              N(Ue, {
                name: U.icon,
                size: 17
              }, null, 8, ["name"]),
              C.value ? ne("", !0) : (w(), $("span", wC, oe(U.title), 1))
            ], 8, bC))), 128))
          ], 64))), 64))
        ], 2)
      ]),
      default: P(() => [
        H("div", CC, [
          H("h1", null, oe(b.value), 1)
        ]),
        H("div", _C, [
          N(v(Nd), {
            label: n("مسیر صفحه", "Breadcrumb"),
            items: [
              { text: n("پنل مدیریت", "Administration"), href: "/admin" },
              ...y.value && h.value ? [
                { text: _.value, href: "#" + y.value.page },
                { text: v(o), href: "#" + y.value.page + "/scalar", onClick: f },
                { text: c.value || d.panel }
              ] : [{ text: _.value }]
            ]
          }, null, 8, ["label", "items"]),
          y.value ? (w(), K(et, {
            key: 0,
            size: "sm",
            tone: "info",
            variant: "soft",
            onClick: j
          }, {
            default: P(() => [
              _e(oe(h.value ? n("بازگشت", "Back") : v(o)), 1),
              N(Ue, {
                name: h.value ? "chevron-left" : "clipboard-list"
              }, null, 8, ["name"])
            ]),
            _: 1
          })) : ne("", !0)
        ]),
        y.value ? (w(), $(pe, { key: 0 }, [
          h.value ? (w(), $("iframe", {
            key: 0,
            ref_key: "docsFrame",
            ref: u,
            onLoad: p,
            onScalarSource: p,
            title: v(o),
            src: "/admin/docs/" + encodeURIComponent(y.value.module) + "?panel=1&mode=" + (g.value ? "dark" : "light")
          }, null, 40, xC)) : (w(), K(Rr(y.value.component), {
            key: y.value.page
          }))
        ], 64)) : ne("", !0)
      ]),
      _: 1
    }, 8, ["dark", "rail", "brand", "title", "menu", "light-label", "dark-label", "expand-label", "collapse-label"]));
  }
}, kC = /* @__PURE__ */ Hd(SC, [["__scopeId", "data-v-df52840a"]]);
kv({ render: () => pt(u0, null, () => pt(kC)) }).mount(
  "#lab"
);
