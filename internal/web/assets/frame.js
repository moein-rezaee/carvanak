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
function ca(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Le = {}, No = [], Yt = () => {
}, Pc = () => !1, zl = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ns = (e) => e.startsWith("onUpdate:"), Ye = Object.assign, os = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Bp = Object.prototype.hasOwnProperty, He = (e, t) => Bp.call(e, t), Ce = Array.isArray, Bo = (e) => rl(e) === "[object Map]", xo = (e) => rl(e) === "[object Set]", ou = (e) => rl(e) === "[object Date]", jp = (e) => rl(e) === "[object RegExp]", Ee = (e) => typeof e == "function", nt = (e) => typeof e == "string", an = (e) => typeof e == "symbol", Ge = (e) => e !== null && typeof e == "object", ls = (e) => (Ge(e) || Ee(e)) && Ee(e.then) && Ee(e.catch), Ic = Object.prototype.toString, rl = (e) => Ic.call(e), Up = (e) => rl(e).slice(8, -1), da = (e) => rl(e) === "[object Object]", is = (e) => nt(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, jo = /* @__PURE__ */ ca(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), fa = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, Hp = /-\w/g, ft = fa(
  (e) => e.replace(Hp, (t) => t.slice(1).toUpperCase())
), Kp = /\B([A-Z])/g, Vt = fa(
  (e) => e.replace(Kp, "-$1").toLowerCase()
), Wl = fa((e) => e.charAt(0).toUpperCase() + e.slice(1)), Uo = fa(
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
const pa = () => lu || (lu = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {}), zp = "Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol", Wp = /* @__PURE__ */ ca(zp);
function Xt(e) {
  if (Ce(e)) {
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
  else if (Ce(e))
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
const Zp = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Qp = /* @__PURE__ */ ca(Zp);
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
  if (n = an(e), o = an(t), n || o)
    return e === t;
  if (n = Ce(e), o = Ce(t), n || o)
    return n && o ? ev(e, t) : !1;
  if (n = Ge(e), o = Ge(t), n || o) {
    if (!n || !o)
      return !1;
    const l = Object.keys(e).length, i = Object.keys(t).length;
    if (l !== i)
      return !1;
    for (const a in e) {
      const r = e.hasOwnProperty(a), s = t.hasOwnProperty(a);
      if (r && !s || !r && s || !eo(e[a], t[a]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function va(e, t) {
  return e.findIndex((n) => eo(n, t));
}
const Fc = (e) => !!(e && e.__v_isRef === !0), z = (e) => nt(e) ? e : e == null ? "" : Ce(e) || Ge(e) && (e.toString === Ic || !Ee(e.toString)) ? Fc(e) ? z(e.value) : JSON.stringify(e, Mc, 2) : String(e), Mc = (e, t) => Fc(t) ? Mc(e, t.value) : Bo(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [o, l], i) => (n[Ha(o, i) + " =>"] = l, n),
    {}
  )
} : xo(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Ha(n))
} : an(t) ? Ha(t) : Ge(t) && !Ce(t) && !da(t) ? String(t) : t, Ha = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    an(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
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
class as {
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
function rs(e) {
  return new as(e);
}
function ko() {
  return St;
}
function So(e, t = !1) {
  St && St.cleanups.push(e);
}
let Qe;
const Ka = /* @__PURE__ */ new WeakSet();
class Fl {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, St && St.active && St.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Ka.has(this) && (Ka.delete(this), this.trigger()));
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
    this.flags & 64 ? Ka.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    wr(this) && this.run();
  }
  get dirty() {
    return wr(this);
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
function wr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Nc(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Nc(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ml) || (e.globalVersion = Ml, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !wr(e))))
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
class ha {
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
), Cr = Symbol(
  ""
), Dl = Symbol(
  ""
);
function Et(e, t, n) {
  if (ln && Qe) {
    let o = Mi.get(e);
    o || Mi.set(e, o = /* @__PURE__ */ new Map());
    let l = o.get(n);
    l || (o.set(n, l = new ha()), l.map = o, l.key = n), l.track();
  }
}
function Sn(e, t, n, o, l, i) {
  const a = Mi.get(e);
  if (!a) {
    Ml++;
    return;
  }
  const r = (s) => {
    s && s.trigger();
  };
  if (ss(), t === "clear")
    a.forEach(r);
  else {
    const s = Ce(e), c = s && is(n);
    if (s && n === "length") {
      const u = Number(o);
      a.forEach((d, h) => {
        (h === "length" || h === Dl || !an(h) && h >= u) && r(d);
      });
    } else
      switch ((n !== void 0 || a.has(void 0)) && r(a.get(n)), c && r(a.get(Dl)), t) {
        case "add":
          s ? c && r(a.get("length")) : (r(a.get(co)), Bo(e) && r(a.get(Cr)));
          break;
        case "delete":
          s || (r(a.get(co)), Bo(e) && r(a.get(Cr)));
          break;
        case "set":
          Bo(e) && r(a.get(co));
          break;
      }
  }
  us();
}
function av(e, t) {
  const n = Mi.get(e);
  return n && n.get(t);
}
function Io(e) {
  const t = Me(e);
  return t === e ? t : (Et(t, "iterate", Dl), Bt(e) ? t : t.map(mt));
}
function ma(e) {
  return Et(e = Me(e), "iterate", Dl), e;
}
const rv = {
  __proto__: null,
  [Symbol.iterator]() {
    return za(this, Symbol.iterator, mt);
  },
  concat(...e) {
    return Io(this).concat(
      ...e.map((t) => Ce(t) ? Io(t) : t)
    );
  },
  entries() {
    return za(this, "entries", (e) => (e[1] = mt(e[1]), e));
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
    return Wa(this, "includes", e);
  },
  indexOf(...e) {
    return Wa(this, "indexOf", e);
  },
  join(e) {
    return Io(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Wa(this, "lastIndexOf", e);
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
    return au(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return au(this, "reduceRight", e, t);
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
    return za(this, "values", mt);
  }
};
function za(e, t, n) {
  const o = ma(e), l = o[t]();
  return o !== e && !Bt(e) && (l._next = l.next, l.next = () => {
    const i = l._next();
    return i.done || (i.value = n(i.value)), i;
  }), l;
}
const sv = Array.prototype;
function wn(e, t, n, o, l, i) {
  const a = ma(e), r = a !== e && !Bt(e), s = a[t];
  if (s !== sv[t]) {
    const d = s.apply(e, i);
    return r ? mt(d) : d;
  }
  let c = n;
  a !== e && (r ? c = function(d, h) {
    return n.call(this, mt(d), h, e);
  } : n.length > 2 && (c = function(d, h) {
    return n.call(this, d, h, e);
  }));
  const u = s.call(a, c, o);
  return r && l ? l(u) : u;
}
function au(e, t, n, o) {
  const l = ma(e);
  let i = n;
  return l !== e && (Bt(e) ? n.length > 3 && (i = function(a, r, s) {
    return n.call(this, a, r, s, e);
  }) : i = function(a, r, s) {
    return n.call(this, a, mt(r), s, e);
  }), l[t](i, ...o);
}
function Wa(e, t, n) {
  const o = Me(e);
  Et(o, "iterate", Dl);
  const l = o[t](...n);
  return (l === -1 || l === !1) && ba(n[0]) ? (n[0] = Me(n[0]), o[t](...n)) : l;
}
function bl(e, t, n = []) {
  Pn(), ss();
  const o = Me(e)[t].apply(e, n);
  return us(), In(), o;
}
const uv = /* @__PURE__ */ ca("__proto__,__v_isRef,__isVue"), Uc = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(an)
);
function cv(e) {
  an(e) || (e = String(e));
  const t = Me(this);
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
    const a = Ce(t);
    if (!l) {
      let s;
      if (a && (s = rv[n]))
        return s;
      if (n === "hasOwnProperty")
        return cv;
    }
    const r = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      rt(t) ? t : o
    );
    if ((an(n) ? Uc.has(n) : uv(n)) || (l || Et(t, "get", n), i))
      return r;
    if (rt(r)) {
      const s = a && is(n) ? r : r.value;
      return l && Ge(s) ? Di(s) : s;
    }
    return Ge(r) ? l ? Di(r) : Dn(r) : r;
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
      if (!Bt(o) && !Rn(o) && (i = Me(i), o = Me(o)), !Ce(t) && rt(i) && !rt(o))
        return s || (i.value = o), !0;
    }
    const a = Ce(t) && is(n) ? Number(n) < t.length : He(t, n), r = Reflect.set(
      t,
      n,
      o,
      rt(t) ? t : l
    );
    return t === Me(l) && (a ? $t(o, i) && Sn(t, "set", n, o) : Sn(t, "add", n, o)), r;
  }
  deleteProperty(t, n) {
    const o = He(t, n);
    t[n];
    const l = Reflect.deleteProperty(t, n);
    return l && o && Sn(t, "delete", n, void 0), l;
  }
  has(t, n) {
    const o = Reflect.has(t, n);
    return (!an(n) || !Uc.has(n)) && Et(t, "has", n), o;
  }
  ownKeys(t) {
    return Et(
      t,
      "iterate",
      Ce(t) ? "length" : co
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
const dv = /* @__PURE__ */ new Kc(), fv = /* @__PURE__ */ new zc(), pv = /* @__PURE__ */ new Kc(!0), vv = /* @__PURE__ */ new zc(!0), xr = (e) => e, ni = (e) => Reflect.getPrototypeOf(e);
function hv(e, t, n) {
  return function(...o) {
    const l = this.__v_raw, i = Me(l), a = Bo(i), r = e === "entries" || e === Symbol.iterator && a, s = e === "keys" && a, c = l[e](...o), u = n ? xr : t ? Vi : mt;
    return !t && Et(
      i,
      "iterate",
      s ? Cr : co
    ), {
      // iterator protocol
      next() {
        const { value: d, done: h } = c.next();
        return h ? { value: d, done: h } : {
          value: r ? [u(d[0]), u(d[1])] : u(d),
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
      const i = this.__v_raw, a = Me(i), r = Me(l);
      e || ($t(l, r) && Et(a, "get", l), Et(a, "get", r));
      const { has: s } = ni(a), c = t ? xr : e ? Vi : mt;
      if (s.call(a, l))
        return c(i.get(l));
      if (s.call(a, r))
        return c(i.get(r));
      i !== a && i.get(l);
    },
    get size() {
      const l = this.__v_raw;
      return !e && Et(Me(l), "iterate", co), l.size;
    },
    has(l) {
      const i = this.__v_raw, a = Me(i), r = Me(l);
      return e || ($t(l, r) && Et(a, "has", l), Et(a, "has", r)), l === r ? i.has(l) : i.has(l) || i.has(r);
    },
    forEach(l, i) {
      const a = this, r = a.__v_raw, s = Me(r), c = t ? xr : e ? Vi : mt;
      return !e && Et(s, "iterate", co), r.forEach((u, d) => l.call(i, c(u), c(d), a));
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
        !t && !Bt(l) && !Rn(l) && (l = Me(l));
        const i = Me(this);
        return ni(i).has.call(i, l) || (i.add(l), Sn(i, "add", l, l)), this;
      },
      set(l, i) {
        !t && !Bt(i) && !Rn(i) && (i = Me(i));
        const a = Me(this), { has: r, get: s } = ni(a);
        let c = r.call(a, l);
        c || (l = Me(l), c = r.call(a, l));
        const u = s.call(a, l);
        return a.set(l, i), c ? $t(i, u) && Sn(a, "set", l, i) : Sn(a, "add", l, i), this;
      },
      delete(l) {
        const i = Me(this), { has: a, get: r } = ni(i);
        let s = a.call(i, l);
        s || (l = Me(l), s = a.call(i, l)), r && r.call(i, l);
        const c = i.delete(l);
        return s && Sn(i, "delete", l, void 0), c;
      },
      clear() {
        const l = Me(this), i = l.size !== 0, a = l.clear();
        return i && Sn(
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
    n[l] = hv(l, e, t);
  }), n;
}
function ga(e, t) {
  const n = mv(e, t);
  return (o, l, i) => l === "__v_isReactive" ? !e : l === "__v_isReadonly" ? e : l === "__v_raw" ? o : Reflect.get(
    He(n, l) && l in o ? n : o,
    l,
    i
  );
}
const gv = {
  get: /* @__PURE__ */ ga(!1, !1)
}, yv = {
  get: /* @__PURE__ */ ga(!1, !0)
}, bv = {
  get: /* @__PURE__ */ ga(!0, !1)
}, _v = {
  get: /* @__PURE__ */ ga(!0, !0)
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
  return Rn(e) ? e : ya(
    e,
    !1,
    dv,
    gv,
    Wc
  );
}
function ds(e) {
  return ya(
    e,
    !1,
    pv,
    yv,
    Gc
  );
}
function Di(e) {
  return ya(
    e,
    !0,
    fv,
    bv,
    Yc
  );
}
function xn(e) {
  return ya(
    e,
    !0,
    vv,
    _v,
    Xc
  );
}
function ya(e, t, n, o, l) {
  if (!Ge(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = Cv(e);
  if (i === 0)
    return e;
  const a = l.get(e);
  if (a)
    return a;
  const r = new Proxy(
    e,
    i === 2 ? o : n
  );
  return l.set(e, r), r;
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
function ba(e) {
  return e ? !!e.__v_raw : !1;
}
function Me(e) {
  const t = e && e.__v_raw;
  return t ? Me(t) : e;
}
function qi(e) {
  return !He(e, "__v_skip") && Object.isExtensible(e) && Rc(e, "__v_skip", !0), e;
}
const mt = (e) => Ge(e) ? Dn(e) : e, Vi = (e) => Ge(e) ? Di(e) : e;
function rt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function q(e) {
  return Jc(e, !1);
}
function st(e) {
  return Jc(e, !0);
}
function Jc(e, t) {
  return rt(e) ? e : new xv(e, t);
}
class xv {
  constructor(t, n) {
    this.dep = new ha(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Me(t), this._value = n ? t : mt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, o = this.__v_isShallow || Bt(t) || Rn(t);
    t = o ? t : Me(t), $t(t, n) && (this._rawValue = t, this._value = o ? t : mt(t), this.dep.trigger());
  }
}
function Zc(e) {
  e.dep && e.dep.trigger();
}
function m(e) {
  return rt(e) ? e.value : e;
}
function tt(e) {
  return Ee(e) ? e() : m(e);
}
const kv = {
  get: (e, t, n) => t === "__v_raw" ? e : m(Reflect.get(e, t, n)),
  set: (e, t, n, o) => {
    const l = e[t];
    return rt(l) && !rt(n) ? (l.value = n, !0) : Reflect.set(e, t, n, o);
  }
};
function fs(e) {
  return pn(e) ? e : new Proxy(e, kv);
}
class Sv {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new ha(), { get: o, set: l } = t(n.track.bind(n), n.trigger.bind(n));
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
  const t = Ce(e) ? new Array(e.length) : {};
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
    return av(Me(this._object), this._key);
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
  return rt(e) ? e : Ee(e) ? new Ov(e) : Ge(e) && arguments.length > 1 ? Qc(e, t, n) : q(e);
}
function Qc(e, t, n) {
  const o = e[t];
  return rt(o) ? o : new Ev(e, t, n);
}
class Av {
  constructor(t, n, o) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new ha(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ml - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = o;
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
  return Ee(e) ? o = e : (o = e.get, l = e.set), new Av(o, l, n);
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
function $v(e, t, n = Le) {
  const { immediate: o, deep: l, once: i, scheduler: a, augmentJob: r, call: s } = n, c = (g) => l ? g : Bt(g) || l === !1 || l === 0 ? En(g, 1) : En(g);
  let u, d, h, p, v = !1, y = !1;
  if (rt(e) ? (d = () => e.value, v = Bt(e)) : pn(e) ? (d = () => c(e), v = !0) : Ce(e) ? (y = !0, v = e.some((g) => pn(g) || Bt(g)), d = () => e.map((g) => {
    if (rt(g))
      return g.value;
    if (pn(g))
      return c(g);
    if (Ee(g))
      return s ? s(g, 2) : g();
  })) : Ee(e) ? t ? d = s ? () => s(e, 2) : e : d = () => {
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
    const g = d, k = l === !0 ? 1 / 0 : l;
    d = () => En(g(), k);
  }
  const w = ko(), _ = () => {
    u.stop(), w && w.active && os(w.effects, u);
  };
  if (i && t) {
    const g = t;
    t = (...k) => {
      g(...k), _();
    };
  }
  let b = y ? new Array(e.length).fill(li) : li;
  const f = (g) => {
    if (!(!(u.flags & 1) || !u.dirty && !g))
      if (t) {
        const k = u.run();
        if (l || v || (y ? k.some((O, R) => $t(O, b[R])) : $t(k, b))) {
          h && h();
          const O = Hn;
          Hn = u;
          try {
            const R = [
              k,
              // pass undefined as the old value when it's changed for the first time
              b === li ? void 0 : y && b[0] === li ? [] : b,
              p
            ];
            b = k, s ? s(t, 3, R) : (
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
  return r && r(f), u = new Fl(d), u.scheduler = a ? () => a(f, !1) : f, p = (g) => ed(g, !1, u), h = u.onStop = () => {
    const g = Li.get(u);
    if (g) {
      if (s)
        s(g, 4);
      else
        for (const k of g) k();
      Li.delete(u);
    }
  }, t ? o ? f(!0) : b = u.run() : a ? a(f.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function En(e, t = 1 / 0, n) {
  if (t <= 0 || !Ge(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, rt(e))
    En(e.value, t, n);
  else if (Ce(e))
    for (let o = 0; o < e.length; o++)
      En(e[o], t, n);
  else if (xo(e) || Bo(e))
    e.forEach((o) => {
      En(o, t, n);
    });
  else if (da(e)) {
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
  if (Ee(e)) {
    const l = sl(e, t, n, o);
    return l && ls(l) && l.catch((i) => {
      Eo(i, t, n);
    }), l;
  }
  if (Ce(e)) {
    const l = [];
    for (let i = 0; i < e.length; i++)
      l.push(Qt(e[i], t, n, o));
    return l;
  }
}
function Eo(e, t, n, o = !0) {
  const l = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: a } = t && t.appContext.config || Le;
  if (t) {
    let r = t.parent;
    const s = t.proxy, c = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; r; ) {
      const u = r.ec;
      if (u) {
        for (let d = 0; d < u.length; d++)
          if (u[d](e, s, c) === !1)
            return;
      }
      r = r.parent;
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
  Lv(e, n, l, o, a);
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
function ze(e) {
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
  Ce(e) ? Ko.push(...e) : Kn && e.id === -1 ? Kn.splice(Mo + 1, 0, e) : e.flags & 1 || (Ko.push(e), e.flags |= 1), od();
}
function ru(e, t, n = dn + 1) {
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
let yt = null, _a = null;
function Ll(e) {
  const t = yt;
  return yt = e, _a = e && e.type.__scopeId || null, t;
}
function Bv(e) {
  _a = e;
}
function jv() {
  _a = null;
}
const Uv = (e) => T;
function T(e, t = yt, n) {
  if (!t || e._n)
    return e;
  const o = (...l) => {
    o._d && jl(-1);
    const i = Ll(t);
    let a;
    try {
      a = e(...l);
    } finally {
      Ll(i), o._d && jl(1);
    }
    return a;
  };
  return o._n = !0, o._c = !0, o._d = !0, o;
}
function Ot(e, t) {
  if (yt === null)
    return e;
  const n = Ql(yt), o = e.dirs || (e.dirs = []);
  for (let l = 0; l < t.length; l++) {
    let [i, a, r, s = Le] = t[l];
    i && (Ee(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && En(a), o.push({
      dir: i,
      instance: n,
      value: a,
      oldValue: void 0,
      arg: r,
      modifiers: s
    }));
  }
  return e;
}
function fn(e, t, n, o) {
  const l = e.dirs, i = t && t.dirs;
  for (let a = 0; a < l.length; a++) {
    const r = l[a];
    i && (r.oldValue = i[a].value);
    let s = r.dir[o];
    s && (Pn(), Qt(s, n, 8, [
      e.el,
      r,
      e,
      t
    ]), In());
  }
}
const ad = Symbol("_vte"), rd = (e) => e.__isTeleport, Tl = (e) => e && (e.disabled || e.disabled === ""), su = (e) => e && (e.defer || e.defer === ""), uu = (e) => typeof SVGElement < "u" && e instanceof SVGElement, cu = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, kr = (e, t) => {
  const n = e && e.to;
  return nt(n) ? t ? t(n) : null : n;
}, sd = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, o, l, i, a, r, s, c) {
    const {
      mc: u,
      pc: d,
      pbc: h,
      o: { insert: p, querySelector: v, createText: y, createComment: w }
    } = c, _ = Tl(t.props);
    let { shapeFlag: b, children: f, dynamicChildren: g } = t;
    if (e == null) {
      const k = t.el = y(""), O = t.anchor = y("");
      p(k, n, o), p(O, n, o);
      const R = (x, S) => {
        b & 16 && u(
          f,
          x,
          S,
          l,
          i,
          a,
          r,
          s
        );
      }, V = () => {
        const x = t.target = kr(t.props, v), S = ud(x, t, y, p);
        x && (a !== "svg" && uu(x) ? a = "svg" : a !== "mathml" && cu(x) && (a = "mathml"), l && l.isCE && (l.ce._teleportTargets || (l.ce._teleportTargets = /* @__PURE__ */ new Set())).add(x), _ || (R(x, S), xi(t, !1)));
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
            a,
            r,
            s,
            c
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const k = t.anchor = e.anchor, O = t.target = e.target, R = t.targetAnchor = e.targetAnchor, V = Tl(e.props), x = V ? n : O, S = V ? k : R;
      if (a === "svg" || uu(O) ? a = "svg" : (a === "mathml" || cu(O)) && (a = "mathml"), g ? (h(
        e.dynamicChildren,
        g,
        x,
        l,
        i,
        a,
        r
      ), Es(e, t, !0)) : s || d(
        e,
        t,
        x,
        S,
        l,
        i,
        a,
        r,
        !1
      ), _)
        V ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : ai(
          t,
          n,
          k,
          c,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const P = t.target = kr(
          t.props,
          v
        );
        P && ai(
          t,
          P,
          null,
          c,
          0
        );
      } else V && ai(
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
      shapeFlag: a,
      children: r,
      anchor: s,
      targetStart: c,
      targetAnchor: u,
      target: d,
      props: h
    } = e;
    if (d && (l(c), l(u)), i && l(s), a & 16) {
      const p = i || !Tl(h);
      for (let v = 0; v < r.length; v++) {
        const y = r[v];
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
  move: ai,
  hydrate: Hv
};
function ai(e, t, n, { o: { insert: o }, m: l }, i = 2) {
  i === 0 && o(e.targetAnchor, t, n);
  const { el: a, anchor: r, shapeFlag: s, children: c, props: u } = e, d = i === 2;
  if (d && o(a, t, n), (!d || Tl(u)) && s & 16)
    for (let h = 0; h < c.length; h++)
      l(
        c[h],
        t,
        n,
        2
      );
  d && o(r, t, n);
}
function Hv(e, t, n, o, l, i, {
  o: { nextSibling: a, parentNode: r, querySelector: s, insert: c, createText: u }
}, d) {
  function h(y, w, _, b) {
    w.anchor = d(
      a(y),
      w,
      r(y),
      n,
      o,
      l,
      i
    ), w.targetStart = _, w.targetAnchor = b;
  }
  const p = t.target = kr(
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
          y && a(y)
        );
      else {
        t.anchor = a(e);
        let w = y;
        for (; w; ) {
          if (w && w.nodeType === 8) {
            if (w.data === "teleport start anchor")
              t.targetStart = w;
            else if (w.data === "teleport anchor") {
              t.targetAnchor = w, p._lpa = t.targetAnchor && a(t.targetAnchor);
              break;
            }
          }
          w = a(w);
        }
        t.targetAnchor || ud(p, t, u, c), d(
          y && a(y),
          t,
          p,
          n,
          o,
          l,
          i
        );
      }
    xi(t, v);
  } else v && t.shapeFlag & 16 && h(e, t, e, a(e));
  return t.anchor && a(t.anchor);
}
const wa = sd;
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
  return l[ad] = i, e && (o(l, e), o(i, e)), i;
}
const kn = Symbol("_leaveCb"), ri = Symbol("_enterCb");
function ms() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return Be(() => {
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
      const l = t.default && Ca(t.default(), !0);
      if (!l || !l.length)
        return;
      const i = dd(l), a = Me(e), { mode: r } = a;
      if (o.isLeaving)
        return Ga(i);
      const s = du(i);
      if (!s)
        return Ga(i);
      let c = Jo(
        s,
        a,
        o,
        n,
        // #11061, ensure enterHooks is fresh after clone
        (d) => c = d
      );
      s.type !== at && $n(s, c);
      let u = n.subTree && du(n.subTree);
      if (u && u.type !== at && !nn(u, s) && cd(n).type !== at) {
        let d = Jo(
          u,
          a,
          o,
          n
        );
        if ($n(u, d), r === "out-in" && s.type !== at)
          return o.isLeaving = !0, d.afterLeave = () => {
            o.isLeaving = !1, n.job.flags & 8 || n.update(), delete d.afterLeave, u = void 0;
          }, Ga(i);
        r === "in-out" && s.type !== at ? d.delayLeave = (h, p, v) => {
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
      if (n.type !== at) {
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
    mode: a,
    persisted: r = !1,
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
  } = t, g = String(e.key), k = pd(n, e), O = (x, S) => {
    x && Qt(
      x,
      o,
      9,
      S
    );
  }, R = (x, S) => {
    const P = S[1];
    O(x, S), Ce(x) ? x.every((I) => I.length <= 1) && P() : x.length <= 1 && P();
  }, V = {
    mode: a,
    persisted: r,
    beforeEnter(x) {
      let S = s;
      if (!n.isMounted)
        if (i)
          S = w || s;
        else
          return;
      x[kn] && x[kn](
        !0
        /* cancelled */
      );
      const P = k[g];
      P && nn(e, P) && P.el[kn] && P.el[kn](), O(S, [x]);
    },
    enter(x) {
      let S = c, P = u, I = d;
      if (!n.isMounted)
        if (i)
          S = _ || c, P = b || u, I = f || d;
        else
          return;
      let U = !1;
      const Y = x[ri] = (G) => {
        U || (U = !0, G ? O(I, [x]) : O(P, [x]), V.delayedLeave && V.delayedLeave(), x[ri] = void 0);
      };
      S ? R(S, [x, Y]) : Y();
    },
    leave(x, S) {
      const P = String(e.key);
      if (x[ri] && x[ri](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return S();
      O(h, [x]);
      let I = !1;
      const U = x[kn] = (Y) => {
        I || (I = !0, S(), Y ? O(y, [x]) : O(v, [x]), x[kn] = void 0, k[P] === e && delete k[P]);
      };
      k[P] = e, p ? R(p, [x, U]) : U();
    },
    clone(x) {
      const S = Jo(
        x,
        t,
        n,
        o,
        l
      );
      return l && l(S), S;
    }
  };
  return V;
}
function Ga(e) {
  if (Yl(e))
    return e = rn(e), e.children = null, e;
}
function du(e) {
  if (!Yl(e))
    return rd(e.type) && e.children ? dd(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && Ee(n.default))
      return n.default();
  }
}
function $n(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, $n(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function Ca(e, t = !1, n) {
  let o = [], l = 0;
  for (let i = 0; i < e.length; i++) {
    let a = e[i];
    const r = n == null ? a.key : String(n) + String(a.key != null ? a.key : i);
    a.type === pe ? (a.patchFlag & 128 && l++, o = o.concat(
      Ca(a.children, t, r)
    )) : (t || a.type !== at) && o.push(r != null ? rn(a, { key: r }) : a);
  }
  if (l > 1)
    for (let i = 0; i < o.length; i++)
      o[i].patchFlag = -2;
  return o;
}
// @__NO_SIDE_EFFECTS__
function me(e, t) {
  return Ee(e) ? (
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
    const l = t.refs === Le ? t.refs = {} : t.refs;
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
  if (Ce(e)) {
    e.forEach(
      (v, y) => zo(
        v,
        t && (Ce(t) ? t[y] : t),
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
  const i = o.shapeFlag & 4 ? Ql(o.component) : o.el, a = l ? null : i, { i: r, r: s } = e, c = t && t.r, u = r.refs === Le ? r.refs = {} : r.refs, d = r.setupState, h = Me(d), p = d === Le ? Pc : (v) => He(h, v);
  if (c != null && c !== s) {
    if (fu(t), nt(c))
      u[c] = null, p(c) && (d[c] = null);
    else if (rt(c)) {
      c.value = null;
      const v = t;
      v.k && (u[v.k] = null);
    }
  }
  if (Ee(s))
    sl(s, r, 12, [a, u]);
  else {
    const v = nt(s), y = rt(s);
    if (v || y) {
      const w = () => {
        if (e.f) {
          const _ = v ? p(s) ? d[s] : u[s] : s.value;
          if (l)
            Ce(_) && os(_, i);
          else if (Ce(_))
            _.includes(i) || _.push(i);
          else if (v)
            u[s] = [i], p(s) && (d[s] = u[s]);
          else {
            const b = [i];
            s.value = b, e.k && (u[e.k] = b);
          }
        } else v ? (u[s] = a, p(s) && (d[s] = a)) : y && (s.value = a, e.k && (u[e.k] = a));
      };
      if (a) {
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
      parentNode: a,
      remove: r,
      insert: s,
      createComment: c
    }
  } = e, u = (f, g) => {
    if (!g.hasChildNodes()) {
      n(null, f, g), Bi(), g._vnode = f;
      return;
    }
    d(g.firstChild, f, null, null, null), Bi(), g._vnode = f;
  }, d = (f, g, k, O, R, V = !1) => {
    V = V || !!g.dynamicChildren;
    const x = qo(f) && f.data === "[", S = () => y(
      f,
      g,
      k,
      O,
      R,
      x
    ), { type: P, ref: I, shapeFlag: U, patchFlag: Y } = g;
    let G = f.nodeType;
    g.el = f, Y === -2 && (V = !1, g.dynamicChildren = null);
    let j = null;
    switch (P) {
      case Xn:
        G !== 3 ? g.children === "" ? (s(g.el = l(""), a(f), f), j = f) : j = S() : (f.data !== g.children && (Ro(), f.data = g.children), j = i(f));
        break;
      case at:
        b(f) ? (j = i(f), _(
          g.el = f.content.firstChild,
          f,
          k
        )) : G !== 8 || x ? j = S() : j = i(f);
        break;
      case po:
        if (x && (f = i(f), G = f.nodeType), G === 1 || G === 3) {
          j = f;
          const B = !g.children.length;
          for (let M = 0; M < g.staticCount; M++)
            B && (g.children += j.nodeType === 1 ? j.outerHTML : j.data), M === g.staticCount - 1 && (g.anchor = j), j = i(j);
          return x ? i(j) : j;
        } else
          S();
        break;
      case pe:
        x ? j = v(
          f,
          g,
          k,
          O,
          R,
          V
        ) : j = S();
        break;
      default:
        if (U & 1)
          (G !== 1 || g.type.toLowerCase() !== f.tagName.toLowerCase()) && !b(f) ? j = S() : j = h(
            f,
            g,
            k,
            O,
            R,
            V
          );
        else if (U & 6) {
          g.slotScopeIds = R;
          const B = a(f);
          if (x ? j = w(f) : qo(f) && f.data === "teleport start" ? j = w(f, f.data, "teleport end") : j = i(f), t(
            g,
            B,
            null,
            k,
            O,
            si(B),
            V
          ), Yn(g) && !g.type.__asyncResolved) {
            let M;
            x ? (M = N(pe), M.anchor = j ? j.previousSibling : B.lastChild) : M = f.nodeType === 3 ? _e("") : N("div"), M.el = f, g.component.subTree = M;
          }
        } else U & 64 ? G !== 8 ? j = S() : j = g.type.hydrate(
          f,
          g,
          k,
          O,
          R,
          V,
          e,
          p
        ) : U & 128 && (j = g.type.hydrate(
          f,
          g,
          k,
          O,
          si(a(f)),
          R,
          V,
          e,
          d
        ));
    }
    return I != null && zo(I, null, O, g), j;
  }, h = (f, g, k, O, R, V) => {
    V = V || !!g.dynamicChildren;
    const { type: x, props: S, patchFlag: P, shapeFlag: I, dirs: U, transition: Y } = g, G = x === "input" || x === "option";
    if (G || P !== -1) {
      U && fn(g, null, k, "created");
      let j = !1;
      if (b(f)) {
        j = Vd(
          null,
          // no need check parentSuspense in hydration
          Y
        ) && k && k.vnode.props && k.vnode.props.appear;
        const M = f.content.firstChild;
        if (j) {
          const te = M.getAttribute("class");
          te && (M.$cls = te), Y.beforeEnter(M);
        }
        _(M, f, k), g.el = f = M;
      }
      if (I & 16 && // skip if element has innerHTML / textContent
      !(S && (S.innerHTML || S.textContent))) {
        let M = p(
          f.firstChild,
          g,
          f,
          k,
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
          const te = M;
          M = M.nextSibling, r(te);
        }
      } else if (I & 8) {
        let M = g.children;
        M[0] === `
` && (f.tagName === "PRE" || f.tagName === "TEXTAREA") && (M = M.slice(1)), f.textContent !== M && (ui(
          f,
          0
          /* TEXT */
        ) || Ro(), f.textContent = g.children);
      }
      if (S) {
        if (G || !V || P & 48) {
          const M = f.tagName.includes("-");
          for (const te in S)
            (G && (te.endsWith("value") || te === "indeterminate") || zl(te) && !jo(te) || // force hydrate v-bind with .prop modifiers
            te[0] === "." || M) && o(f, te, null, S[te], void 0, k);
        } else if (S.onClick)
          o(
            f,
            "onClick",
            null,
            S.onClick,
            void 0,
            k
          );
        else if (P & 4 && pn(S.style))
          for (const M in S.style) S.style[M];
      }
      let B;
      (B = S && S.onVnodeBeforeMount) && Mt(B, k, g), U && fn(g, null, k, "beforeMount"), ((B = S && S.onVnodeMounted) || U || j) && zd(() => {
        B && Mt(B, k, g), j && Y.enter(f), U && fn(g, null, k, "mounted");
      }, O);
    }
    return f.nextSibling;
  }, p = (f, g, k, O, R, V, x) => {
    x = x || !!g.dynamicChildren;
    const S = g.children, P = S.length;
    for (let I = 0; I < P; I++) {
      const U = x ? S[I] : S[I] = Dt(S[I]), Y = U.type === Xn;
      f ? (Y && !x && I + 1 < P && Dt(S[I + 1]).type === Xn && (s(
        l(
          f.data.slice(U.children.length)
        ),
        k,
        i(f)
      ), f.data = U.children), f = d(
        f,
        U,
        O,
        R,
        V,
        x
      )) : Y && !U.children ? s(U.el = l(""), k) : (ui(
        k,
        1
        /* CHILDREN */
      ) || Ro(), n(
        null,
        U,
        k,
        null,
        O,
        R,
        si(k),
        V
      ));
    }
    return f;
  }, v = (f, g, k, O, R, V) => {
    const { slotScopeIds: x } = g;
    x && (R = R ? R.concat(x) : x);
    const S = a(f), P = p(
      i(f),
      g,
      S,
      k,
      O,
      R,
      V
    );
    return P && qo(P) && P.data === "]" ? i(g.anchor = P) : (Ro(), s(g.anchor = c("]"), S, P), P);
  }, y = (f, g, k, O, R, V) => {
    if (ui(
      f.parentElement,
      1
      /* CHILDREN */
    ) || Ro(), g.el = null, V) {
      const P = w(f);
      for (; ; ) {
        const I = i(f);
        if (I && I !== P)
          r(I);
        else
          break;
      }
    }
    const x = i(f), S = a(f);
    return r(f), n(
      null,
      g,
      S,
      x,
      k,
      O,
      si(S),
      R
    ), k && (k.vnode.el = g.el, Ta(k, g.el)), x;
  }, w = (f, g = "[", k = "]") => {
    let O = 0;
    for (; f; )
      if (f = i(f), f && qo(f) && (f.data === g && O++, f.data === k)) {
        if (O === 0)
          return i(f);
        O--;
      }
    return f;
  }, _ = (f, g, k) => {
    const O = g.parentNode;
    O && O.replaceChild(f, g);
    let R = k;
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
const Jv = pa().requestIdleCallback || ((e) => setTimeout(e, 1)), Zv = pa().cancelIdleCallback || ((e) => clearTimeout(e)), Qv = (e = 1e4) => (t) => {
  const n = Jv(t, { timeout: e });
  return () => Zv(n);
};
function eh(e) {
  const { top: t, left: n, bottom: o, right: l } = e.getBoundingClientRect(), { innerHeight: i, innerWidth: a } = window;
  return (t > 0 && t < i || o > 0 && o < i) && (n > 0 && n < a || l > 0 && l < a);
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
  const l = (a) => {
    o || (o = !0, i(), t(), a.target.dispatchEvent(new a.constructor(a.type, a)));
  }, i = () => {
    n((a) => {
      for (const r of e)
        a.removeEventListener(r, l);
    });
  };
  return n((a) => {
    for (const r of e)
      a.addEventListener(r, l, { once: !0 });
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
  Ee(e) && (e = { loader: e });
  const {
    loader: t,
    loadingComponent: n,
    errorComponent: o,
    delay: l = 200,
    hydrate: i,
    timeout: a,
    // undefined = never times out
    suspensible: r = !0,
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
  return /* @__PURE__ */ me({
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
          (k) => lh(v, k)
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
        return () => Ya(u, v);
      const y = (f) => {
        c = null, Eo(
          f,
          v,
          13,
          !o
        );
      };
      if (r && v.suspense || Zo)
        return p().then((f) => () => Ya(f, v)).catch((f) => (y(f), () => o ? N(o, {
          error: f
        }) : null));
      const w = q(!1), _ = q(), b = q(!!l);
      return l && setTimeout(() => {
        b.value = !1;
      }, l), a != null && setTimeout(() => {
        if (!w.value && !_.value) {
          const f = new Error(
            `Async component timed out after ${a}ms.`
          );
          y(f), _.value = f;
        }
      }, a), p().then(() => {
        w.value = !0, v.parent && Yl(v.parent.vnode) && v.parent.update();
      }).catch((f) => {
        y(f), _.value = f;
      }), () => {
        if (w.value && u)
          return Ya(u, v);
        if (_.value && o)
          return N(o, {
            error: _.value
          });
        if (n && !b.value)
          return N(n);
      };
    }
  });
}
function Ya(e, t) {
  const { ref: n, props: o, children: l, ce: i } = t.vnode, a = N(e, o, l);
  return a.ref = n, a.ce = i, delete t.vnode.ce, a;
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
    let a = null;
    const r = n.suspense, {
      renderer: {
        p: s,
        m: c,
        um: u,
        o: { createElement: d }
      }
    } = o, h = d("div");
    o.activate = (b, f, g, k, O) => {
      const R = b.component;
      c(b, f, g, 0, r), s(
        R.vnode,
        b,
        f,
        g,
        R,
        r,
        k,
        b.slotScopeIds,
        O
      ), dt(() => {
        R.isDeactivated = !1, R.a && Ho(R.a);
        const V = b.props && b.props.onVnodeMounted;
        V && Mt(V, R.parent, b);
      }, r);
    }, o.deactivate = (b) => {
      const f = b.component;
      Hi(f.m), Hi(f.a), c(b, h, null, 1, r), dt(() => {
        f.da && Ho(f.da);
        const g = b.props && b.props.onVnodeUnmounted;
        g && Mt(g, f.parent, b), f.isDeactivated = !0;
      }, r);
    };
    function p(b) {
      Xa(b), u(b, n, r, !0);
    }
    function v(b) {
      l.forEach((f, g) => {
        const k = Mr(f.type);
        k && !b(k) && y(g);
      });
    }
    function y(b) {
      const f = l.get(b);
      f && (!a || !nn(f, a)) ? p(f) : a && Xa(a), l.delete(b), i.delete(b);
    }
    ve(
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
    return Be(_), mn(_), bt(() => {
      l.forEach((b) => {
        const { subTree: f, suspense: g } = n, k = ci(f);
        if (b.type === k.type && b.key === k.key) {
          Xa(k);
          const O = k.component.da;
          O && dt(O, g);
          return;
        }
        p(b);
      });
    }), () => {
      if (w = null, !t.default)
        return a = null;
      const b = t.default(), f = b[0];
      if (b.length > 1)
        return a = null, b;
      if (!Fn(f) || !(f.shapeFlag & 4) && !(f.shapeFlag & 128))
        return a = null, f;
      let g = ci(f);
      if (g.type === at)
        return a = null, g;
      const k = g.type, O = Mr(
        Yn(g) ? g.type.__asyncResolved || {} : k
      ), { include: R, exclude: V, max: x } = e;
      if (R && (!O || !kl(R, O)) || V && O && kl(V, O))
        return g.shapeFlag &= -257, a = g, f;
      const S = g.key == null ? k : g.key, P = l.get(S);
      return g.el && (g = rn(g), f.shapeFlag & 128 && (f.ssContent = g)), w = S, P ? (g.el = P.el, g.component = P.component, g.transition && $n(g, g.transition), g.shapeFlag |= 512, i.delete(S), i.add(S)) : (i.add(S), x && i.size > parseInt(x, 10) && y(i.values().next().value)), g.shapeFlag |= 256, a = g, Ki(f.type) ? f : g;
    };
  }
}, ah = ih;
function kl(e, t) {
  return Ce(e) ? e.some((n) => kl(n, t)) : nt(e) ? e.split(",").includes(t) : jp(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function xa(e, t) {
  hd(e, "a", t);
}
function ka(e, t) {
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
  if (Sa(t, o, n), n) {
    let l = n.parent;
    for (; l && l.parent; )
      Yl(l.parent.vnode) && rh(o, t, n, l), l = l.parent;
  }
}
function rh(e, t, n, o) {
  const l = Sa(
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
function Xa(e) {
  e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function ci(e) {
  return e.shapeFlag & 128 ? e.ssContent : e;
}
function Sa(e, t, n = gt, o = !1) {
  if (n) {
    const l = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...a) => {
      Pn();
      const r = go(n), s = Qt(t, n, e, a);
      return r(), In(), s;
    });
    return o ? l.unshift(i) : l.push(i), i;
  }
}
const qn = (e) => (t, n = gt) => {
  (!Zo || e === "sp") && Sa(e, (...o) => t(...o), n);
}, bs = qn("bm"), Be = qn("m"), ul = qn(
  "bu"
), mn = qn("u"), bt = qn(
  "bum"
), _t = qn("um"), md = qn(
  "sp"
), gd = qn("rtg"), yd = qn("rtc");
function bd(e, t = gt) {
  Sa("ec", e, t);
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
      const r = Mr(
        i,
        !1
      );
      if (r && (r === t || r === ft(t) || r === Wl(ft(t))))
        return i;
    }
    const a = (
      // local registration
      // check instance[type] first which is resolved for options API
      hu(l[e] || i[e], t) || // global registration
      hu(l.appContext[e], t)
    );
    return !a && o ? i : a;
  }
}
function hu(e, t) {
  return e && (e[t] || e[ft(t)] || e[Wl(ft(t))]);
}
function qe(e, t, n, o) {
  let l;
  const i = n && n[o], a = Ce(e);
  if (a || nt(e)) {
    const r = a && pn(e);
    let s = !1, c = !1;
    r && (s = !Bt(e), c = Rn(e), e = ma(e)), l = new Array(e.length);
    for (let u = 0, d = e.length; u < d; u++)
      l[u] = t(
        s ? c ? Vi(mt(e[u])) : mt(e[u]) : e[u],
        u,
        void 0,
        i && i[u]
      );
  } else if (typeof e == "number") {
    l = new Array(e);
    for (let r = 0; r < e; r++)
      l[r] = t(r + 1, r, void 0, i && i[r]);
  } else if (Ge(e))
    if (e[Symbol.iterator])
      l = Array.from(
        e,
        (r, s) => t(r, s, void 0, i && i[s])
      );
    else {
      const r = Object.keys(e);
      l = new Array(r.length);
      for (let s = 0, c = r.length; s < c; s++) {
        const u = r[s];
        l[s] = t(e[u], u, s, i && i[s]);
      }
    }
  else
    l = [];
  return n && (n[o] = l), l;
}
function Ea(e, t) {
  for (let n = 0; n < t.length; n++) {
    const o = t[n];
    if (Ce(o))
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
    return t !== "default" && (n.name = t), C(), H(
      pe,
      null,
      [N("slot", n, o && o())],
      c ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), C();
  const a = i && Cs(i(n)), r = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  a && a.key, s = H(
    pe,
    {
      key: (r && !an(r) ? r : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!a && o ? "_fb" : "")
    },
    a || (o ? o() : []),
    a && e._ === 1 ? 64 : -2
  );
  return !l && s.scopeId && (s.slotScopeIds = [s.scopeId + "-s"]), i && i._c && (i._d = !0), s;
}
function Cs(e) {
  return e.some((t) => Fn(t) ? !(t.type === at || t.type === pe && !Cs(t.children)) : !0) ? e : null;
}
function wd(e, t) {
  const n = {};
  for (const o in e)
    n[t && /[A-Z]/.test(o) ? `on:${o}` : Uo(o)] = e[o];
  return n;
}
const Sr = (e) => e ? Zd(e) ? Ql(e) : Sr(e.parent) : null, Pl = (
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
    $parent: (e) => Sr(e.parent),
    $root: (e) => Sr(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => xs(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      hs(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = ze.bind(e.proxy)),
    $watch: (e) => Dh.bind(e)
  })
), Ja = (e, t) => e !== Le && !e.__isScriptSetup && He(e, t), Er = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: o, data: l, props: i, accessCache: a, type: r, appContext: s } = e;
    let c;
    if (t[0] !== "$") {
      const p = a[t];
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
        if (Ja(o, t))
          return a[t] = 1, o[t];
        if (l !== Le && He(l, t))
          return a[t] = 2, l[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (c = e.propsOptions[0]) && He(c, t)
        )
          return a[t] = 3, i[t];
        if (n !== Le && He(n, t))
          return a[t] = 4, n[t];
        Or && (a[t] = 0);
      }
    }
    const u = Pl[t];
    let d, h;
    if (u)
      return t === "$attrs" && Et(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (d = r.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== Le && He(n, t))
      return a[t] = 4, n[t];
    if (
      // global properties
      h = s.config.globalProperties, He(h, t)
    )
      return h[t];
  },
  set({ _: e }, t, n) {
    const { data: o, setupState: l, ctx: i } = e;
    return Ja(l, t) ? (l[t] = n, !0) : o !== Le && He(o, t) ? (o[t] = n, !0) : He(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: o, appContext: l, propsOptions: i, type: a }
  }, r) {
    let s, c;
    return !!(n[r] || e !== Le && r[0] !== "$" && He(e, r) || Ja(t, r) || (s = i[0]) && He(s, r) || He(o, r) || He(Pl, r) || He(l.config.globalProperties, r) || (c = a.__cssModules) && c[r]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : He(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
}, dh = /* @__PURE__ */ Ye({}, Er, {
  get(e, t) {
    if (t !== Symbol.unscopables)
      return Er.get(e, t, e);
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
  return Ce(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function kd(e, t) {
  const n = Nl(e);
  for (const o in t) {
    if (o.startsWith("__skip")) continue;
    let l = n[o];
    l ? Ce(l) || Ee(l) ? l = n[o] = { type: l, default: t[o] } : l.default = t[o] : l === null && (l = n[o] = { default: t[o] }), l && t[`__skip_${o}`] && (l.skipFactory = !0);
  }
  return n;
}
function Tt(e, t) {
  return !e || !t ? e || t : Ce(e) && Ce(t) ? e.concat(t) : Ye({}, Nl(e), Nl(t));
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
  return Rr(), ls(n) && (n = n.catch((o) => {
    throw go(t), o;
  })), [n, () => go(t)];
}
let Or = !0;
function wh(e) {
  const t = xs(e), n = e.proxy, o = e.ctx;
  Or = !1, t.beforeCreate && mu(t.beforeCreate, e, "bc");
  const {
    // state
    data: l,
    computed: i,
    methods: a,
    watch: r,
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
    render: k,
    renderTracked: O,
    renderTriggered: R,
    errorCaptured: V,
    serverPrefetch: x,
    // public API
    expose: S,
    inheritAttrs: P,
    // assets
    components: I,
    directives: U,
    filters: Y
  } = t;
  if (c && Ch(c, o, null), a)
    for (const B in a) {
      const M = a[B];
      Ee(M) && (o[B] = M.bind(n));
    }
  if (l) {
    const B = l.call(n, n);
    Ge(B) && (e.data = Dn(B));
  }
  if (Or = !0, i)
    for (const B in i) {
      const M = i[B], te = Ee(M) ? M.bind(n, n) : Ee(M.get) ? M.get.bind(n, n) : Yt, J = !Ee(M) && Ee(M.set) ? M.set.bind(n) : Yt, re = $({
        get: te,
        set: J
      });
      Object.defineProperty(o, B, {
        enumerable: !0,
        configurable: !0,
        get: () => re.value,
        set: (ne) => re.value = ne
      });
    }
  if (r)
    for (const B in r)
      Sd(r[B], o, n, B);
  if (s) {
    const B = Ee(s) ? s.call(n) : s;
    Reflect.ownKeys(B).forEach((M) => {
      cl(M, B[M]);
    });
  }
  u && mu(u, e, "c");
  function j(B, M) {
    Ce(M) ? M.forEach((te) => B(te.bind(n))) : M && B(M.bind(n));
  }
  if (j(bs, d), j(Be, h), j(ul, p), j(mn, v), j(xa, y), j(ka, w), j(bd, V), j(yd, O), j(gd, R), j(bt, b), j(_t, g), j(md, x), Ce(S))
    if (S.length) {
      const B = e.exposed || (e.exposed = {});
      S.forEach((M) => {
        Object.defineProperty(B, M, {
          get: () => n[M],
          set: (te) => n[M] = te,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  k && e.render === Yt && (e.render = k), P != null && (e.inheritAttrs = P), I && (e.components = I), U && (e.directives = U), x && ys(e);
}
function Ch(e, t, n = Yt) {
  Ce(e) && (e = Ar(e));
  for (const o in e) {
    const l = e[o];
    let i;
    Ge(l) ? "default" in l ? i = vn(
      l.from || o,
      l.default,
      !0
    ) : i = vn(l.from || o) : i = vn(l), rt(i) ? Object.defineProperty(t, o, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (a) => i.value = a
    }) : t[o] = i;
  }
}
function mu(e, t, n) {
  Qt(
    Ce(e) ? e.map((o) => o.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Sd(e, t, n, o) {
  let l = o.includes(".") ? jd(n, o) : () => n[o];
  if (nt(e)) {
    const i = t[e];
    Ee(i) && ve(l, i);
  } else if (Ee(e))
    ve(l, e.bind(n));
  else if (Ge(e))
    if (Ce(e))
      e.forEach((i) => Sd(i, t, n, o));
    else {
      const i = Ee(e.handler) ? e.handler.bind(n) : t[e.handler];
      Ee(i) && ve(l, i, e);
    }
}
function xs(e) {
  const t = e.type, { mixins: n, extends: o } = t, {
    mixins: l,
    optionsCache: i,
    config: { optionMergeStrategies: a }
  } = e.appContext, r = i.get(t);
  let s;
  return r ? s = r : !l.length && !n && !o ? s = t : (s = {}, l.length && l.forEach(
    (c) => Ui(s, c, a, !0)
  ), Ui(s, t, a)), Ge(t) && i.set(t, s), s;
}
function Ui(e, t, n, o = !1) {
  const { mixins: l, extends: i } = t;
  i && Ui(e, i, n, !0), l && l.forEach(
    (a) => Ui(e, a, n, !0)
  );
  for (const a in t)
    if (!(o && a === "expose")) {
      const r = xh[a] || n && n[a];
      e[a] = r ? r(e[a], t[a]) : t[a];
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
      Ee(e) ? e.call(this, this) : e,
      Ee(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function kh(e, t) {
  return Sl(Ar(e), Ar(t));
}
function Ar(e) {
  if (Ce(e)) {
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
  return e ? Ce(e) && Ce(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Ye(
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
    Ee(o) || (o = Ye({}, o)), l != null && !Ge(l) && (l = null);
    const i = Ed(), a = /* @__PURE__ */ new WeakSet(), r = [];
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
        return a.has(u) || (u && Ee(u.install) ? (a.add(u), u.install(c, ...d)) : Ee(u) && (a.add(u), u(c, ...d))), c;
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
          const p = c._ceVNode || N(o, l);
          return p.appContext = i, h === !0 ? h = "svg" : h === !1 && (h = void 0), d && t ? t(p, u) : e(p, u, h), s = !0, c._container = u, u.__vue_app__ = c, Ql(p.component);
        }
      },
      onUnmount(u) {
        r.push(u);
      },
      unmount() {
        s && (Qt(
          r,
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
      return n && Ee(t) ? t.call(o && o.proxy) : t;
  }
}
function Ah() {
  return !!(Xe() || fo);
}
const Od = {}, Ad = () => Object.create(Od), Td = (e) => Object.getPrototypeOf(e) === Od;
function Th(e, t, n, o = !1) {
  const l = {}, i = Ad();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Pd(e, t, l, i);
  for (const a in e.propsOptions[0])
    a in l || (l[a] = void 0);
  n ? e.props = o ? l : ds(l) : e.type.props ? e.props = l : e.props = i, e.attrs = i;
}
function Ph(e, t, n, o) {
  const {
    props: l,
    attrs: i,
    vnode: { patchFlag: a }
  } = e, r = Me(l), [s] = e.propsOptions;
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
        let h = u[d];
        if (Aa(e.emitsOptions, h))
          continue;
        const p = t[h];
        if (s)
          if (He(i, h))
            p !== i[h] && (i[h] = p, c = !0);
          else {
            const v = ft(h);
            l[v] = Tr(
              s,
              r,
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
    for (const d in r)
      (!t || // for camelCase
      !He(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = Vt(d)) === d || !He(t, u))) && (s ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[u] !== void 0) && (l[d] = Tr(
        s,
        r,
        d,
        void 0,
        e,
        !0
      )) : delete l[d]);
    if (i !== r)
      for (const d in i)
        (!t || !He(t, d)) && (delete i[d], c = !0);
  }
  c && Sn(e.attrs, "set", "");
}
function Pd(e, t, n, o) {
  const [l, i] = e.propsOptions;
  let a = !1, r;
  if (t)
    for (let s in t) {
      if (jo(s))
        continue;
      const c = t[s];
      let u;
      l && He(l, u = ft(s)) ? !i || !i.includes(u) ? n[u] = c : (r || (r = {}))[u] = c : Aa(e.emitsOptions, s) || (!(s in o) || c !== o[s]) && (o[s] = c, a = !0);
    }
  if (i) {
    const s = Me(n), c = r || Le;
    for (let u = 0; u < i.length; u++) {
      const d = i[u];
      n[d] = Tr(
        l,
        s,
        d,
        c[d],
        e,
        !He(c, d)
      );
    }
  }
  return a;
}
function Tr(e, t, n, o, l, i) {
  const a = e[n];
  if (a != null) {
    const r = He(a, "default");
    if (r && o === void 0) {
      const s = a.default;
      if (a.type !== Function && !a.skipFactory && Ee(s)) {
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
    a[
      0
      /* shouldCast */
    ] && (i && !r ? o = !1 : a[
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
  const i = e.props, a = {}, r = [];
  let s = !1;
  if (!Ee(e)) {
    const u = (d) => {
      s = !0;
      const [h, p] = Id(d, t, !0);
      Ye(a, h), p && r.push(...p);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!i && !s)
    return Ge(e) && o.set(e, No), No;
  if (Ce(i))
    for (let u = 0; u < i.length; u++) {
      const d = ft(i[u]);
      bu(d) && (a[d] = Le);
    }
  else if (i)
    for (const u in i) {
      const d = ft(u);
      if (bu(d)) {
        const h = i[u], p = a[d] = Ce(h) || Ee(h) ? { type: h } : Ye({}, h), v = p.type;
        let y = !1, w = !0;
        if (Ce(v))
          for (let _ = 0; _ < v.length; ++_) {
            const b = v[_], f = Ee(b) && b.name;
            if (f === "Boolean") {
              y = !0;
              break;
            } else f === "String" && (w = !1);
          }
        else
          y = Ee(v) && v.name === "Boolean";
        p[
          0
          /* shouldCast */
        ] = y, p[
          1
          /* shouldCastTrue */
        ] = w, (y || He(p, "default")) && r.push(d);
      }
    }
  const c = [a, r];
  return Ge(e) && o.set(e, c), c;
}
function bu(e) {
  return e[0] !== "$" && !jo(e);
}
const ks = (e) => e === "_" || e === "_ctx" || e === "$stable", Ss = (e) => Ce(e) ? e.map(Dt) : [Dt(e)], Rh = (e, t, n) => {
  if (t._n)
    return t;
  const o = T((...l) => Ss(t(...l)), n);
  return o._c = !1, o;
}, Rd = (e, t, n) => {
  const o = e._ctx;
  for (const l in e) {
    if (ks(l)) continue;
    const i = e[l];
    if (Ee(i))
      t[l] = Rh(l, i, o);
    else if (i != null) {
      const a = Ss(i);
      t[l] = () => a;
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
  let i = !0, a = Le;
  if (o.shapeFlag & 32) {
    const r = t._;
    r ? n && r === 1 ? i = !1 : Fd(l, t, n) : (i = !t.$stable, Rd(t, l)), a = t;
  } else t && ($d(e, t), a = { default: 1 });
  if (i)
    for (const r in l)
      !ks(r) && a[r] == null && delete l[r];
}, dt = zd;
function Md(e) {
  return qd(e);
}
function Dd(e) {
  return qd(e, Yv);
}
function qd(e, t) {
  const n = pa();
  n.__VUE__ = !0;
  const {
    insert: o,
    remove: l,
    patchProp: i,
    createElement: a,
    createText: r,
    createComment: s,
    setText: c,
    setElementText: u,
    parentNode: d,
    nextSibling: h,
    setScopeId: p = Yt,
    insertStaticContent: v
  } = e, y = (E, A, K, se = null, X = null, Q = null, he = void 0, de = null, ce = !!A.dynamicChildren) => {
    if (E === A)
      return;
    E && !nn(E, A) && (se = Se(E), ne(E, X, Q, !0), E = null), A.patchFlag === -2 && (ce = !1, A.dynamicChildren = null);
    const { type: ue, ref: xe, shapeFlag: ye } = A;
    switch (ue) {
      case Xn:
        w(E, A, K, se);
        break;
      case at:
        _(E, A, K, se);
        break;
      case po:
        E == null && b(A, K, se, he);
        break;
      case pe:
        I(
          E,
          A,
          K,
          se,
          X,
          Q,
          he,
          de,
          ce
        );
        break;
      default:
        ye & 1 ? k(
          E,
          A,
          K,
          se,
          X,
          Q,
          he,
          de,
          ce
        ) : ye & 6 ? U(
          E,
          A,
          K,
          se,
          X,
          Q,
          he,
          de,
          ce
        ) : (ye & 64 || ye & 128) && ue.process(
          E,
          A,
          K,
          se,
          X,
          Q,
          he,
          de,
          ce,
          ot
        );
    }
    xe != null && X ? zo(xe, E && E.ref, Q, A || E, !A) : xe == null && E && E.ref != null && zo(E.ref, null, Q, E, !0);
  }, w = (E, A, K, se) => {
    if (E == null)
      o(
        A.el = r(A.children),
        K,
        se
      );
    else {
      const X = A.el = E.el;
      A.children !== E.children && c(X, A.children);
    }
  }, _ = (E, A, K, se) => {
    E == null ? o(
      A.el = s(A.children || ""),
      K,
      se
    ) : A.el = E.el;
  }, b = (E, A, K, se) => {
    [E.el, E.anchor] = v(
      E.children,
      A,
      K,
      se,
      E.el,
      E.anchor
    );
  }, f = ({ el: E, anchor: A }, K, se) => {
    let X;
    for (; E && E !== A; )
      X = h(E), o(E, K, se), E = X;
    o(A, K, se);
  }, g = ({ el: E, anchor: A }) => {
    let K;
    for (; E && E !== A; )
      K = h(E), l(E), E = K;
    l(A);
  }, k = (E, A, K, se, X, Q, he, de, ce) => {
    A.type === "svg" ? he = "svg" : A.type === "math" && (he = "mathml"), E == null ? O(
      A,
      K,
      se,
      X,
      Q,
      he,
      de,
      ce
    ) : x(
      E,
      A,
      X,
      Q,
      he,
      de,
      ce
    );
  }, O = (E, A, K, se, X, Q, he, de) => {
    let ce, ue;
    const { props: xe, shapeFlag: ye, transition: we, dirs: W } = E;
    if (ce = E.el = a(
      E.type,
      Q,
      xe && xe.is,
      xe
    ), ye & 8 ? u(ce, E.children) : ye & 16 && V(
      E.children,
      ce,
      null,
      se,
      X,
      Za(E, Q),
      he,
      de
    ), W && fn(E, null, se, "created"), R(ce, E, E.scopeId, he, se), xe) {
      for (const fe in xe)
        fe !== "value" && !jo(fe) && i(ce, fe, null, xe[fe], Q, se);
      "value" in xe && i(ce, "value", null, xe.value, Q), (ue = xe.onVnodeBeforeMount) && Mt(ue, se, E);
    }
    W && fn(E, null, se, "beforeMount");
    const ie = Vd(X, we);
    ie && we.beforeEnter(ce), o(ce, A, K), ((ue = xe && xe.onVnodeMounted) || ie || W) && dt(() => {
      ue && Mt(ue, se, E), ie && we.enter(ce), W && fn(E, null, se, "mounted");
    }, X);
  }, R = (E, A, K, se, X) => {
    if (K && p(E, K), se)
      for (let Q = 0; Q < se.length; Q++)
        p(E, se[Q]);
    if (X) {
      let Q = X.subTree;
      if (A === Q || Ki(Q.type) && (Q.ssContent === A || Q.ssFallback === A)) {
        const he = X.vnode;
        R(
          E,
          he,
          he.scopeId,
          he.slotScopeIds,
          X.parent
        );
      }
    }
  }, V = (E, A, K, se, X, Q, he, de, ce = 0) => {
    for (let ue = ce; ue < E.length; ue++) {
      const xe = E[ue] = de ? zn(E[ue]) : Dt(E[ue]);
      y(
        null,
        xe,
        A,
        K,
        se,
        X,
        Q,
        he,
        de
      );
    }
  }, x = (E, A, K, se, X, Q, he) => {
    const de = A.el = E.el;
    let { patchFlag: ce, dynamicChildren: ue, dirs: xe } = A;
    ce |= E.patchFlag & 16;
    const ye = E.props || Le, we = A.props || Le;
    let W;
    if (K && ao(K, !1), (W = we.onVnodeBeforeUpdate) && Mt(W, K, A, E), xe && fn(A, E, K, "beforeUpdate"), K && ao(K, !0), (ye.innerHTML && we.innerHTML == null || ye.textContent && we.textContent == null) && u(de, ""), ue ? S(
      E.dynamicChildren,
      ue,
      de,
      K,
      se,
      Za(A, X),
      Q
    ) : he || M(
      E,
      A,
      de,
      null,
      K,
      se,
      Za(A, X),
      Q,
      !1
    ), ce > 0) {
      if (ce & 16)
        P(de, ye, we, K, X);
      else if (ce & 2 && ye.class !== we.class && i(de, "class", null, we.class, X), ce & 4 && i(de, "style", ye.style, we.style, X), ce & 8) {
        const ie = A.dynamicProps;
        for (let fe = 0; fe < ie.length; fe++) {
          const be = ie[fe], Oe = ye[be], Fe = we[be];
          (Fe !== Oe || be === "value") && i(de, be, Oe, Fe, X, K);
        }
      }
      ce & 1 && E.children !== A.children && u(de, A.children);
    } else !he && ue == null && P(de, ye, we, K, X);
    ((W = we.onVnodeUpdated) || xe) && dt(() => {
      W && Mt(W, K, A, E), xe && fn(A, E, K, "updated");
    }, se);
  }, S = (E, A, K, se, X, Q, he) => {
    for (let de = 0; de < A.length; de++) {
      const ce = E[de], ue = A[de], xe = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ce.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (ce.type === pe || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !nn(ce, ue) || // - In the case of a component, it could contain anything.
        ce.shapeFlag & 198) ? d(ce.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          K
        )
      );
      y(
        ce,
        ue,
        xe,
        null,
        se,
        X,
        Q,
        he,
        !0
      );
    }
  }, P = (E, A, K, se, X) => {
    if (A !== K) {
      if (A !== Le)
        for (const Q in A)
          !jo(Q) && !(Q in K) && i(
            E,
            Q,
            A[Q],
            null,
            X,
            se
          );
      for (const Q in K) {
        if (jo(Q)) continue;
        const he = K[Q], de = A[Q];
        he !== de && Q !== "value" && i(E, Q, de, he, X, se);
      }
      "value" in K && i(E, "value", A.value, K.value, X);
    }
  }, I = (E, A, K, se, X, Q, he, de, ce) => {
    const ue = A.el = E ? E.el : r(""), xe = A.anchor = E ? E.anchor : r("");
    let { patchFlag: ye, dynamicChildren: we, slotScopeIds: W } = A;
    W && (de = de ? de.concat(W) : W), E == null ? (o(ue, K, se), o(xe, K, se), V(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      A.children || [],
      K,
      xe,
      X,
      Q,
      he,
      de,
      ce
    )) : ye > 0 && ye & 64 && we && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    E.dynamicChildren ? (S(
      E.dynamicChildren,
      we,
      K,
      X,
      Q,
      he,
      de
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (A.key != null || X && A === X.subTree) && Es(
      E,
      A,
      !0
      /* shallow */
    )) : M(
      E,
      A,
      K,
      xe,
      X,
      Q,
      he,
      de,
      ce
    );
  }, U = (E, A, K, se, X, Q, he, de, ce) => {
    A.slotScopeIds = de, E == null ? A.shapeFlag & 512 ? X.ctx.activate(
      A,
      K,
      se,
      he,
      ce
    ) : Y(
      A,
      K,
      se,
      X,
      Q,
      he,
      ce
    ) : G(E, A, ce);
  }, Y = (E, A, K, se, X, Q, he) => {
    const de = E.component = Jd(
      E,
      se,
      X
    );
    if (Yl(E) && (de.ctx.renderer = ot), Qd(de, !1, he), de.asyncDep) {
      if (X && X.registerDep(de, j, he), !E.el) {
        const ce = de.subTree = N(at);
        _(null, ce, A, K), E.placeholder = ce.el;
      }
    } else
      j(
        de,
        E,
        A,
        K,
        X,
        Q,
        he
      );
  }, G = (E, A, K) => {
    const se = A.component = E.component;
    if (jh(E, A, K))
      if (se.asyncDep && !se.asyncResolved) {
        B(se, A, K);
        return;
      } else
        se.next = A, se.update();
    else
      A.el = E.el, se.vnode = A;
  }, j = (E, A, K, se, X, Q, he) => {
    const de = () => {
      if (E.isMounted) {
        let { next: ye, bu: we, u: W, parent: ie, vnode: fe } = E;
        {
          const Ue = Ld(E);
          if (Ue) {
            ye && (ye.el = fe.el, B(E, ye, he)), Ue.asyncDep.then(() => {
              E.isUnmounted || de();
            });
            return;
          }
        }
        let be = ye, Oe;
        ao(E, !1), ye ? (ye.el = fe.el, B(E, ye, he)) : ye = fe, we && Ho(we), (Oe = ye.props && ye.props.onVnodeBeforeUpdate) && Mt(Oe, ie, ye, fe), ao(E, !0);
        const Fe = ki(E), Ne = E.subTree;
        E.subTree = Fe, y(
          Ne,
          Fe,
          // parent may have changed if it's in a teleport
          d(Ne.el),
          // anchor may have changed if it's in a fragment
          Se(Ne),
          E,
          X,
          Q
        ), ye.el = Fe.el, be === null && Ta(E, Fe.el), W && dt(W, X), (Oe = ye.props && ye.props.onVnodeUpdated) && dt(
          () => Mt(Oe, ie, ye, fe),
          X
        );
      } else {
        let ye;
        const { el: we, props: W } = A, { bm: ie, m: fe, parent: be, root: Oe, type: Fe } = E, Ne = Yn(A);
        if (ao(E, !1), ie && Ho(ie), !Ne && (ye = W && W.onVnodeBeforeMount) && Mt(ye, be, A), ao(E, !0), we && Ke) {
          const Ue = () => {
            E.subTree = ki(E), Ke(
              we,
              E.subTree,
              E,
              X,
              null
            );
          };
          Ne && Fe.__asyncHydrate ? Fe.__asyncHydrate(
            we,
            E,
            Ue
          ) : Ue();
        } else {
          Oe.ce && // @ts-expect-error _def is private
          Oe.ce._def.shadowRoot !== !1 && Oe.ce._injectChildStyle(Fe);
          const Ue = E.subTree = ki(E);
          y(
            null,
            Ue,
            K,
            se,
            E,
            X,
            Q
          ), A.el = Ue.el;
        }
        if (fe && dt(fe, X), !Ne && (ye = W && W.onVnodeMounted)) {
          const Ue = A;
          dt(
            () => Mt(ye, be, Ue),
            X
          );
        }
        (A.shapeFlag & 256 || be && Yn(be.vnode) && be.vnode.shapeFlag & 256) && E.a && dt(E.a, X), E.isMounted = !0, A = K = se = null;
      }
    };
    E.scope.on();
    const ce = E.effect = new Fl(de);
    E.scope.off();
    const ue = E.update = ce.run.bind(ce), xe = E.job = ce.runIfDirty.bind(ce);
    xe.i = E, xe.id = E.uid, ce.scheduler = () => hs(xe), ao(E, !0), ue();
  }, B = (E, A, K) => {
    A.component = E;
    const se = E.vnode.props;
    E.vnode = A, E.next = null, Ph(E, A.props, se, K), Fh(E, A.children, K), Pn(), ru(E), In();
  }, M = (E, A, K, se, X, Q, he, de, ce = !1) => {
    const ue = E && E.children, xe = E ? E.shapeFlag : 0, ye = A.children, { patchFlag: we, shapeFlag: W } = A;
    if (we > 0) {
      if (we & 128) {
        J(
          ue,
          ye,
          K,
          se,
          X,
          Q,
          he,
          de,
          ce
        );
        return;
      } else if (we & 256) {
        te(
          ue,
          ye,
          K,
          se,
          X,
          Q,
          he,
          de,
          ce
        );
        return;
      }
    }
    W & 8 ? (xe & 16 && Ve(ue, X, Q), ye !== ue && u(K, ye)) : xe & 16 ? W & 16 ? J(
      ue,
      ye,
      K,
      se,
      X,
      Q,
      he,
      de,
      ce
    ) : Ve(ue, X, Q, !0) : (xe & 8 && u(K, ""), W & 16 && V(
      ye,
      K,
      se,
      X,
      Q,
      he,
      de,
      ce
    ));
  }, te = (E, A, K, se, X, Q, he, de, ce) => {
    E = E || No, A = A || No;
    const ue = E.length, xe = A.length, ye = Math.min(ue, xe);
    let we;
    for (we = 0; we < ye; we++) {
      const W = A[we] = ce ? zn(A[we]) : Dt(A[we]);
      y(
        E[we],
        W,
        K,
        null,
        X,
        Q,
        he,
        de,
        ce
      );
    }
    ue > xe ? Ve(
      E,
      X,
      Q,
      !0,
      !1,
      ye
    ) : V(
      A,
      K,
      se,
      X,
      Q,
      he,
      de,
      ce,
      ye
    );
  }, J = (E, A, K, se, X, Q, he, de, ce) => {
    let ue = 0;
    const xe = A.length;
    let ye = E.length - 1, we = xe - 1;
    for (; ue <= ye && ue <= we; ) {
      const W = E[ue], ie = A[ue] = ce ? zn(A[ue]) : Dt(A[ue]);
      if (nn(W, ie))
        y(
          W,
          ie,
          K,
          null,
          X,
          Q,
          he,
          de,
          ce
        );
      else
        break;
      ue++;
    }
    for (; ue <= ye && ue <= we; ) {
      const W = E[ye], ie = A[we] = ce ? zn(A[we]) : Dt(A[we]);
      if (nn(W, ie))
        y(
          W,
          ie,
          K,
          null,
          X,
          Q,
          he,
          de,
          ce
        );
      else
        break;
      ye--, we--;
    }
    if (ue > ye) {
      if (ue <= we) {
        const W = we + 1, ie = W < xe ? A[W].el : se;
        for (; ue <= we; )
          y(
            null,
            A[ue] = ce ? zn(A[ue]) : Dt(A[ue]),
            K,
            ie,
            X,
            Q,
            he,
            de,
            ce
          ), ue++;
      }
    } else if (ue > we)
      for (; ue <= ye; )
        ne(E[ue], X, Q, !0), ue++;
    else {
      const W = ue, ie = ue, fe = /* @__PURE__ */ new Map();
      for (ue = ie; ue <= we; ue++) {
        const Je = A[ue] = ce ? zn(A[ue]) : Dt(A[ue]);
        Je.key != null && fe.set(Je.key, ue);
      }
      let be, Oe = 0;
      const Fe = we - ie + 1;
      let Ne = !1, Ue = 0;
      const ht = new Array(Fe);
      for (ue = 0; ue < Fe; ue++) ht[ue] = 0;
      for (ue = W; ue <= ye; ue++) {
        const Je = E[ue];
        if (Oe >= Fe) {
          ne(Je, X, Q, !0);
          continue;
        }
        let ct;
        if (Je.key != null)
          ct = fe.get(Je.key);
        else
          for (be = ie; be <= we; be++)
            if (ht[be - ie] === 0 && nn(Je, A[be])) {
              ct = be;
              break;
            }
        ct === void 0 ? ne(Je, X, Q, !0) : (ht[ct - ie] = ue + 1, ct >= Ue ? Ue = ct : Ne = !0, y(
          Je,
          A[ct],
          K,
          null,
          X,
          Q,
          he,
          de,
          ce
        ), Oe++);
      }
      const Ht = Ne ? Mh(ht) : No;
      for (be = Ht.length - 1, ue = Fe - 1; ue >= 0; ue--) {
        const Je = ie + ue, ct = A[Je], Kt = A[Je + 1], wt = Je + 1 < xe ? (
          // #13559, fallback to el placeholder for unresolved async component
          Kt.el || Kt.placeholder
        ) : se;
        ht[ue] === 0 ? y(
          null,
          ct,
          K,
          wt,
          X,
          Q,
          he,
          de,
          ce
        ) : Ne && (be < 0 || ue !== Ht[be] ? re(ct, K, wt, 2) : be--);
      }
    }
  }, re = (E, A, K, se, X = null) => {
    const { el: Q, type: he, transition: de, children: ce, shapeFlag: ue } = E;
    if (ue & 6) {
      re(E.component.subTree, A, K, se);
      return;
    }
    if (ue & 128) {
      E.suspense.move(A, K, se);
      return;
    }
    if (ue & 64) {
      he.move(E, A, K, ot);
      return;
    }
    if (he === pe) {
      o(Q, A, K);
      for (let ye = 0; ye < ce.length; ye++)
        re(ce[ye], A, K, se);
      o(E.anchor, A, K);
      return;
    }
    if (he === po) {
      f(E, A, K);
      return;
    }
    if (se !== 2 && ue & 1 && de)
      if (se === 0)
        de.beforeEnter(Q), o(Q, A, K), dt(() => de.enter(Q), X);
      else {
        const { leave: ye, delayLeave: we, afterLeave: W } = de, ie = () => {
          E.ctx.isUnmounted ? l(Q) : o(Q, A, K);
        }, fe = () => {
          Q._isLeaving && Q[kn](
            !0
            /* cancelled */
          ), ye(Q, () => {
            ie(), W && W();
          });
        };
        we ? we(Q, ie, fe) : fe();
      }
    else
      o(Q, A, K);
  }, ne = (E, A, K, se = !1, X = !1) => {
    const {
      type: Q,
      props: he,
      ref: de,
      children: ce,
      dynamicChildren: ue,
      shapeFlag: xe,
      patchFlag: ye,
      dirs: we,
      cacheIndex: W
    } = E;
    if (ye === -2 && (X = !1), de != null && (Pn(), zo(de, null, K, E, !0), In()), W != null && (A.renderCache[W] = void 0), xe & 256) {
      A.ctx.deactivate(E);
      return;
    }
    const ie = xe & 1 && we, fe = !Yn(E);
    let be;
    if (fe && (be = he && he.onVnodeBeforeUnmount) && Mt(be, A, E), xe & 6)
      Ie(E.component, K, se);
    else {
      if (xe & 128) {
        E.suspense.unmount(K, se);
        return;
      }
      ie && fn(E, null, A, "beforeUnmount"), xe & 64 ? E.type.remove(
        E,
        A,
        K,
        ot,
        se
      ) : ue && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !ue.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (Q !== pe || ye > 0 && ye & 64) ? Ve(
        ue,
        A,
        K,
        !1,
        !0
      ) : (Q === pe && ye & 384 || !X && xe & 16) && Ve(ce, A, K), se && le(E);
    }
    (fe && (be = he && he.onVnodeUnmounted) || ie) && dt(() => {
      be && Mt(be, A, E), ie && fn(E, null, A, "unmounted");
    }, K);
  }, le = (E) => {
    const { type: A, el: K, anchor: se, transition: X } = E;
    if (A === pe) {
      Te(K, se);
      return;
    }
    if (A === po) {
      g(E);
      return;
    }
    const Q = () => {
      l(K), X && !X.persisted && X.afterLeave && X.afterLeave();
    };
    if (E.shapeFlag & 1 && X && !X.persisted) {
      const { leave: he, delayLeave: de } = X, ce = () => he(K, Q);
      de ? de(E.el, Q, ce) : ce();
    } else
      Q();
  }, Te = (E, A) => {
    let K;
    for (; E !== A; )
      K = h(E), l(E), E = K;
    l(A);
  }, Ie = (E, A, K) => {
    const { bum: se, scope: X, job: Q, subTree: he, um: de, m: ce, a: ue } = E;
    Hi(ce), Hi(ue), se && Ho(se), X.stop(), Q && (Q.flags |= 8, ne(he, E, A, K)), de && dt(de, A), dt(() => {
      E.isUnmounted = !0;
    }, A);
  }, Ve = (E, A, K, se = !1, X = !1, Q = 0) => {
    for (let he = Q; he < E.length; he++)
      ne(E[he], A, K, se, X);
  }, Se = (E) => {
    if (E.shapeFlag & 6)
      return Se(E.component.subTree);
    if (E.shapeFlag & 128)
      return E.suspense.next();
    const A = h(E.anchor || E.el), K = A && A[ad];
    return K ? h(K) : A;
  };
  let ge = !1;
  const $e = (E, A, K) => {
    E == null ? A._vnode && ne(A._vnode, null, null, !0) : y(
      A._vnode || null,
      E,
      A,
      null,
      null,
      null,
      K
    ), A._vnode = E, ge || (ge = !0, ru(), Bi(), ge = !1);
  }, ot = {
    p: y,
    um: ne,
    m: re,
    r: le,
    mt: Y,
    mc: V,
    pc: M,
    pbc: S,
    n: Se,
    o: e
  };
  let je, Ke;
  return t && ([je, Ke] = t(
    ot
  )), {
    render: $e,
    hydrate: je,
    createApp: Oh($e, je)
  };
}
function Za({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function ao({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Vd(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Es(e, t, n = !1) {
  const o = e.children, l = t.children;
  if (Ce(o) && Ce(l))
    for (let i = 0; i < o.length; i++) {
      const a = o[i];
      let r = l[i];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = l[i] = zn(l[i]), r.el = a.el), !n && r.patchFlag !== -2 && Es(a, r)), r.type === Xn && // avoid cached text nodes retaining detached dom nodes
      r.patchFlag !== -1 && (r.el = a.el), r.type === at && !r.el && (r.el = a.el);
    }
}
function Mh(e) {
  const t = e.slice(), n = [0];
  let o, l, i, a, r;
  const s = e.length;
  for (o = 0; o < s; o++) {
    const c = e[o];
    if (c !== 0) {
      if (l = n[n.length - 1], e[l] < c) {
        t[o] = l, n.push(o);
        continue;
      }
      for (i = 0, a = n.length - 1; i < a; )
        r = i + a >> 1, e[n[r]] < c ? i = r + 1 : a = r;
      c < e[n[i]] && (i > 0 && (t[o] = n[i - 1]), n[i] = o);
    }
  }
  for (i = n.length, a = n[i - 1]; i-- > 0; )
    n[i] = a, a = t[a];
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
function Oa(e, t) {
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
function ve(e, t, n) {
  return Zl(e, t, n);
}
function Zl(e, t, n = Le) {
  const { immediate: o, deep: l, flush: i, once: a } = n, r = Ye({}, n), s = t && o || !t && i !== "post";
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
  r.call = (p, v, y) => Qt(p, u, v, y);
  let d = !1;
  i === "post" ? r.scheduler = (p) => {
    dt(p, u && u.suspense);
  } : i !== "sync" && (d = !0, r.scheduler = (p, v) => {
    v ? p() : hs(p);
  }), r.augmentJob = (p) => {
    t && (p.flags |= 4), d && (p.flags |= 2, u && (p.id = u.uid, p.i = u));
  };
  const h = $v(e, t, r);
  return Zo && (c ? c.push(h) : s && h()), h;
}
function Dh(e, t, n) {
  const o = this.proxy, l = nt(e) ? e.includes(".") ? jd(o, e) : () => o[e] : e.bind(o, o);
  let i;
  Ee(t) ? i = t : (i = t.handler, n = t);
  const a = go(this), r = Zl(l, i.bind(o), n);
  return a(), r;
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
function Ut(e, t, n = Le) {
  const o = Xe(), l = ft(t), i = Vt(t), a = Ud(e, l), r = ps((s, c) => {
    let u, d = Le, h;
    return Os(() => {
      const p = e[l];
      $t(u, p) && (u = p, c());
    }), {
      get() {
        return s(), n.get ? n.get(u) : u;
      },
      set(p) {
        const v = n.set ? n.set(p) : p;
        if (!$t(v, u) && !(d !== Le && $t(p, d)))
          return;
        const y = o.vnode.props;
        y && // check if parent has passed v-model
        (t in y || l in y || i in y) && (`onUpdate:${t}` in y || `onUpdate:${l}` in y || `onUpdate:${i}` in y) || (u = p, c()), o.emit(`update:${t}`, v), $t(p, v) && $t(p, d) && !$t(v, h) && c(), d = p, h = v;
      }
    };
  });
  return r[Symbol.iterator] = () => {
    let s = 0;
    return {
      next() {
        return s < 2 ? { value: s++ ? a || Le : r, done: !1 } : { done: !0 };
      }
    };
  }, r;
}
const Ud = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ft(t)}Modifiers`] || e[`${Vt(t)}Modifiers`];
function qh(e, t, ...n) {
  if (e.isUnmounted) return;
  const o = e.vnode.props || Le;
  let l = n;
  const i = t.startsWith("update:"), a = i && Ud(o, t.slice(7));
  a && (a.trim && (l = n.map((u) => nt(u) ? u.trim() : u)), a.number && (l = n.map($i)));
  let r, s = o[r = Uo(t)] || // also try camelCase event handler (#2249)
  o[r = Uo(ft(t))];
  !s && i && (s = o[r = Uo(Vt(t))]), s && Qt(
    s,
    e,
    6,
    l
  );
  const c = o[r + "Once"];
  if (c) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[r])
      return;
    e.emitted[r] = !0, Qt(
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
  let a = {}, r = !1;
  if (!Ee(e)) {
    const s = (c) => {
      const u = Hd(c, t, !0);
      u && (r = !0, Ye(a, u));
    };
    !n && t.mixins.length && t.mixins.forEach(s), e.extends && s(e.extends), e.mixins && e.mixins.forEach(s);
  }
  return !i && !r ? (Ge(e) && o.set(e, null), null) : (Ce(i) ? i.forEach((s) => a[s] = null) : Ye(a, i), Ge(e) && o.set(e, a), a);
}
function Aa(e, t) {
  return !e || !zl(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), He(e, t[0].toLowerCase() + t.slice(1)) || He(e, Vt(t)) || He(e, t));
}
function ki(e) {
  const {
    type: t,
    vnode: n,
    proxy: o,
    withProxy: l,
    propsOptions: [i],
    slots: a,
    attrs: r,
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
      const g = l || o, k = g;
      _ = Dt(
        c.call(
          k,
          g,
          u,
          d,
          p,
          h,
          v
        )
      ), b = r;
    } else {
      const g = t;
      _ = Dt(
        g.length > 1 ? g(
          d,
          { attrs: r, slots: a, emit: s }
        ) : g(
          d,
          null
        )
      ), b = t.props ? r : Nh(r);
    }
  } catch (g) {
    Il.length = 0, Eo(g, e, 1), _ = N(at);
  }
  let f = _;
  if (b && y !== !1) {
    const g = Object.keys(b), { shapeFlag: k } = f;
    g.length && k & 7 && (i && g.some(ns) && (b = Bh(
      b,
      i
    )), f = rn(f, b, !1, !0));
  }
  return n.dirs && (f = rn(f, null, !1, !0), f.dirs = f.dirs ? f.dirs.concat(n.dirs) : n.dirs), n.transition && $n(f, n.transition), _ = f, Ll(w), _;
}
function Lh(e, t = !0) {
  let n;
  for (let o = 0; o < e.length; o++) {
    const l = e[o];
    if (Fn(l)) {
      if (l.type !== at || l.children === "v-if") {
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
  const { props: o, children: l, component: i } = e, { props: a, children: r, patchFlag: s } = t, c = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && s >= 0) {
    if (s & 1024)
      return !0;
    if (s & 16)
      return o ? _u(o, a, c) : !!a;
    if (s & 8) {
      const u = t.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        const h = u[d];
        if (a[h] !== o[h] && !Aa(c, h))
          return !0;
      }
    }
  } else
    return (l || r) && (!r || !r.$stable) ? !0 : o === a ? !1 : o ? a ? _u(o, a, c) : !0 : !!a;
  return !1;
}
function _u(e, t, n) {
  const o = Object.keys(t);
  if (o.length !== Object.keys(e).length)
    return !0;
  for (let l = 0; l < o.length; l++) {
    const i = o[l];
    if (t[i] !== e[i] && !Aa(n, i))
      return !0;
  }
  return !1;
}
function Ta({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const o = t.subTree;
    if (o.suspense && o.suspense.activeBranch === e && (o.el = e.el), o === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Ki = (e) => e.__isSuspense;
let Pr = 0;
const Uh = {
  name: "Suspense",
  // In order to make Suspense tree-shakable, we need to avoid importing it
  // directly in the renderer. The renderer checks for the __isSuspense flag
  // on a vnode's type and calls the `process` method, passing in renderer
  // internals.
  __isSuspense: !0,
  process(e, t, n, o, l, i, a, r, s, c) {
    if (e == null)
      Kh(
        t,
        n,
        o,
        l,
        i,
        a,
        r,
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
        a,
        r,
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
  Ee(n) && n();
}
function Kh(e, t, n, o, l, i, a, r, s) {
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
    a,
    r,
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
    a
  ), h.deps > 0 ? (Bl(e, "onPending"), Bl(e, "onFallback"), c(
    null,
    e.ssFallback,
    t,
    n,
    o,
    null,
    // fallback tree will not have suspense context
    i,
    a
  ), Wo(h, e.ssFallback)) : h.resolve(!1, !0);
}
function zh(e, t, n, o, l, i, a, r, { p: s, um: c, o: { createElement: u } }) {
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
      a,
      r
    ), d.deps <= 0 ? d.resolve() : w && (_ || (s(
      v,
      p,
      n,
      o,
      l,
      null,
      // fallback tree will not have suspense context
      i,
      a,
      r
    ), Wo(d, p)))) : (d.pendingId = Pr++, _ ? (d.isHydrating = !1, d.activeBranch = y) : c(y, l, d), d.deps = 0, d.effects.length = 0, d.hiddenContainer = u("div"), w ? (s(
      null,
      h,
      d.hiddenContainer,
      null,
      l,
      d,
      i,
      a,
      r
    ), d.deps <= 0 ? d.resolve() : (s(
      v,
      p,
      n,
      o,
      l,
      null,
      // fallback tree will not have suspense context
      i,
      a,
      r
    ), Wo(d, p))) : v && nn(v, h) ? (s(
      v,
      h,
      n,
      o,
      l,
      d,
      i,
      a,
      r
    ), d.resolve(!0)) : (s(
      null,
      h,
      d.hiddenContainer,
      null,
      l,
      d,
      i,
      a,
      r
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
      a,
      r
    ), Wo(d, h);
  else if (Bl(t, "onPending"), d.pendingBranch = h, h.shapeFlag & 512 ? d.pendingId = h.component.suspenseId : d.pendingId = Pr++, s(
    null,
    h,
    d.hiddenContainer,
    null,
    l,
    d,
    i,
    a,
    r
  ), d.deps <= 0)
    d.resolve();
  else {
    const { timeout: b, pendingId: f } = d;
    b > 0 ? setTimeout(() => {
      d.pendingId === f && d.fallback(p);
    }, b) : b === 0 && d.fallback(p);
  }
}
function Kd(e, t, n, o, l, i, a, r, s, c, u = !1) {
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
  const f = e.props ? Fi(e.props.timeout) : void 0, g = i, k = {
    vnode: e,
    parent: t,
    parentComponent: n,
    namespace: a,
    container: o,
    hiddenContainer: l,
    deps: 0,
    pendingId: Pr++,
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
        pendingBranch: S,
        pendingId: P,
        effects: I,
        parentComponent: U,
        container: Y
      } = k;
      let G = !1;
      k.isHydrating ? k.isHydrating = !1 : O || (G = x && S.transition && S.transition.mode === "out-in", G && (x.transition.afterLeave = () => {
        P === k.pendingId && (h(
          S,
          Y,
          i === g ? v(x) : i,
          0
        ), ql(I));
      }), x && (y(x.el) === Y && (i = v(x)), p(x, U, k, !0)), G || h(S, Y, i, 0)), Wo(k, S), k.pendingBranch = null, k.isInFallback = !1;
      let j = k.parent, B = !1;
      for (; j; ) {
        if (j.pendingBranch) {
          j.effects.push(...I), B = !0;
          break;
        }
        j = j.parent;
      }
      !B && !G && ql(I), k.effects = [], b && t && t.pendingBranch && _ === t.pendingId && (t.deps--, t.deps === 0 && !R && t.resolve()), Bl(V, "onResolve");
    },
    fallback(O) {
      if (!k.pendingBranch)
        return;
      const { vnode: R, activeBranch: V, parentComponent: x, container: S, namespace: P } = k;
      Bl(R, "onFallback");
      const I = v(V), U = () => {
        k.isInFallback && (d(
          null,
          O,
          S,
          I,
          x,
          null,
          // fallback tree will not have suspense context
          P,
          r,
          s
        ), Wo(k, O));
      }, Y = O.transition && O.transition.mode === "out-in";
      Y && (V.transition.afterLeave = U), k.isInFallback = !0, p(
        V,
        x,
        null,
        // no suspense so unmount hooks fire now
        !0
        // shouldRemove
      ), Y || U();
    },
    move(O, R, V) {
      k.activeBranch && h(k.activeBranch, O, R, V), k.container = O;
    },
    next() {
      return k.activeBranch && v(k.activeBranch);
    },
    registerDep(O, R, V) {
      const x = !!k.pendingBranch;
      x && k.deps++;
      const S = O.vnode.el;
      O.asyncDep.catch((P) => {
        Eo(P, O, 0);
      }).then((P) => {
        if (O.isUnmounted || k.isUnmounted || k.pendingId !== O.suspenseId)
          return;
        O.asyncResolved = !0;
        const { vnode: I } = O;
        $r(O, P, !1), S && (I.el = S);
        const U = !S && O.subTree.el;
        R(
          O,
          I,
          // component may have been moved before resolve.
          // if this is not a hydration, instance.subTree will be the comment
          // placeholder.
          y(S || O.subTree.el),
          // anchor will not be used if this is hydration, so only need to
          // consider the comment placeholder case.
          S ? null : v(O.subTree),
          k,
          a,
          V
        ), U && w(U), Ta(O, I.el), x && --k.deps === 0 && k.resolve();
      });
    },
    unmount(O, R) {
      k.isUnmounted = !0, k.activeBranch && p(
        k.activeBranch,
        n,
        O,
        R
      ), k.pendingBranch && p(
        k.pendingBranch,
        n,
        O,
        R
      );
    }
  };
  return k;
}
function Wh(e, t, n, o, l, i, a, r, s) {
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
    a,
    r,
    !0
  ), u = s(
    e,
    c.pendingBranch = t.ssContent,
    n,
    c,
    i,
    a
  );
  return c.deps === 0 && c.resolve(!1, !0), u;
}
function Gh(e) {
  const { shapeFlag: t, children: n } = e, o = t & 32;
  e.ssContent = wu(
    o ? n.default : n
  ), e.ssFallback = o ? wu(n.fallback) : N(at);
}
function wu(e) {
  let t;
  if (Ee(e)) {
    const n = mo && e._c;
    n && (e._d = !1, C()), e = e(), n && (e._d = !0, t = At, Wd());
  }
  return Ce(e) && (e = Lh(e)), e = Dt(e), t && !e.dynamicChildren && (e.dynamicChildren = t.filter((n) => n !== e)), e;
}
function zd(e, t) {
  t && t.pendingBranch ? Ce(e) ? t.effects.push(...e) : t.effects.push(e) : ql(e);
}
function Wo(e, t) {
  e.activeBranch = t;
  const { vnode: n, parentComponent: o } = e;
  let l = t.el;
  for (; !l && t.component; )
    t = t.component.subTree, l = t.el;
  n.el = l, o && o.subTree === n && (o.vnode.el = l, Ta(o, l));
}
function Yh(e) {
  const t = e.props && e.props.suspensible;
  return t != null && t !== !1;
}
const pe = Symbol.for("v-fgt"), Xn = Symbol.for("v-txt"), at = Symbol.for("v-cmt"), po = Symbol.for("v-stc"), Il = [];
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
function H(e, t, n, o, l) {
  return Gd(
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
}) => (typeof e == "number" && (e = "" + e), e != null ? nt(e) || rt(e) || Ee(e) ? { i: yt, r: e, k: t, f: !!n } : e : null);
function L(e, t = null, n = null, o = 0, l = null, i = e === pe ? 0 : 1, a = !1, r = !1) {
  const s = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Yd(t),
    ref: t && Si(t),
    scopeId: _a,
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
  return r ? (As(s, n), i & 128 && e.normalize(s)) : n && (s.shapeFlag |= nt(n) ? 8 : 16), mo > 0 && // avoid a block node from tracking itself
  !a && // has current parent block
  At && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (s.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  s.patchFlag !== 32 && At.push(s), s;
}
const N = Jh;
function Jh(e, t = null, n = null, o = 0, l = null, i = !1) {
  if ((!e || e === _d) && (e = at), Fn(e)) {
    const r = rn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && As(r, n), mo > 0 && !i && At && (r.shapeFlag & 6 ? At[At.indexOf(e)] = r : At.push(r)), r.patchFlag = -2, r;
  }
  if (lm(e) && (e = e.__vccOpts), t) {
    t = bn(t);
    let { class: r, style: s } = t;
    r && !nt(r) && (t.class = it(r)), Ge(s) && (ba(s) && !Ce(s) && (s = Ye({}, s)), t.style = Xt(s));
  }
  const a = nt(e) ? 1 : Ki(e) ? 128 : rd(e) ? 64 : Ge(e) ? 4 : Ee(e) ? 2 : 0;
  return L(
    e,
    t,
    n,
    o,
    l,
    a,
    i,
    !0
  );
}
function bn(e) {
  return e ? ba(e) || Td(e) ? Ye({}, e) : e : null;
}
function rn(e, t, n = !1, o = !1) {
  const { props: l, ref: i, patchFlag: a, children: r, transition: s } = e, c = t ? ke(l || {}, t) : l, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && Yd(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? Ce(i) ? i.concat(Si(t)) : [i, Si(t)] : Si(t)
    ) : i,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: r,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== pe ? a === -1 ? 16 : a | 16 : a,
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
    ssContent: e.ssContent && rn(e.ssContent),
    ssFallback: e.ssFallback && rn(e.ssFallback),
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
function _e(e = " ", t = 0) {
  return N(Xn, null, e, t);
}
function Xd(e, t) {
  const n = N(po, null, e);
  return n.staticCount = t, n;
}
function Z(e = "", t = !1) {
  return t ? (C(), H(at, null, e)) : N(at, null, e);
}
function Dt(e) {
  return e == null || typeof e == "boolean" ? N(at) : Ce(e) ? N(
    pe,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Fn(e) ? zn(e) : N(Xn, null, String(e));
}
function zn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : rn(e);
}
function As(e, t) {
  let n = 0;
  const { shapeFlag: o } = e;
  if (t == null)
    t = null;
  else if (Ce(t))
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
  else Ee(t) ? (t = { default: t, _ctx: yt }, n = 32) : (t = String(t), o & 64 ? (n = 16, t = [_e(t)]) : n = 8);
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
        const i = t[l], a = o[l];
        a && i !== a && !(Ce(i) && i.includes(a)) && (t[l] = i ? [].concat(i, a) : a);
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
    scope: new as(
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = qh.bind(null, i), e.ce && e.ce(i), i;
}
let gt = null;
const Xe = () => gt || yt;
let zi, Ir;
{
  const e = pa(), t = (n, o) => {
    let l;
    return (l = e[n]) || (l = e[n] = []), l.push(o), (i) => {
      l.length > 1 ? l.forEach((a) => a(i)) : l[0](i);
    };
  };
  zi = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => gt = n
  ), Ir = t(
    "__VUE_SSR_SETTERS__",
    (n) => Zo = n
  );
}
const go = (e) => {
  const t = gt;
  return zi(e), e.scope.on(), () => {
    e.scope.off(), zi(t);
  };
}, Rr = () => {
  gt && gt.scope.off(), zi(null);
};
function Zd(e) {
  return e.vnode.shapeFlag & 4;
}
let Zo = !1;
function Qd(e, t = !1, n = !1) {
  t && Ir(t);
  const { props: o, children: l } = e.vnode, i = Zd(e);
  Th(e, o, i, t), $h(e, l, n || t);
  const a = i ? em(e, t) : void 0;
  return t && Ir(!1), a;
}
function em(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Er);
  const { setup: o } = n;
  if (o) {
    Pn();
    const l = e.setupContext = o.length > 1 ? tf(e) : null, i = go(e), a = sl(
      o,
      e,
      0,
      [
        e.props,
        l
      ]
    ), r = ls(a);
    if (In(), i(), (r || e.sp) && !Yn(e) && ys(e), r) {
      if (a.then(Rr, Rr), t)
        return a.then((s) => {
          $r(e, s, t);
        }).catch((s) => {
          Eo(s, e, 0);
        });
      e.asyncDep = a;
    } else
      $r(e, a, t);
  } else
    ef(e, t);
}
function $r(e, t, n) {
  Ee(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Ge(t) && (e.setupState = fs(t)), ef(e, n);
}
let Wi, Fr;
function tm(e) {
  Wi = e, Fr = (t) => {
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
        const { isCustomElement: i, compilerOptions: a } = e.appContext.config, { delimiters: r, compilerOptions: s } = o, c = Ye(
          Ye(
            {
              isCustomElement: i,
              delimiters: r
            },
            a
          ),
          s
        );
        o.render = Wi(l, c);
      }
    }
    e.render = o.render || Yt, Fr && Fr(e);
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
function Mr(e, t = !0) {
  return Ee(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function lm(e) {
  return Ee(e) && "__vccOpts" in e;
}
const $ = (e, t) => Tv(e, t, Zo);
function pt(e, t, n) {
  try {
    jl(-1);
    const o = arguments.length;
    return o === 2 ? Ge(t) && !Ce(t) ? Fn(t) ? N(e, null, [t]) : N(e, t) : N(e, null, t) : (o > 3 ? n = Array.prototype.slice.call(arguments, 2) : o === 3 && Fn(n) && (n = [n]), N(e, t, n));
  } finally {
    jl(1);
  }
}
function im() {
}
function Pa(e, t, n, o) {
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
const of = "3.5.22", am = Yt, rm = Vv, sm = Do, um = id, cm = {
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
let Dr;
const Cu = typeof window < "u" && window.trustedTypes;
if (Cu)
  try {
    Dr = /* @__PURE__ */ Cu.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const lf = Dr ? (e) => Dr.createHTML(e) : (e) => e, hm = "http://www.w3.org/2000/svg", mm = "http://www.w3.org/1998/Math/MathML", Cn = typeof document < "u" ? document : null, xu = Cn && /* @__PURE__ */ Cn.createElement("template"), gm = {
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
    const a = n ? n.previousSibling : t.lastChild;
    if (l && (l === i || l.nextSibling))
      for (; t.insertBefore(l.cloneNode(!0), n), !(l === i || !(l = l.nextSibling)); )
        ;
    else {
      xu.innerHTML = lf(
        o === "svg" ? `<svg>${e}</svg>` : o === "mathml" ? `<math>${e}</math>` : e
      );
      const r = xu.content;
      if (o === "svg" || o === "mathml") {
        const s = r.firstChild;
        for (; s.firstChild; )
          r.appendChild(s.firstChild);
        r.removeChild(s);
      }
      t.insertBefore(r, n);
    }
    return [
      // first
      a ? a.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, Bn = "transition", _l = "animation", Qo = Symbol("_vtc"), af = {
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
}, rf = /* @__PURE__ */ Ye(
  {},
  gs,
  af
), ym = (e) => (e.displayName = "Transition", e.props = rf, e), bm = /* @__PURE__ */ ym(
  (e, { slots: t }) => pt(fd, sf(e), t)
), ro = (e, t = []) => {
  Ce(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, ku = (e) => e ? Ce(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function sf(e) {
  const t = {};
  for (const I in e)
    I in af || (t[I] = e[I]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: o,
    duration: l,
    enterFromClass: i = `${n}-enter-from`,
    enterActiveClass: a = `${n}-enter-active`,
    enterToClass: r = `${n}-enter-to`,
    appearFromClass: s = i,
    appearActiveClass: c = a,
    appearToClass: u = r,
    leaveFromClass: d = `${n}-leave-from`,
    leaveActiveClass: h = `${n}-leave-active`,
    leaveToClass: p = `${n}-leave-to`
  } = e, v = _m(l), y = v && v[0], w = v && v[1], {
    onBeforeEnter: _,
    onEnter: b,
    onEnterCancelled: f,
    onLeave: g,
    onLeaveCancelled: k,
    onBeforeAppear: O = _,
    onAppear: R = b,
    onAppearCancelled: V = f
  } = t, x = (I, U, Y, G) => {
    I._enterCancelled = G, Un(I, U ? u : r), Un(I, U ? c : a), Y && Y();
  }, S = (I, U) => {
    I._isLeaving = !1, Un(I, d), Un(I, p), Un(I, h), U && U();
  }, P = (I) => (U, Y) => {
    const G = I ? R : b, j = () => x(U, I, Y);
    ro(G, [U, j]), Su(() => {
      Un(U, I ? s : i), cn(U, I ? u : r), ku(G) || Eu(U, o, y, j);
    });
  };
  return Ye(t, {
    onBeforeEnter(I) {
      ro(_, [I]), cn(I, i), cn(I, a);
    },
    onBeforeAppear(I) {
      ro(O, [I]), cn(I, s), cn(I, c);
    },
    onEnter: P(!1),
    onAppear: P(!0),
    onLeave(I, U) {
      I._isLeaving = !0;
      const Y = () => S(I, U);
      cn(I, d), I._enterCancelled ? (cn(I, h), qr(I)) : (qr(I), cn(I, h)), Su(() => {
        I._isLeaving && (Un(I, d), cn(I, p), ku(g) || Eu(I, o, w, Y));
      }), ro(g, [I, Y]);
    },
    onEnterCancelled(I) {
      x(I, !1, void 0, !0), ro(f, [I]);
    },
    onAppearCancelled(I) {
      x(I, !0, void 0, !0), ro(V, [I]);
    },
    onLeaveCancelled(I) {
      S(I), ro(k, [I]);
    }
  });
}
function _m(e) {
  if (e == null)
    return null;
  if (Ge(e))
    return [Qa(e.enter), Qa(e.leave)];
  {
    const t = Qa(e);
    return [t, t];
  }
}
function Qa(e) {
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
  const { type: a, timeout: r, propCount: s } = uf(e, t);
  if (!a)
    return o();
  const c = a + "end";
  let u = 0;
  const d = () => {
    e.removeEventListener(c, h), i();
  }, h = (p) => {
    p.target === e && ++u >= s && d();
  };
  setTimeout(() => {
    u < s && d();
  }, r + 1), e.addEventListener(c, h);
}
function uf(e, t) {
  const n = window.getComputedStyle(e), o = (v) => (n[v] || "").split(", "), l = o(`${Bn}Delay`), i = o(`${Bn}Duration`), a = Ou(l, i), r = o(`${_l}Delay`), s = o(`${_l}Duration`), c = Ou(r, s);
  let u = null, d = 0, h = 0;
  t === Bn ? a > 0 && (u = Bn, d = a, h = i.length) : t === _l ? c > 0 && (u = _l, d = c, h = s.length) : (d = Math.max(a, c), u = d > 0 ? a > c ? Bn : _l : null, h = u ? u === Bn ? i.length : s.length : 0);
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
function qr(e) {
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
    t.ce ? Yi(t.ce, l) : Vr(t.subTree, l), n(l);
  };
  ul(() => {
    ql(o);
  }), Be(() => {
    ve(o, Yt, { flush: "post" });
    const l = new MutationObserver(o);
    l.observe(t.subTree.el.parentNode, { childList: !0 }), _t(() => l.disconnect());
  });
}
function Vr(e, t) {
  if (e.shapeFlag & 128) {
    const n = e.suspense;
    e = n.activeBranch, n.pendingBranch && !n.isHydrating && n.effects.push(() => {
      Vr(n.activeBranch, t);
    });
  }
  for (; e.component; )
    e = e.component.subTree;
  if (e.shapeFlag & 1 && e.el)
    Yi(e.el, t);
  else if (e.type === pe)
    e.children.forEach((n) => Vr(n, t));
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
        for (const a of t.split(";")) {
          const r = a.slice(0, a.indexOf(":")).trim();
          n[r] == null && Ei(o, r, "");
        }
      else
        for (const a in t)
          n[a] == null && Ei(o, a, "");
    for (const a in n)
      a === "display" && (i = !0), Ei(o, a, n[a]);
  } else if (l) {
    if (t !== n) {
      const a = o[df];
      a && (n += ";" + a), o.cssText = n, i = Sm.test(n);
    }
  } else t && e.removeAttribute("style");
  Gi in e && (e[Gi] = i ? o.display : "", e[cf] && (o.display = "none"));
}
const Tu = /\s*!important$/;
function Ei(e, t, n) {
  if (Ce(n))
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
const Pu = ["Webkit", "Moz", "ms"], er = {};
function Om(e, t) {
  const n = er[t];
  if (n)
    return n;
  let o = ft(t);
  if (o !== "filter" && o in e)
    return er[t] = o;
  o = Wl(o);
  for (let l = 0; l < Pu.length; l++) {
    const i = Pu[l] + o;
    if (i in e)
      return er[t] = i;
  }
  return t;
}
const Iu = "http://www.w3.org/1999/xlink";
function Ru(e, t, n, o, l, i = Qp(t)) {
  o && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Iu, t.slice(6, t.length)) : e.setAttributeNS(Iu, t, n) : n == null || i && !$c(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : an(n) ? String(n) : n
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
    const r = i === "OPTION" ? e.getAttribute("value") || "" : e.value, s = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (r !== s || !("_value" in e)) && (e.value = s), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let a = !1;
  if (n === "" || n == null) {
    const r = typeof e[t];
    r === "boolean" ? n = $c(n) : n == null && r === "string" ? (n = "", a = !0) : r === "number" && (n = 0, a = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  a && e.removeAttribute(l || t);
}
function On(e, t, n, o) {
  e.addEventListener(t, n, o);
}
function Am(e, t, n, o) {
  e.removeEventListener(t, n, o);
}
const Fu = Symbol("_vei");
function Tm(e, t, n, o, l = null) {
  const i = e[Fu] || (e[Fu] = {}), a = i[t];
  if (o && a)
    a.value = o;
  else {
    const [r, s] = Pm(t);
    if (o) {
      const c = i[t] = $m(
        o,
        l
      );
      On(e, r, c, s);
    } else a && (Am(e, r, a, s), i[t] = void 0);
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
let tr = 0;
const Im = /* @__PURE__ */ Promise.resolve(), Rm = () => tr || (Im.then(() => tr = 0), tr = Date.now());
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
const Du = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Mm = (e, t, n, o, l, i) => {
  const a = l === "svg";
  t === "class" ? Cm(e, o, a) : t === "style" ? Em(e, n, o) : zl(t) ? ns(t) || Tm(e, t, n, o, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Dm(e, t, o, a)) ? ($u(e, t, o), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ru(e, t, o, a, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !nt(o)) ? $u(e, ft(t), o, i, t) : (t === "true-value" ? e._trueValue = o : t === "false-value" && (e._falseValue = o), Ru(e, t, o, a));
};
function Dm(e, t, n, o) {
  if (o)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Du(t) && Ee(n));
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
  let o = /* @__PURE__ */ me(e, t);
  da(o) && (o = Ye({}, o, t));
  class l extends Ia {
    constructor(a) {
      super(o, a, n);
    }
  }
  return l.def = o, l;
}
const qm = (/* @__NO_SIDE_EFFECTS__ */ (e, t) => /* @__PURE__ */ ff(e, t, xf)), Vm = typeof HTMLElement < "u" ? HTMLElement : class {
};
class Ia extends Vm {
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
      if (t instanceof Ia) {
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
    this._connected = !1, ze(() => {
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
      const { props: i, styles: a } = o;
      let r;
      if (i && !Ce(i))
        for (const s in i) {
          const c = i[s];
          (c === Number || c && c.type === Number) && (s in this._props && (this._props[s] = Fi(this._props[s])), (r || (r = /* @__PURE__ */ Object.create(null)))[ft(s)] = !0);
        }
      this._numberProps = r, this._resolveProps(o), this.shadowRoot && this._applyStyles(a), this._mount(o);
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
        He(this, o) || Object.defineProperty(this, o, {
          // unwrap ref to be consistent with public instance behavior
          get: () => m(n[o])
        });
  }
  _resolveProps(t) {
    const { props: n } = t, o = Ce(n) ? n : Object.keys(n || {});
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
    const n = N(this._def, Ye(t, this._props));
    return this._instance || (n.ce = (o) => {
      this._instance = o, o.ce = this, o.isCE = !0;
      const l = (i, a) => {
        this.dispatchEvent(
          new CustomEvent(
            i,
            da(a[0]) ? Ye({ detail: a }, a[0]) : { detail: a }
          )
        );
      };
      o.emit = (i, ...a) => {
        l(i, a), Vt(i) !== i && l(Vt(i), a);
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
      const l = t[o], i = l.getAttribute("name") || "default", a = this._slots[i], r = l.parentNode;
      if (a)
        for (const s of a) {
          if (n && s.nodeType === 1) {
            const c = n + "-s", u = document.createTreeWalker(s, 1);
            s.setAttribute(c, "");
            let d;
            for (; d = u.nextNode(); )
              d.setAttribute(c, "");
          }
          r.insertBefore(s, l);
        }
      else
        for (; l.firstChild; ) r.insertBefore(l.firstChild, l);
      r.removeChild(l);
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
      return Le;
    const n = t.type.__cssModules;
    if (!n)
      return Le;
    const o = n[e];
    return o || Le;
  }
}
const vf = /* @__PURE__ */ new WeakMap(), hf = /* @__PURE__ */ new WeakMap(), Xi = Symbol("_moveCb"), Vu = Symbol("_enterCb"), Bm = (e) => (delete e.props.mode, e), jm = /* @__PURE__ */ Bm({
  name: "TransitionGroup",
  props: /* @__PURE__ */ Ye({}, rf, {
    tag: String,
    moveClass: String
  }),
  setup(e, { slots: t }) {
    const n = Xe(), o = ms();
    let l, i;
    return mn(() => {
      if (!l.length)
        return;
      const a = e.moveClass || `${e.name || "v"}-move`;
      if (!zm(
        l[0].el,
        n.vnode.el,
        a
      )) {
        l = [];
        return;
      }
      l.forEach(Um), l.forEach(Hm);
      const r = l.filter(Km);
      qr(n.vnode.el), r.forEach((s) => {
        const c = s.el, u = c.style;
        cn(c, a), u.transform = u.webkitTransform = u.transitionDuration = "";
        const d = c[Xi] = (h) => {
          h && h.target !== c || (!h || h.propertyName.endsWith("transform")) && (c.removeEventListener("transitionend", d), c[Xi] = null, Un(c, a));
        };
        c.addEventListener("transitionend", d);
      }), l = [];
    }), () => {
      const a = Me(e), r = sf(a);
      let s = a.tag || pe;
      if (l = [], i)
        for (let c = 0; c < i.length; c++) {
          const u = i[c];
          u.el && u.el instanceof Element && (l.push(u), $n(
            u,
            Jo(
              u,
              r,
              o,
              n
            )
          ), vf.set(
            u,
            u.el.getBoundingClientRect()
          ));
        }
      i = t.default ? Ca(t.default()) : [];
      for (let c = 0; c < i.length; c++) {
        const u = i[c];
        u.key != null && $n(
          u,
          Jo(u, r, o, n)
        );
      }
      return N(s, null, i);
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
  l && l.forEach((r) => {
    r.split(/\s+/).forEach((s) => s && o.classList.remove(s));
  }), n.split(/\s+/).forEach((r) => r && o.classList.add(r)), o.style.display = "none";
  const i = t.nodeType === 1 ? t : t.parentNode;
  i.appendChild(o);
  const { hasTransform: a } = uf(o);
  return i.removeChild(o), a;
}
const to = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Ce(t) ? (n) => Ho(t, n) : t;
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
    On(e, t ? "change" : "input", (a) => {
      if (a.target.composing) return;
      let r = e.value;
      n && (r = r.trim()), i && (r = $i(r)), e[Jt](r);
    }), n && On(e, "change", () => {
      e.value = e.value.trim();
    }), t || (On(e, "compositionstart", Wm), On(e, "compositionend", Lu), On(e, "change", Lu));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: o, trim: l, number: i } }, a) {
    if (e[Jt] = to(a), e.composing) return;
    const r = (i || e.type === "number") && !/^0\d/.test(e.value) ? $i(e.value) : e.value, s = t ?? "";
    r !== s && (document.activeElement === e && e.type !== "range" && (o && t === n || l && e.value.trim() === s) || (e.value = s));
  }
}, Ts = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Jt] = to(n), On(e, "change", () => {
      const o = e._modelValue, l = el(e), i = e.checked, a = e[Jt];
      if (Ce(o)) {
        const r = va(o, l), s = r !== -1;
        if (i && !s)
          a(o.concat(l));
        else if (!i && s) {
          const c = [...o];
          c.splice(r, 1), a(c);
        }
      } else if (xo(o)) {
        const r = new Set(o);
        i ? r.add(l) : r.delete(l), a(r);
      } else
        a(gf(e, i));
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
  if (Ce(t))
    l = va(t, o.props.value) > -1;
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
      const i = Array.prototype.filter.call(e.options, (a) => a.selected).map(
        (a) => n ? $i(el(a)) : el(a)
      );
      e[Jt](
        e.multiple ? l ? new Set(i) : i : i[0]
      ), e._assigning = !0, ze(() => {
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
  const n = e.multiple, o = Ce(t);
  if (!(n && !o && !xo(t))) {
    for (let l = 0, i = e.options.length; l < i; l++) {
      const a = e.options[l], r = el(a);
      if (n)
        if (o) {
          const s = typeof r;
          s === "string" || s === "number" ? a.selected = t.some((c) => String(c) === String(r)) : a.selected = va(t, r) > -1;
        } else
          a.selected = t.has(r);
      else if (eo(el(a), t)) {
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
  const a = yf(
    e.tagName,
    n.props && n.props.type
  )[l];
  a && a(e, t, n, o);
}
function Gm() {
  yo.getSSRProps = ({ value: e }) => ({ value: e }), Ps.getSSRProps = ({ value: e }, t) => {
    if (t.props && eo(t.props.value, e))
      return { checked: !0 };
  }, Ts.getSSRProps = ({ value: e }, t) => {
    if (Ce(e)) {
      if (t.props && va(e, t.props.value) > -1)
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
    for (let a = 0; a < t.length; a++) {
      const r = Xm[t[a]];
      if (r && r(l, t)) return;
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
      (a) => a === i || Jm[a] === i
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
    !Ee(i) && !i.render && !i.template && (i.template = l.innerHTML), l.nodeType === 1 && (l.textContent = "");
    const a = n(l, !1, kf(l));
    return l instanceof Element && (l.removeAttribute("v-cloak"), l.setAttribute("data-v-app", "")), a;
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
  Comment: at,
  DeprecationTypes: vm,
  EffectScope: as,
  ErrorCodes: qv,
  ErrorTypeStrings: rm,
  Fragment: pe,
  KeepAlive: ah,
  ReactiveEffect: Fl,
  Static: po,
  Suspense: Hh,
  Teleport: wa,
  Text: Xn,
  TrackOpTypes: Pv,
  Transition: bm,
  TransitionGroup: mf,
  TriggerOpTypes: Iv,
  VueElement: Ia,
  assertNumber: Dv,
  callWithAsyncErrorHandling: Qt,
  callWithErrorHandling: sl,
  camelize: ft,
  capitalize: Wl,
  cloneVNode: rn,
  compatUtils: pm,
  compile: eg,
  computed: $,
  createApp: Ji,
  createBlock: H,
  createCommentVNode: Z,
  createElementBlock: F,
  createElementVNode: L,
  createHydrationRenderer: Dd,
  createPropsRestProxy: bh,
  createRenderer: Md,
  createSSRApp: xf,
  createSlots: Ea,
  createStaticVNode: Xd,
  createTextVNode: _e,
  createVNode: N,
  customRef: ps,
  defineAsyncComponent: vd,
  defineComponent: me,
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
  effectScope: rs,
  getCurrentInstance: Xe,
  getCurrentScope: ko,
  getCurrentWatcher: Rv,
  getTransitionRawChildren: Ca,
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
  isProxy: ba,
  isReactive: pn,
  isReadonly: Rn,
  isRef: rt,
  isRuntimeOnly: nm,
  isShallow: Bt,
  isVNode: Fn,
  markRaw: qi,
  mergeDefaults: kd,
  mergeModels: Tt,
  mergeProps: ke,
  nextTick: ze,
  normalizeClass: it,
  normalizeProps: yn,
  normalizeStyle: Xt,
  onActivated: xa,
  onBeforeMount: bs,
  onBeforeUnmount: bt,
  onBeforeUpdate: ul,
  onDeactivated: ka,
  onErrorCaptured: bd,
  onMounted: Be,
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
  toDisplayString: z,
  toHandlerKey: Uo,
  toHandlers: wd,
  toRaw: Me,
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
  warn: am,
  watch: ve,
  watchEffect: jt,
  watchPostEffect: Oa,
  watchSyncEffect: Os,
  withAsyncContext: _h,
  withCtx: T,
  withDefaults: yh,
  withDirectives: Ot,
  withKeys: ut,
  withMemo: Pa,
  withModifiers: We,
  withScopeId: Uv
}, Symbol.toStringTag, { value: "Module" }));
function Lr(e) {
  return typeof e == "string" ? `'${e}'` : new og().serialize(e);
}
const ng = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", fi = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[ng.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function nr(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let o = 0;
  for (let l = 0; l < n; l++) {
    const i = e.charCodeAt(l), a = t.charCodeAt(l);
    if (i === a) continue;
    const r = i < 128 && fi[i] ? fi[i] : i + 128, s = a < 128 && fi[a] ? fi[a] : a + 128;
    if (r !== s) return r < s ? -1 : 1;
    o === 0 && (o = i > a ? -1 : 1);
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
      const i = typeof o, a = typeof l;
      return i === "string" && a === "string" ? nr(o, l) : i === "number" && a === "number" ? o - l : nr(this.serialize(o, !0), this.serialize(l, !0));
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
      const i = o.constructor, a = i === Object || i === void 0 ? "" : i.name;
      if (a !== "" && globalThis[a] === i) return this.serializeBuiltInType(a, o);
      if ("toJSON" in o && typeof o.toJSON == "function") {
        const c = o.toJSON();
        return a + (c !== null && typeof c == "object" ? this.$object(c) : `(${this.serialize(c)})`);
      }
      const r = Object.keys(o).sort(nr);
      let s = `${a}{`;
      for (let c = 0; c < r.length; c++) {
        const u = r[c];
        s += `${u}:${this.serialize(o[u])}`, c < r.length - 1 && (s += ",");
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
      const i = Array.from(l).sort((r, s) => this.compare(r[0], s[0]));
      let a = `${o}{`;
      for (let r = 0; r < i.length; r++) {
        const [s, c] = i[r];
        a += `${this.serialize(s, !0)}:${this.serialize(c)}`, r < i.length - 1 && (a += ",");
      }
      return a + "}";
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
  return e === t || Lr(e) === Lr(t);
}
function lg(e, t, n) {
  const o = e.findIndex((r) => hn(r, t)), l = e.findIndex((r) => hn(r, n));
  if (o === -1 || l === -1) return [];
  const [i, a] = [o, l].sort((r, s) => r - s);
  return e.slice(i, a + 1);
}
function or(e, t = Number.NEGATIVE_INFINITY, n = Number.POSITIVE_INFINITY) {
  return Math.min(n, Math.max(t, e));
}
const ig = "2.13.1";
function ag(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function rg(e, t) {
  return [(l) => {
    const i = vn(t, l);
    if (i || i === null) return i;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (l) => (cl(t, l), l)];
}
function sg(e, t, n) {
  const o = Symbol.for(`reka-ui@${e}:${ag(t, n)}`);
  return rg(t, o);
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
      const a = () => t(i);
      return Oo(a), { off: a };
    },
    off: t,
    trigger: (...i) => Promise.all(Array.from(e).map((a) => a(...i))),
    clear: () => {
      e.clear();
    }
  };
}
// @__NO_SIDE_EFFECTS__
function dg(e) {
  let t = !1, n;
  const o = rs(!0);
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
  return ((...i) => (t += 1, o || (o = rs(!0), n = o.run(() => e(...i))), Oo(l), n));
}
function Of(e, t = 1e4) {
  return ps((n, o) => {
    let l = tt(e), i;
    const a = () => setTimeout(() => {
      l = tt(e), o();
    }, tt(t));
    return Oo(() => {
      clearTimeout(i);
    }), {
      get() {
        return n(), l;
      },
      set(r) {
        l = r, o(), clearTimeout(i), i = a();
      }
    };
  });
}
function _g(e, t) {
  yg() && bt(e, t);
}
function wg(e, t, n = {}) {
  const { immediate: o = !0, immediateCallback: l = !1 } = n, i = st(!1);
  let a;
  function r() {
    a && (clearTimeout(a), a = void 0);
  }
  function s() {
    i.value = !1, r();
  }
  function c(...u) {
    l && e(), r(), i.value = !0, a = setTimeout(() => {
      i.value = !1, a = void 0, e(...u);
    }, tt(t));
  }
  return o && (i.value = !0, vt && c()), Oo(s), {
    isPending: xn(i),
    start: c,
    stop: s
  };
}
function Cg(e = 1e3, t = {}) {
  const { controls: n = !1, callback: o } = t, l = wg(o ?? mg, e, t), i = $(() => !l.isPending.value);
  return n ? {
    ready: i,
    ...l
  } : i;
}
function xg(e, t, n) {
  return ve(e, t, {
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
  const t = (o, l, i, a) => (o.addEventListener(l, i, a), () => o.removeEventListener(l, i, a)), n = $(() => {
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
  }, ([o, l, i, a], r, s) => {
    if (!(o != null && o.length) || !(l != null && l.length) || !(i != null && i.length)) return;
    const c = hg(a) ? { ...a } : a, u = o.flatMap((d) => l.flatMap((h) => i.map((p) => t(d, h, p, c))));
    s(() => {
      u.forEach((d) => d());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function Af() {
  const e = st(!1), t = Xe();
  return t && Be(() => {
    e.value = !0;
  }, t), e;
}
// @__NO_SIDE_EFFECTS__
function Tf(e) {
  const t = /* @__PURE__ */ Af();
  return $(() => (t.value, !!e()));
}
function kg(e, t, n = {}) {
  const { window: o = dl, ...l } = n;
  let i;
  const a = /* @__PURE__ */ Tf(() => o && "MutationObserver" in o), r = () => {
    i && (i.disconnect(), i = void 0);
  }, s = ve($(() => {
    const d = Ai(tt(e)).map(Zt).filter(pg);
    return new Set(d);
  }), (d) => {
    r(), a.value && d.size && (i = new MutationObserver(t), d.forEach((h) => i.observe(h, l)));
  }, {
    immediate: !0,
    flush: "post"
  }), c = () => i == null ? void 0 : i.takeRecords(), u = () => {
    s(), r();
  };
  return Oo(u), {
    isSupported: a,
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
  const { target: l = dl, eventName: i = "keydown", passive: a = !1, dedupe: r = !1 } = o, s = Sg(t);
  return bo(l, i, (u) => {
    u.repeat && tt(r) || s(u) && n(u);
  }, a);
}
function Eg(e, t = {}) {
  const { immediate: n = !0, fpsLimit: o = null, window: l = dl, once: i = !1 } = t, a = st(!1), r = $(() => {
    const p = tt(o);
    return p ? 1e3 / p : null;
  });
  let s = 0, c = null;
  function u(p) {
    if (!a.value || !l) return;
    s || (s = p);
    const v = p - s;
    if (r.value && v < r.value) {
      c = l.requestAnimationFrame(u);
      return;
    }
    if (s = p, e({
      delta: v,
      timestamp: p
    }), i) {
      a.value = !1, c = null;
      return;
    }
    c = l.requestAnimationFrame(u);
  }
  function d() {
    !a.value && l && (a.value = !0, s = 0, c = l.requestAnimationFrame(u));
  }
  function h() {
    a.value = !1, c != null && l && (l.cancelAnimationFrame(c), c = null);
  }
  return n && d(), Oo(h), {
    isActive: xn(a),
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
  const a = /* @__PURE__ */ Tf(() => o && "ResizeObserver" in o), r = () => {
    i && (i.disconnect(), i = void 0);
  }, s = ve($(() => {
    const u = tt(e);
    return Array.isArray(u) ? u.map((d) => Zt(d)) : [Zt(u)];
  }), (u) => {
    if (r(), a.value && o) {
      i = new ResizeObserver(t);
      for (const d of u) d && i.observe(d, l);
    }
  }, {
    immediate: !0,
    flush: "post"
  }), c = () => {
    r(), s();
  };
  return Oo(c), {
    isSupported: a,
    stop: c
  };
}
// @__NO_SIDE_EFFECTS__
function gn(e, t, n, o = {}) {
  var l, i;
  const { clone: a = !1, passive: r = !1, eventName: s, deep: c = !1, defaultValue: u, shouldEmit: d } = o, h = Xe(), p = n || (h == null ? void 0 : h.emit) || (h == null || (l = h.$emit) === null || l === void 0 ? void 0 : l.bind(h)) || (h == null || (i = h.proxy) === null || i === void 0 || (i = i.$emit) === null || i === void 0 ? void 0 : i.bind(h == null ? void 0 : h.proxy));
  let v = s;
  t || (t = "modelValue"), v = v || `update:${t.toString()}`;
  const y = (b) => a ? typeof a == "function" ? a(b) : Og(b) : b, w = () => fg(e[t]) ? y(e[t]) : u, _ = (b) => {
    d ? d(b) && p(v, b) : p(v, b);
  };
  if (r) {
    const b = q(w());
    let f = !1;
    return ve(() => e[t], (g) => {
      f || (f = !0, b.value = y(g), ze(() => f = !1));
    }), ve(b, (g) => {
      !f && (g !== e[t] || c) && _(g);
    }, { deep: c }), b;
  } else return $({
    get() {
      return w();
    },
    set(b) {
      _(b);
    }
  });
}
function Fs(e) {
  return e ? e.flatMap((t) => t.type === pe ? Fs(t.children) : [t]) : [];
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
  const { arrowKeyOptions: l = "both", attributeName: i = "[data-reka-collection-item]", itemsArray: a = [], loop: r = !0, dir: s = "ltr", preventScroll: c = !0, focus: u = !1 } = o, [d, h, p, v, y, w] = [
    e.key === "ArrowRight",
    e.key === "ArrowLeft",
    e.key === "ArrowUp",
    e.key === "ArrowDown",
    e.key === "Home",
    e.key === "End"
  ], _ = p || v, b = d || h;
  if (!y && !w && (!_ && !b || l === "vertical" && b || l === "horizontal" && _)) return null;
  const f = n ? Array.from(n.querySelectorAll(i)) : a;
  if (!f.length) return null;
  c && e.preventDefault();
  let g = null;
  return b || _ ? g = If(f, t, {
    goForward: _ ? v : s === "ltr" ? d : h,
    loop: r
  }) : y ? g = f.at(0) || null : w && (g = f.at(-1) || null), u && (g == null || g.focus()), g;
}
function If(e, t, n, o = e.includes(t) ? e.length : e.length + 1) {
  if (--o === 0) return null;
  const l = e.indexOf(t);
  let i;
  if (l === -1 ? i = n.goForward ? 0 : e.length - 1 : i = n.goForward ? l + 1 : l - 1, !n.loop && (i < 0 || i >= e.length)) return null;
  const a = (i + e.length) % e.length, r = e[a];
  return r ? r.hasAttribute("disabled") && r.getAttribute("disabled") !== "false" ? If(e, r, n, o) : r : null;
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
  const i = $(() => {
    for (const u of e.value.values()) if (u) return !0;
    return !1;
  }), a = fl({ scrollBody: q(!0) });
  let r = null;
  const s = () => {
    if (n && (document.body.style.paddingRight = n.paddingRight, document.body.style.marginRight = n.marginRight, n = void 0), $f(document, Ku), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", o !== void 0) {
      const { style: u } = document.documentElement;
      u.removeProperty("overflow");
      for (const { property: d, value: h, priority: p } of o) u.setProperty(d, h, p);
      o = void 0;
    }
    Hu && (r == null || r()), t.value = void 0;
  }, c = (u) => {
    if (document.body.style.overflow = "hidden", u && o === void 0) {
      const { style: d } = document.documentElement;
      o = Dg(d), d.overflow = "hidden";
    }
  };
  return ve(i, (u, d) => {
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
      const _ = (y = a.scrollBody) == null ? void 0 : y.value;
      if (_) {
        const b = typeof _ == "object" ? _ : {}, { padding: f = b.margin !== !0, margin: g = !1 } = b, k = getComputedStyle(document.body), O = (x, S) => x === !0 ? `${(Number.parseFloat(S) || 0) + p}px` : typeof x == "number" ? `${x}px` : String(x), R = f === !1 ? void 0 : O(f, k.paddingRight), V = g === !1 ? void 0 : O(g, k.marginRight);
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
      r = () => {
        _(), b();
      };
    }
    ze(() => {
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
  const o = $({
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
  const t = q(!1), n = q(!0), o = q(!1), l = $(() => t.value && n.value);
  function i() {
    t.value = !0, n.value = !0, o.value = !1;
  }
  function a(s) {
    s.data && (Lg.test(s.data) ? (n.value = !0, o.value = !0) : Bg() && !o.value && (n.value = !1));
  }
  function r(s) {
    ze(() => {
      t.value = !1, e == null || e(s);
    });
  }
  return {
    isComposing: t,
    shouldDeferInput: l,
    handleCompositionStart: i,
    handleCompositionUpdate: a,
    handleCompositionEnd: r
  };
}
function Ra(e) {
  const t = fl({ dir: q("ltr") });
  return $(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function $a(e) {
  const t = Xe(), n = t == null ? void 0 : t.type.emits, o = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((l) => {
    o[Uo(ft(l))] = (...i) => e(l, ...i);
  }), o;
}
const Wu = /^[\x20-\x7E]*$/, Nr = new RegExp("\\p{M}", "gu"), jg = /[\p{P}\s]/u, Ug = new RegExp("\\p{Decimal_Number}{2}", "u");
function Gu(e, t) {
  if (t != null && t.ignorePunctuation && jg.test(e) || t != null && t.numeric && Ug.test(e)) return !0;
  if (Wu.test(e)) return !1;
  const n = e.normalize("NFD").replace(Nr, "");
  return n.length !== e.length || !Wu.test(n);
}
function Hg(e) {
  const t = $(() => m(e)), n = $(() => new Intl.Collator("en", {
    usage: "search",
    ...t.value
  })), o = $(() => {
    var r;
    const i = n.value.compare;
    if (((r = t.value) == null ? void 0 : r.usage) !== "sort") return i;
    const a = new Intl.Collator("en", {
      ...t.value,
      usage: "search"
    }).compare;
    return (s, c) => {
      const u = i(s, c);
      return u === 0 ? 0 : a(s, c) || u;
    };
  });
  function l(i, a, r) {
    if (a.length === 0) return !0;
    i = i.normalize("NFC"), a = a.normalize("NFC");
    const s = n.value.compare;
    if (i[r](a)) return !0;
    if (!i.length) return !1;
    const c = Math.min(i.length, a.length), u = i.length - c, d = r === "endsWith" ? u : 0, h = r === "startsWith" ? 0 : u;
    for (let b = d; b <= h; b++) if (s(i.slice(b, b + c), a) === 0) return !0;
    const p = t.value;
    if (!Gu(i, p) && !Gu(a, p)) return !1;
    const v = [0];
    for (const b of i) v.push(v.at(-1) + b.length);
    const y = o.value, w = r === "startsWith" ? 1 : v.length - 1, _ = r !== "startsWith" && i.search(Nr) < 0 && a.search(Nr) < 0;
    for (let b = 0; b < w; b++) {
      const f = v[b], g = i.slice(f, v[b + 1]);
      if (_ && b + 1 < w && s(g, "") === 0) {
        if (r === "includes" && s(g, a) === 0) return !0;
        continue;
      }
      const k = y(i.slice(f), a);
      if (k === 0) return !0;
      if (r === "endsWith" || b + 2 === v.length) continue;
      const O = y(g, a);
      if (O === 0) return !0;
      if (O > 0 || k < 0) continue;
      let R = b + 2, V = v.length - 2;
      for (; R <= V; ) {
        const x = Math.floor((R + V) / 2), S = y(i.slice(f, v[x]), a);
        if (S === 0) return !0;
        S < 0 ? R = x + 1 : V = x - 1;
      }
    }
    return !1;
  }
  return {
    startsWith: (i, a) => l(i, a, "startsWith"),
    endsWith: (i, a) => l(i, a, "endsWith"),
    contains: (i, a) => l(i, a, "includes")
  };
}
let lr = 0;
function Kg(e = !0) {
  jt((t) => {
    if (!vt || !tt(e)) return;
    const n = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", n[0] ?? Qi()), document.body.insertAdjacentElement("beforeend", n[1] ?? Qi()), lr++, t(() => {
      lr === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((o) => o.remove()), lr--;
    });
  });
}
function Qi(e = "data-reka-focus-guard") {
  const t = document.createElement("span");
  return t.setAttribute(e, ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
function Ds(e) {
  return $(() => {
    var t;
    return tt(e) ? !!((t = Zt(e)) != null && t.closest("form")) : !0;
  });
}
function Df(e, t) {
  if (!t.default) return null;
  const n = Fs(t.default()), o = n.findIndex((s) => s.type !== at);
  if (o === -1) return n;
  const l = n[o], i = l.props ? ke(e, l.props) : e;
  i !== e && delete i.ref;
  const a = rn({
    ...l,
    props: {}
  }, i);
  a.props.disabled === !1 && Rs(a.type) && (a.props.disabled = void 0);
  const r = Ef(a.type, a.props);
  return r && (a.props["aria-disabled"] = r), n.length === 1 ? a : (n[o] = a, n);
}
const Yu = /* @__PURE__ */ me({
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
function Br(e) {
  return !!e && typeof e == "object" && (!!e.template || Br(e.extends) || Array.isArray(e.mixins) && e.mixins.some(Br));
}
function Wg(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : Br(t);
}
const Gg = /^[a-z][\w.-]*$/i, Yg = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, Xg = /[_.]/;
function Jg(e) {
  return !Gg.test(e) || Yg.test(e) ? !1 : e.includes("-") || !Xg.test(e);
}
function Zg(e) {
  return typeof e == "string" ? !Jg(e) : Wg(e);
}
const Pe = /* @__PURE__ */ me({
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
    const { attrs: t, slots: n } = Xe(), o = Me(e);
    return () => {
      const l = o.as;
      if (o.asChild || l === "template") return Df(t, n);
      if (typeof l == "string" && zg.includes(l)) return pt(l, t);
      const a = Zg(l) ? "div" : l, r = Ef(a, t);
      return pt(a, r ? {
        ...t,
        "aria-disabled": r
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
  const e = q(), t = $(() => qs(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function Re() {
  const e = Xe(), t = q(), n = $(() => a());
  function o() {
    var v;
    i((v = t.value) == null ? void 0 : v.$), n.value !== a() && Zc(t);
  }
  mn(o);
  let l;
  function i(v) {
    var y;
    for (; v; v = (y = v.subTree) == null ? void 0 : y.component)
      v.type === Pe && !v.props.asChild && v.props.as !== "template" || (l ?? (l = /* @__PURE__ */ new WeakSet()), l.has(v) || (l.add(v), mn(o, v)));
  }
  function a() {
    return qs(t.value);
  }
  if (!vt) return {
    forwardRef: (v) => {
      t.value = v;
    },
    currentRef: t,
    currentElement: n
  };
  const r = Object.assign({}, e.exposed), s = {};
  for (const v in e.props) Object.defineProperty(s, v, {
    enumerable: !0,
    configurable: !0,
    get: () => e.props[v]
  });
  if (Object.keys(r).length > 0) for (const v in r) Object.defineProperty(s, v, {
    enumerable: !0,
    configurable: !0,
    get: () => r[v]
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
            const g = t.value, k = g instanceof Element || (O = g == null ? void 0 : g.$) == null ? void 0 : O.exposed;
            return k && b in k ? k[b] : (R = f == null ? void 0 : f.get) == null ? void 0 : R.call(f);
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
  const t = Xe(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((a, r) => {
    const s = (t == null ? void 0 : t.type.props[r]).default;
    return s !== void 0 && (a[r] = s), a;
  }, {}), o = [];
  let l;
  if (t) {
    const a = l = st(0);
    ul(() => {
      let r = 0;
      for (const s in t.vnode.props) if (o[r++] !== s) {
        a.value++;
        return;
      }
      r !== o.length && a.value++;
    });
  }
  const i = vs(e);
  return $(() => {
    l == null || l.value;
    const a = {}, r = (t == null ? void 0 : t.vnode.props) ?? {};
    return o.length = 0, Object.keys(r).forEach((s) => {
      o.push(s), a[ft(s)] = r[s];
    }), Object.keys({
      ...n,
      ...a
    }).reduce((s, c) => (i.value[c] !== void 0 && (s[c] = i.value[c]), s), {});
  });
}
function Qg(e, t) {
  const n = qf(e), o = t ? $a(t) : {};
  return $(() => ({
    ...n.value,
    ...o
  }));
}
function Vf() {
  var t, n;
  const e = (n = (t = Xe()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const ir = Symbol.for("reka-ui:agent"), Tn = globalThis[ir] || (globalThis[ir] = {});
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
}, $o = /* @__PURE__ */ new WeakMap(), pi = /* @__PURE__ */ new WeakMap(), vi = {}, ar = 0, Lf = function(e) {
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
  var i = vi[n], a = [], r = /* @__PURE__ */ new Set(), s = new Set(l), c = function(d) {
    !d || r.has(d) || (r.add(d), c(d.parentNode));
  };
  l.forEach(c);
  var u = function(d) {
    !d || s.has(d) || Array.prototype.forEach.call(d.children, function(h) {
      if (r.has(h))
        u(h);
      else
        try {
          var p = h.getAttribute(o), v = p !== null && p !== "false", y = ($o.get(h) || 0) + 1, w = (i.get(h) || 0) + 1;
          $o.set(h, y), i.set(h, w), a.push(h), y === 1 && v && pi.set(h, !0), w === 1 && h.setAttribute(n, "true"), v || h.setAttribute(o, "true");
        } catch (_) {
          console.error("aria-hidden: cannot operate on ", h, _);
        }
    });
  };
  return u(t), r.clear(), ar++, function() {
    a.forEach(function(d) {
      var h = $o.get(d) - 1, p = i.get(d) - 1;
      $o.set(d, h), i.set(d, p), h || (pi.has(d) || d.removeAttribute(o), pi.delete(d)), p || d.removeAttribute(n);
    }), ar--, ar || ($o = /* @__PURE__ */ new WeakMap(), $o = /* @__PURE__ */ new WeakMap(), pi = /* @__PURE__ */ new WeakMap(), vi = {});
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
  ve(() => Zt(e), async (o, l, i) => {
    var s;
    if (n(), !o) return;
    let a = !1;
    if (i(() => {
      a = !0;
    }), await ze(), await ze(), a) return;
    let r = !1;
    try {
      r = !!(o != null && o.closest("[popover]:not(:popover-open)"));
    } catch {
    }
    r || ((s = Tn.hiding) == null || s.call(Tn), t = oy(o));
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
const jr = /* @__PURE__ */ new WeakMap();
function ay(e, t, n) {
  let o = jr.get(e);
  o || jr.set(e, o = {});
  let l = o[t];
  if (l) return l;
  if (l = o[t] = {
    claims: /* @__PURE__ */ new Map(),
    types: /* @__PURE__ */ new Set(),
    id: st()
  }, n) {
    const i = Object.getOwnPropertyDescriptor(e, t);
    let a = i == null ? void 0 : i.value;
    const r = i != null && i.get ? () => i.get.call(e) : () => a, { types: s, id: c } = l;
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !0,
      get() {
        const u = Xe(), d = r();
        return u && s.has(u.type) ? d : c.value || d;
      },
      set: i != null && i.set ? (u) => {
        i.set.call(e, u);
      } : (u) => {
        a = u;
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
function ry(e, t) {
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
  const n = ry(e, t);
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
  const a = !((d = jr.get(t)) != null && d[n]), r = ay(t, n, o);
  r.types.add(e.type);
  const s = () => {
    const h = l && Bf(e) || Nf(e);
    h ? r.claims.set(e, h) : r.claims.delete(e), Xu(r);
  };
  s(), a && o && sy(e, t);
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
    i ? Be(h, e) : h(), mn(h, e);
  } else ul(s, e);
  bt(() => {
    c == null || c.disconnect(), r.claims.delete(e), Xu(r);
  }, e);
}
function jf(e, t, n = !0) {
  const o = Xe();
  if (!o) return;
  const l = !!o.props.asChild;
  Nf(o) ? Zu(o, e, t, n, l, !0) : l && Be(() => {
    Bf(o) && Zu(o, e, t, n, !0, !1);
  });
}
function uy(e) {
  const t = q(), n = $(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.width) ?? 0;
  }), o = $(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.height) ?? 0;
  });
  let l;
  return Be(() => {
    const i = Zt(e);
    i ? (t.value = {
      width: i.offsetWidth,
      height: i.offsetHeight
    }, l = new ResizeObserver((a) => {
      if (!Array.isArray(a) || !a.length) return;
      const r = a[0];
      let s, c;
      if ("borderBoxSize" in r) {
        const u = r.borderBoxSize, d = Array.isArray(u) ? u[0] : u;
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
function ea(e, t) {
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
    var r;
    const a = (r = t.value) == null ? void 0 : r.id;
    a && a !== e.triggerId && (e.triggerId = a);
  };
  Be(i), mn(i);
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
  ve(t, (n) => {
    n != null && n.id && n.id !== e.contentId && (e.contentId = n.id);
  }, { flush: "post" });
}
function Kf(e, t) {
  const n = Uf(e), o = Xe();
  let l = !1;
  const i = (h) => {
    h !== l && (l = h, n.value += h ? 1 : -1);
  };
  let a = !1;
  const r = () => {
    const h = t.value;
    return !!h && (a ? h.isConnected : !!h.parentNode);
  };
  let s, c;
  const u = () => {
    var p;
    if (s ?? (s = new MutationObserver(() => {
      var v;
      r() ? !a && t.value.parentNode !== c && u() : (i(!1), a ? s.disconnect() : (v = o.proxy) == null || v.$forceUpdate());
    })), s.disconnect(), a) {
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
    i(r()), u();
  };
  bs(() => {
    for (let h = o.parent; h && !a; h = h.parent) a = !!h.isDeactivated;
    i(!a);
  }), Be(d), ve(t, d, { flush: "post" }), xa(() => {
    a = !1, d();
  }), ka(() => {
    a = !0, d();
  }), bt(() => {
    s == null || s.disconnect(), i(!1);
  });
}
function zf(e, t = e) {
  const n = Uf(t);
  return $(() => n.value > 0 && e.contentId || void 0);
}
function fy(e) {
  var t, n;
  return ((t = e.value) == null ? void 0 : t.textValue) || ((n = e.ref.textContent) == null ? void 0 : n.trim()) || "";
}
function py(e) {
  const t = Of("", 1e3), n = (i, a, r) => (t.value = t.value + i, hy(a, t.value, r, fy));
  return {
    search: t,
    handleTypeaheadSearch: (i, a) => {
      const r = n(i, a, a.find((s) => s.ref === et()));
      return r && r.ref.focus(), r == null ? void 0 : r.ref;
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
  const i = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, a = n ? e.indexOf(n) : -1;
  let r = vy(e, Math.max(a, 0));
  i.length === 1 && (r = r.filter((u) => u !== n));
  const c = r.find((u) => o(u).toLowerCase().startsWith(i.toLowerCase()));
  return c !== n ? c : void 0;
}
function my(e, t) {
  var b;
  const n = q(), o = q("none"), l = q(e), i = e.value ? "mounted" : "unmounted";
  let a;
  const r = ((b = t.value) == null ? void 0 : b.ownerDocument.defaultView) ?? dl, { state: s, dispatch: c } = cy(i, {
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
      const k = new CustomEvent(f, {
        bubbles: !1,
        cancelable: !1
      });
      (g = t.value) == null || g.dispatchEvent(k);
    }
  };
  let d = !1;
  const h = () => {
    u("enter"), Cl(t.value) === "none" && u("after-enter");
  };
  ve(e, async (f, g) => {
    var O;
    const k = g !== f;
    if (await ze(), k) {
      d = !1;
      const R = o.value, V = Cl(t.value);
      f ? (c("MOUNT"), t.value ? h() : d = !0) : V === "none" || V === "undefined" || ((O = n.value) == null ? void 0 : O.display) === "none" ? (c("UNMOUNT"), u("leave"), u("after-leave")) : g && R !== V ? (c("ANIMATION_OUT"), u("leave")) : (c("UNMOUNT"), u("after-leave"));
    }
  }, { immediate: !0 });
  const p = (f) => {
    if (f.target !== t.value) return;
    const g = Cl(t.value), k = g.includes(CSS.escape(f.animationName)), O = s.value === "mounted" ? "enter" : "leave";
    if (k && (u(`after-${O}`), c("ANIMATION_END"), !l.value)) {
      const R = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", a = r == null ? void 0 : r.setTimeout(() => {
        var V;
        ((V = t.value) == null ? void 0 : V.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = R);
      });
    }
    g === "none" && c("ANIMATION_END");
  }, v = (f) => {
    f.target === t.value && (o.value = Cl(t.value));
  }, y = ve(t, (f, g, k) => {
    f ? (n.value = getComputedStyle(f), f.addEventListener("animationstart", v), f.addEventListener("animationcancel", p), f.addEventListener("animationend", p), k(() => {
      n.value = void 0, a !== void 0 && (r == null || r.clearTimeout(a)), f.removeEventListener("animationstart", v), f.removeEventListener("animationcancel", p), f.removeEventListener("animationend", p);
    }), d && (d = !1, h())) : c("ANIMATION_END");
  }, { immediate: !0 }), w = ve(s, (f) => {
    o.value = f === "mounted" ? Cl(t.value) : "none";
  });
  return _t(() => {
    y(), w(), a !== void 0 && (r == null || r.clearTimeout(a));
  }), { isPresent: $(() => ["mounted", "unmountSuspended"].includes(s.value)) };
}
function Cl(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var To = /* @__PURE__ */ me({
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
    const { present: o, forceMount: l } = tn(e), i = q(), { isPresent: a } = my(o, i);
    n({ present: a });
    let r = t.default({ present: a.value });
    r = Fs(r || []);
    const s = Xe();
    if (r && (r == null ? void 0 : r.length) > 1) {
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
      const d = Zt(u);
      return d ? (typeof (d == null ? void 0 : d.hasAttribute) > "u" || (d != null && d.hasAttribute("data-reka-popper-content-wrapper") ? i.value = d.firstElementChild : i.value = d), d) : (i.value = void 0, d);
    } }) : null;
  }
});
const [Wf, gy] = /* @__PURE__ */ lt("CollapsibleRoot");
var yy = /* @__PURE__ */ me({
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
    const i = q(), { forwardRef: a, currentElement: r } = Re();
    Ls(l, r);
    const s = q(0), c = q(0), u = $(() => l.open.value), d = q(u.value), h = q();
    let p = !1;
    ve(() => {
      var f;
      return [u.value, (f = i.value) == null ? void 0 : f.present];
    }, async () => {
      var k;
      await ze();
      const f = r.value;
      if (!f || (h.value = h.value || {
        transitionDuration: f.style.transitionDuration,
        animationName: f.style.animationName
      }, !p && !((k = i.value) != null && k.present))) return;
      p = !0, f.style.transitionDuration = "0s", f.style.animationName = "none";
      const g = f.getBoundingClientRect();
      c.value = g.height, s.value = g.width, d.value || (f.style.transitionDuration = h.value.transitionDuration, f.style.animationName = h.value.animationName);
    }, { immediate: !0 });
    const v = $(() => d.value && l.open.value);
    Be(() => {
      requestAnimationFrame(() => {
        d.value = !1;
      });
    });
    function y(f) {
      const g = r.value;
      g && f.target === g && requestAnimationFrame(() => {
        var k;
        (k = g.getAnimations) != null && k.call(g).some((O) => "animationName" in O && O.playState !== "finished") || (g.style.animationName = "none");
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
    return ve(r, b, {
      immediate: !0,
      flush: "post"
    }), bt(() => b(void 0)), (f, g) => (C(), H(m(To), {
      ref_key: "presentRef",
      ref: i,
      present: e.forceMount || m(l).open.value,
      "force-mount": !0
    }, {
      default: T(({ present: k }) => {
        var O;
        return [N(m(Pe), ke(f.$attrs, {
          id: m(l).contentId,
          ref: m(a),
          "as-child": n.asChild,
          as: e.as,
          hidden: k ? void 0 : m(l).unmountOnHide.value ? "" : "until-found",
          "data-state": v.value ? void 0 : m(l).open.value ? "open" : "closed",
          "data-disabled": (O = m(l).disabled) != null && O.value ? "" : void 0,
          style: {
            "--reka-collapsible-content-height": `${c.value}px`,
            "--reka-collapsible-content-width": `${s.value}px`
          }
        }), {
          default: T(() => [!m(l).unmountOnHide.value || k ? ae(f.$slots, "default", {}, void 0, void 0, 0) : Z("v-if", !0)]),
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
    const a = () => ve(t.map((r) => e[r]), () => {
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
      for (const r of t) a[r] = e[r]();
      return a;
    }
    o.value;
    for (const r of t) {
      let s = !1, c;
      Object.defineProperty(a, r, {
        enumerable: !0,
        configurable: !0,
        get() {
          return s || (s = !0, c = e[r](), l || i()), c;
        }
      });
    }
    return a;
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
  const n = $(() => wy(e)), o = e.modelValue !== void 0, l = q(o ? e.modelValue : Cy(e));
  ve(() => e.modelValue, (s) => l.value = s), o || ve(l, (s, c) => {
    s === c && t("update:modelValue", s);
  }, { deep: !0 });
  const i = $({
    get: () => o || e.modelValue !== void 0 ? e.modelValue : l.value,
    set: (s) => {
      l.value = s, t("update:modelValue", s);
    }
  });
  function a(s) {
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
  const r = $(() => n.value === "single");
  return {
    modelValue: i,
    changeModelValue: a,
    isSingle: r
  };
}
const [Fa, ky] = /* @__PURE__ */ lt("AccordionRoot");
var Sy = /* @__PURE__ */ me({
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
    const n = e, o = t, { dir: l, disabled: i, unmountOnHide: a } = tn(n), r = Ra(l), { modelValue: s, changeModelValue: c, isSingle: u } = xy(n, o), { forwardRef: d, currentElement: h } = Re(), p = ky({
      disabled: i,
      direction: r,
      orientation: n.orientation,
      parentElement: h,
      isSingle: u,
      collapsible: n.collapsible,
      modelValue: s,
      changeModelValue: c,
      unmountOnHide: a
    });
    Ao("accordion", p, n, h);
    const v = Ns({ modelValue: () => s.value });
    return (y, w) => (C(), H(m(Pe), {
      ref: m(d),
      "as-child": e.asChild,
      as: e.as
    }, {
      default: T(() => [ae(y.$slots, "default", yn(bn(m(v)())))]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), Ey = Sy, Ur = /* @__PURE__ */ (function(e) {
  return e.Open = "open", e.Closed = "closed", e;
})(Ur || {});
const [Bs, Oy] = /* @__PURE__ */ lt("AccordionItem");
var Ay = /* @__PURE__ */ me({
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
    const o = e, l = n, i = Fa(), a = $(() => i.isSingle.value ? o.value === i.modelValue.value : Array.isArray(i.modelValue.value) && i.modelValue.value.includes(o.value)), r = $(() => i.disabled.value || o.disabled), s = $(() => r.value ? "" : void 0), c = $(() => a.value ? Ur.Open : Ur.Closed);
    t({
      open: a,
      dataDisabled: s
    });
    const { currentRef: u, currentElement: d } = Re();
    Vs(i, o, d), Oy(ea({
      open: a,
      dataState: c,
      disabled: r,
      dataDisabled: s,
      triggerId: "",
      currentRef: u,
      currentElement: d,
      value: $(() => o.value)
    }, ["triggerId"])), gy(ea({
      contentId: "",
      disabled: r,
      open: a,
      unmountOnHide: $(() => o.unmountOnHide ?? i.unmountOnHide.value),
      onOpenToggle: () => {
        r.value || l("update:open", !a.value);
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
    return (v, y) => (C(), H(m(Pe), {
      as: o.as,
      "as-child": o.asChild,
      "data-state": c.value,
      "data-disabled": s.value,
      "data-orientation": m(i).orientation,
      onKeydown: m(p)
    }, {
      default: T(() => [ae(v.$slots, "default", { open: a.value })]),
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
}), Ty = Ay, Py = /* @__PURE__ */ me({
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
    const t = e, n = Fa(), o = Bs();
    return Re(), (l, i) => (C(), H(m(by), {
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
      onContentFound: i[0] || (i[0] = (a) => m(n).changeModelValue(m(o).value.value))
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
}), Iy = Py, Ry = /* @__PURE__ */ me({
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
    const t = e, n = Fa(), o = Bs();
    return Re(), (l, i) => (C(), H(m(Pe), {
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
}), $y = Ry, Fy = /* @__PURE__ */ me({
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
    const t = e, n = Fa(), o = Bs(), l = Wf();
    Hf(o, o.currentElement, () => sn(void 0, "reka-accordion-trigger"));
    function i() {
      const s = n.isSingle.value && o.open.value && !n.collapsible;
      o.disabled.value || s || n.changeModelValue(o.value.value);
    }
    function a() {
      l.onOpenToggle(), i();
    }
    function r() {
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
    return (s, c) => (C(), H(m(Pe), ke(r(), {
      ref: m(o).currentRef,
      as: t.as ?? "button",
      "as-child": t.asChild,
      onClick: a
    }), {
      default: T(() => [ae(s.$slots, "default")]),
      _: 3
    }, 16, ["as", "as-child"]));
  }
}), My = Fy;
const [Nn, Dy] = /* @__PURE__ */ lt("DialogRoot");
var qy = /* @__PURE__ */ me({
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
    }), i = q(), a = q(), r = q(!1), { modal: s, unmountOnHide: c } = tn(n), u = Nn(null), d = q(0);
    let h;
    if (u) {
      const v = Symbol("nestedDialog");
      ve([l, d], ([y, w]) => u.onNestedOpenChange(v, w + (y ? 1 : 0)), { immediate: !0 }), bt(() => u.onNestedOpenChange(v, 0));
    }
    const p = Dy(ea({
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
      contentElement: a,
      overlayPresent: r,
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
}), Vy = qy, Ly = /* @__PURE__ */ me({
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
    Re();
    const n = Nn();
    return (o, l) => (C(), H(m(Pe), ke(t, {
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
    const l = ((i = o.dirs) == null ? void 0 : i.some((a) => a.dir === Yf && Fo(a))) ?? !1;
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
}, rr = "focusScope.autoFocusOnMount", sr = "focusScope.autoFocusOnUnmount", tc = {
  bubbles: !1,
  cancelable: !0
}, Hr = /* @__PURE__ */ new WeakMap();
function tl(e) {
  var l;
  const t = e == null ? void 0 : e.ownerDocument;
  if (!t) return !1;
  const n = Hr.get(e);
  for (let i = n == null ? void 0 : n.parent; i; i = i.parent) if (i.focusLeftAtUnmount !== void 0) return i.focusLeftAtUnmount;
  let o = t.activeElement;
  for (; (l = o == null ? void 0 : o.shadowRoot) != null && l.activeElement; ) o = o.shadowRoot.activeElement;
  if (!o || o === t.body || o === t.documentElement) return !1;
  for (let i = o; i; i = i.parentElement ?? i.getRootNode().host ?? null) {
    if (i === e) return !1;
    for (let a = Hr.get(i); a; a = a.parent) if (a === n) return !1;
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
function nc(e, t = ta(e)) {
  const n = zr(t, e), o = zr([...t].reverse(), e);
  return [n, o];
}
function ta(e) {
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
function Kr(e, t) {
  return nl(e) && nl(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function Uy(e, t) {
  const n = e.filter((l) => nl(l) && l.checked && l.name !== "" && !js(l, { upTo: t }));
  if (!n.length) return e;
  const o = et();
  return e.filter((l) => !nl(l) || l === o || n.includes(l) || !n.some((i) => Kr(i, l)));
}
function Xf(e, t) {
  let n = e.indexOf(t);
  n === -1 && (n = e.findIndex((l) => Kr(l, t)));
  const o = nl(t) ? [t] : [];
  return e.filter((l, i) => !nl(l) || l.name === "" ? i > n : js(l, {}) || !l.checked && o.some((a) => Kr(a, l)) ? !1 : (o.push(l), i > n));
}
function zr(e, t) {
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
  if (o != null && o.hasAttribute("data-editable-root") && (n != null && n.hasAttribute("data-editable-root")) && ![...Nt.layersRoot].some((a) => a.contains(t) && !a.contains(e)))
    return !1;
  const l = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (o === n || l.indexOf(o) < l.indexOf(n)));
}
function Gy(e, t, n = !0, o = () => !0) {
  const l = q(!1), i = q(() => {
  }), a = /* @__PURE__ */ new WeakMap();
  let r = !1, s = [], c = () => {
  };
  function u() {
    r = !1, c();
    const h = s;
    s = [], h.forEach((p) => p());
  }
  function d(h) {
    r ? s.push(h) : h();
  }
  return jt((h) => {
    var b;
    if (!vt || !tt(n)) return;
    const p = ((b = t == null ? void 0 : t.value) == null ? void 0 : b.ownerDocument) ?? globalThis.document, v = () => u(), y = (f) => {
      r && u(), a.set(f, o());
    }, w = async (f) => {
      const g = f.target;
      if (!(!(t != null && t.value) || !g)) {
        if (!(a.get(f) ?? o())) {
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
          var k = R;
          const O = { originalEvent: f };
          if (f.pointerType === "touch") {
            p.removeEventListener("click", i.value), i.value = () => {
              R(), u();
            }, p.addEventListener("click", i.value, { once: !0 }), r = !0, c();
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
      window.clearTimeout(_), p.removeEventListener("pointerdown", y, !0), p.removeEventListener("pointerdown", w), p.removeEventListener("pointercancel", v, !0), p.removeEventListener("click", i.value), r = !1, s = [], c();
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
    var r;
    if (!vt || !tt(n)) return;
    const i = ((r = t == null ? void 0 : t.value) == null ? void 0 : r.ownerDocument) ?? globalThis.document, a = async (s) => {
      if (!(t != null && t.value)) return;
      await ze(), await ze();
      const c = s.target;
      !t.value || !c || Jf(t.value, c) || s.target && !o.value && $s(zy, e, { originalEvent: s });
    };
    i.addEventListener("focusin", a), l(() => i.removeEventListener("focusin", a));
  }), {
    onFocusCapture: () => {
      tt(n) && (o.value = !0);
    },
    onBlurCapture: () => {
      tt(n) && (o.value = !1);
    }
  };
}
var Xy = /* @__PURE__ */ me({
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
    const n = e, o = t, l = $(() => n.present && !n.exiting), { forwardRef: i, currentElement: a } = Re(), r = $(() => {
      var p;
      return ((p = a.value) == null ? void 0 : p.ownerDocument) ?? globalThis.document;
    }), s = $(() => [...Nt.layersRoot].filter((p) => p.ownerDocument === r.value)), c = $(() => [...Nt.layersWithOutsidePointerEventsDisabled].filter((p) => p.ownerDocument === r.value)), u = $(() => {
      let p = -1;
      return s.value.forEach((v, y) => {
        c.value.includes(v) && (p = y);
      }), !!a.value && s.value.indexOf(a.value) >= p;
    }), d = Gy(async (p) => {
      const v = [...Nt.branches].some((y) => y == null ? void 0 : y.contains(p.target));
      !l.value || v || (o("pointerDownOutside", p), o("interactOutside", p), await ze(), p.defaultPrevented || o("dismiss"));
    }, a, () => l.value, () => u.value), h = Yy((p) => d.runAfterTouchPress(() => {
      const v = [...Nt.branches].some((y) => y == null ? void 0 : y.contains(p.target));
      !l.value || v || (o("focusOutside", p), o("interactOutside", p), p.defaultPrevented || o("dismiss"));
    }), a);
    return bo(a, "focus", h.onFocusCapture, { capture: !0 }), bo(a, "blur", h.onBlurCapture, { capture: !0 }), Pf("Escape", (p) => {
      !l.value || !a.value || s.value.at(-1) !== a.value || (o("escapeKeyDown", p), p.defaultPrevented || (p.preventDefault(), o("dismiss")));
    }, { target: () => {
      var p;
      return ((p = r.value) == null ? void 0 : p.defaultView) ?? globalThis.window;
    } }), ve([
      a,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([p, v, y], w, _) => {
      if (!(!p || !y) && v) {
        const b = p.ownerDocument;
        Rf(b, p), Nt.layersWithOutsidePointerEventsDisabled.add(p), _(() => {
          Nt.layersWithOutsidePointerEventsDisabled.delete(p), $f(b, p);
        });
      }
    }, { immediate: !0 }), ve([a, l], ([p, v], y, w) => {
      !p || !v || (Nt.layersRoot.add(p), w(() => {
        Nt.layersRoot.delete(p);
      }));
    }, { immediate: !0 }), jt((p) => {
      p(() => {
        a.value && (Nt.layersRoot.delete(a.value), Nt.layersWithOutsidePointerEventsDisabled.delete(a.value));
      });
    }), (p, v) => (C(), H(m(Pe), {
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
}), Zf = Xy, Jy = /* @__PURE__ */ me({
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
    const t = e, { forwardRef: n, currentElement: o } = Re();
    let l = null;
    return Be(() => {
      l = o.value, l && Nt.branches.add(l);
    }), _t(() => {
      l && (Nt.branches.delete(l), l = null);
    }), (i, a) => (C(), H(m(Pe), ke({ ref: m(n) }, t), {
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
var tb = /* @__PURE__ */ me({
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
    const n = e, o = t, { currentRef: l, currentElement: i } = Re(), a = q(null), r = eb(), s = { parent: vn(lc, void 0) };
    cl(lc, s), ve(i, (v) => {
      v && Hr.set(v, s);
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
      const v = i.value, y = a.value;
      if (!n.trapped || u.paused || !v || y === null) return;
      const w = et();
      if (w && Ti(v, w)) {
        a.value = w;
        return;
      }
      v.contains(y) || Rt(v);
    }
    jt((v) => {
      var I, U;
      if (!vt) return;
      const y = i.value;
      if (!n.trapped) return;
      const w = (y == null ? void 0 : y.ownerDocument) ?? document, _ = y ? y.getRootNode() : w;
      let b = [], f;
      function g() {
        b.forEach((Y) => Y.remove()), b = [];
      }
      function k() {
        const Y = et();
        u.paused || !y || b.length || (Y == null ? void 0 : Y.tagName) !== "IFRAME" || !Ti(y, Y) || (a.value ?? (a.value = Y), b = [Qi("data-reka-focus-scope-guard"), Qi("data-reka-focus-scope-guard")], y.before(b[0]), y.after(b[1]));
      }
      c = () => u.paused ? g() : k();
      function O() {
        clearTimeout(f), f = setTimeout(k, 0);
      }
      function R(Y) {
        const G = Y.target, j = b.indexOf(G);
        if (g(), !(u.paused || !y))
          if (j !== -1 && n.loop) {
            const [B, M] = nc(y);
            a.value = (j === 0 ? M : B) ?? a.value, Rt(a.value, { select: !0 });
          } else y.contains(G) ? a.value = G : Rt(a.value, { select: !0 });
      }
      function V(Y) {
        if (u.paused || !y) return;
        const G = Y.relatedTarget;
        G !== null && (y.contains(G) || Rt(a.value, { select: !0 }));
      }
      function x(Y) {
        Y.some((G) => G.removedNodes.length > 0) && d();
      }
      function S(Y) {
        if (u.paused || !y) return;
        const G = Y.composedPath()[0];
        Ti(y, G) || Rt(a.value, { select: !0 });
      }
      _.addEventListener("focusin", R), _.addEventListener("focusout", V), _ !== w && w.addEventListener("focusin", S), (I = w.defaultView) == null || I.addEventListener("blur", O), ((U = et()) == null ? void 0 : U.tagName) === "IFRAME" && O();
      const P = new MutationObserver(x);
      y && P.observe(y, {
        childList: !0,
        subtree: !0
      }), v(() => {
        var Y;
        _.removeEventListener("focusin", R), _.removeEventListener("focusout", V), _ !== w && w.removeEventListener("focusin", S), (Y = w.defaultView) == null || Y.removeEventListener("blur", O), clearTimeout(f), c = void 0, g(), P.disconnect();
      });
    });
    function h(v, y) {
      const w = new CustomEvent(rr, tc), _ = (b) => o("mountAutoFocus", b);
      v.addEventListener(rr, _), v.dispatchEvent(w), v.removeEventListener(rr, _), w.defaultPrevented || (Pi(ta(v), { select: !0 }), et() === y && Rt(v));
    }
    jt(async (v) => {
      const y = i.value;
      let w = !1;
      if (v(() => {
        w = !0;
      }), await ze(), !y || w) return;
      n.present !== !1 && r.add(u);
      const _ = et();
      !y.contains(_) && n.present !== !1 && h(y, _), v(() => {
        const f = new CustomEvent(sr, tc), g = (k) => {
          o("unmountAutoFocus", k);
        };
        y.addEventListener(sr, g), s.focusLeftAtUnmount = tl(y), y.dispatchEvent(f), y.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          !f.defaultPrevented && !tl(y) && Rt(_ ?? document.body, { select: !0 }), y.removeEventListener(sr, g), r.remove(u), y.removeAttribute("data-focus-scope-unmounting"), s.focusLeftAtUnmount = void 0;
        }, 0);
      });
    }), ve(() => n.present, async (v, y) => {
      if (!vt) return;
      if (v === !1 && y === !0) {
        r.remove(u);
        return;
      }
      if (v !== !0 || y !== !1) return;
      r.add(u), await ze();
      const w = i.value;
      if (!w) return;
      const _ = et();
      w.contains(_) || h(w, _);
    });
    function p(v) {
      if (!n.loop && !n.trapped || u.paused || v.defaultPrevented) return;
      const y = v.key === "Tab" && !v.altKey && !v.ctrlKey && !v.metaKey, w = et();
      if (y && w) {
        const _ = v.currentTarget, b = ta(_), [f, g] = nc(_, b);
        if (!(f && g))
          w === _ && v.preventDefault();
        else {
          const O = v.shiftKey ? [...b].reverse() : b;
          zr(Xf(O, w), _) || (v.preventDefault(), n.loop && Rt(v.shiftKey ? g : f, { select: !0 }));
        }
      }
    }
    return (v, y) => (C(), H(m(Pe), {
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
function na(e) {
  return [tp(e), e.triggerElement.value].find((t) => t == null ? void 0 : t.isConnected);
}
var ib = /* @__PURE__ */ me({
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
    const n = e, o = t, l = Nn(), { forwardRef: i, currentElement: a } = Re();
    return Ls(l, a), Kf(l, a), l.titleId || (l.titleId = sn(void 0, "reka-dialog-title")), l.descriptionId || (l.descriptionId = sn(void 0, "reka-dialog-description")), Be(() => {
      l.contentElement = a;
    }), ve(l.open, (r) => {
      r && vt && lb(l, a.value);
    }, {
      immediate: !0,
      flush: "sync"
    }), _t(() => {
      l.contentElement === a && (l.contentElement = st());
    }), (r, s) => (C(), H(m(Qf), {
      "as-child": "",
      loop: "",
      trapped: n.trapFocus,
      present: n.present,
      onMountAutoFocus: s[5] || (s[5] = (c) => o("openAutoFocus", c)),
      onUnmountAutoFocus: s[6] || (s[6] = (c) => o("closeAutoFocus", c))
    }, {
      default: T(() => [N(m(Zf), ke({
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
      }, r.$attrs, {
        onDismiss: s[0] || (s[0] = (c) => m(l).onOpenChange(!1)),
        onEscapeKeyDown: s[1] || (s[1] = (c) => o("escapeKeyDown", c)),
        onFocusOutside: s[2] || (s[2] = (c) => o("focusOutside", c)),
        onInteractOutside: s[3] || (s[3] = (c) => o("interactOutside", c)),
        onPointerDownOutside: s[4] || (s[4] = (c) => o("pointerDownOutside", c))
      }), {
        default: T(() => [ae(r.$slots, "default")]),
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
}), np = ib, ab = /* @__PURE__ */ me({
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
    ve([
      () => n.present,
      l.overlayPresent,
      l.open
    ], ([d, h, p]) => {
      d ? h ? i.value = !0 : p && (i.value = !1) : i.value = !1;
    }, {
      immediate: !0,
      flush: "post"
    });
    const a = $a(o), { forwardRef: r, currentElement: s } = Re(), c = $(() => l.open.value && n.present ? s.value : void 0);
    ly(c);
    const u = $(() => {
      const { present: d, ...h } = n;
      return h;
    });
    return ve(() => n.present, (d, h) => {
      !d && h && !tl(l.contentElement.value ?? null) && Rt(na(l));
    }), (d, h) => (C(), H(np, ke({
      ...u.value,
      ...m(a)
    }, {
      ref: m(r),
      present: e.present,
      "trap-focus": m(l).open.value,
      "disable-outside-pointer-events": n.disableOutsidePointerEvents,
      onCloseAutoFocus: h[0] || (h[0] = (p) => {
        p.defaultPrevented || (p.preventDefault(), m(tl)(p.target) || m(Rt)(m(na)(m(l))));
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
}), rb = ab, sb = /* @__PURE__ */ me({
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
    const n = e, l = $a(t);
    Re();
    const i = Nn(), a = q(!1), r = q(!1), s = $(() => {
      const { present: c, ...u } = n;
      return u;
    });
    return ve(() => n.present, (c, u) => {
      !c && u && (!a.value && !tl(i.contentElement.value ?? null) && Rt(na(i)), a.value = !1, r.value = !1);
    }), (c, u) => (C(), H(np, ke({
      ...s.value,
      ...m(l)
    }, {
      present: e.present,
      "trap-focus": !1,
      "disable-outside-pointer-events": !1,
      onCloseAutoFocus: u[0] || (u[0] = (d) => {
        d.defaultPrevented || (!a.value && !m(tl)(d.target) && m(Rt)(m(na)(m(i))), d.preventDefault()), a.value = !1, r.value = !1;
      }),
      onInteractOutside: u[1] || (u[1] = (d) => {
        d.defaultPrevented || (a.value = !0, d.detail.originalEvent.type === "pointerdown" && (r.value = !0));
        const h = d.target;
        [m(i).triggerElement.value, m(tp)(m(i))].some((v) => v == null ? void 0 : v.contains(h)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && r.value && d.preventDefault();
      })
    }), {
      default: T(() => [ae(c.$slots, "default")]),
      _: 3
    }, 16, ["present"]));
  }
}), ub = sb, cb = /* @__PURE__ */ me({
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
    const n = e, o = t, l = Nn(), i = $a(o), { forwardRef: a } = Re(), r = $(() => n.forceMount || !l.unmountOnHide.value), s = $(() => !n.forceMount && !l.unmountOnHide.value), c = $(() => s.value ? "kept" : null), u = $(() => l.modal.value ? rb : ub);
    return (d, h) => (C(), H(m(To), {
      present: m(l).open.value,
      "force-mount": r.value
    }, {
      default: T(({ present: p }) => [Ot((C(), H(Xl(u.value), ke({
        ref: m(a),
        present: r.value ? p : !0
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
}), db = cb, fb = /* @__PURE__ */ me({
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
    return ve(() => t.present, (l) => o.value = l), ve(() => t.present || n.open.value, (l) => n.overlayPresent.value = l, { immediate: !0 }), bt(() => n.overlayPresent.value = !1), Re(), (l, i) => (C(), H(m(Pe), {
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
}), pb = fb, vb = /* @__PURE__ */ me({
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
    const t = e, n = Nn(), { forwardRef: o } = Re(), l = $(() => t.forceMount || !n.unmountOnHide.value);
    return (i, a) => {
      var r;
      return (r = m(n)) != null && r.modal.value ? (C(), H(m(To), {
        key: 0,
        present: m(n).open.value,
        "force-mount": l.value
      }, {
        default: T(({ present: s }) => [Ot(N(pb, ke(i.$attrs, {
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
      }, 8, ["present", "force-mount"])) : Z("v-if", !0);
    };
  }
}), hb = vb, mb = /* @__PURE__ */ me({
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
    const t = e, n = fl({}), o = $(() => {
      var i;
      return t.to ?? ((i = n.teleportTo) == null ? void 0 : i.value) ?? "body";
    }), l = /* @__PURE__ */ Af();
    return Ao("portal", t, t), (i, a) => m(l) || e.forceMount ? (C(), H(wa, {
      key: 0,
      to: o.value,
      disabled: e.disabled,
      defer: e.defer
    }, [ae(i.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : Z("v-if", !0);
  }
}), op = mb, gb = /* @__PURE__ */ me({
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
    return (n, o) => (C(), H(m(op), yn(bn(t)), {
      default: T(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), yb = gb, bb = /* @__PURE__ */ me({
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
    return jf(n, "titleId"), Re(), (o, l) => (C(), H(m(Pe), ke(t, { id: m(n).titleId }), {
      default: T(() => [ae(o.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), ic = bb;
const Ma = "data-reka-collection-item", lp = `[${Ma}]`, Wr = "data-disabled";
function _b(e) {
  return e.getAttribute(Wr) !== "";
}
function wb(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (n.nodeType === 1 && (n.hasAttribute(Ma) || n.querySelector(lp))) return !0;
  }
  return !1;
}
function Cb(e) {
  for (let t = 0; t < e.length; t++) if (e[t].nodeType === 1) return !0;
  return !1;
}
let ac, hi = !1;
function xb(e) {
  const t = typeof MutationObserver > "u" ? void 0 : MutationObserver;
  if (t !== ac && (ac = t, hi = !1, t))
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
  let n = null, o = [], l = null, i = !1, a = null, r, s = null;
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
  function d(y) {
    for (let w = 0; w < y.length; w++) {
      const _ = y[w];
      if (_.type === "attributes") {
        if (_.attributeName === Wr) {
          l = null;
          continue;
        }
      } else if (!wb(_.addedNodes) && !Cb(_.removedNodes)) continue;
      c();
      return;
    }
  }
  function h(y) {
    const w = Me(e.value), _ = y.querySelectorAll(lp), b = [];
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
    if (s !== w || r !== b)
      u(), r !== b && (a = new b(d), r = b), a.observe(w, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: [Ma, Wr]
      }), s = w;
    else {
      const f = a.takeRecords();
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
  }, l = /* @__PURE__ */ me({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(c, { slots: u, attrs: d }) {
      const { primitiveElement: h, currentElement: p } = no();
      return ve(p, () => {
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
    Be(p), mn(p), bt(h);
  }
  const a = /* @__PURE__ */ me({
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
        [Ma]: "",
        ref: h
      }, u);
    }
  }), r = $(() => Array.from(e.value.values())), s = $(() => e.value.size);
  return {
    collectionRef: t,
    itemMap: e,
    order: n,
    registerItem: i,
    api: {
      getItems: n.getItems,
      getItem: o,
      reactiveItems: r,
      itemMapSize: s,
      CollectionSlot: l,
      CollectionItem: a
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
  const { getItems: i, getItem: a, reactiveItems: r, itemMapSize: s, CollectionSlot: c, CollectionItem: u } = l.api;
  return {
    getItems: i,
    getItem: a,
    reactiveItems: r,
    itemMapSize: s,
    CollectionSlot: c,
    CollectionItem: u
  };
}
const rc = /* @__PURE__ */ new Set();
var ap = class {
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
      const n = t ?? rc, o = e ?? rc;
      for (const l of n) o.has(l) || this.flip(l, !1);
      for (const l of o) n.has(l) || this.flip(l, !0);
    } else t !== e && (this.flip(t, !1), this.flip(e, this.matches(e, e)));
    this.currentRef.value = e, this.activeRef.value = this.isActive(e);
  }
};
function Eb(e) {
  return rp(new ap(!1), e);
}
function rp(e, t, n) {
  const o = ko();
  return e.pending = () => {
    let l = !1;
    const i = () => ve(t, (a) => {
      if (!l) {
        l = !0, e.start(a);
        return;
      }
      e.update(a), n == null || n(e.current);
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
var Ab = /* @__PURE__ */ me({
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
    return (o, l) => (C(), H(m(Pe), {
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
}), Us = Ab, Tb = /* @__PURE__ */ me({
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
    const t = e, { primitiveElement: n, currentElement: o } = no(), l = $(() => t.checked ?? t.value);
    return ve(l, (i, a) => {
      if (!o.value) return;
      const r = o.value, s = window.HTMLInputElement.prototype, c = t.checked === void 0 ? "value" : "checked", d = Object.getOwnPropertyDescriptor(s, c).set;
      if (d && i !== a) {
        const h = new Event("input", { bubbles: !0 }), p = new Event("change", { bubbles: !0 });
        d.call(r, i ?? ""), r.dispatchEvent(h), r.dispatchEvent(p);
      }
    }, { flush: "post" }), (i, a) => (C(), H(Us, ke({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...i.$attrs
    }, { as: "input" }), null, 16));
  }
}), sc = Tb, Pb = /* @__PURE__ */ me({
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
    const t = e, n = $(() => typeof t.value == "object" && Array.isArray(t.value) && t.value.length === 0 && t.required), o = $(() => typeof t.value == "string" || typeof t.value == "number" || typeof t.value == "boolean" || t.value === null || t.value === void 0 ? [{
      name: t.name,
      value: t.value
    }] : typeof t.value == "object" && Array.isArray(t.value) ? t.value.flatMap((l, i) => l !== null && typeof l == "object" ? Object.entries(l).map(([a, r]) => ({
      name: `${t.name}[${i}][${a}]`,
      value: r
    })) : {
      name: `${t.name}[${i}]`,
      value: l
    }) : t.value !== null && typeof t.value == "object" && !Array.isArray(t.value) ? Object.entries(t.value).map(([l, i]) => ({
      name: `${t.name}[${l}]`,
      value: i
    })) : []);
    return (l, i) => n.value ? (C(), H(sc, ke({ key: e.name }, {
      ...t,
      ...l.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (C(!0), F(pe, { key: 1 }, qe(o.value, (a) => (C(), H(sc, ke({ key: a.name }, { ref_for: !0 }, {
      ...t,
      ...l.$attrs
    }, {
      name: a.name,
      value: a.value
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
    for (const [i, a] of e) if (!Ri(i, t, n) || !Ri(a, t, n)) return !1;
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
      return Ri(e, /* @__PURE__ */ new Set(), n) ? `h:${Lr(e)}` : void 0;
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
    const n = this.selector = new ap(!0);
    rp(n, () => this.modelKeys(), (l) => {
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
const [Da, Db] = /* @__PURE__ */ lt("ListboxRoot"), [qb, up] = /* @__PURE__ */ lt("ListboxHighlightScroll");
var Vb = /* @__PURE__ */ me({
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
    const o = e, l = n, { multiple: i, max: a, highlightOnHover: r, loop: s, orientation: c, disabled: u, selectionBehavior: d, dir: h } = tn(o), { getItems: p, getItem: v } = pl({ isProvider: !0 }), { handleTypeaheadSearch: y } = py(), { primitiveElement: w, currentElement: _ } = no(), b = iy(), f = Ra(h), g = qb(null);
    up({
      suppressHighlightScroll: q(!1),
      onHighlightScrollRequest: () => {
      }
    });
    const k = Ds(_), O = q(), R = q(!1), V = q(!0), x = /* @__PURE__ */ gn(o, "modelValue", l, {
      defaultValue: o.defaultValue ?? (i.value ? [] : void 0),
      passive: o.modelValue === void 0,
      deep: !0
    }), S = new Rb(() => x.value, o.by), P = Ns({ modelValue: () => x.value });
    function I(W) {
      return !i.value || !a.value || W.length <= a.value ? !1 : (l("invalid", W[a.value]), !0);
    }
    function U(W) {
      if (o.multiple) {
        const ie = Array.isArray(x.value) ? [...x.value] : [], fe = ie.findIndex((be) => Vo(be, W, o.by));
        if (o.selectionBehavior === "toggle" && fe === -1 && I([...ie, W])) return !1;
        R.value = !0, o.selectionBehavior === "toggle" ? (fe === -1 ? ie.push(W) : ie.splice(fe, 1), x.value = ie) : (x.value = [W], O.value = W);
      } else
        R.value = !0, o.selectionBehavior === "toggle" && Vo(x.value, W, o.by) ? x.value = void 0 : x.value = W;
      return setTimeout(() => {
        R.value = !1;
      }, 1), !0;
    }
    const Y = q(null), G = Eb(() => Y.value), j = q(null), B = q(!1), M = q(!1);
    let te = 0, J;
    const re = /* @__PURE__ */ Oi(), ne = /* @__PURE__ */ Oi(), le = /* @__PURE__ */ Oi();
    function Te() {
      return p().map((W) => W.ref);
    }
    function Ie(W, ie = !0, fe) {
      if (!W) return;
      Y.value = W;
      const be = (g == null ? void 0 : g.suppressHighlightScroll.value) ?? !1;
      (fe ?? V.value) && (be ? Y.value.focus({ preventScroll: !0 }) : Y.value.focus()), be ? g == null || g.onHighlightScrollRequest(ie ? () => {
        const Fe = Y.value;
        Fe != null && Fe.isConnected && Fe.scrollIntoView({ block: "nearest" });
      } : void 0) : ie && Y.value.scrollIntoView({ block: "nearest" });
      const Oe = v(W);
      l("highlight", Oe);
    }
    function Ve() {
      te++, J = void 0;
    }
    function Se(W) {
      var ct;
      if (te !== W) return;
      const ie = J;
      if (!ie || ie.token !== W) return;
      J = void 0;
      const fe = _.value, be = et(), Oe = !be || be === document.body || be === document.documentElement, Fe = !!ie.activeElement && ie.selectedElement.contains(ie.activeElement);
      if (B.value || u.value || !V.value || !(fe != null && fe.isConnected) || !Oe || !Fe || ie.selectedElement.isConnected || Y.value && Y.value !== ie.selectedElement) return;
      const Ne = p(), Ue = ie.candidates.findIndex((Kt) => Kt.ref === ie.selectedElement);
      if (Ue === -1) return;
      (j.value === ie.selectedElement || !((ct = j.value) != null && ct.isConnected)) && (j.value = null);
      const ht = (Kt) => {
        const wt = Ne.find((oe) => Vo(oe.value, Kt.value, o.by));
        return wt != null && wt.ref.isConnected ? wt : void 0;
      }, Ht = [...ie.candidates.slice(Ue + 1), ...ie.candidates.slice(0, Ue).reverse()];
      let Je;
      for (const Kt of Ht) {
        const wt = ht(Kt);
        if (wt) {
          Je = wt;
          break;
        }
      }
      Je && Ie(Je.ref);
    }
    function ge(W, ie) {
      const fe = ++te;
      J = void 0;
      const be = et(), Oe = !!be && W.contains(be), Fe = Oe && !B.value && !u.value && V.value && (W != null && W.isConnected) ? p(!0) : [], Ne = Oe && Fe.some((ht) => ht.ref === W) ? {
        token: fe,
        selectedElement: W,
        candidates: Fe.map((ht) => ({
          ref: ht.ref,
          value: ht.value
        })),
        activeElement: be
      } : void 0;
      if (!ie()) {
        te === fe && (J = void 0, Ie(W));
        return;
      }
      if (te !== fe) return;
      const Ue = et() !== be;
      Ue || Ie(W), Ne && !Ue && te === fe && (J = Ne, ze(() => Se(fe)));
    }
    function $e(W, ie = {}) {
      const fe = ie.focus === !1 ? !1 : void 0;
      if (B.value) le.trigger({
        value: W,
        focus: fe
      });
      else {
        const be = p().find((Oe) => Vo(Oe.value, W, o.by));
        be && Ie(be.ref, !0, fe);
      }
    }
    function ot(W) {
      if (Y.value && Y.value.isConnected) {
        if (W.ctrlKey || W.metaKey || W.altKey) return;
        W.preventDefault(), W.stopPropagation(), M.value || Y.value.click();
      }
    }
    function je(W) {
      if (V.value) {
        if (R.value = !0, B.value) ne.trigger(W);
        else {
          const ie = W.altKey || W.ctrlKey || W.metaKey;
          if (ie && W.key === "a" && i.value) {
            const fe = p(), be = fe.map((Fe) => Fe.value);
            W.preventDefault(), I(be) || (x.value = [...be]);
            const Oe = fe.at(-1);
            Oe && Ie(Oe.ref);
          } else if (!ie && W.key.length === 1) {
            const fe = y(W.key, p());
            fe && Ie(fe);
          }
        }
        setTimeout(() => {
          R.value = !1;
        }, 1);
      }
    }
    function Ke() {
      M.value = !0;
    }
    function E() {
      ze(() => {
        M.value = !1;
      });
    }
    function A() {
      ze(() => {
        const W = new KeyboardEvent("keydown", { key: "PageUp" });
        he(W);
      });
    }
    function K(W) {
      Ve();
      const ie = Y.value;
      ie != null && ie.isConnected && (j.value = ie), Y.value = null, l("leave", W);
    }
    async function se(W) {
      const ie = W.relatedTarget || W.target;
      await ze();
      const fe = _.value;
      Y.value && fe && !fe.contains(ie) && !fe.contains(et()) && K(W);
    }
    function X(W) {
      var fe, be;
      Ve();
      const ie = new CustomEvent("listbox.entryFocus", {
        bubbles: !1,
        cancelable: !0
      });
      if ((fe = W.currentTarget) == null || fe.dispatchEvent(ie), l("entryFocus", ie), !ie.defaultPrevented)
        if (j.value) Ie(j.value);
        else {
          const Oe = (be = Te()) == null ? void 0 : be[0];
          Ie(Oe);
        }
    }
    function Q(W) {
      const ie = p(!0).map((Fe) => Fe.ref), fe = W === "next" ? ie.at(-1) : ie[0];
      if (!fe) return !1;
      const be = Number(fe.getAttribute("aria-posinset")), Oe = Number(fe.getAttribute("aria-setsize"));
      return W === "next" ? be === Oe : be === 1;
    }
    function he(W) {
      const ie = Mb(W, c.value, f.value);
      if (!ie) return;
      let fe = Te();
      if (Y.value) {
        if (ie === "last") fe.reverse();
        else if (ie === "prev" || ie === "next") {
          ie === "prev" && fe.reverse();
          const be = fe.indexOf(Y.value), Oe = s.value && be === fe.length - 1;
          if (Oe && B.value) {
            if (Q(ie)) {
              const Fe = ie === "next" ? b.HOME : b.END;
              return ne.trigger(new KeyboardEvent("keydown", {
                key: Fe,
                shiftKey: W.shiftKey
              }));
            }
            fe = [];
          } else fe = Oe ? fe.slice(0, 1) : fe.slice(be + 1);
        }
        de(W, fe[0]);
      }
      if (fe.length) {
        const be = !Y.value && ie === "prev" ? fe.length - 1 : 0;
        Ie(fe[be]);
      }
      if (B.value) return ne.trigger(W);
    }
    function de(W, ie) {
      var be, Oe, Fe;
      if (!(B.value || o.selectionBehavior !== "replace" || !i.value || !Array.isArray(x.value) || (W.altKey || W.ctrlKey || W.metaKey) && !W.shiftKey) && W.shiftKey) {
        const Ne = p().filter((Ht) => Ht.ref.dataset.disabled !== "");
        let Ue = (be = Ne.find((Ht) => Ht.ref === ie)) == null ? void 0 : be.value;
        if (W.key === b.END ? Ue = (Oe = Ne.at(-1)) == null ? void 0 : Oe.value : W.key === b.HOME && (Ue = (Fe = Ne[0]) == null ? void 0 : Fe.value), Ue === void 0 || O.value === void 0) return;
        const ht = lg(Ne.map((Ht) => Ht.value), O.value, Ue);
        I(ht) || (x.value = ht);
      }
    }
    function ce(W, ie = !0) {
      return ue(W, ie, !1);
    }
    async function ue(W, ie, fe, be) {
      if (vt && (await ze(), !(be != null && be())))
        if (B.value) re.trigger({
          event: W,
          scroll: ie,
          keepFocus: fe,
          isStale: be
        });
        else {
          const Oe = Te(), Fe = Oe.find((Ue) => Ue.dataset.state === "checked"), Ne = ie ? void 0 : !1;
          Fe ? Ie(Fe, ie, Ne) : Oe.length && Ie(Oe[0], ie, Ne);
        }
    }
    let xe = !1, ye = 0;
    ve(x, () => {
      var W;
      if (!R.value) {
        const ie = xe;
        xe = !0;
        const fe = ie && !!o.keepFocusOnValueChange && !((W = _.value) != null && W.contains(et())), be = o.keepFocusOnValueChange ? ++ye : void 0, Oe = be === void 0 ? void 0 : () => be !== ye;
        ze(() => {
          Oe != null && Oe() || ue(void 0, ie && !fe, fe, Oe);
        });
      }
    }, {
      immediate: !0,
      deep: !0
    }), t({
      highlightedElement: Y,
      highlightItem: $e,
      highlightFirstItem: A,
      highlightSelected: ce,
      getItems: p
    });
    const we = Db({
      modelValue: x,
      onValueChange: U,
      onSelection: ge,
      multiple: i,
      max: a,
      exceedsMax: I,
      orientation: c,
      dir: f,
      disabled: u,
      highlightOnHover: r,
      loop: s,
      highlightedElement: Y,
      highlight: G,
      selection: S,
      isVirtual: B,
      virtualFocusHook: re,
      virtualKeydownHook: ne,
      virtualHighlightHook: le,
      by: o.by,
      firstValue: O,
      selectionBehavior: d,
      focusable: V,
      onLeave: K,
      onEnter: X,
      changeHighlight: Ie,
      onKeydownEnter: ot,
      onKeydownNavigation: he,
      onKeydownTypeAhead: je,
      onCompositionStart: Ke,
      onCompositionEnd: E,
      highlightFirstItem: A
    });
    return Ao("listbox", we, o, _), (W, ie) => (C(), H(m(Pe), {
      ref_key: "primitiveElement",
      ref: w,
      as: e.as,
      "as-child": e.asChild,
      dir: m(f),
      "data-disabled": m(u) ? "" : void 0,
      onPointerleave: K,
      onFocusout: se
    }, {
      default: T(() => [ae(W.$slots, "default", yn(bn(m(P)()))), m(k) && e.name ? (C(), H(m(Hs), {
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
      ])) : Z("v-if", !0)]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "dir",
      "data-disabled"
    ]));
  }
}), Lb = Vb, Nb = /* @__PURE__ */ me({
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
    const { CollectionSlot: t } = pl(), n = Da(), o = Of(!1, 10), l = $(() => n.focusable.value && !n.highlightedElement.value ? "0" : "-1");
    return (i, a) => (C(), H(m(t), null, {
      default: T(() => [N(m(Pe), {
        role: "listbox",
        as: e.as,
        "as-child": e.asChild,
        tabindex: l.value,
        "aria-orientation": m(n).orientation.value,
        "aria-multiselectable": !!m(n).multiple.value,
        "data-orientation": m(n).orientation.value,
        onMousedown: a[0] || (a[0] = We((r) => o.value = !0, ["left"])),
        onFocus: a[1] || (a[1] = (r) => {
          m(o) || m(n).onEnter(r);
        }),
        onKeydown: [
          a[2] || (a[2] = ut((r) => {
            m(n).orientation.value === "vertical" && (r.key === "ArrowLeft" || r.key === "ArrowRight") || m(n).orientation.value === "horizontal" && (r.key === "ArrowUp" || r.key === "ArrowDown") || (r.preventDefault(), m(n).focusable.value && m(n).onKeydownNavigation(r));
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
}), Bb = Nb, jb = /* @__PURE__ */ me({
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
    }), i = Da(), { primitiveElement: a, currentElement: r } = no(), s = $(() => n.disabled || i.disabled.value || !1), c = q();
    Os(() => {
      var f;
      return c.value = (f = i.highlightedElement.value) == null ? void 0 : f.id;
    }), Be(() => {
      i.focusable.value = !1, setTimeout(() => {
        var f;
        n.autoFocus && ((f = r.value) == null || f.focus());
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
    return (f, g) => (C(), H(m(Pe), {
      ref_key: "primitiveElement",
      ref: a,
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
var Kb = /* @__PURE__ */ me({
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
    return (o, l) => (C(), H(m(Pe), ke({ role: "group" }, t, { "aria-labelledby": m(n).id }), {
      default: T(() => [ae(o.$slots, "default")]),
      _: 3
    }, 16, ["aria-labelledby"]));
  }
}), zb = Kb;
const Wb = "listbox.select", [Gb, Yb] = /* @__PURE__ */ lt("ListboxItem");
var Xb = /* @__PURE__ */ me({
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
    const n = e, o = t, l = sn(void 0, "reka-listbox-item"), { CollectionItem: i } = pl(), { forwardRef: a, currentElement: r } = Re(), s = Da();
    Vs(s, n, r);
    const c = $(s.highlight ? Ob(s.highlight, () => r.value) : () => r.value != null && r.value === s.highlightedElement.value), u = s.selection, d = u == null ? void 0 : u.createHold();
    d && So(() => d.release());
    const h = $(() => u ? u.isSelected(n.value, d) : Ii(s.modelValue.value, n.value, s.by)), p = $(() => s.disabled.value || n.disabled);
    bt(() => {
      !s.isVirtual.value && s.highlightedElement.value === r.value && (s.highlightedElement.value = null);
    });
    async function v(w) {
      if (o("select", w), w != null && w.defaultPrevented) return;
      const _ = r.value;
      _ && !p.value && w && s.onSelection(_, () => s.onValueChange(n.value));
    }
    function y(w) {
      const _ = {
        originalEvent: w,
        value: n.value
      };
      $s(Wb, v, _);
    }
    return Yb({ isSelected: h }), (w, _) => (C(), H(m(i), { value: e.value }, {
      default: T(() => [Pa([
        c.value,
        h.value,
        p.value,
        m(s).focusable.value,
        ...Object.entries(w.$attrs).flat()
      ], () => N(m(Pe), ke({ id: m(l) }, w.$attrs, {
        ref: m(a),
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
          m(s).highlightedElement.value !== m(r) && m(s).highlightOnHover.value && m(s).changeHighlight(m(r), !1, !1);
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
}), Jb = Xb, Zb = /* @__PURE__ */ me({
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
    const { forwardRef: t } = Re(), n = Gb();
    return (o, l) => (C(), H(m(To), { present: e.forceMount || m(n).isSelected.value }, {
      default: T(() => [N(m(Pe), {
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
var t0 = /* @__PURE__ */ me({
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
    const t = e, { forwardRef: n, currentElement: o } = Re(), l = fp(t.scope);
    return Oa(() => {
      l.onAnchorChange(t.reference ?? o.value);
    }), (i, a) => (C(), H(m(Pe), {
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
      const { placement: n, rects: o, middlewareData: l } = t, a = ((_ = l.arrow) == null ? void 0 : _.centerOffset) !== 0, r = a ? 0 : e.arrowWidth, s = a ? 0 : e.arrowHeight, [c, u] = Gr(n), d = {
        start: e.dir === "rtl" ? "100%" : "0%",
        center: "50%",
        end: e.dir === "rtl" ? "0%" : "100%"
      }[u], h = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[u], p = (((b = l.arrow) == null ? void 0 : b.x) ?? 0) + r / 2, v = (((f = l.arrow) == null ? void 0 : f.y) ?? 0) + s / 2;
      let y = "", w = "";
      return c === "bottom" ? (y = a ? d : `${p}px`, w = `${-s}px`) : c === "top" ? (y = a ? d : `${p}px`, w = `${o.floating.height + s}px`) : c === "right" ? (y = `${-s}px`, w = a ? h : `${v}px`) : c === "left" && (y = `${o.floating.width + s}px`, w = a ? h : `${v}px`), { data: {
        x: y,
        y: w
      } };
    }
  };
}
function Gr(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const a0 = ["top", "right", "bottom", "left"], _o = Math.min, Jn = Math.max, oa = Math.round, mi = Math.floor, Zn = (e) => ({
  x: e,
  y: e
}), r0 = {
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
function la(e) {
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
  const o = vl(e), l = Ws(e), i = la(l);
  let a = l === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (a = ia(a)), [a, ia(a)];
}
function u0(e) {
  const t = ia(e);
  return [Yr(e), t, Yr(t)];
}
function Yr(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function c0(e, t, n) {
  return on(e) === "y" ? t !== !!n ? ["left", "right"] : ["right", "left"] : t ? ["top", "bottom"] : ["bottom", "top"];
}
function d0(e, t, n, o) {
  const l = vl(e);
  let i = c0(e, n === "start", o);
  return l && (i = i.map((a) => a + "-" + l), t && (i = i.concat(i.map(Yr)))), i;
}
function ia(e) {
  const t = wo(e);
  return r0[t] + e.slice(t.length);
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
function aa(e) {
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
  const i = on(t), a = Ws(t), r = la(i), s = la(a), c = wo(t), u = vl(t), d = o[s] / 2 - l[s] / 2;
  return {
    [i]: c === "top" || c === "left" ? o[i] - l[r] : o[i] + o[r],
    [a]: o[a] + o[s] / 2 - l[s] / 2 + (u ? d * (u === "end" ? 1 : -1) * (n && i === "y" ? -1 : 1) : 0)
  };
}
async function p0(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: o,
    y: l,
    platform: i,
    rects: a,
    elements: r,
    strategy: s
  } = e, {
    boundary: c = "clippingAncestors",
    rootBoundary: u = "viewport",
    elementContext: d = "floating",
    altBoundary: h = !1,
    padding: p = 0
  } = Mn(t, e), v = pp(p), w = r[h ? d === "floating" ? "reference" : "floating" : d], _ = aa(await i.getClippingRect({
    element: (n = await (i.isElement == null ? void 0 : i.isElement(w))) == null || n ? w : w.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(r.floating)),
    boundary: c,
    rootBoundary: u,
    strategy: s
  })), b = d === "floating" ? {
    x: o,
    y: l,
    width: a.floating.width,
    height: a.floating.height
  } : a.reference, f = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(r.floating)), g = aa(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: r,
    rect: b,
    offsetParent: f,
    strategy: s
  }) : b), k = b.width ? g.width / b.width : 0, O = b.height ? g.height / b.height : 0, R = await (i.isElement == null ? void 0 : i.isElement(f)) && await (i.getScale == null ? void 0 : i.getScale(f)) || {
    x: k || O || 1,
    y: O || k || 1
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
    platform: a
  } = n, r = a.detectOverflow ? a : {
    ...a,
    detectOverflow: p0
  }, s = await (a.isRTL == null ? void 0 : a.isRTL(t));
  let c = await a.getElementRects({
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
      data: k,
      reset: O
    } = await b({
      x: u,
      y: d,
      initialPlacement: o,
      placement: h,
      strategy: l,
      middlewareData: v,
      rects: c,
      platform: r,
      elements: {
        reference: e,
        floating: t
      }
    });
    u = f ?? u, d = g ?? d, v[_] = {
      ...v[_],
      ...k
    }, O && p < v0 && (p++, typeof O == "object" && (O.placement && (h = O.placement), O.rects && (c = O.rects === !0 ? await a.getElementRects({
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
      middlewareData: a
    } = t, {
      element: r,
      padding: s = 0
    } = Mn(e, t) || {};
    if (r == null)
      return {};
    const c = pp(s), u = Ws(n), d = la(u), h = await l.getDimensions(r), p = u === "y", v = p ? "top" : "left", y = p ? "bottom" : "right", w = p ? "clientHeight" : "clientWidth", _ = o.reference[d] + o.reference[u] - t[u] - o.floating[d], b = t[u] - o.reference[u], f = await (l.getOffsetParent == null ? void 0 : l.getOffsetParent(r));
    let g = f ? f[w] : 0;
    (!g || !await (l.isElement == null ? void 0 : l.isElement(f))) && (g = i.floating[w] || o.floating[d]);
    const k = _ / 2 - b / 2, O = g / 2 - h[d] / 2 - 1, R = _o(c[v], O), V = _o(c[y], O), x = g - h[d] - V, S = g / 2 - h[d] / 2 + k, P = Ks(R, S, x), I = !a.arrow && vl(n) != null && S !== P && o.reference[d] / 2 - (S < R ? R : V) - h[d] / 2 < 0, U = I ? S < R ? S - R : S - x : 0;
    return {
      [u]: t[u] + U,
      data: {
        [u]: P,
        centerOffset: S - P - U,
        ...I && {
          alignmentOffset: U
        }
      },
      reset: I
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
        rects: a,
        initialPlacement: r,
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
      const _ = wo(l), b = on(r), f = wo(r) === r, g = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), k = h || (f || !y ? [ia(r)] : u0(r)), O = v !== "none";
      !h && O && k.push(...d0(r, y, v, g));
      const R = [r, ...k], V = await s.detectOverflow(t, w), x = [];
      let S = ((o = i.flip) == null ? void 0 : o.overflows) || [];
      if (u && x.push(V[_]), d) {
        const Y = s0(l, a, g);
        x.push(V[Y[0]], V[Y[1]]);
      }
      if (S = [...S, {
        placement: l,
        overflows: x
      }], !x.every((Y) => Y <= 0)) {
        var P, I;
        const Y = (((P = i.flip) == null ? void 0 : P.index) || 0) + 1, G = R[Y];
        if (G && (!(d === "alignment" ? b !== on(G) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        S.every((M) => on(M.placement) === b ? M.overflows[0] > 0 : !0)))
          return {
            data: {
              index: Y,
              overflows: S
            },
            reset: {
              placement: G
            }
          };
        let j = (I = S.filter((B) => B.overflows[0] <= 0).sort((B, M) => B.overflows[1] - M.overflows[1])[0]) == null ? void 0 : I.placement;
        if (!j)
          if (p === "bestFit") {
            var U;
            j = (U = S.filter((B) => {
              const M = on(B.placement);
              return !O || M === b || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              M === "y";
            }).map((B) => [B.placement, B.overflows.reduce((M, te) => M + (te > 0 ? te : 0), 0)]).sort((B, M) => B[1] - M[1])[0]) == null ? void 0 : U[0];
          } else p === "initialPlacement" && (j = r);
        if (l !== j)
          return {
            reset: {
              placement: j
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
  return a0.some((t) => e[t] >= 0);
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
      } = Mn(e, t), a = l === "escaped", r = await o.detectOverflow(t, {
        ...i,
        ...a ? {
          altBoundary: !0
        } : {
          elementContext: "reference"
        }
      }), s = y0(r, a ? n.floating : n.reference);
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
  } = e, i = await (o.isRTL == null ? void 0 : o.isRTL(l.floating)), a = wo(n), r = vl(n), s = on(n) === "y", c = vp.has(a) ? -1 : 1, u = i && s ? -1 : 1, d = Mn(t, e);
  let h, p = 0, v;
  return typeof d == "number" ? h = d : (h = d.mainAxis || 0, p = d.crossAxis || 0, v = d.alignmentAxis), r && typeof v == "number" && (p = r === "end" ? v * -1 : v), s ? {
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
        placement: a,
        middlewareData: r
      } = t, s = await w0(t, e);
      return a === ((n = r.offset) == null ? void 0 : n.placement) && (o = r.arrow) != null && o.alignmentOffset ? {} : {
        x: l + s.x,
        y: i + s.y,
        data: {
          ...s,
          placement: a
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
        mainAxis: a = !0,
        crossAxis: r = !1,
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
      a && (p = y(h, p)), r && (v = y(d, v));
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
            [h]: a,
            [d]: r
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
        mainAxis: a = !0,
        crossAxis: r = !0
      } = Mn(e, t), s = on(n), c = zs(s);
      let u = t[c], d = t[s];
      const h = Mn(i, t), {
        mainAxis: p = 0,
        crossAxis: v = 0
      } = typeof h == "number" ? {
        mainAxis: h
      } : h;
      if (a) {
        const w = c === "y" ? "height" : "width", _ = o.reference[c] - o.floating[w] + p, b = o.reference[c] + o.reference[w] - p;
        u < _ ? u = _ : u > b && (u = b);
      }
      if (r) {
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
        apply: a = () => {
        },
        ...r
      } = Mn(e, t), s = await l.detectOverflow(t, r), c = wo(n), u = vl(n), d = on(n) === "y", {
        width: h,
        height: p
      } = o.floating;
      let v, y;
      d ? (v = c, y = u === (await (l.isRTL == null ? void 0 : l.isRTL(i.floating)) ? "start" : "end") ? "left" : "right") : (y = c, v = u === "end" ? "top" : "bottom");
      const w = p - s.top - s.bottom, _ = h - s.left - s.right, b = _o(p - s[v], w), f = _o(h - s[y], _), g = t.middlewareData.shift, k = !g;
      let O = b, R = f;
      g != null && g.enabled.x && (R = _), g != null && g.enabled.y && (O = w), k && !u && (d ? R = h - 2 * Jn(s.left, s.right) : O = p - 2 * Jn(s.top, s.bottom)), await a({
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
function qa() {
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
  return qa() ? e instanceof Node || e instanceof Lt(e).Node : !1;
}
function en(e) {
  return qa() ? e instanceof Element || e instanceof Lt(e).Element : !1;
}
function oo(e) {
  return qa() ? e instanceof HTMLElement || e instanceof Lt(e).HTMLElement : !1;
}
function fc(e) {
  return !qa() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Lt(e).ShadowRoot;
}
function Va(e) {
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
const ur = [":popover-open", ":modal"];
function La(e) {
  if (typeof e.matches != "function")
    return !1;
  for (let t = 0; t < ur.length; )
    try {
      if (e.matches(ur[t]))
        return !0;
      t++;
    } catch {
      ur.splice(t, 1);
    }
  return !1;
}
const O0 = /transform|translate|scale|rotate|perspective|filter/, A0 = /paint|layout|strict|content/, so = (e) => !!e && e !== "none";
let cr;
function Ys(e) {
  const t = en(e) ? un(e) : e;
  return so(t.transform) || so(t.translate) || so(t.scale) || so(t.rotate) || so(t.perspective) || !Xs() && (so(t.backdropFilter) || so(t.filter)) || O0.test(t.willChange || "") || A0.test(t.contain || "");
}
function T0(e) {
  let t = Co(e);
  for (; oo(t) && !ol(t); ) {
    if (Ys(t))
      return t;
    if (La(t))
      return null;
    t = Co(t);
  }
  return null;
}
function Xs() {
  return cr == null && (cr = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), cr;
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
  return ol(t) ? (e.ownerDocument || e).body || _n(e) : oo(t) && Va(t) ? t : hp(t);
}
function ll(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const l = hp(e), i = l === ((o = e.ownerDocument) == null ? void 0 : o.body) || l === _n(e), a = Lt(l);
  if (i) {
    const r = Xr(a);
    return t.concat(
      a,
      a.visualViewport || [],
      // A template content document has neither a body nor a document element.
      l && Va(l) ? l : [],
      r && n ? ll(r) : []
    );
  } else
    return t.concat(l, ll(l, [], n));
}
function Xr(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function mp(e) {
  const t = un(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const l = oo(e), i = l ? e.offsetWidth : n, a = l ? e.offsetHeight : o, r = oa(n) !== i || oa(o) !== a;
  return r && (n = i, o = a), {
    width: n,
    height: o,
    $: r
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
  } = mp(t), a = (i ? oa(n.width) : n.width) / o, r = (i ? oa(n.height) : n.height) / l;
  return {
    x: a && Number.isFinite(a) ? a : 1,
    y: r && Number.isFinite(r) ? r : 1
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
  const l = e.getBoundingClientRect(), i = Zs(e), a = t && (!o || en(o)) ? Ul(o || e) : Zn(1), r = I0(i, n, o) ? gp(i) : Zn(0);
  let s = (l.left + r.x) / a.x, c = (l.top + r.y) / a.y, u = l.width / a.x, d = l.height / a.y;
  if (i && o) {
    const h = Lt(i), p = en(o) ? Lt(o) : o;
    let v = h, y = Xr(v);
    for (; y && p !== v; ) {
      const w = Ul(y), _ = y.getBoundingClientRect(), b = un(y), f = _.left + (y.clientLeft + parseFloat(b.paddingLeft)) * w.x, g = _.top + (y.clientTop + parseFloat(b.paddingTop)) * w.y;
      s *= w.x, c *= w.y, u *= w.x, d *= w.y, s += f, c += g, v = Lt(y), y = Xr(v);
    }
  }
  return aa({
    width: u,
    height: d,
    x: s,
    y: c
  });
}
function ra(e) {
  return e.currentCSSZoom || 1;
}
function Na(e, t) {
  return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function yp(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - Na(e, n), l = n.top + t.scrollTop;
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
  const i = l === "fixed", a = _n(o);
  if (o === a)
    return n;
  let r = {
    scrollLeft: 0,
    scrollTop: 0
  }, s = Zn(1), c = 0, u = 0;
  const d = oo(o);
  if ((d || !i) && ((hl(o) !== "body" || Va(a)) && (r = Js(o)), d)) {
    const p = Hl(o);
    s = Ul(o), c = p.x + o.clientLeft * s.x, u = p.y + o.clientTop * s.y;
  }
  const h = !d && !i ? yp(a, r) : Zn(0);
  return !en(o) && t && (s = Zn(ra(t.floating))), {
    width: n.width * s.x,
    height: n.height * s.y,
    x: n.x * s.x - r.scrollLeft * (d ? s.x : 1) + c + h.x,
    y: n.y * s.y - r.scrollTop * (d ? s.y : 1) + u + h.y
  };
}
function $0(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function F0(e) {
  const t = Js(e), n = e.ownerDocument.body || e, o = Jn(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), l = Jn(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let i = -t.scrollLeft + Na(e);
  const a = -t.scrollTop;
  return un(n).direction === "rtl" && (i += Jn(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: l,
    x: i,
    y: a
  };
}
const M0 = 25;
function D0(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", l = Lt(e), i = _n(e), a = l.visualViewport;
  let r = i.clientWidth, s = i.clientHeight, c = 0, u = 0;
  if (a) {
    const v = !Xs() || t === "fixed";
    o ? v || (c = -a.offsetLeft, u = -a.offsetTop) : (r = a.width, s = a.height, v && (c = a.offsetLeft, u = a.offsetTop));
  }
  const d = i.getBoundingClientRect(), h = Na(i, d), p = l.document.compatMode === "BackCompat" ? r - i.clientWidth : i.clientWidth - i.offsetWidth * ra(i);
  if (h <= 0 && p > 0 && p / ra(i.ownerDocument.body || i) <= M0) {
    const v = un(i).scrollbarGutter;
    v && v !== "auto" && (r -= p);
  }
  return {
    width: r,
    height: s,
    x: c,
    y: u
  };
}
function q0(e, t) {
  const n = Hl(e, !0, t === "fixed"), o = n.top + e.clientTop, l = n.left + e.clientLeft, i = Ul(e), a = e.clientWidth * i.x, r = e.clientHeight * i.y, s = l * i.x, c = o * i.y;
  return {
    width: a,
    height: r,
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
  return aa(o);
}
function V0(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = ll(e, [], !1).filter((r) => en(r) && !ol(r)), l = null;
  const i = un(e).position === "fixed";
  let a = i ? Co(e) : e;
  for (; en(a) && !ol(a); ) {
    const r = un(a), s = Ys(a), c = l ? l.position : i ? "fixed" : "";
    if (!s && (c === "fixed" || c === "absolute" && r.position === "static") ? o = o.filter((d) => d !== a) : l = r, La(a)) {
      const d = ll(a, [], !1);
      o = o.filter((h) => !d.includes(h));
      break;
    }
    a = Co(a);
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
  const a = [...n === "clippingAncestors" ? La(t) ? [] : V0(t, this._c) : [].concat(n), o], r = pc(t, a[0], l);
  let s = r.top, c = r.right, u = r.bottom, d = r.left;
  for (let h = 1; h < a.length; h++) {
    const p = pc(t, a[h], l);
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
  const l = oo(t), i = _n(t), a = n === "fixed", r = Hl(e, !0, a, t);
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  }, c = 0, u = 0;
  if ((l || !a) && ((hl(t) !== "body" || Va(i)) && (s = Js(t)), l)) {
    const p = Hl(t, !0, a, t);
    c = p.x + t.clientLeft, u = p.y + t.clientTop;
  }
  l || (c = Na(i));
  const d = !l && !a ? yp(i, s) : Zn(0), h = en(t) ? 1 : ra(o);
  return {
    x: (r.left + s.scrollLeft - c - d.x) / h,
    y: (r.top + s.scrollTop - u - d.y) / h,
    width: r.width / h,
    height: r.height / h
  };
}
function dr(e) {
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
  if (La(e))
    return n;
  if (!oo(e)) {
    let l = Co(e);
    for (; l && !ol(l); ) {
      if (en(l) && !dr(l))
        return l;
      l = Co(l);
    }
    return n;
  }
  let o = vc(e, t);
  for (; o && E0(o) && dr(o); )
    o = vc(o, t);
  return o && ol(o) && dr(o) && !Ys(o) ? n : o || T0(e) || n;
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
  function a() {
    var u;
    clearTimeout(l), (u = o) == null || u.disconnect(), o = null;
  }
  function r(u, d) {
    u === void 0 && (u = !1), d === void 0 && (d = 1), a();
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
      const S = x[0].intersectionRatio;
      if (!_p(h, e.getBoundingClientRect()))
        return r();
      if (S !== d) {
        if (!R)
          return r();
        S ? r(!1, S) : l = setTimeout(() => {
          r(!1, 1e-7);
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
  const s = Lt(e), c = () => r(n);
  return s.addEventListener("resize", c), r(!0), () => {
    s.removeEventListener("resize", c), a();
  };
}
function z0(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: l = !0,
    ancestorResize: i = !0,
    elementResize: a = typeof ResizeObserver == "function",
    layoutShift: r = typeof IntersectionObserver == "function",
    animationFrame: s = !1
  } = o, c = Zs(e), u = l || i ? [...c ? ll(c) : [], ...t ? ll(t) : []] : [];
  u.forEach((k) => {
    l && k.addEventListener("scroll", n), i && k.addEventListener("resize", n);
  });
  const d = c && r ? K0(c, n, i) : null;
  let h = -1, p = null, v = -1, y = -1, w = !1;
  a && (p = new ResizeObserver((k) => {
    let O = !1, R = !1;
    k.forEach((V) => {
      let {
        target: x,
        contentRect: S
      } = V;
      if (x !== t) {
        O = !0, R = !0;
        return;
      }
      w && (w = !1, O = !0);
      const {
        width: P,
        height: I
      } = S;
      (P !== v || I !== y) && (O = !0), v = P, y = I;
    }), O && (p && t && (p.unobserve(t), cancelAnimationFrame(h), h = requestAnimationFrame(() => {
      var V;
      (V = p) == null || V.observe(t);
    }), w = R), n());
  }), c && !s && p.observe(c), t && p.observe(t));
  let _, b = null, f = !1;
  s && g();
  function g() {
    const k = Hl(e);
    b && !_p(b, k) && n(), b = k, f || (_ = requestAnimationFrame(g));
  }
  return n(), () => {
    var k;
    u.forEach((O) => {
      l && O.removeEventListener("scroll", n), i && O.removeEventListener("resize", n);
    }), d == null || d(), (k = p) == null || k.disconnect(), p = null, s && (f = !0, cancelAnimationFrame(_));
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
function Jr(e) {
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
      const n = Jr(tt(e.element));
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
  const o = n.whileElementsMounted, l = $(() => {
    var R;
    return (R = tt(n.open)) != null ? R : !0;
  }), i = $(() => tt(n.middleware)), a = $(() => {
    var R;
    return (R = tt(n.placement)) != null ? R : "bottom";
  }), r = $(() => {
    var R;
    return (R = tt(n.strategy)) != null ? R : "absolute";
  }), s = $(() => {
    var R;
    return (R = tt(n.transform)) != null ? R : !0;
  }), c = $(() => Jr(e.value)), u = $(() => Jr(t.value)), d = q(0), h = q(0), p = q(r.value), v = q(a.value), y = st({}), w = q(!1), _ = $(() => {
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
      placement: a.value,
      strategy: r.value
    }).then((V) => {
      d.value = V.x, h.value = V.y, p.value = V.strategy, v.value = V.placement, y.value = V.middlewareData, w.value = R !== !1;
    });
  }
  function g() {
    typeof b == "function" && (b(), b = void 0);
  }
  function k() {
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
  return ve([i, a, r, l], f, {
    flush: "sync"
  }), ve([c, u], k, {
    flush: "sync"
  }), ve(l, O, {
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
var i_ = /* @__PURE__ */ me({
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
    const n = e, o = t, l = fp(n.scope), { forwardRef: i, currentElement: a } = Re(), r = Ra($(() => n.dir)), s = q(), c = q(), { width: u, height: d } = uy(c), h = $(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), p = $(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), v = $(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), y = $(() => ({
      padding: p.value,
      boundary: v.value.filter(l0),
      altBoundary: v.value.length > 0
    })), w = $(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip,
      fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
    })), _ = $(() => [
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
        apply: ({ elements: J, rects: re, availableWidth: ne, availableHeight: le }) => {
          const { width: Te, height: Ie } = re.reference, Ve = J.floating.style;
          Ve.setProperty("--reka-popper-available-width", `${ne}px`), Ve.setProperty("--reka-popper-available-height", `${le}px`), Ve.setProperty("--reka-popper-anchor-width", `${Te}px`), Ve.setProperty("--reka-popper-anchor-height", `${Ie}px`);
        }
      }),
      c.value && t_({
        element: c.value,
        padding: n.arrowPadding
      }),
      i0({
        arrowWidth: u.value,
        arrowHeight: d.value,
        dir: r.value
      }),
      n.hideWhenDetached && X0({
        strategy: "referenceHidden",
        ...y.value
      })
    ]), b = q(!1);
    ka(() => b.value = !0), xa(() => b.value = !1);
    const f = $(() => n.present && !b.value ? n.reference ?? l.anchor.value : void 0), { floatingStyles: g, placement: k, isPositioned: O, middlewareData: R } = n_(f, s, {
      strategy: n.positionStrategy,
      placement: h,
      whileElementsMounted: (...J) => z0(...J, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: _
    }), V = $(() => Gr(k.value)[0]), x = $(() => Gr(k.value)[1]);
    Oa(() => {
      O.value && o("placed");
    });
    const S = $(() => {
      var re;
      const J = ((re = R.value.arrow) == null ? void 0 : re.centerOffset) !== 0;
      return n.hideShiftedArrow && J;
    });
    jt(() => {
      a.value && s.value && (s.value.style.zIndex = window.getComputedStyle(a.value).zIndex);
    });
    const P = $(() => g.value.position), I = $(() => g.value.left), U = $(() => g.value.top), Y = $(() => O.value ? g.value.transform : "translate(0, -200%)"), G = $(() => g.value.willChange), j = $(() => {
      var J, re;
      return [(J = R.value.transformOrigin) == null ? void 0 : J.x, (re = R.value.transformOrigin) == null ? void 0 : re.y].join(" ");
    }), B = $(() => {
      var J;
      return !!((J = R.value.hide) != null && J.referenceHidden);
    }), M = $(() => {
      var J;
      return ((J = R.value.arrow) == null ? void 0 : J.x) ?? 0;
    }), te = $(() => {
      var J;
      return ((J = R.value.arrow) == null ? void 0 : J.y) ?? 0;
    });
    return o0({
      placedSide: V,
      onArrowChange: (J) => c.value = J,
      arrowX: M,
      arrowY: te,
      shouldHideArrow: S
    }), (J, re) => (C(), F("div", {
      ref_key: "floatingRef",
      ref: s,
      "data-reka-popper-content-wrapper": "",
      dir: m(r),
      style: Xt({
        position: P.value,
        left: I.value,
        top: U.value,
        transform: Y.value,
        ...G.value && { willChange: G.value },
        minWidth: "max-content",
        "--reka-popper-transform-origin": j.value,
        ...B.value && {
          visibility: "hidden",
          pointerEvents: "none"
        }
      })
    }, [n.memoDependencies ? Pa([
      n.asChild,
      n.as,
      V.value,
      x.value,
      m(r),
      m(O),
      ...Object.values(J.$attrs),
      ...n.memoDependencies
    ], () => (C(), H(m(Pe), ke({
      key: 0,
      ref: m(i)
    }, J.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": V.value,
      "data-align": x.value,
      dir: m(r),
      style: { animation: m(O) ? void 0 : "none" }
    }), {
      default: T(() => [ae(J.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ])), re, 0) : (C(), H(m(Pe), ke({
      key: 1,
      ref: m(i)
    }, J.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": V.value,
      "data-align": x.value,
      dir: m(r),
      style: { animation: m(O) ? void 0 : "none" }
    }), {
      default: T(() => [ae(J.$slots, "default")]),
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
}), a_ = i_, r_ = /* @__PURE__ */ me({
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
}), s_ = r_;
function u_(e) {
  const t = q("inline"), n = q(!1), o = q(), l = $(() => t.value === "popper" && !n.value);
  let i;
  up({
    suppressHighlightScroll: l,
    onHighlightScrollRequest(c) {
      i = c;
    }
  });
  function a(c, u) {
    (o.value !== c || t.value !== u) && (n.value = !1, i = void 0), o.value = c, t.value = u;
  }
  function r(c) {
    if (o.value !== c || t.value !== "popper" || n.value) return;
    n.value = !0;
    const u = i;
    i = void 0, e.value && (u == null || u());
  }
  function s(c) {
    o.value === c && (o.value = void 0, t.value = "inline", n.value = !1, i = void 0);
  }
  return {
    onContentPositionChange: a,
    onContentPlaced: r,
    onContentUnmount: s
  };
}
const [Po, c_] = /* @__PURE__ */ lt("ComboboxRoot");
var d_ = /* @__PURE__ */ me({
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
    var Te, Ie, Ve;
    const o = e, l = n, { primitiveElement: i, currentElement: a } = no(), { multiple: r, disabled: s, ignoreFilter: c, resetSearchTermOnSelect: u, openOnFocus: d, openOnClick: h, dir: p, resetModelValueOnClear: v, highlightOnHover: y, loop: w, unmountOnHide: _ } = tn(o), b = Ra(p), f = /* @__PURE__ */ gn(o, "modelValue", l, {
      defaultValue: o.defaultValue ?? (r.value ? [] : void 0),
      passive: o.modelValue === void 0,
      deep: !0
    }), g = /* @__PURE__ */ gn(o, "open", l, {
      defaultValue: o.defaultOpen,
      passive: o.open === void 0
    }), k = Ns({
      open: () => g.value,
      modelValue: () => f.value
    });
    let O = !1;
    async function R(Se) {
      var ge, $e;
      O = Se, g.value = Se, te.value = "", Se ? (await ze(), O = !1, (ge = i.value) == null || ge.highlightSelected(), x.value = !0, I.value && (($e = P.value) == null || $e.focus())) : (x.value = !1, setTimeout(() => {
        !Se && o.resetSearchTermOnBlur && V.trigger();
      }, 1));
    }
    const V = /* @__PURE__ */ Oi(), x = q(!1), S = q(!1), P = q(), I = q(!0), U = q(), Y = $(() => {
      var Se;
      return ((Se = i.value) == null ? void 0 : Se.highlightedElement) ?? void 0;
    }), G = u_(g);
    ve([g, Y], ([Se], [ge]) => {
      const $e = i.value;
      $e && (Se ? !ge && !O && !Y.value && $e.getItems().length && $e.highlightSelected() : Y.value && ($e.highlightedElement = null));
    });
    const j = q(/* @__PURE__ */ new Map()), B = q(/* @__PURE__ */ new Map()), { contains: M } = Hg({ sensitivity: "base" }), te = q(""), J = $((Se) => {
      if (!te.value || o.ignoreFilter || S.value) return {
        count: j.value.size,
        items: (Se == null ? void 0 : Se.items) ?? /* @__PURE__ */ new Map(),
        groups: (Se == null ? void 0 : Se.groups) ?? new Set(B.value.keys())
      };
      let ge = 0;
      const $e = /* @__PURE__ */ new Map(), ot = /* @__PURE__ */ new Set();
      for (const [je, Ke] of j.value) {
        const E = M(Ke, te.value);
        $e.set(je, E ? 1 : 0), E && ge++;
      }
      for (const [je, Ke] of B.value) for (const E of Ke) if ($e.get(E) > 0) {
        ot.add(je);
        break;
      }
      return {
        count: ge,
        items: $e,
        groups: ot
      };
    });
    function re() {
      const Se = o.clearValue ? o.clearValue() : null;
      return r.value ? Array.isArray(Se) ? Se : [] : Se;
    }
    const ne = Xe();
    Be(() => {
      var Se, ge, $e;
      ne != null && ne.exposed && (ne.exposed.highlightItem = (Se = i.value) == null ? void 0 : Se.highlightItem, ne.exposed.highlightFirstItem = (ge = i.value) == null ? void 0 : ge.highlightFirstItem, ne.exposed.highlightSelected = ($e = i.value) == null ? void 0 : $e.highlightSelected);
    }), t({
      filtered: J,
      highlightedElement: Y,
      highlightItem: (Te = i.value) == null ? void 0 : Te.highlightItem,
      highlightFirstItem: (Ie = i.value) == null ? void 0 : Ie.highlightFirstItem,
      highlightSelected: (Ve = i.value) == null ? void 0 : Ve.highlightSelected
    });
    const le = c_(ea({
      modelValue: f,
      multiple: r,
      disabled: s,
      open: g,
      onOpenChange: R,
      ...G,
      contentId: "",
      isUserInputted: x,
      isVirtual: S,
      inputElement: P,
      highlightedElement: Y,
      onInputElementChange: (Se) => P.value = Se,
      focusInputOnOpen: I,
      triggerElement: U,
      onTriggerElementChange: (Se) => U.value = Se,
      parentElement: a,
      resetSearchTermOnSelect: u,
      onResetSearchTerm: V.on,
      allItems: j,
      allGroups: B,
      filterSearch: te,
      filterState: J,
      ignoreFilter: c,
      openOnFocus: d,
      openOnClick: h,
      resetModelValueOnClear: v,
      getClearValue: re,
      unmountOnHide: _
    }, ["contentId"]));
    return Ao("combobox", le, o, a), (Se, ge) => (C(), H(m(s_), { scope: "combobox" }, {
      default: T(() => [N(m(Lb), ke({
        ref_key: "primitiveElement",
        ref: i
      }, Se.$attrs, {
        modelValue: m(f),
        "onUpdate:modelValue": ge[0] || (ge[0] = ($e) => rt(f) ? f.value = $e : null),
        style: { pointerEvents: m(g) ? "auto" : void 0 },
        as: e.as,
        "as-child": e.asChild,
        dir: m(b),
        multiple: m(r),
        max: o.max,
        name: e.name,
        required: e.required,
        disabled: m(s),
        "highlight-on-hover": m(y),
        loop: m(w),
        by: o.by,
        onInvalid: ge[1] || (ge[1] = ($e) => l("invalid", $e)),
        onHighlight: ge[2] || (ge[2] = ($e) => l("highlight", $e))
      }), {
        default: T(() => [ae(Se.$slots, "default", yn(bn(m(k)())))]),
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
}), f_ = d_, p_ = /* @__PURE__ */ me({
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
    const { forwardRef: t } = Re();
    return (n, o) => (C(), H(m(n0), {
      scope: "combobox",
      "as-child": "",
      reference: e.reference
    }, {
      default: T(() => [N(m(Pe), ke({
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
var m_ = /* @__PURE__ */ me({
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
    const n = e, o = t, { position: l } = tn(n), i = Po(), a = Symbol("ComboboxContent");
    ve(l, (b) => i.onContentPositionChange(a, b), { immediate: !0 });
    const r = $(() => i.ignoreFilter.value ? i.allItems.value.size === 0 : i.filterState.value.count === 0), { forwardRef: s, currentElement: c } = Re();
    Ls(i, c), Kf(i, c);
    const u = Ms(n.present && n.bodyLock);
    ve([() => n.present, () => n.bodyLock], ([b, f]) => u.value = b && f), Kg();
    const d = $(() => {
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
    Be(() => {
      var b;
      i.inputElement.value && (v.value = ((b = c.value) == null ? void 0 : b.contains(i.inputElement.value)) ?? !1, n.present && v.value && i.focusInputOnOpen.value && i.inputElement.value.focus());
    }), ve(() => n.present, async (b, f) => {
      var k, O;
      if (b) {
        !f && v.value && (await ze(), n.present && i.focusInputOnOpen.value && ((k = i.inputElement.value) == null || k.focus()));
        return;
      }
      if (!f) return;
      const g = et();
      !g || !((O = c.value) != null && O.contains(g)) || (await ze(), Rt(i.triggerElement.value));
    }), _t(() => {
      i.onContentUnmount(a);
      const b = et();
      v.value && (!b || b === document.body) && Rt(i.triggerElement.value);
    });
    function y(b) {
      var k, O;
      if ((k = i.parentElement.value) != null && k.contains(b)) return !0;
      const f = b instanceof Element ? b.closest("label") : null, g = f == null ? void 0 : f.control;
      return !!g && !!((O = i.parentElement.value) != null && O.contains(g));
    }
    const w = [], _ = { placed: () => i.onContentPlaced(a) };
    return (b, f) => (C(), H(m(Bb), { "as-child": "" }, {
      default: T(() => [N(m(Qf), {
        "as-child": "",
        present: n.present,
        onMountAutoFocus: f[5] || (f[5] = We(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: f[6] || (f[6] = We(() => {
        }, ["prevent"]))
      }, {
        default: T(() => [N(m(Zf), {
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
          default: T(() => [(C(), H(Xl(m(l) === "popper" ? m(a_) : m(Pe)), ke({
            ...b.$attrs,
            ...m(h)
          }, {
            id: m(i).contentId,
            ref: m(s),
            scope: m(l) === "popper" ? "combobox" : void 0,
            "memo-dependencies": m(l) === "popper" ? w : void 0,
            "data-state": m(i).open.value ? "open" : "closed",
            "data-empty": r.value ? "" : void 0,
            style: {
              display: n.hideWhenEmpty && r.value ? "none" : "flex",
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
}), g_ = m_, y_ = /* @__PURE__ */ me({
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
    const n = e, l = Qg(n, t), { forwardRef: i } = Re(), a = Po();
    Vs(a, Jl(), void 0, "content"), a.contentId || (a.contentId = sn(void 0, "reka-combobox-content"));
    const r = $(() => a.open.value || !!n.forceMount);
    return (s, c) => (C(), H(m(To), {
      present: e.forceMount || m(a).open.value,
      "force-mount": e.forceMount || !m(a).unmountOnHide.value
    }, {
      default: T(({ present: u }) => [Ot(N(g_, ke({
        ...m(l),
        ...s.$attrs
      }, {
        ref: m(i),
        present: m(a).unmountOnHide.value || u,
        "layer-present": (m(a).unmountOnHide.value || u) && r.value
      }), {
        default: T(() => [ae(s.$slots, "default")]),
        _: 3
      }, 16, ["present", "layer-present"]), [[qt, m(a).unmountOnHide.value || u]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), b_ = y_;
const [Cp, __] = /* @__PURE__ */ lt("ComboboxGroup");
var w_ = /* @__PURE__ */ me({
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
    const t = e, n = sn(void 0, "reka-combobox-group"), o = Po(), l = $(() => o.ignoreFilter.value ? !0 : o.filterSearch.value ? o.filterState.value.groups.has(n) : !0), i = __({
      id: n,
      labelId: ""
    });
    return Be(() => {
      o.allGroups.value.has(n) || o.allGroups.value.set(n, /* @__PURE__ */ new Set());
    }), _t(() => {
      o.allGroups.value.delete(n);
    }), (a, r) => (C(), H(m(zb), ke({
      id: m(n),
      "aria-labelledby": m(i).labelId
    }, t, { hidden: l.value ? void 0 : !0 }), {
      default: T(() => [ae(a.$slots, "default")]),
      _: 3
    }, 16, [
      "id",
      "aria-labelledby",
      "hidden"
    ]));
  }
}), C_ = w_, x_ = /* @__PURE__ */ me({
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
    const n = e, o = t, l = Po(), i = zf(l), a = Da(), { primitiveElement: r, currentElement: s } = no(), c = /* @__PURE__ */ gn(n, "modelValue", o, { passive: n.modelValue === void 0 });
    ve(() => n.focusOnOpen, (x) => l.focusInputOnOpen.value = x, { immediate: !0 }), Be(() => {
      s.value && l.onInputElementChange(s.value);
    });
    let u;
    const { isComposing: d, shouldDeferInput: h, handleCompositionStart: p, handleCompositionUpdate: v, handleCompositionEnd: y } = Mf((x) => {
      const S = x.target;
      S && (x.data !== "" || S.value !== u) && _(S.value);
    });
    function w(x) {
      d.value || (x.preventDefault(), l.open.value || l.onOpenChange(!0));
    }
    function _(x) {
      u = void 0, l.open.value ? l.filterSearch.value = x : (l.onOpenChange(!0), ze(() => {
        x && (l.filterSearch.value = x, a.highlightFirstItem());
      }));
    }
    function b(x) {
      h.value || _(x.target.value);
    }
    function f() {
      l.openOnFocus.value && !l.open.value && l.onOpenChange(!0);
    }
    function g(x) {
      var U, Y;
      if (!l.open.value) return;
      const S = x.relatedTarget;
      if (!S) return;
      const P = (U = l.parentElement.value) == null ? void 0 : U.contains(S), I = (Y = document.getElementById(l.contentId)) == null ? void 0 : Y.contains(S);
      !P && !I && requestAnimationFrame(() => {
        var B, M;
        if (!l.open.value) return;
        const G = document.activeElement;
        !((B = l.parentElement.value) != null && B.contains(G)) && !((M = document.getElementById(l.contentId)) != null && M.contains(G)) && l.onOpenChange(!1);
      });
    }
    function k() {
      l.openOnClick.value && !l.open.value && l.onOpenChange(!0);
    }
    function O() {
      const x = l.modelValue.value;
      return n.displayValue ? n.displayValue(x) : !l.multiple.value && x != null && typeof x != "object" ? x.toString() : "";
    }
    const R = $(() => {
      if (l.resetSearchTermOnSelect.value && !l.isUserInputted.value) return O();
    });
    function V(x = O()) {
      u = x, c.value = x, ze(() => {
        c.value = c.value;
      });
    }
    return l.onResetSearchTerm(() => {
      V();
    }), ve(l.modelValue, () => {
      !d.value && R.value !== void 0 && V(R.value);
    }, {
      immediate: !0,
      deep: !0
    }), ve([R, d], ([x, S]) => {
      S || x === void 0 || u === void 0 || x !== u && c.value === u && V(x);
    }), ve(l.filterState, (x, S) => {
      !l.isVirtual.value && S.count === 0 && a.highlightFirstItem();
    }), (x, S) => {
      var P;
      return C(), H(m(Ub), {
        ref_key: "primitiveElement",
        ref: r,
        modelValue: m(c),
        "onUpdate:modelValue": S[0] || (S[0] = (I) => rt(c) ? c.value = I : null),
        as: e.as,
        "as-child": e.asChild,
        "auto-focus": e.autoFocus,
        disabled: e.disabled,
        "aria-expanded": m(l).open.value,
        "aria-controls": m(l).open.value ? m(i) : void 0,
        "aria-activedescendant": m(l).open.value ? (P = m(a).highlightedElement.value) == null ? void 0 : P.id : void 0,
        "aria-autocomplete": "list",
        role: "combobox",
        autocomplete: "off",
        onClick: k,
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
}), k_ = x_, S_ = /* @__PURE__ */ me({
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
    const n = e, o = t, l = sn(void 0, "reka-combobox-item"), i = Po(), a = Cp(null), { primitiveElement: r, currentElement: s } = no();
    if (n.value === "") throw new Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
    const c = $(() => {
      if (i.isVirtual.value || i.ignoreFilter.value || !i.filterSearch.value) return !0;
      {
        const u = i.filterState.value.items.get(l);
        return u === void 0 ? !0 : u > 0;
      }
    });
    return Be(() => {
      var d, h, p;
      i.allItems.value.set(l, n.textValue || ((d = s.value) == null ? void 0 : d.textContent) || ((h = s.value) == null ? void 0 : h.innerText));
      const u = a == null ? void 0 : a.id;
      u && (i.allGroups.value.has(u) ? (p = i.allGroups.value.get(u)) == null || p.add(l) : i.allGroups.value.set(u, /* @__PURE__ */ new Set([l])));
    }), _t(() => {
      var u;
      i.allItems.value.delete(l), a != null && a.id && ((u = i.allGroups.value.get(a.id)) == null || u.delete(l));
    }), (u, d) => c.value ? Pa([
      c.value,
      m(i).disabled.value,
      e.disabled,
      n.value,
      n.as,
      n.asChild,
      ...Object.values(u.$attrs)
    ], () => (C(), H(m(Jb), ke({ key: 0 }, n, {
      id: m(l),
      ref_key: "primitiveElement",
      ref: r,
      disabled: m(i).disabled.value || e.disabled,
      onSelect: d[0] || (d[0] = (h) => {
        var p;
        o("select", h), !h.defaultPrevented && (!m(i).multiple.value && !e.disabled && !m(i).disabled.value ? (h.preventDefault(), m(i).onOpenChange(!1), m(i).modelValue.value = n.value) : m(i).multiple.value && ((p = m(i).inputElement.value) == null || p.focus()));
      })
    }), {
      default: T((h) => [ae(u.$slots, "default", yn(bn(h)), () => [_e(z(e.value), 1)])]),
      _: 3
    }, 16, ["id", "disabled"])), d, 1) : Z("v-if", !0);
  }
}), E_ = S_, O_ = /* @__PURE__ */ me({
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
    return (n, o) => (C(), H(m(Qb), yn(bn(t)), {
      default: T(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), A_ = O_, T_ = /* @__PURE__ */ me({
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
    Re();
    const n = Cp({
      id: "",
      labelId: ""
    });
    return n.labelId || (n.labelId = sn(void 0, "reka-combobox-group-label")), jf(n, "labelId"), (o, l) => (C(), H(m(Pe), ke(t, { id: m(n).labelId }), {
      default: T(() => [ae(o.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), P_ = T_, I_ = /* @__PURE__ */ me({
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
    return (n, o) => (C(), H(m(op), yn(bn(t)), {
      default: T(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), R_ = I_, $_ = /* @__PURE__ */ me({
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
    const t = e, n = Ln(), { forwardRef: o, currentElement: l } = Re(), i = Po(), a = zf(i), r = $(() => t.disabled || i.disabled.value || !1);
    Be(() => {
      l.value && i.onTriggerElementChange(l.value);
    });
    function s(c) {
      !i.open.value || i.focusInputOnOpen.value || !i.inputElement.value || (c.preventDefault(), i.inputElement.value.focus());
    }
    return (c, u) => (C(), H(m(Pe), ke(t, {
      ref: m(o),
      type: e.as === "button" ? "button" : void 0,
      tabindex: "-1",
      "aria-label": m(n)("comboboxTrigger"),
      "aria-haspopup": "listbox",
      "aria-expanded": m(i).open.value,
      "aria-controls": m(i).open.value ? m(a) : void 0,
      "data-state": m(i).open.value ? "open" : "closed",
      disabled: m(Vn)(r.value, t.as, t.asChild),
      "data-disabled": r.value ? "" : void 0,
      "aria-disabled": r.value ?? void 0,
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
  return $(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
var D_ = /* @__PURE__ */ me({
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
    const t = e, { forwardRef: n } = Re(), { nonce: o } = tn(t), l = M_(o), i = Po();
    return (a, r) => (C(), F(pe, null, [N(m(Pe), ke({
      ...a.$attrs,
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
      default: T(() => [ae(a.$slots, "default")]),
      _: 3
    }, 16, ["style"]), N(m(Pe), {
      as: "style",
      nonce: m(l)
    }, {
      default: T(() => [...r[0] || (r[0] = [_e(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), q_ = D_;
const [V_, Jk] = /* @__PURE__ */ lt("CheckboxGroupRoot"), [L_, Zk] = /* @__PURE__ */ lt("FieldRoot");
var N_ = /* @__PURE__ */ me({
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
    return Re(), (n, o) => (C(), H(m(Pe), ke(t, { onMousedown: o[0] || (o[0] = (l) => {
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
  const l = e.filter((a) => !n(a)), i = t.filter((a) => !An(l, a));
  if (kp(e, t) !== !0) {
    const a = [...t];
    for (const r of l) {
      if (!vo(o) && a.length >= o) break;
      An(a, r) || a.push(r);
    }
    if (a.length !== t.length) return a;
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
  return o ? i : (ve(i, (a) => {
    l = !1, e.modelValue !== void 0 && Me(a) !== Me(e.modelValue) && (l = !0, i.value = e.modelValue);
  }, { flush: "post" }), $({
    get: () => e.modelValue !== void 0 ? e.modelValue : i.value,
    set: (a) => i.value = a
  }));
}
const [U_, H_] = /* @__PURE__ */ lt("CheckboxRoot");
let K_ = 0;
var z_ = /* @__PURE__ */ me({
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
    const n = e, o = t, { forwardRef: l, currentElement: i } = Re(), a = V_(null), r = $(() => !!(a && n.parent)), s = () => !!(a != null && a.allValues.value && !n.parent), c = st(s() ? sn(void 0, "reka-checkbox") : void 0), u = L_(null), d = Sp(n, o, n.defaultValue ?? n.falseValue), h = $(() => {
      const B = a == null ? void 0 : a.max.value;
      if (vo(B) || r.value) return !1;
      const M = a.modelValue.value ?? [];
      return !An(M, n.value) && M.length >= B;
    }), p = $(() => !!(a != null && a.disabled.value || n.disabled || u != null && u.disabled.value)), v = $(() => p.value || h.value), y = { value: !!u && !a }, w = $(() => n.id ?? (y.value ? u == null ? void 0 : u.fieldId.value : c.value)), _ = $(() => n.name ?? (u == null ? void 0 : u.name.value)), b = $(() => u ? n.required || u.required.value : n.required), f = $(() => hn(d.value, n.trueValue)), g = $(() => vo(a == null ? void 0 : a.modelValue.value) ? d.value === "indeterminate" ? "indeterminate" : f.value : r.value ? kp(a.allValues.value ?? [], a.modelValue.value) : An(a.modelValue.value, n.value));
    function k(B) {
      if (v.value) return;
      const M = typeof B == "boolean" ? B : void 0;
      if (M !== void 0 && g.value === M) return;
      const te = M ?? g.value !== !0;
      if (vo(a == null ? void 0 : a.modelValue.value))
        d.value === "indeterminate" ? d.value = M === !1 ? n.falseValue : n.trueValue : d.value = f.value ? n.falseValue : n.trueValue;
      else {
        let J = [...a.modelValue.value || []];
        if (r.value) {
          const re = Y().filter((Ie) => Ie.disabled()), ne = (Ie) => re.some((Ve) => hn(Ve.value(), Ie)), le = a.allValues.value ?? [], Te = j_(le, J, ne, a.max.value);
          if (M === !0 && Te.length <= J.length) return;
          J = M === !1 && g.value !== !0 ? J.filter((Ie) => ne(Ie) || !An(le, Ie)) : Te;
        } else if (An(J, n.value)) {
          const re = J.findIndex((ne) => hn(ne, n.value));
          J.splice(re, 1);
        } else J.push(n.value);
        a.modelValue.value = J;
      }
      y.value && (u == null || u.handleControlInput({ value: te }));
    }
    y.value && ve(g, (B) => {
      u == null || u.reportControlState({ filled: B === !0 });
    });
    const O = Ds(i), R = Vf(), V = Jl(), x = $(() => {
      var B;
      if (!V["aria-label"])
        return w.value && i.value ? (B = document.querySelector(`[for="${w.value}"]`)) == null ? void 0 : B.innerText : void 0;
    });
    function S() {
      const B = (M, te) => [M, te].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": B(V["aria-labelledby"], y.value ? u == null ? void 0 : u.labelId.value : void 0),
        "aria-describedby": B(V["aria-describedby"], u == null ? void 0 : u.describedBy.value),
        "aria-invalid": V["aria-invalid"] ?? ((u == null ? void 0 : u.invalid.value) || void 0)
      };
    }
    function P() {
      u == null || u.handleControlFocus();
    }
    function I() {
      y.value ? u == null || u.handleControlBlur() : u == null || u.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let U;
    Be(() => {
      y.value && (U = u == null ? void 0 : u.registerControl({
        id: () => w.value,
        element: () => i.value,
        getValue: () => g.value,
        required: () => n.required,
        isFilled: (B) => B === !0
      }));
    }), bt(() => U == null ? void 0 : U());
    function Y() {
      const B = a.allValues.value ?? [];
      return [...a.items].filter((M) => An(B, M.value()));
    }
    const G = $(() => r.value && Y().map((B) => B.id()).filter(Boolean).join(" ") || void 0);
    if (a) {
      const B = a.items, M = {
        value: () => n.value,
        disabled: () => p.value,
        id: () => w.value
      };
      let te = c.value;
      Be(() => {
        s() && B.add(M);
      }), ve(s, (J) => {
        J ? (te ?? (te = `reka-checkbox-late-${++K_}`), c.value = te, B.add(M)) : (c.value = void 0, B.delete(M));
      }), bt(() => B.delete(M));
    }
    const j = H_({
      disabled: p,
      state: g
    });
    return Ao("checkbox", j, n, i, k), (B, M) => {
      var te, J, re;
      return C(), F(pe, null, [(C(), H(Xl((te = m(a)) != null && te.rovingFocus.value ? m(a).RovingFocusItem : m(Pe)), ke({
        ...(J = m(u)) == null ? void 0 : J.dataAttributes.value,
        "aria-controls": G.value,
        ...B.$attrs,
        ...m(R),
        ...S()
      }, {
        id: w.value,
        ref: m(l),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": m(Qs)(g.value) ? "mixed" : g.value,
        "aria-required": b.value,
        "aria-label": B.$attrs["aria-label"] || x.value,
        "data-state": m(xp)(g.value),
        "aria-disabled": v.value ? "true" : void 0,
        "data-disabled": p.value ? "" : void 0,
        disabled: m(Vn)(p.value, n.as, n.asChild),
        focusable: (re = m(a)) != null && re.rovingFocus.value ? !p.value : void 0,
        onKeydown: ut(We(() => {
        }, ["prevent"]), ["enter"]),
        onClick: k,
        onFocus: P,
        onBlur: I
      }), {
        default: T(() => [ae(B.$slots, "default", {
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
      ])), !m(a) && _.value && m(O) ? (C(), H(m(Hs), ke({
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
      ])) : Z("v-if", !0)], 64);
    };
  }
}), Ep = z_, W_ = /* @__PURE__ */ me({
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
    const { forwardRef: t } = Re(), n = U_();
    return (o, l) => (C(), H(m(To), { present: e.forceMount || m(Qs)(m(n).state.value) || m(n).state.value === !0 }, {
      default: T(() => [N(m(Pe), ke({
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
}), Op = W_, G_ = /* @__PURE__ */ me({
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
    const t = e, { forwardRef: n, currentElement: o } = Re(), l = q(!1), i = 'img[alt]:not([alt=""]), [aria-label], [aria-labelledby], [title]', a = "a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]";
    function r() {
      var h;
      const s = o.value;
      if (!s || typeof s.matches != "function") {
        l.value = !1;
        return;
      }
      const c = ((h = s.textContent) == null ? void 0 : h.trim()) ?? "", u = s.matches(a) || !!s.querySelector(a), d = s.matches(i) || !!s.querySelector(i);
      l.value = !u && !d && (c === "" || c === "…" || c === "...");
    }
    return Be(r), kg(o, r, {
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
    }), (s, c) => (C(), H(m(Pe), ke(t, {
      ref: m(n),
      "data-type": "ellipsis",
      "aria-hidden": l.value ? !0 : void 0
    }), {
      default: T(() => [ae(s.$slots, "default", {}, () => [c[0] || (c[0] = _e("…", -1))])]),
      _: 3
    }, 16, ["aria-hidden"]));
  }
}), Y_ = G_;
const [ml, X_] = /* @__PURE__ */ lt("PaginationRoot");
var J_ = /* @__PURE__ */ me({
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
    const n = e, o = t, l = Ln(), i = Jl(), a = $(() => n.as === "nav" && !n.asChild && !i["aria-labelledby"] ? l("paginationLabel") : void 0), { siblingCount: r, disabled: s, showEdges: c } = tn(n);
    Re();
    let u;
    const d = /* @__PURE__ */ gn(n, "page", o, {
      defaultValue: n.defaultPage,
      passive: n.page === void 0,
      shouldEmit: (v) => v !== u
    }), h = $(() => Math.max(1, Math.ceil(n.total / (n.itemsPerPage || 1)))), p = $({
      get: () => n.clampPage ? or(d.value, 1, h.value) : d.value,
      set(v) {
        d.value = or(v, 1, h.value);
      }
    });
    return ve([
      () => n.clampPage,
      d,
      h
    ], ([v, y, w]) => {
      const _ = or(y, 1, w);
      !v || y === _ || (u = _, o("update:page", _), d.value = _, ze(() => u = void 0));
    }, { immediate: !0 }), X_({
      page: p,
      onPageChange(v) {
        p.value = v;
      },
      pageCount: h,
      siblingCount: r,
      disabled: s,
      showEdges: c
    }), (v, y) => (C(), H(m(Pe), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": a.value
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
}), Z_ = J_, Q_ = /* @__PURE__ */ me({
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
    Re();
    const l = $(() => o.page.value === 1 || o.disabled.value);
    return (i, a) => (C(), H(m(Pe), ke(t, {
      "aria-label": m(n)("paginationFirst"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(Vn)(l.value, t.as, t.asChild),
      onClick: a[0] || (a[0] = (r) => !l.value && m(o).onPageChange(1))
    }), {
      default: T(() => [ae(i.$slots, "default", {}, () => [a[1] || (a[1] = _e("First page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), ew = Q_, tw = /* @__PURE__ */ me({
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
    Re();
    const l = $(() => o.page.value === o.pageCount.value || o.disabled.value);
    return (i, a) => (C(), H(m(Pe), ke(t, {
      "aria-label": m(n)("paginationLast"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(Vn)(l.value, t.as, t.asChild),
      onClick: a[0] || (a[0] = (r) => !l.value && m(o).onPageChange(m(o).pageCount.value))
    }), {
      default: T(() => [ae(i.$slots, "default", {}, () => [a[1] || (a[1] = _e("Last page", -1))])]),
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
  const i = t, a = Math.max(e - n, 1), r = Math.min(e + n, i);
  if (o) {
    const c = Math.min(2 * n + 5, t) - 2, u = a > 3 && Math.abs(i - c - 1 + 1) > 2 && Math.abs(a - 1) > 2, d = r < i - 2 && Math.abs(i - c) > 2 && Math.abs(i - r) > 2;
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
      const p = jn(a, r);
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
    return t < s ? jn(1, i) : e <= n + 1 ? jn(1, s) : t - e <= n ? jn(t - s + 1, i) : jn(a, r);
  }
}
var iw = /* @__PURE__ */ me({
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
    Re();
    const n = ml(), o = $(() => ow(lw(n.page.value, n.pageCount.value, n.siblingCount.value, n.showEdges.value)));
    return (l, i) => (C(), H(m(Pe), yn(bn(t)), {
      default: T(() => [ae(l.$slots, "default", { items: o.value })]),
      _: 3
    }, 16));
  }
}), aw = iw, rw = /* @__PURE__ */ me({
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
    Re();
    const o = ml(), l = $(() => o.page.value === t.value), i = $(() => o.disabled.value);
    return (a, r) => (C(), H(m(Pe), ke(t, {
      "data-type": "page",
      "aria-label": m(n)("paginationPage", { page: e.value }),
      "aria-current": l.value ? "page" : void 0,
      "data-selected": l.value ? "true" : void 0,
      disabled: m(Vn)(i.value, t.as, t.asChild),
      type: e.as === "button" ? "button" : void 0,
      onClick: r[0] || (r[0] = (s) => !i.value && m(o).onPageChange(e.value))
    }), {
      default: T(() => [ae(a.$slots, "default", {}, () => [_e(z(e.value), 1)])]),
      _: 3
    }, 16, [
      "aria-label",
      "aria-current",
      "data-selected",
      "disabled",
      "type"
    ]));
  }
}), sw = rw, uw = /* @__PURE__ */ me({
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
    Re();
    const o = ml(), l = $(() => o.page.value >= o.pageCount.value || o.disabled.value);
    return (i, a) => (C(), H(m(Pe), ke(t, {
      "aria-label": m(n)("paginationNext"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(Vn)(l.value, t.as, t.asChild),
      onClick: a[0] || (a[0] = (r) => !l.value && m(o).onPageChange(m(o).page.value + 1))
    }), {
      default: T(() => [ae(i.$slots, "default", {}, () => [a[1] || (a[1] = _e("Next page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), cw = uw, dw = /* @__PURE__ */ me({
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
    Re();
    const o = ml(), l = $(() => o.page.value <= 1 || o.disabled.value);
    return (i, a) => (C(), H(m(Pe), ke(t, {
      "aria-label": m(n)("paginationPrev"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(Vn)(l.value, t.as, t.asChild),
      onClick: a[0] || (a[0] = (r) => !l.value && m(o).onPageChange(m(o).page.value - 1))
    }), {
      default: T(() => [ae(i.$slots, "default", {}, () => [a[1] || (a[1] = _e("Prev page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), fw = dw;
const Kl = 100, [pw, vw] = /* @__PURE__ */ lt("ProgressRoot"), sa = (e) => typeof e == "number";
function hw(e, t) {
  return vo(e) || sa(e) && !Number.isNaN(e) && e <= t && e >= 0 ? e : (console.error(`Invalid prop \`value\` of value \`${e}\` supplied to \`ProgressRoot\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${Kl} if no \`max\` prop is set)
  - \`null\`  or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`), null);
}
function mw(e) {
  return sa(e) && !Number.isNaN(e) && e > 0 ? e : (console.error(`Invalid prop \`max\` of value \`${e}\` supplied to \`ProgressRoot\`. Only numbers greater than 0 are valid max values. Defaulting to \`${Kl}\`.`), Kl);
}
var gw = /* @__PURE__ */ me({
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
      default: (e, t) => sa(e) ? `${Math.round(e / t * Kl)}%` : void 0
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
    Re();
    const l = /* @__PURE__ */ gn(n, "modelValue", o), i = $(() => mw(n.max)), a = $(() => hw(l.value, i.value));
    jt(() => {
      i.value !== n.max && o("update:max", i.value);
    }), Oa(() => {
      a.value !== l.value && (l.value = a.value);
    });
    const r = $(() => vo(a.value) ? "indeterminate" : a.value === i.value ? "complete" : "loading");
    return vw({
      modelValue: a,
      max: i,
      progressState: r
    }), (s, c) => {
      var u;
      return C(), H(m(Pe), {
        "as-child": e.asChild,
        as: e.as,
        "aria-valuemax": i.value,
        "aria-valuemin": 0,
        "aria-valuenow": sa(a.value) ? a.value : void 0,
        "aria-valuetext": (u = e.getValueText) == null ? void 0 : u.call(e, a.value, i.value),
        "aria-label": e.getValueLabel(a.value, i.value),
        role: "progressbar",
        "data-state": r.value,
        "data-value": a.value ?? void 0,
        "data-max": i.value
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
}), yw = gw, bw = /* @__PURE__ */ me({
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
    return Re(), (o, l) => {
      var i;
      return C(), H(m(Pe), ke(t, {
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
var xw = /* @__PURE__ */ me({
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
    const n = e, o = t, { disabled: l } = tn(n), i = Sp(n, o, n.defaultValue ?? n.falseValue), a = $(() => i.value === n.trueValue);
    function r() {
      l.value || (i.value = a.value ? n.falseValue : n.trueValue);
    }
    const { forwardRef: s, currentElement: c } = Re(), u = Ds(c), d = Vf(), h = $(() => {
      var v;
      return n.id && c.value ? (v = document.querySelector(`[for="${n.id}"]`)) == null ? void 0 : v.innerText : void 0;
    }), p = Cw({
      checked: a,
      toggleCheck: r,
      disabled: l
    });
    return Ao("switch", p, n, c), (v, y) => (C(), F(pe, null, [N(m(Pe), ke({
      id: e.id,
      ref: m(s),
      role: "switch",
      type: e.as === "button" ? "button" : void 0,
      value: e.value,
      "aria-label": v.$attrs["aria-label"] || h.value,
      "aria-checked": a.value,
      "aria-required": e.required,
      "data-state": a.value ? "checked" : "unchecked",
      "data-disabled": m(l) ? "" : void 0,
      "as-child": e.asChild,
      as: e.as,
      disabled: m(Vn)(m(l), n.as, n.asChild)
    }, {
      ...m(d),
      ...v.$attrs
    }, {
      onClick: r,
      onKeydown: ut(We(r, ["prevent"]), ["enter"])
    }), {
      default: T(() => [ae(v.$slots, "default", {
        modelValue: m(i),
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
    ]), m(u) && e.name ? (C(), H(m(Hs), ke({
      key: 0,
      type: "checkbox",
      name: e.name,
      disabled: m(l),
      required: e.required,
      value: e.value,
      checked: a.value
    }, m(d)), null, 16, [
      "name",
      "disabled",
      "required",
      "value",
      "checked"
    ])) : Z("v-if", !0)], 64));
  }
}), kw = xw, Sw = /* @__PURE__ */ me({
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
    return Re(), (n, o) => (C(), H(m(Pe), {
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
let fr = 0;
function Aw() {
  return fr = (fr + 1) % Number.MAX_SAFE_INTEGER, `reka-toast-${fr}`;
}
function gc(e, t) {
  const n = typeof e == "function" ? e(t) : e;
  return typeof n == "string" ? { description: n } : n;
}
function Tw(e, t, n, o) {
  const l = typeof t.loading == "string" ? { description: t.loading } : t.loading, i = Symbol(), a = n({
    ...l,
    status: "loading"
  }, i);
  return e.then((r) => (o(a, {
    ...gc(t.success, r),
    status: "success"
  }, i), r), (r) => {
    throw o(a, {
      ...gc(t.error, r),
      status: "error"
    }, i), r;
  });
}
var Pw = /* @__PURE__ */ me({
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
    return (t, n) => (C(), H(m(Pe), {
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
  function a(c, u) {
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
  function r(c) {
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
      c.action === "add" ? a(c.options, c.promiseKey) : c.action === "close" ? r(c.id) : s(c.id, c.updates, c.promiseKey);
    },
    toasts: e,
    add: a,
    close: r,
    update: s,
    promise: (c, u) => Tw(c, u, a, s),
    remove: i,
    getRestartKey: (c) => t.get(c) ?? 0
  };
}
const [ei, $w] = /* @__PURE__ */ lt("ToastProvider");
var Fw = /* @__PURE__ */ me({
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
    const t = e, n = Ln(), o = $(() => t.label ?? n("toastLabel")), { duration: l, disableSwipe: i, swipeDirection: a, swipeThreshold: r, disableHoverPause: s, disableWindowBlurPause: c } = tn(t);
    pl({ isProvider: !0 });
    const u = q(), d = q(0), h = q(!1), p = q(!1), v = Rw();
    Be(() => {
      ve(() => t.toastManager, (g, k, O) => {
        if (!g) return;
        const R = g[Ow](v.onManagerEvent);
        O(R);
      }, { immediate: !0 });
    });
    const y = ds([]);
    let w = 0;
    const _ = $(() => {
      const g = [...y].sort((V, x) => x.seq - V.seq), k = /* @__PURE__ */ new Map();
      let O = 0, R = 0;
      return g.forEach((V, x) => {
        const S = !V.open;
        k.set(V, {
          index: S ? x : O,
          offsetY: R,
          limited: !S && t.limit !== void 0 && O >= t.limit
        }), S || (R += V.height, O++);
      }), {
        ordered: g,
        states: k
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
      swipeDirection: a,
      swipeThreshold: r,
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
      expanded: $(() => b.value || f.value),
      frontmostHeight: $(() => {
        var g;
        return ((g = _.value.ordered.find((k) => k.open)) == null ? void 0 : g.height) || void 0;
      }),
      closingCount: $(() => y.filter((g) => !g.open).length),
      registerToast(g) {
        return g.seq = ++w, y.push(g), () => {
          const k = y.indexOf(g);
          k !== -1 && y.splice(k, 1);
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
    }), (g, k) => ae(g.$slots, "default");
  }
}), Mw = Fw, Dw = /* @__PURE__ */ me({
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
    })), (a, r) => m(n) || o.value ? (C(), H(m(Us), { key: 0 }, {
      default: T(() => [_e(z(m(t).label.value) + " ", 1), ae(a.$slots, "default")]),
      _: 3
    })) : Z("v-if", !0);
  }
}), qw = Dw;
const [Vw, Qk] = /* @__PURE__ */ lt("ToastPositioner"), Lw = "toast.swipeStart", Nw = "toast.swipeMove", Bw = "toast.swipeCancel", jw = "toast.swipeEnd", Zr = "toast.viewportPause", Qr = "toast.viewportResume";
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
        const a = o.dataset.rekaToastAnnounceAlt;
        a && t.push(a);
      } else t.push(...Ap(o));
    }
  }), t;
}
const [Tp, Uw] = /* @__PURE__ */ lt("ToastRoot");
var Hw = /* @__PURE__ */ me({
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
    const n = e, o = t, { forwardRef: l, currentElement: i } = Re(), { CollectionItem: a } = pl(), r = ei(), s = q(null), c = q(null), u = $(() => typeof n.duration == "number" ? n.duration : r.duration.value), d = q(0), h = q(u.value), p = q(0), v = q(u.value), y = Eg(() => {
      const x = Date.now() - d.value;
      v.value = Math.max(h.value - x, 0);
    }, { fpsLimit: 60 });
    function w(x) {
      x <= 0 || x === Number.POSITIVE_INFINITY || vt && (window.clearTimeout(p.value), d.value = Date.now(), p.value = window.setTimeout(_, x));
    }
    function _(x) {
      var I, U;
      const S = !(x != null && x.pointerType);
      ((I = i.value) == null ? void 0 : I.contains(et())) && S && ((U = r.viewport.value) == null || U.focus()), o("close");
    }
    const b = Vw(null), f = st(null);
    ve([i, () => {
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
    }), k = $(() => r.getToastStack(g));
    function O() {
      const x = i.value;
      if (!x) return;
      const S = x.style.height;
      x.style.height = "auto", g.height = x.offsetHeight, x.style.height = S;
    }
    if (Ag(i, O), ve(() => {
      var x;
      return (x = n.toast) == null ? void 0 : x.updateKey;
    }, O, { flush: "post" }), ve(() => n.open, (x, S) => {
      g.open = x, x && !S && r.reopenToast(g);
    }), n.type && !["foreground", "background"].includes(n.type)) {
      const x = "Invalid prop `type` supplied to `Toast`. Expected `foreground | background`.";
      throw new Error(x);
    }
    jt((x) => {
      const S = r.viewport.value;
      if (S) {
        const P = () => {
          n.open && w(h.value), y.resume(), o("resume");
        }, I = () => {
          const U = Date.now() - d.value;
          h.value = h.value - U, window.clearTimeout(p.value), y.pause(), o("pause");
        };
        S.addEventListener(Zr, I), S.addEventListener(Qr, P), x(() => {
          S.removeEventListener(Zr, I), S.removeEventListener(Qr, P);
        });
      }
    });
    const R = $(() => n.toast ? r.toastStore.getRestartKey(n.toast.id) : 0);
    ve([
      () => n.open,
      u,
      R
    ], () => {
      vt && window.clearTimeout(p.value), h.value = u.value, n.open && !r.isClosePausedRef.value && w(u.value);
    }, { immediate: !0 }), Pf("Escape", (x) => {
      var P, I, U;
      const S = (I = (P = x.target) == null ? void 0 : P.closest) == null ? void 0 : I.call(P, "[data-dismissable-layer]");
      S && ((U = i.value) != null && U.contains(S)) || (x.stopPropagation(), o("escapeKeyDown", x), x.defaultPrevented || (x.preventDefault(), r.isFocusedToastEscapeKeyDownRef.value = !0, _()));
    }, { target: i });
    let V;
    return Be(() => {
      r.onToastAdd(), V = r.registerToast(g), O();
    }), _t(() => {
      window.clearTimeout(p.value), r.onToastRemove(), V == null || V();
    }), Uw({
      onClose: _,
      toast: vs(n, "toast")
    }), (x, S) => {
      var P;
      return C(), F(pe, null, [f.value ? (C(), H(qw, {
        key: ((P = e.toast) == null ? void 0 : P.updateKey) ?? 0,
        role: "alert",
        "aria-live": e.type === "foreground" ? "assertive" : "polite"
      }, {
        default: T(() => [(C(!0), F(pe, null, qe(f.value, (I, U) => (C(), F(pe, { key: U }, [_e(z(I), 1)], 64))), 128))]),
        _: 1
      }, 8, ["aria-live"])) : Z("v-if", !0), m(r).viewport.value || m(b) ? (C(), H(wa, {
        key: 1,
        to: m(r).viewport.value ?? "body",
        disabled: !!m(b)
      }, [N(m(a), null, {
        default: T(() => {
          var I;
          return [N(m(Pe), ke({
            ref: m(l),
            tabindex: "0"
          }, x.$attrs, {
            as: e.as,
            "as-child": e.asChild,
            "data-state": e.open ? "open" : "closed",
            "data-swipe-direction": m(r).swipeDirection.value,
            "data-status": (I = e.toast) == null ? void 0 : I.status,
            "data-expanded": m(r).expanded.value ? "" : void 0,
            "data-limited": k.value.limited ? "" : void 0,
            inert: k.value.limited || void 0,
            style: {
              ...m(r).disableSwipe.value ? void 0 : {
                userSelect: "none",
                touchAction: "none"
              },
              "--reka-toast-index": k.value.index,
              "--reka-toast-offset-y": `${k.value.offsetY}px`,
              "--reka-toast-height": g.height ? `${g.height}px` : void 0
            },
            onPointerdown: S[0] || (S[0] = We((U) => {
              m(r).disableSwipe.value || (s.value = {
                x: U.clientX,
                y: U.clientY
              });
            }, ["left"])),
            onPointermove: S[1] || (S[1] = (U) => {
              if (m(r).disableSwipe.value || !s.value) return;
              const Y = U.clientX - s.value.x, G = U.clientY - s.value.y, j = !!c.value, B = ["left", "right"].includes(m(r).swipeDirection.value), M = ["left", "up"].includes(m(r).swipeDirection.value) ? Math.min : Math.max, te = B ? M(0, Y) : 0, J = B ? 0 : M(0, G), re = U.pointerType === "touch" ? 10 : 2, ne = {
                x: te,
                y: J
              }, le = {
                originalEvent: U,
                delta: ne
              };
              j ? (c.value = ne, m(yi)(m(Nw), (Te) => o("swipeMove", Te), le)) : m(yc)(ne, m(r).swipeDirection.value, re) ? (c.value = ne, m(yi)(m(Lw), (Te) => o("swipeStart", Te), le), U.target.setPointerCapture(U.pointerId)) : (Math.abs(Y) > re || Math.abs(G) > re) && (s.value = null);
            }),
            onPointerup: S[2] || (S[2] = (U) => {
              if (m(r).disableSwipe.value) return;
              const Y = c.value, G = U.target;
              if (G.hasPointerCapture(U.pointerId) && G.releasePointerCapture(U.pointerId), c.value = null, s.value = null, Y) {
                const j = U.currentTarget, B = {
                  originalEvent: U,
                  delta: Y
                };
                m(yc)(Y, m(r).swipeDirection.value, m(r).swipeThreshold.value) ? m(yi)(m(jw), (M) => o("swipeEnd", M), B) : m(yi)(m(Bw), (M) => o("swipeCancel", M), B), j == null || j.addEventListener("click", (M) => M.preventDefault(), { once: !0 });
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
      })], 8, ["to", "disabled"])) : Z("v-if", !0)], 64);
    };
  }
}), Kw = Hw, zw = /* @__PURE__ */ me({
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
    const t = e, n = Tp(), { forwardRef: o } = Re();
    return (l, i) => (C(), H(Iw, { "as-child": "" }, {
      default: T(() => [N(m(Pe), ke(t, {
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
}), Ww = zw, Gw = /* @__PURE__ */ me({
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
    Re();
    const n = Tp(null);
    return (o, l) => {
      var i;
      return o.$slots.default || !((i = m(n)) != null && i.toast.value) || m(n).toast.value.description ? (C(), H(m(Pe), yn(ke({ key: 0 }, t)), {
        default: T(() => [ae(o.$slots, "default", {}, () => {
          var a, r;
          return [_e(z((r = (a = m(n)) == null ? void 0 : a.toast.value) == null ? void 0 : r.description), 1)];
        })]),
        _: 3
      }, 16)) : Z("v-if", !0);
    };
  }
}), Yw = Gw, Xw = /* @__PURE__ */ me({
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
    const n = e, o = t, { forwardRef: l } = Re(), i = /* @__PURE__ */ gn(n, "open", o, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), a = ei(), r = $(() => n.toast ? n.toast.open : i.value), s = $(() => {
      var h;
      return ((h = n.toast) == null ? void 0 : h.type) ?? n.type;
    }), c = $(() => {
      var h, p;
      return ((h = n.toast) == null ? void 0 : h.status) === "loading" ? Number.POSITIVE_INFINITY : ((p = n.toast) == null ? void 0 : p.duration) ?? n.duration;
    });
    function u() {
      n.toast ? (a.toastStore.close(n.toast.id), o("update:open", !1)) : i.value = !1;
    }
    const d = q(!1);
    return ve([() => n.toast, d], ([h, p]) => {
      h && !h.open && !p && a.toastStore.remove(h.id);
    }, { immediate: !0 }), (h, p) => (C(), H(m(To), { present: e.forceMount || r.value }, {
      default: T(() => [N(Kw, ke({
        ref: m(l),
        open: r.value,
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
          open: r.value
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
}), Jw = Xw, Zw = /* @__PURE__ */ me({
  __name: "FocusProxy",
  emits: ["focusFromOutsideViewport"],
  setup(e, { emit: t }) {
    const n = t, o = ei();
    return (l, i) => (C(), H(m(Us), {
      tabindex: "0",
      style: { position: "fixed" },
      onFocus: i[0] || (i[0] = (a) => {
        var c;
        const r = a.relatedTarget;
        !((c = m(o).viewport.value) != null && c.contains(r)) && n("focusFromOutsideViewport");
      })
    }, {
      default: T(() => [ae(l.$slots, "default")]),
      _: 3
    }));
  }
}), bc = Zw, Qw = /* @__PURE__ */ me({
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
    const t = e, n = Ln(), { hotkey: o, label: l } = tn(t), { forwardRef: i, currentElement: a } = Re(), { CollectionSlot: r, getItems: s } = pl(), c = ei(), u = $(() => c.toastCount.value > 0), d = q(), h = q(), p = q(!1);
    let v = !1;
    const y = /Key/g, w = /Digit/g, _ = $(() => o.value.join("+").replace(y, "").replace(w, "")), b = q();
    let f = null;
    const g = st();
    let k;
    function O(G) {
      f = G, i(G);
    }
    const R = [
      "altKey",
      "ctrlKey",
      "metaKey",
      "shiftKey"
    ];
    function V(G, j) {
      return R.includes(j) ? G[j] : G.code === j || G.key === j;
    }
    bo("keydown", (G) => {
      var B;
      o.value.length !== 0 && o.value.every((M) => V(G, M)) && ((B = g.value) == null || B.focus());
    }), Be(() => {
      c.onViewportChange(a.value), g.value = a.value, k = new MutationObserver(() => {
        const G = qs(f);
        G instanceof HTMLElement ? g.value = G : g.value && (c.focused.value = !1, x.value = !0, I() || P(g.value));
      }), k.observe(Zt(b), { childList: !0 });
    }), bt(() => k == null ? void 0 : k.disconnect());
    const x = q(!1);
    ve(g, (G) => {
      const j = c.viewport.value;
      if (!(!G || G === j)) {
        if (!j) {
          c.onViewportChange(G);
          return;
        }
        I() || P(j), c.focused.value = G.contains(et()), x.value = !0, c.onViewportChange(G);
      }
    }, { flush: "post" }), ve([x, c.closingCount], ([G, j]) => {
      G && j === 0 && (c.hovering.value = !1, x.value = !1);
    }), ve(u, (G) => {
      G || (c.hovering.value = !1, c.focused.value = !1, x.value = !1);
    });
    function S(G) {
      c.isClosePausedRef.value || (G == null || G.dispatchEvent(new CustomEvent(Zr)), c.isClosePausedRef.value = !0);
    }
    function P(G) {
      c.isClosePausedRef.value && (G == null || G.dispatchEvent(new CustomEvent(Qr)), c.isClosePausedRef.value = !1);
    }
    function I() {
      return !c.disableWindowBlurPause.value && !document.hasFocus();
    }
    bo("focus", () => {
      p.value = !1;
      const G = g.value;
      u.value && G && (c.focused.value = G.contains(et())), U() || P(G);
    });
    function U() {
      const { focused: G, hovering: j, disableHoverPause: B, disableWindowBlurPause: M } = c;
      return G.value || v || !B.value && j.value && !x.value || !M.value && p.value;
    }
    ve([c.disableHoverPause, c.disableWindowBlurPause], () => {
      u.value && (U() ? S(g.value) : P(g.value));
    }), jt((G) => {
      const j = g.value;
      if (u.value && j) {
        const B = () => S(j), M = () => {
          c.disableHoverPause.value || S(j);
        }, te = () => {
          p.value = !0, c.disableWindowBlurPause.value || S(j);
        }, J = () => P(j), re = () => {
          c.disableHoverPause.value && (v = !0, S(j));
        }, ne = () => {
          v && (v = !1, U() || J());
        }, le = (ge) => {
          const $e = !j.contains(ge.relatedTarget), ot = c.disableWindowBlurPause.value && j.contains(et());
          $e && !ot && (c.focused.value = !1, U() || J());
        }, Te = () => {
          x.value = !0;
          const ge = j.contains(et()), $e = !c.disableWindowBlurPause.value && p.value;
          !ge && !v && !$e && J();
        }, Ie = () => {
          x.value = !1, c.hovering.value = !0;
        }, Ve = () => {
          c.focused.value = !0;
        }, Se = (ge) => {
          var je, Ke, E;
          const $e = ge.altKey || ge.ctrlKey || ge.metaKey;
          if (ge.key === "Tab" && !$e) {
            const A = et(), K = ge.shiftKey;
            if (ge.target === j && K) {
              (je = d.value) == null || je.focus();
              return;
            }
            const Q = Y({ tabbingDirection: K ? "backwards" : "forwards" });
            Pi(Xf(Q, A)) ? ge.preventDefault() : K ? (Ke = d.value) == null || Ke.focus() : (E = h.value) == null || E.focus();
          }
        };
        j.addEventListener("focusin", B), j.addEventListener("focusin", Ve), j.addEventListener("focusout", le), j.addEventListener("pointermove", M), j.addEventListener("pointermove", Ie), j.addEventListener("pointerleave", Te), j.addEventListener("keydown", Se), j.addEventListener("pointerdown", re), window.addEventListener("pointerup", ne), window.addEventListener("pointercancel", ne), window.addEventListener("blur", te), G(() => {
          j.removeEventListener("focusin", B), j.removeEventListener("focusin", Ve), j.removeEventListener("focusout", le), j.removeEventListener("pointermove", M), j.removeEventListener("pointermove", Ie), j.removeEventListener("pointerleave", Te), j.removeEventListener("keydown", Se), j.removeEventListener("pointerdown", re), window.removeEventListener("pointerup", ne), window.removeEventListener("pointercancel", ne), window.removeEventListener("blur", te), v = !1, I() || P(j);
        });
      }
    });
    function Y({ tabbingDirection: G }) {
      const B = s().map((M) => M.ref).map((M) => {
        const te = [M, ...ta(M)];
        return G === "forwards" ? te : te.reverse();
      });
      return (G === "forwards" ? B.reverse() : B).flat();
    }
    return (G, j) => (C(), H(m(Zy), {
      ref_key: "branchRef",
      ref: b,
      role: "region",
      "aria-label": m(l) === void 0 ? m(n)("toastViewportLabel", { hotkey: _.value }) : typeof m(l) == "string" ? m(l).replace("{hotkey}", _.value) : m(l)(_.value),
      tabindex: "-1",
      style: Xt({ pointerEvents: u.value ? void 0 : "none" })
    }, {
      default: T(() => [
        u.value ? (C(), H(bc, {
          key: 0,
          ref: (B) => {
            B && (d.value = m(Zt)(B));
          },
          onFocusFromOutsideViewport: j[0] || (j[0] = () => {
            const B = Y({ tabbingDirection: "forwards" });
            m(Pi)(B);
          })
        }, null, 512)) : Z("v-if", !0),
        N(m(r), null, {
          default: T(() => [N(m(Pe), ke({
            ref: O,
            tabindex: "-1",
            as: e.as,
            "as-child": e.asChild,
            "data-expanded": m(c).expanded.value ? "" : void 0,
            style: { "--reka-toast-frontmost-height": m(c).frontmostHeight.value ? `${m(c).frontmostHeight.value}px` : void 0 }
          }, G.$attrs), {
            default: T(() => [ae(G.$slots, "default")]),
            _: 3
          }, 16, [
            "as",
            "as-child",
            "data-expanded",
            "style"
          ])]),
          _: 3
        }),
        u.value ? (C(), H(bc, {
          key: 1,
          ref: (B) => {
            B && (h.value = m(Zt)(B));
          },
          onFocusFromOutsideViewport: j[1] || (j[1] = () => {
            const B = Y({ tabbingDirection: "backwards" });
            m(Pi)(B);
          })
        }, null, 512)) : Z("v-if", !0)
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
    return (t, n) => (C(), F(pe, null, [
      N(m(Jw), {
        duration: e.duration || 1 / 0,
        class: "lab-toast",
        "data-tone": e.tone,
        "onUpdate:open": n[0] || (n[0] = (o) => !o && t.$emit("dismiss"))
      }, {
        default: T(() => [
          N(m(Yw), null, {
            default: T(() => [
              _e(z(e.message), 1)
            ]),
            _: 1
          }),
          N(m(Ww), { "aria-label": "بستن" }, {
            default: T(() => [...n[1] || (n[1] = [
              _e("×", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["duration", "data-tone"]),
      N(m(e1), { class: "lab-toasts" })
    ], 64));
  }
}, pr = { fa: { requestError: "درخواست انجام نشد. دوباره تلاش کنید.", logout: "خروج انجام نشد. دوباره تلاش کنید.", login: "ایمیل یا رمز عبور درست نیست.", signup: "ایجاد حساب کاربری ممکن نشد. اطلاعات فرم را بررسی کنید.", rate: "کمی صبر کنید و دوباره تلاش کنید.", connection: "ارتباط با سرور برقرار نشد. دوباره تلاش کنید." } }, wc = document.documentElement.lang, ua = pr[wc] ?? pr[wc.split("-")[0]] ?? pr.fa, Pp = Symbol.for("carvanak.panel-feedback");
function Ba() {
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
    throw new Wn(await Ip(e) || ua.requestError);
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
    }), (o, l) => (C(), H(m(Mw), { label: "پیام" }, {
      default: T(() => [
        ae(o.$slots, "default"),
        (C(), H(wa, { to: "body" }, [
          L("div", n1, [
            t.value.length ? (C(), H(t1, {
              key: t.value[0].id,
              message: t.value[0].message,
              tone: "danger",
              duration: 5500,
              onDismiss: l[0] || (l[0] = (i) => t.value.shift())
            }, null, 8, ["message"])) : Z("", !0)
          ])
        ]))
      ]),
      _: 3
    }));
  }
}, vr = { fa: { selectAll: "انتخاب همهٔ مجوزها", title: "فهرست نقش‌ها", add: "افزودن نقش", edit: "ویرایش نقش", delete: "حذف نقش", view: "جزئیات نقش", name: "نام نقش", search: "جست‌وجوی مجوز", members: "کاربران", permissions: "مجوزها", empty: "مجوزی پیدا نشد.", invalid: "نام معتبر و حداقل یک مجوز انتخاب کنید.", failed: "عملیات انجام نشد. دوباره تلاش کنید." } }, Cc = document.documentElement.lang, Pt = vr[Cc] ?? vr[Cc.split("-")[0]] ?? vr.fa, l1 = {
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
}), i1 = ["width", "height"], a1 = ["innerHTML"], r1 = ["href"], De = {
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
      }, null, 8, a1)) : (C(), F("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, r1))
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
    const n = e, o = q(), l = q(document.documentElement.dir || "rtl"), i = q(!1), a = q(!1);
    Be(() => {
      var _, b, f, g;
      l.value = getComputedStyle(o.value.$el.closest(".lab-combo").parentElement).direction, i.value = !!((b = (_ = o.value) == null ? void 0 : _.$el) != null && b.closest(".page-size")), a.value = !!((g = (f = o.value) == null ? void 0 : f.$el) != null && g.closest("dialog"));
    });
    const r = Ut(e, "modelValue"), s = t, c = q(""), u = $(
      () => n.options.map(
        (_) => typeof _ == "string" ? { label: _, value: _ } : _
      )
    ), d = $(
      () => n.multiple ? r.value ?? [] : [r.value]
    ), h = $(() => {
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
      n.navigation ? s("navigate", _) : r.value = _, c.value = "";
    }
    function y(_) {
      c.value = _, s("search", _);
    }
    function w() {
      n.multiple && !c.value && v(d.value.slice(0, -1));
    }
    return (_, b) => (C(), F(pe, null, [
      e.showLabel ? (C(), F("span", s1, z(e.label), 1)) : Z("", !0),
      N(m(f_), {
        class: "lab-combo",
        dir: l.value,
        multiple: e.multiple,
        "model-value": r.value,
        disabled: e.disabled,
        "open-on-click": "",
        "ignore-filter": "",
        "onUpdate:modelValue": v,
        "onUpdate:open": b[2] || (b[2] = (f) => !f && y(""))
      }, {
        default: T(() => [
          N(m(v_), {
            ref_key: "anchor",
            ref: o,
            class: "lab-anchor"
          }, {
            default: T(() => [
              e.multiple ? (C(!0), F(pe, { key: 0 }, qe(d.value, (f) => (C(), F("button", {
                key: f,
                class: "lab-token",
                type: "button",
                disabled: e.disabled,
                onClick: We((g) => v(d.value.filter((k) => k !== f)), ["stop"])
              }, z(p(f)) + " × ", 9, u1))), 128)) : Z("", !0),
              N(m(k_), {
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
              }, " × ", 8, c1)) : Z("", !0),
              N(m(F_), { "aria-label": "گزینه‌ها" }, {
                default: T(() => [
                  N(De, {
                    name: "chevron-down",
                    size: 16
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 512),
          N(m(R_), { disabled: a.value }, {
            default: T(() => [
              N(m(b_), {
                class: it(["lab-popup lab-options", { "lab-page-options": i.value }]),
                dir: l.value,
                position: "popper",
                "side-offset": 5,
                "collision-padding": 10
              }, {
                default: T(() => [
                  N(m(q_), null, {
                    default: T(() => [
                      e.loading ? (C(), F("p", d1, "در حال بارگذاری…")) : h.value.length ? (C(!0), F(pe, { key: 2 }, qe(h.value, ([f, g]) => (C(), H(m(C_), { key: f }, {
                        default: T(() => [
                          f ? (C(), H(m(P_), { key: 0 }, {
                            default: T(() => [
                              _e(z(f), 1)
                            ]),
                            _: 2
                          }, 1024)) : Z("", !0),
                          (C(!0), F(pe, null, qe(g, (k) => (C(), H(m(E_), {
                            key: k.value,
                            value: k.value,
                            disabled: k.disabled || !!(e.multiple && e.max && d.value.length >= e.max && !d.value.includes(k.value))
                          }, {
                            default: T(() => [
                              e.multiple ? (C(), F("span", p1, [
                                N(m(Ep), {
                                  as: "span",
                                  tabindex: "-1",
                                  "model-value": d.value.includes(k.value)
                                }, {
                                  default: T(() => [
                                    N(m(Op), null, {
                                      default: T(() => [
                                        N(De, {
                                          name: "check",
                                          size: 14
                                        })
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["model-value"])
                              ])) : Z("", !0),
                              _e(" " + z(k.label), 1),
                              !i.value && !e.multiple ? (C(), H(m(A_), { key: 1 }, {
                                default: T(() => [
                                  N(De, {
                                    name: "check",
                                    size: 14
                                  })
                                ]),
                                _: 1
                              })) : Z("", !0)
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
    const t = q(), n = st([]), o = q(), l = q(""), i = q(!1), a = q(!1);
    let r = "";
    function s() {
      var v, y, w;
      const u = (v = t.value) == null ? void 0 : v.querySelector("select");
      if (!u) return;
      const d = Array.from(u.options, (_, b) => ({ label: _.label, value: b, disabled: _.disabled })), h = JSON.stringify(d);
      h !== r && (n.value = d, r = h), o.value = u.selectedIndex < 0 ? null : u.selectedIndex, i.value = u.disabled, a.value = u.required && !u.value;
      const p = u.closest("label");
      l.value = u.getAttribute("aria-label") || ((w = (y = p == null ? void 0 : p.firstChild) == null ? void 0 : y.textContent) == null ? void 0 : w.trim()) || u.name || "انتخاب";
    }
    function c(u) {
      const d = t.value.querySelector("select");
      d.selectedIndex = u, d.dispatchEvent(new Event("change", { bubbles: !0 })), ze(s);
    }
    return Be(s), mn(s), (u, d) => (C(), F("span", {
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
      N(eu, {
        label: l.value,
        options: n.value,
        disabled: i.value,
        required: a.value,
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
    return ve(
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
      }, null, 40, h1)) : (C(), H(De, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function m1(e, t, { search: n = "", filters: o = {}, sort: l = [], locale: i = "fa" }) {
  const a = uo(n), r = t.filter((d) => d.searchable !== !1), s = [];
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
  const c = a || s.length ? e.filter(
    (d) => s.every((h) => h(d)) && (!a || r.some((h) => uo(d[h.key]).includes(a)))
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
  const n = e.map((i) => i.key), o = (i) => Array.isArray(i) ? [...new Set(i.filter((a) => n.includes(a)))] : [], l = o(t == null ? void 0 : t.hidden);
  return {
    order: [.../* @__PURE__ */ new Set([...o(t == null ? void 0 : t.order), ...n])],
    hidden: l.length === n.length ? [] : l,
    pin: n.includes(t == null ? void 0 : t.pin) ? t.pin : null,
    widths: Object.fromEntries(
      e.map((i) => {
        var a;
        return [
          i.key,
          Math.min(
            600,
            Math.max(100, Number((a = t == null ? void 0 : t.widths) == null ? void 0 : a[i.key]) || i.width || 150)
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
const hr = Object.freeze({
  edges: !0,
  locale: "fa",
  siblings: 1
}), _1 = {
  __name: "Pagination",
  props: /* @__PURE__ */ Tt({
    total: Number,
    edges: { type: Boolean, default: hr.edges },
    siblings: { type: Number, default: hr.siblings },
    label: { default: "صفحه‌بندی" },
    locale: { default: hr.locale }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Ut(e, "modelValue");
    return (n, o) => (C(), H(m(Z_), {
      page: t.value,
      "onUpdate:page": o[0] || (o[0] = (l) => t.value = l),
      total: e.total,
      "items-per-page": 1,
      "aria-label": e.label,
      "show-edges": !1,
      "sibling-count": e.siblings
    }, {
      default: T(() => [
        N(m(aw), { class: "ck-pages lab-pages" }, {
          default: T(({ items: l }) => [
            e.edges ? (C(), H(m(ew), {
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
            })) : Z("", !0),
            N(m(fw), { "aria-label": "قبلی" }, {
              default: T(() => [
                N(De, { name: "chevron-left" })
              ]),
              _: 1
            }),
            (C(!0), F(pe, null, qe(l, (i, a) => (C(), F(pe, { key: a }, [
              i.type === "page" ? (C(), H(m(sw), {
                key: 0,
                value: i.value,
                "aria-label": "صفحهٔ " + i.value.toLocaleString(e.locale)
              }, {
                default: T(() => [
                  _e(z(i.value.toLocaleString(e.locale)), 1)
                ]),
                _: 2
              }, 1032, ["value", "aria-label"])) : (C(), H(m(Y_), {
                key: 1,
                index: a
              }, {
                default: T(() => [...o[2] || (o[2] = [
                  _e("…", -1)
                ])]),
                _: 1
              }, 8, ["index"]))
            ], 64))), 128)),
            N(m(cw), { "aria-label": "بعدی" }, {
              default: T(() => [
                N(De, { name: "chevron-left" })
              ]),
              _: 1
            }),
            e.edges ? (C(), H(m(nw), {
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
            })) : Z("", !0)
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
      L("strong", null, z(e.title), 1),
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
    ve(n, (c) => {
      clearTimeout(i), o.value = c;
    });
    function a() {
      clearTimeout(i), n.value = o.value;
    }
    function r() {
      o.value = "", a();
    }
    function s() {
      clearTimeout(i), i = setTimeout(a, t.delay);
    }
    return _t(() => clearTimeout(i)), (c, u) => (C(), F("div", {
      class: "ck-search ck-search-field",
      onClick: u[2] || (u[2] = (d) => l.value.focus())
    }, [
      ae(c.$slots, "default", {}, () => [
        e.icon ? (C(), H(De, {
          key: 0,
          name: "search",
          size: 17
        })) : Z("", !0)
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
          ut(We(a, ["prevent"]), ["enter"]),
          ut(We(r, ["prevent"]), ["esc"])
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
          r(), l.value.focus();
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
      ])], 8, O1)) : Z("", !0)
    ]));
  }
}, Fp = /* @__PURE__ */ ti(A1, [["__scopeId", "data-v-e9a12138"]]), mr = Object.freeze({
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
    tone: { default: mr.tone },
    variant: { default: mr.variant },
    size: { default: mr.size },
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
}, al = {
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
    return (i, a) => (C(), H(m(Vy), {
      open: t.value,
      "onUpdate:open": a[0] || (a[0] = (r) => t.value = r)
    }, {
      default: T(() => [
        N(m(yb), null, {
          default: T(() => [
            N(m(hb), { class: "lab-mask" }),
            N(m(db), {
              class: it(["lab-dialog", { "lab-drawer": e.drawer }]),
              "aria-describedby": void 0,
              onOpenAutoFocus: o,
              onCloseAutoFocus: l
            }, {
              default: T(() => [
                e.header && (e.title || e.close) ? (C(), F("div", I1, [
                  e.title ? (C(), H(m(ic), { key: 0 }, {
                    default: T(() => [
                      _e(z(e.title), 1)
                    ]),
                    _: 1
                  })) : Z("", !0),
                  e.close ? (C(), H(m(Ny), {
                    key: 1,
                    "aria-label": "بستن"
                  }, {
                    default: T(() => [...a[1] || (a[1] = [
                      _e("×", -1)
                    ])]),
                    _: 1
                  })) : Z("", !0)
                ])) : Z("", !0),
                !e.header || !e.title ? (C(), H(m(ic), {
                  key: 1,
                  class: "dialog-hidden"
                }, {
                  default: T(() => [
                    _e(z(e.label), 1)
                  ]),
                  _: 1
                })) : Z("", !0),
                L("div", R1, [
                  ae(i.$slots, "default")
                ]),
                e.footer && i.$slots.footer ? (C(), F("div", $1, [
                  ae(i.$slots, "footer")
                ])) : Z("", !0)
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
      e.kind === "switch" ? (C(), H(m(kw), ke({
        key: 0,
        modelValue: t.value,
        "onUpdate:modelValue": o[0] || (o[0] = (l) => t.value = l)
      }, n.$attrs), {
        default: T(() => [
          N(m(Ew))
        ]),
        _: 1
      }, 16, ["modelValue"])) : (C(), H(m(Ep), ke({ key: 1 }, n.$attrs, {
        "model-value": e.mixed ? "indeterminate" : t.value,
        "onUpdate:modelValue": o[1] || (o[1] = (l) => t.value = l)
      }), {
        default: T(() => [
          N(m(Op), null, {
            default: T(() => [
              e.mixed ? (C(), F("span", M1, "−")) : (C(), H(De, {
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
function ja(e) {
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
function gr() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / Qn;
}
function L1(e) {
  const { year: t, month: n, date: o } = ja(e);
  return Lo(
    [t, String(n).padStart(2, "0"), String(o).padStart(2, "0")].join(
      "/"
    )
  );
}
function Ua(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / Qn;
  return n - ja(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const kc = Ua(1200), Sc = Ua(1600) - 1, yr = (e) => (e % 7 + 12) % 7;
function Mp(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function N1(e) {
  const t = Mp(e);
  if (!t) return null;
  const [n, o, l] = t;
  if (n < 1200 || n > 1599 || o < 1 || o > 12 || l < 1 || l > 31) return null;
  const i = Ua(n, o) + l - 1;
  return ja(i).month === o ? i : null;
}
const B1 = { months: V1, parts: ja, start: Ua, display: L1, parse: N1 }, Dp = {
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
    const t = e, n = $(
      () => t.calendar === "gregory" ? Dp : B1
    ), o = (M) => n.value.parts(M), l = (M, te) => n.value.start(M, te), i = (M) => n.value.display(M), a = (M) => n.value.parse(M), r = $(() => n.value.months), s = Ut(e, "modelValue"), c = Gl(), u = q(), d = q(), h = q(""), p = q(""), v = q(gr()), y = q(gr()), w = $(
      () => t.min ? Math.max(kc, wi(t.min)) : kc
    ), _ = $(
      () => t.max ? Math.min(Sc, wi(t.max)) : Sc
    ), b = $(() => s.value ? wi(s.value) : null), f = $(() => o(v.value)), g = $(() => l(f.value.year, f.value.month)), k = $(
      () => f.value.month === 12 ? l(f.value.year + 1) : l(f.value.year, f.value.month + 1)
    ), O = $(
      () => Array.from(
        { length: Math.max(0, o(_.value).year - o(w.value).year + 1) },
        (M, te) => o(w.value).year + te
      )
    );
    function R(M) {
      return M >= w.value && M <= _.value;
    }
    function V(M = "") {
      var te;
      p.value = M, (te = d.value) == null || te.setCustomValidity(M);
    }
    function x(M) {
      V(
        M == null ? h.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : R(M) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    ve(
      [s, d, n],
      ([M]) => {
        const te = M ? wi(M) : null;
        h.value = te === null ? "" : Number.isFinite(te) ? i(te) : M, M ? x(te) : V();
      },
      { immediate: !0 }
    ), ve([w, _], () => x(a(h.value)));
    function S() {
      const M = a(h.value);
      x(M), p.value || (s.value = M === null ? "" : ts(M), M !== null && (h.value = i(M)));
    }
    function P(M) {
      R(M) && (s.value = ts(M), h.value = i(M), V(), u.value.close());
    }
    function I() {
      h.value = "", s.value = "", V(), u.value.close(), d.value.focus();
    }
    function U(M, te = !0) {
      v.value = Math.max(w.value, Math.min(_.value, M)), te && ze(() => {
        var J;
        return (J = u.value.querySelector('[tabindex="0"]')) == null ? void 0 : J.focus();
      });
    }
    function Y() {
      y.value = gr(), u.value.showModal(), U(Number.isFinite(b.value) ? b.value : y.value);
    }
    function G(M, te, J = !1) {
      const re = te === 12 ? l(M + 1) : l(M, te + 1);
      U(Math.min(l(M, te) + f.value.date - 1, re - 1), J);
    }
    function j(M, te = !1) {
      const { year: J, month: re } = o(M > 0 ? k.value : g.value - 1);
      G(J, re, te);
    }
    function B(M) {
      const te = v.value, J = getComputedStyle(u.value).direction === "rtl", re = {
        ArrowLeft: J ? 1 : -1,
        ArrowRight: J ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -yr(te),
        End: 6 - yr(te)
      }[M.key];
      if (re !== void 0) U(te + re);
      else if (["PageUp", "PageDown"].includes(M.key)) {
        const ne = M.key === "PageUp" ? -1 : 1;
        M.shiftKey ? G(f.value.year + ne, f.value.month, !0) : j(ne, !0);
      } else return;
      M.preventDefault();
    }
    return (M, te) => (C(), F("div", j1, [
      L("label", { for: m(c) }, z(e.label), 9, U1),
      L("div", H1, [
        Ot(L("input", {
          ref_key: "input",
          ref: d,
          id: m(c),
          "onUpdate:modelValue": te[0] || (te[0] = (J) => h.value = J),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!p.value,
          "aria-describedby": m(c) + "hint",
          onInput: te[1] || (te[1] = (J) => V()),
          onInvalid: te[2] || (te[2] = (J) => x(a(h.value))),
          onBlur: S,
          onKeydown: [
            ut(We(S, ["prevent"]), ["enter"]),
            ut(We(Y, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, K1), [
          [yo, h.value]
        ]),
        L("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || w.value > _.value,
          onClick: Y
        }, [...te[10] || (te[10] = [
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
      }, z(p.value || "سال / ماه / روز"), 11, W1),
      L("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: u,
        "aria-label": "انتخاب " + e.label,
        onClick: te[9] || (te[9] = We((J) => u.value.close(), ["self"]))
      }, [
        L("div", null, [
          L("div", Y1, [
            L("strong", null, z(e.label), 1),
            L("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: te[3] || (te[3] = (J) => u.value.close())
            }, " × ")
          ]),
          L("div", X1, [
            L("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: g.value <= w.value,
              onClick: te[4] || (te[4] = (J) => j(-1))
            }, " ‹ ", 8, J1),
            N(Yo, null, {
              default: T(() => [
                L("select", {
                  "aria-label": "ماه",
                  value: f.value.month,
                  onChange: te[5] || (te[5] = (J) => G(f.value.year, +J.target.value))
                }, [
                  (C(!0), F(pe, null, qe(r.value, (J, re) => (C(), F("option", {
                    key: J,
                    value: re + 1,
                    disabled: re + 1 < (f.value.year === o(w.value).year ? o(w.value).month : 1) || re + 1 > (f.value.year === o(_.value).year ? o(_.value).month : 12)
                  }, z(J), 9, Q1))), 128))
                ], 40, Z1)
              ]),
              _: 1
            }),
            N(Yo, null, {
              default: T(() => [
                L("select", {
                  "aria-label": "سال",
                  value: f.value.year,
                  onChange: te[6] || (te[6] = (J) => G(+J.target.value, f.value.month))
                }, [
                  (C(!0), F(pe, null, qe(O.value, (J) => (C(), F("option", {
                    key: J,
                    value: J
                  }, z(m(Lo)(J)), 9, tC))), 128))
                ], 40, eC)
              ]),
              _: 1
            }),
            L("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: k.value > _.value,
              onClick: te[7] || (te[7] = (J) => j(1))
            }, " › ", 8, nC)
          ]),
          L("div", {
            class: "ck-grid",
            onKeydown: B
          }, [
            (C(), F(pe, null, qe(["ش", "ی", "د", "س", "چ", "پ", "ج"], (J) => L("small", { key: J }, z(J), 1)), 64)),
            (C(!0), F(pe, null, qe(m(yr)(g.value), (J) => (C(), F("span", {
              key: "pad" + J
            }))), 128)),
            (C(!0), F(pe, null, qe(k.value - g.value, (J) => (C(), F("button", {
              type: "button",
              key: J,
              "aria-label": m(Lo)(J) + " " + r.value[f.value.month - 1] + " " + m(Lo)(f.value.year),
              tabindex: g.value + J - 1 === v.value ? 0 : -1,
              disabled: !R(g.value + J - 1),
              "aria-current": g.value + J - 1 === y.value ? "date" : void 0,
              "aria-pressed": g.value + J - 1 === b.value,
              onClick: (re) => P(g.value + J - 1)
            }, z(m(Lo)(J)), 9, oC))), 128))
          ], 32),
          L("div", lC, [
            L("button", {
              type: "button",
              disabled: !R(y.value),
              onClick: te[8] || (te[8] = (J) => P(y.value))
            }, " امروز", 8, iC),
            e.required ? Z("", !0) : (C(), F("button", {
              key: 0,
              type: "button",
              onClick: I
            }, " پاک کردن "))
          ])
        ])
      ], 8, G1)
    ]));
  }
}, aC = { class: "ck-field" }, rC = ["aria-required", "id", "aria-describedby", "aria-invalid"], sC = ["value"], uC = ["aria-required", "id", "aria-describedby", "aria-invalid"], cC = ["aria-required", "id", "aria-describedby", "aria-invalid"], dC = ["id", "role"], fC = { key: 1 }, Gt = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    return (o, l) => (C(), F("div", aC, [
      N(m(B_), { for: m(n) }, {
        default: T(() => [
          _e(z(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (C(), H(Yo, { key: 0 }, {
        default: T(() => [
          Ot(L("select", ke(o.$attrs, {
            "aria-required": !!o.$attrs.required || o.$attrs.required === "",
            id: m(n),
            "onUpdate:modelValue": l[0] || (l[0] = (i) => t.value = i),
            "aria-describedby": m(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (C(!0), F(pe, null, qe(e.options, (i) => (C(), F("option", {
              key: i,
              value: i
            }, z(i), 9, sC))), 128))
          ], 16, rC), [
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
        !e.error && e.help ? ae(o.$slots, "hintIcon", { key: 0 }) : Z("", !0),
        _e(z(e.error || e.help), 1),
        e.counter && !e.error && o.$attrs.maxlength ? (C(), F("span", fC, z(String(t.value ?? "").length) + " از " + z(o.$attrs.maxlength) + " نویسه", 1)) : Z("", !0)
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
    ve(o, (r) => {
      r && (i.value = Object.fromEntries(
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
      const r = {};
      for (const [s, c] of Object.entries(i.value))
        c != null && (typeof c == "object" ? Object.values(c).some((u) => u != null && u !== "") : String(c).trim()) && (r[s] = c);
      l("apply", r), o.value = !1;
    }
    return (r, s) => (C(), H(al, {
      modelValue: o.value,
      "onUpdate:modelValue": s[1] || (s[1] = (c) => o.value = c),
      drawer: "",
      title: "فیلتر ستون‌ها"
    }, {
      default: T(() => [
        o.value ? (C(), F("form", {
          key: 0,
          class: "lab-filter",
          onSubmit: We(a, ["prevent"])
        }, [
          (C(!0), F(pe, null, qe(e.columns, (c) => (C(), F(pe, {
            key: c.key
          }, [
            c.options ? (C(), F("div", pC, [
              N(eu, {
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
              L("legend", null, z(c.label), 1),
              c.type === "date" ? (C(), F(pe, { key: 0 }, [
                N(Ec, {
                  label: "از تاریخ",
                  modelValue: i.value[c.key].min,
                  "onUpdate:modelValue": (u) => i.value[c.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                N(Ec, {
                  label: "تا تاریخ",
                  min: i.value[c.key].min,
                  modelValue: i.value[c.key].max,
                  "onUpdate:modelValue": (u) => i.value[c.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (C(), F(pe, { key: 1 }, [
                N(Gt, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: i.value[c.key].min,
                  "onUpdate:modelValue": (u) => i.value[c.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                N(Gt, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: i.value[c.key].min,
                  modelValue: i.value[c.key].max,
                  "onUpdate:modelValue": (u) => i.value[c.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (C(), H(Gt, {
              key: 2,
              label: c.label,
              modelValue: i.value[c.key],
              "onUpdate:modelValue": (u) => i.value[c.key] = u
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          L("div", hC, [
            N(Ze, {
              type: "submit",
              variant: "soft",
              tone: "primary"
            }, {
              default: T(() => [...s[2] || (s[2] = [
                _e("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            N(Ze, {
              variant: "soft",
              tone: "neutral",
              onClick: s[0] || (s[0] = (c) => {
                l("apply", {}), o.value = !1;
              })
            }, {
              default: T(() => [...s[3] || (s[3] = [
                _e("پاک کردن همه", -1)
              ])]),
              _: 1
            })
          ])
        ], 32)) : Z("", !0)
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
}, ox = ["aria-sort"], lx = ["onClick", "title"], ix = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], ax = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, rx = { key: 0 }, sx = ["onClick"], ux = { key: 0 }, cx = ["type", "name", "aria-label", "checked", "onChange"], dx = { key: 1 }, fx = ["aria-label", "aria-expanded", "onClick"], px = {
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
    function i(oe, ee) {
      var D;
      !oe.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((D = window.getSelection()) != null && D.toString()) && l("open", ee);
    }
    const a = Ut(e, "selected"), r = $(() => ({
      ...l1,
      ...o.features
    })), s = q(!1), c = Gl(), u = q(1), d = q(o.sizes[0]), h = q(""), p = q({}), v = q([]), y = q(/* @__PURE__ */ new Set()), w = q(!1), _ = q(!1), b = st({ rows: [], total: 0 }), f = q(!1), g = q(!1), k = q(0), O = $(() => o.loading || f.value), R = $(
      () => o.error || (g.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), V = (oe) => oe.toLocaleString(o.locale), x = (oe) => oe[o.rowKey], S = $(
      () => o.columns.filter((oe) => oe.filterable !== !1)
    ), P = $((oe) => {
      const ee = {
        locale: o.locale,
        search: r.value.search ? h.value : "",
        sort: r.value.sort ? v.value : [],
        filters: r.value.filters ? { ...p.value } : {}
      };
      return oe && oe.search === ee.search && oe.locale === ee.locale && JSON.stringify(oe.sort) === JSON.stringify(ee.sort) && JSON.stringify(oe.filters) === JSON.stringify(ee.filters) ? oe : ee;
    }), I = $(() => [...o.sizes].sort((oe, ee) => oe - ee)), U = $(() => r.value.pagination ? d.value : 0);
    ve(
      [P, U],
      () => {
        u.value = 1, y.value.clear();
      },
      { flush: "sync" }
    ), ve(
      () => o.sizes,
      (oe) => {
        oe.includes(d.value) || (d.value = oe[0]);
      }
    ), ve(
      () => r.value.selection,
      () => a.value = []
    ), ve(
      () => r.value.multiSort,
      (oe) => {
        oe || (v.value = v.value.slice(0, 1));
      }
    );
    const Y = $(
      () => o.loadPage ? b.value.rows : m1(o.rows, o.columns, P.value)
    ), G = $(
      () => o.loadPage ? b.value.total : Y.value.length
    ), j = $(
      () => U.value ? Math.max(1, Math.ceil(G.value / U.value)) : 1
    );
    ve([u], () => y.value.clear()), ve(j, (oe) => {
      u.value > oe && (u.value = oe);
    });
    const B = $(
      () => o.loadPage ? Y.value : g1(Y.value, u.value, U.value)
    );
    ve(B, (oe) => l("visible", oe), { immediate: !0 }), ve(
      [() => o.loadPage, P, u, U, k],
      async ([oe, ee, D, Ae], Ct, gl) => {
        if (f.value = !1, g.value = !1, !oe) return;
        const lo = new AbortController();
        gl(() => lo.abort()), f.value = !0;
        try {
          const io = await oe(
            {
              ...ee,
              sort: JSON.parse(JSON.stringify(ee.sort)),
              filters: JSON.parse(JSON.stringify(ee.filters)),
              page: D,
              size: Ae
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
      k.value++, l("retry");
    }
    const te = $(() => new Set(a.value)), J = $(
      () => B.value.filter((oe) => te.value.has(x(oe))).length
    );
    function re(oe) {
      const ee = new Set(a.value);
      for (const D of B.value)
        oe ? ee.add(x(D)) : ee.delete(x(D));
      a.value = [...ee];
    }
    function ne(oe, ee) {
      const D = x(oe);
      a.value = r.value.selection === "single" ? [D] : ee ? [...a.value, D] : a.value.filter((Ae) => Ae !== D);
    }
    function le(oe) {
      y.value.has(oe) ? y.value.delete(oe) : y.value.add(oe);
    }
    const Te = $(
      () => o.storageKey && r.value.persist ? "ck:table:1:" + o.storageKey : null
    ), Ie = q(!0);
    function Ve() {
      try {
        return Te.value ? JSON.parse(localStorage.getItem(Te.value)) : null;
      } catch {
        return Ie.value = !1, null;
      }
    }
    const Se = Ve();
    o.sizes.includes(Se == null ? void 0 : Se.size) && (d.value = Se.size);
    const ge = q(bi(o.columns, Se));
    ve(Te, () => {
      Ie.value = !0;
      const oe = Ve();
      ge.value = bi(o.columns, oe), d.value = o.sizes.includes(oe == null ? void 0 : oe.size) ? oe.size : o.sizes[0];
    }), ve(
      () => o.columns,
      (oe) => ge.value = bi(oe, ge.value)
    );
    const $e = q(!1);
    ve(
      [ge, d, $e],
      ([oe, ee, D]) => {
        if (Te.value && !D)
          try {
            localStorage.setItem(Te.value, JSON.stringify({ ...oe, size: ee })), Ie.value = !0;
          } catch {
            Ie.value = !1;
          }
      },
      { deep: !0 }
    );
    const ot = $(
      () => ["density", "hide", "reorder", "pin"].some((oe) => r.value[oe])
    ), je = $(() => new Map(o.columns.map((oe) => [oe.key, oe]))), Ke = $(() => r.value.pin ? ge.value.pin : null), E = $(() => (r.value.reorder ? ge.value.order : [...je.value.keys()]).filter((ee) => !r.value.hide || !ge.value.hidden.includes(ee)).map((ee) => je.value.get(ee)).sort((ee, D) => +(D.key === Ke.value) - +(ee.key === Ke.value))), A = $(() => E.value.map((oe) => oe.key)), K = $(() => r.value.csv || r.value.sort && r.value.multiSort && !n.sortTools), se = $(
      () => +!!r.value.selection + +!!r.value.details + +!!r.value.actions
    ), X = $(() => {
      const oe = r.value.reorder ? ge.value.order : [...je.value.keys()];
      return Ke.value ? [Ke.value, ...oe.filter((ee) => ee !== Ke.value)] : oe;
    });
    function Q(oe, ee) {
      const D = [...X.value];
      !D[oe + ee] || D[oe] === Ke.value || D[oe + ee] === Ke.value || (D.splice(oe + ee, 0, ...D.splice(oe, 1)), ge.value.order = D);
    }
    function he(oe) {
      oe.some((ee) => je.value.has(ee)) && (ge.value.hidden = ge.value.order.filter((ee) => !oe.includes(ee)), ge.value.hidden.includes(Ke.value) && (ge.value.pin = null));
    }
    function de() {
      ge.value = bi(o.columns), d.value = o.sizes[0];
    }
    function ce(oe) {
      return r.value.resize ? ge.value.widths[oe.key] : oe.width || 150;
    }
    function ue(oe, ee) {
      ge.value.widths[oe.key] = Math.max(100, Math.min(600, ee));
    }
    function xe(oe) {
      return getComputedStyle(oe).direction === "rtl";
    }
    function ye(oe, ee) {
      const D = oe.currentTarget, Ae = xe(D) ? -1 : 1, Ct = ce(ee), gl = oe.clientX;
      D.setPointerCapture(oe.pointerId), $e.value = !0, D.onpointermove = (lo) => ue(ee, Ct + Ae * (lo.clientX - gl)), D.onlostpointercapture = () => {
        D.onpointermove = null, $e.value = !1;
      };
    }
    function we(oe) {
      return P.value.sort.find((ee) => ee.key === oe.key);
    }
    function W() {
      v.value = [];
    }
    function ie(oe, ee) {
      v.value = y1(
        v.value,
        oe.key,
        r.value.multiSort && (ee.shiftKey || s.value)
      );
    }
    function fe() {
      const oe = b1(
        o.loadPage ? B.value : Y.value,
        E.value.filter((D) => D.exportable !== !1)
      ), ee = document.createElement("a");
      ee.href = URL.createObjectURL(
        new Blob([oe], { type: "text/csv;charset=utf-8" })
      ), ee.download = o.title + ".csv", ee.click(), setTimeout(() => URL.revokeObjectURL(ee.href), 1e3);
    }
    const be = q(), Oe = q(1 / 0), Fe = q(""), Ne = q(!1), Ue = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, ht = $(() => E.value.reduce(
      (oe, ee) => oe + ce(ee),
      se.value * 48 + (r.value.actions ? o.actionWidth - 48 : 0)
    )), Ht = $(
      () => o.views.length === 1 && o.views[0] === "table" ? Oe.value < Math.min(ht.value, 768) && !r.value.details : Oe.value < 580 && o.views.includes("cards")
    ), Je = $(
      () => o.views.includes(Fe.value) ? Fe.value : Ht.value ? "cards" : o.views[0] || "table"
    );
    let ct;
    Be(() => {
      o.views.includes("table") && (ct = new ResizeObserver(
        ([oe]) => Oe.value = oe.contentRect.width
      ), ct.observe(be.value));
    }), _t(() => ct == null ? void 0 : ct.disconnect());
    const Kt = $(() => o.imageKey && r.value.images !== !1), wt = q("");
    return (oe, ee) => (C(), F("section", {
      ref_key: "host",
      ref: be,
      class: it(["dt", { "dt-more": Ne.value }]),
      "data-view": Je.value,
      "data-density": r.value.density ? ge.value.density : "normal"
    }, [
      L("div", yC, [
        L("h2", null, z(e.title), 1),
        e.views.length > 1 ? (C(), F("div", bC, [
          (C(!0), F(pe, null, qe(e.views, (D) => (C(), F("button", {
            type: "button",
            key: D,
            title: Ue[D][0],
            "aria-label": Ue[D][0],
            "aria-pressed": Je.value === D,
            onClick: (Ae) => Fe.value = D
          }, [
            N(De, {
              name: Ue[D][1],
              size: 17
            }, null, 8, ["name"]),
            L("span", null, z(Ue[D][0]), 1)
          ], 8, _C))), 128))
        ])) : Z("", !0),
        r.value.sort && r.value.multiSort && Je.value === "table" ? ae(oe.$slots, "sortTools", {
          key: 1,
          clear: W,
          orders: P.value.sort
        }) : Z("", !0),
        ae(oe.$slots, "toolbar")
      ]),
      r.value.search || r.value.filters || ot.value || r.value.csv || r.value.sort && (r.value.multiSort || Je.value !== "table") ? (C(), F("div", wC, [
        r.value.search ? (C(), H(Fp, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: h.value,
          "onUpdate:modelValue": ee[0] || (ee[0] = (D) => h.value = D),
          label: "جست‌وجو در " + e.title
        }, null, 8, ["clear-label", "delay", "modelValue", "label"])) : Z("", !0),
        Je.value !== "table" && r.value.sort ? (C(), H(Yo, {
          key: 1,
          class: "dt-sort"
        }, {
          default: T(() => [
            Ot(L("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": ee[1] || (ee[1] = (D) => wt.value = D),
              onChange: ee[2] || (ee[2] = (D) => {
                wt.value ? ie(je.value.get(wt.value), D) : v.value = [], wt.value = "";
              })
            }, [
              ee[18] || (ee[18] = L("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (C(!0), F(pe, null, qe(E.value.filter((D) => D.sortable !== !1), (D) => (C(), F("option", {
                key: D.key,
                value: D.key
              }, z(D.label) + " " + z(we(D) ? we(D).desc ? "↓" : "↑" : ""), 9, CC))), 128))
            ], 544), [
              [Go, wt.value]
            ])
          ]),
          _: 1
        })) : Z("", !0),
        r.value.filters ? (C(), H(Ze, {
          key: 2,
          class: "grid-filter",
          size: "sm",
          variant: e.toolVariant,
          "aria-expanded": _.value,
          onClick: ee[3] || (ee[3] = (D) => {
            _.value = !_.value, w.value = !1, Ne.value = !1;
          })
        }, {
          default: T(() => [
            N(De, {
              name: "funnel",
              size: 16
            }),
            ee[19] || (ee[19] = _e("فیلتر ", -1)),
            Object.keys(p.value).length ? (C(), F("span", xC, z(V(Object.keys(p.value).length)), 1)) : Z("", !0)
          ]),
          _: 1
        }, 8, ["variant", "aria-expanded"])) : Z("", !0),
        K.value ? (C(), F("button", {
          key: 3,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": Ne.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: ee[4] || (ee[4] = (D) => {
            Ne.value = !Ne.value, w.value = !1, _.value = !1;
          })
        }, [
          N(De, { name: "ellipsis" })
        ], 8, kC)) : Z("", !0),
        r.value.sort && r.value.multiSort && !oe.$slots.sortTools ? Ot((C(), H(Ze, {
          key: 4,
          class: "dt-extra",
          "aria-pressed": s.value,
          size: "sm",
          variant: s.value ? "soft" : "outline",
          onClick: ee[5] || (ee[5] = (D) => s.value = !s.value)
        }, {
          default: T(() => [
            N(De, {
              name: "list-filter",
              size: 16
            }),
            ee[20] || (ee[20] = _e("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [qt, Ne.value]
        ]) : Z("", !0),
        ot.value ? Ot((C(), H(Ze, {
          key: 5,
          class: it({ "dt-extra": K.value }),
          size: "sm",
          variant: e.toolVariant,
          "aria-expanded": w.value,
          onClick: ee[6] || (ee[6] = (D) => {
            w.value = !w.value, _.value = !1;
          })
        }, {
          default: T(() => [
            N(De, {
              name: "sliders-horizontal",
              size: 16
            }),
            ee[21] || (ee[21] = _e("نمایش", -1))
          ]),
          _: 1
        }, 8, ["class", "variant", "aria-expanded"])), [
          [qt, Ne.value || !K.value]
        ]) : Z("", !0),
        r.value.csv ? Ot((C(), H(Ze, {
          key: 6,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: O.value || !!R.value || !B.value.length,
          onClick: fe
        }, {
          default: T(() => [
            N(De, {
              name: "download",
              size: 16
            }),
            _e(z(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [qt, Ne.value]
        ]) : Z("", !0)
      ])) : Z("", !0),
      r.value.filters ? (C(), H(mC, {
        key: 1,
        modelValue: _.value,
        "onUpdate:modelValue": ee[7] || (ee[7] = (D) => _.value = D),
        columns: S.value,
        filters: p.value,
        onApply: ee[8] || (ee[8] = (D) => p.value = D)
      }, null, 8, ["modelValue", "columns", "filters"])) : Z("", !0),
      w.value ? ae(oe.$slots, "displaySettings", {
        key: 2,
        pinned: Ke.value,
        ordered: X.value,
        shown: A.value,
        choose: he,
        prefs: ge.value,
        features: r.value,
        move: Q,
        reset: de,
        saved: Ie.value,
        close: () => w.value = !1
      }, () => [
        N(al, {
          drawer: "",
          title: "تنظیمات نمایش",
          "model-value": !0,
          "onUpdate:modelValue": ee[10] || (ee[10] = (D) => w.value = !1)
        }, {
          default: T(() => [
            L("div", SC, [
              r.value.density ? (C(), F("label", EC, [
                ee[23] || (ee[23] = _e("تراکم ردیف‌ها ", -1)),
                N(Yo, null, {
                  default: T(() => [
                    Ot(L("select", {
                      "aria-label": "تراکم ردیف‌ها",
                      "onUpdate:modelValue": ee[9] || (ee[9] = (D) => ge.value.density = D)
                    }, [...ee[22] || (ee[22] = [
                      L("option", { value: "compact" }, "فشرده", -1),
                      L("option", { value: "normal" }, "معمولی", -1),
                      L("option", { value: "comfortable" }, "باز", -1)
                    ])], 512), [
                      [Go, ge.value.density]
                    ])
                  ]),
                  _: 1
                })
              ])) : Z("", !0),
              r.value.hide || r.value.reorder || r.value.pin ? (C(), F("strong", OC, "چیدمان ستون‌ها")) : Z("", !0),
              r.value.hide || r.value.reorder || r.value.pin ? (C(), H(mf, {
                key: 2,
                tag: "div",
                name: "position",
                class: "lab-positions"
              }, {
                default: T(() => [
                  (C(!0), F(pe, null, qe(X.value, (D, Ae) => (C(), F("div", {
                    key: D,
                    class: "lab-position"
                  }, [
                    r.value.hide ? (C(), H(Xo, {
                      key: 0,
                      "model-value": A.value.includes(D),
                      disabled: A.value.length === 1 && A.value.includes(D),
                      "onUpdate:modelValue": (Ct) => he(Ct ? [...A.value, D] : A.value.filter((gl) => gl !== D))
                    }, {
                      default: T(() => [
                        _e(z(je.value.get(D).label), 1)
                      ]),
                      _: 2
                    }, 1032, ["model-value", "disabled", "onUpdate:modelValue"])) : (C(), F("span", AC, z(je.value.get(D).label), 1)),
                    r.value.pin ? (C(), F("button", {
                      key: 2,
                      disabled: r.value.hide && ge.value.hidden.includes(D),
                      "aria-pressed": ge.value.pin === D,
                      onClick: (Ct) => ge.value.pin = ge.value.pin === D ? null : D
                    }, z(ge.value.pin === D ? "آزاد کردن" : "ثابت"), 9, TC)) : Z("", !0),
                    r.value.reorder ? (C(), F(pe, { key: 3 }, [
                      L("button", {
                        disabled: !Ae || X.value[Ae - 1] === Ke.value,
                        "aria-label": "بالا بردن " + je.value.get(D).label,
                        onClick: (Ct) => Q(Ae, -1)
                      }, "↑", 8, PC),
                      L("button", {
                        disabled: D === Ke.value || Ae === X.value.length - 1,
                        "aria-label": "پایین بردن " + je.value.get(D).label,
                        onClick: (Ct) => Q(Ae, 1)
                      }, "↓", 8, IC)
                    ], 64)) : Z("", !0)
                  ]))), 128))
                ]),
                _: 1
              })) : Z("", !0),
              Ie.value ? Z("", !0) : (C(), F("p", RC, "ذخیرهٔ محلی در دسترس نیست.")),
              L("div", $C, [
                N(Ze, {
                  variant: "soft",
                  tone: "neutral",
                  onClick: de
                }, {
                  default: T(() => [...ee[24] || (ee[24] = [
                    _e("بازنشانی نمایش", -1)
                  ])]),
                  _: 1
                })
              ])
            ])
          ]),
          _: 1
        })
      ]) : Z("", !0),
      Object.keys(P.value.filters).length ? (C(), F("div", FC, [
        (C(!0), F(pe, null, qe(Object.keys(P.value.filters), (D) => {
          var Ae;
          return C(), F("button", {
            type: "button",
            class: "pill",
            key: D,
            onClick: (Ct) => delete p.value[D]
          }, z((Ae = je.value.get(D)) == null ? void 0 : Ae.label) + " × ", 9, MC);
        }), 128))
      ])) : Z("", !0),
      a.value.length && r.value.selection ? (C(), F("div", DC, [
        L("strong", null, z(V(a.value.length)) + " انتخاب", 1),
        r.value.bulk && !O.value && !R.value ? ae(oe.$slots, "bulk", {
          key: 0,
          ids: a.value
        }) : Z("", !0),
        L("button", {
          type: "button",
          onClick: ee[11] || (ee[11] = (D) => a.value = [])
        }, "لغو انتخاب")
      ])) : Z("", !0),
      Je.value !== "table" && (r.value.selection === "multiple" || P.value.sort.length) ? (C(), F("div", qC, [
        r.value.selection === "multiple" ? (C(), F("label", VC, [
          L("input", {
            type: "checkbox",
            disabled: O.value || !!R.value || !B.value.length,
            checked: !!B.value.length && J.value === B.value.length,
            indeterminate: J.value > 0 && J.value < B.value.length,
            onChange: ee[12] || (ee[12] = (D) => re(D.target.checked))
          }, null, 40, LC),
          ee[25] || (ee[25] = _e(" انتخاب صفحه", -1))
        ])) : Z("", !0),
        (C(!0), F(pe, null, qe(P.value.sort, (D) => (C(), F("button", {
          key: D.key,
          type: "button",
          class: "pill",
          onClick: (Ae) => ie(je.value.get(D.key), Ae)
        }, z(je.value.get(D.key).label) + " " + z(D.desc ? "↓" : "↑"), 9, NC))), 128)),
        P.value.sort.length ? (C(), F("button", {
          key: 1,
          type: "button",
          onClick: ee[13] || (ee[13] = (D) => v.value = [])
        }, " پاک کردن ترتیب ")) : Z("", !0)
      ])) : Z("", !0),
      Je.value !== "table" && !O.value && !R.value && B.value.length ? (C(), F("div", BC, [
        (C(!0), F(pe, null, qe(B.value, (D) => (C(), F("article", {
          onClick: (Ae) => i(Ae, D),
          key: x(D),
          class: it({ "dt-chosen": te.value.has(x(D)) })
        }, [
          L("div", UC, [
            r.value.selection ? (C(), F("input", {
              key: 0,
              type: r.value.selection === "single" ? "radio" : "checkbox",
              name: m(c),
              "aria-label": "انتخاب " + x(D),
              checked: te.value.has(x(D)),
              onChange: (Ae) => ne(D, Ae.target.checked)
            }, null, 40, HC)) : Z("", !0),
            Kt.value ? (C(), H(xc, {
              key: 1,
              src: D[e.imageKey],
              alt: D[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : Z("", !0),
            L("div", KC, [
              ae(oe.$slots, "heading", { row: D }, () => [
                ae(oe.$slots, "cell-" + E.value[0].key, {
                  row: D,
                  value: D[E.value[0].key]
                }, () => [
                  L("bdi", null, z(E.value[0].format ? E.value[0].format(D[E.value[0].key]) : D[E.value[0].key] ?? "—"), 1)
                ])
              ])
            ]),
            r.value.actions ? (C(), F("div", zC, [
              ae(oe.$slots, "actions", { row: D })
            ])) : Z("", !0)
          ]),
          L("dl", null, [
            (C(!0), F(pe, null, qe(E.value.slice(1), (Ae) => (C(), F("div", {
              key: Ae.key
            }, [
              L("dt", null, z(Ae.label), 1),
              L("dd", null, [
                ae(oe.$slots, "cell-" + Ae.key, {
                  row: D,
                  value: D[Ae.key]
                }, () => [
                  L("bdi", null, z(Ae.format ? Ae.format(D[Ae.key]) : D[Ae.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          r.value.details ? (C(), F("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": y.value.has(x(D)),
            onClick: (Ae) => le(x(D))
          }, [
            _e(z(y.value.has(x(D)) ? "بستن جزئیات" : "جزئیات"), 1),
            N(De, {
              name: "chevron-down",
              size: 15
            })
          ], 8, WC)) : Z("", !0),
          r.value.details && y.value.has(x(D)) ? (C(), F("div", GC, [
            ae(oe.$slots, "details", { row: D })
          ])) : Z("", !0)
        ], 10, jC))), 128))
      ])) : Z("", !0),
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
          class: it({ "dt-sticky": r.value.sticky }),
          style: Xt({
            width: ht.value + "px"
          })
        }, [
          L("colgroup", null, [
            r.value.selection ? (C(), F("col", JC)) : Z("", !0),
            r.value.details ? (C(), F("col", ZC)) : Z("", !0),
            (C(!0), F(pe, null, qe(E.value, (D) => (C(), F("col", {
              key: D.key,
              style: Xt({ width: ce(D) + "px" })
            }, null, 4))), 128)),
            r.value.actions ? (C(), F("col", {
              key: 2,
              style: Xt({ width: e.actionWidth + "px" })
            }, null, 4)) : Z("", !0)
          ]),
          L("thead", null, [
            L("tr", null, [
              r.value.selection ? (C(), F("th", QC, [
                r.value.selection === "multiple" ? (C(), F("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: O.value || !!R.value || !B.value.length,
                  checked: !!B.value.length && J.value === B.value.length,
                  indeterminate: J.value > 0 && J.value < B.value.length,
                  onChange: ee[14] || (ee[14] = (D) => re(D.target.checked))
                }, null, 40, ex)) : (C(), F("span", tx, "انتخاب"))
              ])) : Z("", !0),
              r.value.details ? (C(), F("th", nx, [...ee[26] || (ee[26] = [
                L("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : Z("", !0),
              (C(!0), F(pe, null, qe(E.value, (D) => {
                var Ae;
                return C(), F("th", {
                  key: D.key,
                  scope: "col",
                  class: it({ "dt-pin": Ke.value === D.key }),
                  "aria-sort": we(D) && ((Ae = P.value.sort[0]) == null ? void 0 : Ae.key) === D.key ? we(D).desc ? "descending" : "ascending" : void 0
                }, [
                  r.value.sort && D.sortable !== !1 ? (C(), F("button", {
                    key: 0,
                    type: "button",
                    onClick: (Ct) => ie(D, Ct),
                    title: r.value.multiSort ? "با Shift چند ستون را مرتب کنید" : D.label
                  }, [
                    ae(oe.$slots, "sortLabel", {
                      column: D,
                      order: we(D),
                      rank: P.value.sort.indexOf(we(D)) + 1,
                      multi: s.value && r.value.multiSort
                    }, () => [
                      _e(z(D.label) + " ", 1),
                      L("span", null, z(we(D) ? we(D).desc ? "↓" : "↑" : "") + z(we(D) && v.value.length > 1 ? V(v.value.indexOf(we(D)) + 1) : ""), 1)
                    ])
                  ], 8, lx)) : (C(), F(pe, { key: 1 }, [
                    _e(z(D.label), 1)
                  ], 64)),
                  r.value.resize && D.resizable !== !1 ? (C(), F("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + D.label,
                    "aria-valuenow": ce(D),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: We((Ct) => ye(Ct, D), ["prevent"]),
                    onKeydown: [
                      ut(We((Ct) => ue(D, ce(D) + (xe(Ct.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      ut(We((Ct) => ue(D, ce(D) + (xe(Ct.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, ix)) : Z("", !0)
                ], 10, ox);
              }), 128)),
              r.value.actions ? (C(), F("th", ax, [
                L("span", null, z(e.locale === "en" ? "Actions" : "عملیات"), 1)
              ])) : Z("", !0)
            ])
          ]),
          !O.value && !R.value ? (C(), F("tbody", rx, [
            (C(!0), F(pe, null, qe(B.value, (D) => (C(), F(pe, {
              key: x(D)
            }, [
              L("tr", {
                onClick: (Ae) => i(Ae, D),
                class: it({ "dt-chosen": te.value.has(x(D)) })
              }, [
                r.value.selection ? (C(), F("td", ux, [
                  L("input", {
                    type: r.value.selection === "single" ? "radio" : "checkbox",
                    name: m(c),
                    "aria-label": "انتخاب " + x(D),
                    checked: te.value.has(x(D)),
                    onChange: (Ae) => ne(D, Ae.target.checked)
                  }, null, 40, cx)
                ])) : Z("", !0),
                r.value.details ? (C(), F("td", dx, [
                  L("button", {
                    type: "button",
                    "aria-label": "جزئیات " + x(D),
                    "aria-expanded": y.value.has(x(D)),
                    onClick: (Ae) => le(x(D))
                  }, [
                    N(De, {
                      name: y.value.has(x(D)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, fx)
                ])) : Z("", !0),
                (C(!0), F(pe, null, qe(E.value, (Ae) => (C(), F("td", {
                  key: Ae.key,
                  class: it({ "dt-pin": Ke.value === Ae.key })
                }, [
                  Kt.value && Ae.key === E.value[0].key ? (C(), H(xc, {
                    key: 0,
                    src: D[e.imageKey],
                    alt: D[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : Z("", !0),
                  ae(oe.$slots, "cell-" + Ae.key, {
                    row: D,
                    value: D[Ae.key]
                  }, () => [
                    L("bdi", null, z(Ae.format ? Ae.format(D[Ae.key]) : D[Ae.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                r.value.actions ? (C(), F("td", px, [
                  L("div", vx, [
                    ae(oe.$slots, "actions", { row: D })
                  ])
                ])) : Z("", !0)
              ], 10, sx),
              r.value.details && y.value.has(x(D)) ? (C(), F("tr", hx, [
                L("td", {
                  colspan: E.value.length + se.value
                }, [
                  ae(oe.$slots, "details", { row: D })
                ], 8, mx)
              ])) : Z("", !0)
            ], 64))), 128))
          ])) : Z("", !0),
          O.value ? ae(oe.$slots, "loadingRows", {
            key: 1,
            columns: E.value,
            features: r.value,
            size: d.value
          }) : Z("", !0)
        ], 14, XC)
      ], 8, YC)) : Z("", !0),
      O.value ? ae(oe.$slots, "loading", {
        key: 8,
        view: Je.value,
        columns: E.value,
        features: r.value,
        photo: Kt.value,
        size: d.value
      }, () => [
        L("div", gx, [
          N(m(es), { skeleton: "" }),
          N(m(es))
        ])
      ]) : R.value ? (C(), F("div", yx, [
        ae(oe.$slots, "failure", {
          error: R.value,
          retry: M
        }, () => [
          N(m(il), { tone: "danger" }, {
            default: T(() => [
              _e(z(R.value), 1)
            ]),
            _: 1
          }),
          N(Ze, {
            size: "sm",
            onClick: M
          }, {
            default: T(() => [...ee[27] || (ee[27] = [
              _e("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : B.value.length ? Z("", !0) : (C(), F("div", bx, [
        N(m($p), { title: "نتیجه‌ای پیدا نشد" }, {
          default: T(() => [
            h.value || Object.keys(P.value.filters).length ? (C(), H(Ze, {
              key: 0,
              variant: "soft",
              onClick: ee[15] || (ee[15] = (D) => {
                p.value = {}, h.value = "";
              })
            }, {
              default: T(() => [
                _e(z(h.value && !Object.keys(P.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : Z("", !0)
          ]),
          _: 1
        })
      ])),
      r.value.pagination ? (C(), F("div", _x, [
        r.value.size ? (C(), F("label", wx, [
          ee[28] || (ee[28] = _e("ردیف ", -1)),
          N(Yo, null, {
            default: T(() => [
              Ot(L("select", {
                "onUpdate:modelValue": ee[16] || (ee[16] = (D) => d.value = D),
                "aria-label": "تعداد ردیف"
              }, [
                (C(!0), F(pe, null, qe(I.value, (D) => (C(), F("option", {
                  key: D,
                  value: D
                }, z(V(D)), 9, Cx))), 128))
              ], 512), [
                [Go, d.value]
              ])
            ]),
            _: 1
          })
        ])) : Z("", !0),
        L("span", xx, z(V(G.value ? (u.value - 1) * d.value + 1 : 0)) + " تا " + z(V(Math.min(u.value * d.value, G.value))) + " از " + z(V(G.value)), 1),
        N(m(_1), {
          class: "dt-pager",
          total: j.value,
          modelValue: u.value,
          "onUpdate:modelValue": ee[17] || (ee[17] = (D) => u.value = D),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])
      ])) : Z("", !0)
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
      return C(), H(Ze, {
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
              _e(z((l = m(kt)[e.intent]) == null ? void 0 : l.label), 1)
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
    const t = "/admin/api/modules/accessmanager/roles", n = Ba(), o = q([]), l = q([]), i = q(!1), a = q(""), r = q(!1), s = q("view"), c = q({ scopes: [] }), u = q(""), d = q(!1), h = [
      { key: "name", label: Pt.name, width: 230 },
      { key: "members", label: Pt.members, width: 106 },
      { key: "count", label: Pt.permissions, width: 106 }
    ], p = {
      users: "کاربران",
      read: "مشاهده",
      profile: "ویرایش نمایه",
      create: "ایجاد کاربر",
      approve: "تأیید عضویت",
      activate: "فعال‌سازی",
      "assign-role": "تغییر نقش",
      "reset-password": "بازنشانی رمز",
      suspend: "غیرفعال‌سازی",
      write: "ویرایش",
      increment: "افزایش",
      counter: "شمارنده"
    }, v = (x) => p[x] || x, y = $(() => ["edit", "add"].includes(s.value)), w = q([]), _ = (x) => x.length > 0 && x.every((S) => c.value.scopes.includes(S)), b = (x) => !_(x) && x.some((S) => c.value.scopes.includes(S)), f = $(() => {
      const x = /* @__PURE__ */ new Map();
      for (const P of /* @__PURE__ */ new Set([...l.value, ...c.value.scopes])) {
        if (!y.value && !c.value.scopes.includes(P)) continue;
        const [I, U] = P.replace(/^plugin\./, "").split(".");
        x.has(I) || x.set(I, []), x.get(I).push({
          key: P,
          label: v(U),
          active: l.value.includes(P)
        });
      }
      const S = u.value.trim().toLowerCase();
      return [...x].flatMap(([P, I]) => {
        const U = I.filter((G) => [v(P), G.label, G.key].join(" ").toLowerCase().includes(S));
        if (!U.length) return [];
        const Y = Math.ceil(U.length / 2);
        return [{
          group: P,
          columns: [U.slice(0, Y), U.slice(Y)].filter((G) => G.length),
          keys: I.filter((G) => G.active).map((G) => G.key)
        }];
      });
    });
    ve(u, (x) => {
      w.value = x.trim() ? f.value.map((S) => S.group) : f.value.slice(0, 1).map((S) => S.group);
    });
    function g(x, S) {
      const P = new Set(c.value.scopes);
      for (const I of x) S ? P.add(I) : P.delete(I);
      if (P.size > 64) {
        n(Pt.invalid);
        return;
      }
      c.value.scopes = [...P];
    }
    function k(x, S = { name: "", scopes: [] }) {
      s.value = x, u.value = "", c.value = { ...S, scopes: [...S.scopes] }, w.value = f.value.slice(0, 1).map((P) => P.group), r.value = !0;
    }
    function O(x) {
      return x instanceof Wn ? x.message : Pt.failed;
    }
    async function R() {
      i.value = !0, a.value = "";
      try {
        const x = await fetch(t, { cache: "no-store" });
        await Gn(x);
        const S = await x.json();
        o.value = S.roles.map((P) => ({ ...P, count: P.scopes.length })), l.value = S.available || [];
      } catch (x) {
        a.value = O(x), n(a.value);
      } finally {
        i.value = !1;
      }
    }
    Be(R);
    async function V() {
      if (d.value || s.value === "view") return;
      const { id: x, name: S, scopes: P } = c.value;
      if (y.value && (!S.trim() || new TextEncoder().encode(S.trim()).length > 150 || !P.length || /^(owner|superadmin)$/i.test(S.trim()))) {
        n(Pt.invalid);
        return;
      }
      d.value = !0;
      try {
        const I = await fetch(t + (x ? "/" + encodeURIComponent(x) : ""), {
          method: { add: "POST", edit: "PUT", delete: "DELETE" }[s.value],
          headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
          body: y.value ? JSON.stringify({ name: S.trim(), scopes: P }) : void 0
        });
        await Gn(I), r.value = !1, await R();
      } catch (I) {
        n(O(I));
      } finally {
        d.value = !1;
      }
    }
    return (x, S) => (C(), F(pe, null, [
      N(qp, {
        class: "role-directory",
        columns: h,
        title: m(Pt).title,
        rows: o.value,
        error: a.value,
        loading: i.value,
        "action-width": 122,
        features: { actions: !0, hide: !0, reorder: !0, density: !0 },
        onOpen: S[1] || (S[1] = (P) => k("view", P)),
        onRetry: R
      }, {
        toolbar: T(() => [
          N(Ze, {
            tone: "success",
            variant: "soft",
            onClick: S[0] || (S[0] = (P) => k("add"))
          }, {
            default: T(() => [
              _e(z(m(Pt).add), 1),
              N(De, { name: "plus" })
            ]),
            _: 1
          })
        ]),
        "cell-name": T(({ row: P }) => [
          N(Ze, {
            variant: "ghost",
            tone: "info",
            onClick: We((I) => k("view", P), ["stop"])
          }, {
            default: T(() => [
              L("bdi", null, z(P.name), 1)
            ]),
            _: 2
          }, 1032, ["onClick"])
        ]),
        actions: T(({ row: P }) => [
          (C(), F(pe, null, qe(["edit", "delete"], (I) => N(Ze, {
            key: I,
            size: "sm",
            tone: m(kt)[I].tone,
            variant: "soft",
            "icon-label": m(Pt)[I] + " " + P.name,
            disabled: I === "delete" && P.members > 0,
            title: I === "delete" && P.members ? "ابتدا نقش کاربران را تغییر دهید" : m(Pt)[I],
            onClick: We((U) => k(I, P), ["stop"])
          }, {
            icon: T(() => [
              N(De, {
                name: m(kt)[I].icon,
                size: 16
              }, null, 8, ["name"])
            ]),
            _: 2
          }, 1032, ["tone", "icon-label", "disabled", "title", "onClick"])), 64))
        ]),
        _: 1
      }, 8, ["title", "rows", "error", "loading"]),
      N(al, {
        modelValue: r.value,
        "onUpdate:modelValue": S[6] || (S[6] = (P) => r.value = P),
        title: m(Pt)[s.value],
        drawer: s.value !== "delete"
      }, Ea({
        default: T(() => [
          s.value === "delete" ? (C(), F("p", kx, [
            S[7] || (S[7] = _e(" نقش «", -1)),
            L("bdi", null, z(c.value.name), 1),
            S[8] || (S[8] = _e("» حذف شود؟ ", -1))
          ])) : (C(), F("form", {
            key: 1,
            id: "access-form",
            class: "role-form",
            onSubmit: We(V, ["prevent"])
          }, [
            y.value ? (C(), H(Gt, {
              key: 0,
              modelValue: c.value.name,
              "onUpdate:modelValue": S[2] || (S[2] = (P) => c.value.name = P),
              label: m(Pt).name,
              required: "",
              maxlength: "150",
              placeholder: "مثلاً اپراتور فروش"
            }, null, 8, ["modelValue", "label"])) : (C(), F("strong", Sx, [
              L("bdi", null, z(c.value.name), 1),
              _e(" · " + z(c.value.members) + " کاربر", 1)
            ])),
            y.value ? (C(), H(Fp, {
              key: 2,
              modelValue: u.value,
              "onUpdate:modelValue": S[3] || (S[3] = (P) => u.value = P),
              label: m(Pt).search
            }, null, 8, ["modelValue", "label"])) : Z("", !0),
            L("div", Ex, [
              y.value && l.value.length ? (C(), H(Xo, {
                key: 0,
                "model-value": _(l.value),
                mixed: b(l.value),
                "onUpdate:modelValue": S[4] || (S[4] = (P) => g(l.value, P))
              }, {
                default: T(() => [
                  _e(z(m(Pt).selectAll), 1)
                ]),
                _: 1
              }, 8, ["model-value", "mixed"])) : Z("", !0),
              L("small", null, z(c.value.scopes.length.toLocaleString("fa")) + " مجوز انتخاب شده", 1)
            ]),
            N(m(Ey), {
              type: "multiple",
              modelValue: w.value,
              "onUpdate:modelValue": S[5] || (S[5] = (P) => w.value = P),
              class: "role-groups"
            }, {
              default: T(() => [
                (C(!0), F(pe, null, qe(f.value, (P) => (C(), H(m(Ty), {
                  key: P.group,
                  value: P.group,
                  class: "role-group"
                }, {
                  default: T(() => [
                    L("div", Ox, [
                      y.value && P.keys.length ? (C(), H(Xo, {
                        key: 0,
                        "aria-label": v(P.group),
                        "model-value": _(P.keys),
                        mixed: b(P.keys),
                        "onUpdate:modelValue": (I) => g(P.keys, I)
                      }, null, 8, ["aria-label", "model-value", "mixed", "onUpdate:modelValue"])) : Z("", !0),
                      N(m($y), { class: "group-heading" }, {
                        default: T(() => [
                          N(m(My), {
                            class: "group-trigger",
                            type: "button"
                          }, {
                            default: T(() => [
                              L("span", null, z(v(P.group)), 1),
                              N(De, {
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
                    N(m(Iy), null, {
                      default: T(() => [
                        L("div", Ax, [
                          (C(!0), F(pe, null, qe(P.columns, (I) => (C(), F("div", {
                            key: I[0].key,
                            class: "role-column"
                          }, [
                            (C(!0), F(pe, null, qe(I, (U) => (C(), H(Xo, {
                              key: U.key,
                              "model-value": c.value.scopes.includes(U.key),
                              disabled: !y.value || !U.active,
                              "onUpdate:modelValue": (Y) => g([U.key], Y)
                            }, {
                              default: T(() => [
                                L("bdi", null, z(U.label), 1),
                                _e(z(U.active ? "" : " (غیرفعال)"), 1)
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
            f.value.length ? Z("", !0) : (C(), F("p", Tx, z(m(Pt).empty), 1))
          ], 32))
        ]),
        _: 2
      }, [
        s.value !== "view" ? {
          name: "footer",
          fn: T(() => [
            N($l, {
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
}, Ix = /* @__PURE__ */ ti(Px, [["__scopeId", "data-v-12a80c31"]]), br = { fa: { loadError: "دریافت فهرست کاربران ممکن نشد. دوباره تلاش کنید.", pending: "در انتظار تأیید", active: "فعال", disabled: "غیرفعال", profileError: "خواندن نمایه ممکن نشد.", decodeError: "تصویر قابل خواندن نیست.", removeError: "حذف تصویر انجام نشد.", longName: "نام کامل با فاصله حداکثر ۹۰ نویسه و ۱۵۰ بایت است.", roleError: "دریافت نقش‌های قابل واگذاری ممکن نشد. دوباره تلاش کنید.", nameError: "نام معتبر وارد کنید.", phoneError: "شماره همراه ۱۱ رقمی با ۰۹ شروع می‌شود.", emailError: "ایمیل معتبر وارد کنید.", passwordError: "رمز باید حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت باشد.", confirmationError: "رمز و تکرار آن یکسان نیستند.", saveError: "ذخیره انجام نشد. دوباره تلاش کنید." } }, Oc = document.documentElement.lang, xt = br[Oc] ?? br[Oc.split("-")[0]] ?? br.fa, _r = Object.freeze({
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
    automatic: { type: Boolean, default: _r.automatic },
    maxFiles: { type: Number, default: _r.maxFiles },
    extensions: String,
    destination: String,
    maxMB: { type: Number, default: _r.maxMB }
  },
  emits: ["complete"],
  setup(e, { emit: t }) {
    const n = e, o = t, l = q([]), i = q(), a = q(!1), r = q(!1), s = q([]);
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
      if (a.value = !1, s.value = [], n.single && _.length > 1) {
        s.value = ["یک فایل انتخاب کنید"], i.value.value = "";
        return;
      }
      for (const b of _) {
        const f = b.name.lastIndexOf("."), k = (n.extensions ? f > 0 && n.extensions.split(",").includes(b.name.slice(f).toLowerCase()) : d.includes(b.type)) ? b.size ? b.size > n.maxMB * 1048576 ? "بیش از " + n.maxMB.toLocaleString("fa") + " مگابایت" : l.value.some(
          (O) => O.file.name === b.name && O.file.size === b.size && O.file.lastModified === b.lastModified
        ) ? "فایل تکراری است" : !n.automatic && l.value.length >= n.maxFiles ? "حداکثر " + n.maxFiles.toLocaleString("fa") + " فایل" : "" : "فایل خالی است" : "نوع فایل مجاز نیست";
        if (k) {
          s.value.push(b.name + " · " + k);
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
          if (r.value && _.percent >= 30) {
            _.state = "failed", r.value = !1;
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
        class: it(["upload-zone", { over: a.value }]),
        onClick: b[1] || (b[1] = (f) => i.value.click()),
        onDragover: b[2] || (b[2] = We((f) => a.value = !0, ["prevent"])),
        onDragleave: b[3] || (b[3] = (f) => a.value = !1),
        onDrop: b[4] || (b[4] = We((f) => h(f.dataTransfer.files), ["prevent"]))
      }, [
        N($p, { title: "انتخاب فایل یا رها کردن اینجا" }),
        e.extensions ? (C(), F("small", $x, "هر فایل تا " + z(e.maxMB.toLocaleString("fa")) + " مگابایت", 1)) : (C(), F("small", Fx, "تا " + z(e.maxFiles.toLocaleString("fa")) + " فایل JPG، PNG، WebP یا PDF · هر فایل تا " + z(e.maxMB.toLocaleString("fa")) + " مگابایت", 1))
      ], 34),
      s.value.length ? (C(), F("div", Mx, [
        (C(!0), F(pe, null, qe(s.value, (f, g) => (C(), F("p", { key: g }, [
          L("bdi", null, z(f), 1)
        ]))), 128))
      ])) : Z("", !0),
      (C(!0), F(pe, null, qe(l.value, (f) => (C(), F("article", {
        key: f.id,
        "data-state": f.state
      }, [
        f.url ? (C(), F("img", {
          key: 0,
          src: f.url,
          alt: "",
          onError: (g) => p(f)
        }, null, 40, qx)) : (C(), H(De, {
          key: 1,
          name: "clipboard-list",
          size: 24
        })),
        L("div", null, [
          L("bdi", null, z(f.file.name), 1),
          N(m(yw), {
            "model-value": f.percent,
            "aria-label": f.file.name
          }, {
            default: T(() => [
              N(m(_w), {
                style: Xt({ width: f.percent + "%" })
              }, null, 8, ["style"])
            ]),
            _: 2
          }, 1032, ["model-value", "aria-label"]),
          L("div", Vx, [
            L("small", Lx, z(u[f.state]) + " · " + z(f.percent.toLocaleString("fa")) + "٪", 1),
            L("small", Nx, z(f.file.size >= 1048576 ? (f.file.size / 1048576).toFixed(1) + "M" : Math.ceil(f.file.size / 1024) + "k"), 1)
          ])
        ]),
        e.automatic ? Z("", !0) : (C(), F("div", Bx, [
          f.state === "sending" ? (C(), H(Ze, {
            key: 0,
            tone: "warning",
            size: "sm",
            variant: "soft",
            onClick: (g) => {
              var k;
              (k = f.controller) == null || k.abort(), f.state = "paused";
            }
          }, {
            default: T(() => [...b[6] || (b[6] = [
              _e("توقف", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : f.state !== "done" ? (C(), H(Ze, {
            key: 1,
            size: "sm",
            onClick: (g) => y(f)
          }, {
            default: T(() => [
              _e(z({ failed: "تلاش مجدد", paused: "ادامه", cancelled: "شروع دوباره" }[f.state] || "بارگذاری"), 1)
            ]),
            _: 2
          }, 1032, ["onClick"])) : Z("", !0),
          ["paused", "sending"].includes(f.state) ? (C(), H(Ze, {
            key: 2,
            size: "sm",
            variant: "soft",
            tone: "danger",
            onClick: (g) => {
              var k;
              (k = f.controller) == null || k.abort(), f.state = "cancelled", f.percent = 0;
            }
          }, {
            default: T(() => [...b[7] || (b[7] = [
              _e("لغو", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : (C(), H(Ze, {
            key: 3,
            size: "sm",
            variant: "soft",
            tone: "danger",
            "icon-label": "حذف " + f.file.name,
            onClick: (g) => v(f)
          }, {
            icon: T(() => [
              N(De, { name: "trash" })
            ]),
            _: 1
          }, 8, ["icon-label", "onClick"]))
        ]))
      ], 8, Dx))), 128)),
      e.preview && !e.automatic ? (C(), H(Xo, {
        key: 1,
        kind: "switch",
        modelValue: r.value,
        "onUpdate:modelValue": b[5] || (b[5] = (f) => r.value = f)
      }, {
        default: T(() => [...b[8] || (b[8] = [
          _e("شبیه‌سازی یک بار قطع ارتباط", -1)
        ])]),
        _: 1
      }, 8, ["modelValue"])) : Z("", !0),
      e.automatic && l.value.some((f) => f.state === "sending") ? (C(), F("small", jx, "با بستن پنجره، بارگذاری‌های ناتمام لغو می‌شوند.")) : Z("", !0),
      e.preview && !e.automatic ? (C(), F("small", Ux, "این نمونه محلی است. فایلی ارسال یا ذخیره نمی‌شود.")) : Z("", !0)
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
    return ve(t, (o) => {
      o || (n.value = !1);
    }), (o, l) => (C(), H(Gt, ke({
      modelValue: t.value,
      "onUpdate:modelValue": l[1] || (l[1] = (i) => t.value = i)
    }, o.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: T(({ id: i }) => [
        N(Ze, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": i,
          "aria-pressed": n.value,
          onClick: l[0] || (l[0] = (a) => n.value = !n.value)
        }, {
          default: T(() => [
            N(De, {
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
}, nk = { dir: "ltr" }, ok = { dir: "ltr" }, lk = { dir: "ltr" }, ik = { class: "portrait-upload" }, ak = {
  key: 7,
  class: "profile-actions"
}, rk = { class: "remove-actions" }, Ci = "/admin/api/modules/users/members", sk = {
  __name: "users",
  setup(e) {
    var te, J;
    const t = document.documentElement.lang === "fa", n = (re, ne) => t ? re : ne, o = Ba(), l = {
      pending: { label: n(xt.pending, "Pending"), tone: "warning" },
      active: { label: n(xt.active, "Active"), tone: "success" },
      disabled: { label: n(xt.disabled, "Disabled"), tone: "danger" }
    }, i = q(!0), a = q([]), r = q(!1), s = q(0), c = q(!1), u = q(!1), d = q({});
    ve(c, (re) => {
      re || (r.value = !1, d.value.password = "", d.value.confirmation = "", delete d.value.portrait);
    });
    const h = q("");
    function p(re) {
      h.value = re instanceof Wn ? re.message : xt.loadError, o(h.value);
    }
    const v = q(M), y = q([]), w = q("profile"), _ = {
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
    }, b = (te = document.querySelector('template[data-module="users"]')) == null ? void 0 : te.dataset, f = !!(b != null && b.bundle && b.actor && b.actor !== "owner"), g = ((J = b == null ? void 0 : b.permissions) == null ? void 0 : J.split(" ")) || [], k = (re) => !f || g.includes("plugin.users." + ({ role: "assign-role", password: "reset-password" }[re] || re));
    function O(re) {
      if (f && (re.restricted || re.id === "owner" || re.id === b.actor)) return [];
      const ne = ["profile"];
      return re.id === "owner" ? ne : (re.status !== "pending" && ne.push("password"), y.value.length && (re.status !== "active" && ne.push(re.status === "pending" ? "approve" : "activate"), re.status !== "pending" && y.value.some((le) => le.value !== re.roleId) && ne.push("role")), re.status === "active" && ne.push("suspend"), ne.filter(k));
    }
    const R = q(!1);
    async function V(re, ne = "details") {
      if (!R.value && !(u.value || !["create", "details"].includes(ne) && !O(re).includes(ne))) {
        if (["create", "role", "approve", "activate"].includes(ne)) {
          R.value = !0;
          try {
            const le = await fetch(f ? "/admin/api/modules/users/members" : "/admin/api/modules/users/assignable-roles");
            await Gn(le);
            const Te = await le.json();
            y.value = f ? Te.assignable : Te;
          } catch (le) {
            o(
              le instanceof Wn ? le.message : n(xt.roleError, "Could not load roles.")
            );
            return;
          } finally {
            R.value = !1;
          }
        }
        if (ne === "details") {
          R.value = !0;
          try {
            const le = await fetch(Ci + "/" + encodeURIComponent(re.id));
            await Gn(le), re = await le.json();
          } catch (le) {
            o(
              le instanceof Wn ? le.message : n(xt.profileError, "Could not load profile.")
            );
            return;
          } finally {
            R.value = !1;
          }
        }
        i.value = !0, w.value = ne, d.value = {
          name: "",
          phone: "",
          email: "",
          firstName: "",
          lastName: "",
          ...re,
          enabled: re.status === "active",
          nextRole: ne === "activate" && y.value.some((le) => le.value === re.roleId) ? re.roleId : null,
          password: "",
          confirmation: ""
        }, c.value = !0;
      }
    }
    const x = $(() => d.value.id === "owner"), S = $(
      () => ["create", "approve", "activate", "role"].includes(w.value)
    ), P = $(
      () => !f && !x.value && (d.value.status === "active" || d.value.status === "disabled" && y.value.some((re) => re.value === d.value.roleId))
    ), I = q(!1);
    async function U(re) {
      if (I.value) throw Error();
      const ne = d.value;
      I.value = !0;
      try {
        if (!["image/jpeg", "image/png", "image/webp"].includes(re.type))
          throw Error();
        const le = await createImageBitmap(re);
        try {
          const Te = document.createElement("canvas");
          Te.width = Te.height = 256;
          const Ie = Te.getContext("2d"), Ve = Math.min(le.width, le.height);
          Ie.drawImage(
            le,
            (le.width - Ve) / 2,
            (le.height - Ve) / 2,
            Ve,
            Ve,
            0,
            0,
            256,
            256
          ), ne.portrait = Te.toDataURL("image/jpeg", 0.85).split(",")[1];
        } finally {
          le.close();
        }
      } catch {
        throw o(n(xt.decodeError, "Cannot decode image.")), Error();
      } finally {
        I.value = !1;
      }
    }
    const Y = $(() => d.value.portrait ?? d.value.thumbnail);
    async function G() {
      const re = d.value;
      if (!(u.value || I.value)) {
        u.value = !0;
        try {
          if (re.thumbnail) {
            const ne = await fetch(Ci + "/" + encodeURIComponent(re.id), {
              method: "PATCH",
              headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
              body: JSON.stringify(
                re.id === "owner" ? { portrait: "" } : { portrait: "", roleId: re.roleId, status: re.status }
              )
            });
            await Gn(ne), v.value = (...le) => M(...le);
          }
          re.thumbnail = "", delete re.portrait, s.value++;
        } catch (ne) {
          o(
            ne instanceof Wn ? ne.message : n(xt.removeError, "Could not remove photo.")
          );
        } finally {
          u.value = !1, r.value = !1;
        }
      }
    }
    async function j() {
      if (u.value || I.value || w.value === "details") return;
      const { id: re, roleId: ne, status: le, nextRole: Te, password: Ie, confirmation: Ve, portrait: Se } = d.value, ge = w.value === "create", $e = d.value.name.trim(), ot = d.value.firstName.trim(), je = d.value.lastName.trim(), Ke = d.value.email.trim().toLowerCase(), E = d.value.phone.trim().replace(/[۰-۹٠-٩]/g, (X) => String(X.charCodeAt(0) % 16)), A = (X, Q) => {
        o(n(X, Q));
      };
      if (ge || w.value === "profile") {
        const X = ge ? [ot, je] : [$e];
        if (X.some((Q) => !/[\p{L}]/u.test(Q) || /[\p{Cc}]/u.test(Q)))
          return A(xt.nameError, "Enter a valid name.");
        if (ge && ([...X.join(" ")].length > 90 || new TextEncoder().encode(X.join(" ")).length > 150))
          return A(xt.longName, "Full name exceeds 90 characters or 150 bytes.");
        if (!ge && [...$e].length > 90)
          return A(xt.nameError, "Enter a valid name.");
        if ((ge || E) && !/^09[0-9]{9}$/.test(E))
          return A(xt.phoneError, "Enter 11 digits starting with 09.");
        if (ge && (!/^[^@\s]+@[^@\s]+$/.test(Ke) || new TextEncoder().encode(Ke).length > 254))
          return A(xt.emailError, "Enter a valid email.");
      }
      if (ge || w.value === "password") {
        if ([...Ie].length < 12 || new TextEncoder().encode(Ie).length > 256)
          return A(
            xt.passwordError,
            "Use at least 12 characters and at most 256 bytes."
          );
        if (Ie !== Ve)
          return A(xt.confirmationError, "Passwords must match.");
      }
      if (S.value && !Te) return;
      const K = w.value === "profile", se = ge ? { firstName: ot, lastName: je, email: Ke, phone: E, password: Ie, confirmation: Ve, nextRole: Te } : {
        ...x.value ? {} : { roleId: ne, status: le },
        ...K ? {
          name: $e,
          phone: E,
          portrait: Se,
          ...P.value && d.value.enabled !== (le === "active") ? { nextStatus: d.value.enabled ? "active" : "disabled" } : {}
        } : S.value ? { nextRole: Te } : w.value === "password" ? { password: Ie, confirmation: Ve } : {}
      };
      u.value = !0;
      try {
        const X = await fetch(
          ge ? Ci : Ci + "/" + encodeURIComponent(re) + (K ? "" : "/" + w.value),
          {
            method: K ? "PATCH" : "POST",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify(se)
          }
        );
        await Gn(X), v.value = (...Q) => M(...Q), c.value = !1;
      } catch (X) {
        o(
          X instanceof Wn ? X.message : n(xt.saveError, "Could not save. Try again.")
        );
      } finally {
        u.value = !1;
      }
    }
    const B = $(() => [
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
        options: Object.entries(l).map(([re, { label: ne }]) => ({
          value: re,
          label: ne
        })),
        width: 110
      }
    ]);
    async function M({ page: re, size: ne, search: le, sort: Te, filters: Ie }, Ve) {
      const Se = new URLSearchParams({ page: re, size: ne, search: le });
      for (const { key: ot, desc: je } of Te)
        Se.append("sort", (je ? "-" : "") + ot);
      for (const ot of ["status", "role"])
        for (const je of Ie[ot] ?? []) Se.append(ot, je);
      const ge = await fetch("/admin/api/modules/users/members?" + Se, {
        signal: Ve
      });
      await Gn(ge);
      const $e = await ge.json();
      return Ve.aborted || (a.value = $e.roles, y.value = $e.assignable || []), $e;
    }
    return (re, ne) => (C(), F(pe, null, [
      N(qp, {
        error: h.value,
        onLoaded: ne[1] || (ne[1] = (le) => h.value = ""),
        onLoadError: p,
        class: "users-directory",
        title: n("فهرست کاربران", "User list"),
        locale: t ? "fa" : "en",
        columns: B.value,
        "storage-key": "users-directory",
        features: {
          filters: !0,
          actions: ["profile", "suspend", "approve", "activate", "role", "password"].some(k),
          hide: !0,
          pin: !0,
          reorder: !0,
          density: !0,
          persist: !0
        },
        "action-width": 164,
        "load-page": v.value,
        onOpen: ne[2] || (ne[2] = (le) => V(le))
      }, Ea({
        actions: T(({ row: le }) => [
          (C(!0), F(pe, null, qe(O(le), (Te) => (C(), H(Ze, {
            key: Te,
            size: "sm",
            variant: "soft",
            tone: _[Te][2],
            "icon-label": le.id === "owner" ? n("ویرایش نمایهٔ مالک", "Edit owner profile") : _[Te][0],
            title: _[Te][0],
            onClick: We((Ie) => V(le, Te), ["stop"])
          }, {
            icon: T(() => [
              N(De, {
                name: _[Te][1],
                size: 16
              }, null, 8, ["name"])
            ]),
            _: 2
          }, 1032, ["tone", "icon-label", "title", "onClick"]))), 128))
        ]),
        "cell-name": T(({ row: le }) => [
          L("span", Kx, [
            le.thumbnail ? (C(), F("img", {
              key: 0,
              alt: "",
              src: "data:image/jpeg;base64," + le.thumbnail
            }, null, 8, zx)) : (C(), F("span", Wx, z(Array.from(le.name || le.email)[0]), 1)),
            N(Ze, {
              size: "sm",
              variant: "ghost",
              tone: "info",
              "aria-label": _.details[0] + " " + le.email,
              onClick: We((Te) => V(le, "details"), ["stop"])
            }, {
              default: T(() => [
                L("bdi", null, z(le.name || "—"), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"])
          ])
        ]),
        "cell-email": T(({ value: le }) => [
          L("bdi", Gx, z(le), 1)
        ]),
        "cell-phone": T(({ value: le }) => [
          L("bdi", Yx, z(le || "—"), 1)
        ]),
        "cell-role": T(({ row: le }) => [
          le.id === "owner" ? (C(), H(m(ho), {
            key: 0,
            tone: "info"
          }, {
            default: T(() => [
              _e(z(n("مالک", "Owner")), 1)
            ]),
            _: 1
          })) : (C(), F("bdi", Xx, z(le.role || "—"), 1))
        ]),
        "cell-status": T(({ value: le }) => [
          N(m(ho), {
            tone: l[le].tone
          }, {
            default: T(() => [
              _e(z(l[le].label), 1)
            ]),
            _: 2
          }, 1032, ["tone"])
        ]),
        _: 2
      }, [
        k("create") ? {
          name: "toolbar",
          fn: T(() => [
            N(Ze, {
              variant: "soft",
              tone: m(kt).create.tone,
              onClick: ne[0] || (ne[0] = (le) => V({}, "create"))
            }, {
              default: T(() => [
                _e(z(_.create[0]), 1),
                N(De, { name: "plus" })
              ]),
              _: 1
            }, 8, ["tone"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["error", "title", "locale", "columns", "features", "load-page"]),
      N(al, {
        modelValue: c.value,
        "onUpdate:modelValue": ne[17] || (ne[17] = (le) => c.value = le),
        title: ["profile", "details"].includes(w.value) ? n("نمایه کاربر", "User profile") : _[w.value][0],
        drawer: ""
      }, {
        default: T(() => [
          L("form", {
            novalidate: "",
            class: "owner-profile",
            onSubmit: We(j, ["prevent"])
          }, [
            w.value === "create" && !y.value.length && i.value ? (C(), H(m(il), {
              key: 0,
              dismissible: "",
              tone: "info",
              class: "role-help",
              onDismiss: ne[3] || (ne[3] = (le) => i.value = !1)
            }, {
              default: T(() => [
                N(De, {
                  name: "info",
                  size: 18
                }),
                L("span", null, z(n(
                  "برای افزودن یا تأیید کاربر، ابتدا یک نقش قابل واگذاری در مدیریت دسترسی تعریف کنید.",
                  "Create an assignable IAM role to add or approve members."
                )), 1)
              ]),
              _: 1
            })) : Z("", !0),
            w.value === "profile" || w.value === "details" ? (C(), F(pe, { key: 1 }, [
              L("div", Jx, [
                Y.value ? (C(), F("img", {
                  key: 0,
                  src: "data:image/jpeg;base64," + Y.value,
                  alt: ""
                }, null, 8, Zx)) : (C(), F("span", Qx, z((d.value.name || d.value.email || "—")[0]), 1)),
                L("div", ek, [
                  L("strong", null, [
                    L("bdi", null, z(d.value.name || "—"), 1)
                  ]),
                  L("small", null, z(d.value.role || "—"), 1)
                ]),
                w.value === "profile" ? (C(), H(Xo, {
                  key: 2,
                  kind: "switch",
                  modelValue: d.value.enabled,
                  "onUpdate:modelValue": ne[4] || (ne[4] = (le) => d.value.enabled = le),
                  disabled: u.value || !P.value,
                  "aria-label": n("وضعیت کاربر", "User status")
                }, {
                  default: T(() => [
                    _e(z(l[d.value.status === "pending" ? "pending" : d.value.enabled ? "active" : "disabled"].label), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue", "disabled", "aria-label"])) : d.value.status ? (C(), H(m(ho), {
                  key: 3,
                  tone: l[d.value.status].tone
                }, {
                  default: T(() => [
                    _e(z(l[d.value.status].label), 1)
                  ]),
                  _: 1
                }, 8, ["tone"])) : Z("", !0)
              ]),
              w.value === "details" ? (C(), F("dl", tk, [
                L("dt", null, z(n("ایمیل ورود", "Sign-in email")), 1),
                L("dd", null, [
                  L("bdi", nk, z(d.value.email || "—"), 1)
                ]),
                L("dt", null, z(n("شماره همراه", "Mobile")), 1),
                L("dd", null, [
                  L("bdi", ok, z(d.value.phone || "—"), 1)
                ]),
                L("dt", null, z(n("شناسه کاربر", "User ID")), 1),
                L("dd", null, [
                  L("bdi", lk, z(d.value.id), 1)
                ])
              ])) : Z("", !0)
            ], 64)) : w.value === "create" ? (C(), F(pe, { key: 2 }, [
              N(Gt, {
                modelValue: d.value.firstName,
                "onUpdate:modelValue": ne[5] || (ne[5] = (le) => d.value.firstName = le),
                label: n("نام", "First name"),
                required: "",
                maxlength: "90",
                autocomplete: "given-name"
              }, null, 8, ["modelValue", "label"]),
              N(Gt, {
                modelValue: d.value.lastName,
                "onUpdate:modelValue": ne[6] || (ne[6] = (le) => d.value.lastName = le),
                label: n("نام خانوادگی", "Last name"),
                required: "",
                maxlength: "90",
                autocomplete: "family-name"
              }, null, 8, ["modelValue", "label"]),
              N(Gt, {
                modelValue: d.value.email,
                "onUpdate:modelValue": ne[7] || (ne[7] = (le) => d.value.email = le),
                label: n("ایمیل", "Email"),
                type: "email",
                required: "",
                maxlength: "254",
                dir: "ltr",
                autocomplete: "email"
              }, null, 8, ["modelValue", "label"]),
              N(Gt, {
                modelValue: d.value.phone,
                "onUpdate:modelValue": ne[8] || (ne[8] = (le) => d.value.phone = le),
                label: n("شماره همراه", "Mobile"),
                type: "tel",
                required: "",
                maxlength: "11",
                dir: "ltr",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"])
            ], 64)) : (C(), F(pe, { key: 3 }, [
              L("bdi", null, z(d.value.name || d.value.email), 1),
              L("small", null, z(w.value === "approve" ? n(
                "با تأیید، ورود با نقش انتخابی ممکن می‌شود.",
                "Approval enables sign-in with this role."
              ) : n(
                "نشست‌های قبلی این کاربر بسته می‌شوند.",
                "Existing sessions will end."
              )), 1)
            ], 64)),
            S.value ? (C(), H(eu, {
              key: 4,
              modelValue: d.value.nextRole,
              "onUpdate:modelValue": ne[9] || (ne[9] = (le) => d.value.nextRole = le),
              options: y.value.filter(
                (le) => w.value === "activate" && !k("role") ? le.value === d.value.roleId : w.value !== "role" || le.value !== d.value.roleId
              ),
              "show-label": "",
              label: n("نقش", "Role"),
              grouped: !1,
              required: ""
            }, null, 8, ["modelValue", "options", "label"])) : Z("", !0),
            w.value === "password" || w.value === "create" ? (C(), F(pe, { key: 5 }, [
              N(Ac, {
                modelValue: d.value.password,
                "onUpdate:modelValue": ne[10] || (ne[10] = (le) => d.value.password = le),
                "show-label": n("نمایش رمز", "Show password"),
                label: n("رمز جدید", "New password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"]),
              N(Ac, {
                modelValue: d.value.confirmation,
                "onUpdate:modelValue": ne[11] || (ne[11] = (le) => d.value.confirmation = le),
                "show-label": n("نمایش تکرار رمز", "Show confirmation"),
                label: n("تکرار رمز", "Confirm password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"])
            ], 64)) : Z("", !0),
            w.value === "profile" ? (C(), F(pe, { key: 6 }, [
              N(Gt, {
                modelValue: d.value.name,
                "onUpdate:modelValue": ne[12] || (ne[12] = (le) => d.value.name = le),
                label: n("نام و نام خانوادگی", "Full name"),
                required: "",
                maxlength: "90",
                autocomplete: "name"
              }, null, 8, ["modelValue", "label"]),
              N(Gt, {
                modelValue: d.value.phone,
                "onUpdate:modelValue": ne[13] || (ne[13] = (le) => d.value.phone = le),
                label: n("شمارهٔ تماس", "Phone"),
                type: "tel",
                dir: "ltr",
                maxlength: "11",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"]),
              N(Gt, {
                modelValue: d.value.email,
                "onUpdate:modelValue": ne[14] || (ne[14] = (le) => d.value.email = le),
                label: n("ایمیل ورود", "Sign-in email"),
                readonly: "",
                dir: "ltr"
              }, null, 8, ["modelValue", "label"]),
              L("div", ik, [
                (C(), H(Hx, {
                  key: d.value.id + s.value,
                  single: "",
                  automatic: "",
                  extensions: ".jpg,.jpeg,.png,.webp",
                  "max-m-b": 5,
                  upload: U
                })),
                Y.value ? (C(), H(Ze, {
                  key: 0,
                  class: "remove-photo",
                  variant: "soft",
                  tone: m(kt).delete.tone,
                  disabled: u.value || I.value,
                  size: "sm",
                  "icon-label": n("حذف تصویر", "Remove photo"),
                  onClick: ne[15] || (ne[15] = (le) => r.value = !0)
                }, {
                  icon: T(() => [
                    N(De, { name: "trash" })
                  ]),
                  _: 1
                }, 8, ["tone", "disabled", "icon-label"])) : Z("", !0)
              ])
            ], 64)) : Z("", !0),
            w.value !== "details" ? (C(), F("div", ak, [
              ["create", "profile"].includes(w.value) ? (C(), H($l, {
                key: 0,
                intent: "save",
                type: "submit",
                busy: u.value,
                disabled: I.value || S.value && !d.value.nextRole
              }, {
                default: T(() => [
                  t ? Z("", !0) : (C(), F(pe, { key: 0 }, [
                    _e("Save")
                  ], 64))
                ]),
                _: 1
              }, 8, ["busy", "disabled"])) : (C(), H($l, {
                key: 1,
                type: "submit",
                busy: u.value,
                disabled: I.value || S.value && !d.value.nextRole,
                tone: _[w.value][2]
              }, {
                default: T(() => [
                  _e(z(_[w.value][0]), 1)
                ]),
                _: 1
              }, 8, ["busy", "disabled", "tone"]))
            ])) : Z("", !0)
          ], 32),
          N(al, {
            modelValue: r.value,
            "onUpdate:modelValue": ne[16] || (ne[16] = (le) => r.value = le),
            title: n("تصویر نمایه حذف شود؟", "Remove profile photo?")
          }, {
            default: T(() => [
              L("div", rk, [
                N($l, {
                  intent: "delete",
                  busy: u.value,
                  onClick: G
                }, {
                  default: T(() => [
                    _e(z(n("حذف", "Delete")), 1)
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
}, uk = /* @__PURE__ */ ti(sk, [["__scopeId", "data-v-69454ffd"]]), ck = ["aria-busy"], dk = { class: "package-row" }, fk = { class: "package-actions" }, pk = ["data-package"], vk = { class: "package-row" }, hk = { class: "package-title" }, mk = { dir: "ltr" }, gk = { class: "package-row" }, yk = { class: "package-meta" }, bk = { class: "package-actions" }, _k = { key: 0 }, wk = { dir: "ltr" }, Ck = { key: 1 }, Tc = "/api/v1/plugins", xk = {
  __name: "PluginManager",
  setup(e) {
    const t = (p, v) => document.documentElement.lang === "fa" ? p : v, n = Ba(), o = q(), l = q(!1), i = q(), a = $({
      get: () => !!i.value,
      set: (p) => {
        !p && !l.value && (i.value = null);
      }
    }), r = q();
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
          i.value = null, n(v instanceof Wn ? v.message : ua.connection), p && !p.file && (o.value = null);
        } finally {
          l.value = !1;
        }
      }
    }
    return Be(() => h()), (p, v) => {
      var y;
      return C(), F(pe, null, [
        L("section", {
          class: "packages",
          "aria-busy": l.value
        }, [
          L("div", dk, [
            L("h2", null, z(t("بسته‌های پلاگین", "Plugin packages")), 1),
            L("div", fk, [
              L("input", {
                hidden: "",
                type: "file",
                accept: ".zip,application/zip",
                ref: (w) => r.value = w,
                onChange: s
              }, null, 544),
              N(Ze, {
                tone: "info",
                variant: "soft",
                disabled: l.value || !o.value,
                onClick: v[0] || (v[0] = (w) => r.value.click())
              }, {
                default: T(() => [
                  _e(z(c.zip[0]), 1),
                  N(De, {
                    name: "upload",
                    size: 16
                  })
                ]),
                _: 1
              }, 8, ["disabled"]),
              N(Ze, {
                variant: "ghost",
                tone: "neutral",
                size: "sm",
                disabled: l.value,
                onClick: v[1] || (v[1] = (w) => h())
              }, {
                default: T(() => [
                  _e(z(t("به‌روزرسانی فهرست", "Refresh")), 1),
                  N(De, {
                    name: "rotate-ccw",
                    size: 16
                  })
                ]),
                _: 1
              }, 8, ["disabled"])
            ])
          ]),
          o.value ? Z("", !0) : (C(), H(m(il), {
            key: 0,
            tone: l.value ? "info" : "warning"
          }, {
            default: T(() => [
              _e(z(l.value ? t("در حال دریافت فهرست…", "Loading…") : t("فهرست را دوباره دریافت کنید.", "Refresh to get the latest list.")), 1)
            ]),
            _: 1
          }, 8, ["tone"])),
          (C(!0), F(pe, null, qe((y = o.value) == null ? void 0 : y.packages, (w) => {
            var _;
            return C(), F("article", {
              "data-package": w.id,
              key: w.id
            }, [
              L("div", vk, [
                L("div", hk, [
                  N(De, {
                    name: "package",
                    size: 22
                  }),
                  L("h3", null, z(t(w.title, w.english) || w.id), 1),
                  L("bdi", mk, "v" + z(w.version), 1),
                  (_ = o.value.installed[w.id]) != null && _.digest ? (C(), H(m(ho), {
                    key: 0,
                    tone: "info"
                  }, {
                    default: T(() => [...v[4] || (v[4] = [
                      _e("ZIP", -1)
                    ])]),
                    _: 1
                  })) : Z("", !0)
                ]),
                N(m(ho), {
                  tone: u(o.value.installed[w.id])[1]
                }, {
                  default: T(() => [
                    _e(z(u(o.value.installed[w.id])[0]), 1)
                  ]),
                  _: 2
                }, 1032, ["tone"])
              ]),
              L("div", gk, [
                L("div", yk, [
                  L("span", null, [
                    _e(z(t("ماژول", "Module")) + " ", 1),
                    L("bdi", null, z(w.modules.join(", ")), 1)
                  ]),
                  L("span", null, [
                    _e(z(t("پیش‌نیاز", "Requires")) + " ", 1),
                    L("bdi", null, z(w.requires.join(", ") || "—"), 1)
                  ])
                ]),
                L("div", bk, [
                  (C(!0), F(pe, null, qe(d(w), (b) => (C(), H(Ze, {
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
                      _e(z(c[b][0]), 1),
                      N(De, {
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
        N(al, {
          modelValue: a.value,
          "onUpdate:modelValue": v[3] || (v[3] = (w) => a.value = w),
          title: i.value ? c[i.value.action][0] : ""
        }, Ea({
          default: T(() => [
            i.value ? (C(), F(pe, { key: 0 }, [
              i.value.file ? Z("", !0) : (C(), F("strong", _k, [
                L("bdi", wk, z(i.value.id) + " · v" + z(i.value.version), 1)
              ])),
              i.value.file ? (C(), F("p", Ck, [
                L("bdi", null, z(i.value.file.name), 1)
              ])) : Z("", !0),
              L("p", null, z(c[i.value.action][3]), 1),
              i.value.action === "rollback" ? (C(), H(m(il), { key: 2 }, {
                default: T(() => [
                  _e(z(t("وضعیت پس از بازگشت", "Restored state")) + " · " + z(u(o.value.previous.installed[i.value.id])[0]), 1)
                ]),
                _: 1
              })) : Z("", !0)
            ], 64)) : Z("", !0)
          ]),
          _: 2
        }, [
          i.value ? {
            name: "footer",
            fn: T(() => [
              N($l, {
                tone: c[i.value.action][1],
                busy: l.value,
                onClick: v[2] || (v[2] = (w) => h(i.value))
              }, {
                default: T(() => [
                  _e(z(t("تأیید", "Confirm")), 1)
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
    function o(a) {
      t.value && (a.type === "click" && !a.target.closest("a, .mini-nav button") || (t.value = !1, a.type === "keydown" && n.value.focus()));
    }
    const l = Ut(e, "dark"), i = Ut(e, "rail");
    return (a, r) => (C(), F(pe, null, [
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
              onClick: r[0] || (r[0] = (s) => t.value = !t.value),
              onKeydown: ut(o, ["esc"])
            }, [
              N(De, {
                name: "panel-right",
                size: 20
              })
            ], 40, Ok),
            L("a", {
              class: "brand",
              href: e.home
            }, z(e.brand), 9, Ak),
            r[3] || (r[3] = L("span", { class: "divider" }, null, -1)),
            L("strong", null, z(e.title), 1),
            ae(a.$slots, "version")
          ]),
          L("div", Tk, [
            ae(a.$slots, "actions"),
            L("button", {
              class: "icon outline",
              "aria-label": l.value ? e.lightLabel : e.darkLabel,
              "aria-pressed": l.value,
              onClick: r[1] || (r[1] = (s) => l.value = !l.value)
            }, [
              N(De, {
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
            i.value ? Z("", !0) : (C(), F("b", Rk, z(e.menu), 1)),
            L("button", {
              "aria-label": i.value ? e.expandLabel : e.collapseLabel,
              "aria-expanded": !i.value,
              onClick: r[2] || (r[2] = (s) => {
                i.value = !i.value, a.$emit("toggle");
              })
            }, [
              N(De, {
                name: "panel-right",
                size: 18
              })
            ], 8, $k)
          ]),
          ae(a.$slots, "navigation")
        ], 34),
        L("main", null, [
          ae(a.$slots, "default")
        ])
      ], 2)
    ], 64));
  }
}, Mk = ["disabled"], Dk = ["aria-current", "aria-label", "title"], qk = { key: 0 }, Vk = { key: 0 }, Lk = ["href", "aria-current", "title", "aria-label"], Nk = { key: 0 }, Bk = { class: "heading" }, jk = { class: "between page-path" }, Uk = ["title", "src"], Hk = {
  __name: "Panel",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (S, P) => t ? S : P, o = n("مستندات توسعه", "Developer documentation"), l = n("پیشخوان", "Dashboard"), i = /* @__PURE__ */ Object.assign({
      "./modules/accessmanager/pages/accessmanager.vue": Ix,
      "./modules/users/pages/users.vue": uk
    });
    function a({ module: S, bundle: P, export: I }) {
      return /* @__PURE__ */ vd(
        () => new Promise((U, Y) => {
          window.CarvanakVue = tg, window.CarvanakUI = { Button: Ze, Glyph: De };
          const G = document.createElement("script");
          G.src = "/api/v1/plugins/assets/" + S + "/" + P + "/page.js", G.onload = () => window[I] ? U(window[I]) : Y(new Error("Missing package export")), G.onerror = Y, document.head.append(G);
        })
      );
    }
    const r = Array.from(
      document.querySelectorAll("template[data-page]"),
      ({ dataset: S }) => ({
        ...S,
        component: S.bundle ? a(S) : S.module === "plugins" ? kk : i["./modules/" + S.module + "/pages/" + S.page + ".vue"]
      })
    ).filter((S) => S.component), s = [...new Set(r.map((S) => S.group))], c = q(location.hash.slice(1)), u = q(""), d = q(null), h = {
      panel: n("رابط پنل", "Panel API"),
      service: n("سرویس مستقل", "Standalone API"),
      iam: n("ارتباط بین سرویس‌ها", "Service to service"),
      identity: n("راهنمای احراز هویت", "Authentication guide")
    };
    function p(S) {
      const P = S.currentTarget.contentDocument;
      if (!P) return;
      const I = new URL(P.URL);
      u.value = I.pathname === "/admin/docs/identity" && I.searchParams.get("guide") === "auth" ? h.identity : h[P.documentElement.dataset.source] || h.panel;
    }
    function v(S) {
      S.preventDefault();
      const P = d.value;
      P && P.contentWindow.location.replace(P.src);
    }
    const y = () => {
      u.value = "", c.value = location.hash.slice(1);
    };
    window.addEventListener("hashchange", y), _t(() => window.removeEventListener("hashchange", y));
    const w = $(() => c.value.endsWith("/scalar")), _ = $(
      () => r.find((S) => S.page === c.value.replace(/\/scalar$/, ""))
    ), b = $(() => {
      var P, I;
      if (((P = _.value) == null ? void 0 : P.module) === "plugins") return _.value.title;
      const S = (I = _.value) == null ? void 0 : I.moduleTitle;
      return S ? n("ماژول " + S, S + " module") : l;
    }), f = $(() => {
      var S;
      return ((S = _.value) == null ? void 0 : S.title) ?? l;
    }), g = q(localStorage.getItem("admin-theme") === "dark"), k = q(!1), O = q(!1), R = Ba();
    jt(() => {
      document.body.classList.toggle("dark", g.value), localStorage.setItem("admin-theme", g.value ? "dark" : "light");
    });
    async function V() {
      O.value = !0;
      try {
        const S = await fetch("/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
          body: "{}"
        });
        if (S.status === 204) return location.replace("/admin");
        R(await Ip(S) || ua.logout);
      } catch {
        R(ua.connection);
      }
      O.value = !1;
    }
    function x() {
      location.hash = _.value.page + (w.value ? "" : "/scalar");
    }
    return (S, P) => (C(), H(Fk, {
      dark: g.value,
      "onUpdate:dark": P[0] || (P[0] = (I) => g.value = I),
      rail: k.value,
      "onUpdate:rail": P[1] || (P[1] = (I) => k.value = I),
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
          N(De, { name: "log-out" }),
          _e(z(n("خروج", "Sign out")), 1)
        ], 8, Mk)
      ]),
      navigation: T(() => [
        L("nav", {
          class: it(k.value ? "mini-nav" : "catalog-nav")
        }, [
          L("a", {
            href: "/admin",
            "aria-current": _.value ? void 0 : "page",
            "aria-label": m(l),
            title: m(l)
          }, [
            N(De, {
              name: "layout-dashboard",
              size: 17
            }),
            k.value ? Z("", !0) : (C(), F("span", qk, z(m(l)), 1))
          ], 8, Dk),
          (C(), F(pe, null, qe(s, (I) => (C(), F(pe, { key: I }, [
            k.value ? Z("", !0) : (C(), F("h3", Vk, z(I), 1)),
            (C(!0), F(pe, null, qe(m(r).filter((U) => U.group === I), (U) => (C(), F("a", {
              key: U.page,
              href: "#" + U.page,
              "aria-current": _.value === U ? "page" : void 0,
              title: U.title,
              "aria-label": U.title
            }, [
              N(De, {
                name: U.icon,
                size: 17
              }, null, 8, ["name"]),
              k.value ? Z("", !0) : (C(), F("span", Nk, z(U.title), 1))
            ], 8, Lk))), 128))
          ], 64))), 64))
        ], 2)
      ]),
      default: T(() => [
        L("div", Bk, [
          L("h1", null, z(b.value), 1)
        ]),
        L("div", jk, [
          N(m(Rp), {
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
          _.value ? (C(), H(Ze, {
            key: 0,
            size: "sm",
            tone: "info",
            variant: "soft",
            onClick: x
          }, {
            default: T(() => [
              _e(z(w.value ? n("بازگشت", "Back") : m(o)), 1),
              N(De, {
                name: w.value ? "chevron-left" : "clipboard-list"
              }, null, 8, ["name"])
            ]),
            _: 1
          })) : Z("", !0)
        ]),
        _.value ? (C(), F(pe, { key: 0 }, [
          w.value ? (C(), F("iframe", {
            key: 0,
            ref_key: "docsFrame",
            ref: d,
            onLoad: p,
            onScalarSource: p,
            title: m(o),
            src: "/admin/docs/" + encodeURIComponent(_.value.module) + "?panel=1&mode=" + (g.value ? "dark" : "light")
          }, null, 40, Uk)) : (C(), H(Xl(_.value.component), {
            key: _.value.page
          }))
        ], 64)) : Z("", !0)
      ]),
      _: 1
    }, 8, ["dark", "rail", "brand", "title", "menu", "light-label", "dark-label", "expand-label", "collapse-label"]));
  }
}, Kk = /* @__PURE__ */ ti(Hk, [["__scopeId", "data-v-992cd9a7"]]);
Ji({ render: () => pt(o1, null, () => pt(Kk)) }).mount(
  "#lab"
);
