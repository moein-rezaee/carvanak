var kp = Object.defineProperty;
var Ha = (e) => {
  throw TypeError(e);
};
var Op = (e, t, n) => t in e ? kp(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Ht = (e, t, n) => Op(e, typeof t != "symbol" ? t + "" : t, n), Ap = (e, t, n) => t.has(e) || Ha("Cannot " + n);
var hl = (e, t, n) => (Ap(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Ka = (e, t, n) => t.has(e) ? Ha("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function is(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const De = {}, Lo = [], Wt = () => {
}, yc = () => !1, Ul = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Kr = (e) => e.startsWith("onUpdate:"), Ye = Object.assign, Wr = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Tp = Object.prototype.hasOwnProperty, je = (e, t) => Tp.call(e, t), be = Array.isArray, qo = (e) => nl(e) === "[object Map]", _o = (e) => nl(e) === "[object Set]", Wa = (e) => nl(e) === "[object Date]", Pp = (e) => nl(e) === "[object RegExp]", Se = (e) => typeof e == "function", nt = (e) => typeof e == "string", nn = (e) => typeof e == "symbol", ze = (e) => e !== null && typeof e == "object", zr = (e) => (ze(e) || Se(e)) && Se(e.then) && Se(e.catch), bc = Object.prototype.toString, nl = (e) => bc.call(e), Rp = (e) => nl(e).slice(8, -1), ss = (e) => nl(e) === "[object Object]", Gr = (e) => nt(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, No = /* @__PURE__ */ is(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), rs = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, Ip = /-\w/g, dt = rs(
  (e) => e.replace(Ip, (t) => t.slice(1).toUpperCase())
), $p = /\B([A-Z])/g, Dt = rs(
  (e) => e.replace($p, "-$1").toLowerCase()
), Hl = rs((e) => e.charAt(0).toUpperCase() + e.slice(1)), Vo = rs(
  (e) => e ? `on${Hl(e)}` : ""
), Rt = (e, t) => !Object.is(e, t), Bo = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, wc = (e, t, n, o = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: o,
    value: n
  });
}, Ti = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, Pi = (e) => {
  const t = nt(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let za;
const as = () => za || (za = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {}), Fp = "Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol", Mp = /* @__PURE__ */ is(Fp);
function zt(e) {
  if (be(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const o = e[n], l = nt(o) ? Np(o) : zt(o);
      if (l)
        for (const i in l)
          t[i] = l[i];
    }
    return t;
  } else if (nt(e) || ze(e))
    return e;
}
const Dp = /;(?![^(]*\))/g, Lp = /:([^]+)/, qp = /\/\*[^]*?\*\//g;
function Np(e) {
  const t = {};
  return e.replace(qp, "").split(Dp).forEach((n) => {
    if (n) {
      const o = n.split(Lp);
      o.length > 1 && (t[o[0].trim()] = o[1].trim());
    }
  }), t;
}
function ot(e) {
  let t = "";
  if (nt(e))
    t = e;
  else if (be(e))
    for (let n = 0; n < e.length; n++) {
      const o = ot(e[n]);
      o && (t += o + " ");
    }
  else if (ze(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function Pn(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !nt(t) && (e.class = ot(t)), n && (e.style = zt(n)), e;
}
const Vp = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Bp = /* @__PURE__ */ is(Vp);
function _c(e) {
  return !!e || e === "";
}
function jp(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let o = 0; n && o < e.length; o++)
    n = Yn(e[o], t[o]);
  return n;
}
function Yn(e, t) {
  if (e === t) return !0;
  let n = Wa(e), o = Wa(t);
  if (n || o)
    return n && o ? e.getTime() === t.getTime() : !1;
  if (n = nn(e), o = nn(t), n || o)
    return e === t;
  if (n = be(e), o = be(t), n || o)
    return n && o ? jp(e, t) : !1;
  if (n = ze(e), o = ze(t), n || o) {
    if (!n || !o)
      return !1;
    const l = Object.keys(e).length, i = Object.keys(t).length;
    if (l !== i)
      return !1;
    for (const s in e) {
      const r = e.hasOwnProperty(s), a = t.hasOwnProperty(s);
      if (r && !a || !r && a || !Yn(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function us(e, t) {
  return e.findIndex((n) => Yn(n, t));
}
const Cc = (e) => !!(e && e.__v_isRef === !0), Y = (e) => nt(e) ? e : e == null ? "" : be(e) || ze(e) && (e.toString === bc || !Se(e.toString)) ? Cc(e) ? Y(e.value) : JSON.stringify(e, xc, 2) : String(e), xc = (e, t) => Cc(t) ? xc(e, t.value) : qo(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [o, l], i) => (n[Ms(o, i) + " =>"] = l, n),
    {}
  )
} : _o(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Ms(n))
} : nn(t) ? Ms(t) : ze(t) && !be(t) && !ss(t) ? String(t) : t, Ms = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    nn(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
function Up(e) {
  return e == null ? "initial" : typeof e == "string" ? e === "" ? " " : e : String(e);
}
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let xt;
class Yr {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = xt, !t && xt && (this.index = (xt.scopes || (xt.scopes = [])).push(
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
      const n = xt;
      try {
        return xt = this, t();
      } finally {
        xt = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = xt, xt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (xt = this.prevScope, this.prevScope = void 0);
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
function Xr(e) {
  return new Yr(e);
}
function Co() {
  return xt;
}
function xo(e, t = !1) {
  xt && xt.cleanups.push(e);
}
let Ze;
const Ds = /* @__PURE__ */ new WeakSet();
class Pl {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, xt && xt.active && xt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Ds.has(this) && (Ds.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Sc(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ga(this), kc(this);
    const t = Ze, n = tn;
    Ze = this, tn = !0;
    try {
      return this.fn();
    } finally {
      Oc(this), Ze = t, tn = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Qr(t);
      this.deps = this.depsTail = void 0, Ga(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Ds.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    dr(this) && this.run();
  }
  get dirty() {
    return dr(this);
  }
}
let Ec = 0, El, Sl;
function Sc(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Sl, Sl = e;
    return;
  }
  e.next = El, El = e;
}
function Jr() {
  Ec++;
}
function Zr() {
  if (--Ec > 0)
    return;
  if (Sl) {
    let t = Sl;
    for (Sl = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; El; ) {
    let t = El;
    for (El = void 0; t; ) {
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
function kc(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Oc(e) {
  let t, n = e.depsTail, o = n;
  for (; o; ) {
    const l = o.prevDep;
    o.version === -1 ? (o === n && (n = l), Qr(o), Hp(o)) : t = o, o.dep.activeLink = o.prevActiveLink, o.prevActiveLink = void 0, o = l;
  }
  e.deps = t, e.depsTail = n;
}
function dr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Ac(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Ac(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Rl) || (e.globalVersion = Rl, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !dr(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Ze, o = tn;
  Ze = e, tn = !0;
  try {
    kc(e);
    const l = e.fn(e._value);
    (t.version === 0 || Rt(l, e._value)) && (e.flags |= 128, e._value = l, t.version++);
  } catch (l) {
    throw t.version++, l;
  } finally {
    Ze = n, tn = o, Oc(e), e.flags &= -3;
  }
}
function Qr(e, t = !1) {
  const { dep: n, prevSub: o, nextSub: l } = e;
  if (o && (o.nextSub = l, e.prevSub = void 0), l && (l.prevSub = o, e.nextSub = void 0), n.subs === e && (n.subs = o, !o && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      Qr(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Hp(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
function Kp(e, t) {
  e.effect instanceof Pl && (e = e.effect.fn);
  const n = new Pl(e);
  t && Ye(n, t);
  try {
    n.run();
  } catch (l) {
    throw n.stop(), l;
  }
  const o = n.run.bind(n);
  return o.effect = n, o;
}
function Wp(e) {
  e.effect.stop();
}
let tn = !0;
const Tc = [];
function xn() {
  Tc.push(tn), tn = !1;
}
function En() {
  const e = Tc.pop();
  tn = e === void 0 ? !0 : e;
}
function Ga(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = Ze;
    Ze = void 0;
    try {
      t();
    } finally {
      Ze = n;
    }
  }
}
let Rl = 0;
class zp {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class cs {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Ze || !tn || Ze === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Ze)
      n = this.activeLink = new zp(Ze, this), Ze.deps ? (n.prevDep = Ze.depsTail, Ze.depsTail.nextDep = n, Ze.depsTail = n) : Ze.deps = Ze.depsTail = n, Pc(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const o = n.nextDep;
      o.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = o), n.prevDep = Ze.depsTail, n.nextDep = void 0, Ze.depsTail.nextDep = n, Ze.depsTail = n, Ze.deps === n && (Ze.deps = o);
    }
    return n;
  }
  trigger(t) {
    this.version++, Rl++, this.notify(t);
  }
  notify(t) {
    Jr();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Zr();
    }
  }
}
function Pc(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let o = t.deps; o; o = o.nextDep)
        Pc(o);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Ri = /* @__PURE__ */ new WeakMap(), ao = Symbol(
  ""
), fr = Symbol(
  ""
), Il = Symbol(
  ""
);
function Et(e, t, n) {
  if (tn && Ze) {
    let o = Ri.get(e);
    o || Ri.set(e, o = /* @__PURE__ */ new Map());
    let l = o.get(n);
    l || (o.set(n, l = new cs()), l.map = o, l.key = n), l.track();
  }
}
function bn(e, t, n, o, l, i) {
  const s = Ri.get(e);
  if (!s) {
    Rl++;
    return;
  }
  const r = (a) => {
    a && a.trigger();
  };
  if (Jr(), t === "clear")
    s.forEach(r);
  else {
    const a = be(e), c = a && Gr(n);
    if (a && n === "length") {
      const u = Number(o);
      s.forEach((d, h) => {
        (h === "length" || h === Il || !nn(h) && h >= u) && r(d);
      });
    } else
      switch ((n !== void 0 || s.has(void 0)) && r(s.get(n)), c && r(s.get(Il)), t) {
        case "add":
          a ? c && r(s.get("length")) : (r(s.get(ao)), qo(e) && r(s.get(fr)));
          break;
        case "delete":
          a || (r(s.get(ao)), qo(e) && r(s.get(fr)));
          break;
        case "set":
          qo(e) && r(s.get(ao));
          break;
      }
  }
  Zr();
}
function Gp(e, t) {
  const n = Ri.get(e);
  return n && n.get(t);
}
function Oo(e) {
  const t = Fe(e);
  return t === e ? t : (Et(t, "iterate", Il), Nt(e) ? t : t.map(mt));
}
function ds(e) {
  return Et(e = Fe(e), "iterate", Il), e;
}
const Yp = {
  __proto__: null,
  [Symbol.iterator]() {
    return Ls(this, Symbol.iterator, mt);
  },
  concat(...e) {
    return Oo(this).concat(
      ...e.map((t) => be(t) ? Oo(t) : t)
    );
  },
  entries() {
    return Ls(this, "entries", (e) => (e[1] = mt(e[1]), e));
  },
  every(e, t) {
    return hn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return hn(this, "filter", e, t, (n) => n.map(mt), arguments);
  },
  find(e, t) {
    return hn(this, "find", e, t, mt, arguments);
  },
  findIndex(e, t) {
    return hn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return hn(this, "findLast", e, t, mt, arguments);
  },
  findLastIndex(e, t) {
    return hn(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return hn(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return qs(this, "includes", e);
  },
  indexOf(...e) {
    return qs(this, "indexOf", e);
  },
  join(e) {
    return Oo(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return qs(this, "lastIndexOf", e);
  },
  map(e, t) {
    return hn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return ml(this, "pop");
  },
  push(...e) {
    return ml(this, "push", e);
  },
  reduce(e, ...t) {
    return Ya(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ya(this, "reduceRight", e, t);
  },
  shift() {
    return ml(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return hn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return ml(this, "splice", e);
  },
  toReversed() {
    return Oo(this).toReversed();
  },
  toSorted(e) {
    return Oo(this).toSorted(e);
  },
  toSpliced(...e) {
    return Oo(this).toSpliced(...e);
  },
  unshift(...e) {
    return ml(this, "unshift", e);
  },
  values() {
    return Ls(this, "values", mt);
  }
};
function Ls(e, t, n) {
  const o = ds(e), l = o[t]();
  return o !== e && !Nt(e) && (l._next = l.next, l.next = () => {
    const i = l._next();
    return i.done || (i.value = n(i.value)), i;
  }), l;
}
const Xp = Array.prototype;
function hn(e, t, n, o, l, i) {
  const s = ds(e), r = s !== e && !Nt(e), a = s[t];
  if (a !== Xp[t]) {
    const d = a.apply(e, i);
    return r ? mt(d) : d;
  }
  let c = n;
  s !== e && (r ? c = function(d, h) {
    return n.call(this, mt(d), h, e);
  } : n.length > 2 && (c = function(d, h) {
    return n.call(this, d, h, e);
  }));
  const u = a.call(s, c, o);
  return r && l ? l(u) : u;
}
function Ya(e, t, n, o) {
  const l = ds(e);
  let i = n;
  return l !== e && (Nt(e) ? n.length > 3 && (i = function(s, r, a) {
    return n.call(this, s, r, a, e);
  }) : i = function(s, r, a) {
    return n.call(this, s, mt(r), a, e);
  }), l[t](i, ...o);
}
function qs(e, t, n) {
  const o = Fe(e);
  Et(o, "iterate", Il);
  const l = o[t](...n);
  return (l === -1 || l === !1) && vs(n[0]) ? (n[0] = Fe(n[0]), o[t](...n)) : l;
}
function ml(e, t, n = []) {
  xn(), Jr();
  const o = Fe(e)[t].apply(e, n);
  return Zr(), En(), o;
}
const Jp = /* @__PURE__ */ is("__proto__,__v_isRef,__isVue"), Rc = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(nn)
);
function Zp(e) {
  nn(e) || (e = String(e));
  const t = Fe(this);
  return Et(t, "has", e), t.hasOwnProperty(e);
}
class Ic {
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
      return o === (l ? i ? qc : Lc : i ? Dc : Mc).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(o) ? t : void 0;
    const s = be(t);
    if (!l) {
      let a;
      if (s && (a = Yp[n]))
        return a;
      if (n === "hasOwnProperty")
        return Zp;
    }
    const r = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      it(t) ? t : o
    );
    if ((nn(n) ? Rc.has(n) : Jp(n)) || (l || Et(t, "get", n), i))
      return r;
    if (it(r)) {
      const a = s && Gr(n) ? r : r.value;
      return l && ze(a) ? Ii(a) : a;
    }
    return ze(r) ? l ? Ii(r) : Rn(r) : r;
  }
}
class $c extends Ic {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, o, l) {
    let i = t[n];
    if (!this._isShallow) {
      const a = Sn(i);
      if (!Nt(o) && !Sn(o) && (i = Fe(i), o = Fe(o)), !be(t) && it(i) && !it(o))
        return a || (i.value = o), !0;
    }
    const s = be(t) && Gr(n) ? Number(n) < t.length : je(t, n), r = Reflect.set(
      t,
      n,
      o,
      it(t) ? t : l
    );
    return t === Fe(l) && (s ? Rt(o, i) && bn(t, "set", n, o) : bn(t, "add", n, o)), r;
  }
  deleteProperty(t, n) {
    const o = je(t, n);
    t[n];
    const l = Reflect.deleteProperty(t, n);
    return l && o && bn(t, "delete", n, void 0), l;
  }
  has(t, n) {
    const o = Reflect.has(t, n);
    return (!nn(n) || !Rc.has(n)) && Et(t, "has", n), o;
  }
  ownKeys(t) {
    return Et(
      t,
      "iterate",
      be(t) ? "length" : ao
    ), Reflect.ownKeys(t);
  }
}
class Fc extends Ic {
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
const Qp = /* @__PURE__ */ new $c(), ev = /* @__PURE__ */ new Fc(), tv = /* @__PURE__ */ new $c(!0), nv = /* @__PURE__ */ new Fc(!0), pr = (e) => e, Zl = (e) => Reflect.getPrototypeOf(e);
function ov(e, t, n) {
  return function(...o) {
    const l = this.__v_raw, i = Fe(l), s = qo(i), r = e === "entries" || e === Symbol.iterator && s, a = e === "keys" && s, c = l[e](...o), u = n ? pr : t ? Fi : mt;
    return !t && Et(
      i,
      "iterate",
      a ? fr : ao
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
function Ql(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function lv(e, t) {
  const n = {
    get(l) {
      const i = this.__v_raw, s = Fe(i), r = Fe(l);
      e || (Rt(l, r) && Et(s, "get", l), Et(s, "get", r));
      const { has: a } = Zl(s), c = t ? pr : e ? Fi : mt;
      if (a.call(s, l))
        return c(i.get(l));
      if (a.call(s, r))
        return c(i.get(r));
      i !== s && i.get(l);
    },
    get size() {
      const l = this.__v_raw;
      return !e && Et(Fe(l), "iterate", ao), l.size;
    },
    has(l) {
      const i = this.__v_raw, s = Fe(i), r = Fe(l);
      return e || (Rt(l, r) && Et(s, "has", l), Et(s, "has", r)), l === r ? i.has(l) : i.has(l) || i.has(r);
    },
    forEach(l, i) {
      const s = this, r = s.__v_raw, a = Fe(r), c = t ? pr : e ? Fi : mt;
      return !e && Et(a, "iterate", ao), r.forEach((u, d) => l.call(i, c(u), c(d), s));
    }
  };
  return Ye(
    n,
    e ? {
      add: Ql("add"),
      set: Ql("set"),
      delete: Ql("delete"),
      clear: Ql("clear")
    } : {
      add(l) {
        !t && !Nt(l) && !Sn(l) && (l = Fe(l));
        const i = Fe(this);
        return Zl(i).has.call(i, l) || (i.add(l), bn(i, "add", l, l)), this;
      },
      set(l, i) {
        !t && !Nt(i) && !Sn(i) && (i = Fe(i));
        const s = Fe(this), { has: r, get: a } = Zl(s);
        let c = r.call(s, l);
        c || (l = Fe(l), c = r.call(s, l));
        const u = a.call(s, l);
        return s.set(l, i), c ? Rt(i, u) && bn(s, "set", l, i) : bn(s, "add", l, i), this;
      },
      delete(l) {
        const i = Fe(this), { has: s, get: r } = Zl(i);
        let a = s.call(i, l);
        a || (l = Fe(l), a = s.call(i, l)), r && r.call(i, l);
        const c = i.delete(l);
        return a && bn(i, "delete", l, void 0), c;
      },
      clear() {
        const l = Fe(this), i = l.size !== 0, s = l.clear();
        return i && bn(
          l,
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
  ].forEach((l) => {
    n[l] = ov(l, e, t);
  }), n;
}
function fs(e, t) {
  const n = lv(e, t);
  return (o, l, i) => l === "__v_isReactive" ? !e : l === "__v_isReadonly" ? e : l === "__v_raw" ? o : Reflect.get(
    je(n, l) && l in o ? n : o,
    l,
    i
  );
}
const iv = {
  get: /* @__PURE__ */ fs(!1, !1)
}, sv = {
  get: /* @__PURE__ */ fs(!1, !0)
}, rv = {
  get: /* @__PURE__ */ fs(!0, !1)
}, av = {
  get: /* @__PURE__ */ fs(!0, !0)
}, Mc = /* @__PURE__ */ new WeakMap(), Dc = /* @__PURE__ */ new WeakMap(), Lc = /* @__PURE__ */ new WeakMap(), qc = /* @__PURE__ */ new WeakMap();
function uv(e) {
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
function cv(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : uv(Rp(e));
}
function Rn(e) {
  return Sn(e) ? e : ps(
    e,
    !1,
    Qp,
    iv,
    Mc
  );
}
function ea(e) {
  return ps(
    e,
    !1,
    tv,
    sv,
    Dc
  );
}
function Ii(e) {
  return ps(
    e,
    !0,
    ev,
    rv,
    Lc
  );
}
function gn(e) {
  return ps(
    e,
    !0,
    nv,
    av,
    qc
  );
}
function ps(e, t, n, o, l) {
  if (!ze(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = cv(e);
  if (i === 0)
    return e;
  const s = l.get(e);
  if (s)
    return s;
  const r = new Proxy(
    e,
    i === 2 ? o : n
  );
  return l.set(e, r), r;
}
function cn(e) {
  return Sn(e) ? cn(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Sn(e) {
  return !!(e && e.__v_isReadonly);
}
function Nt(e) {
  return !!(e && e.__v_isShallow);
}
function vs(e) {
  return e ? !!e.__v_raw : !1;
}
function Fe(e) {
  const t = e && e.__v_raw;
  return t ? Fe(t) : e;
}
function $i(e) {
  return !je(e, "__v_skip") && Object.isExtensible(e) && wc(e, "__v_skip", !0), e;
}
const mt = (e) => ze(e) ? Rn(e) : e, Fi = (e) => ze(e) ? Ii(e) : e;
function it(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function V(e) {
  return Nc(e, !1);
}
function rt(e) {
  return Nc(e, !0);
}
function Nc(e, t) {
  return it(e) ? e : new dv(e, t);
}
class dv {
  constructor(t, n) {
    this.dep = new cs(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Fe(t), this._value = n ? t : mt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, o = this.__v_isShallow || Nt(t) || Sn(t);
    t = o ? t : Fe(t), Rt(t, n) && (this._rawValue = t, this._value = o ? t : mt(t), this.dep.trigger());
  }
}
function Vc(e) {
  e.dep && e.dep.trigger();
}
function m(e) {
  return it(e) ? e.value : e;
}
function et(e) {
  return Se(e) ? e() : m(e);
}
const fv = {
  get: (e, t, n) => t === "__v_raw" ? e : m(Reflect.get(e, t, n)),
  set: (e, t, n, o) => {
    const l = e[t];
    return it(l) && !it(n) ? (l.value = n, !0) : Reflect.set(e, t, n, o);
  }
};
function ta(e) {
  return cn(e) ? e : new Proxy(e, fv);
}
class pv {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new cs(), { get: o, set: l } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = o, this._set = l;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function na(e) {
  return new pv(e);
}
function sn(e) {
  const t = be(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = Bc(e, n);
  return t;
}
class vv {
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
    return Gp(Fe(this._object), this._key);
  }
}
class hv {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
function oa(e, t, n) {
  return it(e) ? e : Se(e) ? new hv(e) : ze(e) && arguments.length > 1 ? Bc(e, t, n) : V(e);
}
function Bc(e, t, n) {
  const o = e[t];
  return it(o) ? o : new vv(e, t, n);
}
class mv {
  constructor(t, n, o) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new cs(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Rl - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = o;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Ze !== this)
      return Sc(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Ac(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function gv(e, t, n = !1) {
  let o, l;
  return Se(e) ? o = e : (o = e.get, l = e.set), new mv(o, l, n);
}
const yv = {
  GET: "get",
  HAS: "has",
  ITERATE: "iterate"
}, bv = {
  SET: "set",
  ADD: "add",
  DELETE: "delete",
  CLEAR: "clear"
}, ei = {}, Mi = /* @__PURE__ */ new WeakMap();
let Nn;
function wv() {
  return Nn;
}
function jc(e, t = !1, n = Nn) {
  if (n) {
    let o = Mi.get(n);
    o || Mi.set(n, o = []), o.push(e);
  }
}
function _v(e, t, n = De) {
  const { immediate: o, deep: l, once: i, scheduler: s, augmentJob: r, call: a } = n, c = (g) => l ? g : Nt(g) || l === !1 || l === 0 ? wn(g, 1) : wn(g);
  let u, d, h, f, p = !1, y = !1;
  if (it(e) ? (d = () => e.value, p = Nt(e)) : cn(e) ? (d = () => c(e), p = !0) : be(e) ? (y = !0, p = e.some((g) => cn(g) || Nt(g)), d = () => e.map((g) => {
    if (it(g))
      return g.value;
    if (cn(g))
      return c(g);
    if (Se(g))
      return a ? a(g, 2) : g();
  })) : Se(e) ? t ? d = a ? () => a(e, 2) : e : d = () => {
    if (h) {
      xn();
      try {
        h();
      } finally {
        En();
      }
    }
    const g = Nn;
    Nn = u;
    try {
      return a ? a(e, 3, [f]) : e(f);
    } finally {
      Nn = g;
    }
  } : d = Wt, t && l) {
    const g = d, S = l === !0 ? 1 / 0 : l;
    d = () => wn(g(), S);
  }
  const w = Co(), _ = () => {
    u.stop(), w && w.active && Wr(w.effects, u);
  };
  if (i && t) {
    const g = t;
    t = (...S) => {
      g(...S), _();
    };
  }
  let b = y ? new Array(e.length).fill(ei) : ei;
  const v = (g) => {
    if (!(!(u.flags & 1) || !u.dirty && !g))
      if (t) {
        const S = u.run();
        if (l || p || (y ? S.some((T, I) => Rt(T, b[I])) : Rt(S, b))) {
          h && h();
          const T = Nn;
          Nn = u;
          try {
            const I = [
              S,
              // pass undefined as the old value when it's changed for the first time
              b === ei ? void 0 : y && b[0] === ei ? [] : b,
              f
            ];
            b = S, a ? a(t, 3, I) : (
              // @ts-expect-error
              t(...I)
            );
          } finally {
            Nn = T;
          }
        }
      } else
        u.run();
  };
  return r && r(v), u = new Pl(d), u.scheduler = s ? () => s(v, !1) : v, f = (g) => jc(g, !1, u), h = u.onStop = () => {
    const g = Mi.get(u);
    if (g) {
      if (a)
        a(g, 4);
      else
        for (const S of g) S();
      Mi.delete(u);
    }
  }, t ? o ? v(!0) : b = u.run() : s ? s(v.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function wn(e, t = 1 / 0, n) {
  if (t <= 0 || !ze(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, it(e))
    wn(e.value, t, n);
  else if (be(e))
    for (let o = 0; o < e.length; o++)
      wn(e[o], t, n);
  else if (_o(e) || qo(e))
    e.forEach((o) => {
      wn(o, t, n);
    });
  else if (ss(e)) {
    for (const o in e)
      wn(e[o], t, n);
    for (const o of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, o) && wn(e[o], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
const Uc = [];
function Cv(e) {
  Uc.push(e);
}
function xv() {
  Uc.pop();
}
function Ev(e, t) {
}
const Sv = {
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
}, kv = {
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
function ol(e, t, n, o) {
  try {
    return o ? e(...o) : e();
  } catch (l) {
    Eo(l, t, n);
  }
}
function Xt(e, t, n, o) {
  if (Se(e)) {
    const l = ol(e, t, n, o);
    return l && zr(l) && l.catch((i) => {
      Eo(i, t, n);
    }), l;
  }
  if (be(e)) {
    const l = [];
    for (let i = 0; i < e.length; i++)
      l.push(Xt(e[i], t, n, o));
    return l;
  }
}
function Eo(e, t, n, o = !0) {
  const l = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || De;
  if (t) {
    let r = t.parent;
    const a = t.proxy, c = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; r; ) {
      const u = r.ec;
      if (u) {
        for (let d = 0; d < u.length; d++)
          if (u[d](e, a, c) === !1)
            return;
      }
      r = r.parent;
    }
    if (i) {
      xn(), ol(i, null, 10, [
        e,
        a,
        c
      ]), En();
      return;
    }
  }
  Ov(e, n, l, o, s);
}
function Ov(e, t, n, o = !0, l = !1) {
  if (l)
    throw e;
  console.error(e);
}
const It = [];
let an = -1;
const jo = [];
let Vn = null, Ro = 0;
const Hc = /* @__PURE__ */ Promise.resolve();
let Di = null;
function We(e) {
  const t = Di || Hc;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Av(e) {
  let t = an + 1, n = It.length;
  for (; t < n; ) {
    const o = t + n >>> 1, l = It[o], i = Fl(l);
    i < e || i === e && l.flags & 2 ? t = o + 1 : n = o;
  }
  return t;
}
function la(e) {
  if (!(e.flags & 1)) {
    const t = Fl(e), n = It[It.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Fl(n) ? It.push(e) : It.splice(Av(t), 0, e), e.flags |= 1, Kc();
  }
}
function Kc() {
  Di || (Di = Hc.then(Wc));
}
function $l(e) {
  be(e) ? jo.push(...e) : Vn && e.id === -1 ? Vn.splice(Ro + 1, 0, e) : e.flags & 1 || (jo.push(e), e.flags |= 1), Kc();
}
function Xa(e, t, n = an + 1) {
  for (; n < It.length; n++) {
    const o = It[n];
    if (o && o.flags & 2) {
      if (e && o.id !== e.uid)
        continue;
      It.splice(n, 1), n--, o.flags & 4 && (o.flags &= -2), o(), o.flags & 4 || (o.flags &= -2);
    }
  }
}
function Li(e) {
  if (jo.length) {
    const t = [...new Set(jo)].sort(
      (n, o) => Fl(n) - Fl(o)
    );
    if (jo.length = 0, Vn) {
      Vn.push(...t);
      return;
    }
    for (Vn = t, Ro = 0; Ro < Vn.length; Ro++) {
      const n = Vn[Ro];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    Vn = null, Ro = 0;
  }
}
const Fl = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Wc(e) {
  try {
    for (an = 0; an < It.length; an++) {
      const t = It[an];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), ol(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; an < It.length; an++) {
      const t = It[an];
      t && (t.flags &= -2);
    }
    an = -1, It.length = 0, Li(), Di = null, (It.length || jo.length) && Wc();
  }
}
let Io, ti = [];
function zc(e, t) {
  var n, o;
  Io = e, Io ? (Io.enabled = !0, ti.forEach(({ event: l, args: i }) => Io.emit(l, ...i)), ti = []) : /* handle late devtools injection - only do this if we are in an actual */ /* browser environment to avoid the timer handle stalling test runner exit */ /* (#4815) */ typeof window < "u" && // some envs mock window but not fully
  window.HTMLElement && // also exclude jsdom
  // eslint-disable-next-line no-restricted-syntax
  !((o = (n = window.navigator) == null ? void 0 : n.userAgent) != null && o.includes("jsdom")) ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((i) => {
    zc(i, t);
  }), setTimeout(() => {
    Io || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, ti = []);
  }, 3e3)) : ti = [];
}
let yt = null, hs = null;
function Ml(e) {
  const t = yt;
  return yt = e, hs = e && e.type.__scopeId || null, t;
}
function Tv(e) {
  hs = e;
}
function Pv() {
  hs = null;
}
const Rv = (e) => $;
function $(e, t = yt, n) {
  if (!t || e._n)
    return e;
  const o = (...l) => {
    o._d && ql(-1);
    const i = Ml(t);
    let s;
    try {
      s = e(...l);
    } finally {
      Ml(i), o._d && ql(1);
    }
    return s;
  };
  return o._n = !0, o._c = !0, o._d = !0, o;
}
function St(e, t) {
  if (yt === null)
    return e;
  const n = Xl(yt), o = e.dirs || (e.dirs = []);
  for (let l = 0; l < t.length; l++) {
    let [i, s, r, a = De] = t[l];
    i && (Se(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && wn(s), o.push({
      dir: i,
      instance: n,
      value: s,
      oldValue: void 0,
      arg: r,
      modifiers: a
    }));
  }
  return e;
}
function un(e, t, n, o) {
  const l = e.dirs, i = t && t.dirs;
  for (let s = 0; s < l.length; s++) {
    const r = l[s];
    i && (r.oldValue = i[s].value);
    let a = r.dir[o];
    a && (xn(), Xt(a, n, 8, [
      e.el,
      r,
      e,
      t
    ]), En());
  }
}
const Gc = Symbol("_vte"), Yc = (e) => e.__isTeleport, kl = (e) => e && (e.disabled || e.disabled === ""), Ja = (e) => e && (e.defer || e.defer === ""), Za = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Qa = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, vr = (e, t) => {
  const n = e && e.to;
  return nt(n) ? t ? t(n) : null : n;
}, Xc = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, o, l, i, s, r, a, c) {
    const {
      mc: u,
      pc: d,
      pbc: h,
      o: { insert: f, querySelector: p, createText: y, createComment: w }
    } = c, _ = kl(t.props);
    let { shapeFlag: b, children: v, dynamicChildren: g } = t;
    if (e == null) {
      const S = t.el = y(""), T = t.anchor = y("");
      f(S, n, o), f(T, n, o);
      const I = (x, O) => {
        b & 16 && u(
          v,
          x,
          O,
          l,
          i,
          s,
          r,
          a
        );
      }, L = () => {
        const x = t.target = vr(t.props, p), O = Jc(x, t, y, f);
        x && (s !== "svg" && Za(x) ? s = "svg" : s !== "mathml" && Qa(x) && (s = "mathml"), l && l.isCE && (l.ce._teleportTargets || (l.ce._teleportTargets = /* @__PURE__ */ new Set())).add(x), _ || (I(x, O), bi(t, !1)));
      };
      _ && (I(n, T), bi(t, !0)), Ja(t.props) ? (t.el.__isMounted = !1, ct(() => {
        L(), delete t.el.__isMounted;
      }, i)) : L();
    } else {
      if (Ja(t.props) && e.el.__isMounted === !1) {
        ct(() => {
          Xc.process(
            e,
            t,
            n,
            o,
            l,
            i,
            s,
            r,
            a,
            c
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const S = t.anchor = e.anchor, T = t.target = e.target, I = t.targetAnchor = e.targetAnchor, L = kl(e.props), x = L ? n : T, O = L ? S : I;
      if (s === "svg" || Za(T) ? s = "svg" : (s === "mathml" || Qa(T)) && (s = "mathml"), g ? (h(
        e.dynamicChildren,
        g,
        x,
        l,
        i,
        s,
        r
      ), ha(e, t, !0)) : a || d(
        e,
        t,
        x,
        O,
        l,
        i,
        s,
        r,
        !1
      ), _)
        L ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : ni(
          t,
          n,
          S,
          c,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const U = t.target = vr(
          t.props,
          p
        );
        U && ni(
          t,
          U,
          null,
          c,
          0
        );
      } else L && ni(
        t,
        T,
        I,
        c,
        1
      );
      bi(t, _);
    }
  },
  remove(e, t, n, { um: o, o: { remove: l } }, i) {
    const {
      shapeFlag: s,
      children: r,
      anchor: a,
      targetStart: c,
      targetAnchor: u,
      target: d,
      props: h
    } = e;
    if (d && (l(c), l(u)), i && l(a), s & 16) {
      const f = i || !kl(h);
      for (let p = 0; p < r.length; p++) {
        const y = r[p];
        o(
          y,
          t,
          n,
          f,
          !!y.dynamicChildren
        );
      }
    }
  },
  move: ni,
  hydrate: Iv
};
function ni(e, t, n, { o: { insert: o }, m: l }, i = 2) {
  i === 0 && o(e.targetAnchor, t, n);
  const { el: s, anchor: r, shapeFlag: a, children: c, props: u } = e, d = i === 2;
  if (d && o(s, t, n), (!d || kl(u)) && a & 16)
    for (let h = 0; h < c.length; h++)
      l(
        c[h],
        t,
        n,
        2
      );
  d && o(r, t, n);
}
function Iv(e, t, n, o, l, i, {
  o: { nextSibling: s, parentNode: r, querySelector: a, insert: c, createText: u }
}, d) {
  function h(y, w, _, b) {
    w.anchor = d(
      s(y),
      w,
      r(y),
      n,
      o,
      l,
      i
    ), w.targetStart = _, w.targetAnchor = b;
  }
  const f = t.target = vr(
    t.props,
    a
  ), p = kl(t.props);
  if (f) {
    const y = f._lpa || f.firstChild;
    if (t.shapeFlag & 16)
      if (p)
        h(
          e,
          t,
          y,
          y && s(y)
        );
      else {
        t.anchor = s(e);
        let w = y;
        for (; w; ) {
          if (w && w.nodeType === 8) {
            if (w.data === "teleport start anchor")
              t.targetStart = w;
            else if (w.data === "teleport anchor") {
              t.targetAnchor = w, f._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          w = s(w);
        }
        t.targetAnchor || Jc(f, t, u, c), d(
          y && s(y),
          t,
          f,
          n,
          o,
          l,
          i
        );
      }
    bi(t, p);
  } else p && t.shapeFlag & 16 && h(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const ms = Xc;
function bi(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let o, l;
    for (t ? (o = e.el, l = e.anchor) : (o = e.targetStart, l = e.targetAnchor); o && o !== l; )
      o.nodeType === 1 && o.setAttribute("data-v-owner", n.uid), o = o.nextSibling;
    n.ut();
  }
}
function Jc(e, t, n, o) {
  const l = t.targetStart = n(""), i = t.targetAnchor = n("");
  return l[Gc] = i, e && (o(l, e), o(i, e)), i;
}
const yn = Symbol("_leaveCb"), oi = Symbol("_enterCb");
function ia() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return Ue(() => {
    e.isMounted = !0;
  }), Ot(() => {
    e.isUnmounting = !0;
  }), e;
}
const Kt = [Function, Array], sa = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: Kt,
  onEnter: Kt,
  onAfterEnter: Kt,
  onEnterCancelled: Kt,
  // leave
  onBeforeLeave: Kt,
  onLeave: Kt,
  onAfterLeave: Kt,
  onLeaveCancelled: Kt,
  // appear
  onBeforeAppear: Kt,
  onAppear: Kt,
  onAfterAppear: Kt,
  onAppearCancelled: Kt
}, Zc = (e) => {
  const t = e.subTree;
  return t.component ? Zc(t.component) : t;
}, $v = {
  name: "BaseTransition",
  props: sa,
  setup(e, { slots: t }) {
    const n = Xe(), o = ia();
    return () => {
      const l = t.default && gs(t.default(), !0);
      if (!l || !l.length)
        return;
      const i = Qc(l), s = Fe(e), { mode: r } = s;
      if (o.isLeaving)
        return Ns(i);
      const a = eu(i);
      if (!a)
        return Ns(i);
      let c = zo(
        a,
        s,
        o,
        n,
        // #11061, ensure enterHooks is fresh after clone
        (d) => c = d
      );
      a.type !== lt && kn(a, c);
      let u = n.subTree && eu(n.subTree);
      if (u && u.type !== lt && !Qt(u, a) && Zc(n).type !== lt) {
        let d = zo(
          u,
          s,
          o,
          n
        );
        if (kn(u, d), r === "out-in" && a.type !== lt)
          return o.isLeaving = !0, d.afterLeave = () => {
            o.isLeaving = !1, n.job.flags & 8 || n.update(), delete d.afterLeave, u = void 0;
          }, Ns(i);
        r === "in-out" && a.type !== lt ? d.delayLeave = (h, f, p) => {
          const y = td(
            o,
            u
          );
          y[String(u.key)] = u, h[yn] = () => {
            f(), h[yn] = void 0, delete c.delayedLeave, u = void 0;
          }, c.delayedLeave = () => {
            p(), delete c.delayedLeave, u = void 0;
          };
        } : u = void 0;
      } else u && (u = void 0);
      return i;
    };
  }
};
function Qc(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== lt) {
        t = n;
        break;
      }
  }
  return t;
}
const ed = $v;
function td(e, t) {
  const { leavingVNodes: n } = e;
  let o = n.get(t.type);
  return o || (o = /* @__PURE__ */ Object.create(null), n.set(t.type, o)), o;
}
function zo(e, t, n, o, l) {
  const {
    appear: i,
    mode: s,
    persisted: r = !1,
    onBeforeEnter: a,
    onEnter: c,
    onAfterEnter: u,
    onEnterCancelled: d,
    onBeforeLeave: h,
    onLeave: f,
    onAfterLeave: p,
    onLeaveCancelled: y,
    onBeforeAppear: w,
    onAppear: _,
    onAfterAppear: b,
    onAppearCancelled: v
  } = t, g = String(e.key), S = td(n, e), T = (x, O) => {
    x && Xt(
      x,
      o,
      9,
      O
    );
  }, I = (x, O) => {
    const U = O[1];
    T(x, O), be(x) ? x.every((N) => N.length <= 1) && U() : x.length <= 1 && U();
  }, L = {
    mode: s,
    persisted: r,
    beforeEnter(x) {
      let O = a;
      if (!n.isMounted)
        if (i)
          O = w || a;
        else
          return;
      x[yn] && x[yn](
        !0
        /* cancelled */
      );
      const U = S[g];
      U && Qt(e, U) && U.el[yn] && U.el[yn](), T(O, [x]);
    },
    enter(x) {
      let O = c, U = u, N = d;
      if (!n.isMounted)
        if (i)
          O = _ || c, U = b || u, N = v || d;
        else
          return;
      let K = !1;
      const X = x[oi] = (q) => {
        K || (K = !0, q ? T(N, [x]) : T(U, [x]), L.delayedLeave && L.delayedLeave(), x[oi] = void 0);
      };
      O ? I(O, [x, X]) : X();
    },
    leave(x, O) {
      const U = String(e.key);
      if (x[oi] && x[oi](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return O();
      T(h, [x]);
      let N = !1;
      const K = x[yn] = (X) => {
        N || (N = !0, O(), X ? T(y, [x]) : T(p, [x]), x[yn] = void 0, S[U] === e && delete S[U]);
      };
      S[U] = e, f ? I(f, [x, K]) : K();
    },
    clone(x) {
      const O = zo(
        x,
        t,
        n,
        o,
        l
      );
      return l && l(O), O;
    }
  };
  return L;
}
function Ns(e) {
  if (Wl(e))
    return e = on(e), e.children = null, e;
}
function eu(e) {
  if (!Wl(e))
    return Yc(e.type) && e.children ? Qc(e.children) : e;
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
function kn(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, kn(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function gs(e, t = !1, n) {
  let o = [], l = 0;
  for (let i = 0; i < e.length; i++) {
    let s = e[i];
    const r = n == null ? s.key : String(n) + String(s.key != null ? s.key : i);
    s.type === fe ? (s.patchFlag & 128 && l++, o = o.concat(
      gs(s.children, t, r)
    )) : (t || s.type !== lt) && o.push(r != null ? on(s, { key: r }) : s);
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
function Kl() {
  const e = Xe();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function ra(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Fv(e) {
  const t = Xe(), n = rt(null);
  if (t) {
    const l = t.refs === De ? t.refs = {} : t.refs;
    Object.defineProperty(l, e, {
      enumerable: !0,
      get: () => n.value,
      set: (i) => n.value = i
    });
  }
  return n;
}
const qi = /* @__PURE__ */ new WeakMap();
function Uo(e, t, n, o, l = !1) {
  if (be(e)) {
    e.forEach(
      (p, y) => Uo(
        p,
        t && (be(t) ? t[y] : t),
        n,
        o,
        l
      )
    );
    return;
  }
  if (Un(o) && !l) {
    o.shapeFlag & 512 && o.type.__asyncResolved && o.component.subTree.component && Uo(e, t, n, o.component.subTree);
    return;
  }
  const i = o.shapeFlag & 4 ? Xl(o.component) : o.el, s = l ? null : i, { i: r, r: a } = e, c = t && t.r, u = r.refs === De ? r.refs = {} : r.refs, d = r.setupState, h = Fe(d), f = d === De ? yc : (p) => je(h, p);
  if (c != null && c !== a) {
    if (tu(t), nt(c))
      u[c] = null, f(c) && (d[c] = null);
    else if (it(c)) {
      c.value = null;
      const p = t;
      p.k && (u[p.k] = null);
    }
  }
  if (Se(a))
    ol(a, r, 12, [s, u]);
  else {
    const p = nt(a), y = it(a);
    if (p || y) {
      const w = () => {
        if (e.f) {
          const _ = p ? f(a) ? d[a] : u[a] : a.value;
          if (l)
            be(_) && Wr(_, i);
          else if (be(_))
            _.includes(i) || _.push(i);
          else if (p)
            u[a] = [i], f(a) && (d[a] = u[a]);
          else {
            const b = [i];
            a.value = b, e.k && (u[e.k] = b);
          }
        } else p ? (u[a] = s, f(a) && (d[a] = s)) : y && (a.value = s, e.k && (u[e.k] = s));
      };
      if (s) {
        const _ = () => {
          w(), qi.delete(e);
        };
        _.id = -1, qi.set(e, _), ct(_, n);
      } else
        tu(e), w();
    }
  }
}
function tu(e) {
  const t = qi.get(e);
  t && (t.flags |= 8, qi.delete(e));
}
let nu = !1;
const Ao = () => {
  nu || (console.error("Hydration completed but contains mismatches."), nu = !0);
}, Mv = (e) => e.namespaceURI.includes("svg") && e.tagName !== "foreignObject", Dv = (e) => e.namespaceURI.includes("MathML"), li = (e) => {
  if (e.nodeType === 1) {
    if (Mv(e)) return "svg";
    if (Dv(e)) return "mathml";
  }
}, Fo = (e) => e.nodeType === 8;
function Lv(e) {
  const {
    mt: t,
    p: n,
    o: {
      patchProp: o,
      createText: l,
      nextSibling: i,
      parentNode: s,
      remove: r,
      insert: a,
      createComment: c
    }
  } = e, u = (v, g) => {
    if (!g.hasChildNodes()) {
      n(null, v, g), Li(), g._vnode = v;
      return;
    }
    d(g.firstChild, v, null, null, null), Li(), g._vnode = v;
  }, d = (v, g, S, T, I, L = !1) => {
    L = L || !!g.dynamicChildren;
    const x = Fo(v) && v.data === "[", O = () => y(
      v,
      g,
      S,
      T,
      I,
      x
    ), { type: U, ref: N, shapeFlag: K, patchFlag: X } = g;
    let q = v.nodeType;
    g.el = v, X === -2 && (L = !1, g.dynamicChildren = null);
    let A = null;
    switch (U) {
      case Hn:
        q !== 3 ? g.children === "" ? (a(g.el = l(""), s(v), v), A = v) : A = O() : (v.data !== g.children && (Ao(), v.data = g.children), A = i(v));
        break;
      case lt:
        b(v) ? (A = i(v), _(
          g.el = v.content.firstChild,
          v,
          S
        )) : q !== 8 || x ? A = O() : A = i(v);
        break;
      case co:
        if (x && (v = i(v), q = v.nodeType), q === 1 || q === 3) {
          A = v;
          const k = !g.children.length;
          for (let R = 0; R < g.staticCount; R++)
            k && (g.children += A.nodeType === 1 ? A.outerHTML : A.data), R === g.staticCount - 1 && (g.anchor = A), A = i(A);
          return x ? i(A) : A;
        } else
          O();
        break;
      case fe:
        x ? A = p(
          v,
          g,
          S,
          T,
          I,
          L
        ) : A = O();
        break;
      default:
        if (K & 1)
          (q !== 1 || g.type.toLowerCase() !== v.tagName.toLowerCase()) && !b(v) ? A = O() : A = h(
            v,
            g,
            S,
            T,
            I,
            L
          );
        else if (K & 6) {
          g.slotScopeIds = I;
          const k = s(v);
          if (x ? A = w(v) : Fo(v) && v.data === "teleport start" ? A = w(v, v.data, "teleport end") : A = i(v), t(
            g,
            k,
            null,
            S,
            T,
            li(k),
            L
          ), Un(g) && !g.type.__asyncResolved) {
            let R;
            x ? (R = j(fe), R.anchor = A ? A.previousSibling : k.lastChild) : R = v.nodeType === 3 ? ge("") : j("div"), R.el = v, g.component.subTree = R;
          }
        } else K & 64 ? q !== 8 ? A = O() : A = g.type.hydrate(
          v,
          g,
          S,
          T,
          I,
          L,
          e,
          f
        ) : K & 128 && (A = g.type.hydrate(
          v,
          g,
          S,
          T,
          li(s(v)),
          I,
          L,
          e,
          d
        ));
    }
    return N != null && Uo(N, null, T, g), A;
  }, h = (v, g, S, T, I, L) => {
    L = L || !!g.dynamicChildren;
    const { type: x, props: O, patchFlag: U, shapeFlag: N, dirs: K, transition: X } = g, q = x === "input" || x === "option";
    if (q || U !== -1) {
      K && un(g, null, S, "created");
      let A = !1;
      if (b(v)) {
        A = Od(
          null,
          // no need check parentSuspense in hydration
          X
        ) && S && S.vnode.props && S.vnode.props.appear;
        const R = v.content.firstChild;
        if (A) {
          const J = R.getAttribute("class");
          J && (R.$cls = J), X.beforeEnter(R);
        }
        _(R, v, S), g.el = v = R;
      }
      if (N & 16 && // skip if element has innerHTML / textContent
      !(O && (O.innerHTML || O.textContent))) {
        let R = f(
          v.firstChild,
          g,
          v,
          S,
          T,
          I,
          L
        );
        for (; R; ) {
          ii(
            v,
            1
            /* CHILDREN */
          ) || Ao();
          const J = R;
          R = R.nextSibling, r(J);
        }
      } else if (N & 8) {
        let R = g.children;
        R[0] === `
` && (v.tagName === "PRE" || v.tagName === "TEXTAREA") && (R = R.slice(1)), v.textContent !== R && (ii(
          v,
          0
          /* TEXT */
        ) || Ao(), v.textContent = g.children);
      }
      if (O) {
        if (q || !L || U & 48) {
          const R = v.tagName.includes("-");
          for (const J in O)
            (q && (J.endsWith("value") || J === "indeterminate") || Ul(J) && !No(J) || // force hydrate v-bind with .prop modifiers
            J[0] === "." || R) && o(v, J, null, O[J], void 0, S);
        } else if (O.onClick)
          o(
            v,
            "onClick",
            null,
            O.onClick,
            void 0,
            S
          );
        else if (U & 4 && cn(O.style))
          for (const R in O.style) O.style[R];
      }
      let k;
      (k = O && O.onVnodeBeforeMount) && $t(k, S, g), K && un(g, null, S, "beforeMount"), ((k = O && O.onVnodeMounted) || K || A) && Md(() => {
        k && $t(k, S, g), A && X.enter(v), K && un(g, null, S, "mounted");
      }, T);
    }
    return v.nextSibling;
  }, f = (v, g, S, T, I, L, x) => {
    x = x || !!g.dynamicChildren;
    const O = g.children, U = O.length;
    for (let N = 0; N < U; N++) {
      const K = x ? O[N] : O[N] = Ft(O[N]), X = K.type === Hn;
      v ? (X && !x && N + 1 < U && Ft(O[N + 1]).type === Hn && (a(
        l(
          v.data.slice(K.children.length)
        ),
        S,
        i(v)
      ), v.data = K.children), v = d(
        v,
        K,
        T,
        I,
        L,
        x
      )) : X && !K.children ? a(K.el = l(""), S) : (ii(
        S,
        1
        /* CHILDREN */
      ) || Ao(), n(
        null,
        K,
        S,
        null,
        T,
        I,
        li(S),
        L
      ));
    }
    return v;
  }, p = (v, g, S, T, I, L) => {
    const { slotScopeIds: x } = g;
    x && (I = I ? I.concat(x) : x);
    const O = s(v), U = f(
      i(v),
      g,
      O,
      S,
      T,
      I,
      L
    );
    return U && Fo(U) && U.data === "]" ? i(g.anchor = U) : (Ao(), a(g.anchor = c("]"), O, U), U);
  }, y = (v, g, S, T, I, L) => {
    if (ii(
      v.parentElement,
      1
      /* CHILDREN */
    ) || Ao(), g.el = null, L) {
      const U = w(v);
      for (; ; ) {
        const N = i(v);
        if (N && N !== U)
          r(N);
        else
          break;
      }
    }
    const x = i(v), O = s(v);
    return r(v), n(
      null,
      g,
      O,
      x,
      S,
      T,
      li(O),
      I
    ), S && (S.vnode.el = g.el, xs(S, g.el)), x;
  }, w = (v, g = "[", S = "]") => {
    let T = 0;
    for (; v; )
      if (v = i(v), v && Fo(v) && (v.data === g && T++, v.data === S)) {
        if (T === 0)
          return i(v);
        T--;
      }
    return v;
  }, _ = (v, g, S) => {
    const T = g.parentNode;
    T && T.replaceChild(v, g);
    let I = S;
    for (; I; )
      I.vnode.el === g && (I.vnode.el = I.subTree.el = v), I = I.parent;
  }, b = (v) => v.nodeType === 1 && v.tagName === "TEMPLATE";
  return [u, d];
}
const ou = "data-allow-mismatch", qv = {
  0: "text",
  1: "children",
  2: "class",
  3: "style",
  4: "attribute"
};
function ii(e, t) {
  if (t === 0 || t === 1)
    for (; e && !e.hasAttribute(ou); )
      e = e.parentElement;
  const n = e && e.getAttribute(ou);
  if (n == null)
    return !1;
  if (n === "")
    return !0;
  {
    const o = n.split(",");
    return t === 0 && o.includes("children") ? !0 : o.includes(qv[t]);
  }
}
const Nv = as().requestIdleCallback || ((e) => setTimeout(e, 1)), Vv = as().cancelIdleCallback || ((e) => clearTimeout(e)), Bv = (e = 1e4) => (t) => {
  const n = Nv(t, { timeout: e });
  return () => Vv(n);
};
function jv(e) {
  const { top: t, left: n, bottom: o, right: l } = e.getBoundingClientRect(), { innerHeight: i, innerWidth: s } = window;
  return (t > 0 && t < i || o > 0 && o < i) && (n > 0 && n < s || l > 0 && l < s);
}
const Uv = (e) => (t, n) => {
  const o = new IntersectionObserver((l) => {
    for (const i of l)
      if (i.isIntersecting) {
        o.disconnect(), t();
        break;
      }
  }, e);
  return n((l) => {
    if (l instanceof Element) {
      if (jv(l))
        return t(), o.disconnect(), !1;
      o.observe(l);
    }
  }), () => o.disconnect();
}, Hv = (e) => (t) => {
  if (e) {
    const n = matchMedia(e);
    if (n.matches)
      t();
    else
      return n.addEventListener("change", t, { once: !0 }), () => n.removeEventListener("change", t);
  }
}, Kv = (e = []) => (t, n) => {
  nt(e) && (e = [e]);
  let o = !1;
  const l = (s) => {
    o || (o = !0, i(), t(), s.target.dispatchEvent(new s.constructor(s.type, s)));
  }, i = () => {
    n((s) => {
      for (const r of e)
        s.removeEventListener(r, l);
    });
  };
  return n((s) => {
    for (const r of e)
      s.addEventListener(r, l, { once: !0 });
  }), i;
};
function Wv(e, t) {
  if (Fo(e) && e.data === "[") {
    let n = 1, o = e.nextSibling;
    for (; o; ) {
      if (o.nodeType === 1) {
        if (t(o) === !1)
          break;
      } else if (Fo(o))
        if (o.data === "]") {
          if (--n === 0) break;
        } else o.data === "[" && n++;
      o = o.nextSibling;
    }
  } else
    t(e);
}
const Un = (e) => !!e.type.__asyncLoader;
// @__NO_SIDE_EFFECTS__
function nd(e) {
  Se(e) && (e = { loader: e });
  const {
    loader: t,
    loadingComponent: n,
    errorComponent: o,
    delay: l = 200,
    hydrate: i,
    timeout: s,
    // undefined = never times out
    suspensible: r = !0,
    onError: a
  } = e;
  let c = null, u, d = 0;
  const h = () => (d++, c = null, f()), f = () => {
    let p;
    return c || (p = c = t().catch((y) => {
      if (y = y instanceof Error ? y : new Error(String(y)), a)
        return new Promise((w, _) => {
          a(y, () => w(h()), () => _(y), d + 1);
        });
      throw y;
    }).then((y) => p !== c && c ? c : (y && (y.__esModule || y[Symbol.toStringTag] === "Module") && (y = y.default), u = y, y)));
  };
  return /* @__PURE__ */ he({
    name: "AsyncComponentWrapper",
    __asyncLoader: f,
    __asyncHydrate(p, y, w) {
      let _ = !1;
      (y.bu || (y.bu = [])).push(() => _ = !0);
      const b = () => {
        _ || w();
      }, v = i ? () => {
        const g = i(
          b,
          (S) => Wv(p, S)
        );
        g && (y.bum || (y.bum = [])).push(g);
      } : b;
      u ? v() : f().then(() => !y.isUnmounted && v());
    },
    get __asyncResolved() {
      return u;
    },
    setup() {
      const p = gt;
      if (ra(p), u)
        return () => Vs(u, p);
      const y = (v) => {
        c = null, Eo(
          v,
          p,
          13,
          !o
        );
      };
      if (r && p.suspense || Go)
        return f().then((v) => () => Vs(v, p)).catch((v) => (y(v), () => o ? j(o, {
          error: v
        }) : null));
      const w = V(!1), _ = V(), b = V(!!l);
      return l && setTimeout(() => {
        b.value = !1;
      }, l), s != null && setTimeout(() => {
        if (!w.value && !_.value) {
          const v = new Error(
            `Async component timed out after ${s}ms.`
          );
          y(v), _.value = v;
        }
      }, s), f().then(() => {
        w.value = !0, p.parent && Wl(p.parent.vnode) && p.parent.update();
      }).catch((v) => {
        y(v), _.value = v;
      }), () => {
        if (w.value && u)
          return Vs(u, p);
        if (_.value && o)
          return j(o, {
            error: _.value
          });
        if (n && !b.value)
          return j(n);
      };
    }
  });
}
function Vs(e, t) {
  const { ref: n, props: o, children: l, ce: i } = t.vnode, s = j(e, o, l);
  return s.ref = n, s.ce = i, delete t.vnode.ce, s;
}
const Wl = (e) => e.type.__isKeepAlive, zv = {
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
    let s = null;
    const r = n.suspense, {
      renderer: {
        p: a,
        m: c,
        um: u,
        o: { createElement: d }
      }
    } = o, h = d("div");
    o.activate = (b, v, g, S, T) => {
      const I = b.component;
      c(b, v, g, 0, r), a(
        I.vnode,
        b,
        v,
        g,
        I,
        r,
        S,
        b.slotScopeIds,
        T
      ), ct(() => {
        I.isDeactivated = !1, I.a && Bo(I.a);
        const L = b.props && b.props.onVnodeMounted;
        L && $t(L, I.parent, b);
      }, r);
    }, o.deactivate = (b) => {
      const v = b.component;
      Vi(v.m), Vi(v.a), c(b, h, null, 1, r), ct(() => {
        v.da && Bo(v.da);
        const g = b.props && b.props.onVnodeUnmounted;
        g && $t(g, v.parent, b), v.isDeactivated = !0;
      }, r);
    };
    function f(b) {
      Bs(b), u(b, n, r, !0);
    }
    function p(b) {
      l.forEach((v, g) => {
        const S = Sr(v.type);
        S && !b(S) && y(g);
      });
    }
    function y(b) {
      const v = l.get(b);
      v && (!s || !Qt(v, s)) ? f(v) : s && Bs(s), l.delete(b), i.delete(b);
    }
    de(
      () => [e.include, e.exclude],
      ([b, v]) => {
        b && p((g) => _l(b, g)), v && p((g) => !_l(v, g));
      },
      // prune post-render after `current` has been updated
      { flush: "post", deep: !0 }
    );
    let w = null;
    const _ = () => {
      w != null && (Bi(n.subTree.type) ? ct(() => {
        l.set(w, si(n.subTree));
      }, n.subTree.suspense) : l.set(w, si(n.subTree)));
    };
    return Ue(_), fn(_), Ot(() => {
      l.forEach((b) => {
        const { subTree: v, suspense: g } = n, S = si(v);
        if (b.type === S.type && b.key === S.key) {
          Bs(S);
          const T = S.component.da;
          T && ct(T, g);
          return;
        }
        f(b);
      });
    }), () => {
      if (w = null, !t.default)
        return s = null;
      const b = t.default(), v = b[0];
      if (b.length > 1)
        return s = null, b;
      if (!On(v) || !(v.shapeFlag & 4) && !(v.shapeFlag & 128))
        return s = null, v;
      let g = si(v);
      if (g.type === lt)
        return s = null, g;
      const S = g.type, T = Sr(
        Un(g) ? g.type.__asyncResolved || {} : S
      ), { include: I, exclude: L, max: x } = e;
      if (I && (!T || !_l(I, T)) || L && T && _l(L, T))
        return g.shapeFlag &= -257, s = g, v;
      const O = g.key == null ? S : g.key, U = l.get(O);
      return g.el && (g = on(g), v.shapeFlag & 128 && (v.ssContent = g)), w = O, U ? (g.el = U.el, g.component = U.component, g.transition && kn(g, g.transition), g.shapeFlag |= 512, i.delete(O), i.add(O)) : (i.add(O), x && i.size > parseInt(x, 10) && y(i.values().next().value)), g.shapeFlag |= 256, s = g, Bi(v.type) ? v : g;
    };
  }
}, Gv = zv;
function _l(e, t) {
  return be(e) ? e.some((n) => _l(n, t)) : nt(e) ? e.split(",").includes(t) : Pp(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function ys(e, t) {
  od(e, "a", t);
}
function bs(e, t) {
  od(e, "da", t);
}
function od(e, t, n = gt) {
  const o = e.__wdc || (e.__wdc = () => {
    let l = n;
    for (; l; ) {
      if (l.isDeactivated)
        return;
      l = l.parent;
    }
    return e();
  });
  if (ws(t, o, n), n) {
    let l = n.parent;
    for (; l && l.parent; )
      Wl(l.parent.vnode) && Yv(o, t, n, l), l = l.parent;
  }
}
function Yv(e, t, n, o) {
  const l = ws(
    t,
    e,
    o,
    !0
    /* prepend */
  );
  bt(() => {
    Wr(o[t], l);
  }, n);
}
function Bs(e) {
  e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function si(e) {
  return e.shapeFlag & 128 ? e.ssContent : e;
}
function ws(e, t, n = gt, o = !1) {
  if (n) {
    const l = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...s) => {
      xn();
      const r = ho(n), a = Xt(t, n, e, s);
      return r(), En(), a;
    });
    return o ? l.unshift(i) : l.push(i), i;
  }
}
const In = (e) => (t, n = gt) => {
  (!Go || e === "sp") && ws(e, (...o) => t(...o), n);
}, aa = In("bm"), Ue = In("m"), ll = In(
  "bu"
), fn = In("u"), Ot = In(
  "bum"
), bt = In("um"), ld = In(
  "sp"
), id = In("rtg"), sd = In("rtc");
function rd(e, t = gt) {
  ws("ec", e, t);
}
const ua = "components", Xv = "directives";
function Jv(e, t) {
  return ca(ua, e, !0, t) || e;
}
const ad = Symbol.for("v-ndc");
function zl(e) {
  return nt(e) ? ca(ua, e, !1) || e : e || ad;
}
function Zv(e) {
  return ca(Xv, e);
}
function ca(e, t, n = !0, o = !1) {
  const l = yt || gt;
  if (l) {
    const i = l.type;
    if (e === ua) {
      const r = Sr(
        i,
        !1
      );
      if (r && (r === t || r === dt(t) || r === Hl(dt(t))))
        return i;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      lu(l[e] || i[e], t) || // global registration
      lu(l.appContext[e], t)
    );
    return !s && o ? i : s;
  }
}
function lu(e, t) {
  return e && (e[t] || e[dt(t)] || e[Hl(dt(t))]);
}
function Ve(e, t, n, o) {
  let l;
  const i = n && n[o], s = be(e);
  if (s || nt(e)) {
    const r = s && cn(e);
    let a = !1, c = !1;
    r && (a = !Nt(e), c = Sn(e), e = ds(e)), l = new Array(e.length);
    for (let u = 0, d = e.length; u < d; u++)
      l[u] = t(
        a ? c ? Fi(mt(e[u])) : mt(e[u]) : e[u],
        u,
        void 0,
        i && i[u]
      );
  } else if (typeof e == "number") {
    l = new Array(e);
    for (let r = 0; r < e; r++)
      l[r] = t(r + 1, r, void 0, i && i[r]);
  } else if (ze(e))
    if (e[Symbol.iterator])
      l = Array.from(
        e,
        (r, a) => t(r, a, void 0, i && i[a])
      );
    else {
      const r = Object.keys(e);
      l = new Array(r.length);
      for (let a = 0, c = r.length; a < c; a++) {
        const u = r[a];
        l[a] = t(e[u], u, a, i && i[a]);
      }
    }
  else
    l = [];
  return n && (n[o] = l), l;
}
function ud(e, t) {
  for (let n = 0; n < t.length; n++) {
    const o = t[n];
    if (be(o))
      for (let l = 0; l < o.length; l++)
        e[o[l].name] = o[l].fn;
    else o && (e[o.name] = o.key ? (...l) => {
      const i = o.fn(...l);
      return i && (i.key = o.key), i;
    } : o.fn);
  }
  return e;
}
function se(e, t, n = {}, o, l) {
  if (yt.ce || yt.parent && Un(yt.parent) && yt.parent.ce) {
    const c = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), C(), z(
      fe,
      null,
      [j("slot", n, o && o())],
      c ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), C();
  const s = i && da(i(n)), r = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, a = z(
    fe,
    {
      key: (r && !nn(r) ? r : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && o ? "_fb" : "")
    },
    s || (o ? o() : []),
    s && e._ === 1 ? 64 : -2
  );
  return !l && a.scopeId && (a.slotScopeIds = [a.scopeId + "-s"]), i && i._c && (i._d = !0), a;
}
function da(e) {
  return e.some((t) => On(t) ? !(t.type === lt || t.type === fe && !da(t.children)) : !0) ? e : null;
}
function cd(e, t) {
  const n = {};
  for (const o in e)
    n[t && /[A-Z]/.test(o) ? `on:${o}` : Vo(o)] = e[o];
  return n;
}
const hr = (e) => e ? Bd(e) ? Xl(e) : hr(e.parent) : null, Ol = (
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
    $parent: (e) => hr(e.parent),
    $root: (e) => hr(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => fa(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      la(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = We.bind(e.proxy)),
    $watch: (e) => Eh.bind(e)
  })
), js = (e, t) => e !== De && !e.__isScriptSetup && je(e, t), mr = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: o, data: l, props: i, accessCache: s, type: r, appContext: a } = e;
    let c;
    if (t[0] !== "$") {
      const f = s[t];
      if (f !== void 0)
        switch (f) {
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
        if (js(o, t))
          return s[t] = 1, o[t];
        if (l !== De && je(l, t))
          return s[t] = 2, l[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (c = e.propsOptions[0]) && je(c, t)
        )
          return s[t] = 3, i[t];
        if (n !== De && je(n, t))
          return s[t] = 4, n[t];
        gr && (s[t] = 0);
      }
    }
    const u = Ol[t];
    let d, h;
    if (u)
      return t === "$attrs" && Et(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (d = r.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== De && je(n, t))
      return s[t] = 4, n[t];
    if (
      // global properties
      h = a.config.globalProperties, je(h, t)
    )
      return h[t];
  },
  set({ _: e }, t, n) {
    const { data: o, setupState: l, ctx: i } = e;
    return js(l, t) ? (l[t] = n, !0) : o !== De && je(o, t) ? (o[t] = n, !0) : je(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: o, appContext: l, propsOptions: i, type: s }
  }, r) {
    let a, c;
    return !!(n[r] || e !== De && r[0] !== "$" && je(e, r) || js(t, r) || (a = i[0]) && je(a, r) || je(o, r) || je(Ol, r) || je(l.config.globalProperties, r) || (c = s.__cssModules) && c[r]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : je(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
}, Qv = /* @__PURE__ */ Ye({}, mr, {
  get(e, t) {
    if (t !== Symbol.unscopables)
      return mr.get(e, t, e);
  },
  has(e, t) {
    return t[0] !== "_" && !Mp(t);
  }
});
function eh() {
  return null;
}
function th() {
  return null;
}
function nh(e) {
}
function oh(e) {
}
function lh() {
  return null;
}
function ih() {
}
function sh(e, t) {
  return null;
}
function dd() {
  return fd().slots;
}
function Gl() {
  return fd().attrs;
}
function fd(e) {
  const t = Xe();
  return t.setupContext || (t.setupContext = Hd(t));
}
function Dl(e) {
  return be(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function pd(e, t) {
  const n = Dl(e);
  for (const o in t) {
    if (o.startsWith("__skip")) continue;
    let l = n[o];
    l ? be(l) || Se(l) ? l = n[o] = { type: l, default: t[o] } : l.default = t[o] : l === null && (l = n[o] = { default: t[o] }), l && t[`__skip_${o}`] && (l.skipFactory = !0);
  }
  return n;
}
function At(e, t) {
  return !e || !t ? e || t : be(e) && be(t) ? e.concat(t) : Ye({}, Dl(e), Dl(t));
}
function rh(e, t) {
  const n = {};
  for (const o in e)
    t.includes(o) || Object.defineProperty(n, o, {
      enumerable: !0,
      get: () => e[o]
    });
  return n;
}
function ah(e) {
  const t = Xe();
  let n = e();
  return Cr(), zr(n) && (n = n.catch((o) => {
    throw ho(t), o;
  })), [n, () => ho(t)];
}
let gr = !0;
function uh(e) {
  const t = fa(e), n = e.proxy, o = e.ctx;
  gr = !1, t.beforeCreate && iu(t.beforeCreate, e, "bc");
  const {
    // state
    data: l,
    computed: i,
    methods: s,
    watch: r,
    provide: a,
    inject: c,
    // lifecycle
    created: u,
    beforeMount: d,
    mounted: h,
    beforeUpdate: f,
    updated: p,
    activated: y,
    deactivated: w,
    beforeDestroy: _,
    beforeUnmount: b,
    destroyed: v,
    unmounted: g,
    render: S,
    renderTracked: T,
    renderTriggered: I,
    errorCaptured: L,
    serverPrefetch: x,
    // public API
    expose: O,
    inheritAttrs: U,
    // assets
    components: N,
    directives: K,
    filters: X
  } = t;
  if (c && ch(c, o, null), s)
    for (const k in s) {
      const R = s[k];
      Se(R) && (o[k] = R.bind(n));
    }
  if (l) {
    const k = l.call(n, n);
    ze(k) && (e.data = Rn(k));
  }
  if (gr = !0, i)
    for (const k in i) {
      const R = i[k], J = Se(R) ? R.bind(n, n) : Se(R.get) ? R.get.bind(n, n) : Wt, G = !Se(R) && Se(R.set) ? R.set.bind(n) : Wt, we = M({
        get: J,
        set: G
      });
      Object.defineProperty(o, k, {
        enumerable: !0,
        configurable: !0,
        get: () => we.value,
        set: (_e) => we.value = _e
      });
    }
  if (r)
    for (const k in r)
      vd(r[k], o, n, k);
  if (a) {
    const k = Se(a) ? a.call(n) : a;
    Reflect.ownKeys(k).forEach((R) => {
      il(R, k[R]);
    });
  }
  u && iu(u, e, "c");
  function A(k, R) {
    be(R) ? R.forEach((J) => k(J.bind(n))) : R && k(R.bind(n));
  }
  if (A(aa, d), A(Ue, h), A(ll, f), A(fn, p), A(ys, y), A(bs, w), A(rd, L), A(sd, T), A(id, I), A(Ot, b), A(bt, g), A(ld, x), be(O))
    if (O.length) {
      const k = e.exposed || (e.exposed = {});
      O.forEach((R) => {
        Object.defineProperty(k, R, {
          get: () => n[R],
          set: (J) => n[R] = J,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  S && e.render === Wt && (e.render = S), U != null && (e.inheritAttrs = U), N && (e.components = N), K && (e.directives = K), x && ra(e);
}
function ch(e, t, n = Wt) {
  be(e) && (e = yr(e));
  for (const o in e) {
    const l = e[o];
    let i;
    ze(l) ? "default" in l ? i = dn(
      l.from || o,
      l.default,
      !0
    ) : i = dn(l.from || o) : i = dn(l), it(i) ? Object.defineProperty(t, o, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (s) => i.value = s
    }) : t[o] = i;
  }
}
function iu(e, t, n) {
  Xt(
    be(e) ? e.map((o) => o.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function vd(e, t, n, o) {
  let l = o.includes(".") ? Rd(n, o) : () => n[o];
  if (nt(e)) {
    const i = t[e];
    Se(i) && de(l, i);
  } else if (Se(e))
    de(l, e.bind(n));
  else if (ze(e))
    if (be(e))
      e.forEach((i) => vd(i, t, n, o));
    else {
      const i = Se(e.handler) ? e.handler.bind(n) : t[e.handler];
      Se(i) && de(l, i, e);
    }
}
function fa(e) {
  const t = e.type, { mixins: n, extends: o } = t, {
    mixins: l,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, r = i.get(t);
  let a;
  return r ? a = r : !l.length && !n && !o ? a = t : (a = {}, l.length && l.forEach(
    (c) => Ni(a, c, s, !0)
  ), Ni(a, t, s)), ze(t) && i.set(t, a), a;
}
function Ni(e, t, n, o = !1) {
  const { mixins: l, extends: i } = t;
  i && Ni(e, i, n, !0), l && l.forEach(
    (s) => Ni(e, s, n, !0)
  );
  for (const s in t)
    if (!(o && s === "expose")) {
      const r = dh[s] || n && n[s];
      e[s] = r ? r(e[s], t[s]) : t[s];
    }
  return e;
}
const dh = {
  data: su,
  props: ru,
  emits: ru,
  // objects
  methods: Cl,
  computed: Cl,
  // lifecycle
  beforeCreate: Tt,
  created: Tt,
  beforeMount: Tt,
  mounted: Tt,
  beforeUpdate: Tt,
  updated: Tt,
  beforeDestroy: Tt,
  beforeUnmount: Tt,
  destroyed: Tt,
  unmounted: Tt,
  activated: Tt,
  deactivated: Tt,
  errorCaptured: Tt,
  serverPrefetch: Tt,
  // assets
  components: Cl,
  directives: Cl,
  // watch
  watch: ph,
  // provide / inject
  provide: su,
  inject: fh
};
function su(e, t) {
  return t ? e ? function() {
    return Ye(
      Se(e) ? e.call(this, this) : e,
      Se(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function fh(e, t) {
  return Cl(yr(e), yr(t));
}
function yr(e) {
  if (be(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Tt(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Cl(e, t) {
  return e ? Ye(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ru(e, t) {
  return e ? be(e) && be(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Ye(
    /* @__PURE__ */ Object.create(null),
    Dl(e),
    Dl(t ?? {})
  ) : t;
}
function ph(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Ye(/* @__PURE__ */ Object.create(null), e);
  for (const o in t)
    n[o] = Tt(e[o], t[o]);
  return n;
}
function hd() {
  return {
    app: null,
    config: {
      isNativeTag: yc,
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
let vh = 0;
function hh(e, t) {
  return function(o, l = null) {
    Se(o) || (o = Ye({}, o)), l != null && !ze(l) && (l = null);
    const i = hd(), s = /* @__PURE__ */ new WeakSet(), r = [];
    let a = !1;
    const c = i.app = {
      _uid: vh++,
      _component: o,
      _props: l,
      _container: null,
      _context: i,
      _instance: null,
      version: Wd,
      get config() {
        return i.config;
      },
      set config(u) {
      },
      use(u, ...d) {
        return s.has(u) || (u && Se(u.install) ? (s.add(u), u.install(c, ...d)) : Se(u) && (s.add(u), u(c, ...d))), c;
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
        if (!a) {
          const f = c._ceVNode || j(o, l);
          return f.appContext = i, h === !0 ? h = "svg" : h === !1 && (h = void 0), d && t ? t(f, u) : e(f, u, h), a = !0, c._container = u, u.__vue_app__ = c, Xl(f.component);
        }
      },
      onUnmount(u) {
        r.push(u);
      },
      unmount() {
        a && (Xt(
          r,
          c._instance,
          16
        ), e(null, c._container), delete c._container.__vue_app__);
      },
      provide(u, d) {
        return i.provides[u] = d, c;
      },
      runWithContext(u) {
        const d = uo;
        uo = c;
        try {
          return u();
        } finally {
          uo = d;
        }
      }
    };
    return c;
  };
}
let uo = null;
function il(e, t) {
  if (gt) {
    let n = gt.provides;
    const o = gt.parent && gt.parent.provides;
    o === n && (n = gt.provides = Object.create(o)), n[e] = t;
  }
}
function dn(e, t, n = !1) {
  const o = Xe();
  if (o || uo) {
    let l = uo ? uo._context.provides : o ? o.parent == null || o.ce ? o.vnode.appContext && o.vnode.appContext.provides : o.parent.provides : void 0;
    if (l && e in l)
      return l[e];
    if (arguments.length > 1)
      return n && Se(t) ? t.call(o && o.proxy) : t;
  }
}
function mh() {
  return !!(Xe() || uo);
}
const md = {}, gd = () => Object.create(md), yd = (e) => Object.getPrototypeOf(e) === md;
function gh(e, t, n, o = !1) {
  const l = {}, i = gd();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), bd(e, t, l, i);
  for (const s in e.propsOptions[0])
    s in l || (l[s] = void 0);
  n ? e.props = o ? l : ea(l) : e.type.props ? e.props = l : e.props = i, e.attrs = i;
}
function yh(e, t, n, o) {
  const {
    props: l,
    attrs: i,
    vnode: { patchFlag: s }
  } = e, r = Fe(l), [a] = e.propsOptions;
  let c = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (o || s > 0) && !(s & 16)
  ) {
    if (s & 8) {
      const u = e.vnode.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        let h = u[d];
        if (Cs(e.emitsOptions, h))
          continue;
        const f = t[h];
        if (a)
          if (je(i, h))
            f !== i[h] && (i[h] = f, c = !0);
          else {
            const p = dt(h);
            l[p] = br(
              a,
              r,
              p,
              f,
              e,
              !1
            );
          }
        else
          f !== i[h] && (i[h] = f, c = !0);
      }
    }
  } else {
    bd(e, t, l, i) && (c = !0);
    let u;
    for (const d in r)
      (!t || // for camelCase
      !je(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = Dt(d)) === d || !je(t, u))) && (a ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[u] !== void 0) && (l[d] = br(
        a,
        r,
        d,
        void 0,
        e,
        !0
      )) : delete l[d]);
    if (i !== r)
      for (const d in i)
        (!t || !je(t, d)) && (delete i[d], c = !0);
  }
  c && bn(e.attrs, "set", "");
}
function bd(e, t, n, o) {
  const [l, i] = e.propsOptions;
  let s = !1, r;
  if (t)
    for (let a in t) {
      if (No(a))
        continue;
      const c = t[a];
      let u;
      l && je(l, u = dt(a)) ? !i || !i.includes(u) ? n[u] = c : (r || (r = {}))[u] = c : Cs(e.emitsOptions, a) || (!(a in o) || c !== o[a]) && (o[a] = c, s = !0);
    }
  if (i) {
    const a = Fe(n), c = r || De;
    for (let u = 0; u < i.length; u++) {
      const d = i[u];
      n[d] = br(
        l,
        a,
        d,
        c[d],
        e,
        !je(c, d)
      );
    }
  }
  return s;
}
function br(e, t, n, o, l, i) {
  const s = e[n];
  if (s != null) {
    const r = je(s, "default");
    if (r && o === void 0) {
      const a = s.default;
      if (s.type !== Function && !s.skipFactory && Se(a)) {
        const { propsDefaults: c } = l;
        if (n in c)
          o = c[n];
        else {
          const u = ho(l);
          o = c[n] = a.call(
            null,
            t
          ), u();
        }
      } else
        o = a;
      l.ce && l.ce._setProp(n, o);
    }
    s[
      0
      /* shouldCast */
    ] && (i && !r ? o = !1 : s[
      1
      /* shouldCastTrue */
    ] && (o === "" || o === Dt(n)) && (o = !0));
  }
  return o;
}
const bh = /* @__PURE__ */ new WeakMap();
function wd(e, t, n = !1) {
  const o = n ? bh : t.propsCache, l = o.get(e);
  if (l)
    return l;
  const i = e.props, s = {}, r = [];
  let a = !1;
  if (!Se(e)) {
    const u = (d) => {
      a = !0;
      const [h, f] = wd(d, t, !0);
      Ye(s, h), f && r.push(...f);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!i && !a)
    return ze(e) && o.set(e, Lo), Lo;
  if (be(i))
    for (let u = 0; u < i.length; u++) {
      const d = dt(i[u]);
      au(d) && (s[d] = De);
    }
  else if (i)
    for (const u in i) {
      const d = dt(u);
      if (au(d)) {
        const h = i[u], f = s[d] = be(h) || Se(h) ? { type: h } : Ye({}, h), p = f.type;
        let y = !1, w = !0;
        if (be(p))
          for (let _ = 0; _ < p.length; ++_) {
            const b = p[_], v = Se(b) && b.name;
            if (v === "Boolean") {
              y = !0;
              break;
            } else v === "String" && (w = !1);
          }
        else
          y = Se(p) && p.name === "Boolean";
        f[
          0
          /* shouldCast */
        ] = y, f[
          1
          /* shouldCastTrue */
        ] = w, (y || je(f, "default")) && r.push(d);
      }
    }
  const c = [s, r];
  return ze(e) && o.set(e, c), c;
}
function au(e) {
  return e[0] !== "$" && !No(e);
}
const pa = (e) => e === "_" || e === "_ctx" || e === "$stable", va = (e) => be(e) ? e.map(Ft) : [Ft(e)], wh = (e, t, n) => {
  if (t._n)
    return t;
  const o = $((...l) => va(t(...l)), n);
  return o._c = !1, o;
}, _d = (e, t, n) => {
  const o = e._ctx;
  for (const l in e) {
    if (pa(l)) continue;
    const i = e[l];
    if (Se(i))
      t[l] = wh(l, i, o);
    else if (i != null) {
      const s = va(i);
      t[l] = () => s;
    }
  }
}, Cd = (e, t) => {
  const n = va(t);
  e.slots.default = () => n;
}, xd = (e, t, n) => {
  for (const o in t)
    (n || !pa(o)) && (e[o] = t[o]);
}, _h = (e, t, n) => {
  const o = e.slots = gd();
  if (e.vnode.shapeFlag & 32) {
    const l = t._;
    l ? (xd(o, t, n), n && wc(o, "_", l, !0)) : _d(t, o);
  } else t && Cd(e, t);
}, Ch = (e, t, n) => {
  const { vnode: o, slots: l } = e;
  let i = !0, s = De;
  if (o.shapeFlag & 32) {
    const r = t._;
    r ? n && r === 1 ? i = !1 : xd(l, t, n) : (i = !t.$stable, _d(t, l)), s = t;
  } else t && (Cd(e, t), s = { default: 1 });
  if (i)
    for (const r in l)
      !pa(r) && s[r] == null && delete l[r];
}, ct = Md;
function Ed(e) {
  return kd(e);
}
function Sd(e) {
  return kd(e, Lv);
}
function kd(e, t) {
  const n = as();
  n.__VUE__ = !0;
  const {
    insert: o,
    remove: l,
    patchProp: i,
    createElement: s,
    createText: r,
    createComment: a,
    setText: c,
    setElementText: u,
    parentNode: d,
    nextSibling: h,
    setScopeId: f = Wt,
    insertStaticContent: p
  } = e, y = (E, P, H, ie = null, ee = null, ne = null, ce = void 0, ae = null, re = !!P.dynamicChildren) => {
    if (E === P)
      return;
    E && !Qt(E, P) && (ie = xe(E), _e(E, ee, ne, !0), E = null), P.patchFlag === -2 && (re = !1, P.dynamicChildren = null);
    const { type: le, ref: Ce, shapeFlag: pe } = P;
    switch (le) {
      case Hn:
        w(E, P, H, ie);
        break;
      case lt:
        _(E, P, H, ie);
        break;
      case co:
        E == null && b(P, H, ie, ce);
        break;
      case fe:
        N(
          E,
          P,
          H,
          ie,
          ee,
          ne,
          ce,
          ae,
          re
        );
        break;
      default:
        pe & 1 ? S(
          E,
          P,
          H,
          ie,
          ee,
          ne,
          ce,
          ae,
          re
        ) : pe & 6 ? K(
          E,
          P,
          H,
          ie,
          ee,
          ne,
          ce,
          ae,
          re
        ) : (pe & 64 || pe & 128) && le.process(
          E,
          P,
          H,
          ie,
          ee,
          ne,
          ce,
          ae,
          re,
          at
        );
    }
    Ce != null && ee ? Uo(Ce, E && E.ref, ne, P || E, !P) : Ce == null && E && E.ref != null && Uo(E.ref, null, ne, E, !0);
  }, w = (E, P, H, ie) => {
    if (E == null)
      o(
        P.el = r(P.children),
        H,
        ie
      );
    else {
      const ee = P.el = E.el;
      P.children !== E.children && c(ee, P.children);
    }
  }, _ = (E, P, H, ie) => {
    E == null ? o(
      P.el = a(P.children || ""),
      H,
      ie
    ) : P.el = E.el;
  }, b = (E, P, H, ie) => {
    [E.el, E.anchor] = p(
      E.children,
      P,
      H,
      ie,
      E.el,
      E.anchor
    );
  }, v = ({ el: E, anchor: P }, H, ie) => {
    let ee;
    for (; E && E !== P; )
      ee = h(E), o(E, H, ie), E = ee;
    o(P, H, ie);
  }, g = ({ el: E, anchor: P }) => {
    let H;
    for (; E && E !== P; )
      H = h(E), l(E), E = H;
    l(P);
  }, S = (E, P, H, ie, ee, ne, ce, ae, re) => {
    P.type === "svg" ? ce = "svg" : P.type === "math" && (ce = "mathml"), E == null ? T(
      P,
      H,
      ie,
      ee,
      ne,
      ce,
      ae,
      re
    ) : x(
      E,
      P,
      ee,
      ne,
      ce,
      ae,
      re
    );
  }, T = (E, P, H, ie, ee, ne, ce, ae) => {
    let re, le;
    const { props: Ce, shapeFlag: pe, transition: ye, dirs: W } = E;
    if (re = E.el = s(
      E.type,
      ne,
      Ce && Ce.is,
      Ce
    ), pe & 8 ? u(re, E.children) : pe & 16 && L(
      E.children,
      re,
      null,
      ie,
      ee,
      Us(E, ne),
      ce,
      ae
    ), W && un(E, null, ie, "created"), I(re, E, E.scopeId, ce, ie), Ce) {
      for (const ue in Ce)
        ue !== "value" && !No(ue) && i(re, ue, null, Ce[ue], ne, ie);
      "value" in Ce && i(re, "value", null, Ce.value, ne), (le = Ce.onVnodeBeforeMount) && $t(le, ie, E);
    }
    W && un(E, null, ie, "beforeMount");
    const oe = Od(ee, ye);
    oe && ye.beforeEnter(re), o(re, P, H), ((le = Ce && Ce.onVnodeMounted) || oe || W) && ct(() => {
      le && $t(le, ie, E), oe && ye.enter(re), W && un(E, null, ie, "mounted");
    }, ee);
  }, I = (E, P, H, ie, ee) => {
    if (H && f(E, H), ie)
      for (let ne = 0; ne < ie.length; ne++)
        f(E, ie[ne]);
    if (ee) {
      let ne = ee.subTree;
      if (P === ne || Bi(ne.type) && (ne.ssContent === P || ne.ssFallback === P)) {
        const ce = ee.vnode;
        I(
          E,
          ce,
          ce.scopeId,
          ce.slotScopeIds,
          ee.parent
        );
      }
    }
  }, L = (E, P, H, ie, ee, ne, ce, ae, re = 0) => {
    for (let le = re; le < E.length; le++) {
      const Ce = E[le] = ae ? Bn(E[le]) : Ft(E[le]);
      y(
        null,
        Ce,
        P,
        H,
        ie,
        ee,
        ne,
        ce,
        ae
      );
    }
  }, x = (E, P, H, ie, ee, ne, ce) => {
    const ae = P.el = E.el;
    let { patchFlag: re, dynamicChildren: le, dirs: Ce } = P;
    re |= E.patchFlag & 16;
    const pe = E.props || De, ye = P.props || De;
    let W;
    if (H && no(H, !1), (W = ye.onVnodeBeforeUpdate) && $t(W, H, P, E), Ce && un(P, E, H, "beforeUpdate"), H && no(H, !0), (pe.innerHTML && ye.innerHTML == null || pe.textContent && ye.textContent == null) && u(ae, ""), le ? O(
      E.dynamicChildren,
      le,
      ae,
      H,
      ie,
      Us(P, ee),
      ne
    ) : ce || R(
      E,
      P,
      ae,
      null,
      H,
      ie,
      Us(P, ee),
      ne,
      !1
    ), re > 0) {
      if (re & 16)
        U(ae, pe, ye, H, ee);
      else if (re & 2 && pe.class !== ye.class && i(ae, "class", null, ye.class, ee), re & 4 && i(ae, "style", pe.style, ye.style, ee), re & 8) {
        const oe = P.dynamicProps;
        for (let ue = 0; ue < oe.length; ue++) {
          const ve = oe[ue], ke = pe[ve], Pe = ye[ve];
          (Pe !== ke || ve === "value") && i(ae, ve, ke, Pe, ee, H);
        }
      }
      re & 1 && E.children !== P.children && u(ae, P.children);
    } else !ce && le == null && U(ae, pe, ye, H, ee);
    ((W = ye.onVnodeUpdated) || Ce) && ct(() => {
      W && $t(W, H, P, E), Ce && un(P, E, H, "updated");
    }, ie);
  }, O = (E, P, H, ie, ee, ne, ce) => {
    for (let ae = 0; ae < P.length; ae++) {
      const re = E[ae], le = P[ae], Ce = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        re.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (re.type === fe || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Qt(re, le) || // - In the case of a component, it could contain anything.
        re.shapeFlag & 198) ? d(re.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          H
        )
      );
      y(
        re,
        le,
        Ce,
        null,
        ie,
        ee,
        ne,
        ce,
        !0
      );
    }
  }, U = (E, P, H, ie, ee) => {
    if (P !== H) {
      if (P !== De)
        for (const ne in P)
          !No(ne) && !(ne in H) && i(
            E,
            ne,
            P[ne],
            null,
            ee,
            ie
          );
      for (const ne in H) {
        if (No(ne)) continue;
        const ce = H[ne], ae = P[ne];
        ce !== ae && ne !== "value" && i(E, ne, ae, ce, ee, ie);
      }
      "value" in H && i(E, "value", P.value, H.value, ee);
    }
  }, N = (E, P, H, ie, ee, ne, ce, ae, re) => {
    const le = P.el = E ? E.el : r(""), Ce = P.anchor = E ? E.anchor : r("");
    let { patchFlag: pe, dynamicChildren: ye, slotScopeIds: W } = P;
    W && (ae = ae ? ae.concat(W) : W), E == null ? (o(le, H, ie), o(Ce, H, ie), L(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      P.children || [],
      H,
      Ce,
      ee,
      ne,
      ce,
      ae,
      re
    )) : pe > 0 && pe & 64 && ye && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    E.dynamicChildren ? (O(
      E.dynamicChildren,
      ye,
      H,
      ee,
      ne,
      ce,
      ae
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (P.key != null || ee && P === ee.subTree) && ha(
      E,
      P,
      !0
      /* shallow */
    )) : R(
      E,
      P,
      H,
      Ce,
      ee,
      ne,
      ce,
      ae,
      re
    );
  }, K = (E, P, H, ie, ee, ne, ce, ae, re) => {
    P.slotScopeIds = ae, E == null ? P.shapeFlag & 512 ? ee.ctx.activate(
      P,
      H,
      ie,
      ce,
      re
    ) : X(
      P,
      H,
      ie,
      ee,
      ne,
      ce,
      re
    ) : q(E, P, re);
  }, X = (E, P, H, ie, ee, ne, ce) => {
    const ae = E.component = Vd(
      E,
      ie,
      ee
    );
    if (Wl(E) && (ae.ctx.renderer = at), jd(ae, !1, ce), ae.asyncDep) {
      if (ee && ee.registerDep(ae, A, ce), !E.el) {
        const re = ae.subTree = j(lt);
        _(null, re, P, H), E.placeholder = re.el;
      }
    } else
      A(
        ae,
        E,
        P,
        H,
        ee,
        ne,
        ce
      );
  }, q = (E, P, H) => {
    const ie = P.component = E.component;
    if (Ph(E, P, H))
      if (ie.asyncDep && !ie.asyncResolved) {
        k(ie, P, H);
        return;
      } else
        ie.next = P, ie.update();
    else
      P.el = E.el, ie.vnode = P;
  }, A = (E, P, H, ie, ee, ne, ce) => {
    const ae = () => {
      if (E.isMounted) {
        let { next: pe, bu: ye, u: W, parent: oe, vnode: ue } = E;
        {
          const Be = Ad(E);
          if (Be) {
            pe && (pe.el = ue.el, k(E, pe, ce)), Be.asyncDep.then(() => {
              E.isUnmounted || ae();
            });
            return;
          }
        }
        let ve = pe, ke;
        no(E, !1), pe ? (pe.el = ue.el, k(E, pe, ce)) : pe = ue, ye && Bo(ye), (ke = pe.props && pe.props.onVnodeBeforeUpdate) && $t(ke, oe, pe, ue), no(E, !0);
        const Pe = wi(E), Ne = E.subTree;
        E.subTree = Pe, y(
          Ne,
          Pe,
          // parent may have changed if it's in a teleport
          d(Ne.el),
          // anchor may have changed if it's in a fragment
          xe(Ne),
          E,
          ee,
          ne
        ), pe.el = Pe.el, ve === null && xs(E, Pe.el), W && ct(W, ee), (ke = pe.props && pe.props.onVnodeUpdated) && ct(
          () => $t(ke, oe, pe, ue),
          ee
        );
      } else {
        let pe;
        const { el: ye, props: W } = P, { bm: oe, m: ue, parent: ve, root: ke, type: Pe } = E, Ne = Un(P);
        if (no(E, !1), oe && Bo(oe), !Ne && (pe = W && W.onVnodeBeforeMount) && $t(pe, ve, P), no(E, !0), ye && qe) {
          const Be = () => {
            E.subTree = wi(E), qe(
              ye,
              E.subTree,
              E,
              ee,
              null
            );
          };
          Ne && Pe.__asyncHydrate ? Pe.__asyncHydrate(
            ye,
            E,
            Be
          ) : Be();
        } else {
          ke.ce && // @ts-expect-error _def is private
          ke.ce._def.shadowRoot !== !1 && ke.ce._injectChildStyle(Pe);
          const Be = E.subTree = wi(E);
          y(
            null,
            Be,
            H,
            ie,
            E,
            ee,
            ne
          ), P.el = Be.el;
        }
        if (ue && ct(ue, ee), !Ne && (pe = W && W.onVnodeMounted)) {
          const Be = P;
          ct(
            () => $t(pe, ve, Be),
            ee
          );
        }
        (P.shapeFlag & 256 || ve && Un(ve.vnode) && ve.vnode.shapeFlag & 256) && E.a && ct(E.a, ee), E.isMounted = !0, P = H = ie = null;
      }
    };
    E.scope.on();
    const re = E.effect = new Pl(ae);
    E.scope.off();
    const le = E.update = re.run.bind(re), Ce = E.job = re.runIfDirty.bind(re);
    Ce.i = E, Ce.id = E.uid, re.scheduler = () => la(Ce), no(E, !0), le();
  }, k = (E, P, H) => {
    P.component = E;
    const ie = E.vnode.props;
    E.vnode = P, E.next = null, yh(E, P.props, ie, H), Ch(E, P.children, H), xn(), Xa(E), En();
  }, R = (E, P, H, ie, ee, ne, ce, ae, re = !1) => {
    const le = E && E.children, Ce = E ? E.shapeFlag : 0, pe = P.children, { patchFlag: ye, shapeFlag: W } = P;
    if (ye > 0) {
      if (ye & 128) {
        G(
          le,
          pe,
          H,
          ie,
          ee,
          ne,
          ce,
          ae,
          re
        );
        return;
      } else if (ye & 256) {
        J(
          le,
          pe,
          H,
          ie,
          ee,
          ne,
          ce,
          ae,
          re
        );
        return;
      }
    }
    W & 8 ? (Ce & 16 && Ge(le, ee, ne), pe !== le && u(H, pe)) : Ce & 16 ? W & 16 ? G(
      le,
      pe,
      H,
      ie,
      ee,
      ne,
      ce,
      ae,
      re
    ) : Ge(le, ee, ne, !0) : (Ce & 8 && u(H, ""), W & 16 && L(
      pe,
      H,
      ie,
      ee,
      ne,
      ce,
      ae,
      re
    ));
  }, J = (E, P, H, ie, ee, ne, ce, ae, re) => {
    E = E || Lo, P = P || Lo;
    const le = E.length, Ce = P.length, pe = Math.min(le, Ce);
    let ye;
    for (ye = 0; ye < pe; ye++) {
      const W = P[ye] = re ? Bn(P[ye]) : Ft(P[ye]);
      y(
        E[ye],
        W,
        H,
        null,
        ee,
        ne,
        ce,
        ae,
        re
      );
    }
    le > Ce ? Ge(
      E,
      ee,
      ne,
      !0,
      !1,
      pe
    ) : L(
      P,
      H,
      ie,
      ee,
      ne,
      ce,
      ae,
      re,
      pe
    );
  }, G = (E, P, H, ie, ee, ne, ce, ae, re) => {
    let le = 0;
    const Ce = P.length;
    let pe = E.length - 1, ye = Ce - 1;
    for (; le <= pe && le <= ye; ) {
      const W = E[le], oe = P[le] = re ? Bn(P[le]) : Ft(P[le]);
      if (Qt(W, oe))
        y(
          W,
          oe,
          H,
          null,
          ee,
          ne,
          ce,
          ae,
          re
        );
      else
        break;
      le++;
    }
    for (; le <= pe && le <= ye; ) {
      const W = E[pe], oe = P[ye] = re ? Bn(P[ye]) : Ft(P[ye]);
      if (Qt(W, oe))
        y(
          W,
          oe,
          H,
          null,
          ee,
          ne,
          ce,
          ae,
          re
        );
      else
        break;
      pe--, ye--;
    }
    if (le > pe) {
      if (le <= ye) {
        const W = ye + 1, oe = W < Ce ? P[W].el : ie;
        for (; le <= ye; )
          y(
            null,
            P[le] = re ? Bn(P[le]) : Ft(P[le]),
            H,
            oe,
            ee,
            ne,
            ce,
            ae,
            re
          ), le++;
      }
    } else if (le > ye)
      for (; le <= pe; )
        _e(E[le], ee, ne, !0), le++;
    else {
      const W = le, oe = le, ue = /* @__PURE__ */ new Map();
      for (le = oe; le <= ye; le++) {
        const Je = P[le] = re ? Bn(P[le]) : Ft(P[le]);
        Je.key != null && ue.set(Je.key, le);
      }
      let ve, ke = 0;
      const Pe = ye - oe + 1;
      let Ne = !1, Be = 0;
      const ht = new Array(Pe);
      for (le = 0; le < Pe; le++) ht[le] = 0;
      for (le = W; le <= pe; le++) {
        const Je = E[le];
        if (ke >= Pe) {
          _e(Je, ee, ne, !0);
          continue;
        }
        let ut;
        if (Je.key != null)
          ut = ue.get(Je.key);
        else
          for (ve = oe; ve <= ye; ve++)
            if (ht[ve - oe] === 0 && Qt(Je, P[ve])) {
              ut = ve;
              break;
            }
        ut === void 0 ? _e(Je, ee, ne, !0) : (ht[ut - oe] = le + 1, ut >= Be ? Be = ut : Ne = !0, y(
          Je,
          P[ut],
          H,
          null,
          ee,
          ne,
          ce,
          ae,
          re
        ), ke++);
      }
      const jt = Ne ? xh(ht) : Lo;
      for (ve = jt.length - 1, le = Pe - 1; le >= 0; le--) {
        const Je = oe + le, ut = P[Je], Ut = P[Je + 1], wt = Je + 1 < Ce ? (
          // #13559, fallback to el placeholder for unresolved async component
          Ut.el || Ut.placeholder
        ) : ie;
        ht[le] === 0 ? y(
          null,
          ut,
          H,
          wt,
          ee,
          ne,
          ce,
          ae,
          re
        ) : Ne && (ve < 0 || le !== jt[ve] ? we(ut, H, wt, 2) : ve--);
      }
    }
  }, we = (E, P, H, ie, ee = null) => {
    const { el: ne, type: ce, transition: ae, children: re, shapeFlag: le } = E;
    if (le & 6) {
      we(E.component.subTree, P, H, ie);
      return;
    }
    if (le & 128) {
      E.suspense.move(P, H, ie);
      return;
    }
    if (le & 64) {
      ce.move(E, P, H, at);
      return;
    }
    if (ce === fe) {
      o(ne, P, H);
      for (let pe = 0; pe < re.length; pe++)
        we(re[pe], P, H, ie);
      o(E.anchor, P, H);
      return;
    }
    if (ce === co) {
      v(E, P, H);
      return;
    }
    if (ie !== 2 && le & 1 && ae)
      if (ie === 0)
        ae.beforeEnter(ne), o(ne, P, H), ct(() => ae.enter(ne), ee);
      else {
        const { leave: pe, delayLeave: ye, afterLeave: W } = ae, oe = () => {
          E.ctx.isUnmounted ? l(ne) : o(ne, P, H);
        }, ue = () => {
          ne._isLeaving && ne[yn](
            !0
            /* cancelled */
          ), pe(ne, () => {
            oe(), W && W();
          });
        };
        ye ? ye(ne, oe, ue) : ue();
      }
    else
      o(ne, P, H);
  }, _e = (E, P, H, ie = !1, ee = !1) => {
    const {
      type: ne,
      props: ce,
      ref: ae,
      children: re,
      dynamicChildren: le,
      shapeFlag: Ce,
      patchFlag: pe,
      dirs: ye,
      cacheIndex: W
    } = E;
    if (pe === -2 && (ee = !1), ae != null && (xn(), Uo(ae, null, H, E, !0), En()), W != null && (P.renderCache[W] = void 0), Ce & 256) {
      P.ctx.deactivate(E);
      return;
    }
    const oe = Ce & 1 && ye, ue = !Un(E);
    let ve;
    if (ue && (ve = ce && ce.onVnodeBeforeUnmount) && $t(ve, P, E), Ce & 6)
      Ae(E.component, H, ie);
    else {
      if (Ce & 128) {
        E.suspense.unmount(H, ie);
        return;
      }
      oe && un(E, null, P, "beforeUnmount"), Ce & 64 ? E.type.remove(
        E,
        P,
        H,
        at,
        ie
      ) : le && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !le.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (ne !== fe || pe > 0 && pe & 64) ? Ge(
        le,
        P,
        H,
        !1,
        !0
      ) : (ne === fe && pe & 384 || !ee && Ce & 16) && Ge(re, P, H), ie && Ke(E);
    }
    (ue && (ve = ce && ce.onVnodeUnmounted) || oe) && ct(() => {
      ve && $t(ve, P, E), oe && un(E, null, P, "unmounted");
    }, H);
  }, Ke = (E) => {
    const { type: P, el: H, anchor: ie, transition: ee } = E;
    if (P === fe) {
      Le(H, ie);
      return;
    }
    if (P === co) {
      g(E);
      return;
    }
    const ne = () => {
      l(H), ee && !ee.persisted && ee.afterLeave && ee.afterLeave();
    };
    if (E.shapeFlag & 1 && ee && !ee.persisted) {
      const { leave: ce, delayLeave: ae } = ee, re = () => ce(H, ne);
      ae ? ae(E.el, ne, re) : re();
    } else
      ne();
  }, Le = (E, P) => {
    let H;
    for (; E !== P; )
      H = h(E), l(E), E = H;
    l(P);
  }, Ae = (E, P, H) => {
    const { bum: ie, scope: ee, job: ne, subTree: ce, um: ae, m: re, a: le } = E;
    Vi(re), Vi(le), ie && Bo(ie), ee.stop(), ne && (ne.flags |= 8, _e(ce, E, P, H)), ae && ct(ae, P), ct(() => {
      E.isUnmounted = !0;
    }, P);
  }, Ge = (E, P, H, ie = !1, ee = !1, ne = 0) => {
    for (let ce = ne; ce < E.length; ce++)
      _e(E[ce], P, H, ie, ee);
  }, xe = (E) => {
    if (E.shapeFlag & 6)
      return xe(E.component.subTree);
    if (E.shapeFlag & 128)
      return E.suspense.next();
    const P = h(E.anchor || E.el), H = P && P[Gc];
    return H ? h(H) : P;
  };
  let me = !1;
  const Ie = (E, P, H) => {
    E == null ? P._vnode && _e(P._vnode, null, null, !0) : y(
      P._vnode || null,
      E,
      P,
      null,
      null,
      null,
      H
    ), P._vnode = E, me || (me = !0, Xa(), Li(), me = !1);
  }, at = {
    p: y,
    um: _e,
    m: we,
    r: Ke,
    mt: X,
    mc: L,
    pc: R,
    pbc: O,
    n: xe,
    o: e
  };
  let $e, qe;
  return t && ([$e, qe] = t(
    at
  )), {
    render: Ie,
    hydrate: $e,
    createApp: hh(Ie, $e)
  };
}
function Us({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function no({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Od(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function ha(e, t, n = !1) {
  const o = e.children, l = t.children;
  if (be(o) && be(l))
    for (let i = 0; i < o.length; i++) {
      const s = o[i];
      let r = l[i];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = l[i] = Bn(l[i]), r.el = s.el), !n && r.patchFlag !== -2 && ha(s, r)), r.type === Hn && // avoid cached text nodes retaining detached dom nodes
      r.patchFlag !== -1 && (r.el = s.el), r.type === lt && !r.el && (r.el = s.el);
    }
}
function xh(e) {
  const t = e.slice(), n = [0];
  let o, l, i, s, r;
  const a = e.length;
  for (o = 0; o < a; o++) {
    const c = e[o];
    if (c !== 0) {
      if (l = n[n.length - 1], e[l] < c) {
        t[o] = l, n.push(o);
        continue;
      }
      for (i = 0, s = n.length - 1; i < s; )
        r = i + s >> 1, e[n[r]] < c ? i = r + 1 : s = r;
      c < e[n[i]] && (i > 0 && (t[o] = n[i - 1]), n[i] = o);
    }
  }
  for (i = n.length, s = n[i - 1]; i-- > 0; )
    n[i] = s, s = t[s];
  return n;
}
function Ad(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Ad(t);
}
function Vi(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Td = Symbol.for("v-scx"), Pd = () => dn(Td);
function Vt(e, t) {
  return Yl(e, null, t);
}
function _s(e, t) {
  return Yl(
    e,
    null,
    { flush: "post" }
  );
}
function ma(e, t) {
  return Yl(
    e,
    null,
    { flush: "sync" }
  );
}
function de(e, t, n) {
  return Yl(e, t, n);
}
function Yl(e, t, n = De) {
  const { immediate: o, deep: l, flush: i, once: s } = n, r = Ye({}, n), a = t && o || !t && i !== "post";
  let c;
  if (Go) {
    if (i === "sync") {
      const f = Pd();
      c = f.__watcherHandles || (f.__watcherHandles = []);
    } else if (!a) {
      const f = () => {
      };
      return f.stop = Wt, f.resume = Wt, f.pause = Wt, f;
    }
  }
  const u = gt;
  r.call = (f, p, y) => Xt(f, u, p, y);
  let d = !1;
  i === "post" ? r.scheduler = (f) => {
    ct(f, u && u.suspense);
  } : i !== "sync" && (d = !0, r.scheduler = (f, p) => {
    p ? f() : la(f);
  }), r.augmentJob = (f) => {
    t && (f.flags |= 4), d && (f.flags |= 2, u && (f.id = u.uid, f.i = u));
  };
  const h = _v(e, t, r);
  return Go && (c ? c.push(h) : a && h()), h;
}
function Eh(e, t, n) {
  const o = this.proxy, l = nt(e) ? e.includes(".") ? Rd(o, e) : () => o[e] : e.bind(o, o);
  let i;
  Se(t) ? i = t : (i = t.handler, n = t);
  const s = ho(this), r = Yl(l, i.bind(o), n);
  return s(), r;
}
function Rd(e, t) {
  const n = t.split(".");
  return () => {
    let o = e;
    for (let l = 0; l < n.length && o; l++)
      o = o[n[l]];
    return o;
  };
}
function Bt(e, t, n = De) {
  const o = Xe(), l = dt(t), i = Dt(t), s = Id(e, l), r = na((a, c) => {
    let u, d = De, h;
    return ma(() => {
      const f = e[l];
      Rt(u, f) && (u = f, c());
    }), {
      get() {
        return a(), n.get ? n.get(u) : u;
      },
      set(f) {
        const p = n.set ? n.set(f) : f;
        if (!Rt(p, u) && !(d !== De && Rt(f, d)))
          return;
        const y = o.vnode.props;
        y && // check if parent has passed v-model
        (t in y || l in y || i in y) && (`onUpdate:${t}` in y || `onUpdate:${l}` in y || `onUpdate:${i}` in y) || (u = f, c()), o.emit(`update:${t}`, p), Rt(f, p) && Rt(f, d) && !Rt(p, h) && c(), d = f, h = p;
      }
    };
  });
  return r[Symbol.iterator] = () => {
    let a = 0;
    return {
      next() {
        return a < 2 ? { value: a++ ? s || De : r, done: !1 } : { done: !0 };
      }
    };
  }, r;
}
const Id = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${dt(t)}Modifiers`] || e[`${Dt(t)}Modifiers`];
function Sh(e, t, ...n) {
  if (e.isUnmounted) return;
  const o = e.vnode.props || De;
  let l = n;
  const i = t.startsWith("update:"), s = i && Id(o, t.slice(7));
  s && (s.trim && (l = n.map((u) => nt(u) ? u.trim() : u)), s.number && (l = n.map(Ti)));
  let r, a = o[r = Vo(t)] || // also try camelCase event handler (#2249)
  o[r = Vo(dt(t))];
  !a && i && (a = o[r = Vo(Dt(t))]), a && Xt(
    a,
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
    e.emitted[r] = !0, Xt(
      c,
      e,
      6,
      l
    );
  }
}
const kh = /* @__PURE__ */ new WeakMap();
function $d(e, t, n = !1) {
  const o = n ? kh : t.emitsCache, l = o.get(e);
  if (l !== void 0)
    return l;
  const i = e.emits;
  let s = {}, r = !1;
  if (!Se(e)) {
    const a = (c) => {
      const u = $d(c, t, !0);
      u && (r = !0, Ye(s, u));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !i && !r ? (ze(e) && o.set(e, null), null) : (be(i) ? i.forEach((a) => s[a] = null) : Ye(s, i), ze(e) && o.set(e, s), s);
}
function Cs(e, t) {
  return !e || !Ul(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), je(e, t[0].toLowerCase() + t.slice(1)) || je(e, Dt(t)) || je(e, t));
}
function wi(e) {
  const {
    type: t,
    vnode: n,
    proxy: o,
    withProxy: l,
    propsOptions: [i],
    slots: s,
    attrs: r,
    emit: a,
    render: c,
    renderCache: u,
    props: d,
    data: h,
    setupState: f,
    ctx: p,
    inheritAttrs: y
  } = e, w = Ml(e);
  let _, b;
  try {
    if (n.shapeFlag & 4) {
      const g = l || o, S = g;
      _ = Ft(
        c.call(
          S,
          g,
          u,
          d,
          f,
          h,
          p
        )
      ), b = r;
    } else {
      const g = t;
      _ = Ft(
        g.length > 1 ? g(
          d,
          { attrs: r, slots: s, emit: a }
        ) : g(
          d,
          null
        )
      ), b = t.props ? r : Ah(r);
    }
  } catch (g) {
    Al.length = 0, Eo(g, e, 1), _ = j(lt);
  }
  let v = _;
  if (b && y !== !1) {
    const g = Object.keys(b), { shapeFlag: S } = v;
    g.length && S & 7 && (i && g.some(Kr) && (b = Th(
      b,
      i
    )), v = on(v, b, !1, !0));
  }
  return n.dirs && (v = on(v, null, !1, !0), v.dirs = v.dirs ? v.dirs.concat(n.dirs) : n.dirs), n.transition && kn(v, n.transition), _ = v, Ml(w), _;
}
function Oh(e, t = !0) {
  let n;
  for (let o = 0; o < e.length; o++) {
    const l = e[o];
    if (On(l)) {
      if (l.type !== lt || l.children === "v-if") {
        if (n)
          return;
        n = l;
      }
    } else
      return;
  }
  return n;
}
const Ah = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Ul(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Th = (e, t) => {
  const n = {};
  for (const o in e)
    (!Kr(o) || !(o.slice(9) in t)) && (n[o] = e[o]);
  return n;
};
function Ph(e, t, n) {
  const { props: o, children: l, component: i } = e, { props: s, children: r, patchFlag: a } = t, c = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return o ? uu(o, s, c) : !!s;
    if (a & 8) {
      const u = t.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        const h = u[d];
        if (s[h] !== o[h] && !Cs(c, h))
          return !0;
      }
    }
  } else
    return (l || r) && (!r || !r.$stable) ? !0 : o === s ? !1 : o ? s ? uu(o, s, c) : !0 : !!s;
  return !1;
}
function uu(e, t, n) {
  const o = Object.keys(t);
  if (o.length !== Object.keys(e).length)
    return !0;
  for (let l = 0; l < o.length; l++) {
    const i = o[l];
    if (t[i] !== e[i] && !Cs(n, i))
      return !0;
  }
  return !1;
}
function xs({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const o = t.subTree;
    if (o.suspense && o.suspense.activeBranch === e && (o.el = e.el), o === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Bi = (e) => e.__isSuspense;
let wr = 0;
const Rh = {
  name: "Suspense",
  // In order to make Suspense tree-shakable, we need to avoid importing it
  // directly in the renderer. The renderer checks for the __isSuspense flag
  // on a vnode's type and calls the `process` method, passing in renderer
  // internals.
  __isSuspense: !0,
  process(e, t, n, o, l, i, s, r, a, c) {
    if (e == null)
      $h(
        t,
        n,
        o,
        l,
        i,
        s,
        r,
        a,
        c
      );
    else {
      if (i && i.deps > 0 && !e.suspense.isInFallback) {
        t.suspense = e.suspense, t.suspense.vnode = t, t.el = e.el;
        return;
      }
      Fh(
        e,
        t,
        n,
        o,
        l,
        s,
        r,
        a,
        c
      );
    }
  },
  hydrate: Mh,
  normalize: Dh
}, Ih = Rh;
function Ll(e, t) {
  const n = e.props && e.props[t];
  Se(n) && n();
}
function $h(e, t, n, o, l, i, s, r, a) {
  const {
    p: c,
    o: { createElement: u }
  } = a, d = u("div"), h = e.suspense = Fd(
    e,
    l,
    o,
    t,
    d,
    n,
    i,
    s,
    r,
    a
  );
  c(
    null,
    h.pendingBranch = e.ssContent,
    d,
    null,
    o,
    h,
    i,
    s
  ), h.deps > 0 ? (Ll(e, "onPending"), Ll(e, "onFallback"), c(
    null,
    e.ssFallback,
    t,
    n,
    o,
    null,
    // fallback tree will not have suspense context
    i,
    s
  ), Ho(h, e.ssFallback)) : h.resolve(!1, !0);
}
function Fh(e, t, n, o, l, i, s, r, { p: a, um: c, o: { createElement: u } }) {
  const d = t.suspense = e.suspense;
  d.vnode = t, t.el = e.el;
  const h = t.ssContent, f = t.ssFallback, { activeBranch: p, pendingBranch: y, isInFallback: w, isHydrating: _ } = d;
  if (y)
    d.pendingBranch = h, Qt(y, h) ? (a(
      y,
      h,
      d.hiddenContainer,
      null,
      l,
      d,
      i,
      s,
      r
    ), d.deps <= 0 ? d.resolve() : w && (_ || (a(
      p,
      f,
      n,
      o,
      l,
      null,
      // fallback tree will not have suspense context
      i,
      s,
      r
    ), Ho(d, f)))) : (d.pendingId = wr++, _ ? (d.isHydrating = !1, d.activeBranch = y) : c(y, l, d), d.deps = 0, d.effects.length = 0, d.hiddenContainer = u("div"), w ? (a(
      null,
      h,
      d.hiddenContainer,
      null,
      l,
      d,
      i,
      s,
      r
    ), d.deps <= 0 ? d.resolve() : (a(
      p,
      f,
      n,
      o,
      l,
      null,
      // fallback tree will not have suspense context
      i,
      s,
      r
    ), Ho(d, f))) : p && Qt(p, h) ? (a(
      p,
      h,
      n,
      o,
      l,
      d,
      i,
      s,
      r
    ), d.resolve(!0)) : (a(
      null,
      h,
      d.hiddenContainer,
      null,
      l,
      d,
      i,
      s,
      r
    ), d.deps <= 0 && d.resolve()));
  else if (p && Qt(p, h))
    a(
      p,
      h,
      n,
      o,
      l,
      d,
      i,
      s,
      r
    ), Ho(d, h);
  else if (Ll(t, "onPending"), d.pendingBranch = h, h.shapeFlag & 512 ? d.pendingId = h.component.suspenseId : d.pendingId = wr++, a(
    null,
    h,
    d.hiddenContainer,
    null,
    l,
    d,
    i,
    s,
    r
  ), d.deps <= 0)
    d.resolve();
  else {
    const { timeout: b, pendingId: v } = d;
    b > 0 ? setTimeout(() => {
      d.pendingId === v && d.fallback(f);
    }, b) : b === 0 && d.fallback(f);
  }
}
function Fd(e, t, n, o, l, i, s, r, a, c, u = !1) {
  const {
    p: d,
    m: h,
    um: f,
    n: p,
    o: { parentNode: y, remove: w }
  } = c;
  let _;
  const b = Lh(e);
  b && t && t.pendingBranch && (_ = t.pendingId, t.deps++);
  const v = e.props ? Pi(e.props.timeout) : void 0, g = i, S = {
    vnode: e,
    parent: t,
    parentComponent: n,
    namespace: s,
    container: o,
    hiddenContainer: l,
    deps: 0,
    pendingId: wr++,
    timeout: typeof v == "number" ? v : -1,
    activeBranch: null,
    pendingBranch: null,
    isInFallback: !u,
    isHydrating: u,
    isUnmounted: !1,
    effects: [],
    resolve(T = !1, I = !1) {
      const {
        vnode: L,
        activeBranch: x,
        pendingBranch: O,
        pendingId: U,
        effects: N,
        parentComponent: K,
        container: X
      } = S;
      let q = !1;
      S.isHydrating ? S.isHydrating = !1 : T || (q = x && O.transition && O.transition.mode === "out-in", q && (x.transition.afterLeave = () => {
        U === S.pendingId && (h(
          O,
          X,
          i === g ? p(x) : i,
          0
        ), $l(N));
      }), x && (y(x.el) === X && (i = p(x)), f(x, K, S, !0)), q || h(O, X, i, 0)), Ho(S, O), S.pendingBranch = null, S.isInFallback = !1;
      let A = S.parent, k = !1;
      for (; A; ) {
        if (A.pendingBranch) {
          A.effects.push(...N), k = !0;
          break;
        }
        A = A.parent;
      }
      !k && !q && $l(N), S.effects = [], b && t && t.pendingBranch && _ === t.pendingId && (t.deps--, t.deps === 0 && !I && t.resolve()), Ll(L, "onResolve");
    },
    fallback(T) {
      if (!S.pendingBranch)
        return;
      const { vnode: I, activeBranch: L, parentComponent: x, container: O, namespace: U } = S;
      Ll(I, "onFallback");
      const N = p(L), K = () => {
        S.isInFallback && (d(
          null,
          T,
          O,
          N,
          x,
          null,
          // fallback tree will not have suspense context
          U,
          r,
          a
        ), Ho(S, T));
      }, X = T.transition && T.transition.mode === "out-in";
      X && (L.transition.afterLeave = K), S.isInFallback = !0, f(
        L,
        x,
        null,
        // no suspense so unmount hooks fire now
        !0
        // shouldRemove
      ), X || K();
    },
    move(T, I, L) {
      S.activeBranch && h(S.activeBranch, T, I, L), S.container = T;
    },
    next() {
      return S.activeBranch && p(S.activeBranch);
    },
    registerDep(T, I, L) {
      const x = !!S.pendingBranch;
      x && S.deps++;
      const O = T.vnode.el;
      T.asyncDep.catch((U) => {
        Eo(U, T, 0);
      }).then((U) => {
        if (T.isUnmounted || S.isUnmounted || S.pendingId !== T.suspenseId)
          return;
        T.asyncResolved = !0;
        const { vnode: N } = T;
        xr(T, U, !1), O && (N.el = O);
        const K = !O && T.subTree.el;
        I(
          T,
          N,
          // component may have been moved before resolve.
          // if this is not a hydration, instance.subTree will be the comment
          // placeholder.
          y(O || T.subTree.el),
          // anchor will not be used if this is hydration, so only need to
          // consider the comment placeholder case.
          O ? null : p(T.subTree),
          S,
          s,
          L
        ), K && w(K), xs(T, N.el), x && --S.deps === 0 && S.resolve();
      });
    },
    unmount(T, I) {
      S.isUnmounted = !0, S.activeBranch && f(
        S.activeBranch,
        n,
        T,
        I
      ), S.pendingBranch && f(
        S.pendingBranch,
        n,
        T,
        I
      );
    }
  };
  return S;
}
function Mh(e, t, n, o, l, i, s, r, a) {
  const c = t.suspense = Fd(
    t,
    o,
    n,
    e.parentNode,
    // eslint-disable-next-line no-restricted-globals
    document.createElement("div"),
    null,
    l,
    i,
    s,
    r,
    !0
  ), u = a(
    e,
    c.pendingBranch = t.ssContent,
    n,
    c,
    i,
    s
  );
  return c.deps === 0 && c.resolve(!1, !0), u;
}
function Dh(e) {
  const { shapeFlag: t, children: n } = e, o = t & 32;
  e.ssContent = cu(
    o ? n.default : n
  ), e.ssFallback = o ? cu(n.fallback) : j(lt);
}
function cu(e) {
  let t;
  if (Se(e)) {
    const n = vo && e._c;
    n && (e._d = !1, C()), e = e(), n && (e._d = !0, t = kt, Dd());
  }
  return be(e) && (e = Oh(e)), e = Ft(e), t && !e.dynamicChildren && (e.dynamicChildren = t.filter((n) => n !== e)), e;
}
function Md(e, t) {
  t && t.pendingBranch ? be(e) ? t.effects.push(...e) : t.effects.push(e) : $l(e);
}
function Ho(e, t) {
  e.activeBranch = t;
  const { vnode: n, parentComponent: o } = e;
  let l = t.el;
  for (; !l && t.component; )
    t = t.component.subTree, l = t.el;
  n.el = l, o && o.subTree === n && (o.vnode.el = l, xs(o, l));
}
function Lh(e) {
  const t = e.props && e.props.suspensible;
  return t != null && t !== !1;
}
const fe = Symbol.for("v-fgt"), Hn = Symbol.for("v-txt"), lt = Symbol.for("v-cmt"), co = Symbol.for("v-stc"), Al = [];
let kt = null;
function C(e = !1) {
  Al.push(kt = e ? null : []);
}
function Dd() {
  Al.pop(), kt = Al[Al.length - 1] || null;
}
let vo = 1;
function ql(e, t = !1) {
  vo += e, e < 0 && kt && t && (kt.hasOnce = !0);
}
function Ld(e) {
  return e.dynamicChildren = vo > 0 ? kt || Lo : null, Dd(), vo > 0 && kt && kt.push(e), e;
}
function D(e, t, n, o, l, i) {
  return Ld(
    B(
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
function z(e, t, n, o, l) {
  return Ld(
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
function On(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Qt(e, t) {
  return e.type === t.type && e.key === t.key;
}
function qh(e) {
}
const qd = ({ key: e }) => e ?? null, _i = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? nt(e) || it(e) || Se(e) ? { i: yt, r: e, k: t, f: !!n } : e : null);
function B(e, t = null, n = null, o = 0, l = null, i = e === fe ? 0 : 1, s = !1, r = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && qd(t),
    ref: t && _i(t),
    scopeId: hs,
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
  return r ? (ga(a, n), i & 128 && e.normalize(a)) : n && (a.shapeFlag |= nt(n) ? 8 : 16), vo > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  kt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && kt.push(a), a;
}
const j = Nh;
function Nh(e, t = null, n = null, o = 0, l = null, i = !1) {
  if ((!e || e === ad) && (e = lt), On(e)) {
    const r = on(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && ga(r, n), vo > 0 && !i && kt && (r.shapeFlag & 6 ? kt[kt.indexOf(e)] = r : kt.push(r)), r.patchFlag = -2, r;
  }
  if (Wh(e) && (e = e.__vccOpts), t) {
    t = $n(t);
    let { class: r, style: a } = t;
    r && !nt(r) && (t.class = ot(r)), ze(a) && (vs(a) && !be(a) && (a = Ye({}, a)), t.style = zt(a));
  }
  const s = nt(e) ? 1 : Bi(e) ? 128 : Yc(e) ? 64 : ze(e) ? 4 : Se(e) ? 2 : 0;
  return B(
    e,
    t,
    n,
    o,
    l,
    s,
    i,
    !0
  );
}
function $n(e) {
  return e ? vs(e) || yd(e) ? Ye({}, e) : e : null;
}
function on(e, t, n = !1, o = !1) {
  const { props: l, ref: i, patchFlag: s, children: r, transition: a } = e, c = t ? Ee(l || {}, t) : l, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && qd(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? be(i) ? i.concat(_i(t)) : [i, _i(t)] : _i(t)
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
    patchFlag: t && e.type !== fe ? s === -1 ? 16 : s | 16 : s,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: a,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && on(e.ssContent),
    ssFallback: e.ssFallback && on(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return a && o && kn(
    u,
    a.clone(u)
  ), u;
}
function ge(e = " ", t = 0) {
  return j(Hn, null, e, t);
}
function Nd(e, t) {
  const n = j(co, null, e);
  return n.staticCount = t, n;
}
function te(e = "", t = !1) {
  return t ? (C(), z(lt, null, e)) : j(lt, null, e);
}
function Ft(e) {
  return e == null || typeof e == "boolean" ? j(lt) : be(e) ? j(
    fe,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : On(e) ? Bn(e) : j(Hn, null, String(e));
}
function Bn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : on(e);
}
function ga(e, t) {
  let n = 0;
  const { shapeFlag: o } = e;
  if (t == null)
    t = null;
  else if (be(t))
    n = 16;
  else if (typeof t == "object")
    if (o & 65) {
      const l = t.default;
      l && (l._c && (l._d = !1), ga(e, l()), l._c && (l._d = !0));
      return;
    } else {
      n = 32;
      const l = t._;
      !l && !yd(t) ? t._ctx = yt : l === 3 && yt && (yt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Se(t) ? (t = { default: t, _ctx: yt }, n = 32) : (t = String(t), o & 64 ? (n = 16, t = [ge(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Ee(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const o = e[n];
    for (const l in o)
      if (l === "class")
        t.class !== o.class && (t.class = ot([t.class, o.class]));
      else if (l === "style")
        t.style = zt([t.style, o.style]);
      else if (Ul(l)) {
        const i = t[l], s = o[l];
        s && i !== s && !(be(i) && i.includes(s)) && (t[l] = i ? [].concat(i, s) : s);
      } else l !== "" && (t[l] = o[l]);
  }
  return t;
}
function $t(e, t, n, o = null) {
  Xt(e, t, 7, [
    n,
    o
  ]);
}
const Vh = hd();
let Bh = 0;
function Vd(e, t, n) {
  const o = e.type, l = (t ? t.appContext : e.appContext) || Vh, i = {
    uid: Bh++,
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
    scope: new Yr(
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
    propsOptions: wd(o, l),
    emitsOptions: $d(o, l),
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Sh.bind(null, i), e.ce && e.ce(i), i;
}
let gt = null;
const Xe = () => gt || yt;
let ji, _r;
{
  const e = as(), t = (n, o) => {
    let l;
    return (l = e[n]) || (l = e[n] = []), l.push(o), (i) => {
      l.length > 1 ? l.forEach((s) => s(i)) : l[0](i);
    };
  };
  ji = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => gt = n
  ), _r = t(
    "__VUE_SSR_SETTERS__",
    (n) => Go = n
  );
}
const ho = (e) => {
  const t = gt;
  return ji(e), e.scope.on(), () => {
    e.scope.off(), ji(t);
  };
}, Cr = () => {
  gt && gt.scope.off(), ji(null);
};
function Bd(e) {
  return e.vnode.shapeFlag & 4;
}
let Go = !1;
function jd(e, t = !1, n = !1) {
  t && _r(t);
  const { props: o, children: l } = e.vnode, i = Bd(e);
  gh(e, o, i, t), _h(e, l, n || t);
  const s = i ? jh(e, t) : void 0;
  return t && _r(!1), s;
}
function jh(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, mr);
  const { setup: o } = n;
  if (o) {
    xn();
    const l = e.setupContext = o.length > 1 ? Hd(e) : null, i = ho(e), s = ol(
      o,
      e,
      0,
      [
        e.props,
        l
      ]
    ), r = zr(s);
    if (En(), i(), (r || e.sp) && !Un(e) && ra(e), r) {
      if (s.then(Cr, Cr), t)
        return s.then((a) => {
          xr(e, a, t);
        }).catch((a) => {
          Eo(a, e, 0);
        });
      e.asyncDep = s;
    } else
      xr(e, s, t);
  } else
    Ud(e, t);
}
function xr(e, t, n) {
  Se(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ze(t) && (e.setupState = ta(t)), Ud(e, n);
}
let Ui, Er;
function Uh(e) {
  Ui = e, Er = (t) => {
    t.render._rc && (t.withProxy = new Proxy(t.ctx, Qv));
  };
}
const Hh = () => !Ui;
function Ud(e, t, n) {
  const o = e.type;
  if (!e.render) {
    if (!t && Ui && !o.render) {
      const l = o.template || fa(e).template;
      if (l) {
        const { isCustomElement: i, compilerOptions: s } = e.appContext.config, { delimiters: r, compilerOptions: a } = o, c = Ye(
          Ye(
            {
              isCustomElement: i,
              delimiters: r
            },
            s
          ),
          a
        );
        o.render = Ui(l, c);
      }
    }
    e.render = o.render || Wt, Er && Er(e);
  }
  {
    const l = ho(e);
    xn();
    try {
      uh(e);
    } finally {
      En(), l();
    }
  }
}
const Kh = {
  get(e, t) {
    return Et(e, "get", ""), e[t];
  }
};
function Hd(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Kh),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Xl(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(ta($i(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Ol)
        return Ol[n](e);
    },
    has(t, n) {
      return n in t || n in Ol;
    }
  })) : e.proxy;
}
function Sr(e, t = !0) {
  return Se(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Wh(e) {
  return Se(e) && "__vccOpts" in e;
}
const M = (e, t) => gv(e, t, Go);
function ft(e, t, n) {
  try {
    ql(-1);
    const o = arguments.length;
    return o === 2 ? ze(t) && !be(t) ? On(t) ? j(e, null, [t]) : j(e, t) : j(e, null, t) : (o > 3 ? n = Array.prototype.slice.call(arguments, 2) : o === 3 && On(n) && (n = [n]), j(e, t, n));
  } finally {
    ql(1);
  }
}
function zh() {
}
function Es(e, t, n, o) {
  const l = n[o];
  if (l && Kd(l, e))
    return l;
  const i = t();
  return i.memo = e.slice(), i.cacheIndex = o, n[o] = i;
}
function Kd(e, t) {
  const n = e.memo;
  if (n.length != t.length)
    return !1;
  for (let o = 0; o < n.length; o++)
    if (Rt(n[o], t[o]))
      return !1;
  return vo > 0 && kt && kt.push(e), !0;
}
const Wd = "3.5.22", Gh = Wt, Yh = kv, Xh = Io, Jh = zc, Zh = {
  createComponentInstance: Vd,
  setupComponent: jd,
  renderComponentRoot: wi,
  setCurrentRenderingInstance: Ml,
  isVNode: On,
  normalizeVNode: Ft,
  getComponentPublicInstance: Xl,
  ensureValidVNode: da,
  pushWarningContext: Cv,
  popWarningContext: xv
}, Qh = Zh, em = null, tm = null, nm = null;
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let kr;
const du = typeof window < "u" && window.trustedTypes;
if (du)
  try {
    kr = /* @__PURE__ */ du.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const zd = kr ? (e) => kr.createHTML(e) : (e) => e, om = "http://www.w3.org/2000/svg", lm = "http://www.w3.org/1998/Math/MathML", mn = typeof document < "u" ? document : null, fu = mn && /* @__PURE__ */ mn.createElement("template"), im = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, o) => {
    const l = t === "svg" ? mn.createElementNS(om, e) : t === "mathml" ? mn.createElementNS(lm, e) : n ? mn.createElement(e, { is: n }) : mn.createElement(e);
    return e === "select" && o && o.multiple != null && l.setAttribute("multiple", o.multiple), l;
  },
  createText: (e) => mn.createTextNode(e),
  createComment: (e) => mn.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => mn.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, o, l, i) {
    const s = n ? n.previousSibling : t.lastChild;
    if (l && (l === i || l.nextSibling))
      for (; t.insertBefore(l.cloneNode(!0), n), !(l === i || !(l = l.nextSibling)); )
        ;
    else {
      fu.innerHTML = zd(
        o === "svg" ? `<svg>${e}</svg>` : o === "mathml" ? `<math>${e}</math>` : e
      );
      const r = fu.content;
      if (o === "svg" || o === "mathml") {
        const a = r.firstChild;
        for (; a.firstChild; )
          r.appendChild(a.firstChild);
        r.removeChild(a);
      }
      t.insertBefore(r, n);
    }
    return [
      // first
      s ? s.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, Dn = "transition", gl = "animation", Yo = Symbol("_vtc"), Gd = {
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
}, Yd = /* @__PURE__ */ Ye(
  {},
  sa,
  Gd
), sm = (e) => (e.displayName = "Transition", e.props = Yd, e), rm = /* @__PURE__ */ sm(
  (e, { slots: t }) => ft(ed, Xd(e), t)
), oo = (e, t = []) => {
  be(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, pu = (e) => e ? be(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function Xd(e) {
  const t = {};
  for (const N in e)
    N in Gd || (t[N] = e[N]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: o,
    duration: l,
    enterFromClass: i = `${n}-enter-from`,
    enterActiveClass: s = `${n}-enter-active`,
    enterToClass: r = `${n}-enter-to`,
    appearFromClass: a = i,
    appearActiveClass: c = s,
    appearToClass: u = r,
    leaveFromClass: d = `${n}-leave-from`,
    leaveActiveClass: h = `${n}-leave-active`,
    leaveToClass: f = `${n}-leave-to`
  } = e, p = am(l), y = p && p[0], w = p && p[1], {
    onBeforeEnter: _,
    onEnter: b,
    onEnterCancelled: v,
    onLeave: g,
    onLeaveCancelled: S,
    onBeforeAppear: T = _,
    onAppear: I = b,
    onAppearCancelled: L = v
  } = t, x = (N, K, X, q) => {
    N._enterCancelled = q, qn(N, K ? u : r), qn(N, K ? c : s), X && X();
  }, O = (N, K) => {
    N._isLeaving = !1, qn(N, d), qn(N, f), qn(N, h), K && K();
  }, U = (N) => (K, X) => {
    const q = N ? I : b, A = () => x(K, N, X);
    oo(q, [K, A]), vu(() => {
      qn(K, N ? a : i), rn(K, N ? u : r), pu(q) || hu(K, o, y, A);
    });
  };
  return Ye(t, {
    onBeforeEnter(N) {
      oo(_, [N]), rn(N, i), rn(N, s);
    },
    onBeforeAppear(N) {
      oo(T, [N]), rn(N, a), rn(N, c);
    },
    onEnter: U(!1),
    onAppear: U(!0),
    onLeave(N, K) {
      N._isLeaving = !0;
      const X = () => O(N, K);
      rn(N, d), N._enterCancelled ? (rn(N, h), Or(N)) : (Or(N), rn(N, h)), vu(() => {
        N._isLeaving && (qn(N, d), rn(N, f), pu(g) || hu(N, o, w, X));
      }), oo(g, [N, X]);
    },
    onEnterCancelled(N) {
      x(N, !1, void 0, !0), oo(v, [N]);
    },
    onAppearCancelled(N) {
      x(N, !0, void 0, !0), oo(L, [N]);
    },
    onLeaveCancelled(N) {
      O(N), oo(S, [N]);
    }
  });
}
function am(e) {
  if (e == null)
    return null;
  if (ze(e))
    return [Hs(e.enter), Hs(e.leave)];
  {
    const t = Hs(e);
    return [t, t];
  }
}
function Hs(e) {
  return Pi(e);
}
function rn(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[Yo] || (e[Yo] = /* @__PURE__ */ new Set())).add(t);
}
function qn(e, t) {
  t.split(/\s+/).forEach((o) => o && e.classList.remove(o));
  const n = e[Yo];
  n && (n.delete(t), n.size || (e[Yo] = void 0));
}
function vu(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let um = 0;
function hu(e, t, n, o) {
  const l = e._endId = ++um, i = () => {
    l === e._endId && o();
  };
  if (n != null)
    return setTimeout(i, n);
  const { type: s, timeout: r, propCount: a } = Jd(e, t);
  if (!s)
    return o();
  const c = s + "end";
  let u = 0;
  const d = () => {
    e.removeEventListener(c, h), i();
  }, h = (f) => {
    f.target === e && ++u >= a && d();
  };
  setTimeout(() => {
    u < a && d();
  }, r + 1), e.addEventListener(c, h);
}
function Jd(e, t) {
  const n = window.getComputedStyle(e), o = (p) => (n[p] || "").split(", "), l = o(`${Dn}Delay`), i = o(`${Dn}Duration`), s = mu(l, i), r = o(`${gl}Delay`), a = o(`${gl}Duration`), c = mu(r, a);
  let u = null, d = 0, h = 0;
  t === Dn ? s > 0 && (u = Dn, d = s, h = i.length) : t === gl ? c > 0 && (u = gl, d = c, h = a.length) : (d = Math.max(s, c), u = d > 0 ? s > c ? Dn : gl : null, h = u ? u === Dn ? i.length : a.length : 0);
  const f = u === Dn && /\b(?:transform|all)(?:,|$)/.test(
    o(`${Dn}Property`).toString()
  );
  return {
    type: u,
    timeout: d,
    propCount: h,
    hasTransform: f
  };
}
function mu(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, o) => gu(n) + gu(e[o])));
}
function gu(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Or(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function cm(e, t, n) {
  const o = e[Yo];
  o && (t = (t ? [t, ...o] : [...o]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Hi = Symbol("_vod"), Zd = Symbol("_vsh"), Mt = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Hi] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : yl(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: o }) {
    !t != !n && (o ? t ? (o.beforeEnter(e), yl(e, !0), o.enter(e)) : o.leave(e, () => {
      yl(e, !1);
    }) : yl(e, t));
  },
  beforeUnmount(e, { value: t }) {
    yl(e, t);
  }
};
function yl(e, t) {
  e.style.display = t ? e[Hi] : "none", e[Zd] = !t;
}
function dm() {
  Mt.getSSRProps = ({ value: e }) => {
    if (!e)
      return { style: { display: "none" } };
  };
}
const Qd = Symbol("");
function fm(e) {
  const t = Xe();
  if (!t)
    return;
  const n = t.ut = (l = e(t.proxy)) => {
    Array.from(
      document.querySelectorAll(`[data-v-owner="${t.uid}"]`)
    ).forEach((i) => Ki(i, l));
  }, o = () => {
    const l = e(t.proxy);
    t.ce ? Ki(t.ce, l) : Ar(t.subTree, l), n(l);
  };
  ll(() => {
    $l(o);
  }), Ue(() => {
    de(o, Wt, { flush: "post" });
    const l = new MutationObserver(o);
    l.observe(t.subTree.el.parentNode, { childList: !0 }), bt(() => l.disconnect());
  });
}
function Ar(e, t) {
  if (e.shapeFlag & 128) {
    const n = e.suspense;
    e = n.activeBranch, n.pendingBranch && !n.isHydrating && n.effects.push(() => {
      Ar(n.activeBranch, t);
    });
  }
  for (; e.component; )
    e = e.component.subTree;
  if (e.shapeFlag & 1 && e.el)
    Ki(e.el, t);
  else if (e.type === fe)
    e.children.forEach((n) => Ar(n, t));
  else if (e.type === co) {
    let { el: n, anchor: o } = e;
    for (; n && (Ki(n, t), n !== o); )
      n = n.nextSibling;
  }
}
function Ki(e, t) {
  if (e.nodeType === 1) {
    const n = e.style;
    let o = "";
    for (const l in t) {
      const i = Up(t[l]);
      n.setProperty(`--${l}`, i), o += `--${l}: ${i};`;
    }
    n[Qd] = o;
  }
}
const pm = /(?:^|;)\s*display\s*:/;
function vm(e, t, n) {
  const o = e.style, l = nt(n);
  let i = !1;
  if (n && !l) {
    if (t)
      if (nt(t))
        for (const s of t.split(";")) {
          const r = s.slice(0, s.indexOf(":")).trim();
          n[r] == null && Ci(o, r, "");
        }
      else
        for (const s in t)
          n[s] == null && Ci(o, s, "");
    for (const s in n)
      s === "display" && (i = !0), Ci(o, s, n[s]);
  } else if (l) {
    if (t !== n) {
      const s = o[Qd];
      s && (n += ";" + s), o.cssText = n, i = pm.test(n);
    }
  } else t && e.removeAttribute("style");
  Hi in e && (e[Hi] = i ? o.display : "", e[Zd] && (o.display = "none"));
}
const yu = /\s*!important$/;
function Ci(e, t, n) {
  if (be(n))
    n.forEach((o) => Ci(e, t, o));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const o = hm(e, t);
    yu.test(n) ? e.setProperty(
      Dt(o),
      n.replace(yu, ""),
      "important"
    ) : e[o] = n;
  }
}
const bu = ["Webkit", "Moz", "ms"], Ks = {};
function hm(e, t) {
  const n = Ks[t];
  if (n)
    return n;
  let o = dt(t);
  if (o !== "filter" && o in e)
    return Ks[t] = o;
  o = Hl(o);
  for (let l = 0; l < bu.length; l++) {
    const i = bu[l] + o;
    if (i in e)
      return Ks[t] = i;
  }
  return t;
}
const wu = "http://www.w3.org/1999/xlink";
function _u(e, t, n, o, l, i = Bp(t)) {
  o && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(wu, t.slice(6, t.length)) : e.setAttributeNS(wu, t, n) : n == null || i && !_c(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : nn(n) ? String(n) : n
  );
}
function Cu(e, t, n, o, l) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? zd(n) : n);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const r = i === "OPTION" ? e.getAttribute("value") || "" : e.value, a = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (r !== a || !("_value" in e)) && (e.value = a), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let s = !1;
  if (n === "" || n == null) {
    const r = typeof e[t];
    r === "boolean" ? n = _c(n) : n == null && r === "string" ? (n = "", s = !0) : r === "number" && (n = 0, s = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  s && e.removeAttribute(l || t);
}
function _n(e, t, n, o) {
  e.addEventListener(t, n, o);
}
function mm(e, t, n, o) {
  e.removeEventListener(t, n, o);
}
const xu = Symbol("_vei");
function gm(e, t, n, o, l = null) {
  const i = e[xu] || (e[xu] = {}), s = i[t];
  if (o && s)
    s.value = o;
  else {
    const [r, a] = ym(t);
    if (o) {
      const c = i[t] = _m(
        o,
        l
      );
      _n(e, r, c, a);
    } else s && (mm(e, r, s, a), i[t] = void 0);
  }
}
const Eu = /(?:Once|Passive|Capture)$/;
function ym(e) {
  let t;
  if (Eu.test(e)) {
    t = {};
    let o;
    for (; o = e.match(Eu); )
      e = e.slice(0, e.length - o[0].length), t[o[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Dt(e.slice(2)), t];
}
let Ws = 0;
const bm = /* @__PURE__ */ Promise.resolve(), wm = () => Ws || (bm.then(() => Ws = 0), Ws = Date.now());
function _m(e, t) {
  const n = (o) => {
    if (!o._vts)
      o._vts = Date.now();
    else if (o._vts <= n.attached)
      return;
    Xt(
      Cm(o, n.value),
      t,
      5,
      [o]
    );
  };
  return n.value = e, n.attached = wm(), n;
}
function Cm(e, t) {
  if (be(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (o) => (l) => !l._stopped && o && o(l)
    );
  } else
    return t;
}
const Su = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, xm = (e, t, n, o, l, i) => {
  const s = l === "svg";
  t === "class" ? cm(e, o, s) : t === "style" ? vm(e, n, o) : Ul(t) ? Kr(t) || gm(e, t, n, o, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Em(e, t, o, s)) ? (Cu(e, t, o), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && _u(e, t, o, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !nt(o)) ? Cu(e, dt(t), o, i, t) : (t === "true-value" ? e._trueValue = o : t === "false-value" && (e._falseValue = o), _u(e, t, o, s));
};
function Em(e, t, n, o) {
  if (o)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Su(t) && Se(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const l = e.tagName;
    if (l === "IMG" || l === "VIDEO" || l === "CANVAS" || l === "SOURCE")
      return !1;
  }
  return Su(t) && nt(n) ? !1 : t in e;
}
const ku = {};
// @__NO_SIDE_EFFECTS__
function ef(e, t, n) {
  let o = /* @__PURE__ */ he(e, t);
  ss(o) && (o = Ye({}, o, t));
  class l extends Ss {
    constructor(s) {
      super(o, s, n);
    }
  }
  return l.def = o, l;
}
const Sm = (/* @__NO_SIDE_EFFECTS__ */ (e, t) => /* @__PURE__ */ ef(e, t, ff)), km = typeof HTMLElement < "u" ? HTMLElement : class {
};
class Ss extends km {
  constructor(t, n = {}, o = zi) {
    super(), this._def = t, this._props = n, this._createApp = o, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._ob = null, this.shadowRoot && o !== zi ? this._root = this.shadowRoot : t.shadowRoot !== !1 ? (this.attachShadow(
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
      if (t instanceof Ss) {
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
    this._connected = !1, We(() => {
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
      const { props: i, styles: s } = o;
      let r;
      if (i && !be(i))
        for (const a in i) {
          const c = i[a];
          (c === Number || c && c.type === Number) && (a in this._props && (this._props[a] = Pi(this._props[a])), (r || (r = /* @__PURE__ */ Object.create(null)))[dt(a)] = !0);
        }
      this._numberProps = r, this._resolveProps(o), this.shadowRoot && this._applyStyles(s), this._mount(o);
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
        je(this, o) || Object.defineProperty(this, o, {
          // unwrap ref to be consistent with public instance behavior
          get: () => m(n[o])
        });
  }
  _resolveProps(t) {
    const { props: n } = t, o = be(n) ? n : Object.keys(n || {});
    for (const l of Object.keys(this))
      l[0] !== "_" && o.includes(l) && this._setProp(l, this[l]);
    for (const l of o.map(dt))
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
    let o = n ? this.getAttribute(t) : ku;
    const l = dt(t);
    n && this._numberProps && this._numberProps[l] && (o = Pi(o)), this._setProp(l, o, !1, !0);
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
    if (n !== this._props[t] && (n === ku ? delete this._props[t] : (this._props[t] = n, t === "key" && this._app && (this._app._ceVNode.key = n)), l && this._instance && this._update(), o)) {
      const i = this._ob;
      i && (this._processMutations(i.takeRecords()), i.disconnect()), n === !0 ? this.setAttribute(Dt(t), "") : typeof n == "string" || typeof n == "number" ? this.setAttribute(Dt(t), n + "") : n || this.removeAttribute(Dt(t)), i && i.observe(this, { attributes: !0 });
    }
  }
  _update() {
    const t = this._createVNode();
    this._app && (t.appContext = this._app._context), df(t, this._root);
  }
  _createVNode() {
    const t = {};
    this.shadowRoot || (t.onVnodeMounted = t.onVnodeUpdated = this._renderSlots.bind(this));
    const n = j(this._def, Ye(t, this._props));
    return this._instance || (n.ce = (o) => {
      this._instance = o, o.ce = this, o.isCE = !0;
      const l = (i, s) => {
        this.dispatchEvent(
          new CustomEvent(
            i,
            ss(s[0]) ? Ye({ detail: s }, s[0]) : { detail: s }
          )
        );
      };
      o.emit = (i, ...s) => {
        l(i, s), Dt(i) !== i && l(Dt(i), s);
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
      const l = t[o], i = l.getAttribute("name") || "default", s = this._slots[i], r = l.parentNode;
      if (s)
        for (const a of s) {
          if (n && a.nodeType === 1) {
            const c = n + "-s", u = document.createTreeWalker(a, 1);
            a.setAttribute(c, "");
            let d;
            for (; d = u.nextNode(); )
              d.setAttribute(c, "");
          }
          r.insertBefore(a, l);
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
function tf(e) {
  const t = Xe(), n = t && t.ce;
  return n || null;
}
function Om() {
  const e = tf();
  return e && e.shadowRoot;
}
function Am(e = "$style") {
  {
    const t = Xe();
    if (!t)
      return De;
    const n = t.type.__cssModules;
    if (!n)
      return De;
    const o = n[e];
    return o || De;
  }
}
const nf = /* @__PURE__ */ new WeakMap(), of = /* @__PURE__ */ new WeakMap(), Wi = Symbol("_moveCb"), Ou = Symbol("_enterCb"), Tm = (e) => (delete e.props.mode, e), Pm = /* @__PURE__ */ Tm({
  name: "TransitionGroup",
  props: /* @__PURE__ */ Ye({}, Yd, {
    tag: String,
    moveClass: String
  }),
  setup(e, { slots: t }) {
    const n = Xe(), o = ia();
    let l, i;
    return fn(() => {
      if (!l.length)
        return;
      const s = e.moveClass || `${e.name || "v"}-move`;
      if (!Fm(
        l[0].el,
        n.vnode.el,
        s
      )) {
        l = [];
        return;
      }
      l.forEach(Rm), l.forEach(Im);
      const r = l.filter($m);
      Or(n.vnode.el), r.forEach((a) => {
        const c = a.el, u = c.style;
        rn(c, s), u.transform = u.webkitTransform = u.transitionDuration = "";
        const d = c[Wi] = (h) => {
          h && h.target !== c || (!h || h.propertyName.endsWith("transform")) && (c.removeEventListener("transitionend", d), c[Wi] = null, qn(c, s));
        };
        c.addEventListener("transitionend", d);
      }), l = [];
    }), () => {
      const s = Fe(e), r = Xd(s);
      let a = s.tag || fe;
      if (l = [], i)
        for (let c = 0; c < i.length; c++) {
          const u = i[c];
          u.el && u.el instanceof Element && (l.push(u), kn(
            u,
            zo(
              u,
              r,
              o,
              n
            )
          ), nf.set(
            u,
            u.el.getBoundingClientRect()
          ));
        }
      i = t.default ? gs(t.default()) : [];
      for (let c = 0; c < i.length; c++) {
        const u = i[c];
        u.key != null && kn(
          u,
          zo(u, r, o, n)
        );
      }
      return j(a, null, i);
    };
  }
}), lf = Pm;
function Rm(e) {
  const t = e.el;
  t[Wi] && t[Wi](), t[Ou] && t[Ou]();
}
function Im(e) {
  of.set(e, e.el.getBoundingClientRect());
}
function $m(e) {
  const t = nf.get(e), n = of.get(e), o = t.left - n.left, l = t.top - n.top;
  if (o || l) {
    const i = e.el.style;
    return i.transform = i.webkitTransform = `translate(${o}px,${l}px)`, i.transitionDuration = "0s", e;
  }
}
function Fm(e, t, n) {
  const o = e.cloneNode(), l = e[Yo];
  l && l.forEach((r) => {
    r.split(/\s+/).forEach((a) => a && o.classList.remove(a));
  }), n.split(/\s+/).forEach((r) => r && o.classList.add(r)), o.style.display = "none";
  const i = t.nodeType === 1 ? t : t.parentNode;
  i.appendChild(o);
  const { hasTransform: s } = Jd(o);
  return i.removeChild(o), s;
}
const Xn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return be(t) ? (n) => Bo(t, n) : t;
};
function Mm(e) {
  e.target.composing = !0;
}
function Au(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Gt = Symbol("_assign"), mo = {
  created(e, { modifiers: { lazy: t, trim: n, number: o } }, l) {
    e[Gt] = Xn(l);
    const i = o || l.props && l.props.type === "number";
    _n(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let r = e.value;
      n && (r = r.trim()), i && (r = Ti(r)), e[Gt](r);
    }), n && _n(e, "change", () => {
      e.value = e.value.trim();
    }), t || (_n(e, "compositionstart", Mm), _n(e, "compositionend", Au), _n(e, "change", Au));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: o, trim: l, number: i } }, s) {
    if (e[Gt] = Xn(s), e.composing) return;
    const r = (i || e.type === "number") && !/^0\d/.test(e.value) ? Ti(e.value) : e.value, a = t ?? "";
    r !== a && (document.activeElement === e && e.type !== "range" && (o && t === n || l && e.value.trim() === a) || (e.value = a));
  }
}, ya = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Gt] = Xn(n), _n(e, "change", () => {
      const o = e._modelValue, l = Xo(e), i = e.checked, s = e[Gt];
      if (be(o)) {
        const r = us(o, l), a = r !== -1;
        if (i && !a)
          s(o.concat(l));
        else if (!i && a) {
          const c = [...o];
          c.splice(r, 1), s(c);
        }
      } else if (_o(o)) {
        const r = new Set(o);
        i ? r.add(l) : r.delete(l), s(r);
      } else
        s(sf(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Tu,
  beforeUpdate(e, t, n) {
    e[Gt] = Xn(n), Tu(e, t, n);
  }
};
function Tu(e, { value: t, oldValue: n }, o) {
  e._modelValue = t;
  let l;
  if (be(t))
    l = us(t, o.props.value) > -1;
  else if (_o(t))
    l = t.has(o.props.value);
  else {
    if (t === n) return;
    l = Yn(t, sf(e, !0));
  }
  e.checked !== l && (e.checked = l);
}
const ba = {
  created(e, { value: t }, n) {
    e.checked = Yn(t, n.props.value), e[Gt] = Xn(n), _n(e, "change", () => {
      e[Gt](Xo(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, o) {
    e[Gt] = Xn(o), t !== n && (e.checked = Yn(t, o.props.value));
  }
}, Ko = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, o) {
    const l = _o(t);
    _n(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => n ? Ti(Xo(s)) : Xo(s)
      );
      e[Gt](
        e.multiple ? l ? new Set(i) : i : i[0]
      ), e._assigning = !0, We(() => {
        e._assigning = !1;
      });
    }), e[Gt] = Xn(o);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Pu(e, t);
  },
  beforeUpdate(e, t, n) {
    e[Gt] = Xn(n);
  },
  updated(e, { value: t }) {
    e._assigning || Pu(e, t);
  }
};
function Pu(e, t) {
  const n = e.multiple, o = be(t);
  if (!(n && !o && !_o(t))) {
    for (let l = 0, i = e.options.length; l < i; l++) {
      const s = e.options[l], r = Xo(s);
      if (n)
        if (o) {
          const a = typeof r;
          a === "string" || a === "number" ? s.selected = t.some((c) => String(c) === String(r)) : s.selected = us(t, r) > -1;
        } else
          s.selected = t.has(r);
      else if (Yn(Xo(s), t)) {
        e.selectedIndex !== l && (e.selectedIndex = l);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Xo(e) {
  return "_value" in e ? e._value : e.value;
}
function sf(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const wa = {
  created(e, t, n) {
    ri(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    ri(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, o) {
    ri(e, t, n, o, "beforeUpdate");
  },
  updated(e, t, n, o) {
    ri(e, t, n, o, "updated");
  }
};
function rf(e, t) {
  switch (e) {
    case "SELECT":
      return Ko;
    case "TEXTAREA":
      return mo;
    default:
      switch (t) {
        case "checkbox":
          return ya;
        case "radio":
          return ba;
        default:
          return mo;
      }
  }
}
function ri(e, t, n, o, l) {
  const s = rf(
    e.tagName,
    n.props && n.props.type
  )[l];
  s && s(e, t, n, o);
}
function Dm() {
  mo.getSSRProps = ({ value: e }) => ({ value: e }), ba.getSSRProps = ({ value: e }, t) => {
    if (t.props && Yn(t.props.value, e))
      return { checked: !0 };
  }, ya.getSSRProps = ({ value: e }, t) => {
    if (be(e)) {
      if (t.props && us(e, t.props.value) > -1)
        return { checked: !0 };
    } else if (_o(e)) {
      if (t.props && e.has(t.props.value))
        return { checked: !0 };
    } else if (e)
      return { checked: !0 };
  }, wa.getSSRProps = (e, t) => {
    if (typeof t.type != "string")
      return;
    const n = rf(
      // resolveDynamicModel expects an uppercase tag name, but vnode.type is lowercase
      t.type.toUpperCase(),
      t.props && t.props.type
    );
    if (n.getSSRProps)
      return n.getSSRProps(e, t);
  };
}
const Lm = ["ctrl", "shift", "alt", "meta"], qm = {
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
  exact: (e, t) => Lm.some((n) => e[`${n}Key`] && !t.includes(n))
}, tt = (e, t) => {
  const n = e._withMods || (e._withMods = {}), o = t.join(".");
  return n[o] || (n[o] = ((l, ...i) => {
    for (let s = 0; s < t.length; s++) {
      const r = qm[t[s]];
      if (r && r(l, t)) return;
    }
    return e(l, ...i);
  }));
}, Nm = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, pt = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), o = t.join(".");
  return n[o] || (n[o] = ((l) => {
    if (!("key" in l))
      return;
    const i = Dt(l.key);
    if (t.some(
      (s) => s === i || Nm[s] === i
    ))
      return e(l);
  }));
}, af = /* @__PURE__ */ Ye({ patchProp: xm }, im);
let Tl, Ru = !1;
function uf() {
  return Tl || (Tl = Ed(af));
}
function cf() {
  return Tl = Ru ? Tl : Sd(af), Ru = !0, Tl;
}
const df = ((...e) => {
  uf().render(...e);
}), Vm = ((...e) => {
  cf().hydrate(...e);
}), zi = ((...e) => {
  const t = uf().createApp(...e), { mount: n } = t;
  return t.mount = (o) => {
    const l = vf(o);
    if (!l) return;
    const i = t._component;
    !Se(i) && !i.render && !i.template && (i.template = l.innerHTML), l.nodeType === 1 && (l.textContent = "");
    const s = n(l, !1, pf(l));
    return l instanceof Element && (l.removeAttribute("v-cloak"), l.setAttribute("data-v-app", "")), s;
  }, t;
}), ff = ((...e) => {
  const t = cf().createApp(...e), { mount: n } = t;
  return t.mount = (o) => {
    const l = vf(o);
    if (l)
      return n(l, !0, pf(l));
  }, t;
});
function pf(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function vf(e) {
  return nt(e) ? document.querySelector(e) : e;
}
let Iu = !1;
const Bm = () => {
  Iu || (Iu = !0, Dm(), dm());
};
/**
* vue v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
const jm = () => {
}, Um = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  BaseTransition: ed,
  BaseTransitionPropsValidators: sa,
  Comment: lt,
  DeprecationTypes: nm,
  EffectScope: Yr,
  ErrorCodes: Sv,
  ErrorTypeStrings: Yh,
  Fragment: fe,
  KeepAlive: Gv,
  ReactiveEffect: Pl,
  Static: co,
  Suspense: Ih,
  Teleport: ms,
  Text: Hn,
  TrackOpTypes: yv,
  Transition: rm,
  TransitionGroup: lf,
  TriggerOpTypes: bv,
  VueElement: Ss,
  assertNumber: Ev,
  callWithAsyncErrorHandling: Xt,
  callWithErrorHandling: ol,
  camelize: dt,
  capitalize: Hl,
  cloneVNode: on,
  compatUtils: tm,
  compile: jm,
  computed: M,
  createApp: zi,
  createBlock: z,
  createCommentVNode: te,
  createElementBlock: D,
  createElementVNode: B,
  createHydrationRenderer: Sd,
  createPropsRestProxy: rh,
  createRenderer: Ed,
  createSSRApp: ff,
  createSlots: ud,
  createStaticVNode: Nd,
  createTextVNode: ge,
  createVNode: j,
  customRef: na,
  defineAsyncComponent: nd,
  defineComponent: he,
  defineCustomElement: ef,
  defineEmits: th,
  defineExpose: nh,
  defineModel: ih,
  defineOptions: oh,
  defineProps: eh,
  defineSSRCustomElement: Sm,
  defineSlots: lh,
  devtools: Xh,
  effect: Kp,
  effectScope: Xr,
  getCurrentInstance: Xe,
  getCurrentScope: Co,
  getCurrentWatcher: wv,
  getTransitionRawChildren: gs,
  guardReactiveProps: $n,
  h: ft,
  handleError: Eo,
  hasInjectionContext: mh,
  hydrate: Vm,
  hydrateOnIdle: Bv,
  hydrateOnInteraction: Kv,
  hydrateOnMediaQuery: Hv,
  hydrateOnVisible: Uv,
  initCustomFormatter: zh,
  initDirectivesForSSR: Bm,
  inject: dn,
  isMemoSame: Kd,
  isProxy: vs,
  isReactive: cn,
  isReadonly: Sn,
  isRef: it,
  isRuntimeOnly: Hh,
  isShallow: Nt,
  isVNode: On,
  markRaw: $i,
  mergeDefaults: pd,
  mergeModels: At,
  mergeProps: Ee,
  nextTick: We,
  normalizeClass: ot,
  normalizeProps: Pn,
  normalizeStyle: zt,
  onActivated: ys,
  onBeforeMount: aa,
  onBeforeUnmount: Ot,
  onBeforeUpdate: ll,
  onDeactivated: bs,
  onErrorCaptured: rd,
  onMounted: Ue,
  onRenderTracked: sd,
  onRenderTriggered: id,
  onScopeDispose: xo,
  onServerPrefetch: ld,
  onUnmounted: bt,
  onUpdated: fn,
  onWatcherCleanup: jc,
  openBlock: C,
  popScopeId: Pv,
  provide: il,
  proxyRefs: ta,
  pushScopeId: Tv,
  queuePostFlushCb: $l,
  reactive: Rn,
  readonly: Ii,
  ref: V,
  registerRuntimeCompiler: Uh,
  render: df,
  renderList: Ve,
  renderSlot: se,
  resolveComponent: Jv,
  resolveDirective: Zv,
  resolveDynamicComponent: zl,
  resolveFilter: em,
  resolveTransitionHooks: zo,
  setBlockTracking: ql,
  setDevtoolsHook: Jh,
  setTransitionHooks: kn,
  shallowReactive: ea,
  shallowReadonly: gn,
  shallowRef: rt,
  ssrContextKey: Td,
  ssrUtils: Qh,
  stop: Wp,
  toDisplayString: Y,
  toHandlerKey: Vo,
  toHandlers: cd,
  toRaw: Fe,
  toRef: oa,
  toRefs: sn,
  toValue: et,
  transformVNodeArgs: qh,
  triggerRef: Vc,
  unref: m,
  useAttrs: Gl,
  useCssModule: Am,
  useCssVars: fm,
  useHost: tf,
  useId: Kl,
  useModel: Bt,
  useSSRContext: Pd,
  useShadowRoot: Om,
  useSlots: dd,
  useTemplateRef: Fv,
  useTransitionState: ia,
  vModelCheckbox: ya,
  vModelDynamic: wa,
  vModelRadio: ba,
  vModelSelect: Ko,
  vModelText: mo,
  vShow: Mt,
  version: Wd,
  warn: Gh,
  watch: de,
  watchEffect: Vt,
  watchPostEffect: _s,
  watchSyncEffect: ma,
  withAsyncContext: ah,
  withCtx: $,
  withDefaults: sh,
  withDirectives: St,
  withKeys: pt,
  withMemo: Es,
  withModifiers: tt,
  withScopeId: Rv
}, Symbol.toStringTag, { value: "Module" }));
function Tr(e) {
  return typeof e == "string" ? `'${e}'` : new Km().serialize(e);
}
const Hm = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", ai = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[Hm.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function zs(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let o = 0;
  for (let l = 0; l < n; l++) {
    const i = e.charCodeAt(l), s = t.charCodeAt(l);
    if (i === s) continue;
    const r = i < 128 && ai[i] ? ai[i] : i + 128, a = s < 128 && ai[s] ? ai[s] : s + 128;
    if (r !== a) return r < a ? -1 : 1;
    o === 0 && (o = i > s ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : o;
}
const Km = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      Ka(this, t, /* @__PURE__ */ new Map());
    }
    compare(o, l) {
      const i = typeof o, s = typeof l;
      return i === "string" && s === "string" ? zs(o, l) : i === "number" && s === "number" ? o - l : zs(this.serialize(o, !0), this.serialize(l, !0));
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
      const i = o.constructor, s = i === Object || i === void 0 ? "" : i.name;
      if (s !== "" && globalThis[s] === i) return this.serializeBuiltInType(s, o);
      if ("toJSON" in o && typeof o.toJSON == "function") {
        const c = o.toJSON();
        return s + (c !== null && typeof c == "object" ? this.$object(c) : `(${this.serialize(c)})`);
      }
      const r = Object.keys(o).sort(zs);
      let a = `${s}{`;
      for (let c = 0; c < r.length; c++) {
        const u = r[c];
        a += `${u}:${this.serialize(o[u])}`, c < r.length - 1 && (a += ",");
      }
      return a + "}";
    }
    serializeBuiltInType(o, l) {
      const i = this["$" + o];
      if (i) return i.call(this, l);
      if (typeof l.entries == "function") return this.serializeObjectEntries(o, l.entries());
      throw new Error(`Cannot serialize ${o}`);
    }
    serializeObjectEntries(o, l) {
      const i = Array.from(l).sort((r, a) => this.compare(r[0], a[0]));
      let s = `${o}{`;
      for (let r = 0; r < i.length; r++) {
        const [a, c] = i[r];
        s += `${this.serialize(a, !0)}:${this.serialize(c)}`, r < i.length - 1 && (s += ",");
      }
      return s + "}";
    }
    $object(o) {
      let l = hl(this, t).get(o);
      return l === void 0 && (hl(this, t).set(o, `#${hl(this, t).size}`), l = this.serializeObject(o), hl(this, t).set(o, l)), l;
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
function Kn(e, t) {
  return e === t || Tr(e) === Tr(t);
}
function Wm(e, t, n) {
  const o = e.findIndex((r) => Kn(r, t)), l = e.findIndex((r) => Kn(r, n));
  if (o === -1 || l === -1) return [];
  const [i, s] = [o, l].sort((r, a) => r - a);
  return e.slice(i, s + 1);
}
function Gs(e, t = Number.NEGATIVE_INFINITY, n = Number.POSITIVE_INFINITY) {
  return Math.min(n, Math.max(t, e));
}
const zm = "2.13.1";
function Gm(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function Ym(e, t) {
  return [(l) => {
    const i = dn(t, l);
    if (i || i === null) return i;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (l) => (il(t, l), l)];
}
function Xm(e, t, n) {
  const o = Symbol.for(`reka-ui@${e}:${Gm(t, n)}`);
  return Ym(t, o);
}
function st(e, t) {
  return Xm(zm, e, t);
}
function _a(e) {
  return typeof e == "string" && !e.includes("-");
}
function Zn(e, t, n) {
  return !n && t !== "template" && _a(t) ? e || void 0 : e;
}
const Jm = [
  "button",
  "input",
  "select",
  "textarea",
  "fieldset",
  "option",
  "optgroup"
];
function hf(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && _a(e) && e !== "template" && !Jm.includes(e) ? "true" : void 0;
}
function Qe() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function Ca(e, t, n) {
  const o = n.originalEvent.target, l = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && o.addEventListener(e, t, { once: !0 }), o.dispatchEvent(l);
}
function Zm(e) {
  var n;
  if (typeof window > "u" || typeof e != "object" || e === null) return !1;
  const t = ((n = e.ownerDocument) == null ? void 0 : n.defaultView) ?? window;
  return e instanceof HTMLElement || e instanceof t.HTMLElement;
}
function fo(e) {
  return e == null;
}
function jn(e, t) {
  return fo(e) ? !1 : Array.isArray(e) ? e.some((n) => Kn(n, t)) : Kn(e, t);
}
function So(e, t) {
  return Co() ? (xo(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function xi() {
  const e = /* @__PURE__ */ new Set(), t = (i) => {
    e.delete(i);
  };
  return {
    on: (i) => {
      e.add(i);
      const s = () => t(i);
      return So(s), { off: s };
    },
    off: t,
    trigger: (...i) => Promise.all(Array.from(e).map((s) => s(...i))),
    clear: () => {
      e.clear();
    }
  };
}
// @__NO_SIDE_EFFECTS__
function Qm(e) {
  let t = !1, n;
  const o = Xr(!0);
  return ((...l) => (t || (n = o.run(() => e(...l)), t = !0), n));
}
const vt = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const eg = (e) => typeof e < "u", tg = (e) => e != null, ng = Object.prototype.toString, og = (e) => ng.call(e) === "[object Object]", lg = () => {
}, $u = /* @__PURE__ */ ig();
function ig() {
  var e, t, n;
  return vt && !!(!((e = window) === null || e === void 0 || (e = e.navigator) === null || e === void 0) && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) === null || t === void 0 || (t = t.navigator) === null || t === void 0 ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test((n = window) === null || n === void 0 ? void 0 : n.navigator.userAgent));
}
function Ei(e) {
  return Array.isArray(e) ? e : [e];
}
function sg(e) {
  return Xe();
}
// @__NO_SIDE_EFFECTS__
function rg(e) {
  if (!vt) return e;
  let t = 0, n, o;
  const l = () => {
    t -= 1, o && t <= 0 && (o.stop(), n = void 0, o = void 0);
  };
  return ((...i) => (t += 1, o || (o = Xr(!0), n = o.run(() => e(...i))), So(l), n));
}
function mf(e, t = 1e4) {
  return na((n, o) => {
    let l = et(e), i;
    const s = () => setTimeout(() => {
      l = et(e), o();
    }, et(t));
    return So(() => {
      clearTimeout(i);
    }), {
      get() {
        return n(), l;
      },
      set(r) {
        l = r, o(), clearTimeout(i), i = s();
      }
    };
  });
}
function ag(e, t) {
  sg() && Ot(e, t);
}
function ug(e, t, n = {}) {
  const { immediate: o = !0, immediateCallback: l = !1 } = n, i = rt(!1);
  let s;
  function r() {
    s && (clearTimeout(s), s = void 0);
  }
  function a() {
    i.value = !1, r();
  }
  function c(...u) {
    l && e(), r(), i.value = !0, s = setTimeout(() => {
      i.value = !1, s = void 0, e(...u);
    }, et(t));
  }
  return o && (i.value = !0, vt && c()), So(a), {
    isPending: gn(i),
    start: c,
    stop: a
  };
}
function cg(e = 1e3, t = {}) {
  const { controls: n = !1, callback: o } = t, l = ug(o ?? lg, e, t), i = M(() => !l.isPending.value);
  return n ? {
    ready: i,
    ...l
  } : i;
}
function dg(e, t, n) {
  return de(e, t, {
    ...n,
    immediate: !0
  });
}
const sl = vt ? window : void 0;
function Yt(e) {
  var t;
  const n = et(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function go(...e) {
  const t = (o, l, i, s) => (o.addEventListener(l, i, s), () => o.removeEventListener(l, i, s)), n = M(() => {
    const o = Ei(et(e[0])).filter((l) => l != null);
    return o.every((l) => typeof l != "string") ? o : void 0;
  });
  return dg(() => {
    var o, l;
    return [
      (o = (l = n.value) === null || l === void 0 ? void 0 : l.map((i) => Yt(i))) !== null && o !== void 0 ? o : [sl].filter((i) => i != null),
      Ei(et(n.value ? e[1] : e[0])),
      Ei(m(n.value ? e[2] : e[1])),
      et(n.value ? e[3] : e[2])
    ];
  }, ([o, l, i, s], r, a) => {
    if (!(o != null && o.length) || !(l != null && l.length) || !(i != null && i.length)) return;
    const c = og(s) ? { ...s } : s, u = o.flatMap((d) => l.flatMap((h) => i.map((f) => t(d, h, f, c))));
    a(() => {
      u.forEach((d) => d());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function gf() {
  const e = rt(!1), t = Xe();
  return t && Ue(() => {
    e.value = !0;
  }, t), e;
}
// @__NO_SIDE_EFFECTS__
function yf(e) {
  const t = /* @__PURE__ */ gf();
  return M(() => (t.value, !!e()));
}
function fg(e, t, n = {}) {
  const { window: o = sl, ...l } = n;
  let i;
  const s = /* @__PURE__ */ yf(() => o && "MutationObserver" in o), r = () => {
    i && (i.disconnect(), i = void 0);
  }, a = de(M(() => {
    const d = Ei(et(e)).map(Yt).filter(tg);
    return new Set(d);
  }), (d) => {
    r(), s.value && d.size && (i = new MutationObserver(t), d.forEach((h) => i.observe(h, l)));
  }, {
    immediate: !0,
    flush: "post"
  }), c = () => i == null ? void 0 : i.takeRecords(), u = () => {
    a(), r();
  };
  return So(u), {
    isSupported: s,
    stop: u,
    takeRecords: c
  };
}
function pg(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function bf(...e) {
  let t, n, o = {};
  e.length === 3 ? (t = e[0], n = e[1], o = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], o = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const { target: l = sl, eventName: i = "keydown", passive: s = !1, dedupe: r = !1 } = o, a = pg(t);
  return go(l, i, (u) => {
    u.repeat && et(r) || a(u) && n(u);
  }, s);
}
function vg(e, t = {}) {
  const { immediate: n = !0, fpsLimit: o = null, window: l = sl, once: i = !1 } = t, s = rt(!1), r = M(() => {
    const f = et(o);
    return f ? 1e3 / f : null;
  });
  let a = 0, c = null;
  function u(f) {
    if (!s.value || !l) return;
    a || (a = f);
    const p = f - a;
    if (r.value && p < r.value) {
      c = l.requestAnimationFrame(u);
      return;
    }
    if (a = f, e({
      delta: p,
      timestamp: f
    }), i) {
      s.value = !1, c = null;
      return;
    }
    c = l.requestAnimationFrame(u);
  }
  function d() {
    !s.value && l && (s.value = !0, a = 0, c = l.requestAnimationFrame(u));
  }
  function h() {
    s.value = !1, c != null && l && (l.cancelAnimationFrame(c), c = null);
  }
  return n && d(), So(h), {
    isActive: gn(s),
    pause: h,
    resume: d
  };
}
function hg(e) {
  return JSON.parse(JSON.stringify(e));
}
function mg(e, t, n = {}) {
  const { window: o = sl, ...l } = n;
  let i;
  const s = /* @__PURE__ */ yf(() => o && "ResizeObserver" in o), r = () => {
    i && (i.disconnect(), i = void 0);
  }, a = de(M(() => {
    const u = et(e);
    return Array.isArray(u) ? u.map((d) => Yt(d)) : [Yt(u)];
  }), (u) => {
    if (r(), s.value && o) {
      i = new ResizeObserver(t);
      for (const d of u) d && i.observe(d, l);
    }
  }, {
    immediate: !0,
    flush: "post"
  }), c = () => {
    r(), a();
  };
  return So(c), {
    isSupported: s,
    stop: c
  };
}
// @__NO_SIDE_EFFECTS__
function pn(e, t, n, o = {}) {
  var l, i;
  const { clone: s = !1, passive: r = !1, eventName: a, deep: c = !1, defaultValue: u, shouldEmit: d } = o, h = Xe(), f = n || (h == null ? void 0 : h.emit) || (h == null || (l = h.$emit) === null || l === void 0 ? void 0 : l.bind(h)) || (h == null || (i = h.proxy) === null || i === void 0 || (i = i.$emit) === null || i === void 0 ? void 0 : i.bind(h == null ? void 0 : h.proxy));
  let p = a;
  t || (t = "modelValue"), p = p || `update:${t.toString()}`;
  const y = (b) => s ? typeof s == "function" ? s(b) : hg(b) : b, w = () => eg(e[t]) ? y(e[t]) : u, _ = (b) => {
    d ? d(b) && f(p, b) : f(p, b);
  };
  if (r) {
    const b = V(w());
    let v = !1;
    return de(() => e[t], (g) => {
      v || (v = !0, b.value = y(g), We(() => v = !1));
    }), de(b, (g) => {
      !v && (g !== e[t] || c) && _(g);
    }, { deep: c }), b;
  } else return M({
    get() {
      return w();
    },
    set(b) {
      _(b);
    }
  });
}
function xa(e) {
  return e ? e.flatMap((t) => t.type === fe ? xa(t.children) : [t]) : [];
}
const gg = /* @__PURE__ */ Object.freeze({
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
}), yg = /\{(\w+)\}/g;
function bg(e, t, n = {}) {
  return typeof t == "function" ? t(n) : t.replace(yg, (o, l) => l in n ? String(n[l]) : o);
}
const wg = (e, ...t) => bg(e, gg[e], t[0]), [rl, aE] = /* @__PURE__ */ st("ConfigProvider"), Gi = /* @__PURE__ */ new WeakMap();
function wf(e, t) {
  let n = Gi.get(e);
  n || (n = {
    owners: /* @__PURE__ */ new Set(),
    original: e.body.style.pointerEvents
  }, Gi.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function _f(e, t) {
  const n = Gi.get(e);
  n != null && n.owners.delete(t) && n.owners.size === 0 && (Gi.delete(e), e.body.style.pointerEvents = n.original);
}
const Fu = Symbol("useBodyScrollLock"), _g = /* @__PURE__ */ rg(() => {
  const e = V(/* @__PURE__ */ new Map()), t = V();
  let n, o, l = 0;
  const i = M(() => {
    for (const u of e.value.values()) if (u) return !0;
    return !1;
  }), s = rl({ scrollBody: V(!0) });
  let r = null;
  const a = () => {
    if (n && (document.body.style.paddingRight = n.paddingRight, document.body.style.marginRight = n.marginRight, n = void 0), _f(document, Fu), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", o !== void 0) {
      const { style: u } = document.documentElement;
      u.removeProperty("overflow");
      for (const { property: d, value: h, priority: f } of o) u.setProperty(d, h, f);
      o = void 0;
    }
    $u && (r == null || r()), t.value = void 0;
  }, c = (u) => {
    if (document.body.style.overflow = "hidden", u && o === void 0) {
      const { style: d } = document.documentElement;
      o = Cg(d), d.overflow = "hidden";
    }
  };
  return de(i, (u, d) => {
    var y;
    if (!vt) return;
    if (l++, !u) {
      d && a();
      return;
    }
    const h = l;
    t.value === void 0 && (t.value = document.body.style.overflow);
    const f = window.innerWidth - document.documentElement.clientWidth, p = Mu(document.documentElement) || Mu(document.body);
    if (f > 0) {
      const { style: w } = document.body;
      n ?? (n = {
        paddingRight: w.paddingRight,
        marginRight: w.marginRight
      });
      const _ = (y = s.scrollBody) == null ? void 0 : y.value;
      if (_) {
        const b = typeof _ == "object" ? _ : {}, { padding: v = b.margin !== !0, margin: g = !1 } = b, S = getComputedStyle(document.body), T = (x, O) => x === !0 ? `${(Number.parseFloat(O) || 0) + f}px` : typeof x == "number" ? `${x}px` : String(x), I = v === !1 ? void 0 : T(v, S.paddingRight), L = g === !1 ? void 0 : T(g, S.marginRight);
        I !== void 0 && (w.paddingRight = I), L !== void 0 && (w.marginRight = L);
      }
      document.documentElement.style.setProperty("--scrollbar-width", `${f}px`), c(p);
    }
    if ($u) {
      let w;
      const _ = go(document, [
        "touchstart",
        "touchend",
        "touchcancel"
      ], (v) => {
        const g = v.touches[0];
        w = v.type === "touchstart" && v.touches.length === 1 ? {
          identifier: g.identifier,
          x: g.clientX,
          y: g.clientY
        } : void 0;
      }, { passive: !0 }), b = go(document, "touchmove", (v) => {
        const g = v.touches[0];
        w && v.touches.length === 1 && g.identifier === w.identifier && Math.hypot(g.clientX - w.x, g.clientY - w.y) <= 0.01 || (w = void 0, Eg(v));
      }, { passive: !1 });
      r = () => {
        _(), b();
      };
    }
    We(() => {
      !i.value || h !== l || (wf(document, Fu), c(p));
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function Ea(e) {
  const t = Math.random().toString(36).substring(2, 7), n = _g();
  n.value.set(t, e ?? !1);
  const o = M({
    get: () => n.value.get(t) ?? !1,
    set: (l) => n.value.set(t, l)
  });
  return ag(() => {
    n.value.delete(t);
  }), o;
}
function Cg(e) {
  const t = (o) => ({
    property: o,
    value: e.getPropertyValue(o),
    priority: e.getPropertyPriority(o)
  }), n = [t("overflow-x"), t("overflow-y")].filter(({ value: o }) => o);
  return n.length ? n : [t("overflow")].filter(({ value: o }) => o);
}
const xg = /\bsize\b/;
function Mu(e) {
  const { contain: t, containerType: n, contentVisibility: o } = getComputedStyle(e);
  return !!t && t !== "none" || xg.test(n ?? "") || !!o && o !== "visible";
}
function Cf(e) {
  const t = window.getComputedStyle(e);
  if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
  {
    const n = e.parentNode;
    return !(n instanceof Element) || n.tagName === "BODY" ? !1 : Cf(n);
  }
}
function Eg(e) {
  const t = e || window.event, n = t.target;
  return n instanceof Element && Cf(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
const Sg = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, kg = /android/i;
function Og() {
  return typeof navigator < "u" && kg.test(navigator.userAgent);
}
function xf(e) {
  const t = V(!1), n = V(!0), o = V(!1), l = M(() => t.value && n.value);
  function i() {
    t.value = !0, n.value = !0, o.value = !1;
  }
  function s(a) {
    a.data && (Sg.test(a.data) ? (n.value = !0, o.value = !0) : Og() && !o.value && (n.value = !1));
  }
  function r(a) {
    We(() => {
      t.value = !1, e == null || e(a);
    });
  }
  return {
    isComposing: t,
    shouldDeferInput: l,
    handleCompositionStart: i,
    handleCompositionUpdate: s,
    handleCompositionEnd: r
  };
}
function Sa(e) {
  const t = rl({ dir: V("ltr") });
  return M(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function ks(e) {
  const t = Xe(), n = t == null ? void 0 : t.type.emits, o = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((l) => {
    o[Vo(dt(l))] = (...i) => e(l, ...i);
  }), o;
}
const Du = /^[\x20-\x7E]*$/, Pr = new RegExp("\\p{M}", "gu"), Ag = /[\p{P}\s]/u, Tg = new RegExp("\\p{Decimal_Number}{2}", "u");
function Lu(e, t) {
  if (t != null && t.ignorePunctuation && Ag.test(e) || t != null && t.numeric && Tg.test(e)) return !0;
  if (Du.test(e)) return !1;
  const n = e.normalize("NFD").replace(Pr, "");
  return n.length !== e.length || !Du.test(n);
}
function Pg(e) {
  const t = M(() => m(e)), n = M(() => new Intl.Collator("en", {
    usage: "search",
    ...t.value
  })), o = M(() => {
    var r;
    const i = n.value.compare;
    if (((r = t.value) == null ? void 0 : r.usage) !== "sort") return i;
    const s = new Intl.Collator("en", {
      ...t.value,
      usage: "search"
    }).compare;
    return (a, c) => {
      const u = i(a, c);
      return u === 0 ? 0 : s(a, c) || u;
    };
  });
  function l(i, s, r) {
    if (s.length === 0) return !0;
    i = i.normalize("NFC"), s = s.normalize("NFC");
    const a = n.value.compare;
    if (i[r](s)) return !0;
    if (!i.length) return !1;
    const c = Math.min(i.length, s.length), u = i.length - c, d = r === "endsWith" ? u : 0, h = r === "startsWith" ? 0 : u;
    for (let b = d; b <= h; b++) if (a(i.slice(b, b + c), s) === 0) return !0;
    const f = t.value;
    if (!Lu(i, f) && !Lu(s, f)) return !1;
    const p = [0];
    for (const b of i) p.push(p.at(-1) + b.length);
    const y = o.value, w = r === "startsWith" ? 1 : p.length - 1, _ = r !== "startsWith" && i.search(Pr) < 0 && s.search(Pr) < 0;
    for (let b = 0; b < w; b++) {
      const v = p[b], g = i.slice(v, p[b + 1]);
      if (_ && b + 1 < w && a(g, "") === 0) {
        if (r === "includes" && a(g, s) === 0) return !0;
        continue;
      }
      const S = y(i.slice(v), s);
      if (S === 0) return !0;
      if (r === "endsWith" || b + 2 === p.length) continue;
      const T = y(g, s);
      if (T === 0) return !0;
      if (T > 0 || S < 0) continue;
      let I = b + 2, L = p.length - 2;
      for (; I <= L; ) {
        const x = Math.floor((I + L) / 2), O = y(i.slice(v, p[x]), s);
        if (O === 0) return !0;
        O < 0 ? I = x + 1 : L = x - 1;
      }
    }
    return !1;
  }
  return {
    startsWith: (i, s) => l(i, s, "startsWith"),
    endsWith: (i, s) => l(i, s, "endsWith"),
    contains: (i, s) => l(i, s, "includes")
  };
}
let Ys = 0;
function Rg(e = !0) {
  Vt((t) => {
    if (!vt || !et(e)) return;
    const n = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", n[0] ?? Yi()), document.body.insertAdjacentElement("beforeend", n[1] ?? Yi()), Ys++, t(() => {
      Ys === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((o) => o.remove()), Ys--;
    });
  });
}
function Yi(e = "data-reka-focus-guard") {
  const t = document.createElement("span");
  return t.setAttribute(e, ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
function ka(e) {
  return M(() => {
    var t;
    return et(e) ? !!((t = Yt(e)) != null && t.closest("form")) : !0;
  });
}
function Ef(e, t) {
  if (!t.default) return null;
  const n = xa(t.default()), o = n.findIndex((a) => a.type !== lt);
  if (o === -1) return n;
  const l = n[o], i = l.props ? Ee(e, l.props) : e;
  i !== e && delete i.ref;
  const s = on({
    ...l,
    props: {}
  }, i);
  s.props.disabled === !1 && _a(s.type) && (s.props.disabled = void 0);
  const r = hf(s.type, s.props);
  return r && (s.props["aria-disabled"] = r), n.length === 1 ? s : (n[o] = s, n);
}
const qu = /* @__PURE__ */ he({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup() {
    const { attrs: e, slots: t } = Xe();
    return () => Ef(e, t);
  }
}), Ig = [
  "area",
  "img",
  "input"
];
function Rr(e) {
  return !!e && typeof e == "object" && (!!e.template || Rr(e.extends) || Array.isArray(e.mixins) && e.mixins.some(Rr));
}
function $g(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : Rr(t);
}
const Fg = /^[a-z][\w.-]*$/i, Mg = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, Dg = /[_.]/;
function Lg(e) {
  return !Fg.test(e) || Mg.test(e) ? !1 : e.includes("-") || !Dg.test(e);
}
function qg(e) {
  return typeof e == "string" ? !Lg(e) : $g(e);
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
      if (o.asChild || l === "template") return Ef(t, n);
      if (typeof l == "string" && Ig.includes(l)) return ft(l, t);
      const s = qg(l) ? "div" : l, r = hf(s, t);
      return ft(s, r ? {
        ...t,
        "aria-disabled": r
      } : t, { default: n.default });
    };
  }
});
function Oa(e) {
  var t;
  if (e && "$el" in e && ["#text", "#comment"].includes((t = e.$el) == null ? void 0 : t.nodeName)) {
    let n = e.$.subTree;
    for (; n.component; ) n = n.component.subTree;
    const o = e.$el.nextElementSibling;
    return n.anchor && o && o.compareDocumentPosition(n.anchor) & 4 ? o : void 0;
  }
  return Yt(e);
}
function Jn() {
  const e = V(), t = M(() => Oa(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function Re() {
  const e = Xe(), t = V(), n = M(() => s());
  function o() {
    var p;
    i((p = t.value) == null ? void 0 : p.$), n.value !== s() && Vc(t);
  }
  fn(o);
  let l;
  function i(p) {
    var y;
    for (; p; p = (y = p.subTree) == null ? void 0 : y.component)
      p.type === Te && !p.props.asChild && p.props.as !== "template" || (l ?? (l = /* @__PURE__ */ new WeakSet()), l.has(p) || (l.add(p), fn(o, p)));
  }
  function s() {
    return Oa(t.value);
  }
  if (!vt) return {
    forwardRef: (p) => {
      t.value = p;
    },
    currentRef: t,
    currentElement: n
  };
  const r = Object.assign({}, e.exposed), a = {};
  for (const p in e.props) Object.defineProperty(a, p, {
    enumerable: !0,
    configurable: !0,
    get: () => e.props[p]
  });
  if (Object.keys(r).length > 0) for (const p in r) Object.defineProperty(a, p, {
    enumerable: !0,
    configurable: !0,
    get: () => r[p]
  });
  Object.defineProperty(a, "$el", {
    enumerable: !0,
    configurable: !0,
    get: () => {
      const p = t.value;
      return p ? p instanceof Element ? p : p.$el : e.vnode.el;
    }
  }), e.exposed = a;
  let c, u, d = [];
  function h(p) {
    let y = 0;
    for (const w in p) if (d[y++] !== w) return !1;
    return y === d.length;
  }
  function f(p) {
    if (p && p === c && p.$.exposed === u && p.$.vnode.el && h(u)) {
      t.value = p;
      return;
    }
    const y = !p || "$el" in p && !(p.$ ? p.$.vnode.el : p.$el);
    if (t.value = y ? null : p, c = void 0, u = void 0, d = [], y) {
      e.exposed = a, n.value;
      return;
    }
    if (i(p.$), !(p instanceof Element) && !Object.hasOwn(p, "$el")) {
      const w = p.$.exposed;
      let _ = a;
      for (const b in w) {
        d.push(b), _ === a && (_ = Object.defineProperties({}, Object.getOwnPropertyDescriptors(a)));
        const v = Object.getOwnPropertyDescriptor(a, b);
        Object.defineProperty(_, b, {
          enumerable: !0,
          configurable: !0,
          get: () => {
            var T, I;
            const g = t.value, S = g instanceof Element || (T = g == null ? void 0 : g.$) == null ? void 0 : T.exposed;
            return S && b in S ? S[b] : (I = v == null ? void 0 : v.get) == null ? void 0 : I.call(v);
          }
        });
      }
      e.exposed = _, c = p, u = w;
    }
  }
  return {
    forwardRef: f,
    currentRef: t,
    currentElement: n
  };
}
function Sf(e) {
  const t = Xe(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((s, r) => {
    const a = (t == null ? void 0 : t.type.props[r]).default;
    return a !== void 0 && (s[r] = a), s;
  }, {}), o = [];
  let l;
  if (t) {
    const s = l = rt(0);
    ll(() => {
      let r = 0;
      for (const a in t.vnode.props) if (o[r++] !== a) {
        s.value++;
        return;
      }
      r !== o.length && s.value++;
    });
  }
  const i = oa(e);
  return M(() => {
    l == null || l.value;
    const s = {}, r = (t == null ? void 0 : t.vnode.props) ?? {};
    return o.length = 0, Object.keys(r).forEach((a) => {
      o.push(a), s[dt(a)] = r[a];
    }), Object.keys({
      ...n,
      ...s
    }).reduce((a, c) => (i.value[c] !== void 0 && (a[c] = i.value[c]), a), {});
  });
}
function Ng(e, t) {
  const n = Sf(e), o = t ? ks(t) : {};
  return M(() => ({
    ...n.value,
    ...o
  }));
}
function kf() {
  var t, n;
  const e = (n = (t = Xe()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const Xs = Symbol.for("reka-ui:agent"), Cn = globalThis[Xs] || (globalThis[Xs] = {});
function al(e, t, n, o, l) {
  var i;
  (i = Cn.root) == null || i.call(Cn, e, t, n, o, l);
}
function Of(e, t, n, o) {
  var l;
  (l = Cn.item) == null || l.call(Cn, e, t, n, o);
}
var Vg = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, To = /* @__PURE__ */ new WeakMap(), ui = /* @__PURE__ */ new WeakMap(), ci = {}, Js = 0, Af = function(e) {
  return e && (e.host || Af(e.parentNode));
}, Bg = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var o = Af(n);
    return o && e.contains(o) ? o : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, jg = function(e, t, n, o) {
  var l = Bg(t, Array.isArray(e) ? e : [e]);
  ci[n] || (ci[n] = /* @__PURE__ */ new WeakMap());
  var i = ci[n], s = [], r = /* @__PURE__ */ new Set(), a = new Set(l), c = function(d) {
    !d || r.has(d) || (r.add(d), c(d.parentNode));
  };
  l.forEach(c);
  var u = function(d) {
    !d || a.has(d) || Array.prototype.forEach.call(d.children, function(h) {
      if (r.has(h))
        u(h);
      else
        try {
          var f = h.getAttribute(o), p = f !== null && f !== "false", y = (To.get(h) || 0) + 1, w = (i.get(h) || 0) + 1;
          To.set(h, y), i.set(h, w), s.push(h), y === 1 && p && ui.set(h, !0), w === 1 && h.setAttribute(n, "true"), p || h.setAttribute(o, "true");
        } catch (_) {
          console.error("aria-hidden: cannot operate on ", h, _);
        }
    });
  };
  return u(t), r.clear(), Js++, function() {
    s.forEach(function(d) {
      var h = To.get(d) - 1, f = i.get(d) - 1;
      To.set(d, h), i.set(d, f), h || (ui.has(d) || d.removeAttribute(o), ui.delete(d)), f || d.removeAttribute(n);
    }), Js--, Js || (To = /* @__PURE__ */ new WeakMap(), To = /* @__PURE__ */ new WeakMap(), ui = /* @__PURE__ */ new WeakMap(), ci = {});
  };
}, Ug = function(e, t, n) {
  n === void 0 && (n = "data-aria-hidden");
  var o = Array.from(Array.isArray(e) ? e : [e]), l = Vg(e);
  return l ? (o.push.apply(o, Array.from(l.querySelectorAll("[aria-live], script"))), jg(o, l, n, "aria-hidden")) : function() {
    return null;
  };
};
function Hg(e) {
  let t;
  function n() {
    t == null || t(), t = void 0;
  }
  de(() => Yt(e), async (o, l, i) => {
    var a;
    if (n(), !o) return;
    let s = !1;
    if (i(() => {
      s = !0;
    }), await We(), await We(), s) return;
    let r = !1;
    try {
      r = !!(o != null && o.closest("[popover]:not(:popover-open)"));
    } catch {
    }
    r || ((a = Cn.hiding) == null || a.call(Cn), t = Ug(o));
  }, { flush: "sync" }), Ot(n);
}
function An(e, t = "reka") {
  const n = rl({ useId: void 0 }), o = n.useId ? n.useId() : Kl();
  return t ? `${t}-${o}` : o;
}
function Kg() {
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
const Ir = /* @__PURE__ */ new WeakMap();
function Wg(e, t, n) {
  let o = Ir.get(e);
  o || Ir.set(e, o = {});
  let l = o[t];
  if (l) return l;
  if (l = o[t] = {
    claims: /* @__PURE__ */ new Map(),
    types: /* @__PURE__ */ new Set(),
    id: rt()
  }, n) {
    const i = Object.getOwnPropertyDescriptor(e, t);
    let s = i == null ? void 0 : i.value;
    const r = i != null && i.get ? () => i.get.call(e) : () => s, { types: a, id: c } = l;
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !0,
      get() {
        const u = Xe(), d = r();
        return u && a.has(u.type) ? d : c.value || d;
      },
      set: i != null && i.set ? (u) => {
        i.set.call(e, u);
      } : (u) => {
        s = u;
      }
    });
  }
  return l;
}
function Nu(e) {
  const t = e.claims.values().next().value;
  e.id.value !== t && (e.id.value = t);
}
function Tf(e) {
  const t = e.attrs.id;
  return typeof t == "string" && t ? t : void 0;
}
function Vu(e) {
  return e.provides;
}
function zg(e, t) {
  for (let n = e.parent; n; n = n.parent) {
    const o = Vu(n);
    if (!(n.parent && o === Vu(n.parent)) && Object.getOwnPropertySymbols(o).some((l) => o[l] === t))
      return n;
  }
}
function xl(e, t) {
  if (e) {
    if (e.component)
      t(e.component), xl(e.component.subTree, t);
    else if (e.suspense)
      xl(e.suspense.activeBranch, t), xl(e.suspense.pendingBranch, t);
    else if (Array.isArray(e.children)) for (const n of e.children) xl(n, t);
  }
}
function Gg(e, t) {
  var o;
  const n = zg(e, t);
  !n || !n.update || ((o = n.proxy) == null || o.$forceUpdate(), xl(n.subTree, (l) => {
    var i;
    l !== e && !l.isUnmounted && l.update && ((i = l.proxy) == null || i.$forceUpdate());
  }));
}
function Pf(e) {
  var o, l;
  const t = (o = e.subTree) == null ? void 0 : o.el, n = t == null ? void 0 : t.id;
  return n && n !== ((l = e.subTree.props) == null ? void 0 : l.id) ? n : void 0;
}
function Bu(e, t, n, o, l, i) {
  var d;
  const s = !((d = Ir.get(t)) != null && d[n]), r = Wg(t, n, o);
  r.types.add(e.type);
  const a = () => {
    const h = l && Pf(e) || Tf(e);
    h ? r.claims.set(e, h) : r.claims.delete(e), Nu(r);
  };
  a(), s && o && Gg(e, t);
  let c, u;
  if (l) {
    const h = () => {
      var p;
      a();
      const f = (p = e.subTree) == null ? void 0 : p.el;
      f === u || typeof MutationObserver > "u" || (u = f ?? void 0, c ?? (c = new MutationObserver(a)), c.disconnect(), f instanceof Element && c.observe(f, {
        attributes: !0,
        attributeFilter: ["id"]
      }));
    };
    i ? Ue(h, e) : h(), fn(h, e);
  } else ll(a, e);
  Ot(() => {
    c == null || c.disconnect(), r.claims.delete(e), Nu(r);
  }, e);
}
function Rf(e, t, n = !0) {
  const o = Xe();
  if (!o) return;
  const l = !!o.props.asChild;
  Tf(o) ? Bu(o, e, t, n, l, !0) : l && Ue(() => {
    Pf(o) && Bu(o, e, t, n, !0, !1);
  });
}
function Yg(e) {
  const t = V(), n = M(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.width) ?? 0;
  }), o = M(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.height) ?? 0;
  });
  let l;
  return Ue(() => {
    const i = Yt(e);
    i ? (t.value = {
      width: i.offsetWidth,
      height: i.offsetHeight
    }, l = new ResizeObserver((s) => {
      if (!Array.isArray(s) || !s.length) return;
      const r = s[0];
      let a, c;
      if ("borderBoxSize" in r) {
        const u = r.borderBoxSize, d = Array.isArray(u) ? u[0] : u;
        a = d.inlineSize, c = d.blockSize;
      } else
        a = i.offsetWidth, c = i.offsetHeight;
      t.value = {
        width: a,
        height: c
      };
    }), l.observe(i, { box: "border-box" })) : t.value = void 0;
  }), bt(() => {
    l == null || l.disconnect(), l = void 0;
  }), {
    width: n,
    height: o
  };
}
function Xg(e, t) {
  const n = V(e);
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
function Fn() {
  var e;
  return ((e = rl(null)) == null ? void 0 : e.translate) ?? wg;
}
const ju = /* @__PURE__ */ new WeakMap();
function If(e) {
  let t = ju.get(e);
  return t || (t = V(0), ju.set(e, t)), t;
}
function $f(e, t) {
  for (const n of t) {
    const o = V(e[n]);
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
function Jg(e, t, n) {
  const o = Gl();
  let l = o.id;
  typeof l == "string" && l ? e.triggerId = l : e.triggerId, ll(() => {
    o.id !== l && (l = o.id, typeof l == "string" && l && (e.triggerId = l));
  });
  const i = () => {
    var r;
    const s = (r = t.value) == null ? void 0 : r.id;
    s && s !== e.triggerId && (e.triggerId = s);
  };
  Ue(i), fn(i);
}
function Ff(e, t) {
  Jg({
    get triggerId() {
      return e.contentId;
    },
    set triggerId(n) {
      e.contentId = n;
    }
  }, t), Zg(e, t);
}
function Zg(e, t) {
  de(t, (n) => {
    n != null && n.id && n.id !== e.contentId && (e.contentId = n.id);
  }, { flush: "post" });
}
function Mf(e, t) {
  const n = If(e), o = Xe();
  let l = !1;
  const i = (h) => {
    h !== l && (l = h, n.value += h ? 1 : -1);
  };
  let s = !1;
  const r = () => {
    const h = t.value;
    return !!h && (s ? h.isConnected : !!h.parentNode);
  };
  let a, c;
  const u = () => {
    var f;
    if (a ?? (a = new MutationObserver(() => {
      var p;
      r() ? !s && t.value.parentNode !== c && u() : (i(!1), s ? a.disconnect() : (p = o.proxy) == null || p.$forceUpdate());
    })), a.disconnect(), s) {
      l && a.observe(t.value.getRootNode(), {
        childList: !0,
        subtree: !0
      });
      return;
    }
    c = (f = t.value) == null ? void 0 : f.parentNode;
    const h = o.vnode.el;
    for (const p of c ? [c] : [h, h == null ? void 0 : h.parentNode]) p && a.observe(p, { childList: !0 });
  }, d = () => {
    i(r()), u();
  };
  aa(() => {
    for (let h = o.parent; h && !s; h = h.parent) s = !!h.isDeactivated;
    i(!s);
  }), Ue(d), de(t, d, { flush: "post" }), ys(() => {
    s = !1, d();
  }), bs(() => {
    s = !0, d();
  }), Ot(() => {
    a == null || a.disconnect(), i(!1);
  });
}
function Df(e, t = e) {
  const n = If(t);
  return M(() => n.value > 0 && e.contentId || void 0);
}
function Qg(e) {
  var t, n;
  return ((t = e.value) == null ? void 0 : t.textValue) || ((n = e.ref.textContent) == null ? void 0 : n.trim()) || "";
}
function ey(e) {
  const t = mf("", 1e3), n = (i, s, r) => (t.value = t.value + i, ny(s, t.value, r, Qg));
  return {
    search: t,
    handleTypeaheadSearch: (i, s) => {
      const r = n(i, s, s.find((a) => a.ref === Qe()));
      return r && r.ref.focus(), r == null ? void 0 : r.ref;
    },
    findTypeaheadMatch: n,
    resetTypeahead: () => {
      t.value = "";
    }
  };
}
function ty(e, t) {
  return e.map((n, o) => e[(t + o) % e.length]);
}
function ny(e, t, n, o = String) {
  const i = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, s = n ? e.indexOf(n) : -1;
  let r = ty(e, Math.max(s, 0));
  i.length === 1 && (r = r.filter((u) => u !== n));
  const c = r.find((u) => o(u).toLowerCase().startsWith(i.toLowerCase()));
  return c !== n ? c : void 0;
}
function oy(e, t) {
  var b;
  const n = V(), o = V("none"), l = V(e), i = e.value ? "mounted" : "unmounted";
  let s;
  const r = ((b = t.value) == null ? void 0 : b.ownerDocument.defaultView) ?? sl, { state: a, dispatch: c } = Xg(i, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: { MOUNT: "mounted" }
  }), u = (v) => {
    var g;
    if (vt) {
      const S = new CustomEvent(v, {
        bubbles: !1,
        cancelable: !1
      });
      (g = t.value) == null || g.dispatchEvent(S);
    }
  };
  let d = !1;
  const h = () => {
    u("enter"), bl(t.value) === "none" && u("after-enter");
  };
  de(e, async (v, g) => {
    var T;
    const S = g !== v;
    if (await We(), S) {
      d = !1;
      const I = o.value, L = bl(t.value);
      v ? (c("MOUNT"), t.value ? h() : d = !0) : L === "none" || L === "undefined" || ((T = n.value) == null ? void 0 : T.display) === "none" ? (c("UNMOUNT"), u("leave"), u("after-leave")) : g && I !== L ? (c("ANIMATION_OUT"), u("leave")) : (c("UNMOUNT"), u("after-leave"));
    }
  }, { immediate: !0 });
  const f = (v) => {
    if (v.target !== t.value) return;
    const g = bl(t.value), S = g.includes(CSS.escape(v.animationName)), T = a.value === "mounted" ? "enter" : "leave";
    if (S && (u(`after-${T}`), c("ANIMATION_END"), !l.value)) {
      const I = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", s = r == null ? void 0 : r.setTimeout(() => {
        var L;
        ((L = t.value) == null ? void 0 : L.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = I);
      });
    }
    g === "none" && c("ANIMATION_END");
  }, p = (v) => {
    v.target === t.value && (o.value = bl(t.value));
  }, y = de(t, (v, g, S) => {
    v ? (n.value = getComputedStyle(v), v.addEventListener("animationstart", p), v.addEventListener("animationcancel", f), v.addEventListener("animationend", f), S(() => {
      n.value = void 0, s !== void 0 && (r == null || r.clearTimeout(s)), v.removeEventListener("animationstart", p), v.removeEventListener("animationcancel", f), v.removeEventListener("animationend", f);
    }), d && (d = !1, h())) : c("ANIMATION_END");
  }, { immediate: !0 }), w = de(a, (v) => {
    o.value = v === "mounted" ? bl(t.value) : "none";
  });
  return bt(() => {
    y(), w(), s !== void 0 && (r == null || r.clearTimeout(s));
  }), { isPresent: M(() => ["mounted", "unmountSuspended"].includes(a.value)) };
}
function bl(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var ul = /* @__PURE__ */ he({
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
    const { present: o, forceMount: l } = sn(e), i = V(), { isPresent: s } = oy(o, i);
    n({ present: s });
    let r = t.default({ present: s.value });
    r = xa(r || []);
    const a = Xe();
    if (r && (r == null ? void 0 : r.length) > 1) {
      const u = (c = a == null ? void 0 : a.parent) != null && c.type.name ? `<${a.parent.type.name} />` : "component";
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
    return () => l.value || o.value || s.value ? ft(t.default({ present: s.value })[0], { ref: (u) => {
      const d = Yt(u);
      return d ? (typeof (d == null ? void 0 : d.hasAttribute) > "u" || (d != null && d.hasAttribute("data-reka-popper-content-wrapper") ? i.value = d.firstElementChild : i.value = d), d) : (i.value = void 0, d);
    } }) : null;
  }
});
function Lf(e) {
  const t = Object.keys(e), n = Co(), o = rt(0);
  let l = !1;
  function i() {
    if (l = !0, !vt || n && !n.active) return;
    const s = () => de(t.map((r) => e[r]), () => {
      o.value++;
    }, {
      flush: "sync",
      once: !0
    });
    n ? n.run(s) : s();
  }
  return () => {
    const s = {};
    if (l) {
      for (const r of t) s[r] = e[r]();
      return s;
    }
    o.value;
    for (const r of t) {
      let a = !1, c;
      Object.defineProperty(s, r, {
        enumerable: !0,
        configurable: !0,
        get() {
          return a || (a = !0, c = e[r](), l || i()), c;
        }
      });
    }
    return s;
  };
}
const [Mn, ly] = /* @__PURE__ */ st("DialogRoot");
var iy = /* @__PURE__ */ he({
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
    const n = e, l = /* @__PURE__ */ pn(n, "open", t, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), i = V(), s = V(), r = V(!1), { modal: a, unmountOnHide: c } = sn(n), u = Mn(null), d = V(0);
    let h;
    if (u) {
      const p = Symbol("nestedDialog");
      de([l, d], ([y, w]) => u.onNestedOpenChange(p, w + (y ? 1 : 0)), { immediate: !0 }), Ot(() => u.onNestedOpenChange(p, 0));
    }
    const f = ly($f({
      open: l,
      modal: a,
      unmountOnHide: c,
      openModal: () => {
        l.value = !0;
      },
      onOpenChange: (p) => {
        l.value = p;
      },
      onOpenToggle: () => {
        l.value = !l.value;
      },
      contentId: "",
      titleId: "",
      descriptionId: "",
      triggerElement: i,
      contentElement: s,
      overlayPresent: r,
      nestedOpenDialogCount: d,
      onNestedOpenChange: (p, y) => {
        h ?? (h = /* @__PURE__ */ new Map()), y > 0 ? h.set(p, y) : h.delete(p);
        let w = 0;
        for (const _ of h.values()) w += _;
        d.value = w;
      }
    }, ["contentId"]));
    return al("dialog", f, n), (p, y) => se(p.$slots, "default", {
      open: m(l),
      close: () => l.value = !1
    });
  }
}), sy = iy, ry = /* @__PURE__ */ he({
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
    const n = Mn();
    return (o, l) => (C(), z(m(Te), Ee(t, {
      type: e.as === "button" ? "button" : void 0,
      onClick: l[0] || (l[0] = (i) => m(n).onOpenChange(!1))
    }), {
      default: $(() => [se(o.$slots, "default")]),
      _: 3
    }, 16, ["type"]));
  }
}), ay = ry;
const uy = "kept", Po = (e) => e.arg === uy, qf = (e) => ({
  ...e,
  transition: null
}), Uu = (e) => {
  var t;
  return (t = e.transition) != null && t.persisted ? e : qf(e);
}, Nf = {
  name: "show",
  beforeMount(e, t, n, o) {
    Po(t) && Mt.beforeMount(e, t, Uu(n), o);
  },
  mounted(e, t, n, o) {
    Po(t) && Mt.mounted(e, t, Uu(n), o);
  },
  updated(e, t, n, o) {
    var i;
    const l = ((i = o.dirs) == null ? void 0 : i.some((s) => s.dir === Nf && Po(s))) ?? !1;
    Po(t) ? l ? Mt.updated(e, t, n, o) : Mt.beforeMount(e, t, qf(n), null) : l && Mt.updated(e, {
      ...t,
      value: !0
    }, n, o);
  },
  beforeUnmount(e, t, n, o) {
    Po(t) && Mt.beforeUnmount(e, t, n, o);
  },
  getSSRProps(e) {
    return Po(e) && !e.value ? { style: { display: "none" } } : {};
  }
}, Zs = "focusScope.autoFocusOnMount", Qs = "focusScope.autoFocusOnUnmount", Hu = {
  bubbles: !1,
  cancelable: !0
}, $r = /* @__PURE__ */ new WeakMap();
function Jo(e) {
  var l;
  const t = e == null ? void 0 : e.ownerDocument;
  if (!t) return !1;
  const n = $r.get(e);
  for (let i = n == null ? void 0 : n.parent; i; i = i.parent) if (i.focusLeftAtUnmount !== void 0) return i.focusLeftAtUnmount;
  let o = t.activeElement;
  for (; (l = o == null ? void 0 : o.shadowRoot) != null && l.activeElement; ) o = o.shadowRoot.activeElement;
  if (!o || o === t.body || o === t.documentElement) return !1;
  for (let i = o; i; i = i.parentElement ?? i.getRootNode().host ?? null) {
    if (i === e) return !1;
    for (let s = $r.get(i); s; s = s.parent) if (s === n) return !1;
  }
  return !0;
}
function Si(e, t) {
  let n = t;
  for (; n; ) {
    if (e.contains(n)) return !0;
    n = n.getRootNode().host ?? null;
  }
  return !1;
}
function ki(e, { select: t = !1 } = {}) {
  const n = Qe();
  for (const o of e)
    if (Pt(o, { select: t }), Qe() !== n) return !0;
}
function Ku(e, t = Xi(e)) {
  const n = Mr(t, e), o = Mr([...t].reverse(), e);
  return [n, o];
}
function Xi(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (o) => {
    if (o.hasAttribute("inert")) return NodeFilter.FILTER_REJECT;
    const l = o.tagName === "INPUT" && o.type === "hidden";
    return cy(o) || o.hidden || l ? NodeFilter.FILTER_SKIP : o.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
  } });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return dy(t, e).sort((o, l) => o.tabIndex === l.tabIndex ? 0 : o.tabIndex === 0 ? 1 : l.tabIndex === 0 ? -1 : o.tabIndex - l.tabIndex);
}
function cy(e) {
  return !!e.disabled || e.matches(":disabled");
}
function Zo(e) {
  return (e == null ? void 0 : e.tagName) === "INPUT" && e.type === "radio";
}
function Fr(e, t) {
  return Zo(e) && Zo(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function dy(e, t) {
  const n = e.filter((l) => Zo(l) && l.checked && l.name !== "" && !Aa(l, { upTo: t }));
  if (!n.length) return e;
  const o = Qe();
  return e.filter((l) => !Zo(l) || l === o || n.includes(l) || !n.some((i) => Fr(i, l)));
}
function Vf(e, t) {
  let n = e.indexOf(t);
  n === -1 && (n = e.findIndex((l) => Fr(l, t)));
  const o = Zo(t) ? [t] : [];
  return e.filter((l, i) => !Zo(l) || l.name === "" ? i > n : Aa(l, {}) || !l.checked && o.some((s) => Fr(s, l)) ? !1 : (o.push(l), i > n));
}
function Mr(e, t) {
  for (const n of e) if (!Aa(n, { upTo: t })) return n;
}
function Aa(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function fy(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function Pt(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = Qe();
    e.focus({ preventScroll: !0 }), e !== n && fy(e) && t && e.select();
  }
}
const qt = /* @__PURE__ */ Rn({
  layersRoot: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), py = "dismissableLayer.pointerDownOutside", vy = "dismissableLayer.focusOutside";
function hy(e) {
  var n;
  if (typeof e != "object" || e === null) return !1;
  const t = (n = e.ownerDocument) == null ? void 0 : n.defaultView;
  return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function Bf(e, t) {
  if (!hy(t)) return !1;
  if (e.contains(t)) return !0;
  const n = t.closest("[data-dismissable-layer]"), o = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]");
  if (o != null && o.hasAttribute("data-editable-root") && (n != null && n.hasAttribute("data-editable-root")) && ![...qt.layersRoot].some((s) => s.contains(t) && !s.contains(e)))
    return !1;
  const l = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (o === n || l.indexOf(o) < l.indexOf(n)));
}
function my(e, t, n = !0, o = () => !0) {
  const l = V(!1), i = V(() => {
  }), s = /* @__PURE__ */ new WeakMap();
  let r = !1, a = [], c = () => {
  };
  function u() {
    r = !1, c();
    const h = a;
    a = [], h.forEach((f) => f());
  }
  function d(h) {
    r ? a.push(h) : h();
  }
  return Vt((h) => {
    var b;
    if (!vt || !et(n)) return;
    const f = ((b = t == null ? void 0 : t.value) == null ? void 0 : b.ownerDocument) ?? globalThis.document, p = () => u(), y = (v) => {
      r && u(), s.set(v, o());
    }, w = async (v) => {
      const g = v.target;
      if (!(!(t != null && t.value) || !g)) {
        if (!(s.get(v) ?? o())) {
          f.removeEventListener("click", i.value), l.value = !1;
          return;
        }
        if (Bf(t.value, g)) {
          f.removeEventListener("click", i.value), l.value = !1;
          return;
        }
        if (v.target && !l.value) {
          let I = function() {
            Ca(py, e, T);
          };
          var S = I;
          const T = { originalEvent: v };
          if (v.pointerType === "touch") {
            f.removeEventListener("click", i.value), i.value = () => {
              I(), u();
            }, f.addEventListener("click", i.value, { once: !0 }), r = !0, c();
            let L;
            const x = () => {
              window.clearTimeout(L), L = window.setTimeout(u);
            };
            f.addEventListener("click", x, !0), c = () => {
              window.clearTimeout(L), f.removeEventListener("click", x, !0), c = () => {
              };
            };
          } else I();
        } else f.removeEventListener("click", i.value);
        l.value = !1;
      }
    }, _ = window.setTimeout(() => {
      f.addEventListener("pointerdown", y, !0), f.addEventListener("pointerdown", w), f.addEventListener("pointercancel", p, !0);
    }, 0);
    h(() => {
      window.clearTimeout(_), f.removeEventListener("pointerdown", y, !0), f.removeEventListener("pointerdown", w), f.removeEventListener("pointercancel", p, !0), f.removeEventListener("click", i.value), r = !1, a = [], c();
    });
  }), {
    onPointerDownCapture: () => {
      et(n) && (l.value = !0);
    },
    runAfterTouchPress: d
  };
}
function gy(e, t, n = !0) {
  const o = V(!1);
  return Vt((l) => {
    var r;
    if (!vt || !et(n)) return;
    const i = ((r = t == null ? void 0 : t.value) == null ? void 0 : r.ownerDocument) ?? globalThis.document, s = async (a) => {
      if (!(t != null && t.value)) return;
      await We(), await We();
      const c = a.target;
      !t.value || !c || Bf(t.value, c) || a.target && !o.value && Ca(vy, e, { originalEvent: a });
    };
    i.addEventListener("focusin", s), l(() => i.removeEventListener("focusin", s));
  }), {
    onFocusCapture: () => {
      et(n) && (o.value = !0);
    },
    onBlurCapture: () => {
      et(n) && (o.value = !1);
    }
  };
}
var yy = /* @__PURE__ */ he({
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
    const n = e, o = t, l = M(() => n.present && !n.exiting), { forwardRef: i, currentElement: s } = Re(), r = M(() => {
      var f;
      return ((f = s.value) == null ? void 0 : f.ownerDocument) ?? globalThis.document;
    }), a = M(() => [...qt.layersRoot].filter((f) => f.ownerDocument === r.value)), c = M(() => [...qt.layersWithOutsidePointerEventsDisabled].filter((f) => f.ownerDocument === r.value)), u = M(() => {
      let f = -1;
      return a.value.forEach((p, y) => {
        c.value.includes(p) && (f = y);
      }), !!s.value && a.value.indexOf(s.value) >= f;
    }), d = my(async (f) => {
      const p = [...qt.branches].some((y) => y == null ? void 0 : y.contains(f.target));
      !l.value || p || (o("pointerDownOutside", f), o("interactOutside", f), await We(), f.defaultPrevented || o("dismiss"));
    }, s, () => l.value, () => u.value), h = gy((f) => d.runAfterTouchPress(() => {
      const p = [...qt.branches].some((y) => y == null ? void 0 : y.contains(f.target));
      !l.value || p || (o("focusOutside", f), o("interactOutside", f), f.defaultPrevented || o("dismiss"));
    }), s);
    return go(s, "focus", h.onFocusCapture, { capture: !0 }), go(s, "blur", h.onBlurCapture, { capture: !0 }), bf("Escape", (f) => {
      !l.value || !s.value || a.value.at(-1) !== s.value || (o("escapeKeyDown", f), f.defaultPrevented || (f.preventDefault(), o("dismiss")));
    }, { target: () => {
      var f;
      return ((f = r.value) == null ? void 0 : f.defaultView) ?? globalThis.window;
    } }), de([
      s,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([f, p, y], w, _) => {
      if (!(!f || !y) && p) {
        const b = f.ownerDocument;
        wf(b, f), qt.layersWithOutsidePointerEventsDisabled.add(f), _(() => {
          qt.layersWithOutsidePointerEventsDisabled.delete(f), _f(b, f);
        });
      }
    }, { immediate: !0 }), de([s, l], ([f, p], y, w) => {
      !f || !p || (qt.layersRoot.add(f), w(() => {
        qt.layersRoot.delete(f);
      }));
    }, { immediate: !0 }), Vt((f) => {
      f(() => {
        s.value && (qt.layersRoot.delete(s.value), qt.layersWithOutsidePointerEventsDisabled.delete(s.value));
      });
    }), (f, p) => (C(), z(m(Te), {
      ref: m(i),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: zt({ pointerEvents: c.value.length ? u.value ? "auto" : "none" : void 0 }),
      onPointerdownCapture: m(d).onPointerDownCapture
    }, {
      default: $(() => [se(f.$slots, "default")]),
      _: 3
    }, 8, [
      "as-child",
      "as",
      "style",
      "onPointerdownCapture"
    ]));
  }
}), jf = yy, by = /* @__PURE__ */ he({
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
    return Ue(() => {
      l = o.value, l && qt.branches.add(l);
    }), bt(() => {
      l && (qt.branches.delete(l), l = null);
    }), (i, s) => (C(), z(m(Te), Ee({ ref: m(n) }, t), {
      default: $(() => [se(i.$slots, "default")]),
      _: 3
    }, 16));
  }
}), wy = by;
const _y = /* @__PURE__ */ Qm(() => V([]));
function Cy() {
  const e = _y();
  return {
    add(t) {
      const n = e.value[0];
      t !== n && (n == null || n.pause()), e.value = Wu(e.value, t), e.value.unshift(t), t.resume();
    },
    remove(t) {
      var n;
      e.value = Wu(e.value, t), (n = e.value[0]) == null || n.resume();
    }
  };
}
function Wu(e, t) {
  const n = [...e], o = n.indexOf(t);
  return o !== -1 && n.splice(o, 1), n;
}
const zu = Symbol("FocusScopeNode");
var xy = /* @__PURE__ */ he({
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
    const n = e, o = t, { currentRef: l, currentElement: i } = Re(), s = V(null), r = Cy(), a = { parent: dn(zu, void 0) };
    il(zu, a), de(i, (p) => {
      p && $r.set(p, a);
    }, { immediate: !0 });
    let c;
    const u = /* @__PURE__ */ Rn({
      paused: !1,
      pause() {
        this.paused = !0, c == null || c();
      },
      resume() {
        this.paused = !1, c == null || c(), d();
      }
    });
    function d() {
      const p = i.value, y = s.value;
      if (!n.trapped || u.paused || !p || y === null) return;
      const w = Qe();
      if (w && Si(p, w)) {
        s.value = w;
        return;
      }
      p.contains(y) || Pt(p);
    }
    Vt((p) => {
      var N, K;
      if (!vt) return;
      const y = i.value;
      if (!n.trapped) return;
      const w = (y == null ? void 0 : y.ownerDocument) ?? document, _ = y ? y.getRootNode() : w;
      let b = [], v;
      function g() {
        b.forEach((X) => X.remove()), b = [];
      }
      function S() {
        const X = Qe();
        u.paused || !y || b.length || (X == null ? void 0 : X.tagName) !== "IFRAME" || !Si(y, X) || (s.value ?? (s.value = X), b = [Yi("data-reka-focus-scope-guard"), Yi("data-reka-focus-scope-guard")], y.before(b[0]), y.after(b[1]));
      }
      c = () => u.paused ? g() : S();
      function T() {
        clearTimeout(v), v = setTimeout(S, 0);
      }
      function I(X) {
        const q = X.target, A = b.indexOf(q);
        if (g(), !(u.paused || !y))
          if (A !== -1 && n.loop) {
            const [k, R] = Ku(y);
            s.value = (A === 0 ? R : k) ?? s.value, Pt(s.value, { select: !0 });
          } else y.contains(q) ? s.value = q : Pt(s.value, { select: !0 });
      }
      function L(X) {
        if (u.paused || !y) return;
        const q = X.relatedTarget;
        q !== null && (y.contains(q) || Pt(s.value, { select: !0 }));
      }
      function x(X) {
        X.some((q) => q.removedNodes.length > 0) && d();
      }
      function O(X) {
        if (u.paused || !y) return;
        const q = X.composedPath()[0];
        Si(y, q) || Pt(s.value, { select: !0 });
      }
      _.addEventListener("focusin", I), _.addEventListener("focusout", L), _ !== w && w.addEventListener("focusin", O), (N = w.defaultView) == null || N.addEventListener("blur", T), ((K = Qe()) == null ? void 0 : K.tagName) === "IFRAME" && T();
      const U = new MutationObserver(x);
      y && U.observe(y, {
        childList: !0,
        subtree: !0
      }), p(() => {
        var X;
        _.removeEventListener("focusin", I), _.removeEventListener("focusout", L), _ !== w && w.removeEventListener("focusin", O), (X = w.defaultView) == null || X.removeEventListener("blur", T), clearTimeout(v), c = void 0, g(), U.disconnect();
      });
    });
    function h(p, y) {
      const w = new CustomEvent(Zs, Hu), _ = (b) => o("mountAutoFocus", b);
      p.addEventListener(Zs, _), p.dispatchEvent(w), p.removeEventListener(Zs, _), w.defaultPrevented || (ki(Xi(p), { select: !0 }), Qe() === y && Pt(p));
    }
    Vt(async (p) => {
      const y = i.value;
      let w = !1;
      if (p(() => {
        w = !0;
      }), await We(), !y || w) return;
      n.present !== !1 && r.add(u);
      const _ = Qe();
      !y.contains(_) && n.present !== !1 && h(y, _), p(() => {
        const v = new CustomEvent(Qs, Hu), g = (S) => {
          o("unmountAutoFocus", S);
        };
        y.addEventListener(Qs, g), a.focusLeftAtUnmount = Jo(y), y.dispatchEvent(v), y.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          !v.defaultPrevented && !Jo(y) && Pt(_ ?? document.body, { select: !0 }), y.removeEventListener(Qs, g), r.remove(u), y.removeAttribute("data-focus-scope-unmounting"), a.focusLeftAtUnmount = void 0;
        }, 0);
      });
    }), de(() => n.present, async (p, y) => {
      if (!vt) return;
      if (p === !1 && y === !0) {
        r.remove(u);
        return;
      }
      if (p !== !0 || y !== !1) return;
      r.add(u), await We();
      const w = i.value;
      if (!w) return;
      const _ = Qe();
      w.contains(_) || h(w, _);
    });
    function f(p) {
      if (!n.loop && !n.trapped || u.paused || p.defaultPrevented) return;
      const y = p.key === "Tab" && !p.altKey && !p.ctrlKey && !p.metaKey, w = Qe();
      if (y && w) {
        const _ = p.currentTarget, b = Xi(_), [v, g] = Ku(_, b);
        if (!(v && g))
          w === _ && p.preventDefault();
        else {
          const T = p.shiftKey ? [...b].reverse() : b;
          Mr(Vf(T, w), _) || (p.preventDefault(), n.loop && Pt(p.shiftKey ? g : v, { select: !0 }));
        }
      }
    }
    return (p, y) => (C(), z(m(Te), {
      ref_key: "currentRef",
      ref: l,
      tabindex: "-1",
      "as-child": e.asChild,
      as: e.as,
      onKeydown: f
    }, {
      default: $(() => [se(p.$slots, "default")]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), Uf = xy;
function Ey(e) {
  return e ? "open" : "closed";
}
const Hf = /* @__PURE__ */ new WeakMap(), Sy = /* @__PURE__ */ new WeakSet();
function ky(e, t) {
  if (Sy.delete(e)) return;
  const n = Qe();
  n && t && Si(t, n) || Hf.set(e, n && n !== n.ownerDocument.body ? n : null);
}
function Kf(e) {
  return Hf.get(e) ?? void 0;
}
function Ji(e) {
  return [Kf(e), e.triggerElement.value].find((t) => t == null ? void 0 : t.isConnected);
}
var Oy = /* @__PURE__ */ he({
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
    const n = e, o = t, l = Mn(), { forwardRef: i, currentElement: s } = Re();
    return Ff(l, s), Mf(l, s), l.titleId || (l.titleId = An(void 0, "reka-dialog-title")), l.descriptionId || (l.descriptionId = An(void 0, "reka-dialog-description")), Ue(() => {
      l.contentElement = s;
    }), de(l.open, (r) => {
      r && vt && ky(l, s.value);
    }, {
      immediate: !0,
      flush: "sync"
    }), bt(() => {
      l.contentElement === s && (l.contentElement = rt());
    }), (r, a) => (C(), z(m(Uf), {
      "as-child": "",
      loop: "",
      trapped: n.trapFocus,
      present: n.present,
      onMountAutoFocus: a[5] || (a[5] = (c) => o("openAutoFocus", c)),
      onUnmountAutoFocus: a[6] || (a[6] = (c) => o("closeAutoFocus", c))
    }, {
      default: $(() => [j(m(jf), Ee({
        id: m(l).contentId,
        ref: m(i),
        as: e.as,
        "as-child": e.asChild,
        present: m(l).open.value && n.present,
        "disable-outside-pointer-events": e.disableOutsidePointerEvents,
        role: "dialog",
        "aria-describedby": m(l).descriptionId,
        "aria-labelledby": m(l).titleId,
        "data-state": m(Ey)(m(l).open.value),
        "data-nested-dialog-open": m(l).nestedOpenDialogCount.value > 0 ? "" : void 0,
        style: { "--nested-dialogs": m(l).nestedOpenDialogCount.value }
      }, r.$attrs, {
        onDismiss: a[0] || (a[0] = (c) => m(l).onOpenChange(!1)),
        onEscapeKeyDown: a[1] || (a[1] = (c) => o("escapeKeyDown", c)),
        onFocusOutside: a[2] || (a[2] = (c) => o("focusOutside", c)),
        onInteractOutside: a[3] || (a[3] = (c) => o("interactOutside", c)),
        onPointerDownOutside: a[4] || (a[4] = (c) => o("pointerDownOutside", c))
      }), {
        default: $(() => [se(r.$slots, "default")]),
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
}), Wf = Oy, Ay = /* @__PURE__ */ he({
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
    const n = e, o = t, l = Mn(), i = Ea(!1);
    de([
      () => n.present,
      l.overlayPresent,
      l.open
    ], ([d, h, f]) => {
      d ? h ? i.value = !0 : f && (i.value = !1) : i.value = !1;
    }, {
      immediate: !0,
      flush: "post"
    });
    const s = ks(o), { forwardRef: r, currentElement: a } = Re(), c = M(() => l.open.value && n.present ? a.value : void 0);
    Hg(c);
    const u = M(() => {
      const { present: d, ...h } = n;
      return h;
    });
    return de(() => n.present, (d, h) => {
      !d && h && !Jo(l.contentElement.value ?? null) && Pt(Ji(l));
    }), (d, h) => (C(), z(Wf, Ee({
      ...u.value,
      ...m(s)
    }, {
      ref: m(r),
      present: e.present,
      "trap-focus": m(l).open.value,
      "disable-outside-pointer-events": n.disableOutsidePointerEvents,
      onCloseAutoFocus: h[0] || (h[0] = (f) => {
        f.defaultPrevented || (f.preventDefault(), m(Jo)(f.target) || m(Pt)(m(Ji)(m(l))));
      }),
      onPointerDownOutside: h[1] || (h[1] = (f) => {
        const p = f.detail.originalEvent, y = p.button === 0 && p.ctrlKey === !0;
        (p.button === 2 || y) && f.preventDefault();
      }),
      onFocusOutside: h[2] || (h[2] = (f) => {
        f.preventDefault();
      })
    }), {
      default: $(() => [se(d.$slots, "default")]),
      _: 3
    }, 16, [
      "present",
      "trap-focus",
      "disable-outside-pointer-events"
    ]));
  }
}), Ty = Ay, Py = /* @__PURE__ */ he({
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
    const n = e, l = ks(t);
    Re();
    const i = Mn(), s = V(!1), r = V(!1), a = M(() => {
      const { present: c, ...u } = n;
      return u;
    });
    return de(() => n.present, (c, u) => {
      !c && u && (!s.value && !Jo(i.contentElement.value ?? null) && Pt(Ji(i)), s.value = !1, r.value = !1);
    }), (c, u) => (C(), z(Wf, Ee({
      ...a.value,
      ...m(l)
    }, {
      present: e.present,
      "trap-focus": !1,
      "disable-outside-pointer-events": !1,
      onCloseAutoFocus: u[0] || (u[0] = (d) => {
        d.defaultPrevented || (!s.value && !m(Jo)(d.target) && m(Pt)(m(Ji)(m(i))), d.preventDefault()), s.value = !1, r.value = !1;
      }),
      onInteractOutside: u[1] || (u[1] = (d) => {
        d.defaultPrevented || (s.value = !0, d.detail.originalEvent.type === "pointerdown" && (r.value = !0));
        const h = d.target;
        [m(i).triggerElement.value, m(Kf)(m(i))].some((p) => p == null ? void 0 : p.contains(h)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && r.value && d.preventDefault();
      })
    }), {
      default: $(() => [se(c.$slots, "default")]),
      _: 3
    }, 16, ["present"]));
  }
}), Ry = Py, Iy = /* @__PURE__ */ he({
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
    const n = e, o = t, l = Mn(), i = ks(o), { forwardRef: s } = Re(), r = M(() => n.forceMount || !l.unmountOnHide.value), a = M(() => !n.forceMount && !l.unmountOnHide.value), c = M(() => a.value ? "kept" : null), u = M(() => l.modal.value ? Ty : Ry);
    return (d, h) => (C(), z(m(ul), {
      present: m(l).open.value,
      "force-mount": r.value
    }, {
      default: $(({ present: f }) => [St((C(), z(zl(u.value), Ee({
        ref: m(s),
        present: r.value ? f : !0
      }, {
        ...n,
        ...m(i),
        ...d.$attrs
      }), {
        default: $(() => [se(d.$slots, "default")]),
        _: 3
      }, 16, ["present"])), [[
        m(Nf),
        a.value ? f : !0,
        c.value
      ]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), $y = Iy, Fy = /* @__PURE__ */ he({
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
    const t = e, n = Mn(), o = Ea(t.present);
    return de(() => t.present, (l) => o.value = l), de(() => t.present || n.open.value, (l) => n.overlayPresent.value = l, { immediate: !0 }), Ot(() => n.overlayPresent.value = !1), Re(), (l, i) => (C(), z(m(Te), {
      as: e.as,
      "as-child": e.asChild,
      "data-state": m(n).open.value ? "open" : "closed",
      style: { "pointer-events": "auto" },
      onPointerdown: i[0] || (i[0] = tt(() => {
      }, [
        "left",
        "self",
        "prevent"
      ]))
    }, {
      default: $(() => [se(l.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-state"
    ]));
  }
}), My = Fy, Dy = /* @__PURE__ */ he({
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
    const t = e, n = Mn(), { forwardRef: o } = Re(), l = M(() => t.forceMount || !n.unmountOnHide.value);
    return (i, s) => {
      var r;
      return (r = m(n)) != null && r.modal.value ? (C(), z(m(ul), {
        key: 0,
        present: m(n).open.value,
        "force-mount": l.value
      }, {
        default: $(({ present: a }) => [St(j(My, Ee(i.$attrs, {
          ref: m(o),
          as: e.as,
          "as-child": e.asChild,
          present: l.value ? a : !0
        }), {
          default: $(() => [se(i.$slots, "default")]),
          _: 3
        }, 16, [
          "as",
          "as-child",
          "present"
        ]), [[Mt, e.forceMount || m(n).unmountOnHide.value || a]])]),
        _: 3
      }, 8, ["present", "force-mount"])) : te("v-if", !0);
    };
  }
}), Ly = Dy, qy = /* @__PURE__ */ he({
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
    const t = e, n = rl({}), o = M(() => {
      var i;
      return t.to ?? ((i = n.teleportTo) == null ? void 0 : i.value) ?? "body";
    }), l = /* @__PURE__ */ gf();
    return al("portal", t, t), (i, s) => m(l) || e.forceMount ? (C(), z(ms, {
      key: 0,
      to: o.value,
      disabled: e.disabled,
      defer: e.defer
    }, [se(i.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : te("v-if", !0);
  }
}), zf = qy, Ny = /* @__PURE__ */ he({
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
    return (n, o) => (C(), z(m(zf), Pn($n(t)), {
      default: $(() => [se(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Vy = Ny, By = /* @__PURE__ */ he({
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
    const t = e, n = Mn();
    return Rf(n, "titleId"), Re(), (o, l) => (C(), z(m(Te), Ee(t, { id: m(n).titleId }), {
      default: $(() => [se(o.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), Gu = By;
const Os = "data-reka-collection-item", Gf = `[${Os}]`, Dr = "data-disabled";
function jy(e) {
  return e.getAttribute(Dr) !== "";
}
function Uy(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (n.nodeType === 1 && (n.hasAttribute(Os) || n.querySelector(Gf))) return !0;
  }
  return !1;
}
function Hy(e) {
  for (let t = 0; t < e.length; t++) if (e[t].nodeType === 1) return !0;
  return !1;
}
let Yu, di = !1;
function Ky(e) {
  const t = typeof MutationObserver > "u" ? void 0 : MutationObserver;
  if (t !== Yu && (Yu = t, di = !1, t))
    try {
      const n = e.ownerDocument, o = n.createElement("div"), l = new t(() => {
      });
      l.observe(o, { childList: !0 }), o.appendChild(n.createElement("div"));
      const i = l.takeRecords();
      l.disconnect(), di = i.length === 1 && i[0].addedNodes.length === 1;
    } catch {
      di = !1;
    }
  return di ? t : void 0;
}
function Wy(e, t) {
  let n = null, o = [], l = null, i = !1, s = null, r, a = null;
  function c() {
    n = null, l = null, o = [];
  }
  function u() {
    if (c(), a) {
      try {
        s.disconnect();
      } catch {
      }
      a = null;
    }
  }
  function d(y) {
    for (let w = 0; w < y.length; w++) {
      const _ = y[w];
      if (_.type === "attributes") {
        if (_.attributeName === Dr) {
          l = null;
          continue;
        }
      } else if (!Uy(_.addedNodes) && !Hy(_.removedNodes)) continue;
      c();
      return;
    }
  }
  function h(y) {
    const w = Fe(e.value), _ = y.querySelectorAll(Gf), b = [];
    for (let v = 0; v < _.length; v++) w.has(_[v]) && b.push(_[v]);
    if (i = b.length === w.size, i) o = b;
    else {
      const v = new Set(b);
      o = [];
      for (const g of w.keys()) v.has(g) || o.push(g);
      for (let g = 0; g < b.length; g++) o.push(b[g]);
    }
    n = o.map((v) => /* @__PURE__ */ Rn(w.get(v))), l = null;
  }
  function f() {
    const y = [];
    for (let w = 0; w < o.length; w++) jy(o[w]) && y.push(n[w]);
    return y;
  }
  function p(y = !1) {
    const w = t.value;
    if (!w)
      return a && u(), [];
    const _ = e.value.size, b = Ky(w);
    if (!b) {
      a && u(), h(w);
      const v = y ? n : f();
      return c(), v;
    }
    if (a !== w || r !== b)
      u(), r !== b && (s = new b(d), r = b), s.observe(w, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: [Os, Dr]
      }), a = w;
    else {
      const v = s.takeRecords();
      v.length && d(v);
    }
    return (!n || n.length !== _) && h(w), y ? n.slice() : i ? (l ?? (l = f())).slice() : f();
  }
  return {
    getItems: p,
    invalidate: c,
    reset: u
  };
}
function Yf() {
  const e = V(/* @__PURE__ */ new Map()), t = V(), n = Wy(e, t), o = (c, u = !1) => {
    if (!t.value) return;
    const d = e.value.get(c);
    return d && (u || d.ref.dataset.disabled !== "") ? d : void 0;
  }, l = /* @__PURE__ */ he({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(c, { slots: u, attrs: d }) {
      const { primitiveElement: h, currentElement: f } = Jn();
      return de(f, () => {
        t.value = f.value, n.reset();
      }), Ot(() => {
        t.value === f.value && (t.value = void 0, n.reset());
      }), () => ft(qu, {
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
    function f() {
      const p = c.value ?? void 0;
      p !== d && (h(), p && (d = $i(p), e.value.set(d, {
        ref: p,
        get value() {
          return u();
        }
      }), n.invalidate()));
    }
    Ue(f), fn(f), Ot(h);
  }
  const s = /* @__PURE__ */ he({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(c, { slots: u, attrs: d }) {
      const { primitiveElement: h, currentElement: f } = Jn();
      return Vt((p) => {
        if (f.value) {
          const y = $i(f.value);
          e.value.set(y, {
            ref: f.value,
            value: c.value
          }), n.invalidate(), p(() => {
            e.value.delete(y), n.invalidate();
          });
        }
      }), () => ft(qu, {
        ...d,
        [Os]: "",
        ref: h
      }, u);
    }
  }), r = M(() => Array.from(e.value.values())), a = M(() => e.value.size);
  return {
    collectionRef: t,
    itemMap: e,
    order: n,
    registerItem: i,
    api: {
      getItems: n.getItems,
      getItem: o,
      reactiveItems: r,
      itemMapSize: a,
      CollectionSlot: l,
      CollectionItem: s
    }
  };
}
function zy(e) {
  return dn(`${e}CollectionProvider`) ?? Yf();
}
function cl(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, o = `${t}CollectionProvider`;
  let l;
  if (n) {
    l = Yf(), il(o, l);
    const { order: d } = l;
    xo(d.reset);
  } else l = zy(t);
  const { getItems: i, getItem: s, reactiveItems: r, itemMapSize: a, CollectionSlot: c, CollectionItem: u } = l.api;
  return {
    getItems: i,
    getItem: s,
    reactiveItems: r,
    itemMapSize: a,
    CollectionSlot: c,
    CollectionItem: u
  };
}
const Xu = /* @__PURE__ */ new Set();
var Xf = class {
  constructor(e, t) {
    Ht(this, "strong");
    Ht(this, "weak");
    /** The raw current key (single) or key set (multiple). */
    Ht(this, "current");
    /** Tracked by readers that hold no cell. */
    Ht(this, "currentRef");
    Ht(this, "activeRef");
    /** Watches the source on first use (see `createKeyedSelector`). */
    Ht(this, "pending");
    /** `true` while `update` runs, and the source a call made meanwhile asked for. */
    Ht(this, "updating", !1);
    Ht(this, "queued");
    this.multiple = e, arguments.length > 1 && this.start(t);
  }
  start(e) {
    this.current = e, this.currentRef = rt(e), this.activeRef = rt(this.isActive(e));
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
      ref: rt(this.matches(this.current, e)),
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
      const n = t ?? Xu, o = e ?? Xu;
      for (const l of n) o.has(l) || this.flip(l, !1);
      for (const l of o) n.has(l) || this.flip(l, !0);
    } else t !== e && (this.flip(t, !1), this.flip(e, this.matches(e, e)));
    this.currentRef.value = e, this.activeRef.value = this.isActive(e);
  }
};
function Gy(e) {
  return Jf(new Xf(!1), e);
}
function Jf(e, t, n) {
  const o = Co();
  return e.pending = () => {
    let l = !1;
    const i = () => de(t, (s) => {
      if (!l) {
        l = !0, e.start(s);
        return;
      }
      e.update(s), n == null || n(e.current);
    }, {
      flush: "sync",
      immediate: !0
    });
    o ? o.run(i) : i();
  }, e;
}
var Zf = class {
  constructor(e) {
    Ht(this, "key");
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
function Yy(e, t) {
  const n = new Zf(e);
  return Co() && xo(() => n.release()), () => n.key == null && !e.active ? !1 : n.read(t() ?? null);
}
var Xy = /* @__PURE__ */ he({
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
    return (o, l) => (C(), z(m(Te), {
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
      default: $(() => [se(o.$slots, "default")]),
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
}), Ta = Xy, Jy = /* @__PURE__ */ he({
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
    const t = e, { primitiveElement: n, currentElement: o } = Jn(), l = M(() => t.checked ?? t.value);
    return de(l, (i, s) => {
      if (!o.value) return;
      const r = o.value, a = window.HTMLInputElement.prototype, c = t.checked === void 0 ? "value" : "checked", d = Object.getOwnPropertyDescriptor(a, c).set;
      if (d && i !== s) {
        const h = new Event("input", { bubbles: !0 }), f = new Event("change", { bubbles: !0 });
        d.call(r, i ?? ""), r.dispatchEvent(h), r.dispatchEvent(f);
      }
    }, { flush: "post" }), (i, s) => (C(), z(Ta, Ee({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...i.$attrs
    }, { as: "input" }), null, 16));
  }
}), Ju = Jy, Zy = /* @__PURE__ */ he({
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
    const t = e, n = M(() => typeof t.value == "object" && Array.isArray(t.value) && t.value.length === 0 && t.required), o = M(() => typeof t.value == "string" || typeof t.value == "number" || typeof t.value == "boolean" || t.value === null || t.value === void 0 ? [{
      name: t.name,
      value: t.value
    }] : typeof t.value == "object" && Array.isArray(t.value) ? t.value.flatMap((l, i) => l !== null && typeof l == "object" ? Object.entries(l).map(([s, r]) => ({
      name: `${t.name}[${i}][${s}]`,
      value: r
    })) : {
      name: `${t.name}[${i}]`,
      value: l
    }) : t.value !== null && typeof t.value == "object" && !Array.isArray(t.value) ? Object.entries(t.value).map(([l, i]) => ({
      name: `${t.name}[${l}]`,
      value: i
    })) : []);
    return (l, i) => n.value ? (C(), z(Ju, Ee({ key: e.name }, {
      ...t,
      ...l.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (C(!0), D(fe, { key: 1 }, Ve(o.value, (s) => (C(), z(Ju, Ee({ key: s.name }, { ref_for: !0 }, {
      ...t,
      ...l.$attrs
    }, {
      name: s.name,
      value: s.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), Pa = Zy;
function Oi(e, t, n) {
  return e === void 0 ? !1 : Array.isArray(e) ? e.some((o) => Mo(o, t, n)) : Mo(e, t, n);
}
function Mo(e, t, n) {
  return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? (e == null ? void 0 : e[n]) === (t == null ? void 0 : t[n]) : Kn(e, t);
}
const Qy = /* @__PURE__ */ new Set([
  "[object Object]",
  "[object Array]",
  "[object Map]",
  "[object Set]"
]);
function Ai(e, t, n) {
  if (e === null || typeof e != "object" || t.has(e)) return !0;
  const o = Object.prototype.toString.call(e);
  if (!Qy.has(o) || n && !cn(e)) return !1;
  if (t.add(e), o === "[object Map]") {
    for (const [i, s] of e) if (!Ai(i, t, n) || !Ai(s, t, n)) return !1;
    return !0;
  }
  const l = o === "[object Object]" ? Object.values(e) : e;
  for (const i of l) if (!Ai(i, t, n)) return !1;
  return !0;
}
function Zu(e, t, n) {
  if (e === void 0) return null;
  if (typeof t != "function") {
    if (typeof t == "string") {
      if (typeof e == "string") return n ? `s:${e}` : void 0;
      if (n && e !== null && typeof e == "object" && !cn(e)) return;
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
      return Ai(e, /* @__PURE__ */ new Set(), n) ? `h:${Tr(e)}` : void 0;
    } catch {
      return;
    }
  }
}
var eb = class {
  constructor(e, t) {
    Ht(this, "selector");
    /** `false` while the model holds a value without an exact key. */
    Ht(this, "keyed");
    if (this.model = e, this.by = t, typeof t == "function" || !vt) return;
    const n = this.selector = new Xf(!0);
    Jf(n, () => this.modelKeys(), (l) => {
      this.keyed.value = l !== null;
    });
    const o = n.pending;
    n.pending = () => {
      o(), this.keyed = rt(n.current !== null);
    };
  }
  /** The model's keys, or `null` when one of its values has no exact key. */
  modelKeys() {
    const e = this.model(), t = /* @__PURE__ */ new Set();
    for (const n of Array.isArray(e) ? e : [e]) {
      const o = Zu(n, this.by, !0);
      if (o === void 0) return null;
      o !== null && t.add(o);
    }
    return t;
  }
  /** A reader's hold for `isSelected`; `release()` it when the reader unmounts. */
  createHold() {
    return this.selector && new Zf(this.selector);
  }
  /** Tracked: whether `value` is (part of) the selection, matched with `by`. */
  isSelected(e, t) {
    const n = this.selector;
    if (!n) return Oi(this.model(), e, this.by);
    if (n.init(), !this.keyed.value)
      return t == null || t.release(), Oi(this.model(), e, this.by);
    if ((t == null ? void 0 : t.key) == null && !n.active) return !1;
    const o = Zu(e, this.by, !1);
    return o === null ? (t == null || t.release(), !1) : o === void 0 ? (t == null || t.release(), Oi(this.model(), e, this.by)) : t ? t.read(o) : n.is(o);
  }
};
const tb = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function nb(e, t) {
  return t !== "rtl" ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
function ob(e, t, n) {
  const o = nb(e.key, n);
  if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(o)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(o)))
    return tb[o];
}
const [As, lb] = /* @__PURE__ */ st("ListboxRoot"), [ib, Qf] = /* @__PURE__ */ st("ListboxHighlightScroll");
var sb = /* @__PURE__ */ he({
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
    const o = e, l = n, { multiple: i, max: s, highlightOnHover: r, loop: a, orientation: c, disabled: u, selectionBehavior: d, dir: h } = sn(o), { getItems: f, getItem: p } = cl({ isProvider: !0 }), { handleTypeaheadSearch: y } = ey(), { primitiveElement: w, currentElement: _ } = Jn(), b = Kg(), v = Sa(h), g = ib(null);
    Qf({
      suppressHighlightScroll: V(!1),
      onHighlightScrollRequest: () => {
      }
    });
    const S = ka(_), T = V(), I = V(!1), L = V(!0), x = /* @__PURE__ */ pn(o, "modelValue", l, {
      defaultValue: o.defaultValue ?? (i.value ? [] : void 0),
      passive: o.modelValue === void 0,
      deep: !0
    }), O = new eb(() => x.value, o.by), U = Lf({ modelValue: () => x.value });
    function N(W) {
      return !i.value || !s.value || W.length <= s.value ? !1 : (l("invalid", W[s.value]), !0);
    }
    function K(W) {
      if (o.multiple) {
        const oe = Array.isArray(x.value) ? [...x.value] : [], ue = oe.findIndex((ve) => Mo(ve, W, o.by));
        if (o.selectionBehavior === "toggle" && ue === -1 && N([...oe, W])) return !1;
        I.value = !0, o.selectionBehavior === "toggle" ? (ue === -1 ? oe.push(W) : oe.splice(ue, 1), x.value = oe) : (x.value = [W], T.value = W);
      } else
        I.value = !0, o.selectionBehavior === "toggle" && Mo(x.value, W, o.by) ? x.value = void 0 : x.value = W;
      return setTimeout(() => {
        I.value = !1;
      }, 1), !0;
    }
    const X = V(null), q = Gy(() => X.value), A = V(null), k = V(!1), R = V(!1);
    let J = 0, G;
    const we = /* @__PURE__ */ xi(), _e = /* @__PURE__ */ xi(), Ke = /* @__PURE__ */ xi();
    function Le() {
      return f().map((W) => W.ref);
    }
    function Ae(W, oe = !0, ue) {
      if (!W) return;
      X.value = W;
      const ve = (g == null ? void 0 : g.suppressHighlightScroll.value) ?? !1;
      (ue ?? L.value) && (ve ? X.value.focus({ preventScroll: !0 }) : X.value.focus()), ve ? g == null || g.onHighlightScrollRequest(oe ? () => {
        const Pe = X.value;
        Pe != null && Pe.isConnected && Pe.scrollIntoView({ block: "nearest" });
      } : void 0) : oe && X.value.scrollIntoView({ block: "nearest" });
      const ke = p(W);
      l("highlight", ke);
    }
    function Ge() {
      J++, G = void 0;
    }
    function xe(W) {
      var ut;
      if (J !== W) return;
      const oe = G;
      if (!oe || oe.token !== W) return;
      G = void 0;
      const ue = _.value, ve = Qe(), ke = !ve || ve === document.body || ve === document.documentElement, Pe = !!oe.activeElement && oe.selectedElement.contains(oe.activeElement);
      if (k.value || u.value || !L.value || !(ue != null && ue.isConnected) || !ke || !Pe || oe.selectedElement.isConnected || X.value && X.value !== oe.selectedElement) return;
      const Ne = f(), Be = oe.candidates.findIndex((Ut) => Ut.ref === oe.selectedElement);
      if (Be === -1) return;
      (A.value === oe.selectedElement || !((ut = A.value) != null && ut.isConnected)) && (A.value = null);
      const ht = (Ut) => {
        const wt = Ne.find((Q) => Mo(Q.value, Ut.value, o.by));
        return wt != null && wt.ref.isConnected ? wt : void 0;
      }, jt = [...oe.candidates.slice(Be + 1), ...oe.candidates.slice(0, Be).reverse()];
      let Je;
      for (const Ut of jt) {
        const wt = ht(Ut);
        if (wt) {
          Je = wt;
          break;
        }
      }
      Je && Ae(Je.ref);
    }
    function me(W, oe) {
      const ue = ++J;
      G = void 0;
      const ve = Qe(), ke = !!ve && W.contains(ve), Pe = ke && !k.value && !u.value && L.value && (W != null && W.isConnected) ? f(!0) : [], Ne = ke && Pe.some((ht) => ht.ref === W) ? {
        token: ue,
        selectedElement: W,
        candidates: Pe.map((ht) => ({
          ref: ht.ref,
          value: ht.value
        })),
        activeElement: ve
      } : void 0;
      if (!oe()) {
        J === ue && (G = void 0, Ae(W));
        return;
      }
      if (J !== ue) return;
      const Be = Qe() !== ve;
      Be || Ae(W), Ne && !Be && J === ue && (G = Ne, We(() => xe(ue)));
    }
    function Ie(W, oe = {}) {
      const ue = oe.focus === !1 ? !1 : void 0;
      if (k.value) Ke.trigger({
        value: W,
        focus: ue
      });
      else {
        const ve = f().find((ke) => Mo(ke.value, W, o.by));
        ve && Ae(ve.ref, !0, ue);
      }
    }
    function at(W) {
      if (X.value && X.value.isConnected) {
        if (W.ctrlKey || W.metaKey || W.altKey) return;
        W.preventDefault(), W.stopPropagation(), R.value || X.value.click();
      }
    }
    function $e(W) {
      if (L.value) {
        if (I.value = !0, k.value) _e.trigger(W);
        else {
          const oe = W.altKey || W.ctrlKey || W.metaKey;
          if (oe && W.key === "a" && i.value) {
            const ue = f(), ve = ue.map((Pe) => Pe.value);
            W.preventDefault(), N(ve) || (x.value = [...ve]);
            const ke = ue.at(-1);
            ke && Ae(ke.ref);
          } else if (!oe && W.key.length === 1) {
            const ue = y(W.key, f());
            ue && Ae(ue);
          }
        }
        setTimeout(() => {
          I.value = !1;
        }, 1);
      }
    }
    function qe() {
      R.value = !0;
    }
    function E() {
      We(() => {
        R.value = !1;
      });
    }
    function P() {
      We(() => {
        const W = new KeyboardEvent("keydown", { key: "PageUp" });
        ce(W);
      });
    }
    function H(W) {
      Ge();
      const oe = X.value;
      oe != null && oe.isConnected && (A.value = oe), X.value = null, l("leave", W);
    }
    async function ie(W) {
      const oe = W.relatedTarget || W.target;
      await We();
      const ue = _.value;
      X.value && ue && !ue.contains(oe) && !ue.contains(Qe()) && H(W);
    }
    function ee(W) {
      var ue, ve;
      Ge();
      const oe = new CustomEvent("listbox.entryFocus", {
        bubbles: !1,
        cancelable: !0
      });
      if ((ue = W.currentTarget) == null || ue.dispatchEvent(oe), l("entryFocus", oe), !oe.defaultPrevented)
        if (A.value) Ae(A.value);
        else {
          const ke = (ve = Le()) == null ? void 0 : ve[0];
          Ae(ke);
        }
    }
    function ne(W) {
      const oe = f(!0).map((Pe) => Pe.ref), ue = W === "next" ? oe.at(-1) : oe[0];
      if (!ue) return !1;
      const ve = Number(ue.getAttribute("aria-posinset")), ke = Number(ue.getAttribute("aria-setsize"));
      return W === "next" ? ve === ke : ve === 1;
    }
    function ce(W) {
      const oe = ob(W, c.value, v.value);
      if (!oe) return;
      let ue = Le();
      if (X.value) {
        if (oe === "last") ue.reverse();
        else if (oe === "prev" || oe === "next") {
          oe === "prev" && ue.reverse();
          const ve = ue.indexOf(X.value), ke = a.value && ve === ue.length - 1;
          if (ke && k.value) {
            if (ne(oe)) {
              const Pe = oe === "next" ? b.HOME : b.END;
              return _e.trigger(new KeyboardEvent("keydown", {
                key: Pe,
                shiftKey: W.shiftKey
              }));
            }
            ue = [];
          } else ue = ke ? ue.slice(0, 1) : ue.slice(ve + 1);
        }
        ae(W, ue[0]);
      }
      if (ue.length) {
        const ve = !X.value && oe === "prev" ? ue.length - 1 : 0;
        Ae(ue[ve]);
      }
      if (k.value) return _e.trigger(W);
    }
    function ae(W, oe) {
      var ve, ke, Pe;
      if (!(k.value || o.selectionBehavior !== "replace" || !i.value || !Array.isArray(x.value) || (W.altKey || W.ctrlKey || W.metaKey) && !W.shiftKey) && W.shiftKey) {
        const Ne = f().filter((jt) => jt.ref.dataset.disabled !== "");
        let Be = (ve = Ne.find((jt) => jt.ref === oe)) == null ? void 0 : ve.value;
        if (W.key === b.END ? Be = (ke = Ne.at(-1)) == null ? void 0 : ke.value : W.key === b.HOME && (Be = (Pe = Ne[0]) == null ? void 0 : Pe.value), Be === void 0 || T.value === void 0) return;
        const ht = Wm(Ne.map((jt) => jt.value), T.value, Be);
        N(ht) || (x.value = ht);
      }
    }
    function re(W, oe = !0) {
      return le(W, oe, !1);
    }
    async function le(W, oe, ue, ve) {
      if (vt && (await We(), !(ve != null && ve())))
        if (k.value) we.trigger({
          event: W,
          scroll: oe,
          keepFocus: ue,
          isStale: ve
        });
        else {
          const ke = Le(), Pe = ke.find((Be) => Be.dataset.state === "checked"), Ne = oe ? void 0 : !1;
          Pe ? Ae(Pe, oe, Ne) : ke.length && Ae(ke[0], oe, Ne);
        }
    }
    let Ce = !1, pe = 0;
    de(x, () => {
      var W;
      if (!I.value) {
        const oe = Ce;
        Ce = !0;
        const ue = oe && !!o.keepFocusOnValueChange && !((W = _.value) != null && W.contains(Qe())), ve = o.keepFocusOnValueChange ? ++pe : void 0, ke = ve === void 0 ? void 0 : () => ve !== pe;
        We(() => {
          ke != null && ke() || le(void 0, oe && !ue, ue, ke);
        });
      }
    }, {
      immediate: !0,
      deep: !0
    }), t({
      highlightedElement: X,
      highlightItem: Ie,
      highlightFirstItem: P,
      highlightSelected: re,
      getItems: f
    });
    const ye = lb({
      modelValue: x,
      onValueChange: K,
      onSelection: me,
      multiple: i,
      max: s,
      exceedsMax: N,
      orientation: c,
      dir: v,
      disabled: u,
      highlightOnHover: r,
      loop: a,
      highlightedElement: X,
      highlight: q,
      selection: O,
      isVirtual: k,
      virtualFocusHook: we,
      virtualKeydownHook: _e,
      virtualHighlightHook: Ke,
      by: o.by,
      firstValue: T,
      selectionBehavior: d,
      focusable: L,
      onLeave: H,
      onEnter: ee,
      changeHighlight: Ae,
      onKeydownEnter: at,
      onKeydownNavigation: ce,
      onKeydownTypeAhead: $e,
      onCompositionStart: qe,
      onCompositionEnd: E,
      highlightFirstItem: P
    });
    return al("listbox", ye, o, _), (W, oe) => (C(), z(m(Te), {
      ref_key: "primitiveElement",
      ref: w,
      as: e.as,
      "as-child": e.asChild,
      dir: m(v),
      "data-disabled": m(u) ? "" : void 0,
      onPointerleave: H,
      onFocusout: ie
    }, {
      default: $(() => [se(W.$slots, "default", Pn($n(m(U)()))), m(S) && e.name ? (C(), z(m(Pa), {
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
      ])) : te("v-if", !0)]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "dir",
      "data-disabled"
    ]));
  }
}), rb = sb, ab = /* @__PURE__ */ he({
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
    const { CollectionSlot: t } = cl(), n = As(), o = mf(!1, 10), l = M(() => n.focusable.value && !n.highlightedElement.value ? "0" : "-1");
    return (i, s) => (C(), z(m(t), null, {
      default: $(() => [j(m(Te), {
        role: "listbox",
        as: e.as,
        "as-child": e.asChild,
        tabindex: l.value,
        "aria-orientation": m(n).orientation.value,
        "aria-multiselectable": !!m(n).multiple.value,
        "data-orientation": m(n).orientation.value,
        onMousedown: s[0] || (s[0] = tt((r) => o.value = !0, ["left"])),
        onFocus: s[1] || (s[1] = (r) => {
          m(o) || m(n).onEnter(r);
        }),
        onKeydown: [
          s[2] || (s[2] = pt((r) => {
            m(n).orientation.value === "vertical" && (r.key === "ArrowLeft" || r.key === "ArrowRight") || m(n).orientation.value === "horizontal" && (r.key === "ArrowUp" || r.key === "ArrowDown") || (r.preventDefault(), m(n).focusable.value && m(n).onKeydownNavigation(r));
          }, [
            "down",
            "up",
            "left",
            "right",
            "home",
            "end"
          ])),
          pt(m(n).onKeydownEnter, ["enter"]),
          m(n).onKeydownTypeAhead
        ]
      }, {
        default: $(() => [se(i.$slots, "default")]),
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
}), ub = ab, cb = /* @__PURE__ */ he({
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
    const n = e, l = /* @__PURE__ */ pn(n, "modelValue", t, {
      defaultValue: "",
      passive: n.modelValue === void 0
    }), i = As(), { primitiveElement: s, currentElement: r } = Jn(), a = M(() => n.disabled || i.disabled.value || !1), c = V();
    ma(() => {
      var v;
      return c.value = (v = i.highlightedElement.value) == null ? void 0 : v.id;
    }), Ue(() => {
      i.focusable.value = !1, setTimeout(() => {
        var v;
        n.autoFocus && ((v = r.value) == null || v.focus());
      }, 1);
    }), bt(() => {
      i.focusable.value = !0;
    });
    const { isComposing: u, shouldDeferInput: d, handleCompositionStart: h, handleCompositionUpdate: f, handleCompositionEnd: p } = xf((v) => {
      l.value = v.target.value, i.onCompositionEnd(), i.highlightFirstItem();
    });
    function y() {
      i.onCompositionStart(), h();
    }
    function w(v) {
      d.value || (l.value = v.target.value, i.highlightFirstItem());
    }
    function _(v) {
      u.value || (v.preventDefault(), i.onKeydownNavigation(v));
    }
    function b(v) {
      u.value || i.onKeydownEnter(v);
    }
    return (v, g) => (C(), z(m(Te), {
      ref_key: "primitiveElement",
      ref: s,
      as: e.as,
      "as-child": e.asChild,
      value: m(l),
      disabled: a.value ? "" : void 0,
      "data-disabled": a.value ? "" : void 0,
      "aria-disabled": a.value ?? void 0,
      "aria-activedescendant": c.value,
      type: "text",
      onKeydown: [pt(_, [
        "down",
        "up",
        "home",
        "end"
      ]), pt(b, ["enter"])],
      onInput: w,
      onCompositionstart: y,
      onCompositionupdate: m(f),
      onCompositionend: m(p)
    }, {
      default: $(() => [se(v.$slots, "default", { modelValue: m(l) })]),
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
}), db = cb;
const [uE, fb] = /* @__PURE__ */ st("ListboxGroup");
var pb = /* @__PURE__ */ he({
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
    const t = e, n = fb({ id: An(void 0, "reka-listbox-group") });
    return (o, l) => (C(), z(m(Te), Ee({ role: "group" }, t, { "aria-labelledby": m(n).id }), {
      default: $(() => [se(o.$slots, "default")]),
      _: 3
    }, 16, ["aria-labelledby"]));
  }
}), vb = pb;
const hb = "listbox.select", [mb, gb] = /* @__PURE__ */ st("ListboxItem");
var yb = /* @__PURE__ */ he({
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
    const n = e, o = t, l = An(void 0, "reka-listbox-item"), { CollectionItem: i } = cl(), { forwardRef: s, currentElement: r } = Re(), a = As();
    Of(a, n, r);
    const c = M(a.highlight ? Yy(a.highlight, () => r.value) : () => r.value != null && r.value === a.highlightedElement.value), u = a.selection, d = u == null ? void 0 : u.createHold();
    d && xo(() => d.release());
    const h = M(() => u ? u.isSelected(n.value, d) : Oi(a.modelValue.value, n.value, a.by)), f = M(() => a.disabled.value || n.disabled);
    Ot(() => {
      !a.isVirtual.value && a.highlightedElement.value === r.value && (a.highlightedElement.value = null);
    });
    async function p(w) {
      if (o("select", w), w != null && w.defaultPrevented) return;
      const _ = r.value;
      _ && !f.value && w && a.onSelection(_, () => a.onValueChange(n.value));
    }
    function y(w) {
      const _ = {
        originalEvent: w,
        value: n.value
      };
      Ca(hb, p, _);
    }
    return gb({ isSelected: h }), (w, _) => (C(), z(m(i), { value: e.value }, {
      default: $(() => [Es([
        c.value,
        h.value,
        f.value,
        m(a).focusable.value,
        ...Object.entries(w.$attrs).flat()
      ], () => j(m(Te), Ee({ id: m(l) }, w.$attrs, {
        ref: m(s),
        role: "option",
        tabindex: m(a).focusable.value ? c.value ? "0" : "-1" : -1,
        "aria-selected": h.value,
        "aria-disabled": f.value || void 0,
        as: e.as,
        "as-child": e.asChild,
        disabled: f.value ? "" : void 0,
        "data-disabled": f.value ? "" : void 0,
        "data-highlighted": c.value ? "" : void 0,
        "data-state": h.value ? "checked" : "unchecked",
        onClick: y,
        onKeydown: pt(tt(y, ["prevent"]), ["space"]),
        onPointermove: _[0] || (_[0] = () => {
          m(a).highlightedElement.value !== m(r) && m(a).highlightOnHover.value && m(a).changeHighlight(m(r), !1, !1);
        })
      }), {
        default: $(() => [se(w.$slots, "default", { selected: h.value })]),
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
}), bb = yb, wb = /* @__PURE__ */ he({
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
    const { forwardRef: t } = Re(), n = mb();
    return (o, l) => (C(), z(m(ul), { present: e.forceMount || m(n).isSelected.value }, {
      default: $(() => [j(m(Te), {
        ref: m(t),
        "aria-hidden": "true",
        "data-state": m(n).isSelected.value ? "checked" : "unchecked",
        as: e.as,
        "as-child": e.asChild
      }, {
        default: $(() => [se(o.$slots, "default")]),
        _: 3
      }, 8, [
        "data-state",
        "as",
        "as-child"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), _b = wb;
const ep = /* @__PURE__ */ st("PopperRoot"), Qu = /* @__PURE__ */ new Map();
function tp(e) {
  let t = Qu.get(e);
  return t || (t = /* @__PURE__ */ st(`PopperRoot (${e})`), Qu.set(e, t)), t;
}
function np(e) {
  return (e ? tp(e) : ep)[0]();
}
function Cb(e, t) {
  ep[1](e), t && tp(t)[1](e);
}
var xb = /* @__PURE__ */ he({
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
    const t = e, { forwardRef: n, currentElement: o } = Re(), l = np(t.scope);
    return _s(() => {
      l.onAnchorChange(t.reference ?? o.value);
    }), (i, s) => (C(), z(m(Te), {
      ref: m(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: $(() => [se(i.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), Eb = xb;
const [cE, Sb] = /* @__PURE__ */ st("PopperContent");
function kb(e) {
  return e !== null;
}
function Ob(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var _, b, v;
      const { placement: n, rects: o, middlewareData: l } = t, s = ((_ = l.arrow) == null ? void 0 : _.centerOffset) !== 0, r = s ? 0 : e.arrowWidth, a = s ? 0 : e.arrowHeight, [c, u] = Lr(n), d = {
        start: e.dir === "rtl" ? "100%" : "0%",
        center: "50%",
        end: e.dir === "rtl" ? "0%" : "100%"
      }[u], h = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[u], f = (((b = l.arrow) == null ? void 0 : b.x) ?? 0) + r / 2, p = (((v = l.arrow) == null ? void 0 : v.y) ?? 0) + a / 2;
      let y = "", w = "";
      return c === "bottom" ? (y = s ? d : `${f}px`, w = `${-a}px`) : c === "top" ? (y = s ? d : `${f}px`, w = `${o.floating.height + a}px`) : c === "right" ? (y = `${-a}px`, w = s ? h : `${p}px`) : c === "left" && (y = `${o.floating.width + a}px`, w = s ? h : `${p}px`), { data: {
        x: y,
        y: w
      } };
    }
  };
}
function Lr(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const Ab = ["top", "right", "bottom", "left"], yo = Math.min, Wn = Math.max, Zi = Math.round, fi = Math.floor, zn = (e) => ({
  x: e,
  y: e
}), Tb = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Ra(e, t, n) {
  return Wn(e, yo(t, n));
}
function Tn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function bo(e) {
  return e.split("-")[0];
}
function dl(e) {
  return e.split("-")[1];
}
function Ia(e) {
  return e === "x" ? "y" : "x";
}
function Qi(e) {
  return e === "y" ? "height" : "width";
}
function en(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function $a(e) {
  return Ia(en(e));
}
function Pb(e, t, n) {
  n === void 0 && (n = !1);
  const o = dl(e), l = $a(e), i = Qi(l);
  let s = l === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (s = es(s)), [s, es(s)];
}
function Rb(e) {
  const t = es(e);
  return [qr(e), t, qr(t)];
}
function qr(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function Ib(e, t, n) {
  return en(e) === "y" ? t !== !!n ? ["left", "right"] : ["right", "left"] : t ? ["top", "bottom"] : ["bottom", "top"];
}
function $b(e, t, n, o) {
  const l = dl(e);
  let i = Ib(e, n === "start", o);
  return l && (i = i.map((s) => s + "-" + l), t && (i = i.concat(i.map(qr)))), i;
}
function es(e) {
  const t = bo(e);
  return Tb[t] + e.slice(t.length);
}
function Fb(e) {
  var t, n, o, l;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (l = e.left) != null ? l : 0
  };
}
function op(e) {
  return typeof e != "number" ? Fb(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function ts(e) {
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
function ec(e, t, n) {
  let {
    reference: o,
    floating: l
  } = e;
  const i = en(t), s = $a(t), r = Qi(i), a = Qi(s), c = bo(t), u = dl(t), d = o[a] / 2 - l[a] / 2;
  return {
    [i]: c === "top" || c === "left" ? o[i] - l[r] : o[i] + o[r],
    [s]: o[s] + o[a] / 2 - l[a] / 2 + (u ? d * (u === "end" ? 1 : -1) * (n && i === "y" ? -1 : 1) : 0)
  };
}
async function Mb(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: o,
    y: l,
    platform: i,
    rects: s,
    elements: r,
    strategy: a
  } = e, {
    boundary: c = "clippingAncestors",
    rootBoundary: u = "viewport",
    elementContext: d = "floating",
    altBoundary: h = !1,
    padding: f = 0
  } = Tn(t, e), p = op(f), w = r[h ? d === "floating" ? "reference" : "floating" : d], _ = ts(await i.getClippingRect({
    element: (n = await (i.isElement == null ? void 0 : i.isElement(w))) == null || n ? w : w.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(r.floating)),
    boundary: c,
    rootBoundary: u,
    strategy: a
  })), b = d === "floating" ? {
    x: o,
    y: l,
    width: s.floating.width,
    height: s.floating.height
  } : s.reference, v = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(r.floating)), g = ts(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: r,
    rect: b,
    offsetParent: v,
    strategy: a
  }) : b), S = b.width ? g.width / b.width : 0, T = b.height ? g.height / b.height : 0, I = await (i.isElement == null ? void 0 : i.isElement(v)) && await (i.getScale == null ? void 0 : i.getScale(v)) || {
    x: S || T || 1,
    y: T || S || 1
  };
  return {
    top: (_.top - g.top + p.top) / I.y,
    bottom: (g.bottom - _.bottom + p.bottom) / I.y,
    left: (_.left - g.left + p.left) / I.x,
    right: (g.right - _.right + p.right) / I.x
  };
}
const Db = 50, Lb = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: l = "absolute",
    middleware: i = [],
    platform: s
  } = n, r = s.detectOverflow ? s : {
    ...s,
    detectOverflow: Mb
  }, a = await (s.isRTL == null ? void 0 : s.isRTL(t));
  let c = await s.getElementRects({
    reference: e,
    floating: t,
    strategy: l
  }), {
    x: u,
    y: d
  } = ec(c, o, a), h = o, f = 0;
  const p = {};
  for (let y = 0; y < i.length; y++) {
    const w = i[y];
    if (!w)
      continue;
    const {
      name: _,
      fn: b
    } = w, {
      x: v,
      y: g,
      data: S,
      reset: T
    } = await b({
      x: u,
      y: d,
      initialPlacement: o,
      placement: h,
      strategy: l,
      middlewareData: p,
      rects: c,
      platform: r,
      elements: {
        reference: e,
        floating: t
      }
    });
    u = v ?? u, d = g ?? d, p[_] = {
      ...p[_],
      ...S
    }, T && f < Db && (f++, typeof T == "object" && (T.placement && (h = T.placement), T.rects && (c = T.rects === !0 ? await s.getElementRects({
      reference: e,
      floating: t,
      strategy: l
    }) : T.rects), {
      x: u,
      y: d
    } = ec(c, h, a)), y = -1);
  }
  return {
    x: u,
    y: d,
    placement: h,
    strategy: l,
    middlewareData: p
  };
}, qb = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      placement: n,
      rects: o,
      platform: l,
      elements: i,
      middlewareData: s
    } = t, {
      element: r,
      padding: a = 0
    } = Tn(e, t) || {};
    if (r == null)
      return {};
    const c = op(a), u = $a(n), d = Qi(u), h = await l.getDimensions(r), f = u === "y", p = f ? "top" : "left", y = f ? "bottom" : "right", w = f ? "clientHeight" : "clientWidth", _ = o.reference[d] + o.reference[u] - t[u] - o.floating[d], b = t[u] - o.reference[u], v = await (l.getOffsetParent == null ? void 0 : l.getOffsetParent(r));
    let g = v ? v[w] : 0;
    (!g || !await (l.isElement == null ? void 0 : l.isElement(v))) && (g = i.floating[w] || o.floating[d]);
    const S = _ / 2 - b / 2, T = g / 2 - h[d] / 2 - 1, I = yo(c[p], T), L = yo(c[y], T), x = g - h[d] - L, O = g / 2 - h[d] / 2 + S, U = Ra(I, O, x), N = !s.arrow && dl(n) != null && O !== U && o.reference[d] / 2 - (O < I ? I : L) - h[d] / 2 < 0, K = N ? O < I ? O - I : O - x : 0;
    return {
      [u]: t[u] + K,
      data: {
        [u]: U,
        centerOffset: O - U - K,
        ...N && {
          alignmentOffset: K
        }
      },
      reset: N
    };
  }
}), Nb = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, o;
      const {
        placement: l,
        middlewareData: i,
        rects: s,
        initialPlacement: r,
        platform: a,
        elements: c
      } = t, {
        mainAxis: u = !0,
        crossAxis: d = !0,
        fallbackPlacements: h,
        fallbackStrategy: f = "bestFit",
        fallbackAxisSideDirection: p = "none",
        flipAlignment: y = !0,
        ...w
      } = Tn(e, t);
      if ((n = i.arrow) != null && n.alignmentOffset)
        return {};
      const _ = bo(l), b = en(r), v = bo(r) === r, g = await (a.isRTL == null ? void 0 : a.isRTL(c.floating)), S = h || (v || !y ? [es(r)] : Rb(r)), T = p !== "none";
      !h && T && S.push(...$b(r, y, p, g));
      const I = [r, ...S], L = await a.detectOverflow(t, w), x = [];
      let O = ((o = i.flip) == null ? void 0 : o.overflows) || [];
      if (u && x.push(L[_]), d) {
        const X = Pb(l, s, g);
        x.push(L[X[0]], L[X[1]]);
      }
      if (O = [...O, {
        placement: l,
        overflows: x
      }], !x.every((X) => X <= 0)) {
        var U, N;
        const X = (((U = i.flip) == null ? void 0 : U.index) || 0) + 1, q = I[X];
        if (q && (!(d === "alignment" ? b !== en(q) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        O.every((R) => en(R.placement) === b ? R.overflows[0] > 0 : !0)))
          return {
            data: {
              index: X,
              overflows: O
            },
            reset: {
              placement: q
            }
          };
        let A = (N = O.filter((k) => k.overflows[0] <= 0).sort((k, R) => k.overflows[1] - R.overflows[1])[0]) == null ? void 0 : N.placement;
        if (!A)
          if (f === "bestFit") {
            var K;
            A = (K = O.filter((k) => {
              const R = en(k.placement);
              return !T || R === b || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              R === "y";
            }).map((k) => [k.placement, k.overflows.reduce((R, J) => R + (J > 0 ? J : 0), 0)]).sort((k, R) => k[1] - R[1])[0]) == null ? void 0 : K[0];
          } else f === "initialPlacement" && (A = r);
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
function Vb(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function Bb(e) {
  return Ab.some((t) => e[t] >= 0);
}
const jb = function(e) {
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
      } = Tn(e, t), s = l === "escaped", r = await o.detectOverflow(t, {
        ...i,
        ...s ? {
          altBoundary: !0
        } : {
          elementContext: "reference"
        }
      }), a = Vb(r, s ? n.floating : n.reference);
      return {
        data: {
          [l + "Offsets"]: a,
          [l]: Bb(a)
        }
      };
    }
  };
}, lp = /* @__PURE__ */ new Set(["left", "top"]);
async function Ub(e, t) {
  const {
    placement: n,
    platform: o,
    elements: l
  } = e, i = await (o.isRTL == null ? void 0 : o.isRTL(l.floating)), s = bo(n), r = dl(n), a = en(n) === "y", c = lp.has(s) ? -1 : 1, u = i && a ? -1 : 1, d = Tn(t, e);
  let h, f = 0, p;
  return typeof d == "number" ? h = d : (h = d.mainAxis || 0, f = d.crossAxis || 0, p = d.alignmentAxis), r && typeof p == "number" && (f = r === "end" ? p * -1 : p), a ? {
    x: f * u,
    y: h * c
  } : {
    x: h * c,
    y: f * u
  };
}
const Hb = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, o;
      const {
        x: l,
        y: i,
        placement: s,
        middlewareData: r
      } = t, a = await Ub(t, e);
      return s === ((n = r.offset) == null ? void 0 : n.placement) && (o = r.arrow) != null && o.alignmentOffset ? {} : {
        x: l + a.x,
        y: i + a.y,
        data: {
          ...a,
          placement: s
        }
      };
    }
  };
}, Kb = function(e) {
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
        mainAxis: s = !0,
        crossAxis: r = !1,
        limiter: a = {
          fn: (_) => {
            let {
              x: b,
              y: v
            } = _;
            return {
              x: b,
              y: v
            };
          }
        },
        ...c
      } = Tn(e, t), u = await i.detectOverflow(t, c), d = en(l), h = Ia(d);
      let f = t[h], p = t[d];
      const y = (_, b) => Ra(b + u[_ === "y" ? "top" : "left"], b, b - u[_ === "y" ? "bottom" : "right"]);
      s && (f = y(h, f)), r && (p = y(d, p));
      const w = a.fn({
        ...t,
        [h]: f,
        [d]: p
      });
      return {
        ...w,
        data: {
          x: w.x - n,
          y: w.y - o,
          enabled: {
            [h]: s,
            [d]: r
          }
        }
      };
    }
  };
}, Wb = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      const {
        placement: n,
        rects: o,
        middlewareData: l
      } = t, {
        offset: i = 0,
        mainAxis: s = !0,
        crossAxis: r = !0
      } = Tn(e, t), a = en(n), c = Ia(a);
      let u = t[c], d = t[a];
      const h = Tn(i, t), {
        mainAxis: f = 0,
        crossAxis: p = 0
      } = typeof h == "number" ? {
        mainAxis: h
      } : h;
      if (s) {
        const w = c === "y" ? "height" : "width", _ = o.reference[c] - o.floating[w] + f, b = o.reference[c] + o.reference[w] - f;
        u < _ ? u = _ : u > b && (u = b);
      }
      if (r) {
        var y;
        const w = c === "y" ? "width" : "height", _ = lp.has(bo(n)), b = ((y = l.offset) == null ? void 0 : y[a]) || 0, v = o.reference[a] - o.floating[w] + (_ ? b : p), g = o.reference[a] + o.reference[w] + (_ ? -p : b);
        d < v ? d = v : d > g && (d = g);
      }
      return {
        [c]: u,
        [a]: d
      };
    }
  };
}, zb = function(e) {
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
        apply: s = () => {
        },
        ...r
      } = Tn(e, t), a = await l.detectOverflow(t, r), c = bo(n), u = dl(n), d = en(n) === "y", {
        width: h,
        height: f
      } = o.floating;
      let p, y;
      d ? (p = c, y = u === (await (l.isRTL == null ? void 0 : l.isRTL(i.floating)) ? "start" : "end") ? "left" : "right") : (y = c, p = u === "end" ? "top" : "bottom");
      const w = f - a.top - a.bottom, _ = h - a.left - a.right, b = yo(f - a[p], w), v = yo(h - a[y], _), g = t.middlewareData.shift, S = !g;
      let T = b, I = v;
      g != null && g.enabled.x && (I = _), g != null && g.enabled.y && (T = w), S && !u && (d ? I = h - 2 * Wn(a.left, a.right) : T = f - 2 * Wn(a.top, a.bottom)), await s({
        ...t,
        availableWidth: I,
        availableHeight: T
      });
      const L = await l.getDimensions(i.floating);
      return h !== L.width || f !== L.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Ts() {
  return typeof window < "u";
}
function fl(e) {
  return Fa(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Lt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function vn(e) {
  var t;
  return (t = (Fa(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function Fa(e) {
  return Ts() ? e instanceof Node || e instanceof Lt(e).Node : !1;
}
function Jt(e) {
  return Ts() ? e instanceof Element || e instanceof Lt(e).Element : !1;
}
function Qn(e) {
  return Ts() ? e instanceof HTMLElement || e instanceof Lt(e).HTMLElement : !1;
}
function tc(e) {
  return !Ts() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Lt(e).ShadowRoot;
}
function Ps(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: l
  } = ln(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && l !== "inline" && l !== "contents";
}
function Gb(e) {
  return /^(table|td|th)$/.test(fl(e));
}
const er = [":popover-open", ":modal"];
function Rs(e) {
  if (typeof e.matches != "function")
    return !1;
  for (let t = 0; t < er.length; )
    try {
      if (e.matches(er[t]))
        return !0;
      t++;
    } catch {
      er.splice(t, 1);
    }
  return !1;
}
const Yb = /transform|translate|scale|rotate|perspective|filter/, Xb = /paint|layout|strict|content/, lo = (e) => !!e && e !== "none";
let tr;
function Ma(e) {
  const t = Jt(e) ? ln(e) : e;
  return lo(t.transform) || lo(t.translate) || lo(t.scale) || lo(t.rotate) || lo(t.perspective) || !Da() && (lo(t.backdropFilter) || lo(t.filter)) || Yb.test(t.willChange || "") || Xb.test(t.contain || "");
}
function Jb(e) {
  let t = wo(e);
  for (; Qn(t) && !Qo(t); ) {
    if (Ma(t))
      return t;
    if (Rs(t))
      return null;
    t = wo(t);
  }
  return null;
}
function Da() {
  return tr == null && (tr = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), tr;
}
function Qo(e) {
  return /^(html|body|#document)$/.test(fl(e));
}
function ln(e) {
  return Lt(e).getComputedStyle(e);
}
function La(e) {
  return Jt(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function wo(e) {
  if (fl(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    tc(e) && e.host || // Fallback.
    vn(e)
  );
  return tc(t) ? t.host : t;
}
function ip(e) {
  const t = wo(e);
  return Qo(t) ? (e.ownerDocument || e).body || vn(e) : Qn(t) && Ps(t) ? t : ip(t);
}
function el(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const l = ip(e), i = l === ((o = e.ownerDocument) == null ? void 0 : o.body) || l === vn(e), s = Lt(l);
  if (i) {
    const r = Nr(s);
    return t.concat(
      s,
      s.visualViewport || [],
      // A template content document has neither a body nor a document element.
      l && Ps(l) ? l : [],
      r && n ? el(r) : []
    );
  } else
    return t.concat(l, el(l, [], n));
}
function Nr(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function sp(e) {
  const t = ln(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const l = Qn(e), i = l ? e.offsetWidth : n, s = l ? e.offsetHeight : o, r = Zi(n) !== i || Zi(o) !== s;
  return r && (n = i, o = s), {
    width: n,
    height: o,
    $: r
  };
}
function qa(e) {
  return Jt(e) ? e : e.contextElement;
}
function Nl(e) {
  const t = qa(e);
  if (!Qn(t))
    return zn(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: l,
    $: i
  } = sp(t), s = (i ? Zi(n.width) : n.width) / o, r = (i ? Zi(n.height) : n.height) / l;
  return {
    x: s && Number.isFinite(s) ? s : 1,
    y: r && Number.isFinite(r) ? r : 1
  };
}
const Zb = /* @__PURE__ */ zn(0);
function rp(e) {
  const t = Lt(e);
  return !Da() || !t.visualViewport ? Zb : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function Qb(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === Lt(e);
}
function Vl(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const l = e.getBoundingClientRect(), i = qa(e), s = t && (!o || Jt(o)) ? Nl(o || e) : zn(1), r = Qb(i, n, o) ? rp(i) : zn(0);
  let a = (l.left + r.x) / s.x, c = (l.top + r.y) / s.y, u = l.width / s.x, d = l.height / s.y;
  if (i && o) {
    const h = Lt(i), f = Jt(o) ? Lt(o) : o;
    let p = h, y = Nr(p);
    for (; y && f !== p; ) {
      const w = Nl(y), _ = y.getBoundingClientRect(), b = ln(y), v = _.left + (y.clientLeft + parseFloat(b.paddingLeft)) * w.x, g = _.top + (y.clientTop + parseFloat(b.paddingTop)) * w.y;
      a *= w.x, c *= w.y, u *= w.x, d *= w.y, a += v, c += g, p = Lt(y), y = Nr(p);
    }
  }
  return ts({
    width: u,
    height: d,
    x: a,
    y: c
  });
}
function ns(e) {
  return e.currentCSSZoom || 1;
}
function Is(e, t) {
  return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function ap(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - Is(e, n), l = n.top + t.scrollTop;
  return {
    x: o,
    y: l
  };
}
function e0(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: l
  } = e;
  const i = l === "fixed", s = vn(o);
  if (o === s)
    return n;
  let r = {
    scrollLeft: 0,
    scrollTop: 0
  }, a = zn(1), c = 0, u = 0;
  const d = Qn(o);
  if ((d || !i) && ((fl(o) !== "body" || Ps(s)) && (r = La(o)), d)) {
    const f = Vl(o);
    a = Nl(o), c = f.x + o.clientLeft * a.x, u = f.y + o.clientTop * a.y;
  }
  const h = !d && !i ? ap(s, r) : zn(0);
  return !Jt(o) && t && (a = zn(ns(t.floating))), {
    width: n.width * a.x,
    height: n.height * a.y,
    x: n.x * a.x - r.scrollLeft * (d ? a.x : 1) + c + h.x,
    y: n.y * a.y - r.scrollTop * (d ? a.y : 1) + u + h.y
  };
}
function t0(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function n0(e) {
  const t = La(e), n = e.ownerDocument.body || e, o = Wn(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), l = Wn(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let i = -t.scrollLeft + Is(e);
  const s = -t.scrollTop;
  return ln(n).direction === "rtl" && (i += Wn(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: l,
    x: i,
    y: s
  };
}
const o0 = 25;
function l0(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", l = Lt(e), i = vn(e), s = l.visualViewport;
  let r = i.clientWidth, a = i.clientHeight, c = 0, u = 0;
  if (s) {
    const p = !Da() || t === "fixed";
    o ? p || (c = -s.offsetLeft, u = -s.offsetTop) : (r = s.width, a = s.height, p && (c = s.offsetLeft, u = s.offsetTop));
  }
  const d = i.getBoundingClientRect(), h = Is(i, d), f = l.document.compatMode === "BackCompat" ? r - i.clientWidth : i.clientWidth - i.offsetWidth * ns(i);
  if (h <= 0 && f > 0 && f / ns(i.ownerDocument.body || i) <= o0) {
    const p = ln(i).scrollbarGutter;
    p && p !== "auto" && (r -= f);
  }
  return {
    width: r,
    height: a,
    x: c,
    y: u
  };
}
function i0(e, t) {
  const n = Vl(e, !0, t === "fixed"), o = n.top + e.clientTop, l = n.left + e.clientLeft, i = Nl(e), s = e.clientWidth * i.x, r = e.clientHeight * i.y, a = l * i.x, c = o * i.y;
  return {
    width: s,
    height: r,
    x: a,
    y: c
  };
}
function nc(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = l0(e, n, t);
  else if (t === "document")
    o = n0(vn(e));
  else if (Jt(t))
    o = i0(t, n);
  else {
    const l = rp(e);
    o = {
      x: t.x - l.x,
      y: t.y - l.y,
      width: t.width,
      height: t.height
    };
  }
  return ts(o);
}
function s0(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = el(e, [], !1).filter((r) => Jt(r) && !Qo(r)), l = null;
  const i = ln(e).position === "fixed";
  let s = i ? wo(e) : e;
  for (; Jt(s) && !Qo(s); ) {
    const r = ln(s), a = Ma(s), c = l ? l.position : i ? "fixed" : "";
    if (!a && (c === "fixed" || c === "absolute" && r.position === "static") ? o = o.filter((d) => d !== s) : l = r, Rs(s)) {
      const d = el(s, [], !1);
      o = o.filter((h) => !d.includes(h));
      break;
    }
    s = wo(s);
  }
  return t.set(e, o), o;
}
function r0(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: l
  } = e;
  const s = [...n === "clippingAncestors" ? Rs(t) ? [] : s0(t, this._c) : [].concat(n), o], r = nc(t, s[0], l);
  let a = r.top, c = r.right, u = r.bottom, d = r.left;
  for (let h = 1; h < s.length; h++) {
    const f = nc(t, s[h], l);
    a = Wn(f.top, a), c = yo(f.right, c), u = yo(f.bottom, u), d = Wn(f.left, d);
  }
  return {
    width: c - d,
    height: u - a,
    x: d,
    y: a
  };
}
function a0(e) {
  const {
    width: t,
    height: n
  } = sp(e);
  return {
    width: t,
    height: n
  };
}
function u0(e, t, n, o) {
  const l = Qn(t), i = vn(t), s = n === "fixed", r = Vl(e, !0, s, t);
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  }, c = 0, u = 0;
  if ((l || !s) && ((fl(t) !== "body" || Ps(i)) && (a = La(t)), l)) {
    const f = Vl(t, !0, s, t);
    c = f.x + t.clientLeft, u = f.y + t.clientTop;
  }
  l || (c = Is(i));
  const d = !l && !s ? ap(i, a) : zn(0), h = Jt(t) ? 1 : ns(o);
  return {
    x: (r.left + a.scrollLeft - c - d.x) / h,
    y: (r.top + a.scrollTop - u - d.y) / h,
    width: r.width / h,
    height: r.height / h
  };
}
function nr(e) {
  return ln(e).position === "static";
}
function oc(e, t) {
  if (!Qn(e) || ln(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return vn(e) === n && (n = n.ownerDocument.body), n;
}
function up(e, t) {
  const n = Lt(e);
  if (Rs(e))
    return n;
  if (!Qn(e)) {
    let l = wo(e);
    for (; l && !Qo(l); ) {
      if (Jt(l) && !nr(l))
        return l;
      l = wo(l);
    }
    return n;
  }
  let o = oc(e, t);
  for (; o && Gb(o) && nr(o); )
    o = oc(o, t);
  return o && Qo(o) && nr(o) && !Ma(o) ? n : o || Jb(e) || n;
}
const c0 = async function(e) {
  const t = this.getOffsetParent || up, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: u0(e.reference, await t(e.floating), e.strategy, e.floating),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function d0(e) {
  return ln(e).direction === "rtl";
}
const f0 = {
  convertOffsetParentRelativeRectToViewportRelativeRect: e0,
  getDocumentElement: vn,
  getClippingRect: r0,
  getOffsetParent: up,
  getElementRects: c0,
  getClientRects: t0,
  getDimensions: a0,
  getScale: Nl,
  isElement: Jt,
  isRTL: d0
};
function cp(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function p0(e, t, n) {
  let o = null, l;
  const i = vn(e);
  function s() {
    var u;
    clearTimeout(l), (u = o) == null || u.disconnect(), o = null;
  }
  function r(u, d) {
    u === void 0 && (u = !1), d === void 0 && (d = 1), s();
    const h = e.getBoundingClientRect(), {
      left: f,
      top: p,
      width: y,
      height: w
    } = h;
    if (u || t(), !y || !w)
      return;
    const _ = fi(p), b = fi(i.clientWidth - (f + y)), v = fi(i.clientHeight - (p + w)), g = fi(f), T = {
      rootMargin: -_ + "px " + -b + "px " + -v + "px " + -g + "px",
      threshold: Ra(0, d, 1) || 1
    };
    let I = !0;
    function L(x) {
      const O = x[0].intersectionRatio;
      if (!cp(h, e.getBoundingClientRect()))
        return r();
      if (O !== d) {
        if (!I)
          return r();
        O ? r(!1, O) : l = setTimeout(() => {
          r(!1, 1e-7);
        }, 1e3);
      }
      I = !1;
    }
    try {
      o = new IntersectionObserver(L, {
        ...T,
        // Handle <iframe>s
        root: i.ownerDocument
      });
    } catch {
      o = new IntersectionObserver(L, T);
    }
    o.observe(e);
  }
  const a = Lt(e), c = () => r(n);
  return a.addEventListener("resize", c), r(!0), () => {
    a.removeEventListener("resize", c), s();
  };
}
function v0(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: l = !0,
    ancestorResize: i = !0,
    elementResize: s = typeof ResizeObserver == "function",
    layoutShift: r = typeof IntersectionObserver == "function",
    animationFrame: a = !1
  } = o, c = qa(e), u = l || i ? [...c ? el(c) : [], ...t ? el(t) : []] : [];
  u.forEach((S) => {
    l && S.addEventListener("scroll", n), i && S.addEventListener("resize", n);
  });
  const d = c && r ? p0(c, n, i) : null;
  let h = -1, f = null, p = -1, y = -1, w = !1;
  s && (f = new ResizeObserver((S) => {
    let T = !1, I = !1;
    S.forEach((L) => {
      let {
        target: x,
        contentRect: O
      } = L;
      if (x !== t) {
        T = !0, I = !0;
        return;
      }
      w && (w = !1, T = !0);
      const {
        width: U,
        height: N
      } = O;
      (U !== p || N !== y) && (T = !0), p = U, y = N;
    }), T && (f && t && (f.unobserve(t), cancelAnimationFrame(h), h = requestAnimationFrame(() => {
      var L;
      (L = f) == null || L.observe(t);
    }), w = I), n());
  }), c && !a && f.observe(c), t && f.observe(t));
  let _, b = null, v = !1;
  a && g();
  function g() {
    const S = Vl(e);
    b && !cp(b, S) && n(), b = S, v || (_ = requestAnimationFrame(g));
  }
  return n(), () => {
    var S;
    u.forEach((T) => {
      l && T.removeEventListener("scroll", n), i && T.removeEventListener("resize", n);
    }), d == null || d(), (S = f) == null || S.disconnect(), f = null, a && (v = !0, cancelAnimationFrame(_));
  };
}
const h0 = Hb, m0 = Kb, lc = Nb, g0 = zb, y0 = jb, b0 = qb, w0 = Wb, _0 = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), l = n ?? {}, i = {
    ...f0,
    ...l.platform,
    _c: o
  };
  return Lb(e, t, {
    ...l,
    platform: i
  });
};
function C0(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function Vr(e) {
  if (C0(e)) {
    const t = e.$el;
    return Fa(t) && fl(t) === "#comment" ? null : t;
  }
  return e;
}
function x0(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = Vr(et(e.element));
      return n == null ? {} : b0({
        element: n,
        padding: e.padding
      }).fn(t);
    }
  };
}
function dp(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function ic(e, t) {
  const n = dp(e);
  return Math.round(t * n) / n;
}
function E0(e, t, n) {
  n === void 0 && (n = {});
  const o = n.whileElementsMounted, l = M(() => {
    var I;
    return (I = et(n.open)) != null ? I : !0;
  }), i = M(() => et(n.middleware)), s = M(() => {
    var I;
    return (I = et(n.placement)) != null ? I : "bottom";
  }), r = M(() => {
    var I;
    return (I = et(n.strategy)) != null ? I : "absolute";
  }), a = M(() => {
    var I;
    return (I = et(n.transform)) != null ? I : !0;
  }), c = M(() => Vr(e.value)), u = M(() => Vr(t.value)), d = V(0), h = V(0), f = V(r.value), p = V(s.value), y = rt({}), w = V(!1), _ = M(() => {
    const I = {
      position: f.value,
      left: "0",
      top: "0"
    };
    if (!u.value)
      return I;
    const L = ic(u.value, d.value), x = ic(u.value, h.value);
    return a.value ? {
      ...I,
      transform: "translate(" + L + "px, " + x + "px)",
      ...dp(u.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: f.value,
      left: L + "px",
      top: x + "px"
    };
  });
  let b;
  function v() {
    if (c.value == null || u.value == null)
      return;
    const I = l.value;
    _0(c.value, u.value, {
      middleware: i.value,
      placement: s.value,
      strategy: r.value
    }).then((L) => {
      d.value = L.x, h.value = L.y, f.value = L.strategy, p.value = L.placement, y.value = L.middlewareData, w.value = I !== !1;
    });
  }
  function g() {
    typeof b == "function" && (b(), b = void 0);
  }
  function S() {
    if (g(), o === void 0) {
      v();
      return;
    }
    if (c.value != null && u.value != null) {
      b = o(c.value, u.value, v);
      return;
    }
  }
  function T() {
    l.value || (w.value = !1);
  }
  return de([i, s, r, l], v, {
    flush: "sync"
  }), de([c, u], S, {
    flush: "sync"
  }), de(l, T, {
    flush: "sync"
  }), Co() && xo(g), {
    x: gn(d),
    y: gn(h),
    strategy: gn(f),
    placement: gn(p),
    middlewareData: gn(y),
    isPositioned: gn(w),
    floatingStyles: _,
    update: v
  };
}
const S0 = ["dir"], k0 = {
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
var O0 = /* @__PURE__ */ he({
  inheritAttrs: !1,
  __name: "PopperContent",
  props: /* @__PURE__ */ pd({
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
    ...k0
  }),
  emits: ["placed"],
  setup(e, { emit: t }) {
    const n = e, o = t, l = np(n.scope), { forwardRef: i, currentElement: s } = Re(), r = Sa(M(() => n.dir)), a = V(), c = V(), { width: u, height: d } = Yg(c), h = M(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), f = M(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), p = M(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), y = M(() => ({
      padding: f.value,
      boundary: p.value.filter(kb),
      altBoundary: p.value.length > 0
    })), w = M(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip,
      fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
    })), _ = M(() => [
      h0({
        mainAxis: n.sideOffset + d.value,
        alignmentAxis: n.alignOffset
      }),
      n.prioritizePosition && n.avoidCollisions && lc({
        ...y.value,
        ...w.value
      }),
      n.avoidCollisions && m0({
        mainAxis: !0,
        crossAxis: !!n.prioritizePosition,
        limiter: n.sticky === "partial" ? w0() : void 0,
        ...y.value
      }),
      !n.prioritizePosition && n.avoidCollisions && lc({
        ...y.value,
        ...w.value
      }),
      g0({
        ...y.value,
        apply: ({ elements: G, rects: we, availableWidth: _e, availableHeight: Ke }) => {
          const { width: Le, height: Ae } = we.reference, Ge = G.floating.style;
          Ge.setProperty("--reka-popper-available-width", `${_e}px`), Ge.setProperty("--reka-popper-available-height", `${Ke}px`), Ge.setProperty("--reka-popper-anchor-width", `${Le}px`), Ge.setProperty("--reka-popper-anchor-height", `${Ae}px`);
        }
      }),
      c.value && x0({
        element: c.value,
        padding: n.arrowPadding
      }),
      Ob({
        arrowWidth: u.value,
        arrowHeight: d.value,
        dir: r.value
      }),
      n.hideWhenDetached && y0({
        strategy: "referenceHidden",
        ...y.value
      })
    ]), b = V(!1);
    bs(() => b.value = !0), ys(() => b.value = !1);
    const v = M(() => n.present && !b.value ? n.reference ?? l.anchor.value : void 0), { floatingStyles: g, placement: S, isPositioned: T, middlewareData: I } = E0(v, a, {
      strategy: n.positionStrategy,
      placement: h,
      whileElementsMounted: (...G) => v0(...G, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: _
    }), L = M(() => Lr(S.value)[0]), x = M(() => Lr(S.value)[1]);
    _s(() => {
      T.value && o("placed");
    });
    const O = M(() => {
      var we;
      const G = ((we = I.value.arrow) == null ? void 0 : we.centerOffset) !== 0;
      return n.hideShiftedArrow && G;
    });
    Vt(() => {
      s.value && a.value && (a.value.style.zIndex = window.getComputedStyle(s.value).zIndex);
    });
    const U = M(() => g.value.position), N = M(() => g.value.left), K = M(() => g.value.top), X = M(() => T.value ? g.value.transform : "translate(0, -200%)"), q = M(() => g.value.willChange), A = M(() => {
      var G, we;
      return [(G = I.value.transformOrigin) == null ? void 0 : G.x, (we = I.value.transformOrigin) == null ? void 0 : we.y].join(" ");
    }), k = M(() => {
      var G;
      return !!((G = I.value.hide) != null && G.referenceHidden);
    }), R = M(() => {
      var G;
      return ((G = I.value.arrow) == null ? void 0 : G.x) ?? 0;
    }), J = M(() => {
      var G;
      return ((G = I.value.arrow) == null ? void 0 : G.y) ?? 0;
    });
    return Sb({
      placedSide: L,
      onArrowChange: (G) => c.value = G,
      arrowX: R,
      arrowY: J,
      shouldHideArrow: O
    }), (G, we) => (C(), D("div", {
      ref_key: "floatingRef",
      ref: a,
      "data-reka-popper-content-wrapper": "",
      dir: m(r),
      style: zt({
        position: U.value,
        left: N.value,
        top: K.value,
        transform: X.value,
        ...q.value && { willChange: q.value },
        minWidth: "max-content",
        "--reka-popper-transform-origin": A.value,
        ...k.value && {
          visibility: "hidden",
          pointerEvents: "none"
        }
      })
    }, [n.memoDependencies ? Es([
      n.asChild,
      n.as,
      L.value,
      x.value,
      m(r),
      m(T),
      ...Object.values(G.$attrs),
      ...n.memoDependencies
    ], () => (C(), z(m(Te), Ee({
      key: 0,
      ref: m(i)
    }, G.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": L.value,
      "data-align": x.value,
      dir: m(r),
      style: { animation: m(T) ? void 0 : "none" }
    }), {
      default: $(() => [se(G.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ])), we, 0) : (C(), z(m(Te), Ee({
      key: 1,
      ref: m(i)
    }, G.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": L.value,
      "data-align": x.value,
      dir: m(r),
      style: { animation: m(T) ? void 0 : "none" }
    }), {
      default: $(() => [se(G.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ]))], 12, S0));
  }
}), A0 = O0, T0 = /* @__PURE__ */ he({
  inheritAttrs: !1,
  __name: "PopperRoot",
  props: { scope: {
    type: String,
    required: !1
  } },
  setup(e) {
    const t = e, n = V();
    return Cb({
      anchor: n,
      onAnchorChange: (o) => n.value = o
    }, t.scope), (o, l) => se(o.$slots, "default");
  }
}), P0 = T0;
function R0(e) {
  const t = V("inline"), n = V(!1), o = V(), l = M(() => t.value === "popper" && !n.value);
  let i;
  Qf({
    suppressHighlightScroll: l,
    onHighlightScrollRequest(c) {
      i = c;
    }
  });
  function s(c, u) {
    (o.value !== c || t.value !== u) && (n.value = !1, i = void 0), o.value = c, t.value = u;
  }
  function r(c) {
    if (o.value !== c || t.value !== "popper" || n.value) return;
    n.value = !0;
    const u = i;
    i = void 0, e.value && (u == null || u());
  }
  function a(c) {
    o.value === c && (o.value = void 0, t.value = "inline", n.value = !1, i = void 0);
  }
  return {
    onContentPositionChange: s,
    onContentPlaced: r,
    onContentUnmount: a
  };
}
const [ko, I0] = /* @__PURE__ */ st("ComboboxRoot");
var $0 = /* @__PURE__ */ he({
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
    var Le, Ae, Ge;
    const o = e, l = n, { primitiveElement: i, currentElement: s } = Jn(), { multiple: r, disabled: a, ignoreFilter: c, resetSearchTermOnSelect: u, openOnFocus: d, openOnClick: h, dir: f, resetModelValueOnClear: p, highlightOnHover: y, loop: w, unmountOnHide: _ } = sn(o), b = Sa(f), v = /* @__PURE__ */ pn(o, "modelValue", l, {
      defaultValue: o.defaultValue ?? (r.value ? [] : void 0),
      passive: o.modelValue === void 0,
      deep: !0
    }), g = /* @__PURE__ */ pn(o, "open", l, {
      defaultValue: o.defaultOpen,
      passive: o.open === void 0
    }), S = Lf({
      open: () => g.value,
      modelValue: () => v.value
    });
    let T = !1;
    async function I(xe) {
      var me, Ie;
      T = xe, g.value = xe, J.value = "", xe ? (await We(), T = !1, (me = i.value) == null || me.highlightSelected(), x.value = !0, N.value && ((Ie = U.value) == null || Ie.focus())) : (x.value = !1, setTimeout(() => {
        !xe && o.resetSearchTermOnBlur && L.trigger();
      }, 1));
    }
    const L = /* @__PURE__ */ xi(), x = V(!1), O = V(!1), U = V(), N = V(!0), K = V(), X = M(() => {
      var xe;
      return ((xe = i.value) == null ? void 0 : xe.highlightedElement) ?? void 0;
    }), q = R0(g);
    de([g, X], ([xe], [me]) => {
      const Ie = i.value;
      Ie && (xe ? !me && !T && !X.value && Ie.getItems().length && Ie.highlightSelected() : X.value && (Ie.highlightedElement = null));
    });
    const A = V(/* @__PURE__ */ new Map()), k = V(/* @__PURE__ */ new Map()), { contains: R } = Pg({ sensitivity: "base" }), J = V(""), G = M((xe) => {
      if (!J.value || o.ignoreFilter || O.value) return {
        count: A.value.size,
        items: (xe == null ? void 0 : xe.items) ?? /* @__PURE__ */ new Map(),
        groups: (xe == null ? void 0 : xe.groups) ?? new Set(k.value.keys())
      };
      let me = 0;
      const Ie = /* @__PURE__ */ new Map(), at = /* @__PURE__ */ new Set();
      for (const [$e, qe] of A.value) {
        const E = R(qe, J.value);
        Ie.set($e, E ? 1 : 0), E && me++;
      }
      for (const [$e, qe] of k.value) for (const E of qe) if (Ie.get(E) > 0) {
        at.add($e);
        break;
      }
      return {
        count: me,
        items: Ie,
        groups: at
      };
    });
    function we() {
      const xe = o.clearValue ? o.clearValue() : null;
      return r.value ? Array.isArray(xe) ? xe : [] : xe;
    }
    const _e = Xe();
    Ue(() => {
      var xe, me, Ie;
      _e != null && _e.exposed && (_e.exposed.highlightItem = (xe = i.value) == null ? void 0 : xe.highlightItem, _e.exposed.highlightFirstItem = (me = i.value) == null ? void 0 : me.highlightFirstItem, _e.exposed.highlightSelected = (Ie = i.value) == null ? void 0 : Ie.highlightSelected);
    }), t({
      filtered: G,
      highlightedElement: X,
      highlightItem: (Le = i.value) == null ? void 0 : Le.highlightItem,
      highlightFirstItem: (Ae = i.value) == null ? void 0 : Ae.highlightFirstItem,
      highlightSelected: (Ge = i.value) == null ? void 0 : Ge.highlightSelected
    });
    const Ke = I0($f({
      modelValue: v,
      multiple: r,
      disabled: a,
      open: g,
      onOpenChange: I,
      ...q,
      contentId: "",
      isUserInputted: x,
      isVirtual: O,
      inputElement: U,
      highlightedElement: X,
      onInputElementChange: (xe) => U.value = xe,
      focusInputOnOpen: N,
      triggerElement: K,
      onTriggerElementChange: (xe) => K.value = xe,
      parentElement: s,
      resetSearchTermOnSelect: u,
      onResetSearchTerm: L.on,
      allItems: A,
      allGroups: k,
      filterSearch: J,
      filterState: G,
      ignoreFilter: c,
      openOnFocus: d,
      openOnClick: h,
      resetModelValueOnClear: p,
      getClearValue: we,
      unmountOnHide: _
    }, ["contentId"]));
    return al("combobox", Ke, o, s), (xe, me) => (C(), z(m(P0), { scope: "combobox" }, {
      default: $(() => [j(m(rb), Ee({
        ref_key: "primitiveElement",
        ref: i
      }, xe.$attrs, {
        modelValue: m(v),
        "onUpdate:modelValue": me[0] || (me[0] = (Ie) => it(v) ? v.value = Ie : null),
        style: { pointerEvents: m(g) ? "auto" : void 0 },
        as: e.as,
        "as-child": e.asChild,
        dir: m(b),
        multiple: m(r),
        max: o.max,
        name: e.name,
        required: e.required,
        disabled: m(a),
        "highlight-on-hover": m(y),
        loop: m(w),
        by: o.by,
        onInvalid: me[1] || (me[1] = (Ie) => l("invalid", Ie)),
        onHighlight: me[2] || (me[2] = (Ie) => l("highlight", Ie))
      }), {
        default: $(() => [se(xe.$slots, "default", Pn($n(m(S)())))]),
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
}), F0 = $0, M0 = /* @__PURE__ */ he({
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
    return (n, o) => (C(), z(m(Eb), {
      scope: "combobox",
      "as-child": "",
      reference: e.reference
    }, {
      default: $(() => [j(m(Te), Ee({
        ref: m(t),
        "as-child": e.asChild,
        as: e.as
      }, n.$attrs), {
        default: $(() => [se(n.$slots, "default")]),
        _: 3
      }, 16, ["as-child", "as"])]),
      _: 3
    }, 8, ["reference"]));
  }
}), D0 = M0;
const [dE, L0] = /* @__PURE__ */ st("ComboboxContent");
var q0 = /* @__PURE__ */ he({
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
    const n = e, o = t, { position: l } = sn(n), i = ko(), s = Symbol("ComboboxContent");
    de(l, (b) => i.onContentPositionChange(s, b), { immediate: !0 });
    const r = M(() => i.ignoreFilter.value ? i.allItems.value.size === 0 : i.filterState.value.count === 0), { forwardRef: a, currentElement: c } = Re();
    Ff(i, c), Mf(i, c);
    const u = Ea(n.present && n.bodyLock);
    de([() => n.present, () => n.bodyLock], ([b, v]) => u.value = b && v), Rg();
    const d = M(() => {
      if (n.position === "popper") {
        const { present: b, layerPresent: v, ...g } = n;
        return g;
      } else return {};
    }), h = Sf(d), f = {
      boxSizing: "border-box",
      "--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
      "--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
      "--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
      "--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
      "--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
    };
    L0({ position: l });
    const p = V(!1);
    Ue(() => {
      var b;
      i.inputElement.value && (p.value = ((b = c.value) == null ? void 0 : b.contains(i.inputElement.value)) ?? !1, n.present && p.value && i.focusInputOnOpen.value && i.inputElement.value.focus());
    }), de(() => n.present, async (b, v) => {
      var S, T;
      if (b) {
        !v && p.value && (await We(), n.present && i.focusInputOnOpen.value && ((S = i.inputElement.value) == null || S.focus()));
        return;
      }
      if (!v) return;
      const g = Qe();
      !g || !((T = c.value) != null && T.contains(g)) || (await We(), Pt(i.triggerElement.value));
    }), bt(() => {
      i.onContentUnmount(s);
      const b = Qe();
      p.value && (!b || b === document.body) && Pt(i.triggerElement.value);
    });
    function y(b) {
      var S, T;
      if ((S = i.parentElement.value) != null && S.contains(b)) return !0;
      const v = b instanceof Element ? b.closest("label") : null, g = v == null ? void 0 : v.control;
      return !!g && !!((T = i.parentElement.value) != null && T.contains(g));
    }
    const w = [], _ = { placed: () => i.onContentPlaced(s) };
    return (b, v) => (C(), z(m(ub), { "as-child": "" }, {
      default: $(() => [j(m(Uf), {
        "as-child": "",
        present: n.present,
        onMountAutoFocus: v[5] || (v[5] = tt(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: v[6] || (v[6] = tt(() => {
        }, ["prevent"]))
      }, {
        default: $(() => [j(m(jf), {
          "as-child": "",
          present: n.layerPresent ?? n.present,
          "disable-outside-pointer-events": e.disableOutsidePointerEvents,
          onDismiss: v[0] || (v[0] = (g) => m(i).onOpenChange(!1)),
          onFocusOutside: v[1] || (v[1] = (g) => {
            y(g.target) && g.preventDefault(), o("focusOutside", g);
          }),
          onInteractOutside: v[2] || (v[2] = (g) => o("interactOutside", g)),
          onEscapeKeyDown: v[3] || (v[3] = (g) => o("escapeKeyDown", g)),
          onPointerDownOutside: v[4] || (v[4] = (g) => {
            y(g.target) && g.preventDefault(), o("pointerDownOutside", g);
          })
        }, {
          default: $(() => [(C(), z(zl(m(l) === "popper" ? m(A0) : m(Te)), Ee({
            ...b.$attrs,
            ...m(h)
          }, {
            id: m(i).contentId,
            ref: m(a),
            scope: m(l) === "popper" ? "combobox" : void 0,
            "memo-dependencies": m(l) === "popper" ? w : void 0,
            "data-state": m(i).open.value ? "open" : "closed",
            "data-empty": r.value ? "" : void 0,
            style: {
              display: n.hideWhenEmpty && r.value ? "none" : "flex",
              flexDirection: "column",
              outline: "none",
              ...m(l) === "popper" ? f : {}
            }
          }, cd(m(l) === "popper" ? _ : {})), {
            default: $(() => [se(b.$slots, "default")]),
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
}), N0 = q0, V0 = /* @__PURE__ */ he({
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
    const n = e, l = Ng(n, t), { forwardRef: i } = Re(), s = ko();
    Of(s, Gl(), void 0, "content"), s.contentId || (s.contentId = An(void 0, "reka-combobox-content"));
    const r = M(() => s.open.value || !!n.forceMount);
    return (a, c) => (C(), z(m(ul), {
      present: e.forceMount || m(s).open.value,
      "force-mount": e.forceMount || !m(s).unmountOnHide.value
    }, {
      default: $(({ present: u }) => [St(j(N0, Ee({
        ...m(l),
        ...a.$attrs
      }, {
        ref: m(i),
        present: m(s).unmountOnHide.value || u,
        "layer-present": (m(s).unmountOnHide.value || u) && r.value
      }), {
        default: $(() => [se(a.$slots, "default")]),
        _: 3
      }, 16, ["present", "layer-present"]), [[Mt, m(s).unmountOnHide.value || u]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), B0 = V0;
const [fp, j0] = /* @__PURE__ */ st("ComboboxGroup");
var U0 = /* @__PURE__ */ he({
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
    const t = e, n = An(void 0, "reka-combobox-group"), o = ko(), l = M(() => o.ignoreFilter.value ? !0 : o.filterSearch.value ? o.filterState.value.groups.has(n) : !0), i = j0({
      id: n,
      labelId: ""
    });
    return Ue(() => {
      o.allGroups.value.has(n) || o.allGroups.value.set(n, /* @__PURE__ */ new Set());
    }), bt(() => {
      o.allGroups.value.delete(n);
    }), (s, r) => (C(), z(m(vb), Ee({
      id: m(n),
      "aria-labelledby": m(i).labelId
    }, t, { hidden: l.value ? void 0 : !0 }), {
      default: $(() => [se(s.$slots, "default")]),
      _: 3
    }, 16, [
      "id",
      "aria-labelledby",
      "hidden"
    ]));
  }
}), H0 = U0, K0 = /* @__PURE__ */ he({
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
    const n = e, o = t, l = ko(), i = Df(l), s = As(), { primitiveElement: r, currentElement: a } = Jn(), c = /* @__PURE__ */ pn(n, "modelValue", o, { passive: n.modelValue === void 0 });
    de(() => n.focusOnOpen, (x) => l.focusInputOnOpen.value = x, { immediate: !0 }), Ue(() => {
      a.value && l.onInputElementChange(a.value);
    });
    let u;
    const { isComposing: d, shouldDeferInput: h, handleCompositionStart: f, handleCompositionUpdate: p, handleCompositionEnd: y } = xf((x) => {
      const O = x.target;
      O && (x.data !== "" || O.value !== u) && _(O.value);
    });
    function w(x) {
      d.value || (x.preventDefault(), l.open.value || l.onOpenChange(!0));
    }
    function _(x) {
      u = void 0, l.open.value ? l.filterSearch.value = x : (l.onOpenChange(!0), We(() => {
        x && (l.filterSearch.value = x, s.highlightFirstItem());
      }));
    }
    function b(x) {
      h.value || _(x.target.value);
    }
    function v() {
      l.openOnFocus.value && !l.open.value && l.onOpenChange(!0);
    }
    function g(x) {
      var K, X;
      if (!l.open.value) return;
      const O = x.relatedTarget;
      if (!O) return;
      const U = (K = l.parentElement.value) == null ? void 0 : K.contains(O), N = (X = document.getElementById(l.contentId)) == null ? void 0 : X.contains(O);
      !U && !N && requestAnimationFrame(() => {
        var k, R;
        if (!l.open.value) return;
        const q = document.activeElement;
        !((k = l.parentElement.value) != null && k.contains(q)) && !((R = document.getElementById(l.contentId)) != null && R.contains(q)) && l.onOpenChange(!1);
      });
    }
    function S() {
      l.openOnClick.value && !l.open.value && l.onOpenChange(!0);
    }
    function T() {
      const x = l.modelValue.value;
      return n.displayValue ? n.displayValue(x) : !l.multiple.value && x != null && typeof x != "object" ? x.toString() : "";
    }
    const I = M(() => {
      if (l.resetSearchTermOnSelect.value && !l.isUserInputted.value) return T();
    });
    function L(x = T()) {
      u = x, c.value = x, We(() => {
        c.value = c.value;
      });
    }
    return l.onResetSearchTerm(() => {
      L();
    }), de(l.modelValue, () => {
      !d.value && I.value !== void 0 && L(I.value);
    }, {
      immediate: !0,
      deep: !0
    }), de([I, d], ([x, O]) => {
      O || x === void 0 || u === void 0 || x !== u && c.value === u && L(x);
    }), de(l.filterState, (x, O) => {
      !l.isVirtual.value && O.count === 0 && s.highlightFirstItem();
    }), (x, O) => {
      var U;
      return C(), z(m(db), {
        ref_key: "primitiveElement",
        ref: r,
        modelValue: m(c),
        "onUpdate:modelValue": O[0] || (O[0] = (N) => it(c) ? c.value = N : null),
        as: e.as,
        "as-child": e.asChild,
        "auto-focus": e.autoFocus,
        disabled: e.disabled,
        "aria-expanded": m(l).open.value,
        "aria-controls": m(l).open.value ? m(i) : void 0,
        "aria-activedescendant": m(l).open.value ? (U = m(s).highlightedElement.value) == null ? void 0 : U.id : void 0,
        "aria-autocomplete": "list",
        role: "combobox",
        autocomplete: "off",
        onClick: S,
        onInput: b,
        onKeydown: pt(w, ["down", "up"]),
        onFocus: v,
        onBlur: g,
        onCompositionstart: m(f),
        onCompositionupdate: m(p),
        onCompositionend: m(y)
      }, {
        default: $(() => [se(x.$slots, "default")]),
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
}), W0 = K0, z0 = /* @__PURE__ */ he({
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
    const n = e, o = t, l = An(void 0, "reka-combobox-item"), i = ko(), s = fp(null), { primitiveElement: r, currentElement: a } = Jn();
    if (n.value === "") throw new Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
    const c = M(() => {
      if (i.isVirtual.value || i.ignoreFilter.value || !i.filterSearch.value) return !0;
      {
        const u = i.filterState.value.items.get(l);
        return u === void 0 ? !0 : u > 0;
      }
    });
    return Ue(() => {
      var d, h, f;
      i.allItems.value.set(l, n.textValue || ((d = a.value) == null ? void 0 : d.textContent) || ((h = a.value) == null ? void 0 : h.innerText));
      const u = s == null ? void 0 : s.id;
      u && (i.allGroups.value.has(u) ? (f = i.allGroups.value.get(u)) == null || f.add(l) : i.allGroups.value.set(u, /* @__PURE__ */ new Set([l])));
    }), bt(() => {
      var u;
      i.allItems.value.delete(l), s != null && s.id && ((u = i.allGroups.value.get(s.id)) == null || u.delete(l));
    }), (u, d) => c.value ? Es([
      c.value,
      m(i).disabled.value,
      e.disabled,
      n.value,
      n.as,
      n.asChild,
      ...Object.values(u.$attrs)
    ], () => (C(), z(m(bb), Ee({ key: 0 }, n, {
      id: m(l),
      ref_key: "primitiveElement",
      ref: r,
      disabled: m(i).disabled.value || e.disabled,
      onSelect: d[0] || (d[0] = (h) => {
        var f;
        o("select", h), !h.defaultPrevented && (!m(i).multiple.value && !e.disabled && !m(i).disabled.value ? (h.preventDefault(), m(i).onOpenChange(!1), m(i).modelValue.value = n.value) : m(i).multiple.value && ((f = m(i).inputElement.value) == null || f.focus()));
      })
    }), {
      default: $((h) => [se(u.$slots, "default", Pn($n(h)), () => [ge(Y(e.value), 1)])]),
      _: 3
    }, 16, ["id", "disabled"])), d, 1) : te("v-if", !0);
  }
}), G0 = z0, Y0 = /* @__PURE__ */ he({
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
    return (n, o) => (C(), z(m(_b), Pn($n(t)), {
      default: $(() => [se(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), X0 = Y0, J0 = /* @__PURE__ */ he({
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
    const n = fp({
      id: "",
      labelId: ""
    });
    return n.labelId || (n.labelId = An(void 0, "reka-combobox-group-label")), Rf(n, "labelId"), (o, l) => (C(), z(m(Te), Ee(t, { id: m(n).labelId }), {
      default: $(() => [se(o.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), Z0 = J0, Q0 = /* @__PURE__ */ he({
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
    return (n, o) => (C(), z(m(zf), Pn($n(t)), {
      default: $(() => [se(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), ew = Q0, tw = /* @__PURE__ */ he({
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
    const t = e, n = Fn(), { forwardRef: o, currentElement: l } = Re(), i = ko(), s = Df(i), r = M(() => t.disabled || i.disabled.value || !1);
    Ue(() => {
      l.value && i.onTriggerElementChange(l.value);
    });
    function a(c) {
      !i.open.value || i.focusInputOnOpen.value || !i.inputElement.value || (c.preventDefault(), i.inputElement.value.focus());
    }
    return (c, u) => (C(), z(m(Te), Ee(t, {
      ref: m(o),
      type: e.as === "button" ? "button" : void 0,
      tabindex: "-1",
      "aria-label": m(n)("comboboxTrigger"),
      "aria-haspopup": "listbox",
      "aria-expanded": m(i).open.value,
      "aria-controls": m(i).open.value ? m(s) : void 0,
      "data-state": m(i).open.value ? "open" : "closed",
      disabled: m(Zn)(r.value, t.as, t.asChild),
      "data-disabled": r.value ? "" : void 0,
      "aria-disabled": r.value ?? void 0,
      onClick: u[0] || (u[0] = (d) => m(i).onOpenChange(!m(i).open.value)),
      onKeydown: pt(a, ["down", "up"])
    }), {
      default: $(() => [se(c.$slots, "default")]),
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
}), nw = tw;
function ow(e) {
  const t = rl({ nonce: V() });
  return M(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
var lw = /* @__PURE__ */ he({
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
    const t = e, { forwardRef: n } = Re(), { nonce: o } = sn(t), l = ow(o), i = ko();
    return (s, r) => (C(), D(fe, null, [j(m(Te), Ee({
      ...s.$attrs,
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
      default: $(() => [se(s.$slots, "default")]),
      _: 3
    }, 16, ["style"]), j(m(Te), {
      as: "style",
      nonce: m(l)
    }, {
      default: $(() => [...r[0] || (r[0] = [ge(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), iw = lw;
const [sw, fE] = /* @__PURE__ */ st("CheckboxGroupRoot"), [rw, pE] = /* @__PURE__ */ st("FieldRoot");
var aw = /* @__PURE__ */ he({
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
    return Re(), (n, o) => (C(), z(m(Te), Ee(t, { onMousedown: o[0] || (o[0] = (l) => {
      !l.defaultPrevented && l.detail > 1 && l.preventDefault();
    }) }), {
      default: $(() => [se(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), uw = aw;
function Na(e) {
  return e === "indeterminate";
}
function pp(e) {
  return Na(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function vp(e, t) {
  let n = 0;
  for (const o of e) jn(t, o) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function cw(e, t, n, o) {
  const l = e.filter((s) => !n(s)), i = t.filter((s) => !jn(l, s));
  if (vp(e, t) !== !0) {
    const s = [...t];
    for (const r of l) {
      if (!fo(o) && s.length >= o) break;
      jn(s, r) || s.push(r);
    }
    if (s.length !== t.length) return s;
  }
  return i;
}
function hp(e, t, n) {
  const o = e.modelValue !== void 0;
  let l = !1;
  const i = /* @__PURE__ */ pn(e, "modelValue", t, {
    defaultValue: n,
    passive: !o,
    shouldEmit: () => !l
  });
  return o ? i : (de(i, (s) => {
    l = !1, e.modelValue !== void 0 && Fe(s) !== Fe(e.modelValue) && (l = !0, i.value = e.modelValue);
  }, { flush: "post" }), M({
    get: () => e.modelValue !== void 0 ? e.modelValue : i.value,
    set: (s) => i.value = s
  }));
}
const [dw, fw] = /* @__PURE__ */ st("CheckboxRoot");
let pw = 0;
var vw = /* @__PURE__ */ he({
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
    const n = e, o = t, { forwardRef: l, currentElement: i } = Re(), s = sw(null), r = M(() => !!(s && n.parent)), a = () => !!(s != null && s.allValues.value && !n.parent), c = rt(a() ? An(void 0, "reka-checkbox") : void 0), u = rw(null), d = hp(n, o, n.defaultValue ?? n.falseValue), h = M(() => {
      const k = s == null ? void 0 : s.max.value;
      if (fo(k) || r.value) return !1;
      const R = s.modelValue.value ?? [];
      return !jn(R, n.value) && R.length >= k;
    }), f = M(() => !!(s != null && s.disabled.value || n.disabled || u != null && u.disabled.value)), p = M(() => f.value || h.value), y = { value: !!u && !s }, w = M(() => n.id ?? (y.value ? u == null ? void 0 : u.fieldId.value : c.value)), _ = M(() => n.name ?? (u == null ? void 0 : u.name.value)), b = M(() => u ? n.required || u.required.value : n.required), v = M(() => Kn(d.value, n.trueValue)), g = M(() => fo(s == null ? void 0 : s.modelValue.value) ? d.value === "indeterminate" ? "indeterminate" : v.value : r.value ? vp(s.allValues.value ?? [], s.modelValue.value) : jn(s.modelValue.value, n.value));
    function S(k) {
      if (p.value) return;
      const R = typeof k == "boolean" ? k : void 0;
      if (R !== void 0 && g.value === R) return;
      const J = R ?? g.value !== !0;
      if (fo(s == null ? void 0 : s.modelValue.value))
        d.value === "indeterminate" ? d.value = R === !1 ? n.falseValue : n.trueValue : d.value = v.value ? n.falseValue : n.trueValue;
      else {
        let G = [...s.modelValue.value || []];
        if (r.value) {
          const we = X().filter((Ae) => Ae.disabled()), _e = (Ae) => we.some((Ge) => Kn(Ge.value(), Ae)), Ke = s.allValues.value ?? [], Le = cw(Ke, G, _e, s.max.value);
          if (R === !0 && Le.length <= G.length) return;
          G = R === !1 && g.value !== !0 ? G.filter((Ae) => _e(Ae) || !jn(Ke, Ae)) : Le;
        } else if (jn(G, n.value)) {
          const we = G.findIndex((_e) => Kn(_e, n.value));
          G.splice(we, 1);
        } else G.push(n.value);
        s.modelValue.value = G;
      }
      y.value && (u == null || u.handleControlInput({ value: J }));
    }
    y.value && de(g, (k) => {
      u == null || u.reportControlState({ filled: k === !0 });
    });
    const T = ka(i), I = kf(), L = Gl(), x = M(() => {
      var k;
      if (!L["aria-label"])
        return w.value && i.value ? (k = document.querySelector(`[for="${w.value}"]`)) == null ? void 0 : k.innerText : void 0;
    });
    function O() {
      const k = (R, J) => [R, J].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": k(L["aria-labelledby"], y.value ? u == null ? void 0 : u.labelId.value : void 0),
        "aria-describedby": k(L["aria-describedby"], u == null ? void 0 : u.describedBy.value),
        "aria-invalid": L["aria-invalid"] ?? ((u == null ? void 0 : u.invalid.value) || void 0)
      };
    }
    function U() {
      u == null || u.handleControlFocus();
    }
    function N() {
      y.value ? u == null || u.handleControlBlur() : u == null || u.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let K;
    Ue(() => {
      y.value && (K = u == null ? void 0 : u.registerControl({
        id: () => w.value,
        element: () => i.value,
        getValue: () => g.value,
        required: () => n.required,
        isFilled: (k) => k === !0
      }));
    }), Ot(() => K == null ? void 0 : K());
    function X() {
      const k = s.allValues.value ?? [];
      return [...s.items].filter((R) => jn(k, R.value()));
    }
    const q = M(() => r.value && X().map((k) => k.id()).filter(Boolean).join(" ") || void 0);
    if (s) {
      const k = s.items, R = {
        value: () => n.value,
        disabled: () => f.value,
        id: () => w.value
      };
      let J = c.value;
      Ue(() => {
        a() && k.add(R);
      }), de(a, (G) => {
        G ? (J ?? (J = `reka-checkbox-late-${++pw}`), c.value = J, k.add(R)) : (c.value = void 0, k.delete(R));
      }), Ot(() => k.delete(R));
    }
    const A = fw({
      disabled: f,
      state: g
    });
    return al("checkbox", A, n, i, S), (k, R) => {
      var J, G, we;
      return C(), D(fe, null, [(C(), z(zl((J = m(s)) != null && J.rovingFocus.value ? m(s).RovingFocusItem : m(Te)), Ee({
        ...(G = m(u)) == null ? void 0 : G.dataAttributes.value,
        "aria-controls": q.value,
        ...k.$attrs,
        ...m(I),
        ...O()
      }, {
        id: w.value,
        ref: m(l),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": m(Na)(g.value) ? "mixed" : g.value,
        "aria-required": b.value,
        "aria-label": k.$attrs["aria-label"] || x.value,
        "data-state": m(pp)(g.value),
        "aria-disabled": p.value ? "true" : void 0,
        "data-disabled": f.value ? "" : void 0,
        disabled: m(Zn)(f.value, n.as, n.asChild),
        focusable: (we = m(s)) != null && we.rovingFocus.value ? !f.value : void 0,
        onKeydown: pt(tt(() => {
        }, ["prevent"]), ["enter"]),
        onClick: S,
        onFocus: U,
        onBlur: N
      }), {
        default: $(() => [se(k.$slots, "default", {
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
      ])), !m(s) && _.value && m(T) ? (C(), z(m(Pa), Ee({
        key: 0,
        type: "checkbox",
        checked: !!g.value,
        name: _.value,
        value: e.value,
        disabled: f.value,
        required: b.value
      }, m(I)), null, 16, [
        "checked",
        "name",
        "value",
        "disabled",
        "required"
      ])) : te("v-if", !0)], 64);
    };
  }
}), mp = vw, hw = /* @__PURE__ */ he({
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
    const { forwardRef: t } = Re(), n = dw();
    return (o, l) => (C(), z(m(ul), { present: e.forceMount || m(Na)(m(n).state.value) || m(n).state.value === !0 }, {
      default: $(() => [j(m(Te), Ee({
        ref: m(t),
        "data-state": m(pp)(m(n).state.value),
        "data-disabled": m(n).disabled.value ? "" : void 0,
        style: { pointerEvents: "none" },
        "as-child": e.asChild,
        as: e.as
      }, o.$attrs), {
        default: $(() => [se(o.$slots, "default")]),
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
}), gp = hw, mw = /* @__PURE__ */ he({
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
    const t = e, { forwardRef: n, currentElement: o } = Re(), l = V(!1), i = 'img[alt]:not([alt=""]), [aria-label], [aria-labelledby], [title]', s = "a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]";
    function r() {
      var h;
      const a = o.value;
      if (!a || typeof a.matches != "function") {
        l.value = !1;
        return;
      }
      const c = ((h = a.textContent) == null ? void 0 : h.trim()) ?? "", u = a.matches(s) || !!a.querySelector(s), d = a.matches(i) || !!a.querySelector(i);
      l.value = !u && !d && (c === "" || c === "…" || c === "...");
    }
    return Ue(r), fg(o, r, {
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
    }), (a, c) => (C(), z(m(Te), Ee(t, {
      ref: m(n),
      "data-type": "ellipsis",
      "aria-hidden": l.value ? !0 : void 0
    }), {
      default: $(() => [se(a.$slots, "default", {}, () => [c[0] || (c[0] = ge("…", -1))])]),
      _: 3
    }, 16, ["aria-hidden"]));
  }
}), gw = mw;
const [pl, yw] = /* @__PURE__ */ st("PaginationRoot");
var bw = /* @__PURE__ */ he({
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
    const n = e, o = t, l = Fn(), i = Gl(), s = M(() => n.as === "nav" && !n.asChild && !i["aria-labelledby"] ? l("paginationLabel") : void 0), { siblingCount: r, disabled: a, showEdges: c } = sn(n);
    Re();
    let u;
    const d = /* @__PURE__ */ pn(n, "page", o, {
      defaultValue: n.defaultPage,
      passive: n.page === void 0,
      shouldEmit: (p) => p !== u
    }), h = M(() => Math.max(1, Math.ceil(n.total / (n.itemsPerPage || 1)))), f = M({
      get: () => n.clampPage ? Gs(d.value, 1, h.value) : d.value,
      set(p) {
        d.value = Gs(p, 1, h.value);
      }
    });
    return de([
      () => n.clampPage,
      d,
      h
    ], ([p, y, w]) => {
      const _ = Gs(y, 1, w);
      !p || y === _ || (u = _, o("update:page", _), d.value = _, We(() => u = void 0));
    }, { immediate: !0 }), yw({
      page: f,
      onPageChange(p) {
        f.value = p;
      },
      pageCount: h,
      siblingCount: r,
      disabled: a,
      showEdges: c
    }), (p, y) => (C(), z(m(Te), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": s.value
    }, {
      default: $(() => [se(p.$slots, "default", {
        page: f.value,
        pageCount: h.value
      })]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "aria-label"
    ]));
  }
}), ww = bw, _w = /* @__PURE__ */ he({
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
    const t = e, n = Fn(), o = pl();
    Re();
    const l = M(() => o.page.value === 1 || o.disabled.value);
    return (i, s) => (C(), z(m(Te), Ee(t, {
      "aria-label": m(n)("paginationFirst"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(Zn)(l.value, t.as, t.asChild),
      onClick: s[0] || (s[0] = (r) => !l.value && m(o).onPageChange(1))
    }), {
      default: $(() => [se(i.$slots, "default", {}, () => [s[1] || (s[1] = ge("First page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Cw = _w, xw = /* @__PURE__ */ he({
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
    const t = e, n = Fn(), o = pl();
    Re();
    const l = M(() => o.page.value === o.pageCount.value || o.disabled.value);
    return (i, s) => (C(), z(m(Te), Ee(t, {
      "aria-label": m(n)("paginationLast"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(Zn)(l.value, t.as, t.asChild),
      onClick: s[0] || (s[0] = (r) => !l.value && m(o).onPageChange(m(o).pageCount.value))
    }), {
      default: $(() => [se(i.$slots, "default", {}, () => [s[1] || (s[1] = ge("Last page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Ew = xw;
function Ln(e, t) {
  const n = t - e + 1;
  return Array.from({ length: n }, (o, l) => l + e);
}
function Sw(e) {
  return e.map((t) => typeof t == "number" ? {
    type: "page",
    value: t
  } : { type: "ellipsis" });
}
const pi = "ellipsis";
function kw(e, t, n, o) {
  const i = t, s = Math.max(e - n, 1), r = Math.min(e + n, i);
  if (o) {
    const c = Math.min(2 * n + 5, t) - 2, u = s > 3 && Math.abs(i - c - 1 + 1) > 2 && Math.abs(s - 1) > 2, d = r < i - 2 && Math.abs(i - c) > 2 && Math.abs(i - r) > 2;
    if (!u && d)
      return [
        ...Ln(1, c),
        pi,
        i
      ];
    if (u && !d) {
      const f = Ln(i - c + 1, i);
      return [
        1,
        pi,
        ...f
      ];
    }
    if (u && d) {
      const f = Ln(s, r);
      return [
        1,
        pi,
        ...f,
        pi,
        i
      ];
    }
    return Ln(1, i);
  } else {
    const a = n * 2 + 1;
    return t < a ? Ln(1, i) : e <= n + 1 ? Ln(1, a) : t - e <= n ? Ln(t - a + 1, i) : Ln(s, r);
  }
}
var Ow = /* @__PURE__ */ he({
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
    const n = pl(), o = M(() => Sw(kw(n.page.value, n.pageCount.value, n.siblingCount.value, n.showEdges.value)));
    return (l, i) => (C(), z(m(Te), Pn($n(t)), {
      default: $(() => [se(l.$slots, "default", { items: o.value })]),
      _: 3
    }, 16));
  }
}), Aw = Ow, Tw = /* @__PURE__ */ he({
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
    const t = e, n = Fn();
    Re();
    const o = pl(), l = M(() => o.page.value === t.value), i = M(() => o.disabled.value);
    return (s, r) => (C(), z(m(Te), Ee(t, {
      "data-type": "page",
      "aria-label": m(n)("paginationPage", { page: e.value }),
      "aria-current": l.value ? "page" : void 0,
      "data-selected": l.value ? "true" : void 0,
      disabled: m(Zn)(i.value, t.as, t.asChild),
      type: e.as === "button" ? "button" : void 0,
      onClick: r[0] || (r[0] = (a) => !i.value && m(o).onPageChange(e.value))
    }), {
      default: $(() => [se(s.$slots, "default", {}, () => [ge(Y(e.value), 1)])]),
      _: 3
    }, 16, [
      "aria-label",
      "aria-current",
      "data-selected",
      "disabled",
      "type"
    ]));
  }
}), Pw = Tw, Rw = /* @__PURE__ */ he({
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
    const t = e, n = Fn();
    Re();
    const o = pl(), l = M(() => o.page.value >= o.pageCount.value || o.disabled.value);
    return (i, s) => (C(), z(m(Te), Ee(t, {
      "aria-label": m(n)("paginationNext"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(Zn)(l.value, t.as, t.asChild),
      onClick: s[0] || (s[0] = (r) => !l.value && m(o).onPageChange(m(o).page.value + 1))
    }), {
      default: $(() => [se(i.$slots, "default", {}, () => [s[1] || (s[1] = ge("Next page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Iw = Rw, $w = /* @__PURE__ */ he({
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
    const t = e, n = Fn();
    Re();
    const o = pl(), l = M(() => o.page.value <= 1 || o.disabled.value);
    return (i, s) => (C(), z(m(Te), Ee(t, {
      "aria-label": m(n)("paginationPrev"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(Zn)(l.value, t.as, t.asChild),
      onClick: s[0] || (s[0] = (r) => !l.value && m(o).onPageChange(m(o).page.value - 1))
    }), {
      default: $(() => [se(i.$slots, "default", {}, () => [s[1] || (s[1] = ge("Prev page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Fw = $w;
const Bl = 100, [Mw, Dw] = /* @__PURE__ */ st("ProgressRoot"), os = (e) => typeof e == "number";
function Lw(e, t) {
  return fo(e) || os(e) && !Number.isNaN(e) && e <= t && e >= 0 ? e : (console.error(`Invalid prop \`value\` of value \`${e}\` supplied to \`ProgressRoot\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${Bl} if no \`max\` prop is set)
  - \`null\`  or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`), null);
}
function qw(e) {
  return os(e) && !Number.isNaN(e) && e > 0 ? e : (console.error(`Invalid prop \`max\` of value \`${e}\` supplied to \`ProgressRoot\`. Only numbers greater than 0 are valid max values. Defaulting to \`${Bl}\`.`), Bl);
}
var Nw = /* @__PURE__ */ he({
  __name: "ProgressRoot",
  props: {
    modelValue: {
      type: [Number, null],
      required: !1
    },
    max: {
      type: Number,
      required: !1,
      default: Bl
    },
    getValueLabel: {
      type: Function,
      required: !1,
      default: (e, t) => os(e) ? `${Math.round(e / t * Bl)}%` : void 0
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
    const l = /* @__PURE__ */ pn(n, "modelValue", o), i = M(() => qw(n.max)), s = M(() => Lw(l.value, i.value));
    Vt(() => {
      i.value !== n.max && o("update:max", i.value);
    }), _s(() => {
      s.value !== l.value && (l.value = s.value);
    });
    const r = M(() => fo(s.value) ? "indeterminate" : s.value === i.value ? "complete" : "loading");
    return Dw({
      modelValue: s,
      max: i,
      progressState: r
    }), (a, c) => {
      var u;
      return C(), z(m(Te), {
        "as-child": e.asChild,
        as: e.as,
        "aria-valuemax": i.value,
        "aria-valuemin": 0,
        "aria-valuenow": os(s.value) ? s.value : void 0,
        "aria-valuetext": (u = e.getValueText) == null ? void 0 : u.call(e, s.value, i.value),
        "aria-label": e.getValueLabel(s.value, i.value),
        role: "progressbar",
        "data-state": r.value,
        "data-value": s.value ?? void 0,
        "data-max": i.value
      }, {
        default: $(() => [se(a.$slots, "default", { modelValue: s.value })]),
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
}), Vw = Nw, Bw = /* @__PURE__ */ he({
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
    const t = e, n = Mw();
    return Re(), (o, l) => {
      var i;
      return C(), z(m(Te), Ee(t, {
        "data-state": m(n).progressState.value,
        "data-value": ((i = m(n).modelValue) == null ? void 0 : i.value) ?? void 0,
        "data-max": m(n).max.value
      }), {
        default: $(() => [se(o.$slots, "default")]),
        _: 3
      }, 16, [
        "data-state",
        "data-value",
        "data-max"
      ]);
    };
  }
}), jw = Bw;
const [Uw, Hw] = /* @__PURE__ */ st("SwitchRoot");
var Kw = /* @__PURE__ */ he({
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
    const n = e, o = t, { disabled: l } = sn(n), i = hp(n, o, n.defaultValue ?? n.falseValue), s = M(() => i.value === n.trueValue);
    function r() {
      l.value || (i.value = s.value ? n.falseValue : n.trueValue);
    }
    const { forwardRef: a, currentElement: c } = Re(), u = ka(c), d = kf(), h = M(() => {
      var p;
      return n.id && c.value ? (p = document.querySelector(`[for="${n.id}"]`)) == null ? void 0 : p.innerText : void 0;
    }), f = Hw({
      checked: s,
      toggleCheck: r,
      disabled: l
    });
    return al("switch", f, n, c), (p, y) => (C(), D(fe, null, [j(m(Te), Ee({
      id: e.id,
      ref: m(a),
      role: "switch",
      type: e.as === "button" ? "button" : void 0,
      value: e.value,
      "aria-label": p.$attrs["aria-label"] || h.value,
      "aria-checked": s.value,
      "aria-required": e.required,
      "data-state": s.value ? "checked" : "unchecked",
      "data-disabled": m(l) ? "" : void 0,
      "as-child": e.asChild,
      as: e.as,
      disabled: m(Zn)(m(l), n.as, n.asChild)
    }, {
      ...m(d),
      ...p.$attrs
    }, {
      onClick: r,
      onKeydown: pt(tt(r, ["prevent"]), ["enter"])
    }), {
      default: $(() => [se(p.$slots, "default", {
        modelValue: m(i),
        checked: s.value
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
    ]), m(u) && e.name ? (C(), z(m(Pa), Ee({
      key: 0,
      type: "checkbox",
      name: e.name,
      disabled: m(l),
      required: e.required,
      value: e.value,
      checked: s.value
    }, m(d)), null, 16, [
      "name",
      "disabled",
      "required",
      "value",
      "checked"
    ])) : te("v-if", !0)], 64));
  }
}), Ww = Kw, zw = /* @__PURE__ */ he({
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
    const t = Uw();
    return Re(), (n, o) => (C(), z(m(Te), {
      "data-state": m(t).checked.value ? "checked" : "unchecked",
      "data-disabled": m(t).disabled.value ? "" : void 0,
      "as-child": e.asChild,
      as: e.as
    }, {
      default: $(() => [se(n.$slots, "default")]),
      _: 3
    }, 8, [
      "data-state",
      "data-disabled",
      "as-child",
      "as"
    ]));
  }
}), Gw = zw;
const Yw = Symbol("ToastManagerSubscribe");
let or = 0;
function Xw() {
  return or = (or + 1) % Number.MAX_SAFE_INTEGER, `reka-toast-${or}`;
}
function sc(e, t) {
  const n = typeof e == "function" ? e(t) : e;
  return typeof n == "string" ? { description: n } : n;
}
function Jw(e, t, n, o) {
  const l = typeof t.loading == "string" ? { description: t.loading } : t.loading, i = Symbol(), s = n({
    ...l,
    status: "loading"
  }, i);
  return e.then((r) => (o(s, {
    ...sc(t.success, r),
    status: "success"
  }, i), r), (r) => {
    throw o(s, {
      ...sc(t.error, r),
      status: "error"
    }, i), r;
  });
}
var Zw = /* @__PURE__ */ he({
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
    return (t, n) => (C(), z(m(Te), {
      as: e.as,
      "as-child": e.asChild,
      "data-reka-toast-announce-exclude": "",
      "data-reka-toast-announce-alt": e.altText || void 0
    }, {
      default: $(() => [se(t.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-reka-toast-announce-alt"
    ]));
  }
}), Qw = Zw;
function e_() {
  const e = rt([]), t = /* @__PURE__ */ Rn(/* @__PURE__ */ new Map()), n = /* @__PURE__ */ new Map();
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
  function s(c, u) {
    const d = c.id ?? Xw(), h = o(d);
    if (u ? n.set(d, u) : h != null && h.open || n.delete(d), h != null && h.open) {
      const { id: p, ...y } = c;
      return l(d, {
        ...h,
        ...y,
        updateKey: h.updateKey + 1
      }), t.set(d, (t.get(d) ?? 0) + 1), d;
    }
    const f = h ? e.value.filter((p) => p.id !== d) : e.value;
    return e.value = [{
      ...c,
      id: d,
      open: !0,
      updateKey: 0
    }, ...f], d;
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
  function a(c, u, d) {
    if (d) {
      if (n.get(c) !== d) return;
      n.delete(c);
    }
    const h = o(c);
    if (!(h != null && h.open)) return;
    const f = typeof u == "function" ? u(h) : u, p = o(c);
    p != null && p.open && l(c, {
      ...p,
      ...f,
      id: c,
      open: !0,
      updateKey: p.updateKey + 1
    });
  }
  return {
    onManagerEvent(c) {
      c.action === "add" ? s(c.options, c.promiseKey) : c.action === "close" ? r(c.id) : a(c.id, c.updates, c.promiseKey);
    },
    toasts: e,
    add: s,
    close: r,
    update: a,
    promise: (c, u) => Jw(c, u, s, a),
    remove: i,
    getRestartKey: (c) => t.get(c) ?? 0
  };
}
const [Jl, t_] = /* @__PURE__ */ st("ToastProvider");
var n_ = /* @__PURE__ */ he({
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
    const t = e, n = Fn(), o = M(() => t.label ?? n("toastLabel")), { duration: l, disableSwipe: i, swipeDirection: s, swipeThreshold: r, disableHoverPause: a, disableWindowBlurPause: c } = sn(t);
    cl({ isProvider: !0 });
    const u = V(), d = V(0), h = V(!1), f = V(!1), p = e_();
    Ue(() => {
      de(() => t.toastManager, (g, S, T) => {
        if (!g) return;
        const I = g[Yw](p.onManagerEvent);
        T(I);
      }, { immediate: !0 });
    });
    const y = ea([]);
    let w = 0;
    const _ = M(() => {
      const g = [...y].sort((L, x) => x.seq - L.seq), S = /* @__PURE__ */ new Map();
      let T = 0, I = 0;
      return g.forEach((L, x) => {
        const O = !L.open;
        S.set(L, {
          index: O ? x : T,
          offsetY: I,
          limited: !O && t.limit !== void 0 && T >= t.limit
        }), O || (I += L.height, T++);
      }), {
        ordered: g,
        states: S
      };
    }), b = V(!1), v = V(!1);
    if (t.label && typeof t.label == "string" && !t.label.trim()) {
      const g = "Invalid prop `label` supplied to `ToastProvider`. Expected non-empty `string`.";
      throw new Error(g);
    }
    return t_({
      label: o,
      duration: l,
      disableSwipe: i,
      swipeDirection: s,
      swipeThreshold: r,
      disableHoverPause: a,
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
      isClosePausedRef: f,
      toastStore: p,
      hovering: b,
      focused: v,
      expanded: M(() => b.value || v.value),
      frontmostHeight: M(() => {
        var g;
        return ((g = _.value.ordered.find((S) => S.open)) == null ? void 0 : g.height) || void 0;
      }),
      closingCount: M(() => y.filter((g) => !g.open).length),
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
    }), (g, S) => se(g.$slots, "default");
  }
}), o_ = n_, l_ = /* @__PURE__ */ he({
  __name: "ToastAnnounce",
  setup(e) {
    const t = Jl(), n = cg(1e3), o = V(!1);
    let l = 0, i = 0;
    return vt && (l = requestAnimationFrame(() => {
      i = requestAnimationFrame(() => {
        o.value = !0;
      });
    }), xo(() => {
      cancelAnimationFrame(l), cancelAnimationFrame(i);
    })), (s, r) => m(n) || o.value ? (C(), z(m(Ta), { key: 0 }, {
      default: $(() => [ge(Y(m(t).label.value) + " ", 1), se(s.$slots, "default")]),
      _: 3
    })) : te("v-if", !0);
  }
}), i_ = l_;
const [s_, vE] = /* @__PURE__ */ st("ToastPositioner"), r_ = "toast.swipeStart", a_ = "toast.swipeMove", u_ = "toast.swipeCancel", c_ = "toast.swipeEnd", Br = "toast.viewportPause", jr = "toast.viewportResume";
function vi(e, t, n) {
  const o = n.originalEvent.currentTarget, l = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && o.addEventListener(e, t, { once: !0 }), o.dispatchEvent(l);
}
function rc(e, t, n = 0) {
  const o = Math.abs(e.x), l = Math.abs(e.y), i = o > l;
  return t === "left" || t === "right" ? i && o > n : !i && l > n;
}
function yp(e) {
  const t = [];
  return Array.from(e.childNodes).forEach((o) => {
    if (o.nodeType === o.TEXT_NODE && o.textContent && t.push(o.textContent), Zm(o)) {
      const l = o.ariaHidden || o.hidden || o.style.display === "none", i = o.dataset.rekaToastAnnounceExclude === "";
      if (!l) if (i) {
        const s = o.dataset.rekaToastAnnounceAlt;
        s && t.push(s);
      } else t.push(...yp(o));
    }
  }), t;
}
const [bp, d_] = /* @__PURE__ */ st("ToastRoot");
var f_ = /* @__PURE__ */ he({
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
    const n = e, o = t, { forwardRef: l, currentElement: i } = Re(), { CollectionItem: s } = cl(), r = Jl(), a = V(null), c = V(null), u = M(() => typeof n.duration == "number" ? n.duration : r.duration.value), d = V(0), h = V(u.value), f = V(0), p = V(u.value), y = vg(() => {
      const x = Date.now() - d.value;
      p.value = Math.max(h.value - x, 0);
    }, { fpsLimit: 60 });
    function w(x) {
      x <= 0 || x === Number.POSITIVE_INFINITY || vt && (window.clearTimeout(f.value), d.value = Date.now(), f.value = window.setTimeout(_, x));
    }
    function _(x) {
      var N, K;
      const O = !(x != null && x.pointerType);
      ((N = i.value) == null ? void 0 : N.contains(Qe())) && O && ((K = r.viewport.value) == null || K.focus()), o("close");
    }
    const b = s_(null), v = rt(null);
    de([i, () => {
      var x;
      return (x = n.toast) == null ? void 0 : x.updateKey;
    }], ([x]) => {
      v.value = x ? yp(x) : null;
    }, {
      flush: "post",
      immediate: !0
    });
    const g = /* @__PURE__ */ Rn({
      seq: 0,
      height: 0,
      open: n.open
    }), S = M(() => r.getToastStack(g));
    function T() {
      const x = i.value;
      if (!x) return;
      const O = x.style.height;
      x.style.height = "auto", g.height = x.offsetHeight, x.style.height = O;
    }
    if (mg(i, T), de(() => {
      var x;
      return (x = n.toast) == null ? void 0 : x.updateKey;
    }, T, { flush: "post" }), de(() => n.open, (x, O) => {
      g.open = x, x && !O && r.reopenToast(g);
    }), n.type && !["foreground", "background"].includes(n.type)) {
      const x = "Invalid prop `type` supplied to `Toast`. Expected `foreground | background`.";
      throw new Error(x);
    }
    Vt((x) => {
      const O = r.viewport.value;
      if (O) {
        const U = () => {
          n.open && w(h.value), y.resume(), o("resume");
        }, N = () => {
          const K = Date.now() - d.value;
          h.value = h.value - K, window.clearTimeout(f.value), y.pause(), o("pause");
        };
        O.addEventListener(Br, N), O.addEventListener(jr, U), x(() => {
          O.removeEventListener(Br, N), O.removeEventListener(jr, U);
        });
      }
    });
    const I = M(() => n.toast ? r.toastStore.getRestartKey(n.toast.id) : 0);
    de([
      () => n.open,
      u,
      I
    ], () => {
      vt && window.clearTimeout(f.value), h.value = u.value, n.open && !r.isClosePausedRef.value && w(u.value);
    }, { immediate: !0 }), bf("Escape", (x) => {
      var U, N, K;
      const O = (N = (U = x.target) == null ? void 0 : U.closest) == null ? void 0 : N.call(U, "[data-dismissable-layer]");
      O && ((K = i.value) != null && K.contains(O)) || (x.stopPropagation(), o("escapeKeyDown", x), x.defaultPrevented || (x.preventDefault(), r.isFocusedToastEscapeKeyDownRef.value = !0, _()));
    }, { target: i });
    let L;
    return Ue(() => {
      r.onToastAdd(), L = r.registerToast(g), T();
    }), bt(() => {
      window.clearTimeout(f.value), r.onToastRemove(), L == null || L();
    }), d_({
      onClose: _,
      toast: oa(n, "toast")
    }), (x, O) => {
      var U;
      return C(), D(fe, null, [v.value ? (C(), z(i_, {
        key: ((U = e.toast) == null ? void 0 : U.updateKey) ?? 0,
        role: "alert",
        "aria-live": e.type === "foreground" ? "assertive" : "polite"
      }, {
        default: $(() => [(C(!0), D(fe, null, Ve(v.value, (N, K) => (C(), D(fe, { key: K }, [ge(Y(N), 1)], 64))), 128))]),
        _: 1
      }, 8, ["aria-live"])) : te("v-if", !0), m(r).viewport.value || m(b) ? (C(), z(ms, {
        key: 1,
        to: m(r).viewport.value ?? "body",
        disabled: !!m(b)
      }, [j(m(s), null, {
        default: $(() => {
          var N;
          return [j(m(Te), Ee({
            ref: m(l),
            tabindex: "0"
          }, x.$attrs, {
            as: e.as,
            "as-child": e.asChild,
            "data-state": e.open ? "open" : "closed",
            "data-swipe-direction": m(r).swipeDirection.value,
            "data-status": (N = e.toast) == null ? void 0 : N.status,
            "data-expanded": m(r).expanded.value ? "" : void 0,
            "data-limited": S.value.limited ? "" : void 0,
            inert: S.value.limited || void 0,
            style: {
              ...m(r).disableSwipe.value ? void 0 : {
                userSelect: "none",
                touchAction: "none"
              },
              "--reka-toast-index": S.value.index,
              "--reka-toast-offset-y": `${S.value.offsetY}px`,
              "--reka-toast-height": g.height ? `${g.height}px` : void 0
            },
            onPointerdown: O[0] || (O[0] = tt((K) => {
              m(r).disableSwipe.value || (a.value = {
                x: K.clientX,
                y: K.clientY
              });
            }, ["left"])),
            onPointermove: O[1] || (O[1] = (K) => {
              if (m(r).disableSwipe.value || !a.value) return;
              const X = K.clientX - a.value.x, q = K.clientY - a.value.y, A = !!c.value, k = ["left", "right"].includes(m(r).swipeDirection.value), R = ["left", "up"].includes(m(r).swipeDirection.value) ? Math.min : Math.max, J = k ? R(0, X) : 0, G = k ? 0 : R(0, q), we = K.pointerType === "touch" ? 10 : 2, _e = {
                x: J,
                y: G
              }, Ke = {
                originalEvent: K,
                delta: _e
              };
              A ? (c.value = _e, m(vi)(m(a_), (Le) => o("swipeMove", Le), Ke)) : m(rc)(_e, m(r).swipeDirection.value, we) ? (c.value = _e, m(vi)(m(r_), (Le) => o("swipeStart", Le), Ke), K.target.setPointerCapture(K.pointerId)) : (Math.abs(X) > we || Math.abs(q) > we) && (a.value = null);
            }),
            onPointerup: O[2] || (O[2] = (K) => {
              if (m(r).disableSwipe.value) return;
              const X = c.value, q = K.target;
              if (q.hasPointerCapture(K.pointerId) && q.releasePointerCapture(K.pointerId), c.value = null, a.value = null, X) {
                const A = K.currentTarget, k = {
                  originalEvent: K,
                  delta: X
                };
                m(rc)(X, m(r).swipeDirection.value, m(r).swipeThreshold.value) ? m(vi)(m(c_), (R) => o("swipeEnd", R), k) : m(vi)(m(u_), (R) => o("swipeCancel", R), k), A == null || A.addEventListener("click", (R) => R.preventDefault(), { once: !0 });
              }
            })
          }), {
            default: $(() => [se(x.$slots, "default", {
              remaining: p.value,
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
}), p_ = f_, v_ = /* @__PURE__ */ he({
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
    const t = e, n = bp(), { forwardRef: o } = Re();
    return (l, i) => (C(), z(Qw, { "as-child": "" }, {
      default: $(() => [j(m(Te), Ee(t, {
        ref: m(o),
        type: e.as === "button" ? "button" : void 0,
        onClick: m(n).onClose
      }), {
        default: $(() => [se(l.$slots, "default")]),
        _: 3
      }, 16, ["type", "onClick"])]),
      _: 3
    }));
  }
}), h_ = v_, m_ = /* @__PURE__ */ he({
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
    const n = bp(null);
    return (o, l) => {
      var i;
      return o.$slots.default || !((i = m(n)) != null && i.toast.value) || m(n).toast.value.description ? (C(), z(m(Te), Pn(Ee({ key: 0 }, t)), {
        default: $(() => [se(o.$slots, "default", {}, () => {
          var s, r;
          return [ge(Y((r = (s = m(n)) == null ? void 0 : s.toast.value) == null ? void 0 : r.description), 1)];
        })]),
        _: 3
      }, 16)) : te("v-if", !0);
    };
  }
}), g_ = m_, y_ = /* @__PURE__ */ he({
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
    const n = e, o = t, { forwardRef: l } = Re(), i = /* @__PURE__ */ pn(n, "open", o, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), s = Jl(), r = M(() => n.toast ? n.toast.open : i.value), a = M(() => {
      var h;
      return ((h = n.toast) == null ? void 0 : h.type) ?? n.type;
    }), c = M(() => {
      var h, f;
      return ((h = n.toast) == null ? void 0 : h.status) === "loading" ? Number.POSITIVE_INFINITY : ((f = n.toast) == null ? void 0 : f.duration) ?? n.duration;
    });
    function u() {
      n.toast ? (s.toastStore.close(n.toast.id), o("update:open", !1)) : i.value = !1;
    }
    const d = V(!1);
    return de([() => n.toast, d], ([h, f]) => {
      h && !h.open && !f && s.toastStore.remove(h.id);
    }, { immediate: !0 }), (h, f) => (C(), z(m(ul), { present: e.forceMount || r.value }, {
      default: $(() => [j(p_, Ee({
        ref: m(l),
        open: r.value,
        type: a.value,
        as: e.as,
        "as-child": e.asChild,
        duration: c.value,
        toast: e.toast
      }, h.$attrs, {
        onVnodeMounted: f[0] || (f[0] = (p) => d.value = !0),
        onVnodeUnmounted: f[1] || (f[1] = (p) => d.value = !1),
        onClose: u,
        onPause: f[2] || (f[2] = (p) => o("pause")),
        onResume: f[3] || (f[3] = (p) => o("resume")),
        onEscapeKeyDown: f[4] || (f[4] = (p) => o("escapeKeyDown", p)),
        onSwipeStart: f[5] || (f[5] = (p) => {
          o("swipeStart", p), p.defaultPrevented || p.currentTarget.setAttribute("data-swipe", "start");
        }),
        onSwipeMove: f[6] || (f[6] = (p) => {
          if (o("swipeMove", p), !p.defaultPrevented) {
            const { x: y, y: w } = p.detail.delta, _ = p.currentTarget;
            _.setAttribute("data-swipe", "move"), _.style.setProperty("--reka-toast-swipe-move-x", `${y}px`), _.style.setProperty("--reka-toast-swipe-move-y", `${w}px`);
          }
        }),
        onSwipeCancel: f[7] || (f[7] = (p) => {
          if (o("swipeCancel", p), !p.defaultPrevented) {
            const y = p.currentTarget;
            y.setAttribute("data-swipe", "cancel"), y.style.removeProperty("--reka-toast-swipe-move-x"), y.style.removeProperty("--reka-toast-swipe-move-y"), y.style.removeProperty("--reka-toast-swipe-end-x"), y.style.removeProperty("--reka-toast-swipe-end-y");
          }
        }),
        onSwipeEnd: f[8] || (f[8] = (p) => {
          if (o("swipeEnd", p), !p.defaultPrevented) {
            const { x: y, y: w } = p.detail.delta, _ = p.currentTarget;
            _.setAttribute("data-swipe", "end"), _.style.removeProperty("--reka-toast-swipe-move-x"), _.style.removeProperty("--reka-toast-swipe-move-y"), _.style.setProperty("--reka-toast-swipe-end-x", `${y}px`), _.style.setProperty("--reka-toast-swipe-end-y", `${w}px`), u();
          }
        })
      }), {
        default: $(({ remaining: p, duration: y }) => [se(h.$slots, "default", {
          remaining: p,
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
}), b_ = y_, w_ = /* @__PURE__ */ he({
  __name: "FocusProxy",
  emits: ["focusFromOutsideViewport"],
  setup(e, { emit: t }) {
    const n = t, o = Jl();
    return (l, i) => (C(), z(m(Ta), {
      tabindex: "0",
      style: { position: "fixed" },
      onFocus: i[0] || (i[0] = (s) => {
        var c;
        const r = s.relatedTarget;
        !((c = m(o).viewport.value) != null && c.contains(r)) && n("focusFromOutsideViewport");
      })
    }, {
      default: $(() => [se(l.$slots, "default")]),
      _: 3
    }));
  }
}), ac = w_, __ = /* @__PURE__ */ he({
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
    const t = e, n = Fn(), { hotkey: o, label: l } = sn(t), { forwardRef: i, currentElement: s } = Re(), { CollectionSlot: r, getItems: a } = cl(), c = Jl(), u = M(() => c.toastCount.value > 0), d = V(), h = V(), f = V(!1);
    let p = !1;
    const y = /Key/g, w = /Digit/g, _ = M(() => o.value.join("+").replace(y, "").replace(w, "")), b = V();
    let v = null;
    const g = rt();
    let S;
    function T(q) {
      v = q, i(q);
    }
    const I = [
      "altKey",
      "ctrlKey",
      "metaKey",
      "shiftKey"
    ];
    function L(q, A) {
      return I.includes(A) ? q[A] : q.code === A || q.key === A;
    }
    go("keydown", (q) => {
      var k;
      o.value.length !== 0 && o.value.every((R) => L(q, R)) && ((k = g.value) == null || k.focus());
    }), Ue(() => {
      c.onViewportChange(s.value), g.value = s.value, S = new MutationObserver(() => {
        const q = Oa(v);
        q instanceof HTMLElement ? g.value = q : g.value && (c.focused.value = !1, x.value = !0, N() || U(g.value));
      }), S.observe(Yt(b), { childList: !0 });
    }), Ot(() => S == null ? void 0 : S.disconnect());
    const x = V(!1);
    de(g, (q) => {
      const A = c.viewport.value;
      if (!(!q || q === A)) {
        if (!A) {
          c.onViewportChange(q);
          return;
        }
        N() || U(A), c.focused.value = q.contains(Qe()), x.value = !0, c.onViewportChange(q);
      }
    }, { flush: "post" }), de([x, c.closingCount], ([q, A]) => {
      q && A === 0 && (c.hovering.value = !1, x.value = !1);
    }), de(u, (q) => {
      q || (c.hovering.value = !1, c.focused.value = !1, x.value = !1);
    });
    function O(q) {
      c.isClosePausedRef.value || (q == null || q.dispatchEvent(new CustomEvent(Br)), c.isClosePausedRef.value = !0);
    }
    function U(q) {
      c.isClosePausedRef.value && (q == null || q.dispatchEvent(new CustomEvent(jr)), c.isClosePausedRef.value = !1);
    }
    function N() {
      return !c.disableWindowBlurPause.value && !document.hasFocus();
    }
    go("focus", () => {
      f.value = !1;
      const q = g.value;
      u.value && q && (c.focused.value = q.contains(Qe())), K() || U(q);
    });
    function K() {
      const { focused: q, hovering: A, disableHoverPause: k, disableWindowBlurPause: R } = c;
      return q.value || p || !k.value && A.value && !x.value || !R.value && f.value;
    }
    de([c.disableHoverPause, c.disableWindowBlurPause], () => {
      u.value && (K() ? O(g.value) : U(g.value));
    }), Vt((q) => {
      const A = g.value;
      if (u.value && A) {
        const k = () => O(A), R = () => {
          c.disableHoverPause.value || O(A);
        }, J = () => {
          f.value = !0, c.disableWindowBlurPause.value || O(A);
        }, G = () => U(A), we = () => {
          c.disableHoverPause.value && (p = !0, O(A));
        }, _e = () => {
          p && (p = !1, K() || G());
        }, Ke = (me) => {
          const Ie = !A.contains(me.relatedTarget), at = c.disableWindowBlurPause.value && A.contains(Qe());
          Ie && !at && (c.focused.value = !1, K() || G());
        }, Le = () => {
          x.value = !0;
          const me = A.contains(Qe()), Ie = !c.disableWindowBlurPause.value && f.value;
          !me && !p && !Ie && G();
        }, Ae = () => {
          x.value = !1, c.hovering.value = !0;
        }, Ge = () => {
          c.focused.value = !0;
        }, xe = (me) => {
          var $e, qe, E;
          const Ie = me.altKey || me.ctrlKey || me.metaKey;
          if (me.key === "Tab" && !Ie) {
            const P = Qe(), H = me.shiftKey;
            if (me.target === A && H) {
              ($e = d.value) == null || $e.focus();
              return;
            }
            const ne = X({ tabbingDirection: H ? "backwards" : "forwards" });
            ki(Vf(ne, P)) ? me.preventDefault() : H ? (qe = d.value) == null || qe.focus() : (E = h.value) == null || E.focus();
          }
        };
        A.addEventListener("focusin", k), A.addEventListener("focusin", Ge), A.addEventListener("focusout", Ke), A.addEventListener("pointermove", R), A.addEventListener("pointermove", Ae), A.addEventListener("pointerleave", Le), A.addEventListener("keydown", xe), A.addEventListener("pointerdown", we), window.addEventListener("pointerup", _e), window.addEventListener("pointercancel", _e), window.addEventListener("blur", J), q(() => {
          A.removeEventListener("focusin", k), A.removeEventListener("focusin", Ge), A.removeEventListener("focusout", Ke), A.removeEventListener("pointermove", R), A.removeEventListener("pointermove", Ae), A.removeEventListener("pointerleave", Le), A.removeEventListener("keydown", xe), A.removeEventListener("pointerdown", we), window.removeEventListener("pointerup", _e), window.removeEventListener("pointercancel", _e), window.removeEventListener("blur", J), p = !1, N() || U(A);
        });
      }
    });
    function X({ tabbingDirection: q }) {
      const k = a().map((R) => R.ref).map((R) => {
        const J = [R, ...Xi(R)];
        return q === "forwards" ? J : J.reverse();
      });
      return (q === "forwards" ? k.reverse() : k).flat();
    }
    return (q, A) => (C(), z(m(wy), {
      ref_key: "branchRef",
      ref: b,
      role: "region",
      "aria-label": m(l) === void 0 ? m(n)("toastViewportLabel", { hotkey: _.value }) : typeof m(l) == "string" ? m(l).replace("{hotkey}", _.value) : m(l)(_.value),
      tabindex: "-1",
      style: zt({ pointerEvents: u.value ? void 0 : "none" })
    }, {
      default: $(() => [
        u.value ? (C(), z(ac, {
          key: 0,
          ref: (k) => {
            k && (d.value = m(Yt)(k));
          },
          onFocusFromOutsideViewport: A[0] || (A[0] = () => {
            const k = X({ tabbingDirection: "forwards" });
            m(ki)(k);
          })
        }, null, 512)) : te("v-if", !0),
        j(m(r), null, {
          default: $(() => [j(m(Te), Ee({
            ref: T,
            tabindex: "-1",
            as: e.as,
            "as-child": e.asChild,
            "data-expanded": m(c).expanded.value ? "" : void 0,
            style: { "--reka-toast-frontmost-height": m(c).frontmostHeight.value ? `${m(c).frontmostHeight.value}px` : void 0 }
          }, q.$attrs), {
            default: $(() => [se(q.$slots, "default")]),
            _: 3
          }, 16, [
            "as",
            "as-child",
            "data-expanded",
            "style"
          ])]),
          _: 3
        }),
        u.value ? (C(), z(ac, {
          key: 1,
          ref: (k) => {
            k && (h.value = m(Yt)(k));
          },
          onFocusFromOutsideViewport: A[1] || (A[1] = () => {
            const k = X({ tabbingDirection: "backwards" });
            m(ki)(k);
          })
        }, null, 512)) : te("v-if", !0)
      ]),
      _: 3
    }, 8, ["aria-label", "style"]));
  }
}), C_ = __;
const uc = Object.freeze({ tone: "success", duration: 0 }), x_ = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: uc.tone }, duration: { type: Number, default: uc.duration } },
  emits: ["dismiss"],
  setup(e) {
    return (t, n) => (C(), D(fe, null, [
      j(m(b_), {
        duration: e.duration || 1 / 0,
        class: "lab-toast",
        "data-tone": e.tone,
        "onUpdate:open": n[0] || (n[0] = (o) => !o && t.$emit("dismiss"))
      }, {
        default: $(() => [
          j(m(g_), null, {
            default: $(() => [
              ge(Y(e.message), 1)
            ]),
            _: 1
          }),
          j(m(h_), { "aria-label": "بستن" }, {
            default: $(() => [...n[1] || (n[1] = [
              ge("×", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["duration", "data-tone"]),
      j(m(C_), { class: "lab-toasts" })
    ], 64));
  }
}, lr = { fa: { requestError: "درخواست انجام نشد. دوباره تلاش کنید.", logout: "خروج انجام نشد. دوباره تلاش کنید.", login: "ایمیل یا رمز عبور درست نیست.", signup: "ایجاد حساب کاربری ممکن نشد. اطلاعات فرم را بررسی کنید.", rate: "کمی صبر کنید و دوباره تلاش کنید.", connection: "ارتباط با سرور برقرار نشد. دوباره تلاش کنید." } }, cc = document.documentElement.lang, ls = lr[cc] ?? lr[cc.split("-")[0]] ?? lr.fa, wp = Symbol.for("carvanak.panel-feedback");
function Va() {
  return dn(wp);
}
class so extends Error {
}
async function _p(e) {
  var o;
  if (!((o = e.headers.get("content-type")) != null && o.startsWith("application/problem+json")))
    return "";
  const t = await e.json().catch(() => null);
  if (!(t != null && t.errorCode) || t.status !== e.status) return "";
  const n = document.documentElement.lang === "fa" ? t.messageFa || (e.headers.get("content-language") === "fa" ? t.detail : "") : t.detail;
  return typeof n == "string" ? n : "";
}
async function $o(e) {
  if (!e.ok)
    throw new so(await _p(e) || ls.requestError);
}
const E_ = {
  class: "panel-feedback",
  dir: "rtl"
}, S_ = {
  __name: "PanelFeedback",
  setup(e) {
    const t = V([]);
    let n = 0;
    return il(wp, (o) => {
      !o || t.value.some((l) => l.message === o) || t.value.push({ message: o, id: ++n });
    }), (o, l) => (C(), z(m(o_), { label: "پیام" }, {
      default: $(() => [
        se(o.$slots, "default"),
        (C(), z(ms, { to: "body" }, [
          B("div", E_, [
            t.value.length ? (C(), z(x_, {
              key: t.value[0].id,
              message: t.value[0].message,
              tone: "danger",
              duration: 5500,
              onDismiss: l[0] || (l[0] = (i) => t.value.shift())
            }, null, 8, ["message"])) : te("", !0)
          ])
        ]))
      ]),
      _: 3
    }));
  }
}, ir = { fa: { loadError: "دریافت فهرست کاربران ممکن نشد. دوباره تلاش کنید.", pending: "در انتظار تأیید", active: "فعال", disabled: "غیرفعال", profileError: "خواندن نمایه ممکن نشد.", decodeError: "تصویر قابل خواندن نیست.", removeError: "حذف تصویر انجام نشد.", longName: "نام کامل با فاصله حداکثر ۹۰ نویسه و ۱۵۰ بایت است.", roleError: "دریافت نقش‌های قابل واگذاری ممکن نشد. دوباره تلاش کنید.", nameError: "نام معتبر وارد کنید.", phoneError: "شماره همراه ۱۱ رقمی با ۰۹ شروع می‌شود.", emailError: "ایمیل معتبر وارد کنید.", passwordError: "رمز باید حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت باشد.", confirmationError: "رمز و تکرار آن یکسان نیستند.", saveError: "ذخیره انجام نشد. دوباره تلاش کنید." } }, dc = document.documentElement.lang, Ct = ir[dc] ?? ir[dc.split("-")[0]] ?? ir.fa, io = {
  create: { label: "ایجاد", tone: "success", icon: "plus" },
  save: { label: "ثبت", tone: "success", icon: "check" },
  approve: { label: "تأیید", tone: "success", icon: "check" },
  view: { label: "مشاهده", tone: "info", icon: "eye" },
  edit: { label: "ویرایش", tone: "warning", icon: "pencil" },
  reject: { label: "رد", tone: "danger", icon: "x" },
  delete: { label: "حذف", tone: "danger", icon: "trash" },
  favorite: { label: "نشان‌کردن", tone: "accent", icon: "star" },
  cancel: { label: "انصراف", tone: "neutral", icon: "x" }
}, k_ = ["width", "height"], O_ = ["innerHTML"], A_ = ["href"], Me = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = dn("carvanak-icons", typeof icons > "u" ? null : icons);
    return (n, o) => (C(), D("svg", {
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
      m(t) ? (C(), D("g", {
        key: 0,
        innerHTML: Object.hasOwn(m(t), e.name) ? m(t)[e.name] : null
      }, null, 8, O_)) : (C(), D("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, A_))
    ], 8, k_));
  }
}, T_ = { class: "lab-choice" }, P_ = { key: 0 }, Ba = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ At({ kind: String, mixed: Boolean }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Bt(e, "modelValue");
    return (n, o) => (C(), D("label", T_, [
      e.kind === "switch" ? (C(), z(m(Ww), Ee({
        key: 0,
        modelValue: t.value,
        "onUpdate:modelValue": o[0] || (o[0] = (l) => t.value = l)
      }, n.$attrs), {
        default: $(() => [
          j(m(Gw))
        ]),
        _: 1
      }, 16, ["modelValue"])) : (C(), z(m(mp), Ee({ key: 1 }, n.$attrs, {
        "model-value": e.mixed ? "indeterminate" : t.value,
        "onUpdate:modelValue": o[1] || (o[1] = (l) => t.value = l)
      }), {
        default: $(() => [
          j(m(gp), null, {
            default: $(() => [
              e.mixed ? (C(), D("span", P_, "−")) : (C(), z(Me, {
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
      se(n.$slots, "default")
    ]));
  }
}), sr = Object.freeze({
  maxMB: 8,
  maxFiles: 5,
  automatic: !1
}), rr = Object.freeze({
  tone: "primary",
  variant: "solid",
  size: "md",
  state: "normal"
}), R_ = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], I_ = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, He = {
  __name: "Button",
  props: {
    type: { default: "button" },
    tone: { default: rr.tone },
    variant: { default: rr.variant },
    size: { default: rr.size },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, n) => (C(), D("button", {
      type: e.type,
      class: ot(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (C(), D("span", I_)) : se(t.$slots, "icon", { key: 1 }),
      se(t.$slots, "default")
    ], 10, R_));
  }
}, $_ = ["role"], F_ = {
  "aria-hidden": "true",
  width: "100",
  height: "76",
  viewBox: "0 0 100 76",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": "2"
}, M_ = ["stroke"], D_ = {
  key: 0,
  d: "M69 40v7m0 5h.1"
}, L_ = {
  key: 1,
  d: "m79 56 10 10"
}, Cp = {
  __name: "Empty",
  props: { title: String, error: Boolean },
  setup(e) {
    return (t, n) => (C(), D("div", {
      class: "lab-result",
      role: e.error ? "alert" : "status"
    }, [
      se(t.$slots, "icon", {}, () => [
        (C(), D("svg", F_, [
          n[1] || (n[1] = Nd('<ellipse cx="49" cy="67" rx="38" ry="4" fill="var(--soft)"></ellipse><g stroke="var(--primary-text)"><path d="M22 20q0-5 5-5h13l6 7h27q5 0 5 5v30H22Z" fill="var(--primary-soft)"></path><rect x="30" y="12" width="37" height="41" rx="4" fill="var(--bg)" transform="rotate(-7 49 32)"></rect><path d="m38 23 19-2m-18 9 12-1" opacity=".6"></path><path d="M16 36q-1-4 4-4h52q4 0 5 4l4 24H25q-4 0-5-4Z" fill="var(--primary-soft)"></path></g><path d="M12 16h8m-4-4v8m62-8 3-4m3 11 5-1" stroke="var(--accent)"></path>', 3)),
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
            e.error ? (C(), D("path", D_)) : (C(), D("path", L_))
          ], 8, M_)
        ]))
      ]),
      B("strong", null, Y(e.title), 1),
      se(t.$slots, "default")
    ], 8, $_));
  }
}, q_ = ["multiple", "accept"], N_ = { key: 0 }, V_ = { key: 1 }, B_ = {
  key: 0,
  role: "alert"
}, j_ = ["data-state"], U_ = ["src", "onError"], H_ = { class: "between" }, K_ = { role: "status" }, W_ = { dir: "ltr" }, z_ = {
  key: 2,
  class: "row"
}, G_ = {
  key: 2,
  role: "status"
}, Y_ = { key: 3 }, X_ = {
  __name: "UploadDemo",
  props: {
    preview: Boolean,
    upload: Function,
    single: Boolean,
    automatic: { type: Boolean, default: sr.automatic },
    maxFiles: { type: Number, default: sr.maxFiles },
    extensions: String,
    destination: String,
    maxMB: { type: Number, default: sr.maxMB }
  },
  emits: ["complete"],
  setup(e, { emit: t }) {
    const n = e, o = t, l = V([]), i = V(), s = V(!1), r = V(!1), a = V([]);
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
      if (s.value = !1, a.value = [], n.single && _.length > 1) {
        a.value = ["یک فایل انتخاب کنید"], i.value.value = "";
        return;
      }
      for (const b of _) {
        const v = b.name.lastIndexOf("."), S = (n.extensions ? v > 0 && n.extensions.split(",").includes(b.name.slice(v).toLowerCase()) : d.includes(b.type)) ? b.size ? b.size > n.maxMB * 1048576 ? "بیش از " + n.maxMB.toLocaleString("fa") + " مگابایت" : l.value.some(
          (T) => T.file.name === b.name && T.file.size === b.size && T.file.lastModified === b.lastModified
        ) ? "فایل تکراری است" : !n.automatic && l.value.length >= n.maxFiles ? "حداکثر " + n.maxFiles.toLocaleString("fa") + " فایل" : "" : "فایل خالی است" : "نوع فایل مجاز نیست";
        if (S) {
          a.value.push(b.name + " · " + S);
          continue;
        }
        if (n.single) for (const T of l.value) p(T);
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
    function f(_) {
      URL.revokeObjectURL(_.url), _.url = null;
    }
    function p(_) {
      var b;
      (b = _.controller) == null || b.abort(), _.url && URL.revokeObjectURL(_.url), l.value = l.value.filter((v) => v.id !== _.id);
    }
    async function y(_) {
      if (_.state === "cancelled" && (_.percent = 0), _.state = "sending", n.preview) return;
      const b = new AbortController();
      _.controller = b;
      try {
        if (n.upload && await n.upload(_.file, {
          signal: b.signal,
          destination: _.destination,
          progress: (v) => {
            b.signal.aborted || (_.percent = Math.max(0, Math.min(100, v)));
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
    return bt(() => {
      clearInterval(w), l.value.forEach((_) => {
        var b;
        (b = _.controller) == null || b.abort(), _.url && URL.revokeObjectURL(_.url);
      });
    }), (_, b) => (C(), D("div", {
      class: ot(["upload-demo", { single: e.single }])
    }, [
      B("input", {
        type: "file",
        multiple: !e.single,
        hidden: "",
        ref_key: "input",
        ref: i,
        accept: e.extensions || d.join(","),
        onChange: b[0] || (b[0] = (v) => h(v.target.files))
      }, null, 40, q_),
      B("button", {
        type: "button",
        class: ot(["upload-zone", { over: s.value }]),
        onClick: b[1] || (b[1] = (v) => i.value.click()),
        onDragover: b[2] || (b[2] = tt((v) => s.value = !0, ["prevent"])),
        onDragleave: b[3] || (b[3] = (v) => s.value = !1),
        onDrop: b[4] || (b[4] = tt((v) => h(v.dataTransfer.files), ["prevent"]))
      }, [
        j(Cp, { title: "انتخاب فایل یا رها کردن اینجا" }),
        e.extensions ? (C(), D("small", N_, "هر فایل تا " + Y(e.maxMB.toLocaleString("fa")) + " مگابایت", 1)) : (C(), D("small", V_, "تا " + Y(e.maxFiles.toLocaleString("fa")) + " فایل JPG، PNG، WebP یا PDF · هر فایل تا " + Y(e.maxMB.toLocaleString("fa")) + " مگابایت", 1))
      ], 34),
      a.value.length ? (C(), D("div", B_, [
        (C(!0), D(fe, null, Ve(a.value, (v, g) => (C(), D("p", { key: g }, [
          B("bdi", null, Y(v), 1)
        ]))), 128))
      ])) : te("", !0),
      (C(!0), D(fe, null, Ve(l.value, (v) => (C(), D("article", {
        key: v.id,
        "data-state": v.state
      }, [
        v.url ? (C(), D("img", {
          key: 0,
          src: v.url,
          alt: "",
          onError: (g) => f(v)
        }, null, 40, U_)) : (C(), z(Me, {
          key: 1,
          name: "clipboard-list",
          size: 24
        })),
        B("div", null, [
          B("bdi", null, Y(v.file.name), 1),
          j(m(Vw), {
            "model-value": v.percent,
            "aria-label": v.file.name
          }, {
            default: $(() => [
              j(m(jw), {
                style: zt({ width: v.percent + "%" })
              }, null, 8, ["style"])
            ]),
            _: 2
          }, 1032, ["model-value", "aria-label"]),
          B("div", H_, [
            B("small", K_, Y(u[v.state]) + " · " + Y(v.percent.toLocaleString("fa")) + "٪", 1),
            B("small", W_, Y(v.file.size >= 1048576 ? (v.file.size / 1048576).toFixed(1) + "M" : Math.ceil(v.file.size / 1024) + "k"), 1)
          ])
        ]),
        e.automatic ? te("", !0) : (C(), D("div", z_, [
          v.state === "sending" ? (C(), z(He, {
            key: 0,
            tone: "warning",
            size: "sm",
            variant: "soft",
            onClick: (g) => {
              var S;
              (S = v.controller) == null || S.abort(), v.state = "paused";
            }
          }, {
            default: $(() => [...b[6] || (b[6] = [
              ge("توقف", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : v.state !== "done" ? (C(), z(He, {
            key: 1,
            size: "sm",
            onClick: (g) => y(v)
          }, {
            default: $(() => [
              ge(Y({ failed: "تلاش مجدد", paused: "ادامه", cancelled: "شروع دوباره" }[v.state] || "بارگذاری"), 1)
            ]),
            _: 2
          }, 1032, ["onClick"])) : te("", !0),
          ["paused", "sending"].includes(v.state) ? (C(), z(He, {
            key: 2,
            size: "sm",
            variant: "soft",
            tone: "danger",
            onClick: (g) => {
              var S;
              (S = v.controller) == null || S.abort(), v.state = "cancelled", v.percent = 0;
            }
          }, {
            default: $(() => [...b[7] || (b[7] = [
              ge("لغو", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : (C(), z(He, {
            key: 3,
            size: "sm",
            variant: "solid",
            tone: "danger",
            "icon-label": "حذف " + v.file.name,
            onClick: (g) => p(v)
          }, {
            icon: $(() => [
              j(Me, { name: "trash" })
            ]),
            _: 1
          }, 8, ["icon-label", "onClick"]))
        ]))
      ], 8, j_))), 128)),
      e.preview && !e.automatic ? (C(), z(Ba, {
        key: 1,
        kind: "switch",
        modelValue: r.value,
        "onUpdate:modelValue": b[5] || (b[5] = (v) => r.value = v)
      }, {
        default: $(() => [...b[8] || (b[8] = [
          ge("شبیه‌سازی یک بار قطع ارتباط", -1)
        ])]),
        _: 1
      }, 8, ["modelValue"])) : te("", !0),
      e.automatic && l.value.some((v) => v.state === "sending") ? (C(), D("small", G_, "با بستن پنجره، بارگذاری‌های ناتمام لغو می‌شوند.")) : te("", !0),
      e.preview && !e.automatic ? (C(), D("small", Y_, "این نمونه محلی است. فایلی ارسال یا ذخیره نمی‌شود.")) : te("", !0)
    ], 2));
  }
}, wl = Object.freeze({
  searchable: !0,
  grouped: !0,
  clearable: !0,
  multiple: !1,
  placeholder: "انتخاب کنید"
});
function ro(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const J_ = {
  key: 0,
  class: "lab-caption"
}, Z_ = ["disabled", "onClick"], Q_ = ["disabled"], e1 = { key: 0 }, t1 = { key: 1 }, n1 = {
  key: 0,
  class: "lab-choice option-check",
  "aria-hidden": "true",
  inert: ""
}, ja = {
  __name: "ComboBox",
  props: /* @__PURE__ */ At({
    showLabel: Boolean,
    label: String,
    options: Array,
    searchable: { type: Boolean, default: wl.searchable },
    multiple: { type: Boolean, default: wl.multiple },
    grouped: { type: Boolean, default: wl.grouped },
    clearable: { type: Boolean, default: wl.clearable },
    disabled: Boolean,
    required: Boolean,
    loading: Boolean,
    max: Number,
    navigation: Boolean,
    placeholder: { default: wl.placeholder }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ At(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, o = V(), l = V(document.documentElement.dir || "rtl"), i = V(!1), s = V(!1);
    Ue(() => {
      var _, b, v, g;
      l.value = getComputedStyle(o.value.$el.closest(".lab-combo").parentElement).direction, i.value = !!((b = (_ = o.value) == null ? void 0 : _.$el) != null && b.closest(".page-size")), s.value = !!((g = (v = o.value) == null ? void 0 : v.$el) != null && g.closest("dialog"));
    });
    const r = Bt(e, "modelValue"), a = t, c = V(""), u = M(
      () => n.options.map(
        (_) => typeof _ == "string" ? { label: _, value: _ } : _
      )
    ), d = M(
      () => n.multiple ? r.value ?? [] : [r.value]
    ), h = M(() => {
      const _ = /* @__PURE__ */ new Map();
      for (const b of u.value) {
        if (!ro(b.label).includes(ro(c.value))) continue;
        const v = n.grouped ? b.group || "سایر" : "";
        _.has(v) || _.set(v, []), _.get(v).push(b);
      }
      return Array.from(_);
    });
    function f(_) {
      var b;
      return ((b = u.value.find((v) => v.value === _)) == null ? void 0 : b.label) ?? "";
    }
    function p(_) {
      n.navigation ? a("navigate", _) : r.value = _, c.value = "";
    }
    function y(_) {
      c.value = _, a("search", _);
    }
    function w() {
      n.multiple && !c.value && p(d.value.slice(0, -1));
    }
    return (_, b) => (C(), D(fe, null, [
      e.showLabel ? (C(), D("span", J_, Y(e.label), 1)) : te("", !0),
      j(m(F0), {
        class: "lab-combo",
        dir: l.value,
        multiple: e.multiple,
        "model-value": r.value,
        disabled: e.disabled,
        "open-on-click": "",
        "ignore-filter": "",
        "onUpdate:modelValue": p,
        "onUpdate:open": b[2] || (b[2] = (v) => !v && y(""))
      }, {
        default: $(() => [
          j(m(D0), {
            ref_key: "anchor",
            ref: o,
            class: "lab-anchor"
          }, {
            default: $(() => [
              e.multiple ? (C(!0), D(fe, { key: 0 }, Ve(d.value, (v) => (C(), D("button", {
                key: v,
                class: "lab-token",
                type: "button",
                disabled: e.disabled,
                onClick: tt((g) => p(d.value.filter((S) => S !== v)), ["stop"])
              }, Y(f(v)) + " × ", 9, Z_))), 128)) : te("", !0),
              j(m(W0), {
                "aria-label": e.label,
                "aria-required": e.required,
                readonly: !e.searchable,
                "display-value": e.multiple ? () => "" : f,
                placeholder: e.multiple && d.value.length ? "" : e.placeholder,
                onInput: b[0] || (b[0] = (v) => y(v.target.value)),
                onKeydown: pt(w, ["backspace"])
              }, null, 8, ["aria-label", "aria-required", "readonly", "display-value", "placeholder"]),
              e.clearable && d.value.some((v) => v != null) ? (C(), D("button", {
                key: 1,
                type: "button",
                "aria-label": "پاک کردن انتخاب",
                disabled: e.disabled,
                onClick: b[1] || (b[1] = tt((v) => p(e.multiple ? [] : null), ["stop"]))
              }, " × ", 8, Q_)) : te("", !0),
              j(m(nw), { "aria-label": "گزینه‌ها" }, {
                default: $(() => [
                  j(Me, {
                    name: "chevron-down",
                    size: 16
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 512),
          j(m(ew), { disabled: s.value }, {
            default: $(() => [
              j(m(B0), {
                class: ot(["lab-popup lab-options", { "lab-page-options": i.value }]),
                dir: l.value,
                position: "popper",
                "side-offset": 5,
                "collision-padding": 10
              }, {
                default: $(() => [
                  j(m(iw), null, {
                    default: $(() => [
                      e.loading ? (C(), D("p", e1, "در حال بارگذاری…")) : h.value.length ? (C(!0), D(fe, { key: 2 }, Ve(h.value, ([v, g]) => (C(), z(m(H0), { key: v }, {
                        default: $(() => [
                          v ? (C(), z(m(Z0), { key: 0 }, {
                            default: $(() => [
                              ge(Y(v), 1)
                            ]),
                            _: 2
                          }, 1024)) : te("", !0),
                          (C(!0), D(fe, null, Ve(g, (S) => (C(), z(m(G0), {
                            key: S.value,
                            value: S.value,
                            disabled: S.disabled || !!(e.multiple && e.max && d.value.length >= e.max && !d.value.includes(S.value))
                          }, {
                            default: $(() => [
                              e.multiple ? (C(), D("span", n1, [
                                j(m(mp), {
                                  as: "span",
                                  tabindex: "-1",
                                  "model-value": d.value.includes(S.value)
                                }, {
                                  default: $(() => [
                                    j(m(gp), null, {
                                      default: $(() => [
                                        j(Me, {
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
                              ge(" " + Y(S.label), 1),
                              !i.value && !e.multiple ? (C(), z(m(X0), { key: 1 }, {
                                default: $(() => [
                                  j(Me, {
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
                      }, 1024))), 128)) : (C(), D("p", t1, "نتیجه‌ای پیدا نشد"))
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
}, Wo = {
  __name: "SelectBox",
  setup(e) {
    const t = V(), n = rt([]), o = V(), l = V(""), i = V(!1), s = V(!1);
    let r = "";
    function a() {
      var p, y, w;
      const u = (p = t.value) == null ? void 0 : p.querySelector("select");
      if (!u) return;
      const d = Array.from(u.options, (_, b) => ({ label: _.label, value: b, disabled: _.disabled })), h = JSON.stringify(d);
      h !== r && (n.value = d, r = h), o.value = u.selectedIndex < 0 ? null : u.selectedIndex, i.value = u.disabled, s.value = u.required && !u.value;
      const f = u.closest("label");
      l.value = u.getAttribute("aria-label") || ((w = (y = f == null ? void 0 : f.firstChild) == null ? void 0 : y.textContent) == null ? void 0 : w.trim()) || u.name || "انتخاب";
    }
    function c(u) {
      const d = t.value.querySelector("select");
      d.selectedIndex = u, d.dispatchEvent(new Event("change", { bubbles: !0 })), We(a);
    }
    return Ue(a), fn(a), (u, d) => (C(), D("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      B("span", {
        hidden: "",
        onChange: a,
        onInvalidCapture: d[0] || (d[0] = tt((h) => {
          var f;
          return (f = t.value.querySelector("input")) == null ? void 0 : f.focus();
        }, ["prevent"]))
      }, [
        se(u.$slots, "default")
      ], 32),
      j(ja, {
        label: l.value,
        options: n.value,
        disabled: i.value,
        required: s.value,
        searchable: n.value.length > 6,
        grouped: !1,
        clearable: !1,
        "model-value": o.value,
        "onUpdate:modelValue": c
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, o1 = { class: "ck-field" }, l1 = ["aria-required", "id", "aria-describedby", "aria-invalid"], i1 = ["value"], s1 = ["aria-required", "id", "aria-describedby", "aria-invalid"], r1 = ["aria-required", "id", "aria-describedby", "aria-invalid"], a1 = ["id", "role"], u1 = { key: 1 }, Zt = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = Bt(e, "modelValue"), n = Kl();
    return (o, l) => (C(), D("div", o1, [
      j(m(uw), { for: m(n) }, {
        default: $(() => [
          ge(Y(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (C(), z(Wo, { key: 0 }, {
        default: $(() => [
          St(B("select", Ee(o.$attrs, {
            "aria-required": !!o.$attrs.required || o.$attrs.required === "",
            id: m(n),
            "onUpdate:modelValue": l[0] || (l[0] = (i) => t.value = i),
            "aria-describedby": m(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (C(!0), D(fe, null, Ve(e.options, (i) => (C(), D("option", {
              key: i,
              value: i
            }, Y(i), 9, i1))), 128))
          ], 16, l1), [
            [Ko, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? St((C(), D("textarea", Ee({ key: 1 }, o.$attrs, {
        "aria-required": !!o.$attrs.required || o.$attrs.required === "",
        id: m(n),
        "onUpdate:modelValue": l[1] || (l[1] = (i) => t.value = i),
        "aria-describedby": m(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, s1)), [
        [mo, t.value]
      ]) : St((C(), D("input", Ee({ key: 2 }, o.$attrs, {
        "aria-required": !!o.$attrs.required || o.$attrs.required === "",
        id: m(n),
        "onUpdate:modelValue": l[2] || (l[2] = (i) => t.value = i),
        "aria-describedby": m(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, r1)), [
        [wa, t.value]
      ]),
      se(o.$slots, "action", { id: m(n) }),
      St(B("small", {
        id: m(n) + "-hint",
        class: ot({ "ck-error": e.error }),
        role: e.error ? "alert" : e.help ? "status" : void 0
      }, [
        !e.error && e.help ? se(o.$slots, "hintIcon", { key: 0 }) : te("", !0),
        ge(Y(e.error || e.help), 1),
        e.counter && !e.error && o.$attrs.maxlength ? (C(), D("span", u1, Y(String(t.value ?? "").length) + " از " + Y(o.$attrs.maxlength) + " نویسه", 1)) : te("", !0)
      ], 10, a1), [
        [Mt, e.error || e.help || e.counter]
      ])
    ]));
  }
}), fc = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ At({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Bt(e, "modelValue"), n = V(!1);
    return de(t, (o) => {
      o || (n.value = !1);
    }), (o, l) => (C(), z(Zt, Ee({
      modelValue: t.value,
      "onUpdate:modelValue": l[1] || (l[1] = (i) => t.value = i)
    }, o.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: $(({ id: i }) => [
        j(He, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": i,
          "aria-pressed": n.value,
          onClick: l[0] || (l[0] = (s) => n.value = !n.value)
        }, {
          default: $(() => [
            j(Me, {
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
}), hi = Object.freeze({
  drawer: !1,
  header: !0,
  close: !0,
  footer: !0
}), c1 = {
  key: 0,
  class: "dialog-head"
}, d1 = { class: "dialog-body" }, f1 = {
  key: 2,
  class: "dialog-actions"
}, jl = {
  __name: "Overlay",
  props: /* @__PURE__ */ At({
    title: String,
    drawer: { type: Boolean, default: hi.drawer },
    header: { type: Boolean, default: hi.header },
    close: { type: Boolean, default: hi.close },
    footer: { type: Boolean, default: hi.footer },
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
    function l(i) {
      n != null && n.isConnected && (i.preventDefault(), n.focus());
    }
    return (i, s) => (C(), z(m(sy), {
      open: t.value,
      "onUpdate:open": s[0] || (s[0] = (r) => t.value = r)
    }, {
      default: $(() => [
        j(m(Vy), null, {
          default: $(() => [
            j(m(Ly), { class: "lab-mask" }),
            j(m($y), {
              class: ot(["lab-dialog", { "lab-drawer": e.drawer }]),
              "aria-describedby": void 0,
              onOpenAutoFocus: o,
              onCloseAutoFocus: l
            }, {
              default: $(() => [
                e.header && (e.title || e.close) ? (C(), D("div", c1, [
                  e.title ? (C(), z(m(Gu), { key: 0 }, {
                    default: $(() => [
                      ge(Y(e.title), 1)
                    ]),
                    _: 1
                  })) : te("", !0),
                  e.close ? (C(), z(m(ay), {
                    key: 1,
                    "aria-label": "بستن"
                  }, {
                    default: $(() => [...s[1] || (s[1] = [
                      ge("×", -1)
                    ])]),
                    _: 1
                  })) : te("", !0)
                ])) : te("", !0),
                !e.header || !e.title ? (C(), z(m(Gu), {
                  key: 1,
                  class: "dialog-hidden"
                }, {
                  default: $(() => [
                    ge(Y(e.label), 1)
                  ]),
                  _: 1
                })) : te("", !0),
                B("div", d1, [
                  se(i.$slots, "default")
                ]),
                e.footer && i.$slots.footer ? (C(), D("div", f1, [
                  se(i.$slots, "footer")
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
}, p1 = {
  pagination: !0,
  size: !0,
  sort: !0,
  search: !0
}, v1 = { class: "dt-photo" }, h1 = ["src", "alt"], pc = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, n = V(!1);
    return de(
      () => t.src,
      () => n.value = !1
    ), (o, l) => (C(), D("span", v1, [
      e.src && !n.value ? (C(), D("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: l[0] || (l[0] = (i) => n.value = !0)
      }, null, 40, h1)) : (C(), z(Me, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function m1(e, t, { search: n = "", filters: o = {}, sort: l = [], locale: i = "fa" }) {
  const s = ro(n), r = t.filter((d) => d.searchable !== !1), a = [];
  for (const { key: d, type: h } of t) {
    const f = o[d];
    if (f != null) {
      if (h === "number" || h === "date") {
        const p = h === "number" ? (y) => Number(
          String(y).replace(/[۰-۹٠-٩]/g, (w) => w.charCodeAt(0) & 15)
        ) : String;
        for (const y of ["min", "max"]) {
          if (f[y] == null || f[y] === "") continue;
          const w = p(f[y]);
          a.push(
            (_) => _[d] != null && _[d] !== "" && (y === "min" ? p(_[d]) >= w : p(_[d]) <= w)
          );
        }
      } else if (Array.isArray(f)) {
        if (f.length) {
          const p = new Set(f);
          a.push((y) => p.has(y[d]));
        }
      } else if (ro(f)) {
        const p = ro(f);
        a.push((y) => ro(y[d]).includes(p));
      }
    }
  }
  const c = s || a.length ? e.filter(
    (d) => a.every((h) => h(d)) && (!s || r.some((h) => ro(d[h.key]).includes(s)))
  ) : e;
  if (!l.length) return c;
  const u = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return c.slice().sort((d, h) => {
    for (const { key: f, desc: p } of l) {
      const y = d[f], w = h[f];
      if (y == null && w == null) continue;
      if (y == null || w == null) return y == null ? 1 : -1;
      const _ = typeof y == "number" && typeof w == "number" ? y - w : u(y, w);
      if (_) return p ? -_ : _;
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
function mi(e, t = {}) {
  const n = e.map((i) => i.key), o = (i) => Array.isArray(i) ? [...new Set(i.filter((s) => n.includes(s)))] : [], l = o(t == null ? void 0 : t.hidden);
  return {
    order: [.../* @__PURE__ */ new Set([...o(t == null ? void 0 : t.order), ...n])],
    hidden: l.length === n.length ? [] : l,
    pin: n.includes(t == null ? void 0 : t.pin) ? t.pin : null,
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
const po = ({ tone: e = "neutral", removeLabel: t }, { slots: n, emit: o }) => {
  var l;
  return ft("span", { class: "pill", "data-tone": e }, [
    (l = n.default) == null ? void 0 : l.call(n),
    t && ft(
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
po.props = ["tone", "removeLabel"];
po.emits = ["remove"];
const tl = ({ tone: e = "info", toast: t, dismissible: n }, { slots: o, emit: l }) => {
  var i;
  return ft(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (i = o.default) == null ? void 0 : i.call(o),
      (t || n) && ft(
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
tl.props = { tone: String, toast: Boolean, dismissible: Boolean };
tl.emits = ["dismiss"];
const Ur = ({ skeleton: e, label: t = "در حال بارگذاری" }) => ft("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  ft("span", { class: e ? "ck-hidden" : "ck-spin" }),
  ft("span", { class: e ? "ck-hidden" : "" }, t)
]);
Ur.props = { skeleton: Boolean, label: String };
const xp = ({ items: e, label: t = "مسیر صفحه" }) => ft(
  "nav",
  { "aria-label": t, class: "ck-path" },
  e.map(
    ({ text: n, href: o, onClick: l }, i) => i === e.length - 1 ? ft("span", { "aria-current": "page" }, n) : ft("a", { href: o, onClick: l }, n)
  )
);
xp.props = ["items", "label"];
const ar = Object.freeze({
  edges: !0,
  locale: "fa",
  siblings: 1
}), w1 = {
  __name: "Pagination",
  props: /* @__PURE__ */ At({
    total: Number,
    edges: { type: Boolean, default: ar.edges },
    siblings: { type: Number, default: ar.siblings },
    label: { default: "صفحه‌بندی" },
    locale: { default: ar.locale }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Bt(e, "modelValue");
    return (n, o) => (C(), z(m(ww), {
      page: t.value,
      "onUpdate:page": o[0] || (o[0] = (l) => t.value = l),
      total: e.total,
      "items-per-page": 1,
      "aria-label": e.label,
      "show-edges": !1,
      "sibling-count": e.siblings
    }, {
      default: $(() => [
        j(m(Aw), { class: "ck-pages lab-pages" }, {
          default: $(({ items: l }) => [
            e.edges ? (C(), z(m(Cw), {
              key: 0,
              "aria-label": "اول"
            }, {
              default: $(() => [...o[1] || (o[1] = [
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
            j(m(Fw), { "aria-label": "قبلی" }, {
              default: $(() => [
                j(Me, { name: "chevron-left" })
              ]),
              _: 1
            }),
            (C(!0), D(fe, null, Ve(l, (i, s) => (C(), D(fe, { key: s }, [
              i.type === "page" ? (C(), z(m(Pw), {
                key: 0,
                value: i.value,
                "aria-label": "صفحهٔ " + i.value.toLocaleString(e.locale)
              }, {
                default: $(() => [
                  ge(Y(i.value.toLocaleString(e.locale)), 1)
                ]),
                _: 2
              }, 1032, ["value", "aria-label"])) : (C(), z(m(gw), {
                key: 1,
                index: s
              }, {
                default: $(() => [...o[2] || (o[2] = [
                  ge("…", -1)
                ])]),
                _: 1
              }, 8, ["index"]))
            ], 64))), 128)),
            j(m(Iw), { "aria-label": "بعدی" }, {
              default: $(() => [
                j(Me, { name: "chevron-left" })
              ]),
              _: 1
            }),
            e.edges ? (C(), z(m(Ew), {
              key: 1,
              "aria-label": "آخر"
            }, {
              default: $(() => [...o[3] || (o[3] = [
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
}, _1 = ["aria-label", "placeholder", "onKeydown"], C1 = ["aria-label"], x1 = {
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
    const t = e, n = Bt(e, "modelValue"), o = V(n.value), l = V();
    let i;
    de(n, (c) => {
      clearTimeout(i), o.value = c;
    });
    function s() {
      clearTimeout(i), n.value = o.value;
    }
    function r() {
      o.value = "", s();
    }
    function a() {
      clearTimeout(i), i = setTimeout(s, t.delay);
    }
    return bt(() => clearTimeout(i)), (c, u) => (C(), D("div", {
      class: "ck-search",
      onClick: u[2] || (u[2] = (d) => l.value.focus())
    }, [
      se(c.$slots, "default"),
      St(B("input", {
        ref_key: "field",
        ref: l,
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": u[0] || (u[0] = (d) => o.value = d),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: a,
        onKeydown: [
          pt(tt(s, ["prevent"]), ["enter"]),
          pt(tt(r, ["prevent"]), ["esc"])
        ]
      }, null, 40, _1), [
        [mo, o.value]
      ]),
      e.clearLabel && o.value ? (C(), D("button", {
        key: 0,
        type: "button",
        class: "clear-query",
        "aria-label": e.clearLabel,
        onClick: u[1] || (u[1] = (d) => {
          r(), l.value.focus();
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
      ])], 8, C1)) : te("", !0)
    ]));
  }
}, E1 = Object.freeze({ calendar: "persian" }), Gn = 864e5, S1 = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), k1 = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), Do = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function $s(e) {
  const {
    month: t,
    day: n,
    year: o
  } = Object.fromEntries(
    S1.formatToParts(e * Gn).map((l) => [l.type, Number(l.value)])
  );
  return { year: o, month: t, date: n };
}
const Hr = (e) => new Date(e * Gn).toISOString().slice(0, 10), gi = (e) => Date.parse(e + "T00:00:00Z") / Gn;
function ur() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / Gn;
}
function O1(e) {
  const { year: t, month: n, date: o } = $s(e);
  return Do(
    [t, String(n).padStart(2, "0"), String(o).padStart(2, "0")].join(
      "/"
    )
  );
}
function Fs(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / Gn;
  return n - $s(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const vc = Fs(1200), hc = Fs(1600) - 1, cr = (e) => (e % 7 + 12) % 7;
function Ep(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function A1(e) {
  const t = Ep(e);
  if (!t) return null;
  const [n, o, l] = t;
  if (n < 1200 || n > 1599 || o < 1 || o > 12 || l < 1 || l > 31) return null;
  const i = Fs(n, o) + l - 1;
  return $s(i).month === o ? i : null;
}
const T1 = { months: k1, parts: $s, start: Fs, display: O1, parse: A1 }, Sp = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * Gn);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / Gn;
  },
  display(e) {
    return Do(Hr(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = Ep(e);
    if (!t) return null;
    const [n, o, l] = t;
    if (n < 1e3 || o < 1 || o > 12 || l < 1 || l > 31) return null;
    const i = Date.UTC(n, o - 1, l) / Gn;
    return Sp.parts(i).month === o ? i : null;
  }
}, P1 = { class: "ck-field" }, R1 = ["for"], I1 = { class: "ck-date" }, $1 = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], F1 = ["aria-label", "disabled"], M1 = ["id"], D1 = ["aria-label"], L1 = { class: "between" }, q1 = { class: "ck-month" }, N1 = ["disabled"], V1 = ["value"], B1 = ["value", "disabled"], j1 = ["value"], U1 = ["value"], H1 = ["disabled"], K1 = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], W1 = { class: "ck-actions" }, z1 = ["disabled"], mc = {
  __name: "DatePicker",
  props: /* @__PURE__ */ At({
    label: { default: "تاریخ" },
    calendar: { default: E1.calendar },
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
    const t = e, n = M(
      () => t.calendar === "gregory" ? Sp : T1
    ), o = (R) => n.value.parts(R), l = (R, J) => n.value.start(R, J), i = (R) => n.value.display(R), s = (R) => n.value.parse(R), r = M(() => n.value.months), a = Bt(e, "modelValue"), c = Kl(), u = V(), d = V(), h = V(""), f = V(""), p = V(ur()), y = V(ur()), w = M(
      () => t.min ? Math.max(vc, gi(t.min)) : vc
    ), _ = M(
      () => t.max ? Math.min(hc, gi(t.max)) : hc
    ), b = M(() => a.value ? gi(a.value) : null), v = M(() => o(p.value)), g = M(() => l(v.value.year, v.value.month)), S = M(
      () => v.value.month === 12 ? l(v.value.year + 1) : l(v.value.year, v.value.month + 1)
    ), T = M(
      () => Array.from(
        { length: Math.max(0, o(_.value).year - o(w.value).year + 1) },
        (R, J) => o(w.value).year + J
      )
    );
    function I(R) {
      return R >= w.value && R <= _.value;
    }
    function L(R = "") {
      var J;
      f.value = R, (J = d.value) == null || J.setCustomValidity(R);
    }
    function x(R) {
      L(
        R == null ? h.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : I(R) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    de(
      [a, d, n],
      ([R]) => {
        const J = R ? gi(R) : null;
        h.value = J === null ? "" : Number.isFinite(J) ? i(J) : R, R ? x(J) : L();
      },
      { immediate: !0 }
    ), de([w, _], () => x(s(h.value)));
    function O() {
      const R = s(h.value);
      x(R), f.value || (a.value = R === null ? "" : Hr(R), R !== null && (h.value = i(R)));
    }
    function U(R) {
      I(R) && (a.value = Hr(R), h.value = i(R), L(), u.value.close());
    }
    function N() {
      h.value = "", a.value = "", L(), u.value.close(), d.value.focus();
    }
    function K(R, J = !0) {
      p.value = Math.max(w.value, Math.min(_.value, R)), J && We(() => {
        var G;
        return (G = u.value.querySelector('[tabindex="0"]')) == null ? void 0 : G.focus();
      });
    }
    function X() {
      y.value = ur(), u.value.showModal(), K(Number.isFinite(b.value) ? b.value : y.value);
    }
    function q(R, J, G = !1) {
      const we = J === 12 ? l(R + 1) : l(R, J + 1);
      K(Math.min(l(R, J) + v.value.date - 1, we - 1), G);
    }
    function A(R, J = !1) {
      const { year: G, month: we } = o(R > 0 ? S.value : g.value - 1);
      q(G, we, J);
    }
    function k(R) {
      const J = p.value, G = getComputedStyle(u.value).direction === "rtl", we = {
        ArrowLeft: G ? 1 : -1,
        ArrowRight: G ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -cr(J),
        End: 6 - cr(J)
      }[R.key];
      if (we !== void 0) K(J + we);
      else if (["PageUp", "PageDown"].includes(R.key)) {
        const _e = R.key === "PageUp" ? -1 : 1;
        R.shiftKey ? q(v.value.year + _e, v.value.month, !0) : A(_e, !0);
      } else return;
      R.preventDefault();
    }
    return (R, J) => (C(), D("div", P1, [
      B("label", { for: m(c) }, Y(e.label), 9, R1),
      B("div", I1, [
        St(B("input", {
          ref_key: "input",
          ref: d,
          id: m(c),
          "onUpdate:modelValue": J[0] || (J[0] = (G) => h.value = G),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!f.value,
          "aria-describedby": m(c) + "hint",
          onInput: J[1] || (J[1] = (G) => L()),
          onInvalid: J[2] || (J[2] = (G) => x(s(h.value))),
          onBlur: O,
          onKeydown: [
            pt(tt(O, ["prevent"]), ["enter"]),
            pt(tt(X, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, $1), [
          [mo, h.value]
        ]),
        B("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || w.value > _.value,
          onClick: X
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
        ])], 8, F1)
      ]),
      B("small", {
        id: m(c) + "hint",
        "aria-live": "polite",
        class: ot({ "ck-error": f.value })
      }, Y(f.value || "سال / ماه / روز"), 11, M1),
      B("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: u,
        "aria-label": "انتخاب " + e.label,
        onClick: J[9] || (J[9] = tt((G) => u.value.close(), ["self"]))
      }, [
        B("div", null, [
          B("div", L1, [
            B("strong", null, Y(e.label), 1),
            B("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: J[3] || (J[3] = (G) => u.value.close())
            }, " × ")
          ]),
          B("div", q1, [
            B("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: g.value <= w.value,
              onClick: J[4] || (J[4] = (G) => A(-1))
            }, " ‹ ", 8, N1),
            j(Wo, null, {
              default: $(() => [
                B("select", {
                  "aria-label": "ماه",
                  value: v.value.month,
                  onChange: J[5] || (J[5] = (G) => q(v.value.year, +G.target.value))
                }, [
                  (C(!0), D(fe, null, Ve(r.value, (G, we) => (C(), D("option", {
                    key: G,
                    value: we + 1,
                    disabled: we + 1 < (v.value.year === o(w.value).year ? o(w.value).month : 1) || we + 1 > (v.value.year === o(_.value).year ? o(_.value).month : 12)
                  }, Y(G), 9, B1))), 128))
                ], 40, V1)
              ]),
              _: 1
            }),
            j(Wo, null, {
              default: $(() => [
                B("select", {
                  "aria-label": "سال",
                  value: v.value.year,
                  onChange: J[6] || (J[6] = (G) => q(+G.target.value, v.value.month))
                }, [
                  (C(!0), D(fe, null, Ve(T.value, (G) => (C(), D("option", {
                    key: G,
                    value: G
                  }, Y(m(Do)(G)), 9, U1))), 128))
                ], 40, j1)
              ]),
              _: 1
            }),
            B("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: S.value > _.value,
              onClick: J[7] || (J[7] = (G) => A(1))
            }, " › ", 8, H1)
          ]),
          B("div", {
            class: "ck-grid",
            onKeydown: k
          }, [
            (C(), D(fe, null, Ve(["ش", "ی", "د", "س", "چ", "پ", "ج"], (G) => B("small", { key: G }, Y(G), 1)), 64)),
            (C(!0), D(fe, null, Ve(m(cr)(g.value), (G) => (C(), D("span", {
              key: "pad" + G
            }))), 128)),
            (C(!0), D(fe, null, Ve(S.value - g.value, (G) => (C(), D("button", {
              type: "button",
              key: G,
              "aria-label": m(Do)(G) + " " + r.value[v.value.month - 1] + " " + m(Do)(v.value.year),
              tabindex: g.value + G - 1 === p.value ? 0 : -1,
              disabled: !I(g.value + G - 1),
              "aria-current": g.value + G - 1 === y.value ? "date" : void 0,
              "aria-pressed": g.value + G - 1 === b.value,
              onClick: (we) => U(g.value + G - 1)
            }, Y(m(Do)(G)), 9, K1))), 128))
          ], 32),
          B("div", W1, [
            B("button", {
              type: "button",
              disabled: !I(y.value),
              onClick: J[8] || (J[8] = (G) => U(y.value))
            }, " امروز", 8, z1),
            e.required ? te("", !0) : (C(), D("button", {
              key: 0,
              type: "button",
              onClick: N
            }, " پاک کردن "))
          ])
        ])
      ], 8, D1)
    ]));
  }
}, G1 = { key: 0 }, Y1 = { key: 1 }, X1 = { class: "row" }, J1 = {
  __name: "TableFilters",
  props: /* @__PURE__ */ At({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ At(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, o = Bt(e, "modelValue"), l = t, i = V({});
    de(o, (r) => {
      r && (i.value = Object.fromEntries(
        n.columns.map((a) => [
          a.key,
          JSON.parse(
            JSON.stringify(
              n.filters[a.key] ?? (a.options ? [] : ["number", "date"].includes(a.type) ? {} : "")
            )
          )
        ])
      ));
    });
    function s() {
      const r = {};
      for (const [a, c] of Object.entries(i.value))
        c != null && (typeof c == "object" ? Object.values(c).some((u) => u != null && u !== "") : String(c).trim()) && (r[a] = c);
      l("apply", r), o.value = !1;
    }
    return (r, a) => (C(), z(jl, {
      modelValue: o.value,
      "onUpdate:modelValue": a[1] || (a[1] = (c) => o.value = c),
      drawer: "",
      title: "فیلتر ستون‌ها"
    }, {
      default: $(() => [
        o.value ? (C(), D("form", {
          key: 0,
          class: "lab-filter",
          onSubmit: tt(s, ["prevent"])
        }, [
          (C(!0), D(fe, null, Ve(e.columns, (c) => (C(), D(fe, {
            key: c.key
          }, [
            c.options ? (C(), D("div", G1, [
              j(ja, {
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
            ])) : c.type === "date" || c.type === "number" ? (C(), D("fieldset", Y1, [
              B("legend", null, Y(c.label), 1),
              c.type === "date" ? (C(), D(fe, { key: 0 }, [
                j(mc, {
                  label: "از تاریخ",
                  modelValue: i.value[c.key].min,
                  "onUpdate:modelValue": (u) => i.value[c.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                j(mc, {
                  label: "تا تاریخ",
                  min: i.value[c.key].min,
                  modelValue: i.value[c.key].max,
                  "onUpdate:modelValue": (u) => i.value[c.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (C(), D(fe, { key: 1 }, [
                j(Zt, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: i.value[c.key].min,
                  "onUpdate:modelValue": (u) => i.value[c.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                j(Zt, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: i.value[c.key].min,
                  modelValue: i.value[c.key].max,
                  "onUpdate:modelValue": (u) => i.value[c.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (C(), z(Zt, {
              key: 2,
              label: c.label,
              modelValue: i.value[c.key],
              "onUpdate:modelValue": (u) => i.value[c.key] = u
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          B("div", X1, [
            j(He, { type: "submit" }, {
              default: $(() => [...a[2] || (a[2] = [
                ge("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            j(He, {
              variant: "ghost",
              onClick: a[0] || (a[0] = (c) => {
                l("apply", {}), o.value = !1;
              })
            }, {
              default: $(() => [...a[3] || (a[3] = [
                ge("پاک کردن همه", -1)
              ])]),
              _: 1
            })
          ])
        ], 32)) : te("", !0)
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}, Z1 = ["data-view", "data-density"], Q1 = { class: "dt-head" }, eC = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, tC = ["title", "aria-label", "aria-pressed", "onClick"], nC = {
  key: 0,
  class: "dt-tools dt-primary"
}, oC = ["value"], lC = { key: 0 }, iC = ["aria-expanded"], sC = { class: "lab-layout" }, rC = { key: 0 }, aC = { key: 1 }, uC = { key: 1 }, cC = ["disabled", "aria-pressed", "onClick"], dC = ["disabled", "aria-label", "onClick"], fC = ["disabled", "aria-label", "onClick"], pC = { key: 3 }, vC = { class: "layout-actions" }, hC = {
  key: 3,
  class: "dt-tools"
}, mC = ["onClick"], gC = {
  key: 4,
  class: "dt-tools dt-selection"
}, yC = {
  key: 5,
  class: "dt-cardtools"
}, bC = { key: 0 }, wC = ["disabled", "checked", "indeterminate"], _C = ["onClick"], CC = {
  key: 6,
  class: "dt-records"
}, xC = ["onClick"], EC = { class: "dt-record-top" }, SC = ["type", "name", "aria-label", "checked", "onChange"], kC = { class: "dt-record-title" }, OC = {
  key: 2,
  class: "record-actions"
}, AC = ["aria-expanded", "onClick"], TC = {
  key: 1,
  class: "dt-description"
}, PC = ["aria-label", "aria-busy"], RC = ["aria-label"], IC = {
  key: 0,
  style: { width: "48px" }
}, $C = {
  key: 1,
  style: { width: "48px" }
}, FC = {
  key: 0,
  scope: "col"
}, MC = ["disabled", "checked", "indeterminate"], DC = {
  key: 1,
  class: "ck-hidden"
}, LC = {
  key: 1,
  scope: "col"
}, qC = ["aria-sort"], NC = ["onClick", "title"], VC = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], BC = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, jC = { key: 0 }, UC = ["onClick"], HC = { key: 0 }, KC = ["type", "name", "aria-label", "checked", "onChange"], WC = { key: 1 }, zC = ["aria-label", "aria-expanded", "onClick"], GC = {
  key: 2,
  class: "dt-actions"
}, YC = { class: "record-actions" }, XC = { key: 0 }, JC = ["colspan"], ZC = { class: "dt-message" }, QC = {
  key: 9,
  class: "dt-message"
}, ex = {
  key: 10,
  class: "dt-message"
}, tx = {
  key: 11,
  class: "dt-foot"
}, nx = {
  key: 0,
  class: "page-size"
}, ox = ["value"], lx = { "aria-live": "polite" }, ix = {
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
    const n = dd(), o = e, l = t;
    function i(Q, Z) {
      var F;
      !Q.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((F = window.getSelection()) != null && F.toString()) && l("open", Z);
    }
    const s = Bt(e, "selected"), r = M(() => ({
      ...p1,
      ...o.features
    })), a = V(!1), c = Kl(), u = V(1), d = V(o.sizes[0]), h = V(""), f = V({}), p = V([]), y = V(/* @__PURE__ */ new Set()), w = V(!1), _ = V(!1), b = rt({ rows: [], total: 0 }), v = V(!1), g = V(!1), S = V(0), T = M(() => o.loading || v.value), I = M(
      () => o.error || (g.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), L = (Q) => Q.toLocaleString(o.locale), x = (Q) => Q[o.rowKey], O = M(
      () => o.columns.filter((Q) => Q.filterable !== !1)
    ), U = M((Q) => {
      const Z = {
        locale: o.locale,
        search: r.value.search ? h.value : "",
        sort: r.value.sort ? p.value : [],
        filters: r.value.filters ? { ...f.value } : {}
      };
      return Q && Q.search === Z.search && Q.locale === Z.locale && JSON.stringify(Q.sort) === JSON.stringify(Z.sort) && JSON.stringify(Q.filters) === JSON.stringify(Z.filters) ? Q : Z;
    }), N = M(() => [...o.sizes].sort((Q, Z) => Q - Z)), K = M(() => r.value.pagination ? d.value : 0);
    de(
      [U, K],
      () => {
        u.value = 1, y.value.clear();
      },
      { flush: "sync" }
    ), de(
      () => o.sizes,
      (Q) => {
        Q.includes(d.value) || (d.value = Q[0]);
      }
    ), de(
      () => r.value.selection,
      () => s.value = []
    ), de(
      () => r.value.multiSort,
      (Q) => {
        Q || (p.value = p.value.slice(0, 1));
      }
    );
    const X = M(
      () => o.loadPage ? b.value.rows : m1(o.rows, o.columns, U.value)
    ), q = M(
      () => o.loadPage ? b.value.total : X.value.length
    ), A = M(
      () => K.value ? Math.max(1, Math.ceil(q.value / K.value)) : 1
    );
    de([u], () => y.value.clear()), de(A, (Q) => {
      u.value > Q && (u.value = Q);
    });
    const k = M(
      () => o.loadPage ? X.value : g1(X.value, u.value, K.value)
    );
    de(k, (Q) => l("visible", Q), { immediate: !0 }), de(
      [() => o.loadPage, U, u, K, S],
      async ([Q, Z, F, Oe], _t, vl) => {
        if (v.value = !1, g.value = !1, !Q) return;
        const eo = new AbortController();
        vl(() => eo.abort()), v.value = !0;
        try {
          const to = await Q(
            {
              ...Z,
              sort: JSON.parse(JSON.stringify(Z.sort)),
              filters: JSON.parse(JSON.stringify(Z.filters)),
              page: F,
              size: Oe
            },
            eo.signal
          );
          if (eo.signal.aborted) return;
          if (!Array.isArray(to.rows) || !Number.isSafeInteger(to.total) || to.total < 0)
            throw Error("Invalid page");
          b.value = to, l("loaded", to.total);
        } catch (to) {
          eo.signal.aborted || (g.value = !0, l("load-error", to));
        } finally {
          eo.signal.aborted || (v.value = !1);
        }
      },
      { immediate: !0 }
    );
    function R() {
      S.value++, l("retry");
    }
    const J = M(() => new Set(s.value)), G = M(
      () => k.value.filter((Q) => J.value.has(x(Q))).length
    );
    function we(Q) {
      const Z = new Set(s.value);
      for (const F of k.value)
        Q ? Z.add(x(F)) : Z.delete(x(F));
      s.value = [...Z];
    }
    function _e(Q, Z) {
      const F = x(Q);
      s.value = r.value.selection === "single" ? [F] : Z ? [...s.value, F] : s.value.filter((Oe) => Oe !== F);
    }
    function Ke(Q) {
      y.value.has(Q) ? y.value.delete(Q) : y.value.add(Q);
    }
    const Le = M(
      () => o.storageKey && r.value.persist ? "ck:table:1:" + o.storageKey : null
    ), Ae = V(!0);
    function Ge() {
      try {
        return Le.value ? JSON.parse(localStorage.getItem(Le.value)) : null;
      } catch {
        return Ae.value = !1, null;
      }
    }
    const xe = Ge();
    o.sizes.includes(xe == null ? void 0 : xe.size) && (d.value = xe.size);
    const me = V(mi(o.columns, xe));
    de(Le, () => {
      Ae.value = !0;
      const Q = Ge();
      me.value = mi(o.columns, Q), d.value = o.sizes.includes(Q == null ? void 0 : Q.size) ? Q.size : o.sizes[0];
    }), de(
      () => o.columns,
      (Q) => me.value = mi(Q, me.value)
    );
    const Ie = V(!1);
    de(
      [me, d, Ie],
      ([Q, Z, F]) => {
        if (Le.value && !F)
          try {
            localStorage.setItem(Le.value, JSON.stringify({ ...Q, size: Z })), Ae.value = !0;
          } catch {
            Ae.value = !1;
          }
      },
      { deep: !0 }
    );
    const at = M(
      () => ["density", "hide", "reorder", "pin"].some((Q) => r.value[Q])
    ), $e = M(() => new Map(o.columns.map((Q) => [Q.key, Q]))), qe = M(() => r.value.pin ? me.value.pin : null), E = M(() => (r.value.reorder ? me.value.order : [...$e.value.keys()]).filter((Z) => !r.value.hide || !me.value.hidden.includes(Z)).map((Z) => $e.value.get(Z)).sort((Z, F) => +(F.key === qe.value) - +(Z.key === qe.value))), P = M(() => E.value.map((Q) => Q.key)), H = M(() => r.value.csv || r.value.sort && r.value.multiSort && !n.sortTools), ie = M(
      () => +!!r.value.selection + +!!r.value.details + +!!r.value.actions
    ), ee = M(() => {
      const Q = r.value.reorder ? me.value.order : [...$e.value.keys()];
      return qe.value ? [qe.value, ...Q.filter((Z) => Z !== qe.value)] : Q;
    });
    function ne(Q, Z) {
      const F = [...ee.value];
      !F[Q + Z] || F[Q] === qe.value || F[Q + Z] === qe.value || (F.splice(Q + Z, 0, ...F.splice(Q, 1)), me.value.order = F);
    }
    function ce(Q) {
      Q.some((Z) => $e.value.has(Z)) && (me.value.hidden = me.value.order.filter((Z) => !Q.includes(Z)), me.value.hidden.includes(qe.value) && (me.value.pin = null));
    }
    function ae() {
      me.value = mi(o.columns), d.value = o.sizes[0];
    }
    function re(Q) {
      return r.value.resize ? me.value.widths[Q.key] : Q.width || 150;
    }
    function le(Q, Z) {
      me.value.widths[Q.key] = Math.max(100, Math.min(600, Z));
    }
    function Ce(Q) {
      return getComputedStyle(Q).direction === "rtl";
    }
    function pe(Q, Z) {
      const F = Q.currentTarget, Oe = Ce(F) ? -1 : 1, _t = re(Z), vl = Q.clientX;
      F.setPointerCapture(Q.pointerId), Ie.value = !0, F.onpointermove = (eo) => le(Z, _t + Oe * (eo.clientX - vl)), F.onlostpointercapture = () => {
        F.onpointermove = null, Ie.value = !1;
      };
    }
    function ye(Q) {
      return U.value.sort.find((Z) => Z.key === Q.key);
    }
    function W() {
      p.value = [];
    }
    function oe(Q, Z) {
      p.value = y1(
        p.value,
        Q.key,
        r.value.multiSort && (Z.shiftKey || a.value)
      );
    }
    function ue() {
      const Q = b1(
        o.loadPage ? k.value : X.value,
        E.value.filter((F) => F.exportable !== !1)
      ), Z = document.createElement("a");
      Z.href = URL.createObjectURL(
        new Blob([Q], { type: "text/csv;charset=utf-8" })
      ), Z.download = o.title + ".csv", Z.click(), setTimeout(() => URL.revokeObjectURL(Z.href), 1e3);
    }
    const ve = V(), ke = V(1 / 0), Pe = V(""), Ne = V(!1), Be = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, ht = M(() => E.value.reduce(
      (Q, Z) => Q + re(Z),
      ie.value * 48 + (r.value.actions ? o.actionWidth - 48 : 0)
    )), jt = M(
      () => o.views.length === 1 && o.views[0] === "table" ? ke.value < Math.min(ht.value, 768) && !r.value.details : ke.value < 580 && o.views.includes("cards")
    ), Je = M(
      () => o.views.includes(Pe.value) ? Pe.value : jt.value ? "cards" : o.views[0] || "table"
    );
    let ut;
    Ue(() => {
      o.views.includes("table") && (ut = new ResizeObserver(
        ([Q]) => ke.value = Q.contentRect.width
      ), ut.observe(ve.value));
    }), bt(() => ut == null ? void 0 : ut.disconnect());
    const Ut = M(() => o.imageKey && r.value.images !== !1), wt = V("");
    return (Q, Z) => (C(), D("section", {
      ref_key: "host",
      ref: ve,
      class: ot(["dt", { "dt-more": Ne.value }]),
      "data-view": Je.value,
      "data-density": r.value.density ? me.value.density : "normal"
    }, [
      B("div", Q1, [
        B("h2", null, Y(e.title), 1),
        e.views.length > 1 ? (C(), D("div", eC, [
          (C(!0), D(fe, null, Ve(e.views, (F) => (C(), D("button", {
            type: "button",
            key: F,
            title: Be[F][0],
            "aria-label": Be[F][0],
            "aria-pressed": Je.value === F,
            onClick: (Oe) => Pe.value = F
          }, [
            j(Me, {
              name: Be[F][1],
              size: 17
            }, null, 8, ["name"]),
            B("span", null, Y(Be[F][0]), 1)
          ], 8, tC))), 128))
        ])) : te("", !0),
        r.value.sort && r.value.multiSort && Je.value === "table" ? se(Q.$slots, "sortTools", {
          key: 1,
          clear: W,
          orders: U.value.sort
        }) : te("", !0),
        se(Q.$slots, "toolbar")
      ]),
      r.value.search || r.value.filters || at.value || r.value.csv || r.value.sort && (r.value.multiSort || Je.value !== "table") ? (C(), D("div", nC, [
        r.value.search ? (C(), z(x1, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: h.value,
          "onUpdate:modelValue": Z[0] || (Z[0] = (F) => h.value = F),
          label: "جست‌وجو در " + e.title
        }, {
          default: $(() => [
            j(Me, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["clear-label", "delay", "modelValue", "label"])) : te("", !0),
        Je.value !== "table" && r.value.sort ? (C(), z(Wo, {
          key: 1,
          class: "dt-sort"
        }, {
          default: $(() => [
            St(B("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": Z[1] || (Z[1] = (F) => wt.value = F),
              onChange: Z[2] || (Z[2] = (F) => {
                wt.value ? oe($e.value.get(wt.value), F) : p.value = [], wt.value = "";
              })
            }, [
              Z[19] || (Z[19] = B("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (C(!0), D(fe, null, Ve(E.value.filter((F) => F.sortable !== !1), (F) => (C(), D("option", {
                key: F.key,
                value: F.key
              }, Y(F.label) + " " + Y(ye(F) ? ye(F).desc ? "↓" : "↑" : ""), 9, oC))), 128))
            ], 544), [
              [Ko, wt.value]
            ])
          ]),
          _: 1
        })) : te("", !0),
        r.value.filters ? (C(), z(He, {
          key: 2,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": _.value,
          onClick: Z[3] || (Z[3] = (F) => {
            _.value = !_.value, w.value = !1, Ne.value = !1;
          })
        }, {
          default: $(() => [
            j(Me, {
              name: "funnel",
              size: 16
            }),
            Z[20] || (Z[20] = ge("فیلتر ", -1)),
            Object.keys(f.value).length ? (C(), D("span", lC, Y(L(Object.keys(f.value).length)), 1)) : te("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : te("", !0),
        H.value ? (C(), D("button", {
          key: 3,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": Ne.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: Z[4] || (Z[4] = (F) => {
            Ne.value = !Ne.value, w.value = !1, _.value = !1;
          })
        }, [
          j(Me, { name: "ellipsis" })
        ], 8, iC)) : te("", !0),
        r.value.sort && r.value.multiSort && !Q.$slots.sortTools ? St((C(), z(He, {
          key: 4,
          class: "dt-extra",
          "aria-pressed": a.value,
          size: "sm",
          variant: a.value ? "soft" : "outline",
          onClick: Z[5] || (Z[5] = (F) => a.value = !a.value)
        }, {
          default: $(() => [
            j(Me, {
              name: "list-filter",
              size: 16
            }),
            Z[21] || (Z[21] = ge("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [Mt, Ne.value]
        ]) : te("", !0),
        at.value ? St((C(), z(He, {
          key: 5,
          class: ot({ "dt-extra": H.value }),
          size: "sm",
          variant: "outline",
          "aria-expanded": w.value,
          onClick: Z[6] || (Z[6] = (F) => {
            w.value = !w.value, _.value = !1;
          })
        }, {
          default: $(() => [
            j(Me, {
              name: "sliders-horizontal",
              size: 16
            }),
            Z[22] || (Z[22] = ge("نمایش", -1))
          ]),
          _: 1
        }, 8, ["class", "aria-expanded"])), [
          [Mt, Ne.value || !H.value]
        ]) : te("", !0),
        r.value.csv ? St((C(), z(He, {
          key: 6,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: T.value || !!I.value || !k.value.length,
          onClick: ue
        }, {
          default: $(() => [
            j(Me, {
              name: "download",
              size: 16
            }),
            ge(Y(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [Mt, Ne.value]
        ]) : te("", !0)
      ])) : te("", !0),
      r.value.filters ? (C(), z(J1, {
        key: 1,
        modelValue: _.value,
        "onUpdate:modelValue": Z[7] || (Z[7] = (F) => _.value = F),
        columns: O.value,
        filters: f.value,
        onApply: Z[8] || (Z[8] = (F) => f.value = F)
      }, null, 8, ["modelValue", "columns", "filters"])) : te("", !0),
      w.value ? se(Q.$slots, "displaySettings", {
        key: 2,
        pinned: qe.value,
        ordered: ee.value,
        shown: P.value,
        choose: ce,
        prefs: me.value,
        features: r.value,
        move: ne,
        reset: ae,
        saved: Ae.value,
        close: () => w.value = !1
      }, () => [
        j(jl, {
          drawer: "",
          title: "تنظیمات نمایش",
          "model-value": !0,
          "onUpdate:modelValue": Z[11] || (Z[11] = (F) => w.value = !1)
        }, {
          default: $(() => [
            B("div", sC, [
              r.value.density ? (C(), D("label", rC, [
                Z[24] || (Z[24] = ge("تراکم ردیف‌ها ", -1)),
                j(Wo, null, {
                  default: $(() => [
                    St(B("select", {
                      "aria-label": "تراکم ردیف‌ها",
                      "onUpdate:modelValue": Z[9] || (Z[9] = (F) => me.value.density = F)
                    }, [...Z[23] || (Z[23] = [
                      B("option", { value: "compact" }, "فشرده", -1),
                      B("option", { value: "normal" }, "معمولی", -1),
                      B("option", { value: "comfortable" }, "باز", -1)
                    ])], 512), [
                      [Ko, me.value.density]
                    ])
                  ]),
                  _: 1
                })
              ])) : te("", !0),
              r.value.hide || r.value.reorder || r.value.pin ? (C(), D("strong", aC, "چیدمان ستون‌ها")) : te("", !0),
              r.value.hide || r.value.reorder || r.value.pin ? (C(), z(lf, {
                key: 2,
                tag: "div",
                name: "position",
                class: "lab-positions"
              }, {
                default: $(() => [
                  (C(!0), D(fe, null, Ve(ee.value, (F, Oe) => (C(), D("div", {
                    key: F,
                    class: "lab-position"
                  }, [
                    r.value.hide ? (C(), z(Ba, {
                      key: 0,
                      "model-value": P.value.includes(F),
                      disabled: P.value.length === 1 && P.value.includes(F),
                      "onUpdate:modelValue": (_t) => ce(_t ? [...P.value, F] : P.value.filter((vl) => vl !== F))
                    }, {
                      default: $(() => [
                        ge(Y($e.value.get(F).label), 1)
                      ]),
                      _: 2
                    }, 1032, ["model-value", "disabled", "onUpdate:modelValue"])) : (C(), D("span", uC, Y($e.value.get(F).label), 1)),
                    r.value.pin ? (C(), D("button", {
                      key: 2,
                      disabled: r.value.hide && me.value.hidden.includes(F),
                      "aria-pressed": me.value.pin === F,
                      onClick: (_t) => me.value.pin = me.value.pin === F ? null : F
                    }, Y(me.value.pin === F ? "آزاد کردن" : "ثابت"), 9, cC)) : te("", !0),
                    r.value.reorder ? (C(), D(fe, { key: 3 }, [
                      B("button", {
                        disabled: !Oe || ee.value[Oe - 1] === qe.value,
                        "aria-label": "بالا بردن " + $e.value.get(F).label,
                        onClick: (_t) => ne(Oe, -1)
                      }, "↑", 8, dC),
                      B("button", {
                        disabled: F === qe.value || Oe === ee.value.length - 1,
                        "aria-label": "پایین بردن " + $e.value.get(F).label,
                        onClick: (_t) => ne(Oe, 1)
                      }, "↓", 8, fC)
                    ], 64)) : te("", !0)
                  ]))), 128))
                ]),
                _: 1
              })) : te("", !0),
              Ae.value ? te("", !0) : (C(), D("p", pC, "ذخیرهٔ محلی در دسترس نیست.")),
              B("div", vC, [
                j(He, {
                  variant: "ghost",
                  onClick: ae
                }, {
                  default: $(() => [...Z[25] || (Z[25] = [
                    ge("بازنشانی نمایش", -1)
                  ])]),
                  _: 1
                }),
                j(He, {
                  onClick: Z[10] || (Z[10] = (F) => w.value = !1)
                }, {
                  default: $(() => [...Z[26] || (Z[26] = [
                    ge("پایان", -1)
                  ])]),
                  _: 1
                })
              ])
            ])
          ]),
          _: 1
        })
      ]) : te("", !0),
      Object.keys(U.value.filters).length ? (C(), D("div", hC, [
        (C(!0), D(fe, null, Ve(Object.keys(U.value.filters), (F) => {
          var Oe;
          return C(), D("button", {
            type: "button",
            class: "pill",
            key: F,
            onClick: (_t) => delete f.value[F]
          }, Y((Oe = $e.value.get(F)) == null ? void 0 : Oe.label) + " × ", 9, mC);
        }), 128))
      ])) : te("", !0),
      s.value.length && r.value.selection ? (C(), D("div", gC, [
        B("strong", null, Y(L(s.value.length)) + " انتخاب", 1),
        r.value.bulk && !T.value && !I.value ? se(Q.$slots, "bulk", {
          key: 0,
          ids: s.value
        }) : te("", !0),
        B("button", {
          type: "button",
          onClick: Z[12] || (Z[12] = (F) => s.value = [])
        }, "لغو انتخاب")
      ])) : te("", !0),
      Je.value !== "table" && (r.value.selection === "multiple" || U.value.sort.length) ? (C(), D("div", yC, [
        r.value.selection === "multiple" ? (C(), D("label", bC, [
          B("input", {
            type: "checkbox",
            disabled: T.value || !!I.value || !k.value.length,
            checked: !!k.value.length && G.value === k.value.length,
            indeterminate: G.value > 0 && G.value < k.value.length,
            onChange: Z[13] || (Z[13] = (F) => we(F.target.checked))
          }, null, 40, wC),
          Z[27] || (Z[27] = ge(" انتخاب صفحه", -1))
        ])) : te("", !0),
        (C(!0), D(fe, null, Ve(U.value.sort, (F) => (C(), D("button", {
          key: F.key,
          type: "button",
          class: "pill",
          onClick: (Oe) => oe($e.value.get(F.key), Oe)
        }, Y($e.value.get(F.key).label) + " " + Y(F.desc ? "↓" : "↑"), 9, _C))), 128)),
        U.value.sort.length ? (C(), D("button", {
          key: 1,
          type: "button",
          onClick: Z[14] || (Z[14] = (F) => p.value = [])
        }, " پاک کردن ترتیب ")) : te("", !0)
      ])) : te("", !0),
      Je.value !== "table" && !T.value && !I.value && k.value.length ? (C(), D("div", CC, [
        (C(!0), D(fe, null, Ve(k.value, (F) => (C(), D("article", {
          onClick: (Oe) => i(Oe, F),
          key: x(F),
          class: ot({ "dt-chosen": J.value.has(x(F)) })
        }, [
          B("div", EC, [
            r.value.selection ? (C(), D("input", {
              key: 0,
              type: r.value.selection === "single" ? "radio" : "checkbox",
              name: m(c),
              "aria-label": "انتخاب " + x(F),
              checked: J.value.has(x(F)),
              onChange: (Oe) => _e(F, Oe.target.checked)
            }, null, 40, SC)) : te("", !0),
            Ut.value ? (C(), z(pc, {
              key: 1,
              src: F[e.imageKey],
              alt: F[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : te("", !0),
            B("div", kC, [
              se(Q.$slots, "heading", { row: F }, () => [
                se(Q.$slots, "cell-" + E.value[0].key, {
                  row: F,
                  value: F[E.value[0].key]
                }, () => [
                  B("bdi", null, Y(E.value[0].format ? E.value[0].format(F[E.value[0].key]) : F[E.value[0].key] ?? "—"), 1)
                ])
              ])
            ]),
            r.value.actions ? (C(), D("div", OC, [
              se(Q.$slots, "actions", { row: F })
            ])) : te("", !0)
          ]),
          B("dl", null, [
            (C(!0), D(fe, null, Ve(E.value.slice(1), (Oe) => (C(), D("div", {
              key: Oe.key
            }, [
              B("dt", null, Y(Oe.label), 1),
              B("dd", null, [
                se(Q.$slots, "cell-" + Oe.key, {
                  row: F,
                  value: F[Oe.key]
                }, () => [
                  B("bdi", null, Y(Oe.format ? Oe.format(F[Oe.key]) : F[Oe.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          r.value.details ? (C(), D("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": y.value.has(x(F)),
            onClick: (Oe) => Ke(x(F))
          }, [
            ge(Y(y.value.has(x(F)) ? "بستن جزئیات" : "جزئیات"), 1),
            j(Me, {
              name: "chevron-down",
              size: 15
            })
          ], 8, AC)) : te("", !0),
          r.value.details && y.value.has(x(F)) ? (C(), D("div", TC, [
            se(Q.$slots, "details", { row: F })
          ])) : te("", !0)
        ], 10, xC))), 128))
      ])) : te("", !0),
      Je.value === "table" ? (C(), D("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": T.value
      }, [
        B("table", {
          "aria-label": e.title,
          class: ot({ "dt-sticky": r.value.sticky }),
          style: zt({
            width: ht.value + "px"
          })
        }, [
          B("colgroup", null, [
            r.value.selection ? (C(), D("col", IC)) : te("", !0),
            r.value.details ? (C(), D("col", $C)) : te("", !0),
            (C(!0), D(fe, null, Ve(E.value, (F) => (C(), D("col", {
              key: F.key,
              style: zt({ width: re(F) + "px" })
            }, null, 4))), 128)),
            r.value.actions ? (C(), D("col", {
              key: 2,
              style: zt({ width: e.actionWidth + "px" })
            }, null, 4)) : te("", !0)
          ]),
          B("thead", null, [
            B("tr", null, [
              r.value.selection ? (C(), D("th", FC, [
                r.value.selection === "multiple" ? (C(), D("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: T.value || !!I.value || !k.value.length,
                  checked: !!k.value.length && G.value === k.value.length,
                  indeterminate: G.value > 0 && G.value < k.value.length,
                  onChange: Z[15] || (Z[15] = (F) => we(F.target.checked))
                }, null, 40, MC)) : (C(), D("span", DC, "انتخاب"))
              ])) : te("", !0),
              r.value.details ? (C(), D("th", LC, [...Z[28] || (Z[28] = [
                B("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : te("", !0),
              (C(!0), D(fe, null, Ve(E.value, (F) => {
                var Oe;
                return C(), D("th", {
                  key: F.key,
                  scope: "col",
                  class: ot({ "dt-pin": qe.value === F.key }),
                  "aria-sort": ye(F) && ((Oe = U.value.sort[0]) == null ? void 0 : Oe.key) === F.key ? ye(F).desc ? "descending" : "ascending" : void 0
                }, [
                  r.value.sort && F.sortable !== !1 ? (C(), D("button", {
                    key: 0,
                    type: "button",
                    onClick: (_t) => oe(F, _t),
                    title: r.value.multiSort ? "با Shift چند ستون را مرتب کنید" : F.label
                  }, [
                    se(Q.$slots, "sortLabel", {
                      column: F,
                      order: ye(F),
                      rank: U.value.sort.indexOf(ye(F)) + 1,
                      multi: a.value && r.value.multiSort
                    }, () => [
                      ge(Y(F.label) + " ", 1),
                      B("span", null, Y(ye(F) ? ye(F).desc ? "↓" : "↑" : "") + Y(ye(F) && p.value.length > 1 ? L(p.value.indexOf(ye(F)) + 1) : ""), 1)
                    ])
                  ], 8, NC)) : (C(), D(fe, { key: 1 }, [
                    ge(Y(F.label), 1)
                  ], 64)),
                  r.value.resize && F.resizable !== !1 ? (C(), D("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + F.label,
                    "aria-valuenow": re(F),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: tt((_t) => pe(_t, F), ["prevent"]),
                    onKeydown: [
                      pt(tt((_t) => le(F, re(F) + (Ce(_t.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      pt(tt((_t) => le(F, re(F) + (Ce(_t.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, VC)) : te("", !0)
                ], 10, qC);
              }), 128)),
              r.value.actions ? (C(), D("th", BC, [
                B("span", null, Y(e.locale === "en" ? "Actions" : "عملیات"), 1)
              ])) : te("", !0)
            ])
          ]),
          !T.value && !I.value ? (C(), D("tbody", jC, [
            (C(!0), D(fe, null, Ve(k.value, (F) => (C(), D(fe, {
              key: x(F)
            }, [
              B("tr", {
                onClick: (Oe) => i(Oe, F),
                class: ot({ "dt-chosen": J.value.has(x(F)) })
              }, [
                r.value.selection ? (C(), D("td", HC, [
                  B("input", {
                    type: r.value.selection === "single" ? "radio" : "checkbox",
                    name: m(c),
                    "aria-label": "انتخاب " + x(F),
                    checked: J.value.has(x(F)),
                    onChange: (Oe) => _e(F, Oe.target.checked)
                  }, null, 40, KC)
                ])) : te("", !0),
                r.value.details ? (C(), D("td", WC, [
                  B("button", {
                    type: "button",
                    "aria-label": "جزئیات " + x(F),
                    "aria-expanded": y.value.has(x(F)),
                    onClick: (Oe) => Ke(x(F))
                  }, [
                    j(Me, {
                      name: y.value.has(x(F)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, zC)
                ])) : te("", !0),
                (C(!0), D(fe, null, Ve(E.value, (Oe) => (C(), D("td", {
                  key: Oe.key,
                  class: ot({ "dt-pin": qe.value === Oe.key })
                }, [
                  Ut.value && Oe.key === E.value[0].key ? (C(), z(pc, {
                    key: 0,
                    src: F[e.imageKey],
                    alt: F[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : te("", !0),
                  se(Q.$slots, "cell-" + Oe.key, {
                    row: F,
                    value: F[Oe.key]
                  }, () => [
                    B("bdi", null, Y(Oe.format ? Oe.format(F[Oe.key]) : F[Oe.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                r.value.actions ? (C(), D("td", GC, [
                  B("div", YC, [
                    se(Q.$slots, "actions", { row: F })
                  ])
                ])) : te("", !0)
              ], 10, UC),
              r.value.details && y.value.has(x(F)) ? (C(), D("tr", XC, [
                B("td", {
                  colspan: E.value.length + ie.value
                }, [
                  se(Q.$slots, "details", { row: F })
                ], 8, JC)
              ])) : te("", !0)
            ], 64))), 128))
          ])) : te("", !0),
          T.value ? se(Q.$slots, "loadingRows", {
            key: 1,
            columns: E.value,
            features: r.value,
            size: d.value
          }) : te("", !0)
        ], 14, RC)
      ], 8, PC)) : te("", !0),
      T.value ? se(Q.$slots, "loading", {
        key: 8,
        view: Je.value,
        columns: E.value,
        features: r.value,
        photo: Ut.value,
        size: d.value
      }, () => [
        B("div", ZC, [
          j(m(Ur), { skeleton: "" }),
          j(m(Ur))
        ])
      ]) : I.value ? (C(), D("div", QC, [
        se(Q.$slots, "failure", {
          error: I.value,
          retry: R
        }, () => [
          j(m(tl), { tone: "danger" }, {
            default: $(() => [
              ge(Y(I.value), 1)
            ]),
            _: 1
          }),
          j(He, {
            size: "sm",
            onClick: R
          }, {
            default: $(() => [...Z[29] || (Z[29] = [
              ge("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : k.value.length ? te("", !0) : (C(), D("div", ex, [
        j(m(Cp), { title: "نتیجه‌ای پیدا نشد" }, {
          default: $(() => [
            h.value || Object.keys(U.value.filters).length ? (C(), z(He, {
              key: 0,
              variant: "soft",
              onClick: Z[16] || (Z[16] = (F) => {
                f.value = {}, h.value = "";
              })
            }, {
              default: $(() => [
                ge(Y(h.value && !Object.keys(U.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : te("", !0)
          ]),
          _: 1
        })
      ])),
      r.value.pagination ? (C(), D("div", tx, [
        r.value.size ? (C(), D("label", nx, [
          Z[30] || (Z[30] = ge("ردیف ", -1)),
          j(Wo, null, {
            default: $(() => [
              St(B("select", {
                "onUpdate:modelValue": Z[17] || (Z[17] = (F) => d.value = F),
                "aria-label": "تعداد ردیف"
              }, [
                (C(!0), D(fe, null, Ve(N.value, (F) => (C(), D("option", {
                  key: F,
                  value: F
                }, Y(L(F)), 9, ox))), 128))
              ], 512), [
                [Ko, d.value]
              ])
            ]),
            _: 1
          })
        ])) : te("", !0),
        B("span", lx, Y(L(q.value ? (u.value - 1) * d.value + 1 : 0)) + " تا " + Y(L(Math.min(u.value * d.value, q.value))) + " از " + Y(L(q.value)), 1),
        j(m(w1), {
          class: "dt-pager",
          total: A.value,
          modelValue: u.value,
          "onUpdate:modelValue": Z[18] || (Z[18] = (F) => u.value = F),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])
      ])) : te("", !0)
    ], 10, Z1));
  }
}, Ua = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [o, l] of t)
    n[o] = l;
  return n;
}, sx = { class: "member-name" }, rx = ["src"], ax = {
  key: 1,
  "aria-hidden": "true"
}, ux = { dir: "ltr" }, cx = { dir: "ltr" }, dx = { key: 1 }, fx = { class: "member-name profile-summary" }, px = ["src"], vx = {
  key: 1,
  "aria-hidden": "true"
}, hx = { class: "profile-identity" }, mx = {
  key: 0,
  class: "profile-facts"
}, gx = { dir: "ltr" }, yx = { dir: "ltr" }, bx = { dir: "ltr" }, wx = { class: "portrait-upload" }, _x = {
  key: 7,
  class: "profile-actions"
}, Cx = { class: "remove-actions" }, yi = "/admin/api/modules/users/members", xx = {
  __name: "users",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (q, A) => t ? q : A, o = Va(), l = {
      pending: { label: n(Ct.pending, "Pending"), tone: "warning" },
      active: { label: n(Ct.active, "Active"), tone: "success" },
      disabled: { label: n(Ct.disabled, "Disabled"), tone: "danger" }
    }, i = V(!0), s = V([]), r = V(!1), a = V(0), c = V(!1), u = V(!1), d = V({});
    de(c, (q) => {
      q || (r.value = !1, d.value.password = "", d.value.confirmation = "", delete d.value.portrait);
    });
    const h = V("");
    function f(q) {
      h.value = q instanceof so ? q.message : Ct.loadError, o(h.value);
    }
    const p = V(X), y = V([]), w = V("profile"), _ = {
      create: [
        n("افزودن کاربر", "Add user"),
        io.create.icon,
        io.create.tone
      ],
      details: [n("مشاهدهٔ نمایه", "View profile"), "eye", "info"],
      profile: [
        n("ویرایش نمایه", "Edit profile"),
        io.edit.icon,
        io.edit.tone
      ],
      approve: [n("تأیید عضویت", "Approve membership"), "check", "success"],
      activate: [n("فعال‌سازی", "Activate"), "check", "success"],
      suspend: [n("غیرفعال‌سازی", "Deactivate"), "x", "danger"],
      role: [n("تغییر نقش", "Change role"), "shield-check", "primary"],
      password: [n("تغییر رمز", "Change password"), "rotate-ccw", "warning"]
    };
    function b(q) {
      const A = ["profile"];
      return q.id === "owner" || (q.status !== "pending" && A.push("password"), y.value.length && (q.status !== "active" && A.push(q.status === "pending" ? "approve" : "activate"), q.status !== "pending" && y.value.some((k) => k.value !== q.roleId) && A.push("role")), q.status === "active" && A.push("suspend")), A;
    }
    const v = V(!1);
    async function g(q, A = "details") {
      if (!v.value && !(u.value || !["create", "details"].includes(A) && !b(q).includes(A))) {
        if (["create", "role", "approve", "activate"].includes(A)) {
          v.value = !0;
          try {
            const k = await fetch("/admin/api/modules/users/assignable-roles");
            await $o(k), y.value = await k.json();
          } catch (k) {
            o(
              k instanceof so ? k.message : n(Ct.roleError, "Could not load roles.")
            );
            return;
          } finally {
            v.value = !1;
          }
        }
        if (A === "details") {
          v.value = !0;
          try {
            const k = await fetch(yi + "/" + encodeURIComponent(q.id));
            await $o(k), q = await k.json();
          } catch (k) {
            o(
              k instanceof so ? k.message : n(Ct.profileError, "Could not load profile.")
            );
            return;
          } finally {
            v.value = !1;
          }
        }
        i.value = !0, w.value = A, d.value = {
          name: "",
          phone: "",
          email: "",
          firstName: "",
          lastName: "",
          ...q,
          enabled: q.status === "active",
          nextRole: A === "activate" && y.value.some((k) => k.value === q.roleId) ? q.roleId : null,
          password: "",
          confirmation: ""
        }, c.value = !0;
      }
    }
    const S = M(() => d.value.id === "owner"), T = M(
      () => ["create", "approve", "activate", "role"].includes(w.value)
    ), I = M(
      () => !S.value && (d.value.status === "active" || d.value.status === "disabled" && y.value.some((q) => q.value === d.value.roleId))
    ), L = V(!1);
    async function x(q) {
      if (L.value) throw Error();
      const A = d.value;
      L.value = !0;
      try {
        if (!["image/jpeg", "image/png", "image/webp"].includes(q.type))
          throw Error();
        const k = await createImageBitmap(q);
        try {
          const R = document.createElement("canvas");
          R.width = R.height = 256;
          const J = R.getContext("2d"), G = Math.min(k.width, k.height);
          J.drawImage(
            k,
            (k.width - G) / 2,
            (k.height - G) / 2,
            G,
            G,
            0,
            0,
            256,
            256
          ), A.portrait = R.toDataURL("image/jpeg", 0.85).split(",")[1];
        } finally {
          k.close();
        }
      } catch {
        throw o(n(Ct.decodeError, "Cannot decode image.")), Error();
      } finally {
        L.value = !1;
      }
    }
    const O = M(() => d.value.portrait ?? d.value.thumbnail);
    async function U() {
      const q = d.value;
      if (!(u.value || L.value)) {
        u.value = !0;
        try {
          if (q.thumbnail) {
            const A = await fetch(yi + "/" + encodeURIComponent(q.id), {
              method: "PATCH",
              headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
              body: JSON.stringify(
                q.id === "owner" ? { portrait: "" } : { portrait: "", roleId: q.roleId, status: q.status }
              )
            });
            await $o(A), p.value = (...k) => X(...k);
          }
          q.thumbnail = "", delete q.portrait, a.value++;
        } catch (A) {
          o(
            A instanceof so ? A.message : n(Ct.removeError, "Could not remove photo.")
          );
        } finally {
          u.value = !1, r.value = !1;
        }
      }
    }
    async function N() {
      if (u.value || L.value || w.value === "details") return;
      const { id: q, roleId: A, status: k, nextRole: R, password: J, confirmation: G, portrait: we } = d.value, _e = w.value === "create", Ke = d.value.name.trim(), Le = d.value.firstName.trim(), Ae = d.value.lastName.trim(), Ge = d.value.email.trim().toLowerCase(), xe = d.value.phone.trim().replace(/[۰-۹٠-٩]/g, ($e) => String($e.charCodeAt(0) % 16)), me = ($e, qe) => {
        o(n($e, qe));
      };
      if (_e || w.value === "profile") {
        const $e = _e ? [Le, Ae] : [Ke];
        if ($e.some((qe) => !/[\p{L}]/u.test(qe) || /[\p{Cc}]/u.test(qe)))
          return me(Ct.nameError, "Enter a valid name.");
        if (_e && ([...$e.join(" ")].length > 90 || new TextEncoder().encode($e.join(" ")).length > 150))
          return me(Ct.longName, "Full name exceeds 90 characters or 150 bytes.");
        if (!_e && [...Ke].length > 90)
          return me(Ct.nameError, "Enter a valid name.");
        if ((_e || xe) && !/^09[0-9]{9}$/.test(xe))
          return me(Ct.phoneError, "Enter 11 digits starting with 09.");
        if (_e && (!/^[^@\s]+@[^@\s]+$/.test(Ge) || new TextEncoder().encode(Ge).length > 254))
          return me(Ct.emailError, "Enter a valid email.");
      }
      if (_e || w.value === "password") {
        if ([...J].length < 12 || new TextEncoder().encode(J).length > 256)
          return me(
            Ct.passwordError,
            "Use at least 12 characters and at most 256 bytes."
          );
        if (J !== G)
          return me(Ct.confirmationError, "Passwords must match.");
      }
      if (T.value && !R) return;
      const Ie = w.value === "profile", at = _e ? { firstName: Le, lastName: Ae, email: Ge, phone: xe, password: J, confirmation: G, nextRole: R } : {
        ...S.value ? {} : { roleId: A, status: k },
        ...Ie ? {
          name: Ke,
          phone: xe,
          portrait: we,
          ...I.value && d.value.enabled !== (k === "active") ? { nextStatus: d.value.enabled ? "active" : "disabled" } : {}
        } : T.value ? { nextRole: R } : w.value === "password" ? { password: J, confirmation: G } : {}
      };
      u.value = !0;
      try {
        const $e = await fetch(
          _e ? yi : yi + "/" + encodeURIComponent(q) + (Ie ? "" : "/" + w.value),
          {
            method: Ie ? "PATCH" : "POST",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify(at)
          }
        );
        await $o($e), p.value = (...qe) => X(...qe), c.value = !1;
      } catch ($e) {
        o(
          $e instanceof so ? $e.message : n(Ct.saveError, "Could not save. Try again.")
        );
      } finally {
        u.value = !1;
      }
    }
    const K = M(() => [
      {
        key: "name",
        label: n("نام و نام خانوادگی", "Full name"),
        filterable: !1,
        width: 142
      },
      { key: "email", label: n("ایمیل", "Email"), filterable: !1, width: 160 },
      { key: "phone", label: n("همراه", "Phone"), filterable: !1, width: 108 },
      { key: "role", label: n("نقش", "Role"), options: s.value, width: 100 },
      {
        key: "status",
        label: n("وضعیت", "Status"),
        options: Object.entries(l).map(([q, { label: A }]) => ({
          value: q,
          label: A
        })),
        width: 110
      }
    ]);
    async function X({ page: q, size: A, search: k, sort: R, filters: J }, G) {
      const we = new URLSearchParams({ page: q, size: A, search: k });
      for (const { key: Le, desc: Ae } of R)
        we.append("sort", (Ae ? "-" : "") + Le);
      for (const Le of ["status", "role"])
        for (const Ae of J[Le] ?? []) we.append(Le, Ae);
      const _e = await fetch("/admin/api/modules/users/members?" + we, {
        signal: G
      });
      await $o(_e);
      const Ke = await _e.json();
      return G.aborted || (s.value = Ke.roles, y.value = Ke.assignable || []), Ke;
    }
    return (q, A) => (C(), D(fe, null, [
      j(ix, {
        error: h.value,
        onLoaded: A[1] || (A[1] = (k) => h.value = ""),
        onLoadError: f,
        class: "users-directory",
        title: n("فهرست کاربران", "User list"),
        locale: t ? "fa" : "en",
        columns: K.value,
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
        "load-page": p.value,
        onOpen: A[2] || (A[2] = (k) => g(k))
      }, {
        toolbar: $(() => [
          j(He, {
            variant: "soft",
            tone: m(io).create.tone,
            onClick: A[0] || (A[0] = (k) => g({}, "create"))
          }, {
            default: $(() => [
              ge(Y(_.create[0]), 1),
              j(Me, { name: "plus" })
            ]),
            _: 1
          }, 8, ["tone"])
        ]),
        actions: $(({ row: k }) => [
          (C(!0), D(fe, null, Ve(b(k), (R) => (C(), z(He, {
            key: R,
            size: "sm",
            variant: "soft",
            tone: _[R][2],
            "icon-label": k.id === "owner" ? n("ویرایش نمایهٔ مالک", "Edit owner profile") : _[R][0],
            title: _[R][0],
            onClick: tt((J) => g(k, R), ["stop"])
          }, {
            icon: $(() => [
              j(Me, {
                name: _[R][1],
                size: 16
              }, null, 8, ["name"])
            ]),
            _: 2
          }, 1032, ["tone", "icon-label", "title", "onClick"]))), 128))
        ]),
        "cell-name": $(({ row: k }) => [
          B("span", sx, [
            k.thumbnail ? (C(), D("img", {
              key: 0,
              alt: "",
              src: "data:image/jpeg;base64," + k.thumbnail
            }, null, 8, rx)) : (C(), D("span", ax, Y(Array.from(k.name || k.email)[0]), 1)),
            j(He, {
              size: "sm",
              variant: "ghost",
              tone: "info",
              "aria-label": _.details[0] + " " + k.email,
              onClick: tt((R) => g(k, "details"), ["stop"])
            }, {
              default: $(() => [
                B("bdi", null, Y(k.name || "—"), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"])
          ])
        ]),
        "cell-email": $(({ value: k }) => [
          B("bdi", ux, Y(k), 1)
        ]),
        "cell-phone": $(({ value: k }) => [
          B("bdi", cx, Y(k || "—"), 1)
        ]),
        "cell-role": $(({ row: k }) => [
          k.id === "owner" ? (C(), z(m(po), {
            key: 0,
            tone: "info"
          }, {
            default: $(() => [
              ge(Y(n("مالک", "Owner")), 1)
            ]),
            _: 1
          })) : (C(), D("bdi", dx, Y(k.role || "—"), 1))
        ]),
        "cell-status": $(({ value: k }) => [
          j(m(po), {
            tone: l[k].tone
          }, {
            default: $(() => [
              ge(Y(l[k].label), 1)
            ]),
            _: 2
          }, 1032, ["tone"])
        ]),
        _: 1
      }, 8, ["error", "title", "locale", "columns", "load-page"]),
      j(jl, {
        modelValue: c.value,
        "onUpdate:modelValue": A[19] || (A[19] = (k) => c.value = k),
        title: ["profile", "details"].includes(w.value) ? n("نمایه کاربر", "User profile") : _[w.value][0],
        drawer: ""
      }, {
        default: $(() => [
          B("form", {
            novalidate: "",
            class: "owner-profile",
            onSubmit: tt(N, ["prevent"])
          }, [
            w.value === "create" && !y.value.length && i.value ? (C(), z(m(tl), {
              key: 0,
              dismissible: "",
              tone: "info",
              class: "role-help",
              onDismiss: A[3] || (A[3] = (k) => i.value = !1)
            }, {
              default: $(() => [
                j(Me, {
                  name: "info",
                  size: 18
                }),
                B("span", null, Y(n(
                  "برای افزودن یا تأیید کاربر، ابتدا یک نقش قابل واگذاری در مدیریت دسترسی تعریف کنید.",
                  "Create an assignable IAM role to add or approve members."
                )), 1)
              ]),
              _: 1
            })) : te("", !0),
            w.value === "profile" || w.value === "details" ? (C(), D(fe, { key: 1 }, [
              B("div", fx, [
                O.value ? (C(), D("img", {
                  key: 0,
                  src: "data:image/jpeg;base64," + O.value,
                  alt: ""
                }, null, 8, px)) : (C(), D("span", vx, Y((d.value.name || d.value.email || "—")[0]), 1)),
                B("div", hx, [
                  B("strong", null, [
                    B("bdi", null, Y(d.value.name || "—"), 1)
                  ]),
                  B("small", null, Y(d.value.role || "—"), 1)
                ]),
                w.value === "profile" ? (C(), z(Ba, {
                  key: 2,
                  kind: "switch",
                  modelValue: d.value.enabled,
                  "onUpdate:modelValue": A[4] || (A[4] = (k) => d.value.enabled = k),
                  disabled: u.value || !I.value,
                  "aria-label": n("وضعیت کاربر", "User status")
                }, {
                  default: $(() => [
                    ge(Y(l[d.value.status === "pending" ? "pending" : d.value.enabled ? "active" : "disabled"].label), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue", "disabled", "aria-label"])) : d.value.status ? (C(), z(m(po), {
                  key: 3,
                  tone: l[d.value.status].tone
                }, {
                  default: $(() => [
                    ge(Y(l[d.value.status].label), 1)
                  ]),
                  _: 1
                }, 8, ["tone"])) : te("", !0)
              ]),
              w.value === "details" ? (C(), D("dl", mx, [
                B("dt", null, Y(n("ایمیل ورود", "Sign-in email")), 1),
                B("dd", null, [
                  B("bdi", gx, Y(d.value.email || "—"), 1)
                ]),
                B("dt", null, Y(n("شماره همراه", "Mobile")), 1),
                B("dd", null, [
                  B("bdi", yx, Y(d.value.phone || "—"), 1)
                ]),
                B("dt", null, Y(n("شناسه کاربر", "User ID")), 1),
                B("dd", null, [
                  B("bdi", bx, Y(d.value.id), 1)
                ])
              ])) : te("", !0)
            ], 64)) : w.value === "create" ? (C(), D(fe, { key: 2 }, [
              j(Zt, {
                modelValue: d.value.firstName,
                "onUpdate:modelValue": A[5] || (A[5] = (k) => d.value.firstName = k),
                label: n("نام", "First name"),
                required: "",
                maxlength: "90",
                autocomplete: "given-name"
              }, null, 8, ["modelValue", "label"]),
              j(Zt, {
                modelValue: d.value.lastName,
                "onUpdate:modelValue": A[6] || (A[6] = (k) => d.value.lastName = k),
                label: n("نام خانوادگی", "Last name"),
                required: "",
                maxlength: "90",
                autocomplete: "family-name"
              }, null, 8, ["modelValue", "label"]),
              j(Zt, {
                modelValue: d.value.email,
                "onUpdate:modelValue": A[7] || (A[7] = (k) => d.value.email = k),
                label: n("ایمیل", "Email"),
                type: "email",
                required: "",
                maxlength: "254",
                dir: "ltr",
                autocomplete: "email"
              }, null, 8, ["modelValue", "label"]),
              j(Zt, {
                modelValue: d.value.phone,
                "onUpdate:modelValue": A[8] || (A[8] = (k) => d.value.phone = k),
                label: n("شماره همراه", "Mobile"),
                type: "tel",
                required: "",
                maxlength: "11",
                dir: "ltr",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"])
            ], 64)) : (C(), D(fe, { key: 3 }, [
              B("bdi", null, Y(d.value.name || d.value.email), 1),
              B("small", null, Y(w.value === "approve" ? n(
                "با تأیید، ورود با نقش انتخابی ممکن می‌شود.",
                "Approval enables sign-in with this role."
              ) : n(
                "نشست‌های قبلی این کاربر بسته می‌شوند.",
                "Existing sessions will end."
              )), 1)
            ], 64)),
            T.value ? (C(), z(ja, {
              key: 4,
              modelValue: d.value.nextRole,
              "onUpdate:modelValue": A[9] || (A[9] = (k) => d.value.nextRole = k),
              options: y.value.filter(
                (k) => w.value !== "role" || k.value !== d.value.roleId
              ),
              "show-label": "",
              label: n("نقش", "Role"),
              grouped: !1,
              required: ""
            }, null, 8, ["modelValue", "options", "label"])) : te("", !0),
            w.value === "password" || w.value === "create" ? (C(), D(fe, { key: 5 }, [
              j(fc, {
                modelValue: d.value.password,
                "onUpdate:modelValue": A[10] || (A[10] = (k) => d.value.password = k),
                "show-label": n("نمایش رمز", "Show password"),
                label: n("رمز جدید", "New password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"]),
              j(fc, {
                modelValue: d.value.confirmation,
                "onUpdate:modelValue": A[11] || (A[11] = (k) => d.value.confirmation = k),
                "show-label": n("نمایش تکرار رمز", "Show confirmation"),
                label: n("تکرار رمز", "Confirm password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"])
            ], 64)) : te("", !0),
            w.value === "profile" ? (C(), D(fe, { key: 6 }, [
              j(Zt, {
                modelValue: d.value.name,
                "onUpdate:modelValue": A[12] || (A[12] = (k) => d.value.name = k),
                label: n("نام و نام خانوادگی", "Full name"),
                required: "",
                maxlength: "90",
                autocomplete: "name"
              }, null, 8, ["modelValue", "label"]),
              j(Zt, {
                modelValue: d.value.phone,
                "onUpdate:modelValue": A[13] || (A[13] = (k) => d.value.phone = k),
                label: n("شمارهٔ تماس", "Phone"),
                type: "tel",
                dir: "ltr",
                maxlength: "11",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"]),
              j(Zt, {
                modelValue: d.value.email,
                "onUpdate:modelValue": A[14] || (A[14] = (k) => d.value.email = k),
                label: n("ایمیل ورود", "Sign-in email"),
                readonly: "",
                dir: "ltr"
              }, null, 8, ["modelValue", "label"]),
              B("div", wx, [
                (C(), z(X_, {
                  key: d.value.id + a.value,
                  single: "",
                  automatic: "",
                  extensions: ".jpg,.jpeg,.png,.webp",
                  "max-m-b": 5,
                  upload: x
                })),
                O.value ? (C(), z(He, {
                  key: 0,
                  class: "remove-photo",
                  variant: "soft",
                  tone: m(io).delete.tone,
                  disabled: u.value || L.value,
                  size: "sm",
                  "icon-label": n("حذف تصویر", "Remove photo"),
                  onClick: A[15] || (A[15] = (k) => r.value = !0)
                }, {
                  icon: $(() => [
                    j(Me, { name: "trash" })
                  ]),
                  _: 1
                }, 8, ["tone", "disabled", "icon-label"])) : te("", !0)
              ])
            ], 64)) : te("", !0),
            w.value !== "details" ? (C(), D("div", _x, [
              j(He, {
                type: "submit",
                disabled: L.value || T.value && !d.value.nextRole,
                tone: w.value === "profile" ? "success" : _[w.value][2],
                variant: w.value === "profile" ? "ghost" : "solid",
                busy: u.value
              }, {
                default: $(() => [
                  ge(Y(w.value === "profile" ? n("ذخیره", "Save") : _[w.value][0]), 1)
                ]),
                _: 1
              }, 8, ["disabled", "tone", "variant", "busy"]),
              j(He, {
                variant: "ghost",
                tone: w.value === "profile" ? "neutral" : "primary",
                disabled: u.value,
                onClick: A[16] || (A[16] = (k) => c.value = !1)
              }, {
                default: $(() => [
                  ge(Y(n("انصراف", "Cancel")), 1)
                ]),
                _: 1
              }, 8, ["tone", "disabled"])
            ])) : te("", !0)
          ], 32),
          j(jl, {
            modelValue: r.value,
            "onUpdate:modelValue": A[18] || (A[18] = (k) => r.value = k),
            title: n("تصویر نمایه حذف شود؟", "Remove profile photo?")
          }, {
            default: $(() => [
              B("div", Cx, [
                j(He, {
                  variant: "ghost",
                  onClick: A[17] || (A[17] = (k) => r.value = !1)
                }, {
                  default: $(() => [
                    ge(Y(n("انصراف", "Cancel")), 1)
                  ]),
                  _: 1
                }),
                j(He, {
                  tone: m(io).delete.tone,
                  busy: u.value,
                  onClick: U
                }, {
                  default: $(() => [
                    ge(Y(n("تأیید حذف", "Confirm removal")), 1)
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
}, Ex = /* @__PURE__ */ Ua(xx, [["__scopeId", "data-v-597e018b"]]), Sx = ["aria-busy"], kx = { class: "package-row" }, Ox = { class: "package-actions" }, Ax = ["data-package"], Tx = { class: "package-row" }, Px = { class: "package-title" }, Rx = { dir: "ltr" }, Ix = { class: "package-row" }, $x = { class: "package-meta" }, Fx = { class: "package-actions" }, Mx = { key: 0 }, Dx = { dir: "ltr" }, Lx = { key: 1 }, gc = "/api/v1/plugins", qx = {
  __name: "PluginManager",
  setup(e) {
    const t = (f, p) => document.documentElement.lang === "fa" ? f : p, n = Va(), o = V(), l = V(!1), i = V(), s = M({
      get: () => !!i.value,
      set: (f) => {
        !f && !l.value && (i.value = null);
      }
    }), r = V();
    function a(f) {
      var y;
      const p = (y = f.target.files) == null ? void 0 : y[0];
      if (f.target.value = "", !!p) {
        if (!/\.zip$/i.test(p.name) || !p.size || p.size > 8388608)
          return n(
            t("یک فایل ZIP تا ۸ مگابایت انتخاب کنید.", "Choose a ZIP up to 8 MB.")
          );
        i.value = {
          action: "zip",
          file: p,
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
    function u(f) {
      return f ? f.active ? [t("فعال", "Active"), "success"] : [t("غیرفعال", "Disabled"), "warning"] : [t("نصب نشده", "Not installed"), "neutral"];
    }
    function d(f) {
      var w, _, b, v;
      const p = o.value.installed[f.id], y = p ? p.active ? ["disable"] : ["enable", "uninstall"] : (_ = (w = o.value.previous) == null ? void 0 : w.installed[f.id]) != null && _.definition && !f.bundled ? [] : ["install"];
      return o.value.previous && ((p == null ? void 0 : p.active) !== ((b = o.value.previous.installed[f.id]) == null ? void 0 : b.active) || (p == null ? void 0 : p.digest) !== ((v = o.value.previous.installed[f.id]) == null ? void 0 : v.digest)) && y.push("rollback"), y;
    }
    async function h(f) {
      if (!l.value) {
        l.value = !0;
        try {
          const p = await fetch(
            f != null && f.file ? gc + "/zip" : gc,
            f != null && f.file ? {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": "application/zip",
                "X-Plugin-Revision": String(f.revision)
              },
              body: f.file
            } : f ? {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": "application/json"
              },
              body: JSON.stringify(f)
            } : { cache: "no-store" }
          );
          await $o(p), o.value = await p.json(), f && location.reload();
        } catch (p) {
          i.value = null, n(p instanceof so ? p.message : ls.connection), f && !f.file && (o.value = null);
        } finally {
          l.value = !1;
        }
      }
    }
    return Ue(() => h()), (f, p) => {
      var y;
      return C(), D(fe, null, [
        B("section", {
          class: "packages",
          "aria-busy": l.value
        }, [
          B("div", kx, [
            B("h2", null, Y(t("بسته‌های پلاگین", "Plugin packages")), 1),
            B("div", Ox, [
              B("input", {
                hidden: "",
                type: "file",
                accept: ".zip,application/zip",
                ref: (w) => r.value = w,
                onChange: a
              }, null, 544),
              j(He, {
                tone: "info",
                variant: "soft",
                disabled: l.value || !o.value,
                onClick: p[0] || (p[0] = (w) => r.value.click())
              }, {
                default: $(() => [
                  ge(Y(c.zip[0]), 1),
                  j(Me, {
                    name: "upload",
                    size: 16
                  })
                ]),
                _: 1
              }, 8, ["disabled"]),
              j(He, {
                variant: "ghost",
                tone: "neutral",
                size: "sm",
                disabled: l.value,
                onClick: p[1] || (p[1] = (w) => h())
              }, {
                default: $(() => [
                  ge(Y(t("به‌روزرسانی فهرست", "Refresh")), 1),
                  j(Me, {
                    name: "rotate-ccw",
                    size: 16
                  })
                ]),
                _: 1
              }, 8, ["disabled"])
            ])
          ]),
          o.value ? te("", !0) : (C(), z(m(tl), {
            key: 0,
            tone: l.value ? "info" : "warning"
          }, {
            default: $(() => [
              ge(Y(l.value ? t("در حال دریافت فهرست…", "Loading…") : t("فهرست را دوباره دریافت کنید.", "Refresh to get the latest list.")), 1)
            ]),
            _: 1
          }, 8, ["tone"])),
          (C(!0), D(fe, null, Ve((y = o.value) == null ? void 0 : y.packages, (w) => {
            var _;
            return C(), D("article", {
              "data-package": w.id,
              key: w.id
            }, [
              B("div", Tx, [
                B("div", Px, [
                  j(Me, {
                    name: "package",
                    size: 22
                  }),
                  B("h3", null, Y(t(w.title, w.english) || w.id), 1),
                  B("bdi", Rx, "v" + Y(w.version), 1),
                  (_ = o.value.installed[w.id]) != null && _.digest ? (C(), z(m(po), {
                    key: 0,
                    tone: "info"
                  }, {
                    default: $(() => [...p[5] || (p[5] = [
                      ge("ZIP", -1)
                    ])]),
                    _: 1
                  })) : te("", !0)
                ]),
                j(m(po), {
                  tone: u(o.value.installed[w.id])[1]
                }, {
                  default: $(() => [
                    ge(Y(u(o.value.installed[w.id])[0]), 1)
                  ]),
                  _: 2
                }, 1032, ["tone"])
              ]),
              B("div", Ix, [
                B("div", $x, [
                  B("span", null, [
                    ge(Y(t("ماژول", "Module")) + " ", 1),
                    B("bdi", null, Y(w.modules.join(", ")), 1)
                  ]),
                  B("span", null, [
                    ge(Y(t("پیش‌نیاز", "Requires")) + " ", 1),
                    B("bdi", null, Y(w.requires.join(", ") || "—"), 1)
                  ])
                ]),
                B("div", Fx, [
                  (C(!0), D(fe, null, Ve(d(w), (b) => (C(), z(He, {
                    key: b,
                    "data-command": b,
                    tone: c[b][1],
                    variant: b === "rollback" ? "ghost" : "soft",
                    disabled: l.value,
                    onClick: (v) => i.value = {
                      action: b,
                      id: w.id,
                      version: w.version,
                      revision: o.value.revision
                    }
                  }, {
                    default: $(() => [
                      ge(Y(c[b][0]), 1),
                      j(Me, {
                        name: c[b][2],
                        size: 16
                      }, null, 8, ["name"])
                    ]),
                    _: 2
                  }, 1032, ["data-command", "tone", "variant", "disabled", "onClick"]))), 128))
                ])
              ])
            ], 8, Ax);
          }), 128))
        ], 8, Sx),
        j(jl, {
          modelValue: s.value,
          "onUpdate:modelValue": p[4] || (p[4] = (w) => s.value = w),
          title: i.value ? c[i.value.action][0] : ""
        }, ud({
          default: $(() => [
            i.value ? (C(), D(fe, { key: 0 }, [
              i.value.file ? te("", !0) : (C(), D("strong", Mx, [
                B("bdi", Dx, Y(i.value.id) + " · v" + Y(i.value.version), 1)
              ])),
              i.value.file ? (C(), D("p", Lx, [
                B("bdi", null, Y(i.value.file.name), 1)
              ])) : te("", !0),
              B("p", null, Y(c[i.value.action][3]), 1),
              i.value.action === "rollback" ? (C(), z(m(tl), { key: 2 }, {
                default: $(() => [
                  ge(Y(t("وضعیت پس از بازگشت", "Restored state")) + " · " + Y(u(o.value.previous.installed[i.value.id])[0]), 1)
                ]),
                _: 1
              })) : te("", !0)
            ], 64)) : te("", !0)
          ]),
          _: 2
        }, [
          i.value ? {
            name: "footer",
            fn: $(() => [
              j(He, {
                variant: "ghost",
                tone: "neutral",
                disabled: l.value,
                onClick: p[2] || (p[2] = (w) => s.value = !1)
              }, {
                default: $(() => [
                  ge(Y(t("انصراف", "Cancel")), 1)
                ]),
                _: 1
              }, 8, ["disabled"]),
              j(He, {
                tone: c[i.value.action][1],
                busy: l.value,
                onClick: p[3] || (p[3] = (w) => h(i.value))
              }, {
                default: $(() => [
                  ge(Y(t("تأیید", "Confirm")), 1)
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
}, Nx = /* @__PURE__ */ Ua(qx, [["__scopeId", "data-v-b726c9d4"]]), Vx = { class: "between" }, Bx = { class: "row" }, jx = ["aria-label", "aria-expanded"], Ux = ["href"], Hx = { class: "row" }, Kx = ["aria-label", "aria-pressed"], Wx = { class: "between catalog-top" }, zx = { key: 0 }, Gx = ["aria-label", "aria-expanded"], Yx = {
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
    const t = V(!1), n = V();
    function o(s) {
      t.value && (s.type === "click" && !s.target.closest("a, .mini-nav button") || (t.value = !1, s.type === "keydown" && n.value.focus()));
    }
    const l = Bt(e, "dark"), i = Bt(e, "rail");
    return (s, r) => (C(), D(fe, null, [
      B("header", null, [
        B("div", Vx, [
          B("div", Bx, [
            B("button", {
              ref_key: "toggle",
              ref: n,
              class: "frame-toggle",
              type: "button",
              "aria-controls": "frame-navigation",
              "aria-label": t.value ? e.collapseLabel : e.expandLabel,
              "aria-expanded": t.value,
              onClick: r[0] || (r[0] = (a) => t.value = !t.value),
              onKeydown: pt(o, ["esc"])
            }, [
              j(Me, {
                name: "panel-right",
                size: 20
              })
            ], 40, jx),
            B("a", {
              class: "brand",
              href: e.home
            }, Y(e.brand), 9, Ux),
            r[3] || (r[3] = B("span", { class: "divider" }, null, -1)),
            B("strong", null, Y(e.title), 1),
            se(s.$slots, "version")
          ]),
          B("div", Hx, [
            se(s.$slots, "actions"),
            B("button", {
              class: "icon outline",
              "aria-label": l.value ? e.lightLabel : e.darkLabel,
              "aria-pressed": l.value,
              onClick: r[1] || (r[1] = (a) => l.value = !l.value)
            }, [
              j(Me, {
                name: l.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ], 8, Kx)
          ])
        ])
      ]),
      B("div", {
        class: ot(["layout", { rail: i.value }])
      }, [
        B("aside", {
          id: "frame-navigation",
          class: ot({ expanded: t.value }),
          onClick: o,
          onKeydown: pt(o, ["esc"])
        }, [
          B("div", Wx, [
            i.value ? te("", !0) : (C(), D("b", zx, Y(e.menu), 1)),
            B("button", {
              "aria-label": i.value ? e.expandLabel : e.collapseLabel,
              "aria-expanded": !i.value,
              onClick: r[2] || (r[2] = (a) => {
                i.value = !i.value, s.$emit("toggle");
              })
            }, [
              j(Me, {
                name: "panel-right",
                size: 18
              })
            ], 8, Gx)
          ]),
          se(s.$slots, "navigation")
        ], 34),
        B("main", null, [
          se(s.$slots, "default")
        ])
      ], 2)
    ], 64));
  }
}, Xx = ["disabled"], Jx = ["aria-current", "aria-label", "title"], Zx = { key: 0 }, Qx = { key: 0 }, eE = ["href", "aria-current", "title", "aria-label"], tE = { key: 0 }, nE = { class: "heading" }, oE = { class: "between page-path" }, lE = ["title", "src"], iE = {
  __name: "Panel",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (O, U) => t ? O : U, o = n("مستندات توسعه", "Developer documentation"), l = n("پیشخوان", "Dashboard"), i = /* @__PURE__ */ Object.assign({
      "./modules/users/pages/users.vue": Ex
    });
    function s({ module: O, bundle: U, export: N }) {
      return /* @__PURE__ */ nd(
        () => new Promise((K, X) => {
          window.CarvanakVue = Um, window.CarvanakUI = { Button: He, Glyph: Me };
          const q = document.createElement("script");
          q.src = "/api/v1/plugins/assets/" + O + "/" + U + "/page.js", q.onload = () => window[N] ? K(window[N]) : X(new Error("Missing package export")), q.onerror = X, document.head.append(q);
        })
      );
    }
    const r = Array.from(
      document.querySelectorAll("template[data-page]"),
      ({ dataset: O }) => ({
        ...O,
        component: O.bundle ? s(O) : O.module === "plugins" ? Nx : i["./modules/" + O.module + "/pages/" + O.page + ".vue"]
      })
    ).filter((O) => O.component), a = [...new Set(r.map((O) => O.group))], c = V(location.hash.slice(1)), u = V(""), d = V(null), h = {
      panel: n("رابط پنل", "Panel API"),
      service: n("سرویس مستقل", "Standalone API"),
      iam: n("ارتباط بین سرویس‌ها", "Service to service"),
      identity: n("راهنمای احراز هویت", "Authentication guide")
    };
    function f(O) {
      const U = O.currentTarget.contentDocument;
      if (!U) return;
      const N = new URL(U.URL);
      u.value = N.pathname === "/admin/docs/identity" && N.searchParams.get("guide") === "auth" ? h.identity : h[U.documentElement.dataset.source] || h.panel;
    }
    function p(O) {
      O.preventDefault();
      const U = d.value;
      U && U.contentWindow.location.replace(U.src);
    }
    const y = () => {
      u.value = "", c.value = location.hash.slice(1);
    };
    window.addEventListener("hashchange", y), bt(() => window.removeEventListener("hashchange", y));
    const w = M(() => c.value.endsWith("/scalar")), _ = M(
      () => r.find((O) => O.page === c.value.replace(/\/scalar$/, ""))
    ), b = M(() => {
      var U, N;
      if (((U = _.value) == null ? void 0 : U.module) === "plugins") return _.value.title;
      const O = (N = _.value) == null ? void 0 : N.moduleTitle;
      return O ? n("ماژول " + O, O + " module") : l;
    }), v = M(() => {
      var O;
      return ((O = _.value) == null ? void 0 : O.title) ?? l;
    }), g = V(localStorage.getItem("admin-theme") === "dark"), S = V(!1), T = V(!1), I = Va();
    Vt(() => {
      document.body.classList.toggle("dark", g.value), localStorage.setItem("admin-theme", g.value ? "dark" : "light");
    });
    async function L() {
      T.value = !0;
      try {
        const O = await fetch("/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
          body: "{}"
        });
        if (O.status === 204) return location.replace("/admin");
        I(await _p(O) || ls.logout);
      } catch {
        I(ls.connection);
      }
      T.value = !1;
    }
    function x() {
      location.hash = _.value.page + (w.value ? "" : "/scalar");
    }
    return (O, U) => (C(), z(Yx, {
      dark: g.value,
      "onUpdate:dark": U[0] || (U[0] = (N) => g.value = N),
      rail: S.value,
      "onUpdate:rail": U[1] || (U[1] = (N) => S.value = N),
      home: "/admin",
      brand: n("کاروانک", "Carvanak"),
      title: n("پنل مدیریت", "Administration"),
      menu: n("فهرست مدیریت", "Navigation"),
      "light-label": n("حالت روشن", "Light mode"),
      "dark-label": n("حالت تاریک", "Dark mode"),
      "expand-label": n("باز کردن فهرست", "Expand navigation"),
      "collapse-label": n("جمع کردن فهرست", "Collapse navigation")
    }, {
      actions: $(() => [
        B("button", {
          type: "button",
          class: "guide sign-out",
          disabled: T.value,
          onClick: L
        }, [
          j(Me, { name: "log-out" }),
          ge(Y(n("خروج", "Sign out")), 1)
        ], 8, Xx)
      ]),
      navigation: $(() => [
        B("nav", {
          class: ot(S.value ? "mini-nav" : "catalog-nav")
        }, [
          B("a", {
            href: "/admin",
            "aria-current": _.value ? void 0 : "page",
            "aria-label": m(l),
            title: m(l)
          }, [
            j(Me, {
              name: "layout-dashboard",
              size: 17
            }),
            S.value ? te("", !0) : (C(), D("span", Zx, Y(m(l)), 1))
          ], 8, Jx),
          (C(), D(fe, null, Ve(a, (N) => (C(), D(fe, { key: N }, [
            S.value ? te("", !0) : (C(), D("h3", Qx, Y(N), 1)),
            (C(!0), D(fe, null, Ve(m(r).filter((K) => K.group === N), (K) => (C(), D("a", {
              key: K.page,
              href: "#" + K.page,
              "aria-current": _.value === K ? "page" : void 0,
              title: K.title,
              "aria-label": K.title
            }, [
              j(Me, {
                name: K.icon,
                size: 17
              }, null, 8, ["name"]),
              S.value ? te("", !0) : (C(), D("span", tE, Y(K.title), 1))
            ], 8, eE))), 128))
          ], 64))), 64))
        ], 2)
      ]),
      default: $(() => [
        B("div", nE, [
          B("h1", null, Y(b.value), 1)
        ]),
        B("div", oE, [
          j(m(xp), {
            label: n("مسیر صفحه", "Breadcrumb"),
            items: [
              { text: n("پنل مدیریت", "Administration"), href: "/admin" },
              ..._.value && w.value ? [
                { text: v.value, href: "#" + _.value.page },
                {
                  text: m(o),
                  href: "#" + _.value.page + "/scalar",
                  onClick: p
                },
                { text: u.value || h.panel }
              ] : [{ text: v.value }]
            ]
          }, null, 8, ["label", "items"]),
          _.value ? (C(), z(He, {
            key: 0,
            size: "sm",
            tone: "info",
            variant: "soft",
            onClick: x
          }, {
            default: $(() => [
              ge(Y(w.value ? n("بازگشت", "Back") : m(o)), 1),
              j(Me, {
                name: w.value ? "chevron-left" : "clipboard-list"
              }, null, 8, ["name"])
            ]),
            _: 1
          })) : te("", !0)
        ]),
        _.value ? (C(), D(fe, { key: 0 }, [
          w.value ? (C(), D("iframe", {
            key: 0,
            ref_key: "docsFrame",
            ref: d,
            onLoad: f,
            onScalarSource: f,
            title: m(o),
            src: "/admin/docs/" + encodeURIComponent(_.value.module) + "?panel=1&mode=" + (g.value ? "dark" : "light")
          }, null, 40, lE)) : (C(), z(zl(_.value.component), {
            key: _.value.page
          }))
        ], 64)) : te("", !0)
      ]),
      _: 1
    }, 8, ["dark", "rail", "brand", "title", "menu", "light-label", "dark-label", "expand-label", "collapse-label"]));
  }
}, sE = /* @__PURE__ */ Ua(iE, [["__scopeId", "data-v-992cd9a7"]]);
zi({ render: () => ft(S_, null, () => ft(sE)) }).mount(
  "#lab"
);
