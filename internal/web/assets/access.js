var Au = Object.defineProperty;
var cs = (e) => {
  throw TypeError(e);
};
var Tu = (e, t, n) => t in e ? Au(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var ct = (e, t, n) => Tu(e, typeof t != "symbol" ? t + "" : t, n), Iu = (e, t, n) => t.has(e) || cs("Cannot " + n);
var Wn = (e, t, n) => (Iu(e, t, "read from private field"), n ? n.call(e) : t.get(e)), fs = (e, t, n) => t.has(e) ? cs("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Oo(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const me = {}, En = [], Et = () => {
}, bl = () => !1, fi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ao = (e) => e.startsWith("onUpdate:"), Ke = Object.assign, To = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Pu = Object.prototype.hasOwnProperty, ye = (e, t) => Pu.call(e, t), Z = Array.isArray, On = (e) => Cr(e) === "[object Map]", Dn = (e) => Cr(e) === "[object Set]", ds = (e) => Cr(e) === "[object Date]", ne = (e) => typeof e == "function", Pe = (e) => typeof e == "string", bt = (e) => typeof e == "symbol", _e = (e) => e !== null && typeof e == "object", wl = (e) => (_e(e) || ne(e)) && ne(e.then) && ne(e.catch), xl = Object.prototype.toString, Cr = (e) => xl.call(e), Ru = (e) => Cr(e).slice(8, -1), _l = (e) => Cr(e) === "[object Object]", Io = (e) => Pe(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, nr = /* @__PURE__ */ Oo(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), di = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, Fu = /-\w/g, et = di(
  (e) => e.replace(Fu, (t) => t.slice(1).toUpperCase())
), ku = /\B([A-Z])/g, jt = di(
  (e) => e.replace(ku, "-$1").toLowerCase()
), pi = di((e) => e.charAt(0).toUpperCase() + e.slice(1)), rr = di(
  (e) => e ? `on${pi(e)}` : ""
), Je = (e, t) => !Object.is(e, t), Br = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Cl = (e, t, n, r = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: r,
    value: n
  });
}, Wr = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let ps;
const hi = () => ps || (ps = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Ln(e) {
  if (Z(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const r = e[n], i = Pe(r) ? Du(r) : Ln(r);
      if (i)
        for (const o in i)
          t[o] = i[o];
    }
    return t;
  } else if (Pe(e) || _e(e))
    return e;
}
const Mu = /;(?![^(]*\))/g, qu = /:([^]+)/, $u = /\/\*[^]*?\*\//g;
function Du(e) {
  const t = {};
  return e.replace($u, "").split(Mu).forEach((n) => {
    if (n) {
      const r = n.split(qu);
      r.length > 1 && (t[r[0].trim()] = r[1].trim());
    }
  }), t;
}
function Mt(e) {
  let t = "";
  if (Pe(e))
    t = e;
  else if (Z(e))
    for (let n = 0; n < e.length; n++) {
      const r = Mt(e[n]);
      r && (t += r + " ");
    }
  else if (_e(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function Sr(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !Pe(t) && (e.class = Mt(t)), n && (e.style = Ln(n)), e;
}
const Lu = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Bu = /* @__PURE__ */ Oo(Lu);
function Sl(e) {
  return !!e || e === "";
}
function Nu(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let r = 0; n && r < e.length; r++)
    n = dn(e[r], t[r]);
  return n;
}
function dn(e, t) {
  if (e === t) return !0;
  let n = ds(e), r = ds(t);
  if (n || r)
    return n && r ? e.getTime() === t.getTime() : !1;
  if (n = bt(e), r = bt(t), n || r)
    return e === t;
  if (n = Z(e), r = Z(t), n || r)
    return n && r ? Nu(e, t) : !1;
  if (n = _e(e), r = _e(t), n || r) {
    if (!n || !r)
      return !1;
    const i = Object.keys(e).length, o = Object.keys(t).length;
    if (i !== o)
      return !1;
    for (const s in e) {
      const l = e.hasOwnProperty(s), a = t.hasOwnProperty(s);
      if (l && !a || !l && a || !dn(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Po(e, t) {
  return e.findIndex((n) => dn(n, t));
}
const El = (e) => !!(e && e.__v_isRef === !0), ke = (e) => Pe(e) ? e : e == null ? "" : Z(e) || _e(e) && (e.toString === xl || !ne(e.toString)) ? El(e) ? ke(e.value) : JSON.stringify(e, Ol, 2) : String(e), Ol = (e, t) => El(t) ? Ol(e, t.value) : On(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [r, i], o) => (n[ki(r, o) + " =>"] = i, n),
    {}
  )
} : Dn(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => ki(n))
} : bt(t) ? ki(t) : _e(t) && !Z(t) && !_l(t) ? String(t) : t, ki = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    bt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let We;
class Al {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = We, !t && We && (this.index = (We.scopes || (We.scopes = [])).push(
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
      const n = We;
      try {
        return We = this, t();
      } finally {
        We = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = We, We = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (We = this.prevScope, this.prevScope = void 0);
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, r;
      for (n = 0, r = this.effects.length; n < r; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, r = this.cleanups.length; n < r; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        for (n = 0, r = this.scopes.length; n < r; n++)
          this.scopes[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const i = this.parent.scopes.pop();
        i && i !== this && (this.parent.scopes[this.index] = i, i.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Tl(e) {
  return new Al(e);
}
function Bn() {
  return We;
}
function Er(e, t = !1) {
  We && We.cleanups.push(e);
}
let Se;
const Mi = /* @__PURE__ */ new WeakSet();
class Il {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, We && We.active && We.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Mi.has(this) && (Mi.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Rl(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, hs(this), Fl(this);
    const t = Se, n = gt;
    Se = this, gt = !0;
    try {
      return this.fn();
    } finally {
      kl(this), Se = t, gt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ko(t);
      this.deps = this.depsTail = void 0, hs(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Mi.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Qi(this) && this.run();
  }
  get dirty() {
    return Qi(this);
  }
}
let Pl = 0, ir, or;
function Rl(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = or, or = e;
    return;
  }
  e.next = ir, ir = e;
}
function Ro() {
  Pl++;
}
function Fo() {
  if (--Pl > 0)
    return;
  if (or) {
    let t = or;
    for (or = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; ir; ) {
    let t = ir;
    for (ir = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (r) {
          e || (e = r);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function Fl(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function kl(e) {
  let t, n = e.depsTail, r = n;
  for (; r; ) {
    const i = r.prevDep;
    r.version === -1 ? (r === n && (n = i), ko(r), Vu(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = i;
  }
  e.deps = t, e.depsTail = n;
}
function Qi(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Ml(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Ml(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === pr) || (e.globalVersion = pr, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Qi(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Se, r = gt;
  Se = e, gt = !0;
  try {
    Fl(e);
    const i = e.fn(e._value);
    (t.version === 0 || Je(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    Se = n, gt = r, kl(e), e.flags &= -3;
  }
}
function ko(e, t = !1) {
  const { dep: n, prevSub: r, nextSub: i } = e;
  if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
    n.computed.flags &= -5;
    for (let o = n.computed.deps; o; o = o.nextDep)
      ko(o, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Vu(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let gt = !0;
const ql = [];
function qt() {
  ql.push(gt), gt = !1;
}
function $t() {
  const e = ql.pop();
  gt = e === void 0 ? !0 : e;
}
function hs(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = Se;
    Se = void 0;
    try {
      t();
    } finally {
      Se = n;
    }
  }
}
let pr = 0;
class ju {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class vi {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Se || !gt || Se === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Se)
      n = this.activeLink = new ju(Se, this), Se.deps ? (n.prevDep = Se.depsTail, Se.depsTail.nextDep = n, Se.depsTail = n) : Se.deps = Se.depsTail = n, $l(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const r = n.nextDep;
      r.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = r), n.prevDep = Se.depsTail, n.nextDep = void 0, Se.depsTail.nextDep = n, Se.depsTail = n, Se.deps === n && (Se.deps = r);
    }
    return n;
  }
  trigger(t) {
    this.version++, pr++, this.notify(t);
  }
  notify(t) {
    Ro();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Fo();
    }
  }
}
function $l(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let r = t.deps; r; r = r.nextDep)
        $l(r);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const zr = /* @__PURE__ */ new WeakMap(), fn = Symbol(
  ""
), eo = Symbol(
  ""
), hr = Symbol(
  ""
);
function ze(e, t, n) {
  if (gt && Se) {
    let r = zr.get(e);
    r || zr.set(e, r = /* @__PURE__ */ new Map());
    let i = r.get(n);
    i || (r.set(n, i = new vi()), i.map = r, i.key = n), i.track();
  }
}
function Rt(e, t, n, r, i, o) {
  const s = zr.get(e);
  if (!s) {
    pr++;
    return;
  }
  const l = (a) => {
    a && a.trigger();
  };
  if (Ro(), t === "clear")
    s.forEach(l);
  else {
    const a = Z(e), c = a && Io(n);
    if (a && n === "length") {
      const u = Number(r);
      s.forEach((f, h) => {
        (h === "length" || h === hr || !bt(h) && h >= u) && l(f);
      });
    } else
      switch ((n !== void 0 || s.has(void 0)) && l(s.get(n)), c && l(s.get(hr)), t) {
        case "add":
          a ? c && l(s.get("length")) : (l(s.get(fn)), On(e) && l(s.get(eo)));
          break;
        case "delete":
          a || (l(s.get(fn)), On(e) && l(s.get(eo)));
          break;
        case "set":
          On(e) && l(s.get(fn));
          break;
      }
  }
  Fo();
}
function Hu(e, t) {
  const n = zr.get(e);
  return n && n.get(t);
}
function xn(e) {
  const t = ce(e);
  return t === e ? t : (ze(t, "iterate", hr), ft(e) ? t : t.map(He));
}
function mi(e) {
  return ze(e = ce(e), "iterate", hr), e;
}
const Uu = {
  __proto__: null,
  [Symbol.iterator]() {
    return qi(this, Symbol.iterator, He);
  },
  concat(...e) {
    return xn(this).concat(
      ...e.map((t) => Z(t) ? xn(t) : t)
    );
  },
  entries() {
    return qi(this, "entries", (e) => (e[1] = He(e[1]), e));
  },
  every(e, t) {
    return It(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return It(this, "filter", e, t, (n) => n.map(He), arguments);
  },
  find(e, t) {
    return It(this, "find", e, t, He, arguments);
  },
  findIndex(e, t) {
    return It(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return It(this, "findLast", e, t, He, arguments);
  },
  findLastIndex(e, t) {
    return It(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return It(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return $i(this, "includes", e);
  },
  indexOf(...e) {
    return $i(this, "indexOf", e);
  },
  join(e) {
    return xn(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return $i(this, "lastIndexOf", e);
  },
  map(e, t) {
    return It(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return zn(this, "pop");
  },
  push(...e) {
    return zn(this, "push", e);
  },
  reduce(e, ...t) {
    return vs(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return vs(this, "reduceRight", e, t);
  },
  shift() {
    return zn(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return It(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return zn(this, "splice", e);
  },
  toReversed() {
    return xn(this).toReversed();
  },
  toSorted(e) {
    return xn(this).toSorted(e);
  },
  toSpliced(...e) {
    return xn(this).toSpliced(...e);
  },
  unshift(...e) {
    return zn(this, "unshift", e);
  },
  values() {
    return qi(this, "values", He);
  }
};
function qi(e, t, n) {
  const r = mi(e), i = r[t]();
  return r !== e && !ft(e) && (i._next = i.next, i.next = () => {
    const o = i._next();
    return o.done || (o.value = n(o.value)), o;
  }), i;
}
const Ku = Array.prototype;
function It(e, t, n, r, i, o) {
  const s = mi(e), l = s !== e && !ft(e), a = s[t];
  if (a !== Ku[t]) {
    const f = a.apply(e, o);
    return l ? He(f) : f;
  }
  let c = n;
  s !== e && (l ? c = function(f, h) {
    return n.call(this, He(f), h, e);
  } : n.length > 2 && (c = function(f, h) {
    return n.call(this, f, h, e);
  }));
  const u = a.call(s, c, r);
  return l && i ? i(u) : u;
}
function vs(e, t, n, r) {
  const i = mi(e);
  let o = n;
  return i !== e && (ft(e) ? n.length > 3 && (o = function(s, l, a) {
    return n.call(this, s, l, a, e);
  }) : o = function(s, l, a) {
    return n.call(this, s, He(l), a, e);
  }), i[t](o, ...r);
}
function $i(e, t, n) {
  const r = ce(e);
  ze(r, "iterate", hr);
  const i = r[t](...n);
  return (i === -1 || i === !1) && Mo(n[0]) ? (n[0] = ce(n[0]), r[t](...n)) : i;
}
function zn(e, t, n = []) {
  qt(), Ro();
  const r = ce(e)[t].apply(e, n);
  return Fo(), $t(), r;
}
const Wu = /* @__PURE__ */ Oo("__proto__,__v_isRef,__isVue"), Dl = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(bt)
);
function zu(e) {
  bt(e) || (e = String(e));
  const t = ce(this);
  return ze(t, "has", e), t.hasOwnProperty(e);
}
class Ll {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, r) {
    if (n === "__v_skip") return t.__v_skip;
    const i = this._isReadonly, o = this._isShallow;
    if (n === "__v_isReactive")
      return !i;
    if (n === "__v_isReadonly")
      return i;
    if (n === "__v_isShallow")
      return o;
    if (n === "__v_raw")
      return r === (i ? o ? Ul : Hl : o ? jl : Vl).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(r) ? t : void 0;
    const s = Z(t);
    if (!i) {
      let a;
      if (s && (a = Uu[n]))
        return a;
      if (n === "hasOwnProperty")
        return zu;
    }
    const l = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      $e(t) ? t : r
    );
    if ((bt(n) ? Dl.has(n) : Wu(n)) || (i || ze(t, "get", n), o))
      return l;
    if ($e(l)) {
      const a = s && Io(n) ? l : l.value;
      return i && _e(a) ? no(a) : a;
    }
    return _e(l) ? i ? no(l) : Nn(l) : l;
  }
}
class Bl extends Ll {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, r, i) {
    let o = t[n];
    if (!this._isShallow) {
      const a = Qt(o);
      if (!ft(r) && !Qt(r) && (o = ce(o), r = ce(r)), !Z(t) && $e(o) && !$e(r))
        return a || (o.value = r), !0;
    }
    const s = Z(t) && Io(n) ? Number(n) < t.length : ye(t, n), l = Reflect.set(
      t,
      n,
      r,
      $e(t) ? t : i
    );
    return t === ce(i) && (s ? Je(r, o) && Rt(t, "set", n, r) : Rt(t, "add", n, r)), l;
  }
  deleteProperty(t, n) {
    const r = ye(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && r && Rt(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const r = Reflect.has(t, n);
    return (!bt(n) || !Dl.has(n)) && ze(t, "has", n), r;
  }
  ownKeys(t) {
    return ze(
      t,
      "iterate",
      Z(t) ? "length" : fn
    ), Reflect.ownKeys(t);
  }
}
class Nl extends Ll {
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
const Gu = /* @__PURE__ */ new Bl(), Yu = /* @__PURE__ */ new Nl(), Xu = /* @__PURE__ */ new Bl(!0), Ju = /* @__PURE__ */ new Nl(!0), to = (e) => e, Rr = (e) => Reflect.getPrototypeOf(e);
function Zu(e, t, n) {
  return function(...r) {
    const i = this.__v_raw, o = ce(i), s = On(o), l = e === "entries" || e === Symbol.iterator && s, a = e === "keys" && s, c = i[e](...r), u = n ? to : t ? Gr : He;
    return !t && ze(
      o,
      "iterate",
      a ? eo : fn
    ), {
      // iterator protocol
      next() {
        const { value: f, done: h } = c.next();
        return h ? { value: f, done: h } : {
          value: l ? [u(f[0]), u(f[1])] : u(f),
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
function Fr(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Qu(e, t) {
  const n = {
    get(i) {
      const o = this.__v_raw, s = ce(o), l = ce(i);
      e || (Je(i, l) && ze(s, "get", i), ze(s, "get", l));
      const { has: a } = Rr(s), c = t ? to : e ? Gr : He;
      if (a.call(s, i))
        return c(o.get(i));
      if (a.call(s, l))
        return c(o.get(l));
      o !== s && o.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && ze(ce(i), "iterate", fn), i.size;
    },
    has(i) {
      const o = this.__v_raw, s = ce(o), l = ce(i);
      return e || (Je(i, l) && ze(s, "has", i), ze(s, "has", l)), i === l ? o.has(i) : o.has(i) || o.has(l);
    },
    forEach(i, o) {
      const s = this, l = s.__v_raw, a = ce(l), c = t ? to : e ? Gr : He;
      return !e && ze(a, "iterate", fn), l.forEach((u, f) => i.call(o, c(u), c(f), s));
    }
  };
  return Ke(
    n,
    e ? {
      add: Fr("add"),
      set: Fr("set"),
      delete: Fr("delete"),
      clear: Fr("clear")
    } : {
      add(i) {
        !t && !ft(i) && !Qt(i) && (i = ce(i));
        const o = ce(this);
        return Rr(o).has.call(o, i) || (o.add(i), Rt(o, "add", i, i)), this;
      },
      set(i, o) {
        !t && !ft(o) && !Qt(o) && (o = ce(o));
        const s = ce(this), { has: l, get: a } = Rr(s);
        let c = l.call(s, i);
        c || (i = ce(i), c = l.call(s, i));
        const u = a.call(s, i);
        return s.set(i, o), c ? Je(o, u) && Rt(s, "set", i, o) : Rt(s, "add", i, o), this;
      },
      delete(i) {
        const o = ce(this), { has: s, get: l } = Rr(o);
        let a = s.call(o, i);
        a || (i = ce(i), a = s.call(o, i)), l && l.call(o, i);
        const c = o.delete(i);
        return a && Rt(o, "delete", i, void 0), c;
      },
      clear() {
        const i = ce(this), o = i.size !== 0, s = i.clear();
        return o && Rt(
          i,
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
  ].forEach((i) => {
    n[i] = Zu(i, e, t);
  }), n;
}
function gi(e, t) {
  const n = Qu(e, t);
  return (r, i, o) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? r : Reflect.get(
    ye(n, i) && i in r ? n : r,
    i,
    o
  );
}
const ec = {
  get: /* @__PURE__ */ gi(!1, !1)
}, tc = {
  get: /* @__PURE__ */ gi(!1, !0)
}, nc = {
  get: /* @__PURE__ */ gi(!0, !1)
}, rc = {
  get: /* @__PURE__ */ gi(!0, !0)
}, Vl = /* @__PURE__ */ new WeakMap(), jl = /* @__PURE__ */ new WeakMap(), Hl = /* @__PURE__ */ new WeakMap(), Ul = /* @__PURE__ */ new WeakMap();
function ic(e) {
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
function oc(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : ic(Ru(e));
}
function Nn(e) {
  return Qt(e) ? e : yi(
    e,
    !1,
    Gu,
    ec,
    Vl
  );
}
function sc(e) {
  return yi(
    e,
    !1,
    Xu,
    tc,
    jl
  );
}
function no(e) {
  return yi(
    e,
    !0,
    Yu,
    nc,
    Hl
  );
}
function _n(e) {
  return yi(
    e,
    !0,
    Ju,
    rc,
    Ul
  );
}
function yi(e, t, n, r, i) {
  if (!_e(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const o = oc(e);
  if (o === 0)
    return e;
  const s = i.get(e);
  if (s)
    return s;
  const l = new Proxy(
    e,
    o === 2 ? r : n
  );
  return i.set(e, l), l;
}
function Gt(e) {
  return Qt(e) ? Gt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Qt(e) {
  return !!(e && e.__v_isReadonly);
}
function ft(e) {
  return !!(e && e.__v_isShallow);
}
function Mo(e) {
  return e ? !!e.__v_raw : !1;
}
function ce(e) {
  const t = e && e.__v_raw;
  return t ? ce(t) : e;
}
function ro(e) {
  return !ye(e, "__v_skip") && Object.isExtensible(e) && Cl(e, "__v_skip", !0), e;
}
const He = (e) => _e(e) ? Nn(e) : e, Gr = (e) => _e(e) ? no(e) : e;
function $e(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function j(e) {
  return Kl(e, !1);
}
function yt(e) {
  return Kl(e, !0);
}
function Kl(e, t) {
  return $e(e) ? e : new lc(e, t);
}
class lc {
  constructor(t, n) {
    this.dep = new vi(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : ce(t), this._value = n ? t : He(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, r = this.__v_isShallow || ft(t) || Qt(t);
    t = r ? t : ce(t), Je(t, n) && (this._rawValue = t, this._value = r ? t : He(t), this.dep.trigger());
  }
}
function ac(e) {
  e.dep && e.dep.trigger();
}
function _(e) {
  return $e(e) ? e.value : e;
}
function qe(e) {
  return ne(e) ? e() : _(e);
}
const uc = {
  get: (e, t, n) => t === "__v_raw" ? e : _(Reflect.get(e, t, n)),
  set: (e, t, n, r) => {
    const i = e[t];
    return $e(i) && !$e(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
  }
};
function Wl(e) {
  return Gt(e) ? e : new Proxy(e, uc);
}
class cc {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new vi(), { get: r, set: i } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = r, this._set = i;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function zl(e) {
  return new cc(e);
}
function Or(e) {
  const t = Z(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = Gl(e, n);
  return t;
}
class fc {
  constructor(t, n, r) {
    this._object = t, this._key = n, this._defaultValue = r, this.__v_isRef = !0, this._value = void 0;
  }
  get value() {
    const t = this._object[this._key];
    return this._value = t === void 0 ? this._defaultValue : t;
  }
  set value(t) {
    this._object[this._key] = t;
  }
  get dep() {
    return Hu(ce(this._object), this._key);
  }
}
class dc {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
function pc(e, t, n) {
  return $e(e) ? e : ne(e) ? new dc(e) : _e(e) && arguments.length > 1 ? Gl(e, t, n) : j(e);
}
function Gl(e, t, n) {
  const r = e[t];
  return $e(r) ? r : new fc(e, t, n);
}
class hc {
  constructor(t, n, r) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new vi(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = pr - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = r;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Se !== this)
      return Rl(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Ml(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function vc(e, t, n = !1) {
  let r, i;
  return ne(e) ? r = e : (r = e.get, i = e.set), new hc(r, i, n);
}
const kr = {}, Yr = /* @__PURE__ */ new WeakMap();
let cn;
function mc(e, t = !1, n = cn) {
  if (n) {
    let r = Yr.get(n);
    r || Yr.set(n, r = []), r.push(e);
  }
}
function gc(e, t, n = me) {
  const { immediate: r, deep: i, once: o, scheduler: s, augmentJob: l, call: a } = n, c = (x) => i ? x : ft(x) || i === !1 || i === 0 ? Ft(x, 1) : Ft(x);
  let u, f, h, d, p = !1, v = !1;
  if ($e(e) ? (f = () => e.value, p = ft(e)) : Gt(e) ? (f = () => c(e), p = !0) : Z(e) ? (v = !0, p = e.some((x) => Gt(x) || ft(x)), f = () => e.map((x) => {
    if ($e(x))
      return x.value;
    if (Gt(x))
      return c(x);
    if (ne(x))
      return a ? a(x, 2) : x();
  })) : ne(e) ? t ? f = a ? () => a(e, 2) : e : f = () => {
    if (h) {
      qt();
      try {
        h();
      } finally {
        $t();
      }
    }
    const x = cn;
    cn = u;
    try {
      return a ? a(e, 3, [d]) : e(d);
    } finally {
      cn = x;
    }
  } : f = Et, t && i) {
    const x = f, A = i === !0 ? 1 / 0 : i;
    f = () => Ft(x(), A);
  }
  const b = Bn(), w = () => {
    u.stop(), b && b.active && To(b.effects, u);
  };
  if (o && t) {
    const x = t;
    t = (...A) => {
      x(...A), w();
    };
  }
  let m = v ? new Array(e.length).fill(kr) : kr;
  const g = (x) => {
    if (!(!(u.flags & 1) || !u.dirty && !x))
      if (t) {
        const A = u.run();
        if (i || p || (v ? A.some((R, I) => Je(R, m[I])) : Je(A, m))) {
          h && h();
          const R = cn;
          cn = u;
          try {
            const I = [
              A,
              // pass undefined as the old value when it's changed for the first time
              m === kr ? void 0 : v && m[0] === kr ? [] : m,
              d
            ];
            m = A, a ? a(t, 3, I) : (
              // @ts-expect-error
              t(...I)
            );
          } finally {
            cn = R;
          }
        }
      } else
        u.run();
  };
  return l && l(g), u = new Il(f), u.scheduler = s ? () => s(g, !1) : g, d = (x) => mc(x, !1, u), h = u.onStop = () => {
    const x = Yr.get(u);
    if (x) {
      if (a)
        a(x, 4);
      else
        for (const A of x) A();
      Yr.delete(u);
    }
  }, t ? r ? g(!0) : m = u.run() : s ? s(g.bind(null, !0), !0) : u.run(), w.pause = u.pause.bind(u), w.resume = u.resume.bind(u), w.stop = w, w;
}
function Ft(e, t = 1 / 0, n) {
  if (t <= 0 || !_e(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, $e(e))
    Ft(e.value, t, n);
  else if (Z(e))
    for (let r = 0; r < e.length; r++)
      Ft(e[r], t, n);
  else if (Dn(e) || On(e))
    e.forEach((r) => {
      Ft(r, t, n);
    });
  else if (_l(e)) {
    for (const r in e)
      Ft(e[r], t, n);
    for (const r of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, r) && Ft(e[r], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Ar(e, t, n, r) {
  try {
    return r ? e(...r) : e();
  } catch (i) {
    bi(i, t, n);
  }
}
function Ot(e, t, n, r) {
  if (ne(e)) {
    const i = Ar(e, t, n, r);
    return i && wl(i) && i.catch((o) => {
      bi(o, t, n);
    }), i;
  }
  if (Z(e)) {
    const i = [];
    for (let o = 0; o < e.length; o++)
      i.push(Ot(e[o], t, n, r));
    return i;
  }
}
function bi(e, t, n, r = !0) {
  const i = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || me;
  if (t) {
    let l = t.parent;
    const a = t.proxy, c = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; l; ) {
      const u = l.ec;
      if (u) {
        for (let f = 0; f < u.length; f++)
          if (u[f](e, a, c) === !1)
            return;
      }
      l = l.parent;
    }
    if (o) {
      qt(), Ar(o, null, 10, [
        e,
        a,
        c
      ]), $t();
      return;
    }
  }
  yc(e, n, i, r, s);
}
function yc(e, t, n, r = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const Ze = [];
let Ct = -1;
const An = [];
let Kt = null, Cn = 0;
const Yl = /* @__PURE__ */ Promise.resolve();
let Xr = null;
function Ie(e) {
  const t = Xr || Yl;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function bc(e) {
  let t = Ct + 1, n = Ze.length;
  for (; t < n; ) {
    const r = t + n >>> 1, i = Ze[r], o = vr(i);
    o < e || o === e && i.flags & 2 ? t = r + 1 : n = r;
  }
  return t;
}
function qo(e) {
  if (!(e.flags & 1)) {
    const t = vr(e), n = Ze[Ze.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= vr(n) ? Ze.push(e) : Ze.splice(bc(t), 0, e), e.flags |= 1, Xl();
  }
}
function Xl() {
  Xr || (Xr = Yl.then(Zl));
}
function wc(e) {
  Z(e) ? An.push(...e) : Kt && e.id === -1 ? Kt.splice(Cn + 1, 0, e) : e.flags & 1 || (An.push(e), e.flags |= 1), Xl();
}
function ms(e, t, n = Ct + 1) {
  for (; n < Ze.length; n++) {
    const r = Ze[n];
    if (r && r.flags & 2) {
      if (e && r.id !== e.uid)
        continue;
      Ze.splice(n, 1), n--, r.flags & 4 && (r.flags &= -2), r(), r.flags & 4 || (r.flags &= -2);
    }
  }
}
function Jl(e) {
  if (An.length) {
    const t = [...new Set(An)].sort(
      (n, r) => vr(n) - vr(r)
    );
    if (An.length = 0, Kt) {
      Kt.push(...t);
      return;
    }
    for (Kt = t, Cn = 0; Cn < Kt.length; Cn++) {
      const n = Kt[Cn];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    Kt = null, Cn = 0;
  }
}
const vr = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Zl(e) {
  try {
    for (Ct = 0; Ct < Ze.length; Ct++) {
      const t = Ze[Ct];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Ar(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Ct < Ze.length; Ct++) {
      const t = Ze[Ct];
      t && (t.flags &= -2);
    }
    Ct = -1, Ze.length = 0, Jl(), Xr = null, (Ze.length || An.length) && Zl();
  }
}
let Ue = null, Ql = null;
function Jr(e) {
  const t = Ue;
  return Ue = e, Ql = e && e.type.__scopeId || null, t;
}
function Y(e, t = Ue, n) {
  if (!t || e._n)
    return e;
  const r = (...i) => {
    r._d && ti(-1);
    const o = Jr(t);
    let s;
    try {
      s = e(...i);
    } finally {
      Jr(o), r._d && ti(1);
    }
    return s;
  };
  return r._n = !0, r._c = !0, r._d = !0, r;
}
function Zn(e, t) {
  if (Ue === null)
    return e;
  const n = Ei(Ue), r = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [o, s, l, a = me] = t[i];
    o && (ne(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && Ft(s), r.push({
      dir: o,
      instance: n,
      value: s,
      oldValue: void 0,
      arg: l,
      modifiers: a
    }));
  }
  return e;
}
function ln(e, t, n, r) {
  const i = e.dirs, o = t && t.dirs;
  for (let s = 0; s < i.length; s++) {
    const l = i[s];
    o && (l.oldValue = o[s].value);
    let a = l.dir[r];
    a && (qt(), Ot(a, n, 8, [
      e.el,
      l,
      e,
      t
    ]), $t());
  }
}
const ea = Symbol("_vte"), xc = (e) => e.__isTeleport, sr = (e) => e && (e.disabled || e.disabled === ""), gs = (e) => e && (e.defer || e.defer === ""), ys = (e) => typeof SVGElement < "u" && e instanceof SVGElement, bs = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, io = (e, t) => {
  const n = e && e.to;
  return Pe(n) ? t ? t(n) : null : n;
}, ta = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, r, i, o, s, l, a, c) {
    const {
      mc: u,
      pc: f,
      pbc: h,
      o: { insert: d, querySelector: p, createText: v, createComment: b }
    } = c, w = sr(t.props);
    let { shapeFlag: m, children: g, dynamicChildren: x } = t;
    if (e == null) {
      const A = t.el = v(""), R = t.anchor = v("");
      d(A, n, r), d(R, n, r);
      const I = (O, W) => {
        m & 16 && u(
          g,
          O,
          W,
          i,
          o,
          s,
          l,
          a
        );
      }, $ = () => {
        const O = t.target = io(t.props, p), W = na(O, t, v, d);
        O && (s !== "svg" && ys(O) ? s = "svg" : s !== "mathml" && bs(O) && (s = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(O), w || (I(O, W), Nr(t, !1)));
      };
      w && (I(n, R), Nr(t, !0)), gs(t.props) ? (t.el.__isMounted = !1, Xe(() => {
        $(), delete t.el.__isMounted;
      }, o)) : $();
    } else {
      if (gs(t.props) && e.el.__isMounted === !1) {
        Xe(() => {
          ta.process(
            e,
            t,
            n,
            r,
            i,
            o,
            s,
            l,
            a,
            c
          );
        }, o);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const A = t.anchor = e.anchor, R = t.target = e.target, I = t.targetAnchor = e.targetAnchor, $ = sr(e.props), O = $ ? n : R, W = $ ? A : I;
      if (s === "svg" || ys(R) ? s = "svg" : (s === "mathml" || bs(R)) && (s = "mathml"), x ? (h(
        e.dynamicChildren,
        x,
        O,
        i,
        o,
        s,
        l
      ), jo(e, t, !0)) : a || f(
        e,
        t,
        O,
        W,
        i,
        o,
        s,
        l,
        !1
      ), w)
        $ ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Mr(
          t,
          n,
          A,
          c,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ae = t.target = io(
          t.props,
          p
        );
        ae && Mr(
          t,
          ae,
          null,
          c,
          0
        );
      } else $ && Mr(
        t,
        R,
        I,
        c,
        1
      );
      Nr(t, w);
    }
  },
  remove(e, t, n, { um: r, o: { remove: i } }, o) {
    const {
      shapeFlag: s,
      children: l,
      anchor: a,
      targetStart: c,
      targetAnchor: u,
      target: f,
      props: h
    } = e;
    if (f && (i(c), i(u)), o && i(a), s & 16) {
      const d = o || !sr(h);
      for (let p = 0; p < l.length; p++) {
        const v = l[p];
        r(
          v,
          t,
          n,
          d,
          !!v.dynamicChildren
        );
      }
    }
  },
  move: Mr,
  hydrate: _c
};
function Mr(e, t, n, { o: { insert: r }, m: i }, o = 2) {
  o === 0 && r(e.targetAnchor, t, n);
  const { el: s, anchor: l, shapeFlag: a, children: c, props: u } = e, f = o === 2;
  if (f && r(s, t, n), (!f || sr(u)) && a & 16)
    for (let h = 0; h < c.length; h++)
      i(
        c[h],
        t,
        n,
        2
      );
  f && r(l, t, n);
}
function _c(e, t, n, r, i, o, {
  o: { nextSibling: s, parentNode: l, querySelector: a, insert: c, createText: u }
}, f) {
  function h(v, b, w, m) {
    b.anchor = f(
      s(v),
      b,
      l(v),
      n,
      r,
      i,
      o
    ), b.targetStart = w, b.targetAnchor = m;
  }
  const d = t.target = io(
    t.props,
    a
  ), p = sr(t.props);
  if (d) {
    const v = d._lpa || d.firstChild;
    if (t.shapeFlag & 16)
      if (p)
        h(
          e,
          t,
          v,
          v && s(v)
        );
      else {
        t.anchor = s(e);
        let b = v;
        for (; b; ) {
          if (b && b.nodeType === 8) {
            if (b.data === "teleport start anchor")
              t.targetStart = b;
            else if (b.data === "teleport anchor") {
              t.targetAnchor = b, d._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          b = s(b);
        }
        t.targetAnchor || na(d, t, u, c), f(
          v && s(v),
          t,
          d,
          n,
          r,
          i,
          o
        );
      }
    Nr(t, p);
  } else p && t.shapeFlag & 16 && h(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const Cc = ta;
function Nr(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let r, i;
    for (t ? (r = e.el, i = e.anchor) : (r = e.targetStart, i = e.targetAnchor); r && r !== i; )
      r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
    n.ut();
  }
}
function na(e, t, n, r) {
  const i = t.targetStart = n(""), o = t.targetAnchor = n("");
  return i[ea] = o, e && (r(i, e), r(o, e)), o;
}
const Sc = Symbol("_leaveCb");
function $o(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, $o(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function fe(e, t) {
  return ne(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Ke({ name: e.name }, t, { setup: e })
  ) : e;
}
function ra() {
  const e = je();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function ia(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Zr = /* @__PURE__ */ new WeakMap();
function lr(e, t, n, r, i = !1) {
  if (Z(e)) {
    e.forEach(
      (p, v) => lr(
        p,
        t && (Z(t) ? t[v] : t),
        n,
        r,
        i
      )
    );
    return;
  }
  if (Tn(r) && !i) {
    r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && lr(e, t, n, r.component.subTree);
    return;
  }
  const o = r.shapeFlag & 4 ? Ei(r.component) : r.el, s = i ? null : o, { i: l, r: a } = e, c = t && t.r, u = l.refs === me ? l.refs = {} : l.refs, f = l.setupState, h = ce(f), d = f === me ? bl : (p) => ye(h, p);
  if (c != null && c !== a) {
    if (ws(t), Pe(c))
      u[c] = null, d(c) && (f[c] = null);
    else if ($e(c)) {
      c.value = null;
      const p = t;
      p.k && (u[p.k] = null);
    }
  }
  if (ne(a))
    Ar(a, l, 12, [s, u]);
  else {
    const p = Pe(a), v = $e(a);
    if (p || v) {
      const b = () => {
        if (e.f) {
          const w = p ? d(a) ? f[a] : u[a] : a.value;
          if (i)
            Z(w) && To(w, o);
          else if (Z(w))
            w.includes(o) || w.push(o);
          else if (p)
            u[a] = [o], d(a) && (f[a] = u[a]);
          else {
            const m = [o];
            a.value = m, e.k && (u[e.k] = m);
          }
        } else p ? (u[a] = s, d(a) && (f[a] = s)) : v && (a.value = s, e.k && (u[e.k] = s));
      };
      if (s) {
        const w = () => {
          b(), Zr.delete(e);
        };
        w.id = -1, Zr.set(e, w), Xe(w, n);
      } else
        ws(e), b();
    }
  }
}
function ws(e) {
  const t = Zr.get(e);
  t && (t.flags |= 8, Zr.delete(e));
}
hi().requestIdleCallback;
hi().cancelIdleCallback;
const Tn = (e) => !!e.type.__asyncLoader, oa = (e) => e.type.__isKeepAlive;
function Do(e, t) {
  sa(e, "a", t);
}
function Lo(e, t) {
  sa(e, "da", t);
}
function sa(e, t, n = Ge) {
  const r = e.__wdc || (e.__wdc = () => {
    let i = n;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return e();
  });
  if (wi(t, r, n), n) {
    let i = n.parent;
    for (; i && i.parent; )
      oa(i.parent.vnode) && Ec(r, t, n, i), i = i.parent;
  }
}
function Ec(e, t, n, r) {
  const i = wi(
    t,
    e,
    r,
    !0
    /* prepend */
  );
  rn(() => {
    To(r[t], i);
  }, n);
}
function wi(e, t, n = Ge, r = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), o = t.__weh || (t.__weh = (...s) => {
      qt();
      const l = Ir(n), a = Ot(t, n, e, s);
      return l(), $t(), a;
    });
    return r ? i.unshift(o) : i.push(o), o;
  }
}
const Ht = (e) => (t, n = Ge) => {
  (!yr || e === "sp") && wi(e, (...r) => t(...r), n);
}, la = Ht("bm"), Be = Ht("m"), xi = Ht(
  "bu"
), pn = Ht("u"), Dt = Ht(
  "bum"
), rn = Ht("um"), Oc = Ht(
  "sp"
), Ac = Ht("rtg"), Tc = Ht("rtc");
function Ic(e, t = Ge) {
  wi("ec", e, t);
}
const Pc = "components", aa = Symbol.for("v-ndc");
function ua(e) {
  return Pe(e) ? Rc(Pc, e, !1) || e : e || aa;
}
function Rc(e, t, n = !0, r = !1) {
  const i = Ue || Ge;
  if (i) {
    const o = i.type;
    {
      const l = yf(
        o,
        !1
      );
      if (l && (l === t || l === et(t) || l === pi(et(t))))
        return o;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      xs(i[e] || o[e], t) || // global registration
      xs(i.appContext[e], t)
    );
    return !s && r ? o : s;
  }
}
function xs(e, t) {
  return e && (e[t] || e[et(t)] || e[pi(et(t))]);
}
function ar(e, t, n, r) {
  let i;
  const o = n, s = Z(e);
  if (s || Pe(e)) {
    const l = s && Gt(e);
    let a = !1, c = !1;
    l && (a = !ft(e), c = Qt(e), e = mi(e)), i = new Array(e.length);
    for (let u = 0, f = e.length; u < f; u++)
      i[u] = t(
        a ? c ? Gr(He(e[u])) : He(e[u]) : e[u],
        u,
        void 0,
        o
      );
  } else if (typeof e == "number") {
    i = new Array(e);
    for (let l = 0; l < e; l++)
      i[l] = t(l + 1, l, void 0, o);
  } else if (_e(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (l, a) => t(l, a, void 0, o)
      );
    else {
      const l = Object.keys(e);
      i = new Array(l.length);
      for (let a = 0, c = l.length; a < c; a++) {
        const u = l[a];
        i[a] = t(e[u], u, a, o);
      }
    }
  else
    i = [];
  return i;
}
function pe(e, t, n = {}, r, i) {
  if (Ue.ce || Ue.parent && Tn(Ue.parent) && Ue.parent.ce) {
    const c = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), N(), re(
      Me,
      null,
      [te("slot", n, r && r())],
      c ? -2 : 64
    );
  }
  let o = e[t];
  o && o._c && (o._d = !1), N();
  const s = o && ca(o(n)), l = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, a = re(
    Me,
    {
      key: (l && !bt(l) ? l : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && r ? "_fb" : "")
    },
    s || (r ? r() : []),
    s && e._ === 1 ? 64 : -2
  );
  return a.scopeId && (a.slotScopeIds = [a.scopeId + "-s"]), o && o._c && (o._d = !0), a;
}
function ca(e) {
  return e.some((t) => gr(t) ? !(t.type === At || t.type === Me && !ca(t.children)) : !0) ? e : null;
}
function Fc(e, t) {
  const n = {};
  for (const r in e)
    n[rr(r)] = e[r];
  return n;
}
const oo = (e) => e ? Ra(e) ? Ei(e) : oo(e.parent) : null, ur = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Ke(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => oo(e.parent),
    $root: (e) => oo(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => da(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      qo(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Ie.bind(e.proxy)),
    $watch: (e) => tf.bind(e)
  })
), Di = (e, t) => e !== me && !e.__isScriptSetup && ye(e, t), kc = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: r, data: i, props: o, accessCache: s, type: l, appContext: a } = e;
    let c;
    if (t[0] !== "$") {
      const d = s[t];
      if (d !== void 0)
        switch (d) {
          case 1:
            return r[t];
          case 2:
            return i[t];
          case 4:
            return n[t];
          case 3:
            return o[t];
        }
      else {
        if (Di(r, t))
          return s[t] = 1, r[t];
        if (i !== me && ye(i, t))
          return s[t] = 2, i[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (c = e.propsOptions[0]) && ye(c, t)
        )
          return s[t] = 3, o[t];
        if (n !== me && ye(n, t))
          return s[t] = 4, n[t];
        so && (s[t] = 0);
      }
    }
    const u = ur[t];
    let f, h;
    if (u)
      return t === "$attrs" && ze(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (f = l.__cssModules) && (f = f[t])
    )
      return f;
    if (n !== me && ye(n, t))
      return s[t] = 4, n[t];
    if (
      // global properties
      h = a.config.globalProperties, ye(h, t)
    )
      return h[t];
  },
  set({ _: e }, t, n) {
    const { data: r, setupState: i, ctx: o } = e;
    return Di(i, t) ? (i[t] = n, !0) : r !== me && ye(r, t) ? (r[t] = n, !0) : ye(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, propsOptions: o, type: s }
  }, l) {
    let a, c;
    return !!(n[l] || e !== me && l[0] !== "$" && ye(e, l) || Di(t, l) || (a = o[0]) && ye(a, l) || ye(r, l) || ye(ur, l) || ye(i.config.globalProperties, l) || (c = s.__cssModules) && c[l]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ye(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Bo() {
  return Mc().attrs;
}
function Mc(e) {
  const t = je();
  return t.setupContext || (t.setupContext = ka(t));
}
function mr(e) {
  return Z(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function qc(e, t) {
  const n = mr(e);
  for (const r in t) {
    if (r.startsWith("__skip")) continue;
    let i = n[r];
    i ? Z(i) || ne(i) ? i = n[r] = { type: i, default: t[r] } : i.default = t[r] : i === null && (i = n[r] = { default: t[r] }), i && t[`__skip_${r}`] && (i.skipFactory = !0);
  }
  return n;
}
function Qr(e, t) {
  return !e || !t ? e || t : Z(e) && Z(t) ? e.concat(t) : Ke({}, mr(e), mr(t));
}
let so = !0;
function $c(e) {
  const t = da(e), n = e.proxy, r = e.ctx;
  so = !1, t.beforeCreate && _s(t.beforeCreate, e, "bc");
  const {
    // state
    data: i,
    computed: o,
    methods: s,
    watch: l,
    provide: a,
    inject: c,
    // lifecycle
    created: u,
    beforeMount: f,
    mounted: h,
    beforeUpdate: d,
    updated: p,
    activated: v,
    deactivated: b,
    beforeDestroy: w,
    beforeUnmount: m,
    destroyed: g,
    unmounted: x,
    render: A,
    renderTracked: R,
    renderTriggered: I,
    errorCaptured: $,
    serverPrefetch: O,
    // public API
    expose: W,
    inheritAttrs: ae,
    // assets
    components: he,
    directives: be,
    filters: z
  } = t;
  if (c && Dc(c, r, null), s)
    for (const D in s) {
      const K = s[D];
      ne(K) && (r[D] = K.bind(n));
    }
  if (i) {
    const D = i.call(n, n);
    _e(D) && (e.data = Nn(D));
  }
  if (so = !0, o)
    for (const D in o) {
      const K = o[D], de = ne(K) ? K.bind(n, n) : ne(K.get) ? K.get.bind(n, n) : Et, X = !ne(K) && ne(K.set) ? K.set.bind(n) : Et, ge = q({
        get: de,
        set: X
      });
      Object.defineProperty(r, D, {
        enumerable: !0,
        configurable: !0,
        get: () => ge.value,
        set: (xe) => ge.value = xe
      });
    }
  if (l)
    for (const D in l)
      fa(l[D], r, n, D);
  if (a) {
    const D = ne(a) ? a.call(n) : a;
    Reflect.ownKeys(D).forEach((K) => {
      _i(K, D[K]);
    });
  }
  u && _s(u, e, "c");
  function oe(D, K) {
    Z(K) ? K.forEach((de) => D(de.bind(n))) : K && D(K.bind(n));
  }
  if (oe(la, f), oe(Be, h), oe(xi, d), oe(pn, p), oe(Do, v), oe(Lo, b), oe(Ic, $), oe(Tc, R), oe(Ac, I), oe(Dt, m), oe(rn, x), oe(Oc, O), Z(W))
    if (W.length) {
      const D = e.exposed || (e.exposed = {});
      W.forEach((K) => {
        Object.defineProperty(D, K, {
          get: () => n[K],
          set: (de) => n[K] = de,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  A && e.render === Et && (e.render = A), ae != null && (e.inheritAttrs = ae), he && (e.components = he), be && (e.directives = be), O && ia(e);
}
function Dc(e, t, n = Et) {
  Z(e) && (e = lo(e));
  for (const r in e) {
    const i = e[r];
    let o;
    _e(i) ? "default" in i ? o = Yt(
      i.from || r,
      i.default,
      !0
    ) : o = Yt(i.from || r) : o = Yt(i), $e(o) ? Object.defineProperty(t, r, {
      enumerable: !0,
      configurable: !0,
      get: () => o.value,
      set: (s) => o.value = s
    }) : t[r] = o;
  }
}
function _s(e, t, n) {
  Ot(
    Z(e) ? e.map((r) => r.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function fa(e, t, n, r) {
  let i = r.includes(".") ? Ea(n, r) : () => n[r];
  if (Pe(e)) {
    const o = t[e];
    ne(o) && ue(i, o);
  } else if (ne(e))
    ue(i, e.bind(n));
  else if (_e(e))
    if (Z(e))
      e.forEach((o) => fa(o, t, n, r));
    else {
      const o = ne(e.handler) ? e.handler.bind(n) : t[e.handler];
      ne(o) && ue(i, o, e);
    }
}
function da(e) {
  const t = e.type, { mixins: n, extends: r } = t, {
    mixins: i,
    optionsCache: o,
    config: { optionMergeStrategies: s }
  } = e.appContext, l = o.get(t);
  let a;
  return l ? a = l : !i.length && !n && !r ? a = t : (a = {}, i.length && i.forEach(
    (c) => ei(a, c, s, !0)
  ), ei(a, t, s)), _e(t) && o.set(t, a), a;
}
function ei(e, t, n, r = !1) {
  const { mixins: i, extends: o } = t;
  o && ei(e, o, n, !0), i && i.forEach(
    (s) => ei(e, s, n, !0)
  );
  for (const s in t)
    if (!(r && s === "expose")) {
      const l = Lc[s] || n && n[s];
      e[s] = l ? l(e[s], t[s]) : t[s];
    }
  return e;
}
const Lc = {
  data: Cs,
  props: Ss,
  emits: Ss,
  // objects
  methods: Qn,
  computed: Qn,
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
  components: Qn,
  directives: Qn,
  // watch
  watch: Nc,
  // provide / inject
  provide: Cs,
  inject: Bc
};
function Cs(e, t) {
  return t ? e ? function() {
    return Ke(
      ne(e) ? e.call(this, this) : e,
      ne(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Bc(e, t) {
  return Qn(lo(e), lo(t));
}
function lo(e) {
  if (Z(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Ye(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Qn(e, t) {
  return e ? Ke(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ss(e, t) {
  return e ? Z(e) && Z(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Ke(
    /* @__PURE__ */ Object.create(null),
    mr(e),
    mr(t ?? {})
  ) : t;
}
function Nc(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Ke(/* @__PURE__ */ Object.create(null), e);
  for (const r in t)
    n[r] = Ye(e[r], t[r]);
  return n;
}
function pa() {
  return {
    app: null,
    config: {
      isNativeTag: bl,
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
let Vc = 0;
function jc(e, t) {
  return function(r, i = null) {
    ne(r) || (r = Ke({}, r)), i != null && !_e(i) && (i = null);
    const o = pa(), s = /* @__PURE__ */ new WeakSet(), l = [];
    let a = !1;
    const c = o.app = {
      _uid: Vc++,
      _component: r,
      _props: i,
      _container: null,
      _context: o,
      _instance: null,
      version: xf,
      get config() {
        return o.config;
      },
      set config(u) {
      },
      use(u, ...f) {
        return s.has(u) || (u && ne(u.install) ? (s.add(u), u.install(c, ...f)) : ne(u) && (s.add(u), u(c, ...f))), c;
      },
      mixin(u) {
        return o.mixins.includes(u) || o.mixins.push(u), c;
      },
      component(u, f) {
        return f ? (o.components[u] = f, c) : o.components[u];
      },
      directive(u, f) {
        return f ? (o.directives[u] = f, c) : o.directives[u];
      },
      mount(u, f, h) {
        if (!a) {
          const d = c._ceVNode || te(r, i);
          return d.appContext = o, h === !0 ? h = "svg" : h === !1 && (h = void 0), e(d, u, h), a = !0, c._container = u, u.__vue_app__ = c, Ei(d.component);
        }
      },
      onUnmount(u) {
        l.push(u);
      },
      unmount() {
        a && (Ot(
          l,
          c._instance,
          16
        ), e(null, c._container), delete c._container.__vue_app__);
      },
      provide(u, f) {
        return o.provides[u] = f, c;
      },
      runWithContext(u) {
        const f = In;
        In = c;
        try {
          return u();
        } finally {
          In = f;
        }
      }
    };
    return c;
  };
}
let In = null;
function _i(e, t) {
  if (Ge) {
    let n = Ge.provides;
    const r = Ge.parent && Ge.parent.provides;
    r === n && (n = Ge.provides = Object.create(r)), n[e] = t;
  }
}
function Yt(e, t, n = !1) {
  const r = je();
  if (r || In) {
    let i = In ? In._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && ne(t) ? t.call(r && r.proxy) : t;
  }
}
const ha = {}, va = () => Object.create(ha), ma = (e) => Object.getPrototypeOf(e) === ha;
function Hc(e, t, n, r = !1) {
  const i = {}, o = va();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), ga(e, t, i, o);
  for (const s in e.propsOptions[0])
    s in i || (i[s] = void 0);
  n ? e.props = r ? i : sc(i) : e.type.props ? e.props = i : e.props = o, e.attrs = o;
}
function Uc(e, t, n, r) {
  const {
    props: i,
    attrs: o,
    vnode: { patchFlag: s }
  } = e, l = ce(i), [a] = e.propsOptions;
  let c = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (r || s > 0) && !(s & 16)
  ) {
    if (s & 8) {
      const u = e.vnode.dynamicProps;
      for (let f = 0; f < u.length; f++) {
        let h = u[f];
        if (Ci(e.emitsOptions, h))
          continue;
        const d = t[h];
        if (a)
          if (ye(o, h))
            d !== o[h] && (o[h] = d, c = !0);
          else {
            const p = et(h);
            i[p] = ao(
              a,
              l,
              p,
              d,
              e,
              !1
            );
          }
        else
          d !== o[h] && (o[h] = d, c = !0);
      }
    }
  } else {
    ga(e, t, i, o) && (c = !0);
    let u;
    for (const f in l)
      (!t || // for camelCase
      !ye(t, f) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = jt(f)) === f || !ye(t, u))) && (a ? n && // for camelCase
      (n[f] !== void 0 || // for kebab-case
      n[u] !== void 0) && (i[f] = ao(
        a,
        l,
        f,
        void 0,
        e,
        !0
      )) : delete i[f]);
    if (o !== l)
      for (const f in o)
        (!t || !ye(t, f)) && (delete o[f], c = !0);
  }
  c && Rt(e.attrs, "set", "");
}
function ga(e, t, n, r) {
  const [i, o] = e.propsOptions;
  let s = !1, l;
  if (t)
    for (let a in t) {
      if (nr(a))
        continue;
      const c = t[a];
      let u;
      i && ye(i, u = et(a)) ? !o || !o.includes(u) ? n[u] = c : (l || (l = {}))[u] = c : Ci(e.emitsOptions, a) || (!(a in r) || c !== r[a]) && (r[a] = c, s = !0);
    }
  if (o) {
    const a = ce(n), c = l || me;
    for (let u = 0; u < o.length; u++) {
      const f = o[u];
      n[f] = ao(
        i,
        a,
        f,
        c[f],
        e,
        !ye(c, f)
      );
    }
  }
  return s;
}
function ao(e, t, n, r, i, o) {
  const s = e[n];
  if (s != null) {
    const l = ye(s, "default");
    if (l && r === void 0) {
      const a = s.default;
      if (s.type !== Function && !s.skipFactory && ne(a)) {
        const { propsDefaults: c } = i;
        if (n in c)
          r = c[n];
        else {
          const u = Ir(i);
          r = c[n] = a.call(
            null,
            t
          ), u();
        }
      } else
        r = a;
      i.ce && i.ce._setProp(n, r);
    }
    s[
      0
      /* shouldCast */
    ] && (o && !l ? r = !1 : s[
      1
      /* shouldCastTrue */
    ] && (r === "" || r === jt(n)) && (r = !0));
  }
  return r;
}
const Kc = /* @__PURE__ */ new WeakMap();
function ya(e, t, n = !1) {
  const r = n ? Kc : t.propsCache, i = r.get(e);
  if (i)
    return i;
  const o = e.props, s = {}, l = [];
  let a = !1;
  if (!ne(e)) {
    const u = (f) => {
      a = !0;
      const [h, d] = ya(f, t, !0);
      Ke(s, h), d && l.push(...d);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!o && !a)
    return _e(e) && r.set(e, En), En;
  if (Z(o))
    for (let u = 0; u < o.length; u++) {
      const f = et(o[u]);
      Es(f) && (s[f] = me);
    }
  else if (o)
    for (const u in o) {
      const f = et(u);
      if (Es(f)) {
        const h = o[u], d = s[f] = Z(h) || ne(h) ? { type: h } : Ke({}, h), p = d.type;
        let v = !1, b = !0;
        if (Z(p))
          for (let w = 0; w < p.length; ++w) {
            const m = p[w], g = ne(m) && m.name;
            if (g === "Boolean") {
              v = !0;
              break;
            } else g === "String" && (b = !1);
          }
        else
          v = ne(p) && p.name === "Boolean";
        d[
          0
          /* shouldCast */
        ] = v, d[
          1
          /* shouldCastTrue */
        ] = b, (v || ye(d, "default")) && l.push(f);
      }
    }
  const c = [s, l];
  return _e(e) && r.set(e, c), c;
}
function Es(e) {
  return e[0] !== "$" && !nr(e);
}
const No = (e) => e === "_" || e === "_ctx" || e === "$stable", Vo = (e) => Z(e) ? e.map(St) : [St(e)], Wc = (e, t, n) => {
  if (t._n)
    return t;
  const r = Y((...i) => Vo(t(...i)), n);
  return r._c = !1, r;
}, ba = (e, t, n) => {
  const r = e._ctx;
  for (const i in e) {
    if (No(i)) continue;
    const o = e[i];
    if (ne(o))
      t[i] = Wc(i, o, r);
    else if (o != null) {
      const s = Vo(o);
      t[i] = () => s;
    }
  }
}, wa = (e, t) => {
  const n = Vo(t);
  e.slots.default = () => n;
}, xa = (e, t, n) => {
  for (const r in t)
    (n || !No(r)) && (e[r] = t[r]);
}, zc = (e, t, n) => {
  const r = e.slots = va();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (xa(r, t, n), n && Cl(r, "_", i, !0)) : ba(t, r);
  } else t && wa(e, t);
}, Gc = (e, t, n) => {
  const { vnode: r, slots: i } = e;
  let o = !0, s = me;
  if (r.shapeFlag & 32) {
    const l = t._;
    l ? n && l === 1 ? o = !1 : xa(i, t, n) : (o = !t.$stable, ba(t, i)), s = t;
  } else t && (wa(e, t), s = { default: 1 });
  if (o)
    for (const l in i)
      !No(l) && s[l] == null && delete i[l];
}, Xe = uf;
function Yc(e) {
  return Xc(e);
}
function Xc(e, t) {
  const n = hi();
  n.__VUE__ = !0;
  const {
    insert: r,
    remove: i,
    patchProp: o,
    createElement: s,
    createText: l,
    createComment: a,
    setText: c,
    setElementText: u,
    parentNode: f,
    nextSibling: h,
    setScopeId: d = Et,
    insertStaticContent: p
  } = e, v = (y, C, S, F = null, T = null, P = null, H = void 0, V = null, B = !!C.dynamicChildren) => {
    if (y === C)
      return;
    y && !Gn(y, C) && (F = se(y), xe(y, T, P, !0), y = null), C.patchFlag === -2 && (B = !1, C.dynamicChildren = null);
    const { type: k, ref: Q, shapeFlag: U } = C;
    switch (k) {
      case Si:
        b(y, C, S, F);
        break;
      case At:
        w(y, C, S, F);
        break;
      case Bi:
        y == null && m(C, S, F, H);
        break;
      case Me:
        he(
          y,
          C,
          S,
          F,
          T,
          P,
          H,
          V,
          B
        );
        break;
      default:
        U & 1 ? A(
          y,
          C,
          S,
          F,
          T,
          P,
          H,
          V,
          B
        ) : U & 6 ? be(
          y,
          C,
          S,
          F,
          T,
          P,
          H,
          V,
          B
        ) : (U & 64 || U & 128) && k.process(
          y,
          C,
          S,
          F,
          T,
          P,
          H,
          V,
          B,
          xt
        );
    }
    Q != null && T ? lr(Q, y && y.ref, P, C || y, !C) : Q == null && y && y.ref != null && lr(y.ref, null, P, y, !0);
  }, b = (y, C, S, F) => {
    if (y == null)
      r(
        C.el = l(C.children),
        S,
        F
      );
    else {
      const T = C.el = y.el;
      C.children !== y.children && c(T, C.children);
    }
  }, w = (y, C, S, F) => {
    y == null ? r(
      C.el = a(C.children || ""),
      S,
      F
    ) : C.el = y.el;
  }, m = (y, C, S, F) => {
    [y.el, y.anchor] = p(
      y.children,
      C,
      S,
      F,
      y.el,
      y.anchor
    );
  }, g = ({ el: y, anchor: C }, S, F) => {
    let T;
    for (; y && y !== C; )
      T = h(y), r(y, S, F), y = T;
    r(C, S, F);
  }, x = ({ el: y, anchor: C }) => {
    let S;
    for (; y && y !== C; )
      S = h(y), i(y), y = S;
    i(C);
  }, A = (y, C, S, F, T, P, H, V, B) => {
    C.type === "svg" ? H = "svg" : C.type === "math" && (H = "mathml"), y == null ? R(
      C,
      S,
      F,
      T,
      P,
      H,
      V,
      B
    ) : O(
      y,
      C,
      T,
      P,
      H,
      V,
      B
    );
  }, R = (y, C, S, F, T, P, H, V) => {
    let B, k;
    const { props: Q, shapeFlag: U, transition: J, dirs: ee } = y;
    if (B = y.el = s(
      y.type,
      P,
      Q && Q.is,
      Q
    ), U & 8 ? u(B, y.children) : U & 16 && $(
      y.children,
      B,
      null,
      F,
      T,
      Li(y, P),
      H,
      V
    ), ee && ln(y, null, F, "created"), I(B, y, y.scopeId, H, F), Q) {
      for (const M in Q)
        M !== "value" && !nr(M) && o(B, M, null, Q[M], P, F);
      "value" in Q && o(B, "value", null, Q.value, P), (k = Q.onVnodeBeforeMount) && _t(k, F, y);
    }
    ee && ln(y, null, F, "beforeMount");
    const E = Jc(T, J);
    E && J.beforeEnter(B), r(B, C, S), ((k = Q && Q.onVnodeMounted) || E || ee) && Xe(() => {
      k && _t(k, F, y), E && J.enter(B), ee && ln(y, null, F, "mounted");
    }, T);
  }, I = (y, C, S, F, T) => {
    if (S && d(y, S), F)
      for (let P = 0; P < F.length; P++)
        d(y, F[P]);
    if (T) {
      let P = T.subTree;
      if (C === P || Ta(P.type) && (P.ssContent === C || P.ssFallback === C)) {
        const H = T.vnode;
        I(
          y,
          H,
          H.scopeId,
          H.slotScopeIds,
          T.parent
        );
      }
    }
  }, $ = (y, C, S, F, T, P, H, V, B = 0) => {
    for (let k = B; k < y.length; k++) {
      const Q = y[k] = V ? Wt(y[k]) : St(y[k]);
      v(
        null,
        Q,
        C,
        S,
        F,
        T,
        P,
        H,
        V
      );
    }
  }, O = (y, C, S, F, T, P, H) => {
    const V = C.el = y.el;
    let { patchFlag: B, dynamicChildren: k, dirs: Q } = C;
    B |= y.patchFlag & 16;
    const U = y.props || me, J = C.props || me;
    let ee;
    if (S && an(S, !1), (ee = J.onVnodeBeforeUpdate) && _t(ee, S, C, y), Q && ln(C, y, S, "beforeUpdate"), S && an(S, !0), (U.innerHTML && J.innerHTML == null || U.textContent && J.textContent == null) && u(V, ""), k ? W(
      y.dynamicChildren,
      k,
      V,
      S,
      F,
      Li(C, T),
      P
    ) : H || K(
      y,
      C,
      V,
      null,
      S,
      F,
      Li(C, T),
      P,
      !1
    ), B > 0) {
      if (B & 16)
        ae(V, U, J, S, T);
      else if (B & 2 && U.class !== J.class && o(V, "class", null, J.class, T), B & 4 && o(V, "style", U.style, J.style, T), B & 8) {
        const E = C.dynamicProps;
        for (let M = 0; M < E.length; M++) {
          const L = E[M], G = U[L], ie = J[L];
          (ie !== G || L === "value") && o(V, L, G, ie, T, S);
        }
      }
      B & 1 && y.children !== C.children && u(V, C.children);
    } else !H && k == null && ae(V, U, J, S, T);
    ((ee = J.onVnodeUpdated) || Q) && Xe(() => {
      ee && _t(ee, S, C, y), Q && ln(C, y, S, "updated");
    }, F);
  }, W = (y, C, S, F, T, P, H) => {
    for (let V = 0; V < C.length; V++) {
      const B = y[V], k = C[V], Q = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        B.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (B.type === Me || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Gn(B, k) || // - In the case of a component, it could contain anything.
        B.shapeFlag & 198) ? f(B.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          S
        )
      );
      v(
        B,
        k,
        Q,
        null,
        F,
        T,
        P,
        H,
        !0
      );
    }
  }, ae = (y, C, S, F, T) => {
    if (C !== S) {
      if (C !== me)
        for (const P in C)
          !nr(P) && !(P in S) && o(
            y,
            P,
            C[P],
            null,
            T,
            F
          );
      for (const P in S) {
        if (nr(P)) continue;
        const H = S[P], V = C[P];
        H !== V && P !== "value" && o(y, P, V, H, T, F);
      }
      "value" in S && o(y, "value", C.value, S.value, T);
    }
  }, he = (y, C, S, F, T, P, H, V, B) => {
    const k = C.el = y ? y.el : l(""), Q = C.anchor = y ? y.anchor : l("");
    let { patchFlag: U, dynamicChildren: J, slotScopeIds: ee } = C;
    ee && (V = V ? V.concat(ee) : ee), y == null ? (r(k, S, F), r(Q, S, F), $(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      C.children || [],
      S,
      Q,
      T,
      P,
      H,
      V,
      B
    )) : U > 0 && U & 64 && J && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    y.dynamicChildren ? (W(
      y.dynamicChildren,
      J,
      S,
      T,
      P,
      H,
      V
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (C.key != null || T && C === T.subTree) && jo(
      y,
      C,
      !0
      /* shallow */
    )) : K(
      y,
      C,
      S,
      Q,
      T,
      P,
      H,
      V,
      B
    );
  }, be = (y, C, S, F, T, P, H, V, B) => {
    C.slotScopeIds = V, y == null ? C.shapeFlag & 512 ? T.ctx.activate(
      C,
      S,
      F,
      H,
      B
    ) : z(
      C,
      S,
      F,
      T,
      P,
      H,
      B
    ) : we(y, C, B);
  }, z = (y, C, S, F, T, P, H) => {
    const V = y.component = hf(
      y,
      F,
      T
    );
    if (oa(y) && (V.ctx.renderer = xt), vf(V, !1, H), V.asyncDep) {
      if (T && T.registerDep(V, oe, H), !y.el) {
        const B = V.subTree = te(At);
        w(null, B, C, S), y.placeholder = B.el;
      }
    } else
      oe(
        V,
        y,
        C,
        S,
        T,
        P,
        H
      );
  }, we = (y, C, S) => {
    const F = C.component = y.component;
    if (lf(y, C, S))
      if (F.asyncDep && !F.asyncResolved) {
        D(F, C, S);
        return;
      } else
        F.next = C, F.update();
    else
      C.el = y.el, F.vnode = C;
  }, oe = (y, C, S, F, T, P, H) => {
    const V = () => {
      if (y.isMounted) {
        let { next: U, bu: J, u: ee, parent: E, vnode: M } = y;
        {
          const Te = _a(y);
          if (Te) {
            U && (U.el = M.el, D(y, U, H)), Te.asyncDep.then(() => {
              y.isUnmounted || V();
            });
            return;
          }
        }
        let L = U, G;
        an(y, !1), U ? (U.el = M.el, D(y, U, H)) : U = M, J && Br(J), (G = U.props && U.props.onVnodeBeforeUpdate) && _t(G, E, U, M), an(y, !0);
        const ie = As(y), ve = y.subTree;
        y.subTree = ie, v(
          ve,
          ie,
          // parent may have changed if it's in a teleport
          f(ve.el),
          // anchor may have changed if it's in a fragment
          se(ve),
          y,
          T,
          P
        ), U.el = ie.el, L === null && af(y, ie.el), ee && Xe(ee, T), (G = U.props && U.props.onVnodeUpdated) && Xe(
          () => _t(G, E, U, M),
          T
        );
      } else {
        let U;
        const { el: J, props: ee } = C, { bm: E, m: M, parent: L, root: G, type: ie } = y, ve = Tn(C);
        an(y, !1), E && Br(E), !ve && (U = ee && ee.onVnodeBeforeMount) && _t(U, L, C), an(y, !0);
        {
          G.ce && // @ts-expect-error _def is private
          G.ce._def.shadowRoot !== !1 && G.ce._injectChildStyle(ie);
          const Te = y.subTree = As(y);
          v(
            null,
            Te,
            S,
            F,
            y,
            T,
            P
          ), C.el = Te.el;
        }
        if (M && Xe(M, T), !ve && (U = ee && ee.onVnodeMounted)) {
          const Te = C;
          Xe(
            () => _t(U, L, Te),
            T
          );
        }
        (C.shapeFlag & 256 || L && Tn(L.vnode) && L.vnode.shapeFlag & 256) && y.a && Xe(y.a, T), y.isMounted = !0, C = S = F = null;
      }
    };
    y.scope.on();
    const B = y.effect = new Il(V);
    y.scope.off();
    const k = y.update = B.run.bind(B), Q = y.job = B.runIfDirty.bind(B);
    Q.i = y, Q.id = y.uid, B.scheduler = () => qo(Q), an(y, !0), k();
  }, D = (y, C, S) => {
    C.component = y;
    const F = y.vnode.props;
    y.vnode = C, y.next = null, Uc(y, C.props, F, S), Gc(y, C.children, S), qt(), ms(y), $t();
  }, K = (y, C, S, F, T, P, H, V, B = !1) => {
    const k = y && y.children, Q = y ? y.shapeFlag : 0, U = C.children, { patchFlag: J, shapeFlag: ee } = C;
    if (J > 0) {
      if (J & 128) {
        X(
          k,
          U,
          S,
          F,
          T,
          P,
          H,
          V,
          B
        );
        return;
      } else if (J & 256) {
        de(
          k,
          U,
          S,
          F,
          T,
          P,
          H,
          V,
          B
        );
        return;
      }
    }
    ee & 8 ? (Q & 16 && Ne(k, T, P), U !== k && u(S, U)) : Q & 16 ? ee & 16 ? X(
      k,
      U,
      S,
      F,
      T,
      P,
      H,
      V,
      B
    ) : Ne(k, T, P, !0) : (Q & 8 && u(S, ""), ee & 16 && $(
      U,
      S,
      F,
      T,
      P,
      H,
      V,
      B
    ));
  }, de = (y, C, S, F, T, P, H, V, B) => {
    y = y || En, C = C || En;
    const k = y.length, Q = C.length, U = Math.min(k, Q);
    let J;
    for (J = 0; J < U; J++) {
      const ee = C[J] = B ? Wt(C[J]) : St(C[J]);
      v(
        y[J],
        ee,
        S,
        null,
        T,
        P,
        H,
        V,
        B
      );
    }
    k > Q ? Ne(
      y,
      T,
      P,
      !0,
      !1,
      U
    ) : $(
      C,
      S,
      F,
      T,
      P,
      H,
      V,
      B,
      U
    );
  }, X = (y, C, S, F, T, P, H, V, B) => {
    let k = 0;
    const Q = C.length;
    let U = y.length - 1, J = Q - 1;
    for (; k <= U && k <= J; ) {
      const ee = y[k], E = C[k] = B ? Wt(C[k]) : St(C[k]);
      if (Gn(ee, E))
        v(
          ee,
          E,
          S,
          null,
          T,
          P,
          H,
          V,
          B
        );
      else
        break;
      k++;
    }
    for (; k <= U && k <= J; ) {
      const ee = y[U], E = C[J] = B ? Wt(C[J]) : St(C[J]);
      if (Gn(ee, E))
        v(
          ee,
          E,
          S,
          null,
          T,
          P,
          H,
          V,
          B
        );
      else
        break;
      U--, J--;
    }
    if (k > U) {
      if (k <= J) {
        const ee = J + 1, E = ee < Q ? C[ee].el : F;
        for (; k <= J; )
          v(
            null,
            C[k] = B ? Wt(C[k]) : St(C[k]),
            S,
            E,
            T,
            P,
            H,
            V,
            B
          ), k++;
      }
    } else if (k > J)
      for (; k <= U; )
        xe(y[k], T, P, !0), k++;
    else {
      const ee = k, E = k, M = /* @__PURE__ */ new Map();
      for (k = E; k <= J; k++) {
        const Fe = C[k] = B ? Wt(C[k]) : St(C[k]);
        Fe.key != null && M.set(Fe.key, k);
      }
      let L, G = 0;
      const ie = J - E + 1;
      let ve = !1, Te = 0;
      const De = new Array(ie);
      for (k = 0; k < ie; k++) De[k] = 0;
      for (k = ee; k <= U; k++) {
        const Fe = y[k];
        if (G >= ie) {
          xe(Fe, T, P, !0);
          continue;
        }
        let nt;
        if (Fe.key != null)
          nt = M.get(Fe.key);
        else
          for (L = E; L <= J; L++)
            if (De[L - E] === 0 && Gn(Fe, C[L])) {
              nt = L;
              break;
            }
        nt === void 0 ? xe(Fe, T, P, !0) : (De[nt - E] = k + 1, nt >= Te ? Te = nt : ve = !0, v(
          Fe,
          C[nt],
          S,
          null,
          T,
          P,
          H,
          V,
          B
        ), G++);
      }
      const ut = ve ? Zc(De) : En;
      for (L = ut.length - 1, k = ie - 1; k >= 0; k--) {
        const Fe = E + k, nt = C[Fe], Kn = C[Fe + 1], Ut = Fe + 1 < Q ? (
          // #13559, fallback to el placeholder for unresolved async component
          Kn.el || Kn.placeholder
        ) : F;
        De[k] === 0 ? v(
          null,
          nt,
          S,
          Ut,
          T,
          P,
          H,
          V,
          B
        ) : ve && (L < 0 || k !== ut[L] ? ge(nt, S, Ut, 2) : L--);
      }
    }
  }, ge = (y, C, S, F, T = null) => {
    const { el: P, type: H, transition: V, children: B, shapeFlag: k } = y;
    if (k & 6) {
      ge(y.component.subTree, C, S, F);
      return;
    }
    if (k & 128) {
      y.suspense.move(C, S, F);
      return;
    }
    if (k & 64) {
      H.move(y, C, S, xt);
      return;
    }
    if (H === Me) {
      r(P, C, S);
      for (let U = 0; U < B.length; U++)
        ge(B[U], C, S, F);
      r(y.anchor, C, S);
      return;
    }
    if (H === Bi) {
      g(y, C, S);
      return;
    }
    if (F !== 2 && k & 1 && V)
      if (F === 0)
        V.beforeEnter(P), r(P, C, S), Xe(() => V.enter(P), T);
      else {
        const { leave: U, delayLeave: J, afterLeave: ee } = V, E = () => {
          y.ctx.isUnmounted ? i(P) : r(P, C, S);
        }, M = () => {
          P._isLeaving && P[Sc](
            !0
            /* cancelled */
          ), U(P, () => {
            E(), ee && ee();
          });
        };
        J ? J(P, E, M) : M();
      }
    else
      r(P, C, S);
  }, xe = (y, C, S, F = !1, T = !1) => {
    const {
      type: P,
      props: H,
      ref: V,
      children: B,
      dynamicChildren: k,
      shapeFlag: Q,
      patchFlag: U,
      dirs: J,
      cacheIndex: ee
    } = y;
    if (U === -2 && (T = !1), V != null && (qt(), lr(V, null, S, y, !0), $t()), ee != null && (C.renderCache[ee] = void 0), Q & 256) {
      C.ctx.deactivate(y);
      return;
    }
    const E = Q & 1 && J, M = !Tn(y);
    let L;
    if (M && (L = H && H.onVnodeBeforeUnmount) && _t(L, C, y), Q & 6)
      Ce(y.component, S, F);
    else {
      if (Q & 128) {
        y.suspense.unmount(S, F);
        return;
      }
      E && ln(y, null, C, "beforeUnmount"), Q & 64 ? y.type.remove(
        y,
        C,
        S,
        xt,
        F
      ) : k && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !k.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (P !== Me || U > 0 && U & 64) ? Ne(
        k,
        C,
        S,
        !1,
        !0
      ) : (P === Me && U & 384 || !T && Q & 16) && Ne(B, C, S), F && at(y);
    }
    (M && (L = H && H.onVnodeUnmounted) || E) && Xe(() => {
      L && _t(L, C, y), E && ln(y, null, C, "unmounted");
    }, S);
  }, at = (y) => {
    const { type: C, el: S, anchor: F, transition: T } = y;
    if (C === Me) {
      lt(S, F);
      return;
    }
    if (C === Bi) {
      x(y);
      return;
    }
    const P = () => {
      i(S), T && !T.persisted && T.afterLeave && T.afterLeave();
    };
    if (y.shapeFlag & 1 && T && !T.persisted) {
      const { leave: H, delayLeave: V } = T, B = () => H(S, P);
      V ? V(y.el, P, B) : B();
    } else
      P();
  }, lt = (y, C) => {
    let S;
    for (; y !== C; )
      S = h(y), i(y), y = S;
    i(C);
  }, Ce = (y, C, S) => {
    const { bum: F, scope: T, job: P, subTree: H, um: V, m: B, a: k } = y;
    Os(B), Os(k), F && Br(F), T.stop(), P && (P.flags |= 8, xe(H, y, C, S)), V && Xe(V, C), Xe(() => {
      y.isUnmounted = !0;
    }, C);
  }, Ne = (y, C, S, F = !1, T = !1, P = 0) => {
    for (let H = P; H < y.length; H++)
      xe(y[H], C, S, F, T);
  }, se = (y) => {
    if (y.shapeFlag & 6)
      return se(y.component.subTree);
    if (y.shapeFlag & 128)
      return y.suspense.next();
    const C = h(y.anchor || y.el), S = C && C[ea];
    return S ? h(S) : C;
  };
  let Ae = !1;
  const Oe = (y, C, S) => {
    y == null ? C._vnode && xe(C._vnode, null, null, !0) : v(
      C._vnode || null,
      y,
      C,
      null,
      null,
      null,
      S
    ), C._vnode = y, Ae || (Ae = !0, ms(), Jl(), Ae = !1);
  }, xt = {
    p: v,
    um: xe,
    m: ge,
    r: at,
    mt: z,
    mc: $,
    pc: K,
    pbc: W,
    n: se,
    o: e
  };
  return {
    render: Oe,
    hydrate: void 0,
    createApp: jc(Oe)
  };
}
function Li({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function an({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Jc(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function jo(e, t, n = !1) {
  const r = e.children, i = t.children;
  if (Z(r) && Z(i))
    for (let o = 0; o < r.length; o++) {
      const s = r[o];
      let l = i[o];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = i[o] = Wt(i[o]), l.el = s.el), !n && l.patchFlag !== -2 && jo(s, l)), l.type === Si && // avoid cached text nodes retaining detached dom nodes
      l.patchFlag !== -1 && (l.el = s.el), l.type === At && !l.el && (l.el = s.el);
    }
}
function Zc(e) {
  const t = e.slice(), n = [0];
  let r, i, o, s, l;
  const a = e.length;
  for (r = 0; r < a; r++) {
    const c = e[r];
    if (c !== 0) {
      if (i = n[n.length - 1], e[i] < c) {
        t[r] = i, n.push(r);
        continue;
      }
      for (o = 0, s = n.length - 1; o < s; )
        l = o + s >> 1, e[n[l]] < c ? o = l + 1 : s = l;
      c < e[n[o]] && (o > 0 && (t[r] = n[o - 1]), n[o] = r);
    }
  }
  for (o = n.length, s = n[o - 1]; o-- > 0; )
    n[o] = s, s = t[s];
  return n;
}
function _a(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : _a(t);
}
function Os(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Qc = Symbol.for("v-scx"), ef = () => Yt(Qc);
function Lt(e, t) {
  return Tr(e, null, t);
}
function Ca(e, t) {
  return Tr(
    e,
    null,
    { flush: "post" }
  );
}
function Sa(e, t) {
  return Tr(
    e,
    null,
    { flush: "sync" }
  );
}
function ue(e, t, n) {
  return Tr(e, t, n);
}
function Tr(e, t, n = me) {
  const { immediate: r, deep: i, flush: o, once: s } = n, l = Ke({}, n), a = t && r || !t && o !== "post";
  let c;
  if (yr) {
    if (o === "sync") {
      const d = ef();
      c = d.__watcherHandles || (d.__watcherHandles = []);
    } else if (!a) {
      const d = () => {
      };
      return d.stop = Et, d.resume = Et, d.pause = Et, d;
    }
  }
  const u = Ge;
  l.call = (d, p, v) => Ot(d, u, p, v);
  let f = !1;
  o === "post" ? l.scheduler = (d) => {
    Xe(d, u && u.suspense);
  } : o !== "sync" && (f = !0, l.scheduler = (d, p) => {
    p ? d() : qo(d);
  }), l.augmentJob = (d) => {
    t && (d.flags |= 4), f && (d.flags |= 2, u && (d.id = u.uid, d.i = u));
  };
  const h = gc(e, t, l);
  return yr && (c ? c.push(h) : a && h()), h;
}
function tf(e, t, n) {
  const r = this.proxy, i = Pe(e) ? e.includes(".") ? Ea(r, e) : () => r[e] : e.bind(r, r);
  let o;
  ne(t) ? o = t : (o = t.handler, n = t);
  const s = Ir(this), l = Tr(i, o.bind(r), n);
  return s(), l;
}
function Ea(e, t) {
  const n = t.split(".");
  return () => {
    let r = e;
    for (let i = 0; i < n.length && r; i++)
      r = r[n[i]];
    return r;
  };
}
function Ho(e, t, n = me) {
  const r = je(), i = et(t), o = jt(t), s = Oa(e, i), l = zl((a, c) => {
    let u, f = me, h;
    return Sa(() => {
      const d = e[i];
      Je(u, d) && (u = d, c());
    }), {
      get() {
        return a(), n.get ? n.get(u) : u;
      },
      set(d) {
        const p = n.set ? n.set(d) : d;
        if (!Je(p, u) && !(f !== me && Je(d, f)))
          return;
        const v = r.vnode.props;
        v && // check if parent has passed v-model
        (t in v || i in v || o in v) && (`onUpdate:${t}` in v || `onUpdate:${i}` in v || `onUpdate:${o}` in v) || (u = d, c()), r.emit(`update:${t}`, p), Je(d, p) && Je(d, f) && !Je(p, h) && c(), f = d, h = p;
      }
    };
  });
  return l[Symbol.iterator] = () => {
    let a = 0;
    return {
      next() {
        return a < 2 ? { value: a++ ? s || me : l, done: !1 } : { done: !0 };
      }
    };
  }, l;
}
const Oa = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${et(t)}Modifiers`] || e[`${jt(t)}Modifiers`];
function nf(e, t, ...n) {
  if (e.isUnmounted) return;
  const r = e.vnode.props || me;
  let i = n;
  const o = t.startsWith("update:"), s = o && Oa(r, t.slice(7));
  s && (s.trim && (i = n.map((u) => Pe(u) ? u.trim() : u)), s.number && (i = n.map(Wr)));
  let l, a = r[l = rr(t)] || // also try camelCase event handler (#2249)
  r[l = rr(et(t))];
  !a && o && (a = r[l = rr(jt(t))]), a && Ot(
    a,
    e,
    6,
    i
  );
  const c = r[l + "Once"];
  if (c) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[l])
      return;
    e.emitted[l] = !0, Ot(
      c,
      e,
      6,
      i
    );
  }
}
const rf = /* @__PURE__ */ new WeakMap();
function Aa(e, t, n = !1) {
  const r = n ? rf : t.emitsCache, i = r.get(e);
  if (i !== void 0)
    return i;
  const o = e.emits;
  let s = {}, l = !1;
  if (!ne(e)) {
    const a = (c) => {
      const u = Aa(c, t, !0);
      u && (l = !0, Ke(s, u));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !o && !l ? (_e(e) && r.set(e, null), null) : (Z(o) ? o.forEach((a) => s[a] = null) : Ke(s, o), _e(e) && r.set(e, s), s);
}
function Ci(e, t) {
  return !e || !fi(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), ye(e, t[0].toLowerCase() + t.slice(1)) || ye(e, jt(t)) || ye(e, t));
}
function As(e) {
  const {
    type: t,
    vnode: n,
    proxy: r,
    withProxy: i,
    propsOptions: [o],
    slots: s,
    attrs: l,
    emit: a,
    render: c,
    renderCache: u,
    props: f,
    data: h,
    setupState: d,
    ctx: p,
    inheritAttrs: v
  } = e, b = Jr(e);
  let w, m;
  try {
    if (n.shapeFlag & 4) {
      const x = i || r, A = x;
      w = St(
        c.call(
          A,
          x,
          u,
          f,
          d,
          h,
          p
        )
      ), m = l;
    } else {
      const x = t;
      w = St(
        x.length > 1 ? x(
          f,
          { attrs: l, slots: s, emit: a }
        ) : x(
          f,
          null
        )
      ), m = t.props ? l : of(l);
    }
  } catch (x) {
    cr.length = 0, bi(x, e, 1), w = te(At);
  }
  let g = w;
  if (m && v !== !1) {
    const x = Object.keys(m), { shapeFlag: A } = g;
    x.length && A & 7 && (o && x.some(Ao) && (m = sf(
      m,
      o
    )), g = hn(g, m, !1, !0));
  }
  return n.dirs && (g = hn(g, null, !1, !0), g.dirs = g.dirs ? g.dirs.concat(n.dirs) : n.dirs), n.transition && $o(g, n.transition), w = g, Jr(b), w;
}
const of = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || fi(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, sf = (e, t) => {
  const n = {};
  for (const r in e)
    (!Ao(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
  return n;
};
function lf(e, t, n) {
  const { props: r, children: i, component: o } = e, { props: s, children: l, patchFlag: a } = t, c = o.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return r ? Ts(r, s, c) : !!s;
    if (a & 8) {
      const u = t.dynamicProps;
      for (let f = 0; f < u.length; f++) {
        const h = u[f];
        if (s[h] !== r[h] && !Ci(c, h))
          return !0;
      }
    }
  } else
    return (i || l) && (!l || !l.$stable) ? !0 : r === s ? !1 : r ? s ? Ts(r, s, c) : !0 : !!s;
  return !1;
}
function Ts(e, t, n) {
  const r = Object.keys(t);
  if (r.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < r.length; i++) {
    const o = r[i];
    if (t[o] !== e[o] && !Ci(n, o))
      return !0;
  }
  return !1;
}
function af({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const r = t.subTree;
    if (r.suspense && r.suspense.activeBranch === e && (r.el = e.el), r === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Ta = (e) => e.__isSuspense;
function uf(e, t) {
  t && t.pendingBranch ? Z(e) ? t.effects.push(...e) : t.effects.push(e) : wc(e);
}
const Me = Symbol.for("v-fgt"), Si = Symbol.for("v-txt"), At = Symbol.for("v-cmt"), Bi = Symbol.for("v-stc"), cr = [];
let Qe = null;
function N(e = !1) {
  cr.push(Qe = e ? null : []);
}
function cf() {
  cr.pop(), Qe = cr[cr.length - 1] || null;
}
let Rn = 1;
function ti(e, t = !1) {
  Rn += e, e < 0 && Qe && t && (Qe.hasOnce = !0);
}
function Ia(e) {
  return e.dynamicChildren = Rn > 0 ? Qe || En : null, cf(), Rn > 0 && Qe && Qe.push(e), e;
}
function le(e, t, n, r, i, o) {
  return Ia(
    rt(
      e,
      t,
      n,
      r,
      i,
      o,
      !0
    )
  );
}
function re(e, t, n, r, i) {
  return Ia(
    te(
      e,
      t,
      n,
      r,
      i,
      !0
    )
  );
}
function gr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Gn(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Pa = ({ key: e }) => e ?? null, Vr = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Pe(e) || $e(e) || ne(e) ? { i: Ue, r: e, k: t, f: !!n } : e : null);
function rt(e, t = null, n = null, r = 0, i = null, o = e === Me ? 0 : 1, s = !1, l = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Pa(t),
    ref: t && Vr(t),
    scopeId: Ql,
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
    shapeFlag: o,
    patchFlag: r,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: Ue
  };
  return l ? (Uo(a, n), o & 128 && e.normalize(a)) : n && (a.shapeFlag |= Pe(n) ? 8 : 16), Rn > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  Qe && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || o & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && Qe.push(a), a;
}
const te = ff;
function ff(e, t = null, n = null, r = 0, i = null, o = !1) {
  if ((!e || e === aa) && (e = At), gr(e)) {
    const l = hn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Uo(l, n), Rn > 0 && !o && Qe && (l.shapeFlag & 6 ? Qe[Qe.indexOf(e)] = l : Qe.push(l)), l.patchFlag = -2, l;
  }
  if (bf(e) && (e = e.__vccOpts), t) {
    t = Vn(t);
    let { class: l, style: a } = t;
    l && !Pe(l) && (t.class = Mt(l)), _e(a) && (Mo(a) && !Z(a) && (a = Ke({}, a)), t.style = Ln(a));
  }
  const s = Pe(e) ? 1 : Ta(e) ? 128 : xc(e) ? 64 : _e(e) ? 4 : ne(e) ? 2 : 0;
  return rt(
    e,
    t,
    n,
    r,
    i,
    s,
    o,
    !0
  );
}
function Vn(e) {
  return e ? Mo(e) || ma(e) ? Ke({}, e) : e : null;
}
function hn(e, t, n = !1, r = !1) {
  const { props: i, ref: o, patchFlag: s, children: l, transition: a } = e, c = t ? Ee(i || {}, t) : i, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && Pa(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && o ? Z(o) ? o.concat(Vr(t)) : [o, Vr(t)] : Vr(t)
    ) : o,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: l,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== Me ? s === -1 ? 16 : s | 16 : s,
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
    ssContent: e.ssContent && hn(e.ssContent),
    ssFallback: e.ssFallback && hn(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return a && r && $o(
    u,
    a.clone(u)
  ), u;
}
function en(e = " ", t = 0) {
  return te(Si, null, e, t);
}
function Ve(e = "", t = !1) {
  return t ? (N(), re(At, null, e)) : te(At, null, e);
}
function St(e) {
  return e == null || typeof e == "boolean" ? te(At) : Z(e) ? te(
    Me,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : gr(e) ? Wt(e) : te(Si, null, String(e));
}
function Wt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : hn(e);
}
function Uo(e, t) {
  let n = 0;
  const { shapeFlag: r } = e;
  if (t == null)
    t = null;
  else if (Z(t))
    n = 16;
  else if (typeof t == "object")
    if (r & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), Uo(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !ma(t) ? t._ctx = Ue : i === 3 && Ue && (Ue.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else ne(t) ? (t = { default: t, _ctx: Ue }, n = 32) : (t = String(t), r & 64 ? (n = 16, t = [en(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Ee(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    for (const i in r)
      if (i === "class")
        t.class !== r.class && (t.class = Mt([t.class, r.class]));
      else if (i === "style")
        t.style = Ln([t.style, r.style]);
      else if (fi(i)) {
        const o = t[i], s = r[i];
        s && o !== s && !(Z(o) && o.includes(s)) && (t[i] = o ? [].concat(o, s) : s);
      } else i !== "" && (t[i] = r[i]);
  }
  return t;
}
function _t(e, t, n, r = null) {
  Ot(e, t, 7, [
    n,
    r
  ]);
}
const df = pa();
let pf = 0;
function hf(e, t, n) {
  const r = e.type, i = (t ? t.appContext : e.appContext) || df, o = {
    uid: pf++,
    vnode: e,
    type: r,
    parent: t,
    appContext: i,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Al(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(i.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: ya(r, i),
    emitsOptions: Aa(r, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: me,
    // inheritAttrs
    inheritAttrs: r.inheritAttrs,
    // state
    ctx: me,
    data: me,
    props: me,
    attrs: me,
    slots: me,
    refs: me,
    setupState: me,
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
  return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = nf.bind(null, o), e.ce && e.ce(o), o;
}
let Ge = null;
const je = () => Ge || Ue;
let ni, uo;
{
  const e = hi(), t = (n, r) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(r), (o) => {
      i.length > 1 ? i.forEach((s) => s(o)) : i[0](o);
    };
  };
  ni = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Ge = n
  ), uo = t(
    "__VUE_SSR_SETTERS__",
    (n) => yr = n
  );
}
const Ir = (e) => {
  const t = Ge;
  return ni(e), e.scope.on(), () => {
    e.scope.off(), ni(t);
  };
}, Is = () => {
  Ge && Ge.scope.off(), ni(null);
};
function Ra(e) {
  return e.vnode.shapeFlag & 4;
}
let yr = !1;
function vf(e, t = !1, n = !1) {
  t && uo(t);
  const { props: r, children: i } = e.vnode, o = Ra(e);
  Hc(e, r, o, t), zc(e, i, n || t);
  const s = o ? mf(e, t) : void 0;
  return t && uo(!1), s;
}
function mf(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, kc);
  const { setup: r } = n;
  if (r) {
    qt();
    const i = e.setupContext = r.length > 1 ? ka(e) : null, o = Ir(e), s = Ar(
      r,
      e,
      0,
      [
        e.props,
        i
      ]
    ), l = wl(s);
    if ($t(), o(), (l || e.sp) && !Tn(e) && ia(e), l) {
      if (s.then(Is, Is), t)
        return s.then((a) => {
          Ps(e, a);
        }).catch((a) => {
          bi(a, e, 0);
        });
      e.asyncDep = s;
    } else
      Ps(e, s);
  } else
    Fa(e);
}
function Ps(e, t, n) {
  ne(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : _e(t) && (e.setupState = Wl(t)), Fa(e);
}
function Fa(e, t, n) {
  const r = e.type;
  e.render || (e.render = r.render || Et);
  {
    const i = Ir(e);
    qt();
    try {
      $c(e);
    } finally {
      $t(), i();
    }
  }
}
const gf = {
  get(e, t) {
    return ze(e, "get", ""), e[t];
  }
};
function ka(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, gf),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Ei(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Wl(ro(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in ur)
        return ur[n](e);
    },
    has(t, n) {
      return n in t || n in ur;
    }
  })) : e.proxy;
}
function yf(e, t = !0) {
  return ne(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function bf(e) {
  return ne(e) && "__vccOpts" in e;
}
const q = (e, t) => vc(e, t, yr);
function br(e, t, n) {
  try {
    ti(-1);
    const r = arguments.length;
    return r === 2 ? _e(t) && !Z(t) ? gr(t) ? te(e, null, [t]) : te(e, t) : te(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && gr(n) && (n = [n]), te(e, t, n));
  } finally {
    ti(1);
  }
}
function Ko(e, t, n, r) {
  const i = n[r];
  if (i && wf(i, e))
    return i;
  const o = t();
  return o.memo = e.slice(), o.cacheIndex = r, n[r] = o;
}
function wf(e, t) {
  const n = e.memo;
  if (n.length != t.length)
    return !1;
  for (let r = 0; r < n.length; r++)
    if (Je(n[r], t[r]))
      return !1;
  return Rn > 0 && Qe && Qe.push(e), !0;
}
const xf = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let co;
const Rs = typeof window < "u" && window.trustedTypes;
if (Rs)
  try {
    co = /* @__PURE__ */ Rs.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Ma = co ? (e) => co.createHTML(e) : (e) => e, _f = "http://www.w3.org/2000/svg", Cf = "http://www.w3.org/1998/Math/MathML", Pt = typeof document < "u" ? document : null, Fs = Pt && /* @__PURE__ */ Pt.createElement("template"), Sf = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, r) => {
    const i = t === "svg" ? Pt.createElementNS(_f, e) : t === "mathml" ? Pt.createElementNS(Cf, e) : n ? Pt.createElement(e, { is: n }) : Pt.createElement(e);
    return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
  },
  createText: (e) => Pt.createTextNode(e),
  createComment: (e) => Pt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Pt.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, r, i, o) {
    const s = n ? n.previousSibling : t.lastChild;
    if (i && (i === o || i.nextSibling))
      for (; t.insertBefore(i.cloneNode(!0), n), !(i === o || !(i = i.nextSibling)); )
        ;
    else {
      Fs.innerHTML = Ma(
        r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e
      );
      const l = Fs.content;
      if (r === "svg" || r === "mathml") {
        const a = l.firstChild;
        for (; a.firstChild; )
          l.appendChild(a.firstChild);
        l.removeChild(a);
      }
      t.insertBefore(l, n);
    }
    return [
      // first
      s ? s.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, Ef = Symbol("_vtc");
function Of(e, t, n) {
  const r = e[Ef];
  r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const ri = Symbol("_vod"), qa = Symbol("_vsh"), $a = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[ri] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Yn(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: r }) {
    !t != !n && (r ? t ? (r.beforeEnter(e), Yn(e, !0), r.enter(e)) : r.leave(e, () => {
      Yn(e, !1);
    }) : Yn(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Yn(e, t);
  }
};
function Yn(e, t) {
  e.style.display = t ? e[ri] : "none", e[qa] = !t;
}
const Af = Symbol(""), Tf = /(?:^|;)\s*display\s*:/;
function If(e, t, n) {
  const r = e.style, i = Pe(n);
  let o = !1;
  if (n && !i) {
    if (t)
      if (Pe(t))
        for (const s of t.split(";")) {
          const l = s.slice(0, s.indexOf(":")).trim();
          n[l] == null && jr(r, l, "");
        }
      else
        for (const s in t)
          n[s] == null && jr(r, s, "");
    for (const s in n)
      s === "display" && (o = !0), jr(r, s, n[s]);
  } else if (i) {
    if (t !== n) {
      const s = r[Af];
      s && (n += ";" + s), r.cssText = n, o = Tf.test(n);
    }
  } else t && e.removeAttribute("style");
  ri in e && (e[ri] = o ? r.display : "", e[qa] && (r.display = "none"));
}
const ks = /\s*!important$/;
function jr(e, t, n) {
  if (Z(n))
    n.forEach((r) => jr(e, t, r));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const r = Pf(e, t);
    ks.test(n) ? e.setProperty(
      jt(r),
      n.replace(ks, ""),
      "important"
    ) : e[r] = n;
  }
}
const Ms = ["Webkit", "Moz", "ms"], Ni = {};
function Pf(e, t) {
  const n = Ni[t];
  if (n)
    return n;
  let r = et(t);
  if (r !== "filter" && r in e)
    return Ni[t] = r;
  r = pi(r);
  for (let i = 0; i < Ms.length; i++) {
    const o = Ms[i] + r;
    if (o in e)
      return Ni[t] = o;
  }
  return t;
}
const qs = "http://www.w3.org/1999/xlink";
function $s(e, t, n, r, i, o = Bu(t)) {
  r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(qs, t.slice(6, t.length)) : e.setAttributeNS(qs, t, n) : n == null || o && !Sl(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    o ? "" : bt(n) ? String(n) : n
  );
}
function Ds(e, t, n, r, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Ma(n) : n);
    return;
  }
  const o = e.tagName;
  if (t === "value" && o !== "PROGRESS" && // custom elements may use _value internally
  !o.includes("-")) {
    const l = o === "OPTION" ? e.getAttribute("value") || "" : e.value, a = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (l !== a || !("_value" in e)) && (e.value = a), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let s = !1;
  if (n === "" || n == null) {
    const l = typeof e[t];
    l === "boolean" ? n = Sl(n) : n == null && l === "string" ? (n = "", s = !0) : l === "number" && (n = 0, s = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  s && e.removeAttribute(i || t);
}
function kt(e, t, n, r) {
  e.addEventListener(t, n, r);
}
function Rf(e, t, n, r) {
  e.removeEventListener(t, n, r);
}
const Ls = Symbol("_vei");
function Ff(e, t, n, r, i = null) {
  const o = e[Ls] || (e[Ls] = {}), s = o[t];
  if (r && s)
    s.value = r;
  else {
    const [l, a] = kf(t);
    if (r) {
      const c = o[t] = $f(
        r,
        i
      );
      kt(e, l, c, a);
    } else s && (Rf(e, l, s, a), o[t] = void 0);
  }
}
const Bs = /(?:Once|Passive|Capture)$/;
function kf(e) {
  let t;
  if (Bs.test(e)) {
    t = {};
    let r;
    for (; r = e.match(Bs); )
      e = e.slice(0, e.length - r[0].length), t[r[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : jt(e.slice(2)), t];
}
let Vi = 0;
const Mf = /* @__PURE__ */ Promise.resolve(), qf = () => Vi || (Mf.then(() => Vi = 0), Vi = Date.now());
function $f(e, t) {
  const n = (r) => {
    if (!r._vts)
      r._vts = Date.now();
    else if (r._vts <= n.attached)
      return;
    Ot(
      Df(r, n.value),
      t,
      5,
      [r]
    );
  };
  return n.value = e, n.attached = qf(), n;
}
function Df(e, t) {
  if (Z(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (r) => (i) => !i._stopped && r && r(i)
    );
  } else
    return t;
}
const Ns = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Lf = (e, t, n, r, i, o) => {
  const s = i === "svg";
  t === "class" ? Of(e, r, s) : t === "style" ? If(e, n, r) : fi(t) ? Ao(t) || Ff(e, t, n, r, o) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Bf(e, t, r, s)) ? (Ds(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && $s(e, t, r, s, o, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Pe(r)) ? Ds(e, et(t), r, o, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), $s(e, t, r, s));
};
function Bf(e, t, n, r) {
  if (r)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Ns(t) && ne(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Ns(t) && Pe(n) ? !1 : t in e;
}
const tn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Z(t) ? (n) => Br(t, n) : t;
};
function Nf(e) {
  e.target.composing = !0;
}
function Vs(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const dt = Symbol("_assign"), fo = {
  created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
    e[dt] = tn(i);
    const o = r || i.props && i.props.type === "number";
    kt(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let l = e.value;
      n && (l = l.trim()), o && (l = Wr(l)), e[dt](l);
    }), n && kt(e, "change", () => {
      e.value = e.value.trim();
    }), t || (kt(e, "compositionstart", Nf), kt(e, "compositionend", Vs), kt(e, "change", Vs));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: o } }, s) {
    if (e[dt] = tn(s), e.composing) return;
    const l = (o || e.type === "number") && !/^0\d/.test(e.value) ? Wr(e.value) : e.value, a = t ?? "";
    l !== a && (document.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === a) || (e.value = a));
  }
}, Vf = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[dt] = tn(n), kt(e, "change", () => {
      const r = e._modelValue, i = Fn(e), o = e.checked, s = e[dt];
      if (Z(r)) {
        const l = Po(r, i), a = l !== -1;
        if (o && !a)
          s(r.concat(i));
        else if (!o && a) {
          const c = [...r];
          c.splice(l, 1), s(c);
        }
      } else if (Dn(r)) {
        const l = new Set(r);
        o ? l.add(i) : l.delete(i), s(l);
      } else
        s(La(e, o));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: js,
  beforeUpdate(e, t, n) {
    e[dt] = tn(n), js(e, t, n);
  }
};
function js(e, { value: t, oldValue: n }, r) {
  e._modelValue = t;
  let i;
  if (Z(t))
    i = Po(t, r.props.value) > -1;
  else if (Dn(t))
    i = t.has(r.props.value);
  else {
    if (t === n) return;
    i = dn(t, La(e, !0));
  }
  e.checked !== i && (e.checked = i);
}
const jf = {
  created(e, { value: t }, n) {
    e.checked = dn(t, n.props.value), e[dt] = tn(n), kt(e, "change", () => {
      e[dt](Fn(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, r) {
    e[dt] = tn(r), t !== n && (e.checked = dn(t, r.props.value));
  }
}, Da = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, r) {
    const i = Dn(t);
    kt(e, "change", () => {
      const o = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => n ? Wr(Fn(s)) : Fn(s)
      );
      e[dt](
        e.multiple ? i ? new Set(o) : o : o[0]
      ), e._assigning = !0, Ie(() => {
        e._assigning = !1;
      });
    }), e[dt] = tn(r);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Hs(e, t);
  },
  beforeUpdate(e, t, n) {
    e[dt] = tn(n);
  },
  updated(e, { value: t }) {
    e._assigning || Hs(e, t);
  }
};
function Hs(e, t) {
  const n = e.multiple, r = Z(t);
  if (!(n && !r && !Dn(t))) {
    for (let i = 0, o = e.options.length; i < o; i++) {
      const s = e.options[i], l = Fn(s);
      if (n)
        if (r) {
          const a = typeof l;
          a === "string" || a === "number" ? s.selected = t.some((c) => String(c) === String(l)) : s.selected = Po(t, l) > -1;
        } else
          s.selected = t.has(l);
      else if (dn(Fn(s), t)) {
        e.selectedIndex !== i && (e.selectedIndex = i);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Fn(e) {
  return "_value" in e ? e._value : e.value;
}
function La(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Hf = {
  created(e, t, n) {
    qr(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    qr(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, r) {
    qr(e, t, n, r, "beforeUpdate");
  },
  updated(e, t, n, r) {
    qr(e, t, n, r, "updated");
  }
};
function Uf(e, t) {
  switch (e) {
    case "SELECT":
      return Da;
    case "TEXTAREA":
      return fo;
    default:
      switch (t) {
        case "checkbox":
          return Vf;
        case "radio":
          return jf;
        default:
          return fo;
      }
  }
}
function qr(e, t, n, r, i) {
  const s = Uf(
    e.tagName,
    n.props && n.props.type
  )[i];
  s && s(e, t, n, r);
}
const Kf = ["ctrl", "shift", "alt", "meta"], Wf = {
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
  exact: (e, t) => Kf.some((n) => e[`${n}Key`] && !t.includes(n))
}, Bt = (e, t) => {
  const n = e._withMods || (e._withMods = {}), r = t.join(".");
  return n[r] || (n[r] = ((i, ...o) => {
    for (let s = 0; s < t.length; s++) {
      const l = Wf[t[s]];
      if (l && l(i, t)) return;
    }
    return e(i, ...o);
  }));
}, zf = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Nt = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), r = t.join(".");
  return n[r] || (n[r] = ((i) => {
    if (!("key" in i))
      return;
    const o = jt(i.key);
    if (t.some(
      (s) => s === o || zf[s] === o
    ))
      return e(i);
  }));
}, Gf = /* @__PURE__ */ Ke({ patchProp: Lf }, Sf);
let Us;
function Yf() {
  return Us || (Us = Yc(Gf));
}
const Xf = ((...e) => {
  const t = Yf().createApp(...e), { mount: n } = t;
  return t.mount = (r) => {
    const i = Zf(r);
    if (!i) return;
    const o = t._component;
    !ne(o) && !o.render && !o.template && (o.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const s = n(i, !1, Jf(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), s;
  }, t;
});
function Jf(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Zf(e) {
  return Pe(e) ? document.querySelector(e) : e;
}
function po(e) {
  return typeof e == "string" ? `'${e}'` : new ed().serialize(e);
}
const Qf = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", $r = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[Qf.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function ji(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let r = 0;
  for (let i = 0; i < n; i++) {
    const o = e.charCodeAt(i), s = t.charCodeAt(i);
    if (o === s) continue;
    const l = o < 128 && $r[o] ? $r[o] : o + 128, a = s < 128 && $r[s] ? $r[s] : s + 128;
    if (l !== a) return l < a ? -1 : 1;
    r === 0 && (r = o > s ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : r;
}
const ed = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      fs(this, t, /* @__PURE__ */ new Map());
    }
    compare(r, i) {
      const o = typeof r, s = typeof i;
      return o === "string" && s === "string" ? ji(r, i) : o === "number" && s === "number" ? r - i : ji(this.serialize(r, !0), this.serialize(i, !0));
    }
    serialize(r, i) {
      if (r === null) return "null";
      switch (typeof r) {
        case "string":
          return i ? r : `'${r}'`;
        case "bigint":
          return `${r}n`;
        case "object":
          return this.$object(r);
        case "function":
          return this.$function(r);
      }
      return String(r);
    }
    serializeObject(r) {
      const i = Object.prototype.toString.call(r);
      if (i !== "[object Object]") return this.serializeBuiltInType(i.length < 10 ? `unknown:${i}` : i.slice(8, -1), r);
      const o = r.constructor, s = o === Object || o === void 0 ? "" : o.name;
      if (s !== "" && globalThis[s] === o) return this.serializeBuiltInType(s, r);
      if ("toJSON" in r && typeof r.toJSON == "function") {
        const c = r.toJSON();
        return s + (c !== null && typeof c == "object" ? this.$object(c) : `(${this.serialize(c)})`);
      }
      const l = Object.keys(r).sort(ji);
      let a = `${s}{`;
      for (let c = 0; c < l.length; c++) {
        const u = l[c];
        a += `${u}:${this.serialize(r[u])}`, c < l.length - 1 && (a += ",");
      }
      return a + "}";
    }
    serializeBuiltInType(r, i) {
      const o = this["$" + r];
      if (o) return o.call(this, i);
      if (typeof i.entries == "function") return this.serializeObjectEntries(r, i.entries());
      throw new Error(`Cannot serialize ${r}`);
    }
    serializeObjectEntries(r, i) {
      const o = Array.from(i).sort((l, a) => this.compare(l[0], a[0]));
      let s = `${r}{`;
      for (let l = 0; l < o.length; l++) {
        const [a, c] = o[l];
        s += `${this.serialize(a, !0)}:${this.serialize(c)}`, l < o.length - 1 && (s += ",");
      }
      return s + "}";
    }
    $object(r) {
      let i = Wn(this, t).get(r);
      return i === void 0 && (Wn(this, t).set(r, `#${Wn(this, t).size}`), i = this.serializeObject(r), Wn(this, t).set(r, i)), i;
    }
    $function(r) {
      const i = Function.prototype.toString.call(r);
      return i.slice(-15) === "[native code] }" ? `${r.name || ""}()[native]` : `${r.name}(${r.length})${i.replace(/\s*\n\s*/g, "")}`;
    }
    $Array(r) {
      let i = "[";
      for (let o = 0; o < r.length; o++)
        i += this.serialize(r[o]), o < r.length - 1 && (i += ",");
      return i + "]";
    }
    $Date(r) {
      try {
        return `Date(${r.toISOString()})`;
      } catch {
        return "Date(null)";
      }
    }
    $ArrayBuffer(r) {
      return `ArrayBuffer[${new Uint8Array(r).join(",")}]`;
    }
    $Set(r) {
      return `Set${this.$Array(Array.from(r).sort((i, o) => this.compare(i, o)))}`;
    }
    $Map(r) {
      return this.serializeObjectEntries("Map", r.entries());
    }
  }
  t = new WeakMap();
  for (const n of [
    "Error",
    "RegExp",
    "URL"
  ]) e.prototype["$" + n] = function(r) {
    return `${n}(${r})`;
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
  ]) e.prototype["$" + n] = function(r) {
    return `${n}[${r.join(",")}]`;
  };
  for (const n of ["BigInt64Array", "BigUint64Array"]) e.prototype["$" + n] = function(r) {
    return `${n}[${r.join("n,")}${r.length > 0 ? "n" : ""}]`;
  };
  return e;
})();
function Xt(e, t) {
  return e === t || po(e) === po(t);
}
function td(e, t, n) {
  const r = e.findIndex((l) => Xt(l, t)), i = e.findIndex((l) => Xt(l, n));
  if (r === -1 || i === -1) return [];
  const [o, s] = [r, i].sort((l, a) => l - a);
  return e.slice(o, s + 1);
}
const nd = "2.13.1";
function rd(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function id(e, t) {
  return [(i) => {
    const o = Yt(t, i);
    if (o || o === null) return o;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (i) => (_i(t, i), i)];
}
function od(e, t, n) {
  const r = Symbol.for(`reka-ui@${e}:${rd(t, n)}`);
  return id(t, r);
}
function st(e, t) {
  return od(nd, e, t);
}
function Wo(e) {
  return typeof e == "string" && !e.includes("-");
}
function Ba(e, t, n) {
  return !n && t !== "template" && Wo(t) ? e || void 0 : e;
}
const sd = [
  "button",
  "input",
  "select",
  "textarea",
  "fieldset",
  "option",
  "optgroup"
];
function Na(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && Wo(e) && e !== "template" && !sd.includes(e) ? "true" : void 0;
}
function Le() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function zo(e, t, n) {
  const r = n.originalEvent.target, i = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && r.addEventListener(e, t, { once: !0 }), r.dispatchEvent(i);
}
function fr(e) {
  return e == null;
}
function zt(e, t) {
  return fr(e) ? !1 : Array.isArray(e) ? e.some((n) => Xt(n, t)) : Xt(e, t);
}
function Go(e, t) {
  return Bn() ? (Er(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function Hr() {
  const e = /* @__PURE__ */ new Set(), t = (o) => {
    e.delete(o);
  };
  return {
    on: (o) => {
      e.add(o);
      const s = () => t(o);
      return Go(s), { off: s };
    },
    off: t,
    trigger: (...o) => Promise.all(Array.from(e).map((s) => s(...o))),
    clear: () => {
      e.clear();
    }
  };
}
// @__NO_SIDE_EFFECTS__
function ld(e) {
  let t = !1, n;
  const r = Tl(!0);
  return ((...i) => (t || (n = r.run(() => e(...i)), t = !0), n));
}
const ot = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const ad = (e) => typeof e < "u", ud = Object.prototype.toString, cd = (e) => ud.call(e) === "[object Object]", Ks = /* @__PURE__ */ fd();
function fd() {
  var e, t, n;
  return ot && !!(!((e = window) === null || e === void 0 || (e = e.navigator) === null || e === void 0) && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) === null || t === void 0 || (t = t.navigator) === null || t === void 0 ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test((n = window) === null || n === void 0 ? void 0 : n.navigator.userAgent));
}
function Hi(e) {
  return Array.isArray(e) ? e : [e];
}
function dd(e) {
  return je();
}
// @__NO_SIDE_EFFECTS__
function pd(e) {
  if (!ot) return e;
  let t = 0, n, r;
  const i = () => {
    t -= 1, r && t <= 0 && (r.stop(), n = void 0, r = void 0);
  };
  return ((...o) => (t += 1, r || (r = Tl(!0), n = r.run(() => e(...o))), Go(i), n));
}
function Va(e, t = 1e4) {
  return zl((n, r) => {
    let i = qe(e), o;
    const s = () => setTimeout(() => {
      i = qe(e), r();
    }, qe(t));
    return Go(() => {
      clearTimeout(o);
    }), {
      get() {
        return n(), i;
      },
      set(l) {
        i = l, r(), clearTimeout(o), o = s();
      }
    };
  });
}
function hd(e, t) {
  dd() && Dt(e, t);
}
function vd(e, t, n) {
  return ue(e, t, {
    ...n,
    immediate: !0
  });
}
const Yo = ot ? window : void 0;
function Pr(e) {
  var t;
  const n = qe(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function wr(...e) {
  const t = (r, i, o, s) => (r.addEventListener(i, o, s), () => r.removeEventListener(i, o, s)), n = q(() => {
    const r = Hi(qe(e[0])).filter((i) => i != null);
    return r.every((i) => typeof i != "string") ? r : void 0;
  });
  return vd(() => {
    var r, i;
    return [
      (r = (i = n.value) === null || i === void 0 ? void 0 : i.map((o) => Pr(o))) !== null && r !== void 0 ? r : [Yo].filter((o) => o != null),
      Hi(qe(n.value ? e[1] : e[0])),
      Hi(_(n.value ? e[2] : e[1])),
      qe(n.value ? e[3] : e[2])
    ];
  }, ([r, i, o, s], l, a) => {
    if (!(r != null && r.length) || !(i != null && i.length) || !(o != null && o.length)) return;
    const c = cd(s) ? { ...s } : s, u = r.flatMap((f) => i.flatMap((h) => o.map((d) => t(f, h, d, c))));
    a(() => {
      u.forEach((f) => f());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function md() {
  const e = yt(!1), t = je();
  return t && Be(() => {
    e.value = !0;
  }, t), e;
}
function gd(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function yd(...e) {
  let t, n, r = {};
  e.length === 3 ? (t = e[0], n = e[1], r = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], r = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const { target: i = Yo, eventName: o = "keydown", passive: s = !1, dedupe: l = !1 } = r, a = gd(t);
  return wr(i, o, (u) => {
    u.repeat && qe(l) || a(u) && n(u);
  }, s);
}
function bd(e) {
  return JSON.parse(JSON.stringify(e));
}
// @__NO_SIDE_EFFECTS__
function kn(e, t, n, r = {}) {
  var i, o;
  const { clone: s = !1, passive: l = !1, eventName: a, deep: c = !1, defaultValue: u, shouldEmit: f } = r, h = je(), d = n || (h == null ? void 0 : h.emit) || (h == null || (i = h.$emit) === null || i === void 0 ? void 0 : i.bind(h)) || (h == null || (o = h.proxy) === null || o === void 0 || (o = o.$emit) === null || o === void 0 ? void 0 : o.bind(h == null ? void 0 : h.proxy));
  let p = a;
  t || (t = "modelValue"), p = p || `update:${t.toString()}`;
  const v = (m) => s ? typeof s == "function" ? s(m) : bd(m) : m, b = () => ad(e[t]) ? v(e[t]) : u, w = (m) => {
    f ? f(m) && d(p, m) : d(p, m);
  };
  if (l) {
    const m = j(b());
    let g = !1;
    return ue(() => e[t], (x) => {
      g || (g = !0, m.value = v(x), Ie(() => g = !1));
    }), ue(m, (x) => {
      !g && (x !== e[t] || c) && w(x);
    }, { deep: c }), m;
  } else return q({
    get() {
      return b();
    },
    set(m) {
      w(m);
    }
  });
}
function Xo(e) {
  return e ? e.flatMap((t) => t.type === Me ? Xo(t.children) : [t]) : [];
}
const wd = /* @__PURE__ */ Object.freeze({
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
}), xd = /\{(\w+)\}/g;
function _d(e, t, n = {}) {
  return typeof t == "function" ? t(n) : t.replace(xd, (r, i) => i in n ? String(n[i]) : r);
}
const Cd = (e, ...t) => _d(e, wd[e], t[0]), [jn, Km] = /* @__PURE__ */ st("ConfigProvider"), ii = /* @__PURE__ */ new WeakMap();
function ja(e, t) {
  let n = ii.get(e);
  n || (n = {
    owners: /* @__PURE__ */ new Set(),
    original: e.body.style.pointerEvents
  }, ii.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function Ha(e, t) {
  const n = ii.get(e);
  n != null && n.owners.delete(t) && n.owners.size === 0 && (ii.delete(e), e.body.style.pointerEvents = n.original);
}
const Ws = Symbol("useBodyScrollLock"), Sd = /* @__PURE__ */ pd(() => {
  const e = j(/* @__PURE__ */ new Map()), t = j();
  let n, r, i = 0;
  const o = q(() => {
    for (const u of e.value.values()) if (u) return !0;
    return !1;
  }), s = jn({ scrollBody: j(!0) });
  let l = null;
  const a = () => {
    if (n && (document.body.style.paddingRight = n.paddingRight, document.body.style.marginRight = n.marginRight, n = void 0), Ha(document, Ws), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", r !== void 0) {
      const { style: u } = document.documentElement;
      u.removeProperty("overflow");
      for (const { property: f, value: h, priority: d } of r) u.setProperty(f, h, d);
      r = void 0;
    }
    Ks && (l == null || l()), t.value = void 0;
  }, c = (u) => {
    if (document.body.style.overflow = "hidden", u && r === void 0) {
      const { style: f } = document.documentElement;
      r = Od(f), f.overflow = "hidden";
    }
  };
  return ue(o, (u, f) => {
    var v;
    if (!ot) return;
    if (i++, !u) {
      f && a();
      return;
    }
    const h = i;
    t.value === void 0 && (t.value = document.body.style.overflow);
    const d = window.innerWidth - document.documentElement.clientWidth, p = zs(document.documentElement) || zs(document.body);
    if (d > 0) {
      const { style: b } = document.body;
      n ?? (n = {
        paddingRight: b.paddingRight,
        marginRight: b.marginRight
      });
      const w = (v = s.scrollBody) == null ? void 0 : v.value;
      if (w) {
        const m = typeof w == "object" ? w : {}, { padding: g = m.margin !== !0, margin: x = !1 } = m, A = getComputedStyle(document.body), R = (O, W) => O === !0 ? `${(Number.parseFloat(W) || 0) + d}px` : typeof O == "number" ? `${O}px` : String(O), I = g === !1 ? void 0 : R(g, A.paddingRight), $ = x === !1 ? void 0 : R(x, A.marginRight);
        I !== void 0 && (b.paddingRight = I), $ !== void 0 && (b.marginRight = $);
      }
      document.documentElement.style.setProperty("--scrollbar-width", `${d}px`), c(p);
    }
    if (Ks) {
      let b;
      const w = wr(document, [
        "touchstart",
        "touchend",
        "touchcancel"
      ], (g) => {
        const x = g.touches[0];
        b = g.type === "touchstart" && g.touches.length === 1 ? {
          identifier: x.identifier,
          x: x.clientX,
          y: x.clientY
        } : void 0;
      }, { passive: !0 }), m = wr(document, "touchmove", (g) => {
        const x = g.touches[0];
        b && g.touches.length === 1 && x.identifier === b.identifier && Math.hypot(x.clientX - b.x, x.clientY - b.y) <= 0.01 || (b = void 0, Td(g));
      }, { passive: !1 });
      l = () => {
        w(), m();
      };
    }
    Ie(() => {
      !o.value || h !== i || (ja(document, Ws), c(p));
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function Ed(e) {
  const t = Math.random().toString(36).substring(2, 7), n = Sd();
  n.value.set(t, e ?? !1);
  const r = q({
    get: () => n.value.get(t) ?? !1,
    set: (i) => n.value.set(t, i)
  });
  return hd(() => {
    n.value.delete(t);
  }), r;
}
function Od(e) {
  const t = (r) => ({
    property: r,
    value: e.getPropertyValue(r),
    priority: e.getPropertyPriority(r)
  }), n = [t("overflow-x"), t("overflow-y")].filter(({ value: r }) => r);
  return n.length ? n : [t("overflow")].filter(({ value: r }) => r);
}
const Ad = /\bsize\b/;
function zs(e) {
  const { contain: t, containerType: n, contentVisibility: r } = getComputedStyle(e);
  return !!t && t !== "none" || Ad.test(n ?? "") || !!r && r !== "visible";
}
function Ua(e) {
  const t = window.getComputedStyle(e);
  if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
  {
    const n = e.parentNode;
    return !(n instanceof Element) || n.tagName === "BODY" ? !1 : Ua(n);
  }
}
function Td(e) {
  const t = e || window.event, n = t.target;
  return n instanceof Element && Ua(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
const Id = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, Pd = /android/i;
function Rd() {
  return typeof navigator < "u" && Pd.test(navigator.userAgent);
}
function Ka(e) {
  const t = j(!1), n = j(!0), r = j(!1), i = q(() => t.value && n.value);
  function o() {
    t.value = !0, n.value = !0, r.value = !1;
  }
  function s(a) {
    a.data && (Id.test(a.data) ? (n.value = !0, r.value = !0) : Rd() && !r.value && (n.value = !1));
  }
  function l(a) {
    Ie(() => {
      t.value = !1, e == null || e(a);
    });
  }
  return {
    isComposing: t,
    shouldDeferInput: i,
    handleCompositionStart: o,
    handleCompositionUpdate: s,
    handleCompositionEnd: l
  };
}
function Jo(e) {
  const t = jn({ dir: j("ltr") });
  return q(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function Fd(e) {
  const t = je(), n = t == null ? void 0 : t.type.emits, r = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((i) => {
    r[rr(et(i))] = (...o) => e(i, ...o);
  }), r;
}
const Gs = /^[\x20-\x7E]*$/, ho = new RegExp("\\p{M}", "gu"), kd = /[\p{P}\s]/u, Md = new RegExp("\\p{Decimal_Number}{2}", "u");
function Ys(e, t) {
  if (t != null && t.ignorePunctuation && kd.test(e) || t != null && t.numeric && Md.test(e)) return !0;
  if (Gs.test(e)) return !1;
  const n = e.normalize("NFD").replace(ho, "");
  return n.length !== e.length || !Gs.test(n);
}
function qd(e) {
  const t = q(() => _(e)), n = q(() => new Intl.Collator("en", {
    usage: "search",
    ...t.value
  })), r = q(() => {
    var l;
    const o = n.value.compare;
    if (((l = t.value) == null ? void 0 : l.usage) !== "sort") return o;
    const s = new Intl.Collator("en", {
      ...t.value,
      usage: "search"
    }).compare;
    return (a, c) => {
      const u = o(a, c);
      return u === 0 ? 0 : s(a, c) || u;
    };
  });
  function i(o, s, l) {
    if (s.length === 0) return !0;
    o = o.normalize("NFC"), s = s.normalize("NFC");
    const a = n.value.compare;
    if (o[l](s)) return !0;
    if (!o.length) return !1;
    const c = Math.min(o.length, s.length), u = o.length - c, f = l === "endsWith" ? u : 0, h = l === "startsWith" ? 0 : u;
    for (let m = f; m <= h; m++) if (a(o.slice(m, m + c), s) === 0) return !0;
    const d = t.value;
    if (!Ys(o, d) && !Ys(s, d)) return !1;
    const p = [0];
    for (const m of o) p.push(p.at(-1) + m.length);
    const v = r.value, b = l === "startsWith" ? 1 : p.length - 1, w = l !== "startsWith" && o.search(ho) < 0 && s.search(ho) < 0;
    for (let m = 0; m < b; m++) {
      const g = p[m], x = o.slice(g, p[m + 1]);
      if (w && m + 1 < b && a(x, "") === 0) {
        if (l === "includes" && a(x, s) === 0) return !0;
        continue;
      }
      const A = v(o.slice(g), s);
      if (A === 0) return !0;
      if (l === "endsWith" || m + 2 === p.length) continue;
      const R = v(x, s);
      if (R === 0) return !0;
      if (R > 0 || A < 0) continue;
      let I = m + 2, $ = p.length - 2;
      for (; I <= $; ) {
        const O = Math.floor((I + $) / 2), W = v(o.slice(g, p[O]), s);
        if (W === 0) return !0;
        W < 0 ? I = O + 1 : $ = O - 1;
      }
    }
    return !1;
  }
  return {
    startsWith: (o, s) => i(o, s, "startsWith"),
    endsWith: (o, s) => i(o, s, "endsWith"),
    contains: (o, s) => i(o, s, "includes")
  };
}
let Ui = 0;
function $d(e = !0) {
  Lt((t) => {
    if (!ot || !qe(e)) return;
    const n = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", n[0] ?? oi()), document.body.insertAdjacentElement("beforeend", n[1] ?? oi()), Ui++, t(() => {
      Ui === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((r) => r.remove()), Ui--;
    });
  });
}
function oi(e = "data-reka-focus-guard") {
  const t = document.createElement("span");
  return t.setAttribute(e, ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
function Wa(e) {
  return q(() => {
    var t;
    return qe(e) ? !!((t = Pr(e)) != null && t.closest("form")) : !0;
  });
}
function za(e, t) {
  if (!t.default) return null;
  const n = Xo(t.default()), r = n.findIndex((a) => a.type !== At);
  if (r === -1) return n;
  const i = n[r], o = i.props ? Ee(e, i.props) : e;
  o !== e && delete o.ref;
  const s = hn({
    ...i,
    props: {}
  }, o);
  s.props.disabled === !1 && Wo(s.type) && (s.props.disabled = void 0);
  const l = Na(s.type, s.props);
  return l && (s.props["aria-disabled"] = l), n.length === 1 ? s : (n[r] = s, n);
}
const Xs = /* @__PURE__ */ fe({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup() {
    const { attrs: e, slots: t } = je();
    return () => za(e, t);
  }
}), Dd = [
  "area",
  "img",
  "input"
];
function vo(e) {
  return !!e && typeof e == "object" && (!!e.template || vo(e.extends) || Array.isArray(e.mixins) && e.mixins.some(vo));
}
function Ld(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : vo(t);
}
const Bd = /^[a-z][\w.-]*$/i, Nd = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, Vd = /[_.]/;
function jd(e) {
  return !Bd.test(e) || Nd.test(e) ? !1 : e.includes("-") || !Vd.test(e);
}
function Hd(e) {
  return typeof e == "string" ? !jd(e) : Ld(e);
}
const Re = /* @__PURE__ */ fe({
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
    const { attrs: t, slots: n } = je(), r = ce(e);
    return () => {
      const i = r.as;
      if (r.asChild || i === "template") return za(t, n);
      if (typeof i == "string" && Dd.includes(i)) return br(i, t);
      const s = Hd(i) ? "div" : i, l = Na(s, t);
      return br(s, l ? {
        ...t,
        "aria-disabled": l
      } : t, { default: n.default });
    };
  }
});
function Ga(e) {
  var t;
  if (e && "$el" in e && ["#text", "#comment"].includes((t = e.$el) == null ? void 0 : t.nodeName)) {
    let n = e.$.subTree;
    for (; n.component; ) n = n.component.subTree;
    const r = e.$el.nextElementSibling;
    return n.anchor && r && r.compareDocumentPosition(n.anchor) & 4 ? r : void 0;
  }
  return Pr(e);
}
function nn() {
  const e = j(), t = q(() => Ga(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function tt() {
  const e = je(), t = j(), n = q(() => s());
  function r() {
    var p;
    o((p = t.value) == null ? void 0 : p.$), n.value !== s() && ac(t);
  }
  pn(r);
  let i;
  function o(p) {
    var v;
    for (; p; p = (v = p.subTree) == null ? void 0 : v.component)
      p.type === Re && !p.props.asChild && p.props.as !== "template" || (i ?? (i = /* @__PURE__ */ new WeakSet()), i.has(p) || (i.add(p), pn(r, p)));
  }
  function s() {
    return Ga(t.value);
  }
  if (!ot) return {
    forwardRef: (p) => {
      t.value = p;
    },
    currentRef: t,
    currentElement: n
  };
  const l = Object.assign({}, e.exposed), a = {};
  for (const p in e.props) Object.defineProperty(a, p, {
    enumerable: !0,
    configurable: !0,
    get: () => e.props[p]
  });
  if (Object.keys(l).length > 0) for (const p in l) Object.defineProperty(a, p, {
    enumerable: !0,
    configurable: !0,
    get: () => l[p]
  });
  Object.defineProperty(a, "$el", {
    enumerable: !0,
    configurable: !0,
    get: () => {
      const p = t.value;
      return p ? p instanceof Element ? p : p.$el : e.vnode.el;
    }
  }), e.exposed = a;
  let c, u, f = [];
  function h(p) {
    let v = 0;
    for (const b in p) if (f[v++] !== b) return !1;
    return v === f.length;
  }
  function d(p) {
    if (p && p === c && p.$.exposed === u && p.$.vnode.el && h(u)) {
      t.value = p;
      return;
    }
    const v = !p || "$el" in p && !(p.$ ? p.$.vnode.el : p.$el);
    if (t.value = v ? null : p, c = void 0, u = void 0, f = [], v) {
      e.exposed = a, n.value;
      return;
    }
    if (o(p.$), !(p instanceof Element) && !Object.hasOwn(p, "$el")) {
      const b = p.$.exposed;
      let w = a;
      for (const m in b) {
        f.push(m), w === a && (w = Object.defineProperties({}, Object.getOwnPropertyDescriptors(a)));
        const g = Object.getOwnPropertyDescriptor(a, m);
        Object.defineProperty(w, m, {
          enumerable: !0,
          configurable: !0,
          get: () => {
            var R, I;
            const x = t.value, A = x instanceof Element || (R = x == null ? void 0 : x.$) == null ? void 0 : R.exposed;
            return A && m in A ? A[m] : (I = g == null ? void 0 : g.get) == null ? void 0 : I.call(g);
          }
        });
      }
      e.exposed = w, c = p, u = b;
    }
  }
  return {
    forwardRef: d,
    currentRef: t,
    currentElement: n
  };
}
function Ya(e) {
  const t = je(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((s, l) => {
    const a = (t == null ? void 0 : t.type.props[l]).default;
    return a !== void 0 && (s[l] = a), s;
  }, {}), r = [];
  let i;
  if (t) {
    const s = i = yt(0);
    xi(() => {
      let l = 0;
      for (const a in t.vnode.props) if (r[l++] !== a) {
        s.value++;
        return;
      }
      l !== r.length && s.value++;
    });
  }
  const o = pc(e);
  return q(() => {
    i == null || i.value;
    const s = {}, l = (t == null ? void 0 : t.vnode.props) ?? {};
    return r.length = 0, Object.keys(l).forEach((a) => {
      r.push(a), s[et(a)] = l[a];
    }), Object.keys({
      ...n,
      ...s
    }).reduce((a, c) => (o.value[c] !== void 0 && (a[c] = o.value[c]), a), {});
  });
}
function Ud(e, t) {
  const n = Ya(e), r = t ? Fd(t) : {};
  return q(() => ({
    ...n.value,
    ...r
  }));
}
function Kd() {
  var t, n;
  const e = (n = (t = je()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const Ki = Symbol.for("reka-ui:agent"), Pn = globalThis[Ki] || (globalThis[Ki] = {});
function Oi(e, t, n, r, i) {
  var o;
  (o = Pn.root) == null || o.call(Pn, e, t, n, r, i);
}
function Xa(e, t, n, r) {
  var i;
  (i = Pn.item) == null || i.call(Pn, e, t, n, r);
}
function yn(e, t = "reka") {
  const n = jn({ useId: void 0 }), r = n.useId ? n.useId() : ra();
  return t ? `${t}-${r}` : r;
}
function Wd() {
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
const mo = /* @__PURE__ */ new WeakMap();
function zd(e, t, n) {
  let r = mo.get(e);
  r || mo.set(e, r = {});
  let i = r[t];
  if (i) return i;
  if (i = r[t] = {
    claims: /* @__PURE__ */ new Map(),
    types: /* @__PURE__ */ new Set(),
    id: yt()
  }, n) {
    const o = Object.getOwnPropertyDescriptor(e, t);
    let s = o == null ? void 0 : o.value;
    const l = o != null && o.get ? () => o.get.call(e) : () => s, { types: a, id: c } = i;
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !0,
      get() {
        const u = je(), f = l();
        return u && a.has(u.type) ? f : c.value || f;
      },
      set: o != null && o.set ? (u) => {
        o.set.call(e, u);
      } : (u) => {
        s = u;
      }
    });
  }
  return i;
}
function Js(e) {
  const t = e.claims.values().next().value;
  e.id.value !== t && (e.id.value = t);
}
function Ja(e) {
  const t = e.attrs.id;
  return typeof t == "string" && t ? t : void 0;
}
function Zs(e) {
  return e.provides;
}
function Gd(e, t) {
  for (let n = e.parent; n; n = n.parent) {
    const r = Zs(n);
    if (!(n.parent && r === Zs(n.parent)) && Object.getOwnPropertySymbols(r).some((i) => r[i] === t))
      return n;
  }
}
function er(e, t) {
  if (e) {
    if (e.component)
      t(e.component), er(e.component.subTree, t);
    else if (e.suspense)
      er(e.suspense.activeBranch, t), er(e.suspense.pendingBranch, t);
    else if (Array.isArray(e.children)) for (const n of e.children) er(n, t);
  }
}
function Yd(e, t) {
  var r;
  const n = Gd(e, t);
  !n || !n.update || ((r = n.proxy) == null || r.$forceUpdate(), er(n.subTree, (i) => {
    var o;
    i !== e && !i.isUnmounted && i.update && ((o = i.proxy) == null || o.$forceUpdate());
  }));
}
function Za(e) {
  var r, i;
  const t = (r = e.subTree) == null ? void 0 : r.el, n = t == null ? void 0 : t.id;
  return n && n !== ((i = e.subTree.props) == null ? void 0 : i.id) ? n : void 0;
}
function Qs(e, t, n, r, i, o) {
  var f;
  const s = !((f = mo.get(t)) != null && f[n]), l = zd(t, n, r);
  l.types.add(e.type);
  const a = () => {
    const h = i && Za(e) || Ja(e);
    h ? l.claims.set(e, h) : l.claims.delete(e), Js(l);
  };
  a(), s && r && Yd(e, t);
  let c, u;
  if (i) {
    const h = () => {
      var p;
      a();
      const d = (p = e.subTree) == null ? void 0 : p.el;
      d === u || typeof MutationObserver > "u" || (u = d ?? void 0, c ?? (c = new MutationObserver(a)), c.disconnect(), d instanceof Element && c.observe(d, {
        attributes: !0,
        attributeFilter: ["id"]
      }));
    };
    o ? Be(h, e) : h(), pn(h, e);
  } else xi(a, e);
  Dt(() => {
    c == null || c.disconnect(), l.claims.delete(e), Js(l);
  }, e);
}
function Xd(e, t, n = !0) {
  const r = je();
  if (!r) return;
  const i = !!r.props.asChild;
  Ja(r) ? Qs(r, e, t, n, i, !0) : i && Be(() => {
    Za(r) && Qs(r, e, t, n, !0, !1);
  });
}
function Jd(e) {
  const t = j(), n = q(() => {
    var o;
    return ((o = t.value) == null ? void 0 : o.width) ?? 0;
  }), r = q(() => {
    var o;
    return ((o = t.value) == null ? void 0 : o.height) ?? 0;
  });
  let i;
  return Be(() => {
    const o = Pr(e);
    o ? (t.value = {
      width: o.offsetWidth,
      height: o.offsetHeight
    }, i = new ResizeObserver((s) => {
      if (!Array.isArray(s) || !s.length) return;
      const l = s[0];
      let a, c;
      if ("borderBoxSize" in l) {
        const u = l.borderBoxSize, f = Array.isArray(u) ? u[0] : u;
        a = f.inlineSize, c = f.blockSize;
      } else
        a = o.offsetWidth, c = o.offsetHeight;
      t.value = {
        width: a,
        height: c
      };
    }), i.observe(o, { box: "border-box" })) : t.value = void 0;
  }), rn(() => {
    i == null || i.disconnect(), i = void 0;
  }), {
    width: n,
    height: r
  };
}
function Zd(e, t) {
  const n = j(e);
  function r(o) {
    return t[n.value][o] ?? n.value;
  }
  return {
    state: n,
    dispatch: (o) => {
      n.value = r(o);
    }
  };
}
function Qd() {
  var e;
  return ((e = jn(null)) == null ? void 0 : e.translate) ?? Cd;
}
const el = /* @__PURE__ */ new WeakMap();
function Qa(e) {
  let t = el.get(e);
  return t || (t = j(0), el.set(e, t)), t;
}
function ep(e, t) {
  for (const n of t) {
    const r = j(e[n]);
    Object.defineProperty(e, n, {
      enumerable: !0,
      get: () => r.value,
      set: (i) => {
        r.value = i;
      }
    });
  }
  return e;
}
function tp(e, t, n) {
  const r = Bo();
  let i = r.id;
  typeof i == "string" && i ? e.triggerId = i : e.triggerId, xi(() => {
    r.id !== i && (i = r.id, typeof i == "string" && i && (e.triggerId = i));
  });
  const o = () => {
    var l;
    const s = (l = t.value) == null ? void 0 : l.id;
    s && s !== e.triggerId && (e.triggerId = s);
  };
  Be(o), pn(o);
}
function np(e, t) {
  tp({
    get triggerId() {
      return e.contentId;
    },
    set triggerId(n) {
      e.contentId = n;
    }
  }, t), rp(e, t);
}
function rp(e, t) {
  ue(t, (n) => {
    n != null && n.id && n.id !== e.contentId && (e.contentId = n.id);
  }, { flush: "post" });
}
function ip(e, t) {
  const n = Qa(e), r = je();
  let i = !1;
  const o = (h) => {
    h !== i && (i = h, n.value += h ? 1 : -1);
  };
  let s = !1;
  const l = () => {
    const h = t.value;
    return !!h && (s ? h.isConnected : !!h.parentNode);
  };
  let a, c;
  const u = () => {
    var d;
    if (a ?? (a = new MutationObserver(() => {
      var p;
      l() ? !s && t.value.parentNode !== c && u() : (o(!1), s ? a.disconnect() : (p = r.proxy) == null || p.$forceUpdate());
    })), a.disconnect(), s) {
      i && a.observe(t.value.getRootNode(), {
        childList: !0,
        subtree: !0
      });
      return;
    }
    c = (d = t.value) == null ? void 0 : d.parentNode;
    const h = r.vnode.el;
    for (const p of c ? [c] : [h, h == null ? void 0 : h.parentNode]) p && a.observe(p, { childList: !0 });
  }, f = () => {
    o(l()), u();
  };
  la(() => {
    for (let h = r.parent; h && !s; h = h.parent) s = !!h.isDeactivated;
    o(!s);
  }), Be(f), ue(t, f, { flush: "post" }), Do(() => {
    s = !1, f();
  }), Lo(() => {
    s = !0, f();
  }), Dt(() => {
    a == null || a.disconnect(), o(!1);
  });
}
function eu(e, t = e) {
  const n = Qa(t);
  return q(() => n.value > 0 && e.contentId || void 0);
}
function op(e) {
  var t, n;
  return ((t = e.value) == null ? void 0 : t.textValue) || ((n = e.ref.textContent) == null ? void 0 : n.trim()) || "";
}
function sp(e) {
  const t = Va("", 1e3), n = (o, s, l) => (t.value = t.value + o, ap(s, t.value, l, op));
  return {
    search: t,
    handleTypeaheadSearch: (o, s) => {
      const l = n(o, s, s.find((a) => a.ref === Le()));
      return l && l.ref.focus(), l == null ? void 0 : l.ref;
    },
    findTypeaheadMatch: n,
    resetTypeahead: () => {
      t.value = "";
    }
  };
}
function lp(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
function ap(e, t, n, r = String) {
  const o = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, s = n ? e.indexOf(n) : -1;
  let l = lp(e, Math.max(s, 0));
  o.length === 1 && (l = l.filter((u) => u !== n));
  const c = l.find((u) => r(u).toLowerCase().startsWith(o.toLowerCase()));
  return c !== n ? c : void 0;
}
function up(e, t) {
  var m;
  const n = j(), r = j("none"), i = j(e), o = e.value ? "mounted" : "unmounted";
  let s;
  const l = ((m = t.value) == null ? void 0 : m.ownerDocument.defaultView) ?? Yo, { state: a, dispatch: c } = Zd(o, {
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
    var x;
    if (ot) {
      const A = new CustomEvent(g, {
        bubbles: !1,
        cancelable: !1
      });
      (x = t.value) == null || x.dispatchEvent(A);
    }
  };
  let f = !1;
  const h = () => {
    u("enter"), Xn(t.value) === "none" && u("after-enter");
  };
  ue(e, async (g, x) => {
    var R;
    const A = x !== g;
    if (await Ie(), A) {
      f = !1;
      const I = r.value, $ = Xn(t.value);
      g ? (c("MOUNT"), t.value ? h() : f = !0) : $ === "none" || $ === "undefined" || ((R = n.value) == null ? void 0 : R.display) === "none" ? (c("UNMOUNT"), u("leave"), u("after-leave")) : x && I !== $ ? (c("ANIMATION_OUT"), u("leave")) : (c("UNMOUNT"), u("after-leave"));
    }
  }, { immediate: !0 });
  const d = (g) => {
    if (g.target !== t.value) return;
    const x = Xn(t.value), A = x.includes(CSS.escape(g.animationName)), R = a.value === "mounted" ? "enter" : "leave";
    if (A && (u(`after-${R}`), c("ANIMATION_END"), !i.value)) {
      const I = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", s = l == null ? void 0 : l.setTimeout(() => {
        var $;
        (($ = t.value) == null ? void 0 : $.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = I);
      });
    }
    x === "none" && c("ANIMATION_END");
  }, p = (g) => {
    g.target === t.value && (r.value = Xn(t.value));
  }, v = ue(t, (g, x, A) => {
    g ? (n.value = getComputedStyle(g), g.addEventListener("animationstart", p), g.addEventListener("animationcancel", d), g.addEventListener("animationend", d), A(() => {
      n.value = void 0, s !== void 0 && (l == null || l.clearTimeout(s)), g.removeEventListener("animationstart", p), g.removeEventListener("animationcancel", d), g.removeEventListener("animationend", d);
    }), f && (f = !1, h())) : c("ANIMATION_END");
  }, { immediate: !0 }), b = ue(a, (g) => {
    r.value = g === "mounted" ? Xn(t.value) : "none";
  });
  return rn(() => {
    v(), b(), s !== void 0 && (l == null || l.clearTimeout(s));
  }), { isPresent: q(() => ["mounted", "unmountSuspended"].includes(a.value)) };
}
function Xn(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var Zo = /* @__PURE__ */ fe({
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
    const { present: r, forceMount: i } = Or(e), o = j(), { isPresent: s } = up(r, o);
    n({ present: s });
    let l = t.default({ present: s.value });
    l = Xo(l || []);
    const a = je();
    if (l && (l == null ? void 0 : l.length) > 1) {
      const u = (c = a == null ? void 0 : a.parent) != null && c.type.name ? `<${a.parent.type.name} />` : "component";
      throw new Error([
        `Detected an invalid children for \`${u}\` for  \`Presence\` component.`,
        "",
        "Note: Presence works similarly to `v-if` directly, but it waits for animation/transition to finished before unmounting. So it expect only one direct child of valid VNode type.",
        "You can apply a few solutions:",
        ["Provide a single child element so that `presence` directive attach correctly.", "Ensure the first child is an actual element instead of a raw text node or comment node."].map((f) => `  - ${f}`).join(`
`)
      ].join(`
`));
    }
    return () => i.value || r.value || s.value ? br(t.default({ present: s.value })[0], { ref: (u) => {
      const f = Pr(u);
      return f ? (typeof (f == null ? void 0 : f.hasAttribute) > "u" || (f != null && f.hasAttribute("data-reka-popper-content-wrapper") ? o.value = f.firstElementChild : o.value = f), f) : (o.value = void 0, f);
    } }) : null;
  }
});
function tu(e) {
  const t = Object.keys(e), n = Bn(), r = yt(0);
  let i = !1;
  function o() {
    if (i = !0, !ot || n && !n.active) return;
    const s = () => ue(t.map((l) => e[l]), () => {
      r.value++;
    }, {
      flush: "sync",
      once: !0
    });
    n ? n.run(s) : s();
  }
  return () => {
    const s = {};
    if (i) {
      for (const l of t) s[l] = e[l]();
      return s;
    }
    r.value;
    for (const l of t) {
      let a = !1, c;
      Object.defineProperty(s, l, {
        enumerable: !0,
        configurable: !0,
        get() {
          return a || (a = !0, c = e[l](), i || o()), c;
        }
      });
    }
    return s;
  };
}
const Wi = "focusScope.autoFocusOnMount", zi = "focusScope.autoFocusOnUnmount", tl = {
  bubbles: !1,
  cancelable: !0
}, go = /* @__PURE__ */ new WeakMap();
function nl(e) {
  var i;
  const t = e == null ? void 0 : e.ownerDocument;
  if (!t) return !1;
  const n = go.get(e);
  for (let o = n == null ? void 0 : n.parent; o; o = o.parent) if (o.focusLeftAtUnmount !== void 0) return o.focusLeftAtUnmount;
  let r = t.activeElement;
  for (; (i = r == null ? void 0 : r.shadowRoot) != null && i.activeElement; ) r = r.shadowRoot.activeElement;
  if (!r || r === t.body || r === t.documentElement) return !1;
  for (let o = r; o; o = o.parentElement ?? o.getRootNode().host ?? null) {
    if (o === e) return !1;
    for (let s = go.get(o); s; s = s.parent) if (s === n) return !1;
  }
  return !0;
}
function Gi(e, t) {
  let n = t;
  for (; n; ) {
    if (e.contains(n)) return !0;
    n = n.getRootNode().host ?? null;
  }
  return !1;
}
function cp(e, { select: t = !1 } = {}) {
  const n = Le();
  for (const r of e)
    if (vt(r, { select: t }), Le() !== n) return !0;
}
function rl(e, t = yo(e)) {
  const n = wo(t, e), r = wo([...t].reverse(), e);
  return [n, r];
}
function yo(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (r) => {
    if (r.hasAttribute("inert")) return NodeFilter.FILTER_REJECT;
    const i = r.tagName === "INPUT" && r.type === "hidden";
    return fp(r) || r.hidden || i ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
  } });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return dp(t, e).sort((r, i) => r.tabIndex === i.tabIndex ? 0 : r.tabIndex === 0 ? 1 : i.tabIndex === 0 ? -1 : r.tabIndex - i.tabIndex);
}
function fp(e) {
  return !!e.disabled || e.matches(":disabled");
}
function Mn(e) {
  return (e == null ? void 0 : e.tagName) === "INPUT" && e.type === "radio";
}
function bo(e, t) {
  return Mn(e) && Mn(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function dp(e, t) {
  const n = e.filter((i) => Mn(i) && i.checked && i.name !== "" && !Qo(i, { upTo: t }));
  if (!n.length) return e;
  const r = Le();
  return e.filter((i) => !Mn(i) || i === r || n.includes(i) || !n.some((o) => bo(o, i)));
}
function pp(e, t) {
  let n = e.indexOf(t);
  n === -1 && (n = e.findIndex((i) => bo(i, t)));
  const r = Mn(t) ? [t] : [];
  return e.filter((i, o) => !Mn(i) || i.name === "" ? o > n : Qo(i, {}) || !i.checked && r.some((s) => bo(s, i)) ? !1 : (r.push(i), o > n));
}
function wo(e, t) {
  for (const n of e) if (!Qo(n, { upTo: t })) return n;
}
function Qo(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function hp(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function vt(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = Le();
    e.focus({ preventScroll: !0 }), e !== n && hp(e) && t && e.select();
  }
}
const ht = /* @__PURE__ */ Nn({
  layersRoot: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), vp = "dismissableLayer.pointerDownOutside", mp = "dismissableLayer.focusOutside";
function gp(e) {
  var n;
  if (typeof e != "object" || e === null) return !1;
  const t = (n = e.ownerDocument) == null ? void 0 : n.defaultView;
  return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function nu(e, t) {
  if (!gp(t)) return !1;
  if (e.contains(t)) return !0;
  const n = t.closest("[data-dismissable-layer]"), r = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]");
  if (r != null && r.hasAttribute("data-editable-root") && (n != null && n.hasAttribute("data-editable-root")) && ![...ht.layersRoot].some((s) => s.contains(t) && !s.contains(e)))
    return !1;
  const i = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (r === n || i.indexOf(r) < i.indexOf(n)));
}
function yp(e, t, n = !0, r = () => !0) {
  const i = j(!1), o = j(() => {
  }), s = /* @__PURE__ */ new WeakMap();
  let l = !1, a = [], c = () => {
  };
  function u() {
    l = !1, c();
    const h = a;
    a = [], h.forEach((d) => d());
  }
  function f(h) {
    l ? a.push(h) : h();
  }
  return Lt((h) => {
    var m;
    if (!ot || !qe(n)) return;
    const d = ((m = t == null ? void 0 : t.value) == null ? void 0 : m.ownerDocument) ?? globalThis.document, p = () => u(), v = (g) => {
      l && u(), s.set(g, r());
    }, b = async (g) => {
      const x = g.target;
      if (!(!(t != null && t.value) || !x)) {
        if (!(s.get(g) ?? r())) {
          d.removeEventListener("click", o.value), i.value = !1;
          return;
        }
        if (nu(t.value, x)) {
          d.removeEventListener("click", o.value), i.value = !1;
          return;
        }
        if (g.target && !i.value) {
          let I = function() {
            zo(vp, e, R);
          };
          var A = I;
          const R = { originalEvent: g };
          if (g.pointerType === "touch") {
            d.removeEventListener("click", o.value), o.value = () => {
              I(), u();
            }, d.addEventListener("click", o.value, { once: !0 }), l = !0, c();
            let $;
            const O = () => {
              window.clearTimeout($), $ = window.setTimeout(u);
            };
            d.addEventListener("click", O, !0), c = () => {
              window.clearTimeout($), d.removeEventListener("click", O, !0), c = () => {
              };
            };
          } else I();
        } else d.removeEventListener("click", o.value);
        i.value = !1;
      }
    }, w = window.setTimeout(() => {
      d.addEventListener("pointerdown", v, !0), d.addEventListener("pointerdown", b), d.addEventListener("pointercancel", p, !0);
    }, 0);
    h(() => {
      window.clearTimeout(w), d.removeEventListener("pointerdown", v, !0), d.removeEventListener("pointerdown", b), d.removeEventListener("pointercancel", p, !0), d.removeEventListener("click", o.value), l = !1, a = [], c();
    });
  }), {
    onPointerDownCapture: () => {
      qe(n) && (i.value = !0);
    },
    runAfterTouchPress: f
  };
}
function bp(e, t, n = !0) {
  const r = j(!1);
  return Lt((i) => {
    var l;
    if (!ot || !qe(n)) return;
    const o = ((l = t == null ? void 0 : t.value) == null ? void 0 : l.ownerDocument) ?? globalThis.document, s = async (a) => {
      if (!(t != null && t.value)) return;
      await Ie(), await Ie();
      const c = a.target;
      !t.value || !c || nu(t.value, c) || a.target && !r.value && zo(mp, e, { originalEvent: a });
    };
    o.addEventListener("focusin", s), i(() => o.removeEventListener("focusin", s));
  }), {
    onFocusCapture: () => {
      qe(n) && (r.value = !0);
    },
    onBlurCapture: () => {
      qe(n) && (r.value = !1);
    }
  };
}
var wp = /* @__PURE__ */ fe({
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
    const n = e, r = t, i = q(() => n.present && !n.exiting), { forwardRef: o, currentElement: s } = tt(), l = q(() => {
      var d;
      return ((d = s.value) == null ? void 0 : d.ownerDocument) ?? globalThis.document;
    }), a = q(() => [...ht.layersRoot].filter((d) => d.ownerDocument === l.value)), c = q(() => [...ht.layersWithOutsidePointerEventsDisabled].filter((d) => d.ownerDocument === l.value)), u = q(() => {
      let d = -1;
      return a.value.forEach((p, v) => {
        c.value.includes(p) && (d = v);
      }), !!s.value && a.value.indexOf(s.value) >= d;
    }), f = yp(async (d) => {
      const p = [...ht.branches].some((v) => v == null ? void 0 : v.contains(d.target));
      !i.value || p || (r("pointerDownOutside", d), r("interactOutside", d), await Ie(), d.defaultPrevented || r("dismiss"));
    }, s, () => i.value, () => u.value), h = bp((d) => f.runAfterTouchPress(() => {
      const p = [...ht.branches].some((v) => v == null ? void 0 : v.contains(d.target));
      !i.value || p || (r("focusOutside", d), r("interactOutside", d), d.defaultPrevented || r("dismiss"));
    }), s);
    return wr(s, "focus", h.onFocusCapture, { capture: !0 }), wr(s, "blur", h.onBlurCapture, { capture: !0 }), yd("Escape", (d) => {
      !i.value || !s.value || a.value.at(-1) !== s.value || (r("escapeKeyDown", d), d.defaultPrevented || (d.preventDefault(), r("dismiss")));
    }, { target: () => {
      var d;
      return ((d = l.value) == null ? void 0 : d.defaultView) ?? globalThis.window;
    } }), ue([
      s,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([d, p, v], b, w) => {
      if (!(!d || !v) && p) {
        const m = d.ownerDocument;
        ja(m, d), ht.layersWithOutsidePointerEventsDisabled.add(d), w(() => {
          ht.layersWithOutsidePointerEventsDisabled.delete(d), Ha(m, d);
        });
      }
    }, { immediate: !0 }), ue([s, i], ([d, p], v, b) => {
      !d || !p || (ht.layersRoot.add(d), b(() => {
        ht.layersRoot.delete(d);
      }));
    }, { immediate: !0 }), Lt((d) => {
      d(() => {
        s.value && (ht.layersRoot.delete(s.value), ht.layersWithOutsidePointerEventsDisabled.delete(s.value));
      });
    }), (d, p) => (N(), re(_(Re), {
      ref: _(o),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: Ln({ pointerEvents: c.value.length ? u.value ? "auto" : "none" : void 0 }),
      onPointerdownCapture: _(f).onPointerDownCapture
    }, {
      default: Y(() => [pe(d.$slots, "default")]),
      _: 3
    }, 8, [
      "as-child",
      "as",
      "style",
      "onPointerdownCapture"
    ]));
  }
}), xp = wp;
const _p = /* @__PURE__ */ ld(() => j([]));
function Cp() {
  const e = _p();
  return {
    add(t) {
      const n = e.value[0];
      t !== n && (n == null || n.pause()), e.value = il(e.value, t), e.value.unshift(t), t.resume();
    },
    remove(t) {
      var n;
      e.value = il(e.value, t), (n = e.value[0]) == null || n.resume();
    }
  };
}
function il(e, t) {
  const n = [...e], r = n.indexOf(t);
  return r !== -1 && n.splice(r, 1), n;
}
const ol = Symbol("FocusScopeNode");
var Sp = /* @__PURE__ */ fe({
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
    const n = e, r = t, { currentRef: i, currentElement: o } = tt(), s = j(null), l = Cp(), a = { parent: Yt(ol, void 0) };
    _i(ol, a), ue(o, (p) => {
      p && go.set(p, a);
    }, { immediate: !0 });
    let c;
    const u = /* @__PURE__ */ Nn({
      paused: !1,
      pause() {
        this.paused = !0, c == null || c();
      },
      resume() {
        this.paused = !1, c == null || c(), f();
      }
    });
    function f() {
      const p = o.value, v = s.value;
      if (!n.trapped || u.paused || !p || v === null) return;
      const b = Le();
      if (b && Gi(p, b)) {
        s.value = b;
        return;
      }
      p.contains(v) || vt(p);
    }
    Lt((p) => {
      var he, be;
      if (!ot) return;
      const v = o.value;
      if (!n.trapped) return;
      const b = (v == null ? void 0 : v.ownerDocument) ?? document, w = v ? v.getRootNode() : b;
      let m = [], g;
      function x() {
        m.forEach((z) => z.remove()), m = [];
      }
      function A() {
        const z = Le();
        u.paused || !v || m.length || (z == null ? void 0 : z.tagName) !== "IFRAME" || !Gi(v, z) || (s.value ?? (s.value = z), m = [oi("data-reka-focus-scope-guard"), oi("data-reka-focus-scope-guard")], v.before(m[0]), v.after(m[1]));
      }
      c = () => u.paused ? x() : A();
      function R() {
        clearTimeout(g), g = setTimeout(A, 0);
      }
      function I(z) {
        const we = z.target, oe = m.indexOf(we);
        if (x(), !(u.paused || !v))
          if (oe !== -1 && n.loop) {
            const [D, K] = rl(v);
            s.value = (oe === 0 ? K : D) ?? s.value, vt(s.value, { select: !0 });
          } else v.contains(we) ? s.value = we : vt(s.value, { select: !0 });
      }
      function $(z) {
        if (u.paused || !v) return;
        const we = z.relatedTarget;
        we !== null && (v.contains(we) || vt(s.value, { select: !0 }));
      }
      function O(z) {
        z.some((we) => we.removedNodes.length > 0) && f();
      }
      function W(z) {
        if (u.paused || !v) return;
        const we = z.composedPath()[0];
        Gi(v, we) || vt(s.value, { select: !0 });
      }
      w.addEventListener("focusin", I), w.addEventListener("focusout", $), w !== b && b.addEventListener("focusin", W), (he = b.defaultView) == null || he.addEventListener("blur", R), ((be = Le()) == null ? void 0 : be.tagName) === "IFRAME" && R();
      const ae = new MutationObserver(O);
      v && ae.observe(v, {
        childList: !0,
        subtree: !0
      }), p(() => {
        var z;
        w.removeEventListener("focusin", I), w.removeEventListener("focusout", $), w !== b && b.removeEventListener("focusin", W), (z = b.defaultView) == null || z.removeEventListener("blur", R), clearTimeout(g), c = void 0, x(), ae.disconnect();
      });
    });
    function h(p, v) {
      const b = new CustomEvent(Wi, tl), w = (m) => r("mountAutoFocus", m);
      p.addEventListener(Wi, w), p.dispatchEvent(b), p.removeEventListener(Wi, w), b.defaultPrevented || (cp(yo(p), { select: !0 }), Le() === v && vt(p));
    }
    Lt(async (p) => {
      const v = o.value;
      let b = !1;
      if (p(() => {
        b = !0;
      }), await Ie(), !v || b) return;
      n.present !== !1 && l.add(u);
      const w = Le();
      !v.contains(w) && n.present !== !1 && h(v, w), p(() => {
        const g = new CustomEvent(zi, tl), x = (A) => {
          r("unmountAutoFocus", A);
        };
        v.addEventListener(zi, x), a.focusLeftAtUnmount = nl(v), v.dispatchEvent(g), v.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          !g.defaultPrevented && !nl(v) && vt(w ?? document.body, { select: !0 }), v.removeEventListener(zi, x), l.remove(u), v.removeAttribute("data-focus-scope-unmounting"), a.focusLeftAtUnmount = void 0;
        }, 0);
      });
    }), ue(() => n.present, async (p, v) => {
      if (!ot) return;
      if (p === !1 && v === !0) {
        l.remove(u);
        return;
      }
      if (p !== !0 || v !== !1) return;
      l.add(u), await Ie();
      const b = o.value;
      if (!b) return;
      const w = Le();
      b.contains(w) || h(b, w);
    });
    function d(p) {
      if (!n.loop && !n.trapped || u.paused || p.defaultPrevented) return;
      const v = p.key === "Tab" && !p.altKey && !p.ctrlKey && !p.metaKey, b = Le();
      if (v && b) {
        const w = p.currentTarget, m = yo(w), [g, x] = rl(w, m);
        if (!(g && x))
          b === w && p.preventDefault();
        else {
          const R = p.shiftKey ? [...m].reverse() : m;
          wo(pp(R, b), w) || (p.preventDefault(), n.loop && vt(p.shiftKey ? x : g, { select: !0 }));
        }
      }
    }
    return (p, v) => (N(), re(_(Re), {
      ref_key: "currentRef",
      ref: i,
      tabindex: "-1",
      "as-child": e.asChild,
      as: e.as,
      onKeydown: d
    }, {
      default: Y(() => [pe(p.$slots, "default")]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), Ep = Sp, Op = /* @__PURE__ */ fe({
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
    const t = e, n = jn({}), r = q(() => {
      var o;
      return t.to ?? ((o = n.teleportTo) == null ? void 0 : o.value) ?? "body";
    }), i = /* @__PURE__ */ md();
    return Oi("portal", t, t), (o, s) => _(i) || e.forceMount ? (N(), re(Cc, {
      key: 0,
      to: r.value,
      disabled: e.disabled,
      defer: e.defer
    }, [pe(o.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : Ve("v-if", !0);
  }
}), Ap = Op;
const Ai = "data-reka-collection-item", ru = `[${Ai}]`, xo = "data-disabled";
function Tp(e) {
  return e.getAttribute(xo) !== "";
}
function Ip(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (n.nodeType === 1 && (n.hasAttribute(Ai) || n.querySelector(ru))) return !0;
  }
  return !1;
}
function Pp(e) {
  for (let t = 0; t < e.length; t++) if (e[t].nodeType === 1) return !0;
  return !1;
}
let sl, Dr = !1;
function Rp(e) {
  const t = typeof MutationObserver > "u" ? void 0 : MutationObserver;
  if (t !== sl && (sl = t, Dr = !1, t))
    try {
      const n = e.ownerDocument, r = n.createElement("div"), i = new t(() => {
      });
      i.observe(r, { childList: !0 }), r.appendChild(n.createElement("div"));
      const o = i.takeRecords();
      i.disconnect(), Dr = o.length === 1 && o[0].addedNodes.length === 1;
    } catch {
      Dr = !1;
    }
  return Dr ? t : void 0;
}
function Fp(e, t) {
  let n = null, r = [], i = null, o = !1, s = null, l, a = null;
  function c() {
    n = null, i = null, r = [];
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
  function f(v) {
    for (let b = 0; b < v.length; b++) {
      const w = v[b];
      if (w.type === "attributes") {
        if (w.attributeName === xo) {
          i = null;
          continue;
        }
      } else if (!Ip(w.addedNodes) && !Pp(w.removedNodes)) continue;
      c();
      return;
    }
  }
  function h(v) {
    const b = ce(e.value), w = v.querySelectorAll(ru), m = [];
    for (let g = 0; g < w.length; g++) b.has(w[g]) && m.push(w[g]);
    if (o = m.length === b.size, o) r = m;
    else {
      const g = new Set(m);
      r = [];
      for (const x of b.keys()) g.has(x) || r.push(x);
      for (let x = 0; x < m.length; x++) r.push(m[x]);
    }
    n = r.map((g) => /* @__PURE__ */ Nn(b.get(g))), i = null;
  }
  function d() {
    const v = [];
    for (let b = 0; b < r.length; b++) Tp(r[b]) && v.push(n[b]);
    return v;
  }
  function p(v = !1) {
    const b = t.value;
    if (!b)
      return a && u(), [];
    const w = e.value.size, m = Rp(b);
    if (!m) {
      a && u(), h(b);
      const g = v ? n : d();
      return c(), g;
    }
    if (a !== b || l !== m)
      u(), l !== m && (s = new m(f), l = m), s.observe(b, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: [Ai, xo]
      }), a = b;
    else {
      const g = s.takeRecords();
      g.length && f(g);
    }
    return (!n || n.length !== w) && h(b), v ? n.slice() : o ? (i ?? (i = d())).slice() : d();
  }
  return {
    getItems: p,
    invalidate: c,
    reset: u
  };
}
function iu() {
  const e = j(/* @__PURE__ */ new Map()), t = j(), n = Fp(e, t), r = (c, u = !1) => {
    if (!t.value) return;
    const f = e.value.get(c);
    return f && (u || f.ref.dataset.disabled !== "") ? f : void 0;
  }, i = /* @__PURE__ */ fe({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(c, { slots: u, attrs: f }) {
      const { primitiveElement: h, currentElement: d } = nn();
      return ue(d, () => {
        t.value = d.value, n.reset();
      }), Dt(() => {
        t.value === d.value && (t.value = void 0, n.reset());
      }), () => br(Xs, {
        ref: h,
        ...f
      }, u);
    }
  });
  function o(c, u) {
    let f;
    function h() {
      f && (e.value.delete(f), n.invalidate(), f = void 0);
    }
    function d() {
      const p = c.value ?? void 0;
      p !== f && (h(), p && (f = ro(p), e.value.set(f, {
        ref: p,
        get value() {
          return u();
        }
      }), n.invalidate()));
    }
    Be(d), pn(d), Dt(h);
  }
  const s = /* @__PURE__ */ fe({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(c, { slots: u, attrs: f }) {
      const { primitiveElement: h, currentElement: d } = nn();
      return Lt((p) => {
        if (d.value) {
          const v = ro(d.value);
          e.value.set(v, {
            ref: d.value,
            value: c.value
          }), n.invalidate(), p(() => {
            e.value.delete(v), n.invalidate();
          });
        }
      }), () => br(Xs, {
        ...f,
        [Ai]: "",
        ref: h
      }, u);
    }
  }), l = q(() => Array.from(e.value.values())), a = q(() => e.value.size);
  return {
    collectionRef: t,
    itemMap: e,
    order: n,
    registerItem: o,
    api: {
      getItems: n.getItems,
      getItem: r,
      reactiveItems: l,
      itemMapSize: a,
      CollectionSlot: i,
      CollectionItem: s
    }
  };
}
function kp(e) {
  return Yt(`${e}CollectionProvider`) ?? iu();
}
function es(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, r = `${t}CollectionProvider`;
  let i;
  if (n) {
    i = iu(), _i(r, i);
    const { order: f } = i;
    Er(f.reset);
  } else i = kp(t);
  const { getItems: o, getItem: s, reactiveItems: l, itemMapSize: a, CollectionSlot: c, CollectionItem: u } = i.api;
  return {
    getItems: o,
    getItem: s,
    reactiveItems: l,
    itemMapSize: a,
    CollectionSlot: c,
    CollectionItem: u
  };
}
const ll = /* @__PURE__ */ new Set();
var ou = class {
  constructor(e, t) {
    ct(this, "strong");
    ct(this, "weak");
    /** The raw current key (single) or key set (multiple). */
    ct(this, "current");
    /** Tracked by readers that hold no cell. */
    ct(this, "currentRef");
    ct(this, "activeRef");
    /** Watches the source on first use (see `createKeyedSelector`). */
    ct(this, "pending");
    /** `true` while `update` runs, and the source a call made meanwhile asked for. */
    ct(this, "updating", !1);
    ct(this, "queued");
    this.multiple = e, arguments.length > 1 && this.start(t);
  }
  start(e) {
    this.current = e, this.currentRef = yt(e), this.activeRef = yt(this.isActive(e));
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
      ref: yt(this.matches(this.current, e)),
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
      const n = t ?? ll, r = e ?? ll;
      for (const i of n) r.has(i) || this.flip(i, !1);
      for (const i of r) n.has(i) || this.flip(i, !0);
    } else t !== e && (this.flip(t, !1), this.flip(e, this.matches(e, e)));
    this.currentRef.value = e, this.activeRef.value = this.isActive(e);
  }
};
function Mp(e) {
  return su(new ou(!1), e);
}
function su(e, t, n) {
  const r = Bn();
  return e.pending = () => {
    let i = !1;
    const o = () => ue(t, (s) => {
      if (!i) {
        i = !0, e.start(s);
        return;
      }
      e.update(s), n == null || n(e.current);
    }, {
      flush: "sync",
      immediate: !0
    });
    r ? r.run(o) : o();
  }, e;
}
var lu = class {
  constructor(e) {
    ct(this, "key");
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
function qp(e, t) {
  const n = new lu(e);
  return Bn() && Er(() => n.release()), () => n.key == null && !e.active ? !1 : n.read(t() ?? null);
}
var $p = /* @__PURE__ */ fe({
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
    function n(r) {
      const { name: i } = r;
      return (t.feature === "fully-hidden" || String(r["aria-hidden"]) === "true") && typeof i == "string" && i ? i : void 0;
    }
    return (r, i) => (N(), re(_(Re), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": n(r.$attrs),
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
      default: Y(() => [pe(r.$slots, "default")]),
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
}), Dp = $p, Lp = /* @__PURE__ */ fe({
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
    const t = e, { primitiveElement: n, currentElement: r } = nn(), i = q(() => t.checked ?? t.value);
    return ue(i, (o, s) => {
      if (!r.value) return;
      const l = r.value, a = window.HTMLInputElement.prototype, c = t.checked === void 0 ? "value" : "checked", f = Object.getOwnPropertyDescriptor(a, c).set;
      if (f && o !== s) {
        const h = new Event("input", { bubbles: !0 }), d = new Event("change", { bubbles: !0 });
        f.call(l, o ?? ""), l.dispatchEvent(h), l.dispatchEvent(d);
      }
    }, { flush: "post" }), (o, s) => (N(), re(Dp, Ee({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...o.$attrs
    }, { as: "input" }), null, 16));
  }
}), al = Lp, Bp = /* @__PURE__ */ fe({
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
    const t = e, n = q(() => typeof t.value == "object" && Array.isArray(t.value) && t.value.length === 0 && t.required), r = q(() => typeof t.value == "string" || typeof t.value == "number" || typeof t.value == "boolean" || t.value === null || t.value === void 0 ? [{
      name: t.name,
      value: t.value
    }] : typeof t.value == "object" && Array.isArray(t.value) ? t.value.flatMap((i, o) => i !== null && typeof i == "object" ? Object.entries(i).map(([s, l]) => ({
      name: `${t.name}[${o}][${s}]`,
      value: l
    })) : {
      name: `${t.name}[${o}]`,
      value: i
    }) : t.value !== null && typeof t.value == "object" && !Array.isArray(t.value) ? Object.entries(t.value).map(([i, o]) => ({
      name: `${t.name}[${i}]`,
      value: o
    })) : []);
    return (i, o) => n.value ? (N(), re(al, Ee({ key: e.name }, {
      ...t,
      ...i.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (N(!0), le(Me, { key: 1 }, ar(r.value, (s) => (N(), re(al, Ee({ key: s.name }, { ref_for: !0 }, {
      ...t,
      ...i.$attrs
    }, {
      name: s.name,
      value: s.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), au = Bp;
function Ur(e, t, n) {
  return e === void 0 ? !1 : Array.isArray(e) ? e.some((r) => Sn(r, t, n)) : Sn(e, t, n);
}
function Sn(e, t, n) {
  return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? (e == null ? void 0 : e[n]) === (t == null ? void 0 : t[n]) : Xt(e, t);
}
const Np = /* @__PURE__ */ new Set([
  "[object Object]",
  "[object Array]",
  "[object Map]",
  "[object Set]"
]);
function Kr(e, t, n) {
  if (e === null || typeof e != "object" || t.has(e)) return !0;
  const r = Object.prototype.toString.call(e);
  if (!Np.has(r) || n && !Gt(e)) return !1;
  if (t.add(e), r === "[object Map]") {
    for (const [o, s] of e) if (!Kr(o, t, n) || !Kr(s, t, n)) return !1;
    return !0;
  }
  const i = r === "[object Object]" ? Object.values(e) : e;
  for (const o of i) if (!Kr(o, t, n)) return !1;
  return !0;
}
function ul(e, t, n) {
  if (e === void 0) return null;
  if (typeof t != "function") {
    if (typeof t == "string") {
      if (typeof e == "string") return n ? `s:${e}` : void 0;
      if (n && e !== null && typeof e == "object" && !Gt(e)) return;
      const r = e == null ? void 0 : e[t];
      switch (typeof r) {
        case "undefined":
          return "k:u";
        case "string":
          return `k:s:${r}`;
        case "boolean":
          return `k:b:${r}`;
        case "bigint":
          return `k:i:${r}`;
        case "number":
          return Number.isNaN(r) ? void 0 : `k:d:${r}`;
        default:
          return r === null ? "k:n" : void 0;
      }
    }
    if (typeof e == "string") return `s:${e}`;
    try {
      return Kr(e, /* @__PURE__ */ new Set(), n) ? `h:${po(e)}` : void 0;
    } catch {
      return;
    }
  }
}
var Vp = class {
  constructor(e, t) {
    ct(this, "selector");
    /** `false` while the model holds a value without an exact key. */
    ct(this, "keyed");
    if (this.model = e, this.by = t, typeof t == "function" || !ot) return;
    const n = this.selector = new ou(!0);
    su(n, () => this.modelKeys(), (i) => {
      this.keyed.value = i !== null;
    });
    const r = n.pending;
    n.pending = () => {
      r(), this.keyed = yt(n.current !== null);
    };
  }
  /** The model's keys, or `null` when one of its values has no exact key. */
  modelKeys() {
    const e = this.model(), t = /* @__PURE__ */ new Set();
    for (const n of Array.isArray(e) ? e : [e]) {
      const r = ul(n, this.by, !0);
      if (r === void 0) return null;
      r !== null && t.add(r);
    }
    return t;
  }
  /** A reader's hold for `isSelected`; `release()` it when the reader unmounts. */
  createHold() {
    return this.selector && new lu(this.selector);
  }
  /** Tracked: whether `value` is (part of) the selection, matched with `by`. */
  isSelected(e, t) {
    const n = this.selector;
    if (!n) return Ur(this.model(), e, this.by);
    if (n.init(), !this.keyed.value)
      return t == null || t.release(), Ur(this.model(), e, this.by);
    if ((t == null ? void 0 : t.key) == null && !n.active) return !1;
    const r = ul(e, this.by, !1);
    return r === null ? (t == null || t.release(), !1) : r === void 0 ? (t == null || t.release(), Ur(this.model(), e, this.by)) : t ? t.read(r) : n.is(r);
  }
};
const jp = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function Hp(e, t) {
  return t !== "rtl" ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
function Up(e, t, n) {
  const r = Hp(e.key, n);
  if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(r)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(r)))
    return jp[r];
}
const [Ti, Kp] = /* @__PURE__ */ st("ListboxRoot"), [Wp, uu] = /* @__PURE__ */ st("ListboxHighlightScroll");
var zp = /* @__PURE__ */ fe({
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
    const r = e, i = n, { multiple: o, max: s, highlightOnHover: l, loop: a, orientation: c, disabled: u, selectionBehavior: f, dir: h } = Or(r), { getItems: d, getItem: p } = es({ isProvider: !0 }), { handleTypeaheadSearch: v } = sp(), { primitiveElement: b, currentElement: w } = nn(), m = Wd(), g = Jo(h), x = Wp(null);
    uu({
      suppressHighlightScroll: j(!1),
      onHighlightScrollRequest: () => {
      }
    });
    const A = Wa(w), R = j(), I = j(!1), $ = j(!0), O = /* @__PURE__ */ kn(r, "modelValue", i, {
      defaultValue: r.defaultValue ?? (o.value ? [] : void 0),
      passive: r.modelValue === void 0,
      deep: !0
    }), W = new Vp(() => O.value, r.by), ae = tu({ modelValue: () => O.value });
    function he(E) {
      return !o.value || !s.value || E.length <= s.value ? !1 : (i("invalid", E[s.value]), !0);
    }
    function be(E) {
      if (r.multiple) {
        const M = Array.isArray(O.value) ? [...O.value] : [], L = M.findIndex((G) => Sn(G, E, r.by));
        if (r.selectionBehavior === "toggle" && L === -1 && he([...M, E])) return !1;
        I.value = !0, r.selectionBehavior === "toggle" ? (L === -1 ? M.push(E) : M.splice(L, 1), O.value = M) : (O.value = [E], R.value = E);
      } else
        I.value = !0, r.selectionBehavior === "toggle" && Sn(O.value, E, r.by) ? O.value = void 0 : O.value = E;
      return setTimeout(() => {
        I.value = !1;
      }, 1), !0;
    }
    const z = j(null), we = Mp(() => z.value), oe = j(null), D = j(!1), K = j(!1);
    let de = 0, X;
    const ge = /* @__PURE__ */ Hr(), xe = /* @__PURE__ */ Hr(), at = /* @__PURE__ */ Hr();
    function lt() {
      return d().map((E) => E.ref);
    }
    function Ce(E, M = !0, L) {
      if (!E) return;
      z.value = E;
      const G = (x == null ? void 0 : x.suppressHighlightScroll.value) ?? !1;
      (L ?? $.value) && (G ? z.value.focus({ preventScroll: !0 }) : z.value.focus()), G ? x == null || x.onHighlightScrollRequest(M ? () => {
        const ve = z.value;
        ve != null && ve.isConnected && ve.scrollIntoView({ block: "nearest" });
      } : void 0) : M && z.value.scrollIntoView({ block: "nearest" });
      const ie = p(E);
      i("highlight", ie);
    }
    function Ne() {
      de++, X = void 0;
    }
    function se(E) {
      var Kn;
      if (de !== E) return;
      const M = X;
      if (!M || M.token !== E) return;
      X = void 0;
      const L = w.value, G = Le(), ie = !G || G === document.body || G === document.documentElement, ve = !!M.activeElement && M.selectedElement.contains(M.activeElement);
      if (D.value || u.value || !$.value || !(L != null && L.isConnected) || !ie || !ve || M.selectedElement.isConnected || z.value && z.value !== M.selectedElement) return;
      const Te = d(), De = M.candidates.findIndex((Ut) => Ut.ref === M.selectedElement);
      if (De === -1) return;
      (oe.value === M.selectedElement || !((Kn = oe.value) != null && Kn.isConnected)) && (oe.value = null);
      const ut = (Ut) => {
        const sn = Te.find((Ou) => Sn(Ou.value, Ut.value, r.by));
        return sn != null && sn.ref.isConnected ? sn : void 0;
      }, Fe = [...M.candidates.slice(De + 1), ...M.candidates.slice(0, De).reverse()];
      let nt;
      for (const Ut of Fe) {
        const sn = ut(Ut);
        if (sn) {
          nt = sn;
          break;
        }
      }
      nt && Ce(nt.ref);
    }
    function Ae(E, M) {
      const L = ++de;
      X = void 0;
      const G = Le(), ie = !!G && E.contains(G), ve = ie && !D.value && !u.value && $.value && (E != null && E.isConnected) ? d(!0) : [], Te = ie && ve.some((ut) => ut.ref === E) ? {
        token: L,
        selectedElement: E,
        candidates: ve.map((ut) => ({
          ref: ut.ref,
          value: ut.value
        })),
        activeElement: G
      } : void 0;
      if (!M()) {
        de === L && (X = void 0, Ce(E));
        return;
      }
      if (de !== L) return;
      const De = Le() !== G;
      De || Ce(E), Te && !De && de === L && (X = Te, Ie(() => se(L)));
    }
    function Oe(E, M = {}) {
      const L = M.focus === !1 ? !1 : void 0;
      if (D.value) at.trigger({
        value: E,
        focus: L
      });
      else {
        const G = d().find((ie) => Sn(ie.value, E, r.by));
        G && Ce(G.ref, !0, L);
      }
    }
    function xt(E) {
      if (z.value && z.value.isConnected) {
        if (E.ctrlKey || E.metaKey || E.altKey) return;
        E.preventDefault(), E.stopPropagation(), K.value || z.value.click();
      }
    }
    function wn(E) {
      if ($.value) {
        if (I.value = !0, D.value) xe.trigger(E);
        else {
          const M = E.altKey || E.ctrlKey || E.metaKey;
          if (M && E.key === "a" && o.value) {
            const L = d(), G = L.map((ve) => ve.value);
            E.preventDefault(), he(G) || (O.value = [...G]);
            const ie = L.at(-1);
            ie && Ce(ie.ref);
          } else if (!M && E.key.length === 1) {
            const L = v(E.key, d());
            L && Ce(L);
          }
        }
        setTimeout(() => {
          I.value = !1;
        }, 1);
      }
    }
    function y() {
      K.value = !0;
    }
    function C() {
      Ie(() => {
        K.value = !1;
      });
    }
    function S() {
      Ie(() => {
        const E = new KeyboardEvent("keydown", { key: "PageUp" });
        V(E);
      });
    }
    function F(E) {
      Ne();
      const M = z.value;
      M != null && M.isConnected && (oe.value = M), z.value = null, i("leave", E);
    }
    async function T(E) {
      const M = E.relatedTarget || E.target;
      await Ie();
      const L = w.value;
      z.value && L && !L.contains(M) && !L.contains(Le()) && F(E);
    }
    function P(E) {
      var L, G;
      Ne();
      const M = new CustomEvent("listbox.entryFocus", {
        bubbles: !1,
        cancelable: !0
      });
      if ((L = E.currentTarget) == null || L.dispatchEvent(M), i("entryFocus", M), !M.defaultPrevented)
        if (oe.value) Ce(oe.value);
        else {
          const ie = (G = lt()) == null ? void 0 : G[0];
          Ce(ie);
        }
    }
    function H(E) {
      const M = d(!0).map((ve) => ve.ref), L = E === "next" ? M.at(-1) : M[0];
      if (!L) return !1;
      const G = Number(L.getAttribute("aria-posinset")), ie = Number(L.getAttribute("aria-setsize"));
      return E === "next" ? G === ie : G === 1;
    }
    function V(E) {
      const M = Up(E, c.value, g.value);
      if (!M) return;
      let L = lt();
      if (z.value) {
        if (M === "last") L.reverse();
        else if (M === "prev" || M === "next") {
          M === "prev" && L.reverse();
          const G = L.indexOf(z.value), ie = a.value && G === L.length - 1;
          if (ie && D.value) {
            if (H(M)) {
              const ve = M === "next" ? m.HOME : m.END;
              return xe.trigger(new KeyboardEvent("keydown", {
                key: ve,
                shiftKey: E.shiftKey
              }));
            }
            L = [];
          } else L = ie ? L.slice(0, 1) : L.slice(G + 1);
        }
        B(E, L[0]);
      }
      if (L.length) {
        const G = !z.value && M === "prev" ? L.length - 1 : 0;
        Ce(L[G]);
      }
      if (D.value) return xe.trigger(E);
    }
    function B(E, M) {
      var G, ie, ve;
      if (!(D.value || r.selectionBehavior !== "replace" || !o.value || !Array.isArray(O.value) || (E.altKey || E.ctrlKey || E.metaKey) && !E.shiftKey) && E.shiftKey) {
        const Te = d().filter((Fe) => Fe.ref.dataset.disabled !== "");
        let De = (G = Te.find((Fe) => Fe.ref === M)) == null ? void 0 : G.value;
        if (E.key === m.END ? De = (ie = Te.at(-1)) == null ? void 0 : ie.value : E.key === m.HOME && (De = (ve = Te[0]) == null ? void 0 : ve.value), De === void 0 || R.value === void 0) return;
        const ut = td(Te.map((Fe) => Fe.value), R.value, De);
        he(ut) || (O.value = ut);
      }
    }
    function k(E, M = !0) {
      return Q(E, M, !1);
    }
    async function Q(E, M, L, G) {
      if (ot && (await Ie(), !(G != null && G())))
        if (D.value) ge.trigger({
          event: E,
          scroll: M,
          keepFocus: L,
          isStale: G
        });
        else {
          const ie = lt(), ve = ie.find((De) => De.dataset.state === "checked"), Te = M ? void 0 : !1;
          ve ? Ce(ve, M, Te) : ie.length && Ce(ie[0], M, Te);
        }
    }
    let U = !1, J = 0;
    ue(O, () => {
      var E;
      if (!I.value) {
        const M = U;
        U = !0;
        const L = M && !!r.keepFocusOnValueChange && !((E = w.value) != null && E.contains(Le())), G = r.keepFocusOnValueChange ? ++J : void 0, ie = G === void 0 ? void 0 : () => G !== J;
        Ie(() => {
          ie != null && ie() || Q(void 0, M && !L, L, ie);
        });
      }
    }, {
      immediate: !0,
      deep: !0
    }), t({
      highlightedElement: z,
      highlightItem: Oe,
      highlightFirstItem: S,
      highlightSelected: k,
      getItems: d
    });
    const ee = Kp({
      modelValue: O,
      onValueChange: be,
      onSelection: Ae,
      multiple: o,
      max: s,
      exceedsMax: he,
      orientation: c,
      dir: g,
      disabled: u,
      highlightOnHover: l,
      loop: a,
      highlightedElement: z,
      highlight: we,
      selection: W,
      isVirtual: D,
      virtualFocusHook: ge,
      virtualKeydownHook: xe,
      virtualHighlightHook: at,
      by: r.by,
      firstValue: R,
      selectionBehavior: f,
      focusable: $,
      onLeave: F,
      onEnter: P,
      changeHighlight: Ce,
      onKeydownEnter: xt,
      onKeydownNavigation: V,
      onKeydownTypeAhead: wn,
      onCompositionStart: y,
      onCompositionEnd: C,
      highlightFirstItem: S
    });
    return Oi("listbox", ee, r, w), (E, M) => (N(), re(_(Re), {
      ref_key: "primitiveElement",
      ref: b,
      as: e.as,
      "as-child": e.asChild,
      dir: _(g),
      "data-disabled": _(u) ? "" : void 0,
      onPointerleave: F,
      onFocusout: T
    }, {
      default: Y(() => [pe(E.$slots, "default", Sr(Vn(_(ae)()))), _(A) && e.name ? (N(), re(_(au), {
        key: 0,
        name: e.name,
        value: _(O),
        disabled: _(u),
        required: e.required
      }, null, 8, [
        "name",
        "value",
        "disabled",
        "required"
      ])) : Ve("v-if", !0)]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "dir",
      "data-disabled"
    ]));
  }
}), Gp = zp, Yp = /* @__PURE__ */ fe({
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
    const { CollectionSlot: t } = es(), n = Ti(), r = Va(!1, 10), i = q(() => n.focusable.value && !n.highlightedElement.value ? "0" : "-1");
    return (o, s) => (N(), re(_(t), null, {
      default: Y(() => [te(_(Re), {
        role: "listbox",
        as: e.as,
        "as-child": e.asChild,
        tabindex: i.value,
        "aria-orientation": _(n).orientation.value,
        "aria-multiselectable": !!_(n).multiple.value,
        "data-orientation": _(n).orientation.value,
        onMousedown: s[0] || (s[0] = Bt((l) => r.value = !0, ["left"])),
        onFocus: s[1] || (s[1] = (l) => {
          _(r) || _(n).onEnter(l);
        }),
        onKeydown: [
          s[2] || (s[2] = Nt((l) => {
            _(n).orientation.value === "vertical" && (l.key === "ArrowLeft" || l.key === "ArrowRight") || _(n).orientation.value === "horizontal" && (l.key === "ArrowUp" || l.key === "ArrowDown") || (l.preventDefault(), _(n).focusable.value && _(n).onKeydownNavigation(l));
          }, [
            "down",
            "up",
            "left",
            "right",
            "home",
            "end"
          ])),
          Nt(_(n).onKeydownEnter, ["enter"]),
          _(n).onKeydownTypeAhead
        ]
      }, {
        default: Y(() => [pe(o.$slots, "default")]),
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
}), Xp = Yp, Jp = /* @__PURE__ */ fe({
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
    const n = e, i = /* @__PURE__ */ kn(n, "modelValue", t, {
      defaultValue: "",
      passive: n.modelValue === void 0
    }), o = Ti(), { primitiveElement: s, currentElement: l } = nn(), a = q(() => n.disabled || o.disabled.value || !1), c = j();
    Sa(() => {
      var g;
      return c.value = (g = o.highlightedElement.value) == null ? void 0 : g.id;
    }), Be(() => {
      o.focusable.value = !1, setTimeout(() => {
        var g;
        n.autoFocus && ((g = l.value) == null || g.focus());
      }, 1);
    }), rn(() => {
      o.focusable.value = !0;
    });
    const { isComposing: u, shouldDeferInput: f, handleCompositionStart: h, handleCompositionUpdate: d, handleCompositionEnd: p } = Ka((g) => {
      i.value = g.target.value, o.onCompositionEnd(), o.highlightFirstItem();
    });
    function v() {
      o.onCompositionStart(), h();
    }
    function b(g) {
      f.value || (i.value = g.target.value, o.highlightFirstItem());
    }
    function w(g) {
      u.value || (g.preventDefault(), o.onKeydownNavigation(g));
    }
    function m(g) {
      u.value || o.onKeydownEnter(g);
    }
    return (g, x) => (N(), re(_(Re), {
      ref_key: "primitiveElement",
      ref: s,
      as: e.as,
      "as-child": e.asChild,
      value: _(i),
      disabled: a.value ? "" : void 0,
      "data-disabled": a.value ? "" : void 0,
      "aria-disabled": a.value ?? void 0,
      "aria-activedescendant": c.value,
      type: "text",
      onKeydown: [Nt(w, [
        "down",
        "up",
        "home",
        "end"
      ]), Nt(m, ["enter"])],
      onInput: b,
      onCompositionstart: v,
      onCompositionupdate: _(d),
      onCompositionend: _(p)
    }, {
      default: Y(() => [pe(g.$slots, "default", { modelValue: _(i) })]),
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
}), Zp = Jp;
const [Wm, Qp] = /* @__PURE__ */ st("ListboxGroup");
var eh = /* @__PURE__ */ fe({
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
    const t = e, n = Qp({ id: yn(void 0, "reka-listbox-group") });
    return (r, i) => (N(), re(_(Re), Ee({ role: "group" }, t, { "aria-labelledby": _(n).id }), {
      default: Y(() => [pe(r.$slots, "default")]),
      _: 3
    }, 16, ["aria-labelledby"]));
  }
}), th = eh;
const nh = "listbox.select", [rh, ih] = /* @__PURE__ */ st("ListboxItem");
var oh = /* @__PURE__ */ fe({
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
    const n = e, r = t, i = yn(void 0, "reka-listbox-item"), { CollectionItem: o } = es(), { forwardRef: s, currentElement: l } = tt(), a = Ti();
    Xa(a, n, l);
    const c = q(a.highlight ? qp(a.highlight, () => l.value) : () => l.value != null && l.value === a.highlightedElement.value), u = a.selection, f = u == null ? void 0 : u.createHold();
    f && Er(() => f.release());
    const h = q(() => u ? u.isSelected(n.value, f) : Ur(a.modelValue.value, n.value, a.by)), d = q(() => a.disabled.value || n.disabled);
    Dt(() => {
      !a.isVirtual.value && a.highlightedElement.value === l.value && (a.highlightedElement.value = null);
    });
    async function p(b) {
      if (r("select", b), b != null && b.defaultPrevented) return;
      const w = l.value;
      w && !d.value && b && a.onSelection(w, () => a.onValueChange(n.value));
    }
    function v(b) {
      const w = {
        originalEvent: b,
        value: n.value
      };
      zo(nh, p, w);
    }
    return ih({ isSelected: h }), (b, w) => (N(), re(_(o), { value: e.value }, {
      default: Y(() => [Ko([
        c.value,
        h.value,
        d.value,
        _(a).focusable.value,
        ...Object.entries(b.$attrs).flat()
      ], () => te(_(Re), Ee({ id: _(i) }, b.$attrs, {
        ref: _(s),
        role: "option",
        tabindex: _(a).focusable.value ? c.value ? "0" : "-1" : -1,
        "aria-selected": h.value,
        "aria-disabled": d.value || void 0,
        as: e.as,
        "as-child": e.asChild,
        disabled: d.value ? "" : void 0,
        "data-disabled": d.value ? "" : void 0,
        "data-highlighted": c.value ? "" : void 0,
        "data-state": h.value ? "checked" : "unchecked",
        onClick: v,
        onKeydown: Nt(Bt(v, ["prevent"]), ["space"]),
        onPointermove: w[0] || (w[0] = () => {
          _(a).highlightedElement.value !== _(l) && _(a).highlightOnHover.value && _(a).changeHighlight(_(l), !1, !1);
        })
      }), {
        default: Y(() => [pe(b.$slots, "default", { selected: h.value })]),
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
      ]), w, 1)]),
      _: 3
    }, 8, ["value"]));
  }
}), sh = oh, lh = /* @__PURE__ */ fe({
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
    const { forwardRef: t } = tt(), n = rh();
    return (r, i) => (N(), re(_(Zo), { present: e.forceMount || _(n).isSelected.value }, {
      default: Y(() => [te(_(Re), {
        ref: _(t),
        "aria-hidden": "true",
        "data-state": _(n).isSelected.value ? "checked" : "unchecked",
        as: e.as,
        "as-child": e.asChild
      }, {
        default: Y(() => [pe(r.$slots, "default")]),
        _: 3
      }, 8, [
        "data-state",
        "as",
        "as-child"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), ah = lh;
const cu = /* @__PURE__ */ st("PopperRoot"), cl = /* @__PURE__ */ new Map();
function fu(e) {
  let t = cl.get(e);
  return t || (t = /* @__PURE__ */ st(`PopperRoot (${e})`), cl.set(e, t)), t;
}
function du(e) {
  return (e ? fu(e) : cu)[0]();
}
function uh(e, t) {
  cu[1](e), t && fu(t)[1](e);
}
var ch = /* @__PURE__ */ fe({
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
    const t = e, { forwardRef: n, currentElement: r } = tt(), i = du(t.scope);
    return Ca(() => {
      i.onAnchorChange(t.reference ?? r.value);
    }), (o, s) => (N(), re(_(Re), {
      ref: _(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: Y(() => [pe(o.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), fh = ch;
const [zm, dh] = /* @__PURE__ */ st("PopperContent");
function ph(e) {
  return e !== null;
}
function hh(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var w, m, g;
      const { placement: n, rects: r, middlewareData: i } = t, s = ((w = i.arrow) == null ? void 0 : w.centerOffset) !== 0, l = s ? 0 : e.arrowWidth, a = s ? 0 : e.arrowHeight, [c, u] = _o(n), f = {
        start: e.dir === "rtl" ? "100%" : "0%",
        center: "50%",
        end: e.dir === "rtl" ? "0%" : "100%"
      }[u], h = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[u], d = (((m = i.arrow) == null ? void 0 : m.x) ?? 0) + l / 2, p = (((g = i.arrow) == null ? void 0 : g.y) ?? 0) + a / 2;
      let v = "", b = "";
      return c === "bottom" ? (v = s ? f : `${d}px`, b = `${-a}px`) : c === "top" ? (v = s ? f : `${d}px`, b = `${r.floating.height + a}px`) : c === "right" ? (v = `${-a}px`, b = s ? h : `${p}px`) : c === "left" && (v = `${r.floating.width + a}px`, b = s ? h : `${p}px`), { data: {
        x: v,
        y: b
      } };
    }
  };
}
function _o(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const vh = ["top", "right", "bottom", "left"], vn = Math.min, Jt = Math.max, si = Math.round, Lr = Math.floor, Zt = (e) => ({
  x: e,
  y: e
}), mh = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function ts(e, t, n) {
  return Jt(e, vn(t, n));
}
function Vt(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function mn(e) {
  return e.split("-")[0];
}
function Hn(e) {
  return e.split("-")[1];
}
function ns(e) {
  return e === "x" ? "y" : "x";
}
function li(e) {
  return e === "y" ? "height" : "width";
}
function mt(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function rs(e) {
  return ns(mt(e));
}
function gh(e, t, n) {
  n === void 0 && (n = !1);
  const r = Hn(e), i = rs(e), o = li(i);
  let s = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
  return t.reference[o] > t.floating[o] && (s = ai(s)), [s, ai(s)];
}
function yh(e) {
  const t = ai(e);
  return [Co(e), t, Co(t)];
}
function Co(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function bh(e, t, n) {
  return mt(e) === "y" ? t !== !!n ? ["left", "right"] : ["right", "left"] : t ? ["top", "bottom"] : ["bottom", "top"];
}
function wh(e, t, n, r) {
  const i = Hn(e);
  let o = bh(e, n === "start", r);
  return i && (o = o.map((s) => s + "-" + i), t && (o = o.concat(o.map(Co)))), o;
}
function ai(e) {
  const t = mn(e);
  return mh[t] + e.slice(t.length);
}
function xh(e) {
  var t, n, r, i;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (r = e.bottom) != null ? r : 0,
    left: (i = e.left) != null ? i : 0
  };
}
function pu(e) {
  return typeof e != "number" ? xh(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function ui(e) {
  const {
    x: t,
    y: n,
    width: r,
    height: i
  } = e;
  return {
    width: r,
    height: i,
    top: n,
    left: t,
    right: t + r,
    bottom: n + i,
    x: t,
    y: n
  };
}
function fl(e, t, n) {
  let {
    reference: r,
    floating: i
  } = e;
  const o = mt(t), s = rs(t), l = li(o), a = li(s), c = mn(t), u = Hn(t), f = r[a] / 2 - i[a] / 2;
  return {
    [o]: c === "top" || c === "left" ? r[o] - i[l] : r[o] + r[l],
    [s]: r[s] + r[a] / 2 - i[a] / 2 + (u ? f * (u === "end" ? 1 : -1) * (n && o === "y" ? -1 : 1) : 0)
  };
}
async function _h(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: r,
    y: i,
    platform: o,
    rects: s,
    elements: l,
    strategy: a
  } = e, {
    boundary: c = "clippingAncestors",
    rootBoundary: u = "viewport",
    elementContext: f = "floating",
    altBoundary: h = !1,
    padding: d = 0
  } = Vt(t, e), p = pu(d), b = l[h ? f === "floating" ? "reference" : "floating" : f], w = ui(await o.getClippingRect({
    element: (n = await (o.isElement == null ? void 0 : o.isElement(b))) == null || n ? b : b.contextElement || await (o.getDocumentElement == null ? void 0 : o.getDocumentElement(l.floating)),
    boundary: c,
    rootBoundary: u,
    strategy: a
  })), m = f === "floating" ? {
    x: r,
    y: i,
    width: s.floating.width,
    height: s.floating.height
  } : s.reference, g = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l.floating)), x = ui(o.convertOffsetParentRelativeRectToViewportRelativeRect ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: l,
    rect: m,
    offsetParent: g,
    strategy: a
  }) : m), A = m.width ? x.width / m.width : 0, R = m.height ? x.height / m.height : 0, I = await (o.isElement == null ? void 0 : o.isElement(g)) && await (o.getScale == null ? void 0 : o.getScale(g)) || {
    x: A || R || 1,
    y: R || A || 1
  };
  return {
    top: (w.top - x.top + p.top) / I.y,
    bottom: (x.bottom - w.bottom + p.bottom) / I.y,
    left: (w.left - x.left + p.left) / I.x,
    right: (x.right - w.right + p.right) / I.x
  };
}
const Ch = 50, Sh = async (e, t, n) => {
  const {
    placement: r = "bottom",
    strategy: i = "absolute",
    middleware: o = [],
    platform: s
  } = n, l = s.detectOverflow ? s : {
    ...s,
    detectOverflow: _h
  }, a = await (s.isRTL == null ? void 0 : s.isRTL(t));
  let c = await s.getElementRects({
    reference: e,
    floating: t,
    strategy: i
  }), {
    x: u,
    y: f
  } = fl(c, r, a), h = r, d = 0;
  const p = {};
  for (let v = 0; v < o.length; v++) {
    const b = o[v];
    if (!b)
      continue;
    const {
      name: w,
      fn: m
    } = b, {
      x: g,
      y: x,
      data: A,
      reset: R
    } = await m({
      x: u,
      y: f,
      initialPlacement: r,
      placement: h,
      strategy: i,
      middlewareData: p,
      rects: c,
      platform: l,
      elements: {
        reference: e,
        floating: t
      }
    });
    u = g ?? u, f = x ?? f, p[w] = {
      ...p[w],
      ...A
    }, R && d < Ch && (d++, typeof R == "object" && (R.placement && (h = R.placement), R.rects && (c = R.rects === !0 ? await s.getElementRects({
      reference: e,
      floating: t,
      strategy: i
    }) : R.rects), {
      x: u,
      y: f
    } = fl(c, h, a)), v = -1);
  }
  return {
    x: u,
    y: f,
    placement: h,
    strategy: i,
    middlewareData: p
  };
}, Eh = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      placement: n,
      rects: r,
      platform: i,
      elements: o,
      middlewareData: s
    } = t, {
      element: l,
      padding: a = 0
    } = Vt(e, t) || {};
    if (l == null)
      return {};
    const c = pu(a), u = rs(n), f = li(u), h = await i.getDimensions(l), d = u === "y", p = d ? "top" : "left", v = d ? "bottom" : "right", b = d ? "clientHeight" : "clientWidth", w = r.reference[f] + r.reference[u] - t[u] - r.floating[f], m = t[u] - r.reference[u], g = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(l));
    let x = g ? g[b] : 0;
    (!x || !await (i.isElement == null ? void 0 : i.isElement(g))) && (x = o.floating[b] || r.floating[f]);
    const A = w / 2 - m / 2, R = x / 2 - h[f] / 2 - 1, I = vn(c[p], R), $ = vn(c[v], R), O = x - h[f] - $, W = x / 2 - h[f] / 2 + A, ae = ts(I, W, O), he = !s.arrow && Hn(n) != null && W !== ae && r.reference[f] / 2 - (W < I ? I : $) - h[f] / 2 < 0, be = he ? W < I ? W - I : W - O : 0;
    return {
      [u]: t[u] + be,
      data: {
        [u]: ae,
        centerOffset: W - ae - be,
        ...he && {
          alignmentOffset: be
        }
      },
      reset: he
    };
  }
}), Oh = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, r;
      const {
        placement: i,
        middlewareData: o,
        rects: s,
        initialPlacement: l,
        platform: a,
        elements: c
      } = t, {
        mainAxis: u = !0,
        crossAxis: f = !0,
        fallbackPlacements: h,
        fallbackStrategy: d = "bestFit",
        fallbackAxisSideDirection: p = "none",
        flipAlignment: v = !0,
        ...b
      } = Vt(e, t);
      if ((n = o.arrow) != null && n.alignmentOffset)
        return {};
      const w = mn(i), m = mt(l), g = mn(l) === l, x = await (a.isRTL == null ? void 0 : a.isRTL(c.floating)), A = h || (g || !v ? [ai(l)] : yh(l)), R = p !== "none";
      !h && R && A.push(...wh(l, v, p, x));
      const I = [l, ...A], $ = await a.detectOverflow(t, b), O = [];
      let W = ((r = o.flip) == null ? void 0 : r.overflows) || [];
      if (u && O.push($[w]), f) {
        const z = gh(i, s, x);
        O.push($[z[0]], $[z[1]]);
      }
      if (W = [...W, {
        placement: i,
        overflows: O
      }], !O.every((z) => z <= 0)) {
        var ae, he;
        const z = (((ae = o.flip) == null ? void 0 : ae.index) || 0) + 1, we = I[z];
        if (we && (!(f === "alignment" ? m !== mt(we) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        W.every((K) => mt(K.placement) === m ? K.overflows[0] > 0 : !0)))
          return {
            data: {
              index: z,
              overflows: W
            },
            reset: {
              placement: we
            }
          };
        let oe = (he = W.filter((D) => D.overflows[0] <= 0).sort((D, K) => D.overflows[1] - K.overflows[1])[0]) == null ? void 0 : he.placement;
        if (!oe)
          if (d === "bestFit") {
            var be;
            oe = (be = W.filter((D) => {
              const K = mt(D.placement);
              return !R || K === m || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              K === "y";
            }).map((D) => [D.placement, D.overflows.reduce((K, de) => K + (de > 0 ? de : 0), 0)]).sort((D, K) => D[1] - K[1])[0]) == null ? void 0 : be[0];
          } else d === "initialPlacement" && (oe = l);
        if (i !== oe)
          return {
            reset: {
              placement: oe
            }
          };
      }
      return {};
    }
  };
};
function Ah(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function Th(e) {
  return vh.some((t) => e[t] >= 0);
}
const Ih = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: n,
        platform: r
      } = t, {
        strategy: i = "referenceHidden",
        ...o
      } = Vt(e, t), s = i === "escaped", l = await r.detectOverflow(t, {
        ...o,
        ...s ? {
          altBoundary: !0
        } : {
          elementContext: "reference"
        }
      }), a = Ah(l, s ? n.floating : n.reference);
      return {
        data: {
          [i + "Offsets"]: a,
          [i]: Th(a)
        }
      };
    }
  };
}, hu = /* @__PURE__ */ new Set(["left", "top"]);
async function Ph(e, t) {
  const {
    placement: n,
    platform: r,
    elements: i
  } = e, o = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), s = mn(n), l = Hn(n), a = mt(n) === "y", c = hu.has(s) ? -1 : 1, u = o && a ? -1 : 1, f = Vt(t, e);
  let h, d = 0, p;
  return typeof f == "number" ? h = f : (h = f.mainAxis || 0, d = f.crossAxis || 0, p = f.alignmentAxis), l && typeof p == "number" && (d = l === "end" ? p * -1 : p), a ? {
    x: d * u,
    y: h * c
  } : {
    x: h * c,
    y: d * u
  };
}
const Rh = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, r;
      const {
        x: i,
        y: o,
        placement: s,
        middlewareData: l
      } = t, a = await Ph(t, e);
      return s === ((n = l.offset) == null ? void 0 : n.placement) && (r = l.arrow) != null && r.alignmentOffset ? {} : {
        x: i + a.x,
        y: o + a.y,
        data: {
          ...a,
          placement: s
        }
      };
    }
  };
}, Fh = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: n,
        y: r,
        placement: i,
        platform: o
      } = t, {
        mainAxis: s = !0,
        crossAxis: l = !1,
        limiter: a = {
          fn: (w) => {
            let {
              x: m,
              y: g
            } = w;
            return {
              x: m,
              y: g
            };
          }
        },
        ...c
      } = Vt(e, t), u = await o.detectOverflow(t, c), f = mt(i), h = ns(f);
      let d = t[h], p = t[f];
      const v = (w, m) => ts(m + u[w === "y" ? "top" : "left"], m, m - u[w === "y" ? "bottom" : "right"]);
      s && (d = v(h, d)), l && (p = v(f, p));
      const b = a.fn({
        ...t,
        [h]: d,
        [f]: p
      });
      return {
        ...b,
        data: {
          x: b.x - n,
          y: b.y - r,
          enabled: {
            [h]: s,
            [f]: l
          }
        }
      };
    }
  };
}, kh = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      const {
        placement: n,
        rects: r,
        middlewareData: i
      } = t, {
        offset: o = 0,
        mainAxis: s = !0,
        crossAxis: l = !0
      } = Vt(e, t), a = mt(n), c = ns(a);
      let u = t[c], f = t[a];
      const h = Vt(o, t), {
        mainAxis: d = 0,
        crossAxis: p = 0
      } = typeof h == "number" ? {
        mainAxis: h
      } : h;
      if (s) {
        const b = c === "y" ? "height" : "width", w = r.reference[c] - r.floating[b] + d, m = r.reference[c] + r.reference[b] - d;
        u < w ? u = w : u > m && (u = m);
      }
      if (l) {
        var v;
        const b = c === "y" ? "width" : "height", w = hu.has(mn(n)), m = ((v = i.offset) == null ? void 0 : v[a]) || 0, g = r.reference[a] - r.floating[b] + (w ? m : p), x = r.reference[a] + r.reference[b] + (w ? -p : m);
        f < g ? f = g : f > x && (f = x);
      }
      return {
        [c]: u,
        [a]: f
      };
    }
  };
}, Mh = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      const {
        placement: n,
        rects: r,
        platform: i,
        elements: o
      } = t, {
        apply: s = () => {
        },
        ...l
      } = Vt(e, t), a = await i.detectOverflow(t, l), c = mn(n), u = Hn(n), f = mt(n) === "y", {
        width: h,
        height: d
      } = r.floating;
      let p, v;
      f ? (p = c, v = u === (await (i.isRTL == null ? void 0 : i.isRTL(o.floating)) ? "start" : "end") ? "left" : "right") : (v = c, p = u === "end" ? "top" : "bottom");
      const b = d - a.top - a.bottom, w = h - a.left - a.right, m = vn(d - a[p], b), g = vn(h - a[v], w), x = t.middlewareData.shift, A = !x;
      let R = m, I = g;
      x != null && x.enabled.x && (I = w), x != null && x.enabled.y && (R = b), A && !u && (f ? I = h - 2 * Jt(a.left, a.right) : R = d - 2 * Jt(a.top, a.bottom)), await s({
        ...t,
        availableWidth: I,
        availableHeight: R
      });
      const $ = await i.getDimensions(o.floating);
      return h !== $.width || d !== $.height ? {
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
function Un(e) {
  return is(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function it(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Tt(e) {
  var t;
  return (t = (is(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function is(e) {
  return Ii() ? e instanceof Node || e instanceof it(e).Node : !1;
}
function pt(e) {
  return Ii() ? e instanceof Element || e instanceof it(e).Element : !1;
}
function on(e) {
  return Ii() ? e instanceof HTMLElement || e instanceof it(e).HTMLElement : !1;
}
function dl(e) {
  return !Ii() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof it(e).ShadowRoot;
}
function Pi(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: r,
    display: i
  } = wt(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function qh(e) {
  return /^(table|td|th)$/.test(Un(e));
}
const Yi = [":popover-open", ":modal"];
function Ri(e) {
  if (typeof e.matches != "function")
    return !1;
  for (let t = 0; t < Yi.length; )
    try {
      if (e.matches(Yi[t]))
        return !0;
      t++;
    } catch {
      Yi.splice(t, 1);
    }
  return !1;
}
const $h = /transform|translate|scale|rotate|perspective|filter/, Dh = /paint|layout|strict|content/, un = (e) => !!e && e !== "none";
let Xi;
function os(e) {
  const t = pt(e) ? wt(e) : e;
  return un(t.transform) || un(t.translate) || un(t.scale) || un(t.rotate) || un(t.perspective) || !ss() && (un(t.backdropFilter) || un(t.filter)) || $h.test(t.willChange || "") || Dh.test(t.contain || "");
}
function Lh(e) {
  let t = gn(e);
  for (; on(t) && !qn(t); ) {
    if (os(t))
      return t;
    if (Ri(t))
      return null;
    t = gn(t);
  }
  return null;
}
function ss() {
  return Xi == null && (Xi = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Xi;
}
function qn(e) {
  return /^(html|body|#document)$/.test(Un(e));
}
function wt(e) {
  return it(e).getComputedStyle(e);
}
function ls(e) {
  return pt(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function gn(e) {
  if (Un(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    dl(e) && e.host || // Fallback.
    Tt(e)
  );
  return dl(t) ? t.host : t;
}
function vu(e) {
  const t = gn(e);
  return qn(t) ? (e.ownerDocument || e).body || Tt(e) : on(t) && Pi(t) ? t : vu(t);
}
function $n(e, t, n) {
  var r;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const i = vu(e), o = i === ((r = e.ownerDocument) == null ? void 0 : r.body) || i === Tt(e), s = it(i);
  if (o) {
    const l = So(s);
    return t.concat(
      s,
      s.visualViewport || [],
      // A template content document has neither a body nor a document element.
      i && Pi(i) ? i : [],
      l && n ? $n(l) : []
    );
  } else
    return t.concat(i, $n(i, [], n));
}
function So(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function mu(e) {
  const t = wt(e);
  let n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0;
  const i = on(e), o = i ? e.offsetWidth : n, s = i ? e.offsetHeight : r, l = si(n) !== o || si(r) !== s;
  return l && (n = o, r = s), {
    width: n,
    height: r,
    $: l
  };
}
function as(e) {
  return pt(e) ? e : e.contextElement;
}
function xr(e) {
  const t = as(e);
  if (!on(t))
    return Zt(1);
  const n = t.getBoundingClientRect(), {
    width: r,
    height: i,
    $: o
  } = mu(t), s = (o ? si(n.width) : n.width) / r, l = (o ? si(n.height) : n.height) / i;
  return {
    x: s && Number.isFinite(s) ? s : 1,
    y: l && Number.isFinite(l) ? l : 1
  };
}
const Bh = /* @__PURE__ */ Zt(0);
function gu(e) {
  const t = it(e);
  return !ss() || !t.visualViewport ? Bh : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function Nh(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === it(e);
}
function _r(e, t, n, r) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const i = e.getBoundingClientRect(), o = as(e), s = t && (!r || pt(r)) ? xr(r || e) : Zt(1), l = Nh(o, n, r) ? gu(o) : Zt(0);
  let a = (i.left + l.x) / s.x, c = (i.top + l.y) / s.y, u = i.width / s.x, f = i.height / s.y;
  if (o && r) {
    const h = it(o), d = pt(r) ? it(r) : r;
    let p = h, v = So(p);
    for (; v && d !== p; ) {
      const b = xr(v), w = v.getBoundingClientRect(), m = wt(v), g = w.left + (v.clientLeft + parseFloat(m.paddingLeft)) * b.x, x = w.top + (v.clientTop + parseFloat(m.paddingTop)) * b.y;
      a *= b.x, c *= b.y, u *= b.x, f *= b.y, a += g, c += x, p = it(v), v = So(p);
    }
  }
  return ui({
    width: u,
    height: f,
    x: a,
    y: c
  });
}
function ci(e) {
  return e.currentCSSZoom || 1;
}
function Fi(e, t) {
  return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function yu(e, t) {
  const n = e.getBoundingClientRect(), r = n.left + t.scrollLeft - Fi(e, n), i = n.top + t.scrollTop;
  return {
    x: r,
    y: i
  };
}
function Vh(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: r,
    strategy: i
  } = e;
  const o = i === "fixed", s = Tt(r);
  if (r === s)
    return n;
  let l = {
    scrollLeft: 0,
    scrollTop: 0
  }, a = Zt(1), c = 0, u = 0;
  const f = on(r);
  if ((f || !o) && ((Un(r) !== "body" || Pi(s)) && (l = ls(r)), f)) {
    const d = _r(r);
    a = xr(r), c = d.x + r.clientLeft * a.x, u = d.y + r.clientTop * a.y;
  }
  const h = !f && !o ? yu(s, l) : Zt(0);
  return !pt(r) && t && (a = Zt(ci(t.floating))), {
    width: n.width * a.x,
    height: n.height * a.y,
    x: n.x * a.x - l.scrollLeft * (f ? a.x : 1) + c + h.x,
    y: n.y * a.y - l.scrollTop * (f ? a.y : 1) + u + h.y
  };
}
function jh(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Hh(e) {
  const t = ls(e), n = e.ownerDocument.body || e, r = Jt(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = Jt(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let o = -t.scrollLeft + Fi(e);
  const s = -t.scrollTop;
  return wt(n).direction === "rtl" && (o += Jt(e.clientWidth, n.clientWidth) - r), {
    width: r,
    height: i,
    x: o,
    y: s
  };
}
const Uh = 25;
function Kh(e, t, n) {
  n === void 0 && (n = "viewport");
  const r = n === "layoutViewport", i = it(e), o = Tt(e), s = i.visualViewport;
  let l = o.clientWidth, a = o.clientHeight, c = 0, u = 0;
  if (s) {
    const p = !ss() || t === "fixed";
    r ? p || (c = -s.offsetLeft, u = -s.offsetTop) : (l = s.width, a = s.height, p && (c = s.offsetLeft, u = s.offsetTop));
  }
  const f = o.getBoundingClientRect(), h = Fi(o, f), d = i.document.compatMode === "BackCompat" ? l - o.clientWidth : o.clientWidth - o.offsetWidth * ci(o);
  if (h <= 0 && d > 0 && d / ci(o.ownerDocument.body || o) <= Uh) {
    const p = wt(o).scrollbarGutter;
    p && p !== "auto" && (l -= d);
  }
  return {
    width: l,
    height: a,
    x: c,
    y: u
  };
}
function Wh(e, t) {
  const n = _r(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, o = xr(e), s = e.clientWidth * o.x, l = e.clientHeight * o.y, a = i * o.x, c = r * o.y;
  return {
    width: s,
    height: l,
    x: a,
    y: c
  };
}
function pl(e, t, n) {
  let r;
  if (t === "viewport" || t === "layoutViewport")
    r = Kh(e, n, t);
  else if (t === "document")
    r = Hh(Tt(e));
  else if (pt(t))
    r = Wh(t, n);
  else {
    const i = gu(e);
    r = {
      x: t.x - i.x,
      y: t.y - i.y,
      width: t.width,
      height: t.height
    };
  }
  return ui(r);
}
function zh(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let r = $n(e, [], !1).filter((l) => pt(l) && !qn(l)), i = null;
  const o = wt(e).position === "fixed";
  let s = o ? gn(e) : e;
  for (; pt(s) && !qn(s); ) {
    const l = wt(s), a = os(s), c = i ? i.position : o ? "fixed" : "";
    if (!a && (c === "fixed" || c === "absolute" && l.position === "static") ? r = r.filter((f) => f !== s) : i = l, Ri(s)) {
      const f = $n(s, [], !1);
      r = r.filter((h) => !f.includes(h));
      break;
    }
    s = gn(s);
  }
  return t.set(e, r), r;
}
function Gh(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: r,
    strategy: i
  } = e;
  const s = [...n === "clippingAncestors" ? Ri(t) ? [] : zh(t, this._c) : [].concat(n), r], l = pl(t, s[0], i);
  let a = l.top, c = l.right, u = l.bottom, f = l.left;
  for (let h = 1; h < s.length; h++) {
    const d = pl(t, s[h], i);
    a = Jt(d.top, a), c = vn(d.right, c), u = vn(d.bottom, u), f = Jt(d.left, f);
  }
  return {
    width: c - f,
    height: u - a,
    x: f,
    y: a
  };
}
function Yh(e) {
  const {
    width: t,
    height: n
  } = mu(e);
  return {
    width: t,
    height: n
  };
}
function Xh(e, t, n, r) {
  const i = on(t), o = Tt(t), s = n === "fixed", l = _r(e, !0, s, t);
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  }, c = 0, u = 0;
  if ((i || !s) && ((Un(t) !== "body" || Pi(o)) && (a = ls(t)), i)) {
    const d = _r(t, !0, s, t);
    c = d.x + t.clientLeft, u = d.y + t.clientTop;
  }
  i || (c = Fi(o));
  const f = !i && !s ? yu(o, a) : Zt(0), h = pt(t) ? 1 : ci(r);
  return {
    x: (l.left + a.scrollLeft - c - f.x) / h,
    y: (l.top + a.scrollTop - u - f.y) / h,
    width: l.width / h,
    height: l.height / h
  };
}
function Ji(e) {
  return wt(e).position === "static";
}
function hl(e, t) {
  if (!on(e) || wt(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return Tt(e) === n && (n = n.ownerDocument.body), n;
}
function bu(e, t) {
  const n = it(e);
  if (Ri(e))
    return n;
  if (!on(e)) {
    let i = gn(e);
    for (; i && !qn(i); ) {
      if (pt(i) && !Ji(i))
        return i;
      i = gn(i);
    }
    return n;
  }
  let r = hl(e, t);
  for (; r && qh(r) && Ji(r); )
    r = hl(r, t);
  return r && qn(r) && Ji(r) && !os(r) ? n : r || Lh(e) || n;
}
const Jh = async function(e) {
  const t = this.getOffsetParent || bu, n = this.getDimensions, r = await n(e.floating);
  return {
    reference: Xh(e.reference, await t(e.floating), e.strategy, e.floating),
    floating: {
      x: 0,
      y: 0,
      width: r.width,
      height: r.height
    }
  };
};
function Zh(e) {
  return wt(e).direction === "rtl";
}
const Qh = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Vh,
  getDocumentElement: Tt,
  getClippingRect: Gh,
  getOffsetParent: bu,
  getElementRects: Jh,
  getClientRects: jh,
  getDimensions: Yh,
  getScale: xr,
  isElement: pt,
  isRTL: Zh
};
function wu(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function ev(e, t, n) {
  let r = null, i;
  const o = Tt(e);
  function s() {
    var u;
    clearTimeout(i), (u = r) == null || u.disconnect(), r = null;
  }
  function l(u, f) {
    u === void 0 && (u = !1), f === void 0 && (f = 1), s();
    const h = e.getBoundingClientRect(), {
      left: d,
      top: p,
      width: v,
      height: b
    } = h;
    if (u || t(), !v || !b)
      return;
    const w = Lr(p), m = Lr(o.clientWidth - (d + v)), g = Lr(o.clientHeight - (p + b)), x = Lr(d), R = {
      rootMargin: -w + "px " + -m + "px " + -g + "px " + -x + "px",
      threshold: ts(0, f, 1) || 1
    };
    let I = !0;
    function $(O) {
      const W = O[0].intersectionRatio;
      if (!wu(h, e.getBoundingClientRect()))
        return l();
      if (W !== f) {
        if (!I)
          return l();
        W ? l(!1, W) : i = setTimeout(() => {
          l(!1, 1e-7);
        }, 1e3);
      }
      I = !1;
    }
    try {
      r = new IntersectionObserver($, {
        ...R,
        // Handle <iframe>s
        root: o.ownerDocument
      });
    } catch {
      r = new IntersectionObserver($, R);
    }
    r.observe(e);
  }
  const a = it(e), c = () => l(n);
  return a.addEventListener("resize", c), l(!0), () => {
    a.removeEventListener("resize", c), s();
  };
}
function tv(e, t, n, r) {
  r === void 0 && (r = {});
  const {
    ancestorScroll: i = !0,
    ancestorResize: o = !0,
    elementResize: s = typeof ResizeObserver == "function",
    layoutShift: l = typeof IntersectionObserver == "function",
    animationFrame: a = !1
  } = r, c = as(e), u = i || o ? [...c ? $n(c) : [], ...t ? $n(t) : []] : [];
  u.forEach((A) => {
    i && A.addEventListener("scroll", n), o && A.addEventListener("resize", n);
  });
  const f = c && l ? ev(c, n, o) : null;
  let h = -1, d = null, p = -1, v = -1, b = !1;
  s && (d = new ResizeObserver((A) => {
    let R = !1, I = !1;
    A.forEach(($) => {
      let {
        target: O,
        contentRect: W
      } = $;
      if (O !== t) {
        R = !0, I = !0;
        return;
      }
      b && (b = !1, R = !0);
      const {
        width: ae,
        height: he
      } = W;
      (ae !== p || he !== v) && (R = !0), p = ae, v = he;
    }), R && (d && t && (d.unobserve(t), cancelAnimationFrame(h), h = requestAnimationFrame(() => {
      var $;
      ($ = d) == null || $.observe(t);
    }), b = I), n());
  }), c && !a && d.observe(c), t && d.observe(t));
  let w, m = null, g = !1;
  a && x();
  function x() {
    const A = _r(e);
    m && !wu(m, A) && n(), m = A, g || (w = requestAnimationFrame(x));
  }
  return n(), () => {
    var A;
    u.forEach((R) => {
      i && R.removeEventListener("scroll", n), o && R.removeEventListener("resize", n);
    }), f == null || f(), (A = d) == null || A.disconnect(), d = null, a && (g = !0, cancelAnimationFrame(w));
  };
}
const nv = Rh, rv = Fh, vl = Oh, iv = Mh, ov = Ih, sv = Eh, lv = kh, av = (e, t, n) => {
  const r = /* @__PURE__ */ new Map(), i = n ?? {}, o = {
    ...Qh,
    ...i.platform,
    _c: r
  };
  return Sh(e, t, {
    ...i,
    platform: o
  });
};
function uv(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function Eo(e) {
  if (uv(e)) {
    const t = e.$el;
    return is(t) && Un(t) === "#comment" ? null : t;
  }
  return e;
}
function cv(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = Eo(qe(e.element));
      return n == null ? {} : sv({
        element: n,
        padding: e.padding
      }).fn(t);
    }
  };
}
function xu(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function ml(e, t) {
  const n = xu(e);
  return Math.round(t * n) / n;
}
function fv(e, t, n) {
  n === void 0 && (n = {});
  const r = n.whileElementsMounted, i = q(() => {
    var I;
    return (I = qe(n.open)) != null ? I : !0;
  }), o = q(() => qe(n.middleware)), s = q(() => {
    var I;
    return (I = qe(n.placement)) != null ? I : "bottom";
  }), l = q(() => {
    var I;
    return (I = qe(n.strategy)) != null ? I : "absolute";
  }), a = q(() => {
    var I;
    return (I = qe(n.transform)) != null ? I : !0;
  }), c = q(() => Eo(e.value)), u = q(() => Eo(t.value)), f = j(0), h = j(0), d = j(l.value), p = j(s.value), v = yt({}), b = j(!1), w = q(() => {
    const I = {
      position: d.value,
      left: "0",
      top: "0"
    };
    if (!u.value)
      return I;
    const $ = ml(u.value, f.value), O = ml(u.value, h.value);
    return a.value ? {
      ...I,
      transform: "translate(" + $ + "px, " + O + "px)",
      ...xu(u.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: d.value,
      left: $ + "px",
      top: O + "px"
    };
  });
  let m;
  function g() {
    if (c.value == null || u.value == null)
      return;
    const I = i.value;
    av(c.value, u.value, {
      middleware: o.value,
      placement: s.value,
      strategy: l.value
    }).then(($) => {
      f.value = $.x, h.value = $.y, d.value = $.strategy, p.value = $.placement, v.value = $.middlewareData, b.value = I !== !1;
    });
  }
  function x() {
    typeof m == "function" && (m(), m = void 0);
  }
  function A() {
    if (x(), r === void 0) {
      g();
      return;
    }
    if (c.value != null && u.value != null) {
      m = r(c.value, u.value, g);
      return;
    }
  }
  function R() {
    i.value || (b.value = !1);
  }
  return ue([o, s, l, i], g, {
    flush: "sync"
  }), ue([c, u], A, {
    flush: "sync"
  }), ue(i, R, {
    flush: "sync"
  }), Bn() && Er(x), {
    x: _n(f),
    y: _n(h),
    strategy: _n(d),
    placement: _n(p),
    middlewareData: _n(v),
    isPositioned: _n(b),
    floatingStyles: w,
    update: g
  };
}
const dv = ["dir"], pv = {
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
var hv = /* @__PURE__ */ fe({
  inheritAttrs: !1,
  __name: "PopperContent",
  props: /* @__PURE__ */ qc({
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
    ...pv
  }),
  emits: ["placed"],
  setup(e, { emit: t }) {
    const n = e, r = t, i = du(n.scope), { forwardRef: o, currentElement: s } = tt(), l = Jo(q(() => n.dir)), a = j(), c = j(), { width: u, height: f } = Jd(c), h = q(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), d = q(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), p = q(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), v = q(() => ({
      padding: d.value,
      boundary: p.value.filter(ph),
      altBoundary: p.value.length > 0
    })), b = q(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip,
      fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
    })), w = q(() => [
      nv({
        mainAxis: n.sideOffset + f.value,
        alignmentAxis: n.alignOffset
      }),
      n.prioritizePosition && n.avoidCollisions && vl({
        ...v.value,
        ...b.value
      }),
      n.avoidCollisions && rv({
        mainAxis: !0,
        crossAxis: !!n.prioritizePosition,
        limiter: n.sticky === "partial" ? lv() : void 0,
        ...v.value
      }),
      !n.prioritizePosition && n.avoidCollisions && vl({
        ...v.value,
        ...b.value
      }),
      iv({
        ...v.value,
        apply: ({ elements: X, rects: ge, availableWidth: xe, availableHeight: at }) => {
          const { width: lt, height: Ce } = ge.reference, Ne = X.floating.style;
          Ne.setProperty("--reka-popper-available-width", `${xe}px`), Ne.setProperty("--reka-popper-available-height", `${at}px`), Ne.setProperty("--reka-popper-anchor-width", `${lt}px`), Ne.setProperty("--reka-popper-anchor-height", `${Ce}px`);
        }
      }),
      c.value && cv({
        element: c.value,
        padding: n.arrowPadding
      }),
      hh({
        arrowWidth: u.value,
        arrowHeight: f.value,
        dir: l.value
      }),
      n.hideWhenDetached && ov({
        strategy: "referenceHidden",
        ...v.value
      })
    ]), m = j(!1);
    Lo(() => m.value = !0), Do(() => m.value = !1);
    const g = q(() => n.present && !m.value ? n.reference ?? i.anchor.value : void 0), { floatingStyles: x, placement: A, isPositioned: R, middlewareData: I } = fv(g, a, {
      strategy: n.positionStrategy,
      placement: h,
      whileElementsMounted: (...X) => tv(...X, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: w
    }), $ = q(() => _o(A.value)[0]), O = q(() => _o(A.value)[1]);
    Ca(() => {
      R.value && r("placed");
    });
    const W = q(() => {
      var ge;
      const X = ((ge = I.value.arrow) == null ? void 0 : ge.centerOffset) !== 0;
      return n.hideShiftedArrow && X;
    });
    Lt(() => {
      s.value && a.value && (a.value.style.zIndex = window.getComputedStyle(s.value).zIndex);
    });
    const ae = q(() => x.value.position), he = q(() => x.value.left), be = q(() => x.value.top), z = q(() => R.value ? x.value.transform : "translate(0, -200%)"), we = q(() => x.value.willChange), oe = q(() => {
      var X, ge;
      return [(X = I.value.transformOrigin) == null ? void 0 : X.x, (ge = I.value.transformOrigin) == null ? void 0 : ge.y].join(" ");
    }), D = q(() => {
      var X;
      return !!((X = I.value.hide) != null && X.referenceHidden);
    }), K = q(() => {
      var X;
      return ((X = I.value.arrow) == null ? void 0 : X.x) ?? 0;
    }), de = q(() => {
      var X;
      return ((X = I.value.arrow) == null ? void 0 : X.y) ?? 0;
    });
    return dh({
      placedSide: $,
      onArrowChange: (X) => c.value = X,
      arrowX: K,
      arrowY: de,
      shouldHideArrow: W
    }), (X, ge) => (N(), le("div", {
      ref_key: "floatingRef",
      ref: a,
      "data-reka-popper-content-wrapper": "",
      dir: _(l),
      style: Ln({
        position: ae.value,
        left: he.value,
        top: be.value,
        transform: z.value,
        ...we.value && { willChange: we.value },
        minWidth: "max-content",
        "--reka-popper-transform-origin": oe.value,
        ...D.value && {
          visibility: "hidden",
          pointerEvents: "none"
        }
      })
    }, [n.memoDependencies ? Ko([
      n.asChild,
      n.as,
      $.value,
      O.value,
      _(l),
      _(R),
      ...Object.values(X.$attrs),
      ...n.memoDependencies
    ], () => (N(), re(_(Re), Ee({
      key: 0,
      ref: _(o)
    }, X.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": $.value,
      "data-align": O.value,
      dir: _(l),
      style: { animation: _(R) ? void 0 : "none" }
    }), {
      default: Y(() => [pe(X.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ])), ge, 0) : (N(), re(_(Re), Ee({
      key: 1,
      ref: _(o)
    }, X.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": $.value,
      "data-align": O.value,
      dir: _(l),
      style: { animation: _(R) ? void 0 : "none" }
    }), {
      default: Y(() => [pe(X.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ]))], 12, dv));
  }
}), vv = hv, mv = /* @__PURE__ */ fe({
  inheritAttrs: !1,
  __name: "PopperRoot",
  props: { scope: {
    type: String,
    required: !1
  } },
  setup(e) {
    const t = e, n = j();
    return uh({
      anchor: n,
      onAnchorChange: (r) => n.value = r
    }, t.scope), (r, i) => pe(r.$slots, "default");
  }
}), gv = mv;
function yv(e) {
  const t = j("inline"), n = j(!1), r = j(), i = q(() => t.value === "popper" && !n.value);
  let o;
  uu({
    suppressHighlightScroll: i,
    onHighlightScrollRequest(c) {
      o = c;
    }
  });
  function s(c, u) {
    (r.value !== c || t.value !== u) && (n.value = !1, o = void 0), r.value = c, t.value = u;
  }
  function l(c) {
    if (r.value !== c || t.value !== "popper" || n.value) return;
    n.value = !0;
    const u = o;
    o = void 0, e.value && (u == null || u());
  }
  function a(c) {
    r.value === c && (r.value = void 0, t.value = "inline", n.value = !1, o = void 0);
  }
  return {
    onContentPositionChange: s,
    onContentPlaced: l,
    onContentUnmount: a
  };
}
const [bn, bv] = /* @__PURE__ */ st("ComboboxRoot");
var wv = /* @__PURE__ */ fe({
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
    var lt, Ce, Ne;
    const r = e, i = n, { primitiveElement: o, currentElement: s } = nn(), { multiple: l, disabled: a, ignoreFilter: c, resetSearchTermOnSelect: u, openOnFocus: f, openOnClick: h, dir: d, resetModelValueOnClear: p, highlightOnHover: v, loop: b, unmountOnHide: w } = Or(r), m = Jo(d), g = /* @__PURE__ */ kn(r, "modelValue", i, {
      defaultValue: r.defaultValue ?? (l.value ? [] : void 0),
      passive: r.modelValue === void 0,
      deep: !0
    }), x = /* @__PURE__ */ kn(r, "open", i, {
      defaultValue: r.defaultOpen,
      passive: r.open === void 0
    }), A = tu({
      open: () => x.value,
      modelValue: () => g.value
    });
    let R = !1;
    async function I(se) {
      var Ae, Oe;
      R = se, x.value = se, de.value = "", se ? (await Ie(), R = !1, (Ae = o.value) == null || Ae.highlightSelected(), O.value = !0, he.value && ((Oe = ae.value) == null || Oe.focus())) : (O.value = !1, setTimeout(() => {
        !se && r.resetSearchTermOnBlur && $.trigger();
      }, 1));
    }
    const $ = /* @__PURE__ */ Hr(), O = j(!1), W = j(!1), ae = j(), he = j(!0), be = j(), z = q(() => {
      var se;
      return ((se = o.value) == null ? void 0 : se.highlightedElement) ?? void 0;
    }), we = yv(x);
    ue([x, z], ([se], [Ae]) => {
      const Oe = o.value;
      Oe && (se ? !Ae && !R && !z.value && Oe.getItems().length && Oe.highlightSelected() : z.value && (Oe.highlightedElement = null));
    });
    const oe = j(/* @__PURE__ */ new Map()), D = j(/* @__PURE__ */ new Map()), { contains: K } = qd({ sensitivity: "base" }), de = j(""), X = q((se) => {
      if (!de.value || r.ignoreFilter || W.value) return {
        count: oe.value.size,
        items: (se == null ? void 0 : se.items) ?? /* @__PURE__ */ new Map(),
        groups: (se == null ? void 0 : se.groups) ?? new Set(D.value.keys())
      };
      let Ae = 0;
      const Oe = /* @__PURE__ */ new Map(), xt = /* @__PURE__ */ new Set();
      for (const [wn, y] of oe.value) {
        const C = K(y, de.value);
        Oe.set(wn, C ? 1 : 0), C && Ae++;
      }
      for (const [wn, y] of D.value) for (const C of y) if (Oe.get(C) > 0) {
        xt.add(wn);
        break;
      }
      return {
        count: Ae,
        items: Oe,
        groups: xt
      };
    });
    function ge() {
      const se = r.clearValue ? r.clearValue() : null;
      return l.value ? Array.isArray(se) ? se : [] : se;
    }
    const xe = je();
    Be(() => {
      var se, Ae, Oe;
      xe != null && xe.exposed && (xe.exposed.highlightItem = (se = o.value) == null ? void 0 : se.highlightItem, xe.exposed.highlightFirstItem = (Ae = o.value) == null ? void 0 : Ae.highlightFirstItem, xe.exposed.highlightSelected = (Oe = o.value) == null ? void 0 : Oe.highlightSelected);
    }), t({
      filtered: X,
      highlightedElement: z,
      highlightItem: (lt = o.value) == null ? void 0 : lt.highlightItem,
      highlightFirstItem: (Ce = o.value) == null ? void 0 : Ce.highlightFirstItem,
      highlightSelected: (Ne = o.value) == null ? void 0 : Ne.highlightSelected
    });
    const at = bv(ep({
      modelValue: g,
      multiple: l,
      disabled: a,
      open: x,
      onOpenChange: I,
      ...we,
      contentId: "",
      isUserInputted: O,
      isVirtual: W,
      inputElement: ae,
      highlightedElement: z,
      onInputElementChange: (se) => ae.value = se,
      focusInputOnOpen: he,
      triggerElement: be,
      onTriggerElementChange: (se) => be.value = se,
      parentElement: s,
      resetSearchTermOnSelect: u,
      onResetSearchTerm: $.on,
      allItems: oe,
      allGroups: D,
      filterSearch: de,
      filterState: X,
      ignoreFilter: c,
      openOnFocus: f,
      openOnClick: h,
      resetModelValueOnClear: p,
      getClearValue: ge,
      unmountOnHide: w
    }, ["contentId"]));
    return Oi("combobox", at, r, s), (se, Ae) => (N(), re(_(gv), { scope: "combobox" }, {
      default: Y(() => [te(_(Gp), Ee({
        ref_key: "primitiveElement",
        ref: o
      }, se.$attrs, {
        modelValue: _(g),
        "onUpdate:modelValue": Ae[0] || (Ae[0] = (Oe) => $e(g) ? g.value = Oe : null),
        style: { pointerEvents: _(x) ? "auto" : void 0 },
        as: e.as,
        "as-child": e.asChild,
        dir: _(m),
        multiple: _(l),
        max: r.max,
        name: e.name,
        required: e.required,
        disabled: _(a),
        "highlight-on-hover": _(v),
        loop: _(b),
        by: r.by,
        onInvalid: Ae[1] || (Ae[1] = (Oe) => i("invalid", Oe)),
        onHighlight: Ae[2] || (Ae[2] = (Oe) => i("highlight", Oe))
      }), {
        default: Y(() => [pe(se.$slots, "default", Sr(Vn(_(A)())))]),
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
}), xv = wv, _v = /* @__PURE__ */ fe({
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
    const { forwardRef: t } = tt();
    return (n, r) => (N(), re(_(fh), {
      scope: "combobox",
      "as-child": "",
      reference: e.reference
    }, {
      default: Y(() => [te(_(Re), Ee({
        ref: _(t),
        "as-child": e.asChild,
        as: e.as
      }, n.$attrs), {
        default: Y(() => [pe(n.$slots, "default")]),
        _: 3
      }, 16, ["as-child", "as"])]),
      _: 3
    }, 8, ["reference"]));
  }
}), Cv = _v;
const [Gm, Sv] = /* @__PURE__ */ st("ComboboxContent");
var Ev = /* @__PURE__ */ fe({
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
    const n = e, r = t, { position: i } = Or(n), o = bn(), s = Symbol("ComboboxContent");
    ue(i, (m) => o.onContentPositionChange(s, m), { immediate: !0 });
    const l = q(() => o.ignoreFilter.value ? o.allItems.value.size === 0 : o.filterState.value.count === 0), { forwardRef: a, currentElement: c } = tt();
    np(o, c), ip(o, c);
    const u = Ed(n.present && n.bodyLock);
    ue([() => n.present, () => n.bodyLock], ([m, g]) => u.value = m && g), $d();
    const f = q(() => {
      if (n.position === "popper") {
        const { present: m, layerPresent: g, ...x } = n;
        return x;
      } else return {};
    }), h = Ya(f), d = {
      boxSizing: "border-box",
      "--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
      "--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
      "--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
      "--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
      "--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
    };
    Sv({ position: i });
    const p = j(!1);
    Be(() => {
      var m;
      o.inputElement.value && (p.value = ((m = c.value) == null ? void 0 : m.contains(o.inputElement.value)) ?? !1, n.present && p.value && o.focusInputOnOpen.value && o.inputElement.value.focus());
    }), ue(() => n.present, async (m, g) => {
      var A, R;
      if (m) {
        !g && p.value && (await Ie(), n.present && o.focusInputOnOpen.value && ((A = o.inputElement.value) == null || A.focus()));
        return;
      }
      if (!g) return;
      const x = Le();
      !x || !((R = c.value) != null && R.contains(x)) || (await Ie(), vt(o.triggerElement.value));
    }), rn(() => {
      o.onContentUnmount(s);
      const m = Le();
      p.value && (!m || m === document.body) && vt(o.triggerElement.value);
    });
    function v(m) {
      var A, R;
      if ((A = o.parentElement.value) != null && A.contains(m)) return !0;
      const g = m instanceof Element ? m.closest("label") : null, x = g == null ? void 0 : g.control;
      return !!x && !!((R = o.parentElement.value) != null && R.contains(x));
    }
    const b = [], w = { placed: () => o.onContentPlaced(s) };
    return (m, g) => (N(), re(_(Xp), { "as-child": "" }, {
      default: Y(() => [te(_(Ep), {
        "as-child": "",
        present: n.present,
        onMountAutoFocus: g[5] || (g[5] = Bt(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: g[6] || (g[6] = Bt(() => {
        }, ["prevent"]))
      }, {
        default: Y(() => [te(_(xp), {
          "as-child": "",
          present: n.layerPresent ?? n.present,
          "disable-outside-pointer-events": e.disableOutsidePointerEvents,
          onDismiss: g[0] || (g[0] = (x) => _(o).onOpenChange(!1)),
          onFocusOutside: g[1] || (g[1] = (x) => {
            v(x.target) && x.preventDefault(), r("focusOutside", x);
          }),
          onInteractOutside: g[2] || (g[2] = (x) => r("interactOutside", x)),
          onEscapeKeyDown: g[3] || (g[3] = (x) => r("escapeKeyDown", x)),
          onPointerDownOutside: g[4] || (g[4] = (x) => {
            v(x.target) && x.preventDefault(), r("pointerDownOutside", x);
          })
        }, {
          default: Y(() => [(N(), re(ua(_(i) === "popper" ? _(vv) : _(Re)), Ee({
            ...m.$attrs,
            ..._(h)
          }, {
            id: _(o).contentId,
            ref: _(a),
            scope: _(i) === "popper" ? "combobox" : void 0,
            "memo-dependencies": _(i) === "popper" ? b : void 0,
            "data-state": _(o).open.value ? "open" : "closed",
            "data-empty": l.value ? "" : void 0,
            style: {
              display: n.hideWhenEmpty && l.value ? "none" : "flex",
              flexDirection: "column",
              outline: "none",
              ..._(i) === "popper" ? d : {}
            }
          }, Fc(_(i) === "popper" ? w : {})), {
            default: Y(() => [pe(m.$slots, "default")]),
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
}), Ov = Ev, Av = /* @__PURE__ */ fe({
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
    const n = e, i = Ud(n, t), { forwardRef: o } = tt(), s = bn();
    Xa(s, Bo(), void 0, "content"), s.contentId || (s.contentId = yn(void 0, "reka-combobox-content"));
    const l = q(() => s.open.value || !!n.forceMount);
    return (a, c) => (N(), re(_(Zo), {
      present: e.forceMount || _(s).open.value,
      "force-mount": e.forceMount || !_(s).unmountOnHide.value
    }, {
      default: Y(({ present: u }) => [Zn(te(Ov, Ee({
        ..._(i),
        ...a.$attrs
      }, {
        ref: _(o),
        present: _(s).unmountOnHide.value || u,
        "layer-present": (_(s).unmountOnHide.value || u) && l.value
      }), {
        default: Y(() => [pe(a.$slots, "default")]),
        _: 3
      }, 16, ["present", "layer-present"]), [[$a, _(s).unmountOnHide.value || u]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), Tv = Av;
const [_u, Iv] = /* @__PURE__ */ st("ComboboxGroup");
var Pv = /* @__PURE__ */ fe({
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
    const t = e, n = yn(void 0, "reka-combobox-group"), r = bn(), i = q(() => r.ignoreFilter.value ? !0 : r.filterSearch.value ? r.filterState.value.groups.has(n) : !0), o = Iv({
      id: n,
      labelId: ""
    });
    return Be(() => {
      r.allGroups.value.has(n) || r.allGroups.value.set(n, /* @__PURE__ */ new Set());
    }), rn(() => {
      r.allGroups.value.delete(n);
    }), (s, l) => (N(), re(_(th), Ee({
      id: _(n),
      "aria-labelledby": _(o).labelId
    }, t, { hidden: i.value ? void 0 : !0 }), {
      default: Y(() => [pe(s.$slots, "default")]),
      _: 3
    }, 16, [
      "id",
      "aria-labelledby",
      "hidden"
    ]));
  }
}), Rv = Pv, Fv = /* @__PURE__ */ fe({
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
    const n = e, r = t, i = bn(), o = eu(i), s = Ti(), { primitiveElement: l, currentElement: a } = nn(), c = /* @__PURE__ */ kn(n, "modelValue", r, { passive: n.modelValue === void 0 });
    ue(() => n.focusOnOpen, (O) => i.focusInputOnOpen.value = O, { immediate: !0 }), Be(() => {
      a.value && i.onInputElementChange(a.value);
    });
    let u;
    const { isComposing: f, shouldDeferInput: h, handleCompositionStart: d, handleCompositionUpdate: p, handleCompositionEnd: v } = Ka((O) => {
      const W = O.target;
      W && (O.data !== "" || W.value !== u) && w(W.value);
    });
    function b(O) {
      f.value || (O.preventDefault(), i.open.value || i.onOpenChange(!0));
    }
    function w(O) {
      u = void 0, i.open.value ? i.filterSearch.value = O : (i.onOpenChange(!0), Ie(() => {
        O && (i.filterSearch.value = O, s.highlightFirstItem());
      }));
    }
    function m(O) {
      h.value || w(O.target.value);
    }
    function g() {
      i.openOnFocus.value && !i.open.value && i.onOpenChange(!0);
    }
    function x(O) {
      var be, z;
      if (!i.open.value) return;
      const W = O.relatedTarget;
      if (!W) return;
      const ae = (be = i.parentElement.value) == null ? void 0 : be.contains(W), he = (z = document.getElementById(i.contentId)) == null ? void 0 : z.contains(W);
      !ae && !he && requestAnimationFrame(() => {
        var D, K;
        if (!i.open.value) return;
        const we = document.activeElement;
        !((D = i.parentElement.value) != null && D.contains(we)) && !((K = document.getElementById(i.contentId)) != null && K.contains(we)) && i.onOpenChange(!1);
      });
    }
    function A() {
      i.openOnClick.value && !i.open.value && i.onOpenChange(!0);
    }
    function R() {
      const O = i.modelValue.value;
      return n.displayValue ? n.displayValue(O) : !i.multiple.value && O != null && typeof O != "object" ? O.toString() : "";
    }
    const I = q(() => {
      if (i.resetSearchTermOnSelect.value && !i.isUserInputted.value) return R();
    });
    function $(O = R()) {
      u = O, c.value = O, Ie(() => {
        c.value = c.value;
      });
    }
    return i.onResetSearchTerm(() => {
      $();
    }), ue(i.modelValue, () => {
      !f.value && I.value !== void 0 && $(I.value);
    }, {
      immediate: !0,
      deep: !0
    }), ue([I, f], ([O, W]) => {
      W || O === void 0 || u === void 0 || O !== u && c.value === u && $(O);
    }), ue(i.filterState, (O, W) => {
      !i.isVirtual.value && W.count === 0 && s.highlightFirstItem();
    }), (O, W) => {
      var ae;
      return N(), re(_(Zp), {
        ref_key: "primitiveElement",
        ref: l,
        modelValue: _(c),
        "onUpdate:modelValue": W[0] || (W[0] = (he) => $e(c) ? c.value = he : null),
        as: e.as,
        "as-child": e.asChild,
        "auto-focus": e.autoFocus,
        disabled: e.disabled,
        "aria-expanded": _(i).open.value,
        "aria-controls": _(i).open.value ? _(o) : void 0,
        "aria-activedescendant": _(i).open.value ? (ae = _(s).highlightedElement.value) == null ? void 0 : ae.id : void 0,
        "aria-autocomplete": "list",
        role: "combobox",
        autocomplete: "off",
        onClick: A,
        onInput: m,
        onKeydown: Nt(b, ["down", "up"]),
        onFocus: g,
        onBlur: x,
        onCompositionstart: _(d),
        onCompositionupdate: _(p),
        onCompositionend: _(v)
      }, {
        default: Y(() => [pe(O.$slots, "default")]),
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
}), kv = Fv, Mv = /* @__PURE__ */ fe({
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
    const n = e, r = t, i = yn(void 0, "reka-combobox-item"), o = bn(), s = _u(null), { primitiveElement: l, currentElement: a } = nn();
    if (n.value === "") throw new Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
    const c = q(() => {
      if (o.isVirtual.value || o.ignoreFilter.value || !o.filterSearch.value) return !0;
      {
        const u = o.filterState.value.items.get(i);
        return u === void 0 ? !0 : u > 0;
      }
    });
    return Be(() => {
      var f, h, d;
      o.allItems.value.set(i, n.textValue || ((f = a.value) == null ? void 0 : f.textContent) || ((h = a.value) == null ? void 0 : h.innerText));
      const u = s == null ? void 0 : s.id;
      u && (o.allGroups.value.has(u) ? (d = o.allGroups.value.get(u)) == null || d.add(i) : o.allGroups.value.set(u, /* @__PURE__ */ new Set([i])));
    }), rn(() => {
      var u;
      o.allItems.value.delete(i), s != null && s.id && ((u = o.allGroups.value.get(s.id)) == null || u.delete(i));
    }), (u, f) => c.value ? Ko([
      c.value,
      _(o).disabled.value,
      e.disabled,
      n.value,
      n.as,
      n.asChild,
      ...Object.values(u.$attrs)
    ], () => (N(), re(_(sh), Ee({ key: 0 }, n, {
      id: _(i),
      ref_key: "primitiveElement",
      ref: l,
      disabled: _(o).disabled.value || e.disabled,
      onSelect: f[0] || (f[0] = (h) => {
        var d;
        r("select", h), !h.defaultPrevented && (!_(o).multiple.value && !e.disabled && !_(o).disabled.value ? (h.preventDefault(), _(o).onOpenChange(!1), _(o).modelValue.value = n.value) : _(o).multiple.value && ((d = _(o).inputElement.value) == null || d.focus()));
      })
    }), {
      default: Y((h) => [pe(u.$slots, "default", Sr(Vn(h)), () => [en(ke(e.value), 1)])]),
      _: 3
    }, 16, ["id", "disabled"])), f, 1) : Ve("v-if", !0);
  }
}), qv = Mv, $v = /* @__PURE__ */ fe({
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
    return (n, r) => (N(), re(_(ah), Sr(Vn(t)), {
      default: Y(() => [pe(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Dv = $v, Lv = /* @__PURE__ */ fe({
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
    tt();
    const n = _u({
      id: "",
      labelId: ""
    });
    return n.labelId || (n.labelId = yn(void 0, "reka-combobox-group-label")), Xd(n, "labelId"), (r, i) => (N(), re(_(Re), Ee(t, { id: _(n).labelId }), {
      default: Y(() => [pe(r.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), Bv = Lv, Nv = /* @__PURE__ */ fe({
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
    return (n, r) => (N(), re(_(Ap), Sr(Vn(t)), {
      default: Y(() => [pe(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Vv = Nv, jv = /* @__PURE__ */ fe({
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
    const t = e, n = Qd(), { forwardRef: r, currentElement: i } = tt(), o = bn(), s = eu(o), l = q(() => t.disabled || o.disabled.value || !1);
    Be(() => {
      i.value && o.onTriggerElementChange(i.value);
    });
    function a(c) {
      !o.open.value || o.focusInputOnOpen.value || !o.inputElement.value || (c.preventDefault(), o.inputElement.value.focus());
    }
    return (c, u) => (N(), re(_(Re), Ee(t, {
      ref: _(r),
      type: e.as === "button" ? "button" : void 0,
      tabindex: "-1",
      "aria-label": _(n)("comboboxTrigger"),
      "aria-haspopup": "listbox",
      "aria-expanded": _(o).open.value,
      "aria-controls": _(o).open.value ? _(s) : void 0,
      "data-state": _(o).open.value ? "open" : "closed",
      disabled: _(Ba)(l.value, t.as, t.asChild),
      "data-disabled": l.value ? "" : void 0,
      "aria-disabled": l.value ?? void 0,
      onClick: u[0] || (u[0] = (f) => _(o).onOpenChange(!_(o).open.value)),
      onKeydown: Nt(a, ["down", "up"])
    }), {
      default: Y(() => [pe(c.$slots, "default")]),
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
}), Hv = jv;
function Uv(e) {
  const t = jn({ nonce: j() });
  return q(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
var Kv = /* @__PURE__ */ fe({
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
    const t = e, { forwardRef: n } = tt(), { nonce: r } = Or(t), i = Uv(r), o = bn();
    return (s, l) => (N(), le(Me, null, [te(_(Re), Ee({
      ...s.$attrs,
      ...t
    }, {
      ref: _(n),
      "data-reka-combobox-viewport": "",
      role: "presentation",
      style: {
        position: "relative",
        flex: _(o).isVirtual.value ? void 0 : 1,
        overflow: "auto"
      }
    }), {
      default: Y(() => [pe(s.$slots, "default")]),
      _: 3
    }, 16, ["style"]), te(_(Re), {
      as: "style",
      nonce: _(i)
    }, {
      default: Y(() => [...l[0] || (l[0] = [en(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), Wv = Kv;
const [zv, Ym] = /* @__PURE__ */ st("CheckboxGroupRoot"), [Gv, Xm] = /* @__PURE__ */ st("FieldRoot");
var Yv = /* @__PURE__ */ fe({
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
    return tt(), (n, r) => (N(), re(_(Re), Ee(t, { onMousedown: r[0] || (r[0] = (i) => {
      !i.defaultPrevented && i.detail > 1 && i.preventDefault();
    }) }), {
      default: Y(() => [pe(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Xv = Yv;
function us(e) {
  return e === "indeterminate";
}
function Cu(e) {
  return us(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function Su(e, t) {
  let n = 0;
  for (const r of e) zt(t, r) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function Jv(e, t, n, r) {
  const i = e.filter((s) => !n(s)), o = t.filter((s) => !zt(i, s));
  if (Su(e, t) !== !0) {
    const s = [...t];
    for (const l of i) {
      if (!fr(r) && s.length >= r) break;
      zt(s, l) || s.push(l);
    }
    if (s.length !== t.length) return s;
  }
  return o;
}
function Zv(e, t, n) {
  const r = e.modelValue !== void 0;
  let i = !1;
  const o = /* @__PURE__ */ kn(e, "modelValue", t, {
    defaultValue: n,
    passive: !r,
    shouldEmit: () => !i
  });
  return r ? o : (ue(o, (s) => {
    i = !1, e.modelValue !== void 0 && ce(s) !== ce(e.modelValue) && (i = !0, o.value = e.modelValue);
  }, { flush: "post" }), q({
    get: () => e.modelValue !== void 0 ? e.modelValue : o.value,
    set: (s) => o.value = s
  }));
}
const [Qv, em] = /* @__PURE__ */ st("CheckboxRoot");
let tm = 0;
var nm = /* @__PURE__ */ fe({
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
    const n = e, r = t, { forwardRef: i, currentElement: o } = tt(), s = zv(null), l = q(() => !!(s && n.parent)), a = () => !!(s != null && s.allValues.value && !n.parent), c = yt(a() ? yn(void 0, "reka-checkbox") : void 0), u = Gv(null), f = Zv(n, r, n.defaultValue ?? n.falseValue), h = q(() => {
      const D = s == null ? void 0 : s.max.value;
      if (fr(D) || l.value) return !1;
      const K = s.modelValue.value ?? [];
      return !zt(K, n.value) && K.length >= D;
    }), d = q(() => !!(s != null && s.disabled.value || n.disabled || u != null && u.disabled.value)), p = q(() => d.value || h.value), v = { value: !!u && !s }, b = q(() => n.id ?? (v.value ? u == null ? void 0 : u.fieldId.value : c.value)), w = q(() => n.name ?? (u == null ? void 0 : u.name.value)), m = q(() => u ? n.required || u.required.value : n.required), g = q(() => Xt(f.value, n.trueValue)), x = q(() => fr(s == null ? void 0 : s.modelValue.value) ? f.value === "indeterminate" ? "indeterminate" : g.value : l.value ? Su(s.allValues.value ?? [], s.modelValue.value) : zt(s.modelValue.value, n.value));
    function A(D) {
      if (p.value) return;
      const K = typeof D == "boolean" ? D : void 0;
      if (K !== void 0 && x.value === K) return;
      const de = K ?? x.value !== !0;
      if (fr(s == null ? void 0 : s.modelValue.value))
        f.value === "indeterminate" ? f.value = K === !1 ? n.falseValue : n.trueValue : f.value = g.value ? n.falseValue : n.trueValue;
      else {
        let X = [...s.modelValue.value || []];
        if (l.value) {
          const ge = z().filter((Ce) => Ce.disabled()), xe = (Ce) => ge.some((Ne) => Xt(Ne.value(), Ce)), at = s.allValues.value ?? [], lt = Jv(at, X, xe, s.max.value);
          if (K === !0 && lt.length <= X.length) return;
          X = K === !1 && x.value !== !0 ? X.filter((Ce) => xe(Ce) || !zt(at, Ce)) : lt;
        } else if (zt(X, n.value)) {
          const ge = X.findIndex((xe) => Xt(xe, n.value));
          X.splice(ge, 1);
        } else X.push(n.value);
        s.modelValue.value = X;
      }
      v.value && (u == null || u.handleControlInput({ value: de }));
    }
    v.value && ue(x, (D) => {
      u == null || u.reportControlState({ filled: D === !0 });
    });
    const R = Wa(o), I = Kd(), $ = Bo(), O = q(() => {
      var D;
      if (!$["aria-label"])
        return b.value && o.value ? (D = document.querySelector(`[for="${b.value}"]`)) == null ? void 0 : D.innerText : void 0;
    });
    function W() {
      const D = (K, de) => [K, de].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": D($["aria-labelledby"], v.value ? u == null ? void 0 : u.labelId.value : void 0),
        "aria-describedby": D($["aria-describedby"], u == null ? void 0 : u.describedBy.value),
        "aria-invalid": $["aria-invalid"] ?? ((u == null ? void 0 : u.invalid.value) || void 0)
      };
    }
    function ae() {
      u == null || u.handleControlFocus();
    }
    function he() {
      v.value ? u == null || u.handleControlBlur() : u == null || u.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let be;
    Be(() => {
      v.value && (be = u == null ? void 0 : u.registerControl({
        id: () => b.value,
        element: () => o.value,
        getValue: () => x.value,
        required: () => n.required,
        isFilled: (D) => D === !0
      }));
    }), Dt(() => be == null ? void 0 : be());
    function z() {
      const D = s.allValues.value ?? [];
      return [...s.items].filter((K) => zt(D, K.value()));
    }
    const we = q(() => l.value && z().map((D) => D.id()).filter(Boolean).join(" ") || void 0);
    if (s) {
      const D = s.items, K = {
        value: () => n.value,
        disabled: () => d.value,
        id: () => b.value
      };
      let de = c.value;
      Be(() => {
        a() && D.add(K);
      }), ue(a, (X) => {
        X ? (de ?? (de = `reka-checkbox-late-${++tm}`), c.value = de, D.add(K)) : (c.value = void 0, D.delete(K));
      }), Dt(() => D.delete(K));
    }
    const oe = em({
      disabled: d,
      state: x
    });
    return Oi("checkbox", oe, n, o, A), (D, K) => {
      var de, X, ge;
      return N(), le(Me, null, [(N(), re(ua((de = _(s)) != null && de.rovingFocus.value ? _(s).RovingFocusItem : _(Re)), Ee({
        ...(X = _(u)) == null ? void 0 : X.dataAttributes.value,
        "aria-controls": we.value,
        ...D.$attrs,
        ..._(I),
        ...W()
      }, {
        id: b.value,
        ref: _(i),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": _(us)(x.value) ? "mixed" : x.value,
        "aria-required": m.value,
        "aria-label": D.$attrs["aria-label"] || O.value,
        "data-state": _(Cu)(x.value),
        "aria-disabled": p.value ? "true" : void 0,
        "data-disabled": d.value ? "" : void 0,
        disabled: _(Ba)(d.value, n.as, n.asChild),
        focusable: (ge = _(s)) != null && ge.rovingFocus.value ? !d.value : void 0,
        onKeydown: Nt(Bt(() => {
        }, ["prevent"]), ["enter"]),
        onClick: A,
        onFocus: ae,
        onBlur: he
      }), {
        default: Y(() => [pe(D.$slots, "default", {
          modelValue: _(f),
          state: x.value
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
      ])), !_(s) && w.value && _(R) ? (N(), re(_(au), Ee({
        key: 0,
        type: "checkbox",
        checked: !!x.value,
        name: w.value,
        value: e.value,
        disabled: d.value,
        required: m.value
      }, _(I)), null, 16, [
        "checked",
        "name",
        "value",
        "disabled",
        "required"
      ])) : Ve("v-if", !0)], 64);
    };
  }
}), rm = nm, im = /* @__PURE__ */ fe({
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
    const { forwardRef: t } = tt(), n = Qv();
    return (r, i) => (N(), re(_(Zo), { present: e.forceMount || _(us)(_(n).state.value) || _(n).state.value === !0 }, {
      default: Y(() => [te(_(Re), Ee({
        ref: _(t),
        "data-state": _(Cu)(_(n).state.value),
        "data-disabled": _(n).disabled.value ? "" : void 0,
        style: { pointerEvents: "none" },
        "as-child": e.asChild,
        as: e.as
      }, r.$attrs), {
        default: Y(() => [pe(r.$slots, "default")]),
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
}), om = im;
const Jn = Object.freeze({
  searchable: !0,
  grouped: !0,
  clearable: !0,
  multiple: !1,
  placeholder: "انتخاب کنید"
}), sm = ["width", "height"], lm = ["innerHTML"], am = ["href"], dr = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = Yt("carvanak-icons", typeof icons > "u" ? null : icons);
    return (n, r) => (N(), le("svg", {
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
      _(t) ? (N(), le("g", {
        key: 0,
        innerHTML: Object.hasOwn(_(t), e.name) ? _(t)[e.name] : null
      }, null, 8, lm)) : (N(), le("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, am))
    ], 8, sm));
  }
};
function gl(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const um = {
  key: 0,
  class: "lab-caption"
}, cm = ["disabled", "onClick"], fm = ["disabled"], dm = { key: 0 }, pm = { key: 1 }, hm = {
  key: 0,
  class: "lab-choice option-check",
  "aria-hidden": "true",
  inert: ""
}, vm = {
  __name: "ComboBox",
  props: /* @__PURE__ */ Qr({
    showLabel: Boolean,
    label: String,
    options: Array,
    searchable: { type: Boolean, default: Jn.searchable },
    multiple: { type: Boolean, default: Jn.multiple },
    grouped: { type: Boolean, default: Jn.grouped },
    clearable: { type: Boolean, default: Jn.clearable },
    disabled: Boolean,
    required: Boolean,
    loading: Boolean,
    max: Number,
    navigation: Boolean,
    placeholder: { default: Jn.placeholder }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ Qr(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, r = j(), i = j(document.documentElement.dir || "rtl"), o = j(!1), s = j(!1);
    Be(() => {
      var w, m, g, x;
      i.value = getComputedStyle(r.value.$el.closest(".lab-combo").parentElement).direction, o.value = !!((m = (w = r.value) == null ? void 0 : w.$el) != null && m.closest(".page-size")), s.value = !!((x = (g = r.value) == null ? void 0 : g.$el) != null && x.closest("dialog"));
    });
    const l = Ho(e, "modelValue"), a = t, c = j(""), u = q(
      () => n.options.map(
        (w) => typeof w == "string" ? { label: w, value: w } : w
      )
    ), f = q(
      () => n.multiple ? l.value ?? [] : [l.value]
    ), h = q(() => {
      const w = /* @__PURE__ */ new Map();
      for (const m of u.value) {
        if (!gl(m.label).includes(gl(c.value))) continue;
        const g = n.grouped ? m.group || "سایر" : "";
        w.has(g) || w.set(g, []), w.get(g).push(m);
      }
      return Array.from(w);
    });
    function d(w) {
      var m;
      return ((m = u.value.find((g) => g.value === w)) == null ? void 0 : m.label) ?? "";
    }
    function p(w) {
      n.navigation ? a("navigate", w) : l.value = w, c.value = "";
    }
    function v(w) {
      c.value = w, a("search", w);
    }
    function b() {
      n.multiple && !c.value && p(f.value.slice(0, -1));
    }
    return (w, m) => (N(), le(Me, null, [
      e.showLabel ? (N(), le("span", um, ke(e.label), 1)) : Ve("", !0),
      te(_(xv), {
        class: "lab-combo",
        dir: i.value,
        multiple: e.multiple,
        "model-value": l.value,
        disabled: e.disabled,
        "open-on-click": "",
        "ignore-filter": "",
        "onUpdate:modelValue": p,
        "onUpdate:open": m[2] || (m[2] = (g) => !g && v(""))
      }, {
        default: Y(() => [
          te(_(Cv), {
            ref_key: "anchor",
            ref: r,
            class: "lab-anchor"
          }, {
            default: Y(() => [
              e.multiple ? (N(!0), le(Me, { key: 0 }, ar(f.value, (g) => (N(), le("button", {
                key: g,
                class: "lab-token",
                type: "button",
                disabled: e.disabled,
                onClick: Bt((x) => p(f.value.filter((A) => A !== g)), ["stop"])
              }, ke(d(g)) + " × ", 9, cm))), 128)) : Ve("", !0),
              te(_(kv), {
                "aria-label": e.label,
                "aria-required": e.required,
                readonly: !e.searchable,
                "display-value": e.multiple ? () => "" : d,
                placeholder: e.multiple && f.value.length ? "" : e.placeholder,
                onInput: m[0] || (m[0] = (g) => v(g.target.value)),
                onKeydown: Nt(b, ["backspace"])
              }, null, 8, ["aria-label", "aria-required", "readonly", "display-value", "placeholder"]),
              e.clearable && f.value.some((g) => g != null) ? (N(), le("button", {
                key: 1,
                type: "button",
                "aria-label": "پاک کردن انتخاب",
                disabled: e.disabled,
                onClick: m[1] || (m[1] = Bt((g) => p(e.multiple ? [] : null), ["stop"]))
              }, " × ", 8, fm)) : Ve("", !0),
              te(_(Hv), { "aria-label": "گزینه‌ها" }, {
                default: Y(() => [
                  te(dr, {
                    name: "chevron-down",
                    size: 16
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 512),
          te(_(Vv), { disabled: s.value }, {
            default: Y(() => [
              te(_(Tv), {
                class: Mt(["lab-popup lab-options", { "lab-page-options": o.value }]),
                dir: i.value,
                position: "popper",
                "side-offset": 5,
                "collision-padding": 10
              }, {
                default: Y(() => [
                  te(_(Wv), null, {
                    default: Y(() => [
                      e.loading ? (N(), le("p", dm, "در حال بارگذاری…")) : h.value.length ? (N(!0), le(Me, { key: 2 }, ar(h.value, ([g, x]) => (N(), re(_(Rv), { key: g }, {
                        default: Y(() => [
                          g ? (N(), re(_(Bv), { key: 0 }, {
                            default: Y(() => [
                              en(ke(g), 1)
                            ]),
                            _: 2
                          }, 1024)) : Ve("", !0),
                          (N(!0), le(Me, null, ar(x, (A) => (N(), re(_(qv), {
                            key: A.value,
                            value: A.value,
                            disabled: A.disabled || !!(e.multiple && e.max && f.value.length >= e.max && !f.value.includes(A.value))
                          }, {
                            default: Y(() => [
                              e.multiple ? (N(), le("span", hm, [
                                te(_(rm), {
                                  as: "span",
                                  tabindex: "-1",
                                  "model-value": f.value.includes(A.value)
                                }, {
                                  default: Y(() => [
                                    te(_(om), null, {
                                      default: Y(() => [
                                        te(dr, {
                                          name: "check",
                                          size: 14
                                        })
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["model-value"])
                              ])) : Ve("", !0),
                              en(" " + ke(A.label), 1),
                              !o.value && !e.multiple ? (N(), re(_(Dv), { key: 1 }, {
                                default: Y(() => [
                                  te(dr, {
                                    name: "check",
                                    size: 14
                                  })
                                ]),
                                _: 1
                              })) : Ve("", !0)
                            ]),
                            _: 2
                          }, 1032, ["value", "disabled"]))), 128))
                        ]),
                        _: 2
                      }, 1024))), 128)) : (N(), le("p", pm, "نتیجه‌ای پیدا نشد"))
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
}, mm = {
  __name: "SelectBox",
  setup(e) {
    const t = j(), n = yt([]), r = j(), i = j(""), o = j(!1), s = j(!1);
    let l = "";
    function a() {
      var p, v, b;
      const u = (p = t.value) == null ? void 0 : p.querySelector("select");
      if (!u) return;
      const f = Array.from(u.options, (w, m) => ({ label: w.label, value: m, disabled: w.disabled })), h = JSON.stringify(f);
      h !== l && (n.value = f, l = h), r.value = u.selectedIndex < 0 ? null : u.selectedIndex, o.value = u.disabled, s.value = u.required && !u.value;
      const d = u.closest("label");
      i.value = u.getAttribute("aria-label") || ((b = (v = d == null ? void 0 : d.firstChild) == null ? void 0 : v.textContent) == null ? void 0 : b.trim()) || u.name || "انتخاب";
    }
    function c(u) {
      const f = t.value.querySelector("select");
      f.selectedIndex = u, f.dispatchEvent(new Event("change", { bubbles: !0 })), Ie(a);
    }
    return Be(a), pn(a), (u, f) => (N(), le("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      rt("span", {
        hidden: "",
        onChange: a,
        onInvalidCapture: f[0] || (f[0] = Bt((h) => {
          var d;
          return (d = t.value.querySelector("input")) == null ? void 0 : d.focus();
        }, ["prevent"]))
      }, [
        pe(u.$slots, "default")
      ], 32),
      te(vm, {
        label: i.value,
        options: n.value,
        disabled: o.value,
        required: s.value,
        searchable: n.value.length > 6,
        grouped: !1,
        clearable: !1,
        "model-value": r.value,
        "onUpdate:modelValue": c
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, gm = { class: "ck-field" }, ym = ["aria-required", "id", "aria-describedby", "aria-invalid"], bm = ["value"], wm = ["aria-required", "id", "aria-describedby", "aria-invalid"], xm = ["aria-required", "id", "aria-describedby", "aria-invalid"], _m = ["id", "role"], Cm = { key: 1 }, tr = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ Qr({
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
    const t = Ho(e, "modelValue"), n = ra();
    return (r, i) => (N(), le("div", gm, [
      te(_(Xv), { for: _(n) }, {
        default: Y(() => [
          en(ke(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (N(), re(mm, { key: 0 }, {
        default: Y(() => [
          Zn(rt("select", Ee(r.$attrs, {
            "aria-required": !!r.$attrs.required || r.$attrs.required === "",
            id: _(n),
            "onUpdate:modelValue": i[0] || (i[0] = (o) => t.value = o),
            "aria-describedby": _(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (N(!0), le(Me, null, ar(e.options, (o) => (N(), le("option", {
              key: o,
              value: o
            }, ke(o), 9, bm))), 128))
          ], 16, ym), [
            [Da, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? Zn((N(), le("textarea", Ee({ key: 1 }, r.$attrs, {
        "aria-required": !!r.$attrs.required || r.$attrs.required === "",
        id: _(n),
        "onUpdate:modelValue": i[1] || (i[1] = (o) => t.value = o),
        "aria-describedby": _(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, wm)), [
        [fo, t.value]
      ]) : Zn((N(), le("input", Ee({ key: 2 }, r.$attrs, {
        "aria-required": !!r.$attrs.required || r.$attrs.required === "",
        id: _(n),
        "onUpdate:modelValue": i[2] || (i[2] = (o) => t.value = o),
        "aria-describedby": _(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, xm)), [
        [Hf, t.value]
      ]),
      pe(r.$slots, "action", { id: _(n) }),
      Zn(rt("small", {
        id: _(n) + "-hint",
        class: Mt({ "ck-error": e.error }),
        role: e.error ? "alert" : e.help ? "status" : void 0
      }, [
        !e.error && e.help ? pe(r.$slots, "hintIcon", { key: 0 }) : Ve("", !0),
        en(ke(e.error || e.help), 1),
        e.counter && !e.error && r.$attrs.maxlength ? (N(), le("span", Cm, ke(String(t.value ?? "").length) + " از " + ke(r.$attrs.maxlength) + " نویسه", 1)) : Ve("", !0)
      ], 10, _m), [
        [$a, e.error || e.help || e.counter]
      ])
    ]));
  }
}), Zi = Object.freeze({
  tone: "primary",
  variant: "solid",
  size: "md",
  state: "normal"
}), Sm = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], Em = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Eu = {
  __name: "Button",
  props: {
    type: { default: "button" },
    tone: { default: Zi.tone },
    variant: { default: Zi.variant },
    size: { default: Zi.size },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, n) => (N(), le("button", {
      type: e.type,
      class: Mt(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (N(), le("span", Em)) : pe(t.$slots, "icon", { key: 1 }),
      pe(t.$slots, "default")
    ], 10, Sm));
  }
}, yl = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ Qr({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Ho(e, "modelValue"), n = j(!1);
    return ue(t, (r) => {
      r || (n.value = !1);
    }), (r, i) => (N(), re(tr, Ee({
      modelValue: t.value,
      "onUpdate:modelValue": i[1] || (i[1] = (o) => t.value = o)
    }, r.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: Y(({ id: o }) => [
        te(Eu, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": o,
          "aria-pressed": n.value,
          onClick: i[0] || (i[0] = (s) => n.value = !n.value)
        }, {
          default: Y(() => [
            te(dr, {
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
}), Om = ["autocomplete"], Am = { key: 0 }, Tm = { key: 1 }, Im = {
  key: 2,
  class: "account-name"
}, Pm = ["role"], Rm = ["href"], Fm = ["href"], km = {
  __name: "AuthPages",
  props: {
    id: String,
    request: Function,
    en: Boolean
  },
  setup(e) {
    const t = e, n = (b, w) => t.en ? w : b, r = j(!1), i = j(!1), o = j(""), s = j(""), l = j(""), a = j(""), c = j(!1), u = j(""), f = j(""), h = j(""), d = q(() => l.value.trim().replace(/[۰-۹٠-٩]/g, (b) => String(b.charCodeAt(0) & 15))), p = q(() => {
      if (t.id !== "signup") return {};
      const b = {}, w = (m) => new TextEncoder().encode(m).length;
      for (const [m, g] of Object.entries({
        firstName: o.value,
        lastName: s.value
      }))
        (!new RegExp("\\p{L}", "u").test(g) || new RegExp("\\p{Cc}", "u").test(g.trim())) && (b[m] = m === "firstName" ? n("نام را وارد کنید.", "Enter a first name.") : n("نام خانوادگی را وارد کنید.", "Enter a last name."));
      return w(o.value.trim() + " " + s.value.trim()) > 150 && (b.lastName = n(
        "نام و نام خانوادگی بیش از حد طولانی است.",
        "Full name is too long."
      )), /^09[0-9]{9}$/.test(d.value) || (b.phone = n("شماره همراه ۱۱ رقمی را با ۰۹ وارد کنید.", "Enter an 11-digit mobile number starting with 09.")), (Array.from(f.value).length < 12 || w(f.value) > 256) && (b.password = n(
        "حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت وارد کنید.",
        "Use at least 12 characters and at most 256 bytes."
      )), a.value ? a.value !== f.value && (b.confirmPassword = n(
        "تکرار رمز عبور با رمز عبور یکسان نیست.",
        "Passwords do not match."
      )) : b.confirmPassword = n(
        "رمز عبور را دوباره وارد کنید.",
        "Repeat your password."
      ), b;
    });
    async function v(b) {
      var m;
      if (r.value) return;
      i.value = !1, c.value = !0;
      const w = Object.keys(p.value)[0];
      if (w) {
        (m = b.target.elements.namedItem(w)) == null || m.focus();
        return;
      }
      {
        const g = b.target.querySelector("input:invalid");
        if (g) {
          h.value = g.type === "email" ? n("نشانی ایمیل معتبر وارد کنید.", "Enter a valid email address.") : n("رمز عبور را با طول مجاز وارد کنید.", "Enter a valid password."), g.focus();
          return;
        }
      }
      if (t.request) {
        r.value = !0;
        try {
          h.value = await t.request({
            firstName: o.value.trim(),
            lastName: s.value.trim(),
            phone: d.value,
            confirmPassword: a.value,
            email: u.value.trim(),
            password: f.value
          }), !h.value && t.id === "signup" && (o.value = s.value = l.value = u.value = f.value = a.value = "", c.value = !1, i.value = !0, h.value = n("درخواست بررسی شد. حساب جدید پس از تأیید مدیر فعال می‌شود.", "New accounts require administrator approval before sign-in."));
        } catch {
          h.value = n(
            "اتصال برقرار نشد. دوباره تلاش کنید.",
            "Connection failed. Try again."
          );
        } finally {
          r.value = !1;
        }
        return;
      }
      i.value = !0, h.value = "نمونه با موفقیت تأیید شد.", c.value = !1, a.value = f.value = "";
    }
    return (b, w) => (N(), le("form", {
      class: Mt(["suite auth-preview", { "signup-form": e.id === "signup" }]),
      autocomplete: e.request ? "on" : "off",
      novalidate: "",
      onSubmit: Bt(v, ["prevent"]),
      onInput: w[6] || (w[6] = (m) => h.value = "")
    }, [
      rt("h2", null, ke(e.id === "login" ? n("ورود به کاروانک", "Sign in to Carvanak") : n("ایجاد حساب کاربری", "Create account")), 1),
      e.request && e.id === "signup" ? (N(), le("small", Am, ke(n("ورود پس از تأیید مدیر امکان‌پذیر است.", "Sign-in requires administrator approval.")), 1)) : e.request ? Ve("", !0) : (N(), le("small", Tm, "نمونهٔ محلی · از اطلاعات آزمایشی استفاده کنید.")),
      e.id === "signup" ? (N(), le("div", Im, [
        te(tr, {
          label: n("نام", "First name"),
          autocomplete: "given-name",
          name: "firstName",
          required: "",
          modelValue: o.value,
          "onUpdate:modelValue": w[0] || (w[0] = (m) => o.value = m),
          error: c.value ? p.value.firstName : ""
        }, null, 8, ["label", "modelValue", "error"]),
        te(tr, {
          label: n("نام خانوادگی", "Last name"),
          autocomplete: "family-name",
          name: "lastName",
          required: "",
          modelValue: s.value,
          "onUpdate:modelValue": w[1] || (w[1] = (m) => s.value = m),
          error: c.value ? p.value.lastName : ""
        }, null, 8, ["label", "modelValue", "error"])
      ])) : Ve("", !0),
      te(tr, {
        label: n("ایمیل", "Email"),
        autocomplete: "username",
        name: "email",
        type: "email",
        placeholder: "name@example.com",
        dir: "ltr",
        required: "",
        modelValue: u.value,
        "onUpdate:modelValue": w[2] || (w[2] = (m) => u.value = m)
      }, null, 8, ["label", "modelValue"]),
      e.id === "signup" ? (N(), re(tr, {
        key: 3,
        label: n("شماره همراه", "Mobile number"),
        name: "phone",
        type: "tel",
        autocomplete: "tel-national",
        dir: "ltr",
        placeholder: "09xxxxxxxxx",
        required: "",
        modelValue: l.value,
        "onUpdate:modelValue": w[3] || (w[3] = (m) => l.value = m),
        error: c.value ? p.value.phone : ""
      }, null, 8, ["label", "modelValue", "error"])) : Ve("", !0),
      te(yl, {
        label: n("رمز عبور", "Password"),
        name: "password",
        "show-label": n("نمایش رمز عبور", "Show password"),
        autocomplete: e.id === "signup" ? "new-password" : "current-password",
        required: "",
        minlength: e.id === "signup" ? 12 : 1,
        help: e.id === "signup" ? n("حداقل ۱۲ نویسه", "At least 12 characters") : "",
        error: c.value ? p.value.password : "",
        modelValue: f.value,
        "onUpdate:modelValue": w[4] || (w[4] = (m) => f.value = m)
      }, null, 8, ["label", "show-label", "autocomplete", "minlength", "help", "error", "modelValue"]),
      e.id === "signup" ? (N(), re(yl, {
        key: 4,
        name: "confirmPassword",
        label: n("تکرار رمز عبور", "Repeat password"),
        "show-label": n("نمایش تکرار رمز عبور", "Show repeated password"),
        autocomplete: "new-password",
        required: "",
        error: c.value || a.value ? p.value.confirmPassword : "",
        modelValue: a.value,
        "onUpdate:modelValue": w[5] || (w[5] = (m) => a.value = m)
      }, null, 8, ["label", "show-label", "error", "modelValue"])) : Ve("", !0),
      te(Eu, {
        class: Mt({ "signup-submit": e.id === "signup" }),
        type: "submit",
        busy: r.value
      }, {
        default: Y(() => [
          en(ke(e.id === "login" ? n("ورود", "Sign in") : n("ایجاد حساب کاربری", "Create account")), 1)
        ]),
        _: 1
      }, 8, ["class", "busy"]),
      h.value ? (N(), le("output", {
        key: 5,
        role: i.value ? "status" : "alert"
      }, ke(h.value), 9, Pm)) : Ve("", !0),
      e.request ? (N(), le("a", {
        key: 6,
        href: e.id === "signup" ? "/admin" : "/admin/signup"
      }, ke(e.id === "signup" ? n("ورود به حساب کاربری", "Sign in") : n("ایجاد حساب کاربری", "Create account")), 9, Rm)) : (N(), le("a", {
        key: 7,
        href: e.id === "login" ? "#signup" : "#login"
      }, ke(e.id === "login" ? "ایجاد حساب کاربری" : "بازگشت به ورود"), 9, Fm))
    ], 42, Om));
  }
}, Mm = { class: "status-art" }, qm = {
  viewBox: "0 0 180 104",
  width: "216",
  "aria-hidden": "true"
}, $m = {
  transform: "translate(40 4)",
  "stroke-width": "4",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, Dm = ["d"], Lm = { key: 0 }, Bm = ["href"], Nm = {
  __name: "StatusPage",
  props: { id: String, home: String, en: Boolean },
  setup(e) {
    const t = {
      403: [
        "Access restricted",
        "Use an account with permission to view this page."
      ],
      404: ["Page not found", "The page may have moved or been removed."],
      500: [
        "Server error",
        "Try again later. Contact support if the problem persists."
      ],
      503: ["Temporarily unavailable", "Please try again in a few minutes."],
      development: ["Under construction", "Other sections are still available."]
    }, n = {
      403: [
        "دسترسی محدود است",
        "برای دیدن این بخش با حساب مجاز وارد شوید.",
        "M33 37V25a17 17 0 0 1 34 0v12M25 37h50v40H25zM50 53v9"
      ],
      404: [
        "این مسیر پیدا نشد",
        "ممکن است نشانی تغییر کرده یا صفحه حذف شده باشد.",
        "M16 25h45v38H16zM29 36h17M29 46h8M73 69l14 14M77 56a16 16 0 1 1-32 0 16 16 0 0 1 32 0"
      ],
      500: [
        "پاسخ سرور ناقص بود",
        "کمی بعد دوباره تلاش کنید. اگر خطا تکرار شد به پشتیبانی اطلاع دهید.",
        "M16 18h68v24H16zM16 58h68v24H16zM27 30h5M27 70h5M58 25l10 10M68 25 58 35"
      ],
      503: [
        "موقتاً در دسترس نیستیم",
        "سرویس در حال بازیابی است. چند دقیقهٔ دیگر دوباره امتحان کنید.",
        "M33 70H23a14 14 0 0 1 0-28 29 29 0 0 1 57 0 14 14 0 0 1 0 28H67M49 42v17l11 6M72 59a22 22 0 1 1-44 0 22 22 0 0 1 44 0"
      ],
      development: [
        "در حال ساخت این بخش هستیم",
        "تا آماده شدن این قابلیت، بخش‌های دیگر در دسترس‌اند.",
        "M15 74h70M23 74V52h17v22M42 74V35h17v39M61 74V20h17v54"
      ]
    };
    return (r, i) => (N(), le("div", Mm, [
      (N(), le("svg", qm, [
        i[1] || (i[1] = rt("circle", {
          cx: "90",
          cy: "52",
          r: "51",
          fill: "var(--primary-soft)"
        }, null, -1)),
        rt("g", $m, [
          rt("path", {
            d: n[e.id][2],
            stroke: "var(--primary-text)"
          }, null, 8, Dm),
          i[0] || (i[0] = rt("path", {
            d: "M-17 36h14m-7-7v14M93 70h12m-6-6v12",
            stroke: "var(--accent)"
          }, null, -1))
        ])
      ])),
      e.id !== "development" ? (N(), le("strong", Lm, ke(e.id), 1)) : Ve("", !0),
      rt("h2", null, ke((e.en ? t : n)[e.id][0]), 1),
      rt("p", null, ke((e.en ? t : n)[e.id][1]), 1),
      rt("a", {
        href: e.home || (e.id === "403" ? "#login" : "#table")
      }, ke(e.home ? e.en ? "Back to administration" : "بازگشت به پنل مدیریت" : e.id === "403" ? "ورود با حساب دیگر" : "بازگشت به فهرست"), 9, Bm)
    ]));
  }
}, Vm = { class: "access" }, jm = ["aria-pressed", "aria-label"], Hm = {
  __name: "Access",
  setup(e) {
    const t = document.body.dataset.mode, n = t === "signup", r = document.documentElement.lang === "en", i = (l, a) => r ? a : l, o = j(localStorage.getItem("admin-theme") === "dark");
    Lt(() => {
      document.body.classList.toggle("dark", o.value), localStorage.setItem("admin-theme", o.value ? "dark" : "light");
    });
    async function s({ firstName: l, lastName: a, phone: c, email: u, password: f, confirmPassword: h }) {
      const d = await fetch(n ? "/admin/signup" : "/login", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
        body: JSON.stringify(
          n ? { firstName: l, lastName: a, phone: c, email: u, password: f, confirmPassword: h } : { Email: u, Password: f }
        )
      });
      return d.status === 204 ? (n || location.replace("/admin"), "") : d.status === 429 ? i(
        "کمی صبر کنید و دوباره تلاش کنید.",
        "Please wait before trying again."
      ) : d.status >= 500 ? i(
        "سرویس در دسترس نیست. دوباره تلاش کنید.",
        "Service unavailable. Try again."
      ) : n ? i(
        "ایجاد حساب کاربری ممکن نشد. اطلاعات فرم را بررسی کنید.",
        "Check the account details."
      ) : i("ایمیل یا رمز عبور درست نیست.", "Incorrect email or password.");
    }
    return (l, a) => (N(), le("main", Vm, [
      rt("button", {
        class: "icon outline",
        "aria-pressed": o.value,
        "aria-label": i("تغییر روشنایی", "Toggle theme"),
        onClick: a[0] || (a[0] = (c) => o.value = !o.value)
      }, [
        te(dr, {
          name: o.value ? "sun" : "moon"
        }, null, 8, ["name"])
      ], 8, jm),
      n || _(t) === "login" ? (N(), re(km, {
        key: 0,
        id: _(t),
        request: s,
        en: r
      }, null, 8, ["id"])) : (N(), re(Nm, {
        key: 1,
        id: _(t),
        en: r,
        home: "/admin"
      }, null, 8, ["id"]))
    ]));
  }
};
Xf(Hm).mount("#lab");
