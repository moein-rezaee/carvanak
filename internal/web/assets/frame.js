var Vp = Object.defineProperty;
var tu = (e) => {
  throw TypeError(e);
};
var Lp = (e, t, n) => t in e ? Vp(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var zt = (e, t, n) => Lp(e, typeof t != "symbol" ? t + "" : t, n), Np = (e, t, n) => t.has(e) || tu("Cannot " + n);
var yl = (e, t, n) => (Np(e, t, "read from private field"), n ? n.call(e) : t.get(e)), nu = (e, t, n) => t.has(e) ? tu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function cr(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Ve = {}, No = [], Yt = () => {
}, Pc = () => !1, zl = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ns = (e) => e.startsWith("onUpdate:"), Ye = Object.assign, os = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Bp = Object.prototype.hasOwnProperty, Ue = (e, t) => Bp.call(e, t), we = Array.isArray, Bo = (e) => al(e) === "[object Map]", xo = (e) => al(e) === "[object Set]", ou = (e) => al(e) === "[object Date]", jp = (e) => al(e) === "[object RegExp]", Se = (e) => typeof e == "function", nt = (e) => typeof e == "string", rn = (e) => typeof e == "symbol", Ge = (e) => e !== null && typeof e == "object", ls = (e) => (Ge(e) || Se(e)) && Se(e.then) && Se(e.catch), Ic = Object.prototype.toString, al = (e) => Ic.call(e), Up = (e) => al(e).slice(8, -1), dr = (e) => al(e) === "[object Object]", is = (e) => nt(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, jo = /* @__PURE__ */ cr(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), fr = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, Hp = /-\w/g, ft = fr(
  (e) => e.replace(Hp, (t) => t.slice(1).toUpperCase())
), Kp = /\B([A-Z])/g, Vt = fr(
  (e) => e.replace(Kp, "-$1").toLowerCase()
), Wl = fr((e) => e.charAt(0).toUpperCase() + e.slice(1)), Uo = fr(
  (e) => e ? `on${Wl(e)}` : ""
), $t = (e, t) => !Object.is(e, t), Ho = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Rc = (e, t, n, o = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: o,
    value: n
  });
}, $i = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, Fi = (e) => {
  const t = nt(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let lu;
const pr = () => lu || (lu = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {}), zp = "Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol", Wp = /* @__PURE__ */ cr(zp);
function Xt(e) {
  if (we(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const o = e[n], l = nt(o) ? Jp(o) : Xt(o);
      if (l)
        for (const i in l)
          t[i] = l[i];
    }
    return t;
  } else if (nt(e) || Ge(e))
    return e;
}
const Gp = /;(?![^(]*\))/g, Yp = /:([^]+)/, Xp = /\/\*[^]*?\*\//g;
function Jp(e) {
  const t = {};
  return e.replace(Xp, "").split(Gp).forEach((n) => {
    if (n) {
      const o = n.split(Yp);
      o.length > 1 && (t[o[0].trim()] = o[1].trim());
    }
  }), t;
}
function it(e) {
  let t = "";
  if (nt(e))
    t = e;
  else if (we(e))
    for (let n = 0; n < e.length; n++) {
      const o = it(e[n]);
      o && (t += o + " ");
    }
  else if (Ge(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function yn(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !nt(t) && (e.class = it(t)), n && (e.style = Xt(n)), e;
}
const Zp = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Qp = /* @__PURE__ */ cr(Zp);
function $c(e) {
  return !!e || e === "";
}
function ev(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let o = 0; n && o < e.length; o++)
    n = eo(e[o], t[o]);
  return n;
}
function eo(e, t) {
  if (e === t) return !0;
  let n = ou(e), o = ou(t);
  if (n || o)
    return n && o ? e.getTime() === t.getTime() : !1;
  if (n = rn(e), o = rn(t), n || o)
    return e === t;
  if (n = we(e), o = we(t), n || o)
    return n && o ? ev(e, t) : !1;
  if (n = Ge(e), o = Ge(t), n || o) {
    if (!n || !o)
      return !1;
    const l = Object.keys(e).length, i = Object.keys(t).length;
    if (l !== i)
      return !1;
    for (const r in e) {
      const a = e.hasOwnProperty(r), s = t.hasOwnProperty(r);
      if (a && !s || !a && s || !eo(e[r], t[r]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function vr(e, t) {
  return e.findIndex((n) => eo(n, t));
}
const Fc = (e) => !!(e && e.__v_isRef === !0), G = (e) => nt(e) ? e : e == null ? "" : we(e) || Ge(e) && (e.toString === Ic || !Se(e.toString)) ? Fc(e) ? G(e.value) : JSON.stringify(e, Mc, 2) : String(e), Mc = (e, t) => Fc(t) ? Mc(e, t.value) : Bo(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [o, l], i) => (n[Hr(o, i) + " =>"] = l, n),
    {}
  )
} : xo(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Hr(n))
} : rn(t) ? Hr(t) : Ge(t) && !we(t) && !dr(t) ? String(t) : t, Hr = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    rn(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
function tv(e) {
  return e == null ? "initial" : typeof e == "string" ? e === "" ? " " : e : String(e);
}
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let St;
class rs {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = St, !t && St && (this.index = (St.scopes || (St.scopes = [])).push(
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
      const n = St;
      try {
        return St = this, t();
      } finally {
        St = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = St, St = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (St = this.prevScope, this.prevScope = void 0);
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
function as(e) {
  return new rs(e);
}
function ko() {
  return St;
}
function So(e, t = !1) {
  St && St.cleanups.push(e);
}
let Qe;
const Kr = /* @__PURE__ */ new WeakSet();
class Fl {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, St && St.active && St.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Kr.has(this) && (Kr.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || qc(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, iu(this), Vc(this);
    const t = Qe, n = ln;
    Qe = this, ln = !0;
    try {
      return this.fn();
    } finally {
      Lc(this), Qe = t, ln = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        cs(t);
      this.deps = this.depsTail = void 0, iu(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Kr.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    wa(this) && this.run();
  }
  get dirty() {
    return wa(this);
  }
}
let Dc = 0, Ol, Al;
function qc(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Al, Al = e;
    return;
  }
  e.next = Ol, Ol = e;
}
function ss() {
  Dc++;
}
function us() {
  if (--Dc > 0)
    return;
  if (Al) {
    let t = Al;
    for (Al = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Ol; ) {
    let t = Ol;
    for (Ol = void 0; t; ) {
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
function Vc(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Lc(e) {
  let t, n = e.depsTail, o = n;
  for (; o; ) {
    const l = o.prevDep;
    o.version === -1 ? (o === n && (n = l), cs(o), nv(o)) : t = o, o.dep.activeLink = o.prevActiveLink, o.prevActiveLink = void 0, o = l;
  }
  e.deps = t, e.depsTail = n;
}
function wa(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Nc(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Nc(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ml) || (e.globalVersion = Ml, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !wa(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Qe, o = ln;
  Qe = e, ln = !0;
  try {
    Vc(e);
    const l = e.fn(e._value);
    (t.version === 0 || $t(l, e._value)) && (e.flags |= 128, e._value = l, t.version++);
  } catch (l) {
    throw t.version++, l;
  } finally {
    Qe = n, ln = o, Lc(e), e.flags &= -3;
  }
}
function cs(e, t = !1) {
  const { dep: n, prevSub: o, nextSub: l } = e;
  if (o && (o.nextSub = l, e.prevSub = void 0), l && (l.prevSub = o, e.nextSub = void 0), n.subs === e && (n.subs = o, !o && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      cs(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function nv(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
function ov(e, t) {
  e.effect instanceof Fl && (e = e.effect.fn);
  const n = new Fl(e);
  t && Ye(n, t);
  try {
    n.run();
  } catch (l) {
    throw n.stop(), l;
  }
  const o = n.run.bind(n);
  return o.effect = n, o;
}
function lv(e) {
  e.effect.stop();
}
let ln = !0;
const Bc = [];
function Pn() {
  Bc.push(ln), ln = !1;
}
function In() {
  const e = Bc.pop();
  ln = e === void 0 ? !0 : e;
}
function iu(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = Qe;
    Qe = void 0;
    try {
      t();
    } finally {
      Qe = n;
    }
  }
}
let Ml = 0;
class iv {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class hr {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Qe || !ln || Qe === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Qe)
      n = this.activeLink = new iv(Qe, this), Qe.deps ? (n.prevDep = Qe.depsTail, Qe.depsTail.nextDep = n, Qe.depsTail = n) : Qe.deps = Qe.depsTail = n, jc(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const o = n.nextDep;
      o.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = o), n.prevDep = Qe.depsTail, n.nextDep = void 0, Qe.depsTail.nextDep = n, Qe.depsTail = n, Qe.deps === n && (Qe.deps = o);
    }
    return n;
  }
  trigger(t) {
    this.version++, Ml++, this.notify(t);
  }
  notify(t) {
    ss();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      us();
    }
  }
}
function jc(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let o = t.deps; o; o = o.nextDep)
        jc(o);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Mi = /* @__PURE__ */ new WeakMap(), co = Symbol(
  ""
), Ca = Symbol(
  ""
), Dl = Symbol(
  ""
);
function Et(e, t, n) {
  if (ln && Qe) {
    let o = Mi.get(e);
    o || Mi.set(e, o = /* @__PURE__ */ new Map());
    let l = o.get(n);
    l || (o.set(n, l = new hr()), l.map = o, l.key = n), l.track();
  }
}
function Sn(e, t, n, o, l, i) {
  const r = Mi.get(e);
  if (!r) {
    Ml++;
    return;
  }
  const a = (s) => {
    s && s.trigger();
  };
  if (ss(), t === "clear")
    r.forEach(a);
  else {
    const s = we(e), c = s && is(n);
    if (s && n === "length") {
      const u = Number(o);
      r.forEach((d, h) => {
        (h === "length" || h === Dl || !rn(h) && h >= u) && a(d);
      });
    } else
      switch ((n !== void 0 || r.has(void 0)) && a(r.get(n)), c && a(r.get(Dl)), t) {
        case "add":
          s ? c && a(r.get("length")) : (a(r.get(co)), Bo(e) && a(r.get(Ca)));
          break;
        case "delete":
          s || (a(r.get(co)), Bo(e) && a(r.get(Ca)));
          break;
        case "set":
          Bo(e) && a(r.get(co));
          break;
      }
  }
  us();
}
function rv(e, t) {
  const n = Mi.get(e);
  return n && n.get(t);
}
function Io(e) {
  const t = Fe(e);
  return t === e ? t : (Et(t, "iterate", Dl), Bt(e) ? t : t.map(mt));
}
function mr(e) {
  return Et(e = Fe(e), "iterate", Dl), e;
}
const av = {
  __proto__: null,
  [Symbol.iterator]() {
    return zr(this, Symbol.iterator, mt);
  },
  concat(...e) {
    return Io(this).concat(
      ...e.map((t) => we(t) ? Io(t) : t)
    );
  },
  entries() {
    return zr(this, "entries", (e) => (e[1] = mt(e[1]), e));
  },
  every(e, t) {
    return wn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return wn(this, "filter", e, t, (n) => n.map(mt), arguments);
  },
  find(e, t) {
    return wn(this, "find", e, t, mt, arguments);
  },
  findIndex(e, t) {
    return wn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return wn(this, "findLast", e, t, mt, arguments);
  },
  findLastIndex(e, t) {
    return wn(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return wn(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Wr(this, "includes", e);
  },
  indexOf(...e) {
    return Wr(this, "indexOf", e);
  },
  join(e) {
    return Io(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Wr(this, "lastIndexOf", e);
  },
  map(e, t) {
    return wn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return bl(this, "pop");
  },
  push(...e) {
    return bl(this, "push", e);
  },
  reduce(e, ...t) {
    return ru(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return ru(this, "reduceRight", e, t);
  },
  shift() {
    return bl(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return wn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return bl(this, "splice", e);
  },
  toReversed() {
    return Io(this).toReversed();
  },
  toSorted(e) {
    return Io(this).toSorted(e);
  },
  toSpliced(...e) {
    return Io(this).toSpliced(...e);
  },
  unshift(...e) {
    return bl(this, "unshift", e);
  },
  values() {
    return zr(this, "values", mt);
  }
};
function zr(e, t, n) {
  const o = mr(e), l = o[t]();
  return o !== e && !Bt(e) && (l._next = l.next, l.next = () => {
    const i = l._next();
    return i.done || (i.value = n(i.value)), i;
  }), l;
}
const sv = Array.prototype;
function wn(e, t, n, o, l, i) {
  const r = mr(e), a = r !== e && !Bt(e), s = r[t];
  if (s !== sv[t]) {
    const d = s.apply(e, i);
    return a ? mt(d) : d;
  }
  let c = n;
  r !== e && (a ? c = function(d, h) {
    return n.call(this, mt(d), h, e);
  } : n.length > 2 && (c = function(d, h) {
    return n.call(this, d, h, e);
  }));
  const u = s.call(r, c, o);
  return a && l ? l(u) : u;
}
function ru(e, t, n, o) {
  const l = mr(e);
  let i = n;
  return l !== e && (Bt(e) ? n.length > 3 && (i = function(r, a, s) {
    return n.call(this, r, a, s, e);
  }) : i = function(r, a, s) {
    return n.call(this, r, mt(a), s, e);
  }), l[t](i, ...o);
}
function Wr(e, t, n) {
  const o = Fe(e);
  Et(o, "iterate", Dl);
  const l = o[t](...n);
  return (l === -1 || l === !1) && br(n[0]) ? (n[0] = Fe(n[0]), o[t](...n)) : l;
}
function bl(e, t, n = []) {
  Pn(), ss();
  const o = Fe(e)[t].apply(e, n);
  return us(), In(), o;
}
const uv = /* @__PURE__ */ cr("__proto__,__v_isRef,__isVue"), Uc = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(rn)
);
function cv(e) {
  rn(e) || (e = String(e));
  const t = Fe(this);
  return Et(t, "has", e), t.hasOwnProperty(e);
}
class Hc {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, o) {
    if (n === "__v_skip") return t.__v_skip;
    const l = this._isReadonly, i = this._isShallow;
    if (n === "__v_isReactive")
      return !l;
    if (n === "__v_isReadonly")
      return l;
    if (n === "__v_isShallow")
      return i;
    if (n === "__v_raw")
      return o === (l ? i ? Xc : Yc : i ? Gc : Wc).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(o) ? t : void 0;
    const r = we(t);
    if (!l) {
      let s;
      if (r && (s = av[n]))
        return s;
      if (n === "hasOwnProperty")
        return cv;
    }
    const a = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      at(t) ? t : o
    );
    if ((rn(n) ? Uc.has(n) : uv(n)) || (l || Et(t, "get", n), i))
      return a;
    if (at(a)) {
      const s = r && is(n) ? a : a.value;
      return l && Ge(s) ? Di(s) : s;
    }
    return Ge(a) ? l ? Di(a) : Dn(a) : a;
  }
}
class Kc extends Hc {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, o, l) {
    let i = t[n];
    if (!this._isShallow) {
      const s = Rn(i);
      if (!Bt(o) && !Rn(o) && (i = Fe(i), o = Fe(o)), !we(t) && at(i) && !at(o))
        return s || (i.value = o), !0;
    }
    const r = we(t) && is(n) ? Number(n) < t.length : Ue(t, n), a = Reflect.set(
      t,
      n,
      o,
      at(t) ? t : l
    );
    return t === Fe(l) && (r ? $t(o, i) && Sn(t, "set", n, o) : Sn(t, "add", n, o)), a;
  }
  deleteProperty(t, n) {
    const o = Ue(t, n);
    t[n];
    const l = Reflect.deleteProperty(t, n);
    return l && o && Sn(t, "delete", n, void 0), l;
  }
  has(t, n) {
    const o = Reflect.has(t, n);
    return (!rn(n) || !Uc.has(n)) && Et(t, "has", n), o;
  }
  ownKeys(t) {
    return Et(
      t,
      "iterate",
      we(t) ? "length" : co
    ), Reflect.ownKeys(t);
  }
}
class zc extends Hc {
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
const dv = /* @__PURE__ */ new Kc(), fv = /* @__PURE__ */ new zc(), pv = /* @__PURE__ */ new Kc(!0), vv = /* @__PURE__ */ new zc(!0), xa = (e) => e, ni = (e) => Reflect.getPrototypeOf(e);
function hv(e, t, n) {
  return function(...o) {
    const l = this.__v_raw, i = Fe(l), r = Bo(i), a = e === "entries" || e === Symbol.iterator && r, s = e === "keys" && r, c = l[e](...o), u = n ? xa : t ? Vi : mt;
    return !t && Et(
      i,
      "iterate",
      s ? Ca : co
    ), {
      // iterator protocol
      next() {
        const { value: d, done: h } = c.next();
        return h ? { value: d, done: h } : {
          value: a ? [u(d[0]), u(d[1])] : u(d),
          done: h
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function oi(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function mv(e, t) {
  const n = {
    get(l) {
      const i = this.__v_raw, r = Fe(i), a = Fe(l);
      e || ($t(l, a) && Et(r, "get", l), Et(r, "get", a));
      const { has: s } = ni(r), c = t ? xa : e ? Vi : mt;
      if (s.call(r, l))
        return c(i.get(l));
      if (s.call(r, a))
        return c(i.get(a));
      i !== r && i.get(l);
    },
    get size() {
      const l = this.__v_raw;
      return !e && Et(Fe(l), "iterate", co), l.size;
    },
    has(l) {
      const i = this.__v_raw, r = Fe(i), a = Fe(l);
      return e || ($t(l, a) && Et(r, "has", l), Et(r, "has", a)), l === a ? i.has(l) : i.has(l) || i.has(a);
    },
    forEach(l, i) {
      const r = this, a = r.__v_raw, s = Fe(a), c = t ? xa : e ? Vi : mt;
      return !e && Et(s, "iterate", co), a.forEach((u, d) => l.call(i, c(u), c(d), r));
    }
  };
  return Ye(
    n,
    e ? {
      add: oi("add"),
      set: oi("set"),
      delete: oi("delete"),
      clear: oi("clear")
    } : {
      add(l) {
        !t && !Bt(l) && !Rn(l) && (l = Fe(l));
        const i = Fe(this);
        return ni(i).has.call(i, l) || (i.add(l), Sn(i, "add", l, l)), this;
      },
      set(l, i) {
        !t && !Bt(i) && !Rn(i) && (i = Fe(i));
        const r = Fe(this), { has: a, get: s } = ni(r);
        let c = a.call(r, l);
        c || (l = Fe(l), c = a.call(r, l));
        const u = s.call(r, l);
        return r.set(l, i), c ? $t(i, u) && Sn(r, "set", l, i) : Sn(r, "add", l, i), this;
      },
      delete(l) {
        const i = Fe(this), { has: r, get: a } = ni(i);
        let s = r.call(i, l);
        s || (l = Fe(l), s = r.call(i, l)), a && a.call(i, l);
        const c = i.delete(l);
        return s && Sn(i, "delete", l, void 0), c;
      },
      clear() {
        const l = Fe(this), i = l.size !== 0, r = l.clear();
        return i && Sn(
          l,
          "clear",
          void 0,
          void 0
        ), r;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((l) => {
    n[l] = hv(l, e, t);
  }), n;
}
function gr(e, t) {
  const n = mv(e, t);
  return (o, l, i) => l === "__v_isReactive" ? !e : l === "__v_isReadonly" ? e : l === "__v_raw" ? o : Reflect.get(
    Ue(n, l) && l in o ? n : o,
    l,
    i
  );
}
const gv = {
  get: /* @__PURE__ */ gr(!1, !1)
}, yv = {
  get: /* @__PURE__ */ gr(!1, !0)
}, bv = {
  get: /* @__PURE__ */ gr(!0, !1)
}, _v = {
  get: /* @__PURE__ */ gr(!0, !0)
}, Wc = /* @__PURE__ */ new WeakMap(), Gc = /* @__PURE__ */ new WeakMap(), Yc = /* @__PURE__ */ new WeakMap(), Xc = /* @__PURE__ */ new WeakMap();
function wv(e) {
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
function Cv(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : wv(Up(e));
}
function Dn(e) {
  return Rn(e) ? e : yr(
    e,
    !1,
    dv,
    gv,
    Wc
  );
}
function ds(e) {
  return yr(
    e,
    !1,
    pv,
    yv,
    Gc
  );
}
function Di(e) {
  return yr(
    e,
    !0,
    fv,
    bv,
    Yc
  );
}
function xn(e) {
  return yr(
    e,
    !0,
    vv,
    _v,
    Xc
  );
}
function yr(e, t, n, o, l) {
  if (!Ge(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = Cv(e);
  if (i === 0)
    return e;
  const r = l.get(e);
  if (r)
    return r;
  const a = new Proxy(
    e,
    i === 2 ? o : n
  );
  return l.set(e, a), a;
}
function pn(e) {
  return Rn(e) ? pn(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Rn(e) {
  return !!(e && e.__v_isReadonly);
}
function Bt(e) {
  return !!(e && e.__v_isShallow);
}
function br(e) {
  return e ? !!e.__v_raw : !1;
}
function Fe(e) {
  const t = e && e.__v_raw;
  return t ? Fe(t) : e;
}
function qi(e) {
  return !Ue(e, "__v_skip") && Object.isExtensible(e) && Rc(e, "__v_skip", !0), e;
}
const mt = (e) => Ge(e) ? Dn(e) : e, Vi = (e) => Ge(e) ? Di(e) : e;
function at(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function q(e) {
  return Jc(e, !1);
}
function st(e) {
  return Jc(e, !0);
}
function Jc(e, t) {
  return at(e) ? e : new xv(e, t);
}
class xv {
  constructor(t, n) {
    this.dep = new hr(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Fe(t), this._value = n ? t : mt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, o = this.__v_isShallow || Bt(t) || Rn(t);
    t = o ? t : Fe(t), $t(t, n) && (this._rawValue = t, this._value = o ? t : mt(t), this.dep.trigger());
  }
}
function Zc(e) {
  e.dep && e.dep.trigger();
}
function m(e) {
  return at(e) ? e.value : e;
}
function tt(e) {
  return Se(e) ? e() : m(e);
}
const kv = {
  get: (e, t, n) => t === "__v_raw" ? e : m(Reflect.get(e, t, n)),
  set: (e, t, n, o) => {
    const l = e[t];
    return at(l) && !at(n) ? (l.value = n, !0) : Reflect.set(e, t, n, o);
  }
};
function fs(e) {
  return pn(e) ? e : new Proxy(e, kv);
}
class Sv {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new hr(), { get: o, set: l } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = o, this._set = l;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function ps(e) {
  return new Sv(e);
}
function tn(e) {
  const t = we(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = Qc(e, n);
  return t;
}
class Ev {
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
    return rv(Fe(this._object), this._key);
  }
}
class Ov {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
function vs(e, t, n) {
  return at(e) ? e : Se(e) ? new Ov(e) : Ge(e) && arguments.length > 1 ? Qc(e, t, n) : q(e);
}
function Qc(e, t, n) {
  const o = e[t];
  return at(o) ? o : new Ev(e, t, n);
}
class Av {
  constructor(t, n, o) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new hr(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ml - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = o;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Qe !== this)
      return qc(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Nc(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Tv(e, t, n = !1) {
  let o, l;
  return Se(e) ? o = e : (o = e.get, l = e.set), new Av(o, l, n);
}
const Pv = {
  GET: "get",
  HAS: "has",
  ITERATE: "iterate"
}, Iv = {
  SET: "set",
  ADD: "add",
  DELETE: "delete",
  CLEAR: "clear"
}, li = {}, Li = /* @__PURE__ */ new WeakMap();
let Hn;
function Rv() {
  return Hn;
}
function ed(e, t = !1, n = Hn) {
  if (n) {
    let o = Li.get(n);
    o || Li.set(n, o = []), o.push(e);
  }
}
function $v(e, t, n = Ve) {
  const { immediate: o, deep: l, once: i, scheduler: r, augmentJob: a, call: s } = n, c = (g) => l ? g : Bt(g) || l === !1 || l === 0 ? En(g, 1) : En(g);
  let u, d, h, p, v = !1, y = !1;
  if (at(e) ? (d = () => e.value, v = Bt(e)) : pn(e) ? (d = () => c(e), v = !0) : we(e) ? (y = !0, v = e.some((g) => pn(g) || Bt(g)), d = () => e.map((g) => {
    if (at(g))
      return g.value;
    if (pn(g))
      return c(g);
    if (Se(g))
      return s ? s(g, 2) : g();
  })) : Se(e) ? t ? d = s ? () => s(e, 2) : e : d = () => {
    if (h) {
      Pn();
      try {
        h();
      } finally {
        In();
      }
    }
    const g = Hn;
    Hn = u;
    try {
      return s ? s(e, 3, [p]) : e(p);
    } finally {
      Hn = g;
    }
  } : d = Yt, t && l) {
    const g = d, S = l === !0 ? 1 / 0 : l;
    d = () => En(g(), S);
  }
  const w = ko(), _ = () => {
    u.stop(), w && w.active && os(w.effects, u);
  };
  if (i && t) {
    const g = t;
    t = (...S) => {
      g(...S), _();
    };
  }
  let b = y ? new Array(e.length).fill(li) : li;
  const f = (g) => {
    if (!(!(u.flags & 1) || !u.dirty && !g))
      if (t) {
        const S = u.run();
        if (l || v || (y ? S.some((O, R) => $t(O, b[R])) : $t(S, b))) {
          h && h();
          const O = Hn;
          Hn = u;
          try {
            const R = [
              S,
              // pass undefined as the old value when it's changed for the first time
              b === li ? void 0 : y && b[0] === li ? [] : b,
              p
            ];
            b = S, s ? s(t, 3, R) : (
              // @ts-expect-error
              t(...R)
            );
          } finally {
            Hn = O;
          }
        }
      } else
        u.run();
  };
  return a && a(f), u = new Fl(d), u.scheduler = r ? () => r(f, !1) : f, p = (g) => ed(g, !1, u), h = u.onStop = () => {
    const g = Li.get(u);
    if (g) {
      if (s)
        s(g, 4);
      else
        for (const S of g) S();
      Li.delete(u);
    }
  }, t ? o ? f(!0) : b = u.run() : r ? r(f.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function En(e, t = 1 / 0, n) {
  if (t <= 0 || !Ge(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, at(e))
    En(e.value, t, n);
  else if (we(e))
    for (let o = 0; o < e.length; o++)
      En(e[o], t, n);
  else if (xo(e) || Bo(e))
    e.forEach((o) => {
      En(o, t, n);
    });
  else if (dr(e)) {
    for (const o in e)
      En(e[o], t, n);
    for (const o of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, o) && En(e[o], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
const td = [];
function Fv(e) {
  td.push(e);
}
function Mv() {
  td.pop();
}
function Dv(e, t) {
}
const qv = {
  SETUP_FUNCTION: 0,
  0: "SETUP_FUNCTION",
  RENDER_FUNCTION: 1,
  1: "RENDER_FUNCTION",
  NATIVE_EVENT_HANDLER: 5,
  5: "NATIVE_EVENT_HANDLER",
  COMPONENT_EVENT_HANDLER: 6,
  6: "COMPONENT_EVENT_HANDLER",
  VNODE_HOOK: 7,
  7: "VNODE_HOOK",
  DIRECTIVE_HOOK: 8,
  8: "DIRECTIVE_HOOK",
  TRANSITION_HOOK: 9,
  9: "TRANSITION_HOOK",
  APP_ERROR_HANDLER: 10,
  10: "APP_ERROR_HANDLER",
  APP_WARN_HANDLER: 11,
  11: "APP_WARN_HANDLER",
  FUNCTION_REF: 12,
  12: "FUNCTION_REF",
  ASYNC_COMPONENT_LOADER: 13,
  13: "ASYNC_COMPONENT_LOADER",
  SCHEDULER: 14,
  14: "SCHEDULER",
  COMPONENT_UPDATE: 15,
  15: "COMPONENT_UPDATE",
  APP_UNMOUNT_CLEANUP: 16,
  16: "APP_UNMOUNT_CLEANUP"
}, Vv = {
  sp: "serverPrefetch hook",
  bc: "beforeCreate hook",
  c: "created hook",
  bm: "beforeMount hook",
  m: "mounted hook",
  bu: "beforeUpdate hook",
  u: "updated",
  bum: "beforeUnmount hook",
  um: "unmounted hook",
  a: "activated hook",
  da: "deactivated hook",
  ec: "errorCaptured hook",
  rtc: "renderTracked hook",
  rtg: "renderTriggered hook",
  0: "setup function",
  1: "render function",
  2: "watcher getter",
  3: "watcher callback",
  4: "watcher cleanup function",
  5: "native event handler",
  6: "component event handler",
  7: "vnode hook",
  8: "directive hook",
  9: "transition hook",
  10: "app errorHandler",
  11: "app warnHandler",
  12: "ref function",
  13: "async component loader",
  14: "scheduler flush",
  15: "component update",
  16: "app unmount cleanup function"
};
function sl(e, t, n, o) {
  try {
    return o ? e(...o) : e();
  } catch (l) {
    Eo(l, t, n);
  }
}
function Qt(e, t, n, o) {
  if (Se(e)) {
    const l = sl(e, t, n, o);
    return l && ls(l) && l.catch((i) => {
      Eo(i, t, n);
    }), l;
  }
  if (we(e)) {
    const l = [];
    for (let i = 0; i < e.length; i++)
      l.push(Qt(e[i], t, n, o));
    return l;
  }
}
function Eo(e, t, n, o = !0) {
  const l = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: r } = t && t.appContext.config || Ve;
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
    if (i) {
      Pn(), sl(i, null, 10, [
        e,
        s,
        c
      ]), In();
      return;
    }
  }
  Lv(e, n, l, o, r);
}
function Lv(e, t, n, o = !0, l = !1) {
  if (l)
    throw e;
  console.error(e);
}
const Ft = [];
let dn = -1;
const Ko = [];
let Kn = null, Mo = 0;
const nd = /* @__PURE__ */ Promise.resolve();
let Ni = null;
function Ke(e) {
  const t = Ni || nd;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Nv(e) {
  let t = dn + 1, n = Ft.length;
  for (; t < n; ) {
    const o = t + n >>> 1, l = Ft[o], i = Vl(l);
    i < e || i === e && l.flags & 2 ? t = o + 1 : n = o;
  }
  return t;
}
function hs(e) {
  if (!(e.flags & 1)) {
    const t = Vl(e), n = Ft[Ft.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Vl(n) ? Ft.push(e) : Ft.splice(Nv(t), 0, e), e.flags |= 1, od();
  }
}
function od() {
  Ni || (Ni = nd.then(ld));
}
function ql(e) {
  we(e) ? Ko.push(...e) : Kn && e.id === -1 ? Kn.splice(Mo + 1, 0, e) : e.flags & 1 || (Ko.push(e), e.flags |= 1), od();
}
function au(e, t, n = dn + 1) {
  for (; n < Ft.length; n++) {
    const o = Ft[n];
    if (o && o.flags & 2) {
      if (e && o.id !== e.uid)
        continue;
      Ft.splice(n, 1), n--, o.flags & 4 && (o.flags &= -2), o(), o.flags & 4 || (o.flags &= -2);
    }
  }
}
function Bi(e) {
  if (Ko.length) {
    const t = [...new Set(Ko)].sort(
      (n, o) => Vl(n) - Vl(o)
    );
    if (Ko.length = 0, Kn) {
      Kn.push(...t);
      return;
    }
    for (Kn = t, Mo = 0; Mo < Kn.length; Mo++) {
      const n = Kn[Mo];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    Kn = null, Mo = 0;
  }
}
const Vl = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function ld(e) {
  try {
    for (dn = 0; dn < Ft.length; dn++) {
      const t = Ft[dn];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), sl(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; dn < Ft.length; dn++) {
      const t = Ft[dn];
      t && (t.flags &= -2);
    }
    dn = -1, Ft.length = 0, Bi(), Ni = null, (Ft.length || Ko.length) && ld();
  }
}
let Do, ii = [];
function id(e, t) {
  var n, o;
  Do = e, Do ? (Do.enabled = !0, ii.forEach(({ event: l, args: i }) => Do.emit(l, ...i)), ii = []) : /* handle late devtools injection - only do this if we are in an actual */ /* browser environment to avoid the timer handle stalling test runner exit */ /* (#4815) */ typeof window < "u" && // some envs mock window but not fully
  window.HTMLElement && // also exclude jsdom
  // eslint-disable-next-line no-restricted-syntax
  !((o = (n = window.navigator) == null ? void 0 : n.userAgent) != null && o.includes("jsdom")) ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((i) => {
    id(i, t);
  }), setTimeout(() => {
    Do || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, ii = []);
  }, 3e3)) : ii = [];
}
let yt = null, _r = null;
function Ll(e) {
  const t = yt;
  return yt = e, _r = e && e.type.__scopeId || null, t;
}
function Bv(e) {
  _r = e;
}
function jv() {
  _r = null;
}
const Uv = (e) => T;
function T(e, t = yt, n) {
  if (!t || e._n)
    return e;
  const o = (...l) => {
    o._d && jl(-1);
    const i = Ll(t);
    let r;
    try {
      r = e(...l);
    } finally {
      Ll(i), o._d && jl(1);
    }
    return r;
  };
  return o._n = !0, o._c = !0, o._d = !0, o;
}
function Ot(e, t) {
  if (yt === null)
    return e;
  const n = Ql(yt), o = e.dirs || (e.dirs = []);
  for (let l = 0; l < t.length; l++) {
    let [i, r, a, s = Ve] = t[l];
    i && (Se(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && En(r), o.push({
      dir: i,
      instance: n,
      value: r,
      oldValue: void 0,
      arg: a,
      modifiers: s
    }));
  }
  return e;
}
function fn(e, t, n, o) {
  const l = e.dirs, i = t && t.dirs;
  for (let r = 0; r < l.length; r++) {
    const a = l[r];
    i && (a.oldValue = i[r].value);
    let s = a.dir[o];
    s && (Pn(), Qt(s, n, 8, [
      e.el,
      a,
      e,
      t
    ]), In());
  }
}
const rd = Symbol("_vte"), ad = (e) => e.__isTeleport, Tl = (e) => e && (e.disabled || e.disabled === ""), su = (e) => e && (e.defer || e.defer === ""), uu = (e) => typeof SVGElement < "u" && e instanceof SVGElement, cu = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, ka = (e, t) => {
  const n = e && e.to;
  return nt(n) ? t ? t(n) : null : n;
}, sd = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, o, l, i, r, a, s, c) {
    const {
      mc: u,
      pc: d,
      pbc: h,
      o: { insert: p, querySelector: v, createText: y, createComment: w }
    } = c, _ = Tl(t.props);
    let { shapeFlag: b, children: f, dynamicChildren: g } = t;
    if (e == null) {
      const S = t.el = y(""), O = t.anchor = y("");
      p(S, n, o), p(O, n, o);
      const R = (x, E) => {
        b & 16 && u(
          f,
          x,
          E,
          l,
          i,
          r,
          a,
          s
        );
      }, V = () => {
        const x = t.target = ka(t.props, v), E = ud(x, t, y, p);
        x && (r !== "svg" && uu(x) ? r = "svg" : r !== "mathml" && cu(x) && (r = "mathml"), l && l.isCE && (l.ce._teleportTargets || (l.ce._teleportTargets = /* @__PURE__ */ new Set())).add(x), _ || (R(x, E), xi(t, !1)));
      };
      _ && (R(n, O), xi(t, !0)), su(t.props) ? (t.el.__isMounted = !1, dt(() => {
        V(), delete t.el.__isMounted;
      }, i)) : V();
    } else {
      if (su(t.props) && e.el.__isMounted === !1) {
        dt(() => {
          sd.process(
            e,
            t,
            n,
            o,
            l,
            i,
            r,
            a,
            s,
            c
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const S = t.anchor = e.anchor, O = t.target = e.target, R = t.targetAnchor = e.targetAnchor, V = Tl(e.props), x = V ? n : O, E = V ? S : R;
      if (r === "svg" || uu(O) ? r = "svg" : (r === "mathml" || cu(O)) && (r = "mathml"), g ? (h(
        e.dynamicChildren,
        g,
        x,
        l,
        i,
        r,
        a
      ), Es(e, t, !0)) : s || d(
        e,
        t,
        x,
        E,
        l,
        i,
        r,
        a,
        !1
      ), _)
        V ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : ri(
          t,
          n,
          S,
          c,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const A = t.target = ka(
          t.props,
          v
        );
        A && ri(
          t,
          A,
          null,
          c,
          0
        );
      } else V && ri(
        t,
        O,
        R,
        c,
        1
      );
      xi(t, _);
    }
  },
  remove(e, t, n, { um: o, o: { remove: l } }, i) {
    const {
      shapeFlag: r,
      children: a,
      anchor: s,
      targetStart: c,
      targetAnchor: u,
      target: d,
      props: h
    } = e;
    if (d && (l(c), l(u)), i && l(s), r & 16) {
      const p = i || !Tl(h);
      for (let v = 0; v < a.length; v++) {
        const y = a[v];
        o(
          y,
          t,
          n,
          p,
          !!y.dynamicChildren
        );
      }
    }
  },
  move: ri,
  hydrate: Hv
};
function ri(e, t, n, { o: { insert: o }, m: l }, i = 2) {
  i === 0 && o(e.targetAnchor, t, n);
  const { el: r, anchor: a, shapeFlag: s, children: c, props: u } = e, d = i === 2;
  if (d && o(r, t, n), (!d || Tl(u)) && s & 16)
    for (let h = 0; h < c.length; h++)
      l(
        c[h],
        t,
        n,
        2
      );
  d && o(a, t, n);
}
function Hv(e, t, n, o, l, i, {
  o: { nextSibling: r, parentNode: a, querySelector: s, insert: c, createText: u }
}, d) {
  function h(y, w, _, b) {
    w.anchor = d(
      r(y),
      w,
      a(y),
      n,
      o,
      l,
      i
    ), w.targetStart = _, w.targetAnchor = b;
  }
  const p = t.target = ka(
    t.props,
    s
  ), v = Tl(t.props);
  if (p) {
    const y = p._lpa || p.firstChild;
    if (t.shapeFlag & 16)
      if (v)
        h(
          e,
          t,
          y,
          y && r(y)
        );
      else {
        t.anchor = r(e);
        let w = y;
        for (; w; ) {
          if (w && w.nodeType === 8) {
            if (w.data === "teleport start anchor")
              t.targetStart = w;
            else if (w.data === "teleport anchor") {
              t.targetAnchor = w, p._lpa = t.targetAnchor && r(t.targetAnchor);
              break;
            }
          }
          w = r(w);
        }
        t.targetAnchor || ud(p, t, u, c), d(
          y && r(y),
          t,
          p,
          n,
          o,
          l,
          i
        );
      }
    xi(t, v);
  } else v && t.shapeFlag & 16 && h(e, t, e, r(e));
  return t.anchor && r(t.anchor);
}
const wr = sd;
function xi(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let o, l;
    for (t ? (o = e.el, l = e.anchor) : (o = e.targetStart, l = e.targetAnchor); o && o !== l; )
      o.nodeType === 1 && o.setAttribute("data-v-owner", n.uid), o = o.nextSibling;
    n.ut();
  }
}
function ud(e, t, n, o) {
  const l = t.targetStart = n(""), i = t.targetAnchor = n("");
  return l[rd] = i, e && (o(l, e), o(i, e)), i;
}
const kn = Symbol("_leaveCb"), ai = Symbol("_enterCb");
function ms() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return Ne(() => {
    e.isMounted = !0;
  }), bt(() => {
    e.isUnmounting = !0;
  }), e;
}
const Wt = [Function, Array], gs = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: Wt,
  onEnter: Wt,
  onAfterEnter: Wt,
  onEnterCancelled: Wt,
  // leave
  onBeforeLeave: Wt,
  onLeave: Wt,
  onAfterLeave: Wt,
  onLeaveCancelled: Wt,
  // appear
  onBeforeAppear: Wt,
  onAppear: Wt,
  onAfterAppear: Wt,
  onAppearCancelled: Wt
}, cd = (e) => {
  const t = e.subTree;
  return t.component ? cd(t.component) : t;
}, Kv = {
  name: "BaseTransition",
  props: gs,
  setup(e, { slots: t }) {
    const n = Xe(), o = ms();
    return () => {
      const l = t.default && Cr(t.default(), !0);
      if (!l || !l.length)
        return;
      const i = dd(l), r = Fe(e), { mode: a } = r;
      if (o.isLeaving)
        return Gr(i);
      const s = du(i);
      if (!s)
        return Gr(i);
      let c = Jo(
        s,
        r,
        o,
        n,
        // #11061, ensure enterHooks is fresh after clone
        (d) => c = d
      );
      s.type !== rt && $n(s, c);
      let u = n.subTree && du(n.subTree);
      if (u && u.type !== rt && !nn(u, s) && cd(n).type !== rt) {
        let d = Jo(
          u,
          r,
          o,
          n
        );
        if ($n(u, d), a === "out-in" && s.type !== rt)
          return o.isLeaving = !0, d.afterLeave = () => {
            o.isLeaving = !1, n.job.flags & 8 || n.update(), delete d.afterLeave, u = void 0;
          }, Gr(i);
        a === "in-out" && s.type !== rt ? d.delayLeave = (h, p, v) => {
          const y = pd(
            o,
            u
          );
          y[String(u.key)] = u, h[kn] = () => {
            p(), h[kn] = void 0, delete c.delayedLeave, u = void 0;
          }, c.delayedLeave = () => {
            v(), delete c.delayedLeave, u = void 0;
          };
        } : u = void 0;
      } else u && (u = void 0);
      return i;
    };
  }
};
function dd(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== rt) {
        t = n;
        break;
      }
  }
  return t;
}
const fd = Kv;
function pd(e, t) {
  const { leavingVNodes: n } = e;
  let o = n.get(t.type);
  return o || (o = /* @__PURE__ */ Object.create(null), n.set(t.type, o)), o;
}
function Jo(e, t, n, o, l) {
  const {
    appear: i,
    mode: r,
    persisted: a = !1,
    onBeforeEnter: s,
    onEnter: c,
    onAfterEnter: u,
    onEnterCancelled: d,
    onBeforeLeave: h,
    onLeave: p,
    onAfterLeave: v,
    onLeaveCancelled: y,
    onBeforeAppear: w,
    onAppear: _,
    onAfterAppear: b,
    onAppearCancelled: f
  } = t, g = String(e.key), S = pd(n, e), O = (x, E) => {
    x && Qt(
      x,
      o,
      9,
      E
    );
  }, R = (x, E) => {
    const A = E[1];
    O(x, E), we(x) ? x.every(($) => $.length <= 1) && A() : x.length <= 1 && A();
  }, V = {
    mode: r,
    persisted: a,
    beforeEnter(x) {
      let E = s;
      if (!n.isMounted)
        if (i)
          E = w || s;
        else
          return;
      x[kn] && x[kn](
        !0
        /* cancelled */
      );
      const A = S[g];
      A && nn(e, A) && A.el[kn] && A.el[kn](), O(E, [x]);
    },
    enter(x) {
      let E = c, A = u, $ = d;
      if (!n.isMounted)
        if (i)
          E = _ || c, A = b || u, $ = f || d;
        else
          return;
      let U = !1;
      const J = x[ai] = (X) => {
        U || (U = !0, X ? O($, [x]) : O(A, [x]), V.delayedLeave && V.delayedLeave(), x[ai] = void 0);
      };
      E ? R(E, [x, J]) : J();
    },
    leave(x, E) {
      const A = String(e.key);
      if (x[ai] && x[ai](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return E();
      O(h, [x]);
      let $ = !1;
      const U = x[kn] = (J) => {
        $ || ($ = !0, E(), J ? O(y, [x]) : O(v, [x]), x[kn] = void 0, S[A] === e && delete S[A]);
      };
      S[A] = e, p ? R(p, [x, U]) : U();
    },
    clone(x) {
      const E = Jo(
        x,
        t,
        n,
        o,
        l
      );
      return l && l(E), E;
    }
  };
  return V;
}
function Gr(e) {
  if (Yl(e))
    return e = an(e), e.children = null, e;
}
function du(e) {
  if (!Yl(e))
    return ad(e.type) && e.children ? dd(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && Se(n.default))
      return n.default();
  }
}
function $n(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, $n(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function Cr(e, t = !1, n) {
  let o = [], l = 0;
  for (let i = 0; i < e.length; i++) {
    let r = e[i];
    const a = n == null ? r.key : String(n) + String(r.key != null ? r.key : i);
    r.type === fe ? (r.patchFlag & 128 && l++, o = o.concat(
      Cr(r.children, t, a)
    )) : (t || r.type !== rt) && o.push(a != null ? an(r, { key: a }) : r);
  }
  if (l > 1)
    for (let i = 0; i < o.length; i++)
      o[i].patchFlag = -2;
  return o;
}
// @__NO_SIDE_EFFECTS__
function he(e, t) {
  return Se(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Ye({ name: e.name }, t, { setup: e })
  ) : e;
}
function Gl() {
  const e = Xe();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function ys(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function zv(e) {
  const t = Xe(), n = st(null);
  if (t) {
    const l = t.refs === Ve ? t.refs = {} : t.refs;
    Object.defineProperty(l, e, {
      enumerable: !0,
      get: () => n.value,
      set: (i) => n.value = i
    });
  }
  return n;
}
const ji = /* @__PURE__ */ new WeakMap();
function zo(e, t, n, o, l = !1) {
  if (we(e)) {
    e.forEach(
      (v, y) => zo(
        v,
        t && (we(t) ? t[y] : t),
        n,
        o,
        l
      )
    );
    return;
  }
  if (Yn(o) && !l) {
    o.shapeFlag & 512 && o.type.__asyncResolved && o.component.subTree.component && zo(e, t, n, o.component.subTree);
    return;
  }
  const i = o.shapeFlag & 4 ? Ql(o.component) : o.el, r = l ? null : i, { i: a, r: s } = e, c = t && t.r, u = a.refs === Ve ? a.refs = {} : a.refs, d = a.setupState, h = Fe(d), p = d === Ve ? Pc : (v) => Ue(h, v);
  if (c != null && c !== s) {
    if (fu(t), nt(c))
      u[c] = null, p(c) && (d[c] = null);
    else if (at(c)) {
      c.value = null;
      const v = t;
      v.k && (u[v.k] = null);
    }
  }
  if (Se(s))
    sl(s, a, 12, [r, u]);
  else {
    const v = nt(s), y = at(s);
    if (v || y) {
      const w = () => {
        if (e.f) {
          const _ = v ? p(s) ? d[s] : u[s] : s.value;
          if (l)
            we(_) && os(_, i);
          else if (we(_))
            _.includes(i) || _.push(i);
          else if (v)
            u[s] = [i], p(s) && (d[s] = u[s]);
          else {
            const b = [i];
            s.value = b, e.k && (u[e.k] = b);
          }
        } else v ? (u[s] = r, p(s) && (d[s] = r)) : y && (s.value = r, e.k && (u[e.k] = r));
      };
      if (r) {
        const _ = () => {
          w(), ji.delete(e);
        };
        _.id = -1, ji.set(e, _), dt(_, n);
      } else
        fu(e), w();
    }
  }
}
function fu(e) {
  const t = ji.get(e);
  t && (t.flags |= 8, ji.delete(e));
}
let pu = !1;
const Ro = () => {
  pu || (console.error("Hydration completed but contains mismatches."), pu = !0);
}, Wv = (e) => e.namespaceURI.includes("svg") && e.tagName !== "foreignObject", Gv = (e) => e.namespaceURI.includes("MathML"), si = (e) => {
  if (e.nodeType === 1) {
    if (Wv(e)) return "svg";
    if (Gv(e)) return "mathml";
  }
}, qo = (e) => e.nodeType === 8;
function Yv(e) {
  const {
    mt: t,
    p: n,
    o: {
      patchProp: o,
      createText: l,
      nextSibling: i,
      parentNode: r,
      remove: a,
      insert: s,
      createComment: c
    }
  } = e, u = (f, g) => {
    if (!g.hasChildNodes()) {
      n(null, f, g), Bi(), g._vnode = f;
      return;
    }
    d(g.firstChild, f, null, null, null), Bi(), g._vnode = f;
  }, d = (f, g, S, O, R, V = !1) => {
    V = V || !!g.dynamicChildren;
    const x = qo(f) && f.data === "[", E = () => y(
      f,
      g,
      S,
      O,
      R,
      x
    ), { type: A, ref: $, shapeFlag: U, patchFlag: J } = g;
    let X = f.nodeType;
    g.el = f, J === -2 && (V = !1, g.dynamicChildren = null);
    let H = null;
    switch (A) {
      case Xn:
        X !== 3 ? g.children === "" ? (s(g.el = l(""), r(f), f), H = f) : H = E() : (f.data !== g.children && (Ro(), f.data = g.children), H = i(f));
        break;
      case rt:
        b(f) ? (H = i(f), _(
          g.el = f.content.firstChild,
          f,
          S
        )) : X !== 8 || x ? H = E() : H = i(f);
        break;
      case po:
        if (x && (f = i(f), X = f.nodeType), X === 1 || X === 3) {
          H = f;
          const j = !g.children.length;
          for (let M = 0; M < g.staticCount; M++)
            j && (g.children += H.nodeType === 1 ? H.outerHTML : H.data), M === g.staticCount - 1 && (g.anchor = H), H = i(H);
          return x ? i(H) : H;
        } else
          E();
        break;
      case fe:
        x ? H = v(
          f,
          g,
          S,
          O,
          R,
          V
        ) : H = E();
        break;
      default:
        if (U & 1)
          (X !== 1 || g.type.toLowerCase() !== f.tagName.toLowerCase()) && !b(f) ? H = E() : H = h(
            f,
            g,
            S,
            O,
            R,
            V
          );
        else if (U & 6) {
          g.slotScopeIds = R;
          const j = r(f);
          if (x ? H = w(f) : qo(f) && f.data === "teleport start" ? H = w(f, f.data, "teleport end") : H = i(f), t(
            g,
            j,
            null,
            S,
            O,
            si(j),
            V
          ), Yn(g) && !g.type.__asyncResolved) {
            let M;
            x ? (M = B(fe), M.anchor = H ? H.previousSibling : j.lastChild) : M = f.nodeType === 3 ? ye("") : B("div"), M.el = f, g.component.subTree = M;
          }
        } else U & 64 ? X !== 8 ? H = E() : H = g.type.hydrate(
          f,
          g,
          S,
          O,
          R,
          V,
          e,
          p
        ) : U & 128 && (H = g.type.hydrate(
          f,
          g,
          S,
          O,
          si(r(f)),
          R,
          V,
          e,
          d
        ));
    }
    return $ != null && zo($, null, O, g), H;
  }, h = (f, g, S, O, R, V) => {
    V = V || !!g.dynamicChildren;
    const { type: x, props: E, patchFlag: A, shapeFlag: $, dirs: U, transition: J } = g, X = x === "input" || x === "option";
    if (X || A !== -1) {
      U && fn(g, null, S, "created");
      let H = !1;
      if (b(f)) {
        H = Vd(
          null,
          // no need check parentSuspense in hydration
          J
        ) && S && S.vnode.props && S.vnode.props.appear;
        const M = f.content.firstChild;
        if (H) {
          const ne = M.getAttribute("class");
          ne && (M.$cls = ne), J.beforeEnter(M);
        }
        _(M, f, S), g.el = f = M;
      }
      if ($ & 16 && // skip if element has innerHTML / textContent
      !(E && (E.innerHTML || E.textContent))) {
        let M = p(
          f.firstChild,
          g,
          f,
          S,
          O,
          R,
          V
        );
        for (; M; ) {
          ui(
            f,
            1
            /* CHILDREN */
          ) || Ro();
          const ne = M;
          M = M.nextSibling, a(ne);
        }
      } else if ($ & 8) {
        let M = g.children;
        M[0] === `
` && (f.tagName === "PRE" || f.tagName === "TEXTAREA") && (M = M.slice(1)), f.textContent !== M && (ui(
          f,
          0
          /* TEXT */
        ) || Ro(), f.textContent = g.children);
      }
      if (E) {
        if (X || !V || A & 48) {
          const M = f.tagName.includes("-");
          for (const ne in E)
            (X && (ne.endsWith("value") || ne === "indeterminate") || zl(ne) && !jo(ne) || // force hydrate v-bind with .prop modifiers
            ne[0] === "." || M) && o(f, ne, null, E[ne], void 0, S);
        } else if (E.onClick)
          o(
            f,
            "onClick",
            null,
            E.onClick,
            void 0,
            S
          );
        else if (A & 4 && pn(E.style))
          for (const M in E.style) E.style[M];
      }
      let j;
      (j = E && E.onVnodeBeforeMount) && Mt(j, S, g), U && fn(g, null, S, "beforeMount"), ((j = E && E.onVnodeMounted) || U || H) && zd(() => {
        j && Mt(j, S, g), H && J.enter(f), U && fn(g, null, S, "mounted");
      }, O);
    }
    return f.nextSibling;
  }, p = (f, g, S, O, R, V, x) => {
    x = x || !!g.dynamicChildren;
    const E = g.children, A = E.length;
    for (let $ = 0; $ < A; $++) {
      const U = x ? E[$] : E[$] = Dt(E[$]), J = U.type === Xn;
      f ? (J && !x && $ + 1 < A && Dt(E[$ + 1]).type === Xn && (s(
        l(
          f.data.slice(U.children.length)
        ),
        S,
        i(f)
      ), f.data = U.children), f = d(
        f,
        U,
        O,
        R,
        V,
        x
      )) : J && !U.children ? s(U.el = l(""), S) : (ui(
        S,
        1
        /* CHILDREN */
      ) || Ro(), n(
        null,
        U,
        S,
        null,
        O,
        R,
        si(S),
        V
      ));
    }
    return f;
  }, v = (f, g, S, O, R, V) => {
    const { slotScopeIds: x } = g;
    x && (R = R ? R.concat(x) : x);
    const E = r(f), A = p(
      i(f),
      g,
      E,
      S,
      O,
      R,
      V
    );
    return A && qo(A) && A.data === "]" ? i(g.anchor = A) : (Ro(), s(g.anchor = c("]"), E, A), A);
  }, y = (f, g, S, O, R, V) => {
    if (ui(
      f.parentElement,
      1
      /* CHILDREN */
    ) || Ro(), g.el = null, V) {
      const A = w(f);
      for (; ; ) {
        const $ = i(f);
        if ($ && $ !== A)
          a($);
        else
          break;
      }
    }
    const x = i(f), E = r(f);
    return a(f), n(
      null,
      g,
      E,
      x,
      S,
      O,
      si(E),
      R
    ), S && (S.vnode.el = g.el, Tr(S, g.el)), x;
  }, w = (f, g = "[", S = "]") => {
    let O = 0;
    for (; f; )
      if (f = i(f), f && qo(f) && (f.data === g && O++, f.data === S)) {
        if (O === 0)
          return i(f);
        O--;
      }
    return f;
  }, _ = (f, g, S) => {
    const O = g.parentNode;
    O && O.replaceChild(f, g);
    let R = S;
    for (; R; )
      R.vnode.el === g && (R.vnode.el = R.subTree.el = f), R = R.parent;
  }, b = (f) => f.nodeType === 1 && f.tagName === "TEMPLATE";
  return [u, d];
}
const vu = "data-allow-mismatch", Xv = {
  0: "text",
  1: "children",
  2: "class",
  3: "style",
  4: "attribute"
};
function ui(e, t) {
  if (t === 0 || t === 1)
    for (; e && !e.hasAttribute(vu); )
      e = e.parentElement;
  const n = e && e.getAttribute(vu);
  if (n == null)
    return !1;
  if (n === "")
    return !0;
  {
    const o = n.split(",");
    return t === 0 && o.includes("children") ? !0 : o.includes(Xv[t]);
  }
}
const Jv = pr().requestIdleCallback || ((e) => setTimeout(e, 1)), Zv = pr().cancelIdleCallback || ((e) => clearTimeout(e)), Qv = (e = 1e4) => (t) => {
  const n = Jv(t, { timeout: e });
  return () => Zv(n);
};
function eh(e) {
  const { top: t, left: n, bottom: o, right: l } = e.getBoundingClientRect(), { innerHeight: i, innerWidth: r } = window;
  return (t > 0 && t < i || o > 0 && o < i) && (n > 0 && n < r || l > 0 && l < r);
}
const th = (e) => (t, n) => {
  const o = new IntersectionObserver((l) => {
    for (const i of l)
      if (i.isIntersecting) {
        o.disconnect(), t();
        break;
      }
  }, e);
  return n((l) => {
    if (l instanceof Element) {
      if (eh(l))
        return t(), o.disconnect(), !1;
      o.observe(l);
    }
  }), () => o.disconnect();
}, nh = (e) => (t) => {
  if (e) {
    const n = matchMedia(e);
    if (n.matches)
      t();
    else
      return n.addEventListener("change", t, { once: !0 }), () => n.removeEventListener("change", t);
  }
}, oh = (e = []) => (t, n) => {
  nt(e) && (e = [e]);
  let o = !1;
  const l = (r) => {
    o || (o = !0, i(), t(), r.target.dispatchEvent(new r.constructor(r.type, r)));
  }, i = () => {
    n((r) => {
      for (const a of e)
        r.removeEventListener(a, l);
    });
  };
  return n((r) => {
    for (const a of e)
      r.addEventListener(a, l, { once: !0 });
  }), i;
};
function lh(e, t) {
  if (qo(e) && e.data === "[") {
    let n = 1, o = e.nextSibling;
    for (; o; ) {
      if (o.nodeType === 1) {
        if (t(o) === !1)
          break;
      } else if (qo(o))
        if (o.data === "]") {
          if (--n === 0) break;
        } else o.data === "[" && n++;
      o = o.nextSibling;
    }
  } else
    t(e);
}
const Yn = (e) => !!e.type.__asyncLoader;
// @__NO_SIDE_EFFECTS__
function vd(e) {
  Se(e) && (e = { loader: e });
  const {
    loader: t,
    loadingComponent: n,
    errorComponent: o,
    delay: l = 200,
    hydrate: i,
    timeout: r,
    // undefined = never times out
    suspensible: a = !0,
    onError: s
  } = e;
  let c = null, u, d = 0;
  const h = () => (d++, c = null, p()), p = () => {
    let v;
    return c || (v = c = t().catch((y) => {
      if (y = y instanceof Error ? y : new Error(String(y)), s)
        return new Promise((w, _) => {
          s(y, () => w(h()), () => _(y), d + 1);
        });
      throw y;
    }).then((y) => v !== c && c ? c : (y && (y.__esModule || y[Symbol.toStringTag] === "Module") && (y = y.default), u = y, y)));
  };
  return /* @__PURE__ */ he({
    name: "AsyncComponentWrapper",
    __asyncLoader: p,
    __asyncHydrate(v, y, w) {
      let _ = !1;
      (y.bu || (y.bu = [])).push(() => _ = !0);
      const b = () => {
        _ || w();
      }, f = i ? () => {
        const g = i(
          b,
          (S) => lh(v, S)
        );
        g && (y.bum || (y.bum = [])).push(g);
      } : b;
      u ? f() : p().then(() => !y.isUnmounted && f());
    },
    get __asyncResolved() {
      return u;
    },
    setup() {
      const v = gt;
      if (ys(v), u)
        return () => Yr(u, v);
      const y = (f) => {
        c = null, Eo(
          f,
          v,
          13,
          !o
        );
      };
      if (a && v.suspense || Zo)
        return p().then((f) => () => Yr(f, v)).catch((f) => (y(f), () => o ? B(o, {
          error: f
        }) : null));
      const w = q(!1), _ = q(), b = q(!!l);
      return l && setTimeout(() => {
        b.value = !1;
      }, l), r != null && setTimeout(() => {
        if (!w.value && !_.value) {
          const f = new Error(
            `Async component timed out after ${r}ms.`
          );
          y(f), _.value = f;
        }
      }, r), p().then(() => {
        w.value = !0, v.parent && Yl(v.parent.vnode) && v.parent.update();
      }).catch((f) => {
        y(f), _.value = f;
      }), () => {
        if (w.value && u)
          return Yr(u, v);
        if (_.value && o)
          return B(o, {
            error: _.value
          });
        if (n && !b.value)
          return B(n);
      };
    }
  });
}
function Yr(e, t) {
  const { ref: n, props: o, children: l, ce: i } = t.vnode, r = B(e, o, l);
  return r.ref = n, r.ce = i, delete t.vnode.ce, r;
}
const Yl = (e) => e.type.__isKeepAlive, ih = {
  name: "KeepAlive",
  // Marker for special handling inside the renderer. We are not using a ===
  // check directly on KeepAlive in the renderer, because importing it directly
  // would prevent it from being tree-shaken.
  __isKeepAlive: !0,
  props: {
    include: [String, RegExp, Array],
    exclude: [String, RegExp, Array],
    max: [String, Number]
  },
  setup(e, { slots: t }) {
    const n = Xe(), o = n.ctx;
    if (!o.renderer)
      return () => {
        const b = t.default && t.default();
        return b && b.length === 1 ? b[0] : b;
      };
    const l = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
    let r = null;
    const a = n.suspense, {
      renderer: {
        p: s,
        m: c,
        um: u,
        o: { createElement: d }
      }
    } = o, h = d("div");
    o.activate = (b, f, g, S, O) => {
      const R = b.component;
      c(b, f, g, 0, a), s(
        R.vnode,
        b,
        f,
        g,
        R,
        a,
        S,
        b.slotScopeIds,
        O
      ), dt(() => {
        R.isDeactivated = !1, R.a && Ho(R.a);
        const V = b.props && b.props.onVnodeMounted;
        V && Mt(V, R.parent, b);
      }, a);
    }, o.deactivate = (b) => {
      const f = b.component;
      Hi(f.m), Hi(f.a), c(b, h, null, 1, a), dt(() => {
        f.da && Ho(f.da);
        const g = b.props && b.props.onVnodeUnmounted;
        g && Mt(g, f.parent, b), f.isDeactivated = !0;
      }, a);
    };
    function p(b) {
      Xr(b), u(b, n, a, !0);
    }
    function v(b) {
      l.forEach((f, g) => {
        const S = Ma(f.type);
        S && !b(S) && y(g);
      });
    }
    function y(b) {
      const f = l.get(b);
      f && (!r || !nn(f, r)) ? p(f) : r && Xr(r), l.delete(b), i.delete(b);
    }
    pe(
      () => [e.include, e.exclude],
      ([b, f]) => {
        b && v((g) => kl(b, g)), f && v((g) => !kl(f, g));
      },
      // prune post-render after `current` has been updated
      { flush: "post", deep: !0 }
    );
    let w = null;
    const _ = () => {
      w != null && (Ki(n.subTree.type) ? dt(() => {
        l.set(w, ci(n.subTree));
      }, n.subTree.suspense) : l.set(w, ci(n.subTree)));
    };
    return Ne(_), mn(_), bt(() => {
      l.forEach((b) => {
        const { subTree: f, suspense: g } = n, S = ci(f);
        if (b.type === S.type && b.key === S.key) {
          Xr(S);
          const O = S.component.da;
          O && dt(O, g);
          return;
        }
        p(b);
      });
    }), () => {
      if (w = null, !t.default)
        return r = null;
      const b = t.default(), f = b[0];
      if (b.length > 1)
        return r = null, b;
      if (!Fn(f) || !(f.shapeFlag & 4) && !(f.shapeFlag & 128))
        return r = null, f;
      let g = ci(f);
      if (g.type === rt)
        return r = null, g;
      const S = g.type, O = Ma(
        Yn(g) ? g.type.__asyncResolved || {} : S
      ), { include: R, exclude: V, max: x } = e;
      if (R && (!O || !kl(R, O)) || V && O && kl(V, O))
        return g.shapeFlag &= -257, r = g, f;
      const E = g.key == null ? S : g.key, A = l.get(E);
      return g.el && (g = an(g), f.shapeFlag & 128 && (f.ssContent = g)), w = E, A ? (g.el = A.el, g.component = A.component, g.transition && $n(g, g.transition), g.shapeFlag |= 512, i.delete(E), i.add(E)) : (i.add(E), x && i.size > parseInt(x, 10) && y(i.values().next().value)), g.shapeFlag |= 256, r = g, Ki(f.type) ? f : g;
    };
  }
}, rh = ih;
function kl(e, t) {
  return we(e) ? e.some((n) => kl(n, t)) : nt(e) ? e.split(",").includes(t) : jp(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function xr(e, t) {
  hd(e, "a", t);
}
function kr(e, t) {
  hd(e, "da", t);
}
function hd(e, t, n = gt) {
  const o = e.__wdc || (e.__wdc = () => {
    let l = n;
    for (; l; ) {
      if (l.isDeactivated)
        return;
      l = l.parent;
    }
    return e();
  });
  if (Sr(t, o, n), n) {
    let l = n.parent;
    for (; l && l.parent; )
      Yl(l.parent.vnode) && ah(o, t, n, l), l = l.parent;
  }
}
function ah(e, t, n, o) {
  const l = Sr(
    t,
    e,
    o,
    !0
    /* prepend */
  );
  _t(() => {
    os(o[t], l);
  }, n);
}
function Xr(e) {
  e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function ci(e) {
  return e.shapeFlag & 128 ? e.ssContent : e;
}
function Sr(e, t, n = gt, o = !1) {
  if (n) {
    const l = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...r) => {
      Pn();
      const a = go(n), s = Qt(t, n, e, r);
      return a(), In(), s;
    });
    return o ? l.unshift(i) : l.push(i), i;
  }
}
const qn = (e) => (t, n = gt) => {
  (!Zo || e === "sp") && Sr(e, (...o) => t(...o), n);
}, bs = qn("bm"), Ne = qn("m"), ul = qn(
  "bu"
), mn = qn("u"), bt = qn(
  "bum"
), _t = qn("um"), md = qn(
  "sp"
), gd = qn("rtg"), yd = qn("rtc");
function bd(e, t = gt) {
  Sr("ec", e, t);
}
const _s = "components", sh = "directives";
function uh(e, t) {
  return ws(_s, e, !0, t) || e;
}
const _d = Symbol.for("v-ndc");
function Xl(e) {
  return nt(e) ? ws(_s, e, !1) || e : e || _d;
}
function ch(e) {
  return ws(sh, e);
}
function ws(e, t, n = !0, o = !1) {
  const l = yt || gt;
  if (l) {
    const i = l.type;
    if (e === _s) {
      const a = Ma(
        i,
        !1
      );
      if (a && (a === t || a === ft(t) || a === Wl(ft(t))))
        return i;
    }
    const r = (
      // local registration
      // check instance[type] first which is resolved for options API
      hu(l[e] || i[e], t) || // global registration
      hu(l.appContext[e], t)
    );
    return !r && o ? i : r;
  }
}
function hu(e, t) {
  return e && (e[t] || e[ft(t)] || e[Wl(ft(t))]);
}
function qe(e, t, n, o) {
  let l;
  const i = n && n[o], r = we(e);
  if (r || nt(e)) {
    const a = r && pn(e);
    let s = !1, c = !1;
    a && (s = !Bt(e), c = Rn(e), e = mr(e)), l = new Array(e.length);
    for (let u = 0, d = e.length; u < d; u++)
      l[u] = t(
        s ? c ? Vi(mt(e[u])) : mt(e[u]) : e[u],
        u,
        void 0,
        i && i[u]
      );
  } else if (typeof e == "number") {
    l = new Array(e);
    for (let a = 0; a < e; a++)
      l[a] = t(a + 1, a, void 0, i && i[a]);
  } else if (Ge(e))
    if (e[Symbol.iterator])
      l = Array.from(
        e,
        (a, s) => t(a, s, void 0, i && i[s])
      );
    else {
      const a = Object.keys(e);
      l = new Array(a.length);
      for (let s = 0, c = a.length; s < c; s++) {
        const u = a[s];
        l[s] = t(e[u], u, s, i && i[s]);
      }
    }
  else
    l = [];
  return n && (n[o] = l), l;
}
function Er(e, t) {
  for (let n = 0; n < t.length; n++) {
    const o = t[n];
    if (we(o))
      for (let l = 0; l < o.length; l++)
        e[o[l].name] = o[l].fn;
    else o && (e[o.name] = o.key ? (...l) => {
      const i = o.fn(...l);
      return i && (i.key = o.key), i;
    } : o.fn);
  }
  return e;
}
function ae(e, t, n = {}, o, l) {
  if (yt.ce || yt.parent && Yn(yt.parent) && yt.parent.ce) {
    const c = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), C(), K(
      fe,
      null,
      [B("slot", n, o && o())],
      c ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), C();
  const r = i && Cs(i(n)), a = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  r && r.key, s = K(
    fe,
    {
      key: (a && !rn(a) ? a : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!r && o ? "_fb" : "")
    },
    r || (o ? o() : []),
    r && e._ === 1 ? 64 : -2
  );
  return !l && s.scopeId && (s.slotScopeIds = [s.scopeId + "-s"]), i && i._c && (i._d = !0), s;
}
function Cs(e) {
  return e.some((t) => Fn(t) ? !(t.type === rt || t.type === fe && !Cs(t.children)) : !0) ? e : null;
}
function wd(e, t) {
  const n = {};
  for (const o in e)
    n[t && /[A-Z]/.test(o) ? `on:${o}` : Uo(o)] = e[o];
  return n;
}
const Sa = (e) => e ? Zd(e) ? Ql(e) : Sa(e.parent) : null, Pl = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Ye(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Sa(e.parent),
    $root: (e) => Sa(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => xs(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      hs(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Ke.bind(e.proxy)),
    $watch: (e) => Dh.bind(e)
  })
), Jr = (e, t) => e !== Ve && !e.__isScriptSetup && Ue(e, t), Ea = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: o, data: l, props: i, accessCache: r, type: a, appContext: s } = e;
    let c;
    if (t[0] !== "$") {
      const p = r[t];
      if (p !== void 0)
        switch (p) {
          case 1:
            return o[t];
          case 2:
            return l[t];
          case 4:
            return n[t];
          case 3:
            return i[t];
        }
      else {
        if (Jr(o, t))
          return r[t] = 1, o[t];
        if (l !== Ve && Ue(l, t))
          return r[t] = 2, l[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (c = e.propsOptions[0]) && Ue(c, t)
        )
          return r[t] = 3, i[t];
        if (n !== Ve && Ue(n, t))
          return r[t] = 4, n[t];
        Oa && (r[t] = 0);
      }
    }
    const u = Pl[t];
    let d, h;
    if (u)
      return t === "$attrs" && Et(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (d = a.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== Ve && Ue(n, t))
      return r[t] = 4, n[t];
    if (
      // global properties
      h = s.config.globalProperties, Ue(h, t)
    )
      return h[t];
  },
  set({ _: e }, t, n) {
    const { data: o, setupState: l, ctx: i } = e;
    return Jr(l, t) ? (l[t] = n, !0) : o !== Ve && Ue(o, t) ? (o[t] = n, !0) : Ue(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: o, appContext: l, propsOptions: i, type: r }
  }, a) {
    let s, c;
    return !!(n[a] || e !== Ve && a[0] !== "$" && Ue(e, a) || Jr(t, a) || (s = i[0]) && Ue(s, a) || Ue(o, a) || Ue(Pl, a) || Ue(l.config.globalProperties, a) || (c = r.__cssModules) && c[a]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Ue(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
}, dh = /* @__PURE__ */ Ye({}, Ea, {
  get(e, t) {
    if (t !== Symbol.unscopables)
      return Ea.get(e, t, e);
  },
  has(e, t) {
    return t[0] !== "_" && !Wp(t);
  }
});
function fh() {
  return null;
}
function ph() {
  return null;
}
function vh(e) {
}
function hh(e) {
}
function mh() {
  return null;
}
function gh() {
}
function yh(e, t) {
  return null;
}
function Cd() {
  return xd().slots;
}
function Jl() {
  return xd().attrs;
}
function xd(e) {
  const t = Xe();
  return t.setupContext || (t.setupContext = tf(t));
}
function Nl(e) {
  return we(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function kd(e, t) {
  const n = Nl(e);
  for (const o in t) {
    if (o.startsWith("__skip")) continue;
    let l = n[o];
    l ? we(l) || Se(l) ? l = n[o] = { type: l, default: t[o] } : l.default = t[o] : l === null && (l = n[o] = { default: t[o] }), l && t[`__skip_${o}`] && (l.skipFactory = !0);
  }
  return n;
}
function Tt(e, t) {
  return !e || !t ? e || t : we(e) && we(t) ? e.concat(t) : Ye({}, Nl(e), Nl(t));
}
function bh(e, t) {
  const n = {};
  for (const o in e)
    t.includes(o) || Object.defineProperty(n, o, {
      enumerable: !0,
      get: () => e[o]
    });
  return n;
}
function _h(e) {
  const t = Xe();
  let n = e();
  return Ra(), ls(n) && (n = n.catch((o) => {
    throw go(t), o;
  })), [n, () => go(t)];
}
let Oa = !0;
function wh(e) {
  const t = xs(e), n = e.proxy, o = e.ctx;
  Oa = !1, t.beforeCreate && mu(t.beforeCreate, e, "bc");
  const {
    // state
    data: l,
    computed: i,
    methods: r,
    watch: a,
    provide: s,
    inject: c,
    // lifecycle
    created: u,
    beforeMount: d,
    mounted: h,
    beforeUpdate: p,
    updated: v,
    activated: y,
    deactivated: w,
    beforeDestroy: _,
    beforeUnmount: b,
    destroyed: f,
    unmounted: g,
    render: S,
    renderTracked: O,
    renderTriggered: R,
    errorCaptured: V,
    serverPrefetch: x,
    // public API
    expose: E,
    inheritAttrs: A,
    // assets
    components: $,
    directives: U,
    filters: J
  } = t;
  if (c && Ch(c, o, null), r)
    for (const j in r) {
      const M = r[j];
      Se(M) && (o[j] = M.bind(n));
    }
  if (l) {
    const j = l.call(n, n);
    Ge(j) && (e.data = Dn(j));
  }
  if (Oa = !0, i)
    for (const j in i) {
      const M = i[j], ne = Se(M) ? M.bind(n, n) : Se(M.get) ? M.get.bind(n, n) : Yt, N = !Se(M) && Se(M.set) ? M.set.bind(n) : Yt, Z = I({
        get: ne,
        set: N
      });
      Object.defineProperty(o, j, {
        enumerable: !0,
        configurable: !0,
        get: () => Z.value,
        set: (W) => Z.value = W
      });
    }
  if (a)
    for (const j in a)
      Sd(a[j], o, n, j);
  if (s) {
    const j = Se(s) ? s.call(n) : s;
    Reflect.ownKeys(j).forEach((M) => {
      cl(M, j[M]);
    });
  }
  u && mu(u, e, "c");
  function H(j, M) {
    we(M) ? M.forEach((ne) => j(ne.bind(n))) : M && j(M.bind(n));
  }
  if (H(bs, d), H(Ne, h), H(ul, p), H(mn, v), H(xr, y), H(kr, w), H(bd, V), H(yd, O), H(gd, R), H(bt, b), H(_t, g), H(md, x), we(E))
    if (E.length) {
      const j = e.exposed || (e.exposed = {});
      E.forEach((M) => {
        Object.defineProperty(j, M, {
          get: () => n[M],
          set: (ne) => n[M] = ne,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  S && e.render === Yt && (e.render = S), A != null && (e.inheritAttrs = A), $ && (e.components = $), U && (e.directives = U), x && ys(e);
}
function Ch(e, t, n = Yt) {
  we(e) && (e = Aa(e));
  for (const o in e) {
    const l = e[o];
    let i;
    Ge(l) ? "default" in l ? i = vn(
      l.from || o,
      l.default,
      !0
    ) : i = vn(l.from || o) : i = vn(l), at(i) ? Object.defineProperty(t, o, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (r) => i.value = r
    }) : t[o] = i;
  }
}
function mu(e, t, n) {
  Qt(
    we(e) ? e.map((o) => o.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Sd(e, t, n, o) {
  let l = o.includes(".") ? jd(n, o) : () => n[o];
  if (nt(e)) {
    const i = t[e];
    Se(i) && pe(l, i);
  } else if (Se(e))
    pe(l, e.bind(n));
  else if (Ge(e))
    if (we(e))
      e.forEach((i) => Sd(i, t, n, o));
    else {
      const i = Se(e.handler) ? e.handler.bind(n) : t[e.handler];
      Se(i) && pe(l, i, e);
    }
}
function xs(e) {
  const t = e.type, { mixins: n, extends: o } = t, {
    mixins: l,
    optionsCache: i,
    config: { optionMergeStrategies: r }
  } = e.appContext, a = i.get(t);
  let s;
  return a ? s = a : !l.length && !n && !o ? s = t : (s = {}, l.length && l.forEach(
    (c) => Ui(s, c, r, !0)
  ), Ui(s, t, r)), Ge(t) && i.set(t, s), s;
}
function Ui(e, t, n, o = !1) {
  const { mixins: l, extends: i } = t;
  i && Ui(e, i, n, !0), l && l.forEach(
    (r) => Ui(e, r, n, !0)
  );
  for (const r in t)
    if (!(o && r === "expose")) {
      const a = xh[r] || n && n[r];
      e[r] = a ? a(e[r], t[r]) : t[r];
    }
  return e;
}
const xh = {
  data: gu,
  props: yu,
  emits: yu,
  // objects
  methods: Sl,
  computed: Sl,
  // lifecycle
  beforeCreate: It,
  created: It,
  beforeMount: It,
  mounted: It,
  beforeUpdate: It,
  updated: It,
  beforeDestroy: It,
  beforeUnmount: It,
  destroyed: It,
  unmounted: It,
  activated: It,
  deactivated: It,
  errorCaptured: It,
  serverPrefetch: It,
  // assets
  components: Sl,
  directives: Sl,
  // watch
  watch: Sh,
  // provide / inject
  provide: gu,
  inject: kh
};
function gu(e, t) {
  return t ? e ? function() {
    return Ye(
      Se(e) ? e.call(this, this) : e,
      Se(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function kh(e, t) {
  return Sl(Aa(e), Aa(t));
}
function Aa(e) {
  if (we(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function It(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Sl(e, t) {
  return e ? Ye(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function yu(e, t) {
  return e ? we(e) && we(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Ye(
    /* @__PURE__ */ Object.create(null),
    Nl(e),
    Nl(t ?? {})
  ) : t;
}
function Sh(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Ye(/* @__PURE__ */ Object.create(null), e);
  for (const o in t)
    n[o] = It(e[o], t[o]);
  return n;
}
function Ed() {
  return {
    app: null,
    config: {
      isNativeTag: Pc,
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
let Eh = 0;
function Oh(e, t) {
  return function(o, l = null) {
    Se(o) || (o = Ye({}, o)), l != null && !Ge(l) && (l = null);
    const i = Ed(), r = /* @__PURE__ */ new WeakSet(), a = [];
    let s = !1;
    const c = i.app = {
      _uid: Eh++,
      _component: o,
      _props: l,
      _container: null,
      _context: i,
      _instance: null,
      version: of,
      get config() {
        return i.config;
      },
      set config(u) {
      },
      use(u, ...d) {
        return r.has(u) || (u && Se(u.install) ? (r.add(u), u.install(c, ...d)) : Se(u) && (r.add(u), u(c, ...d))), c;
      },
      mixin(u) {
        return i.mixins.includes(u) || i.mixins.push(u), c;
      },
      component(u, d) {
        return d ? (i.components[u] = d, c) : i.components[u];
      },
      directive(u, d) {
        return d ? (i.directives[u] = d, c) : i.directives[u];
      },
      mount(u, d, h) {
        if (!s) {
          const p = c._ceVNode || B(o, l);
          return p.appContext = i, h === !0 ? h = "svg" : h === !1 && (h = void 0), d && t ? t(p, u) : e(p, u, h), s = !0, c._container = u, u.__vue_app__ = c, Ql(p.component);
        }
      },
      onUnmount(u) {
        a.push(u);
      },
      unmount() {
        s && (Qt(
          a,
          c._instance,
          16
        ), e(null, c._container), delete c._container.__vue_app__);
      },
      provide(u, d) {
        return i.provides[u] = d, c;
      },
      runWithContext(u) {
        const d = fo;
        fo = c;
        try {
          return u();
        } finally {
          fo = d;
        }
      }
    };
    return c;
  };
}
let fo = null;
function cl(e, t) {
  if (gt) {
    let n = gt.provides;
    const o = gt.parent && gt.parent.provides;
    o === n && (n = gt.provides = Object.create(o)), n[e] = t;
  }
}
function vn(e, t, n = !1) {
  const o = Xe();
  if (o || fo) {
    let l = fo ? fo._context.provides : o ? o.parent == null || o.ce ? o.vnode.appContext && o.vnode.appContext.provides : o.parent.provides : void 0;
    if (l && e in l)
      return l[e];
    if (arguments.length > 1)
      return n && Se(t) ? t.call(o && o.proxy) : t;
  }
}
function Ah() {
  return !!(Xe() || fo);
}
const Od = {}, Ad = () => Object.create(Od), Td = (e) => Object.getPrototypeOf(e) === Od;
function Th(e, t, n, o = !1) {
  const l = {}, i = Ad();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Pd(e, t, l, i);
  for (const r in e.propsOptions[0])
    r in l || (l[r] = void 0);
  n ? e.props = o ? l : ds(l) : e.type.props ? e.props = l : e.props = i, e.attrs = i;
}
function Ph(e, t, n, o) {
  const {
    props: l,
    attrs: i,
    vnode: { patchFlag: r }
  } = e, a = Fe(l), [s] = e.propsOptions;
  let c = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (o || r > 0) && !(r & 16)
  ) {
    if (r & 8) {
      const u = e.vnode.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        let h = u[d];
        if (Ar(e.emitsOptions, h))
          continue;
        const p = t[h];
        if (s)
          if (Ue(i, h))
            p !== i[h] && (i[h] = p, c = !0);
          else {
            const v = ft(h);
            l[v] = Ta(
              s,
              a,
              v,
              p,
              e,
              !1
            );
          }
        else
          p !== i[h] && (i[h] = p, c = !0);
      }
    }
  } else {
    Pd(e, t, l, i) && (c = !0);
    let u;
    for (const d in a)
      (!t || // for camelCase
      !Ue(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = Vt(d)) === d || !Ue(t, u))) && (s ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[u] !== void 0) && (l[d] = Ta(
        s,
        a,
        d,
        void 0,
        e,
        !0
      )) : delete l[d]);
    if (i !== a)
      for (const d in i)
        (!t || !Ue(t, d)) && (delete i[d], c = !0);
  }
  c && Sn(e.attrs, "set", "");
}
function Pd(e, t, n, o) {
  const [l, i] = e.propsOptions;
  let r = !1, a;
  if (t)
    for (let s in t) {
      if (jo(s))
        continue;
      const c = t[s];
      let u;
      l && Ue(l, u = ft(s)) ? !i || !i.includes(u) ? n[u] = c : (a || (a = {}))[u] = c : Ar(e.emitsOptions, s) || (!(s in o) || c !== o[s]) && (o[s] = c, r = !0);
    }
  if (i) {
    const s = Fe(n), c = a || Ve;
    for (let u = 0; u < i.length; u++) {
      const d = i[u];
      n[d] = Ta(
        l,
        s,
        d,
        c[d],
        e,
        !Ue(c, d)
      );
    }
  }
  return r;
}
function Ta(e, t, n, o, l, i) {
  const r = e[n];
  if (r != null) {
    const a = Ue(r, "default");
    if (a && o === void 0) {
      const s = r.default;
      if (r.type !== Function && !r.skipFactory && Se(s)) {
        const { propsDefaults: c } = l;
        if (n in c)
          o = c[n];
        else {
          const u = go(l);
          o = c[n] = s.call(
            null,
            t
          ), u();
        }
      } else
        o = s;
      l.ce && l.ce._setProp(n, o);
    }
    r[
      0
      /* shouldCast */
    ] && (i && !a ? o = !1 : r[
      1
      /* shouldCastTrue */
    ] && (o === "" || o === Vt(n)) && (o = !0));
  }
  return o;
}
const Ih = /* @__PURE__ */ new WeakMap();
function Id(e, t, n = !1) {
  const o = n ? Ih : t.propsCache, l = o.get(e);
  if (l)
    return l;
  const i = e.props, r = {}, a = [];
  let s = !1;
  if (!Se(e)) {
    const u = (d) => {
      s = !0;
      const [h, p] = Id(d, t, !0);
      Ye(r, h), p && a.push(...p);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!i && !s)
    return Ge(e) && o.set(e, No), No;
  if (we(i))
    for (let u = 0; u < i.length; u++) {
      const d = ft(i[u]);
      bu(d) && (r[d] = Ve);
    }
  else if (i)
    for (const u in i) {
      const d = ft(u);
      if (bu(d)) {
        const h = i[u], p = r[d] = we(h) || Se(h) ? { type: h } : Ye({}, h), v = p.type;
        let y = !1, w = !0;
        if (we(v))
          for (let _ = 0; _ < v.length; ++_) {
            const b = v[_], f = Se(b) && b.name;
            if (f === "Boolean") {
              y = !0;
              break;
            } else f === "String" && (w = !1);
          }
        else
          y = Se(v) && v.name === "Boolean";
        p[
          0
          /* shouldCast */
        ] = y, p[
          1
          /* shouldCastTrue */
        ] = w, (y || Ue(p, "default")) && a.push(d);
      }
    }
  const c = [r, a];
  return Ge(e) && o.set(e, c), c;
}
function bu(e) {
  return e[0] !== "$" && !jo(e);
}
const ks = (e) => e === "_" || e === "_ctx" || e === "$stable", Ss = (e) => we(e) ? e.map(Dt) : [Dt(e)], Rh = (e, t, n) => {
  if (t._n)
    return t;
  const o = T((...l) => Ss(t(...l)), n);
  return o._c = !1, o;
}, Rd = (e, t, n) => {
  const o = e._ctx;
  for (const l in e) {
    if (ks(l)) continue;
    const i = e[l];
    if (Se(i))
      t[l] = Rh(l, i, o);
    else if (i != null) {
      const r = Ss(i);
      t[l] = () => r;
    }
  }
}, $d = (e, t) => {
  const n = Ss(t);
  e.slots.default = () => n;
}, Fd = (e, t, n) => {
  for (const o in t)
    (n || !ks(o)) && (e[o] = t[o]);
}, $h = (e, t, n) => {
  const o = e.slots = Ad();
  if (e.vnode.shapeFlag & 32) {
    const l = t._;
    l ? (Fd(o, t, n), n && Rc(o, "_", l, !0)) : Rd(t, o);
  } else t && $d(e, t);
}, Fh = (e, t, n) => {
  const { vnode: o, slots: l } = e;
  let i = !0, r = Ve;
  if (o.shapeFlag & 32) {
    const a = t._;
    a ? n && a === 1 ? i = !1 : Fd(l, t, n) : (i = !t.$stable, Rd(t, l)), r = t;
  } else t && ($d(e, t), r = { default: 1 });
  if (i)
    for (const a in l)
      !ks(a) && r[a] == null && delete l[a];
}, dt = zd;
function Md(e) {
  return qd(e);
}
function Dd(e) {
  return qd(e, Yv);
}
function qd(e, t) {
  const n = pr();
  n.__VUE__ = !0;
  const {
    insert: o,
    remove: l,
    patchProp: i,
    createElement: r,
    createText: a,
    createComment: s,
    setText: c,
    setElementText: u,
    parentNode: d,
    nextSibling: h,
    setScopeId: p = Yt,
    insertStaticContent: v
  } = e, y = (k, P, z, oe = null, Q = null, ie = null, ve = void 0, ce = null, ue = !!P.dynamicChildren) => {
    if (k === P)
      return;
    k && !nn(k, P) && (oe = Ce(k), W(k, Q, ie, !0), k = null), P.patchFlag === -2 && (ue = !1, P.dynamicChildren = null);
    const { type: se, ref: xe, shapeFlag: me } = P;
    switch (se) {
      case Xn:
        w(k, P, z, oe);
        break;
      case rt:
        _(k, P, z, oe);
        break;
      case po:
        k == null && b(P, z, oe, ve);
        break;
      case fe:
        $(
          k,
          P,
          z,
          oe,
          Q,
          ie,
          ve,
          ce,
          ue
        );
        break;
      default:
        me & 1 ? S(
          k,
          P,
          z,
          oe,
          Q,
          ie,
          ve,
          ce,
          ue
        ) : me & 6 ? U(
          k,
          P,
          z,
          oe,
          Q,
          ie,
          ve,
          ce,
          ue
        ) : (me & 64 || me & 128) && se.process(
          k,
          P,
          z,
          oe,
          Q,
          ie,
          ve,
          ce,
          ue,
          ot
        );
    }
    xe != null && Q ? zo(xe, k && k.ref, ie, P || k, !P) : xe == null && k && k.ref != null && zo(k.ref, null, ie, k, !0);
  }, w = (k, P, z, oe) => {
    if (k == null)
      o(
        P.el = a(P.children),
        z,
        oe
      );
    else {
      const Q = P.el = k.el;
      P.children !== k.children && c(Q, P.children);
    }
  }, _ = (k, P, z, oe) => {
    k == null ? o(
      P.el = s(P.children || ""),
      z,
      oe
    ) : P.el = k.el;
  }, b = (k, P, z, oe) => {
    [k.el, k.anchor] = v(
      k.children,
      P,
      z,
      oe,
      k.el,
      k.anchor
    );
  }, f = ({ el: k, anchor: P }, z, oe) => {
    let Q;
    for (; k && k !== P; )
      Q = h(k), o(k, z, oe), k = Q;
    o(P, z, oe);
  }, g = ({ el: k, anchor: P }) => {
    let z;
    for (; k && k !== P; )
      z = h(k), l(k), k = z;
    l(P);
  }, S = (k, P, z, oe, Q, ie, ve, ce, ue) => {
    P.type === "svg" ? ve = "svg" : P.type === "math" && (ve = "mathml"), k == null ? O(
      P,
      z,
      oe,
      Q,
      ie,
      ve,
      ce,
      ue
    ) : x(
      k,
      P,
      Q,
      ie,
      ve,
      ce,
      ue
    );
  }, O = (k, P, z, oe, Q, ie, ve, ce) => {
    let ue, se;
    const { props: xe, shapeFlag: me, transition: _e, dirs: Y } = k;
    if (ue = k.el = r(
      k.type,
      ie,
      xe && xe.is,
      xe
    ), me & 8 ? u(ue, k.children) : me & 16 && V(
      k.children,
      ue,
      null,
      oe,
      Q,
      Zr(k, ie),
      ve,
      ce
    ), Y && fn(k, null, oe, "created"), R(ue, k, k.scopeId, ve, oe), xe) {
      for (const de in xe)
        de !== "value" && !jo(de) && i(ue, de, null, xe[de], ie, oe);
      "value" in xe && i(ue, "value", null, xe.value, ie), (se = xe.onVnodeBeforeMount) && Mt(se, oe, k);
    }
    Y && fn(k, null, oe, "beforeMount");
    const re = Vd(Q, _e);
    re && _e.beforeEnter(ue), o(ue, P, z), ((se = xe && xe.onVnodeMounted) || re || Y) && dt(() => {
      se && Mt(se, oe, k), re && _e.enter(ue), Y && fn(k, null, oe, "mounted");
    }, Q);
  }, R = (k, P, z, oe, Q) => {
    if (z && p(k, z), oe)
      for (let ie = 0; ie < oe.length; ie++)
        p(k, oe[ie]);
    if (Q) {
      let ie = Q.subTree;
      if (P === ie || Ki(ie.type) && (ie.ssContent === P || ie.ssFallback === P)) {
        const ve = Q.vnode;
        R(
          k,
          ve,
          ve.scopeId,
          ve.slotScopeIds,
          Q.parent
        );
      }
    }
  }, V = (k, P, z, oe, Q, ie, ve, ce, ue = 0) => {
    for (let se = ue; se < k.length; se++) {
      const xe = k[se] = ce ? zn(k[se]) : Dt(k[se]);
      y(
        null,
        xe,
        P,
        z,
        oe,
        Q,
        ie,
        ve,
        ce
      );
    }
  }, x = (k, P, z, oe, Q, ie, ve) => {
    const ce = P.el = k.el;
    let { patchFlag: ue, dynamicChildren: se, dirs: xe } = P;
    ue |= k.patchFlag & 16;
    const me = k.props || Ve, _e = P.props || Ve;
    let Y;
    if (z && ro(z, !1), (Y = _e.onVnodeBeforeUpdate) && Mt(Y, z, P, k), xe && fn(P, k, z, "beforeUpdate"), z && ro(z, !0), (me.innerHTML && _e.innerHTML == null || me.textContent && _e.textContent == null) && u(ce, ""), se ? E(
      k.dynamicChildren,
      se,
      ce,
      z,
      oe,
      Zr(P, Q),
      ie
    ) : ve || M(
      k,
      P,
      ce,
      null,
      z,
      oe,
      Zr(P, Q),
      ie,
      !1
    ), ue > 0) {
      if (ue & 16)
        A(ce, me, _e, z, Q);
      else if (ue & 2 && me.class !== _e.class && i(ce, "class", null, _e.class, Q), ue & 4 && i(ce, "style", me.style, _e.style, Q), ue & 8) {
        const re = P.dynamicProps;
        for (let de = 0; de < re.length; de++) {
          const ge = re[de], Ee = me[ge], Re = _e[ge];
          (Re !== Ee || ge === "value") && i(ce, ge, Ee, Re, Q, z);
        }
      }
      ue & 1 && k.children !== P.children && u(ce, P.children);
    } else !ve && se == null && A(ce, me, _e, z, Q);
    ((Y = _e.onVnodeUpdated) || xe) && dt(() => {
      Y && Mt(Y, z, P, k), xe && fn(P, k, z, "updated");
    }, oe);
  }, E = (k, P, z, oe, Q, ie, ve) => {
    for (let ce = 0; ce < P.length; ce++) {
      const ue = k[ce], se = P[ce], xe = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ue.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (ue.type === fe || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !nn(ue, se) || // - In the case of a component, it could contain anything.
        ue.shapeFlag & 198) ? d(ue.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          z
        )
      );
      y(
        ue,
        se,
        xe,
        null,
        oe,
        Q,
        ie,
        ve,
        !0
      );
    }
  }, A = (k, P, z, oe, Q) => {
    if (P !== z) {
      if (P !== Ve)
        for (const ie in P)
          !jo(ie) && !(ie in z) && i(
            k,
            ie,
            P[ie],
            null,
            Q,
            oe
          );
      for (const ie in z) {
        if (jo(ie)) continue;
        const ve = z[ie], ce = P[ie];
        ve !== ce && ie !== "value" && i(k, ie, ce, ve, Q, oe);
      }
      "value" in z && i(k, "value", P.value, z.value, Q);
    }
  }, $ = (k, P, z, oe, Q, ie, ve, ce, ue) => {
    const se = P.el = k ? k.el : a(""), xe = P.anchor = k ? k.anchor : a("");
    let { patchFlag: me, dynamicChildren: _e, slotScopeIds: Y } = P;
    Y && (ce = ce ? ce.concat(Y) : Y), k == null ? (o(se, z, oe), o(xe, z, oe), V(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      P.children || [],
      z,
      xe,
      Q,
      ie,
      ve,
      ce,
      ue
    )) : me > 0 && me & 64 && _e && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    k.dynamicChildren ? (E(
      k.dynamicChildren,
      _e,
      z,
      Q,
      ie,
      ve,
      ce
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (P.key != null || Q && P === Q.subTree) && Es(
      k,
      P,
      !0
      /* shallow */
    )) : M(
      k,
      P,
      z,
      xe,
      Q,
      ie,
      ve,
      ce,
      ue
    );
  }, U = (k, P, z, oe, Q, ie, ve, ce, ue) => {
    P.slotScopeIds = ce, k == null ? P.shapeFlag & 512 ? Q.ctx.activate(
      P,
      z,
      oe,
      ve,
      ue
    ) : J(
      P,
      z,
      oe,
      Q,
      ie,
      ve,
      ue
    ) : X(k, P, ue);
  }, J = (k, P, z, oe, Q, ie, ve) => {
    const ce = k.component = Jd(
      k,
      oe,
      Q
    );
    if (Yl(k) && (ce.ctx.renderer = ot), Qd(ce, !1, ve), ce.asyncDep) {
      if (Q && Q.registerDep(ce, H, ve), !k.el) {
        const ue = ce.subTree = B(rt);
        _(null, ue, P, z), k.placeholder = ue.el;
      }
    } else
      H(
        ce,
        k,
        P,
        z,
        Q,
        ie,
        ve
      );
  }, X = (k, P, z) => {
    const oe = P.component = k.component;
    if (jh(k, P, z))
      if (oe.asyncDep && !oe.asyncResolved) {
        j(oe, P, z);
        return;
      } else
        oe.next = P, oe.update();
    else
      P.el = k.el, oe.vnode = P;
  }, H = (k, P, z, oe, Q, ie, ve) => {
    const ce = () => {
      if (k.isMounted) {
        let { next: me, bu: _e, u: Y, parent: re, vnode: de } = k;
        {
          const Be = Ld(k);
          if (Be) {
            me && (me.el = de.el, j(k, me, ve)), Be.asyncDep.then(() => {
              k.isUnmounted || ce();
            });
            return;
          }
        }
        let ge = me, Ee;
        ro(k, !1), me ? (me.el = de.el, j(k, me, ve)) : me = de, _e && Ho(_e), (Ee = me.props && me.props.onVnodeBeforeUpdate) && Mt(Ee, re, me, de), ro(k, !0);
        const Re = ki(k), Le = k.subTree;
        k.subTree = Re, y(
          Le,
          Re,
          // parent may have changed if it's in a teleport
          d(Le.el),
          // anchor may have changed if it's in a fragment
          Ce(Le),
          k,
          Q,
          ie
        ), me.el = Re.el, ge === null && Tr(k, Re.el), Y && dt(Y, Q), (Ee = me.props && me.props.onVnodeUpdated) && dt(
          () => Mt(Ee, re, me, de),
          Q
        );
      } else {
        let me;
        const { el: _e, props: Y } = P, { bm: re, m: de, parent: ge, root: Ee, type: Re } = k, Le = Yn(P);
        if (ro(k, !1), re && Ho(re), !Le && (me = Y && Y.onVnodeBeforeMount) && Mt(me, ge, P), ro(k, !0), _e && je) {
          const Be = () => {
            k.subTree = ki(k), je(
              _e,
              k.subTree,
              k,
              Q,
              null
            );
          };
          Le && Re.__asyncHydrate ? Re.__asyncHydrate(
            _e,
            k,
            Be
          ) : Be();
        } else {
          Ee.ce && // @ts-expect-error _def is private
          Ee.ce._def.shadowRoot !== !1 && Ee.ce._injectChildStyle(Re);
          const Be = k.subTree = ki(k);
          y(
            null,
            Be,
            z,
            oe,
            k,
            Q,
            ie
          ), P.el = Be.el;
        }
        if (de && dt(de, Q), !Le && (me = Y && Y.onVnodeMounted)) {
          const Be = P;
          dt(
            () => Mt(me, ge, Be),
            Q
          );
        }
        (P.shapeFlag & 256 || ge && Yn(ge.vnode) && ge.vnode.shapeFlag & 256) && k.a && dt(k.a, Q), k.isMounted = !0, P = z = oe = null;
      }
    };
    k.scope.on();
    const ue = k.effect = new Fl(ce);
    k.scope.off();
    const se = k.update = ue.run.bind(ue), xe = k.job = ue.runIfDirty.bind(ue);
    xe.i = k, xe.id = k.uid, ue.scheduler = () => hs(xe), ro(k, !0), se();
  }, j = (k, P, z) => {
    P.component = k;
    const oe = k.vnode.props;
    k.vnode = P, k.next = null, Ph(k, P.props, oe, z), Fh(k, P.children, z), Pn(), au(k), In();
  }, M = (k, P, z, oe, Q, ie, ve, ce, ue = !1) => {
    const se = k && k.children, xe = k ? k.shapeFlag : 0, me = P.children, { patchFlag: _e, shapeFlag: Y } = P;
    if (_e > 0) {
      if (_e & 128) {
        N(
          se,
          me,
          z,
          oe,
          Q,
          ie,
          ve,
          ce,
          ue
        );
        return;
      } else if (_e & 256) {
        ne(
          se,
          me,
          z,
          oe,
          Q,
          ie,
          ve,
          ce,
          ue
        );
        return;
      }
    }
    Y & 8 ? (xe & 16 && He(se, Q, ie), me !== se && u(z, me)) : xe & 16 ? Y & 16 ? N(
      se,
      me,
      z,
      oe,
      Q,
      ie,
      ve,
      ce,
      ue
    ) : He(se, Q, ie, !0) : (xe & 8 && u(z, ""), Y & 16 && V(
      me,
      z,
      oe,
      Q,
      ie,
      ve,
      ce,
      ue
    ));
  }, ne = (k, P, z, oe, Q, ie, ve, ce, ue) => {
    k = k || No, P = P || No;
    const se = k.length, xe = P.length, me = Math.min(se, xe);
    let _e;
    for (_e = 0; _e < me; _e++) {
      const Y = P[_e] = ue ? zn(P[_e]) : Dt(P[_e]);
      y(
        k[_e],
        Y,
        z,
        null,
        Q,
        ie,
        ve,
        ce,
        ue
      );
    }
    se > xe ? He(
      k,
      Q,
      ie,
      !0,
      !1,
      me
    ) : V(
      P,
      z,
      oe,
      Q,
      ie,
      ve,
      ce,
      ue,
      me
    );
  }, N = (k, P, z, oe, Q, ie, ve, ce, ue) => {
    let se = 0;
    const xe = P.length;
    let me = k.length - 1, _e = xe - 1;
    for (; se <= me && se <= _e; ) {
      const Y = k[se], re = P[se] = ue ? zn(P[se]) : Dt(P[se]);
      if (nn(Y, re))
        y(
          Y,
          re,
          z,
          null,
          Q,
          ie,
          ve,
          ce,
          ue
        );
      else
        break;
      se++;
    }
    for (; se <= me && se <= _e; ) {
      const Y = k[me], re = P[_e] = ue ? zn(P[_e]) : Dt(P[_e]);
      if (nn(Y, re))
        y(
          Y,
          re,
          z,
          null,
          Q,
          ie,
          ve,
          ce,
          ue
        );
      else
        break;
      me--, _e--;
    }
    if (se > me) {
      if (se <= _e) {
        const Y = _e + 1, re = Y < xe ? P[Y].el : oe;
        for (; se <= _e; )
          y(
            null,
            P[se] = ue ? zn(P[se]) : Dt(P[se]),
            z,
            re,
            Q,
            ie,
            ve,
            ce,
            ue
          ), se++;
      }
    } else if (se > _e)
      for (; se <= me; )
        W(k[se], Q, ie, !0), se++;
    else {
      const Y = se, re = se, de = /* @__PURE__ */ new Map();
      for (se = re; se <= _e; se++) {
        const Je = P[se] = ue ? zn(P[se]) : Dt(P[se]);
        Je.key != null && de.set(Je.key, se);
      }
      let ge, Ee = 0;
      const Re = _e - re + 1;
      let Le = !1, Be = 0;
      const ht = new Array(Re);
      for (se = 0; se < Re; se++) ht[se] = 0;
      for (se = Y; se <= me; se++) {
        const Je = k[se];
        if (Ee >= Re) {
          W(Je, Q, ie, !0);
          continue;
        }
        let ct;
        if (Je.key != null)
          ct = de.get(Je.key);
        else
          for (ge = re; ge <= _e; ge++)
            if (ht[ge - re] === 0 && nn(Je, P[ge])) {
              ct = ge;
              break;
            }
        ct === void 0 ? W(Je, Q, ie, !0) : (ht[ct - re] = se + 1, ct >= Be ? Be = ct : Le = !0, y(
          Je,
          P[ct],
          z,
          null,
          Q,
          ie,
          ve,
          ce,
          ue
        ), Ee++);
      }
      const Ht = Le ? Mh(ht) : No;
      for (ge = Ht.length - 1, se = Re - 1; se >= 0; se--) {
        const Je = re + se, ct = P[Je], Kt = P[Je + 1], wt = Je + 1 < xe ? (
          // #13559, fallback to el placeholder for unresolved async component
          Kt.el || Kt.placeholder
        ) : oe;
        ht[se] === 0 ? y(
          null,
          ct,
          z,
          wt,
          Q,
          ie,
          ve,
          ce,
          ue
        ) : Le && (ge < 0 || se !== Ht[ge] ? Z(ct, z, wt, 2) : ge--);
      }
    }
  }, Z = (k, P, z, oe, Q = null) => {
    const { el: ie, type: ve, transition: ce, children: ue, shapeFlag: se } = k;
    if (se & 6) {
      Z(k.component.subTree, P, z, oe);
      return;
    }
    if (se & 128) {
      k.suspense.move(P, z, oe);
      return;
    }
    if (se & 64) {
      ve.move(k, P, z, ot);
      return;
    }
    if (ve === fe) {
      o(ie, P, z);
      for (let me = 0; me < ue.length; me++)
        Z(ue[me], P, z, oe);
      o(k.anchor, P, z);
      return;
    }
    if (ve === po) {
      f(k, P, z);
      return;
    }
    if (oe !== 2 && se & 1 && ce)
      if (oe === 0)
        ce.beforeEnter(ie), o(ie, P, z), dt(() => ce.enter(ie), Q);
      else {
        const { leave: me, delayLeave: _e, afterLeave: Y } = ce, re = () => {
          k.ctx.isUnmounted ? l(ie) : o(ie, P, z);
        }, de = () => {
          ie._isLeaving && ie[kn](
            !0
            /* cancelled */
          ), me(ie, () => {
            re(), Y && Y();
          });
        };
        _e ? _e(ie, re, de) : de();
      }
    else
      o(ie, P, z);
  }, W = (k, P, z, oe = !1, Q = !1) => {
    const {
      type: ie,
      props: ve,
      ref: ce,
      children: ue,
      dynamicChildren: se,
      shapeFlag: xe,
      patchFlag: me,
      dirs: _e,
      cacheIndex: Y
    } = k;
    if (me === -2 && (Q = !1), ce != null && (Pn(), zo(ce, null, z, k, !0), In()), Y != null && (P.renderCache[Y] = void 0), xe & 256) {
      P.ctx.deactivate(k);
      return;
    }
    const re = xe & 1 && _e, de = !Yn(k);
    let ge;
    if (de && (ge = ve && ve.onVnodeBeforeUnmount) && Mt(ge, P, k), xe & 6)
      Ae(k.component, z, oe);
    else {
      if (xe & 128) {
        k.suspense.unmount(z, oe);
        return;
      }
      re && fn(k, null, P, "beforeUnmount"), xe & 64 ? k.type.remove(
        k,
        P,
        z,
        ot,
        oe
      ) : se && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !se.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (ie !== fe || me > 0 && me & 64) ? He(
        se,
        P,
        z,
        !1,
        !0
      ) : (ie === fe && me & 384 || !Q && xe & 16) && He(ue, P, z), oe && $e(k);
    }
    (de && (ge = ve && ve.onVnodeUnmounted) || re) && dt(() => {
      ge && Mt(ge, P, k), re && fn(k, null, P, "unmounted");
    }, z);
  }, $e = (k) => {
    const { type: P, el: z, anchor: oe, transition: Q } = k;
    if (P === fe) {
      De(z, oe);
      return;
    }
    if (P === po) {
      g(k);
      return;
    }
    const ie = () => {
      l(z), Q && !Q.persisted && Q.afterLeave && Q.afterLeave();
    };
    if (k.shapeFlag & 1 && Q && !Q.persisted) {
      const { leave: ve, delayLeave: ce } = Q, ue = () => ve(z, ie);
      ce ? ce(k.el, ie, ue) : ue();
    } else
      ie();
  }, De = (k, P) => {
    let z;
    for (; k !== P; )
      z = h(k), l(k), k = z;
    l(P);
  }, Ae = (k, P, z) => {
    const { bum: oe, scope: Q, job: ie, subTree: ve, um: ce, m: ue, a: se } = k;
    Hi(ue), Hi(se), oe && Ho(oe), Q.stop(), ie && (ie.flags |= 8, W(ve, k, P, z)), ce && dt(ce, P), dt(() => {
      k.isUnmounted = !0;
    }, P);
  }, He = (k, P, z, oe = !1, Q = !1, ie = 0) => {
    for (let ve = ie; ve < k.length; ve++)
      W(k[ve], P, z, oe, Q);
  }, Ce = (k) => {
    if (k.shapeFlag & 6)
      return Ce(k.component.subTree);
    if (k.shapeFlag & 128)
      return k.suspense.next();
    const P = h(k.anchor || k.el), z = P && P[rd];
    return z ? h(z) : P;
  };
  let be = !1;
  const Ie = (k, P, z) => {
    k == null ? P._vnode && W(P._vnode, null, null, !0) : y(
      P._vnode || null,
      k,
      P,
      null,
      null,
      null,
      z
    ), P._vnode = k, be || (be = !0, au(), Bi(), be = !1);
  }, ot = {
    p: y,
    um: W,
    m: Z,
    r: $e,
    mt: J,
    mc: V,
    pc: M,
    pbc: E,
    n: Ce,
    o: e
  };
  let ze, je;
  return t && ([ze, je] = t(
    ot
  )), {
    render: Ie,
    hydrate: ze,
    createApp: Oh(Ie, ze)
  };
}
function Zr({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function ro({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Vd(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Es(e, t, n = !1) {
  const o = e.children, l = t.children;
  if (we(o) && we(l))
    for (let i = 0; i < o.length; i++) {
      const r = o[i];
      let a = l[i];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = l[i] = zn(l[i]), a.el = r.el), !n && a.patchFlag !== -2 && Es(r, a)), a.type === Xn && // avoid cached text nodes retaining detached dom nodes
      a.patchFlag !== -1 && (a.el = r.el), a.type === rt && !a.el && (a.el = r.el);
    }
}
function Mh(e) {
  const t = e.slice(), n = [0];
  let o, l, i, r, a;
  const s = e.length;
  for (o = 0; o < s; o++) {
    const c = e[o];
    if (c !== 0) {
      if (l = n[n.length - 1], e[l] < c) {
        t[o] = l, n.push(o);
        continue;
      }
      for (i = 0, r = n.length - 1; i < r; )
        a = i + r >> 1, e[n[a]] < c ? i = a + 1 : r = a;
      c < e[n[i]] && (i > 0 && (t[o] = n[i - 1]), n[i] = o);
    }
  }
  for (i = n.length, r = n[i - 1]; i-- > 0; )
    n[i] = r, r = t[r];
  return n;
}
function Ld(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Ld(t);
}
function Hi(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Nd = Symbol.for("v-scx"), Bd = () => vn(Nd);
function jt(e, t) {
  return Zl(e, null, t);
}
function Or(e, t) {
  return Zl(
    e,
    null,
    { flush: "post" }
  );
}
function Os(e, t) {
  return Zl(
    e,
    null,
    { flush: "sync" }
  );
}
function pe(e, t, n) {
  return Zl(e, t, n);
}
function Zl(e, t, n = Ve) {
  const { immediate: o, deep: l, flush: i, once: r } = n, a = Ye({}, n), s = t && o || !t && i !== "post";
  let c;
  if (Zo) {
    if (i === "sync") {
      const p = Bd();
      c = p.__watcherHandles || (p.__watcherHandles = []);
    } else if (!s) {
      const p = () => {
      };
      return p.stop = Yt, p.resume = Yt, p.pause = Yt, p;
    }
  }
  const u = gt;
  a.call = (p, v, y) => Qt(p, u, v, y);
  let d = !1;
  i === "post" ? a.scheduler = (p) => {
    dt(p, u && u.suspense);
  } : i !== "sync" && (d = !0, a.scheduler = (p, v) => {
    v ? p() : hs(p);
  }), a.augmentJob = (p) => {
    t && (p.flags |= 4), d && (p.flags |= 2, u && (p.id = u.uid, p.i = u));
  };
  const h = $v(e, t, a);
  return Zo && (c ? c.push(h) : s && h()), h;
}
function Dh(e, t, n) {
  const o = this.proxy, l = nt(e) ? e.includes(".") ? jd(o, e) : () => o[e] : e.bind(o, o);
  let i;
  Se(t) ? i = t : (i = t.handler, n = t);
  const r = go(this), a = Zl(l, i.bind(o), n);
  return r(), a;
}
function jd(e, t) {
  const n = t.split(".");
  return () => {
    let o = e;
    for (let l = 0; l < n.length && o; l++)
      o = o[n[l]];
    return o;
  };
}
function Ut(e, t, n = Ve) {
  const o = Xe(), l = ft(t), i = Vt(t), r = Ud(e, l), a = ps((s, c) => {
    let u, d = Ve, h;
    return Os(() => {
      const p = e[l];
      $t(u, p) && (u = p, c());
    }), {
      get() {
        return s(), n.get ? n.get(u) : u;
      },
      set(p) {
        const v = n.set ? n.set(p) : p;
        if (!$t(v, u) && !(d !== Ve && $t(p, d)))
          return;
        const y = o.vnode.props;
        y && // check if parent has passed v-model
        (t in y || l in y || i in y) && (`onUpdate:${t}` in y || `onUpdate:${l}` in y || `onUpdate:${i}` in y) || (u = p, c()), o.emit(`update:${t}`, v), $t(p, v) && $t(p, d) && !$t(v, h) && c(), d = p, h = v;
      }
    };
  });
  return a[Symbol.iterator] = () => {
    let s = 0;
    return {
      next() {
        return s < 2 ? { value: s++ ? r || Ve : a, done: !1 } : { done: !0 };
      }
    };
  }, a;
}
const Ud = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ft(t)}Modifiers`] || e[`${Vt(t)}Modifiers`];
function qh(e, t, ...n) {
  if (e.isUnmounted) return;
  const o = e.vnode.props || Ve;
  let l = n;
  const i = t.startsWith("update:"), r = i && Ud(o, t.slice(7));
  r && (r.trim && (l = n.map((u) => nt(u) ? u.trim() : u)), r.number && (l = n.map($i)));
  let a, s = o[a = Uo(t)] || // also try camelCase event handler (#2249)
  o[a = Uo(ft(t))];
  !s && i && (s = o[a = Uo(Vt(t))]), s && Qt(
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
    e.emitted[a] = !0, Qt(
      c,
      e,
      6,
      l
    );
  }
}
const Vh = /* @__PURE__ */ new WeakMap();
function Hd(e, t, n = !1) {
  const o = n ? Vh : t.emitsCache, l = o.get(e);
  if (l !== void 0)
    return l;
  const i = e.emits;
  let r = {}, a = !1;
  if (!Se(e)) {
    const s = (c) => {
      const u = Hd(c, t, !0);
      u && (a = !0, Ye(r, u));
    };
    !n && t.mixins.length && t.mixins.forEach(s), e.extends && s(e.extends), e.mixins && e.mixins.forEach(s);
  }
  return !i && !a ? (Ge(e) && o.set(e, null), null) : (we(i) ? i.forEach((s) => r[s] = null) : Ye(r, i), Ge(e) && o.set(e, r), r);
}
function Ar(e, t) {
  return !e || !zl(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Ue(e, t[0].toLowerCase() + t.slice(1)) || Ue(e, Vt(t)) || Ue(e, t));
}
function ki(e) {
  const {
    type: t,
    vnode: n,
    proxy: o,
    withProxy: l,
    propsOptions: [i],
    slots: r,
    attrs: a,
    emit: s,
    render: c,
    renderCache: u,
    props: d,
    data: h,
    setupState: p,
    ctx: v,
    inheritAttrs: y
  } = e, w = Ll(e);
  let _, b;
  try {
    if (n.shapeFlag & 4) {
      const g = l || o, S = g;
      _ = Dt(
        c.call(
          S,
          g,
          u,
          d,
          p,
          h,
          v
        )
      ), b = a;
    } else {
      const g = t;
      _ = Dt(
        g.length > 1 ? g(
          d,
          { attrs: a, slots: r, emit: s }
        ) : g(
          d,
          null
        )
      ), b = t.props ? a : Nh(a);
    }
  } catch (g) {
    Il.length = 0, Eo(g, e, 1), _ = B(rt);
  }
  let f = _;
  if (b && y !== !1) {
    const g = Object.keys(b), { shapeFlag: S } = f;
    g.length && S & 7 && (i && g.some(ns) && (b = Bh(
      b,
      i
    )), f = an(f, b, !1, !0));
  }
  return n.dirs && (f = an(f, null, !1, !0), f.dirs = f.dirs ? f.dirs.concat(n.dirs) : n.dirs), n.transition && $n(f, n.transition), _ = f, Ll(w), _;
}
function Lh(e, t = !0) {
  let n;
  for (let o = 0; o < e.length; o++) {
    const l = e[o];
    if (Fn(l)) {
      if (l.type !== rt || l.children === "v-if") {
        if (n)
          return;
        n = l;
      }
    } else
      return;
  }
  return n;
}
const Nh = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || zl(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Bh = (e, t) => {
  const n = {};
  for (const o in e)
    (!ns(o) || !(o.slice(9) in t)) && (n[o] = e[o]);
  return n;
};
function jh(e, t, n) {
  const { props: o, children: l, component: i } = e, { props: r, children: a, patchFlag: s } = t, c = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && s >= 0) {
    if (s & 1024)
      return !0;
    if (s & 16)
      return o ? _u(o, r, c) : !!r;
    if (s & 8) {
      const u = t.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        const h = u[d];
        if (r[h] !== o[h] && !Ar(c, h))
          return !0;
      }
    }
  } else
    return (l || a) && (!a || !a.$stable) ? !0 : o === r ? !1 : o ? r ? _u(o, r, c) : !0 : !!r;
  return !1;
}
function _u(e, t, n) {
  const o = Object.keys(t);
  if (o.length !== Object.keys(e).length)
    return !0;
  for (let l = 0; l < o.length; l++) {
    const i = o[l];
    if (t[i] !== e[i] && !Ar(n, i))
      return !0;
  }
  return !1;
}
function Tr({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const o = t.subTree;
    if (o.suspense && o.suspense.activeBranch === e && (o.el = e.el), o === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Ki = (e) => e.__isSuspense;
let Pa = 0;
const Uh = {
  name: "Suspense",
  // In order to make Suspense tree-shakable, we need to avoid importing it
  // directly in the renderer. The renderer checks for the __isSuspense flag
  // on a vnode's type and calls the `process` method, passing in renderer
  // internals.
  __isSuspense: !0,
  process(e, t, n, o, l, i, r, a, s, c) {
    if (e == null)
      Kh(
        t,
        n,
        o,
        l,
        i,
        r,
        a,
        s,
        c
      );
    else {
      if (i && i.deps > 0 && !e.suspense.isInFallback) {
        t.suspense = e.suspense, t.suspense.vnode = t, t.el = e.el;
        return;
      }
      zh(
        e,
        t,
        n,
        o,
        l,
        r,
        a,
        s,
        c
      );
    }
  },
  hydrate: Wh,
  normalize: Gh
}, Hh = Uh;
function Bl(e, t) {
  const n = e.props && e.props[t];
  Se(n) && n();
}
function Kh(e, t, n, o, l, i, r, a, s) {
  const {
    p: c,
    o: { createElement: u }
  } = s, d = u("div"), h = e.suspense = Kd(
    e,
    l,
    o,
    t,
    d,
    n,
    i,
    r,
    a,
    s
  );
  c(
    null,
    h.pendingBranch = e.ssContent,
    d,
    null,
    o,
    h,
    i,
    r
  ), h.deps > 0 ? (Bl(e, "onPending"), Bl(e, "onFallback"), c(
    null,
    e.ssFallback,
    t,
    n,
    o,
    null,
    // fallback tree will not have suspense context
    i,
    r
  ), Wo(h, e.ssFallback)) : h.resolve(!1, !0);
}
function zh(e, t, n, o, l, i, r, a, { p: s, um: c, o: { createElement: u } }) {
  const d = t.suspense = e.suspense;
  d.vnode = t, t.el = e.el;
  const h = t.ssContent, p = t.ssFallback, { activeBranch: v, pendingBranch: y, isInFallback: w, isHydrating: _ } = d;
  if (y)
    d.pendingBranch = h, nn(y, h) ? (s(
      y,
      h,
      d.hiddenContainer,
      null,
      l,
      d,
      i,
      r,
      a
    ), d.deps <= 0 ? d.resolve() : w && (_ || (s(
      v,
      p,
      n,
      o,
      l,
      null,
      // fallback tree will not have suspense context
      i,
      r,
      a
    ), Wo(d, p)))) : (d.pendingId = Pa++, _ ? (d.isHydrating = !1, d.activeBranch = y) : c(y, l, d), d.deps = 0, d.effects.length = 0, d.hiddenContainer = u("div"), w ? (s(
      null,
      h,
      d.hiddenContainer,
      null,
      l,
      d,
      i,
      r,
      a
    ), d.deps <= 0 ? d.resolve() : (s(
      v,
      p,
      n,
      o,
      l,
      null,
      // fallback tree will not have suspense context
      i,
      r,
      a
    ), Wo(d, p))) : v && nn(v, h) ? (s(
      v,
      h,
      n,
      o,
      l,
      d,
      i,
      r,
      a
    ), d.resolve(!0)) : (s(
      null,
      h,
      d.hiddenContainer,
      null,
      l,
      d,
      i,
      r,
      a
    ), d.deps <= 0 && d.resolve()));
  else if (v && nn(v, h))
    s(
      v,
      h,
      n,
      o,
      l,
      d,
      i,
      r,
      a
    ), Wo(d, h);
  else if (Bl(t, "onPending"), d.pendingBranch = h, h.shapeFlag & 512 ? d.pendingId = h.component.suspenseId : d.pendingId = Pa++, s(
    null,
    h,
    d.hiddenContainer,
    null,
    l,
    d,
    i,
    r,
    a
  ), d.deps <= 0)
    d.resolve();
  else {
    const { timeout: b, pendingId: f } = d;
    b > 0 ? setTimeout(() => {
      d.pendingId === f && d.fallback(p);
    }, b) : b === 0 && d.fallback(p);
  }
}
function Kd(e, t, n, o, l, i, r, a, s, c, u = !1) {
  const {
    p: d,
    m: h,
    um: p,
    n: v,
    o: { parentNode: y, remove: w }
  } = c;
  let _;
  const b = Yh(e);
  b && t && t.pendingBranch && (_ = t.pendingId, t.deps++);
  const f = e.props ? Fi(e.props.timeout) : void 0, g = i, S = {
    vnode: e,
    parent: t,
    parentComponent: n,
    namespace: r,
    container: o,
    hiddenContainer: l,
    deps: 0,
    pendingId: Pa++,
    timeout: typeof f == "number" ? f : -1,
    activeBranch: null,
    pendingBranch: null,
    isInFallback: !u,
    isHydrating: u,
    isUnmounted: !1,
    effects: [],
    resolve(O = !1, R = !1) {
      const {
        vnode: V,
        activeBranch: x,
        pendingBranch: E,
        pendingId: A,
        effects: $,
        parentComponent: U,
        container: J
      } = S;
      let X = !1;
      S.isHydrating ? S.isHydrating = !1 : O || (X = x && E.transition && E.transition.mode === "out-in", X && (x.transition.afterLeave = () => {
        A === S.pendingId && (h(
          E,
          J,
          i === g ? v(x) : i,
          0
        ), ql($));
      }), x && (y(x.el) === J && (i = v(x)), p(x, U, S, !0)), X || h(E, J, i, 0)), Wo(S, E), S.pendingBranch = null, S.isInFallback = !1;
      let H = S.parent, j = !1;
      for (; H; ) {
        if (H.pendingBranch) {
          H.effects.push(...$), j = !0;
          break;
        }
        H = H.parent;
      }
      !j && !X && ql($), S.effects = [], b && t && t.pendingBranch && _ === t.pendingId && (t.deps--, t.deps === 0 && !R && t.resolve()), Bl(V, "onResolve");
    },
    fallback(O) {
      if (!S.pendingBranch)
        return;
      const { vnode: R, activeBranch: V, parentComponent: x, container: E, namespace: A } = S;
      Bl(R, "onFallback");
      const $ = v(V), U = () => {
        S.isInFallback && (d(
          null,
          O,
          E,
          $,
          x,
          null,
          // fallback tree will not have suspense context
          A,
          a,
          s
        ), Wo(S, O));
      }, J = O.transition && O.transition.mode === "out-in";
      J && (V.transition.afterLeave = U), S.isInFallback = !0, p(
        V,
        x,
        null,
        // no suspense so unmount hooks fire now
        !0
        // shouldRemove
      ), J || U();
    },
    move(O, R, V) {
      S.activeBranch && h(S.activeBranch, O, R, V), S.container = O;
    },
    next() {
      return S.activeBranch && v(S.activeBranch);
    },
    registerDep(O, R, V) {
      const x = !!S.pendingBranch;
      x && S.deps++;
      const E = O.vnode.el;
      O.asyncDep.catch((A) => {
        Eo(A, O, 0);
      }).then((A) => {
        if (O.isUnmounted || S.isUnmounted || S.pendingId !== O.suspenseId)
          return;
        O.asyncResolved = !0;
        const { vnode: $ } = O;
        $a(O, A, !1), E && ($.el = E);
        const U = !E && O.subTree.el;
        R(
          O,
          $,
          // component may have been moved before resolve.
          // if this is not a hydration, instance.subTree will be the comment
          // placeholder.
          y(E || O.subTree.el),
          // anchor will not be used if this is hydration, so only need to
          // consider the comment placeholder case.
          E ? null : v(O.subTree),
          S,
          r,
          V
        ), U && w(U), Tr(O, $.el), x && --S.deps === 0 && S.resolve();
      });
    },
    unmount(O, R) {
      S.isUnmounted = !0, S.activeBranch && p(
        S.activeBranch,
        n,
        O,
        R
      ), S.pendingBranch && p(
        S.pendingBranch,
        n,
        O,
        R
      );
    }
  };
  return S;
}
function Wh(e, t, n, o, l, i, r, a, s) {
  const c = t.suspense = Kd(
    t,
    o,
    n,
    e.parentNode,
    // eslint-disable-next-line no-restricted-globals
    document.createElement("div"),
    null,
    l,
    i,
    r,
    a,
    !0
  ), u = s(
    e,
    c.pendingBranch = t.ssContent,
    n,
    c,
    i,
    r
  );
  return c.deps === 0 && c.resolve(!1, !0), u;
}
function Gh(e) {
  const { shapeFlag: t, children: n } = e, o = t & 32;
  e.ssContent = wu(
    o ? n.default : n
  ), e.ssFallback = o ? wu(n.fallback) : B(rt);
}
function wu(e) {
  let t;
  if (Se(e)) {
    const n = mo && e._c;
    n && (e._d = !1, C()), e = e(), n && (e._d = !0, t = At, Wd());
  }
  return we(e) && (e = Lh(e)), e = Dt(e), t && !e.dynamicChildren && (e.dynamicChildren = t.filter((n) => n !== e)), e;
}
function zd(e, t) {
  t && t.pendingBranch ? we(e) ? t.effects.push(...e) : t.effects.push(e) : ql(e);
}
function Wo(e, t) {
  e.activeBranch = t;
  const { vnode: n, parentComponent: o } = e;
  let l = t.el;
  for (; !l && t.component; )
    t = t.component.subTree, l = t.el;
  n.el = l, o && o.subTree === n && (o.vnode.el = l, Tr(o, l));
}
function Yh(e) {
  const t = e.props && e.props.suspensible;
  return t != null && t !== !1;
}
const fe = Symbol.for("v-fgt"), Xn = Symbol.for("v-txt"), rt = Symbol.for("v-cmt"), po = Symbol.for("v-stc"), Il = [];
let At = null;
function C(e = !1) {
  Il.push(At = e ? null : []);
}
function Wd() {
  Il.pop(), At = Il[Il.length - 1] || null;
}
let mo = 1;
function jl(e, t = !1) {
  mo += e, e < 0 && At && t && (At.hasOnce = !0);
}
function Gd(e) {
  return e.dynamicChildren = mo > 0 ? At || No : null, Wd(), mo > 0 && At && At.push(e), e;
}
function F(e, t, n, o, l, i) {
  return Gd(
    L(
      e,
      t,
      n,
      o,
      l,
      i,
      !0
    )
  );
}
function K(e, t, n, o, l) {
  return Gd(
    B(
      e,
      t,
      n,
      o,
      l,
      !0
    )
  );
}
function Fn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function nn(e, t) {
  return e.type === t.type && e.key === t.key;
}
function Xh(e) {
}
const Yd = ({ key: e }) => e ?? null, Si = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? nt(e) || at(e) || Se(e) ? { i: yt, r: e, k: t, f: !!n } : e : null);
function L(e, t = null, n = null, o = 0, l = null, i = e === fe ? 0 : 1, r = !1, a = !1) {
  const s = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Yd(t),
    ref: t && Si(t),
    scopeId: _r,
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
    patchFlag: o,
    dynamicProps: l,
    dynamicChildren: null,
    appContext: null,
    ctx: yt
  };
  return a ? (As(s, n), i & 128 && e.normalize(s)) : n && (s.shapeFlag |= nt(n) ? 8 : 16), mo > 0 && // avoid a block node from tracking itself
  !r && // has current parent block
  At && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (s.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  s.patchFlag !== 32 && At.push(s), s;
}
const B = Jh;
function Jh(e, t = null, n = null, o = 0, l = null, i = !1) {
  if ((!e || e === _d) && (e = rt), Fn(e)) {
    const a = an(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && As(a, n), mo > 0 && !i && At && (a.shapeFlag & 6 ? At[At.indexOf(e)] = a : At.push(a)), a.patchFlag = -2, a;
  }
  if (lm(e) && (e = e.__vccOpts), t) {
    t = bn(t);
    let { class: a, style: s } = t;
    a && !nt(a) && (t.class = it(a)), Ge(s) && (br(s) && !we(s) && (s = Ye({}, s)), t.style = Xt(s));
  }
  const r = nt(e) ? 1 : Ki(e) ? 128 : ad(e) ? 64 : Ge(e) ? 4 : Se(e) ? 2 : 0;
  return L(
    e,
    t,
    n,
    o,
    l,
    r,
    i,
    !0
  );
}
function bn(e) {
  return e ? br(e) || Td(e) ? Ye({}, e) : e : null;
}
function an(e, t, n = !1, o = !1) {
  const { props: l, ref: i, patchFlag: r, children: a, transition: s } = e, c = t ? ke(l || {}, t) : l, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && Yd(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? we(i) ? i.concat(Si(t)) : [i, Si(t)] : Si(t)
    ) : i,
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
    patchFlag: t && e.type !== fe ? r === -1 ? 16 : r | 16 : r,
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
    ssContent: e.ssContent && an(e.ssContent),
    ssFallback: e.ssFallback && an(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return s && o && $n(
    u,
    s.clone(u)
  ), u;
}
function ye(e = " ", t = 0) {
  return B(Xn, null, e, t);
}
function Xd(e, t) {
  const n = B(po, null, e);
  return n.staticCount = t, n;
}
function ee(e = "", t = !1) {
  return t ? (C(), K(rt, null, e)) : B(rt, null, e);
}
function Dt(e) {
  return e == null || typeof e == "boolean" ? B(rt) : we(e) ? B(
    fe,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Fn(e) ? zn(e) : B(Xn, null, String(e));
}
function zn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : an(e);
}
function As(e, t) {
  let n = 0;
  const { shapeFlag: o } = e;
  if (t == null)
    t = null;
  else if (we(t))
    n = 16;
  else if (typeof t == "object")
    if (o & 65) {
      const l = t.default;
      l && (l._c && (l._d = !1), As(e, l()), l._c && (l._d = !0));
      return;
    } else {
      n = 32;
      const l = t._;
      !l && !Td(t) ? t._ctx = yt : l === 3 && yt && (yt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Se(t) ? (t = { default: t, _ctx: yt }, n = 32) : (t = String(t), o & 64 ? (n = 16, t = [ye(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function ke(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const o = e[n];
    for (const l in o)
      if (l === "class")
        t.class !== o.class && (t.class = it([t.class, o.class]));
      else if (l === "style")
        t.style = Xt([t.style, o.style]);
      else if (zl(l)) {
        const i = t[l], r = o[l];
        r && i !== r && !(we(i) && i.includes(r)) && (t[l] = i ? [].concat(i, r) : r);
      } else l !== "" && (t[l] = o[l]);
  }
  return t;
}
function Mt(e, t, n, o = null) {
  Qt(e, t, 7, [
    n,
    o
  ]);
}
const Zh = Ed();
let Qh = 0;
function Jd(e, t, n) {
  const o = e.type, l = (t ? t.appContext : e.appContext) || Zh, i = {
    uid: Qh++,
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
    scope: new rs(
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
    propsOptions: Id(o, l),
    emitsOptions: Hd(o, l),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Ve,
    // inheritAttrs
    inheritAttrs: o.inheritAttrs,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = qh.bind(null, i), e.ce && e.ce(i), i;
}
let gt = null;
const Xe = () => gt || yt;
let zi, Ia;
{
  const e = pr(), t = (n, o) => {
    let l;
    return (l = e[n]) || (l = e[n] = []), l.push(o), (i) => {
      l.length > 1 ? l.forEach((r) => r(i)) : l[0](i);
    };
  };
  zi = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => gt = n
  ), Ia = t(
    "__VUE_SSR_SETTERS__",
    (n) => Zo = n
  );
}
const go = (e) => {
  const t = gt;
  return zi(e), e.scope.on(), () => {
    e.scope.off(), zi(t);
  };
}, Ra = () => {
  gt && gt.scope.off(), zi(null);
};
function Zd(e) {
  return e.vnode.shapeFlag & 4;
}
let Zo = !1;
function Qd(e, t = !1, n = !1) {
  t && Ia(t);
  const { props: o, children: l } = e.vnode, i = Zd(e);
  Th(e, o, i, t), $h(e, l, n || t);
  const r = i ? em(e, t) : void 0;
  return t && Ia(!1), r;
}
function em(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Ea);
  const { setup: o } = n;
  if (o) {
    Pn();
    const l = e.setupContext = o.length > 1 ? tf(e) : null, i = go(e), r = sl(
      o,
      e,
      0,
      [
        e.props,
        l
      ]
    ), a = ls(r);
    if (In(), i(), (a || e.sp) && !Yn(e) && ys(e), a) {
      if (r.then(Ra, Ra), t)
        return r.then((s) => {
          $a(e, s, t);
        }).catch((s) => {
          Eo(s, e, 0);
        });
      e.asyncDep = r;
    } else
      $a(e, r, t);
  } else
    ef(e, t);
}
function $a(e, t, n) {
  Se(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Ge(t) && (e.setupState = fs(t)), ef(e, n);
}
let Wi, Fa;
function tm(e) {
  Wi = e, Fa = (t) => {
    t.render._rc && (t.withProxy = new Proxy(t.ctx, dh));
  };
}
const nm = () => !Wi;
function ef(e, t, n) {
  const o = e.type;
  if (!e.render) {
    if (!t && Wi && !o.render) {
      const l = o.template || xs(e).template;
      if (l) {
        const { isCustomElement: i, compilerOptions: r } = e.appContext.config, { delimiters: a, compilerOptions: s } = o, c = Ye(
          Ye(
            {
              isCustomElement: i,
              delimiters: a
            },
            r
          ),
          s
        );
        o.render = Wi(l, c);
      }
    }
    e.render = o.render || Yt, Fa && Fa(e);
  }
  {
    const l = go(e);
    Pn();
    try {
      wh(e);
    } finally {
      In(), l();
    }
  }
}
const om = {
  get(e, t) {
    return Et(e, "get", ""), e[t];
  }
};
function tf(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, om),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Ql(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(fs(qi(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Pl)
        return Pl[n](e);
    },
    has(t, n) {
      return n in t || n in Pl;
    }
  })) : e.proxy;
}
function Ma(e, t = !0) {
  return Se(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function lm(e) {
  return Se(e) && "__vccOpts" in e;
}
const I = (e, t) => Tv(e, t, Zo);
function pt(e, t, n) {
  try {
    jl(-1);
    const o = arguments.length;
    return o === 2 ? Ge(t) && !we(t) ? Fn(t) ? B(e, null, [t]) : B(e, t) : B(e, null, t) : (o > 3 ? n = Array.prototype.slice.call(arguments, 2) : o === 3 && Fn(n) && (n = [n]), B(e, t, n));
  } finally {
    jl(1);
  }
}
function im() {
}
function Pr(e, t, n, o) {
  const l = n[o];
  if (l && nf(l, e))
    return l;
  const i = t();
  return i.memo = e.slice(), i.cacheIndex = o, n[o] = i;
}
function nf(e, t) {
  const n = e.memo;
  if (n.length != t.length)
    return !1;
  for (let o = 0; o < n.length; o++)
    if ($t(n[o], t[o]))
      return !1;
  return mo > 0 && At && At.push(e), !0;
}
const of = "3.5.22", rm = Yt, am = Vv, sm = Do, um = id, cm = {
  createComponentInstance: Jd,
  setupComponent: Qd,
  renderComponentRoot: ki,
  setCurrentRenderingInstance: Ll,
  isVNode: Fn,
  normalizeVNode: Dt,
  getComponentPublicInstance: Ql,
  ensureValidVNode: Cs,
  pushWarningContext: Fv,
  popWarningContext: Mv
}, dm = cm, fm = null, pm = null, vm = null;
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Da;
const Cu = typeof window < "u" && window.trustedTypes;
if (Cu)
  try {
    Da = /* @__PURE__ */ Cu.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const lf = Da ? (e) => Da.createHTML(e) : (e) => e, hm = "http://www.w3.org/2000/svg", mm = "http://www.w3.org/1998/Math/MathML", Cn = typeof document < "u" ? document : null, xu = Cn && /* @__PURE__ */ Cn.createElement("template"), gm = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, o) => {
    const l = t === "svg" ? Cn.createElementNS(hm, e) : t === "mathml" ? Cn.createElementNS(mm, e) : n ? Cn.createElement(e, { is: n }) : Cn.createElement(e);
    return e === "select" && o && o.multiple != null && l.setAttribute("multiple", o.multiple), l;
  },
  createText: (e) => Cn.createTextNode(e),
  createComment: (e) => Cn.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Cn.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, o, l, i) {
    const r = n ? n.previousSibling : t.lastChild;
    if (l && (l === i || l.nextSibling))
      for (; t.insertBefore(l.cloneNode(!0), n), !(l === i || !(l = l.nextSibling)); )
        ;
    else {
      xu.innerHTML = lf(
        o === "svg" ? `<svg>${e}</svg>` : o === "mathml" ? `<math>${e}</math>` : e
      );
      const a = xu.content;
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
      r ? r.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, Bn = "transition", _l = "animation", Qo = Symbol("_vtc"), rf = {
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
}, af = /* @__PURE__ */ Ye(
  {},
  gs,
  rf
), ym = (e) => (e.displayName = "Transition", e.props = af, e), bm = /* @__PURE__ */ ym(
  (e, { slots: t }) => pt(fd, sf(e), t)
), ao = (e, t = []) => {
  we(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, ku = (e) => e ? we(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function sf(e) {
  const t = {};
  for (const $ in e)
    $ in rf || (t[$] = e[$]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: o,
    duration: l,
    enterFromClass: i = `${n}-enter-from`,
    enterActiveClass: r = `${n}-enter-active`,
    enterToClass: a = `${n}-enter-to`,
    appearFromClass: s = i,
    appearActiveClass: c = r,
    appearToClass: u = a,
    leaveFromClass: d = `${n}-leave-from`,
    leaveActiveClass: h = `${n}-leave-active`,
    leaveToClass: p = `${n}-leave-to`
  } = e, v = _m(l), y = v && v[0], w = v && v[1], {
    onBeforeEnter: _,
    onEnter: b,
    onEnterCancelled: f,
    onLeave: g,
    onLeaveCancelled: S,
    onBeforeAppear: O = _,
    onAppear: R = b,
    onAppearCancelled: V = f
  } = t, x = ($, U, J, X) => {
    $._enterCancelled = X, Un($, U ? u : a), Un($, U ? c : r), J && J();
  }, E = ($, U) => {
    $._isLeaving = !1, Un($, d), Un($, p), Un($, h), U && U();
  }, A = ($) => (U, J) => {
    const X = $ ? R : b, H = () => x(U, $, J);
    ao(X, [U, H]), Su(() => {
      Un(U, $ ? s : i), cn(U, $ ? u : a), ku(X) || Eu(U, o, y, H);
    });
  };
  return Ye(t, {
    onBeforeEnter($) {
      ao(_, [$]), cn($, i), cn($, r);
    },
    onBeforeAppear($) {
      ao(O, [$]), cn($, s), cn($, c);
    },
    onEnter: A(!1),
    onAppear: A(!0),
    onLeave($, U) {
      $._isLeaving = !0;
      const J = () => E($, U);
      cn($, d), $._enterCancelled ? (cn($, h), qa($)) : (qa($), cn($, h)), Su(() => {
        $._isLeaving && (Un($, d), cn($, p), ku(g) || Eu($, o, w, J));
      }), ao(g, [$, J]);
    },
    onEnterCancelled($) {
      x($, !1, void 0, !0), ao(f, [$]);
    },
    onAppearCancelled($) {
      x($, !0, void 0, !0), ao(V, [$]);
    },
    onLeaveCancelled($) {
      E($), ao(S, [$]);
    }
  });
}
function _m(e) {
  if (e == null)
    return null;
  if (Ge(e))
    return [Qr(e.enter), Qr(e.leave)];
  {
    const t = Qr(e);
    return [t, t];
  }
}
function Qr(e) {
  return Fi(e);
}
function cn(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[Qo] || (e[Qo] = /* @__PURE__ */ new Set())).add(t);
}
function Un(e, t) {
  t.split(/\s+/).forEach((o) => o && e.classList.remove(o));
  const n = e[Qo];
  n && (n.delete(t), n.size || (e[Qo] = void 0));
}
function Su(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let wm = 0;
function Eu(e, t, n, o) {
  const l = e._endId = ++wm, i = () => {
    l === e._endId && o();
  };
  if (n != null)
    return setTimeout(i, n);
  const { type: r, timeout: a, propCount: s } = uf(e, t);
  if (!r)
    return o();
  const c = r + "end";
  let u = 0;
  const d = () => {
    e.removeEventListener(c, h), i();
  }, h = (p) => {
    p.target === e && ++u >= s && d();
  };
  setTimeout(() => {
    u < s && d();
  }, a + 1), e.addEventListener(c, h);
}
function uf(e, t) {
  const n = window.getComputedStyle(e), o = (v) => (n[v] || "").split(", "), l = o(`${Bn}Delay`), i = o(`${Bn}Duration`), r = Ou(l, i), a = o(`${_l}Delay`), s = o(`${_l}Duration`), c = Ou(a, s);
  let u = null, d = 0, h = 0;
  t === Bn ? r > 0 && (u = Bn, d = r, h = i.length) : t === _l ? c > 0 && (u = _l, d = c, h = s.length) : (d = Math.max(r, c), u = d > 0 ? r > c ? Bn : _l : null, h = u ? u === Bn ? i.length : s.length : 0);
  const p = u === Bn && /\b(?:transform|all)(?:,|$)/.test(
    o(`${Bn}Property`).toString()
  );
  return {
    type: u,
    timeout: d,
    propCount: h,
    hasTransform: p
  };
}
function Ou(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, o) => Au(n) + Au(e[o])));
}
function Au(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function qa(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Cm(e, t, n) {
  const o = e[Qo];
  o && (t = (t ? [t, ...o] : [...o]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Gi = Symbol("_vod"), cf = Symbol("_vsh"), qt = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Gi] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : wl(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: o }) {
    !t != !n && (o ? t ? (o.beforeEnter(e), wl(e, !0), o.enter(e)) : o.leave(e, () => {
      wl(e, !1);
    }) : wl(e, t));
  },
  beforeUnmount(e, { value: t }) {
    wl(e, t);
  }
};
function wl(e, t) {
  e.style.display = t ? e[Gi] : "none", e[cf] = !t;
}
function xm() {
  qt.getSSRProps = ({ value: e }) => {
    if (!e)
      return { style: { display: "none" } };
  };
}
const df = Symbol("");
function km(e) {
  const t = Xe();
  if (!t)
    return;
  const n = t.ut = (l = e(t.proxy)) => {
    Array.from(
      document.querySelectorAll(`[data-v-owner="${t.uid}"]`)
    ).forEach((i) => Yi(i, l));
  }, o = () => {
    const l = e(t.proxy);
    t.ce ? Yi(t.ce, l) : Va(t.subTree, l), n(l);
  };
  ul(() => {
    ql(o);
  }), Ne(() => {
    pe(o, Yt, { flush: "post" });
    const l = new MutationObserver(o);
    l.observe(t.subTree.el.parentNode, { childList: !0 }), _t(() => l.disconnect());
  });
}
function Va(e, t) {
  if (e.shapeFlag & 128) {
    const n = e.suspense;
    e = n.activeBranch, n.pendingBranch && !n.isHydrating && n.effects.push(() => {
      Va(n.activeBranch, t);
    });
  }
  for (; e.component; )
    e = e.component.subTree;
  if (e.shapeFlag & 1 && e.el)
    Yi(e.el, t);
  else if (e.type === fe)
    e.children.forEach((n) => Va(n, t));
  else if (e.type === po) {
    let { el: n, anchor: o } = e;
    for (; n && (Yi(n, t), n !== o); )
      n = n.nextSibling;
  }
}
function Yi(e, t) {
  if (e.nodeType === 1) {
    const n = e.style;
    let o = "";
    for (const l in t) {
      const i = tv(t[l]);
      n.setProperty(`--${l}`, i), o += `--${l}: ${i};`;
    }
    n[df] = o;
  }
}
const Sm = /(?:^|;)\s*display\s*:/;
function Em(e, t, n) {
  const o = e.style, l = nt(n);
  let i = !1;
  if (n && !l) {
    if (t)
      if (nt(t))
        for (const r of t.split(";")) {
          const a = r.slice(0, r.indexOf(":")).trim();
          n[a] == null && Ei(o, a, "");
        }
      else
        for (const r in t)
          n[r] == null && Ei(o, r, "");
    for (const r in n)
      r === "display" && (i = !0), Ei(o, r, n[r]);
  } else if (l) {
    if (t !== n) {
      const r = o[df];
      r && (n += ";" + r), o.cssText = n, i = Sm.test(n);
    }
  } else t && e.removeAttribute("style");
  Gi in e && (e[Gi] = i ? o.display : "", e[cf] && (o.display = "none"));
}
const Tu = /\s*!important$/;
function Ei(e, t, n) {
  if (we(n))
    n.forEach((o) => Ei(e, t, o));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const o = Om(e, t);
    Tu.test(n) ? e.setProperty(
      Vt(o),
      n.replace(Tu, ""),
      "important"
    ) : e[o] = n;
  }
}
const Pu = ["Webkit", "Moz", "ms"], ea = {};
function Om(e, t) {
  const n = ea[t];
  if (n)
    return n;
  let o = ft(t);
  if (o !== "filter" && o in e)
    return ea[t] = o;
  o = Wl(o);
  for (let l = 0; l < Pu.length; l++) {
    const i = Pu[l] + o;
    if (i in e)
      return ea[t] = i;
  }
  return t;
}
const Iu = "http://www.w3.org/1999/xlink";
function Ru(e, t, n, o, l, i = Qp(t)) {
  o && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Iu, t.slice(6, t.length)) : e.setAttributeNS(Iu, t, n) : n == null || i && !$c(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : rn(n) ? String(n) : n
  );
}
function $u(e, t, n, o, l) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? lf(n) : n);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const a = i === "OPTION" ? e.getAttribute("value") || "" : e.value, s = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (a !== s || !("_value" in e)) && (e.value = s), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let r = !1;
  if (n === "" || n == null) {
    const a = typeof e[t];
    a === "boolean" ? n = $c(n) : n == null && a === "string" ? (n = "", r = !0) : a === "number" && (n = 0, r = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  r && e.removeAttribute(l || t);
}
function On(e, t, n, o) {
  e.addEventListener(t, n, o);
}
function Am(e, t, n, o) {
  e.removeEventListener(t, n, o);
}
const Fu = Symbol("_vei");
function Tm(e, t, n, o, l = null) {
  const i = e[Fu] || (e[Fu] = {}), r = i[t];
  if (o && r)
    r.value = o;
  else {
    const [a, s] = Pm(t);
    if (o) {
      const c = i[t] = $m(
        o,
        l
      );
      On(e, a, c, s);
    } else r && (Am(e, a, r, s), i[t] = void 0);
  }
}
const Mu = /(?:Once|Passive|Capture)$/;
function Pm(e) {
  let t;
  if (Mu.test(e)) {
    t = {};
    let o;
    for (; o = e.match(Mu); )
      e = e.slice(0, e.length - o[0].length), t[o[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Vt(e.slice(2)), t];
}
let ta = 0;
const Im = /* @__PURE__ */ Promise.resolve(), Rm = () => ta || (Im.then(() => ta = 0), ta = Date.now());
function $m(e, t) {
  const n = (o) => {
    if (!o._vts)
      o._vts = Date.now();
    else if (o._vts <= n.attached)
      return;
    Qt(
      Fm(o, n.value),
      t,
      5,
      [o]
    );
  };
  return n.value = e, n.attached = Rm(), n;
}
function Fm(e, t) {
  if (we(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (o) => (l) => !l._stopped && o && o(l)
    );
  } else
    return t;
}
const Du = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Mm = (e, t, n, o, l, i) => {
  const r = l === "svg";
  t === "class" ? Cm(e, o, r) : t === "style" ? Em(e, n, o) : zl(t) ? ns(t) || Tm(e, t, n, o, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Dm(e, t, o, r)) ? ($u(e, t, o), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ru(e, t, o, r, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !nt(o)) ? $u(e, ft(t), o, i, t) : (t === "true-value" ? e._trueValue = o : t === "false-value" && (e._falseValue = o), Ru(e, t, o, r));
};
function Dm(e, t, n, o) {
  if (o)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Du(t) && Se(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const l = e.tagName;
    if (l === "IMG" || l === "VIDEO" || l === "CANVAS" || l === "SOURCE")
      return !1;
  }
  return Du(t) && nt(n) ? !1 : t in e;
}
const qu = {};
// @__NO_SIDE_EFFECTS__
function ff(e, t, n) {
  let o = /* @__PURE__ */ he(e, t);
  dr(o) && (o = Ye({}, o, t));
  class l extends Ir {
    constructor(r) {
      super(o, r, n);
    }
  }
  return l.def = o, l;
}
const qm = (/* @__NO_SIDE_EFFECTS__ */ (e, t) => /* @__PURE__ */ ff(e, t, xf)), Vm = typeof HTMLElement < "u" ? HTMLElement : class {
};
class Ir extends Vm {
  constructor(t, n = {}, o = Ji) {
    super(), this._def = t, this._props = n, this._createApp = o, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._ob = null, this.shadowRoot && o !== Ji ? this._root = this.shadowRoot : t.shadowRoot !== !1 ? (this.attachShadow(
      Ye({}, t.shadowRootOptions, {
        mode: "open"
      })
    ), this._root = this.shadowRoot) : this._root = this;
  }
  connectedCallback() {
    if (!this.isConnected) return;
    !this.shadowRoot && !this._resolved && this._parseSlots(), this._connected = !0;
    let t = this;
    for (; t = t && (t.parentNode || t.host); )
      if (t instanceof Ir) {
        this._parent = t;
        break;
      }
    this._instance || (this._resolved ? this._mount(this._def) : t && t._pendingResolve ? this._pendingResolve = t._pendingResolve.then(() => {
      this._pendingResolve = void 0, this._resolveDef();
    }) : this._resolveDef());
  }
  _setParent(t = this._parent) {
    t && (this._instance.parent = t._instance, this._inheritParentContext(t));
  }
  _inheritParentContext(t = this._parent) {
    t && this._app && Object.setPrototypeOf(
      this._app._context.provides,
      t._instance.provides
    );
  }
  disconnectedCallback() {
    this._connected = !1, Ke(() => {
      this._connected || (this._ob && (this._ob.disconnect(), this._ob = null), this._app && this._app.unmount(), this._instance && (this._instance.ce = void 0), this._app = this._instance = null, this._teleportTargets && (this._teleportTargets.clear(), this._teleportTargets = void 0));
    });
  }
  _processMutations(t) {
    for (const n of t)
      this._setAttr(n.attributeName);
  }
  /**
   * resolve inner component definition (handle possible async component)
   */
  _resolveDef() {
    if (this._pendingResolve)
      return;
    for (let o = 0; o < this.attributes.length; o++)
      this._setAttr(this.attributes[o].name);
    this._ob = new MutationObserver(this._processMutations.bind(this)), this._ob.observe(this, { attributes: !0 });
    const t = (o, l = !1) => {
      this._resolved = !0, this._pendingResolve = void 0;
      const { props: i, styles: r } = o;
      let a;
      if (i && !we(i))
        for (const s in i) {
          const c = i[s];
          (c === Number || c && c.type === Number) && (s in this._props && (this._props[s] = Fi(this._props[s])), (a || (a = /* @__PURE__ */ Object.create(null)))[ft(s)] = !0);
        }
      this._numberProps = a, this._resolveProps(o), this.shadowRoot && this._applyStyles(r), this._mount(o);
    }, n = this._def.__asyncLoader;
    n ? this._pendingResolve = n().then((o) => {
      o.configureApp = this._def.configureApp, t(this._def = o, !0);
    }) : t(this._def);
  }
  _mount(t) {
    this._app = this._createApp(t), this._inheritParentContext(), t.configureApp && t.configureApp(this._app), this._app._ceVNode = this._createVNode(), this._app.mount(this._root);
    const n = this._instance && this._instance.exposed;
    if (n)
      for (const o in n)
        Ue(this, o) || Object.defineProperty(this, o, {
          // unwrap ref to be consistent with public instance behavior
          get: () => m(n[o])
        });
  }
  _resolveProps(t) {
    const { props: n } = t, o = we(n) ? n : Object.keys(n || {});
    for (const l of Object.keys(this))
      l[0] !== "_" && o.includes(l) && this._setProp(l, this[l]);
    for (const l of o.map(ft))
      Object.defineProperty(this, l, {
        get() {
          return this._getProp(l);
        },
        set(i) {
          this._setProp(l, i, !0, !0);
        }
      });
  }
  _setAttr(t) {
    if (t.startsWith("data-v-")) return;
    const n = this.hasAttribute(t);
    let o = n ? this.getAttribute(t) : qu;
    const l = ft(t);
    n && this._numberProps && this._numberProps[l] && (o = Fi(o)), this._setProp(l, o, !1, !0);
  }
  /**
   * @internal
   */
  _getProp(t) {
    return this._props[t];
  }
  /**
   * @internal
   */
  _setProp(t, n, o = !0, l = !1) {
    if (n !== this._props[t] && (n === qu ? delete this._props[t] : (this._props[t] = n, t === "key" && this._app && (this._app._ceVNode.key = n)), l && this._instance && this._update(), o)) {
      const i = this._ob;
      i && (this._processMutations(i.takeRecords()), i.disconnect()), n === !0 ? this.setAttribute(Vt(t), "") : typeof n == "string" || typeof n == "number" ? this.setAttribute(Vt(t), n + "") : n || this.removeAttribute(Vt(t)), i && i.observe(this, { attributes: !0 });
    }
  }
  _update() {
    const t = this._createVNode();
    this._app && (t.appContext = this._app._context), Cf(t, this._root);
  }
  _createVNode() {
    const t = {};
    this.shadowRoot || (t.onVnodeMounted = t.onVnodeUpdated = this._renderSlots.bind(this));
    const n = B(this._def, Ye(t, this._props));
    return this._instance || (n.ce = (o) => {
      this._instance = o, o.ce = this, o.isCE = !0;
      const l = (i, r) => {
        this.dispatchEvent(
          new CustomEvent(
            i,
            dr(r[0]) ? Ye({ detail: r }, r[0]) : { detail: r }
          )
        );
      };
      o.emit = (i, ...r) => {
        l(i, r), Vt(i) !== i && l(Vt(i), r);
      }, this._setParent();
    }), n;
  }
  _applyStyles(t, n) {
    if (!t) return;
    if (n) {
      if (n === this._def || this._styleChildren.has(n))
        return;
      this._styleChildren.add(n);
    }
    const o = this._nonce;
    for (let l = t.length - 1; l >= 0; l--) {
      const i = document.createElement("style");
      o && i.setAttribute("nonce", o), i.textContent = t[l], this.shadowRoot.prepend(i);
    }
  }
  /**
   * Only called when shadowRoot is false
   */
  _parseSlots() {
    const t = this._slots = {};
    let n;
    for (; n = this.firstChild; ) {
      const o = n.nodeType === 1 && n.getAttribute("slot") || "default";
      (t[o] || (t[o] = [])).push(n), this.removeChild(n);
    }
  }
  /**
   * Only called when shadowRoot is false
   */
  _renderSlots() {
    const t = this._getSlots(), n = this._instance.type.__scopeId;
    for (let o = 0; o < t.length; o++) {
      const l = t[o], i = l.getAttribute("name") || "default", r = this._slots[i], a = l.parentNode;
      if (r)
        for (const s of r) {
          if (n && s.nodeType === 1) {
            const c = n + "-s", u = document.createTreeWalker(s, 1);
            s.setAttribute(c, "");
            let d;
            for (; d = u.nextNode(); )
              d.setAttribute(c, "");
          }
          a.insertBefore(s, l);
        }
      else
        for (; l.firstChild; ) a.insertBefore(l.firstChild, l);
      a.removeChild(l);
    }
  }
  /**
   * @internal
   */
  _getSlots() {
    const t = [this];
    return this._teleportTargets && t.push(...this._teleportTargets), t.reduce((n, o) => (n.push(...Array.from(o.querySelectorAll("slot"))), n), []);
  }
  /**
   * @internal
   */
  _injectChildStyle(t) {
    this._applyStyles(t.styles, t);
  }
  /**
   * @internal
   */
  _removeChildStyle(t) {
  }
}
function pf(e) {
  const t = Xe(), n = t && t.ce;
  return n || null;
}
function Lm() {
  const e = pf();
  return e && e.shadowRoot;
}
function Nm(e = "$style") {
  {
    const t = Xe();
    if (!t)
      return Ve;
    const n = t.type.__cssModules;
    if (!n)
      return Ve;
    const o = n[e];
    return o || Ve;
  }
}
const vf = /* @__PURE__ */ new WeakMap(), hf = /* @__PURE__ */ new WeakMap(), Xi = Symbol("_moveCb"), Vu = Symbol("_enterCb"), Bm = (e) => (delete e.props.mode, e), jm = /* @__PURE__ */ Bm({
  name: "TransitionGroup",
  props: /* @__PURE__ */ Ye({}, af, {
    tag: String,
    moveClass: String
  }),
  setup(e, { slots: t }) {
    const n = Xe(), o = ms();
    let l, i;
    return mn(() => {
      if (!l.length)
        return;
      const r = e.moveClass || `${e.name || "v"}-move`;
      if (!zm(
        l[0].el,
        n.vnode.el,
        r
      )) {
        l = [];
        return;
      }
      l.forEach(Um), l.forEach(Hm);
      const a = l.filter(Km);
      qa(n.vnode.el), a.forEach((s) => {
        const c = s.el, u = c.style;
        cn(c, r), u.transform = u.webkitTransform = u.transitionDuration = "";
        const d = c[Xi] = (h) => {
          h && h.target !== c || (!h || h.propertyName.endsWith("transform")) && (c.removeEventListener("transitionend", d), c[Xi] = null, Un(c, r));
        };
        c.addEventListener("transitionend", d);
      }), l = [];
    }), () => {
      const r = Fe(e), a = sf(r);
      let s = r.tag || fe;
      if (l = [], i)
        for (let c = 0; c < i.length; c++) {
          const u = i[c];
          u.el && u.el instanceof Element && (l.push(u), $n(
            u,
            Jo(
              u,
              a,
              o,
              n
            )
          ), vf.set(
            u,
            u.el.getBoundingClientRect()
          ));
        }
      i = t.default ? Cr(t.default()) : [];
      for (let c = 0; c < i.length; c++) {
        const u = i[c];
        u.key != null && $n(
          u,
          Jo(u, a, o, n)
        );
      }
      return B(s, null, i);
    };
  }
}), mf = jm;
function Um(e) {
  const t = e.el;
  t[Xi] && t[Xi](), t[Vu] && t[Vu]();
}
function Hm(e) {
  hf.set(e, e.el.getBoundingClientRect());
}
function Km(e) {
  const t = vf.get(e), n = hf.get(e), o = t.left - n.left, l = t.top - n.top;
  if (o || l) {
    const i = e.el.style;
    return i.transform = i.webkitTransform = `translate(${o}px,${l}px)`, i.transitionDuration = "0s", e;
  }
}
function zm(e, t, n) {
  const o = e.cloneNode(), l = e[Qo];
  l && l.forEach((a) => {
    a.split(/\s+/).forEach((s) => s && o.classList.remove(s));
  }), n.split(/\s+/).forEach((a) => a && o.classList.add(a)), o.style.display = "none";
  const i = t.nodeType === 1 ? t : t.parentNode;
  i.appendChild(o);
  const { hasTransform: r } = uf(o);
  return i.removeChild(o), r;
}
const to = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return we(t) ? (n) => Ho(t, n) : t;
};
function Wm(e) {
  e.target.composing = !0;
}
function Lu(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Jt = Symbol("_assign"), yo = {
  created(e, { modifiers: { lazy: t, trim: n, number: o } }, l) {
    e[Jt] = to(l);
    const i = o || l.props && l.props.type === "number";
    On(e, t ? "change" : "input", (r) => {
      if (r.target.composing) return;
      let a = e.value;
      n && (a = a.trim()), i && (a = $i(a)), e[Jt](a);
    }), n && On(e, "change", () => {
      e.value = e.value.trim();
    }), t || (On(e, "compositionstart", Wm), On(e, "compositionend", Lu), On(e, "change", Lu));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: o, trim: l, number: i } }, r) {
    if (e[Jt] = to(r), e.composing) return;
    const a = (i || e.type === "number") && !/^0\d/.test(e.value) ? $i(e.value) : e.value, s = t ?? "";
    a !== s && (document.activeElement === e && e.type !== "range" && (o && t === n || l && e.value.trim() === s) || (e.value = s));
  }
}, Ts = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Jt] = to(n), On(e, "change", () => {
      const o = e._modelValue, l = el(e), i = e.checked, r = e[Jt];
      if (we(o)) {
        const a = vr(o, l), s = a !== -1;
        if (i && !s)
          r(o.concat(l));
        else if (!i && s) {
          const c = [...o];
          c.splice(a, 1), r(c);
        }
      } else if (xo(o)) {
        const a = new Set(o);
        i ? a.add(l) : a.delete(l), r(a);
      } else
        r(gf(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Nu,
  beforeUpdate(e, t, n) {
    e[Jt] = to(n), Nu(e, t, n);
  }
};
function Nu(e, { value: t, oldValue: n }, o) {
  e._modelValue = t;
  let l;
  if (we(t))
    l = vr(t, o.props.value) > -1;
  else if (xo(t))
    l = t.has(o.props.value);
  else {
    if (t === n) return;
    l = eo(t, gf(e, !0));
  }
  e.checked !== l && (e.checked = l);
}
const Ps = {
  created(e, { value: t }, n) {
    e.checked = eo(t, n.props.value), e[Jt] = to(n), On(e, "change", () => {
      e[Jt](el(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, o) {
    e[Jt] = to(o), t !== n && (e.checked = eo(t, o.props.value));
  }
}, Go = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, o) {
    const l = xo(t);
    On(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (r) => r.selected).map(
        (r) => n ? $i(el(r)) : el(r)
      );
      e[Jt](
        e.multiple ? l ? new Set(i) : i : i[0]
      ), e._assigning = !0, Ke(() => {
        e._assigning = !1;
      });
    }), e[Jt] = to(o);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Bu(e, t);
  },
  beforeUpdate(e, t, n) {
    e[Jt] = to(n);
  },
  updated(e, { value: t }) {
    e._assigning || Bu(e, t);
  }
};
function Bu(e, t) {
  const n = e.multiple, o = we(t);
  if (!(n && !o && !xo(t))) {
    for (let l = 0, i = e.options.length; l < i; l++) {
      const r = e.options[l], a = el(r);
      if (n)
        if (o) {
          const s = typeof a;
          s === "string" || s === "number" ? r.selected = t.some((c) => String(c) === String(a)) : r.selected = vr(t, a) > -1;
        } else
          r.selected = t.has(a);
      else if (eo(el(r), t)) {
        e.selectedIndex !== l && (e.selectedIndex = l);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function el(e) {
  return "_value" in e ? e._value : e.value;
}
function gf(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Is = {
  created(e, t, n) {
    di(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    di(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, o) {
    di(e, t, n, o, "beforeUpdate");
  },
  updated(e, t, n, o) {
    di(e, t, n, o, "updated");
  }
};
function yf(e, t) {
  switch (e) {
    case "SELECT":
      return Go;
    case "TEXTAREA":
      return yo;
    default:
      switch (t) {
        case "checkbox":
          return Ts;
        case "radio":
          return Ps;
        default:
          return yo;
      }
  }
}
function di(e, t, n, o, l) {
  const r = yf(
    e.tagName,
    n.props && n.props.type
  )[l];
  r && r(e, t, n, o);
}
function Gm() {
  yo.getSSRProps = ({ value: e }) => ({ value: e }), Ps.getSSRProps = ({ value: e }, t) => {
    if (t.props && eo(t.props.value, e))
      return { checked: !0 };
  }, Ts.getSSRProps = ({ value: e }, t) => {
    if (we(e)) {
      if (t.props && vr(e, t.props.value) > -1)
        return { checked: !0 };
    } else if (xo(e)) {
      if (t.props && e.has(t.props.value))
        return { checked: !0 };
    } else if (e)
      return { checked: !0 };
  }, Is.getSSRProps = (e, t) => {
    if (typeof t.type != "string")
      return;
    const n = yf(
      // resolveDynamicModel expects an uppercase tag name, but vnode.type is lowercase
      t.type.toUpperCase(),
      t.props && t.props.type
    );
    if (n.getSSRProps)
      return n.getSSRProps(e, t);
  };
}
const Ym = ["ctrl", "shift", "alt", "meta"], Xm = {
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
  exact: (e, t) => Ym.some((n) => e[`${n}Key`] && !t.includes(n))
}, We = (e, t) => {
  const n = e._withMods || (e._withMods = {}), o = t.join(".");
  return n[o] || (n[o] = ((l, ...i) => {
    for (let r = 0; r < t.length; r++) {
      const a = Xm[t[r]];
      if (a && a(l, t)) return;
    }
    return e(l, ...i);
  }));
}, Jm = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, ut = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), o = t.join(".");
  return n[o] || (n[o] = ((l) => {
    if (!("key" in l))
      return;
    const i = Vt(l.key);
    if (t.some(
      (r) => r === i || Jm[r] === i
    ))
      return e(l);
  }));
}, bf = /* @__PURE__ */ Ye({ patchProp: Mm }, gm);
let Rl, ju = !1;
function _f() {
  return Rl || (Rl = Md(bf));
}
function wf() {
  return Rl = ju ? Rl : Dd(bf), ju = !0, Rl;
}
const Cf = ((...e) => {
  _f().render(...e);
}), Zm = ((...e) => {
  wf().hydrate(...e);
}), Ji = ((...e) => {
  const t = _f().createApp(...e), { mount: n } = t;
  return t.mount = (o) => {
    const l = Sf(o);
    if (!l) return;
    const i = t._component;
    !Se(i) && !i.render && !i.template && (i.template = l.innerHTML), l.nodeType === 1 && (l.textContent = "");
    const r = n(l, !1, kf(l));
    return l instanceof Element && (l.removeAttribute("v-cloak"), l.setAttribute("data-v-app", "")), r;
  }, t;
}), xf = ((...e) => {
  const t = wf().createApp(...e), { mount: n } = t;
  return t.mount = (o) => {
    const l = Sf(o);
    if (l)
      return n(l, !0, kf(l));
  }, t;
});
function kf(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Sf(e) {
  return nt(e) ? document.querySelector(e) : e;
}
let Uu = !1;
const Qm = () => {
  Uu || (Uu = !0, Gm(), xm());
};
/**
* vue v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
const eg = () => {
}, tg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  BaseTransition: fd,
  BaseTransitionPropsValidators: gs,
  Comment: rt,
  DeprecationTypes: vm,
  EffectScope: rs,
  ErrorCodes: qv,
  ErrorTypeStrings: am,
  Fragment: fe,
  KeepAlive: rh,
  ReactiveEffect: Fl,
  Static: po,
  Suspense: Hh,
  Teleport: wr,
  Text: Xn,
  TrackOpTypes: Pv,
  Transition: bm,
  TransitionGroup: mf,
  TriggerOpTypes: Iv,
  VueElement: Ir,
  assertNumber: Dv,
  callWithAsyncErrorHandling: Qt,
  callWithErrorHandling: sl,
  camelize: ft,
  capitalize: Wl,
  cloneVNode: an,
  compatUtils: pm,
  compile: eg,
  computed: I,
  createApp: Ji,
  createBlock: K,
  createCommentVNode: ee,
  createElementBlock: F,
  createElementVNode: L,
  createHydrationRenderer: Dd,
  createPropsRestProxy: bh,
  createRenderer: Md,
  createSSRApp: xf,
  createSlots: Er,
  createStaticVNode: Xd,
  createTextVNode: ye,
  createVNode: B,
  customRef: ps,
  defineAsyncComponent: vd,
  defineComponent: he,
  defineCustomElement: ff,
  defineEmits: ph,
  defineExpose: vh,
  defineModel: gh,
  defineOptions: hh,
  defineProps: fh,
  defineSSRCustomElement: qm,
  defineSlots: mh,
  devtools: sm,
  effect: ov,
  effectScope: as,
  getCurrentInstance: Xe,
  getCurrentScope: ko,
  getCurrentWatcher: Rv,
  getTransitionRawChildren: Cr,
  guardReactiveProps: bn,
  h: pt,
  handleError: Eo,
  hasInjectionContext: Ah,
  hydrate: Zm,
  hydrateOnIdle: Qv,
  hydrateOnInteraction: oh,
  hydrateOnMediaQuery: nh,
  hydrateOnVisible: th,
  initCustomFormatter: im,
  initDirectivesForSSR: Qm,
  inject: vn,
  isMemoSame: nf,
  isProxy: br,
  isReactive: pn,
  isReadonly: Rn,
  isRef: at,
  isRuntimeOnly: nm,
  isShallow: Bt,
  isVNode: Fn,
  markRaw: qi,
  mergeDefaults: kd,
  mergeModels: Tt,
  mergeProps: ke,
  nextTick: Ke,
  normalizeClass: it,
  normalizeProps: yn,
  normalizeStyle: Xt,
  onActivated: xr,
  onBeforeMount: bs,
  onBeforeUnmount: bt,
  onBeforeUpdate: ul,
  onDeactivated: kr,
  onErrorCaptured: bd,
  onMounted: Ne,
  onRenderTracked: yd,
  onRenderTriggered: gd,
  onScopeDispose: So,
  onServerPrefetch: md,
  onUnmounted: _t,
  onUpdated: mn,
  onWatcherCleanup: ed,
  openBlock: C,
  popScopeId: jv,
  provide: cl,
  proxyRefs: fs,
  pushScopeId: Bv,
  queuePostFlushCb: ql,
  reactive: Dn,
  readonly: Di,
  ref: q,
  registerRuntimeCompiler: tm,
  render: Cf,
  renderList: qe,
  renderSlot: ae,
  resolveComponent: uh,
  resolveDirective: ch,
  resolveDynamicComponent: Xl,
  resolveFilter: fm,
  resolveTransitionHooks: Jo,
  setBlockTracking: jl,
  setDevtoolsHook: um,
  setTransitionHooks: $n,
  shallowReactive: ds,
  shallowReadonly: xn,
  shallowRef: st,
  ssrContextKey: Nd,
  ssrUtils: dm,
  stop: lv,
  toDisplayString: G,
  toHandlerKey: Uo,
  toHandlers: wd,
  toRaw: Fe,
  toRef: vs,
  toRefs: tn,
  toValue: tt,
  transformVNodeArgs: Xh,
  triggerRef: Zc,
  unref: m,
  useAttrs: Jl,
  useCssModule: Nm,
  useCssVars: km,
  useHost: pf,
  useId: Gl,
  useModel: Ut,
  useSSRContext: Bd,
  useShadowRoot: Lm,
  useSlots: Cd,
  useTemplateRef: zv,
  useTransitionState: ms,
  vModelCheckbox: Ts,
  vModelDynamic: Is,
  vModelRadio: Ps,
  vModelSelect: Go,
  vModelText: yo,
  vShow: qt,
  version: of,
  warn: rm,
  watch: pe,
  watchEffect: jt,
  watchPostEffect: Or,
  watchSyncEffect: Os,
  withAsyncContext: _h,
  withCtx: T,
  withDefaults: yh,
  withDirectives: Ot,
  withKeys: ut,
  withMemo: Pr,
  withModifiers: We,
  withScopeId: Uv
}, Symbol.toStringTag, { value: "Module" }));
function La(e) {
  return typeof e == "string" ? `'${e}'` : new og().serialize(e);
}
const ng = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", fi = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[ng.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function na(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let o = 0;
  for (let l = 0; l < n; l++) {
    const i = e.charCodeAt(l), r = t.charCodeAt(l);
    if (i === r) continue;
    const a = i < 128 && fi[i] ? fi[i] : i + 128, s = r < 128 && fi[r] ? fi[r] : r + 128;
    if (a !== s) return a < s ? -1 : 1;
    o === 0 && (o = i > r ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : o;
}
const og = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      nu(this, t, /* @__PURE__ */ new Map());
    }
    compare(o, l) {
      const i = typeof o, r = typeof l;
      return i === "string" && r === "string" ? na(o, l) : i === "number" && r === "number" ? o - l : na(this.serialize(o, !0), this.serialize(l, !0));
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
      const i = o.constructor, r = i === Object || i === void 0 ? "" : i.name;
      if (r !== "" && globalThis[r] === i) return this.serializeBuiltInType(r, o);
      if ("toJSON" in o && typeof o.toJSON == "function") {
        const c = o.toJSON();
        return r + (c !== null && typeof c == "object" ? this.$object(c) : `(${this.serialize(c)})`);
      }
      const a = Object.keys(o).sort(na);
      let s = `${r}{`;
      for (let c = 0; c < a.length; c++) {
        const u = a[c];
        s += `${u}:${this.serialize(o[u])}`, c < a.length - 1 && (s += ",");
      }
      return s + "}";
    }
    serializeBuiltInType(o, l) {
      const i = this["$" + o];
      if (i) return i.call(this, l);
      if (typeof l.entries == "function") return this.serializeObjectEntries(o, l.entries());
      throw new Error(`Cannot serialize ${o}`);
    }
    serializeObjectEntries(o, l) {
      const i = Array.from(l).sort((a, s) => this.compare(a[0], s[0]));
      let r = `${o}{`;
      for (let a = 0; a < i.length; a++) {
        const [s, c] = i[a];
        r += `${this.serialize(s, !0)}:${this.serialize(c)}`, a < i.length - 1 && (r += ",");
      }
      return r + "}";
    }
    $object(o) {
      let l = yl(this, t).get(o);
      return l === void 0 && (yl(this, t).set(o, `#${yl(this, t).size}`), l = this.serializeObject(o), yl(this, t).set(o, l)), l;
    }
    $function(o) {
      const l = Function.prototype.toString.call(o);
      return l.slice(-15) === "[native code] }" ? `${o.name || ""}()[native]` : `${o.name}(${o.length})${l.replace(/\s*\n\s*/g, "")}`;
    }
    $Array(o) {
      let l = "[";
      for (let i = 0; i < o.length; i++)
        l += this.serialize(o[i]), i < o.length - 1 && (l += ",");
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
      return `Set${this.$Array(Array.from(o).sort((l, i) => this.compare(l, i)))}`;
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
function hn(e, t) {
  return e === t || La(e) === La(t);
}
function lg(e, t, n) {
  const o = e.findIndex((a) => hn(a, t)), l = e.findIndex((a) => hn(a, n));
  if (o === -1 || l === -1) return [];
  const [i, r] = [o, l].sort((a, s) => a - s);
  return e.slice(i, r + 1);
}
function oa(e, t = Number.NEGATIVE_INFINITY, n = Number.POSITIVE_INFINITY) {
  return Math.min(n, Math.max(t, e));
}
const ig = "2.13.1";
function rg(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function ag(e, t) {
  return [(l) => {
    const i = vn(t, l);
    if (i || i === null) return i;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (l) => (cl(t, l), l)];
}
function sg(e, t, n) {
  const o = Symbol.for(`reka-ui@${e}:${rg(t, n)}`);
  return ag(t, o);
}
function lt(e, t) {
  return sg(ig, e, t);
}
function Rs(e) {
  return typeof e == "string" && !e.includes("-");
}
function Vn(e, t, n) {
  return !n && t !== "template" && Rs(t) ? e || void 0 : e;
}
const ug = [
  "button",
  "input",
  "select",
  "textarea",
  "fieldset",
  "option",
  "optgroup"
];
function Ef(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && Rs(e) && e !== "template" && !ug.includes(e) ? "true" : void 0;
}
function et() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function $s(e, t, n) {
  const o = n.originalEvent.target, l = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && o.addEventListener(e, t, { once: !0 }), o.dispatchEvent(l);
}
function cg(e) {
  var n;
  if (typeof window > "u" || typeof e != "object" || e === null) return !1;
  const t = ((n = e.ownerDocument) == null ? void 0 : n.defaultView) ?? window;
  return e instanceof HTMLElement || e instanceof t.HTMLElement;
}
function vo(e) {
  return e == null;
}
function An(e, t) {
  return vo(e) ? !1 : Array.isArray(e) ? e.some((n) => hn(n, t)) : hn(e, t);
}
function Oo(e, t) {
  return ko() ? (So(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function Oi() {
  const e = /* @__PURE__ */ new Set(), t = (i) => {
    e.delete(i);
  };
  return {
    on: (i) => {
      e.add(i);
      const r = () => t(i);
      return Oo(r), { off: r };
    },
    off: t,
    trigger: (...i) => Promise.all(Array.from(e).map((r) => r(...i))),
    clear: () => {
      e.clear();
    }
  };
}
// @__NO_SIDE_EFFECTS__
function dg(e) {
  let t = !1, n;
  const o = as(!0);
  return ((...l) => (t || (n = o.run(() => e(...l)), t = !0), n));
}
const vt = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const fg = (e) => typeof e < "u", pg = (e) => e != null, vg = Object.prototype.toString, hg = (e) => vg.call(e) === "[object Object]", mg = () => {
}, Hu = /* @__PURE__ */ gg();
function gg() {
  var e, t, n;
  return vt && !!(!((e = window) === null || e === void 0 || (e = e.navigator) === null || e === void 0) && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) === null || t === void 0 || (t = t.navigator) === null || t === void 0 ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test((n = window) === null || n === void 0 ? void 0 : n.navigator.userAgent));
}
function Ai(e) {
  return Array.isArray(e) ? e : [e];
}
function yg(e) {
  return Xe();
}
// @__NO_SIDE_EFFECTS__
function bg(e) {
  if (!vt) return e;
  let t = 0, n, o;
  const l = () => {
    t -= 1, o && t <= 0 && (o.stop(), n = void 0, o = void 0);
  };
  return ((...i) => (t += 1, o || (o = as(!0), n = o.run(() => e(...i))), Oo(l), n));
}
function Of(e, t = 1e4) {
  return ps((n, o) => {
    let l = tt(e), i;
    const r = () => setTimeout(() => {
      l = tt(e), o();
    }, tt(t));
    return Oo(() => {
      clearTimeout(i);
    }), {
      get() {
        return n(), l;
      },
      set(a) {
        l = a, o(), clearTimeout(i), i = r();
      }
    };
  });
}
function _g(e, t) {
  yg() && bt(e, t);
}
function wg(e, t, n = {}) {
  const { immediate: o = !0, immediateCallback: l = !1 } = n, i = st(!1);
  let r;
  function a() {
    r && (clearTimeout(r), r = void 0);
  }
  function s() {
    i.value = !1, a();
  }
  function c(...u) {
    l && e(), a(), i.value = !0, r = setTimeout(() => {
      i.value = !1, r = void 0, e(...u);
    }, tt(t));
  }
  return o && (i.value = !0, vt && c()), Oo(s), {
    isPending: xn(i),
    start: c,
    stop: s
  };
}
function Cg(e = 1e3, t = {}) {
  const { controls: n = !1, callback: o } = t, l = wg(o ?? mg, e, t), i = I(() => !l.isPending.value);
  return n ? {
    ready: i,
    ...l
  } : i;
}
function xg(e, t, n) {
  return pe(e, t, {
    ...n,
    immediate: !0
  });
}
const dl = vt ? window : void 0;
function Zt(e) {
  var t;
  const n = tt(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function bo(...e) {
  const t = (o, l, i, r) => (o.addEventListener(l, i, r), () => o.removeEventListener(l, i, r)), n = I(() => {
    const o = Ai(tt(e[0])).filter((l) => l != null);
    return o.every((l) => typeof l != "string") ? o : void 0;
  });
  return xg(() => {
    var o, l;
    return [
      (o = (l = n.value) === null || l === void 0 ? void 0 : l.map((i) => Zt(i))) !== null && o !== void 0 ? o : [dl].filter((i) => i != null),
      Ai(tt(n.value ? e[1] : e[0])),
      Ai(m(n.value ? e[2] : e[1])),
      tt(n.value ? e[3] : e[2])
    ];
  }, ([o, l, i, r], a, s) => {
    if (!(o != null && o.length) || !(l != null && l.length) || !(i != null && i.length)) return;
    const c = hg(r) ? { ...r } : r, u = o.flatMap((d) => l.flatMap((h) => i.map((p) => t(d, h, p, c))));
    s(() => {
      u.forEach((d) => d());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function Af() {
  const e = st(!1), t = Xe();
  return t && Ne(() => {
    e.value = !0;
  }, t), e;
}
// @__NO_SIDE_EFFECTS__
function Tf(e) {
  const t = /* @__PURE__ */ Af();
  return I(() => (t.value, !!e()));
}
function kg(e, t, n = {}) {
  const { window: o = dl, ...l } = n;
  let i;
  const r = /* @__PURE__ */ Tf(() => o && "MutationObserver" in o), a = () => {
    i && (i.disconnect(), i = void 0);
  }, s = pe(I(() => {
    const d = Ai(tt(e)).map(Zt).filter(pg);
    return new Set(d);
  }), (d) => {
    a(), r.value && d.size && (i = new MutationObserver(t), d.forEach((h) => i.observe(h, l)));
  }, {
    immediate: !0,
    flush: "post"
  }), c = () => i == null ? void 0 : i.takeRecords(), u = () => {
    s(), a();
  };
  return Oo(u), {
    isSupported: r,
    stop: u,
    takeRecords: c
  };
}
function Sg(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function Pf(...e) {
  let t, n, o = {};
  e.length === 3 ? (t = e[0], n = e[1], o = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], o = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const { target: l = dl, eventName: i = "keydown", passive: r = !1, dedupe: a = !1 } = o, s = Sg(t);
  return bo(l, i, (u) => {
    u.repeat && tt(a) || s(u) && n(u);
  }, r);
}
function Eg(e, t = {}) {
  const { immediate: n = !0, fpsLimit: o = null, window: l = dl, once: i = !1 } = t, r = st(!1), a = I(() => {
    const p = tt(o);
    return p ? 1e3 / p : null;
  });
  let s = 0, c = null;
  function u(p) {
    if (!r.value || !l) return;
    s || (s = p);
    const v = p - s;
    if (a.value && v < a.value) {
      c = l.requestAnimationFrame(u);
      return;
    }
    if (s = p, e({
      delta: v,
      timestamp: p
    }), i) {
      r.value = !1, c = null;
      return;
    }
    c = l.requestAnimationFrame(u);
  }
  function d() {
    !r.value && l && (r.value = !0, s = 0, c = l.requestAnimationFrame(u));
  }
  function h() {
    r.value = !1, c != null && l && (l.cancelAnimationFrame(c), c = null);
  }
  return n && d(), Oo(h), {
    isActive: xn(r),
    pause: h,
    resume: d
  };
}
function Og(e) {
  return JSON.parse(JSON.stringify(e));
}
function Ag(e, t, n = {}) {
  const { window: o = dl, ...l } = n;
  let i;
  const r = /* @__PURE__ */ Tf(() => o && "ResizeObserver" in o), a = () => {
    i && (i.disconnect(), i = void 0);
  }, s = pe(I(() => {
    const u = tt(e);
    return Array.isArray(u) ? u.map((d) => Zt(d)) : [Zt(u)];
  }), (u) => {
    if (a(), r.value && o) {
      i = new ResizeObserver(t);
      for (const d of u) d && i.observe(d, l);
    }
  }, {
    immediate: !0,
    flush: "post"
  }), c = () => {
    a(), s();
  };
  return Oo(c), {
    isSupported: r,
    stop: c
  };
}
// @__NO_SIDE_EFFECTS__
function gn(e, t, n, o = {}) {
  var l, i;
  const { clone: r = !1, passive: a = !1, eventName: s, deep: c = !1, defaultValue: u, shouldEmit: d } = o, h = Xe(), p = n || (h == null ? void 0 : h.emit) || (h == null || (l = h.$emit) === null || l === void 0 ? void 0 : l.bind(h)) || (h == null || (i = h.proxy) === null || i === void 0 || (i = i.$emit) === null || i === void 0 ? void 0 : i.bind(h == null ? void 0 : h.proxy));
  let v = s;
  t || (t = "modelValue"), v = v || `update:${t.toString()}`;
  const y = (b) => r ? typeof r == "function" ? r(b) : Og(b) : b, w = () => fg(e[t]) ? y(e[t]) : u, _ = (b) => {
    d ? d(b) && p(v, b) : p(v, b);
  };
  if (a) {
    const b = q(w());
    let f = !1;
    return pe(() => e[t], (g) => {
      f || (f = !0, b.value = y(g), Ke(() => f = !1));
    }), pe(b, (g) => {
      !f && (g !== e[t] || c) && _(g);
    }, { deep: c }), b;
  } else return I({
    get() {
      return w();
    },
    set(b) {
      _(b);
    }
  });
}
function Fs(e) {
  return e ? e.flatMap((t) => t.type === fe ? Fs(t.children) : [t]) : [];
}
const Tg = /* @__PURE__ */ Object.freeze({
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
}), Pg = /\{(\w+)\}/g;
function Ig(e, t, n = {}) {
  return typeof t == "function" ? t(n) : t.replace(Pg, (o, l) => l in n ? String(n[l]) : o);
}
const Rg = (e, ...t) => Ig(e, Tg[e], t[0]), $g = ["INPUT", "TEXTAREA"];
function Fg(e, t, n, o = {}) {
  if (!t || o.enableIgnoredElement && $g.includes(t.nodeName)) return null;
  const { arrowKeyOptions: l = "both", attributeName: i = "[data-reka-collection-item]", itemsArray: r = [], loop: a = !0, dir: s = "ltr", preventScroll: c = !0, focus: u = !1 } = o, [d, h, p, v, y, w] = [
    e.key === "ArrowRight",
    e.key === "ArrowLeft",
    e.key === "ArrowUp",
    e.key === "ArrowDown",
    e.key === "Home",
    e.key === "End"
  ], _ = p || v, b = d || h;
  if (!y && !w && (!_ && !b || l === "vertical" && b || l === "horizontal" && _)) return null;
  const f = n ? Array.from(n.querySelectorAll(i)) : r;
  if (!f.length) return null;
  c && e.preventDefault();
  let g = null;
  return b || _ ? g = If(f, t, {
    goForward: _ ? v : s === "ltr" ? d : h,
    loop: a
  }) : y ? g = f.at(0) || null : w && (g = f.at(-1) || null), u && (g == null || g.focus()), g;
}
function If(e, t, n, o = e.includes(t) ? e.length : e.length + 1) {
  if (--o === 0) return null;
  const l = e.indexOf(t);
  let i;
  if (l === -1 ? i = n.goForward ? 0 : e.length - 1 : i = n.goForward ? l + 1 : l - 1, !n.loop && (i < 0 || i >= e.length)) return null;
  const r = (i + e.length) % e.length, a = e[r];
  return a ? a.hasAttribute("disabled") && a.getAttribute("disabled") !== "false" ? If(e, a, n, o) : a : null;
}
const [fl, Wk] = /* @__PURE__ */ lt("ConfigProvider"), Zi = /* @__PURE__ */ new WeakMap();
function Rf(e, t) {
  let n = Zi.get(e);
  n || (n = {
    owners: /* @__PURE__ */ new Set(),
    original: e.body.style.pointerEvents
  }, Zi.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function $f(e, t) {
  const n = Zi.get(e);
  n != null && n.owners.delete(t) && n.owners.size === 0 && (Zi.delete(e), e.body.style.pointerEvents = n.original);
}
const Ku = Symbol("useBodyScrollLock"), Mg = /* @__PURE__ */ bg(() => {
  const e = q(/* @__PURE__ */ new Map()), t = q();
  let n, o, l = 0;
  const i = I(() => {
    for (const u of e.value.values()) if (u) return !0;
    return !1;
  }), r = fl({ scrollBody: q(!0) });
  let a = null;
  const s = () => {
    if (n && (document.body.style.paddingRight = n.paddingRight, document.body.style.marginRight = n.marginRight, n = void 0), $f(document, Ku), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", o !== void 0) {
      const { style: u } = document.documentElement;
      u.removeProperty("overflow");
      for (const { property: d, value: h, priority: p } of o) u.setProperty(d, h, p);
      o = void 0;
    }
    Hu && (a == null || a()), t.value = void 0;
  }, c = (u) => {
    if (document.body.style.overflow = "hidden", u && o === void 0) {
      const { style: d } = document.documentElement;
      o = Dg(d), d.overflow = "hidden";
    }
  };
  return pe(i, (u, d) => {
    var y;
    if (!vt) return;
    if (l++, !u) {
      d && s();
      return;
    }
    const h = l;
    t.value === void 0 && (t.value = document.body.style.overflow);
    const p = window.innerWidth - document.documentElement.clientWidth, v = zu(document.documentElement) || zu(document.body);
    if (p > 0) {
      const { style: w } = document.body;
      n ?? (n = {
        paddingRight: w.paddingRight,
        marginRight: w.marginRight
      });
      const _ = (y = r.scrollBody) == null ? void 0 : y.value;
      if (_) {
        const b = typeof _ == "object" ? _ : {}, { padding: f = b.margin !== !0, margin: g = !1 } = b, S = getComputedStyle(document.body), O = (x, E) => x === !0 ? `${(Number.parseFloat(E) || 0) + p}px` : typeof x == "number" ? `${x}px` : String(x), R = f === !1 ? void 0 : O(f, S.paddingRight), V = g === !1 ? void 0 : O(g, S.marginRight);
        R !== void 0 && (w.paddingRight = R), V !== void 0 && (w.marginRight = V);
      }
      document.documentElement.style.setProperty("--scrollbar-width", `${p}px`), c(v);
    }
    if (Hu) {
      let w;
      const _ = bo(document, [
        "touchstart",
        "touchend",
        "touchcancel"
      ], (f) => {
        const g = f.touches[0];
        w = f.type === "touchstart" && f.touches.length === 1 ? {
          identifier: g.identifier,
          x: g.clientX,
          y: g.clientY
        } : void 0;
      }, { passive: !0 }), b = bo(document, "touchmove", (f) => {
        const g = f.touches[0];
        w && f.touches.length === 1 && g.identifier === w.identifier && Math.hypot(g.clientX - w.x, g.clientY - w.y) <= 0.01 || (w = void 0, Vg(f));
      }, { passive: !1 });
      a = () => {
        _(), b();
      };
    }
    Ke(() => {
      !i.value || h !== l || (Rf(document, Ku), c(v));
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function Ms(e) {
  const t = Math.random().toString(36).substring(2, 7), n = Mg();
  n.value.set(t, e ?? !1);
  const o = I({
    get: () => n.value.get(t) ?? !1,
    set: (l) => n.value.set(t, l)
  });
  return _g(() => {
    n.value.delete(t);
  }), o;
}
function Dg(e) {
  const t = (o) => ({
    property: o,
    value: e.getPropertyValue(o),
    priority: e.getPropertyPriority(o)
  }), n = [t("overflow-x"), t("overflow-y")].filter(({ value: o }) => o);
  return n.length ? n : [t("overflow")].filter(({ value: o }) => o);
}
const qg = /\bsize\b/;
function zu(e) {
  const { contain: t, containerType: n, contentVisibility: o } = getComputedStyle(e);
  return !!t && t !== "none" || qg.test(n ?? "") || !!o && o !== "visible";
}
function Ff(e) {
  const t = window.getComputedStyle(e);
  if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
  {
    const n = e.parentNode;
    return !(n instanceof Element) || n.tagName === "BODY" ? !1 : Ff(n);
  }
}
function Vg(e) {
  const t = e || window.event, n = t.target;
  return n instanceof Element && Ff(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
const Lg = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, Ng = /android/i;
function Bg() {
  return typeof navigator < "u" && Ng.test(navigator.userAgent);
}
function Mf(e) {
  const t = q(!1), n = q(!0), o = q(!1), l = I(() => t.value && n.value);
  function i() {
    t.value = !0, n.value = !0, o.value = !1;
  }
  function r(s) {
    s.data && (Lg.test(s.data) ? (n.value = !0, o.value = !0) : Bg() && !o.value && (n.value = !1));
  }
  function a(s) {
    Ke(() => {
      t.value = !1, e == null || e(s);
    });
  }
  return {
    isComposing: t,
    shouldDeferInput: l,
    handleCompositionStart: i,
    handleCompositionUpdate: r,
    handleCompositionEnd: a
  };
}
function Rr(e) {
  const t = fl({ dir: q("ltr") });
  return I(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function $r(e) {
  const t = Xe(), n = t == null ? void 0 : t.type.emits, o = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((l) => {
    o[Uo(ft(l))] = (...i) => e(l, ...i);
  }), o;
}
const Wu = /^[\x20-\x7E]*$/, Na = new RegExp("\\p{M}", "gu"), jg = /[\p{P}\s]/u, Ug = new RegExp("\\p{Decimal_Number}{2}", "u");
function Gu(e, t) {
  if (t != null && t.ignorePunctuation && jg.test(e) || t != null && t.numeric && Ug.test(e)) return !0;
  if (Wu.test(e)) return !1;
  const n = e.normalize("NFD").replace(Na, "");
  return n.length !== e.length || !Wu.test(n);
}
function Hg(e) {
  const t = I(() => m(e)), n = I(() => new Intl.Collator("en", {
    usage: "search",
    ...t.value
  })), o = I(() => {
    var a;
    const i = n.value.compare;
    if (((a = t.value) == null ? void 0 : a.usage) !== "sort") return i;
    const r = new Intl.Collator("en", {
      ...t.value,
      usage: "search"
    }).compare;
    return (s, c) => {
      const u = i(s, c);
      return u === 0 ? 0 : r(s, c) || u;
    };
  });
  function l(i, r, a) {
    if (r.length === 0) return !0;
    i = i.normalize("NFC"), r = r.normalize("NFC");
    const s = n.value.compare;
    if (i[a](r)) return !0;
    if (!i.length) return !1;
    const c = Math.min(i.length, r.length), u = i.length - c, d = a === "endsWith" ? u : 0, h = a === "startsWith" ? 0 : u;
    for (let b = d; b <= h; b++) if (s(i.slice(b, b + c), r) === 0) return !0;
    const p = t.value;
    if (!Gu(i, p) && !Gu(r, p)) return !1;
    const v = [0];
    for (const b of i) v.push(v.at(-1) + b.length);
    const y = o.value, w = a === "startsWith" ? 1 : v.length - 1, _ = a !== "startsWith" && i.search(Na) < 0 && r.search(Na) < 0;
    for (let b = 0; b < w; b++) {
      const f = v[b], g = i.slice(f, v[b + 1]);
      if (_ && b + 1 < w && s(g, "") === 0) {
        if (a === "includes" && s(g, r) === 0) return !0;
        continue;
      }
      const S = y(i.slice(f), r);
      if (S === 0) return !0;
      if (a === "endsWith" || b + 2 === v.length) continue;
      const O = y(g, r);
      if (O === 0) return !0;
      if (O > 0 || S < 0) continue;
      let R = b + 2, V = v.length - 2;
      for (; R <= V; ) {
        const x = Math.floor((R + V) / 2), E = y(i.slice(f, v[x]), r);
        if (E === 0) return !0;
        E < 0 ? R = x + 1 : V = x - 1;
      }
    }
    return !1;
  }
  return {
    startsWith: (i, r) => l(i, r, "startsWith"),
    endsWith: (i, r) => l(i, r, "endsWith"),
    contains: (i, r) => l(i, r, "includes")
  };
}
let la = 0;
function Kg(e = !0) {
  jt((t) => {
    if (!vt || !tt(e)) return;
    const n = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", n[0] ?? Qi()), document.body.insertAdjacentElement("beforeend", n[1] ?? Qi()), la++, t(() => {
      la === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((o) => o.remove()), la--;
    });
  });
}
function Qi(e = "data-reka-focus-guard") {
  const t = document.createElement("span");
  return t.setAttribute(e, ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
function Ds(e) {
  return I(() => {
    var t;
    return tt(e) ? !!((t = Zt(e)) != null && t.closest("form")) : !0;
  });
}
function Df(e, t) {
  if (!t.default) return null;
  const n = Fs(t.default()), o = n.findIndex((s) => s.type !== rt);
  if (o === -1) return n;
  const l = n[o], i = l.props ? ke(e, l.props) : e;
  i !== e && delete i.ref;
  const r = an({
    ...l,
    props: {}
  }, i);
  r.props.disabled === !1 && Rs(r.type) && (r.props.disabled = void 0);
  const a = Ef(r.type, r.props);
  return a && (r.props["aria-disabled"] = a), n.length === 1 ? r : (n[o] = r, n);
}
const Yu = /* @__PURE__ */ he({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup() {
    const { attrs: e, slots: t } = Xe();
    return () => Df(e, t);
  }
}), zg = [
  "area",
  "img",
  "input"
];
function Ba(e) {
  return !!e && typeof e == "object" && (!!e.template || Ba(e.extends) || Array.isArray(e.mixins) && e.mixins.some(Ba));
}
function Wg(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : Ba(t);
}
const Gg = /^[a-z][\w.-]*$/i, Yg = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, Xg = /[_.]/;
function Jg(e) {
  return !Gg.test(e) || Yg.test(e) ? !1 : e.includes("-") || !Xg.test(e);
}
function Zg(e) {
  return typeof e == "string" ? !Jg(e) : Wg(e);
}
const Te = /* @__PURE__ */ he({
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
    const { attrs: t, slots: n } = Xe(), o = Fe(e);
    return () => {
      const l = o.as;
      if (o.asChild || l === "template") return Df(t, n);
      if (typeof l == "string" && zg.includes(l)) return pt(l, t);
      const r = Zg(l) ? "div" : l, a = Ef(r, t);
      return pt(r, a ? {
        ...t,
        "aria-disabled": a
      } : t, { default: n.default });
    };
  }
});
function qs(e) {
  var t;
  if (e && "$el" in e && ["#text", "#comment"].includes((t = e.$el) == null ? void 0 : t.nodeName)) {
    let n = e.$.subTree;
    for (; n.component; ) n = n.component.subTree;
    const o = e.$el.nextElementSibling;
    return n.anchor && o && o.compareDocumentPosition(n.anchor) & 4 ? o : void 0;
  }
  return Zt(e);
}
function no() {
  const e = q(), t = I(() => qs(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function Pe() {
  const e = Xe(), t = q(), n = I(() => r());
  function o() {
    var v;
    i((v = t.value) == null ? void 0 : v.$), n.value !== r() && Zc(t);
  }
  mn(o);
  let l;
  function i(v) {
    var y;
    for (; v; v = (y = v.subTree) == null ? void 0 : y.component)
      v.type === Te && !v.props.asChild && v.props.as !== "template" || (l ?? (l = /* @__PURE__ */ new WeakSet()), l.has(v) || (l.add(v), mn(o, v)));
  }
  function r() {
    return qs(t.value);
  }
  if (!vt) return {
    forwardRef: (v) => {
      t.value = v;
    },
    currentRef: t,
    currentElement: n
  };
  const a = Object.assign({}, e.exposed), s = {};
  for (const v in e.props) Object.defineProperty(s, v, {
    enumerable: !0,
    configurable: !0,
    get: () => e.props[v]
  });
  if (Object.keys(a).length > 0) for (const v in a) Object.defineProperty(s, v, {
    enumerable: !0,
    configurable: !0,
    get: () => a[v]
  });
  Object.defineProperty(s, "$el", {
    enumerable: !0,
    configurable: !0,
    get: () => {
      const v = t.value;
      return v ? v instanceof Element ? v : v.$el : e.vnode.el;
    }
  }), e.exposed = s;
  let c, u, d = [];
  function h(v) {
    let y = 0;
    for (const w in v) if (d[y++] !== w) return !1;
    return y === d.length;
  }
  function p(v) {
    if (v && v === c && v.$.exposed === u && v.$.vnode.el && h(u)) {
      t.value = v;
      return;
    }
    const y = !v || "$el" in v && !(v.$ ? v.$.vnode.el : v.$el);
    if (t.value = y ? null : v, c = void 0, u = void 0, d = [], y) {
      e.exposed = s, n.value;
      return;
    }
    if (i(v.$), !(v instanceof Element) && !Object.hasOwn(v, "$el")) {
      const w = v.$.exposed;
      let _ = s;
      for (const b in w) {
        d.push(b), _ === s && (_ = Object.defineProperties({}, Object.getOwnPropertyDescriptors(s)));
        const f = Object.getOwnPropertyDescriptor(s, b);
        Object.defineProperty(_, b, {
          enumerable: !0,
          configurable: !0,
          get: () => {
            var O, R;
            const g = t.value, S = g instanceof Element || (O = g == null ? void 0 : g.$) == null ? void 0 : O.exposed;
            return S && b in S ? S[b] : (R = f == null ? void 0 : f.get) == null ? void 0 : R.call(f);
          }
        });
      }
      e.exposed = _, c = v, u = w;
    }
  }
  return {
    forwardRef: p,
    currentRef: t,
    currentElement: n
  };
}
function qf(e) {
  const t = Xe(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((r, a) => {
    const s = (t == null ? void 0 : t.type.props[a]).default;
    return s !== void 0 && (r[a] = s), r;
  }, {}), o = [];
  let l;
  if (t) {
    const r = l = st(0);
    ul(() => {
      let a = 0;
      for (const s in t.vnode.props) if (o[a++] !== s) {
        r.value++;
        return;
      }
      a !== o.length && r.value++;
    });
  }
  const i = vs(e);
  return I(() => {
    l == null || l.value;
    const r = {}, a = (t == null ? void 0 : t.vnode.props) ?? {};
    return o.length = 0, Object.keys(a).forEach((s) => {
      o.push(s), r[ft(s)] = a[s];
    }), Object.keys({
      ...n,
      ...r
    }).reduce((s, c) => (i.value[c] !== void 0 && (s[c] = i.value[c]), s), {});
  });
}
function Qg(e, t) {
  const n = qf(e), o = t ? $r(t) : {};
  return I(() => ({
    ...n.value,
    ...o
  }));
}
function Vf() {
  var t, n;
  const e = (n = (t = Xe()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const ia = Symbol.for("reka-ui:agent"), Tn = globalThis[ia] || (globalThis[ia] = {});
function Ao(e, t, n, o, l) {
  var i;
  (i = Tn.root) == null || i.call(Tn, e, t, n, o, l);
}
function Vs(e, t, n, o) {
  var l;
  (l = Tn.item) == null || l.call(Tn, e, t, n, o);
}
var ey = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, $o = /* @__PURE__ */ new WeakMap(), pi = /* @__PURE__ */ new WeakMap(), vi = {}, ra = 0, Lf = function(e) {
  return e && (e.host || Lf(e.parentNode));
}, ty = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var o = Lf(n);
    return o && e.contains(o) ? o : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, ny = function(e, t, n, o) {
  var l = ty(t, Array.isArray(e) ? e : [e]);
  vi[n] || (vi[n] = /* @__PURE__ */ new WeakMap());
  var i = vi[n], r = [], a = /* @__PURE__ */ new Set(), s = new Set(l), c = function(d) {
    !d || a.has(d) || (a.add(d), c(d.parentNode));
  };
  l.forEach(c);
  var u = function(d) {
    !d || s.has(d) || Array.prototype.forEach.call(d.children, function(h) {
      if (a.has(h))
        u(h);
      else
        try {
          var p = h.getAttribute(o), v = p !== null && p !== "false", y = ($o.get(h) || 0) + 1, w = (i.get(h) || 0) + 1;
          $o.set(h, y), i.set(h, w), r.push(h), y === 1 && v && pi.set(h, !0), w === 1 && h.setAttribute(n, "true"), v || h.setAttribute(o, "true");
        } catch (_) {
          console.error("aria-hidden: cannot operate on ", h, _);
        }
    });
  };
  return u(t), a.clear(), ra++, function() {
    r.forEach(function(d) {
      var h = $o.get(d) - 1, p = i.get(d) - 1;
      $o.set(d, h), i.set(d, p), h || (pi.has(d) || d.removeAttribute(o), pi.delete(d)), p || d.removeAttribute(n);
    }), ra--, ra || ($o = /* @__PURE__ */ new WeakMap(), $o = /* @__PURE__ */ new WeakMap(), pi = /* @__PURE__ */ new WeakMap(), vi = {});
  };
}, oy = function(e, t, n) {
  n === void 0 && (n = "data-aria-hidden");
  var o = Array.from(Array.isArray(e) ? e : [e]), l = ey(e);
  return l ? (o.push.apply(o, Array.from(l.querySelectorAll("[aria-live], script"))), ny(o, l, n, "aria-hidden")) : function() {
    return null;
  };
};
function ly(e) {
  let t;
  function n() {
    t == null || t(), t = void 0;
  }
  pe(() => Zt(e), async (o, l, i) => {
    var s;
    if (n(), !o) return;
    let r = !1;
    if (i(() => {
      r = !0;
    }), await Ke(), await Ke(), r) return;
    let a = !1;
    try {
      a = !!(o != null && o.closest("[popover]:not(:popover-open)"));
    } catch {
    }
    a || ((s = Tn.hiding) == null || s.call(Tn), t = oy(o));
  }, { flush: "sync" }), bt(n);
}
function sn(e, t = "reka") {
  const n = fl({ useId: void 0 }), o = n.useId ? n.useId() : Gl();
  return t ? `${t}-${o}` : o;
}
function iy() {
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
const ja = /* @__PURE__ */ new WeakMap();
function ry(e, t, n) {
  let o = ja.get(e);
  o || ja.set(e, o = {});
  let l = o[t];
  if (l) return l;
  if (l = o[t] = {
    claims: /* @__PURE__ */ new Map(),
    types: /* @__PURE__ */ new Set(),
    id: st()
  }, n) {
    const i = Object.getOwnPropertyDescriptor(e, t);
    let r = i == null ? void 0 : i.value;
    const a = i != null && i.get ? () => i.get.call(e) : () => r, { types: s, id: c } = l;
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !0,
      get() {
        const u = Xe(), d = a();
        return u && s.has(u.type) ? d : c.value || d;
      },
      set: i != null && i.set ? (u) => {
        i.set.call(e, u);
      } : (u) => {
        r = u;
      }
    });
  }
  return l;
}
function Xu(e) {
  const t = e.claims.values().next().value;
  e.id.value !== t && (e.id.value = t);
}
function Nf(e) {
  const t = e.attrs.id;
  return typeof t == "string" && t ? t : void 0;
}
function Ju(e) {
  return e.provides;
}
function ay(e, t) {
  for (let n = e.parent; n; n = n.parent) {
    const o = Ju(n);
    if (!(n.parent && o === Ju(n.parent)) && Object.getOwnPropertySymbols(o).some((l) => o[l] === t))
      return n;
  }
}
function El(e, t) {
  if (e) {
    if (e.component)
      t(e.component), El(e.component.subTree, t);
    else if (e.suspense)
      El(e.suspense.activeBranch, t), El(e.suspense.pendingBranch, t);
    else if (Array.isArray(e.children)) for (const n of e.children) El(n, t);
  }
}
function sy(e, t) {
  var o;
  const n = ay(e, t);
  !n || !n.update || ((o = n.proxy) == null || o.$forceUpdate(), El(n.subTree, (l) => {
    var i;
    l !== e && !l.isUnmounted && l.update && ((i = l.proxy) == null || i.$forceUpdate());
  }));
}
function Bf(e) {
  var o, l;
  const t = (o = e.subTree) == null ? void 0 : o.el, n = t == null ? void 0 : t.id;
  return n && n !== ((l = e.subTree.props) == null ? void 0 : l.id) ? n : void 0;
}
function Zu(e, t, n, o, l, i) {
  var d;
  const r = !((d = ja.get(t)) != null && d[n]), a = ry(t, n, o);
  a.types.add(e.type);
  const s = () => {
    const h = l && Bf(e) || Nf(e);
    h ? a.claims.set(e, h) : a.claims.delete(e), Xu(a);
  };
  s(), r && o && sy(e, t);
  let c, u;
  if (l) {
    const h = () => {
      var v;
      s();
      const p = (v = e.subTree) == null ? void 0 : v.el;
      p === u || typeof MutationObserver > "u" || (u = p ?? void 0, c ?? (c = new MutationObserver(s)), c.disconnect(), p instanceof Element && c.observe(p, {
        attributes: !0,
        attributeFilter: ["id"]
      }));
    };
    i ? Ne(h, e) : h(), mn(h, e);
  } else ul(s, e);
  bt(() => {
    c == null || c.disconnect(), a.claims.delete(e), Xu(a);
  }, e);
}
function jf(e, t, n = !0) {
  const o = Xe();
  if (!o) return;
  const l = !!o.props.asChild;
  Nf(o) ? Zu(o, e, t, n, l, !0) : l && Ne(() => {
    Bf(o) && Zu(o, e, t, n, !0, !1);
  });
}
function uy(e) {
  const t = q(), n = I(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.width) ?? 0;
  }), o = I(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.height) ?? 0;
  });
  let l;
  return Ne(() => {
    const i = Zt(e);
    i ? (t.value = {
      width: i.offsetWidth,
      height: i.offsetHeight
    }, l = new ResizeObserver((r) => {
      if (!Array.isArray(r) || !r.length) return;
      const a = r[0];
      let s, c;
      if ("borderBoxSize" in a) {
        const u = a.borderBoxSize, d = Array.isArray(u) ? u[0] : u;
        s = d.inlineSize, c = d.blockSize;
      } else
        s = i.offsetWidth, c = i.offsetHeight;
      t.value = {
        width: s,
        height: c
      };
    }), l.observe(i, { box: "border-box" })) : t.value = void 0;
  }), _t(() => {
    l == null || l.disconnect(), l = void 0;
  }), {
    width: n,
    height: o
  };
}
function cy(e, t) {
  const n = q(e);
  function o(i) {
    return t[n.value][i] ?? n.value;
  }
  return {
    state: n,
    dispatch: (i) => {
      n.value = o(i);
    }
  };
}
function Ln() {
  var e;
  return ((e = fl(null)) == null ? void 0 : e.translate) ?? Rg;
}
const Qu = /* @__PURE__ */ new WeakMap();
function Uf(e) {
  let t = Qu.get(e);
  return t || (t = q(0), Qu.set(e, t)), t;
}
function er(e, t) {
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
function Hf(e, t, n) {
  const o = Jl();
  let l = o.id;
  typeof l == "string" && l ? e.triggerId = l : !e.triggerId && n && (e.triggerId = n()), ul(() => {
    o.id !== l && (l = o.id, typeof l == "string" && l && (e.triggerId = l));
  });
  const i = () => {
    var a;
    const r = (a = t.value) == null ? void 0 : a.id;
    r && r !== e.triggerId && (e.triggerId = r);
  };
  Ne(i), mn(i);
}
function Ls(e, t) {
  Hf({
    get triggerId() {
      return e.contentId;
    },
    set triggerId(n) {
      e.contentId = n;
    }
  }, t), dy(e, t);
}
function dy(e, t) {
  pe(t, (n) => {
    n != null && n.id && n.id !== e.contentId && (e.contentId = n.id);
  }, { flush: "post" });
}
function Kf(e, t) {
  const n = Uf(e), o = Xe();
  let l = !1;
  const i = (h) => {
    h !== l && (l = h, n.value += h ? 1 : -1);
  };
  let r = !1;
  const a = () => {
    const h = t.value;
    return !!h && (r ? h.isConnected : !!h.parentNode);
  };
  let s, c;
  const u = () => {
    var p;
    if (s ?? (s = new MutationObserver(() => {
      var v;
      a() ? !r && t.value.parentNode !== c && u() : (i(!1), r ? s.disconnect() : (v = o.proxy) == null || v.$forceUpdate());
    })), s.disconnect(), r) {
      l && s.observe(t.value.getRootNode(), {
        childList: !0,
        subtree: !0
      });
      return;
    }
    c = (p = t.value) == null ? void 0 : p.parentNode;
    const h = o.vnode.el;
    for (const v of c ? [c] : [h, h == null ? void 0 : h.parentNode]) v && s.observe(v, { childList: !0 });
  }, d = () => {
    i(a()), u();
  };
  bs(() => {
    for (let h = o.parent; h && !r; h = h.parent) r = !!h.isDeactivated;
    i(!r);
  }), Ne(d), pe(t, d, { flush: "post" }), xr(() => {
    r = !1, d();
  }), kr(() => {
    r = !0, d();
  }), bt(() => {
    s == null || s.disconnect(), i(!1);
  });
}
function zf(e, t = e) {
  const n = Uf(t);
  return I(() => n.value > 0 && e.contentId || void 0);
}
function fy(e) {
  var t, n;
  return ((t = e.value) == null ? void 0 : t.textValue) || ((n = e.ref.textContent) == null ? void 0 : n.trim()) || "";
}
function py(e) {
  const t = Of("", 1e3), n = (i, r, a) => (t.value = t.value + i, hy(r, t.value, a, fy));
  return {
    search: t,
    handleTypeaheadSearch: (i, r) => {
      const a = n(i, r, r.find((s) => s.ref === et()));
      return a && a.ref.focus(), a == null ? void 0 : a.ref;
    },
    findTypeaheadMatch: n,
    resetTypeahead: () => {
      t.value = "";
    }
  };
}
function vy(e, t) {
  return e.map((n, o) => e[(t + o) % e.length]);
}
function hy(e, t, n, o = String) {
  const i = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, r = n ? e.indexOf(n) : -1;
  let a = vy(e, Math.max(r, 0));
  i.length === 1 && (a = a.filter((u) => u !== n));
  const c = a.find((u) => o(u).toLowerCase().startsWith(i.toLowerCase()));
  return c !== n ? c : void 0;
}
function my(e, t) {
  var b;
  const n = q(), o = q("none"), l = q(e), i = e.value ? "mounted" : "unmounted";
  let r;
  const a = ((b = t.value) == null ? void 0 : b.ownerDocument.defaultView) ?? dl, { state: s, dispatch: c } = cy(i, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: { MOUNT: "mounted" }
  }), u = (f) => {
    var g;
    if (vt) {
      const S = new CustomEvent(f, {
        bubbles: !1,
        cancelable: !1
      });
      (g = t.value) == null || g.dispatchEvent(S);
    }
  };
  let d = !1;
  const h = () => {
    u("enter"), Cl(t.value) === "none" && u("after-enter");
  };
  pe(e, async (f, g) => {
    var O;
    const S = g !== f;
    if (await Ke(), S) {
      d = !1;
      const R = o.value, V = Cl(t.value);
      f ? (c("MOUNT"), t.value ? h() : d = !0) : V === "none" || V === "undefined" || ((O = n.value) == null ? void 0 : O.display) === "none" ? (c("UNMOUNT"), u("leave"), u("after-leave")) : g && R !== V ? (c("ANIMATION_OUT"), u("leave")) : (c("UNMOUNT"), u("after-leave"));
    }
  }, { immediate: !0 });
  const p = (f) => {
    if (f.target !== t.value) return;
    const g = Cl(t.value), S = g.includes(CSS.escape(f.animationName)), O = s.value === "mounted" ? "enter" : "leave";
    if (S && (u(`after-${O}`), c("ANIMATION_END"), !l.value)) {
      const R = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", r = a == null ? void 0 : a.setTimeout(() => {
        var V;
        ((V = t.value) == null ? void 0 : V.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = R);
      });
    }
    g === "none" && c("ANIMATION_END");
  }, v = (f) => {
    f.target === t.value && (o.value = Cl(t.value));
  }, y = pe(t, (f, g, S) => {
    f ? (n.value = getComputedStyle(f), f.addEventListener("animationstart", v), f.addEventListener("animationcancel", p), f.addEventListener("animationend", p), S(() => {
      n.value = void 0, r !== void 0 && (a == null || a.clearTimeout(r)), f.removeEventListener("animationstart", v), f.removeEventListener("animationcancel", p), f.removeEventListener("animationend", p);
    }), d && (d = !1, h())) : c("ANIMATION_END");
  }, { immediate: !0 }), w = pe(s, (f) => {
    o.value = f === "mounted" ? Cl(t.value) : "none";
  });
  return _t(() => {
    y(), w(), r !== void 0 && (a == null || a.clearTimeout(r));
  }), { isPresent: I(() => ["mounted", "unmountSuspended"].includes(s.value)) };
}
function Cl(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var To = /* @__PURE__ */ he({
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
    const { present: o, forceMount: l } = tn(e), i = q(), { isPresent: r } = my(o, i);
    n({ present: r });
    let a = t.default({ present: r.value });
    a = Fs(a || []);
    const s = Xe();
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
    return () => l.value || o.value || r.value ? pt(t.default({ present: r.value })[0], { ref: (u) => {
      const d = Zt(u);
      return d ? (typeof (d == null ? void 0 : d.hasAttribute) > "u" || (d != null && d.hasAttribute("data-reka-popper-content-wrapper") ? i.value = d.firstElementChild : i.value = d), d) : (i.value = void 0, d);
    } }) : null;
  }
});
const [Wf, gy] = /* @__PURE__ */ lt("CollapsibleRoot");
var yy = /* @__PURE__ */ he({
  inheritAttrs: !1,
  __name: "CollapsibleContent",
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
  emits: ["contentFound"],
  setup(e, { emit: t }) {
    const n = e, o = t, l = Wf();
    l.contentId || (l.contentId = sn(void 0, "reka-collapsible-content"));
    const i = q(), { forwardRef: r, currentElement: a } = Pe();
    Ls(l, a);
    const s = q(0), c = q(0), u = I(() => l.open.value), d = q(u.value), h = q();
    let p = !1;
    pe(() => {
      var f;
      return [u.value, (f = i.value) == null ? void 0 : f.present];
    }, async () => {
      var S;
      await Ke();
      const f = a.value;
      if (!f || (h.value = h.value || {
        transitionDuration: f.style.transitionDuration,
        animationName: f.style.animationName
      }, !p && !((S = i.value) != null && S.present))) return;
      p = !0, f.style.transitionDuration = "0s", f.style.animationName = "none";
      const g = f.getBoundingClientRect();
      c.value = g.height, s.value = g.width, d.value || (f.style.transitionDuration = h.value.transitionDuration, f.style.animationName = h.value.animationName);
    }, { immediate: !0 });
    const v = I(() => d.value && l.open.value);
    Ne(() => {
      requestAnimationFrame(() => {
        d.value = !1;
      });
    });
    function y(f) {
      const g = a.value;
      g && f.target === g && requestAnimationFrame(() => {
        var S;
        (S = g.getAnimations) != null && S.call(g).some((O) => "animationName" in O && O.playState !== "finished") || (g.style.animationName = "none");
      });
    }
    function w(f) {
      f.target === f.currentTarget && requestAnimationFrame(() => {
        l.open.value || l.onOpenToggle(), o("contentFound");
      });
    }
    let _;
    function b(f) {
      f !== _ && (_ == null || _.removeEventListener("animationend", y), _ == null || _.removeEventListener("beforematch", w), _ = f, f == null || f.addEventListener("animationend", y), f == null || f.addEventListener("beforematch", w));
    }
    return pe(a, b, {
      immediate: !0,
      flush: "post"
    }), bt(() => b(void 0)), (f, g) => (C(), K(m(To), {
      ref_key: "presentRef",
      ref: i,
      present: e.forceMount || m(l).open.value,
      "force-mount": !0
    }, {
      default: T(({ present: S }) => {
        var O;
        return [B(m(Te), ke(f.$attrs, {
          id: m(l).contentId,
          ref: m(r),
          "as-child": n.asChild,
          as: e.as,
          hidden: S ? void 0 : m(l).unmountOnHide.value ? "" : "until-found",
          "data-state": v.value ? void 0 : m(l).open.value ? "open" : "closed",
          "data-disabled": (O = m(l).disabled) != null && O.value ? "" : void 0,
          style: {
            "--reka-collapsible-content-height": `${c.value}px`,
            "--reka-collapsible-content-width": `${s.value}px`
          }
        }), {
          default: T(() => [!m(l).unmountOnHide.value || S ? ae(f.$slots, "default", {}, void 0, void 0, 0) : ee("v-if", !0)]),
          _: 2
        }, 1040, [
          "id",
          "as-child",
          "as",
          "hidden",
          "data-state",
          "data-disabled",
          "style"
        ])];
      }),
      _: 3
    }, 8, ["present"]));
  }
}), by = yy;
function Ns(e) {
  const t = Object.keys(e), n = ko(), o = st(0);
  let l = !1;
  function i() {
    if (l = !0, !vt || n && !n.active) return;
    const r = () => pe(t.map((a) => e[a]), () => {
      o.value++;
    }, {
      flush: "sync",
      once: !0
    });
    n ? n.run(r) : r();
  }
  return () => {
    const r = {};
    if (l) {
      for (const a of t) r[a] = e[a]();
      return r;
    }
    o.value;
    for (const a of t) {
      let s = !1, c;
      Object.defineProperty(r, a, {
        enumerable: !0,
        configurable: !0,
        get() {
          return s || (s = !0, c = e[a](), l || i()), c;
        }
      });
    }
    return r;
  };
}
function _y({ type: e, defaultValue: t, modelValue: n }) {
  const o = n || t;
  return n !== void 0 || t !== void 0 ? Array.isArray(o) ? "multiple" : "single" : e ?? "single";
}
function wy({ type: e, defaultValue: t, modelValue: n }) {
  return e || _y({
    type: e,
    defaultValue: t,
    modelValue: n
  });
}
function Cy({ type: e, defaultValue: t }) {
  return t !== void 0 ? t : e === "single" ? void 0 : [];
}
function xy(e, t) {
  const n = I(() => wy(e)), o = e.modelValue !== void 0, l = q(o ? e.modelValue : Cy(e));
  pe(() => e.modelValue, (s) => l.value = s), o || pe(l, (s, c) => {
    s === c && t("update:modelValue", s);
  }, { deep: !0 });
  const i = I({
    get: () => o || e.modelValue !== void 0 ? e.modelValue : l.value,
    set: (s) => {
      l.value = s, t("update:modelValue", s);
    }
  });
  function r(s) {
    if (n.value === "single") i.value = hn(s, i.value) ? void 0 : s;
    else {
      const c = Array.isArray(i.value) ? [...i.value || []] : [i.value].filter(Boolean);
      if (An(c, s)) {
        const u = c.findIndex((d) => hn(d, s));
        c.splice(u, 1);
      } else c.push(s);
      i.value = c;
    }
  }
  const a = I(() => n.value === "single");
  return {
    modelValue: i,
    changeModelValue: r,
    isSingle: a
  };
}
const [Fr, ky] = /* @__PURE__ */ lt("AccordionRoot");
var Sy = /* @__PURE__ */ he({
  __name: "AccordionRoot",
  props: {
    collapsible: {
      type: Boolean,
      required: !1,
      default: !1
    },
    disabled: {
      type: Boolean,
      required: !1,
      default: !1
    },
    dir: {
      type: String,
      required: !1
    },
    orientation: {
      type: String,
      required: !1,
      default: "vertical"
    },
    unmountOnHide: {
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
    type: {
      type: String,
      required: !1
    },
    modelValue: {
      type: null,
      required: !1
    },
    defaultValue: {
      type: null,
      required: !1
    }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, o = t, { dir: l, disabled: i, unmountOnHide: r } = tn(n), a = Rr(l), { modelValue: s, changeModelValue: c, isSingle: u } = xy(n, o), { forwardRef: d, currentElement: h } = Pe(), p = ky({
      disabled: i,
      direction: a,
      orientation: n.orientation,
      parentElement: h,
      isSingle: u,
      collapsible: n.collapsible,
      modelValue: s,
      changeModelValue: c,
      unmountOnHide: r
    });
    Ao("accordion", p, n, h);
    const v = Ns({ modelValue: () => s.value });
    return (y, w) => (C(), K(m(Te), {
      ref: m(d),
      "as-child": e.asChild,
      as: e.as
    }, {
      default: T(() => [ae(y.$slots, "default", yn(bn(m(v)())))]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), Ey = Sy, Ua = /* @__PURE__ */ (function(e) {
  return e.Open = "open", e.Closed = "closed", e;
})(Ua || {});
const [Bs, Oy] = /* @__PURE__ */ lt("AccordionItem");
var Ay = /* @__PURE__ */ he({
  __name: "AccordionItem",
  props: {
    disabled: {
      type: Boolean,
      required: !1
    },
    value: {
      type: String,
      required: !0
    },
    unmountOnHide: {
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
  emits: ["update:open"],
  setup(e, { expose: t, emit: n }) {
    const o = e, l = n, i = Fr(), r = I(() => i.isSingle.value ? o.value === i.modelValue.value : Array.isArray(i.modelValue.value) && i.modelValue.value.includes(o.value)), a = I(() => i.disabled.value || o.disabled), s = I(() => a.value ? "" : void 0), c = I(() => r.value ? Ua.Open : Ua.Closed);
    t({
      open: r,
      dataDisabled: s
    });
    const { currentRef: u, currentElement: d } = Pe();
    Vs(i, o, d), Oy(er({
      open: r,
      dataState: c,
      disabled: a,
      dataDisabled: s,
      triggerId: "",
      currentRef: u,
      currentElement: d,
      value: I(() => o.value)
    }, ["triggerId"])), gy(er({
      contentId: "",
      disabled: a,
      open: r,
      unmountOnHide: I(() => o.unmountOnHide ?? i.unmountOnHide.value),
      onOpenToggle: () => {
        a.value || l("update:open", !r.value);
      }
    }, ["contentId"]));
    function h(v) {
      var b;
      const y = v.target;
      if (Array.from(((b = i.parentElement.value) == null ? void 0 : b.querySelectorAll("[data-reka-collection-item]")) ?? []).findIndex((f) => f === y) === -1) return null;
      Fg(v, y, i.parentElement.value, {
        arrowKeyOptions: i.orientation,
        dir: i.direction.value,
        focus: !0
      });
    }
    const p = ut(h, [
      "up",
      "down",
      "left",
      "right",
      "home",
      "end"
    ]);
    return (v, y) => (C(), K(m(Te), {
      as: o.as,
      "as-child": o.asChild,
      "data-state": c.value,
      "data-disabled": s.value,
      "data-orientation": m(i).orientation,
      onKeydown: m(p)
    }, {
      default: T(() => [ae(v.$slots, "default", { open: r.value })]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-state",
      "data-disabled",
      "data-orientation",
      "onKeydown"
    ]));
  }
}), Ty = Ay, Py = /* @__PURE__ */ he({
  __name: "AccordionContent",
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
    const t = e, n = Fr(), o = Bs();
    return Pe(), (l, i) => (C(), K(m(by), {
      role: "region",
      "as-child": t.asChild,
      as: e.as,
      "force-mount": t.forceMount,
      "aria-labelledby": m(o).triggerId,
      "data-state": m(o).dataState.value,
      "data-disabled": m(o).dataDisabled.value,
      "data-orientation": m(n).orientation,
      style: {
        "--reka-accordion-content-width": "var(--reka-collapsible-content-width)",
        "--reka-accordion-content-height": "var(--reka-collapsible-content-height)"
      },
      onContentFound: i[0] || (i[0] = (r) => m(n).changeModelValue(m(o).value.value))
    }, {
      default: T(() => [ae(l.$slots, "default")]),
      _: 3
    }, 8, [
      "as-child",
      "as",
      "force-mount",
      "aria-labelledby",
      "data-state",
      "data-disabled",
      "data-orientation"
    ]));
  }
}), Iy = Py, Ry = /* @__PURE__ */ he({
  __name: "AccordionHeader",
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
      default: "h3"
    }
  },
  setup(e) {
    const t = e, n = Fr(), o = Bs();
    return Pe(), (l, i) => (C(), K(m(Te), {
      as: t.as,
      "as-child": t.asChild,
      "data-orientation": m(n).orientation,
      "data-state": m(o).dataState.value,
      "data-disabled": m(o).dataDisabled.value
    }, {
      default: T(() => [ae(l.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-orientation",
      "data-state",
      "data-disabled"
    ]));
  }
}), $y = Ry, Fy = /* @__PURE__ */ he({
  __name: "AccordionTrigger",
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
    const t = e, n = Fr(), o = Bs(), l = Wf();
    Hf(o, o.currentElement, () => sn(void 0, "reka-accordion-trigger"));
    function i() {
      const s = n.isSingle.value && o.open.value && !n.collapsible;
      o.disabled.value || s || n.changeModelValue(o.value.value);
    }
    function r() {
      l.onOpenToggle(), i();
    }
    function a() {
      return {
        type: (t.as ?? "button") === "button" ? "button" : void 0,
        "aria-controls": l.contentId || void 0,
        "aria-expanded": o.open.value || !1,
        "data-state": o.dataState.value,
        "data-disabled": o.dataDisabled.value,
        disabled: Vn(o.disabled.value, t.as, t.asChild),
        id: o.triggerId,
        "data-reka-collection-item": "",
        "aria-disabled": o.disabled.value || void 0,
        "data-orientation": n.orientation
      };
    }
    return (s, c) => (C(), K(m(Te), ke(a(), {
      ref: m(o).currentRef,
      as: t.as ?? "button",
      "as-child": t.asChild,
      onClick: r
    }), {
      default: T(() => [ae(s.$slots, "default")]),
      _: 3
    }, 16, ["as", "as-child"]));
  }
}), My = Fy;
const [Nn, Dy] = /* @__PURE__ */ lt("DialogRoot");
var qy = /* @__PURE__ */ he({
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
    const n = e, l = /* @__PURE__ */ gn(n, "open", t, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), i = q(), r = q(), a = q(!1), { modal: s, unmountOnHide: c } = tn(n), u = Nn(null), d = q(0);
    let h;
    if (u) {
      const v = Symbol("nestedDialog");
      pe([l, d], ([y, w]) => u.onNestedOpenChange(v, w + (y ? 1 : 0)), { immediate: !0 }), bt(() => u.onNestedOpenChange(v, 0));
    }
    const p = Dy(er({
      open: l,
      modal: s,
      unmountOnHide: c,
      openModal: () => {
        l.value = !0;
      },
      onOpenChange: (v) => {
        l.value = v;
      },
      onOpenToggle: () => {
        l.value = !l.value;
      },
      contentId: "",
      titleId: "",
      descriptionId: "",
      triggerElement: i,
      contentElement: r,
      overlayPresent: a,
      nestedOpenDialogCount: d,
      onNestedOpenChange: (v, y) => {
        h ?? (h = /* @__PURE__ */ new Map()), y > 0 ? h.set(v, y) : h.delete(v);
        let w = 0;
        for (const _ of h.values()) w += _;
        d.value = w;
      }
    }, ["contentId"]));
    return Ao("dialog", p, n), (v, y) => ae(v.$slots, "default", {
      open: m(l),
      close: () => l.value = !1
    });
  }
}), Vy = qy, Ly = /* @__PURE__ */ he({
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
    Pe();
    const n = Nn();
    return (o, l) => (C(), K(m(Te), ke(t, {
      type: e.as === "button" ? "button" : void 0,
      onClick: l[0] || (l[0] = (i) => m(n).onOpenChange(!1))
    }), {
      default: T(() => [ae(o.$slots, "default")]),
      _: 3
    }, 16, ["type"]));
  }
}), Ny = Ly;
const By = "kept", Fo = (e) => e.arg === By, Gf = (e) => ({
  ...e,
  transition: null
}), ec = (e) => {
  var t;
  return (t = e.transition) != null && t.persisted ? e : Gf(e);
}, Yf = {
  name: "show",
  beforeMount(e, t, n, o) {
    Fo(t) && qt.beforeMount(e, t, ec(n), o);
  },
  mounted(e, t, n, o) {
    Fo(t) && qt.mounted(e, t, ec(n), o);
  },
  updated(e, t, n, o) {
    var i;
    const l = ((i = o.dirs) == null ? void 0 : i.some((r) => r.dir === Yf && Fo(r))) ?? !1;
    Fo(t) ? l ? qt.updated(e, t, n, o) : qt.beforeMount(e, t, Gf(n), null) : l && qt.updated(e, {
      ...t,
      value: !0
    }, n, o);
  },
  beforeUnmount(e, t, n, o) {
    Fo(t) && qt.beforeUnmount(e, t, n, o);
  },
  getSSRProps(e) {
    return Fo(e) && !e.value ? { style: { display: "none" } } : {};
  }
}, aa = "focusScope.autoFocusOnMount", sa = "focusScope.autoFocusOnUnmount", tc = {
  bubbles: !1,
  cancelable: !0
}, Ha = /* @__PURE__ */ new WeakMap();
function tl(e) {
  var l;
  const t = e == null ? void 0 : e.ownerDocument;
  if (!t) return !1;
  const n = Ha.get(e);
  for (let i = n == null ? void 0 : n.parent; i; i = i.parent) if (i.focusLeftAtUnmount !== void 0) return i.focusLeftAtUnmount;
  let o = t.activeElement;
  for (; (l = o == null ? void 0 : o.shadowRoot) != null && l.activeElement; ) o = o.shadowRoot.activeElement;
  if (!o || o === t.body || o === t.documentElement) return !1;
  for (let i = o; i; i = i.parentElement ?? i.getRootNode().host ?? null) {
    if (i === e) return !1;
    for (let r = Ha.get(i); r; r = r.parent) if (r === n) return !1;
  }
  return !0;
}
function Ti(e, t) {
  let n = t;
  for (; n; ) {
    if (e.contains(n)) return !0;
    n = n.getRootNode().host ?? null;
  }
  return !1;
}
function Pi(e, { select: t = !1 } = {}) {
  const n = et();
  for (const o of e)
    if (Rt(o, { select: t }), et() !== n) return !0;
}
function nc(e, t = tr(e)) {
  const n = za(t, e), o = za([...t].reverse(), e);
  return [n, o];
}
function tr(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (o) => {
    if (o.hasAttribute("inert")) return NodeFilter.FILTER_REJECT;
    const l = o.tagName === "INPUT" && o.type === "hidden";
    return jy(o) || o.hidden || l ? NodeFilter.FILTER_SKIP : o.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
  } });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return Uy(t, e).sort((o, l) => o.tabIndex === l.tabIndex ? 0 : o.tabIndex === 0 ? 1 : l.tabIndex === 0 ? -1 : o.tabIndex - l.tabIndex);
}
function jy(e) {
  return !!e.disabled || e.matches(":disabled");
}
function nl(e) {
  return (e == null ? void 0 : e.tagName) === "INPUT" && e.type === "radio";
}
function Ka(e, t) {
  return nl(e) && nl(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function Uy(e, t) {
  const n = e.filter((l) => nl(l) && l.checked && l.name !== "" && !js(l, { upTo: t }));
  if (!n.length) return e;
  const o = et();
  return e.filter((l) => !nl(l) || l === o || n.includes(l) || !n.some((i) => Ka(i, l)));
}
function Xf(e, t) {
  let n = e.indexOf(t);
  n === -1 && (n = e.findIndex((l) => Ka(l, t)));
  const o = nl(t) ? [t] : [];
  return e.filter((l, i) => !nl(l) || l.name === "" ? i > n : js(l, {}) || !l.checked && o.some((r) => Ka(r, l)) ? !1 : (o.push(l), i > n));
}
function za(e, t) {
  for (const n of e) if (!js(n, { upTo: t })) return n;
}
function js(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function Hy(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function Rt(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = et();
    e.focus({ preventScroll: !0 }), e !== n && Hy(e) && t && e.select();
  }
}
const Nt = /* @__PURE__ */ Dn({
  layersRoot: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), Ky = "dismissableLayer.pointerDownOutside", zy = "dismissableLayer.focusOutside";
function Wy(e) {
  var n;
  if (typeof e != "object" || e === null) return !1;
  const t = (n = e.ownerDocument) == null ? void 0 : n.defaultView;
  return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function Jf(e, t) {
  if (!Wy(t)) return !1;
  if (e.contains(t)) return !0;
  const n = t.closest("[data-dismissable-layer]"), o = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]");
  if (o != null && o.hasAttribute("data-editable-root") && (n != null && n.hasAttribute("data-editable-root")) && ![...Nt.layersRoot].some((r) => r.contains(t) && !r.contains(e)))
    return !1;
  const l = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (o === n || l.indexOf(o) < l.indexOf(n)));
}
function Gy(e, t, n = !0, o = () => !0) {
  const l = q(!1), i = q(() => {
  }), r = /* @__PURE__ */ new WeakMap();
  let a = !1, s = [], c = () => {
  };
  function u() {
    a = !1, c();
    const h = s;
    s = [], h.forEach((p) => p());
  }
  function d(h) {
    a ? s.push(h) : h();
  }
  return jt((h) => {
    var b;
    if (!vt || !tt(n)) return;
    const p = ((b = t == null ? void 0 : t.value) == null ? void 0 : b.ownerDocument) ?? globalThis.document, v = () => u(), y = (f) => {
      a && u(), r.set(f, o());
    }, w = async (f) => {
      const g = f.target;
      if (!(!(t != null && t.value) || !g)) {
        if (!(r.get(f) ?? o())) {
          p.removeEventListener("click", i.value), l.value = !1;
          return;
        }
        if (Jf(t.value, g)) {
          p.removeEventListener("click", i.value), l.value = !1;
          return;
        }
        if (f.target && !l.value) {
          let R = function() {
            $s(Ky, e, O);
          };
          var S = R;
          const O = { originalEvent: f };
          if (f.pointerType === "touch") {
            p.removeEventListener("click", i.value), i.value = () => {
              R(), u();
            }, p.addEventListener("click", i.value, { once: !0 }), a = !0, c();
            let V;
            const x = () => {
              window.clearTimeout(V), V = window.setTimeout(u);
            };
            p.addEventListener("click", x, !0), c = () => {
              window.clearTimeout(V), p.removeEventListener("click", x, !0), c = () => {
              };
            };
          } else R();
        } else p.removeEventListener("click", i.value);
        l.value = !1;
      }
    }, _ = window.setTimeout(() => {
      p.addEventListener("pointerdown", y, !0), p.addEventListener("pointerdown", w), p.addEventListener("pointercancel", v, !0);
    }, 0);
    h(() => {
      window.clearTimeout(_), p.removeEventListener("pointerdown", y, !0), p.removeEventListener("pointerdown", w), p.removeEventListener("pointercancel", v, !0), p.removeEventListener("click", i.value), a = !1, s = [], c();
    });
  }), {
    onPointerDownCapture: () => {
      tt(n) && (l.value = !0);
    },
    runAfterTouchPress: d
  };
}
function Yy(e, t, n = !0) {
  const o = q(!1);
  return jt((l) => {
    var a;
    if (!vt || !tt(n)) return;
    const i = ((a = t == null ? void 0 : t.value) == null ? void 0 : a.ownerDocument) ?? globalThis.document, r = async (s) => {
      if (!(t != null && t.value)) return;
      await Ke(), await Ke();
      const c = s.target;
      !t.value || !c || Jf(t.value, c) || s.target && !o.value && $s(zy, e, { originalEvent: s });
    };
    i.addEventListener("focusin", r), l(() => i.removeEventListener("focusin", r));
  }), {
    onFocusCapture: () => {
      tt(n) && (o.value = !0);
    },
    onBlurCapture: () => {
      tt(n) && (o.value = !1);
    }
  };
}
var Xy = /* @__PURE__ */ he({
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
    const n = e, o = t, l = I(() => n.present && !n.exiting), { forwardRef: i, currentElement: r } = Pe(), a = I(() => {
      var p;
      return ((p = r.value) == null ? void 0 : p.ownerDocument) ?? globalThis.document;
    }), s = I(() => [...Nt.layersRoot].filter((p) => p.ownerDocument === a.value)), c = I(() => [...Nt.layersWithOutsidePointerEventsDisabled].filter((p) => p.ownerDocument === a.value)), u = I(() => {
      let p = -1;
      return s.value.forEach((v, y) => {
        c.value.includes(v) && (p = y);
      }), !!r.value && s.value.indexOf(r.value) >= p;
    }), d = Gy(async (p) => {
      const v = [...Nt.branches].some((y) => y == null ? void 0 : y.contains(p.target));
      !l.value || v || (o("pointerDownOutside", p), o("interactOutside", p), await Ke(), p.defaultPrevented || o("dismiss"));
    }, r, () => l.value, () => u.value), h = Yy((p) => d.runAfterTouchPress(() => {
      const v = [...Nt.branches].some((y) => y == null ? void 0 : y.contains(p.target));
      !l.value || v || (o("focusOutside", p), o("interactOutside", p), p.defaultPrevented || o("dismiss"));
    }), r);
    return bo(r, "focus", h.onFocusCapture, { capture: !0 }), bo(r, "blur", h.onBlurCapture, { capture: !0 }), Pf("Escape", (p) => {
      !l.value || !r.value || s.value.at(-1) !== r.value || (o("escapeKeyDown", p), p.defaultPrevented || (p.preventDefault(), o("dismiss")));
    }, { target: () => {
      var p;
      return ((p = a.value) == null ? void 0 : p.defaultView) ?? globalThis.window;
    } }), pe([
      r,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([p, v, y], w, _) => {
      if (!(!p || !y) && v) {
        const b = p.ownerDocument;
        Rf(b, p), Nt.layersWithOutsidePointerEventsDisabled.add(p), _(() => {
          Nt.layersWithOutsidePointerEventsDisabled.delete(p), $f(b, p);
        });
      }
    }, { immediate: !0 }), pe([r, l], ([p, v], y, w) => {
      !p || !v || (Nt.layersRoot.add(p), w(() => {
        Nt.layersRoot.delete(p);
      }));
    }, { immediate: !0 }), jt((p) => {
      p(() => {
        r.value && (Nt.layersRoot.delete(r.value), Nt.layersWithOutsidePointerEventsDisabled.delete(r.value));
      });
    }), (p, v) => (C(), K(m(Te), {
      ref: m(i),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: Xt({ pointerEvents: c.value.length ? u.value ? "auto" : "none" : void 0 }),
      onPointerdownCapture: m(d).onPointerDownCapture
    }, {
      default: T(() => [ae(p.$slots, "default")]),
      _: 3
    }, 8, [
      "as-child",
      "as",
      "style",
      "onPointerdownCapture"
    ]));
  }
}), Zf = Xy, Jy = /* @__PURE__ */ he({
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
    const t = e, { forwardRef: n, currentElement: o } = Pe();
    let l = null;
    return Ne(() => {
      l = o.value, l && Nt.branches.add(l);
    }), _t(() => {
      l && (Nt.branches.delete(l), l = null);
    }), (i, r) => (C(), K(m(Te), ke({ ref: m(n) }, t), {
      default: T(() => [ae(i.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Zy = Jy;
const Qy = /* @__PURE__ */ dg(() => q([]));
function eb() {
  const e = Qy();
  return {
    add(t) {
      const n = e.value[0];
      t !== n && (n == null || n.pause()), e.value = oc(e.value, t), e.value.unshift(t), t.resume();
    },
    remove(t) {
      var n;
      e.value = oc(e.value, t), (n = e.value[0]) == null || n.resume();
    }
  };
}
function oc(e, t) {
  const n = [...e], o = n.indexOf(t);
  return o !== -1 && n.splice(o, 1), n;
}
const lc = Symbol("FocusScopeNode");
var tb = /* @__PURE__ */ he({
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
    const n = e, o = t, { currentRef: l, currentElement: i } = Pe(), r = q(null), a = eb(), s = { parent: vn(lc, void 0) };
    cl(lc, s), pe(i, (v) => {
      v && Ha.set(v, s);
    }, { immediate: !0 });
    let c;
    const u = /* @__PURE__ */ Dn({
      paused: !1,
      pause() {
        this.paused = !0, c == null || c();
      },
      resume() {
        this.paused = !1, c == null || c(), d();
      }
    });
    function d() {
      const v = i.value, y = r.value;
      if (!n.trapped || u.paused || !v || y === null) return;
      const w = et();
      if (w && Ti(v, w)) {
        r.value = w;
        return;
      }
      v.contains(y) || Rt(v);
    }
    jt((v) => {
      var $, U;
      if (!vt) return;
      const y = i.value;
      if (!n.trapped) return;
      const w = (y == null ? void 0 : y.ownerDocument) ?? document, _ = y ? y.getRootNode() : w;
      let b = [], f;
      function g() {
        b.forEach((J) => J.remove()), b = [];
      }
      function S() {
        const J = et();
        u.paused || !y || b.length || (J == null ? void 0 : J.tagName) !== "IFRAME" || !Ti(y, J) || (r.value ?? (r.value = J), b = [Qi("data-reka-focus-scope-guard"), Qi("data-reka-focus-scope-guard")], y.before(b[0]), y.after(b[1]));
      }
      c = () => u.paused ? g() : S();
      function O() {
        clearTimeout(f), f = setTimeout(S, 0);
      }
      function R(J) {
        const X = J.target, H = b.indexOf(X);
        if (g(), !(u.paused || !y))
          if (H !== -1 && n.loop) {
            const [j, M] = nc(y);
            r.value = (H === 0 ? M : j) ?? r.value, Rt(r.value, { select: !0 });
          } else y.contains(X) ? r.value = X : Rt(r.value, { select: !0 });
      }
      function V(J) {
        if (u.paused || !y) return;
        const X = J.relatedTarget;
        X !== null && (y.contains(X) || Rt(r.value, { select: !0 }));
      }
      function x(J) {
        J.some((X) => X.removedNodes.length > 0) && d();
      }
      function E(J) {
        if (u.paused || !y) return;
        const X = J.composedPath()[0];
        Ti(y, X) || Rt(r.value, { select: !0 });
      }
      _.addEventListener("focusin", R), _.addEventListener("focusout", V), _ !== w && w.addEventListener("focusin", E), ($ = w.defaultView) == null || $.addEventListener("blur", O), ((U = et()) == null ? void 0 : U.tagName) === "IFRAME" && O();
      const A = new MutationObserver(x);
      y && A.observe(y, {
        childList: !0,
        subtree: !0
      }), v(() => {
        var J;
        _.removeEventListener("focusin", R), _.removeEventListener("focusout", V), _ !== w && w.removeEventListener("focusin", E), (J = w.defaultView) == null || J.removeEventListener("blur", O), clearTimeout(f), c = void 0, g(), A.disconnect();
      });
    });
    function h(v, y) {
      const w = new CustomEvent(aa, tc), _ = (b) => o("mountAutoFocus", b);
      v.addEventListener(aa, _), v.dispatchEvent(w), v.removeEventListener(aa, _), w.defaultPrevented || (Pi(tr(v), { select: !0 }), et() === y && Rt(v));
    }
    jt(async (v) => {
      const y = i.value;
      let w = !1;
      if (v(() => {
        w = !0;
      }), await Ke(), !y || w) return;
      n.present !== !1 && a.add(u);
      const _ = et();
      !y.contains(_) && n.present !== !1 && h(y, _), v(() => {
        const f = new CustomEvent(sa, tc), g = (S) => {
          o("unmountAutoFocus", S);
        };
        y.addEventListener(sa, g), s.focusLeftAtUnmount = tl(y), y.dispatchEvent(f), y.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          !f.defaultPrevented && !tl(y) && Rt(_ ?? document.body, { select: !0 }), y.removeEventListener(sa, g), a.remove(u), y.removeAttribute("data-focus-scope-unmounting"), s.focusLeftAtUnmount = void 0;
        }, 0);
      });
    }), pe(() => n.present, async (v, y) => {
      if (!vt) return;
      if (v === !1 && y === !0) {
        a.remove(u);
        return;
      }
      if (v !== !0 || y !== !1) return;
      a.add(u), await Ke();
      const w = i.value;
      if (!w) return;
      const _ = et();
      w.contains(_) || h(w, _);
    });
    function p(v) {
      if (!n.loop && !n.trapped || u.paused || v.defaultPrevented) return;
      const y = v.key === "Tab" && !v.altKey && !v.ctrlKey && !v.metaKey, w = et();
      if (y && w) {
        const _ = v.currentTarget, b = tr(_), [f, g] = nc(_, b);
        if (!(f && g))
          w === _ && v.preventDefault();
        else {
          const O = v.shiftKey ? [...b].reverse() : b;
          za(Xf(O, w), _) || (v.preventDefault(), n.loop && Rt(v.shiftKey ? g : f, { select: !0 }));
        }
      }
    }
    return (v, y) => (C(), K(m(Te), {
      ref_key: "currentRef",
      ref: l,
      tabindex: "-1",
      "as-child": e.asChild,
      as: e.as,
      onKeydown: p
    }, {
      default: T(() => [ae(v.$slots, "default")]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), Qf = tb;
function nb(e) {
  return e ? "open" : "closed";
}
const ep = /* @__PURE__ */ new WeakMap(), ob = /* @__PURE__ */ new WeakSet();
function lb(e, t) {
  if (ob.delete(e)) return;
  const n = et();
  n && t && Ti(t, n) || ep.set(e, n && n !== n.ownerDocument.body ? n : null);
}
function tp(e) {
  return ep.get(e) ?? void 0;
}
function nr(e) {
  return [tp(e), e.triggerElement.value].find((t) => t == null ? void 0 : t.isConnected);
}
var ib = /* @__PURE__ */ he({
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
    const n = e, o = t, l = Nn(), { forwardRef: i, currentElement: r } = Pe();
    return Ls(l, r), Kf(l, r), l.titleId || (l.titleId = sn(void 0, "reka-dialog-title")), l.descriptionId || (l.descriptionId = sn(void 0, "reka-dialog-description")), Ne(() => {
      l.contentElement = r;
    }), pe(l.open, (a) => {
      a && vt && lb(l, r.value);
    }, {
      immediate: !0,
      flush: "sync"
    }), _t(() => {
      l.contentElement === r && (l.contentElement = st());
    }), (a, s) => (C(), K(m(Qf), {
      "as-child": "",
      loop: "",
      trapped: n.trapFocus,
      present: n.present,
      onMountAutoFocus: s[5] || (s[5] = (c) => o("openAutoFocus", c)),
      onUnmountAutoFocus: s[6] || (s[6] = (c) => o("closeAutoFocus", c))
    }, {
      default: T(() => [B(m(Zf), ke({
        id: m(l).contentId,
        ref: m(i),
        as: e.as,
        "as-child": e.asChild,
        present: m(l).open.value && n.present,
        "disable-outside-pointer-events": e.disableOutsidePointerEvents,
        role: "dialog",
        "aria-describedby": m(l).descriptionId,
        "aria-labelledby": m(l).titleId,
        "data-state": m(nb)(m(l).open.value),
        "data-nested-dialog-open": m(l).nestedOpenDialogCount.value > 0 ? "" : void 0,
        style: { "--nested-dialogs": m(l).nestedOpenDialogCount.value }
      }, a.$attrs, {
        onDismiss: s[0] || (s[0] = (c) => m(l).onOpenChange(!1)),
        onEscapeKeyDown: s[1] || (s[1] = (c) => o("escapeKeyDown", c)),
        onFocusOutside: s[2] || (s[2] = (c) => o("focusOutside", c)),
        onInteractOutside: s[3] || (s[3] = (c) => o("interactOutside", c)),
        onPointerDownOutside: s[4] || (s[4] = (c) => o("pointerDownOutside", c))
      }), {
        default: T(() => [ae(a.$slots, "default")]),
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
}), np = ib, rb = /* @__PURE__ */ he({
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
    const n = e, o = t, l = Nn(), i = Ms(!1);
    pe([
      () => n.present,
      l.overlayPresent,
      l.open
    ], ([d, h, p]) => {
      d ? h ? i.value = !0 : p && (i.value = !1) : i.value = !1;
    }, {
      immediate: !0,
      flush: "post"
    });
    const r = $r(o), { forwardRef: a, currentElement: s } = Pe(), c = I(() => l.open.value && n.present ? s.value : void 0);
    ly(c);
    const u = I(() => {
      const { present: d, ...h } = n;
      return h;
    });
    return pe(() => n.present, (d, h) => {
      !d && h && !tl(l.contentElement.value ?? null) && Rt(nr(l));
    }), (d, h) => (C(), K(np, ke({
      ...u.value,
      ...m(r)
    }, {
      ref: m(a),
      present: e.present,
      "trap-focus": m(l).open.value,
      "disable-outside-pointer-events": n.disableOutsidePointerEvents,
      onCloseAutoFocus: h[0] || (h[0] = (p) => {
        p.defaultPrevented || (p.preventDefault(), m(tl)(p.target) || m(Rt)(m(nr)(m(l))));
      }),
      onPointerDownOutside: h[1] || (h[1] = (p) => {
        const v = p.detail.originalEvent, y = v.button === 0 && v.ctrlKey === !0;
        (v.button === 2 || y) && p.preventDefault();
      }),
      onFocusOutside: h[2] || (h[2] = (p) => {
        p.preventDefault();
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
}), ab = rb, sb = /* @__PURE__ */ he({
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
    const n = e, l = $r(t);
    Pe();
    const i = Nn(), r = q(!1), a = q(!1), s = I(() => {
      const { present: c, ...u } = n;
      return u;
    });
    return pe(() => n.present, (c, u) => {
      !c && u && (!r.value && !tl(i.contentElement.value ?? null) && Rt(nr(i)), r.value = !1, a.value = !1);
    }), (c, u) => (C(), K(np, ke({
      ...s.value,
      ...m(l)
    }, {
      present: e.present,
      "trap-focus": !1,
      "disable-outside-pointer-events": !1,
      onCloseAutoFocus: u[0] || (u[0] = (d) => {
        d.defaultPrevented || (!r.value && !m(tl)(d.target) && m(Rt)(m(nr)(m(i))), d.preventDefault()), r.value = !1, a.value = !1;
      }),
      onInteractOutside: u[1] || (u[1] = (d) => {
        d.defaultPrevented || (r.value = !0, d.detail.originalEvent.type === "pointerdown" && (a.value = !0));
        const h = d.target;
        [m(i).triggerElement.value, m(tp)(m(i))].some((v) => v == null ? void 0 : v.contains(h)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && a.value && d.preventDefault();
      })
    }), {
      default: T(() => [ae(c.$slots, "default")]),
      _: 3
    }, 16, ["present"]));
  }
}), ub = sb, cb = /* @__PURE__ */ he({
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
    const n = e, o = t, l = Nn(), i = $r(o), { forwardRef: r } = Pe(), a = I(() => n.forceMount || !l.unmountOnHide.value), s = I(() => !n.forceMount && !l.unmountOnHide.value), c = I(() => s.value ? "kept" : null), u = I(() => l.modal.value ? ab : ub);
    return (d, h) => (C(), K(m(To), {
      present: m(l).open.value,
      "force-mount": a.value
    }, {
      default: T(({ present: p }) => [Ot((C(), K(Xl(u.value), ke({
        ref: m(r),
        present: a.value ? p : !0
      }, {
        ...n,
        ...m(i),
        ...d.$attrs
      }), {
        default: T(() => [ae(d.$slots, "default")]),
        _: 3
      }, 16, ["present"])), [[
        m(Yf),
        s.value ? p : !0,
        c.value
      ]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), db = cb, fb = /* @__PURE__ */ he({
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
    const t = e, n = Nn(), o = Ms(t.present);
    return pe(() => t.present, (l) => o.value = l), pe(() => t.present || n.open.value, (l) => n.overlayPresent.value = l, { immediate: !0 }), bt(() => n.overlayPresent.value = !1), Pe(), (l, i) => (C(), K(m(Te), {
      as: e.as,
      "as-child": e.asChild,
      "data-state": m(n).open.value ? "open" : "closed",
      style: { "pointer-events": "auto" },
      onPointerdown: i[0] || (i[0] = We(() => {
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
}), pb = fb, vb = /* @__PURE__ */ he({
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
    const t = e, n = Nn(), { forwardRef: o } = Pe(), l = I(() => t.forceMount || !n.unmountOnHide.value);
    return (i, r) => {
      var a;
      return (a = m(n)) != null && a.modal.value ? (C(), K(m(To), {
        key: 0,
        present: m(n).open.value,
        "force-mount": l.value
      }, {
        default: T(({ present: s }) => [Ot(B(pb, ke(i.$attrs, {
          ref: m(o),
          as: e.as,
          "as-child": e.asChild,
          present: l.value ? s : !0
        }), {
          default: T(() => [ae(i.$slots, "default")]),
          _: 3
        }, 16, [
          "as",
          "as-child",
          "present"
        ]), [[qt, e.forceMount || m(n).unmountOnHide.value || s]])]),
        _: 3
      }, 8, ["present", "force-mount"])) : ee("v-if", !0);
    };
  }
}), hb = vb, mb = /* @__PURE__ */ he({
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
    const t = e, n = fl({}), o = I(() => {
      var i;
      return t.to ?? ((i = n.teleportTo) == null ? void 0 : i.value) ?? "body";
    }), l = /* @__PURE__ */ Af();
    return Ao("portal", t, t), (i, r) => m(l) || e.forceMount ? (C(), K(wr, {
      key: 0,
      to: o.value,
      disabled: e.disabled,
      defer: e.defer
    }, [ae(i.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : ee("v-if", !0);
  }
}), op = mb, gb = /* @__PURE__ */ he({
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
    return (n, o) => (C(), K(m(op), yn(bn(t)), {
      default: T(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), yb = gb, bb = /* @__PURE__ */ he({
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
    const t = e, n = Nn();
    return jf(n, "titleId"), Pe(), (o, l) => (C(), K(m(Te), ke(t, { id: m(n).titleId }), {
      default: T(() => [ae(o.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), ic = bb;
const Mr = "data-reka-collection-item", lp = `[${Mr}]`, Wa = "data-disabled";
function _b(e) {
  return e.getAttribute(Wa) !== "";
}
function wb(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (n.nodeType === 1 && (n.hasAttribute(Mr) || n.querySelector(lp))) return !0;
  }
  return !1;
}
function Cb(e) {
  for (let t = 0; t < e.length; t++) if (e[t].nodeType === 1) return !0;
  return !1;
}
let rc, hi = !1;
function xb(e) {
  const t = typeof MutationObserver > "u" ? void 0 : MutationObserver;
  if (t !== rc && (rc = t, hi = !1, t))
    try {
      const n = e.ownerDocument, o = n.createElement("div"), l = new t(() => {
      });
      l.observe(o, { childList: !0 }), o.appendChild(n.createElement("div"));
      const i = l.takeRecords();
      l.disconnect(), hi = i.length === 1 && i[0].addedNodes.length === 1;
    } catch {
      hi = !1;
    }
  return hi ? t : void 0;
}
function kb(e, t) {
  let n = null, o = [], l = null, i = !1, r = null, a, s = null;
  function c() {
    n = null, l = null, o = [];
  }
  function u() {
    if (c(), s) {
      try {
        r.disconnect();
      } catch {
      }
      s = null;
    }
  }
  function d(y) {
    for (let w = 0; w < y.length; w++) {
      const _ = y[w];
      if (_.type === "attributes") {
        if (_.attributeName === Wa) {
          l = null;
          continue;
        }
      } else if (!wb(_.addedNodes) && !Cb(_.removedNodes)) continue;
      c();
      return;
    }
  }
  function h(y) {
    const w = Fe(e.value), _ = y.querySelectorAll(lp), b = [];
    for (let f = 0; f < _.length; f++) w.has(_[f]) && b.push(_[f]);
    if (i = b.length === w.size, i) o = b;
    else {
      const f = new Set(b);
      o = [];
      for (const g of w.keys()) f.has(g) || o.push(g);
      for (let g = 0; g < b.length; g++) o.push(b[g]);
    }
    n = o.map((f) => /* @__PURE__ */ Dn(w.get(f))), l = null;
  }
  function p() {
    const y = [];
    for (let w = 0; w < o.length; w++) _b(o[w]) && y.push(n[w]);
    return y;
  }
  function v(y = !1) {
    const w = t.value;
    if (!w)
      return s && u(), [];
    const _ = e.value.size, b = xb(w);
    if (!b) {
      s && u(), h(w);
      const f = y ? n : p();
      return c(), f;
    }
    if (s !== w || a !== b)
      u(), a !== b && (r = new b(d), a = b), r.observe(w, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: [Mr, Wa]
      }), s = w;
    else {
      const f = r.takeRecords();
      f.length && d(f);
    }
    return (!n || n.length !== _) && h(w), y ? n.slice() : i ? (l ?? (l = p())).slice() : p();
  }
  return {
    getItems: v,
    invalidate: c,
    reset: u
  };
}
function ip() {
  const e = q(/* @__PURE__ */ new Map()), t = q(), n = kb(e, t), o = (c, u = !1) => {
    if (!t.value) return;
    const d = e.value.get(c);
    return d && (u || d.ref.dataset.disabled !== "") ? d : void 0;
  }, l = /* @__PURE__ */ he({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(c, { slots: u, attrs: d }) {
      const { primitiveElement: h, currentElement: p } = no();
      return pe(p, () => {
        t.value = p.value, n.reset();
      }), bt(() => {
        t.value === p.value && (t.value = void 0, n.reset());
      }), () => pt(Yu, {
        ref: h,
        ...d
      }, u);
    }
  });
  function i(c, u) {
    let d;
    function h() {
      d && (e.value.delete(d), n.invalidate(), d = void 0);
    }
    function p() {
      const v = c.value ?? void 0;
      v !== d && (h(), v && (d = qi(v), e.value.set(d, {
        ref: v,
        get value() {
          return u();
        }
      }), n.invalidate()));
    }
    Ne(p), mn(p), bt(h);
  }
  const r = /* @__PURE__ */ he({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(c, { slots: u, attrs: d }) {
      const { primitiveElement: h, currentElement: p } = no();
      return jt((v) => {
        if (p.value) {
          const y = qi(p.value);
          e.value.set(y, {
            ref: p.value,
            value: c.value
          }), n.invalidate(), v(() => {
            e.value.delete(y), n.invalidate();
          });
        }
      }), () => pt(Yu, {
        ...d,
        [Mr]: "",
        ref: h
      }, u);
    }
  }), a = I(() => Array.from(e.value.values())), s = I(() => e.value.size);
  return {
    collectionRef: t,
    itemMap: e,
    order: n,
    registerItem: i,
    api: {
      getItems: n.getItems,
      getItem: o,
      reactiveItems: a,
      itemMapSize: s,
      CollectionSlot: l,
      CollectionItem: r
    }
  };
}
function Sb(e) {
  return vn(`${e}CollectionProvider`) ?? ip();
}
function pl(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, o = `${t}CollectionProvider`;
  let l;
  if (n) {
    l = ip(), cl(o, l);
    const { order: d } = l;
    So(d.reset);
  } else l = Sb(t);
  const { getItems: i, getItem: r, reactiveItems: a, itemMapSize: s, CollectionSlot: c, CollectionItem: u } = l.api;
  return {
    getItems: i,
    getItem: r,
    reactiveItems: a,
    itemMapSize: s,
    CollectionSlot: c,
    CollectionItem: u
  };
}
const ac = /* @__PURE__ */ new Set();
var rp = class {
  constructor(e, t) {
    zt(this, "strong");
    zt(this, "weak");
    /** The raw current key (single) or key set (multiple). */
    zt(this, "current");
    /** Tracked by readers that hold no cell. */
    zt(this, "currentRef");
    zt(this, "activeRef");
    /** Watches the source on first use (see `createKeyedSelector`). */
    zt(this, "pending");
    /** `true` while `update` runs, and the source a call made meanwhile asked for. */
    zt(this, "updating", !1);
    zt(this, "queued");
    this.multiple = e, arguments.length > 1 && this.start(t);
  }
  start(e) {
    this.current = e, this.currentRef = st(e), this.activeRef = st(this.isActive(e));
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
      ref: st(this.matches(this.current, e)),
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
      const n = t ?? ac, o = e ?? ac;
      for (const l of n) o.has(l) || this.flip(l, !1);
      for (const l of o) n.has(l) || this.flip(l, !0);
    } else t !== e && (this.flip(t, !1), this.flip(e, this.matches(e, e)));
    this.currentRef.value = e, this.activeRef.value = this.isActive(e);
  }
};
function Eb(e) {
  return ap(new rp(!1), e);
}
function ap(e, t, n) {
  const o = ko();
  return e.pending = () => {
    let l = !1;
    const i = () => pe(t, (r) => {
      if (!l) {
        l = !0, e.start(r);
        return;
      }
      e.update(r), n == null || n(e.current);
    }, {
      flush: "sync",
      immediate: !0
    });
    o ? o.run(i) : i();
  }, e;
}
var sp = class {
  constructor(e) {
    zt(this, "key");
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
function Ob(e, t) {
  const n = new sp(e);
  return ko() && So(() => n.release()), () => n.key == null && !e.active ? !1 : n.read(t() ?? null);
}
var Ab = /* @__PURE__ */ he({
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
    return (o, l) => (C(), K(m(Te), {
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
}), Us = Ab, Tb = /* @__PURE__ */ he({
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
    const t = e, { primitiveElement: n, currentElement: o } = no(), l = I(() => t.checked ?? t.value);
    return pe(l, (i, r) => {
      if (!o.value) return;
      const a = o.value, s = window.HTMLInputElement.prototype, c = t.checked === void 0 ? "value" : "checked", d = Object.getOwnPropertyDescriptor(s, c).set;
      if (d && i !== r) {
        const h = new Event("input", { bubbles: !0 }), p = new Event("change", { bubbles: !0 });
        d.call(a, i ?? ""), a.dispatchEvent(h), a.dispatchEvent(p);
      }
    }, { flush: "post" }), (i, r) => (C(), K(Us, ke({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...i.$attrs
    }, { as: "input" }), null, 16));
  }
}), sc = Tb, Pb = /* @__PURE__ */ he({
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
    const t = e, n = I(() => typeof t.value == "object" && Array.isArray(t.value) && t.value.length === 0 && t.required), o = I(() => typeof t.value == "string" || typeof t.value == "number" || typeof t.value == "boolean" || t.value === null || t.value === void 0 ? [{
      name: t.name,
      value: t.value
    }] : typeof t.value == "object" && Array.isArray(t.value) ? t.value.flatMap((l, i) => l !== null && typeof l == "object" ? Object.entries(l).map(([r, a]) => ({
      name: `${t.name}[${i}][${r}]`,
      value: a
    })) : {
      name: `${t.name}[${i}]`,
      value: l
    }) : t.value !== null && typeof t.value == "object" && !Array.isArray(t.value) ? Object.entries(t.value).map(([l, i]) => ({
      name: `${t.name}[${l}]`,
      value: i
    })) : []);
    return (l, i) => n.value ? (C(), K(sc, ke({ key: e.name }, {
      ...t,
      ...l.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (C(!0), F(fe, { key: 1 }, qe(o.value, (r) => (C(), K(sc, ke({ key: r.name }, { ref_for: !0 }, {
      ...t,
      ...l.$attrs
    }, {
      name: r.name,
      value: r.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), Hs = Pb;
function Ii(e, t, n) {
  return e === void 0 ? !1 : Array.isArray(e) ? e.some((o) => Vo(o, t, n)) : Vo(e, t, n);
}
function Vo(e, t, n) {
  return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? (e == null ? void 0 : e[n]) === (t == null ? void 0 : t[n]) : hn(e, t);
}
const Ib = /* @__PURE__ */ new Set([
  "[object Object]",
  "[object Array]",
  "[object Map]",
  "[object Set]"
]);
function Ri(e, t, n) {
  if (e === null || typeof e != "object" || t.has(e)) return !0;
  const o = Object.prototype.toString.call(e);
  if (!Ib.has(o) || n && !pn(e)) return !1;
  if (t.add(e), o === "[object Map]") {
    for (const [i, r] of e) if (!Ri(i, t, n) || !Ri(r, t, n)) return !1;
    return !0;
  }
  const l = o === "[object Object]" ? Object.values(e) : e;
  for (const i of l) if (!Ri(i, t, n)) return !1;
  return !0;
}
function uc(e, t, n) {
  if (e === void 0) return null;
  if (typeof t != "function") {
    if (typeof t == "string") {
      if (typeof e == "string") return n ? `s:${e}` : void 0;
      if (n && e !== null && typeof e == "object" && !pn(e)) return;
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
      return Ri(e, /* @__PURE__ */ new Set(), n) ? `h:${La(e)}` : void 0;
    } catch {
      return;
    }
  }
}
var Rb = class {
  constructor(e, t) {
    zt(this, "selector");
    /** `false` while the model holds a value without an exact key. */
    zt(this, "keyed");
    if (this.model = e, this.by = t, typeof t == "function" || !vt) return;
    const n = this.selector = new rp(!0);
    ap(n, () => this.modelKeys(), (l) => {
      this.keyed.value = l !== null;
    });
    const o = n.pending;
    n.pending = () => {
      o(), this.keyed = st(n.current !== null);
    };
  }
  /** The model's keys, or `null` when one of its values has no exact key. */
  modelKeys() {
    const e = this.model(), t = /* @__PURE__ */ new Set();
    for (const n of Array.isArray(e) ? e : [e]) {
      const o = uc(n, this.by, !0);
      if (o === void 0) return null;
      o !== null && t.add(o);
    }
    return t;
  }
  /** A reader's hold for `isSelected`; `release()` it when the reader unmounts. */
  createHold() {
    return this.selector && new sp(this.selector);
  }
  /** Tracked: whether `value` is (part of) the selection, matched with `by`. */
  isSelected(e, t) {
    const n = this.selector;
    if (!n) return Ii(this.model(), e, this.by);
    if (n.init(), !this.keyed.value)
      return t == null || t.release(), Ii(this.model(), e, this.by);
    if ((t == null ? void 0 : t.key) == null && !n.active) return !1;
    const o = uc(e, this.by, !1);
    return o === null ? (t == null || t.release(), !1) : o === void 0 ? (t == null || t.release(), Ii(this.model(), e, this.by)) : t ? t.read(o) : n.is(o);
  }
};
const $b = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function Fb(e, t) {
  return t !== "rtl" ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
function Mb(e, t, n) {
  const o = Fb(e.key, n);
  if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(o)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(o)))
    return $b[o];
}
const [Dr, Db] = /* @__PURE__ */ lt("ListboxRoot"), [qb, up] = /* @__PURE__ */ lt("ListboxHighlightScroll");
var Vb = /* @__PURE__ */ he({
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
    const o = e, l = n, { multiple: i, max: r, highlightOnHover: a, loop: s, orientation: c, disabled: u, selectionBehavior: d, dir: h } = tn(o), { getItems: p, getItem: v } = pl({ isProvider: !0 }), { handleTypeaheadSearch: y } = py(), { primitiveElement: w, currentElement: _ } = no(), b = iy(), f = Rr(h), g = qb(null);
    up({
      suppressHighlightScroll: q(!1),
      onHighlightScrollRequest: () => {
      }
    });
    const S = Ds(_), O = q(), R = q(!1), V = q(!0), x = /* @__PURE__ */ gn(o, "modelValue", l, {
      defaultValue: o.defaultValue ?? (i.value ? [] : void 0),
      passive: o.modelValue === void 0,
      deep: !0
    }), E = new Rb(() => x.value, o.by), A = Ns({ modelValue: () => x.value });
    function $(Y) {
      return !i.value || !r.value || Y.length <= r.value ? !1 : (l("invalid", Y[r.value]), !0);
    }
    function U(Y) {
      if (o.multiple) {
        const re = Array.isArray(x.value) ? [...x.value] : [], de = re.findIndex((ge) => Vo(ge, Y, o.by));
        if (o.selectionBehavior === "toggle" && de === -1 && $([...re, Y])) return !1;
        R.value = !0, o.selectionBehavior === "toggle" ? (de === -1 ? re.push(Y) : re.splice(de, 1), x.value = re) : (x.value = [Y], O.value = Y);
      } else
        R.value = !0, o.selectionBehavior === "toggle" && Vo(x.value, Y, o.by) ? x.value = void 0 : x.value = Y;
      return setTimeout(() => {
        R.value = !1;
      }, 1), !0;
    }
    const J = q(null), X = Eb(() => J.value), H = q(null), j = q(!1), M = q(!1);
    let ne = 0, N;
    const Z = /* @__PURE__ */ Oi(), W = /* @__PURE__ */ Oi(), $e = /* @__PURE__ */ Oi();
    function De() {
      return p().map((Y) => Y.ref);
    }
    function Ae(Y, re = !0, de) {
      if (!Y) return;
      J.value = Y;
      const ge = (g == null ? void 0 : g.suppressHighlightScroll.value) ?? !1;
      (de ?? V.value) && (ge ? J.value.focus({ preventScroll: !0 }) : J.value.focus()), ge ? g == null || g.onHighlightScrollRequest(re ? () => {
        const Re = J.value;
        Re != null && Re.isConnected && Re.scrollIntoView({ block: "nearest" });
      } : void 0) : re && J.value.scrollIntoView({ block: "nearest" });
      const Ee = v(Y);
      l("highlight", Ee);
    }
    function He() {
      ne++, N = void 0;
    }
    function Ce(Y) {
      var ct;
      if (ne !== Y) return;
      const re = N;
      if (!re || re.token !== Y) return;
      N = void 0;
      const de = _.value, ge = et(), Ee = !ge || ge === document.body || ge === document.documentElement, Re = !!re.activeElement && re.selectedElement.contains(re.activeElement);
      if (j.value || u.value || !V.value || !(de != null && de.isConnected) || !Ee || !Re || re.selectedElement.isConnected || J.value && J.value !== re.selectedElement) return;
      const Le = p(), Be = re.candidates.findIndex((Kt) => Kt.ref === re.selectedElement);
      if (Be === -1) return;
      (H.value === re.selectedElement || !((ct = H.value) != null && ct.isConnected)) && (H.value = null);
      const ht = (Kt) => {
        const wt = Le.find((le) => Vo(le.value, Kt.value, o.by));
        return wt != null && wt.ref.isConnected ? wt : void 0;
      }, Ht = [...re.candidates.slice(Be + 1), ...re.candidates.slice(0, Be).reverse()];
      let Je;
      for (const Kt of Ht) {
        const wt = ht(Kt);
        if (wt) {
          Je = wt;
          break;
        }
      }
      Je && Ae(Je.ref);
    }
    function be(Y, re) {
      const de = ++ne;
      N = void 0;
      const ge = et(), Ee = !!ge && Y.contains(ge), Re = Ee && !j.value && !u.value && V.value && (Y != null && Y.isConnected) ? p(!0) : [], Le = Ee && Re.some((ht) => ht.ref === Y) ? {
        token: de,
        selectedElement: Y,
        candidates: Re.map((ht) => ({
          ref: ht.ref,
          value: ht.value
        })),
        activeElement: ge
      } : void 0;
      if (!re()) {
        ne === de && (N = void 0, Ae(Y));
        return;
      }
      if (ne !== de) return;
      const Be = et() !== ge;
      Be || Ae(Y), Le && !Be && ne === de && (N = Le, Ke(() => Ce(de)));
    }
    function Ie(Y, re = {}) {
      const de = re.focus === !1 ? !1 : void 0;
      if (j.value) $e.trigger({
        value: Y,
        focus: de
      });
      else {
        const ge = p().find((Ee) => Vo(Ee.value, Y, o.by));
        ge && Ae(ge.ref, !0, de);
      }
    }
    function ot(Y) {
      if (J.value && J.value.isConnected) {
        if (Y.ctrlKey || Y.metaKey || Y.altKey) return;
        Y.preventDefault(), Y.stopPropagation(), M.value || J.value.click();
      }
    }
    function ze(Y) {
      if (V.value) {
        if (R.value = !0, j.value) W.trigger(Y);
        else {
          const re = Y.altKey || Y.ctrlKey || Y.metaKey;
          if (re && Y.key === "a" && i.value) {
            const de = p(), ge = de.map((Re) => Re.value);
            Y.preventDefault(), $(ge) || (x.value = [...ge]);
            const Ee = de.at(-1);
            Ee && Ae(Ee.ref);
          } else if (!re && Y.key.length === 1) {
            const de = y(Y.key, p());
            de && Ae(de);
          }
        }
        setTimeout(() => {
          R.value = !1;
        }, 1);
      }
    }
    function je() {
      M.value = !0;
    }
    function k() {
      Ke(() => {
        M.value = !1;
      });
    }
    function P() {
      Ke(() => {
        const Y = new KeyboardEvent("keydown", { key: "PageUp" });
        ve(Y);
      });
    }
    function z(Y) {
      He();
      const re = J.value;
      re != null && re.isConnected && (H.value = re), J.value = null, l("leave", Y);
    }
    async function oe(Y) {
      const re = Y.relatedTarget || Y.target;
      await Ke();
      const de = _.value;
      J.value && de && !de.contains(re) && !de.contains(et()) && z(Y);
    }
    function Q(Y) {
      var de, ge;
      He();
      const re = new CustomEvent("listbox.entryFocus", {
        bubbles: !1,
        cancelable: !0
      });
      if ((de = Y.currentTarget) == null || de.dispatchEvent(re), l("entryFocus", re), !re.defaultPrevented)
        if (H.value) Ae(H.value);
        else {
          const Ee = (ge = De()) == null ? void 0 : ge[0];
          Ae(Ee);
        }
    }
    function ie(Y) {
      const re = p(!0).map((Re) => Re.ref), de = Y === "next" ? re.at(-1) : re[0];
      if (!de) return !1;
      const ge = Number(de.getAttribute("aria-posinset")), Ee = Number(de.getAttribute("aria-setsize"));
      return Y === "next" ? ge === Ee : ge === 1;
    }
    function ve(Y) {
      const re = Mb(Y, c.value, f.value);
      if (!re) return;
      let de = De();
      if (J.value) {
        if (re === "last") de.reverse();
        else if (re === "prev" || re === "next") {
          re === "prev" && de.reverse();
          const ge = de.indexOf(J.value), Ee = s.value && ge === de.length - 1;
          if (Ee && j.value) {
            if (ie(re)) {
              const Re = re === "next" ? b.HOME : b.END;
              return W.trigger(new KeyboardEvent("keydown", {
                key: Re,
                shiftKey: Y.shiftKey
              }));
            }
            de = [];
          } else de = Ee ? de.slice(0, 1) : de.slice(ge + 1);
        }
        ce(Y, de[0]);
      }
      if (de.length) {
        const ge = !J.value && re === "prev" ? de.length - 1 : 0;
        Ae(de[ge]);
      }
      if (j.value) return W.trigger(Y);
    }
    function ce(Y, re) {
      var ge, Ee, Re;
      if (!(j.value || o.selectionBehavior !== "replace" || !i.value || !Array.isArray(x.value) || (Y.altKey || Y.ctrlKey || Y.metaKey) && !Y.shiftKey) && Y.shiftKey) {
        const Le = p().filter((Ht) => Ht.ref.dataset.disabled !== "");
        let Be = (ge = Le.find((Ht) => Ht.ref === re)) == null ? void 0 : ge.value;
        if (Y.key === b.END ? Be = (Ee = Le.at(-1)) == null ? void 0 : Ee.value : Y.key === b.HOME && (Be = (Re = Le[0]) == null ? void 0 : Re.value), Be === void 0 || O.value === void 0) return;
        const ht = lg(Le.map((Ht) => Ht.value), O.value, Be);
        $(ht) || (x.value = ht);
      }
    }
    function ue(Y, re = !0) {
      return se(Y, re, !1);
    }
    async function se(Y, re, de, ge) {
      if (vt && (await Ke(), !(ge != null && ge())))
        if (j.value) Z.trigger({
          event: Y,
          scroll: re,
          keepFocus: de,
          isStale: ge
        });
        else {
          const Ee = De(), Re = Ee.find((Be) => Be.dataset.state === "checked"), Le = re ? void 0 : !1;
          Re ? Ae(Re, re, Le) : Ee.length && Ae(Ee[0], re, Le);
        }
    }
    let xe = !1, me = 0;
    pe(x, () => {
      var Y;
      if (!R.value) {
        const re = xe;
        xe = !0;
        const de = re && !!o.keepFocusOnValueChange && !((Y = _.value) != null && Y.contains(et())), ge = o.keepFocusOnValueChange ? ++me : void 0, Ee = ge === void 0 ? void 0 : () => ge !== me;
        Ke(() => {
          Ee != null && Ee() || se(void 0, re && !de, de, Ee);
        });
      }
    }, {
      immediate: !0,
      deep: !0
    }), t({
      highlightedElement: J,
      highlightItem: Ie,
      highlightFirstItem: P,
      highlightSelected: ue,
      getItems: p
    });
    const _e = Db({
      modelValue: x,
      onValueChange: U,
      onSelection: be,
      multiple: i,
      max: r,
      exceedsMax: $,
      orientation: c,
      dir: f,
      disabled: u,
      highlightOnHover: a,
      loop: s,
      highlightedElement: J,
      highlight: X,
      selection: E,
      isVirtual: j,
      virtualFocusHook: Z,
      virtualKeydownHook: W,
      virtualHighlightHook: $e,
      by: o.by,
      firstValue: O,
      selectionBehavior: d,
      focusable: V,
      onLeave: z,
      onEnter: Q,
      changeHighlight: Ae,
      onKeydownEnter: ot,
      onKeydownNavigation: ve,
      onKeydownTypeAhead: ze,
      onCompositionStart: je,
      onCompositionEnd: k,
      highlightFirstItem: P
    });
    return Ao("listbox", _e, o, _), (Y, re) => (C(), K(m(Te), {
      ref_key: "primitiveElement",
      ref: w,
      as: e.as,
      "as-child": e.asChild,
      dir: m(f),
      "data-disabled": m(u) ? "" : void 0,
      onPointerleave: z,
      onFocusout: oe
    }, {
      default: T(() => [ae(Y.$slots, "default", yn(bn(m(A)()))), m(S) && e.name ? (C(), K(m(Hs), {
        key: 0,
        name: e.name,
        value: m(x),
        disabled: m(u),
        required: e.required
      }, null, 8, [
        "name",
        "value",
        "disabled",
        "required"
      ])) : ee("v-if", !0)]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "dir",
      "data-disabled"
    ]));
  }
}), Lb = Vb, Nb = /* @__PURE__ */ he({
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
    const { CollectionSlot: t } = pl(), n = Dr(), o = Of(!1, 10), l = I(() => n.focusable.value && !n.highlightedElement.value ? "0" : "-1");
    return (i, r) => (C(), K(m(t), null, {
      default: T(() => [B(m(Te), {
        role: "listbox",
        as: e.as,
        "as-child": e.asChild,
        tabindex: l.value,
        "aria-orientation": m(n).orientation.value,
        "aria-multiselectable": !!m(n).multiple.value,
        "data-orientation": m(n).orientation.value,
        onMousedown: r[0] || (r[0] = We((a) => o.value = !0, ["left"])),
        onFocus: r[1] || (r[1] = (a) => {
          m(o) || m(n).onEnter(a);
        }),
        onKeydown: [
          r[2] || (r[2] = ut((a) => {
            m(n).orientation.value === "vertical" && (a.key === "ArrowLeft" || a.key === "ArrowRight") || m(n).orientation.value === "horizontal" && (a.key === "ArrowUp" || a.key === "ArrowDown") || (a.preventDefault(), m(n).focusable.value && m(n).onKeydownNavigation(a));
          }, [
            "down",
            "up",
            "left",
            "right",
            "home",
            "end"
          ])),
          ut(m(n).onKeydownEnter, ["enter"]),
          m(n).onKeydownTypeAhead
        ]
      }, {
        default: T(() => [ae(i.$slots, "default")]),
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
}), Bb = Nb, jb = /* @__PURE__ */ he({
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
    const n = e, l = /* @__PURE__ */ gn(n, "modelValue", t, {
      defaultValue: "",
      passive: n.modelValue === void 0
    }), i = Dr(), { primitiveElement: r, currentElement: a } = no(), s = I(() => n.disabled || i.disabled.value || !1), c = q();
    Os(() => {
      var f;
      return c.value = (f = i.highlightedElement.value) == null ? void 0 : f.id;
    }), Ne(() => {
      i.focusable.value = !1, setTimeout(() => {
        var f;
        n.autoFocus && ((f = a.value) == null || f.focus());
      }, 1);
    }), _t(() => {
      i.focusable.value = !0;
    });
    const { isComposing: u, shouldDeferInput: d, handleCompositionStart: h, handleCompositionUpdate: p, handleCompositionEnd: v } = Mf((f) => {
      l.value = f.target.value, i.onCompositionEnd(), i.highlightFirstItem();
    });
    function y() {
      i.onCompositionStart(), h();
    }
    function w(f) {
      d.value || (l.value = f.target.value, i.highlightFirstItem());
    }
    function _(f) {
      u.value || (f.preventDefault(), i.onKeydownNavigation(f));
    }
    function b(f) {
      u.value || i.onKeydownEnter(f);
    }
    return (f, g) => (C(), K(m(Te), {
      ref_key: "primitiveElement",
      ref: r,
      as: e.as,
      "as-child": e.asChild,
      value: m(l),
      disabled: s.value ? "" : void 0,
      "data-disabled": s.value ? "" : void 0,
      "aria-disabled": s.value ?? void 0,
      "aria-activedescendant": c.value,
      type: "text",
      onKeydown: [ut(_, [
        "down",
        "up",
        "home",
        "end"
      ]), ut(b, ["enter"])],
      onInput: w,
      onCompositionstart: y,
      onCompositionupdate: m(p),
      onCompositionend: m(v)
    }, {
      default: T(() => [ae(f.$slots, "default", { modelValue: m(l) })]),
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
}), Ub = jb;
const [Gk, Hb] = /* @__PURE__ */ lt("ListboxGroup");
var Kb = /* @__PURE__ */ he({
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
    const t = e, n = Hb({ id: sn(void 0, "reka-listbox-group") });
    return (o, l) => (C(), K(m(Te), ke({ role: "group" }, t, { "aria-labelledby": m(n).id }), {
      default: T(() => [ae(o.$slots, "default")]),
      _: 3
    }, 16, ["aria-labelledby"]));
  }
}), zb = Kb;
const Wb = "listbox.select", [Gb, Yb] = /* @__PURE__ */ lt("ListboxItem");
var Xb = /* @__PURE__ */ he({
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
    const n = e, o = t, l = sn(void 0, "reka-listbox-item"), { CollectionItem: i } = pl(), { forwardRef: r, currentElement: a } = Pe(), s = Dr();
    Vs(s, n, a);
    const c = I(s.highlight ? Ob(s.highlight, () => a.value) : () => a.value != null && a.value === s.highlightedElement.value), u = s.selection, d = u == null ? void 0 : u.createHold();
    d && So(() => d.release());
    const h = I(() => u ? u.isSelected(n.value, d) : Ii(s.modelValue.value, n.value, s.by)), p = I(() => s.disabled.value || n.disabled);
    bt(() => {
      !s.isVirtual.value && s.highlightedElement.value === a.value && (s.highlightedElement.value = null);
    });
    async function v(w) {
      if (o("select", w), w != null && w.defaultPrevented) return;
      const _ = a.value;
      _ && !p.value && w && s.onSelection(_, () => s.onValueChange(n.value));
    }
    function y(w) {
      const _ = {
        originalEvent: w,
        value: n.value
      };
      $s(Wb, v, _);
    }
    return Yb({ isSelected: h }), (w, _) => (C(), K(m(i), { value: e.value }, {
      default: T(() => [Pr([
        c.value,
        h.value,
        p.value,
        m(s).focusable.value,
        ...Object.entries(w.$attrs).flat()
      ], () => B(m(Te), ke({ id: m(l) }, w.$attrs, {
        ref: m(r),
        role: "option",
        tabindex: m(s).focusable.value ? c.value ? "0" : "-1" : -1,
        "aria-selected": h.value,
        "aria-disabled": p.value || void 0,
        as: e.as,
        "as-child": e.asChild,
        disabled: p.value ? "" : void 0,
        "data-disabled": p.value ? "" : void 0,
        "data-highlighted": c.value ? "" : void 0,
        "data-state": h.value ? "checked" : "unchecked",
        onClick: y,
        onKeydown: ut(We(y, ["prevent"]), ["space"]),
        onPointermove: _[0] || (_[0] = () => {
          m(s).highlightedElement.value !== m(a) && m(s).highlightOnHover.value && m(s).changeHighlight(m(a), !1, !1);
        })
      }), {
        default: T(() => [ae(w.$slots, "default", { selected: h.value })]),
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
      ]), _, 1)]),
      _: 3
    }, 8, ["value"]));
  }
}), Jb = Xb, Zb = /* @__PURE__ */ he({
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
    const { forwardRef: t } = Pe(), n = Gb();
    return (o, l) => (C(), K(m(To), { present: e.forceMount || m(n).isSelected.value }, {
      default: T(() => [B(m(Te), {
        ref: m(t),
        "aria-hidden": "true",
        "data-state": m(n).isSelected.value ? "checked" : "unchecked",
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
}), Qb = Zb;
const cp = /* @__PURE__ */ lt("PopperRoot"), cc = /* @__PURE__ */ new Map();
function dp(e) {
  let t = cc.get(e);
  return t || (t = /* @__PURE__ */ lt(`PopperRoot (${e})`), cc.set(e, t)), t;
}
function fp(e) {
  return (e ? dp(e) : cp)[0]();
}
function e0(e, t) {
  cp[1](e), t && dp(t)[1](e);
}
var t0 = /* @__PURE__ */ he({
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
    const t = e, { forwardRef: n, currentElement: o } = Pe(), l = fp(t.scope);
    return Or(() => {
      l.onAnchorChange(t.reference ?? o.value);
    }), (i, r) => (C(), K(m(Te), {
      ref: m(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: T(() => [ae(i.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), n0 = t0;
const [Yk, o0] = /* @__PURE__ */ lt("PopperContent");
function l0(e) {
  return e !== null;
}
function i0(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var _, b, f;
      const { placement: n, rects: o, middlewareData: l } = t, r = ((_ = l.arrow) == null ? void 0 : _.centerOffset) !== 0, a = r ? 0 : e.arrowWidth, s = r ? 0 : e.arrowHeight, [c, u] = Ga(n), d = {
        start: e.dir === "rtl" ? "100%" : "0%",
        center: "50%",
        end: e.dir === "rtl" ? "0%" : "100%"
      }[u], h = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[u], p = (((b = l.arrow) == null ? void 0 : b.x) ?? 0) + a / 2, v = (((f = l.arrow) == null ? void 0 : f.y) ?? 0) + s / 2;
      let y = "", w = "";
      return c === "bottom" ? (y = r ? d : `${p}px`, w = `${-s}px`) : c === "top" ? (y = r ? d : `${p}px`, w = `${o.floating.height + s}px`) : c === "right" ? (y = `${-s}px`, w = r ? h : `${v}px`) : c === "left" && (y = `${o.floating.width + s}px`, w = r ? h : `${v}px`), { data: {
        x: y,
        y: w
      } };
    }
  };
}
function Ga(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const r0 = ["top", "right", "bottom", "left"], _o = Math.min, Jn = Math.max, or = Math.round, mi = Math.floor, Zn = (e) => ({
  x: e,
  y: e
}), a0 = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Ks(e, t, n) {
  return Jn(e, _o(t, n));
}
function Mn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function wo(e) {
  return e.split("-")[0];
}
function vl(e) {
  return e.split("-")[1];
}
function zs(e) {
  return e === "x" ? "y" : "x";
}
function lr(e) {
  return e === "y" ? "height" : "width";
}
function on(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function Ws(e) {
  return zs(on(e));
}
function s0(e, t, n) {
  n === void 0 && (n = !1);
  const o = vl(e), l = Ws(e), i = lr(l);
  let r = l === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (r = ir(r)), [r, ir(r)];
}
function u0(e) {
  const t = ir(e);
  return [Ya(e), t, Ya(t)];
}
function Ya(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function c0(e, t, n) {
  return on(e) === "y" ? t !== !!n ? ["left", "right"] : ["right", "left"] : t ? ["top", "bottom"] : ["bottom", "top"];
}
function d0(e, t, n, o) {
  const l = vl(e);
  let i = c0(e, n === "start", o);
  return l && (i = i.map((r) => r + "-" + l), t && (i = i.concat(i.map(Ya)))), i;
}
function ir(e) {
  const t = wo(e);
  return a0[t] + e.slice(t.length);
}
function f0(e) {
  var t, n, o, l;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (l = e.left) != null ? l : 0
  };
}
function pp(e) {
  return typeof e != "number" ? f0(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function rr(e) {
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
function dc(e, t, n) {
  let {
    reference: o,
    floating: l
  } = e;
  const i = on(t), r = Ws(t), a = lr(i), s = lr(r), c = wo(t), u = vl(t), d = o[s] / 2 - l[s] / 2;
  return {
    [i]: c === "top" || c === "left" ? o[i] - l[a] : o[i] + o[a],
    [r]: o[r] + o[s] / 2 - l[s] / 2 + (u ? d * (u === "end" ? 1 : -1) * (n && i === "y" ? -1 : 1) : 0)
  };
}
async function p0(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: o,
    y: l,
    platform: i,
    rects: r,
    elements: a,
    strategy: s
  } = e, {
    boundary: c = "clippingAncestors",
    rootBoundary: u = "viewport",
    elementContext: d = "floating",
    altBoundary: h = !1,
    padding: p = 0
  } = Mn(t, e), v = pp(p), w = a[h ? d === "floating" ? "reference" : "floating" : d], _ = rr(await i.getClippingRect({
    element: (n = await (i.isElement == null ? void 0 : i.isElement(w))) == null || n ? w : w.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(a.floating)),
    boundary: c,
    rootBoundary: u,
    strategy: s
  })), b = d === "floating" ? {
    x: o,
    y: l,
    width: r.floating.width,
    height: r.floating.height
  } : r.reference, f = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(a.floating)), g = rr(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: a,
    rect: b,
    offsetParent: f,
    strategy: s
  }) : b), S = b.width ? g.width / b.width : 0, O = b.height ? g.height / b.height : 0, R = await (i.isElement == null ? void 0 : i.isElement(f)) && await (i.getScale == null ? void 0 : i.getScale(f)) || {
    x: S || O || 1,
    y: O || S || 1
  };
  return {
    top: (_.top - g.top + v.top) / R.y,
    bottom: (g.bottom - _.bottom + v.bottom) / R.y,
    left: (_.left - g.left + v.left) / R.x,
    right: (g.right - _.right + v.right) / R.x
  };
}
const v0 = 50, h0 = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: l = "absolute",
    middleware: i = [],
    platform: r
  } = n, a = r.detectOverflow ? r : {
    ...r,
    detectOverflow: p0
  }, s = await (r.isRTL == null ? void 0 : r.isRTL(t));
  let c = await r.getElementRects({
    reference: e,
    floating: t,
    strategy: l
  }), {
    x: u,
    y: d
  } = dc(c, o, s), h = o, p = 0;
  const v = {};
  for (let y = 0; y < i.length; y++) {
    const w = i[y];
    if (!w)
      continue;
    const {
      name: _,
      fn: b
    } = w, {
      x: f,
      y: g,
      data: S,
      reset: O
    } = await b({
      x: u,
      y: d,
      initialPlacement: o,
      placement: h,
      strategy: l,
      middlewareData: v,
      rects: c,
      platform: a,
      elements: {
        reference: e,
        floating: t
      }
    });
    u = f ?? u, d = g ?? d, v[_] = {
      ...v[_],
      ...S
    }, O && p < v0 && (p++, typeof O == "object" && (O.placement && (h = O.placement), O.rects && (c = O.rects === !0 ? await r.getElementRects({
      reference: e,
      floating: t,
      strategy: l
    }) : O.rects), {
      x: u,
      y: d
    } = dc(c, h, s)), y = -1);
  }
  return {
    x: u,
    y: d,
    placement: h,
    strategy: l,
    middlewareData: v
  };
}, m0 = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      placement: n,
      rects: o,
      platform: l,
      elements: i,
      middlewareData: r
    } = t, {
      element: a,
      padding: s = 0
    } = Mn(e, t) || {};
    if (a == null)
      return {};
    const c = pp(s), u = Ws(n), d = lr(u), h = await l.getDimensions(a), p = u === "y", v = p ? "top" : "left", y = p ? "bottom" : "right", w = p ? "clientHeight" : "clientWidth", _ = o.reference[d] + o.reference[u] - t[u] - o.floating[d], b = t[u] - o.reference[u], f = await (l.getOffsetParent == null ? void 0 : l.getOffsetParent(a));
    let g = f ? f[w] : 0;
    (!g || !await (l.isElement == null ? void 0 : l.isElement(f))) && (g = i.floating[w] || o.floating[d]);
    const S = _ / 2 - b / 2, O = g / 2 - h[d] / 2 - 1, R = _o(c[v], O), V = _o(c[y], O), x = g - h[d] - V, E = g / 2 - h[d] / 2 + S, A = Ks(R, E, x), $ = !r.arrow && vl(n) != null && E !== A && o.reference[d] / 2 - (E < R ? R : V) - h[d] / 2 < 0, U = $ ? E < R ? E - R : E - x : 0;
    return {
      [u]: t[u] + U,
      data: {
        [u]: A,
        centerOffset: E - A - U,
        ...$ && {
          alignmentOffset: U
        }
      },
      reset: $
    };
  }
}), g0 = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, o;
      const {
        placement: l,
        middlewareData: i,
        rects: r,
        initialPlacement: a,
        platform: s,
        elements: c
      } = t, {
        mainAxis: u = !0,
        crossAxis: d = !0,
        fallbackPlacements: h,
        fallbackStrategy: p = "bestFit",
        fallbackAxisSideDirection: v = "none",
        flipAlignment: y = !0,
        ...w
      } = Mn(e, t);
      if ((n = i.arrow) != null && n.alignmentOffset)
        return {};
      const _ = wo(l), b = on(a), f = wo(a) === a, g = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), S = h || (f || !y ? [ir(a)] : u0(a)), O = v !== "none";
      !h && O && S.push(...d0(a, y, v, g));
      const R = [a, ...S], V = await s.detectOverflow(t, w), x = [];
      let E = ((o = i.flip) == null ? void 0 : o.overflows) || [];
      if (u && x.push(V[_]), d) {
        const J = s0(l, r, g);
        x.push(V[J[0]], V[J[1]]);
      }
      if (E = [...E, {
        placement: l,
        overflows: x
      }], !x.every((J) => J <= 0)) {
        var A, $;
        const J = (((A = i.flip) == null ? void 0 : A.index) || 0) + 1, X = R[J];
        if (X && (!(d === "alignment" ? b !== on(X) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        E.every((M) => on(M.placement) === b ? M.overflows[0] > 0 : !0)))
          return {
            data: {
              index: J,
              overflows: E
            },
            reset: {
              placement: X
            }
          };
        let H = ($ = E.filter((j) => j.overflows[0] <= 0).sort((j, M) => j.overflows[1] - M.overflows[1])[0]) == null ? void 0 : $.placement;
        if (!H)
          if (p === "bestFit") {
            var U;
            H = (U = E.filter((j) => {
              const M = on(j.placement);
              return !O || M === b || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              M === "y";
            }).map((j) => [j.placement, j.overflows.reduce((M, ne) => M + (ne > 0 ? ne : 0), 0)]).sort((j, M) => j[1] - M[1])[0]) == null ? void 0 : U[0];
          } else p === "initialPlacement" && (H = a);
        if (l !== H)
          return {
            reset: {
              placement: H
            }
          };
      }
      return {};
    }
  };
};
function y0(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function b0(e) {
  return r0.some((t) => e[t] >= 0);
}
const _0 = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: n,
        platform: o
      } = t, {
        strategy: l = "referenceHidden",
        ...i
      } = Mn(e, t), r = l === "escaped", a = await o.detectOverflow(t, {
        ...i,
        ...r ? {
          altBoundary: !0
        } : {
          elementContext: "reference"
        }
      }), s = y0(a, r ? n.floating : n.reference);
      return {
        data: {
          [l + "Offsets"]: s,
          [l]: b0(s)
        }
      };
    }
  };
}, vp = /* @__PURE__ */ new Set(["left", "top"]);
async function w0(e, t) {
  const {
    placement: n,
    platform: o,
    elements: l
  } = e, i = await (o.isRTL == null ? void 0 : o.isRTL(l.floating)), r = wo(n), a = vl(n), s = on(n) === "y", c = vp.has(r) ? -1 : 1, u = i && s ? -1 : 1, d = Mn(t, e);
  let h, p = 0, v;
  return typeof d == "number" ? h = d : (h = d.mainAxis || 0, p = d.crossAxis || 0, v = d.alignmentAxis), a && typeof v == "number" && (p = a === "end" ? v * -1 : v), s ? {
    x: p * u,
    y: h * c
  } : {
    x: h * c,
    y: p * u
  };
}
const C0 = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, o;
      const {
        x: l,
        y: i,
        placement: r,
        middlewareData: a
      } = t, s = await w0(t, e);
      return r === ((n = a.offset) == null ? void 0 : n.placement) && (o = a.arrow) != null && o.alignmentOffset ? {} : {
        x: l + s.x,
        y: i + s.y,
        data: {
          ...s,
          placement: r
        }
      };
    }
  };
}, x0 = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: n,
        y: o,
        placement: l,
        platform: i
      } = t, {
        mainAxis: r = !0,
        crossAxis: a = !1,
        limiter: s = {
          fn: (_) => {
            let {
              x: b,
              y: f
            } = _;
            return {
              x: b,
              y: f
            };
          }
        },
        ...c
      } = Mn(e, t), u = await i.detectOverflow(t, c), d = on(l), h = zs(d);
      let p = t[h], v = t[d];
      const y = (_, b) => Ks(b + u[_ === "y" ? "top" : "left"], b, b - u[_ === "y" ? "bottom" : "right"]);
      r && (p = y(h, p)), a && (v = y(d, v));
      const w = s.fn({
        ...t,
        [h]: p,
        [d]: v
      });
      return {
        ...w,
        data: {
          x: w.x - n,
          y: w.y - o,
          enabled: {
            [h]: r,
            [d]: a
          }
        }
      };
    }
  };
}, k0 = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      const {
        placement: n,
        rects: o,
        middlewareData: l
      } = t, {
        offset: i = 0,
        mainAxis: r = !0,
        crossAxis: a = !0
      } = Mn(e, t), s = on(n), c = zs(s);
      let u = t[c], d = t[s];
      const h = Mn(i, t), {
        mainAxis: p = 0,
        crossAxis: v = 0
      } = typeof h == "number" ? {
        mainAxis: h
      } : h;
      if (r) {
        const w = c === "y" ? "height" : "width", _ = o.reference[c] - o.floating[w] + p, b = o.reference[c] + o.reference[w] - p;
        u < _ ? u = _ : u > b && (u = b);
      }
      if (a) {
        var y;
        const w = c === "y" ? "width" : "height", _ = vp.has(wo(n)), b = ((y = l.offset) == null ? void 0 : y[s]) || 0, f = o.reference[s] - o.floating[w] + (_ ? b : v), g = o.reference[s] + o.reference[w] + (_ ? -v : b);
        d < f ? d = f : d > g && (d = g);
      }
      return {
        [c]: u,
        [s]: d
      };
    }
  };
}, S0 = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      const {
        placement: n,
        rects: o,
        platform: l,
        elements: i
      } = t, {
        apply: r = () => {
        },
        ...a
      } = Mn(e, t), s = await l.detectOverflow(t, a), c = wo(n), u = vl(n), d = on(n) === "y", {
        width: h,
        height: p
      } = o.floating;
      let v, y;
      d ? (v = c, y = u === (await (l.isRTL == null ? void 0 : l.isRTL(i.floating)) ? "start" : "end") ? "left" : "right") : (y = c, v = u === "end" ? "top" : "bottom");
      const w = p - s.top - s.bottom, _ = h - s.left - s.right, b = _o(p - s[v], w), f = _o(h - s[y], _), g = t.middlewareData.shift, S = !g;
      let O = b, R = f;
      g != null && g.enabled.x && (R = _), g != null && g.enabled.y && (O = w), S && !u && (d ? R = h - 2 * Jn(s.left, s.right) : O = p - 2 * Jn(s.top, s.bottom)), await r({
        ...t,
        availableWidth: R,
        availableHeight: O
      });
      const V = await l.getDimensions(i.floating);
      return h !== V.width || p !== V.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function qr() {
  return typeof window < "u";
}
function hl(e) {
  return Gs(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Lt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function _n(e) {
  var t;
  return (t = (Gs(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function Gs(e) {
  return qr() ? e instanceof Node || e instanceof Lt(e).Node : !1;
}
function en(e) {
  return qr() ? e instanceof Element || e instanceof Lt(e).Element : !1;
}
function oo(e) {
  return qr() ? e instanceof HTMLElement || e instanceof Lt(e).HTMLElement : !1;
}
function fc(e) {
  return !qr() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Lt(e).ShadowRoot;
}
function Vr(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: l
  } = un(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && l !== "inline" && l !== "contents";
}
function E0(e) {
  return /^(table|td|th)$/.test(hl(e));
}
const ua = [":popover-open", ":modal"];
function Lr(e) {
  if (typeof e.matches != "function")
    return !1;
  for (let t = 0; t < ua.length; )
    try {
      if (e.matches(ua[t]))
        return !0;
      t++;
    } catch {
      ua.splice(t, 1);
    }
  return !1;
}
const O0 = /transform|translate|scale|rotate|perspective|filter/, A0 = /paint|layout|strict|content/, so = (e) => !!e && e !== "none";
let ca;
function Ys(e) {
  const t = en(e) ? un(e) : e;
  return so(t.transform) || so(t.translate) || so(t.scale) || so(t.rotate) || so(t.perspective) || !Xs() && (so(t.backdropFilter) || so(t.filter)) || O0.test(t.willChange || "") || A0.test(t.contain || "");
}
function T0(e) {
  let t = Co(e);
  for (; oo(t) && !ol(t); ) {
    if (Ys(t))
      return t;
    if (Lr(t))
      return null;
    t = Co(t);
  }
  return null;
}
function Xs() {
  return ca == null && (ca = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), ca;
}
function ol(e) {
  return /^(html|body|#document)$/.test(hl(e));
}
function un(e) {
  return Lt(e).getComputedStyle(e);
}
function Js(e) {
  return en(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function Co(e) {
  if (hl(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    fc(e) && e.host || // Fallback.
    _n(e)
  );
  return fc(t) ? t.host : t;
}
function hp(e) {
  const t = Co(e);
  return ol(t) ? (e.ownerDocument || e).body || _n(e) : oo(t) && Vr(t) ? t : hp(t);
}
function ll(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const l = hp(e), i = l === ((o = e.ownerDocument) == null ? void 0 : o.body) || l === _n(e), r = Lt(l);
  if (i) {
    const a = Xa(r);
    return t.concat(
      r,
      r.visualViewport || [],
      // A template content document has neither a body nor a document element.
      l && Vr(l) ? l : [],
      a && n ? ll(a) : []
    );
  } else
    return t.concat(l, ll(l, [], n));
}
function Xa(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function mp(e) {
  const t = un(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const l = oo(e), i = l ? e.offsetWidth : n, r = l ? e.offsetHeight : o, a = or(n) !== i || or(o) !== r;
  return a && (n = i, o = r), {
    width: n,
    height: o,
    $: a
  };
}
function Zs(e) {
  return en(e) ? e : e.contextElement;
}
function Ul(e) {
  const t = Zs(e);
  if (!oo(t))
    return Zn(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: l,
    $: i
  } = mp(t), r = (i ? or(n.width) : n.width) / o, a = (i ? or(n.height) : n.height) / l;
  return {
    x: r && Number.isFinite(r) ? r : 1,
    y: a && Number.isFinite(a) ? a : 1
  };
}
const P0 = /* @__PURE__ */ Zn(0);
function gp(e) {
  const t = Lt(e);
  return !Xs() || !t.visualViewport ? P0 : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function I0(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === Lt(e);
}
function Hl(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const l = e.getBoundingClientRect(), i = Zs(e), r = t && (!o || en(o)) ? Ul(o || e) : Zn(1), a = I0(i, n, o) ? gp(i) : Zn(0);
  let s = (l.left + a.x) / r.x, c = (l.top + a.y) / r.y, u = l.width / r.x, d = l.height / r.y;
  if (i && o) {
    const h = Lt(i), p = en(o) ? Lt(o) : o;
    let v = h, y = Xa(v);
    for (; y && p !== v; ) {
      const w = Ul(y), _ = y.getBoundingClientRect(), b = un(y), f = _.left + (y.clientLeft + parseFloat(b.paddingLeft)) * w.x, g = _.top + (y.clientTop + parseFloat(b.paddingTop)) * w.y;
      s *= w.x, c *= w.y, u *= w.x, d *= w.y, s += f, c += g, v = Lt(y), y = Xa(v);
    }
  }
  return rr({
    width: u,
    height: d,
    x: s,
    y: c
  });
}
function ar(e) {
  return e.currentCSSZoom || 1;
}
function Nr(e, t) {
  return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function yp(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - Nr(e, n), l = n.top + t.scrollTop;
  return {
    x: o,
    y: l
  };
}
function R0(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: l
  } = e;
  const i = l === "fixed", r = _n(o);
  if (o === r)
    return n;
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  }, s = Zn(1), c = 0, u = 0;
  const d = oo(o);
  if ((d || !i) && ((hl(o) !== "body" || Vr(r)) && (a = Js(o)), d)) {
    const p = Hl(o);
    s = Ul(o), c = p.x + o.clientLeft * s.x, u = p.y + o.clientTop * s.y;
  }
  const h = !d && !i ? yp(r, a) : Zn(0);
  return !en(o) && t && (s = Zn(ar(t.floating))), {
    width: n.width * s.x,
    height: n.height * s.y,
    x: n.x * s.x - a.scrollLeft * (d ? s.x : 1) + c + h.x,
    y: n.y * s.y - a.scrollTop * (d ? s.y : 1) + u + h.y
  };
}
function $0(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function F0(e) {
  const t = Js(e), n = e.ownerDocument.body || e, o = Jn(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), l = Jn(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let i = -t.scrollLeft + Nr(e);
  const r = -t.scrollTop;
  return un(n).direction === "rtl" && (i += Jn(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: l,
    x: i,
    y: r
  };
}
const M0 = 25;
function D0(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", l = Lt(e), i = _n(e), r = l.visualViewport;
  let a = i.clientWidth, s = i.clientHeight, c = 0, u = 0;
  if (r) {
    const v = !Xs() || t === "fixed";
    o ? v || (c = -r.offsetLeft, u = -r.offsetTop) : (a = r.width, s = r.height, v && (c = r.offsetLeft, u = r.offsetTop));
  }
  const d = i.getBoundingClientRect(), h = Nr(i, d), p = l.document.compatMode === "BackCompat" ? a - i.clientWidth : i.clientWidth - i.offsetWidth * ar(i);
  if (h <= 0 && p > 0 && p / ar(i.ownerDocument.body || i) <= M0) {
    const v = un(i).scrollbarGutter;
    v && v !== "auto" && (a -= p);
  }
  return {
    width: a,
    height: s,
    x: c,
    y: u
  };
}
function q0(e, t) {
  const n = Hl(e, !0, t === "fixed"), o = n.top + e.clientTop, l = n.left + e.clientLeft, i = Ul(e), r = e.clientWidth * i.x, a = e.clientHeight * i.y, s = l * i.x, c = o * i.y;
  return {
    width: r,
    height: a,
    x: s,
    y: c
  };
}
function pc(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = D0(e, n, t);
  else if (t === "document")
    o = F0(_n(e));
  else if (en(t))
    o = q0(t, n);
  else {
    const l = gp(e);
    o = {
      x: t.x - l.x,
      y: t.y - l.y,
      width: t.width,
      height: t.height
    };
  }
  return rr(o);
}
function V0(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = ll(e, [], !1).filter((a) => en(a) && !ol(a)), l = null;
  const i = un(e).position === "fixed";
  let r = i ? Co(e) : e;
  for (; en(r) && !ol(r); ) {
    const a = un(r), s = Ys(r), c = l ? l.position : i ? "fixed" : "";
    if (!s && (c === "fixed" || c === "absolute" && a.position === "static") ? o = o.filter((d) => d !== r) : l = a, Lr(r)) {
      const d = ll(r, [], !1);
      o = o.filter((h) => !d.includes(h));
      break;
    }
    r = Co(r);
  }
  return t.set(e, o), o;
}
function L0(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: l
  } = e;
  const r = [...n === "clippingAncestors" ? Lr(t) ? [] : V0(t, this._c) : [].concat(n), o], a = pc(t, r[0], l);
  let s = a.top, c = a.right, u = a.bottom, d = a.left;
  for (let h = 1; h < r.length; h++) {
    const p = pc(t, r[h], l);
    s = Jn(p.top, s), c = _o(p.right, c), u = _o(p.bottom, u), d = Jn(p.left, d);
  }
  return {
    width: c - d,
    height: u - s,
    x: d,
    y: s
  };
}
function N0(e) {
  const {
    width: t,
    height: n
  } = mp(e);
  return {
    width: t,
    height: n
  };
}
function B0(e, t, n, o) {
  const l = oo(t), i = _n(t), r = n === "fixed", a = Hl(e, !0, r, t);
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  }, c = 0, u = 0;
  if ((l || !r) && ((hl(t) !== "body" || Vr(i)) && (s = Js(t)), l)) {
    const p = Hl(t, !0, r, t);
    c = p.x + t.clientLeft, u = p.y + t.clientTop;
  }
  l || (c = Nr(i));
  const d = !l && !r ? yp(i, s) : Zn(0), h = en(t) ? 1 : ar(o);
  return {
    x: (a.left + s.scrollLeft - c - d.x) / h,
    y: (a.top + s.scrollTop - u - d.y) / h,
    width: a.width / h,
    height: a.height / h
  };
}
function da(e) {
  return un(e).position === "static";
}
function vc(e, t) {
  if (!oo(e) || un(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return _n(e) === n && (n = n.ownerDocument.body), n;
}
function bp(e, t) {
  const n = Lt(e);
  if (Lr(e))
    return n;
  if (!oo(e)) {
    let l = Co(e);
    for (; l && !ol(l); ) {
      if (en(l) && !da(l))
        return l;
      l = Co(l);
    }
    return n;
  }
  let o = vc(e, t);
  for (; o && E0(o) && da(o); )
    o = vc(o, t);
  return o && ol(o) && da(o) && !Ys(o) ? n : o || T0(e) || n;
}
const j0 = async function(e) {
  const t = this.getOffsetParent || bp, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: B0(e.reference, await t(e.floating), e.strategy, e.floating),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function U0(e) {
  return un(e).direction === "rtl";
}
const H0 = {
  convertOffsetParentRelativeRectToViewportRelativeRect: R0,
  getDocumentElement: _n,
  getClippingRect: L0,
  getOffsetParent: bp,
  getElementRects: j0,
  getClientRects: $0,
  getDimensions: N0,
  getScale: Ul,
  isElement: en,
  isRTL: U0
};
function _p(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function K0(e, t, n) {
  let o = null, l;
  const i = _n(e);
  function r() {
    var u;
    clearTimeout(l), (u = o) == null || u.disconnect(), o = null;
  }
  function a(u, d) {
    u === void 0 && (u = !1), d === void 0 && (d = 1), r();
    const h = e.getBoundingClientRect(), {
      left: p,
      top: v,
      width: y,
      height: w
    } = h;
    if (u || t(), !y || !w)
      return;
    const _ = mi(v), b = mi(i.clientWidth - (p + y)), f = mi(i.clientHeight - (v + w)), g = mi(p), O = {
      rootMargin: -_ + "px " + -b + "px " + -f + "px " + -g + "px",
      threshold: Ks(0, d, 1) || 1
    };
    let R = !0;
    function V(x) {
      const E = x[0].intersectionRatio;
      if (!_p(h, e.getBoundingClientRect()))
        return a();
      if (E !== d) {
        if (!R)
          return a();
        E ? a(!1, E) : l = setTimeout(() => {
          a(!1, 1e-7);
        }, 1e3);
      }
      R = !1;
    }
    try {
      o = new IntersectionObserver(V, {
        ...O,
        // Handle <iframe>s
        root: i.ownerDocument
      });
    } catch {
      o = new IntersectionObserver(V, O);
    }
    o.observe(e);
  }
  const s = Lt(e), c = () => a(n);
  return s.addEventListener("resize", c), a(!0), () => {
    s.removeEventListener("resize", c), r();
  };
}
function z0(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: l = !0,
    ancestorResize: i = !0,
    elementResize: r = typeof ResizeObserver == "function",
    layoutShift: a = typeof IntersectionObserver == "function",
    animationFrame: s = !1
  } = o, c = Zs(e), u = l || i ? [...c ? ll(c) : [], ...t ? ll(t) : []] : [];
  u.forEach((S) => {
    l && S.addEventListener("scroll", n), i && S.addEventListener("resize", n);
  });
  const d = c && a ? K0(c, n, i) : null;
  let h = -1, p = null, v = -1, y = -1, w = !1;
  r && (p = new ResizeObserver((S) => {
    let O = !1, R = !1;
    S.forEach((V) => {
      let {
        target: x,
        contentRect: E
      } = V;
      if (x !== t) {
        O = !0, R = !0;
        return;
      }
      w && (w = !1, O = !0);
      const {
        width: A,
        height: $
      } = E;
      (A !== v || $ !== y) && (O = !0), v = A, y = $;
    }), O && (p && t && (p.unobserve(t), cancelAnimationFrame(h), h = requestAnimationFrame(() => {
      var V;
      (V = p) == null || V.observe(t);
    }), w = R), n());
  }), c && !s && p.observe(c), t && p.observe(t));
  let _, b = null, f = !1;
  s && g();
  function g() {
    const S = Hl(e);
    b && !_p(b, S) && n(), b = S, f || (_ = requestAnimationFrame(g));
  }
  return n(), () => {
    var S;
    u.forEach((O) => {
      l && O.removeEventListener("scroll", n), i && O.removeEventListener("resize", n);
    }), d == null || d(), (S = p) == null || S.disconnect(), p = null, s && (f = !0, cancelAnimationFrame(_));
  };
}
const W0 = C0, G0 = x0, hc = g0, Y0 = S0, X0 = _0, J0 = m0, Z0 = k0, Q0 = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), l = n ?? {}, i = {
    ...H0,
    ...l.platform,
    _c: o
  };
  return h0(e, t, {
    ...l,
    platform: i
  });
};
function e_(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function Ja(e) {
  if (e_(e)) {
    const t = e.$el;
    return Gs(t) && hl(t) === "#comment" ? null : t;
  }
  return e;
}
function t_(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = Ja(tt(e.element));
      return n == null ? {} : J0({
        element: n,
        padding: e.padding
      }).fn(t);
    }
  };
}
function wp(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function mc(e, t) {
  const n = wp(e);
  return Math.round(t * n) / n;
}
function n_(e, t, n) {
  n === void 0 && (n = {});
  const o = n.whileElementsMounted, l = I(() => {
    var R;
    return (R = tt(n.open)) != null ? R : !0;
  }), i = I(() => tt(n.middleware)), r = I(() => {
    var R;
    return (R = tt(n.placement)) != null ? R : "bottom";
  }), a = I(() => {
    var R;
    return (R = tt(n.strategy)) != null ? R : "absolute";
  }), s = I(() => {
    var R;
    return (R = tt(n.transform)) != null ? R : !0;
  }), c = I(() => Ja(e.value)), u = I(() => Ja(t.value)), d = q(0), h = q(0), p = q(a.value), v = q(r.value), y = st({}), w = q(!1), _ = I(() => {
    const R = {
      position: p.value,
      left: "0",
      top: "0"
    };
    if (!u.value)
      return R;
    const V = mc(u.value, d.value), x = mc(u.value, h.value);
    return s.value ? {
      ...R,
      transform: "translate(" + V + "px, " + x + "px)",
      ...wp(u.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: p.value,
      left: V + "px",
      top: x + "px"
    };
  });
  let b;
  function f() {
    if (c.value == null || u.value == null)
      return;
    const R = l.value;
    Q0(c.value, u.value, {
      middleware: i.value,
      placement: r.value,
      strategy: a.value
    }).then((V) => {
      d.value = V.x, h.value = V.y, p.value = V.strategy, v.value = V.placement, y.value = V.middlewareData, w.value = R !== !1;
    });
  }
  function g() {
    typeof b == "function" && (b(), b = void 0);
  }
  function S() {
    if (g(), o === void 0) {
      f();
      return;
    }
    if (c.value != null && u.value != null) {
      b = o(c.value, u.value, f);
      return;
    }
  }
  function O() {
    l.value || (w.value = !1);
  }
  return pe([i, r, a, l], f, {
    flush: "sync"
  }), pe([c, u], S, {
    flush: "sync"
  }), pe(l, O, {
    flush: "sync"
  }), ko() && So(g), {
    x: xn(d),
    y: xn(h),
    strategy: xn(p),
    placement: xn(v),
    middlewareData: xn(y),
    isPositioned: xn(w),
    floatingStyles: _,
    update: f
  };
}
const o_ = ["dir"], l_ = {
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
var i_ = /* @__PURE__ */ he({
  inheritAttrs: !1,
  __name: "PopperContent",
  props: /* @__PURE__ */ kd({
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
    ...l_
  }),
  emits: ["placed"],
  setup(e, { emit: t }) {
    const n = e, o = t, l = fp(n.scope), { forwardRef: i, currentElement: r } = Pe(), a = Rr(I(() => n.dir)), s = q(), c = q(), { width: u, height: d } = uy(c), h = I(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), p = I(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), v = I(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), y = I(() => ({
      padding: p.value,
      boundary: v.value.filter(l0),
      altBoundary: v.value.length > 0
    })), w = I(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip,
      fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
    })), _ = I(() => [
      W0({
        mainAxis: n.sideOffset + d.value,
        alignmentAxis: n.alignOffset
      }),
      n.prioritizePosition && n.avoidCollisions && hc({
        ...y.value,
        ...w.value
      }),
      n.avoidCollisions && G0({
        mainAxis: !0,
        crossAxis: !!n.prioritizePosition,
        limiter: n.sticky === "partial" ? Z0() : void 0,
        ...y.value
      }),
      !n.prioritizePosition && n.avoidCollisions && hc({
        ...y.value,
        ...w.value
      }),
      Y0({
        ...y.value,
        apply: ({ elements: N, rects: Z, availableWidth: W, availableHeight: $e }) => {
          const { width: De, height: Ae } = Z.reference, He = N.floating.style;
          He.setProperty("--reka-popper-available-width", `${W}px`), He.setProperty("--reka-popper-available-height", `${$e}px`), He.setProperty("--reka-popper-anchor-width", `${De}px`), He.setProperty("--reka-popper-anchor-height", `${Ae}px`);
        }
      }),
      c.value && t_({
        element: c.value,
        padding: n.arrowPadding
      }),
      i0({
        arrowWidth: u.value,
        arrowHeight: d.value,
        dir: a.value
      }),
      n.hideWhenDetached && X0({
        strategy: "referenceHidden",
        ...y.value
      })
    ]), b = q(!1);
    kr(() => b.value = !0), xr(() => b.value = !1);
    const f = I(() => n.present && !b.value ? n.reference ?? l.anchor.value : void 0), { floatingStyles: g, placement: S, isPositioned: O, middlewareData: R } = n_(f, s, {
      strategy: n.positionStrategy,
      placement: h,
      whileElementsMounted: (...N) => z0(...N, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: _
    }), V = I(() => Ga(S.value)[0]), x = I(() => Ga(S.value)[1]);
    Or(() => {
      O.value && o("placed");
    });
    const E = I(() => {
      var Z;
      const N = ((Z = R.value.arrow) == null ? void 0 : Z.centerOffset) !== 0;
      return n.hideShiftedArrow && N;
    });
    jt(() => {
      r.value && s.value && (s.value.style.zIndex = window.getComputedStyle(r.value).zIndex);
    });
    const A = I(() => g.value.position), $ = I(() => g.value.left), U = I(() => g.value.top), J = I(() => O.value ? g.value.transform : "translate(0, -200%)"), X = I(() => g.value.willChange), H = I(() => {
      var N, Z;
      return [(N = R.value.transformOrigin) == null ? void 0 : N.x, (Z = R.value.transformOrigin) == null ? void 0 : Z.y].join(" ");
    }), j = I(() => {
      var N;
      return !!((N = R.value.hide) != null && N.referenceHidden);
    }), M = I(() => {
      var N;
      return ((N = R.value.arrow) == null ? void 0 : N.x) ?? 0;
    }), ne = I(() => {
      var N;
      return ((N = R.value.arrow) == null ? void 0 : N.y) ?? 0;
    });
    return o0({
      placedSide: V,
      onArrowChange: (N) => c.value = N,
      arrowX: M,
      arrowY: ne,
      shouldHideArrow: E
    }), (N, Z) => (C(), F("div", {
      ref_key: "floatingRef",
      ref: s,
      "data-reka-popper-content-wrapper": "",
      dir: m(a),
      style: Xt({
        position: A.value,
        left: $.value,
        top: U.value,
        transform: J.value,
        ...X.value && { willChange: X.value },
        minWidth: "max-content",
        "--reka-popper-transform-origin": H.value,
        ...j.value && {
          visibility: "hidden",
          pointerEvents: "none"
        }
      })
    }, [n.memoDependencies ? Pr([
      n.asChild,
      n.as,
      V.value,
      x.value,
      m(a),
      m(O),
      ...Object.values(N.$attrs),
      ...n.memoDependencies
    ], () => (C(), K(m(Te), ke({
      key: 0,
      ref: m(i)
    }, N.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": V.value,
      "data-align": x.value,
      dir: m(a),
      style: { animation: m(O) ? void 0 : "none" }
    }), {
      default: T(() => [ae(N.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ])), Z, 0) : (C(), K(m(Te), ke({
      key: 1,
      ref: m(i)
    }, N.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": V.value,
      "data-align": x.value,
      dir: m(a),
      style: { animation: m(O) ? void 0 : "none" }
    }), {
      default: T(() => [ae(N.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ]))], 12, o_));
  }
}), r_ = i_, a_ = /* @__PURE__ */ he({
  inheritAttrs: !1,
  __name: "PopperRoot",
  props: { scope: {
    type: String,
    required: !1
  } },
  setup(e) {
    const t = e, n = q();
    return e0({
      anchor: n,
      onAnchorChange: (o) => n.value = o
    }, t.scope), (o, l) => ae(o.$slots, "default");
  }
}), s_ = a_;
function u_(e) {
  const t = q("inline"), n = q(!1), o = q(), l = I(() => t.value === "popper" && !n.value);
  let i;
  up({
    suppressHighlightScroll: l,
    onHighlightScrollRequest(c) {
      i = c;
    }
  });
  function r(c, u) {
    (o.value !== c || t.value !== u) && (n.value = !1, i = void 0), o.value = c, t.value = u;
  }
  function a(c) {
    if (o.value !== c || t.value !== "popper" || n.value) return;
    n.value = !0;
    const u = i;
    i = void 0, e.value && (u == null || u());
  }
  function s(c) {
    o.value === c && (o.value = void 0, t.value = "inline", n.value = !1, i = void 0);
  }
  return {
    onContentPositionChange: r,
    onContentPlaced: a,
    onContentUnmount: s
  };
}
const [Po, c_] = /* @__PURE__ */ lt("ComboboxRoot");
var d_ = /* @__PURE__ */ he({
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
    var De, Ae, He;
    const o = e, l = n, { primitiveElement: i, currentElement: r } = no(), { multiple: a, disabled: s, ignoreFilter: c, resetSearchTermOnSelect: u, openOnFocus: d, openOnClick: h, dir: p, resetModelValueOnClear: v, highlightOnHover: y, loop: w, unmountOnHide: _ } = tn(o), b = Rr(p), f = /* @__PURE__ */ gn(o, "modelValue", l, {
      defaultValue: o.defaultValue ?? (a.value ? [] : void 0),
      passive: o.modelValue === void 0,
      deep: !0
    }), g = /* @__PURE__ */ gn(o, "open", l, {
      defaultValue: o.defaultOpen,
      passive: o.open === void 0
    }), S = Ns({
      open: () => g.value,
      modelValue: () => f.value
    });
    let O = !1;
    async function R(Ce) {
      var be, Ie;
      O = Ce, g.value = Ce, ne.value = "", Ce ? (await Ke(), O = !1, (be = i.value) == null || be.highlightSelected(), x.value = !0, $.value && ((Ie = A.value) == null || Ie.focus())) : (x.value = !1, setTimeout(() => {
        !Ce && o.resetSearchTermOnBlur && V.trigger();
      }, 1));
    }
    const V = /* @__PURE__ */ Oi(), x = q(!1), E = q(!1), A = q(), $ = q(!0), U = q(), J = I(() => {
      var Ce;
      return ((Ce = i.value) == null ? void 0 : Ce.highlightedElement) ?? void 0;
    }), X = u_(g);
    pe([g, J], ([Ce], [be]) => {
      const Ie = i.value;
      Ie && (Ce ? !be && !O && !J.value && Ie.getItems().length && Ie.highlightSelected() : J.value && (Ie.highlightedElement = null));
    });
    const H = q(/* @__PURE__ */ new Map()), j = q(/* @__PURE__ */ new Map()), { contains: M } = Hg({ sensitivity: "base" }), ne = q(""), N = I((Ce) => {
      if (!ne.value || o.ignoreFilter || E.value) return {
        count: H.value.size,
        items: (Ce == null ? void 0 : Ce.items) ?? /* @__PURE__ */ new Map(),
        groups: (Ce == null ? void 0 : Ce.groups) ?? new Set(j.value.keys())
      };
      let be = 0;
      const Ie = /* @__PURE__ */ new Map(), ot = /* @__PURE__ */ new Set();
      for (const [ze, je] of H.value) {
        const k = M(je, ne.value);
        Ie.set(ze, k ? 1 : 0), k && be++;
      }
      for (const [ze, je] of j.value) for (const k of je) if (Ie.get(k) > 0) {
        ot.add(ze);
        break;
      }
      return {
        count: be,
        items: Ie,
        groups: ot
      };
    });
    function Z() {
      const Ce = o.clearValue ? o.clearValue() : null;
      return a.value ? Array.isArray(Ce) ? Ce : [] : Ce;
    }
    const W = Xe();
    Ne(() => {
      var Ce, be, Ie;
      W != null && W.exposed && (W.exposed.highlightItem = (Ce = i.value) == null ? void 0 : Ce.highlightItem, W.exposed.highlightFirstItem = (be = i.value) == null ? void 0 : be.highlightFirstItem, W.exposed.highlightSelected = (Ie = i.value) == null ? void 0 : Ie.highlightSelected);
    }), t({
      filtered: N,
      highlightedElement: J,
      highlightItem: (De = i.value) == null ? void 0 : De.highlightItem,
      highlightFirstItem: (Ae = i.value) == null ? void 0 : Ae.highlightFirstItem,
      highlightSelected: (He = i.value) == null ? void 0 : He.highlightSelected
    });
    const $e = c_(er({
      modelValue: f,
      multiple: a,
      disabled: s,
      open: g,
      onOpenChange: R,
      ...X,
      contentId: "",
      isUserInputted: x,
      isVirtual: E,
      inputElement: A,
      highlightedElement: J,
      onInputElementChange: (Ce) => A.value = Ce,
      focusInputOnOpen: $,
      triggerElement: U,
      onTriggerElementChange: (Ce) => U.value = Ce,
      parentElement: r,
      resetSearchTermOnSelect: u,
      onResetSearchTerm: V.on,
      allItems: H,
      allGroups: j,
      filterSearch: ne,
      filterState: N,
      ignoreFilter: c,
      openOnFocus: d,
      openOnClick: h,
      resetModelValueOnClear: v,
      getClearValue: Z,
      unmountOnHide: _
    }, ["contentId"]));
    return Ao("combobox", $e, o, r), (Ce, be) => (C(), K(m(s_), { scope: "combobox" }, {
      default: T(() => [B(m(Lb), ke({
        ref_key: "primitiveElement",
        ref: i
      }, Ce.$attrs, {
        modelValue: m(f),
        "onUpdate:modelValue": be[0] || (be[0] = (Ie) => at(f) ? f.value = Ie : null),
        style: { pointerEvents: m(g) ? "auto" : void 0 },
        as: e.as,
        "as-child": e.asChild,
        dir: m(b),
        multiple: m(a),
        max: o.max,
        name: e.name,
        required: e.required,
        disabled: m(s),
        "highlight-on-hover": m(y),
        loop: m(w),
        by: o.by,
        onInvalid: be[1] || (be[1] = (Ie) => l("invalid", Ie)),
        onHighlight: be[2] || (be[2] = (Ie) => l("highlight", Ie))
      }), {
        default: T(() => [ae(Ce.$slots, "default", yn(bn(m(S)())))]),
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
}), f_ = d_, p_ = /* @__PURE__ */ he({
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
    const { forwardRef: t } = Pe();
    return (n, o) => (C(), K(m(n0), {
      scope: "combobox",
      "as-child": "",
      reference: e.reference
    }, {
      default: T(() => [B(m(Te), ke({
        ref: m(t),
        "as-child": e.asChild,
        as: e.as
      }, n.$attrs), {
        default: T(() => [ae(n.$slots, "default")]),
        _: 3
      }, 16, ["as-child", "as"])]),
      _: 3
    }, 8, ["reference"]));
  }
}), v_ = p_;
const [Xk, h_] = /* @__PURE__ */ lt("ComboboxContent");
var m_ = /* @__PURE__ */ he({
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
    const n = e, o = t, { position: l } = tn(n), i = Po(), r = Symbol("ComboboxContent");
    pe(l, (b) => i.onContentPositionChange(r, b), { immediate: !0 });
    const a = I(() => i.ignoreFilter.value ? i.allItems.value.size === 0 : i.filterState.value.count === 0), { forwardRef: s, currentElement: c } = Pe();
    Ls(i, c), Kf(i, c);
    const u = Ms(n.present && n.bodyLock);
    pe([() => n.present, () => n.bodyLock], ([b, f]) => u.value = b && f), Kg();
    const d = I(() => {
      if (n.position === "popper") {
        const { present: b, layerPresent: f, ...g } = n;
        return g;
      } else return {};
    }), h = qf(d), p = {
      boxSizing: "border-box",
      "--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
      "--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
      "--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
      "--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
      "--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
    };
    h_({ position: l });
    const v = q(!1);
    Ne(() => {
      var b;
      i.inputElement.value && (v.value = ((b = c.value) == null ? void 0 : b.contains(i.inputElement.value)) ?? !1, n.present && v.value && i.focusInputOnOpen.value && i.inputElement.value.focus());
    }), pe(() => n.present, async (b, f) => {
      var S, O;
      if (b) {
        !f && v.value && (await Ke(), n.present && i.focusInputOnOpen.value && ((S = i.inputElement.value) == null || S.focus()));
        return;
      }
      if (!f) return;
      const g = et();
      !g || !((O = c.value) != null && O.contains(g)) || (await Ke(), Rt(i.triggerElement.value));
    }), _t(() => {
      i.onContentUnmount(r);
      const b = et();
      v.value && (!b || b === document.body) && Rt(i.triggerElement.value);
    });
    function y(b) {
      var S, O;
      if ((S = i.parentElement.value) != null && S.contains(b)) return !0;
      const f = b instanceof Element ? b.closest("label") : null, g = f == null ? void 0 : f.control;
      return !!g && !!((O = i.parentElement.value) != null && O.contains(g));
    }
    const w = [], _ = { placed: () => i.onContentPlaced(r) };
    return (b, f) => (C(), K(m(Bb), { "as-child": "" }, {
      default: T(() => [B(m(Qf), {
        "as-child": "",
        present: n.present,
        onMountAutoFocus: f[5] || (f[5] = We(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: f[6] || (f[6] = We(() => {
        }, ["prevent"]))
      }, {
        default: T(() => [B(m(Zf), {
          "as-child": "",
          present: n.layerPresent ?? n.present,
          "disable-outside-pointer-events": e.disableOutsidePointerEvents,
          onDismiss: f[0] || (f[0] = (g) => m(i).onOpenChange(!1)),
          onFocusOutside: f[1] || (f[1] = (g) => {
            y(g.target) && g.preventDefault(), o("focusOutside", g);
          }),
          onInteractOutside: f[2] || (f[2] = (g) => o("interactOutside", g)),
          onEscapeKeyDown: f[3] || (f[3] = (g) => o("escapeKeyDown", g)),
          onPointerDownOutside: f[4] || (f[4] = (g) => {
            y(g.target) && g.preventDefault(), o("pointerDownOutside", g);
          })
        }, {
          default: T(() => [(C(), K(Xl(m(l) === "popper" ? m(r_) : m(Te)), ke({
            ...b.$attrs,
            ...m(h)
          }, {
            id: m(i).contentId,
            ref: m(s),
            scope: m(l) === "popper" ? "combobox" : void 0,
            "memo-dependencies": m(l) === "popper" ? w : void 0,
            "data-state": m(i).open.value ? "open" : "closed",
            "data-empty": a.value ? "" : void 0,
            style: {
              display: n.hideWhenEmpty && a.value ? "none" : "flex",
              flexDirection: "column",
              outline: "none",
              ...m(l) === "popper" ? p : {}
            }
          }, wd(m(l) === "popper" ? _ : {})), {
            default: T(() => [ae(b.$slots, "default")]),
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
}), g_ = m_, y_ = /* @__PURE__ */ he({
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
    const n = e, l = Qg(n, t), { forwardRef: i } = Pe(), r = Po();
    Vs(r, Jl(), void 0, "content"), r.contentId || (r.contentId = sn(void 0, "reka-combobox-content"));
    const a = I(() => r.open.value || !!n.forceMount);
    return (s, c) => (C(), K(m(To), {
      present: e.forceMount || m(r).open.value,
      "force-mount": e.forceMount || !m(r).unmountOnHide.value
    }, {
      default: T(({ present: u }) => [Ot(B(g_, ke({
        ...m(l),
        ...s.$attrs
      }, {
        ref: m(i),
        present: m(r).unmountOnHide.value || u,
        "layer-present": (m(r).unmountOnHide.value || u) && a.value
      }), {
        default: T(() => [ae(s.$slots, "default")]),
        _: 3
      }, 16, ["present", "layer-present"]), [[qt, m(r).unmountOnHide.value || u]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), b_ = y_;
const [Cp, __] = /* @__PURE__ */ lt("ComboboxGroup");
var w_ = /* @__PURE__ */ he({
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
    const t = e, n = sn(void 0, "reka-combobox-group"), o = Po(), l = I(() => o.ignoreFilter.value ? !0 : o.filterSearch.value ? o.filterState.value.groups.has(n) : !0), i = __({
      id: n,
      labelId: ""
    });
    return Ne(() => {
      o.allGroups.value.has(n) || o.allGroups.value.set(n, /* @__PURE__ */ new Set());
    }), _t(() => {
      o.allGroups.value.delete(n);
    }), (r, a) => (C(), K(m(zb), ke({
      id: m(n),
      "aria-labelledby": m(i).labelId
    }, t, { hidden: l.value ? void 0 : !0 }), {
      default: T(() => [ae(r.$slots, "default")]),
      _: 3
    }, 16, [
      "id",
      "aria-labelledby",
      "hidden"
    ]));
  }
}), C_ = w_, x_ = /* @__PURE__ */ he({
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
    const n = e, o = t, l = Po(), i = zf(l), r = Dr(), { primitiveElement: a, currentElement: s } = no(), c = /* @__PURE__ */ gn(n, "modelValue", o, { passive: n.modelValue === void 0 });
    pe(() => n.focusOnOpen, (x) => l.focusInputOnOpen.value = x, { immediate: !0 }), Ne(() => {
      s.value && l.onInputElementChange(s.value);
    });
    let u;
    const { isComposing: d, shouldDeferInput: h, handleCompositionStart: p, handleCompositionUpdate: v, handleCompositionEnd: y } = Mf((x) => {
      const E = x.target;
      E && (x.data !== "" || E.value !== u) && _(E.value);
    });
    function w(x) {
      d.value || (x.preventDefault(), l.open.value || l.onOpenChange(!0));
    }
    function _(x) {
      u = void 0, l.open.value ? l.filterSearch.value = x : (l.onOpenChange(!0), Ke(() => {
        x && (l.filterSearch.value = x, r.highlightFirstItem());
      }));
    }
    function b(x) {
      h.value || _(x.target.value);
    }
    function f() {
      l.openOnFocus.value && !l.open.value && l.onOpenChange(!0);
    }
    function g(x) {
      var U, J;
      if (!l.open.value) return;
      const E = x.relatedTarget;
      if (!E) return;
      const A = (U = l.parentElement.value) == null ? void 0 : U.contains(E), $ = (J = document.getElementById(l.contentId)) == null ? void 0 : J.contains(E);
      !A && !$ && requestAnimationFrame(() => {
        var j, M;
        if (!l.open.value) return;
        const X = document.activeElement;
        !((j = l.parentElement.value) != null && j.contains(X)) && !((M = document.getElementById(l.contentId)) != null && M.contains(X)) && l.onOpenChange(!1);
      });
    }
    function S() {
      l.openOnClick.value && !l.open.value && l.onOpenChange(!0);
    }
    function O() {
      const x = l.modelValue.value;
      return n.displayValue ? n.displayValue(x) : !l.multiple.value && x != null && typeof x != "object" ? x.toString() : "";
    }
    const R = I(() => {
      if (l.resetSearchTermOnSelect.value && !l.isUserInputted.value) return O();
    });
    function V(x = O()) {
      u = x, c.value = x, Ke(() => {
        c.value = c.value;
      });
    }
    return l.onResetSearchTerm(() => {
      V();
    }), pe(l.modelValue, () => {
      !d.value && R.value !== void 0 && V(R.value);
    }, {
      immediate: !0,
      deep: !0
    }), pe([R, d], ([x, E]) => {
      E || x === void 0 || u === void 0 || x !== u && c.value === u && V(x);
    }), pe(l.filterState, (x, E) => {
      !l.isVirtual.value && E.count === 0 && r.highlightFirstItem();
    }), (x, E) => {
      var A;
      return C(), K(m(Ub), {
        ref_key: "primitiveElement",
        ref: a,
        modelValue: m(c),
        "onUpdate:modelValue": E[0] || (E[0] = ($) => at(c) ? c.value = $ : null),
        as: e.as,
        "as-child": e.asChild,
        "auto-focus": e.autoFocus,
        disabled: e.disabled,
        "aria-expanded": m(l).open.value,
        "aria-controls": m(l).open.value ? m(i) : void 0,
        "aria-activedescendant": m(l).open.value ? (A = m(r).highlightedElement.value) == null ? void 0 : A.id : void 0,
        "aria-autocomplete": "list",
        role: "combobox",
        autocomplete: "off",
        onClick: S,
        onInput: b,
        onKeydown: ut(w, ["down", "up"]),
        onFocus: f,
        onBlur: g,
        onCompositionstart: m(p),
        onCompositionupdate: m(v),
        onCompositionend: m(y)
      }, {
        default: T(() => [ae(x.$slots, "default")]),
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
}), k_ = x_, S_ = /* @__PURE__ */ he({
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
    const n = e, o = t, l = sn(void 0, "reka-combobox-item"), i = Po(), r = Cp(null), { primitiveElement: a, currentElement: s } = no();
    if (n.value === "") throw new Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
    const c = I(() => {
      if (i.isVirtual.value || i.ignoreFilter.value || !i.filterSearch.value) return !0;
      {
        const u = i.filterState.value.items.get(l);
        return u === void 0 ? !0 : u > 0;
      }
    });
    return Ne(() => {
      var d, h, p;
      i.allItems.value.set(l, n.textValue || ((d = s.value) == null ? void 0 : d.textContent) || ((h = s.value) == null ? void 0 : h.innerText));
      const u = r == null ? void 0 : r.id;
      u && (i.allGroups.value.has(u) ? (p = i.allGroups.value.get(u)) == null || p.add(l) : i.allGroups.value.set(u, /* @__PURE__ */ new Set([l])));
    }), _t(() => {
      var u;
      i.allItems.value.delete(l), r != null && r.id && ((u = i.allGroups.value.get(r.id)) == null || u.delete(l));
    }), (u, d) => c.value ? Pr([
      c.value,
      m(i).disabled.value,
      e.disabled,
      n.value,
      n.as,
      n.asChild,
      ...Object.values(u.$attrs)
    ], () => (C(), K(m(Jb), ke({ key: 0 }, n, {
      id: m(l),
      ref_key: "primitiveElement",
      ref: a,
      disabled: m(i).disabled.value || e.disabled,
      onSelect: d[0] || (d[0] = (h) => {
        var p;
        o("select", h), !h.defaultPrevented && (!m(i).multiple.value && !e.disabled && !m(i).disabled.value ? (h.preventDefault(), m(i).onOpenChange(!1), m(i).modelValue.value = n.value) : m(i).multiple.value && ((p = m(i).inputElement.value) == null || p.focus()));
      })
    }), {
      default: T((h) => [ae(u.$slots, "default", yn(bn(h)), () => [ye(G(e.value), 1)])]),
      _: 3
    }, 16, ["id", "disabled"])), d, 1) : ee("v-if", !0);
  }
}), E_ = S_, O_ = /* @__PURE__ */ he({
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
    return (n, o) => (C(), K(m(Qb), yn(bn(t)), {
      default: T(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), A_ = O_, T_ = /* @__PURE__ */ he({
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
    Pe();
    const n = Cp({
      id: "",
      labelId: ""
    });
    return n.labelId || (n.labelId = sn(void 0, "reka-combobox-group-label")), jf(n, "labelId"), (o, l) => (C(), K(m(Te), ke(t, { id: m(n).labelId }), {
      default: T(() => [ae(o.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), P_ = T_, I_ = /* @__PURE__ */ he({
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
    return (n, o) => (C(), K(m(op), yn(bn(t)), {
      default: T(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), R_ = I_, $_ = /* @__PURE__ */ he({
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
    const t = e, n = Ln(), { forwardRef: o, currentElement: l } = Pe(), i = Po(), r = zf(i), a = I(() => t.disabled || i.disabled.value || !1);
    Ne(() => {
      l.value && i.onTriggerElementChange(l.value);
    });
    function s(c) {
      !i.open.value || i.focusInputOnOpen.value || !i.inputElement.value || (c.preventDefault(), i.inputElement.value.focus());
    }
    return (c, u) => (C(), K(m(Te), ke(t, {
      ref: m(o),
      type: e.as === "button" ? "button" : void 0,
      tabindex: "-1",
      "aria-label": m(n)("comboboxTrigger"),
      "aria-haspopup": "listbox",
      "aria-expanded": m(i).open.value,
      "aria-controls": m(i).open.value ? m(r) : void 0,
      "data-state": m(i).open.value ? "open" : "closed",
      disabled: m(Vn)(a.value, t.as, t.asChild),
      "data-disabled": a.value ? "" : void 0,
      "aria-disabled": a.value ?? void 0,
      onClick: u[0] || (u[0] = (d) => m(i).onOpenChange(!m(i).open.value)),
      onKeydown: ut(s, ["down", "up"])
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
}), F_ = $_;
function M_(e) {
  const t = fl({ nonce: q() });
  return I(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
var D_ = /* @__PURE__ */ he({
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
    const t = e, { forwardRef: n } = Pe(), { nonce: o } = tn(t), l = M_(o), i = Po();
    return (r, a) => (C(), F(fe, null, [B(m(Te), ke({
      ...r.$attrs,
      ...t
    }, {
      ref: m(n),
      "data-reka-combobox-viewport": "",
      role: "presentation",
      style: {
        position: "relative",
        flex: m(i).isVirtual.value ? void 0 : 1,
        overflow: "auto"
      }
    }), {
      default: T(() => [ae(r.$slots, "default")]),
      _: 3
    }, 16, ["style"]), B(m(Te), {
      as: "style",
      nonce: m(l)
    }, {
      default: T(() => [...a[0] || (a[0] = [ye(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), q_ = D_;
const [V_, Jk] = /* @__PURE__ */ lt("CheckboxGroupRoot"), [L_, Zk] = /* @__PURE__ */ lt("FieldRoot");
var N_ = /* @__PURE__ */ he({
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
    return Pe(), (n, o) => (C(), K(m(Te), ke(t, { onMousedown: o[0] || (o[0] = (l) => {
      !l.defaultPrevented && l.detail > 1 && l.preventDefault();
    }) }), {
      default: T(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), B_ = N_;
function Qs(e) {
  return e === "indeterminate";
}
function xp(e) {
  return Qs(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function kp(e, t) {
  let n = 0;
  for (const o of e) An(t, o) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function j_(e, t, n, o) {
  const l = e.filter((r) => !n(r)), i = t.filter((r) => !An(l, r));
  if (kp(e, t) !== !0) {
    const r = [...t];
    for (const a of l) {
      if (!vo(o) && r.length >= o) break;
      An(r, a) || r.push(a);
    }
    if (r.length !== t.length) return r;
  }
  return i;
}
function Sp(e, t, n) {
  const o = e.modelValue !== void 0;
  let l = !1;
  const i = /* @__PURE__ */ gn(e, "modelValue", t, {
    defaultValue: n,
    passive: !o,
    shouldEmit: () => !l
  });
  return o ? i : (pe(i, (r) => {
    l = !1, e.modelValue !== void 0 && Fe(r) !== Fe(e.modelValue) && (l = !0, i.value = e.modelValue);
  }, { flush: "post" }), I({
    get: () => e.modelValue !== void 0 ? e.modelValue : i.value,
    set: (r) => i.value = r
  }));
}
const [U_, H_] = /* @__PURE__ */ lt("CheckboxRoot");
let K_ = 0;
var z_ = /* @__PURE__ */ he({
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
    const n = e, o = t, { forwardRef: l, currentElement: i } = Pe(), r = V_(null), a = I(() => !!(r && n.parent)), s = () => !!(r != null && r.allValues.value && !n.parent), c = st(s() ? sn(void 0, "reka-checkbox") : void 0), u = L_(null), d = Sp(n, o, n.defaultValue ?? n.falseValue), h = I(() => {
      const j = r == null ? void 0 : r.max.value;
      if (vo(j) || a.value) return !1;
      const M = r.modelValue.value ?? [];
      return !An(M, n.value) && M.length >= j;
    }), p = I(() => !!(r != null && r.disabled.value || n.disabled || u != null && u.disabled.value)), v = I(() => p.value || h.value), y = { value: !!u && !r }, w = I(() => n.id ?? (y.value ? u == null ? void 0 : u.fieldId.value : c.value)), _ = I(() => n.name ?? (u == null ? void 0 : u.name.value)), b = I(() => u ? n.required || u.required.value : n.required), f = I(() => hn(d.value, n.trueValue)), g = I(() => vo(r == null ? void 0 : r.modelValue.value) ? d.value === "indeterminate" ? "indeterminate" : f.value : a.value ? kp(r.allValues.value ?? [], r.modelValue.value) : An(r.modelValue.value, n.value));
    function S(j) {
      if (v.value) return;
      const M = typeof j == "boolean" ? j : void 0;
      if (M !== void 0 && g.value === M) return;
      const ne = M ?? g.value !== !0;
      if (vo(r == null ? void 0 : r.modelValue.value))
        d.value === "indeterminate" ? d.value = M === !1 ? n.falseValue : n.trueValue : d.value = f.value ? n.falseValue : n.trueValue;
      else {
        let N = [...r.modelValue.value || []];
        if (a.value) {
          const Z = J().filter((Ae) => Ae.disabled()), W = (Ae) => Z.some((He) => hn(He.value(), Ae)), $e = r.allValues.value ?? [], De = j_($e, N, W, r.max.value);
          if (M === !0 && De.length <= N.length) return;
          N = M === !1 && g.value !== !0 ? N.filter((Ae) => W(Ae) || !An($e, Ae)) : De;
        } else if (An(N, n.value)) {
          const Z = N.findIndex((W) => hn(W, n.value));
          N.splice(Z, 1);
        } else N.push(n.value);
        r.modelValue.value = N;
      }
      y.value && (u == null || u.handleControlInput({ value: ne }));
    }
    y.value && pe(g, (j) => {
      u == null || u.reportControlState({ filled: j === !0 });
    });
    const O = Ds(i), R = Vf(), V = Jl(), x = I(() => {
      var j;
      if (!V["aria-label"])
        return w.value && i.value ? (j = document.querySelector(`[for="${w.value}"]`)) == null ? void 0 : j.innerText : void 0;
    });
    function E() {
      const j = (M, ne) => [M, ne].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": j(V["aria-labelledby"], y.value ? u == null ? void 0 : u.labelId.value : void 0),
        "aria-describedby": j(V["aria-describedby"], u == null ? void 0 : u.describedBy.value),
        "aria-invalid": V["aria-invalid"] ?? ((u == null ? void 0 : u.invalid.value) || void 0)
      };
    }
    function A() {
      u == null || u.handleControlFocus();
    }
    function $() {
      y.value ? u == null || u.handleControlBlur() : u == null || u.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let U;
    Ne(() => {
      y.value && (U = u == null ? void 0 : u.registerControl({
        id: () => w.value,
        element: () => i.value,
        getValue: () => g.value,
        required: () => n.required,
        isFilled: (j) => j === !0
      }));
    }), bt(() => U == null ? void 0 : U());
    function J() {
      const j = r.allValues.value ?? [];
      return [...r.items].filter((M) => An(j, M.value()));
    }
    const X = I(() => a.value && J().map((j) => j.id()).filter(Boolean).join(" ") || void 0);
    if (r) {
      const j = r.items, M = {
        value: () => n.value,
        disabled: () => p.value,
        id: () => w.value
      };
      let ne = c.value;
      Ne(() => {
        s() && j.add(M);
      }), pe(s, (N) => {
        N ? (ne ?? (ne = `reka-checkbox-late-${++K_}`), c.value = ne, j.add(M)) : (c.value = void 0, j.delete(M));
      }), bt(() => j.delete(M));
    }
    const H = H_({
      disabled: p,
      state: g
    });
    return Ao("checkbox", H, n, i, S), (j, M) => {
      var ne, N, Z;
      return C(), F(fe, null, [(C(), K(Xl((ne = m(r)) != null && ne.rovingFocus.value ? m(r).RovingFocusItem : m(Te)), ke({
        ...(N = m(u)) == null ? void 0 : N.dataAttributes.value,
        "aria-controls": X.value,
        ...j.$attrs,
        ...m(R),
        ...E()
      }, {
        id: w.value,
        ref: m(l),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": m(Qs)(g.value) ? "mixed" : g.value,
        "aria-required": b.value,
        "aria-label": j.$attrs["aria-label"] || x.value,
        "data-state": m(xp)(g.value),
        "aria-disabled": v.value ? "true" : void 0,
        "data-disabled": p.value ? "" : void 0,
        disabled: m(Vn)(p.value, n.as, n.asChild),
        focusable: (Z = m(r)) != null && Z.rovingFocus.value ? !p.value : void 0,
        onKeydown: ut(We(() => {
        }, ["prevent"]), ["enter"]),
        onClick: S,
        onFocus: A,
        onBlur: $
      }), {
        default: T(() => [ae(j.$slots, "default", {
          modelValue: m(d),
          state: g.value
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
      ])), !m(r) && _.value && m(O) ? (C(), K(m(Hs), ke({
        key: 0,
        type: "checkbox",
        checked: !!g.value,
        name: _.value,
        value: e.value,
        disabled: p.value,
        required: b.value
      }, m(R)), null, 16, [
        "checked",
        "name",
        "value",
        "disabled",
        "required"
      ])) : ee("v-if", !0)], 64);
    };
  }
}), Ep = z_, W_ = /* @__PURE__ */ he({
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
    const { forwardRef: t } = Pe(), n = U_();
    return (o, l) => (C(), K(m(To), { present: e.forceMount || m(Qs)(m(n).state.value) || m(n).state.value === !0 }, {
      default: T(() => [B(m(Te), ke({
        ref: m(t),
        "data-state": m(xp)(m(n).state.value),
        "data-disabled": m(n).disabled.value ? "" : void 0,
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
}), Op = W_, G_ = /* @__PURE__ */ he({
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
    const t = e, { forwardRef: n, currentElement: o } = Pe(), l = q(!1), i = 'img[alt]:not([alt=""]), [aria-label], [aria-labelledby], [title]', r = "a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]";
    function a() {
      var h;
      const s = o.value;
      if (!s || typeof s.matches != "function") {
        l.value = !1;
        return;
      }
      const c = ((h = s.textContent) == null ? void 0 : h.trim()) ?? "", u = s.matches(r) || !!s.querySelector(r), d = s.matches(i) || !!s.querySelector(i);
      l.value = !u && !d && (c === "" || c === "…" || c === "...");
    }
    return Ne(a), kg(o, a, {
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
    }), (s, c) => (C(), K(m(Te), ke(t, {
      ref: m(n),
      "data-type": "ellipsis",
      "aria-hidden": l.value ? !0 : void 0
    }), {
      default: T(() => [ae(s.$slots, "default", {}, () => [c[0] || (c[0] = ye("…", -1))])]),
      _: 3
    }, 16, ["aria-hidden"]));
  }
}), Y_ = G_;
const [ml, X_] = /* @__PURE__ */ lt("PaginationRoot");
var J_ = /* @__PURE__ */ he({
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
    const n = e, o = t, l = Ln(), i = Jl(), r = I(() => n.as === "nav" && !n.asChild && !i["aria-labelledby"] ? l("paginationLabel") : void 0), { siblingCount: a, disabled: s, showEdges: c } = tn(n);
    Pe();
    let u;
    const d = /* @__PURE__ */ gn(n, "page", o, {
      defaultValue: n.defaultPage,
      passive: n.page === void 0,
      shouldEmit: (v) => v !== u
    }), h = I(() => Math.max(1, Math.ceil(n.total / (n.itemsPerPage || 1)))), p = I({
      get: () => n.clampPage ? oa(d.value, 1, h.value) : d.value,
      set(v) {
        d.value = oa(v, 1, h.value);
      }
    });
    return pe([
      () => n.clampPage,
      d,
      h
    ], ([v, y, w]) => {
      const _ = oa(y, 1, w);
      !v || y === _ || (u = _, o("update:page", _), d.value = _, Ke(() => u = void 0));
    }, { immediate: !0 }), X_({
      page: p,
      onPageChange(v) {
        p.value = v;
      },
      pageCount: h,
      siblingCount: a,
      disabled: s,
      showEdges: c
    }), (v, y) => (C(), K(m(Te), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": r.value
    }, {
      default: T(() => [ae(v.$slots, "default", {
        page: p.value,
        pageCount: h.value
      })]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "aria-label"
    ]));
  }
}), Z_ = J_, Q_ = /* @__PURE__ */ he({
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
    const t = e, n = Ln(), o = ml();
    Pe();
    const l = I(() => o.page.value === 1 || o.disabled.value);
    return (i, r) => (C(), K(m(Te), ke(t, {
      "aria-label": m(n)("paginationFirst"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(Vn)(l.value, t.as, t.asChild),
      onClick: r[0] || (r[0] = (a) => !l.value && m(o).onPageChange(1))
    }), {
      default: T(() => [ae(i.$slots, "default", {}, () => [r[1] || (r[1] = ye("First page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), ew = Q_, tw = /* @__PURE__ */ he({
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
    const t = e, n = Ln(), o = ml();
    Pe();
    const l = I(() => o.page.value === o.pageCount.value || o.disabled.value);
    return (i, r) => (C(), K(m(Te), ke(t, {
      "aria-label": m(n)("paginationLast"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(Vn)(l.value, t.as, t.asChild),
      onClick: r[0] || (r[0] = (a) => !l.value && m(o).onPageChange(m(o).pageCount.value))
    }), {
      default: T(() => [ae(i.$slots, "default", {}, () => [r[1] || (r[1] = ye("Last page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), nw = tw;
function jn(e, t) {
  const n = t - e + 1;
  return Array.from({ length: n }, (o, l) => l + e);
}
function ow(e) {
  return e.map((t) => typeof t == "number" ? {
    type: "page",
    value: t
  } : { type: "ellipsis" });
}
const gi = "ellipsis";
function lw(e, t, n, o) {
  const i = t, r = Math.max(e - n, 1), a = Math.min(e + n, i);
  if (o) {
    const c = Math.min(2 * n + 5, t) - 2, u = r > 3 && Math.abs(i - c - 1 + 1) > 2 && Math.abs(r - 1) > 2, d = a < i - 2 && Math.abs(i - c) > 2 && Math.abs(i - a) > 2;
    if (!u && d)
      return [
        ...jn(1, c),
        gi,
        i
      ];
    if (u && !d) {
      const p = jn(i - c + 1, i);
      return [
        1,
        gi,
        ...p
      ];
    }
    if (u && d) {
      const p = jn(r, a);
      return [
        1,
        gi,
        ...p,
        gi,
        i
      ];
    }
    return jn(1, i);
  } else {
    const s = n * 2 + 1;
    return t < s ? jn(1, i) : e <= n + 1 ? jn(1, s) : t - e <= n ? jn(t - s + 1, i) : jn(r, a);
  }
}
var iw = /* @__PURE__ */ he({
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
    Pe();
    const n = ml(), o = I(() => ow(lw(n.page.value, n.pageCount.value, n.siblingCount.value, n.showEdges.value)));
    return (l, i) => (C(), K(m(Te), yn(bn(t)), {
      default: T(() => [ae(l.$slots, "default", { items: o.value })]),
      _: 3
    }, 16));
  }
}), rw = iw, aw = /* @__PURE__ */ he({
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
    const t = e, n = Ln();
    Pe();
    const o = ml(), l = I(() => o.page.value === t.value), i = I(() => o.disabled.value);
    return (r, a) => (C(), K(m(Te), ke(t, {
      "data-type": "page",
      "aria-label": m(n)("paginationPage", { page: e.value }),
      "aria-current": l.value ? "page" : void 0,
      "data-selected": l.value ? "true" : void 0,
      disabled: m(Vn)(i.value, t.as, t.asChild),
      type: e.as === "button" ? "button" : void 0,
      onClick: a[0] || (a[0] = (s) => !i.value && m(o).onPageChange(e.value))
    }), {
      default: T(() => [ae(r.$slots, "default", {}, () => [ye(G(e.value), 1)])]),
      _: 3
    }, 16, [
      "aria-label",
      "aria-current",
      "data-selected",
      "disabled",
      "type"
    ]));
  }
}), sw = aw, uw = /* @__PURE__ */ he({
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
    const t = e, n = Ln();
    Pe();
    const o = ml(), l = I(() => o.page.value >= o.pageCount.value || o.disabled.value);
    return (i, r) => (C(), K(m(Te), ke(t, {
      "aria-label": m(n)("paginationNext"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(Vn)(l.value, t.as, t.asChild),
      onClick: r[0] || (r[0] = (a) => !l.value && m(o).onPageChange(m(o).page.value + 1))
    }), {
      default: T(() => [ae(i.$slots, "default", {}, () => [r[1] || (r[1] = ye("Next page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), cw = uw, dw = /* @__PURE__ */ he({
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
    const t = e, n = Ln();
    Pe();
    const o = ml(), l = I(() => o.page.value <= 1 || o.disabled.value);
    return (i, r) => (C(), K(m(Te), ke(t, {
      "aria-label": m(n)("paginationPrev"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(Vn)(l.value, t.as, t.asChild),
      onClick: r[0] || (r[0] = (a) => !l.value && m(o).onPageChange(m(o).page.value - 1))
    }), {
      default: T(() => [ae(i.$slots, "default", {}, () => [r[1] || (r[1] = ye("Prev page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), fw = dw;
const Kl = 100, [pw, vw] = /* @__PURE__ */ lt("ProgressRoot"), sr = (e) => typeof e == "number";
function hw(e, t) {
  return vo(e) || sr(e) && !Number.isNaN(e) && e <= t && e >= 0 ? e : (console.error(`Invalid prop \`value\` of value \`${e}\` supplied to \`ProgressRoot\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${Kl} if no \`max\` prop is set)
  - \`null\`  or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`), null);
}
function mw(e) {
  return sr(e) && !Number.isNaN(e) && e > 0 ? e : (console.error(`Invalid prop \`max\` of value \`${e}\` supplied to \`ProgressRoot\`. Only numbers greater than 0 are valid max values. Defaulting to \`${Kl}\`.`), Kl);
}
var gw = /* @__PURE__ */ he({
  __name: "ProgressRoot",
  props: {
    modelValue: {
      type: [Number, null],
      required: !1
    },
    max: {
      type: Number,
      required: !1,
      default: Kl
    },
    getValueLabel: {
      type: Function,
      required: !1,
      default: (e, t) => sr(e) ? `${Math.round(e / t * Kl)}%` : void 0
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
    Pe();
    const l = /* @__PURE__ */ gn(n, "modelValue", o), i = I(() => mw(n.max)), r = I(() => hw(l.value, i.value));
    jt(() => {
      i.value !== n.max && o("update:max", i.value);
    }), Or(() => {
      r.value !== l.value && (l.value = r.value);
    });
    const a = I(() => vo(r.value) ? "indeterminate" : r.value === i.value ? "complete" : "loading");
    return vw({
      modelValue: r,
      max: i,
      progressState: a
    }), (s, c) => {
      var u;
      return C(), K(m(Te), {
        "as-child": e.asChild,
        as: e.as,
        "aria-valuemax": i.value,
        "aria-valuemin": 0,
        "aria-valuenow": sr(r.value) ? r.value : void 0,
        "aria-valuetext": (u = e.getValueText) == null ? void 0 : u.call(e, r.value, i.value),
        "aria-label": e.getValueLabel(r.value, i.value),
        role: "progressbar",
        "data-state": a.value,
        "data-value": r.value ?? void 0,
        "data-max": i.value
      }, {
        default: T(() => [ae(s.$slots, "default", { modelValue: r.value })]),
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
}), yw = gw, bw = /* @__PURE__ */ he({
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
    const t = e, n = pw();
    return Pe(), (o, l) => {
      var i;
      return C(), K(m(Te), ke(t, {
        "data-state": m(n).progressState.value,
        "data-value": ((i = m(n).modelValue) == null ? void 0 : i.value) ?? void 0,
        "data-max": m(n).max.value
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
}), _w = bw;
const [ww, Cw] = /* @__PURE__ */ lt("SwitchRoot");
var xw = /* @__PURE__ */ he({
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
    const n = e, o = t, { disabled: l } = tn(n), i = Sp(n, o, n.defaultValue ?? n.falseValue), r = I(() => i.value === n.trueValue);
    function a() {
      l.value || (i.value = r.value ? n.falseValue : n.trueValue);
    }
    const { forwardRef: s, currentElement: c } = Pe(), u = Ds(c), d = Vf(), h = I(() => {
      var v;
      return n.id && c.value ? (v = document.querySelector(`[for="${n.id}"]`)) == null ? void 0 : v.innerText : void 0;
    }), p = Cw({
      checked: r,
      toggleCheck: a,
      disabled: l
    });
    return Ao("switch", p, n, c), (v, y) => (C(), F(fe, null, [B(m(Te), ke({
      id: e.id,
      ref: m(s),
      role: "switch",
      type: e.as === "button" ? "button" : void 0,
      value: e.value,
      "aria-label": v.$attrs["aria-label"] || h.value,
      "aria-checked": r.value,
      "aria-required": e.required,
      "data-state": r.value ? "checked" : "unchecked",
      "data-disabled": m(l) ? "" : void 0,
      "as-child": e.asChild,
      as: e.as,
      disabled: m(Vn)(m(l), n.as, n.asChild)
    }, {
      ...m(d),
      ...v.$attrs
    }, {
      onClick: a,
      onKeydown: ut(We(a, ["prevent"]), ["enter"])
    }), {
      default: T(() => [ae(v.$slots, "default", {
        modelValue: m(i),
        checked: r.value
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
    ]), m(u) && e.name ? (C(), K(m(Hs), ke({
      key: 0,
      type: "checkbox",
      name: e.name,
      disabled: m(l),
      required: e.required,
      value: e.value,
      checked: r.value
    }, m(d)), null, 16, [
      "name",
      "disabled",
      "required",
      "value",
      "checked"
    ])) : ee("v-if", !0)], 64));
  }
}), kw = xw, Sw = /* @__PURE__ */ he({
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
    const t = ww();
    return Pe(), (n, o) => (C(), K(m(Te), {
      "data-state": m(t).checked.value ? "checked" : "unchecked",
      "data-disabled": m(t).disabled.value ? "" : void 0,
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
}), Ew = Sw;
const Ow = Symbol("ToastManagerSubscribe");
let fa = 0;
function Aw() {
  return fa = (fa + 1) % Number.MAX_SAFE_INTEGER, `reka-toast-${fa}`;
}
function gc(e, t) {
  const n = typeof e == "function" ? e(t) : e;
  return typeof n == "string" ? { description: n } : n;
}
function Tw(e, t, n, o) {
  const l = typeof t.loading == "string" ? { description: t.loading } : t.loading, i = Symbol(), r = n({
    ...l,
    status: "loading"
  }, i);
  return e.then((a) => (o(r, {
    ...gc(t.success, a),
    status: "success"
  }, i), a), (a) => {
    throw o(r, {
      ...gc(t.error, a),
      status: "error"
    }, i), a;
  });
}
var Pw = /* @__PURE__ */ he({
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
    return (t, n) => (C(), K(m(Te), {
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
}), Iw = Pw;
function Rw() {
  const e = st([]), t = /* @__PURE__ */ Dn(/* @__PURE__ */ new Map()), n = /* @__PURE__ */ new Map();
  function o(c) {
    return e.value.find((u) => u.id === c);
  }
  function l(c, u) {
    e.value = e.value.map((d) => d.id === c ? u : d);
  }
  function i(c) {
    var d;
    const u = o(c);
    !u || u.open || (n.delete(c), e.value = e.value.filter((h) => h.id !== c), t.delete(c), (d = u.onRemove) == null || d.call(u));
  }
  function r(c, u) {
    const d = c.id ?? Aw(), h = o(d);
    if (u ? n.set(d, u) : h != null && h.open || n.delete(d), h != null && h.open) {
      const { id: v, ...y } = c;
      return l(d, {
        ...h,
        ...y,
        updateKey: h.updateKey + 1
      }), t.set(d, (t.get(d) ?? 0) + 1), d;
    }
    const p = h ? e.value.filter((v) => v.id !== d) : e.value;
    return e.value = [{
      ...c,
      id: d,
      open: !0,
      updateKey: 0
    }, ...p], d;
  }
  function a(c) {
    const u = e.value.filter((d) => d.open && (c === void 0 || d.id === c));
    u.length && (e.value = e.value.map((d) => u.includes(d) ? {
      ...d,
      open: !1
    } : d), u.forEach((d) => {
      var h;
      return (h = d.onClose) == null ? void 0 : h.call(d);
    }));
  }
  function s(c, u, d) {
    if (d) {
      if (n.get(c) !== d) return;
      n.delete(c);
    }
    const h = o(c);
    if (!(h != null && h.open)) return;
    const p = typeof u == "function" ? u(h) : u, v = o(c);
    v != null && v.open && l(c, {
      ...v,
      ...p,
      id: c,
      open: !0,
      updateKey: v.updateKey + 1
    });
  }
  return {
    onManagerEvent(c) {
      c.action === "add" ? r(c.options, c.promiseKey) : c.action === "close" ? a(c.id) : s(c.id, c.updates, c.promiseKey);
    },
    toasts: e,
    add: r,
    close: a,
    update: s,
    promise: (c, u) => Tw(c, u, r, s),
    remove: i,
    getRestartKey: (c) => t.get(c) ?? 0
  };
}
const [ei, $w] = /* @__PURE__ */ lt("ToastProvider");
var Fw = /* @__PURE__ */ he({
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
    const t = e, n = Ln(), o = I(() => t.label ?? n("toastLabel")), { duration: l, disableSwipe: i, swipeDirection: r, swipeThreshold: a, disableHoverPause: s, disableWindowBlurPause: c } = tn(t);
    pl({ isProvider: !0 });
    const u = q(), d = q(0), h = q(!1), p = q(!1), v = Rw();
    Ne(() => {
      pe(() => t.toastManager, (g, S, O) => {
        if (!g) return;
        const R = g[Ow](v.onManagerEvent);
        O(R);
      }, { immediate: !0 });
    });
    const y = ds([]);
    let w = 0;
    const _ = I(() => {
      const g = [...y].sort((V, x) => x.seq - V.seq), S = /* @__PURE__ */ new Map();
      let O = 0, R = 0;
      return g.forEach((V, x) => {
        const E = !V.open;
        S.set(V, {
          index: E ? x : O,
          offsetY: R,
          limited: !E && t.limit !== void 0 && O >= t.limit
        }), E || (R += V.height, O++);
      }), {
        ordered: g,
        states: S
      };
    }), b = q(!1), f = q(!1);
    if (t.label && typeof t.label == "string" && !t.label.trim()) {
      const g = "Invalid prop `label` supplied to `ToastProvider`. Expected non-empty `string`.";
      throw new Error(g);
    }
    return $w({
      label: o,
      duration: l,
      disableSwipe: i,
      swipeDirection: r,
      swipeThreshold: a,
      disableHoverPause: s,
      disableWindowBlurPause: c,
      toastCount: d,
      viewport: u,
      onViewportChange(g) {
        u.value = g;
      },
      onToastAdd() {
        d.value++;
      },
      onToastRemove() {
        d.value--;
      },
      isFocusedToastEscapeKeyDownRef: h,
      isClosePausedRef: p,
      toastStore: v,
      hovering: b,
      focused: f,
      expanded: I(() => b.value || f.value),
      frontmostHeight: I(() => {
        var g;
        return ((g = _.value.ordered.find((S) => S.open)) == null ? void 0 : g.height) || void 0;
      }),
      closingCount: I(() => y.filter((g) => !g.open).length),
      registerToast(g) {
        return g.seq = ++w, y.push(g), () => {
          const S = y.indexOf(g);
          S !== -1 && y.splice(S, 1);
        };
      },
      reopenToast(g) {
        g.seq = ++w;
      },
      getToastStack(g) {
        return _.value.states.get(g) ?? {
          index: 0,
          offsetY: 0,
          limited: !1
        };
      }
    }), (g, S) => ae(g.$slots, "default");
  }
}), Mw = Fw, Dw = /* @__PURE__ */ he({
  __name: "ToastAnnounce",
  setup(e) {
    const t = ei(), n = Cg(1e3), o = q(!1);
    let l = 0, i = 0;
    return vt && (l = requestAnimationFrame(() => {
      i = requestAnimationFrame(() => {
        o.value = !0;
      });
    }), So(() => {
      cancelAnimationFrame(l), cancelAnimationFrame(i);
    })), (r, a) => m(n) || o.value ? (C(), K(m(Us), { key: 0 }, {
      default: T(() => [ye(G(m(t).label.value) + " ", 1), ae(r.$slots, "default")]),
      _: 3
    })) : ee("v-if", !0);
  }
}), qw = Dw;
const [Vw, Qk] = /* @__PURE__ */ lt("ToastPositioner"), Lw = "toast.swipeStart", Nw = "toast.swipeMove", Bw = "toast.swipeCancel", jw = "toast.swipeEnd", Za = "toast.viewportPause", Qa = "toast.viewportResume";
function yi(e, t, n) {
  const o = n.originalEvent.currentTarget, l = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && o.addEventListener(e, t, { once: !0 }), o.dispatchEvent(l);
}
function yc(e, t, n = 0) {
  const o = Math.abs(e.x), l = Math.abs(e.y), i = o > l;
  return t === "left" || t === "right" ? i && o > n : !i && l > n;
}
function Ap(e) {
  const t = [];
  return Array.from(e.childNodes).forEach((o) => {
    if (o.nodeType === o.TEXT_NODE && o.textContent && t.push(o.textContent), cg(o)) {
      const l = o.ariaHidden || o.hidden || o.style.display === "none", i = o.dataset.rekaToastAnnounceExclude === "";
      if (!l) if (i) {
        const r = o.dataset.rekaToastAnnounceAlt;
        r && t.push(r);
      } else t.push(...Ap(o));
    }
  }), t;
}
const [Tp, Uw] = /* @__PURE__ */ lt("ToastRoot");
var Hw = /* @__PURE__ */ he({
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
    const n = e, o = t, { forwardRef: l, currentElement: i } = Pe(), { CollectionItem: r } = pl(), a = ei(), s = q(null), c = q(null), u = I(() => typeof n.duration == "number" ? n.duration : a.duration.value), d = q(0), h = q(u.value), p = q(0), v = q(u.value), y = Eg(() => {
      const x = Date.now() - d.value;
      v.value = Math.max(h.value - x, 0);
    }, { fpsLimit: 60 });
    function w(x) {
      x <= 0 || x === Number.POSITIVE_INFINITY || vt && (window.clearTimeout(p.value), d.value = Date.now(), p.value = window.setTimeout(_, x));
    }
    function _(x) {
      var $, U;
      const E = !(x != null && x.pointerType);
      (($ = i.value) == null ? void 0 : $.contains(et())) && E && ((U = a.viewport.value) == null || U.focus()), o("close");
    }
    const b = Vw(null), f = st(null);
    pe([i, () => {
      var x;
      return (x = n.toast) == null ? void 0 : x.updateKey;
    }], ([x]) => {
      f.value = x ? Ap(x) : null;
    }, {
      flush: "post",
      immediate: !0
    });
    const g = /* @__PURE__ */ Dn({
      seq: 0,
      height: 0,
      open: n.open
    }), S = I(() => a.getToastStack(g));
    function O() {
      const x = i.value;
      if (!x) return;
      const E = x.style.height;
      x.style.height = "auto", g.height = x.offsetHeight, x.style.height = E;
    }
    if (Ag(i, O), pe(() => {
      var x;
      return (x = n.toast) == null ? void 0 : x.updateKey;
    }, O, { flush: "post" }), pe(() => n.open, (x, E) => {
      g.open = x, x && !E && a.reopenToast(g);
    }), n.type && !["foreground", "background"].includes(n.type)) {
      const x = "Invalid prop `type` supplied to `Toast`. Expected `foreground | background`.";
      throw new Error(x);
    }
    jt((x) => {
      const E = a.viewport.value;
      if (E) {
        const A = () => {
          n.open && w(h.value), y.resume(), o("resume");
        }, $ = () => {
          const U = Date.now() - d.value;
          h.value = h.value - U, window.clearTimeout(p.value), y.pause(), o("pause");
        };
        E.addEventListener(Za, $), E.addEventListener(Qa, A), x(() => {
          E.removeEventListener(Za, $), E.removeEventListener(Qa, A);
        });
      }
    });
    const R = I(() => n.toast ? a.toastStore.getRestartKey(n.toast.id) : 0);
    pe([
      () => n.open,
      u,
      R
    ], () => {
      vt && window.clearTimeout(p.value), h.value = u.value, n.open && !a.isClosePausedRef.value && w(u.value);
    }, { immediate: !0 }), Pf("Escape", (x) => {
      var A, $, U;
      const E = ($ = (A = x.target) == null ? void 0 : A.closest) == null ? void 0 : $.call(A, "[data-dismissable-layer]");
      E && ((U = i.value) != null && U.contains(E)) || (x.stopPropagation(), o("escapeKeyDown", x), x.defaultPrevented || (x.preventDefault(), a.isFocusedToastEscapeKeyDownRef.value = !0, _()));
    }, { target: i });
    let V;
    return Ne(() => {
      a.onToastAdd(), V = a.registerToast(g), O();
    }), _t(() => {
      window.clearTimeout(p.value), a.onToastRemove(), V == null || V();
    }), Uw({
      onClose: _,
      toast: vs(n, "toast")
    }), (x, E) => {
      var A;
      return C(), F(fe, null, [f.value ? (C(), K(qw, {
        key: ((A = e.toast) == null ? void 0 : A.updateKey) ?? 0,
        role: "alert",
        "aria-live": e.type === "foreground" ? "assertive" : "polite"
      }, {
        default: T(() => [(C(!0), F(fe, null, qe(f.value, ($, U) => (C(), F(fe, { key: U }, [ye(G($), 1)], 64))), 128))]),
        _: 1
      }, 8, ["aria-live"])) : ee("v-if", !0), m(a).viewport.value || m(b) ? (C(), K(wr, {
        key: 1,
        to: m(a).viewport.value ?? "body",
        disabled: !!m(b)
      }, [B(m(r), null, {
        default: T(() => {
          var $;
          return [B(m(Te), ke({
            ref: m(l),
            tabindex: "0"
          }, x.$attrs, {
            as: e.as,
            "as-child": e.asChild,
            "data-state": e.open ? "open" : "closed",
            "data-swipe-direction": m(a).swipeDirection.value,
            "data-status": ($ = e.toast) == null ? void 0 : $.status,
            "data-expanded": m(a).expanded.value ? "" : void 0,
            "data-limited": S.value.limited ? "" : void 0,
            inert: S.value.limited || void 0,
            style: {
              ...m(a).disableSwipe.value ? void 0 : {
                userSelect: "none",
                touchAction: "none"
              },
              "--reka-toast-index": S.value.index,
              "--reka-toast-offset-y": `${S.value.offsetY}px`,
              "--reka-toast-height": g.height ? `${g.height}px` : void 0
            },
            onPointerdown: E[0] || (E[0] = We((U) => {
              m(a).disableSwipe.value || (s.value = {
                x: U.clientX,
                y: U.clientY
              });
            }, ["left"])),
            onPointermove: E[1] || (E[1] = (U) => {
              if (m(a).disableSwipe.value || !s.value) return;
              const J = U.clientX - s.value.x, X = U.clientY - s.value.y, H = !!c.value, j = ["left", "right"].includes(m(a).swipeDirection.value), M = ["left", "up"].includes(m(a).swipeDirection.value) ? Math.min : Math.max, ne = j ? M(0, J) : 0, N = j ? 0 : M(0, X), Z = U.pointerType === "touch" ? 10 : 2, W = {
                x: ne,
                y: N
              }, $e = {
                originalEvent: U,
                delta: W
              };
              H ? (c.value = W, m(yi)(m(Nw), (De) => o("swipeMove", De), $e)) : m(yc)(W, m(a).swipeDirection.value, Z) ? (c.value = W, m(yi)(m(Lw), (De) => o("swipeStart", De), $e), U.target.setPointerCapture(U.pointerId)) : (Math.abs(J) > Z || Math.abs(X) > Z) && (s.value = null);
            }),
            onPointerup: E[2] || (E[2] = (U) => {
              if (m(a).disableSwipe.value) return;
              const J = c.value, X = U.target;
              if (X.hasPointerCapture(U.pointerId) && X.releasePointerCapture(U.pointerId), c.value = null, s.value = null, J) {
                const H = U.currentTarget, j = {
                  originalEvent: U,
                  delta: J
                };
                m(yc)(J, m(a).swipeDirection.value, m(a).swipeThreshold.value) ? m(yi)(m(jw), (M) => o("swipeEnd", M), j) : m(yi)(m(Bw), (M) => o("swipeCancel", M), j), H == null || H.addEventListener("click", (M) => M.preventDefault(), { once: !0 });
              }
            })
          }), {
            default: T(() => [ae(x.$slots, "default", {
              remaining: v.value,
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
      })], 8, ["to", "disabled"])) : ee("v-if", !0)], 64);
    };
  }
}), Kw = Hw, zw = /* @__PURE__ */ he({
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
    const t = e, n = Tp(), { forwardRef: o } = Pe();
    return (l, i) => (C(), K(Iw, { "as-child": "" }, {
      default: T(() => [B(m(Te), ke(t, {
        ref: m(o),
        type: e.as === "button" ? "button" : void 0,
        onClick: m(n).onClose
      }), {
        default: T(() => [ae(l.$slots, "default")]),
        _: 3
      }, 16, ["type", "onClick"])]),
      _: 3
    }));
  }
}), Ww = zw, Gw = /* @__PURE__ */ he({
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
    Pe();
    const n = Tp(null);
    return (o, l) => {
      var i;
      return o.$slots.default || !((i = m(n)) != null && i.toast.value) || m(n).toast.value.description ? (C(), K(m(Te), yn(ke({ key: 0 }, t)), {
        default: T(() => [ae(o.$slots, "default", {}, () => {
          var r, a;
          return [ye(G((a = (r = m(n)) == null ? void 0 : r.toast.value) == null ? void 0 : a.description), 1)];
        })]),
        _: 3
      }, 16)) : ee("v-if", !0);
    };
  }
}), Yw = Gw, Xw = /* @__PURE__ */ he({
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
    const n = e, o = t, { forwardRef: l } = Pe(), i = /* @__PURE__ */ gn(n, "open", o, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), r = ei(), a = I(() => n.toast ? n.toast.open : i.value), s = I(() => {
      var h;
      return ((h = n.toast) == null ? void 0 : h.type) ?? n.type;
    }), c = I(() => {
      var h, p;
      return ((h = n.toast) == null ? void 0 : h.status) === "loading" ? Number.POSITIVE_INFINITY : ((p = n.toast) == null ? void 0 : p.duration) ?? n.duration;
    });
    function u() {
      n.toast ? (r.toastStore.close(n.toast.id), o("update:open", !1)) : i.value = !1;
    }
    const d = q(!1);
    return pe([() => n.toast, d], ([h, p]) => {
      h && !h.open && !p && r.toastStore.remove(h.id);
    }, { immediate: !0 }), (h, p) => (C(), K(m(To), { present: e.forceMount || a.value }, {
      default: T(() => [B(Kw, ke({
        ref: m(l),
        open: a.value,
        type: s.value,
        as: e.as,
        "as-child": e.asChild,
        duration: c.value,
        toast: e.toast
      }, h.$attrs, {
        onVnodeMounted: p[0] || (p[0] = (v) => d.value = !0),
        onVnodeUnmounted: p[1] || (p[1] = (v) => d.value = !1),
        onClose: u,
        onPause: p[2] || (p[2] = (v) => o("pause")),
        onResume: p[3] || (p[3] = (v) => o("resume")),
        onEscapeKeyDown: p[4] || (p[4] = (v) => o("escapeKeyDown", v)),
        onSwipeStart: p[5] || (p[5] = (v) => {
          o("swipeStart", v), v.defaultPrevented || v.currentTarget.setAttribute("data-swipe", "start");
        }),
        onSwipeMove: p[6] || (p[6] = (v) => {
          if (o("swipeMove", v), !v.defaultPrevented) {
            const { x: y, y: w } = v.detail.delta, _ = v.currentTarget;
            _.setAttribute("data-swipe", "move"), _.style.setProperty("--reka-toast-swipe-move-x", `${y}px`), _.style.setProperty("--reka-toast-swipe-move-y", `${w}px`);
          }
        }),
        onSwipeCancel: p[7] || (p[7] = (v) => {
          if (o("swipeCancel", v), !v.defaultPrevented) {
            const y = v.currentTarget;
            y.setAttribute("data-swipe", "cancel"), y.style.removeProperty("--reka-toast-swipe-move-x"), y.style.removeProperty("--reka-toast-swipe-move-y"), y.style.removeProperty("--reka-toast-swipe-end-x"), y.style.removeProperty("--reka-toast-swipe-end-y");
          }
        }),
        onSwipeEnd: p[8] || (p[8] = (v) => {
          if (o("swipeEnd", v), !v.defaultPrevented) {
            const { x: y, y: w } = v.detail.delta, _ = v.currentTarget;
            _.setAttribute("data-swipe", "end"), _.style.removeProperty("--reka-toast-swipe-move-x"), _.style.removeProperty("--reka-toast-swipe-move-y"), _.style.setProperty("--reka-toast-swipe-end-x", `${y}px`), _.style.setProperty("--reka-toast-swipe-end-y", `${w}px`), u();
          }
        })
      }), {
        default: T(({ remaining: v, duration: y }) => [ae(h.$slots, "default", {
          remaining: v,
          duration: y,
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
}), Jw = Xw, Zw = /* @__PURE__ */ he({
  __name: "FocusProxy",
  emits: ["focusFromOutsideViewport"],
  setup(e, { emit: t }) {
    const n = t, o = ei();
    return (l, i) => (C(), K(m(Us), {
      tabindex: "0",
      style: { position: "fixed" },
      onFocus: i[0] || (i[0] = (r) => {
        var c;
        const a = r.relatedTarget;
        !((c = m(o).viewport.value) != null && c.contains(a)) && n("focusFromOutsideViewport");
      })
    }, {
      default: T(() => [ae(l.$slots, "default")]),
      _: 3
    }));
  }
}), bc = Zw, Qw = /* @__PURE__ */ he({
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
    const t = e, n = Ln(), { hotkey: o, label: l } = tn(t), { forwardRef: i, currentElement: r } = Pe(), { CollectionSlot: a, getItems: s } = pl(), c = ei(), u = I(() => c.toastCount.value > 0), d = q(), h = q(), p = q(!1);
    let v = !1;
    const y = /Key/g, w = /Digit/g, _ = I(() => o.value.join("+").replace(y, "").replace(w, "")), b = q();
    let f = null;
    const g = st();
    let S;
    function O(X) {
      f = X, i(X);
    }
    const R = [
      "altKey",
      "ctrlKey",
      "metaKey",
      "shiftKey"
    ];
    function V(X, H) {
      return R.includes(H) ? X[H] : X.code === H || X.key === H;
    }
    bo("keydown", (X) => {
      var j;
      o.value.length !== 0 && o.value.every((M) => V(X, M)) && ((j = g.value) == null || j.focus());
    }), Ne(() => {
      c.onViewportChange(r.value), g.value = r.value, S = new MutationObserver(() => {
        const X = qs(f);
        X instanceof HTMLElement ? g.value = X : g.value && (c.focused.value = !1, x.value = !0, $() || A(g.value));
      }), S.observe(Zt(b), { childList: !0 });
    }), bt(() => S == null ? void 0 : S.disconnect());
    const x = q(!1);
    pe(g, (X) => {
      const H = c.viewport.value;
      if (!(!X || X === H)) {
        if (!H) {
          c.onViewportChange(X);
          return;
        }
        $() || A(H), c.focused.value = X.contains(et()), x.value = !0, c.onViewportChange(X);
      }
    }, { flush: "post" }), pe([x, c.closingCount], ([X, H]) => {
      X && H === 0 && (c.hovering.value = !1, x.value = !1);
    }), pe(u, (X) => {
      X || (c.hovering.value = !1, c.focused.value = !1, x.value = !1);
    });
    function E(X) {
      c.isClosePausedRef.value || (X == null || X.dispatchEvent(new CustomEvent(Za)), c.isClosePausedRef.value = !0);
    }
    function A(X) {
      c.isClosePausedRef.value && (X == null || X.dispatchEvent(new CustomEvent(Qa)), c.isClosePausedRef.value = !1);
    }
    function $() {
      return !c.disableWindowBlurPause.value && !document.hasFocus();
    }
    bo("focus", () => {
      p.value = !1;
      const X = g.value;
      u.value && X && (c.focused.value = X.contains(et())), U() || A(X);
    });
    function U() {
      const { focused: X, hovering: H, disableHoverPause: j, disableWindowBlurPause: M } = c;
      return X.value || v || !j.value && H.value && !x.value || !M.value && p.value;
    }
    pe([c.disableHoverPause, c.disableWindowBlurPause], () => {
      u.value && (U() ? E(g.value) : A(g.value));
    }), jt((X) => {
      const H = g.value;
      if (u.value && H) {
        const j = () => E(H), M = () => {
          c.disableHoverPause.value || E(H);
        }, ne = () => {
          p.value = !0, c.disableWindowBlurPause.value || E(H);
        }, N = () => A(H), Z = () => {
          c.disableHoverPause.value && (v = !0, E(H));
        }, W = () => {
          v && (v = !1, U() || N());
        }, $e = (be) => {
          const Ie = !H.contains(be.relatedTarget), ot = c.disableWindowBlurPause.value && H.contains(et());
          Ie && !ot && (c.focused.value = !1, U() || N());
        }, De = () => {
          x.value = !0;
          const be = H.contains(et()), Ie = !c.disableWindowBlurPause.value && p.value;
          !be && !v && !Ie && N();
        }, Ae = () => {
          x.value = !1, c.hovering.value = !0;
        }, He = () => {
          c.focused.value = !0;
        }, Ce = (be) => {
          var ze, je, k;
          const Ie = be.altKey || be.ctrlKey || be.metaKey;
          if (be.key === "Tab" && !Ie) {
            const P = et(), z = be.shiftKey;
            if (be.target === H && z) {
              (ze = d.value) == null || ze.focus();
              return;
            }
            const ie = J({ tabbingDirection: z ? "backwards" : "forwards" });
            Pi(Xf(ie, P)) ? be.preventDefault() : z ? (je = d.value) == null || je.focus() : (k = h.value) == null || k.focus();
          }
        };
        H.addEventListener("focusin", j), H.addEventListener("focusin", He), H.addEventListener("focusout", $e), H.addEventListener("pointermove", M), H.addEventListener("pointermove", Ae), H.addEventListener("pointerleave", De), H.addEventListener("keydown", Ce), H.addEventListener("pointerdown", Z), window.addEventListener("pointerup", W), window.addEventListener("pointercancel", W), window.addEventListener("blur", ne), X(() => {
          H.removeEventListener("focusin", j), H.removeEventListener("focusin", He), H.removeEventListener("focusout", $e), H.removeEventListener("pointermove", M), H.removeEventListener("pointermove", Ae), H.removeEventListener("pointerleave", De), H.removeEventListener("keydown", Ce), H.removeEventListener("pointerdown", Z), window.removeEventListener("pointerup", W), window.removeEventListener("pointercancel", W), window.removeEventListener("blur", ne), v = !1, $() || A(H);
        });
      }
    });
    function J({ tabbingDirection: X }) {
      const j = s().map((M) => M.ref).map((M) => {
        const ne = [M, ...tr(M)];
        return X === "forwards" ? ne : ne.reverse();
      });
      return (X === "forwards" ? j.reverse() : j).flat();
    }
    return (X, H) => (C(), K(m(Zy), {
      ref_key: "branchRef",
      ref: b,
      role: "region",
      "aria-label": m(l) === void 0 ? m(n)("toastViewportLabel", { hotkey: _.value }) : typeof m(l) == "string" ? m(l).replace("{hotkey}", _.value) : m(l)(_.value),
      tabindex: "-1",
      style: Xt({ pointerEvents: u.value ? void 0 : "none" })
    }, {
      default: T(() => [
        u.value ? (C(), K(bc, {
          key: 0,
          ref: (j) => {
            j && (d.value = m(Zt)(j));
          },
          onFocusFromOutsideViewport: H[0] || (H[0] = () => {
            const j = J({ tabbingDirection: "forwards" });
            m(Pi)(j);
          })
        }, null, 512)) : ee("v-if", !0),
        B(m(a), null, {
          default: T(() => [B(m(Te), ke({
            ref: O,
            tabindex: "-1",
            as: e.as,
            "as-child": e.asChild,
            "data-expanded": m(c).expanded.value ? "" : void 0,
            style: { "--reka-toast-frontmost-height": m(c).frontmostHeight.value ? `${m(c).frontmostHeight.value}px` : void 0 }
          }, X.$attrs), {
            default: T(() => [ae(X.$slots, "default")]),
            _: 3
          }, 16, [
            "as",
            "as-child",
            "data-expanded",
            "style"
          ])]),
          _: 3
        }),
        u.value ? (C(), K(bc, {
          key: 1,
          ref: (j) => {
            j && (h.value = m(Zt)(j));
          },
          onFocusFromOutsideViewport: H[1] || (H[1] = () => {
            const j = J({ tabbingDirection: "backwards" });
            m(Pi)(j);
          })
        }, null, 512)) : ee("v-if", !0)
      ]),
      _: 3
    }, 8, ["aria-label", "style"]));
  }
}), e1 = Qw;
const _c = Object.freeze({ tone: "success", duration: 0 }), t1 = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: _c.tone }, duration: { type: Number, default: _c.duration } },
  emits: ["dismiss"],
  setup(e) {
    return (t, n) => (C(), F(fe, null, [
      B(m(Jw), {
        duration: e.duration || 1 / 0,
        class: "lab-toast",
        "data-tone": e.tone,
        "onUpdate:open": n[0] || (n[0] = (o) => !o && t.$emit("dismiss"))
      }, {
        default: T(() => [
          B(m(Yw), null, {
            default: T(() => [
              ye(G(e.message), 1)
            ]),
            _: 1
          }),
          B(m(Ww), { "aria-label": "بستن" }, {
            default: T(() => [...n[1] || (n[1] = [
              ye("×", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["duration", "data-tone"]),
      B(m(e1), { class: "lab-toasts" })
    ], 64));
  }
}, pa = { fa: { requestError: "درخواست انجام نشد. دوباره تلاش کنید.", logout: "خروج انجام نشد. دوباره تلاش کنید.", login: "ایمیل یا رمز عبور درست نیست.", signup: "ایجاد حساب کاربری ممکن نشد. اطلاعات فرم را بررسی کنید.", rate: "کمی صبر کنید و دوباره تلاش کنید.", connection: "ارتباط با سرور برقرار نشد. دوباره تلاش کنید." } }, wc = document.documentElement.lang, ur = pa[wc] ?? pa[wc.split("-")[0]] ?? pa.fa, Pp = Symbol.for("carvanak.panel-feedback");
function Br() {
  return vn(Pp);
}
class Wn extends Error {
}
async function Ip(e) {
  var o;
  if (!((o = e.headers.get("content-type")) != null && o.startsWith("application/problem+json")))
    return "";
  const t = await e.json().catch(() => null);
  if (!(t != null && t.errorCode) || t.status !== e.status) return "";
  const n = document.documentElement.lang === "fa" ? t.messageFa || (e.headers.get("content-language") === "fa" ? t.detail : "") : t.detail;
  return typeof n == "string" ? n : "";
}
async function Gn(e) {
  if (!e.ok)
    throw new Wn(await Ip(e) || ur.requestError);
}
const n1 = {
  class: "panel-feedback",
  dir: "rtl"
}, o1 = {
  __name: "PanelFeedback",
  setup(e) {
    const t = q([]);
    let n = 0;
    return cl(Pp, (o) => {
      !o || t.value.some((l) => l.message === o) || t.value.push({ message: o, id: ++n });
    }), (o, l) => (C(), K(m(Mw), { label: "پیام" }, {
      default: T(() => [
        ae(o.$slots, "default"),
        (C(), K(wr, { to: "body" }, [
          L("div", n1, [
            t.value.length ? (C(), K(t1, {
              key: t.value[0].id,
              message: t.value[0].message,
              tone: "danger",
              duration: 5500,
              onDismiss: l[0] || (l[0] = (i) => t.value.shift())
            }, null, 8, ["message"])) : ee("", !0)
          ])
        ]))
      ]),
      _: 3
    }));
  }
}, va = { fa: { selectAll: "انتخاب همهٔ مجوزها", title: "فهرست نقش‌ها", add: "افزودن نقش", edit: "ویرایش نقش", delete: "حذف نقش", view: "جزئیات نقش", name: "نام نقش", search: "جست‌وجوی مجوز", members: "کاربران", permissions: "مجوزها", empty: "مجوزی پیدا نشد.", invalid: "نام معتبر و حداقل یک مجوز انتخاب کنید.", failed: "عملیات انجام نشد. دوباره تلاش کنید." } }, Cc = document.documentElement.lang, Pt = va[Cc] ?? va[Cc.split("-")[0]] ?? va.fa, l1 = {
  pagination: !0,
  size: !0,
  sort: !0,
  search: !0
}, xl = Object.freeze({
  searchable: !0,
  grouped: !0,
  clearable: !0,
  multiple: !1,
  placeholder: "انتخاب کنید"
}), i1 = ["width", "height"], r1 = ["innerHTML"], a1 = ["href"], Me = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = vn("carvanak-icons", typeof icons > "u" ? null : icons);
    return (n, o) => (C(), F("svg", {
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
      m(t) ? (C(), F("g", {
        key: 0,
        innerHTML: Object.hasOwn(m(t), e.name) ? m(t)[e.name] : null
      }, null, 8, r1)) : (C(), F("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, a1))
    ], 8, i1));
  }
};
function uo(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const s1 = {
  key: 0,
  class: "lab-caption"
}, u1 = ["disabled", "onClick"], c1 = ["disabled"], d1 = { key: 0 }, f1 = { key: 1 }, p1 = {
  key: 0,
  class: "lab-choice option-check",
  "aria-hidden": "true",
  inert: ""
}, eu = {
  __name: "ComboBox",
  props: /* @__PURE__ */ Tt({
    showLabel: Boolean,
    label: String,
    options: Array,
    searchable: { type: Boolean, default: xl.searchable },
    multiple: { type: Boolean, default: xl.multiple },
    grouped: { type: Boolean, default: xl.grouped },
    clearable: { type: Boolean, default: xl.clearable },
    disabled: Boolean,
    required: Boolean,
    loading: Boolean,
    max: Number,
    navigation: Boolean,
    placeholder: { default: xl.placeholder }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ Tt(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, o = q(), l = q(document.documentElement.dir || "rtl"), i = q(!1), r = q(!1);
    Ne(() => {
      var _, b, f, g;
      l.value = getComputedStyle(o.value.$el.closest(".lab-combo").parentElement).direction, i.value = !!((b = (_ = o.value) == null ? void 0 : _.$el) != null && b.closest(".page-size")), r.value = !!((g = (f = o.value) == null ? void 0 : f.$el) != null && g.closest("dialog"));
    });
    const a = Ut(e, "modelValue"), s = t, c = q(""), u = I(
      () => n.options.map(
        (_) => typeof _ == "string" ? { label: _, value: _ } : _
      )
    ), d = I(
      () => n.multiple ? a.value ?? [] : [a.value]
    ), h = I(() => {
      const _ = /* @__PURE__ */ new Map();
      for (const b of u.value) {
        if (!uo(b.label).includes(uo(c.value))) continue;
        const f = n.grouped ? b.group || "سایر" : "";
        _.has(f) || _.set(f, []), _.get(f).push(b);
      }
      return Array.from(_);
    });
    function p(_) {
      var b;
      return ((b = u.value.find((f) => f.value === _)) == null ? void 0 : b.label) ?? "";
    }
    function v(_) {
      n.navigation ? s("navigate", _) : a.value = _, c.value = "";
    }
    function y(_) {
      c.value = _, s("search", _);
    }
    function w() {
      n.multiple && !c.value && v(d.value.slice(0, -1));
    }
    return (_, b) => (C(), F(fe, null, [
      e.showLabel ? (C(), F("span", s1, G(e.label), 1)) : ee("", !0),
      B(m(f_), {
        class: "lab-combo",
        dir: l.value,
        multiple: e.multiple,
        "model-value": a.value,
        disabled: e.disabled,
        "open-on-click": "",
        "ignore-filter": "",
        "onUpdate:modelValue": v,
        "onUpdate:open": b[2] || (b[2] = (f) => !f && y(""))
      }, {
        default: T(() => [
          B(m(v_), {
            ref_key: "anchor",
            ref: o,
            class: "lab-anchor"
          }, {
            default: T(() => [
              e.multiple ? (C(!0), F(fe, { key: 0 }, qe(d.value, (f) => (C(), F("button", {
                key: f,
                class: "lab-token",
                type: "button",
                disabled: e.disabled,
                onClick: We((g) => v(d.value.filter((S) => S !== f)), ["stop"])
              }, G(p(f)) + " × ", 9, u1))), 128)) : ee("", !0),
              B(m(k_), {
                "aria-label": e.label,
                "aria-required": e.required,
                readonly: !e.searchable,
                "display-value": e.multiple ? () => "" : p,
                placeholder: e.multiple && d.value.length ? "" : e.placeholder,
                onInput: b[0] || (b[0] = (f) => y(f.target.value)),
                onKeydown: ut(w, ["backspace"])
              }, null, 8, ["aria-label", "aria-required", "readonly", "display-value", "placeholder"]),
              e.clearable && d.value.some((f) => f != null) ? (C(), F("button", {
                key: 1,
                type: "button",
                "aria-label": "پاک کردن انتخاب",
                disabled: e.disabled,
                onClick: b[1] || (b[1] = We((f) => v(e.multiple ? [] : null), ["stop"]))
              }, " × ", 8, c1)) : ee("", !0),
              B(m(F_), { "aria-label": "گزینه‌ها" }, {
                default: T(() => [
                  B(Me, {
                    name: "chevron-down",
                    size: 16
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 512),
          B(m(R_), { disabled: r.value }, {
            default: T(() => [
              B(m(b_), {
                class: it(["lab-popup lab-options", { "lab-page-options": i.value }]),
                dir: l.value,
                position: "popper",
                "side-offset": 5,
                "collision-padding": 10
              }, {
                default: T(() => [
                  B(m(q_), null, {
                    default: T(() => [
                      e.loading ? (C(), F("p", d1, "در حال بارگذاری…")) : h.value.length ? (C(!0), F(fe, { key: 2 }, qe(h.value, ([f, g]) => (C(), K(m(C_), { key: f }, {
                        default: T(() => [
                          f ? (C(), K(m(P_), { key: 0 }, {
                            default: T(() => [
                              ye(G(f), 1)
                            ]),
                            _: 2
                          }, 1024)) : ee("", !0),
                          (C(!0), F(fe, null, qe(g, (S) => (C(), K(m(E_), {
                            key: S.value,
                            value: S.value,
                            disabled: S.disabled || !!(e.multiple && e.max && d.value.length >= e.max && !d.value.includes(S.value))
                          }, {
                            default: T(() => [
                              e.multiple ? (C(), F("span", p1, [
                                B(m(Ep), {
                                  as: "span",
                                  tabindex: "-1",
                                  "model-value": d.value.includes(S.value)
                                }, {
                                  default: T(() => [
                                    B(m(Op), null, {
                                      default: T(() => [
                                        B(Me, {
                                          name: "check",
                                          size: 14
                                        })
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["model-value"])
                              ])) : ee("", !0),
                              ye(" " + G(S.label), 1),
                              !i.value && !e.multiple ? (C(), K(m(A_), { key: 1 }, {
                                default: T(() => [
                                  B(Me, {
                                    name: "check",
                                    size: 14
                                  })
                                ]),
                                _: 1
                              })) : ee("", !0)
                            ]),
                            _: 2
                          }, 1032, ["value", "disabled"]))), 128))
                        ]),
                        _: 2
                      }, 1024))), 128)) : (C(), F("p", f1, "نتیجه‌ای پیدا نشد"))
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
}, Yo = {
  __name: "SelectBox",
  setup(e) {
    const t = q(), n = st([]), o = q(), l = q(""), i = q(!1), r = q(!1);
    let a = "";
    function s() {
      var v, y, w;
      const u = (v = t.value) == null ? void 0 : v.querySelector("select");
      if (!u) return;
      const d = Array.from(u.options, (_, b) => ({ label: _.label, value: b, disabled: _.disabled })), h = JSON.stringify(d);
      h !== a && (n.value = d, a = h), o.value = u.selectedIndex < 0 ? null : u.selectedIndex, i.value = u.disabled, r.value = u.required && !u.value;
      const p = u.closest("label");
      l.value = u.getAttribute("aria-label") || ((w = (y = p == null ? void 0 : p.firstChild) == null ? void 0 : y.textContent) == null ? void 0 : w.trim()) || u.name || "انتخاب";
    }
    function c(u) {
      const d = t.value.querySelector("select");
      d.selectedIndex = u, d.dispatchEvent(new Event("change", { bubbles: !0 })), Ke(s);
    }
    return Ne(s), mn(s), (u, d) => (C(), F("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      L("span", {
        hidden: "",
        onChange: s,
        onInvalidCapture: d[0] || (d[0] = We((h) => {
          var p;
          return (p = t.value.querySelector("input")) == null ? void 0 : p.focus();
        }, ["prevent"]))
      }, [
        ae(u.$slots, "default")
      ], 32),
      B(eu, {
        label: l.value,
        options: n.value,
        disabled: i.value,
        required: r.value,
        searchable: n.value.length > 6,
        grouped: !1,
        clearable: !1,
        "model-value": o.value,
        "onUpdate:modelValue": c
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, v1 = { class: "dt-photo" }, h1 = ["src", "alt"], xc = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, n = q(!1);
    return pe(
      () => t.src,
      () => n.value = !1
    ), (o, l) => (C(), F("span", v1, [
      e.src && !n.value ? (C(), F("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: l[0] || (l[0] = (i) => n.value = !0)
      }, null, 40, h1)) : (C(), K(Me, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function m1(e, t, { search: n = "", filters: o = {}, sort: l = [], locale: i = "fa" }) {
  const r = uo(n), a = t.filter((d) => d.searchable !== !1), s = [];
  for (const { key: d, type: h } of t) {
    const p = o[d];
    if (p != null) {
      if (h === "number" || h === "date") {
        const v = h === "number" ? (y) => Number(
          String(y).replace(/[۰-۹٠-٩]/g, (w) => w.charCodeAt(0) & 15)
        ) : String;
        for (const y of ["min", "max"]) {
          if (p[y] == null || p[y] === "") continue;
          const w = v(p[y]);
          s.push(
            (_) => _[d] != null && _[d] !== "" && (y === "min" ? v(_[d]) >= w : v(_[d]) <= w)
          );
        }
      } else if (Array.isArray(p)) {
        if (p.length) {
          const v = new Set(p);
          s.push((y) => v.has(y[d]));
        }
      } else if (uo(p)) {
        const v = uo(p);
        s.push((y) => uo(y[d]).includes(v));
      }
    }
  }
  const c = r || s.length ? e.filter(
    (d) => s.every((h) => h(d)) && (!r || a.some((h) => uo(d[h.key]).includes(r)))
  ) : e;
  if (!l.length) return c;
  const u = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return c.slice().sort((d, h) => {
    for (const { key: p, desc: v } of l) {
      const y = d[p], w = h[p];
      if (y == null && w == null) continue;
      if (y == null || w == null) return y == null ? 1 : -1;
      const _ = typeof y == "number" && typeof w == "number" ? y - w : u(y, w);
      if (_) return v ? -_ : _;
    }
    return 0;
  });
}
function g1(e, t, n) {
  return n ? e.slice((t - 1) * n, t * n) : e;
}
function y1(e, t, n) {
  const o = e.find((i) => i.key === t), l = n ? e.slice() : [];
  return o ? o.desc ? l.filter((i) => i.key !== t) : n ? l.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...l, { key: t, desc: !1 }];
}
function b1(e, t) {
  const n = (l) => {
    let i = String(l ?? "");
    return typeof l != "number" && /^[\s\u0000-\u001f]*[=+\-@]/.test(i) && (i = "'" + i), '"' + i.replaceAll('"', '""') + '"';
  }, o = (l) => l.map(n).join(",");
  return "\uFEFF" + [
    o(t.map((l) => l.label)),
    ...e.map((l) => o(t.map((i) => l[i.key])))
  ].join(`\r
`);
}
function bi(e, t = {}) {
  const n = e.map((i) => i.key), o = (i) => Array.isArray(i) ? [...new Set(i.filter((r) => n.includes(r)))] : [], l = o(t == null ? void 0 : t.hidden);
  return {
    order: [.../* @__PURE__ */ new Set([...o(t == null ? void 0 : t.order), ...n])],
    hidden: l.length === n.length ? [] : l,
    pin: n.includes(t == null ? void 0 : t.pin) ? t.pin : null,
    widths: Object.fromEntries(
      e.map((i) => {
        var r;
        return [
          i.key,
          Math.min(
            600,
            Math.max(100, Number((r = t == null ? void 0 : t.widths) == null ? void 0 : r[i.key]) || i.width || 150)
          )
        ];
      })
    ),
    density: ["compact", "normal", "comfortable"].includes(t == null ? void 0 : t.density) ? t.density : "normal"
  };
}
const ho = ({ tone: e = "neutral", removeLabel: t }, { slots: n, emit: o }) => {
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
ho.props = ["tone", "removeLabel"];
ho.emits = ["remove"];
const il = ({ tone: e = "info", toast: t, dismissible: n }, { slots: o, emit: l }) => {
  var i;
  return pt(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (i = o.default) == null ? void 0 : i.call(o),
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
il.props = { tone: String, toast: Boolean, dismissible: Boolean };
il.emits = ["dismiss"];
const es = ({ skeleton: e, label: t = "در حال بارگذاری" }) => pt("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  pt("span", { class: e ? "ck-hidden" : "ck-spin" }),
  pt("span", { class: e ? "ck-hidden" : "" }, t)
]);
es.props = { skeleton: Boolean, label: String };
const Rp = ({ items: e, label: t = "مسیر صفحه" }) => pt(
  "nav",
  { "aria-label": t, class: "ck-path" },
  e.map(
    ({ text: n, href: o, onClick: l }, i) => i === e.length - 1 ? pt("span", { "aria-current": "page" }, n) : pt("a", { href: o, onClick: l }, n)
  )
);
Rp.props = ["items", "label"];
const ha = Object.freeze({
  edges: !0,
  locale: "fa",
  siblings: 1
}), _1 = {
  __name: "Pagination",
  props: /* @__PURE__ */ Tt({
    total: Number,
    edges: { type: Boolean, default: ha.edges },
    siblings: { type: Number, default: ha.siblings },
    label: { default: "صفحه‌بندی" },
    locale: { default: ha.locale }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Ut(e, "modelValue");
    return (n, o) => (C(), K(m(Z_), {
      page: t.value,
      "onUpdate:page": o[0] || (o[0] = (l) => t.value = l),
      total: e.total,
      "items-per-page": 1,
      "aria-label": e.label,
      "show-edges": !1,
      "sibling-count": e.siblings
    }, {
      default: T(() => [
        B(m(rw), { class: "ck-pages lab-pages" }, {
          default: T(({ items: l }) => [
            e.edges ? (C(), K(m(ew), {
              key: 0,
              "aria-label": "اول"
            }, {
              default: T(() => [...o[1] || (o[1] = [
                L("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  L("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
                ], -1)
              ])]),
              _: 1
            })) : ee("", !0),
            B(m(fw), { "aria-label": "قبلی" }, {
              default: T(() => [
                B(Me, { name: "chevron-left" })
              ]),
              _: 1
            }),
            (C(!0), F(fe, null, qe(l, (i, r) => (C(), F(fe, { key: r }, [
              i.type === "page" ? (C(), K(m(sw), {
                key: 0,
                value: i.value,
                "aria-label": "صفحهٔ " + i.value.toLocaleString(e.locale)
              }, {
                default: T(() => [
                  ye(G(i.value.toLocaleString(e.locale)), 1)
                ]),
                _: 2
              }, 1032, ["value", "aria-label"])) : (C(), K(m(Y_), {
                key: 1,
                index: r
              }, {
                default: T(() => [...o[2] || (o[2] = [
                  ye("…", -1)
                ])]),
                _: 1
              }, 8, ["index"]))
            ], 64))), 128)),
            B(m(cw), { "aria-label": "بعدی" }, {
              default: T(() => [
                B(Me, { name: "chevron-left" })
              ]),
              _: 1
            }),
            e.edges ? (C(), K(m(nw), {
              key: 1,
              "aria-label": "آخر"
            }, {
              default: T(() => [...o[3] || (o[3] = [
                L("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  L("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
                ], -1)
              ])]),
              _: 1
            })) : ee("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["page", "total", "aria-label", "sibling-count"]));
  }
}, w1 = ["role"], C1 = {
  "aria-hidden": "true",
  width: "100",
  height: "76",
  viewBox: "0 0 100 76",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": "2"
}, x1 = ["stroke"], k1 = {
  key: 0,
  d: "M69 40v7m0 5h.1"
}, S1 = {
  key: 1,
  d: "m79 56 10 10"
}, $p = {
  __name: "Empty",
  props: { title: String, error: Boolean },
  setup(e) {
    return (t, n) => (C(), F("div", {
      class: "lab-result",
      role: e.error ? "alert" : "status"
    }, [
      ae(t.$slots, "icon", {}, () => [
        (C(), F("svg", C1, [
          n[1] || (n[1] = Xd('<ellipse cx="49" cy="67" rx="38" ry="4" fill="var(--soft)"></ellipse><g stroke="var(--primary-text)"><path d="M22 20q0-5 5-5h13l6 7h27q5 0 5 5v30H22Z" fill="var(--primary-soft)"></path><rect x="30" y="12" width="37" height="41" rx="4" fill="var(--bg)" transform="rotate(-7 49 32)"></rect><path d="m38 23 19-2m-18 9 12-1" opacity=".6"></path><path d="M16 36q-1-4 4-4h52q4 0 5 4l4 24H25q-4 0-5-4Z" fill="var(--primary-soft)"></path></g><path d="M12 16h8m-4-4v8m62-8 3-4m3 11 5-1" stroke="var(--accent)"></path>', 3)),
          L("g", {
            stroke: e.error ? "var(--danger-text)" : "var(--primary-text)",
            "stroke-width": "3"
          }, [
            n[0] || (n[0] = L("circle", {
              cx: "69",
              cy: "46",
              r: "13",
              fill: "var(--bg)"
            }, null, -1)),
            e.error ? (C(), F("path", k1)) : (C(), F("path", S1))
          ], 8, x1)
        ]))
      ]),
      L("strong", null, G(e.title), 1),
      ae(t.$slots, "default")
    ], 8, w1));
  }
}, ti = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [o, l] of t)
    n[o] = l;
  return n;
}, E1 = ["name", "id", "aria-label", "placeholder", "onKeydown"], O1 = ["aria-label"], A1 = {
  __name: "SearchBox",
  props: /* @__PURE__ */ Tt({
    label: { default: "جست‌وجو" },
    clearLabel: String,
    placeholder: String,
    name: String,
    inputId: String,
    icon: { default: !0 },
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = Ut(e, "modelValue"), o = q(n.value), l = q();
    let i;
    pe(n, (c) => {
      clearTimeout(i), o.value = c;
    });
    function r() {
      clearTimeout(i), n.value = o.value;
    }
    function a() {
      o.value = "", r();
    }
    function s() {
      clearTimeout(i), i = setTimeout(r, t.delay);
    }
    return _t(() => clearTimeout(i)), (c, u) => (C(), F("div", {
      class: "ck-search ck-search-field",
      onClick: u[2] || (u[2] = (d) => l.value.focus())
    }, [
      ae(c.$slots, "default", {}, () => [
        e.icon ? (C(), K(Me, {
          key: 0,
          name: "search",
          size: 17
        })) : ee("", !0)
      ], !0),
      Ot(L("input", {
        ref_key: "field",
        ref: l,
        name: e.name,
        id: e.inputId,
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": u[0] || (u[0] = (d) => o.value = d),
        "aria-label": e.label,
        placeholder: e.placeholder || e.label,
        onInput: s,
        onKeydown: [
          ut(We(r, ["prevent"]), ["enter"]),
          ut(We(a, ["prevent"]), ["esc"])
        ]
      }, null, 40, E1), [
        [yo, o.value]
      ]),
      e.clearLabel && o.value ? (C(), F("button", {
        key: 0,
        type: "button",
        class: "clear-query",
        "aria-label": e.clearLabel,
        onClick: u[1] || (u[1] = (d) => {
          a(), l.value.focus();
        })
      }, [...u[3] || (u[3] = [
        L("svg", {
          "aria-hidden": "true",
          width: "16",
          height: "16",
          viewBox: "0 0 16 16"
        }, [
          L("path", {
            d: "M4 4l8 8m0-8-8 8",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round"
          })
        ], -1)
      ])], 8, O1)) : ee("", !0)
    ]));
  }
}, Fp = /* @__PURE__ */ ti(A1, [["__scopeId", "data-v-e9a12138"]]), ma = Object.freeze({
  tone: "primary",
  variant: "solid",
  size: "md",
  state: "normal"
}), T1 = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], P1 = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Ze = {
  __name: "Button",
  props: {
    type: { default: "button" },
    tone: { default: ma.tone },
    variant: { default: ma.variant },
    size: { default: ma.size },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, n) => (C(), F("button", {
      type: e.type,
      class: it(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (C(), F("span", P1)) : ae(t.$slots, "icon", { key: 1 }),
      ae(t.$slots, "default")
    ], 10, T1));
  }
}, _i = Object.freeze({
  drawer: !1,
  header: !0,
  close: !0,
  footer: !0
}), I1 = {
  key: 0,
  class: "dialog-head"
}, R1 = { class: "dialog-body" }, $1 = {
  key: 2,
  class: "dialog-actions"
}, rl = {
  __name: "Overlay",
  props: /* @__PURE__ */ Tt({
    title: String,
    drawer: { type: Boolean, default: _i.drawer },
    header: { type: Boolean, default: _i.header },
    close: { type: Boolean, default: _i.close },
    footer: { type: Boolean, default: _i.footer },
    label: { type: String, default: "پنجره" }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Ut(e, "modelValue");
    let n;
    function o() {
      n = document.activeElement;
    }
    function l(i) {
      n != null && n.isConnected && (i.preventDefault(), n.focus());
    }
    return (i, r) => (C(), K(m(Vy), {
      open: t.value,
      "onUpdate:open": r[0] || (r[0] = (a) => t.value = a)
    }, {
      default: T(() => [
        B(m(yb), null, {
          default: T(() => [
            B(m(hb), { class: "lab-mask" }),
            B(m(db), {
              class: it(["lab-dialog", { "lab-drawer": e.drawer }]),
              "aria-describedby": void 0,
              onOpenAutoFocus: o,
              onCloseAutoFocus: l
            }, {
              default: T(() => [
                e.header && (e.title || e.close) ? (C(), F("div", I1, [
                  e.title ? (C(), K(m(ic), { key: 0 }, {
                    default: T(() => [
                      ye(G(e.title), 1)
                    ]),
                    _: 1
                  })) : ee("", !0),
                  e.close ? (C(), K(m(Ny), {
                    key: 1,
                    "aria-label": "بستن"
                  }, {
                    default: T(() => [...r[1] || (r[1] = [
                      ye("×", -1)
                    ])]),
                    _: 1
                  })) : ee("", !0)
                ])) : ee("", !0),
                !e.header || !e.title ? (C(), K(m(ic), {
                  key: 1,
                  class: "dialog-hidden"
                }, {
                  default: T(() => [
                    ye(G(e.label), 1)
                  ]),
                  _: 1
                })) : ee("", !0),
                L("div", R1, [
                  ae(i.$slots, "default")
                ]),
                e.footer && i.$slots.footer ? (C(), F("div", $1, [
                  ae(i.$slots, "footer")
                ])) : ee("", !0)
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
}, F1 = { class: "lab-choice" }, M1 = { key: 0 }, Xo = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ Tt({ kind: String, mixed: Boolean }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Ut(e, "modelValue");
    return (n, o) => (C(), F("label", F1, [
      e.kind === "switch" ? (C(), K(m(kw), ke({
        key: 0,
        modelValue: t.value,
        "onUpdate:modelValue": o[0] || (o[0] = (l) => t.value = l)
      }, n.$attrs), {
        default: T(() => [
          B(m(Ew))
        ]),
        _: 1
      }, 16, ["modelValue"])) : (C(), K(m(Ep), ke({ key: 1 }, n.$attrs, {
        "model-value": e.mixed ? "indeterminate" : t.value,
        "onUpdate:modelValue": o[1] || (o[1] = (l) => t.value = l)
      }), {
        default: T(() => [
          B(m(Op), null, {
            default: T(() => [
              e.mixed ? (C(), F("span", M1, "−")) : (C(), K(Me, {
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
}), D1 = Object.freeze({ calendar: "persian" }), Qn = 864e5, q1 = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), V1 = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), Lo = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function jr(e) {
  const {
    month: t,
    day: n,
    year: o
  } = Object.fromEntries(
    q1.formatToParts(e * Qn).map((l) => [l.type, Number(l.value)])
  );
  return { year: o, month: t, date: n };
}
const ts = (e) => new Date(e * Qn).toISOString().slice(0, 10), wi = (e) => Date.parse(e + "T00:00:00Z") / Qn;
function ga() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / Qn;
}
function L1(e) {
  const { year: t, month: n, date: o } = jr(e);
  return Lo(
    [t, String(n).padStart(2, "0"), String(o).padStart(2, "0")].join(
      "/"
    )
  );
}
function Ur(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / Qn;
  return n - jr(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const kc = Ur(1200), Sc = Ur(1600) - 1, ya = (e) => (e % 7 + 12) % 7;
function Mp(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function N1(e) {
  const t = Mp(e);
  if (!t) return null;
  const [n, o, l] = t;
  if (n < 1200 || n > 1599 || o < 1 || o > 12 || l < 1 || l > 31) return null;
  const i = Ur(n, o) + l - 1;
  return jr(i).month === o ? i : null;
}
const B1 = { months: V1, parts: jr, start: Ur, display: L1, parse: N1 }, Dp = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * Qn);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / Qn;
  },
  display(e) {
    return Lo(ts(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = Mp(e);
    if (!t) return null;
    const [n, o, l] = t;
    if (n < 1e3 || o < 1 || o > 12 || l < 1 || l > 31) return null;
    const i = Date.UTC(n, o - 1, l) / Qn;
    return Dp.parts(i).month === o ? i : null;
  }
}, j1 = { class: "ck-field" }, U1 = ["for"], H1 = { class: "ck-date" }, K1 = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], z1 = ["aria-label", "disabled"], W1 = ["id"], G1 = ["aria-label"], Y1 = { class: "between" }, X1 = { class: "ck-month" }, J1 = ["disabled"], Z1 = ["value"], Q1 = ["value", "disabled"], eC = ["value"], tC = ["value"], nC = ["disabled"], oC = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], lC = { class: "ck-actions" }, iC = ["disabled"], Ec = {
  __name: "DatePicker",
  props: /* @__PURE__ */ Tt({
    label: { default: "تاریخ" },
    calendar: { default: D1.calendar },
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
    const t = e, n = I(
      () => t.calendar === "gregory" ? Dp : B1
    ), o = (M) => n.value.parts(M), l = (M, ne) => n.value.start(M, ne), i = (M) => n.value.display(M), r = (M) => n.value.parse(M), a = I(() => n.value.months), s = Ut(e, "modelValue"), c = Gl(), u = q(), d = q(), h = q(""), p = q(""), v = q(ga()), y = q(ga()), w = I(
      () => t.min ? Math.max(kc, wi(t.min)) : kc
    ), _ = I(
      () => t.max ? Math.min(Sc, wi(t.max)) : Sc
    ), b = I(() => s.value ? wi(s.value) : null), f = I(() => o(v.value)), g = I(() => l(f.value.year, f.value.month)), S = I(
      () => f.value.month === 12 ? l(f.value.year + 1) : l(f.value.year, f.value.month + 1)
    ), O = I(
      () => Array.from(
        { length: Math.max(0, o(_.value).year - o(w.value).year + 1) },
        (M, ne) => o(w.value).year + ne
      )
    );
    function R(M) {
      return M >= w.value && M <= _.value;
    }
    function V(M = "") {
      var ne;
      p.value = M, (ne = d.value) == null || ne.setCustomValidity(M);
    }
    function x(M) {
      V(
        M == null ? h.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : R(M) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    pe(
      [s, d, n],
      ([M]) => {
        const ne = M ? wi(M) : null;
        h.value = ne === null ? "" : Number.isFinite(ne) ? i(ne) : M, M ? x(ne) : V();
      },
      { immediate: !0 }
    ), pe([w, _], () => x(r(h.value)));
    function E() {
      const M = r(h.value);
      x(M), p.value || (s.value = M === null ? "" : ts(M), M !== null && (h.value = i(M)));
    }
    function A(M) {
      R(M) && (s.value = ts(M), h.value = i(M), V(), u.value.close());
    }
    function $() {
      h.value = "", s.value = "", V(), u.value.close(), d.value.focus();
    }
    function U(M, ne = !0) {
      v.value = Math.max(w.value, Math.min(_.value, M)), ne && Ke(() => {
        var N;
        return (N = u.value.querySelector('[tabindex="0"]')) == null ? void 0 : N.focus();
      });
    }
    function J() {
      y.value = ga(), u.value.showModal(), U(Number.isFinite(b.value) ? b.value : y.value);
    }
    function X(M, ne, N = !1) {
      const Z = ne === 12 ? l(M + 1) : l(M, ne + 1);
      U(Math.min(l(M, ne) + f.value.date - 1, Z - 1), N);
    }
    function H(M, ne = !1) {
      const { year: N, month: Z } = o(M > 0 ? S.value : g.value - 1);
      X(N, Z, ne);
    }
    function j(M) {
      const ne = v.value, N = getComputedStyle(u.value).direction === "rtl", Z = {
        ArrowLeft: N ? 1 : -1,
        ArrowRight: N ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -ya(ne),
        End: 6 - ya(ne)
      }[M.key];
      if (Z !== void 0) U(ne + Z);
      else if (["PageUp", "PageDown"].includes(M.key)) {
        const W = M.key === "PageUp" ? -1 : 1;
        M.shiftKey ? X(f.value.year + W, f.value.month, !0) : H(W, !0);
      } else return;
      M.preventDefault();
    }
    return (M, ne) => (C(), F("div", j1, [
      L("label", { for: m(c) }, G(e.label), 9, U1),
      L("div", H1, [
        Ot(L("input", {
          ref_key: "input",
          ref: d,
          id: m(c),
          "onUpdate:modelValue": ne[0] || (ne[0] = (N) => h.value = N),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!p.value,
          "aria-describedby": m(c) + "hint",
          onInput: ne[1] || (ne[1] = (N) => V()),
          onInvalid: ne[2] || (ne[2] = (N) => x(r(h.value))),
          onBlur: E,
          onKeydown: [
            ut(We(E, ["prevent"]), ["enter"]),
            ut(We(J, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, K1), [
          [yo, h.value]
        ]),
        L("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || w.value > _.value,
          onClick: J
        }, [...ne[10] || (ne[10] = [
          L("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            L("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            L("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, z1)
      ]),
      L("small", {
        id: m(c) + "hint",
        "aria-live": "polite",
        class: it({ "ck-error": p.value })
      }, G(p.value || "سال / ماه / روز"), 11, W1),
      L("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: u,
        "aria-label": "انتخاب " + e.label,
        onClick: ne[9] || (ne[9] = We((N) => u.value.close(), ["self"]))
      }, [
        L("div", null, [
          L("div", Y1, [
            L("strong", null, G(e.label), 1),
            L("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: ne[3] || (ne[3] = (N) => u.value.close())
            }, " × ")
          ]),
          L("div", X1, [
            L("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: g.value <= w.value,
              onClick: ne[4] || (ne[4] = (N) => H(-1))
            }, " ‹ ", 8, J1),
            B(Yo, null, {
              default: T(() => [
                L("select", {
                  "aria-label": "ماه",
                  value: f.value.month,
                  onChange: ne[5] || (ne[5] = (N) => X(f.value.year, +N.target.value))
                }, [
                  (C(!0), F(fe, null, qe(a.value, (N, Z) => (C(), F("option", {
                    key: N,
                    value: Z + 1,
                    disabled: Z + 1 < (f.value.year === o(w.value).year ? o(w.value).month : 1) || Z + 1 > (f.value.year === o(_.value).year ? o(_.value).month : 12)
                  }, G(N), 9, Q1))), 128))
                ], 40, Z1)
              ]),
              _: 1
            }),
            B(Yo, null, {
              default: T(() => [
                L("select", {
                  "aria-label": "سال",
                  value: f.value.year,
                  onChange: ne[6] || (ne[6] = (N) => X(+N.target.value, f.value.month))
                }, [
                  (C(!0), F(fe, null, qe(O.value, (N) => (C(), F("option", {
                    key: N,
                    value: N
                  }, G(m(Lo)(N)), 9, tC))), 128))
                ], 40, eC)
              ]),
              _: 1
            }),
            L("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: S.value > _.value,
              onClick: ne[7] || (ne[7] = (N) => H(1))
            }, " › ", 8, nC)
          ]),
          L("div", {
            class: "ck-grid",
            onKeydown: j
          }, [
            (C(), F(fe, null, qe(["ش", "ی", "د", "س", "چ", "پ", "ج"], (N) => L("small", { key: N }, G(N), 1)), 64)),
            (C(!0), F(fe, null, qe(m(ya)(g.value), (N) => (C(), F("span", {
              key: "pad" + N
            }))), 128)),
            (C(!0), F(fe, null, qe(S.value - g.value, (N) => (C(), F("button", {
              type: "button",
              key: N,
              "aria-label": m(Lo)(N) + " " + a.value[f.value.month - 1] + " " + m(Lo)(f.value.year),
              tabindex: g.value + N - 1 === v.value ? 0 : -1,
              disabled: !R(g.value + N - 1),
              "aria-current": g.value + N - 1 === y.value ? "date" : void 0,
              "aria-pressed": g.value + N - 1 === b.value,
              onClick: (Z) => A(g.value + N - 1)
            }, G(m(Lo)(N)), 9, oC))), 128))
          ], 32),
          L("div", lC, [
            L("button", {
              type: "button",
              disabled: !R(y.value),
              onClick: ne[8] || (ne[8] = (N) => A(y.value))
            }, " امروز", 8, iC),
            e.required ? ee("", !0) : (C(), F("button", {
              key: 0,
              type: "button",
              onClick: $
            }, " پاک کردن "))
          ])
        ])
      ], 8, G1)
    ]));
  }
}, rC = { class: "ck-field" }, aC = ["aria-required", "id", "aria-describedby", "aria-invalid"], sC = ["value"], uC = ["aria-required", "id", "aria-describedby", "aria-invalid"], cC = ["aria-required", "id", "aria-describedby", "aria-invalid"], dC = ["id", "role"], fC = { key: 1 }, Gt = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ Tt({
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
    const t = Ut(e, "modelValue"), n = Gl();
    return (o, l) => (C(), F("div", rC, [
      B(m(B_), { for: m(n) }, {
        default: T(() => [
          ye(G(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (C(), K(Yo, { key: 0 }, {
        default: T(() => [
          Ot(L("select", ke(o.$attrs, {
            "aria-required": !!o.$attrs.required || o.$attrs.required === "",
            id: m(n),
            "onUpdate:modelValue": l[0] || (l[0] = (i) => t.value = i),
            "aria-describedby": m(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (C(!0), F(fe, null, qe(e.options, (i) => (C(), F("option", {
              key: i,
              value: i
            }, G(i), 9, sC))), 128))
          ], 16, aC), [
            [Go, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? Ot((C(), F("textarea", ke({ key: 1 }, o.$attrs, {
        "aria-required": !!o.$attrs.required || o.$attrs.required === "",
        id: m(n),
        "onUpdate:modelValue": l[1] || (l[1] = (i) => t.value = i),
        "aria-describedby": m(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, uC)), [
        [yo, t.value]
      ]) : Ot((C(), F("input", ke({ key: 2 }, o.$attrs, {
        "aria-required": !!o.$attrs.required || o.$attrs.required === "",
        id: m(n),
        "onUpdate:modelValue": l[2] || (l[2] = (i) => t.value = i),
        "aria-describedby": m(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, cC)), [
        [Is, t.value]
      ]),
      ae(o.$slots, "action", { id: m(n) }),
      Ot(L("small", {
        id: m(n) + "-hint",
        class: it({ "ck-error": e.error }),
        role: e.error ? "alert" : e.help ? "status" : void 0
      }, [
        !e.error && e.help ? ae(o.$slots, "hintIcon", { key: 0 }) : ee("", !0),
        ye(G(e.error || e.help), 1),
        e.counter && !e.error && o.$attrs.maxlength ? (C(), F("span", fC, G(String(t.value ?? "").length) + " از " + G(o.$attrs.maxlength) + " نویسه", 1)) : ee("", !0)
      ], 10, dC), [
        [qt, e.error || e.help || e.counter]
      ])
    ]));
  }
}), pC = { key: 0 }, vC = { key: 1 }, hC = { class: "row" }, mC = {
  __name: "TableFilters",
  props: /* @__PURE__ */ Tt({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ Tt(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, o = Ut(e, "modelValue"), l = t, i = q({});
    pe(o, (a) => {
      a && (i.value = Object.fromEntries(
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
    function r() {
      const a = {};
      for (const [s, c] of Object.entries(i.value))
        c != null && (typeof c == "object" ? Object.values(c).some((u) => u != null && u !== "") : String(c).trim()) && (a[s] = c);
      l("apply", a), o.value = !1;
    }
    return (a, s) => (C(), K(rl, {
      modelValue: o.value,
      "onUpdate:modelValue": s[1] || (s[1] = (c) => o.value = c),
      drawer: "",
      title: "فیلتر ستون‌ها"
    }, {
      default: T(() => [
        o.value ? (C(), F("form", {
          key: 0,
          class: "lab-filter",
          onSubmit: We(r, ["prevent"])
        }, [
          (C(!0), F(fe, null, qe(e.columns, (c) => (C(), F(fe, {
            key: c.key
          }, [
            c.options ? (C(), F("div", pC, [
              B(eu, {
                "show-label": "",
                modelValue: i.value[c.key],
                "onUpdate:modelValue": (u) => i.value[c.key] = u,
                label: c.label,
                options: c.options,
                searchable: "",
                multiple: "",
                grouped: !1,
                clearable: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])
            ])) : c.type === "date" || c.type === "number" ? (C(), F("fieldset", vC, [
              L("legend", null, G(c.label), 1),
              c.type === "date" ? (C(), F(fe, { key: 0 }, [
                B(Ec, {
                  label: "از تاریخ",
                  modelValue: i.value[c.key].min,
                  "onUpdate:modelValue": (u) => i.value[c.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                B(Ec, {
                  label: "تا تاریخ",
                  min: i.value[c.key].min,
                  modelValue: i.value[c.key].max,
                  "onUpdate:modelValue": (u) => i.value[c.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (C(), F(fe, { key: 1 }, [
                B(Gt, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: i.value[c.key].min,
                  "onUpdate:modelValue": (u) => i.value[c.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                B(Gt, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: i.value[c.key].min,
                  modelValue: i.value[c.key].max,
                  "onUpdate:modelValue": (u) => i.value[c.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (C(), K(Gt, {
              key: 2,
              label: c.label,
              modelValue: i.value[c.key],
              "onUpdate:modelValue": (u) => i.value[c.key] = u
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          L("div", hC, [
            B(Ze, {
              type: "submit",
              variant: "soft",
              tone: "primary"
            }, {
              default: T(() => [...s[2] || (s[2] = [
                ye("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            B(Ze, {
              variant: "soft",
              tone: "neutral",
              onClick: s[0] || (s[0] = (c) => {
                l("apply", {}), o.value = !1;
              })
            }, {
              default: T(() => [...s[3] || (s[3] = [
                ye("پاک کردن همه", -1)
              ])]),
              _: 1
            })
          ])
        ], 32)) : ee("", !0)
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}, gC = ["data-view", "data-density"], yC = { class: "dt-head" }, bC = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, _C = ["title", "aria-label", "aria-pressed", "onClick"], wC = {
  key: 0,
  class: "dt-tools dt-primary"
}, CC = ["value"], xC = { key: 0 }, kC = ["aria-expanded"], SC = { class: "lab-layout" }, EC = { key: 0 }, OC = { key: 1 }, AC = { key: 1 }, TC = ["disabled", "aria-pressed", "onClick"], PC = ["disabled", "aria-label", "onClick"], IC = ["disabled", "aria-label", "onClick"], RC = { key: 3 }, $C = { class: "layout-actions" }, FC = {
  key: 3,
  class: "dt-tools"
}, MC = ["onClick"], DC = {
  key: 4,
  class: "dt-tools dt-selection"
}, qC = {
  key: 5,
  class: "dt-cardtools"
}, VC = { key: 0 }, LC = ["disabled", "checked", "indeterminate"], NC = ["onClick"], BC = {
  key: 6,
  class: "dt-records"
}, jC = ["onClick"], UC = { class: "dt-record-top" }, HC = ["type", "name", "aria-label", "checked", "onChange"], KC = { class: "dt-record-title" }, zC = {
  key: 2,
  class: "record-actions"
}, WC = ["aria-expanded", "onClick"], GC = {
  key: 1,
  class: "dt-description"
}, YC = ["aria-label", "aria-busy"], XC = ["aria-label"], JC = {
  key: 0,
  style: { width: "48px" }
}, ZC = {
  key: 1,
  style: { width: "48px" }
}, QC = {
  key: 0,
  scope: "col"
}, ex = ["disabled", "checked", "indeterminate"], tx = {
  key: 1,
  class: "ck-hidden"
}, nx = {
  key: 1,
  scope: "col"
}, ox = ["aria-sort"], lx = ["onClick", "title"], ix = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], rx = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, ax = { key: 0 }, sx = ["onClick"], ux = { key: 0 }, cx = ["type", "name", "aria-label", "checked", "onChange"], dx = { key: 1 }, fx = ["aria-label", "aria-expanded", "onClick"], px = {
  key: 2,
  class: "dt-actions"
}, vx = { class: "record-actions" }, hx = { key: 0 }, mx = ["colspan"], gx = { class: "dt-message" }, yx = {
  key: 9,
  class: "dt-message"
}, bx = {
  key: 10,
  class: "dt-message"
}, _x = {
  key: 11,
  class: "dt-foot"
}, wx = {
  key: 0,
  class: "page-size"
}, Cx = ["value"], xx = { "aria-live": "polite" }, qp = {
  __name: "DataTable",
  props: /* @__PURE__ */ Tt({
    toolVariant: { type: String, default: "soft" },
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
  emits: /* @__PURE__ */ Tt(["open", "retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const n = Cd(), o = e, l = t;
    function i(le, te) {
      var D;
      !le.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((D = window.getSelection()) != null && D.toString()) && l("open", te);
    }
    const r = Ut(e, "selected"), a = I(() => ({
      ...l1,
      ...o.features
    })), s = q(!1), c = Gl(), u = q(1), d = q(o.sizes[0]), h = q(""), p = q({}), v = q([]), y = q(/* @__PURE__ */ new Set()), w = q(!1), _ = q(!1), b = st({ rows: [], total: 0 }), f = q(!1), g = q(!1), S = q(0), O = I(() => o.loading || f.value), R = I(
      () => o.error || (g.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), V = (le) => le.toLocaleString(o.locale), x = (le) => le[o.rowKey], E = I(
      () => o.columns.filter((le) => le.filterable !== !1)
    ), A = I((le) => {
      const te = {
        locale: o.locale,
        search: a.value.search ? h.value : "",
        sort: a.value.sort ? v.value : [],
        filters: a.value.filters ? { ...p.value } : {}
      };
      return le && le.search === te.search && le.locale === te.locale && JSON.stringify(le.sort) === JSON.stringify(te.sort) && JSON.stringify(le.filters) === JSON.stringify(te.filters) ? le : te;
    }), $ = I(() => [...o.sizes].sort((le, te) => le - te)), U = I(() => a.value.pagination ? d.value : 0);
    pe(
      [A, U],
      () => {
        u.value = 1, y.value.clear();
      },
      { flush: "sync" }
    ), pe(
      () => o.sizes,
      (le) => {
        le.includes(d.value) || (d.value = le[0]);
      }
    ), pe(
      () => a.value.selection,
      () => r.value = []
    ), pe(
      () => a.value.multiSort,
      (le) => {
        le || (v.value = v.value.slice(0, 1));
      }
    );
    const J = I(
      () => o.loadPage ? b.value.rows : m1(o.rows, o.columns, A.value)
    ), X = I(
      () => o.loadPage ? b.value.total : J.value.length
    ), H = I(
      () => U.value ? Math.max(1, Math.ceil(X.value / U.value)) : 1
    );
    pe([u], () => y.value.clear()), pe(H, (le) => {
      u.value > le && (u.value = le);
    });
    const j = I(
      () => o.loadPage ? J.value : g1(J.value, u.value, U.value)
    );
    pe(j, (le) => l("visible", le), { immediate: !0 }), pe(
      [() => o.loadPage, A, u, U, S],
      async ([le, te, D, Oe], Ct, gl) => {
        if (f.value = !1, g.value = !1, !le) return;
        const lo = new AbortController();
        gl(() => lo.abort()), f.value = !0;
        try {
          const io = await le(
            {
              ...te,
              sort: JSON.parse(JSON.stringify(te.sort)),
              filters: JSON.parse(JSON.stringify(te.filters)),
              page: D,
              size: Oe
            },
            lo.signal
          );
          if (lo.signal.aborted) return;
          if (!Array.isArray(io.rows) || !Number.isSafeInteger(io.total) || io.total < 0)
            throw Error("Invalid page");
          b.value = io, l("loaded", io.total);
        } catch (io) {
          lo.signal.aborted || (g.value = !0, l("load-error", io));
        } finally {
          lo.signal.aborted || (f.value = !1);
        }
      },
      { immediate: !0 }
    );
    function M() {
      S.value++, l("retry");
    }
    const ne = I(() => new Set(r.value)), N = I(
      () => j.value.filter((le) => ne.value.has(x(le))).length
    );
    function Z(le) {
      const te = new Set(r.value);
      for (const D of j.value)
        le ? te.add(x(D)) : te.delete(x(D));
      r.value = [...te];
    }
    function W(le, te) {
      const D = x(le);
      r.value = a.value.selection === "single" ? [D] : te ? [...r.value, D] : r.value.filter((Oe) => Oe !== D);
    }
    function $e(le) {
      y.value.has(le) ? y.value.delete(le) : y.value.add(le);
    }
    const De = I(
      () => o.storageKey && a.value.persist ? "ck:table:1:" + o.storageKey : null
    ), Ae = q(!0);
    function He() {
      try {
        return De.value ? JSON.parse(localStorage.getItem(De.value)) : null;
      } catch {
        return Ae.value = !1, null;
      }
    }
    const Ce = He();
    o.sizes.includes(Ce == null ? void 0 : Ce.size) && (d.value = Ce.size);
    const be = q(bi(o.columns, Ce));
    pe(De, () => {
      Ae.value = !0;
      const le = He();
      be.value = bi(o.columns, le), d.value = o.sizes.includes(le == null ? void 0 : le.size) ? le.size : o.sizes[0];
    }), pe(
      () => o.columns,
      (le) => be.value = bi(le, be.value)
    );
    const Ie = q(!1);
    pe(
      [be, d, Ie],
      ([le, te, D]) => {
        if (De.value && !D)
          try {
            localStorage.setItem(De.value, JSON.stringify({ ...le, size: te })), Ae.value = !0;
          } catch {
            Ae.value = !1;
          }
      },
      { deep: !0 }
    );
    const ot = I(
      () => ["density", "hide", "reorder", "pin"].some((le) => a.value[le])
    ), ze = I(() => new Map(o.columns.map((le) => [le.key, le]))), je = I(() => a.value.pin ? be.value.pin : null), k = I(() => (a.value.reorder ? be.value.order : [...ze.value.keys()]).filter((te) => !a.value.hide || !be.value.hidden.includes(te)).map((te) => ze.value.get(te)).sort((te, D) => +(D.key === je.value) - +(te.key === je.value))), P = I(() => k.value.map((le) => le.key)), z = I(() => a.value.csv || a.value.sort && a.value.multiSort && !n.sortTools), oe = I(
      () => +!!a.value.selection + +!!a.value.details + +!!a.value.actions
    ), Q = I(() => {
      const le = a.value.reorder ? be.value.order : [...ze.value.keys()];
      return je.value ? [je.value, ...le.filter((te) => te !== je.value)] : le;
    });
    function ie(le, te) {
      const D = [...Q.value];
      !D[le + te] || D[le] === je.value || D[le + te] === je.value || (D.splice(le + te, 0, ...D.splice(le, 1)), be.value.order = D);
    }
    function ve(le) {
      le.some((te) => ze.value.has(te)) && (be.value.hidden = be.value.order.filter((te) => !le.includes(te)), be.value.hidden.includes(je.value) && (be.value.pin = null));
    }
    function ce() {
      be.value = bi(o.columns), d.value = o.sizes[0];
    }
    function ue(le) {
      return a.value.resize ? be.value.widths[le.key] : le.width || 150;
    }
    function se(le, te) {
      be.value.widths[le.key] = Math.max(100, Math.min(600, te));
    }
    function xe(le) {
      return getComputedStyle(le).direction === "rtl";
    }
    function me(le, te) {
      const D = le.currentTarget, Oe = xe(D) ? -1 : 1, Ct = ue(te), gl = le.clientX;
      D.setPointerCapture(le.pointerId), Ie.value = !0, D.onpointermove = (lo) => se(te, Ct + Oe * (lo.clientX - gl)), D.onlostpointercapture = () => {
        D.onpointermove = null, Ie.value = !1;
      };
    }
    function _e(le) {
      return A.value.sort.find((te) => te.key === le.key);
    }
    function Y() {
      v.value = [];
    }
    function re(le, te) {
      v.value = y1(
        v.value,
        le.key,
        a.value.multiSort && (te.shiftKey || s.value)
      );
    }
    function de() {
      const le = b1(
        o.loadPage ? j.value : J.value,
        k.value.filter((D) => D.exportable !== !1)
      ), te = document.createElement("a");
      te.href = URL.createObjectURL(
        new Blob([le], { type: "text/csv;charset=utf-8" })
      ), te.download = o.title + ".csv", te.click(), setTimeout(() => URL.revokeObjectURL(te.href), 1e3);
    }
    const ge = q(), Ee = q(1 / 0), Re = q(""), Le = q(!1), Be = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, ht = I(() => k.value.reduce(
      (le, te) => le + ue(te),
      oe.value * 48 + (a.value.actions ? o.actionWidth - 48 : 0)
    )), Ht = I(
      () => o.views.length === 1 && o.views[0] === "table" ? Ee.value < Math.min(ht.value, 768) && !a.value.details : Ee.value < 580 && o.views.includes("cards")
    ), Je = I(
      () => o.views.includes(Re.value) ? Re.value : Ht.value ? "cards" : o.views[0] || "table"
    );
    let ct;
    Ne(() => {
      o.views.includes("table") && (ct = new ResizeObserver(
        ([le]) => Ee.value = le.contentRect.width
      ), ct.observe(ge.value));
    }), _t(() => ct == null ? void 0 : ct.disconnect());
    const Kt = I(() => o.imageKey && a.value.images !== !1), wt = q("");
    return (le, te) => (C(), F("section", {
      ref_key: "host",
      ref: ge,
      class: it(["dt", { "dt-more": Le.value }]),
      "data-view": Je.value,
      "data-density": a.value.density ? be.value.density : "normal"
    }, [
      L("div", yC, [
        L("h2", null, G(e.title), 1),
        e.views.length > 1 ? (C(), F("div", bC, [
          (C(!0), F(fe, null, qe(e.views, (D) => (C(), F("button", {
            type: "button",
            key: D,
            title: Be[D][0],
            "aria-label": Be[D][0],
            "aria-pressed": Je.value === D,
            onClick: (Oe) => Re.value = D
          }, [
            B(Me, {
              name: Be[D][1],
              size: 17
            }, null, 8, ["name"]),
            L("span", null, G(Be[D][0]), 1)
          ], 8, _C))), 128))
        ])) : ee("", !0),
        a.value.sort && a.value.multiSort && Je.value === "table" ? ae(le.$slots, "sortTools", {
          key: 1,
          clear: Y,
          orders: A.value.sort
        }) : ee("", !0),
        ae(le.$slots, "toolbar")
      ]),
      a.value.search || a.value.filters || ot.value || a.value.csv || a.value.sort && (a.value.multiSort || Je.value !== "table") ? (C(), F("div", wC, [
        a.value.search ? (C(), K(Fp, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: h.value,
          "onUpdate:modelValue": te[0] || (te[0] = (D) => h.value = D),
          label: "جست‌وجو در " + e.title
        }, null, 8, ["clear-label", "delay", "modelValue", "label"])) : ee("", !0),
        Je.value !== "table" && a.value.sort ? (C(), K(Yo, {
          key: 1,
          class: "dt-sort"
        }, {
          default: T(() => [
            Ot(L("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": te[1] || (te[1] = (D) => wt.value = D),
              onChange: te[2] || (te[2] = (D) => {
                wt.value ? re(ze.value.get(wt.value), D) : v.value = [], wt.value = "";
              })
            }, [
              te[18] || (te[18] = L("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (C(!0), F(fe, null, qe(k.value.filter((D) => D.sortable !== !1), (D) => (C(), F("option", {
                key: D.key,
                value: D.key
              }, G(D.label) + " " + G(_e(D) ? _e(D).desc ? "↓" : "↑" : ""), 9, CC))), 128))
            ], 544), [
              [Go, wt.value]
            ])
          ]),
          _: 1
        })) : ee("", !0),
        a.value.filters ? (C(), K(Ze, {
          key: 2,
          class: "grid-filter",
          size: "sm",
          variant: e.toolVariant,
          "aria-expanded": _.value,
          onClick: te[3] || (te[3] = (D) => {
            _.value = !_.value, w.value = !1, Le.value = !1;
          })
        }, {
          default: T(() => [
            B(Me, {
              name: "funnel",
              size: 16
            }),
            te[19] || (te[19] = ye("فیلتر ", -1)),
            Object.keys(p.value).length ? (C(), F("span", xC, G(V(Object.keys(p.value).length)), 1)) : ee("", !0)
          ]),
          _: 1
        }, 8, ["variant", "aria-expanded"])) : ee("", !0),
        z.value ? (C(), F("button", {
          key: 3,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": Le.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: te[4] || (te[4] = (D) => {
            Le.value = !Le.value, w.value = !1, _.value = !1;
          })
        }, [
          B(Me, { name: "ellipsis" })
        ], 8, kC)) : ee("", !0),
        a.value.sort && a.value.multiSort && !le.$slots.sortTools ? Ot((C(), K(Ze, {
          key: 4,
          class: "dt-extra",
          "aria-pressed": s.value,
          size: "sm",
          variant: s.value ? "soft" : "outline",
          onClick: te[5] || (te[5] = (D) => s.value = !s.value)
        }, {
          default: T(() => [
            B(Me, {
              name: "list-filter",
              size: 16
            }),
            te[20] || (te[20] = ye("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [qt, Le.value]
        ]) : ee("", !0),
        ot.value ? Ot((C(), K(Ze, {
          key: 5,
          class: it({ "dt-extra": z.value }),
          size: "sm",
          variant: e.toolVariant,
          "aria-expanded": w.value,
          onClick: te[6] || (te[6] = (D) => {
            w.value = !w.value, _.value = !1;
          })
        }, {
          default: T(() => [
            B(Me, {
              name: "sliders-horizontal",
              size: 16
            }),
            te[21] || (te[21] = ye("نمایش", -1))
          ]),
          _: 1
        }, 8, ["class", "variant", "aria-expanded"])), [
          [qt, Le.value || !z.value]
        ]) : ee("", !0),
        a.value.csv ? Ot((C(), K(Ze, {
          key: 6,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: O.value || !!R.value || !j.value.length,
          onClick: de
        }, {
          default: T(() => [
            B(Me, {
              name: "download",
              size: 16
            }),
            ye(G(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [qt, Le.value]
        ]) : ee("", !0)
      ])) : ee("", !0),
      a.value.filters ? (C(), K(mC, {
        key: 1,
        modelValue: _.value,
        "onUpdate:modelValue": te[7] || (te[7] = (D) => _.value = D),
        columns: E.value,
        filters: p.value,
        onApply: te[8] || (te[8] = (D) => p.value = D)
      }, null, 8, ["modelValue", "columns", "filters"])) : ee("", !0),
      w.value ? ae(le.$slots, "displaySettings", {
        key: 2,
        pinned: je.value,
        ordered: Q.value,
        shown: P.value,
        choose: ve,
        prefs: be.value,
        features: a.value,
        move: ie,
        reset: ce,
        saved: Ae.value,
        close: () => w.value = !1
      }, () => [
        B(rl, {
          drawer: "",
          title: "تنظیمات نمایش",
          "model-value": !0,
          "onUpdate:modelValue": te[10] || (te[10] = (D) => w.value = !1)
        }, {
          default: T(() => [
            L("div", SC, [
              a.value.density ? (C(), F("label", EC, [
                te[23] || (te[23] = ye("تراکم ردیف‌ها ", -1)),
                B(Yo, null, {
                  default: T(() => [
                    Ot(L("select", {
                      "aria-label": "تراکم ردیف‌ها",
                      "onUpdate:modelValue": te[9] || (te[9] = (D) => be.value.density = D)
                    }, [...te[22] || (te[22] = [
                      L("option", { value: "compact" }, "فشرده", -1),
                      L("option", { value: "normal" }, "معمولی", -1),
                      L("option", { value: "comfortable" }, "باز", -1)
                    ])], 512), [
                      [Go, be.value.density]
                    ])
                  ]),
                  _: 1
                })
              ])) : ee("", !0),
              a.value.hide || a.value.reorder || a.value.pin ? (C(), F("strong", OC, "چیدمان ستون‌ها")) : ee("", !0),
              a.value.hide || a.value.reorder || a.value.pin ? (C(), K(mf, {
                key: 2,
                tag: "div",
                name: "position",
                class: "lab-positions"
              }, {
                default: T(() => [
                  (C(!0), F(fe, null, qe(Q.value, (D, Oe) => (C(), F("div", {
                    key: D,
                    class: "lab-position"
                  }, [
                    a.value.hide ? (C(), K(Xo, {
                      key: 0,
                      "model-value": P.value.includes(D),
                      disabled: P.value.length === 1 && P.value.includes(D),
                      "onUpdate:modelValue": (Ct) => ve(Ct ? [...P.value, D] : P.value.filter((gl) => gl !== D))
                    }, {
                      default: T(() => [
                        ye(G(ze.value.get(D).label), 1)
                      ]),
                      _: 2
                    }, 1032, ["model-value", "disabled", "onUpdate:modelValue"])) : (C(), F("span", AC, G(ze.value.get(D).label), 1)),
                    a.value.pin ? (C(), F("button", {
                      key: 2,
                      disabled: a.value.hide && be.value.hidden.includes(D),
                      "aria-pressed": be.value.pin === D,
                      onClick: (Ct) => be.value.pin = be.value.pin === D ? null : D
                    }, G(be.value.pin === D ? "آزاد کردن" : "ثابت"), 9, TC)) : ee("", !0),
                    a.value.reorder ? (C(), F(fe, { key: 3 }, [
                      L("button", {
                        disabled: !Oe || Q.value[Oe - 1] === je.value,
                        "aria-label": "بالا بردن " + ze.value.get(D).label,
                        onClick: (Ct) => ie(Oe, -1)
                      }, "↑", 8, PC),
                      L("button", {
                        disabled: D === je.value || Oe === Q.value.length - 1,
                        "aria-label": "پایین بردن " + ze.value.get(D).label,
                        onClick: (Ct) => ie(Oe, 1)
                      }, "↓", 8, IC)
                    ], 64)) : ee("", !0)
                  ]))), 128))
                ]),
                _: 1
              })) : ee("", !0),
              Ae.value ? ee("", !0) : (C(), F("p", RC, "ذخیرهٔ محلی در دسترس نیست.")),
              L("div", $C, [
                B(Ze, {
                  variant: "soft",
                  tone: "neutral",
                  onClick: ce
                }, {
                  default: T(() => [...te[24] || (te[24] = [
                    ye("بازنشانی نمایش", -1)
                  ])]),
                  _: 1
                })
              ])
            ])
          ]),
          _: 1
        })
      ]) : ee("", !0),
      Object.keys(A.value.filters).length ? (C(), F("div", FC, [
        (C(!0), F(fe, null, qe(Object.keys(A.value.filters), (D) => {
          var Oe;
          return C(), F("button", {
            type: "button",
            class: "pill",
            key: D,
            onClick: (Ct) => delete p.value[D]
          }, G((Oe = ze.value.get(D)) == null ? void 0 : Oe.label) + " × ", 9, MC);
        }), 128))
      ])) : ee("", !0),
      r.value.length && a.value.selection ? (C(), F("div", DC, [
        L("strong", null, G(V(r.value.length)) + " انتخاب", 1),
        a.value.bulk && !O.value && !R.value ? ae(le.$slots, "bulk", {
          key: 0,
          ids: r.value
        }) : ee("", !0),
        L("button", {
          type: "button",
          onClick: te[11] || (te[11] = (D) => r.value = [])
        }, "لغو انتخاب")
      ])) : ee("", !0),
      Je.value !== "table" && (a.value.selection === "multiple" || A.value.sort.length) ? (C(), F("div", qC, [
        a.value.selection === "multiple" ? (C(), F("label", VC, [
          L("input", {
            type: "checkbox",
            disabled: O.value || !!R.value || !j.value.length,
            checked: !!j.value.length && N.value === j.value.length,
            indeterminate: N.value > 0 && N.value < j.value.length,
            onChange: te[12] || (te[12] = (D) => Z(D.target.checked))
          }, null, 40, LC),
          te[25] || (te[25] = ye(" انتخاب صفحه", -1))
        ])) : ee("", !0),
        (C(!0), F(fe, null, qe(A.value.sort, (D) => (C(), F("button", {
          key: D.key,
          type: "button",
          class: "pill",
          onClick: (Oe) => re(ze.value.get(D.key), Oe)
        }, G(ze.value.get(D.key).label) + " " + G(D.desc ? "↓" : "↑"), 9, NC))), 128)),
        A.value.sort.length ? (C(), F("button", {
          key: 1,
          type: "button",
          onClick: te[13] || (te[13] = (D) => v.value = [])
        }, " پاک کردن ترتیب ")) : ee("", !0)
      ])) : ee("", !0),
      Je.value !== "table" && !O.value && !R.value && j.value.length ? (C(), F("div", BC, [
        (C(!0), F(fe, null, qe(j.value, (D) => (C(), F("article", {
          onClick: (Oe) => i(Oe, D),
          key: x(D),
          class: it({ "dt-chosen": ne.value.has(x(D)) })
        }, [
          L("div", UC, [
            a.value.selection ? (C(), F("input", {
              key: 0,
              type: a.value.selection === "single" ? "radio" : "checkbox",
              name: m(c),
              "aria-label": "انتخاب " + x(D),
              checked: ne.value.has(x(D)),
              onChange: (Oe) => W(D, Oe.target.checked)
            }, null, 40, HC)) : ee("", !0),
            Kt.value ? (C(), K(xc, {
              key: 1,
              src: D[e.imageKey],
              alt: D[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : ee("", !0),
            L("div", KC, [
              ae(le.$slots, "heading", { row: D }, () => [
                ae(le.$slots, "cell-" + k.value[0].key, {
                  row: D,
                  value: D[k.value[0].key]
                }, () => [
                  L("bdi", null, G(k.value[0].format ? k.value[0].format(D[k.value[0].key]) : D[k.value[0].key] ?? "—"), 1)
                ])
              ])
            ]),
            a.value.actions ? (C(), F("div", zC, [
              ae(le.$slots, "actions", { row: D })
            ])) : ee("", !0)
          ]),
          L("dl", null, [
            (C(!0), F(fe, null, qe(k.value.slice(1), (Oe) => (C(), F("div", {
              key: Oe.key
            }, [
              L("dt", null, G(Oe.label), 1),
              L("dd", null, [
                ae(le.$slots, "cell-" + Oe.key, {
                  row: D,
                  value: D[Oe.key]
                }, () => [
                  L("bdi", null, G(Oe.format ? Oe.format(D[Oe.key]) : D[Oe.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          a.value.details ? (C(), F("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": y.value.has(x(D)),
            onClick: (Oe) => $e(x(D))
          }, [
            ye(G(y.value.has(x(D)) ? "بستن جزئیات" : "جزئیات"), 1),
            B(Me, {
              name: "chevron-down",
              size: 15
            })
          ], 8, WC)) : ee("", !0),
          a.value.details && y.value.has(x(D)) ? (C(), F("div", GC, [
            ae(le.$slots, "details", { row: D })
          ])) : ee("", !0)
        ], 10, jC))), 128))
      ])) : ee("", !0),
      Je.value === "table" ? (C(), F("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": O.value
      }, [
        L("table", {
          "aria-label": e.title,
          class: it({ "dt-sticky": a.value.sticky }),
          style: Xt({
            width: ht.value + "px"
          })
        }, [
          L("colgroup", null, [
            a.value.selection ? (C(), F("col", JC)) : ee("", !0),
            a.value.details ? (C(), F("col", ZC)) : ee("", !0),
            (C(!0), F(fe, null, qe(k.value, (D) => (C(), F("col", {
              key: D.key,
              style: Xt({ width: ue(D) + "px" })
            }, null, 4))), 128)),
            a.value.actions ? (C(), F("col", {
              key: 2,
              style: Xt({ width: e.actionWidth + "px" })
            }, null, 4)) : ee("", !0)
          ]),
          L("thead", null, [
            L("tr", null, [
              a.value.selection ? (C(), F("th", QC, [
                a.value.selection === "multiple" ? (C(), F("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: O.value || !!R.value || !j.value.length,
                  checked: !!j.value.length && N.value === j.value.length,
                  indeterminate: N.value > 0 && N.value < j.value.length,
                  onChange: te[14] || (te[14] = (D) => Z(D.target.checked))
                }, null, 40, ex)) : (C(), F("span", tx, "انتخاب"))
              ])) : ee("", !0),
              a.value.details ? (C(), F("th", nx, [...te[26] || (te[26] = [
                L("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : ee("", !0),
              (C(!0), F(fe, null, qe(k.value, (D) => {
                var Oe;
                return C(), F("th", {
                  key: D.key,
                  scope: "col",
                  class: it({ "dt-pin": je.value === D.key }),
                  "aria-sort": _e(D) && ((Oe = A.value.sort[0]) == null ? void 0 : Oe.key) === D.key ? _e(D).desc ? "descending" : "ascending" : void 0
                }, [
                  a.value.sort && D.sortable !== !1 ? (C(), F("button", {
                    key: 0,
                    type: "button",
                    onClick: (Ct) => re(D, Ct),
                    title: a.value.multiSort ? "با Shift چند ستون را مرتب کنید" : D.label
                  }, [
                    ae(le.$slots, "sortLabel", {
                      column: D,
                      order: _e(D),
                      rank: A.value.sort.indexOf(_e(D)) + 1,
                      multi: s.value && a.value.multiSort
                    }, () => [
                      ye(G(D.label) + " ", 1),
                      L("span", null, G(_e(D) ? _e(D).desc ? "↓" : "↑" : "") + G(_e(D) && v.value.length > 1 ? V(v.value.indexOf(_e(D)) + 1) : ""), 1)
                    ])
                  ], 8, lx)) : (C(), F(fe, { key: 1 }, [
                    ye(G(D.label), 1)
                  ], 64)),
                  a.value.resize && D.resizable !== !1 ? (C(), F("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + D.label,
                    "aria-valuenow": ue(D),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: We((Ct) => me(Ct, D), ["prevent"]),
                    onKeydown: [
                      ut(We((Ct) => se(D, ue(D) + (xe(Ct.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      ut(We((Ct) => se(D, ue(D) + (xe(Ct.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, ix)) : ee("", !0)
                ], 10, ox);
              }), 128)),
              a.value.actions ? (C(), F("th", rx, [
                L("span", null, G(e.locale === "en" ? "Actions" : "عملیات"), 1)
              ])) : ee("", !0)
            ])
          ]),
          !O.value && !R.value ? (C(), F("tbody", ax, [
            (C(!0), F(fe, null, qe(j.value, (D) => (C(), F(fe, {
              key: x(D)
            }, [
              L("tr", {
                onClick: (Oe) => i(Oe, D),
                class: it({ "dt-chosen": ne.value.has(x(D)) })
              }, [
                a.value.selection ? (C(), F("td", ux, [
                  L("input", {
                    type: a.value.selection === "single" ? "radio" : "checkbox",
                    name: m(c),
                    "aria-label": "انتخاب " + x(D),
                    checked: ne.value.has(x(D)),
                    onChange: (Oe) => W(D, Oe.target.checked)
                  }, null, 40, cx)
                ])) : ee("", !0),
                a.value.details ? (C(), F("td", dx, [
                  L("button", {
                    type: "button",
                    "aria-label": "جزئیات " + x(D),
                    "aria-expanded": y.value.has(x(D)),
                    onClick: (Oe) => $e(x(D))
                  }, [
                    B(Me, {
                      name: y.value.has(x(D)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, fx)
                ])) : ee("", !0),
                (C(!0), F(fe, null, qe(k.value, (Oe) => (C(), F("td", {
                  key: Oe.key,
                  class: it({ "dt-pin": je.value === Oe.key })
                }, [
                  Kt.value && Oe.key === k.value[0].key ? (C(), K(xc, {
                    key: 0,
                    src: D[e.imageKey],
                    alt: D[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : ee("", !0),
                  ae(le.$slots, "cell-" + Oe.key, {
                    row: D,
                    value: D[Oe.key]
                  }, () => [
                    L("bdi", null, G(Oe.format ? Oe.format(D[Oe.key]) : D[Oe.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                a.value.actions ? (C(), F("td", px, [
                  L("div", vx, [
                    ae(le.$slots, "actions", { row: D })
                  ])
                ])) : ee("", !0)
              ], 10, sx),
              a.value.details && y.value.has(x(D)) ? (C(), F("tr", hx, [
                L("td", {
                  colspan: k.value.length + oe.value
                }, [
                  ae(le.$slots, "details", { row: D })
                ], 8, mx)
              ])) : ee("", !0)
            ], 64))), 128))
          ])) : ee("", !0),
          O.value ? ae(le.$slots, "loadingRows", {
            key: 1,
            columns: k.value,
            features: a.value,
            size: d.value
          }) : ee("", !0)
        ], 14, XC)
      ], 8, YC)) : ee("", !0),
      O.value ? ae(le.$slots, "loading", {
        key: 8,
        view: Je.value,
        columns: k.value,
        features: a.value,
        photo: Kt.value,
        size: d.value
      }, () => [
        L("div", gx, [
          B(m(es), { skeleton: "" }),
          B(m(es))
        ])
      ]) : R.value ? (C(), F("div", yx, [
        ae(le.$slots, "failure", {
          error: R.value,
          retry: M
        }, () => [
          B(m(il), { tone: "danger" }, {
            default: T(() => [
              ye(G(R.value), 1)
            ]),
            _: 1
          }),
          B(Ze, {
            size: "sm",
            onClick: M
          }, {
            default: T(() => [...te[27] || (te[27] = [
              ye("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : j.value.length ? ee("", !0) : (C(), F("div", bx, [
        B(m($p), { title: "نتیجه‌ای پیدا نشد" }, {
          default: T(() => [
            h.value || Object.keys(A.value.filters).length ? (C(), K(Ze, {
              key: 0,
              variant: "soft",
              onClick: te[15] || (te[15] = (D) => {
                p.value = {}, h.value = "";
              })
            }, {
              default: T(() => [
                ye(G(h.value && !Object.keys(A.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : ee("", !0)
          ]),
          _: 1
        })
      ])),
      a.value.pagination ? (C(), F("div", _x, [
        a.value.size ? (C(), F("label", wx, [
          te[28] || (te[28] = ye("ردیف ", -1)),
          B(Yo, null, {
            default: T(() => [
              Ot(L("select", {
                "onUpdate:modelValue": te[16] || (te[16] = (D) => d.value = D),
                "aria-label": "تعداد ردیف"
              }, [
                (C(!0), F(fe, null, qe($.value, (D) => (C(), F("option", {
                  key: D,
                  value: D
                }, G(V(D)), 9, Cx))), 128))
              ], 512), [
                [Go, d.value]
              ])
            ]),
            _: 1
          })
        ])) : ee("", !0),
        L("span", xx, G(V(X.value ? (u.value - 1) * d.value + 1 : 0)) + " تا " + G(V(Math.min(u.value * d.value, X.value))) + " از " + G(V(X.value)), 1),
        B(m(_1), {
          class: "dt-pager",
          total: H.value,
          modelValue: u.value,
          "onUpdate:modelValue": te[17] || (te[17] = (D) => u.value = D),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])
      ])) : ee("", !0)
    ], 10, gC));
  }
}, kt = {
  create: { label: "ایجاد", tone: "success", icon: "plus" },
  save: { label: "ذخیره", tone: "success", icon: "check" },
  approve: { label: "تأیید", tone: "success", icon: "check" },
  view: { label: "مشاهده", tone: "info", icon: "eye" },
  edit: { label: "ویرایش", tone: "warning", icon: "pencil" },
  reject: { label: "رد", tone: "danger", icon: "x" },
  delete: { label: "حذف", tone: "danger", icon: "trash" },
  favorite: { label: "نشان‌کردن", tone: "accent", icon: "star" },
  cancel: { label: "انصراف", tone: "neutral", icon: "x" }
}, $l = {
  __name: "PopupAction",
  props: {
    intent: { type: String, validator: (e) => Object.hasOwn(kt, e) },
    tone: String
  },
  setup(e) {
    return (t, n) => {
      var o;
      return C(), K(Ze, {
        variant: "soft",
        tone: ((o = m(kt)[e.intent]) == null ? void 0 : o.tone) ?? e.tone
      }, {
        icon: T(() => [
          ae(t.$slots, "icon")
        ]),
        default: T(() => [
          ae(t.$slots, "default", {}, () => {
            var l;
            return [
              ye(G((l = m(kt)[e.intent]) == null ? void 0 : l.label), 1)
            ];
          })
        ]),
        _: 3
      }, 8, ["tone"]);
    };
  }
}, kx = { key: 0 }, Sx = { key: 1 }, Ex = { class: "role-summary" }, Ox = { class: "group-row" }, Ax = { class: "role-keys" }, Tx = { key: 3 }, Px = {
  __name: "accessmanager",
  setup(e) {
    const t = "/admin/api/modules/accessmanager/roles", n = Br(), o = q([]), l = q([]), i = q(!1), r = q(""), a = q(!1), s = q("view"), c = q({ scopes: [] }), u = q(""), d = q(!1), h = [
      { key: "name", label: Pt.name, width: 230 },
      { key: "members", label: Pt.members, width: 106 },
      { key: "count", label: Pt.permissions, width: 106 }
    ], p = {
      users: "کاربران",
      read: "مشاهده",
      profile: "ویرایش نمایه",
      suspend: "غیرفعال‌سازی",
      write: "ویرایش",
      increment: "افزایش",
      counter: "شمارنده"
    }, v = (x) => p[x] || x, y = I(() => ["edit", "add"].includes(s.value)), w = q([]), _ = (x) => x.length > 0 && x.every((E) => c.value.scopes.includes(E)), b = (x) => !_(x) && x.some((E) => c.value.scopes.includes(E)), f = I(() => {
      const x = /* @__PURE__ */ new Map();
      for (const A of /* @__PURE__ */ new Set([...l.value, ...c.value.scopes])) {
        if (!y.value && !c.value.scopes.includes(A)) continue;
        const [$, U] = A.replace(/^plugin\./, "").split(".");
        x.has($) || x.set($, []), x.get($).push({
          key: A,
          label: v(U),
          active: l.value.includes(A)
        });
      }
      const E = u.value.trim().toLowerCase();
      return [...x].flatMap(([A, $]) => {
        const U = $.filter((X) => [v(A), X.label, X.key].join(" ").toLowerCase().includes(E));
        if (!U.length) return [];
        const J = Math.ceil(U.length / 2);
        return [{
          group: A,
          columns: [U.slice(0, J), U.slice(J)].filter((X) => X.length),
          keys: $.filter((X) => X.active).map((X) => X.key)
        }];
      });
    });
    pe(u, (x) => {
      w.value = x.trim() ? f.value.map((E) => E.group) : f.value.slice(0, 1).map((E) => E.group);
    });
    function g(x, E) {
      const A = new Set(c.value.scopes);
      for (const $ of x) E ? A.add($) : A.delete($);
      if (A.size > 64) {
        n(Pt.invalid);
        return;
      }
      c.value.scopes = [...A];
    }
    function S(x, E = { name: "", scopes: [] }) {
      s.value = x, u.value = "", c.value = { ...E, scopes: [...E.scopes] }, w.value = f.value.slice(0, 1).map((A) => A.group), a.value = !0;
    }
    function O(x) {
      return x instanceof Wn ? x.message : Pt.failed;
    }
    async function R() {
      i.value = !0, r.value = "";
      try {
        const x = await fetch(t, { cache: "no-store" });
        await Gn(x);
        const E = await x.json();
        o.value = E.roles.map((A) => ({ ...A, count: A.scopes.length })), l.value = E.available || [];
      } catch (x) {
        r.value = O(x), n(r.value);
      } finally {
        i.value = !1;
      }
    }
    Ne(R);
    async function V() {
      if (d.value || s.value === "view") return;
      const { id: x, name: E, scopes: A } = c.value;
      if (y.value && (!E.trim() || new TextEncoder().encode(E.trim()).length > 150 || !A.length || /^(owner|superadmin)$/i.test(E.trim()))) {
        n(Pt.invalid);
        return;
      }
      d.value = !0;
      try {
        const $ = await fetch(t + (x ? "/" + encodeURIComponent(x) : ""), {
          method: { add: "POST", edit: "PUT", delete: "DELETE" }[s.value],
          headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
          body: y.value ? JSON.stringify({ name: E.trim(), scopes: A }) : void 0
        });
        await Gn($), a.value = !1, await R();
      } catch ($) {
        n(O($));
      } finally {
        d.value = !1;
      }
    }
    return (x, E) => (C(), F(fe, null, [
      B(qp, {
        class: "role-directory",
        columns: h,
        title: m(Pt).title,
        rows: o.value,
        error: r.value,
        loading: i.value,
        "action-width": 122,
        features: { actions: !0, hide: !0, reorder: !0, density: !0 },
        onOpen: E[1] || (E[1] = (A) => S("view", A)),
        onRetry: R
      }, {
        toolbar: T(() => [
          B(Ze, {
            tone: "success",
            variant: "soft",
            onClick: E[0] || (E[0] = (A) => S("add"))
          }, {
            default: T(() => [
              ye(G(m(Pt).add), 1),
              B(Me, { name: "plus" })
            ]),
            _: 1
          })
        ]),
        "cell-name": T(({ row: A }) => [
          B(Ze, {
            variant: "ghost",
            tone: "info",
            onClick: We(($) => S("view", A), ["stop"])
          }, {
            default: T(() => [
              L("bdi", null, G(A.name), 1)
            ]),
            _: 2
          }, 1032, ["onClick"])
        ]),
        actions: T(({ row: A }) => [
          (C(), F(fe, null, qe(["edit", "delete"], ($) => B(Ze, {
            key: $,
            size: "sm",
            tone: m(kt)[$].tone,
            variant: "soft",
            "icon-label": m(Pt)[$] + " " + A.name,
            disabled: $ === "delete" && A.members > 0,
            title: $ === "delete" && A.members ? "ابتدا نقش کاربران را تغییر دهید" : m(Pt)[$],
            onClick: We((U) => S($, A), ["stop"])
          }, {
            icon: T(() => [
              B(Me, {
                name: m(kt)[$].icon,
                size: 16
              }, null, 8, ["name"])
            ]),
            _: 2
          }, 1032, ["tone", "icon-label", "disabled", "title", "onClick"])), 64))
        ]),
        _: 1
      }, 8, ["title", "rows", "error", "loading"]),
      B(rl, {
        modelValue: a.value,
        "onUpdate:modelValue": E[6] || (E[6] = (A) => a.value = A),
        title: m(Pt)[s.value],
        drawer: s.value !== "delete"
      }, Er({
        default: T(() => [
          s.value === "delete" ? (C(), F("p", kx, [
            E[7] || (E[7] = ye(" نقش «", -1)),
            L("bdi", null, G(c.value.name), 1),
            E[8] || (E[8] = ye("» حذف شود؟ ", -1))
          ])) : (C(), F("form", {
            key: 1,
            id: "access-form",
            class: "role-form",
            onSubmit: We(V, ["prevent"])
          }, [
            y.value ? (C(), K(Gt, {
              key: 0,
              modelValue: c.value.name,
              "onUpdate:modelValue": E[2] || (E[2] = (A) => c.value.name = A),
              label: m(Pt).name,
              required: "",
              maxlength: "150",
              placeholder: "مثلاً اپراتور فروش"
            }, null, 8, ["modelValue", "label"])) : (C(), F("strong", Sx, [
              L("bdi", null, G(c.value.name), 1),
              ye(" · " + G(c.value.members) + " کاربر", 1)
            ])),
            y.value ? (C(), K(Fp, {
              key: 2,
              modelValue: u.value,
              "onUpdate:modelValue": E[3] || (E[3] = (A) => u.value = A),
              label: m(Pt).search
            }, null, 8, ["modelValue", "label"])) : ee("", !0),
            L("div", Ex, [
              y.value && l.value.length ? (C(), K(Xo, {
                key: 0,
                "model-value": _(l.value),
                mixed: b(l.value),
                "onUpdate:modelValue": E[4] || (E[4] = (A) => g(l.value, A))
              }, {
                default: T(() => [
                  ye(G(m(Pt).selectAll), 1)
                ]),
                _: 1
              }, 8, ["model-value", "mixed"])) : ee("", !0),
              L("small", null, G(c.value.scopes.length.toLocaleString("fa")) + " مجوز انتخاب شده", 1)
            ]),
            B(m(Ey), {
              type: "multiple",
              modelValue: w.value,
              "onUpdate:modelValue": E[5] || (E[5] = (A) => w.value = A),
              class: "role-groups"
            }, {
              default: T(() => [
                (C(!0), F(fe, null, qe(f.value, (A) => (C(), K(m(Ty), {
                  key: A.group,
                  value: A.group,
                  class: "role-group"
                }, {
                  default: T(() => [
                    L("div", Ox, [
                      y.value && A.keys.length ? (C(), K(Xo, {
                        key: 0,
                        "aria-label": v(A.group),
                        "model-value": _(A.keys),
                        mixed: b(A.keys),
                        "onUpdate:modelValue": ($) => g(A.keys, $)
                      }, null, 8, ["aria-label", "model-value", "mixed", "onUpdate:modelValue"])) : ee("", !0),
                      B(m($y), { class: "group-heading" }, {
                        default: T(() => [
                          B(m(My), {
                            class: "group-trigger",
                            type: "button"
                          }, {
                            default: T(() => [
                              L("span", null, G(v(A.group)), 1),
                              B(Me, {
                                name: "chevron-down",
                                size: 16
                              })
                            ]),
                            _: 2
                          }, 1024)
                        ]),
                        _: 2
                      }, 1024)
                    ]),
                    B(m(Iy), null, {
                      default: T(() => [
                        L("div", Ax, [
                          (C(!0), F(fe, null, qe(A.columns, ($) => (C(), F("div", {
                            key: $[0].key,
                            class: "role-column"
                          }, [
                            (C(!0), F(fe, null, qe($, (U) => (C(), K(Xo, {
                              key: U.key,
                              "model-value": c.value.scopes.includes(U.key),
                              disabled: !y.value || !U.active,
                              "onUpdate:modelValue": (J) => g([U.key], J)
                            }, {
                              default: T(() => [
                                L("bdi", null, G(U.label), 1),
                                ye(G(U.active ? "" : " (غیرفعال)"), 1)
                              ]),
                              _: 2
                            }, 1032, ["model-value", "disabled", "onUpdate:modelValue"]))), 128))
                          ]))), 128))
                        ])
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 2
                }, 1032, ["value"]))), 128))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            f.value.length ? ee("", !0) : (C(), F("p", Tx, G(m(Pt).empty), 1))
          ], 32))
        ]),
        _: 2
      }, [
        s.value !== "view" ? {
          name: "footer",
          fn: T(() => [
            B($l, {
              busy: d.value,
              intent: y.value ? "save" : "delete",
              onClick: V
            }, null, 8, ["busy", "intent"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["modelValue", "title", "drawer"])
    ], 64));
  }
}, Ix = /* @__PURE__ */ ti(Px, [["__scopeId", "data-v-e661ed80"]]), ba = { fa: { loadError: "دریافت فهرست کاربران ممکن نشد. دوباره تلاش کنید.", pending: "در انتظار تأیید", active: "فعال", disabled: "غیرفعال", profileError: "خواندن نمایه ممکن نشد.", decodeError: "تصویر قابل خواندن نیست.", removeError: "حذف تصویر انجام نشد.", longName: "نام کامل با فاصله حداکثر ۹۰ نویسه و ۱۵۰ بایت است.", roleError: "دریافت نقش‌های قابل واگذاری ممکن نشد. دوباره تلاش کنید.", nameError: "نام معتبر وارد کنید.", phoneError: "شماره همراه ۱۱ رقمی با ۰۹ شروع می‌شود.", emailError: "ایمیل معتبر وارد کنید.", passwordError: "رمز باید حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت باشد.", confirmationError: "رمز و تکرار آن یکسان نیستند.", saveError: "ذخیره انجام نشد. دوباره تلاش کنید." } }, Oc = document.documentElement.lang, xt = ba[Oc] ?? ba[Oc.split("-")[0]] ?? ba.fa, _a = Object.freeze({
  maxMB: 8,
  maxFiles: 5,
  automatic: !1
}), Rx = ["multiple", "accept"], $x = { key: 0 }, Fx = { key: 1 }, Mx = {
  key: 0,
  role: "alert"
}, Dx = ["data-state"], qx = ["src", "onError"], Vx = { class: "between" }, Lx = { role: "status" }, Nx = { dir: "ltr" }, Bx = {
  key: 2,
  class: "row"
}, jx = {
  key: 2,
  role: "status"
}, Ux = { key: 3 }, Hx = {
  __name: "UploadDemo",
  props: {
    preview: Boolean,
    upload: Function,
    single: Boolean,
    automatic: { type: Boolean, default: _a.automatic },
    maxFiles: { type: Number, default: _a.maxFiles },
    extensions: String,
    destination: String,
    maxMB: { type: Number, default: _a.maxMB }
  },
  emits: ["complete"],
  setup(e, { emit: t }) {
    const n = e, o = t, l = q([]), i = q(), r = q(!1), a = q(!1), s = q([]);
    let c = 0;
    const u = {
      ready: "آماده",
      sending: "در حال ارسال",
      paused: "متوقف",
      failed: "ارتباط قطع شد",
      done: "تکمیل شد",
      cancelled: "لغو شد"
    }, d = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
    function h(_) {
      if (r.value = !1, s.value = [], n.single && _.length > 1) {
        s.value = ["یک فایل انتخاب کنید"], i.value.value = "";
        return;
      }
      for (const b of _) {
        const f = b.name.lastIndexOf("."), S = (n.extensions ? f > 0 && n.extensions.split(",").includes(b.name.slice(f).toLowerCase()) : d.includes(b.type)) ? b.size ? b.size > n.maxMB * 1048576 ? "بیش از " + n.maxMB.toLocaleString("fa") + " مگابایت" : l.value.some(
          (O) => O.file.name === b.name && O.file.size === b.size && O.file.lastModified === b.lastModified
        ) ? "فایل تکراری است" : !n.automatic && l.value.length >= n.maxFiles ? "حداکثر " + n.maxFiles.toLocaleString("fa") + " فایل" : "" : "فایل خالی است" : "نوع فایل مجاز نیست";
        if (S) {
          s.value.push(b.name + " · " + S);
          continue;
        }
        if (n.single) for (const O of l.value) v(O);
        l.value.push({
          id: ++c,
          file: b,
          url: !n.single && b.type.startsWith("image/") ? URL.createObjectURL(b) : null,
          destination: n.destination,
          state: "ready",
          percent: 0
        }), n.automatic && y(l.value.at(-1));
      }
      i.value.value = "";
    }
    function p(_) {
      URL.revokeObjectURL(_.url), _.url = null;
    }
    function v(_) {
      var b;
      (b = _.controller) == null || b.abort(), _.url && URL.revokeObjectURL(_.url), l.value = l.value.filter((f) => f.id !== _.id);
    }
    async function y(_) {
      if (_.state === "cancelled" && (_.percent = 0), _.state = "sending", n.preview) return;
      const b = new AbortController();
      _.controller = b;
      try {
        if (n.upload && await n.upload(_.file, {
          signal: b.signal,
          destination: _.destination,
          progress: (f) => {
            b.signal.aborted || (_.percent = Math.max(0, Math.min(100, f)));
          }
        }), b.signal.aborted) return;
        _.percent = 100, _.state = "done", o("complete", _.file, _.destination);
      } catch {
        b.signal.aborted || (_.state = "failed");
      }
    }
    const w = n.preview && setInterval(() => {
      for (const _ of l.value)
        if (_.state === "sending") {
          if (a.value && _.percent >= 30) {
            _.state = "failed", a.value = !1;
            continue;
          }
          _.percent = Math.min(_.percent + 5, 100), _.percent === 100 && (_.state = "done", o("complete", _.file, _.destination));
        }
    }, 180);
    return _t(() => {
      clearInterval(w), l.value.forEach((_) => {
        var b;
        (b = _.controller) == null || b.abort(), _.url && URL.revokeObjectURL(_.url);
      });
    }), (_, b) => (C(), F("div", {
      class: it(["upload-demo", { single: e.single }])
    }, [
      L("input", {
        type: "file",
        multiple: !e.single,
        hidden: "",
        ref_key: "input",
        ref: i,
        accept: e.extensions || d.join(","),
        onChange: b[0] || (b[0] = (f) => h(f.target.files))
      }, null, 40, Rx),
      L("button", {
        type: "button",
        class: it(["upload-zone", { over: r.value }]),
        onClick: b[1] || (b[1] = (f) => i.value.click()),
        onDragover: b[2] || (b[2] = We((f) => r.value = !0, ["prevent"])),
        onDragleave: b[3] || (b[3] = (f) => r.value = !1),
        onDrop: b[4] || (b[4] = We((f) => h(f.dataTransfer.files), ["prevent"]))
      }, [
        B($p, { title: "انتخاب فایل یا رها کردن اینجا" }),
        e.extensions ? (C(), F("small", $x, "هر فایل تا " + G(e.maxMB.toLocaleString("fa")) + " مگابایت", 1)) : (C(), F("small", Fx, "تا " + G(e.maxFiles.toLocaleString("fa")) + " فایل JPG، PNG، WebP یا PDF · هر فایل تا " + G(e.maxMB.toLocaleString("fa")) + " مگابایت", 1))
      ], 34),
      s.value.length ? (C(), F("div", Mx, [
        (C(!0), F(fe, null, qe(s.value, (f, g) => (C(), F("p", { key: g }, [
          L("bdi", null, G(f), 1)
        ]))), 128))
      ])) : ee("", !0),
      (C(!0), F(fe, null, qe(l.value, (f) => (C(), F("article", {
        key: f.id,
        "data-state": f.state
      }, [
        f.url ? (C(), F("img", {
          key: 0,
          src: f.url,
          alt: "",
          onError: (g) => p(f)
        }, null, 40, qx)) : (C(), K(Me, {
          key: 1,
          name: "clipboard-list",
          size: 24
        })),
        L("div", null, [
          L("bdi", null, G(f.file.name), 1),
          B(m(yw), {
            "model-value": f.percent,
            "aria-label": f.file.name
          }, {
            default: T(() => [
              B(m(_w), {
                style: Xt({ width: f.percent + "%" })
              }, null, 8, ["style"])
            ]),
            _: 2
          }, 1032, ["model-value", "aria-label"]),
          L("div", Vx, [
            L("small", Lx, G(u[f.state]) + " · " + G(f.percent.toLocaleString("fa")) + "٪", 1),
            L("small", Nx, G(f.file.size >= 1048576 ? (f.file.size / 1048576).toFixed(1) + "M" : Math.ceil(f.file.size / 1024) + "k"), 1)
          ])
        ]),
        e.automatic ? ee("", !0) : (C(), F("div", Bx, [
          f.state === "sending" ? (C(), K(Ze, {
            key: 0,
            tone: "warning",
            size: "sm",
            variant: "soft",
            onClick: (g) => {
              var S;
              (S = f.controller) == null || S.abort(), f.state = "paused";
            }
          }, {
            default: T(() => [...b[6] || (b[6] = [
              ye("توقف", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : f.state !== "done" ? (C(), K(Ze, {
            key: 1,
            size: "sm",
            onClick: (g) => y(f)
          }, {
            default: T(() => [
              ye(G({ failed: "تلاش مجدد", paused: "ادامه", cancelled: "شروع دوباره" }[f.state] || "بارگذاری"), 1)
            ]),
            _: 2
          }, 1032, ["onClick"])) : ee("", !0),
          ["paused", "sending"].includes(f.state) ? (C(), K(Ze, {
            key: 2,
            size: "sm",
            variant: "soft",
            tone: "danger",
            onClick: (g) => {
              var S;
              (S = f.controller) == null || S.abort(), f.state = "cancelled", f.percent = 0;
            }
          }, {
            default: T(() => [...b[7] || (b[7] = [
              ye("لغو", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : (C(), K(Ze, {
            key: 3,
            size: "sm",
            variant: "soft",
            tone: "danger",
            "icon-label": "حذف " + f.file.name,
            onClick: (g) => v(f)
          }, {
            icon: T(() => [
              B(Me, { name: "trash" })
            ]),
            _: 1
          }, 8, ["icon-label", "onClick"]))
        ]))
      ], 8, Dx))), 128)),
      e.preview && !e.automatic ? (C(), K(Xo, {
        key: 1,
        kind: "switch",
        modelValue: a.value,
        "onUpdate:modelValue": b[5] || (b[5] = (f) => a.value = f)
      }, {
        default: T(() => [...b[8] || (b[8] = [
          ye("شبیه‌سازی یک بار قطع ارتباط", -1)
        ])]),
        _: 1
      }, 8, ["modelValue"])) : ee("", !0),
      e.automatic && l.value.some((f) => f.state === "sending") ? (C(), F("small", jx, "با بستن پنجره، بارگذاری‌های ناتمام لغو می‌شوند.")) : ee("", !0),
      e.preview && !e.automatic ? (C(), F("small", Ux, "این نمونه محلی است. فایلی ارسال یا ذخیره نمی‌شود.")) : ee("", !0)
    ], 2));
  }
}, Ac = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ Tt({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Ut(e, "modelValue"), n = q(!1);
    return pe(t, (o) => {
      o || (n.value = !1);
    }), (o, l) => (C(), K(Gt, ke({
      modelValue: t.value,
      "onUpdate:modelValue": l[1] || (l[1] = (i) => t.value = i)
    }, o.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: T(({ id: i }) => [
        B(Ze, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": i,
          "aria-pressed": n.value,
          onClick: l[0] || (l[0] = (r) => n.value = !n.value)
        }, {
          default: T(() => [
            B(Me, {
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
}), Kx = { class: "member-name" }, zx = ["src"], Wx = {
  key: 1,
  "aria-hidden": "true"
}, Gx = { dir: "ltr" }, Yx = { dir: "ltr" }, Xx = { key: 1 }, Jx = { class: "member-name profile-summary" }, Zx = ["src"], Qx = {
  key: 1,
  "aria-hidden": "true"
}, ek = { class: "profile-identity" }, tk = {
  key: 0,
  class: "profile-facts"
}, nk = { dir: "ltr" }, ok = { dir: "ltr" }, lk = { dir: "ltr" }, ik = { class: "portrait-upload" }, rk = {
  key: 7,
  class: "profile-actions"
}, ak = { class: "remove-actions" }, Ci = "/admin/api/modules/users/members", sk = {
  __name: "users",
  setup(e) {
    var M, ne;
    const t = document.documentElement.lang === "fa", n = (N, Z) => t ? N : Z, o = Br(), l = {
      pending: { label: n(xt.pending, "Pending"), tone: "warning" },
      active: { label: n(xt.active, "Active"), tone: "success" },
      disabled: { label: n(xt.disabled, "Disabled"), tone: "danger" }
    }, i = q(!0), r = q([]), a = q(!1), s = q(0), c = q(!1), u = q(!1), d = q({});
    pe(c, (N) => {
      N || (a.value = !1, d.value.password = "", d.value.confirmation = "", delete d.value.portrait);
    });
    const h = q("");
    function p(N) {
      h.value = N instanceof Wn ? N.message : xt.loadError, o(h.value);
    }
    const v = q(j), y = q([]), w = q("profile"), _ = {
      create: [
        n("افزودن کاربر", "Add user"),
        kt.create.icon,
        kt.create.tone
      ],
      details: [n("مشاهدهٔ نمایه", "View profile"), "eye", "info"],
      profile: [
        n("ویرایش نمایه", "Edit profile"),
        kt.edit.icon,
        kt.edit.tone
      ],
      approve: [n("تأیید عضویت", "Approve membership"), "check", kt.approve.tone],
      activate: [n("فعال‌سازی", "Activate"), "check", kt.approve.tone],
      suspend: [n("غیرفعال‌سازی", "Deactivate"), "x", kt.reject.tone],
      role: [n("تغییر نقش", "Change role"), "shield-check", kt.edit.tone],
      password: [n("تغییر رمز", "Change password"), "rotate-ccw", kt.edit.tone]
    }, b = (M = document.querySelector('template[data-module="users"]')) == null ? void 0 : M.dataset, f = !!(b != null && b.bundle && b.actor && b.actor !== "owner"), g = ((ne = b == null ? void 0 : b.permissions) == null ? void 0 : ne.split(" ")) || [];
    function S(N) {
      if (f)
        return N.id === "owner" || N.id === b.actor ? [] : ["profile", ...N.status === "active" ? ["suspend"] : []].filter(
          (W) => g.includes("plugin.users." + W)
        );
      const Z = ["profile"];
      return N.id === "owner" || (N.status !== "pending" && Z.push("password"), y.value.length && (N.status !== "active" && Z.push(N.status === "pending" ? "approve" : "activate"), N.status !== "pending" && y.value.some((W) => W.value !== N.roleId) && Z.push("role")), N.status === "active" && Z.push("suspend")), Z;
    }
    const O = q(!1);
    async function R(N, Z = "details") {
      if (!O.value && !(u.value || !["create", "details"].includes(Z) && !S(N).includes(Z))) {
        if (["create", "role", "approve", "activate"].includes(Z)) {
          O.value = !0;
          try {
            const W = await fetch("/admin/api/modules/users/assignable-roles");
            await Gn(W), y.value = await W.json();
          } catch (W) {
            o(
              W instanceof Wn ? W.message : n(xt.roleError, "Could not load roles.")
            );
            return;
          } finally {
            O.value = !1;
          }
        }
        if (Z === "details") {
          O.value = !0;
          try {
            const W = await fetch(Ci + "/" + encodeURIComponent(N.id));
            await Gn(W), N = await W.json();
          } catch (W) {
            o(
              W instanceof Wn ? W.message : n(xt.profileError, "Could not load profile.")
            );
            return;
          } finally {
            O.value = !1;
          }
        }
        i.value = !0, w.value = Z, d.value = {
          name: "",
          phone: "",
          email: "",
          firstName: "",
          lastName: "",
          ...N,
          enabled: N.status === "active",
          nextRole: Z === "activate" && y.value.some((W) => W.value === N.roleId) ? N.roleId : null,
          password: "",
          confirmation: ""
        }, c.value = !0;
      }
    }
    const V = I(() => d.value.id === "owner"), x = I(
      () => ["create", "approve", "activate", "role"].includes(w.value)
    ), E = I(
      () => !f && !V.value && (d.value.status === "active" || d.value.status === "disabled" && y.value.some((N) => N.value === d.value.roleId))
    ), A = q(!1);
    async function $(N) {
      if (A.value) throw Error();
      const Z = d.value;
      A.value = !0;
      try {
        if (!["image/jpeg", "image/png", "image/webp"].includes(N.type))
          throw Error();
        const W = await createImageBitmap(N);
        try {
          const $e = document.createElement("canvas");
          $e.width = $e.height = 256;
          const De = $e.getContext("2d"), Ae = Math.min(W.width, W.height);
          De.drawImage(
            W,
            (W.width - Ae) / 2,
            (W.height - Ae) / 2,
            Ae,
            Ae,
            0,
            0,
            256,
            256
          ), Z.portrait = $e.toDataURL("image/jpeg", 0.85).split(",")[1];
        } finally {
          W.close();
        }
      } catch {
        throw o(n(xt.decodeError, "Cannot decode image.")), Error();
      } finally {
        A.value = !1;
      }
    }
    const U = I(() => d.value.portrait ?? d.value.thumbnail);
    async function J() {
      const N = d.value;
      if (!(u.value || A.value)) {
        u.value = !0;
        try {
          if (N.thumbnail) {
            const Z = await fetch(Ci + "/" + encodeURIComponent(N.id), {
              method: "PATCH",
              headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
              body: JSON.stringify(
                N.id === "owner" ? { portrait: "" } : { portrait: "", roleId: N.roleId, status: N.status }
              )
            });
            await Gn(Z), v.value = (...W) => j(...W);
          }
          N.thumbnail = "", delete N.portrait, s.value++;
        } catch (Z) {
          o(
            Z instanceof Wn ? Z.message : n(xt.removeError, "Could not remove photo.")
          );
        } finally {
          u.value = !1, a.value = !1;
        }
      }
    }
    async function X() {
      if (u.value || A.value || w.value === "details") return;
      const { id: N, roleId: Z, status: W, nextRole: $e, password: De, confirmation: Ae, portrait: He } = d.value, Ce = w.value === "create", be = d.value.name.trim(), Ie = d.value.firstName.trim(), ot = d.value.lastName.trim(), ze = d.value.email.trim().toLowerCase(), je = d.value.phone.trim().replace(/[۰-۹٠-٩]/g, (oe) => String(oe.charCodeAt(0) % 16)), k = (oe, Q) => {
        o(n(oe, Q));
      };
      if (Ce || w.value === "profile") {
        const oe = Ce ? [Ie, ot] : [be];
        if (oe.some((Q) => !/[\p{L}]/u.test(Q) || /[\p{Cc}]/u.test(Q)))
          return k(xt.nameError, "Enter a valid name.");
        if (Ce && ([...oe.join(" ")].length > 90 || new TextEncoder().encode(oe.join(" ")).length > 150))
          return k(xt.longName, "Full name exceeds 90 characters or 150 bytes.");
        if (!Ce && [...be].length > 90)
          return k(xt.nameError, "Enter a valid name.");
        if ((Ce || je) && !/^09[0-9]{9}$/.test(je))
          return k(xt.phoneError, "Enter 11 digits starting with 09.");
        if (Ce && (!/^[^@\s]+@[^@\s]+$/.test(ze) || new TextEncoder().encode(ze).length > 254))
          return k(xt.emailError, "Enter a valid email.");
      }
      if (Ce || w.value === "password") {
        if ([...De].length < 12 || new TextEncoder().encode(De).length > 256)
          return k(
            xt.passwordError,
            "Use at least 12 characters and at most 256 bytes."
          );
        if (De !== Ae)
          return k(xt.confirmationError, "Passwords must match.");
      }
      if (x.value && !$e) return;
      const P = w.value === "profile", z = Ce ? { firstName: Ie, lastName: ot, email: ze, phone: je, password: De, confirmation: Ae, nextRole: $e } : {
        ...V.value ? {} : { roleId: Z, status: W },
        ...P ? {
          name: be,
          phone: je,
          portrait: He,
          ...E.value && d.value.enabled !== (W === "active") ? { nextStatus: d.value.enabled ? "active" : "disabled" } : {}
        } : x.value ? { nextRole: $e } : w.value === "password" ? { password: De, confirmation: Ae } : {}
      };
      u.value = !0;
      try {
        const oe = await fetch(
          Ce ? Ci : Ci + "/" + encodeURIComponent(N) + (P ? "" : "/" + w.value),
          {
            method: P ? "PATCH" : "POST",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify(z)
          }
        );
        await Gn(oe), v.value = (...Q) => j(...Q), c.value = !1;
      } catch (oe) {
        o(
          oe instanceof Wn ? oe.message : n(xt.saveError, "Could not save. Try again.")
        );
      } finally {
        u.value = !1;
      }
    }
    const H = I(() => [
      {
        key: "name",
        label: n("نام و نام خانوادگی", "Full name"),
        filterable: !1,
        width: 142
      },
      { key: "email", label: n("ایمیل", "Email"), filterable: !1, width: 160 },
      { key: "phone", label: n("همراه", "Phone"), filterable: !1, width: 108 },
      { key: "role", label: n("نقش", "Role"), options: r.value, width: 100 },
      {
        key: "status",
        label: n("وضعیت", "Status"),
        options: Object.entries(l).map(([N, { label: Z }]) => ({
          value: N,
          label: Z
        })),
        width: 110
      }
    ]);
    async function j({ page: N, size: Z, search: W, sort: $e, filters: De }, Ae) {
      const He = new URLSearchParams({ page: N, size: Z, search: W });
      for (const { key: Ie, desc: ot } of $e)
        He.append("sort", (ot ? "-" : "") + Ie);
      for (const Ie of ["status", "role"])
        for (const ot of De[Ie] ?? []) He.append(Ie, ot);
      const Ce = await fetch("/admin/api/modules/users/members?" + He, {
        signal: Ae
      });
      await Gn(Ce);
      const be = await Ce.json();
      return Ae.aborted || (r.value = be.roles, y.value = be.assignable || []), be;
    }
    return (N, Z) => (C(), F(fe, null, [
      B(qp, {
        error: h.value,
        onLoaded: Z[1] || (Z[1] = (W) => h.value = ""),
        onLoadError: p,
        class: "users-directory",
        title: n("فهرست کاربران", "User list"),
        locale: t ? "fa" : "en",
        columns: H.value,
        "storage-key": "users-directory",
        features: {
          filters: !0,
          actions: !m(f) || m(g).some(
            (W) => ["plugin.users.profile", "plugin.users.suspend"].includes(W)
          ),
          hide: !0,
          pin: !0,
          reorder: !0,
          density: !0,
          persist: !0
        },
        "action-width": 164,
        "load-page": v.value,
        onOpen: Z[2] || (Z[2] = (W) => R(W))
      }, Er({
        actions: T(({ row: W }) => [
          (C(!0), F(fe, null, qe(S(W), ($e) => (C(), K(Ze, {
            key: $e,
            size: "sm",
            variant: "soft",
            tone: _[$e][2],
            "icon-label": W.id === "owner" ? n("ویرایش نمایهٔ مالک", "Edit owner profile") : _[$e][0],
            title: _[$e][0],
            onClick: We((De) => R(W, $e), ["stop"])
          }, {
            icon: T(() => [
              B(Me, {
                name: _[$e][1],
                size: 16
              }, null, 8, ["name"])
            ]),
            _: 2
          }, 1032, ["tone", "icon-label", "title", "onClick"]))), 128))
        ]),
        "cell-name": T(({ row: W }) => [
          L("span", Kx, [
            W.thumbnail ? (C(), F("img", {
              key: 0,
              alt: "",
              src: "data:image/jpeg;base64," + W.thumbnail
            }, null, 8, zx)) : (C(), F("span", Wx, G(Array.from(W.name || W.email)[0]), 1)),
            B(Ze, {
              size: "sm",
              variant: "ghost",
              tone: "info",
              "aria-label": _.details[0] + " " + W.email,
              onClick: We(($e) => R(W, "details"), ["stop"])
            }, {
              default: T(() => [
                L("bdi", null, G(W.name || "—"), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"])
          ])
        ]),
        "cell-email": T(({ value: W }) => [
          L("bdi", Gx, G(W), 1)
        ]),
        "cell-phone": T(({ value: W }) => [
          L("bdi", Yx, G(W || "—"), 1)
        ]),
        "cell-role": T(({ row: W }) => [
          W.id === "owner" ? (C(), K(m(ho), {
            key: 0,
            tone: "info"
          }, {
            default: T(() => [
              ye(G(n("مالک", "Owner")), 1)
            ]),
            _: 1
          })) : (C(), F("bdi", Xx, G(W.role || "—"), 1))
        ]),
        "cell-status": T(({ value: W }) => [
          B(m(ho), {
            tone: l[W].tone
          }, {
            default: T(() => [
              ye(G(l[W].label), 1)
            ]),
            _: 2
          }, 1032, ["tone"])
        ]),
        _: 2
      }, [
        m(f) ? void 0 : {
          name: "toolbar",
          fn: T(() => [
            B(Ze, {
              variant: "soft",
              tone: m(kt).create.tone,
              onClick: Z[0] || (Z[0] = (W) => R({}, "create"))
            }, {
              default: T(() => [
                ye(G(_.create[0]), 1),
                B(Me, { name: "plus" })
              ]),
              _: 1
            }, 8, ["tone"])
          ]),
          key: "0"
        }
      ]), 1032, ["error", "title", "locale", "columns", "features", "load-page"]),
      B(rl, {
        modelValue: c.value,
        "onUpdate:modelValue": Z[17] || (Z[17] = (W) => c.value = W),
        title: ["profile", "details"].includes(w.value) ? n("نمایه کاربر", "User profile") : _[w.value][0],
        drawer: ""
      }, {
        default: T(() => [
          L("form", {
            novalidate: "",
            class: "owner-profile",
            onSubmit: We(X, ["prevent"])
          }, [
            w.value === "create" && !y.value.length && i.value ? (C(), K(m(il), {
              key: 0,
              dismissible: "",
              tone: "info",
              class: "role-help",
              onDismiss: Z[3] || (Z[3] = (W) => i.value = !1)
            }, {
              default: T(() => [
                B(Me, {
                  name: "info",
                  size: 18
                }),
                L("span", null, G(n(
                  "برای افزودن یا تأیید کاربر، ابتدا یک نقش قابل واگذاری در مدیریت دسترسی تعریف کنید.",
                  "Create an assignable IAM role to add or approve members."
                )), 1)
              ]),
              _: 1
            })) : ee("", !0),
            w.value === "profile" || w.value === "details" ? (C(), F(fe, { key: 1 }, [
              L("div", Jx, [
                U.value ? (C(), F("img", {
                  key: 0,
                  src: "data:image/jpeg;base64," + U.value,
                  alt: ""
                }, null, 8, Zx)) : (C(), F("span", Qx, G((d.value.name || d.value.email || "—")[0]), 1)),
                L("div", ek, [
                  L("strong", null, [
                    L("bdi", null, G(d.value.name || "—"), 1)
                  ]),
                  L("small", null, G(d.value.role || "—"), 1)
                ]),
                w.value === "profile" ? (C(), K(Xo, {
                  key: 2,
                  kind: "switch",
                  modelValue: d.value.enabled,
                  "onUpdate:modelValue": Z[4] || (Z[4] = (W) => d.value.enabled = W),
                  disabled: u.value || !E.value,
                  "aria-label": n("وضعیت کاربر", "User status")
                }, {
                  default: T(() => [
                    ye(G(l[d.value.status === "pending" ? "pending" : d.value.enabled ? "active" : "disabled"].label), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue", "disabled", "aria-label"])) : d.value.status ? (C(), K(m(ho), {
                  key: 3,
                  tone: l[d.value.status].tone
                }, {
                  default: T(() => [
                    ye(G(l[d.value.status].label), 1)
                  ]),
                  _: 1
                }, 8, ["tone"])) : ee("", !0)
              ]),
              w.value === "details" ? (C(), F("dl", tk, [
                L("dt", null, G(n("ایمیل ورود", "Sign-in email")), 1),
                L("dd", null, [
                  L("bdi", nk, G(d.value.email || "—"), 1)
                ]),
                L("dt", null, G(n("شماره همراه", "Mobile")), 1),
                L("dd", null, [
                  L("bdi", ok, G(d.value.phone || "—"), 1)
                ]),
                L("dt", null, G(n("شناسه کاربر", "User ID")), 1),
                L("dd", null, [
                  L("bdi", lk, G(d.value.id), 1)
                ])
              ])) : ee("", !0)
            ], 64)) : w.value === "create" ? (C(), F(fe, { key: 2 }, [
              B(Gt, {
                modelValue: d.value.firstName,
                "onUpdate:modelValue": Z[5] || (Z[5] = (W) => d.value.firstName = W),
                label: n("نام", "First name"),
                required: "",
                maxlength: "90",
                autocomplete: "given-name"
              }, null, 8, ["modelValue", "label"]),
              B(Gt, {
                modelValue: d.value.lastName,
                "onUpdate:modelValue": Z[6] || (Z[6] = (W) => d.value.lastName = W),
                label: n("نام خانوادگی", "Last name"),
                required: "",
                maxlength: "90",
                autocomplete: "family-name"
              }, null, 8, ["modelValue", "label"]),
              B(Gt, {
                modelValue: d.value.email,
                "onUpdate:modelValue": Z[7] || (Z[7] = (W) => d.value.email = W),
                label: n("ایمیل", "Email"),
                type: "email",
                required: "",
                maxlength: "254",
                dir: "ltr",
                autocomplete: "email"
              }, null, 8, ["modelValue", "label"]),
              B(Gt, {
                modelValue: d.value.phone,
                "onUpdate:modelValue": Z[8] || (Z[8] = (W) => d.value.phone = W),
                label: n("شماره همراه", "Mobile"),
                type: "tel",
                required: "",
                maxlength: "11",
                dir: "ltr",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"])
            ], 64)) : (C(), F(fe, { key: 3 }, [
              L("bdi", null, G(d.value.name || d.value.email), 1),
              L("small", null, G(w.value === "approve" ? n(
                "با تأیید، ورود با نقش انتخابی ممکن می‌شود.",
                "Approval enables sign-in with this role."
              ) : n(
                "نشست‌های قبلی این کاربر بسته می‌شوند.",
                "Existing sessions will end."
              )), 1)
            ], 64)),
            x.value ? (C(), K(eu, {
              key: 4,
              modelValue: d.value.nextRole,
              "onUpdate:modelValue": Z[9] || (Z[9] = (W) => d.value.nextRole = W),
              options: y.value.filter(
                (W) => w.value !== "role" || W.value !== d.value.roleId
              ),
              "show-label": "",
              label: n("نقش", "Role"),
              grouped: !1,
              required: ""
            }, null, 8, ["modelValue", "options", "label"])) : ee("", !0),
            w.value === "password" || w.value === "create" ? (C(), F(fe, { key: 5 }, [
              B(Ac, {
                modelValue: d.value.password,
                "onUpdate:modelValue": Z[10] || (Z[10] = (W) => d.value.password = W),
                "show-label": n("نمایش رمز", "Show password"),
                label: n("رمز جدید", "New password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"]),
              B(Ac, {
                modelValue: d.value.confirmation,
                "onUpdate:modelValue": Z[11] || (Z[11] = (W) => d.value.confirmation = W),
                "show-label": n("نمایش تکرار رمز", "Show confirmation"),
                label: n("تکرار رمز", "Confirm password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"])
            ], 64)) : ee("", !0),
            w.value === "profile" ? (C(), F(fe, { key: 6 }, [
              B(Gt, {
                modelValue: d.value.name,
                "onUpdate:modelValue": Z[12] || (Z[12] = (W) => d.value.name = W),
                label: n("نام و نام خانوادگی", "Full name"),
                required: "",
                maxlength: "90",
                autocomplete: "name"
              }, null, 8, ["modelValue", "label"]),
              B(Gt, {
                modelValue: d.value.phone,
                "onUpdate:modelValue": Z[13] || (Z[13] = (W) => d.value.phone = W),
                label: n("شمارهٔ تماس", "Phone"),
                type: "tel",
                dir: "ltr",
                maxlength: "11",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"]),
              B(Gt, {
                modelValue: d.value.email,
                "onUpdate:modelValue": Z[14] || (Z[14] = (W) => d.value.email = W),
                label: n("ایمیل ورود", "Sign-in email"),
                readonly: "",
                dir: "ltr"
              }, null, 8, ["modelValue", "label"]),
              L("div", ik, [
                (C(), K(Hx, {
                  key: d.value.id + s.value,
                  single: "",
                  automatic: "",
                  extensions: ".jpg,.jpeg,.png,.webp",
                  "max-m-b": 5,
                  upload: $
                })),
                U.value ? (C(), K(Ze, {
                  key: 0,
                  class: "remove-photo",
                  variant: "soft",
                  tone: m(kt).delete.tone,
                  disabled: u.value || A.value,
                  size: "sm",
                  "icon-label": n("حذف تصویر", "Remove photo"),
                  onClick: Z[15] || (Z[15] = (W) => a.value = !0)
                }, {
                  icon: T(() => [
                    B(Me, { name: "trash" })
                  ]),
                  _: 1
                }, 8, ["tone", "disabled", "icon-label"])) : ee("", !0)
              ])
            ], 64)) : ee("", !0),
            w.value !== "details" ? (C(), F("div", rk, [
              ["create", "profile"].includes(w.value) ? (C(), K($l, {
                key: 0,
                intent: "save",
                type: "submit",
                busy: u.value,
                disabled: A.value || x.value && !d.value.nextRole
              }, {
                default: T(() => [
                  t ? ee("", !0) : (C(), F(fe, { key: 0 }, [
                    ye("Save")
                  ], 64))
                ]),
                _: 1
              }, 8, ["busy", "disabled"])) : (C(), K($l, {
                key: 1,
                type: "submit",
                busy: u.value,
                disabled: A.value || x.value && !d.value.nextRole,
                tone: _[w.value][2]
              }, {
                default: T(() => [
                  ye(G(_[w.value][0]), 1)
                ]),
                _: 1
              }, 8, ["busy", "disabled", "tone"]))
            ])) : ee("", !0)
          ], 32),
          B(rl, {
            modelValue: a.value,
            "onUpdate:modelValue": Z[16] || (Z[16] = (W) => a.value = W),
            title: n("تصویر نمایه حذف شود؟", "Remove profile photo?")
          }, {
            default: T(() => [
              L("div", ak, [
                B($l, {
                  intent: "delete",
                  busy: u.value,
                  onClick: J
                }, {
                  default: T(() => [
                    ye(G(n("حذف", "Delete")), 1)
                  ]),
                  _: 1
                }, 8, ["busy"])
              ])
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 64));
  }
}, uk = /* @__PURE__ */ ti(sk, [["__scopeId", "data-v-38a3e892"]]), ck = ["aria-busy"], dk = { class: "package-row" }, fk = { class: "package-actions" }, pk = ["data-package"], vk = { class: "package-row" }, hk = { class: "package-title" }, mk = { dir: "ltr" }, gk = { class: "package-row" }, yk = { class: "package-meta" }, bk = { class: "package-actions" }, _k = { key: 0 }, wk = { dir: "ltr" }, Ck = { key: 1 }, Tc = "/api/v1/plugins", xk = {
  __name: "PluginManager",
  setup(e) {
    const t = (p, v) => document.documentElement.lang === "fa" ? p : v, n = Br(), o = q(), l = q(!1), i = q(), r = I({
      get: () => !!i.value,
      set: (p) => {
        !p && !l.value && (i.value = null);
      }
    }), a = q();
    function s(p) {
      var y;
      const v = (y = p.target.files) == null ? void 0 : y[0];
      if (p.target.value = "", !!v) {
        if (!/\.zip$/i.test(v.name) || !v.size || v.size > 8388608)
          return n(
            t("یک فایل ZIP تا ۸ مگابایت انتخاب کنید.", "Choose a ZIP up to 8 MB.")
          );
        i.value = {
          action: "zip",
          file: v,
          revision: o.value.revision
        };
      }
    }
    const c = {
      zip: [
        t("نصب از فایل ZIP", "Install ZIP"),
        "success",
        "upload",
        t(
          "فقط بستهٔ ناشر مورد اعتماد را نصب کنید. پس از بررسی امضا و وابستگی‌ها، پلاگین فعال می‌شود.",
          "Install only trusted code. The signature and dependencies are checked before activation."
        )
      ],
      install: [
        t("نصب و فعال‌سازی", "Install and enable"),
        "success",
        "download",
        t(
          "صفحه و API پلاگین برای مالک فعال می‌شوند.",
          "Expose the plugin page and API to the owner."
        )
      ],
      enable: [
        t("فعال‌سازی", "Enable"),
        "success",
        "check",
        t(
          "دسترسی به صفحه و API با داده‌های قبلی برقرار می‌شود.",
          "Restore access to the page and API with the existing data."
        )
      ],
      disable: [
        t("غیرفعال‌سازی", "Disable"),
        "warning",
        "minus",
        t(
          "منو، API و مستندات این پلاگین از دسترس خارج می‌شوند. حساب‌ها و نقش‌ها باقی می‌مانند.",
          "Hide navigation, API and documentation. Accounts and roles are retained."
        )
      ],
      uninstall: [
        t("حذف پلاگین", "Uninstall"),
        "danger",
        "trash",
        t(
          "این پلاگین از فهرست نصب‌شده‌ها حذف می‌شود. حساب‌ها و نقش‌ها برای نصب دوباره حفظ می‌شوند.",
          "Remove this installation and retain accounts and roles for reinstall."
        )
      ],
      rollback: [
        t("بازگشت", "Rollback"),
        "neutral",
        "rotate-ccw",
        t(
          "وضعیت نصب به حالت پیش از آخرین تغییر برمی‌گردد. داده‌ها تغییری نمی‌کنند.",
          "Revert the latest installation change without altering user data."
        )
      ]
    };
    function u(p) {
      return p ? p.active ? [t("فعال", "Active"), "success"] : [t("غیرفعال", "Disabled"), "warning"] : [t("نصب نشده", "Not installed"), "neutral"];
    }
    function d(p) {
      var w, _, b, f;
      const v = o.value.installed[p.id], y = v ? v.active ? ["disable"] : ["enable", "uninstall"] : (_ = (w = o.value.previous) == null ? void 0 : w.installed[p.id]) != null && _.definition && !p.bundled ? [] : ["install"];
      return o.value.previous && ((v == null ? void 0 : v.active) !== ((b = o.value.previous.installed[p.id]) == null ? void 0 : b.active) || (v == null ? void 0 : v.digest) !== ((f = o.value.previous.installed[p.id]) == null ? void 0 : f.digest)) && y.push("rollback"), y;
    }
    async function h(p) {
      if (!l.value) {
        l.value = !0;
        try {
          const v = await fetch(
            p != null && p.file ? Tc + "/zip" : Tc,
            p != null && p.file ? {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": "application/zip",
                "X-Plugin-Revision": String(p.revision)
              },
              body: p.file
            } : p ? {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": "application/json"
              },
              body: JSON.stringify(p)
            } : { cache: "no-store" }
          );
          await Gn(v), o.value = await v.json(), p && location.reload();
        } catch (v) {
          i.value = null, n(v instanceof Wn ? v.message : ur.connection), p && !p.file && (o.value = null);
        } finally {
          l.value = !1;
        }
      }
    }
    return Ne(() => h()), (p, v) => {
      var y;
      return C(), F(fe, null, [
        L("section", {
          class: "packages",
          "aria-busy": l.value
        }, [
          L("div", dk, [
            L("h2", null, G(t("بسته‌های پلاگین", "Plugin packages")), 1),
            L("div", fk, [
              L("input", {
                hidden: "",
                type: "file",
                accept: ".zip,application/zip",
                ref: (w) => a.value = w,
                onChange: s
              }, null, 544),
              B(Ze, {
                tone: "info",
                variant: "soft",
                disabled: l.value || !o.value,
                onClick: v[0] || (v[0] = (w) => a.value.click())
              }, {
                default: T(() => [
                  ye(G(c.zip[0]), 1),
                  B(Me, {
                    name: "upload",
                    size: 16
                  })
                ]),
                _: 1
              }, 8, ["disabled"]),
              B(Ze, {
                variant: "ghost",
                tone: "neutral",
                size: "sm",
                disabled: l.value,
                onClick: v[1] || (v[1] = (w) => h())
              }, {
                default: T(() => [
                  ye(G(t("به‌روزرسانی فهرست", "Refresh")), 1),
                  B(Me, {
                    name: "rotate-ccw",
                    size: 16
                  })
                ]),
                _: 1
              }, 8, ["disabled"])
            ])
          ]),
          o.value ? ee("", !0) : (C(), K(m(il), {
            key: 0,
            tone: l.value ? "info" : "warning"
          }, {
            default: T(() => [
              ye(G(l.value ? t("در حال دریافت فهرست…", "Loading…") : t("فهرست را دوباره دریافت کنید.", "Refresh to get the latest list.")), 1)
            ]),
            _: 1
          }, 8, ["tone"])),
          (C(!0), F(fe, null, qe((y = o.value) == null ? void 0 : y.packages, (w) => {
            var _;
            return C(), F("article", {
              "data-package": w.id,
              key: w.id
            }, [
              L("div", vk, [
                L("div", hk, [
                  B(Me, {
                    name: "package",
                    size: 22
                  }),
                  L("h3", null, G(t(w.title, w.english) || w.id), 1),
                  L("bdi", mk, "v" + G(w.version), 1),
                  (_ = o.value.installed[w.id]) != null && _.digest ? (C(), K(m(ho), {
                    key: 0,
                    tone: "info"
                  }, {
                    default: T(() => [...v[4] || (v[4] = [
                      ye("ZIP", -1)
                    ])]),
                    _: 1
                  })) : ee("", !0)
                ]),
                B(m(ho), {
                  tone: u(o.value.installed[w.id])[1]
                }, {
                  default: T(() => [
                    ye(G(u(o.value.installed[w.id])[0]), 1)
                  ]),
                  _: 2
                }, 1032, ["tone"])
              ]),
              L("div", gk, [
                L("div", yk, [
                  L("span", null, [
                    ye(G(t("ماژول", "Module")) + " ", 1),
                    L("bdi", null, G(w.modules.join(", ")), 1)
                  ]),
                  L("span", null, [
                    ye(G(t("پیش‌نیاز", "Requires")) + " ", 1),
                    L("bdi", null, G(w.requires.join(", ") || "—"), 1)
                  ])
                ]),
                L("div", bk, [
                  (C(!0), F(fe, null, qe(d(w), (b) => (C(), K(Ze, {
                    key: b,
                    "data-command": b,
                    tone: c[b][1],
                    variant: b === "rollback" ? "ghost" : "soft",
                    disabled: l.value,
                    onClick: (f) => i.value = {
                      action: b,
                      id: w.id,
                      version: w.version,
                      revision: o.value.revision
                    }
                  }, {
                    default: T(() => [
                      ye(G(c[b][0]), 1),
                      B(Me, {
                        name: c[b][2],
                        size: 16
                      }, null, 8, ["name"])
                    ]),
                    _: 2
                  }, 1032, ["data-command", "tone", "variant", "disabled", "onClick"]))), 128))
                ])
              ])
            ], 8, pk);
          }), 128))
        ], 8, ck),
        B(rl, {
          modelValue: r.value,
          "onUpdate:modelValue": v[3] || (v[3] = (w) => r.value = w),
          title: i.value ? c[i.value.action][0] : ""
        }, Er({
          default: T(() => [
            i.value ? (C(), F(fe, { key: 0 }, [
              i.value.file ? ee("", !0) : (C(), F("strong", _k, [
                L("bdi", wk, G(i.value.id) + " · v" + G(i.value.version), 1)
              ])),
              i.value.file ? (C(), F("p", Ck, [
                L("bdi", null, G(i.value.file.name), 1)
              ])) : ee("", !0),
              L("p", null, G(c[i.value.action][3]), 1),
              i.value.action === "rollback" ? (C(), K(m(il), { key: 2 }, {
                default: T(() => [
                  ye(G(t("وضعیت پس از بازگشت", "Restored state")) + " · " + G(u(o.value.previous.installed[i.value.id])[0]), 1)
                ]),
                _: 1
              })) : ee("", !0)
            ], 64)) : ee("", !0)
          ]),
          _: 2
        }, [
          i.value ? {
            name: "footer",
            fn: T(() => [
              B($l, {
                tone: c[i.value.action][1],
                busy: l.value,
                onClick: v[2] || (v[2] = (w) => h(i.value))
              }, {
                default: T(() => [
                  ye(G(t("تأیید", "Confirm")), 1)
                ]),
                _: 1
              }, 8, ["tone", "busy"])
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["modelValue", "title"])
      ], 64);
    };
  }
}, kk = /* @__PURE__ */ ti(xk, [["__scopeId", "data-v-4c5901a5"]]), Sk = { class: "between" }, Ek = { class: "row" }, Ok = ["aria-label", "aria-expanded"], Ak = ["href"], Tk = { class: "row" }, Pk = ["aria-label", "aria-pressed"], Ik = { class: "between catalog-top" }, Rk = { key: 0 }, $k = ["aria-label", "aria-expanded"], Fk = {
  __name: "Frame",
  props: /* @__PURE__ */ Tt({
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
  emits: /* @__PURE__ */ Tt(["toggle"], ["update:dark", "update:rail"]),
  setup(e) {
    const t = q(!1), n = q();
    function o(r) {
      t.value && (r.type === "click" && !r.target.closest("a, .mini-nav button") || (t.value = !1, r.type === "keydown" && n.value.focus()));
    }
    const l = Ut(e, "dark"), i = Ut(e, "rail");
    return (r, a) => (C(), F(fe, null, [
      L("header", null, [
        L("div", Sk, [
          L("div", Ek, [
            L("button", {
              ref_key: "toggle",
              ref: n,
              class: "frame-toggle",
              type: "button",
              "aria-controls": "frame-navigation",
              "aria-label": t.value ? e.collapseLabel : e.expandLabel,
              "aria-expanded": t.value,
              onClick: a[0] || (a[0] = (s) => t.value = !t.value),
              onKeydown: ut(o, ["esc"])
            }, [
              B(Me, {
                name: "panel-right",
                size: 20
              })
            ], 40, Ok),
            L("a", {
              class: "brand",
              href: e.home
            }, G(e.brand), 9, Ak),
            a[3] || (a[3] = L("span", { class: "divider" }, null, -1)),
            L("strong", null, G(e.title), 1),
            ae(r.$slots, "version")
          ]),
          L("div", Tk, [
            ae(r.$slots, "actions"),
            L("button", {
              class: "icon outline",
              "aria-label": l.value ? e.lightLabel : e.darkLabel,
              "aria-pressed": l.value,
              onClick: a[1] || (a[1] = (s) => l.value = !l.value)
            }, [
              B(Me, {
                name: l.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ], 8, Pk)
          ])
        ])
      ]),
      L("div", {
        class: it(["layout", { rail: i.value }])
      }, [
        L("aside", {
          id: "frame-navigation",
          class: it({ expanded: t.value }),
          onClick: o,
          onKeydown: ut(o, ["esc"])
        }, [
          L("div", Ik, [
            i.value ? ee("", !0) : (C(), F("b", Rk, G(e.menu), 1)),
            L("button", {
              "aria-label": i.value ? e.expandLabel : e.collapseLabel,
              "aria-expanded": !i.value,
              onClick: a[2] || (a[2] = (s) => {
                i.value = !i.value, r.$emit("toggle");
              })
            }, [
              B(Me, {
                name: "panel-right",
                size: 18
              })
            ], 8, $k)
          ]),
          ae(r.$slots, "navigation")
        ], 34),
        L("main", null, [
          ae(r.$slots, "default")
        ])
      ], 2)
    ], 64));
  }
}, Mk = ["disabled"], Dk = ["aria-current", "aria-label", "title"], qk = { key: 0 }, Vk = { key: 0 }, Lk = ["href", "aria-current", "title", "aria-label"], Nk = { key: 0 }, Bk = { class: "heading" }, jk = { class: "between page-path" }, Uk = ["title", "src"], Hk = {
  __name: "Panel",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (E, A) => t ? E : A, o = n("مستندات توسعه", "Developer documentation"), l = n("پیشخوان", "Dashboard"), i = /* @__PURE__ */ Object.assign({
      "./modules/accessmanager/pages/accessmanager.vue": Ix,
      "./modules/users/pages/users.vue": uk
    });
    function r({ module: E, bundle: A, export: $ }) {
      return /* @__PURE__ */ vd(
        () => new Promise((U, J) => {
          window.CarvanakVue = tg, window.CarvanakUI = { Button: Ze, Glyph: Me };
          const X = document.createElement("script");
          X.src = "/api/v1/plugins/assets/" + E + "/" + A + "/page.js", X.onload = () => window[$] ? U(window[$]) : J(new Error("Missing package export")), X.onerror = J, document.head.append(X);
        })
      );
    }
    const a = Array.from(
      document.querySelectorAll("template[data-page]"),
      ({ dataset: E }) => ({
        ...E,
        component: E.bundle ? r(E) : E.module === "plugins" ? kk : i["./modules/" + E.module + "/pages/" + E.page + ".vue"]
      })
    ).filter((E) => E.component), s = [...new Set(a.map((E) => E.group))], c = q(location.hash.slice(1)), u = q(""), d = q(null), h = {
      panel: n("رابط پنل", "Panel API"),
      service: n("سرویس مستقل", "Standalone API"),
      iam: n("ارتباط بین سرویس‌ها", "Service to service"),
      identity: n("راهنمای احراز هویت", "Authentication guide")
    };
    function p(E) {
      const A = E.currentTarget.contentDocument;
      if (!A) return;
      const $ = new URL(A.URL);
      u.value = $.pathname === "/admin/docs/identity" && $.searchParams.get("guide") === "auth" ? h.identity : h[A.documentElement.dataset.source] || h.panel;
    }
    function v(E) {
      E.preventDefault();
      const A = d.value;
      A && A.contentWindow.location.replace(A.src);
    }
    const y = () => {
      u.value = "", c.value = location.hash.slice(1);
    };
    window.addEventListener("hashchange", y), _t(() => window.removeEventListener("hashchange", y));
    const w = I(() => c.value.endsWith("/scalar")), _ = I(
      () => a.find((E) => E.page === c.value.replace(/\/scalar$/, ""))
    ), b = I(() => {
      var A, $;
      if (((A = _.value) == null ? void 0 : A.module) === "plugins") return _.value.title;
      const E = ($ = _.value) == null ? void 0 : $.moduleTitle;
      return E ? n("ماژول " + E, E + " module") : l;
    }), f = I(() => {
      var E;
      return ((E = _.value) == null ? void 0 : E.title) ?? l;
    }), g = q(localStorage.getItem("admin-theme") === "dark"), S = q(!1), O = q(!1), R = Br();
    jt(() => {
      document.body.classList.toggle("dark", g.value), localStorage.setItem("admin-theme", g.value ? "dark" : "light");
    });
    async function V() {
      O.value = !0;
      try {
        const E = await fetch("/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
          body: "{}"
        });
        if (E.status === 204) return location.replace("/admin");
        R(await Ip(E) || ur.logout);
      } catch {
        R(ur.connection);
      }
      O.value = !1;
    }
    function x() {
      location.hash = _.value.page + (w.value ? "" : "/scalar");
    }
    return (E, A) => (C(), K(Fk, {
      dark: g.value,
      "onUpdate:dark": A[0] || (A[0] = ($) => g.value = $),
      rail: S.value,
      "onUpdate:rail": A[1] || (A[1] = ($) => S.value = $),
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
        L("button", {
          type: "button",
          class: "guide sign-out",
          disabled: O.value,
          onClick: V
        }, [
          B(Me, { name: "log-out" }),
          ye(G(n("خروج", "Sign out")), 1)
        ], 8, Mk)
      ]),
      navigation: T(() => [
        L("nav", {
          class: it(S.value ? "mini-nav" : "catalog-nav")
        }, [
          L("a", {
            href: "/admin",
            "aria-current": _.value ? void 0 : "page",
            "aria-label": m(l),
            title: m(l)
          }, [
            B(Me, {
              name: "layout-dashboard",
              size: 17
            }),
            S.value ? ee("", !0) : (C(), F("span", qk, G(m(l)), 1))
          ], 8, Dk),
          (C(), F(fe, null, qe(s, ($) => (C(), F(fe, { key: $ }, [
            S.value ? ee("", !0) : (C(), F("h3", Vk, G($), 1)),
            (C(!0), F(fe, null, qe(m(a).filter((U) => U.group === $), (U) => (C(), F("a", {
              key: U.page,
              href: "#" + U.page,
              "aria-current": _.value === U ? "page" : void 0,
              title: U.title,
              "aria-label": U.title
            }, [
              B(Me, {
                name: U.icon,
                size: 17
              }, null, 8, ["name"]),
              S.value ? ee("", !0) : (C(), F("span", Nk, G(U.title), 1))
            ], 8, Lk))), 128))
          ], 64))), 64))
        ], 2)
      ]),
      default: T(() => [
        L("div", Bk, [
          L("h1", null, G(b.value), 1)
        ]),
        L("div", jk, [
          B(m(Rp), {
            label: n("مسیر صفحه", "Breadcrumb"),
            items: [
              { text: n("پنل مدیریت", "Administration"), href: "/admin" },
              ..._.value && w.value ? [
                { text: f.value, href: "#" + _.value.page },
                {
                  text: m(o),
                  href: "#" + _.value.page + "/scalar",
                  onClick: v
                },
                { text: u.value || h.panel }
              ] : [{ text: f.value }]
            ]
          }, null, 8, ["label", "items"]),
          _.value ? (C(), K(Ze, {
            key: 0,
            size: "sm",
            tone: "info",
            variant: "soft",
            onClick: x
          }, {
            default: T(() => [
              ye(G(w.value ? n("بازگشت", "Back") : m(o)), 1),
              B(Me, {
                name: w.value ? "chevron-left" : "clipboard-list"
              }, null, 8, ["name"])
            ]),
            _: 1
          })) : ee("", !0)
        ]),
        _.value ? (C(), F(fe, { key: 0 }, [
          w.value ? (C(), F("iframe", {
            key: 0,
            ref_key: "docsFrame",
            ref: d,
            onLoad: p,
            onScalarSource: p,
            title: m(o),
            src: "/admin/docs/" + encodeURIComponent(_.value.module) + "?panel=1&mode=" + (g.value ? "dark" : "light")
          }, null, 40, Uk)) : (C(), K(Xl(_.value.component), {
            key: _.value.page
          }))
        ], 64)) : ee("", !0)
      ]),
      _: 1
    }, 8, ["dark", "rail", "brand", "title", "menu", "light-label", "dark-label", "expand-label", "collapse-label"]));
  }
}, Kk = /* @__PURE__ */ ti(Hk, [["__scopeId", "data-v-992cd9a7"]]);
Ji({ render: () => pt(o1, null, () => pt(Kk)) }).mount(
  "#lab"
);
