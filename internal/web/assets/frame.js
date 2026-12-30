var qp = Object.defineProperty;
var eu = (e) => {
  throw TypeError(e);
};
var Vp = (e, t, n) => t in e ? qp(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Kt = (e, t, n) => Vp(e, typeof t != "symbol" ? t + "" : t, n), Lp = (e, t, n) => t.has(e) || eu("Cannot " + n);
var yl = (e, t, n) => (Lp(e, t, "read from private field"), n ? n.call(e) : t.get(e)), tu = (e, t, n) => t.has(e) ? eu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function sa(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Ve = {}, No = [], Gt = () => {
}, Tc = () => !1, Kl = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ts = (e) => e.startsWith("onUpdate:"), Xe = Object.assign, ns = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Np = Object.prototype.hasOwnProperty, He = (e, t) => Np.call(e, t), we = Array.isArray, Bo = (e) => rl(e) === "[object Map]", xo = (e) => rl(e) === "[object Set]", nu = (e) => rl(e) === "[object Date]", Bp = (e) => rl(e) === "[object RegExp]", Se = (e) => typeof e == "function", nt = (e) => typeof e == "string", ln = (e) => typeof e == "symbol", Ye = (e) => e !== null && typeof e == "object", os = (e) => (Ye(e) || Se(e)) && Se(e.then) && Se(e.catch), Pc = Object.prototype.toString, rl = (e) => Pc.call(e), jp = (e) => rl(e).slice(8, -1), ua = (e) => rl(e) === "[object Object]", ls = (e) => nt(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, jo = /* @__PURE__ */ sa(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), ca = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, Up = /-\w/g, ft = ca(
  (e) => e.replace(Up, (t) => t.slice(1).toUpperCase())
), Hp = /\B([A-Z])/g, qt = ca(
  (e) => e.replace(Hp, "-$1").toLowerCase()
), zl = ca((e) => e.charAt(0).toUpperCase() + e.slice(1)), Uo = ca(
  (e) => e ? `on${zl(e)}` : ""
), Rt = (e, t) => !Object.is(e, t), Ho = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Ic = (e, t, n, o = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: o,
    value: n
  });
}, Ii = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, Ri = (e) => {
  const t = nt(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let ou;
const da = () => ou || (ou = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {}), Kp = "Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol", zp = /* @__PURE__ */ sa(Kp);
function Yt(e) {
  if (we(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const o = e[n], l = nt(o) ? Xp(o) : Yt(o);
      if (l)
        for (const i in l)
          t[i] = l[i];
    }
    return t;
  } else if (nt(e) || Ye(e))
    return e;
}
const Wp = /;(?![^(]*\))/g, Gp = /:([^]+)/, Yp = /\/\*[^]*?\*\//g;
function Xp(e) {
  const t = {};
  return e.replace(Yp, "").split(Wp).forEach((n) => {
    if (n) {
      const o = n.split(Gp);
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
  else if (Ye(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function gn(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !nt(t) && (e.class = it(t)), n && (e.style = Yt(n)), e;
}
const Jp = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Zp = /* @__PURE__ */ sa(Jp);
function Rc(e) {
  return !!e || e === "";
}
function Qp(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let o = 0; n && o < e.length; o++)
    n = eo(e[o], t[o]);
  return n;
}
function eo(e, t) {
  if (e === t) return !0;
  let n = nu(e), o = nu(t);
  if (n || o)
    return n && o ? e.getTime() === t.getTime() : !1;
  if (n = ln(e), o = ln(t), n || o)
    return e === t;
  if (n = we(e), o = we(t), n || o)
    return n && o ? Qp(e, t) : !1;
  if (n = Ye(e), o = Ye(t), n || o) {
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
function fa(e, t) {
  return e.findIndex((n) => eo(n, t));
}
const $c = (e) => !!(e && e.__v_isRef === !0), G = (e) => nt(e) ? e : e == null ? "" : we(e) || Ye(e) && (e.toString === Pc || !Se(e.toString)) ? $c(e) ? G(e.value) : JSON.stringify(e, Fc, 2) : String(e), Fc = (e, t) => $c(t) ? Fc(e, t.value) : Bo(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [o, l], i) => (n[Ua(o, i) + " =>"] = l, n),
    {}
  )
} : xo(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Ua(n))
} : ln(t) ? Ua(t) : Ye(t) && !we(t) && !ua(t) ? String(t) : t, Ua = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    ln(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
function ev(e) {
  return e == null ? "initial" : typeof e == "string" ? e === "" ? " " : e : String(e);
}
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let kt;
class is {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = kt, !t && kt && (this.index = (kt.scopes || (kt.scopes = [])).push(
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
      const n = kt;
      try {
        return kt = this, t();
      } finally {
        kt = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = kt, kt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (kt = this.prevScope, this.prevScope = void 0);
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
  return new is(e);
}
function ko() {
  return kt;
}
function So(e, t = !1) {
  kt && kt.cleanups.push(e);
}
let Qe;
const Ha = /* @__PURE__ */ new WeakSet();
class $l {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, kt && kt.active && kt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Ha.has(this) && (Ha.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Dc(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, lu(this), qc(this);
    const t = Qe, n = on;
    Qe = this, on = !0;
    try {
      return this.fn();
    } finally {
      Vc(this), Qe = t, on = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        us(t);
      this.deps = this.depsTail = void 0, lu(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Ha.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    _r(this) && this.run();
  }
  get dirty() {
    return _r(this);
  }
}
let Mc = 0, Ol, Al;
function Dc(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Al, Al = e;
    return;
  }
  e.next = Ol, Ol = e;
}
function rs() {
  Mc++;
}
function ss() {
  if (--Mc > 0)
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
function qc(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Vc(e) {
  let t, n = e.depsTail, o = n;
  for (; o; ) {
    const l = o.prevDep;
    o.version === -1 ? (o === n && (n = l), us(o), tv(o)) : t = o, o.dep.activeLink = o.prevActiveLink, o.prevActiveLink = void 0, o = l;
  }
  e.deps = t, e.depsTail = n;
}
function _r(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Lc(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Lc(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Fl) || (e.globalVersion = Fl, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !_r(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Qe, o = on;
  Qe = e, on = !0;
  try {
    qc(e);
    const l = e.fn(e._value);
    (t.version === 0 || Rt(l, e._value)) && (e.flags |= 128, e._value = l, t.version++);
  } catch (l) {
    throw t.version++, l;
  } finally {
    Qe = n, on = o, Vc(e), e.flags &= -3;
  }
}
function us(e, t = !1) {
  const { dep: n, prevSub: o, nextSub: l } = e;
  if (o && (o.nextSub = l, e.prevSub = void 0), l && (l.prevSub = o, e.nextSub = void 0), n.subs === e && (n.subs = o, !o && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      us(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function tv(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
function nv(e, t) {
  e.effect instanceof $l && (e = e.effect.fn);
  const n = new $l(e);
  t && Xe(n, t);
  try {
    n.run();
  } catch (l) {
    throw n.stop(), l;
  }
  const o = n.run.bind(n);
  return o.effect = n, o;
}
function ov(e) {
  e.effect.stop();
}
let on = !0;
const Nc = [];
function Pn() {
  Nc.push(on), on = !1;
}
function In() {
  const e = Nc.pop();
  on = e === void 0 ? !0 : e;
}
function lu(e) {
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
let Fl = 0;
class lv {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class pa {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Qe || !on || Qe === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Qe)
      n = this.activeLink = new lv(Qe, this), Qe.deps ? (n.prevDep = Qe.depsTail, Qe.depsTail.nextDep = n, Qe.depsTail = n) : Qe.deps = Qe.depsTail = n, Bc(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const o = n.nextDep;
      o.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = o), n.prevDep = Qe.depsTail, n.nextDep = void 0, Qe.depsTail.nextDep = n, Qe.depsTail = n, Qe.deps === n && (Qe.deps = o);
    }
    return n;
  }
  trigger(t) {
    this.version++, Fl++, this.notify(t);
  }
  notify(t) {
    rs();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      ss();
    }
  }
}
function Bc(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let o = t.deps; o; o = o.nextDep)
        Bc(o);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const $i = /* @__PURE__ */ new WeakMap(), co = Symbol(
  ""
), wr = Symbol(
  ""
), Ml = Symbol(
  ""
);
function St(e, t, n) {
  if (on && Qe) {
    let o = $i.get(e);
    o || $i.set(e, o = /* @__PURE__ */ new Map());
    let l = o.get(n);
    l || (o.set(n, l = new pa()), l.map = o, l.key = n), l.track();
  }
}
function Sn(e, t, n, o, l, i) {
  const a = $i.get(e);
  if (!a) {
    Fl++;
    return;
  }
  const r = (s) => {
    s && s.trigger();
  };
  if (rs(), t === "clear")
    a.forEach(r);
  else {
    const s = we(e), c = s && ls(n);
    if (s && n === "length") {
      const u = Number(o);
      a.forEach((d, h) => {
        (h === "length" || h === Ml || !ln(h) && h >= u) && r(d);
      });
    } else
      switch ((n !== void 0 || a.has(void 0)) && r(a.get(n)), c && r(a.get(Ml)), t) {
        case "add":
          s ? c && r(a.get("length")) : (r(a.get(co)), Bo(e) && r(a.get(wr)));
          break;
        case "delete":
          s || (r(a.get(co)), Bo(e) && r(a.get(wr)));
          break;
        case "set":
          Bo(e) && r(a.get(co));
          break;
      }
  }
  ss();
}
function iv(e, t) {
  const n = $i.get(e);
  return n && n.get(t);
}
function Io(e) {
  const t = Fe(e);
  return t === e ? t : (St(t, "iterate", Ml), Nt(e) ? t : t.map(mt));
}
function va(e) {
  return St(e = Fe(e), "iterate", Ml), e;
}
const av = {
  __proto__: null,
  [Symbol.iterator]() {
    return Ka(this, Symbol.iterator, mt);
  },
  concat(...e) {
    return Io(this).concat(
      ...e.map((t) => we(t) ? Io(t) : t)
    );
  },
  entries() {
    return Ka(this, "entries", (e) => (e[1] = mt(e[1]), e));
  },
  every(e, t) {
    return _n(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return _n(this, "filter", e, t, (n) => n.map(mt), arguments);
  },
  find(e, t) {
    return _n(this, "find", e, t, mt, arguments);
  },
  findIndex(e, t) {
    return _n(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return _n(this, "findLast", e, t, mt, arguments);
  },
  findLastIndex(e, t) {
    return _n(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return _n(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return za(this, "includes", e);
  },
  indexOf(...e) {
    return za(this, "indexOf", e);
  },
  join(e) {
    return Io(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return za(this, "lastIndexOf", e);
  },
  map(e, t) {
    return _n(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return bl(this, "pop");
  },
  push(...e) {
    return bl(this, "push", e);
  },
  reduce(e, ...t) {
    return iu(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return iu(this, "reduceRight", e, t);
  },
  shift() {
    return bl(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return _n(this, "some", e, t, void 0, arguments);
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
    return Ka(this, "values", mt);
  }
};
function Ka(e, t, n) {
  const o = va(e), l = o[t]();
  return o !== e && !Nt(e) && (l._next = l.next, l.next = () => {
    const i = l._next();
    return i.done || (i.value = n(i.value)), i;
  }), l;
}
const rv = Array.prototype;
function _n(e, t, n, o, l, i) {
  const a = va(e), r = a !== e && !Nt(e), s = a[t];
  if (s !== rv[t]) {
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
function iu(e, t, n, o) {
  const l = va(e);
  let i = n;
  return l !== e && (Nt(e) ? n.length > 3 && (i = function(a, r, s) {
    return n.call(this, a, r, s, e);
  }) : i = function(a, r, s) {
    return n.call(this, a, mt(r), s, e);
  }), l[t](i, ...o);
}
function za(e, t, n) {
  const o = Fe(e);
  St(o, "iterate", Ml);
  const l = o[t](...n);
  return (l === -1 || l === !1) && ga(n[0]) ? (n[0] = Fe(n[0]), o[t](...n)) : l;
}
function bl(e, t, n = []) {
  Pn(), rs();
  const o = Fe(e)[t].apply(e, n);
  return ss(), In(), o;
}
const sv = /* @__PURE__ */ sa("__proto__,__v_isRef,__isVue"), jc = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(ln)
);
function uv(e) {
  ln(e) || (e = String(e));
  const t = Fe(this);
  return St(t, "has", e), t.hasOwnProperty(e);
}
class Uc {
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
      return o === (l ? i ? Yc : Gc : i ? Wc : zc).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(o) ? t : void 0;
    const a = we(t);
    if (!l) {
      let s;
      if (a && (s = av[n]))
        return s;
      if (n === "hasOwnProperty")
        return uv;
    }
    const r = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      rt(t) ? t : o
    );
    if ((ln(n) ? jc.has(n) : sv(n)) || (l || St(t, "get", n), i))
      return r;
    if (rt(r)) {
      const s = a && ls(n) ? r : r.value;
      return l && Ye(s) ? Fi(s) : s;
    }
    return Ye(r) ? l ? Fi(r) : Dn(r) : r;
  }
}
class Hc extends Uc {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, o, l) {
    let i = t[n];
    if (!this._isShallow) {
      const s = Rn(i);
      if (!Nt(o) && !Rn(o) && (i = Fe(i), o = Fe(o)), !we(t) && rt(i) && !rt(o))
        return s || (i.value = o), !0;
    }
    const a = we(t) && ls(n) ? Number(n) < t.length : He(t, n), r = Reflect.set(
      t,
      n,
      o,
      rt(t) ? t : l
    );
    return t === Fe(l) && (a ? Rt(o, i) && Sn(t, "set", n, o) : Sn(t, "add", n, o)), r;
  }
  deleteProperty(t, n) {
    const o = He(t, n);
    t[n];
    const l = Reflect.deleteProperty(t, n);
    return l && o && Sn(t, "delete", n, void 0), l;
  }
  has(t, n) {
    const o = Reflect.has(t, n);
    return (!ln(n) || !jc.has(n)) && St(t, "has", n), o;
  }
  ownKeys(t) {
    return St(
      t,
      "iterate",
      we(t) ? "length" : co
    ), Reflect.ownKeys(t);
  }
}
class Kc extends Uc {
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
const cv = /* @__PURE__ */ new Hc(), dv = /* @__PURE__ */ new Kc(), fv = /* @__PURE__ */ new Hc(!0), pv = /* @__PURE__ */ new Kc(!0), Cr = (e) => e, ei = (e) => Reflect.getPrototypeOf(e);
function vv(e, t, n) {
  return function(...o) {
    const l = this.__v_raw, i = Fe(l), a = Bo(i), r = e === "entries" || e === Symbol.iterator && a, s = e === "keys" && a, c = l[e](...o), u = n ? Cr : t ? Di : mt;
    return !t && St(
      i,
      "iterate",
      s ? wr : co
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
function ti(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function hv(e, t) {
  const n = {
    get(l) {
      const i = this.__v_raw, a = Fe(i), r = Fe(l);
      e || (Rt(l, r) && St(a, "get", l), St(a, "get", r));
      const { has: s } = ei(a), c = t ? Cr : e ? Di : mt;
      if (s.call(a, l))
        return c(i.get(l));
      if (s.call(a, r))
        return c(i.get(r));
      i !== a && i.get(l);
    },
    get size() {
      const l = this.__v_raw;
      return !e && St(Fe(l), "iterate", co), l.size;
    },
    has(l) {
      const i = this.__v_raw, a = Fe(i), r = Fe(l);
      return e || (Rt(l, r) && St(a, "has", l), St(a, "has", r)), l === r ? i.has(l) : i.has(l) || i.has(r);
    },
    forEach(l, i) {
      const a = this, r = a.__v_raw, s = Fe(r), c = t ? Cr : e ? Di : mt;
      return !e && St(s, "iterate", co), r.forEach((u, d) => l.call(i, c(u), c(d), a));
    }
  };
  return Xe(
    n,
    e ? {
      add: ti("add"),
      set: ti("set"),
      delete: ti("delete"),
      clear: ti("clear")
    } : {
      add(l) {
        !t && !Nt(l) && !Rn(l) && (l = Fe(l));
        const i = Fe(this);
        return ei(i).has.call(i, l) || (i.add(l), Sn(i, "add", l, l)), this;
      },
      set(l, i) {
        !t && !Nt(i) && !Rn(i) && (i = Fe(i));
        const a = Fe(this), { has: r, get: s } = ei(a);
        let c = r.call(a, l);
        c || (l = Fe(l), c = r.call(a, l));
        const u = s.call(a, l);
        return a.set(l, i), c ? Rt(i, u) && Sn(a, "set", l, i) : Sn(a, "add", l, i), this;
      },
      delete(l) {
        const i = Fe(this), { has: a, get: r } = ei(i);
        let s = a.call(i, l);
        s || (l = Fe(l), s = a.call(i, l)), r && r.call(i, l);
        const c = i.delete(l);
        return s && Sn(i, "delete", l, void 0), c;
      },
      clear() {
        const l = Fe(this), i = l.size !== 0, a = l.clear();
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
    n[l] = vv(l, e, t);
  }), n;
}
function ha(e, t) {
  const n = hv(e, t);
  return (o, l, i) => l === "__v_isReactive" ? !e : l === "__v_isReadonly" ? e : l === "__v_raw" ? o : Reflect.get(
    He(n, l) && l in o ? n : o,
    l,
    i
  );
}
const mv = {
  get: /* @__PURE__ */ ha(!1, !1)
}, gv = {
  get: /* @__PURE__ */ ha(!1, !0)
}, yv = {
  get: /* @__PURE__ */ ha(!0, !1)
}, bv = {
  get: /* @__PURE__ */ ha(!0, !0)
}, zc = /* @__PURE__ */ new WeakMap(), Wc = /* @__PURE__ */ new WeakMap(), Gc = /* @__PURE__ */ new WeakMap(), Yc = /* @__PURE__ */ new WeakMap();
function _v(e) {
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
function wv(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : _v(jp(e));
}
function Dn(e) {
  return Rn(e) ? e : ma(
    e,
    !1,
    cv,
    mv,
    zc
  );
}
function cs(e) {
  return ma(
    e,
    !1,
    fv,
    gv,
    Wc
  );
}
function Fi(e) {
  return ma(
    e,
    !0,
    dv,
    yv,
    Gc
  );
}
function xn(e) {
  return ma(
    e,
    !0,
    pv,
    bv,
    Yc
  );
}
function ma(e, t, n, o, l) {
  if (!Ye(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = wv(e);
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
function fn(e) {
  return Rn(e) ? fn(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Rn(e) {
  return !!(e && e.__v_isReadonly);
}
function Nt(e) {
  return !!(e && e.__v_isShallow);
}
function ga(e) {
  return e ? !!e.__v_raw : !1;
}
function Fe(e) {
  const t = e && e.__v_raw;
  return t ? Fe(t) : e;
}
function Mi(e) {
  return !He(e, "__v_skip") && Object.isExtensible(e) && Ic(e, "__v_skip", !0), e;
}
const mt = (e) => Ye(e) ? Dn(e) : e, Di = (e) => Ye(e) ? Fi(e) : e;
function rt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function q(e) {
  return Xc(e, !1);
}
function st(e) {
  return Xc(e, !0);
}
function Xc(e, t) {
  return rt(e) ? e : new Cv(e, t);
}
class Cv {
  constructor(t, n) {
    this.dep = new pa(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Fe(t), this._value = n ? t : mt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, o = this.__v_isShallow || Nt(t) || Rn(t);
    t = o ? t : Fe(t), Rt(t, n) && (this._rawValue = t, this._value = o ? t : mt(t), this.dep.trigger());
  }
}
function Jc(e) {
  e.dep && e.dep.trigger();
}
function m(e) {
  return rt(e) ? e.value : e;
}
function tt(e) {
  return Se(e) ? e() : m(e);
}
const xv = {
  get: (e, t, n) => t === "__v_raw" ? e : m(Reflect.get(e, t, n)),
  set: (e, t, n, o) => {
    const l = e[t];
    return rt(l) && !rt(n) ? (l.value = n, !0) : Reflect.set(e, t, n, o);
  }
};
function ds(e) {
  return fn(e) ? e : new Proxy(e, xv);
}
class kv {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new pa(), { get: o, set: l } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = o, this._set = l;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function fs(e) {
  return new kv(e);
}
function en(e) {
  const t = we(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = Zc(e, n);
  return t;
}
class Sv {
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
    return iv(Fe(this._object), this._key);
  }
}
class Ev {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
function ps(e, t, n) {
  return rt(e) ? e : Se(e) ? new Ev(e) : Ye(e) && arguments.length > 1 ? Zc(e, t, n) : q(e);
}
function Zc(e, t, n) {
  const o = e[t];
  return rt(o) ? o : new Sv(e, t, n);
}
class Ov {
  constructor(t, n, o) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new pa(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Fl - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = o;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Qe !== this)
      return Dc(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Lc(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Av(e, t, n = !1) {
  let o, l;
  return Se(e) ? o = e : (o = e.get, l = e.set), new Ov(o, l, n);
}
const Tv = {
  GET: "get",
  HAS: "has",
  ITERATE: "iterate"
}, Pv = {
  SET: "set",
  ADD: "add",
  DELETE: "delete",
  CLEAR: "clear"
}, ni = {}, qi = /* @__PURE__ */ new WeakMap();
let Hn;
function Iv() {
  return Hn;
}
function Qc(e, t = !1, n = Hn) {
  if (n) {
    let o = qi.get(n);
    o || qi.set(n, o = []), o.push(e);
  }
}
function Rv(e, t, n = Ve) {
  const { immediate: o, deep: l, once: i, scheduler: a, augmentJob: r, call: s } = n, c = (g) => l ? g : Nt(g) || l === !1 || l === 0 ? En(g, 1) : En(g);
  let u, d, h, p, v = !1, y = !1;
  if (rt(e) ? (d = () => e.value, v = Nt(e)) : fn(e) ? (d = () => c(e), v = !0) : we(e) ? (y = !0, v = e.some((g) => fn(g) || Nt(g)), d = () => e.map((g) => {
    if (rt(g))
      return g.value;
    if (fn(g))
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
  } : d = Gt, t && l) {
    const g = d, E = l === !0 ? 1 / 0 : l;
    d = () => En(g(), E);
  }
  const w = ko(), _ = () => {
    u.stop(), w && w.active && ns(w.effects, u);
  };
  if (i && t) {
    const g = t;
    t = (...E) => {
      g(...E), _();
    };
  }
  let b = y ? new Array(e.length).fill(ni) : ni;
  const f = (g) => {
    if (!(!(u.flags & 1) || !u.dirty && !g))
      if (t) {
        const E = u.run();
        if (l || v || (y ? E.some((O, R) => Rt(O, b[R])) : Rt(E, b))) {
          h && h();
          const O = Hn;
          Hn = u;
          try {
            const R = [
              E,
              // pass undefined as the old value when it's changed for the first time
              b === ni ? void 0 : y && b[0] === ni ? [] : b,
              p
            ];
            b = E, s ? s(t, 3, R) : (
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
  return r && r(f), u = new $l(d), u.scheduler = a ? () => a(f, !1) : f, p = (g) => Qc(g, !1, u), h = u.onStop = () => {
    const g = qi.get(u);
    if (g) {
      if (s)
        s(g, 4);
      else
        for (const E of g) E();
      qi.delete(u);
    }
  }, t ? o ? f(!0) : b = u.run() : a ? a(f.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function En(e, t = 1 / 0, n) {
  if (t <= 0 || !Ye(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, rt(e))
    En(e.value, t, n);
  else if (we(e))
    for (let o = 0; o < e.length; o++)
      En(e[o], t, n);
  else if (xo(e) || Bo(e))
    e.forEach((o) => {
      En(o, t, n);
    });
  else if (ua(e)) {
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
const ed = [];
function $v(e) {
  ed.push(e);
}
function Fv() {
  ed.pop();
}
function Mv(e, t) {
}
const Dv = {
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
}, qv = {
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
function Zt(e, t, n, o) {
  if (Se(e)) {
    const l = sl(e, t, n, o);
    return l && os(l) && l.catch((i) => {
      Eo(i, t, n);
    }), l;
  }
  if (we(e)) {
    const l = [];
    for (let i = 0; i < e.length; i++)
      l.push(Zt(e[i], t, n, o));
    return l;
  }
}
function Eo(e, t, n, o = !0) {
  const l = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: a } = t && t.appContext.config || Ve;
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
  Vv(e, n, l, o, a);
}
function Vv(e, t, n, o = !0, l = !1) {
  if (l)
    throw e;
  console.error(e);
}
const $t = [];
let cn = -1;
const Ko = [];
let Kn = null, Mo = 0;
const td = /* @__PURE__ */ Promise.resolve();
let Vi = null;
function ze(e) {
  const t = Vi || td;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Lv(e) {
  let t = cn + 1, n = $t.length;
  for (; t < n; ) {
    const o = t + n >>> 1, l = $t[o], i = ql(l);
    i < e || i === e && l.flags & 2 ? t = o + 1 : n = o;
  }
  return t;
}
function vs(e) {
  if (!(e.flags & 1)) {
    const t = ql(e), n = $t[$t.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= ql(n) ? $t.push(e) : $t.splice(Lv(t), 0, e), e.flags |= 1, nd();
  }
}
function nd() {
  Vi || (Vi = td.then(od));
}
function Dl(e) {
  we(e) ? Ko.push(...e) : Kn && e.id === -1 ? Kn.splice(Mo + 1, 0, e) : e.flags & 1 || (Ko.push(e), e.flags |= 1), nd();
}
function au(e, t, n = cn + 1) {
  for (; n < $t.length; n++) {
    const o = $t[n];
    if (o && o.flags & 2) {
      if (e && o.id !== e.uid)
        continue;
      $t.splice(n, 1), n--, o.flags & 4 && (o.flags &= -2), o(), o.flags & 4 || (o.flags &= -2);
    }
  }
}
function Li(e) {
  if (Ko.length) {
    const t = [...new Set(Ko)].sort(
      (n, o) => ql(n) - ql(o)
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
const ql = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function od(e) {
  try {
    for (cn = 0; cn < $t.length; cn++) {
      const t = $t[cn];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), sl(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; cn < $t.length; cn++) {
      const t = $t[cn];
      t && (t.flags &= -2);
    }
    cn = -1, $t.length = 0, Li(), Vi = null, ($t.length || Ko.length) && od();
  }
}
let Do, oi = [];
function ld(e, t) {
  var n, o;
  Do = e, Do ? (Do.enabled = !0, oi.forEach(({ event: l, args: i }) => Do.emit(l, ...i)), oi = []) : /* handle late devtools injection - only do this if we are in an actual */ /* browser environment to avoid the timer handle stalling test runner exit */ /* (#4815) */ typeof window < "u" && // some envs mock window but not fully
  window.HTMLElement && // also exclude jsdom
  // eslint-disable-next-line no-restricted-syntax
  !((o = (n = window.navigator) == null ? void 0 : n.userAgent) != null && o.includes("jsdom")) ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((i) => {
    ld(i, t);
  }), setTimeout(() => {
    Do || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, oi = []);
  }, 3e3)) : oi = [];
}
let yt = null, ya = null;
function Vl(e) {
  const t = yt;
  return yt = e, ya = e && e.type.__scopeId || null, t;
}
function Nv(e) {
  ya = e;
}
function Bv() {
  ya = null;
}
const jv = (e) => A;
function A(e, t = yt, n) {
  if (!t || e._n)
    return e;
  const o = (...l) => {
    o._d && Bl(-1);
    const i = Vl(t);
    let a;
    try {
      a = e(...l);
    } finally {
      Vl(i), o._d && Bl(1);
    }
    return a;
  };
  return o._n = !0, o._c = !0, o._d = !0, o;
}
function Et(e, t) {
  if (yt === null)
    return e;
  const n = Zl(yt), o = e.dirs || (e.dirs = []);
  for (let l = 0; l < t.length; l++) {
    let [i, a, r, s = Ve] = t[l];
    i && (Se(i) && (i = {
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
function dn(e, t, n, o) {
  const l = e.dirs, i = t && t.dirs;
  for (let a = 0; a < l.length; a++) {
    const r = l[a];
    i && (r.oldValue = i[a].value);
    let s = r.dir[o];
    s && (Pn(), Zt(s, n, 8, [
      e.el,
      r,
      e,
      t
    ]), In());
  }
}
const id = Symbol("_vte"), ad = (e) => e.__isTeleport, Tl = (e) => e && (e.disabled || e.disabled === ""), ru = (e) => e && (e.defer || e.defer === ""), su = (e) => typeof SVGElement < "u" && e instanceof SVGElement, uu = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, xr = (e, t) => {
  const n = e && e.to;
  return nt(n) ? t ? t(n) : null : n;
}, rd = {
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
      const E = t.el = y(""), O = t.anchor = y("");
      p(E, n, o), p(O, n, o);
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
        const x = t.target = xr(t.props, v), S = sd(x, t, y, p);
        x && (a !== "svg" && su(x) ? a = "svg" : a !== "mathml" && uu(x) && (a = "mathml"), l && l.isCE && (l.ce._teleportTargets || (l.ce._teleportTargets = /* @__PURE__ */ new Set())).add(x), _ || (R(x, S), wi(t, !1)));
      };
      _ && (R(n, O), wi(t, !0)), ru(t.props) ? (t.el.__isMounted = !1, dt(() => {
        V(), delete t.el.__isMounted;
      }, i)) : V();
    } else {
      if (ru(t.props) && e.el.__isMounted === !1) {
        dt(() => {
          rd.process(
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
      const E = t.anchor = e.anchor, O = t.target = e.target, R = t.targetAnchor = e.targetAnchor, V = Tl(e.props), x = V ? n : O, S = V ? E : R;
      if (a === "svg" || su(O) ? a = "svg" : (a === "mathml" || uu(O)) && (a = "mathml"), g ? (h(
        e.dynamicChildren,
        g,
        x,
        l,
        i,
        a,
        r
      ), Ss(e, t, !0)) : s || d(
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
        V ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : li(
          t,
          n,
          E,
          c,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const T = t.target = xr(
          t.props,
          v
        );
        T && li(
          t,
          T,
          null,
          c,
          0
        );
      } else V && li(
        t,
        O,
        R,
        c,
        1
      );
      wi(t, _);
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
  move: li,
  hydrate: Uv
};
function li(e, t, n, { o: { insert: o }, m: l }, i = 2) {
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
function Uv(e, t, n, o, l, i, {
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
  const p = t.target = xr(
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
        t.targetAnchor || sd(p, t, u, c), d(
          y && a(y),
          t,
          p,
          n,
          o,
          l,
          i
        );
      }
    wi(t, v);
  } else v && t.shapeFlag & 16 && h(e, t, e, a(e));
  return t.anchor && a(t.anchor);
}
const ba = rd;
function wi(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let o, l;
    for (t ? (o = e.el, l = e.anchor) : (o = e.targetStart, l = e.targetAnchor); o && o !== l; )
      o.nodeType === 1 && o.setAttribute("data-v-owner", n.uid), o = o.nextSibling;
    n.ut();
  }
}
function sd(e, t, n, o) {
  const l = t.targetStart = n(""), i = t.targetAnchor = n("");
  return l[id] = i, e && (o(l, e), o(i, e)), i;
}
const kn = Symbol("_leaveCb"), ii = Symbol("_enterCb");
function hs() {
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
const zt = [Function, Array], ms = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: zt,
  onEnter: zt,
  onAfterEnter: zt,
  onEnterCancelled: zt,
  // leave
  onBeforeLeave: zt,
  onLeave: zt,
  onAfterLeave: zt,
  onLeaveCancelled: zt,
  // appear
  onBeforeAppear: zt,
  onAppear: zt,
  onAfterAppear: zt,
  onAppearCancelled: zt
}, ud = (e) => {
  const t = e.subTree;
  return t.component ? ud(t.component) : t;
}, Hv = {
  name: "BaseTransition",
  props: ms,
  setup(e, { slots: t }) {
    const n = Je(), o = hs();
    return () => {
      const l = t.default && _a(t.default(), !0);
      if (!l || !l.length)
        return;
      const i = cd(l), a = Fe(e), { mode: r } = a;
      if (o.isLeaving)
        return Wa(i);
      const s = cu(i);
      if (!s)
        return Wa(i);
      let c = Jo(
        s,
        a,
        o,
        n,
        // #11061, ensure enterHooks is fresh after clone
        (d) => c = d
      );
      s.type !== at && $n(s, c);
      let u = n.subTree && cu(n.subTree);
      if (u && u.type !== at && !tn(u, s) && ud(n).type !== at) {
        let d = Jo(
          u,
          a,
          o,
          n
        );
        if ($n(u, d), r === "out-in" && s.type !== at)
          return o.isLeaving = !0, d.afterLeave = () => {
            o.isLeaving = !1, n.job.flags & 8 || n.update(), delete d.afterLeave, u = void 0;
          }, Wa(i);
        r === "in-out" && s.type !== at ? d.delayLeave = (h, p, v) => {
          const y = fd(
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
function cd(e) {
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
const dd = Hv;
function fd(e, t) {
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
  } = t, g = String(e.key), E = fd(n, e), O = (x, S) => {
    x && Zt(
      x,
      o,
      9,
      S
    );
  }, R = (x, S) => {
    const T = S[1];
    O(x, S), we(x) ? x.every(($) => $.length <= 1) && T() : x.length <= 1 && T();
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
      const T = E[g];
      T && tn(e, T) && T.el[kn] && T.el[kn](), O(S, [x]);
    },
    enter(x) {
      let S = c, T = u, $ = d;
      if (!n.isMounted)
        if (i)
          S = _ || c, T = b || u, $ = f || d;
        else
          return;
      let U = !1;
      const J = x[ii] = (X) => {
        U || (U = !0, X ? O($, [x]) : O(T, [x]), V.delayedLeave && V.delayedLeave(), x[ii] = void 0);
      };
      S ? R(S, [x, J]) : J();
    },
    leave(x, S) {
      const T = String(e.key);
      if (x[ii] && x[ii](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return S();
      O(h, [x]);
      let $ = !1;
      const U = x[kn] = (J) => {
        $ || ($ = !0, S(), J ? O(y, [x]) : O(v, [x]), x[kn] = void 0, E[T] === e && delete E[T]);
      };
      E[T] = e, p ? R(p, [x, U]) : U();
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
function Wa(e) {
  if (Gl(e))
    return e = an(e), e.children = null, e;
}
function cu(e) {
  if (!Gl(e))
    return ad(e.type) && e.children ? cd(e.children) : e;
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
function _a(e, t = !1, n) {
  let o = [], l = 0;
  for (let i = 0; i < e.length; i++) {
    let a = e[i];
    const r = n == null ? a.key : String(n) + String(a.key != null ? a.key : i);
    a.type === pe ? (a.patchFlag & 128 && l++, o = o.concat(
      _a(a.children, t, r)
    )) : (t || a.type !== at) && o.push(r != null ? an(a, { key: r }) : a);
  }
  if (l > 1)
    for (let i = 0; i < o.length; i++)
      o[i].patchFlag = -2;
  return o;
}
// @__NO_SIDE_EFFECTS__
function me(e, t) {
  return Se(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Xe({ name: e.name }, t, { setup: e })
  ) : e;
}
function Wl() {
  const e = Je();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function gs(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Kv(e) {
  const t = Je(), n = st(null);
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
const Ni = /* @__PURE__ */ new WeakMap();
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
  const i = o.shapeFlag & 4 ? Zl(o.component) : o.el, a = l ? null : i, { i: r, r: s } = e, c = t && t.r, u = r.refs === Ve ? r.refs = {} : r.refs, d = r.setupState, h = Fe(d), p = d === Ve ? Tc : (v) => He(h, v);
  if (c != null && c !== s) {
    if (du(t), nt(c))
      u[c] = null, p(c) && (d[c] = null);
    else if (rt(c)) {
      c.value = null;
      const v = t;
      v.k && (u[v.k] = null);
    }
  }
  if (Se(s))
    sl(s, r, 12, [a, u]);
  else {
    const v = nt(s), y = rt(s);
    if (v || y) {
      const w = () => {
        if (e.f) {
          const _ = v ? p(s) ? d[s] : u[s] : s.value;
          if (l)
            we(_) && ns(_, i);
          else if (we(_))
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
          w(), Ni.delete(e);
        };
        _.id = -1, Ni.set(e, _), dt(_, n);
      } else
        du(e), w();
    }
  }
}
function du(e) {
  const t = Ni.get(e);
  t && (t.flags |= 8, Ni.delete(e));
}
let fu = !1;
const Ro = () => {
  fu || (console.error("Hydration completed but contains mismatches."), fu = !0);
}, zv = (e) => e.namespaceURI.includes("svg") && e.tagName !== "foreignObject", Wv = (e) => e.namespaceURI.includes("MathML"), ai = (e) => {
  if (e.nodeType === 1) {
    if (zv(e)) return "svg";
    if (Wv(e)) return "mathml";
  }
}, qo = (e) => e.nodeType === 8;
function Gv(e) {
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
      n(null, f, g), Li(), g._vnode = f;
      return;
    }
    d(g.firstChild, f, null, null, null), Li(), g._vnode = f;
  }, d = (f, g, E, O, R, V = !1) => {
    V = V || !!g.dynamicChildren;
    const x = qo(f) && f.data === "[", S = () => y(
      f,
      g,
      E,
      O,
      R,
      x
    ), { type: T, ref: $, shapeFlag: U, patchFlag: J } = g;
    let X = f.nodeType;
    g.el = f, J === -2 && (V = !1, g.dynamicChildren = null);
    let H = null;
    switch (T) {
      case Xn:
        X !== 3 ? g.children === "" ? (s(g.el = l(""), a(f), f), H = f) : H = S() : (f.data !== g.children && (Ro(), f.data = g.children), H = i(f));
        break;
      case at:
        b(f) ? (H = i(f), _(
          g.el = f.content.firstChild,
          f,
          E
        )) : X !== 8 || x ? H = S() : H = i(f);
        break;
      case po:
        if (x && (f = i(f), X = f.nodeType), X === 1 || X === 3) {
          H = f;
          const j = !g.children.length;
          for (let D = 0; D < g.staticCount; D++)
            j && (g.children += H.nodeType === 1 ? H.outerHTML : H.data), D === g.staticCount - 1 && (g.anchor = H), H = i(H);
          return x ? i(H) : H;
        } else
          S();
        break;
      case pe:
        x ? H = v(
          f,
          g,
          E,
          O,
          R,
          V
        ) : H = S();
        break;
      default:
        if (U & 1)
          (X !== 1 || g.type.toLowerCase() !== f.tagName.toLowerCase()) && !b(f) ? H = S() : H = h(
            f,
            g,
            E,
            O,
            R,
            V
          );
        else if (U & 6) {
          g.slotScopeIds = R;
          const j = a(f);
          if (x ? H = w(f) : qo(f) && f.data === "teleport start" ? H = w(f, f.data, "teleport end") : H = i(f), t(
            g,
            j,
            null,
            E,
            O,
            ai(j),
            V
          ), Yn(g) && !g.type.__asyncResolved) {
            let D;
            x ? (D = L(pe), D.anchor = H ? H.previousSibling : j.lastChild) : D = f.nodeType === 3 ? he("") : L("div"), D.el = f, g.component.subTree = D;
          }
        } else U & 64 ? X !== 8 ? H = S() : H = g.type.hydrate(
          f,
          g,
          E,
          O,
          R,
          V,
          e,
          p
        ) : U & 128 && (H = g.type.hydrate(
          f,
          g,
          E,
          O,
          ai(a(f)),
          R,
          V,
          e,
          d
        ));
    }
    return $ != null && zo($, null, O, g), H;
  }, h = (f, g, E, O, R, V) => {
    V = V || !!g.dynamicChildren;
    const { type: x, props: S, patchFlag: T, shapeFlag: $, dirs: U, transition: J } = g, X = x === "input" || x === "option";
    if (X || T !== -1) {
      U && dn(g, null, E, "created");
      let H = !1;
      if (b(f)) {
        H = qd(
          null,
          // no need check parentSuspense in hydration
          J
        ) && E && E.vnode.props && E.vnode.props.appear;
        const D = f.content.firstChild;
        if (H) {
          const ne = D.getAttribute("class");
          ne && (D.$cls = ne), J.beforeEnter(D);
        }
        _(D, f, E), g.el = f = D;
      }
      if ($ & 16 && // skip if element has innerHTML / textContent
      !(S && (S.innerHTML || S.textContent))) {
        let D = p(
          f.firstChild,
          g,
          f,
          E,
          O,
          R,
          V
        );
        for (; D; ) {
          ri(
            f,
            1
            /* CHILDREN */
          ) || Ro();
          const ne = D;
          D = D.nextSibling, r(ne);
        }
      } else if ($ & 8) {
        let D = g.children;
        D[0] === `
` && (f.tagName === "PRE" || f.tagName === "TEXTAREA") && (D = D.slice(1)), f.textContent !== D && (ri(
          f,
          0
          /* TEXT */
        ) || Ro(), f.textContent = g.children);
      }
      if (S) {
        if (X || !V || T & 48) {
          const D = f.tagName.includes("-");
          for (const ne in S)
            (X && (ne.endsWith("value") || ne === "indeterminate") || Kl(ne) && !jo(ne) || // force hydrate v-bind with .prop modifiers
            ne[0] === "." || D) && o(f, ne, null, S[ne], void 0, E);
        } else if (S.onClick)
          o(
            f,
            "onClick",
            null,
            S.onClick,
            void 0,
            E
          );
        else if (T & 4 && fn(S.style))
          for (const D in S.style) S.style[D];
      }
      let j;
      (j = S && S.onVnodeBeforeMount) && Ft(j, E, g), U && dn(g, null, E, "beforeMount"), ((j = S && S.onVnodeMounted) || U || H) && Kd(() => {
        j && Ft(j, E, g), H && J.enter(f), U && dn(g, null, E, "mounted");
      }, O);
    }
    return f.nextSibling;
  }, p = (f, g, E, O, R, V, x) => {
    x = x || !!g.dynamicChildren;
    const S = g.children, T = S.length;
    for (let $ = 0; $ < T; $++) {
      const U = x ? S[$] : S[$] = Mt(S[$]), J = U.type === Xn;
      f ? (J && !x && $ + 1 < T && Mt(S[$ + 1]).type === Xn && (s(
        l(
          f.data.slice(U.children.length)
        ),
        E,
        i(f)
      ), f.data = U.children), f = d(
        f,
        U,
        O,
        R,
        V,
        x
      )) : J && !U.children ? s(U.el = l(""), E) : (ri(
        E,
        1
        /* CHILDREN */
      ) || Ro(), n(
        null,
        U,
        E,
        null,
        O,
        R,
        ai(E),
        V
      ));
    }
    return f;
  }, v = (f, g, E, O, R, V) => {
    const { slotScopeIds: x } = g;
    x && (R = R ? R.concat(x) : x);
    const S = a(f), T = p(
      i(f),
      g,
      S,
      E,
      O,
      R,
      V
    );
    return T && qo(T) && T.data === "]" ? i(g.anchor = T) : (Ro(), s(g.anchor = c("]"), S, T), T);
  }, y = (f, g, E, O, R, V) => {
    if (ri(
      f.parentElement,
      1
      /* CHILDREN */
    ) || Ro(), g.el = null, V) {
      const T = w(f);
      for (; ; ) {
        const $ = i(f);
        if ($ && $ !== T)
          r($);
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
      E,
      O,
      ai(S),
      R
    ), E && (E.vnode.el = g.el, Oa(E, g.el)), x;
  }, w = (f, g = "[", E = "]") => {
    let O = 0;
    for (; f; )
      if (f = i(f), f && qo(f) && (f.data === g && O++, f.data === E)) {
        if (O === 0)
          return i(f);
        O--;
      }
    return f;
  }, _ = (f, g, E) => {
    const O = g.parentNode;
    O && O.replaceChild(f, g);
    let R = E;
    for (; R; )
      R.vnode.el === g && (R.vnode.el = R.subTree.el = f), R = R.parent;
  }, b = (f) => f.nodeType === 1 && f.tagName === "TEMPLATE";
  return [u, d];
}
const pu = "data-allow-mismatch", Yv = {
  0: "text",
  1: "children",
  2: "class",
  3: "style",
  4: "attribute"
};
function ri(e, t) {
  if (t === 0 || t === 1)
    for (; e && !e.hasAttribute(pu); )
      e = e.parentElement;
  const n = e && e.getAttribute(pu);
  if (n == null)
    return !1;
  if (n === "")
    return !0;
  {
    const o = n.split(",");
    return t === 0 && o.includes("children") ? !0 : o.includes(Yv[t]);
  }
}
const Xv = da().requestIdleCallback || ((e) => setTimeout(e, 1)), Jv = da().cancelIdleCallback || ((e) => clearTimeout(e)), Zv = (e = 1e4) => (t) => {
  const n = Xv(t, { timeout: e });
  return () => Jv(n);
};
function Qv(e) {
  const { top: t, left: n, bottom: o, right: l } = e.getBoundingClientRect(), { innerHeight: i, innerWidth: a } = window;
  return (t > 0 && t < i || o > 0 && o < i) && (n > 0 && n < a || l > 0 && l < a);
}
const eh = (e) => (t, n) => {
  const o = new IntersectionObserver((l) => {
    for (const i of l)
      if (i.isIntersecting) {
        o.disconnect(), t();
        break;
      }
  }, e);
  return n((l) => {
    if (l instanceof Element) {
      if (Qv(l))
        return t(), o.disconnect(), !1;
      o.observe(l);
    }
  }), () => o.disconnect();
}, th = (e) => (t) => {
  if (e) {
    const n = matchMedia(e);
    if (n.matches)
      t();
    else
      return n.addEventListener("change", t, { once: !0 }), () => n.removeEventListener("change", t);
  }
}, nh = (e = []) => (t, n) => {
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
function oh(e, t) {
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
function pd(e) {
  Se(e) && (e = { loader: e });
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
          (E) => oh(v, E)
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
      if (gs(v), u)
        return () => Ga(u, v);
      const y = (f) => {
        c = null, Eo(
          f,
          v,
          13,
          !o
        );
      };
      if (r && v.suspense || Zo)
        return p().then((f) => () => Ga(f, v)).catch((f) => (y(f), () => o ? L(o, {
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
        w.value = !0, v.parent && Gl(v.parent.vnode) && v.parent.update();
      }).catch((f) => {
        y(f), _.value = f;
      }), () => {
        if (w.value && u)
          return Ga(u, v);
        if (_.value && o)
          return L(o, {
            error: _.value
          });
        if (n && !b.value)
          return L(n);
      };
    }
  });
}
function Ga(e, t) {
  const { ref: n, props: o, children: l, ce: i } = t.vnode, a = L(e, o, l);
  return a.ref = n, a.ce = i, delete t.vnode.ce, a;
}
const Gl = (e) => e.type.__isKeepAlive, lh = {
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
    const n = Je(), o = n.ctx;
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
    o.activate = (b, f, g, E, O) => {
      const R = b.component;
      c(b, f, g, 0, r), s(
        R.vnode,
        b,
        f,
        g,
        R,
        r,
        E,
        b.slotScopeIds,
        O
      ), dt(() => {
        R.isDeactivated = !1, R.a && Ho(R.a);
        const V = b.props && b.props.onVnodeMounted;
        V && Ft(V, R.parent, b);
      }, r);
    }, o.deactivate = (b) => {
      const f = b.component;
      ji(f.m), ji(f.a), c(b, h, null, 1, r), dt(() => {
        f.da && Ho(f.da);
        const g = b.props && b.props.onVnodeUnmounted;
        g && Ft(g, f.parent, b), f.isDeactivated = !0;
      }, r);
    };
    function p(b) {
      Ya(b), u(b, n, r, !0);
    }
    function v(b) {
      l.forEach((f, g) => {
        const E = Fr(f.type);
        E && !b(E) && y(g);
      });
    }
    function y(b) {
      const f = l.get(b);
      f && (!a || !tn(f, a)) ? p(f) : a && Ya(a), l.delete(b), i.delete(b);
    }
    fe(
      () => [e.include, e.exclude],
      ([b, f]) => {
        b && v((g) => kl(b, g)), f && v((g) => !kl(f, g));
      },
      // prune post-render after `current` has been updated
      { flush: "post", deep: !0 }
    );
    let w = null;
    const _ = () => {
      w != null && (Ui(n.subTree.type) ? dt(() => {
        l.set(w, si(n.subTree));
      }, n.subTree.suspense) : l.set(w, si(n.subTree)));
    };
    return Be(_), hn(_), bt(() => {
      l.forEach((b) => {
        const { subTree: f, suspense: g } = n, E = si(f);
        if (b.type === E.type && b.key === E.key) {
          Ya(E);
          const O = E.component.da;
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
      let g = si(f);
      if (g.type === at)
        return a = null, g;
      const E = g.type, O = Fr(
        Yn(g) ? g.type.__asyncResolved || {} : E
      ), { include: R, exclude: V, max: x } = e;
      if (R && (!O || !kl(R, O)) || V && O && kl(V, O))
        return g.shapeFlag &= -257, a = g, f;
      const S = g.key == null ? E : g.key, T = l.get(S);
      return g.el && (g = an(g), f.shapeFlag & 128 && (f.ssContent = g)), w = S, T ? (g.el = T.el, g.component = T.component, g.transition && $n(g, g.transition), g.shapeFlag |= 512, i.delete(S), i.add(S)) : (i.add(S), x && i.size > parseInt(x, 10) && y(i.values().next().value)), g.shapeFlag |= 256, a = g, Ui(f.type) ? f : g;
    };
  }
}, ih = lh;
function kl(e, t) {
  return we(e) ? e.some((n) => kl(n, t)) : nt(e) ? e.split(",").includes(t) : Bp(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function wa(e, t) {
  vd(e, "a", t);
}
function Ca(e, t) {
  vd(e, "da", t);
}
function vd(e, t, n = gt) {
  const o = e.__wdc || (e.__wdc = () => {
    let l = n;
    for (; l; ) {
      if (l.isDeactivated)
        return;
      l = l.parent;
    }
    return e();
  });
  if (xa(t, o, n), n) {
    let l = n.parent;
    for (; l && l.parent; )
      Gl(l.parent.vnode) && ah(o, t, n, l), l = l.parent;
  }
}
function ah(e, t, n, o) {
  const l = xa(
    t,
    e,
    o,
    !0
    /* prepend */
  );
  _t(() => {
    ns(o[t], l);
  }, n);
}
function Ya(e) {
  e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function si(e) {
  return e.shapeFlag & 128 ? e.ssContent : e;
}
function xa(e, t, n = gt, o = !1) {
  if (n) {
    const l = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...a) => {
      Pn();
      const r = go(n), s = Zt(t, n, e, a);
      return r(), In(), s;
    });
    return o ? l.unshift(i) : l.push(i), i;
  }
}
const qn = (e) => (t, n = gt) => {
  (!Zo || e === "sp") && xa(e, (...o) => t(...o), n);
}, ys = qn("bm"), Be = qn("m"), ul = qn(
  "bu"
), hn = qn("u"), bt = qn(
  "bum"
), _t = qn("um"), hd = qn(
  "sp"
), md = qn("rtg"), gd = qn("rtc");
function yd(e, t = gt) {
  xa("ec", e, t);
}
const bs = "components", rh = "directives";
function sh(e, t) {
  return _s(bs, e, !0, t) || e;
}
const bd = Symbol.for("v-ndc");
function Yl(e) {
  return nt(e) ? _s(bs, e, !1) || e : e || bd;
}
function uh(e) {
  return _s(rh, e);
}
function _s(e, t, n = !0, o = !1) {
  const l = yt || gt;
  if (l) {
    const i = l.type;
    if (e === bs) {
      const r = Fr(
        i,
        !1
      );
      if (r && (r === t || r === ft(t) || r === zl(ft(t))))
        return i;
    }
    const a = (
      // local registration
      // check instance[type] first which is resolved for options API
      vu(l[e] || i[e], t) || // global registration
      vu(l.appContext[e], t)
    );
    return !a && o ? i : a;
  }
}
function vu(e, t) {
  return e && (e[t] || e[ft(t)] || e[zl(ft(t))]);
}
function qe(e, t, n, o) {
  let l;
  const i = n && n[o], a = we(e);
  if (a || nt(e)) {
    const r = a && fn(e);
    let s = !1, c = !1;
    r && (s = !Nt(e), c = Rn(e), e = va(e)), l = new Array(e.length);
    for (let u = 0, d = e.length; u < d; u++)
      l[u] = t(
        s ? c ? Di(mt(e[u])) : mt(e[u]) : e[u],
        u,
        void 0,
        i && i[u]
      );
  } else if (typeof e == "number") {
    l = new Array(e);
    for (let r = 0; r < e; r++)
      l[r] = t(r + 1, r, void 0, i && i[r]);
  } else if (Ye(e))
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
function ka(e, t) {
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
function re(e, t, n = {}, o, l) {
  if (yt.ce || yt.parent && Yn(yt.parent) && yt.parent.ce) {
    const c = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), C(), K(
      pe,
      null,
      [L("slot", n, o && o())],
      c ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), C();
  const a = i && ws(i(n)), r = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  a && a.key, s = K(
    pe,
    {
      key: (r && !ln(r) ? r : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!a && o ? "_fb" : "")
    },
    a || (o ? o() : []),
    a && e._ === 1 ? 64 : -2
  );
  return !l && s.scopeId && (s.slotScopeIds = [s.scopeId + "-s"]), i && i._c && (i._d = !0), s;
}
function ws(e) {
  return e.some((t) => Fn(t) ? !(t.type === at || t.type === pe && !ws(t.children)) : !0) ? e : null;
}
function _d(e, t) {
  const n = {};
  for (const o in e)
    n[t && /[A-Z]/.test(o) ? `on:${o}` : Uo(o)] = e[o];
  return n;
}
const kr = (e) => e ? Jd(e) ? Zl(e) : kr(e.parent) : null, Pl = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Xe(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => kr(e.parent),
    $root: (e) => kr(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Cs(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      vs(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = ze.bind(e.proxy)),
    $watch: (e) => Mh.bind(e)
  })
), Xa = (e, t) => e !== Ve && !e.__isScriptSetup && He(e, t), Sr = {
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
        if (Xa(o, t))
          return a[t] = 1, o[t];
        if (l !== Ve && He(l, t))
          return a[t] = 2, l[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (c = e.propsOptions[0]) && He(c, t)
        )
          return a[t] = 3, i[t];
        if (n !== Ve && He(n, t))
          return a[t] = 4, n[t];
        Er && (a[t] = 0);
      }
    }
    const u = Pl[t];
    let d, h;
    if (u)
      return t === "$attrs" && St(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (d = r.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== Ve && He(n, t))
      return a[t] = 4, n[t];
    if (
      // global properties
      h = s.config.globalProperties, He(h, t)
    )
      return h[t];
  },
  set({ _: e }, t, n) {
    const { data: o, setupState: l, ctx: i } = e;
    return Xa(l, t) ? (l[t] = n, !0) : o !== Ve && He(o, t) ? (o[t] = n, !0) : He(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: o, appContext: l, propsOptions: i, type: a }
  }, r) {
    let s, c;
    return !!(n[r] || e !== Ve && r[0] !== "$" && He(e, r) || Xa(t, r) || (s = i[0]) && He(s, r) || He(o, r) || He(Pl, r) || He(l.config.globalProperties, r) || (c = a.__cssModules) && c[r]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : He(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
}, ch = /* @__PURE__ */ Xe({}, Sr, {
  get(e, t) {
    if (t !== Symbol.unscopables)
      return Sr.get(e, t, e);
  },
  has(e, t) {
    return t[0] !== "_" && !zp(t);
  }
});
function dh() {
  return null;
}
function fh() {
  return null;
}
function ph(e) {
}
function vh(e) {
}
function hh() {
  return null;
}
function mh() {
}
function gh(e, t) {
  return null;
}
function wd() {
  return Cd().slots;
}
function Xl() {
  return Cd().attrs;
}
function Cd(e) {
  const t = Je();
  return t.setupContext || (t.setupContext = ef(t));
}
function Ll(e) {
  return we(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function xd(e, t) {
  const n = Ll(e);
  for (const o in t) {
    if (o.startsWith("__skip")) continue;
    let l = n[o];
    l ? we(l) || Se(l) ? l = n[o] = { type: l, default: t[o] } : l.default = t[o] : l === null && (l = n[o] = { default: t[o] }), l && t[`__skip_${o}`] && (l.skipFactory = !0);
  }
  return n;
}
function At(e, t) {
  return !e || !t ? e || t : we(e) && we(t) ? e.concat(t) : Xe({}, Ll(e), Ll(t));
}
function yh(e, t) {
  const n = {};
  for (const o in e)
    t.includes(o) || Object.defineProperty(n, o, {
      enumerable: !0,
      get: () => e[o]
    });
  return n;
}
function bh(e) {
  const t = Je();
  let n = e();
  return Ir(), os(n) && (n = n.catch((o) => {
    throw go(t), o;
  })), [n, () => go(t)];
}
let Er = !0;
function _h(e) {
  const t = Cs(e), n = e.proxy, o = e.ctx;
  Er = !1, t.beforeCreate && hu(t.beforeCreate, e, "bc");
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
    render: E,
    renderTracked: O,
    renderTriggered: R,
    errorCaptured: V,
    serverPrefetch: x,
    // public API
    expose: S,
    inheritAttrs: T,
    // assets
    components: $,
    directives: U,
    filters: J
  } = t;
  if (c && wh(c, o, null), a)
    for (const j in a) {
      const D = a[j];
      Se(D) && (o[j] = D.bind(n));
    }
  if (l) {
    const j = l.call(n, n);
    Ye(j) && (e.data = Dn(j));
  }
  if (Er = !0, i)
    for (const j in i) {
      const D = i[j], ne = Se(D) ? D.bind(n, n) : Se(D.get) ? D.get.bind(n, n) : Gt, B = !Se(D) && Se(D.set) ? D.set.bind(n) : Gt, Z = I({
        get: ne,
        set: B
      });
      Object.defineProperty(o, j, {
        enumerable: !0,
        configurable: !0,
        get: () => Z.value,
        set: (W) => Z.value = W
      });
    }
  if (r)
    for (const j in r)
      kd(r[j], o, n, j);
  if (s) {
    const j = Se(s) ? s.call(n) : s;
    Reflect.ownKeys(j).forEach((D) => {
      cl(D, j[D]);
    });
  }
  u && hu(u, e, "c");
  function H(j, D) {
    we(D) ? D.forEach((ne) => j(ne.bind(n))) : D && j(D.bind(n));
  }
  if (H(ys, d), H(Be, h), H(ul, p), H(hn, v), H(wa, y), H(Ca, w), H(yd, V), H(gd, O), H(md, R), H(bt, b), H(_t, g), H(hd, x), we(S))
    if (S.length) {
      const j = e.exposed || (e.exposed = {});
      S.forEach((D) => {
        Object.defineProperty(j, D, {
          get: () => n[D],
          set: (ne) => n[D] = ne,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  E && e.render === Gt && (e.render = E), T != null && (e.inheritAttrs = T), $ && (e.components = $), U && (e.directives = U), x && gs(e);
}
function wh(e, t, n = Gt) {
  we(e) && (e = Or(e));
  for (const o in e) {
    const l = e[o];
    let i;
    Ye(l) ? "default" in l ? i = pn(
      l.from || o,
      l.default,
      !0
    ) : i = pn(l.from || o) : i = pn(l), rt(i) ? Object.defineProperty(t, o, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (a) => i.value = a
    }) : t[o] = i;
  }
}
function hu(e, t, n) {
  Zt(
    we(e) ? e.map((o) => o.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function kd(e, t, n, o) {
  let l = o.includes(".") ? Bd(n, o) : () => n[o];
  if (nt(e)) {
    const i = t[e];
    Se(i) && fe(l, i);
  } else if (Se(e))
    fe(l, e.bind(n));
  else if (Ye(e))
    if (we(e))
      e.forEach((i) => kd(i, t, n, o));
    else {
      const i = Se(e.handler) ? e.handler.bind(n) : t[e.handler];
      Se(i) && fe(l, i, e);
    }
}
function Cs(e) {
  const t = e.type, { mixins: n, extends: o } = t, {
    mixins: l,
    optionsCache: i,
    config: { optionMergeStrategies: a }
  } = e.appContext, r = i.get(t);
  let s;
  return r ? s = r : !l.length && !n && !o ? s = t : (s = {}, l.length && l.forEach(
    (c) => Bi(s, c, a, !0)
  ), Bi(s, t, a)), Ye(t) && i.set(t, s), s;
}
function Bi(e, t, n, o = !1) {
  const { mixins: l, extends: i } = t;
  i && Bi(e, i, n, !0), l && l.forEach(
    (a) => Bi(e, a, n, !0)
  );
  for (const a in t)
    if (!(o && a === "expose")) {
      const r = Ch[a] || n && n[a];
      e[a] = r ? r(e[a], t[a]) : t[a];
    }
  return e;
}
const Ch = {
  data: mu,
  props: gu,
  emits: gu,
  // objects
  methods: Sl,
  computed: Sl,
  // lifecycle
  beforeCreate: Pt,
  created: Pt,
  beforeMount: Pt,
  mounted: Pt,
  beforeUpdate: Pt,
  updated: Pt,
  beforeDestroy: Pt,
  beforeUnmount: Pt,
  destroyed: Pt,
  unmounted: Pt,
  activated: Pt,
  deactivated: Pt,
  errorCaptured: Pt,
  serverPrefetch: Pt,
  // assets
  components: Sl,
  directives: Sl,
  // watch
  watch: kh,
  // provide / inject
  provide: mu,
  inject: xh
};
function mu(e, t) {
  return t ? e ? function() {
    return Xe(
      Se(e) ? e.call(this, this) : e,
      Se(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function xh(e, t) {
  return Sl(Or(e), Or(t));
}
function Or(e) {
  if (we(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Pt(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Sl(e, t) {
  return e ? Xe(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function gu(e, t) {
  return e ? we(e) && we(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Xe(
    /* @__PURE__ */ Object.create(null),
    Ll(e),
    Ll(t ?? {})
  ) : t;
}
function kh(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Xe(/* @__PURE__ */ Object.create(null), e);
  for (const o in t)
    n[o] = Pt(e[o], t[o]);
  return n;
}
function Sd() {
  return {
    app: null,
    config: {
      isNativeTag: Tc,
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
let Sh = 0;
function Eh(e, t) {
  return function(o, l = null) {
    Se(o) || (o = Xe({}, o)), l != null && !Ye(l) && (l = null);
    const i = Sd(), a = /* @__PURE__ */ new WeakSet(), r = [];
    let s = !1;
    const c = i.app = {
      _uid: Sh++,
      _component: o,
      _props: l,
      _container: null,
      _context: i,
      _instance: null,
      version: nf,
      get config() {
        return i.config;
      },
      set config(u) {
      },
      use(u, ...d) {
        return a.has(u) || (u && Se(u.install) ? (a.add(u), u.install(c, ...d)) : Se(u) && (a.add(u), u(c, ...d))), c;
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
          const p = c._ceVNode || L(o, l);
          return p.appContext = i, h === !0 ? h = "svg" : h === !1 && (h = void 0), d && t ? t(p, u) : e(p, u, h), s = !0, c._container = u, u.__vue_app__ = c, Zl(p.component);
        }
      },
      onUnmount(u) {
        r.push(u);
      },
      unmount() {
        s && (Zt(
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
function pn(e, t, n = !1) {
  const o = Je();
  if (o || fo) {
    let l = fo ? fo._context.provides : o ? o.parent == null || o.ce ? o.vnode.appContext && o.vnode.appContext.provides : o.parent.provides : void 0;
    if (l && e in l)
      return l[e];
    if (arguments.length > 1)
      return n && Se(t) ? t.call(o && o.proxy) : t;
  }
}
function Oh() {
  return !!(Je() || fo);
}
const Ed = {}, Od = () => Object.create(Ed), Ad = (e) => Object.getPrototypeOf(e) === Ed;
function Ah(e, t, n, o = !1) {
  const l = {}, i = Od();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Td(e, t, l, i);
  for (const a in e.propsOptions[0])
    a in l || (l[a] = void 0);
  n ? e.props = o ? l : cs(l) : e.type.props ? e.props = l : e.props = i, e.attrs = i;
}
function Th(e, t, n, o) {
  const {
    props: l,
    attrs: i,
    vnode: { patchFlag: a }
  } = e, r = Fe(l), [s] = e.propsOptions;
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
        if (Ea(e.emitsOptions, h))
          continue;
        const p = t[h];
        if (s)
          if (He(i, h))
            p !== i[h] && (i[h] = p, c = !0);
          else {
            const v = ft(h);
            l[v] = Ar(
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
    Td(e, t, l, i) && (c = !0);
    let u;
    for (const d in r)
      (!t || // for camelCase
      !He(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = qt(d)) === d || !He(t, u))) && (s ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[u] !== void 0) && (l[d] = Ar(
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
function Td(e, t, n, o) {
  const [l, i] = e.propsOptions;
  let a = !1, r;
  if (t)
    for (let s in t) {
      if (jo(s))
        continue;
      const c = t[s];
      let u;
      l && He(l, u = ft(s)) ? !i || !i.includes(u) ? n[u] = c : (r || (r = {}))[u] = c : Ea(e.emitsOptions, s) || (!(s in o) || c !== o[s]) && (o[s] = c, a = !0);
    }
  if (i) {
    const s = Fe(n), c = r || Ve;
    for (let u = 0; u < i.length; u++) {
      const d = i[u];
      n[d] = Ar(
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
function Ar(e, t, n, o, l, i) {
  const a = e[n];
  if (a != null) {
    const r = He(a, "default");
    if (r && o === void 0) {
      const s = a.default;
      if (a.type !== Function && !a.skipFactory && Se(s)) {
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
    ] && (o === "" || o === qt(n)) && (o = !0));
  }
  return o;
}
const Ph = /* @__PURE__ */ new WeakMap();
function Pd(e, t, n = !1) {
  const o = n ? Ph : t.propsCache, l = o.get(e);
  if (l)
    return l;
  const i = e.props, a = {}, r = [];
  let s = !1;
  if (!Se(e)) {
    const u = (d) => {
      s = !0;
      const [h, p] = Pd(d, t, !0);
      Xe(a, h), p && r.push(...p);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!i && !s)
    return Ye(e) && o.set(e, No), No;
  if (we(i))
    for (let u = 0; u < i.length; u++) {
      const d = ft(i[u]);
      yu(d) && (a[d] = Ve);
    }
  else if (i)
    for (const u in i) {
      const d = ft(u);
      if (yu(d)) {
        const h = i[u], p = a[d] = we(h) || Se(h) ? { type: h } : Xe({}, h), v = p.type;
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
        ] = w, (y || He(p, "default")) && r.push(d);
      }
    }
  const c = [a, r];
  return Ye(e) && o.set(e, c), c;
}
function yu(e) {
  return e[0] !== "$" && !jo(e);
}
const xs = (e) => e === "_" || e === "_ctx" || e === "$stable", ks = (e) => we(e) ? e.map(Mt) : [Mt(e)], Ih = (e, t, n) => {
  if (t._n)
    return t;
  const o = A((...l) => ks(t(...l)), n);
  return o._c = !1, o;
}, Id = (e, t, n) => {
  const o = e._ctx;
  for (const l in e) {
    if (xs(l)) continue;
    const i = e[l];
    if (Se(i))
      t[l] = Ih(l, i, o);
    else if (i != null) {
      const a = ks(i);
      t[l] = () => a;
    }
  }
}, Rd = (e, t) => {
  const n = ks(t);
  e.slots.default = () => n;
}, $d = (e, t, n) => {
  for (const o in t)
    (n || !xs(o)) && (e[o] = t[o]);
}, Rh = (e, t, n) => {
  const o = e.slots = Od();
  if (e.vnode.shapeFlag & 32) {
    const l = t._;
    l ? ($d(o, t, n), n && Ic(o, "_", l, !0)) : Id(t, o);
  } else t && Rd(e, t);
}, $h = (e, t, n) => {
  const { vnode: o, slots: l } = e;
  let i = !0, a = Ve;
  if (o.shapeFlag & 32) {
    const r = t._;
    r ? n && r === 1 ? i = !1 : $d(l, t, n) : (i = !t.$stable, Id(t, l)), a = t;
  } else t && (Rd(e, t), a = { default: 1 });
  if (i)
    for (const r in l)
      !xs(r) && a[r] == null && delete l[r];
}, dt = Kd;
function Fd(e) {
  return Dd(e);
}
function Md(e) {
  return Dd(e, Gv);
}
function Dd(e, t) {
  const n = da();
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
    setScopeId: p = Gt,
    insertStaticContent: v
  } = e, y = (k, P, z, oe = null, Q = null, ie = null, ve = void 0, ce = null, ue = !!P.dynamicChildren) => {
    if (k === P)
      return;
    k && !tn(k, P) && (oe = Ce(k), W(k, Q, ie, !0), k = null), P.patchFlag === -2 && (ue = !1, P.dynamicChildren = null);
    const { type: se, ref: xe, shapeFlag: ge } = P;
    switch (se) {
      case Xn:
        w(k, P, z, oe);
        break;
      case at:
        _(k, P, z, oe);
        break;
      case po:
        k == null && b(P, z, oe, ve);
        break;
      case pe:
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
        ge & 1 ? E(
          k,
          P,
          z,
          oe,
          Q,
          ie,
          ve,
          ce,
          ue
        ) : ge & 6 ? U(
          k,
          P,
          z,
          oe,
          Q,
          ie,
          ve,
          ce,
          ue
        ) : (ge & 64 || ge & 128) && se.process(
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
        P.el = r(P.children),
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
  }, E = (k, P, z, oe, Q, ie, ve, ce, ue) => {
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
    const { props: xe, shapeFlag: ge, transition: _e, dirs: Y } = k;
    if (ue = k.el = a(
      k.type,
      ie,
      xe && xe.is,
      xe
    ), ge & 8 ? u(ue, k.children) : ge & 16 && V(
      k.children,
      ue,
      null,
      oe,
      Q,
      Ja(k, ie),
      ve,
      ce
    ), Y && dn(k, null, oe, "created"), R(ue, k, k.scopeId, ve, oe), xe) {
      for (const de in xe)
        de !== "value" && !jo(de) && i(ue, de, null, xe[de], ie, oe);
      "value" in xe && i(ue, "value", null, xe.value, ie), (se = xe.onVnodeBeforeMount) && Ft(se, oe, k);
    }
    Y && dn(k, null, oe, "beforeMount");
    const ae = qd(Q, _e);
    ae && _e.beforeEnter(ue), o(ue, P, z), ((se = xe && xe.onVnodeMounted) || ae || Y) && dt(() => {
      se && Ft(se, oe, k), ae && _e.enter(ue), Y && dn(k, null, oe, "mounted");
    }, Q);
  }, R = (k, P, z, oe, Q) => {
    if (z && p(k, z), oe)
      for (let ie = 0; ie < oe.length; ie++)
        p(k, oe[ie]);
    if (Q) {
      let ie = Q.subTree;
      if (P === ie || Ui(ie.type) && (ie.ssContent === P || ie.ssFallback === P)) {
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
      const xe = k[se] = ce ? zn(k[se]) : Mt(k[se]);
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
    const ge = k.props || Ve, _e = P.props || Ve;
    let Y;
    if (z && ao(z, !1), (Y = _e.onVnodeBeforeUpdate) && Ft(Y, z, P, k), xe && dn(P, k, z, "beforeUpdate"), z && ao(z, !0), (ge.innerHTML && _e.innerHTML == null || ge.textContent && _e.textContent == null) && u(ce, ""), se ? S(
      k.dynamicChildren,
      se,
      ce,
      z,
      oe,
      Ja(P, Q),
      ie
    ) : ve || D(
      k,
      P,
      ce,
      null,
      z,
      oe,
      Ja(P, Q),
      ie,
      !1
    ), ue > 0) {
      if (ue & 16)
        T(ce, ge, _e, z, Q);
      else if (ue & 2 && ge.class !== _e.class && i(ce, "class", null, _e.class, Q), ue & 4 && i(ce, "style", ge.style, _e.style, Q), ue & 8) {
        const ae = P.dynamicProps;
        for (let de = 0; de < ae.length; de++) {
          const ye = ae[de], Ee = ge[ye], Re = _e[ye];
          (Re !== Ee || ye === "value") && i(ce, ye, Ee, Re, Q, z);
        }
      }
      ue & 1 && k.children !== P.children && u(ce, P.children);
    } else !ve && se == null && T(ce, ge, _e, z, Q);
    ((Y = _e.onVnodeUpdated) || xe) && dt(() => {
      Y && Ft(Y, z, P, k), xe && dn(P, k, z, "updated");
    }, oe);
  }, S = (k, P, z, oe, Q, ie, ve) => {
    for (let ce = 0; ce < P.length; ce++) {
      const ue = k[ce], se = P[ce], xe = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ue.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (ue.type === pe || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !tn(ue, se) || // - In the case of a component, it could contain anything.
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
  }, T = (k, P, z, oe, Q) => {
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
    const se = P.el = k ? k.el : r(""), xe = P.anchor = k ? k.anchor : r("");
    let { patchFlag: ge, dynamicChildren: _e, slotScopeIds: Y } = P;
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
    )) : ge > 0 && ge & 64 && _e && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    k.dynamicChildren ? (S(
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
    (P.key != null || Q && P === Q.subTree) && Ss(
      k,
      P,
      !0
      /* shallow */
    )) : D(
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
    const ce = k.component = Xd(
      k,
      oe,
      Q
    );
    if (Gl(k) && (ce.ctx.renderer = ot), Zd(ce, !1, ve), ce.asyncDep) {
      if (Q && Q.registerDep(ce, H, ve), !k.el) {
        const ue = ce.subTree = L(at);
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
    if (Bh(k, P, z))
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
        let { next: ge, bu: _e, u: Y, parent: ae, vnode: de } = k;
        {
          const je = Vd(k);
          if (je) {
            ge && (ge.el = de.el, j(k, ge, ve)), je.asyncDep.then(() => {
              k.isUnmounted || ce();
            });
            return;
          }
        }
        let ye = ge, Ee;
        ao(k, !1), ge ? (ge.el = de.el, j(k, ge, ve)) : ge = de, _e && Ho(_e), (Ee = ge.props && ge.props.onVnodeBeforeUpdate) && Ft(Ee, ae, ge, de), ao(k, !0);
        const Re = Ci(k), Ne = k.subTree;
        k.subTree = Re, y(
          Ne,
          Re,
          // parent may have changed if it's in a teleport
          d(Ne.el),
          // anchor may have changed if it's in a fragment
          Ce(Ne),
          k,
          Q,
          ie
        ), ge.el = Re.el, ye === null && Oa(k, Re.el), Y && dt(Y, Q), (Ee = ge.props && ge.props.onVnodeUpdated) && dt(
          () => Ft(Ee, ae, ge, de),
          Q
        );
      } else {
        let ge;
        const { el: _e, props: Y } = P, { bm: ae, m: de, parent: ye, root: Ee, type: Re } = k, Ne = Yn(P);
        if (ao(k, !1), ae && Ho(ae), !Ne && (ge = Y && Y.onVnodeBeforeMount) && Ft(ge, ye, P), ao(k, !0), _e && Ue) {
          const je = () => {
            k.subTree = Ci(k), Ue(
              _e,
              k.subTree,
              k,
              Q,
              null
            );
          };
          Ne && Re.__asyncHydrate ? Re.__asyncHydrate(
            _e,
            k,
            je
          ) : je();
        } else {
          Ee.ce && // @ts-expect-error _def is private
          Ee.ce._def.shadowRoot !== !1 && Ee.ce._injectChildStyle(Re);
          const je = k.subTree = Ci(k);
          y(
            null,
            je,
            z,
            oe,
            k,
            Q,
            ie
          ), P.el = je.el;
        }
        if (de && dt(de, Q), !Ne && (ge = Y && Y.onVnodeMounted)) {
          const je = P;
          dt(
            () => Ft(ge, ye, je),
            Q
          );
        }
        (P.shapeFlag & 256 || ye && Yn(ye.vnode) && ye.vnode.shapeFlag & 256) && k.a && dt(k.a, Q), k.isMounted = !0, P = z = oe = null;
      }
    };
    k.scope.on();
    const ue = k.effect = new $l(ce);
    k.scope.off();
    const se = k.update = ue.run.bind(ue), xe = k.job = ue.runIfDirty.bind(ue);
    xe.i = k, xe.id = k.uid, ue.scheduler = () => vs(xe), ao(k, !0), se();
  }, j = (k, P, z) => {
    P.component = k;
    const oe = k.vnode.props;
    k.vnode = P, k.next = null, Th(k, P.props, oe, z), $h(k, P.children, z), Pn(), au(k), In();
  }, D = (k, P, z, oe, Q, ie, ve, ce, ue = !1) => {
    const se = k && k.children, xe = k ? k.shapeFlag : 0, ge = P.children, { patchFlag: _e, shapeFlag: Y } = P;
    if (_e > 0) {
      if (_e & 128) {
        B(
          se,
          ge,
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
          ge,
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
    Y & 8 ? (xe & 16 && Ke(se, Q, ie), ge !== se && u(z, ge)) : xe & 16 ? Y & 16 ? B(
      se,
      ge,
      z,
      oe,
      Q,
      ie,
      ve,
      ce,
      ue
    ) : Ke(se, Q, ie, !0) : (xe & 8 && u(z, ""), Y & 16 && V(
      ge,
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
    const se = k.length, xe = P.length, ge = Math.min(se, xe);
    let _e;
    for (_e = 0; _e < ge; _e++) {
      const Y = P[_e] = ue ? zn(P[_e]) : Mt(P[_e]);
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
    se > xe ? Ke(
      k,
      Q,
      ie,
      !0,
      !1,
      ge
    ) : V(
      P,
      z,
      oe,
      Q,
      ie,
      ve,
      ce,
      ue,
      ge
    );
  }, B = (k, P, z, oe, Q, ie, ve, ce, ue) => {
    let se = 0;
    const xe = P.length;
    let ge = k.length - 1, _e = xe - 1;
    for (; se <= ge && se <= _e; ) {
      const Y = k[se], ae = P[se] = ue ? zn(P[se]) : Mt(P[se]);
      if (tn(Y, ae))
        y(
          Y,
          ae,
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
    for (; se <= ge && se <= _e; ) {
      const Y = k[ge], ae = P[_e] = ue ? zn(P[_e]) : Mt(P[_e]);
      if (tn(Y, ae))
        y(
          Y,
          ae,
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
      ge--, _e--;
    }
    if (se > ge) {
      if (se <= _e) {
        const Y = _e + 1, ae = Y < xe ? P[Y].el : oe;
        for (; se <= _e; )
          y(
            null,
            P[se] = ue ? zn(P[se]) : Mt(P[se]),
            z,
            ae,
            Q,
            ie,
            ve,
            ce,
            ue
          ), se++;
      }
    } else if (se > _e)
      for (; se <= ge; )
        W(k[se], Q, ie, !0), se++;
    else {
      const Y = se, ae = se, de = /* @__PURE__ */ new Map();
      for (se = ae; se <= _e; se++) {
        const Ze = P[se] = ue ? zn(P[se]) : Mt(P[se]);
        Ze.key != null && de.set(Ze.key, se);
      }
      let ye, Ee = 0;
      const Re = _e - ae + 1;
      let Ne = !1, je = 0;
      const ht = new Array(Re);
      for (se = 0; se < Re; se++) ht[se] = 0;
      for (se = Y; se <= ge; se++) {
        const Ze = k[se];
        if (Ee >= Re) {
          W(Ze, Q, ie, !0);
          continue;
        }
        let ct;
        if (Ze.key != null)
          ct = de.get(Ze.key);
        else
          for (ye = ae; ye <= _e; ye++)
            if (ht[ye - ae] === 0 && tn(Ze, P[ye])) {
              ct = ye;
              break;
            }
        ct === void 0 ? W(Ze, Q, ie, !0) : (ht[ct - ae] = se + 1, ct >= je ? je = ct : Ne = !0, y(
          Ze,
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
      const Ut = Ne ? Fh(ht) : No;
      for (ye = Ut.length - 1, se = Re - 1; se >= 0; se--) {
        const Ze = ae + se, ct = P[Ze], Ht = P[Ze + 1], wt = Ze + 1 < xe ? (
          // #13559, fallback to el placeholder for unresolved async component
          Ht.el || Ht.placeholder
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
        ) : Ne && (ye < 0 || se !== Ut[ye] ? Z(ct, z, wt, 2) : ye--);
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
    if (ve === pe) {
      o(ie, P, z);
      for (let ge = 0; ge < ue.length; ge++)
        Z(ue[ge], P, z, oe);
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
        const { leave: ge, delayLeave: _e, afterLeave: Y } = ce, ae = () => {
          k.ctx.isUnmounted ? l(ie) : o(ie, P, z);
        }, de = () => {
          ie._isLeaving && ie[kn](
            !0
            /* cancelled */
          ), ge(ie, () => {
            ae(), Y && Y();
          });
        };
        _e ? _e(ie, ae, de) : de();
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
      patchFlag: ge,
      dirs: _e,
      cacheIndex: Y
    } = k;
    if (ge === -2 && (Q = !1), ce != null && (Pn(), zo(ce, null, z, k, !0), In()), Y != null && (P.renderCache[Y] = void 0), xe & 256) {
      P.ctx.deactivate(k);
      return;
    }
    const ae = xe & 1 && _e, de = !Yn(k);
    let ye;
    if (de && (ye = ve && ve.onVnodeBeforeUnmount) && Ft(ye, P, k), xe & 6)
      Ae(k.component, z, oe);
    else {
      if (xe & 128) {
        k.suspense.unmount(z, oe);
        return;
      }
      ae && dn(k, null, P, "beforeUnmount"), xe & 64 ? k.type.remove(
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
      (ie !== pe || ge > 0 && ge & 64) ? Ke(
        se,
        P,
        z,
        !1,
        !0
      ) : (ie === pe && ge & 384 || !Q && xe & 16) && Ke(ue, P, z), oe && $e(k);
    }
    (de && (ye = ve && ve.onVnodeUnmounted) || ae) && dt(() => {
      ye && Ft(ye, P, k), ae && dn(k, null, P, "unmounted");
    }, z);
  }, $e = (k) => {
    const { type: P, el: z, anchor: oe, transition: Q } = k;
    if (P === pe) {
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
    ji(ue), ji(se), oe && Ho(oe), Q.stop(), ie && (ie.flags |= 8, W(ve, k, P, z)), ce && dt(ce, P), dt(() => {
      k.isUnmounted = !0;
    }, P);
  }, Ke = (k, P, z, oe = !1, Q = !1, ie = 0) => {
    for (let ve = ie; ve < k.length; ve++)
      W(k[ve], P, z, oe, Q);
  }, Ce = (k) => {
    if (k.shapeFlag & 6)
      return Ce(k.component.subTree);
    if (k.shapeFlag & 128)
      return k.suspense.next();
    const P = h(k.anchor || k.el), z = P && P[id];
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
    ), P._vnode = k, be || (be = !0, au(), Li(), be = !1);
  }, ot = {
    p: y,
    um: W,
    m: Z,
    r: $e,
    mt: J,
    mc: V,
    pc: D,
    pbc: S,
    n: Ce,
    o: e
  };
  let We, Ue;
  return t && ([We, Ue] = t(
    ot
  )), {
    render: Ie,
    hydrate: We,
    createApp: Eh(Ie, We)
  };
}
function Ja({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function ao({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function qd(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ss(e, t, n = !1) {
  const o = e.children, l = t.children;
  if (we(o) && we(l))
    for (let i = 0; i < o.length; i++) {
      const a = o[i];
      let r = l[i];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = l[i] = zn(l[i]), r.el = a.el), !n && r.patchFlag !== -2 && Ss(a, r)), r.type === Xn && // avoid cached text nodes retaining detached dom nodes
      r.patchFlag !== -1 && (r.el = a.el), r.type === at && !r.el && (r.el = a.el);
    }
}
function Fh(e) {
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
function Vd(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Vd(t);
}
function ji(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Ld = Symbol.for("v-scx"), Nd = () => pn(Ld);
function Bt(e, t) {
  return Jl(e, null, t);
}
function Sa(e, t) {
  return Jl(
    e,
    null,
    { flush: "post" }
  );
}
function Es(e, t) {
  return Jl(
    e,
    null,
    { flush: "sync" }
  );
}
function fe(e, t, n) {
  return Jl(e, t, n);
}
function Jl(e, t, n = Ve) {
  const { immediate: o, deep: l, flush: i, once: a } = n, r = Xe({}, n), s = t && o || !t && i !== "post";
  let c;
  if (Zo) {
    if (i === "sync") {
      const p = Nd();
      c = p.__watcherHandles || (p.__watcherHandles = []);
    } else if (!s) {
      const p = () => {
      };
      return p.stop = Gt, p.resume = Gt, p.pause = Gt, p;
    }
  }
  const u = gt;
  r.call = (p, v, y) => Zt(p, u, v, y);
  let d = !1;
  i === "post" ? r.scheduler = (p) => {
    dt(p, u && u.suspense);
  } : i !== "sync" && (d = !0, r.scheduler = (p, v) => {
    v ? p() : vs(p);
  }), r.augmentJob = (p) => {
    t && (p.flags |= 4), d && (p.flags |= 2, u && (p.id = u.uid, p.i = u));
  };
  const h = Rv(e, t, r);
  return Zo && (c ? c.push(h) : s && h()), h;
}
function Mh(e, t, n) {
  const o = this.proxy, l = nt(e) ? e.includes(".") ? Bd(o, e) : () => o[e] : e.bind(o, o);
  let i;
  Se(t) ? i = t : (i = t.handler, n = t);
  const a = go(this), r = Jl(l, i.bind(o), n);
  return a(), r;
}
function Bd(e, t) {
  const n = t.split(".");
  return () => {
    let o = e;
    for (let l = 0; l < n.length && o; l++)
      o = o[n[l]];
    return o;
  };
}
function jt(e, t, n = Ve) {
  const o = Je(), l = ft(t), i = qt(t), a = jd(e, l), r = fs((s, c) => {
    let u, d = Ve, h;
    return Es(() => {
      const p = e[l];
      Rt(u, p) && (u = p, c());
    }), {
      get() {
        return s(), n.get ? n.get(u) : u;
      },
      set(p) {
        const v = n.set ? n.set(p) : p;
        if (!Rt(v, u) && !(d !== Ve && Rt(p, d)))
          return;
        const y = o.vnode.props;
        y && // check if parent has passed v-model
        (t in y || l in y || i in y) && (`onUpdate:${t}` in y || `onUpdate:${l}` in y || `onUpdate:${i}` in y) || (u = p, c()), o.emit(`update:${t}`, v), Rt(p, v) && Rt(p, d) && !Rt(v, h) && c(), d = p, h = v;
      }
    };
  });
  return r[Symbol.iterator] = () => {
    let s = 0;
    return {
      next() {
        return s < 2 ? { value: s++ ? a || Ve : r, done: !1 } : { done: !0 };
      }
    };
  }, r;
}
const jd = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ft(t)}Modifiers`] || e[`${qt(t)}Modifiers`];
function Dh(e, t, ...n) {
  if (e.isUnmounted) return;
  const o = e.vnode.props || Ve;
  let l = n;
  const i = t.startsWith("update:"), a = i && jd(o, t.slice(7));
  a && (a.trim && (l = n.map((u) => nt(u) ? u.trim() : u)), a.number && (l = n.map(Ii)));
  let r, s = o[r = Uo(t)] || // also try camelCase event handler (#2249)
  o[r = Uo(ft(t))];
  !s && i && (s = o[r = Uo(qt(t))]), s && Zt(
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
    e.emitted[r] = !0, Zt(
      c,
      e,
      6,
      l
    );
  }
}
const qh = /* @__PURE__ */ new WeakMap();
function Ud(e, t, n = !1) {
  const o = n ? qh : t.emitsCache, l = o.get(e);
  if (l !== void 0)
    return l;
  const i = e.emits;
  let a = {}, r = !1;
  if (!Se(e)) {
    const s = (c) => {
      const u = Ud(c, t, !0);
      u && (r = !0, Xe(a, u));
    };
    !n && t.mixins.length && t.mixins.forEach(s), e.extends && s(e.extends), e.mixins && e.mixins.forEach(s);
  }
  return !i && !r ? (Ye(e) && o.set(e, null), null) : (we(i) ? i.forEach((s) => a[s] = null) : Xe(a, i), Ye(e) && o.set(e, a), a);
}
function Ea(e, t) {
  return !e || !Kl(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), He(e, t[0].toLowerCase() + t.slice(1)) || He(e, qt(t)) || He(e, t));
}
function Ci(e) {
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
  } = e, w = Vl(e);
  let _, b;
  try {
    if (n.shapeFlag & 4) {
      const g = l || o, E = g;
      _ = Mt(
        c.call(
          E,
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
      _ = Mt(
        g.length > 1 ? g(
          d,
          { attrs: r, slots: a, emit: s }
        ) : g(
          d,
          null
        )
      ), b = t.props ? r : Lh(r);
    }
  } catch (g) {
    Il.length = 0, Eo(g, e, 1), _ = L(at);
  }
  let f = _;
  if (b && y !== !1) {
    const g = Object.keys(b), { shapeFlag: E } = f;
    g.length && E & 7 && (i && g.some(ts) && (b = Nh(
      b,
      i
    )), f = an(f, b, !1, !0));
  }
  return n.dirs && (f = an(f, null, !1, !0), f.dirs = f.dirs ? f.dirs.concat(n.dirs) : n.dirs), n.transition && $n(f, n.transition), _ = f, Vl(w), _;
}
function Vh(e, t = !0) {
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
const Lh = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Kl(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Nh = (e, t) => {
  const n = {};
  for (const o in e)
    (!ts(o) || !(o.slice(9) in t)) && (n[o] = e[o]);
  return n;
};
function Bh(e, t, n) {
  const { props: o, children: l, component: i } = e, { props: a, children: r, patchFlag: s } = t, c = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && s >= 0) {
    if (s & 1024)
      return !0;
    if (s & 16)
      return o ? bu(o, a, c) : !!a;
    if (s & 8) {
      const u = t.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        const h = u[d];
        if (a[h] !== o[h] && !Ea(c, h))
          return !0;
      }
    }
  } else
    return (l || r) && (!r || !r.$stable) ? !0 : o === a ? !1 : o ? a ? bu(o, a, c) : !0 : !!a;
  return !1;
}
function bu(e, t, n) {
  const o = Object.keys(t);
  if (o.length !== Object.keys(e).length)
    return !0;
  for (let l = 0; l < o.length; l++) {
    const i = o[l];
    if (t[i] !== e[i] && !Ea(n, i))
      return !0;
  }
  return !1;
}
function Oa({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const o = t.subTree;
    if (o.suspense && o.suspense.activeBranch === e && (o.el = e.el), o === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Ui = (e) => e.__isSuspense;
let Tr = 0;
const jh = {
  name: "Suspense",
  // In order to make Suspense tree-shakable, we need to avoid importing it
  // directly in the renderer. The renderer checks for the __isSuspense flag
  // on a vnode's type and calls the `process` method, passing in renderer
  // internals.
  __isSuspense: !0,
  process(e, t, n, o, l, i, a, r, s, c) {
    if (e == null)
      Hh(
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
      Kh(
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
  hydrate: zh,
  normalize: Wh
}, Uh = jh;
function Nl(e, t) {
  const n = e.props && e.props[t];
  Se(n) && n();
}
function Hh(e, t, n, o, l, i, a, r, s) {
  const {
    p: c,
    o: { createElement: u }
  } = s, d = u("div"), h = e.suspense = Hd(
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
  ), h.deps > 0 ? (Nl(e, "onPending"), Nl(e, "onFallback"), c(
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
function Kh(e, t, n, o, l, i, a, r, { p: s, um: c, o: { createElement: u } }) {
  const d = t.suspense = e.suspense;
  d.vnode = t, t.el = e.el;
  const h = t.ssContent, p = t.ssFallback, { activeBranch: v, pendingBranch: y, isInFallback: w, isHydrating: _ } = d;
  if (y)
    d.pendingBranch = h, tn(y, h) ? (s(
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
    ), Wo(d, p)))) : (d.pendingId = Tr++, _ ? (d.isHydrating = !1, d.activeBranch = y) : c(y, l, d), d.deps = 0, d.effects.length = 0, d.hiddenContainer = u("div"), w ? (s(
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
    ), Wo(d, p))) : v && tn(v, h) ? (s(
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
  else if (v && tn(v, h))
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
  else if (Nl(t, "onPending"), d.pendingBranch = h, h.shapeFlag & 512 ? d.pendingId = h.component.suspenseId : d.pendingId = Tr++, s(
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
function Hd(e, t, n, o, l, i, a, r, s, c, u = !1) {
  const {
    p: d,
    m: h,
    um: p,
    n: v,
    o: { parentNode: y, remove: w }
  } = c;
  let _;
  const b = Gh(e);
  b && t && t.pendingBranch && (_ = t.pendingId, t.deps++);
  const f = e.props ? Ri(e.props.timeout) : void 0, g = i, E = {
    vnode: e,
    parent: t,
    parentComponent: n,
    namespace: a,
    container: o,
    hiddenContainer: l,
    deps: 0,
    pendingId: Tr++,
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
        pendingId: T,
        effects: $,
        parentComponent: U,
        container: J
      } = E;
      let X = !1;
      E.isHydrating ? E.isHydrating = !1 : O || (X = x && S.transition && S.transition.mode === "out-in", X && (x.transition.afterLeave = () => {
        T === E.pendingId && (h(
          S,
          J,
          i === g ? v(x) : i,
          0
        ), Dl($));
      }), x && (y(x.el) === J && (i = v(x)), p(x, U, E, !0)), X || h(S, J, i, 0)), Wo(E, S), E.pendingBranch = null, E.isInFallback = !1;
      let H = E.parent, j = !1;
      for (; H; ) {
        if (H.pendingBranch) {
          H.effects.push(...$), j = !0;
          break;
        }
        H = H.parent;
      }
      !j && !X && Dl($), E.effects = [], b && t && t.pendingBranch && _ === t.pendingId && (t.deps--, t.deps === 0 && !R && t.resolve()), Nl(V, "onResolve");
    },
    fallback(O) {
      if (!E.pendingBranch)
        return;
      const { vnode: R, activeBranch: V, parentComponent: x, container: S, namespace: T } = E;
      Nl(R, "onFallback");
      const $ = v(V), U = () => {
        E.isInFallback && (d(
          null,
          O,
          S,
          $,
          x,
          null,
          // fallback tree will not have suspense context
          T,
          r,
          s
        ), Wo(E, O));
      }, J = O.transition && O.transition.mode === "out-in";
      J && (V.transition.afterLeave = U), E.isInFallback = !0, p(
        V,
        x,
        null,
        // no suspense so unmount hooks fire now
        !0
        // shouldRemove
      ), J || U();
    },
    move(O, R, V) {
      E.activeBranch && h(E.activeBranch, O, R, V), E.container = O;
    },
    next() {
      return E.activeBranch && v(E.activeBranch);
    },
    registerDep(O, R, V) {
      const x = !!E.pendingBranch;
      x && E.deps++;
      const S = O.vnode.el;
      O.asyncDep.catch((T) => {
        Eo(T, O, 0);
      }).then((T) => {
        if (O.isUnmounted || E.isUnmounted || E.pendingId !== O.suspenseId)
          return;
        O.asyncResolved = !0;
        const { vnode: $ } = O;
        Rr(O, T, !1), S && ($.el = S);
        const U = !S && O.subTree.el;
        R(
          O,
          $,
          // component may have been moved before resolve.
          // if this is not a hydration, instance.subTree will be the comment
          // placeholder.
          y(S || O.subTree.el),
          // anchor will not be used if this is hydration, so only need to
          // consider the comment placeholder case.
          S ? null : v(O.subTree),
          E,
          a,
          V
        ), U && w(U), Oa(O, $.el), x && --E.deps === 0 && E.resolve();
      });
    },
    unmount(O, R) {
      E.isUnmounted = !0, E.activeBranch && p(
        E.activeBranch,
        n,
        O,
        R
      ), E.pendingBranch && p(
        E.pendingBranch,
        n,
        O,
        R
      );
    }
  };
  return E;
}
function zh(e, t, n, o, l, i, a, r, s) {
  const c = t.suspense = Hd(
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
function Wh(e) {
  const { shapeFlag: t, children: n } = e, o = t & 32;
  e.ssContent = _u(
    o ? n.default : n
  ), e.ssFallback = o ? _u(n.fallback) : L(at);
}
function _u(e) {
  let t;
  if (Se(e)) {
    const n = mo && e._c;
    n && (e._d = !1, C()), e = e(), n && (e._d = !0, t = Ot, zd());
  }
  return we(e) && (e = Vh(e)), e = Mt(e), t && !e.dynamicChildren && (e.dynamicChildren = t.filter((n) => n !== e)), e;
}
function Kd(e, t) {
  t && t.pendingBranch ? we(e) ? t.effects.push(...e) : t.effects.push(e) : Dl(e);
}
function Wo(e, t) {
  e.activeBranch = t;
  const { vnode: n, parentComponent: o } = e;
  let l = t.el;
  for (; !l && t.component; )
    t = t.component.subTree, l = t.el;
  n.el = l, o && o.subTree === n && (o.vnode.el = l, Oa(o, l));
}
function Gh(e) {
  const t = e.props && e.props.suspensible;
  return t != null && t !== !1;
}
const pe = Symbol.for("v-fgt"), Xn = Symbol.for("v-txt"), at = Symbol.for("v-cmt"), po = Symbol.for("v-stc"), Il = [];
let Ot = null;
function C(e = !1) {
  Il.push(Ot = e ? null : []);
}
function zd() {
  Il.pop(), Ot = Il[Il.length - 1] || null;
}
let mo = 1;
function Bl(e, t = !1) {
  mo += e, e < 0 && Ot && t && (Ot.hasOnce = !0);
}
function Wd(e) {
  return e.dynamicChildren = mo > 0 ? Ot || No : null, zd(), mo > 0 && Ot && Ot.push(e), e;
}
function F(e, t, n, o, l, i) {
  return Wd(
    N(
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
  return Wd(
    L(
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
function tn(e, t) {
  return e.type === t.type && e.key === t.key;
}
function Yh(e) {
}
const Gd = ({ key: e }) => e ?? null, xi = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? nt(e) || rt(e) || Se(e) ? { i: yt, r: e, k: t, f: !!n } : e : null);
function N(e, t = null, n = null, o = 0, l = null, i = e === pe ? 0 : 1, a = !1, r = !1) {
  const s = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Gd(t),
    ref: t && xi(t),
    scopeId: ya,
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
  return r ? (Os(s, n), i & 128 && e.normalize(s)) : n && (s.shapeFlag |= nt(n) ? 8 : 16), mo > 0 && // avoid a block node from tracking itself
  !a && // has current parent block
  Ot && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (s.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  s.patchFlag !== 32 && Ot.push(s), s;
}
const L = Xh;
function Xh(e, t = null, n = null, o = 0, l = null, i = !1) {
  if ((!e || e === bd) && (e = at), Fn(e)) {
    const r = an(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Os(r, n), mo > 0 && !i && Ot && (r.shapeFlag & 6 ? Ot[Ot.indexOf(e)] = r : Ot.push(r)), r.patchFlag = -2, r;
  }
  if (om(e) && (e = e.__vccOpts), t) {
    t = yn(t);
    let { class: r, style: s } = t;
    r && !nt(r) && (t.class = it(r)), Ye(s) && (ga(s) && !we(s) && (s = Xe({}, s)), t.style = Yt(s));
  }
  const a = nt(e) ? 1 : Ui(e) ? 128 : ad(e) ? 64 : Ye(e) ? 4 : Se(e) ? 2 : 0;
  return N(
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
function yn(e) {
  return e ? ga(e) || Ad(e) ? Xe({}, e) : e : null;
}
function an(e, t, n = !1, o = !1) {
  const { props: l, ref: i, patchFlag: a, children: r, transition: s } = e, c = t ? ke(l || {}, t) : l, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && Gd(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? we(i) ? i.concat(xi(t)) : [i, xi(t)] : xi(t)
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
function he(e = " ", t = 0) {
  return L(Xn, null, e, t);
}
function Yd(e, t) {
  const n = L(po, null, e);
  return n.staticCount = t, n;
}
function te(e = "", t = !1) {
  return t ? (C(), K(at, null, e)) : L(at, null, e);
}
function Mt(e) {
  return e == null || typeof e == "boolean" ? L(at) : we(e) ? L(
    pe,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Fn(e) ? zn(e) : L(Xn, null, String(e));
}
function zn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : an(e);
}
function Os(e, t) {
  let n = 0;
  const { shapeFlag: o } = e;
  if (t == null)
    t = null;
  else if (we(t))
    n = 16;
  else if (typeof t == "object")
    if (o & 65) {
      const l = t.default;
      l && (l._c && (l._d = !1), Os(e, l()), l._c && (l._d = !0));
      return;
    } else {
      n = 32;
      const l = t._;
      !l && !Ad(t) ? t._ctx = yt : l === 3 && yt && (yt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Se(t) ? (t = { default: t, _ctx: yt }, n = 32) : (t = String(t), o & 64 ? (n = 16, t = [he(t)]) : n = 8);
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
        t.style = Yt([t.style, o.style]);
      else if (Kl(l)) {
        const i = t[l], a = o[l];
        a && i !== a && !(we(i) && i.includes(a)) && (t[l] = i ? [].concat(i, a) : a);
      } else l !== "" && (t[l] = o[l]);
  }
  return t;
}
function Ft(e, t, n, o = null) {
  Zt(e, t, 7, [
    n,
    o
  ]);
}
const Jh = Sd();
let Zh = 0;
function Xd(e, t, n) {
  const o = e.type, l = (t ? t.appContext : e.appContext) || Jh, i = {
    uid: Zh++,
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
    scope: new is(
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
    propsOptions: Pd(o, l),
    emitsOptions: Ud(o, l),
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Dh.bind(null, i), e.ce && e.ce(i), i;
}
let gt = null;
const Je = () => gt || yt;
let Hi, Pr;
{
  const e = da(), t = (n, o) => {
    let l;
    return (l = e[n]) || (l = e[n] = []), l.push(o), (i) => {
      l.length > 1 ? l.forEach((a) => a(i)) : l[0](i);
    };
  };
  Hi = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => gt = n
  ), Pr = t(
    "__VUE_SSR_SETTERS__",
    (n) => Zo = n
  );
}
const go = (e) => {
  const t = gt;
  return Hi(e), e.scope.on(), () => {
    e.scope.off(), Hi(t);
  };
}, Ir = () => {
  gt && gt.scope.off(), Hi(null);
};
function Jd(e) {
  return e.vnode.shapeFlag & 4;
}
let Zo = !1;
function Zd(e, t = !1, n = !1) {
  t && Pr(t);
  const { props: o, children: l } = e.vnode, i = Jd(e);
  Ah(e, o, i, t), Rh(e, l, n || t);
  const a = i ? Qh(e, t) : void 0;
  return t && Pr(!1), a;
}
function Qh(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Sr);
  const { setup: o } = n;
  if (o) {
    Pn();
    const l = e.setupContext = o.length > 1 ? ef(e) : null, i = go(e), a = sl(
      o,
      e,
      0,
      [
        e.props,
        l
      ]
    ), r = os(a);
    if (In(), i(), (r || e.sp) && !Yn(e) && gs(e), r) {
      if (a.then(Ir, Ir), t)
        return a.then((s) => {
          Rr(e, s, t);
        }).catch((s) => {
          Eo(s, e, 0);
        });
      e.asyncDep = a;
    } else
      Rr(e, a, t);
  } else
    Qd(e, t);
}
function Rr(e, t, n) {
  Se(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Ye(t) && (e.setupState = ds(t)), Qd(e, n);
}
let Ki, $r;
function em(e) {
  Ki = e, $r = (t) => {
    t.render._rc && (t.withProxy = new Proxy(t.ctx, ch));
  };
}
const tm = () => !Ki;
function Qd(e, t, n) {
  const o = e.type;
  if (!e.render) {
    if (!t && Ki && !o.render) {
      const l = o.template || Cs(e).template;
      if (l) {
        const { isCustomElement: i, compilerOptions: a } = e.appContext.config, { delimiters: r, compilerOptions: s } = o, c = Xe(
          Xe(
            {
              isCustomElement: i,
              delimiters: r
            },
            a
          ),
          s
        );
        o.render = Ki(l, c);
      }
    }
    e.render = o.render || Gt, $r && $r(e);
  }
  {
    const l = go(e);
    Pn();
    try {
      _h(e);
    } finally {
      In(), l();
    }
  }
}
const nm = {
  get(e, t) {
    return St(e, "get", ""), e[t];
  }
};
function ef(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, nm),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Zl(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(ds(Mi(e.exposed)), {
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
function Fr(e, t = !0) {
  return Se(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function om(e) {
  return Se(e) && "__vccOpts" in e;
}
const I = (e, t) => Av(e, t, Zo);
function pt(e, t, n) {
  try {
    Bl(-1);
    const o = arguments.length;
    return o === 2 ? Ye(t) && !we(t) ? Fn(t) ? L(e, null, [t]) : L(e, t) : L(e, null, t) : (o > 3 ? n = Array.prototype.slice.call(arguments, 2) : o === 3 && Fn(n) && (n = [n]), L(e, t, n));
  } finally {
    Bl(1);
  }
}
function lm() {
}
function Aa(e, t, n, o) {
  const l = n[o];
  if (l && tf(l, e))
    return l;
  const i = t();
  return i.memo = e.slice(), i.cacheIndex = o, n[o] = i;
}
function tf(e, t) {
  const n = e.memo;
  if (n.length != t.length)
    return !1;
  for (let o = 0; o < n.length; o++)
    if (Rt(n[o], t[o]))
      return !1;
  return mo > 0 && Ot && Ot.push(e), !0;
}
const nf = "3.5.22", im = Gt, am = qv, rm = Do, sm = ld, um = {
  createComponentInstance: Xd,
  setupComponent: Zd,
  renderComponentRoot: Ci,
  setCurrentRenderingInstance: Vl,
  isVNode: Fn,
  normalizeVNode: Mt,
  getComponentPublicInstance: Zl,
  ensureValidVNode: ws,
  pushWarningContext: $v,
  popWarningContext: Fv
}, cm = um, dm = null, fm = null, pm = null;
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Mr;
const wu = typeof window < "u" && window.trustedTypes;
if (wu)
  try {
    Mr = /* @__PURE__ */ wu.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const of = Mr ? (e) => Mr.createHTML(e) : (e) => e, vm = "http://www.w3.org/2000/svg", hm = "http://www.w3.org/1998/Math/MathML", wn = typeof document < "u" ? document : null, Cu = wn && /* @__PURE__ */ wn.createElement("template"), mm = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, o) => {
    const l = t === "svg" ? wn.createElementNS(vm, e) : t === "mathml" ? wn.createElementNS(hm, e) : n ? wn.createElement(e, { is: n }) : wn.createElement(e);
    return e === "select" && o && o.multiple != null && l.setAttribute("multiple", o.multiple), l;
  },
  createText: (e) => wn.createTextNode(e),
  createComment: (e) => wn.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => wn.querySelector(e),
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
      Cu.innerHTML = of(
        o === "svg" ? `<svg>${e}</svg>` : o === "mathml" ? `<math>${e}</math>` : e
      );
      const r = Cu.content;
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
}, Bn = "transition", _l = "animation", Qo = Symbol("_vtc"), lf = {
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
}, af = /* @__PURE__ */ Xe(
  {},
  ms,
  lf
), gm = (e) => (e.displayName = "Transition", e.props = af, e), ym = /* @__PURE__ */ gm(
  (e, { slots: t }) => pt(dd, rf(e), t)
), ro = (e, t = []) => {
  we(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, xu = (e) => e ? we(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function rf(e) {
  const t = {};
  for (const $ in e)
    $ in lf || (t[$] = e[$]);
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
  } = e, v = bm(l), y = v && v[0], w = v && v[1], {
    onBeforeEnter: _,
    onEnter: b,
    onEnterCancelled: f,
    onLeave: g,
    onLeaveCancelled: E,
    onBeforeAppear: O = _,
    onAppear: R = b,
    onAppearCancelled: V = f
  } = t, x = ($, U, J, X) => {
    $._enterCancelled = X, Un($, U ? u : r), Un($, U ? c : a), J && J();
  }, S = ($, U) => {
    $._isLeaving = !1, Un($, d), Un($, p), Un($, h), U && U();
  }, T = ($) => (U, J) => {
    const X = $ ? R : b, H = () => x(U, $, J);
    ro(X, [U, H]), ku(() => {
      Un(U, $ ? s : i), un(U, $ ? u : r), xu(X) || Su(U, o, y, H);
    });
  };
  return Xe(t, {
    onBeforeEnter($) {
      ro(_, [$]), un($, i), un($, a);
    },
    onBeforeAppear($) {
      ro(O, [$]), un($, s), un($, c);
    },
    onEnter: T(!1),
    onAppear: T(!0),
    onLeave($, U) {
      $._isLeaving = !0;
      const J = () => S($, U);
      un($, d), $._enterCancelled ? (un($, h), Dr($)) : (Dr($), un($, h)), ku(() => {
        $._isLeaving && (Un($, d), un($, p), xu(g) || Su($, o, w, J));
      }), ro(g, [$, J]);
    },
    onEnterCancelled($) {
      x($, !1, void 0, !0), ro(f, [$]);
    },
    onAppearCancelled($) {
      x($, !0, void 0, !0), ro(V, [$]);
    },
    onLeaveCancelled($) {
      S($), ro(E, [$]);
    }
  });
}
function bm(e) {
  if (e == null)
    return null;
  if (Ye(e))
    return [Za(e.enter), Za(e.leave)];
  {
    const t = Za(e);
    return [t, t];
  }
}
function Za(e) {
  return Ri(e);
}
function un(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[Qo] || (e[Qo] = /* @__PURE__ */ new Set())).add(t);
}
function Un(e, t) {
  t.split(/\s+/).forEach((o) => o && e.classList.remove(o));
  const n = e[Qo];
  n && (n.delete(t), n.size || (e[Qo] = void 0));
}
function ku(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let _m = 0;
function Su(e, t, n, o) {
  const l = e._endId = ++_m, i = () => {
    l === e._endId && o();
  };
  if (n != null)
    return setTimeout(i, n);
  const { type: a, timeout: r, propCount: s } = sf(e, t);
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
function sf(e, t) {
  const n = window.getComputedStyle(e), o = (v) => (n[v] || "").split(", "), l = o(`${Bn}Delay`), i = o(`${Bn}Duration`), a = Eu(l, i), r = o(`${_l}Delay`), s = o(`${_l}Duration`), c = Eu(r, s);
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
function Eu(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, o) => Ou(n) + Ou(e[o])));
}
function Ou(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Dr(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function wm(e, t, n) {
  const o = e[Qo];
  o && (t = (t ? [t, ...o] : [...o]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const zi = Symbol("_vod"), uf = Symbol("_vsh"), Dt = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[zi] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : wl(e, t);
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
  e.style.display = t ? e[zi] : "none", e[uf] = !t;
}
function Cm() {
  Dt.getSSRProps = ({ value: e }) => {
    if (!e)
      return { style: { display: "none" } };
  };
}
const cf = Symbol("");
function xm(e) {
  const t = Je();
  if (!t)
    return;
  const n = t.ut = (l = e(t.proxy)) => {
    Array.from(
      document.querySelectorAll(`[data-v-owner="${t.uid}"]`)
    ).forEach((i) => Wi(i, l));
  }, o = () => {
    const l = e(t.proxy);
    t.ce ? Wi(t.ce, l) : qr(t.subTree, l), n(l);
  };
  ul(() => {
    Dl(o);
  }), Be(() => {
    fe(o, Gt, { flush: "post" });
    const l = new MutationObserver(o);
    l.observe(t.subTree.el.parentNode, { childList: !0 }), _t(() => l.disconnect());
  });
}
function qr(e, t) {
  if (e.shapeFlag & 128) {
    const n = e.suspense;
    e = n.activeBranch, n.pendingBranch && !n.isHydrating && n.effects.push(() => {
      qr(n.activeBranch, t);
    });
  }
  for (; e.component; )
    e = e.component.subTree;
  if (e.shapeFlag & 1 && e.el)
    Wi(e.el, t);
  else if (e.type === pe)
    e.children.forEach((n) => qr(n, t));
  else if (e.type === po) {
    let { el: n, anchor: o } = e;
    for (; n && (Wi(n, t), n !== o); )
      n = n.nextSibling;
  }
}
function Wi(e, t) {
  if (e.nodeType === 1) {
    const n = e.style;
    let o = "";
    for (const l in t) {
      const i = ev(t[l]);
      n.setProperty(`--${l}`, i), o += `--${l}: ${i};`;
    }
    n[cf] = o;
  }
}
const km = /(?:^|;)\s*display\s*:/;
function Sm(e, t, n) {
  const o = e.style, l = nt(n);
  let i = !1;
  if (n && !l) {
    if (t)
      if (nt(t))
        for (const a of t.split(";")) {
          const r = a.slice(0, a.indexOf(":")).trim();
          n[r] == null && ki(o, r, "");
        }
      else
        for (const a in t)
          n[a] == null && ki(o, a, "");
    for (const a in n)
      a === "display" && (i = !0), ki(o, a, n[a]);
  } else if (l) {
    if (t !== n) {
      const a = o[cf];
      a && (n += ";" + a), o.cssText = n, i = km.test(n);
    }
  } else t && e.removeAttribute("style");
  zi in e && (e[zi] = i ? o.display : "", e[uf] && (o.display = "none"));
}
const Au = /\s*!important$/;
function ki(e, t, n) {
  if (we(n))
    n.forEach((o) => ki(e, t, o));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const o = Em(e, t);
    Au.test(n) ? e.setProperty(
      qt(o),
      n.replace(Au, ""),
      "important"
    ) : e[o] = n;
  }
}
const Tu = ["Webkit", "Moz", "ms"], Qa = {};
function Em(e, t) {
  const n = Qa[t];
  if (n)
    return n;
  let o = ft(t);
  if (o !== "filter" && o in e)
    return Qa[t] = o;
  o = zl(o);
  for (let l = 0; l < Tu.length; l++) {
    const i = Tu[l] + o;
    if (i in e)
      return Qa[t] = i;
  }
  return t;
}
const Pu = "http://www.w3.org/1999/xlink";
function Iu(e, t, n, o, l, i = Zp(t)) {
  o && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Pu, t.slice(6, t.length)) : e.setAttributeNS(Pu, t, n) : n == null || i && !Rc(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : ln(n) ? String(n) : n
  );
}
function Ru(e, t, n, o, l) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? of(n) : n);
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
    r === "boolean" ? n = Rc(n) : n == null && r === "string" ? (n = "", a = !0) : r === "number" && (n = 0, a = !0);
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
function Om(e, t, n, o) {
  e.removeEventListener(t, n, o);
}
const $u = Symbol("_vei");
function Am(e, t, n, o, l = null) {
  const i = e[$u] || (e[$u] = {}), a = i[t];
  if (o && a)
    a.value = o;
  else {
    const [r, s] = Tm(t);
    if (o) {
      const c = i[t] = Rm(
        o,
        l
      );
      On(e, r, c, s);
    } else a && (Om(e, r, a, s), i[t] = void 0);
  }
}
const Fu = /(?:Once|Passive|Capture)$/;
function Tm(e) {
  let t;
  if (Fu.test(e)) {
    t = {};
    let o;
    for (; o = e.match(Fu); )
      e = e.slice(0, e.length - o[0].length), t[o[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : qt(e.slice(2)), t];
}
let er = 0;
const Pm = /* @__PURE__ */ Promise.resolve(), Im = () => er || (Pm.then(() => er = 0), er = Date.now());
function Rm(e, t) {
  const n = (o) => {
    if (!o._vts)
      o._vts = Date.now();
    else if (o._vts <= n.attached)
      return;
    Zt(
      $m(o, n.value),
      t,
      5,
      [o]
    );
  };
  return n.value = e, n.attached = Im(), n;
}
function $m(e, t) {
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
const Mu = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Fm = (e, t, n, o, l, i) => {
  const a = l === "svg";
  t === "class" ? wm(e, o, a) : t === "style" ? Sm(e, n, o) : Kl(t) ? ts(t) || Am(e, t, n, o, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Mm(e, t, o, a)) ? (Ru(e, t, o), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Iu(e, t, o, a, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !nt(o)) ? Ru(e, ft(t), o, i, t) : (t === "true-value" ? e._trueValue = o : t === "false-value" && (e._falseValue = o), Iu(e, t, o, a));
};
function Mm(e, t, n, o) {
  if (o)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Mu(t) && Se(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const l = e.tagName;
    if (l === "IMG" || l === "VIDEO" || l === "CANVAS" || l === "SOURCE")
      return !1;
  }
  return Mu(t) && nt(n) ? !1 : t in e;
}
const Du = {};
// @__NO_SIDE_EFFECTS__
function df(e, t, n) {
  let o = /* @__PURE__ */ me(e, t);
  ua(o) && (o = Xe({}, o, t));
  class l extends Ta {
    constructor(a) {
      super(o, a, n);
    }
  }
  return l.def = o, l;
}
const Dm = (/* @__NO_SIDE_EFFECTS__ */ (e, t) => /* @__PURE__ */ df(e, t, Cf)), qm = typeof HTMLElement < "u" ? HTMLElement : class {
};
class Ta extends qm {
  constructor(t, n = {}, o = Yi) {
    super(), this._def = t, this._props = n, this._createApp = o, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._ob = null, this.shadowRoot && o !== Yi ? this._root = this.shadowRoot : t.shadowRoot !== !1 ? (this.attachShadow(
      Xe({}, t.shadowRootOptions, {
        mode: "open"
      })
    ), this._root = this.shadowRoot) : this._root = this;
  }
  connectedCallback() {
    if (!this.isConnected) return;
    !this.shadowRoot && !this._resolved && this._parseSlots(), this._connected = !0;
    let t = this;
    for (; t = t && (t.parentNode || t.host); )
      if (t instanceof Ta) {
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
      if (i && !we(i))
        for (const s in i) {
          const c = i[s];
          (c === Number || c && c.type === Number) && (s in this._props && (this._props[s] = Ri(this._props[s])), (r || (r = /* @__PURE__ */ Object.create(null)))[ft(s)] = !0);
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
    let o = n ? this.getAttribute(t) : Du;
    const l = ft(t);
    n && this._numberProps && this._numberProps[l] && (o = Ri(o)), this._setProp(l, o, !1, !0);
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
    if (n !== this._props[t] && (n === Du ? delete this._props[t] : (this._props[t] = n, t === "key" && this._app && (this._app._ceVNode.key = n)), l && this._instance && this._update(), o)) {
      const i = this._ob;
      i && (this._processMutations(i.takeRecords()), i.disconnect()), n === !0 ? this.setAttribute(qt(t), "") : typeof n == "string" || typeof n == "number" ? this.setAttribute(qt(t), n + "") : n || this.removeAttribute(qt(t)), i && i.observe(this, { attributes: !0 });
    }
  }
  _update() {
    const t = this._createVNode();
    this._app && (t.appContext = this._app._context), wf(t, this._root);
  }
  _createVNode() {
    const t = {};
    this.shadowRoot || (t.onVnodeMounted = t.onVnodeUpdated = this._renderSlots.bind(this));
    const n = L(this._def, Xe(t, this._props));
    return this._instance || (n.ce = (o) => {
      this._instance = o, o.ce = this, o.isCE = !0;
      const l = (i, a) => {
        this.dispatchEvent(
          new CustomEvent(
            i,
            ua(a[0]) ? Xe({ detail: a }, a[0]) : { detail: a }
          )
        );
      };
      o.emit = (i, ...a) => {
        l(i, a), qt(i) !== i && l(qt(i), a);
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
function ff(e) {
  const t = Je(), n = t && t.ce;
  return n || null;
}
function Vm() {
  const e = ff();
  return e && e.shadowRoot;
}
function Lm(e = "$style") {
  {
    const t = Je();
    if (!t)
      return Ve;
    const n = t.type.__cssModules;
    if (!n)
      return Ve;
    const o = n[e];
    return o || Ve;
  }
}
const pf = /* @__PURE__ */ new WeakMap(), vf = /* @__PURE__ */ new WeakMap(), Gi = Symbol("_moveCb"), qu = Symbol("_enterCb"), Nm = (e) => (delete e.props.mode, e), Bm = /* @__PURE__ */ Nm({
  name: "TransitionGroup",
  props: /* @__PURE__ */ Xe({}, af, {
    tag: String,
    moveClass: String
  }),
  setup(e, { slots: t }) {
    const n = Je(), o = hs();
    let l, i;
    return hn(() => {
      if (!l.length)
        return;
      const a = e.moveClass || `${e.name || "v"}-move`;
      if (!Km(
        l[0].el,
        n.vnode.el,
        a
      )) {
        l = [];
        return;
      }
      l.forEach(jm), l.forEach(Um);
      const r = l.filter(Hm);
      Dr(n.vnode.el), r.forEach((s) => {
        const c = s.el, u = c.style;
        un(c, a), u.transform = u.webkitTransform = u.transitionDuration = "";
        const d = c[Gi] = (h) => {
          h && h.target !== c || (!h || h.propertyName.endsWith("transform")) && (c.removeEventListener("transitionend", d), c[Gi] = null, Un(c, a));
        };
        c.addEventListener("transitionend", d);
      }), l = [];
    }), () => {
      const a = Fe(e), r = rf(a);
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
          ), pf.set(
            u,
            u.el.getBoundingClientRect()
          ));
        }
      i = t.default ? _a(t.default()) : [];
      for (let c = 0; c < i.length; c++) {
        const u = i[c];
        u.key != null && $n(
          u,
          Jo(u, r, o, n)
        );
      }
      return L(s, null, i);
    };
  }
}), hf = Bm;
function jm(e) {
  const t = e.el;
  t[Gi] && t[Gi](), t[qu] && t[qu]();
}
function Um(e) {
  vf.set(e, e.el.getBoundingClientRect());
}
function Hm(e) {
  const t = pf.get(e), n = vf.get(e), o = t.left - n.left, l = t.top - n.top;
  if (o || l) {
    const i = e.el.style;
    return i.transform = i.webkitTransform = `translate(${o}px,${l}px)`, i.transitionDuration = "0s", e;
  }
}
function Km(e, t, n) {
  const o = e.cloneNode(), l = e[Qo];
  l && l.forEach((r) => {
    r.split(/\s+/).forEach((s) => s && o.classList.remove(s));
  }), n.split(/\s+/).forEach((r) => r && o.classList.add(r)), o.style.display = "none";
  const i = t.nodeType === 1 ? t : t.parentNode;
  i.appendChild(o);
  const { hasTransform: a } = sf(o);
  return i.removeChild(o), a;
}
const to = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return we(t) ? (n) => Ho(t, n) : t;
};
function zm(e) {
  e.target.composing = !0;
}
function Vu(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Xt = Symbol("_assign"), yo = {
  created(e, { modifiers: { lazy: t, trim: n, number: o } }, l) {
    e[Xt] = to(l);
    const i = o || l.props && l.props.type === "number";
    On(e, t ? "change" : "input", (a) => {
      if (a.target.composing) return;
      let r = e.value;
      n && (r = r.trim()), i && (r = Ii(r)), e[Xt](r);
    }), n && On(e, "change", () => {
      e.value = e.value.trim();
    }), t || (On(e, "compositionstart", zm), On(e, "compositionend", Vu), On(e, "change", Vu));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: o, trim: l, number: i } }, a) {
    if (e[Xt] = to(a), e.composing) return;
    const r = (i || e.type === "number") && !/^0\d/.test(e.value) ? Ii(e.value) : e.value, s = t ?? "";
    r !== s && (document.activeElement === e && e.type !== "range" && (o && t === n || l && e.value.trim() === s) || (e.value = s));
  }
}, As = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Xt] = to(n), On(e, "change", () => {
      const o = e._modelValue, l = el(e), i = e.checked, a = e[Xt];
      if (we(o)) {
        const r = fa(o, l), s = r !== -1;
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
        a(mf(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Lu,
  beforeUpdate(e, t, n) {
    e[Xt] = to(n), Lu(e, t, n);
  }
};
function Lu(e, { value: t, oldValue: n }, o) {
  e._modelValue = t;
  let l;
  if (we(t))
    l = fa(t, o.props.value) > -1;
  else if (xo(t))
    l = t.has(o.props.value);
  else {
    if (t === n) return;
    l = eo(t, mf(e, !0));
  }
  e.checked !== l && (e.checked = l);
}
const Ts = {
  created(e, { value: t }, n) {
    e.checked = eo(t, n.props.value), e[Xt] = to(n), On(e, "change", () => {
      e[Xt](el(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, o) {
    e[Xt] = to(o), t !== n && (e.checked = eo(t, o.props.value));
  }
}, Go = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, o) {
    const l = xo(t);
    On(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (a) => a.selected).map(
        (a) => n ? Ii(el(a)) : el(a)
      );
      e[Xt](
        e.multiple ? l ? new Set(i) : i : i[0]
      ), e._assigning = !0, ze(() => {
        e._assigning = !1;
      });
    }), e[Xt] = to(o);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Nu(e, t);
  },
  beforeUpdate(e, t, n) {
    e[Xt] = to(n);
  },
  updated(e, { value: t }) {
    e._assigning || Nu(e, t);
  }
};
function Nu(e, t) {
  const n = e.multiple, o = we(t);
  if (!(n && !o && !xo(t))) {
    for (let l = 0, i = e.options.length; l < i; l++) {
      const a = e.options[l], r = el(a);
      if (n)
        if (o) {
          const s = typeof r;
          s === "string" || s === "number" ? a.selected = t.some((c) => String(c) === String(r)) : a.selected = fa(t, r) > -1;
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
function mf(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Ps = {
  created(e, t, n) {
    ui(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    ui(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, o) {
    ui(e, t, n, o, "beforeUpdate");
  },
  updated(e, t, n, o) {
    ui(e, t, n, o, "updated");
  }
};
function gf(e, t) {
  switch (e) {
    case "SELECT":
      return Go;
    case "TEXTAREA":
      return yo;
    default:
      switch (t) {
        case "checkbox":
          return As;
        case "radio":
          return Ts;
        default:
          return yo;
      }
  }
}
function ui(e, t, n, o, l) {
  const a = gf(
    e.tagName,
    n.props && n.props.type
  )[l];
  a && a(e, t, n, o);
}
function Wm() {
  yo.getSSRProps = ({ value: e }) => ({ value: e }), Ts.getSSRProps = ({ value: e }, t) => {
    if (t.props && eo(t.props.value, e))
      return { checked: !0 };
  }, As.getSSRProps = ({ value: e }, t) => {
    if (we(e)) {
      if (t.props && fa(e, t.props.value) > -1)
        return { checked: !0 };
    } else if (xo(e)) {
      if (t.props && e.has(t.props.value))
        return { checked: !0 };
    } else if (e)
      return { checked: !0 };
  }, Ps.getSSRProps = (e, t) => {
    if (typeof t.type != "string")
      return;
    const n = gf(
      // resolveDynamicModel expects an uppercase tag name, but vnode.type is lowercase
      t.type.toUpperCase(),
      t.props && t.props.type
    );
    if (n.getSSRProps)
      return n.getSSRProps(e, t);
  };
}
const Gm = ["ctrl", "shift", "alt", "meta"], Ym = {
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
  exact: (e, t) => Gm.some((n) => e[`${n}Key`] && !t.includes(n))
}, Ge = (e, t) => {
  const n = e._withMods || (e._withMods = {}), o = t.join(".");
  return n[o] || (n[o] = ((l, ...i) => {
    for (let a = 0; a < t.length; a++) {
      const r = Ym[t[a]];
      if (r && r(l, t)) return;
    }
    return e(l, ...i);
  }));
}, Xm = {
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
    const i = qt(l.key);
    if (t.some(
      (a) => a === i || Xm[a] === i
    ))
      return e(l);
  }));
}, yf = /* @__PURE__ */ Xe({ patchProp: Fm }, mm);
let Rl, Bu = !1;
function bf() {
  return Rl || (Rl = Fd(yf));
}
function _f() {
  return Rl = Bu ? Rl : Md(yf), Bu = !0, Rl;
}
const wf = ((...e) => {
  bf().render(...e);
}), Jm = ((...e) => {
  _f().hydrate(...e);
}), Yi = ((...e) => {
  const t = bf().createApp(...e), { mount: n } = t;
  return t.mount = (o) => {
    const l = kf(o);
    if (!l) return;
    const i = t._component;
    !Se(i) && !i.render && !i.template && (i.template = l.innerHTML), l.nodeType === 1 && (l.textContent = "");
    const a = n(l, !1, xf(l));
    return l instanceof Element && (l.removeAttribute("v-cloak"), l.setAttribute("data-v-app", "")), a;
  }, t;
}), Cf = ((...e) => {
  const t = _f().createApp(...e), { mount: n } = t;
  return t.mount = (o) => {
    const l = kf(o);
    if (l)
      return n(l, !0, xf(l));
  }, t;
});
function xf(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function kf(e) {
  return nt(e) ? document.querySelector(e) : e;
}
let ju = !1;
const Zm = () => {
  ju || (ju = !0, Wm(), Cm());
};
/**
* vue v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
const Qm = () => {
}, eg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  BaseTransition: dd,
  BaseTransitionPropsValidators: ms,
  Comment: at,
  DeprecationTypes: pm,
  EffectScope: is,
  ErrorCodes: Dv,
  ErrorTypeStrings: am,
  Fragment: pe,
  KeepAlive: ih,
  ReactiveEffect: $l,
  Static: po,
  Suspense: Uh,
  Teleport: ba,
  Text: Xn,
  TrackOpTypes: Tv,
  Transition: ym,
  TransitionGroup: hf,
  TriggerOpTypes: Pv,
  VueElement: Ta,
  assertNumber: Mv,
  callWithAsyncErrorHandling: Zt,
  callWithErrorHandling: sl,
  camelize: ft,
  capitalize: zl,
  cloneVNode: an,
  compatUtils: fm,
  compile: Qm,
  computed: I,
  createApp: Yi,
  createBlock: K,
  createCommentVNode: te,
  createElementBlock: F,
  createElementVNode: N,
  createHydrationRenderer: Md,
  createPropsRestProxy: yh,
  createRenderer: Fd,
  createSSRApp: Cf,
  createSlots: ka,
  createStaticVNode: Yd,
  createTextVNode: he,
  createVNode: L,
  customRef: fs,
  defineAsyncComponent: pd,
  defineComponent: me,
  defineCustomElement: df,
  defineEmits: fh,
  defineExpose: ph,
  defineModel: mh,
  defineOptions: vh,
  defineProps: dh,
  defineSSRCustomElement: Dm,
  defineSlots: hh,
  devtools: rm,
  effect: nv,
  effectScope: as,
  getCurrentInstance: Je,
  getCurrentScope: ko,
  getCurrentWatcher: Iv,
  getTransitionRawChildren: _a,
  guardReactiveProps: yn,
  h: pt,
  handleError: Eo,
  hasInjectionContext: Oh,
  hydrate: Jm,
  hydrateOnIdle: Zv,
  hydrateOnInteraction: nh,
  hydrateOnMediaQuery: th,
  hydrateOnVisible: eh,
  initCustomFormatter: lm,
  initDirectivesForSSR: Zm,
  inject: pn,
  isMemoSame: tf,
  isProxy: ga,
  isReactive: fn,
  isReadonly: Rn,
  isRef: rt,
  isRuntimeOnly: tm,
  isShallow: Nt,
  isVNode: Fn,
  markRaw: Mi,
  mergeDefaults: xd,
  mergeModels: At,
  mergeProps: ke,
  nextTick: ze,
  normalizeClass: it,
  normalizeProps: gn,
  normalizeStyle: Yt,
  onActivated: wa,
  onBeforeMount: ys,
  onBeforeUnmount: bt,
  onBeforeUpdate: ul,
  onDeactivated: Ca,
  onErrorCaptured: yd,
  onMounted: Be,
  onRenderTracked: gd,
  onRenderTriggered: md,
  onScopeDispose: So,
  onServerPrefetch: hd,
  onUnmounted: _t,
  onUpdated: hn,
  onWatcherCleanup: Qc,
  openBlock: C,
  popScopeId: Bv,
  provide: cl,
  proxyRefs: ds,
  pushScopeId: Nv,
  queuePostFlushCb: Dl,
  reactive: Dn,
  readonly: Fi,
  ref: q,
  registerRuntimeCompiler: em,
  render: wf,
  renderList: qe,
  renderSlot: re,
  resolveComponent: sh,
  resolveDirective: uh,
  resolveDynamicComponent: Yl,
  resolveFilter: dm,
  resolveTransitionHooks: Jo,
  setBlockTracking: Bl,
  setDevtoolsHook: sm,
  setTransitionHooks: $n,
  shallowReactive: cs,
  shallowReadonly: xn,
  shallowRef: st,
  ssrContextKey: Ld,
  ssrUtils: cm,
  stop: ov,
  toDisplayString: G,
  toHandlerKey: Uo,
  toHandlers: _d,
  toRaw: Fe,
  toRef: ps,
  toRefs: en,
  toValue: tt,
  transformVNodeArgs: Yh,
  triggerRef: Jc,
  unref: m,
  useAttrs: Xl,
  useCssModule: Lm,
  useCssVars: xm,
  useHost: ff,
  useId: Wl,
  useModel: jt,
  useSSRContext: Nd,
  useShadowRoot: Vm,
  useSlots: wd,
  useTemplateRef: Kv,
  useTransitionState: hs,
  vModelCheckbox: As,
  vModelDynamic: Ps,
  vModelRadio: Ts,
  vModelSelect: Go,
  vModelText: yo,
  vShow: Dt,
  version: nf,
  warn: im,
  watch: fe,
  watchEffect: Bt,
  watchPostEffect: Sa,
  watchSyncEffect: Es,
  withAsyncContext: bh,
  withCtx: A,
  withDefaults: gh,
  withDirectives: Et,
  withKeys: ut,
  withMemo: Aa,
  withModifiers: Ge,
  withScopeId: jv
}, Symbol.toStringTag, { value: "Module" }));
function Vr(e) {
  return typeof e == "string" ? `'${e}'` : new ng().serialize(e);
}
const tg = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", ci = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[tg.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function tr(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let o = 0;
  for (let l = 0; l < n; l++) {
    const i = e.charCodeAt(l), a = t.charCodeAt(l);
    if (i === a) continue;
    const r = i < 128 && ci[i] ? ci[i] : i + 128, s = a < 128 && ci[a] ? ci[a] : a + 128;
    if (r !== s) return r < s ? -1 : 1;
    o === 0 && (o = i > a ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : o;
}
const ng = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      tu(this, t, /* @__PURE__ */ new Map());
    }
    compare(o, l) {
      const i = typeof o, a = typeof l;
      return i === "string" && a === "string" ? tr(o, l) : i === "number" && a === "number" ? o - l : tr(this.serialize(o, !0), this.serialize(l, !0));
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
      const r = Object.keys(o).sort(tr);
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
function vn(e, t) {
  return e === t || Vr(e) === Vr(t);
}
function og(e, t, n) {
  const o = e.findIndex((r) => vn(r, t)), l = e.findIndex((r) => vn(r, n));
  if (o === -1 || l === -1) return [];
  const [i, a] = [o, l].sort((r, s) => r - s);
  return e.slice(i, a + 1);
}
function nr(e, t = Number.NEGATIVE_INFINITY, n = Number.POSITIVE_INFINITY) {
  return Math.min(n, Math.max(t, e));
}
const lg = "2.13.1";
function ig(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function ag(e, t) {
  return [(l) => {
    const i = pn(t, l);
    if (i || i === null) return i;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (l) => (cl(t, l), l)];
}
function rg(e, t, n) {
  const o = Symbol.for(`reka-ui@${e}:${ig(t, n)}`);
  return ag(t, o);
}
function lt(e, t) {
  return rg(lg, e, t);
}
function Is(e) {
  return typeof e == "string" && !e.includes("-");
}
function Vn(e, t, n) {
  return !n && t !== "template" && Is(t) ? e || void 0 : e;
}
const sg = [
  "button",
  "input",
  "select",
  "textarea",
  "fieldset",
  "option",
  "optgroup"
];
function Sf(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && Is(e) && e !== "template" && !sg.includes(e) ? "true" : void 0;
}
function et() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function Rs(e, t, n) {
  const o = n.originalEvent.target, l = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && o.addEventListener(e, t, { once: !0 }), o.dispatchEvent(l);
}
function ug(e) {
  var n;
  if (typeof window > "u" || typeof e != "object" || e === null) return !1;
  const t = ((n = e.ownerDocument) == null ? void 0 : n.defaultView) ?? window;
  return e instanceof HTMLElement || e instanceof t.HTMLElement;
}
function vo(e) {
  return e == null;
}
function An(e, t) {
  return vo(e) ? !1 : Array.isArray(e) ? e.some((n) => vn(n, t)) : vn(e, t);
}
function Oo(e, t) {
  return ko() ? (So(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function Si() {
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
function cg(e) {
  let t = !1, n;
  const o = as(!0);
  return ((...l) => (t || (n = o.run(() => e(...l)), t = !0), n));
}
const vt = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const dg = (e) => typeof e < "u", fg = (e) => e != null, pg = Object.prototype.toString, vg = (e) => pg.call(e) === "[object Object]", hg = () => {
}, Uu = /* @__PURE__ */ mg();
function mg() {
  var e, t, n;
  return vt && !!(!((e = window) === null || e === void 0 || (e = e.navigator) === null || e === void 0) && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) === null || t === void 0 || (t = t.navigator) === null || t === void 0 ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test((n = window) === null || n === void 0 ? void 0 : n.navigator.userAgent));
}
function Ei(e) {
  return Array.isArray(e) ? e : [e];
}
function gg(e) {
  return Je();
}
// @__NO_SIDE_EFFECTS__
function yg(e) {
  if (!vt) return e;
  let t = 0, n, o;
  const l = () => {
    t -= 1, o && t <= 0 && (o.stop(), n = void 0, o = void 0);
  };
  return ((...i) => (t += 1, o || (o = as(!0), n = o.run(() => e(...i))), Oo(l), n));
}
function Ef(e, t = 1e4) {
  return fs((n, o) => {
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
function bg(e, t) {
  gg() && bt(e, t);
}
function _g(e, t, n = {}) {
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
function wg(e = 1e3, t = {}) {
  const { controls: n = !1, callback: o } = t, l = _g(o ?? hg, e, t), i = I(() => !l.isPending.value);
  return n ? {
    ready: i,
    ...l
  } : i;
}
function Cg(e, t, n) {
  return fe(e, t, {
    ...n,
    immediate: !0
  });
}
const dl = vt ? window : void 0;
function Jt(e) {
  var t;
  const n = tt(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function bo(...e) {
  const t = (o, l, i, a) => (o.addEventListener(l, i, a), () => o.removeEventListener(l, i, a)), n = I(() => {
    const o = Ei(tt(e[0])).filter((l) => l != null);
    return o.every((l) => typeof l != "string") ? o : void 0;
  });
  return Cg(() => {
    var o, l;
    return [
      (o = (l = n.value) === null || l === void 0 ? void 0 : l.map((i) => Jt(i))) !== null && o !== void 0 ? o : [dl].filter((i) => i != null),
      Ei(tt(n.value ? e[1] : e[0])),
      Ei(m(n.value ? e[2] : e[1])),
      tt(n.value ? e[3] : e[2])
    ];
  }, ([o, l, i, a], r, s) => {
    if (!(o != null && o.length) || !(l != null && l.length) || !(i != null && i.length)) return;
    const c = vg(a) ? { ...a } : a, u = o.flatMap((d) => l.flatMap((h) => i.map((p) => t(d, h, p, c))));
    s(() => {
      u.forEach((d) => d());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function Of() {
  const e = st(!1), t = Je();
  return t && Be(() => {
    e.value = !0;
  }, t), e;
}
// @__NO_SIDE_EFFECTS__
function Af(e) {
  const t = /* @__PURE__ */ Of();
  return I(() => (t.value, !!e()));
}
function xg(e, t, n = {}) {
  const { window: o = dl, ...l } = n;
  let i;
  const a = /* @__PURE__ */ Af(() => o && "MutationObserver" in o), r = () => {
    i && (i.disconnect(), i = void 0);
  }, s = fe(I(() => {
    const d = Ei(tt(e)).map(Jt).filter(fg);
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
function kg(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function Tf(...e) {
  let t, n, o = {};
  e.length === 3 ? (t = e[0], n = e[1], o = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], o = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const { target: l = dl, eventName: i = "keydown", passive: a = !1, dedupe: r = !1 } = o, s = kg(t);
  return bo(l, i, (u) => {
    u.repeat && tt(r) || s(u) && n(u);
  }, a);
}
function Sg(e, t = {}) {
  const { immediate: n = !0, fpsLimit: o = null, window: l = dl, once: i = !1 } = t, a = st(!1), r = I(() => {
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
function Eg(e) {
  return JSON.parse(JSON.stringify(e));
}
function Og(e, t, n = {}) {
  const { window: o = dl, ...l } = n;
  let i;
  const a = /* @__PURE__ */ Af(() => o && "ResizeObserver" in o), r = () => {
    i && (i.disconnect(), i = void 0);
  }, s = fe(I(() => {
    const u = tt(e);
    return Array.isArray(u) ? u.map((d) => Jt(d)) : [Jt(u)];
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
function mn(e, t, n, o = {}) {
  var l, i;
  const { clone: a = !1, passive: r = !1, eventName: s, deep: c = !1, defaultValue: u, shouldEmit: d } = o, h = Je(), p = n || (h == null ? void 0 : h.emit) || (h == null || (l = h.$emit) === null || l === void 0 ? void 0 : l.bind(h)) || (h == null || (i = h.proxy) === null || i === void 0 || (i = i.$emit) === null || i === void 0 ? void 0 : i.bind(h == null ? void 0 : h.proxy));
  let v = s;
  t || (t = "modelValue"), v = v || `update:${t.toString()}`;
  const y = (b) => a ? typeof a == "function" ? a(b) : Eg(b) : b, w = () => dg(e[t]) ? y(e[t]) : u, _ = (b) => {
    d ? d(b) && p(v, b) : p(v, b);
  };
  if (r) {
    const b = q(w());
    let f = !1;
    return fe(() => e[t], (g) => {
      f || (f = !0, b.value = y(g), ze(() => f = !1));
    }), fe(b, (g) => {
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
function $s(e) {
  return e ? e.flatMap((t) => t.type === pe ? $s(t.children) : [t]) : [];
}
const Ag = /* @__PURE__ */ Object.freeze({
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
}), Tg = /\{(\w+)\}/g;
function Pg(e, t, n = {}) {
  return typeof t == "function" ? t(n) : t.replace(Tg, (o, l) => l in n ? String(n[l]) : o);
}
const Ig = (e, ...t) => Pg(e, Ag[e], t[0]), Rg = ["INPUT", "TEXTAREA"];
function $g(e, t, n, o = {}) {
  if (!t || o.enableIgnoredElement && Rg.includes(t.nodeName)) return null;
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
  return b || _ ? g = Pf(f, t, {
    goForward: _ ? v : s === "ltr" ? d : h,
    loop: r
  }) : y ? g = f.at(0) || null : w && (g = f.at(-1) || null), u && (g == null || g.focus()), g;
}
function Pf(e, t, n, o = e.includes(t) ? e.length : e.length + 1) {
  if (--o === 0) return null;
  const l = e.indexOf(t);
  let i;
  if (l === -1 ? i = n.goForward ? 0 : e.length - 1 : i = n.goForward ? l + 1 : l - 1, !n.loop && (i < 0 || i >= e.length)) return null;
  const a = (i + e.length) % e.length, r = e[a];
  return r ? r.hasAttribute("disabled") && r.getAttribute("disabled") !== "false" ? Pf(e, r, n, o) : r : null;
}
const [fl, Kk] = /* @__PURE__ */ lt("ConfigProvider"), Xi = /* @__PURE__ */ new WeakMap();
function If(e, t) {
  let n = Xi.get(e);
  n || (n = {
    owners: /* @__PURE__ */ new Set(),
    original: e.body.style.pointerEvents
  }, Xi.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function Rf(e, t) {
  const n = Xi.get(e);
  n != null && n.owners.delete(t) && n.owners.size === 0 && (Xi.delete(e), e.body.style.pointerEvents = n.original);
}
const Hu = Symbol("useBodyScrollLock"), Fg = /* @__PURE__ */ yg(() => {
  const e = q(/* @__PURE__ */ new Map()), t = q();
  let n, o, l = 0;
  const i = I(() => {
    for (const u of e.value.values()) if (u) return !0;
    return !1;
  }), a = fl({ scrollBody: q(!0) });
  let r = null;
  const s = () => {
    if (n && (document.body.style.paddingRight = n.paddingRight, document.body.style.marginRight = n.marginRight, n = void 0), Rf(document, Hu), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", o !== void 0) {
      const { style: u } = document.documentElement;
      u.removeProperty("overflow");
      for (const { property: d, value: h, priority: p } of o) u.setProperty(d, h, p);
      o = void 0;
    }
    Uu && (r == null || r()), t.value = void 0;
  }, c = (u) => {
    if (document.body.style.overflow = "hidden", u && o === void 0) {
      const { style: d } = document.documentElement;
      o = Mg(d), d.overflow = "hidden";
    }
  };
  return fe(i, (u, d) => {
    var y;
    if (!vt) return;
    if (l++, !u) {
      d && s();
      return;
    }
    const h = l;
    t.value === void 0 && (t.value = document.body.style.overflow);
    const p = window.innerWidth - document.documentElement.clientWidth, v = Ku(document.documentElement) || Ku(document.body);
    if (p > 0) {
      const { style: w } = document.body;
      n ?? (n = {
        paddingRight: w.paddingRight,
        marginRight: w.marginRight
      });
      const _ = (y = a.scrollBody) == null ? void 0 : y.value;
      if (_) {
        const b = typeof _ == "object" ? _ : {}, { padding: f = b.margin !== !0, margin: g = !1 } = b, E = getComputedStyle(document.body), O = (x, S) => x === !0 ? `${(Number.parseFloat(S) || 0) + p}px` : typeof x == "number" ? `${x}px` : String(x), R = f === !1 ? void 0 : O(f, E.paddingRight), V = g === !1 ? void 0 : O(g, E.marginRight);
        R !== void 0 && (w.paddingRight = R), V !== void 0 && (w.marginRight = V);
      }
      document.documentElement.style.setProperty("--scrollbar-width", `${p}px`), c(v);
    }
    if (Uu) {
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
        w && f.touches.length === 1 && g.identifier === w.identifier && Math.hypot(g.clientX - w.x, g.clientY - w.y) <= 0.01 || (w = void 0, qg(f));
      }, { passive: !1 });
      r = () => {
        _(), b();
      };
    }
    ze(() => {
      !i.value || h !== l || (If(document, Hu), c(v));
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function Fs(e) {
  const t = Math.random().toString(36).substring(2, 7), n = Fg();
  n.value.set(t, e ?? !1);
  const o = I({
    get: () => n.value.get(t) ?? !1,
    set: (l) => n.value.set(t, l)
  });
  return bg(() => {
    n.value.delete(t);
  }), o;
}
function Mg(e) {
  const t = (o) => ({
    property: o,
    value: e.getPropertyValue(o),
    priority: e.getPropertyPriority(o)
  }), n = [t("overflow-x"), t("overflow-y")].filter(({ value: o }) => o);
  return n.length ? n : [t("overflow")].filter(({ value: o }) => o);
}
const Dg = /\bsize\b/;
function Ku(e) {
  const { contain: t, containerType: n, contentVisibility: o } = getComputedStyle(e);
  return !!t && t !== "none" || Dg.test(n ?? "") || !!o && o !== "visible";
}
function $f(e) {
  const t = window.getComputedStyle(e);
  if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
  {
    const n = e.parentNode;
    return !(n instanceof Element) || n.tagName === "BODY" ? !1 : $f(n);
  }
}
function qg(e) {
  const t = e || window.event, n = t.target;
  return n instanceof Element && $f(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
const Vg = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, Lg = /android/i;
function Ng() {
  return typeof navigator < "u" && Lg.test(navigator.userAgent);
}
function Ff(e) {
  const t = q(!1), n = q(!0), o = q(!1), l = I(() => t.value && n.value);
  function i() {
    t.value = !0, n.value = !0, o.value = !1;
  }
  function a(s) {
    s.data && (Vg.test(s.data) ? (n.value = !0, o.value = !0) : Ng() && !o.value && (n.value = !1));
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
function Pa(e) {
  const t = fl({ dir: q("ltr") });
  return I(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function Ia(e) {
  const t = Je(), n = t == null ? void 0 : t.type.emits, o = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((l) => {
    o[Uo(ft(l))] = (...i) => e(l, ...i);
  }), o;
}
const zu = /^[\x20-\x7E]*$/, Lr = new RegExp("\\p{M}", "gu"), Bg = /[\p{P}\s]/u, jg = new RegExp("\\p{Decimal_Number}{2}", "u");
function Wu(e, t) {
  if (t != null && t.ignorePunctuation && Bg.test(e) || t != null && t.numeric && jg.test(e)) return !0;
  if (zu.test(e)) return !1;
  const n = e.normalize("NFD").replace(Lr, "");
  return n.length !== e.length || !zu.test(n);
}
function Ug(e) {
  const t = I(() => m(e)), n = I(() => new Intl.Collator("en", {
    usage: "search",
    ...t.value
  })), o = I(() => {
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
    if (!Wu(i, p) && !Wu(a, p)) return !1;
    const v = [0];
    for (const b of i) v.push(v.at(-1) + b.length);
    const y = o.value, w = r === "startsWith" ? 1 : v.length - 1, _ = r !== "startsWith" && i.search(Lr) < 0 && a.search(Lr) < 0;
    for (let b = 0; b < w; b++) {
      const f = v[b], g = i.slice(f, v[b + 1]);
      if (_ && b + 1 < w && s(g, "") === 0) {
        if (r === "includes" && s(g, a) === 0) return !0;
        continue;
      }
      const E = y(i.slice(f), a);
      if (E === 0) return !0;
      if (r === "endsWith" || b + 2 === v.length) continue;
      const O = y(g, a);
      if (O === 0) return !0;
      if (O > 0 || E < 0) continue;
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
let or = 0;
function Hg(e = !0) {
  Bt((t) => {
    if (!vt || !tt(e)) return;
    const n = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", n[0] ?? Ji()), document.body.insertAdjacentElement("beforeend", n[1] ?? Ji()), or++, t(() => {
      or === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((o) => o.remove()), or--;
    });
  });
}
function Ji(e = "data-reka-focus-guard") {
  const t = document.createElement("span");
  return t.setAttribute(e, ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
function Ms(e) {
  return I(() => {
    var t;
    return tt(e) ? !!((t = Jt(e)) != null && t.closest("form")) : !0;
  });
}
function Mf(e, t) {
  if (!t.default) return null;
  const n = $s(t.default()), o = n.findIndex((s) => s.type !== at);
  if (o === -1) return n;
  const l = n[o], i = l.props ? ke(e, l.props) : e;
  i !== e && delete i.ref;
  const a = an({
    ...l,
    props: {}
  }, i);
  a.props.disabled === !1 && Is(a.type) && (a.props.disabled = void 0);
  const r = Sf(a.type, a.props);
  return r && (a.props["aria-disabled"] = r), n.length === 1 ? a : (n[o] = a, n);
}
const Gu = /* @__PURE__ */ me({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup() {
    const { attrs: e, slots: t } = Je();
    return () => Mf(e, t);
  }
}), Kg = [
  "area",
  "img",
  "input"
];
function Nr(e) {
  return !!e && typeof e == "object" && (!!e.template || Nr(e.extends) || Array.isArray(e.mixins) && e.mixins.some(Nr));
}
function zg(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : Nr(t);
}
const Wg = /^[a-z][\w.-]*$/i, Gg = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, Yg = /[_.]/;
function Xg(e) {
  return !Wg.test(e) || Gg.test(e) ? !1 : e.includes("-") || !Yg.test(e);
}
function Jg(e) {
  return typeof e == "string" ? !Xg(e) : zg(e);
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
    const { attrs: t, slots: n } = Je(), o = Fe(e);
    return () => {
      const l = o.as;
      if (o.asChild || l === "template") return Mf(t, n);
      if (typeof l == "string" && Kg.includes(l)) return pt(l, t);
      const a = Jg(l) ? "div" : l, r = Sf(a, t);
      return pt(a, r ? {
        ...t,
        "aria-disabled": r
      } : t, { default: n.default });
    };
  }
});
function Ds(e) {
  var t;
  if (e && "$el" in e && ["#text", "#comment"].includes((t = e.$el) == null ? void 0 : t.nodeName)) {
    let n = e.$.subTree;
    for (; n.component; ) n = n.component.subTree;
    const o = e.$el.nextElementSibling;
    return n.anchor && o && o.compareDocumentPosition(n.anchor) & 4 ? o : void 0;
  }
  return Jt(e);
}
function no() {
  const e = q(), t = I(() => Ds(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function Pe() {
  const e = Je(), t = q(), n = I(() => a());
  function o() {
    var v;
    i((v = t.value) == null ? void 0 : v.$), n.value !== a() && Jc(t);
  }
  hn(o);
  let l;
  function i(v) {
    var y;
    for (; v; v = (y = v.subTree) == null ? void 0 : y.component)
      v.type === Te && !v.props.asChild && v.props.as !== "template" || (l ?? (l = /* @__PURE__ */ new WeakSet()), l.has(v) || (l.add(v), hn(o, v)));
  }
  function a() {
    return Ds(t.value);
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
            const g = t.value, E = g instanceof Element || (O = g == null ? void 0 : g.$) == null ? void 0 : O.exposed;
            return E && b in E ? E[b] : (R = f == null ? void 0 : f.get) == null ? void 0 : R.call(f);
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
function Df(e) {
  const t = Je(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((a, r) => {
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
  const i = ps(e);
  return I(() => {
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
function Zg(e, t) {
  const n = Df(e), o = t ? Ia(t) : {};
  return I(() => ({
    ...n.value,
    ...o
  }));
}
function qf() {
  var t, n;
  const e = (n = (t = Je()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const lr = Symbol.for("reka-ui:agent"), Tn = globalThis[lr] || (globalThis[lr] = {});
function Ao(e, t, n, o, l) {
  var i;
  (i = Tn.root) == null || i.call(Tn, e, t, n, o, l);
}
function qs(e, t, n, o) {
  var l;
  (l = Tn.item) == null || l.call(Tn, e, t, n, o);
}
var Qg = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, $o = /* @__PURE__ */ new WeakMap(), di = /* @__PURE__ */ new WeakMap(), fi = {}, ir = 0, Vf = function(e) {
  return e && (e.host || Vf(e.parentNode));
}, ey = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var o = Vf(n);
    return o && e.contains(o) ? o : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, ty = function(e, t, n, o) {
  var l = ey(t, Array.isArray(e) ? e : [e]);
  fi[n] || (fi[n] = /* @__PURE__ */ new WeakMap());
  var i = fi[n], a = [], r = /* @__PURE__ */ new Set(), s = new Set(l), c = function(d) {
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
          $o.set(h, y), i.set(h, w), a.push(h), y === 1 && v && di.set(h, !0), w === 1 && h.setAttribute(n, "true"), v || h.setAttribute(o, "true");
        } catch (_) {
          console.error("aria-hidden: cannot operate on ", h, _);
        }
    });
  };
  return u(t), r.clear(), ir++, function() {
    a.forEach(function(d) {
      var h = $o.get(d) - 1, p = i.get(d) - 1;
      $o.set(d, h), i.set(d, p), h || (di.has(d) || d.removeAttribute(o), di.delete(d)), p || d.removeAttribute(n);
    }), ir--, ir || ($o = /* @__PURE__ */ new WeakMap(), $o = /* @__PURE__ */ new WeakMap(), di = /* @__PURE__ */ new WeakMap(), fi = {});
  };
}, ny = function(e, t, n) {
  n === void 0 && (n = "data-aria-hidden");
  var o = Array.from(Array.isArray(e) ? e : [e]), l = Qg(e);
  return l ? (o.push.apply(o, Array.from(l.querySelectorAll("[aria-live], script"))), ty(o, l, n, "aria-hidden")) : function() {
    return null;
  };
};
function oy(e) {
  let t;
  function n() {
    t == null || t(), t = void 0;
  }
  fe(() => Jt(e), async (o, l, i) => {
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
    r || ((s = Tn.hiding) == null || s.call(Tn), t = ny(o));
  }, { flush: "sync" }), bt(n);
}
function rn(e, t = "reka") {
  const n = fl({ useId: void 0 }), o = n.useId ? n.useId() : Wl();
  return t ? `${t}-${o}` : o;
}
function ly() {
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
const Br = /* @__PURE__ */ new WeakMap();
function iy(e, t, n) {
  let o = Br.get(e);
  o || Br.set(e, o = {});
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
        const u = Je(), d = r();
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
function Yu(e) {
  const t = e.claims.values().next().value;
  e.id.value !== t && (e.id.value = t);
}
function Lf(e) {
  const t = e.attrs.id;
  return typeof t == "string" && t ? t : void 0;
}
function Xu(e) {
  return e.provides;
}
function ay(e, t) {
  for (let n = e.parent; n; n = n.parent) {
    const o = Xu(n);
    if (!(n.parent && o === Xu(n.parent)) && Object.getOwnPropertySymbols(o).some((l) => o[l] === t))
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
function ry(e, t) {
  var o;
  const n = ay(e, t);
  !n || !n.update || ((o = n.proxy) == null || o.$forceUpdate(), El(n.subTree, (l) => {
    var i;
    l !== e && !l.isUnmounted && l.update && ((i = l.proxy) == null || i.$forceUpdate());
  }));
}
function Nf(e) {
  var o, l;
  const t = (o = e.subTree) == null ? void 0 : o.el, n = t == null ? void 0 : t.id;
  return n && n !== ((l = e.subTree.props) == null ? void 0 : l.id) ? n : void 0;
}
function Ju(e, t, n, o, l, i) {
  var d;
  const a = !((d = Br.get(t)) != null && d[n]), r = iy(t, n, o);
  r.types.add(e.type);
  const s = () => {
    const h = l && Nf(e) || Lf(e);
    h ? r.claims.set(e, h) : r.claims.delete(e), Yu(r);
  };
  s(), a && o && ry(e, t);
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
    i ? Be(h, e) : h(), hn(h, e);
  } else ul(s, e);
  bt(() => {
    c == null || c.disconnect(), r.claims.delete(e), Yu(r);
  }, e);
}
function Bf(e, t, n = !0) {
  const o = Je();
  if (!o) return;
  const l = !!o.props.asChild;
  Lf(o) ? Ju(o, e, t, n, l, !0) : l && Be(() => {
    Nf(o) && Ju(o, e, t, n, !0, !1);
  });
}
function sy(e) {
  const t = q(), n = I(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.width) ?? 0;
  }), o = I(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.height) ?? 0;
  });
  let l;
  return Be(() => {
    const i = Jt(e);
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
function uy(e, t) {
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
  return ((e = fl(null)) == null ? void 0 : e.translate) ?? Ig;
}
const Zu = /* @__PURE__ */ new WeakMap();
function jf(e) {
  let t = Zu.get(e);
  return t || (t = q(0), Zu.set(e, t)), t;
}
function Zi(e, t) {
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
function Uf(e, t, n) {
  const o = Xl();
  let l = o.id;
  typeof l == "string" && l ? e.triggerId = l : !e.triggerId && n && (e.triggerId = n()), ul(() => {
    o.id !== l && (l = o.id, typeof l == "string" && l && (e.triggerId = l));
  });
  const i = () => {
    var r;
    const a = (r = t.value) == null ? void 0 : r.id;
    a && a !== e.triggerId && (e.triggerId = a);
  };
  Be(i), hn(i);
}
function Vs(e, t) {
  Uf({
    get triggerId() {
      return e.contentId;
    },
    set triggerId(n) {
      e.contentId = n;
    }
  }, t), cy(e, t);
}
function cy(e, t) {
  fe(t, (n) => {
    n != null && n.id && n.id !== e.contentId && (e.contentId = n.id);
  }, { flush: "post" });
}
function Hf(e, t) {
  const n = jf(e), o = Je();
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
  ys(() => {
    for (let h = o.parent; h && !a; h = h.parent) a = !!h.isDeactivated;
    i(!a);
  }), Be(d), fe(t, d, { flush: "post" }), wa(() => {
    a = !1, d();
  }), Ca(() => {
    a = !0, d();
  }), bt(() => {
    s == null || s.disconnect(), i(!1);
  });
}
function Kf(e, t = e) {
  const n = jf(t);
  return I(() => n.value > 0 && e.contentId || void 0);
}
function dy(e) {
  var t, n;
  return ((t = e.value) == null ? void 0 : t.textValue) || ((n = e.ref.textContent) == null ? void 0 : n.trim()) || "";
}
function fy(e) {
  const t = Ef("", 1e3), n = (i, a, r) => (t.value = t.value + i, vy(a, t.value, r, dy));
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
function py(e, t) {
  return e.map((n, o) => e[(t + o) % e.length]);
}
function vy(e, t, n, o = String) {
  const i = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, a = n ? e.indexOf(n) : -1;
  let r = py(e, Math.max(a, 0));
  i.length === 1 && (r = r.filter((u) => u !== n));
  const c = r.find((u) => o(u).toLowerCase().startsWith(i.toLowerCase()));
  return c !== n ? c : void 0;
}
function hy(e, t) {
  var b;
  const n = q(), o = q("none"), l = q(e), i = e.value ? "mounted" : "unmounted";
  let a;
  const r = ((b = t.value) == null ? void 0 : b.ownerDocument.defaultView) ?? dl, { state: s, dispatch: c } = uy(i, {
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
      const E = new CustomEvent(f, {
        bubbles: !1,
        cancelable: !1
      });
      (g = t.value) == null || g.dispatchEvent(E);
    }
  };
  let d = !1;
  const h = () => {
    u("enter"), Cl(t.value) === "none" && u("after-enter");
  };
  fe(e, async (f, g) => {
    var O;
    const E = g !== f;
    if (await ze(), E) {
      d = !1;
      const R = o.value, V = Cl(t.value);
      f ? (c("MOUNT"), t.value ? h() : d = !0) : V === "none" || V === "undefined" || ((O = n.value) == null ? void 0 : O.display) === "none" ? (c("UNMOUNT"), u("leave"), u("after-leave")) : g && R !== V ? (c("ANIMATION_OUT"), u("leave")) : (c("UNMOUNT"), u("after-leave"));
    }
  }, { immediate: !0 });
  const p = (f) => {
    if (f.target !== t.value) return;
    const g = Cl(t.value), E = g.includes(CSS.escape(f.animationName)), O = s.value === "mounted" ? "enter" : "leave";
    if (E && (u(`after-${O}`), c("ANIMATION_END"), !l.value)) {
      const R = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", a = r == null ? void 0 : r.setTimeout(() => {
        var V;
        ((V = t.value) == null ? void 0 : V.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = R);
      });
    }
    g === "none" && c("ANIMATION_END");
  }, v = (f) => {
    f.target === t.value && (o.value = Cl(t.value));
  }, y = fe(t, (f, g, E) => {
    f ? (n.value = getComputedStyle(f), f.addEventListener("animationstart", v), f.addEventListener("animationcancel", p), f.addEventListener("animationend", p), E(() => {
      n.value = void 0, a !== void 0 && (r == null || r.clearTimeout(a)), f.removeEventListener("animationstart", v), f.removeEventListener("animationcancel", p), f.removeEventListener("animationend", p);
    }), d && (d = !1, h())) : c("ANIMATION_END");
  }, { immediate: !0 }), w = fe(s, (f) => {
    o.value = f === "mounted" ? Cl(t.value) : "none";
  });
  return _t(() => {
    y(), w(), a !== void 0 && (r == null || r.clearTimeout(a));
  }), { isPresent: I(() => ["mounted", "unmountSuspended"].includes(s.value)) };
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
    const { present: o, forceMount: l } = en(e), i = q(), { isPresent: a } = hy(o, i);
    n({ present: a });
    let r = t.default({ present: a.value });
    r = $s(r || []);
    const s = Je();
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
      const d = Jt(u);
      return d ? (typeof (d == null ? void 0 : d.hasAttribute) > "u" || (d != null && d.hasAttribute("data-reka-popper-content-wrapper") ? i.value = d.firstElementChild : i.value = d), d) : (i.value = void 0, d);
    } }) : null;
  }
});
const [zf, my] = /* @__PURE__ */ lt("CollapsibleRoot");
var gy = /* @__PURE__ */ me({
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
    const n = e, o = t, l = zf();
    l.contentId || (l.contentId = rn(void 0, "reka-collapsible-content"));
    const i = q(), { forwardRef: a, currentElement: r } = Pe();
    Vs(l, r);
    const s = q(0), c = q(0), u = I(() => l.open.value), d = q(u.value), h = q();
    let p = !1;
    fe(() => {
      var f;
      return [u.value, (f = i.value) == null ? void 0 : f.present];
    }, async () => {
      var E;
      await ze();
      const f = r.value;
      if (!f || (h.value = h.value || {
        transitionDuration: f.style.transitionDuration,
        animationName: f.style.animationName
      }, !p && !((E = i.value) != null && E.present))) return;
      p = !0, f.style.transitionDuration = "0s", f.style.animationName = "none";
      const g = f.getBoundingClientRect();
      c.value = g.height, s.value = g.width, d.value || (f.style.transitionDuration = h.value.transitionDuration, f.style.animationName = h.value.animationName);
    }, { immediate: !0 });
    const v = I(() => d.value && l.open.value);
    Be(() => {
      requestAnimationFrame(() => {
        d.value = !1;
      });
    });
    function y(f) {
      const g = r.value;
      g && f.target === g && requestAnimationFrame(() => {
        var E;
        (E = g.getAnimations) != null && E.call(g).some((O) => "animationName" in O && O.playState !== "finished") || (g.style.animationName = "none");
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
    return fe(r, b, {
      immediate: !0,
      flush: "post"
    }), bt(() => b(void 0)), (f, g) => (C(), K(m(To), {
      ref_key: "presentRef",
      ref: i,
      present: e.forceMount || m(l).open.value,
      "force-mount": !0
    }, {
      default: A(({ present: E }) => {
        var O;
        return [L(m(Te), ke(f.$attrs, {
          id: m(l).contentId,
          ref: m(a),
          "as-child": n.asChild,
          as: e.as,
          hidden: E ? void 0 : m(l).unmountOnHide.value ? "" : "until-found",
          "data-state": v.value ? void 0 : m(l).open.value ? "open" : "closed",
          "data-disabled": (O = m(l).disabled) != null && O.value ? "" : void 0,
          style: {
            "--reka-collapsible-content-height": `${c.value}px`,
            "--reka-collapsible-content-width": `${s.value}px`
          }
        }), {
          default: A(() => [!m(l).unmountOnHide.value || E ? re(f.$slots, "default", {}, void 0, void 0, 0) : te("v-if", !0)]),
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
}), yy = gy;
function Ls(e) {
  const t = Object.keys(e), n = ko(), o = st(0);
  let l = !1;
  function i() {
    if (l = !0, !vt || n && !n.active) return;
    const a = () => fe(t.map((r) => e[r]), () => {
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
function by({ type: e, defaultValue: t, modelValue: n }) {
  const o = n || t;
  return n !== void 0 || t !== void 0 ? Array.isArray(o) ? "multiple" : "single" : e ?? "single";
}
function _y({ type: e, defaultValue: t, modelValue: n }) {
  return e || by({
    type: e,
    defaultValue: t,
    modelValue: n
  });
}
function wy({ type: e, defaultValue: t }) {
  return t !== void 0 ? t : e === "single" ? void 0 : [];
}
function Cy(e, t) {
  const n = I(() => _y(e)), o = e.modelValue !== void 0, l = q(o ? e.modelValue : wy(e));
  fe(() => e.modelValue, (s) => l.value = s), o || fe(l, (s, c) => {
    s === c && t("update:modelValue", s);
  }, { deep: !0 });
  const i = I({
    get: () => o || e.modelValue !== void 0 ? e.modelValue : l.value,
    set: (s) => {
      l.value = s, t("update:modelValue", s);
    }
  });
  function a(s) {
    if (n.value === "single") i.value = vn(s, i.value) ? void 0 : s;
    else {
      const c = Array.isArray(i.value) ? [...i.value || []] : [i.value].filter(Boolean);
      if (An(c, s)) {
        const u = c.findIndex((d) => vn(d, s));
        c.splice(u, 1);
      } else c.push(s);
      i.value = c;
    }
  }
  const r = I(() => n.value === "single");
  return {
    modelValue: i,
    changeModelValue: a,
    isSingle: r
  };
}
const [Ra, xy] = /* @__PURE__ */ lt("AccordionRoot");
var ky = /* @__PURE__ */ me({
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
    const n = e, o = t, { dir: l, disabled: i, unmountOnHide: a } = en(n), r = Pa(l), { modelValue: s, changeModelValue: c, isSingle: u } = Cy(n, o), { forwardRef: d, currentElement: h } = Pe(), p = xy({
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
    const v = Ls({ modelValue: () => s.value });
    return (y, w) => (C(), K(m(Te), {
      ref: m(d),
      "as-child": e.asChild,
      as: e.as
    }, {
      default: A(() => [re(y.$slots, "default", gn(yn(m(v)())))]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), Sy = ky, jr = /* @__PURE__ */ (function(e) {
  return e.Open = "open", e.Closed = "closed", e;
})(jr || {});
const [Ns, Ey] = /* @__PURE__ */ lt("AccordionItem");
var Oy = /* @__PURE__ */ me({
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
    const o = e, l = n, i = Ra(), a = I(() => i.isSingle.value ? o.value === i.modelValue.value : Array.isArray(i.modelValue.value) && i.modelValue.value.includes(o.value)), r = I(() => i.disabled.value || o.disabled), s = I(() => r.value ? "" : void 0), c = I(() => a.value ? jr.Open : jr.Closed);
    t({
      open: a,
      dataDisabled: s
    });
    const { currentRef: u, currentElement: d } = Pe();
    qs(i, o, d), Ey(Zi({
      open: a,
      dataState: c,
      disabled: r,
      dataDisabled: s,
      triggerId: "",
      currentRef: u,
      currentElement: d,
      value: I(() => o.value)
    }, ["triggerId"])), my(Zi({
      contentId: "",
      disabled: r,
      open: a,
      unmountOnHide: I(() => o.unmountOnHide ?? i.unmountOnHide.value),
      onOpenToggle: () => {
        r.value || l("update:open", !a.value);
      }
    }, ["contentId"]));
    function h(v) {
      var b;
      const y = v.target;
      if (Array.from(((b = i.parentElement.value) == null ? void 0 : b.querySelectorAll("[data-reka-collection-item]")) ?? []).findIndex((f) => f === y) === -1) return null;
      $g(v, y, i.parentElement.value, {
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
      default: A(() => [re(v.$slots, "default", { open: a.value })]),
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
}), Ay = Oy, Ty = /* @__PURE__ */ me({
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
    const t = e, n = Ra(), o = Ns();
    return Pe(), (l, i) => (C(), K(m(yy), {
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
      default: A(() => [re(l.$slots, "default")]),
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
}), Py = Ty, Iy = /* @__PURE__ */ me({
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
    const t = e, n = Ra(), o = Ns();
    return Pe(), (l, i) => (C(), K(m(Te), {
      as: t.as,
      "as-child": t.asChild,
      "data-orientation": m(n).orientation,
      "data-state": m(o).dataState.value,
      "data-disabled": m(o).dataDisabled.value
    }, {
      default: A(() => [re(l.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-orientation",
      "data-state",
      "data-disabled"
    ]));
  }
}), Ry = Iy, $y = /* @__PURE__ */ me({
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
    const t = e, n = Ra(), o = Ns(), l = zf();
    Uf(o, o.currentElement, () => rn(void 0, "reka-accordion-trigger"));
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
    return (s, c) => (C(), K(m(Te), ke(r(), {
      ref: m(o).currentRef,
      as: t.as ?? "button",
      "as-child": t.asChild,
      onClick: a
    }), {
      default: A(() => [re(s.$slots, "default")]),
      _: 3
    }, 16, ["as", "as-child"]));
  }
}), Fy = $y;
const [Nn, My] = /* @__PURE__ */ lt("DialogRoot");
var Dy = /* @__PURE__ */ me({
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
    const n = e, l = /* @__PURE__ */ mn(n, "open", t, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), i = q(), a = q(), r = q(!1), { modal: s, unmountOnHide: c } = en(n), u = Nn(null), d = q(0);
    let h;
    if (u) {
      const v = Symbol("nestedDialog");
      fe([l, d], ([y, w]) => u.onNestedOpenChange(v, w + (y ? 1 : 0)), { immediate: !0 }), bt(() => u.onNestedOpenChange(v, 0));
    }
    const p = My(Zi({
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
    return Ao("dialog", p, n), (v, y) => re(v.$slots, "default", {
      open: m(l),
      close: () => l.value = !1
    });
  }
}), qy = Dy, Vy = /* @__PURE__ */ me({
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
      default: A(() => [re(o.$slots, "default")]),
      _: 3
    }, 16, ["type"]));
  }
}), Ly = Vy;
const Ny = "kept", Fo = (e) => e.arg === Ny, Wf = (e) => ({
  ...e,
  transition: null
}), Qu = (e) => {
  var t;
  return (t = e.transition) != null && t.persisted ? e : Wf(e);
}, Gf = {
  name: "show",
  beforeMount(e, t, n, o) {
    Fo(t) && Dt.beforeMount(e, t, Qu(n), o);
  },
  mounted(e, t, n, o) {
    Fo(t) && Dt.mounted(e, t, Qu(n), o);
  },
  updated(e, t, n, o) {
    var i;
    const l = ((i = o.dirs) == null ? void 0 : i.some((a) => a.dir === Gf && Fo(a))) ?? !1;
    Fo(t) ? l ? Dt.updated(e, t, n, o) : Dt.beforeMount(e, t, Wf(n), null) : l && Dt.updated(e, {
      ...t,
      value: !0
    }, n, o);
  },
  beforeUnmount(e, t, n, o) {
    Fo(t) && Dt.beforeUnmount(e, t, n, o);
  },
  getSSRProps(e) {
    return Fo(e) && !e.value ? { style: { display: "none" } } : {};
  }
}, ar = "focusScope.autoFocusOnMount", rr = "focusScope.autoFocusOnUnmount", ec = {
  bubbles: !1,
  cancelable: !0
}, Ur = /* @__PURE__ */ new WeakMap();
function tl(e) {
  var l;
  const t = e == null ? void 0 : e.ownerDocument;
  if (!t) return !1;
  const n = Ur.get(e);
  for (let i = n == null ? void 0 : n.parent; i; i = i.parent) if (i.focusLeftAtUnmount !== void 0) return i.focusLeftAtUnmount;
  let o = t.activeElement;
  for (; (l = o == null ? void 0 : o.shadowRoot) != null && l.activeElement; ) o = o.shadowRoot.activeElement;
  if (!o || o === t.body || o === t.documentElement) return !1;
  for (let i = o; i; i = i.parentElement ?? i.getRootNode().host ?? null) {
    if (i === e) return !1;
    for (let a = Ur.get(i); a; a = a.parent) if (a === n) return !1;
  }
  return !0;
}
function Oi(e, t) {
  let n = t;
  for (; n; ) {
    if (e.contains(n)) return !0;
    n = n.getRootNode().host ?? null;
  }
  return !1;
}
function Ai(e, { select: t = !1 } = {}) {
  const n = et();
  for (const o of e)
    if (It(o, { select: t }), et() !== n) return !0;
}
function tc(e, t = Qi(e)) {
  const n = Kr(t, e), o = Kr([...t].reverse(), e);
  return [n, o];
}
function Qi(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (o) => {
    if (o.hasAttribute("inert")) return NodeFilter.FILTER_REJECT;
    const l = o.tagName === "INPUT" && o.type === "hidden";
    return By(o) || o.hidden || l ? NodeFilter.FILTER_SKIP : o.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
  } });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return jy(t, e).sort((o, l) => o.tabIndex === l.tabIndex ? 0 : o.tabIndex === 0 ? 1 : l.tabIndex === 0 ? -1 : o.tabIndex - l.tabIndex);
}
function By(e) {
  return !!e.disabled || e.matches(":disabled");
}
function nl(e) {
  return (e == null ? void 0 : e.tagName) === "INPUT" && e.type === "radio";
}
function Hr(e, t) {
  return nl(e) && nl(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function jy(e, t) {
  const n = e.filter((l) => nl(l) && l.checked && l.name !== "" && !Bs(l, { upTo: t }));
  if (!n.length) return e;
  const o = et();
  return e.filter((l) => !nl(l) || l === o || n.includes(l) || !n.some((i) => Hr(i, l)));
}
function Yf(e, t) {
  let n = e.indexOf(t);
  n === -1 && (n = e.findIndex((l) => Hr(l, t)));
  const o = nl(t) ? [t] : [];
  return e.filter((l, i) => !nl(l) || l.name === "" ? i > n : Bs(l, {}) || !l.checked && o.some((a) => Hr(a, l)) ? !1 : (o.push(l), i > n));
}
function Kr(e, t) {
  for (const n of e) if (!Bs(n, { upTo: t })) return n;
}
function Bs(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function Uy(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function It(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = et();
    e.focus({ preventScroll: !0 }), e !== n && Uy(e) && t && e.select();
  }
}
const Lt = /* @__PURE__ */ Dn({
  layersRoot: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), Hy = "dismissableLayer.pointerDownOutside", Ky = "dismissableLayer.focusOutside";
function zy(e) {
  var n;
  if (typeof e != "object" || e === null) return !1;
  const t = (n = e.ownerDocument) == null ? void 0 : n.defaultView;
  return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function Xf(e, t) {
  if (!zy(t)) return !1;
  if (e.contains(t)) return !0;
  const n = t.closest("[data-dismissable-layer]"), o = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]");
  if (o != null && o.hasAttribute("data-editable-root") && (n != null && n.hasAttribute("data-editable-root")) && ![...Lt.layersRoot].some((a) => a.contains(t) && !a.contains(e)))
    return !1;
  const l = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (o === n || l.indexOf(o) < l.indexOf(n)));
}
function Wy(e, t, n = !0, o = () => !0) {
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
  return Bt((h) => {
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
        if (Xf(t.value, g)) {
          p.removeEventListener("click", i.value), l.value = !1;
          return;
        }
        if (f.target && !l.value) {
          let R = function() {
            Rs(Hy, e, O);
          };
          var E = R;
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
function Gy(e, t, n = !0) {
  const o = q(!1);
  return Bt((l) => {
    var r;
    if (!vt || !tt(n)) return;
    const i = ((r = t == null ? void 0 : t.value) == null ? void 0 : r.ownerDocument) ?? globalThis.document, a = async (s) => {
      if (!(t != null && t.value)) return;
      await ze(), await ze();
      const c = s.target;
      !t.value || !c || Xf(t.value, c) || s.target && !o.value && Rs(Ky, e, { originalEvent: s });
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
var Yy = /* @__PURE__ */ me({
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
    const n = e, o = t, l = I(() => n.present && !n.exiting), { forwardRef: i, currentElement: a } = Pe(), r = I(() => {
      var p;
      return ((p = a.value) == null ? void 0 : p.ownerDocument) ?? globalThis.document;
    }), s = I(() => [...Lt.layersRoot].filter((p) => p.ownerDocument === r.value)), c = I(() => [...Lt.layersWithOutsidePointerEventsDisabled].filter((p) => p.ownerDocument === r.value)), u = I(() => {
      let p = -1;
      return s.value.forEach((v, y) => {
        c.value.includes(v) && (p = y);
      }), !!a.value && s.value.indexOf(a.value) >= p;
    }), d = Wy(async (p) => {
      const v = [...Lt.branches].some((y) => y == null ? void 0 : y.contains(p.target));
      !l.value || v || (o("pointerDownOutside", p), o("interactOutside", p), await ze(), p.defaultPrevented || o("dismiss"));
    }, a, () => l.value, () => u.value), h = Gy((p) => d.runAfterTouchPress(() => {
      const v = [...Lt.branches].some((y) => y == null ? void 0 : y.contains(p.target));
      !l.value || v || (o("focusOutside", p), o("interactOutside", p), p.defaultPrevented || o("dismiss"));
    }), a);
    return bo(a, "focus", h.onFocusCapture, { capture: !0 }), bo(a, "blur", h.onBlurCapture, { capture: !0 }), Tf("Escape", (p) => {
      !l.value || !a.value || s.value.at(-1) !== a.value || (o("escapeKeyDown", p), p.defaultPrevented || (p.preventDefault(), o("dismiss")));
    }, { target: () => {
      var p;
      return ((p = r.value) == null ? void 0 : p.defaultView) ?? globalThis.window;
    } }), fe([
      a,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([p, v, y], w, _) => {
      if (!(!p || !y) && v) {
        const b = p.ownerDocument;
        If(b, p), Lt.layersWithOutsidePointerEventsDisabled.add(p), _(() => {
          Lt.layersWithOutsidePointerEventsDisabled.delete(p), Rf(b, p);
        });
      }
    }, { immediate: !0 }), fe([a, l], ([p, v], y, w) => {
      !p || !v || (Lt.layersRoot.add(p), w(() => {
        Lt.layersRoot.delete(p);
      }));
    }, { immediate: !0 }), Bt((p) => {
      p(() => {
        a.value && (Lt.layersRoot.delete(a.value), Lt.layersWithOutsidePointerEventsDisabled.delete(a.value));
      });
    }), (p, v) => (C(), K(m(Te), {
      ref: m(i),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: Yt({ pointerEvents: c.value.length ? u.value ? "auto" : "none" : void 0 }),
      onPointerdownCapture: m(d).onPointerDownCapture
    }, {
      default: A(() => [re(p.$slots, "default")]),
      _: 3
    }, 8, [
      "as-child",
      "as",
      "style",
      "onPointerdownCapture"
    ]));
  }
}), Jf = Yy, Xy = /* @__PURE__ */ me({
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
    return Be(() => {
      l = o.value, l && Lt.branches.add(l);
    }), _t(() => {
      l && (Lt.branches.delete(l), l = null);
    }), (i, a) => (C(), K(m(Te), ke({ ref: m(n) }, t), {
      default: A(() => [re(i.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Jy = Xy;
const Zy = /* @__PURE__ */ cg(() => q([]));
function Qy() {
  const e = Zy();
  return {
    add(t) {
      const n = e.value[0];
      t !== n && (n == null || n.pause()), e.value = nc(e.value, t), e.value.unshift(t), t.resume();
    },
    remove(t) {
      var n;
      e.value = nc(e.value, t), (n = e.value[0]) == null || n.resume();
    }
  };
}
function nc(e, t) {
  const n = [...e], o = n.indexOf(t);
  return o !== -1 && n.splice(o, 1), n;
}
const oc = Symbol("FocusScopeNode");
var eb = /* @__PURE__ */ me({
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
    const n = e, o = t, { currentRef: l, currentElement: i } = Pe(), a = q(null), r = Qy(), s = { parent: pn(oc, void 0) };
    cl(oc, s), fe(i, (v) => {
      v && Ur.set(v, s);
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
      if (w && Oi(v, w)) {
        a.value = w;
        return;
      }
      v.contains(y) || It(v);
    }
    Bt((v) => {
      var $, U;
      if (!vt) return;
      const y = i.value;
      if (!n.trapped) return;
      const w = (y == null ? void 0 : y.ownerDocument) ?? document, _ = y ? y.getRootNode() : w;
      let b = [], f;
      function g() {
        b.forEach((J) => J.remove()), b = [];
      }
      function E() {
        const J = et();
        u.paused || !y || b.length || (J == null ? void 0 : J.tagName) !== "IFRAME" || !Oi(y, J) || (a.value ?? (a.value = J), b = [Ji("data-reka-focus-scope-guard"), Ji("data-reka-focus-scope-guard")], y.before(b[0]), y.after(b[1]));
      }
      c = () => u.paused ? g() : E();
      function O() {
        clearTimeout(f), f = setTimeout(E, 0);
      }
      function R(J) {
        const X = J.target, H = b.indexOf(X);
        if (g(), !(u.paused || !y))
          if (H !== -1 && n.loop) {
            const [j, D] = tc(y);
            a.value = (H === 0 ? D : j) ?? a.value, It(a.value, { select: !0 });
          } else y.contains(X) ? a.value = X : It(a.value, { select: !0 });
      }
      function V(J) {
        if (u.paused || !y) return;
        const X = J.relatedTarget;
        X !== null && (y.contains(X) || It(a.value, { select: !0 }));
      }
      function x(J) {
        J.some((X) => X.removedNodes.length > 0) && d();
      }
      function S(J) {
        if (u.paused || !y) return;
        const X = J.composedPath()[0];
        Oi(y, X) || It(a.value, { select: !0 });
      }
      _.addEventListener("focusin", R), _.addEventListener("focusout", V), _ !== w && w.addEventListener("focusin", S), ($ = w.defaultView) == null || $.addEventListener("blur", O), ((U = et()) == null ? void 0 : U.tagName) === "IFRAME" && O();
      const T = new MutationObserver(x);
      y && T.observe(y, {
        childList: !0,
        subtree: !0
      }), v(() => {
        var J;
        _.removeEventListener("focusin", R), _.removeEventListener("focusout", V), _ !== w && w.removeEventListener("focusin", S), (J = w.defaultView) == null || J.removeEventListener("blur", O), clearTimeout(f), c = void 0, g(), T.disconnect();
      });
    });
    function h(v, y) {
      const w = new CustomEvent(ar, ec), _ = (b) => o("mountAutoFocus", b);
      v.addEventListener(ar, _), v.dispatchEvent(w), v.removeEventListener(ar, _), w.defaultPrevented || (Ai(Qi(v), { select: !0 }), et() === y && It(v));
    }
    Bt(async (v) => {
      const y = i.value;
      let w = !1;
      if (v(() => {
        w = !0;
      }), await ze(), !y || w) return;
      n.present !== !1 && r.add(u);
      const _ = et();
      !y.contains(_) && n.present !== !1 && h(y, _), v(() => {
        const f = new CustomEvent(rr, ec), g = (E) => {
          o("unmountAutoFocus", E);
        };
        y.addEventListener(rr, g), s.focusLeftAtUnmount = tl(y), y.dispatchEvent(f), y.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          !f.defaultPrevented && !tl(y) && It(_ ?? document.body, { select: !0 }), y.removeEventListener(rr, g), r.remove(u), y.removeAttribute("data-focus-scope-unmounting"), s.focusLeftAtUnmount = void 0;
        }, 0);
      });
    }), fe(() => n.present, async (v, y) => {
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
        const _ = v.currentTarget, b = Qi(_), [f, g] = tc(_, b);
        if (!(f && g))
          w === _ && v.preventDefault();
        else {
          const O = v.shiftKey ? [...b].reverse() : b;
          Kr(Yf(O, w), _) || (v.preventDefault(), n.loop && It(v.shiftKey ? g : f, { select: !0 }));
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
      default: A(() => [re(v.$slots, "default")]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), Zf = eb;
function tb(e) {
  return e ? "open" : "closed";
}
const Qf = /* @__PURE__ */ new WeakMap(), nb = /* @__PURE__ */ new WeakSet();
function ob(e, t) {
  if (nb.delete(e)) return;
  const n = et();
  n && t && Oi(t, n) || Qf.set(e, n && n !== n.ownerDocument.body ? n : null);
}
function ep(e) {
  return Qf.get(e) ?? void 0;
}
function ea(e) {
  return [ep(e), e.triggerElement.value].find((t) => t == null ? void 0 : t.isConnected);
}
var lb = /* @__PURE__ */ me({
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
    const n = e, o = t, l = Nn(), { forwardRef: i, currentElement: a } = Pe();
    return Vs(l, a), Hf(l, a), l.titleId || (l.titleId = rn(void 0, "reka-dialog-title")), l.descriptionId || (l.descriptionId = rn(void 0, "reka-dialog-description")), Be(() => {
      l.contentElement = a;
    }), fe(l.open, (r) => {
      r && vt && ob(l, a.value);
    }, {
      immediate: !0,
      flush: "sync"
    }), _t(() => {
      l.contentElement === a && (l.contentElement = st());
    }), (r, s) => (C(), K(m(Zf), {
      "as-child": "",
      loop: "",
      trapped: n.trapFocus,
      present: n.present,
      onMountAutoFocus: s[5] || (s[5] = (c) => o("openAutoFocus", c)),
      onUnmountAutoFocus: s[6] || (s[6] = (c) => o("closeAutoFocus", c))
    }, {
      default: A(() => [L(m(Jf), ke({
        id: m(l).contentId,
        ref: m(i),
        as: e.as,
        "as-child": e.asChild,
        present: m(l).open.value && n.present,
        "disable-outside-pointer-events": e.disableOutsidePointerEvents,
        role: "dialog",
        "aria-describedby": m(l).descriptionId,
        "aria-labelledby": m(l).titleId,
        "data-state": m(tb)(m(l).open.value),
        "data-nested-dialog-open": m(l).nestedOpenDialogCount.value > 0 ? "" : void 0,
        style: { "--nested-dialogs": m(l).nestedOpenDialogCount.value }
      }, r.$attrs, {
        onDismiss: s[0] || (s[0] = (c) => m(l).onOpenChange(!1)),
        onEscapeKeyDown: s[1] || (s[1] = (c) => o("escapeKeyDown", c)),
        onFocusOutside: s[2] || (s[2] = (c) => o("focusOutside", c)),
        onInteractOutside: s[3] || (s[3] = (c) => o("interactOutside", c)),
        onPointerDownOutside: s[4] || (s[4] = (c) => o("pointerDownOutside", c))
      }), {
        default: A(() => [re(r.$slots, "default")]),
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
}), tp = lb, ib = /* @__PURE__ */ me({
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
    const n = e, o = t, l = Nn(), i = Fs(!1);
    fe([
      () => n.present,
      l.overlayPresent,
      l.open
    ], ([d, h, p]) => {
      d ? h ? i.value = !0 : p && (i.value = !1) : i.value = !1;
    }, {
      immediate: !0,
      flush: "post"
    });
    const a = Ia(o), { forwardRef: r, currentElement: s } = Pe(), c = I(() => l.open.value && n.present ? s.value : void 0);
    oy(c);
    const u = I(() => {
      const { present: d, ...h } = n;
      return h;
    });
    return fe(() => n.present, (d, h) => {
      !d && h && !tl(l.contentElement.value ?? null) && It(ea(l));
    }), (d, h) => (C(), K(tp, ke({
      ...u.value,
      ...m(a)
    }, {
      ref: m(r),
      present: e.present,
      "trap-focus": m(l).open.value,
      "disable-outside-pointer-events": n.disableOutsidePointerEvents,
      onCloseAutoFocus: h[0] || (h[0] = (p) => {
        p.defaultPrevented || (p.preventDefault(), m(tl)(p.target) || m(It)(m(ea)(m(l))));
      }),
      onPointerDownOutside: h[1] || (h[1] = (p) => {
        const v = p.detail.originalEvent, y = v.button === 0 && v.ctrlKey === !0;
        (v.button === 2 || y) && p.preventDefault();
      }),
      onFocusOutside: h[2] || (h[2] = (p) => {
        p.preventDefault();
      })
    }), {
      default: A(() => [re(d.$slots, "default")]),
      _: 3
    }, 16, [
      "present",
      "trap-focus",
      "disable-outside-pointer-events"
    ]));
  }
}), ab = ib, rb = /* @__PURE__ */ me({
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
    const n = e, l = Ia(t);
    Pe();
    const i = Nn(), a = q(!1), r = q(!1), s = I(() => {
      const { present: c, ...u } = n;
      return u;
    });
    return fe(() => n.present, (c, u) => {
      !c && u && (!a.value && !tl(i.contentElement.value ?? null) && It(ea(i)), a.value = !1, r.value = !1);
    }), (c, u) => (C(), K(tp, ke({
      ...s.value,
      ...m(l)
    }, {
      present: e.present,
      "trap-focus": !1,
      "disable-outside-pointer-events": !1,
      onCloseAutoFocus: u[0] || (u[0] = (d) => {
        d.defaultPrevented || (!a.value && !m(tl)(d.target) && m(It)(m(ea)(m(i))), d.preventDefault()), a.value = !1, r.value = !1;
      }),
      onInteractOutside: u[1] || (u[1] = (d) => {
        d.defaultPrevented || (a.value = !0, d.detail.originalEvent.type === "pointerdown" && (r.value = !0));
        const h = d.target;
        [m(i).triggerElement.value, m(ep)(m(i))].some((v) => v == null ? void 0 : v.contains(h)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && r.value && d.preventDefault();
      })
    }), {
      default: A(() => [re(c.$slots, "default")]),
      _: 3
    }, 16, ["present"]));
  }
}), sb = rb, ub = /* @__PURE__ */ me({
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
    const n = e, o = t, l = Nn(), i = Ia(o), { forwardRef: a } = Pe(), r = I(() => n.forceMount || !l.unmountOnHide.value), s = I(() => !n.forceMount && !l.unmountOnHide.value), c = I(() => s.value ? "kept" : null), u = I(() => l.modal.value ? ab : sb);
    return (d, h) => (C(), K(m(To), {
      present: m(l).open.value,
      "force-mount": r.value
    }, {
      default: A(({ present: p }) => [Et((C(), K(Yl(u.value), ke({
        ref: m(a),
        present: r.value ? p : !0
      }, {
        ...n,
        ...m(i),
        ...d.$attrs
      }), {
        default: A(() => [re(d.$slots, "default")]),
        _: 3
      }, 16, ["present"])), [[
        m(Gf),
        s.value ? p : !0,
        c.value
      ]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), cb = ub, db = /* @__PURE__ */ me({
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
    const t = e, n = Nn(), o = Fs(t.present);
    return fe(() => t.present, (l) => o.value = l), fe(() => t.present || n.open.value, (l) => n.overlayPresent.value = l, { immediate: !0 }), bt(() => n.overlayPresent.value = !1), Pe(), (l, i) => (C(), K(m(Te), {
      as: e.as,
      "as-child": e.asChild,
      "data-state": m(n).open.value ? "open" : "closed",
      style: { "pointer-events": "auto" },
      onPointerdown: i[0] || (i[0] = Ge(() => {
      }, [
        "left",
        "self",
        "prevent"
      ]))
    }, {
      default: A(() => [re(l.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-state"
    ]));
  }
}), fb = db, pb = /* @__PURE__ */ me({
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
    return (i, a) => {
      var r;
      return (r = m(n)) != null && r.modal.value ? (C(), K(m(To), {
        key: 0,
        present: m(n).open.value,
        "force-mount": l.value
      }, {
        default: A(({ present: s }) => [Et(L(fb, ke(i.$attrs, {
          ref: m(o),
          as: e.as,
          "as-child": e.asChild,
          present: l.value ? s : !0
        }), {
          default: A(() => [re(i.$slots, "default")]),
          _: 3
        }, 16, [
          "as",
          "as-child",
          "present"
        ]), [[Dt, e.forceMount || m(n).unmountOnHide.value || s]])]),
        _: 3
      }, 8, ["present", "force-mount"])) : te("v-if", !0);
    };
  }
}), vb = pb, hb = /* @__PURE__ */ me({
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
    }), l = /* @__PURE__ */ Of();
    return Ao("portal", t, t), (i, a) => m(l) || e.forceMount ? (C(), K(ba, {
      key: 0,
      to: o.value,
      disabled: e.disabled,
      defer: e.defer
    }, [re(i.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : te("v-if", !0);
  }
}), np = hb, mb = /* @__PURE__ */ me({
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
    return (n, o) => (C(), K(m(np), gn(yn(t)), {
      default: A(() => [re(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), gb = mb, yb = /* @__PURE__ */ me({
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
    return Bf(n, "titleId"), Pe(), (o, l) => (C(), K(m(Te), ke(t, { id: m(n).titleId }), {
      default: A(() => [re(o.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), lc = yb;
const $a = "data-reka-collection-item", op = `[${$a}]`, zr = "data-disabled";
function bb(e) {
  return e.getAttribute(zr) !== "";
}
function _b(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (n.nodeType === 1 && (n.hasAttribute($a) || n.querySelector(op))) return !0;
  }
  return !1;
}
function wb(e) {
  for (let t = 0; t < e.length; t++) if (e[t].nodeType === 1) return !0;
  return !1;
}
let ic, pi = !1;
function Cb(e) {
  const t = typeof MutationObserver > "u" ? void 0 : MutationObserver;
  if (t !== ic && (ic = t, pi = !1, t))
    try {
      const n = e.ownerDocument, o = n.createElement("div"), l = new t(() => {
      });
      l.observe(o, { childList: !0 }), o.appendChild(n.createElement("div"));
      const i = l.takeRecords();
      l.disconnect(), pi = i.length === 1 && i[0].addedNodes.length === 1;
    } catch {
      pi = !1;
    }
  return pi ? t : void 0;
}
function xb(e, t) {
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
        if (_.attributeName === zr) {
          l = null;
          continue;
        }
      } else if (!_b(_.addedNodes) && !wb(_.removedNodes)) continue;
      c();
      return;
    }
  }
  function h(y) {
    const w = Fe(e.value), _ = y.querySelectorAll(op), b = [];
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
    for (let w = 0; w < o.length; w++) bb(o[w]) && y.push(n[w]);
    return y;
  }
  function v(y = !1) {
    const w = t.value;
    if (!w)
      return s && u(), [];
    const _ = e.value.size, b = Cb(w);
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
        attributeFilter: [$a, zr]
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
function lp() {
  const e = q(/* @__PURE__ */ new Map()), t = q(), n = xb(e, t), o = (c, u = !1) => {
    if (!t.value) return;
    const d = e.value.get(c);
    return d && (u || d.ref.dataset.disabled !== "") ? d : void 0;
  }, l = /* @__PURE__ */ me({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(c, { slots: u, attrs: d }) {
      const { primitiveElement: h, currentElement: p } = no();
      return fe(p, () => {
        t.value = p.value, n.reset();
      }), bt(() => {
        t.value === p.value && (t.value = void 0, n.reset());
      }), () => pt(Gu, {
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
      v !== d && (h(), v && (d = Mi(v), e.value.set(d, {
        ref: v,
        get value() {
          return u();
        }
      }), n.invalidate()));
    }
    Be(p), hn(p), bt(h);
  }
  const a = /* @__PURE__ */ me({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(c, { slots: u, attrs: d }) {
      const { primitiveElement: h, currentElement: p } = no();
      return Bt((v) => {
        if (p.value) {
          const y = Mi(p.value);
          e.value.set(y, {
            ref: p.value,
            value: c.value
          }), n.invalidate(), v(() => {
            e.value.delete(y), n.invalidate();
          });
        }
      }), () => pt(Gu, {
        ...d,
        [$a]: "",
        ref: h
      }, u);
    }
  }), r = I(() => Array.from(e.value.values())), s = I(() => e.value.size);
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
function kb(e) {
  return pn(`${e}CollectionProvider`) ?? lp();
}
function pl(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, o = `${t}CollectionProvider`;
  let l;
  if (n) {
    l = lp(), cl(o, l);
    const { order: d } = l;
    So(d.reset);
  } else l = kb(t);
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
const ac = /* @__PURE__ */ new Set();
var ip = class {
  constructor(e, t) {
    Kt(this, "strong");
    Kt(this, "weak");
    /** The raw current key (single) or key set (multiple). */
    Kt(this, "current");
    /** Tracked by readers that hold no cell. */
    Kt(this, "currentRef");
    Kt(this, "activeRef");
    /** Watches the source on first use (see `createKeyedSelector`). */
    Kt(this, "pending");
    /** `true` while `update` runs, and the source a call made meanwhile asked for. */
    Kt(this, "updating", !1);
    Kt(this, "queued");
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
function Sb(e) {
  return ap(new ip(!1), e);
}
function ap(e, t, n) {
  const o = ko();
  return e.pending = () => {
    let l = !1;
    const i = () => fe(t, (a) => {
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
var rp = class {
  constructor(e) {
    Kt(this, "key");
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
function Eb(e, t) {
  const n = new rp(e);
  return ko() && So(() => n.release()), () => n.key == null && !e.active ? !1 : n.read(t() ?? null);
}
var Ob = /* @__PURE__ */ me({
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
      default: A(() => [re(o.$slots, "default")]),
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
}), js = Ob, Ab = /* @__PURE__ */ me({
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
    return fe(l, (i, a) => {
      if (!o.value) return;
      const r = o.value, s = window.HTMLInputElement.prototype, c = t.checked === void 0 ? "value" : "checked", d = Object.getOwnPropertyDescriptor(s, c).set;
      if (d && i !== a) {
        const h = new Event("input", { bubbles: !0 }), p = new Event("change", { bubbles: !0 });
        d.call(r, i ?? ""), r.dispatchEvent(h), r.dispatchEvent(p);
      }
    }, { flush: "post" }), (i, a) => (C(), K(js, ke({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...i.$attrs
    }, { as: "input" }), null, 16));
  }
}), rc = Ab, Tb = /* @__PURE__ */ me({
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
    return (l, i) => n.value ? (C(), K(rc, ke({ key: e.name }, {
      ...t,
      ...l.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (C(!0), F(pe, { key: 1 }, qe(o.value, (a) => (C(), K(rc, ke({ key: a.name }, { ref_for: !0 }, {
      ...t,
      ...l.$attrs
    }, {
      name: a.name,
      value: a.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), Us = Tb;
function Ti(e, t, n) {
  return e === void 0 ? !1 : Array.isArray(e) ? e.some((o) => Vo(o, t, n)) : Vo(e, t, n);
}
function Vo(e, t, n) {
  return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? (e == null ? void 0 : e[n]) === (t == null ? void 0 : t[n]) : vn(e, t);
}
const Pb = /* @__PURE__ */ new Set([
  "[object Object]",
  "[object Array]",
  "[object Map]",
  "[object Set]"
]);
function Pi(e, t, n) {
  if (e === null || typeof e != "object" || t.has(e)) return !0;
  const o = Object.prototype.toString.call(e);
  if (!Pb.has(o) || n && !fn(e)) return !1;
  if (t.add(e), o === "[object Map]") {
    for (const [i, a] of e) if (!Pi(i, t, n) || !Pi(a, t, n)) return !1;
    return !0;
  }
  const l = o === "[object Object]" ? Object.values(e) : e;
  for (const i of l) if (!Pi(i, t, n)) return !1;
  return !0;
}
function sc(e, t, n) {
  if (e === void 0) return null;
  if (typeof t != "function") {
    if (typeof t == "string") {
      if (typeof e == "string") return n ? `s:${e}` : void 0;
      if (n && e !== null && typeof e == "object" && !fn(e)) return;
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
      return Pi(e, /* @__PURE__ */ new Set(), n) ? `h:${Vr(e)}` : void 0;
    } catch {
      return;
    }
  }
}
var Ib = class {
  constructor(e, t) {
    Kt(this, "selector");
    /** `false` while the model holds a value without an exact key. */
    Kt(this, "keyed");
    if (this.model = e, this.by = t, typeof t == "function" || !vt) return;
    const n = this.selector = new ip(!0);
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
      const o = sc(n, this.by, !0);
      if (o === void 0) return null;
      o !== null && t.add(o);
    }
    return t;
  }
  /** A reader's hold for `isSelected`; `release()` it when the reader unmounts. */
  createHold() {
    return this.selector && new rp(this.selector);
  }
  /** Tracked: whether `value` is (part of) the selection, matched with `by`. */
  isSelected(e, t) {
    const n = this.selector;
    if (!n) return Ti(this.model(), e, this.by);
    if (n.init(), !this.keyed.value)
      return t == null || t.release(), Ti(this.model(), e, this.by);
    if ((t == null ? void 0 : t.key) == null && !n.active) return !1;
    const o = sc(e, this.by, !1);
    return o === null ? (t == null || t.release(), !1) : o === void 0 ? (t == null || t.release(), Ti(this.model(), e, this.by)) : t ? t.read(o) : n.is(o);
  }
};
const Rb = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function $b(e, t) {
  return t !== "rtl" ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
function Fb(e, t, n) {
  const o = $b(e.key, n);
  if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(o)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(o)))
    return Rb[o];
}
const [Fa, Mb] = /* @__PURE__ */ lt("ListboxRoot"), [Db, sp] = /* @__PURE__ */ lt("ListboxHighlightScroll");
var qb = /* @__PURE__ */ me({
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
    const o = e, l = n, { multiple: i, max: a, highlightOnHover: r, loop: s, orientation: c, disabled: u, selectionBehavior: d, dir: h } = en(o), { getItems: p, getItem: v } = pl({ isProvider: !0 }), { handleTypeaheadSearch: y } = fy(), { primitiveElement: w, currentElement: _ } = no(), b = ly(), f = Pa(h), g = Db(null);
    sp({
      suppressHighlightScroll: q(!1),
      onHighlightScrollRequest: () => {
      }
    });
    const E = Ms(_), O = q(), R = q(!1), V = q(!0), x = /* @__PURE__ */ mn(o, "modelValue", l, {
      defaultValue: o.defaultValue ?? (i.value ? [] : void 0),
      passive: o.modelValue === void 0,
      deep: !0
    }), S = new Ib(() => x.value, o.by), T = Ls({ modelValue: () => x.value });
    function $(Y) {
      return !i.value || !a.value || Y.length <= a.value ? !1 : (l("invalid", Y[a.value]), !0);
    }
    function U(Y) {
      if (o.multiple) {
        const ae = Array.isArray(x.value) ? [...x.value] : [], de = ae.findIndex((ye) => Vo(ye, Y, o.by));
        if (o.selectionBehavior === "toggle" && de === -1 && $([...ae, Y])) return !1;
        R.value = !0, o.selectionBehavior === "toggle" ? (de === -1 ? ae.push(Y) : ae.splice(de, 1), x.value = ae) : (x.value = [Y], O.value = Y);
      } else
        R.value = !0, o.selectionBehavior === "toggle" && Vo(x.value, Y, o.by) ? x.value = void 0 : x.value = Y;
      return setTimeout(() => {
        R.value = !1;
      }, 1), !0;
    }
    const J = q(null), X = Sb(() => J.value), H = q(null), j = q(!1), D = q(!1);
    let ne = 0, B;
    const Z = /* @__PURE__ */ Si(), W = /* @__PURE__ */ Si(), $e = /* @__PURE__ */ Si();
    function De() {
      return p().map((Y) => Y.ref);
    }
    function Ae(Y, ae = !0, de) {
      if (!Y) return;
      J.value = Y;
      const ye = (g == null ? void 0 : g.suppressHighlightScroll.value) ?? !1;
      (de ?? V.value) && (ye ? J.value.focus({ preventScroll: !0 }) : J.value.focus()), ye ? g == null || g.onHighlightScrollRequest(ae ? () => {
        const Re = J.value;
        Re != null && Re.isConnected && Re.scrollIntoView({ block: "nearest" });
      } : void 0) : ae && J.value.scrollIntoView({ block: "nearest" });
      const Ee = v(Y);
      l("highlight", Ee);
    }
    function Ke() {
      ne++, B = void 0;
    }
    function Ce(Y) {
      var ct;
      if (ne !== Y) return;
      const ae = B;
      if (!ae || ae.token !== Y) return;
      B = void 0;
      const de = _.value, ye = et(), Ee = !ye || ye === document.body || ye === document.documentElement, Re = !!ae.activeElement && ae.selectedElement.contains(ae.activeElement);
      if (j.value || u.value || !V.value || !(de != null && de.isConnected) || !Ee || !Re || ae.selectedElement.isConnected || J.value && J.value !== ae.selectedElement) return;
      const Ne = p(), je = ae.candidates.findIndex((Ht) => Ht.ref === ae.selectedElement);
      if (je === -1) return;
      (H.value === ae.selectedElement || !((ct = H.value) != null && ct.isConnected)) && (H.value = null);
      const ht = (Ht) => {
        const wt = Ne.find((le) => Vo(le.value, Ht.value, o.by));
        return wt != null && wt.ref.isConnected ? wt : void 0;
      }, Ut = [...ae.candidates.slice(je + 1), ...ae.candidates.slice(0, je).reverse()];
      let Ze;
      for (const Ht of Ut) {
        const wt = ht(Ht);
        if (wt) {
          Ze = wt;
          break;
        }
      }
      Ze && Ae(Ze.ref);
    }
    function be(Y, ae) {
      const de = ++ne;
      B = void 0;
      const ye = et(), Ee = !!ye && Y.contains(ye), Re = Ee && !j.value && !u.value && V.value && (Y != null && Y.isConnected) ? p(!0) : [], Ne = Ee && Re.some((ht) => ht.ref === Y) ? {
        token: de,
        selectedElement: Y,
        candidates: Re.map((ht) => ({
          ref: ht.ref,
          value: ht.value
        })),
        activeElement: ye
      } : void 0;
      if (!ae()) {
        ne === de && (B = void 0, Ae(Y));
        return;
      }
      if (ne !== de) return;
      const je = et() !== ye;
      je || Ae(Y), Ne && !je && ne === de && (B = Ne, ze(() => Ce(de)));
    }
    function Ie(Y, ae = {}) {
      const de = ae.focus === !1 ? !1 : void 0;
      if (j.value) $e.trigger({
        value: Y,
        focus: de
      });
      else {
        const ye = p().find((Ee) => Vo(Ee.value, Y, o.by));
        ye && Ae(ye.ref, !0, de);
      }
    }
    function ot(Y) {
      if (J.value && J.value.isConnected) {
        if (Y.ctrlKey || Y.metaKey || Y.altKey) return;
        Y.preventDefault(), Y.stopPropagation(), D.value || J.value.click();
      }
    }
    function We(Y) {
      if (V.value) {
        if (R.value = !0, j.value) W.trigger(Y);
        else {
          const ae = Y.altKey || Y.ctrlKey || Y.metaKey;
          if (ae && Y.key === "a" && i.value) {
            const de = p(), ye = de.map((Re) => Re.value);
            Y.preventDefault(), $(ye) || (x.value = [...ye]);
            const Ee = de.at(-1);
            Ee && Ae(Ee.ref);
          } else if (!ae && Y.key.length === 1) {
            const de = y(Y.key, p());
            de && Ae(de);
          }
        }
        setTimeout(() => {
          R.value = !1;
        }, 1);
      }
    }
    function Ue() {
      D.value = !0;
    }
    function k() {
      ze(() => {
        D.value = !1;
      });
    }
    function P() {
      ze(() => {
        const Y = new KeyboardEvent("keydown", { key: "PageUp" });
        ve(Y);
      });
    }
    function z(Y) {
      Ke();
      const ae = J.value;
      ae != null && ae.isConnected && (H.value = ae), J.value = null, l("leave", Y);
    }
    async function oe(Y) {
      const ae = Y.relatedTarget || Y.target;
      await ze();
      const de = _.value;
      J.value && de && !de.contains(ae) && !de.contains(et()) && z(Y);
    }
    function Q(Y) {
      var de, ye;
      Ke();
      const ae = new CustomEvent("listbox.entryFocus", {
        bubbles: !1,
        cancelable: !0
      });
      if ((de = Y.currentTarget) == null || de.dispatchEvent(ae), l("entryFocus", ae), !ae.defaultPrevented)
        if (H.value) Ae(H.value);
        else {
          const Ee = (ye = De()) == null ? void 0 : ye[0];
          Ae(Ee);
        }
    }
    function ie(Y) {
      const ae = p(!0).map((Re) => Re.ref), de = Y === "next" ? ae.at(-1) : ae[0];
      if (!de) return !1;
      const ye = Number(de.getAttribute("aria-posinset")), Ee = Number(de.getAttribute("aria-setsize"));
      return Y === "next" ? ye === Ee : ye === 1;
    }
    function ve(Y) {
      const ae = Fb(Y, c.value, f.value);
      if (!ae) return;
      let de = De();
      if (J.value) {
        if (ae === "last") de.reverse();
        else if (ae === "prev" || ae === "next") {
          ae === "prev" && de.reverse();
          const ye = de.indexOf(J.value), Ee = s.value && ye === de.length - 1;
          if (Ee && j.value) {
            if (ie(ae)) {
              const Re = ae === "next" ? b.HOME : b.END;
              return W.trigger(new KeyboardEvent("keydown", {
                key: Re,
                shiftKey: Y.shiftKey
              }));
            }
            de = [];
          } else de = Ee ? de.slice(0, 1) : de.slice(ye + 1);
        }
        ce(Y, de[0]);
      }
      if (de.length) {
        const ye = !J.value && ae === "prev" ? de.length - 1 : 0;
        Ae(de[ye]);
      }
      if (j.value) return W.trigger(Y);
    }
    function ce(Y, ae) {
      var ye, Ee, Re;
      if (!(j.value || o.selectionBehavior !== "replace" || !i.value || !Array.isArray(x.value) || (Y.altKey || Y.ctrlKey || Y.metaKey) && !Y.shiftKey) && Y.shiftKey) {
        const Ne = p().filter((Ut) => Ut.ref.dataset.disabled !== "");
        let je = (ye = Ne.find((Ut) => Ut.ref === ae)) == null ? void 0 : ye.value;
        if (Y.key === b.END ? je = (Ee = Ne.at(-1)) == null ? void 0 : Ee.value : Y.key === b.HOME && (je = (Re = Ne[0]) == null ? void 0 : Re.value), je === void 0 || O.value === void 0) return;
        const ht = og(Ne.map((Ut) => Ut.value), O.value, je);
        $(ht) || (x.value = ht);
      }
    }
    function ue(Y, ae = !0) {
      return se(Y, ae, !1);
    }
    async function se(Y, ae, de, ye) {
      if (vt && (await ze(), !(ye != null && ye())))
        if (j.value) Z.trigger({
          event: Y,
          scroll: ae,
          keepFocus: de,
          isStale: ye
        });
        else {
          const Ee = De(), Re = Ee.find((je) => je.dataset.state === "checked"), Ne = ae ? void 0 : !1;
          Re ? Ae(Re, ae, Ne) : Ee.length && Ae(Ee[0], ae, Ne);
        }
    }
    let xe = !1, ge = 0;
    fe(x, () => {
      var Y;
      if (!R.value) {
        const ae = xe;
        xe = !0;
        const de = ae && !!o.keepFocusOnValueChange && !((Y = _.value) != null && Y.contains(et())), ye = o.keepFocusOnValueChange ? ++ge : void 0, Ee = ye === void 0 ? void 0 : () => ye !== ge;
        ze(() => {
          Ee != null && Ee() || se(void 0, ae && !de, de, Ee);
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
    const _e = Mb({
      modelValue: x,
      onValueChange: U,
      onSelection: be,
      multiple: i,
      max: a,
      exceedsMax: $,
      orientation: c,
      dir: f,
      disabled: u,
      highlightOnHover: r,
      loop: s,
      highlightedElement: J,
      highlight: X,
      selection: S,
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
      onKeydownTypeAhead: We,
      onCompositionStart: Ue,
      onCompositionEnd: k,
      highlightFirstItem: P
    });
    return Ao("listbox", _e, o, _), (Y, ae) => (C(), K(m(Te), {
      ref_key: "primitiveElement",
      ref: w,
      as: e.as,
      "as-child": e.asChild,
      dir: m(f),
      "data-disabled": m(u) ? "" : void 0,
      onPointerleave: z,
      onFocusout: oe
    }, {
      default: A(() => [re(Y.$slots, "default", gn(yn(m(T)()))), m(E) && e.name ? (C(), K(m(Us), {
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
}), Vb = qb, Lb = /* @__PURE__ */ me({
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
    const { CollectionSlot: t } = pl(), n = Fa(), o = Ef(!1, 10), l = I(() => n.focusable.value && !n.highlightedElement.value ? "0" : "-1");
    return (i, a) => (C(), K(m(t), null, {
      default: A(() => [L(m(Te), {
        role: "listbox",
        as: e.as,
        "as-child": e.asChild,
        tabindex: l.value,
        "aria-orientation": m(n).orientation.value,
        "aria-multiselectable": !!m(n).multiple.value,
        "data-orientation": m(n).orientation.value,
        onMousedown: a[0] || (a[0] = Ge((r) => o.value = !0, ["left"])),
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
        default: A(() => [re(i.$slots, "default")]),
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
}), Nb = Lb, Bb = /* @__PURE__ */ me({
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
    const n = e, l = /* @__PURE__ */ mn(n, "modelValue", t, {
      defaultValue: "",
      passive: n.modelValue === void 0
    }), i = Fa(), { primitiveElement: a, currentElement: r } = no(), s = I(() => n.disabled || i.disabled.value || !1), c = q();
    Es(() => {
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
    const { isComposing: u, shouldDeferInput: d, handleCompositionStart: h, handleCompositionUpdate: p, handleCompositionEnd: v } = Ff((f) => {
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
      default: A(() => [re(f.$slots, "default", { modelValue: m(l) })]),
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
}), jb = Bb;
const [zk, Ub] = /* @__PURE__ */ lt("ListboxGroup");
var Hb = /* @__PURE__ */ me({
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
    const t = e, n = Ub({ id: rn(void 0, "reka-listbox-group") });
    return (o, l) => (C(), K(m(Te), ke({ role: "group" }, t, { "aria-labelledby": m(n).id }), {
      default: A(() => [re(o.$slots, "default")]),
      _: 3
    }, 16, ["aria-labelledby"]));
  }
}), Kb = Hb;
const zb = "listbox.select", [Wb, Gb] = /* @__PURE__ */ lt("ListboxItem");
var Yb = /* @__PURE__ */ me({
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
    const n = e, o = t, l = rn(void 0, "reka-listbox-item"), { CollectionItem: i } = pl(), { forwardRef: a, currentElement: r } = Pe(), s = Fa();
    qs(s, n, r);
    const c = I(s.highlight ? Eb(s.highlight, () => r.value) : () => r.value != null && r.value === s.highlightedElement.value), u = s.selection, d = u == null ? void 0 : u.createHold();
    d && So(() => d.release());
    const h = I(() => u ? u.isSelected(n.value, d) : Ti(s.modelValue.value, n.value, s.by)), p = I(() => s.disabled.value || n.disabled);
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
      Rs(zb, v, _);
    }
    return Gb({ isSelected: h }), (w, _) => (C(), K(m(i), { value: e.value }, {
      default: A(() => [Aa([
        c.value,
        h.value,
        p.value,
        m(s).focusable.value,
        ...Object.entries(w.$attrs).flat()
      ], () => L(m(Te), ke({ id: m(l) }, w.$attrs, {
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
        onKeydown: ut(Ge(y, ["prevent"]), ["space"]),
        onPointermove: _[0] || (_[0] = () => {
          m(s).highlightedElement.value !== m(r) && m(s).highlightOnHover.value && m(s).changeHighlight(m(r), !1, !1);
        })
      }), {
        default: A(() => [re(w.$slots, "default", { selected: h.value })]),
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
}), Xb = Yb, Jb = /* @__PURE__ */ me({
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
    const { forwardRef: t } = Pe(), n = Wb();
    return (o, l) => (C(), K(m(To), { present: e.forceMount || m(n).isSelected.value }, {
      default: A(() => [L(m(Te), {
        ref: m(t),
        "aria-hidden": "true",
        "data-state": m(n).isSelected.value ? "checked" : "unchecked",
        as: e.as,
        "as-child": e.asChild
      }, {
        default: A(() => [re(o.$slots, "default")]),
        _: 3
      }, 8, [
        "data-state",
        "as",
        "as-child"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), Zb = Jb;
const up = /* @__PURE__ */ lt("PopperRoot"), uc = /* @__PURE__ */ new Map();
function cp(e) {
  let t = uc.get(e);
  return t || (t = /* @__PURE__ */ lt(`PopperRoot (${e})`), uc.set(e, t)), t;
}
function dp(e) {
  return (e ? cp(e) : up)[0]();
}
function Qb(e, t) {
  up[1](e), t && cp(t)[1](e);
}
var e0 = /* @__PURE__ */ me({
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
    const t = e, { forwardRef: n, currentElement: o } = Pe(), l = dp(t.scope);
    return Sa(() => {
      l.onAnchorChange(t.reference ?? o.value);
    }), (i, a) => (C(), K(m(Te), {
      ref: m(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: A(() => [re(i.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), t0 = e0;
const [Wk, n0] = /* @__PURE__ */ lt("PopperContent");
function o0(e) {
  return e !== null;
}
function l0(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var _, b, f;
      const { placement: n, rects: o, middlewareData: l } = t, a = ((_ = l.arrow) == null ? void 0 : _.centerOffset) !== 0, r = a ? 0 : e.arrowWidth, s = a ? 0 : e.arrowHeight, [c, u] = Wr(n), d = {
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
function Wr(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const i0 = ["top", "right", "bottom", "left"], _o = Math.min, Jn = Math.max, ta = Math.round, vi = Math.floor, Zn = (e) => ({
  x: e,
  y: e
}), a0 = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Hs(e, t, n) {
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
function Ks(e) {
  return e === "x" ? "y" : "x";
}
function na(e) {
  return e === "y" ? "height" : "width";
}
function nn(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function zs(e) {
  return Ks(nn(e));
}
function r0(e, t, n) {
  n === void 0 && (n = !1);
  const o = vl(e), l = zs(e), i = na(l);
  let a = l === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (a = oa(a)), [a, oa(a)];
}
function s0(e) {
  const t = oa(e);
  return [Gr(e), t, Gr(t)];
}
function Gr(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function u0(e, t, n) {
  return nn(e) === "y" ? t !== !!n ? ["left", "right"] : ["right", "left"] : t ? ["top", "bottom"] : ["bottom", "top"];
}
function c0(e, t, n, o) {
  const l = vl(e);
  let i = u0(e, n === "start", o);
  return l && (i = i.map((a) => a + "-" + l), t && (i = i.concat(i.map(Gr)))), i;
}
function oa(e) {
  const t = wo(e);
  return a0[t] + e.slice(t.length);
}
function d0(e) {
  var t, n, o, l;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (l = e.left) != null ? l : 0
  };
}
function fp(e) {
  return typeof e != "number" ? d0(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function la(e) {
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
function cc(e, t, n) {
  let {
    reference: o,
    floating: l
  } = e;
  const i = nn(t), a = zs(t), r = na(i), s = na(a), c = wo(t), u = vl(t), d = o[s] / 2 - l[s] / 2;
  return {
    [i]: c === "top" || c === "left" ? o[i] - l[r] : o[i] + o[r],
    [a]: o[a] + o[s] / 2 - l[s] / 2 + (u ? d * (u === "end" ? 1 : -1) * (n && i === "y" ? -1 : 1) : 0)
  };
}
async function f0(e, t) {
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
  } = Mn(t, e), v = fp(p), w = r[h ? d === "floating" ? "reference" : "floating" : d], _ = la(await i.getClippingRect({
    element: (n = await (i.isElement == null ? void 0 : i.isElement(w))) == null || n ? w : w.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(r.floating)),
    boundary: c,
    rootBoundary: u,
    strategy: s
  })), b = d === "floating" ? {
    x: o,
    y: l,
    width: a.floating.width,
    height: a.floating.height
  } : a.reference, f = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(r.floating)), g = la(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: r,
    rect: b,
    offsetParent: f,
    strategy: s
  }) : b), E = b.width ? g.width / b.width : 0, O = b.height ? g.height / b.height : 0, R = await (i.isElement == null ? void 0 : i.isElement(f)) && await (i.getScale == null ? void 0 : i.getScale(f)) || {
    x: E || O || 1,
    y: O || E || 1
  };
  return {
    top: (_.top - g.top + v.top) / R.y,
    bottom: (g.bottom - _.bottom + v.bottom) / R.y,
    left: (_.left - g.left + v.left) / R.x,
    right: (g.right - _.right + v.right) / R.x
  };
}
const p0 = 50, v0 = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: l = "absolute",
    middleware: i = [],
    platform: a
  } = n, r = a.detectOverflow ? a : {
    ...a,
    detectOverflow: f0
  }, s = await (a.isRTL == null ? void 0 : a.isRTL(t));
  let c = await a.getElementRects({
    reference: e,
    floating: t,
    strategy: l
  }), {
    x: u,
    y: d
  } = cc(c, o, s), h = o, p = 0;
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
      data: E,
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
      ...E
    }, O && p < p0 && (p++, typeof O == "object" && (O.placement && (h = O.placement), O.rects && (c = O.rects === !0 ? await a.getElementRects({
      reference: e,
      floating: t,
      strategy: l
    }) : O.rects), {
      x: u,
      y: d
    } = cc(c, h, s)), y = -1);
  }
  return {
    x: u,
    y: d,
    placement: h,
    strategy: l,
    middlewareData: v
  };
}, h0 = (e) => ({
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
    const c = fp(s), u = zs(n), d = na(u), h = await l.getDimensions(r), p = u === "y", v = p ? "top" : "left", y = p ? "bottom" : "right", w = p ? "clientHeight" : "clientWidth", _ = o.reference[d] + o.reference[u] - t[u] - o.floating[d], b = t[u] - o.reference[u], f = await (l.getOffsetParent == null ? void 0 : l.getOffsetParent(r));
    let g = f ? f[w] : 0;
    (!g || !await (l.isElement == null ? void 0 : l.isElement(f))) && (g = i.floating[w] || o.floating[d]);
    const E = _ / 2 - b / 2, O = g / 2 - h[d] / 2 - 1, R = _o(c[v], O), V = _o(c[y], O), x = g - h[d] - V, S = g / 2 - h[d] / 2 + E, T = Hs(R, S, x), $ = !a.arrow && vl(n) != null && S !== T && o.reference[d] / 2 - (S < R ? R : V) - h[d] / 2 < 0, U = $ ? S < R ? S - R : S - x : 0;
    return {
      [u]: t[u] + U,
      data: {
        [u]: T,
        centerOffset: S - T - U,
        ...$ && {
          alignmentOffset: U
        }
      },
      reset: $
    };
  }
}), m0 = function(e) {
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
      const _ = wo(l), b = nn(r), f = wo(r) === r, g = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), E = h || (f || !y ? [oa(r)] : s0(r)), O = v !== "none";
      !h && O && E.push(...c0(r, y, v, g));
      const R = [r, ...E], V = await s.detectOverflow(t, w), x = [];
      let S = ((o = i.flip) == null ? void 0 : o.overflows) || [];
      if (u && x.push(V[_]), d) {
        const J = r0(l, a, g);
        x.push(V[J[0]], V[J[1]]);
      }
      if (S = [...S, {
        placement: l,
        overflows: x
      }], !x.every((J) => J <= 0)) {
        var T, $;
        const J = (((T = i.flip) == null ? void 0 : T.index) || 0) + 1, X = R[J];
        if (X && (!(d === "alignment" ? b !== nn(X) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        S.every((D) => nn(D.placement) === b ? D.overflows[0] > 0 : !0)))
          return {
            data: {
              index: J,
              overflows: S
            },
            reset: {
              placement: X
            }
          };
        let H = ($ = S.filter((j) => j.overflows[0] <= 0).sort((j, D) => j.overflows[1] - D.overflows[1])[0]) == null ? void 0 : $.placement;
        if (!H)
          if (p === "bestFit") {
            var U;
            H = (U = S.filter((j) => {
              const D = nn(j.placement);
              return !O || D === b || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              D === "y";
            }).map((j) => [j.placement, j.overflows.reduce((D, ne) => D + (ne > 0 ? ne : 0), 0)]).sort((j, D) => j[1] - D[1])[0]) == null ? void 0 : U[0];
          } else p === "initialPlacement" && (H = r);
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
function g0(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function y0(e) {
  return i0.some((t) => e[t] >= 0);
}
const b0 = function(e) {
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
      }), s = g0(r, a ? n.floating : n.reference);
      return {
        data: {
          [l + "Offsets"]: s,
          [l]: y0(s)
        }
      };
    }
  };
}, pp = /* @__PURE__ */ new Set(["left", "top"]);
async function _0(e, t) {
  const {
    placement: n,
    platform: o,
    elements: l
  } = e, i = await (o.isRTL == null ? void 0 : o.isRTL(l.floating)), a = wo(n), r = vl(n), s = nn(n) === "y", c = pp.has(a) ? -1 : 1, u = i && s ? -1 : 1, d = Mn(t, e);
  let h, p = 0, v;
  return typeof d == "number" ? h = d : (h = d.mainAxis || 0, p = d.crossAxis || 0, v = d.alignmentAxis), r && typeof v == "number" && (p = r === "end" ? v * -1 : v), s ? {
    x: p * u,
    y: h * c
  } : {
    x: h * c,
    y: p * u
  };
}
const w0 = function(e) {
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
      } = t, s = await _0(t, e);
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
}, C0 = function(e) {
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
      } = Mn(e, t), u = await i.detectOverflow(t, c), d = nn(l), h = Ks(d);
      let p = t[h], v = t[d];
      const y = (_, b) => Hs(b + u[_ === "y" ? "top" : "left"], b, b - u[_ === "y" ? "bottom" : "right"]);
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
}, x0 = function(e) {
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
      } = Mn(e, t), s = nn(n), c = Ks(s);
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
        const w = c === "y" ? "width" : "height", _ = pp.has(wo(n)), b = ((y = l.offset) == null ? void 0 : y[s]) || 0, f = o.reference[s] - o.floating[w] + (_ ? b : v), g = o.reference[s] + o.reference[w] + (_ ? -v : b);
        d < f ? d = f : d > g && (d = g);
      }
      return {
        [c]: u,
        [s]: d
      };
    }
  };
}, k0 = function(e) {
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
      } = Mn(e, t), s = await l.detectOverflow(t, r), c = wo(n), u = vl(n), d = nn(n) === "y", {
        width: h,
        height: p
      } = o.floating;
      let v, y;
      d ? (v = c, y = u === (await (l.isRTL == null ? void 0 : l.isRTL(i.floating)) ? "start" : "end") ? "left" : "right") : (y = c, v = u === "end" ? "top" : "bottom");
      const w = p - s.top - s.bottom, _ = h - s.left - s.right, b = _o(p - s[v], w), f = _o(h - s[y], _), g = t.middlewareData.shift, E = !g;
      let O = b, R = f;
      g != null && g.enabled.x && (R = _), g != null && g.enabled.y && (O = w), E && !u && (d ? R = h - 2 * Jn(s.left, s.right) : O = p - 2 * Jn(s.top, s.bottom)), await a({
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
function Ma() {
  return typeof window < "u";
}
function hl(e) {
  return Ws(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Vt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function bn(e) {
  var t;
  return (t = (Ws(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function Ws(e) {
  return Ma() ? e instanceof Node || e instanceof Vt(e).Node : !1;
}
function Qt(e) {
  return Ma() ? e instanceof Element || e instanceof Vt(e).Element : !1;
}
function oo(e) {
  return Ma() ? e instanceof HTMLElement || e instanceof Vt(e).HTMLElement : !1;
}
function dc(e) {
  return !Ma() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Vt(e).ShadowRoot;
}
function Da(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: l
  } = sn(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && l !== "inline" && l !== "contents";
}
function S0(e) {
  return /^(table|td|th)$/.test(hl(e));
}
const sr = [":popover-open", ":modal"];
function qa(e) {
  if (typeof e.matches != "function")
    return !1;
  for (let t = 0; t < sr.length; )
    try {
      if (e.matches(sr[t]))
        return !0;
      t++;
    } catch {
      sr.splice(t, 1);
    }
  return !1;
}
const E0 = /transform|translate|scale|rotate|perspective|filter/, O0 = /paint|layout|strict|content/, so = (e) => !!e && e !== "none";
let ur;
function Gs(e) {
  const t = Qt(e) ? sn(e) : e;
  return so(t.transform) || so(t.translate) || so(t.scale) || so(t.rotate) || so(t.perspective) || !Ys() && (so(t.backdropFilter) || so(t.filter)) || E0.test(t.willChange || "") || O0.test(t.contain || "");
}
function A0(e) {
  let t = Co(e);
  for (; oo(t) && !ol(t); ) {
    if (Gs(t))
      return t;
    if (qa(t))
      return null;
    t = Co(t);
  }
  return null;
}
function Ys() {
  return ur == null && (ur = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), ur;
}
function ol(e) {
  return /^(html|body|#document)$/.test(hl(e));
}
function sn(e) {
  return Vt(e).getComputedStyle(e);
}
function Xs(e) {
  return Qt(e) ? {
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
    dc(e) && e.host || // Fallback.
    bn(e)
  );
  return dc(t) ? t.host : t;
}
function vp(e) {
  const t = Co(e);
  return ol(t) ? (e.ownerDocument || e).body || bn(e) : oo(t) && Da(t) ? t : vp(t);
}
function ll(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const l = vp(e), i = l === ((o = e.ownerDocument) == null ? void 0 : o.body) || l === bn(e), a = Vt(l);
  if (i) {
    const r = Yr(a);
    return t.concat(
      a,
      a.visualViewport || [],
      // A template content document has neither a body nor a document element.
      l && Da(l) ? l : [],
      r && n ? ll(r) : []
    );
  } else
    return t.concat(l, ll(l, [], n));
}
function Yr(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function hp(e) {
  const t = sn(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const l = oo(e), i = l ? e.offsetWidth : n, a = l ? e.offsetHeight : o, r = ta(n) !== i || ta(o) !== a;
  return r && (n = i, o = a), {
    width: n,
    height: o,
    $: r
  };
}
function Js(e) {
  return Qt(e) ? e : e.contextElement;
}
function jl(e) {
  const t = Js(e);
  if (!oo(t))
    return Zn(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: l,
    $: i
  } = hp(t), a = (i ? ta(n.width) : n.width) / o, r = (i ? ta(n.height) : n.height) / l;
  return {
    x: a && Number.isFinite(a) ? a : 1,
    y: r && Number.isFinite(r) ? r : 1
  };
}
const T0 = /* @__PURE__ */ Zn(0);
function mp(e) {
  const t = Vt(e);
  return !Ys() || !t.visualViewport ? T0 : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function P0(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === Vt(e);
}
function Ul(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const l = e.getBoundingClientRect(), i = Js(e), a = t && (!o || Qt(o)) ? jl(o || e) : Zn(1), r = P0(i, n, o) ? mp(i) : Zn(0);
  let s = (l.left + r.x) / a.x, c = (l.top + r.y) / a.y, u = l.width / a.x, d = l.height / a.y;
  if (i && o) {
    const h = Vt(i), p = Qt(o) ? Vt(o) : o;
    let v = h, y = Yr(v);
    for (; y && p !== v; ) {
      const w = jl(y), _ = y.getBoundingClientRect(), b = sn(y), f = _.left + (y.clientLeft + parseFloat(b.paddingLeft)) * w.x, g = _.top + (y.clientTop + parseFloat(b.paddingTop)) * w.y;
      s *= w.x, c *= w.y, u *= w.x, d *= w.y, s += f, c += g, v = Vt(y), y = Yr(v);
    }
  }
  return la({
    width: u,
    height: d,
    x: s,
    y: c
  });
}
function ia(e) {
  return e.currentCSSZoom || 1;
}
function Va(e, t) {
  return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function gp(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - Va(e, n), l = n.top + t.scrollTop;
  return {
    x: o,
    y: l
  };
}
function I0(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: l
  } = e;
  const i = l === "fixed", a = bn(o);
  if (o === a)
    return n;
  let r = {
    scrollLeft: 0,
    scrollTop: 0
  }, s = Zn(1), c = 0, u = 0;
  const d = oo(o);
  if ((d || !i) && ((hl(o) !== "body" || Da(a)) && (r = Xs(o)), d)) {
    const p = Ul(o);
    s = jl(o), c = p.x + o.clientLeft * s.x, u = p.y + o.clientTop * s.y;
  }
  const h = !d && !i ? gp(a, r) : Zn(0);
  return !Qt(o) && t && (s = Zn(ia(t.floating))), {
    width: n.width * s.x,
    height: n.height * s.y,
    x: n.x * s.x - r.scrollLeft * (d ? s.x : 1) + c + h.x,
    y: n.y * s.y - r.scrollTop * (d ? s.y : 1) + u + h.y
  };
}
function R0(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function $0(e) {
  const t = Xs(e), n = e.ownerDocument.body || e, o = Jn(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), l = Jn(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let i = -t.scrollLeft + Va(e);
  const a = -t.scrollTop;
  return sn(n).direction === "rtl" && (i += Jn(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: l,
    x: i,
    y: a
  };
}
const F0 = 25;
function M0(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", l = Vt(e), i = bn(e), a = l.visualViewport;
  let r = i.clientWidth, s = i.clientHeight, c = 0, u = 0;
  if (a) {
    const v = !Ys() || t === "fixed";
    o ? v || (c = -a.offsetLeft, u = -a.offsetTop) : (r = a.width, s = a.height, v && (c = a.offsetLeft, u = a.offsetTop));
  }
  const d = i.getBoundingClientRect(), h = Va(i, d), p = l.document.compatMode === "BackCompat" ? r - i.clientWidth : i.clientWidth - i.offsetWidth * ia(i);
  if (h <= 0 && p > 0 && p / ia(i.ownerDocument.body || i) <= F0) {
    const v = sn(i).scrollbarGutter;
    v && v !== "auto" && (r -= p);
  }
  return {
    width: r,
    height: s,
    x: c,
    y: u
  };
}
function D0(e, t) {
  const n = Ul(e, !0, t === "fixed"), o = n.top + e.clientTop, l = n.left + e.clientLeft, i = jl(e), a = e.clientWidth * i.x, r = e.clientHeight * i.y, s = l * i.x, c = o * i.y;
  return {
    width: a,
    height: r,
    x: s,
    y: c
  };
}
function fc(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = M0(e, n, t);
  else if (t === "document")
    o = $0(bn(e));
  else if (Qt(t))
    o = D0(t, n);
  else {
    const l = mp(e);
    o = {
      x: t.x - l.x,
      y: t.y - l.y,
      width: t.width,
      height: t.height
    };
  }
  return la(o);
}
function q0(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = ll(e, [], !1).filter((r) => Qt(r) && !ol(r)), l = null;
  const i = sn(e).position === "fixed";
  let a = i ? Co(e) : e;
  for (; Qt(a) && !ol(a); ) {
    const r = sn(a), s = Gs(a), c = l ? l.position : i ? "fixed" : "";
    if (!s && (c === "fixed" || c === "absolute" && r.position === "static") ? o = o.filter((d) => d !== a) : l = r, qa(a)) {
      const d = ll(a, [], !1);
      o = o.filter((h) => !d.includes(h));
      break;
    }
    a = Co(a);
  }
  return t.set(e, o), o;
}
function V0(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: l
  } = e;
  const a = [...n === "clippingAncestors" ? qa(t) ? [] : q0(t, this._c) : [].concat(n), o], r = fc(t, a[0], l);
  let s = r.top, c = r.right, u = r.bottom, d = r.left;
  for (let h = 1; h < a.length; h++) {
    const p = fc(t, a[h], l);
    s = Jn(p.top, s), c = _o(p.right, c), u = _o(p.bottom, u), d = Jn(p.left, d);
  }
  return {
    width: c - d,
    height: u - s,
    x: d,
    y: s
  };
}
function L0(e) {
  const {
    width: t,
    height: n
  } = hp(e);
  return {
    width: t,
    height: n
  };
}
function N0(e, t, n, o) {
  const l = oo(t), i = bn(t), a = n === "fixed", r = Ul(e, !0, a, t);
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  }, c = 0, u = 0;
  if ((l || !a) && ((hl(t) !== "body" || Da(i)) && (s = Xs(t)), l)) {
    const p = Ul(t, !0, a, t);
    c = p.x + t.clientLeft, u = p.y + t.clientTop;
  }
  l || (c = Va(i));
  const d = !l && !a ? gp(i, s) : Zn(0), h = Qt(t) ? 1 : ia(o);
  return {
    x: (r.left + s.scrollLeft - c - d.x) / h,
    y: (r.top + s.scrollTop - u - d.y) / h,
    width: r.width / h,
    height: r.height / h
  };
}
function cr(e) {
  return sn(e).position === "static";
}
function pc(e, t) {
  if (!oo(e) || sn(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return bn(e) === n && (n = n.ownerDocument.body), n;
}
function yp(e, t) {
  const n = Vt(e);
  if (qa(e))
    return n;
  if (!oo(e)) {
    let l = Co(e);
    for (; l && !ol(l); ) {
      if (Qt(l) && !cr(l))
        return l;
      l = Co(l);
    }
    return n;
  }
  let o = pc(e, t);
  for (; o && S0(o) && cr(o); )
    o = pc(o, t);
  return o && ol(o) && cr(o) && !Gs(o) ? n : o || A0(e) || n;
}
const B0 = async function(e) {
  const t = this.getOffsetParent || yp, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: N0(e.reference, await t(e.floating), e.strategy, e.floating),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function j0(e) {
  return sn(e).direction === "rtl";
}
const U0 = {
  convertOffsetParentRelativeRectToViewportRelativeRect: I0,
  getDocumentElement: bn,
  getClippingRect: V0,
  getOffsetParent: yp,
  getElementRects: B0,
  getClientRects: R0,
  getDimensions: L0,
  getScale: jl,
  isElement: Qt,
  isRTL: j0
};
function bp(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function H0(e, t, n) {
  let o = null, l;
  const i = bn(e);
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
    const _ = vi(v), b = vi(i.clientWidth - (p + y)), f = vi(i.clientHeight - (v + w)), g = vi(p), O = {
      rootMargin: -_ + "px " + -b + "px " + -f + "px " + -g + "px",
      threshold: Hs(0, d, 1) || 1
    };
    let R = !0;
    function V(x) {
      const S = x[0].intersectionRatio;
      if (!bp(h, e.getBoundingClientRect()))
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
  const s = Vt(e), c = () => r(n);
  return s.addEventListener("resize", c), r(!0), () => {
    s.removeEventListener("resize", c), a();
  };
}
function K0(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: l = !0,
    ancestorResize: i = !0,
    elementResize: a = typeof ResizeObserver == "function",
    layoutShift: r = typeof IntersectionObserver == "function",
    animationFrame: s = !1
  } = o, c = Js(e), u = l || i ? [...c ? ll(c) : [], ...t ? ll(t) : []] : [];
  u.forEach((E) => {
    l && E.addEventListener("scroll", n), i && E.addEventListener("resize", n);
  });
  const d = c && r ? H0(c, n, i) : null;
  let h = -1, p = null, v = -1, y = -1, w = !1;
  a && (p = new ResizeObserver((E) => {
    let O = !1, R = !1;
    E.forEach((V) => {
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
        width: T,
        height: $
      } = S;
      (T !== v || $ !== y) && (O = !0), v = T, y = $;
    }), O && (p && t && (p.unobserve(t), cancelAnimationFrame(h), h = requestAnimationFrame(() => {
      var V;
      (V = p) == null || V.observe(t);
    }), w = R), n());
  }), c && !s && p.observe(c), t && p.observe(t));
  let _, b = null, f = !1;
  s && g();
  function g() {
    const E = Ul(e);
    b && !bp(b, E) && n(), b = E, f || (_ = requestAnimationFrame(g));
  }
  return n(), () => {
    var E;
    u.forEach((O) => {
      l && O.removeEventListener("scroll", n), i && O.removeEventListener("resize", n);
    }), d == null || d(), (E = p) == null || E.disconnect(), p = null, s && (f = !0, cancelAnimationFrame(_));
  };
}
const z0 = w0, W0 = C0, vc = m0, G0 = k0, Y0 = b0, X0 = h0, J0 = x0, Z0 = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), l = n ?? {}, i = {
    ...U0,
    ...l.platform,
    _c: o
  };
  return v0(e, t, {
    ...l,
    platform: i
  });
};
function Q0(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function Xr(e) {
  if (Q0(e)) {
    const t = e.$el;
    return Ws(t) && hl(t) === "#comment" ? null : t;
  }
  return e;
}
function e_(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = Xr(tt(e.element));
      return n == null ? {} : X0({
        element: n,
        padding: e.padding
      }).fn(t);
    }
  };
}
function _p(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function hc(e, t) {
  const n = _p(e);
  return Math.round(t * n) / n;
}
function t_(e, t, n) {
  n === void 0 && (n = {});
  const o = n.whileElementsMounted, l = I(() => {
    var R;
    return (R = tt(n.open)) != null ? R : !0;
  }), i = I(() => tt(n.middleware)), a = I(() => {
    var R;
    return (R = tt(n.placement)) != null ? R : "bottom";
  }), r = I(() => {
    var R;
    return (R = tt(n.strategy)) != null ? R : "absolute";
  }), s = I(() => {
    var R;
    return (R = tt(n.transform)) != null ? R : !0;
  }), c = I(() => Xr(e.value)), u = I(() => Xr(t.value)), d = q(0), h = q(0), p = q(r.value), v = q(a.value), y = st({}), w = q(!1), _ = I(() => {
    const R = {
      position: p.value,
      left: "0",
      top: "0"
    };
    if (!u.value)
      return R;
    const V = hc(u.value, d.value), x = hc(u.value, h.value);
    return s.value ? {
      ...R,
      transform: "translate(" + V + "px, " + x + "px)",
      ..._p(u.value) >= 1.5 && {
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
    Z0(c.value, u.value, {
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
  function E() {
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
  return fe([i, a, r, l], f, {
    flush: "sync"
  }), fe([c, u], E, {
    flush: "sync"
  }), fe(l, O, {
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
const n_ = ["dir"], o_ = {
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
var l_ = /* @__PURE__ */ me({
  inheritAttrs: !1,
  __name: "PopperContent",
  props: /* @__PURE__ */ xd({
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
    ...o_
  }),
  emits: ["placed"],
  setup(e, { emit: t }) {
    const n = e, o = t, l = dp(n.scope), { forwardRef: i, currentElement: a } = Pe(), r = Pa(I(() => n.dir)), s = q(), c = q(), { width: u, height: d } = sy(c), h = I(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), p = I(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), v = I(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), y = I(() => ({
      padding: p.value,
      boundary: v.value.filter(o0),
      altBoundary: v.value.length > 0
    })), w = I(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip,
      fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
    })), _ = I(() => [
      z0({
        mainAxis: n.sideOffset + d.value,
        alignmentAxis: n.alignOffset
      }),
      n.prioritizePosition && n.avoidCollisions && vc({
        ...y.value,
        ...w.value
      }),
      n.avoidCollisions && W0({
        mainAxis: !0,
        crossAxis: !!n.prioritizePosition,
        limiter: n.sticky === "partial" ? J0() : void 0,
        ...y.value
      }),
      !n.prioritizePosition && n.avoidCollisions && vc({
        ...y.value,
        ...w.value
      }),
      G0({
        ...y.value,
        apply: ({ elements: B, rects: Z, availableWidth: W, availableHeight: $e }) => {
          const { width: De, height: Ae } = Z.reference, Ke = B.floating.style;
          Ke.setProperty("--reka-popper-available-width", `${W}px`), Ke.setProperty("--reka-popper-available-height", `${$e}px`), Ke.setProperty("--reka-popper-anchor-width", `${De}px`), Ke.setProperty("--reka-popper-anchor-height", `${Ae}px`);
        }
      }),
      c.value && e_({
        element: c.value,
        padding: n.arrowPadding
      }),
      l0({
        arrowWidth: u.value,
        arrowHeight: d.value,
        dir: r.value
      }),
      n.hideWhenDetached && Y0({
        strategy: "referenceHidden",
        ...y.value
      })
    ]), b = q(!1);
    Ca(() => b.value = !0), wa(() => b.value = !1);
    const f = I(() => n.present && !b.value ? n.reference ?? l.anchor.value : void 0), { floatingStyles: g, placement: E, isPositioned: O, middlewareData: R } = t_(f, s, {
      strategy: n.positionStrategy,
      placement: h,
      whileElementsMounted: (...B) => K0(...B, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: _
    }), V = I(() => Wr(E.value)[0]), x = I(() => Wr(E.value)[1]);
    Sa(() => {
      O.value && o("placed");
    });
    const S = I(() => {
      var Z;
      const B = ((Z = R.value.arrow) == null ? void 0 : Z.centerOffset) !== 0;
      return n.hideShiftedArrow && B;
    });
    Bt(() => {
      a.value && s.value && (s.value.style.zIndex = window.getComputedStyle(a.value).zIndex);
    });
    const T = I(() => g.value.position), $ = I(() => g.value.left), U = I(() => g.value.top), J = I(() => O.value ? g.value.transform : "translate(0, -200%)"), X = I(() => g.value.willChange), H = I(() => {
      var B, Z;
      return [(B = R.value.transformOrigin) == null ? void 0 : B.x, (Z = R.value.transformOrigin) == null ? void 0 : Z.y].join(" ");
    }), j = I(() => {
      var B;
      return !!((B = R.value.hide) != null && B.referenceHidden);
    }), D = I(() => {
      var B;
      return ((B = R.value.arrow) == null ? void 0 : B.x) ?? 0;
    }), ne = I(() => {
      var B;
      return ((B = R.value.arrow) == null ? void 0 : B.y) ?? 0;
    });
    return n0({
      placedSide: V,
      onArrowChange: (B) => c.value = B,
      arrowX: D,
      arrowY: ne,
      shouldHideArrow: S
    }), (B, Z) => (C(), F("div", {
      ref_key: "floatingRef",
      ref: s,
      "data-reka-popper-content-wrapper": "",
      dir: m(r),
      style: Yt({
        position: T.value,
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
    }, [n.memoDependencies ? Aa([
      n.asChild,
      n.as,
      V.value,
      x.value,
      m(r),
      m(O),
      ...Object.values(B.$attrs),
      ...n.memoDependencies
    ], () => (C(), K(m(Te), ke({
      key: 0,
      ref: m(i)
    }, B.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": V.value,
      "data-align": x.value,
      dir: m(r),
      style: { animation: m(O) ? void 0 : "none" }
    }), {
      default: A(() => [re(B.$slots, "default")]),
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
    }, B.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": V.value,
      "data-align": x.value,
      dir: m(r),
      style: { animation: m(O) ? void 0 : "none" }
    }), {
      default: A(() => [re(B.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ]))], 12, n_));
  }
}), i_ = l_, a_ = /* @__PURE__ */ me({
  inheritAttrs: !1,
  __name: "PopperRoot",
  props: { scope: {
    type: String,
    required: !1
  } },
  setup(e) {
    const t = e, n = q();
    return Qb({
      anchor: n,
      onAnchorChange: (o) => n.value = o
    }, t.scope), (o, l) => re(o.$slots, "default");
  }
}), r_ = a_;
function s_(e) {
  const t = q("inline"), n = q(!1), o = q(), l = I(() => t.value === "popper" && !n.value);
  let i;
  sp({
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
const [Po, u_] = /* @__PURE__ */ lt("ComboboxRoot");
var c_ = /* @__PURE__ */ me({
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
    var De, Ae, Ke;
    const o = e, l = n, { primitiveElement: i, currentElement: a } = no(), { multiple: r, disabled: s, ignoreFilter: c, resetSearchTermOnSelect: u, openOnFocus: d, openOnClick: h, dir: p, resetModelValueOnClear: v, highlightOnHover: y, loop: w, unmountOnHide: _ } = en(o), b = Pa(p), f = /* @__PURE__ */ mn(o, "modelValue", l, {
      defaultValue: o.defaultValue ?? (r.value ? [] : void 0),
      passive: o.modelValue === void 0,
      deep: !0
    }), g = /* @__PURE__ */ mn(o, "open", l, {
      defaultValue: o.defaultOpen,
      passive: o.open === void 0
    }), E = Ls({
      open: () => g.value,
      modelValue: () => f.value
    });
    let O = !1;
    async function R(Ce) {
      var be, Ie;
      O = Ce, g.value = Ce, ne.value = "", Ce ? (await ze(), O = !1, (be = i.value) == null || be.highlightSelected(), x.value = !0, $.value && ((Ie = T.value) == null || Ie.focus())) : (x.value = !1, setTimeout(() => {
        !Ce && o.resetSearchTermOnBlur && V.trigger();
      }, 1));
    }
    const V = /* @__PURE__ */ Si(), x = q(!1), S = q(!1), T = q(), $ = q(!0), U = q(), J = I(() => {
      var Ce;
      return ((Ce = i.value) == null ? void 0 : Ce.highlightedElement) ?? void 0;
    }), X = s_(g);
    fe([g, J], ([Ce], [be]) => {
      const Ie = i.value;
      Ie && (Ce ? !be && !O && !J.value && Ie.getItems().length && Ie.highlightSelected() : J.value && (Ie.highlightedElement = null));
    });
    const H = q(/* @__PURE__ */ new Map()), j = q(/* @__PURE__ */ new Map()), { contains: D } = Ug({ sensitivity: "base" }), ne = q(""), B = I((Ce) => {
      if (!ne.value || o.ignoreFilter || S.value) return {
        count: H.value.size,
        items: (Ce == null ? void 0 : Ce.items) ?? /* @__PURE__ */ new Map(),
        groups: (Ce == null ? void 0 : Ce.groups) ?? new Set(j.value.keys())
      };
      let be = 0;
      const Ie = /* @__PURE__ */ new Map(), ot = /* @__PURE__ */ new Set();
      for (const [We, Ue] of H.value) {
        const k = D(Ue, ne.value);
        Ie.set(We, k ? 1 : 0), k && be++;
      }
      for (const [We, Ue] of j.value) for (const k of Ue) if (Ie.get(k) > 0) {
        ot.add(We);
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
      return r.value ? Array.isArray(Ce) ? Ce : [] : Ce;
    }
    const W = Je();
    Be(() => {
      var Ce, be, Ie;
      W != null && W.exposed && (W.exposed.highlightItem = (Ce = i.value) == null ? void 0 : Ce.highlightItem, W.exposed.highlightFirstItem = (be = i.value) == null ? void 0 : be.highlightFirstItem, W.exposed.highlightSelected = (Ie = i.value) == null ? void 0 : Ie.highlightSelected);
    }), t({
      filtered: B,
      highlightedElement: J,
      highlightItem: (De = i.value) == null ? void 0 : De.highlightItem,
      highlightFirstItem: (Ae = i.value) == null ? void 0 : Ae.highlightFirstItem,
      highlightSelected: (Ke = i.value) == null ? void 0 : Ke.highlightSelected
    });
    const $e = u_(Zi({
      modelValue: f,
      multiple: r,
      disabled: s,
      open: g,
      onOpenChange: R,
      ...X,
      contentId: "",
      isUserInputted: x,
      isVirtual: S,
      inputElement: T,
      highlightedElement: J,
      onInputElementChange: (Ce) => T.value = Ce,
      focusInputOnOpen: $,
      triggerElement: U,
      onTriggerElementChange: (Ce) => U.value = Ce,
      parentElement: a,
      resetSearchTermOnSelect: u,
      onResetSearchTerm: V.on,
      allItems: H,
      allGroups: j,
      filterSearch: ne,
      filterState: B,
      ignoreFilter: c,
      openOnFocus: d,
      openOnClick: h,
      resetModelValueOnClear: v,
      getClearValue: Z,
      unmountOnHide: _
    }, ["contentId"]));
    return Ao("combobox", $e, o, a), (Ce, be) => (C(), K(m(r_), { scope: "combobox" }, {
      default: A(() => [L(m(Vb), ke({
        ref_key: "primitiveElement",
        ref: i
      }, Ce.$attrs, {
        modelValue: m(f),
        "onUpdate:modelValue": be[0] || (be[0] = (Ie) => rt(f) ? f.value = Ie : null),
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
        onInvalid: be[1] || (be[1] = (Ie) => l("invalid", Ie)),
        onHighlight: be[2] || (be[2] = (Ie) => l("highlight", Ie))
      }), {
        default: A(() => [re(Ce.$slots, "default", gn(yn(m(E)())))]),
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
}), d_ = c_, f_ = /* @__PURE__ */ me({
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
    return (n, o) => (C(), K(m(t0), {
      scope: "combobox",
      "as-child": "",
      reference: e.reference
    }, {
      default: A(() => [L(m(Te), ke({
        ref: m(t),
        "as-child": e.asChild,
        as: e.as
      }, n.$attrs), {
        default: A(() => [re(n.$slots, "default")]),
        _: 3
      }, 16, ["as-child", "as"])]),
      _: 3
    }, 8, ["reference"]));
  }
}), p_ = f_;
const [Gk, v_] = /* @__PURE__ */ lt("ComboboxContent");
var h_ = /* @__PURE__ */ me({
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
    const n = e, o = t, { position: l } = en(n), i = Po(), a = Symbol("ComboboxContent");
    fe(l, (b) => i.onContentPositionChange(a, b), { immediate: !0 });
    const r = I(() => i.ignoreFilter.value ? i.allItems.value.size === 0 : i.filterState.value.count === 0), { forwardRef: s, currentElement: c } = Pe();
    Vs(i, c), Hf(i, c);
    const u = Fs(n.present && n.bodyLock);
    fe([() => n.present, () => n.bodyLock], ([b, f]) => u.value = b && f), Hg();
    const d = I(() => {
      if (n.position === "popper") {
        const { present: b, layerPresent: f, ...g } = n;
        return g;
      } else return {};
    }), h = Df(d), p = {
      boxSizing: "border-box",
      "--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
      "--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
      "--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
      "--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
      "--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
    };
    v_({ position: l });
    const v = q(!1);
    Be(() => {
      var b;
      i.inputElement.value && (v.value = ((b = c.value) == null ? void 0 : b.contains(i.inputElement.value)) ?? !1, n.present && v.value && i.focusInputOnOpen.value && i.inputElement.value.focus());
    }), fe(() => n.present, async (b, f) => {
      var E, O;
      if (b) {
        !f && v.value && (await ze(), n.present && i.focusInputOnOpen.value && ((E = i.inputElement.value) == null || E.focus()));
        return;
      }
      if (!f) return;
      const g = et();
      !g || !((O = c.value) != null && O.contains(g)) || (await ze(), It(i.triggerElement.value));
    }), _t(() => {
      i.onContentUnmount(a);
      const b = et();
      v.value && (!b || b === document.body) && It(i.triggerElement.value);
    });
    function y(b) {
      var E, O;
      if ((E = i.parentElement.value) != null && E.contains(b)) return !0;
      const f = b instanceof Element ? b.closest("label") : null, g = f == null ? void 0 : f.control;
      return !!g && !!((O = i.parentElement.value) != null && O.contains(g));
    }
    const w = [], _ = { placed: () => i.onContentPlaced(a) };
    return (b, f) => (C(), K(m(Nb), { "as-child": "" }, {
      default: A(() => [L(m(Zf), {
        "as-child": "",
        present: n.present,
        onMountAutoFocus: f[5] || (f[5] = Ge(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: f[6] || (f[6] = Ge(() => {
        }, ["prevent"]))
      }, {
        default: A(() => [L(m(Jf), {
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
          default: A(() => [(C(), K(Yl(m(l) === "popper" ? m(i_) : m(Te)), ke({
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
          }, _d(m(l) === "popper" ? _ : {})), {
            default: A(() => [re(b.$slots, "default")]),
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
}), m_ = h_, g_ = /* @__PURE__ */ me({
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
    const n = e, l = Zg(n, t), { forwardRef: i } = Pe(), a = Po();
    qs(a, Xl(), void 0, "content"), a.contentId || (a.contentId = rn(void 0, "reka-combobox-content"));
    const r = I(() => a.open.value || !!n.forceMount);
    return (s, c) => (C(), K(m(To), {
      present: e.forceMount || m(a).open.value,
      "force-mount": e.forceMount || !m(a).unmountOnHide.value
    }, {
      default: A(({ present: u }) => [Et(L(m_, ke({
        ...m(l),
        ...s.$attrs
      }, {
        ref: m(i),
        present: m(a).unmountOnHide.value || u,
        "layer-present": (m(a).unmountOnHide.value || u) && r.value
      }), {
        default: A(() => [re(s.$slots, "default")]),
        _: 3
      }, 16, ["present", "layer-present"]), [[Dt, m(a).unmountOnHide.value || u]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), y_ = g_;
const [wp, b_] = /* @__PURE__ */ lt("ComboboxGroup");
var __ = /* @__PURE__ */ me({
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
    const t = e, n = rn(void 0, "reka-combobox-group"), o = Po(), l = I(() => o.ignoreFilter.value ? !0 : o.filterSearch.value ? o.filterState.value.groups.has(n) : !0), i = b_({
      id: n,
      labelId: ""
    });
    return Be(() => {
      o.allGroups.value.has(n) || o.allGroups.value.set(n, /* @__PURE__ */ new Set());
    }), _t(() => {
      o.allGroups.value.delete(n);
    }), (a, r) => (C(), K(m(Kb), ke({
      id: m(n),
      "aria-labelledby": m(i).labelId
    }, t, { hidden: l.value ? void 0 : !0 }), {
      default: A(() => [re(a.$slots, "default")]),
      _: 3
    }, 16, [
      "id",
      "aria-labelledby",
      "hidden"
    ]));
  }
}), w_ = __, C_ = /* @__PURE__ */ me({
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
    const n = e, o = t, l = Po(), i = Kf(l), a = Fa(), { primitiveElement: r, currentElement: s } = no(), c = /* @__PURE__ */ mn(n, "modelValue", o, { passive: n.modelValue === void 0 });
    fe(() => n.focusOnOpen, (x) => l.focusInputOnOpen.value = x, { immediate: !0 }), Be(() => {
      s.value && l.onInputElementChange(s.value);
    });
    let u;
    const { isComposing: d, shouldDeferInput: h, handleCompositionStart: p, handleCompositionUpdate: v, handleCompositionEnd: y } = Ff((x) => {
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
      var U, J;
      if (!l.open.value) return;
      const S = x.relatedTarget;
      if (!S) return;
      const T = (U = l.parentElement.value) == null ? void 0 : U.contains(S), $ = (J = document.getElementById(l.contentId)) == null ? void 0 : J.contains(S);
      !T && !$ && requestAnimationFrame(() => {
        var j, D;
        if (!l.open.value) return;
        const X = document.activeElement;
        !((j = l.parentElement.value) != null && j.contains(X)) && !((D = document.getElementById(l.contentId)) != null && D.contains(X)) && l.onOpenChange(!1);
      });
    }
    function E() {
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
      u = x, c.value = x, ze(() => {
        c.value = c.value;
      });
    }
    return l.onResetSearchTerm(() => {
      V();
    }), fe(l.modelValue, () => {
      !d.value && R.value !== void 0 && V(R.value);
    }, {
      immediate: !0,
      deep: !0
    }), fe([R, d], ([x, S]) => {
      S || x === void 0 || u === void 0 || x !== u && c.value === u && V(x);
    }), fe(l.filterState, (x, S) => {
      !l.isVirtual.value && S.count === 0 && a.highlightFirstItem();
    }), (x, S) => {
      var T;
      return C(), K(m(jb), {
        ref_key: "primitiveElement",
        ref: r,
        modelValue: m(c),
        "onUpdate:modelValue": S[0] || (S[0] = ($) => rt(c) ? c.value = $ : null),
        as: e.as,
        "as-child": e.asChild,
        "auto-focus": e.autoFocus,
        disabled: e.disabled,
        "aria-expanded": m(l).open.value,
        "aria-controls": m(l).open.value ? m(i) : void 0,
        "aria-activedescendant": m(l).open.value ? (T = m(a).highlightedElement.value) == null ? void 0 : T.id : void 0,
        "aria-autocomplete": "list",
        role: "combobox",
        autocomplete: "off",
        onClick: E,
        onInput: b,
        onKeydown: ut(w, ["down", "up"]),
        onFocus: f,
        onBlur: g,
        onCompositionstart: m(p),
        onCompositionupdate: m(v),
        onCompositionend: m(y)
      }, {
        default: A(() => [re(x.$slots, "default")]),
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
}), x_ = C_, k_ = /* @__PURE__ */ me({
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
    const n = e, o = t, l = rn(void 0, "reka-combobox-item"), i = Po(), a = wp(null), { primitiveElement: r, currentElement: s } = no();
    if (n.value === "") throw new Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
    const c = I(() => {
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
    }), (u, d) => c.value ? Aa([
      c.value,
      m(i).disabled.value,
      e.disabled,
      n.value,
      n.as,
      n.asChild,
      ...Object.values(u.$attrs)
    ], () => (C(), K(m(Xb), ke({ key: 0 }, n, {
      id: m(l),
      ref_key: "primitiveElement",
      ref: r,
      disabled: m(i).disabled.value || e.disabled,
      onSelect: d[0] || (d[0] = (h) => {
        var p;
        o("select", h), !h.defaultPrevented && (!m(i).multiple.value && !e.disabled && !m(i).disabled.value ? (h.preventDefault(), m(i).onOpenChange(!1), m(i).modelValue.value = n.value) : m(i).multiple.value && ((p = m(i).inputElement.value) == null || p.focus()));
      })
    }), {
      default: A((h) => [re(u.$slots, "default", gn(yn(h)), () => [he(G(e.value), 1)])]),
      _: 3
    }, 16, ["id", "disabled"])), d, 1) : te("v-if", !0);
  }
}), S_ = k_, E_ = /* @__PURE__ */ me({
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
    return (n, o) => (C(), K(m(Zb), gn(yn(t)), {
      default: A(() => [re(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), O_ = E_, A_ = /* @__PURE__ */ me({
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
    const n = wp({
      id: "",
      labelId: ""
    });
    return n.labelId || (n.labelId = rn(void 0, "reka-combobox-group-label")), Bf(n, "labelId"), (o, l) => (C(), K(m(Te), ke(t, { id: m(n).labelId }), {
      default: A(() => [re(o.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), T_ = A_, P_ = /* @__PURE__ */ me({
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
    return (n, o) => (C(), K(m(np), gn(yn(t)), {
      default: A(() => [re(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), I_ = P_, R_ = /* @__PURE__ */ me({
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
    const t = e, n = Ln(), { forwardRef: o, currentElement: l } = Pe(), i = Po(), a = Kf(i), r = I(() => t.disabled || i.disabled.value || !1);
    Be(() => {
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
      "aria-controls": m(i).open.value ? m(a) : void 0,
      "data-state": m(i).open.value ? "open" : "closed",
      disabled: m(Vn)(r.value, t.as, t.asChild),
      "data-disabled": r.value ? "" : void 0,
      "aria-disabled": r.value ?? void 0,
      onClick: u[0] || (u[0] = (d) => m(i).onOpenChange(!m(i).open.value)),
      onKeydown: ut(s, ["down", "up"])
    }), {
      default: A(() => [re(c.$slots, "default")]),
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
}), $_ = R_;
function F_(e) {
  const t = fl({ nonce: q() });
  return I(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
var M_ = /* @__PURE__ */ me({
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
    const t = e, { forwardRef: n } = Pe(), { nonce: o } = en(t), l = F_(o), i = Po();
    return (a, r) => (C(), F(pe, null, [L(m(Te), ke({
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
      default: A(() => [re(a.$slots, "default")]),
      _: 3
    }, 16, ["style"]), L(m(Te), {
      as: "style",
      nonce: m(l)
    }, {
      default: A(() => [...r[0] || (r[0] = [he(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), D_ = M_;
const [q_, Yk] = /* @__PURE__ */ lt("CheckboxGroupRoot"), [V_, Xk] = /* @__PURE__ */ lt("FieldRoot");
var L_ = /* @__PURE__ */ me({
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
      default: A(() => [re(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), N_ = L_;
function Zs(e) {
  return e === "indeterminate";
}
function Cp(e) {
  return Zs(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function xp(e, t) {
  let n = 0;
  for (const o of e) An(t, o) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function B_(e, t, n, o) {
  const l = e.filter((a) => !n(a)), i = t.filter((a) => !An(l, a));
  if (xp(e, t) !== !0) {
    const a = [...t];
    for (const r of l) {
      if (!vo(o) && a.length >= o) break;
      An(a, r) || a.push(r);
    }
    if (a.length !== t.length) return a;
  }
  return i;
}
function kp(e, t, n) {
  const o = e.modelValue !== void 0;
  let l = !1;
  const i = /* @__PURE__ */ mn(e, "modelValue", t, {
    defaultValue: n,
    passive: !o,
    shouldEmit: () => !l
  });
  return o ? i : (fe(i, (a) => {
    l = !1, e.modelValue !== void 0 && Fe(a) !== Fe(e.modelValue) && (l = !0, i.value = e.modelValue);
  }, { flush: "post" }), I({
    get: () => e.modelValue !== void 0 ? e.modelValue : i.value,
    set: (a) => i.value = a
  }));
}
const [j_, U_] = /* @__PURE__ */ lt("CheckboxRoot");
let H_ = 0;
var K_ = /* @__PURE__ */ me({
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
    const n = e, o = t, { forwardRef: l, currentElement: i } = Pe(), a = q_(null), r = I(() => !!(a && n.parent)), s = () => !!(a != null && a.allValues.value && !n.parent), c = st(s() ? rn(void 0, "reka-checkbox") : void 0), u = V_(null), d = kp(n, o, n.defaultValue ?? n.falseValue), h = I(() => {
      const j = a == null ? void 0 : a.max.value;
      if (vo(j) || r.value) return !1;
      const D = a.modelValue.value ?? [];
      return !An(D, n.value) && D.length >= j;
    }), p = I(() => !!(a != null && a.disabled.value || n.disabled || u != null && u.disabled.value)), v = I(() => p.value || h.value), y = { value: !!u && !a }, w = I(() => n.id ?? (y.value ? u == null ? void 0 : u.fieldId.value : c.value)), _ = I(() => n.name ?? (u == null ? void 0 : u.name.value)), b = I(() => u ? n.required || u.required.value : n.required), f = I(() => vn(d.value, n.trueValue)), g = I(() => vo(a == null ? void 0 : a.modelValue.value) ? d.value === "indeterminate" ? "indeterminate" : f.value : r.value ? xp(a.allValues.value ?? [], a.modelValue.value) : An(a.modelValue.value, n.value));
    function E(j) {
      if (v.value) return;
      const D = typeof j == "boolean" ? j : void 0;
      if (D !== void 0 && g.value === D) return;
      const ne = D ?? g.value !== !0;
      if (vo(a == null ? void 0 : a.modelValue.value))
        d.value === "indeterminate" ? d.value = D === !1 ? n.falseValue : n.trueValue : d.value = f.value ? n.falseValue : n.trueValue;
      else {
        let B = [...a.modelValue.value || []];
        if (r.value) {
          const Z = J().filter((Ae) => Ae.disabled()), W = (Ae) => Z.some((Ke) => vn(Ke.value(), Ae)), $e = a.allValues.value ?? [], De = B_($e, B, W, a.max.value);
          if (D === !0 && De.length <= B.length) return;
          B = D === !1 && g.value !== !0 ? B.filter((Ae) => W(Ae) || !An($e, Ae)) : De;
        } else if (An(B, n.value)) {
          const Z = B.findIndex((W) => vn(W, n.value));
          B.splice(Z, 1);
        } else B.push(n.value);
        a.modelValue.value = B;
      }
      y.value && (u == null || u.handleControlInput({ value: ne }));
    }
    y.value && fe(g, (j) => {
      u == null || u.reportControlState({ filled: j === !0 });
    });
    const O = Ms(i), R = qf(), V = Xl(), x = I(() => {
      var j;
      if (!V["aria-label"])
        return w.value && i.value ? (j = document.querySelector(`[for="${w.value}"]`)) == null ? void 0 : j.innerText : void 0;
    });
    function S() {
      const j = (D, ne) => [D, ne].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": j(V["aria-labelledby"], y.value ? u == null ? void 0 : u.labelId.value : void 0),
        "aria-describedby": j(V["aria-describedby"], u == null ? void 0 : u.describedBy.value),
        "aria-invalid": V["aria-invalid"] ?? ((u == null ? void 0 : u.invalid.value) || void 0)
      };
    }
    function T() {
      u == null || u.handleControlFocus();
    }
    function $() {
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
        isFilled: (j) => j === !0
      }));
    }), bt(() => U == null ? void 0 : U());
    function J() {
      const j = a.allValues.value ?? [];
      return [...a.items].filter((D) => An(j, D.value()));
    }
    const X = I(() => r.value && J().map((j) => j.id()).filter(Boolean).join(" ") || void 0);
    if (a) {
      const j = a.items, D = {
        value: () => n.value,
        disabled: () => p.value,
        id: () => w.value
      };
      let ne = c.value;
      Be(() => {
        s() && j.add(D);
      }), fe(s, (B) => {
        B ? (ne ?? (ne = `reka-checkbox-late-${++H_}`), c.value = ne, j.add(D)) : (c.value = void 0, j.delete(D));
      }), bt(() => j.delete(D));
    }
    const H = U_({
      disabled: p,
      state: g
    });
    return Ao("checkbox", H, n, i, E), (j, D) => {
      var ne, B, Z;
      return C(), F(pe, null, [(C(), K(Yl((ne = m(a)) != null && ne.rovingFocus.value ? m(a).RovingFocusItem : m(Te)), ke({
        ...(B = m(u)) == null ? void 0 : B.dataAttributes.value,
        "aria-controls": X.value,
        ...j.$attrs,
        ...m(R),
        ...S()
      }, {
        id: w.value,
        ref: m(l),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": m(Zs)(g.value) ? "mixed" : g.value,
        "aria-required": b.value,
        "aria-label": j.$attrs["aria-label"] || x.value,
        "data-state": m(Cp)(g.value),
        "aria-disabled": v.value ? "true" : void 0,
        "data-disabled": p.value ? "" : void 0,
        disabled: m(Vn)(p.value, n.as, n.asChild),
        focusable: (Z = m(a)) != null && Z.rovingFocus.value ? !p.value : void 0,
        onKeydown: ut(Ge(() => {
        }, ["prevent"]), ["enter"]),
        onClick: E,
        onFocus: T,
        onBlur: $
      }), {
        default: A(() => [re(j.$slots, "default", {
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
      ])), !m(a) && _.value && m(O) ? (C(), K(m(Us), ke({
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
      ])) : te("v-if", !0)], 64);
    };
  }
}), Sp = K_, z_ = /* @__PURE__ */ me({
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
    const { forwardRef: t } = Pe(), n = j_();
    return (o, l) => (C(), K(m(To), { present: e.forceMount || m(Zs)(m(n).state.value) || m(n).state.value === !0 }, {
      default: A(() => [L(m(Te), ke({
        ref: m(t),
        "data-state": m(Cp)(m(n).state.value),
        "data-disabled": m(n).disabled.value ? "" : void 0,
        style: { pointerEvents: "none" },
        "as-child": e.asChild,
        as: e.as
      }, o.$attrs), {
        default: A(() => [re(o.$slots, "default")]),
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
}), Ep = z_, W_ = /* @__PURE__ */ me({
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
    const t = e, { forwardRef: n, currentElement: o } = Pe(), l = q(!1), i = 'img[alt]:not([alt=""]), [aria-label], [aria-labelledby], [title]', a = "a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]";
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
    return Be(r), xg(o, r, {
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
      default: A(() => [re(s.$slots, "default", {}, () => [c[0] || (c[0] = he("…", -1))])]),
      _: 3
    }, 16, ["aria-hidden"]));
  }
}), G_ = W_;
const [ml, Y_] = /* @__PURE__ */ lt("PaginationRoot");
var X_ = /* @__PURE__ */ me({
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
    const n = e, o = t, l = Ln(), i = Xl(), a = I(() => n.as === "nav" && !n.asChild && !i["aria-labelledby"] ? l("paginationLabel") : void 0), { siblingCount: r, disabled: s, showEdges: c } = en(n);
    Pe();
    let u;
    const d = /* @__PURE__ */ mn(n, "page", o, {
      defaultValue: n.defaultPage,
      passive: n.page === void 0,
      shouldEmit: (v) => v !== u
    }), h = I(() => Math.max(1, Math.ceil(n.total / (n.itemsPerPage || 1)))), p = I({
      get: () => n.clampPage ? nr(d.value, 1, h.value) : d.value,
      set(v) {
        d.value = nr(v, 1, h.value);
      }
    });
    return fe([
      () => n.clampPage,
      d,
      h
    ], ([v, y, w]) => {
      const _ = nr(y, 1, w);
      !v || y === _ || (u = _, o("update:page", _), d.value = _, ze(() => u = void 0));
    }, { immediate: !0 }), Y_({
      page: p,
      onPageChange(v) {
        p.value = v;
      },
      pageCount: h,
      siblingCount: r,
      disabled: s,
      showEdges: c
    }), (v, y) => (C(), K(m(Te), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": a.value
    }, {
      default: A(() => [re(v.$slots, "default", {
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
}), J_ = X_, Z_ = /* @__PURE__ */ me({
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
    return (i, a) => (C(), K(m(Te), ke(t, {
      "aria-label": m(n)("paginationFirst"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(Vn)(l.value, t.as, t.asChild),
      onClick: a[0] || (a[0] = (r) => !l.value && m(o).onPageChange(1))
    }), {
      default: A(() => [re(i.$slots, "default", {}, () => [a[1] || (a[1] = he("First page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Q_ = Z_, ew = /* @__PURE__ */ me({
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
    return (i, a) => (C(), K(m(Te), ke(t, {
      "aria-label": m(n)("paginationLast"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(Vn)(l.value, t.as, t.asChild),
      onClick: a[0] || (a[0] = (r) => !l.value && m(o).onPageChange(m(o).pageCount.value))
    }), {
      default: A(() => [re(i.$slots, "default", {}, () => [a[1] || (a[1] = he("Last page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), tw = ew;
function jn(e, t) {
  const n = t - e + 1;
  return Array.from({ length: n }, (o, l) => l + e);
}
function nw(e) {
  return e.map((t) => typeof t == "number" ? {
    type: "page",
    value: t
  } : { type: "ellipsis" });
}
const hi = "ellipsis";
function ow(e, t, n, o) {
  const i = t, a = Math.max(e - n, 1), r = Math.min(e + n, i);
  if (o) {
    const c = Math.min(2 * n + 5, t) - 2, u = a > 3 && Math.abs(i - c - 1 + 1) > 2 && Math.abs(a - 1) > 2, d = r < i - 2 && Math.abs(i - c) > 2 && Math.abs(i - r) > 2;
    if (!u && d)
      return [
        ...jn(1, c),
        hi,
        i
      ];
    if (u && !d) {
      const p = jn(i - c + 1, i);
      return [
        1,
        hi,
        ...p
      ];
    }
    if (u && d) {
      const p = jn(a, r);
      return [
        1,
        hi,
        ...p,
        hi,
        i
      ];
    }
    return jn(1, i);
  } else {
    const s = n * 2 + 1;
    return t < s ? jn(1, i) : e <= n + 1 ? jn(1, s) : t - e <= n ? jn(t - s + 1, i) : jn(a, r);
  }
}
var lw = /* @__PURE__ */ me({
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
    const n = ml(), o = I(() => nw(ow(n.page.value, n.pageCount.value, n.siblingCount.value, n.showEdges.value)));
    return (l, i) => (C(), K(m(Te), gn(yn(t)), {
      default: A(() => [re(l.$slots, "default", { items: o.value })]),
      _: 3
    }, 16));
  }
}), iw = lw, aw = /* @__PURE__ */ me({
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
    return (a, r) => (C(), K(m(Te), ke(t, {
      "data-type": "page",
      "aria-label": m(n)("paginationPage", { page: e.value }),
      "aria-current": l.value ? "page" : void 0,
      "data-selected": l.value ? "true" : void 0,
      disabled: m(Vn)(i.value, t.as, t.asChild),
      type: e.as === "button" ? "button" : void 0,
      onClick: r[0] || (r[0] = (s) => !i.value && m(o).onPageChange(e.value))
    }), {
      default: A(() => [re(a.$slots, "default", {}, () => [he(G(e.value), 1)])]),
      _: 3
    }, 16, [
      "aria-label",
      "aria-current",
      "data-selected",
      "disabled",
      "type"
    ]));
  }
}), rw = aw, sw = /* @__PURE__ */ me({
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
    return (i, a) => (C(), K(m(Te), ke(t, {
      "aria-label": m(n)("paginationNext"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(Vn)(l.value, t.as, t.asChild),
      onClick: a[0] || (a[0] = (r) => !l.value && m(o).onPageChange(m(o).page.value + 1))
    }), {
      default: A(() => [re(i.$slots, "default", {}, () => [a[1] || (a[1] = he("Next page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), uw = sw, cw = /* @__PURE__ */ me({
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
    return (i, a) => (C(), K(m(Te), ke(t, {
      "aria-label": m(n)("paginationPrev"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(Vn)(l.value, t.as, t.asChild),
      onClick: a[0] || (a[0] = (r) => !l.value && m(o).onPageChange(m(o).page.value - 1))
    }), {
      default: A(() => [re(i.$slots, "default", {}, () => [a[1] || (a[1] = he("Prev page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), dw = cw;
const Hl = 100, [fw, pw] = /* @__PURE__ */ lt("ProgressRoot"), aa = (e) => typeof e == "number";
function vw(e, t) {
  return vo(e) || aa(e) && !Number.isNaN(e) && e <= t && e >= 0 ? e : (console.error(`Invalid prop \`value\` of value \`${e}\` supplied to \`ProgressRoot\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${Hl} if no \`max\` prop is set)
  - \`null\`  or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`), null);
}
function hw(e) {
  return aa(e) && !Number.isNaN(e) && e > 0 ? e : (console.error(`Invalid prop \`max\` of value \`${e}\` supplied to \`ProgressRoot\`. Only numbers greater than 0 are valid max values. Defaulting to \`${Hl}\`.`), Hl);
}
var mw = /* @__PURE__ */ me({
  __name: "ProgressRoot",
  props: {
    modelValue: {
      type: [Number, null],
      required: !1
    },
    max: {
      type: Number,
      required: !1,
      default: Hl
    },
    getValueLabel: {
      type: Function,
      required: !1,
      default: (e, t) => aa(e) ? `${Math.round(e / t * Hl)}%` : void 0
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
    const l = /* @__PURE__ */ mn(n, "modelValue", o), i = I(() => hw(n.max)), a = I(() => vw(l.value, i.value));
    Bt(() => {
      i.value !== n.max && o("update:max", i.value);
    }), Sa(() => {
      a.value !== l.value && (l.value = a.value);
    });
    const r = I(() => vo(a.value) ? "indeterminate" : a.value === i.value ? "complete" : "loading");
    return pw({
      modelValue: a,
      max: i,
      progressState: r
    }), (s, c) => {
      var u;
      return C(), K(m(Te), {
        "as-child": e.asChild,
        as: e.as,
        "aria-valuemax": i.value,
        "aria-valuemin": 0,
        "aria-valuenow": aa(a.value) ? a.value : void 0,
        "aria-valuetext": (u = e.getValueText) == null ? void 0 : u.call(e, a.value, i.value),
        "aria-label": e.getValueLabel(a.value, i.value),
        role: "progressbar",
        "data-state": r.value,
        "data-value": a.value ?? void 0,
        "data-max": i.value
      }, {
        default: A(() => [re(s.$slots, "default", { modelValue: a.value })]),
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
}), gw = mw, yw = /* @__PURE__ */ me({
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
    const t = e, n = fw();
    return Pe(), (o, l) => {
      var i;
      return C(), K(m(Te), ke(t, {
        "data-state": m(n).progressState.value,
        "data-value": ((i = m(n).modelValue) == null ? void 0 : i.value) ?? void 0,
        "data-max": m(n).max.value
      }), {
        default: A(() => [re(o.$slots, "default")]),
        _: 3
      }, 16, [
        "data-state",
        "data-value",
        "data-max"
      ]);
    };
  }
}), bw = yw;
const [_w, ww] = /* @__PURE__ */ lt("SwitchRoot");
var Cw = /* @__PURE__ */ me({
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
    const n = e, o = t, { disabled: l } = en(n), i = kp(n, o, n.defaultValue ?? n.falseValue), a = I(() => i.value === n.trueValue);
    function r() {
      l.value || (i.value = a.value ? n.falseValue : n.trueValue);
    }
    const { forwardRef: s, currentElement: c } = Pe(), u = Ms(c), d = qf(), h = I(() => {
      var v;
      return n.id && c.value ? (v = document.querySelector(`[for="${n.id}"]`)) == null ? void 0 : v.innerText : void 0;
    }), p = ww({
      checked: a,
      toggleCheck: r,
      disabled: l
    });
    return Ao("switch", p, n, c), (v, y) => (C(), F(pe, null, [L(m(Te), ke({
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
      onKeydown: ut(Ge(r, ["prevent"]), ["enter"])
    }), {
      default: A(() => [re(v.$slots, "default", {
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
    ]), m(u) && e.name ? (C(), K(m(Us), ke({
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
    ])) : te("v-if", !0)], 64));
  }
}), xw = Cw, kw = /* @__PURE__ */ me({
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
    const t = _w();
    return Pe(), (n, o) => (C(), K(m(Te), {
      "data-state": m(t).checked.value ? "checked" : "unchecked",
      "data-disabled": m(t).disabled.value ? "" : void 0,
      "as-child": e.asChild,
      as: e.as
    }, {
      default: A(() => [re(n.$slots, "default")]),
      _: 3
    }, 8, [
      "data-state",
      "data-disabled",
      "as-child",
      "as"
    ]));
  }
}), Sw = kw;
const Ew = Symbol("ToastManagerSubscribe");
let dr = 0;
function Ow() {
  return dr = (dr + 1) % Number.MAX_SAFE_INTEGER, `reka-toast-${dr}`;
}
function mc(e, t) {
  const n = typeof e == "function" ? e(t) : e;
  return typeof n == "string" ? { description: n } : n;
}
function Aw(e, t, n, o) {
  const l = typeof t.loading == "string" ? { description: t.loading } : t.loading, i = Symbol(), a = n({
    ...l,
    status: "loading"
  }, i);
  return e.then((r) => (o(a, {
    ...mc(t.success, r),
    status: "success"
  }, i), r), (r) => {
    throw o(a, {
      ...mc(t.error, r),
      status: "error"
    }, i), r;
  });
}
var Tw = /* @__PURE__ */ me({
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
      default: A(() => [re(t.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-reka-toast-announce-alt"
    ]));
  }
}), Pw = Tw;
function Iw() {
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
    const d = c.id ?? Ow(), h = o(d);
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
    promise: (c, u) => Aw(c, u, a, s),
    remove: i,
    getRestartKey: (c) => t.get(c) ?? 0
  };
}
const [Ql, Rw] = /* @__PURE__ */ lt("ToastProvider");
var $w = /* @__PURE__ */ me({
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
    const t = e, n = Ln(), o = I(() => t.label ?? n("toastLabel")), { duration: l, disableSwipe: i, swipeDirection: a, swipeThreshold: r, disableHoverPause: s, disableWindowBlurPause: c } = en(t);
    pl({ isProvider: !0 });
    const u = q(), d = q(0), h = q(!1), p = q(!1), v = Iw();
    Be(() => {
      fe(() => t.toastManager, (g, E, O) => {
        if (!g) return;
        const R = g[Ew](v.onManagerEvent);
        O(R);
      }, { immediate: !0 });
    });
    const y = cs([]);
    let w = 0;
    const _ = I(() => {
      const g = [...y].sort((V, x) => x.seq - V.seq), E = /* @__PURE__ */ new Map();
      let O = 0, R = 0;
      return g.forEach((V, x) => {
        const S = !V.open;
        E.set(V, {
          index: S ? x : O,
          offsetY: R,
          limited: !S && t.limit !== void 0 && O >= t.limit
        }), S || (R += V.height, O++);
      }), {
        ordered: g,
        states: E
      };
    }), b = q(!1), f = q(!1);
    if (t.label && typeof t.label == "string" && !t.label.trim()) {
      const g = "Invalid prop `label` supplied to `ToastProvider`. Expected non-empty `string`.";
      throw new Error(g);
    }
    return Rw({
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
      expanded: I(() => b.value || f.value),
      frontmostHeight: I(() => {
        var g;
        return ((g = _.value.ordered.find((E) => E.open)) == null ? void 0 : g.height) || void 0;
      }),
      closingCount: I(() => y.filter((g) => !g.open).length),
      registerToast(g) {
        return g.seq = ++w, y.push(g), () => {
          const E = y.indexOf(g);
          E !== -1 && y.splice(E, 1);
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
    }), (g, E) => re(g.$slots, "default");
  }
}), Fw = $w, Mw = /* @__PURE__ */ me({
  __name: "ToastAnnounce",
  setup(e) {
    const t = Ql(), n = wg(1e3), o = q(!1);
    let l = 0, i = 0;
    return vt && (l = requestAnimationFrame(() => {
      i = requestAnimationFrame(() => {
        o.value = !0;
      });
    }), So(() => {
      cancelAnimationFrame(l), cancelAnimationFrame(i);
    })), (a, r) => m(n) || o.value ? (C(), K(m(js), { key: 0 }, {
      default: A(() => [he(G(m(t).label.value) + " ", 1), re(a.$slots, "default")]),
      _: 3
    })) : te("v-if", !0);
  }
}), Dw = Mw;
const [qw, Jk] = /* @__PURE__ */ lt("ToastPositioner"), Vw = "toast.swipeStart", Lw = "toast.swipeMove", Nw = "toast.swipeCancel", Bw = "toast.swipeEnd", Jr = "toast.viewportPause", Zr = "toast.viewportResume";
function mi(e, t, n) {
  const o = n.originalEvent.currentTarget, l = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && o.addEventListener(e, t, { once: !0 }), o.dispatchEvent(l);
}
function gc(e, t, n = 0) {
  const o = Math.abs(e.x), l = Math.abs(e.y), i = o > l;
  return t === "left" || t === "right" ? i && o > n : !i && l > n;
}
function Op(e) {
  const t = [];
  return Array.from(e.childNodes).forEach((o) => {
    if (o.nodeType === o.TEXT_NODE && o.textContent && t.push(o.textContent), ug(o)) {
      const l = o.ariaHidden || o.hidden || o.style.display === "none", i = o.dataset.rekaToastAnnounceExclude === "";
      if (!l) if (i) {
        const a = o.dataset.rekaToastAnnounceAlt;
        a && t.push(a);
      } else t.push(...Op(o));
    }
  }), t;
}
const [Ap, jw] = /* @__PURE__ */ lt("ToastRoot");
var Uw = /* @__PURE__ */ me({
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
    const n = e, o = t, { forwardRef: l, currentElement: i } = Pe(), { CollectionItem: a } = pl(), r = Ql(), s = q(null), c = q(null), u = I(() => typeof n.duration == "number" ? n.duration : r.duration.value), d = q(0), h = q(u.value), p = q(0), v = q(u.value), y = Sg(() => {
      const x = Date.now() - d.value;
      v.value = Math.max(h.value - x, 0);
    }, { fpsLimit: 60 });
    function w(x) {
      x <= 0 || x === Number.POSITIVE_INFINITY || vt && (window.clearTimeout(p.value), d.value = Date.now(), p.value = window.setTimeout(_, x));
    }
    function _(x) {
      var $, U;
      const S = !(x != null && x.pointerType);
      (($ = i.value) == null ? void 0 : $.contains(et())) && S && ((U = r.viewport.value) == null || U.focus()), o("close");
    }
    const b = qw(null), f = st(null);
    fe([i, () => {
      var x;
      return (x = n.toast) == null ? void 0 : x.updateKey;
    }], ([x]) => {
      f.value = x ? Op(x) : null;
    }, {
      flush: "post",
      immediate: !0
    });
    const g = /* @__PURE__ */ Dn({
      seq: 0,
      height: 0,
      open: n.open
    }), E = I(() => r.getToastStack(g));
    function O() {
      const x = i.value;
      if (!x) return;
      const S = x.style.height;
      x.style.height = "auto", g.height = x.offsetHeight, x.style.height = S;
    }
    if (Og(i, O), fe(() => {
      var x;
      return (x = n.toast) == null ? void 0 : x.updateKey;
    }, O, { flush: "post" }), fe(() => n.open, (x, S) => {
      g.open = x, x && !S && r.reopenToast(g);
    }), n.type && !["foreground", "background"].includes(n.type)) {
      const x = "Invalid prop `type` supplied to `Toast`. Expected `foreground | background`.";
      throw new Error(x);
    }
    Bt((x) => {
      const S = r.viewport.value;
      if (S) {
        const T = () => {
          n.open && w(h.value), y.resume(), o("resume");
        }, $ = () => {
          const U = Date.now() - d.value;
          h.value = h.value - U, window.clearTimeout(p.value), y.pause(), o("pause");
        };
        S.addEventListener(Jr, $), S.addEventListener(Zr, T), x(() => {
          S.removeEventListener(Jr, $), S.removeEventListener(Zr, T);
        });
      }
    });
    const R = I(() => n.toast ? r.toastStore.getRestartKey(n.toast.id) : 0);
    fe([
      () => n.open,
      u,
      R
    ], () => {
      vt && window.clearTimeout(p.value), h.value = u.value, n.open && !r.isClosePausedRef.value && w(u.value);
    }, { immediate: !0 }), Tf("Escape", (x) => {
      var T, $, U;
      const S = ($ = (T = x.target) == null ? void 0 : T.closest) == null ? void 0 : $.call(T, "[data-dismissable-layer]");
      S && ((U = i.value) != null && U.contains(S)) || (x.stopPropagation(), o("escapeKeyDown", x), x.defaultPrevented || (x.preventDefault(), r.isFocusedToastEscapeKeyDownRef.value = !0, _()));
    }, { target: i });
    let V;
    return Be(() => {
      r.onToastAdd(), V = r.registerToast(g), O();
    }), _t(() => {
      window.clearTimeout(p.value), r.onToastRemove(), V == null || V();
    }), jw({
      onClose: _,
      toast: ps(n, "toast")
    }), (x, S) => {
      var T;
      return C(), F(pe, null, [f.value ? (C(), K(Dw, {
        key: ((T = e.toast) == null ? void 0 : T.updateKey) ?? 0,
        role: "alert",
        "aria-live": e.type === "foreground" ? "assertive" : "polite"
      }, {
        default: A(() => [(C(!0), F(pe, null, qe(f.value, ($, U) => (C(), F(pe, { key: U }, [he(G($), 1)], 64))), 128))]),
        _: 1
      }, 8, ["aria-live"])) : te("v-if", !0), m(r).viewport.value || m(b) ? (C(), K(ba, {
        key: 1,
        to: m(r).viewport.value ?? "body",
        disabled: !!m(b)
      }, [L(m(a), null, {
        default: A(() => {
          var $;
          return [L(m(Te), ke({
            ref: m(l),
            tabindex: "0"
          }, x.$attrs, {
            as: e.as,
            "as-child": e.asChild,
            "data-state": e.open ? "open" : "closed",
            "data-swipe-direction": m(r).swipeDirection.value,
            "data-status": ($ = e.toast) == null ? void 0 : $.status,
            "data-expanded": m(r).expanded.value ? "" : void 0,
            "data-limited": E.value.limited ? "" : void 0,
            inert: E.value.limited || void 0,
            style: {
              ...m(r).disableSwipe.value ? void 0 : {
                userSelect: "none",
                touchAction: "none"
              },
              "--reka-toast-index": E.value.index,
              "--reka-toast-offset-y": `${E.value.offsetY}px`,
              "--reka-toast-height": g.height ? `${g.height}px` : void 0
            },
            onPointerdown: S[0] || (S[0] = Ge((U) => {
              m(r).disableSwipe.value || (s.value = {
                x: U.clientX,
                y: U.clientY
              });
            }, ["left"])),
            onPointermove: S[1] || (S[1] = (U) => {
              if (m(r).disableSwipe.value || !s.value) return;
              const J = U.clientX - s.value.x, X = U.clientY - s.value.y, H = !!c.value, j = ["left", "right"].includes(m(r).swipeDirection.value), D = ["left", "up"].includes(m(r).swipeDirection.value) ? Math.min : Math.max, ne = j ? D(0, J) : 0, B = j ? 0 : D(0, X), Z = U.pointerType === "touch" ? 10 : 2, W = {
                x: ne,
                y: B
              }, $e = {
                originalEvent: U,
                delta: W
              };
              H ? (c.value = W, m(mi)(m(Lw), (De) => o("swipeMove", De), $e)) : m(gc)(W, m(r).swipeDirection.value, Z) ? (c.value = W, m(mi)(m(Vw), (De) => o("swipeStart", De), $e), U.target.setPointerCapture(U.pointerId)) : (Math.abs(J) > Z || Math.abs(X) > Z) && (s.value = null);
            }),
            onPointerup: S[2] || (S[2] = (U) => {
              if (m(r).disableSwipe.value) return;
              const J = c.value, X = U.target;
              if (X.hasPointerCapture(U.pointerId) && X.releasePointerCapture(U.pointerId), c.value = null, s.value = null, J) {
                const H = U.currentTarget, j = {
                  originalEvent: U,
                  delta: J
                };
                m(gc)(J, m(r).swipeDirection.value, m(r).swipeThreshold.value) ? m(mi)(m(Bw), (D) => o("swipeEnd", D), j) : m(mi)(m(Nw), (D) => o("swipeCancel", D), j), H == null || H.addEventListener("click", (D) => D.preventDefault(), { once: !0 });
              }
            })
          }), {
            default: A(() => [re(x.$slots, "default", {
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
      })], 8, ["to", "disabled"])) : te("v-if", !0)], 64);
    };
  }
}), Hw = Uw, Kw = /* @__PURE__ */ me({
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
    const t = e, n = Ap(), { forwardRef: o } = Pe();
    return (l, i) => (C(), K(Pw, { "as-child": "" }, {
      default: A(() => [L(m(Te), ke(t, {
        ref: m(o),
        type: e.as === "button" ? "button" : void 0,
        onClick: m(n).onClose
      }), {
        default: A(() => [re(l.$slots, "default")]),
        _: 3
      }, 16, ["type", "onClick"])]),
      _: 3
    }));
  }
}), zw = Kw, Ww = /* @__PURE__ */ me({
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
    const n = Ap(null);
    return (o, l) => {
      var i;
      return o.$slots.default || !((i = m(n)) != null && i.toast.value) || m(n).toast.value.description ? (C(), K(m(Te), gn(ke({ key: 0 }, t)), {
        default: A(() => [re(o.$slots, "default", {}, () => {
          var a, r;
          return [he(G((r = (a = m(n)) == null ? void 0 : a.toast.value) == null ? void 0 : r.description), 1)];
        })]),
        _: 3
      }, 16)) : te("v-if", !0);
    };
  }
}), Gw = Ww, Yw = /* @__PURE__ */ me({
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
    const n = e, o = t, { forwardRef: l } = Pe(), i = /* @__PURE__ */ mn(n, "open", o, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), a = Ql(), r = I(() => n.toast ? n.toast.open : i.value), s = I(() => {
      var h;
      return ((h = n.toast) == null ? void 0 : h.type) ?? n.type;
    }), c = I(() => {
      var h, p;
      return ((h = n.toast) == null ? void 0 : h.status) === "loading" ? Number.POSITIVE_INFINITY : ((p = n.toast) == null ? void 0 : p.duration) ?? n.duration;
    });
    function u() {
      n.toast ? (a.toastStore.close(n.toast.id), o("update:open", !1)) : i.value = !1;
    }
    const d = q(!1);
    return fe([() => n.toast, d], ([h, p]) => {
      h && !h.open && !p && a.toastStore.remove(h.id);
    }, { immediate: !0 }), (h, p) => (C(), K(m(To), { present: e.forceMount || r.value }, {
      default: A(() => [L(Hw, ke({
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
        default: A(({ remaining: v, duration: y }) => [re(h.$slots, "default", {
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
}), Xw = Yw, Jw = /* @__PURE__ */ me({
  __name: "FocusProxy",
  emits: ["focusFromOutsideViewport"],
  setup(e, { emit: t }) {
    const n = t, o = Ql();
    return (l, i) => (C(), K(m(js), {
      tabindex: "0",
      style: { position: "fixed" },
      onFocus: i[0] || (i[0] = (a) => {
        var c;
        const r = a.relatedTarget;
        !((c = m(o).viewport.value) != null && c.contains(r)) && n("focusFromOutsideViewport");
      })
    }, {
      default: A(() => [re(l.$slots, "default")]),
      _: 3
    }));
  }
}), yc = Jw, Zw = /* @__PURE__ */ me({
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
    const t = e, n = Ln(), { hotkey: o, label: l } = en(t), { forwardRef: i, currentElement: a } = Pe(), { CollectionSlot: r, getItems: s } = pl(), c = Ql(), u = I(() => c.toastCount.value > 0), d = q(), h = q(), p = q(!1);
    let v = !1;
    const y = /Key/g, w = /Digit/g, _ = I(() => o.value.join("+").replace(y, "").replace(w, "")), b = q();
    let f = null;
    const g = st();
    let E;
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
      o.value.length !== 0 && o.value.every((D) => V(X, D)) && ((j = g.value) == null || j.focus());
    }), Be(() => {
      c.onViewportChange(a.value), g.value = a.value, E = new MutationObserver(() => {
        const X = Ds(f);
        X instanceof HTMLElement ? g.value = X : g.value && (c.focused.value = !1, x.value = !0, $() || T(g.value));
      }), E.observe(Jt(b), { childList: !0 });
    }), bt(() => E == null ? void 0 : E.disconnect());
    const x = q(!1);
    fe(g, (X) => {
      const H = c.viewport.value;
      if (!(!X || X === H)) {
        if (!H) {
          c.onViewportChange(X);
          return;
        }
        $() || T(H), c.focused.value = X.contains(et()), x.value = !0, c.onViewportChange(X);
      }
    }, { flush: "post" }), fe([x, c.closingCount], ([X, H]) => {
      X && H === 0 && (c.hovering.value = !1, x.value = !1);
    }), fe(u, (X) => {
      X || (c.hovering.value = !1, c.focused.value = !1, x.value = !1);
    });
    function S(X) {
      c.isClosePausedRef.value || (X == null || X.dispatchEvent(new CustomEvent(Jr)), c.isClosePausedRef.value = !0);
    }
    function T(X) {
      c.isClosePausedRef.value && (X == null || X.dispatchEvent(new CustomEvent(Zr)), c.isClosePausedRef.value = !1);
    }
    function $() {
      return !c.disableWindowBlurPause.value && !document.hasFocus();
    }
    bo("focus", () => {
      p.value = !1;
      const X = g.value;
      u.value && X && (c.focused.value = X.contains(et())), U() || T(X);
    });
    function U() {
      const { focused: X, hovering: H, disableHoverPause: j, disableWindowBlurPause: D } = c;
      return X.value || v || !j.value && H.value && !x.value || !D.value && p.value;
    }
    fe([c.disableHoverPause, c.disableWindowBlurPause], () => {
      u.value && (U() ? S(g.value) : T(g.value));
    }), Bt((X) => {
      const H = g.value;
      if (u.value && H) {
        const j = () => S(H), D = () => {
          c.disableHoverPause.value || S(H);
        }, ne = () => {
          p.value = !0, c.disableWindowBlurPause.value || S(H);
        }, B = () => T(H), Z = () => {
          c.disableHoverPause.value && (v = !0, S(H));
        }, W = () => {
          v && (v = !1, U() || B());
        }, $e = (be) => {
          const Ie = !H.contains(be.relatedTarget), ot = c.disableWindowBlurPause.value && H.contains(et());
          Ie && !ot && (c.focused.value = !1, U() || B());
        }, De = () => {
          x.value = !0;
          const be = H.contains(et()), Ie = !c.disableWindowBlurPause.value && p.value;
          !be && !v && !Ie && B();
        }, Ae = () => {
          x.value = !1, c.hovering.value = !0;
        }, Ke = () => {
          c.focused.value = !0;
        }, Ce = (be) => {
          var We, Ue, k;
          const Ie = be.altKey || be.ctrlKey || be.metaKey;
          if (be.key === "Tab" && !Ie) {
            const P = et(), z = be.shiftKey;
            if (be.target === H && z) {
              (We = d.value) == null || We.focus();
              return;
            }
            const ie = J({ tabbingDirection: z ? "backwards" : "forwards" });
            Ai(Yf(ie, P)) ? be.preventDefault() : z ? (Ue = d.value) == null || Ue.focus() : (k = h.value) == null || k.focus();
          }
        };
        H.addEventListener("focusin", j), H.addEventListener("focusin", Ke), H.addEventListener("focusout", $e), H.addEventListener("pointermove", D), H.addEventListener("pointermove", Ae), H.addEventListener("pointerleave", De), H.addEventListener("keydown", Ce), H.addEventListener("pointerdown", Z), window.addEventListener("pointerup", W), window.addEventListener("pointercancel", W), window.addEventListener("blur", ne), X(() => {
          H.removeEventListener("focusin", j), H.removeEventListener("focusin", Ke), H.removeEventListener("focusout", $e), H.removeEventListener("pointermove", D), H.removeEventListener("pointermove", Ae), H.removeEventListener("pointerleave", De), H.removeEventListener("keydown", Ce), H.removeEventListener("pointerdown", Z), window.removeEventListener("pointerup", W), window.removeEventListener("pointercancel", W), window.removeEventListener("blur", ne), v = !1, $() || T(H);
        });
      }
    });
    function J({ tabbingDirection: X }) {
      const j = s().map((D) => D.ref).map((D) => {
        const ne = [D, ...Qi(D)];
        return X === "forwards" ? ne : ne.reverse();
      });
      return (X === "forwards" ? j.reverse() : j).flat();
    }
    return (X, H) => (C(), K(m(Jy), {
      ref_key: "branchRef",
      ref: b,
      role: "region",
      "aria-label": m(l) === void 0 ? m(n)("toastViewportLabel", { hotkey: _.value }) : typeof m(l) == "string" ? m(l).replace("{hotkey}", _.value) : m(l)(_.value),
      tabindex: "-1",
      style: Yt({ pointerEvents: u.value ? void 0 : "none" })
    }, {
      default: A(() => [
        u.value ? (C(), K(yc, {
          key: 0,
          ref: (j) => {
            j && (d.value = m(Jt)(j));
          },
          onFocusFromOutsideViewport: H[0] || (H[0] = () => {
            const j = J({ tabbingDirection: "forwards" });
            m(Ai)(j);
          })
        }, null, 512)) : te("v-if", !0),
        L(m(r), null, {
          default: A(() => [L(m(Te), ke({
            ref: O,
            tabindex: "-1",
            as: e.as,
            "as-child": e.asChild,
            "data-expanded": m(c).expanded.value ? "" : void 0,
            style: { "--reka-toast-frontmost-height": m(c).frontmostHeight.value ? `${m(c).frontmostHeight.value}px` : void 0 }
          }, X.$attrs), {
            default: A(() => [re(X.$slots, "default")]),
            _: 3
          }, 16, [
            "as",
            "as-child",
            "data-expanded",
            "style"
          ])]),
          _: 3
        }),
        u.value ? (C(), K(yc, {
          key: 1,
          ref: (j) => {
            j && (h.value = m(Jt)(j));
          },
          onFocusFromOutsideViewport: H[1] || (H[1] = () => {
            const j = J({ tabbingDirection: "backwards" });
            m(Ai)(j);
          })
        }, null, 512)) : te("v-if", !0)
      ]),
      _: 3
    }, 8, ["aria-label", "style"]));
  }
}), Qw = Zw;
const bc = Object.freeze({ tone: "success", duration: 0 }), e1 = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: bc.tone }, duration: { type: Number, default: bc.duration } },
  emits: ["dismiss"],
  setup(e) {
    return (t, n) => (C(), F(pe, null, [
      L(m(Xw), {
        duration: e.duration || 1 / 0,
        class: "lab-toast",
        "data-tone": e.tone,
        "onUpdate:open": n[0] || (n[0] = (o) => !o && t.$emit("dismiss"))
      }, {
        default: A(() => [
          L(m(Gw), null, {
            default: A(() => [
              he(G(e.message), 1)
            ]),
            _: 1
          }),
          L(m(zw), { "aria-label": "بستن" }, {
            default: A(() => [...n[1] || (n[1] = [
              he("×", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["duration", "data-tone"]),
      L(m(Qw), { class: "lab-toasts" })
    ], 64));
  }
}, fr = { fa: { requestError: "درخواست انجام نشد. دوباره تلاش کنید.", logout: "خروج انجام نشد. دوباره تلاش کنید.", login: "ایمیل یا رمز عبور درست نیست.", signup: "ایجاد حساب کاربری ممکن نشد. اطلاعات فرم را بررسی کنید.", rate: "کمی صبر کنید و دوباره تلاش کنید.", connection: "ارتباط با سرور برقرار نشد. دوباره تلاش کنید." } }, _c = document.documentElement.lang, ra = fr[_c] ?? fr[_c.split("-")[0]] ?? fr.fa, Tp = Symbol.for("carvanak.panel-feedback");
function La() {
  return pn(Tp);
}
class Wn extends Error {
}
async function Pp(e) {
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
    throw new Wn(await Pp(e) || ra.requestError);
}
const t1 = {
  class: "panel-feedback",
  dir: "rtl"
}, n1 = {
  __name: "PanelFeedback",
  setup(e) {
    const t = q([]);
    let n = 0;
    return cl(Tp, (o) => {
      !o || t.value.some((l) => l.message === o) || t.value.push({ message: o, id: ++n });
    }), (o, l) => (C(), K(m(Fw), { label: "پیام" }, {
      default: A(() => [
        re(o.$slots, "default"),
        (C(), K(ba, { to: "body" }, [
          N("div", t1, [
            t.value.length ? (C(), K(e1, {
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
}, pr = { fa: { selectAll: "انتخاب همهٔ مجوزها", title: "فهرست نقش‌ها", add: "افزودن نقش", edit: "ویرایش نقش", delete: "حذف نقش", view: "جزئیات نقش", name: "نام نقش", search: "جست‌وجوی مجوز", members: "کاربران", permissions: "مجوزها", empty: "مجوزی پیدا نشد.", invalid: "نام معتبر و حداقل یک مجوز انتخاب کنید.", failed: "عملیات انجام نشد. دوباره تلاش کنید." } }, wc = document.documentElement.lang, Tt = pr[wc] ?? pr[wc.split("-")[0]] ?? pr.fa, o1 = {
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
}), l1 = ["width", "height"], i1 = ["innerHTML"], a1 = ["href"], Me = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = pn("carvanak-icons", typeof icons > "u" ? null : icons);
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
      }, null, 8, i1)) : (C(), F("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, a1))
    ], 8, l1));
  }
};
function uo(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const r1 = {
  key: 0,
  class: "lab-caption"
}, s1 = ["disabled", "onClick"], u1 = ["disabled"], c1 = { key: 0 }, d1 = { key: 1 }, f1 = {
  key: 0,
  class: "lab-choice option-check",
  "aria-hidden": "true",
  inert: ""
}, Qs = {
  __name: "ComboBox",
  props: /* @__PURE__ */ At({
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
  emits: /* @__PURE__ */ At(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, o = q(), l = q(document.documentElement.dir || "rtl"), i = q(!1), a = q(!1);
    Be(() => {
      var _, b, f, g;
      l.value = getComputedStyle(o.value.$el.closest(".lab-combo").parentElement).direction, i.value = !!((b = (_ = o.value) == null ? void 0 : _.$el) != null && b.closest(".page-size")), a.value = !!((g = (f = o.value) == null ? void 0 : f.$el) != null && g.closest("dialog"));
    });
    const r = jt(e, "modelValue"), s = t, c = q(""), u = I(
      () => n.options.map(
        (_) => typeof _ == "string" ? { label: _, value: _ } : _
      )
    ), d = I(
      () => n.multiple ? r.value ?? [] : [r.value]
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
      n.navigation ? s("navigate", _) : r.value = _, c.value = "";
    }
    function y(_) {
      c.value = _, s("search", _);
    }
    function w() {
      n.multiple && !c.value && v(d.value.slice(0, -1));
    }
    return (_, b) => (C(), F(pe, null, [
      e.showLabel ? (C(), F("span", r1, G(e.label), 1)) : te("", !0),
      L(m(d_), {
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
        default: A(() => [
          L(m(p_), {
            ref_key: "anchor",
            ref: o,
            class: "lab-anchor"
          }, {
            default: A(() => [
              e.multiple ? (C(!0), F(pe, { key: 0 }, qe(d.value, (f) => (C(), F("button", {
                key: f,
                class: "lab-token",
                type: "button",
                disabled: e.disabled,
                onClick: Ge((g) => v(d.value.filter((E) => E !== f)), ["stop"])
              }, G(p(f)) + " × ", 9, s1))), 128)) : te("", !0),
              L(m(x_), {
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
                onClick: b[1] || (b[1] = Ge((f) => v(e.multiple ? [] : null), ["stop"]))
              }, " × ", 8, u1)) : te("", !0),
              L(m($_), { "aria-label": "گزینه‌ها" }, {
                default: A(() => [
                  L(Me, {
                    name: "chevron-down",
                    size: 16
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 512),
          L(m(I_), { disabled: a.value }, {
            default: A(() => [
              L(m(y_), {
                class: it(["lab-popup lab-options", { "lab-page-options": i.value }]),
                dir: l.value,
                position: "popper",
                "side-offset": 5,
                "collision-padding": 10
              }, {
                default: A(() => [
                  L(m(D_), null, {
                    default: A(() => [
                      e.loading ? (C(), F("p", c1, "در حال بارگذاری…")) : h.value.length ? (C(!0), F(pe, { key: 2 }, qe(h.value, ([f, g]) => (C(), K(m(w_), { key: f }, {
                        default: A(() => [
                          f ? (C(), K(m(T_), { key: 0 }, {
                            default: A(() => [
                              he(G(f), 1)
                            ]),
                            _: 2
                          }, 1024)) : te("", !0),
                          (C(!0), F(pe, null, qe(g, (E) => (C(), K(m(S_), {
                            key: E.value,
                            value: E.value,
                            disabled: E.disabled || !!(e.multiple && e.max && d.value.length >= e.max && !d.value.includes(E.value))
                          }, {
                            default: A(() => [
                              e.multiple ? (C(), F("span", f1, [
                                L(m(Sp), {
                                  as: "span",
                                  tabindex: "-1",
                                  "model-value": d.value.includes(E.value)
                                }, {
                                  default: A(() => [
                                    L(m(Ep), null, {
                                      default: A(() => [
                                        L(Me, {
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
                              he(" " + G(E.label), 1),
                              !i.value && !e.multiple ? (C(), K(m(O_), { key: 1 }, {
                                default: A(() => [
                                  L(Me, {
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
                      }, 1024))), 128)) : (C(), F("p", d1, "نتیجه‌ای پیدا نشد"))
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
    return Be(s), hn(s), (u, d) => (C(), F("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      N("span", {
        hidden: "",
        onChange: s,
        onInvalidCapture: d[0] || (d[0] = Ge((h) => {
          var p;
          return (p = t.value.querySelector("input")) == null ? void 0 : p.focus();
        }, ["prevent"]))
      }, [
        re(u.$slots, "default")
      ], 32),
      L(Qs, {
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
}, p1 = { class: "dt-photo" }, v1 = ["src", "alt"], Cc = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, n = q(!1);
    return fe(
      () => t.src,
      () => n.value = !1
    ), (o, l) => (C(), F("span", p1, [
      e.src && !n.value ? (C(), F("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: l[0] || (l[0] = (i) => n.value = !0)
      }, null, 40, v1)) : (C(), K(Me, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function h1(e, t, { search: n = "", filters: o = {}, sort: l = [], locale: i = "fa" }) {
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
function m1(e, t, n) {
  return n ? e.slice((t - 1) * n, t * n) : e;
}
function g1(e, t, n) {
  const o = e.find((i) => i.key === t), l = n ? e.slice() : [];
  return o ? o.desc ? l.filter((i) => i.key !== t) : n ? l.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...l, { key: t, desc: !1 }];
}
function y1(e, t) {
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
function gi(e, t = {}) {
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
const Qr = ({ skeleton: e, label: t = "در حال بارگذاری" }) => pt("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  pt("span", { class: e ? "ck-hidden" : "ck-spin" }),
  pt("span", { class: e ? "ck-hidden" : "" }, t)
]);
Qr.props = { skeleton: Boolean, label: String };
const Ip = ({ items: e, label: t = "مسیر صفحه" }) => pt(
  "nav",
  { "aria-label": t, class: "ck-path" },
  e.map(
    ({ text: n, href: o, onClick: l }, i) => i === e.length - 1 ? pt("span", { "aria-current": "page" }, n) : pt("a", { href: o, onClick: l }, n)
  )
);
Ip.props = ["items", "label"];
const vr = Object.freeze({
  edges: !0,
  locale: "fa",
  siblings: 1
}), b1 = {
  __name: "Pagination",
  props: /* @__PURE__ */ At({
    total: Number,
    edges: { type: Boolean, default: vr.edges },
    siblings: { type: Number, default: vr.siblings },
    label: { default: "صفحه‌بندی" },
    locale: { default: vr.locale }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = jt(e, "modelValue");
    return (n, o) => (C(), K(m(J_), {
      page: t.value,
      "onUpdate:page": o[0] || (o[0] = (l) => t.value = l),
      total: e.total,
      "items-per-page": 1,
      "aria-label": e.label,
      "show-edges": !1,
      "sibling-count": e.siblings
    }, {
      default: A(() => [
        L(m(iw), { class: "ck-pages lab-pages" }, {
          default: A(({ items: l }) => [
            e.edges ? (C(), K(m(Q_), {
              key: 0,
              "aria-label": "اول"
            }, {
              default: A(() => [...o[1] || (o[1] = [
                N("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  N("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
                ], -1)
              ])]),
              _: 1
            })) : te("", !0),
            L(m(dw), { "aria-label": "قبلی" }, {
              default: A(() => [
                L(Me, { name: "chevron-left" })
              ]),
              _: 1
            }),
            (C(!0), F(pe, null, qe(l, (i, a) => (C(), F(pe, { key: a }, [
              i.type === "page" ? (C(), K(m(rw), {
                key: 0,
                value: i.value,
                "aria-label": "صفحهٔ " + i.value.toLocaleString(e.locale)
              }, {
                default: A(() => [
                  he(G(i.value.toLocaleString(e.locale)), 1)
                ]),
                _: 2
              }, 1032, ["value", "aria-label"])) : (C(), K(m(G_), {
                key: 1,
                index: a
              }, {
                default: A(() => [...o[2] || (o[2] = [
                  he("…", -1)
                ])]),
                _: 1
              }, 8, ["index"]))
            ], 64))), 128)),
            L(m(uw), { "aria-label": "بعدی" }, {
              default: A(() => [
                L(Me, { name: "chevron-left" })
              ]),
              _: 1
            }),
            e.edges ? (C(), K(m(tw), {
              key: 1,
              "aria-label": "آخر"
            }, {
              default: A(() => [...o[3] || (o[3] = [
                N("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  N("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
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
}, _1 = ["role"], w1 = {
  "aria-hidden": "true",
  width: "100",
  height: "76",
  viewBox: "0 0 100 76",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": "2"
}, C1 = ["stroke"], x1 = {
  key: 0,
  d: "M69 40v7m0 5h.1"
}, k1 = {
  key: 1,
  d: "m79 56 10 10"
}, Rp = {
  __name: "Empty",
  props: { title: String, error: Boolean },
  setup(e) {
    return (t, n) => (C(), F("div", {
      class: "lab-result",
      role: e.error ? "alert" : "status"
    }, [
      re(t.$slots, "icon", {}, () => [
        (C(), F("svg", w1, [
          n[1] || (n[1] = Yd('<ellipse cx="49" cy="67" rx="38" ry="4" fill="var(--soft)"></ellipse><g stroke="var(--primary-text)"><path d="M22 20q0-5 5-5h13l6 7h27q5 0 5 5v30H22Z" fill="var(--primary-soft)"></path><rect x="30" y="12" width="37" height="41" rx="4" fill="var(--bg)" transform="rotate(-7 49 32)"></rect><path d="m38 23 19-2m-18 9 12-1" opacity=".6"></path><path d="M16 36q-1-4 4-4h52q4 0 5 4l4 24H25q-4 0-5-4Z" fill="var(--primary-soft)"></path></g><path d="M12 16h8m-4-4v8m62-8 3-4m3 11 5-1" stroke="var(--accent)"></path>', 3)),
          N("g", {
            stroke: e.error ? "var(--danger-text)" : "var(--primary-text)",
            "stroke-width": "3"
          }, [
            n[0] || (n[0] = N("circle", {
              cx: "69",
              cy: "46",
              r: "13",
              fill: "var(--bg)"
            }, null, -1)),
            e.error ? (C(), F("path", x1)) : (C(), F("path", k1))
          ], 8, C1)
        ]))
      ]),
      N("strong", null, G(e.title), 1),
      re(t.$slots, "default")
    ], 8, _1));
  }
}, S1 = ["name", "id", "aria-label", "placeholder", "onKeydown"], E1 = ["aria-label"], $p = {
  __name: "SearchBox",
  props: /* @__PURE__ */ At({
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
    const t = e, n = jt(e, "modelValue"), o = q(n.value), l = q();
    let i;
    fe(n, (c) => {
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
      class: "ck-search",
      onClick: u[2] || (u[2] = (d) => l.value.focus())
    }, [
      re(c.$slots, "default", {}, () => [
        e.icon ? (C(), K(Me, {
          key: 0,
          name: "search",
          size: 17
        })) : te("", !0)
      ]),
      Et(N("input", {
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
          ut(Ge(a, ["prevent"]), ["enter"]),
          ut(Ge(r, ["prevent"]), ["esc"])
        ]
      }, null, 40, S1), [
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
        N("svg", {
          "aria-hidden": "true",
          width: "16",
          height: "16",
          viewBox: "0 0 16 16"
        }, [
          N("path", {
            d: "M4 4l8 8m0-8-8 8",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round"
          })
        ], -1)
      ])], 8, E1)) : te("", !0)
    ]));
  }
}, hr = Object.freeze({
  tone: "primary",
  variant: "solid",
  size: "md",
  state: "normal"
}), O1 = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], A1 = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Le = {
  __name: "Button",
  props: {
    type: { default: "button" },
    tone: { default: hr.tone },
    variant: { default: hr.variant },
    size: { default: hr.size },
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
      e.busy ? (C(), F("span", A1)) : re(t.$slots, "icon", { key: 1 }),
      re(t.$slots, "default")
    ], 10, O1));
  }
}, yi = Object.freeze({
  drawer: !1,
  header: !0,
  close: !0,
  footer: !0
}), T1 = {
  key: 0,
  class: "dialog-head"
}, P1 = { class: "dialog-body" }, I1 = {
  key: 2,
  class: "dialog-actions"
}, al = {
  __name: "Overlay",
  props: /* @__PURE__ */ At({
    title: String,
    drawer: { type: Boolean, default: yi.drawer },
    header: { type: Boolean, default: yi.header },
    close: { type: Boolean, default: yi.close },
    footer: { type: Boolean, default: yi.footer },
    label: { type: String, default: "پنجره" }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = jt(e, "modelValue");
    let n;
    function o() {
      n = document.activeElement;
    }
    function l(i) {
      n != null && n.isConnected && (i.preventDefault(), n.focus());
    }
    return (i, a) => (C(), K(m(qy), {
      open: t.value,
      "onUpdate:open": a[0] || (a[0] = (r) => t.value = r)
    }, {
      default: A(() => [
        L(m(gb), null, {
          default: A(() => [
            L(m(vb), { class: "lab-mask" }),
            L(m(cb), {
              class: it(["lab-dialog", { "lab-drawer": e.drawer }]),
              "aria-describedby": void 0,
              onOpenAutoFocus: o,
              onCloseAutoFocus: l
            }, {
              default: A(() => [
                e.header && (e.title || e.close) ? (C(), F("div", T1, [
                  e.title ? (C(), K(m(lc), { key: 0 }, {
                    default: A(() => [
                      he(G(e.title), 1)
                    ]),
                    _: 1
                  })) : te("", !0),
                  e.close ? (C(), K(m(Ly), {
                    key: 1,
                    "aria-label": "بستن"
                  }, {
                    default: A(() => [...a[1] || (a[1] = [
                      he("×", -1)
                    ])]),
                    _: 1
                  })) : te("", !0)
                ])) : te("", !0),
                !e.header || !e.title ? (C(), K(m(lc), {
                  key: 1,
                  class: "dialog-hidden"
                }, {
                  default: A(() => [
                    he(G(e.label), 1)
                  ]),
                  _: 1
                })) : te("", !0),
                N("div", P1, [
                  re(i.$slots, "default")
                ]),
                e.footer && i.$slots.footer ? (C(), F("div", I1, [
                  re(i.$slots, "footer")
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
}, R1 = { class: "lab-choice" }, $1 = { key: 0 }, Xo = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ At({ kind: String, mixed: Boolean }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = jt(e, "modelValue");
    return (n, o) => (C(), F("label", R1, [
      e.kind === "switch" ? (C(), K(m(xw), ke({
        key: 0,
        modelValue: t.value,
        "onUpdate:modelValue": o[0] || (o[0] = (l) => t.value = l)
      }, n.$attrs), {
        default: A(() => [
          L(m(Sw))
        ]),
        _: 1
      }, 16, ["modelValue"])) : (C(), K(m(Sp), ke({ key: 1 }, n.$attrs, {
        "model-value": e.mixed ? "indeterminate" : t.value,
        "onUpdate:modelValue": o[1] || (o[1] = (l) => t.value = l)
      }), {
        default: A(() => [
          L(m(Ep), null, {
            default: A(() => [
              e.mixed ? (C(), F("span", $1, "−")) : (C(), K(Me, {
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
      re(n.$slots, "default")
    ]));
  }
}), F1 = Object.freeze({ calendar: "persian" }), Qn = 864e5, M1 = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), D1 = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), Lo = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function Na(e) {
  const {
    month: t,
    day: n,
    year: o
  } = Object.fromEntries(
    M1.formatToParts(e * Qn).map((l) => [l.type, Number(l.value)])
  );
  return { year: o, month: t, date: n };
}
const es = (e) => new Date(e * Qn).toISOString().slice(0, 10), bi = (e) => Date.parse(e + "T00:00:00Z") / Qn;
function mr() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / Qn;
}
function q1(e) {
  const { year: t, month: n, date: o } = Na(e);
  return Lo(
    [t, String(n).padStart(2, "0"), String(o).padStart(2, "0")].join(
      "/"
    )
  );
}
function Ba(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / Qn;
  return n - Na(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const xc = Ba(1200), kc = Ba(1600) - 1, gr = (e) => (e % 7 + 12) % 7;
function Fp(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function V1(e) {
  const t = Fp(e);
  if (!t) return null;
  const [n, o, l] = t;
  if (n < 1200 || n > 1599 || o < 1 || o > 12 || l < 1 || l > 31) return null;
  const i = Ba(n, o) + l - 1;
  return Na(i).month === o ? i : null;
}
const L1 = { months: D1, parts: Na, start: Ba, display: q1, parse: V1 }, Mp = {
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
    return Lo(es(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = Fp(e);
    if (!t) return null;
    const [n, o, l] = t;
    if (n < 1e3 || o < 1 || o > 12 || l < 1 || l > 31) return null;
    const i = Date.UTC(n, o - 1, l) / Qn;
    return Mp.parts(i).month === o ? i : null;
  }
}, N1 = { class: "ck-field" }, B1 = ["for"], j1 = { class: "ck-date" }, U1 = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], H1 = ["aria-label", "disabled"], K1 = ["id"], z1 = ["aria-label"], W1 = { class: "between" }, G1 = { class: "ck-month" }, Y1 = ["disabled"], X1 = ["value"], J1 = ["value", "disabled"], Z1 = ["value"], Q1 = ["value"], eC = ["disabled"], tC = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], nC = { class: "ck-actions" }, oC = ["disabled"], Sc = {
  __name: "DatePicker",
  props: /* @__PURE__ */ At({
    label: { default: "تاریخ" },
    calendar: { default: F1.calendar },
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
      () => t.calendar === "gregory" ? Mp : L1
    ), o = (D) => n.value.parts(D), l = (D, ne) => n.value.start(D, ne), i = (D) => n.value.display(D), a = (D) => n.value.parse(D), r = I(() => n.value.months), s = jt(e, "modelValue"), c = Wl(), u = q(), d = q(), h = q(""), p = q(""), v = q(mr()), y = q(mr()), w = I(
      () => t.min ? Math.max(xc, bi(t.min)) : xc
    ), _ = I(
      () => t.max ? Math.min(kc, bi(t.max)) : kc
    ), b = I(() => s.value ? bi(s.value) : null), f = I(() => o(v.value)), g = I(() => l(f.value.year, f.value.month)), E = I(
      () => f.value.month === 12 ? l(f.value.year + 1) : l(f.value.year, f.value.month + 1)
    ), O = I(
      () => Array.from(
        { length: Math.max(0, o(_.value).year - o(w.value).year + 1) },
        (D, ne) => o(w.value).year + ne
      )
    );
    function R(D) {
      return D >= w.value && D <= _.value;
    }
    function V(D = "") {
      var ne;
      p.value = D, (ne = d.value) == null || ne.setCustomValidity(D);
    }
    function x(D) {
      V(
        D == null ? h.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : R(D) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    fe(
      [s, d, n],
      ([D]) => {
        const ne = D ? bi(D) : null;
        h.value = ne === null ? "" : Number.isFinite(ne) ? i(ne) : D, D ? x(ne) : V();
      },
      { immediate: !0 }
    ), fe([w, _], () => x(a(h.value)));
    function S() {
      const D = a(h.value);
      x(D), p.value || (s.value = D === null ? "" : es(D), D !== null && (h.value = i(D)));
    }
    function T(D) {
      R(D) && (s.value = es(D), h.value = i(D), V(), u.value.close());
    }
    function $() {
      h.value = "", s.value = "", V(), u.value.close(), d.value.focus();
    }
    function U(D, ne = !0) {
      v.value = Math.max(w.value, Math.min(_.value, D)), ne && ze(() => {
        var B;
        return (B = u.value.querySelector('[tabindex="0"]')) == null ? void 0 : B.focus();
      });
    }
    function J() {
      y.value = mr(), u.value.showModal(), U(Number.isFinite(b.value) ? b.value : y.value);
    }
    function X(D, ne, B = !1) {
      const Z = ne === 12 ? l(D + 1) : l(D, ne + 1);
      U(Math.min(l(D, ne) + f.value.date - 1, Z - 1), B);
    }
    function H(D, ne = !1) {
      const { year: B, month: Z } = o(D > 0 ? E.value : g.value - 1);
      X(B, Z, ne);
    }
    function j(D) {
      const ne = v.value, B = getComputedStyle(u.value).direction === "rtl", Z = {
        ArrowLeft: B ? 1 : -1,
        ArrowRight: B ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -gr(ne),
        End: 6 - gr(ne)
      }[D.key];
      if (Z !== void 0) U(ne + Z);
      else if (["PageUp", "PageDown"].includes(D.key)) {
        const W = D.key === "PageUp" ? -1 : 1;
        D.shiftKey ? X(f.value.year + W, f.value.month, !0) : H(W, !0);
      } else return;
      D.preventDefault();
    }
    return (D, ne) => (C(), F("div", N1, [
      N("label", { for: m(c) }, G(e.label), 9, B1),
      N("div", j1, [
        Et(N("input", {
          ref_key: "input",
          ref: d,
          id: m(c),
          "onUpdate:modelValue": ne[0] || (ne[0] = (B) => h.value = B),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!p.value,
          "aria-describedby": m(c) + "hint",
          onInput: ne[1] || (ne[1] = (B) => V()),
          onInvalid: ne[2] || (ne[2] = (B) => x(a(h.value))),
          onBlur: S,
          onKeydown: [
            ut(Ge(S, ["prevent"]), ["enter"]),
            ut(Ge(J, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, U1), [
          [yo, h.value]
        ]),
        N("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || w.value > _.value,
          onClick: J
        }, [...ne[10] || (ne[10] = [
          N("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            N("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            N("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, H1)
      ]),
      N("small", {
        id: m(c) + "hint",
        "aria-live": "polite",
        class: it({ "ck-error": p.value })
      }, G(p.value || "سال / ماه / روز"), 11, K1),
      N("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: u,
        "aria-label": "انتخاب " + e.label,
        onClick: ne[9] || (ne[9] = Ge((B) => u.value.close(), ["self"]))
      }, [
        N("div", null, [
          N("div", W1, [
            N("strong", null, G(e.label), 1),
            N("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: ne[3] || (ne[3] = (B) => u.value.close())
            }, " × ")
          ]),
          N("div", G1, [
            N("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: g.value <= w.value,
              onClick: ne[4] || (ne[4] = (B) => H(-1))
            }, " ‹ ", 8, Y1),
            L(Yo, null, {
              default: A(() => [
                N("select", {
                  "aria-label": "ماه",
                  value: f.value.month,
                  onChange: ne[5] || (ne[5] = (B) => X(f.value.year, +B.target.value))
                }, [
                  (C(!0), F(pe, null, qe(r.value, (B, Z) => (C(), F("option", {
                    key: B,
                    value: Z + 1,
                    disabled: Z + 1 < (f.value.year === o(w.value).year ? o(w.value).month : 1) || Z + 1 > (f.value.year === o(_.value).year ? o(_.value).month : 12)
                  }, G(B), 9, J1))), 128))
                ], 40, X1)
              ]),
              _: 1
            }),
            L(Yo, null, {
              default: A(() => [
                N("select", {
                  "aria-label": "سال",
                  value: f.value.year,
                  onChange: ne[6] || (ne[6] = (B) => X(+B.target.value, f.value.month))
                }, [
                  (C(!0), F(pe, null, qe(O.value, (B) => (C(), F("option", {
                    key: B,
                    value: B
                  }, G(m(Lo)(B)), 9, Q1))), 128))
                ], 40, Z1)
              ]),
              _: 1
            }),
            N("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: E.value > _.value,
              onClick: ne[7] || (ne[7] = (B) => H(1))
            }, " › ", 8, eC)
          ]),
          N("div", {
            class: "ck-grid",
            onKeydown: j
          }, [
            (C(), F(pe, null, qe(["ش", "ی", "د", "س", "چ", "پ", "ج"], (B) => N("small", { key: B }, G(B), 1)), 64)),
            (C(!0), F(pe, null, qe(m(gr)(g.value), (B) => (C(), F("span", {
              key: "pad" + B
            }))), 128)),
            (C(!0), F(pe, null, qe(E.value - g.value, (B) => (C(), F("button", {
              type: "button",
              key: B,
              "aria-label": m(Lo)(B) + " " + r.value[f.value.month - 1] + " " + m(Lo)(f.value.year),
              tabindex: g.value + B - 1 === v.value ? 0 : -1,
              disabled: !R(g.value + B - 1),
              "aria-current": g.value + B - 1 === y.value ? "date" : void 0,
              "aria-pressed": g.value + B - 1 === b.value,
              onClick: (Z) => T(g.value + B - 1)
            }, G(m(Lo)(B)), 9, tC))), 128))
          ], 32),
          N("div", nC, [
            N("button", {
              type: "button",
              disabled: !R(y.value),
              onClick: ne[8] || (ne[8] = (B) => T(y.value))
            }, " امروز", 8, oC),
            e.required ? te("", !0) : (C(), F("button", {
              key: 0,
              type: "button",
              onClick: $
            }, " پاک کردن "))
          ])
        ])
      ], 8, z1)
    ]));
  }
}, lC = { class: "ck-field" }, iC = ["aria-required", "id", "aria-describedby", "aria-invalid"], aC = ["value"], rC = ["aria-required", "id", "aria-describedby", "aria-invalid"], sC = ["aria-required", "id", "aria-describedby", "aria-invalid"], uC = ["id", "role"], cC = { key: 1 }, Wt = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = jt(e, "modelValue"), n = Wl();
    return (o, l) => (C(), F("div", lC, [
      L(m(N_), { for: m(n) }, {
        default: A(() => [
          he(G(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (C(), K(Yo, { key: 0 }, {
        default: A(() => [
          Et(N("select", ke(o.$attrs, {
            "aria-required": !!o.$attrs.required || o.$attrs.required === "",
            id: m(n),
            "onUpdate:modelValue": l[0] || (l[0] = (i) => t.value = i),
            "aria-describedby": m(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (C(!0), F(pe, null, qe(e.options, (i) => (C(), F("option", {
              key: i,
              value: i
            }, G(i), 9, aC))), 128))
          ], 16, iC), [
            [Go, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? Et((C(), F("textarea", ke({ key: 1 }, o.$attrs, {
        "aria-required": !!o.$attrs.required || o.$attrs.required === "",
        id: m(n),
        "onUpdate:modelValue": l[1] || (l[1] = (i) => t.value = i),
        "aria-describedby": m(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, rC)), [
        [yo, t.value]
      ]) : Et((C(), F("input", ke({ key: 2 }, o.$attrs, {
        "aria-required": !!o.$attrs.required || o.$attrs.required === "",
        id: m(n),
        "onUpdate:modelValue": l[2] || (l[2] = (i) => t.value = i),
        "aria-describedby": m(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, sC)), [
        [Ps, t.value]
      ]),
      re(o.$slots, "action", { id: m(n) }),
      Et(N("small", {
        id: m(n) + "-hint",
        class: it({ "ck-error": e.error }),
        role: e.error ? "alert" : e.help ? "status" : void 0
      }, [
        !e.error && e.help ? re(o.$slots, "hintIcon", { key: 0 }) : te("", !0),
        he(G(e.error || e.help), 1),
        e.counter && !e.error && o.$attrs.maxlength ? (C(), F("span", cC, G(String(t.value ?? "").length) + " از " + G(o.$attrs.maxlength) + " نویسه", 1)) : te("", !0)
      ], 10, uC), [
        [Dt, e.error || e.help || e.counter]
      ])
    ]));
  }
}), dC = { key: 0 }, fC = { key: 1 }, pC = { class: "row" }, vC = {
  __name: "TableFilters",
  props: /* @__PURE__ */ At({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ At(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, o = jt(e, "modelValue"), l = t, i = q({});
    fe(o, (r) => {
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
    return (r, s) => (C(), K(al, {
      modelValue: o.value,
      "onUpdate:modelValue": s[1] || (s[1] = (c) => o.value = c),
      drawer: "",
      title: "فیلتر ستون‌ها"
    }, {
      default: A(() => [
        o.value ? (C(), F("form", {
          key: 0,
          class: "lab-filter",
          onSubmit: Ge(a, ["prevent"])
        }, [
          (C(!0), F(pe, null, qe(e.columns, (c) => (C(), F(pe, {
            key: c.key
          }, [
            c.options ? (C(), F("div", dC, [
              L(Qs, {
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
            ])) : c.type === "date" || c.type === "number" ? (C(), F("fieldset", fC, [
              N("legend", null, G(c.label), 1),
              c.type === "date" ? (C(), F(pe, { key: 0 }, [
                L(Sc, {
                  label: "از تاریخ",
                  modelValue: i.value[c.key].min,
                  "onUpdate:modelValue": (u) => i.value[c.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                L(Sc, {
                  label: "تا تاریخ",
                  min: i.value[c.key].min,
                  modelValue: i.value[c.key].max,
                  "onUpdate:modelValue": (u) => i.value[c.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (C(), F(pe, { key: 1 }, [
                L(Wt, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: i.value[c.key].min,
                  "onUpdate:modelValue": (u) => i.value[c.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                L(Wt, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: i.value[c.key].min,
                  modelValue: i.value[c.key].max,
                  "onUpdate:modelValue": (u) => i.value[c.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (C(), K(Wt, {
              key: 2,
              label: c.label,
              modelValue: i.value[c.key],
              "onUpdate:modelValue": (u) => i.value[c.key] = u
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          N("div", pC, [
            L(Le, { type: "submit" }, {
              default: A(() => [...s[2] || (s[2] = [
                he("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            L(Le, {
              variant: "ghost",
              onClick: s[0] || (s[0] = (c) => {
                l("apply", {}), o.value = !1;
              })
            }, {
              default: A(() => [...s[3] || (s[3] = [
                he("پاک کردن همه", -1)
              ])]),
              _: 1
            })
          ])
        ], 32)) : te("", !0)
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}, hC = ["data-view", "data-density"], mC = { class: "dt-head" }, gC = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, yC = ["title", "aria-label", "aria-pressed", "onClick"], bC = {
  key: 0,
  class: "dt-tools dt-primary"
}, _C = ["value"], wC = { key: 0 }, CC = ["aria-expanded"], xC = { class: "lab-layout" }, kC = { key: 0 }, SC = { key: 1 }, EC = { key: 1 }, OC = ["disabled", "aria-pressed", "onClick"], AC = ["disabled", "aria-label", "onClick"], TC = ["disabled", "aria-label", "onClick"], PC = { key: 3 }, IC = { class: "layout-actions" }, RC = {
  key: 3,
  class: "dt-tools"
}, $C = ["onClick"], FC = {
  key: 4,
  class: "dt-tools dt-selection"
}, MC = {
  key: 5,
  class: "dt-cardtools"
}, DC = { key: 0 }, qC = ["disabled", "checked", "indeterminate"], VC = ["onClick"], LC = {
  key: 6,
  class: "dt-records"
}, NC = ["onClick"], BC = { class: "dt-record-top" }, jC = ["type", "name", "aria-label", "checked", "onChange"], UC = { class: "dt-record-title" }, HC = {
  key: 2,
  class: "record-actions"
}, KC = ["aria-expanded", "onClick"], zC = {
  key: 1,
  class: "dt-description"
}, WC = ["aria-label", "aria-busy"], GC = ["aria-label"], YC = {
  key: 0,
  style: { width: "48px" }
}, XC = {
  key: 1,
  style: { width: "48px" }
}, JC = {
  key: 0,
  scope: "col"
}, ZC = ["disabled", "checked", "indeterminate"], QC = {
  key: 1,
  class: "ck-hidden"
}, ex = {
  key: 1,
  scope: "col"
}, tx = ["aria-sort"], nx = ["onClick", "title"], ox = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], lx = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, ix = { key: 0 }, ax = ["onClick"], rx = { key: 0 }, sx = ["type", "name", "aria-label", "checked", "onChange"], ux = { key: 1 }, cx = ["aria-label", "aria-expanded", "onClick"], dx = {
  key: 2,
  class: "dt-actions"
}, fx = { class: "record-actions" }, px = { key: 0 }, vx = ["colspan"], hx = { class: "dt-message" }, mx = {
  key: 9,
  class: "dt-message"
}, gx = {
  key: 10,
  class: "dt-message"
}, yx = {
  key: 11,
  class: "dt-foot"
}, bx = {
  key: 0,
  class: "page-size"
}, _x = ["value"], wx = { "aria-live": "polite" }, Dp = {
  __name: "DataTable",
  props: /* @__PURE__ */ At({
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
  emits: /* @__PURE__ */ At(["open", "retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const n = wd(), o = e, l = t;
    function i(le, ee) {
      var M;
      !le.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((M = window.getSelection()) != null && M.toString()) && l("open", ee);
    }
    const a = jt(e, "selected"), r = I(() => ({
      ...o1,
      ...o.features
    })), s = q(!1), c = Wl(), u = q(1), d = q(o.sizes[0]), h = q(""), p = q({}), v = q([]), y = q(/* @__PURE__ */ new Set()), w = q(!1), _ = q(!1), b = st({ rows: [], total: 0 }), f = q(!1), g = q(!1), E = q(0), O = I(() => o.loading || f.value), R = I(
      () => o.error || (g.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), V = (le) => le.toLocaleString(o.locale), x = (le) => le[o.rowKey], S = I(
      () => o.columns.filter((le) => le.filterable !== !1)
    ), T = I((le) => {
      const ee = {
        locale: o.locale,
        search: r.value.search ? h.value : "",
        sort: r.value.sort ? v.value : [],
        filters: r.value.filters ? { ...p.value } : {}
      };
      return le && le.search === ee.search && le.locale === ee.locale && JSON.stringify(le.sort) === JSON.stringify(ee.sort) && JSON.stringify(le.filters) === JSON.stringify(ee.filters) ? le : ee;
    }), $ = I(() => [...o.sizes].sort((le, ee) => le - ee)), U = I(() => r.value.pagination ? d.value : 0);
    fe(
      [T, U],
      () => {
        u.value = 1, y.value.clear();
      },
      { flush: "sync" }
    ), fe(
      () => o.sizes,
      (le) => {
        le.includes(d.value) || (d.value = le[0]);
      }
    ), fe(
      () => r.value.selection,
      () => a.value = []
    ), fe(
      () => r.value.multiSort,
      (le) => {
        le || (v.value = v.value.slice(0, 1));
      }
    );
    const J = I(
      () => o.loadPage ? b.value.rows : h1(o.rows, o.columns, T.value)
    ), X = I(
      () => o.loadPage ? b.value.total : J.value.length
    ), H = I(
      () => U.value ? Math.max(1, Math.ceil(X.value / U.value)) : 1
    );
    fe([u], () => y.value.clear()), fe(H, (le) => {
      u.value > le && (u.value = le);
    });
    const j = I(
      () => o.loadPage ? J.value : m1(J.value, u.value, U.value)
    );
    fe(j, (le) => l("visible", le), { immediate: !0 }), fe(
      [() => o.loadPage, T, u, U, E],
      async ([le, ee, M, Oe], Ct, gl) => {
        if (f.value = !1, g.value = !1, !le) return;
        const lo = new AbortController();
        gl(() => lo.abort()), f.value = !0;
        try {
          const io = await le(
            {
              ...ee,
              sort: JSON.parse(JSON.stringify(ee.sort)),
              filters: JSON.parse(JSON.stringify(ee.filters)),
              page: M,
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
    function D() {
      E.value++, l("retry");
    }
    const ne = I(() => new Set(a.value)), B = I(
      () => j.value.filter((le) => ne.value.has(x(le))).length
    );
    function Z(le) {
      const ee = new Set(a.value);
      for (const M of j.value)
        le ? ee.add(x(M)) : ee.delete(x(M));
      a.value = [...ee];
    }
    function W(le, ee) {
      const M = x(le);
      a.value = r.value.selection === "single" ? [M] : ee ? [...a.value, M] : a.value.filter((Oe) => Oe !== M);
    }
    function $e(le) {
      y.value.has(le) ? y.value.delete(le) : y.value.add(le);
    }
    const De = I(
      () => o.storageKey && r.value.persist ? "ck:table:1:" + o.storageKey : null
    ), Ae = q(!0);
    function Ke() {
      try {
        return De.value ? JSON.parse(localStorage.getItem(De.value)) : null;
      } catch {
        return Ae.value = !1, null;
      }
    }
    const Ce = Ke();
    o.sizes.includes(Ce == null ? void 0 : Ce.size) && (d.value = Ce.size);
    const be = q(gi(o.columns, Ce));
    fe(De, () => {
      Ae.value = !0;
      const le = Ke();
      be.value = gi(o.columns, le), d.value = o.sizes.includes(le == null ? void 0 : le.size) ? le.size : o.sizes[0];
    }), fe(
      () => o.columns,
      (le) => be.value = gi(le, be.value)
    );
    const Ie = q(!1);
    fe(
      [be, d, Ie],
      ([le, ee, M]) => {
        if (De.value && !M)
          try {
            localStorage.setItem(De.value, JSON.stringify({ ...le, size: ee })), Ae.value = !0;
          } catch {
            Ae.value = !1;
          }
      },
      { deep: !0 }
    );
    const ot = I(
      () => ["density", "hide", "reorder", "pin"].some((le) => r.value[le])
    ), We = I(() => new Map(o.columns.map((le) => [le.key, le]))), Ue = I(() => r.value.pin ? be.value.pin : null), k = I(() => (r.value.reorder ? be.value.order : [...We.value.keys()]).filter((ee) => !r.value.hide || !be.value.hidden.includes(ee)).map((ee) => We.value.get(ee)).sort((ee, M) => +(M.key === Ue.value) - +(ee.key === Ue.value))), P = I(() => k.value.map((le) => le.key)), z = I(() => r.value.csv || r.value.sort && r.value.multiSort && !n.sortTools), oe = I(
      () => +!!r.value.selection + +!!r.value.details + +!!r.value.actions
    ), Q = I(() => {
      const le = r.value.reorder ? be.value.order : [...We.value.keys()];
      return Ue.value ? [Ue.value, ...le.filter((ee) => ee !== Ue.value)] : le;
    });
    function ie(le, ee) {
      const M = [...Q.value];
      !M[le + ee] || M[le] === Ue.value || M[le + ee] === Ue.value || (M.splice(le + ee, 0, ...M.splice(le, 1)), be.value.order = M);
    }
    function ve(le) {
      le.some((ee) => We.value.has(ee)) && (be.value.hidden = be.value.order.filter((ee) => !le.includes(ee)), be.value.hidden.includes(Ue.value) && (be.value.pin = null));
    }
    function ce() {
      be.value = gi(o.columns), d.value = o.sizes[0];
    }
    function ue(le) {
      return r.value.resize ? be.value.widths[le.key] : le.width || 150;
    }
    function se(le, ee) {
      be.value.widths[le.key] = Math.max(100, Math.min(600, ee));
    }
    function xe(le) {
      return getComputedStyle(le).direction === "rtl";
    }
    function ge(le, ee) {
      const M = le.currentTarget, Oe = xe(M) ? -1 : 1, Ct = ue(ee), gl = le.clientX;
      M.setPointerCapture(le.pointerId), Ie.value = !0, M.onpointermove = (lo) => se(ee, Ct + Oe * (lo.clientX - gl)), M.onlostpointercapture = () => {
        M.onpointermove = null, Ie.value = !1;
      };
    }
    function _e(le) {
      return T.value.sort.find((ee) => ee.key === le.key);
    }
    function Y() {
      v.value = [];
    }
    function ae(le, ee) {
      v.value = g1(
        v.value,
        le.key,
        r.value.multiSort && (ee.shiftKey || s.value)
      );
    }
    function de() {
      const le = y1(
        o.loadPage ? j.value : J.value,
        k.value.filter((M) => M.exportable !== !1)
      ), ee = document.createElement("a");
      ee.href = URL.createObjectURL(
        new Blob([le], { type: "text/csv;charset=utf-8" })
      ), ee.download = o.title + ".csv", ee.click(), setTimeout(() => URL.revokeObjectURL(ee.href), 1e3);
    }
    const ye = q(), Ee = q(1 / 0), Re = q(""), Ne = q(!1), je = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, ht = I(() => k.value.reduce(
      (le, ee) => le + ue(ee),
      oe.value * 48 + (r.value.actions ? o.actionWidth - 48 : 0)
    )), Ut = I(
      () => o.views.length === 1 && o.views[0] === "table" ? Ee.value < Math.min(ht.value, 768) && !r.value.details : Ee.value < 580 && o.views.includes("cards")
    ), Ze = I(
      () => o.views.includes(Re.value) ? Re.value : Ut.value ? "cards" : o.views[0] || "table"
    );
    let ct;
    Be(() => {
      o.views.includes("table") && (ct = new ResizeObserver(
        ([le]) => Ee.value = le.contentRect.width
      ), ct.observe(ye.value));
    }), _t(() => ct == null ? void 0 : ct.disconnect());
    const Ht = I(() => o.imageKey && r.value.images !== !1), wt = q("");
    return (le, ee) => (C(), F("section", {
      ref_key: "host",
      ref: ye,
      class: it(["dt", { "dt-more": Ne.value }]),
      "data-view": Ze.value,
      "data-density": r.value.density ? be.value.density : "normal"
    }, [
      N("div", mC, [
        N("h2", null, G(e.title), 1),
        e.views.length > 1 ? (C(), F("div", gC, [
          (C(!0), F(pe, null, qe(e.views, (M) => (C(), F("button", {
            type: "button",
            key: M,
            title: je[M][0],
            "aria-label": je[M][0],
            "aria-pressed": Ze.value === M,
            onClick: (Oe) => Re.value = M
          }, [
            L(Me, {
              name: je[M][1],
              size: 17
            }, null, 8, ["name"]),
            N("span", null, G(je[M][0]), 1)
          ], 8, yC))), 128))
        ])) : te("", !0),
        r.value.sort && r.value.multiSort && Ze.value === "table" ? re(le.$slots, "sortTools", {
          key: 1,
          clear: Y,
          orders: T.value.sort
        }) : te("", !0),
        re(le.$slots, "toolbar")
      ]),
      r.value.search || r.value.filters || ot.value || r.value.csv || r.value.sort && (r.value.multiSort || Ze.value !== "table") ? (C(), F("div", bC, [
        r.value.search ? (C(), K($p, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: h.value,
          "onUpdate:modelValue": ee[0] || (ee[0] = (M) => h.value = M),
          label: "جست‌وجو در " + e.title
        }, null, 8, ["clear-label", "delay", "modelValue", "label"])) : te("", !0),
        Ze.value !== "table" && r.value.sort ? (C(), K(Yo, {
          key: 1,
          class: "dt-sort"
        }, {
          default: A(() => [
            Et(N("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": ee[1] || (ee[1] = (M) => wt.value = M),
              onChange: ee[2] || (ee[2] = (M) => {
                wt.value ? ae(We.value.get(wt.value), M) : v.value = [], wt.value = "";
              })
            }, [
              ee[19] || (ee[19] = N("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (C(!0), F(pe, null, qe(k.value.filter((M) => M.sortable !== !1), (M) => (C(), F("option", {
                key: M.key,
                value: M.key
              }, G(M.label) + " " + G(_e(M) ? _e(M).desc ? "↓" : "↑" : ""), 9, _C))), 128))
            ], 544), [
              [Go, wt.value]
            ])
          ]),
          _: 1
        })) : te("", !0),
        r.value.filters ? (C(), K(Le, {
          key: 2,
          class: "grid-filter",
          size: "sm",
          variant: e.toolVariant,
          "aria-expanded": _.value,
          onClick: ee[3] || (ee[3] = (M) => {
            _.value = !_.value, w.value = !1, Ne.value = !1;
          })
        }, {
          default: A(() => [
            L(Me, {
              name: "funnel",
              size: 16
            }),
            ee[20] || (ee[20] = he("فیلتر ", -1)),
            Object.keys(p.value).length ? (C(), F("span", wC, G(V(Object.keys(p.value).length)), 1)) : te("", !0)
          ]),
          _: 1
        }, 8, ["variant", "aria-expanded"])) : te("", !0),
        z.value ? (C(), F("button", {
          key: 3,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": Ne.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: ee[4] || (ee[4] = (M) => {
            Ne.value = !Ne.value, w.value = !1, _.value = !1;
          })
        }, [
          L(Me, { name: "ellipsis" })
        ], 8, CC)) : te("", !0),
        r.value.sort && r.value.multiSort && !le.$slots.sortTools ? Et((C(), K(Le, {
          key: 4,
          class: "dt-extra",
          "aria-pressed": s.value,
          size: "sm",
          variant: s.value ? "soft" : "outline",
          onClick: ee[5] || (ee[5] = (M) => s.value = !s.value)
        }, {
          default: A(() => [
            L(Me, {
              name: "list-filter",
              size: 16
            }),
            ee[21] || (ee[21] = he("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [Dt, Ne.value]
        ]) : te("", !0),
        ot.value ? Et((C(), K(Le, {
          key: 5,
          class: it({ "dt-extra": z.value }),
          size: "sm",
          variant: e.toolVariant,
          "aria-expanded": w.value,
          onClick: ee[6] || (ee[6] = (M) => {
            w.value = !w.value, _.value = !1;
          })
        }, {
          default: A(() => [
            L(Me, {
              name: "sliders-horizontal",
              size: 16
            }),
            ee[22] || (ee[22] = he("نمایش", -1))
          ]),
          _: 1
        }, 8, ["class", "variant", "aria-expanded"])), [
          [Dt, Ne.value || !z.value]
        ]) : te("", !0),
        r.value.csv ? Et((C(), K(Le, {
          key: 6,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: O.value || !!R.value || !j.value.length,
          onClick: de
        }, {
          default: A(() => [
            L(Me, {
              name: "download",
              size: 16
            }),
            he(G(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [Dt, Ne.value]
        ]) : te("", !0)
      ])) : te("", !0),
      r.value.filters ? (C(), K(vC, {
        key: 1,
        modelValue: _.value,
        "onUpdate:modelValue": ee[7] || (ee[7] = (M) => _.value = M),
        columns: S.value,
        filters: p.value,
        onApply: ee[8] || (ee[8] = (M) => p.value = M)
      }, null, 8, ["modelValue", "columns", "filters"])) : te("", !0),
      w.value ? re(le.$slots, "displaySettings", {
        key: 2,
        pinned: Ue.value,
        ordered: Q.value,
        shown: P.value,
        choose: ve,
        prefs: be.value,
        features: r.value,
        move: ie,
        reset: ce,
        saved: Ae.value,
        close: () => w.value = !1
      }, () => [
        L(al, {
          drawer: "",
          title: "تنظیمات نمایش",
          "model-value": !0,
          "onUpdate:modelValue": ee[11] || (ee[11] = (M) => w.value = !1)
        }, {
          default: A(() => [
            N("div", xC, [
              r.value.density ? (C(), F("label", kC, [
                ee[24] || (ee[24] = he("تراکم ردیف‌ها ", -1)),
                L(Yo, null, {
                  default: A(() => [
                    Et(N("select", {
                      "aria-label": "تراکم ردیف‌ها",
                      "onUpdate:modelValue": ee[9] || (ee[9] = (M) => be.value.density = M)
                    }, [...ee[23] || (ee[23] = [
                      N("option", { value: "compact" }, "فشرده", -1),
                      N("option", { value: "normal" }, "معمولی", -1),
                      N("option", { value: "comfortable" }, "باز", -1)
                    ])], 512), [
                      [Go, be.value.density]
                    ])
                  ]),
                  _: 1
                })
              ])) : te("", !0),
              r.value.hide || r.value.reorder || r.value.pin ? (C(), F("strong", SC, "چیدمان ستون‌ها")) : te("", !0),
              r.value.hide || r.value.reorder || r.value.pin ? (C(), K(hf, {
                key: 2,
                tag: "div",
                name: "position",
                class: "lab-positions"
              }, {
                default: A(() => [
                  (C(!0), F(pe, null, qe(Q.value, (M, Oe) => (C(), F("div", {
                    key: M,
                    class: "lab-position"
                  }, [
                    r.value.hide ? (C(), K(Xo, {
                      key: 0,
                      "model-value": P.value.includes(M),
                      disabled: P.value.length === 1 && P.value.includes(M),
                      "onUpdate:modelValue": (Ct) => ve(Ct ? [...P.value, M] : P.value.filter((gl) => gl !== M))
                    }, {
                      default: A(() => [
                        he(G(We.value.get(M).label), 1)
                      ]),
                      _: 2
                    }, 1032, ["model-value", "disabled", "onUpdate:modelValue"])) : (C(), F("span", EC, G(We.value.get(M).label), 1)),
                    r.value.pin ? (C(), F("button", {
                      key: 2,
                      disabled: r.value.hide && be.value.hidden.includes(M),
                      "aria-pressed": be.value.pin === M,
                      onClick: (Ct) => be.value.pin = be.value.pin === M ? null : M
                    }, G(be.value.pin === M ? "آزاد کردن" : "ثابت"), 9, OC)) : te("", !0),
                    r.value.reorder ? (C(), F(pe, { key: 3 }, [
                      N("button", {
                        disabled: !Oe || Q.value[Oe - 1] === Ue.value,
                        "aria-label": "بالا بردن " + We.value.get(M).label,
                        onClick: (Ct) => ie(Oe, -1)
                      }, "↑", 8, AC),
                      N("button", {
                        disabled: M === Ue.value || Oe === Q.value.length - 1,
                        "aria-label": "پایین بردن " + We.value.get(M).label,
                        onClick: (Ct) => ie(Oe, 1)
                      }, "↓", 8, TC)
                    ], 64)) : te("", !0)
                  ]))), 128))
                ]),
                _: 1
              })) : te("", !0),
              Ae.value ? te("", !0) : (C(), F("p", PC, "ذخیرهٔ محلی در دسترس نیست.")),
              N("div", IC, [
                L(Le, {
                  variant: "ghost",
                  onClick: ce
                }, {
                  default: A(() => [...ee[25] || (ee[25] = [
                    he("بازنشانی نمایش", -1)
                  ])]),
                  _: 1
                }),
                L(Le, {
                  onClick: ee[10] || (ee[10] = (M) => w.value = !1)
                }, {
                  default: A(() => [...ee[26] || (ee[26] = [
                    he("پایان", -1)
                  ])]),
                  _: 1
                })
              ])
            ])
          ]),
          _: 1
        })
      ]) : te("", !0),
      Object.keys(T.value.filters).length ? (C(), F("div", RC, [
        (C(!0), F(pe, null, qe(Object.keys(T.value.filters), (M) => {
          var Oe;
          return C(), F("button", {
            type: "button",
            class: "pill",
            key: M,
            onClick: (Ct) => delete p.value[M]
          }, G((Oe = We.value.get(M)) == null ? void 0 : Oe.label) + " × ", 9, $C);
        }), 128))
      ])) : te("", !0),
      a.value.length && r.value.selection ? (C(), F("div", FC, [
        N("strong", null, G(V(a.value.length)) + " انتخاب", 1),
        r.value.bulk && !O.value && !R.value ? re(le.$slots, "bulk", {
          key: 0,
          ids: a.value
        }) : te("", !0),
        N("button", {
          type: "button",
          onClick: ee[12] || (ee[12] = (M) => a.value = [])
        }, "لغو انتخاب")
      ])) : te("", !0),
      Ze.value !== "table" && (r.value.selection === "multiple" || T.value.sort.length) ? (C(), F("div", MC, [
        r.value.selection === "multiple" ? (C(), F("label", DC, [
          N("input", {
            type: "checkbox",
            disabled: O.value || !!R.value || !j.value.length,
            checked: !!j.value.length && B.value === j.value.length,
            indeterminate: B.value > 0 && B.value < j.value.length,
            onChange: ee[13] || (ee[13] = (M) => Z(M.target.checked))
          }, null, 40, qC),
          ee[27] || (ee[27] = he(" انتخاب صفحه", -1))
        ])) : te("", !0),
        (C(!0), F(pe, null, qe(T.value.sort, (M) => (C(), F("button", {
          key: M.key,
          type: "button",
          class: "pill",
          onClick: (Oe) => ae(We.value.get(M.key), Oe)
        }, G(We.value.get(M.key).label) + " " + G(M.desc ? "↓" : "↑"), 9, VC))), 128)),
        T.value.sort.length ? (C(), F("button", {
          key: 1,
          type: "button",
          onClick: ee[14] || (ee[14] = (M) => v.value = [])
        }, " پاک کردن ترتیب ")) : te("", !0)
      ])) : te("", !0),
      Ze.value !== "table" && !O.value && !R.value && j.value.length ? (C(), F("div", LC, [
        (C(!0), F(pe, null, qe(j.value, (M) => (C(), F("article", {
          onClick: (Oe) => i(Oe, M),
          key: x(M),
          class: it({ "dt-chosen": ne.value.has(x(M)) })
        }, [
          N("div", BC, [
            r.value.selection ? (C(), F("input", {
              key: 0,
              type: r.value.selection === "single" ? "radio" : "checkbox",
              name: m(c),
              "aria-label": "انتخاب " + x(M),
              checked: ne.value.has(x(M)),
              onChange: (Oe) => W(M, Oe.target.checked)
            }, null, 40, jC)) : te("", !0),
            Ht.value ? (C(), K(Cc, {
              key: 1,
              src: M[e.imageKey],
              alt: M[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : te("", !0),
            N("div", UC, [
              re(le.$slots, "heading", { row: M }, () => [
                re(le.$slots, "cell-" + k.value[0].key, {
                  row: M,
                  value: M[k.value[0].key]
                }, () => [
                  N("bdi", null, G(k.value[0].format ? k.value[0].format(M[k.value[0].key]) : M[k.value[0].key] ?? "—"), 1)
                ])
              ])
            ]),
            r.value.actions ? (C(), F("div", HC, [
              re(le.$slots, "actions", { row: M })
            ])) : te("", !0)
          ]),
          N("dl", null, [
            (C(!0), F(pe, null, qe(k.value.slice(1), (Oe) => (C(), F("div", {
              key: Oe.key
            }, [
              N("dt", null, G(Oe.label), 1),
              N("dd", null, [
                re(le.$slots, "cell-" + Oe.key, {
                  row: M,
                  value: M[Oe.key]
                }, () => [
                  N("bdi", null, G(Oe.format ? Oe.format(M[Oe.key]) : M[Oe.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          r.value.details ? (C(), F("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": y.value.has(x(M)),
            onClick: (Oe) => $e(x(M))
          }, [
            he(G(y.value.has(x(M)) ? "بستن جزئیات" : "جزئیات"), 1),
            L(Me, {
              name: "chevron-down",
              size: 15
            })
          ], 8, KC)) : te("", !0),
          r.value.details && y.value.has(x(M)) ? (C(), F("div", zC, [
            re(le.$slots, "details", { row: M })
          ])) : te("", !0)
        ], 10, NC))), 128))
      ])) : te("", !0),
      Ze.value === "table" ? (C(), F("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": O.value
      }, [
        N("table", {
          "aria-label": e.title,
          class: it({ "dt-sticky": r.value.sticky }),
          style: Yt({
            width: ht.value + "px"
          })
        }, [
          N("colgroup", null, [
            r.value.selection ? (C(), F("col", YC)) : te("", !0),
            r.value.details ? (C(), F("col", XC)) : te("", !0),
            (C(!0), F(pe, null, qe(k.value, (M) => (C(), F("col", {
              key: M.key,
              style: Yt({ width: ue(M) + "px" })
            }, null, 4))), 128)),
            r.value.actions ? (C(), F("col", {
              key: 2,
              style: Yt({ width: e.actionWidth + "px" })
            }, null, 4)) : te("", !0)
          ]),
          N("thead", null, [
            N("tr", null, [
              r.value.selection ? (C(), F("th", JC, [
                r.value.selection === "multiple" ? (C(), F("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: O.value || !!R.value || !j.value.length,
                  checked: !!j.value.length && B.value === j.value.length,
                  indeterminate: B.value > 0 && B.value < j.value.length,
                  onChange: ee[15] || (ee[15] = (M) => Z(M.target.checked))
                }, null, 40, ZC)) : (C(), F("span", QC, "انتخاب"))
              ])) : te("", !0),
              r.value.details ? (C(), F("th", ex, [...ee[28] || (ee[28] = [
                N("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : te("", !0),
              (C(!0), F(pe, null, qe(k.value, (M) => {
                var Oe;
                return C(), F("th", {
                  key: M.key,
                  scope: "col",
                  class: it({ "dt-pin": Ue.value === M.key }),
                  "aria-sort": _e(M) && ((Oe = T.value.sort[0]) == null ? void 0 : Oe.key) === M.key ? _e(M).desc ? "descending" : "ascending" : void 0
                }, [
                  r.value.sort && M.sortable !== !1 ? (C(), F("button", {
                    key: 0,
                    type: "button",
                    onClick: (Ct) => ae(M, Ct),
                    title: r.value.multiSort ? "با Shift چند ستون را مرتب کنید" : M.label
                  }, [
                    re(le.$slots, "sortLabel", {
                      column: M,
                      order: _e(M),
                      rank: T.value.sort.indexOf(_e(M)) + 1,
                      multi: s.value && r.value.multiSort
                    }, () => [
                      he(G(M.label) + " ", 1),
                      N("span", null, G(_e(M) ? _e(M).desc ? "↓" : "↑" : "") + G(_e(M) && v.value.length > 1 ? V(v.value.indexOf(_e(M)) + 1) : ""), 1)
                    ])
                  ], 8, nx)) : (C(), F(pe, { key: 1 }, [
                    he(G(M.label), 1)
                  ], 64)),
                  r.value.resize && M.resizable !== !1 ? (C(), F("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + M.label,
                    "aria-valuenow": ue(M),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Ge((Ct) => ge(Ct, M), ["prevent"]),
                    onKeydown: [
                      ut(Ge((Ct) => se(M, ue(M) + (xe(Ct.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      ut(Ge((Ct) => se(M, ue(M) + (xe(Ct.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, ox)) : te("", !0)
                ], 10, tx);
              }), 128)),
              r.value.actions ? (C(), F("th", lx, [
                N("span", null, G(e.locale === "en" ? "Actions" : "عملیات"), 1)
              ])) : te("", !0)
            ])
          ]),
          !O.value && !R.value ? (C(), F("tbody", ix, [
            (C(!0), F(pe, null, qe(j.value, (M) => (C(), F(pe, {
              key: x(M)
            }, [
              N("tr", {
                onClick: (Oe) => i(Oe, M),
                class: it({ "dt-chosen": ne.value.has(x(M)) })
              }, [
                r.value.selection ? (C(), F("td", rx, [
                  N("input", {
                    type: r.value.selection === "single" ? "radio" : "checkbox",
                    name: m(c),
                    "aria-label": "انتخاب " + x(M),
                    checked: ne.value.has(x(M)),
                    onChange: (Oe) => W(M, Oe.target.checked)
                  }, null, 40, sx)
                ])) : te("", !0),
                r.value.details ? (C(), F("td", ux, [
                  N("button", {
                    type: "button",
                    "aria-label": "جزئیات " + x(M),
                    "aria-expanded": y.value.has(x(M)),
                    onClick: (Oe) => $e(x(M))
                  }, [
                    L(Me, {
                      name: y.value.has(x(M)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, cx)
                ])) : te("", !0),
                (C(!0), F(pe, null, qe(k.value, (Oe) => (C(), F("td", {
                  key: Oe.key,
                  class: it({ "dt-pin": Ue.value === Oe.key })
                }, [
                  Ht.value && Oe.key === k.value[0].key ? (C(), K(Cc, {
                    key: 0,
                    src: M[e.imageKey],
                    alt: M[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : te("", !0),
                  re(le.$slots, "cell-" + Oe.key, {
                    row: M,
                    value: M[Oe.key]
                  }, () => [
                    N("bdi", null, G(Oe.format ? Oe.format(M[Oe.key]) : M[Oe.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                r.value.actions ? (C(), F("td", dx, [
                  N("div", fx, [
                    re(le.$slots, "actions", { row: M })
                  ])
                ])) : te("", !0)
              ], 10, ax),
              r.value.details && y.value.has(x(M)) ? (C(), F("tr", px, [
                N("td", {
                  colspan: k.value.length + oe.value
                }, [
                  re(le.$slots, "details", { row: M })
                ], 8, vx)
              ])) : te("", !0)
            ], 64))), 128))
          ])) : te("", !0),
          O.value ? re(le.$slots, "loadingRows", {
            key: 1,
            columns: k.value,
            features: r.value,
            size: d.value
          }) : te("", !0)
        ], 14, GC)
      ], 8, WC)) : te("", !0),
      O.value ? re(le.$slots, "loading", {
        key: 8,
        view: Ze.value,
        columns: k.value,
        features: r.value,
        photo: Ht.value,
        size: d.value
      }, () => [
        N("div", hx, [
          L(m(Qr), { skeleton: "" }),
          L(m(Qr))
        ])
      ]) : R.value ? (C(), F("div", mx, [
        re(le.$slots, "failure", {
          error: R.value,
          retry: D
        }, () => [
          L(m(il), { tone: "danger" }, {
            default: A(() => [
              he(G(R.value), 1)
            ]),
            _: 1
          }),
          L(Le, {
            size: "sm",
            onClick: D
          }, {
            default: A(() => [...ee[29] || (ee[29] = [
              he("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : j.value.length ? te("", !0) : (C(), F("div", gx, [
        L(m(Rp), { title: "نتیجه‌ای پیدا نشد" }, {
          default: A(() => [
            h.value || Object.keys(T.value.filters).length ? (C(), K(Le, {
              key: 0,
              variant: "soft",
              onClick: ee[16] || (ee[16] = (M) => {
                p.value = {}, h.value = "";
              })
            }, {
              default: A(() => [
                he(G(h.value && !Object.keys(T.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : te("", !0)
          ]),
          _: 1
        })
      ])),
      r.value.pagination ? (C(), F("div", yx, [
        r.value.size ? (C(), F("label", bx, [
          ee[30] || (ee[30] = he("ردیف ", -1)),
          L(Yo, null, {
            default: A(() => [
              Et(N("select", {
                "onUpdate:modelValue": ee[17] || (ee[17] = (M) => d.value = M),
                "aria-label": "تعداد ردیف"
              }, [
                (C(!0), F(pe, null, qe($.value, (M) => (C(), F("option", {
                  key: M,
                  value: M
                }, G(V(M)), 9, _x))), 128))
              ], 512), [
                [Go, d.value]
              ])
            ]),
            _: 1
          })
        ])) : te("", !0),
        N("span", wx, G(V(X.value ? (u.value - 1) * d.value + 1 : 0)) + " تا " + G(V(Math.min(u.value * d.value, X.value))) + " از " + G(V(X.value)), 1),
        L(m(b1), {
          class: "dt-pager",
          total: H.value,
          modelValue: u.value,
          "onUpdate:modelValue": ee[18] || (ee[18] = (M) => u.value = M),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])
      ])) : te("", !0)
    ], 10, hC));
  }
}, Cn = {
  create: { label: "ایجاد", tone: "success", icon: "plus" },
  save: { label: "ثبت", tone: "success", icon: "check" },
  approve: { label: "تأیید", tone: "success", icon: "check" },
  view: { label: "مشاهده", tone: "info", icon: "eye" },
  edit: { label: "ویرایش", tone: "warning", icon: "pencil" },
  reject: { label: "رد", tone: "danger", icon: "x" },
  delete: { label: "حذف", tone: "danger", icon: "trash" },
  favorite: { label: "نشان‌کردن", tone: "accent", icon: "star" },
  cancel: { label: "انصراف", tone: "neutral", icon: "x" }
}, ja = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [o, l] of t)
    n[o] = l;
  return n;
}, Cx = { key: 0 }, xx = { key: 1 }, kx = { class: "role-summary" }, Sx = { class: "group-row" }, Ex = { class: "role-keys" }, Ox = { key: 3 }, Ax = {
  __name: "accessmanager",
  setup(e) {
    const t = "/admin/api/modules/accessmanager/roles", n = La(), o = q([]), l = q([]), i = q(!1), a = q(""), r = q(!1), s = q("view"), c = q({ scopes: [] }), u = q(""), d = q(!1), h = [
      { key: "name", label: Tt.name, width: 230 },
      { key: "members", label: Tt.members, width: 106 },
      { key: "count", label: Tt.permissions, width: 106 }
    ], p = {
      users: "کاربران",
      read: "مشاهده",
      profile: "ویرایش نمایه",
      suspend: "غیرفعال‌سازی",
      write: "ویرایش",
      increment: "افزایش",
      counter: "شمارنده"
    }, v = (x) => p[x] || x, y = I(() => ["edit", "add"].includes(s.value)), w = q([]), _ = (x) => x.length > 0 && x.every((S) => c.value.scopes.includes(S)), b = (x) => !_(x) && x.some((S) => c.value.scopes.includes(S)), f = I(() => {
      const x = /* @__PURE__ */ new Map();
      for (const T of /* @__PURE__ */ new Set([...l.value, ...c.value.scopes])) {
        if (!y.value && !c.value.scopes.includes(T)) continue;
        const [$, U] = T.replace(/^plugin\./, "").split(".");
        x.has($) || x.set($, []), x.get($).push({
          key: T,
          label: v(U),
          active: l.value.includes(T)
        });
      }
      const S = u.value.trim().toLowerCase();
      return [...x].flatMap(([T, $]) => {
        const U = $.filter((X) => [v(T), X.label, X.key].join(" ").toLowerCase().includes(S));
        if (!U.length) return [];
        const J = Math.ceil(U.length / 2);
        return [{
          group: T,
          columns: [U.slice(0, J), U.slice(J)].filter((X) => X.length),
          keys: $.filter((X) => X.active).map((X) => X.key)
        }];
      });
    });
    fe(u, (x) => {
      w.value = x.trim() ? f.value.map((S) => S.group) : f.value.slice(0, 1).map((S) => S.group);
    });
    function g(x, S) {
      const T = new Set(c.value.scopes);
      for (const $ of x) S ? T.add($) : T.delete($);
      if (T.size > 64) {
        n(Tt.invalid);
        return;
      }
      c.value.scopes = [...T];
    }
    function E(x, S = { name: "", scopes: [] }) {
      s.value = x, u.value = "", c.value = { ...S, scopes: [...S.scopes] }, w.value = f.value.slice(0, 1).map((T) => T.group), r.value = !0;
    }
    function O(x) {
      return x instanceof Wn ? x.message : Tt.failed;
    }
    async function R() {
      i.value = !0, a.value = "";
      try {
        const x = await fetch(t, { cache: "no-store" });
        await Gn(x);
        const S = await x.json();
        o.value = S.roles.map((T) => ({ ...T, count: T.scopes.length })), l.value = S.available || [];
      } catch (x) {
        a.value = O(x), n(a.value);
      } finally {
        i.value = !1;
      }
    }
    Be(R);
    async function V() {
      if (d.value || s.value === "view") return;
      const { id: x, name: S, scopes: T } = c.value;
      if (y.value && (!S.trim() || new TextEncoder().encode(S.trim()).length > 150 || !T.length || /^(owner|superadmin)$/i.test(S.trim()))) {
        n(Tt.invalid);
        return;
      }
      d.value = !0;
      try {
        const $ = await fetch(t + (x ? "/" + encodeURIComponent(x) : ""), {
          method: { add: "POST", edit: "PUT", delete: "DELETE" }[s.value],
          headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
          body: y.value ? JSON.stringify({ name: S.trim(), scopes: T }) : void 0
        });
        await Gn($), r.value = !1, await R();
      } catch ($) {
        n(O($));
      } finally {
        d.value = !1;
      }
    }
    return (x, S) => (C(), F(pe, null, [
      L(Dp, {
        class: "role-directory",
        columns: h,
        title: m(Tt).title,
        rows: o.value,
        error: a.value,
        loading: i.value,
        "action-width": 122,
        features: { actions: !0, hide: !0, reorder: !0, density: !0 },
        onOpen: S[1] || (S[1] = (T) => E("view", T)),
        onRetry: R
      }, {
        toolbar: A(() => [
          L(Le, {
            tone: "success",
            variant: "soft",
            onClick: S[0] || (S[0] = (T) => E("add"))
          }, {
            default: A(() => [
              he(G(m(Tt).add), 1),
              L(Me, { name: "plus" })
            ]),
            _: 1
          })
        ]),
        "cell-name": A(({ row: T }) => [
          L(Le, {
            variant: "ghost",
            tone: "info",
            onClick: Ge(($) => E("view", T), ["stop"])
          }, {
            default: A(() => [
              N("bdi", null, G(T.name), 1)
            ]),
            _: 2
          }, 1032, ["onClick"])
        ]),
        actions: A(({ row: T }) => [
          (C(), F(pe, null, qe(["edit", "delete"], ($) => L(Le, {
            key: $,
            size: "sm",
            tone: m(Cn)[$].tone,
            variant: "soft",
            "icon-label": m(Tt)[$] + " " + T.name,
            disabled: $ === "delete" && T.members > 0,
            title: $ === "delete" && T.members ? "ابتدا نقش کاربران را تغییر دهید" : m(Tt)[$],
            onClick: Ge((U) => E($, T), ["stop"])
          }, {
            icon: A(() => [
              L(Me, {
                name: m(Cn)[$].icon,
                size: 16
              }, null, 8, ["name"])
            ]),
            _: 2
          }, 1032, ["tone", "icon-label", "disabled", "title", "onClick"])), 64))
        ]),
        _: 1
      }, 8, ["title", "rows", "error", "loading"]),
      L(al, {
        modelValue: r.value,
        "onUpdate:modelValue": S[7] || (S[7] = (T) => r.value = T),
        title: m(Tt)[s.value],
        drawer: s.value !== "delete"
      }, ka({
        default: A(() => [
          s.value === "delete" ? (C(), F("p", Cx, [
            S[8] || (S[8] = he(" نقش «", -1)),
            N("bdi", null, G(c.value.name), 1),
            S[9] || (S[9] = he("» حذف شود؟ ", -1))
          ])) : (C(), F("form", {
            key: 1,
            id: "access-form",
            class: "role-form",
            onSubmit: Ge(V, ["prevent"])
          }, [
            y.value ? (C(), K(Wt, {
              key: 0,
              modelValue: c.value.name,
              "onUpdate:modelValue": S[2] || (S[2] = (T) => c.value.name = T),
              label: m(Tt).name,
              required: "",
              maxlength: "150",
              placeholder: "مثلاً اپراتور فروش"
            }, null, 8, ["modelValue", "label"])) : (C(), F("strong", xx, [
              N("bdi", null, G(c.value.name), 1),
              he(" · " + G(c.value.members) + " کاربر", 1)
            ])),
            y.value ? (C(), K($p, {
              key: 2,
              modelValue: u.value,
              "onUpdate:modelValue": S[3] || (S[3] = (T) => u.value = T),
              label: m(Tt).search
            }, null, 8, ["modelValue", "label"])) : te("", !0),
            N("div", kx, [
              y.value && l.value.length ? (C(), K(Xo, {
                key: 0,
                "model-value": _(l.value),
                mixed: b(l.value),
                "onUpdate:modelValue": S[4] || (S[4] = (T) => g(l.value, T))
              }, {
                default: A(() => [
                  he(G(m(Tt).selectAll), 1)
                ]),
                _: 1
              }, 8, ["model-value", "mixed"])) : te("", !0),
              N("small", null, G(c.value.scopes.length.toLocaleString("fa")) + " مجوز انتخاب شده", 1)
            ]),
            L(m(Sy), {
              type: "multiple",
              modelValue: w.value,
              "onUpdate:modelValue": S[5] || (S[5] = (T) => w.value = T),
              class: "role-groups"
            }, {
              default: A(() => [
                (C(!0), F(pe, null, qe(f.value, (T) => (C(), K(m(Ay), {
                  key: T.group,
                  value: T.group,
                  class: "role-group"
                }, {
                  default: A(() => [
                    N("div", Sx, [
                      y.value && T.keys.length ? (C(), K(Xo, {
                        key: 0,
                        "aria-label": v(T.group),
                        "model-value": _(T.keys),
                        mixed: b(T.keys),
                        "onUpdate:modelValue": ($) => g(T.keys, $)
                      }, null, 8, ["aria-label", "model-value", "mixed", "onUpdate:modelValue"])) : te("", !0),
                      L(m(Ry), { class: "group-heading" }, {
                        default: A(() => [
                          L(m(Fy), {
                            class: "group-trigger",
                            type: "button"
                          }, {
                            default: A(() => [
                              N("span", null, G(v(T.group)), 1),
                              L(Me, {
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
                    L(m(Py), null, {
                      default: A(() => [
                        N("div", Ex, [
                          (C(!0), F(pe, null, qe(T.columns, ($) => (C(), F("div", {
                            key: $[0].key,
                            class: "role-column"
                          }, [
                            (C(!0), F(pe, null, qe($, (U) => (C(), K(Xo, {
                              key: U.key,
                              "model-value": c.value.scopes.includes(U.key),
                              disabled: !y.value || !U.active,
                              "onUpdate:modelValue": (J) => g([U.key], J)
                            }, {
                              default: A(() => [
                                N("bdi", null, G(U.label), 1),
                                he(G(U.active ? "" : " (غیرفعال)"), 1)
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
            f.value.length ? te("", !0) : (C(), F("p", Ox, G(m(Tt).empty), 1))
          ], 32))
        ]),
        _: 2
      }, [
        s.value !== "view" ? {
          name: "footer",
          fn: A(() => [
            L(Le, {
              variant: "soft",
              tone: "neutral",
              disabled: d.value,
              onClick: S[6] || (S[6] = (T) => r.value = !1)
            }, {
              default: A(() => [...S[10] || (S[10] = [
                he("انصراف", -1)
              ])]),
              _: 1
            }, 8, ["disabled"]),
            L(Le, {
              busy: d.value,
              variant: "soft",
              tone: y.value ? "success" : "danger",
              onClick: V
            }, {
              default: A(() => [
                he(G(y.value ? "ذخیره" : "حذف"), 1)
              ]),
              _: 1
            }, 8, ["busy", "tone"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["modelValue", "title", "drawer"])
    ], 64));
  }
}, Tx = /* @__PURE__ */ ja(Ax, [["__scopeId", "data-v-5500d2b2"]]), yr = { fa: { loadError: "دریافت فهرست کاربران ممکن نشد. دوباره تلاش کنید.", pending: "در انتظار تأیید", active: "فعال", disabled: "غیرفعال", profileError: "خواندن نمایه ممکن نشد.", decodeError: "تصویر قابل خواندن نیست.", removeError: "حذف تصویر انجام نشد.", longName: "نام کامل با فاصله حداکثر ۹۰ نویسه و ۱۵۰ بایت است.", roleError: "دریافت نقش‌های قابل واگذاری ممکن نشد. دوباره تلاش کنید.", nameError: "نام معتبر وارد کنید.", phoneError: "شماره همراه ۱۱ رقمی با ۰۹ شروع می‌شود.", emailError: "ایمیل معتبر وارد کنید.", passwordError: "رمز باید حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت باشد.", confirmationError: "رمز و تکرار آن یکسان نیستند.", saveError: "ذخیره انجام نشد. دوباره تلاش کنید." } }, Ec = document.documentElement.lang, xt = yr[Ec] ?? yr[Ec.split("-")[0]] ?? yr.fa, br = Object.freeze({
  maxMB: 8,
  maxFiles: 5,
  automatic: !1
}), Px = ["multiple", "accept"], Ix = { key: 0 }, Rx = { key: 1 }, $x = {
  key: 0,
  role: "alert"
}, Fx = ["data-state"], Mx = ["src", "onError"], Dx = { class: "between" }, qx = { role: "status" }, Vx = { dir: "ltr" }, Lx = {
  key: 2,
  class: "row"
}, Nx = {
  key: 2,
  role: "status"
}, Bx = { key: 3 }, jx = {
  __name: "UploadDemo",
  props: {
    preview: Boolean,
    upload: Function,
    single: Boolean,
    automatic: { type: Boolean, default: br.automatic },
    maxFiles: { type: Number, default: br.maxFiles },
    extensions: String,
    destination: String,
    maxMB: { type: Number, default: br.maxMB }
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
        const f = b.name.lastIndexOf("."), E = (n.extensions ? f > 0 && n.extensions.split(",").includes(b.name.slice(f).toLowerCase()) : d.includes(b.type)) ? b.size ? b.size > n.maxMB * 1048576 ? "بیش از " + n.maxMB.toLocaleString("fa") + " مگابایت" : l.value.some(
          (O) => O.file.name === b.name && O.file.size === b.size && O.file.lastModified === b.lastModified
        ) ? "فایل تکراری است" : !n.automatic && l.value.length >= n.maxFiles ? "حداکثر " + n.maxFiles.toLocaleString("fa") + " فایل" : "" : "فایل خالی است" : "نوع فایل مجاز نیست";
        if (E) {
          s.value.push(b.name + " · " + E);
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
      N("input", {
        type: "file",
        multiple: !e.single,
        hidden: "",
        ref_key: "input",
        ref: i,
        accept: e.extensions || d.join(","),
        onChange: b[0] || (b[0] = (f) => h(f.target.files))
      }, null, 40, Px),
      N("button", {
        type: "button",
        class: it(["upload-zone", { over: a.value }]),
        onClick: b[1] || (b[1] = (f) => i.value.click()),
        onDragover: b[2] || (b[2] = Ge((f) => a.value = !0, ["prevent"])),
        onDragleave: b[3] || (b[3] = (f) => a.value = !1),
        onDrop: b[4] || (b[4] = Ge((f) => h(f.dataTransfer.files), ["prevent"]))
      }, [
        L(Rp, { title: "انتخاب فایل یا رها کردن اینجا" }),
        e.extensions ? (C(), F("small", Ix, "هر فایل تا " + G(e.maxMB.toLocaleString("fa")) + " مگابایت", 1)) : (C(), F("small", Rx, "تا " + G(e.maxFiles.toLocaleString("fa")) + " فایل JPG، PNG، WebP یا PDF · هر فایل تا " + G(e.maxMB.toLocaleString("fa")) + " مگابایت", 1))
      ], 34),
      s.value.length ? (C(), F("div", $x, [
        (C(!0), F(pe, null, qe(s.value, (f, g) => (C(), F("p", { key: g }, [
          N("bdi", null, G(f), 1)
        ]))), 128))
      ])) : te("", !0),
      (C(!0), F(pe, null, qe(l.value, (f) => (C(), F("article", {
        key: f.id,
        "data-state": f.state
      }, [
        f.url ? (C(), F("img", {
          key: 0,
          src: f.url,
          alt: "",
          onError: (g) => p(f)
        }, null, 40, Mx)) : (C(), K(Me, {
          key: 1,
          name: "clipboard-list",
          size: 24
        })),
        N("div", null, [
          N("bdi", null, G(f.file.name), 1),
          L(m(gw), {
            "model-value": f.percent,
            "aria-label": f.file.name
          }, {
            default: A(() => [
              L(m(bw), {
                style: Yt({ width: f.percent + "%" })
              }, null, 8, ["style"])
            ]),
            _: 2
          }, 1032, ["model-value", "aria-label"]),
          N("div", Dx, [
            N("small", qx, G(u[f.state]) + " · " + G(f.percent.toLocaleString("fa")) + "٪", 1),
            N("small", Vx, G(f.file.size >= 1048576 ? (f.file.size / 1048576).toFixed(1) + "M" : Math.ceil(f.file.size / 1024) + "k"), 1)
          ])
        ]),
        e.automatic ? te("", !0) : (C(), F("div", Lx, [
          f.state === "sending" ? (C(), K(Le, {
            key: 0,
            tone: "warning",
            size: "sm",
            variant: "soft",
            onClick: (g) => {
              var E;
              (E = f.controller) == null || E.abort(), f.state = "paused";
            }
          }, {
            default: A(() => [...b[6] || (b[6] = [
              he("توقف", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : f.state !== "done" ? (C(), K(Le, {
            key: 1,
            size: "sm",
            onClick: (g) => y(f)
          }, {
            default: A(() => [
              he(G({ failed: "تلاش مجدد", paused: "ادامه", cancelled: "شروع دوباره" }[f.state] || "بارگذاری"), 1)
            ]),
            _: 2
          }, 1032, ["onClick"])) : te("", !0),
          ["paused", "sending"].includes(f.state) ? (C(), K(Le, {
            key: 2,
            size: "sm",
            variant: "soft",
            tone: "danger",
            onClick: (g) => {
              var E;
              (E = f.controller) == null || E.abort(), f.state = "cancelled", f.percent = 0;
            }
          }, {
            default: A(() => [...b[7] || (b[7] = [
              he("لغو", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : (C(), K(Le, {
            key: 3,
            size: "sm",
            variant: "solid",
            tone: "danger",
            "icon-label": "حذف " + f.file.name,
            onClick: (g) => v(f)
          }, {
            icon: A(() => [
              L(Me, { name: "trash" })
            ]),
            _: 1
          }, 8, ["icon-label", "onClick"]))
        ]))
      ], 8, Fx))), 128)),
      e.preview && !e.automatic ? (C(), K(Xo, {
        key: 1,
        kind: "switch",
        modelValue: r.value,
        "onUpdate:modelValue": b[5] || (b[5] = (f) => r.value = f)
      }, {
        default: A(() => [...b[8] || (b[8] = [
          he("شبیه‌سازی یک بار قطع ارتباط", -1)
        ])]),
        _: 1
      }, 8, ["modelValue"])) : te("", !0),
      e.automatic && l.value.some((f) => f.state === "sending") ? (C(), F("small", Nx, "با بستن پنجره، بارگذاری‌های ناتمام لغو می‌شوند.")) : te("", !0),
      e.preview && !e.automatic ? (C(), F("small", Bx, "این نمونه محلی است. فایلی ارسال یا ذخیره نمی‌شود.")) : te("", !0)
    ], 2));
  }
}, Oc = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ At({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = jt(e, "modelValue"), n = q(!1);
    return fe(t, (o) => {
      o || (n.value = !1);
    }), (o, l) => (C(), K(Wt, ke({
      modelValue: t.value,
      "onUpdate:modelValue": l[1] || (l[1] = (i) => t.value = i)
    }, o.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: A(({ id: i }) => [
        L(Le, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": i,
          "aria-pressed": n.value,
          onClick: l[0] || (l[0] = (a) => n.value = !n.value)
        }, {
          default: A(() => [
            L(Me, {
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
}), Ux = { class: "member-name" }, Hx = ["src"], Kx = {
  key: 1,
  "aria-hidden": "true"
}, zx = { dir: "ltr" }, Wx = { dir: "ltr" }, Gx = { key: 1 }, Yx = { class: "member-name profile-summary" }, Xx = ["src"], Jx = {
  key: 1,
  "aria-hidden": "true"
}, Zx = { class: "profile-identity" }, Qx = {
  key: 0,
  class: "profile-facts"
}, ek = { dir: "ltr" }, tk = { dir: "ltr" }, nk = { dir: "ltr" }, ok = { class: "portrait-upload" }, lk = {
  key: 7,
  class: "profile-actions"
}, ik = { class: "remove-actions" }, _i = "/admin/api/modules/users/members", ak = {
  __name: "users",
  setup(e) {
    var D, ne;
    const t = document.documentElement.lang === "fa", n = (B, Z) => t ? B : Z, o = La(), l = {
      pending: { label: n(xt.pending, "Pending"), tone: "warning" },
      active: { label: n(xt.active, "Active"), tone: "success" },
      disabled: { label: n(xt.disabled, "Disabled"), tone: "danger" }
    }, i = q(!0), a = q([]), r = q(!1), s = q(0), c = q(!1), u = q(!1), d = q({});
    fe(c, (B) => {
      B || (r.value = !1, d.value.password = "", d.value.confirmation = "", delete d.value.portrait);
    });
    const h = q("");
    function p(B) {
      h.value = B instanceof Wn ? B.message : xt.loadError, o(h.value);
    }
    const v = q(j), y = q([]), w = q("profile"), _ = {
      create: [
        n("افزودن کاربر", "Add user"),
        Cn.create.icon,
        Cn.create.tone
      ],
      details: [n("مشاهدهٔ نمایه", "View profile"), "eye", "info"],
      profile: [
        n("ویرایش نمایه", "Edit profile"),
        Cn.edit.icon,
        Cn.edit.tone
      ],
      approve: [n("تأیید عضویت", "Approve membership"), "check", "success"],
      activate: [n("فعال‌سازی", "Activate"), "check", "success"],
      suspend: [n("غیرفعال‌سازی", "Deactivate"), "x", "danger"],
      role: [n("تغییر نقش", "Change role"), "shield-check", "primary"],
      password: [n("تغییر رمز", "Change password"), "rotate-ccw", "warning"]
    }, b = (D = document.querySelector('template[data-module="users"]')) == null ? void 0 : D.dataset, f = !!(b != null && b.bundle && b.actor && b.actor !== "owner"), g = ((ne = b == null ? void 0 : b.permissions) == null ? void 0 : ne.split(" ")) || [];
    function E(B) {
      if (f)
        return B.id === "owner" || B.id === b.actor ? [] : ["profile", ...B.status === "active" ? ["suspend"] : []].filter(
          (W) => g.includes("plugin.users." + W)
        );
      const Z = ["profile"];
      return B.id === "owner" || (B.status !== "pending" && Z.push("password"), y.value.length && (B.status !== "active" && Z.push(B.status === "pending" ? "approve" : "activate"), B.status !== "pending" && y.value.some((W) => W.value !== B.roleId) && Z.push("role")), B.status === "active" && Z.push("suspend")), Z;
    }
    const O = q(!1);
    async function R(B, Z = "details") {
      if (!O.value && !(u.value || !["create", "details"].includes(Z) && !E(B).includes(Z))) {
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
            const W = await fetch(_i + "/" + encodeURIComponent(B.id));
            await Gn(W), B = await W.json();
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
          ...B,
          enabled: B.status === "active",
          nextRole: Z === "activate" && y.value.some((W) => W.value === B.roleId) ? B.roleId : null,
          password: "",
          confirmation: ""
        }, c.value = !0;
      }
    }
    const V = I(() => d.value.id === "owner"), x = I(
      () => ["create", "approve", "activate", "role"].includes(w.value)
    ), S = I(
      () => !f && !V.value && (d.value.status === "active" || d.value.status === "disabled" && y.value.some((B) => B.value === d.value.roleId))
    ), T = q(!1);
    async function $(B) {
      if (T.value) throw Error();
      const Z = d.value;
      T.value = !0;
      try {
        if (!["image/jpeg", "image/png", "image/webp"].includes(B.type))
          throw Error();
        const W = await createImageBitmap(B);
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
        T.value = !1;
      }
    }
    const U = I(() => d.value.portrait ?? d.value.thumbnail);
    async function J() {
      const B = d.value;
      if (!(u.value || T.value)) {
        u.value = !0;
        try {
          if (B.thumbnail) {
            const Z = await fetch(_i + "/" + encodeURIComponent(B.id), {
              method: "PATCH",
              headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
              body: JSON.stringify(
                B.id === "owner" ? { portrait: "" } : { portrait: "", roleId: B.roleId, status: B.status }
              )
            });
            await Gn(Z), v.value = (...W) => j(...W);
          }
          B.thumbnail = "", delete B.portrait, s.value++;
        } catch (Z) {
          o(
            Z instanceof Wn ? Z.message : n(xt.removeError, "Could not remove photo.")
          );
        } finally {
          u.value = !1, r.value = !1;
        }
      }
    }
    async function X() {
      if (u.value || T.value || w.value === "details") return;
      const { id: B, roleId: Z, status: W, nextRole: $e, password: De, confirmation: Ae, portrait: Ke } = d.value, Ce = w.value === "create", be = d.value.name.trim(), Ie = d.value.firstName.trim(), ot = d.value.lastName.trim(), We = d.value.email.trim().toLowerCase(), Ue = d.value.phone.trim().replace(/[۰-۹٠-٩]/g, (oe) => String(oe.charCodeAt(0) % 16)), k = (oe, Q) => {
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
        if ((Ce || Ue) && !/^09[0-9]{9}$/.test(Ue))
          return k(xt.phoneError, "Enter 11 digits starting with 09.");
        if (Ce && (!/^[^@\s]+@[^@\s]+$/.test(We) || new TextEncoder().encode(We).length > 254))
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
      const P = w.value === "profile", z = Ce ? { firstName: Ie, lastName: ot, email: We, phone: Ue, password: De, confirmation: Ae, nextRole: $e } : {
        ...V.value ? {} : { roleId: Z, status: W },
        ...P ? {
          name: be,
          phone: Ue,
          portrait: Ke,
          ...S.value && d.value.enabled !== (W === "active") ? { nextStatus: d.value.enabled ? "active" : "disabled" } : {}
        } : x.value ? { nextRole: $e } : w.value === "password" ? { password: De, confirmation: Ae } : {}
      };
      u.value = !0;
      try {
        const oe = await fetch(
          Ce ? _i : _i + "/" + encodeURIComponent(B) + (P ? "" : "/" + w.value),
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
      { key: "role", label: n("نقش", "Role"), options: a.value, width: 100 },
      {
        key: "status",
        label: n("وضعیت", "Status"),
        options: Object.entries(l).map(([B, { label: Z }]) => ({
          value: B,
          label: Z
        })),
        width: 110
      }
    ]);
    async function j({ page: B, size: Z, search: W, sort: $e, filters: De }, Ae) {
      const Ke = new URLSearchParams({ page: B, size: Z, search: W });
      for (const { key: Ie, desc: ot } of $e)
        Ke.append("sort", (ot ? "-" : "") + Ie);
      for (const Ie of ["status", "role"])
        for (const ot of De[Ie] ?? []) Ke.append(Ie, ot);
      const Ce = await fetch("/admin/api/modules/users/members?" + Ke, {
        signal: Ae
      });
      await Gn(Ce);
      const be = await Ce.json();
      return Ae.aborted || (a.value = be.roles, y.value = be.assignable || []), be;
    }
    return (B, Z) => (C(), F(pe, null, [
      L(Dp, {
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
      }, ka({
        actions: A(({ row: W }) => [
          (C(!0), F(pe, null, qe(E(W), ($e) => (C(), K(Le, {
            key: $e,
            size: "sm",
            variant: "soft",
            tone: _[$e][2],
            "icon-label": W.id === "owner" ? n("ویرایش نمایهٔ مالک", "Edit owner profile") : _[$e][0],
            title: _[$e][0],
            onClick: Ge((De) => R(W, $e), ["stop"])
          }, {
            icon: A(() => [
              L(Me, {
                name: _[$e][1],
                size: 16
              }, null, 8, ["name"])
            ]),
            _: 2
          }, 1032, ["tone", "icon-label", "title", "onClick"]))), 128))
        ]),
        "cell-name": A(({ row: W }) => [
          N("span", Ux, [
            W.thumbnail ? (C(), F("img", {
              key: 0,
              alt: "",
              src: "data:image/jpeg;base64," + W.thumbnail
            }, null, 8, Hx)) : (C(), F("span", Kx, G(Array.from(W.name || W.email)[0]), 1)),
            L(Le, {
              size: "sm",
              variant: "ghost",
              tone: "info",
              "aria-label": _.details[0] + " " + W.email,
              onClick: Ge(($e) => R(W, "details"), ["stop"])
            }, {
              default: A(() => [
                N("bdi", null, G(W.name || "—"), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"])
          ])
        ]),
        "cell-email": A(({ value: W }) => [
          N("bdi", zx, G(W), 1)
        ]),
        "cell-phone": A(({ value: W }) => [
          N("bdi", Wx, G(W || "—"), 1)
        ]),
        "cell-role": A(({ row: W }) => [
          W.id === "owner" ? (C(), K(m(ho), {
            key: 0,
            tone: "info"
          }, {
            default: A(() => [
              he(G(n("مالک", "Owner")), 1)
            ]),
            _: 1
          })) : (C(), F("bdi", Gx, G(W.role || "—"), 1))
        ]),
        "cell-status": A(({ value: W }) => [
          L(m(ho), {
            tone: l[W].tone
          }, {
            default: A(() => [
              he(G(l[W].label), 1)
            ]),
            _: 2
          }, 1032, ["tone"])
        ]),
        _: 2
      }, [
        m(f) ? void 0 : {
          name: "toolbar",
          fn: A(() => [
            L(Le, {
              variant: "soft",
              tone: m(Cn).create.tone,
              onClick: Z[0] || (Z[0] = (W) => R({}, "create"))
            }, {
              default: A(() => [
                he(G(_.create[0]), 1),
                L(Me, { name: "plus" })
              ]),
              _: 1
            }, 8, ["tone"])
          ]),
          key: "0"
        }
      ]), 1032, ["error", "title", "locale", "columns", "features", "load-page"]),
      L(al, {
        modelValue: c.value,
        "onUpdate:modelValue": Z[19] || (Z[19] = (W) => c.value = W),
        title: ["profile", "details"].includes(w.value) ? n("نمایه کاربر", "User profile") : _[w.value][0],
        drawer: ""
      }, {
        default: A(() => [
          N("form", {
            novalidate: "",
            class: "owner-profile",
            onSubmit: Ge(X, ["prevent"])
          }, [
            w.value === "create" && !y.value.length && i.value ? (C(), K(m(il), {
              key: 0,
              dismissible: "",
              tone: "info",
              class: "role-help",
              onDismiss: Z[3] || (Z[3] = (W) => i.value = !1)
            }, {
              default: A(() => [
                L(Me, {
                  name: "info",
                  size: 18
                }),
                N("span", null, G(n(
                  "برای افزودن یا تأیید کاربر، ابتدا یک نقش قابل واگذاری در مدیریت دسترسی تعریف کنید.",
                  "Create an assignable IAM role to add or approve members."
                )), 1)
              ]),
              _: 1
            })) : te("", !0),
            w.value === "profile" || w.value === "details" ? (C(), F(pe, { key: 1 }, [
              N("div", Yx, [
                U.value ? (C(), F("img", {
                  key: 0,
                  src: "data:image/jpeg;base64," + U.value,
                  alt: ""
                }, null, 8, Xx)) : (C(), F("span", Jx, G((d.value.name || d.value.email || "—")[0]), 1)),
                N("div", Zx, [
                  N("strong", null, [
                    N("bdi", null, G(d.value.name || "—"), 1)
                  ]),
                  N("small", null, G(d.value.role || "—"), 1)
                ]),
                w.value === "profile" ? (C(), K(Xo, {
                  key: 2,
                  kind: "switch",
                  modelValue: d.value.enabled,
                  "onUpdate:modelValue": Z[4] || (Z[4] = (W) => d.value.enabled = W),
                  disabled: u.value || !S.value,
                  "aria-label": n("وضعیت کاربر", "User status")
                }, {
                  default: A(() => [
                    he(G(l[d.value.status === "pending" ? "pending" : d.value.enabled ? "active" : "disabled"].label), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue", "disabled", "aria-label"])) : d.value.status ? (C(), K(m(ho), {
                  key: 3,
                  tone: l[d.value.status].tone
                }, {
                  default: A(() => [
                    he(G(l[d.value.status].label), 1)
                  ]),
                  _: 1
                }, 8, ["tone"])) : te("", !0)
              ]),
              w.value === "details" ? (C(), F("dl", Qx, [
                N("dt", null, G(n("ایمیل ورود", "Sign-in email")), 1),
                N("dd", null, [
                  N("bdi", ek, G(d.value.email || "—"), 1)
                ]),
                N("dt", null, G(n("شماره همراه", "Mobile")), 1),
                N("dd", null, [
                  N("bdi", tk, G(d.value.phone || "—"), 1)
                ]),
                N("dt", null, G(n("شناسه کاربر", "User ID")), 1),
                N("dd", null, [
                  N("bdi", nk, G(d.value.id), 1)
                ])
              ])) : te("", !0)
            ], 64)) : w.value === "create" ? (C(), F(pe, { key: 2 }, [
              L(Wt, {
                modelValue: d.value.firstName,
                "onUpdate:modelValue": Z[5] || (Z[5] = (W) => d.value.firstName = W),
                label: n("نام", "First name"),
                required: "",
                maxlength: "90",
                autocomplete: "given-name"
              }, null, 8, ["modelValue", "label"]),
              L(Wt, {
                modelValue: d.value.lastName,
                "onUpdate:modelValue": Z[6] || (Z[6] = (W) => d.value.lastName = W),
                label: n("نام خانوادگی", "Last name"),
                required: "",
                maxlength: "90",
                autocomplete: "family-name"
              }, null, 8, ["modelValue", "label"]),
              L(Wt, {
                modelValue: d.value.email,
                "onUpdate:modelValue": Z[7] || (Z[7] = (W) => d.value.email = W),
                label: n("ایمیل", "Email"),
                type: "email",
                required: "",
                maxlength: "254",
                dir: "ltr",
                autocomplete: "email"
              }, null, 8, ["modelValue", "label"]),
              L(Wt, {
                modelValue: d.value.phone,
                "onUpdate:modelValue": Z[8] || (Z[8] = (W) => d.value.phone = W),
                label: n("شماره همراه", "Mobile"),
                type: "tel",
                required: "",
                maxlength: "11",
                dir: "ltr",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"])
            ], 64)) : (C(), F(pe, { key: 3 }, [
              N("bdi", null, G(d.value.name || d.value.email), 1),
              N("small", null, G(w.value === "approve" ? n(
                "با تأیید، ورود با نقش انتخابی ممکن می‌شود.",
                "Approval enables sign-in with this role."
              ) : n(
                "نشست‌های قبلی این کاربر بسته می‌شوند.",
                "Existing sessions will end."
              )), 1)
            ], 64)),
            x.value ? (C(), K(Qs, {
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
            }, null, 8, ["modelValue", "options", "label"])) : te("", !0),
            w.value === "password" || w.value === "create" ? (C(), F(pe, { key: 5 }, [
              L(Oc, {
                modelValue: d.value.password,
                "onUpdate:modelValue": Z[10] || (Z[10] = (W) => d.value.password = W),
                "show-label": n("نمایش رمز", "Show password"),
                label: n("رمز جدید", "New password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"]),
              L(Oc, {
                modelValue: d.value.confirmation,
                "onUpdate:modelValue": Z[11] || (Z[11] = (W) => d.value.confirmation = W),
                "show-label": n("نمایش تکرار رمز", "Show confirmation"),
                label: n("تکرار رمز", "Confirm password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"])
            ], 64)) : te("", !0),
            w.value === "profile" ? (C(), F(pe, { key: 6 }, [
              L(Wt, {
                modelValue: d.value.name,
                "onUpdate:modelValue": Z[12] || (Z[12] = (W) => d.value.name = W),
                label: n("نام و نام خانوادگی", "Full name"),
                required: "",
                maxlength: "90",
                autocomplete: "name"
              }, null, 8, ["modelValue", "label"]),
              L(Wt, {
                modelValue: d.value.phone,
                "onUpdate:modelValue": Z[13] || (Z[13] = (W) => d.value.phone = W),
                label: n("شمارهٔ تماس", "Phone"),
                type: "tel",
                dir: "ltr",
                maxlength: "11",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"]),
              L(Wt, {
                modelValue: d.value.email,
                "onUpdate:modelValue": Z[14] || (Z[14] = (W) => d.value.email = W),
                label: n("ایمیل ورود", "Sign-in email"),
                readonly: "",
                dir: "ltr"
              }, null, 8, ["modelValue", "label"]),
              N("div", ok, [
                (C(), K(jx, {
                  key: d.value.id + s.value,
                  single: "",
                  automatic: "",
                  extensions: ".jpg,.jpeg,.png,.webp",
                  "max-m-b": 5,
                  upload: $
                })),
                U.value ? (C(), K(Le, {
                  key: 0,
                  class: "remove-photo",
                  variant: "soft",
                  tone: m(Cn).delete.tone,
                  disabled: u.value || T.value,
                  size: "sm",
                  "icon-label": n("حذف تصویر", "Remove photo"),
                  onClick: Z[15] || (Z[15] = (W) => r.value = !0)
                }, {
                  icon: A(() => [
                    L(Me, { name: "trash" })
                  ]),
                  _: 1
                }, 8, ["tone", "disabled", "icon-label"])) : te("", !0)
              ])
            ], 64)) : te("", !0),
            w.value !== "details" ? (C(), F("div", lk, [
              L(Le, {
                type: "submit",
                disabled: T.value || x.value && !d.value.nextRole,
                tone: w.value === "profile" ? "success" : _[w.value][2],
                variant: w.value === "profile" ? "ghost" : "solid",
                busy: u.value
              }, {
                default: A(() => [
                  he(G(w.value === "profile" ? n("ذخیره", "Save") : _[w.value][0]), 1)
                ]),
                _: 1
              }, 8, ["disabled", "tone", "variant", "busy"]),
              L(Le, {
                variant: "ghost",
                tone: w.value === "profile" ? "neutral" : "primary",
                disabled: u.value,
                onClick: Z[16] || (Z[16] = (W) => c.value = !1)
              }, {
                default: A(() => [
                  he(G(n("انصراف", "Cancel")), 1)
                ]),
                _: 1
              }, 8, ["tone", "disabled"])
            ])) : te("", !0)
          ], 32),
          L(al, {
            modelValue: r.value,
            "onUpdate:modelValue": Z[18] || (Z[18] = (W) => r.value = W),
            title: n("تصویر نمایه حذف شود؟", "Remove profile photo?")
          }, {
            default: A(() => [
              N("div", ik, [
                L(Le, {
                  variant: "ghost",
                  onClick: Z[17] || (Z[17] = (W) => r.value = !1)
                }, {
                  default: A(() => [
                    he(G(n("انصراف", "Cancel")), 1)
                  ]),
                  _: 1
                }),
                L(Le, {
                  tone: m(Cn).delete.tone,
                  busy: u.value,
                  onClick: J
                }, {
                  default: A(() => [
                    he(G(n("تأیید حذف", "Confirm removal")), 1)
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
}, rk = /* @__PURE__ */ ja(ak, [["__scopeId", "data-v-af8480b5"]]), sk = ["aria-busy"], uk = { class: "package-row" }, ck = { class: "package-actions" }, dk = ["data-package"], fk = { class: "package-row" }, pk = { class: "package-title" }, vk = { dir: "ltr" }, hk = { class: "package-row" }, mk = { class: "package-meta" }, gk = { class: "package-actions" }, yk = { key: 0 }, bk = { dir: "ltr" }, _k = { key: 1 }, Ac = "/api/v1/plugins", wk = {
  __name: "PluginManager",
  setup(e) {
    const t = (p, v) => document.documentElement.lang === "fa" ? p : v, n = La(), o = q(), l = q(!1), i = q(), a = I({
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
            p != null && p.file ? Ac + "/zip" : Ac,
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
          i.value = null, n(v instanceof Wn ? v.message : ra.connection), p && !p.file && (o.value = null);
        } finally {
          l.value = !1;
        }
      }
    }
    return Be(() => h()), (p, v) => {
      var y;
      return C(), F(pe, null, [
        N("section", {
          class: "packages",
          "aria-busy": l.value
        }, [
          N("div", uk, [
            N("h2", null, G(t("بسته‌های پلاگین", "Plugin packages")), 1),
            N("div", ck, [
              N("input", {
                hidden: "",
                type: "file",
                accept: ".zip,application/zip",
                ref: (w) => r.value = w,
                onChange: s
              }, null, 544),
              L(Le, {
                tone: "info",
                variant: "soft",
                disabled: l.value || !o.value,
                onClick: v[0] || (v[0] = (w) => r.value.click())
              }, {
                default: A(() => [
                  he(G(c.zip[0]), 1),
                  L(Me, {
                    name: "upload",
                    size: 16
                  })
                ]),
                _: 1
              }, 8, ["disabled"]),
              L(Le, {
                variant: "ghost",
                tone: "neutral",
                size: "sm",
                disabled: l.value,
                onClick: v[1] || (v[1] = (w) => h())
              }, {
                default: A(() => [
                  he(G(t("به‌روزرسانی فهرست", "Refresh")), 1),
                  L(Me, {
                    name: "rotate-ccw",
                    size: 16
                  })
                ]),
                _: 1
              }, 8, ["disabled"])
            ])
          ]),
          o.value ? te("", !0) : (C(), K(m(il), {
            key: 0,
            tone: l.value ? "info" : "warning"
          }, {
            default: A(() => [
              he(G(l.value ? t("در حال دریافت فهرست…", "Loading…") : t("فهرست را دوباره دریافت کنید.", "Refresh to get the latest list.")), 1)
            ]),
            _: 1
          }, 8, ["tone"])),
          (C(!0), F(pe, null, qe((y = o.value) == null ? void 0 : y.packages, (w) => {
            var _;
            return C(), F("article", {
              "data-package": w.id,
              key: w.id
            }, [
              N("div", fk, [
                N("div", pk, [
                  L(Me, {
                    name: "package",
                    size: 22
                  }),
                  N("h3", null, G(t(w.title, w.english) || w.id), 1),
                  N("bdi", vk, "v" + G(w.version), 1),
                  (_ = o.value.installed[w.id]) != null && _.digest ? (C(), K(m(ho), {
                    key: 0,
                    tone: "info"
                  }, {
                    default: A(() => [...v[5] || (v[5] = [
                      he("ZIP", -1)
                    ])]),
                    _: 1
                  })) : te("", !0)
                ]),
                L(m(ho), {
                  tone: u(o.value.installed[w.id])[1]
                }, {
                  default: A(() => [
                    he(G(u(o.value.installed[w.id])[0]), 1)
                  ]),
                  _: 2
                }, 1032, ["tone"])
              ]),
              N("div", hk, [
                N("div", mk, [
                  N("span", null, [
                    he(G(t("ماژول", "Module")) + " ", 1),
                    N("bdi", null, G(w.modules.join(", ")), 1)
                  ]),
                  N("span", null, [
                    he(G(t("پیش‌نیاز", "Requires")) + " ", 1),
                    N("bdi", null, G(w.requires.join(", ") || "—"), 1)
                  ])
                ]),
                N("div", gk, [
                  (C(!0), F(pe, null, qe(d(w), (b) => (C(), K(Le, {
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
                    default: A(() => [
                      he(G(c[b][0]), 1),
                      L(Me, {
                        name: c[b][2],
                        size: 16
                      }, null, 8, ["name"])
                    ]),
                    _: 2
                  }, 1032, ["data-command", "tone", "variant", "disabled", "onClick"]))), 128))
                ])
              ])
            ], 8, dk);
          }), 128))
        ], 8, sk),
        L(al, {
          modelValue: a.value,
          "onUpdate:modelValue": v[4] || (v[4] = (w) => a.value = w),
          title: i.value ? c[i.value.action][0] : ""
        }, ka({
          default: A(() => [
            i.value ? (C(), F(pe, { key: 0 }, [
              i.value.file ? te("", !0) : (C(), F("strong", yk, [
                N("bdi", bk, G(i.value.id) + " · v" + G(i.value.version), 1)
              ])),
              i.value.file ? (C(), F("p", _k, [
                N("bdi", null, G(i.value.file.name), 1)
              ])) : te("", !0),
              N("p", null, G(c[i.value.action][3]), 1),
              i.value.action === "rollback" ? (C(), K(m(il), { key: 2 }, {
                default: A(() => [
                  he(G(t("وضعیت پس از بازگشت", "Restored state")) + " · " + G(u(o.value.previous.installed[i.value.id])[0]), 1)
                ]),
                _: 1
              })) : te("", !0)
            ], 64)) : te("", !0)
          ]),
          _: 2
        }, [
          i.value ? {
            name: "footer",
            fn: A(() => [
              L(Le, {
                variant: "ghost",
                tone: "neutral",
                disabled: l.value,
                onClick: v[2] || (v[2] = (w) => a.value = !1)
              }, {
                default: A(() => [
                  he(G(t("انصراف", "Cancel")), 1)
                ]),
                _: 1
              }, 8, ["disabled"]),
              L(Le, {
                tone: c[i.value.action][1],
                busy: l.value,
                onClick: v[3] || (v[3] = (w) => h(i.value))
              }, {
                default: A(() => [
                  he(G(t("تأیید", "Confirm")), 1)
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
}, Ck = /* @__PURE__ */ ja(wk, [["__scopeId", "data-v-b726c9d4"]]), xk = { class: "between" }, kk = { class: "row" }, Sk = ["aria-label", "aria-expanded"], Ek = ["href"], Ok = { class: "row" }, Ak = ["aria-label", "aria-pressed"], Tk = { class: "between catalog-top" }, Pk = { key: 0 }, Ik = ["aria-label", "aria-expanded"], Rk = {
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
    const t = q(!1), n = q();
    function o(a) {
      t.value && (a.type === "click" && !a.target.closest("a, .mini-nav button") || (t.value = !1, a.type === "keydown" && n.value.focus()));
    }
    const l = jt(e, "dark"), i = jt(e, "rail");
    return (a, r) => (C(), F(pe, null, [
      N("header", null, [
        N("div", xk, [
          N("div", kk, [
            N("button", {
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
              L(Me, {
                name: "panel-right",
                size: 20
              })
            ], 40, Sk),
            N("a", {
              class: "brand",
              href: e.home
            }, G(e.brand), 9, Ek),
            r[3] || (r[3] = N("span", { class: "divider" }, null, -1)),
            N("strong", null, G(e.title), 1),
            re(a.$slots, "version")
          ]),
          N("div", Ok, [
            re(a.$slots, "actions"),
            N("button", {
              class: "icon outline",
              "aria-label": l.value ? e.lightLabel : e.darkLabel,
              "aria-pressed": l.value,
              onClick: r[1] || (r[1] = (s) => l.value = !l.value)
            }, [
              L(Me, {
                name: l.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ], 8, Ak)
          ])
        ])
      ]),
      N("div", {
        class: it(["layout", { rail: i.value }])
      }, [
        N("aside", {
          id: "frame-navigation",
          class: it({ expanded: t.value }),
          onClick: o,
          onKeydown: ut(o, ["esc"])
        }, [
          N("div", Tk, [
            i.value ? te("", !0) : (C(), F("b", Pk, G(e.menu), 1)),
            N("button", {
              "aria-label": i.value ? e.expandLabel : e.collapseLabel,
              "aria-expanded": !i.value,
              onClick: r[2] || (r[2] = (s) => {
                i.value = !i.value, a.$emit("toggle");
              })
            }, [
              L(Me, {
                name: "panel-right",
                size: 18
              })
            ], 8, Ik)
          ]),
          re(a.$slots, "navigation")
        ], 34),
        N("main", null, [
          re(a.$slots, "default")
        ])
      ], 2)
    ], 64));
  }
}, $k = ["disabled"], Fk = ["aria-current", "aria-label", "title"], Mk = { key: 0 }, Dk = { key: 0 }, qk = ["href", "aria-current", "title", "aria-label"], Vk = { key: 0 }, Lk = { class: "heading" }, Nk = { class: "between page-path" }, Bk = ["title", "src"], jk = {
  __name: "Panel",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (S, T) => t ? S : T, o = n("مستندات توسعه", "Developer documentation"), l = n("پیشخوان", "Dashboard"), i = /* @__PURE__ */ Object.assign({
      "./modules/accessmanager/pages/accessmanager.vue": Tx,
      "./modules/users/pages/users.vue": rk
    });
    function a({ module: S, bundle: T, export: $ }) {
      return /* @__PURE__ */ pd(
        () => new Promise((U, J) => {
          window.CarvanakVue = eg, window.CarvanakUI = { Button: Le, Glyph: Me };
          const X = document.createElement("script");
          X.src = "/api/v1/plugins/assets/" + S + "/" + T + "/page.js", X.onload = () => window[$] ? U(window[$]) : J(new Error("Missing package export")), X.onerror = J, document.head.append(X);
        })
      );
    }
    const r = Array.from(
      document.querySelectorAll("template[data-page]"),
      ({ dataset: S }) => ({
        ...S,
        component: S.bundle ? a(S) : S.module === "plugins" ? Ck : i["./modules/" + S.module + "/pages/" + S.page + ".vue"]
      })
    ).filter((S) => S.component), s = [...new Set(r.map((S) => S.group))], c = q(location.hash.slice(1)), u = q(""), d = q(null), h = {
      panel: n("رابط پنل", "Panel API"),
      service: n("سرویس مستقل", "Standalone API"),
      iam: n("ارتباط بین سرویس‌ها", "Service to service"),
      identity: n("راهنمای احراز هویت", "Authentication guide")
    };
    function p(S) {
      const T = S.currentTarget.contentDocument;
      if (!T) return;
      const $ = new URL(T.URL);
      u.value = $.pathname === "/admin/docs/identity" && $.searchParams.get("guide") === "auth" ? h.identity : h[T.documentElement.dataset.source] || h.panel;
    }
    function v(S) {
      S.preventDefault();
      const T = d.value;
      T && T.contentWindow.location.replace(T.src);
    }
    const y = () => {
      u.value = "", c.value = location.hash.slice(1);
    };
    window.addEventListener("hashchange", y), _t(() => window.removeEventListener("hashchange", y));
    const w = I(() => c.value.endsWith("/scalar")), _ = I(
      () => r.find((S) => S.page === c.value.replace(/\/scalar$/, ""))
    ), b = I(() => {
      var T, $;
      if (((T = _.value) == null ? void 0 : T.module) === "plugins") return _.value.title;
      const S = ($ = _.value) == null ? void 0 : $.moduleTitle;
      return S ? n("ماژول " + S, S + " module") : l;
    }), f = I(() => {
      var S;
      return ((S = _.value) == null ? void 0 : S.title) ?? l;
    }), g = q(localStorage.getItem("admin-theme") === "dark"), E = q(!1), O = q(!1), R = La();
    Bt(() => {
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
        R(await Pp(S) || ra.logout);
      } catch {
        R(ra.connection);
      }
      O.value = !1;
    }
    function x() {
      location.hash = _.value.page + (w.value ? "" : "/scalar");
    }
    return (S, T) => (C(), K(Rk, {
      dark: g.value,
      "onUpdate:dark": T[0] || (T[0] = ($) => g.value = $),
      rail: E.value,
      "onUpdate:rail": T[1] || (T[1] = ($) => E.value = $),
      home: "/admin",
      brand: n("کاروانک", "Carvanak"),
      title: n("پنل مدیریت", "Administration"),
      menu: n("فهرست مدیریت", "Navigation"),
      "light-label": n("حالت روشن", "Light mode"),
      "dark-label": n("حالت تاریک", "Dark mode"),
      "expand-label": n("باز کردن فهرست", "Expand navigation"),
      "collapse-label": n("جمع کردن فهرست", "Collapse navigation")
    }, {
      actions: A(() => [
        N("button", {
          type: "button",
          class: "guide sign-out",
          disabled: O.value,
          onClick: V
        }, [
          L(Me, { name: "log-out" }),
          he(G(n("خروج", "Sign out")), 1)
        ], 8, $k)
      ]),
      navigation: A(() => [
        N("nav", {
          class: it(E.value ? "mini-nav" : "catalog-nav")
        }, [
          N("a", {
            href: "/admin",
            "aria-current": _.value ? void 0 : "page",
            "aria-label": m(l),
            title: m(l)
          }, [
            L(Me, {
              name: "layout-dashboard",
              size: 17
            }),
            E.value ? te("", !0) : (C(), F("span", Mk, G(m(l)), 1))
          ], 8, Fk),
          (C(), F(pe, null, qe(s, ($) => (C(), F(pe, { key: $ }, [
            E.value ? te("", !0) : (C(), F("h3", Dk, G($), 1)),
            (C(!0), F(pe, null, qe(m(r).filter((U) => U.group === $), (U) => (C(), F("a", {
              key: U.page,
              href: "#" + U.page,
              "aria-current": _.value === U ? "page" : void 0,
              title: U.title,
              "aria-label": U.title
            }, [
              L(Me, {
                name: U.icon,
                size: 17
              }, null, 8, ["name"]),
              E.value ? te("", !0) : (C(), F("span", Vk, G(U.title), 1))
            ], 8, qk))), 128))
          ], 64))), 64))
        ], 2)
      ]),
      default: A(() => [
        N("div", Lk, [
          N("h1", null, G(b.value), 1)
        ]),
        N("div", Nk, [
          L(m(Ip), {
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
          _.value ? (C(), K(Le, {
            key: 0,
            size: "sm",
            tone: "info",
            variant: "soft",
            onClick: x
          }, {
            default: A(() => [
              he(G(w.value ? n("بازگشت", "Back") : m(o)), 1),
              L(Me, {
                name: w.value ? "chevron-left" : "clipboard-list"
              }, null, 8, ["name"])
            ]),
            _: 1
          })) : te("", !0)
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
          }, null, 40, Bk)) : (C(), K(Yl(_.value.component), {
            key: _.value.page
          }))
        ], 64)) : te("", !0)
      ]),
      _: 1
    }, 8, ["dark", "rail", "brand", "title", "menu", "light-label", "dark-label", "expand-label", "collapse-label"]));
  }
}, Uk = /* @__PURE__ */ ja(jk, [["__scopeId", "data-v-992cd9a7"]]);
Yi({ render: () => pt(n1, null, () => pt(Uk)) }).mount(
  "#lab"
);
