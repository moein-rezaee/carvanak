var Rp = Object.defineProperty;
var za = (e) => {
  throw TypeError(e);
};
var Ip = (e, t, n) => t in e ? Rp(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Wt = (e, t, n) => Ip(e, typeof t != "symbol" ? t + "" : t, n), $p = (e, t, n) => t.has(e) || za("Cannot " + n);
var gl = (e, t, n) => ($p(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Ga = (e, t, n) => t.has(e) ? za("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function ri(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const qe = {}, qo = [], Yt = () => {
}, Cc = () => !1, Kl = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Jr = (e) => e.startsWith("onUpdate:"), Xe = Object.assign, Zr = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Fp = Object.prototype.hasOwnProperty, He = (e, t) => Fp.call(e, t), _e = Array.isArray, Vo = (e) => ll(e) === "[object Map]", xo = (e) => ll(e) === "[object Set]", Ya = (e) => ll(e) === "[object Date]", Mp = (e) => ll(e) === "[object RegExp]", Ee = (e) => typeof e == "function", nt = (e) => typeof e == "string", on = (e) => typeof e == "symbol", Ye = (e) => e !== null && typeof e == "object", Qr = (e) => (Ye(e) || Ee(e)) && Ee(e.then) && Ee(e.catch), xc = Object.prototype.toString, ll = (e) => xc.call(e), Dp = (e) => ll(e).slice(8, -1), ai = (e) => ll(e) === "[object Object]", ea = (e) => nt(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, No = /* @__PURE__ */ ri(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), ui = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, Lp = /-\w/g, dt = ui(
  (e) => e.replace(Lp, (t) => t.slice(1).toUpperCase())
), qp = /\B([A-Z])/g, Lt = ui(
  (e) => e.replace(qp, "-$1").toLowerCase()
), Wl = ui((e) => e.charAt(0).toUpperCase() + e.slice(1)), Bo = ui(
  (e) => e ? `on${Wl(e)}` : ""
), Rt = (e, t) => !Object.is(e, t), jo = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, kc = (e, t, n, o = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: o,
    value: n
  });
}, Rs = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, Is = (e) => {
  const t = nt(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let Xa;
const ci = () => Xa || (Xa = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {}), Vp = "Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol", Np = /* @__PURE__ */ ri(Vp);
function Nt(e) {
  if (_e(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const o = e[n], l = nt(o) ? Hp(o) : Nt(o);
      if (l)
        for (const s in l)
          t[s] = l[s];
    }
    return t;
  } else if (nt(e) || Ye(e))
    return e;
}
const Bp = /;(?![^(]*\))/g, jp = /:([^]+)/, Up = /\/\*[^]*?\*\//g;
function Hp(e) {
  const t = {};
  return e.replace(Up, "").split(Bp).forEach((n) => {
    if (n) {
      const o = n.split(jp);
      o.length > 1 && (t[o[0].trim()] = o[1].trim());
    }
  }), t;
}
function lt(e) {
  let t = "";
  if (nt(e))
    t = e;
  else if (_e(e))
    for (let n = 0; n < e.length; n++) {
      const o = lt(e[n]);
      o && (t += o + " ");
    }
  else if (Ye(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function In(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !nt(t) && (e.class = lt(t)), n && (e.style = Nt(n)), e;
}
const Kp = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Wp = /* @__PURE__ */ ri(Kp);
function Ec(e) {
  return !!e || e === "";
}
function zp(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let o = 0; n && o < e.length; o++)
    n = Qn(e[o], t[o]);
  return n;
}
function Qn(e, t) {
  if (e === t) return !0;
  let n = Ya(e), o = Ya(t);
  if (n || o)
    return n && o ? e.getTime() === t.getTime() : !1;
  if (n = on(e), o = on(t), n || o)
    return e === t;
  if (n = _e(e), o = _e(t), n || o)
    return n && o ? zp(e, t) : !1;
  if (n = Ye(e), o = Ye(t), n || o) {
    if (!n || !o)
      return !1;
    const l = Object.keys(e).length, s = Object.keys(t).length;
    if (l !== s)
      return !1;
    for (const i in e) {
      const r = e.hasOwnProperty(i), a = t.hasOwnProperty(i);
      if (r && !a || !r && a || !Qn(e[i], t[i]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function di(e, t) {
  return e.findIndex((n) => Qn(n, t));
}
const Sc = (e) => !!(e && e.__v_isRef === !0), W = (e) => nt(e) ? e : e == null ? "" : _e(e) || Ye(e) && (e.toString === xc || !Ee(e.toString)) ? Sc(e) ? W(e.value) : JSON.stringify(e, Oc, 2) : String(e), Oc = (e, t) => Sc(t) ? Oc(e, t.value) : Vo(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [o, l], s) => (n[Ni(o, s) + " =>"] = l, n),
    {}
  )
} : xo(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Ni(n))
} : on(t) ? Ni(t) : Ye(t) && !_e(t) && !ai(t) ? String(t) : t, Ni = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    on(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
function Gp(e) {
  return e == null ? "initial" : typeof e == "string" ? e === "" ? " " : e : String(e);
}
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let xt;
class ta {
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
function na(e) {
  return new ta(e);
}
function ko() {
  return xt;
}
function Eo(e, t = !1) {
  xt && xt.cleanups.push(e);
}
let Qe;
const Bi = /* @__PURE__ */ new WeakSet();
class Il {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, xt && xt.active && xt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Bi.has(this) && (Bi.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ac(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ja(this), Pc(this);
    const t = Qe, n = nn;
    Qe = this, nn = !0;
    try {
      return this.fn();
    } finally {
      Rc(this), Qe = t, nn = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        sa(t);
      this.deps = this.depsTail = void 0, Ja(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Bi.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    gr(this) && this.run();
  }
  get dirty() {
    return gr(this);
  }
}
let Tc = 0, Sl, Ol;
function Ac(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Ol, Ol = e;
    return;
  }
  e.next = Sl, Sl = e;
}
function oa() {
  Tc++;
}
function la() {
  if (--Tc > 0)
    return;
  if (Ol) {
    let t = Ol;
    for (Ol = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Sl; ) {
    let t = Sl;
    for (Sl = void 0; t; ) {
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
function Pc(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Rc(e) {
  let t, n = e.depsTail, o = n;
  for (; o; ) {
    const l = o.prevDep;
    o.version === -1 ? (o === n && (n = l), sa(o), Yp(o)) : t = o, o.dep.activeLink = o.prevActiveLink, o.prevActiveLink = void 0, o = l;
  }
  e.deps = t, e.depsTail = n;
}
function gr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Ic(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Ic(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === $l) || (e.globalVersion = $l, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !gr(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Qe, o = nn;
  Qe = e, nn = !0;
  try {
    Pc(e);
    const l = e.fn(e._value);
    (t.version === 0 || Rt(l, e._value)) && (e.flags |= 128, e._value = l, t.version++);
  } catch (l) {
    throw t.version++, l;
  } finally {
    Qe = n, nn = o, Rc(e), e.flags &= -3;
  }
}
function sa(e, t = !1) {
  const { dep: n, prevSub: o, nextSub: l } = e;
  if (o && (o.nextSub = l, e.prevSub = void 0), l && (l.prevSub = o, e.nextSub = void 0), n.subs === e && (n.subs = o, !o && n.computed)) {
    n.computed.flags &= -5;
    for (let s = n.computed.deps; s; s = s.nextDep)
      sa(s, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Yp(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
function Xp(e, t) {
  e.effect instanceof Il && (e = e.effect.fn);
  const n = new Il(e);
  t && Xe(n, t);
  try {
    n.run();
  } catch (l) {
    throw n.stop(), l;
  }
  const o = n.run.bind(n);
  return o.effect = n, o;
}
function Jp(e) {
  e.effect.stop();
}
let nn = !0;
const $c = [];
function En() {
  $c.push(nn), nn = !1;
}
function Sn() {
  const e = $c.pop();
  nn = e === void 0 ? !0 : e;
}
function Ja(e) {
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
let $l = 0;
class Zp {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class fi {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Qe || !nn || Qe === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Qe)
      n = this.activeLink = new Zp(Qe, this), Qe.deps ? (n.prevDep = Qe.depsTail, Qe.depsTail.nextDep = n, Qe.depsTail = n) : Qe.deps = Qe.depsTail = n, Fc(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const o = n.nextDep;
      o.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = o), n.prevDep = Qe.depsTail, n.nextDep = void 0, Qe.depsTail.nextDep = n, Qe.depsTail = n, Qe.deps === n && (Qe.deps = o);
    }
    return n;
  }
  trigger(t) {
    this.version++, $l++, this.notify(t);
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
function Fc(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let o = t.deps; o; o = o.nextDep)
        Fc(o);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const $s = /* @__PURE__ */ new WeakMap(), co = Symbol(
  ""
), yr = Symbol(
  ""
), Fl = Symbol(
  ""
);
function kt(e, t, n) {
  if (nn && Qe) {
    let o = $s.get(e);
    o || $s.set(e, o = /* @__PURE__ */ new Map());
    let l = o.get(n);
    l || (o.set(n, l = new fi()), l.map = o, l.key = n), l.track();
  }
}
function _n(e, t, n, o, l, s) {
  const i = $s.get(e);
  if (!i) {
    $l++;
    return;
  }
  const r = (a) => {
    a && a.trigger();
  };
  if (oa(), t === "clear")
    i.forEach(r);
  else {
    const a = _e(e), c = a && ea(n);
    if (a && n === "length") {
      const u = Number(o);
      i.forEach((d, h) => {
        (h === "length" || h === Fl || !on(h) && h >= u) && r(d);
      });
    } else
      switch ((n !== void 0 || i.has(void 0)) && r(i.get(n)), c && r(i.get(Fl)), t) {
        case "add":
          a ? c && r(i.get("length")) : (r(i.get(co)), Vo(e) && r(i.get(yr)));
          break;
        case "delete":
          a || (r(i.get(co)), Vo(e) && r(i.get(yr)));
          break;
        case "set":
          Vo(e) && r(i.get(co));
          break;
      }
  }
  la();
}
function Qp(e, t) {
  const n = $s.get(e);
  return n && n.get(t);
}
function Ao(e) {
  const t = Fe(e);
  return t === e ? t : (kt(t, "iterate", Fl), Bt(e) ? t : t.map(mt));
}
function pi(e) {
  return kt(e = Fe(e), "iterate", Fl), e;
}
const ev = {
  __proto__: null,
  [Symbol.iterator]() {
    return ji(this, Symbol.iterator, mt);
  },
  concat(...e) {
    return Ao(this).concat(
      ...e.map((t) => _e(t) ? Ao(t) : t)
    );
  },
  entries() {
    return ji(this, "entries", (e) => (e[1] = mt(e[1]), e));
  },
  every(e, t) {
    return mn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return mn(this, "filter", e, t, (n) => n.map(mt), arguments);
  },
  find(e, t) {
    return mn(this, "find", e, t, mt, arguments);
  },
  findIndex(e, t) {
    return mn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return mn(this, "findLast", e, t, mt, arguments);
  },
  findLastIndex(e, t) {
    return mn(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return mn(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Ui(this, "includes", e);
  },
  indexOf(...e) {
    return Ui(this, "indexOf", e);
  },
  join(e) {
    return Ao(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Ui(this, "lastIndexOf", e);
  },
  map(e, t) {
    return mn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return yl(this, "pop");
  },
  push(...e) {
    return yl(this, "push", e);
  },
  reduce(e, ...t) {
    return Za(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Za(this, "reduceRight", e, t);
  },
  shift() {
    return yl(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return mn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return yl(this, "splice", e);
  },
  toReversed() {
    return Ao(this).toReversed();
  },
  toSorted(e) {
    return Ao(this).toSorted(e);
  },
  toSpliced(...e) {
    return Ao(this).toSpliced(...e);
  },
  unshift(...e) {
    return yl(this, "unshift", e);
  },
  values() {
    return ji(this, "values", mt);
  }
};
function ji(e, t, n) {
  const o = pi(e), l = o[t]();
  return o !== e && !Bt(e) && (l._next = l.next, l.next = () => {
    const s = l._next();
    return s.done || (s.value = n(s.value)), s;
  }), l;
}
const tv = Array.prototype;
function mn(e, t, n, o, l, s) {
  const i = pi(e), r = i !== e && !Bt(e), a = i[t];
  if (a !== tv[t]) {
    const d = a.apply(e, s);
    return r ? mt(d) : d;
  }
  let c = n;
  i !== e && (r ? c = function(d, h) {
    return n.call(this, mt(d), h, e);
  } : n.length > 2 && (c = function(d, h) {
    return n.call(this, d, h, e);
  }));
  const u = a.call(i, c, o);
  return r && l ? l(u) : u;
}
function Za(e, t, n, o) {
  const l = pi(e);
  let s = n;
  return l !== e && (Bt(e) ? n.length > 3 && (s = function(i, r, a) {
    return n.call(this, i, r, a, e);
  }) : s = function(i, r, a) {
    return n.call(this, i, mt(r), a, e);
  }), l[t](s, ...o);
}
function Ui(e, t, n) {
  const o = Fe(e);
  kt(o, "iterate", Fl);
  const l = o[t](...n);
  return (l === -1 || l === !1) && mi(n[0]) ? (n[0] = Fe(n[0]), o[t](...n)) : l;
}
function yl(e, t, n = []) {
  En(), oa();
  const o = Fe(e)[t].apply(e, n);
  return la(), Sn(), o;
}
const nv = /* @__PURE__ */ ri("__proto__,__v_isRef,__isVue"), Mc = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(on)
);
function ov(e) {
  on(e) || (e = String(e));
  const t = Fe(this);
  return kt(t, "has", e), t.hasOwnProperty(e);
}
class Dc {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, o) {
    if (n === "__v_skip") return t.__v_skip;
    const l = this._isReadonly, s = this._isShallow;
    if (n === "__v_isReactive")
      return !l;
    if (n === "__v_isReadonly")
      return l;
    if (n === "__v_isShallow")
      return s;
    if (n === "__v_raw")
      return o === (l ? s ? jc : Bc : s ? Nc : Vc).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(o) ? t : void 0;
    const i = _e(t);
    if (!l) {
      let a;
      if (i && (a = ev[n]))
        return a;
      if (n === "hasOwnProperty")
        return ov;
    }
    const r = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      it(t) ? t : o
    );
    if ((on(n) ? Mc.has(n) : nv(n)) || (l || kt(t, "get", n), s))
      return r;
    if (it(r)) {
      const a = i && ea(n) ? r : r.value;
      return l && Ye(a) ? Fs(a) : a;
    }
    return Ye(r) ? l ? Fs(r) : $n(r) : r;
  }
}
class Lc extends Dc {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, o, l) {
    let s = t[n];
    if (!this._isShallow) {
      const a = On(s);
      if (!Bt(o) && !On(o) && (s = Fe(s), o = Fe(o)), !_e(t) && it(s) && !it(o))
        return a || (s.value = o), !0;
    }
    const i = _e(t) && ea(n) ? Number(n) < t.length : He(t, n), r = Reflect.set(
      t,
      n,
      o,
      it(t) ? t : l
    );
    return t === Fe(l) && (i ? Rt(o, s) && _n(t, "set", n, o) : _n(t, "add", n, o)), r;
  }
  deleteProperty(t, n) {
    const o = He(t, n);
    t[n];
    const l = Reflect.deleteProperty(t, n);
    return l && o && _n(t, "delete", n, void 0), l;
  }
  has(t, n) {
    const o = Reflect.has(t, n);
    return (!on(n) || !Mc.has(n)) && kt(t, "has", n), o;
  }
  ownKeys(t) {
    return kt(
      t,
      "iterate",
      _e(t) ? "length" : co
    ), Reflect.ownKeys(t);
  }
}
class qc extends Dc {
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
const lv = /* @__PURE__ */ new Lc(), sv = /* @__PURE__ */ new qc(), iv = /* @__PURE__ */ new Lc(!0), rv = /* @__PURE__ */ new qc(!0), br = (e) => e, es = (e) => Reflect.getPrototypeOf(e);
function av(e, t, n) {
  return function(...o) {
    const l = this.__v_raw, s = Fe(l), i = Vo(s), r = e === "entries" || e === Symbol.iterator && i, a = e === "keys" && i, c = l[e](...o), u = n ? br : t ? Ds : mt;
    return !t && kt(
      s,
      "iterate",
      a ? yr : co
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
function ts(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function uv(e, t) {
  const n = {
    get(l) {
      const s = this.__v_raw, i = Fe(s), r = Fe(l);
      e || (Rt(l, r) && kt(i, "get", l), kt(i, "get", r));
      const { has: a } = es(i), c = t ? br : e ? Ds : mt;
      if (a.call(i, l))
        return c(s.get(l));
      if (a.call(i, r))
        return c(s.get(r));
      s !== i && s.get(l);
    },
    get size() {
      const l = this.__v_raw;
      return !e && kt(Fe(l), "iterate", co), l.size;
    },
    has(l) {
      const s = this.__v_raw, i = Fe(s), r = Fe(l);
      return e || (Rt(l, r) && kt(i, "has", l), kt(i, "has", r)), l === r ? s.has(l) : s.has(l) || s.has(r);
    },
    forEach(l, s) {
      const i = this, r = i.__v_raw, a = Fe(r), c = t ? br : e ? Ds : mt;
      return !e && kt(a, "iterate", co), r.forEach((u, d) => l.call(s, c(u), c(d), i));
    }
  };
  return Xe(
    n,
    e ? {
      add: ts("add"),
      set: ts("set"),
      delete: ts("delete"),
      clear: ts("clear")
    } : {
      add(l) {
        !t && !Bt(l) && !On(l) && (l = Fe(l));
        const s = Fe(this);
        return es(s).has.call(s, l) || (s.add(l), _n(s, "add", l, l)), this;
      },
      set(l, s) {
        !t && !Bt(s) && !On(s) && (s = Fe(s));
        const i = Fe(this), { has: r, get: a } = es(i);
        let c = r.call(i, l);
        c || (l = Fe(l), c = r.call(i, l));
        const u = a.call(i, l);
        return i.set(l, s), c ? Rt(s, u) && _n(i, "set", l, s) : _n(i, "add", l, s), this;
      },
      delete(l) {
        const s = Fe(this), { has: i, get: r } = es(s);
        let a = i.call(s, l);
        a || (l = Fe(l), a = i.call(s, l)), r && r.call(s, l);
        const c = s.delete(l);
        return a && _n(s, "delete", l, void 0), c;
      },
      clear() {
        const l = Fe(this), s = l.size !== 0, i = l.clear();
        return s && _n(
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
    n[l] = av(l, e, t);
  }), n;
}
function vi(e, t) {
  const n = uv(e, t);
  return (o, l, s) => l === "__v_isReactive" ? !e : l === "__v_isReadonly" ? e : l === "__v_raw" ? o : Reflect.get(
    He(n, l) && l in o ? n : o,
    l,
    s
  );
}
const cv = {
  get: /* @__PURE__ */ vi(!1, !1)
}, dv = {
  get: /* @__PURE__ */ vi(!1, !0)
}, fv = {
  get: /* @__PURE__ */ vi(!0, !1)
}, pv = {
  get: /* @__PURE__ */ vi(!0, !0)
}, Vc = /* @__PURE__ */ new WeakMap(), Nc = /* @__PURE__ */ new WeakMap(), Bc = /* @__PURE__ */ new WeakMap(), jc = /* @__PURE__ */ new WeakMap();
function vv(e) {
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
function hv(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : vv(Dp(e));
}
function $n(e) {
  return On(e) ? e : hi(
    e,
    !1,
    lv,
    cv,
    Vc
  );
}
function ia(e) {
  return hi(
    e,
    !1,
    iv,
    dv,
    Nc
  );
}
function Fs(e) {
  return hi(
    e,
    !0,
    sv,
    fv,
    Bc
  );
}
function bn(e) {
  return hi(
    e,
    !0,
    rv,
    pv,
    jc
  );
}
function hi(e, t, n, o, l) {
  if (!Ye(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const s = hv(e);
  if (s === 0)
    return e;
  const i = l.get(e);
  if (i)
    return i;
  const r = new Proxy(
    e,
    s === 2 ? o : n
  );
  return l.set(e, r), r;
}
function dn(e) {
  return On(e) ? dn(e.__v_raw) : !!(e && e.__v_isReactive);
}
function On(e) {
  return !!(e && e.__v_isReadonly);
}
function Bt(e) {
  return !!(e && e.__v_isShallow);
}
function mi(e) {
  return e ? !!e.__v_raw : !1;
}
function Fe(e) {
  const t = e && e.__v_raw;
  return t ? Fe(t) : e;
}
function Ms(e) {
  return !He(e, "__v_skip") && Object.isExtensible(e) && kc(e, "__v_skip", !0), e;
}
const mt = (e) => Ye(e) ? $n(e) : e, Ds = (e) => Ye(e) ? Fs(e) : e;
function it(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function D(e) {
  return Uc(e, !1);
}
function at(e) {
  return Uc(e, !0);
}
function Uc(e, t) {
  return it(e) ? e : new mv(e, t);
}
class mv {
  constructor(t, n) {
    this.dep = new fi(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Fe(t), this._value = n ? t : mt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, o = this.__v_isShallow || Bt(t) || On(t);
    t = o ? t : Fe(t), Rt(t, n) && (this._rawValue = t, this._value = o ? t : mt(t), this.dep.trigger());
  }
}
function Hc(e) {
  e.dep && e.dep.trigger();
}
function m(e) {
  return it(e) ? e.value : e;
}
function tt(e) {
  return Ee(e) ? e() : m(e);
}
const gv = {
  get: (e, t, n) => t === "__v_raw" ? e : m(Reflect.get(e, t, n)),
  set: (e, t, n, o) => {
    const l = e[t];
    return it(l) && !it(n) ? (l.value = n, !0) : Reflect.set(e, t, n, o);
  }
};
function ra(e) {
  return dn(e) ? e : new Proxy(e, gv);
}
class yv {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new fi(), { get: o, set: l } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = o, this._set = l;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function aa(e) {
  return new yv(e);
}
function rn(e) {
  const t = _e(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = Kc(e, n);
  return t;
}
class bv {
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
    return Qp(Fe(this._object), this._key);
  }
}
class wv {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
function ua(e, t, n) {
  return it(e) ? e : Ee(e) ? new wv(e) : Ye(e) && arguments.length > 1 ? Kc(e, t, n) : D(e);
}
function Kc(e, t, n) {
  const o = e[t];
  return it(o) ? o : new bv(e, t, n);
}
class _v {
  constructor(t, n, o) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new fi(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = $l - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = o;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Qe !== this)
      return Ac(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Ic(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Cv(e, t, n = !1) {
  let o, l;
  return Ee(e) ? o = e : (o = e.get, l = e.set), new _v(o, l, n);
}
const xv = {
  GET: "get",
  HAS: "has",
  ITERATE: "iterate"
}, kv = {
  SET: "set",
  ADD: "add",
  DELETE: "delete",
  CLEAR: "clear"
}, ns = {}, Ls = /* @__PURE__ */ new WeakMap();
let Bn;
function Ev() {
  return Bn;
}
function Wc(e, t = !1, n = Bn) {
  if (n) {
    let o = Ls.get(n);
    o || Ls.set(n, o = []), o.push(e);
  }
}
function Sv(e, t, n = qe) {
  const { immediate: o, deep: l, once: s, scheduler: i, augmentJob: r, call: a } = n, c = (g) => l ? g : Bt(g) || l === !1 || l === 0 ? Cn(g, 1) : Cn(g);
  let u, d, h, f, p = !1, y = !1;
  if (it(e) ? (d = () => e.value, p = Bt(e)) : dn(e) ? (d = () => c(e), p = !0) : _e(e) ? (y = !0, p = e.some((g) => dn(g) || Bt(g)), d = () => e.map((g) => {
    if (it(g))
      return g.value;
    if (dn(g))
      return c(g);
    if (Ee(g))
      return a ? a(g, 2) : g();
  })) : Ee(e) ? t ? d = a ? () => a(e, 2) : e : d = () => {
    if (h) {
      En();
      try {
        h();
      } finally {
        Sn();
      }
    }
    const g = Bn;
    Bn = u;
    try {
      return a ? a(e, 3, [f]) : e(f);
    } finally {
      Bn = g;
    }
  } : d = Yt, t && l) {
    const g = d, E = l === !0 ? 1 / 0 : l;
    d = () => Cn(g(), E);
  }
  const w = ko(), _ = () => {
    u.stop(), w && w.active && Zr(w.effects, u);
  };
  if (s && t) {
    const g = t;
    t = (...E) => {
      g(...E), _();
    };
  }
  let b = y ? new Array(e.length).fill(ns) : ns;
  const v = (g) => {
    if (!(!(u.flags & 1) || !u.dirty && !g))
      if (t) {
        const E = u.run();
        if (l || p || (y ? E.some((S, O) => Rt(S, b[O])) : Rt(E, b))) {
          h && h();
          const S = Bn;
          Bn = u;
          try {
            const O = [
              E,
              // pass undefined as the old value when it's changed for the first time
              b === ns ? void 0 : y && b[0] === ns ? [] : b,
              f
            ];
            b = E, a ? a(t, 3, O) : (
              // @ts-expect-error
              t(...O)
            );
          } finally {
            Bn = S;
          }
        }
      } else
        u.run();
  };
  return r && r(v), u = new Il(d), u.scheduler = i ? () => i(v, !1) : v, f = (g) => Wc(g, !1, u), h = u.onStop = () => {
    const g = Ls.get(u);
    if (g) {
      if (a)
        a(g, 4);
      else
        for (const E of g) E();
      Ls.delete(u);
    }
  }, t ? o ? v(!0) : b = u.run() : i ? i(v.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function Cn(e, t = 1 / 0, n) {
  if (t <= 0 || !Ye(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, it(e))
    Cn(e.value, t, n);
  else if (_e(e))
    for (let o = 0; o < e.length; o++)
      Cn(e[o], t, n);
  else if (xo(e) || Vo(e))
    e.forEach((o) => {
      Cn(o, t, n);
    });
  else if (ai(e)) {
    for (const o in e)
      Cn(e[o], t, n);
    for (const o of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, o) && Cn(e[o], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
const zc = [];
function Ov(e) {
  zc.push(e);
}
function Tv() {
  zc.pop();
}
function Av(e, t) {
}
const Pv = {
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
}, Rv = {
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
    So(l, t, n);
  }
}
function Zt(e, t, n, o) {
  if (Ee(e)) {
    const l = sl(e, t, n, o);
    return l && Qr(l) && l.catch((s) => {
      So(s, t, n);
    }), l;
  }
  if (_e(e)) {
    const l = [];
    for (let s = 0; s < e.length; s++)
      l.push(Zt(e[s], t, n, o));
    return l;
  }
}
function So(e, t, n, o = !0) {
  const l = t ? t.vnode : null, { errorHandler: s, throwUnhandledErrorInProduction: i } = t && t.appContext.config || qe;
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
    if (s) {
      En(), sl(s, null, 10, [
        e,
        a,
        c
      ]), Sn();
      return;
    }
  }
  Iv(e, n, l, o, i);
}
function Iv(e, t, n, o = !0, l = !1) {
  if (l)
    throw e;
  console.error(e);
}
const It = [];
let un = -1;
const Uo = [];
let jn = null, $o = 0;
const Gc = /* @__PURE__ */ Promise.resolve();
let qs = null;
function ze(e) {
  const t = qs || Gc;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function $v(e) {
  let t = un + 1, n = It.length;
  for (; t < n; ) {
    const o = t + n >>> 1, l = It[o], s = Dl(l);
    s < e || s === e && l.flags & 2 ? t = o + 1 : n = o;
  }
  return t;
}
function ca(e) {
  if (!(e.flags & 1)) {
    const t = Dl(e), n = It[It.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Dl(n) ? It.push(e) : It.splice($v(t), 0, e), e.flags |= 1, Yc();
  }
}
function Yc() {
  qs || (qs = Gc.then(Xc));
}
function Ml(e) {
  _e(e) ? Uo.push(...e) : jn && e.id === -1 ? jn.splice($o + 1, 0, e) : e.flags & 1 || (Uo.push(e), e.flags |= 1), Yc();
}
function Qa(e, t, n = un + 1) {
  for (; n < It.length; n++) {
    const o = It[n];
    if (o && o.flags & 2) {
      if (e && o.id !== e.uid)
        continue;
      It.splice(n, 1), n--, o.flags & 4 && (o.flags &= -2), o(), o.flags & 4 || (o.flags &= -2);
    }
  }
}
function Vs(e) {
  if (Uo.length) {
    const t = [...new Set(Uo)].sort(
      (n, o) => Dl(n) - Dl(o)
    );
    if (Uo.length = 0, jn) {
      jn.push(...t);
      return;
    }
    for (jn = t, $o = 0; $o < jn.length; $o++) {
      const n = jn[$o];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    jn = null, $o = 0;
  }
}
const Dl = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Xc(e) {
  try {
    for (un = 0; un < It.length; un++) {
      const t = It[un];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), sl(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; un < It.length; un++) {
      const t = It[un];
      t && (t.flags &= -2);
    }
    un = -1, It.length = 0, Vs(), qs = null, (It.length || Uo.length) && Xc();
  }
}
let Fo, os = [];
function Jc(e, t) {
  var n, o;
  Fo = e, Fo ? (Fo.enabled = !0, os.forEach(({ event: l, args: s }) => Fo.emit(l, ...s)), os = []) : /* handle late devtools injection - only do this if we are in an actual */ /* browser environment to avoid the timer handle stalling test runner exit */ /* (#4815) */ typeof window < "u" && // some envs mock window but not fully
  window.HTMLElement && // also exclude jsdom
  // eslint-disable-next-line no-restricted-syntax
  !((o = (n = window.navigator) == null ? void 0 : n.userAgent) != null && o.includes("jsdom")) ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((s) => {
    Jc(s, t);
  }), setTimeout(() => {
    Fo || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, os = []);
  }, 3e3)) : os = [];
}
let yt = null, gi = null;
function Ll(e) {
  const t = yt;
  return yt = e, gi = e && e.type.__scopeId || null, t;
}
function Fv(e) {
  gi = e;
}
function Mv() {
  gi = null;
}
const Dv = (e) => R;
function R(e, t = yt, n) {
  if (!t || e._n)
    return e;
  const o = (...l) => {
    o._d && Nl(-1);
    const s = Ll(t);
    let i;
    try {
      i = e(...l);
    } finally {
      Ll(s), o._d && Nl(1);
    }
    return i;
  };
  return o._n = !0, o._c = !0, o._d = !0, o;
}
function Et(e, t) {
  if (yt === null)
    return e;
  const n = Zl(yt), o = e.dirs || (e.dirs = []);
  for (let l = 0; l < t.length; l++) {
    let [s, i, r, a = qe] = t[l];
    s && (Ee(s) && (s = {
      mounted: s,
      updated: s
    }), s.deep && Cn(i), o.push({
      dir: s,
      instance: n,
      value: i,
      oldValue: void 0,
      arg: r,
      modifiers: a
    }));
  }
  return e;
}
function cn(e, t, n, o) {
  const l = e.dirs, s = t && t.dirs;
  for (let i = 0; i < l.length; i++) {
    const r = l[i];
    s && (r.oldValue = s[i].value);
    let a = r.dir[o];
    a && (En(), Zt(a, n, 8, [
      e.el,
      r,
      e,
      t
    ]), Sn());
  }
}
const Zc = Symbol("_vte"), Qc = (e) => e.__isTeleport, Tl = (e) => e && (e.disabled || e.disabled === ""), eu = (e) => e && (e.defer || e.defer === ""), tu = (e) => typeof SVGElement < "u" && e instanceof SVGElement, nu = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, wr = (e, t) => {
  const n = e && e.to;
  return nt(n) ? t ? t(n) : null : n;
}, ed = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, o, l, s, i, r, a, c) {
    const {
      mc: u,
      pc: d,
      pbc: h,
      o: { insert: f, querySelector: p, createText: y, createComment: w }
    } = c, _ = Tl(t.props);
    let { shapeFlag: b, children: v, dynamicChildren: g } = t;
    if (e == null) {
      const E = t.el = y(""), S = t.anchor = y("");
      f(E, n, o), f(S, n, o);
      const O = (x, T) => {
        b & 16 && u(
          v,
          x,
          T,
          l,
          s,
          i,
          r,
          a
        );
      }, A = () => {
        const x = t.target = wr(t.props, p), T = td(x, t, y, f);
        x && (i !== "svg" && tu(x) ? i = "svg" : i !== "mathml" && nu(x) && (i = "mathml"), l && l.isCE && (l.ce._teleportTargets || (l.ce._teleportTargets = /* @__PURE__ */ new Set())).add(x), _ || (O(x, T), _s(t, !1)));
      };
      _ && (O(n, S), _s(t, !0)), eu(t.props) ? (t.el.__isMounted = !1, ct(() => {
        A(), delete t.el.__isMounted;
      }, s)) : A();
    } else {
      if (eu(t.props) && e.el.__isMounted === !1) {
        ct(() => {
          ed.process(
            e,
            t,
            n,
            o,
            l,
            s,
            i,
            r,
            a,
            c
          );
        }, s);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const E = t.anchor = e.anchor, S = t.target = e.target, O = t.targetAnchor = e.targetAnchor, A = Tl(e.props), x = A ? n : S, T = A ? E : O;
      if (i === "svg" || tu(S) ? i = "svg" : (i === "mathml" || nu(S)) && (i = "mathml"), g ? (h(
        e.dynamicChildren,
        g,
        x,
        l,
        s,
        i,
        r
      ), _a(e, t, !0)) : a || d(
        e,
        t,
        x,
        T,
        l,
        s,
        i,
        r,
        !1
      ), _)
        A ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : ls(
          t,
          n,
          E,
          c,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const j = t.target = wr(
          t.props,
          p
        );
        j && ls(
          t,
          j,
          null,
          c,
          0
        );
      } else A && ls(
        t,
        S,
        O,
        c,
        1
      );
      _s(t, _);
    }
  },
  remove(e, t, n, { um: o, o: { remove: l } }, s) {
    const {
      shapeFlag: i,
      children: r,
      anchor: a,
      targetStart: c,
      targetAnchor: u,
      target: d,
      props: h
    } = e;
    if (d && (l(c), l(u)), s && l(a), i & 16) {
      const f = s || !Tl(h);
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
  move: ls,
  hydrate: Lv
};
function ls(e, t, n, { o: { insert: o }, m: l }, s = 2) {
  s === 0 && o(e.targetAnchor, t, n);
  const { el: i, anchor: r, shapeFlag: a, children: c, props: u } = e, d = s === 2;
  if (d && o(i, t, n), (!d || Tl(u)) && a & 16)
    for (let h = 0; h < c.length; h++)
      l(
        c[h],
        t,
        n,
        2
      );
  d && o(r, t, n);
}
function Lv(e, t, n, o, l, s, {
  o: { nextSibling: i, parentNode: r, querySelector: a, insert: c, createText: u }
}, d) {
  function h(y, w, _, b) {
    w.anchor = d(
      i(y),
      w,
      r(y),
      n,
      o,
      l,
      s
    ), w.targetStart = _, w.targetAnchor = b;
  }
  const f = t.target = wr(
    t.props,
    a
  ), p = Tl(t.props);
  if (f) {
    const y = f._lpa || f.firstChild;
    if (t.shapeFlag & 16)
      if (p)
        h(
          e,
          t,
          y,
          y && i(y)
        );
      else {
        t.anchor = i(e);
        let w = y;
        for (; w; ) {
          if (w && w.nodeType === 8) {
            if (w.data === "teleport start anchor")
              t.targetStart = w;
            else if (w.data === "teleport anchor") {
              t.targetAnchor = w, f._lpa = t.targetAnchor && i(t.targetAnchor);
              break;
            }
          }
          w = i(w);
        }
        t.targetAnchor || td(f, t, u, c), d(
          y && i(y),
          t,
          f,
          n,
          o,
          l,
          s
        );
      }
    _s(t, p);
  } else p && t.shapeFlag & 16 && h(e, t, e, i(e));
  return t.anchor && i(t.anchor);
}
const yi = ed;
function _s(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let o, l;
    for (t ? (o = e.el, l = e.anchor) : (o = e.targetStart, l = e.targetAnchor); o && o !== l; )
      o.nodeType === 1 && o.setAttribute("data-v-owner", n.uid), o = o.nextSibling;
    n.ut();
  }
}
function td(e, t, n, o) {
  const l = t.targetStart = n(""), s = t.targetAnchor = n("");
  return l[Zc] = s, e && (o(l, e), o(s, e)), s;
}
const wn = Symbol("_leaveCb"), ss = Symbol("_enterCb");
function da() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return je(() => {
    e.isMounted = !0;
  }), Ot(() => {
    e.isUnmounting = !0;
  }), e;
}
const zt = [Function, Array], fa = {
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
}, nd = (e) => {
  const t = e.subTree;
  return t.component ? nd(t.component) : t;
}, qv = {
  name: "BaseTransition",
  props: fa,
  setup(e, { slots: t }) {
    const n = Je(), o = da();
    return () => {
      const l = t.default && bi(t.default(), !0);
      if (!l || !l.length)
        return;
      const s = od(l), i = Fe(e), { mode: r } = i;
      if (o.isLeaving)
        return Hi(s);
      const a = ou(s);
      if (!a)
        return Hi(s);
      let c = Go(
        a,
        i,
        o,
        n,
        // #11061, ensure enterHooks is fresh after clone
        (d) => c = d
      );
      a.type !== st && Tn(a, c);
      let u = n.subTree && ou(n.subTree);
      if (u && u.type !== st && !en(u, a) && nd(n).type !== st) {
        let d = Go(
          u,
          i,
          o,
          n
        );
        if (Tn(u, d), r === "out-in" && a.type !== st)
          return o.isLeaving = !0, d.afterLeave = () => {
            o.isLeaving = !1, n.job.flags & 8 || n.update(), delete d.afterLeave, u = void 0;
          }, Hi(s);
        r === "in-out" && a.type !== st ? d.delayLeave = (h, f, p) => {
          const y = sd(
            o,
            u
          );
          y[String(u.key)] = u, h[wn] = () => {
            f(), h[wn] = void 0, delete c.delayedLeave, u = void 0;
          }, c.delayedLeave = () => {
            p(), delete c.delayedLeave, u = void 0;
          };
        } : u = void 0;
      } else u && (u = void 0);
      return s;
    };
  }
};
function od(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== st) {
        t = n;
        break;
      }
  }
  return t;
}
const ld = qv;
function sd(e, t) {
  const { leavingVNodes: n } = e;
  let o = n.get(t.type);
  return o || (o = /* @__PURE__ */ Object.create(null), n.set(t.type, o)), o;
}
function Go(e, t, n, o, l) {
  const {
    appear: s,
    mode: i,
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
  } = t, g = String(e.key), E = sd(n, e), S = (x, T) => {
    x && Zt(
      x,
      o,
      9,
      T
    );
  }, O = (x, T) => {
    const j = T[1];
    S(x, T), _e(x) ? x.every((L) => L.length <= 1) && j() : x.length <= 1 && j();
  }, A = {
    mode: i,
    persisted: r,
    beforeEnter(x) {
      let T = a;
      if (!n.isMounted)
        if (s)
          T = w || a;
        else
          return;
      x[wn] && x[wn](
        !0
        /* cancelled */
      );
      const j = E[g];
      j && en(e, j) && j.el[wn] && j.el[wn](), S(T, [x]);
    },
    enter(x) {
      let T = c, j = u, L = d;
      if (!n.isMounted)
        if (s)
          T = _ || c, j = b || u, L = v || d;
        else
          return;
      let z = !1;
      const Z = x[ss] = (J) => {
        z || (z = !0, J ? S(L, [x]) : S(j, [x]), A.delayedLeave && A.delayedLeave(), x[ss] = void 0);
      };
      T ? O(T, [x, Z]) : Z();
    },
    leave(x, T) {
      const j = String(e.key);
      if (x[ss] && x[ss](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return T();
      S(h, [x]);
      let L = !1;
      const z = x[wn] = (Z) => {
        L || (L = !0, T(), Z ? S(y, [x]) : S(p, [x]), x[wn] = void 0, E[j] === e && delete E[j]);
      };
      E[j] = e, f ? O(f, [x, z]) : z();
    },
    clone(x) {
      const T = Go(
        x,
        t,
        n,
        o,
        l
      );
      return l && l(T), T;
    }
  };
  return A;
}
function Hi(e) {
  if (Gl(e))
    return e = ln(e), e.children = null, e;
}
function ou(e) {
  if (!Gl(e))
    return Qc(e.type) && e.children ? od(e.children) : e;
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
function Tn(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Tn(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function bi(e, t = !1, n) {
  let o = [], l = 0;
  for (let s = 0; s < e.length; s++) {
    let i = e[s];
    const r = n == null ? i.key : String(n) + String(i.key != null ? i.key : s);
    i.type === fe ? (i.patchFlag & 128 && l++, o = o.concat(
      bi(i.children, t, r)
    )) : (t || i.type !== st) && o.push(r != null ? ln(i, { key: r }) : i);
  }
  if (l > 1)
    for (let s = 0; s < o.length; s++)
      o[s].patchFlag = -2;
  return o;
}
// @__NO_SIDE_EFFECTS__
function ye(e, t) {
  return Ee(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Xe({ name: e.name }, t, { setup: e })
  ) : e;
}
function zl() {
  const e = Je();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function pa(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Vv(e) {
  const t = Je(), n = at(null);
  if (t) {
    const l = t.refs === qe ? t.refs = {} : t.refs;
    Object.defineProperty(l, e, {
      enumerable: !0,
      get: () => n.value,
      set: (s) => n.value = s
    });
  }
  return n;
}
const Ns = /* @__PURE__ */ new WeakMap();
function Ho(e, t, n, o, l = !1) {
  if (_e(e)) {
    e.forEach(
      (p, y) => Ho(
        p,
        t && (_e(t) ? t[y] : t),
        n,
        o,
        l
      )
    );
    return;
  }
  if (zn(o) && !l) {
    o.shapeFlag & 512 && o.type.__asyncResolved && o.component.subTree.component && Ho(e, t, n, o.component.subTree);
    return;
  }
  const s = o.shapeFlag & 4 ? Zl(o.component) : o.el, i = l ? null : s, { i: r, r: a } = e, c = t && t.r, u = r.refs === qe ? r.refs = {} : r.refs, d = r.setupState, h = Fe(d), f = d === qe ? Cc : (p) => He(h, p);
  if (c != null && c !== a) {
    if (lu(t), nt(c))
      u[c] = null, f(c) && (d[c] = null);
    else if (it(c)) {
      c.value = null;
      const p = t;
      p.k && (u[p.k] = null);
    }
  }
  if (Ee(a))
    sl(a, r, 12, [i, u]);
  else {
    const p = nt(a), y = it(a);
    if (p || y) {
      const w = () => {
        if (e.f) {
          const _ = p ? f(a) ? d[a] : u[a] : a.value;
          if (l)
            _e(_) && Zr(_, s);
          else if (_e(_))
            _.includes(s) || _.push(s);
          else if (p)
            u[a] = [s], f(a) && (d[a] = u[a]);
          else {
            const b = [s];
            a.value = b, e.k && (u[e.k] = b);
          }
        } else p ? (u[a] = i, f(a) && (d[a] = i)) : y && (a.value = i, e.k && (u[e.k] = i));
      };
      if (i) {
        const _ = () => {
          w(), Ns.delete(e);
        };
        _.id = -1, Ns.set(e, _), ct(_, n);
      } else
        lu(e), w();
    }
  }
}
function lu(e) {
  const t = Ns.get(e);
  t && (t.flags |= 8, Ns.delete(e));
}
let su = !1;
const Po = () => {
  su || (console.error("Hydration completed but contains mismatches."), su = !0);
}, Nv = (e) => e.namespaceURI.includes("svg") && e.tagName !== "foreignObject", Bv = (e) => e.namespaceURI.includes("MathML"), is = (e) => {
  if (e.nodeType === 1) {
    if (Nv(e)) return "svg";
    if (Bv(e)) return "mathml";
  }
}, Mo = (e) => e.nodeType === 8;
function jv(e) {
  const {
    mt: t,
    p: n,
    o: {
      patchProp: o,
      createText: l,
      nextSibling: s,
      parentNode: i,
      remove: r,
      insert: a,
      createComment: c
    }
  } = e, u = (v, g) => {
    if (!g.hasChildNodes()) {
      n(null, v, g), Vs(), g._vnode = v;
      return;
    }
    d(g.firstChild, v, null, null, null), Vs(), g._vnode = v;
  }, d = (v, g, E, S, O, A = !1) => {
    A = A || !!g.dynamicChildren;
    const x = Mo(v) && v.data === "[", T = () => y(
      v,
      g,
      E,
      S,
      O,
      x
    ), { type: j, ref: L, shapeFlag: z, patchFlag: Z } = g;
    let J = v.nodeType;
    g.el = v, Z === -2 && (A = !1, g.dynamicChildren = null);
    let U = null;
    switch (j) {
      case Gn:
        J !== 3 ? g.children === "" ? (a(g.el = l(""), i(v), v), U = v) : U = T() : (v.data !== g.children && (Po(), v.data = g.children), U = s(v));
        break;
      case st:
        b(v) ? (U = s(v), _(
          g.el = v.content.firstChild,
          v,
          E
        )) : J !== 8 || x ? U = T() : U = s(v);
        break;
      case po:
        if (x && (v = s(v), J = v.nodeType), J === 1 || J === 3) {
          U = v;
          const B = !g.children.length;
          for (let M = 0; M < g.staticCount; M++)
            B && (g.children += U.nodeType === 1 ? U.outerHTML : U.data), M === g.staticCount - 1 && (g.anchor = U), U = s(U);
          return x ? s(U) : U;
        } else
          T();
        break;
      case fe:
        x ? U = p(
          v,
          g,
          E,
          S,
          O,
          A
        ) : U = T();
        break;
      default:
        if (z & 1)
          (J !== 1 || g.type.toLowerCase() !== v.tagName.toLowerCase()) && !b(v) ? U = T() : U = h(
            v,
            g,
            E,
            S,
            O,
            A
          );
        else if (z & 6) {
          g.slotScopeIds = O;
          const B = i(v);
          if (x ? U = w(v) : Mo(v) && v.data === "teleport start" ? U = w(v, v.data, "teleport end") : U = s(v), t(
            g,
            B,
            null,
            E,
            S,
            is(B),
            A
          ), zn(g) && !g.type.__asyncResolved) {
            let M;
            x ? (M = N(fe), M.anchor = U ? U.previousSibling : B.lastChild) : M = v.nodeType === 3 ? ve("") : N("div"), M.el = v, g.component.subTree = M;
          }
        } else z & 64 ? J !== 8 ? U = T() : U = g.type.hydrate(
          v,
          g,
          E,
          S,
          O,
          A,
          e,
          f
        ) : z & 128 && (U = g.type.hydrate(
          v,
          g,
          E,
          S,
          is(i(v)),
          O,
          A,
          e,
          d
        ));
    }
    return L != null && Ho(L, null, S, g), U;
  }, h = (v, g, E, S, O, A) => {
    A = A || !!g.dynamicChildren;
    const { type: x, props: T, patchFlag: j, shapeFlag: L, dirs: z, transition: Z } = g, J = x === "input" || x === "option";
    if (J || j !== -1) {
      z && cn(g, null, E, "created");
      let U = !1;
      if (b(v)) {
        U = Pd(
          null,
          // no need check parentSuspense in hydration
          Z
        ) && E && E.vnode.props && E.vnode.props.appear;
        const M = v.content.firstChild;
        if (U) {
          const te = M.getAttribute("class");
          te && (M.$cls = te), Z.beforeEnter(M);
        }
        _(M, v, E), g.el = v = M;
      }
      if (L & 16 && // skip if element has innerHTML / textContent
      !(T && (T.innerHTML || T.textContent))) {
        let M = f(
          v.firstChild,
          g,
          v,
          E,
          S,
          O,
          A
        );
        for (; M; ) {
          rs(
            v,
            1
            /* CHILDREN */
          ) || Po();
          const te = M;
          M = M.nextSibling, r(te);
        }
      } else if (L & 8) {
        let M = g.children;
        M[0] === `
` && (v.tagName === "PRE" || v.tagName === "TEXTAREA") && (M = M.slice(1)), v.textContent !== M && (rs(
          v,
          0
          /* TEXT */
        ) || Po(), v.textContent = g.children);
      }
      if (T) {
        if (J || !A || j & 48) {
          const M = v.tagName.includes("-");
          for (const te in T)
            (J && (te.endsWith("value") || te === "indeterminate") || Kl(te) && !No(te) || // force hydrate v-bind with .prop modifiers
            te[0] === "." || M) && o(v, te, null, T[te], void 0, E);
        } else if (T.onClick)
          o(
            v,
            "onClick",
            null,
            T.onClick,
            void 0,
            E
          );
        else if (j & 4 && dn(T.style))
          for (const M in T.style) T.style[M];
      }
      let B;
      (B = T && T.onVnodeBeforeMount) && Ft(B, E, g), z && cn(g, null, E, "beforeMount"), ((B = T && T.onVnodeMounted) || z || U) && qd(() => {
        B && Ft(B, E, g), U && Z.enter(v), z && cn(g, null, E, "mounted");
      }, S);
    }
    return v.nextSibling;
  }, f = (v, g, E, S, O, A, x) => {
    x = x || !!g.dynamicChildren;
    const T = g.children, j = T.length;
    for (let L = 0; L < j; L++) {
      const z = x ? T[L] : T[L] = Mt(T[L]), Z = z.type === Gn;
      v ? (Z && !x && L + 1 < j && Mt(T[L + 1]).type === Gn && (a(
        l(
          v.data.slice(z.children.length)
        ),
        E,
        s(v)
      ), v.data = z.children), v = d(
        v,
        z,
        S,
        O,
        A,
        x
      )) : Z && !z.children ? a(z.el = l(""), E) : (rs(
        E,
        1
        /* CHILDREN */
      ) || Po(), n(
        null,
        z,
        E,
        null,
        S,
        O,
        is(E),
        A
      ));
    }
    return v;
  }, p = (v, g, E, S, O, A) => {
    const { slotScopeIds: x } = g;
    x && (O = O ? O.concat(x) : x);
    const T = i(v), j = f(
      s(v),
      g,
      T,
      E,
      S,
      O,
      A
    );
    return j && Mo(j) && j.data === "]" ? s(g.anchor = j) : (Po(), a(g.anchor = c("]"), T, j), j);
  }, y = (v, g, E, S, O, A) => {
    if (rs(
      v.parentElement,
      1
      /* CHILDREN */
    ) || Po(), g.el = null, A) {
      const j = w(v);
      for (; ; ) {
        const L = s(v);
        if (L && L !== j)
          r(L);
        else
          break;
      }
    }
    const x = s(v), T = i(v);
    return r(v), n(
      null,
      g,
      T,
      x,
      E,
      S,
      is(T),
      O
    ), E && (E.vnode.el = g.el, Si(E, g.el)), x;
  }, w = (v, g = "[", E = "]") => {
    let S = 0;
    for (; v; )
      if (v = s(v), v && Mo(v) && (v.data === g && S++, v.data === E)) {
        if (S === 0)
          return s(v);
        S--;
      }
    return v;
  }, _ = (v, g, E) => {
    const S = g.parentNode;
    S && S.replaceChild(v, g);
    let O = E;
    for (; O; )
      O.vnode.el === g && (O.vnode.el = O.subTree.el = v), O = O.parent;
  }, b = (v) => v.nodeType === 1 && v.tagName === "TEMPLATE";
  return [u, d];
}
const iu = "data-allow-mismatch", Uv = {
  0: "text",
  1: "children",
  2: "class",
  3: "style",
  4: "attribute"
};
function rs(e, t) {
  if (t === 0 || t === 1)
    for (; e && !e.hasAttribute(iu); )
      e = e.parentElement;
  const n = e && e.getAttribute(iu);
  if (n == null)
    return !1;
  if (n === "")
    return !0;
  {
    const o = n.split(",");
    return t === 0 && o.includes("children") ? !0 : o.includes(Uv[t]);
  }
}
const Hv = ci().requestIdleCallback || ((e) => setTimeout(e, 1)), Kv = ci().cancelIdleCallback || ((e) => clearTimeout(e)), Wv = (e = 1e4) => (t) => {
  const n = Hv(t, { timeout: e });
  return () => Kv(n);
};
function zv(e) {
  const { top: t, left: n, bottom: o, right: l } = e.getBoundingClientRect(), { innerHeight: s, innerWidth: i } = window;
  return (t > 0 && t < s || o > 0 && o < s) && (n > 0 && n < i || l > 0 && l < i);
}
const Gv = (e) => (t, n) => {
  const o = new IntersectionObserver((l) => {
    for (const s of l)
      if (s.isIntersecting) {
        o.disconnect(), t();
        break;
      }
  }, e);
  return n((l) => {
    if (l instanceof Element) {
      if (zv(l))
        return t(), o.disconnect(), !1;
      o.observe(l);
    }
  }), () => o.disconnect();
}, Yv = (e) => (t) => {
  if (e) {
    const n = matchMedia(e);
    if (n.matches)
      t();
    else
      return n.addEventListener("change", t, { once: !0 }), () => n.removeEventListener("change", t);
  }
}, Xv = (e = []) => (t, n) => {
  nt(e) && (e = [e]);
  let o = !1;
  const l = (i) => {
    o || (o = !0, s(), t(), i.target.dispatchEvent(new i.constructor(i.type, i)));
  }, s = () => {
    n((i) => {
      for (const r of e)
        i.removeEventListener(r, l);
    });
  };
  return n((i) => {
    for (const r of e)
      i.addEventListener(r, l, { once: !0 });
  }), s;
};
function Jv(e, t) {
  if (Mo(e) && e.data === "[") {
    let n = 1, o = e.nextSibling;
    for (; o; ) {
      if (o.nodeType === 1) {
        if (t(o) === !1)
          break;
      } else if (Mo(o))
        if (o.data === "]") {
          if (--n === 0) break;
        } else o.data === "[" && n++;
      o = o.nextSibling;
    }
  } else
    t(e);
}
const zn = (e) => !!e.type.__asyncLoader;
// @__NO_SIDE_EFFECTS__
function id(e) {
  Ee(e) && (e = { loader: e });
  const {
    loader: t,
    loadingComponent: n,
    errorComponent: o,
    delay: l = 200,
    hydrate: s,
    timeout: i,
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
  return /* @__PURE__ */ ye({
    name: "AsyncComponentWrapper",
    __asyncLoader: f,
    __asyncHydrate(p, y, w) {
      let _ = !1;
      (y.bu || (y.bu = [])).push(() => _ = !0);
      const b = () => {
        _ || w();
      }, v = s ? () => {
        const g = s(
          b,
          (E) => Jv(p, E)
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
      if (pa(p), u)
        return () => Ki(u, p);
      const y = (v) => {
        c = null, So(
          v,
          p,
          13,
          !o
        );
      };
      if (r && p.suspense || Yo)
        return f().then((v) => () => Ki(v, p)).catch((v) => (y(v), () => o ? N(o, {
          error: v
        }) : null));
      const w = D(!1), _ = D(), b = D(!!l);
      return l && setTimeout(() => {
        b.value = !1;
      }, l), i != null && setTimeout(() => {
        if (!w.value && !_.value) {
          const v = new Error(
            `Async component timed out after ${i}ms.`
          );
          y(v), _.value = v;
        }
      }, i), f().then(() => {
        w.value = !0, p.parent && Gl(p.parent.vnode) && p.parent.update();
      }).catch((v) => {
        y(v), _.value = v;
      }), () => {
        if (w.value && u)
          return Ki(u, p);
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
function Ki(e, t) {
  const { ref: n, props: o, children: l, ce: s } = t.vnode, i = N(e, o, l);
  return i.ref = n, i.ce = s, delete t.vnode.ce, i;
}
const Gl = (e) => e.type.__isKeepAlive, Zv = {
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
    const l = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
    let i = null;
    const r = n.suspense, {
      renderer: {
        p: a,
        m: c,
        um: u,
        o: { createElement: d }
      }
    } = o, h = d("div");
    o.activate = (b, v, g, E, S) => {
      const O = b.component;
      c(b, v, g, 0, r), a(
        O.vnode,
        b,
        v,
        g,
        O,
        r,
        E,
        b.slotScopeIds,
        S
      ), ct(() => {
        O.isDeactivated = !1, O.a && jo(O.a);
        const A = b.props && b.props.onVnodeMounted;
        A && Ft(A, O.parent, b);
      }, r);
    }, o.deactivate = (b) => {
      const v = b.component;
      js(v.m), js(v.a), c(b, h, null, 1, r), ct(() => {
        v.da && jo(v.da);
        const g = b.props && b.props.onVnodeUnmounted;
        g && Ft(g, v.parent, b), v.isDeactivated = !0;
      }, r);
    };
    function f(b) {
      Wi(b), u(b, n, r, !0);
    }
    function p(b) {
      l.forEach((v, g) => {
        const E = Rr(v.type);
        E && !b(E) && y(g);
      });
    }
    function y(b) {
      const v = l.get(b);
      v && (!i || !en(v, i)) ? f(v) : i && Wi(i), l.delete(b), s.delete(b);
    }
    he(
      () => [e.include, e.exclude],
      ([b, v]) => {
        b && p((g) => xl(b, g)), v && p((g) => !xl(v, g));
      },
      // prune post-render after `current` has been updated
      { flush: "post", deep: !0 }
    );
    let w = null;
    const _ = () => {
      w != null && (Us(n.subTree.type) ? ct(() => {
        l.set(w, as(n.subTree));
      }, n.subTree.suspense) : l.set(w, as(n.subTree)));
    };
    return je(_), pn(_), Ot(() => {
      l.forEach((b) => {
        const { subTree: v, suspense: g } = n, E = as(v);
        if (b.type === E.type && b.key === E.key) {
          Wi(E);
          const S = E.component.da;
          S && ct(S, g);
          return;
        }
        f(b);
      });
    }), () => {
      if (w = null, !t.default)
        return i = null;
      const b = t.default(), v = b[0];
      if (b.length > 1)
        return i = null, b;
      if (!An(v) || !(v.shapeFlag & 4) && !(v.shapeFlag & 128))
        return i = null, v;
      let g = as(v);
      if (g.type === st)
        return i = null, g;
      const E = g.type, S = Rr(
        zn(g) ? g.type.__asyncResolved || {} : E
      ), { include: O, exclude: A, max: x } = e;
      if (O && (!S || !xl(O, S)) || A && S && xl(A, S))
        return g.shapeFlag &= -257, i = g, v;
      const T = g.key == null ? E : g.key, j = l.get(T);
      return g.el && (g = ln(g), v.shapeFlag & 128 && (v.ssContent = g)), w = T, j ? (g.el = j.el, g.component = j.component, g.transition && Tn(g, g.transition), g.shapeFlag |= 512, s.delete(T), s.add(T)) : (s.add(T), x && s.size > parseInt(x, 10) && y(s.values().next().value)), g.shapeFlag |= 256, i = g, Us(v.type) ? v : g;
    };
  }
}, Qv = Zv;
function xl(e, t) {
  return _e(e) ? e.some((n) => xl(n, t)) : nt(e) ? e.split(",").includes(t) : Mp(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function wi(e, t) {
  rd(e, "a", t);
}
function _i(e, t) {
  rd(e, "da", t);
}
function rd(e, t, n = gt) {
  const o = e.__wdc || (e.__wdc = () => {
    let l = n;
    for (; l; ) {
      if (l.isDeactivated)
        return;
      l = l.parent;
    }
    return e();
  });
  if (Ci(t, o, n), n) {
    let l = n.parent;
    for (; l && l.parent; )
      Gl(l.parent.vnode) && eh(o, t, n, l), l = l.parent;
  }
}
function eh(e, t, n, o) {
  const l = Ci(
    t,
    e,
    o,
    !0
    /* prepend */
  );
  bt(() => {
    Zr(o[t], l);
  }, n);
}
function Wi(e) {
  e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function as(e) {
  return e.shapeFlag & 128 ? e.ssContent : e;
}
function Ci(e, t, n = gt, o = !1) {
  if (n) {
    const l = n[e] || (n[e] = []), s = t.__weh || (t.__weh = (...i) => {
      En();
      const r = go(n), a = Zt(t, n, e, i);
      return r(), Sn(), a;
    });
    return o ? l.unshift(s) : l.push(s), s;
  }
}
const Fn = (e) => (t, n = gt) => {
  (!Yo || e === "sp") && Ci(e, (...o) => t(...o), n);
}, va = Fn("bm"), je = Fn("m"), il = Fn(
  "bu"
), pn = Fn("u"), Ot = Fn(
  "bum"
), bt = Fn("um"), ad = Fn(
  "sp"
), ud = Fn("rtg"), cd = Fn("rtc");
function dd(e, t = gt) {
  Ci("ec", e, t);
}
const ha = "components", th = "directives";
function nh(e, t) {
  return ma(ha, e, !0, t) || e;
}
const fd = Symbol.for("v-ndc");
function Yl(e) {
  return nt(e) ? ma(ha, e, !1) || e : e || fd;
}
function oh(e) {
  return ma(th, e);
}
function ma(e, t, n = !0, o = !1) {
  const l = yt || gt;
  if (l) {
    const s = l.type;
    if (e === ha) {
      const r = Rr(
        s,
        !1
      );
      if (r && (r === t || r === dt(t) || r === Wl(dt(t))))
        return s;
    }
    const i = (
      // local registration
      // check instance[type] first which is resolved for options API
      ru(l[e] || s[e], t) || // global registration
      ru(l.appContext[e], t)
    );
    return !i && o ? s : i;
  }
}
function ru(e, t) {
  return e && (e[t] || e[dt(t)] || e[Wl(dt(t))]);
}
function Le(e, t, n, o) {
  let l;
  const s = n && n[o], i = _e(e);
  if (i || nt(e)) {
    const r = i && dn(e);
    let a = !1, c = !1;
    r && (a = !Bt(e), c = On(e), e = pi(e)), l = new Array(e.length);
    for (let u = 0, d = e.length; u < d; u++)
      l[u] = t(
        a ? c ? Ds(mt(e[u])) : mt(e[u]) : e[u],
        u,
        void 0,
        s && s[u]
      );
  } else if (typeof e == "number") {
    l = new Array(e);
    for (let r = 0; r < e; r++)
      l[r] = t(r + 1, r, void 0, s && s[r]);
  } else if (Ye(e))
    if (e[Symbol.iterator])
      l = Array.from(
        e,
        (r, a) => t(r, a, void 0, s && s[a])
      );
    else {
      const r = Object.keys(e);
      l = new Array(r.length);
      for (let a = 0, c = r.length; a < c; a++) {
        const u = r[a];
        l[a] = t(e[u], u, a, s && s[a]);
      }
    }
  else
    l = [];
  return n && (n[o] = l), l;
}
function xi(e, t) {
  for (let n = 0; n < t.length; n++) {
    const o = t[n];
    if (_e(o))
      for (let l = 0; l < o.length; l++)
        e[o[l].name] = o[l].fn;
    else o && (e[o.name] = o.key ? (...l) => {
      const s = o.fn(...l);
      return s && (s.key = o.key), s;
    } : o.fn);
  }
  return e;
}
function ae(e, t, n = {}, o, l) {
  if (yt.ce || yt.parent && zn(yt.parent) && yt.parent.ce) {
    const c = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), C(), G(
      fe,
      null,
      [N("slot", n, o && o())],
      c ? -2 : 64
    );
  }
  let s = e[t];
  s && s._c && (s._d = !1), C();
  const i = s && ga(s(n)), r = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  i && i.key, a = G(
    fe,
    {
      key: (r && !on(r) ? r : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!i && o ? "_fb" : "")
    },
    i || (o ? o() : []),
    i && e._ === 1 ? 64 : -2
  );
  return !l && a.scopeId && (a.slotScopeIds = [a.scopeId + "-s"]), s && s._c && (s._d = !0), a;
}
function ga(e) {
  return e.some((t) => An(t) ? !(t.type === st || t.type === fe && !ga(t.children)) : !0) ? e : null;
}
function pd(e, t) {
  const n = {};
  for (const o in e)
    n[t && /[A-Z]/.test(o) ? `on:${o}` : Bo(o)] = e[o];
  return n;
}
const _r = (e) => e ? Hd(e) ? Zl(e) : _r(e.parent) : null, Al = (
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
    $parent: (e) => _r(e.parent),
    $root: (e) => _r(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => ya(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ca(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = ze.bind(e.proxy)),
    $watch: (e) => Ah.bind(e)
  })
), zi = (e, t) => e !== qe && !e.__isScriptSetup && He(e, t), Cr = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: o, data: l, props: s, accessCache: i, type: r, appContext: a } = e;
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
            return s[t];
        }
      else {
        if (zi(o, t))
          return i[t] = 1, o[t];
        if (l !== qe && He(l, t))
          return i[t] = 2, l[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (c = e.propsOptions[0]) && He(c, t)
        )
          return i[t] = 3, s[t];
        if (n !== qe && He(n, t))
          return i[t] = 4, n[t];
        xr && (i[t] = 0);
      }
    }
    const u = Al[t];
    let d, h;
    if (u)
      return t === "$attrs" && kt(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (d = r.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== qe && He(n, t))
      return i[t] = 4, n[t];
    if (
      // global properties
      h = a.config.globalProperties, He(h, t)
    )
      return h[t];
  },
  set({ _: e }, t, n) {
    const { data: o, setupState: l, ctx: s } = e;
    return zi(l, t) ? (l[t] = n, !0) : o !== qe && He(o, t) ? (o[t] = n, !0) : He(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (s[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: o, appContext: l, propsOptions: s, type: i }
  }, r) {
    let a, c;
    return !!(n[r] || e !== qe && r[0] !== "$" && He(e, r) || zi(t, r) || (a = s[0]) && He(a, r) || He(o, r) || He(Al, r) || He(l.config.globalProperties, r) || (c = i.__cssModules) && c[r]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : He(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
}, lh = /* @__PURE__ */ Xe({}, Cr, {
  get(e, t) {
    if (t !== Symbol.unscopables)
      return Cr.get(e, t, e);
  },
  has(e, t) {
    return t[0] !== "_" && !Np(t);
  }
});
function sh() {
  return null;
}
function ih() {
  return null;
}
function rh(e) {
}
function ah(e) {
}
function uh() {
  return null;
}
function ch() {
}
function dh(e, t) {
  return null;
}
function vd() {
  return hd().slots;
}
function Xl() {
  return hd().attrs;
}
function hd(e) {
  const t = Je();
  return t.setupContext || (t.setupContext = zd(t));
}
function ql(e) {
  return _e(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function md(e, t) {
  const n = ql(e);
  for (const o in t) {
    if (o.startsWith("__skip")) continue;
    let l = n[o];
    l ? _e(l) || Ee(l) ? l = n[o] = { type: l, default: t[o] } : l.default = t[o] : l === null && (l = n[o] = { default: t[o] }), l && t[`__skip_${o}`] && (l.skipFactory = !0);
  }
  return n;
}
function Tt(e, t) {
  return !e || !t ? e || t : _e(e) && _e(t) ? e.concat(t) : Xe({}, ql(e), ql(t));
}
function fh(e, t) {
  const n = {};
  for (const o in e)
    t.includes(o) || Object.defineProperty(n, o, {
      enumerable: !0,
      get: () => e[o]
    });
  return n;
}
function ph(e) {
  const t = Je();
  let n = e();
  return Tr(), Qr(n) && (n = n.catch((o) => {
    throw go(t), o;
  })), [n, () => go(t)];
}
let xr = !0;
function vh(e) {
  const t = ya(e), n = e.proxy, o = e.ctx;
  xr = !1, t.beforeCreate && au(t.beforeCreate, e, "bc");
  const {
    // state
    data: l,
    computed: s,
    methods: i,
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
    render: E,
    renderTracked: S,
    renderTriggered: O,
    errorCaptured: A,
    serverPrefetch: x,
    // public API
    expose: T,
    inheritAttrs: j,
    // assets
    components: L,
    directives: z,
    filters: Z
  } = t;
  if (c && hh(c, o, null), i)
    for (const B in i) {
      const M = i[B];
      Ee(M) && (o[B] = M.bind(n));
    }
  if (l) {
    const B = l.call(n, n);
    Ye(B) && (e.data = $n(B));
  }
  if (xr = !0, s)
    for (const B in s) {
      const M = s[B], te = Ee(M) ? M.bind(n, n) : Ee(M.get) ? M.get.bind(n, n) : Yt, q = !Ee(M) && Ee(M.set) ? M.set.bind(n) : Yt, X = $({
        get: te,
        set: q
      });
      Object.defineProperty(o, B, {
        enumerable: !0,
        configurable: !0,
        get: () => X.value,
        set: (K) => X.value = K
      });
    }
  if (r)
    for (const B in r)
      gd(r[B], o, n, B);
  if (a) {
    const B = Ee(a) ? a.call(n) : a;
    Reflect.ownKeys(B).forEach((M) => {
      rl(M, B[M]);
    });
  }
  u && au(u, e, "c");
  function U(B, M) {
    _e(M) ? M.forEach((te) => B(te.bind(n))) : M && B(M.bind(n));
  }
  if (U(va, d), U(je, h), U(il, f), U(pn, p), U(wi, y), U(_i, w), U(dd, A), U(cd, S), U(ud, O), U(Ot, b), U(bt, g), U(ad, x), _e(T))
    if (T.length) {
      const B = e.exposed || (e.exposed = {});
      T.forEach((M) => {
        Object.defineProperty(B, M, {
          get: () => n[M],
          set: (te) => n[M] = te,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  E && e.render === Yt && (e.render = E), j != null && (e.inheritAttrs = j), L && (e.components = L), z && (e.directives = z), x && pa(e);
}
function hh(e, t, n = Yt) {
  _e(e) && (e = kr(e));
  for (const o in e) {
    const l = e[o];
    let s;
    Ye(l) ? "default" in l ? s = fn(
      l.from || o,
      l.default,
      !0
    ) : s = fn(l.from || o) : s = fn(l), it(s) ? Object.defineProperty(t, o, {
      enumerable: !0,
      configurable: !0,
      get: () => s.value,
      set: (i) => s.value = i
    }) : t[o] = s;
  }
}
function au(e, t, n) {
  Zt(
    _e(e) ? e.map((o) => o.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function gd(e, t, n, o) {
  let l = o.includes(".") ? Fd(n, o) : () => n[o];
  if (nt(e)) {
    const s = t[e];
    Ee(s) && he(l, s);
  } else if (Ee(e))
    he(l, e.bind(n));
  else if (Ye(e))
    if (_e(e))
      e.forEach((s) => gd(s, t, n, o));
    else {
      const s = Ee(e.handler) ? e.handler.bind(n) : t[e.handler];
      Ee(s) && he(l, s, e);
    }
}
function ya(e) {
  const t = e.type, { mixins: n, extends: o } = t, {
    mixins: l,
    optionsCache: s,
    config: { optionMergeStrategies: i }
  } = e.appContext, r = s.get(t);
  let a;
  return r ? a = r : !l.length && !n && !o ? a = t : (a = {}, l.length && l.forEach(
    (c) => Bs(a, c, i, !0)
  ), Bs(a, t, i)), Ye(t) && s.set(t, a), a;
}
function Bs(e, t, n, o = !1) {
  const { mixins: l, extends: s } = t;
  s && Bs(e, s, n, !0), l && l.forEach(
    (i) => Bs(e, i, n, !0)
  );
  for (const i in t)
    if (!(o && i === "expose")) {
      const r = mh[i] || n && n[i];
      e[i] = r ? r(e[i], t[i]) : t[i];
    }
  return e;
}
const mh = {
  data: uu,
  props: cu,
  emits: cu,
  // objects
  methods: kl,
  computed: kl,
  // lifecycle
  beforeCreate: At,
  created: At,
  beforeMount: At,
  mounted: At,
  beforeUpdate: At,
  updated: At,
  beforeDestroy: At,
  beforeUnmount: At,
  destroyed: At,
  unmounted: At,
  activated: At,
  deactivated: At,
  errorCaptured: At,
  serverPrefetch: At,
  // assets
  components: kl,
  directives: kl,
  // watch
  watch: yh,
  // provide / inject
  provide: uu,
  inject: gh
};
function uu(e, t) {
  return t ? e ? function() {
    return Xe(
      Ee(e) ? e.call(this, this) : e,
      Ee(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function gh(e, t) {
  return kl(kr(e), kr(t));
}
function kr(e) {
  if (_e(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function At(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function kl(e, t) {
  return e ? Xe(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function cu(e, t) {
  return e ? _e(e) && _e(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Xe(
    /* @__PURE__ */ Object.create(null),
    ql(e),
    ql(t ?? {})
  ) : t;
}
function yh(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Xe(/* @__PURE__ */ Object.create(null), e);
  for (const o in t)
    n[o] = At(e[o], t[o]);
  return n;
}
function yd() {
  return {
    app: null,
    config: {
      isNativeTag: Cc,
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
let bh = 0;
function wh(e, t) {
  return function(o, l = null) {
    Ee(o) || (o = Xe({}, o)), l != null && !Ye(l) && (l = null);
    const s = yd(), i = /* @__PURE__ */ new WeakSet(), r = [];
    let a = !1;
    const c = s.app = {
      _uid: bh++,
      _component: o,
      _props: l,
      _container: null,
      _context: s,
      _instance: null,
      version: Yd,
      get config() {
        return s.config;
      },
      set config(u) {
      },
      use(u, ...d) {
        return i.has(u) || (u && Ee(u.install) ? (i.add(u), u.install(c, ...d)) : Ee(u) && (i.add(u), u(c, ...d))), c;
      },
      mixin(u) {
        return s.mixins.includes(u) || s.mixins.push(u), c;
      },
      component(u, d) {
        return d ? (s.components[u] = d, c) : s.components[u];
      },
      directive(u, d) {
        return d ? (s.directives[u] = d, c) : s.directives[u];
      },
      mount(u, d, h) {
        if (!a) {
          const f = c._ceVNode || N(o, l);
          return f.appContext = s, h === !0 ? h = "svg" : h === !1 && (h = void 0), d && t ? t(f, u) : e(f, u, h), a = !0, c._container = u, u.__vue_app__ = c, Zl(f.component);
        }
      },
      onUnmount(u) {
        r.push(u);
      },
      unmount() {
        a && (Zt(
          r,
          c._instance,
          16
        ), e(null, c._container), delete c._container.__vue_app__);
      },
      provide(u, d) {
        return s.provides[u] = d, c;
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
function rl(e, t) {
  if (gt) {
    let n = gt.provides;
    const o = gt.parent && gt.parent.provides;
    o === n && (n = gt.provides = Object.create(o)), n[e] = t;
  }
}
function fn(e, t, n = !1) {
  const o = Je();
  if (o || fo) {
    let l = fo ? fo._context.provides : o ? o.parent == null || o.ce ? o.vnode.appContext && o.vnode.appContext.provides : o.parent.provides : void 0;
    if (l && e in l)
      return l[e];
    if (arguments.length > 1)
      return n && Ee(t) ? t.call(o && o.proxy) : t;
  }
}
function _h() {
  return !!(Je() || fo);
}
const bd = {}, wd = () => Object.create(bd), _d = (e) => Object.getPrototypeOf(e) === bd;
function Ch(e, t, n, o = !1) {
  const l = {}, s = wd();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Cd(e, t, l, s);
  for (const i in e.propsOptions[0])
    i in l || (l[i] = void 0);
  n ? e.props = o ? l : ia(l) : e.type.props ? e.props = l : e.props = s, e.attrs = s;
}
function xh(e, t, n, o) {
  const {
    props: l,
    attrs: s,
    vnode: { patchFlag: i }
  } = e, r = Fe(l), [a] = e.propsOptions;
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
        let h = u[d];
        if (Ei(e.emitsOptions, h))
          continue;
        const f = t[h];
        if (a)
          if (He(s, h))
            f !== s[h] && (s[h] = f, c = !0);
          else {
            const p = dt(h);
            l[p] = Er(
              a,
              r,
              p,
              f,
              e,
              !1
            );
          }
        else
          f !== s[h] && (s[h] = f, c = !0);
      }
    }
  } else {
    Cd(e, t, l, s) && (c = !0);
    let u;
    for (const d in r)
      (!t || // for camelCase
      !He(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = Lt(d)) === d || !He(t, u))) && (a ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[u] !== void 0) && (l[d] = Er(
        a,
        r,
        d,
        void 0,
        e,
        !0
      )) : delete l[d]);
    if (s !== r)
      for (const d in s)
        (!t || !He(t, d)) && (delete s[d], c = !0);
  }
  c && _n(e.attrs, "set", "");
}
function Cd(e, t, n, o) {
  const [l, s] = e.propsOptions;
  let i = !1, r;
  if (t)
    for (let a in t) {
      if (No(a))
        continue;
      const c = t[a];
      let u;
      l && He(l, u = dt(a)) ? !s || !s.includes(u) ? n[u] = c : (r || (r = {}))[u] = c : Ei(e.emitsOptions, a) || (!(a in o) || c !== o[a]) && (o[a] = c, i = !0);
    }
  if (s) {
    const a = Fe(n), c = r || qe;
    for (let u = 0; u < s.length; u++) {
      const d = s[u];
      n[d] = Er(
        l,
        a,
        d,
        c[d],
        e,
        !He(c, d)
      );
    }
  }
  return i;
}
function Er(e, t, n, o, l, s) {
  const i = e[n];
  if (i != null) {
    const r = He(i, "default");
    if (r && o === void 0) {
      const a = i.default;
      if (i.type !== Function && !i.skipFactory && Ee(a)) {
        const { propsDefaults: c } = l;
        if (n in c)
          o = c[n];
        else {
          const u = go(l);
          o = c[n] = a.call(
            null,
            t
          ), u();
        }
      } else
        o = a;
      l.ce && l.ce._setProp(n, o);
    }
    i[
      0
      /* shouldCast */
    ] && (s && !r ? o = !1 : i[
      1
      /* shouldCastTrue */
    ] && (o === "" || o === Lt(n)) && (o = !0));
  }
  return o;
}
const kh = /* @__PURE__ */ new WeakMap();
function xd(e, t, n = !1) {
  const o = n ? kh : t.propsCache, l = o.get(e);
  if (l)
    return l;
  const s = e.props, i = {}, r = [];
  let a = !1;
  if (!Ee(e)) {
    const u = (d) => {
      a = !0;
      const [h, f] = xd(d, t, !0);
      Xe(i, h), f && r.push(...f);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!s && !a)
    return Ye(e) && o.set(e, qo), qo;
  if (_e(s))
    for (let u = 0; u < s.length; u++) {
      const d = dt(s[u]);
      du(d) && (i[d] = qe);
    }
  else if (s)
    for (const u in s) {
      const d = dt(u);
      if (du(d)) {
        const h = s[u], f = i[d] = _e(h) || Ee(h) ? { type: h } : Xe({}, h), p = f.type;
        let y = !1, w = !0;
        if (_e(p))
          for (let _ = 0; _ < p.length; ++_) {
            const b = p[_], v = Ee(b) && b.name;
            if (v === "Boolean") {
              y = !0;
              break;
            } else v === "String" && (w = !1);
          }
        else
          y = Ee(p) && p.name === "Boolean";
        f[
          0
          /* shouldCast */
        ] = y, f[
          1
          /* shouldCastTrue */
        ] = w, (y || He(f, "default")) && r.push(d);
      }
    }
  const c = [i, r];
  return Ye(e) && o.set(e, c), c;
}
function du(e) {
  return e[0] !== "$" && !No(e);
}
const ba = (e) => e === "_" || e === "_ctx" || e === "$stable", wa = (e) => _e(e) ? e.map(Mt) : [Mt(e)], Eh = (e, t, n) => {
  if (t._n)
    return t;
  const o = R((...l) => wa(t(...l)), n);
  return o._c = !1, o;
}, kd = (e, t, n) => {
  const o = e._ctx;
  for (const l in e) {
    if (ba(l)) continue;
    const s = e[l];
    if (Ee(s))
      t[l] = Eh(l, s, o);
    else if (s != null) {
      const i = wa(s);
      t[l] = () => i;
    }
  }
}, Ed = (e, t) => {
  const n = wa(t);
  e.slots.default = () => n;
}, Sd = (e, t, n) => {
  for (const o in t)
    (n || !ba(o)) && (e[o] = t[o]);
}, Sh = (e, t, n) => {
  const o = e.slots = wd();
  if (e.vnode.shapeFlag & 32) {
    const l = t._;
    l ? (Sd(o, t, n), n && kc(o, "_", l, !0)) : kd(t, o);
  } else t && Ed(e, t);
}, Oh = (e, t, n) => {
  const { vnode: o, slots: l } = e;
  let s = !0, i = qe;
  if (o.shapeFlag & 32) {
    const r = t._;
    r ? n && r === 1 ? s = !1 : Sd(l, t, n) : (s = !t.$stable, kd(t, l)), i = t;
  } else t && (Ed(e, t), i = { default: 1 });
  if (s)
    for (const r in l)
      !ba(r) && i[r] == null && delete l[r];
}, ct = qd;
function Od(e) {
  return Ad(e);
}
function Td(e) {
  return Ad(e, jv);
}
function Ad(e, t) {
  const n = ci();
  n.__VUE__ = !0;
  const {
    insert: o,
    remove: l,
    patchProp: s,
    createElement: i,
    createText: r,
    createComment: a,
    setText: c,
    setElementText: u,
    parentNode: d,
    nextSibling: h,
    setScopeId: f = Yt,
    insertStaticContent: p
  } = e, y = (k, P, H, ne = null, Q = null, se = null, pe = void 0, ce = null, ue = !!P.dynamicChildren) => {
    if (k === P)
      return;
    k && !en(k, P) && (ne = Ce(k), K(k, Q, se, !0), k = null), P.patchFlag === -2 && (ue = !1, P.dynamicChildren = null);
    const { type: re, ref: xe, shapeFlag: me } = P;
    switch (re) {
      case Gn:
        w(k, P, H, ne);
        break;
      case st:
        _(k, P, H, ne);
        break;
      case po:
        k == null && b(P, H, ne, pe);
        break;
      case fe:
        L(
          k,
          P,
          H,
          ne,
          Q,
          se,
          pe,
          ce,
          ue
        );
        break;
      default:
        me & 1 ? E(
          k,
          P,
          H,
          ne,
          Q,
          se,
          pe,
          ce,
          ue
        ) : me & 6 ? z(
          k,
          P,
          H,
          ne,
          Q,
          se,
          pe,
          ce,
          ue
        ) : (me & 64 || me & 128) && re.process(
          k,
          P,
          H,
          ne,
          Q,
          se,
          pe,
          ce,
          ue,
          ot
        );
    }
    xe != null && Q ? Ho(xe, k && k.ref, se, P || k, !P) : xe == null && k && k.ref != null && Ho(k.ref, null, se, k, !0);
  }, w = (k, P, H, ne) => {
    if (k == null)
      o(
        P.el = r(P.children),
        H,
        ne
      );
    else {
      const Q = P.el = k.el;
      P.children !== k.children && c(Q, P.children);
    }
  }, _ = (k, P, H, ne) => {
    k == null ? o(
      P.el = a(P.children || ""),
      H,
      ne
    ) : P.el = k.el;
  }, b = (k, P, H, ne) => {
    [k.el, k.anchor] = p(
      k.children,
      P,
      H,
      ne,
      k.el,
      k.anchor
    );
  }, v = ({ el: k, anchor: P }, H, ne) => {
    let Q;
    for (; k && k !== P; )
      Q = h(k), o(k, H, ne), k = Q;
    o(P, H, ne);
  }, g = ({ el: k, anchor: P }) => {
    let H;
    for (; k && k !== P; )
      H = h(k), l(k), k = H;
    l(P);
  }, E = (k, P, H, ne, Q, se, pe, ce, ue) => {
    P.type === "svg" ? pe = "svg" : P.type === "math" && (pe = "mathml"), k == null ? S(
      P,
      H,
      ne,
      Q,
      se,
      pe,
      ce,
      ue
    ) : x(
      k,
      P,
      Q,
      se,
      pe,
      ce,
      ue
    );
  }, S = (k, P, H, ne, Q, se, pe, ce) => {
    let ue, re;
    const { props: xe, shapeFlag: me, transition: we, dirs: Y } = k;
    if (ue = k.el = i(
      k.type,
      se,
      xe && xe.is,
      xe
    ), me & 8 ? u(ue, k.children) : me & 16 && A(
      k.children,
      ue,
      null,
      ne,
      Q,
      Gi(k, se),
      pe,
      ce
    ), Y && cn(k, null, ne, "created"), O(ue, k, k.scopeId, pe, ne), xe) {
      for (const de in xe)
        de !== "value" && !No(de) && s(ue, de, null, xe[de], se, ne);
      "value" in xe && s(ue, "value", null, xe.value, se), (re = xe.onVnodeBeforeMount) && Ft(re, ne, k);
    }
    Y && cn(k, null, ne, "beforeMount");
    const ie = Pd(Q, we);
    ie && we.beforeEnter(ue), o(ue, P, H), ((re = xe && xe.onVnodeMounted) || ie || Y) && ct(() => {
      re && Ft(re, ne, k), ie && we.enter(ue), Y && cn(k, null, ne, "mounted");
    }, Q);
  }, O = (k, P, H, ne, Q) => {
    if (H && f(k, H), ne)
      for (let se = 0; se < ne.length; se++)
        f(k, ne[se]);
    if (Q) {
      let se = Q.subTree;
      if (P === se || Us(se.type) && (se.ssContent === P || se.ssFallback === P)) {
        const pe = Q.vnode;
        O(
          k,
          pe,
          pe.scopeId,
          pe.slotScopeIds,
          Q.parent
        );
      }
    }
  }, A = (k, P, H, ne, Q, se, pe, ce, ue = 0) => {
    for (let re = ue; re < k.length; re++) {
      const xe = k[re] = ce ? Un(k[re]) : Mt(k[re]);
      y(
        null,
        xe,
        P,
        H,
        ne,
        Q,
        se,
        pe,
        ce
      );
    }
  }, x = (k, P, H, ne, Q, se, pe) => {
    const ce = P.el = k.el;
    let { patchFlag: ue, dynamicChildren: re, dirs: xe } = P;
    ue |= k.patchFlag & 16;
    const me = k.props || qe, we = P.props || qe;
    let Y;
    if (H && io(H, !1), (Y = we.onVnodeBeforeUpdate) && Ft(Y, H, P, k), xe && cn(P, k, H, "beforeUpdate"), H && io(H, !0), (me.innerHTML && we.innerHTML == null || me.textContent && we.textContent == null) && u(ce, ""), re ? T(
      k.dynamicChildren,
      re,
      ce,
      H,
      ne,
      Gi(P, Q),
      se
    ) : pe || M(
      k,
      P,
      ce,
      null,
      H,
      ne,
      Gi(P, Q),
      se,
      !1
    ), ue > 0) {
      if (ue & 16)
        j(ce, me, we, H, Q);
      else if (ue & 2 && me.class !== we.class && s(ce, "class", null, we.class, Q), ue & 4 && s(ce, "style", me.style, we.style, Q), ue & 8) {
        const ie = P.dynamicProps;
        for (let de = 0; de < ie.length; de++) {
          const ge = ie[de], Se = me[ge], Re = we[ge];
          (Re !== Se || ge === "value") && s(ce, ge, Se, Re, Q, H);
        }
      }
      ue & 1 && k.children !== P.children && u(ce, P.children);
    } else !pe && re == null && j(ce, me, we, H, Q);
    ((Y = we.onVnodeUpdated) || xe) && ct(() => {
      Y && Ft(Y, H, P, k), xe && cn(P, k, H, "updated");
    }, ne);
  }, T = (k, P, H, ne, Q, se, pe) => {
    for (let ce = 0; ce < P.length; ce++) {
      const ue = k[ce], re = P[ce], xe = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ue.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (ue.type === fe || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !en(ue, re) || // - In the case of a component, it could contain anything.
        ue.shapeFlag & 198) ? d(ue.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          H
        )
      );
      y(
        ue,
        re,
        xe,
        null,
        ne,
        Q,
        se,
        pe,
        !0
      );
    }
  }, j = (k, P, H, ne, Q) => {
    if (P !== H) {
      if (P !== qe)
        for (const se in P)
          !No(se) && !(se in H) && s(
            k,
            se,
            P[se],
            null,
            Q,
            ne
          );
      for (const se in H) {
        if (No(se)) continue;
        const pe = H[se], ce = P[se];
        pe !== ce && se !== "value" && s(k, se, ce, pe, Q, ne);
      }
      "value" in H && s(k, "value", P.value, H.value, Q);
    }
  }, L = (k, P, H, ne, Q, se, pe, ce, ue) => {
    const re = P.el = k ? k.el : r(""), xe = P.anchor = k ? k.anchor : r("");
    let { patchFlag: me, dynamicChildren: we, slotScopeIds: Y } = P;
    Y && (ce = ce ? ce.concat(Y) : Y), k == null ? (o(re, H, ne), o(xe, H, ne), A(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      P.children || [],
      H,
      xe,
      Q,
      se,
      pe,
      ce,
      ue
    )) : me > 0 && me & 64 && we && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    k.dynamicChildren ? (T(
      k.dynamicChildren,
      we,
      H,
      Q,
      se,
      pe,
      ce
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (P.key != null || Q && P === Q.subTree) && _a(
      k,
      P,
      !0
      /* shallow */
    )) : M(
      k,
      P,
      H,
      xe,
      Q,
      se,
      pe,
      ce,
      ue
    );
  }, z = (k, P, H, ne, Q, se, pe, ce, ue) => {
    P.slotScopeIds = ce, k == null ? P.shapeFlag & 512 ? Q.ctx.activate(
      P,
      H,
      ne,
      pe,
      ue
    ) : Z(
      P,
      H,
      ne,
      Q,
      se,
      pe,
      ue
    ) : J(k, P, ue);
  }, Z = (k, P, H, ne, Q, se, pe) => {
    const ce = k.component = Ud(
      k,
      ne,
      Q
    );
    if (Gl(k) && (ce.ctx.renderer = ot), Kd(ce, !1, pe), ce.asyncDep) {
      if (Q && Q.registerDep(ce, U, pe), !k.el) {
        const ue = ce.subTree = N(st);
        _(null, ue, P, H), k.placeholder = ue.el;
      }
    } else
      U(
        ce,
        k,
        P,
        H,
        Q,
        se,
        pe
      );
  }, J = (k, P, H) => {
    const ne = P.component = k.component;
    if (Mh(k, P, H))
      if (ne.asyncDep && !ne.asyncResolved) {
        B(ne, P, H);
        return;
      } else
        ne.next = P, ne.update();
    else
      P.el = k.el, ne.vnode = P;
  }, U = (k, P, H, ne, Q, se, pe) => {
    const ce = () => {
      if (k.isMounted) {
        let { next: me, bu: we, u: Y, parent: ie, vnode: de } = k;
        {
          const Be = Rd(k);
          if (Be) {
            me && (me.el = de.el, B(k, me, pe)), Be.asyncDep.then(() => {
              k.isUnmounted || ce();
            });
            return;
          }
        }
        let ge = me, Se;
        io(k, !1), me ? (me.el = de.el, B(k, me, pe)) : me = de, we && jo(we), (Se = me.props && me.props.onVnodeBeforeUpdate) && Ft(Se, ie, me, de), io(k, !0);
        const Re = Cs(k), Ne = k.subTree;
        k.subTree = Re, y(
          Ne,
          Re,
          // parent may have changed if it's in a teleport
          d(Ne.el),
          // anchor may have changed if it's in a fragment
          Ce(Ne),
          k,
          Q,
          se
        ), me.el = Re.el, ge === null && Si(k, Re.el), Y && ct(Y, Q), (Se = me.props && me.props.onVnodeUpdated) && ct(
          () => Ft(Se, ie, me, de),
          Q
        );
      } else {
        let me;
        const { el: we, props: Y } = P, { bm: ie, m: de, parent: ge, root: Se, type: Re } = k, Ne = zn(P);
        if (io(k, !1), ie && jo(ie), !Ne && (me = Y && Y.onVnodeBeforeMount) && Ft(me, ge, P), io(k, !0), we && Ue) {
          const Be = () => {
            k.subTree = Cs(k), Ue(
              we,
              k.subTree,
              k,
              Q,
              null
            );
          };
          Ne && Re.__asyncHydrate ? Re.__asyncHydrate(
            we,
            k,
            Be
          ) : Be();
        } else {
          Se.ce && // @ts-expect-error _def is private
          Se.ce._def.shadowRoot !== !1 && Se.ce._injectChildStyle(Re);
          const Be = k.subTree = Cs(k);
          y(
            null,
            Be,
            H,
            ne,
            k,
            Q,
            se
          ), P.el = Be.el;
        }
        if (de && ct(de, Q), !Ne && (me = Y && Y.onVnodeMounted)) {
          const Be = P;
          ct(
            () => Ft(me, ge, Be),
            Q
          );
        }
        (P.shapeFlag & 256 || ge && zn(ge.vnode) && ge.vnode.shapeFlag & 256) && k.a && ct(k.a, Q), k.isMounted = !0, P = H = ne = null;
      }
    };
    k.scope.on();
    const ue = k.effect = new Il(ce);
    k.scope.off();
    const re = k.update = ue.run.bind(ue), xe = k.job = ue.runIfDirty.bind(ue);
    xe.i = k, xe.id = k.uid, ue.scheduler = () => ca(xe), io(k, !0), re();
  }, B = (k, P, H) => {
    P.component = k;
    const ne = k.vnode.props;
    k.vnode = P, k.next = null, xh(k, P.props, ne, H), Oh(k, P.children, H), En(), Qa(k), Sn();
  }, M = (k, P, H, ne, Q, se, pe, ce, ue = !1) => {
    const re = k && k.children, xe = k ? k.shapeFlag : 0, me = P.children, { patchFlag: we, shapeFlag: Y } = P;
    if (we > 0) {
      if (we & 128) {
        q(
          re,
          me,
          H,
          ne,
          Q,
          se,
          pe,
          ce,
          ue
        );
        return;
      } else if (we & 256) {
        te(
          re,
          me,
          H,
          ne,
          Q,
          se,
          pe,
          ce,
          ue
        );
        return;
      }
    }
    Y & 8 ? (xe & 16 && Ke(re, Q, se), me !== re && u(H, me)) : xe & 16 ? Y & 16 ? q(
      re,
      me,
      H,
      ne,
      Q,
      se,
      pe,
      ce,
      ue
    ) : Ke(re, Q, se, !0) : (xe & 8 && u(H, ""), Y & 16 && A(
      me,
      H,
      ne,
      Q,
      se,
      pe,
      ce,
      ue
    ));
  }, te = (k, P, H, ne, Q, se, pe, ce, ue) => {
    k = k || qo, P = P || qo;
    const re = k.length, xe = P.length, me = Math.min(re, xe);
    let we;
    for (we = 0; we < me; we++) {
      const Y = P[we] = ue ? Un(P[we]) : Mt(P[we]);
      y(
        k[we],
        Y,
        H,
        null,
        Q,
        se,
        pe,
        ce,
        ue
      );
    }
    re > xe ? Ke(
      k,
      Q,
      se,
      !0,
      !1,
      me
    ) : A(
      P,
      H,
      ne,
      Q,
      se,
      pe,
      ce,
      ue,
      me
    );
  }, q = (k, P, H, ne, Q, se, pe, ce, ue) => {
    let re = 0;
    const xe = P.length;
    let me = k.length - 1, we = xe - 1;
    for (; re <= me && re <= we; ) {
      const Y = k[re], ie = P[re] = ue ? Un(P[re]) : Mt(P[re]);
      if (en(Y, ie))
        y(
          Y,
          ie,
          H,
          null,
          Q,
          se,
          pe,
          ce,
          ue
        );
      else
        break;
      re++;
    }
    for (; re <= me && re <= we; ) {
      const Y = k[me], ie = P[we] = ue ? Un(P[we]) : Mt(P[we]);
      if (en(Y, ie))
        y(
          Y,
          ie,
          H,
          null,
          Q,
          se,
          pe,
          ce,
          ue
        );
      else
        break;
      me--, we--;
    }
    if (re > me) {
      if (re <= we) {
        const Y = we + 1, ie = Y < xe ? P[Y].el : ne;
        for (; re <= we; )
          y(
            null,
            P[re] = ue ? Un(P[re]) : Mt(P[re]),
            H,
            ie,
            Q,
            se,
            pe,
            ce,
            ue
          ), re++;
      }
    } else if (re > we)
      for (; re <= me; )
        K(k[re], Q, se, !0), re++;
    else {
      const Y = re, ie = re, de = /* @__PURE__ */ new Map();
      for (re = ie; re <= we; re++) {
        const Ze = P[re] = ue ? Un(P[re]) : Mt(P[re]);
        Ze.key != null && de.set(Ze.key, re);
      }
      let ge, Se = 0;
      const Re = we - ie + 1;
      let Ne = !1, Be = 0;
      const ht = new Array(Re);
      for (re = 0; re < Re; re++) ht[re] = 0;
      for (re = Y; re <= me; re++) {
        const Ze = k[re];
        if (Se >= Re) {
          K(Ze, Q, se, !0);
          continue;
        }
        let ut;
        if (Ze.key != null)
          ut = de.get(Ze.key);
        else
          for (ge = ie; ge <= we; ge++)
            if (ht[ge - ie] === 0 && en(Ze, P[ge])) {
              ut = ge;
              break;
            }
        ut === void 0 ? K(Ze, Q, se, !0) : (ht[ut - ie] = re + 1, ut >= Be ? Be = ut : Ne = !0, y(
          Ze,
          P[ut],
          H,
          null,
          Q,
          se,
          pe,
          ce,
          ue
        ), Se++);
      }
      const Ht = Ne ? Th(ht) : qo;
      for (ge = Ht.length - 1, re = Re - 1; re >= 0; re--) {
        const Ze = ie + re, ut = P[Ze], Kt = P[Ze + 1], wt = Ze + 1 < xe ? (
          // #13559, fallback to el placeholder for unresolved async component
          Kt.el || Kt.placeholder
        ) : ne;
        ht[re] === 0 ? y(
          null,
          ut,
          H,
          wt,
          Q,
          se,
          pe,
          ce,
          ue
        ) : Ne && (ge < 0 || re !== Ht[ge] ? X(ut, H, wt, 2) : ge--);
      }
    }
  }, X = (k, P, H, ne, Q = null) => {
    const { el: se, type: pe, transition: ce, children: ue, shapeFlag: re } = k;
    if (re & 6) {
      X(k.component.subTree, P, H, ne);
      return;
    }
    if (re & 128) {
      k.suspense.move(P, H, ne);
      return;
    }
    if (re & 64) {
      pe.move(k, P, H, ot);
      return;
    }
    if (pe === fe) {
      o(se, P, H);
      for (let me = 0; me < ue.length; me++)
        X(ue[me], P, H, ne);
      o(k.anchor, P, H);
      return;
    }
    if (pe === po) {
      v(k, P, H);
      return;
    }
    if (ne !== 2 && re & 1 && ce)
      if (ne === 0)
        ce.beforeEnter(se), o(se, P, H), ct(() => ce.enter(se), Q);
      else {
        const { leave: me, delayLeave: we, afterLeave: Y } = ce, ie = () => {
          k.ctx.isUnmounted ? l(se) : o(se, P, H);
        }, de = () => {
          se._isLeaving && se[wn](
            !0
            /* cancelled */
          ), me(se, () => {
            ie(), Y && Y();
          });
        };
        we ? we(se, ie, de) : de();
      }
    else
      o(se, P, H);
  }, K = (k, P, H, ne = !1, Q = !1) => {
    const {
      type: se,
      props: pe,
      ref: ce,
      children: ue,
      dynamicChildren: re,
      shapeFlag: xe,
      patchFlag: me,
      dirs: we,
      cacheIndex: Y
    } = k;
    if (me === -2 && (Q = !1), ce != null && (En(), Ho(ce, null, H, k, !0), Sn()), Y != null && (P.renderCache[Y] = void 0), xe & 256) {
      P.ctx.deactivate(k);
      return;
    }
    const ie = xe & 1 && we, de = !zn(k);
    let ge;
    if (de && (ge = pe && pe.onVnodeBeforeUnmount) && Ft(ge, P, k), xe & 6)
      Te(k.component, H, ne);
    else {
      if (xe & 128) {
        k.suspense.unmount(H, ne);
        return;
      }
      ie && cn(k, null, P, "beforeUnmount"), xe & 64 ? k.type.remove(
        k,
        P,
        H,
        ot,
        ne
      ) : re && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !re.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (se !== fe || me > 0 && me & 64) ? Ke(
        re,
        P,
        H,
        !1,
        !0
      ) : (se === fe && me & 384 || !Q && xe & 16) && Ke(ue, P, H), ne && $e(k);
    }
    (de && (ge = pe && pe.onVnodeUnmounted) || ie) && ct(() => {
      ge && Ft(ge, P, k), ie && cn(k, null, P, "unmounted");
    }, H);
  }, $e = (k) => {
    const { type: P, el: H, anchor: ne, transition: Q } = k;
    if (P === fe) {
      Me(H, ne);
      return;
    }
    if (P === po) {
      g(k);
      return;
    }
    const se = () => {
      l(H), Q && !Q.persisted && Q.afterLeave && Q.afterLeave();
    };
    if (k.shapeFlag & 1 && Q && !Q.persisted) {
      const { leave: pe, delayLeave: ce } = Q, ue = () => pe(H, se);
      ce ? ce(k.el, se, ue) : ue();
    } else
      se();
  }, Me = (k, P) => {
    let H;
    for (; k !== P; )
      H = h(k), l(k), k = H;
    l(P);
  }, Te = (k, P, H) => {
    const { bum: ne, scope: Q, job: se, subTree: pe, um: ce, m: ue, a: re } = k;
    js(ue), js(re), ne && jo(ne), Q.stop(), se && (se.flags |= 8, K(pe, k, P, H)), ce && ct(ce, P), ct(() => {
      k.isUnmounted = !0;
    }, P);
  }, Ke = (k, P, H, ne = !1, Q = !1, se = 0) => {
    for (let pe = se; pe < k.length; pe++)
      K(k[pe], P, H, ne, Q);
  }, Ce = (k) => {
    if (k.shapeFlag & 6)
      return Ce(k.component.subTree);
    if (k.shapeFlag & 128)
      return k.suspense.next();
    const P = h(k.anchor || k.el), H = P && P[Zc];
    return H ? h(H) : P;
  };
  let be = !1;
  const Ae = (k, P, H) => {
    k == null ? P._vnode && K(P._vnode, null, null, !0) : y(
      P._vnode || null,
      k,
      P,
      null,
      null,
      null,
      H
    ), P._vnode = k, be || (be = !0, Qa(), Vs(), be = !1);
  }, ot = {
    p: y,
    um: K,
    m: X,
    r: $e,
    mt: Z,
    mc: A,
    pc: M,
    pbc: T,
    n: Ce,
    o: e
  };
  let We, Ue;
  return t && ([We, Ue] = t(
    ot
  )), {
    render: Ae,
    hydrate: We,
    createApp: wh(Ae, We)
  };
}
function Gi({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function io({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Pd(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function _a(e, t, n = !1) {
  const o = e.children, l = t.children;
  if (_e(o) && _e(l))
    for (let s = 0; s < o.length; s++) {
      const i = o[s];
      let r = l[s];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = l[s] = Un(l[s]), r.el = i.el), !n && r.patchFlag !== -2 && _a(i, r)), r.type === Gn && // avoid cached text nodes retaining detached dom nodes
      r.patchFlag !== -1 && (r.el = i.el), r.type === st && !r.el && (r.el = i.el);
    }
}
function Th(e) {
  const t = e.slice(), n = [0];
  let o, l, s, i, r;
  const a = e.length;
  for (o = 0; o < a; o++) {
    const c = e[o];
    if (c !== 0) {
      if (l = n[n.length - 1], e[l] < c) {
        t[o] = l, n.push(o);
        continue;
      }
      for (s = 0, i = n.length - 1; s < i; )
        r = s + i >> 1, e[n[r]] < c ? s = r + 1 : i = r;
      c < e[n[s]] && (s > 0 && (t[o] = n[s - 1]), n[s] = o);
    }
  }
  for (s = n.length, i = n[s - 1]; s-- > 0; )
    n[s] = i, i = t[i];
  return n;
}
function Rd(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Rd(t);
}
function js(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Id = Symbol.for("v-scx"), $d = () => fn(Id);
function jt(e, t) {
  return Jl(e, null, t);
}
function ki(e, t) {
  return Jl(
    e,
    null,
    { flush: "post" }
  );
}
function Ca(e, t) {
  return Jl(
    e,
    null,
    { flush: "sync" }
  );
}
function he(e, t, n) {
  return Jl(e, t, n);
}
function Jl(e, t, n = qe) {
  const { immediate: o, deep: l, flush: s, once: i } = n, r = Xe({}, n), a = t && o || !t && s !== "post";
  let c;
  if (Yo) {
    if (s === "sync") {
      const f = $d();
      c = f.__watcherHandles || (f.__watcherHandles = []);
    } else if (!a) {
      const f = () => {
      };
      return f.stop = Yt, f.resume = Yt, f.pause = Yt, f;
    }
  }
  const u = gt;
  r.call = (f, p, y) => Zt(f, u, p, y);
  let d = !1;
  s === "post" ? r.scheduler = (f) => {
    ct(f, u && u.suspense);
  } : s !== "sync" && (d = !0, r.scheduler = (f, p) => {
    p ? f() : ca(f);
  }), r.augmentJob = (f) => {
    t && (f.flags |= 4), d && (f.flags |= 2, u && (f.id = u.uid, f.i = u));
  };
  const h = Sv(e, t, r);
  return Yo && (c ? c.push(h) : a && h()), h;
}
function Ah(e, t, n) {
  const o = this.proxy, l = nt(e) ? e.includes(".") ? Fd(o, e) : () => o[e] : e.bind(o, o);
  let s;
  Ee(t) ? s = t : (s = t.handler, n = t);
  const i = go(this), r = Jl(l, s.bind(o), n);
  return i(), r;
}
function Fd(e, t) {
  const n = t.split(".");
  return () => {
    let o = e;
    for (let l = 0; l < n.length && o; l++)
      o = o[n[l]];
    return o;
  };
}
function Ut(e, t, n = qe) {
  const o = Je(), l = dt(t), s = Lt(t), i = Md(e, l), r = aa((a, c) => {
    let u, d = qe, h;
    return Ca(() => {
      const f = e[l];
      Rt(u, f) && (u = f, c());
    }), {
      get() {
        return a(), n.get ? n.get(u) : u;
      },
      set(f) {
        const p = n.set ? n.set(f) : f;
        if (!Rt(p, u) && !(d !== qe && Rt(f, d)))
          return;
        const y = o.vnode.props;
        y && // check if parent has passed v-model
        (t in y || l in y || s in y) && (`onUpdate:${t}` in y || `onUpdate:${l}` in y || `onUpdate:${s}` in y) || (u = f, c()), o.emit(`update:${t}`, p), Rt(f, p) && Rt(f, d) && !Rt(p, h) && c(), d = f, h = p;
      }
    };
  });
  return r[Symbol.iterator] = () => {
    let a = 0;
    return {
      next() {
        return a < 2 ? { value: a++ ? i || qe : r, done: !1 } : { done: !0 };
      }
    };
  }, r;
}
const Md = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${dt(t)}Modifiers`] || e[`${Lt(t)}Modifiers`];
function Ph(e, t, ...n) {
  if (e.isUnmounted) return;
  const o = e.vnode.props || qe;
  let l = n;
  const s = t.startsWith("update:"), i = s && Md(o, t.slice(7));
  i && (i.trim && (l = n.map((u) => nt(u) ? u.trim() : u)), i.number && (l = n.map(Rs)));
  let r, a = o[r = Bo(t)] || // also try camelCase event handler (#2249)
  o[r = Bo(dt(t))];
  !a && s && (a = o[r = Bo(Lt(t))]), a && Zt(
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
    e.emitted[r] = !0, Zt(
      c,
      e,
      6,
      l
    );
  }
}
const Rh = /* @__PURE__ */ new WeakMap();
function Dd(e, t, n = !1) {
  const o = n ? Rh : t.emitsCache, l = o.get(e);
  if (l !== void 0)
    return l;
  const s = e.emits;
  let i = {}, r = !1;
  if (!Ee(e)) {
    const a = (c) => {
      const u = Dd(c, t, !0);
      u && (r = !0, Xe(i, u));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !s && !r ? (Ye(e) && o.set(e, null), null) : (_e(s) ? s.forEach((a) => i[a] = null) : Xe(i, s), Ye(e) && o.set(e, i), i);
}
function Ei(e, t) {
  return !e || !Kl(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), He(e, t[0].toLowerCase() + t.slice(1)) || He(e, Lt(t)) || He(e, t));
}
function Cs(e) {
  const {
    type: t,
    vnode: n,
    proxy: o,
    withProxy: l,
    propsOptions: [s],
    slots: i,
    attrs: r,
    emit: a,
    render: c,
    renderCache: u,
    props: d,
    data: h,
    setupState: f,
    ctx: p,
    inheritAttrs: y
  } = e, w = Ll(e);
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
          f,
          h,
          p
        )
      ), b = r;
    } else {
      const g = t;
      _ = Mt(
        g.length > 1 ? g(
          d,
          { attrs: r, slots: i, emit: a }
        ) : g(
          d,
          null
        )
      ), b = t.props ? r : $h(r);
    }
  } catch (g) {
    Pl.length = 0, So(g, e, 1), _ = N(st);
  }
  let v = _;
  if (b && y !== !1) {
    const g = Object.keys(b), { shapeFlag: E } = v;
    g.length && E & 7 && (s && g.some(Jr) && (b = Fh(
      b,
      s
    )), v = ln(v, b, !1, !0));
  }
  return n.dirs && (v = ln(v, null, !1, !0), v.dirs = v.dirs ? v.dirs.concat(n.dirs) : n.dirs), n.transition && Tn(v, n.transition), _ = v, Ll(w), _;
}
function Ih(e, t = !0) {
  let n;
  for (let o = 0; o < e.length; o++) {
    const l = e[o];
    if (An(l)) {
      if (l.type !== st || l.children === "v-if") {
        if (n)
          return;
        n = l;
      }
    } else
      return;
  }
  return n;
}
const $h = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Kl(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Fh = (e, t) => {
  const n = {};
  for (const o in e)
    (!Jr(o) || !(o.slice(9) in t)) && (n[o] = e[o]);
  return n;
};
function Mh(e, t, n) {
  const { props: o, children: l, component: s } = e, { props: i, children: r, patchFlag: a } = t, c = s.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return o ? fu(o, i, c) : !!i;
    if (a & 8) {
      const u = t.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        const h = u[d];
        if (i[h] !== o[h] && !Ei(c, h))
          return !0;
      }
    }
  } else
    return (l || r) && (!r || !r.$stable) ? !0 : o === i ? !1 : o ? i ? fu(o, i, c) : !0 : !!i;
  return !1;
}
function fu(e, t, n) {
  const o = Object.keys(t);
  if (o.length !== Object.keys(e).length)
    return !0;
  for (let l = 0; l < o.length; l++) {
    const s = o[l];
    if (t[s] !== e[s] && !Ei(n, s))
      return !0;
  }
  return !1;
}
function Si({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const o = t.subTree;
    if (o.suspense && o.suspense.activeBranch === e && (o.el = e.el), o === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Us = (e) => e.__isSuspense;
let Sr = 0;
const Dh = {
  name: "Suspense",
  // In order to make Suspense tree-shakable, we need to avoid importing it
  // directly in the renderer. The renderer checks for the __isSuspense flag
  // on a vnode's type and calls the `process` method, passing in renderer
  // internals.
  __isSuspense: !0,
  process(e, t, n, o, l, s, i, r, a, c) {
    if (e == null)
      qh(
        t,
        n,
        o,
        l,
        s,
        i,
        r,
        a,
        c
      );
    else {
      if (s && s.deps > 0 && !e.suspense.isInFallback) {
        t.suspense = e.suspense, t.suspense.vnode = t, t.el = e.el;
        return;
      }
      Vh(
        e,
        t,
        n,
        o,
        l,
        i,
        r,
        a,
        c
      );
    }
  },
  hydrate: Nh,
  normalize: Bh
}, Lh = Dh;
function Vl(e, t) {
  const n = e.props && e.props[t];
  Ee(n) && n();
}
function qh(e, t, n, o, l, s, i, r, a) {
  const {
    p: c,
    o: { createElement: u }
  } = a, d = u("div"), h = e.suspense = Ld(
    e,
    l,
    o,
    t,
    d,
    n,
    s,
    i,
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
    s,
    i
  ), h.deps > 0 ? (Vl(e, "onPending"), Vl(e, "onFallback"), c(
    null,
    e.ssFallback,
    t,
    n,
    o,
    null,
    // fallback tree will not have suspense context
    s,
    i
  ), Ko(h, e.ssFallback)) : h.resolve(!1, !0);
}
function Vh(e, t, n, o, l, s, i, r, { p: a, um: c, o: { createElement: u } }) {
  const d = t.suspense = e.suspense;
  d.vnode = t, t.el = e.el;
  const h = t.ssContent, f = t.ssFallback, { activeBranch: p, pendingBranch: y, isInFallback: w, isHydrating: _ } = d;
  if (y)
    d.pendingBranch = h, en(y, h) ? (a(
      y,
      h,
      d.hiddenContainer,
      null,
      l,
      d,
      s,
      i,
      r
    ), d.deps <= 0 ? d.resolve() : w && (_ || (a(
      p,
      f,
      n,
      o,
      l,
      null,
      // fallback tree will not have suspense context
      s,
      i,
      r
    ), Ko(d, f)))) : (d.pendingId = Sr++, _ ? (d.isHydrating = !1, d.activeBranch = y) : c(y, l, d), d.deps = 0, d.effects.length = 0, d.hiddenContainer = u("div"), w ? (a(
      null,
      h,
      d.hiddenContainer,
      null,
      l,
      d,
      s,
      i,
      r
    ), d.deps <= 0 ? d.resolve() : (a(
      p,
      f,
      n,
      o,
      l,
      null,
      // fallback tree will not have suspense context
      s,
      i,
      r
    ), Ko(d, f))) : p && en(p, h) ? (a(
      p,
      h,
      n,
      o,
      l,
      d,
      s,
      i,
      r
    ), d.resolve(!0)) : (a(
      null,
      h,
      d.hiddenContainer,
      null,
      l,
      d,
      s,
      i,
      r
    ), d.deps <= 0 && d.resolve()));
  else if (p && en(p, h))
    a(
      p,
      h,
      n,
      o,
      l,
      d,
      s,
      i,
      r
    ), Ko(d, h);
  else if (Vl(t, "onPending"), d.pendingBranch = h, h.shapeFlag & 512 ? d.pendingId = h.component.suspenseId : d.pendingId = Sr++, a(
    null,
    h,
    d.hiddenContainer,
    null,
    l,
    d,
    s,
    i,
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
function Ld(e, t, n, o, l, s, i, r, a, c, u = !1) {
  const {
    p: d,
    m: h,
    um: f,
    n: p,
    o: { parentNode: y, remove: w }
  } = c;
  let _;
  const b = jh(e);
  b && t && t.pendingBranch && (_ = t.pendingId, t.deps++);
  const v = e.props ? Is(e.props.timeout) : void 0, g = s, E = {
    vnode: e,
    parent: t,
    parentComponent: n,
    namespace: i,
    container: o,
    hiddenContainer: l,
    deps: 0,
    pendingId: Sr++,
    timeout: typeof v == "number" ? v : -1,
    activeBranch: null,
    pendingBranch: null,
    isInFallback: !u,
    isHydrating: u,
    isUnmounted: !1,
    effects: [],
    resolve(S = !1, O = !1) {
      const {
        vnode: A,
        activeBranch: x,
        pendingBranch: T,
        pendingId: j,
        effects: L,
        parentComponent: z,
        container: Z
      } = E;
      let J = !1;
      E.isHydrating ? E.isHydrating = !1 : S || (J = x && T.transition && T.transition.mode === "out-in", J && (x.transition.afterLeave = () => {
        j === E.pendingId && (h(
          T,
          Z,
          s === g ? p(x) : s,
          0
        ), Ml(L));
      }), x && (y(x.el) === Z && (s = p(x)), f(x, z, E, !0)), J || h(T, Z, s, 0)), Ko(E, T), E.pendingBranch = null, E.isInFallback = !1;
      let U = E.parent, B = !1;
      for (; U; ) {
        if (U.pendingBranch) {
          U.effects.push(...L), B = !0;
          break;
        }
        U = U.parent;
      }
      !B && !J && Ml(L), E.effects = [], b && t && t.pendingBranch && _ === t.pendingId && (t.deps--, t.deps === 0 && !O && t.resolve()), Vl(A, "onResolve");
    },
    fallback(S) {
      if (!E.pendingBranch)
        return;
      const { vnode: O, activeBranch: A, parentComponent: x, container: T, namespace: j } = E;
      Vl(O, "onFallback");
      const L = p(A), z = () => {
        E.isInFallback && (d(
          null,
          S,
          T,
          L,
          x,
          null,
          // fallback tree will not have suspense context
          j,
          r,
          a
        ), Ko(E, S));
      }, Z = S.transition && S.transition.mode === "out-in";
      Z && (A.transition.afterLeave = z), E.isInFallback = !0, f(
        A,
        x,
        null,
        // no suspense so unmount hooks fire now
        !0
        // shouldRemove
      ), Z || z();
    },
    move(S, O, A) {
      E.activeBranch && h(E.activeBranch, S, O, A), E.container = S;
    },
    next() {
      return E.activeBranch && p(E.activeBranch);
    },
    registerDep(S, O, A) {
      const x = !!E.pendingBranch;
      x && E.deps++;
      const T = S.vnode.el;
      S.asyncDep.catch((j) => {
        So(j, S, 0);
      }).then((j) => {
        if (S.isUnmounted || E.isUnmounted || E.pendingId !== S.suspenseId)
          return;
        S.asyncResolved = !0;
        const { vnode: L } = S;
        Ar(S, j, !1), T && (L.el = T);
        const z = !T && S.subTree.el;
        O(
          S,
          L,
          // component may have been moved before resolve.
          // if this is not a hydration, instance.subTree will be the comment
          // placeholder.
          y(T || S.subTree.el),
          // anchor will not be used if this is hydration, so only need to
          // consider the comment placeholder case.
          T ? null : p(S.subTree),
          E,
          i,
          A
        ), z && w(z), Si(S, L.el), x && --E.deps === 0 && E.resolve();
      });
    },
    unmount(S, O) {
      E.isUnmounted = !0, E.activeBranch && f(
        E.activeBranch,
        n,
        S,
        O
      ), E.pendingBranch && f(
        E.pendingBranch,
        n,
        S,
        O
      );
    }
  };
  return E;
}
function Nh(e, t, n, o, l, s, i, r, a) {
  const c = t.suspense = Ld(
    t,
    o,
    n,
    e.parentNode,
    // eslint-disable-next-line no-restricted-globals
    document.createElement("div"),
    null,
    l,
    s,
    i,
    r,
    !0
  ), u = a(
    e,
    c.pendingBranch = t.ssContent,
    n,
    c,
    s,
    i
  );
  return c.deps === 0 && c.resolve(!1, !0), u;
}
function Bh(e) {
  const { shapeFlag: t, children: n } = e, o = t & 32;
  e.ssContent = pu(
    o ? n.default : n
  ), e.ssFallback = o ? pu(n.fallback) : N(st);
}
function pu(e) {
  let t;
  if (Ee(e)) {
    const n = mo && e._c;
    n && (e._d = !1, C()), e = e(), n && (e._d = !0, t = St, Vd());
  }
  return _e(e) && (e = Ih(e)), e = Mt(e), t && !e.dynamicChildren && (e.dynamicChildren = t.filter((n) => n !== e)), e;
}
function qd(e, t) {
  t && t.pendingBranch ? _e(e) ? t.effects.push(...e) : t.effects.push(e) : Ml(e);
}
function Ko(e, t) {
  e.activeBranch = t;
  const { vnode: n, parentComponent: o } = e;
  let l = t.el;
  for (; !l && t.component; )
    t = t.component.subTree, l = t.el;
  n.el = l, o && o.subTree === n && (o.vnode.el = l, Si(o, l));
}
function jh(e) {
  const t = e.props && e.props.suspensible;
  return t != null && t !== !1;
}
const fe = Symbol.for("v-fgt"), Gn = Symbol.for("v-txt"), st = Symbol.for("v-cmt"), po = Symbol.for("v-stc"), Pl = [];
let St = null;
function C(e = !1) {
  Pl.push(St = e ? null : []);
}
function Vd() {
  Pl.pop(), St = Pl[Pl.length - 1] || null;
}
let mo = 1;
function Nl(e, t = !1) {
  mo += e, e < 0 && St && t && (St.hasOnce = !0);
}
function Nd(e) {
  return e.dynamicChildren = mo > 0 ? St || qo : null, Vd(), mo > 0 && St && St.push(e), e;
}
function I(e, t, n, o, l, s) {
  return Nd(
    V(
      e,
      t,
      n,
      o,
      l,
      s,
      !0
    )
  );
}
function G(e, t, n, o, l) {
  return Nd(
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
function An(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function en(e, t) {
  return e.type === t.type && e.key === t.key;
}
function Uh(e) {
}
const Bd = ({ key: e }) => e ?? null, xs = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? nt(e) || it(e) || Ee(e) ? { i: yt, r: e, k: t, f: !!n } : e : null);
function V(e, t = null, n = null, o = 0, l = null, s = e === fe ? 0 : 1, i = !1, r = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Bd(t),
    ref: t && xs(t),
    scopeId: gi,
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
    shapeFlag: s,
    patchFlag: o,
    dynamicProps: l,
    dynamicChildren: null,
    appContext: null,
    ctx: yt
  };
  return r ? (xa(a, n), s & 128 && e.normalize(a)) : n && (a.shapeFlag |= nt(n) ? 8 : 16), mo > 0 && // avoid a block node from tracking itself
  !i && // has current parent block
  St && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || s & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && St.push(a), a;
}
const N = Hh;
function Hh(e, t = null, n = null, o = 0, l = null, s = !1) {
  if ((!e || e === fd) && (e = st), An(e)) {
    const r = ln(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && xa(r, n), mo > 0 && !s && St && (r.shapeFlag & 6 ? St[St.indexOf(e)] = r : St.push(r)), r.patchFlag = -2, r;
  }
  if (Jh(e) && (e = e.__vccOpts), t) {
    t = Mn(t);
    let { class: r, style: a } = t;
    r && !nt(r) && (t.class = lt(r)), Ye(a) && (mi(a) && !_e(a) && (a = Xe({}, a)), t.style = Nt(a));
  }
  const i = nt(e) ? 1 : Us(e) ? 128 : Qc(e) ? 64 : Ye(e) ? 4 : Ee(e) ? 2 : 0;
  return V(
    e,
    t,
    n,
    o,
    l,
    i,
    s,
    !0
  );
}
function Mn(e) {
  return e ? mi(e) || _d(e) ? Xe({}, e) : e : null;
}
function ln(e, t, n = !1, o = !1) {
  const { props: l, ref: s, patchFlag: i, children: r, transition: a } = e, c = t ? ke(l || {}, t) : l, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && Bd(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && s ? _e(s) ? s.concat(xs(t)) : [s, xs(t)] : xs(t)
    ) : s,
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
    patchFlag: t && e.type !== fe ? i === -1 ? 16 : i | 16 : i,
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
    ssContent: e.ssContent && ln(e.ssContent),
    ssFallback: e.ssFallback && ln(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return a && o && Tn(
    u,
    a.clone(u)
  ), u;
}
function ve(e = " ", t = 0) {
  return N(Gn, null, e, t);
}
function jd(e, t) {
  const n = N(po, null, e);
  return n.staticCount = t, n;
}
function le(e = "", t = !1) {
  return t ? (C(), G(st, null, e)) : N(st, null, e);
}
function Mt(e) {
  return e == null || typeof e == "boolean" ? N(st) : _e(e) ? N(
    fe,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : An(e) ? Un(e) : N(Gn, null, String(e));
}
function Un(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : ln(e);
}
function xa(e, t) {
  let n = 0;
  const { shapeFlag: o } = e;
  if (t == null)
    t = null;
  else if (_e(t))
    n = 16;
  else if (typeof t == "object")
    if (o & 65) {
      const l = t.default;
      l && (l._c && (l._d = !1), xa(e, l()), l._c && (l._d = !0));
      return;
    } else {
      n = 32;
      const l = t._;
      !l && !_d(t) ? t._ctx = yt : l === 3 && yt && (yt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Ee(t) ? (t = { default: t, _ctx: yt }, n = 32) : (t = String(t), o & 64 ? (n = 16, t = [ve(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function ke(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const o = e[n];
    for (const l in o)
      if (l === "class")
        t.class !== o.class && (t.class = lt([t.class, o.class]));
      else if (l === "style")
        t.style = Nt([t.style, o.style]);
      else if (Kl(l)) {
        const s = t[l], i = o[l];
        i && s !== i && !(_e(s) && s.includes(i)) && (t[l] = s ? [].concat(s, i) : i);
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
const Kh = yd();
let Wh = 0;
function Ud(e, t, n) {
  const o = e.type, l = (t ? t.appContext : e.appContext) || Kh, s = {
    uid: Wh++,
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
    scope: new ta(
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
    propsOptions: xd(o, l),
    emitsOptions: Dd(o, l),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: qe,
    // inheritAttrs
    inheritAttrs: o.inheritAttrs,
    // state
    ctx: qe,
    data: qe,
    props: qe,
    attrs: qe,
    slots: qe,
    refs: qe,
    setupState: qe,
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
  return s.ctx = { _: s }, s.root = t ? t.root : s, s.emit = Ph.bind(null, s), e.ce && e.ce(s), s;
}
let gt = null;
const Je = () => gt || yt;
let Hs, Or;
{
  const e = ci(), t = (n, o) => {
    let l;
    return (l = e[n]) || (l = e[n] = []), l.push(o), (s) => {
      l.length > 1 ? l.forEach((i) => i(s)) : l[0](s);
    };
  };
  Hs = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => gt = n
  ), Or = t(
    "__VUE_SSR_SETTERS__",
    (n) => Yo = n
  );
}
const go = (e) => {
  const t = gt;
  return Hs(e), e.scope.on(), () => {
    e.scope.off(), Hs(t);
  };
}, Tr = () => {
  gt && gt.scope.off(), Hs(null);
};
function Hd(e) {
  return e.vnode.shapeFlag & 4;
}
let Yo = !1;
function Kd(e, t = !1, n = !1) {
  t && Or(t);
  const { props: o, children: l } = e.vnode, s = Hd(e);
  Ch(e, o, s, t), Sh(e, l, n || t);
  const i = s ? zh(e, t) : void 0;
  return t && Or(!1), i;
}
function zh(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Cr);
  const { setup: o } = n;
  if (o) {
    En();
    const l = e.setupContext = o.length > 1 ? zd(e) : null, s = go(e), i = sl(
      o,
      e,
      0,
      [
        e.props,
        l
      ]
    ), r = Qr(i);
    if (Sn(), s(), (r || e.sp) && !zn(e) && pa(e), r) {
      if (i.then(Tr, Tr), t)
        return i.then((a) => {
          Ar(e, a, t);
        }).catch((a) => {
          So(a, e, 0);
        });
      e.asyncDep = i;
    } else
      Ar(e, i, t);
  } else
    Wd(e, t);
}
function Ar(e, t, n) {
  Ee(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Ye(t) && (e.setupState = ra(t)), Wd(e, n);
}
let Ks, Pr;
function Gh(e) {
  Ks = e, Pr = (t) => {
    t.render._rc && (t.withProxy = new Proxy(t.ctx, lh));
  };
}
const Yh = () => !Ks;
function Wd(e, t, n) {
  const o = e.type;
  if (!e.render) {
    if (!t && Ks && !o.render) {
      const l = o.template || ya(e).template;
      if (l) {
        const { isCustomElement: s, compilerOptions: i } = e.appContext.config, { delimiters: r, compilerOptions: a } = o, c = Xe(
          Xe(
            {
              isCustomElement: s,
              delimiters: r
            },
            i
          ),
          a
        );
        o.render = Ks(l, c);
      }
    }
    e.render = o.render || Yt, Pr && Pr(e);
  }
  {
    const l = go(e);
    En();
    try {
      vh(e);
    } finally {
      Sn(), l();
    }
  }
}
const Xh = {
  get(e, t) {
    return kt(e, "get", ""), e[t];
  }
};
function zd(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Xh),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Zl(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(ra(Ms(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Al)
        return Al[n](e);
    },
    has(t, n) {
      return n in t || n in Al;
    }
  })) : e.proxy;
}
function Rr(e, t = !0) {
  return Ee(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Jh(e) {
  return Ee(e) && "__vccOpts" in e;
}
const $ = (e, t) => Cv(e, t, Yo);
function ft(e, t, n) {
  try {
    Nl(-1);
    const o = arguments.length;
    return o === 2 ? Ye(t) && !_e(t) ? An(t) ? N(e, null, [t]) : N(e, t) : N(e, null, t) : (o > 3 ? n = Array.prototype.slice.call(arguments, 2) : o === 3 && An(n) && (n = [n]), N(e, t, n));
  } finally {
    Nl(1);
  }
}
function Zh() {
}
function Oi(e, t, n, o) {
  const l = n[o];
  if (l && Gd(l, e))
    return l;
  const s = t();
  return s.memo = e.slice(), s.cacheIndex = o, n[o] = s;
}
function Gd(e, t) {
  const n = e.memo;
  if (n.length != t.length)
    return !1;
  for (let o = 0; o < n.length; o++)
    if (Rt(n[o], t[o]))
      return !1;
  return mo > 0 && St && St.push(e), !0;
}
const Yd = "3.5.22", Qh = Yt, em = Rv, tm = Fo, nm = Jc, om = {
  createComponentInstance: Ud,
  setupComponent: Kd,
  renderComponentRoot: Cs,
  setCurrentRenderingInstance: Ll,
  isVNode: An,
  normalizeVNode: Mt,
  getComponentPublicInstance: Zl,
  ensureValidVNode: ga,
  pushWarningContext: Ov,
  popWarningContext: Tv
}, lm = om, sm = null, im = null, rm = null;
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ir;
const vu = typeof window < "u" && window.trustedTypes;
if (vu)
  try {
    Ir = /* @__PURE__ */ vu.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Xd = Ir ? (e) => Ir.createHTML(e) : (e) => e, am = "http://www.w3.org/2000/svg", um = "http://www.w3.org/1998/Math/MathML", gn = typeof document < "u" ? document : null, hu = gn && /* @__PURE__ */ gn.createElement("template"), cm = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, o) => {
    const l = t === "svg" ? gn.createElementNS(am, e) : t === "mathml" ? gn.createElementNS(um, e) : n ? gn.createElement(e, { is: n }) : gn.createElement(e);
    return e === "select" && o && o.multiple != null && l.setAttribute("multiple", o.multiple), l;
  },
  createText: (e) => gn.createTextNode(e),
  createComment: (e) => gn.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => gn.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, o, l, s) {
    const i = n ? n.previousSibling : t.lastChild;
    if (l && (l === s || l.nextSibling))
      for (; t.insertBefore(l.cloneNode(!0), n), !(l === s || !(l = l.nextSibling)); )
        ;
    else {
      hu.innerHTML = Xd(
        o === "svg" ? `<svg>${e}</svg>` : o === "mathml" ? `<math>${e}</math>` : e
      );
      const r = hu.content;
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
      i ? i.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, qn = "transition", bl = "animation", Xo = Symbol("_vtc"), Jd = {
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
}, Zd = /* @__PURE__ */ Xe(
  {},
  fa,
  Jd
), dm = (e) => (e.displayName = "Transition", e.props = Zd, e), fm = /* @__PURE__ */ dm(
  (e, { slots: t }) => ft(ld, Qd(e), t)
), ro = (e, t = []) => {
  _e(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, mu = (e) => e ? _e(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function Qd(e) {
  const t = {};
  for (const L in e)
    L in Jd || (t[L] = e[L]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: o,
    duration: l,
    enterFromClass: s = `${n}-enter-from`,
    enterActiveClass: i = `${n}-enter-active`,
    enterToClass: r = `${n}-enter-to`,
    appearFromClass: a = s,
    appearActiveClass: c = i,
    appearToClass: u = r,
    leaveFromClass: d = `${n}-leave-from`,
    leaveActiveClass: h = `${n}-leave-active`,
    leaveToClass: f = `${n}-leave-to`
  } = e, p = pm(l), y = p && p[0], w = p && p[1], {
    onBeforeEnter: _,
    onEnter: b,
    onEnterCancelled: v,
    onLeave: g,
    onLeaveCancelled: E,
    onBeforeAppear: S = _,
    onAppear: O = b,
    onAppearCancelled: A = v
  } = t, x = (L, z, Z, J) => {
    L._enterCancelled = J, Nn(L, z ? u : r), Nn(L, z ? c : i), Z && Z();
  }, T = (L, z) => {
    L._isLeaving = !1, Nn(L, d), Nn(L, f), Nn(L, h), z && z();
  }, j = (L) => (z, Z) => {
    const J = L ? O : b, U = () => x(z, L, Z);
    ro(J, [z, U]), gu(() => {
      Nn(z, L ? a : s), an(z, L ? u : r), mu(J) || yu(z, o, y, U);
    });
  };
  return Xe(t, {
    onBeforeEnter(L) {
      ro(_, [L]), an(L, s), an(L, i);
    },
    onBeforeAppear(L) {
      ro(S, [L]), an(L, a), an(L, c);
    },
    onEnter: j(!1),
    onAppear: j(!0),
    onLeave(L, z) {
      L._isLeaving = !0;
      const Z = () => T(L, z);
      an(L, d), L._enterCancelled ? (an(L, h), $r(L)) : ($r(L), an(L, h)), gu(() => {
        L._isLeaving && (Nn(L, d), an(L, f), mu(g) || yu(L, o, w, Z));
      }), ro(g, [L, Z]);
    },
    onEnterCancelled(L) {
      x(L, !1, void 0, !0), ro(v, [L]);
    },
    onAppearCancelled(L) {
      x(L, !0, void 0, !0), ro(A, [L]);
    },
    onLeaveCancelled(L) {
      T(L), ro(E, [L]);
    }
  });
}
function pm(e) {
  if (e == null)
    return null;
  if (Ye(e))
    return [Yi(e.enter), Yi(e.leave)];
  {
    const t = Yi(e);
    return [t, t];
  }
}
function Yi(e) {
  return Is(e);
}
function an(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[Xo] || (e[Xo] = /* @__PURE__ */ new Set())).add(t);
}
function Nn(e, t) {
  t.split(/\s+/).forEach((o) => o && e.classList.remove(o));
  const n = e[Xo];
  n && (n.delete(t), n.size || (e[Xo] = void 0));
}
function gu(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let vm = 0;
function yu(e, t, n, o) {
  const l = e._endId = ++vm, s = () => {
    l === e._endId && o();
  };
  if (n != null)
    return setTimeout(s, n);
  const { type: i, timeout: r, propCount: a } = ef(e, t);
  if (!i)
    return o();
  const c = i + "end";
  let u = 0;
  const d = () => {
    e.removeEventListener(c, h), s();
  }, h = (f) => {
    f.target === e && ++u >= a && d();
  };
  setTimeout(() => {
    u < a && d();
  }, r + 1), e.addEventListener(c, h);
}
function ef(e, t) {
  const n = window.getComputedStyle(e), o = (p) => (n[p] || "").split(", "), l = o(`${qn}Delay`), s = o(`${qn}Duration`), i = bu(l, s), r = o(`${bl}Delay`), a = o(`${bl}Duration`), c = bu(r, a);
  let u = null, d = 0, h = 0;
  t === qn ? i > 0 && (u = qn, d = i, h = s.length) : t === bl ? c > 0 && (u = bl, d = c, h = a.length) : (d = Math.max(i, c), u = d > 0 ? i > c ? qn : bl : null, h = u ? u === qn ? s.length : a.length : 0);
  const f = u === qn && /\b(?:transform|all)(?:,|$)/.test(
    o(`${qn}Property`).toString()
  );
  return {
    type: u,
    timeout: d,
    propCount: h,
    hasTransform: f
  };
}
function bu(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, o) => wu(n) + wu(e[o])));
}
function wu(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function $r(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function hm(e, t, n) {
  const o = e[Xo];
  o && (t = (t ? [t, ...o] : [...o]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Ws = Symbol("_vod"), tf = Symbol("_vsh"), Dt = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Ws] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : wl(e, t);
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
  e.style.display = t ? e[Ws] : "none", e[tf] = !t;
}
function mm() {
  Dt.getSSRProps = ({ value: e }) => {
    if (!e)
      return { style: { display: "none" } };
  };
}
const nf = Symbol("");
function gm(e) {
  const t = Je();
  if (!t)
    return;
  const n = t.ut = (l = e(t.proxy)) => {
    Array.from(
      document.querySelectorAll(`[data-v-owner="${t.uid}"]`)
    ).forEach((s) => zs(s, l));
  }, o = () => {
    const l = e(t.proxy);
    t.ce ? zs(t.ce, l) : Fr(t.subTree, l), n(l);
  };
  il(() => {
    Ml(o);
  }), je(() => {
    he(o, Yt, { flush: "post" });
    const l = new MutationObserver(o);
    l.observe(t.subTree.el.parentNode, { childList: !0 }), bt(() => l.disconnect());
  });
}
function Fr(e, t) {
  if (e.shapeFlag & 128) {
    const n = e.suspense;
    e = n.activeBranch, n.pendingBranch && !n.isHydrating && n.effects.push(() => {
      Fr(n.activeBranch, t);
    });
  }
  for (; e.component; )
    e = e.component.subTree;
  if (e.shapeFlag & 1 && e.el)
    zs(e.el, t);
  else if (e.type === fe)
    e.children.forEach((n) => Fr(n, t));
  else if (e.type === po) {
    let { el: n, anchor: o } = e;
    for (; n && (zs(n, t), n !== o); )
      n = n.nextSibling;
  }
}
function zs(e, t) {
  if (e.nodeType === 1) {
    const n = e.style;
    let o = "";
    for (const l in t) {
      const s = Gp(t[l]);
      n.setProperty(`--${l}`, s), o += `--${l}: ${s};`;
    }
    n[nf] = o;
  }
}
const ym = /(?:^|;)\s*display\s*:/;
function bm(e, t, n) {
  const o = e.style, l = nt(n);
  let s = !1;
  if (n && !l) {
    if (t)
      if (nt(t))
        for (const i of t.split(";")) {
          const r = i.slice(0, i.indexOf(":")).trim();
          n[r] == null && ks(o, r, "");
        }
      else
        for (const i in t)
          n[i] == null && ks(o, i, "");
    for (const i in n)
      i === "display" && (s = !0), ks(o, i, n[i]);
  } else if (l) {
    if (t !== n) {
      const i = o[nf];
      i && (n += ";" + i), o.cssText = n, s = ym.test(n);
    }
  } else t && e.removeAttribute("style");
  Ws in e && (e[Ws] = s ? o.display : "", e[tf] && (o.display = "none"));
}
const _u = /\s*!important$/;
function ks(e, t, n) {
  if (_e(n))
    n.forEach((o) => ks(e, t, o));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const o = wm(e, t);
    _u.test(n) ? e.setProperty(
      Lt(o),
      n.replace(_u, ""),
      "important"
    ) : e[o] = n;
  }
}
const Cu = ["Webkit", "Moz", "ms"], Xi = {};
function wm(e, t) {
  const n = Xi[t];
  if (n)
    return n;
  let o = dt(t);
  if (o !== "filter" && o in e)
    return Xi[t] = o;
  o = Wl(o);
  for (let l = 0; l < Cu.length; l++) {
    const s = Cu[l] + o;
    if (s in e)
      return Xi[t] = s;
  }
  return t;
}
const xu = "http://www.w3.org/1999/xlink";
function ku(e, t, n, o, l, s = Wp(t)) {
  o && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(xu, t.slice(6, t.length)) : e.setAttributeNS(xu, t, n) : n == null || s && !Ec(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    s ? "" : on(n) ? String(n) : n
  );
}
function Eu(e, t, n, o, l) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Xd(n) : n);
    return;
  }
  const s = e.tagName;
  if (t === "value" && s !== "PROGRESS" && // custom elements may use _value internally
  !s.includes("-")) {
    const r = s === "OPTION" ? e.getAttribute("value") || "" : e.value, a = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (r !== a || !("_value" in e)) && (e.value = a), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let i = !1;
  if (n === "" || n == null) {
    const r = typeof e[t];
    r === "boolean" ? n = Ec(n) : n == null && r === "string" ? (n = "", i = !0) : r === "number" && (n = 0, i = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  i && e.removeAttribute(l || t);
}
function xn(e, t, n, o) {
  e.addEventListener(t, n, o);
}
function _m(e, t, n, o) {
  e.removeEventListener(t, n, o);
}
const Su = Symbol("_vei");
function Cm(e, t, n, o, l = null) {
  const s = e[Su] || (e[Su] = {}), i = s[t];
  if (o && i)
    i.value = o;
  else {
    const [r, a] = xm(t);
    if (o) {
      const c = s[t] = Sm(
        o,
        l
      );
      xn(e, r, c, a);
    } else i && (_m(e, r, i, a), s[t] = void 0);
  }
}
const Ou = /(?:Once|Passive|Capture)$/;
function xm(e) {
  let t;
  if (Ou.test(e)) {
    t = {};
    let o;
    for (; o = e.match(Ou); )
      e = e.slice(0, e.length - o[0].length), t[o[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Lt(e.slice(2)), t];
}
let Ji = 0;
const km = /* @__PURE__ */ Promise.resolve(), Em = () => Ji || (km.then(() => Ji = 0), Ji = Date.now());
function Sm(e, t) {
  const n = (o) => {
    if (!o._vts)
      o._vts = Date.now();
    else if (o._vts <= n.attached)
      return;
    Zt(
      Om(o, n.value),
      t,
      5,
      [o]
    );
  };
  return n.value = e, n.attached = Em(), n;
}
function Om(e, t) {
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
const Tu = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Tm = (e, t, n, o, l, s) => {
  const i = l === "svg";
  t === "class" ? hm(e, o, i) : t === "style" ? bm(e, n, o) : Kl(t) ? Jr(t) || Cm(e, t, n, o, s) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Am(e, t, o, i)) ? (Eu(e, t, o), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ku(e, t, o, i, s, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !nt(o)) ? Eu(e, dt(t), o, s, t) : (t === "true-value" ? e._trueValue = o : t === "false-value" && (e._falseValue = o), ku(e, t, o, i));
};
function Am(e, t, n, o) {
  if (o)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Tu(t) && Ee(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const l = e.tagName;
    if (l === "IMG" || l === "VIDEO" || l === "CANVAS" || l === "SOURCE")
      return !1;
  }
  return Tu(t) && nt(n) ? !1 : t in e;
}
const Au = {};
// @__NO_SIDE_EFFECTS__
function of(e, t, n) {
  let o = /* @__PURE__ */ ye(e, t);
  ai(o) && (o = Xe({}, o, t));
  class l extends Ti {
    constructor(i) {
      super(o, i, n);
    }
  }
  return l.def = o, l;
}
const Pm = (/* @__NO_SIDE_EFFECTS__ */ (e, t) => /* @__PURE__ */ of(e, t, hf)), Rm = typeof HTMLElement < "u" ? HTMLElement : class {
};
class Ti extends Rm {
  constructor(t, n = {}, o = Ys) {
    super(), this._def = t, this._props = n, this._createApp = o, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._ob = null, this.shadowRoot && o !== Ys ? this._root = this.shadowRoot : t.shadowRoot !== !1 ? (this.attachShadow(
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
      if (t instanceof Ti) {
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
      const { props: s, styles: i } = o;
      let r;
      if (s && !_e(s))
        for (const a in s) {
          const c = s[a];
          (c === Number || c && c.type === Number) && (a in this._props && (this._props[a] = Is(this._props[a])), (r || (r = /* @__PURE__ */ Object.create(null)))[dt(a)] = !0);
        }
      this._numberProps = r, this._resolveProps(o), this.shadowRoot && this._applyStyles(i), this._mount(o);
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
    const { props: n } = t, o = _e(n) ? n : Object.keys(n || {});
    for (const l of Object.keys(this))
      l[0] !== "_" && o.includes(l) && this._setProp(l, this[l]);
    for (const l of o.map(dt))
      Object.defineProperty(this, l, {
        get() {
          return this._getProp(l);
        },
        set(s) {
          this._setProp(l, s, !0, !0);
        }
      });
  }
  _setAttr(t) {
    if (t.startsWith("data-v-")) return;
    const n = this.hasAttribute(t);
    let o = n ? this.getAttribute(t) : Au;
    const l = dt(t);
    n && this._numberProps && this._numberProps[l] && (o = Is(o)), this._setProp(l, o, !1, !0);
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
    if (n !== this._props[t] && (n === Au ? delete this._props[t] : (this._props[t] = n, t === "key" && this._app && (this._app._ceVNode.key = n)), l && this._instance && this._update(), o)) {
      const s = this._ob;
      s && (this._processMutations(s.takeRecords()), s.disconnect()), n === !0 ? this.setAttribute(Lt(t), "") : typeof n == "string" || typeof n == "number" ? this.setAttribute(Lt(t), n + "") : n || this.removeAttribute(Lt(t)), s && s.observe(this, { attributes: !0 });
    }
  }
  _update() {
    const t = this._createVNode();
    this._app && (t.appContext = this._app._context), vf(t, this._root);
  }
  _createVNode() {
    const t = {};
    this.shadowRoot || (t.onVnodeMounted = t.onVnodeUpdated = this._renderSlots.bind(this));
    const n = N(this._def, Xe(t, this._props));
    return this._instance || (n.ce = (o) => {
      this._instance = o, o.ce = this, o.isCE = !0;
      const l = (s, i) => {
        this.dispatchEvent(
          new CustomEvent(
            s,
            ai(i[0]) ? Xe({ detail: i }, i[0]) : { detail: i }
          )
        );
      };
      o.emit = (s, ...i) => {
        l(s, i), Lt(s) !== s && l(Lt(s), i);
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
      const s = document.createElement("style");
      o && s.setAttribute("nonce", o), s.textContent = t[l], this.shadowRoot.prepend(s);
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
      const l = t[o], s = l.getAttribute("name") || "default", i = this._slots[s], r = l.parentNode;
      if (i)
        for (const a of i) {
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
function lf(e) {
  const t = Je(), n = t && t.ce;
  return n || null;
}
function Im() {
  const e = lf();
  return e && e.shadowRoot;
}
function $m(e = "$style") {
  {
    const t = Je();
    if (!t)
      return qe;
    const n = t.type.__cssModules;
    if (!n)
      return qe;
    const o = n[e];
    return o || qe;
  }
}
const sf = /* @__PURE__ */ new WeakMap(), rf = /* @__PURE__ */ new WeakMap(), Gs = Symbol("_moveCb"), Pu = Symbol("_enterCb"), Fm = (e) => (delete e.props.mode, e), Mm = /* @__PURE__ */ Fm({
  name: "TransitionGroup",
  props: /* @__PURE__ */ Xe({}, Zd, {
    tag: String,
    moveClass: String
  }),
  setup(e, { slots: t }) {
    const n = Je(), o = da();
    let l, s;
    return pn(() => {
      if (!l.length)
        return;
      const i = e.moveClass || `${e.name || "v"}-move`;
      if (!Vm(
        l[0].el,
        n.vnode.el,
        i
      )) {
        l = [];
        return;
      }
      l.forEach(Dm), l.forEach(Lm);
      const r = l.filter(qm);
      $r(n.vnode.el), r.forEach((a) => {
        const c = a.el, u = c.style;
        an(c, i), u.transform = u.webkitTransform = u.transitionDuration = "";
        const d = c[Gs] = (h) => {
          h && h.target !== c || (!h || h.propertyName.endsWith("transform")) && (c.removeEventListener("transitionend", d), c[Gs] = null, Nn(c, i));
        };
        c.addEventListener("transitionend", d);
      }), l = [];
    }), () => {
      const i = Fe(e), r = Qd(i);
      let a = i.tag || fe;
      if (l = [], s)
        for (let c = 0; c < s.length; c++) {
          const u = s[c];
          u.el && u.el instanceof Element && (l.push(u), Tn(
            u,
            Go(
              u,
              r,
              o,
              n
            )
          ), sf.set(
            u,
            u.el.getBoundingClientRect()
          ));
        }
      s = t.default ? bi(t.default()) : [];
      for (let c = 0; c < s.length; c++) {
        const u = s[c];
        u.key != null && Tn(
          u,
          Go(u, r, o, n)
        );
      }
      return N(a, null, s);
    };
  }
}), af = Mm;
function Dm(e) {
  const t = e.el;
  t[Gs] && t[Gs](), t[Pu] && t[Pu]();
}
function Lm(e) {
  rf.set(e, e.el.getBoundingClientRect());
}
function qm(e) {
  const t = sf.get(e), n = rf.get(e), o = t.left - n.left, l = t.top - n.top;
  if (o || l) {
    const s = e.el.style;
    return s.transform = s.webkitTransform = `translate(${o}px,${l}px)`, s.transitionDuration = "0s", e;
  }
}
function Vm(e, t, n) {
  const o = e.cloneNode(), l = e[Xo];
  l && l.forEach((r) => {
    r.split(/\s+/).forEach((a) => a && o.classList.remove(a));
  }), n.split(/\s+/).forEach((r) => r && o.classList.add(r)), o.style.display = "none";
  const s = t.nodeType === 1 ? t : t.parentNode;
  s.appendChild(o);
  const { hasTransform: i } = ef(o);
  return s.removeChild(o), i;
}
const eo = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return _e(t) ? (n) => jo(t, n) : t;
};
function Nm(e) {
  e.target.composing = !0;
}
function Ru(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Xt = Symbol("_assign"), yo = {
  created(e, { modifiers: { lazy: t, trim: n, number: o } }, l) {
    e[Xt] = eo(l);
    const s = o || l.props && l.props.type === "number";
    xn(e, t ? "change" : "input", (i) => {
      if (i.target.composing) return;
      let r = e.value;
      n && (r = r.trim()), s && (r = Rs(r)), e[Xt](r);
    }), n && xn(e, "change", () => {
      e.value = e.value.trim();
    }), t || (xn(e, "compositionstart", Nm), xn(e, "compositionend", Ru), xn(e, "change", Ru));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: o, trim: l, number: s } }, i) {
    if (e[Xt] = eo(i), e.composing) return;
    const r = (s || e.type === "number") && !/^0\d/.test(e.value) ? Rs(e.value) : e.value, a = t ?? "";
    r !== a && (document.activeElement === e && e.type !== "range" && (o && t === n || l && e.value.trim() === a) || (e.value = a));
  }
}, ka = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Xt] = eo(n), xn(e, "change", () => {
      const o = e._modelValue, l = Jo(e), s = e.checked, i = e[Xt];
      if (_e(o)) {
        const r = di(o, l), a = r !== -1;
        if (s && !a)
          i(o.concat(l));
        else if (!s && a) {
          const c = [...o];
          c.splice(r, 1), i(c);
        }
      } else if (xo(o)) {
        const r = new Set(o);
        s ? r.add(l) : r.delete(l), i(r);
      } else
        i(uf(e, s));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Iu,
  beforeUpdate(e, t, n) {
    e[Xt] = eo(n), Iu(e, t, n);
  }
};
function Iu(e, { value: t, oldValue: n }, o) {
  e._modelValue = t;
  let l;
  if (_e(t))
    l = di(t, o.props.value) > -1;
  else if (xo(t))
    l = t.has(o.props.value);
  else {
    if (t === n) return;
    l = Qn(t, uf(e, !0));
  }
  e.checked !== l && (e.checked = l);
}
const Ea = {
  created(e, { value: t }, n) {
    e.checked = Qn(t, n.props.value), e[Xt] = eo(n), xn(e, "change", () => {
      e[Xt](Jo(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, o) {
    e[Xt] = eo(o), t !== n && (e.checked = Qn(t, o.props.value));
  }
}, Wo = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, o) {
    const l = xo(t);
    xn(e, "change", () => {
      const s = Array.prototype.filter.call(e.options, (i) => i.selected).map(
        (i) => n ? Rs(Jo(i)) : Jo(i)
      );
      e[Xt](
        e.multiple ? l ? new Set(s) : s : s[0]
      ), e._assigning = !0, ze(() => {
        e._assigning = !1;
      });
    }), e[Xt] = eo(o);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    $u(e, t);
  },
  beforeUpdate(e, t, n) {
    e[Xt] = eo(n);
  },
  updated(e, { value: t }) {
    e._assigning || $u(e, t);
  }
};
function $u(e, t) {
  const n = e.multiple, o = _e(t);
  if (!(n && !o && !xo(t))) {
    for (let l = 0, s = e.options.length; l < s; l++) {
      const i = e.options[l], r = Jo(i);
      if (n)
        if (o) {
          const a = typeof r;
          a === "string" || a === "number" ? i.selected = t.some((c) => String(c) === String(r)) : i.selected = di(t, r) > -1;
        } else
          i.selected = t.has(r);
      else if (Qn(Jo(i), t)) {
        e.selectedIndex !== l && (e.selectedIndex = l);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Jo(e) {
  return "_value" in e ? e._value : e.value;
}
function uf(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Sa = {
  created(e, t, n) {
    us(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    us(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, o) {
    us(e, t, n, o, "beforeUpdate");
  },
  updated(e, t, n, o) {
    us(e, t, n, o, "updated");
  }
};
function cf(e, t) {
  switch (e) {
    case "SELECT":
      return Wo;
    case "TEXTAREA":
      return yo;
    default:
      switch (t) {
        case "checkbox":
          return ka;
        case "radio":
          return Ea;
        default:
          return yo;
      }
  }
}
function us(e, t, n, o, l) {
  const i = cf(
    e.tagName,
    n.props && n.props.type
  )[l];
  i && i(e, t, n, o);
}
function Bm() {
  yo.getSSRProps = ({ value: e }) => ({ value: e }), Ea.getSSRProps = ({ value: e }, t) => {
    if (t.props && Qn(t.props.value, e))
      return { checked: !0 };
  }, ka.getSSRProps = ({ value: e }, t) => {
    if (_e(e)) {
      if (t.props && di(e, t.props.value) > -1)
        return { checked: !0 };
    } else if (xo(e)) {
      if (t.props && e.has(t.props.value))
        return { checked: !0 };
    } else if (e)
      return { checked: !0 };
  }, Sa.getSSRProps = (e, t) => {
    if (typeof t.type != "string")
      return;
    const n = cf(
      // resolveDynamicModel expects an uppercase tag name, but vnode.type is lowercase
      t.type.toUpperCase(),
      t.props && t.props.type
    );
    if (n.getSSRProps)
      return n.getSSRProps(e, t);
  };
}
const jm = ["ctrl", "shift", "alt", "meta"], Um = {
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
  exact: (e, t) => jm.some((n) => e[`${n}Key`] && !t.includes(n))
}, Ge = (e, t) => {
  const n = e._withMods || (e._withMods = {}), o = t.join(".");
  return n[o] || (n[o] = ((l, ...s) => {
    for (let i = 0; i < t.length; i++) {
      const r = Um[t[i]];
      if (r && r(l, t)) return;
    }
    return e(l, ...s);
  }));
}, Hm = {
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
    const s = Lt(l.key);
    if (t.some(
      (i) => i === s || Hm[i] === s
    ))
      return e(l);
  }));
}, df = /* @__PURE__ */ Xe({ patchProp: Tm }, cm);
let Rl, Fu = !1;
function ff() {
  return Rl || (Rl = Od(df));
}
function pf() {
  return Rl = Fu ? Rl : Td(df), Fu = !0, Rl;
}
const vf = ((...e) => {
  ff().render(...e);
}), Km = ((...e) => {
  pf().hydrate(...e);
}), Ys = ((...e) => {
  const t = ff().createApp(...e), { mount: n } = t;
  return t.mount = (o) => {
    const l = gf(o);
    if (!l) return;
    const s = t._component;
    !Ee(s) && !s.render && !s.template && (s.template = l.innerHTML), l.nodeType === 1 && (l.textContent = "");
    const i = n(l, !1, mf(l));
    return l instanceof Element && (l.removeAttribute("v-cloak"), l.setAttribute("data-v-app", "")), i;
  }, t;
}), hf = ((...e) => {
  const t = pf().createApp(...e), { mount: n } = t;
  return t.mount = (o) => {
    const l = gf(o);
    if (l)
      return n(l, !0, mf(l));
  }, t;
});
function mf(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function gf(e) {
  return nt(e) ? document.querySelector(e) : e;
}
let Mu = !1;
const Wm = () => {
  Mu || (Mu = !0, Bm(), mm());
};
/**
* vue v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
const zm = () => {
}, Gm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  BaseTransition: ld,
  BaseTransitionPropsValidators: fa,
  Comment: st,
  DeprecationTypes: rm,
  EffectScope: ta,
  ErrorCodes: Pv,
  ErrorTypeStrings: em,
  Fragment: fe,
  KeepAlive: Qv,
  ReactiveEffect: Il,
  Static: po,
  Suspense: Lh,
  Teleport: yi,
  Text: Gn,
  TrackOpTypes: xv,
  Transition: fm,
  TransitionGroup: af,
  TriggerOpTypes: kv,
  VueElement: Ti,
  assertNumber: Av,
  callWithAsyncErrorHandling: Zt,
  callWithErrorHandling: sl,
  camelize: dt,
  capitalize: Wl,
  cloneVNode: ln,
  compatUtils: im,
  compile: zm,
  computed: $,
  createApp: Ys,
  createBlock: G,
  createCommentVNode: le,
  createElementBlock: I,
  createElementVNode: V,
  createHydrationRenderer: Td,
  createPropsRestProxy: fh,
  createRenderer: Od,
  createSSRApp: hf,
  createSlots: xi,
  createStaticVNode: jd,
  createTextVNode: ve,
  createVNode: N,
  customRef: aa,
  defineAsyncComponent: id,
  defineComponent: ye,
  defineCustomElement: of,
  defineEmits: ih,
  defineExpose: rh,
  defineModel: ch,
  defineOptions: ah,
  defineProps: sh,
  defineSSRCustomElement: Pm,
  defineSlots: uh,
  devtools: tm,
  effect: Xp,
  effectScope: na,
  getCurrentInstance: Je,
  getCurrentScope: ko,
  getCurrentWatcher: Ev,
  getTransitionRawChildren: bi,
  guardReactiveProps: Mn,
  h: ft,
  handleError: So,
  hasInjectionContext: _h,
  hydrate: Km,
  hydrateOnIdle: Wv,
  hydrateOnInteraction: Xv,
  hydrateOnMediaQuery: Yv,
  hydrateOnVisible: Gv,
  initCustomFormatter: Zh,
  initDirectivesForSSR: Wm,
  inject: fn,
  isMemoSame: Gd,
  isProxy: mi,
  isReactive: dn,
  isReadonly: On,
  isRef: it,
  isRuntimeOnly: Yh,
  isShallow: Bt,
  isVNode: An,
  markRaw: Ms,
  mergeDefaults: md,
  mergeModels: Tt,
  mergeProps: ke,
  nextTick: ze,
  normalizeClass: lt,
  normalizeProps: In,
  normalizeStyle: Nt,
  onActivated: wi,
  onBeforeMount: va,
  onBeforeUnmount: Ot,
  onBeforeUpdate: il,
  onDeactivated: _i,
  onErrorCaptured: dd,
  onMounted: je,
  onRenderTracked: cd,
  onRenderTriggered: ud,
  onScopeDispose: Eo,
  onServerPrefetch: ad,
  onUnmounted: bt,
  onUpdated: pn,
  onWatcherCleanup: Wc,
  openBlock: C,
  popScopeId: Mv,
  provide: rl,
  proxyRefs: ra,
  pushScopeId: Fv,
  queuePostFlushCb: Ml,
  reactive: $n,
  readonly: Fs,
  ref: D,
  registerRuntimeCompiler: Gh,
  render: vf,
  renderList: Le,
  renderSlot: ae,
  resolveComponent: nh,
  resolveDirective: oh,
  resolveDynamicComponent: Yl,
  resolveFilter: sm,
  resolveTransitionHooks: Go,
  setBlockTracking: Nl,
  setDevtoolsHook: nm,
  setTransitionHooks: Tn,
  shallowReactive: ia,
  shallowReadonly: bn,
  shallowRef: at,
  ssrContextKey: Id,
  ssrUtils: lm,
  stop: Jp,
  toDisplayString: W,
  toHandlerKey: Bo,
  toHandlers: pd,
  toRaw: Fe,
  toRef: ua,
  toRefs: rn,
  toValue: tt,
  transformVNodeArgs: Uh,
  triggerRef: Hc,
  unref: m,
  useAttrs: Xl,
  useCssModule: $m,
  useCssVars: gm,
  useHost: lf,
  useId: zl,
  useModel: Ut,
  useSSRContext: $d,
  useShadowRoot: Im,
  useSlots: vd,
  useTemplateRef: Vv,
  useTransitionState: da,
  vModelCheckbox: ka,
  vModelDynamic: Sa,
  vModelRadio: Ea,
  vModelSelect: Wo,
  vModelText: yo,
  vShow: Dt,
  version: Yd,
  warn: Qh,
  watch: he,
  watchEffect: jt,
  watchPostEffect: ki,
  watchSyncEffect: Ca,
  withAsyncContext: ph,
  withCtx: R,
  withDefaults: dh,
  withDirectives: Et,
  withKeys: pt,
  withMemo: Oi,
  withModifiers: Ge,
  withScopeId: Dv
}, Symbol.toStringTag, { value: "Module" }));
function Mr(e) {
  return typeof e == "string" ? `'${e}'` : new Xm().serialize(e);
}
const Ym = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", cs = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[Ym.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function Zi(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let o = 0;
  for (let l = 0; l < n; l++) {
    const s = e.charCodeAt(l), i = t.charCodeAt(l);
    if (s === i) continue;
    const r = s < 128 && cs[s] ? cs[s] : s + 128, a = i < 128 && cs[i] ? cs[i] : i + 128;
    if (r !== a) return r < a ? -1 : 1;
    o === 0 && (o = s > i ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : o;
}
const Xm = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      Ga(this, t, /* @__PURE__ */ new Map());
    }
    compare(o, l) {
      const s = typeof o, i = typeof l;
      return s === "string" && i === "string" ? Zi(o, l) : s === "number" && i === "number" ? o - l : Zi(this.serialize(o, !0), this.serialize(l, !0));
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
      const s = o.constructor, i = s === Object || s === void 0 ? "" : s.name;
      if (i !== "" && globalThis[i] === s) return this.serializeBuiltInType(i, o);
      if ("toJSON" in o && typeof o.toJSON == "function") {
        const c = o.toJSON();
        return i + (c !== null && typeof c == "object" ? this.$object(c) : `(${this.serialize(c)})`);
      }
      const r = Object.keys(o).sort(Zi);
      let a = `${i}{`;
      for (let c = 0; c < r.length; c++) {
        const u = r[c];
        a += `${u}:${this.serialize(o[u])}`, c < r.length - 1 && (a += ",");
      }
      return a + "}";
    }
    serializeBuiltInType(o, l) {
      const s = this["$" + o];
      if (s) return s.call(this, l);
      if (typeof l.entries == "function") return this.serializeObjectEntries(o, l.entries());
      throw new Error(`Cannot serialize ${o}`);
    }
    serializeObjectEntries(o, l) {
      const s = Array.from(l).sort((r, a) => this.compare(r[0], a[0]));
      let i = `${o}{`;
      for (let r = 0; r < s.length; r++) {
        const [a, c] = s[r];
        i += `${this.serialize(a, !0)}:${this.serialize(c)}`, r < s.length - 1 && (i += ",");
      }
      return i + "}";
    }
    $object(o) {
      let l = gl(this, t).get(o);
      return l === void 0 && (gl(this, t).set(o, `#${gl(this, t).size}`), l = this.serializeObject(o), gl(this, t).set(o, l)), l;
    }
    $function(o) {
      const l = Function.prototype.toString.call(o);
      return l.slice(-15) === "[native code] }" ? `${o.name || ""}()[native]` : `${o.name}(${o.length})${l.replace(/\s*\n\s*/g, "")}`;
    }
    $Array(o) {
      let l = "[";
      for (let s = 0; s < o.length; s++)
        l += this.serialize(o[s]), s < o.length - 1 && (l += ",");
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
      return `Set${this.$Array(Array.from(o).sort((l, s) => this.compare(l, s)))}`;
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
function Yn(e, t) {
  return e === t || Mr(e) === Mr(t);
}
function Jm(e, t, n) {
  const o = e.findIndex((r) => Yn(r, t)), l = e.findIndex((r) => Yn(r, n));
  if (o === -1 || l === -1) return [];
  const [s, i] = [o, l].sort((r, a) => r - a);
  return e.slice(s, i + 1);
}
function Qi(e, t = Number.NEGATIVE_INFINITY, n = Number.POSITIVE_INFINITY) {
  return Math.min(n, Math.max(t, e));
}
const Zm = "2.13.1";
function Qm(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function eg(e, t) {
  return [(l) => {
    const s = fn(t, l);
    if (s || s === null) return s;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (l) => (rl(t, l), l)];
}
function tg(e, t, n) {
  const o = Symbol.for(`reka-ui@${e}:${Qm(t, n)}`);
  return eg(t, o);
}
function rt(e, t) {
  return tg(Zm, e, t);
}
function Oa(e) {
  return typeof e == "string" && !e.includes("-");
}
function no(e, t, n) {
  return !n && t !== "template" && Oa(t) ? e || void 0 : e;
}
const ng = [
  "button",
  "input",
  "select",
  "textarea",
  "fieldset",
  "option",
  "optgroup"
];
function yf(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && Oa(e) && e !== "template" && !ng.includes(e) ? "true" : void 0;
}
function et() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function Ta(e, t, n) {
  const o = n.originalEvent.target, l = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && o.addEventListener(e, t, { once: !0 }), o.dispatchEvent(l);
}
function og(e) {
  var n;
  if (typeof window > "u" || typeof e != "object" || e === null) return !1;
  const t = ((n = e.ownerDocument) == null ? void 0 : n.defaultView) ?? window;
  return e instanceof HTMLElement || e instanceof t.HTMLElement;
}
function vo(e) {
  return e == null;
}
function Hn(e, t) {
  return vo(e) ? !1 : Array.isArray(e) ? e.some((n) => Yn(n, t)) : Yn(e, t);
}
function Oo(e, t) {
  return ko() ? (Eo(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function Es() {
  const e = /* @__PURE__ */ new Set(), t = (s) => {
    e.delete(s);
  };
  return {
    on: (s) => {
      e.add(s);
      const i = () => t(s);
      return Oo(i), { off: i };
    },
    off: t,
    trigger: (...s) => Promise.all(Array.from(e).map((i) => i(...s))),
    clear: () => {
      e.clear();
    }
  };
}
// @__NO_SIDE_EFFECTS__
function lg(e) {
  let t = !1, n;
  const o = na(!0);
  return ((...l) => (t || (n = o.run(() => e(...l)), t = !0), n));
}
const vt = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const sg = (e) => typeof e < "u", ig = (e) => e != null, rg = Object.prototype.toString, ag = (e) => rg.call(e) === "[object Object]", ug = () => {
}, Du = /* @__PURE__ */ cg();
function cg() {
  var e, t, n;
  return vt && !!(!((e = window) === null || e === void 0 || (e = e.navigator) === null || e === void 0) && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) === null || t === void 0 || (t = t.navigator) === null || t === void 0 ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test((n = window) === null || n === void 0 ? void 0 : n.navigator.userAgent));
}
function Ss(e) {
  return Array.isArray(e) ? e : [e];
}
function dg(e) {
  return Je();
}
// @__NO_SIDE_EFFECTS__
function fg(e) {
  if (!vt) return e;
  let t = 0, n, o;
  const l = () => {
    t -= 1, o && t <= 0 && (o.stop(), n = void 0, o = void 0);
  };
  return ((...s) => (t += 1, o || (o = na(!0), n = o.run(() => e(...s))), Oo(l), n));
}
function bf(e, t = 1e4) {
  return aa((n, o) => {
    let l = tt(e), s;
    const i = () => setTimeout(() => {
      l = tt(e), o();
    }, tt(t));
    return Oo(() => {
      clearTimeout(s);
    }), {
      get() {
        return n(), l;
      },
      set(r) {
        l = r, o(), clearTimeout(s), s = i();
      }
    };
  });
}
function pg(e, t) {
  dg() && Ot(e, t);
}
function vg(e, t, n = {}) {
  const { immediate: o = !0, immediateCallback: l = !1 } = n, s = at(!1);
  let i;
  function r() {
    i && (clearTimeout(i), i = void 0);
  }
  function a() {
    s.value = !1, r();
  }
  function c(...u) {
    l && e(), r(), s.value = !0, i = setTimeout(() => {
      s.value = !1, i = void 0, e(...u);
    }, tt(t));
  }
  return o && (s.value = !0, vt && c()), Oo(a), {
    isPending: bn(s),
    start: c,
    stop: a
  };
}
function hg(e = 1e3, t = {}) {
  const { controls: n = !1, callback: o } = t, l = vg(o ?? ug, e, t), s = $(() => !l.isPending.value);
  return n ? {
    ready: s,
    ...l
  } : s;
}
function mg(e, t, n) {
  return he(e, t, {
    ...n,
    immediate: !0
  });
}
const al = vt ? window : void 0;
function Jt(e) {
  var t;
  const n = tt(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function bo(...e) {
  const t = (o, l, s, i) => (o.addEventListener(l, s, i), () => o.removeEventListener(l, s, i)), n = $(() => {
    const o = Ss(tt(e[0])).filter((l) => l != null);
    return o.every((l) => typeof l != "string") ? o : void 0;
  });
  return mg(() => {
    var o, l;
    return [
      (o = (l = n.value) === null || l === void 0 ? void 0 : l.map((s) => Jt(s))) !== null && o !== void 0 ? o : [al].filter((s) => s != null),
      Ss(tt(n.value ? e[1] : e[0])),
      Ss(m(n.value ? e[2] : e[1])),
      tt(n.value ? e[3] : e[2])
    ];
  }, ([o, l, s, i], r, a) => {
    if (!(o != null && o.length) || !(l != null && l.length) || !(s != null && s.length)) return;
    const c = ag(i) ? { ...i } : i, u = o.flatMap((d) => l.flatMap((h) => s.map((f) => t(d, h, f, c))));
    a(() => {
      u.forEach((d) => d());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function wf() {
  const e = at(!1), t = Je();
  return t && je(() => {
    e.value = !0;
  }, t), e;
}
// @__NO_SIDE_EFFECTS__
function _f(e) {
  const t = /* @__PURE__ */ wf();
  return $(() => (t.value, !!e()));
}
function gg(e, t, n = {}) {
  const { window: o = al, ...l } = n;
  let s;
  const i = /* @__PURE__ */ _f(() => o && "MutationObserver" in o), r = () => {
    s && (s.disconnect(), s = void 0);
  }, a = he($(() => {
    const d = Ss(tt(e)).map(Jt).filter(ig);
    return new Set(d);
  }), (d) => {
    r(), i.value && d.size && (s = new MutationObserver(t), d.forEach((h) => s.observe(h, l)));
  }, {
    immediate: !0,
    flush: "post"
  }), c = () => s == null ? void 0 : s.takeRecords(), u = () => {
    a(), r();
  };
  return Oo(u), {
    isSupported: i,
    stop: u,
    takeRecords: c
  };
}
function yg(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function Cf(...e) {
  let t, n, o = {};
  e.length === 3 ? (t = e[0], n = e[1], o = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], o = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const { target: l = al, eventName: s = "keydown", passive: i = !1, dedupe: r = !1 } = o, a = yg(t);
  return bo(l, s, (u) => {
    u.repeat && tt(r) || a(u) && n(u);
  }, i);
}
function bg(e, t = {}) {
  const { immediate: n = !0, fpsLimit: o = null, window: l = al, once: s = !1 } = t, i = at(!1), r = $(() => {
    const f = tt(o);
    return f ? 1e3 / f : null;
  });
  let a = 0, c = null;
  function u(f) {
    if (!i.value || !l) return;
    a || (a = f);
    const p = f - a;
    if (r.value && p < r.value) {
      c = l.requestAnimationFrame(u);
      return;
    }
    if (a = f, e({
      delta: p,
      timestamp: f
    }), s) {
      i.value = !1, c = null;
      return;
    }
    c = l.requestAnimationFrame(u);
  }
  function d() {
    !i.value && l && (i.value = !0, a = 0, c = l.requestAnimationFrame(u));
  }
  function h() {
    i.value = !1, c != null && l && (l.cancelAnimationFrame(c), c = null);
  }
  return n && d(), Oo(h), {
    isActive: bn(i),
    pause: h,
    resume: d
  };
}
function wg(e) {
  return JSON.parse(JSON.stringify(e));
}
function _g(e, t, n = {}) {
  const { window: o = al, ...l } = n;
  let s;
  const i = /* @__PURE__ */ _f(() => o && "ResizeObserver" in o), r = () => {
    s && (s.disconnect(), s = void 0);
  }, a = he($(() => {
    const u = tt(e);
    return Array.isArray(u) ? u.map((d) => Jt(d)) : [Jt(u)];
  }), (u) => {
    if (r(), i.value && o) {
      s = new ResizeObserver(t);
      for (const d of u) d && s.observe(d, l);
    }
  }, {
    immediate: !0,
    flush: "post"
  }), c = () => {
    r(), a();
  };
  return Oo(c), {
    isSupported: i,
    stop: c
  };
}
// @__NO_SIDE_EFFECTS__
function vn(e, t, n, o = {}) {
  var l, s;
  const { clone: i = !1, passive: r = !1, eventName: a, deep: c = !1, defaultValue: u, shouldEmit: d } = o, h = Je(), f = n || (h == null ? void 0 : h.emit) || (h == null || (l = h.$emit) === null || l === void 0 ? void 0 : l.bind(h)) || (h == null || (s = h.proxy) === null || s === void 0 || (s = s.$emit) === null || s === void 0 ? void 0 : s.bind(h == null ? void 0 : h.proxy));
  let p = a;
  t || (t = "modelValue"), p = p || `update:${t.toString()}`;
  const y = (b) => i ? typeof i == "function" ? i(b) : wg(b) : b, w = () => sg(e[t]) ? y(e[t]) : u, _ = (b) => {
    d ? d(b) && f(p, b) : f(p, b);
  };
  if (r) {
    const b = D(w());
    let v = !1;
    return he(() => e[t], (g) => {
      v || (v = !0, b.value = y(g), ze(() => v = !1));
    }), he(b, (g) => {
      !v && (g !== e[t] || c) && _(g);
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
function Aa(e) {
  return e ? e.flatMap((t) => t.type === fe ? Aa(t.children) : [t]) : [];
}
const Cg = /* @__PURE__ */ Object.freeze({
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
}), xg = /\{(\w+)\}/g;
function kg(e, t, n = {}) {
  return typeof t == "function" ? t(n) : t.replace(xg, (o, l) => l in n ? String(n[l]) : o);
}
const Eg = (e, ...t) => kg(e, Cg[e], t[0]), [ul, gk] = /* @__PURE__ */ rt("ConfigProvider"), Xs = /* @__PURE__ */ new WeakMap();
function xf(e, t) {
  let n = Xs.get(e);
  n || (n = {
    owners: /* @__PURE__ */ new Set(),
    original: e.body.style.pointerEvents
  }, Xs.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function kf(e, t) {
  const n = Xs.get(e);
  n != null && n.owners.delete(t) && n.owners.size === 0 && (Xs.delete(e), e.body.style.pointerEvents = n.original);
}
const Lu = Symbol("useBodyScrollLock"), Sg = /* @__PURE__ */ fg(() => {
  const e = D(/* @__PURE__ */ new Map()), t = D();
  let n, o, l = 0;
  const s = $(() => {
    for (const u of e.value.values()) if (u) return !0;
    return !1;
  }), i = ul({ scrollBody: D(!0) });
  let r = null;
  const a = () => {
    if (n && (document.body.style.paddingRight = n.paddingRight, document.body.style.marginRight = n.marginRight, n = void 0), kf(document, Lu), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", o !== void 0) {
      const { style: u } = document.documentElement;
      u.removeProperty("overflow");
      for (const { property: d, value: h, priority: f } of o) u.setProperty(d, h, f);
      o = void 0;
    }
    Du && (r == null || r()), t.value = void 0;
  }, c = (u) => {
    if (document.body.style.overflow = "hidden", u && o === void 0) {
      const { style: d } = document.documentElement;
      o = Og(d), d.overflow = "hidden";
    }
  };
  return he(s, (u, d) => {
    var y;
    if (!vt) return;
    if (l++, !u) {
      d && a();
      return;
    }
    const h = l;
    t.value === void 0 && (t.value = document.body.style.overflow);
    const f = window.innerWidth - document.documentElement.clientWidth, p = qu(document.documentElement) || qu(document.body);
    if (f > 0) {
      const { style: w } = document.body;
      n ?? (n = {
        paddingRight: w.paddingRight,
        marginRight: w.marginRight
      });
      const _ = (y = i.scrollBody) == null ? void 0 : y.value;
      if (_) {
        const b = typeof _ == "object" ? _ : {}, { padding: v = b.margin !== !0, margin: g = !1 } = b, E = getComputedStyle(document.body), S = (x, T) => x === !0 ? `${(Number.parseFloat(T) || 0) + f}px` : typeof x == "number" ? `${x}px` : String(x), O = v === !1 ? void 0 : S(v, E.paddingRight), A = g === !1 ? void 0 : S(g, E.marginRight);
        O !== void 0 && (w.paddingRight = O), A !== void 0 && (w.marginRight = A);
      }
      document.documentElement.style.setProperty("--scrollbar-width", `${f}px`), c(p);
    }
    if (Du) {
      let w;
      const _ = bo(document, [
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
      }, { passive: !0 }), b = bo(document, "touchmove", (v) => {
        const g = v.touches[0];
        w && v.touches.length === 1 && g.identifier === w.identifier && Math.hypot(g.clientX - w.x, g.clientY - w.y) <= 0.01 || (w = void 0, Ag(v));
      }, { passive: !1 });
      r = () => {
        _(), b();
      };
    }
    ze(() => {
      !s.value || h !== l || (xf(document, Lu), c(p));
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function Pa(e) {
  const t = Math.random().toString(36).substring(2, 7), n = Sg();
  n.value.set(t, e ?? !1);
  const o = $({
    get: () => n.value.get(t) ?? !1,
    set: (l) => n.value.set(t, l)
  });
  return pg(() => {
    n.value.delete(t);
  }), o;
}
function Og(e) {
  const t = (o) => ({
    property: o,
    value: e.getPropertyValue(o),
    priority: e.getPropertyPriority(o)
  }), n = [t("overflow-x"), t("overflow-y")].filter(({ value: o }) => o);
  return n.length ? n : [t("overflow")].filter(({ value: o }) => o);
}
const Tg = /\bsize\b/;
function qu(e) {
  const { contain: t, containerType: n, contentVisibility: o } = getComputedStyle(e);
  return !!t && t !== "none" || Tg.test(n ?? "") || !!o && o !== "visible";
}
function Ef(e) {
  const t = window.getComputedStyle(e);
  if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
  {
    const n = e.parentNode;
    return !(n instanceof Element) || n.tagName === "BODY" ? !1 : Ef(n);
  }
}
function Ag(e) {
  const t = e || window.event, n = t.target;
  return n instanceof Element && Ef(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
const Pg = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, Rg = /android/i;
function Ig() {
  return typeof navigator < "u" && Rg.test(navigator.userAgent);
}
function Sf(e) {
  const t = D(!1), n = D(!0), o = D(!1), l = $(() => t.value && n.value);
  function s() {
    t.value = !0, n.value = !0, o.value = !1;
  }
  function i(a) {
    a.data && (Pg.test(a.data) ? (n.value = !0, o.value = !0) : Ig() && !o.value && (n.value = !1));
  }
  function r(a) {
    ze(() => {
      t.value = !1, e == null || e(a);
    });
  }
  return {
    isComposing: t,
    shouldDeferInput: l,
    handleCompositionStart: s,
    handleCompositionUpdate: i,
    handleCompositionEnd: r
  };
}
function Ra(e) {
  const t = ul({ dir: D("ltr") });
  return $(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function Ai(e) {
  const t = Je(), n = t == null ? void 0 : t.type.emits, o = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((l) => {
    o[Bo(dt(l))] = (...s) => e(l, ...s);
  }), o;
}
const Vu = /^[\x20-\x7E]*$/, Dr = new RegExp("\\p{M}", "gu"), $g = /[\p{P}\s]/u, Fg = new RegExp("\\p{Decimal_Number}{2}", "u");
function Nu(e, t) {
  if (t != null && t.ignorePunctuation && $g.test(e) || t != null && t.numeric && Fg.test(e)) return !0;
  if (Vu.test(e)) return !1;
  const n = e.normalize("NFD").replace(Dr, "");
  return n.length !== e.length || !Vu.test(n);
}
function Mg(e) {
  const t = $(() => m(e)), n = $(() => new Intl.Collator("en", {
    usage: "search",
    ...t.value
  })), o = $(() => {
    var r;
    const s = n.value.compare;
    if (((r = t.value) == null ? void 0 : r.usage) !== "sort") return s;
    const i = new Intl.Collator("en", {
      ...t.value,
      usage: "search"
    }).compare;
    return (a, c) => {
      const u = s(a, c);
      return u === 0 ? 0 : i(a, c) || u;
    };
  });
  function l(s, i, r) {
    if (i.length === 0) return !0;
    s = s.normalize("NFC"), i = i.normalize("NFC");
    const a = n.value.compare;
    if (s[r](i)) return !0;
    if (!s.length) return !1;
    const c = Math.min(s.length, i.length), u = s.length - c, d = r === "endsWith" ? u : 0, h = r === "startsWith" ? 0 : u;
    for (let b = d; b <= h; b++) if (a(s.slice(b, b + c), i) === 0) return !0;
    const f = t.value;
    if (!Nu(s, f) && !Nu(i, f)) return !1;
    const p = [0];
    for (const b of s) p.push(p.at(-1) + b.length);
    const y = o.value, w = r === "startsWith" ? 1 : p.length - 1, _ = r !== "startsWith" && s.search(Dr) < 0 && i.search(Dr) < 0;
    for (let b = 0; b < w; b++) {
      const v = p[b], g = s.slice(v, p[b + 1]);
      if (_ && b + 1 < w && a(g, "") === 0) {
        if (r === "includes" && a(g, i) === 0) return !0;
        continue;
      }
      const E = y(s.slice(v), i);
      if (E === 0) return !0;
      if (r === "endsWith" || b + 2 === p.length) continue;
      const S = y(g, i);
      if (S === 0) return !0;
      if (S > 0 || E < 0) continue;
      let O = b + 2, A = p.length - 2;
      for (; O <= A; ) {
        const x = Math.floor((O + A) / 2), T = y(s.slice(v, p[x]), i);
        if (T === 0) return !0;
        T < 0 ? O = x + 1 : A = x - 1;
      }
    }
    return !1;
  }
  return {
    startsWith: (s, i) => l(s, i, "startsWith"),
    endsWith: (s, i) => l(s, i, "endsWith"),
    contains: (s, i) => l(s, i, "includes")
  };
}
let er = 0;
function Dg(e = !0) {
  jt((t) => {
    if (!vt || !tt(e)) return;
    const n = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", n[0] ?? Js()), document.body.insertAdjacentElement("beforeend", n[1] ?? Js()), er++, t(() => {
      er === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((o) => o.remove()), er--;
    });
  });
}
function Js(e = "data-reka-focus-guard") {
  const t = document.createElement("span");
  return t.setAttribute(e, ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
function Ia(e) {
  return $(() => {
    var t;
    return tt(e) ? !!((t = Jt(e)) != null && t.closest("form")) : !0;
  });
}
function Of(e, t) {
  if (!t.default) return null;
  const n = Aa(t.default()), o = n.findIndex((a) => a.type !== st);
  if (o === -1) return n;
  const l = n[o], s = l.props ? ke(e, l.props) : e;
  s !== e && delete s.ref;
  const i = ln({
    ...l,
    props: {}
  }, s);
  i.props.disabled === !1 && Oa(i.type) && (i.props.disabled = void 0);
  const r = yf(i.type, i.props);
  return r && (i.props["aria-disabled"] = r), n.length === 1 ? i : (n[o] = i, n);
}
const Bu = /* @__PURE__ */ ye({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup() {
    const { attrs: e, slots: t } = Je();
    return () => Of(e, t);
  }
}), Lg = [
  "area",
  "img",
  "input"
];
function Lr(e) {
  return !!e && typeof e == "object" && (!!e.template || Lr(e.extends) || Array.isArray(e.mixins) && e.mixins.some(Lr));
}
function qg(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : Lr(t);
}
const Vg = /^[a-z][\w.-]*$/i, Ng = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, Bg = /[_.]/;
function jg(e) {
  return !Vg.test(e) || Ng.test(e) ? !1 : e.includes("-") || !Bg.test(e);
}
function Ug(e) {
  return typeof e == "string" ? !jg(e) : qg(e);
}
const Pe = /* @__PURE__ */ ye({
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
      if (o.asChild || l === "template") return Of(t, n);
      if (typeof l == "string" && Lg.includes(l)) return ft(l, t);
      const i = Ug(l) ? "div" : l, r = yf(i, t);
      return ft(i, r ? {
        ...t,
        "aria-disabled": r
      } : t, { default: n.default });
    };
  }
});
function $a(e) {
  var t;
  if (e && "$el" in e && ["#text", "#comment"].includes((t = e.$el) == null ? void 0 : t.nodeName)) {
    let n = e.$.subTree;
    for (; n.component; ) n = n.component.subTree;
    const o = e.$el.nextElementSibling;
    return n.anchor && o && o.compareDocumentPosition(n.anchor) & 4 ? o : void 0;
  }
  return Jt(e);
}
function to() {
  const e = D(), t = $(() => $a(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function Ie() {
  const e = Je(), t = D(), n = $(() => i());
  function o() {
    var p;
    s((p = t.value) == null ? void 0 : p.$), n.value !== i() && Hc(t);
  }
  pn(o);
  let l;
  function s(p) {
    var y;
    for (; p; p = (y = p.subTree) == null ? void 0 : y.component)
      p.type === Pe && !p.props.asChild && p.props.as !== "template" || (l ?? (l = /* @__PURE__ */ new WeakSet()), l.has(p) || (l.add(p), pn(o, p)));
  }
  function i() {
    return $a(t.value);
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
    if (s(p.$), !(p instanceof Element) && !Object.hasOwn(p, "$el")) {
      const w = p.$.exposed;
      let _ = a;
      for (const b in w) {
        d.push(b), _ === a && (_ = Object.defineProperties({}, Object.getOwnPropertyDescriptors(a)));
        const v = Object.getOwnPropertyDescriptor(a, b);
        Object.defineProperty(_, b, {
          enumerable: !0,
          configurable: !0,
          get: () => {
            var S, O;
            const g = t.value, E = g instanceof Element || (S = g == null ? void 0 : g.$) == null ? void 0 : S.exposed;
            return E && b in E ? E[b] : (O = v == null ? void 0 : v.get) == null ? void 0 : O.call(v);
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
function Tf(e) {
  const t = Je(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((i, r) => {
    const a = (t == null ? void 0 : t.type.props[r]).default;
    return a !== void 0 && (i[r] = a), i;
  }, {}), o = [];
  let l;
  if (t) {
    const i = l = at(0);
    il(() => {
      let r = 0;
      for (const a in t.vnode.props) if (o[r++] !== a) {
        i.value++;
        return;
      }
      r !== o.length && i.value++;
    });
  }
  const s = ua(e);
  return $(() => {
    l == null || l.value;
    const i = {}, r = (t == null ? void 0 : t.vnode.props) ?? {};
    return o.length = 0, Object.keys(r).forEach((a) => {
      o.push(a), i[dt(a)] = r[a];
    }), Object.keys({
      ...n,
      ...i
    }).reduce((a, c) => (s.value[c] !== void 0 && (a[c] = s.value[c]), a), {});
  });
}
function Hg(e, t) {
  const n = Tf(e), o = t ? Ai(t) : {};
  return $(() => ({
    ...n.value,
    ...o
  }));
}
function Af() {
  var t, n;
  const e = (n = (t = Je()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const tr = Symbol.for("reka-ui:agent"), kn = globalThis[tr] || (globalThis[tr] = {});
function cl(e, t, n, o, l) {
  var s;
  (s = kn.root) == null || s.call(kn, e, t, n, o, l);
}
function Pf(e, t, n, o) {
  var l;
  (l = kn.item) == null || l.call(kn, e, t, n, o);
}
var Kg = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, Ro = /* @__PURE__ */ new WeakMap(), ds = /* @__PURE__ */ new WeakMap(), fs = {}, nr = 0, Rf = function(e) {
  return e && (e.host || Rf(e.parentNode));
}, Wg = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var o = Rf(n);
    return o && e.contains(o) ? o : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, zg = function(e, t, n, o) {
  var l = Wg(t, Array.isArray(e) ? e : [e]);
  fs[n] || (fs[n] = /* @__PURE__ */ new WeakMap());
  var s = fs[n], i = [], r = /* @__PURE__ */ new Set(), a = new Set(l), c = function(d) {
    !d || r.has(d) || (r.add(d), c(d.parentNode));
  };
  l.forEach(c);
  var u = function(d) {
    !d || a.has(d) || Array.prototype.forEach.call(d.children, function(h) {
      if (r.has(h))
        u(h);
      else
        try {
          var f = h.getAttribute(o), p = f !== null && f !== "false", y = (Ro.get(h) || 0) + 1, w = (s.get(h) || 0) + 1;
          Ro.set(h, y), s.set(h, w), i.push(h), y === 1 && p && ds.set(h, !0), w === 1 && h.setAttribute(n, "true"), p || h.setAttribute(o, "true");
        } catch (_) {
          console.error("aria-hidden: cannot operate on ", h, _);
        }
    });
  };
  return u(t), r.clear(), nr++, function() {
    i.forEach(function(d) {
      var h = Ro.get(d) - 1, f = s.get(d) - 1;
      Ro.set(d, h), s.set(d, f), h || (ds.has(d) || d.removeAttribute(o), ds.delete(d)), f || d.removeAttribute(n);
    }), nr--, nr || (Ro = /* @__PURE__ */ new WeakMap(), Ro = /* @__PURE__ */ new WeakMap(), ds = /* @__PURE__ */ new WeakMap(), fs = {});
  };
}, Gg = function(e, t, n) {
  n === void 0 && (n = "data-aria-hidden");
  var o = Array.from(Array.isArray(e) ? e : [e]), l = Kg(e);
  return l ? (o.push.apply(o, Array.from(l.querySelectorAll("[aria-live], script"))), zg(o, l, n, "aria-hidden")) : function() {
    return null;
  };
};
function Yg(e) {
  let t;
  function n() {
    t == null || t(), t = void 0;
  }
  he(() => Jt(e), async (o, l, s) => {
    var a;
    if (n(), !o) return;
    let i = !1;
    if (s(() => {
      i = !0;
    }), await ze(), await ze(), i) return;
    let r = !1;
    try {
      r = !!(o != null && o.closest("[popover]:not(:popover-open)"));
    } catch {
    }
    r || ((a = kn.hiding) == null || a.call(kn), t = Gg(o));
  }, { flush: "sync" }), Ot(n);
}
function Pn(e, t = "reka") {
  const n = ul({ useId: void 0 }), o = n.useId ? n.useId() : zl();
  return t ? `${t}-${o}` : o;
}
function Xg() {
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
const qr = /* @__PURE__ */ new WeakMap();
function Jg(e, t, n) {
  let o = qr.get(e);
  o || qr.set(e, o = {});
  let l = o[t];
  if (l) return l;
  if (l = o[t] = {
    claims: /* @__PURE__ */ new Map(),
    types: /* @__PURE__ */ new Set(),
    id: at()
  }, n) {
    const s = Object.getOwnPropertyDescriptor(e, t);
    let i = s == null ? void 0 : s.value;
    const r = s != null && s.get ? () => s.get.call(e) : () => i, { types: a, id: c } = l;
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !0,
      get() {
        const u = Je(), d = r();
        return u && a.has(u.type) ? d : c.value || d;
      },
      set: s != null && s.set ? (u) => {
        s.set.call(e, u);
      } : (u) => {
        i = u;
      }
    });
  }
  return l;
}
function ju(e) {
  const t = e.claims.values().next().value;
  e.id.value !== t && (e.id.value = t);
}
function If(e) {
  const t = e.attrs.id;
  return typeof t == "string" && t ? t : void 0;
}
function Uu(e) {
  return e.provides;
}
function Zg(e, t) {
  for (let n = e.parent; n; n = n.parent) {
    const o = Uu(n);
    if (!(n.parent && o === Uu(n.parent)) && Object.getOwnPropertySymbols(o).some((l) => o[l] === t))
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
function Qg(e, t) {
  var o;
  const n = Zg(e, t);
  !n || !n.update || ((o = n.proxy) == null || o.$forceUpdate(), El(n.subTree, (l) => {
    var s;
    l !== e && !l.isUnmounted && l.update && ((s = l.proxy) == null || s.$forceUpdate());
  }));
}
function $f(e) {
  var o, l;
  const t = (o = e.subTree) == null ? void 0 : o.el, n = t == null ? void 0 : t.id;
  return n && n !== ((l = e.subTree.props) == null ? void 0 : l.id) ? n : void 0;
}
function Hu(e, t, n, o, l, s) {
  var d;
  const i = !((d = qr.get(t)) != null && d[n]), r = Jg(t, n, o);
  r.types.add(e.type);
  const a = () => {
    const h = l && $f(e) || If(e);
    h ? r.claims.set(e, h) : r.claims.delete(e), ju(r);
  };
  a(), i && o && Qg(e, t);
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
    s ? je(h, e) : h(), pn(h, e);
  } else il(a, e);
  Ot(() => {
    c == null || c.disconnect(), r.claims.delete(e), ju(r);
  }, e);
}
function Ff(e, t, n = !0) {
  const o = Je();
  if (!o) return;
  const l = !!o.props.asChild;
  If(o) ? Hu(o, e, t, n, l, !0) : l && je(() => {
    $f(o) && Hu(o, e, t, n, !0, !1);
  });
}
function ey(e) {
  const t = D(), n = $(() => {
    var s;
    return ((s = t.value) == null ? void 0 : s.width) ?? 0;
  }), o = $(() => {
    var s;
    return ((s = t.value) == null ? void 0 : s.height) ?? 0;
  });
  let l;
  return je(() => {
    const s = Jt(e);
    s ? (t.value = {
      width: s.offsetWidth,
      height: s.offsetHeight
    }, l = new ResizeObserver((i) => {
      if (!Array.isArray(i) || !i.length) return;
      const r = i[0];
      let a, c;
      if ("borderBoxSize" in r) {
        const u = r.borderBoxSize, d = Array.isArray(u) ? u[0] : u;
        a = d.inlineSize, c = d.blockSize;
      } else
        a = s.offsetWidth, c = s.offsetHeight;
      t.value = {
        width: a,
        height: c
      };
    }), l.observe(s, { box: "border-box" })) : t.value = void 0;
  }), bt(() => {
    l == null || l.disconnect(), l = void 0;
  }), {
    width: n,
    height: o
  };
}
function ty(e, t) {
  const n = D(e);
  function o(s) {
    return t[n.value][s] ?? n.value;
  }
  return {
    state: n,
    dispatch: (s) => {
      n.value = o(s);
    }
  };
}
function Dn() {
  var e;
  return ((e = ul(null)) == null ? void 0 : e.translate) ?? Eg;
}
const Ku = /* @__PURE__ */ new WeakMap();
function Mf(e) {
  let t = Ku.get(e);
  return t || (t = D(0), Ku.set(e, t)), t;
}
function Df(e, t) {
  for (const n of t) {
    const o = D(e[n]);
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
function ny(e, t, n) {
  const o = Xl();
  let l = o.id;
  typeof l == "string" && l ? e.triggerId = l : e.triggerId, il(() => {
    o.id !== l && (l = o.id, typeof l == "string" && l && (e.triggerId = l));
  });
  const s = () => {
    var r;
    const i = (r = t.value) == null ? void 0 : r.id;
    i && i !== e.triggerId && (e.triggerId = i);
  };
  je(s), pn(s);
}
function Lf(e, t) {
  ny({
    get triggerId() {
      return e.contentId;
    },
    set triggerId(n) {
      e.contentId = n;
    }
  }, t), oy(e, t);
}
function oy(e, t) {
  he(t, (n) => {
    n != null && n.id && n.id !== e.contentId && (e.contentId = n.id);
  }, { flush: "post" });
}
function qf(e, t) {
  const n = Mf(e), o = Je();
  let l = !1;
  const s = (h) => {
    h !== l && (l = h, n.value += h ? 1 : -1);
  };
  let i = !1;
  const r = () => {
    const h = t.value;
    return !!h && (i ? h.isConnected : !!h.parentNode);
  };
  let a, c;
  const u = () => {
    var f;
    if (a ?? (a = new MutationObserver(() => {
      var p;
      r() ? !i && t.value.parentNode !== c && u() : (s(!1), i ? a.disconnect() : (p = o.proxy) == null || p.$forceUpdate());
    })), a.disconnect(), i) {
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
    s(r()), u();
  };
  va(() => {
    for (let h = o.parent; h && !i; h = h.parent) i = !!h.isDeactivated;
    s(!i);
  }), je(d), he(t, d, { flush: "post" }), wi(() => {
    i = !1, d();
  }), _i(() => {
    i = !0, d();
  }), Ot(() => {
    a == null || a.disconnect(), s(!1);
  });
}
function Vf(e, t = e) {
  const n = Mf(t);
  return $(() => n.value > 0 && e.contentId || void 0);
}
function ly(e) {
  var t, n;
  return ((t = e.value) == null ? void 0 : t.textValue) || ((n = e.ref.textContent) == null ? void 0 : n.trim()) || "";
}
function sy(e) {
  const t = bf("", 1e3), n = (s, i, r) => (t.value = t.value + s, ry(i, t.value, r, ly));
  return {
    search: t,
    handleTypeaheadSearch: (s, i) => {
      const r = n(s, i, i.find((a) => a.ref === et()));
      return r && r.ref.focus(), r == null ? void 0 : r.ref;
    },
    findTypeaheadMatch: n,
    resetTypeahead: () => {
      t.value = "";
    }
  };
}
function iy(e, t) {
  return e.map((n, o) => e[(t + o) % e.length]);
}
function ry(e, t, n, o = String) {
  const s = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1;
  let r = iy(e, Math.max(i, 0));
  s.length === 1 && (r = r.filter((u) => u !== n));
  const c = r.find((u) => o(u).toLowerCase().startsWith(s.toLowerCase()));
  return c !== n ? c : void 0;
}
function ay(e, t) {
  var b;
  const n = D(), o = D("none"), l = D(e), s = e.value ? "mounted" : "unmounted";
  let i;
  const r = ((b = t.value) == null ? void 0 : b.ownerDocument.defaultView) ?? al, { state: a, dispatch: c } = ty(s, {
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
      const E = new CustomEvent(v, {
        bubbles: !1,
        cancelable: !1
      });
      (g = t.value) == null || g.dispatchEvent(E);
    }
  };
  let d = !1;
  const h = () => {
    u("enter"), _l(t.value) === "none" && u("after-enter");
  };
  he(e, async (v, g) => {
    var S;
    const E = g !== v;
    if (await ze(), E) {
      d = !1;
      const O = o.value, A = _l(t.value);
      v ? (c("MOUNT"), t.value ? h() : d = !0) : A === "none" || A === "undefined" || ((S = n.value) == null ? void 0 : S.display) === "none" ? (c("UNMOUNT"), u("leave"), u("after-leave")) : g && O !== A ? (c("ANIMATION_OUT"), u("leave")) : (c("UNMOUNT"), u("after-leave"));
    }
  }, { immediate: !0 });
  const f = (v) => {
    if (v.target !== t.value) return;
    const g = _l(t.value), E = g.includes(CSS.escape(v.animationName)), S = a.value === "mounted" ? "enter" : "leave";
    if (E && (u(`after-${S}`), c("ANIMATION_END"), !l.value)) {
      const O = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", i = r == null ? void 0 : r.setTimeout(() => {
        var A;
        ((A = t.value) == null ? void 0 : A.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = O);
      });
    }
    g === "none" && c("ANIMATION_END");
  }, p = (v) => {
    v.target === t.value && (o.value = _l(t.value));
  }, y = he(t, (v, g, E) => {
    v ? (n.value = getComputedStyle(v), v.addEventListener("animationstart", p), v.addEventListener("animationcancel", f), v.addEventListener("animationend", f), E(() => {
      n.value = void 0, i !== void 0 && (r == null || r.clearTimeout(i)), v.removeEventListener("animationstart", p), v.removeEventListener("animationcancel", f), v.removeEventListener("animationend", f);
    }), d && (d = !1, h())) : c("ANIMATION_END");
  }, { immediate: !0 }), w = he(a, (v) => {
    o.value = v === "mounted" ? _l(t.value) : "none";
  });
  return bt(() => {
    y(), w(), i !== void 0 && (r == null || r.clearTimeout(i));
  }), { isPresent: $(() => ["mounted", "unmountSuspended"].includes(a.value)) };
}
function _l(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var dl = /* @__PURE__ */ ye({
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
    const { present: o, forceMount: l } = rn(e), s = D(), { isPresent: i } = ay(o, s);
    n({ present: i });
    let r = t.default({ present: i.value });
    r = Aa(r || []);
    const a = Je();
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
    return () => l.value || o.value || i.value ? ft(t.default({ present: i.value })[0], { ref: (u) => {
      const d = Jt(u);
      return d ? (typeof (d == null ? void 0 : d.hasAttribute) > "u" || (d != null && d.hasAttribute("data-reka-popper-content-wrapper") ? s.value = d.firstElementChild : s.value = d), d) : (s.value = void 0, d);
    } }) : null;
  }
});
function Nf(e) {
  const t = Object.keys(e), n = ko(), o = at(0);
  let l = !1;
  function s() {
    if (l = !0, !vt || n && !n.active) return;
    const i = () => he(t.map((r) => e[r]), () => {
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
      for (const r of t) i[r] = e[r]();
      return i;
    }
    o.value;
    for (const r of t) {
      let a = !1, c;
      Object.defineProperty(i, r, {
        enumerable: !0,
        configurable: !0,
        get() {
          return a || (a = !0, c = e[r](), l || s()), c;
        }
      });
    }
    return i;
  };
}
const [Ln, uy] = /* @__PURE__ */ rt("DialogRoot");
var cy = /* @__PURE__ */ ye({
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
    const n = e, l = /* @__PURE__ */ vn(n, "open", t, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), s = D(), i = D(), r = D(!1), { modal: a, unmountOnHide: c } = rn(n), u = Ln(null), d = D(0);
    let h;
    if (u) {
      const p = Symbol("nestedDialog");
      he([l, d], ([y, w]) => u.onNestedOpenChange(p, w + (y ? 1 : 0)), { immediate: !0 }), Ot(() => u.onNestedOpenChange(p, 0));
    }
    const f = uy(Df({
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
      triggerElement: s,
      contentElement: i,
      overlayPresent: r,
      nestedOpenDialogCount: d,
      onNestedOpenChange: (p, y) => {
        h ?? (h = /* @__PURE__ */ new Map()), y > 0 ? h.set(p, y) : h.delete(p);
        let w = 0;
        for (const _ of h.values()) w += _;
        d.value = w;
      }
    }, ["contentId"]));
    return cl("dialog", f, n), (p, y) => ae(p.$slots, "default", {
      open: m(l),
      close: () => l.value = !1
    });
  }
}), dy = cy, fy = /* @__PURE__ */ ye({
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
    Ie();
    const n = Ln();
    return (o, l) => (C(), G(m(Pe), ke(t, {
      type: e.as === "button" ? "button" : void 0,
      onClick: l[0] || (l[0] = (s) => m(n).onOpenChange(!1))
    }), {
      default: R(() => [ae(o.$slots, "default")]),
      _: 3
    }, 16, ["type"]));
  }
}), py = fy;
const vy = "kept", Io = (e) => e.arg === vy, Bf = (e) => ({
  ...e,
  transition: null
}), Wu = (e) => {
  var t;
  return (t = e.transition) != null && t.persisted ? e : Bf(e);
}, jf = {
  name: "show",
  beforeMount(e, t, n, o) {
    Io(t) && Dt.beforeMount(e, t, Wu(n), o);
  },
  mounted(e, t, n, o) {
    Io(t) && Dt.mounted(e, t, Wu(n), o);
  },
  updated(e, t, n, o) {
    var s;
    const l = ((s = o.dirs) == null ? void 0 : s.some((i) => i.dir === jf && Io(i))) ?? !1;
    Io(t) ? l ? Dt.updated(e, t, n, o) : Dt.beforeMount(e, t, Bf(n), null) : l && Dt.updated(e, {
      ...t,
      value: !0
    }, n, o);
  },
  beforeUnmount(e, t, n, o) {
    Io(t) && Dt.beforeUnmount(e, t, n, o);
  },
  getSSRProps(e) {
    return Io(e) && !e.value ? { style: { display: "none" } } : {};
  }
}, or = "focusScope.autoFocusOnMount", lr = "focusScope.autoFocusOnUnmount", zu = {
  bubbles: !1,
  cancelable: !0
}, Vr = /* @__PURE__ */ new WeakMap();
function Zo(e) {
  var l;
  const t = e == null ? void 0 : e.ownerDocument;
  if (!t) return !1;
  const n = Vr.get(e);
  for (let s = n == null ? void 0 : n.parent; s; s = s.parent) if (s.focusLeftAtUnmount !== void 0) return s.focusLeftAtUnmount;
  let o = t.activeElement;
  for (; (l = o == null ? void 0 : o.shadowRoot) != null && l.activeElement; ) o = o.shadowRoot.activeElement;
  if (!o || o === t.body || o === t.documentElement) return !1;
  for (let s = o; s; s = s.parentElement ?? s.getRootNode().host ?? null) {
    if (s === e) return !1;
    for (let i = Vr.get(s); i; i = i.parent) if (i === n) return !1;
  }
  return !0;
}
function Os(e, t) {
  let n = t;
  for (; n; ) {
    if (e.contains(n)) return !0;
    n = n.getRootNode().host ?? null;
  }
  return !1;
}
function Ts(e, { select: t = !1 } = {}) {
  const n = et();
  for (const o of e)
    if (Pt(o, { select: t }), et() !== n) return !0;
}
function Gu(e, t = Zs(e)) {
  const n = Br(t, e), o = Br([...t].reverse(), e);
  return [n, o];
}
function Zs(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (o) => {
    if (o.hasAttribute("inert")) return NodeFilter.FILTER_REJECT;
    const l = o.tagName === "INPUT" && o.type === "hidden";
    return hy(o) || o.hidden || l ? NodeFilter.FILTER_SKIP : o.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
  } });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return my(t, e).sort((o, l) => o.tabIndex === l.tabIndex ? 0 : o.tabIndex === 0 ? 1 : l.tabIndex === 0 ? -1 : o.tabIndex - l.tabIndex);
}
function hy(e) {
  return !!e.disabled || e.matches(":disabled");
}
function Qo(e) {
  return (e == null ? void 0 : e.tagName) === "INPUT" && e.type === "radio";
}
function Nr(e, t) {
  return Qo(e) && Qo(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function my(e, t) {
  const n = e.filter((l) => Qo(l) && l.checked && l.name !== "" && !Fa(l, { upTo: t }));
  if (!n.length) return e;
  const o = et();
  return e.filter((l) => !Qo(l) || l === o || n.includes(l) || !n.some((s) => Nr(s, l)));
}
function Uf(e, t) {
  let n = e.indexOf(t);
  n === -1 && (n = e.findIndex((l) => Nr(l, t)));
  const o = Qo(t) ? [t] : [];
  return e.filter((l, s) => !Qo(l) || l.name === "" ? s > n : Fa(l, {}) || !l.checked && o.some((i) => Nr(i, l)) ? !1 : (o.push(l), s > n));
}
function Br(e, t) {
  for (const n of e) if (!Fa(n, { upTo: t })) return n;
}
function Fa(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function gy(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function Pt(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = et();
    e.focus({ preventScroll: !0 }), e !== n && gy(e) && t && e.select();
  }
}
const Vt = /* @__PURE__ */ $n({
  layersRoot: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), yy = "dismissableLayer.pointerDownOutside", by = "dismissableLayer.focusOutside";
function wy(e) {
  var n;
  if (typeof e != "object" || e === null) return !1;
  const t = (n = e.ownerDocument) == null ? void 0 : n.defaultView;
  return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function Hf(e, t) {
  if (!wy(t)) return !1;
  if (e.contains(t)) return !0;
  const n = t.closest("[data-dismissable-layer]"), o = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]");
  if (o != null && o.hasAttribute("data-editable-root") && (n != null && n.hasAttribute("data-editable-root")) && ![...Vt.layersRoot].some((i) => i.contains(t) && !i.contains(e)))
    return !1;
  const l = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (o === n || l.indexOf(o) < l.indexOf(n)));
}
function _y(e, t, n = !0, o = () => !0) {
  const l = D(!1), s = D(() => {
  }), i = /* @__PURE__ */ new WeakMap();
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
  return jt((h) => {
    var b;
    if (!vt || !tt(n)) return;
    const f = ((b = t == null ? void 0 : t.value) == null ? void 0 : b.ownerDocument) ?? globalThis.document, p = () => u(), y = (v) => {
      r && u(), i.set(v, o());
    }, w = async (v) => {
      const g = v.target;
      if (!(!(t != null && t.value) || !g)) {
        if (!(i.get(v) ?? o())) {
          f.removeEventListener("click", s.value), l.value = !1;
          return;
        }
        if (Hf(t.value, g)) {
          f.removeEventListener("click", s.value), l.value = !1;
          return;
        }
        if (v.target && !l.value) {
          let O = function() {
            Ta(yy, e, S);
          };
          var E = O;
          const S = { originalEvent: v };
          if (v.pointerType === "touch") {
            f.removeEventListener("click", s.value), s.value = () => {
              O(), u();
            }, f.addEventListener("click", s.value, { once: !0 }), r = !0, c();
            let A;
            const x = () => {
              window.clearTimeout(A), A = window.setTimeout(u);
            };
            f.addEventListener("click", x, !0), c = () => {
              window.clearTimeout(A), f.removeEventListener("click", x, !0), c = () => {
              };
            };
          } else O();
        } else f.removeEventListener("click", s.value);
        l.value = !1;
      }
    }, _ = window.setTimeout(() => {
      f.addEventListener("pointerdown", y, !0), f.addEventListener("pointerdown", w), f.addEventListener("pointercancel", p, !0);
    }, 0);
    h(() => {
      window.clearTimeout(_), f.removeEventListener("pointerdown", y, !0), f.removeEventListener("pointerdown", w), f.removeEventListener("pointercancel", p, !0), f.removeEventListener("click", s.value), r = !1, a = [], c();
    });
  }), {
    onPointerDownCapture: () => {
      tt(n) && (l.value = !0);
    },
    runAfterTouchPress: d
  };
}
function Cy(e, t, n = !0) {
  const o = D(!1);
  return jt((l) => {
    var r;
    if (!vt || !tt(n)) return;
    const s = ((r = t == null ? void 0 : t.value) == null ? void 0 : r.ownerDocument) ?? globalThis.document, i = async (a) => {
      if (!(t != null && t.value)) return;
      await ze(), await ze();
      const c = a.target;
      !t.value || !c || Hf(t.value, c) || a.target && !o.value && Ta(by, e, { originalEvent: a });
    };
    s.addEventListener("focusin", i), l(() => s.removeEventListener("focusin", i));
  }), {
    onFocusCapture: () => {
      tt(n) && (o.value = !0);
    },
    onBlurCapture: () => {
      tt(n) && (o.value = !1);
    }
  };
}
var xy = /* @__PURE__ */ ye({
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
    const n = e, o = t, l = $(() => n.present && !n.exiting), { forwardRef: s, currentElement: i } = Ie(), r = $(() => {
      var f;
      return ((f = i.value) == null ? void 0 : f.ownerDocument) ?? globalThis.document;
    }), a = $(() => [...Vt.layersRoot].filter((f) => f.ownerDocument === r.value)), c = $(() => [...Vt.layersWithOutsidePointerEventsDisabled].filter((f) => f.ownerDocument === r.value)), u = $(() => {
      let f = -1;
      return a.value.forEach((p, y) => {
        c.value.includes(p) && (f = y);
      }), !!i.value && a.value.indexOf(i.value) >= f;
    }), d = _y(async (f) => {
      const p = [...Vt.branches].some((y) => y == null ? void 0 : y.contains(f.target));
      !l.value || p || (o("pointerDownOutside", f), o("interactOutside", f), await ze(), f.defaultPrevented || o("dismiss"));
    }, i, () => l.value, () => u.value), h = Cy((f) => d.runAfterTouchPress(() => {
      const p = [...Vt.branches].some((y) => y == null ? void 0 : y.contains(f.target));
      !l.value || p || (o("focusOutside", f), o("interactOutside", f), f.defaultPrevented || o("dismiss"));
    }), i);
    return bo(i, "focus", h.onFocusCapture, { capture: !0 }), bo(i, "blur", h.onBlurCapture, { capture: !0 }), Cf("Escape", (f) => {
      !l.value || !i.value || a.value.at(-1) !== i.value || (o("escapeKeyDown", f), f.defaultPrevented || (f.preventDefault(), o("dismiss")));
    }, { target: () => {
      var f;
      return ((f = r.value) == null ? void 0 : f.defaultView) ?? globalThis.window;
    } }), he([
      i,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([f, p, y], w, _) => {
      if (!(!f || !y) && p) {
        const b = f.ownerDocument;
        xf(b, f), Vt.layersWithOutsidePointerEventsDisabled.add(f), _(() => {
          Vt.layersWithOutsidePointerEventsDisabled.delete(f), kf(b, f);
        });
      }
    }, { immediate: !0 }), he([i, l], ([f, p], y, w) => {
      !f || !p || (Vt.layersRoot.add(f), w(() => {
        Vt.layersRoot.delete(f);
      }));
    }, { immediate: !0 }), jt((f) => {
      f(() => {
        i.value && (Vt.layersRoot.delete(i.value), Vt.layersWithOutsidePointerEventsDisabled.delete(i.value));
      });
    }), (f, p) => (C(), G(m(Pe), {
      ref: m(s),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: Nt({ pointerEvents: c.value.length ? u.value ? "auto" : "none" : void 0 }),
      onPointerdownCapture: m(d).onPointerDownCapture
    }, {
      default: R(() => [ae(f.$slots, "default")]),
      _: 3
    }, 8, [
      "as-child",
      "as",
      "style",
      "onPointerdownCapture"
    ]));
  }
}), Kf = xy, ky = /* @__PURE__ */ ye({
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
    const t = e, { forwardRef: n, currentElement: o } = Ie();
    let l = null;
    return je(() => {
      l = o.value, l && Vt.branches.add(l);
    }), bt(() => {
      l && (Vt.branches.delete(l), l = null);
    }), (s, i) => (C(), G(m(Pe), ke({ ref: m(n) }, t), {
      default: R(() => [ae(s.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Ey = ky;
const Sy = /* @__PURE__ */ lg(() => D([]));
function Oy() {
  const e = Sy();
  return {
    add(t) {
      const n = e.value[0];
      t !== n && (n == null || n.pause()), e.value = Yu(e.value, t), e.value.unshift(t), t.resume();
    },
    remove(t) {
      var n;
      e.value = Yu(e.value, t), (n = e.value[0]) == null || n.resume();
    }
  };
}
function Yu(e, t) {
  const n = [...e], o = n.indexOf(t);
  return o !== -1 && n.splice(o, 1), n;
}
const Xu = Symbol("FocusScopeNode");
var Ty = /* @__PURE__ */ ye({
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
    const n = e, o = t, { currentRef: l, currentElement: s } = Ie(), i = D(null), r = Oy(), a = { parent: fn(Xu, void 0) };
    rl(Xu, a), he(s, (p) => {
      p && Vr.set(p, a);
    }, { immediate: !0 });
    let c;
    const u = /* @__PURE__ */ $n({
      paused: !1,
      pause() {
        this.paused = !0, c == null || c();
      },
      resume() {
        this.paused = !1, c == null || c(), d();
      }
    });
    function d() {
      const p = s.value, y = i.value;
      if (!n.trapped || u.paused || !p || y === null) return;
      const w = et();
      if (w && Os(p, w)) {
        i.value = w;
        return;
      }
      p.contains(y) || Pt(p);
    }
    jt((p) => {
      var L, z;
      if (!vt) return;
      const y = s.value;
      if (!n.trapped) return;
      const w = (y == null ? void 0 : y.ownerDocument) ?? document, _ = y ? y.getRootNode() : w;
      let b = [], v;
      function g() {
        b.forEach((Z) => Z.remove()), b = [];
      }
      function E() {
        const Z = et();
        u.paused || !y || b.length || (Z == null ? void 0 : Z.tagName) !== "IFRAME" || !Os(y, Z) || (i.value ?? (i.value = Z), b = [Js("data-reka-focus-scope-guard"), Js("data-reka-focus-scope-guard")], y.before(b[0]), y.after(b[1]));
      }
      c = () => u.paused ? g() : E();
      function S() {
        clearTimeout(v), v = setTimeout(E, 0);
      }
      function O(Z) {
        const J = Z.target, U = b.indexOf(J);
        if (g(), !(u.paused || !y))
          if (U !== -1 && n.loop) {
            const [B, M] = Gu(y);
            i.value = (U === 0 ? M : B) ?? i.value, Pt(i.value, { select: !0 });
          } else y.contains(J) ? i.value = J : Pt(i.value, { select: !0 });
      }
      function A(Z) {
        if (u.paused || !y) return;
        const J = Z.relatedTarget;
        J !== null && (y.contains(J) || Pt(i.value, { select: !0 }));
      }
      function x(Z) {
        Z.some((J) => J.removedNodes.length > 0) && d();
      }
      function T(Z) {
        if (u.paused || !y) return;
        const J = Z.composedPath()[0];
        Os(y, J) || Pt(i.value, { select: !0 });
      }
      _.addEventListener("focusin", O), _.addEventListener("focusout", A), _ !== w && w.addEventListener("focusin", T), (L = w.defaultView) == null || L.addEventListener("blur", S), ((z = et()) == null ? void 0 : z.tagName) === "IFRAME" && S();
      const j = new MutationObserver(x);
      y && j.observe(y, {
        childList: !0,
        subtree: !0
      }), p(() => {
        var Z;
        _.removeEventListener("focusin", O), _.removeEventListener("focusout", A), _ !== w && w.removeEventListener("focusin", T), (Z = w.defaultView) == null || Z.removeEventListener("blur", S), clearTimeout(v), c = void 0, g(), j.disconnect();
      });
    });
    function h(p, y) {
      const w = new CustomEvent(or, zu), _ = (b) => o("mountAutoFocus", b);
      p.addEventListener(or, _), p.dispatchEvent(w), p.removeEventListener(or, _), w.defaultPrevented || (Ts(Zs(p), { select: !0 }), et() === y && Pt(p));
    }
    jt(async (p) => {
      const y = s.value;
      let w = !1;
      if (p(() => {
        w = !0;
      }), await ze(), !y || w) return;
      n.present !== !1 && r.add(u);
      const _ = et();
      !y.contains(_) && n.present !== !1 && h(y, _), p(() => {
        const v = new CustomEvent(lr, zu), g = (E) => {
          o("unmountAutoFocus", E);
        };
        y.addEventListener(lr, g), a.focusLeftAtUnmount = Zo(y), y.dispatchEvent(v), y.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          !v.defaultPrevented && !Zo(y) && Pt(_ ?? document.body, { select: !0 }), y.removeEventListener(lr, g), r.remove(u), y.removeAttribute("data-focus-scope-unmounting"), a.focusLeftAtUnmount = void 0;
        }, 0);
      });
    }), he(() => n.present, async (p, y) => {
      if (!vt) return;
      if (p === !1 && y === !0) {
        r.remove(u);
        return;
      }
      if (p !== !0 || y !== !1) return;
      r.add(u), await ze();
      const w = s.value;
      if (!w) return;
      const _ = et();
      w.contains(_) || h(w, _);
    });
    function f(p) {
      if (!n.loop && !n.trapped || u.paused || p.defaultPrevented) return;
      const y = p.key === "Tab" && !p.altKey && !p.ctrlKey && !p.metaKey, w = et();
      if (y && w) {
        const _ = p.currentTarget, b = Zs(_), [v, g] = Gu(_, b);
        if (!(v && g))
          w === _ && p.preventDefault();
        else {
          const S = p.shiftKey ? [...b].reverse() : b;
          Br(Uf(S, w), _) || (p.preventDefault(), n.loop && Pt(p.shiftKey ? g : v, { select: !0 }));
        }
      }
    }
    return (p, y) => (C(), G(m(Pe), {
      ref_key: "currentRef",
      ref: l,
      tabindex: "-1",
      "as-child": e.asChild,
      as: e.as,
      onKeydown: f
    }, {
      default: R(() => [ae(p.$slots, "default")]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), Wf = Ty;
function Ay(e) {
  return e ? "open" : "closed";
}
const zf = /* @__PURE__ */ new WeakMap(), Py = /* @__PURE__ */ new WeakSet();
function Ry(e, t) {
  if (Py.delete(e)) return;
  const n = et();
  n && t && Os(t, n) || zf.set(e, n && n !== n.ownerDocument.body ? n : null);
}
function Gf(e) {
  return zf.get(e) ?? void 0;
}
function Qs(e) {
  return [Gf(e), e.triggerElement.value].find((t) => t == null ? void 0 : t.isConnected);
}
var Iy = /* @__PURE__ */ ye({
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
    const n = e, o = t, l = Ln(), { forwardRef: s, currentElement: i } = Ie();
    return Lf(l, i), qf(l, i), l.titleId || (l.titleId = Pn(void 0, "reka-dialog-title")), l.descriptionId || (l.descriptionId = Pn(void 0, "reka-dialog-description")), je(() => {
      l.contentElement = i;
    }), he(l.open, (r) => {
      r && vt && Ry(l, i.value);
    }, {
      immediate: !0,
      flush: "sync"
    }), bt(() => {
      l.contentElement === i && (l.contentElement = at());
    }), (r, a) => (C(), G(m(Wf), {
      "as-child": "",
      loop: "",
      trapped: n.trapFocus,
      present: n.present,
      onMountAutoFocus: a[5] || (a[5] = (c) => o("openAutoFocus", c)),
      onUnmountAutoFocus: a[6] || (a[6] = (c) => o("closeAutoFocus", c))
    }, {
      default: R(() => [N(m(Kf), ke({
        id: m(l).contentId,
        ref: m(s),
        as: e.as,
        "as-child": e.asChild,
        present: m(l).open.value && n.present,
        "disable-outside-pointer-events": e.disableOutsidePointerEvents,
        role: "dialog",
        "aria-describedby": m(l).descriptionId,
        "aria-labelledby": m(l).titleId,
        "data-state": m(Ay)(m(l).open.value),
        "data-nested-dialog-open": m(l).nestedOpenDialogCount.value > 0 ? "" : void 0,
        style: { "--nested-dialogs": m(l).nestedOpenDialogCount.value }
      }, r.$attrs, {
        onDismiss: a[0] || (a[0] = (c) => m(l).onOpenChange(!1)),
        onEscapeKeyDown: a[1] || (a[1] = (c) => o("escapeKeyDown", c)),
        onFocusOutside: a[2] || (a[2] = (c) => o("focusOutside", c)),
        onInteractOutside: a[3] || (a[3] = (c) => o("interactOutside", c)),
        onPointerDownOutside: a[4] || (a[4] = (c) => o("pointerDownOutside", c))
      }), {
        default: R(() => [ae(r.$slots, "default")]),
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
}), Yf = Iy, $y = /* @__PURE__ */ ye({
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
    const n = e, o = t, l = Ln(), s = Pa(!1);
    he([
      () => n.present,
      l.overlayPresent,
      l.open
    ], ([d, h, f]) => {
      d ? h ? s.value = !0 : f && (s.value = !1) : s.value = !1;
    }, {
      immediate: !0,
      flush: "post"
    });
    const i = Ai(o), { forwardRef: r, currentElement: a } = Ie(), c = $(() => l.open.value && n.present ? a.value : void 0);
    Yg(c);
    const u = $(() => {
      const { present: d, ...h } = n;
      return h;
    });
    return he(() => n.present, (d, h) => {
      !d && h && !Zo(l.contentElement.value ?? null) && Pt(Qs(l));
    }), (d, h) => (C(), G(Yf, ke({
      ...u.value,
      ...m(i)
    }, {
      ref: m(r),
      present: e.present,
      "trap-focus": m(l).open.value,
      "disable-outside-pointer-events": n.disableOutsidePointerEvents,
      onCloseAutoFocus: h[0] || (h[0] = (f) => {
        f.defaultPrevented || (f.preventDefault(), m(Zo)(f.target) || m(Pt)(m(Qs)(m(l))));
      }),
      onPointerDownOutside: h[1] || (h[1] = (f) => {
        const p = f.detail.originalEvent, y = p.button === 0 && p.ctrlKey === !0;
        (p.button === 2 || y) && f.preventDefault();
      }),
      onFocusOutside: h[2] || (h[2] = (f) => {
        f.preventDefault();
      })
    }), {
      default: R(() => [ae(d.$slots, "default")]),
      _: 3
    }, 16, [
      "present",
      "trap-focus",
      "disable-outside-pointer-events"
    ]));
  }
}), Fy = $y, My = /* @__PURE__ */ ye({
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
    const n = e, l = Ai(t);
    Ie();
    const s = Ln(), i = D(!1), r = D(!1), a = $(() => {
      const { present: c, ...u } = n;
      return u;
    });
    return he(() => n.present, (c, u) => {
      !c && u && (!i.value && !Zo(s.contentElement.value ?? null) && Pt(Qs(s)), i.value = !1, r.value = !1);
    }), (c, u) => (C(), G(Yf, ke({
      ...a.value,
      ...m(l)
    }, {
      present: e.present,
      "trap-focus": !1,
      "disable-outside-pointer-events": !1,
      onCloseAutoFocus: u[0] || (u[0] = (d) => {
        d.defaultPrevented || (!i.value && !m(Zo)(d.target) && m(Pt)(m(Qs)(m(s))), d.preventDefault()), i.value = !1, r.value = !1;
      }),
      onInteractOutside: u[1] || (u[1] = (d) => {
        d.defaultPrevented || (i.value = !0, d.detail.originalEvent.type === "pointerdown" && (r.value = !0));
        const h = d.target;
        [m(s).triggerElement.value, m(Gf)(m(s))].some((p) => p == null ? void 0 : p.contains(h)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && r.value && d.preventDefault();
      })
    }), {
      default: R(() => [ae(c.$slots, "default")]),
      _: 3
    }, 16, ["present"]));
  }
}), Dy = My, Ly = /* @__PURE__ */ ye({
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
    const n = e, o = t, l = Ln(), s = Ai(o), { forwardRef: i } = Ie(), r = $(() => n.forceMount || !l.unmountOnHide.value), a = $(() => !n.forceMount && !l.unmountOnHide.value), c = $(() => a.value ? "kept" : null), u = $(() => l.modal.value ? Fy : Dy);
    return (d, h) => (C(), G(m(dl), {
      present: m(l).open.value,
      "force-mount": r.value
    }, {
      default: R(({ present: f }) => [Et((C(), G(Yl(u.value), ke({
        ref: m(i),
        present: r.value ? f : !0
      }, {
        ...n,
        ...m(s),
        ...d.$attrs
      }), {
        default: R(() => [ae(d.$slots, "default")]),
        _: 3
      }, 16, ["present"])), [[
        m(jf),
        a.value ? f : !0,
        c.value
      ]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), qy = Ly, Vy = /* @__PURE__ */ ye({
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
    const t = e, n = Ln(), o = Pa(t.present);
    return he(() => t.present, (l) => o.value = l), he(() => t.present || n.open.value, (l) => n.overlayPresent.value = l, { immediate: !0 }), Ot(() => n.overlayPresent.value = !1), Ie(), (l, s) => (C(), G(m(Pe), {
      as: e.as,
      "as-child": e.asChild,
      "data-state": m(n).open.value ? "open" : "closed",
      style: { "pointer-events": "auto" },
      onPointerdown: s[0] || (s[0] = Ge(() => {
      }, [
        "left",
        "self",
        "prevent"
      ]))
    }, {
      default: R(() => [ae(l.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-state"
    ]));
  }
}), Ny = Vy, By = /* @__PURE__ */ ye({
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
    const t = e, n = Ln(), { forwardRef: o } = Ie(), l = $(() => t.forceMount || !n.unmountOnHide.value);
    return (s, i) => {
      var r;
      return (r = m(n)) != null && r.modal.value ? (C(), G(m(dl), {
        key: 0,
        present: m(n).open.value,
        "force-mount": l.value
      }, {
        default: R(({ present: a }) => [Et(N(Ny, ke(s.$attrs, {
          ref: m(o),
          as: e.as,
          "as-child": e.asChild,
          present: l.value ? a : !0
        }), {
          default: R(() => [ae(s.$slots, "default")]),
          _: 3
        }, 16, [
          "as",
          "as-child",
          "present"
        ]), [[Dt, e.forceMount || m(n).unmountOnHide.value || a]])]),
        _: 3
      }, 8, ["present", "force-mount"])) : le("v-if", !0);
    };
  }
}), jy = By, Uy = /* @__PURE__ */ ye({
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
    const t = e, n = ul({}), o = $(() => {
      var s;
      return t.to ?? ((s = n.teleportTo) == null ? void 0 : s.value) ?? "body";
    }), l = /* @__PURE__ */ wf();
    return cl("portal", t, t), (s, i) => m(l) || e.forceMount ? (C(), G(yi, {
      key: 0,
      to: o.value,
      disabled: e.disabled,
      defer: e.defer
    }, [ae(s.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : le("v-if", !0);
  }
}), Xf = Uy, Hy = /* @__PURE__ */ ye({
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
    return (n, o) => (C(), G(m(Xf), In(Mn(t)), {
      default: R(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Ky = Hy, Wy = /* @__PURE__ */ ye({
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
    const t = e, n = Ln();
    return Ff(n, "titleId"), Ie(), (o, l) => (C(), G(m(Pe), ke(t, { id: m(n).titleId }), {
      default: R(() => [ae(o.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), Ju = Wy;
const Pi = "data-reka-collection-item", Jf = `[${Pi}]`, jr = "data-disabled";
function zy(e) {
  return e.getAttribute(jr) !== "";
}
function Gy(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (n.nodeType === 1 && (n.hasAttribute(Pi) || n.querySelector(Jf))) return !0;
  }
  return !1;
}
function Yy(e) {
  for (let t = 0; t < e.length; t++) if (e[t].nodeType === 1) return !0;
  return !1;
}
let Zu, ps = !1;
function Xy(e) {
  const t = typeof MutationObserver > "u" ? void 0 : MutationObserver;
  if (t !== Zu && (Zu = t, ps = !1, t))
    try {
      const n = e.ownerDocument, o = n.createElement("div"), l = new t(() => {
      });
      l.observe(o, { childList: !0 }), o.appendChild(n.createElement("div"));
      const s = l.takeRecords();
      l.disconnect(), ps = s.length === 1 && s[0].addedNodes.length === 1;
    } catch {
      ps = !1;
    }
  return ps ? t : void 0;
}
function Jy(e, t) {
  let n = null, o = [], l = null, s = !1, i = null, r, a = null;
  function c() {
    n = null, l = null, o = [];
  }
  function u() {
    if (c(), a) {
      try {
        i.disconnect();
      } catch {
      }
      a = null;
    }
  }
  function d(y) {
    for (let w = 0; w < y.length; w++) {
      const _ = y[w];
      if (_.type === "attributes") {
        if (_.attributeName === jr) {
          l = null;
          continue;
        }
      } else if (!Gy(_.addedNodes) && !Yy(_.removedNodes)) continue;
      c();
      return;
    }
  }
  function h(y) {
    const w = Fe(e.value), _ = y.querySelectorAll(Jf), b = [];
    for (let v = 0; v < _.length; v++) w.has(_[v]) && b.push(_[v]);
    if (s = b.length === w.size, s) o = b;
    else {
      const v = new Set(b);
      o = [];
      for (const g of w.keys()) v.has(g) || o.push(g);
      for (let g = 0; g < b.length; g++) o.push(b[g]);
    }
    n = o.map((v) => /* @__PURE__ */ $n(w.get(v))), l = null;
  }
  function f() {
    const y = [];
    for (let w = 0; w < o.length; w++) zy(o[w]) && y.push(n[w]);
    return y;
  }
  function p(y = !1) {
    const w = t.value;
    if (!w)
      return a && u(), [];
    const _ = e.value.size, b = Xy(w);
    if (!b) {
      a && u(), h(w);
      const v = y ? n : f();
      return c(), v;
    }
    if (a !== w || r !== b)
      u(), r !== b && (i = new b(d), r = b), i.observe(w, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: [Pi, jr]
      }), a = w;
    else {
      const v = i.takeRecords();
      v.length && d(v);
    }
    return (!n || n.length !== _) && h(w), y ? n.slice() : s ? (l ?? (l = f())).slice() : f();
  }
  return {
    getItems: p,
    invalidate: c,
    reset: u
  };
}
function Zf() {
  const e = D(/* @__PURE__ */ new Map()), t = D(), n = Jy(e, t), o = (c, u = !1) => {
    if (!t.value) return;
    const d = e.value.get(c);
    return d && (u || d.ref.dataset.disabled !== "") ? d : void 0;
  }, l = /* @__PURE__ */ ye({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(c, { slots: u, attrs: d }) {
      const { primitiveElement: h, currentElement: f } = to();
      return he(f, () => {
        t.value = f.value, n.reset();
      }), Ot(() => {
        t.value === f.value && (t.value = void 0, n.reset());
      }), () => ft(Bu, {
        ref: h,
        ...d
      }, u);
    }
  });
  function s(c, u) {
    let d;
    function h() {
      d && (e.value.delete(d), n.invalidate(), d = void 0);
    }
    function f() {
      const p = c.value ?? void 0;
      p !== d && (h(), p && (d = Ms(p), e.value.set(d, {
        ref: p,
        get value() {
          return u();
        }
      }), n.invalidate()));
    }
    je(f), pn(f), Ot(h);
  }
  const i = /* @__PURE__ */ ye({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(c, { slots: u, attrs: d }) {
      const { primitiveElement: h, currentElement: f } = to();
      return jt((p) => {
        if (f.value) {
          const y = Ms(f.value);
          e.value.set(y, {
            ref: f.value,
            value: c.value
          }), n.invalidate(), p(() => {
            e.value.delete(y), n.invalidate();
          });
        }
      }), () => ft(Bu, {
        ...d,
        [Pi]: "",
        ref: h
      }, u);
    }
  }), r = $(() => Array.from(e.value.values())), a = $(() => e.value.size);
  return {
    collectionRef: t,
    itemMap: e,
    order: n,
    registerItem: s,
    api: {
      getItems: n.getItems,
      getItem: o,
      reactiveItems: r,
      itemMapSize: a,
      CollectionSlot: l,
      CollectionItem: i
    }
  };
}
function Zy(e) {
  return fn(`${e}CollectionProvider`) ?? Zf();
}
function fl(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, o = `${t}CollectionProvider`;
  let l;
  if (n) {
    l = Zf(), rl(o, l);
    const { order: d } = l;
    Eo(d.reset);
  } else l = Zy(t);
  const { getItems: s, getItem: i, reactiveItems: r, itemMapSize: a, CollectionSlot: c, CollectionItem: u } = l.api;
  return {
    getItems: s,
    getItem: i,
    reactiveItems: r,
    itemMapSize: a,
    CollectionSlot: c,
    CollectionItem: u
  };
}
const Qu = /* @__PURE__ */ new Set();
var Qf = class {
  constructor(e, t) {
    Wt(this, "strong");
    Wt(this, "weak");
    /** The raw current key (single) or key set (multiple). */
    Wt(this, "current");
    /** Tracked by readers that hold no cell. */
    Wt(this, "currentRef");
    Wt(this, "activeRef");
    /** Watches the source on first use (see `createKeyedSelector`). */
    Wt(this, "pending");
    /** `true` while `update` runs, and the source a call made meanwhile asked for. */
    Wt(this, "updating", !1);
    Wt(this, "queued");
    this.multiple = e, arguments.length > 1 && this.start(t);
  }
  start(e) {
    this.current = e, this.currentRef = at(e), this.activeRef = at(this.isActive(e));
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
      ref: at(this.matches(this.current, e)),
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
      const n = t ?? Qu, o = e ?? Qu;
      for (const l of n) o.has(l) || this.flip(l, !1);
      for (const l of o) n.has(l) || this.flip(l, !0);
    } else t !== e && (this.flip(t, !1), this.flip(e, this.matches(e, e)));
    this.currentRef.value = e, this.activeRef.value = this.isActive(e);
  }
};
function Qy(e) {
  return ep(new Qf(!1), e);
}
function ep(e, t, n) {
  const o = ko();
  return e.pending = () => {
    let l = !1;
    const s = () => he(t, (i) => {
      if (!l) {
        l = !0, e.start(i);
        return;
      }
      e.update(i), n == null || n(e.current);
    }, {
      flush: "sync",
      immediate: !0
    });
    o ? o.run(s) : s();
  }, e;
}
var tp = class {
  constructor(e) {
    Wt(this, "key");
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
function eb(e, t) {
  const n = new tp(e);
  return ko() && Eo(() => n.release()), () => n.key == null && !e.active ? !1 : n.read(t() ?? null);
}
var tb = /* @__PURE__ */ ye({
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
    return (o, l) => (C(), G(m(Pe), {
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
      default: R(() => [ae(o.$slots, "default")]),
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
}), Ma = tb, nb = /* @__PURE__ */ ye({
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
    const t = e, { primitiveElement: n, currentElement: o } = to(), l = $(() => t.checked ?? t.value);
    return he(l, (s, i) => {
      if (!o.value) return;
      const r = o.value, a = window.HTMLInputElement.prototype, c = t.checked === void 0 ? "value" : "checked", d = Object.getOwnPropertyDescriptor(a, c).set;
      if (d && s !== i) {
        const h = new Event("input", { bubbles: !0 }), f = new Event("change", { bubbles: !0 });
        d.call(r, s ?? ""), r.dispatchEvent(h), r.dispatchEvent(f);
      }
    }, { flush: "post" }), (s, i) => (C(), G(Ma, ke({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...s.$attrs
    }, { as: "input" }), null, 16));
  }
}), ec = nb, ob = /* @__PURE__ */ ye({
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
    }] : typeof t.value == "object" && Array.isArray(t.value) ? t.value.flatMap((l, s) => l !== null && typeof l == "object" ? Object.entries(l).map(([i, r]) => ({
      name: `${t.name}[${s}][${i}]`,
      value: r
    })) : {
      name: `${t.name}[${s}]`,
      value: l
    }) : t.value !== null && typeof t.value == "object" && !Array.isArray(t.value) ? Object.entries(t.value).map(([l, s]) => ({
      name: `${t.name}[${l}]`,
      value: s
    })) : []);
    return (l, s) => n.value ? (C(), G(ec, ke({ key: e.name }, {
      ...t,
      ...l.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (C(!0), I(fe, { key: 1 }, Le(o.value, (i) => (C(), G(ec, ke({ key: i.name }, { ref_for: !0 }, {
      ...t,
      ...l.$attrs
    }, {
      name: i.name,
      value: i.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), Da = ob;
function As(e, t, n) {
  return e === void 0 ? !1 : Array.isArray(e) ? e.some((o) => Do(o, t, n)) : Do(e, t, n);
}
function Do(e, t, n) {
  return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? (e == null ? void 0 : e[n]) === (t == null ? void 0 : t[n]) : Yn(e, t);
}
const lb = /* @__PURE__ */ new Set([
  "[object Object]",
  "[object Array]",
  "[object Map]",
  "[object Set]"
]);
function Ps(e, t, n) {
  if (e === null || typeof e != "object" || t.has(e)) return !0;
  const o = Object.prototype.toString.call(e);
  if (!lb.has(o) || n && !dn(e)) return !1;
  if (t.add(e), o === "[object Map]") {
    for (const [s, i] of e) if (!Ps(s, t, n) || !Ps(i, t, n)) return !1;
    return !0;
  }
  const l = o === "[object Object]" ? Object.values(e) : e;
  for (const s of l) if (!Ps(s, t, n)) return !1;
  return !0;
}
function tc(e, t, n) {
  if (e === void 0) return null;
  if (typeof t != "function") {
    if (typeof t == "string") {
      if (typeof e == "string") return n ? `s:${e}` : void 0;
      if (n && e !== null && typeof e == "object" && !dn(e)) return;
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
      return Ps(e, /* @__PURE__ */ new Set(), n) ? `h:${Mr(e)}` : void 0;
    } catch {
      return;
    }
  }
}
var sb = class {
  constructor(e, t) {
    Wt(this, "selector");
    /** `false` while the model holds a value without an exact key. */
    Wt(this, "keyed");
    if (this.model = e, this.by = t, typeof t == "function" || !vt) return;
    const n = this.selector = new Qf(!0);
    ep(n, () => this.modelKeys(), (l) => {
      this.keyed.value = l !== null;
    });
    const o = n.pending;
    n.pending = () => {
      o(), this.keyed = at(n.current !== null);
    };
  }
  /** The model's keys, or `null` when one of its values has no exact key. */
  modelKeys() {
    const e = this.model(), t = /* @__PURE__ */ new Set();
    for (const n of Array.isArray(e) ? e : [e]) {
      const o = tc(n, this.by, !0);
      if (o === void 0) return null;
      o !== null && t.add(o);
    }
    return t;
  }
  /** A reader's hold for `isSelected`; `release()` it when the reader unmounts. */
  createHold() {
    return this.selector && new tp(this.selector);
  }
  /** Tracked: whether `value` is (part of) the selection, matched with `by`. */
  isSelected(e, t) {
    const n = this.selector;
    if (!n) return As(this.model(), e, this.by);
    if (n.init(), !this.keyed.value)
      return t == null || t.release(), As(this.model(), e, this.by);
    if ((t == null ? void 0 : t.key) == null && !n.active) return !1;
    const o = tc(e, this.by, !1);
    return o === null ? (t == null || t.release(), !1) : o === void 0 ? (t == null || t.release(), As(this.model(), e, this.by)) : t ? t.read(o) : n.is(o);
  }
};
const ib = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function rb(e, t) {
  return t !== "rtl" ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
function ab(e, t, n) {
  const o = rb(e.key, n);
  if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(o)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(o)))
    return ib[o];
}
const [Ri, ub] = /* @__PURE__ */ rt("ListboxRoot"), [cb, np] = /* @__PURE__ */ rt("ListboxHighlightScroll");
var db = /* @__PURE__ */ ye({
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
    const o = e, l = n, { multiple: s, max: i, highlightOnHover: r, loop: a, orientation: c, disabled: u, selectionBehavior: d, dir: h } = rn(o), { getItems: f, getItem: p } = fl({ isProvider: !0 }), { handleTypeaheadSearch: y } = sy(), { primitiveElement: w, currentElement: _ } = to(), b = Xg(), v = Ra(h), g = cb(null);
    np({
      suppressHighlightScroll: D(!1),
      onHighlightScrollRequest: () => {
      }
    });
    const E = Ia(_), S = D(), O = D(!1), A = D(!0), x = /* @__PURE__ */ vn(o, "modelValue", l, {
      defaultValue: o.defaultValue ?? (s.value ? [] : void 0),
      passive: o.modelValue === void 0,
      deep: !0
    }), T = new sb(() => x.value, o.by), j = Nf({ modelValue: () => x.value });
    function L(Y) {
      return !s.value || !i.value || Y.length <= i.value ? !1 : (l("invalid", Y[i.value]), !0);
    }
    function z(Y) {
      if (o.multiple) {
        const ie = Array.isArray(x.value) ? [...x.value] : [], de = ie.findIndex((ge) => Do(ge, Y, o.by));
        if (o.selectionBehavior === "toggle" && de === -1 && L([...ie, Y])) return !1;
        O.value = !0, o.selectionBehavior === "toggle" ? (de === -1 ? ie.push(Y) : ie.splice(de, 1), x.value = ie) : (x.value = [Y], S.value = Y);
      } else
        O.value = !0, o.selectionBehavior === "toggle" && Do(x.value, Y, o.by) ? x.value = void 0 : x.value = Y;
      return setTimeout(() => {
        O.value = !1;
      }, 1), !0;
    }
    const Z = D(null), J = Qy(() => Z.value), U = D(null), B = D(!1), M = D(!1);
    let te = 0, q;
    const X = /* @__PURE__ */ Es(), K = /* @__PURE__ */ Es(), $e = /* @__PURE__ */ Es();
    function Me() {
      return f().map((Y) => Y.ref);
    }
    function Te(Y, ie = !0, de) {
      if (!Y) return;
      Z.value = Y;
      const ge = (g == null ? void 0 : g.suppressHighlightScroll.value) ?? !1;
      (de ?? A.value) && (ge ? Z.value.focus({ preventScroll: !0 }) : Z.value.focus()), ge ? g == null || g.onHighlightScrollRequest(ie ? () => {
        const Re = Z.value;
        Re != null && Re.isConnected && Re.scrollIntoView({ block: "nearest" });
      } : void 0) : ie && Z.value.scrollIntoView({ block: "nearest" });
      const Se = p(Y);
      l("highlight", Se);
    }
    function Ke() {
      te++, q = void 0;
    }
    function Ce(Y) {
      var ut;
      if (te !== Y) return;
      const ie = q;
      if (!ie || ie.token !== Y) return;
      q = void 0;
      const de = _.value, ge = et(), Se = !ge || ge === document.body || ge === document.documentElement, Re = !!ie.activeElement && ie.selectedElement.contains(ie.activeElement);
      if (B.value || u.value || !A.value || !(de != null && de.isConnected) || !Se || !Re || ie.selectedElement.isConnected || Z.value && Z.value !== ie.selectedElement) return;
      const Ne = f(), Be = ie.candidates.findIndex((Kt) => Kt.ref === ie.selectedElement);
      if (Be === -1) return;
      (U.value === ie.selectedElement || !((ut = U.value) != null && ut.isConnected)) && (U.value = null);
      const ht = (Kt) => {
        const wt = Ne.find((oe) => Do(oe.value, Kt.value, o.by));
        return wt != null && wt.ref.isConnected ? wt : void 0;
      }, Ht = [...ie.candidates.slice(Be + 1), ...ie.candidates.slice(0, Be).reverse()];
      let Ze;
      for (const Kt of Ht) {
        const wt = ht(Kt);
        if (wt) {
          Ze = wt;
          break;
        }
      }
      Ze && Te(Ze.ref);
    }
    function be(Y, ie) {
      const de = ++te;
      q = void 0;
      const ge = et(), Se = !!ge && Y.contains(ge), Re = Se && !B.value && !u.value && A.value && (Y != null && Y.isConnected) ? f(!0) : [], Ne = Se && Re.some((ht) => ht.ref === Y) ? {
        token: de,
        selectedElement: Y,
        candidates: Re.map((ht) => ({
          ref: ht.ref,
          value: ht.value
        })),
        activeElement: ge
      } : void 0;
      if (!ie()) {
        te === de && (q = void 0, Te(Y));
        return;
      }
      if (te !== de) return;
      const Be = et() !== ge;
      Be || Te(Y), Ne && !Be && te === de && (q = Ne, ze(() => Ce(de)));
    }
    function Ae(Y, ie = {}) {
      const de = ie.focus === !1 ? !1 : void 0;
      if (B.value) $e.trigger({
        value: Y,
        focus: de
      });
      else {
        const ge = f().find((Se) => Do(Se.value, Y, o.by));
        ge && Te(ge.ref, !0, de);
      }
    }
    function ot(Y) {
      if (Z.value && Z.value.isConnected) {
        if (Y.ctrlKey || Y.metaKey || Y.altKey) return;
        Y.preventDefault(), Y.stopPropagation(), M.value || Z.value.click();
      }
    }
    function We(Y) {
      if (A.value) {
        if (O.value = !0, B.value) K.trigger(Y);
        else {
          const ie = Y.altKey || Y.ctrlKey || Y.metaKey;
          if (ie && Y.key === "a" && s.value) {
            const de = f(), ge = de.map((Re) => Re.value);
            Y.preventDefault(), L(ge) || (x.value = [...ge]);
            const Se = de.at(-1);
            Se && Te(Se.ref);
          } else if (!ie && Y.key.length === 1) {
            const de = y(Y.key, f());
            de && Te(de);
          }
        }
        setTimeout(() => {
          O.value = !1;
        }, 1);
      }
    }
    function Ue() {
      M.value = !0;
    }
    function k() {
      ze(() => {
        M.value = !1;
      });
    }
    function P() {
      ze(() => {
        const Y = new KeyboardEvent("keydown", { key: "PageUp" });
        pe(Y);
      });
    }
    function H(Y) {
      Ke();
      const ie = Z.value;
      ie != null && ie.isConnected && (U.value = ie), Z.value = null, l("leave", Y);
    }
    async function ne(Y) {
      const ie = Y.relatedTarget || Y.target;
      await ze();
      const de = _.value;
      Z.value && de && !de.contains(ie) && !de.contains(et()) && H(Y);
    }
    function Q(Y) {
      var de, ge;
      Ke();
      const ie = new CustomEvent("listbox.entryFocus", {
        bubbles: !1,
        cancelable: !0
      });
      if ((de = Y.currentTarget) == null || de.dispatchEvent(ie), l("entryFocus", ie), !ie.defaultPrevented)
        if (U.value) Te(U.value);
        else {
          const Se = (ge = Me()) == null ? void 0 : ge[0];
          Te(Se);
        }
    }
    function se(Y) {
      const ie = f(!0).map((Re) => Re.ref), de = Y === "next" ? ie.at(-1) : ie[0];
      if (!de) return !1;
      const ge = Number(de.getAttribute("aria-posinset")), Se = Number(de.getAttribute("aria-setsize"));
      return Y === "next" ? ge === Se : ge === 1;
    }
    function pe(Y) {
      const ie = ab(Y, c.value, v.value);
      if (!ie) return;
      let de = Me();
      if (Z.value) {
        if (ie === "last") de.reverse();
        else if (ie === "prev" || ie === "next") {
          ie === "prev" && de.reverse();
          const ge = de.indexOf(Z.value), Se = a.value && ge === de.length - 1;
          if (Se && B.value) {
            if (se(ie)) {
              const Re = ie === "next" ? b.HOME : b.END;
              return K.trigger(new KeyboardEvent("keydown", {
                key: Re,
                shiftKey: Y.shiftKey
              }));
            }
            de = [];
          } else de = Se ? de.slice(0, 1) : de.slice(ge + 1);
        }
        ce(Y, de[0]);
      }
      if (de.length) {
        const ge = !Z.value && ie === "prev" ? de.length - 1 : 0;
        Te(de[ge]);
      }
      if (B.value) return K.trigger(Y);
    }
    function ce(Y, ie) {
      var ge, Se, Re;
      if (!(B.value || o.selectionBehavior !== "replace" || !s.value || !Array.isArray(x.value) || (Y.altKey || Y.ctrlKey || Y.metaKey) && !Y.shiftKey) && Y.shiftKey) {
        const Ne = f().filter((Ht) => Ht.ref.dataset.disabled !== "");
        let Be = (ge = Ne.find((Ht) => Ht.ref === ie)) == null ? void 0 : ge.value;
        if (Y.key === b.END ? Be = (Se = Ne.at(-1)) == null ? void 0 : Se.value : Y.key === b.HOME && (Be = (Re = Ne[0]) == null ? void 0 : Re.value), Be === void 0 || S.value === void 0) return;
        const ht = Jm(Ne.map((Ht) => Ht.value), S.value, Be);
        L(ht) || (x.value = ht);
      }
    }
    function ue(Y, ie = !0) {
      return re(Y, ie, !1);
    }
    async function re(Y, ie, de, ge) {
      if (vt && (await ze(), !(ge != null && ge())))
        if (B.value) X.trigger({
          event: Y,
          scroll: ie,
          keepFocus: de,
          isStale: ge
        });
        else {
          const Se = Me(), Re = Se.find((Be) => Be.dataset.state === "checked"), Ne = ie ? void 0 : !1;
          Re ? Te(Re, ie, Ne) : Se.length && Te(Se[0], ie, Ne);
        }
    }
    let xe = !1, me = 0;
    he(x, () => {
      var Y;
      if (!O.value) {
        const ie = xe;
        xe = !0;
        const de = ie && !!o.keepFocusOnValueChange && !((Y = _.value) != null && Y.contains(et())), ge = o.keepFocusOnValueChange ? ++me : void 0, Se = ge === void 0 ? void 0 : () => ge !== me;
        ze(() => {
          Se != null && Se() || re(void 0, ie && !de, de, Se);
        });
      }
    }, {
      immediate: !0,
      deep: !0
    }), t({
      highlightedElement: Z,
      highlightItem: Ae,
      highlightFirstItem: P,
      highlightSelected: ue,
      getItems: f
    });
    const we = ub({
      modelValue: x,
      onValueChange: z,
      onSelection: be,
      multiple: s,
      max: i,
      exceedsMax: L,
      orientation: c,
      dir: v,
      disabled: u,
      highlightOnHover: r,
      loop: a,
      highlightedElement: Z,
      highlight: J,
      selection: T,
      isVirtual: B,
      virtualFocusHook: X,
      virtualKeydownHook: K,
      virtualHighlightHook: $e,
      by: o.by,
      firstValue: S,
      selectionBehavior: d,
      focusable: A,
      onLeave: H,
      onEnter: Q,
      changeHighlight: Te,
      onKeydownEnter: ot,
      onKeydownNavigation: pe,
      onKeydownTypeAhead: We,
      onCompositionStart: Ue,
      onCompositionEnd: k,
      highlightFirstItem: P
    });
    return cl("listbox", we, o, _), (Y, ie) => (C(), G(m(Pe), {
      ref_key: "primitiveElement",
      ref: w,
      as: e.as,
      "as-child": e.asChild,
      dir: m(v),
      "data-disabled": m(u) ? "" : void 0,
      onPointerleave: H,
      onFocusout: ne
    }, {
      default: R(() => [ae(Y.$slots, "default", In(Mn(m(j)()))), m(E) && e.name ? (C(), G(m(Da), {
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
      ])) : le("v-if", !0)]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "dir",
      "data-disabled"
    ]));
  }
}), fb = db, pb = /* @__PURE__ */ ye({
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
    const { CollectionSlot: t } = fl(), n = Ri(), o = bf(!1, 10), l = $(() => n.focusable.value && !n.highlightedElement.value ? "0" : "-1");
    return (s, i) => (C(), G(m(t), null, {
      default: R(() => [N(m(Pe), {
        role: "listbox",
        as: e.as,
        "as-child": e.asChild,
        tabindex: l.value,
        "aria-orientation": m(n).orientation.value,
        "aria-multiselectable": !!m(n).multiple.value,
        "data-orientation": m(n).orientation.value,
        onMousedown: i[0] || (i[0] = Ge((r) => o.value = !0, ["left"])),
        onFocus: i[1] || (i[1] = (r) => {
          m(o) || m(n).onEnter(r);
        }),
        onKeydown: [
          i[2] || (i[2] = pt((r) => {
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
        default: R(() => [ae(s.$slots, "default")]),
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
}), vb = pb, hb = /* @__PURE__ */ ye({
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
    const n = e, l = /* @__PURE__ */ vn(n, "modelValue", t, {
      defaultValue: "",
      passive: n.modelValue === void 0
    }), s = Ri(), { primitiveElement: i, currentElement: r } = to(), a = $(() => n.disabled || s.disabled.value || !1), c = D();
    Ca(() => {
      var v;
      return c.value = (v = s.highlightedElement.value) == null ? void 0 : v.id;
    }), je(() => {
      s.focusable.value = !1, setTimeout(() => {
        var v;
        n.autoFocus && ((v = r.value) == null || v.focus());
      }, 1);
    }), bt(() => {
      s.focusable.value = !0;
    });
    const { isComposing: u, shouldDeferInput: d, handleCompositionStart: h, handleCompositionUpdate: f, handleCompositionEnd: p } = Sf((v) => {
      l.value = v.target.value, s.onCompositionEnd(), s.highlightFirstItem();
    });
    function y() {
      s.onCompositionStart(), h();
    }
    function w(v) {
      d.value || (l.value = v.target.value, s.highlightFirstItem());
    }
    function _(v) {
      u.value || (v.preventDefault(), s.onKeydownNavigation(v));
    }
    function b(v) {
      u.value || s.onKeydownEnter(v);
    }
    return (v, g) => (C(), G(m(Pe), {
      ref_key: "primitiveElement",
      ref: i,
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
      default: R(() => [ae(v.$slots, "default", { modelValue: m(l) })]),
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
}), mb = hb;
const [yk, gb] = /* @__PURE__ */ rt("ListboxGroup");
var yb = /* @__PURE__ */ ye({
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
    const t = e, n = gb({ id: Pn(void 0, "reka-listbox-group") });
    return (o, l) => (C(), G(m(Pe), ke({ role: "group" }, t, { "aria-labelledby": m(n).id }), {
      default: R(() => [ae(o.$slots, "default")]),
      _: 3
    }, 16, ["aria-labelledby"]));
  }
}), bb = yb;
const wb = "listbox.select", [_b, Cb] = /* @__PURE__ */ rt("ListboxItem");
var xb = /* @__PURE__ */ ye({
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
    const n = e, o = t, l = Pn(void 0, "reka-listbox-item"), { CollectionItem: s } = fl(), { forwardRef: i, currentElement: r } = Ie(), a = Ri();
    Pf(a, n, r);
    const c = $(a.highlight ? eb(a.highlight, () => r.value) : () => r.value != null && r.value === a.highlightedElement.value), u = a.selection, d = u == null ? void 0 : u.createHold();
    d && Eo(() => d.release());
    const h = $(() => u ? u.isSelected(n.value, d) : As(a.modelValue.value, n.value, a.by)), f = $(() => a.disabled.value || n.disabled);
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
      Ta(wb, p, _);
    }
    return Cb({ isSelected: h }), (w, _) => (C(), G(m(s), { value: e.value }, {
      default: R(() => [Oi([
        c.value,
        h.value,
        f.value,
        m(a).focusable.value,
        ...Object.entries(w.$attrs).flat()
      ], () => N(m(Pe), ke({ id: m(l) }, w.$attrs, {
        ref: m(i),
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
        onKeydown: pt(Ge(y, ["prevent"]), ["space"]),
        onPointermove: _[0] || (_[0] = () => {
          m(a).highlightedElement.value !== m(r) && m(a).highlightOnHover.value && m(a).changeHighlight(m(r), !1, !1);
        })
      }), {
        default: R(() => [ae(w.$slots, "default", { selected: h.value })]),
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
}), kb = xb, Eb = /* @__PURE__ */ ye({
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
    const { forwardRef: t } = Ie(), n = _b();
    return (o, l) => (C(), G(m(dl), { present: e.forceMount || m(n).isSelected.value }, {
      default: R(() => [N(m(Pe), {
        ref: m(t),
        "aria-hidden": "true",
        "data-state": m(n).isSelected.value ? "checked" : "unchecked",
        as: e.as,
        "as-child": e.asChild
      }, {
        default: R(() => [ae(o.$slots, "default")]),
        _: 3
      }, 8, [
        "data-state",
        "as",
        "as-child"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), Sb = Eb;
const op = /* @__PURE__ */ rt("PopperRoot"), nc = /* @__PURE__ */ new Map();
function lp(e) {
  let t = nc.get(e);
  return t || (t = /* @__PURE__ */ rt(`PopperRoot (${e})`), nc.set(e, t)), t;
}
function sp(e) {
  return (e ? lp(e) : op)[0]();
}
function Ob(e, t) {
  op[1](e), t && lp(t)[1](e);
}
var Tb = /* @__PURE__ */ ye({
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
    const t = e, { forwardRef: n, currentElement: o } = Ie(), l = sp(t.scope);
    return ki(() => {
      l.onAnchorChange(t.reference ?? o.value);
    }), (s, i) => (C(), G(m(Pe), {
      ref: m(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: R(() => [ae(s.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), Ab = Tb;
const [bk, Pb] = /* @__PURE__ */ rt("PopperContent");
function Rb(e) {
  return e !== null;
}
function Ib(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var _, b, v;
      const { placement: n, rects: o, middlewareData: l } = t, i = ((_ = l.arrow) == null ? void 0 : _.centerOffset) !== 0, r = i ? 0 : e.arrowWidth, a = i ? 0 : e.arrowHeight, [c, u] = Ur(n), d = {
        start: e.dir === "rtl" ? "100%" : "0%",
        center: "50%",
        end: e.dir === "rtl" ? "0%" : "100%"
      }[u], h = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[u], f = (((b = l.arrow) == null ? void 0 : b.x) ?? 0) + r / 2, p = (((v = l.arrow) == null ? void 0 : v.y) ?? 0) + a / 2;
      let y = "", w = "";
      return c === "bottom" ? (y = i ? d : `${f}px`, w = `${-a}px`) : c === "top" ? (y = i ? d : `${f}px`, w = `${o.floating.height + a}px`) : c === "right" ? (y = `${-a}px`, w = i ? h : `${p}px`) : c === "left" && (y = `${o.floating.width + a}px`, w = i ? h : `${p}px`), { data: {
        x: y,
        y: w
      } };
    }
  };
}
function Ur(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const $b = ["top", "right", "bottom", "left"], wo = Math.min, Xn = Math.max, ei = Math.round, vs = Math.floor, Jn = (e) => ({
  x: e,
  y: e
}), Fb = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function La(e, t, n) {
  return Xn(e, wo(t, n));
}
function Rn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function _o(e) {
  return e.split("-")[0];
}
function pl(e) {
  return e.split("-")[1];
}
function qa(e) {
  return e === "x" ? "y" : "x";
}
function ti(e) {
  return e === "y" ? "height" : "width";
}
function tn(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function Va(e) {
  return qa(tn(e));
}
function Mb(e, t, n) {
  n === void 0 && (n = !1);
  const o = pl(e), l = Va(e), s = ti(l);
  let i = l === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[s] > t.floating[s] && (i = ni(i)), [i, ni(i)];
}
function Db(e) {
  const t = ni(e);
  return [Hr(e), t, Hr(t)];
}
function Hr(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function Lb(e, t, n) {
  return tn(e) === "y" ? t !== !!n ? ["left", "right"] : ["right", "left"] : t ? ["top", "bottom"] : ["bottom", "top"];
}
function qb(e, t, n, o) {
  const l = pl(e);
  let s = Lb(e, n === "start", o);
  return l && (s = s.map((i) => i + "-" + l), t && (s = s.concat(s.map(Hr)))), s;
}
function ni(e) {
  const t = _o(e);
  return Fb[t] + e.slice(t.length);
}
function Vb(e) {
  var t, n, o, l;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (l = e.left) != null ? l : 0
  };
}
function ip(e) {
  return typeof e != "number" ? Vb(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function oi(e) {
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
function oc(e, t, n) {
  let {
    reference: o,
    floating: l
  } = e;
  const s = tn(t), i = Va(t), r = ti(s), a = ti(i), c = _o(t), u = pl(t), d = o[a] / 2 - l[a] / 2;
  return {
    [s]: c === "top" || c === "left" ? o[s] - l[r] : o[s] + o[r],
    [i]: o[i] + o[a] / 2 - l[a] / 2 + (u ? d * (u === "end" ? 1 : -1) * (n && s === "y" ? -1 : 1) : 0)
  };
}
async function Nb(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: o,
    y: l,
    platform: s,
    rects: i,
    elements: r,
    strategy: a
  } = e, {
    boundary: c = "clippingAncestors",
    rootBoundary: u = "viewport",
    elementContext: d = "floating",
    altBoundary: h = !1,
    padding: f = 0
  } = Rn(t, e), p = ip(f), w = r[h ? d === "floating" ? "reference" : "floating" : d], _ = oi(await s.getClippingRect({
    element: (n = await (s.isElement == null ? void 0 : s.isElement(w))) == null || n ? w : w.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(r.floating)),
    boundary: c,
    rootBoundary: u,
    strategy: a
  })), b = d === "floating" ? {
    x: o,
    y: l,
    width: i.floating.width,
    height: i.floating.height
  } : i.reference, v = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(r.floating)), g = oi(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: r,
    rect: b,
    offsetParent: v,
    strategy: a
  }) : b), E = b.width ? g.width / b.width : 0, S = b.height ? g.height / b.height : 0, O = await (s.isElement == null ? void 0 : s.isElement(v)) && await (s.getScale == null ? void 0 : s.getScale(v)) || {
    x: E || S || 1,
    y: S || E || 1
  };
  return {
    top: (_.top - g.top + p.top) / O.y,
    bottom: (g.bottom - _.bottom + p.bottom) / O.y,
    left: (_.left - g.left + p.left) / O.x,
    right: (g.right - _.right + p.right) / O.x
  };
}
const Bb = 50, jb = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: l = "absolute",
    middleware: s = [],
    platform: i
  } = n, r = i.detectOverflow ? i : {
    ...i,
    detectOverflow: Nb
  }, a = await (i.isRTL == null ? void 0 : i.isRTL(t));
  let c = await i.getElementRects({
    reference: e,
    floating: t,
    strategy: l
  }), {
    x: u,
    y: d
  } = oc(c, o, a), h = o, f = 0;
  const p = {};
  for (let y = 0; y < s.length; y++) {
    const w = s[y];
    if (!w)
      continue;
    const {
      name: _,
      fn: b
    } = w, {
      x: v,
      y: g,
      data: E,
      reset: S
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
      ...E
    }, S && f < Bb && (f++, typeof S == "object" && (S.placement && (h = S.placement), S.rects && (c = S.rects === !0 ? await i.getElementRects({
      reference: e,
      floating: t,
      strategy: l
    }) : S.rects), {
      x: u,
      y: d
    } = oc(c, h, a)), y = -1);
  }
  return {
    x: u,
    y: d,
    placement: h,
    strategy: l,
    middlewareData: p
  };
}, Ub = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      placement: n,
      rects: o,
      platform: l,
      elements: s,
      middlewareData: i
    } = t, {
      element: r,
      padding: a = 0
    } = Rn(e, t) || {};
    if (r == null)
      return {};
    const c = ip(a), u = Va(n), d = ti(u), h = await l.getDimensions(r), f = u === "y", p = f ? "top" : "left", y = f ? "bottom" : "right", w = f ? "clientHeight" : "clientWidth", _ = o.reference[d] + o.reference[u] - t[u] - o.floating[d], b = t[u] - o.reference[u], v = await (l.getOffsetParent == null ? void 0 : l.getOffsetParent(r));
    let g = v ? v[w] : 0;
    (!g || !await (l.isElement == null ? void 0 : l.isElement(v))) && (g = s.floating[w] || o.floating[d]);
    const E = _ / 2 - b / 2, S = g / 2 - h[d] / 2 - 1, O = wo(c[p], S), A = wo(c[y], S), x = g - h[d] - A, T = g / 2 - h[d] / 2 + E, j = La(O, T, x), L = !i.arrow && pl(n) != null && T !== j && o.reference[d] / 2 - (T < O ? O : A) - h[d] / 2 < 0, z = L ? T < O ? T - O : T - x : 0;
    return {
      [u]: t[u] + z,
      data: {
        [u]: j,
        centerOffset: T - j - z,
        ...L && {
          alignmentOffset: z
        }
      },
      reset: L
    };
  }
}), Hb = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, o;
      const {
        placement: l,
        middlewareData: s,
        rects: i,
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
      } = Rn(e, t);
      if ((n = s.arrow) != null && n.alignmentOffset)
        return {};
      const _ = _o(l), b = tn(r), v = _o(r) === r, g = await (a.isRTL == null ? void 0 : a.isRTL(c.floating)), E = h || (v || !y ? [ni(r)] : Db(r)), S = p !== "none";
      !h && S && E.push(...qb(r, y, p, g));
      const O = [r, ...E], A = await a.detectOverflow(t, w), x = [];
      let T = ((o = s.flip) == null ? void 0 : o.overflows) || [];
      if (u && x.push(A[_]), d) {
        const Z = Mb(l, i, g);
        x.push(A[Z[0]], A[Z[1]]);
      }
      if (T = [...T, {
        placement: l,
        overflows: x
      }], !x.every((Z) => Z <= 0)) {
        var j, L;
        const Z = (((j = s.flip) == null ? void 0 : j.index) || 0) + 1, J = O[Z];
        if (J && (!(d === "alignment" ? b !== tn(J) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        T.every((M) => tn(M.placement) === b ? M.overflows[0] > 0 : !0)))
          return {
            data: {
              index: Z,
              overflows: T
            },
            reset: {
              placement: J
            }
          };
        let U = (L = T.filter((B) => B.overflows[0] <= 0).sort((B, M) => B.overflows[1] - M.overflows[1])[0]) == null ? void 0 : L.placement;
        if (!U)
          if (f === "bestFit") {
            var z;
            U = (z = T.filter((B) => {
              const M = tn(B.placement);
              return !S || M === b || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              M === "y";
            }).map((B) => [B.placement, B.overflows.reduce((M, te) => M + (te > 0 ? te : 0), 0)]).sort((B, M) => B[1] - M[1])[0]) == null ? void 0 : z[0];
          } else f === "initialPlacement" && (U = r);
        if (l !== U)
          return {
            reset: {
              placement: U
            }
          };
      }
      return {};
    }
  };
};
function Kb(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function Wb(e) {
  return $b.some((t) => e[t] >= 0);
}
const zb = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: n,
        platform: o
      } = t, {
        strategy: l = "referenceHidden",
        ...s
      } = Rn(e, t), i = l === "escaped", r = await o.detectOverflow(t, {
        ...s,
        ...i ? {
          altBoundary: !0
        } : {
          elementContext: "reference"
        }
      }), a = Kb(r, i ? n.floating : n.reference);
      return {
        data: {
          [l + "Offsets"]: a,
          [l]: Wb(a)
        }
      };
    }
  };
}, rp = /* @__PURE__ */ new Set(["left", "top"]);
async function Gb(e, t) {
  const {
    placement: n,
    platform: o,
    elements: l
  } = e, s = await (o.isRTL == null ? void 0 : o.isRTL(l.floating)), i = _o(n), r = pl(n), a = tn(n) === "y", c = rp.has(i) ? -1 : 1, u = s && a ? -1 : 1, d = Rn(t, e);
  let h, f = 0, p;
  return typeof d == "number" ? h = d : (h = d.mainAxis || 0, f = d.crossAxis || 0, p = d.alignmentAxis), r && typeof p == "number" && (f = r === "end" ? p * -1 : p), a ? {
    x: f * u,
    y: h * c
  } : {
    x: h * c,
    y: f * u
  };
}
const Yb = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, o;
      const {
        x: l,
        y: s,
        placement: i,
        middlewareData: r
      } = t, a = await Gb(t, e);
      return i === ((n = r.offset) == null ? void 0 : n.placement) && (o = r.arrow) != null && o.alignmentOffset ? {} : {
        x: l + a.x,
        y: s + a.y,
        data: {
          ...a,
          placement: i
        }
      };
    }
  };
}, Xb = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: n,
        y: o,
        placement: l,
        platform: s
      } = t, {
        mainAxis: i = !0,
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
      } = Rn(e, t), u = await s.detectOverflow(t, c), d = tn(l), h = qa(d);
      let f = t[h], p = t[d];
      const y = (_, b) => La(b + u[_ === "y" ? "top" : "left"], b, b - u[_ === "y" ? "bottom" : "right"]);
      i && (f = y(h, f)), r && (p = y(d, p));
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
            [h]: i,
            [d]: r
          }
        }
      };
    }
  };
}, Jb = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      const {
        placement: n,
        rects: o,
        middlewareData: l
      } = t, {
        offset: s = 0,
        mainAxis: i = !0,
        crossAxis: r = !0
      } = Rn(e, t), a = tn(n), c = qa(a);
      let u = t[c], d = t[a];
      const h = Rn(s, t), {
        mainAxis: f = 0,
        crossAxis: p = 0
      } = typeof h == "number" ? {
        mainAxis: h
      } : h;
      if (i) {
        const w = c === "y" ? "height" : "width", _ = o.reference[c] - o.floating[w] + f, b = o.reference[c] + o.reference[w] - f;
        u < _ ? u = _ : u > b && (u = b);
      }
      if (r) {
        var y;
        const w = c === "y" ? "width" : "height", _ = rp.has(_o(n)), b = ((y = l.offset) == null ? void 0 : y[a]) || 0, v = o.reference[a] - o.floating[w] + (_ ? b : p), g = o.reference[a] + o.reference[w] + (_ ? -p : b);
        d < v ? d = v : d > g && (d = g);
      }
      return {
        [c]: u,
        [a]: d
      };
    }
  };
}, Zb = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      const {
        placement: n,
        rects: o,
        platform: l,
        elements: s
      } = t, {
        apply: i = () => {
        },
        ...r
      } = Rn(e, t), a = await l.detectOverflow(t, r), c = _o(n), u = pl(n), d = tn(n) === "y", {
        width: h,
        height: f
      } = o.floating;
      let p, y;
      d ? (p = c, y = u === (await (l.isRTL == null ? void 0 : l.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (y = c, p = u === "end" ? "top" : "bottom");
      const w = f - a.top - a.bottom, _ = h - a.left - a.right, b = wo(f - a[p], w), v = wo(h - a[y], _), g = t.middlewareData.shift, E = !g;
      let S = b, O = v;
      g != null && g.enabled.x && (O = _), g != null && g.enabled.y && (S = w), E && !u && (d ? O = h - 2 * Xn(a.left, a.right) : S = f - 2 * Xn(a.top, a.bottom)), await i({
        ...t,
        availableWidth: O,
        availableHeight: S
      });
      const A = await l.getDimensions(s.floating);
      return h !== A.width || f !== A.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Ii() {
  return typeof window < "u";
}
function vl(e) {
  return Na(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function qt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function hn(e) {
  var t;
  return (t = (Na(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function Na(e) {
  return Ii() ? e instanceof Node || e instanceof qt(e).Node : !1;
}
function Qt(e) {
  return Ii() ? e instanceof Element || e instanceof qt(e).Element : !1;
}
function oo(e) {
  return Ii() ? e instanceof HTMLElement || e instanceof qt(e).HTMLElement : !1;
}
function lc(e) {
  return !Ii() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof qt(e).ShadowRoot;
}
function $i(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: l
  } = sn(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && l !== "inline" && l !== "contents";
}
function Qb(e) {
  return /^(table|td|th)$/.test(vl(e));
}
const sr = [":popover-open", ":modal"];
function Fi(e) {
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
const e0 = /transform|translate|scale|rotate|perspective|filter/, t0 = /paint|layout|strict|content/, ao = (e) => !!e && e !== "none";
let ir;
function Ba(e) {
  const t = Qt(e) ? sn(e) : e;
  return ao(t.transform) || ao(t.translate) || ao(t.scale) || ao(t.rotate) || ao(t.perspective) || !ja() && (ao(t.backdropFilter) || ao(t.filter)) || e0.test(t.willChange || "") || t0.test(t.contain || "");
}
function n0(e) {
  let t = Co(e);
  for (; oo(t) && !el(t); ) {
    if (Ba(t))
      return t;
    if (Fi(t))
      return null;
    t = Co(t);
  }
  return null;
}
function ja() {
  return ir == null && (ir = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), ir;
}
function el(e) {
  return /^(html|body|#document)$/.test(vl(e));
}
function sn(e) {
  return qt(e).getComputedStyle(e);
}
function Ua(e) {
  return Qt(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function Co(e) {
  if (vl(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    lc(e) && e.host || // Fallback.
    hn(e)
  );
  return lc(t) ? t.host : t;
}
function ap(e) {
  const t = Co(e);
  return el(t) ? (e.ownerDocument || e).body || hn(e) : oo(t) && $i(t) ? t : ap(t);
}
function tl(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const l = ap(e), s = l === ((o = e.ownerDocument) == null ? void 0 : o.body) || l === hn(e), i = qt(l);
  if (s) {
    const r = Kr(i);
    return t.concat(
      i,
      i.visualViewport || [],
      // A template content document has neither a body nor a document element.
      l && $i(l) ? l : [],
      r && n ? tl(r) : []
    );
  } else
    return t.concat(l, tl(l, [], n));
}
function Kr(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function up(e) {
  const t = sn(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const l = oo(e), s = l ? e.offsetWidth : n, i = l ? e.offsetHeight : o, r = ei(n) !== s || ei(o) !== i;
  return r && (n = s, o = i), {
    width: n,
    height: o,
    $: r
  };
}
function Ha(e) {
  return Qt(e) ? e : e.contextElement;
}
function Bl(e) {
  const t = Ha(e);
  if (!oo(t))
    return Jn(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: l,
    $: s
  } = up(t), i = (s ? ei(n.width) : n.width) / o, r = (s ? ei(n.height) : n.height) / l;
  return {
    x: i && Number.isFinite(i) ? i : 1,
    y: r && Number.isFinite(r) ? r : 1
  };
}
const o0 = /* @__PURE__ */ Jn(0);
function cp(e) {
  const t = qt(e);
  return !ja() || !t.visualViewport ? o0 : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function l0(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === qt(e);
}
function jl(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const l = e.getBoundingClientRect(), s = Ha(e), i = t && (!o || Qt(o)) ? Bl(o || e) : Jn(1), r = l0(s, n, o) ? cp(s) : Jn(0);
  let a = (l.left + r.x) / i.x, c = (l.top + r.y) / i.y, u = l.width / i.x, d = l.height / i.y;
  if (s && o) {
    const h = qt(s), f = Qt(o) ? qt(o) : o;
    let p = h, y = Kr(p);
    for (; y && f !== p; ) {
      const w = Bl(y), _ = y.getBoundingClientRect(), b = sn(y), v = _.left + (y.clientLeft + parseFloat(b.paddingLeft)) * w.x, g = _.top + (y.clientTop + parseFloat(b.paddingTop)) * w.y;
      a *= w.x, c *= w.y, u *= w.x, d *= w.y, a += v, c += g, p = qt(y), y = Kr(p);
    }
  }
  return oi({
    width: u,
    height: d,
    x: a,
    y: c
  });
}
function li(e) {
  return e.currentCSSZoom || 1;
}
function Mi(e, t) {
  return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function dp(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - Mi(e, n), l = n.top + t.scrollTop;
  return {
    x: o,
    y: l
  };
}
function s0(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: l
  } = e;
  const s = l === "fixed", i = hn(o);
  if (o === i)
    return n;
  let r = {
    scrollLeft: 0,
    scrollTop: 0
  }, a = Jn(1), c = 0, u = 0;
  const d = oo(o);
  if ((d || !s) && ((vl(o) !== "body" || $i(i)) && (r = Ua(o)), d)) {
    const f = jl(o);
    a = Bl(o), c = f.x + o.clientLeft * a.x, u = f.y + o.clientTop * a.y;
  }
  const h = !d && !s ? dp(i, r) : Jn(0);
  return !Qt(o) && t && (a = Jn(li(t.floating))), {
    width: n.width * a.x,
    height: n.height * a.y,
    x: n.x * a.x - r.scrollLeft * (d ? a.x : 1) + c + h.x,
    y: n.y * a.y - r.scrollTop * (d ? a.y : 1) + u + h.y
  };
}
function i0(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function r0(e) {
  const t = Ua(e), n = e.ownerDocument.body || e, o = Xn(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), l = Xn(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -t.scrollLeft + Mi(e);
  const i = -t.scrollTop;
  return sn(n).direction === "rtl" && (s += Xn(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: l,
    x: s,
    y: i
  };
}
const a0 = 25;
function u0(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", l = qt(e), s = hn(e), i = l.visualViewport;
  let r = s.clientWidth, a = s.clientHeight, c = 0, u = 0;
  if (i) {
    const p = !ja() || t === "fixed";
    o ? p || (c = -i.offsetLeft, u = -i.offsetTop) : (r = i.width, a = i.height, p && (c = i.offsetLeft, u = i.offsetTop));
  }
  const d = s.getBoundingClientRect(), h = Mi(s, d), f = l.document.compatMode === "BackCompat" ? r - s.clientWidth : s.clientWidth - s.offsetWidth * li(s);
  if (h <= 0 && f > 0 && f / li(s.ownerDocument.body || s) <= a0) {
    const p = sn(s).scrollbarGutter;
    p && p !== "auto" && (r -= f);
  }
  return {
    width: r,
    height: a,
    x: c,
    y: u
  };
}
function c0(e, t) {
  const n = jl(e, !0, t === "fixed"), o = n.top + e.clientTop, l = n.left + e.clientLeft, s = Bl(e), i = e.clientWidth * s.x, r = e.clientHeight * s.y, a = l * s.x, c = o * s.y;
  return {
    width: i,
    height: r,
    x: a,
    y: c
  };
}
function sc(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = u0(e, n, t);
  else if (t === "document")
    o = r0(hn(e));
  else if (Qt(t))
    o = c0(t, n);
  else {
    const l = cp(e);
    o = {
      x: t.x - l.x,
      y: t.y - l.y,
      width: t.width,
      height: t.height
    };
  }
  return oi(o);
}
function d0(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = tl(e, [], !1).filter((r) => Qt(r) && !el(r)), l = null;
  const s = sn(e).position === "fixed";
  let i = s ? Co(e) : e;
  for (; Qt(i) && !el(i); ) {
    const r = sn(i), a = Ba(i), c = l ? l.position : s ? "fixed" : "";
    if (!a && (c === "fixed" || c === "absolute" && r.position === "static") ? o = o.filter((d) => d !== i) : l = r, Fi(i)) {
      const d = tl(i, [], !1);
      o = o.filter((h) => !d.includes(h));
      break;
    }
    i = Co(i);
  }
  return t.set(e, o), o;
}
function f0(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: l
  } = e;
  const i = [...n === "clippingAncestors" ? Fi(t) ? [] : d0(t, this._c) : [].concat(n), o], r = sc(t, i[0], l);
  let a = r.top, c = r.right, u = r.bottom, d = r.left;
  for (let h = 1; h < i.length; h++) {
    const f = sc(t, i[h], l);
    a = Xn(f.top, a), c = wo(f.right, c), u = wo(f.bottom, u), d = Xn(f.left, d);
  }
  return {
    width: c - d,
    height: u - a,
    x: d,
    y: a
  };
}
function p0(e) {
  const {
    width: t,
    height: n
  } = up(e);
  return {
    width: t,
    height: n
  };
}
function v0(e, t, n, o) {
  const l = oo(t), s = hn(t), i = n === "fixed", r = jl(e, !0, i, t);
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  }, c = 0, u = 0;
  if ((l || !i) && ((vl(t) !== "body" || $i(s)) && (a = Ua(t)), l)) {
    const f = jl(t, !0, i, t);
    c = f.x + t.clientLeft, u = f.y + t.clientTop;
  }
  l || (c = Mi(s));
  const d = !l && !i ? dp(s, a) : Jn(0), h = Qt(t) ? 1 : li(o);
  return {
    x: (r.left + a.scrollLeft - c - d.x) / h,
    y: (r.top + a.scrollTop - u - d.y) / h,
    width: r.width / h,
    height: r.height / h
  };
}
function rr(e) {
  return sn(e).position === "static";
}
function ic(e, t) {
  if (!oo(e) || sn(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return hn(e) === n && (n = n.ownerDocument.body), n;
}
function fp(e, t) {
  const n = qt(e);
  if (Fi(e))
    return n;
  if (!oo(e)) {
    let l = Co(e);
    for (; l && !el(l); ) {
      if (Qt(l) && !rr(l))
        return l;
      l = Co(l);
    }
    return n;
  }
  let o = ic(e, t);
  for (; o && Qb(o) && rr(o); )
    o = ic(o, t);
  return o && el(o) && rr(o) && !Ba(o) ? n : o || n0(e) || n;
}
const h0 = async function(e) {
  const t = this.getOffsetParent || fp, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: v0(e.reference, await t(e.floating), e.strategy, e.floating),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function m0(e) {
  return sn(e).direction === "rtl";
}
const g0 = {
  convertOffsetParentRelativeRectToViewportRelativeRect: s0,
  getDocumentElement: hn,
  getClippingRect: f0,
  getOffsetParent: fp,
  getElementRects: h0,
  getClientRects: i0,
  getDimensions: p0,
  getScale: Bl,
  isElement: Qt,
  isRTL: m0
};
function pp(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function y0(e, t, n) {
  let o = null, l;
  const s = hn(e);
  function i() {
    var u;
    clearTimeout(l), (u = o) == null || u.disconnect(), o = null;
  }
  function r(u, d) {
    u === void 0 && (u = !1), d === void 0 && (d = 1), i();
    const h = e.getBoundingClientRect(), {
      left: f,
      top: p,
      width: y,
      height: w
    } = h;
    if (u || t(), !y || !w)
      return;
    const _ = vs(p), b = vs(s.clientWidth - (f + y)), v = vs(s.clientHeight - (p + w)), g = vs(f), S = {
      rootMargin: -_ + "px " + -b + "px " + -v + "px " + -g + "px",
      threshold: La(0, d, 1) || 1
    };
    let O = !0;
    function A(x) {
      const T = x[0].intersectionRatio;
      if (!pp(h, e.getBoundingClientRect()))
        return r();
      if (T !== d) {
        if (!O)
          return r();
        T ? r(!1, T) : l = setTimeout(() => {
          r(!1, 1e-7);
        }, 1e3);
      }
      O = !1;
    }
    try {
      o = new IntersectionObserver(A, {
        ...S,
        // Handle <iframe>s
        root: s.ownerDocument
      });
    } catch {
      o = new IntersectionObserver(A, S);
    }
    o.observe(e);
  }
  const a = qt(e), c = () => r(n);
  return a.addEventListener("resize", c), r(!0), () => {
    a.removeEventListener("resize", c), i();
  };
}
function b0(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: l = !0,
    ancestorResize: s = !0,
    elementResize: i = typeof ResizeObserver == "function",
    layoutShift: r = typeof IntersectionObserver == "function",
    animationFrame: a = !1
  } = o, c = Ha(e), u = l || s ? [...c ? tl(c) : [], ...t ? tl(t) : []] : [];
  u.forEach((E) => {
    l && E.addEventListener("scroll", n), s && E.addEventListener("resize", n);
  });
  const d = c && r ? y0(c, n, s) : null;
  let h = -1, f = null, p = -1, y = -1, w = !1;
  i && (f = new ResizeObserver((E) => {
    let S = !1, O = !1;
    E.forEach((A) => {
      let {
        target: x,
        contentRect: T
      } = A;
      if (x !== t) {
        S = !0, O = !0;
        return;
      }
      w && (w = !1, S = !0);
      const {
        width: j,
        height: L
      } = T;
      (j !== p || L !== y) && (S = !0), p = j, y = L;
    }), S && (f && t && (f.unobserve(t), cancelAnimationFrame(h), h = requestAnimationFrame(() => {
      var A;
      (A = f) == null || A.observe(t);
    }), w = O), n());
  }), c && !a && f.observe(c), t && f.observe(t));
  let _, b = null, v = !1;
  a && g();
  function g() {
    const E = jl(e);
    b && !pp(b, E) && n(), b = E, v || (_ = requestAnimationFrame(g));
  }
  return n(), () => {
    var E;
    u.forEach((S) => {
      l && S.removeEventListener("scroll", n), s && S.removeEventListener("resize", n);
    }), d == null || d(), (E = f) == null || E.disconnect(), f = null, a && (v = !0, cancelAnimationFrame(_));
  };
}
const w0 = Yb, _0 = Xb, rc = Hb, C0 = Zb, x0 = zb, k0 = Ub, E0 = Jb, S0 = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), l = n ?? {}, s = {
    ...g0,
    ...l.platform,
    _c: o
  };
  return jb(e, t, {
    ...l,
    platform: s
  });
};
function O0(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function Wr(e) {
  if (O0(e)) {
    const t = e.$el;
    return Na(t) && vl(t) === "#comment" ? null : t;
  }
  return e;
}
function T0(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = Wr(tt(e.element));
      return n == null ? {} : k0({
        element: n,
        padding: e.padding
      }).fn(t);
    }
  };
}
function vp(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function ac(e, t) {
  const n = vp(e);
  return Math.round(t * n) / n;
}
function A0(e, t, n) {
  n === void 0 && (n = {});
  const o = n.whileElementsMounted, l = $(() => {
    var O;
    return (O = tt(n.open)) != null ? O : !0;
  }), s = $(() => tt(n.middleware)), i = $(() => {
    var O;
    return (O = tt(n.placement)) != null ? O : "bottom";
  }), r = $(() => {
    var O;
    return (O = tt(n.strategy)) != null ? O : "absolute";
  }), a = $(() => {
    var O;
    return (O = tt(n.transform)) != null ? O : !0;
  }), c = $(() => Wr(e.value)), u = $(() => Wr(t.value)), d = D(0), h = D(0), f = D(r.value), p = D(i.value), y = at({}), w = D(!1), _ = $(() => {
    const O = {
      position: f.value,
      left: "0",
      top: "0"
    };
    if (!u.value)
      return O;
    const A = ac(u.value, d.value), x = ac(u.value, h.value);
    return a.value ? {
      ...O,
      transform: "translate(" + A + "px, " + x + "px)",
      ...vp(u.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: f.value,
      left: A + "px",
      top: x + "px"
    };
  });
  let b;
  function v() {
    if (c.value == null || u.value == null)
      return;
    const O = l.value;
    S0(c.value, u.value, {
      middleware: s.value,
      placement: i.value,
      strategy: r.value
    }).then((A) => {
      d.value = A.x, h.value = A.y, f.value = A.strategy, p.value = A.placement, y.value = A.middlewareData, w.value = O !== !1;
    });
  }
  function g() {
    typeof b == "function" && (b(), b = void 0);
  }
  function E() {
    if (g(), o === void 0) {
      v();
      return;
    }
    if (c.value != null && u.value != null) {
      b = o(c.value, u.value, v);
      return;
    }
  }
  function S() {
    l.value || (w.value = !1);
  }
  return he([s, i, r, l], v, {
    flush: "sync"
  }), he([c, u], E, {
    flush: "sync"
  }), he(l, S, {
    flush: "sync"
  }), ko() && Eo(g), {
    x: bn(d),
    y: bn(h),
    strategy: bn(f),
    placement: bn(p),
    middlewareData: bn(y),
    isPositioned: bn(w),
    floatingStyles: _,
    update: v
  };
}
const P0 = ["dir"], R0 = {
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
var I0 = /* @__PURE__ */ ye({
  inheritAttrs: !1,
  __name: "PopperContent",
  props: /* @__PURE__ */ md({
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
    ...R0
  }),
  emits: ["placed"],
  setup(e, { emit: t }) {
    const n = e, o = t, l = sp(n.scope), { forwardRef: s, currentElement: i } = Ie(), r = Ra($(() => n.dir)), a = D(), c = D(), { width: u, height: d } = ey(c), h = $(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), f = $(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), p = $(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), y = $(() => ({
      padding: f.value,
      boundary: p.value.filter(Rb),
      altBoundary: p.value.length > 0
    })), w = $(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip,
      fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
    })), _ = $(() => [
      w0({
        mainAxis: n.sideOffset + d.value,
        alignmentAxis: n.alignOffset
      }),
      n.prioritizePosition && n.avoidCollisions && rc({
        ...y.value,
        ...w.value
      }),
      n.avoidCollisions && _0({
        mainAxis: !0,
        crossAxis: !!n.prioritizePosition,
        limiter: n.sticky === "partial" ? E0() : void 0,
        ...y.value
      }),
      !n.prioritizePosition && n.avoidCollisions && rc({
        ...y.value,
        ...w.value
      }),
      C0({
        ...y.value,
        apply: ({ elements: q, rects: X, availableWidth: K, availableHeight: $e }) => {
          const { width: Me, height: Te } = X.reference, Ke = q.floating.style;
          Ke.setProperty("--reka-popper-available-width", `${K}px`), Ke.setProperty("--reka-popper-available-height", `${$e}px`), Ke.setProperty("--reka-popper-anchor-width", `${Me}px`), Ke.setProperty("--reka-popper-anchor-height", `${Te}px`);
        }
      }),
      c.value && T0({
        element: c.value,
        padding: n.arrowPadding
      }),
      Ib({
        arrowWidth: u.value,
        arrowHeight: d.value,
        dir: r.value
      }),
      n.hideWhenDetached && x0({
        strategy: "referenceHidden",
        ...y.value
      })
    ]), b = D(!1);
    _i(() => b.value = !0), wi(() => b.value = !1);
    const v = $(() => n.present && !b.value ? n.reference ?? l.anchor.value : void 0), { floatingStyles: g, placement: E, isPositioned: S, middlewareData: O } = A0(v, a, {
      strategy: n.positionStrategy,
      placement: h,
      whileElementsMounted: (...q) => b0(...q, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: _
    }), A = $(() => Ur(E.value)[0]), x = $(() => Ur(E.value)[1]);
    ki(() => {
      S.value && o("placed");
    });
    const T = $(() => {
      var X;
      const q = ((X = O.value.arrow) == null ? void 0 : X.centerOffset) !== 0;
      return n.hideShiftedArrow && q;
    });
    jt(() => {
      i.value && a.value && (a.value.style.zIndex = window.getComputedStyle(i.value).zIndex);
    });
    const j = $(() => g.value.position), L = $(() => g.value.left), z = $(() => g.value.top), Z = $(() => S.value ? g.value.transform : "translate(0, -200%)"), J = $(() => g.value.willChange), U = $(() => {
      var q, X;
      return [(q = O.value.transformOrigin) == null ? void 0 : q.x, (X = O.value.transformOrigin) == null ? void 0 : X.y].join(" ");
    }), B = $(() => {
      var q;
      return !!((q = O.value.hide) != null && q.referenceHidden);
    }), M = $(() => {
      var q;
      return ((q = O.value.arrow) == null ? void 0 : q.x) ?? 0;
    }), te = $(() => {
      var q;
      return ((q = O.value.arrow) == null ? void 0 : q.y) ?? 0;
    });
    return Pb({
      placedSide: A,
      onArrowChange: (q) => c.value = q,
      arrowX: M,
      arrowY: te,
      shouldHideArrow: T
    }), (q, X) => (C(), I("div", {
      ref_key: "floatingRef",
      ref: a,
      "data-reka-popper-content-wrapper": "",
      dir: m(r),
      style: Nt({
        position: j.value,
        left: L.value,
        top: z.value,
        transform: Z.value,
        ...J.value && { willChange: J.value },
        minWidth: "max-content",
        "--reka-popper-transform-origin": U.value,
        ...B.value && {
          visibility: "hidden",
          pointerEvents: "none"
        }
      })
    }, [n.memoDependencies ? Oi([
      n.asChild,
      n.as,
      A.value,
      x.value,
      m(r),
      m(S),
      ...Object.values(q.$attrs),
      ...n.memoDependencies
    ], () => (C(), G(m(Pe), ke({
      key: 0,
      ref: m(s)
    }, q.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": A.value,
      "data-align": x.value,
      dir: m(r),
      style: { animation: m(S) ? void 0 : "none" }
    }), {
      default: R(() => [ae(q.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ])), X, 0) : (C(), G(m(Pe), ke({
      key: 1,
      ref: m(s)
    }, q.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": A.value,
      "data-align": x.value,
      dir: m(r),
      style: { animation: m(S) ? void 0 : "none" }
    }), {
      default: R(() => [ae(q.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ]))], 12, P0));
  }
}), $0 = I0, F0 = /* @__PURE__ */ ye({
  inheritAttrs: !1,
  __name: "PopperRoot",
  props: { scope: {
    type: String,
    required: !1
  } },
  setup(e) {
    const t = e, n = D();
    return Ob({
      anchor: n,
      onAnchorChange: (o) => n.value = o
    }, t.scope), (o, l) => ae(o.$slots, "default");
  }
}), M0 = F0;
function D0(e) {
  const t = D("inline"), n = D(!1), o = D(), l = $(() => t.value === "popper" && !n.value);
  let s;
  np({
    suppressHighlightScroll: l,
    onHighlightScrollRequest(c) {
      s = c;
    }
  });
  function i(c, u) {
    (o.value !== c || t.value !== u) && (n.value = !1, s = void 0), o.value = c, t.value = u;
  }
  function r(c) {
    if (o.value !== c || t.value !== "popper" || n.value) return;
    n.value = !0;
    const u = s;
    s = void 0, e.value && (u == null || u());
  }
  function a(c) {
    o.value === c && (o.value = void 0, t.value = "inline", n.value = !1, s = void 0);
  }
  return {
    onContentPositionChange: i,
    onContentPlaced: r,
    onContentUnmount: a
  };
}
const [To, L0] = /* @__PURE__ */ rt("ComboboxRoot");
var q0 = /* @__PURE__ */ ye({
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
    var Me, Te, Ke;
    const o = e, l = n, { primitiveElement: s, currentElement: i } = to(), { multiple: r, disabled: a, ignoreFilter: c, resetSearchTermOnSelect: u, openOnFocus: d, openOnClick: h, dir: f, resetModelValueOnClear: p, highlightOnHover: y, loop: w, unmountOnHide: _ } = rn(o), b = Ra(f), v = /* @__PURE__ */ vn(o, "modelValue", l, {
      defaultValue: o.defaultValue ?? (r.value ? [] : void 0),
      passive: o.modelValue === void 0,
      deep: !0
    }), g = /* @__PURE__ */ vn(o, "open", l, {
      defaultValue: o.defaultOpen,
      passive: o.open === void 0
    }), E = Nf({
      open: () => g.value,
      modelValue: () => v.value
    });
    let S = !1;
    async function O(Ce) {
      var be, Ae;
      S = Ce, g.value = Ce, te.value = "", Ce ? (await ze(), S = !1, (be = s.value) == null || be.highlightSelected(), x.value = !0, L.value && ((Ae = j.value) == null || Ae.focus())) : (x.value = !1, setTimeout(() => {
        !Ce && o.resetSearchTermOnBlur && A.trigger();
      }, 1));
    }
    const A = /* @__PURE__ */ Es(), x = D(!1), T = D(!1), j = D(), L = D(!0), z = D(), Z = $(() => {
      var Ce;
      return ((Ce = s.value) == null ? void 0 : Ce.highlightedElement) ?? void 0;
    }), J = D0(g);
    he([g, Z], ([Ce], [be]) => {
      const Ae = s.value;
      Ae && (Ce ? !be && !S && !Z.value && Ae.getItems().length && Ae.highlightSelected() : Z.value && (Ae.highlightedElement = null));
    });
    const U = D(/* @__PURE__ */ new Map()), B = D(/* @__PURE__ */ new Map()), { contains: M } = Mg({ sensitivity: "base" }), te = D(""), q = $((Ce) => {
      if (!te.value || o.ignoreFilter || T.value) return {
        count: U.value.size,
        items: (Ce == null ? void 0 : Ce.items) ?? /* @__PURE__ */ new Map(),
        groups: (Ce == null ? void 0 : Ce.groups) ?? new Set(B.value.keys())
      };
      let be = 0;
      const Ae = /* @__PURE__ */ new Map(), ot = /* @__PURE__ */ new Set();
      for (const [We, Ue] of U.value) {
        const k = M(Ue, te.value);
        Ae.set(We, k ? 1 : 0), k && be++;
      }
      for (const [We, Ue] of B.value) for (const k of Ue) if (Ae.get(k) > 0) {
        ot.add(We);
        break;
      }
      return {
        count: be,
        items: Ae,
        groups: ot
      };
    });
    function X() {
      const Ce = o.clearValue ? o.clearValue() : null;
      return r.value ? Array.isArray(Ce) ? Ce : [] : Ce;
    }
    const K = Je();
    je(() => {
      var Ce, be, Ae;
      K != null && K.exposed && (K.exposed.highlightItem = (Ce = s.value) == null ? void 0 : Ce.highlightItem, K.exposed.highlightFirstItem = (be = s.value) == null ? void 0 : be.highlightFirstItem, K.exposed.highlightSelected = (Ae = s.value) == null ? void 0 : Ae.highlightSelected);
    }), t({
      filtered: q,
      highlightedElement: Z,
      highlightItem: (Me = s.value) == null ? void 0 : Me.highlightItem,
      highlightFirstItem: (Te = s.value) == null ? void 0 : Te.highlightFirstItem,
      highlightSelected: (Ke = s.value) == null ? void 0 : Ke.highlightSelected
    });
    const $e = L0(Df({
      modelValue: v,
      multiple: r,
      disabled: a,
      open: g,
      onOpenChange: O,
      ...J,
      contentId: "",
      isUserInputted: x,
      isVirtual: T,
      inputElement: j,
      highlightedElement: Z,
      onInputElementChange: (Ce) => j.value = Ce,
      focusInputOnOpen: L,
      triggerElement: z,
      onTriggerElementChange: (Ce) => z.value = Ce,
      parentElement: i,
      resetSearchTermOnSelect: u,
      onResetSearchTerm: A.on,
      allItems: U,
      allGroups: B,
      filterSearch: te,
      filterState: q,
      ignoreFilter: c,
      openOnFocus: d,
      openOnClick: h,
      resetModelValueOnClear: p,
      getClearValue: X,
      unmountOnHide: _
    }, ["contentId"]));
    return cl("combobox", $e, o, i), (Ce, be) => (C(), G(m(M0), { scope: "combobox" }, {
      default: R(() => [N(m(fb), ke({
        ref_key: "primitiveElement",
        ref: s
      }, Ce.$attrs, {
        modelValue: m(v),
        "onUpdate:modelValue": be[0] || (be[0] = (Ae) => it(v) ? v.value = Ae : null),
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
        onInvalid: be[1] || (be[1] = (Ae) => l("invalid", Ae)),
        onHighlight: be[2] || (be[2] = (Ae) => l("highlight", Ae))
      }), {
        default: R(() => [ae(Ce.$slots, "default", In(Mn(m(E)())))]),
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
}), V0 = q0, N0 = /* @__PURE__ */ ye({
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
    const { forwardRef: t } = Ie();
    return (n, o) => (C(), G(m(Ab), {
      scope: "combobox",
      "as-child": "",
      reference: e.reference
    }, {
      default: R(() => [N(m(Pe), ke({
        ref: m(t),
        "as-child": e.asChild,
        as: e.as
      }, n.$attrs), {
        default: R(() => [ae(n.$slots, "default")]),
        _: 3
      }, 16, ["as-child", "as"])]),
      _: 3
    }, 8, ["reference"]));
  }
}), B0 = N0;
const [wk, j0] = /* @__PURE__ */ rt("ComboboxContent");
var U0 = /* @__PURE__ */ ye({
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
    const n = e, o = t, { position: l } = rn(n), s = To(), i = Symbol("ComboboxContent");
    he(l, (b) => s.onContentPositionChange(i, b), { immediate: !0 });
    const r = $(() => s.ignoreFilter.value ? s.allItems.value.size === 0 : s.filterState.value.count === 0), { forwardRef: a, currentElement: c } = Ie();
    Lf(s, c), qf(s, c);
    const u = Pa(n.present && n.bodyLock);
    he([() => n.present, () => n.bodyLock], ([b, v]) => u.value = b && v), Dg();
    const d = $(() => {
      if (n.position === "popper") {
        const { present: b, layerPresent: v, ...g } = n;
        return g;
      } else return {};
    }), h = Tf(d), f = {
      boxSizing: "border-box",
      "--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
      "--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
      "--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
      "--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
      "--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
    };
    j0({ position: l });
    const p = D(!1);
    je(() => {
      var b;
      s.inputElement.value && (p.value = ((b = c.value) == null ? void 0 : b.contains(s.inputElement.value)) ?? !1, n.present && p.value && s.focusInputOnOpen.value && s.inputElement.value.focus());
    }), he(() => n.present, async (b, v) => {
      var E, S;
      if (b) {
        !v && p.value && (await ze(), n.present && s.focusInputOnOpen.value && ((E = s.inputElement.value) == null || E.focus()));
        return;
      }
      if (!v) return;
      const g = et();
      !g || !((S = c.value) != null && S.contains(g)) || (await ze(), Pt(s.triggerElement.value));
    }), bt(() => {
      s.onContentUnmount(i);
      const b = et();
      p.value && (!b || b === document.body) && Pt(s.triggerElement.value);
    });
    function y(b) {
      var E, S;
      if ((E = s.parentElement.value) != null && E.contains(b)) return !0;
      const v = b instanceof Element ? b.closest("label") : null, g = v == null ? void 0 : v.control;
      return !!g && !!((S = s.parentElement.value) != null && S.contains(g));
    }
    const w = [], _ = { placed: () => s.onContentPlaced(i) };
    return (b, v) => (C(), G(m(vb), { "as-child": "" }, {
      default: R(() => [N(m(Wf), {
        "as-child": "",
        present: n.present,
        onMountAutoFocus: v[5] || (v[5] = Ge(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: v[6] || (v[6] = Ge(() => {
        }, ["prevent"]))
      }, {
        default: R(() => [N(m(Kf), {
          "as-child": "",
          present: n.layerPresent ?? n.present,
          "disable-outside-pointer-events": e.disableOutsidePointerEvents,
          onDismiss: v[0] || (v[0] = (g) => m(s).onOpenChange(!1)),
          onFocusOutside: v[1] || (v[1] = (g) => {
            y(g.target) && g.preventDefault(), o("focusOutside", g);
          }),
          onInteractOutside: v[2] || (v[2] = (g) => o("interactOutside", g)),
          onEscapeKeyDown: v[3] || (v[3] = (g) => o("escapeKeyDown", g)),
          onPointerDownOutside: v[4] || (v[4] = (g) => {
            y(g.target) && g.preventDefault(), o("pointerDownOutside", g);
          })
        }, {
          default: R(() => [(C(), G(Yl(m(l) === "popper" ? m($0) : m(Pe)), ke({
            ...b.$attrs,
            ...m(h)
          }, {
            id: m(s).contentId,
            ref: m(a),
            scope: m(l) === "popper" ? "combobox" : void 0,
            "memo-dependencies": m(l) === "popper" ? w : void 0,
            "data-state": m(s).open.value ? "open" : "closed",
            "data-empty": r.value ? "" : void 0,
            style: {
              display: n.hideWhenEmpty && r.value ? "none" : "flex",
              flexDirection: "column",
              outline: "none",
              ...m(l) === "popper" ? f : {}
            }
          }, pd(m(l) === "popper" ? _ : {})), {
            default: R(() => [ae(b.$slots, "default")]),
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
}), H0 = U0, K0 = /* @__PURE__ */ ye({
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
    const n = e, l = Hg(n, t), { forwardRef: s } = Ie(), i = To();
    Pf(i, Xl(), void 0, "content"), i.contentId || (i.contentId = Pn(void 0, "reka-combobox-content"));
    const r = $(() => i.open.value || !!n.forceMount);
    return (a, c) => (C(), G(m(dl), {
      present: e.forceMount || m(i).open.value,
      "force-mount": e.forceMount || !m(i).unmountOnHide.value
    }, {
      default: R(({ present: u }) => [Et(N(H0, ke({
        ...m(l),
        ...a.$attrs
      }, {
        ref: m(s),
        present: m(i).unmountOnHide.value || u,
        "layer-present": (m(i).unmountOnHide.value || u) && r.value
      }), {
        default: R(() => [ae(a.$slots, "default")]),
        _: 3
      }, 16, ["present", "layer-present"]), [[Dt, m(i).unmountOnHide.value || u]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), W0 = K0;
const [hp, z0] = /* @__PURE__ */ rt("ComboboxGroup");
var G0 = /* @__PURE__ */ ye({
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
    const t = e, n = Pn(void 0, "reka-combobox-group"), o = To(), l = $(() => o.ignoreFilter.value ? !0 : o.filterSearch.value ? o.filterState.value.groups.has(n) : !0), s = z0({
      id: n,
      labelId: ""
    });
    return je(() => {
      o.allGroups.value.has(n) || o.allGroups.value.set(n, /* @__PURE__ */ new Set());
    }), bt(() => {
      o.allGroups.value.delete(n);
    }), (i, r) => (C(), G(m(bb), ke({
      id: m(n),
      "aria-labelledby": m(s).labelId
    }, t, { hidden: l.value ? void 0 : !0 }), {
      default: R(() => [ae(i.$slots, "default")]),
      _: 3
    }, 16, [
      "id",
      "aria-labelledby",
      "hidden"
    ]));
  }
}), Y0 = G0, X0 = /* @__PURE__ */ ye({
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
    const n = e, o = t, l = To(), s = Vf(l), i = Ri(), { primitiveElement: r, currentElement: a } = to(), c = /* @__PURE__ */ vn(n, "modelValue", o, { passive: n.modelValue === void 0 });
    he(() => n.focusOnOpen, (x) => l.focusInputOnOpen.value = x, { immediate: !0 }), je(() => {
      a.value && l.onInputElementChange(a.value);
    });
    let u;
    const { isComposing: d, shouldDeferInput: h, handleCompositionStart: f, handleCompositionUpdate: p, handleCompositionEnd: y } = Sf((x) => {
      const T = x.target;
      T && (x.data !== "" || T.value !== u) && _(T.value);
    });
    function w(x) {
      d.value || (x.preventDefault(), l.open.value || l.onOpenChange(!0));
    }
    function _(x) {
      u = void 0, l.open.value ? l.filterSearch.value = x : (l.onOpenChange(!0), ze(() => {
        x && (l.filterSearch.value = x, i.highlightFirstItem());
      }));
    }
    function b(x) {
      h.value || _(x.target.value);
    }
    function v() {
      l.openOnFocus.value && !l.open.value && l.onOpenChange(!0);
    }
    function g(x) {
      var z, Z;
      if (!l.open.value) return;
      const T = x.relatedTarget;
      if (!T) return;
      const j = (z = l.parentElement.value) == null ? void 0 : z.contains(T), L = (Z = document.getElementById(l.contentId)) == null ? void 0 : Z.contains(T);
      !j && !L && requestAnimationFrame(() => {
        var B, M;
        if (!l.open.value) return;
        const J = document.activeElement;
        !((B = l.parentElement.value) != null && B.contains(J)) && !((M = document.getElementById(l.contentId)) != null && M.contains(J)) && l.onOpenChange(!1);
      });
    }
    function E() {
      l.openOnClick.value && !l.open.value && l.onOpenChange(!0);
    }
    function S() {
      const x = l.modelValue.value;
      return n.displayValue ? n.displayValue(x) : !l.multiple.value && x != null && typeof x != "object" ? x.toString() : "";
    }
    const O = $(() => {
      if (l.resetSearchTermOnSelect.value && !l.isUserInputted.value) return S();
    });
    function A(x = S()) {
      u = x, c.value = x, ze(() => {
        c.value = c.value;
      });
    }
    return l.onResetSearchTerm(() => {
      A();
    }), he(l.modelValue, () => {
      !d.value && O.value !== void 0 && A(O.value);
    }, {
      immediate: !0,
      deep: !0
    }), he([O, d], ([x, T]) => {
      T || x === void 0 || u === void 0 || x !== u && c.value === u && A(x);
    }), he(l.filterState, (x, T) => {
      !l.isVirtual.value && T.count === 0 && i.highlightFirstItem();
    }), (x, T) => {
      var j;
      return C(), G(m(mb), {
        ref_key: "primitiveElement",
        ref: r,
        modelValue: m(c),
        "onUpdate:modelValue": T[0] || (T[0] = (L) => it(c) ? c.value = L : null),
        as: e.as,
        "as-child": e.asChild,
        "auto-focus": e.autoFocus,
        disabled: e.disabled,
        "aria-expanded": m(l).open.value,
        "aria-controls": m(l).open.value ? m(s) : void 0,
        "aria-activedescendant": m(l).open.value ? (j = m(i).highlightedElement.value) == null ? void 0 : j.id : void 0,
        "aria-autocomplete": "list",
        role: "combobox",
        autocomplete: "off",
        onClick: E,
        onInput: b,
        onKeydown: pt(w, ["down", "up"]),
        onFocus: v,
        onBlur: g,
        onCompositionstart: m(f),
        onCompositionupdate: m(p),
        onCompositionend: m(y)
      }, {
        default: R(() => [ae(x.$slots, "default")]),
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
}), J0 = X0, Z0 = /* @__PURE__ */ ye({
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
    const n = e, o = t, l = Pn(void 0, "reka-combobox-item"), s = To(), i = hp(null), { primitiveElement: r, currentElement: a } = to();
    if (n.value === "") throw new Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
    const c = $(() => {
      if (s.isVirtual.value || s.ignoreFilter.value || !s.filterSearch.value) return !0;
      {
        const u = s.filterState.value.items.get(l);
        return u === void 0 ? !0 : u > 0;
      }
    });
    return je(() => {
      var d, h, f;
      s.allItems.value.set(l, n.textValue || ((d = a.value) == null ? void 0 : d.textContent) || ((h = a.value) == null ? void 0 : h.innerText));
      const u = i == null ? void 0 : i.id;
      u && (s.allGroups.value.has(u) ? (f = s.allGroups.value.get(u)) == null || f.add(l) : s.allGroups.value.set(u, /* @__PURE__ */ new Set([l])));
    }), bt(() => {
      var u;
      s.allItems.value.delete(l), i != null && i.id && ((u = s.allGroups.value.get(i.id)) == null || u.delete(l));
    }), (u, d) => c.value ? Oi([
      c.value,
      m(s).disabled.value,
      e.disabled,
      n.value,
      n.as,
      n.asChild,
      ...Object.values(u.$attrs)
    ], () => (C(), G(m(kb), ke({ key: 0 }, n, {
      id: m(l),
      ref_key: "primitiveElement",
      ref: r,
      disabled: m(s).disabled.value || e.disabled,
      onSelect: d[0] || (d[0] = (h) => {
        var f;
        o("select", h), !h.defaultPrevented && (!m(s).multiple.value && !e.disabled && !m(s).disabled.value ? (h.preventDefault(), m(s).onOpenChange(!1), m(s).modelValue.value = n.value) : m(s).multiple.value && ((f = m(s).inputElement.value) == null || f.focus()));
      })
    }), {
      default: R((h) => [ae(u.$slots, "default", In(Mn(h)), () => [ve(W(e.value), 1)])]),
      _: 3
    }, 16, ["id", "disabled"])), d, 1) : le("v-if", !0);
  }
}), Q0 = Z0, ew = /* @__PURE__ */ ye({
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
    return (n, o) => (C(), G(m(Sb), In(Mn(t)), {
      default: R(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), tw = ew, nw = /* @__PURE__ */ ye({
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
    Ie();
    const n = hp({
      id: "",
      labelId: ""
    });
    return n.labelId || (n.labelId = Pn(void 0, "reka-combobox-group-label")), Ff(n, "labelId"), (o, l) => (C(), G(m(Pe), ke(t, { id: m(n).labelId }), {
      default: R(() => [ae(o.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), ow = nw, lw = /* @__PURE__ */ ye({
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
    return (n, o) => (C(), G(m(Xf), In(Mn(t)), {
      default: R(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), sw = lw, iw = /* @__PURE__ */ ye({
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
    const t = e, n = Dn(), { forwardRef: o, currentElement: l } = Ie(), s = To(), i = Vf(s), r = $(() => t.disabled || s.disabled.value || !1);
    je(() => {
      l.value && s.onTriggerElementChange(l.value);
    });
    function a(c) {
      !s.open.value || s.focusInputOnOpen.value || !s.inputElement.value || (c.preventDefault(), s.inputElement.value.focus());
    }
    return (c, u) => (C(), G(m(Pe), ke(t, {
      ref: m(o),
      type: e.as === "button" ? "button" : void 0,
      tabindex: "-1",
      "aria-label": m(n)("comboboxTrigger"),
      "aria-haspopup": "listbox",
      "aria-expanded": m(s).open.value,
      "aria-controls": m(s).open.value ? m(i) : void 0,
      "data-state": m(s).open.value ? "open" : "closed",
      disabled: m(no)(r.value, t.as, t.asChild),
      "data-disabled": r.value ? "" : void 0,
      "aria-disabled": r.value ?? void 0,
      onClick: u[0] || (u[0] = (d) => m(s).onOpenChange(!m(s).open.value)),
      onKeydown: pt(a, ["down", "up"])
    }), {
      default: R(() => [ae(c.$slots, "default")]),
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
}), rw = iw;
function aw(e) {
  const t = ul({ nonce: D() });
  return $(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
var uw = /* @__PURE__ */ ye({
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
    const t = e, { forwardRef: n } = Ie(), { nonce: o } = rn(t), l = aw(o), s = To();
    return (i, r) => (C(), I(fe, null, [N(m(Pe), ke({
      ...i.$attrs,
      ...t
    }, {
      ref: m(n),
      "data-reka-combobox-viewport": "",
      role: "presentation",
      style: {
        position: "relative",
        flex: m(s).isVirtual.value ? void 0 : 1,
        overflow: "auto"
      }
    }), {
      default: R(() => [ae(i.$slots, "default")]),
      _: 3
    }, 16, ["style"]), N(m(Pe), {
      as: "style",
      nonce: m(l)
    }, {
      default: R(() => [...r[0] || (r[0] = [ve(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), cw = uw;
const [dw, _k] = /* @__PURE__ */ rt("CheckboxGroupRoot"), [fw, Ck] = /* @__PURE__ */ rt("FieldRoot");
var pw = /* @__PURE__ */ ye({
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
    return Ie(), (n, o) => (C(), G(m(Pe), ke(t, { onMousedown: o[0] || (o[0] = (l) => {
      !l.defaultPrevented && l.detail > 1 && l.preventDefault();
    }) }), {
      default: R(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), vw = pw;
function Ka(e) {
  return e === "indeterminate";
}
function mp(e) {
  return Ka(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function gp(e, t) {
  let n = 0;
  for (const o of e) Hn(t, o) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function hw(e, t, n, o) {
  const l = e.filter((i) => !n(i)), s = t.filter((i) => !Hn(l, i));
  if (gp(e, t) !== !0) {
    const i = [...t];
    for (const r of l) {
      if (!vo(o) && i.length >= o) break;
      Hn(i, r) || i.push(r);
    }
    if (i.length !== t.length) return i;
  }
  return s;
}
function yp(e, t, n) {
  const o = e.modelValue !== void 0;
  let l = !1;
  const s = /* @__PURE__ */ vn(e, "modelValue", t, {
    defaultValue: n,
    passive: !o,
    shouldEmit: () => !l
  });
  return o ? s : (he(s, (i) => {
    l = !1, e.modelValue !== void 0 && Fe(i) !== Fe(e.modelValue) && (l = !0, s.value = e.modelValue);
  }, { flush: "post" }), $({
    get: () => e.modelValue !== void 0 ? e.modelValue : s.value,
    set: (i) => s.value = i
  }));
}
const [mw, gw] = /* @__PURE__ */ rt("CheckboxRoot");
let yw = 0;
var bw = /* @__PURE__ */ ye({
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
    const n = e, o = t, { forwardRef: l, currentElement: s } = Ie(), i = dw(null), r = $(() => !!(i && n.parent)), a = () => !!(i != null && i.allValues.value && !n.parent), c = at(a() ? Pn(void 0, "reka-checkbox") : void 0), u = fw(null), d = yp(n, o, n.defaultValue ?? n.falseValue), h = $(() => {
      const B = i == null ? void 0 : i.max.value;
      if (vo(B) || r.value) return !1;
      const M = i.modelValue.value ?? [];
      return !Hn(M, n.value) && M.length >= B;
    }), f = $(() => !!(i != null && i.disabled.value || n.disabled || u != null && u.disabled.value)), p = $(() => f.value || h.value), y = { value: !!u && !i }, w = $(() => n.id ?? (y.value ? u == null ? void 0 : u.fieldId.value : c.value)), _ = $(() => n.name ?? (u == null ? void 0 : u.name.value)), b = $(() => u ? n.required || u.required.value : n.required), v = $(() => Yn(d.value, n.trueValue)), g = $(() => vo(i == null ? void 0 : i.modelValue.value) ? d.value === "indeterminate" ? "indeterminate" : v.value : r.value ? gp(i.allValues.value ?? [], i.modelValue.value) : Hn(i.modelValue.value, n.value));
    function E(B) {
      if (p.value) return;
      const M = typeof B == "boolean" ? B : void 0;
      if (M !== void 0 && g.value === M) return;
      const te = M ?? g.value !== !0;
      if (vo(i == null ? void 0 : i.modelValue.value))
        d.value === "indeterminate" ? d.value = M === !1 ? n.falseValue : n.trueValue : d.value = v.value ? n.falseValue : n.trueValue;
      else {
        let q = [...i.modelValue.value || []];
        if (r.value) {
          const X = Z().filter((Te) => Te.disabled()), K = (Te) => X.some((Ke) => Yn(Ke.value(), Te)), $e = i.allValues.value ?? [], Me = hw($e, q, K, i.max.value);
          if (M === !0 && Me.length <= q.length) return;
          q = M === !1 && g.value !== !0 ? q.filter((Te) => K(Te) || !Hn($e, Te)) : Me;
        } else if (Hn(q, n.value)) {
          const X = q.findIndex((K) => Yn(K, n.value));
          q.splice(X, 1);
        } else q.push(n.value);
        i.modelValue.value = q;
      }
      y.value && (u == null || u.handleControlInput({ value: te }));
    }
    y.value && he(g, (B) => {
      u == null || u.reportControlState({ filled: B === !0 });
    });
    const S = Ia(s), O = Af(), A = Xl(), x = $(() => {
      var B;
      if (!A["aria-label"])
        return w.value && s.value ? (B = document.querySelector(`[for="${w.value}"]`)) == null ? void 0 : B.innerText : void 0;
    });
    function T() {
      const B = (M, te) => [M, te].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": B(A["aria-labelledby"], y.value ? u == null ? void 0 : u.labelId.value : void 0),
        "aria-describedby": B(A["aria-describedby"], u == null ? void 0 : u.describedBy.value),
        "aria-invalid": A["aria-invalid"] ?? ((u == null ? void 0 : u.invalid.value) || void 0)
      };
    }
    function j() {
      u == null || u.handleControlFocus();
    }
    function L() {
      y.value ? u == null || u.handleControlBlur() : u == null || u.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let z;
    je(() => {
      y.value && (z = u == null ? void 0 : u.registerControl({
        id: () => w.value,
        element: () => s.value,
        getValue: () => g.value,
        required: () => n.required,
        isFilled: (B) => B === !0
      }));
    }), Ot(() => z == null ? void 0 : z());
    function Z() {
      const B = i.allValues.value ?? [];
      return [...i.items].filter((M) => Hn(B, M.value()));
    }
    const J = $(() => r.value && Z().map((B) => B.id()).filter(Boolean).join(" ") || void 0);
    if (i) {
      const B = i.items, M = {
        value: () => n.value,
        disabled: () => f.value,
        id: () => w.value
      };
      let te = c.value;
      je(() => {
        a() && B.add(M);
      }), he(a, (q) => {
        q ? (te ?? (te = `reka-checkbox-late-${++yw}`), c.value = te, B.add(M)) : (c.value = void 0, B.delete(M));
      }), Ot(() => B.delete(M));
    }
    const U = gw({
      disabled: f,
      state: g
    });
    return cl("checkbox", U, n, s, E), (B, M) => {
      var te, q, X;
      return C(), I(fe, null, [(C(), G(Yl((te = m(i)) != null && te.rovingFocus.value ? m(i).RovingFocusItem : m(Pe)), ke({
        ...(q = m(u)) == null ? void 0 : q.dataAttributes.value,
        "aria-controls": J.value,
        ...B.$attrs,
        ...m(O),
        ...T()
      }, {
        id: w.value,
        ref: m(l),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": m(Ka)(g.value) ? "mixed" : g.value,
        "aria-required": b.value,
        "aria-label": B.$attrs["aria-label"] || x.value,
        "data-state": m(mp)(g.value),
        "aria-disabled": p.value ? "true" : void 0,
        "data-disabled": f.value ? "" : void 0,
        disabled: m(no)(f.value, n.as, n.asChild),
        focusable: (X = m(i)) != null && X.rovingFocus.value ? !f.value : void 0,
        onKeydown: pt(Ge(() => {
        }, ["prevent"]), ["enter"]),
        onClick: E,
        onFocus: j,
        onBlur: L
      }), {
        default: R(() => [ae(B.$slots, "default", {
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
      ])), !m(i) && _.value && m(S) ? (C(), G(m(Da), ke({
        key: 0,
        type: "checkbox",
        checked: !!g.value,
        name: _.value,
        value: e.value,
        disabled: f.value,
        required: b.value
      }, m(O)), null, 16, [
        "checked",
        "name",
        "value",
        "disabled",
        "required"
      ])) : le("v-if", !0)], 64);
    };
  }
}), bp = bw, ww = /* @__PURE__ */ ye({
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
    const { forwardRef: t } = Ie(), n = mw();
    return (o, l) => (C(), G(m(dl), { present: e.forceMount || m(Ka)(m(n).state.value) || m(n).state.value === !0 }, {
      default: R(() => [N(m(Pe), ke({
        ref: m(t),
        "data-state": m(mp)(m(n).state.value),
        "data-disabled": m(n).disabled.value ? "" : void 0,
        style: { pointerEvents: "none" },
        "as-child": e.asChild,
        as: e.as
      }, o.$attrs), {
        default: R(() => [ae(o.$slots, "default")]),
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
}), wp = ww, _w = /* @__PURE__ */ ye({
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
    const t = e, { forwardRef: n, currentElement: o } = Ie(), l = D(!1), s = 'img[alt]:not([alt=""]), [aria-label], [aria-labelledby], [title]', i = "a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]";
    function r() {
      var h;
      const a = o.value;
      if (!a || typeof a.matches != "function") {
        l.value = !1;
        return;
      }
      const c = ((h = a.textContent) == null ? void 0 : h.trim()) ?? "", u = a.matches(i) || !!a.querySelector(i), d = a.matches(s) || !!a.querySelector(s);
      l.value = !u && !d && (c === "" || c === "…" || c === "...");
    }
    return je(r), gg(o, r, {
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
    }), (a, c) => (C(), G(m(Pe), ke(t, {
      ref: m(n),
      "data-type": "ellipsis",
      "aria-hidden": l.value ? !0 : void 0
    }), {
      default: R(() => [ae(a.$slots, "default", {}, () => [c[0] || (c[0] = ve("…", -1))])]),
      _: 3
    }, 16, ["aria-hidden"]));
  }
}), Cw = _w;
const [hl, xw] = /* @__PURE__ */ rt("PaginationRoot");
var kw = /* @__PURE__ */ ye({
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
    const n = e, o = t, l = Dn(), s = Xl(), i = $(() => n.as === "nav" && !n.asChild && !s["aria-labelledby"] ? l("paginationLabel") : void 0), { siblingCount: r, disabled: a, showEdges: c } = rn(n);
    Ie();
    let u;
    const d = /* @__PURE__ */ vn(n, "page", o, {
      defaultValue: n.defaultPage,
      passive: n.page === void 0,
      shouldEmit: (p) => p !== u
    }), h = $(() => Math.max(1, Math.ceil(n.total / (n.itemsPerPage || 1)))), f = $({
      get: () => n.clampPage ? Qi(d.value, 1, h.value) : d.value,
      set(p) {
        d.value = Qi(p, 1, h.value);
      }
    });
    return he([
      () => n.clampPage,
      d,
      h
    ], ([p, y, w]) => {
      const _ = Qi(y, 1, w);
      !p || y === _ || (u = _, o("update:page", _), d.value = _, ze(() => u = void 0));
    }, { immediate: !0 }), xw({
      page: f,
      onPageChange(p) {
        f.value = p;
      },
      pageCount: h,
      siblingCount: r,
      disabled: a,
      showEdges: c
    }), (p, y) => (C(), G(m(Pe), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": i.value
    }, {
      default: R(() => [ae(p.$slots, "default", {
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
}), Ew = kw, Sw = /* @__PURE__ */ ye({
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
    const t = e, n = Dn(), o = hl();
    Ie();
    const l = $(() => o.page.value === 1 || o.disabled.value);
    return (s, i) => (C(), G(m(Pe), ke(t, {
      "aria-label": m(n)("paginationFirst"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(no)(l.value, t.as, t.asChild),
      onClick: i[0] || (i[0] = (r) => !l.value && m(o).onPageChange(1))
    }), {
      default: R(() => [ae(s.$slots, "default", {}, () => [i[1] || (i[1] = ve("First page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Ow = Sw, Tw = /* @__PURE__ */ ye({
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
    const t = e, n = Dn(), o = hl();
    Ie();
    const l = $(() => o.page.value === o.pageCount.value || o.disabled.value);
    return (s, i) => (C(), G(m(Pe), ke(t, {
      "aria-label": m(n)("paginationLast"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(no)(l.value, t.as, t.asChild),
      onClick: i[0] || (i[0] = (r) => !l.value && m(o).onPageChange(m(o).pageCount.value))
    }), {
      default: R(() => [ae(s.$slots, "default", {}, () => [i[1] || (i[1] = ve("Last page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Aw = Tw;
function Vn(e, t) {
  const n = t - e + 1;
  return Array.from({ length: n }, (o, l) => l + e);
}
function Pw(e) {
  return e.map((t) => typeof t == "number" ? {
    type: "page",
    value: t
  } : { type: "ellipsis" });
}
const hs = "ellipsis";
function Rw(e, t, n, o) {
  const s = t, i = Math.max(e - n, 1), r = Math.min(e + n, s);
  if (o) {
    const c = Math.min(2 * n + 5, t) - 2, u = i > 3 && Math.abs(s - c - 1 + 1) > 2 && Math.abs(i - 1) > 2, d = r < s - 2 && Math.abs(s - c) > 2 && Math.abs(s - r) > 2;
    if (!u && d)
      return [
        ...Vn(1, c),
        hs,
        s
      ];
    if (u && !d) {
      const f = Vn(s - c + 1, s);
      return [
        1,
        hs,
        ...f
      ];
    }
    if (u && d) {
      const f = Vn(i, r);
      return [
        1,
        hs,
        ...f,
        hs,
        s
      ];
    }
    return Vn(1, s);
  } else {
    const a = n * 2 + 1;
    return t < a ? Vn(1, s) : e <= n + 1 ? Vn(1, a) : t - e <= n ? Vn(t - a + 1, s) : Vn(i, r);
  }
}
var Iw = /* @__PURE__ */ ye({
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
    Ie();
    const n = hl(), o = $(() => Pw(Rw(n.page.value, n.pageCount.value, n.siblingCount.value, n.showEdges.value)));
    return (l, s) => (C(), G(m(Pe), In(Mn(t)), {
      default: R(() => [ae(l.$slots, "default", { items: o.value })]),
      _: 3
    }, 16));
  }
}), $w = Iw, Fw = /* @__PURE__ */ ye({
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
    const t = e, n = Dn();
    Ie();
    const o = hl(), l = $(() => o.page.value === t.value), s = $(() => o.disabled.value);
    return (i, r) => (C(), G(m(Pe), ke(t, {
      "data-type": "page",
      "aria-label": m(n)("paginationPage", { page: e.value }),
      "aria-current": l.value ? "page" : void 0,
      "data-selected": l.value ? "true" : void 0,
      disabled: m(no)(s.value, t.as, t.asChild),
      type: e.as === "button" ? "button" : void 0,
      onClick: r[0] || (r[0] = (a) => !s.value && m(o).onPageChange(e.value))
    }), {
      default: R(() => [ae(i.$slots, "default", {}, () => [ve(W(e.value), 1)])]),
      _: 3
    }, 16, [
      "aria-label",
      "aria-current",
      "data-selected",
      "disabled",
      "type"
    ]));
  }
}), Mw = Fw, Dw = /* @__PURE__ */ ye({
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
    const t = e, n = Dn();
    Ie();
    const o = hl(), l = $(() => o.page.value >= o.pageCount.value || o.disabled.value);
    return (s, i) => (C(), G(m(Pe), ke(t, {
      "aria-label": m(n)("paginationNext"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(no)(l.value, t.as, t.asChild),
      onClick: i[0] || (i[0] = (r) => !l.value && m(o).onPageChange(m(o).page.value + 1))
    }), {
      default: R(() => [ae(s.$slots, "default", {}, () => [i[1] || (i[1] = ve("Next page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Lw = Dw, qw = /* @__PURE__ */ ye({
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
    const t = e, n = Dn();
    Ie();
    const o = hl(), l = $(() => o.page.value <= 1 || o.disabled.value);
    return (s, i) => (C(), G(m(Pe), ke(t, {
      "aria-label": m(n)("paginationPrev"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(no)(l.value, t.as, t.asChild),
      onClick: i[0] || (i[0] = (r) => !l.value && m(o).onPageChange(m(o).page.value - 1))
    }), {
      default: R(() => [ae(s.$slots, "default", {}, () => [i[1] || (i[1] = ve("Prev page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Vw = qw;
const Ul = 100, [Nw, Bw] = /* @__PURE__ */ rt("ProgressRoot"), si = (e) => typeof e == "number";
function jw(e, t) {
  return vo(e) || si(e) && !Number.isNaN(e) && e <= t && e >= 0 ? e : (console.error(`Invalid prop \`value\` of value \`${e}\` supplied to \`ProgressRoot\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${Ul} if no \`max\` prop is set)
  - \`null\`  or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`), null);
}
function Uw(e) {
  return si(e) && !Number.isNaN(e) && e > 0 ? e : (console.error(`Invalid prop \`max\` of value \`${e}\` supplied to \`ProgressRoot\`. Only numbers greater than 0 are valid max values. Defaulting to \`${Ul}\`.`), Ul);
}
var Hw = /* @__PURE__ */ ye({
  __name: "ProgressRoot",
  props: {
    modelValue: {
      type: [Number, null],
      required: !1
    },
    max: {
      type: Number,
      required: !1,
      default: Ul
    },
    getValueLabel: {
      type: Function,
      required: !1,
      default: (e, t) => si(e) ? `${Math.round(e / t * Ul)}%` : void 0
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
    Ie();
    const l = /* @__PURE__ */ vn(n, "modelValue", o), s = $(() => Uw(n.max)), i = $(() => jw(l.value, s.value));
    jt(() => {
      s.value !== n.max && o("update:max", s.value);
    }), ki(() => {
      i.value !== l.value && (l.value = i.value);
    });
    const r = $(() => vo(i.value) ? "indeterminate" : i.value === s.value ? "complete" : "loading");
    return Bw({
      modelValue: i,
      max: s,
      progressState: r
    }), (a, c) => {
      var u;
      return C(), G(m(Pe), {
        "as-child": e.asChild,
        as: e.as,
        "aria-valuemax": s.value,
        "aria-valuemin": 0,
        "aria-valuenow": si(i.value) ? i.value : void 0,
        "aria-valuetext": (u = e.getValueText) == null ? void 0 : u.call(e, i.value, s.value),
        "aria-label": e.getValueLabel(i.value, s.value),
        role: "progressbar",
        "data-state": r.value,
        "data-value": i.value ?? void 0,
        "data-max": s.value
      }, {
        default: R(() => [ae(a.$slots, "default", { modelValue: i.value })]),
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
}), Kw = Hw, Ww = /* @__PURE__ */ ye({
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
    const t = e, n = Nw();
    return Ie(), (o, l) => {
      var s;
      return C(), G(m(Pe), ke(t, {
        "data-state": m(n).progressState.value,
        "data-value": ((s = m(n).modelValue) == null ? void 0 : s.value) ?? void 0,
        "data-max": m(n).max.value
      }), {
        default: R(() => [ae(o.$slots, "default")]),
        _: 3
      }, 16, [
        "data-state",
        "data-value",
        "data-max"
      ]);
    };
  }
}), zw = Ww;
const [Gw, Yw] = /* @__PURE__ */ rt("SwitchRoot");
var Xw = /* @__PURE__ */ ye({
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
    const n = e, o = t, { disabled: l } = rn(n), s = yp(n, o, n.defaultValue ?? n.falseValue), i = $(() => s.value === n.trueValue);
    function r() {
      l.value || (s.value = i.value ? n.falseValue : n.trueValue);
    }
    const { forwardRef: a, currentElement: c } = Ie(), u = Ia(c), d = Af(), h = $(() => {
      var p;
      return n.id && c.value ? (p = document.querySelector(`[for="${n.id}"]`)) == null ? void 0 : p.innerText : void 0;
    }), f = Yw({
      checked: i,
      toggleCheck: r,
      disabled: l
    });
    return cl("switch", f, n, c), (p, y) => (C(), I(fe, null, [N(m(Pe), ke({
      id: e.id,
      ref: m(a),
      role: "switch",
      type: e.as === "button" ? "button" : void 0,
      value: e.value,
      "aria-label": p.$attrs["aria-label"] || h.value,
      "aria-checked": i.value,
      "aria-required": e.required,
      "data-state": i.value ? "checked" : "unchecked",
      "data-disabled": m(l) ? "" : void 0,
      "as-child": e.asChild,
      as: e.as,
      disabled: m(no)(m(l), n.as, n.asChild)
    }, {
      ...m(d),
      ...p.$attrs
    }, {
      onClick: r,
      onKeydown: pt(Ge(r, ["prevent"]), ["enter"])
    }), {
      default: R(() => [ae(p.$slots, "default", {
        modelValue: m(s),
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
    ]), m(u) && e.name ? (C(), G(m(Da), ke({
      key: 0,
      type: "checkbox",
      name: e.name,
      disabled: m(l),
      required: e.required,
      value: e.value,
      checked: i.value
    }, m(d)), null, 16, [
      "name",
      "disabled",
      "required",
      "value",
      "checked"
    ])) : le("v-if", !0)], 64));
  }
}), Jw = Xw, Zw = /* @__PURE__ */ ye({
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
    const t = Gw();
    return Ie(), (n, o) => (C(), G(m(Pe), {
      "data-state": m(t).checked.value ? "checked" : "unchecked",
      "data-disabled": m(t).disabled.value ? "" : void 0,
      "as-child": e.asChild,
      as: e.as
    }, {
      default: R(() => [ae(n.$slots, "default")]),
      _: 3
    }, 8, [
      "data-state",
      "data-disabled",
      "as-child",
      "as"
    ]));
  }
}), Qw = Zw;
const e_ = Symbol("ToastManagerSubscribe");
let ar = 0;
function t_() {
  return ar = (ar + 1) % Number.MAX_SAFE_INTEGER, `reka-toast-${ar}`;
}
function uc(e, t) {
  const n = typeof e == "function" ? e(t) : e;
  return typeof n == "string" ? { description: n } : n;
}
function n_(e, t, n, o) {
  const l = typeof t.loading == "string" ? { description: t.loading } : t.loading, s = Symbol(), i = n({
    ...l,
    status: "loading"
  }, s);
  return e.then((r) => (o(i, {
    ...uc(t.success, r),
    status: "success"
  }, s), r), (r) => {
    throw o(i, {
      ...uc(t.error, r),
      status: "error"
    }, s), r;
  });
}
var o_ = /* @__PURE__ */ ye({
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
    return (t, n) => (C(), G(m(Pe), {
      as: e.as,
      "as-child": e.asChild,
      "data-reka-toast-announce-exclude": "",
      "data-reka-toast-announce-alt": e.altText || void 0
    }, {
      default: R(() => [ae(t.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-reka-toast-announce-alt"
    ]));
  }
}), l_ = o_;
function s_() {
  const e = at([]), t = /* @__PURE__ */ $n(/* @__PURE__ */ new Map()), n = /* @__PURE__ */ new Map();
  function o(c) {
    return e.value.find((u) => u.id === c);
  }
  function l(c, u) {
    e.value = e.value.map((d) => d.id === c ? u : d);
  }
  function s(c) {
    var d;
    const u = o(c);
    !u || u.open || (n.delete(c), e.value = e.value.filter((h) => h.id !== c), t.delete(c), (d = u.onRemove) == null || d.call(u));
  }
  function i(c, u) {
    const d = c.id ?? t_(), h = o(d);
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
      c.action === "add" ? i(c.options, c.promiseKey) : c.action === "close" ? r(c.id) : a(c.id, c.updates, c.promiseKey);
    },
    toasts: e,
    add: i,
    close: r,
    update: a,
    promise: (c, u) => n_(c, u, i, a),
    remove: s,
    getRestartKey: (c) => t.get(c) ?? 0
  };
}
const [Ql, i_] = /* @__PURE__ */ rt("ToastProvider");
var r_ = /* @__PURE__ */ ye({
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
    const t = e, n = Dn(), o = $(() => t.label ?? n("toastLabel")), { duration: l, disableSwipe: s, swipeDirection: i, swipeThreshold: r, disableHoverPause: a, disableWindowBlurPause: c } = rn(t);
    fl({ isProvider: !0 });
    const u = D(), d = D(0), h = D(!1), f = D(!1), p = s_();
    je(() => {
      he(() => t.toastManager, (g, E, S) => {
        if (!g) return;
        const O = g[e_](p.onManagerEvent);
        S(O);
      }, { immediate: !0 });
    });
    const y = ia([]);
    let w = 0;
    const _ = $(() => {
      const g = [...y].sort((A, x) => x.seq - A.seq), E = /* @__PURE__ */ new Map();
      let S = 0, O = 0;
      return g.forEach((A, x) => {
        const T = !A.open;
        E.set(A, {
          index: T ? x : S,
          offsetY: O,
          limited: !T && t.limit !== void 0 && S >= t.limit
        }), T || (O += A.height, S++);
      }), {
        ordered: g,
        states: E
      };
    }), b = D(!1), v = D(!1);
    if (t.label && typeof t.label == "string" && !t.label.trim()) {
      const g = "Invalid prop `label` supplied to `ToastProvider`. Expected non-empty `string`.";
      throw new Error(g);
    }
    return i_({
      label: o,
      duration: l,
      disableSwipe: s,
      swipeDirection: i,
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
      expanded: $(() => b.value || v.value),
      frontmostHeight: $(() => {
        var g;
        return ((g = _.value.ordered.find((E) => E.open)) == null ? void 0 : g.height) || void 0;
      }),
      closingCount: $(() => y.filter((g) => !g.open).length),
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
    }), (g, E) => ae(g.$slots, "default");
  }
}), a_ = r_, u_ = /* @__PURE__ */ ye({
  __name: "ToastAnnounce",
  setup(e) {
    const t = Ql(), n = hg(1e3), o = D(!1);
    let l = 0, s = 0;
    return vt && (l = requestAnimationFrame(() => {
      s = requestAnimationFrame(() => {
        o.value = !0;
      });
    }), Eo(() => {
      cancelAnimationFrame(l), cancelAnimationFrame(s);
    })), (i, r) => m(n) || o.value ? (C(), G(m(Ma), { key: 0 }, {
      default: R(() => [ve(W(m(t).label.value) + " ", 1), ae(i.$slots, "default")]),
      _: 3
    })) : le("v-if", !0);
  }
}), c_ = u_;
const [d_, xk] = /* @__PURE__ */ rt("ToastPositioner"), f_ = "toast.swipeStart", p_ = "toast.swipeMove", v_ = "toast.swipeCancel", h_ = "toast.swipeEnd", zr = "toast.viewportPause", Gr = "toast.viewportResume";
function ms(e, t, n) {
  const o = n.originalEvent.currentTarget, l = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && o.addEventListener(e, t, { once: !0 }), o.dispatchEvent(l);
}
function cc(e, t, n = 0) {
  const o = Math.abs(e.x), l = Math.abs(e.y), s = o > l;
  return t === "left" || t === "right" ? s && o > n : !s && l > n;
}
function _p(e) {
  const t = [];
  return Array.from(e.childNodes).forEach((o) => {
    if (o.nodeType === o.TEXT_NODE && o.textContent && t.push(o.textContent), og(o)) {
      const l = o.ariaHidden || o.hidden || o.style.display === "none", s = o.dataset.rekaToastAnnounceExclude === "";
      if (!l) if (s) {
        const i = o.dataset.rekaToastAnnounceAlt;
        i && t.push(i);
      } else t.push(..._p(o));
    }
  }), t;
}
const [Cp, m_] = /* @__PURE__ */ rt("ToastRoot");
var g_ = /* @__PURE__ */ ye({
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
    const n = e, o = t, { forwardRef: l, currentElement: s } = Ie(), { CollectionItem: i } = fl(), r = Ql(), a = D(null), c = D(null), u = $(() => typeof n.duration == "number" ? n.duration : r.duration.value), d = D(0), h = D(u.value), f = D(0), p = D(u.value), y = bg(() => {
      const x = Date.now() - d.value;
      p.value = Math.max(h.value - x, 0);
    }, { fpsLimit: 60 });
    function w(x) {
      x <= 0 || x === Number.POSITIVE_INFINITY || vt && (window.clearTimeout(f.value), d.value = Date.now(), f.value = window.setTimeout(_, x));
    }
    function _(x) {
      var L, z;
      const T = !(x != null && x.pointerType);
      ((L = s.value) == null ? void 0 : L.contains(et())) && T && ((z = r.viewport.value) == null || z.focus()), o("close");
    }
    const b = d_(null), v = at(null);
    he([s, () => {
      var x;
      return (x = n.toast) == null ? void 0 : x.updateKey;
    }], ([x]) => {
      v.value = x ? _p(x) : null;
    }, {
      flush: "post",
      immediate: !0
    });
    const g = /* @__PURE__ */ $n({
      seq: 0,
      height: 0,
      open: n.open
    }), E = $(() => r.getToastStack(g));
    function S() {
      const x = s.value;
      if (!x) return;
      const T = x.style.height;
      x.style.height = "auto", g.height = x.offsetHeight, x.style.height = T;
    }
    if (_g(s, S), he(() => {
      var x;
      return (x = n.toast) == null ? void 0 : x.updateKey;
    }, S, { flush: "post" }), he(() => n.open, (x, T) => {
      g.open = x, x && !T && r.reopenToast(g);
    }), n.type && !["foreground", "background"].includes(n.type)) {
      const x = "Invalid prop `type` supplied to `Toast`. Expected `foreground | background`.";
      throw new Error(x);
    }
    jt((x) => {
      const T = r.viewport.value;
      if (T) {
        const j = () => {
          n.open && w(h.value), y.resume(), o("resume");
        }, L = () => {
          const z = Date.now() - d.value;
          h.value = h.value - z, window.clearTimeout(f.value), y.pause(), o("pause");
        };
        T.addEventListener(zr, L), T.addEventListener(Gr, j), x(() => {
          T.removeEventListener(zr, L), T.removeEventListener(Gr, j);
        });
      }
    });
    const O = $(() => n.toast ? r.toastStore.getRestartKey(n.toast.id) : 0);
    he([
      () => n.open,
      u,
      O
    ], () => {
      vt && window.clearTimeout(f.value), h.value = u.value, n.open && !r.isClosePausedRef.value && w(u.value);
    }, { immediate: !0 }), Cf("Escape", (x) => {
      var j, L, z;
      const T = (L = (j = x.target) == null ? void 0 : j.closest) == null ? void 0 : L.call(j, "[data-dismissable-layer]");
      T && ((z = s.value) != null && z.contains(T)) || (x.stopPropagation(), o("escapeKeyDown", x), x.defaultPrevented || (x.preventDefault(), r.isFocusedToastEscapeKeyDownRef.value = !0, _()));
    }, { target: s });
    let A;
    return je(() => {
      r.onToastAdd(), A = r.registerToast(g), S();
    }), bt(() => {
      window.clearTimeout(f.value), r.onToastRemove(), A == null || A();
    }), m_({
      onClose: _,
      toast: ua(n, "toast")
    }), (x, T) => {
      var j;
      return C(), I(fe, null, [v.value ? (C(), G(c_, {
        key: ((j = e.toast) == null ? void 0 : j.updateKey) ?? 0,
        role: "alert",
        "aria-live": e.type === "foreground" ? "assertive" : "polite"
      }, {
        default: R(() => [(C(!0), I(fe, null, Le(v.value, (L, z) => (C(), I(fe, { key: z }, [ve(W(L), 1)], 64))), 128))]),
        _: 1
      }, 8, ["aria-live"])) : le("v-if", !0), m(r).viewport.value || m(b) ? (C(), G(yi, {
        key: 1,
        to: m(r).viewport.value ?? "body",
        disabled: !!m(b)
      }, [N(m(i), null, {
        default: R(() => {
          var L;
          return [N(m(Pe), ke({
            ref: m(l),
            tabindex: "0"
          }, x.$attrs, {
            as: e.as,
            "as-child": e.asChild,
            "data-state": e.open ? "open" : "closed",
            "data-swipe-direction": m(r).swipeDirection.value,
            "data-status": (L = e.toast) == null ? void 0 : L.status,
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
            onPointerdown: T[0] || (T[0] = Ge((z) => {
              m(r).disableSwipe.value || (a.value = {
                x: z.clientX,
                y: z.clientY
              });
            }, ["left"])),
            onPointermove: T[1] || (T[1] = (z) => {
              if (m(r).disableSwipe.value || !a.value) return;
              const Z = z.clientX - a.value.x, J = z.clientY - a.value.y, U = !!c.value, B = ["left", "right"].includes(m(r).swipeDirection.value), M = ["left", "up"].includes(m(r).swipeDirection.value) ? Math.min : Math.max, te = B ? M(0, Z) : 0, q = B ? 0 : M(0, J), X = z.pointerType === "touch" ? 10 : 2, K = {
                x: te,
                y: q
              }, $e = {
                originalEvent: z,
                delta: K
              };
              U ? (c.value = K, m(ms)(m(p_), (Me) => o("swipeMove", Me), $e)) : m(cc)(K, m(r).swipeDirection.value, X) ? (c.value = K, m(ms)(m(f_), (Me) => o("swipeStart", Me), $e), z.target.setPointerCapture(z.pointerId)) : (Math.abs(Z) > X || Math.abs(J) > X) && (a.value = null);
            }),
            onPointerup: T[2] || (T[2] = (z) => {
              if (m(r).disableSwipe.value) return;
              const Z = c.value, J = z.target;
              if (J.hasPointerCapture(z.pointerId) && J.releasePointerCapture(z.pointerId), c.value = null, a.value = null, Z) {
                const U = z.currentTarget, B = {
                  originalEvent: z,
                  delta: Z
                };
                m(cc)(Z, m(r).swipeDirection.value, m(r).swipeThreshold.value) ? m(ms)(m(h_), (M) => o("swipeEnd", M), B) : m(ms)(m(v_), (M) => o("swipeCancel", M), B), U == null || U.addEventListener("click", (M) => M.preventDefault(), { once: !0 });
              }
            })
          }), {
            default: R(() => [ae(x.$slots, "default", {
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
      })], 8, ["to", "disabled"])) : le("v-if", !0)], 64);
    };
  }
}), y_ = g_, b_ = /* @__PURE__ */ ye({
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
    const t = e, n = Cp(), { forwardRef: o } = Ie();
    return (l, s) => (C(), G(l_, { "as-child": "" }, {
      default: R(() => [N(m(Pe), ke(t, {
        ref: m(o),
        type: e.as === "button" ? "button" : void 0,
        onClick: m(n).onClose
      }), {
        default: R(() => [ae(l.$slots, "default")]),
        _: 3
      }, 16, ["type", "onClick"])]),
      _: 3
    }));
  }
}), w_ = b_, __ = /* @__PURE__ */ ye({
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
    Ie();
    const n = Cp(null);
    return (o, l) => {
      var s;
      return o.$slots.default || !((s = m(n)) != null && s.toast.value) || m(n).toast.value.description ? (C(), G(m(Pe), In(ke({ key: 0 }, t)), {
        default: R(() => [ae(o.$slots, "default", {}, () => {
          var i, r;
          return [ve(W((r = (i = m(n)) == null ? void 0 : i.toast.value) == null ? void 0 : r.description), 1)];
        })]),
        _: 3
      }, 16)) : le("v-if", !0);
    };
  }
}), C_ = __, x_ = /* @__PURE__ */ ye({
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
    const n = e, o = t, { forwardRef: l } = Ie(), s = /* @__PURE__ */ vn(n, "open", o, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), i = Ql(), r = $(() => n.toast ? n.toast.open : s.value), a = $(() => {
      var h;
      return ((h = n.toast) == null ? void 0 : h.type) ?? n.type;
    }), c = $(() => {
      var h, f;
      return ((h = n.toast) == null ? void 0 : h.status) === "loading" ? Number.POSITIVE_INFINITY : ((f = n.toast) == null ? void 0 : f.duration) ?? n.duration;
    });
    function u() {
      n.toast ? (i.toastStore.close(n.toast.id), o("update:open", !1)) : s.value = !1;
    }
    const d = D(!1);
    return he([() => n.toast, d], ([h, f]) => {
      h && !h.open && !f && i.toastStore.remove(h.id);
    }, { immediate: !0 }), (h, f) => (C(), G(m(dl), { present: e.forceMount || r.value }, {
      default: R(() => [N(y_, ke({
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
        default: R(({ remaining: p, duration: y }) => [ae(h.$slots, "default", {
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
}), k_ = x_, E_ = /* @__PURE__ */ ye({
  __name: "FocusProxy",
  emits: ["focusFromOutsideViewport"],
  setup(e, { emit: t }) {
    const n = t, o = Ql();
    return (l, s) => (C(), G(m(Ma), {
      tabindex: "0",
      style: { position: "fixed" },
      onFocus: s[0] || (s[0] = (i) => {
        var c;
        const r = i.relatedTarget;
        !((c = m(o).viewport.value) != null && c.contains(r)) && n("focusFromOutsideViewport");
      })
    }, {
      default: R(() => [ae(l.$slots, "default")]),
      _: 3
    }));
  }
}), dc = E_, S_ = /* @__PURE__ */ ye({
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
    const t = e, n = Dn(), { hotkey: o, label: l } = rn(t), { forwardRef: s, currentElement: i } = Ie(), { CollectionSlot: r, getItems: a } = fl(), c = Ql(), u = $(() => c.toastCount.value > 0), d = D(), h = D(), f = D(!1);
    let p = !1;
    const y = /Key/g, w = /Digit/g, _ = $(() => o.value.join("+").replace(y, "").replace(w, "")), b = D();
    let v = null;
    const g = at();
    let E;
    function S(J) {
      v = J, s(J);
    }
    const O = [
      "altKey",
      "ctrlKey",
      "metaKey",
      "shiftKey"
    ];
    function A(J, U) {
      return O.includes(U) ? J[U] : J.code === U || J.key === U;
    }
    bo("keydown", (J) => {
      var B;
      o.value.length !== 0 && o.value.every((M) => A(J, M)) && ((B = g.value) == null || B.focus());
    }), je(() => {
      c.onViewportChange(i.value), g.value = i.value, E = new MutationObserver(() => {
        const J = $a(v);
        J instanceof HTMLElement ? g.value = J : g.value && (c.focused.value = !1, x.value = !0, L() || j(g.value));
      }), E.observe(Jt(b), { childList: !0 });
    }), Ot(() => E == null ? void 0 : E.disconnect());
    const x = D(!1);
    he(g, (J) => {
      const U = c.viewport.value;
      if (!(!J || J === U)) {
        if (!U) {
          c.onViewportChange(J);
          return;
        }
        L() || j(U), c.focused.value = J.contains(et()), x.value = !0, c.onViewportChange(J);
      }
    }, { flush: "post" }), he([x, c.closingCount], ([J, U]) => {
      J && U === 0 && (c.hovering.value = !1, x.value = !1);
    }), he(u, (J) => {
      J || (c.hovering.value = !1, c.focused.value = !1, x.value = !1);
    });
    function T(J) {
      c.isClosePausedRef.value || (J == null || J.dispatchEvent(new CustomEvent(zr)), c.isClosePausedRef.value = !0);
    }
    function j(J) {
      c.isClosePausedRef.value && (J == null || J.dispatchEvent(new CustomEvent(Gr)), c.isClosePausedRef.value = !1);
    }
    function L() {
      return !c.disableWindowBlurPause.value && !document.hasFocus();
    }
    bo("focus", () => {
      f.value = !1;
      const J = g.value;
      u.value && J && (c.focused.value = J.contains(et())), z() || j(J);
    });
    function z() {
      const { focused: J, hovering: U, disableHoverPause: B, disableWindowBlurPause: M } = c;
      return J.value || p || !B.value && U.value && !x.value || !M.value && f.value;
    }
    he([c.disableHoverPause, c.disableWindowBlurPause], () => {
      u.value && (z() ? T(g.value) : j(g.value));
    }), jt((J) => {
      const U = g.value;
      if (u.value && U) {
        const B = () => T(U), M = () => {
          c.disableHoverPause.value || T(U);
        }, te = () => {
          f.value = !0, c.disableWindowBlurPause.value || T(U);
        }, q = () => j(U), X = () => {
          c.disableHoverPause.value && (p = !0, T(U));
        }, K = () => {
          p && (p = !1, z() || q());
        }, $e = (be) => {
          const Ae = !U.contains(be.relatedTarget), ot = c.disableWindowBlurPause.value && U.contains(et());
          Ae && !ot && (c.focused.value = !1, z() || q());
        }, Me = () => {
          x.value = !0;
          const be = U.contains(et()), Ae = !c.disableWindowBlurPause.value && f.value;
          !be && !p && !Ae && q();
        }, Te = () => {
          x.value = !1, c.hovering.value = !0;
        }, Ke = () => {
          c.focused.value = !0;
        }, Ce = (be) => {
          var We, Ue, k;
          const Ae = be.altKey || be.ctrlKey || be.metaKey;
          if (be.key === "Tab" && !Ae) {
            const P = et(), H = be.shiftKey;
            if (be.target === U && H) {
              (We = d.value) == null || We.focus();
              return;
            }
            const se = Z({ tabbingDirection: H ? "backwards" : "forwards" });
            Ts(Uf(se, P)) ? be.preventDefault() : H ? (Ue = d.value) == null || Ue.focus() : (k = h.value) == null || k.focus();
          }
        };
        U.addEventListener("focusin", B), U.addEventListener("focusin", Ke), U.addEventListener("focusout", $e), U.addEventListener("pointermove", M), U.addEventListener("pointermove", Te), U.addEventListener("pointerleave", Me), U.addEventListener("keydown", Ce), U.addEventListener("pointerdown", X), window.addEventListener("pointerup", K), window.addEventListener("pointercancel", K), window.addEventListener("blur", te), J(() => {
          U.removeEventListener("focusin", B), U.removeEventListener("focusin", Ke), U.removeEventListener("focusout", $e), U.removeEventListener("pointermove", M), U.removeEventListener("pointermove", Te), U.removeEventListener("pointerleave", Me), U.removeEventListener("keydown", Ce), U.removeEventListener("pointerdown", X), window.removeEventListener("pointerup", K), window.removeEventListener("pointercancel", K), window.removeEventListener("blur", te), p = !1, L() || j(U);
        });
      }
    });
    function Z({ tabbingDirection: J }) {
      const B = a().map((M) => M.ref).map((M) => {
        const te = [M, ...Zs(M)];
        return J === "forwards" ? te : te.reverse();
      });
      return (J === "forwards" ? B.reverse() : B).flat();
    }
    return (J, U) => (C(), G(m(Ey), {
      ref_key: "branchRef",
      ref: b,
      role: "region",
      "aria-label": m(l) === void 0 ? m(n)("toastViewportLabel", { hotkey: _.value }) : typeof m(l) == "string" ? m(l).replace("{hotkey}", _.value) : m(l)(_.value),
      tabindex: "-1",
      style: Nt({ pointerEvents: u.value ? void 0 : "none" })
    }, {
      default: R(() => [
        u.value ? (C(), G(dc, {
          key: 0,
          ref: (B) => {
            B && (d.value = m(Jt)(B));
          },
          onFocusFromOutsideViewport: U[0] || (U[0] = () => {
            const B = Z({ tabbingDirection: "forwards" });
            m(Ts)(B);
          })
        }, null, 512)) : le("v-if", !0),
        N(m(r), null, {
          default: R(() => [N(m(Pe), ke({
            ref: S,
            tabindex: "-1",
            as: e.as,
            "as-child": e.asChild,
            "data-expanded": m(c).expanded.value ? "" : void 0,
            style: { "--reka-toast-frontmost-height": m(c).frontmostHeight.value ? `${m(c).frontmostHeight.value}px` : void 0 }
          }, J.$attrs), {
            default: R(() => [ae(J.$slots, "default")]),
            _: 3
          }, 16, [
            "as",
            "as-child",
            "data-expanded",
            "style"
          ])]),
          _: 3
        }),
        u.value ? (C(), G(dc, {
          key: 1,
          ref: (B) => {
            B && (h.value = m(Jt)(B));
          },
          onFocusFromOutsideViewport: U[1] || (U[1] = () => {
            const B = Z({ tabbingDirection: "backwards" });
            m(Ts)(B);
          })
        }, null, 512)) : le("v-if", !0)
      ]),
      _: 3
    }, 8, ["aria-label", "style"]));
  }
}), O_ = S_;
const fc = Object.freeze({ tone: "success", duration: 0 }), T_ = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: fc.tone }, duration: { type: Number, default: fc.duration } },
  emits: ["dismiss"],
  setup(e) {
    return (t, n) => (C(), I(fe, null, [
      N(m(k_), {
        duration: e.duration || 1 / 0,
        class: "lab-toast",
        "data-tone": e.tone,
        "onUpdate:open": n[0] || (n[0] = (o) => !o && t.$emit("dismiss"))
      }, {
        default: R(() => [
          N(m(C_), null, {
            default: R(() => [
              ve(W(e.message), 1)
            ]),
            _: 1
          }),
          N(m(w_), { "aria-label": "بستن" }, {
            default: R(() => [...n[1] || (n[1] = [
              ve("×", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["duration", "data-tone"]),
      N(m(O_), { class: "lab-toasts" })
    ], 64));
  }
}, ur = { fa: { requestError: "درخواست انجام نشد. دوباره تلاش کنید.", logout: "خروج انجام نشد. دوباره تلاش کنید.", login: "ایمیل یا رمز عبور درست نیست.", signup: "ایجاد حساب کاربری ممکن نشد. اطلاعات فرم را بررسی کنید.", rate: "کمی صبر کنید و دوباره تلاش کنید.", connection: "ارتباط با سرور برقرار نشد. دوباره تلاش کنید." } }, pc = document.documentElement.lang, ii = ur[pc] ?? ur[pc.split("-")[0]] ?? ur.fa, xp = Symbol.for("carvanak.panel-feedback");
function Di() {
  return fn(xp);
}
class Kn extends Error {
}
async function kp(e) {
  var o;
  if (!((o = e.headers.get("content-type")) != null && o.startsWith("application/problem+json")))
    return "";
  const t = await e.json().catch(() => null);
  if (!(t != null && t.errorCode) || t.status !== e.status) return "";
  const n = document.documentElement.lang === "fa" ? t.messageFa || (e.headers.get("content-language") === "fa" ? t.detail : "") : t.detail;
  return typeof n == "string" ? n : "";
}
async function Wn(e) {
  if (!e.ok)
    throw new Kn(await kp(e) || ii.requestError);
}
const A_ = {
  class: "panel-feedback",
  dir: "rtl"
}, P_ = {
  __name: "PanelFeedback",
  setup(e) {
    const t = D([]);
    let n = 0;
    return rl(xp, (o) => {
      !o || t.value.some((l) => l.message === o) || t.value.push({ message: o, id: ++n });
    }), (o, l) => (C(), G(m(a_), { label: "پیام" }, {
      default: R(() => [
        ae(o.$slots, "default"),
        (C(), G(yi, { to: "body" }, [
          V("div", A_, [
            t.value.length ? (C(), G(T_, {
              key: t.value[0].id,
              message: t.value[0].message,
              tone: "danger",
              duration: 5500,
              onDismiss: l[0] || (l[0] = (s) => t.value.shift())
            }, null, 8, ["message"])) : le("", !0)
          ])
        ]))
      ]),
      _: 3
    }));
  }
}, cr = { fa: { title: "فهرست نقش‌ها", add: "افزودن نقش", edit: "ویرایش نقش", delete: "حذف نقش", view: "جزئیات نقش", name: "نام نقش", search: "جست‌وجوی مجوز", members: "کاربران", permissions: "مجوزها", empty: "مجوزی پیدا نشد.", invalid: "نام معتبر و حداقل یک مجوز انتخاب کنید.", failed: "عملیات انجام نشد. دوباره تلاش کنید." } }, vc = document.documentElement.lang, $t = cr[vc] ?? cr[vc.split("-")[0]] ?? cr.fa, R_ = {
  pagination: !0,
  size: !0,
  sort: !0,
  search: !0
}, Cl = Object.freeze({
  searchable: !0,
  grouped: !0,
  clearable: !0,
  multiple: !1,
  placeholder: "انتخاب کنید"
}), I_ = ["width", "height"], $_ = ["innerHTML"], F_ = ["href"], De = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = fn("carvanak-icons", typeof icons > "u" ? null : icons);
    return (n, o) => (C(), I("svg", {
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
      m(t) ? (C(), I("g", {
        key: 0,
        innerHTML: Object.hasOwn(m(t), e.name) ? m(t)[e.name] : null
      }, null, 8, $_)) : (C(), I("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, F_))
    ], 8, I_));
  }
};
function uo(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const M_ = {
  key: 0,
  class: "lab-caption"
}, D_ = ["disabled", "onClick"], L_ = ["disabled"], q_ = { key: 0 }, V_ = { key: 1 }, N_ = {
  key: 0,
  class: "lab-choice option-check",
  "aria-hidden": "true",
  inert: ""
}, Wa = {
  __name: "ComboBox",
  props: /* @__PURE__ */ Tt({
    showLabel: Boolean,
    label: String,
    options: Array,
    searchable: { type: Boolean, default: Cl.searchable },
    multiple: { type: Boolean, default: Cl.multiple },
    grouped: { type: Boolean, default: Cl.grouped },
    clearable: { type: Boolean, default: Cl.clearable },
    disabled: Boolean,
    required: Boolean,
    loading: Boolean,
    max: Number,
    navigation: Boolean,
    placeholder: { default: Cl.placeholder }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ Tt(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, o = D(), l = D(document.documentElement.dir || "rtl"), s = D(!1), i = D(!1);
    je(() => {
      var _, b, v, g;
      l.value = getComputedStyle(o.value.$el.closest(".lab-combo").parentElement).direction, s.value = !!((b = (_ = o.value) == null ? void 0 : _.$el) != null && b.closest(".page-size")), i.value = !!((g = (v = o.value) == null ? void 0 : v.$el) != null && g.closest("dialog"));
    });
    const r = Ut(e, "modelValue"), a = t, c = D(""), u = $(
      () => n.options.map(
        (_) => typeof _ == "string" ? { label: _, value: _ } : _
      )
    ), d = $(
      () => n.multiple ? r.value ?? [] : [r.value]
    ), h = $(() => {
      const _ = /* @__PURE__ */ new Map();
      for (const b of u.value) {
        if (!uo(b.label).includes(uo(c.value))) continue;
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
    return (_, b) => (C(), I(fe, null, [
      e.showLabel ? (C(), I("span", M_, W(e.label), 1)) : le("", !0),
      N(m(V0), {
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
        default: R(() => [
          N(m(B0), {
            ref_key: "anchor",
            ref: o,
            class: "lab-anchor"
          }, {
            default: R(() => [
              e.multiple ? (C(!0), I(fe, { key: 0 }, Le(d.value, (v) => (C(), I("button", {
                key: v,
                class: "lab-token",
                type: "button",
                disabled: e.disabled,
                onClick: Ge((g) => p(d.value.filter((E) => E !== v)), ["stop"])
              }, W(f(v)) + " × ", 9, D_))), 128)) : le("", !0),
              N(m(J0), {
                "aria-label": e.label,
                "aria-required": e.required,
                readonly: !e.searchable,
                "display-value": e.multiple ? () => "" : f,
                placeholder: e.multiple && d.value.length ? "" : e.placeholder,
                onInput: b[0] || (b[0] = (v) => y(v.target.value)),
                onKeydown: pt(w, ["backspace"])
              }, null, 8, ["aria-label", "aria-required", "readonly", "display-value", "placeholder"]),
              e.clearable && d.value.some((v) => v != null) ? (C(), I("button", {
                key: 1,
                type: "button",
                "aria-label": "پاک کردن انتخاب",
                disabled: e.disabled,
                onClick: b[1] || (b[1] = Ge((v) => p(e.multiple ? [] : null), ["stop"]))
              }, " × ", 8, L_)) : le("", !0),
              N(m(rw), { "aria-label": "گزینه‌ها" }, {
                default: R(() => [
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
          N(m(sw), { disabled: i.value }, {
            default: R(() => [
              N(m(W0), {
                class: lt(["lab-popup lab-options", { "lab-page-options": s.value }]),
                dir: l.value,
                position: "popper",
                "side-offset": 5,
                "collision-padding": 10
              }, {
                default: R(() => [
                  N(m(cw), null, {
                    default: R(() => [
                      e.loading ? (C(), I("p", q_, "در حال بارگذاری…")) : h.value.length ? (C(!0), I(fe, { key: 2 }, Le(h.value, ([v, g]) => (C(), G(m(Y0), { key: v }, {
                        default: R(() => [
                          v ? (C(), G(m(ow), { key: 0 }, {
                            default: R(() => [
                              ve(W(v), 1)
                            ]),
                            _: 2
                          }, 1024)) : le("", !0),
                          (C(!0), I(fe, null, Le(g, (E) => (C(), G(m(Q0), {
                            key: E.value,
                            value: E.value,
                            disabled: E.disabled || !!(e.multiple && e.max && d.value.length >= e.max && !d.value.includes(E.value))
                          }, {
                            default: R(() => [
                              e.multiple ? (C(), I("span", N_, [
                                N(m(bp), {
                                  as: "span",
                                  tabindex: "-1",
                                  "model-value": d.value.includes(E.value)
                                }, {
                                  default: R(() => [
                                    N(m(wp), null, {
                                      default: R(() => [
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
                              ])) : le("", !0),
                              ve(" " + W(E.label), 1),
                              !s.value && !e.multiple ? (C(), G(m(tw), { key: 1 }, {
                                default: R(() => [
                                  N(De, {
                                    name: "check",
                                    size: 14
                                  })
                                ]),
                                _: 1
                              })) : le("", !0)
                            ]),
                            _: 2
                          }, 1032, ["value", "disabled"]))), 128))
                        ]),
                        _: 2
                      }, 1024))), 128)) : (C(), I("p", V_, "نتیجه‌ای پیدا نشد"))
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
}, zo = {
  __name: "SelectBox",
  setup(e) {
    const t = D(), n = at([]), o = D(), l = D(""), s = D(!1), i = D(!1);
    let r = "";
    function a() {
      var p, y, w;
      const u = (p = t.value) == null ? void 0 : p.querySelector("select");
      if (!u) return;
      const d = Array.from(u.options, (_, b) => ({ label: _.label, value: b, disabled: _.disabled })), h = JSON.stringify(d);
      h !== r && (n.value = d, r = h), o.value = u.selectedIndex < 0 ? null : u.selectedIndex, s.value = u.disabled, i.value = u.required && !u.value;
      const f = u.closest("label");
      l.value = u.getAttribute("aria-label") || ((w = (y = f == null ? void 0 : f.firstChild) == null ? void 0 : y.textContent) == null ? void 0 : w.trim()) || u.name || "انتخاب";
    }
    function c(u) {
      const d = t.value.querySelector("select");
      d.selectedIndex = u, d.dispatchEvent(new Event("change", { bubbles: !0 })), ze(a);
    }
    return je(a), pn(a), (u, d) => (C(), I("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      V("span", {
        hidden: "",
        onChange: a,
        onInvalidCapture: d[0] || (d[0] = Ge((h) => {
          var f;
          return (f = t.value.querySelector("input")) == null ? void 0 : f.focus();
        }, ["prevent"]))
      }, [
        ae(u.$slots, "default")
      ], 32),
      N(Wa, {
        label: l.value,
        options: n.value,
        disabled: s.value,
        required: i.value,
        searchable: n.value.length > 6,
        grouped: !1,
        clearable: !1,
        "model-value": o.value,
        "onUpdate:modelValue": c
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, B_ = { class: "dt-photo" }, j_ = ["src", "alt"], hc = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, n = D(!1);
    return he(
      () => t.src,
      () => n.value = !1
    ), (o, l) => (C(), I("span", B_, [
      e.src && !n.value ? (C(), I("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: l[0] || (l[0] = (s) => n.value = !0)
      }, null, 40, j_)) : (C(), G(De, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function U_(e, t, { search: n = "", filters: o = {}, sort: l = [], locale: s = "fa" }) {
  const i = uo(n), r = t.filter((d) => d.searchable !== !1), a = [];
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
      } else if (uo(f)) {
        const p = uo(f);
        a.push((y) => uo(y[d]).includes(p));
      }
    }
  }
  const c = i || a.length ? e.filter(
    (d) => a.every((h) => h(d)) && (!i || r.some((h) => uo(d[h.key]).includes(i)))
  ) : e;
  if (!l.length) return c;
  const u = new Intl.Collator(s, {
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
function H_(e, t, n) {
  return n ? e.slice((t - 1) * n, t * n) : e;
}
function K_(e, t, n) {
  const o = e.find((s) => s.key === t), l = n ? e.slice() : [];
  return o ? o.desc ? l.filter((s) => s.key !== t) : n ? l.map((s) => s.key === t ? { key: t, desc: !0 } : s) : [{ key: t, desc: !0 }] : [...l, { key: t, desc: !1 }];
}
function W_(e, t) {
  const n = (l) => {
    let s = String(l ?? "");
    return typeof l != "number" && /^[\s\u0000-\u001f]*[=+\-@]/.test(s) && (s = "'" + s), '"' + s.replaceAll('"', '""') + '"';
  }, o = (l) => l.map(n).join(",");
  return "\uFEFF" + [
    o(t.map((l) => l.label)),
    ...e.map((l) => o(t.map((s) => l[s.key])))
  ].join(`\r
`);
}
function gs(e, t = {}) {
  const n = e.map((s) => s.key), o = (s) => Array.isArray(s) ? [...new Set(s.filter((i) => n.includes(i)))] : [], l = o(t == null ? void 0 : t.hidden);
  return {
    order: [.../* @__PURE__ */ new Set([...o(t == null ? void 0 : t.order), ...n])],
    hidden: l.length === n.length ? [] : l,
    pin: n.includes(t == null ? void 0 : t.pin) ? t.pin : null,
    widths: Object.fromEntries(
      e.map((s) => {
        var i;
        return [
          s.key,
          Math.min(
            600,
            Math.max(100, Number((i = t == null ? void 0 : t.widths) == null ? void 0 : i[s.key]) || s.width || 150)
          )
        ];
      })
    ),
    density: ["compact", "normal", "comfortable"].includes(t == null ? void 0 : t.density) ? t.density : "normal"
  };
}
const ho = ({ tone: e = "neutral", removeLabel: t }, { slots: n, emit: o }) => {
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
ho.props = ["tone", "removeLabel"];
ho.emits = ["remove"];
const nl = ({ tone: e = "info", toast: t, dismissible: n }, { slots: o, emit: l }) => {
  var s;
  return ft(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (s = o.default) == null ? void 0 : s.call(o),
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
nl.props = { tone: String, toast: Boolean, dismissible: Boolean };
nl.emits = ["dismiss"];
const Yr = ({ skeleton: e, label: t = "در حال بارگذاری" }) => ft("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  ft("span", { class: e ? "ck-hidden" : "ck-spin" }),
  ft("span", { class: e ? "ck-hidden" : "" }, t)
]);
Yr.props = { skeleton: Boolean, label: String };
const Ep = ({ items: e, label: t = "مسیر صفحه" }) => ft(
  "nav",
  { "aria-label": t, class: "ck-path" },
  e.map(
    ({ text: n, href: o, onClick: l }, s) => s === e.length - 1 ? ft("span", { "aria-current": "page" }, n) : ft("a", { href: o, onClick: l }, n)
  )
);
Ep.props = ["items", "label"];
const dr = Object.freeze({
  edges: !0,
  locale: "fa",
  siblings: 1
}), z_ = {
  __name: "Pagination",
  props: /* @__PURE__ */ Tt({
    total: Number,
    edges: { type: Boolean, default: dr.edges },
    siblings: { type: Number, default: dr.siblings },
    label: { default: "صفحه‌بندی" },
    locale: { default: dr.locale }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Ut(e, "modelValue");
    return (n, o) => (C(), G(m(Ew), {
      page: t.value,
      "onUpdate:page": o[0] || (o[0] = (l) => t.value = l),
      total: e.total,
      "items-per-page": 1,
      "aria-label": e.label,
      "show-edges": !1,
      "sibling-count": e.siblings
    }, {
      default: R(() => [
        N(m($w), { class: "ck-pages lab-pages" }, {
          default: R(({ items: l }) => [
            e.edges ? (C(), G(m(Ow), {
              key: 0,
              "aria-label": "اول"
            }, {
              default: R(() => [...o[1] || (o[1] = [
                V("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  V("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
                ], -1)
              ])]),
              _: 1
            })) : le("", !0),
            N(m(Vw), { "aria-label": "قبلی" }, {
              default: R(() => [
                N(De, { name: "chevron-left" })
              ]),
              _: 1
            }),
            (C(!0), I(fe, null, Le(l, (s, i) => (C(), I(fe, { key: i }, [
              s.type === "page" ? (C(), G(m(Mw), {
                key: 0,
                value: s.value,
                "aria-label": "صفحهٔ " + s.value.toLocaleString(e.locale)
              }, {
                default: R(() => [
                  ve(W(s.value.toLocaleString(e.locale)), 1)
                ]),
                _: 2
              }, 1032, ["value", "aria-label"])) : (C(), G(m(Cw), {
                key: 1,
                index: i
              }, {
                default: R(() => [...o[2] || (o[2] = [
                  ve("…", -1)
                ])]),
                _: 1
              }, 8, ["index"]))
            ], 64))), 128)),
            N(m(Lw), { "aria-label": "بعدی" }, {
              default: R(() => [
                N(De, { name: "chevron-left" })
              ]),
              _: 1
            }),
            e.edges ? (C(), G(m(Aw), {
              key: 1,
              "aria-label": "آخر"
            }, {
              default: R(() => [...o[3] || (o[3] = [
                V("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  V("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
                ], -1)
              ])]),
              _: 1
            })) : le("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["page", "total", "aria-label", "sibling-count"]));
  }
}, G_ = ["role"], Y_ = {
  "aria-hidden": "true",
  width: "100",
  height: "76",
  viewBox: "0 0 100 76",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": "2"
}, X_ = ["stroke"], J_ = {
  key: 0,
  d: "M69 40v7m0 5h.1"
}, Z_ = {
  key: 1,
  d: "m79 56 10 10"
}, Sp = {
  __name: "Empty",
  props: { title: String, error: Boolean },
  setup(e) {
    return (t, n) => (C(), I("div", {
      class: "lab-result",
      role: e.error ? "alert" : "status"
    }, [
      ae(t.$slots, "icon", {}, () => [
        (C(), I("svg", Y_, [
          n[1] || (n[1] = jd('<ellipse cx="49" cy="67" rx="38" ry="4" fill="var(--soft)"></ellipse><g stroke="var(--primary-text)"><path d="M22 20q0-5 5-5h13l6 7h27q5 0 5 5v30H22Z" fill="var(--primary-soft)"></path><rect x="30" y="12" width="37" height="41" rx="4" fill="var(--bg)" transform="rotate(-7 49 32)"></rect><path d="m38 23 19-2m-18 9 12-1" opacity=".6"></path><path d="M16 36q-1-4 4-4h52q4 0 5 4l4 24H25q-4 0-5-4Z" fill="var(--primary-soft)"></path></g><path d="M12 16h8m-4-4v8m62-8 3-4m3 11 5-1" stroke="var(--accent)"></path>', 3)),
          V("g", {
            stroke: e.error ? "var(--danger-text)" : "var(--primary-text)",
            "stroke-width": "3"
          }, [
            n[0] || (n[0] = V("circle", {
              cx: "69",
              cy: "46",
              r: "13",
              fill: "var(--bg)"
            }, null, -1)),
            e.error ? (C(), I("path", J_)) : (C(), I("path", Z_))
          ], 8, X_)
        ]))
      ]),
      V("strong", null, W(e.title), 1),
      ae(t.$slots, "default")
    ], 8, G_));
  }
}, Q_ = ["aria-label", "placeholder", "onKeydown"], e1 = ["aria-label"], Op = {
  __name: "SearchBox",
  props: /* @__PURE__ */ Tt({
    label: { default: "جست‌وجو" },
    clearLabel: String,
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = Ut(e, "modelValue"), o = D(n.value), l = D();
    let s;
    he(n, (c) => {
      clearTimeout(s), o.value = c;
    });
    function i() {
      clearTimeout(s), n.value = o.value;
    }
    function r() {
      o.value = "", i();
    }
    function a() {
      clearTimeout(s), s = setTimeout(i, t.delay);
    }
    return bt(() => clearTimeout(s)), (c, u) => (C(), I("div", {
      class: "ck-search",
      onClick: u[2] || (u[2] = (d) => l.value.focus())
    }, [
      ae(c.$slots, "default"),
      Et(V("input", {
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
          pt(Ge(i, ["prevent"]), ["enter"]),
          pt(Ge(r, ["prevent"]), ["esc"])
        ]
      }, null, 40, Q_), [
        [yo, o.value]
      ]),
      e.clearLabel && o.value ? (C(), I("button", {
        key: 0,
        type: "button",
        class: "clear-query",
        "aria-label": e.clearLabel,
        onClick: u[1] || (u[1] = (d) => {
          r(), l.value.focus();
        })
      }, [...u[3] || (u[3] = [
        V("svg", {
          "aria-hidden": "true",
          width: "16",
          height: "16",
          viewBox: "0 0 16 16"
        }, [
          V("path", {
            d: "M4 4l8 8m0-8-8 8",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round"
          })
        ], -1)
      ])], 8, e1)) : le("", !0)
    ]));
  }
}, fr = Object.freeze({
  tone: "primary",
  variant: "solid",
  size: "md",
  state: "normal"
}), t1 = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], n1 = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Ve = {
  __name: "Button",
  props: {
    type: { default: "button" },
    tone: { default: fr.tone },
    variant: { default: fr.variant },
    size: { default: fr.size },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, n) => (C(), I("button", {
      type: e.type,
      class: lt(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (C(), I("span", n1)) : ae(t.$slots, "icon", { key: 1 }),
      ae(t.$slots, "default")
    ], 10, t1));
  }
}, ys = Object.freeze({
  drawer: !1,
  header: !0,
  close: !0,
  footer: !0
}), o1 = {
  key: 0,
  class: "dialog-head"
}, l1 = { class: "dialog-body" }, s1 = {
  key: 2,
  class: "dialog-actions"
}, ol = {
  __name: "Overlay",
  props: /* @__PURE__ */ Tt({
    title: String,
    drawer: { type: Boolean, default: ys.drawer },
    header: { type: Boolean, default: ys.header },
    close: { type: Boolean, default: ys.close },
    footer: { type: Boolean, default: ys.footer },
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
    function l(s) {
      n != null && n.isConnected && (s.preventDefault(), n.focus());
    }
    return (s, i) => (C(), G(m(dy), {
      open: t.value,
      "onUpdate:open": i[0] || (i[0] = (r) => t.value = r)
    }, {
      default: R(() => [
        N(m(Ky), null, {
          default: R(() => [
            N(m(jy), { class: "lab-mask" }),
            N(m(qy), {
              class: lt(["lab-dialog", { "lab-drawer": e.drawer }]),
              "aria-describedby": void 0,
              onOpenAutoFocus: o,
              onCloseAutoFocus: l
            }, {
              default: R(() => [
                e.header && (e.title || e.close) ? (C(), I("div", o1, [
                  e.title ? (C(), G(m(Ju), { key: 0 }, {
                    default: R(() => [
                      ve(W(e.title), 1)
                    ]),
                    _: 1
                  })) : le("", !0),
                  e.close ? (C(), G(m(py), {
                    key: 1,
                    "aria-label": "بستن"
                  }, {
                    default: R(() => [...i[1] || (i[1] = [
                      ve("×", -1)
                    ])]),
                    _: 1
                  })) : le("", !0)
                ])) : le("", !0),
                !e.header || !e.title ? (C(), G(m(Ju), {
                  key: 1,
                  class: "dialog-hidden"
                }, {
                  default: R(() => [
                    ve(W(e.label), 1)
                  ]),
                  _: 1
                })) : le("", !0),
                V("div", l1, [
                  ae(s.$slots, "default")
                ]),
                e.footer && s.$slots.footer ? (C(), I("div", s1, [
                  ae(s.$slots, "footer")
                ])) : le("", !0)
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
}, i1 = { class: "lab-choice" }, r1 = { key: 0 }, Hl = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ Tt({ kind: String, mixed: Boolean }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Ut(e, "modelValue");
    return (n, o) => (C(), I("label", i1, [
      e.kind === "switch" ? (C(), G(m(Jw), ke({
        key: 0,
        modelValue: t.value,
        "onUpdate:modelValue": o[0] || (o[0] = (l) => t.value = l)
      }, n.$attrs), {
        default: R(() => [
          N(m(Qw))
        ]),
        _: 1
      }, 16, ["modelValue"])) : (C(), G(m(bp), ke({ key: 1 }, n.$attrs, {
        "model-value": e.mixed ? "indeterminate" : t.value,
        "onUpdate:modelValue": o[1] || (o[1] = (l) => t.value = l)
      }), {
        default: R(() => [
          N(m(wp), null, {
            default: R(() => [
              e.mixed ? (C(), I("span", r1, "−")) : (C(), G(De, {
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
}), a1 = Object.freeze({ calendar: "persian" }), Zn = 864e5, u1 = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), c1 = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), Lo = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function Li(e) {
  const {
    month: t,
    day: n,
    year: o
  } = Object.fromEntries(
    u1.formatToParts(e * Zn).map((l) => [l.type, Number(l.value)])
  );
  return { year: o, month: t, date: n };
}
const Xr = (e) => new Date(e * Zn).toISOString().slice(0, 10), bs = (e) => Date.parse(e + "T00:00:00Z") / Zn;
function pr() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / Zn;
}
function d1(e) {
  const { year: t, month: n, date: o } = Li(e);
  return Lo(
    [t, String(n).padStart(2, "0"), String(o).padStart(2, "0")].join(
      "/"
    )
  );
}
function qi(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / Zn;
  return n - Li(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const mc = qi(1200), gc = qi(1600) - 1, vr = (e) => (e % 7 + 12) % 7;
function Tp(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function f1(e) {
  const t = Tp(e);
  if (!t) return null;
  const [n, o, l] = t;
  if (n < 1200 || n > 1599 || o < 1 || o > 12 || l < 1 || l > 31) return null;
  const s = qi(n, o) + l - 1;
  return Li(s).month === o ? s : null;
}
const p1 = { months: c1, parts: Li, start: qi, display: d1, parse: f1 }, Ap = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * Zn);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / Zn;
  },
  display(e) {
    return Lo(Xr(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = Tp(e);
    if (!t) return null;
    const [n, o, l] = t;
    if (n < 1e3 || o < 1 || o > 12 || l < 1 || l > 31) return null;
    const s = Date.UTC(n, o - 1, l) / Zn;
    return Ap.parts(s).month === o ? s : null;
  }
}, v1 = { class: "ck-field" }, h1 = ["for"], m1 = { class: "ck-date" }, g1 = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], y1 = ["aria-label", "disabled"], b1 = ["id"], w1 = ["aria-label"], _1 = { class: "between" }, C1 = { class: "ck-month" }, x1 = ["disabled"], k1 = ["value"], E1 = ["value", "disabled"], S1 = ["value"], O1 = ["value"], T1 = ["disabled"], A1 = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], P1 = { class: "ck-actions" }, R1 = ["disabled"], yc = {
  __name: "DatePicker",
  props: /* @__PURE__ */ Tt({
    label: { default: "تاریخ" },
    calendar: { default: a1.calendar },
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
      () => t.calendar === "gregory" ? Ap : p1
    ), o = (M) => n.value.parts(M), l = (M, te) => n.value.start(M, te), s = (M) => n.value.display(M), i = (M) => n.value.parse(M), r = $(() => n.value.months), a = Ut(e, "modelValue"), c = zl(), u = D(), d = D(), h = D(""), f = D(""), p = D(pr()), y = D(pr()), w = $(
      () => t.min ? Math.max(mc, bs(t.min)) : mc
    ), _ = $(
      () => t.max ? Math.min(gc, bs(t.max)) : gc
    ), b = $(() => a.value ? bs(a.value) : null), v = $(() => o(p.value)), g = $(() => l(v.value.year, v.value.month)), E = $(
      () => v.value.month === 12 ? l(v.value.year + 1) : l(v.value.year, v.value.month + 1)
    ), S = $(
      () => Array.from(
        { length: Math.max(0, o(_.value).year - o(w.value).year + 1) },
        (M, te) => o(w.value).year + te
      )
    );
    function O(M) {
      return M >= w.value && M <= _.value;
    }
    function A(M = "") {
      var te;
      f.value = M, (te = d.value) == null || te.setCustomValidity(M);
    }
    function x(M) {
      A(
        M == null ? h.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : O(M) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    he(
      [a, d, n],
      ([M]) => {
        const te = M ? bs(M) : null;
        h.value = te === null ? "" : Number.isFinite(te) ? s(te) : M, M ? x(te) : A();
      },
      { immediate: !0 }
    ), he([w, _], () => x(i(h.value)));
    function T() {
      const M = i(h.value);
      x(M), f.value || (a.value = M === null ? "" : Xr(M), M !== null && (h.value = s(M)));
    }
    function j(M) {
      O(M) && (a.value = Xr(M), h.value = s(M), A(), u.value.close());
    }
    function L() {
      h.value = "", a.value = "", A(), u.value.close(), d.value.focus();
    }
    function z(M, te = !0) {
      p.value = Math.max(w.value, Math.min(_.value, M)), te && ze(() => {
        var q;
        return (q = u.value.querySelector('[tabindex="0"]')) == null ? void 0 : q.focus();
      });
    }
    function Z() {
      y.value = pr(), u.value.showModal(), z(Number.isFinite(b.value) ? b.value : y.value);
    }
    function J(M, te, q = !1) {
      const X = te === 12 ? l(M + 1) : l(M, te + 1);
      z(Math.min(l(M, te) + v.value.date - 1, X - 1), q);
    }
    function U(M, te = !1) {
      const { year: q, month: X } = o(M > 0 ? E.value : g.value - 1);
      J(q, X, te);
    }
    function B(M) {
      const te = p.value, q = getComputedStyle(u.value).direction === "rtl", X = {
        ArrowLeft: q ? 1 : -1,
        ArrowRight: q ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -vr(te),
        End: 6 - vr(te)
      }[M.key];
      if (X !== void 0) z(te + X);
      else if (["PageUp", "PageDown"].includes(M.key)) {
        const K = M.key === "PageUp" ? -1 : 1;
        M.shiftKey ? J(v.value.year + K, v.value.month, !0) : U(K, !0);
      } else return;
      M.preventDefault();
    }
    return (M, te) => (C(), I("div", v1, [
      V("label", { for: m(c) }, W(e.label), 9, h1),
      V("div", m1, [
        Et(V("input", {
          ref_key: "input",
          ref: d,
          id: m(c),
          "onUpdate:modelValue": te[0] || (te[0] = (q) => h.value = q),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!f.value,
          "aria-describedby": m(c) + "hint",
          onInput: te[1] || (te[1] = (q) => A()),
          onInvalid: te[2] || (te[2] = (q) => x(i(h.value))),
          onBlur: T,
          onKeydown: [
            pt(Ge(T, ["prevent"]), ["enter"]),
            pt(Ge(Z, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, g1), [
          [yo, h.value]
        ]),
        V("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || w.value > _.value,
          onClick: Z
        }, [...te[10] || (te[10] = [
          V("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            V("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            V("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, y1)
      ]),
      V("small", {
        id: m(c) + "hint",
        "aria-live": "polite",
        class: lt({ "ck-error": f.value })
      }, W(f.value || "سال / ماه / روز"), 11, b1),
      V("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: u,
        "aria-label": "انتخاب " + e.label,
        onClick: te[9] || (te[9] = Ge((q) => u.value.close(), ["self"]))
      }, [
        V("div", null, [
          V("div", _1, [
            V("strong", null, W(e.label), 1),
            V("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: te[3] || (te[3] = (q) => u.value.close())
            }, " × ")
          ]),
          V("div", C1, [
            V("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: g.value <= w.value,
              onClick: te[4] || (te[4] = (q) => U(-1))
            }, " ‹ ", 8, x1),
            N(zo, null, {
              default: R(() => [
                V("select", {
                  "aria-label": "ماه",
                  value: v.value.month,
                  onChange: te[5] || (te[5] = (q) => J(v.value.year, +q.target.value))
                }, [
                  (C(!0), I(fe, null, Le(r.value, (q, X) => (C(), I("option", {
                    key: q,
                    value: X + 1,
                    disabled: X + 1 < (v.value.year === o(w.value).year ? o(w.value).month : 1) || X + 1 > (v.value.year === o(_.value).year ? o(_.value).month : 12)
                  }, W(q), 9, E1))), 128))
                ], 40, k1)
              ]),
              _: 1
            }),
            N(zo, null, {
              default: R(() => [
                V("select", {
                  "aria-label": "سال",
                  value: v.value.year,
                  onChange: te[6] || (te[6] = (q) => J(+q.target.value, v.value.month))
                }, [
                  (C(!0), I(fe, null, Le(S.value, (q) => (C(), I("option", {
                    key: q,
                    value: q
                  }, W(m(Lo)(q)), 9, O1))), 128))
                ], 40, S1)
              ]),
              _: 1
            }),
            V("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: E.value > _.value,
              onClick: te[7] || (te[7] = (q) => U(1))
            }, " › ", 8, T1)
          ]),
          V("div", {
            class: "ck-grid",
            onKeydown: B
          }, [
            (C(), I(fe, null, Le(["ش", "ی", "د", "س", "چ", "پ", "ج"], (q) => V("small", { key: q }, W(q), 1)), 64)),
            (C(!0), I(fe, null, Le(m(vr)(g.value), (q) => (C(), I("span", {
              key: "pad" + q
            }))), 128)),
            (C(!0), I(fe, null, Le(E.value - g.value, (q) => (C(), I("button", {
              type: "button",
              key: q,
              "aria-label": m(Lo)(q) + " " + r.value[v.value.month - 1] + " " + m(Lo)(v.value.year),
              tabindex: g.value + q - 1 === p.value ? 0 : -1,
              disabled: !O(g.value + q - 1),
              "aria-current": g.value + q - 1 === y.value ? "date" : void 0,
              "aria-pressed": g.value + q - 1 === b.value,
              onClick: (X) => j(g.value + q - 1)
            }, W(m(Lo)(q)), 9, A1))), 128))
          ], 32),
          V("div", P1, [
            V("button", {
              type: "button",
              disabled: !O(y.value),
              onClick: te[8] || (te[8] = (q) => j(y.value))
            }, " امروز", 8, R1),
            e.required ? le("", !0) : (C(), I("button", {
              key: 0,
              type: "button",
              onClick: L
            }, " پاک کردن "))
          ])
        ])
      ], 8, w1)
    ]));
  }
}, I1 = { class: "ck-field" }, $1 = ["aria-required", "id", "aria-describedby", "aria-invalid"], F1 = ["value"], M1 = ["aria-required", "id", "aria-describedby", "aria-invalid"], D1 = ["aria-required", "id", "aria-describedby", "aria-invalid"], L1 = ["id", "role"], q1 = { key: 1 }, Gt = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = Ut(e, "modelValue"), n = zl();
    return (o, l) => (C(), I("div", I1, [
      N(m(vw), { for: m(n) }, {
        default: R(() => [
          ve(W(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (C(), G(zo, { key: 0 }, {
        default: R(() => [
          Et(V("select", ke(o.$attrs, {
            "aria-required": !!o.$attrs.required || o.$attrs.required === "",
            id: m(n),
            "onUpdate:modelValue": l[0] || (l[0] = (s) => t.value = s),
            "aria-describedby": m(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (C(!0), I(fe, null, Le(e.options, (s) => (C(), I("option", {
              key: s,
              value: s
            }, W(s), 9, F1))), 128))
          ], 16, $1), [
            [Wo, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? Et((C(), I("textarea", ke({ key: 1 }, o.$attrs, {
        "aria-required": !!o.$attrs.required || o.$attrs.required === "",
        id: m(n),
        "onUpdate:modelValue": l[1] || (l[1] = (s) => t.value = s),
        "aria-describedby": m(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, M1)), [
        [yo, t.value]
      ]) : Et((C(), I("input", ke({ key: 2 }, o.$attrs, {
        "aria-required": !!o.$attrs.required || o.$attrs.required === "",
        id: m(n),
        "onUpdate:modelValue": l[2] || (l[2] = (s) => t.value = s),
        "aria-describedby": m(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, D1)), [
        [Sa, t.value]
      ]),
      ae(o.$slots, "action", { id: m(n) }),
      Et(V("small", {
        id: m(n) + "-hint",
        class: lt({ "ck-error": e.error }),
        role: e.error ? "alert" : e.help ? "status" : void 0
      }, [
        !e.error && e.help ? ae(o.$slots, "hintIcon", { key: 0 }) : le("", !0),
        ve(W(e.error || e.help), 1),
        e.counter && !e.error && o.$attrs.maxlength ? (C(), I("span", q1, W(String(t.value ?? "").length) + " از " + W(o.$attrs.maxlength) + " نویسه", 1)) : le("", !0)
      ], 10, L1), [
        [Dt, e.error || e.help || e.counter]
      ])
    ]));
  }
}), V1 = { key: 0 }, N1 = { key: 1 }, B1 = { class: "row" }, j1 = {
  __name: "TableFilters",
  props: /* @__PURE__ */ Tt({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ Tt(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, o = Ut(e, "modelValue"), l = t, s = D({});
    he(o, (r) => {
      r && (s.value = Object.fromEntries(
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
    function i() {
      const r = {};
      for (const [a, c] of Object.entries(s.value))
        c != null && (typeof c == "object" ? Object.values(c).some((u) => u != null && u !== "") : String(c).trim()) && (r[a] = c);
      l("apply", r), o.value = !1;
    }
    return (r, a) => (C(), G(ol, {
      modelValue: o.value,
      "onUpdate:modelValue": a[1] || (a[1] = (c) => o.value = c),
      drawer: "",
      title: "فیلتر ستون‌ها"
    }, {
      default: R(() => [
        o.value ? (C(), I("form", {
          key: 0,
          class: "lab-filter",
          onSubmit: Ge(i, ["prevent"])
        }, [
          (C(!0), I(fe, null, Le(e.columns, (c) => (C(), I(fe, {
            key: c.key
          }, [
            c.options ? (C(), I("div", V1, [
              N(Wa, {
                "show-label": "",
                modelValue: s.value[c.key],
                "onUpdate:modelValue": (u) => s.value[c.key] = u,
                label: c.label,
                options: c.options,
                searchable: "",
                multiple: "",
                grouped: !1,
                clearable: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])
            ])) : c.type === "date" || c.type === "number" ? (C(), I("fieldset", N1, [
              V("legend", null, W(c.label), 1),
              c.type === "date" ? (C(), I(fe, { key: 0 }, [
                N(yc, {
                  label: "از تاریخ",
                  modelValue: s.value[c.key].min,
                  "onUpdate:modelValue": (u) => s.value[c.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                N(yc, {
                  label: "تا تاریخ",
                  min: s.value[c.key].min,
                  modelValue: s.value[c.key].max,
                  "onUpdate:modelValue": (u) => s.value[c.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (C(), I(fe, { key: 1 }, [
                N(Gt, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: s.value[c.key].min,
                  "onUpdate:modelValue": (u) => s.value[c.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                N(Gt, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: s.value[c.key].min,
                  modelValue: s.value[c.key].max,
                  "onUpdate:modelValue": (u) => s.value[c.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (C(), G(Gt, {
              key: 2,
              label: c.label,
              modelValue: s.value[c.key],
              "onUpdate:modelValue": (u) => s.value[c.key] = u
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          V("div", B1, [
            N(Ve, { type: "submit" }, {
              default: R(() => [...a[2] || (a[2] = [
                ve("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            N(Ve, {
              variant: "ghost",
              onClick: a[0] || (a[0] = (c) => {
                l("apply", {}), o.value = !1;
              })
            }, {
              default: R(() => [...a[3] || (a[3] = [
                ve("پاک کردن همه", -1)
              ])]),
              _: 1
            })
          ])
        ], 32)) : le("", !0)
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}, U1 = ["data-view", "data-density"], H1 = { class: "dt-head" }, K1 = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, W1 = ["title", "aria-label", "aria-pressed", "onClick"], z1 = {
  key: 0,
  class: "dt-tools dt-primary"
}, G1 = ["value"], Y1 = { key: 0 }, X1 = ["aria-expanded"], J1 = { class: "lab-layout" }, Z1 = { key: 0 }, Q1 = { key: 1 }, eC = { key: 1 }, tC = ["disabled", "aria-pressed", "onClick"], nC = ["disabled", "aria-label", "onClick"], oC = ["disabled", "aria-label", "onClick"], lC = { key: 3 }, sC = { class: "layout-actions" }, iC = {
  key: 3,
  class: "dt-tools"
}, rC = ["onClick"], aC = {
  key: 4,
  class: "dt-tools dt-selection"
}, uC = {
  key: 5,
  class: "dt-cardtools"
}, cC = { key: 0 }, dC = ["disabled", "checked", "indeterminate"], fC = ["onClick"], pC = {
  key: 6,
  class: "dt-records"
}, vC = ["onClick"], hC = { class: "dt-record-top" }, mC = ["type", "name", "aria-label", "checked", "onChange"], gC = { class: "dt-record-title" }, yC = {
  key: 2,
  class: "record-actions"
}, bC = ["aria-expanded", "onClick"], wC = {
  key: 1,
  class: "dt-description"
}, _C = ["aria-label", "aria-busy"], CC = ["aria-label"], xC = {
  key: 0,
  style: { width: "48px" }
}, kC = {
  key: 1,
  style: { width: "48px" }
}, EC = {
  key: 0,
  scope: "col"
}, SC = ["disabled", "checked", "indeterminate"], OC = {
  key: 1,
  class: "ck-hidden"
}, TC = {
  key: 1,
  scope: "col"
}, AC = ["aria-sort"], PC = ["onClick", "title"], RC = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], IC = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, $C = { key: 0 }, FC = ["onClick"], MC = { key: 0 }, DC = ["type", "name", "aria-label", "checked", "onChange"], LC = { key: 1 }, qC = ["aria-label", "aria-expanded", "onClick"], VC = {
  key: 2,
  class: "dt-actions"
}, NC = { class: "record-actions" }, BC = { key: 0 }, jC = ["colspan"], UC = { class: "dt-message" }, HC = {
  key: 9,
  class: "dt-message"
}, KC = {
  key: 10,
  class: "dt-message"
}, WC = {
  key: 11,
  class: "dt-foot"
}, zC = {
  key: 0,
  class: "page-size"
}, GC = ["value"], YC = { "aria-live": "polite" }, Pp = {
  __name: "DataTable",
  props: /* @__PURE__ */ Tt({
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
    const n = vd(), o = e, l = t;
    function s(oe, ee) {
      var F;
      !oe.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((F = window.getSelection()) != null && F.toString()) && l("open", ee);
    }
    const i = Ut(e, "selected"), r = $(() => ({
      ...R_,
      ...o.features
    })), a = D(!1), c = zl(), u = D(1), d = D(o.sizes[0]), h = D(""), f = D({}), p = D([]), y = D(/* @__PURE__ */ new Set()), w = D(!1), _ = D(!1), b = at({ rows: [], total: 0 }), v = D(!1), g = D(!1), E = D(0), S = $(() => o.loading || v.value), O = $(
      () => o.error || (g.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), A = (oe) => oe.toLocaleString(o.locale), x = (oe) => oe[o.rowKey], T = $(
      () => o.columns.filter((oe) => oe.filterable !== !1)
    ), j = $((oe) => {
      const ee = {
        locale: o.locale,
        search: r.value.search ? h.value : "",
        sort: r.value.sort ? p.value : [],
        filters: r.value.filters ? { ...f.value } : {}
      };
      return oe && oe.search === ee.search && oe.locale === ee.locale && JSON.stringify(oe.sort) === JSON.stringify(ee.sort) && JSON.stringify(oe.filters) === JSON.stringify(ee.filters) ? oe : ee;
    }), L = $(() => [...o.sizes].sort((oe, ee) => oe - ee)), z = $(() => r.value.pagination ? d.value : 0);
    he(
      [j, z],
      () => {
        u.value = 1, y.value.clear();
      },
      { flush: "sync" }
    ), he(
      () => o.sizes,
      (oe) => {
        oe.includes(d.value) || (d.value = oe[0]);
      }
    ), he(
      () => r.value.selection,
      () => i.value = []
    ), he(
      () => r.value.multiSort,
      (oe) => {
        oe || (p.value = p.value.slice(0, 1));
      }
    );
    const Z = $(
      () => o.loadPage ? b.value.rows : U_(o.rows, o.columns, j.value)
    ), J = $(
      () => o.loadPage ? b.value.total : Z.value.length
    ), U = $(
      () => z.value ? Math.max(1, Math.ceil(J.value / z.value)) : 1
    );
    he([u], () => y.value.clear()), he(U, (oe) => {
      u.value > oe && (u.value = oe);
    });
    const B = $(
      () => o.loadPage ? Z.value : H_(Z.value, u.value, z.value)
    );
    he(B, (oe) => l("visible", oe), { immediate: !0 }), he(
      [() => o.loadPage, j, u, z, E],
      async ([oe, ee, F, Oe], _t, ml) => {
        if (v.value = !1, g.value = !1, !oe) return;
        const lo = new AbortController();
        ml(() => lo.abort()), v.value = !0;
        try {
          const so = await oe(
            {
              ...ee,
              sort: JSON.parse(JSON.stringify(ee.sort)),
              filters: JSON.parse(JSON.stringify(ee.filters)),
              page: F,
              size: Oe
            },
            lo.signal
          );
          if (lo.signal.aborted) return;
          if (!Array.isArray(so.rows) || !Number.isSafeInteger(so.total) || so.total < 0)
            throw Error("Invalid page");
          b.value = so, l("loaded", so.total);
        } catch (so) {
          lo.signal.aborted || (g.value = !0, l("load-error", so));
        } finally {
          lo.signal.aborted || (v.value = !1);
        }
      },
      { immediate: !0 }
    );
    function M() {
      E.value++, l("retry");
    }
    const te = $(() => new Set(i.value)), q = $(
      () => B.value.filter((oe) => te.value.has(x(oe))).length
    );
    function X(oe) {
      const ee = new Set(i.value);
      for (const F of B.value)
        oe ? ee.add(x(F)) : ee.delete(x(F));
      i.value = [...ee];
    }
    function K(oe, ee) {
      const F = x(oe);
      i.value = r.value.selection === "single" ? [F] : ee ? [...i.value, F] : i.value.filter((Oe) => Oe !== F);
    }
    function $e(oe) {
      y.value.has(oe) ? y.value.delete(oe) : y.value.add(oe);
    }
    const Me = $(
      () => o.storageKey && r.value.persist ? "ck:table:1:" + o.storageKey : null
    ), Te = D(!0);
    function Ke() {
      try {
        return Me.value ? JSON.parse(localStorage.getItem(Me.value)) : null;
      } catch {
        return Te.value = !1, null;
      }
    }
    const Ce = Ke();
    o.sizes.includes(Ce == null ? void 0 : Ce.size) && (d.value = Ce.size);
    const be = D(gs(o.columns, Ce));
    he(Me, () => {
      Te.value = !0;
      const oe = Ke();
      be.value = gs(o.columns, oe), d.value = o.sizes.includes(oe == null ? void 0 : oe.size) ? oe.size : o.sizes[0];
    }), he(
      () => o.columns,
      (oe) => be.value = gs(oe, be.value)
    );
    const Ae = D(!1);
    he(
      [be, d, Ae],
      ([oe, ee, F]) => {
        if (Me.value && !F)
          try {
            localStorage.setItem(Me.value, JSON.stringify({ ...oe, size: ee })), Te.value = !0;
          } catch {
            Te.value = !1;
          }
      },
      { deep: !0 }
    );
    const ot = $(
      () => ["density", "hide", "reorder", "pin"].some((oe) => r.value[oe])
    ), We = $(() => new Map(o.columns.map((oe) => [oe.key, oe]))), Ue = $(() => r.value.pin ? be.value.pin : null), k = $(() => (r.value.reorder ? be.value.order : [...We.value.keys()]).filter((ee) => !r.value.hide || !be.value.hidden.includes(ee)).map((ee) => We.value.get(ee)).sort((ee, F) => +(F.key === Ue.value) - +(ee.key === Ue.value))), P = $(() => k.value.map((oe) => oe.key)), H = $(() => r.value.csv || r.value.sort && r.value.multiSort && !n.sortTools), ne = $(
      () => +!!r.value.selection + +!!r.value.details + +!!r.value.actions
    ), Q = $(() => {
      const oe = r.value.reorder ? be.value.order : [...We.value.keys()];
      return Ue.value ? [Ue.value, ...oe.filter((ee) => ee !== Ue.value)] : oe;
    });
    function se(oe, ee) {
      const F = [...Q.value];
      !F[oe + ee] || F[oe] === Ue.value || F[oe + ee] === Ue.value || (F.splice(oe + ee, 0, ...F.splice(oe, 1)), be.value.order = F);
    }
    function pe(oe) {
      oe.some((ee) => We.value.has(ee)) && (be.value.hidden = be.value.order.filter((ee) => !oe.includes(ee)), be.value.hidden.includes(Ue.value) && (be.value.pin = null));
    }
    function ce() {
      be.value = gs(o.columns), d.value = o.sizes[0];
    }
    function ue(oe) {
      return r.value.resize ? be.value.widths[oe.key] : oe.width || 150;
    }
    function re(oe, ee) {
      be.value.widths[oe.key] = Math.max(100, Math.min(600, ee));
    }
    function xe(oe) {
      return getComputedStyle(oe).direction === "rtl";
    }
    function me(oe, ee) {
      const F = oe.currentTarget, Oe = xe(F) ? -1 : 1, _t = ue(ee), ml = oe.clientX;
      F.setPointerCapture(oe.pointerId), Ae.value = !0, F.onpointermove = (lo) => re(ee, _t + Oe * (lo.clientX - ml)), F.onlostpointercapture = () => {
        F.onpointermove = null, Ae.value = !1;
      };
    }
    function we(oe) {
      return j.value.sort.find((ee) => ee.key === oe.key);
    }
    function Y() {
      p.value = [];
    }
    function ie(oe, ee) {
      p.value = K_(
        p.value,
        oe.key,
        r.value.multiSort && (ee.shiftKey || a.value)
      );
    }
    function de() {
      const oe = W_(
        o.loadPage ? B.value : Z.value,
        k.value.filter((F) => F.exportable !== !1)
      ), ee = document.createElement("a");
      ee.href = URL.createObjectURL(
        new Blob([oe], { type: "text/csv;charset=utf-8" })
      ), ee.download = o.title + ".csv", ee.click(), setTimeout(() => URL.revokeObjectURL(ee.href), 1e3);
    }
    const ge = D(), Se = D(1 / 0), Re = D(""), Ne = D(!1), Be = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, ht = $(() => k.value.reduce(
      (oe, ee) => oe + ue(ee),
      ne.value * 48 + (r.value.actions ? o.actionWidth - 48 : 0)
    )), Ht = $(
      () => o.views.length === 1 && o.views[0] === "table" ? Se.value < Math.min(ht.value, 768) && !r.value.details : Se.value < 580 && o.views.includes("cards")
    ), Ze = $(
      () => o.views.includes(Re.value) ? Re.value : Ht.value ? "cards" : o.views[0] || "table"
    );
    let ut;
    je(() => {
      o.views.includes("table") && (ut = new ResizeObserver(
        ([oe]) => Se.value = oe.contentRect.width
      ), ut.observe(ge.value));
    }), bt(() => ut == null ? void 0 : ut.disconnect());
    const Kt = $(() => o.imageKey && r.value.images !== !1), wt = D("");
    return (oe, ee) => (C(), I("section", {
      ref_key: "host",
      ref: ge,
      class: lt(["dt", { "dt-more": Ne.value }]),
      "data-view": Ze.value,
      "data-density": r.value.density ? be.value.density : "normal"
    }, [
      V("div", H1, [
        V("h2", null, W(e.title), 1),
        e.views.length > 1 ? (C(), I("div", K1, [
          (C(!0), I(fe, null, Le(e.views, (F) => (C(), I("button", {
            type: "button",
            key: F,
            title: Be[F][0],
            "aria-label": Be[F][0],
            "aria-pressed": Ze.value === F,
            onClick: (Oe) => Re.value = F
          }, [
            N(De, {
              name: Be[F][1],
              size: 17
            }, null, 8, ["name"]),
            V("span", null, W(Be[F][0]), 1)
          ], 8, W1))), 128))
        ])) : le("", !0),
        r.value.sort && r.value.multiSort && Ze.value === "table" ? ae(oe.$slots, "sortTools", {
          key: 1,
          clear: Y,
          orders: j.value.sort
        }) : le("", !0),
        ae(oe.$slots, "toolbar")
      ]),
      r.value.search || r.value.filters || ot.value || r.value.csv || r.value.sort && (r.value.multiSort || Ze.value !== "table") ? (C(), I("div", z1, [
        r.value.search ? (C(), G(Op, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: h.value,
          "onUpdate:modelValue": ee[0] || (ee[0] = (F) => h.value = F),
          label: "جست‌وجو در " + e.title
        }, {
          default: R(() => [
            N(De, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["clear-label", "delay", "modelValue", "label"])) : le("", !0),
        Ze.value !== "table" && r.value.sort ? (C(), G(zo, {
          key: 1,
          class: "dt-sort"
        }, {
          default: R(() => [
            Et(V("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": ee[1] || (ee[1] = (F) => wt.value = F),
              onChange: ee[2] || (ee[2] = (F) => {
                wt.value ? ie(We.value.get(wt.value), F) : p.value = [], wt.value = "";
              })
            }, [
              ee[19] || (ee[19] = V("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (C(!0), I(fe, null, Le(k.value.filter((F) => F.sortable !== !1), (F) => (C(), I("option", {
                key: F.key,
                value: F.key
              }, W(F.label) + " " + W(we(F) ? we(F).desc ? "↓" : "↑" : ""), 9, G1))), 128))
            ], 544), [
              [Wo, wt.value]
            ])
          ]),
          _: 1
        })) : le("", !0),
        r.value.filters ? (C(), G(Ve, {
          key: 2,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": _.value,
          onClick: ee[3] || (ee[3] = (F) => {
            _.value = !_.value, w.value = !1, Ne.value = !1;
          })
        }, {
          default: R(() => [
            N(De, {
              name: "funnel",
              size: 16
            }),
            ee[20] || (ee[20] = ve("فیلتر ", -1)),
            Object.keys(f.value).length ? (C(), I("span", Y1, W(A(Object.keys(f.value).length)), 1)) : le("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : le("", !0),
        H.value ? (C(), I("button", {
          key: 3,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": Ne.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: ee[4] || (ee[4] = (F) => {
            Ne.value = !Ne.value, w.value = !1, _.value = !1;
          })
        }, [
          N(De, { name: "ellipsis" })
        ], 8, X1)) : le("", !0),
        r.value.sort && r.value.multiSort && !oe.$slots.sortTools ? Et((C(), G(Ve, {
          key: 4,
          class: "dt-extra",
          "aria-pressed": a.value,
          size: "sm",
          variant: a.value ? "soft" : "outline",
          onClick: ee[5] || (ee[5] = (F) => a.value = !a.value)
        }, {
          default: R(() => [
            N(De, {
              name: "list-filter",
              size: 16
            }),
            ee[21] || (ee[21] = ve("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [Dt, Ne.value]
        ]) : le("", !0),
        ot.value ? Et((C(), G(Ve, {
          key: 5,
          class: lt({ "dt-extra": H.value }),
          size: "sm",
          variant: "outline",
          "aria-expanded": w.value,
          onClick: ee[6] || (ee[6] = (F) => {
            w.value = !w.value, _.value = !1;
          })
        }, {
          default: R(() => [
            N(De, {
              name: "sliders-horizontal",
              size: 16
            }),
            ee[22] || (ee[22] = ve("نمایش", -1))
          ]),
          _: 1
        }, 8, ["class", "aria-expanded"])), [
          [Dt, Ne.value || !H.value]
        ]) : le("", !0),
        r.value.csv ? Et((C(), G(Ve, {
          key: 6,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: S.value || !!O.value || !B.value.length,
          onClick: de
        }, {
          default: R(() => [
            N(De, {
              name: "download",
              size: 16
            }),
            ve(W(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [Dt, Ne.value]
        ]) : le("", !0)
      ])) : le("", !0),
      r.value.filters ? (C(), G(j1, {
        key: 1,
        modelValue: _.value,
        "onUpdate:modelValue": ee[7] || (ee[7] = (F) => _.value = F),
        columns: T.value,
        filters: f.value,
        onApply: ee[8] || (ee[8] = (F) => f.value = F)
      }, null, 8, ["modelValue", "columns", "filters"])) : le("", !0),
      w.value ? ae(oe.$slots, "displaySettings", {
        key: 2,
        pinned: Ue.value,
        ordered: Q.value,
        shown: P.value,
        choose: pe,
        prefs: be.value,
        features: r.value,
        move: se,
        reset: ce,
        saved: Te.value,
        close: () => w.value = !1
      }, () => [
        N(ol, {
          drawer: "",
          title: "تنظیمات نمایش",
          "model-value": !0,
          "onUpdate:modelValue": ee[11] || (ee[11] = (F) => w.value = !1)
        }, {
          default: R(() => [
            V("div", J1, [
              r.value.density ? (C(), I("label", Z1, [
                ee[24] || (ee[24] = ve("تراکم ردیف‌ها ", -1)),
                N(zo, null, {
                  default: R(() => [
                    Et(V("select", {
                      "aria-label": "تراکم ردیف‌ها",
                      "onUpdate:modelValue": ee[9] || (ee[9] = (F) => be.value.density = F)
                    }, [...ee[23] || (ee[23] = [
                      V("option", { value: "compact" }, "فشرده", -1),
                      V("option", { value: "normal" }, "معمولی", -1),
                      V("option", { value: "comfortable" }, "باز", -1)
                    ])], 512), [
                      [Wo, be.value.density]
                    ])
                  ]),
                  _: 1
                })
              ])) : le("", !0),
              r.value.hide || r.value.reorder || r.value.pin ? (C(), I("strong", Q1, "چیدمان ستون‌ها")) : le("", !0),
              r.value.hide || r.value.reorder || r.value.pin ? (C(), G(af, {
                key: 2,
                tag: "div",
                name: "position",
                class: "lab-positions"
              }, {
                default: R(() => [
                  (C(!0), I(fe, null, Le(Q.value, (F, Oe) => (C(), I("div", {
                    key: F,
                    class: "lab-position"
                  }, [
                    r.value.hide ? (C(), G(Hl, {
                      key: 0,
                      "model-value": P.value.includes(F),
                      disabled: P.value.length === 1 && P.value.includes(F),
                      "onUpdate:modelValue": (_t) => pe(_t ? [...P.value, F] : P.value.filter((ml) => ml !== F))
                    }, {
                      default: R(() => [
                        ve(W(We.value.get(F).label), 1)
                      ]),
                      _: 2
                    }, 1032, ["model-value", "disabled", "onUpdate:modelValue"])) : (C(), I("span", eC, W(We.value.get(F).label), 1)),
                    r.value.pin ? (C(), I("button", {
                      key: 2,
                      disabled: r.value.hide && be.value.hidden.includes(F),
                      "aria-pressed": be.value.pin === F,
                      onClick: (_t) => be.value.pin = be.value.pin === F ? null : F
                    }, W(be.value.pin === F ? "آزاد کردن" : "ثابت"), 9, tC)) : le("", !0),
                    r.value.reorder ? (C(), I(fe, { key: 3 }, [
                      V("button", {
                        disabled: !Oe || Q.value[Oe - 1] === Ue.value,
                        "aria-label": "بالا بردن " + We.value.get(F).label,
                        onClick: (_t) => se(Oe, -1)
                      }, "↑", 8, nC),
                      V("button", {
                        disabled: F === Ue.value || Oe === Q.value.length - 1,
                        "aria-label": "پایین بردن " + We.value.get(F).label,
                        onClick: (_t) => se(Oe, 1)
                      }, "↓", 8, oC)
                    ], 64)) : le("", !0)
                  ]))), 128))
                ]),
                _: 1
              })) : le("", !0),
              Te.value ? le("", !0) : (C(), I("p", lC, "ذخیرهٔ محلی در دسترس نیست.")),
              V("div", sC, [
                N(Ve, {
                  variant: "ghost",
                  onClick: ce
                }, {
                  default: R(() => [...ee[25] || (ee[25] = [
                    ve("بازنشانی نمایش", -1)
                  ])]),
                  _: 1
                }),
                N(Ve, {
                  onClick: ee[10] || (ee[10] = (F) => w.value = !1)
                }, {
                  default: R(() => [...ee[26] || (ee[26] = [
                    ve("پایان", -1)
                  ])]),
                  _: 1
                })
              ])
            ])
          ]),
          _: 1
        })
      ]) : le("", !0),
      Object.keys(j.value.filters).length ? (C(), I("div", iC, [
        (C(!0), I(fe, null, Le(Object.keys(j.value.filters), (F) => {
          var Oe;
          return C(), I("button", {
            type: "button",
            class: "pill",
            key: F,
            onClick: (_t) => delete f.value[F]
          }, W((Oe = We.value.get(F)) == null ? void 0 : Oe.label) + " × ", 9, rC);
        }), 128))
      ])) : le("", !0),
      i.value.length && r.value.selection ? (C(), I("div", aC, [
        V("strong", null, W(A(i.value.length)) + " انتخاب", 1),
        r.value.bulk && !S.value && !O.value ? ae(oe.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : le("", !0),
        V("button", {
          type: "button",
          onClick: ee[12] || (ee[12] = (F) => i.value = [])
        }, "لغو انتخاب")
      ])) : le("", !0),
      Ze.value !== "table" && (r.value.selection === "multiple" || j.value.sort.length) ? (C(), I("div", uC, [
        r.value.selection === "multiple" ? (C(), I("label", cC, [
          V("input", {
            type: "checkbox",
            disabled: S.value || !!O.value || !B.value.length,
            checked: !!B.value.length && q.value === B.value.length,
            indeterminate: q.value > 0 && q.value < B.value.length,
            onChange: ee[13] || (ee[13] = (F) => X(F.target.checked))
          }, null, 40, dC),
          ee[27] || (ee[27] = ve(" انتخاب صفحه", -1))
        ])) : le("", !0),
        (C(!0), I(fe, null, Le(j.value.sort, (F) => (C(), I("button", {
          key: F.key,
          type: "button",
          class: "pill",
          onClick: (Oe) => ie(We.value.get(F.key), Oe)
        }, W(We.value.get(F.key).label) + " " + W(F.desc ? "↓" : "↑"), 9, fC))), 128)),
        j.value.sort.length ? (C(), I("button", {
          key: 1,
          type: "button",
          onClick: ee[14] || (ee[14] = (F) => p.value = [])
        }, " پاک کردن ترتیب ")) : le("", !0)
      ])) : le("", !0),
      Ze.value !== "table" && !S.value && !O.value && B.value.length ? (C(), I("div", pC, [
        (C(!0), I(fe, null, Le(B.value, (F) => (C(), I("article", {
          onClick: (Oe) => s(Oe, F),
          key: x(F),
          class: lt({ "dt-chosen": te.value.has(x(F)) })
        }, [
          V("div", hC, [
            r.value.selection ? (C(), I("input", {
              key: 0,
              type: r.value.selection === "single" ? "radio" : "checkbox",
              name: m(c),
              "aria-label": "انتخاب " + x(F),
              checked: te.value.has(x(F)),
              onChange: (Oe) => K(F, Oe.target.checked)
            }, null, 40, mC)) : le("", !0),
            Kt.value ? (C(), G(hc, {
              key: 1,
              src: F[e.imageKey],
              alt: F[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : le("", !0),
            V("div", gC, [
              ae(oe.$slots, "heading", { row: F }, () => [
                ae(oe.$slots, "cell-" + k.value[0].key, {
                  row: F,
                  value: F[k.value[0].key]
                }, () => [
                  V("bdi", null, W(k.value[0].format ? k.value[0].format(F[k.value[0].key]) : F[k.value[0].key] ?? "—"), 1)
                ])
              ])
            ]),
            r.value.actions ? (C(), I("div", yC, [
              ae(oe.$slots, "actions", { row: F })
            ])) : le("", !0)
          ]),
          V("dl", null, [
            (C(!0), I(fe, null, Le(k.value.slice(1), (Oe) => (C(), I("div", {
              key: Oe.key
            }, [
              V("dt", null, W(Oe.label), 1),
              V("dd", null, [
                ae(oe.$slots, "cell-" + Oe.key, {
                  row: F,
                  value: F[Oe.key]
                }, () => [
                  V("bdi", null, W(Oe.format ? Oe.format(F[Oe.key]) : F[Oe.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          r.value.details ? (C(), I("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": y.value.has(x(F)),
            onClick: (Oe) => $e(x(F))
          }, [
            ve(W(y.value.has(x(F)) ? "بستن جزئیات" : "جزئیات"), 1),
            N(De, {
              name: "chevron-down",
              size: 15
            })
          ], 8, bC)) : le("", !0),
          r.value.details && y.value.has(x(F)) ? (C(), I("div", wC, [
            ae(oe.$slots, "details", { row: F })
          ])) : le("", !0)
        ], 10, vC))), 128))
      ])) : le("", !0),
      Ze.value === "table" ? (C(), I("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": S.value
      }, [
        V("table", {
          "aria-label": e.title,
          class: lt({ "dt-sticky": r.value.sticky }),
          style: Nt({
            width: ht.value + "px"
          })
        }, [
          V("colgroup", null, [
            r.value.selection ? (C(), I("col", xC)) : le("", !0),
            r.value.details ? (C(), I("col", kC)) : le("", !0),
            (C(!0), I(fe, null, Le(k.value, (F) => (C(), I("col", {
              key: F.key,
              style: Nt({ width: ue(F) + "px" })
            }, null, 4))), 128)),
            r.value.actions ? (C(), I("col", {
              key: 2,
              style: Nt({ width: e.actionWidth + "px" })
            }, null, 4)) : le("", !0)
          ]),
          V("thead", null, [
            V("tr", null, [
              r.value.selection ? (C(), I("th", EC, [
                r.value.selection === "multiple" ? (C(), I("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: S.value || !!O.value || !B.value.length,
                  checked: !!B.value.length && q.value === B.value.length,
                  indeterminate: q.value > 0 && q.value < B.value.length,
                  onChange: ee[15] || (ee[15] = (F) => X(F.target.checked))
                }, null, 40, SC)) : (C(), I("span", OC, "انتخاب"))
              ])) : le("", !0),
              r.value.details ? (C(), I("th", TC, [...ee[28] || (ee[28] = [
                V("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : le("", !0),
              (C(!0), I(fe, null, Le(k.value, (F) => {
                var Oe;
                return C(), I("th", {
                  key: F.key,
                  scope: "col",
                  class: lt({ "dt-pin": Ue.value === F.key }),
                  "aria-sort": we(F) && ((Oe = j.value.sort[0]) == null ? void 0 : Oe.key) === F.key ? we(F).desc ? "descending" : "ascending" : void 0
                }, [
                  r.value.sort && F.sortable !== !1 ? (C(), I("button", {
                    key: 0,
                    type: "button",
                    onClick: (_t) => ie(F, _t),
                    title: r.value.multiSort ? "با Shift چند ستون را مرتب کنید" : F.label
                  }, [
                    ae(oe.$slots, "sortLabel", {
                      column: F,
                      order: we(F),
                      rank: j.value.sort.indexOf(we(F)) + 1,
                      multi: a.value && r.value.multiSort
                    }, () => [
                      ve(W(F.label) + " ", 1),
                      V("span", null, W(we(F) ? we(F).desc ? "↓" : "↑" : "") + W(we(F) && p.value.length > 1 ? A(p.value.indexOf(we(F)) + 1) : ""), 1)
                    ])
                  ], 8, PC)) : (C(), I(fe, { key: 1 }, [
                    ve(W(F.label), 1)
                  ], 64)),
                  r.value.resize && F.resizable !== !1 ? (C(), I("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + F.label,
                    "aria-valuenow": ue(F),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Ge((_t) => me(_t, F), ["prevent"]),
                    onKeydown: [
                      pt(Ge((_t) => re(F, ue(F) + (xe(_t.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      pt(Ge((_t) => re(F, ue(F) + (xe(_t.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, RC)) : le("", !0)
                ], 10, AC);
              }), 128)),
              r.value.actions ? (C(), I("th", IC, [
                V("span", null, W(e.locale === "en" ? "Actions" : "عملیات"), 1)
              ])) : le("", !0)
            ])
          ]),
          !S.value && !O.value ? (C(), I("tbody", $C, [
            (C(!0), I(fe, null, Le(B.value, (F) => (C(), I(fe, {
              key: x(F)
            }, [
              V("tr", {
                onClick: (Oe) => s(Oe, F),
                class: lt({ "dt-chosen": te.value.has(x(F)) })
              }, [
                r.value.selection ? (C(), I("td", MC, [
                  V("input", {
                    type: r.value.selection === "single" ? "radio" : "checkbox",
                    name: m(c),
                    "aria-label": "انتخاب " + x(F),
                    checked: te.value.has(x(F)),
                    onChange: (Oe) => K(F, Oe.target.checked)
                  }, null, 40, DC)
                ])) : le("", !0),
                r.value.details ? (C(), I("td", LC, [
                  V("button", {
                    type: "button",
                    "aria-label": "جزئیات " + x(F),
                    "aria-expanded": y.value.has(x(F)),
                    onClick: (Oe) => $e(x(F))
                  }, [
                    N(De, {
                      name: y.value.has(x(F)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, qC)
                ])) : le("", !0),
                (C(!0), I(fe, null, Le(k.value, (Oe) => (C(), I("td", {
                  key: Oe.key,
                  class: lt({ "dt-pin": Ue.value === Oe.key })
                }, [
                  Kt.value && Oe.key === k.value[0].key ? (C(), G(hc, {
                    key: 0,
                    src: F[e.imageKey],
                    alt: F[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : le("", !0),
                  ae(oe.$slots, "cell-" + Oe.key, {
                    row: F,
                    value: F[Oe.key]
                  }, () => [
                    V("bdi", null, W(Oe.format ? Oe.format(F[Oe.key]) : F[Oe.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                r.value.actions ? (C(), I("td", VC, [
                  V("div", NC, [
                    ae(oe.$slots, "actions", { row: F })
                  ])
                ])) : le("", !0)
              ], 10, FC),
              r.value.details && y.value.has(x(F)) ? (C(), I("tr", BC, [
                V("td", {
                  colspan: k.value.length + ne.value
                }, [
                  ae(oe.$slots, "details", { row: F })
                ], 8, jC)
              ])) : le("", !0)
            ], 64))), 128))
          ])) : le("", !0),
          S.value ? ae(oe.$slots, "loadingRows", {
            key: 1,
            columns: k.value,
            features: r.value,
            size: d.value
          }) : le("", !0)
        ], 14, CC)
      ], 8, _C)) : le("", !0),
      S.value ? ae(oe.$slots, "loading", {
        key: 8,
        view: Ze.value,
        columns: k.value,
        features: r.value,
        photo: Kt.value,
        size: d.value
      }, () => [
        V("div", UC, [
          N(m(Yr), { skeleton: "" }),
          N(m(Yr))
        ])
      ]) : O.value ? (C(), I("div", HC, [
        ae(oe.$slots, "failure", {
          error: O.value,
          retry: M
        }, () => [
          N(m(nl), { tone: "danger" }, {
            default: R(() => [
              ve(W(O.value), 1)
            ]),
            _: 1
          }),
          N(Ve, {
            size: "sm",
            onClick: M
          }, {
            default: R(() => [...ee[29] || (ee[29] = [
              ve("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : B.value.length ? le("", !0) : (C(), I("div", KC, [
        N(m(Sp), { title: "نتیجه‌ای پیدا نشد" }, {
          default: R(() => [
            h.value || Object.keys(j.value.filters).length ? (C(), G(Ve, {
              key: 0,
              variant: "soft",
              onClick: ee[16] || (ee[16] = (F) => {
                f.value = {}, h.value = "";
              })
            }, {
              default: R(() => [
                ve(W(h.value && !Object.keys(j.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : le("", !0)
          ]),
          _: 1
        })
      ])),
      r.value.pagination ? (C(), I("div", WC, [
        r.value.size ? (C(), I("label", zC, [
          ee[30] || (ee[30] = ve("ردیف ", -1)),
          N(zo, null, {
            default: R(() => [
              Et(V("select", {
                "onUpdate:modelValue": ee[17] || (ee[17] = (F) => d.value = F),
                "aria-label": "تعداد ردیف"
              }, [
                (C(!0), I(fe, null, Le(L.value, (F) => (C(), I("option", {
                  key: F,
                  value: F
                }, W(A(F)), 9, GC))), 128))
              ], 512), [
                [Wo, d.value]
              ])
            ]),
            _: 1
          })
        ])) : le("", !0),
        V("span", YC, W(A(J.value ? (u.value - 1) * d.value + 1 : 0)) + " تا " + W(A(Math.min(u.value * d.value, J.value))) + " از " + W(A(J.value)), 1),
        N(m(z_), {
          class: "dt-pager",
          total: U.value,
          modelValue: u.value,
          "onUpdate:modelValue": ee[18] || (ee[18] = (F) => u.value = F),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])
      ])) : le("", !0)
    ], 10, U1));
  }
}, yn = {
  create: { label: "ایجاد", tone: "success", icon: "plus" },
  save: { label: "ثبت", tone: "success", icon: "check" },
  approve: { label: "تأیید", tone: "success", icon: "check" },
  view: { label: "مشاهده", tone: "info", icon: "eye" },
  edit: { label: "ویرایش", tone: "warning", icon: "pencil" },
  reject: { label: "رد", tone: "danger", icon: "x" },
  delete: { label: "حذف", tone: "danger", icon: "trash" },
  favorite: { label: "نشان‌کردن", tone: "accent", icon: "star" },
  cancel: { label: "انصراف", tone: "neutral", icon: "x" }
}, Vi = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [o, l] of t)
    n[o] = l;
  return n;
}, XC = { key: 0 }, JC = { key: 1 }, ZC = { key: 1 }, QC = { key: 3 }, ex = {
  __name: "accessmanager",
  setup(e) {
    const t = "/admin/api/modules/accessmanager/roles", n = Di(), o = D([]), l = D([]), s = D(!1), i = D(""), r = D(!1), a = D("view"), c = D({ scopes: [] }), u = D(""), d = D(!1), h = [
      { key: "name", label: $t.name, width: 230 },
      { key: "members", label: $t.members, width: 106 },
      { key: "count", label: $t.permissions, width: 106 }
    ], f = {
      users: "کاربران",
      read: "مشاهده",
      profile: "ویرایش نمایه",
      suspend: "غیرفعال‌سازی",
      write: "ویرایش",
      increment: "افزایش",
      counter: "شمارنده"
    }, p = (S) => f[S] || S, y = $(() => ["edit", "add"].includes(a.value)), w = $(() => {
      const S = /* @__PURE__ */ new Map();
      for (const O of /* @__PURE__ */ new Set([...l.value, ...c.value.scopes])) {
        if (!y.value && !c.value.scopes.includes(O)) continue;
        const [A, x] = O.replace(/^plugin\./, "").split(".");
        [p(A), p(x), O].join(" ").toLowerCase().includes(u.value.trim().toLowerCase()) && (S.has(A) || S.set(A, []), S.get(A).push({
          key: O,
          label: p(x),
          active: l.value.includes(O)
        }));
      }
      return [...S].map(([O, A]) => ({
        group: O,
        items: A,
        keys: A.filter((x) => x.active).map((x) => x.key)
      }));
    });
    function _(S, O) {
      const A = new Set(c.value.scopes);
      for (const x of S) O ? A.add(x) : A.delete(x);
      if (A.size > 64) {
        n($t.invalid);
        return;
      }
      c.value.scopes = [...A];
    }
    function b(S, O = { name: "", scopes: [] }) {
      a.value = S, u.value = "", c.value = { ...O, scopes: [...O.scopes] }, r.value = !0;
    }
    function v(S) {
      return S instanceof Kn ? S.message : $t.failed;
    }
    async function g() {
      s.value = !0, i.value = "";
      try {
        const S = await fetch(t, { cache: "no-store" });
        await Wn(S);
        const O = await S.json();
        o.value = O.roles.map((A) => ({ ...A, count: A.scopes.length })), l.value = O.available || [];
      } catch (S) {
        i.value = v(S), n(i.value);
      } finally {
        s.value = !1;
      }
    }
    je(g);
    async function E() {
      if (d.value || a.value === "view") return;
      const { id: S, name: O, scopes: A } = c.value;
      if (y.value && (!O.trim() || new TextEncoder().encode(O.trim()).length > 150 || !A.length || /^(owner|superadmin)$/i.test(O.trim()))) {
        n($t.invalid);
        return;
      }
      d.value = !0;
      try {
        const x = await fetch(t + (S ? "/" + encodeURIComponent(S) : ""), {
          method: { add: "POST", edit: "PUT", delete: "DELETE" }[a.value],
          headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
          body: y.value ? JSON.stringify({ name: O.trim(), scopes: A }) : void 0
        });
        await Wn(x), r.value = !1, await g();
      } catch (x) {
        n(v(x));
      } finally {
        d.value = !1;
      }
    }
    return (S, O) => (C(), I(fe, null, [
      N(Pp, {
        columns: h,
        title: m($t).title,
        rows: o.value,
        error: i.value,
        loading: s.value,
        "action-width": 122,
        features: { actions: !0, hide: !0, reorder: !0, density: !0 },
        onOpen: O[1] || (O[1] = (A) => b("view", A)),
        onRetry: g
      }, {
        toolbar: R(() => [
          N(Ve, {
            tone: "success",
            variant: "soft",
            onClick: O[0] || (O[0] = (A) => b("add"))
          }, {
            default: R(() => [
              ve(W(m($t).add), 1),
              N(De, { name: "plus" })
            ]),
            _: 1
          })
        ]),
        "cell-name": R(({ row: A }) => [
          N(Ve, {
            variant: "ghost",
            tone: "info",
            onClick: Ge((x) => b("view", A), ["stop"])
          }, {
            default: R(() => [
              V("bdi", null, W(A.name), 1)
            ]),
            _: 2
          }, 1032, ["onClick"])
        ]),
        actions: R(({ row: A }) => [
          (C(), I(fe, null, Le(["edit", "delete"], (x) => N(Ve, {
            key: x,
            size: "sm",
            tone: m(yn)[x].tone,
            variant: "soft",
            "icon-label": m($t)[x] + " " + A.name,
            disabled: x === "delete" && A.members > 0,
            title: x === "delete" && A.members ? "ابتدا نقش کاربران را تغییر دهید" : m($t)[x],
            onClick: Ge((T) => b(x, A), ["stop"])
          }, {
            icon: R(() => [
              N(De, {
                name: m(yn)[x].icon,
                size: 16
              }, null, 8, ["name"])
            ]),
            _: 2
          }, 1032, ["tone", "icon-label", "disabled", "title", "onClick"])), 64))
        ]),
        _: 1
      }, 8, ["title", "rows", "error", "loading"]),
      N(ol, {
        modelValue: r.value,
        "onUpdate:modelValue": O[5] || (O[5] = (A) => r.value = A),
        title: m($t)[a.value],
        drawer: a.value !== "delete"
      }, xi({
        default: R(() => [
          a.value === "delete" ? (C(), I("p", XC, [
            O[6] || (O[6] = ve(" نقش «", -1)),
            V("bdi", null, W(c.value.name), 1),
            O[7] || (O[7] = ve("» حذف شود؟ ", -1))
          ])) : (C(), I("form", {
            key: 1,
            id: "access-form",
            class: "role-form",
            onSubmit: Ge(E, ["prevent"])
          }, [
            y.value ? (C(), G(Gt, {
              key: 0,
              modelValue: c.value.name,
              "onUpdate:modelValue": O[2] || (O[2] = (A) => c.value.name = A),
              label: m($t).name,
              required: "",
              maxlength: "150",
              placeholder: "مثلاً اپراتور فروش"
            }, null, 8, ["modelValue", "label"])) : (C(), I("strong", JC, [
              V("bdi", null, W(c.value.name), 1),
              ve(" · " + W(c.value.members) + " کاربر", 1)
            ])),
            y.value ? (C(), G(Op, {
              key: 2,
              modelValue: u.value,
              "onUpdate:modelValue": O[3] || (O[3] = (A) => u.value = A),
              label: m($t).search
            }, null, 8, ["modelValue", "label"])) : le("", !0),
            V("small", null, W(c.value.scopes.length.toLocaleString("fa")) + " مجوز انتخاب شده", 1),
            (C(!0), I(fe, null, Le(w.value, (A) => (C(), I("section", {
              key: A.group
            }, [
              y.value && A.keys.length ? (C(), G(Hl, {
                key: 0,
                "model-value": A.keys.every((x) => c.value.scopes.includes(x)),
                mixed: A.keys.some((x) => c.value.scopes.includes(x)) && !A.keys.every((x) => c.value.scopes.includes(x)),
                "onUpdate:modelValue": (x) => _(A.keys, x)
              }, {
                default: R(() => [
                  ve(W(p(A.group)), 1)
                ]),
                _: 2
              }, 1032, ["model-value", "mixed", "onUpdate:modelValue"])) : (C(), I("strong", ZC, W(p(A.group)), 1)),
              V("div", {
                class: "role-keys",
                style: Nt({ "--rows": Math.ceil(A.items.length / 2) })
              }, [
                (C(!0), I(fe, null, Le(A.items, (x) => (C(), G(Hl, {
                  key: x.key,
                  "model-value": c.value.scopes.includes(x.key),
                  disabled: !y.value || !x.active,
                  "onUpdate:modelValue": (T) => _([x.key], T)
                }, {
                  default: R(() => [
                    V("bdi", null, W(x.label), 1),
                    ve(W(x.active ? "" : " (غیرفعال)"), 1)
                  ]),
                  _: 2
                }, 1032, ["model-value", "disabled", "onUpdate:modelValue"]))), 128))
              ], 4)
            ]))), 128)),
            w.value.length ? le("", !0) : (C(), I("p", QC, W(m($t).empty), 1))
          ], 32))
        ]),
        _: 2
      }, [
        a.value !== "view" ? {
          name: "footer",
          fn: R(() => [
            N(Ve, {
              variant: "soft",
              tone: "neutral",
              disabled: d.value,
              onClick: O[4] || (O[4] = (A) => r.value = !1)
            }, {
              default: R(() => [...O[8] || (O[8] = [
                ve("انصراف", -1)
              ])]),
              _: 1
            }, 8, ["disabled"]),
            N(Ve, {
              busy: d.value,
              variant: "soft",
              tone: y.value ? "success" : "danger",
              onClick: E
            }, {
              default: R(() => [
                ve(W(y.value ? "ذخیره" : "حذف"), 1)
              ]),
              _: 1
            }, 8, ["busy", "tone"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["modelValue", "title", "drawer"])
    ], 64));
  }
}, tx = /* @__PURE__ */ Vi(ex, [["__scopeId", "data-v-5cf21162"]]), hr = { fa: { loadError: "دریافت فهرست کاربران ممکن نشد. دوباره تلاش کنید.", pending: "در انتظار تأیید", active: "فعال", disabled: "غیرفعال", profileError: "خواندن نمایه ممکن نشد.", decodeError: "تصویر قابل خواندن نیست.", removeError: "حذف تصویر انجام نشد.", longName: "نام کامل با فاصله حداکثر ۹۰ نویسه و ۱۵۰ بایت است.", roleError: "دریافت نقش‌های قابل واگذاری ممکن نشد. دوباره تلاش کنید.", nameError: "نام معتبر وارد کنید.", phoneError: "شماره همراه ۱۱ رقمی با ۰۹ شروع می‌شود.", emailError: "ایمیل معتبر وارد کنید.", passwordError: "رمز باید حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت باشد.", confirmationError: "رمز و تکرار آن یکسان نیستند.", saveError: "ذخیره انجام نشد. دوباره تلاش کنید." } }, bc = document.documentElement.lang, Ct = hr[bc] ?? hr[bc.split("-")[0]] ?? hr.fa, mr = Object.freeze({
  maxMB: 8,
  maxFiles: 5,
  automatic: !1
}), nx = ["multiple", "accept"], ox = { key: 0 }, lx = { key: 1 }, sx = {
  key: 0,
  role: "alert"
}, ix = ["data-state"], rx = ["src", "onError"], ax = { class: "between" }, ux = { role: "status" }, cx = { dir: "ltr" }, dx = {
  key: 2,
  class: "row"
}, fx = {
  key: 2,
  role: "status"
}, px = { key: 3 }, vx = {
  __name: "UploadDemo",
  props: {
    preview: Boolean,
    upload: Function,
    single: Boolean,
    automatic: { type: Boolean, default: mr.automatic },
    maxFiles: { type: Number, default: mr.maxFiles },
    extensions: String,
    destination: String,
    maxMB: { type: Number, default: mr.maxMB }
  },
  emits: ["complete"],
  setup(e, { emit: t }) {
    const n = e, o = t, l = D([]), s = D(), i = D(!1), r = D(!1), a = D([]);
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
      if (i.value = !1, a.value = [], n.single && _.length > 1) {
        a.value = ["یک فایل انتخاب کنید"], s.value.value = "";
        return;
      }
      for (const b of _) {
        const v = b.name.lastIndexOf("."), E = (n.extensions ? v > 0 && n.extensions.split(",").includes(b.name.slice(v).toLowerCase()) : d.includes(b.type)) ? b.size ? b.size > n.maxMB * 1048576 ? "بیش از " + n.maxMB.toLocaleString("fa") + " مگابایت" : l.value.some(
          (S) => S.file.name === b.name && S.file.size === b.size && S.file.lastModified === b.lastModified
        ) ? "فایل تکراری است" : !n.automatic && l.value.length >= n.maxFiles ? "حداکثر " + n.maxFiles.toLocaleString("fa") + " فایل" : "" : "فایل خالی است" : "نوع فایل مجاز نیست";
        if (E) {
          a.value.push(b.name + " · " + E);
          continue;
        }
        if (n.single) for (const S of l.value) p(S);
        l.value.push({
          id: ++c,
          file: b,
          url: !n.single && b.type.startsWith("image/") ? URL.createObjectURL(b) : null,
          destination: n.destination,
          state: "ready",
          percent: 0
        }), n.automatic && y(l.value.at(-1));
      }
      s.value.value = "";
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
    }), (_, b) => (C(), I("div", {
      class: lt(["upload-demo", { single: e.single }])
    }, [
      V("input", {
        type: "file",
        multiple: !e.single,
        hidden: "",
        ref_key: "input",
        ref: s,
        accept: e.extensions || d.join(","),
        onChange: b[0] || (b[0] = (v) => h(v.target.files))
      }, null, 40, nx),
      V("button", {
        type: "button",
        class: lt(["upload-zone", { over: i.value }]),
        onClick: b[1] || (b[1] = (v) => s.value.click()),
        onDragover: b[2] || (b[2] = Ge((v) => i.value = !0, ["prevent"])),
        onDragleave: b[3] || (b[3] = (v) => i.value = !1),
        onDrop: b[4] || (b[4] = Ge((v) => h(v.dataTransfer.files), ["prevent"]))
      }, [
        N(Sp, { title: "انتخاب فایل یا رها کردن اینجا" }),
        e.extensions ? (C(), I("small", ox, "هر فایل تا " + W(e.maxMB.toLocaleString("fa")) + " مگابایت", 1)) : (C(), I("small", lx, "تا " + W(e.maxFiles.toLocaleString("fa")) + " فایل JPG، PNG، WebP یا PDF · هر فایل تا " + W(e.maxMB.toLocaleString("fa")) + " مگابایت", 1))
      ], 34),
      a.value.length ? (C(), I("div", sx, [
        (C(!0), I(fe, null, Le(a.value, (v, g) => (C(), I("p", { key: g }, [
          V("bdi", null, W(v), 1)
        ]))), 128))
      ])) : le("", !0),
      (C(!0), I(fe, null, Le(l.value, (v) => (C(), I("article", {
        key: v.id,
        "data-state": v.state
      }, [
        v.url ? (C(), I("img", {
          key: 0,
          src: v.url,
          alt: "",
          onError: (g) => f(v)
        }, null, 40, rx)) : (C(), G(De, {
          key: 1,
          name: "clipboard-list",
          size: 24
        })),
        V("div", null, [
          V("bdi", null, W(v.file.name), 1),
          N(m(Kw), {
            "model-value": v.percent,
            "aria-label": v.file.name
          }, {
            default: R(() => [
              N(m(zw), {
                style: Nt({ width: v.percent + "%" })
              }, null, 8, ["style"])
            ]),
            _: 2
          }, 1032, ["model-value", "aria-label"]),
          V("div", ax, [
            V("small", ux, W(u[v.state]) + " · " + W(v.percent.toLocaleString("fa")) + "٪", 1),
            V("small", cx, W(v.file.size >= 1048576 ? (v.file.size / 1048576).toFixed(1) + "M" : Math.ceil(v.file.size / 1024) + "k"), 1)
          ])
        ]),
        e.automatic ? le("", !0) : (C(), I("div", dx, [
          v.state === "sending" ? (C(), G(Ve, {
            key: 0,
            tone: "warning",
            size: "sm",
            variant: "soft",
            onClick: (g) => {
              var E;
              (E = v.controller) == null || E.abort(), v.state = "paused";
            }
          }, {
            default: R(() => [...b[6] || (b[6] = [
              ve("توقف", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : v.state !== "done" ? (C(), G(Ve, {
            key: 1,
            size: "sm",
            onClick: (g) => y(v)
          }, {
            default: R(() => [
              ve(W({ failed: "تلاش مجدد", paused: "ادامه", cancelled: "شروع دوباره" }[v.state] || "بارگذاری"), 1)
            ]),
            _: 2
          }, 1032, ["onClick"])) : le("", !0),
          ["paused", "sending"].includes(v.state) ? (C(), G(Ve, {
            key: 2,
            size: "sm",
            variant: "soft",
            tone: "danger",
            onClick: (g) => {
              var E;
              (E = v.controller) == null || E.abort(), v.state = "cancelled", v.percent = 0;
            }
          }, {
            default: R(() => [...b[7] || (b[7] = [
              ve("لغو", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : (C(), G(Ve, {
            key: 3,
            size: "sm",
            variant: "solid",
            tone: "danger",
            "icon-label": "حذف " + v.file.name,
            onClick: (g) => p(v)
          }, {
            icon: R(() => [
              N(De, { name: "trash" })
            ]),
            _: 1
          }, 8, ["icon-label", "onClick"]))
        ]))
      ], 8, ix))), 128)),
      e.preview && !e.automatic ? (C(), G(Hl, {
        key: 1,
        kind: "switch",
        modelValue: r.value,
        "onUpdate:modelValue": b[5] || (b[5] = (v) => r.value = v)
      }, {
        default: R(() => [...b[8] || (b[8] = [
          ve("شبیه‌سازی یک بار قطع ارتباط", -1)
        ])]),
        _: 1
      }, 8, ["modelValue"])) : le("", !0),
      e.automatic && l.value.some((v) => v.state === "sending") ? (C(), I("small", fx, "با بستن پنجره، بارگذاری‌های ناتمام لغو می‌شوند.")) : le("", !0),
      e.preview && !e.automatic ? (C(), I("small", px, "این نمونه محلی است. فایلی ارسال یا ذخیره نمی‌شود.")) : le("", !0)
    ], 2));
  }
}, wc = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ Tt({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Ut(e, "modelValue"), n = D(!1);
    return he(t, (o) => {
      o || (n.value = !1);
    }), (o, l) => (C(), G(Gt, ke({
      modelValue: t.value,
      "onUpdate:modelValue": l[1] || (l[1] = (s) => t.value = s)
    }, o.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: R(({ id: s }) => [
        N(Ve, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": s,
          "aria-pressed": n.value,
          onClick: l[0] || (l[0] = (i) => n.value = !n.value)
        }, {
          default: R(() => [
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
}), hx = { class: "member-name" }, mx = ["src"], gx = {
  key: 1,
  "aria-hidden": "true"
}, yx = { dir: "ltr" }, bx = { dir: "ltr" }, wx = { key: 1 }, _x = { class: "member-name profile-summary" }, Cx = ["src"], xx = {
  key: 1,
  "aria-hidden": "true"
}, kx = { class: "profile-identity" }, Ex = {
  key: 0,
  class: "profile-facts"
}, Sx = { dir: "ltr" }, Ox = { dir: "ltr" }, Tx = { dir: "ltr" }, Ax = { class: "portrait-upload" }, Px = {
  key: 7,
  class: "profile-actions"
}, Rx = { class: "remove-actions" }, ws = "/admin/api/modules/users/members", Ix = {
  __name: "users",
  setup(e) {
    var M, te;
    const t = document.documentElement.lang === "fa", n = (q, X) => t ? q : X, o = Di(), l = {
      pending: { label: n(Ct.pending, "Pending"), tone: "warning" },
      active: { label: n(Ct.active, "Active"), tone: "success" },
      disabled: { label: n(Ct.disabled, "Disabled"), tone: "danger" }
    }, s = D(!0), i = D([]), r = D(!1), a = D(0), c = D(!1), u = D(!1), d = D({});
    he(c, (q) => {
      q || (r.value = !1, d.value.password = "", d.value.confirmation = "", delete d.value.portrait);
    });
    const h = D("");
    function f(q) {
      h.value = q instanceof Kn ? q.message : Ct.loadError, o(h.value);
    }
    const p = D(B), y = D([]), w = D("profile"), _ = {
      create: [
        n("افزودن کاربر", "Add user"),
        yn.create.icon,
        yn.create.tone
      ],
      details: [n("مشاهدهٔ نمایه", "View profile"), "eye", "info"],
      profile: [
        n("ویرایش نمایه", "Edit profile"),
        yn.edit.icon,
        yn.edit.tone
      ],
      approve: [n("تأیید عضویت", "Approve membership"), "check", "success"],
      activate: [n("فعال‌سازی", "Activate"), "check", "success"],
      suspend: [n("غیرفعال‌سازی", "Deactivate"), "x", "danger"],
      role: [n("تغییر نقش", "Change role"), "shield-check", "primary"],
      password: [n("تغییر رمز", "Change password"), "rotate-ccw", "warning"]
    }, b = (M = document.querySelector('template[data-module="users"]')) == null ? void 0 : M.dataset, v = !!(b != null && b.bundle && b.actor && b.actor !== "owner"), g = ((te = b == null ? void 0 : b.permissions) == null ? void 0 : te.split(" ")) || [];
    function E(q) {
      if (v)
        return q.id === "owner" || q.id === b.actor ? [] : ["profile", ...q.status === "active" ? ["suspend"] : []].filter(
          (K) => g.includes("plugin.users." + K)
        );
      const X = ["profile"];
      return q.id === "owner" || (q.status !== "pending" && X.push("password"), y.value.length && (q.status !== "active" && X.push(q.status === "pending" ? "approve" : "activate"), q.status !== "pending" && y.value.some((K) => K.value !== q.roleId) && X.push("role")), q.status === "active" && X.push("suspend")), X;
    }
    const S = D(!1);
    async function O(q, X = "details") {
      if (!S.value && !(u.value || !["create", "details"].includes(X) && !E(q).includes(X))) {
        if (["create", "role", "approve", "activate"].includes(X)) {
          S.value = !0;
          try {
            const K = await fetch("/admin/api/modules/users/assignable-roles");
            await Wn(K), y.value = await K.json();
          } catch (K) {
            o(
              K instanceof Kn ? K.message : n(Ct.roleError, "Could not load roles.")
            );
            return;
          } finally {
            S.value = !1;
          }
        }
        if (X === "details") {
          S.value = !0;
          try {
            const K = await fetch(ws + "/" + encodeURIComponent(q.id));
            await Wn(K), q = await K.json();
          } catch (K) {
            o(
              K instanceof Kn ? K.message : n(Ct.profileError, "Could not load profile.")
            );
            return;
          } finally {
            S.value = !1;
          }
        }
        s.value = !0, w.value = X, d.value = {
          name: "",
          phone: "",
          email: "",
          firstName: "",
          lastName: "",
          ...q,
          enabled: q.status === "active",
          nextRole: X === "activate" && y.value.some((K) => K.value === q.roleId) ? q.roleId : null,
          password: "",
          confirmation: ""
        }, c.value = !0;
      }
    }
    const A = $(() => d.value.id === "owner"), x = $(
      () => ["create", "approve", "activate", "role"].includes(w.value)
    ), T = $(
      () => !v && !A.value && (d.value.status === "active" || d.value.status === "disabled" && y.value.some((q) => q.value === d.value.roleId))
    ), j = D(!1);
    async function L(q) {
      if (j.value) throw Error();
      const X = d.value;
      j.value = !0;
      try {
        if (!["image/jpeg", "image/png", "image/webp"].includes(q.type))
          throw Error();
        const K = await createImageBitmap(q);
        try {
          const $e = document.createElement("canvas");
          $e.width = $e.height = 256;
          const Me = $e.getContext("2d"), Te = Math.min(K.width, K.height);
          Me.drawImage(
            K,
            (K.width - Te) / 2,
            (K.height - Te) / 2,
            Te,
            Te,
            0,
            0,
            256,
            256
          ), X.portrait = $e.toDataURL("image/jpeg", 0.85).split(",")[1];
        } finally {
          K.close();
        }
      } catch {
        throw o(n(Ct.decodeError, "Cannot decode image.")), Error();
      } finally {
        j.value = !1;
      }
    }
    const z = $(() => d.value.portrait ?? d.value.thumbnail);
    async function Z() {
      const q = d.value;
      if (!(u.value || j.value)) {
        u.value = !0;
        try {
          if (q.thumbnail) {
            const X = await fetch(ws + "/" + encodeURIComponent(q.id), {
              method: "PATCH",
              headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
              body: JSON.stringify(
                q.id === "owner" ? { portrait: "" } : { portrait: "", roleId: q.roleId, status: q.status }
              )
            });
            await Wn(X), p.value = (...K) => B(...K);
          }
          q.thumbnail = "", delete q.portrait, a.value++;
        } catch (X) {
          o(
            X instanceof Kn ? X.message : n(Ct.removeError, "Could not remove photo.")
          );
        } finally {
          u.value = !1, r.value = !1;
        }
      }
    }
    async function J() {
      if (u.value || j.value || w.value === "details") return;
      const { id: q, roleId: X, status: K, nextRole: $e, password: Me, confirmation: Te, portrait: Ke } = d.value, Ce = w.value === "create", be = d.value.name.trim(), Ae = d.value.firstName.trim(), ot = d.value.lastName.trim(), We = d.value.email.trim().toLowerCase(), Ue = d.value.phone.trim().replace(/[۰-۹٠-٩]/g, (ne) => String(ne.charCodeAt(0) % 16)), k = (ne, Q) => {
        o(n(ne, Q));
      };
      if (Ce || w.value === "profile") {
        const ne = Ce ? [Ae, ot] : [be];
        if (ne.some((Q) => !/[\p{L}]/u.test(Q) || /[\p{Cc}]/u.test(Q)))
          return k(Ct.nameError, "Enter a valid name.");
        if (Ce && ([...ne.join(" ")].length > 90 || new TextEncoder().encode(ne.join(" ")).length > 150))
          return k(Ct.longName, "Full name exceeds 90 characters or 150 bytes.");
        if (!Ce && [...be].length > 90)
          return k(Ct.nameError, "Enter a valid name.");
        if ((Ce || Ue) && !/^09[0-9]{9}$/.test(Ue))
          return k(Ct.phoneError, "Enter 11 digits starting with 09.");
        if (Ce && (!/^[^@\s]+@[^@\s]+$/.test(We) || new TextEncoder().encode(We).length > 254))
          return k(Ct.emailError, "Enter a valid email.");
      }
      if (Ce || w.value === "password") {
        if ([...Me].length < 12 || new TextEncoder().encode(Me).length > 256)
          return k(
            Ct.passwordError,
            "Use at least 12 characters and at most 256 bytes."
          );
        if (Me !== Te)
          return k(Ct.confirmationError, "Passwords must match.");
      }
      if (x.value && !$e) return;
      const P = w.value === "profile", H = Ce ? { firstName: Ae, lastName: ot, email: We, phone: Ue, password: Me, confirmation: Te, nextRole: $e } : {
        ...A.value ? {} : { roleId: X, status: K },
        ...P ? {
          name: be,
          phone: Ue,
          portrait: Ke,
          ...T.value && d.value.enabled !== (K === "active") ? { nextStatus: d.value.enabled ? "active" : "disabled" } : {}
        } : x.value ? { nextRole: $e } : w.value === "password" ? { password: Me, confirmation: Te } : {}
      };
      u.value = !0;
      try {
        const ne = await fetch(
          Ce ? ws : ws + "/" + encodeURIComponent(q) + (P ? "" : "/" + w.value),
          {
            method: P ? "PATCH" : "POST",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify(H)
          }
        );
        await Wn(ne), p.value = (...Q) => B(...Q), c.value = !1;
      } catch (ne) {
        o(
          ne instanceof Kn ? ne.message : n(Ct.saveError, "Could not save. Try again.")
        );
      } finally {
        u.value = !1;
      }
    }
    const U = $(() => [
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
        options: Object.entries(l).map(([q, { label: X }]) => ({
          value: q,
          label: X
        })),
        width: 110
      }
    ]);
    async function B({ page: q, size: X, search: K, sort: $e, filters: Me }, Te) {
      const Ke = new URLSearchParams({ page: q, size: X, search: K });
      for (const { key: Ae, desc: ot } of $e)
        Ke.append("sort", (ot ? "-" : "") + Ae);
      for (const Ae of ["status", "role"])
        for (const ot of Me[Ae] ?? []) Ke.append(Ae, ot);
      const Ce = await fetch("/admin/api/modules/users/members?" + Ke, {
        signal: Te
      });
      await Wn(Ce);
      const be = await Ce.json();
      return Te.aborted || (i.value = be.roles, y.value = be.assignable || []), be;
    }
    return (q, X) => (C(), I(fe, null, [
      N(Pp, {
        error: h.value,
        onLoaded: X[1] || (X[1] = (K) => h.value = ""),
        onLoadError: f,
        class: "users-directory",
        title: n("فهرست کاربران", "User list"),
        locale: t ? "fa" : "en",
        columns: U.value,
        "storage-key": "users-directory",
        features: {
          filters: !0,
          actions: !m(v) || m(g).some(
            (K) => ["plugin.users.profile", "plugin.users.suspend"].includes(K)
          ),
          hide: !0,
          pin: !0,
          reorder: !0,
          density: !0,
          persist: !0
        },
        "action-width": 164,
        "load-page": p.value,
        onOpen: X[2] || (X[2] = (K) => O(K))
      }, xi({
        actions: R(({ row: K }) => [
          (C(!0), I(fe, null, Le(E(K), ($e) => (C(), G(Ve, {
            key: $e,
            size: "sm",
            variant: "soft",
            tone: _[$e][2],
            "icon-label": K.id === "owner" ? n("ویرایش نمایهٔ مالک", "Edit owner profile") : _[$e][0],
            title: _[$e][0],
            onClick: Ge((Me) => O(K, $e), ["stop"])
          }, {
            icon: R(() => [
              N(De, {
                name: _[$e][1],
                size: 16
              }, null, 8, ["name"])
            ]),
            _: 2
          }, 1032, ["tone", "icon-label", "title", "onClick"]))), 128))
        ]),
        "cell-name": R(({ row: K }) => [
          V("span", hx, [
            K.thumbnail ? (C(), I("img", {
              key: 0,
              alt: "",
              src: "data:image/jpeg;base64," + K.thumbnail
            }, null, 8, mx)) : (C(), I("span", gx, W(Array.from(K.name || K.email)[0]), 1)),
            N(Ve, {
              size: "sm",
              variant: "ghost",
              tone: "info",
              "aria-label": _.details[0] + " " + K.email,
              onClick: Ge(($e) => O(K, "details"), ["stop"])
            }, {
              default: R(() => [
                V("bdi", null, W(K.name || "—"), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"])
          ])
        ]),
        "cell-email": R(({ value: K }) => [
          V("bdi", yx, W(K), 1)
        ]),
        "cell-phone": R(({ value: K }) => [
          V("bdi", bx, W(K || "—"), 1)
        ]),
        "cell-role": R(({ row: K }) => [
          K.id === "owner" ? (C(), G(m(ho), {
            key: 0,
            tone: "info"
          }, {
            default: R(() => [
              ve(W(n("مالک", "Owner")), 1)
            ]),
            _: 1
          })) : (C(), I("bdi", wx, W(K.role || "—"), 1))
        ]),
        "cell-status": R(({ value: K }) => [
          N(m(ho), {
            tone: l[K].tone
          }, {
            default: R(() => [
              ve(W(l[K].label), 1)
            ]),
            _: 2
          }, 1032, ["tone"])
        ]),
        _: 2
      }, [
        m(v) ? void 0 : {
          name: "toolbar",
          fn: R(() => [
            N(Ve, {
              variant: "soft",
              tone: m(yn).create.tone,
              onClick: X[0] || (X[0] = (K) => O({}, "create"))
            }, {
              default: R(() => [
                ve(W(_.create[0]), 1),
                N(De, { name: "plus" })
              ]),
              _: 1
            }, 8, ["tone"])
          ]),
          key: "0"
        }
      ]), 1032, ["error", "title", "locale", "columns", "features", "load-page"]),
      N(ol, {
        modelValue: c.value,
        "onUpdate:modelValue": X[19] || (X[19] = (K) => c.value = K),
        title: ["profile", "details"].includes(w.value) ? n("نمایه کاربر", "User profile") : _[w.value][0],
        drawer: ""
      }, {
        default: R(() => [
          V("form", {
            novalidate: "",
            class: "owner-profile",
            onSubmit: Ge(J, ["prevent"])
          }, [
            w.value === "create" && !y.value.length && s.value ? (C(), G(m(nl), {
              key: 0,
              dismissible: "",
              tone: "info",
              class: "role-help",
              onDismiss: X[3] || (X[3] = (K) => s.value = !1)
            }, {
              default: R(() => [
                N(De, {
                  name: "info",
                  size: 18
                }),
                V("span", null, W(n(
                  "برای افزودن یا تأیید کاربر، ابتدا یک نقش قابل واگذاری در مدیریت دسترسی تعریف کنید.",
                  "Create an assignable IAM role to add or approve members."
                )), 1)
              ]),
              _: 1
            })) : le("", !0),
            w.value === "profile" || w.value === "details" ? (C(), I(fe, { key: 1 }, [
              V("div", _x, [
                z.value ? (C(), I("img", {
                  key: 0,
                  src: "data:image/jpeg;base64," + z.value,
                  alt: ""
                }, null, 8, Cx)) : (C(), I("span", xx, W((d.value.name || d.value.email || "—")[0]), 1)),
                V("div", kx, [
                  V("strong", null, [
                    V("bdi", null, W(d.value.name || "—"), 1)
                  ]),
                  V("small", null, W(d.value.role || "—"), 1)
                ]),
                w.value === "profile" ? (C(), G(Hl, {
                  key: 2,
                  kind: "switch",
                  modelValue: d.value.enabled,
                  "onUpdate:modelValue": X[4] || (X[4] = (K) => d.value.enabled = K),
                  disabled: u.value || !T.value,
                  "aria-label": n("وضعیت کاربر", "User status")
                }, {
                  default: R(() => [
                    ve(W(l[d.value.status === "pending" ? "pending" : d.value.enabled ? "active" : "disabled"].label), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue", "disabled", "aria-label"])) : d.value.status ? (C(), G(m(ho), {
                  key: 3,
                  tone: l[d.value.status].tone
                }, {
                  default: R(() => [
                    ve(W(l[d.value.status].label), 1)
                  ]),
                  _: 1
                }, 8, ["tone"])) : le("", !0)
              ]),
              w.value === "details" ? (C(), I("dl", Ex, [
                V("dt", null, W(n("ایمیل ورود", "Sign-in email")), 1),
                V("dd", null, [
                  V("bdi", Sx, W(d.value.email || "—"), 1)
                ]),
                V("dt", null, W(n("شماره همراه", "Mobile")), 1),
                V("dd", null, [
                  V("bdi", Ox, W(d.value.phone || "—"), 1)
                ]),
                V("dt", null, W(n("شناسه کاربر", "User ID")), 1),
                V("dd", null, [
                  V("bdi", Tx, W(d.value.id), 1)
                ])
              ])) : le("", !0)
            ], 64)) : w.value === "create" ? (C(), I(fe, { key: 2 }, [
              N(Gt, {
                modelValue: d.value.firstName,
                "onUpdate:modelValue": X[5] || (X[5] = (K) => d.value.firstName = K),
                label: n("نام", "First name"),
                required: "",
                maxlength: "90",
                autocomplete: "given-name"
              }, null, 8, ["modelValue", "label"]),
              N(Gt, {
                modelValue: d.value.lastName,
                "onUpdate:modelValue": X[6] || (X[6] = (K) => d.value.lastName = K),
                label: n("نام خانوادگی", "Last name"),
                required: "",
                maxlength: "90",
                autocomplete: "family-name"
              }, null, 8, ["modelValue", "label"]),
              N(Gt, {
                modelValue: d.value.email,
                "onUpdate:modelValue": X[7] || (X[7] = (K) => d.value.email = K),
                label: n("ایمیل", "Email"),
                type: "email",
                required: "",
                maxlength: "254",
                dir: "ltr",
                autocomplete: "email"
              }, null, 8, ["modelValue", "label"]),
              N(Gt, {
                modelValue: d.value.phone,
                "onUpdate:modelValue": X[8] || (X[8] = (K) => d.value.phone = K),
                label: n("شماره همراه", "Mobile"),
                type: "tel",
                required: "",
                maxlength: "11",
                dir: "ltr",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"])
            ], 64)) : (C(), I(fe, { key: 3 }, [
              V("bdi", null, W(d.value.name || d.value.email), 1),
              V("small", null, W(w.value === "approve" ? n(
                "با تأیید، ورود با نقش انتخابی ممکن می‌شود.",
                "Approval enables sign-in with this role."
              ) : n(
                "نشست‌های قبلی این کاربر بسته می‌شوند.",
                "Existing sessions will end."
              )), 1)
            ], 64)),
            x.value ? (C(), G(Wa, {
              key: 4,
              modelValue: d.value.nextRole,
              "onUpdate:modelValue": X[9] || (X[9] = (K) => d.value.nextRole = K),
              options: y.value.filter(
                (K) => w.value !== "role" || K.value !== d.value.roleId
              ),
              "show-label": "",
              label: n("نقش", "Role"),
              grouped: !1,
              required: ""
            }, null, 8, ["modelValue", "options", "label"])) : le("", !0),
            w.value === "password" || w.value === "create" ? (C(), I(fe, { key: 5 }, [
              N(wc, {
                modelValue: d.value.password,
                "onUpdate:modelValue": X[10] || (X[10] = (K) => d.value.password = K),
                "show-label": n("نمایش رمز", "Show password"),
                label: n("رمز جدید", "New password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"]),
              N(wc, {
                modelValue: d.value.confirmation,
                "onUpdate:modelValue": X[11] || (X[11] = (K) => d.value.confirmation = K),
                "show-label": n("نمایش تکرار رمز", "Show confirmation"),
                label: n("تکرار رمز", "Confirm password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"])
            ], 64)) : le("", !0),
            w.value === "profile" ? (C(), I(fe, { key: 6 }, [
              N(Gt, {
                modelValue: d.value.name,
                "onUpdate:modelValue": X[12] || (X[12] = (K) => d.value.name = K),
                label: n("نام و نام خانوادگی", "Full name"),
                required: "",
                maxlength: "90",
                autocomplete: "name"
              }, null, 8, ["modelValue", "label"]),
              N(Gt, {
                modelValue: d.value.phone,
                "onUpdate:modelValue": X[13] || (X[13] = (K) => d.value.phone = K),
                label: n("شمارهٔ تماس", "Phone"),
                type: "tel",
                dir: "ltr",
                maxlength: "11",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"]),
              N(Gt, {
                modelValue: d.value.email,
                "onUpdate:modelValue": X[14] || (X[14] = (K) => d.value.email = K),
                label: n("ایمیل ورود", "Sign-in email"),
                readonly: "",
                dir: "ltr"
              }, null, 8, ["modelValue", "label"]),
              V("div", Ax, [
                (C(), G(vx, {
                  key: d.value.id + a.value,
                  single: "",
                  automatic: "",
                  extensions: ".jpg,.jpeg,.png,.webp",
                  "max-m-b": 5,
                  upload: L
                })),
                z.value ? (C(), G(Ve, {
                  key: 0,
                  class: "remove-photo",
                  variant: "soft",
                  tone: m(yn).delete.tone,
                  disabled: u.value || j.value,
                  size: "sm",
                  "icon-label": n("حذف تصویر", "Remove photo"),
                  onClick: X[15] || (X[15] = (K) => r.value = !0)
                }, {
                  icon: R(() => [
                    N(De, { name: "trash" })
                  ]),
                  _: 1
                }, 8, ["tone", "disabled", "icon-label"])) : le("", !0)
              ])
            ], 64)) : le("", !0),
            w.value !== "details" ? (C(), I("div", Px, [
              N(Ve, {
                type: "submit",
                disabled: j.value || x.value && !d.value.nextRole,
                tone: w.value === "profile" ? "success" : _[w.value][2],
                variant: w.value === "profile" ? "ghost" : "solid",
                busy: u.value
              }, {
                default: R(() => [
                  ve(W(w.value === "profile" ? n("ذخیره", "Save") : _[w.value][0]), 1)
                ]),
                _: 1
              }, 8, ["disabled", "tone", "variant", "busy"]),
              N(Ve, {
                variant: "ghost",
                tone: w.value === "profile" ? "neutral" : "primary",
                disabled: u.value,
                onClick: X[16] || (X[16] = (K) => c.value = !1)
              }, {
                default: R(() => [
                  ve(W(n("انصراف", "Cancel")), 1)
                ]),
                _: 1
              }, 8, ["tone", "disabled"])
            ])) : le("", !0)
          ], 32),
          N(ol, {
            modelValue: r.value,
            "onUpdate:modelValue": X[18] || (X[18] = (K) => r.value = K),
            title: n("تصویر نمایه حذف شود؟", "Remove profile photo?")
          }, {
            default: R(() => [
              V("div", Rx, [
                N(Ve, {
                  variant: "ghost",
                  onClick: X[17] || (X[17] = (K) => r.value = !1)
                }, {
                  default: R(() => [
                    ve(W(n("انصراف", "Cancel")), 1)
                  ]),
                  _: 1
                }),
                N(Ve, {
                  tone: m(yn).delete.tone,
                  busy: u.value,
                  onClick: Z
                }, {
                  default: R(() => [
                    ve(W(n("تأیید حذف", "Confirm removal")), 1)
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
}, $x = /* @__PURE__ */ Vi(Ix, [["__scopeId", "data-v-af8480b5"]]), Fx = ["aria-busy"], Mx = { class: "package-row" }, Dx = { class: "package-actions" }, Lx = ["data-package"], qx = { class: "package-row" }, Vx = { class: "package-title" }, Nx = { dir: "ltr" }, Bx = { class: "package-row" }, jx = { class: "package-meta" }, Ux = { class: "package-actions" }, Hx = { key: 0 }, Kx = { dir: "ltr" }, Wx = { key: 1 }, _c = "/api/v1/plugins", zx = {
  __name: "PluginManager",
  setup(e) {
    const t = (f, p) => document.documentElement.lang === "fa" ? f : p, n = Di(), o = D(), l = D(!1), s = D(), i = $({
      get: () => !!s.value,
      set: (f) => {
        !f && !l.value && (s.value = null);
      }
    }), r = D();
    function a(f) {
      var y;
      const p = (y = f.target.files) == null ? void 0 : y[0];
      if (f.target.value = "", !!p) {
        if (!/\.zip$/i.test(p.name) || !p.size || p.size > 8388608)
          return n(
            t("یک فایل ZIP تا ۸ مگابایت انتخاب کنید.", "Choose a ZIP up to 8 MB.")
          );
        s.value = {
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
            f != null && f.file ? _c + "/zip" : _c,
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
          await Wn(p), o.value = await p.json(), f && location.reload();
        } catch (p) {
          s.value = null, n(p instanceof Kn ? p.message : ii.connection), f && !f.file && (o.value = null);
        } finally {
          l.value = !1;
        }
      }
    }
    return je(() => h()), (f, p) => {
      var y;
      return C(), I(fe, null, [
        V("section", {
          class: "packages",
          "aria-busy": l.value
        }, [
          V("div", Mx, [
            V("h2", null, W(t("بسته‌های پلاگین", "Plugin packages")), 1),
            V("div", Dx, [
              V("input", {
                hidden: "",
                type: "file",
                accept: ".zip,application/zip",
                ref: (w) => r.value = w,
                onChange: a
              }, null, 544),
              N(Ve, {
                tone: "info",
                variant: "soft",
                disabled: l.value || !o.value,
                onClick: p[0] || (p[0] = (w) => r.value.click())
              }, {
                default: R(() => [
                  ve(W(c.zip[0]), 1),
                  N(De, {
                    name: "upload",
                    size: 16
                  })
                ]),
                _: 1
              }, 8, ["disabled"]),
              N(Ve, {
                variant: "ghost",
                tone: "neutral",
                size: "sm",
                disabled: l.value,
                onClick: p[1] || (p[1] = (w) => h())
              }, {
                default: R(() => [
                  ve(W(t("به‌روزرسانی فهرست", "Refresh")), 1),
                  N(De, {
                    name: "rotate-ccw",
                    size: 16
                  })
                ]),
                _: 1
              }, 8, ["disabled"])
            ])
          ]),
          o.value ? le("", !0) : (C(), G(m(nl), {
            key: 0,
            tone: l.value ? "info" : "warning"
          }, {
            default: R(() => [
              ve(W(l.value ? t("در حال دریافت فهرست…", "Loading…") : t("فهرست را دوباره دریافت کنید.", "Refresh to get the latest list.")), 1)
            ]),
            _: 1
          }, 8, ["tone"])),
          (C(!0), I(fe, null, Le((y = o.value) == null ? void 0 : y.packages, (w) => {
            var _;
            return C(), I("article", {
              "data-package": w.id,
              key: w.id
            }, [
              V("div", qx, [
                V("div", Vx, [
                  N(De, {
                    name: "package",
                    size: 22
                  }),
                  V("h3", null, W(t(w.title, w.english) || w.id), 1),
                  V("bdi", Nx, "v" + W(w.version), 1),
                  (_ = o.value.installed[w.id]) != null && _.digest ? (C(), G(m(ho), {
                    key: 0,
                    tone: "info"
                  }, {
                    default: R(() => [...p[5] || (p[5] = [
                      ve("ZIP", -1)
                    ])]),
                    _: 1
                  })) : le("", !0)
                ]),
                N(m(ho), {
                  tone: u(o.value.installed[w.id])[1]
                }, {
                  default: R(() => [
                    ve(W(u(o.value.installed[w.id])[0]), 1)
                  ]),
                  _: 2
                }, 1032, ["tone"])
              ]),
              V("div", Bx, [
                V("div", jx, [
                  V("span", null, [
                    ve(W(t("ماژول", "Module")) + " ", 1),
                    V("bdi", null, W(w.modules.join(", ")), 1)
                  ]),
                  V("span", null, [
                    ve(W(t("پیش‌نیاز", "Requires")) + " ", 1),
                    V("bdi", null, W(w.requires.join(", ") || "—"), 1)
                  ])
                ]),
                V("div", Ux, [
                  (C(!0), I(fe, null, Le(d(w), (b) => (C(), G(Ve, {
                    key: b,
                    "data-command": b,
                    tone: c[b][1],
                    variant: b === "rollback" ? "ghost" : "soft",
                    disabled: l.value,
                    onClick: (v) => s.value = {
                      action: b,
                      id: w.id,
                      version: w.version,
                      revision: o.value.revision
                    }
                  }, {
                    default: R(() => [
                      ve(W(c[b][0]), 1),
                      N(De, {
                        name: c[b][2],
                        size: 16
                      }, null, 8, ["name"])
                    ]),
                    _: 2
                  }, 1032, ["data-command", "tone", "variant", "disabled", "onClick"]))), 128))
                ])
              ])
            ], 8, Lx);
          }), 128))
        ], 8, Fx),
        N(ol, {
          modelValue: i.value,
          "onUpdate:modelValue": p[4] || (p[4] = (w) => i.value = w),
          title: s.value ? c[s.value.action][0] : ""
        }, xi({
          default: R(() => [
            s.value ? (C(), I(fe, { key: 0 }, [
              s.value.file ? le("", !0) : (C(), I("strong", Hx, [
                V("bdi", Kx, W(s.value.id) + " · v" + W(s.value.version), 1)
              ])),
              s.value.file ? (C(), I("p", Wx, [
                V("bdi", null, W(s.value.file.name), 1)
              ])) : le("", !0),
              V("p", null, W(c[s.value.action][3]), 1),
              s.value.action === "rollback" ? (C(), G(m(nl), { key: 2 }, {
                default: R(() => [
                  ve(W(t("وضعیت پس از بازگشت", "Restored state")) + " · " + W(u(o.value.previous.installed[s.value.id])[0]), 1)
                ]),
                _: 1
              })) : le("", !0)
            ], 64)) : le("", !0)
          ]),
          _: 2
        }, [
          s.value ? {
            name: "footer",
            fn: R(() => [
              N(Ve, {
                variant: "ghost",
                tone: "neutral",
                disabled: l.value,
                onClick: p[2] || (p[2] = (w) => i.value = !1)
              }, {
                default: R(() => [
                  ve(W(t("انصراف", "Cancel")), 1)
                ]),
                _: 1
              }, 8, ["disabled"]),
              N(Ve, {
                tone: c[s.value.action][1],
                busy: l.value,
                onClick: p[3] || (p[3] = (w) => h(s.value))
              }, {
                default: R(() => [
                  ve(W(t("تأیید", "Confirm")), 1)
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
}, Gx = /* @__PURE__ */ Vi(zx, [["__scopeId", "data-v-b726c9d4"]]), Yx = { class: "between" }, Xx = { class: "row" }, Jx = ["aria-label", "aria-expanded"], Zx = ["href"], Qx = { class: "row" }, ek = ["aria-label", "aria-pressed"], tk = { class: "between catalog-top" }, nk = { key: 0 }, ok = ["aria-label", "aria-expanded"], lk = {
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
    const t = D(!1), n = D();
    function o(i) {
      t.value && (i.type === "click" && !i.target.closest("a, .mini-nav button") || (t.value = !1, i.type === "keydown" && n.value.focus()));
    }
    const l = Ut(e, "dark"), s = Ut(e, "rail");
    return (i, r) => (C(), I(fe, null, [
      V("header", null, [
        V("div", Yx, [
          V("div", Xx, [
            V("button", {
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
              N(De, {
                name: "panel-right",
                size: 20
              })
            ], 40, Jx),
            V("a", {
              class: "brand",
              href: e.home
            }, W(e.brand), 9, Zx),
            r[3] || (r[3] = V("span", { class: "divider" }, null, -1)),
            V("strong", null, W(e.title), 1),
            ae(i.$slots, "version")
          ]),
          V("div", Qx, [
            ae(i.$slots, "actions"),
            V("button", {
              class: "icon outline",
              "aria-label": l.value ? e.lightLabel : e.darkLabel,
              "aria-pressed": l.value,
              onClick: r[1] || (r[1] = (a) => l.value = !l.value)
            }, [
              N(De, {
                name: l.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ], 8, ek)
          ])
        ])
      ]),
      V("div", {
        class: lt(["layout", { rail: s.value }])
      }, [
        V("aside", {
          id: "frame-navigation",
          class: lt({ expanded: t.value }),
          onClick: o,
          onKeydown: pt(o, ["esc"])
        }, [
          V("div", tk, [
            s.value ? le("", !0) : (C(), I("b", nk, W(e.menu), 1)),
            V("button", {
              "aria-label": s.value ? e.expandLabel : e.collapseLabel,
              "aria-expanded": !s.value,
              onClick: r[2] || (r[2] = (a) => {
                s.value = !s.value, i.$emit("toggle");
              })
            }, [
              N(De, {
                name: "panel-right",
                size: 18
              })
            ], 8, ok)
          ]),
          ae(i.$slots, "navigation")
        ], 34),
        V("main", null, [
          ae(i.$slots, "default")
        ])
      ], 2)
    ], 64));
  }
}, sk = ["disabled"], ik = ["aria-current", "aria-label", "title"], rk = { key: 0 }, ak = { key: 0 }, uk = ["href", "aria-current", "title", "aria-label"], ck = { key: 0 }, dk = { class: "heading" }, fk = { class: "between page-path" }, pk = ["title", "src"], vk = {
  __name: "Panel",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (T, j) => t ? T : j, o = n("مستندات توسعه", "Developer documentation"), l = n("پیشخوان", "Dashboard"), s = /* @__PURE__ */ Object.assign({
      "./modules/accessmanager/pages/accessmanager.vue": tx,
      "./modules/users/pages/users.vue": $x
    });
    function i({ module: T, bundle: j, export: L }) {
      return /* @__PURE__ */ id(
        () => new Promise((z, Z) => {
          window.CarvanakVue = Gm, window.CarvanakUI = { Button: Ve, Glyph: De };
          const J = document.createElement("script");
          J.src = "/api/v1/plugins/assets/" + T + "/" + j + "/page.js", J.onload = () => window[L] ? z(window[L]) : Z(new Error("Missing package export")), J.onerror = Z, document.head.append(J);
        })
      );
    }
    const r = Array.from(
      document.querySelectorAll("template[data-page]"),
      ({ dataset: T }) => ({
        ...T,
        component: T.bundle ? i(T) : T.module === "plugins" ? Gx : s["./modules/" + T.module + "/pages/" + T.page + ".vue"]
      })
    ).filter((T) => T.component), a = [...new Set(r.map((T) => T.group))], c = D(location.hash.slice(1)), u = D(""), d = D(null), h = {
      panel: n("رابط پنل", "Panel API"),
      service: n("سرویس مستقل", "Standalone API"),
      iam: n("ارتباط بین سرویس‌ها", "Service to service"),
      identity: n("راهنمای احراز هویت", "Authentication guide")
    };
    function f(T) {
      const j = T.currentTarget.contentDocument;
      if (!j) return;
      const L = new URL(j.URL);
      u.value = L.pathname === "/admin/docs/identity" && L.searchParams.get("guide") === "auth" ? h.identity : h[j.documentElement.dataset.source] || h.panel;
    }
    function p(T) {
      T.preventDefault();
      const j = d.value;
      j && j.contentWindow.location.replace(j.src);
    }
    const y = () => {
      u.value = "", c.value = location.hash.slice(1);
    };
    window.addEventListener("hashchange", y), bt(() => window.removeEventListener("hashchange", y));
    const w = $(() => c.value.endsWith("/scalar")), _ = $(
      () => r.find((T) => T.page === c.value.replace(/\/scalar$/, ""))
    ), b = $(() => {
      var j, L;
      if (((j = _.value) == null ? void 0 : j.module) === "plugins") return _.value.title;
      const T = (L = _.value) == null ? void 0 : L.moduleTitle;
      return T ? n("ماژول " + T, T + " module") : l;
    }), v = $(() => {
      var T;
      return ((T = _.value) == null ? void 0 : T.title) ?? l;
    }), g = D(localStorage.getItem("admin-theme") === "dark"), E = D(!1), S = D(!1), O = Di();
    jt(() => {
      document.body.classList.toggle("dark", g.value), localStorage.setItem("admin-theme", g.value ? "dark" : "light");
    });
    async function A() {
      S.value = !0;
      try {
        const T = await fetch("/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
          body: "{}"
        });
        if (T.status === 204) return location.replace("/admin");
        O(await kp(T) || ii.logout);
      } catch {
        O(ii.connection);
      }
      S.value = !1;
    }
    function x() {
      location.hash = _.value.page + (w.value ? "" : "/scalar");
    }
    return (T, j) => (C(), G(lk, {
      dark: g.value,
      "onUpdate:dark": j[0] || (j[0] = (L) => g.value = L),
      rail: E.value,
      "onUpdate:rail": j[1] || (j[1] = (L) => E.value = L),
      home: "/admin",
      brand: n("کاروانک", "Carvanak"),
      title: n("پنل مدیریت", "Administration"),
      menu: n("فهرست مدیریت", "Navigation"),
      "light-label": n("حالت روشن", "Light mode"),
      "dark-label": n("حالت تاریک", "Dark mode"),
      "expand-label": n("باز کردن فهرست", "Expand navigation"),
      "collapse-label": n("جمع کردن فهرست", "Collapse navigation")
    }, {
      actions: R(() => [
        V("button", {
          type: "button",
          class: "guide sign-out",
          disabled: S.value,
          onClick: A
        }, [
          N(De, { name: "log-out" }),
          ve(W(n("خروج", "Sign out")), 1)
        ], 8, sk)
      ]),
      navigation: R(() => [
        V("nav", {
          class: lt(E.value ? "mini-nav" : "catalog-nav")
        }, [
          V("a", {
            href: "/admin",
            "aria-current": _.value ? void 0 : "page",
            "aria-label": m(l),
            title: m(l)
          }, [
            N(De, {
              name: "layout-dashboard",
              size: 17
            }),
            E.value ? le("", !0) : (C(), I("span", rk, W(m(l)), 1))
          ], 8, ik),
          (C(), I(fe, null, Le(a, (L) => (C(), I(fe, { key: L }, [
            E.value ? le("", !0) : (C(), I("h3", ak, W(L), 1)),
            (C(!0), I(fe, null, Le(m(r).filter((z) => z.group === L), (z) => (C(), I("a", {
              key: z.page,
              href: "#" + z.page,
              "aria-current": _.value === z ? "page" : void 0,
              title: z.title,
              "aria-label": z.title
            }, [
              N(De, {
                name: z.icon,
                size: 17
              }, null, 8, ["name"]),
              E.value ? le("", !0) : (C(), I("span", ck, W(z.title), 1))
            ], 8, uk))), 128))
          ], 64))), 64))
        ], 2)
      ]),
      default: R(() => [
        V("div", dk, [
          V("h1", null, W(b.value), 1)
        ]),
        V("div", fk, [
          N(m(Ep), {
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
          _.value ? (C(), G(Ve, {
            key: 0,
            size: "sm",
            tone: "info",
            variant: "soft",
            onClick: x
          }, {
            default: R(() => [
              ve(W(w.value ? n("بازگشت", "Back") : m(o)), 1),
              N(De, {
                name: w.value ? "chevron-left" : "clipboard-list"
              }, null, 8, ["name"])
            ]),
            _: 1
          })) : le("", !0)
        ]),
        _.value ? (C(), I(fe, { key: 0 }, [
          w.value ? (C(), I("iframe", {
            key: 0,
            ref_key: "docsFrame",
            ref: d,
            onLoad: f,
            onScalarSource: f,
            title: m(o),
            src: "/admin/docs/" + encodeURIComponent(_.value.module) + "?panel=1&mode=" + (g.value ? "dark" : "light")
          }, null, 40, pk)) : (C(), G(Yl(_.value.component), {
            key: _.value.page
          }))
        ], 64)) : le("", !0)
      ]),
      _: 1
    }, 8, ["dark", "rail", "brand", "title", "menu", "light-label", "dark-label", "expand-label", "collapse-label"]));
  }
}, hk = /* @__PURE__ */ Vi(vk, [["__scopeId", "data-v-992cd9a7"]]);
Ys({ render: () => ft(P_, null, () => ft(hk)) }).mount(
  "#lab"
);
