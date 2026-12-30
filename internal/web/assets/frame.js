var Kd = Object.defineProperty;
var Li = (e) => {
  throw TypeError(e);
};
var zd = (e, t, n) => t in e ? Kd(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Rt = (e, t, n) => zd(e, typeof t != "symbol" ? t + "" : t, n), Wd = (e, t, n) => t.has(e) || Li("Cannot " + n);
var jo = (e, t, n) => (Wd(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Vi = (e, t, n) => t.has(e) ? Li("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Za(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Le = {}, go = [], tn = () => {
}, uu = () => !1, Cr = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Qa = (e) => e.startsWith("onUpdate:"), rt = Object.assign, ei = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Gd = Object.prototype.hasOwnProperty, Ve = (e, t) => Gd.call(e, t), _e = Array.isArray, yo = (e) => yl(e) === "[object Map]", To = (e) => yl(e) === "[object Set]", Bi = (e) => yl(e) === "[object Date]", Ae = (e) => typeof e == "function", et = (e) => typeof e == "string", Wt = (e) => typeof e == "symbol", Ue = (e) => e !== null && typeof e == "object", cu = (e) => (Ue(e) || Ae(e)) && Ae(e.then) && Ae(e.catch), du = Object.prototype.toString, yl = (e) => du.call(e), Yd = (e) => yl(e).slice(8, -1), fu = (e) => yl(e) === "[object Object]", ti = (e) => et(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Xo = /* @__PURE__ */ Za(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), _r = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, Jd = /-\w/g, Ot = _r(
  (e) => e.replace(Jd, (t) => t.slice(1).toUpperCase())
), Xd = /\B([A-Z])/g, gn = _r(
  (e) => e.replace(Xd, "-$1").toLowerCase()
), xr = _r((e) => e.charAt(0).toUpperCase() + e.slice(1)), Zo = _r(
  (e) => e ? `on${xr(e)}` : ""
), xt = (e, t) => !Object.is(e, t), Nl = (e, ...t) => {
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
  const t = et(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let Ni;
const Sr = () => Ni || (Ni = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Kt(e) {
  if (_e(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const o = e[n], l = et(o) ? nf(o) : Kt(o);
      if (l)
        for (const r in l)
          t[r] = l[r];
    }
    return t;
  } else if (et(e) || Ue(e))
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
function ot(e) {
  let t = "";
  if (et(e))
    t = e;
  else if (_e(e))
    for (let n = 0; n < e.length; n++) {
      const o = ot(e[n]);
      o && (t += o + " ");
    }
  else if (Ue(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function Ln(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !et(t) && (e.class = ot(t)), n && (e.style = Kt(n)), e;
}
const of = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", lf = /* @__PURE__ */ Za(of);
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
  let n = Bi(e), o = Bi(t);
  if (n || o)
    return n && o ? e.getTime() === t.getTime() : !1;
  if (n = Wt(e), o = Wt(t), n || o)
    return e === t;
  if (n = _e(e), o = _e(t), n || o)
    return n && o ? rf(e, t) : !1;
  if (n = Ue(e), o = Ue(t), n || o) {
    if (!n || !o)
      return !1;
    const l = Object.keys(e).length, r = Object.keys(t).length;
    if (l !== r)
      return !1;
    for (const a in e) {
      const i = e.hasOwnProperty(a), s = t.hasOwnProperty(a);
      if (i && !s || !i && s || !to(e[a], t[a]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function ni(e, t) {
  return e.findIndex((n) => to(n, t));
}
const mu = (e) => !!(e && e.__v_isRef === !0), ne = (e) => et(e) ? e : e == null ? "" : _e(e) || Ue(e) && (e.toString === du || !Ae(e.toString)) ? mu(e) ? ne(e.value) : JSON.stringify(e, hu, 2) : String(e), hu = (e, t) => mu(t) ? hu(e, t.value) : yo(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [o, l], r) => (n[Gr(o, r) + " =>"] = l, n),
    {}
  )
} : To(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Gr(n))
} : Wt(t) ? Gr(t) : Ue(t) && !_e(t) && !fu(t) ? String(t) : t, Gr = (e, t = "") => {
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
let ht;
class gu {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = ht, !t && ht && (this.index = (ht.scopes || (ht.scopes = [])).push(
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
      const n = ht;
      try {
        return ht = this, t();
      } finally {
        ht = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = ht, ht = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (ht = this.prevScope, this.prevScope = void 0);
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
function $o() {
  return ht;
}
function Io(e, t = !1) {
  ht && ht.cleanups.push(e);
}
let Ge;
const Yr = /* @__PURE__ */ new WeakSet();
class bu {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, ht && ht.active && ht.effects.push(this);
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
    this.flags |= 2, ji(this), _u(this);
    const t = Ge, n = zt;
    Ge = this, zt = !0;
    try {
      return this.fn();
    } finally {
      xu(this), Ge = t, zt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ri(t);
      this.deps = this.depsTail = void 0, ji(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Yr.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ca(this) && this.run();
  }
  get dirty() {
    return Ca(this);
  }
}
let wu = 0, Qo, el;
function Cu(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = el, el = e;
    return;
  }
  e.next = Qo, Qo = e;
}
function oi() {
  wu++;
}
function li() {
  if (--wu > 0)
    return;
  if (el) {
    let t = el;
    for (el = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Qo; ) {
    let t = Qo;
    for (Qo = void 0; t; ) {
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
    o.version === -1 ? (o === n && (n = l), ri(o), af(o)) : t = o, o.dep.activeLink = o.prevActiveLink, o.prevActiveLink = void 0, o = l;
  }
  e.deps = t, e.depsTail = n;
}
function Ca(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Su(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Su(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === il) || (e.globalVersion = il, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ca(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Ge, o = zt;
  Ge = e, zt = !0;
  try {
    _u(e);
    const l = e.fn(e._value);
    (t.version === 0 || xt(l, e._value)) && (e.flags |= 128, e._value = l, t.version++);
  } catch (l) {
    throw t.version++, l;
  } finally {
    Ge = n, zt = o, xu(e), e.flags &= -3;
  }
}
function ri(e, t = !1) {
  const { dep: n, prevSub: o, nextSub: l } = e;
  if (o && (o.nextSub = l, e.prevSub = void 0), l && (l.prevSub = o, e.nextSub = void 0), n.subs === e && (n.subs = o, !o && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      ri(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function af(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let zt = !0;
const Eu = [];
function pn() {
  Eu.push(zt), zt = !1;
}
function vn() {
  const e = Eu.pop();
  zt = e === void 0 ? !0 : e;
}
function ji(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = Ge;
    Ge = void 0;
    try {
      t();
    } finally {
      Ge = n;
    }
  }
}
let il = 0;
class sf {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Er {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Ge || !zt || Ge === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Ge)
      n = this.activeLink = new sf(Ge, this), Ge.deps ? (n.prevDep = Ge.depsTail, Ge.depsTail.nextDep = n, Ge.depsTail = n) : Ge.deps = Ge.depsTail = n, ku(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const o = n.nextDep;
      o.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = o), n.prevDep = Ge.depsTail, n.nextDep = void 0, Ge.depsTail.nextDep = n, Ge.depsTail = n, Ge.deps === n && (Ge.deps = o);
    }
    return n;
  }
  trigger(t) {
    this.version++, il++, this.notify(t);
  }
  notify(t) {
    oi();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      li();
    }
  }
}
function ku(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let o = t.deps; o; o = o.nextDep)
        ku(o);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Ql = /* @__PURE__ */ new WeakMap(), Qn = Symbol(
  ""
), _a = Symbol(
  ""
), sl = Symbol(
  ""
);
function gt(e, t, n) {
  if (zt && Ge) {
    let o = Ql.get(e);
    o || Ql.set(e, o = /* @__PURE__ */ new Map());
    let l = o.get(n);
    l || (o.set(n, l = new Er()), l.map = o, l.key = n), l.track();
  }
}
function sn(e, t, n, o, l, r) {
  const a = Ql.get(e);
  if (!a) {
    il++;
    return;
  }
  const i = (s) => {
    s && s.trigger();
  };
  if (oi(), t === "clear")
    a.forEach(i);
  else {
    const s = _e(e), c = s && ti(n);
    if (s && n === "length") {
      const u = Number(o);
      a.forEach((d, p) => {
        (p === "length" || p === sl || !Wt(p) && p >= u) && i(d);
      });
    } else
      switch ((n !== void 0 || a.has(void 0)) && i(a.get(n)), c && i(a.get(sl)), t) {
        case "add":
          s ? c && i(a.get("length")) : (i(a.get(Qn)), yo(e) && i(a.get(_a)));
          break;
        case "delete":
          s || (i(a.get(Qn)), yo(e) && i(a.get(_a)));
          break;
        case "set":
          yo(e) && i(a.get(Qn));
          break;
      }
  }
  li();
}
function uf(e, t) {
  const n = Ql.get(e);
  return n && n.get(t);
}
function so(e) {
  const t = Fe(e);
  return t === e ? t : (gt(t, "iterate", sl), Mt(e) ? t : t.map(dt));
}
function kr(e) {
  return gt(e = Fe(e), "iterate", sl), e;
}
const cf = {
  __proto__: null,
  [Symbol.iterator]() {
    return Jr(this, Symbol.iterator, dt);
  },
  concat(...e) {
    return so(this).concat(
      ...e.map((t) => _e(t) ? so(t) : t)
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
    return Uo(this, "pop");
  },
  push(...e) {
    return Uo(this, "push", e);
  },
  reduce(e, ...t) {
    return Ui(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ui(this, "reduceRight", e, t);
  },
  shift() {
    return Uo(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return rn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Uo(this, "splice", e);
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
    return Uo(this, "unshift", e);
  },
  values() {
    return Jr(this, "values", dt);
  }
};
function Jr(e, t, n) {
  const o = kr(e), l = o[t]();
  return o !== e && !Mt(e) && (l._next = l.next, l.next = () => {
    const r = l._next();
    return r.done || (r.value = n(r.value)), r;
  }), l;
}
const df = Array.prototype;
function rn(e, t, n, o, l, r) {
  const a = kr(e), i = a !== e && !Mt(e), s = a[t];
  if (s !== df[t]) {
    const d = s.apply(e, r);
    return i ? dt(d) : d;
  }
  let c = n;
  a !== e && (i ? c = function(d, p) {
    return n.call(this, dt(d), p, e);
  } : n.length > 2 && (c = function(d, p) {
    return n.call(this, d, p, e);
  }));
  const u = s.call(a, c, o);
  return i && l ? l(u) : u;
}
function Ui(e, t, n, o) {
  const l = kr(e);
  let r = n;
  return l !== e && (Mt(e) ? n.length > 3 && (r = function(a, i, s) {
    return n.call(this, a, i, s, e);
  }) : r = function(a, i, s) {
    return n.call(this, a, dt(i), s, e);
  }), l[t](r, ...o);
}
function Xr(e, t, n) {
  const o = Fe(e);
  gt(o, "iterate", sl);
  const l = o[t](...n);
  return (l === -1 || l === !1) && ai(n[0]) ? (n[0] = Fe(n[0]), o[t](...n)) : l;
}
function Uo(e, t, n = []) {
  pn(), oi();
  const o = Fe(e)[t].apply(e, n);
  return li(), vn(), o;
}
const ff = /* @__PURE__ */ Za("__proto__,__v_isRef,__isVue"), Ou = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Wt)
);
function pf(e) {
  Wt(e) || (e = String(e));
  const t = Fe(this);
  return gt(t, "has", e), t.hasOwnProperty(e);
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
    const a = _e(t);
    if (!l) {
      let s;
      if (a && (s = cf[n]))
        return s;
      if (n === "hasOwnProperty")
        return pf;
    }
    const i = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      lt(t) ? t : o
    );
    if ((Wt(n) ? Ou.has(n) : ff(n)) || (l || gt(t, "get", n), r))
      return i;
    if (lt(i)) {
      const s = a && ti(n) ? i : i.value;
      return l && Ue(s) ? Sa(s) : s;
    }
    return Ue(i) ? l ? Sa(i) : Vn(i) : i;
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
      if (!Mt(o) && !Rn(o) && (r = Fe(r), o = Fe(o)), !_e(t) && lt(r) && !lt(o))
        return s || (r.value = o), !0;
    }
    const a = _e(t) && ti(n) ? Number(n) < t.length : Ve(t, n), i = Reflect.set(
      t,
      n,
      o,
      lt(t) ? t : l
    );
    return t === Fe(l) && (a ? xt(o, r) && sn(t, "set", n, o) : sn(t, "add", n, o)), i;
  }
  deleteProperty(t, n) {
    const o = Ve(t, n);
    t[n];
    const l = Reflect.deleteProperty(t, n);
    return l && o && sn(t, "delete", n, void 0), l;
  }
  has(t, n) {
    const o = Reflect.has(t, n);
    return (!Wt(n) || !Ou.has(n)) && gt(t, "has", n), o;
  }
  ownKeys(t) {
    return gt(
      t,
      "iterate",
      _e(t) ? "length" : Qn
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
const vf = /* @__PURE__ */ new Pu(), mf = /* @__PURE__ */ new Tu(), hf = /* @__PURE__ */ new Pu(!0), gf = /* @__PURE__ */ new Tu(!0), xa = (e) => e, Sl = (e) => Reflect.getPrototypeOf(e);
function yf(e, t, n) {
  return function(...o) {
    const l = this.__v_raw, r = Fe(l), a = yo(r), i = e === "entries" || e === Symbol.iterator && a, s = e === "keys" && a, c = l[e](...o), u = n ? xa : t ? er : dt;
    return !t && gt(
      r,
      "iterate",
      s ? _a : Qn
    ), {
      // iterator protocol
      next() {
        const { value: d, done: p } = c.next();
        return p ? { value: d, done: p } : {
          value: i ? [u(d[0]), u(d[1])] : u(d),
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
function El(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function bf(e, t) {
  const n = {
    get(l) {
      const r = this.__v_raw, a = Fe(r), i = Fe(l);
      e || (xt(l, i) && gt(a, "get", l), gt(a, "get", i));
      const { has: s } = Sl(a), c = t ? xa : e ? er : dt;
      if (s.call(a, l))
        return c(r.get(l));
      if (s.call(a, i))
        return c(r.get(i));
      r !== a && r.get(l);
    },
    get size() {
      const l = this.__v_raw;
      return !e && gt(Fe(l), "iterate", Qn), l.size;
    },
    has(l) {
      const r = this.__v_raw, a = Fe(r), i = Fe(l);
      return e || (xt(l, i) && gt(a, "has", l), gt(a, "has", i)), l === i ? r.has(l) : r.has(l) || r.has(i);
    },
    forEach(l, r) {
      const a = this, i = a.__v_raw, s = Fe(i), c = t ? xa : e ? er : dt;
      return !e && gt(s, "iterate", Qn), i.forEach((u, d) => l.call(r, c(u), c(d), a));
    }
  };
  return rt(
    n,
    e ? {
      add: El("add"),
      set: El("set"),
      delete: El("delete"),
      clear: El("clear")
    } : {
      add(l) {
        !t && !Mt(l) && !Rn(l) && (l = Fe(l));
        const r = Fe(this);
        return Sl(r).has.call(r, l) || (r.add(l), sn(r, "add", l, l)), this;
      },
      set(l, r) {
        !t && !Mt(r) && !Rn(r) && (r = Fe(r));
        const a = Fe(this), { has: i, get: s } = Sl(a);
        let c = i.call(a, l);
        c || (l = Fe(l), c = i.call(a, l));
        const u = s.call(a, l);
        return a.set(l, r), c ? xt(r, u) && sn(a, "set", l, r) : sn(a, "add", l, r), this;
      },
      delete(l) {
        const r = Fe(this), { has: a, get: i } = Sl(r);
        let s = a.call(r, l);
        s || (l = Fe(l), s = a.call(r, l)), i && i.call(r, l);
        const c = r.delete(l);
        return s && sn(r, "delete", l, void 0), c;
      },
      clear() {
        const l = Fe(this), r = l.size !== 0, a = l.clear();
        return r && sn(
          l,
          "clear",
          void 0,
          void 0
        ), a;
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
    Ve(n, l) && l in o ? n : o,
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
function Ef(e) {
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
function Sa(e) {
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
  if (!Ue(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = Ef(e);
  if (r === 0)
    return e;
  const a = l.get(e);
  if (a)
    return a;
  const i = new Proxy(
    e,
    r === 2 ? o : n
  );
  return l.set(e, i), i;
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
function ai(e) {
  return e ? !!e.__v_raw : !1;
}
function Fe(e) {
  const t = e && e.__v_raw;
  return t ? Fe(t) : e;
}
function Ea(e) {
  return !Ve(e, "__v_skip") && Object.isExtensible(e) && pu(e, "__v_skip", !0), e;
}
const dt = (e) => Ue(e) ? Vn(e) : e, er = (e) => Ue(e) ? Sa(e) : e;
function lt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function F(e) {
  return Mu(e, !1);
}
function ct(e) {
  return Mu(e, !0);
}
function Mu(e, t) {
  return lt(e) ? e : new kf(e, t);
}
class kf {
  constructor(t, n) {
    this.dep = new Er(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Fe(t), this._value = n ? t : dt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, o = this.__v_isShallow || Mt(t) || Rn(t);
    t = o ? t : Fe(t), xt(t, n) && (this._rawValue = t, this._value = o ? t : dt(t), this.dep.trigger());
  }
}
function Of(e) {
  e.dep && e.dep.trigger();
}
function v(e) {
  return lt(e) ? e.value : e;
}
function Je(e) {
  return Ae(e) ? e() : v(e);
}
const Af = {
  get: (e, t, n) => t === "__v_raw" ? e : v(Reflect.get(e, t, n)),
  set: (e, t, n, o) => {
    const l = e[t];
    return lt(l) && !lt(n) ? (l.value = n, !0) : Reflect.set(e, t, n, o);
  }
};
function Du(e) {
  return An(e) ? e : new Proxy(e, Af);
}
class Pf {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new Er(), { get: o, set: l } = t(n.track.bind(n), n.trigger.bind(n));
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
  const t = _e(e) ? new Array(e.length) : {};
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
  return lt(e) ? e : Ae(e) ? new $f(e) : Ue(e) && arguments.length > 1 ? Bu(e, t, n) : F(e);
}
function Bu(e, t, n) {
  const o = e[t];
  return lt(o) ? o : new Tf(e, t, n);
}
class If {
  constructor(t, n, o) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Er(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = il - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = o;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Ge !== this)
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
function qf(e, t, n = Le) {
  const { immediate: o, deep: l, once: r, scheduler: a, augmentJob: i, call: s } = n, c = (C) => l ? C : Mt(C) || l === !1 || l === 0 ? un(C, 1) : un(C);
  let u, d, p, f, m = !1, h = !1;
  if (lt(e) ? (d = () => e.value, m = Mt(e)) : An(e) ? (d = () => c(e), m = !0) : _e(e) ? (h = !0, m = e.some((C) => An(C) || Mt(C)), d = () => e.map((C) => {
    if (lt(C))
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
    const C = d, R = l === !0 ? 1 / 0 : l;
    d = () => un(C(), R);
  }
  const y = $o(), b = () => {
    u.stop(), y && y.active && ei(y.effects, u);
  };
  if (r && t) {
    const C = t;
    t = (...R) => {
      C(...R), b();
    };
  }
  let _ = h ? new Array(e.length).fill(kl) : kl;
  const g = (C) => {
    if (!(!(u.flags & 1) || !u.dirty && !C))
      if (t) {
        const R = u.run();
        if (l || m || (h ? R.some((q, V) => xt(q, _[V])) : xt(R, _))) {
          p && p();
          const q = Jn;
          Jn = u;
          try {
            const V = [
              R,
              // pass undefined as the old value when it's changed for the first time
              _ === kl ? void 0 : h && _[0] === kl ? [] : _,
              f
            ];
            _ = R, s ? s(t, 3, V) : (
              // @ts-expect-error
              t(...V)
            );
          } finally {
            Jn = q;
          }
        }
      } else
        u.run();
  };
  return i && i(g), u = new bu(d), u.scheduler = a ? () => a(g, !1) : g, f = (C) => Ff(C, !1, u), p = u.onStop = () => {
    const C = tr.get(u);
    if (C) {
      if (s)
        s(C, 4);
      else
        for (const R of C) R();
      tr.delete(u);
    }
  }, t ? o ? g(!0) : _ = u.run() : a ? a(g.bind(null, !0), !0) : u.run(), b.pause = u.pause.bind(u), b.resume = u.resume.bind(u), b.stop = b, b;
}
function un(e, t = 1 / 0, n) {
  if (t <= 0 || !Ue(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, lt(e))
    un(e.value, t, n);
  else if (_e(e))
    for (let o = 0; o < e.length; o++)
      un(e[o], t, n);
  else if (To(e) || yo(e))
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
function bl(e, t, n, o) {
  try {
    return o ? e(...o) : e();
  } catch (l) {
    Pr(l, t, n);
  }
}
function Gt(e, t, n, o) {
  if (Ae(e)) {
    const l = bl(e, t, n, o);
    return l && cu(l) && l.catch((r) => {
      Pr(r, t, n);
    }), l;
  }
  if (_e(e)) {
    const l = [];
    for (let r = 0; r < e.length; r++)
      l.push(Gt(e[r], t, n, o));
    return l;
  }
}
function Pr(e, t, n, o = !0) {
  const l = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: a } = t && t.appContext.config || Le;
  if (t) {
    let i = t.parent;
    const s = t.proxy, c = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; i; ) {
      const u = i.ec;
      if (u) {
        for (let d = 0; d < u.length; d++)
          if (u[d](e, s, c) === !1)
            return;
      }
      i = i.parent;
    }
    if (r) {
      pn(), bl(r, null, 10, [
        e,
        s,
        c
      ]), vn();
      return;
    }
  }
  Mf(e, n, l, o, a);
}
function Mf(e, t, n, o = !0, l = !1) {
  if (l)
    throw e;
  console.error(e);
}
const St = [];
let Qt = -1;
const bo = [];
let En = null, fo = 0;
const Nu = /* @__PURE__ */ Promise.resolve();
let nr = null;
function ze(e) {
  const t = nr || Nu;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Df(e) {
  let t = Qt + 1, n = St.length;
  for (; t < n; ) {
    const o = t + n >>> 1, l = St[o], r = ul(l);
    r < e || r === e && l.flags & 2 ? t = o + 1 : n = o;
  }
  return t;
}
function ii(e) {
  if (!(e.flags & 1)) {
    const t = ul(e), n = St[St.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= ul(n) ? St.push(e) : St.splice(Df(t), 0, e), e.flags |= 1, ju();
  }
}
function ju() {
  nr || (nr = Nu.then(Hu));
}
function Lf(e) {
  _e(e) ? bo.push(...e) : En && e.id === -1 ? En.splice(fo + 1, 0, e) : e.flags & 1 || (bo.push(e), e.flags |= 1), ju();
}
function Hi(e, t, n = Qt + 1) {
  for (; n < St.length; n++) {
    const o = St[n];
    if (o && o.flags & 2) {
      if (e && o.id !== e.uid)
        continue;
      St.splice(n, 1), n--, o.flags & 4 && (o.flags &= -2), o(), o.flags & 4 || (o.flags &= -2);
    }
  }
}
function Uu(e) {
  if (bo.length) {
    const t = [...new Set(bo)].sort(
      (n, o) => ul(n) - ul(o)
    );
    if (bo.length = 0, En) {
      En.push(...t);
      return;
    }
    for (En = t, fo = 0; fo < En.length; fo++) {
      const n = En[fo];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    En = null, fo = 0;
  }
}
const ul = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Hu(e) {
  try {
    for (Qt = 0; Qt < St.length; Qt++) {
      const t = St[Qt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), bl(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Qt < St.length; Qt++) {
      const t = St[Qt];
      t && (t.flags &= -2);
    }
    Qt = -1, St.length = 0, Uu(), nr = null, (St.length || bo.length) && Hu();
  }
}
let ft = null, Ku = null;
function or(e) {
  const t = ft;
  return ft = e, Ku = e && e.type.__scopeId || null, t;
}
function T(e, t = ft, n) {
  if (!t || e._n)
    return e;
  const o = (...l) => {
    o._d && ar(-1);
    const r = or(t);
    let a;
    try {
      a = e(...l);
    } finally {
      or(r), o._d && ar(1);
    }
    return a;
  };
  return o._n = !0, o._c = !0, o._d = !0, o;
}
function Et(e, t) {
  if (ft === null)
    return e;
  const n = Dr(ft), o = e.dirs || (e.dirs = []);
  for (let l = 0; l < t.length; l++) {
    let [r, a, i, s = Le] = t[l];
    r && (Ae(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && un(a), o.push({
      dir: r,
      instance: n,
      value: a,
      oldValue: void 0,
      arg: i,
      modifiers: s
    }));
  }
  return e;
}
function Kn(e, t, n, o) {
  const l = e.dirs, r = t && t.dirs;
  for (let a = 0; a < l.length; a++) {
    const i = l[a];
    r && (i.oldValue = r[a].value);
    let s = i.dir[o];
    s && (pn(), Gt(s, n, 8, [
      e.el,
      i,
      e,
      t
    ]), vn());
  }
}
const zu = Symbol("_vte"), Vf = (e) => e.__isTeleport, tl = (e) => e && (e.disabled || e.disabled === ""), Ki = (e) => e && (e.defer || e.defer === ""), zi = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Wi = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, ka = (e, t) => {
  const n = e && e.to;
  return et(n) ? t ? t(n) : null : n;
}, Wu = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, o, l, r, a, i, s, c) {
    const {
      mc: u,
      pc: d,
      pbc: p,
      o: { insert: f, querySelector: m, createText: h, createComment: y }
    } = c, b = tl(t.props);
    let { shapeFlag: _, children: g, dynamicChildren: C } = t;
    if (e == null) {
      const R = t.el = h(""), q = t.anchor = h("");
      f(R, n, o), f(q, n, o);
      const V = (S, M) => {
        _ & 16 && u(
          g,
          S,
          M,
          l,
          r,
          a,
          i,
          s
        );
      }, N = () => {
        const S = t.target = ka(t.props, m), M = Gu(S, t, h, f);
        S && (a !== "svg" && zi(S) ? a = "svg" : a !== "mathml" && Wi(S) && (a = "mathml"), l && l.isCE && (l.ce._teleportTargets || (l.ce._teleportTargets = /* @__PURE__ */ new Set())).add(S), b || (V(S, M), jl(t, !1)));
      };
      b && (V(n, q), jl(t, !0)), Ki(t.props) ? (t.el.__isMounted = !1, Ct(() => {
        N(), delete t.el.__isMounted;
      }, r)) : N();
    } else {
      if (Ki(t.props) && e.el.__isMounted === !1) {
        Ct(() => {
          Wu.process(
            e,
            t,
            n,
            o,
            l,
            r,
            a,
            i,
            s,
            c
          );
        }, r);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const R = t.anchor = e.anchor, q = t.target = e.target, V = t.targetAnchor = e.targetAnchor, N = tl(e.props), S = N ? n : q, M = N ? R : V;
      if (a === "svg" || zi(q) ? a = "svg" : (a === "mathml" || Wi(q)) && (a = "mathml"), C ? (p(
        e.dynamicChildren,
        C,
        S,
        l,
        r,
        a,
        i
      ), pi(e, t, !0)) : s || d(
        e,
        t,
        S,
        M,
        l,
        r,
        a,
        i,
        !1
      ), b)
        N ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Ol(
          t,
          n,
          R,
          c,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const Q = t.target = ka(
          t.props,
          m
        );
        Q && Ol(
          t,
          Q,
          null,
          c,
          0
        );
      } else N && Ol(
        t,
        q,
        V,
        c,
        1
      );
      jl(t, b);
    }
  },
  remove(e, t, n, { um: o, o: { remove: l } }, r) {
    const {
      shapeFlag: a,
      children: i,
      anchor: s,
      targetStart: c,
      targetAnchor: u,
      target: d,
      props: p
    } = e;
    if (d && (l(c), l(u)), r && l(s), a & 16) {
      const f = r || !tl(p);
      for (let m = 0; m < i.length; m++) {
        const h = i[m];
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
  move: Ol,
  hydrate: Bf
};
function Ol(e, t, n, { o: { insert: o }, m: l }, r = 2) {
  r === 0 && o(e.targetAnchor, t, n);
  const { el: a, anchor: i, shapeFlag: s, children: c, props: u } = e, d = r === 2;
  if (d && o(a, t, n), (!d || tl(u)) && s & 16)
    for (let p = 0; p < c.length; p++)
      l(
        c[p],
        t,
        n,
        2
      );
  d && o(i, t, n);
}
function Bf(e, t, n, o, l, r, {
  o: { nextSibling: a, parentNode: i, querySelector: s, insert: c, createText: u }
}, d) {
  function p(h, y, b, _) {
    y.anchor = d(
      a(h),
      y,
      i(h),
      n,
      o,
      l,
      r
    ), y.targetStart = b, y.targetAnchor = _;
  }
  const f = t.target = ka(
    t.props,
    s
  ), m = tl(t.props);
  if (f) {
    const h = f._lpa || f.firstChild;
    if (t.shapeFlag & 16)
      if (m)
        p(
          e,
          t,
          h,
          h && a(h)
        );
      else {
        t.anchor = a(e);
        let y = h;
        for (; y; ) {
          if (y && y.nodeType === 8) {
            if (y.data === "teleport start anchor")
              t.targetStart = y;
            else if (y.data === "teleport anchor") {
              t.targetAnchor = y, f._lpa = t.targetAnchor && a(t.targetAnchor);
              break;
            }
          }
          y = a(y);
        }
        t.targetAnchor || Gu(f, t, u, c), d(
          h && a(h),
          t,
          f,
          n,
          o,
          l,
          r
        );
      }
    jl(t, m);
  } else m && t.shapeFlag & 16 && p(e, t, e, a(e));
  return t.anchor && a(t.anchor);
}
const si = Wu;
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
const Xn = Symbol("_leaveCb"), Al = Symbol("_enterCb");
function Nf() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return We(() => {
    e.isMounted = !0;
  }), $t(() => {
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
function Oa(e, t, n, o, l) {
  const {
    appear: r,
    mode: a,
    persisted: i = !1,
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
  } = t, C = String(e.key), R = Uf(n, e), q = (S, M) => {
    S && Gt(
      S,
      o,
      9,
      M
    );
  }, V = (S, M) => {
    const Q = M[1];
    q(S, M), _e(S) ? S.every((U) => U.length <= 1) && Q() : S.length <= 1 && Q();
  }, N = {
    mode: a,
    persisted: i,
    beforeEnter(S) {
      let M = s;
      if (!n.isMounted)
        if (r)
          M = y || s;
        else
          return;
      S[Xn] && S[Xn](
        !0
        /* cancelled */
      );
      const Q = R[C];
      Q && po(e, Q) && Q.el[Xn] && Q.el[Xn](), q(M, [S]);
    },
    enter(S) {
      let M = c, Q = u, U = d;
      if (!n.isMounted)
        if (r)
          M = b || c, Q = _ || u, U = g || d;
        else
          return;
      let re = !1;
      const oe = S[Al] = (D) => {
        re || (re = !0, D ? q(U, [S]) : q(Q, [S]), N.delayedLeave && N.delayedLeave(), S[Al] = void 0);
      };
      M ? V(M, [S, oe]) : oe();
    },
    leave(S, M) {
      const Q = String(e.key);
      if (S[Al] && S[Al](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return M();
      q(p, [S]);
      let U = !1;
      const re = S[Xn] = (oe) => {
        U || (U = !0, M(), oe ? q(h, [S]) : q(m, [S]), S[Xn] = void 0, R[Q] === e && delete R[Q]);
      };
      R[Q] = e, f ? V(f, [S, re]) : re();
    },
    clone(S) {
      return Oa(
        S,
        t,
        n,
        o
      );
    }
  };
  return N;
}
function cl(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, cl(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function Yu(e, t = !1, n) {
  let o = [], l = 0;
  for (let r = 0; r < e.length; r++) {
    let a = e[r];
    const i = n == null ? a.key : String(n) + String(a.key != null ? a.key : r);
    a.type === ve ? (a.patchFlag & 128 && l++, o = o.concat(
      Yu(a.children, t, i)
    )) : (t || a.type !== Yt) && o.push(i != null ? qn(a, { key: i }) : a);
  }
  if (l > 1)
    for (let r = 0; r < o.length; r++)
      o[r].patchFlag = -2;
  return o;
}
// @__NO_SIDE_EFFECTS__
function me(e, t) {
  return Ae(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    rt({ name: e.name }, t, { setup: e })
  ) : e;
}
function Tr() {
  const e = it();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Ju(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const lr = /* @__PURE__ */ new WeakMap();
function nl(e, t, n, o, l = !1) {
  if (_e(e)) {
    e.forEach(
      (m, h) => nl(
        m,
        t && (_e(t) ? t[h] : t),
        n,
        o,
        l
      )
    );
    return;
  }
  if (wo(o) && !l) {
    o.shapeFlag & 512 && o.type.__asyncResolved && o.component.subTree.component && nl(e, t, n, o.component.subTree);
    return;
  }
  const r = o.shapeFlag & 4 ? Dr(o.component) : o.el, a = l ? null : r, { i, r: s } = e, c = t && t.r, u = i.refs === Le ? i.refs = {} : i.refs, d = i.setupState, p = Fe(d), f = d === Le ? uu : (m) => Ve(p, m);
  if (c != null && c !== s) {
    if (Gi(t), et(c))
      u[c] = null, f(c) && (d[c] = null);
    else if (lt(c)) {
      c.value = null;
      const m = t;
      m.k && (u[m.k] = null);
    }
  }
  if (Ae(s))
    bl(s, i, 12, [a, u]);
  else {
    const m = et(s), h = lt(s);
    if (m || h) {
      const y = () => {
        if (e.f) {
          const b = m ? f(s) ? d[s] : u[s] : s.value;
          if (l)
            _e(b) && ei(b, r);
          else if (_e(b))
            b.includes(r) || b.push(r);
          else if (m)
            u[s] = [r], f(s) && (d[s] = u[s]);
          else {
            const _ = [r];
            s.value = _, e.k && (u[e.k] = _);
          }
        } else m ? (u[s] = a, f(s) && (d[s] = a)) : h && (s.value = a, e.k && (u[e.k] = a));
      };
      if (a) {
        const b = () => {
          y(), lr.delete(e);
        };
        b.id = -1, lr.set(e, b), Ct(b, n);
      } else
        Gi(e), y();
    }
  }
}
function Gi(e) {
  const t = lr.get(e);
  t && (t.flags |= 8, lr.delete(e));
}
Sr().requestIdleCallback;
Sr().cancelIdleCallback;
const wo = (e) => !!e.type.__asyncLoader, Xu = (e) => e.type.__isKeepAlive;
function ui(e, t) {
  Zu(e, "a", t);
}
function ci(e, t) {
  Zu(e, "da", t);
}
function Zu(e, t, n = yt) {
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
  Pt(() => {
    ei(o[t], l);
  }, n);
}
function $r(e, t, n = yt, o = !1) {
  if (n) {
    const l = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...a) => {
      pn();
      const i = _l(n), s = Gt(t, n, e, a);
      return i(), vn(), s;
    });
    return o ? l.unshift(r) : l.push(r), r;
  }
}
const yn = (e) => (t, n = yt) => {
  (!pl || e === "sp") && $r(e, (...o) => t(...o), n);
}, Qu = yn("bm"), We = yn("m"), Ir = yn(
  "bu"
), Fn = yn("u"), $t = yn(
  "bum"
), Pt = yn("um"), Kf = yn(
  "sp"
), zf = yn("rtg"), Wf = yn("rtc");
function Gf(e, t = yt) {
  $r("ec", e, t);
}
const Yf = "components", ec = Symbol.for("v-ndc");
function Rr(e) {
  return et(e) ? Jf(Yf, e, !1) || e : e || ec;
}
function Jf(e, t, n = !0, o = !1) {
  const l = ft || yt;
  if (l) {
    const r = l.type;
    {
      const i = Dp(
        r,
        !1
      );
      if (i && (i === t || i === Ot(t) || i === xr(Ot(t))))
        return r;
    }
    const a = (
      // local registration
      // check instance[type] first which is resolved for options API
      Yi(l[e] || r[e], t) || // global registration
      Yi(l.appContext[e], t)
    );
    return !a && o ? r : a;
  }
}
function Yi(e, t) {
  return e && (e[t] || e[Ot(t)] || e[xr(Ot(t))]);
}
function Be(e, t, n, o) {
  let l;
  const r = n, a = _e(e);
  if (a || et(e)) {
    const i = a && An(e);
    let s = !1, c = !1;
    i && (s = !Mt(e), c = Rn(e), e = kr(e)), l = new Array(e.length);
    for (let u = 0, d = e.length; u < d; u++)
      l[u] = t(
        s ? c ? er(dt(e[u])) : dt(e[u]) : e[u],
        u,
        void 0,
        r
      );
  } else if (typeof e == "number") {
    l = new Array(e);
    for (let i = 0; i < e; i++)
      l[i] = t(i + 1, i, void 0, r);
  } else if (Ue(e))
    if (e[Symbol.iterator])
      l = Array.from(
        e,
        (i, s) => t(i, s, void 0, r)
      );
    else {
      const i = Object.keys(e);
      l = new Array(i.length);
      for (let s = 0, c = i.length; s < c; s++) {
        const u = i[s];
        l[s] = t(e[u], u, s, r);
      }
    }
  else
    l = [];
  return l;
}
function ae(e, t, n = {}, o, l) {
  if (ft.ce || ft.parent && wo(ft.parent) && ft.parent.ce) {
    const c = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), w(), K(
      ve,
      null,
      [j("slot", n, o && o())],
      c ? -2 : 64
    );
  }
  let r = e[t];
  r && r._c && (r._d = !1), w();
  const a = r && tc(r(n)), i = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  a && a.key, s = K(
    ve,
    {
      key: (i && !Wt(i) ? i : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!a && o ? "_fb" : "")
    },
    a || (o ? o() : []),
    a && e._ === 1 ? 64 : -2
  );
  return s.scopeId && (s.slotScopeIds = [s.scopeId + "-s"]), r && r._c && (r._d = !0), s;
}
function tc(e) {
  return e.some((t) => fl(t) ? !(t.type === Yt || t.type === ve && !tc(t.children)) : !0) ? e : null;
}
function Xf(e, t) {
  const n = {};
  for (const o in e)
    n[Zo(o)] = e[o];
  return n;
}
const Aa = (e) => e ? _c(e) ? Dr(e) : Aa(e.parent) : null, ol = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ rt(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Aa(e.parent),
    $root: (e) => Aa(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => lc(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ii(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = ze.bind(e.proxy)),
    $watch: (e) => wp.bind(e)
  })
), Zr = (e, t) => e !== Le && !e.__isScriptSetup && Ve(e, t), Zf = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: o, data: l, props: r, accessCache: a, type: i, appContext: s } = e;
    let c;
    if (t[0] !== "$") {
      const f = a[t];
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
          return a[t] = 1, o[t];
        if (l !== Le && Ve(l, t))
          return a[t] = 2, l[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (c = e.propsOptions[0]) && Ve(c, t)
        )
          return a[t] = 3, r[t];
        if (n !== Le && Ve(n, t))
          return a[t] = 4, n[t];
        Pa && (a[t] = 0);
      }
    }
    const u = ol[t];
    let d, p;
    if (u)
      return t === "$attrs" && gt(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (d = i.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== Le && Ve(n, t))
      return a[t] = 4, n[t];
    if (
      // global properties
      p = s.config.globalProperties, Ve(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, n) {
    const { data: o, setupState: l, ctx: r } = e;
    return Zr(l, t) ? (l[t] = n, !0) : o !== Le && Ve(o, t) ? (o[t] = n, !0) : Ve(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: o, appContext: l, propsOptions: r, type: a }
  }, i) {
    let s, c;
    return !!(n[i] || e !== Le && i[0] !== "$" && Ve(e, i) || Zr(t, i) || (s = r[0]) && Ve(s, i) || Ve(o, i) || Ve(ol, i) || Ve(l.config.globalProperties, i) || (c = a.__cssModules) && c[i]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Ve(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Qf() {
  return nc().slots;
}
function Fr() {
  return nc().attrs;
}
function nc(e) {
  const t = it();
  return t.setupContext || (t.setupContext = Sc(t));
}
function dl(e) {
  return _e(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function ep(e, t) {
  const n = dl(e);
  for (const o in t) {
    if (o.startsWith("__skip")) continue;
    let l = n[o];
    l ? _e(l) || Ae(l) ? l = n[o] = { type: l, default: t[o] } : l.default = t[o] : l === null && (l = n[o] = { default: t[o] }), l && t[`__skip_${o}`] && (l.skipFactory = !0);
  }
  return n;
}
function At(e, t) {
  return !e || !t ? e || t : _e(e) && _e(t) ? e.concat(t) : rt({}, dl(e), dl(t));
}
let Pa = !0;
function tp(e) {
  const t = lc(e), n = e.proxy, o = e.ctx;
  Pa = !1, t.beforeCreate && Ji(t.beforeCreate, e, "bc");
  const {
    // state
    data: l,
    computed: r,
    methods: a,
    watch: i,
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
    render: R,
    renderTracked: q,
    renderTriggered: V,
    errorCaptured: N,
    serverPrefetch: S,
    // public API
    expose: M,
    inheritAttrs: Q,
    // assets
    components: U,
    directives: re,
    filters: oe
  } = t;
  if (c && np(c, o, null), a)
    for (const E in a) {
      const I = a[E];
      Ae(I) && (o[E] = I.bind(n));
    }
  if (l) {
    const E = l.call(n, n);
    Ue(E) && (e.data = Vn(E));
  }
  if (Pa = !0, r)
    for (const E in r) {
      const I = r[E], J = Ae(I) ? I.bind(n, n) : Ae(I.get) ? I.get.bind(n, n) : tn, H = !Ae(I) && Ae(I.set) ? I.set.bind(n) : tn, ge = P({
        get: J,
        set: H
      });
      Object.defineProperty(o, E, {
        enumerable: !0,
        configurable: !0,
        get: () => ge.value,
        set: (ye) => ge.value = ye
      });
    }
  if (i)
    for (const E in i)
      oc(i[E], o, n, E);
  if (s) {
    const E = Ae(s) ? s.call(n) : s;
    Reflect.ownKeys(E).forEach((I) => {
      wl(I, E[I]);
    });
  }
  u && Ji(u, e, "c");
  function A(E, I) {
    _e(I) ? I.forEach((J) => E(J.bind(n))) : I && E(I.bind(n));
  }
  if (A(Qu, d), A(We, p), A(Ir, f), A(Fn, m), A(ui, h), A(ci, y), A(Gf, N), A(Wf, q), A(zf, V), A($t, _), A(Pt, C), A(Kf, S), _e(M))
    if (M.length) {
      const E = e.exposed || (e.exposed = {});
      M.forEach((I) => {
        Object.defineProperty(E, I, {
          get: () => n[I],
          set: (J) => n[I] = J,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  R && e.render === tn && (e.render = R), Q != null && (e.inheritAttrs = Q), U && (e.components = U), re && (e.directives = re), S && Ju(e);
}
function np(e, t, n = tn) {
  _e(e) && (e = Ta(e));
  for (const o in e) {
    const l = e[o];
    let r;
    Ue(l) ? "default" in l ? r = dn(
      l.from || o,
      l.default,
      !0
    ) : r = dn(l.from || o) : r = dn(l), lt(r) ? Object.defineProperty(t, o, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (a) => r.value = a
    }) : t[o] = r;
  }
}
function Ji(e, t, n) {
  Gt(
    _e(e) ? e.map((o) => o.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function oc(e, t, n, o) {
  let l = o.includes(".") ? hc(n, o) : () => n[o];
  if (et(e)) {
    const r = t[e];
    Ae(r) && fe(l, r);
  } else if (Ae(e))
    fe(l, e.bind(n));
  else if (Ue(e))
    if (_e(e))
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
    config: { optionMergeStrategies: a }
  } = e.appContext, i = r.get(t);
  let s;
  return i ? s = i : !l.length && !n && !o ? s = t : (s = {}, l.length && l.forEach(
    (c) => rr(s, c, a, !0)
  ), rr(s, t, a)), Ue(t) && r.set(t, s), s;
}
function rr(e, t, n, o = !1) {
  const { mixins: l, extends: r } = t;
  r && rr(e, r, n, !0), l && l.forEach(
    (a) => rr(e, a, n, !0)
  );
  for (const a in t)
    if (!(o && a === "expose")) {
      const i = op[a] || n && n[a];
      e[a] = i ? i(e[a], t[a]) : t[a];
    }
  return e;
}
const op = {
  data: Xi,
  props: Zi,
  emits: Zi,
  // objects
  methods: Yo,
  computed: Yo,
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
  components: Yo,
  directives: Yo,
  // watch
  watch: rp,
  // provide / inject
  provide: Xi,
  inject: lp
};
function Xi(e, t) {
  return t ? e ? function() {
    return rt(
      Ae(e) ? e.call(this, this) : e,
      Ae(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function lp(e, t) {
  return Yo(Ta(e), Ta(t));
}
function Ta(e) {
  if (_e(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function wt(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Yo(e, t) {
  return e ? rt(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Zi(e, t) {
  return e ? _e(e) && _e(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : rt(
    /* @__PURE__ */ Object.create(null),
    dl(e),
    dl(t ?? {})
  ) : t;
}
function rp(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = rt(/* @__PURE__ */ Object.create(null), e);
  for (const o in t)
    n[o] = wt(e[o], t[o]);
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
let ap = 0;
function ip(e, t) {
  return function(o, l = null) {
    Ae(o) || (o = rt({}, o)), l != null && !Ue(l) && (l = null);
    const r = rc(), a = /* @__PURE__ */ new WeakSet(), i = [];
    let s = !1;
    const c = r.app = {
      _uid: ap++,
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
        return a.has(u) || (u && Ae(u.install) ? (a.add(u), u.install(c, ...d)) : Ae(u) && (a.add(u), u(c, ...d))), c;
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
          const f = c._ceVNode || j(o, l);
          return f.appContext = r, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(f, u, p), s = !0, c._container = u, u.__vue_app__ = c, Dr(f.component);
        }
      },
      onUnmount(u) {
        i.push(u);
      },
      unmount() {
        s && (Gt(
          i,
          c._instance,
          16
        ), e(null, c._container), delete c._container.__vue_app__);
      },
      provide(u, d) {
        return r.provides[u] = d, c;
      },
      runWithContext(u) {
        const d = Co;
        Co = c;
        try {
          return u();
        } finally {
          Co = d;
        }
      }
    };
    return c;
  };
}
let Co = null;
function wl(e, t) {
  if (yt) {
    let n = yt.provides;
    const o = yt.parent && yt.parent.provides;
    o === n && (n = yt.provides = Object.create(o)), n[e] = t;
  }
}
function dn(e, t, n = !1) {
  const o = it();
  if (o || Co) {
    let l = Co ? Co._context.provides : o ? o.parent == null || o.ce ? o.vnode.appContext && o.vnode.appContext.provides : o.parent.provides : void 0;
    if (l && e in l)
      return l[e];
    if (arguments.length > 1)
      return n && Ae(t) ? t.call(o && o.proxy) : t;
  }
}
const ac = {}, ic = () => Object.create(ac), sc = (e) => Object.getPrototypeOf(e) === ac;
function sp(e, t, n, o = !1) {
  const l = {}, r = ic();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), uc(e, t, l, r);
  for (const a in e.propsOptions[0])
    a in l || (l[a] = void 0);
  n ? e.props = o ? l : qu(l) : e.type.props ? e.props = l : e.props = r, e.attrs = r;
}
function up(e, t, n, o) {
  const {
    props: l,
    attrs: r,
    vnode: { patchFlag: a }
  } = e, i = Fe(l), [s] = e.propsOptions;
  let c = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (o || a > 0) && !(a & 16)
  ) {
    if (a & 8) {
      const u = e.vnode.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        let p = u[d];
        if (qr(e.emitsOptions, p))
          continue;
        const f = t[p];
        if (s)
          if (Ve(r, p))
            f !== r[p] && (r[p] = f, c = !0);
          else {
            const m = Ot(p);
            l[m] = $a(
              s,
              i,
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
    for (const d in i)
      (!t || // for camelCase
      !Ve(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = gn(d)) === d || !Ve(t, u))) && (s ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[u] !== void 0) && (l[d] = $a(
        s,
        i,
        d,
        void 0,
        e,
        !0
      )) : delete l[d]);
    if (r !== i)
      for (const d in r)
        (!t || !Ve(t, d)) && (delete r[d], c = !0);
  }
  c && sn(e.attrs, "set", "");
}
function uc(e, t, n, o) {
  const [l, r] = e.propsOptions;
  let a = !1, i;
  if (t)
    for (let s in t) {
      if (Xo(s))
        continue;
      const c = t[s];
      let u;
      l && Ve(l, u = Ot(s)) ? !r || !r.includes(u) ? n[u] = c : (i || (i = {}))[u] = c : qr(e.emitsOptions, s) || (!(s in o) || c !== o[s]) && (o[s] = c, a = !0);
    }
  if (r) {
    const s = Fe(n), c = i || Le;
    for (let u = 0; u < r.length; u++) {
      const d = r[u];
      n[d] = $a(
        l,
        s,
        d,
        c[d],
        e,
        !Ve(c, d)
      );
    }
  }
  return a;
}
function $a(e, t, n, o, l, r) {
  const a = e[n];
  if (a != null) {
    const i = Ve(a, "default");
    if (i && o === void 0) {
      const s = a.default;
      if (a.type !== Function && !a.skipFactory && Ae(s)) {
        const { propsDefaults: c } = l;
        if (n in c)
          o = c[n];
        else {
          const u = _l(l);
          o = c[n] = s.call(
            null,
            t
          ), u();
        }
      } else
        o = s;
      l.ce && l.ce._setProp(n, o);
    }
    a[
      0
      /* shouldCast */
    ] && (r && !i ? o = !1 : a[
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
  const r = e.props, a = {}, i = [];
  let s = !1;
  if (!Ae(e)) {
    const u = (d) => {
      s = !0;
      const [p, f] = cc(d, t, !0);
      rt(a, p), f && i.push(...f);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!r && !s)
    return Ue(e) && o.set(e, go), go;
  if (_e(r))
    for (let u = 0; u < r.length; u++) {
      const d = Ot(r[u]);
      Qi(d) && (a[d] = Le);
    }
  else if (r)
    for (const u in r) {
      const d = Ot(u);
      if (Qi(d)) {
        const p = r[u], f = a[d] = _e(p) || Ae(p) ? { type: p } : rt({}, p), m = f.type;
        let h = !1, y = !0;
        if (_e(m))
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
        ] = y, (h || Ve(f, "default")) && i.push(d);
      }
    }
  const c = [a, i];
  return Ue(e) && o.set(e, c), c;
}
function Qi(e) {
  return e[0] !== "$" && !Xo(e);
}
const di = (e) => e === "_" || e === "_ctx" || e === "$stable", fi = (e) => _e(e) ? e.map(en) : [en(e)], dp = (e, t, n) => {
  if (t._n)
    return t;
  const o = T((...l) => fi(t(...l)), n);
  return o._c = !1, o;
}, dc = (e, t, n) => {
  const o = e._ctx;
  for (const l in e) {
    if (di(l)) continue;
    const r = e[l];
    if (Ae(r))
      t[l] = dp(l, r, o);
    else if (r != null) {
      const a = fi(r);
      t[l] = () => a;
    }
  }
}, fc = (e, t) => {
  const n = fi(t);
  e.slots.default = () => n;
}, pc = (e, t, n) => {
  for (const o in t)
    (n || !di(o)) && (e[o] = t[o]);
}, fp = (e, t, n) => {
  const o = e.slots = ic();
  if (e.vnode.shapeFlag & 32) {
    const l = t._;
    l ? (pc(o, t, n), n && pu(o, "_", l, !0)) : dc(t, o);
  } else t && fc(e, t);
}, pp = (e, t, n) => {
  const { vnode: o, slots: l } = e;
  let r = !0, a = Le;
  if (o.shapeFlag & 32) {
    const i = t._;
    i ? n && i === 1 ? r = !1 : pc(l, t, n) : (r = !t.$stable, dc(t, l)), a = t;
  } else t && (fc(e, t), a = { default: 1 });
  if (r)
    for (const i in l)
      !di(i) && a[i] == null && delete l[i];
}, Ct = Op;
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
    createElement: a,
    createText: i,
    createComment: s,
    setText: c,
    setElementText: u,
    parentNode: d,
    nextSibling: p,
    setScopeId: f = tn,
    insertStaticContent: m
  } = e, h = (x, k, L, Z = null, X = null, Y = null, ce = void 0, ue = null, ie = !!k.dynamicChildren) => {
    if (x === k)
      return;
    x && !po(x, k) && (Z = Se(x), ye(x, X, Y, !0), x = null), k.patchFlag === -2 && (ie = !1, k.dynamicChildren = null);
    const { type: ee, ref: we, shapeFlag: de } = k;
    switch (ee) {
      case Mr:
        y(x, k, L, Z);
        break;
      case Yt:
        b(x, k, L, Z);
        break;
      case Ul:
        x == null && _(k, L, Z, ce);
        break;
      case ve:
        U(
          x,
          k,
          L,
          Z,
          X,
          Y,
          ce,
          ue,
          ie
        );
        break;
      default:
        de & 1 ? R(
          x,
          k,
          L,
          Z,
          X,
          Y,
          ce,
          ue,
          ie
        ) : de & 6 ? re(
          x,
          k,
          L,
          Z,
          X,
          Y,
          ce,
          ue,
          ie
        ) : (de & 64 || de & 128) && ee.process(
          x,
          k,
          L,
          Z,
          X,
          Y,
          ce,
          ue,
          ie,
          st
        );
    }
    we != null && X ? nl(we, x && x.ref, Y, k || x, !k) : we == null && x && x.ref != null && nl(x.ref, null, Y, x, !0);
  }, y = (x, k, L, Z) => {
    if (x == null)
      o(
        k.el = i(k.children),
        L,
        Z
      );
    else {
      const X = k.el = x.el;
      k.children !== x.children && c(X, k.children);
    }
  }, b = (x, k, L, Z) => {
    x == null ? o(
      k.el = s(k.children || ""),
      L,
      Z
    ) : k.el = x.el;
  }, _ = (x, k, L, Z) => {
    [x.el, x.anchor] = m(
      x.children,
      k,
      L,
      Z,
      x.el,
      x.anchor
    );
  }, g = ({ el: x, anchor: k }, L, Z) => {
    let X;
    for (; x && x !== k; )
      X = p(x), o(x, L, Z), x = X;
    o(k, L, Z);
  }, C = ({ el: x, anchor: k }) => {
    let L;
    for (; x && x !== k; )
      L = p(x), l(x), x = L;
    l(k);
  }, R = (x, k, L, Z, X, Y, ce, ue, ie) => {
    k.type === "svg" ? ce = "svg" : k.type === "math" && (ce = "mathml"), x == null ? q(
      k,
      L,
      Z,
      X,
      Y,
      ce,
      ue,
      ie
    ) : S(
      x,
      k,
      X,
      Y,
      ce,
      ue,
      ie
    );
  }, q = (x, k, L, Z, X, Y, ce, ue) => {
    let ie, ee;
    const { props: we, shapeFlag: de, transition: Ce, dirs: be } = x;
    if (ie = x.el = a(
      x.type,
      Y,
      we && we.is,
      we
    ), de & 8 ? u(ie, x.children) : de & 16 && N(
      x.children,
      ie,
      null,
      Z,
      X,
      Qr(x, Y),
      ce,
      ue
    ), be && Kn(x, null, Z, "created"), V(ie, x, x.scopeId, ce, Z), we) {
      for (const le in we)
        le !== "value" && !Xo(le) && r(ie, le, null, we[le], Y, Z);
      "value" in we && r(ie, "value", null, we.value, Y), (ee = we.onVnodeBeforeMount) && Xt(ee, Z, x);
    }
    be && Kn(x, null, Z, "beforeMount");
    const W = hp(X, Ce);
    W && Ce.beforeEnter(ie), o(ie, k, L), ((ee = we && we.onVnodeMounted) || W || be) && Ct(() => {
      ee && Xt(ee, Z, x), W && Ce.enter(ie), be && Kn(x, null, Z, "mounted");
    }, X);
  }, V = (x, k, L, Z, X) => {
    if (L && f(x, L), Z)
      for (let Y = 0; Y < Z.length; Y++)
        f(x, Z[Y]);
    if (X) {
      let Y = X.subTree;
      if (k === Y || bc(Y.type) && (Y.ssContent === k || Y.ssFallback === k)) {
        const ce = X.vnode;
        V(
          x,
          ce,
          ce.scopeId,
          ce.slotScopeIds,
          X.parent
        );
      }
    }
  }, N = (x, k, L, Z, X, Y, ce, ue, ie = 0) => {
    for (let ee = ie; ee < x.length; ee++) {
      const we = x[ee] = ue ? kn(x[ee]) : en(x[ee]);
      h(
        null,
        we,
        k,
        L,
        Z,
        X,
        Y,
        ce,
        ue
      );
    }
  }, S = (x, k, L, Z, X, Y, ce) => {
    const ue = k.el = x.el;
    let { patchFlag: ie, dynamicChildren: ee, dirs: we } = k;
    ie |= x.patchFlag & 16;
    const de = x.props || Le, Ce = k.props || Le;
    let be;
    if (L && zn(L, !1), (be = Ce.onVnodeBeforeUpdate) && Xt(be, L, k, x), we && Kn(k, x, L, "beforeUpdate"), L && zn(L, !0), (de.innerHTML && Ce.innerHTML == null || de.textContent && Ce.textContent == null) && u(ue, ""), ee ? M(
      x.dynamicChildren,
      ee,
      ue,
      L,
      Z,
      Qr(k, X),
      Y
    ) : ce || I(
      x,
      k,
      ue,
      null,
      L,
      Z,
      Qr(k, X),
      Y,
      !1
    ), ie > 0) {
      if (ie & 16)
        Q(ue, de, Ce, L, X);
      else if (ie & 2 && de.class !== Ce.class && r(ue, "class", null, Ce.class, X), ie & 4 && r(ue, "style", de.style, Ce.style, X), ie & 8) {
        const W = k.dynamicProps;
        for (let le = 0; le < W.length; le++) {
          const se = W[le], he = de[se], Oe = Ce[se];
          (Oe !== he || se === "value") && r(ue, se, he, Oe, X, L);
        }
      }
      ie & 1 && x.children !== k.children && u(ue, k.children);
    } else !ce && ee == null && Q(ue, de, Ce, L, X);
    ((be = Ce.onVnodeUpdated) || we) && Ct(() => {
      be && Xt(be, L, k, x), we && Kn(k, x, L, "updated");
    }, Z);
  }, M = (x, k, L, Z, X, Y, ce) => {
    for (let ue = 0; ue < k.length; ue++) {
      const ie = x[ue], ee = k[ue], we = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ie.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (ie.type === ve || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !po(ie, ee) || // - In the case of a component, it could contain anything.
        ie.shapeFlag & 198) ? d(ie.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          L
        )
      );
      h(
        ie,
        ee,
        we,
        null,
        Z,
        X,
        Y,
        ce,
        !0
      );
    }
  }, Q = (x, k, L, Z, X) => {
    if (k !== L) {
      if (k !== Le)
        for (const Y in k)
          !Xo(Y) && !(Y in L) && r(
            x,
            Y,
            k[Y],
            null,
            X,
            Z
          );
      for (const Y in L) {
        if (Xo(Y)) continue;
        const ce = L[Y], ue = k[Y];
        ce !== ue && Y !== "value" && r(x, Y, ue, ce, X, Z);
      }
      "value" in L && r(x, "value", k.value, L.value, X);
    }
  }, U = (x, k, L, Z, X, Y, ce, ue, ie) => {
    const ee = k.el = x ? x.el : i(""), we = k.anchor = x ? x.anchor : i("");
    let { patchFlag: de, dynamicChildren: Ce, slotScopeIds: be } = k;
    be && (ue = ue ? ue.concat(be) : be), x == null ? (o(ee, L, Z), o(we, L, Z), N(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      k.children || [],
      L,
      we,
      X,
      Y,
      ce,
      ue,
      ie
    )) : de > 0 && de & 64 && Ce && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    x.dynamicChildren ? (M(
      x.dynamicChildren,
      Ce,
      L,
      X,
      Y,
      ce,
      ue
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (k.key != null || X && k === X.subTree) && pi(
      x,
      k,
      !0
      /* shallow */
    )) : I(
      x,
      k,
      L,
      we,
      X,
      Y,
      ce,
      ue,
      ie
    );
  }, re = (x, k, L, Z, X, Y, ce, ue, ie) => {
    k.slotScopeIds = ue, x == null ? k.shapeFlag & 512 ? X.ctx.activate(
      k,
      L,
      Z,
      ce,
      ie
    ) : oe(
      k,
      L,
      Z,
      X,
      Y,
      ce,
      ie
    ) : D(x, k, ie);
  }, oe = (x, k, L, Z, X, Y, ce) => {
    const ue = x.component = Rp(
      x,
      Z,
      X
    );
    if (Xu(x) && (ue.ctx.renderer = st), Fp(ue, !1, ce), ue.asyncDep) {
      if (X && X.registerDep(ue, A, ce), !x.el) {
        const ie = ue.subTree = j(Yt);
        b(null, ie, k, L), x.placeholder = ie.el;
      }
    } else
      A(
        ue,
        x,
        k,
        L,
        X,
        Y,
        ce
      );
  }, D = (x, k, L) => {
    const Z = k.component = x.component;
    if (Ep(x, k, L))
      if (Z.asyncDep && !Z.asyncResolved) {
        E(Z, k, L);
        return;
      } else
        Z.next = k, Z.update();
    else
      k.el = x.el, Z.vnode = k;
  }, A = (x, k, L, Z, X, Y, ce) => {
    const ue = () => {
      if (x.isMounted) {
        let { next: de, bu: Ce, u: be, parent: W, vnode: le } = x;
        {
          const De = vc(x);
          if (De) {
            de && (de.el = le.el, E(x, de, ce)), De.asyncDep.then(() => {
              x.isUnmounted || ue();
            });
            return;
          }
        }
        let se = de, he;
        zn(x, !1), de ? (de.el = le.el, E(x, de, ce)) : de = le, Ce && Nl(Ce), (he = de.props && de.props.onVnodeBeforeUpdate) && Xt(he, W, de, le), zn(x, !0);
        const Oe = ts(x), Re = x.subTree;
        x.subTree = Oe, h(
          Re,
          Oe,
          // parent may have changed if it's in a teleport
          d(Re.el),
          // anchor may have changed if it's in a fragment
          Se(Re),
          x,
          X,
          Y
        ), de.el = Oe.el, se === null && kp(x, Oe.el), be && Ct(be, X), (he = de.props && de.props.onVnodeUpdated) && Ct(
          () => Xt(he, W, de, le),
          X
        );
      } else {
        let de;
        const { el: Ce, props: be } = k, { bm: W, m: le, parent: se, root: he, type: Oe } = x, Re = wo(k);
        zn(x, !1), W && Nl(W), !Re && (de = be && be.onVnodeBeforeMount) && Xt(de, se, k), zn(x, !0);
        {
          he.ce && // @ts-expect-error _def is private
          he.ce._def.shadowRoot !== !1 && he.ce._injectChildStyle(Oe);
          const De = x.subTree = ts(x);
          h(
            null,
            De,
            L,
            Z,
            x,
            X,
            Y
          ), k.el = De.el;
        }
        if (le && Ct(le, X), !Re && (de = be && be.onVnodeMounted)) {
          const De = k;
          Ct(
            () => Xt(de, se, De),
            X
          );
        }
        (k.shapeFlag & 256 || se && wo(se.vnode) && se.vnode.shapeFlag & 256) && x.a && Ct(x.a, X), x.isMounted = !0, k = L = Z = null;
      }
    };
    x.scope.on();
    const ie = x.effect = new bu(ue);
    x.scope.off();
    const ee = x.update = ie.run.bind(ie), we = x.job = ie.runIfDirty.bind(ie);
    we.i = x, we.id = x.uid, ie.scheduler = () => ii(we), zn(x, !0), ee();
  }, E = (x, k, L) => {
    k.component = x;
    const Z = x.vnode.props;
    x.vnode = k, x.next = null, up(x, k.props, Z, L), pp(x, k.children, L), pn(), Hi(x), vn();
  }, I = (x, k, L, Z, X, Y, ce, ue, ie = !1) => {
    const ee = x && x.children, we = x ? x.shapeFlag : 0, de = k.children, { patchFlag: Ce, shapeFlag: be } = k;
    if (Ce > 0) {
      if (Ce & 128) {
        H(
          ee,
          de,
          L,
          Z,
          X,
          Y,
          ce,
          ue,
          ie
        );
        return;
      } else if (Ce & 256) {
        J(
          ee,
          de,
          L,
          Z,
          X,
          Y,
          ce,
          ue,
          ie
        );
        return;
      }
    }
    be & 8 ? (we & 16 && He(ee, X, Y), de !== ee && u(L, de)) : we & 16 ? be & 16 ? H(
      ee,
      de,
      L,
      Z,
      X,
      Y,
      ce,
      ue,
      ie
    ) : He(ee, X, Y, !0) : (we & 8 && u(L, ""), be & 16 && N(
      de,
      L,
      Z,
      X,
      Y,
      ce,
      ue,
      ie
    ));
  }, J = (x, k, L, Z, X, Y, ce, ue, ie) => {
    x = x || go, k = k || go;
    const ee = x.length, we = k.length, de = Math.min(ee, we);
    let Ce;
    for (Ce = 0; Ce < de; Ce++) {
      const be = k[Ce] = ie ? kn(k[Ce]) : en(k[Ce]);
      h(
        x[Ce],
        be,
        L,
        null,
        X,
        Y,
        ce,
        ue,
        ie
      );
    }
    ee > we ? He(
      x,
      X,
      Y,
      !0,
      !1,
      de
    ) : N(
      k,
      L,
      Z,
      X,
      Y,
      ce,
      ue,
      ie,
      de
    );
  }, H = (x, k, L, Z, X, Y, ce, ue, ie) => {
    let ee = 0;
    const we = k.length;
    let de = x.length - 1, Ce = we - 1;
    for (; ee <= de && ee <= Ce; ) {
      const be = x[ee], W = k[ee] = ie ? kn(k[ee]) : en(k[ee]);
      if (po(be, W))
        h(
          be,
          W,
          L,
          null,
          X,
          Y,
          ce,
          ue,
          ie
        );
      else
        break;
      ee++;
    }
    for (; ee <= de && ee <= Ce; ) {
      const be = x[de], W = k[Ce] = ie ? kn(k[Ce]) : en(k[Ce]);
      if (po(be, W))
        h(
          be,
          W,
          L,
          null,
          X,
          Y,
          ce,
          ue,
          ie
        );
      else
        break;
      de--, Ce--;
    }
    if (ee > de) {
      if (ee <= Ce) {
        const be = Ce + 1, W = be < we ? k[be].el : Z;
        for (; ee <= Ce; )
          h(
            null,
            k[ee] = ie ? kn(k[ee]) : en(k[ee]),
            L,
            W,
            X,
            Y,
            ce,
            ue,
            ie
          ), ee++;
      }
    } else if (ee > Ce)
      for (; ee <= de; )
        ye(x[ee], X, Y, !0), ee++;
    else {
      const be = ee, W = ee, le = /* @__PURE__ */ new Map();
      for (ee = W; ee <= Ce; ee++) {
        const Ke = k[ee] = ie ? kn(k[ee]) : en(k[ee]);
        Ke.key != null && le.set(Ke.key, ee);
      }
      let se, he = 0;
      const Oe = Ce - W + 1;
      let Re = !1, De = 0;
      const Ze = new Array(Oe);
      for (ee = 0; ee < Oe; ee++) Ze[ee] = 0;
      for (ee = be; ee <= de; ee++) {
        const Ke = x[ee];
        if (he >= Oe) {
          ye(Ke, X, Y, !0);
          continue;
        }
        let ut;
        if (Ke.key != null)
          ut = le.get(Ke.key);
        else
          for (se = W; se <= Ce; se++)
            if (Ze[se - W] === 0 && po(Ke, k[se])) {
              ut = se;
              break;
            }
        ut === void 0 ? ye(Ke, X, Y, !0) : (Ze[ut - W] = ee + 1, ut >= De ? De = ut : Re = !0, h(
          Ke,
          k[ut],
          L,
          null,
          X,
          Y,
          ce,
          ue,
          ie
        ), he++);
      }
      const nt = Re ? gp(Ze) : go;
      for (se = nt.length - 1, ee = Oe - 1; ee >= 0; ee--) {
        const Ke = W + ee, ut = k[Ke], jt = k[Ke + 1], G = Ke + 1 < we ? (
          // #13559, fallback to el placeholder for unresolved async component
          jt.el || jt.placeholder
        ) : Z;
        Ze[ee] === 0 ? h(
          null,
          ut,
          L,
          G,
          X,
          Y,
          ce,
          ue,
          ie
        ) : Re && (se < 0 || ee !== nt[se] ? ge(ut, L, G, 2) : se--);
      }
    }
  }, ge = (x, k, L, Z, X = null) => {
    const { el: Y, type: ce, transition: ue, children: ie, shapeFlag: ee } = x;
    if (ee & 6) {
      ge(x.component.subTree, k, L, Z);
      return;
    }
    if (ee & 128) {
      x.suspense.move(k, L, Z);
      return;
    }
    if (ee & 64) {
      ce.move(x, k, L, st);
      return;
    }
    if (ce === ve) {
      o(Y, k, L);
      for (let de = 0; de < ie.length; de++)
        ge(ie[de], k, L, Z);
      o(x.anchor, k, L);
      return;
    }
    if (ce === Ul) {
      g(x, k, L);
      return;
    }
    if (Z !== 2 && ee & 1 && ue)
      if (Z === 0)
        ue.beforeEnter(Y), o(Y, k, L), Ct(() => ue.enter(Y), X);
      else {
        const { leave: de, delayLeave: Ce, afterLeave: be } = ue, W = () => {
          x.ctx.isUnmounted ? l(Y) : o(Y, k, L);
        }, le = () => {
          Y._isLeaving && Y[Xn](
            !0
            /* cancelled */
          ), de(Y, () => {
            W(), be && be();
          });
        };
        Ce ? Ce(Y, W, le) : le();
      }
    else
      o(Y, k, L);
  }, ye = (x, k, L, Z = !1, X = !1) => {
    const {
      type: Y,
      props: ce,
      ref: ue,
      children: ie,
      dynamicChildren: ee,
      shapeFlag: we,
      patchFlag: de,
      dirs: Ce,
      cacheIndex: be
    } = x;
    if (de === -2 && (X = !1), ue != null && (pn(), nl(ue, null, L, x, !0), vn()), be != null && (k.renderCache[be] = void 0), we & 256) {
      k.ctx.deactivate(x);
      return;
    }
    const W = we & 1 && Ce, le = !wo(x);
    let se;
    if (le && (se = ce && ce.onVnodeBeforeUnmount) && Xt(se, k, x), we & 6)
      Pe(x.component, L, Z);
    else {
      if (we & 128) {
        x.suspense.unmount(L, Z);
        return;
      }
      W && Kn(x, null, k, "beforeUnmount"), we & 64 ? x.type.remove(
        x,
        k,
        L,
        st,
        Z
      ) : ee && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !ee.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (Y !== ve || de > 0 && de & 64) ? He(
        ee,
        k,
        L,
        !1,
        !0
      ) : (Y === ve && de & 384 || !X && we & 16) && He(ie, k, L), Z && Ne(x);
    }
    (le && (se = ce && ce.onVnodeUnmounted) || W) && Ct(() => {
      se && Xt(se, k, x), W && Kn(x, null, k, "unmounted");
    }, L);
  }, Ne = (x) => {
    const { type: k, el: L, anchor: Z, transition: X } = x;
    if (k === ve) {
      Me(L, Z);
      return;
    }
    if (k === Ul) {
      C(x);
      return;
    }
    const Y = () => {
      l(L), X && !X.persisted && X.afterLeave && X.afterLeave();
    };
    if (x.shapeFlag & 1 && X && !X.persisted) {
      const { leave: ce, delayLeave: ue } = X, ie = () => ce(L, Y);
      ue ? ue(x.el, Y, ie) : ie();
    } else
      Y();
  }, Me = (x, k) => {
    let L;
    for (; x !== k; )
      L = p(x), l(x), x = L;
    l(k);
  }, Pe = (x, k, L) => {
    const { bum: Z, scope: X, job: Y, subTree: ce, um: ue, m: ie, a: ee } = x;
    es(ie), es(ee), Z && Nl(Z), X.stop(), Y && (Y.flags |= 8, ye(ce, x, k, L)), ue && Ct(ue, k), Ct(() => {
      x.isUnmounted = !0;
    }, k);
  }, He = (x, k, L, Z = !1, X = !1, Y = 0) => {
    for (let ce = Y; ce < x.length; ce++)
      ye(x[ce], k, L, Z, X);
  }, Se = (x) => {
    if (x.shapeFlag & 6)
      return Se(x.component.subTree);
    if (x.shapeFlag & 128)
      return x.suspense.next();
    const k = p(x.anchor || x.el), L = k && k[zu];
    return L ? p(L) : k;
  };
  let pe = !1;
  const Ie = (x, k, L) => {
    x == null ? k._vnode && ye(k._vnode, null, null, !0) : h(
      k._vnode || null,
      x,
      k,
      null,
      null,
      null,
      L
    ), k._vnode = x, pe || (pe = !0, Hi(), Uu(), pe = !1);
  }, st = {
    p: h,
    um: ye,
    m: ge,
    r: Ne,
    mt: oe,
    mc: N,
    pc: I,
    pbc: M,
    n: Se,
    o: e
  };
  return {
    render: Ie,
    hydrate: void 0,
    createApp: ip(Ie)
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
function pi(e, t, n = !1) {
  const o = e.children, l = t.children;
  if (_e(o) && _e(l))
    for (let r = 0; r < o.length; r++) {
      const a = o[r];
      let i = l[r];
      i.shapeFlag & 1 && !i.dynamicChildren && ((i.patchFlag <= 0 || i.patchFlag === 32) && (i = l[r] = kn(l[r]), i.el = a.el), !n && i.patchFlag !== -2 && pi(a, i)), i.type === Mr && // avoid cached text nodes retaining detached dom nodes
      i.patchFlag !== -1 && (i.el = a.el), i.type === Yt && !i.el && (i.el = a.el);
    }
}
function gp(e) {
  const t = e.slice(), n = [0];
  let o, l, r, a, i;
  const s = e.length;
  for (o = 0; o < s; o++) {
    const c = e[o];
    if (c !== 0) {
      if (l = n[n.length - 1], e[l] < c) {
        t[o] = l, n.push(o);
        continue;
      }
      for (r = 0, a = n.length - 1; r < a; )
        i = r + a >> 1, e[n[i]] < c ? r = i + 1 : a = i;
      c < e[n[r]] && (r > 0 && (t[o] = n[r - 1]), n[r] = o);
    }
  }
  for (r = n.length, a = n[r - 1]; r-- > 0; )
    n[r] = a, a = t[a];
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
  return Cl(e, null, t);
}
function vi(e, t) {
  return Cl(
    e,
    null,
    { flush: "post" }
  );
}
function mc(e, t) {
  return Cl(
    e,
    null,
    { flush: "sync" }
  );
}
function fe(e, t, n) {
  return Cl(e, t, n);
}
function Cl(e, t, n = Le) {
  const { immediate: o, deep: l, flush: r, once: a } = n, i = rt({}, n), s = t && o || !t && r !== "post";
  let c;
  if (pl) {
    if (r === "sync") {
      const f = bp();
      c = f.__watcherHandles || (f.__watcherHandles = []);
    } else if (!s) {
      const f = () => {
      };
      return f.stop = tn, f.resume = tn, f.pause = tn, f;
    }
  }
  const u = yt;
  i.call = (f, m, h) => Gt(f, u, m, h);
  let d = !1;
  r === "post" ? i.scheduler = (f) => {
    Ct(f, u && u.suspense);
  } : r !== "sync" && (d = !0, i.scheduler = (f, m) => {
    m ? f() : ii(f);
  }), i.augmentJob = (f) => {
    t && (f.flags |= 4), d && (f.flags |= 2, u && (f.id = u.uid, f.i = u));
  };
  const p = qf(e, t, i);
  return pl && (c ? c.push(p) : s && p()), p;
}
function wp(e, t, n) {
  const o = this.proxy, l = et(e) ? e.includes(".") ? hc(o, e) : () => o[e] : e.bind(o, o);
  let r;
  Ae(t) ? r = t : (r = t.handler, n = t);
  const a = _l(this), i = Cl(l, r.bind(o), n);
  return a(), i;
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
function Bt(e, t, n = Le) {
  const o = it(), l = Ot(t), r = gn(t), a = gc(e, l), i = Lu((s, c) => {
    let u, d = Le, p;
    return mc(() => {
      const f = e[l];
      xt(u, f) && (u = f, c());
    }), {
      get() {
        return s(), n.get ? n.get(u) : u;
      },
      set(f) {
        const m = n.set ? n.set(f) : f;
        if (!xt(m, u) && !(d !== Le && xt(f, d)))
          return;
        const h = o.vnode.props;
        h && // check if parent has passed v-model
        (t in h || l in h || r in h) && (`onUpdate:${t}` in h || `onUpdate:${l}` in h || `onUpdate:${r}` in h) || (u = f, c()), o.emit(`update:${t}`, m), xt(f, m) && xt(f, d) && !xt(m, p) && c(), d = f, p = m;
      }
    };
  });
  return i[Symbol.iterator] = () => {
    let s = 0;
    return {
      next() {
        return s < 2 ? { value: s++ ? a || Le : i, done: !1 } : { done: !0 };
      }
    };
  }, i;
}
const gc = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ot(t)}Modifiers`] || e[`${gn(t)}Modifiers`];
function Cp(e, t, ...n) {
  if (e.isUnmounted) return;
  const o = e.vnode.props || Le;
  let l = n;
  const r = t.startsWith("update:"), a = r && gc(o, t.slice(7));
  a && (a.trim && (l = n.map((u) => et(u) ? u.trim() : u)), a.number && (l = n.map(Zl)));
  let i, s = o[i = Zo(t)] || // also try camelCase event handler (#2249)
  o[i = Zo(Ot(t))];
  !s && r && (s = o[i = Zo(gn(t))]), s && Gt(
    s,
    e,
    6,
    l
  );
  const c = o[i + "Once"];
  if (c) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[i])
      return;
    e.emitted[i] = !0, Gt(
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
  let a = {}, i = !1;
  if (!Ae(e)) {
    const s = (c) => {
      const u = yc(c, t, !0);
      u && (i = !0, rt(a, u));
    };
    !n && t.mixins.length && t.mixins.forEach(s), e.extends && s(e.extends), e.mixins && e.mixins.forEach(s);
  }
  return !r && !i ? (Ue(e) && o.set(e, null), null) : (_e(r) ? r.forEach((s) => a[s] = null) : rt(a, r), Ue(e) && o.set(e, a), a);
}
function qr(e, t) {
  return !e || !Cr(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Ve(e, t[0].toLowerCase() + t.slice(1)) || Ve(e, gn(t)) || Ve(e, t));
}
function ts(e) {
  const {
    type: t,
    vnode: n,
    proxy: o,
    withProxy: l,
    propsOptions: [r],
    slots: a,
    attrs: i,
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
      const C = l || o, R = C;
      b = en(
        c.call(
          R,
          C,
          u,
          d,
          f,
          p,
          m
        )
      ), _ = i;
    } else {
      const C = t;
      b = en(
        C.length > 1 ? C(
          d,
          { attrs: i, slots: a, emit: s }
        ) : C(
          d,
          null
        )
      ), _ = t.props ? i : xp(i);
    }
  } catch (C) {
    ll.length = 0, Pr(C, e, 1), b = j(Yt);
  }
  let g = b;
  if (_ && h !== !1) {
    const C = Object.keys(_), { shapeFlag: R } = g;
    C.length && R & 7 && (r && C.some(Qa) && (_ = Sp(
      _,
      r
    )), g = qn(g, _, !1, !0));
  }
  return n.dirs && (g = qn(g, null, !1, !0), g.dirs = g.dirs ? g.dirs.concat(n.dirs) : n.dirs), n.transition && cl(g, n.transition), b = g, or(y), b;
}
const xp = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Cr(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Sp = (e, t) => {
  const n = {};
  for (const o in e)
    (!Qa(o) || !(o.slice(9) in t)) && (n[o] = e[o]);
  return n;
};
function Ep(e, t, n) {
  const { props: o, children: l, component: r } = e, { props: a, children: i, patchFlag: s } = t, c = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && s >= 0) {
    if (s & 1024)
      return !0;
    if (s & 16)
      return o ? ns(o, a, c) : !!a;
    if (s & 8) {
      const u = t.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        const p = u[d];
        if (a[p] !== o[p] && !qr(c, p))
          return !0;
      }
    }
  } else
    return (l || i) && (!i || !i.$stable) ? !0 : o === a ? !1 : o ? a ? ns(o, a, c) : !0 : !!a;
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
function kp({ vnode: e, parent: t }, n) {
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
  t && t.pendingBranch ? _e(e) ? t.effects.push(...e) : t.effects.push(e) : Lf(e);
}
const ve = Symbol.for("v-fgt"), Mr = Symbol.for("v-txt"), Yt = Symbol.for("v-cmt"), Ul = Symbol.for("v-stc"), ll = [];
let kt = null;
function w(e = !1) {
  ll.push(kt = e ? null : []);
}
function Ap() {
  ll.pop(), kt = ll[ll.length - 1] || null;
}
let xo = 1;
function ar(e, t = !1) {
  xo += e, e < 0 && kt && t && (kt.hasOnce = !0);
}
function wc(e) {
  return e.dynamicChildren = xo > 0 ? kt || go : null, Ap(), xo > 0 && kt && kt.push(e), e;
}
function $(e, t, n, o, l, r) {
  return wc(
    B(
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
    j(
      e,
      t,
      n,
      o,
      l,
      !0
    )
  );
}
function fl(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function po(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Cc = ({ key: e }) => e ?? null, Hl = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? et(e) || lt(e) || Ae(e) ? { i: ft, r: e, k: t, f: !!n } : e : null);
function B(e, t = null, n = null, o = 0, l = null, r = e === ve ? 0 : 1, a = !1, i = !1) {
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
  return i ? (mi(s, n), r & 128 && e.normalize(s)) : n && (s.shapeFlag |= et(n) ? 8 : 16), xo > 0 && // avoid a block node from tracking itself
  !a && // has current parent block
  kt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (s.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  s.patchFlag !== 32 && kt.push(s), s;
}
const j = Pp;
function Pp(e, t = null, n = null, o = 0, l = null, r = !1) {
  if ((!e || e === ec) && (e = Yt), fl(e)) {
    const i = qn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && mi(i, n), xo > 0 && !r && kt && (i.shapeFlag & 6 ? kt[kt.indexOf(e)] = i : kt.push(i)), i.patchFlag = -2, i;
  }
  if (Lp(e) && (e = e.__vccOpts), t) {
    t = Bn(t);
    let { class: i, style: s } = t;
    i && !et(i) && (t.class = ot(i)), Ue(s) && (ai(s) && !_e(s) && (s = rt({}, s)), t.style = Kt(s));
  }
  const a = et(e) ? 1 : bc(e) ? 128 : Vf(e) ? 64 : Ue(e) ? 4 : Ae(e) ? 2 : 0;
  return B(
    e,
    t,
    n,
    o,
    l,
    a,
    r,
    !0
  );
}
function Bn(e) {
  return e ? ai(e) || sc(e) ? rt({}, e) : e : null;
}
function qn(e, t, n = !1, o = !1) {
  const { props: l, ref: r, patchFlag: a, children: i, transition: s } = e, c = t ? ke(l || {}, t) : l, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && Cc(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? _e(r) ? r.concat(Hl(t)) : [r, Hl(t)] : Hl(t)
    ) : r,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: i,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== ve ? a === -1 ? 16 : a | 16 : a,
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
  return s && o && cl(
    u,
    s.clone(u)
  ), u;
}
function xe(e = " ", t = 0) {
  return j(Mr, null, e, t);
}
function Tp(e, t) {
  const n = j(Ul, null, e);
  return n.staticCount = t, n;
}
function te(e = "", t = !1) {
  return t ? (w(), K(Yt, null, e)) : j(Yt, null, e);
}
function en(e) {
  return e == null || typeof e == "boolean" ? j(Yt) : _e(e) ? j(
    ve,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : fl(e) ? kn(e) : j(Mr, null, String(e));
}
function kn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : qn(e);
}
function mi(e, t) {
  let n = 0;
  const { shapeFlag: o } = e;
  if (t == null)
    t = null;
  else if (_e(t))
    n = 16;
  else if (typeof t == "object")
    if (o & 65) {
      const l = t.default;
      l && (l._c && (l._d = !1), mi(e, l()), l._c && (l._d = !0));
      return;
    } else {
      n = 32;
      const l = t._;
      !l && !sc(t) ? t._ctx = ft : l === 3 && ft && (ft.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Ae(t) ? (t = { default: t, _ctx: ft }, n = 32) : (t = String(t), o & 64 ? (n = 16, t = [xe(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function ke(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const o = e[n];
    for (const l in o)
      if (l === "class")
        t.class !== o.class && (t.class = ot([t.class, o.class]));
      else if (l === "style")
        t.style = Kt([t.style, o.style]);
      else if (Cr(l)) {
        const r = t[l], a = o[l];
        a && r !== a && !(_e(r) && r.includes(a)) && (t[l] = r ? [].concat(r, a) : a);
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
    propsDefaults: Le,
    // inheritAttrs
    inheritAttrs: o.inheritAttrs,
    // state
    ctx: Le,
    data: Le,
    props: Le,
    attrs: Le,
    slots: Le,
    refs: Le,
    setupState: Le,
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
let yt = null;
const it = () => yt || ft;
let ir, Ia;
{
  const e = Sr(), t = (n, o) => {
    let l;
    return (l = e[n]) || (l = e[n] = []), l.push(o), (r) => {
      l.length > 1 ? l.forEach((a) => a(r)) : l[0](r);
    };
  };
  ir = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => yt = n
  ), Ia = t(
    "__VUE_SSR_SETTERS__",
    (n) => pl = n
  );
}
const _l = (e) => {
  const t = yt;
  return ir(e), e.scope.on(), () => {
    e.scope.off(), ir(t);
  };
}, os = () => {
  yt && yt.scope.off(), ir(null);
};
function _c(e) {
  return e.vnode.shapeFlag & 4;
}
let pl = !1;
function Fp(e, t = !1, n = !1) {
  t && Ia(t);
  const { props: o, children: l } = e.vnode, r = _c(e);
  sp(e, o, r, t), fp(e, l, n || t);
  const a = r ? qp(e, t) : void 0;
  return t && Ia(!1), a;
}
function qp(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Zf);
  const { setup: o } = n;
  if (o) {
    pn();
    const l = e.setupContext = o.length > 1 ? Sc(e) : null, r = _l(e), a = bl(
      o,
      e,
      0,
      [
        e.props,
        l
      ]
    ), i = cu(a);
    if (vn(), r(), (i || e.sp) && !wo(e) && Ju(e), i) {
      if (a.then(os, os), t)
        return a.then((s) => {
          ls(e, s);
        }).catch((s) => {
          Pr(s, e, 0);
        });
      e.asyncDep = a;
    } else
      ls(e, a);
  } else
    xc(e);
}
function ls(e, t, n) {
  Ae(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Ue(t) && (e.setupState = Du(t)), xc(e);
}
function xc(e, t, n) {
  const o = e.type;
  e.render || (e.render = o.render || tn);
  {
    const l = _l(e);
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
    return gt(e, "get", ""), e[t];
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
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Du(Ea(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in ol)
        return ol[n](e);
    },
    has(t, n) {
      return n in t || n in ol;
    }
  })) : e.proxy;
}
function Dp(e, t = !0) {
  return Ae(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Lp(e) {
  return Ae(e) && "__vccOpts" in e;
}
const P = (e, t) => Rf(e, t, pl);
function pt(e, t, n) {
  try {
    ar(-1);
    const o = arguments.length;
    return o === 2 ? Ue(t) && !_e(t) ? fl(t) ? j(e, null, [t]) : j(e, t) : j(e, null, t) : (o > 3 ? n = Array.prototype.slice.call(arguments, 2) : o === 3 && fl(n) && (n = [n]), j(e, t, n));
  } finally {
    ar(1);
  }
}
function hi(e, t, n, o) {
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
    if (xt(n[o], t[o]))
      return !1;
  return xo > 0 && kt && kt.push(e), !0;
}
const Bp = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ra;
const rs = typeof window < "u" && window.trustedTypes;
if (rs)
  try {
    Ra = /* @__PURE__ */ rs.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Ec = Ra ? (e) => Ra.createHTML(e) : (e) => e, Np = "http://www.w3.org/2000/svg", jp = "http://www.w3.org/1998/Math/MathML", an = typeof document < "u" ? document : null, as = an && /* @__PURE__ */ an.createElement("template"), Up = {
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
    const a = n ? n.previousSibling : t.lastChild;
    if (l && (l === r || l.nextSibling))
      for (; t.insertBefore(l.cloneNode(!0), n), !(l === r || !(l = l.nextSibling)); )
        ;
    else {
      as.innerHTML = Ec(
        o === "svg" ? `<svg>${e}</svg>` : o === "mathml" ? `<math>${e}</math>` : e
      );
      const i = as.content;
      if (o === "svg" || o === "mathml") {
        const s = i.firstChild;
        for (; s.firstChild; )
          i.appendChild(s.firstChild);
        i.removeChild(s);
      }
      t.insertBefore(i, n);
    }
    return [
      // first
      a ? a.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, Cn = "transition", Ho = "animation", So = Symbol("_vtc"), kc = {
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
}, Hp = /* @__PURE__ */ rt(
  {},
  jf,
  kc
), Wn = (e, t = []) => {
  _e(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, is = (e) => e ? _e(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function Kp(e) {
  const t = {};
  for (const U in e)
    U in kc || (t[U] = e[U]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: o,
    duration: l,
    enterFromClass: r = `${n}-enter-from`,
    enterActiveClass: a = `${n}-enter-active`,
    enterToClass: i = `${n}-enter-to`,
    appearFromClass: s = r,
    appearActiveClass: c = a,
    appearToClass: u = i,
    leaveFromClass: d = `${n}-leave-from`,
    leaveActiveClass: p = `${n}-leave-active`,
    leaveToClass: f = `${n}-leave-to`
  } = e, m = zp(l), h = m && m[0], y = m && m[1], {
    onBeforeEnter: b,
    onEnter: _,
    onEnterCancelled: g,
    onLeave: C,
    onLeaveCancelled: R,
    onBeforeAppear: q = b,
    onAppear: V = _,
    onAppearCancelled: N = g
  } = t, S = (U, re, oe, D) => {
    U._enterCancelled = D, xn(U, re ? u : i), xn(U, re ? c : a), oe && oe();
  }, M = (U, re) => {
    U._isLeaving = !1, xn(U, d), xn(U, f), xn(U, p), re && re();
  }, Q = (U) => (re, oe) => {
    const D = U ? V : _, A = () => S(re, U, oe);
    Wn(D, [re, A]), ss(() => {
      xn(re, U ? s : r), Zt(re, U ? u : i), is(D) || us(re, o, h, A);
    });
  };
  return rt(t, {
    onBeforeEnter(U) {
      Wn(b, [U]), Zt(U, r), Zt(U, a);
    },
    onBeforeAppear(U) {
      Wn(q, [U]), Zt(U, s), Zt(U, c);
    },
    onEnter: Q(!1),
    onAppear: Q(!0),
    onLeave(U, re) {
      U._isLeaving = !0;
      const oe = () => M(U, re);
      Zt(U, d), U._enterCancelled ? (Zt(U, p), Fa(U)) : (Fa(U), Zt(U, p)), ss(() => {
        U._isLeaving && (xn(U, d), Zt(U, f), is(C) || us(U, o, y, oe));
      }), Wn(C, [U, oe]);
    },
    onEnterCancelled(U) {
      S(U, !1, void 0, !0), Wn(g, [U]);
    },
    onAppearCancelled(U) {
      S(U, !0, void 0, !0), Wn(N, [U]);
    },
    onLeaveCancelled(U) {
      M(U), Wn(R, [U]);
    }
  });
}
function zp(e) {
  if (e == null)
    return null;
  if (Ue(e))
    return [ea(e.enter), ea(e.leave)];
  {
    const t = ea(e);
    return [t, t];
  }
}
function ea(e) {
  return Zd(e);
}
function Zt(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[So] || (e[So] = /* @__PURE__ */ new Set())).add(t);
}
function xn(e, t) {
  t.split(/\s+/).forEach((o) => o && e.classList.remove(o));
  const n = e[So];
  n && (n.delete(t), n.size || (e[So] = void 0));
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
  const { type: a, timeout: i, propCount: s } = Oc(e, t);
  if (!a)
    return o();
  const c = a + "end";
  let u = 0;
  const d = () => {
    e.removeEventListener(c, p), r();
  }, p = (f) => {
    f.target === e && ++u >= s && d();
  };
  setTimeout(() => {
    u < s && d();
  }, i + 1), e.addEventListener(c, p);
}
function Oc(e, t) {
  const n = window.getComputedStyle(e), o = (m) => (n[m] || "").split(", "), l = o(`${Cn}Delay`), r = o(`${Cn}Duration`), a = cs(l, r), i = o(`${Ho}Delay`), s = o(`${Ho}Duration`), c = cs(i, s);
  let u = null, d = 0, p = 0;
  t === Cn ? a > 0 && (u = Cn, d = a, p = r.length) : t === Ho ? c > 0 && (u = Ho, d = c, p = s.length) : (d = Math.max(a, c), u = d > 0 ? a > c ? Cn : Ho : null, p = u ? u === Cn ? r.length : s.length : 0);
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
function Fa(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Gp(e, t, n) {
  const o = e[So];
  o && (t = (t ? [t, ...o] : [...o]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const sr = Symbol("_vod"), Ac = Symbol("_vsh"), qt = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[sr] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Ko(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: o }) {
    !t != !n && (o ? t ? (o.beforeEnter(e), Ko(e, !0), o.enter(e)) : o.leave(e, () => {
      Ko(e, !1);
    }) : Ko(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Ko(e, t);
  }
};
function Ko(e, t) {
  e.style.display = t ? e[sr] : "none", e[Ac] = !t;
}
const Yp = Symbol(""), Jp = /(?:^|;)\s*display\s*:/;
function Xp(e, t, n) {
  const o = e.style, l = et(n);
  let r = !1;
  if (n && !l) {
    if (t)
      if (et(t))
        for (const a of t.split(";")) {
          const i = a.slice(0, a.indexOf(":")).trim();
          n[i] == null && Kl(o, i, "");
        }
      else
        for (const a in t)
          n[a] == null && Kl(o, a, "");
    for (const a in n)
      a === "display" && (r = !0), Kl(o, a, n[a]);
  } else if (l) {
    if (t !== n) {
      const a = o[Yp];
      a && (n += ";" + a), o.cssText = n, r = Jp.test(n);
    }
  } else t && e.removeAttribute("style");
  sr in e && (e[sr] = r ? o.display : "", e[Ac] && (o.display = "none"));
}
const fs = /\s*!important$/;
function Kl(e, t, n) {
  if (_e(n))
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
const ps = ["Webkit", "Moz", "ms"], ta = {};
function Zp(e, t) {
  const n = ta[t];
  if (n)
    return n;
  let o = Ot(t);
  if (o !== "filter" && o in e)
    return ta[t] = o;
  o = xr(o);
  for (let l = 0; l < ps.length; l++) {
    const r = ps[l] + o;
    if (r in e)
      return ta[t] = r;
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
    n != null && (e[t] = t === "innerHTML" ? Ec(n) : n);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const i = r === "OPTION" ? e.getAttribute("value") || "" : e.value, s = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (i !== s || !("_value" in e)) && (e.value = s), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let a = !1;
  if (n === "" || n == null) {
    const i = typeof e[t];
    i === "boolean" ? n = vu(n) : n == null && i === "string" ? (n = "", a = !0) : i === "number" && (n = 0, a = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  a && e.removeAttribute(l || t);
}
function cn(e, t, n, o) {
  e.addEventListener(t, n, o);
}
function Qp(e, t, n, o) {
  e.removeEventListener(t, n, o);
}
const gs = Symbol("_vei");
function ev(e, t, n, o, l = null) {
  const r = e[gs] || (e[gs] = {}), a = r[t];
  if (o && a)
    a.value = o;
  else {
    const [i, s] = tv(t);
    if (o) {
      const c = r[t] = lv(
        o,
        l
      );
      cn(e, i, c, s);
    } else a && (Qp(e, i, a, s), r[t] = void 0);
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
let na = 0;
const nv = /* @__PURE__ */ Promise.resolve(), ov = () => na || (nv.then(() => na = 0), na = Date.now());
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
  if (_e(t)) {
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
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, av = (e, t, n, o, l, r) => {
  const a = l === "svg";
  t === "class" ? Gp(e, o, a) : t === "style" ? Xp(e, n, o) : Cr(t) ? Qa(t) || ev(e, t, n, o, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : iv(e, t, o, a)) ? (hs(e, t, o), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ms(e, t, o, a, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !et(o)) ? hs(e, Ot(t), o, r, t) : (t === "true-value" ? e._trueValue = o : t === "false-value" && (e._falseValue = o), ms(e, t, o, a));
};
function iv(e, t, n, o) {
  if (o)
    return !!(t === "innerHTML" || t === "textContent" || t in e && bs(t) && Ae(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const l = e.tagName;
    if (l === "IMG" || l === "VIDEO" || l === "CANVAS" || l === "SOURCE")
      return !1;
  }
  return bs(t) && et(n) ? !1 : t in e;
}
const Pc = /* @__PURE__ */ new WeakMap(), Tc = /* @__PURE__ */ new WeakMap(), ur = Symbol("_moveCb"), ws = Symbol("_enterCb"), sv = (e) => (delete e.props.mode, e), uv = /* @__PURE__ */ sv({
  name: "TransitionGroup",
  props: /* @__PURE__ */ rt({}, Hp, {
    tag: String,
    moveClass: String
  }),
  setup(e, { slots: t }) {
    const n = it(), o = Nf();
    let l, r;
    return Fn(() => {
      if (!l.length)
        return;
      const a = e.moveClass || `${e.name || "v"}-move`;
      if (!vv(
        l[0].el,
        n.vnode.el,
        a
      )) {
        l = [];
        return;
      }
      l.forEach(dv), l.forEach(fv);
      const i = l.filter(pv);
      Fa(n.vnode.el), i.forEach((s) => {
        const c = s.el, u = c.style;
        Zt(c, a), u.transform = u.webkitTransform = u.transitionDuration = "";
        const d = c[ur] = (p) => {
          p && p.target !== c || (!p || p.propertyName.endsWith("transform")) && (c.removeEventListener("transitionend", d), c[ur] = null, xn(c, a));
        };
        c.addEventListener("transitionend", d);
      }), l = [];
    }), () => {
      const a = Fe(e), i = Kp(a);
      let s = a.tag || ve;
      if (l = [], r)
        for (let c = 0; c < r.length; c++) {
          const u = r[c];
          u.el && u.el instanceof Element && (l.push(u), cl(
            u,
            Oa(
              u,
              i,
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
        u.key != null && cl(
          u,
          Oa(u, i, o, n)
        );
      }
      return j(s, null, r);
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
  const o = e.cloneNode(), l = e[So];
  l && l.forEach((i) => {
    i.split(/\s+/).forEach((s) => s && o.classList.remove(s));
  }), n.split(/\s+/).forEach((i) => i && o.classList.add(i)), o.style.display = "none";
  const r = t.nodeType === 1 ? t : t.parentNode;
  r.appendChild(o);
  const { hasTransform: a } = Oc(o);
  return r.removeChild(o), a;
}
const Mn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return _e(t) ? (n) => Nl(t, n) : t;
};
function mv(e) {
  e.target.composing = !0;
}
function Cs(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Dt = Symbol("_assign"), vl = {
  created(e, { modifiers: { lazy: t, trim: n, number: o } }, l) {
    e[Dt] = Mn(l);
    const r = o || l.props && l.props.type === "number";
    cn(e, t ? "change" : "input", (a) => {
      if (a.target.composing) return;
      let i = e.value;
      n && (i = i.trim()), r && (i = Zl(i)), e[Dt](i);
    }), n && cn(e, "change", () => {
      e.value = e.value.trim();
    }), t || (cn(e, "compositionstart", mv), cn(e, "compositionend", Cs), cn(e, "change", Cs));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: o, trim: l, number: r } }, a) {
    if (e[Dt] = Mn(a), e.composing) return;
    const i = (r || e.type === "number") && !/^0\d/.test(e.value) ? Zl(e.value) : e.value, s = t ?? "";
    i !== s && (document.activeElement === e && e.type !== "range" && (o && t === n || l && e.value.trim() === s) || (e.value = s));
  }
}, hv = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Dt] = Mn(n), cn(e, "change", () => {
      const o = e._modelValue, l = Eo(e), r = e.checked, a = e[Dt];
      if (_e(o)) {
        const i = ni(o, l), s = i !== -1;
        if (r && !s)
          a(o.concat(l));
        else if (!r && s) {
          const c = [...o];
          c.splice(i, 1), a(c);
        }
      } else if (To(o)) {
        const i = new Set(o);
        r ? i.add(l) : i.delete(l), a(i);
      } else
        a($c(e, r));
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
  if (_e(t))
    l = ni(t, o.props.value) > -1;
  else if (To(t))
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
      e[Dt](Eo(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, o) {
    e[Dt] = Mn(o), t !== n && (e.checked = to(t, o.props.value));
  }
}, rl = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, o) {
    const l = To(t);
    cn(e, "change", () => {
      const r = Array.prototype.filter.call(e.options, (a) => a.selected).map(
        (a) => n ? Zl(Eo(a)) : Eo(a)
      );
      e[Dt](
        e.multiple ? l ? new Set(r) : r : r[0]
      ), e._assigning = !0, ze(() => {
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
  const n = e.multiple, o = _e(t);
  if (!(n && !o && !To(t))) {
    for (let l = 0, r = e.options.length; l < r; l++) {
      const a = e.options[l], i = Eo(a);
      if (n)
        if (o) {
          const s = typeof i;
          s === "string" || s === "number" ? a.selected = t.some((c) => String(c) === String(i)) : a.selected = ni(t, i) > -1;
        } else
          a.selected = t.has(i);
      else if (to(Eo(a), t)) {
        e.selectedIndex !== l && (e.selectedIndex = l);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Eo(e) {
  return "_value" in e ? e._value : e.value;
}
function $c(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const yv = {
  created(e, t, n) {
    Pl(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    Pl(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, o) {
    Pl(e, t, n, o, "beforeUpdate");
  },
  updated(e, t, n, o) {
    Pl(e, t, n, o, "updated");
  }
};
function bv(e, t) {
  switch (e) {
    case "SELECT":
      return rl;
    case "TEXTAREA":
      return vl;
    default:
      switch (t) {
        case "checkbox":
          return hv;
        case "radio":
          return gv;
        default:
          return vl;
      }
  }
}
function Pl(e, t, n, o, l) {
  const a = bv(
    e.tagName,
    n.props && n.props.type
  )[l];
  a && a(e, t, n, o);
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
}, Xe = (e, t) => {
  const n = e._withMods || (e._withMods = {}), o = t.join(".");
  return n[o] || (n[o] = ((l, ...r) => {
    for (let a = 0; a < t.length; a++) {
      const i = Cv[t[a]];
      if (i && i(l, t)) return;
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
}, bt = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), o = t.join(".");
  return n[o] || (n[o] = ((l) => {
    if (!("key" in l))
      return;
    const r = gn(l.key);
    if (t.some(
      (a) => a === r || _v[a] === r
    ))
      return e(l);
  }));
}, xv = /* @__PURE__ */ rt({ patchProp: av }, Up);
let Ss;
function Sv() {
  return Ss || (Ss = vp(xv));
}
const Ev = ((...e) => {
  const t = Sv().createApp(...e), { mount: n } = t;
  return t.mount = (o) => {
    const l = Ov(o);
    if (!l) return;
    const r = t._component;
    !Ae(r) && !r.render && !r.template && (r.template = l.innerHTML), l.nodeType === 1 && (l.textContent = "");
    const a = n(l, !1, kv(l));
    return l instanceof Element && (l.removeAttribute("v-cloak"), l.setAttribute("data-v-app", "")), a;
  }, t;
});
function kv(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Ov(e) {
  return et(e) ? document.querySelector(e) : e;
}
function qa(e) {
  return typeof e == "string" ? `'${e}'` : new Pv().serialize(e);
}
const Av = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", Tl = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[Av.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function oa(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let o = 0;
  for (let l = 0; l < n; l++) {
    const r = e.charCodeAt(l), a = t.charCodeAt(l);
    if (r === a) continue;
    const i = r < 128 && Tl[r] ? Tl[r] : r + 128, s = a < 128 && Tl[a] ? Tl[a] : a + 128;
    if (i !== s) return i < s ? -1 : 1;
    o === 0 && (o = r > a ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : o;
}
const Pv = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      Vi(this, t, /* @__PURE__ */ new Map());
    }
    compare(o, l) {
      const r = typeof o, a = typeof l;
      return r === "string" && a === "string" ? oa(o, l) : r === "number" && a === "number" ? o - l : oa(this.serialize(o, !0), this.serialize(l, !0));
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
      const r = o.constructor, a = r === Object || r === void 0 ? "" : r.name;
      if (a !== "" && globalThis[a] === r) return this.serializeBuiltInType(a, o);
      if ("toJSON" in o && typeof o.toJSON == "function") {
        const c = o.toJSON();
        return a + (c !== null && typeof c == "object" ? this.$object(c) : `(${this.serialize(c)})`);
      }
      const i = Object.keys(o).sort(oa);
      let s = `${a}{`;
      for (let c = 0; c < i.length; c++) {
        const u = i[c];
        s += `${u}:${this.serialize(o[u])}`, c < i.length - 1 && (s += ",");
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
      const r = Array.from(l).sort((i, s) => this.compare(i[0], s[0]));
      let a = `${o}{`;
      for (let i = 0; i < r.length; i++) {
        const [s, c] = r[i];
        a += `${this.serialize(s, !0)}:${this.serialize(c)}`, i < r.length - 1 && (a += ",");
      }
      return a + "}";
    }
    $object(o) {
      let l = jo(this, t).get(o);
      return l === void 0 && (jo(this, t).set(o, `#${jo(this, t).size}`), l = this.serializeObject(o), jo(this, t).set(o, l)), l;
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
  return e === t || qa(e) === qa(t);
}
function Tv(e, t, n) {
  const o = e.findIndex((i) => Pn(i, t)), l = e.findIndex((i) => Pn(i, n));
  if (o === -1 || l === -1) return [];
  const [r, a] = [o, l].sort((i, s) => i - s);
  return e.slice(r, a + 1);
}
function la(e, t = Number.NEGATIVE_INFINITY, n = Number.POSITIVE_INFINITY) {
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
  }, (l) => (wl(t, l), l)];
}
function Fv(e, t, n) {
  const o = Symbol.for(`reka-ui@${e}:${Iv(t, n)}`);
  return Rv(t, o);
}
function tt(e, t) {
  return Fv($v, e, t);
}
function gi(e) {
  return typeof e == "string" && !e.includes("-");
}
function Nn(e, t, n) {
  return !n && t !== "template" && gi(t) ? e || void 0 : e;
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
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && gi(e) && e !== "template" && !qv.includes(e) ? "true" : void 0;
}
function Ye() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function yi(e, t, n) {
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
function ao(e, t) {
  return $o() ? (Io(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function zl() {
  const e = /* @__PURE__ */ new Set(), t = (r) => {
    e.delete(r);
  };
  return {
    on: (r) => {
      e.add(r);
      const a = () => t(r);
      return ao(a), { off: a };
    },
    off: t,
    trigger: (...r) => Promise.all(Array.from(e).map((a) => a(...r))),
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
}, Es = /* @__PURE__ */ Uv();
function Uv() {
  var e, t, n;
  return at && !!(!((e = window) === null || e === void 0 || (e = e.navigator) === null || e === void 0) && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) === null || t === void 0 || (t = t.navigator) === null || t === void 0 ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test((n = window) === null || n === void 0 ? void 0 : n.navigator.userAgent));
}
function Wl(e) {
  return Array.isArray(e) ? e : [e];
}
function Hv(e) {
  return it();
}
// @__NO_SIDE_EFFECTS__
function Kv(e) {
  if (!at) return e;
  let t = 0, n, o;
  const l = () => {
    t -= 1, o && t <= 0 && (o.stop(), n = void 0, o = void 0);
  };
  return ((...r) => (t += 1, o || (o = yu(!0), n = o.run(() => e(...r))), ao(l), n));
}
function Rc(e, t = 1e4) {
  return Lu((n, o) => {
    let l = Je(e), r;
    const a = () => setTimeout(() => {
      l = Je(e), o();
    }, Je(t));
    return ao(() => {
      clearTimeout(r);
    }), {
      get() {
        return n(), l;
      },
      set(i) {
        l = i, o(), clearTimeout(r), r = a();
      }
    };
  });
}
function zv(e, t) {
  Hv() && $t(e, t);
}
function Wv(e, t, n = {}) {
  const { immediate: o = !0, immediateCallback: l = !1 } = n, r = ct(!1);
  let a;
  function i() {
    a && (clearTimeout(a), a = void 0);
  }
  function s() {
    r.value = !1, i();
  }
  function c(...u) {
    l && e(), i(), r.value = !0, a = setTimeout(() => {
      r.value = !1, a = void 0, e(...u);
    }, Je(t));
  }
  return o && (r.value = !0, at && c()), ao(s), {
    isPending: Sn(r),
    start: c,
    stop: s
  };
}
function Gv(e = 1e3, t = {}) {
  const { controls: n = !1, callback: o } = t, l = Wv(o ?? jv, e, t), r = P(() => !l.isPending.value);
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
const Ro = at ? window : void 0;
function Lt(e) {
  var t;
  const n = Je(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function no(...e) {
  const t = (o, l, r, a) => (o.addEventListener(l, r, a), () => o.removeEventListener(l, r, a)), n = P(() => {
    const o = Wl(Je(e[0])).filter((l) => l != null);
    return o.every((l) => typeof l != "string") ? o : void 0;
  });
  return Yv(() => {
    var o, l;
    return [
      (o = (l = n.value) === null || l === void 0 ? void 0 : l.map((r) => Lt(r))) !== null && o !== void 0 ? o : [Ro].filter((r) => r != null),
      Wl(Je(n.value ? e[1] : e[0])),
      Wl(v(n.value ? e[2] : e[1])),
      Je(n.value ? e[3] : e[2])
    ];
  }, ([o, l, r, a], i, s) => {
    if (!(o != null && o.length) || !(l != null && l.length) || !(r != null && r.length)) return;
    const c = Nv(a) ? { ...a } : a, u = o.flatMap((d) => l.flatMap((p) => r.map((f) => t(d, p, f, c))));
    s(() => {
      u.forEach((d) => d());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function Fc() {
  const e = ct(!1), t = it();
  return t && We(() => {
    e.value = !0;
  }, t), e;
}
// @__NO_SIDE_EFFECTS__
function qc(e) {
  const t = /* @__PURE__ */ Fc();
  return P(() => (t.value, !!e()));
}
function Jv(e, t, n = {}) {
  const { window: o = Ro, ...l } = n;
  let r;
  const a = /* @__PURE__ */ qc(() => o && "MutationObserver" in o), i = () => {
    r && (r.disconnect(), r = void 0);
  }, s = fe(P(() => {
    const d = Wl(Je(e)).map(Lt).filter(Vv);
    return new Set(d);
  }), (d) => {
    i(), a.value && d.size && (r = new MutationObserver(t), d.forEach((p) => r.observe(p, l)));
  }, {
    immediate: !0,
    flush: "post"
  }), c = () => r == null ? void 0 : r.takeRecords(), u = () => {
    s(), i();
  };
  return ao(u), {
    isSupported: a,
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
  const { target: l = Ro, eventName: r = "keydown", passive: a = !1, dedupe: i = !1 } = o, s = Xv(t);
  return no(l, r, (u) => {
    u.repeat && Je(i) || s(u) && n(u);
  }, a);
}
function Zv(e, t = {}) {
  const { immediate: n = !0, fpsLimit: o = null, window: l = Ro, once: r = !1 } = t, a = ct(!1), i = P(() => {
    const f = Je(o);
    return f ? 1e3 / f : null;
  });
  let s = 0, c = null;
  function u(f) {
    if (!a.value || !l) return;
    s || (s = f);
    const m = f - s;
    if (i.value && m < i.value) {
      c = l.requestAnimationFrame(u);
      return;
    }
    if (s = f, e({
      delta: m,
      timestamp: f
    }), r) {
      a.value = !1, c = null;
      return;
    }
    c = l.requestAnimationFrame(u);
  }
  function d() {
    !a.value && l && (a.value = !0, s = 0, c = l.requestAnimationFrame(u));
  }
  function p() {
    a.value = !1, c != null && l && (l.cancelAnimationFrame(c), c = null);
  }
  return n && d(), ao(p), {
    isActive: Sn(a),
    pause: p,
    resume: d
  };
}
function Qv(e) {
  return JSON.parse(JSON.stringify(e));
}
function em(e, t, n = {}) {
  const { window: o = Ro, ...l } = n;
  let r;
  const a = /* @__PURE__ */ qc(() => o && "ResizeObserver" in o), i = () => {
    r && (r.disconnect(), r = void 0);
  }, s = fe(P(() => {
    const u = Je(e);
    return Array.isArray(u) ? u.map((d) => Lt(d)) : [Lt(u)];
  }), (u) => {
    if (i(), a.value && o) {
      r = new ResizeObserver(t);
      for (const d of u) d && r.observe(d, l);
    }
  }, {
    immediate: !0,
    flush: "post"
  }), c = () => {
    i(), s();
  };
  return ao(c), {
    isSupported: a,
    stop: c
  };
}
// @__NO_SIDE_EFFECTS__
function nn(e, t, n, o = {}) {
  var l, r;
  const { clone: a = !1, passive: i = !1, eventName: s, deep: c = !1, defaultValue: u, shouldEmit: d } = o, p = it(), f = n || (p == null ? void 0 : p.emit) || (p == null || (l = p.$emit) === null || l === void 0 ? void 0 : l.bind(p)) || (p == null || (r = p.proxy) === null || r === void 0 || (r = r.$emit) === null || r === void 0 ? void 0 : r.bind(p == null ? void 0 : p.proxy));
  let m = s;
  t || (t = "modelValue"), m = m || `update:${t.toString()}`;
  const h = (_) => a ? typeof a == "function" ? a(_) : Qv(_) : _, y = () => Lv(e[t]) ? h(e[t]) : u, b = (_) => {
    d ? d(_) && f(m, _) : f(m, _);
  };
  if (i) {
    const _ = F(y());
    let g = !1;
    return fe(() => e[t], (C) => {
      g || (g = !0, _.value = h(C), ze(() => g = !1));
    }), fe(_, (C) => {
      !g && (C !== e[t] || c) && b(C);
    }, { deep: c }), _;
  } else return P({
    get() {
      return y();
    },
    set(_) {
      b(_);
    }
  });
}
function bi(e) {
  return e ? e.flatMap((t) => t.type === ve ? bi(t.children) : [t]) : [];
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
const lm = (e, ...t) => om(e, tm[e], t[0]), [Fo, PC] = /* @__PURE__ */ tt("ConfigProvider"), cr = /* @__PURE__ */ new WeakMap();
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
const ks = Symbol("useBodyScrollLock"), rm = /* @__PURE__ */ Kv(() => {
  const e = F(/* @__PURE__ */ new Map()), t = F();
  let n, o, l = 0;
  const r = P(() => {
    for (const u of e.value.values()) if (u) return !0;
    return !1;
  }), a = Fo({ scrollBody: F(!0) });
  let i = null;
  const s = () => {
    if (n && (document.body.style.paddingRight = n.paddingRight, document.body.style.marginRight = n.marginRight, n = void 0), Lc(document, ks), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", o !== void 0) {
      const { style: u } = document.documentElement;
      u.removeProperty("overflow");
      for (const { property: d, value: p, priority: f } of o) u.setProperty(d, p, f);
      o = void 0;
    }
    Es && (i == null || i()), t.value = void 0;
  }, c = (u) => {
    if (document.body.style.overflow = "hidden", u && o === void 0) {
      const { style: d } = document.documentElement;
      o = am(d), d.overflow = "hidden";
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
      const b = (h = a.scrollBody) == null ? void 0 : h.value;
      if (b) {
        const _ = typeof b == "object" ? b : {}, { padding: g = _.margin !== !0, margin: C = !1 } = _, R = getComputedStyle(document.body), q = (S, M) => S === !0 ? `${(Number.parseFloat(M) || 0) + f}px` : typeof S == "number" ? `${S}px` : String(S), V = g === !1 ? void 0 : q(g, R.paddingRight), N = C === !1 ? void 0 : q(C, R.marginRight);
        V !== void 0 && (y.paddingRight = V), N !== void 0 && (y.marginRight = N);
      }
      document.documentElement.style.setProperty("--scrollbar-width", `${f}px`), c(m);
    }
    if (Es) {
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
      i = () => {
        b(), _();
      };
    }
    ze(() => {
      !r.value || p !== l || (Dc(document, ks), c(m));
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function wi(e) {
  const t = Math.random().toString(36).substring(2, 7), n = rm();
  n.value.set(t, e ?? !1);
  const o = P({
    get: () => n.value.get(t) ?? !1,
    set: (l) => n.value.set(t, l)
  });
  return zv(() => {
    n.value.delete(t);
  }), o;
}
function am(e) {
  const t = (o) => ({
    property: o,
    value: e.getPropertyValue(o),
    priority: e.getPropertyPriority(o)
  }), n = [t("overflow-x"), t("overflow-y")].filter(({ value: o }) => o);
  return n.length ? n : [t("overflow")].filter(({ value: o }) => o);
}
const im = /\bsize\b/;
function Os(e) {
  const { contain: t, containerType: n, contentVisibility: o } = getComputedStyle(e);
  return !!t && t !== "none" || im.test(n ?? "") || !!o && o !== "visible";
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
  const t = F(!1), n = F(!0), o = F(!1), l = P(() => t.value && n.value);
  function r() {
    t.value = !0, n.value = !0, o.value = !1;
  }
  function a(s) {
    s.data && (um.test(s.data) ? (n.value = !0, o.value = !0) : dm() && !o.value && (n.value = !1));
  }
  function i(s) {
    ze(() => {
      t.value = !1, e == null || e(s);
    });
  }
  return {
    isComposing: t,
    shouldDeferInput: l,
    handleCompositionStart: r,
    handleCompositionUpdate: a,
    handleCompositionEnd: i
  };
}
function Ci(e) {
  const t = Fo({ dir: F("ltr") });
  return P(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function Lr(e) {
  const t = it(), n = t == null ? void 0 : t.type.emits, o = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((l) => {
    o[Zo(Ot(l))] = (...r) => e(l, ...r);
  }), o;
}
const As = /^[\x20-\x7E]*$/, Ma = new RegExp("\\p{M}", "gu"), fm = /[\p{P}\s]/u, pm = new RegExp("\\p{Decimal_Number}{2}", "u");
function Ps(e, t) {
  if (t != null && t.ignorePunctuation && fm.test(e) || t != null && t.numeric && pm.test(e)) return !0;
  if (As.test(e)) return !1;
  const n = e.normalize("NFD").replace(Ma, "");
  return n.length !== e.length || !As.test(n);
}
function vm(e) {
  const t = P(() => v(e)), n = P(() => new Intl.Collator("en", {
    usage: "search",
    ...t.value
  })), o = P(() => {
    var i;
    const r = n.value.compare;
    if (((i = t.value) == null ? void 0 : i.usage) !== "sort") return r;
    const a = new Intl.Collator("en", {
      ...t.value,
      usage: "search"
    }).compare;
    return (s, c) => {
      const u = r(s, c);
      return u === 0 ? 0 : a(s, c) || u;
    };
  });
  function l(r, a, i) {
    if (a.length === 0) return !0;
    r = r.normalize("NFC"), a = a.normalize("NFC");
    const s = n.value.compare;
    if (r[i](a)) return !0;
    if (!r.length) return !1;
    const c = Math.min(r.length, a.length), u = r.length - c, d = i === "endsWith" ? u : 0, p = i === "startsWith" ? 0 : u;
    for (let _ = d; _ <= p; _++) if (s(r.slice(_, _ + c), a) === 0) return !0;
    const f = t.value;
    if (!Ps(r, f) && !Ps(a, f)) return !1;
    const m = [0];
    for (const _ of r) m.push(m.at(-1) + _.length);
    const h = o.value, y = i === "startsWith" ? 1 : m.length - 1, b = i !== "startsWith" && r.search(Ma) < 0 && a.search(Ma) < 0;
    for (let _ = 0; _ < y; _++) {
      const g = m[_], C = r.slice(g, m[_ + 1]);
      if (b && _ + 1 < y && s(C, "") === 0) {
        if (i === "includes" && s(C, a) === 0) return !0;
        continue;
      }
      const R = h(r.slice(g), a);
      if (R === 0) return !0;
      if (i === "endsWith" || _ + 2 === m.length) continue;
      const q = h(C, a);
      if (q === 0) return !0;
      if (q > 0 || R < 0) continue;
      let V = _ + 2, N = m.length - 2;
      for (; V <= N; ) {
        const S = Math.floor((V + N) / 2), M = h(r.slice(g, m[S]), a);
        if (M === 0) return !0;
        M < 0 ? V = S + 1 : N = S - 1;
      }
    }
    return !1;
  }
  return {
    startsWith: (r, a) => l(r, a, "startsWith"),
    endsWith: (r, a) => l(r, a, "endsWith"),
    contains: (r, a) => l(r, a, "includes")
  };
}
let ra = 0;
function mm(e = !0) {
  Vt((t) => {
    if (!at || !Je(e)) return;
    const n = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", n[0] ?? dr()), document.body.insertAdjacentElement("beforeend", n[1] ?? dr()), ra++, t(() => {
      ra === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((o) => o.remove()), ra--;
    });
  });
}
function dr(e = "data-reka-focus-guard") {
  const t = document.createElement("span");
  return t.setAttribute(e, ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
function _i(e) {
  return P(() => {
    var t;
    return Je(e) ? !!((t = Lt(e)) != null && t.closest("form")) : !0;
  });
}
function Nc(e, t) {
  if (!t.default) return null;
  const n = bi(t.default()), o = n.findIndex((s) => s.type !== Yt);
  if (o === -1) return n;
  const l = n[o], r = l.props ? ke(e, l.props) : e;
  r !== e && delete r.ref;
  const a = qn({
    ...l,
    props: {}
  }, r);
  a.props.disabled === !1 && gi(a.type) && (a.props.disabled = void 0);
  const i = Ic(a.type, a.props);
  return i && (a.props["aria-disabled"] = i), n.length === 1 ? a : (n[o] = a, n);
}
const Ts = /* @__PURE__ */ me({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup() {
    const { attrs: e, slots: t } = it();
    return () => Nc(e, t);
  }
}), hm = [
  "area",
  "img",
  "input"
];
function Da(e) {
  return !!e && typeof e == "object" && (!!e.template || Da(e.extends) || Array.isArray(e.mixins) && e.mixins.some(Da));
}
function gm(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : Da(t);
}
const ym = /^[a-z][\w.-]*$/i, bm = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, wm = /[_.]/;
function Cm(e) {
  return !ym.test(e) || bm.test(e) ? !1 : e.includes("-") || !wm.test(e);
}
function _m(e) {
  return typeof e == "string" ? !Cm(e) : gm(e);
}
const Te = /* @__PURE__ */ me({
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
    const { attrs: t, slots: n } = it(), o = Fe(e);
    return () => {
      const l = o.as;
      if (o.asChild || l === "template") return Nc(t, n);
      if (typeof l == "string" && hm.includes(l)) return pt(l, t);
      const a = _m(l) ? "div" : l, i = Ic(a, t);
      return pt(a, i ? {
        ...t,
        "aria-disabled": i
      } : t, { default: n.default });
    };
  }
});
function xi(e) {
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
  const e = F(), t = P(() => xi(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function $e() {
  const e = it(), t = F(), n = P(() => a());
  function o() {
    var m;
    r((m = t.value) == null ? void 0 : m.$), n.value !== a() && Of(t);
  }
  Fn(o);
  let l;
  function r(m) {
    var h;
    for (; m; m = (h = m.subTree) == null ? void 0 : h.component)
      m.type === Te && !m.props.asChild && m.props.as !== "template" || (l ?? (l = /* @__PURE__ */ new WeakSet()), l.has(m) || (l.add(m), Fn(o, m)));
  }
  function a() {
    return xi(t.value);
  }
  if (!at) return {
    forwardRef: (m) => {
      t.value = m;
    },
    currentRef: t,
    currentElement: n
  };
  const i = Object.assign({}, e.exposed), s = {};
  for (const m in e.props) Object.defineProperty(s, m, {
    enumerable: !0,
    configurable: !0,
    get: () => e.props[m]
  });
  if (Object.keys(i).length > 0) for (const m in i) Object.defineProperty(s, m, {
    enumerable: !0,
    configurable: !0,
    get: () => i[m]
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
            var q, V;
            const C = t.value, R = C instanceof Element || (q = C == null ? void 0 : C.$) == null ? void 0 : q.exposed;
            return R && _ in R ? R[_] : (V = g == null ? void 0 : g.get) == null ? void 0 : V.call(g);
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
  const t = it(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((a, i) => {
    const s = (t == null ? void 0 : t.type.props[i]).default;
    return s !== void 0 && (a[i] = s), a;
  }, {}), o = [];
  let l;
  if (t) {
    const a = l = ct(0);
    Ir(() => {
      let i = 0;
      for (const s in t.vnode.props) if (o[i++] !== s) {
        a.value++;
        return;
      }
      i !== o.length && a.value++;
    });
  }
  const r = Vu(e);
  return P(() => {
    l == null || l.value;
    const a = {}, i = (t == null ? void 0 : t.vnode.props) ?? {};
    return o.length = 0, Object.keys(i).forEach((s) => {
      o.push(s), a[Ot(s)] = i[s];
    }), Object.keys({
      ...n,
      ...a
    }).reduce((s, c) => (r.value[c] !== void 0 && (s[c] = r.value[c]), s), {});
  });
}
function xm(e, t) {
  const n = jc(e), o = t ? Lr(t) : {};
  return P(() => ({
    ...n.value,
    ...o
  }));
}
function Uc() {
  var t, n;
  const e = (n = (t = it()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const aa = Symbol.for("reka-ui:agent"), fn = globalThis[aa] || (globalThis[aa] = {});
function qo(e, t, n, o, l) {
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
}, uo = /* @__PURE__ */ new WeakMap(), $l = /* @__PURE__ */ new WeakMap(), Il = {}, ia = 0, Kc = function(e) {
  return e && (e.host || Kc(e.parentNode));
}, Em = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var o = Kc(n);
    return o && e.contains(o) ? o : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, km = function(e, t, n, o) {
  var l = Em(t, Array.isArray(e) ? e : [e]);
  Il[n] || (Il[n] = /* @__PURE__ */ new WeakMap());
  var r = Il[n], a = [], i = /* @__PURE__ */ new Set(), s = new Set(l), c = function(d) {
    !d || i.has(d) || (i.add(d), c(d.parentNode));
  };
  l.forEach(c);
  var u = function(d) {
    !d || s.has(d) || Array.prototype.forEach.call(d.children, function(p) {
      if (i.has(p))
        u(p);
      else
        try {
          var f = p.getAttribute(o), m = f !== null && f !== "false", h = (uo.get(p) || 0) + 1, y = (r.get(p) || 0) + 1;
          uo.set(p, h), r.set(p, y), a.push(p), h === 1 && m && $l.set(p, !0), y === 1 && p.setAttribute(n, "true"), m || p.setAttribute(o, "true");
        } catch (b) {
          console.error("aria-hidden: cannot operate on ", p, b);
        }
    });
  };
  return u(t), i.clear(), ia++, function() {
    a.forEach(function(d) {
      var p = uo.get(d) - 1, f = r.get(d) - 1;
      uo.set(d, p), r.set(d, f), p || ($l.has(d) || d.removeAttribute(o), $l.delete(d)), f || d.removeAttribute(n);
    }), ia--, ia || (uo = /* @__PURE__ */ new WeakMap(), uo = /* @__PURE__ */ new WeakMap(), $l = /* @__PURE__ */ new WeakMap(), Il = {});
  };
}, Om = function(e, t, n) {
  n === void 0 && (n = "data-aria-hidden");
  var o = Array.from(Array.isArray(e) ? e : [e]), l = Sm(e);
  return l ? (o.push.apply(o, Array.from(l.querySelectorAll("[aria-live], script"))), km(o, l, n, "aria-hidden")) : function() {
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
    let a = !1;
    if (r(() => {
      a = !0;
    }), await ze(), await ze(), a) return;
    let i = !1;
    try {
      i = !!(o != null && o.closest("[popover]:not(:popover-open)"));
    } catch {
    }
    i || ((s = fn.hiding) == null || s.call(fn), t = Om(o));
  }, { flush: "sync" }), $t(n);
}
function mn(e, t = "reka") {
  const n = Fo({ useId: void 0 }), o = n.useId ? n.useId() : Tr();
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
const La = /* @__PURE__ */ new WeakMap();
function Tm(e, t, n) {
  let o = La.get(e);
  o || La.set(e, o = {});
  let l = o[t];
  if (l) return l;
  if (l = o[t] = {
    claims: /* @__PURE__ */ new Map(),
    types: /* @__PURE__ */ new Set(),
    id: ct()
  }, n) {
    const r = Object.getOwnPropertyDescriptor(e, t);
    let a = r == null ? void 0 : r.value;
    const i = r != null && r.get ? () => r.get.call(e) : () => a, { types: s, id: c } = l;
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !0,
      get() {
        const u = it(), d = i();
        return u && s.has(u.type) ? d : c.value || d;
      },
      set: r != null && r.set ? (u) => {
        r.set.call(e, u);
      } : (u) => {
        a = u;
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
function Jo(e, t) {
  if (e) {
    if (e.component)
      t(e.component), Jo(e.component.subTree, t);
    else if (e.suspense)
      Jo(e.suspense.activeBranch, t), Jo(e.suspense.pendingBranch, t);
    else if (Array.isArray(e.children)) for (const n of e.children) Jo(n, t);
  }
}
function Im(e, t) {
  var o;
  const n = $m(e, t);
  !n || !n.update || ((o = n.proxy) == null || o.$forceUpdate(), Jo(n.subTree, (l) => {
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
  const a = !((d = La.get(t)) != null && d[n]), i = Tm(t, n, o);
  i.types.add(e.type);
  const s = () => {
    const p = l && Wc(e) || zc(e);
    p ? i.claims.set(e, p) : i.claims.delete(e), $s(i);
  };
  s(), a && o && Im(e, t);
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
    r ? We(p, e) : p(), Fn(p, e);
  } else Ir(s, e);
  $t(() => {
    c == null || c.disconnect(), i.claims.delete(e), $s(i);
  }, e);
}
function Gc(e, t, n = !0) {
  const o = it();
  if (!o) return;
  const l = !!o.props.asChild;
  zc(o) ? Rs(o, e, t, n, l, !0) : l && We(() => {
    Wc(o) && Rs(o, e, t, n, !0, !1);
  });
}
function Rm(e) {
  const t = F(), n = P(() => {
    var r;
    return ((r = t.value) == null ? void 0 : r.width) ?? 0;
  }), o = P(() => {
    var r;
    return ((r = t.value) == null ? void 0 : r.height) ?? 0;
  });
  let l;
  return We(() => {
    const r = Lt(e);
    r ? (t.value = {
      width: r.offsetWidth,
      height: r.offsetHeight
    }, l = new ResizeObserver((a) => {
      if (!Array.isArray(a) || !a.length) return;
      const i = a[0];
      let s, c;
      if ("borderBoxSize" in i) {
        const u = i.borderBoxSize, d = Array.isArray(u) ? u[0] : u;
        s = d.inlineSize, c = d.blockSize;
      } else
        s = r.offsetWidth, c = r.offsetHeight;
      t.value = {
        width: s,
        height: c
      };
    }), l.observe(r, { box: "border-box" })) : t.value = void 0;
  }), Pt(() => {
    l == null || l.disconnect(), l = void 0;
  }), {
    width: n,
    height: o
  };
}
function Fm(e, t) {
  const n = F(e);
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
  return ((e = Fo(null)) == null ? void 0 : e.translate) ?? lm;
}
const Fs = /* @__PURE__ */ new WeakMap();
function Yc(e) {
  let t = Fs.get(e);
  return t || (t = F(0), Fs.set(e, t)), t;
}
function Jc(e, t) {
  for (const n of t) {
    const o = F(e[n]);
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
    var i;
    const a = (i = t.value) == null ? void 0 : i.id;
    a && a !== e.triggerId && (e.triggerId = a);
  };
  We(r), Fn(r);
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
  const n = Yc(e), o = it();
  let l = !1;
  const r = (p) => {
    p !== l && (l = p, n.value += p ? 1 : -1);
  };
  let a = !1;
  const i = () => {
    const p = t.value;
    return !!p && (a ? p.isConnected : !!p.parentNode);
  };
  let s, c;
  const u = () => {
    var f;
    if (s ?? (s = new MutationObserver(() => {
      var m;
      i() ? !a && t.value.parentNode !== c && u() : (r(!1), a ? s.disconnect() : (m = o.proxy) == null || m.$forceUpdate());
    })), s.disconnect(), a) {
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
    r(i()), u();
  };
  Qu(() => {
    for (let p = o.parent; p && !a; p = p.parent) a = !!p.isDeactivated;
    r(!a);
  }), We(d), fe(t, d, { flush: "post" }), ui(() => {
    a = !1, d();
  }), ci(() => {
    a = !0, d();
  }), $t(() => {
    s == null || s.disconnect(), r(!1);
  });
}
function Qc(e, t = e) {
  const n = Yc(t);
  return P(() => n.value > 0 && e.contentId || void 0);
}
function Dm(e) {
  var t, n;
  return ((t = e.value) == null ? void 0 : t.textValue) || ((n = e.ref.textContent) == null ? void 0 : n.trim()) || "";
}
function Lm(e) {
  const t = Rc("", 1e3), n = (r, a, i) => (t.value = t.value + r, Bm(a, t.value, i, Dm));
  return {
    search: t,
    handleTypeaheadSearch: (r, a) => {
      const i = n(r, a, a.find((s) => s.ref === Ye()));
      return i && i.ref.focus(), i == null ? void 0 : i.ref;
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
  const r = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, a = n ? e.indexOf(n) : -1;
  let i = Vm(e, Math.max(a, 0));
  r.length === 1 && (i = i.filter((u) => u !== n));
  const c = i.find((u) => o(u).toLowerCase().startsWith(r.toLowerCase()));
  return c !== n ? c : void 0;
}
function Nm(e, t) {
  var _;
  const n = F(), o = F("none"), l = F(e), r = e.value ? "mounted" : "unmounted";
  let a;
  const i = ((_ = t.value) == null ? void 0 : _.ownerDocument.defaultView) ?? Ro, { state: s, dispatch: c } = Fm(r, {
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
      const R = new CustomEvent(g, {
        bubbles: !1,
        cancelable: !1
      });
      (C = t.value) == null || C.dispatchEvent(R);
    }
  };
  let d = !1;
  const p = () => {
    u("enter"), zo(t.value) === "none" && u("after-enter");
  };
  fe(e, async (g, C) => {
    var q;
    const R = C !== g;
    if (await ze(), R) {
      d = !1;
      const V = o.value, N = zo(t.value);
      g ? (c("MOUNT"), t.value ? p() : d = !0) : N === "none" || N === "undefined" || ((q = n.value) == null ? void 0 : q.display) === "none" ? (c("UNMOUNT"), u("leave"), u("after-leave")) : C && V !== N ? (c("ANIMATION_OUT"), u("leave")) : (c("UNMOUNT"), u("after-leave"));
    }
  }, { immediate: !0 });
  const f = (g) => {
    if (g.target !== t.value) return;
    const C = zo(t.value), R = C.includes(CSS.escape(g.animationName)), q = s.value === "mounted" ? "enter" : "leave";
    if (R && (u(`after-${q}`), c("ANIMATION_END"), !l.value)) {
      const V = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", a = i == null ? void 0 : i.setTimeout(() => {
        var N;
        ((N = t.value) == null ? void 0 : N.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = V);
      });
    }
    C === "none" && c("ANIMATION_END");
  }, m = (g) => {
    g.target === t.value && (o.value = zo(t.value));
  }, h = fe(t, (g, C, R) => {
    g ? (n.value = getComputedStyle(g), g.addEventListener("animationstart", m), g.addEventListener("animationcancel", f), g.addEventListener("animationend", f), R(() => {
      n.value = void 0, a !== void 0 && (i == null || i.clearTimeout(a)), g.removeEventListener("animationstart", m), g.removeEventListener("animationcancel", f), g.removeEventListener("animationend", f);
    }), d && (d = !1, p())) : c("ANIMATION_END");
  }, { immediate: !0 }), y = fe(s, (g) => {
    o.value = g === "mounted" ? zo(t.value) : "none";
  });
  return Pt(() => {
    h(), y(), a !== void 0 && (i == null || i.clearTimeout(a));
  }), { isPresent: P(() => ["mounted", "unmountSuspended"].includes(s.value)) };
}
function zo(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var Mo = /* @__PURE__ */ me({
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
    const { present: o, forceMount: l } = on(e), r = F(), { isPresent: a } = Nm(o, r);
    n({ present: a });
    let i = t.default({ present: a.value });
    i = bi(i || []);
    const s = it();
    if (i && (i == null ? void 0 : i.length) > 1) {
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
    return () => l.value || o.value || a.value ? pt(t.default({ present: a.value })[0], { ref: (u) => {
      const d = Lt(u);
      return d ? (typeof (d == null ? void 0 : d.hasAttribute) > "u" || (d != null && d.hasAttribute("data-reka-popper-content-wrapper") ? r.value = d.firstElementChild : r.value = d), d) : (r.value = void 0, d);
    } }) : null;
  }
});
function ed(e) {
  const t = Object.keys(e), n = $o(), o = ct(0);
  let l = !1;
  function r() {
    if (l = !0, !at || n && !n.active) return;
    const a = () => fe(t.map((i) => e[i]), () => {
      o.value++;
    }, {
      flush: "sync",
      once: !0
    });
    n ? n.run(a) : a();
  }
  return () => {
    const a = {};
    if (l) {
      for (const i of t) a[i] = e[i]();
      return a;
    }
    o.value;
    for (const i of t) {
      let s = !1, c;
      Object.defineProperty(a, i, {
        enumerable: !0,
        configurable: !0,
        get() {
          return s || (s = !0, c = e[i](), l || r()), c;
        }
      });
    }
    return a;
  };
}
const [wn, jm] = /* @__PURE__ */ tt("DialogRoot");
var Um = /* @__PURE__ */ me({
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
    }), r = F(), a = F(), i = F(!1), { modal: s, unmountOnHide: c } = on(n), u = wn(null), d = F(0);
    let p;
    if (u) {
      const m = Symbol("nestedDialog");
      fe([l, d], ([h, y]) => u.onNestedOpenChange(m, y + (h ? 1 : 0)), { immediate: !0 }), $t(() => u.onNestedOpenChange(m, 0));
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
      contentElement: a,
      overlayPresent: i,
      nestedOpenDialogCount: d,
      onNestedOpenChange: (m, h) => {
        p ?? (p = /* @__PURE__ */ new Map()), h > 0 ? p.set(m, h) : p.delete(m);
        let y = 0;
        for (const b of p.values()) y += b;
        d.value = y;
      }
    }, ["contentId"]));
    return qo("dialog", f, n), (m, h) => ae(m.$slots, "default", {
      open: v(l),
      close: () => l.value = !1
    });
  }
}), Hm = Um, Km = /* @__PURE__ */ me({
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
    $e();
    const n = wn();
    return (o, l) => (w(), K(v(Te), ke(t, {
      type: e.as === "button" ? "button" : void 0,
      onClick: l[0] || (l[0] = (r) => v(n).onOpenChange(!1))
    }), {
      default: T(() => [ae(o.$slots, "default")]),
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
    const l = ((r = o.dirs) == null ? void 0 : r.some((a) => a.dir === nd && co(a))) ?? !1;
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
}, sa = "focusScope.autoFocusOnMount", ua = "focusScope.autoFocusOnUnmount", Ms = {
  bubbles: !1,
  cancelable: !0
}, Va = /* @__PURE__ */ new WeakMap();
function ko(e) {
  var l;
  const t = e == null ? void 0 : e.ownerDocument;
  if (!t) return !1;
  const n = Va.get(e);
  for (let r = n == null ? void 0 : n.parent; r; r = r.parent) if (r.focusLeftAtUnmount !== void 0) return r.focusLeftAtUnmount;
  let o = t.activeElement;
  for (; (l = o == null ? void 0 : o.shadowRoot) != null && l.activeElement; ) o = o.shadowRoot.activeElement;
  if (!o || o === t.body || o === t.documentElement) return !1;
  for (let r = o; r; r = r.parentElement ?? r.getRootNode().host ?? null) {
    if (r === e) return !1;
    for (let a = Va.get(r); a; a = a.parent) if (a === n) return !1;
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
  const n = Ye();
  for (const o of e)
    if (_t(o, { select: t }), Ye() !== n) return !0;
}
function Ds(e, t = fr(e)) {
  const n = Na(t, e), o = Na([...t].reverse(), e);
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
function Oo(e) {
  return (e == null ? void 0 : e.tagName) === "INPUT" && e.type === "radio";
}
function Ba(e, t) {
  return Oo(e) && Oo(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function Ym(e, t) {
  const n = e.filter((l) => Oo(l) && l.checked && l.name !== "" && !Si(l, { upTo: t }));
  if (!n.length) return e;
  const o = Ye();
  return e.filter((l) => !Oo(l) || l === o || n.includes(l) || !n.some((r) => Ba(r, l)));
}
function od(e, t) {
  let n = e.indexOf(t);
  n === -1 && (n = e.findIndex((l) => Ba(l, t)));
  const o = Oo(t) ? [t] : [];
  return e.filter((l, r) => !Oo(l) || l.name === "" ? r > n : Si(l, {}) || !l.checked && o.some((a) => Ba(a, l)) ? !1 : (o.push(l), r > n));
}
function Na(e, t) {
  for (const n of e) if (!Si(n, { upTo: t })) return n;
}
function Si(e, { upTo: t }) {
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
function _t(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = Ye();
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
  if (o != null && o.hasAttribute("data-editable-root") && (n != null && n.hasAttribute("data-editable-root")) && ![...It.layersRoot].some((a) => a.contains(t) && !a.contains(e)))
    return !1;
  const l = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (o === n || l.indexOf(o) < l.indexOf(n)));
}
function eh(e, t, n = !0, o = () => !0) {
  const l = F(!1), r = F(() => {
  }), a = /* @__PURE__ */ new WeakMap();
  let i = !1, s = [], c = () => {
  };
  function u() {
    i = !1, c();
    const p = s;
    s = [], p.forEach((f) => f());
  }
  function d(p) {
    i ? s.push(p) : p();
  }
  return Vt((p) => {
    var _;
    if (!at || !Je(n)) return;
    const f = ((_ = t == null ? void 0 : t.value) == null ? void 0 : _.ownerDocument) ?? globalThis.document, m = () => u(), h = (g) => {
      i && u(), a.set(g, o());
    }, y = async (g) => {
      const C = g.target;
      if (!(!(t != null && t.value) || !C)) {
        if (!(a.get(g) ?? o())) {
          f.removeEventListener("click", r.value), l.value = !1;
          return;
        }
        if (ld(t.value, C)) {
          f.removeEventListener("click", r.value), l.value = !1;
          return;
        }
        if (g.target && !l.value) {
          let V = function() {
            yi(Xm, e, q);
          };
          var R = V;
          const q = { originalEvent: g };
          if (g.pointerType === "touch") {
            f.removeEventListener("click", r.value), r.value = () => {
              V(), u();
            }, f.addEventListener("click", r.value, { once: !0 }), i = !0, c();
            let N;
            const S = () => {
              window.clearTimeout(N), N = window.setTimeout(u);
            };
            f.addEventListener("click", S, !0), c = () => {
              window.clearTimeout(N), f.removeEventListener("click", S, !0), c = () => {
              };
            };
          } else V();
        } else f.removeEventListener("click", r.value);
        l.value = !1;
      }
    }, b = window.setTimeout(() => {
      f.addEventListener("pointerdown", h, !0), f.addEventListener("pointerdown", y), f.addEventListener("pointercancel", m, !0);
    }, 0);
    p(() => {
      window.clearTimeout(b), f.removeEventListener("pointerdown", h, !0), f.removeEventListener("pointerdown", y), f.removeEventListener("pointercancel", m, !0), f.removeEventListener("click", r.value), i = !1, s = [], c();
    });
  }), {
    onPointerDownCapture: () => {
      Je(n) && (l.value = !0);
    },
    runAfterTouchPress: d
  };
}
function th(e, t, n = !0) {
  const o = F(!1);
  return Vt((l) => {
    var i;
    if (!at || !Je(n)) return;
    const r = ((i = t == null ? void 0 : t.value) == null ? void 0 : i.ownerDocument) ?? globalThis.document, a = async (s) => {
      if (!(t != null && t.value)) return;
      await ze(), await ze();
      const c = s.target;
      !t.value || !c || ld(t.value, c) || s.target && !o.value && yi(Zm, e, { originalEvent: s });
    };
    r.addEventListener("focusin", a), l(() => r.removeEventListener("focusin", a));
  }), {
    onFocusCapture: () => {
      Je(n) && (o.value = !0);
    },
    onBlurCapture: () => {
      Je(n) && (o.value = !1);
    }
  };
}
var nh = /* @__PURE__ */ me({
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
    const n = e, o = t, l = P(() => n.present && !n.exiting), { forwardRef: r, currentElement: a } = $e(), i = P(() => {
      var f;
      return ((f = a.value) == null ? void 0 : f.ownerDocument) ?? globalThis.document;
    }), s = P(() => [...It.layersRoot].filter((f) => f.ownerDocument === i.value)), c = P(() => [...It.layersWithOutsidePointerEventsDisabled].filter((f) => f.ownerDocument === i.value)), u = P(() => {
      let f = -1;
      return s.value.forEach((m, h) => {
        c.value.includes(m) && (f = h);
      }), !!a.value && s.value.indexOf(a.value) >= f;
    }), d = eh(async (f) => {
      const m = [...It.branches].some((h) => h == null ? void 0 : h.contains(f.target));
      !l.value || m || (o("pointerDownOutside", f), o("interactOutside", f), await ze(), f.defaultPrevented || o("dismiss"));
    }, a, () => l.value, () => u.value), p = th((f) => d.runAfterTouchPress(() => {
      const m = [...It.branches].some((h) => h == null ? void 0 : h.contains(f.target));
      !l.value || m || (o("focusOutside", f), o("interactOutside", f), f.defaultPrevented || o("dismiss"));
    }), a);
    return no(a, "focus", p.onFocusCapture, { capture: !0 }), no(a, "blur", p.onBlurCapture, { capture: !0 }), Mc("Escape", (f) => {
      !l.value || !a.value || s.value.at(-1) !== a.value || (o("escapeKeyDown", f), f.defaultPrevented || (f.preventDefault(), o("dismiss")));
    }, { target: () => {
      var f;
      return ((f = i.value) == null ? void 0 : f.defaultView) ?? globalThis.window;
    } }), fe([
      a,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([f, m, h], y, b) => {
      if (!(!f || !h) && m) {
        const _ = f.ownerDocument;
        Dc(_, f), It.layersWithOutsidePointerEventsDisabled.add(f), b(() => {
          It.layersWithOutsidePointerEventsDisabled.delete(f), Lc(_, f);
        });
      }
    }, { immediate: !0 }), fe([a, l], ([f, m], h, y) => {
      !f || !m || (It.layersRoot.add(f), y(() => {
        It.layersRoot.delete(f);
      }));
    }, { immediate: !0 }), Vt((f) => {
      f(() => {
        a.value && (It.layersRoot.delete(a.value), It.layersWithOutsidePointerEventsDisabled.delete(a.value));
      });
    }), (f, m) => (w(), K(v(Te), {
      ref: v(r),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: Kt({ pointerEvents: c.value.length ? u.value ? "auto" : "none" : void 0 }),
      onPointerdownCapture: v(d).onPointerDownCapture
    }, {
      default: T(() => [ae(f.$slots, "default")]),
      _: 3
    }, 8, [
      "as-child",
      "as",
      "style",
      "onPointerdownCapture"
    ]));
  }
}), rd = nh, oh = /* @__PURE__ */ me({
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
    const t = e, { forwardRef: n, currentElement: o } = $e();
    let l = null;
    return We(() => {
      l = o.value, l && It.branches.add(l);
    }), Pt(() => {
      l && (It.branches.delete(l), l = null);
    }), (r, a) => (w(), K(v(Te), ke({ ref: v(n) }, t), {
      default: T(() => [ae(r.$slots, "default")]),
      _: 3
    }, 16));
  }
}), lh = oh;
const rh = /* @__PURE__ */ Dv(() => F([]));
function ah() {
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
var ih = /* @__PURE__ */ me({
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
    const n = e, o = t, { currentRef: l, currentElement: r } = $e(), a = F(null), i = ah(), s = { parent: dn(Vs, void 0) };
    wl(Vs, s), fe(r, (m) => {
      m && Va.set(m, s);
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
      const m = r.value, h = a.value;
      if (!n.trapped || u.paused || !m || h === null) return;
      const y = Ye();
      if (y && Gl(m, y)) {
        a.value = y;
        return;
      }
      m.contains(h) || _t(m);
    }
    Vt((m) => {
      var U, re;
      if (!at) return;
      const h = r.value;
      if (!n.trapped) return;
      const y = (h == null ? void 0 : h.ownerDocument) ?? document, b = h ? h.getRootNode() : y;
      let _ = [], g;
      function C() {
        _.forEach((oe) => oe.remove()), _ = [];
      }
      function R() {
        const oe = Ye();
        u.paused || !h || _.length || (oe == null ? void 0 : oe.tagName) !== "IFRAME" || !Gl(h, oe) || (a.value ?? (a.value = oe), _ = [dr("data-reka-focus-scope-guard"), dr("data-reka-focus-scope-guard")], h.before(_[0]), h.after(_[1]));
      }
      c = () => u.paused ? C() : R();
      function q() {
        clearTimeout(g), g = setTimeout(R, 0);
      }
      function V(oe) {
        const D = oe.target, A = _.indexOf(D);
        if (C(), !(u.paused || !h))
          if (A !== -1 && n.loop) {
            const [E, I] = Ds(h);
            a.value = (A === 0 ? I : E) ?? a.value, _t(a.value, { select: !0 });
          } else h.contains(D) ? a.value = D : _t(a.value, { select: !0 });
      }
      function N(oe) {
        if (u.paused || !h) return;
        const D = oe.relatedTarget;
        D !== null && (h.contains(D) || _t(a.value, { select: !0 }));
      }
      function S(oe) {
        oe.some((D) => D.removedNodes.length > 0) && d();
      }
      function M(oe) {
        if (u.paused || !h) return;
        const D = oe.composedPath()[0];
        Gl(h, D) || _t(a.value, { select: !0 });
      }
      b.addEventListener("focusin", V), b.addEventListener("focusout", N), b !== y && y.addEventListener("focusin", M), (U = y.defaultView) == null || U.addEventListener("blur", q), ((re = Ye()) == null ? void 0 : re.tagName) === "IFRAME" && q();
      const Q = new MutationObserver(S);
      h && Q.observe(h, {
        childList: !0,
        subtree: !0
      }), m(() => {
        var oe;
        b.removeEventListener("focusin", V), b.removeEventListener("focusout", N), b !== y && y.removeEventListener("focusin", M), (oe = y.defaultView) == null || oe.removeEventListener("blur", q), clearTimeout(g), c = void 0, C(), Q.disconnect();
      });
    });
    function p(m, h) {
      const y = new CustomEvent(sa, Ms), b = (_) => o("mountAutoFocus", _);
      m.addEventListener(sa, b), m.dispatchEvent(y), m.removeEventListener(sa, b), y.defaultPrevented || (Yl(fr(m), { select: !0 }), Ye() === h && _t(m));
    }
    Vt(async (m) => {
      const h = r.value;
      let y = !1;
      if (m(() => {
        y = !0;
      }), await ze(), !h || y) return;
      n.present !== !1 && i.add(u);
      const b = Ye();
      !h.contains(b) && n.present !== !1 && p(h, b), m(() => {
        const g = new CustomEvent(ua, Ms), C = (R) => {
          o("unmountAutoFocus", R);
        };
        h.addEventListener(ua, C), s.focusLeftAtUnmount = ko(h), h.dispatchEvent(g), h.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          !g.defaultPrevented && !ko(h) && _t(b ?? document.body, { select: !0 }), h.removeEventListener(ua, C), i.remove(u), h.removeAttribute("data-focus-scope-unmounting"), s.focusLeftAtUnmount = void 0;
        }, 0);
      });
    }), fe(() => n.present, async (m, h) => {
      if (!at) return;
      if (m === !1 && h === !0) {
        i.remove(u);
        return;
      }
      if (m !== !0 || h !== !1) return;
      i.add(u), await ze();
      const y = r.value;
      if (!y) return;
      const b = Ye();
      y.contains(b) || p(y, b);
    });
    function f(m) {
      if (!n.loop && !n.trapped || u.paused || m.defaultPrevented) return;
      const h = m.key === "Tab" && !m.altKey && !m.ctrlKey && !m.metaKey, y = Ye();
      if (h && y) {
        const b = m.currentTarget, _ = fr(b), [g, C] = Ds(b, _);
        if (!(g && C))
          y === b && m.preventDefault();
        else {
          const q = m.shiftKey ? [..._].reverse() : _;
          Na(od(q, y), b) || (m.preventDefault(), n.loop && _t(m.shiftKey ? C : g, { select: !0 }));
        }
      }
    }
    return (m, h) => (w(), K(v(Te), {
      ref_key: "currentRef",
      ref: l,
      tabindex: "-1",
      "as-child": e.asChild,
      as: e.as,
      onKeydown: f
    }, {
      default: T(() => [ae(m.$slots, "default")]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), ad = ih;
function sh(e) {
  return e ? "open" : "closed";
}
const id = /* @__PURE__ */ new WeakMap(), uh = /* @__PURE__ */ new WeakSet();
function ch(e, t) {
  if (uh.delete(e)) return;
  const n = Ye();
  n && t && Gl(t, n) || id.set(e, n && n !== n.ownerDocument.body ? n : null);
}
function sd(e) {
  return id.get(e) ?? void 0;
}
function pr(e) {
  return [sd(e), e.triggerElement.value].find((t) => t == null ? void 0 : t.isConnected);
}
var dh = /* @__PURE__ */ me({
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
    const n = e, o = t, l = wn(), { forwardRef: r, currentElement: a } = $e();
    return Xc(l, a), Zc(l, a), l.titleId || (l.titleId = mn(void 0, "reka-dialog-title")), l.descriptionId || (l.descriptionId = mn(void 0, "reka-dialog-description")), We(() => {
      l.contentElement = a;
    }), fe(l.open, (i) => {
      i && at && ch(l, a.value);
    }, {
      immediate: !0,
      flush: "sync"
    }), Pt(() => {
      l.contentElement === a && (l.contentElement = ct());
    }), (i, s) => (w(), K(v(ad), {
      "as-child": "",
      loop: "",
      trapped: n.trapFocus,
      present: n.present,
      onMountAutoFocus: s[5] || (s[5] = (c) => o("openAutoFocus", c)),
      onUnmountAutoFocus: s[6] || (s[6] = (c) => o("closeAutoFocus", c))
    }, {
      default: T(() => [j(v(rd), ke({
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
      }, i.$attrs, {
        onDismiss: s[0] || (s[0] = (c) => v(l).onOpenChange(!1)),
        onEscapeKeyDown: s[1] || (s[1] = (c) => o("escapeKeyDown", c)),
        onFocusOutside: s[2] || (s[2] = (c) => o("focusOutside", c)),
        onInteractOutside: s[3] || (s[3] = (c) => o("interactOutside", c)),
        onPointerDownOutside: s[4] || (s[4] = (c) => o("pointerDownOutside", c))
      }), {
        default: T(() => [ae(i.$slots, "default")]),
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
}), ud = dh, fh = /* @__PURE__ */ me({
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
    const n = e, o = t, l = wn(), r = wi(!1);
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
    const a = Lr(o), { forwardRef: i, currentElement: s } = $e(), c = P(() => l.open.value && n.present ? s.value : void 0);
    Am(c);
    const u = P(() => {
      const { present: d, ...p } = n;
      return p;
    });
    return fe(() => n.present, (d, p) => {
      !d && p && !ko(l.contentElement.value ?? null) && _t(pr(l));
    }), (d, p) => (w(), K(ud, ke({
      ...u.value,
      ...v(a)
    }, {
      ref: v(i),
      present: e.present,
      "trap-focus": v(l).open.value,
      "disable-outside-pointer-events": n.disableOutsidePointerEvents,
      onCloseAutoFocus: p[0] || (p[0] = (f) => {
        f.defaultPrevented || (f.preventDefault(), v(ko)(f.target) || v(_t)(v(pr)(v(l))));
      }),
      onPointerDownOutside: p[1] || (p[1] = (f) => {
        const m = f.detail.originalEvent, h = m.button === 0 && m.ctrlKey === !0;
        (m.button === 2 || h) && f.preventDefault();
      }),
      onFocusOutside: p[2] || (p[2] = (f) => {
        f.preventDefault();
      })
    }), {
      default: T(() => [ae(d.$slots, "default")]),
      _: 3
    }, 16, [
      "present",
      "trap-focus",
      "disable-outside-pointer-events"
    ]));
  }
}), ph = fh, vh = /* @__PURE__ */ me({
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
    $e();
    const r = wn(), a = F(!1), i = F(!1), s = P(() => {
      const { present: c, ...u } = n;
      return u;
    });
    return fe(() => n.present, (c, u) => {
      !c && u && (!a.value && !ko(r.contentElement.value ?? null) && _t(pr(r)), a.value = !1, i.value = !1);
    }), (c, u) => (w(), K(ud, ke({
      ...s.value,
      ...v(l)
    }, {
      present: e.present,
      "trap-focus": !1,
      "disable-outside-pointer-events": !1,
      onCloseAutoFocus: u[0] || (u[0] = (d) => {
        d.defaultPrevented || (!a.value && !v(ko)(d.target) && v(_t)(v(pr)(v(r))), d.preventDefault()), a.value = !1, i.value = !1;
      }),
      onInteractOutside: u[1] || (u[1] = (d) => {
        d.defaultPrevented || (a.value = !0, d.detail.originalEvent.type === "pointerdown" && (i.value = !0));
        const p = d.target;
        [v(r).triggerElement.value, v(sd)(v(r))].some((m) => m == null ? void 0 : m.contains(p)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && i.value && d.preventDefault();
      })
    }), {
      default: T(() => [ae(c.$slots, "default")]),
      _: 3
    }, 16, ["present"]));
  }
}), mh = vh, hh = /* @__PURE__ */ me({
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
    const n = e, o = t, l = wn(), r = Lr(o), { forwardRef: a } = $e(), i = P(() => n.forceMount || !l.unmountOnHide.value), s = P(() => !n.forceMount && !l.unmountOnHide.value), c = P(() => s.value ? "kept" : null), u = P(() => l.modal.value ? ph : mh);
    return (d, p) => (w(), K(v(Mo), {
      present: v(l).open.value,
      "force-mount": i.value
    }, {
      default: T(({ present: f }) => [Et((w(), K(Rr(u.value), ke({
        ref: v(a),
        present: i.value ? f : !0
      }, {
        ...n,
        ...v(r),
        ...d.$attrs
      }), {
        default: T(() => [ae(d.$slots, "default")]),
        _: 3
      }, 16, ["present"])), [[
        v(nd),
        s.value ? f : !0,
        c.value
      ]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), gh = hh, yh = /* @__PURE__ */ me({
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
    const t = e, n = wn(), o = wi(t.present);
    return fe(() => t.present, (l) => o.value = l), fe(() => t.present || n.open.value, (l) => n.overlayPresent.value = l, { immediate: !0 }), $t(() => n.overlayPresent.value = !1), $e(), (l, r) => (w(), K(v(Te), {
      as: e.as,
      "as-child": e.asChild,
      "data-state": v(n).open.value ? "open" : "closed",
      style: { "pointer-events": "auto" },
      onPointerdown: r[0] || (r[0] = Xe(() => {
      }, [
        "left",
        "self",
        "prevent"
      ]))
    }, {
      default: T(() => [ae(l.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-state"
    ]));
  }
}), bh = yh, wh = /* @__PURE__ */ me({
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
    const t = e, n = wn(), { forwardRef: o } = $e(), l = P(() => t.forceMount || !n.unmountOnHide.value);
    return (r, a) => {
      var i;
      return (i = v(n)) != null && i.modal.value ? (w(), K(v(Mo), {
        key: 0,
        present: v(n).open.value,
        "force-mount": l.value
      }, {
        default: T(({ present: s }) => [Et(j(bh, ke(r.$attrs, {
          ref: v(o),
          as: e.as,
          "as-child": e.asChild,
          present: l.value ? s : !0
        }), {
          default: T(() => [ae(r.$slots, "default")]),
          _: 3
        }, 16, [
          "as",
          "as-child",
          "present"
        ]), [[qt, e.forceMount || v(n).unmountOnHide.value || s]])]),
        _: 3
      }, 8, ["present", "force-mount"])) : te("v-if", !0);
    };
  }
}), Ch = wh, _h = /* @__PURE__ */ me({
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
    const t = e, n = Fo({}), o = P(() => {
      var r;
      return t.to ?? ((r = n.teleportTo) == null ? void 0 : r.value) ?? "body";
    }), l = /* @__PURE__ */ Fc();
    return qo("portal", t, t), (r, a) => v(l) || e.forceMount ? (w(), K(si, {
      key: 0,
      to: o.value,
      disabled: e.disabled,
      defer: e.defer
    }, [ae(r.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : te("v-if", !0);
  }
}), cd = _h, xh = /* @__PURE__ */ me({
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
      default: T(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Sh = xh, Eh = /* @__PURE__ */ me({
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
    return Gc(n, "titleId"), $e(), (o, l) => (w(), K(v(Te), ke(t, { id: v(n).titleId }), {
      default: T(() => [ae(o.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), Bs = Eh;
const Vr = "data-reka-collection-item", dd = `[${Vr}]`, ja = "data-disabled";
function kh(e) {
  return e.getAttribute(ja) !== "";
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
let Ns, Rl = !1;
function Ph(e) {
  const t = typeof MutationObserver > "u" ? void 0 : MutationObserver;
  if (t !== Ns && (Ns = t, Rl = !1, t))
    try {
      const n = e.ownerDocument, o = n.createElement("div"), l = new t(() => {
      });
      l.observe(o, { childList: !0 }), o.appendChild(n.createElement("div"));
      const r = l.takeRecords();
      l.disconnect(), Rl = r.length === 1 && r[0].addedNodes.length === 1;
    } catch {
      Rl = !1;
    }
  return Rl ? t : void 0;
}
function Th(e, t) {
  let n = null, o = [], l = null, r = !1, a = null, i, s = null;
  function c() {
    n = null, l = null, o = [];
  }
  function u() {
    if (c(), s) {
      try {
        a.disconnect();
      } catch {
      }
      s = null;
    }
  }
  function d(h) {
    for (let y = 0; y < h.length; y++) {
      const b = h[y];
      if (b.type === "attributes") {
        if (b.attributeName === ja) {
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
    for (let y = 0; y < o.length; y++) kh(o[y]) && h.push(n[y]);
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
    if (s !== y || i !== _)
      u(), i !== _ && (a = new _(d), i = _), a.observe(y, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: [Vr, ja]
      }), s = y;
    else {
      const g = a.takeRecords();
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
  const e = F(/* @__PURE__ */ new Map()), t = F(), n = Th(e, t), o = (c, u = !1) => {
    if (!t.value) return;
    const d = e.value.get(c);
    return d && (u || d.ref.dataset.disabled !== "") ? d : void 0;
  }, l = /* @__PURE__ */ me({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(c, { slots: u, attrs: d }) {
      const { primitiveElement: p, currentElement: f } = Dn();
      return fe(f, () => {
        t.value = f.value, n.reset();
      }), $t(() => {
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
      m !== d && (p(), m && (d = Ea(m), e.value.set(d, {
        ref: m,
        get value() {
          return u();
        }
      }), n.invalidate()));
    }
    We(f), Fn(f), $t(p);
  }
  const a = /* @__PURE__ */ me({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(c, { slots: u, attrs: d }) {
      const { primitiveElement: p, currentElement: f } = Dn();
      return Vt((m) => {
        if (f.value) {
          const h = Ea(f.value);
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
  }), i = P(() => Array.from(e.value.values())), s = P(() => e.value.size);
  return {
    collectionRef: t,
    itemMap: e,
    order: n,
    registerItem: r,
    api: {
      getItems: n.getItems,
      getItem: o,
      reactiveItems: i,
      itemMapSize: s,
      CollectionSlot: l,
      CollectionItem: a
    }
  };
}
function $h(e) {
  return dn(`${e}CollectionProvider`) ?? fd();
}
function Do(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, o = `${t}CollectionProvider`;
  let l;
  if (n) {
    l = fd(), wl(o, l);
    const { order: d } = l;
    Io(d.reset);
  } else l = $h(t);
  const { getItems: r, getItem: a, reactiveItems: i, itemMapSize: s, CollectionSlot: c, CollectionItem: u } = l.api;
  return {
    getItems: r,
    getItem: a,
    reactiveItems: i,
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
  const o = $o();
  return e.pending = () => {
    let l = !1;
    const r = () => fe(t, (a) => {
      if (!l) {
        l = !0, e.start(a);
        return;
      }
      e.update(a), n == null || n(e.current);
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
  return $o() && Io(() => n.release()), () => n.key == null && !e.active ? !1 : n.read(t() ?? null);
}
var Fh = /* @__PURE__ */ me({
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
    return (o, l) => (w(), K(v(Te), {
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
      default: T(() => [ae(o.$slots, "default")]),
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
}), Ei = Fh, qh = /* @__PURE__ */ me({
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
    const t = e, { primitiveElement: n, currentElement: o } = Dn(), l = P(() => t.checked ?? t.value);
    return fe(l, (r, a) => {
      if (!o.value) return;
      const i = o.value, s = window.HTMLInputElement.prototype, c = t.checked === void 0 ? "value" : "checked", d = Object.getOwnPropertyDescriptor(s, c).set;
      if (d && r !== a) {
        const p = new Event("input", { bubbles: !0 }), f = new Event("change", { bubbles: !0 });
        d.call(i, r ?? ""), i.dispatchEvent(p), i.dispatchEvent(f);
      }
    }, { flush: "post" }), (r, a) => (w(), K(Ei, ke({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...r.$attrs
    }, { as: "input" }), null, 16));
  }
}), Us = qh, Mh = /* @__PURE__ */ me({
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
    const t = e, n = P(() => typeof t.value == "object" && Array.isArray(t.value) && t.value.length === 0 && t.required), o = P(() => typeof t.value == "string" || typeof t.value == "number" || typeof t.value == "boolean" || t.value === null || t.value === void 0 ? [{
      name: t.name,
      value: t.value
    }] : typeof t.value == "object" && Array.isArray(t.value) ? t.value.flatMap((l, r) => l !== null && typeof l == "object" ? Object.entries(l).map(([a, i]) => ({
      name: `${t.name}[${r}][${a}]`,
      value: i
    })) : {
      name: `${t.name}[${r}]`,
      value: l
    }) : t.value !== null && typeof t.value == "object" && !Array.isArray(t.value) ? Object.entries(t.value).map(([l, r]) => ({
      name: `${t.name}[${l}]`,
      value: r
    })) : []);
    return (l, r) => n.value ? (w(), K(Us, ke({ key: e.name }, {
      ...t,
      ...l.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (w(!0), $(ve, { key: 1 }, Be(o.value, (a) => (w(), K(Us, ke({ key: a.name }, { ref_for: !0 }, {
      ...t,
      ...l.$attrs
    }, {
      name: a.name,
      value: a.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), ki = Mh;
function Jl(e, t, n) {
  return e === void 0 ? !1 : Array.isArray(e) ? e.some((o) => mo(o, t, n)) : mo(e, t, n);
}
function mo(e, t, n) {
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
    for (const [r, a] of e) if (!Xl(r, t, n) || !Xl(a, t, n)) return !1;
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
      return Xl(e, /* @__PURE__ */ new Set(), n) ? `h:${qa(e)}` : void 0;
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
const [Br, jh] = /* @__PURE__ */ tt("ListboxRoot"), [Uh, hd] = /* @__PURE__ */ tt("ListboxHighlightScroll");
var Hh = /* @__PURE__ */ me({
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
    const o = e, l = n, { multiple: r, max: a, highlightOnHover: i, loop: s, orientation: c, disabled: u, selectionBehavior: d, dir: p } = on(o), { getItems: f, getItem: m } = Do({ isProvider: !0 }), { handleTypeaheadSearch: h } = Lm(), { primitiveElement: y, currentElement: b } = Dn(), _ = Pm(), g = Ci(p), C = Uh(null);
    hd({
      suppressHighlightScroll: F(!1),
      onHighlightScrollRequest: () => {
      }
    });
    const R = _i(b), q = F(), V = F(!1), N = F(!0), S = /* @__PURE__ */ nn(o, "modelValue", l, {
      defaultValue: o.defaultValue ?? (r.value ? [] : void 0),
      passive: o.modelValue === void 0,
      deep: !0
    }), M = new Lh(() => S.value, o.by), Q = ed({ modelValue: () => S.value });
    function U(W) {
      return !r.value || !a.value || W.length <= a.value ? !1 : (l("invalid", W[a.value]), !0);
    }
    function re(W) {
      if (o.multiple) {
        const le = Array.isArray(S.value) ? [...S.value] : [], se = le.findIndex((he) => mo(he, W, o.by));
        if (o.selectionBehavior === "toggle" && se === -1 && U([...le, W])) return !1;
        V.value = !0, o.selectionBehavior === "toggle" ? (se === -1 ? le.push(W) : le.splice(se, 1), S.value = le) : (S.value = [W], q.value = W);
      } else
        V.value = !0, o.selectionBehavior === "toggle" && mo(S.value, W, o.by) ? S.value = void 0 : S.value = W;
      return setTimeout(() => {
        V.value = !1;
      }, 1), !0;
    }
    const oe = F(null), D = Ih(() => oe.value), A = F(null), E = F(!1), I = F(!1);
    let J = 0, H;
    const ge = /* @__PURE__ */ zl(), ye = /* @__PURE__ */ zl(), Ne = /* @__PURE__ */ zl();
    function Me() {
      return f().map((W) => W.ref);
    }
    function Pe(W, le = !0, se) {
      if (!W) return;
      oe.value = W;
      const he = (C == null ? void 0 : C.suppressHighlightScroll.value) ?? !1;
      (se ?? N.value) && (he ? oe.value.focus({ preventScroll: !0 }) : oe.value.focus()), he ? C == null || C.onHighlightScrollRequest(le ? () => {
        const Re = oe.value;
        Re != null && Re.isConnected && Re.scrollIntoView({ block: "nearest" });
      } : void 0) : le && oe.value.scrollIntoView({ block: "nearest" });
      const Oe = m(W);
      l("highlight", Oe);
    }
    function He() {
      J++, H = void 0;
    }
    function Se(W) {
      var jt;
      if (J !== W) return;
      const le = H;
      if (!le || le.token !== W) return;
      H = void 0;
      const se = b.value, he = Ye(), Oe = !he || he === document.body || he === document.documentElement, Re = !!le.activeElement && le.selectedElement.contains(le.activeElement);
      if (E.value || u.value || !N.value || !(se != null && se.isConnected) || !Oe || !Re || le.selectedElement.isConnected || oe.value && oe.value !== le.selectedElement) return;
      const De = f(), Ze = le.candidates.findIndex((G) => G.ref === le.selectedElement);
      if (Ze === -1) return;
      (A.value === le.selectedElement || !((jt = A.value) != null && jt.isConnected)) && (A.value = null);
      const nt = (G) => {
        const z = De.find((O) => mo(O.value, G.value, o.by));
        return z != null && z.ref.isConnected ? z : void 0;
      }, Ke = [...le.candidates.slice(Ze + 1), ...le.candidates.slice(0, Ze).reverse()];
      let ut;
      for (const G of Ke) {
        const z = nt(G);
        if (z) {
          ut = z;
          break;
        }
      }
      ut && Pe(ut.ref);
    }
    function pe(W, le) {
      const se = ++J;
      H = void 0;
      const he = Ye(), Oe = !!he && W.contains(he), Re = Oe && !E.value && !u.value && N.value && (W != null && W.isConnected) ? f(!0) : [], De = Oe && Re.some((nt) => nt.ref === W) ? {
        token: se,
        selectedElement: W,
        candidates: Re.map((nt) => ({
          ref: nt.ref,
          value: nt.value
        })),
        activeElement: he
      } : void 0;
      if (!le()) {
        J === se && (H = void 0, Pe(W));
        return;
      }
      if (J !== se) return;
      const Ze = Ye() !== he;
      Ze || Pe(W), De && !Ze && J === se && (H = De, ze(() => Se(se)));
    }
    function Ie(W, le = {}) {
      const se = le.focus === !1 ? !1 : void 0;
      if (E.value) Ne.trigger({
        value: W,
        focus: se
      });
      else {
        const he = f().find((Oe) => mo(Oe.value, W, o.by));
        he && Pe(he.ref, !0, se);
      }
    }
    function st(W) {
      if (oe.value && oe.value.isConnected) {
        if (W.ctrlKey || W.metaKey || W.altKey) return;
        W.preventDefault(), W.stopPropagation(), I.value || oe.value.click();
      }
    }
    function qe(W) {
      if (N.value) {
        if (V.value = !0, E.value) ye.trigger(W);
        else {
          const le = W.altKey || W.ctrlKey || W.metaKey;
          if (le && W.key === "a" && r.value) {
            const se = f(), he = se.map((Re) => Re.value);
            W.preventDefault(), U(he) || (S.value = [...he]);
            const Oe = se.at(-1);
            Oe && Pe(Oe.ref);
          } else if (!le && W.key.length === 1) {
            const se = h(W.key, f());
            se && Pe(se);
          }
        }
        setTimeout(() => {
          V.value = !1;
        }, 1);
      }
    }
    function x() {
      I.value = !0;
    }
    function k() {
      ze(() => {
        I.value = !1;
      });
    }
    function L() {
      ze(() => {
        const W = new KeyboardEvent("keydown", { key: "PageUp" });
        ue(W);
      });
    }
    function Z(W) {
      He();
      const le = oe.value;
      le != null && le.isConnected && (A.value = le), oe.value = null, l("leave", W);
    }
    async function X(W) {
      const le = W.relatedTarget || W.target;
      await ze();
      const se = b.value;
      oe.value && se && !se.contains(le) && !se.contains(Ye()) && Z(W);
    }
    function Y(W) {
      var se, he;
      He();
      const le = new CustomEvent("listbox.entryFocus", {
        bubbles: !1,
        cancelable: !0
      });
      if ((se = W.currentTarget) == null || se.dispatchEvent(le), l("entryFocus", le), !le.defaultPrevented)
        if (A.value) Pe(A.value);
        else {
          const Oe = (he = Me()) == null ? void 0 : he[0];
          Pe(Oe);
        }
    }
    function ce(W) {
      const le = f(!0).map((Re) => Re.ref), se = W === "next" ? le.at(-1) : le[0];
      if (!se) return !1;
      const he = Number(se.getAttribute("aria-posinset")), Oe = Number(se.getAttribute("aria-setsize"));
      return W === "next" ? he === Oe : he === 1;
    }
    function ue(W) {
      const le = Nh(W, c.value, g.value);
      if (!le) return;
      let se = Me();
      if (oe.value) {
        if (le === "last") se.reverse();
        else if (le === "prev" || le === "next") {
          le === "prev" && se.reverse();
          const he = se.indexOf(oe.value), Oe = s.value && he === se.length - 1;
          if (Oe && E.value) {
            if (ce(le)) {
              const Re = le === "next" ? _.HOME : _.END;
              return ye.trigger(new KeyboardEvent("keydown", {
                key: Re,
                shiftKey: W.shiftKey
              }));
            }
            se = [];
          } else se = Oe ? se.slice(0, 1) : se.slice(he + 1);
        }
        ie(W, se[0]);
      }
      if (se.length) {
        const he = !oe.value && le === "prev" ? se.length - 1 : 0;
        Pe(se[he]);
      }
      if (E.value) return ye.trigger(W);
    }
    function ie(W, le) {
      var he, Oe, Re;
      if (!(E.value || o.selectionBehavior !== "replace" || !r.value || !Array.isArray(S.value) || (W.altKey || W.ctrlKey || W.metaKey) && !W.shiftKey) && W.shiftKey) {
        const De = f().filter((Ke) => Ke.ref.dataset.disabled !== "");
        let Ze = (he = De.find((Ke) => Ke.ref === le)) == null ? void 0 : he.value;
        if (W.key === _.END ? Ze = (Oe = De.at(-1)) == null ? void 0 : Oe.value : W.key === _.HOME && (Ze = (Re = De[0]) == null ? void 0 : Re.value), Ze === void 0 || q.value === void 0) return;
        const nt = Tv(De.map((Ke) => Ke.value), q.value, Ze);
        U(nt) || (S.value = nt);
      }
    }
    function ee(W, le = !0) {
      return we(W, le, !1);
    }
    async function we(W, le, se, he) {
      if (at && (await ze(), !(he != null && he())))
        if (E.value) ge.trigger({
          event: W,
          scroll: le,
          keepFocus: se,
          isStale: he
        });
        else {
          const Oe = Me(), Re = Oe.find((Ze) => Ze.dataset.state === "checked"), De = le ? void 0 : !1;
          Re ? Pe(Re, le, De) : Oe.length && Pe(Oe[0], le, De);
        }
    }
    let de = !1, Ce = 0;
    fe(S, () => {
      var W;
      if (!V.value) {
        const le = de;
        de = !0;
        const se = le && !!o.keepFocusOnValueChange && !((W = b.value) != null && W.contains(Ye())), he = o.keepFocusOnValueChange ? ++Ce : void 0, Oe = he === void 0 ? void 0 : () => he !== Ce;
        ze(() => {
          Oe != null && Oe() || we(void 0, le && !se, se, Oe);
        });
      }
    }, {
      immediate: !0,
      deep: !0
    }), t({
      highlightedElement: oe,
      highlightItem: Ie,
      highlightFirstItem: L,
      highlightSelected: ee,
      getItems: f
    });
    const be = jh({
      modelValue: S,
      onValueChange: re,
      onSelection: pe,
      multiple: r,
      max: a,
      exceedsMax: U,
      orientation: c,
      dir: g,
      disabled: u,
      highlightOnHover: i,
      loop: s,
      highlightedElement: oe,
      highlight: D,
      selection: M,
      isVirtual: E,
      virtualFocusHook: ge,
      virtualKeydownHook: ye,
      virtualHighlightHook: Ne,
      by: o.by,
      firstValue: q,
      selectionBehavior: d,
      focusable: N,
      onLeave: Z,
      onEnter: Y,
      changeHighlight: Pe,
      onKeydownEnter: st,
      onKeydownNavigation: ue,
      onKeydownTypeAhead: qe,
      onCompositionStart: x,
      onCompositionEnd: k,
      highlightFirstItem: L
    });
    return qo("listbox", be, o, b), (W, le) => (w(), K(v(Te), {
      ref_key: "primitiveElement",
      ref: y,
      as: e.as,
      "as-child": e.asChild,
      dir: v(g),
      "data-disabled": v(u) ? "" : void 0,
      onPointerleave: Z,
      onFocusout: X
    }, {
      default: T(() => [ae(W.$slots, "default", Ln(Bn(v(Q)()))), v(R) && e.name ? (w(), K(v(ki), {
        key: 0,
        name: e.name,
        value: v(S),
        disabled: v(u),
        required: e.required
      }, null, 8, [
        "name",
        "value",
        "disabled",
        "required"
      ])) : te("v-if", !0)]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "dir",
      "data-disabled"
    ]));
  }
}), Kh = Hh, zh = /* @__PURE__ */ me({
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
    const { CollectionSlot: t } = Do(), n = Br(), o = Rc(!1, 10), l = P(() => n.focusable.value && !n.highlightedElement.value ? "0" : "-1");
    return (r, a) => (w(), K(v(t), null, {
      default: T(() => [j(v(Te), {
        role: "listbox",
        as: e.as,
        "as-child": e.asChild,
        tabindex: l.value,
        "aria-orientation": v(n).orientation.value,
        "aria-multiselectable": !!v(n).multiple.value,
        "data-orientation": v(n).orientation.value,
        onMousedown: a[0] || (a[0] = Xe((i) => o.value = !0, ["left"])),
        onFocus: a[1] || (a[1] = (i) => {
          v(o) || v(n).onEnter(i);
        }),
        onKeydown: [
          a[2] || (a[2] = bt((i) => {
            v(n).orientation.value === "vertical" && (i.key === "ArrowLeft" || i.key === "ArrowRight") || v(n).orientation.value === "horizontal" && (i.key === "ArrowUp" || i.key === "ArrowDown") || (i.preventDefault(), v(n).focusable.value && v(n).onKeydownNavigation(i));
          }, [
            "down",
            "up",
            "left",
            "right",
            "home",
            "end"
          ])),
          bt(v(n).onKeydownEnter, ["enter"]),
          v(n).onKeydownTypeAhead
        ]
      }, {
        default: T(() => [ae(r.$slots, "default")]),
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
}), Wh = zh, Gh = /* @__PURE__ */ me({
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
    }), r = Br(), { primitiveElement: a, currentElement: i } = Dn(), s = P(() => n.disabled || r.disabled.value || !1), c = F();
    mc(() => {
      var g;
      return c.value = (g = r.highlightedElement.value) == null ? void 0 : g.id;
    }), We(() => {
      r.focusable.value = !1, setTimeout(() => {
        var g;
        n.autoFocus && ((g = i.value) == null || g.focus());
      }, 1);
    }), Pt(() => {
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
    return (g, C) => (w(), K(v(Te), {
      ref_key: "primitiveElement",
      ref: a,
      as: e.as,
      "as-child": e.asChild,
      value: v(l),
      disabled: s.value ? "" : void 0,
      "data-disabled": s.value ? "" : void 0,
      "aria-disabled": s.value ?? void 0,
      "aria-activedescendant": c.value,
      type: "text",
      onKeydown: [bt(b, [
        "down",
        "up",
        "home",
        "end"
      ]), bt(_, ["enter"])],
      onInput: y,
      onCompositionstart: h,
      onCompositionupdate: v(f),
      onCompositionend: v(m)
    }, {
      default: T(() => [ae(g.$slots, "default", { modelValue: v(l) })]),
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
const [TC, Jh] = /* @__PURE__ */ tt("ListboxGroup");
var Xh = /* @__PURE__ */ me({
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
    return (o, l) => (w(), K(v(Te), ke({ role: "group" }, t, { "aria-labelledby": v(n).id }), {
      default: T(() => [ae(o.$slots, "default")]),
      _: 3
    }, 16, ["aria-labelledby"]));
  }
}), Zh = Xh;
const Qh = "listbox.select", [eg, tg] = /* @__PURE__ */ tt("ListboxItem");
var ng = /* @__PURE__ */ me({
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
    const n = e, o = t, l = mn(void 0, "reka-listbox-item"), { CollectionItem: r } = Do(), { forwardRef: a, currentElement: i } = $e(), s = Br();
    Hc(s, n, i);
    const c = P(s.highlight ? Rh(s.highlight, () => i.value) : () => i.value != null && i.value === s.highlightedElement.value), u = s.selection, d = u == null ? void 0 : u.createHold();
    d && Io(() => d.release());
    const p = P(() => u ? u.isSelected(n.value, d) : Jl(s.modelValue.value, n.value, s.by)), f = P(() => s.disabled.value || n.disabled);
    $t(() => {
      !s.isVirtual.value && s.highlightedElement.value === i.value && (s.highlightedElement.value = null);
    });
    async function m(y) {
      if (o("select", y), y != null && y.defaultPrevented) return;
      const b = i.value;
      b && !f.value && y && s.onSelection(b, () => s.onValueChange(n.value));
    }
    function h(y) {
      const b = {
        originalEvent: y,
        value: n.value
      };
      yi(Qh, m, b);
    }
    return tg({ isSelected: p }), (y, b) => (w(), K(v(r), { value: e.value }, {
      default: T(() => [hi([
        c.value,
        p.value,
        f.value,
        v(s).focusable.value,
        ...Object.entries(y.$attrs).flat()
      ], () => j(v(Te), ke({ id: v(l) }, y.$attrs, {
        ref: v(a),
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
        onKeydown: bt(Xe(h, ["prevent"]), ["space"]),
        onPointermove: b[0] || (b[0] = () => {
          v(s).highlightedElement.value !== v(i) && v(s).highlightOnHover.value && v(s).changeHighlight(v(i), !1, !1);
        })
      }), {
        default: T(() => [ae(y.$slots, "default", { selected: p.value })]),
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
}), og = ng, lg = /* @__PURE__ */ me({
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
    const { forwardRef: t } = $e(), n = eg();
    return (o, l) => (w(), K(v(Mo), { present: e.forceMount || v(n).isSelected.value }, {
      default: T(() => [j(v(Te), {
        ref: v(t),
        "aria-hidden": "true",
        "data-state": v(n).isSelected.value ? "checked" : "unchecked",
        as: e.as,
        "as-child": e.asChild
      }, {
        default: T(() => [ae(o.$slots, "default")]),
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
const gd = /* @__PURE__ */ tt("PopperRoot"), Ks = /* @__PURE__ */ new Map();
function yd(e) {
  let t = Ks.get(e);
  return t || (t = /* @__PURE__ */ tt(`PopperRoot (${e})`), Ks.set(e, t)), t;
}
function bd(e) {
  return (e ? yd(e) : gd)[0]();
}
function ag(e, t) {
  gd[1](e), t && yd(t)[1](e);
}
var ig = /* @__PURE__ */ me({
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
    const t = e, { forwardRef: n, currentElement: o } = $e(), l = bd(t.scope);
    return vi(() => {
      l.onAnchorChange(t.reference ?? o.value);
    }), (r, a) => (w(), K(v(Te), {
      ref: v(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: T(() => [ae(r.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), sg = ig;
const [$C, ug] = /* @__PURE__ */ tt("PopperContent");
function cg(e) {
  return e !== null;
}
function dg(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var b, _, g;
      const { placement: n, rects: o, middlewareData: l } = t, a = ((b = l.arrow) == null ? void 0 : b.centerOffset) !== 0, i = a ? 0 : e.arrowWidth, s = a ? 0 : e.arrowHeight, [c, u] = Ua(n), d = {
        start: e.dir === "rtl" ? "100%" : "0%",
        center: "50%",
        end: e.dir === "rtl" ? "0%" : "100%"
      }[u], p = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[u], f = (((_ = l.arrow) == null ? void 0 : _.x) ?? 0) + i / 2, m = (((g = l.arrow) == null ? void 0 : g.y) ?? 0) + s / 2;
      let h = "", y = "";
      return c === "bottom" ? (h = a ? d : `${f}px`, y = `${-s}px`) : c === "top" ? (h = a ? d : `${f}px`, y = `${o.floating.height + s}px`) : c === "right" ? (h = `${-s}px`, y = a ? p : `${m}px`) : c === "left" && (h = `${o.floating.width + s}px`, y = a ? p : `${m}px`), { data: {
        x: h,
        y
      } };
    }
  };
}
function Ua(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const fg = ["top", "right", "bottom", "left"], oo = Math.min, Tn = Math.max, vr = Math.round, Fl = Math.floor, $n = (e) => ({
  x: e,
  y: e
}), pg = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Oi(e, t, n) {
  return Tn(e, oo(t, n));
}
function hn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function lo(e) {
  return e.split("-")[0];
}
function Lo(e) {
  return e.split("-")[1];
}
function Ai(e) {
  return e === "x" ? "y" : "x";
}
function mr(e) {
  return e === "y" ? "height" : "width";
}
function Ht(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function Pi(e) {
  return Ai(Ht(e));
}
function vg(e, t, n) {
  n === void 0 && (n = !1);
  const o = Lo(e), l = Pi(e), r = mr(l);
  let a = l === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[r] > t.floating[r] && (a = hr(a)), [a, hr(a)];
}
function mg(e) {
  const t = hr(e);
  return [Ha(e), t, Ha(t)];
}
function Ha(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function hg(e, t, n) {
  return Ht(e) === "y" ? t !== !!n ? ["left", "right"] : ["right", "left"] : t ? ["top", "bottom"] : ["bottom", "top"];
}
function gg(e, t, n, o) {
  const l = Lo(e);
  let r = hg(e, n === "start", o);
  return l && (r = r.map((a) => a + "-" + l), t && (r = r.concat(r.map(Ha)))), r;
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
  const r = Ht(t), a = Pi(t), i = mr(r), s = mr(a), c = lo(t), u = Lo(t), d = o[s] / 2 - l[s] / 2;
  return {
    [r]: c === "top" || c === "left" ? o[r] - l[i] : o[r] + o[i],
    [a]: o[a] + o[s] / 2 - l[s] / 2 + (u ? d * (u === "end" ? 1 : -1) * (n && r === "y" ? -1 : 1) : 0)
  };
}
async function bg(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: o,
    y: l,
    platform: r,
    rects: a,
    elements: i,
    strategy: s
  } = e, {
    boundary: c = "clippingAncestors",
    rootBoundary: u = "viewport",
    elementContext: d = "floating",
    altBoundary: p = !1,
    padding: f = 0
  } = hn(t, e), m = wd(f), y = i[p ? d === "floating" ? "reference" : "floating" : d], b = gr(await r.getClippingRect({
    element: (n = await (r.isElement == null ? void 0 : r.isElement(y))) == null || n ? y : y.contextElement || await (r.getDocumentElement == null ? void 0 : r.getDocumentElement(i.floating)),
    boundary: c,
    rootBoundary: u,
    strategy: s
  })), _ = d === "floating" ? {
    x: o,
    y: l,
    width: a.floating.width,
    height: a.floating.height
  } : a.reference, g = await (r.getOffsetParent == null ? void 0 : r.getOffsetParent(i.floating)), C = gr(r.convertOffsetParentRelativeRectToViewportRelativeRect ? await r.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: i,
    rect: _,
    offsetParent: g,
    strategy: s
  }) : _), R = _.width ? C.width / _.width : 0, q = _.height ? C.height / _.height : 0, V = await (r.isElement == null ? void 0 : r.isElement(g)) && await (r.getScale == null ? void 0 : r.getScale(g)) || {
    x: R || q || 1,
    y: q || R || 1
  };
  return {
    top: (b.top - C.top + m.top) / V.y,
    bottom: (C.bottom - b.bottom + m.bottom) / V.y,
    left: (b.left - C.left + m.left) / V.x,
    right: (C.right - b.right + m.right) / V.x
  };
}
const wg = 50, Cg = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: l = "absolute",
    middleware: r = [],
    platform: a
  } = n, i = a.detectOverflow ? a : {
    ...a,
    detectOverflow: bg
  }, s = await (a.isRTL == null ? void 0 : a.isRTL(t));
  let c = await a.getElementRects({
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
      data: R,
      reset: q
    } = await _({
      x: u,
      y: d,
      initialPlacement: o,
      placement: p,
      strategy: l,
      middlewareData: m,
      rects: c,
      platform: i,
      elements: {
        reference: e,
        floating: t
      }
    });
    u = g ?? u, d = C ?? d, m[b] = {
      ...m[b],
      ...R
    }, q && f < wg && (f++, typeof q == "object" && (q.placement && (p = q.placement), q.rects && (c = q.rects === !0 ? await a.getElementRects({
      reference: e,
      floating: t,
      strategy: l
    }) : q.rects), {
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
      middlewareData: a
    } = t, {
      element: i,
      padding: s = 0
    } = hn(e, t) || {};
    if (i == null)
      return {};
    const c = wd(s), u = Pi(n), d = mr(u), p = await l.getDimensions(i), f = u === "y", m = f ? "top" : "left", h = f ? "bottom" : "right", y = f ? "clientHeight" : "clientWidth", b = o.reference[d] + o.reference[u] - t[u] - o.floating[d], _ = t[u] - o.reference[u], g = await (l.getOffsetParent == null ? void 0 : l.getOffsetParent(i));
    let C = g ? g[y] : 0;
    (!C || !await (l.isElement == null ? void 0 : l.isElement(g))) && (C = r.floating[y] || o.floating[d]);
    const R = b / 2 - _ / 2, q = C / 2 - p[d] / 2 - 1, V = oo(c[m], q), N = oo(c[h], q), S = C - p[d] - N, M = C / 2 - p[d] / 2 + R, Q = Oi(V, M, S), U = !a.arrow && Lo(n) != null && M !== Q && o.reference[d] / 2 - (M < V ? V : N) - p[d] / 2 < 0, re = U ? M < V ? M - V : M - S : 0;
    return {
      [u]: t[u] + re,
      data: {
        [u]: Q,
        centerOffset: M - Q - re,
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
        rects: a,
        initialPlacement: i,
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
      const b = lo(l), _ = Ht(i), g = lo(i) === i, C = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), R = p || (g || !h ? [hr(i)] : mg(i)), q = m !== "none";
      !p && q && R.push(...gg(i, h, m, C));
      const V = [i, ...R], N = await s.detectOverflow(t, y), S = [];
      let M = ((o = r.flip) == null ? void 0 : o.overflows) || [];
      if (u && S.push(N[b]), d) {
        const oe = vg(l, a, C);
        S.push(N[oe[0]], N[oe[1]]);
      }
      if (M = [...M, {
        placement: l,
        overflows: S
      }], !S.every((oe) => oe <= 0)) {
        var Q, U;
        const oe = (((Q = r.flip) == null ? void 0 : Q.index) || 0) + 1, D = V[oe];
        if (D && (!(d === "alignment" ? _ !== Ht(D) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        M.every((I) => Ht(I.placement) === _ ? I.overflows[0] > 0 : !0)))
          return {
            data: {
              index: oe,
              overflows: M
            },
            reset: {
              placement: D
            }
          };
        let A = (U = M.filter((E) => E.overflows[0] <= 0).sort((E, I) => E.overflows[1] - I.overflows[1])[0]) == null ? void 0 : U.placement;
        if (!A)
          if (f === "bestFit") {
            var re;
            A = (re = M.filter((E) => {
              const I = Ht(E.placement);
              return !q || I === _ || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              I === "y";
            }).map((E) => [E.placement, E.overflows.reduce((I, J) => I + (J > 0 ? J : 0), 0)]).sort((E, I) => E[1] - I[1])[0]) == null ? void 0 : re[0];
          } else f === "initialPlacement" && (A = i);
        if (l !== A)
          return {
            reset: {
              placement: A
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
function Eg(e) {
  return fg.some((t) => e[t] >= 0);
}
const kg = function(e) {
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
      } = hn(e, t), a = l === "escaped", i = await o.detectOverflow(t, {
        ...r,
        ...a ? {
          altBoundary: !0
        } : {
          elementContext: "reference"
        }
      }), s = Sg(i, a ? n.floating : n.reference);
      return {
        data: {
          [l + "Offsets"]: s,
          [l]: Eg(s)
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
  } = e, r = await (o.isRTL == null ? void 0 : o.isRTL(l.floating)), a = lo(n), i = Lo(n), s = Ht(n) === "y", c = Cd.has(a) ? -1 : 1, u = r && s ? -1 : 1, d = hn(t, e);
  let p, f = 0, m;
  return typeof d == "number" ? p = d : (p = d.mainAxis || 0, f = d.crossAxis || 0, m = d.alignmentAxis), i && typeof m == "number" && (f = i === "end" ? m * -1 : m), s ? {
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
        placement: a,
        middlewareData: i
      } = t, s = await Og(t, e);
      return a === ((n = i.offset) == null ? void 0 : n.placement) && (o = i.arrow) != null && o.alignmentOffset ? {} : {
        x: l + s.x,
        y: r + s.y,
        data: {
          ...s,
          placement: a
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
        mainAxis: a = !0,
        crossAxis: i = !1,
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
      } = hn(e, t), u = await r.detectOverflow(t, c), d = Ht(l), p = Ai(d);
      let f = t[p], m = t[d];
      const h = (b, _) => Oi(_ + u[b === "y" ? "top" : "left"], _, _ - u[b === "y" ? "bottom" : "right"]);
      a && (f = h(p, f)), i && (m = h(d, m));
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
            [p]: a,
            [d]: i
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
        mainAxis: a = !0,
        crossAxis: i = !0
      } = hn(e, t), s = Ht(n), c = Ai(s);
      let u = t[c], d = t[s];
      const p = hn(r, t), {
        mainAxis: f = 0,
        crossAxis: m = 0
      } = typeof p == "number" ? {
        mainAxis: p
      } : p;
      if (a) {
        const y = c === "y" ? "height" : "width", b = o.reference[c] - o.floating[y] + f, _ = o.reference[c] + o.reference[y] - f;
        u < b ? u = b : u > _ && (u = _);
      }
      if (i) {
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
        apply: a = () => {
        },
        ...i
      } = hn(e, t), s = await l.detectOverflow(t, i), c = lo(n), u = Lo(n), d = Ht(n) === "y", {
        width: p,
        height: f
      } = o.floating;
      let m, h;
      d ? (m = c, h = u === (await (l.isRTL == null ? void 0 : l.isRTL(r.floating)) ? "start" : "end") ? "left" : "right") : (h = c, m = u === "end" ? "top" : "bottom");
      const y = f - s.top - s.bottom, b = p - s.left - s.right, _ = oo(f - s[m], y), g = oo(p - s[h], b), C = t.middlewareData.shift, R = !C;
      let q = _, V = g;
      C != null && C.enabled.x && (V = b), C != null && C.enabled.y && (q = y), R && !u && (d ? V = p - 2 * Tn(s.left, s.right) : q = f - 2 * Tn(s.top, s.bottom)), await a({
        ...t,
        availableWidth: V,
        availableHeight: q
      });
      const N = await l.getDimensions(r.floating);
      return p !== N.width || f !== N.height ? {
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
function Vo(e) {
  return Ti(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Tt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function ln(e) {
  var t;
  return (t = (Ti(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function Ti(e) {
  return Nr() ? e instanceof Node || e instanceof Tt(e).Node : !1;
}
function Nt(e) {
  return Nr() ? e instanceof Element || e instanceof Tt(e).Element : !1;
}
function jn(e) {
  return Nr() ? e instanceof HTMLElement || e instanceof Tt(e).HTMLElement : !1;
}
function Ws(e) {
  return !Nr() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Tt(e).ShadowRoot;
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
  return /^(table|td|th)$/.test(Vo(e));
}
const ca = [":popover-open", ":modal"];
function Ur(e) {
  if (typeof e.matches != "function")
    return !1;
  for (let t = 0; t < ca.length; )
    try {
      if (e.matches(ca[t]))
        return !0;
      t++;
    } catch {
      ca.splice(t, 1);
    }
  return !1;
}
const Rg = /transform|translate|scale|rotate|perspective|filter/, Fg = /paint|layout|strict|content/, Gn = (e) => !!e && e !== "none";
let da;
function $i(e) {
  const t = Nt(e) ? Jt(e) : e;
  return Gn(t.transform) || Gn(t.translate) || Gn(t.scale) || Gn(t.rotate) || Gn(t.perspective) || !Ii() && (Gn(t.backdropFilter) || Gn(t.filter)) || Rg.test(t.willChange || "") || Fg.test(t.contain || "");
}
function qg(e) {
  let t = ro(e);
  for (; jn(t) && !Ao(t); ) {
    if ($i(t))
      return t;
    if (Ur(t))
      return null;
    t = ro(t);
  }
  return null;
}
function Ii() {
  return da == null && (da = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), da;
}
function Ao(e) {
  return /^(html|body|#document)$/.test(Vo(e));
}
function Jt(e) {
  return Tt(e).getComputedStyle(e);
}
function Ri(e) {
  return Nt(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function ro(e) {
  if (Vo(e) === "html")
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
  return Ao(t) ? (e.ownerDocument || e).body || ln(e) : jn(t) && jr(t) ? t : _d(t);
}
function Po(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const l = _d(e), r = l === ((o = e.ownerDocument) == null ? void 0 : o.body) || l === ln(e), a = Tt(l);
  if (r) {
    const i = Ka(a);
    return t.concat(
      a,
      a.visualViewport || [],
      // A template content document has neither a body nor a document element.
      l && jr(l) ? l : [],
      i && n ? Po(i) : []
    );
  } else
    return t.concat(l, Po(l, [], n));
}
function Ka(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function xd(e) {
  const t = Jt(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const l = jn(e), r = l ? e.offsetWidth : n, a = l ? e.offsetHeight : o, i = vr(n) !== r || vr(o) !== a;
  return i && (n = r, o = a), {
    width: n,
    height: o,
    $: i
  };
}
function Fi(e) {
  return Nt(e) ? e : e.contextElement;
}
function ml(e) {
  const t = Fi(e);
  if (!jn(t))
    return $n(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: l,
    $: r
  } = xd(t), a = (r ? vr(n.width) : n.width) / o, i = (r ? vr(n.height) : n.height) / l;
  return {
    x: a && Number.isFinite(a) ? a : 1,
    y: i && Number.isFinite(i) ? i : 1
  };
}
const Mg = /* @__PURE__ */ $n(0);
function Sd(e) {
  const t = Tt(e);
  return !Ii() || !t.visualViewport ? Mg : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function Dg(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === Tt(e);
}
function hl(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const l = e.getBoundingClientRect(), r = Fi(e), a = t && (!o || Nt(o)) ? ml(o || e) : $n(1), i = Dg(r, n, o) ? Sd(r) : $n(0);
  let s = (l.left + i.x) / a.x, c = (l.top + i.y) / a.y, u = l.width / a.x, d = l.height / a.y;
  if (r && o) {
    const p = Tt(r), f = Nt(o) ? Tt(o) : o;
    let m = p, h = Ka(m);
    for (; h && f !== m; ) {
      const y = ml(h), b = h.getBoundingClientRect(), _ = Jt(h), g = b.left + (h.clientLeft + parseFloat(_.paddingLeft)) * y.x, C = b.top + (h.clientTop + parseFloat(_.paddingTop)) * y.y;
      s *= y.x, c *= y.y, u *= y.x, d *= y.y, s += g, c += C, m = Tt(h), h = Ka(m);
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
function Ed(e, t) {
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
  const r = l === "fixed", a = ln(o);
  if (o === a)
    return n;
  let i = {
    scrollLeft: 0,
    scrollTop: 0
  }, s = $n(1), c = 0, u = 0;
  const d = jn(o);
  if ((d || !r) && ((Vo(o) !== "body" || jr(a)) && (i = Ri(o)), d)) {
    const f = hl(o);
    s = ml(o), c = f.x + o.clientLeft * s.x, u = f.y + o.clientTop * s.y;
  }
  const p = !d && !r ? Ed(a, i) : $n(0);
  return !Nt(o) && t && (s = $n(yr(t.floating))), {
    width: n.width * s.x,
    height: n.height * s.y,
    x: n.x * s.x - i.scrollLeft * (d ? s.x : 1) + c + p.x,
    y: n.y * s.y - i.scrollTop * (d ? s.y : 1) + u + p.y
  };
}
function Vg(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Bg(e) {
  const t = Ri(e), n = e.ownerDocument.body || e, o = Tn(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), l = Tn(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let r = -t.scrollLeft + Hr(e);
  const a = -t.scrollTop;
  return Jt(n).direction === "rtl" && (r += Tn(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: l,
    x: r,
    y: a
  };
}
const Ng = 25;
function jg(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", l = Tt(e), r = ln(e), a = l.visualViewport;
  let i = r.clientWidth, s = r.clientHeight, c = 0, u = 0;
  if (a) {
    const m = !Ii() || t === "fixed";
    o ? m || (c = -a.offsetLeft, u = -a.offsetTop) : (i = a.width, s = a.height, m && (c = a.offsetLeft, u = a.offsetTop));
  }
  const d = r.getBoundingClientRect(), p = Hr(r, d), f = l.document.compatMode === "BackCompat" ? i - r.clientWidth : r.clientWidth - r.offsetWidth * yr(r);
  if (p <= 0 && f > 0 && f / yr(r.ownerDocument.body || r) <= Ng) {
    const m = Jt(r).scrollbarGutter;
    m && m !== "auto" && (i -= f);
  }
  return {
    width: i,
    height: s,
    x: c,
    y: u
  };
}
function Ug(e, t) {
  const n = hl(e, !0, t === "fixed"), o = n.top + e.clientTop, l = n.left + e.clientLeft, r = ml(e), a = e.clientWidth * r.x, i = e.clientHeight * r.y, s = l * r.x, c = o * r.y;
  return {
    width: a,
    height: i,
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
  let o = Po(e, [], !1).filter((i) => Nt(i) && !Ao(i)), l = null;
  const r = Jt(e).position === "fixed";
  let a = r ? ro(e) : e;
  for (; Nt(a) && !Ao(a); ) {
    const i = Jt(a), s = $i(a), c = l ? l.position : r ? "fixed" : "";
    if (!s && (c === "fixed" || c === "absolute" && i.position === "static") ? o = o.filter((d) => d !== a) : l = i, Ur(a)) {
      const d = Po(a, [], !1);
      o = o.filter((p) => !d.includes(p));
      break;
    }
    a = ro(a);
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
  const a = [...n === "clippingAncestors" ? Ur(t) ? [] : Hg(t, this._c) : [].concat(n), o], i = Gs(t, a[0], l);
  let s = i.top, c = i.right, u = i.bottom, d = i.left;
  for (let p = 1; p < a.length; p++) {
    const f = Gs(t, a[p], l);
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
  const l = jn(t), r = ln(t), a = n === "fixed", i = hl(e, !0, a, t);
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  }, c = 0, u = 0;
  if ((l || !a) && ((Vo(t) !== "body" || jr(r)) && (s = Ri(t)), l)) {
    const f = hl(t, !0, a, t);
    c = f.x + t.clientLeft, u = f.y + t.clientTop;
  }
  l || (c = Hr(r));
  const d = !l && !a ? Ed(r, s) : $n(0), p = Nt(t) ? 1 : yr(o);
  return {
    x: (i.left + s.scrollLeft - c - d.x) / p,
    y: (i.top + s.scrollTop - u - d.y) / p,
    width: i.width / p,
    height: i.height / p
  };
}
function fa(e) {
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
function kd(e, t) {
  const n = Tt(e);
  if (Ur(e))
    return n;
  if (!jn(e)) {
    let l = ro(e);
    for (; l && !Ao(l); ) {
      if (Nt(l) && !fa(l))
        return l;
      l = ro(l);
    }
    return n;
  }
  let o = Ys(e, t);
  for (; o && Ig(o) && fa(o); )
    o = Ys(o, t);
  return o && Ao(o) && fa(o) && !$i(o) ? n : o || qg(e) || n;
}
const Gg = async function(e) {
  const t = this.getOffsetParent || kd, n = this.getDimensions, o = await n(e.floating);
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
  getOffsetParent: kd,
  getElementRects: Gg,
  getClientRects: Vg,
  getDimensions: zg,
  getScale: ml,
  isElement: Nt,
  isRTL: Yg
};
function Od(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Xg(e, t, n) {
  let o = null, l;
  const r = ln(e);
  function a() {
    var u;
    clearTimeout(l), (u = o) == null || u.disconnect(), o = null;
  }
  function i(u, d) {
    u === void 0 && (u = !1), d === void 0 && (d = 1), a();
    const p = e.getBoundingClientRect(), {
      left: f,
      top: m,
      width: h,
      height: y
    } = p;
    if (u || t(), !h || !y)
      return;
    const b = Fl(m), _ = Fl(r.clientWidth - (f + h)), g = Fl(r.clientHeight - (m + y)), C = Fl(f), q = {
      rootMargin: -b + "px " + -_ + "px " + -g + "px " + -C + "px",
      threshold: Oi(0, d, 1) || 1
    };
    let V = !0;
    function N(S) {
      const M = S[0].intersectionRatio;
      if (!Od(p, e.getBoundingClientRect()))
        return i();
      if (M !== d) {
        if (!V)
          return i();
        M ? i(!1, M) : l = setTimeout(() => {
          i(!1, 1e-7);
        }, 1e3);
      }
      V = !1;
    }
    try {
      o = new IntersectionObserver(N, {
        ...q,
        // Handle <iframe>s
        root: r.ownerDocument
      });
    } catch {
      o = new IntersectionObserver(N, q);
    }
    o.observe(e);
  }
  const s = Tt(e), c = () => i(n);
  return s.addEventListener("resize", c), i(!0), () => {
    s.removeEventListener("resize", c), a();
  };
}
function Zg(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: l = !0,
    ancestorResize: r = !0,
    elementResize: a = typeof ResizeObserver == "function",
    layoutShift: i = typeof IntersectionObserver == "function",
    animationFrame: s = !1
  } = o, c = Fi(e), u = l || r ? [...c ? Po(c) : [], ...t ? Po(t) : []] : [];
  u.forEach((R) => {
    l && R.addEventListener("scroll", n), r && R.addEventListener("resize", n);
  });
  const d = c && i ? Xg(c, n, r) : null;
  let p = -1, f = null, m = -1, h = -1, y = !1;
  a && (f = new ResizeObserver((R) => {
    let q = !1, V = !1;
    R.forEach((N) => {
      let {
        target: S,
        contentRect: M
      } = N;
      if (S !== t) {
        q = !0, V = !0;
        return;
      }
      y && (y = !1, q = !0);
      const {
        width: Q,
        height: U
      } = M;
      (Q !== m || U !== h) && (q = !0), m = Q, h = U;
    }), q && (f && t && (f.unobserve(t), cancelAnimationFrame(p), p = requestAnimationFrame(() => {
      var N;
      (N = f) == null || N.observe(t);
    }), y = V), n());
  }), c && !s && f.observe(c), t && f.observe(t));
  let b, _ = null, g = !1;
  s && C();
  function C() {
    const R = hl(e);
    _ && !Od(_, R) && n(), _ = R, g || (b = requestAnimationFrame(C));
  }
  return n(), () => {
    var R;
    u.forEach((q) => {
      l && q.removeEventListener("scroll", n), r && q.removeEventListener("resize", n);
    }), d == null || d(), (R = f) == null || R.disconnect(), f = null, s && (g = !0, cancelAnimationFrame(b));
  };
}
const Qg = Ag, ey = Pg, Js = xg, ty = $g, ny = kg, oy = _g, ly = Tg, ry = (e, t, n) => {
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
function ay(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function za(e) {
  if (ay(e)) {
    const t = e.$el;
    return Ti(t) && Vo(t) === "#comment" ? null : t;
  }
  return e;
}
function iy(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = za(Je(e.element));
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
  const o = n.whileElementsMounted, l = P(() => {
    var V;
    return (V = Je(n.open)) != null ? V : !0;
  }), r = P(() => Je(n.middleware)), a = P(() => {
    var V;
    return (V = Je(n.placement)) != null ? V : "bottom";
  }), i = P(() => {
    var V;
    return (V = Je(n.strategy)) != null ? V : "absolute";
  }), s = P(() => {
    var V;
    return (V = Je(n.transform)) != null ? V : !0;
  }), c = P(() => za(e.value)), u = P(() => za(t.value)), d = F(0), p = F(0), f = F(i.value), m = F(a.value), h = ct({}), y = F(!1), b = P(() => {
    const V = {
      position: f.value,
      left: "0",
      top: "0"
    };
    if (!u.value)
      return V;
    const N = Xs(u.value, d.value), S = Xs(u.value, p.value);
    return s.value ? {
      ...V,
      transform: "translate(" + N + "px, " + S + "px)",
      ...Ad(u.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: f.value,
      left: N + "px",
      top: S + "px"
    };
  });
  let _;
  function g() {
    if (c.value == null || u.value == null)
      return;
    const V = l.value;
    ry(c.value, u.value, {
      middleware: r.value,
      placement: a.value,
      strategy: i.value
    }).then((N) => {
      d.value = N.x, p.value = N.y, f.value = N.strategy, m.value = N.placement, h.value = N.middlewareData, y.value = V !== !1;
    });
  }
  function C() {
    typeof _ == "function" && (_(), _ = void 0);
  }
  function R() {
    if (C(), o === void 0) {
      g();
      return;
    }
    if (c.value != null && u.value != null) {
      _ = o(c.value, u.value, g);
      return;
    }
  }
  function q() {
    l.value || (y.value = !1);
  }
  return fe([r, a, i, l], g, {
    flush: "sync"
  }), fe([c, u], R, {
    flush: "sync"
  }), fe(l, q, {
    flush: "sync"
  }), $o() && Io(C), {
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
var dy = /* @__PURE__ */ me({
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
    const n = e, o = t, l = bd(n.scope), { forwardRef: r, currentElement: a } = $e(), i = Ci(P(() => n.dir)), s = F(), c = F(), { width: u, height: d } = Rm(c), p = P(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), f = P(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), m = P(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), h = P(() => ({
      padding: f.value,
      boundary: m.value.filter(cg),
      altBoundary: m.value.length > 0
    })), y = P(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip,
      fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
    })), b = P(() => [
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
        apply: ({ elements: H, rects: ge, availableWidth: ye, availableHeight: Ne }) => {
          const { width: Me, height: Pe } = ge.reference, He = H.floating.style;
          He.setProperty("--reka-popper-available-width", `${ye}px`), He.setProperty("--reka-popper-available-height", `${Ne}px`), He.setProperty("--reka-popper-anchor-width", `${Me}px`), He.setProperty("--reka-popper-anchor-height", `${Pe}px`);
        }
      }),
      c.value && iy({
        element: c.value,
        padding: n.arrowPadding
      }),
      dg({
        arrowWidth: u.value,
        arrowHeight: d.value,
        dir: i.value
      }),
      n.hideWhenDetached && ny({
        strategy: "referenceHidden",
        ...h.value
      })
    ]), _ = F(!1);
    ci(() => _.value = !0), ui(() => _.value = !1);
    const g = P(() => n.present && !_.value ? n.reference ?? l.anchor.value : void 0), { floatingStyles: C, placement: R, isPositioned: q, middlewareData: V } = sy(g, s, {
      strategy: n.positionStrategy,
      placement: p,
      whileElementsMounted: (...H) => Zg(...H, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: b
    }), N = P(() => Ua(R.value)[0]), S = P(() => Ua(R.value)[1]);
    vi(() => {
      q.value && o("placed");
    });
    const M = P(() => {
      var ge;
      const H = ((ge = V.value.arrow) == null ? void 0 : ge.centerOffset) !== 0;
      return n.hideShiftedArrow && H;
    });
    Vt(() => {
      a.value && s.value && (s.value.style.zIndex = window.getComputedStyle(a.value).zIndex);
    });
    const Q = P(() => C.value.position), U = P(() => C.value.left), re = P(() => C.value.top), oe = P(() => q.value ? C.value.transform : "translate(0, -200%)"), D = P(() => C.value.willChange), A = P(() => {
      var H, ge;
      return [(H = V.value.transformOrigin) == null ? void 0 : H.x, (ge = V.value.transformOrigin) == null ? void 0 : ge.y].join(" ");
    }), E = P(() => {
      var H;
      return !!((H = V.value.hide) != null && H.referenceHidden);
    }), I = P(() => {
      var H;
      return ((H = V.value.arrow) == null ? void 0 : H.x) ?? 0;
    }), J = P(() => {
      var H;
      return ((H = V.value.arrow) == null ? void 0 : H.y) ?? 0;
    });
    return ug({
      placedSide: N,
      onArrowChange: (H) => c.value = H,
      arrowX: I,
      arrowY: J,
      shouldHideArrow: M
    }), (H, ge) => (w(), $("div", {
      ref_key: "floatingRef",
      ref: s,
      "data-reka-popper-content-wrapper": "",
      dir: v(i),
      style: Kt({
        position: Q.value,
        left: U.value,
        top: re.value,
        transform: oe.value,
        ...D.value && { willChange: D.value },
        minWidth: "max-content",
        "--reka-popper-transform-origin": A.value,
        ...E.value && {
          visibility: "hidden",
          pointerEvents: "none"
        }
      })
    }, [n.memoDependencies ? hi([
      n.asChild,
      n.as,
      N.value,
      S.value,
      v(i),
      v(q),
      ...Object.values(H.$attrs),
      ...n.memoDependencies
    ], () => (w(), K(v(Te), ke({
      key: 0,
      ref: v(r)
    }, H.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": N.value,
      "data-align": S.value,
      dir: v(i),
      style: { animation: v(q) ? void 0 : "none" }
    }), {
      default: T(() => [ae(H.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ])), ge, 0) : (w(), K(v(Te), ke({
      key: 1,
      ref: v(r)
    }, H.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": N.value,
      "data-align": S.value,
      dir: v(i),
      style: { animation: v(q) ? void 0 : "none" }
    }), {
      default: T(() => [ae(H.$slots, "default")]),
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
}), fy = dy, py = /* @__PURE__ */ me({
  inheritAttrs: !1,
  __name: "PopperRoot",
  props: { scope: {
    type: String,
    required: !1
  } },
  setup(e) {
    const t = e, n = F();
    return ag({
      anchor: n,
      onAnchorChange: (o) => n.value = o
    }, t.scope), (o, l) => ae(o.$slots, "default");
  }
}), vy = py;
function my(e) {
  const t = F("inline"), n = F(!1), o = F(), l = P(() => t.value === "popper" && !n.value);
  let r;
  hd({
    suppressHighlightScroll: l,
    onHighlightScrollRequest(c) {
      r = c;
    }
  });
  function a(c, u) {
    (o.value !== c || t.value !== u) && (n.value = !1, r = void 0), o.value = c, t.value = u;
  }
  function i(c) {
    if (o.value !== c || t.value !== "popper" || n.value) return;
    n.value = !0;
    const u = r;
    r = void 0, e.value && (u == null || u());
  }
  function s(c) {
    o.value === c && (o.value = void 0, t.value = "inline", n.value = !1, r = void 0);
  }
  return {
    onContentPositionChange: a,
    onContentPlaced: i,
    onContentUnmount: s
  };
}
const [io, hy] = /* @__PURE__ */ tt("ComboboxRoot");
var gy = /* @__PURE__ */ me({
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
    var Me, Pe, He;
    const o = e, l = n, { primitiveElement: r, currentElement: a } = Dn(), { multiple: i, disabled: s, ignoreFilter: c, resetSearchTermOnSelect: u, openOnFocus: d, openOnClick: p, dir: f, resetModelValueOnClear: m, highlightOnHover: h, loop: y, unmountOnHide: b } = on(o), _ = Ci(f), g = /* @__PURE__ */ nn(o, "modelValue", l, {
      defaultValue: o.defaultValue ?? (i.value ? [] : void 0),
      passive: o.modelValue === void 0,
      deep: !0
    }), C = /* @__PURE__ */ nn(o, "open", l, {
      defaultValue: o.defaultOpen,
      passive: o.open === void 0
    }), R = ed({
      open: () => C.value,
      modelValue: () => g.value
    });
    let q = !1;
    async function V(Se) {
      var pe, Ie;
      q = Se, C.value = Se, J.value = "", Se ? (await ze(), q = !1, (pe = r.value) == null || pe.highlightSelected(), S.value = !0, U.value && ((Ie = Q.value) == null || Ie.focus())) : (S.value = !1, setTimeout(() => {
        !Se && o.resetSearchTermOnBlur && N.trigger();
      }, 1));
    }
    const N = /* @__PURE__ */ zl(), S = F(!1), M = F(!1), Q = F(), U = F(!0), re = F(), oe = P(() => {
      var Se;
      return ((Se = r.value) == null ? void 0 : Se.highlightedElement) ?? void 0;
    }), D = my(C);
    fe([C, oe], ([Se], [pe]) => {
      const Ie = r.value;
      Ie && (Se ? !pe && !q && !oe.value && Ie.getItems().length && Ie.highlightSelected() : oe.value && (Ie.highlightedElement = null));
    });
    const A = F(/* @__PURE__ */ new Map()), E = F(/* @__PURE__ */ new Map()), { contains: I } = vm({ sensitivity: "base" }), J = F(""), H = P((Se) => {
      if (!J.value || o.ignoreFilter || M.value) return {
        count: A.value.size,
        items: (Se == null ? void 0 : Se.items) ?? /* @__PURE__ */ new Map(),
        groups: (Se == null ? void 0 : Se.groups) ?? new Set(E.value.keys())
      };
      let pe = 0;
      const Ie = /* @__PURE__ */ new Map(), st = /* @__PURE__ */ new Set();
      for (const [qe, x] of A.value) {
        const k = I(x, J.value);
        Ie.set(qe, k ? 1 : 0), k && pe++;
      }
      for (const [qe, x] of E.value) for (const k of x) if (Ie.get(k) > 0) {
        st.add(qe);
        break;
      }
      return {
        count: pe,
        items: Ie,
        groups: st
      };
    });
    function ge() {
      const Se = o.clearValue ? o.clearValue() : null;
      return i.value ? Array.isArray(Se) ? Se : [] : Se;
    }
    const ye = it();
    We(() => {
      var Se, pe, Ie;
      ye != null && ye.exposed && (ye.exposed.highlightItem = (Se = r.value) == null ? void 0 : Se.highlightItem, ye.exposed.highlightFirstItem = (pe = r.value) == null ? void 0 : pe.highlightFirstItem, ye.exposed.highlightSelected = (Ie = r.value) == null ? void 0 : Ie.highlightSelected);
    }), t({
      filtered: H,
      highlightedElement: oe,
      highlightItem: (Me = r.value) == null ? void 0 : Me.highlightItem,
      highlightFirstItem: (Pe = r.value) == null ? void 0 : Pe.highlightFirstItem,
      highlightSelected: (He = r.value) == null ? void 0 : He.highlightSelected
    });
    const Ne = hy(Jc({
      modelValue: g,
      multiple: i,
      disabled: s,
      open: C,
      onOpenChange: V,
      ...D,
      contentId: "",
      isUserInputted: S,
      isVirtual: M,
      inputElement: Q,
      highlightedElement: oe,
      onInputElementChange: (Se) => Q.value = Se,
      focusInputOnOpen: U,
      triggerElement: re,
      onTriggerElementChange: (Se) => re.value = Se,
      parentElement: a,
      resetSearchTermOnSelect: u,
      onResetSearchTerm: N.on,
      allItems: A,
      allGroups: E,
      filterSearch: J,
      filterState: H,
      ignoreFilter: c,
      openOnFocus: d,
      openOnClick: p,
      resetModelValueOnClear: m,
      getClearValue: ge,
      unmountOnHide: b
    }, ["contentId"]));
    return qo("combobox", Ne, o, a), (Se, pe) => (w(), K(v(vy), { scope: "combobox" }, {
      default: T(() => [j(v(Kh), ke({
        ref_key: "primitiveElement",
        ref: r
      }, Se.$attrs, {
        modelValue: v(g),
        "onUpdate:modelValue": pe[0] || (pe[0] = (Ie) => lt(g) ? g.value = Ie : null),
        style: { pointerEvents: v(C) ? "auto" : void 0 },
        as: e.as,
        "as-child": e.asChild,
        dir: v(_),
        multiple: v(i),
        max: o.max,
        name: e.name,
        required: e.required,
        disabled: v(s),
        "highlight-on-hover": v(h),
        loop: v(y),
        by: o.by,
        onInvalid: pe[1] || (pe[1] = (Ie) => l("invalid", Ie)),
        onHighlight: pe[2] || (pe[2] = (Ie) => l("highlight", Ie))
      }), {
        default: T(() => [ae(Se.$slots, "default", Ln(Bn(v(R)())))]),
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
}), yy = gy, by = /* @__PURE__ */ me({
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
    const { forwardRef: t } = $e();
    return (n, o) => (w(), K(v(sg), {
      scope: "combobox",
      "as-child": "",
      reference: e.reference
    }, {
      default: T(() => [j(v(Te), ke({
        ref: v(t),
        "as-child": e.asChild,
        as: e.as
      }, n.$attrs), {
        default: T(() => [ae(n.$slots, "default")]),
        _: 3
      }, 16, ["as-child", "as"])]),
      _: 3
    }, 8, ["reference"]));
  }
}), wy = by;
const [IC, Cy] = /* @__PURE__ */ tt("ComboboxContent");
var _y = /* @__PURE__ */ me({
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
    const n = e, o = t, { position: l } = on(n), r = io(), a = Symbol("ComboboxContent");
    fe(l, (_) => r.onContentPositionChange(a, _), { immediate: !0 });
    const i = P(() => r.ignoreFilter.value ? r.allItems.value.size === 0 : r.filterState.value.count === 0), { forwardRef: s, currentElement: c } = $e();
    Xc(r, c), Zc(r, c);
    const u = wi(n.present && n.bodyLock);
    fe([() => n.present, () => n.bodyLock], ([_, g]) => u.value = _ && g), mm();
    const d = P(() => {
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
    const m = F(!1);
    We(() => {
      var _;
      r.inputElement.value && (m.value = ((_ = c.value) == null ? void 0 : _.contains(r.inputElement.value)) ?? !1, n.present && m.value && r.focusInputOnOpen.value && r.inputElement.value.focus());
    }), fe(() => n.present, async (_, g) => {
      var R, q;
      if (_) {
        !g && m.value && (await ze(), n.present && r.focusInputOnOpen.value && ((R = r.inputElement.value) == null || R.focus()));
        return;
      }
      if (!g) return;
      const C = Ye();
      !C || !((q = c.value) != null && q.contains(C)) || (await ze(), _t(r.triggerElement.value));
    }), Pt(() => {
      r.onContentUnmount(a);
      const _ = Ye();
      m.value && (!_ || _ === document.body) && _t(r.triggerElement.value);
    });
    function h(_) {
      var R, q;
      if ((R = r.parentElement.value) != null && R.contains(_)) return !0;
      const g = _ instanceof Element ? _.closest("label") : null, C = g == null ? void 0 : g.control;
      return !!C && !!((q = r.parentElement.value) != null && q.contains(C));
    }
    const y = [], b = { placed: () => r.onContentPlaced(a) };
    return (_, g) => (w(), K(v(Wh), { "as-child": "" }, {
      default: T(() => [j(v(ad), {
        "as-child": "",
        present: n.present,
        onMountAutoFocus: g[5] || (g[5] = Xe(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: g[6] || (g[6] = Xe(() => {
        }, ["prevent"]))
      }, {
        default: T(() => [j(v(rd), {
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
          default: T(() => [(w(), K(Rr(v(l) === "popper" ? v(fy) : v(Te)), ke({
            ..._.$attrs,
            ...v(p)
          }, {
            id: v(r).contentId,
            ref: v(s),
            scope: v(l) === "popper" ? "combobox" : void 0,
            "memo-dependencies": v(l) === "popper" ? y : void 0,
            "data-state": v(r).open.value ? "open" : "closed",
            "data-empty": i.value ? "" : void 0,
            style: {
              display: n.hideWhenEmpty && i.value ? "none" : "flex",
              flexDirection: "column",
              outline: "none",
              ...v(l) === "popper" ? f : {}
            }
          }, Xf(v(l) === "popper" ? b : {})), {
            default: T(() => [ae(_.$slots, "default")]),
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
}), xy = _y, Sy = /* @__PURE__ */ me({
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
    const n = e, l = xm(n, t), { forwardRef: r } = $e(), a = io();
    Hc(a, Fr(), void 0, "content"), a.contentId || (a.contentId = mn(void 0, "reka-combobox-content"));
    const i = P(() => a.open.value || !!n.forceMount);
    return (s, c) => (w(), K(v(Mo), {
      present: e.forceMount || v(a).open.value,
      "force-mount": e.forceMount || !v(a).unmountOnHide.value
    }, {
      default: T(({ present: u }) => [Et(j(xy, ke({
        ...v(l),
        ...s.$attrs
      }, {
        ref: v(r),
        present: v(a).unmountOnHide.value || u,
        "layer-present": (v(a).unmountOnHide.value || u) && i.value
      }), {
        default: T(() => [ae(s.$slots, "default")]),
        _: 3
      }, 16, ["present", "layer-present"]), [[qt, v(a).unmountOnHide.value || u]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), Ey = Sy;
const [Pd, ky] = /* @__PURE__ */ tt("ComboboxGroup");
var Oy = /* @__PURE__ */ me({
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
    const t = e, n = mn(void 0, "reka-combobox-group"), o = io(), l = P(() => o.ignoreFilter.value ? !0 : o.filterSearch.value ? o.filterState.value.groups.has(n) : !0), r = ky({
      id: n,
      labelId: ""
    });
    return We(() => {
      o.allGroups.value.has(n) || o.allGroups.value.set(n, /* @__PURE__ */ new Set());
    }), Pt(() => {
      o.allGroups.value.delete(n);
    }), (a, i) => (w(), K(v(Zh), ke({
      id: v(n),
      "aria-labelledby": v(r).labelId
    }, t, { hidden: l.value ? void 0 : !0 }), {
      default: T(() => [ae(a.$slots, "default")]),
      _: 3
    }, 16, [
      "id",
      "aria-labelledby",
      "hidden"
    ]));
  }
}), Ay = Oy, Py = /* @__PURE__ */ me({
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
    const n = e, o = t, l = io(), r = Qc(l), a = Br(), { primitiveElement: i, currentElement: s } = Dn(), c = /* @__PURE__ */ nn(n, "modelValue", o, { passive: n.modelValue === void 0 });
    fe(() => n.focusOnOpen, (S) => l.focusInputOnOpen.value = S, { immediate: !0 }), We(() => {
      s.value && l.onInputElementChange(s.value);
    });
    let u;
    const { isComposing: d, shouldDeferInput: p, handleCompositionStart: f, handleCompositionUpdate: m, handleCompositionEnd: h } = Bc((S) => {
      const M = S.target;
      M && (S.data !== "" || M.value !== u) && b(M.value);
    });
    function y(S) {
      d.value || (S.preventDefault(), l.open.value || l.onOpenChange(!0));
    }
    function b(S) {
      u = void 0, l.open.value ? l.filterSearch.value = S : (l.onOpenChange(!0), ze(() => {
        S && (l.filterSearch.value = S, a.highlightFirstItem());
      }));
    }
    function _(S) {
      p.value || b(S.target.value);
    }
    function g() {
      l.openOnFocus.value && !l.open.value && l.onOpenChange(!0);
    }
    function C(S) {
      var re, oe;
      if (!l.open.value) return;
      const M = S.relatedTarget;
      if (!M) return;
      const Q = (re = l.parentElement.value) == null ? void 0 : re.contains(M), U = (oe = document.getElementById(l.contentId)) == null ? void 0 : oe.contains(M);
      !Q && !U && requestAnimationFrame(() => {
        var E, I;
        if (!l.open.value) return;
        const D = document.activeElement;
        !((E = l.parentElement.value) != null && E.contains(D)) && !((I = document.getElementById(l.contentId)) != null && I.contains(D)) && l.onOpenChange(!1);
      });
    }
    function R() {
      l.openOnClick.value && !l.open.value && l.onOpenChange(!0);
    }
    function q() {
      const S = l.modelValue.value;
      return n.displayValue ? n.displayValue(S) : !l.multiple.value && S != null && typeof S != "object" ? S.toString() : "";
    }
    const V = P(() => {
      if (l.resetSearchTermOnSelect.value && !l.isUserInputted.value) return q();
    });
    function N(S = q()) {
      u = S, c.value = S, ze(() => {
        c.value = c.value;
      });
    }
    return l.onResetSearchTerm(() => {
      N();
    }), fe(l.modelValue, () => {
      !d.value && V.value !== void 0 && N(V.value);
    }, {
      immediate: !0,
      deep: !0
    }), fe([V, d], ([S, M]) => {
      M || S === void 0 || u === void 0 || S !== u && c.value === u && N(S);
    }), fe(l.filterState, (S, M) => {
      !l.isVirtual.value && M.count === 0 && a.highlightFirstItem();
    }), (S, M) => {
      var Q;
      return w(), K(v(Yh), {
        ref_key: "primitiveElement",
        ref: i,
        modelValue: v(c),
        "onUpdate:modelValue": M[0] || (M[0] = (U) => lt(c) ? c.value = U : null),
        as: e.as,
        "as-child": e.asChild,
        "auto-focus": e.autoFocus,
        disabled: e.disabled,
        "aria-expanded": v(l).open.value,
        "aria-controls": v(l).open.value ? v(r) : void 0,
        "aria-activedescendant": v(l).open.value ? (Q = v(a).highlightedElement.value) == null ? void 0 : Q.id : void 0,
        "aria-autocomplete": "list",
        role: "combobox",
        autocomplete: "off",
        onClick: R,
        onInput: _,
        onKeydown: bt(y, ["down", "up"]),
        onFocus: g,
        onBlur: C,
        onCompositionstart: v(f),
        onCompositionupdate: v(m),
        onCompositionend: v(h)
      }, {
        default: T(() => [ae(S.$slots, "default")]),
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
}), Ty = Py, $y = /* @__PURE__ */ me({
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
    const n = e, o = t, l = mn(void 0, "reka-combobox-item"), r = io(), a = Pd(null), { primitiveElement: i, currentElement: s } = Dn();
    if (n.value === "") throw new Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
    const c = P(() => {
      if (r.isVirtual.value || r.ignoreFilter.value || !r.filterSearch.value) return !0;
      {
        const u = r.filterState.value.items.get(l);
        return u === void 0 ? !0 : u > 0;
      }
    });
    return We(() => {
      var d, p, f;
      r.allItems.value.set(l, n.textValue || ((d = s.value) == null ? void 0 : d.textContent) || ((p = s.value) == null ? void 0 : p.innerText));
      const u = a == null ? void 0 : a.id;
      u && (r.allGroups.value.has(u) ? (f = r.allGroups.value.get(u)) == null || f.add(l) : r.allGroups.value.set(u, /* @__PURE__ */ new Set([l])));
    }), Pt(() => {
      var u;
      r.allItems.value.delete(l), a != null && a.id && ((u = r.allGroups.value.get(a.id)) == null || u.delete(l));
    }), (u, d) => c.value ? hi([
      c.value,
      v(r).disabled.value,
      e.disabled,
      n.value,
      n.as,
      n.asChild,
      ...Object.values(u.$attrs)
    ], () => (w(), K(v(og), ke({ key: 0 }, n, {
      id: v(l),
      ref_key: "primitiveElement",
      ref: i,
      disabled: v(r).disabled.value || e.disabled,
      onSelect: d[0] || (d[0] = (p) => {
        var f;
        o("select", p), !p.defaultPrevented && (!v(r).multiple.value && !e.disabled && !v(r).disabled.value ? (p.preventDefault(), v(r).onOpenChange(!1), v(r).modelValue.value = n.value) : v(r).multiple.value && ((f = v(r).inputElement.value) == null || f.focus()));
      })
    }), {
      default: T((p) => [ae(u.$slots, "default", Ln(Bn(p)), () => [xe(ne(e.value), 1)])]),
      _: 3
    }, 16, ["id", "disabled"])), d, 1) : te("v-if", !0);
  }
}), Iy = $y, Ry = /* @__PURE__ */ me({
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
      default: T(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Fy = Ry, qy = /* @__PURE__ */ me({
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
    $e();
    const n = Pd({
      id: "",
      labelId: ""
    });
    return n.labelId || (n.labelId = mn(void 0, "reka-combobox-group-label")), Gc(n, "labelId"), (o, l) => (w(), K(v(Te), ke(t, { id: v(n).labelId }), {
      default: T(() => [ae(o.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), My = qy, Dy = /* @__PURE__ */ me({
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
      default: T(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Ly = Dy, Vy = /* @__PURE__ */ me({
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
    const t = e, n = bn(), { forwardRef: o, currentElement: l } = $e(), r = io(), a = Qc(r), i = P(() => t.disabled || r.disabled.value || !1);
    We(() => {
      l.value && r.onTriggerElementChange(l.value);
    });
    function s(c) {
      !r.open.value || r.focusInputOnOpen.value || !r.inputElement.value || (c.preventDefault(), r.inputElement.value.focus());
    }
    return (c, u) => (w(), K(v(Te), ke(t, {
      ref: v(o),
      type: e.as === "button" ? "button" : void 0,
      tabindex: "-1",
      "aria-label": v(n)("comboboxTrigger"),
      "aria-haspopup": "listbox",
      "aria-expanded": v(r).open.value,
      "aria-controls": v(r).open.value ? v(a) : void 0,
      "data-state": v(r).open.value ? "open" : "closed",
      disabled: v(Nn)(i.value, t.as, t.asChild),
      "data-disabled": i.value ? "" : void 0,
      "aria-disabled": i.value ?? void 0,
      onClick: u[0] || (u[0] = (d) => v(r).onOpenChange(!v(r).open.value)),
      onKeydown: bt(s, ["down", "up"])
    }), {
      default: T(() => [ae(c.$slots, "default")]),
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
  const t = Fo({ nonce: F() });
  return P(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
var jy = /* @__PURE__ */ me({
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
    const t = e, { forwardRef: n } = $e(), { nonce: o } = on(t), l = Ny(o), r = io();
    return (a, i) => (w(), $(ve, null, [j(v(Te), ke({
      ...a.$attrs,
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
      default: T(() => [ae(a.$slots, "default")]),
      _: 3
    }, 16, ["style"]), j(v(Te), {
      as: "style",
      nonce: v(l)
    }, {
      default: T(() => [...i[0] || (i[0] = [xe(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), Uy = jy;
const [Hy, RC] = /* @__PURE__ */ tt("CheckboxGroupRoot"), [Ky, FC] = /* @__PURE__ */ tt("FieldRoot");
var zy = /* @__PURE__ */ me({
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
    return $e(), (n, o) => (w(), K(v(Te), ke(t, { onMousedown: o[0] || (o[0] = (l) => {
      !l.defaultPrevented && l.detail > 1 && l.preventDefault();
    }) }), {
      default: T(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Wy = zy;
function qi(e) {
  return e === "indeterminate";
}
function Td(e) {
  return qi(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function $d(e, t) {
  let n = 0;
  for (const o of e) On(t, o) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function Gy(e, t, n, o) {
  const l = e.filter((a) => !n(a)), r = t.filter((a) => !On(l, a));
  if ($d(e, t) !== !0) {
    const a = [...t];
    for (const i of l) {
      if (!eo(o) && a.length >= o) break;
      On(a, i) || a.push(i);
    }
    if (a.length !== t.length) return a;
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
  return o ? r : (fe(r, (a) => {
    l = !1, e.modelValue !== void 0 && Fe(a) !== Fe(e.modelValue) && (l = !0, r.value = e.modelValue);
  }, { flush: "post" }), P({
    get: () => e.modelValue !== void 0 ? e.modelValue : r.value,
    set: (a) => r.value = a
  }));
}
const [Yy, Jy] = /* @__PURE__ */ tt("CheckboxRoot");
let Xy = 0;
var Zy = /* @__PURE__ */ me({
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
    const n = e, o = t, { forwardRef: l, currentElement: r } = $e(), a = Hy(null), i = P(() => !!(a && n.parent)), s = () => !!(a != null && a.allValues.value && !n.parent), c = ct(s() ? mn(void 0, "reka-checkbox") : void 0), u = Ky(null), d = Id(n, o, n.defaultValue ?? n.falseValue), p = P(() => {
      const E = a == null ? void 0 : a.max.value;
      if (eo(E) || i.value) return !1;
      const I = a.modelValue.value ?? [];
      return !On(I, n.value) && I.length >= E;
    }), f = P(() => !!(a != null && a.disabled.value || n.disabled || u != null && u.disabled.value)), m = P(() => f.value || p.value), h = { value: !!u && !a }, y = P(() => n.id ?? (h.value ? u == null ? void 0 : u.fieldId.value : c.value)), b = P(() => n.name ?? (u == null ? void 0 : u.name.value)), _ = P(() => u ? n.required || u.required.value : n.required), g = P(() => Pn(d.value, n.trueValue)), C = P(() => eo(a == null ? void 0 : a.modelValue.value) ? d.value === "indeterminate" ? "indeterminate" : g.value : i.value ? $d(a.allValues.value ?? [], a.modelValue.value) : On(a.modelValue.value, n.value));
    function R(E) {
      if (m.value) return;
      const I = typeof E == "boolean" ? E : void 0;
      if (I !== void 0 && C.value === I) return;
      const J = I ?? C.value !== !0;
      if (eo(a == null ? void 0 : a.modelValue.value))
        d.value === "indeterminate" ? d.value = I === !1 ? n.falseValue : n.trueValue : d.value = g.value ? n.falseValue : n.trueValue;
      else {
        let H = [...a.modelValue.value || []];
        if (i.value) {
          const ge = oe().filter((Pe) => Pe.disabled()), ye = (Pe) => ge.some((He) => Pn(He.value(), Pe)), Ne = a.allValues.value ?? [], Me = Gy(Ne, H, ye, a.max.value);
          if (I === !0 && Me.length <= H.length) return;
          H = I === !1 && C.value !== !0 ? H.filter((Pe) => ye(Pe) || !On(Ne, Pe)) : Me;
        } else if (On(H, n.value)) {
          const ge = H.findIndex((ye) => Pn(ye, n.value));
          H.splice(ge, 1);
        } else H.push(n.value);
        a.modelValue.value = H;
      }
      h.value && (u == null || u.handleControlInput({ value: J }));
    }
    h.value && fe(C, (E) => {
      u == null || u.reportControlState({ filled: E === !0 });
    });
    const q = _i(r), V = Uc(), N = Fr(), S = P(() => {
      var E;
      if (!N["aria-label"])
        return y.value && r.value ? (E = document.querySelector(`[for="${y.value}"]`)) == null ? void 0 : E.innerText : void 0;
    });
    function M() {
      const E = (I, J) => [I, J].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": E(N["aria-labelledby"], h.value ? u == null ? void 0 : u.labelId.value : void 0),
        "aria-describedby": E(N["aria-describedby"], u == null ? void 0 : u.describedBy.value),
        "aria-invalid": N["aria-invalid"] ?? ((u == null ? void 0 : u.invalid.value) || void 0)
      };
    }
    function Q() {
      u == null || u.handleControlFocus();
    }
    function U() {
      h.value ? u == null || u.handleControlBlur() : u == null || u.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let re;
    We(() => {
      h.value && (re = u == null ? void 0 : u.registerControl({
        id: () => y.value,
        element: () => r.value,
        getValue: () => C.value,
        required: () => n.required,
        isFilled: (E) => E === !0
      }));
    }), $t(() => re == null ? void 0 : re());
    function oe() {
      const E = a.allValues.value ?? [];
      return [...a.items].filter((I) => On(E, I.value()));
    }
    const D = P(() => i.value && oe().map((E) => E.id()).filter(Boolean).join(" ") || void 0);
    if (a) {
      const E = a.items, I = {
        value: () => n.value,
        disabled: () => f.value,
        id: () => y.value
      };
      let J = c.value;
      We(() => {
        s() && E.add(I);
      }), fe(s, (H) => {
        H ? (J ?? (J = `reka-checkbox-late-${++Xy}`), c.value = J, E.add(I)) : (c.value = void 0, E.delete(I));
      }), $t(() => E.delete(I));
    }
    const A = Jy({
      disabled: f,
      state: C
    });
    return qo("checkbox", A, n, r, R), (E, I) => {
      var J, H, ge;
      return w(), $(ve, null, [(w(), K(Rr((J = v(a)) != null && J.rovingFocus.value ? v(a).RovingFocusItem : v(Te)), ke({
        ...(H = v(u)) == null ? void 0 : H.dataAttributes.value,
        "aria-controls": D.value,
        ...E.$attrs,
        ...v(V),
        ...M()
      }, {
        id: y.value,
        ref: v(l),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": v(qi)(C.value) ? "mixed" : C.value,
        "aria-required": _.value,
        "aria-label": E.$attrs["aria-label"] || S.value,
        "data-state": v(Td)(C.value),
        "aria-disabled": m.value ? "true" : void 0,
        "data-disabled": f.value ? "" : void 0,
        disabled: v(Nn)(f.value, n.as, n.asChild),
        focusable: (ge = v(a)) != null && ge.rovingFocus.value ? !f.value : void 0,
        onKeydown: bt(Xe(() => {
        }, ["prevent"]), ["enter"]),
        onClick: R,
        onFocus: Q,
        onBlur: U
      }), {
        default: T(() => [ae(E.$slots, "default", {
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
      ])), !v(a) && b.value && v(q) ? (w(), K(v(ki), ke({
        key: 0,
        type: "checkbox",
        checked: !!C.value,
        name: b.value,
        value: e.value,
        disabled: f.value,
        required: _.value
      }, v(V)), null, 16, [
        "checked",
        "name",
        "value",
        "disabled",
        "required"
      ])) : te("v-if", !0)], 64);
    };
  }
}), Rd = Zy, Qy = /* @__PURE__ */ me({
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
    const { forwardRef: t } = $e(), n = Yy();
    return (o, l) => (w(), K(v(Mo), { present: e.forceMount || v(qi)(v(n).state.value) || v(n).state.value === !0 }, {
      default: T(() => [j(v(Te), ke({
        ref: v(t),
        "data-state": v(Td)(v(n).state.value),
        "data-disabled": v(n).disabled.value ? "" : void 0,
        style: { pointerEvents: "none" },
        "as-child": e.asChild,
        as: e.as
      }, o.$attrs), {
        default: T(() => [ae(o.$slots, "default")]),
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
}), Fd = Qy, eb = /* @__PURE__ */ me({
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
    const t = e, { forwardRef: n, currentElement: o } = $e(), l = F(!1), r = 'img[alt]:not([alt=""]), [aria-label], [aria-labelledby], [title]', a = "a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]";
    function i() {
      var p;
      const s = o.value;
      if (!s || typeof s.matches != "function") {
        l.value = !1;
        return;
      }
      const c = ((p = s.textContent) == null ? void 0 : p.trim()) ?? "", u = s.matches(a) || !!s.querySelector(a), d = s.matches(r) || !!s.querySelector(r);
      l.value = !u && !d && (c === "" || c === "…" || c === "...");
    }
    return We(i), Jv(o, i, {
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
    }), (s, c) => (w(), K(v(Te), ke(t, {
      ref: v(n),
      "data-type": "ellipsis",
      "aria-hidden": l.value ? !0 : void 0
    }), {
      default: T(() => [ae(s.$slots, "default", {}, () => [c[0] || (c[0] = xe("…", -1))])]),
      _: 3
    }, 16, ["aria-hidden"]));
  }
}), tb = eb;
const [Bo, nb] = /* @__PURE__ */ tt("PaginationRoot");
var ob = /* @__PURE__ */ me({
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
    const n = e, o = t, l = bn(), r = Fr(), a = P(() => n.as === "nav" && !n.asChild && !r["aria-labelledby"] ? l("paginationLabel") : void 0), { siblingCount: i, disabled: s, showEdges: c } = on(n);
    $e();
    let u;
    const d = /* @__PURE__ */ nn(n, "page", o, {
      defaultValue: n.defaultPage,
      passive: n.page === void 0,
      shouldEmit: (m) => m !== u
    }), p = P(() => Math.max(1, Math.ceil(n.total / (n.itemsPerPage || 1)))), f = P({
      get: () => n.clampPage ? la(d.value, 1, p.value) : d.value,
      set(m) {
        d.value = la(m, 1, p.value);
      }
    });
    return fe([
      () => n.clampPage,
      d,
      p
    ], ([m, h, y]) => {
      const b = la(h, 1, y);
      !m || h === b || (u = b, o("update:page", b), d.value = b, ze(() => u = void 0));
    }, { immediate: !0 }), nb({
      page: f,
      onPageChange(m) {
        f.value = m;
      },
      pageCount: p,
      siblingCount: i,
      disabled: s,
      showEdges: c
    }), (m, h) => (w(), K(v(Te), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": a.value
    }, {
      default: T(() => [ae(m.$slots, "default", {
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
}), lb = ob, rb = /* @__PURE__ */ me({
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
    const t = e, n = bn(), o = Bo();
    $e();
    const l = P(() => o.page.value === 1 || o.disabled.value);
    return (r, a) => (w(), K(v(Te), ke(t, {
      "aria-label": v(n)("paginationFirst"),
      type: e.as === "button" ? "button" : void 0,
      disabled: v(Nn)(l.value, t.as, t.asChild),
      onClick: a[0] || (a[0] = (i) => !l.value && v(o).onPageChange(1))
    }), {
      default: T(() => [ae(r.$slots, "default", {}, () => [a[1] || (a[1] = xe("First page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), ab = rb, ib = /* @__PURE__ */ me({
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
    const t = e, n = bn(), o = Bo();
    $e();
    const l = P(() => o.page.value === o.pageCount.value || o.disabled.value);
    return (r, a) => (w(), K(v(Te), ke(t, {
      "aria-label": v(n)("paginationLast"),
      type: e.as === "button" ? "button" : void 0,
      disabled: v(Nn)(l.value, t.as, t.asChild),
      onClick: a[0] || (a[0] = (i) => !l.value && v(o).onPageChange(v(o).pageCount.value))
    }), {
      default: T(() => [ae(r.$slots, "default", {}, () => [a[1] || (a[1] = xe("Last page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), sb = ib;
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
const ql = "ellipsis";
function cb(e, t, n, o) {
  const r = t, a = Math.max(e - n, 1), i = Math.min(e + n, r);
  if (o) {
    const c = Math.min(2 * n + 5, t) - 2, u = a > 3 && Math.abs(r - c - 1 + 1) > 2 && Math.abs(a - 1) > 2, d = i < r - 2 && Math.abs(r - c) > 2 && Math.abs(r - i) > 2;
    if (!u && d)
      return [
        ..._n(1, c),
        ql,
        r
      ];
    if (u && !d) {
      const f = _n(r - c + 1, r);
      return [
        1,
        ql,
        ...f
      ];
    }
    if (u && d) {
      const f = _n(a, i);
      return [
        1,
        ql,
        ...f,
        ql,
        r
      ];
    }
    return _n(1, r);
  } else {
    const s = n * 2 + 1;
    return t < s ? _n(1, r) : e <= n + 1 ? _n(1, s) : t - e <= n ? _n(t - s + 1, r) : _n(a, i);
  }
}
var db = /* @__PURE__ */ me({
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
    $e();
    const n = Bo(), o = P(() => ub(cb(n.page.value, n.pageCount.value, n.siblingCount.value, n.showEdges.value)));
    return (l, r) => (w(), K(v(Te), Ln(Bn(t)), {
      default: T(() => [ae(l.$slots, "default", { items: o.value })]),
      _: 3
    }, 16));
  }
}), fb = db, pb = /* @__PURE__ */ me({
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
    $e();
    const o = Bo(), l = P(() => o.page.value === t.value), r = P(() => o.disabled.value);
    return (a, i) => (w(), K(v(Te), ke(t, {
      "data-type": "page",
      "aria-label": v(n)("paginationPage", { page: e.value }),
      "aria-current": l.value ? "page" : void 0,
      "data-selected": l.value ? "true" : void 0,
      disabled: v(Nn)(r.value, t.as, t.asChild),
      type: e.as === "button" ? "button" : void 0,
      onClick: i[0] || (i[0] = (s) => !r.value && v(o).onPageChange(e.value))
    }), {
      default: T(() => [ae(a.$slots, "default", {}, () => [xe(ne(e.value), 1)])]),
      _: 3
    }, 16, [
      "aria-label",
      "aria-current",
      "data-selected",
      "disabled",
      "type"
    ]));
  }
}), vb = pb, mb = /* @__PURE__ */ me({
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
    $e();
    const o = Bo(), l = P(() => o.page.value >= o.pageCount.value || o.disabled.value);
    return (r, a) => (w(), K(v(Te), ke(t, {
      "aria-label": v(n)("paginationNext"),
      type: e.as === "button" ? "button" : void 0,
      disabled: v(Nn)(l.value, t.as, t.asChild),
      onClick: a[0] || (a[0] = (i) => !l.value && v(o).onPageChange(v(o).page.value + 1))
    }), {
      default: T(() => [ae(r.$slots, "default", {}, () => [a[1] || (a[1] = xe("Next page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), hb = mb, gb = /* @__PURE__ */ me({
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
    $e();
    const o = Bo(), l = P(() => o.page.value <= 1 || o.disabled.value);
    return (r, a) => (w(), K(v(Te), ke(t, {
      "aria-label": v(n)("paginationPrev"),
      type: e.as === "button" ? "button" : void 0,
      disabled: v(Nn)(l.value, t.as, t.asChild),
      onClick: a[0] || (a[0] = (i) => !l.value && v(o).onPageChange(v(o).page.value - 1))
    }), {
      default: T(() => [ae(r.$slots, "default", {}, () => [a[1] || (a[1] = xe("Prev page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), yb = gb;
const gl = 100, [bb, wb] = /* @__PURE__ */ tt("ProgressRoot"), br = (e) => typeof e == "number";
function Cb(e, t) {
  return eo(e) || br(e) && !Number.isNaN(e) && e <= t && e >= 0 ? e : (console.error(`Invalid prop \`value\` of value \`${e}\` supplied to \`ProgressRoot\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${gl} if no \`max\` prop is set)
  - \`null\`  or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`), null);
}
function _b(e) {
  return br(e) && !Number.isNaN(e) && e > 0 ? e : (console.error(`Invalid prop \`max\` of value \`${e}\` supplied to \`ProgressRoot\`. Only numbers greater than 0 are valid max values. Defaulting to \`${gl}\`.`), gl);
}
var xb = /* @__PURE__ */ me({
  __name: "ProgressRoot",
  props: {
    modelValue: {
      type: [Number, null],
      required: !1
    },
    max: {
      type: Number,
      required: !1,
      default: gl
    },
    getValueLabel: {
      type: Function,
      required: !1,
      default: (e, t) => br(e) ? `${Math.round(e / t * gl)}%` : void 0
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
    $e();
    const l = /* @__PURE__ */ nn(n, "modelValue", o), r = P(() => _b(n.max)), a = P(() => Cb(l.value, r.value));
    Vt(() => {
      r.value !== n.max && o("update:max", r.value);
    }), vi(() => {
      a.value !== l.value && (l.value = a.value);
    });
    const i = P(() => eo(a.value) ? "indeterminate" : a.value === r.value ? "complete" : "loading");
    return wb({
      modelValue: a,
      max: r,
      progressState: i
    }), (s, c) => {
      var u;
      return w(), K(v(Te), {
        "as-child": e.asChild,
        as: e.as,
        "aria-valuemax": r.value,
        "aria-valuemin": 0,
        "aria-valuenow": br(a.value) ? a.value : void 0,
        "aria-valuetext": (u = e.getValueText) == null ? void 0 : u.call(e, a.value, r.value),
        "aria-label": e.getValueLabel(a.value, r.value),
        role: "progressbar",
        "data-state": i.value,
        "data-value": a.value ?? void 0,
        "data-max": r.value
      }, {
        default: T(() => [ae(s.$slots, "default", { modelValue: a.value })]),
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
}), Sb = xb, Eb = /* @__PURE__ */ me({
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
    return $e(), (o, l) => {
      var r;
      return w(), K(v(Te), ke(t, {
        "data-state": v(n).progressState.value,
        "data-value": ((r = v(n).modelValue) == null ? void 0 : r.value) ?? void 0,
        "data-max": v(n).max.value
      }), {
        default: T(() => [ae(o.$slots, "default")]),
        _: 3
      }, 16, [
        "data-state",
        "data-value",
        "data-max"
      ]);
    };
  }
}), kb = Eb;
const [Ob, Ab] = /* @__PURE__ */ tt("SwitchRoot");
var Pb = /* @__PURE__ */ me({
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
    const n = e, o = t, { disabled: l } = on(n), r = Id(n, o, n.defaultValue ?? n.falseValue), a = P(() => r.value === n.trueValue);
    function i() {
      l.value || (r.value = a.value ? n.falseValue : n.trueValue);
    }
    const { forwardRef: s, currentElement: c } = $e(), u = _i(c), d = Uc(), p = P(() => {
      var m;
      return n.id && c.value ? (m = document.querySelector(`[for="${n.id}"]`)) == null ? void 0 : m.innerText : void 0;
    }), f = Ab({
      checked: a,
      toggleCheck: i,
      disabled: l
    });
    return qo("switch", f, n, c), (m, h) => (w(), $(ve, null, [j(v(Te), ke({
      id: e.id,
      ref: v(s),
      role: "switch",
      type: e.as === "button" ? "button" : void 0,
      value: e.value,
      "aria-label": m.$attrs["aria-label"] || p.value,
      "aria-checked": a.value,
      "aria-required": e.required,
      "data-state": a.value ? "checked" : "unchecked",
      "data-disabled": v(l) ? "" : void 0,
      "as-child": e.asChild,
      as: e.as,
      disabled: v(Nn)(v(l), n.as, n.asChild)
    }, {
      ...v(d),
      ...m.$attrs
    }, {
      onClick: i,
      onKeydown: bt(Xe(i, ["prevent"]), ["enter"])
    }), {
      default: T(() => [ae(m.$slots, "default", {
        modelValue: v(r),
        checked: a.value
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
    ]), v(u) && e.name ? (w(), K(v(ki), ke({
      key: 0,
      type: "checkbox",
      name: e.name,
      disabled: v(l),
      required: e.required,
      value: e.value,
      checked: a.value
    }, v(d)), null, 16, [
      "name",
      "disabled",
      "required",
      "value",
      "checked"
    ])) : te("v-if", !0)], 64));
  }
}), Tb = Pb, $b = /* @__PURE__ */ me({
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
    return $e(), (n, o) => (w(), K(v(Te), {
      "data-state": v(t).checked.value ? "checked" : "unchecked",
      "data-disabled": v(t).disabled.value ? "" : void 0,
      "as-child": e.asChild,
      as: e.as
    }, {
      default: T(() => [ae(n.$slots, "default")]),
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
let pa = 0;
function Fb() {
  return pa = (pa + 1) % Number.MAX_SAFE_INTEGER, `reka-toast-${pa}`;
}
function Zs(e, t) {
  const n = typeof e == "function" ? e(t) : e;
  return typeof n == "string" ? { description: n } : n;
}
function qb(e, t, n, o) {
  const l = typeof t.loading == "string" ? { description: t.loading } : t.loading, r = Symbol(), a = n({
    ...l,
    status: "loading"
  }, r);
  return e.then((i) => (o(a, {
    ...Zs(t.success, i),
    status: "success"
  }, r), i), (i) => {
    throw o(a, {
      ...Zs(t.error, i),
      status: "error"
    }, r), i;
  });
}
var Mb = /* @__PURE__ */ me({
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
    return (t, n) => (w(), K(v(Te), {
      as: e.as,
      "as-child": e.asChild,
      "data-reka-toast-announce-exclude": "",
      "data-reka-toast-announce-alt": e.altText || void 0
    }, {
      default: T(() => [ae(t.$slots, "default")]),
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
  function a(c, u) {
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
  function i(c) {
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
      c.action === "add" ? a(c.options, c.promiseKey) : c.action === "close" ? i(c.id) : s(c.id, c.updates, c.promiseKey);
    },
    toasts: e,
    add: a,
    close: i,
    update: s,
    promise: (c, u) => qb(c, u, a, s),
    remove: r,
    getRestartKey: (c) => t.get(c) ?? 0
  };
}
const [xl, Vb] = /* @__PURE__ */ tt("ToastProvider");
var Bb = /* @__PURE__ */ me({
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
    const t = e, n = bn(), o = P(() => t.label ?? n("toastLabel")), { duration: l, disableSwipe: r, swipeDirection: a, swipeThreshold: i, disableHoverPause: s, disableWindowBlurPause: c } = on(t);
    Do({ isProvider: !0 });
    const u = F(), d = F(0), p = F(!1), f = F(!1), m = Lb();
    We(() => {
      fe(() => t.toastManager, (C, R, q) => {
        if (!C) return;
        const V = C[Rb](m.onManagerEvent);
        q(V);
      }, { immediate: !0 });
    });
    const h = qu([]);
    let y = 0;
    const b = P(() => {
      const C = [...h].sort((N, S) => S.seq - N.seq), R = /* @__PURE__ */ new Map();
      let q = 0, V = 0;
      return C.forEach((N, S) => {
        const M = !N.open;
        R.set(N, {
          index: M ? S : q,
          offsetY: V,
          limited: !M && t.limit !== void 0 && q >= t.limit
        }), M || (V += N.height, q++);
      }), {
        ordered: C,
        states: R
      };
    }), _ = F(!1), g = F(!1);
    if (t.label && typeof t.label == "string" && !t.label.trim()) {
      const C = "Invalid prop `label` supplied to `ToastProvider`. Expected non-empty `string`.";
      throw new Error(C);
    }
    return Vb({
      label: o,
      duration: l,
      disableSwipe: r,
      swipeDirection: a,
      swipeThreshold: i,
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
      expanded: P(() => _.value || g.value),
      frontmostHeight: P(() => {
        var C;
        return ((C = b.value.ordered.find((R) => R.open)) == null ? void 0 : C.height) || void 0;
      }),
      closingCount: P(() => h.filter((C) => !C.open).length),
      registerToast(C) {
        return C.seq = ++y, h.push(C), () => {
          const R = h.indexOf(C);
          R !== -1 && h.splice(R, 1);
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
    }), (C, R) => ae(C.$slots, "default");
  }
}), Nb = Bb, jb = /* @__PURE__ */ me({
  __name: "ToastAnnounce",
  setup(e) {
    const t = xl(), n = Gv(1e3), o = F(!1);
    let l = 0, r = 0;
    return at && (l = requestAnimationFrame(() => {
      r = requestAnimationFrame(() => {
        o.value = !0;
      });
    }), Io(() => {
      cancelAnimationFrame(l), cancelAnimationFrame(r);
    })), (a, i) => v(n) || o.value ? (w(), K(v(Ei), { key: 0 }, {
      default: T(() => [xe(ne(v(t).label.value) + " ", 1), ae(a.$slots, "default")]),
      _: 3
    })) : te("v-if", !0);
  }
}), Ub = jb;
const [Hb, qC] = /* @__PURE__ */ tt("ToastPositioner"), Kb = "toast.swipeStart", zb = "toast.swipeMove", Wb = "toast.swipeCancel", Gb = "toast.swipeEnd", Wa = "toast.viewportPause", Ga = "toast.viewportResume";
function Ml(e, t, n) {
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
        const a = o.dataset.rekaToastAnnounceAlt;
        a && t.push(a);
      } else t.push(...qd(o));
    }
  }), t;
}
const [Md, Yb] = /* @__PURE__ */ tt("ToastRoot");
var Jb = /* @__PURE__ */ me({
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
    const n = e, o = t, { forwardRef: l, currentElement: r } = $e(), { CollectionItem: a } = Do(), i = xl(), s = F(null), c = F(null), u = P(() => typeof n.duration == "number" ? n.duration : i.duration.value), d = F(0), p = F(u.value), f = F(0), m = F(u.value), h = Zv(() => {
      const S = Date.now() - d.value;
      m.value = Math.max(p.value - S, 0);
    }, { fpsLimit: 60 });
    function y(S) {
      S <= 0 || S === Number.POSITIVE_INFINITY || at && (window.clearTimeout(f.value), d.value = Date.now(), f.value = window.setTimeout(b, S));
    }
    function b(S) {
      var U, re;
      const M = !(S != null && S.pointerType);
      ((U = r.value) == null ? void 0 : U.contains(Ye())) && M && ((re = i.viewport.value) == null || re.focus()), o("close");
    }
    const _ = Hb(null), g = ct(null);
    fe([r, () => {
      var S;
      return (S = n.toast) == null ? void 0 : S.updateKey;
    }], ([S]) => {
      g.value = S ? qd(S) : null;
    }, {
      flush: "post",
      immediate: !0
    });
    const C = /* @__PURE__ */ Vn({
      seq: 0,
      height: 0,
      open: n.open
    }), R = P(() => i.getToastStack(C));
    function q() {
      const S = r.value;
      if (!S) return;
      const M = S.style.height;
      S.style.height = "auto", C.height = S.offsetHeight, S.style.height = M;
    }
    if (em(r, q), fe(() => {
      var S;
      return (S = n.toast) == null ? void 0 : S.updateKey;
    }, q, { flush: "post" }), fe(() => n.open, (S, M) => {
      C.open = S, S && !M && i.reopenToast(C);
    }), n.type && !["foreground", "background"].includes(n.type)) {
      const S = "Invalid prop `type` supplied to `Toast`. Expected `foreground | background`.";
      throw new Error(S);
    }
    Vt((S) => {
      const M = i.viewport.value;
      if (M) {
        const Q = () => {
          n.open && y(p.value), h.resume(), o("resume");
        }, U = () => {
          const re = Date.now() - d.value;
          p.value = p.value - re, window.clearTimeout(f.value), h.pause(), o("pause");
        };
        M.addEventListener(Wa, U), M.addEventListener(Ga, Q), S(() => {
          M.removeEventListener(Wa, U), M.removeEventListener(Ga, Q);
        });
      }
    });
    const V = P(() => n.toast ? i.toastStore.getRestartKey(n.toast.id) : 0);
    fe([
      () => n.open,
      u,
      V
    ], () => {
      at && window.clearTimeout(f.value), p.value = u.value, n.open && !i.isClosePausedRef.value && y(u.value);
    }, { immediate: !0 }), Mc("Escape", (S) => {
      var Q, U, re;
      const M = (U = (Q = S.target) == null ? void 0 : Q.closest) == null ? void 0 : U.call(Q, "[data-dismissable-layer]");
      M && ((re = r.value) != null && re.contains(M)) || (S.stopPropagation(), o("escapeKeyDown", S), S.defaultPrevented || (S.preventDefault(), i.isFocusedToastEscapeKeyDownRef.value = !0, b()));
    }, { target: r });
    let N;
    return We(() => {
      i.onToastAdd(), N = i.registerToast(C), q();
    }), Pt(() => {
      window.clearTimeout(f.value), i.onToastRemove(), N == null || N();
    }), Yb({
      onClose: b,
      toast: Vu(n, "toast")
    }), (S, M) => {
      var Q;
      return w(), $(ve, null, [g.value ? (w(), K(Ub, {
        key: ((Q = e.toast) == null ? void 0 : Q.updateKey) ?? 0,
        role: "alert",
        "aria-live": e.type === "foreground" ? "assertive" : "polite"
      }, {
        default: T(() => [(w(!0), $(ve, null, Be(g.value, (U, re) => (w(), $(ve, { key: re }, [xe(ne(U), 1)], 64))), 128))]),
        _: 1
      }, 8, ["aria-live"])) : te("v-if", !0), v(i).viewport.value || v(_) ? (w(), K(si, {
        key: 1,
        to: v(i).viewport.value ?? "body",
        disabled: !!v(_)
      }, [j(v(a), null, {
        default: T(() => {
          var U;
          return [j(v(Te), ke({
            ref: v(l),
            tabindex: "0"
          }, S.$attrs, {
            as: e.as,
            "as-child": e.asChild,
            "data-state": e.open ? "open" : "closed",
            "data-swipe-direction": v(i).swipeDirection.value,
            "data-status": (U = e.toast) == null ? void 0 : U.status,
            "data-expanded": v(i).expanded.value ? "" : void 0,
            "data-limited": R.value.limited ? "" : void 0,
            inert: R.value.limited || void 0,
            style: {
              ...v(i).disableSwipe.value ? void 0 : {
                userSelect: "none",
                touchAction: "none"
              },
              "--reka-toast-index": R.value.index,
              "--reka-toast-offset-y": `${R.value.offsetY}px`,
              "--reka-toast-height": C.height ? `${C.height}px` : void 0
            },
            onPointerdown: M[0] || (M[0] = Xe((re) => {
              v(i).disableSwipe.value || (s.value = {
                x: re.clientX,
                y: re.clientY
              });
            }, ["left"])),
            onPointermove: M[1] || (M[1] = (re) => {
              if (v(i).disableSwipe.value || !s.value) return;
              const oe = re.clientX - s.value.x, D = re.clientY - s.value.y, A = !!c.value, E = ["left", "right"].includes(v(i).swipeDirection.value), I = ["left", "up"].includes(v(i).swipeDirection.value) ? Math.min : Math.max, J = E ? I(0, oe) : 0, H = E ? 0 : I(0, D), ge = re.pointerType === "touch" ? 10 : 2, ye = {
                x: J,
                y: H
              }, Ne = {
                originalEvent: re,
                delta: ye
              };
              A ? (c.value = ye, v(Ml)(v(zb), (Me) => o("swipeMove", Me), Ne)) : v(Qs)(ye, v(i).swipeDirection.value, ge) ? (c.value = ye, v(Ml)(v(Kb), (Me) => o("swipeStart", Me), Ne), re.target.setPointerCapture(re.pointerId)) : (Math.abs(oe) > ge || Math.abs(D) > ge) && (s.value = null);
            }),
            onPointerup: M[2] || (M[2] = (re) => {
              if (v(i).disableSwipe.value) return;
              const oe = c.value, D = re.target;
              if (D.hasPointerCapture(re.pointerId) && D.releasePointerCapture(re.pointerId), c.value = null, s.value = null, oe) {
                const A = re.currentTarget, E = {
                  originalEvent: re,
                  delta: oe
                };
                v(Qs)(oe, v(i).swipeDirection.value, v(i).swipeThreshold.value) ? v(Ml)(v(Gb), (I) => o("swipeEnd", I), E) : v(Ml)(v(Wb), (I) => o("swipeCancel", I), E), A == null || A.addEventListener("click", (I) => I.preventDefault(), { once: !0 });
              }
            })
          }), {
            default: T(() => [ae(S.$slots, "default", {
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
      })], 8, ["to", "disabled"])) : te("v-if", !0)], 64);
    };
  }
}), Xb = Jb, Zb = /* @__PURE__ */ me({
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
    const t = e, n = Md(), { forwardRef: o } = $e();
    return (l, r) => (w(), K(Db, { "as-child": "" }, {
      default: T(() => [j(v(Te), ke(t, {
        ref: v(o),
        type: e.as === "button" ? "button" : void 0,
        onClick: v(n).onClose
      }), {
        default: T(() => [ae(l.$slots, "default")]),
        _: 3
      }, 16, ["type", "onClick"])]),
      _: 3
    }));
  }
}), Qb = Zb, e0 = /* @__PURE__ */ me({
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
    $e();
    const n = Md(null);
    return (o, l) => {
      var r;
      return o.$slots.default || !((r = v(n)) != null && r.toast.value) || v(n).toast.value.description ? (w(), K(v(Te), Ln(ke({ key: 0 }, t)), {
        default: T(() => [ae(o.$slots, "default", {}, () => {
          var a, i;
          return [xe(ne((i = (a = v(n)) == null ? void 0 : a.toast.value) == null ? void 0 : i.description), 1)];
        })]),
        _: 3
      }, 16)) : te("v-if", !0);
    };
  }
}), t0 = e0, n0 = /* @__PURE__ */ me({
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
    const n = e, o = t, { forwardRef: l } = $e(), r = /* @__PURE__ */ nn(n, "open", o, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), a = xl(), i = P(() => n.toast ? n.toast.open : r.value), s = P(() => {
      var p;
      return ((p = n.toast) == null ? void 0 : p.type) ?? n.type;
    }), c = P(() => {
      var p, f;
      return ((p = n.toast) == null ? void 0 : p.status) === "loading" ? Number.POSITIVE_INFINITY : ((f = n.toast) == null ? void 0 : f.duration) ?? n.duration;
    });
    function u() {
      n.toast ? (a.toastStore.close(n.toast.id), o("update:open", !1)) : r.value = !1;
    }
    const d = F(!1);
    return fe([() => n.toast, d], ([p, f]) => {
      p && !p.open && !f && a.toastStore.remove(p.id);
    }, { immediate: !0 }), (p, f) => (w(), K(v(Mo), { present: e.forceMount || i.value }, {
      default: T(() => [j(Xb, ke({
        ref: v(l),
        open: i.value,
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
        default: T(({ remaining: m, duration: h }) => [ae(p.$slots, "default", {
          remaining: m,
          duration: h,
          open: i.value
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
}), o0 = n0, l0 = /* @__PURE__ */ me({
  __name: "FocusProxy",
  emits: ["focusFromOutsideViewport"],
  setup(e, { emit: t }) {
    const n = t, o = xl();
    return (l, r) => (w(), K(v(Ei), {
      tabindex: "0",
      style: { position: "fixed" },
      onFocus: r[0] || (r[0] = (a) => {
        var c;
        const i = a.relatedTarget;
        !((c = v(o).viewport.value) != null && c.contains(i)) && n("focusFromOutsideViewport");
      })
    }, {
      default: T(() => [ae(l.$slots, "default")]),
      _: 3
    }));
  }
}), eu = l0, r0 = /* @__PURE__ */ me({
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
    const t = e, n = bn(), { hotkey: o, label: l } = on(t), { forwardRef: r, currentElement: a } = $e(), { CollectionSlot: i, getItems: s } = Do(), c = xl(), u = P(() => c.toastCount.value > 0), d = F(), p = F(), f = F(!1);
    let m = !1;
    const h = /Key/g, y = /Digit/g, b = P(() => o.value.join("+").replace(h, "").replace(y, "")), _ = F();
    let g = null;
    const C = ct();
    let R;
    function q(D) {
      g = D, r(D);
    }
    const V = [
      "altKey",
      "ctrlKey",
      "metaKey",
      "shiftKey"
    ];
    function N(D, A) {
      return V.includes(A) ? D[A] : D.code === A || D.key === A;
    }
    no("keydown", (D) => {
      var E;
      o.value.length !== 0 && o.value.every((I) => N(D, I)) && ((E = C.value) == null || E.focus());
    }), We(() => {
      c.onViewportChange(a.value), C.value = a.value, R = new MutationObserver(() => {
        const D = xi(g);
        D instanceof HTMLElement ? C.value = D : C.value && (c.focused.value = !1, S.value = !0, U() || Q(C.value));
      }), R.observe(Lt(_), { childList: !0 });
    }), $t(() => R == null ? void 0 : R.disconnect());
    const S = F(!1);
    fe(C, (D) => {
      const A = c.viewport.value;
      if (!(!D || D === A)) {
        if (!A) {
          c.onViewportChange(D);
          return;
        }
        U() || Q(A), c.focused.value = D.contains(Ye()), S.value = !0, c.onViewportChange(D);
      }
    }, { flush: "post" }), fe([S, c.closingCount], ([D, A]) => {
      D && A === 0 && (c.hovering.value = !1, S.value = !1);
    }), fe(u, (D) => {
      D || (c.hovering.value = !1, c.focused.value = !1, S.value = !1);
    });
    function M(D) {
      c.isClosePausedRef.value || (D == null || D.dispatchEvent(new CustomEvent(Wa)), c.isClosePausedRef.value = !0);
    }
    function Q(D) {
      c.isClosePausedRef.value && (D == null || D.dispatchEvent(new CustomEvent(Ga)), c.isClosePausedRef.value = !1);
    }
    function U() {
      return !c.disableWindowBlurPause.value && !document.hasFocus();
    }
    no("focus", () => {
      f.value = !1;
      const D = C.value;
      u.value && D && (c.focused.value = D.contains(Ye())), re() || Q(D);
    });
    function re() {
      const { focused: D, hovering: A, disableHoverPause: E, disableWindowBlurPause: I } = c;
      return D.value || m || !E.value && A.value && !S.value || !I.value && f.value;
    }
    fe([c.disableHoverPause, c.disableWindowBlurPause], () => {
      u.value && (re() ? M(C.value) : Q(C.value));
    }), Vt((D) => {
      const A = C.value;
      if (u.value && A) {
        const E = () => M(A), I = () => {
          c.disableHoverPause.value || M(A);
        }, J = () => {
          f.value = !0, c.disableWindowBlurPause.value || M(A);
        }, H = () => Q(A), ge = () => {
          c.disableHoverPause.value && (m = !0, M(A));
        }, ye = () => {
          m && (m = !1, re() || H());
        }, Ne = (pe) => {
          const Ie = !A.contains(pe.relatedTarget), st = c.disableWindowBlurPause.value && A.contains(Ye());
          Ie && !st && (c.focused.value = !1, re() || H());
        }, Me = () => {
          S.value = !0;
          const pe = A.contains(Ye()), Ie = !c.disableWindowBlurPause.value && f.value;
          !pe && !m && !Ie && H();
        }, Pe = () => {
          S.value = !1, c.hovering.value = !0;
        }, He = () => {
          c.focused.value = !0;
        }, Se = (pe) => {
          var qe, x, k;
          const Ie = pe.altKey || pe.ctrlKey || pe.metaKey;
          if (pe.key === "Tab" && !Ie) {
            const L = Ye(), Z = pe.shiftKey;
            if (pe.target === A && Z) {
              (qe = d.value) == null || qe.focus();
              return;
            }
            const ce = oe({ tabbingDirection: Z ? "backwards" : "forwards" });
            Yl(od(ce, L)) ? pe.preventDefault() : Z ? (x = d.value) == null || x.focus() : (k = p.value) == null || k.focus();
          }
        };
        A.addEventListener("focusin", E), A.addEventListener("focusin", He), A.addEventListener("focusout", Ne), A.addEventListener("pointermove", I), A.addEventListener("pointermove", Pe), A.addEventListener("pointerleave", Me), A.addEventListener("keydown", Se), A.addEventListener("pointerdown", ge), window.addEventListener("pointerup", ye), window.addEventListener("pointercancel", ye), window.addEventListener("blur", J), D(() => {
          A.removeEventListener("focusin", E), A.removeEventListener("focusin", He), A.removeEventListener("focusout", Ne), A.removeEventListener("pointermove", I), A.removeEventListener("pointermove", Pe), A.removeEventListener("pointerleave", Me), A.removeEventListener("keydown", Se), A.removeEventListener("pointerdown", ge), window.removeEventListener("pointerup", ye), window.removeEventListener("pointercancel", ye), window.removeEventListener("blur", J), m = !1, U() || Q(A);
        });
      }
    });
    function oe({ tabbingDirection: D }) {
      const E = s().map((I) => I.ref).map((I) => {
        const J = [I, ...fr(I)];
        return D === "forwards" ? J : J.reverse();
      });
      return (D === "forwards" ? E.reverse() : E).flat();
    }
    return (D, A) => (w(), K(v(lh), {
      ref_key: "branchRef",
      ref: _,
      role: "region",
      "aria-label": v(l) === void 0 ? v(n)("toastViewportLabel", { hotkey: b.value }) : typeof v(l) == "string" ? v(l).replace("{hotkey}", b.value) : v(l)(b.value),
      tabindex: "-1",
      style: Kt({ pointerEvents: u.value ? void 0 : "none" })
    }, {
      default: T(() => [
        u.value ? (w(), K(eu, {
          key: 0,
          ref: (E) => {
            E && (d.value = v(Lt)(E));
          },
          onFocusFromOutsideViewport: A[0] || (A[0] = () => {
            const E = oe({ tabbingDirection: "forwards" });
            v(Yl)(E);
          })
        }, null, 512)) : te("v-if", !0),
        j(v(i), null, {
          default: T(() => [j(v(Te), ke({
            ref: q,
            tabindex: "-1",
            as: e.as,
            "as-child": e.asChild,
            "data-expanded": v(c).expanded.value ? "" : void 0,
            style: { "--reka-toast-frontmost-height": v(c).frontmostHeight.value ? `${v(c).frontmostHeight.value}px` : void 0 }
          }, D.$attrs), {
            default: T(() => [ae(D.$slots, "default")]),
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
          ref: (E) => {
            E && (p.value = v(Lt)(E));
          },
          onFocusFromOutsideViewport: A[1] || (A[1] = () => {
            const E = oe({ tabbingDirection: "backwards" });
            v(Yl)(E);
          })
        }, null, 512)) : te("v-if", !0)
      ]),
      _: 3
    }, 8, ["aria-label", "style"]));
  }
}), a0 = r0;
const tu = Object.freeze({ tone: "success", duration: 0 }), i0 = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: tu.tone }, duration: { type: Number, default: tu.duration } },
  emits: ["dismiss"],
  setup(e) {
    return (t, n) => (w(), $(ve, null, [
      j(v(o0), {
        duration: e.duration || 1 / 0,
        class: "lab-toast",
        "data-tone": e.tone,
        "onUpdate:open": n[0] || (n[0] = (o) => !o && t.$emit("dismiss"))
      }, {
        default: T(() => [
          j(v(t0), null, {
            default: T(() => [
              xe(ne(e.message), 1)
            ]),
            _: 1
          }),
          j(v(Qb), { "aria-label": "بستن" }, {
            default: T(() => [...n[1] || (n[1] = [
              xe("×", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["duration", "data-tone"]),
      j(v(a0), { class: "lab-toasts" })
    ], 64));
  }
}, va = { fa: { requestError: "درخواست انجام نشد. دوباره تلاش کنید.", logout: "خروج انجام نشد. دوباره تلاش کنید.", login: "ایمیل یا رمز عبور درست نیست.", signup: "ایجاد حساب کاربری ممکن نشد. اطلاعات فرم را بررسی کنید.", rate: "کمی صبر کنید و دوباره تلاش کنید.", connection: "ارتباط با سرور برقرار نشد. دوباره تلاش کنید." } }, nu = document.documentElement.lang, Ya = va[nu] ?? va[nu.split("-")[0]] ?? va.fa, Dd = Symbol("panel-feedback");
function Ld() {
  return dn(Dd);
}
class vo extends Error {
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
async function Wo(e) {
  if (!e.ok)
    throw new vo(await Vd(e) || Ya.requestError);
}
const s0 = {
  class: "panel-feedback",
  dir: "rtl"
}, u0 = {
  __name: "PanelFeedback",
  setup(e) {
    const t = F([]);
    let n = 0;
    return wl(Dd, (o) => {
      !o || t.value.some((l) => l.message === o) || t.value.push({ message: o, id: ++n });
    }), (o, l) => (w(), K(v(Nb), { label: "پیام" }, {
      default: T(() => [
        ae(o.$slots, "default"),
        (w(), K(si, { to: "body" }, [
          B("div", s0, [
            t.value.length ? (w(), K(i0, {
              key: t.value[0].id,
              message: t.value[0].message,
              tone: "danger",
              duration: 5500,
              onDismiss: l[0] || (l[0] = (r) => t.value.shift())
            }, null, 8, ["message"])) : te("", !0)
          ])
        ]))
      ]),
      _: 3
    }));
  }
}, ma = { fa: { loadError: "دریافت فهرست کاربران ممکن نشد. دوباره تلاش کنید.", pending: "در انتظار تأیید", active: "فعال", disabled: "غیرفعال", profileError: "خواندن نمایه ممکن نشد.", decodeError: "تصویر قابل خواندن نیست.", removeError: "حذف تصویر انجام نشد.", longName: "نام کامل با فاصله حداکثر ۹۰ نویسه و ۱۵۰ بایت است.", roleError: "دریافت نقش‌های قابل واگذاری ممکن نشد. دوباره تلاش کنید.", nameError: "نام معتبر وارد کنید.", phoneError: "شماره همراه ۱۱ رقمی با ۰۹ شروع می‌شود.", emailError: "ایمیل معتبر وارد کنید.", passwordError: "رمز باید حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت باشد.", confirmationError: "رمز و تکرار آن یکسان نیستند.", saveError: "ذخیره انجام نشد. دوباره تلاش کنید." } }, ou = document.documentElement.lang, mt = ma[ou] ?? ma[ou.split("-")[0]] ?? ma.fa, Yn = {
  create: { label: "ایجاد", tone: "success", icon: "plus" },
  save: { label: "ثبت", tone: "success", icon: "check" },
  approve: { label: "تأیید", tone: "success", icon: "check" },
  view: { label: "مشاهده", tone: "info", icon: "eye" },
  edit: { label: "ویرایش", tone: "warning", icon: "pencil" },
  reject: { label: "رد", tone: "danger", icon: "x" },
  delete: { label: "حذف", tone: "danger", icon: "trash" },
  favorite: { label: "نشان‌کردن", tone: "accent", icon: "star" },
  cancel: { label: "انصراف", tone: "neutral", icon: "x" }
}, c0 = ["width", "height"], d0 = ["innerHTML"], f0 = ["href"], je = {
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
}, p0 = { class: "lab-choice" }, v0 = { key: 0 }, Mi = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ At({ kind: String, mixed: Boolean }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Bt(e, "modelValue");
    return (n, o) => (w(), $("label", p0, [
      e.kind === "switch" ? (w(), K(v(Tb), ke({
        key: 0,
        modelValue: t.value,
        "onUpdate:modelValue": o[0] || (o[0] = (l) => t.value = l)
      }, n.$attrs), {
        default: T(() => [
          j(v(Ib))
        ]),
        _: 1
      }, 16, ["modelValue"])) : (w(), K(v(Rd), ke({ key: 1 }, n.$attrs, {
        "model-value": e.mixed ? "indeterminate" : t.value,
        "onUpdate:modelValue": o[1] || (o[1] = (l) => t.value = l)
      }), {
        default: T(() => [
          j(v(Fd), null, {
            default: T(() => [
              e.mixed ? (w(), $("span", v0, "−")) : (w(), K(je, {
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
      ae(n.$slots, "default")
    ]));
  }
}), ha = Object.freeze({
  maxMB: 8,
  maxFiles: 5,
  automatic: !1
}), ga = Object.freeze({
  tone: "primary",
  variant: "solid",
  size: "md",
  state: "normal"
}), m0 = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], h0 = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Qe = {
  __name: "Button",
  props: {
    type: { default: "button" },
    tone: { default: ga.tone },
    variant: { default: ga.variant },
    size: { default: ga.size },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, n) => (w(), $("button", {
      type: e.type,
      class: ot(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (w(), $("span", h0)) : ae(t.$slots, "icon", { key: 1 }),
      ae(t.$slots, "default")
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
      ae(t.$slots, "icon", {}, () => [
        (w(), $("svg", y0, [
          n[1] || (n[1] = Tp('<ellipse cx="49" cy="67" rx="38" ry="4" fill="var(--soft)"></ellipse><g stroke="var(--primary-text)"><path d="M22 20q0-5 5-5h13l6 7h27q5 0 5 5v30H22Z" fill="var(--primary-soft)"></path><rect x="30" y="12" width="37" height="41" rx="4" fill="var(--bg)" transform="rotate(-7 49 32)"></rect><path d="m38 23 19-2m-18 9 12-1" opacity=".6"></path><path d="M16 36q-1-4 4-4h52q4 0 5 4l4 24H25q-4 0-5-4Z" fill="var(--primary-soft)"></path></g><path d="M12 16h8m-4-4v8m62-8 3-4m3 11 5-1" stroke="var(--accent)"></path>', 3)),
          B("g", {
            stroke: e.error ? "var(--danger-text)" : "var(--primary-text)",
            "stroke-width": "3"
          }, [
            n[0] || (n[0] = B("circle", {
              cx: "69",
              cy: "46",
              r: "13",
              fill: "var(--bg)"
            }, null, -1)),
            e.error ? (w(), $("path", w0)) : (w(), $("path", C0))
          ], 8, b0)
        ]))
      ]),
      B("strong", null, ne(e.title), 1),
      ae(t.$slots, "default")
    ], 8, g0));
  }
}, _0 = ["multiple", "accept"], x0 = { key: 0 }, S0 = { key: 1 }, E0 = {
  key: 0,
  role: "alert"
}, k0 = ["data-state"], O0 = ["src", "onError"], A0 = { class: "between" }, P0 = { role: "status" }, T0 = { dir: "ltr" }, $0 = {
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
    automatic: { type: Boolean, default: ha.automatic },
    maxFiles: { type: Number, default: ha.maxFiles },
    extensions: String,
    destination: String,
    maxMB: { type: Number, default: ha.maxMB }
  },
  emits: ["complete"],
  setup(e, { emit: t }) {
    const n = e, o = t, l = F([]), r = F(), a = F(!1), i = F(!1), s = F([]);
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
      if (a.value = !1, s.value = [], n.single && b.length > 1) {
        s.value = ["یک فایل انتخاب کنید"], r.value.value = "";
        return;
      }
      for (const _ of b) {
        const g = _.name.lastIndexOf("."), R = (n.extensions ? g > 0 && n.extensions.split(",").includes(_.name.slice(g).toLowerCase()) : d.includes(_.type)) ? _.size ? _.size > n.maxMB * 1048576 ? "بیش از " + n.maxMB.toLocaleString("fa") + " مگابایت" : l.value.some(
          (q) => q.file.name === _.name && q.file.size === _.size && q.file.lastModified === _.lastModified
        ) ? "فایل تکراری است" : !n.automatic && l.value.length >= n.maxFiles ? "حداکثر " + n.maxFiles.toLocaleString("fa") + " فایل" : "" : "فایل خالی است" : "نوع فایل مجاز نیست";
        if (R) {
          s.value.push(_.name + " · " + R);
          continue;
        }
        if (n.single) for (const q of l.value) m(q);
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
          if (i.value && b.percent >= 30) {
            b.state = "failed", i.value = !1;
            continue;
          }
          b.percent = Math.min(b.percent + 5, 100), b.percent === 100 && (b.state = "done", o("complete", b.file, b.destination));
        }
    }, 180);
    return Pt(() => {
      clearInterval(y), l.value.forEach((b) => {
        var _;
        (_ = b.controller) == null || _.abort(), b.url && URL.revokeObjectURL(b.url);
      });
    }), (b, _) => (w(), $("div", {
      class: ot(["upload-demo", { single: e.single }])
    }, [
      B("input", {
        type: "file",
        multiple: !e.single,
        hidden: "",
        ref_key: "input",
        ref: r,
        accept: e.extensions || d.join(","),
        onChange: _[0] || (_[0] = (g) => p(g.target.files))
      }, null, 40, _0),
      B("button", {
        type: "button",
        class: ot(["upload-zone", { over: a.value }]),
        onClick: _[1] || (_[1] = (g) => r.value.click()),
        onDragover: _[2] || (_[2] = Xe((g) => a.value = !0, ["prevent"])),
        onDragleave: _[3] || (_[3] = (g) => a.value = !1),
        onDrop: _[4] || (_[4] = Xe((g) => p(g.dataTransfer.files), ["prevent"]))
      }, [
        j(Bd, { title: "انتخاب فایل یا رها کردن اینجا" }),
        e.extensions ? (w(), $("small", x0, "هر فایل تا " + ne(e.maxMB.toLocaleString("fa")) + " مگابایت", 1)) : (w(), $("small", S0, "تا " + ne(e.maxFiles.toLocaleString("fa")) + " فایل JPG، PNG، WebP یا PDF · هر فایل تا " + ne(e.maxMB.toLocaleString("fa")) + " مگابایت", 1))
      ], 34),
      s.value.length ? (w(), $("div", E0, [
        (w(!0), $(ve, null, Be(s.value, (g, C) => (w(), $("p", { key: C }, [
          B("bdi", null, ne(g), 1)
        ]))), 128))
      ])) : te("", !0),
      (w(!0), $(ve, null, Be(l.value, (g) => (w(), $("article", {
        key: g.id,
        "data-state": g.state
      }, [
        g.url ? (w(), $("img", {
          key: 0,
          src: g.url,
          alt: "",
          onError: (C) => f(g)
        }, null, 40, O0)) : (w(), K(je, {
          key: 1,
          name: "clipboard-list",
          size: 24
        })),
        B("div", null, [
          B("bdi", null, ne(g.file.name), 1),
          j(v(Sb), {
            "model-value": g.percent,
            "aria-label": g.file.name
          }, {
            default: T(() => [
              j(v(kb), {
                style: Kt({ width: g.percent + "%" })
              }, null, 8, ["style"])
            ]),
            _: 2
          }, 1032, ["model-value", "aria-label"]),
          B("div", A0, [
            B("small", P0, ne(u[g.state]) + " · " + ne(g.percent.toLocaleString("fa")) + "٪", 1),
            B("small", T0, ne(g.file.size >= 1048576 ? (g.file.size / 1048576).toFixed(1) + "M" : Math.ceil(g.file.size / 1024) + "k"), 1)
          ])
        ]),
        e.automatic ? te("", !0) : (w(), $("div", $0, [
          g.state === "sending" ? (w(), K(Qe, {
            key: 0,
            tone: "warning",
            size: "sm",
            variant: "soft",
            onClick: (C) => {
              var R;
              (R = g.controller) == null || R.abort(), g.state = "paused";
            }
          }, {
            default: T(() => [..._[6] || (_[6] = [
              xe("توقف", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : g.state !== "done" ? (w(), K(Qe, {
            key: 1,
            size: "sm",
            onClick: (C) => h(g)
          }, {
            default: T(() => [
              xe(ne({ failed: "تلاش مجدد", paused: "ادامه", cancelled: "شروع دوباره" }[g.state] || "بارگذاری"), 1)
            ]),
            _: 2
          }, 1032, ["onClick"])) : te("", !0),
          ["paused", "sending"].includes(g.state) ? (w(), K(Qe, {
            key: 2,
            size: "sm",
            variant: "soft",
            tone: "danger",
            onClick: (C) => {
              var R;
              (R = g.controller) == null || R.abort(), g.state = "cancelled", g.percent = 0;
            }
          }, {
            default: T(() => [..._[7] || (_[7] = [
              xe("لغو", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : (w(), K(Qe, {
            key: 3,
            size: "sm",
            variant: "solid",
            tone: "danger",
            "icon-label": "حذف " + g.file.name,
            onClick: (C) => m(g)
          }, {
            icon: T(() => [
              j(je, { name: "trash" })
            ]),
            _: 1
          }, 8, ["icon-label", "onClick"]))
        ]))
      ], 8, k0))), 128)),
      e.preview && !e.automatic ? (w(), K(Mi, {
        key: 1,
        kind: "switch",
        modelValue: i.value,
        "onUpdate:modelValue": _[5] || (_[5] = (g) => i.value = g)
      }, {
        default: T(() => [..._[8] || (_[8] = [
          xe("شبیه‌سازی یک بار قطع ارتباط", -1)
        ])]),
        _: 1
      }, 8, ["modelValue"])) : te("", !0),
      e.automatic && l.value.some((g) => g.state === "sending") ? (w(), $("small", I0, "با بستن پنجره، بارگذاری‌های ناتمام لغو می‌شوند.")) : te("", !0),
      e.preview && !e.automatic ? (w(), $("small", R0, "این نمونه محلی است. فایلی ارسال یا ذخیره نمی‌شود.")) : te("", !0)
    ], 2));
  }
}, Go = Object.freeze({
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
}, Di = {
  __name: "ComboBox",
  props: /* @__PURE__ */ At({
    showLabel: Boolean,
    label: String,
    options: Array,
    searchable: { type: Boolean, default: Go.searchable },
    multiple: { type: Boolean, default: Go.multiple },
    grouped: { type: Boolean, default: Go.grouped },
    clearable: { type: Boolean, default: Go.clearable },
    disabled: Boolean,
    required: Boolean,
    loading: Boolean,
    max: Number,
    navigation: Boolean,
    placeholder: { default: Go.placeholder }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ At(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, o = F(), l = F(document.documentElement.dir || "rtl"), r = F(!1), a = F(!1);
    We(() => {
      var b, _, g, C;
      l.value = getComputedStyle(o.value.$el.closest(".lab-combo").parentElement).direction, r.value = !!((_ = (b = o.value) == null ? void 0 : b.$el) != null && _.closest(".page-size")), a.value = !!((C = (g = o.value) == null ? void 0 : g.$el) != null && C.closest("dialog"));
    });
    const i = Bt(e, "modelValue"), s = t, c = F(""), u = P(
      () => n.options.map(
        (b) => typeof b == "string" ? { label: b, value: b } : b
      )
    ), d = P(
      () => n.multiple ? i.value ?? [] : [i.value]
    ), p = P(() => {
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
      n.navigation ? s("navigate", b) : i.value = b, c.value = "";
    }
    function h(b) {
      c.value = b, s("search", b);
    }
    function y() {
      n.multiple && !c.value && m(d.value.slice(0, -1));
    }
    return (b, _) => (w(), $(ve, null, [
      e.showLabel ? (w(), $("span", q0, ne(e.label), 1)) : te("", !0),
      j(v(yy), {
        class: "lab-combo",
        dir: l.value,
        multiple: e.multiple,
        "model-value": i.value,
        disabled: e.disabled,
        "open-on-click": "",
        "ignore-filter": "",
        "onUpdate:modelValue": m,
        "onUpdate:open": _[2] || (_[2] = (g) => !g && h(""))
      }, {
        default: T(() => [
          j(v(wy), {
            ref_key: "anchor",
            ref: o,
            class: "lab-anchor"
          }, {
            default: T(() => [
              e.multiple ? (w(!0), $(ve, { key: 0 }, Be(d.value, (g) => (w(), $("button", {
                key: g,
                class: "lab-token",
                type: "button",
                disabled: e.disabled,
                onClick: Xe((C) => m(d.value.filter((R) => R !== g)), ["stop"])
              }, ne(f(g)) + " × ", 9, M0))), 128)) : te("", !0),
              j(v(Ty), {
                "aria-label": e.label,
                "aria-required": e.required,
                readonly: !e.searchable,
                "display-value": e.multiple ? () => "" : f,
                placeholder: e.multiple && d.value.length ? "" : e.placeholder,
                onInput: _[0] || (_[0] = (g) => h(g.target.value)),
                onKeydown: bt(y, ["backspace"])
              }, null, 8, ["aria-label", "aria-required", "readonly", "display-value", "placeholder"]),
              e.clearable && d.value.some((g) => g != null) ? (w(), $("button", {
                key: 1,
                type: "button",
                "aria-label": "پاک کردن انتخاب",
                disabled: e.disabled,
                onClick: _[1] || (_[1] = Xe((g) => m(e.multiple ? [] : null), ["stop"]))
              }, " × ", 8, D0)) : te("", !0),
              j(v(By), { "aria-label": "گزینه‌ها" }, {
                default: T(() => [
                  j(je, {
                    name: "chevron-down",
                    size: 16
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 512),
          j(v(Ly), { disabled: a.value }, {
            default: T(() => [
              j(v(Ey), {
                class: ot(["lab-popup lab-options", { "lab-page-options": r.value }]),
                dir: l.value,
                position: "popper",
                "side-offset": 5,
                "collision-padding": 10
              }, {
                default: T(() => [
                  j(v(Uy), null, {
                    default: T(() => [
                      e.loading ? (w(), $("p", L0, "در حال بارگذاری…")) : p.value.length ? (w(!0), $(ve, { key: 2 }, Be(p.value, ([g, C]) => (w(), K(v(Ay), { key: g }, {
                        default: T(() => [
                          g ? (w(), K(v(My), { key: 0 }, {
                            default: T(() => [
                              xe(ne(g), 1)
                            ]),
                            _: 2
                          }, 1024)) : te("", !0),
                          (w(!0), $(ve, null, Be(C, (R) => (w(), K(v(Iy), {
                            key: R.value,
                            value: R.value,
                            disabled: R.disabled || !!(e.multiple && e.max && d.value.length >= e.max && !d.value.includes(R.value))
                          }, {
                            default: T(() => [
                              e.multiple ? (w(), $("span", B0, [
                                j(v(Rd), {
                                  as: "span",
                                  tabindex: "-1",
                                  "model-value": d.value.includes(R.value)
                                }, {
                                  default: T(() => [
                                    j(v(Fd), null, {
                                      default: T(() => [
                                        j(je, {
                                          name: "check",
                                          size: 14
                                        })
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["model-value"])
                              ])) : te("", !0),
                              xe(" " + ne(R.label), 1),
                              !r.value && !e.multiple ? (w(), K(v(Fy), { key: 1 }, {
                                default: T(() => [
                                  j(je, {
                                    name: "check",
                                    size: 14
                                  })
                                ]),
                                _: 1
                              })) : te("", !0)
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
}, _o = {
  __name: "SelectBox",
  setup(e) {
    const t = F(), n = ct([]), o = F(), l = F(""), r = F(!1), a = F(!1);
    let i = "";
    function s() {
      var m, h, y;
      const u = (m = t.value) == null ? void 0 : m.querySelector("select");
      if (!u) return;
      const d = Array.from(u.options, (b, _) => ({ label: b.label, value: _, disabled: b.disabled })), p = JSON.stringify(d);
      p !== i && (n.value = d, i = p), o.value = u.selectedIndex < 0 ? null : u.selectedIndex, r.value = u.disabled, a.value = u.required && !u.value;
      const f = u.closest("label");
      l.value = u.getAttribute("aria-label") || ((y = (h = f == null ? void 0 : f.firstChild) == null ? void 0 : h.textContent) == null ? void 0 : y.trim()) || u.name || "انتخاب";
    }
    function c(u) {
      const d = t.value.querySelector("select");
      d.selectedIndex = u, d.dispatchEvent(new Event("change", { bubbles: !0 })), ze(s);
    }
    return We(s), Fn(s), (u, d) => (w(), $("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      B("span", {
        hidden: "",
        onChange: s,
        onInvalidCapture: d[0] || (d[0] = Xe((p) => {
          var f;
          return (f = t.value.querySelector("input")) == null ? void 0 : f.focus();
        }, ["prevent"]))
      }, [
        ae(u.$slots, "default")
      ], 32),
      j(Di, {
        label: l.value,
        options: n.value,
        disabled: r.value,
        required: a.value,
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
  props: /* @__PURE__ */ At({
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
      j(v(Wy), { for: v(n) }, {
        default: T(() => [
          xe(ne(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (w(), K(_o, { key: 0 }, {
        default: T(() => [
          Et(B("select", ke(o.$attrs, {
            "aria-required": !!o.$attrs.required || o.$attrs.required === "",
            id: v(n),
            "onUpdate:modelValue": l[0] || (l[0] = (r) => t.value = r),
            "aria-describedby": v(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (w(!0), $(ve, null, Be(e.options, (r) => (w(), $("option", {
              key: r,
              value: r
            }, ne(r), 9, U0))), 128))
          ], 16, j0), [
            [rl, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? Et((w(), $("textarea", ke({ key: 1 }, o.$attrs, {
        "aria-required": !!o.$attrs.required || o.$attrs.required === "",
        id: v(n),
        "onUpdate:modelValue": l[1] || (l[1] = (r) => t.value = r),
        "aria-describedby": v(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, H0)), [
        [vl, t.value]
      ]) : Et((w(), $("input", ke({ key: 2 }, o.$attrs, {
        "aria-required": !!o.$attrs.required || o.$attrs.required === "",
        id: v(n),
        "onUpdate:modelValue": l[2] || (l[2] = (r) => t.value = r),
        "aria-describedby": v(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, K0)), [
        [yv, t.value]
      ]),
      ae(o.$slots, "action", { id: v(n) }),
      Et(B("small", {
        id: v(n) + "-hint",
        class: ot({ "ck-error": e.error }),
        role: e.error ? "alert" : e.help ? "status" : void 0
      }, [
        !e.error && e.help ? ae(o.$slots, "hintIcon", { key: 0 }) : te("", !0),
        xe(ne(e.error || e.help), 1),
        e.counter && !e.error && o.$attrs.maxlength ? (w(), $("span", W0, ne(String(t.value ?? "").length) + " از " + ne(o.$attrs.maxlength) + " نویسه", 1)) : te("", !0)
      ], 10, z0), [
        [qt, e.error || e.help || e.counter]
      ])
    ]));
  }
}), lu = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ At({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Bt(e, "modelValue"), n = F(!1);
    return fe(t, (o) => {
      o || (n.value = !1);
    }), (o, l) => (w(), K(Ut, ke({
      modelValue: t.value,
      "onUpdate:modelValue": l[1] || (l[1] = (r) => t.value = r)
    }, o.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: T(({ id: r }) => [
        j(Qe, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": r,
          "aria-pressed": n.value,
          onClick: l[0] || (l[0] = (a) => n.value = !n.value)
        }, {
          default: T(() => [
            j(je, {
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
  props: /* @__PURE__ */ At({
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
    return (r, a) => (w(), K(v(Hm), {
      open: t.value,
      "onUpdate:open": a[0] || (a[0] = (i) => t.value = i)
    }, {
      default: T(() => [
        j(v(Sh), null, {
          default: T(() => [
            j(v(Ch), { class: "lab-mask" }),
            j(v(gh), {
              class: ot(["lab-dialog", { "lab-drawer": e.drawer }]),
              "aria-describedby": void 0,
              onOpenAutoFocus: o,
              onCloseAutoFocus: l
            }, {
              default: T(() => [
                e.header && (e.title || e.close) ? (w(), $("div", G0, [
                  e.title ? (w(), K(v(Bs), { key: 0 }, {
                    default: T(() => [
                      xe(ne(e.title), 1)
                    ]),
                    _: 1
                  })) : te("", !0),
                  e.close ? (w(), K(v(zm), {
                    key: 1,
                    "aria-label": "بستن"
                  }, {
                    default: T(() => [...a[1] || (a[1] = [
                      xe("×", -1)
                    ])]),
                    _: 1
                  })) : te("", !0)
                ])) : te("", !0),
                !e.header || !e.title ? (w(), K(v(Bs), {
                  key: 1,
                  class: "dialog-hidden"
                }, {
                  default: T(() => [
                    xe(ne(e.label), 1)
                  ]),
                  _: 1
                })) : te("", !0),
                B("div", Y0, [
                  ae(r.$slots, "default")
                ]),
                e.footer && r.$slots.footer ? (w(), $("div", J0, [
                  ae(r.$slots, "footer")
                ])) : te("", !0)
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
    const t = e, n = F(!1);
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
      }, null, 40, Q0)) : (w(), K(je, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function ew(e, t, { search: n = "", filters: o = {}, sort: l = [], locale: r = "fa" }) {
  const a = Zn(n), i = t.filter((d) => d.searchable !== !1), s = [];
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
  const c = a || s.length ? e.filter(
    (d) => s.every((p) => p(d)) && (!a || i.some((p) => Zn(d[p.key]).includes(a)))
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
  const n = e.map((r) => r.key), o = (r) => Array.isArray(r) ? [...new Set(r.filter((a) => n.includes(a)))] : [], l = o(t == null ? void 0 : t.hidden);
  return {
    order: [.../* @__PURE__ */ new Set([...o(t == null ? void 0 : t.order), ...n])],
    hidden: l.length === n.length ? [] : l,
    pin: n.includes(t == null ? void 0 : t.pin) ? t.pin : null,
    widths: Object.fromEntries(
      e.map((r) => {
        var a;
        return [
          r.key,
          Math.min(
            600,
            Math.max(100, Number((a = t == null ? void 0 : t.widths) == null ? void 0 : a[r.key]) || r.width || 150)
          )
        ];
      })
    ),
    density: ["compact", "normal", "comfortable"].includes(t == null ? void 0 : t.density) ? t.density : "normal"
  };
}
const al = ({ tone: e = "neutral", removeLabel: t }, { slots: n, emit: o }) => {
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
al.props = ["tone", "removeLabel"];
al.emits = ["remove"];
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
const Ja = ({ skeleton: e, label: t = "در حال بارگذاری" }) => pt("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  pt("span", { class: e ? "ck-hidden" : "ck-spin" }),
  pt("span", { class: e ? "ck-hidden" : "" }, t)
]);
Ja.props = { skeleton: Boolean, label: String };
const Nd = ({ items: e, label: t = "مسیر صفحه" }) => pt(
  "nav",
  { "aria-label": t, class: "ck-path" },
  e.map(
    ({ text: n, href: o, onClick: l }, r) => r === e.length - 1 ? pt("span", { "aria-current": "page" }, n) : pt("a", { href: o, onClick: l }, n)
  )
);
Nd.props = ["items", "label"];
const ya = Object.freeze({
  edges: !0,
  locale: "fa",
  siblings: 1
}), lw = {
  __name: "Pagination",
  props: /* @__PURE__ */ At({
    total: Number,
    edges: { type: Boolean, default: ya.edges },
    siblings: { type: Number, default: ya.siblings },
    label: { default: "صفحه‌بندی" },
    locale: { default: ya.locale }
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
      default: T(() => [
        j(v(fb), { class: "ck-pages lab-pages" }, {
          default: T(({ items: l }) => [
            e.edges ? (w(), K(v(ab), {
              key: 0,
              "aria-label": "اول"
            }, {
              default: T(() => [...o[1] || (o[1] = [
                B("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  B("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
                ], -1)
              ])]),
              _: 1
            })) : te("", !0),
            j(v(yb), { "aria-label": "قبلی" }, {
              default: T(() => [
                j(je, { name: "chevron-left" })
              ]),
              _: 1
            }),
            (w(!0), $(ve, null, Be(l, (r, a) => (w(), $(ve, { key: a }, [
              r.type === "page" ? (w(), K(v(vb), {
                key: 0,
                value: r.value,
                "aria-label": "صفحهٔ " + r.value.toLocaleString(e.locale)
              }, {
                default: T(() => [
                  xe(ne(r.value.toLocaleString(e.locale)), 1)
                ]),
                _: 2
              }, 1032, ["value", "aria-label"])) : (w(), K(v(tb), {
                key: 1,
                index: a
              }, {
                default: T(() => [...o[2] || (o[2] = [
                  xe("…", -1)
                ])]),
                _: 1
              }, 8, ["index"]))
            ], 64))), 128)),
            j(v(hb), { "aria-label": "بعدی" }, {
              default: T(() => [
                j(je, { name: "chevron-left" })
              ]),
              _: 1
            }),
            e.edges ? (w(), K(v(sb), {
              key: 1,
              "aria-label": "آخر"
            }, {
              default: T(() => [...o[3] || (o[3] = [
                B("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  B("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
                ], -1)
              ])]),
              _: 1
            })) : te("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["page", "total", "aria-label", "sibling-count"]));
  }
}, rw = ["aria-label", "placeholder", "onKeydown"], aw = ["aria-label"], iw = {
  __name: "SearchBox",
  props: /* @__PURE__ */ At({
    label: { default: "جست‌وجو" },
    clearLabel: String,
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = Bt(e, "modelValue"), o = F(n.value), l = F();
    let r;
    fe(n, (c) => {
      clearTimeout(r), o.value = c;
    });
    function a() {
      clearTimeout(r), n.value = o.value;
    }
    function i() {
      o.value = "", a();
    }
    function s() {
      clearTimeout(r), r = setTimeout(a, t.delay);
    }
    return Pt(() => clearTimeout(r)), (c, u) => (w(), $("div", {
      class: "ck-search",
      onClick: u[2] || (u[2] = (d) => l.value.focus())
    }, [
      ae(c.$slots, "default"),
      Et(B("input", {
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
          bt(Xe(a, ["prevent"]), ["enter"]),
          bt(Xe(i, ["prevent"]), ["esc"])
        ]
      }, null, 40, rw), [
        [vl, o.value]
      ]),
      e.clearLabel && o.value ? (w(), $("button", {
        key: 0,
        type: "button",
        class: "clear-query",
        "aria-label": e.clearLabel,
        onClick: u[1] || (u[1] = (d) => {
          i(), l.value.focus();
        })
      }, [...u[3] || (u[3] = [
        B("svg", {
          "aria-hidden": "true",
          width: "16",
          height: "16",
          viewBox: "0 0 16 16"
        }, [
          B("path", {
            d: "M4 4l8 8m0-8-8 8",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round"
          })
        ], -1)
      ])], 8, aw)) : te("", !0)
    ]));
  }
}, sw = Object.freeze({ calendar: "persian" }), In = 864e5, uw = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), cw = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), ho = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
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
const Xa = (e) => new Date(e * In).toISOString().slice(0, 10), Vl = (e) => Date.parse(e + "T00:00:00Z") / In;
function ba() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / In;
}
function dw(e) {
  const { year: t, month: n, date: o } = zr(e);
  return ho(
    [t, String(n).padStart(2, "0"), String(o).padStart(2, "0")].join(
      "/"
    )
  );
}
function Wr(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / In;
  return n - zr(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const au = Wr(1200), iu = Wr(1600) - 1, wa = (e) => (e % 7 + 12) % 7;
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
    return ho(Xa(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = jd(e);
    if (!t) return null;
    const [n, o, l] = t;
    if (n < 1e3 || o < 1 || o > 12 || l < 1 || l > 31) return null;
    const r = Date.UTC(n, o - 1, l) / In;
    return Ud.parts(r).month === o ? r : null;
  }
}, vw = { class: "ck-field" }, mw = ["for"], hw = { class: "ck-date" }, gw = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], yw = ["aria-label", "disabled"], bw = ["id"], ww = ["aria-label"], Cw = { class: "between" }, _w = { class: "ck-month" }, xw = ["disabled"], Sw = ["value"], Ew = ["value", "disabled"], kw = ["value"], Ow = ["value"], Aw = ["disabled"], Pw = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], Tw = { class: "ck-actions" }, $w = ["disabled"], su = {
  __name: "DatePicker",
  props: /* @__PURE__ */ At({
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
    const t = e, n = P(
      () => t.calendar === "gregory" ? Ud : pw
    ), o = (I) => n.value.parts(I), l = (I, J) => n.value.start(I, J), r = (I) => n.value.display(I), a = (I) => n.value.parse(I), i = P(() => n.value.months), s = Bt(e, "modelValue"), c = Tr(), u = F(), d = F(), p = F(""), f = F(""), m = F(ba()), h = F(ba()), y = P(
      () => t.min ? Math.max(au, Vl(t.min)) : au
    ), b = P(
      () => t.max ? Math.min(iu, Vl(t.max)) : iu
    ), _ = P(() => s.value ? Vl(s.value) : null), g = P(() => o(m.value)), C = P(() => l(g.value.year, g.value.month)), R = P(
      () => g.value.month === 12 ? l(g.value.year + 1) : l(g.value.year, g.value.month + 1)
    ), q = P(
      () => Array.from(
        { length: Math.max(0, o(b.value).year - o(y.value).year + 1) },
        (I, J) => o(y.value).year + J
      )
    );
    function V(I) {
      return I >= y.value && I <= b.value;
    }
    function N(I = "") {
      var J;
      f.value = I, (J = d.value) == null || J.setCustomValidity(I);
    }
    function S(I) {
      N(
        I == null ? p.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : V(I) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    fe(
      [s, d, n],
      ([I]) => {
        const J = I ? Vl(I) : null;
        p.value = J === null ? "" : Number.isFinite(J) ? r(J) : I, I ? S(J) : N();
      },
      { immediate: !0 }
    ), fe([y, b], () => S(a(p.value)));
    function M() {
      const I = a(p.value);
      S(I), f.value || (s.value = I === null ? "" : Xa(I), I !== null && (p.value = r(I)));
    }
    function Q(I) {
      V(I) && (s.value = Xa(I), p.value = r(I), N(), u.value.close());
    }
    function U() {
      p.value = "", s.value = "", N(), u.value.close(), d.value.focus();
    }
    function re(I, J = !0) {
      m.value = Math.max(y.value, Math.min(b.value, I)), J && ze(() => {
        var H;
        return (H = u.value.querySelector('[tabindex="0"]')) == null ? void 0 : H.focus();
      });
    }
    function oe() {
      h.value = ba(), u.value.showModal(), re(Number.isFinite(_.value) ? _.value : h.value);
    }
    function D(I, J, H = !1) {
      const ge = J === 12 ? l(I + 1) : l(I, J + 1);
      re(Math.min(l(I, J) + g.value.date - 1, ge - 1), H);
    }
    function A(I, J = !1) {
      const { year: H, month: ge } = o(I > 0 ? R.value : C.value - 1);
      D(H, ge, J);
    }
    function E(I) {
      const J = m.value, H = getComputedStyle(u.value).direction === "rtl", ge = {
        ArrowLeft: H ? 1 : -1,
        ArrowRight: H ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -wa(J),
        End: 6 - wa(J)
      }[I.key];
      if (ge !== void 0) re(J + ge);
      else if (["PageUp", "PageDown"].includes(I.key)) {
        const ye = I.key === "PageUp" ? -1 : 1;
        I.shiftKey ? D(g.value.year + ye, g.value.month, !0) : A(ye, !0);
      } else return;
      I.preventDefault();
    }
    return (I, J) => (w(), $("div", vw, [
      B("label", { for: v(c) }, ne(e.label), 9, mw),
      B("div", hw, [
        Et(B("input", {
          ref_key: "input",
          ref: d,
          id: v(c),
          "onUpdate:modelValue": J[0] || (J[0] = (H) => p.value = H),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!f.value,
          "aria-describedby": v(c) + "hint",
          onInput: J[1] || (J[1] = (H) => N()),
          onInvalid: J[2] || (J[2] = (H) => S(a(p.value))),
          onBlur: M,
          onKeydown: [
            bt(Xe(M, ["prevent"]), ["enter"]),
            bt(Xe(oe, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, gw), [
          [vl, p.value]
        ]),
        B("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || y.value > b.value,
          onClick: oe
        }, [...J[10] || (J[10] = [
          B("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            B("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            B("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, yw)
      ]),
      B("small", {
        id: v(c) + "hint",
        "aria-live": "polite",
        class: ot({ "ck-error": f.value })
      }, ne(f.value || "سال / ماه / روز"), 11, bw),
      B("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: u,
        "aria-label": "انتخاب " + e.label,
        onClick: J[9] || (J[9] = Xe((H) => u.value.close(), ["self"]))
      }, [
        B("div", null, [
          B("div", Cw, [
            B("strong", null, ne(e.label), 1),
            B("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: J[3] || (J[3] = (H) => u.value.close())
            }, " × ")
          ]),
          B("div", _w, [
            B("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: C.value <= y.value,
              onClick: J[4] || (J[4] = (H) => A(-1))
            }, " ‹ ", 8, xw),
            j(_o, null, {
              default: T(() => [
                B("select", {
                  "aria-label": "ماه",
                  value: g.value.month,
                  onChange: J[5] || (J[5] = (H) => D(g.value.year, +H.target.value))
                }, [
                  (w(!0), $(ve, null, Be(i.value, (H, ge) => (w(), $("option", {
                    key: H,
                    value: ge + 1,
                    disabled: ge + 1 < (g.value.year === o(y.value).year ? o(y.value).month : 1) || ge + 1 > (g.value.year === o(b.value).year ? o(b.value).month : 12)
                  }, ne(H), 9, Ew))), 128))
                ], 40, Sw)
              ]),
              _: 1
            }),
            j(_o, null, {
              default: T(() => [
                B("select", {
                  "aria-label": "سال",
                  value: g.value.year,
                  onChange: J[6] || (J[6] = (H) => D(+H.target.value, g.value.month))
                }, [
                  (w(!0), $(ve, null, Be(q.value, (H) => (w(), $("option", {
                    key: H,
                    value: H
                  }, ne(v(ho)(H)), 9, Ow))), 128))
                ], 40, kw)
              ]),
              _: 1
            }),
            B("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: R.value > b.value,
              onClick: J[7] || (J[7] = (H) => A(1))
            }, " › ", 8, Aw)
          ]),
          B("div", {
            class: "ck-grid",
            onKeydown: E
          }, [
            (w(), $(ve, null, Be(["ش", "ی", "د", "س", "چ", "پ", "ج"], (H) => B("small", { key: H }, ne(H), 1)), 64)),
            (w(!0), $(ve, null, Be(v(wa)(C.value), (H) => (w(), $("span", {
              key: "pad" + H
            }))), 128)),
            (w(!0), $(ve, null, Be(R.value - C.value, (H) => (w(), $("button", {
              type: "button",
              key: H,
              "aria-label": v(ho)(H) + " " + i.value[g.value.month - 1] + " " + v(ho)(g.value.year),
              tabindex: C.value + H - 1 === m.value ? 0 : -1,
              disabled: !V(C.value + H - 1),
              "aria-current": C.value + H - 1 === h.value ? "date" : void 0,
              "aria-pressed": C.value + H - 1 === _.value,
              onClick: (ge) => Q(C.value + H - 1)
            }, ne(v(ho)(H)), 9, Pw))), 128))
          ], 32),
          B("div", Tw, [
            B("button", {
              type: "button",
              disabled: !V(h.value),
              onClick: J[8] || (J[8] = (H) => Q(h.value))
            }, " امروز", 8, $w),
            e.required ? te("", !0) : (w(), $("button", {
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
  props: /* @__PURE__ */ At({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ At(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, o = Bt(e, "modelValue"), l = t, r = F({});
    fe(o, (i) => {
      i && (r.value = Object.fromEntries(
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
    function a() {
      const i = {};
      for (const [s, c] of Object.entries(r.value))
        c != null && (typeof c == "object" ? Object.values(c).some((u) => u != null && u !== "") : String(c).trim()) && (i[s] = c);
      l("apply", i), o.value = !1;
    }
    return (i, s) => (w(), K(wr, {
      modelValue: o.value,
      "onUpdate:modelValue": s[1] || (s[1] = (c) => o.value = c),
      drawer: "",
      title: "فیلتر ستون‌ها"
    }, {
      default: T(() => [
        o.value ? (w(), $("form", {
          key: 0,
          class: "lab-filter",
          onSubmit: Xe(a, ["prevent"])
        }, [
          (w(!0), $(ve, null, Be(e.columns, (c) => (w(), $(ve, {
            key: c.key
          }, [
            c.options ? (w(), $("div", Iw, [
              j(Di, {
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
              B("legend", null, ne(c.label), 1),
              c.type === "date" ? (w(), $(ve, { key: 0 }, [
                j(su, {
                  label: "از تاریخ",
                  modelValue: r.value[c.key].min,
                  "onUpdate:modelValue": (u) => r.value[c.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                j(su, {
                  label: "تا تاریخ",
                  min: r.value[c.key].min,
                  modelValue: r.value[c.key].max,
                  "onUpdate:modelValue": (u) => r.value[c.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (w(), $(ve, { key: 1 }, [
                j(Ut, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: r.value[c.key].min,
                  "onUpdate:modelValue": (u) => r.value[c.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                j(Ut, {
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
          B("div", Fw, [
            j(Qe, { type: "submit" }, {
              default: T(() => [...s[2] || (s[2] = [
                xe("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            j(Qe, {
              variant: "ghost",
              onClick: s[0] || (s[0] = (c) => {
                l("apply", {}), o.value = !1;
              })
            }, {
              default: T(() => [...s[3] || (s[3] = [
                xe("پاک کردن همه", -1)
              ])]),
              _: 1
            })
          ])
        ], 32)) : te("", !0)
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
}, n1 = { key: 0 }, o1 = ["disabled", "checked", "indeterminate"], l1 = ["value"], r1 = ["onClick"], a1 = {
  key: 6,
  class: "dt-records"
}, i1 = ["onClick"], s1 = { class: "dt-record-top" }, u1 = ["type", "name", "aria-label", "checked", "onChange"], c1 = { class: "dt-record-title" }, d1 = ["aria-expanded", "onClick"], f1 = {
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
}, E1 = { key: 0 }, k1 = ["onClick"], O1 = { key: 0 }, A1 = ["type", "name", "aria-label", "checked", "onChange"], P1 = { key: 1 }, T1 = ["aria-label", "aria-expanded", "onClick"], $1 = {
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
  props: /* @__PURE__ */ At({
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
  emits: /* @__PURE__ */ At(["open", "retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const n = Qf(), o = e, l = t;
    function r(G, z) {
      var O;
      !G.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((O = window.getSelection()) != null && O.toString()) && l("open", z);
    }
    const a = Bt(e, "selected"), i = P(() => ({
      ...X0,
      ...o.features
    })), s = F(!1), c = Tr(), u = F(1), d = F(o.sizes[0]), p = F(""), f = F({}), m = F([]), h = F(/* @__PURE__ */ new Set()), y = F(!1), b = F(!1), _ = ct({ rows: [], total: 0 }), g = F(!1), C = F(!1), R = F(0), q = P(() => o.loading || g.value), V = P(
      () => o.error || (C.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), N = (G) => G.toLocaleString(o.locale), S = (G) => G[o.rowKey], M = P(
      () => o.columns.filter((G) => G.filterable !== !1)
    ), Q = P((G) => {
      const z = {
        locale: o.locale,
        search: i.value.search ? p.value : "",
        sort: i.value.sort ? m.value : [],
        filters: i.value.filters ? { ...f.value } : {}
      };
      return G && G.search === z.search && G.locale === z.locale && JSON.stringify(G.sort) === JSON.stringify(z.sort) && JSON.stringify(G.filters) === JSON.stringify(z.filters) ? G : z;
    }), U = P(() => [...o.sizes].sort((G, z) => G - z)), re = P(() => i.value.pagination ? d.value : 0);
    fe(
      [Q, re],
      () => {
        u.value = 1, h.value.clear();
      },
      { flush: "sync" }
    ), fe(
      () => o.sizes,
      (G) => {
        G.includes(d.value) || (d.value = G[0]);
      }
    ), fe(
      () => i.value.selection,
      () => a.value = []
    ), fe(
      () => i.value.multiSort,
      (G) => {
        G || (m.value = m.value.slice(0, 1));
      }
    );
    const oe = P(
      () => o.loadPage ? _.value.rows : ew(o.rows, o.columns, Q.value)
    ), D = P(
      () => o.loadPage ? _.value.total : oe.value.length
    ), A = P(
      () => re.value ? Math.max(1, Math.ceil(D.value / re.value)) : 1
    );
    fe([u], () => h.value.clear()), fe(A, (G) => {
      u.value > G && (u.value = G);
    });
    const E = P(
      () => o.loadPage ? oe.value : tw(oe.value, u.value, re.value)
    );
    fe(E, (G) => l("visible", G), { immediate: !0 }), fe(
      [() => o.loadPage, Q, u, re, R],
      async ([G, z, O, Ee], vt, No) => {
        if (g.value = !1, C.value = !1, !G) return;
        const Un = new AbortController();
        No(() => Un.abort()), g.value = !0;
        try {
          const Hn = await G(
            {
              ...z,
              sort: JSON.parse(JSON.stringify(z.sort)),
              filters: JSON.parse(JSON.stringify(z.filters)),
              page: O,
              size: Ee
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
    function I() {
      R.value++, l("retry");
    }
    const J = P(() => new Set(a.value)), H = P(
      () => E.value.filter((G) => J.value.has(S(G))).length
    );
    function ge(G) {
      const z = new Set(a.value);
      for (const O of E.value)
        G ? z.add(S(O)) : z.delete(S(O));
      a.value = [...z];
    }
    function ye(G, z) {
      const O = S(G);
      a.value = i.value.selection === "single" ? [O] : z ? [...a.value, O] : a.value.filter((Ee) => Ee !== O);
    }
    function Ne(G) {
      h.value.has(G) ? h.value.delete(G) : h.value.add(G);
    }
    const Me = P(
      () => o.storageKey && i.value.persist ? "ck:table:1:" + o.storageKey : null
    ), Pe = F(!0);
    function He() {
      try {
        return Me.value ? JSON.parse(localStorage.getItem(Me.value)) : null;
      } catch {
        return Pe.value = !1, null;
      }
    }
    const Se = He();
    o.sizes.includes(Se == null ? void 0 : Se.size) && (d.value = Se.size);
    const pe = F(Ll(o.columns, Se));
    fe(Me, () => {
      Pe.value = !0;
      const G = He();
      pe.value = Ll(o.columns, G), d.value = o.sizes.includes(G == null ? void 0 : G.size) ? G.size : o.sizes[0];
    }), fe(
      () => o.columns,
      (G) => pe.value = Ll(G, pe.value)
    );
    const Ie = F(!1);
    fe(
      [pe, d, Ie],
      ([G, z, O]) => {
        if (Me.value && !O)
          try {
            localStorage.setItem(Me.value, JSON.stringify({ ...G, size: z })), Pe.value = !0;
          } catch {
            Pe.value = !1;
          }
      },
      { deep: !0 }
    );
    const st = P(
      () => ["density", "hide", "reorder", "pin"].some((G) => i.value[G])
    ), qe = P(() => new Map(o.columns.map((G) => [G.key, G]))), x = P(() => i.value.pin ? pe.value.pin : null), k = P(() => (i.value.reorder ? pe.value.order : [...qe.value.keys()]).filter((z) => !i.value.hide || !pe.value.hidden.includes(z)).map((z) => qe.value.get(z)).sort((z, O) => +(O.key === x.value) - +(z.key === x.value))), L = P(() => k.value.map((G) => G.key)), Z = P(() => i.value.csv || i.value.sort && i.value.multiSort && !n.sortTools), X = P(
      () => +!!i.value.selection + +!!i.value.details + +!!i.value.actions
    ), Y = P(() => {
      const G = i.value.reorder ? pe.value.order : [...qe.value.keys()];
      return x.value ? [x.value, ...G.filter((z) => z !== x.value)] : G;
    });
    function ce(G, z) {
      const O = [...Y.value];
      !O[G + z] || O[G] === x.value || O[G + z] === x.value || (O.splice(G + z, 0, ...O.splice(G, 1)), pe.value.order = O);
    }
    function ue(G) {
      G.some((z) => qe.value.has(z)) && (pe.value.hidden = pe.value.order.filter((z) => !G.includes(z)), pe.value.hidden.includes(x.value) && (pe.value.pin = null));
    }
    function ie() {
      pe.value = Ll(o.columns), d.value = o.sizes[0];
    }
    function ee(G) {
      return i.value.resize ? pe.value.widths[G.key] : G.width || 150;
    }
    function we(G, z) {
      pe.value.widths[G.key] = Math.max(100, Math.min(600, z));
    }
    function de(G) {
      return getComputedStyle(G).direction === "rtl";
    }
    function Ce(G, z) {
      const O = G.currentTarget, Ee = de(O) ? -1 : 1, vt = ee(z), No = G.clientX;
      O.setPointerCapture(G.pointerId), Ie.value = !0, O.onpointermove = (Un) => we(z, vt + Ee * (Un.clientX - No)), O.onlostpointercapture = () => {
        O.onpointermove = null, Ie.value = !1;
      };
    }
    function be(G) {
      return Q.value.sort.find((z) => z.key === G.key);
    }
    function W() {
      m.value = [];
    }
    function le(G, z) {
      m.value = nw(
        m.value,
        G.key,
        i.value.multiSort && (z.shiftKey || s.value)
      );
    }
    function se() {
      const G = ow(
        o.loadPage ? E.value : oe.value,
        k.value.filter((O) => O.exportable !== !1)
      ), z = document.createElement("a");
      z.href = URL.createObjectURL(
        new Blob([G], { type: "text/csv;charset=utf-8" })
      ), z.download = o.title + ".csv", z.click(), setTimeout(() => URL.revokeObjectURL(z.href), 1e3);
    }
    const he = F(), Oe = F(!1), Re = F(""), De = F(!1), Ze = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, nt = P(
      () => o.views.includes(Re.value) ? Re.value : Oe.value && o.views.includes("cards") ? "cards" : o.views[0] || "table"
    );
    let Ke;
    We(() => {
      o.views.length > 1 && (Ke = new ResizeObserver(
        ([G]) => Oe.value = G.contentRect.width < 580
      ), Ke.observe(he.value));
    }), Pt(() => Ke == null ? void 0 : Ke.disconnect());
    const ut = P(() => o.imageKey && i.value.images !== !1), jt = F("");
    return (G, z) => (w(), $("section", {
      ref_key: "host",
      ref: he,
      class: ot(["dt", { "dt-more": De.value }]),
      "data-view": nt.value,
      "data-density": i.value.density ? pe.value.density : "normal"
    }, [
      B("div", Dw, [
        B("h2", null, ne(e.title), 1),
        e.views.length > 1 ? (w(), $("div", Lw, [
          (w(!0), $(ve, null, Be(e.views, (O) => (w(), $("button", {
            type: "button",
            key: O,
            title: Ze[O][0],
            "aria-label": Ze[O][0],
            "aria-pressed": nt.value === O,
            onClick: (Ee) => Re.value = O
          }, [
            j(je, {
              name: Ze[O][1],
              size: 17
            }, null, 8, ["name"]),
            B("span", null, ne(Ze[O][0]), 1)
          ], 8, Vw))), 128))
        ])) : te("", !0),
        i.value.sort && i.value.multiSort && nt.value === "table" ? ae(G.$slots, "sortTools", {
          key: 1,
          clear: W,
          orders: Q.value.sort
        }) : te("", !0),
        ae(G.$slots, "toolbar")
      ]),
      i.value.search || i.value.filters || st.value || i.value.csv || i.value.multiSort && i.value.sort ? (w(), $("div", Bw, [
        i.value.search ? (w(), K(iw, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: p.value,
          "onUpdate:modelValue": z[0] || (z[0] = (O) => p.value = O),
          label: "جست‌وجو در " + e.title
        }, {
          default: T(() => [
            j(je, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["clear-label", "delay", "modelValue", "label"])) : te("", !0),
        i.value.filters ? (w(), K(Qe, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": b.value,
          onClick: z[1] || (z[1] = (O) => {
            b.value = !b.value, y.value = !1, De.value = !1;
          })
        }, {
          default: T(() => [
            j(je, {
              name: "funnel",
              size: 16
            }),
            z[19] || (z[19] = xe("فیلتر ", -1)),
            Object.keys(f.value).length ? (w(), $("span", Nw, ne(N(Object.keys(f.value).length)), 1)) : te("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : te("", !0),
        Z.value ? (w(), $("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": De.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: z[2] || (z[2] = (O) => {
            De.value = !De.value, y.value = !1, b.value = !1;
          })
        }, [
          j(je, { name: "ellipsis" })
        ], 8, jw)) : te("", !0),
        i.value.sort && i.value.multiSort && !G.$slots.sortTools ? Et((w(), K(Qe, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": s.value,
          size: "sm",
          variant: s.value ? "soft" : "outline",
          onClick: z[3] || (z[3] = (O) => s.value = !s.value)
        }, {
          default: T(() => [
            j(je, {
              name: "list-filter",
              size: 16
            }),
            z[20] || (z[20] = xe("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [qt, De.value]
        ]) : te("", !0),
        st.value ? Et((w(), K(Qe, {
          key: 4,
          class: ot({ "dt-extra": Z.value }),
          size: "sm",
          variant: "outline",
          "aria-expanded": y.value,
          onClick: z[4] || (z[4] = (O) => {
            y.value = !y.value, b.value = !1;
          })
        }, {
          default: T(() => [
            j(je, {
              name: "sliders-horizontal",
              size: 16
            }),
            z[21] || (z[21] = xe("نمایش", -1))
          ]),
          _: 1
        }, 8, ["class", "aria-expanded"])), [
          [qt, De.value || !Z.value]
        ]) : te("", !0),
        i.value.csv ? Et((w(), K(Qe, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: q.value || !!V.value || !E.value.length,
          onClick: se
        }, {
          default: T(() => [
            j(je, {
              name: "download",
              size: 16
            }),
            xe(ne(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [qt, De.value]
        ]) : te("", !0)
      ])) : te("", !0),
      i.value.filters ? (w(), K(qw, {
        key: 1,
        modelValue: b.value,
        "onUpdate:modelValue": z[5] || (z[5] = (O) => b.value = O),
        columns: M.value,
        filters: f.value,
        onApply: z[6] || (z[6] = (O) => f.value = O)
      }, null, 8, ["modelValue", "columns", "filters"])) : te("", !0),
      y.value ? ae(G.$slots, "displaySettings", {
        key: 2,
        pinned: x.value,
        ordered: Y.value,
        shown: L.value,
        choose: ue,
        prefs: pe.value,
        features: i.value,
        move: ce,
        reset: ie,
        saved: Pe.value,
        close: () => y.value = !1
      }, () => [
        j(wr, {
          drawer: "",
          title: "تنظیمات نمایش",
          "model-value": !0,
          "onUpdate:modelValue": z[9] || (z[9] = (O) => y.value = !1)
        }, {
          default: T(() => [
            B("div", Uw, [
              i.value.density ? (w(), $("label", Hw, [
                z[23] || (z[23] = xe("تراکم ردیف‌ها ", -1)),
                j(_o, null, {
                  default: T(() => [
                    Et(B("select", {
                      "aria-label": "تراکم ردیف‌ها",
                      "onUpdate:modelValue": z[7] || (z[7] = (O) => pe.value.density = O)
                    }, [...z[22] || (z[22] = [
                      B("option", { value: "compact" }, "فشرده", -1),
                      B("option", { value: "normal" }, "معمولی", -1),
                      B("option", { value: "comfortable" }, "باز", -1)
                    ])], 512), [
                      [rl, pe.value.density]
                    ])
                  ]),
                  _: 1
                })
              ])) : te("", !0),
              i.value.hide || i.value.reorder || i.value.pin ? (w(), $("strong", Kw, "چیدمان ستون‌ها")) : te("", !0),
              i.value.hide || i.value.reorder || i.value.pin ? (w(), K(cv, {
                key: 2,
                tag: "div",
                name: "position",
                class: "lab-positions"
              }, {
                default: T(() => [
                  (w(!0), $(ve, null, Be(Y.value, (O, Ee) => (w(), $("div", {
                    key: O,
                    class: "lab-position"
                  }, [
                    i.value.hide ? (w(), K(Mi, {
                      key: 0,
                      "model-value": L.value.includes(O),
                      disabled: L.value.length === 1 && L.value.includes(O),
                      "onUpdate:modelValue": (vt) => ue(vt ? [...L.value, O] : L.value.filter((No) => No !== O))
                    }, {
                      default: T(() => [
                        xe(ne(qe.value.get(O).label), 1)
                      ]),
                      _: 2
                    }, 1032, ["model-value", "disabled", "onUpdate:modelValue"])) : (w(), $("span", zw, ne(qe.value.get(O).label), 1)),
                    i.value.pin ? (w(), $("button", {
                      key: 2,
                      disabled: i.value.hide && pe.value.hidden.includes(O),
                      "aria-pressed": pe.value.pin === O,
                      onClick: (vt) => pe.value.pin = pe.value.pin === O ? null : O
                    }, ne(pe.value.pin === O ? "آزاد کردن" : "ثابت"), 9, Ww)) : te("", !0),
                    i.value.reorder ? (w(), $(ve, { key: 3 }, [
                      B("button", {
                        disabled: !Ee || Y.value[Ee - 1] === x.value,
                        "aria-label": "بالا بردن " + qe.value.get(O).label,
                        onClick: (vt) => ce(Ee, -1)
                      }, "↑", 8, Gw),
                      B("button", {
                        disabled: O === x.value || Ee === Y.value.length - 1,
                        "aria-label": "پایین بردن " + qe.value.get(O).label,
                        onClick: (vt) => ce(Ee, 1)
                      }, "↓", 8, Yw)
                    ], 64)) : te("", !0)
                  ]))), 128))
                ]),
                _: 1
              })) : te("", !0),
              Pe.value ? te("", !0) : (w(), $("p", Jw, "ذخیرهٔ محلی در دسترس نیست.")),
              B("div", Xw, [
                j(Qe, {
                  variant: "ghost",
                  onClick: ie
                }, {
                  default: T(() => [...z[24] || (z[24] = [
                    xe("بازنشانی نمایش", -1)
                  ])]),
                  _: 1
                }),
                j(Qe, {
                  onClick: z[8] || (z[8] = (O) => y.value = !1)
                }, {
                  default: T(() => [...z[25] || (z[25] = [
                    xe("پایان", -1)
                  ])]),
                  _: 1
                })
              ])
            ])
          ]),
          _: 1
        })
      ]) : te("", !0),
      Object.keys(Q.value.filters).length ? (w(), $("div", Zw, [
        (w(!0), $(ve, null, Be(Object.keys(Q.value.filters), (O) => {
          var Ee;
          return w(), $("button", {
            type: "button",
            class: "pill",
            key: O,
            onClick: (vt) => delete f.value[O]
          }, ne((Ee = qe.value.get(O)) == null ? void 0 : Ee.label) + " × ", 9, Qw);
        }), 128))
      ])) : te("", !0),
      a.value.length && i.value.selection ? (w(), $("div", e1, [
        B("strong", null, ne(N(a.value.length)) + " انتخاب", 1),
        i.value.bulk && !q.value && !V.value ? ae(G.$slots, "bulk", {
          key: 0,
          ids: a.value
        }) : te("", !0),
        B("button", {
          type: "button",
          onClick: z[10] || (z[10] = (O) => a.value = [])
        }, "لغو انتخاب")
      ])) : te("", !0),
      nt.value !== "table" ? (w(), $("div", t1, [
        i.value.selection === "multiple" ? (w(), $("label", n1, [
          B("input", {
            type: "checkbox",
            disabled: q.value || !!V.value || !E.value.length,
            checked: !!E.value.length && H.value === E.value.length,
            indeterminate: H.value > 0 && H.value < E.value.length,
            onChange: z[11] || (z[11] = (O) => ge(O.target.checked))
          }, null, 40, o1),
          z[26] || (z[26] = xe(" انتخاب صفحه", -1))
        ])) : te("", !0),
        i.value.sort ? (w(), K(_o, { key: 1 }, {
          default: T(() => [
            Et(B("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": z[12] || (z[12] = (O) => jt.value = O),
              onChange: z[13] || (z[13] = (O) => {
                jt.value ? le(qe.value.get(jt.value), O) : m.value = [], jt.value = "";
              })
            }, [
              z[27] || (z[27] = B("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (w(!0), $(ve, null, Be(k.value.filter((O) => O.sortable !== !1), (O) => (w(), $("option", {
                key: O.key,
                value: O.key
              }, ne(O.label) + " " + ne(be(O) ? be(O).desc ? "↓" : "↑" : ""), 9, l1))), 128))
            ], 544), [
              [rl, jt.value]
            ])
          ]),
          _: 1
        })) : te("", !0),
        (w(!0), $(ve, null, Be(Q.value.sort, (O) => (w(), $("button", {
          key: O.key,
          type: "button",
          class: "pill",
          onClick: (Ee) => le(qe.value.get(O.key), Ee)
        }, ne(qe.value.get(O.key).label) + " " + ne(O.desc ? "↓" : "↑"), 9, r1))), 128)),
        Q.value.sort.length ? (w(), $("button", {
          key: 2,
          type: "button",
          onClick: z[14] || (z[14] = (O) => m.value = [])
        }, " پاک کردن ترتیب ")) : te("", !0)
      ])) : te("", !0),
      nt.value !== "table" && !q.value && !V.value && E.value.length ? (w(), $("div", a1, [
        (w(!0), $(ve, null, Be(E.value, (O) => (w(), $("article", {
          onClick: (Ee) => r(Ee, O),
          key: S(O),
          class: ot({ "dt-chosen": J.value.has(S(O)) })
        }, [
          B("div", s1, [
            i.value.selection ? (w(), $("input", {
              key: 0,
              type: i.value.selection === "single" ? "radio" : "checkbox",
              name: v(c),
              "aria-label": "انتخاب " + S(O),
              checked: J.value.has(S(O)),
              onChange: (Ee) => ye(O, Ee.target.checked)
            }, null, 40, u1)) : te("", !0),
            ut.value ? (w(), K(ru, {
              key: 1,
              src: O[e.imageKey],
              alt: O[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : te("", !0),
            B("div", c1, [
              ae(G.$slots, "heading", { row: O }, () => [
                B("bdi", null, ne(O[k.value[0].key]), 1)
              ])
            ]),
            i.value.actions ? ae(G.$slots, "actions", {
              key: 2,
              row: O
            }) : te("", !0)
          ]),
          B("dl", null, [
            (w(!0), $(ve, null, Be(k.value.slice(1), (Ee) => (w(), $("div", {
              key: Ee.key
            }, [
              B("dt", null, ne(Ee.label), 1),
              B("dd", null, [
                ae(G.$slots, "cell-" + Ee.key, {
                  row: O,
                  value: O[Ee.key]
                }, () => [
                  B("bdi", null, ne(Ee.format ? Ee.format(O[Ee.key]) : O[Ee.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          i.value.details ? (w(), $("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": h.value.has(S(O)),
            onClick: (Ee) => Ne(S(O))
          }, [
            xe(ne(h.value.has(S(O)) ? "بستن جزئیات" : "جزئیات"), 1),
            j(je, {
              name: "chevron-down",
              size: 15
            })
          ], 8, d1)) : te("", !0),
          i.value.details && h.value.has(S(O)) ? (w(), $("div", f1, [
            ae(G.$slots, "details", { row: O })
          ])) : te("", !0)
        ], 10, i1))), 128))
      ])) : te("", !0),
      nt.value === "table" ? (w(), $("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": q.value
      }, [
        B("table", {
          "aria-label": e.title,
          class: ot({ "dt-sticky": i.value.sticky }),
          style: Kt({
            width: k.value.reduce((O, Ee) => O + ee(Ee), X.value * 48 + (i.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          B("colgroup", null, [
            i.value.selection ? (w(), $("col", m1)) : te("", !0),
            i.value.details ? (w(), $("col", h1)) : te("", !0),
            (w(!0), $(ve, null, Be(k.value, (O) => (w(), $("col", {
              key: O.key,
              style: Kt({ width: ee(O) + "px" })
            }, null, 4))), 128)),
            i.value.actions ? (w(), $("col", {
              key: 2,
              style: Kt({ width: e.actionWidth + "px" })
            }, null, 4)) : te("", !0)
          ]),
          B("thead", null, [
            B("tr", null, [
              i.value.selection ? (w(), $("th", g1, [
                i.value.selection === "multiple" ? (w(), $("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: q.value || !!V.value || !E.value.length,
                  checked: !!E.value.length && H.value === E.value.length,
                  indeterminate: H.value > 0 && H.value < E.value.length,
                  onChange: z[15] || (z[15] = (O) => ge(O.target.checked))
                }, null, 40, y1)) : (w(), $("span", b1, "انتخاب"))
              ])) : te("", !0),
              i.value.details ? (w(), $("th", w1, [...z[28] || (z[28] = [
                B("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : te("", !0),
              (w(!0), $(ve, null, Be(k.value, (O) => {
                var Ee;
                return w(), $("th", {
                  key: O.key,
                  scope: "col",
                  class: ot({ "dt-pin": x.value === O.key }),
                  "aria-sort": be(O) && ((Ee = Q.value.sort[0]) == null ? void 0 : Ee.key) === O.key ? be(O).desc ? "descending" : "ascending" : void 0
                }, [
                  i.value.sort && O.sortable !== !1 ? (w(), $("button", {
                    key: 0,
                    type: "button",
                    onClick: (vt) => le(O, vt),
                    title: i.value.multiSort ? "با Shift چند ستون را مرتب کنید" : O.label
                  }, [
                    ae(G.$slots, "sortLabel", {
                      column: O,
                      order: be(O),
                      rank: Q.value.sort.indexOf(be(O)) + 1,
                      multi: s.value && i.value.multiSort
                    }, () => [
                      xe(ne(O.label) + " ", 1),
                      B("span", null, ne(be(O) ? be(O).desc ? "↓" : "↑" : "") + ne(be(O) && m.value.length > 1 ? N(m.value.indexOf(be(O)) + 1) : ""), 1)
                    ])
                  ], 8, _1)) : (w(), $(ve, { key: 1 }, [
                    xe(ne(O.label), 1)
                  ], 64)),
                  i.value.resize && O.resizable !== !1 ? (w(), $("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + O.label,
                    "aria-valuenow": ee(O),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Xe((vt) => Ce(vt, O), ["prevent"]),
                    onKeydown: [
                      bt(Xe((vt) => we(O, ee(O) + (de(vt.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      bt(Xe((vt) => we(O, ee(O) + (de(vt.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, x1)) : te("", !0)
                ], 10, C1);
              }), 128)),
              i.value.actions ? (w(), $("th", S1, [
                B("span", null, ne(e.locale === "en" ? "Actions" : "عملیات"), 1)
              ])) : te("", !0)
            ])
          ]),
          !q.value && !V.value ? (w(), $("tbody", E1, [
            (w(!0), $(ve, null, Be(E.value, (O) => (w(), $(ve, {
              key: S(O)
            }, [
              B("tr", {
                onClick: (Ee) => r(Ee, O),
                class: ot({ "dt-chosen": J.value.has(S(O)) })
              }, [
                i.value.selection ? (w(), $("td", O1, [
                  B("input", {
                    type: i.value.selection === "single" ? "radio" : "checkbox",
                    name: v(c),
                    "aria-label": "انتخاب " + S(O),
                    checked: J.value.has(S(O)),
                    onChange: (Ee) => ye(O, Ee.target.checked)
                  }, null, 40, A1)
                ])) : te("", !0),
                i.value.details ? (w(), $("td", P1, [
                  B("button", {
                    type: "button",
                    "aria-label": "جزئیات " + S(O),
                    "aria-expanded": h.value.has(S(O)),
                    onClick: (Ee) => Ne(S(O))
                  }, [
                    j(je, {
                      name: h.value.has(S(O)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, T1)
                ])) : te("", !0),
                (w(!0), $(ve, null, Be(k.value, (Ee) => (w(), $("td", {
                  key: Ee.key,
                  class: ot({ "dt-pin": x.value === Ee.key })
                }, [
                  ut.value && Ee.key === k.value[0].key ? (w(), K(ru, {
                    key: 0,
                    src: O[e.imageKey],
                    alt: O[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : te("", !0),
                  ae(G.$slots, "cell-" + Ee.key, {
                    row: O,
                    value: O[Ee.key]
                  }, () => [
                    B("bdi", null, ne(Ee.format ? Ee.format(O[Ee.key]) : O[Ee.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                i.value.actions ? (w(), $("td", $1, [
                  B("div", I1, [
                    ae(G.$slots, "actions", { row: O })
                  ])
                ])) : te("", !0)
              ], 10, k1),
              i.value.details && h.value.has(S(O)) ? (w(), $("tr", R1, [
                B("td", {
                  colspan: k.value.length + X.value
                }, [
                  ae(G.$slots, "details", { row: O })
                ], 8, F1)
              ])) : te("", !0)
            ], 64))), 128))
          ])) : te("", !0),
          q.value ? ae(G.$slots, "loadingRows", {
            key: 1,
            columns: k.value,
            features: i.value,
            size: d.value
          }) : te("", !0)
        ], 14, v1)
      ], 8, p1)) : te("", !0),
      q.value ? ae(G.$slots, "loading", {
        key: 8,
        view: nt.value,
        columns: k.value,
        features: i.value,
        photo: ut.value,
        size: d.value
      }, () => [
        B("div", q1, [
          j(v(Ja), { skeleton: "" }),
          j(v(Ja))
        ])
      ]) : V.value ? (w(), $("div", M1, [
        ae(G.$slots, "failure", {
          error: V.value,
          retry: I
        }, () => [
          j(v(Kr), { tone: "danger" }, {
            default: T(() => [
              xe(ne(V.value), 1)
            ]),
            _: 1
          }),
          j(Qe, {
            size: "sm",
            onClick: I
          }, {
            default: T(() => [...z[29] || (z[29] = [
              xe("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : E.value.length ? te("", !0) : (w(), $("div", D1, [
        j(v(Bd), { title: "نتیجه‌ای پیدا نشد" }, {
          default: T(() => [
            p.value || Object.keys(Q.value.filters).length ? (w(), K(Qe, {
              key: 0,
              variant: "soft",
              onClick: z[16] || (z[16] = (O) => {
                f.value = {}, p.value = "";
              })
            }, {
              default: T(() => [
                xe(ne(p.value && !Object.keys(Q.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : te("", !0)
          ]),
          _: 1
        })
      ])),
      i.value.pagination ? (w(), $("div", L1, [
        i.value.size ? (w(), $("label", V1, [
          z[30] || (z[30] = xe("ردیف ", -1)),
          j(_o, null, {
            default: T(() => [
              Et(B("select", {
                "onUpdate:modelValue": z[17] || (z[17] = (O) => d.value = O),
                "aria-label": "تعداد ردیف"
              }, [
                (w(!0), $(ve, null, Be(U.value, (O) => (w(), $("option", {
                  key: O,
                  value: O
                }, ne(N(O)), 9, B1))), 128))
              ], 512), [
                [rl, d.value]
              ])
            ]),
            _: 1
          })
        ])) : te("", !0),
        B("span", N1, ne(N(D.value ? (u.value - 1) * d.value + 1 : 0)) + " تا " + ne(N(Math.min(u.value * d.value, D.value))) + " از " + ne(N(D.value)), 1),
        j(v(lw), {
          total: A.value,
          modelValue: u.value,
          "onUpdate:modelValue": z[18] || (z[18] = (O) => u.value = O),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])
      ])) : te("", !0)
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
}, Z1 = { class: "profile-identity" }, Q1 = {
  key: 0,
  class: "profile-facts"
}, eC = { dir: "ltr" }, tC = { dir: "ltr" }, nC = { dir: "ltr" }, oC = { class: "portrait-upload" }, lC = {
  key: 7,
  class: "profile-actions"
}, rC = { class: "remove-actions" }, Bl = "/admin/api/modules/users/members", aC = {
  __name: "users",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (D, A) => t ? D : A, o = Ld(), l = {
      pending: { label: n(mt.pending, "Pending"), tone: "warning" },
      active: { label: n(mt.active, "Active"), tone: "success" },
      disabled: { label: n(mt.disabled, "Disabled"), tone: "danger" }
    }, r = F(!0), a = F([]), i = F(!1), s = F(0), c = F(!1), u = F(!1), d = F({});
    fe(c, (D) => {
      D || (i.value = !1, d.value.password = "", d.value.confirmation = "", delete d.value.portrait);
    });
    const p = F("");
    function f(D) {
      p.value = D instanceof vo ? D.message : mt.loadError, o(p.value);
    }
    const m = F(oe), h = F([]), y = F("profile"), b = {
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
    function _(D) {
      const A = ["profile"];
      return D.id === "owner" || (D.status !== "pending" && A.push("password"), h.value.length && (D.status !== "active" && A.push(D.status === "pending" ? "approve" : "activate"), D.status !== "pending" && h.value.some((E) => E.value !== D.roleId) && A.push("role")), D.status === "active" && A.push("suspend")), A;
    }
    const g = F(!1);
    async function C(D, A = "details") {
      if (!g.value && !(u.value || !["create", "details"].includes(A) && !_(D).includes(A))) {
        if (["create", "role", "approve", "activate"].includes(A)) {
          g.value = !0;
          try {
            const E = await fetch("/admin/api/modules/users/assignable-roles");
            await Wo(E), h.value = await E.json();
          } catch (E) {
            o(
              E instanceof vo ? E.message : n(mt.roleError, "Could not load roles.")
            );
            return;
          } finally {
            g.value = !1;
          }
        }
        if (A === "details") {
          g.value = !0;
          try {
            const E = await fetch(Bl + "/" + encodeURIComponent(D.id));
            await Wo(E), D = await E.json();
          } catch (E) {
            o(
              E instanceof vo ? E.message : n(mt.profileError, "Could not load profile.")
            );
            return;
          } finally {
            g.value = !1;
          }
        }
        r.value = !0, y.value = A, d.value = {
          name: "",
          phone: "",
          email: "",
          firstName: "",
          lastName: "",
          ...D,
          enabled: D.status === "active",
          nextRole: A === "activate" && h.value.some((E) => E.value === D.roleId) ? D.roleId : null,
          password: "",
          confirmation: ""
        }, c.value = !0;
      }
    }
    const R = P(() => d.value.id === "owner"), q = P(
      () => ["create", "approve", "activate", "role"].includes(y.value)
    ), V = P(
      () => !R.value && (d.value.status === "active" || d.value.status === "disabled" && h.value.some((D) => D.value === d.value.roleId))
    ), N = F(!1);
    async function S(D) {
      if (N.value) throw Error();
      const A = d.value;
      N.value = !0;
      try {
        if (!["image/jpeg", "image/png", "image/webp"].includes(D.type))
          throw Error();
        const E = await createImageBitmap(D);
        try {
          const I = document.createElement("canvas");
          I.width = I.height = 256;
          const J = I.getContext("2d"), H = Math.min(E.width, E.height);
          J.drawImage(
            E,
            (E.width - H) / 2,
            (E.height - H) / 2,
            H,
            H,
            0,
            0,
            256,
            256
          ), A.portrait = I.toDataURL("image/jpeg", 0.85).split(",")[1];
        } finally {
          E.close();
        }
      } catch {
        throw o(n(mt.decodeError, "Cannot decode image.")), Error();
      } finally {
        N.value = !1;
      }
    }
    const M = P(() => d.value.portrait ?? d.value.thumbnail);
    async function Q() {
      const D = d.value;
      if (!(u.value || N.value)) {
        u.value = !0;
        try {
          if (D.thumbnail) {
            const A = await fetch(Bl + "/" + encodeURIComponent(D.id), {
              method: "PATCH",
              headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
              body: JSON.stringify(
                D.id === "owner" ? { portrait: "" } : { portrait: "", roleId: D.roleId, status: D.status }
              )
            });
            await Wo(A), m.value = (...E) => oe(...E);
          }
          D.thumbnail = "", delete D.portrait, s.value++;
        } catch (A) {
          o(
            A instanceof vo ? A.message : n(mt.removeError, "Could not remove photo.")
          );
        } finally {
          u.value = !1, i.value = !1;
        }
      }
    }
    async function U() {
      if (u.value || N.value || y.value === "details") return;
      const { id: D, roleId: A, status: E, nextRole: I, password: J, confirmation: H, portrait: ge } = d.value, ye = y.value === "create", Ne = d.value.name.trim(), Me = d.value.firstName.trim(), Pe = d.value.lastName.trim(), He = d.value.email.trim().toLowerCase(), Se = d.value.phone.trim().replace(/[۰-۹٠-٩]/g, (qe) => String(qe.charCodeAt(0) % 16)), pe = (qe, x) => {
        o(n(qe, x));
      };
      if (ye || y.value === "profile") {
        const qe = ye ? [Me, Pe] : [Ne];
        if (qe.some((x) => !/[\p{L}]/u.test(x) || /[\p{Cc}]/u.test(x)))
          return pe(mt.nameError, "Enter a valid name.");
        if (ye && ([...qe.join(" ")].length > 90 || new TextEncoder().encode(qe.join(" ")).length > 150))
          return pe(mt.longName, "Full name exceeds 90 characters or 150 bytes.");
        if (!ye && [...Ne].length > 90)
          return pe(mt.nameError, "Enter a valid name.");
        if ((ye || Se) && !/^09[0-9]{9}$/.test(Se))
          return pe(mt.phoneError, "Enter 11 digits starting with 09.");
        if (ye && (!/^[^@\s]+@[^@\s]+$/.test(He) || new TextEncoder().encode(He).length > 254))
          return pe(mt.emailError, "Enter a valid email.");
      }
      if (ye || y.value === "password") {
        if ([...J].length < 12 || new TextEncoder().encode(J).length > 256)
          return pe(
            mt.passwordError,
            "Use at least 12 characters and at most 256 bytes."
          );
        if (J !== H)
          return pe(mt.confirmationError, "Passwords must match.");
      }
      if (q.value && !I) return;
      const Ie = y.value === "profile", st = ye ? { firstName: Me, lastName: Pe, email: He, phone: Se, password: J, confirmation: H, nextRole: I } : {
        ...R.value ? {} : { roleId: A, status: E },
        ...Ie ? {
          name: Ne,
          phone: Se,
          portrait: ge,
          ...V.value && d.value.enabled !== (E === "active") ? { nextStatus: d.value.enabled ? "active" : "disabled" } : {}
        } : q.value ? { nextRole: I } : y.value === "password" ? { password: J, confirmation: H } : {}
      };
      u.value = !0;
      try {
        const qe = await fetch(
          ye ? Bl : Bl + "/" + encodeURIComponent(D) + (Ie ? "" : "/" + y.value),
          {
            method: Ie ? "PATCH" : "POST",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify(st)
          }
        );
        await Wo(qe), m.value = (...x) => oe(...x), c.value = !1;
      } catch (qe) {
        o(
          qe instanceof vo ? qe.message : n(mt.saveError, "Could not save. Try again.")
        );
      } finally {
        u.value = !1;
      }
    }
    const re = P(() => [
      {
        key: "name",
        label: n("نام و نام خانوادگی", "Full name"),
        filterable: !1,
        width: 142
      },
      { key: "email", label: n("ایمیل", "Email"), filterable: !1, width: 160 },
      { key: "phone", label: n("همراه", "Phone"), filterable: !1, width: 108 },
      { key: "role", label: n("نقش", "Role"), options: a.value, width: 100 },
      {
        key: "status",
        label: n("وضعیت", "Status"),
        options: Object.entries(l).map(([D, { label: A }]) => ({
          value: D,
          label: A
        })),
        width: 110
      }
    ]);
    async function oe({ page: D, size: A, search: E, sort: I, filters: J }, H) {
      const ge = new URLSearchParams({ page: D, size: A, search: E });
      for (const { key: Me, desc: Pe } of I)
        ge.append("sort", (Pe ? "-" : "") + Me);
      for (const Me of ["status", "role"])
        for (const Pe of J[Me] ?? []) ge.append(Me, Pe);
      const ye = await fetch("/admin/api/modules/users/members?" + ge, {
        signal: H
      });
      await Wo(ye);
      const Ne = await ye.json();
      return H.aborted || (a.value = Ne.roles, h.value = Ne.assignable || []), Ne;
    }
    return (D, A) => (w(), $(ve, null, [
      j(j1, {
        error: p.value,
        onLoaded: A[1] || (A[1] = (E) => p.value = ""),
        onLoadError: f,
        class: "users-directory",
        title: n("فهرست کاربران", "User list"),
        locale: t ? "fa" : "en",
        columns: re.value,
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
        onOpen: A[2] || (A[2] = (E) => C(E))
      }, {
        toolbar: T(() => [
          j(Qe, {
            variant: "soft",
            tone: v(Yn).create.tone,
            onClick: A[0] || (A[0] = (E) => C({}, "create"))
          }, {
            default: T(() => [
              xe(ne(b.create[0]), 1),
              j(je, { name: "plus" })
            ]),
            _: 1
          }, 8, ["tone"])
        ]),
        actions: T(({ row: E }) => [
          (w(!0), $(ve, null, Be(_(E), (I) => (w(), K(Qe, {
            key: I,
            size: "sm",
            variant: "soft",
            tone: b[I][2],
            "icon-label": E.id === "owner" ? n("ویرایش نمایهٔ مالک", "Edit owner profile") : b[I][0],
            title: b[I][0],
            onClick: Xe((J) => C(E, I), ["stop"])
          }, {
            icon: T(() => [
              j(je, {
                name: b[I][1],
                size: 16
              }, null, 8, ["name"])
            ]),
            _: 2
          }, 1032, ["tone", "icon-label", "title", "onClick"]))), 128))
        ]),
        "cell-name": T(({ row: E }) => [
          B("span", U1, [
            E.thumbnail ? (w(), $("img", {
              key: 0,
              alt: "",
              src: "data:image/jpeg;base64," + E.thumbnail
            }, null, 8, H1)) : (w(), $("span", K1, ne(Array.from(E.name || E.email)[0]), 1)),
            j(Qe, {
              size: "sm",
              variant: "ghost",
              tone: "info",
              "aria-label": b.details[0] + " " + E.email,
              onClick: Xe((I) => C(E, "details"), ["stop"])
            }, {
              default: T(() => [
                B("bdi", null, ne(E.name || "—"), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"])
          ])
        ]),
        "cell-email": T(({ value: E }) => [
          B("bdi", z1, ne(E), 1)
        ]),
        "cell-phone": T(({ value: E }) => [
          B("bdi", W1, ne(E || "—"), 1)
        ]),
        "cell-role": T(({ row: E }) => [
          E.id === "owner" ? (w(), K(v(al), {
            key: 0,
            tone: "info"
          }, {
            default: T(() => [
              xe(ne(n("مالک", "Owner")), 1)
            ]),
            _: 1
          })) : (w(), $("bdi", G1, ne(E.role || "—"), 1))
        ]),
        "cell-status": T(({ value: E }) => [
          j(v(al), {
            tone: l[E].tone
          }, {
            default: T(() => [
              xe(ne(l[E].label), 1)
            ]),
            _: 2
          }, 1032, ["tone"])
        ]),
        _: 1
      }, 8, ["error", "title", "locale", "columns", "load-page"]),
      j(wr, {
        modelValue: c.value,
        "onUpdate:modelValue": A[19] || (A[19] = (E) => c.value = E),
        title: ["profile", "details"].includes(y.value) ? n("نمایه کاربر", "User profile") : b[y.value][0],
        drawer: ""
      }, {
        default: T(() => [
          B("form", {
            novalidate: "",
            class: "owner-profile",
            onSubmit: Xe(U, ["prevent"])
          }, [
            y.value === "create" && !h.value.length && r.value ? (w(), K(v(Kr), {
              key: 0,
              dismissible: "",
              tone: "info",
              class: "role-help",
              onDismiss: A[3] || (A[3] = (E) => r.value = !1)
            }, {
              default: T(() => [
                j(je, {
                  name: "info",
                  size: 18
                }),
                B("span", null, ne(n(
                  "برای افزودن یا تأیید کاربر، ابتدا یک نقش قابل واگذاری در مدیریت دسترسی تعریف کنید.",
                  "Create an assignable IAM role to add or approve members."
                )), 1)
              ]),
              _: 1
            })) : te("", !0),
            y.value === "profile" || y.value === "details" ? (w(), $(ve, { key: 1 }, [
              B("div", Y1, [
                M.value ? (w(), $("img", {
                  key: 0,
                  src: "data:image/jpeg;base64," + M.value,
                  alt: ""
                }, null, 8, J1)) : (w(), $("span", X1, ne((d.value.name || d.value.email || "—")[0]), 1)),
                B("div", Z1, [
                  B("strong", null, [
                    B("bdi", null, ne(d.value.name || "—"), 1)
                  ]),
                  B("small", null, ne(d.value.role || "—"), 1)
                ]),
                y.value === "profile" ? (w(), K(Mi, {
                  key: 2,
                  kind: "switch",
                  modelValue: d.value.enabled,
                  "onUpdate:modelValue": A[4] || (A[4] = (E) => d.value.enabled = E),
                  disabled: u.value || !V.value,
                  "aria-label": n("وضعیت کاربر", "User status")
                }, {
                  default: T(() => [
                    xe(ne(l[d.value.status === "pending" ? "pending" : d.value.enabled ? "active" : "disabled"].label), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue", "disabled", "aria-label"])) : d.value.status ? (w(), K(v(al), {
                  key: 3,
                  tone: l[d.value.status].tone
                }, {
                  default: T(() => [
                    xe(ne(l[d.value.status].label), 1)
                  ]),
                  _: 1
                }, 8, ["tone"])) : te("", !0)
              ]),
              y.value === "details" ? (w(), $("dl", Q1, [
                B("dt", null, ne(n("ایمیل ورود", "Sign-in email")), 1),
                B("dd", null, [
                  B("bdi", eC, ne(d.value.email || "—"), 1)
                ]),
                B("dt", null, ne(n("شماره همراه", "Mobile")), 1),
                B("dd", null, [
                  B("bdi", tC, ne(d.value.phone || "—"), 1)
                ]),
                B("dt", null, ne(n("شناسه کاربر", "User ID")), 1),
                B("dd", null, [
                  B("bdi", nC, ne(d.value.id), 1)
                ])
              ])) : te("", !0)
            ], 64)) : y.value === "create" ? (w(), $(ve, { key: 2 }, [
              j(Ut, {
                modelValue: d.value.firstName,
                "onUpdate:modelValue": A[5] || (A[5] = (E) => d.value.firstName = E),
                label: n("نام", "First name"),
                required: "",
                maxlength: "90",
                autocomplete: "given-name"
              }, null, 8, ["modelValue", "label"]),
              j(Ut, {
                modelValue: d.value.lastName,
                "onUpdate:modelValue": A[6] || (A[6] = (E) => d.value.lastName = E),
                label: n("نام خانوادگی", "Last name"),
                required: "",
                maxlength: "90",
                autocomplete: "family-name"
              }, null, 8, ["modelValue", "label"]),
              j(Ut, {
                modelValue: d.value.email,
                "onUpdate:modelValue": A[7] || (A[7] = (E) => d.value.email = E),
                label: n("ایمیل", "Email"),
                type: "email",
                required: "",
                maxlength: "254",
                dir: "ltr",
                autocomplete: "email"
              }, null, 8, ["modelValue", "label"]),
              j(Ut, {
                modelValue: d.value.phone,
                "onUpdate:modelValue": A[8] || (A[8] = (E) => d.value.phone = E),
                label: n("شماره همراه", "Mobile"),
                type: "tel",
                required: "",
                maxlength: "11",
                dir: "ltr",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"])
            ], 64)) : (w(), $(ve, { key: 3 }, [
              B("bdi", null, ne(d.value.name || d.value.email), 1),
              B("small", null, ne(y.value === "approve" ? n(
                "با تأیید، ورود با نقش انتخابی ممکن می‌شود.",
                "Approval enables sign-in with this role."
              ) : n(
                "نشست‌های قبلی این کاربر بسته می‌شوند.",
                "Existing sessions will end."
              )), 1)
            ], 64)),
            q.value ? (w(), K(Di, {
              key: 4,
              modelValue: d.value.nextRole,
              "onUpdate:modelValue": A[9] || (A[9] = (E) => d.value.nextRole = E),
              options: h.value.filter(
                (E) => y.value !== "role" || E.value !== d.value.roleId
              ),
              "show-label": "",
              label: n("نقش", "Role"),
              grouped: !1,
              required: ""
            }, null, 8, ["modelValue", "options", "label"])) : te("", !0),
            y.value === "password" || y.value === "create" ? (w(), $(ve, { key: 5 }, [
              j(lu, {
                modelValue: d.value.password,
                "onUpdate:modelValue": A[10] || (A[10] = (E) => d.value.password = E),
                "show-label": n("نمایش رمز", "Show password"),
                label: n("رمز جدید", "New password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"]),
              j(lu, {
                modelValue: d.value.confirmation,
                "onUpdate:modelValue": A[11] || (A[11] = (E) => d.value.confirmation = E),
                "show-label": n("نمایش تکرار رمز", "Show confirmation"),
                label: n("تکرار رمز", "Confirm password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"])
            ], 64)) : te("", !0),
            y.value === "profile" ? (w(), $(ve, { key: 6 }, [
              j(Ut, {
                modelValue: d.value.name,
                "onUpdate:modelValue": A[12] || (A[12] = (E) => d.value.name = E),
                label: n("نام و نام خانوادگی", "Full name"),
                required: "",
                maxlength: "90",
                autocomplete: "name"
              }, null, 8, ["modelValue", "label"]),
              j(Ut, {
                modelValue: d.value.phone,
                "onUpdate:modelValue": A[13] || (A[13] = (E) => d.value.phone = E),
                label: n("شمارهٔ تماس", "Phone"),
                type: "tel",
                dir: "ltr",
                maxlength: "11",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"]),
              j(Ut, {
                modelValue: d.value.email,
                "onUpdate:modelValue": A[14] || (A[14] = (E) => d.value.email = E),
                label: n("ایمیل ورود", "Sign-in email"),
                readonly: "",
                dir: "ltr"
              }, null, 8, ["modelValue", "label"]),
              B("div", oC, [
                (w(), K(F0, {
                  key: d.value.id + s.value,
                  single: "",
                  automatic: "",
                  extensions: ".jpg,.jpeg,.png,.webp",
                  "max-m-b": 5,
                  upload: S
                })),
                M.value ? (w(), K(Qe, {
                  key: 0,
                  class: "remove-photo",
                  variant: "soft",
                  tone: v(Yn).delete.tone,
                  disabled: u.value || N.value,
                  size: "sm",
                  "icon-label": n("حذف تصویر", "Remove photo"),
                  onClick: A[15] || (A[15] = (E) => i.value = !0)
                }, {
                  icon: T(() => [
                    j(je, { name: "trash" })
                  ]),
                  _: 1
                }, 8, ["tone", "disabled", "icon-label"])) : te("", !0)
              ])
            ], 64)) : te("", !0),
            y.value !== "details" ? (w(), $("div", lC, [
              j(Qe, {
                type: "submit",
                disabled: N.value || q.value && !d.value.nextRole,
                tone: y.value === "profile" ? "success" : b[y.value][2],
                variant: y.value === "profile" ? "ghost" : "solid",
                busy: u.value
              }, {
                default: T(() => [
                  xe(ne(y.value === "profile" ? n("ذخیره", "Save") : b[y.value][0]), 1)
                ]),
                _: 1
              }, 8, ["disabled", "tone", "variant", "busy"]),
              j(Qe, {
                variant: "ghost",
                tone: y.value === "profile" ? "neutral" : "primary",
                disabled: u.value,
                onClick: A[16] || (A[16] = (E) => c.value = !1)
              }, {
                default: T(() => [
                  xe(ne(n("انصراف", "Cancel")), 1)
                ]),
                _: 1
              }, 8, ["tone", "disabled"])
            ])) : te("", !0)
          ], 32),
          j(wr, {
            modelValue: i.value,
            "onUpdate:modelValue": A[18] || (A[18] = (E) => i.value = E),
            title: n("تصویر نمایه حذف شود؟", "Remove profile photo?")
          }, {
            default: T(() => [
              B("div", rC, [
                j(Qe, {
                  variant: "ghost",
                  onClick: A[17] || (A[17] = (E) => i.value = !1)
                }, {
                  default: T(() => [
                    xe(ne(n("انصراف", "Cancel")), 1)
                  ]),
                  _: 1
                }),
                j(Qe, {
                  tone: v(Yn).delete.tone,
                  busy: u.value,
                  onClick: Q
                }, {
                  default: T(() => [
                    xe(ne(n("تأیید حذف", "Confirm removal")), 1)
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
}, iC = /* @__PURE__ */ Hd(aC, [["__scopeId", "data-v-597e018b"]]), sC = { class: "between" }, uC = { class: "row" }, cC = ["href"], dC = { class: "row" }, fC = ["aria-label", "aria-pressed"], pC = { class: "between catalog-top" }, vC = { key: 0 }, mC = ["aria-label", "aria-expanded"], hC = {
  __name: "Frame",
  props: /* @__PURE__ */ At({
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
  emits: /* @__PURE__ */ At(["toggle"], ["update:dark", "update:rail"]),
  setup(e) {
    const t = Bt(e, "dark"), n = Bt(e, "rail");
    return (o, l) => (w(), $(ve, null, [
      B("header", null, [
        B("div", sC, [
          B("div", uC, [
            B("a", {
              class: "brand",
              href: e.home
            }, ne(e.brand), 9, cC),
            l[2] || (l[2] = B("span", { class: "divider" }, null, -1)),
            B("strong", null, ne(e.title), 1),
            ae(o.$slots, "version")
          ]),
          B("div", dC, [
            ae(o.$slots, "actions"),
            B("button", {
              class: "icon outline",
              "aria-label": t.value ? e.lightLabel : e.darkLabel,
              "aria-pressed": t.value,
              onClick: l[0] || (l[0] = (r) => t.value = !t.value)
            }, [
              j(je, {
                name: t.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ], 8, fC)
          ])
        ])
      ]),
      B("div", {
        class: ot(["layout", { rail: n.value }])
      }, [
        B("aside", null, [
          B("div", pC, [
            n.value ? te("", !0) : (w(), $("b", vC, ne(e.menu), 1)),
            B("button", {
              "aria-label": n.value ? e.expandLabel : e.collapseLabel,
              "aria-expanded": !n.value,
              onClick: l[1] || (l[1] = (r) => {
                n.value = !n.value, o.$emit("toggle");
              })
            }, [
              j(je, {
                name: "panel-right",
                size: 18
              })
            ], 8, mC)
          ]),
          ae(o.$slots, "navigation")
        ]),
        B("main", null, [
          ae(o.$slots, "default")
        ])
      ], 2)
    ], 64));
  }
}, gC = ["disabled"], yC = ["aria-current", "aria-label", "title"], bC = { key: 0 }, wC = { key: 0 }, CC = ["href", "aria-current", "title", "aria-label"], _C = { key: 0 }, xC = { class: "heading" }, SC = { class: "between page-path" }, EC = ["title", "src"], kC = {
  __name: "Panel",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (S, M) => t ? S : M, o = n("مستندات توسعه", "Developer documentation"), l = n("پیشخوان", "Dashboard"), r = /* @__PURE__ */ Object.assign({
      "./modules/users/pages/users.vue": iC
    }), a = Array.from(
      document.querySelectorAll("template[data-page]"),
      ({ dataset: S }) => ({
        ...S,
        component: r["./modules/" + S.module + "/pages/" + S.page + ".vue"]
      })
    ).filter((S) => S.component), i = [...new Set(a.map((S) => S.group))], s = F(location.hash.slice(1)), c = F(""), u = F(null), d = {
      panel: n("رابط پنل", "Panel API"),
      service: n("سرویس مستقل", "Standalone API"),
      iam: n("ارتباط بین سرویس‌ها", "Service to service"),
      identity: n("راهنمای احراز هویت", "Authentication guide")
    };
    function p(S) {
      const M = S.currentTarget.contentDocument;
      if (!M) return;
      const Q = new URL(M.URL);
      c.value = Q.pathname === "/admin/docs/identity" && Q.searchParams.get("guide") === "auth" ? d.identity : d[M.documentElement.dataset.source] || d.panel;
    }
    function f(S) {
      S.preventDefault();
      const M = u.value;
      M && M.contentWindow.location.replace(M.src);
    }
    const m = () => {
      c.value = "", s.value = location.hash.slice(1);
    };
    window.addEventListener("hashchange", m), Pt(() => window.removeEventListener("hashchange", m));
    const h = P(() => s.value.endsWith("/scalar")), y = P(
      () => a.find((S) => S.page === s.value.replace(/\/scalar$/, ""))
    ), b = P(() => {
      var M;
      const S = (M = y.value) == null ? void 0 : M.moduleTitle;
      return S ? n("ماژول " + S, S + " module") : l;
    }), _ = P(() => {
      var S;
      return ((S = y.value) == null ? void 0 : S.title) ?? l;
    }), g = F(localStorage.getItem("admin-theme") === "dark"), C = F(!1), R = F(!1), q = Ld();
    Vt(() => {
      document.body.classList.toggle("dark", g.value), localStorage.setItem("admin-theme", g.value ? "dark" : "light");
    });
    async function V() {
      R.value = !0;
      try {
        const S = await fetch("/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
          body: "{}"
        });
        if (S.status === 204) return location.replace("/admin");
        q(await Vd(S) || Ya.logout);
      } catch {
        q(Ya.connection);
      }
      R.value = !1;
    }
    function N() {
      location.hash = y.value.page + (h.value ? "" : "/scalar");
    }
    return (S, M) => (w(), K(hC, {
      dark: g.value,
      "onUpdate:dark": M[0] || (M[0] = (Q) => g.value = Q),
      rail: C.value,
      "onUpdate:rail": M[1] || (M[1] = (Q) => C.value = Q),
      home: "/admin",
      brand: n("کاروانک", "Carvanak"),
      title: n("پنل مدیریت", "Administration"),
      menu: n("فهرست مدیریت", "Navigation"),
      "light-label": n("حالت روشن", "Light mode"),
      "dark-label": n("حالت تاریک", "Dark mode"),
      "expand-label": n("باز کردن فهرست", "Expand navigation"),
      "collapse-label": n("جمع کردن فهرست", "Collapse navigation")
    }, {
      actions: T(() => [
        B("button", {
          type: "button",
          class: "guide sign-out",
          disabled: R.value,
          onClick: V
        }, [
          j(je, { name: "log-out" }),
          xe(ne(n("خروج", "Sign out")), 1)
        ], 8, gC)
      ]),
      navigation: T(() => [
        B("nav", {
          class: ot(C.value ? "mini-nav" : "catalog-nav")
        }, [
          B("a", {
            href: "/admin",
            "aria-current": y.value ? void 0 : "page",
            "aria-label": v(l),
            title: v(l)
          }, [
            j(je, {
              name: "layout-dashboard",
              size: 17
            }),
            C.value ? te("", !0) : (w(), $("span", bC, ne(v(l)), 1))
          ], 8, yC),
          (w(), $(ve, null, Be(i, (Q) => (w(), $(ve, { key: Q }, [
            C.value ? te("", !0) : (w(), $("h3", wC, ne(Q), 1)),
            (w(!0), $(ve, null, Be(v(a).filter((U) => U.group === Q), (U) => (w(), $("a", {
              key: U.page,
              href: "#" + U.page,
              "aria-current": y.value === U ? "page" : void 0,
              title: U.title,
              "aria-label": U.title
            }, [
              j(je, {
                name: U.icon,
                size: 17
              }, null, 8, ["name"]),
              C.value ? te("", !0) : (w(), $("span", _C, ne(U.title), 1))
            ], 8, CC))), 128))
          ], 64))), 64))
        ], 2)
      ]),
      default: T(() => [
        B("div", xC, [
          B("h1", null, ne(b.value), 1)
        ]),
        B("div", SC, [
          j(v(Nd), {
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
          y.value ? (w(), K(Qe, {
            key: 0,
            size: "sm",
            tone: "info",
            variant: "soft",
            onClick: N
          }, {
            default: T(() => [
              xe(ne(h.value ? n("بازگشت", "Back") : v(o)), 1),
              j(je, {
                name: h.value ? "chevron-left" : "clipboard-list"
              }, null, 8, ["name"])
            ]),
            _: 1
          })) : te("", !0)
        ]),
        y.value ? (w(), $(ve, { key: 0 }, [
          h.value ? (w(), $("iframe", {
            key: 0,
            ref_key: "docsFrame",
            ref: u,
            onLoad: p,
            onScalarSource: p,
            title: v(o),
            src: "/admin/docs/" + encodeURIComponent(y.value.module) + "?panel=1&mode=" + (g.value ? "dark" : "light")
          }, null, 40, EC)) : (w(), K(Rr(y.value.component), {
            key: y.value.page
          }))
        ], 64)) : te("", !0)
      ]),
      _: 1
    }, 8, ["dark", "rail", "brand", "title", "menu", "light-label", "dark-label", "expand-label", "collapse-label"]));
  }
}, OC = /* @__PURE__ */ Hd(kC, [["__scopeId", "data-v-df52840a"]]);
Ev({ render: () => pt(u0, null, () => pt(OC)) }).mount(
  "#lab"
);
