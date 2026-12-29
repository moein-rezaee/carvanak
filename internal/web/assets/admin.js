var Df = Object.defineProperty;
var pr = (e) => {
  throw TypeError(e);
};
var Nf = (e, t, n) => t in e ? Df(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Zt = (e, t, n) => Nf(e, typeof t != "symbol" ? t + "" : t, n), Lf = (e, t, n) => t.has(e) || pr("Cannot " + n);
var ia = (e, t, n) => (Lf(e, t, "read from private field"), n ? n.call(e) : t.get(e)), hr = (e, t, n) => t.has(e) ? pr("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function $s(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const lt = {}, Nl = [], yn = () => {
}, _u = () => !1, ji = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Es = (e) => e.startsWith("onUpdate:"), xt = Object.assign, Os = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Ff = Object.prototype.hasOwnProperty, it = (e, t) => Ff.call(e, t), Me = Array.isArray, Ll = (e) => Ra(e) === "[object Map]", Xl = (e) => Ra(e) === "[object Set]", gr = (e) => Ra(e) === "[object Date]", We = (e) => typeof e == "function", gt = (e) => typeof e == "string", un = (e) => typeof e == "symbol", ut = (e) => e !== null && typeof e == "object", Gu = (e) => (ut(e) || We(e)) && We(e.then) && We(e.catch), Ju = Object.prototype.toString, Ra = (e) => Ju.call(e), Bf = (e) => Ra(e).slice(8, -1), Yu = (e) => Ra(e) === "[object Object]", Is = (e) => gt(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, va = /* @__PURE__ */ $s(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), zi = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, Uf = /-\w/g, Ht = zi(
  (e) => e.replace(Uf, (t) => t.slice(1).toUpperCase())
), jf = /\B([A-Z])/g, Vn = zi(
  (e) => e.replace(jf, "-$1").toLowerCase()
), Hi = zi((e) => e.charAt(0).toUpperCase() + e.slice(1)), ma = zi(
  (e) => e ? `on${Hi(e)}` : ""
), Bt = (e, t) => !Object.is(e, t), ni = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Xu = (e, t, n, l = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: l,
    value: n
  });
}, mi = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, zf = (e) => {
  const t = gt(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let yr;
const Wi = () => yr || (yr = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function sn(e) {
  if (Me(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const l = e[n], a = gt(l) ? _f(l) : sn(l);
      if (a)
        for (const i in a)
          t[i] = a[i];
    }
    return t;
  } else if (gt(e) || ut(e))
    return e;
}
const Hf = /;(?![^(]*\))/g, Wf = /:([^]+)/, Kf = /\/\*[^]*?\*\//g;
function _f(e) {
  const t = {};
  return e.replace(Kf, "").split(Hf).forEach((n) => {
    if (n) {
      const l = n.split(Wf);
      l.length > 1 && (t[l[0].trim()] = l[1].trim());
    }
  }), t;
}
function at(e) {
  let t = "";
  if (gt(e))
    t = e;
  else if (Me(e))
    for (let n = 0; n < e.length; n++) {
      const l = at(e[n]);
      l && (t += l + " ");
    }
  else if (ut(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function wl(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !gt(t) && (e.class = at(t)), n && (e.style = sn(n)), e;
}
const Gf = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Jf = /* @__PURE__ */ $s(Gf);
function Zu(e) {
  return !!e || e === "";
}
function Yf(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let l = 0; n && l < e.length; l++)
    n = gl(e[l], t[l]);
  return n;
}
function gl(e, t) {
  if (e === t) return !0;
  let n = gr(e), l = gr(t);
  if (n || l)
    return n && l ? e.getTime() === t.getTime() : !1;
  if (n = un(e), l = un(t), n || l)
    return e === t;
  if (n = Me(e), l = Me(t), n || l)
    return n && l ? Yf(e, t) : !1;
  if (n = ut(e), l = ut(t), n || l) {
    if (!n || !l)
      return !1;
    const a = Object.keys(e).length, i = Object.keys(t).length;
    if (a !== i)
      return !1;
    for (const o in e) {
      const s = e.hasOwnProperty(o), u = t.hasOwnProperty(o);
      if (s && !u || !s && u || !gl(e[o], t[o]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function As(e, t) {
  return e.findIndex((n) => gl(n, t));
}
const Qu = (e) => !!(e && e.__v_isRef === !0), h = (e) => gt(e) ? e : e == null ? "" : Me(e) || ut(e) && (e.toString === Ju || !We(e.toString)) ? Qu(e) ? h(e.value) : JSON.stringify(e, ed, 2) : String(e), ed = (e, t) => Qu(t) ? ed(e, t.value) : Ll(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [l, a], i) => (n[bo(l, i) + " =>"] = a, n),
    {}
  )
} : Xl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => bo(n))
} : un(t) ? bo(t) : ut(t) && !Me(t) && !Yu(t) ? String(t) : t, bo = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    un(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Rt;
class td {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = Rt, !t && Rt && (this.index = (Rt.scopes || (Rt.scopes = [])).push(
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
      const n = Rt;
      try {
        return Rt = this, t();
      } finally {
        Rt = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Rt, Rt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (Rt = this.prevScope, this.prevScope = void 0);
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
function nd(e) {
  return new td(e);
}
function Zl() {
  return Rt;
}
function qa(e, t = !1) {
  Rt && Rt.cleanups.push(e);
}
let vt;
const ko = /* @__PURE__ */ new WeakSet();
class ld {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Rt && Rt.active && Rt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, ko.has(this) && (ko.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || id(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, br(this), od(this);
    const t = vt, n = rn;
    vt = this, rn = !0;
    try {
      return this.fn();
    } finally {
      sd(this), vt = t, rn = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Vs(t);
      this.deps = this.depsTail = void 0, br(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? ko.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ho(this) && this.run();
  }
  get dirty() {
    return Ho(this);
  }
}
let ad = 0, pa, ha;
function id(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = ha, ha = e;
    return;
  }
  e.next = pa, pa = e;
}
function Ps() {
  ad++;
}
function Ts() {
  if (--ad > 0)
    return;
  if (ha) {
    let t = ha;
    for (ha = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; pa; ) {
    let t = pa;
    for (pa = void 0; t; ) {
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
function od(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function sd(e) {
  let t, n = e.depsTail, l = n;
  for (; l; ) {
    const a = l.prevDep;
    l.version === -1 ? (l === n && (n = a), Vs(l), Xf(l)) : t = l, l.dep.activeLink = l.prevActiveLink, l.prevActiveLink = void 0, l = a;
  }
  e.deps = t, e.depsTail = n;
}
function Ho(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (rd(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function rd(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Sa) || (e.globalVersion = Sa, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ho(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = vt, l = rn;
  vt = e, rn = !0;
  try {
    od(e);
    const a = e.fn(e._value);
    (t.version === 0 || Bt(a, e._value)) && (e.flags |= 128, e._value = a, t.version++);
  } catch (a) {
    throw t.version++, a;
  } finally {
    vt = n, rn = l, sd(e), e.flags &= -3;
  }
}
function Vs(e, t = !1) {
  const { dep: n, prevSub: l, nextSub: a } = e;
  if (l && (l.nextSub = a, e.prevSub = void 0), a && (a.prevSub = l, e.nextSub = void 0), n.subs === e && (n.subs = l, !l && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      Vs(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Xf(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let rn = !0;
const ud = [];
function On() {
  ud.push(rn), rn = !1;
}
function In() {
  const e = ud.pop();
  rn = e === void 0 ? !0 : e;
}
function br(e) {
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
let Sa = 0;
class Zf {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Ki {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!vt || !rn || vt === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== vt)
      n = this.activeLink = new Zf(vt, this), vt.deps ? (n.prevDep = vt.depsTail, vt.depsTail.nextDep = n, vt.depsTail = n) : vt.deps = vt.depsTail = n, dd(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const l = n.nextDep;
      l.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = l), n.prevDep = vt.depsTail, n.nextDep = void 0, vt.depsTail.nextDep = n, vt.depsTail = n, vt.deps === n && (vt.deps = l);
    }
    return n;
  }
  trigger(t) {
    this.version++, Sa++, this.notify(t);
  }
  notify(t) {
    Ps();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Ts();
    }
  }
}
function dd(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let l = t.deps; l; l = l.nextDep)
        dd(l);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const pi = /* @__PURE__ */ new WeakMap(), ml = Symbol(
  ""
), Wo = Symbol(
  ""
), xa = Symbol(
  ""
);
function qt(e, t, n) {
  if (rn && vt) {
    let l = pi.get(e);
    l || pi.set(e, l = /* @__PURE__ */ new Map());
    let a = l.get(n);
    a || (l.set(n, a = new Ki()), a.map = l, a.key = n), a.track();
  }
}
function Sn(e, t, n, l, a, i) {
  const o = pi.get(e);
  if (!o) {
    Sa++;
    return;
  }
  const s = (u) => {
    u && u.trigger();
  };
  if (Ps(), t === "clear")
    o.forEach(s);
  else {
    const u = Me(e), d = u && Is(n);
    if (u && n === "length") {
      const r = Number(l);
      o.forEach((c, v) => {
        (v === "length" || v === xa || !un(v) && v >= r) && s(c);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), d && s(o.get(xa)), t) {
        case "add":
          u ? d && s(o.get("length")) : (s(o.get(ml)), Ll(e) && s(o.get(Wo)));
          break;
        case "delete":
          u || (s(o.get(ml)), Ll(e) && s(o.get(Wo)));
          break;
        case "set":
          Ll(e) && s(o.get(ml));
          break;
      }
  }
  Ts();
}
function Qf(e, t) {
  const n = pi.get(e);
  return n && n.get(t);
}
function Il(e) {
  const t = Xe(e);
  return t === e ? t : (qt(t, "iterate", xa), en(e) ? t : t.map(It));
}
function _i(e) {
  return qt(e = Xe(e), "iterate", xa), e;
}
const ev = {
  __proto__: null,
  [Symbol.iterator]() {
    return wo(this, Symbol.iterator, It);
  },
  concat(...e) {
    return Il(this).concat(
      ...e.map((t) => Me(t) ? Il(t) : t)
    );
  },
  entries() {
    return wo(this, "entries", (e) => (e[1] = It(e[1]), e));
  },
  every(e, t) {
    return wn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return wn(this, "filter", e, t, (n) => n.map(It), arguments);
  },
  find(e, t) {
    return wn(this, "find", e, t, It, arguments);
  },
  findIndex(e, t) {
    return wn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return wn(this, "findLast", e, t, It, arguments);
  },
  findLastIndex(e, t) {
    return wn(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return wn(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Co(this, "includes", e);
  },
  indexOf(...e) {
    return Co(this, "indexOf", e);
  },
  join(e) {
    return Il(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Co(this, "lastIndexOf", e);
  },
  map(e, t) {
    return wn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return oa(this, "pop");
  },
  push(...e) {
    return oa(this, "push", e);
  },
  reduce(e, ...t) {
    return kr(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return kr(this, "reduceRight", e, t);
  },
  shift() {
    return oa(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return wn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return oa(this, "splice", e);
  },
  toReversed() {
    return Il(this).toReversed();
  },
  toSorted(e) {
    return Il(this).toSorted(e);
  },
  toSpliced(...e) {
    return Il(this).toSpliced(...e);
  },
  unshift(...e) {
    return oa(this, "unshift", e);
  },
  values() {
    return wo(this, "values", It);
  }
};
function wo(e, t, n) {
  const l = _i(e), a = l[t]();
  return l !== e && !en(e) && (a._next = a.next, a.next = () => {
    const i = a._next();
    return i.done || (i.value = n(i.value)), i;
  }), a;
}
const tv = Array.prototype;
function wn(e, t, n, l, a, i) {
  const o = _i(e), s = o !== e && !en(e), u = o[t];
  if (u !== tv[t]) {
    const c = u.apply(e, i);
    return s ? It(c) : c;
  }
  let d = n;
  o !== e && (s ? d = function(c, v) {
    return n.call(this, It(c), v, e);
  } : n.length > 2 && (d = function(c, v) {
    return n.call(this, c, v, e);
  }));
  const r = u.call(o, d, l);
  return s && a ? a(r) : r;
}
function kr(e, t, n, l) {
  const a = _i(e);
  let i = n;
  return a !== e && (en(e) ? n.length > 3 && (i = function(o, s, u) {
    return n.call(this, o, s, u, e);
  }) : i = function(o, s, u) {
    return n.call(this, o, It(s), u, e);
  }), a[t](i, ...l);
}
function Co(e, t, n) {
  const l = Xe(e);
  qt(l, "iterate", xa);
  const a = l[t](...n);
  return (a === -1 || a === !1) && Rs(n[0]) ? (n[0] = Xe(n[0]), l[t](...n)) : a;
}
function oa(e, t, n = []) {
  On(), Ps();
  const l = Xe(e)[t].apply(e, n);
  return Ts(), In(), l;
}
const nv = /* @__PURE__ */ $s("__proto__,__v_isRef,__isVue"), cd = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(un)
);
function lv(e) {
  un(e) || (e = String(e));
  const t = Xe(this);
  return qt(t, "has", e), t.hasOwnProperty(e);
}
class fd {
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
      return l === (a ? i ? yd : gd : i ? hd : pd).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(l) ? t : void 0;
    const o = Me(t);
    if (!a) {
      let u;
      if (o && (u = ev[n]))
        return u;
      if (n === "hasOwnProperty")
        return lv;
    }
    const s = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Ct(t) ? t : l
    );
    if ((un(n) ? cd.has(n) : nv(n)) || (a || qt(t, "get", n), i))
      return s;
    if (Ct(s)) {
      const u = o && Is(n) ? s : s.value;
      return a && ut(u) ? _o(u) : u;
    }
    return ut(s) ? a ? _o(s) : Ql(s) : s;
  }
}
class vd extends fd {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, l, a) {
    let i = t[n];
    if (!this._isShallow) {
      const u = Jn(i);
      if (!en(l) && !Jn(l) && (i = Xe(i), l = Xe(l)), !Me(t) && Ct(i) && !Ct(l))
        return u || (i.value = l), !0;
    }
    const o = Me(t) && Is(n) ? Number(n) < t.length : it(t, n), s = Reflect.set(
      t,
      n,
      l,
      Ct(t) ? t : a
    );
    return t === Xe(a) && (o ? Bt(l, i) && Sn(t, "set", n, l) : Sn(t, "add", n, l)), s;
  }
  deleteProperty(t, n) {
    const l = it(t, n);
    t[n];
    const a = Reflect.deleteProperty(t, n);
    return a && l && Sn(t, "delete", n, void 0), a;
  }
  has(t, n) {
    const l = Reflect.has(t, n);
    return (!un(n) || !cd.has(n)) && qt(t, "has", n), l;
  }
  ownKeys(t) {
    return qt(
      t,
      "iterate",
      Me(t) ? "length" : ml
    ), Reflect.ownKeys(t);
  }
}
class md extends fd {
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
const av = /* @__PURE__ */ new vd(), iv = /* @__PURE__ */ new md(), ov = /* @__PURE__ */ new vd(!0), sv = /* @__PURE__ */ new md(!0), Ko = (e) => e, Ba = (e) => Reflect.getPrototypeOf(e);
function rv(e, t, n) {
  return function(...l) {
    const a = this.__v_raw, i = Xe(a), o = Ll(i), s = e === "entries" || e === Symbol.iterator && o, u = e === "keys" && o, d = a[e](...l), r = n ? Ko : t ? hi : It;
    return !t && qt(
      i,
      "iterate",
      u ? Wo : ml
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
function Ua(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function uv(e, t) {
  const n = {
    get(a) {
      const i = this.__v_raw, o = Xe(i), s = Xe(a);
      e || (Bt(a, s) && qt(o, "get", a), qt(o, "get", s));
      const { has: u } = Ba(o), d = t ? Ko : e ? hi : It;
      if (u.call(o, a))
        return d(i.get(a));
      if (u.call(o, s))
        return d(i.get(s));
      i !== o && i.get(a);
    },
    get size() {
      const a = this.__v_raw;
      return !e && qt(Xe(a), "iterate", ml), a.size;
    },
    has(a) {
      const i = this.__v_raw, o = Xe(i), s = Xe(a);
      return e || (Bt(a, s) && qt(o, "has", a), qt(o, "has", s)), a === s ? i.has(a) : i.has(a) || i.has(s);
    },
    forEach(a, i) {
      const o = this, s = o.__v_raw, u = Xe(s), d = t ? Ko : e ? hi : It;
      return !e && qt(u, "iterate", ml), s.forEach((r, c) => a.call(i, d(r), d(c), o));
    }
  };
  return xt(
    n,
    e ? {
      add: Ua("add"),
      set: Ua("set"),
      delete: Ua("delete"),
      clear: Ua("clear")
    } : {
      add(a) {
        !t && !en(a) && !Jn(a) && (a = Xe(a));
        const i = Xe(this);
        return Ba(i).has.call(i, a) || (i.add(a), Sn(i, "add", a, a)), this;
      },
      set(a, i) {
        !t && !en(i) && !Jn(i) && (i = Xe(i));
        const o = Xe(this), { has: s, get: u } = Ba(o);
        let d = s.call(o, a);
        d || (a = Xe(a), d = s.call(o, a));
        const r = u.call(o, a);
        return o.set(a, i), d ? Bt(i, r) && Sn(o, "set", a, i) : Sn(o, "add", a, i), this;
      },
      delete(a) {
        const i = Xe(this), { has: o, get: s } = Ba(i);
        let u = o.call(i, a);
        u || (a = Xe(a), u = o.call(i, a)), s && s.call(i, a);
        const d = i.delete(a);
        return u && Sn(i, "delete", a, void 0), d;
      },
      clear() {
        const a = Xe(this), i = a.size !== 0, o = a.clear();
        return i && Sn(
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
    n[a] = rv(a, e, t);
  }), n;
}
function Gi(e, t) {
  const n = uv(e, t);
  return (l, a, i) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? l : Reflect.get(
    it(n, a) && a in l ? n : l,
    a,
    i
  );
}
const dv = {
  get: /* @__PURE__ */ Gi(!1, !1)
}, cv = {
  get: /* @__PURE__ */ Gi(!1, !0)
}, fv = {
  get: /* @__PURE__ */ Gi(!0, !1)
}, vv = {
  get: /* @__PURE__ */ Gi(!0, !0)
}, pd = /* @__PURE__ */ new WeakMap(), hd = /* @__PURE__ */ new WeakMap(), gd = /* @__PURE__ */ new WeakMap(), yd = /* @__PURE__ */ new WeakMap();
function mv(e) {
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
function pv(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : mv(Bf(e));
}
function Ql(e) {
  return Jn(e) ? e : Ji(
    e,
    !1,
    av,
    dv,
    pd
  );
}
function hv(e) {
  return Ji(
    e,
    !1,
    ov,
    cv,
    hd
  );
}
function _o(e) {
  return Ji(
    e,
    !0,
    iv,
    fv,
    gd
  );
}
function Al(e) {
  return Ji(
    e,
    !0,
    sv,
    vv,
    yd
  );
}
function Ji(e, t, n, l, a) {
  if (!ut(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = pv(e);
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
function Un(e) {
  return Jn(e) ? Un(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Jn(e) {
  return !!(e && e.__v_isReadonly);
}
function en(e) {
  return !!(e && e.__v_isShallow);
}
function Rs(e) {
  return e ? !!e.__v_raw : !1;
}
function Xe(e) {
  const t = e && e.__v_raw;
  return t ? Xe(t) : e;
}
function Go(e) {
  return !it(e, "__v_skip") && Object.isExtensible(e) && Xu(e, "__v_skip", !0), e;
}
const It = (e) => ut(e) ? Ql(e) : e, hi = (e) => ut(e) ? _o(e) : e;
function Ct(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function A(e) {
  return bd(e, !1);
}
function At(e) {
  return bd(e, !0);
}
function bd(e, t) {
  return Ct(e) ? e : new gv(e, t);
}
class gv {
  constructor(t, n) {
    this.dep = new Ki(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Xe(t), this._value = n ? t : It(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, l = this.__v_isShallow || en(t) || Jn(t);
    t = l ? t : Xe(t), Bt(t, n) && (this._rawValue = t, this._value = l ? t : It(t), this.dep.trigger());
  }
}
function yv(e) {
  e.dep && e.dep.trigger();
}
function C(e) {
  return Ct(e) ? e.value : e;
}
function bt(e) {
  return We(e) ? e() : C(e);
}
const bv = {
  get: (e, t, n) => t === "__v_raw" ? e : C(Reflect.get(e, t, n)),
  set: (e, t, n, l) => {
    const a = e[t];
    return Ct(a) && !Ct(n) ? (a.value = n, !0) : Reflect.set(e, t, n, l);
  }
};
function kd(e) {
  return Un(e) ? e : new Proxy(e, bv);
}
class kv {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new Ki(), { get: l, set: a } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = l, this._set = a;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function wd(e) {
  return new kv(e);
}
function nl(e) {
  const t = Me(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = Cd(e, n);
  return t;
}
class wv {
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
    return Qf(Xe(this._object), this._key);
  }
}
class Cv {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
function Sv(e, t, n) {
  return Ct(e) ? e : We(e) ? new Cv(e) : ut(e) && arguments.length > 1 ? Cd(e, t, n) : A(e);
}
function Cd(e, t, n) {
  const l = e[t];
  return Ct(l) ? l : new wv(e, t, n);
}
class xv {
  constructor(t, n, l) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Ki(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Sa - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = l;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    vt !== this)
      return id(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return rd(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function $v(e, t, n = !1) {
  let l, a;
  return We(e) ? l = e : (l = e.get, a = e.set), new xv(l, a, n);
}
const ja = {}, gi = /* @__PURE__ */ new WeakMap();
let dl;
function Ev(e, t = !1, n = dl) {
  if (n) {
    let l = gi.get(n);
    l || gi.set(n, l = []), l.push(e);
  }
}
function Ov(e, t, n = lt) {
  const { immediate: l, deep: a, once: i, scheduler: o, augmentJob: s, call: u } = n, d = (S) => a ? S : en(S) || a === !1 || a === 0 ? xn(S, 1) : xn(S);
  let r, c, v, m, p = !1, b = !1;
  if (Ct(e) ? (c = () => e.value, p = en(e)) : Un(e) ? (c = () => d(e), p = !0) : Me(e) ? (b = !0, p = e.some((S) => Un(S) || en(S)), c = () => e.map((S) => {
    if (Ct(S))
      return S.value;
    if (Un(S))
      return d(S);
    if (We(S))
      return u ? u(S, 2) : S();
  })) : We(e) ? t ? c = u ? () => u(e, 2) : e : c = () => {
    if (v) {
      On();
      try {
        v();
      } finally {
        In();
      }
    }
    const S = dl;
    dl = r;
    try {
      return u ? u(e, 3, [m]) : e(m);
    } finally {
      dl = S;
    }
  } : c = yn, t && a) {
    const S = c, B = a === !0 ? 1 / 0 : a;
    c = () => xn(S(), B);
  }
  const w = Zl(), k = () => {
    r.stop(), w && w.active && Os(w.effects, r);
  };
  if (i && t) {
    const S = t;
    t = (...B) => {
      S(...B), k();
    };
  }
  let $ = b ? new Array(e.length).fill(ja) : ja;
  const x = (S) => {
    if (!(!(r.flags & 1) || !r.dirty && !S))
      if (t) {
        const B = r.run();
        if (a || p || (b ? B.some((T, N) => Bt(T, $[N])) : Bt(B, $))) {
          v && v();
          const T = dl;
          dl = r;
          try {
            const N = [
              B,
              // pass undefined as the old value when it's changed for the first time
              $ === ja ? void 0 : b && $[0] === ja ? [] : $,
              m
            ];
            $ = B, u ? u(t, 3, N) : (
              // @ts-expect-error
              t(...N)
            );
          } finally {
            dl = T;
          }
        }
      } else
        r.run();
  };
  return s && s(x), r = new ld(c), r.scheduler = o ? () => o(x, !1) : x, m = (S) => Ev(S, !1, r), v = r.onStop = () => {
    const S = gi.get(r);
    if (S) {
      if (u)
        u(S, 4);
      else
        for (const B of S) B();
      gi.delete(r);
    }
  }, t ? l ? x(!0) : $ = r.run() : o ? o(x.bind(null, !0), !0) : r.run(), k.pause = r.pause.bind(r), k.resume = r.resume.bind(r), k.stop = k, k;
}
function xn(e, t = 1 / 0, n) {
  if (t <= 0 || !ut(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, Ct(e))
    xn(e.value, t, n);
  else if (Me(e))
    for (let l = 0; l < e.length; l++)
      xn(e[l], t, n);
  else if (Xl(e) || Ll(e))
    e.forEach((l) => {
      xn(l, t, n);
    });
  else if (Yu(e)) {
    for (const l in e)
      xn(e[l], t, n);
    for (const l of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, l) && xn(e[l], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Ma(e, t, n, l) {
  try {
    return l ? e(...l) : e();
  } catch (a) {
    Yi(a, t, n);
  }
}
function dn(e, t, n, l) {
  if (We(e)) {
    const a = Ma(e, t, n, l);
    return a && Gu(a) && a.catch((i) => {
      Yi(i, t, n);
    }), a;
  }
  if (Me(e)) {
    const a = [];
    for (let i = 0; i < e.length; i++)
      a.push(dn(e[i], t, n, l));
    return a;
  }
}
function Yi(e, t, n, l = !0) {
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
      On(), Ma(i, null, 10, [
        e,
        u,
        d
      ]), In();
      return;
    }
  }
  Iv(e, n, a, l, o);
}
function Iv(e, t, n, l = !0, a = !1) {
  if (a)
    throw e;
  console.error(e);
}
const Ut = [];
let hn = -1;
const Fl = [];
let Ln = null, Rl = 0;
const Sd = /* @__PURE__ */ Promise.resolve();
let yi = null;
function st(e) {
  const t = yi || Sd;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Av(e) {
  let t = hn + 1, n = Ut.length;
  for (; t < n; ) {
    const l = t + n >>> 1, a = Ut[l], i = $a(a);
    i < e || i === e && a.flags & 2 ? t = l + 1 : n = l;
  }
  return t;
}
function qs(e) {
  if (!(e.flags & 1)) {
    const t = $a(e), n = Ut[Ut.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= $a(n) ? Ut.push(e) : Ut.splice(Av(t), 0, e), e.flags |= 1, xd();
  }
}
function xd() {
  yi || (yi = Sd.then(Ed));
}
function Pv(e) {
  Me(e) ? Fl.push(...e) : Ln && e.id === -1 ? Ln.splice(Rl + 1, 0, e) : e.flags & 1 || (Fl.push(e), e.flags |= 1), xd();
}
function wr(e, t, n = hn + 1) {
  for (; n < Ut.length; n++) {
    const l = Ut[n];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid)
        continue;
      Ut.splice(n, 1), n--, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function $d(e) {
  if (Fl.length) {
    const t = [...new Set(Fl)].sort(
      (n, l) => $a(n) - $a(l)
    );
    if (Fl.length = 0, Ln) {
      Ln.push(...t);
      return;
    }
    for (Ln = t, Rl = 0; Rl < Ln.length; Rl++) {
      const n = Ln[Rl];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    Ln = null, Rl = 0;
  }
}
const $a = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Ed(e) {
  try {
    for (hn = 0; hn < Ut.length; hn++) {
      const t = Ut[hn];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Ma(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; hn < Ut.length; hn++) {
      const t = Ut[hn];
      t && (t.flags &= -2);
    }
    hn = -1, Ut.length = 0, $d(), yi = null, (Ut.length || Fl.length) && Ed();
  }
}
let Pt = null, Od = null;
function bi(e) {
  const t = Pt;
  return Pt = e, Od = e && e.type.__scopeId || null, t;
}
function W(e, t = Pt, n) {
  if (!t || e._n)
    return e;
  const l = (...a) => {
    l._d && Ci(-1);
    const i = bi(t);
    let o;
    try {
      o = e(...a);
    } finally {
      bi(i), l._d && Ci(1);
    }
    return o;
  };
  return l._n = !0, l._c = !0, l._d = !0, l;
}
function $e(e, t) {
  if (Pt === null)
    return e;
  const n = ao(Pt), l = e.dirs || (e.dirs = []);
  for (let a = 0; a < t.length; a++) {
    let [i, o, s, u = lt] = t[a];
    i && (We(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && xn(o), l.push({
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
function ol(e, t, n, l) {
  const a = e.dirs, i = t && t.dirs;
  for (let o = 0; o < a.length; o++) {
    const s = a[o];
    i && (s.oldValue = i[o].value);
    let u = s.dir[l];
    u && (On(), dn(u, n, 8, [
      e.el,
      s,
      e,
      t
    ]), In());
  }
}
const Id = Symbol("_vte"), Tv = (e) => e.__isTeleport, ga = (e) => e && (e.disabled || e.disabled === ""), Cr = (e) => e && (e.defer || e.defer === ""), Sr = (e) => typeof SVGElement < "u" && e instanceof SVGElement, xr = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Jo = (e, t) => {
  const n = e && e.to;
  return gt(n) ? t ? t(n) : null : n;
}, Ad = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, l, a, i, o, s, u, d) {
    const {
      mc: r,
      pc: c,
      pbc: v,
      o: { insert: m, querySelector: p, createText: b, createComment: w }
    } = d, k = ga(t.props);
    let { shapeFlag: $, children: x, dynamicChildren: S } = t;
    if (e == null) {
      const B = t.el = b(""), T = t.anchor = b("");
      m(B, n, l), m(T, n, l);
      const N = (V, K) => {
        $ & 16 && r(
          x,
          V,
          K,
          a,
          i,
          o,
          s,
          u
        );
      }, q = () => {
        const V = t.target = Jo(t.props, p), K = Pd(V, t, b, m);
        V && (o !== "svg" && Sr(V) ? o = "svg" : o !== "mathml" && xr(V) && (o = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(V), k || (N(V, K), li(t, !1)));
      };
      k && (N(n, T), li(t, !0)), Cr(t.props) ? (t.el.__isMounted = !1, Lt(() => {
        q(), delete t.el.__isMounted;
      }, i)) : q();
    } else {
      if (Cr(t.props) && e.el.__isMounted === !1) {
        Lt(() => {
          Ad.process(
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
      const B = t.anchor = e.anchor, T = t.target = e.target, N = t.targetAnchor = e.targetAnchor, q = ga(e.props), V = q ? n : T, K = q ? B : N;
      if (o === "svg" || Sr(T) ? o = "svg" : (o === "mathml" || xr(T)) && (o = "mathml"), S ? (v(
        e.dynamicChildren,
        S,
        V,
        a,
        i,
        o,
        s
      ), Fs(e, t, !0)) : u || c(
        e,
        t,
        V,
        K,
        a,
        i,
        o,
        s,
        !1
      ), k)
        q ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : za(
          t,
          n,
          B,
          d,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const te = t.target = Jo(
          t.props,
          p
        );
        te && za(
          t,
          te,
          null,
          d,
          0
        );
      } else q && za(
        t,
        T,
        N,
        d,
        1
      );
      li(t, k);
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
      const m = i || !ga(v);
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
  move: za,
  hydrate: Vv
};
function za(e, t, n, { o: { insert: l }, m: a }, i = 2) {
  i === 0 && l(e.targetAnchor, t, n);
  const { el: o, anchor: s, shapeFlag: u, children: d, props: r } = e, c = i === 2;
  if (c && l(o, t, n), (!c || ga(r)) && u & 16)
    for (let v = 0; v < d.length; v++)
      a(
        d[v],
        t,
        n,
        2
      );
  c && l(s, t, n);
}
function Vv(e, t, n, l, a, i, {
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
  const m = t.target = Jo(
    t.props,
    u
  ), p = ga(t.props);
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
        t.targetAnchor || Pd(m, t, r, d), c(
          b && o(b),
          t,
          m,
          n,
          l,
          a,
          i
        );
      }
    li(t, p);
  } else p && t.shapeFlag & 16 && v(e, t, e, o(e));
  return t.anchor && o(t.anchor);
}
const Xi = Ad;
function li(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let l, a;
    for (t ? (l = e.el, a = e.anchor) : (l = e.targetStart, a = e.targetAnchor); l && l !== a; )
      l.nodeType === 1 && l.setAttribute("data-v-owner", n.uid), l = l.nextSibling;
    n.ut();
  }
}
function Pd(e, t, n, l) {
  const a = t.targetStart = n(""), i = t.targetAnchor = n("");
  return a[Id] = i, e && (l(a, e), l(i, e)), i;
}
const cl = Symbol("_leaveCb"), Ha = Symbol("_enterCb");
function Rv() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return Ze(() => {
    e.isMounted = !0;
  }), Wt(() => {
    e.isUnmounting = !0;
  }), e;
}
const Qt = [Function, Array], qv = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: Qt,
  onEnter: Qt,
  onAfterEnter: Qt,
  onEnterCancelled: Qt,
  // leave
  onBeforeLeave: Qt,
  onLeave: Qt,
  onAfterLeave: Qt,
  onLeaveCancelled: Qt,
  // appear
  onBeforeAppear: Qt,
  onAppear: Qt,
  onAfterAppear: Qt,
  onAppearCancelled: Qt
};
function Mv(e, t) {
  const { leavingVNodes: n } = e;
  let l = n.get(t.type);
  return l || (l = /* @__PURE__ */ Object.create(null), n.set(t.type, l)), l;
}
function Yo(e, t, n, l, a) {
  const {
    appear: i,
    mode: o,
    persisted: s = !1,
    onBeforeEnter: u,
    onEnter: d,
    onAfterEnter: r,
    onEnterCancelled: c,
    onBeforeLeave: v,
    onLeave: m,
    onAfterLeave: p,
    onLeaveCancelled: b,
    onBeforeAppear: w,
    onAppear: k,
    onAfterAppear: $,
    onAppearCancelled: x
  } = t, S = String(e.key), B = Mv(n, e), T = (V, K) => {
    V && dn(
      V,
      l,
      9,
      K
    );
  }, N = (V, K) => {
    const te = K[1];
    T(V, K), Me(V) ? V.every((Q) => Q.length <= 1) && te() : V.length <= 1 && te();
  }, q = {
    mode: o,
    persisted: s,
    beforeEnter(V) {
      let K = u;
      if (!n.isMounted)
        if (i)
          K = w || u;
        else
          return;
      V[cl] && V[cl](
        !0
        /* cancelled */
      );
      const te = B[S];
      te && ql(e, te) && te.el[cl] && te.el[cl](), T(K, [V]);
    },
    enter(V) {
      let K = d, te = r, Q = c;
      if (!n.isMounted)
        if (i)
          K = k || d, te = $ || r, Q = x || c;
        else
          return;
      let ie = !1;
      const X = V[Ha] = (G) => {
        ie || (ie = !0, G ? T(Q, [V]) : T(te, [V]), q.delayedLeave && q.delayedLeave(), V[Ha] = void 0);
      };
      K ? N(K, [V, X]) : X();
    },
    leave(V, K) {
      const te = String(e.key);
      if (V[Ha] && V[Ha](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return K();
      T(v, [V]);
      let Q = !1;
      const ie = V[cl] = (X) => {
        Q || (Q = !0, K(), X ? T(b, [V]) : T(p, [V]), V[cl] = void 0, B[te] === e && delete B[te]);
      };
      B[te] = e, m ? N(m, [V, ie]) : ie();
    },
    clone(V) {
      return Yo(
        V,
        t,
        n,
        l
      );
    }
  };
  return q;
}
function Ea(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Ea(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function Td(e, t = !1, n) {
  let l = [], a = 0;
  for (let i = 0; i < e.length; i++) {
    let o = e[i];
    const s = n == null ? o.key : String(n) + String(o.key != null ? o.key : i);
    o.type === Y ? (o.patchFlag & 128 && a++, l = l.concat(
      Td(o.children, t, s)
    )) : (t || o.type !== cn) && l.push(s != null ? Xn(o, { key: s }) : o);
  }
  if (a > 1)
    for (let i = 0; i < l.length; i++)
      l[i].patchFlag = -2;
  return l;
}
// @__NO_SIDE_EFFECTS__
function Ve(e, t) {
  return We(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    xt({ name: e.name }, t, { setup: e })
  ) : e;
}
function Cl() {
  const e = Et();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Vd(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const ki = /* @__PURE__ */ new WeakMap();
function ya(e, t, n, l, a = !1) {
  if (Me(e)) {
    e.forEach(
      (p, b) => ya(
        p,
        t && (Me(t) ? t[b] : t),
        n,
        l,
        a
      )
    );
    return;
  }
  if (Bl(l) && !a) {
    l.shapeFlag & 512 && l.type.__asyncResolved && l.component.subTree.component && ya(e, t, n, l.component.subTree);
    return;
  }
  const i = l.shapeFlag & 4 ? ao(l.component) : l.el, o = a ? null : i, { i: s, r: u } = e, d = t && t.r, r = s.refs === lt ? s.refs = {} : s.refs, c = s.setupState, v = Xe(c), m = c === lt ? _u : (p) => it(v, p);
  if (d != null && d !== u) {
    if ($r(t), gt(d))
      r[d] = null, m(d) && (c[d] = null);
    else if (Ct(d)) {
      d.value = null;
      const p = t;
      p.k && (r[p.k] = null);
    }
  }
  if (We(u))
    Ma(u, s, 12, [o, r]);
  else {
    const p = gt(u), b = Ct(u);
    if (p || b) {
      const w = () => {
        if (e.f) {
          const k = p ? m(u) ? c[u] : r[u] : u.value;
          if (a)
            Me(k) && Os(k, i);
          else if (Me(k))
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
          w(), ki.delete(e);
        };
        k.id = -1, ki.set(e, k), Lt(k, n);
      } else
        $r(e), w();
    }
  }
}
function $r(e) {
  const t = ki.get(e);
  t && (t.flags |= 8, ki.delete(e));
}
Wi().requestIdleCallback;
Wi().cancelIdleCallback;
const Bl = (e) => !!e.type.__asyncLoader, Rd = (e) => e.type.__isKeepAlive;
function Ms(e, t) {
  qd(e, "a", t);
}
function Ds(e, t) {
  qd(e, "da", t);
}
function qd(e, t, n = Dt) {
  const l = e.__wdc || (e.__wdc = () => {
    let a = n;
    for (; a; ) {
      if (a.isDeactivated)
        return;
      a = a.parent;
    }
    return e();
  });
  if (Zi(t, l, n), n) {
    let a = n.parent;
    for (; a && a.parent; )
      Rd(a.parent.vnode) && Dv(l, t, n, a), a = a.parent;
  }
}
function Dv(e, t, n, l) {
  const a = Zi(
    t,
    e,
    l,
    !0
    /* prepend */
  );
  Ot(() => {
    Os(l[t], a);
  }, n);
}
function Zi(e, t, n = Dt, l = !1) {
  if (n) {
    const a = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...o) => {
      On();
      const s = La(n), u = dn(t, n, e, o);
      return s(), In(), u;
    });
    return l ? a.unshift(i) : a.push(i), i;
  }
}
const Rn = (e) => (t, n = Dt) => {
  (!Aa || e === "sp") && Zi(e, (...l) => t(...l), n);
}, Md = Rn("bm"), Ze = Rn("m"), Qi = Rn(
  "bu"
), Yn = Rn("u"), Wt = Rn(
  "bum"
), Ot = Rn("um"), Nv = Rn(
  "sp"
), Lv = Rn("rtg"), Fv = Rn("rtc");
function Bv(e, t = Dt) {
  Zi("ec", e, t);
}
const Dd = "components";
function Nd(e, t) {
  return Fd(Dd, e, !0, t) || e;
}
const Ld = Symbol.for("v-ndc");
function Da(e) {
  return gt(e) ? Fd(Dd, e, !1) || e : e || Ld;
}
function Fd(e, t, n = !0, l = !1) {
  const a = Pt || Dt;
  if (a) {
    const i = a.type;
    {
      const s = Em(
        i,
        !1
      );
      if (s && (s === t || s === Ht(t) || s === Hi(Ht(t))))
        return i;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      Er(a[e] || i[e], t) || // global registration
      Er(a.appContext[e], t)
    );
    return !o && l ? i : o;
  }
}
function Er(e, t) {
  return e && (e[t] || e[Ht(t)] || e[Hi(Ht(t))]);
}
function me(e, t, n, l) {
  let a;
  const i = n, o = Me(e);
  if (o || gt(e)) {
    const s = o && Un(e);
    let u = !1, d = !1;
    s && (u = !en(e), d = Jn(e), e = _i(e)), a = new Array(e.length);
    for (let r = 0, c = e.length; r < c; r++)
      a[r] = t(
        u ? d ? hi(It(e[r])) : It(e[r]) : e[r],
        r,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    a = new Array(e);
    for (let s = 0; s < e; s++)
      a[s] = t(s + 1, s, void 0, i);
  } else if (ut(e))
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
function Ce(e, t, n = {}, l, a) {
  if (Pt.ce || Pt.parent && Bl(Pt.parent) && Pt.parent.ce) {
    const d = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), f(), J(
      Y,
      null,
      [L("slot", n, l && l())],
      d ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), f();
  const o = i && Bd(i(n)), s = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  o && o.key, u = J(
    Y,
    {
      key: (s && !un(s) ? s : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!o && l ? "_fb" : "")
    },
    o || (l ? l() : []),
    o && e._ === 1 ? 64 : -2
  );
  return u.scopeId && (u.slotScopeIds = [u.scopeId + "-s"]), i && i._c && (i._d = !0), u;
}
function Bd(e) {
  return e.some((t) => Ia(t) ? !(t.type === cn || t.type === Y && !Bd(t.children)) : !0) ? e : null;
}
function Uv(e, t) {
  const n = {};
  for (const l in e)
    n[ma(l)] = e[l];
  return n;
}
const Xo = (e) => e ? uc(e) ? ao(e) : Xo(e.parent) : null, ba = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ xt(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Xo(e.parent),
    $root: (e) => Xo(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => zd(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      qs(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = st.bind(e.proxy)),
    $watch: (e) => dm.bind(e)
  })
), So = (e, t) => e !== lt && !e.__isScriptSetup && it(e, t), jv = {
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
        if (So(l, t))
          return o[t] = 1, l[t];
        if (a !== lt && it(a, t))
          return o[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (d = e.propsOptions[0]) && it(d, t)
        )
          return o[t] = 3, i[t];
        if (n !== lt && it(n, t))
          return o[t] = 4, n[t];
        Zo && (o[t] = 0);
      }
    }
    const r = ba[t];
    let c, v;
    if (r)
      return t === "$attrs" && qt(e.attrs, "get", ""), r(e);
    if (
      // css module (injected by vue-loader)
      (c = s.__cssModules) && (c = c[t])
    )
      return c;
    if (n !== lt && it(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      v = u.config.globalProperties, it(v, t)
    )
      return v[t];
  },
  set({ _: e }, t, n) {
    const { data: l, setupState: a, ctx: i } = e;
    return So(a, t) ? (a[t] = n, !0) : l !== lt && it(l, t) ? (l[t] = n, !0) : it(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: l, appContext: a, propsOptions: i, type: o }
  }, s) {
    let u, d;
    return !!(n[s] || e !== lt && s[0] !== "$" && it(e, s) || So(t, s) || (u = i[0]) && it(u, s) || it(l, s) || it(ba, s) || it(a.config.globalProperties, s) || (d = o.__cssModules) && d[s]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : it(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function zv() {
  return Ud().slots;
}
function eo() {
  return Ud().attrs;
}
function Ud(e) {
  const t = Et();
  return t.setupContext || (t.setupContext = cc(t));
}
function Oa(e) {
  return Me(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function Hv(e, t) {
  const n = Oa(e);
  for (const l in t) {
    if (l.startsWith("__skip")) continue;
    let a = n[l];
    a ? Me(a) || We(a) ? a = n[l] = { type: a, default: t[l] } : a.default = t[l] : a === null && (a = n[l] = { default: t[l] }), a && t[`__skip_${l}`] && (a.skipFactory = !0);
  }
  return n;
}
function ct(e, t) {
  return !e || !t ? e || t : Me(e) && Me(t) ? e.concat(t) : xt({}, Oa(e), Oa(t));
}
let Zo = !0;
function Wv(e) {
  const t = zd(e), n = e.proxy, l = e.ctx;
  Zo = !1, t.beforeCreate && Or(t.beforeCreate, e, "bc");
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
    unmounted: S,
    render: B,
    renderTracked: T,
    renderTriggered: N,
    errorCaptured: q,
    serverPrefetch: V,
    // public API
    expose: K,
    inheritAttrs: te,
    // assets
    components: Q,
    directives: ie,
    filters: X
  } = t;
  if (d && Kv(d, l, null), o)
    for (const j in o) {
      const I = o[j];
      We(I) && (l[j] = I.bind(n));
    }
  if (a) {
    const j = a.call(n, n);
    ut(j) && (e.data = Ql(j));
  }
  if (Zo = !0, i)
    for (const j in i) {
      const I = i[j], P = We(I) ? I.bind(n, n) : We(I.get) ? I.get.bind(n, n) : yn, E = !We(I) && We(I.set) ? I.set.bind(n) : yn, O = U({
        get: P,
        set: E
      });
      Object.defineProperty(l, j, {
        enumerable: !0,
        configurable: !0,
        get: () => O.value,
        set: (ne) => O.value = ne
      });
    }
  if (s)
    for (const j in s)
      jd(s[j], l, n, j);
  if (u) {
    const j = We(u) ? u.call(n) : u;
    Reflect.ownKeys(j).forEach((I) => {
      to(I, j[I]);
    });
  }
  r && Or(r, e, "c");
  function ae(j, I) {
    Me(I) ? I.forEach((P) => j(P.bind(n))) : I && j(I.bind(n));
  }
  if (ae(Md, c), ae(Ze, v), ae(Qi, m), ae(Yn, p), ae(Ms, b), ae(Ds, w), ae(Bv, q), ae(Fv, T), ae(Lv, N), ae(Wt, $), ae(Ot, S), ae(Nv, V), Me(K))
    if (K.length) {
      const j = e.exposed || (e.exposed = {});
      K.forEach((I) => {
        Object.defineProperty(j, I, {
          get: () => n[I],
          set: (P) => n[I] = P,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  B && e.render === yn && (e.render = B), te != null && (e.inheritAttrs = te), Q && (e.components = Q), ie && (e.directives = ie), V && Vd(e);
}
function Kv(e, t, n = yn) {
  Me(e) && (e = Qo(e));
  for (const l in e) {
    const a = e[l];
    let i;
    ut(a) ? "default" in a ? i = jn(
      a.from || l,
      a.default,
      !0
    ) : i = jn(a.from || l) : i = jn(a), Ct(i) ? Object.defineProperty(t, l, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (o) => i.value = o
    }) : t[l] = i;
  }
}
function Or(e, t, n) {
  dn(
    Me(e) ? e.map((l) => l.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function jd(e, t, n, l) {
  let a = l.includes(".") ? nc(n, l) : () => n[l];
  if (gt(e)) {
    const i = t[e];
    We(i) && xe(a, i);
  } else if (We(e))
    xe(a, e.bind(n));
  else if (ut(e))
    if (Me(e))
      e.forEach((i) => jd(i, t, n, l));
    else {
      const i = We(e.handler) ? e.handler.bind(n) : t[e.handler];
      We(i) && xe(a, i, e);
    }
}
function zd(e) {
  const t = e.type, { mixins: n, extends: l } = t, {
    mixins: a,
    optionsCache: i,
    config: { optionMergeStrategies: o }
  } = e.appContext, s = i.get(t);
  let u;
  return s ? u = s : !a.length && !n && !l ? u = t : (u = {}, a.length && a.forEach(
    (d) => wi(u, d, o, !0)
  ), wi(u, t, o)), ut(t) && i.set(t, u), u;
}
function wi(e, t, n, l = !1) {
  const { mixins: a, extends: i } = t;
  i && wi(e, i, n, !0), a && a.forEach(
    (o) => wi(e, o, n, !0)
  );
  for (const o in t)
    if (!(l && o === "expose")) {
      const s = _v[o] || n && n[o];
      e[o] = s ? s(e[o], t[o]) : t[o];
    }
  return e;
}
const _v = {
  data: Ir,
  props: Ar,
  emits: Ar,
  // objects
  methods: ca,
  computed: ca,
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
  components: ca,
  directives: ca,
  // watch
  watch: Jv,
  // provide / inject
  provide: Ir,
  inject: Gv
};
function Ir(e, t) {
  return t ? e ? function() {
    return xt(
      We(e) ? e.call(this, this) : e,
      We(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Gv(e, t) {
  return ca(Qo(e), Qo(t));
}
function Qo(e) {
  if (Me(e)) {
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
function ca(e, t) {
  return e ? xt(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ar(e, t) {
  return e ? Me(e) && Me(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : xt(
    /* @__PURE__ */ Object.create(null),
    Oa(e),
    Oa(t ?? {})
  ) : t;
}
function Jv(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = xt(/* @__PURE__ */ Object.create(null), e);
  for (const l in t)
    n[l] = Nt(e[l], t[l]);
  return n;
}
function Hd() {
  return {
    app: null,
    config: {
      isNativeTag: _u,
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
let Yv = 0;
function Xv(e, t) {
  return function(l, a = null) {
    We(l) || (l = xt({}, l)), a != null && !ut(a) && (a = null);
    const i = Hd(), o = /* @__PURE__ */ new WeakSet(), s = [];
    let u = !1;
    const d = i.app = {
      _uid: Yv++,
      _component: l,
      _props: a,
      _container: null,
      _context: i,
      _instance: null,
      version: Am,
      get config() {
        return i.config;
      },
      set config(r) {
      },
      use(r, ...c) {
        return o.has(r) || (r && We(r.install) ? (o.add(r), r.install(d, ...c)) : We(r) && (o.add(r), r(d, ...c))), d;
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
          const m = d._ceVNode || L(l, a);
          return m.appContext = i, v === !0 ? v = "svg" : v === !1 && (v = void 0), e(m, r, v), u = !0, d._container = r, r.__vue_app__ = d, ao(m.component);
        }
      },
      onUnmount(r) {
        s.push(r);
      },
      unmount() {
        u && (dn(
          s,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(r, c) {
        return i.provides[r] = c, d;
      },
      runWithContext(r) {
        const c = Ul;
        Ul = d;
        try {
          return r();
        } finally {
          Ul = c;
        }
      }
    };
    return d;
  };
}
let Ul = null;
function to(e, t) {
  if (Dt) {
    let n = Dt.provides;
    const l = Dt.parent && Dt.parent.provides;
    l === n && (n = Dt.provides = Object.create(l)), n[e] = t;
  }
}
function jn(e, t, n = !1) {
  const l = Et();
  if (l || Ul) {
    let a = Ul ? Ul._context.provides : l ? l.parent == null || l.ce ? l.vnode.appContext && l.vnode.appContext.provides : l.parent.provides : void 0;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return n && We(t) ? t.call(l && l.proxy) : t;
  }
}
const Wd = {}, Kd = () => Object.create(Wd), _d = (e) => Object.getPrototypeOf(e) === Wd;
function Zv(e, t, n, l = !1) {
  const a = {}, i = Kd();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Gd(e, t, a, i);
  for (const o in e.propsOptions[0])
    o in a || (a[o] = void 0);
  n ? e.props = l ? a : hv(a) : e.type.props ? e.props = a : e.props = i, e.attrs = i;
}
function Qv(e, t, n, l) {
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
        if (no(e.emitsOptions, v))
          continue;
        const m = t[v];
        if (u)
          if (it(i, v))
            m !== i[v] && (i[v] = m, d = !0);
          else {
            const p = Ht(v);
            a[p] = es(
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
    Gd(e, t, a, i) && (d = !0);
    let r;
    for (const c in s)
      (!t || // for camelCase
      !it(t, c) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((r = Vn(c)) === c || !it(t, r))) && (u ? n && // for camelCase
      (n[c] !== void 0 || // for kebab-case
      n[r] !== void 0) && (a[c] = es(
        u,
        s,
        c,
        void 0,
        e,
        !0
      )) : delete a[c]);
    if (i !== s)
      for (const c in i)
        (!t || !it(t, c)) && (delete i[c], d = !0);
  }
  d && Sn(e.attrs, "set", "");
}
function Gd(e, t, n, l) {
  const [a, i] = e.propsOptions;
  let o = !1, s;
  if (t)
    for (let u in t) {
      if (va(u))
        continue;
      const d = t[u];
      let r;
      a && it(a, r = Ht(u)) ? !i || !i.includes(r) ? n[r] = d : (s || (s = {}))[r] = d : no(e.emitsOptions, u) || (!(u in l) || d !== l[u]) && (l[u] = d, o = !0);
    }
  if (i) {
    const u = Xe(n), d = s || lt;
    for (let r = 0; r < i.length; r++) {
      const c = i[r];
      n[c] = es(
        a,
        u,
        c,
        d[c],
        e,
        !it(d, c)
      );
    }
  }
  return o;
}
function es(e, t, n, l, a, i) {
  const o = e[n];
  if (o != null) {
    const s = it(o, "default");
    if (s && l === void 0) {
      const u = o.default;
      if (o.type !== Function && !o.skipFactory && We(u)) {
        const { propsDefaults: d } = a;
        if (n in d)
          l = d[n];
        else {
          const r = La(a);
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
    ] && (l === "" || l === Vn(n)) && (l = !0));
  }
  return l;
}
const em = /* @__PURE__ */ new WeakMap();
function Jd(e, t, n = !1) {
  const l = n ? em : t.propsCache, a = l.get(e);
  if (a)
    return a;
  const i = e.props, o = {}, s = [];
  let u = !1;
  if (!We(e)) {
    const r = (c) => {
      u = !0;
      const [v, m] = Jd(c, t, !0);
      xt(o, v), m && s.push(...m);
    };
    !n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
  }
  if (!i && !u)
    return ut(e) && l.set(e, Nl), Nl;
  if (Me(i))
    for (let r = 0; r < i.length; r++) {
      const c = Ht(i[r]);
      Pr(c) && (o[c] = lt);
    }
  else if (i)
    for (const r in i) {
      const c = Ht(r);
      if (Pr(c)) {
        const v = i[r], m = o[c] = Me(v) || We(v) ? { type: v } : xt({}, v), p = m.type;
        let b = !1, w = !0;
        if (Me(p))
          for (let k = 0; k < p.length; ++k) {
            const $ = p[k], x = We($) && $.name;
            if (x === "Boolean") {
              b = !0;
              break;
            } else x === "String" && (w = !1);
          }
        else
          b = We(p) && p.name === "Boolean";
        m[
          0
          /* shouldCast */
        ] = b, m[
          1
          /* shouldCastTrue */
        ] = w, (b || it(m, "default")) && s.push(c);
      }
    }
  const d = [o, s];
  return ut(e) && l.set(e, d), d;
}
function Pr(e) {
  return e[0] !== "$" && !va(e);
}
const Ns = (e) => e === "_" || e === "_ctx" || e === "$stable", Ls = (e) => Me(e) ? e.map(gn) : [gn(e)], tm = (e, t, n) => {
  if (t._n)
    return t;
  const l = W((...a) => Ls(t(...a)), n);
  return l._c = !1, l;
}, Yd = (e, t, n) => {
  const l = e._ctx;
  for (const a in e) {
    if (Ns(a)) continue;
    const i = e[a];
    if (We(i))
      t[a] = tm(a, i, l);
    else if (i != null) {
      const o = Ls(i);
      t[a] = () => o;
    }
  }
}, Xd = (e, t) => {
  const n = Ls(t);
  e.slots.default = () => n;
}, Zd = (e, t, n) => {
  for (const l in t)
    (n || !Ns(l)) && (e[l] = t[l]);
}, nm = (e, t, n) => {
  const l = e.slots = Kd();
  if (e.vnode.shapeFlag & 32) {
    const a = t._;
    a ? (Zd(l, t, n), n && Xu(l, "_", a, !0)) : Yd(t, l);
  } else t && Xd(e, t);
}, lm = (e, t, n) => {
  const { vnode: l, slots: a } = e;
  let i = !0, o = lt;
  if (l.shapeFlag & 32) {
    const s = t._;
    s ? n && s === 1 ? i = !1 : Zd(a, t, n) : (i = !t.$stable, Yd(t, a)), o = t;
  } else t && (Xd(e, t), o = { default: 1 });
  if (i)
    for (const s in a)
      !Ns(s) && o[s] == null && delete a[s];
}, Lt = gm;
function am(e) {
  return im(e);
}
function im(e, t) {
  const n = Wi();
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
    setScopeId: m = yn,
    insertStaticContent: p
  } = e, b = (R, z, ee, ce = null, se = null, re = null, be = void 0, ye = null, ge = !!z.dynamicChildren) => {
    if (R === z)
      return;
    R && !ql(R, z) && (ce = Ee(R), ne(R, se, re, !0), R = null), z.patchFlag === -2 && (ge = !1, z.dynamicChildren = null);
    const { type: de, ref: Ae, shapeFlag: we } = z;
    switch (de) {
      case lo:
        w(R, z, ee, ce);
        break;
      case cn:
        k(R, z, ee, ce);
        break;
      case ai:
        R == null && $(z, ee, ce, be);
        break;
      case Y:
        Q(
          R,
          z,
          ee,
          ce,
          se,
          re,
          be,
          ye,
          ge
        );
        break;
      default:
        we & 1 ? B(
          R,
          z,
          ee,
          ce,
          se,
          re,
          be,
          ye,
          ge
        ) : we & 6 ? ie(
          R,
          z,
          ee,
          ce,
          se,
          re,
          be,
          ye,
          ge
        ) : (we & 64 || we & 128) && de.process(
          R,
          z,
          ee,
          ce,
          se,
          re,
          be,
          ye,
          ge,
          ue
        );
    }
    Ae != null && se ? ya(Ae, R && R.ref, re, z || R, !z) : Ae == null && R && R.ref != null && ya(R.ref, null, re, R, !0);
  }, w = (R, z, ee, ce) => {
    if (R == null)
      l(
        z.el = s(z.children),
        ee,
        ce
      );
    else {
      const se = z.el = R.el;
      z.children !== R.children && d(se, z.children);
    }
  }, k = (R, z, ee, ce) => {
    R == null ? l(
      z.el = u(z.children || ""),
      ee,
      ce
    ) : z.el = R.el;
  }, $ = (R, z, ee, ce) => {
    [R.el, R.anchor] = p(
      R.children,
      z,
      ee,
      ce,
      R.el,
      R.anchor
    );
  }, x = ({ el: R, anchor: z }, ee, ce) => {
    let se;
    for (; R && R !== z; )
      se = v(R), l(R, ee, ce), R = se;
    l(z, ee, ce);
  }, S = ({ el: R, anchor: z }) => {
    let ee;
    for (; R && R !== z; )
      ee = v(R), a(R), R = ee;
    a(z);
  }, B = (R, z, ee, ce, se, re, be, ye, ge) => {
    z.type === "svg" ? be = "svg" : z.type === "math" && (be = "mathml"), R == null ? T(
      z,
      ee,
      ce,
      se,
      re,
      be,
      ye,
      ge
    ) : V(
      R,
      z,
      se,
      re,
      be,
      ye,
      ge
    );
  }, T = (R, z, ee, ce, se, re, be, ye) => {
    let ge, de;
    const { props: Ae, shapeFlag: we, transition: Re, dirs: Oe } = R;
    if (ge = R.el = o(
      R.type,
      re,
      Ae && Ae.is,
      Ae
    ), we & 8 ? r(ge, R.children) : we & 16 && q(
      R.children,
      ge,
      null,
      ce,
      se,
      xo(R, re),
      be,
      ye
    ), Oe && ol(R, null, ce, "created"), N(ge, R, R.scopeId, be, ce), Ae) {
      for (const pe in Ae)
        pe !== "value" && !va(pe) && i(ge, pe, null, Ae[pe], re, ce);
      "value" in Ae && i(ge, "value", null, Ae.value, re), (de = Ae.onVnodeBeforeMount) && mn(de, ce, R);
    }
    Oe && ol(R, null, ce, "beforeMount");
    const le = om(se, Re);
    le && Re.beforeEnter(ge), l(ge, z, ee), ((de = Ae && Ae.onVnodeMounted) || le || Oe) && Lt(() => {
      de && mn(de, ce, R), le && Re.enter(ge), Oe && ol(R, null, ce, "mounted");
    }, se);
  }, N = (R, z, ee, ce, se) => {
    if (ee && m(R, ee), ce)
      for (let re = 0; re < ce.length; re++)
        m(R, ce[re]);
    if (se) {
      let re = se.subTree;
      if (z === re || ic(re.type) && (re.ssContent === z || re.ssFallback === z)) {
        const be = se.vnode;
        N(
          R,
          be,
          be.scopeId,
          be.slotScopeIds,
          se.parent
        );
      }
    }
  }, q = (R, z, ee, ce, se, re, be, ye, ge = 0) => {
    for (let de = ge; de < R.length; de++) {
      const Ae = R[de] = ye ? Fn(R[de]) : gn(R[de]);
      b(
        null,
        Ae,
        z,
        ee,
        ce,
        se,
        re,
        be,
        ye
      );
    }
  }, V = (R, z, ee, ce, se, re, be) => {
    const ye = z.el = R.el;
    let { patchFlag: ge, dynamicChildren: de, dirs: Ae } = z;
    ge |= R.patchFlag & 16;
    const we = R.props || lt, Re = z.props || lt;
    let Oe;
    if (ee && sl(ee, !1), (Oe = Re.onVnodeBeforeUpdate) && mn(Oe, ee, z, R), Ae && ol(z, R, ee, "beforeUpdate"), ee && sl(ee, !0), (we.innerHTML && Re.innerHTML == null || we.textContent && Re.textContent == null) && r(ye, ""), de ? K(
      R.dynamicChildren,
      de,
      ye,
      ee,
      ce,
      xo(z, se),
      re
    ) : be || I(
      R,
      z,
      ye,
      null,
      ee,
      ce,
      xo(z, se),
      re,
      !1
    ), ge > 0) {
      if (ge & 16)
        te(ye, we, Re, ee, se);
      else if (ge & 2 && we.class !== Re.class && i(ye, "class", null, Re.class, se), ge & 4 && i(ye, "style", we.style, Re.style, se), ge & 8) {
        const le = z.dynamicProps;
        for (let pe = 0; pe < le.length; pe++) {
          const fe = le[pe], Te = we[fe], qe = Re[fe];
          (qe !== Te || fe === "value") && i(ye, fe, Te, qe, se, ee);
        }
      }
      ge & 1 && R.children !== z.children && r(ye, z.children);
    } else !be && de == null && te(ye, we, Re, ee, se);
    ((Oe = Re.onVnodeUpdated) || Ae) && Lt(() => {
      Oe && mn(Oe, ee, z, R), Ae && ol(z, R, ee, "updated");
    }, ce);
  }, K = (R, z, ee, ce, se, re, be) => {
    for (let ye = 0; ye < z.length; ye++) {
      const ge = R[ye], de = z[ye], Ae = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ge.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (ge.type === Y || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !ql(ge, de) || // - In the case of a component, it could contain anything.
        ge.shapeFlag & 198) ? c(ge.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          ee
        )
      );
      b(
        ge,
        de,
        Ae,
        null,
        ce,
        se,
        re,
        be,
        !0
      );
    }
  }, te = (R, z, ee, ce, se) => {
    if (z !== ee) {
      if (z !== lt)
        for (const re in z)
          !va(re) && !(re in ee) && i(
            R,
            re,
            z[re],
            null,
            se,
            ce
          );
      for (const re in ee) {
        if (va(re)) continue;
        const be = ee[re], ye = z[re];
        be !== ye && re !== "value" && i(R, re, ye, be, se, ce);
      }
      "value" in ee && i(R, "value", z.value, ee.value, se);
    }
  }, Q = (R, z, ee, ce, se, re, be, ye, ge) => {
    const de = z.el = R ? R.el : s(""), Ae = z.anchor = R ? R.anchor : s("");
    let { patchFlag: we, dynamicChildren: Re, slotScopeIds: Oe } = z;
    Oe && (ye = ye ? ye.concat(Oe) : Oe), R == null ? (l(de, ee, ce), l(Ae, ee, ce), q(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      z.children || [],
      ee,
      Ae,
      se,
      re,
      be,
      ye,
      ge
    )) : we > 0 && we & 64 && Re && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    R.dynamicChildren ? (K(
      R.dynamicChildren,
      Re,
      ee,
      se,
      re,
      be,
      ye
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (z.key != null || se && z === se.subTree) && Fs(
      R,
      z,
      !0
      /* shallow */
    )) : I(
      R,
      z,
      ee,
      Ae,
      se,
      re,
      be,
      ye,
      ge
    );
  }, ie = (R, z, ee, ce, se, re, be, ye, ge) => {
    z.slotScopeIds = ye, R == null ? z.shapeFlag & 512 ? se.ctx.activate(
      z,
      ee,
      ce,
      be,
      ge
    ) : X(
      z,
      ee,
      ce,
      se,
      re,
      be,
      ge
    ) : G(R, z, ge);
  }, X = (R, z, ee, ce, se, re, be) => {
    const ye = R.component = Cm(
      R,
      ce,
      se
    );
    if (Rd(R) && (ye.ctx.renderer = ue), Sm(ye, !1, be), ye.asyncDep) {
      if (se && se.registerDep(ye, ae, be), !R.el) {
        const ge = ye.subTree = L(cn);
        k(null, ge, z, ee), R.placeholder = ge.el;
      }
    } else
      ae(
        ye,
        R,
        z,
        ee,
        se,
        re,
        be
      );
  }, G = (R, z, ee) => {
    const ce = z.component = R.component;
    if (pm(R, z, ee))
      if (ce.asyncDep && !ce.asyncResolved) {
        j(ce, z, ee);
        return;
      } else
        ce.next = z, ce.update();
    else
      z.el = R.el, ce.vnode = z;
  }, ae = (R, z, ee, ce, se, re, be) => {
    const ye = () => {
      if (R.isMounted) {
        let { next: we, bu: Re, u: Oe, parent: le, vnode: pe } = R;
        {
          const Ye = Qd(R);
          if (Ye) {
            we && (we.el = pe.el, j(R, we, be)), Ye.asyncDep.then(() => {
              R.isUnmounted || ye();
            });
            return;
          }
        }
        let fe = we, Te;
        sl(R, !1), we ? (we.el = pe.el, j(R, we, be)) : we = pe, Re && ni(Re), (Te = we.props && we.props.onVnodeBeforeUpdate) && mn(Te, le, we, pe), sl(R, !0);
        const qe = Vr(R), He = R.subTree;
        R.subTree = qe, b(
          He,
          qe,
          // parent may have changed if it's in a teleport
          c(He.el),
          // anchor may have changed if it's in a fragment
          Ee(He),
          R,
          se,
          re
        ), we.el = qe.el, fe === null && hm(R, qe.el), Oe && Lt(Oe, se), (Te = we.props && we.props.onVnodeUpdated) && Lt(
          () => mn(Te, le, we, pe),
          se
        );
      } else {
        let we;
        const { el: Re, props: Oe } = z, { bm: le, m: pe, parent: fe, root: Te, type: qe } = R, He = Bl(z);
        sl(R, !1), le && ni(le), !He && (we = Oe && Oe.onVnodeBeforeMount) && mn(we, fe, z), sl(R, !0);
        {
          Te.ce && // @ts-expect-error _def is private
          Te.ce._def.shadowRoot !== !1 && Te.ce._injectChildStyle(qe);
          const Ye = R.subTree = Vr(R);
          b(
            null,
            Ye,
            ee,
            ce,
            R,
            se,
            re
          ), z.el = Ye.el;
        }
        if (pe && Lt(pe, se), !He && (we = Oe && Oe.onVnodeMounted)) {
          const Ye = z;
          Lt(
            () => mn(we, fe, Ye),
            se
          );
        }
        (z.shapeFlag & 256 || fe && Bl(fe.vnode) && fe.vnode.shapeFlag & 256) && R.a && Lt(R.a, se), R.isMounted = !0, z = ee = ce = null;
      }
    };
    R.scope.on();
    const ge = R.effect = new ld(ye);
    R.scope.off();
    const de = R.update = ge.run.bind(ge), Ae = R.job = ge.runIfDirty.bind(ge);
    Ae.i = R, Ae.id = R.uid, ge.scheduler = () => qs(Ae), sl(R, !0), de();
  }, j = (R, z, ee) => {
    z.component = R;
    const ce = R.vnode.props;
    R.vnode = z, R.next = null, Qv(R, z.props, ce, ee), lm(R, z.children, ee), On(), wr(R), In();
  }, I = (R, z, ee, ce, se, re, be, ye, ge = !1) => {
    const de = R && R.children, Ae = R ? R.shapeFlag : 0, we = z.children, { patchFlag: Re, shapeFlag: Oe } = z;
    if (Re > 0) {
      if (Re & 128) {
        E(
          de,
          we,
          ee,
          ce,
          se,
          re,
          be,
          ye,
          ge
        );
        return;
      } else if (Re & 256) {
        P(
          de,
          we,
          ee,
          ce,
          se,
          re,
          be,
          ye,
          ge
        );
        return;
      }
    }
    Oe & 8 ? (Ae & 16 && Ge(de, se, re), we !== de && r(ee, we)) : Ae & 16 ? Oe & 16 ? E(
      de,
      we,
      ee,
      ce,
      se,
      re,
      be,
      ye,
      ge
    ) : Ge(de, se, re, !0) : (Ae & 8 && r(ee, ""), Oe & 16 && q(
      we,
      ee,
      ce,
      se,
      re,
      be,
      ye,
      ge
    ));
  }, P = (R, z, ee, ce, se, re, be, ye, ge) => {
    R = R || Nl, z = z || Nl;
    const de = R.length, Ae = z.length, we = Math.min(de, Ae);
    let Re;
    for (Re = 0; Re < we; Re++) {
      const Oe = z[Re] = ge ? Fn(z[Re]) : gn(z[Re]);
      b(
        R[Re],
        Oe,
        ee,
        null,
        se,
        re,
        be,
        ye,
        ge
      );
    }
    de > Ae ? Ge(
      R,
      se,
      re,
      !0,
      !1,
      we
    ) : q(
      z,
      ee,
      ce,
      se,
      re,
      be,
      ye,
      ge,
      we
    );
  }, E = (R, z, ee, ce, se, re, be, ye, ge) => {
    let de = 0;
    const Ae = z.length;
    let we = R.length - 1, Re = Ae - 1;
    for (; de <= we && de <= Re; ) {
      const Oe = R[de], le = z[de] = ge ? Fn(z[de]) : gn(z[de]);
      if (ql(Oe, le))
        b(
          Oe,
          le,
          ee,
          null,
          se,
          re,
          be,
          ye,
          ge
        );
      else
        break;
      de++;
    }
    for (; de <= we && de <= Re; ) {
      const Oe = R[we], le = z[Re] = ge ? Fn(z[Re]) : gn(z[Re]);
      if (ql(Oe, le))
        b(
          Oe,
          le,
          ee,
          null,
          se,
          re,
          be,
          ye,
          ge
        );
      else
        break;
      we--, Re--;
    }
    if (de > we) {
      if (de <= Re) {
        const Oe = Re + 1, le = Oe < Ae ? z[Oe].el : ce;
        for (; de <= Re; )
          b(
            null,
            z[de] = ge ? Fn(z[de]) : gn(z[de]),
            ee,
            le,
            se,
            re,
            be,
            ye,
            ge
          ), de++;
      }
    } else if (de > Re)
      for (; de <= we; )
        ne(R[de], se, re, !0), de++;
    else {
      const Oe = de, le = de, pe = /* @__PURE__ */ new Map();
      for (de = le; de <= Re; de++) {
        const Le = z[de] = ge ? Fn(z[de]) : gn(z[de]);
        Le.key != null && pe.set(Le.key, de);
      }
      let fe, Te = 0;
      const qe = Re - le + 1;
      let He = !1, Ye = 0;
      const dt = new Array(qe);
      for (de = 0; de < qe; de++) dt[de] = 0;
      for (de = Oe; de <= we; de++) {
        const Le = R[de];
        if (Te >= qe) {
          ne(Le, se, re, !0);
          continue;
        }
        let kt;
        if (Le.key != null)
          kt = pe.get(Le.key);
        else
          for (fe = le; fe <= Re; fe++)
            if (dt[fe - le] === 0 && ql(Le, z[fe])) {
              kt = fe;
              break;
            }
        kt === void 0 ? ne(Le, se, re, !0) : (dt[kt - le] = de + 1, kt >= Ye ? Ye = kt : He = !0, b(
          Le,
          z[kt],
          ee,
          null,
          se,
          re,
          be,
          ye,
          ge
        ), Te++);
      }
      const pt = He ? sm(dt) : Nl;
      for (fe = pt.length - 1, de = qe - 1; de >= 0; de--) {
        const Le = le + de, kt = z[Le], _ = z[Le + 1], M = Le + 1 < Ae ? (
          // #13559, fallback to el placeholder for unresolved async component
          _.el || _.placeholder
        ) : ce;
        dt[de] === 0 ? b(
          null,
          kt,
          ee,
          M,
          se,
          re,
          be,
          ye,
          ge
        ) : He && (fe < 0 || de !== pt[fe] ? O(kt, ee, M, 2) : fe--);
      }
    }
  }, O = (R, z, ee, ce, se = null) => {
    const { el: re, type: be, transition: ye, children: ge, shapeFlag: de } = R;
    if (de & 6) {
      O(R.component.subTree, z, ee, ce);
      return;
    }
    if (de & 128) {
      R.suspense.move(z, ee, ce);
      return;
    }
    if (de & 64) {
      be.move(R, z, ee, ue);
      return;
    }
    if (be === Y) {
      l(re, z, ee);
      for (let we = 0; we < ge.length; we++)
        O(ge[we], z, ee, ce);
      l(R.anchor, z, ee);
      return;
    }
    if (be === ai) {
      x(R, z, ee);
      return;
    }
    if (ce !== 2 && de & 1 && ye)
      if (ce === 0)
        ye.beforeEnter(re), l(re, z, ee), Lt(() => ye.enter(re), se);
      else {
        const { leave: we, delayLeave: Re, afterLeave: Oe } = ye, le = () => {
          R.ctx.isUnmounted ? a(re) : l(re, z, ee);
        }, pe = () => {
          re._isLeaving && re[cl](
            !0
            /* cancelled */
          ), we(re, () => {
            le(), Oe && Oe();
          });
        };
        Re ? Re(re, le, pe) : pe();
      }
    else
      l(re, z, ee);
  }, ne = (R, z, ee, ce = !1, se = !1) => {
    const {
      type: re,
      props: be,
      ref: ye,
      children: ge,
      dynamicChildren: de,
      shapeFlag: Ae,
      patchFlag: we,
      dirs: Re,
      cacheIndex: Oe
    } = R;
    if (we === -2 && (se = !1), ye != null && (On(), ya(ye, null, ee, R, !0), In()), Oe != null && (z.renderCache[Oe] = void 0), Ae & 256) {
      z.ctx.deactivate(R);
      return;
    }
    const le = Ae & 1 && Re, pe = !Bl(R);
    let fe;
    if (pe && (fe = be && be.onVnodeBeforeUnmount) && mn(fe, z, R), Ae & 6)
      Se(R.component, ee, ce);
    else {
      if (Ae & 128) {
        R.suspense.unmount(ee, ce);
        return;
      }
      le && ol(R, null, z, "beforeUnmount"), Ae & 64 ? R.type.remove(
        R,
        z,
        ee,
        ue,
        ce
      ) : de && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !de.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (re !== Y || we > 0 && we & 64) ? Ge(
        de,
        z,
        ee,
        !1,
        !0
      ) : (re === Y && we & 384 || !se && Ae & 16) && Ge(ge, z, ee), ce && Be(R);
    }
    (pe && (fe = be && be.onVnodeUnmounted) || le) && Lt(() => {
      fe && mn(fe, z, R), le && ol(R, null, z, "unmounted");
    }, ee);
  }, Be = (R) => {
    const { type: z, el: ee, anchor: ce, transition: se } = R;
    if (z === Y) {
      De(ee, ce);
      return;
    }
    if (z === ai) {
      S(R);
      return;
    }
    const re = () => {
      a(ee), se && !se.persisted && se.afterLeave && se.afterLeave();
    };
    if (R.shapeFlag & 1 && se && !se.persisted) {
      const { leave: be, delayLeave: ye } = se, ge = () => be(ee, re);
      ye ? ye(R.el, re, ge) : ge();
    } else
      re();
  }, De = (R, z) => {
    let ee;
    for (; R !== z; )
      ee = v(R), a(R), R = ee;
    a(z);
  }, Se = (R, z, ee) => {
    const { bum: ce, scope: se, job: re, subTree: be, um: ye, m: ge, a: de } = R;
    Tr(ge), Tr(de), ce && ni(ce), se.stop(), re && (re.flags |= 8, ne(be, R, z, ee)), ye && Lt(ye, z), Lt(() => {
      R.isUnmounted = !0;
    }, z);
  }, Ge = (R, z, ee, ce = !1, se = !1, re = 0) => {
    for (let be = re; be < R.length; be++)
      ne(R[be], z, ee, ce, se);
  }, Ee = (R) => {
    if (R.shapeFlag & 6)
      return Ee(R.component.subTree);
    if (R.shapeFlag & 128)
      return R.suspense.next();
    const z = v(R.anchor || R.el), ee = z && z[Id];
    return ee ? v(ee) : z;
  };
  let Ie = !1;
  const he = (R, z, ee) => {
    R == null ? z._vnode && ne(z._vnode, null, null, !0) : b(
      z._vnode || null,
      R,
      z,
      null,
      null,
      null,
      ee
    ), z._vnode = R, Ie || (Ie = !0, wr(), $d(), Ie = !1);
  }, ue = {
    p: b,
    um: ne,
    m: O,
    r: Be,
    mt: X,
    mc: q,
    pc: I,
    pbc: K,
    n: Ee,
    o: e
  };
  return {
    render: he,
    hydrate: void 0,
    createApp: Xv(he)
  };
}
function xo({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function sl({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function om(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Fs(e, t, n = !1) {
  const l = e.children, a = t.children;
  if (Me(l) && Me(a))
    for (let i = 0; i < l.length; i++) {
      const o = l[i];
      let s = a[i];
      s.shapeFlag & 1 && !s.dynamicChildren && ((s.patchFlag <= 0 || s.patchFlag === 32) && (s = a[i] = Fn(a[i]), s.el = o.el), !n && s.patchFlag !== -2 && Fs(o, s)), s.type === lo && // avoid cached text nodes retaining detached dom nodes
      s.patchFlag !== -1 && (s.el = o.el), s.type === cn && !s.el && (s.el = o.el);
    }
}
function sm(e) {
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
function Qd(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Qd(t);
}
function Tr(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const rm = Symbol.for("v-scx"), um = () => jn(rm);
function An(e, t) {
  return Na(e, null, t);
}
function ec(e, t) {
  return Na(
    e,
    null,
    { flush: "post" }
  );
}
function tc(e, t) {
  return Na(
    e,
    null,
    { flush: "sync" }
  );
}
function xe(e, t, n) {
  return Na(e, t, n);
}
function Na(e, t, n = lt) {
  const { immediate: l, deep: a, flush: i, once: o } = n, s = xt({}, n), u = t && l || !t && i !== "post";
  let d;
  if (Aa) {
    if (i === "sync") {
      const m = um();
      d = m.__watcherHandles || (m.__watcherHandles = []);
    } else if (!u) {
      const m = () => {
      };
      return m.stop = yn, m.resume = yn, m.pause = yn, m;
    }
  }
  const r = Dt;
  s.call = (m, p, b) => dn(m, r, p, b);
  let c = !1;
  i === "post" ? s.scheduler = (m) => {
    Lt(m, r && r.suspense);
  } : i !== "sync" && (c = !0, s.scheduler = (m, p) => {
    p ? m() : qs(m);
  }), s.augmentJob = (m) => {
    t && (m.flags |= 4), c && (m.flags |= 2, r && (m.id = r.uid, m.i = r));
  };
  const v = Ov(e, t, s);
  return Aa && (d ? d.push(v) : u && v()), v;
}
function dm(e, t, n) {
  const l = this.proxy, a = gt(e) ? e.includes(".") ? nc(l, e) : () => l[e] : e.bind(l, l);
  let i;
  We(t) ? i = t : (i = t.handler, n = t);
  const o = La(this), s = Na(a, i.bind(l), n);
  return o(), s;
}
function nc(e, t) {
  const n = t.split(".");
  return () => {
    let l = e;
    for (let a = 0; a < n.length && l; a++)
      l = l[n[a]];
    return l;
  };
}
function yt(e, t, n = lt) {
  const l = Et(), a = Ht(t), i = Vn(t), o = lc(e, a), s = wd((u, d) => {
    let r, c = lt, v;
    return tc(() => {
      const m = e[a];
      Bt(r, m) && (r = m, d());
    }), {
      get() {
        return u(), n.get ? n.get(r) : r;
      },
      set(m) {
        const p = n.set ? n.set(m) : m;
        if (!Bt(p, r) && !(c !== lt && Bt(m, c)))
          return;
        const b = l.vnode.props;
        b && // check if parent has passed v-model
        (t in b || a in b || i in b) && (`onUpdate:${t}` in b || `onUpdate:${a}` in b || `onUpdate:${i}` in b) || (r = m, d()), l.emit(`update:${t}`, p), Bt(m, p) && Bt(m, c) && !Bt(p, v) && d(), c = m, v = p;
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
const lc = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ht(t)}Modifiers`] || e[`${Vn(t)}Modifiers`];
function cm(e, t, ...n) {
  if (e.isUnmounted) return;
  const l = e.vnode.props || lt;
  let a = n;
  const i = t.startsWith("update:"), o = i && lc(l, t.slice(7));
  o && (o.trim && (a = n.map((r) => gt(r) ? r.trim() : r)), o.number && (a = n.map(mi)));
  let s, u = l[s = ma(t)] || // also try camelCase event handler (#2249)
  l[s = ma(Ht(t))];
  !u && i && (u = l[s = ma(Vn(t))]), u && dn(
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
    e.emitted[s] = !0, dn(
      d,
      e,
      6,
      a
    );
  }
}
const fm = /* @__PURE__ */ new WeakMap();
function ac(e, t, n = !1) {
  const l = n ? fm : t.emitsCache, a = l.get(e);
  if (a !== void 0)
    return a;
  const i = e.emits;
  let o = {}, s = !1;
  if (!We(e)) {
    const u = (d) => {
      const r = ac(d, t, !0);
      r && (s = !0, xt(o, r));
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  return !i && !s ? (ut(e) && l.set(e, null), null) : (Me(i) ? i.forEach((u) => o[u] = null) : xt(o, i), ut(e) && l.set(e, o), o);
}
function no(e, t) {
  return !e || !ji(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), it(e, t[0].toLowerCase() + t.slice(1)) || it(e, Vn(t)) || it(e, t));
}
function Vr(e) {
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
  } = e, w = bi(e);
  let k, $;
  try {
    if (n.shapeFlag & 4) {
      const S = a || l, B = S;
      k = gn(
        d.call(
          B,
          S,
          r,
          c,
          m,
          v,
          p
        )
      ), $ = s;
    } else {
      const S = t;
      k = gn(
        S.length > 1 ? S(
          c,
          { attrs: s, slots: o, emit: u }
        ) : S(
          c,
          null
        )
      ), $ = t.props ? s : vm(s);
    }
  } catch (S) {
    ka.length = 0, Yi(S, e, 1), k = L(cn);
  }
  let x = k;
  if ($ && b !== !1) {
    const S = Object.keys($), { shapeFlag: B } = x;
    S.length && B & 7 && (i && S.some(Es) && ($ = mm(
      $,
      i
    )), x = Xn(x, $, !1, !0));
  }
  return n.dirs && (x = Xn(x, null, !1, !0), x.dirs = x.dirs ? x.dirs.concat(n.dirs) : n.dirs), n.transition && Ea(x, n.transition), k = x, bi(w), k;
}
const vm = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || ji(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, mm = (e, t) => {
  const n = {};
  for (const l in e)
    (!Es(l) || !(l.slice(9) in t)) && (n[l] = e[l]);
  return n;
};
function pm(e, t, n) {
  const { props: l, children: a, component: i } = e, { props: o, children: s, patchFlag: u } = t, d = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && u >= 0) {
    if (u & 1024)
      return !0;
    if (u & 16)
      return l ? Rr(l, o, d) : !!o;
    if (u & 8) {
      const r = t.dynamicProps;
      for (let c = 0; c < r.length; c++) {
        const v = r[c];
        if (o[v] !== l[v] && !no(d, v))
          return !0;
      }
    }
  } else
    return (a || s) && (!s || !s.$stable) ? !0 : l === o ? !1 : l ? o ? Rr(l, o, d) : !0 : !!o;
  return !1;
}
function Rr(e, t, n) {
  const l = Object.keys(t);
  if (l.length !== Object.keys(e).length)
    return !0;
  for (let a = 0; a < l.length; a++) {
    const i = l[a];
    if (t[i] !== e[i] && !no(n, i))
      return !0;
  }
  return !1;
}
function hm({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const l = t.subTree;
    if (l.suspense && l.suspense.activeBranch === e && (l.el = e.el), l === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const ic = (e) => e.__isSuspense;
function gm(e, t) {
  t && t.pendingBranch ? Me(e) ? t.effects.push(...e) : t.effects.push(e) : Pv(e);
}
const Y = Symbol.for("v-fgt"), lo = Symbol.for("v-txt"), cn = Symbol.for("v-cmt"), ai = Symbol.for("v-stc"), ka = [];
let jt = null;
function f(e = !1) {
  ka.push(jt = e ? null : []);
}
function ym() {
  ka.pop(), jt = ka[ka.length - 1] || null;
}
let zl = 1;
function Ci(e, t = !1) {
  zl += e, e < 0 && jt && t && (jt.hasOnce = !0);
}
function oc(e) {
  return e.dynamicChildren = zl > 0 ? jt || Nl : null, ym(), zl > 0 && jt && jt.push(e), e;
}
function y(e, t, n, l, a, i) {
  return oc(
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
function J(e, t, n, l, a) {
  return oc(
    L(
      e,
      t,
      n,
      l,
      a,
      !0
    )
  );
}
function Ia(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function ql(e, t) {
  return e.type === t.type && e.key === t.key;
}
const sc = ({ key: e }) => e ?? null, ii = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? gt(e) || Ct(e) || We(e) ? { i: Pt, r: e, k: t, f: !!n } : e : null);
function g(e, t = null, n = null, l = 0, a = null, i = e === Y ? 0 : 1, o = !1, s = !1) {
  const u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && sc(t),
    ref: t && ii(t),
    scopeId: Od,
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
  return s ? (Bs(u, n), i & 128 && e.normalize(u)) : n && (u.shapeFlag |= gt(n) ? 8 : 16), zl > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  jt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (u.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  u.patchFlag !== 32 && jt.push(u), u;
}
const L = bm;
function bm(e, t = null, n = null, l = 0, a = null, i = !1) {
  if ((!e || e === Ld) && (e = cn), Ia(e)) {
    const s = Xn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Bs(s, n), zl > 0 && !i && jt && (s.shapeFlag & 6 ? jt[jt.indexOf(e)] = s : jt.push(s)), s.patchFlag = -2, s;
  }
  if (Om(e) && (e = e.__vccOpts), t) {
    t = ll(t);
    let { class: s, style: u } = t;
    s && !gt(s) && (t.class = at(s)), ut(u) && (Rs(u) && !Me(u) && (u = xt({}, u)), t.style = sn(u));
  }
  const o = gt(e) ? 1 : ic(e) ? 128 : Tv(e) ? 64 : ut(e) ? 4 : We(e) ? 2 : 0;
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
function ll(e) {
  return e ? Rs(e) || _d(e) ? xt({}, e) : e : null;
}
function Xn(e, t, n = !1, l = !1) {
  const { props: a, ref: i, patchFlag: o, children: s, transition: u } = e, d = t ? Ue(a || {}, t) : a, r = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && sc(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? Me(i) ? i.concat(ii(t)) : [i, ii(t)] : ii(t)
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
    patchFlag: t && e.type !== Y ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: e.ssContent && Xn(e.ssContent),
    ssFallback: e.ssFallback && Xn(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return u && l && Ea(
    r,
    u.clone(r)
  ), r;
}
function Z(e = " ", t = 0) {
  return L(lo, null, e, t);
}
function rc(e, t) {
  const n = L(ai, null, e);
  return n.staticCount = t, n;
}
function D(e = "", t = !1) {
  return t ? (f(), J(cn, null, e)) : L(cn, null, e);
}
function gn(e) {
  return e == null || typeof e == "boolean" ? L(cn) : Me(e) ? L(
    Y,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Ia(e) ? Fn(e) : L(lo, null, String(e));
}
function Fn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Xn(e);
}
function Bs(e, t) {
  let n = 0;
  const { shapeFlag: l } = e;
  if (t == null)
    t = null;
  else if (Me(t))
    n = 16;
  else if (typeof t == "object")
    if (l & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), Bs(e, a()), a._c && (a._d = !0));
      return;
    } else {
      n = 32;
      const a = t._;
      !a && !_d(t) ? t._ctx = Pt : a === 3 && Pt && (Pt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else We(t) ? (t = { default: t, _ctx: Pt }, n = 32) : (t = String(t), l & 64 ? (n = 16, t = [Z(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Ue(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const l = e[n];
    for (const a in l)
      if (a === "class")
        t.class !== l.class && (t.class = at([t.class, l.class]));
      else if (a === "style")
        t.style = sn([t.style, l.style]);
      else if (ji(a)) {
        const i = t[a], o = l[a];
        o && i !== o && !(Me(i) && i.includes(o)) && (t[a] = i ? [].concat(i, o) : o);
      } else a !== "" && (t[a] = l[a]);
  }
  return t;
}
function mn(e, t, n, l = null) {
  dn(e, t, 7, [
    n,
    l
  ]);
}
const km = Hd();
let wm = 0;
function Cm(e, t, n) {
  const l = e.type, a = (t ? t.appContext : e.appContext) || km, i = {
    uid: wm++,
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
    scope: new td(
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
    propsOptions: Jd(l, a),
    emitsOptions: ac(l, a),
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = cm.bind(null, i), e.ce && e.ce(i), i;
}
let Dt = null;
const Et = () => Dt || Pt;
let Si, ts;
{
  const e = Wi(), t = (n, l) => {
    let a;
    return (a = e[n]) || (a = e[n] = []), a.push(l), (i) => {
      a.length > 1 ? a.forEach((o) => o(i)) : a[0](i);
    };
  };
  Si = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Dt = n
  ), ts = t(
    "__VUE_SSR_SETTERS__",
    (n) => Aa = n
  );
}
const La = (e) => {
  const t = Dt;
  return Si(e), e.scope.on(), () => {
    e.scope.off(), Si(t);
  };
}, qr = () => {
  Dt && Dt.scope.off(), Si(null);
};
function uc(e) {
  return e.vnode.shapeFlag & 4;
}
let Aa = !1;
function Sm(e, t = !1, n = !1) {
  t && ts(t);
  const { props: l, children: a } = e.vnode, i = uc(e);
  Zv(e, l, i, t), nm(e, a, n || t);
  const o = i ? xm(e, t) : void 0;
  return t && ts(!1), o;
}
function xm(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, jv);
  const { setup: l } = n;
  if (l) {
    On();
    const a = e.setupContext = l.length > 1 ? cc(e) : null, i = La(e), o = Ma(
      l,
      e,
      0,
      [
        e.props,
        a
      ]
    ), s = Gu(o);
    if (In(), i(), (s || e.sp) && !Bl(e) && Vd(e), s) {
      if (o.then(qr, qr), t)
        return o.then((u) => {
          Mr(e, u);
        }).catch((u) => {
          Yi(u, e, 0);
        });
      e.asyncDep = o;
    } else
      Mr(e, o);
  } else
    dc(e);
}
function Mr(e, t, n) {
  We(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ut(t) && (e.setupState = kd(t)), dc(e);
}
function dc(e, t, n) {
  const l = e.type;
  e.render || (e.render = l.render || yn);
  {
    const a = La(e);
    On();
    try {
      Wv(e);
    } finally {
      In(), a();
    }
  }
}
const $m = {
  get(e, t) {
    return qt(e, "get", ""), e[t];
  }
};
function cc(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, $m),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function ao(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(kd(Go(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in ba)
        return ba[n](e);
    },
    has(t, n) {
      return n in t || n in ba;
    }
  })) : e.proxy;
}
function Em(e, t = !0) {
  return We(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Om(e) {
  return We(e) && "__vccOpts" in e;
}
const U = (e, t) => $v(e, t, Aa);
function ke(e, t, n) {
  try {
    Ci(-1);
    const l = arguments.length;
    return l === 2 ? ut(t) && !Me(t) ? Ia(t) ? L(e, null, [t]) : L(e, t) : L(e, null, t) : (l > 3 ? n = Array.prototype.slice.call(arguments, 2) : l === 3 && Ia(n) && (n = [n]), L(e, t, n));
  } finally {
    Ci(1);
  }
}
function Us(e, t, n, l) {
  const a = n[l];
  if (a && Im(a, e))
    return a;
  const i = t();
  return i.memo = e.slice(), i.cacheIndex = l, n[l] = i;
}
function Im(e, t) {
  const n = e.memo;
  if (n.length != t.length)
    return !1;
  for (let l = 0; l < n.length; l++)
    if (Bt(n[l], t[l]))
      return !1;
  return zl > 0 && jt && jt.push(e), !0;
}
const Am = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ns;
const Dr = typeof window < "u" && window.trustedTypes;
if (Dr)
  try {
    ns = /* @__PURE__ */ Dr.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const fc = ns ? (e) => ns.createHTML(e) : (e) => e, Pm = "http://www.w3.org/2000/svg", Tm = "http://www.w3.org/1998/Math/MathML", Cn = typeof document < "u" ? document : null, Nr = Cn && /* @__PURE__ */ Cn.createElement("template"), Vm = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, l) => {
    const a = t === "svg" ? Cn.createElementNS(Pm, e) : t === "mathml" ? Cn.createElementNS(Tm, e) : n ? Cn.createElement(e, { is: n }) : Cn.createElement(e);
    return e === "select" && l && l.multiple != null && a.setAttribute("multiple", l.multiple), a;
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
  insertStaticContent(e, t, n, l, a, i) {
    const o = n ? n.previousSibling : t.lastChild;
    if (a && (a === i || a.nextSibling))
      for (; t.insertBefore(a.cloneNode(!0), n), !(a === i || !(a = a.nextSibling)); )
        ;
    else {
      Nr.innerHTML = fc(
        l === "svg" ? `<svg>${e}</svg>` : l === "mathml" ? `<math>${e}</math>` : e
      );
      const s = Nr.content;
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
}, Mn = "transition", sa = "animation", Hl = Symbol("_vtc"), vc = {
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
}, Rm = /* @__PURE__ */ xt(
  {},
  qv,
  vc
), rl = (e, t = []) => {
  Me(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Lr = (e) => e ? Me(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function qm(e) {
  const t = {};
  for (const Q in e)
    Q in vc || (t[Q] = e[Q]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: l,
    duration: a,
    enterFromClass: i = `${n}-enter-from`,
    enterActiveClass: o = `${n}-enter-active`,
    enterToClass: s = `${n}-enter-to`,
    appearFromClass: u = i,
    appearActiveClass: d = o,
    appearToClass: r = s,
    leaveFromClass: c = `${n}-leave-from`,
    leaveActiveClass: v = `${n}-leave-active`,
    leaveToClass: m = `${n}-leave-to`
  } = e, p = Mm(a), b = p && p[0], w = p && p[1], {
    onBeforeEnter: k,
    onEnter: $,
    onEnterCancelled: x,
    onLeave: S,
    onLeaveCancelled: B,
    onBeforeAppear: T = k,
    onAppear: N = $,
    onAppearCancelled: q = x
  } = t, V = (Q, ie, X, G) => {
    Q._enterCancelled = G, Nn(Q, ie ? r : s), Nn(Q, ie ? d : o), X && X();
  }, K = (Q, ie) => {
    Q._isLeaving = !1, Nn(Q, c), Nn(Q, m), Nn(Q, v), ie && ie();
  }, te = (Q) => (ie, X) => {
    const G = Q ? N : $, ae = () => V(ie, Q, X);
    rl(G, [ie, ae]), Fr(() => {
      Nn(ie, Q ? u : i), pn(ie, Q ? r : s), Lr(G) || Br(ie, l, b, ae);
    });
  };
  return xt(t, {
    onBeforeEnter(Q) {
      rl(k, [Q]), pn(Q, i), pn(Q, o);
    },
    onBeforeAppear(Q) {
      rl(T, [Q]), pn(Q, u), pn(Q, d);
    },
    onEnter: te(!1),
    onAppear: te(!0),
    onLeave(Q, ie) {
      Q._isLeaving = !0;
      const X = () => K(Q, ie);
      pn(Q, c), Q._enterCancelled ? (pn(Q, v), ls(Q)) : (ls(Q), pn(Q, v)), Fr(() => {
        Q._isLeaving && (Nn(Q, c), pn(Q, m), Lr(S) || Br(Q, l, w, X));
      }), rl(S, [Q, X]);
    },
    onEnterCancelled(Q) {
      V(Q, !1, void 0, !0), rl(x, [Q]);
    },
    onAppearCancelled(Q) {
      V(Q, !0, void 0, !0), rl(q, [Q]);
    },
    onLeaveCancelled(Q) {
      K(Q), rl(B, [Q]);
    }
  });
}
function Mm(e) {
  if (e == null)
    return null;
  if (ut(e))
    return [$o(e.enter), $o(e.leave)];
  {
    const t = $o(e);
    return [t, t];
  }
}
function $o(e) {
  return zf(e);
}
function pn(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[Hl] || (e[Hl] = /* @__PURE__ */ new Set())).add(t);
}
function Nn(e, t) {
  t.split(/\s+/).forEach((l) => l && e.classList.remove(l));
  const n = e[Hl];
  n && (n.delete(t), n.size || (e[Hl] = void 0));
}
function Fr(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let Dm = 0;
function Br(e, t, n, l) {
  const a = e._endId = ++Dm, i = () => {
    a === e._endId && l();
  };
  if (n != null)
    return setTimeout(i, n);
  const { type: o, timeout: s, propCount: u } = mc(e, t);
  if (!o)
    return l();
  const d = o + "end";
  let r = 0;
  const c = () => {
    e.removeEventListener(d, v), i();
  }, v = (m) => {
    m.target === e && ++r >= u && c();
  };
  setTimeout(() => {
    r < u && c();
  }, s + 1), e.addEventListener(d, v);
}
function mc(e, t) {
  const n = window.getComputedStyle(e), l = (p) => (n[p] || "").split(", "), a = l(`${Mn}Delay`), i = l(`${Mn}Duration`), o = Ur(a, i), s = l(`${sa}Delay`), u = l(`${sa}Duration`), d = Ur(s, u);
  let r = null, c = 0, v = 0;
  t === Mn ? o > 0 && (r = Mn, c = o, v = i.length) : t === sa ? d > 0 && (r = sa, c = d, v = u.length) : (c = Math.max(o, d), r = c > 0 ? o > d ? Mn : sa : null, v = r ? r === Mn ? i.length : u.length : 0);
  const m = r === Mn && /\b(?:transform|all)(?:,|$)/.test(
    l(`${Mn}Property`).toString()
  );
  return {
    type: r,
    timeout: c,
    propCount: v,
    hasTransform: m
  };
}
function Ur(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, l) => jr(n) + jr(e[l])));
}
function jr(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function ls(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Nm(e, t, n) {
  const l = e[Hl];
  l && (t = (t ? [t, ...l] : [...l]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const xi = Symbol("_vod"), pc = Symbol("_vsh"), Mt = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[xi] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : ra(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: l }) {
    !t != !n && (l ? t ? (l.beforeEnter(e), ra(e, !0), l.enter(e)) : l.leave(e, () => {
      ra(e, !1);
    }) : ra(e, t));
  },
  beforeUnmount(e, { value: t }) {
    ra(e, t);
  }
};
function ra(e, t) {
  e.style.display = t ? e[xi] : "none", e[pc] = !t;
}
const Lm = Symbol(""), Fm = /(?:^|;)\s*display\s*:/;
function Bm(e, t, n) {
  const l = e.style, a = gt(n);
  let i = !1;
  if (n && !a) {
    if (t)
      if (gt(t))
        for (const o of t.split(";")) {
          const s = o.slice(0, o.indexOf(":")).trim();
          n[s] == null && oi(l, s, "");
        }
      else
        for (const o in t)
          n[o] == null && oi(l, o, "");
    for (const o in n)
      o === "display" && (i = !0), oi(l, o, n[o]);
  } else if (a) {
    if (t !== n) {
      const o = l[Lm];
      o && (n += ";" + o), l.cssText = n, i = Fm.test(n);
    }
  } else t && e.removeAttribute("style");
  xi in e && (e[xi] = i ? l.display : "", e[pc] && (l.display = "none"));
}
const zr = /\s*!important$/;
function oi(e, t, n) {
  if (Me(n))
    n.forEach((l) => oi(e, t, l));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const l = Um(e, t);
    zr.test(n) ? e.setProperty(
      Vn(l),
      n.replace(zr, ""),
      "important"
    ) : e[l] = n;
  }
}
const Hr = ["Webkit", "Moz", "ms"], Eo = {};
function Um(e, t) {
  const n = Eo[t];
  if (n)
    return n;
  let l = Ht(t);
  if (l !== "filter" && l in e)
    return Eo[t] = l;
  l = Hi(l);
  for (let a = 0; a < Hr.length; a++) {
    const i = Hr[a] + l;
    if (i in e)
      return Eo[t] = i;
  }
  return t;
}
const Wr = "http://www.w3.org/1999/xlink";
function Kr(e, t, n, l, a, i = Jf(t)) {
  l && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Wr, t.slice(6, t.length)) : e.setAttributeNS(Wr, t, n) : n == null || i && !Zu(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : un(n) ? String(n) : n
  );
}
function _r(e, t, n, l, a) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? fc(n) : n);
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
    s === "boolean" ? n = Zu(n) : n == null && s === "string" ? (n = "", o = !0) : s === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(a || t);
}
function $n(e, t, n, l) {
  e.addEventListener(t, n, l);
}
function jm(e, t, n, l) {
  e.removeEventListener(t, n, l);
}
const Gr = Symbol("_vei");
function zm(e, t, n, l, a = null) {
  const i = e[Gr] || (e[Gr] = {}), o = i[t];
  if (l && o)
    o.value = l;
  else {
    const [s, u] = Hm(t);
    if (l) {
      const d = i[t] = _m(
        l,
        a
      );
      $n(e, s, d, u);
    } else o && (jm(e, s, o, u), i[t] = void 0);
  }
}
const Jr = /(?:Once|Passive|Capture)$/;
function Hm(e) {
  let t;
  if (Jr.test(e)) {
    t = {};
    let l;
    for (; l = e.match(Jr); )
      e = e.slice(0, e.length - l[0].length), t[l[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Vn(e.slice(2)), t];
}
let Oo = 0;
const Wm = /* @__PURE__ */ Promise.resolve(), Km = () => Oo || (Wm.then(() => Oo = 0), Oo = Date.now());
function _m(e, t) {
  const n = (l) => {
    if (!l._vts)
      l._vts = Date.now();
    else if (l._vts <= n.attached)
      return;
    dn(
      Gm(l, n.value),
      t,
      5,
      [l]
    );
  };
  return n.value = e, n.attached = Km(), n;
}
function Gm(e, t) {
  if (Me(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (l) => (a) => !a._stopped && l && l(a)
    );
  } else
    return t;
}
const Yr = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Jm = (e, t, n, l, a, i) => {
  const o = a === "svg";
  t === "class" ? Nm(e, l, o) : t === "style" ? Bm(e, n, l) : ji(t) ? Es(t) || zm(e, t, n, l, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Ym(e, t, l, o)) ? (_r(e, t, l), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Kr(e, t, l, o, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !gt(l)) ? _r(e, Ht(t), l, i, t) : (t === "true-value" ? e._trueValue = l : t === "false-value" && (e._falseValue = l), Kr(e, t, l, o));
};
function Ym(e, t, n, l) {
  if (l)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Yr(t) && We(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return Yr(t) && gt(n) ? !1 : t in e;
}
const hc = /* @__PURE__ */ new WeakMap(), gc = /* @__PURE__ */ new WeakMap(), $i = Symbol("_moveCb"), Xr = Symbol("_enterCb"), Xm = (e) => (delete e.props.mode, e), Zm = /* @__PURE__ */ Xm({
  name: "TransitionGroup",
  props: /* @__PURE__ */ xt({}, Rm, {
    tag: String,
    moveClass: String
  }),
  setup(e, { slots: t }) {
    const n = Et(), l = Rv();
    let a, i;
    return Yn(() => {
      if (!a.length)
        return;
      const o = e.moveClass || `${e.name || "v"}-move`;
      if (!lp(
        a[0].el,
        n.vnode.el,
        o
      )) {
        a = [];
        return;
      }
      a.forEach(ep), a.forEach(tp);
      const s = a.filter(np);
      ls(n.vnode.el), s.forEach((u) => {
        const d = u.el, r = d.style;
        pn(d, o), r.transform = r.webkitTransform = r.transitionDuration = "";
        const c = d[$i] = (v) => {
          v && v.target !== d || (!v || v.propertyName.endsWith("transform")) && (d.removeEventListener("transitionend", c), d[$i] = null, Nn(d, o));
        };
        d.addEventListener("transitionend", c);
      }), a = [];
    }), () => {
      const o = Xe(e), s = qm(o);
      let u = o.tag || Y;
      if (a = [], i)
        for (let d = 0; d < i.length; d++) {
          const r = i[d];
          r.el && r.el instanceof Element && (a.push(r), Ea(
            r,
            Yo(
              r,
              s,
              l,
              n
            )
          ), hc.set(
            r,
            r.el.getBoundingClientRect()
          ));
        }
      i = t.default ? Td(t.default()) : [];
      for (let d = 0; d < i.length; d++) {
        const r = i[d];
        r.key != null && Ea(
          r,
          Yo(r, s, l, n)
        );
      }
      return L(u, null, i);
    };
  }
}), Qm = Zm;
function ep(e) {
  const t = e.el;
  t[$i] && t[$i](), t[Xr] && t[Xr]();
}
function tp(e) {
  gc.set(e, e.el.getBoundingClientRect());
}
function np(e) {
  const t = hc.get(e), n = gc.get(e), l = t.left - n.left, a = t.top - n.top;
  if (l || a) {
    const i = e.el.style;
    return i.transform = i.webkitTransform = `translate(${l}px,${a}px)`, i.transitionDuration = "0s", e;
  }
}
function lp(e, t, n) {
  const l = e.cloneNode(), a = e[Hl];
  a && a.forEach((s) => {
    s.split(/\s+/).forEach((u) => u && l.classList.remove(u));
  }), n.split(/\s+/).forEach((s) => s && l.classList.add(s)), l.style.display = "none";
  const i = t.nodeType === 1 ? t : t.parentNode;
  i.appendChild(l);
  const { hasTransform: o } = mc(l);
  return i.removeChild(l), o;
}
const Zn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Me(t) ? (n) => ni(t, n) : t;
};
function ap(e) {
  e.target.composing = !0;
}
function Zr(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const tn = Symbol("_assign"), et = {
  created(e, { modifiers: { lazy: t, trim: n, number: l } }, a) {
    e[tn] = Zn(a);
    const i = l || a.props && a.props.type === "number";
    $n(e, t ? "change" : "input", (o) => {
      if (o.target.composing) return;
      let s = e.value;
      n && (s = s.trim()), i && (s = mi(s)), e[tn](s);
    }), n && $n(e, "change", () => {
      e.value = e.value.trim();
    }), t || ($n(e, "compositionstart", ap), $n(e, "compositionend", Zr), $n(e, "change", Zr));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: l, trim: a, number: i } }, o) {
    if (e[tn] = Zn(o), e.composing) return;
    const s = (i || e.type === "number") && !/^0\d/.test(e.value) ? mi(e.value) : e.value, u = t ?? "";
    s !== u && (document.activeElement === e && e.type !== "range" && (l && t === n || a && e.value.trim() === u) || (e.value = u));
  }
}, Ei = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[tn] = Zn(n), $n(e, "change", () => {
      const l = e._modelValue, a = Wl(e), i = e.checked, o = e[tn];
      if (Me(l)) {
        const s = As(l, a), u = s !== -1;
        if (i && !u)
          o(l.concat(a));
        else if (!i && u) {
          const d = [...l];
          d.splice(s, 1), o(d);
        }
      } else if (Xl(l)) {
        const s = new Set(l);
        i ? s.add(a) : s.delete(a), o(s);
      } else
        o(bc(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Qr,
  beforeUpdate(e, t, n) {
    e[tn] = Zn(n), Qr(e, t, n);
  }
};
function Qr(e, { value: t, oldValue: n }, l) {
  e._modelValue = t;
  let a;
  if (Me(t))
    a = As(t, l.props.value) > -1;
  else if (Xl(t))
    a = t.has(l.props.value);
  else {
    if (t === n) return;
    a = gl(t, bc(e, !0));
  }
  e.checked !== a && (e.checked = a);
}
const yc = {
  created(e, { value: t }, n) {
    e.checked = gl(t, n.props.value), e[tn] = Zn(n), $n(e, "change", () => {
      e[tn](Wl(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, l) {
    e[tn] = Zn(l), t !== n && (e.checked = gl(t, l.props.value));
  }
}, mt = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, l) {
    const a = Xl(t);
    $n(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (o) => o.selected).map(
        (o) => n ? mi(Wl(o)) : Wl(o)
      );
      e[tn](
        e.multiple ? a ? new Set(i) : i : i[0]
      ), e._assigning = !0, st(() => {
        e._assigning = !1;
      });
    }), e[tn] = Zn(l);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    eu(e, t);
  },
  beforeUpdate(e, t, n) {
    e[tn] = Zn(n);
  },
  updated(e, { value: t }) {
    e._assigning || eu(e, t);
  }
};
function eu(e, t) {
  const n = e.multiple, l = Me(t);
  if (!(n && !l && !Xl(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const o = e.options[a], s = Wl(o);
      if (n)
        if (l) {
          const u = typeof s;
          u === "string" || u === "number" ? o.selected = t.some((d) => String(d) === String(s)) : o.selected = As(t, s) > -1;
        } else
          o.selected = t.has(s);
      else if (gl(Wl(o), t)) {
        e.selectedIndex !== a && (e.selectedIndex = a);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Wl(e) {
  return "_value" in e ? e._value : e.value;
}
function bc(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const js = {
  created(e, t, n) {
    Wa(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    Wa(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, l) {
    Wa(e, t, n, l, "beforeUpdate");
  },
  updated(e, t, n, l) {
    Wa(e, t, n, l, "updated");
  }
};
function ip(e, t) {
  switch (e) {
    case "SELECT":
      return mt;
    case "TEXTAREA":
      return et;
    default:
      switch (t) {
        case "checkbox":
          return Ei;
        case "radio":
          return yc;
        default:
          return et;
      }
  }
}
function Wa(e, t, n, l, a) {
  const o = ip(
    e.tagName,
    n.props && n.props.type
  )[a];
  o && o(e, t, n, l);
}
const op = ["ctrl", "shift", "alt", "meta"], sp = {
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
  exact: (e, t) => op.some((n) => e[`${n}Key`] && !t.includes(n))
}, Fe = (e, t) => {
  const n = e._withMods || (e._withMods = {}), l = t.join(".");
  return n[l] || (n[l] = ((a, ...i) => {
    for (let o = 0; o < t.length; o++) {
      const s = sp[t[o]];
      if (s && s(a, t)) return;
    }
    return e(a, ...i);
  }));
}, rp = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, $t = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), l = t.join(".");
  return n[l] || (n[l] = ((a) => {
    if (!("key" in a))
      return;
    const i = Vn(a.key);
    if (t.some(
      (o) => o === i || rp[o] === i
    ))
      return e(a);
  }));
}, up = /* @__PURE__ */ xt({ patchProp: Jm }, Vm);
let tu;
function dp() {
  return tu || (tu = am(up));
}
const pl = ((...e) => {
  const t = dp().createApp(...e), { mount: n } = t;
  return t.mount = (l) => {
    const a = fp(l);
    if (!a) return;
    const i = t._component;
    !We(i) && !i.render && !i.template && (i.template = a.innerHTML), a.nodeType === 1 && (a.textContent = "");
    const o = n(a, !1, cp(a));
    return a instanceof Element && (a.removeAttribute("v-cloak"), a.setAttribute("data-v-app", "")), o;
  }, t;
});
function cp(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function fp(e) {
  return gt(e) ? document.querySelector(e) : e;
}
function as(e) {
  return typeof e == "string" ? `'${e}'` : new mp().serialize(e);
}
const vp = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", Ka = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[vp.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function Io(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let l = 0;
  for (let a = 0; a < n; a++) {
    const i = e.charCodeAt(a), o = t.charCodeAt(a);
    if (i === o) continue;
    const s = i < 128 && Ka[i] ? Ka[i] : i + 128, u = o < 128 && Ka[o] ? Ka[o] : o + 128;
    if (s !== u) return s < u ? -1 : 1;
    l === 0 && (l = i > o ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : l;
}
const mp = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      hr(this, t, /* @__PURE__ */ new Map());
    }
    compare(l, a) {
      const i = typeof l, o = typeof a;
      return i === "string" && o === "string" ? Io(l, a) : i === "number" && o === "number" ? l - a : Io(this.serialize(l, !0), this.serialize(a, !0));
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
      const s = Object.keys(l).sort(Io);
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
      let a = ia(this, t).get(l);
      return a === void 0 && (ia(this, t).set(l, `#${ia(this, t).size}`), a = this.serializeObject(l), ia(this, t).set(l, a)), a;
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
function zn(e, t) {
  return e === t || as(e) === as(t);
}
function pp(e, t, n) {
  const l = e.findIndex((s) => zn(s, t)), a = e.findIndex((s) => zn(s, n));
  if (l === -1 || a === -1) return [];
  const [i, o] = [l, a].sort((s, u) => s - u);
  return e.slice(i, o + 1);
}
function Ao(e, t = Number.NEGATIVE_INFINITY, n = Number.POSITIVE_INFINITY) {
  return Math.min(n, Math.max(t, e));
}
const hp = "2.13.1";
function gp(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function yp(e, t) {
  return [(a) => {
    const i = jn(t, a);
    if (i || i === null) return i;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (a) => (to(t, a), a)];
}
function bp(e, t, n) {
  const l = Symbol.for(`reka-ui@${e}:${gp(t, n)}`);
  return yp(t, l);
}
function Tt(e, t) {
  return bp(hp, e, t);
}
function zs(e) {
  return typeof e == "string" && !e.includes("-");
}
function al(e, t, n) {
  return !n && t !== "template" && zs(t) ? e || void 0 : e;
}
const kp = [
  "button",
  "input",
  "select",
  "textarea",
  "fieldset",
  "option",
  "optgroup"
];
function kc(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && zs(e) && e !== "template" && !kp.includes(e) ? "true" : void 0;
}
function St() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function Hs(e, t, n) {
  const l = n.originalEvent.target, a = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && l.addEventListener(e, t, { once: !0 }), l.dispatchEvent(a);
}
function wa(e) {
  return e == null;
}
function Bn(e, t) {
  return wa(e) ? !1 : Array.isArray(e) ? e.some((n) => zn(n, t)) : zn(e, t);
}
function io(e, t) {
  return Zl() ? (qa(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function si() {
  const e = /* @__PURE__ */ new Set(), t = (i) => {
    e.delete(i);
  };
  return {
    on: (i) => {
      e.add(i);
      const o = () => t(i);
      return io(o), { off: o };
    },
    off: t,
    trigger: (...i) => Promise.all(Array.from(e).map((o) => o(...i))),
    clear: () => {
      e.clear();
    }
  };
}
// @__NO_SIDE_EFFECTS__
function wp(e) {
  let t = !1, n;
  const l = nd(!0);
  return ((...a) => (t || (n = l.run(() => e(...a)), t = !0), n));
}
const Kt = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const Cp = (e) => typeof e < "u", Sp = (e) => e != null, xp = Object.prototype.toString, $p = (e) => xp.call(e) === "[object Object]", nu = /* @__PURE__ */ Ep();
function Ep() {
  var e, t, n;
  return Kt && !!(!((e = window) === null || e === void 0 || (e = e.navigator) === null || e === void 0) && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) === null || t === void 0 || (t = t.navigator) === null || t === void 0 ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test((n = window) === null || n === void 0 ? void 0 : n.navigator.userAgent));
}
function ri(e) {
  return Array.isArray(e) ? e : [e];
}
function Op(e) {
  return Et();
}
// @__NO_SIDE_EFFECTS__
function Ip(e) {
  if (!Kt) return e;
  let t = 0, n, l;
  const a = () => {
    t -= 1, l && t <= 0 && (l.stop(), n = void 0, l = void 0);
  };
  return ((...i) => (t += 1, l || (l = nd(!0), n = l.run(() => e(...i))), io(a), n));
}
function wc(e, t = 1e4) {
  return wd((n, l) => {
    let a = bt(e), i;
    const o = () => setTimeout(() => {
      a = bt(e), l();
    }, bt(t));
    return io(() => {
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
function Ap(e, t) {
  Op() && Wt(e, t);
}
function Pp(e, t, n) {
  return xe(e, t, {
    ...n,
    immediate: !0
  });
}
const oo = Kt ? window : void 0;
function Sl(e) {
  var t;
  const n = bt(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function Pa(...e) {
  const t = (l, a, i, o) => (l.addEventListener(a, i, o), () => l.removeEventListener(a, i, o)), n = U(() => {
    const l = ri(bt(e[0])).filter((a) => a != null);
    return l.every((a) => typeof a != "string") ? l : void 0;
  });
  return Pp(() => {
    var l, a;
    return [
      (l = (a = n.value) === null || a === void 0 ? void 0 : a.map((i) => Sl(i))) !== null && l !== void 0 ? l : [oo].filter((i) => i != null),
      ri(bt(n.value ? e[1] : e[0])),
      ri(C(n.value ? e[2] : e[1])),
      bt(n.value ? e[3] : e[2])
    ];
  }, ([l, a, i, o], s, u) => {
    if (!(l != null && l.length) || !(a != null && a.length) || !(i != null && i.length)) return;
    const d = $p(o) ? { ...o } : o, r = l.flatMap((c) => a.flatMap((v) => i.map((m) => t(c, v, m, d))));
    u(() => {
      r.forEach((c) => c());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function Cc() {
  const e = At(!1), t = Et();
  return t && Ze(() => {
    e.value = !0;
  }, t), e;
}
// @__NO_SIDE_EFFECTS__
function Tp(e) {
  const t = /* @__PURE__ */ Cc();
  return U(() => (t.value, !!e()));
}
function Vp(e, t, n = {}) {
  const { window: l = oo, ...a } = n;
  let i;
  const o = /* @__PURE__ */ Tp(() => l && "MutationObserver" in l), s = () => {
    i && (i.disconnect(), i = void 0);
  }, u = xe(U(() => {
    const c = ri(bt(e)).map(Sl).filter(Sp);
    return new Set(c);
  }), (c) => {
    s(), o.value && c.size && (i = new MutationObserver(t), c.forEach((v) => i.observe(v, a)));
  }, {
    immediate: !0,
    flush: "post"
  }), d = () => i == null ? void 0 : i.takeRecords(), r = () => {
    u(), s();
  };
  return io(r), {
    isSupported: o,
    stop: r,
    takeRecords: d
  };
}
function Rp(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function qp(...e) {
  let t, n, l = {};
  e.length === 3 ? (t = e[0], n = e[1], l = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], l = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const { target: a = oo, eventName: i = "keydown", passive: o = !1, dedupe: s = !1 } = l, u = Rp(t);
  return Pa(a, i, (r) => {
    r.repeat && bt(s) || u(r) && n(r);
  }, o);
}
function Mp(e) {
  return JSON.parse(JSON.stringify(e));
}
// @__NO_SIDE_EFFECTS__
function Qn(e, t, n, l = {}) {
  var a, i;
  const { clone: o = !1, passive: s = !1, eventName: u, deep: d = !1, defaultValue: r, shouldEmit: c } = l, v = Et(), m = n || (v == null ? void 0 : v.emit) || (v == null || (a = v.$emit) === null || a === void 0 ? void 0 : a.bind(v)) || (v == null || (i = v.proxy) === null || i === void 0 || (i = i.$emit) === null || i === void 0 ? void 0 : i.bind(v == null ? void 0 : v.proxy));
  let p = u;
  t || (t = "modelValue"), p = p || `update:${t.toString()}`;
  const b = ($) => o ? typeof o == "function" ? o($) : Mp($) : $, w = () => Cp(e[t]) ? b(e[t]) : r, k = ($) => {
    c ? c($) && m(p, $) : m(p, $);
  };
  if (s) {
    const $ = A(w());
    let x = !1;
    return xe(() => e[t], (S) => {
      x || (x = !0, $.value = b(S), st(() => x = !1));
    }), xe($, (S) => {
      !x && (S !== e[t] || d) && k(S);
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
function Ws(e) {
  return e ? e.flatMap((t) => t.type === Y ? Ws(t.children) : [t]) : [];
}
const Dp = /* @__PURE__ */ Object.freeze({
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
}), Np = /\{(\w+)\}/g;
function Lp(e, t, n = {}) {
  return typeof t == "function" ? t(n) : t.replace(Np, (l, a) => a in n ? String(n[a]) : l);
}
const Fp = (e, ...t) => Lp(e, Dp[e], t[0]), [ea, qA] = /* @__PURE__ */ Tt("ConfigProvider"), Oi = /* @__PURE__ */ new WeakMap();
function Sc(e, t) {
  let n = Oi.get(e);
  n || (n = {
    owners: /* @__PURE__ */ new Set(),
    original: e.body.style.pointerEvents
  }, Oi.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function xc(e, t) {
  const n = Oi.get(e);
  n != null && n.owners.delete(t) && n.owners.size === 0 && (Oi.delete(e), e.body.style.pointerEvents = n.original);
}
const lu = Symbol("useBodyScrollLock"), Bp = /* @__PURE__ */ Ip(() => {
  const e = A(/* @__PURE__ */ new Map()), t = A();
  let n, l, a = 0;
  const i = U(() => {
    for (const r of e.value.values()) if (r) return !0;
    return !1;
  }), o = ea({ scrollBody: A(!0) });
  let s = null;
  const u = () => {
    if (n && (document.body.style.paddingRight = n.paddingRight, document.body.style.marginRight = n.marginRight, n = void 0), xc(document, lu), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", l !== void 0) {
      const { style: r } = document.documentElement;
      r.removeProperty("overflow");
      for (const { property: c, value: v, priority: m } of l) r.setProperty(c, v, m);
      l = void 0;
    }
    nu && (s == null || s()), t.value = void 0;
  }, d = (r) => {
    if (document.body.style.overflow = "hidden", r && l === void 0) {
      const { style: c } = document.documentElement;
      l = Up(c), c.overflow = "hidden";
    }
  };
  return xe(i, (r, c) => {
    var b;
    if (!Kt) return;
    if (a++, !r) {
      c && u();
      return;
    }
    const v = a;
    t.value === void 0 && (t.value = document.body.style.overflow);
    const m = window.innerWidth - document.documentElement.clientWidth, p = au(document.documentElement) || au(document.body);
    if (m > 0) {
      const { style: w } = document.body;
      n ?? (n = {
        paddingRight: w.paddingRight,
        marginRight: w.marginRight
      });
      const k = (b = o.scrollBody) == null ? void 0 : b.value;
      if (k) {
        const $ = typeof k == "object" ? k : {}, { padding: x = $.margin !== !0, margin: S = !1 } = $, B = getComputedStyle(document.body), T = (V, K) => V === !0 ? `${(Number.parseFloat(K) || 0) + m}px` : typeof V == "number" ? `${V}px` : String(V), N = x === !1 ? void 0 : T(x, B.paddingRight), q = S === !1 ? void 0 : T(S, B.marginRight);
        N !== void 0 && (w.paddingRight = N), q !== void 0 && (w.marginRight = q);
      }
      document.documentElement.style.setProperty("--scrollbar-width", `${m}px`), d(p);
    }
    if (nu) {
      let w;
      const k = Pa(document, [
        "touchstart",
        "touchend",
        "touchcancel"
      ], (x) => {
        const S = x.touches[0];
        w = x.type === "touchstart" && x.touches.length === 1 ? {
          identifier: S.identifier,
          x: S.clientX,
          y: S.clientY
        } : void 0;
      }, { passive: !0 }), $ = Pa(document, "touchmove", (x) => {
        const S = x.touches[0];
        w && x.touches.length === 1 && S.identifier === w.identifier && Math.hypot(S.clientX - w.x, S.clientY - w.y) <= 0.01 || (w = void 0, zp(x));
      }, { passive: !1 });
      s = () => {
        k(), $();
      };
    }
    st(() => {
      !i.value || v !== a || (Sc(document, lu), d(p));
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function Ks(e) {
  const t = Math.random().toString(36).substring(2, 7), n = Bp();
  n.value.set(t, e ?? !1);
  const l = U({
    get: () => n.value.get(t) ?? !1,
    set: (a) => n.value.set(t, a)
  });
  return Ap(() => {
    n.value.delete(t);
  }), l;
}
function Up(e) {
  const t = (l) => ({
    property: l,
    value: e.getPropertyValue(l),
    priority: e.getPropertyPriority(l)
  }), n = [t("overflow-x"), t("overflow-y")].filter(({ value: l }) => l);
  return n.length ? n : [t("overflow")].filter(({ value: l }) => l);
}
const jp = /\bsize\b/;
function au(e) {
  const { contain: t, containerType: n, contentVisibility: l } = getComputedStyle(e);
  return !!t && t !== "none" || jp.test(n ?? "") || !!l && l !== "visible";
}
function $c(e) {
  const t = window.getComputedStyle(e);
  if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
  {
    const n = e.parentNode;
    return !(n instanceof Element) || n.tagName === "BODY" ? !1 : $c(n);
  }
}
function zp(e) {
  const t = e || window.event, n = t.target;
  return n instanceof Element && $c(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
const Hp = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, Wp = /android/i;
function Kp() {
  return typeof navigator < "u" && Wp.test(navigator.userAgent);
}
function Ec(e) {
  const t = A(!1), n = A(!0), l = A(!1), a = U(() => t.value && n.value);
  function i() {
    t.value = !0, n.value = !0, l.value = !1;
  }
  function o(u) {
    u.data && (Hp.test(u.data) ? (n.value = !0, l.value = !0) : Kp() && !l.value && (n.value = !1));
  }
  function s(u) {
    st(() => {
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
function _s(e) {
  const t = ea({ dir: A("ltr") });
  return U(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function so(e) {
  const t = Et(), n = t == null ? void 0 : t.type.emits, l = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((a) => {
    l[ma(Ht(a))] = (...i) => e(a, ...i);
  }), l;
}
const iu = /^[\x20-\x7E]*$/, is = new RegExp("\\p{M}", "gu"), _p = /[\p{P}\s]/u, Gp = new RegExp("\\p{Decimal_Number}{2}", "u");
function ou(e, t) {
  if (t != null && t.ignorePunctuation && _p.test(e) || t != null && t.numeric && Gp.test(e)) return !0;
  if (iu.test(e)) return !1;
  const n = e.normalize("NFD").replace(is, "");
  return n.length !== e.length || !iu.test(n);
}
function Jp(e) {
  const t = U(() => C(e)), n = U(() => new Intl.Collator("en", {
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
    if (!ou(i, m) && !ou(o, m)) return !1;
    const p = [0];
    for (const $ of i) p.push(p.at(-1) + $.length);
    const b = l.value, w = s === "startsWith" ? 1 : p.length - 1, k = s !== "startsWith" && i.search(is) < 0 && o.search(is) < 0;
    for (let $ = 0; $ < w; $++) {
      const x = p[$], S = i.slice(x, p[$ + 1]);
      if (k && $ + 1 < w && u(S, "") === 0) {
        if (s === "includes" && u(S, o) === 0) return !0;
        continue;
      }
      const B = b(i.slice(x), o);
      if (B === 0) return !0;
      if (s === "endsWith" || $ + 2 === p.length) continue;
      const T = b(S, o);
      if (T === 0) return !0;
      if (T > 0 || B < 0) continue;
      let N = $ + 2, q = p.length - 2;
      for (; N <= q; ) {
        const V = Math.floor((N + q) / 2), K = b(i.slice(x, p[V]), o);
        if (K === 0) return !0;
        K < 0 ? N = V + 1 : q = V - 1;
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
let Po = 0;
function Yp(e = !0) {
  An((t) => {
    if (!Kt || !bt(e)) return;
    const n = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", n[0] ?? Ii()), document.body.insertAdjacentElement("beforeend", n[1] ?? Ii()), Po++, t(() => {
      Po === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((l) => l.remove()), Po--;
    });
  });
}
function Ii(e = "data-reka-focus-guard") {
  const t = document.createElement("span");
  return t.setAttribute(e, ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
function Gs(e) {
  return U(() => {
    var t;
    return bt(e) ? !!((t = Sl(e)) != null && t.closest("form")) : !0;
  });
}
function Oc(e, t) {
  if (!t.default) return null;
  const n = Ws(t.default()), l = n.findIndex((u) => u.type !== cn);
  if (l === -1) return n;
  const a = n[l], i = a.props ? Ue(e, a.props) : e;
  i !== e && delete i.ref;
  const o = Xn({
    ...a,
    props: {}
  }, i);
  o.props.disabled === !1 && zs(o.type) && (o.props.disabled = void 0);
  const s = kc(o.type, o.props);
  return s && (o.props["aria-disabled"] = s), n.length === 1 ? o : (n[l] = o, n);
}
const su = /* @__PURE__ */ Ve({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup() {
    const { attrs: e, slots: t } = Et();
    return () => Oc(e, t);
  }
}), Xp = [
  "area",
  "img",
  "input"
];
function os(e) {
  return !!e && typeof e == "object" && (!!e.template || os(e.extends) || Array.isArray(e.mixins) && e.mixins.some(os));
}
function Zp(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : os(t);
}
const Qp = /^[a-z][\w.-]*$/i, eh = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, th = /[_.]/;
function nh(e) {
  return !Qp.test(e) || eh.test(e) ? !1 : e.includes("-") || !th.test(e);
}
function lh(e) {
  return typeof e == "string" ? !nh(e) : Zp(e);
}
const Qe = /* @__PURE__ */ Ve({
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
      if (l.asChild || a === "template") return Oc(t, n);
      if (typeof a == "string" && Xp.includes(a)) return ke(a, t);
      const o = lh(a) ? "div" : a, s = kc(o, t);
      return ke(o, s ? {
        ...t,
        "aria-disabled": s
      } : t, { default: n.default });
    };
  }
});
function Ic(e) {
  var t;
  if (e && "$el" in e && ["#text", "#comment"].includes((t = e.$el) == null ? void 0 : t.nodeName)) {
    let n = e.$.subTree;
    for (; n.component; ) n = n.component.subTree;
    const l = e.$el.nextElementSibling;
    return n.anchor && l && l.compareDocumentPosition(n.anchor) & 4 ? l : void 0;
  }
  return Sl(e);
}
function el() {
  const e = A(), t = U(() => Ic(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function tt() {
  const e = Et(), t = A(), n = U(() => o());
  function l() {
    var p;
    i((p = t.value) == null ? void 0 : p.$), n.value !== o() && yv(t);
  }
  Yn(l);
  let a;
  function i(p) {
    var b;
    for (; p; p = (b = p.subTree) == null ? void 0 : b.component)
      p.type === Qe && !p.props.asChild && p.props.as !== "template" || (a ?? (a = /* @__PURE__ */ new WeakSet()), a.has(p) || (a.add(p), Yn(l, p)));
  }
  function o() {
    return Ic(t.value);
  }
  if (!Kt) return {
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
            var T, N;
            const S = t.value, B = S instanceof Element || (T = S == null ? void 0 : S.$) == null ? void 0 : T.exposed;
            return B && $ in B ? B[$] : (N = x == null ? void 0 : x.get) == null ? void 0 : N.call(x);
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
function Ac(e) {
  const t = Et(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((o, s) => {
    const u = (t == null ? void 0 : t.type.props[s]).default;
    return u !== void 0 && (o[s] = u), o;
  }, {}), l = [];
  let a;
  if (t) {
    const o = a = At(0);
    Qi(() => {
      let s = 0;
      for (const u in t.vnode.props) if (l[s++] !== u) {
        o.value++;
        return;
      }
      s !== l.length && o.value++;
    });
  }
  const i = Sv(e);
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
function ah(e, t) {
  const n = Ac(e), l = t ? so(t) : {};
  return U(() => ({
    ...n.value,
    ...l
  }));
}
function Pc() {
  var t, n;
  const e = (n = (t = Et()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const To = Symbol.for("reka-ui:agent"), En = globalThis[To] || (globalThis[To] = {});
function ta(e, t, n, l, a) {
  var i;
  (i = En.root) == null || i.call(En, e, t, n, l, a);
}
function Tc(e, t, n, l) {
  var a;
  (a = En.item) == null || a.call(En, e, t, n, l);
}
var ih = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, Pl = /* @__PURE__ */ new WeakMap(), _a = /* @__PURE__ */ new WeakMap(), Ga = {}, Vo = 0, Vc = function(e) {
  return e && (e.host || Vc(e.parentNode));
}, oh = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var l = Vc(n);
    return l && e.contains(l) ? l : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, sh = function(e, t, n, l) {
  var a = oh(t, Array.isArray(e) ? e : [e]);
  Ga[n] || (Ga[n] = /* @__PURE__ */ new WeakMap());
  var i = Ga[n], o = [], s = /* @__PURE__ */ new Set(), u = new Set(a), d = function(c) {
    !c || s.has(c) || (s.add(c), d(c.parentNode));
  };
  a.forEach(d);
  var r = function(c) {
    !c || u.has(c) || Array.prototype.forEach.call(c.children, function(v) {
      if (s.has(v))
        r(v);
      else
        try {
          var m = v.getAttribute(l), p = m !== null && m !== "false", b = (Pl.get(v) || 0) + 1, w = (i.get(v) || 0) + 1;
          Pl.set(v, b), i.set(v, w), o.push(v), b === 1 && p && _a.set(v, !0), w === 1 && v.setAttribute(n, "true"), p || v.setAttribute(l, "true");
        } catch (k) {
          console.error("aria-hidden: cannot operate on ", v, k);
        }
    });
  };
  return r(t), s.clear(), Vo++, function() {
    o.forEach(function(c) {
      var v = Pl.get(c) - 1, m = i.get(c) - 1;
      Pl.set(c, v), i.set(c, m), v || (_a.has(c) || c.removeAttribute(l), _a.delete(c)), m || c.removeAttribute(n);
    }), Vo--, Vo || (Pl = /* @__PURE__ */ new WeakMap(), Pl = /* @__PURE__ */ new WeakMap(), _a = /* @__PURE__ */ new WeakMap(), Ga = {});
  };
}, rh = function(e, t, n) {
  n === void 0 && (n = "data-aria-hidden");
  var l = Array.from(Array.isArray(e) ? e : [e]), a = ih(e);
  return a ? (l.push.apply(l, Array.from(a.querySelectorAll("[aria-live], script"))), sh(l, a, n, "aria-hidden")) : function() {
    return null;
  };
};
function uh(e) {
  let t;
  function n() {
    t == null || t(), t = void 0;
  }
  xe(() => Sl(e), async (l, a, i) => {
    var u;
    if (n(), !l) return;
    let o = !1;
    if (i(() => {
      o = !0;
    }), await st(), await st(), o) return;
    let s = !1;
    try {
      s = !!(l != null && l.closest("[popover]:not(:popover-open)"));
    } catch {
    }
    s || ((u = En.hiding) == null || u.call(En), t = rh(l));
  }, { flush: "sync" }), Wt(n);
}
function Pn(e, t = "reka") {
  const n = ea({ useId: void 0 }), l = n.useId ? n.useId() : Cl();
  return t ? `${t}-${l}` : l;
}
function dh() {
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
const ss = /* @__PURE__ */ new WeakMap();
function ch(e, t, n) {
  let l = ss.get(e);
  l || ss.set(e, l = {});
  let a = l[t];
  if (a) return a;
  if (a = l[t] = {
    claims: /* @__PURE__ */ new Map(),
    types: /* @__PURE__ */ new Set(),
    id: At()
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
function ru(e) {
  const t = e.claims.values().next().value;
  e.id.value !== t && (e.id.value = t);
}
function Rc(e) {
  const t = e.attrs.id;
  return typeof t == "string" && t ? t : void 0;
}
function uu(e) {
  return e.provides;
}
function fh(e, t) {
  for (let n = e.parent; n; n = n.parent) {
    const l = uu(n);
    if (!(n.parent && l === uu(n.parent)) && Object.getOwnPropertySymbols(l).some((a) => l[a] === t))
      return n;
  }
}
function fa(e, t) {
  if (e) {
    if (e.component)
      t(e.component), fa(e.component.subTree, t);
    else if (e.suspense)
      fa(e.suspense.activeBranch, t), fa(e.suspense.pendingBranch, t);
    else if (Array.isArray(e.children)) for (const n of e.children) fa(n, t);
  }
}
function vh(e, t) {
  var l;
  const n = fh(e, t);
  !n || !n.update || ((l = n.proxy) == null || l.$forceUpdate(), fa(n.subTree, (a) => {
    var i;
    a !== e && !a.isUnmounted && a.update && ((i = a.proxy) == null || i.$forceUpdate());
  }));
}
function qc(e) {
  var l, a;
  const t = (l = e.subTree) == null ? void 0 : l.el, n = t == null ? void 0 : t.id;
  return n && n !== ((a = e.subTree.props) == null ? void 0 : a.id) ? n : void 0;
}
function du(e, t, n, l, a, i) {
  var c;
  const o = !((c = ss.get(t)) != null && c[n]), s = ch(t, n, l);
  s.types.add(e.type);
  const u = () => {
    const v = a && qc(e) || Rc(e);
    v ? s.claims.set(e, v) : s.claims.delete(e), ru(s);
  };
  u(), o && l && vh(e, t);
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
    i ? Ze(v, e) : v(), Yn(v, e);
  } else Qi(u, e);
  Wt(() => {
    d == null || d.disconnect(), s.claims.delete(e), ru(s);
  }, e);
}
function Mc(e, t, n = !0) {
  const l = Et();
  if (!l) return;
  const a = !!l.props.asChild;
  Rc(l) ? du(l, e, t, n, a, !0) : a && Ze(() => {
    qc(l) && du(l, e, t, n, !0, !1);
  });
}
function mh(e) {
  const t = A(), n = U(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.width) ?? 0;
  }), l = U(() => {
    var i;
    return ((i = t.value) == null ? void 0 : i.height) ?? 0;
  });
  let a;
  return Ze(() => {
    const i = Sl(e);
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
  }), Ot(() => {
    a == null || a.disconnect(), a = void 0;
  }), {
    width: n,
    height: l
  };
}
function ph(e, t) {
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
function xl() {
  var e;
  return ((e = ea(null)) == null ? void 0 : e.translate) ?? Fp;
}
const cu = /* @__PURE__ */ new WeakMap();
function Dc(e) {
  let t = cu.get(e);
  return t || (t = A(0), cu.set(e, t)), t;
}
function Nc(e, t) {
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
function hh(e, t, n) {
  const l = eo();
  let a = l.id;
  typeof a == "string" && a ? e.triggerId = a : e.triggerId, Qi(() => {
    l.id !== a && (a = l.id, typeof a == "string" && a && (e.triggerId = a));
  });
  const i = () => {
    var s;
    const o = (s = t.value) == null ? void 0 : s.id;
    o && o !== e.triggerId && (e.triggerId = o);
  };
  Ze(i), Yn(i);
}
function Lc(e, t) {
  hh({
    get triggerId() {
      return e.contentId;
    },
    set triggerId(n) {
      e.contentId = n;
    }
  }, t), gh(e, t);
}
function gh(e, t) {
  xe(t, (n) => {
    n != null && n.id && n.id !== e.contentId && (e.contentId = n.id);
  }, { flush: "post" });
}
function Fc(e, t) {
  const n = Dc(e), l = Et();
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
  Md(() => {
    for (let v = l.parent; v && !o; v = v.parent) o = !!v.isDeactivated;
    i(!o);
  }), Ze(c), xe(t, c, { flush: "post" }), Ms(() => {
    o = !1, c();
  }), Ds(() => {
    o = !0, c();
  }), Wt(() => {
    u == null || u.disconnect(), i(!1);
  });
}
function Bc(e, t = e) {
  const n = Dc(t);
  return U(() => n.value > 0 && e.contentId || void 0);
}
function yh(e) {
  var t, n;
  return ((t = e.value) == null ? void 0 : t.textValue) || ((n = e.ref.textContent) == null ? void 0 : n.trim()) || "";
}
function bh(e) {
  const t = wc("", 1e3), n = (i, o, s) => (t.value = t.value + i, wh(o, t.value, s, yh));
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
function kh(e, t) {
  return e.map((n, l) => e[(t + l) % e.length]);
}
function wh(e, t, n, l = String) {
  const i = t.length > 1 && Array.from(t).every((r) => r === t[0]) ? t[0] : t, o = n ? e.indexOf(n) : -1;
  let s = kh(e, Math.max(o, 0));
  i.length === 1 && (s = s.filter((r) => r !== n));
  const d = s.find((r) => l(r).toLowerCase().startsWith(i.toLowerCase()));
  return d !== n ? d : void 0;
}
function Ch(e, t) {
  var $;
  const n = A(), l = A("none"), a = A(e), i = e.value ? "mounted" : "unmounted";
  let o;
  const s = (($ = t.value) == null ? void 0 : $.ownerDocument.defaultView) ?? oo, { state: u, dispatch: d } = ph(i, {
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
    var S;
    if (Kt) {
      const B = new CustomEvent(x, {
        bubbles: !1,
        cancelable: !1
      });
      (S = t.value) == null || S.dispatchEvent(B);
    }
  };
  let c = !1;
  const v = () => {
    r("enter"), ua(t.value) === "none" && r("after-enter");
  };
  xe(e, async (x, S) => {
    var T;
    const B = S !== x;
    if (await st(), B) {
      c = !1;
      const N = l.value, q = ua(t.value);
      x ? (d("MOUNT"), t.value ? v() : c = !0) : q === "none" || q === "undefined" || ((T = n.value) == null ? void 0 : T.display) === "none" ? (d("UNMOUNT"), r("leave"), r("after-leave")) : S && N !== q ? (d("ANIMATION_OUT"), r("leave")) : (d("UNMOUNT"), r("after-leave"));
    }
  }, { immediate: !0 });
  const m = (x) => {
    if (x.target !== t.value) return;
    const S = ua(t.value), B = S.includes(CSS.escape(x.animationName)), T = u.value === "mounted" ? "enter" : "leave";
    if (B && (r(`after-${T}`), d("ANIMATION_END"), !a.value)) {
      const N = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", o = s == null ? void 0 : s.setTimeout(() => {
        var q;
        ((q = t.value) == null ? void 0 : q.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = N);
      });
    }
    S === "none" && d("ANIMATION_END");
  }, p = (x) => {
    x.target === t.value && (l.value = ua(t.value));
  }, b = xe(t, (x, S, B) => {
    x ? (n.value = getComputedStyle(x), x.addEventListener("animationstart", p), x.addEventListener("animationcancel", m), x.addEventListener("animationend", m), B(() => {
      n.value = void 0, o !== void 0 && (s == null || s.clearTimeout(o)), x.removeEventListener("animationstart", p), x.removeEventListener("animationcancel", m), x.removeEventListener("animationend", m);
    }), c && (c = !1, v())) : d("ANIMATION_END");
  }, { immediate: !0 }), w = xe(u, (x) => {
    l.value = x === "mounted" ? ua(t.value) : "none";
  });
  return Ot(() => {
    b(), w(), o !== void 0 && (s == null || s.clearTimeout(o));
  }), { isPresent: U(() => ["mounted", "unmountSuspended"].includes(u.value)) };
}
function ua(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var Fa = /* @__PURE__ */ Ve({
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
    const { present: l, forceMount: a } = nl(e), i = A(), { isPresent: o } = Ch(l, i);
    n({ present: o });
    let s = t.default({ present: o.value });
    s = Ws(s || []);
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
    return () => a.value || l.value || o.value ? ke(t.default({ present: o.value })[0], { ref: (r) => {
      const c = Sl(r);
      return c ? (typeof (c == null ? void 0 : c.hasAttribute) > "u" || (c != null && c.hasAttribute("data-reka-popper-content-wrapper") ? i.value = c.firstElementChild : i.value = c), c) : (i.value = void 0, c);
    } }) : null;
  }
});
function Uc(e) {
  const t = Object.keys(e), n = Zl(), l = At(0);
  let a = !1;
  function i() {
    if (a = !0, !Kt || n && !n.active) return;
    const o = () => xe(t.map((s) => e[s]), () => {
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
const [qn, Sh] = /* @__PURE__ */ Tt("DialogRoot");
var xh = /* @__PURE__ */ Ve({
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
    const n = e, a = /* @__PURE__ */ Qn(n, "open", t, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), i = A(), o = A(), s = A(!1), { modal: u, unmountOnHide: d } = nl(n), r = qn(null), c = A(0);
    let v;
    if (r) {
      const p = Symbol("nestedDialog");
      xe([a, c], ([b, w]) => r.onNestedOpenChange(p, w + (b ? 1 : 0)), { immediate: !0 }), Wt(() => r.onNestedOpenChange(p, 0));
    }
    const m = Sh(Nc({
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
    return ta("dialog", m, n), (p, b) => Ce(p.$slots, "default", {
      open: C(a),
      close: () => a.value = !1
    });
  }
}), $h = xh, Eh = /* @__PURE__ */ Ve({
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
    tt();
    const n = qn();
    return (l, a) => (f(), J(C(Qe), Ue(t, {
      type: e.as === "button" ? "button" : void 0,
      onClick: a[0] || (a[0] = (i) => C(n).onOpenChange(!1))
    }), {
      default: W(() => [Ce(l.$slots, "default")]),
      _: 3
    }, 16, ["type"]));
  }
}), Oh = Eh;
const Ih = "kept", Tl = (e) => e.arg === Ih, jc = (e) => ({
  ...e,
  transition: null
}), fu = (e) => {
  var t;
  return (t = e.transition) != null && t.persisted ? e : jc(e);
}, zc = {
  name: "show",
  beforeMount(e, t, n, l) {
    Tl(t) && Mt.beforeMount(e, t, fu(n), l);
  },
  mounted(e, t, n, l) {
    Tl(t) && Mt.mounted(e, t, fu(n), l);
  },
  updated(e, t, n, l) {
    var i;
    const a = ((i = l.dirs) == null ? void 0 : i.some((o) => o.dir === zc && Tl(o))) ?? !1;
    Tl(t) ? a ? Mt.updated(e, t, n, l) : Mt.beforeMount(e, t, jc(n), null) : a && Mt.updated(e, {
      ...t,
      value: !0
    }, n, l);
  },
  beforeUnmount(e, t, n, l) {
    Tl(t) && Mt.beforeUnmount(e, t, n, l);
  },
  getSSRProps(e) {
    return Tl(e) && !e.value ? { style: { display: "none" } } : {};
  }
}, Ro = "focusScope.autoFocusOnMount", qo = "focusScope.autoFocusOnUnmount", vu = {
  bubbles: !1,
  cancelable: !0
}, rs = /* @__PURE__ */ new WeakMap();
function Kl(e) {
  var a;
  const t = e == null ? void 0 : e.ownerDocument;
  if (!t) return !1;
  const n = rs.get(e);
  for (let i = n == null ? void 0 : n.parent; i; i = i.parent) if (i.focusLeftAtUnmount !== void 0) return i.focusLeftAtUnmount;
  let l = t.activeElement;
  for (; (a = l == null ? void 0 : l.shadowRoot) != null && a.activeElement; ) l = l.shadowRoot.activeElement;
  if (!l || l === t.body || l === t.documentElement) return !1;
  for (let i = l; i; i = i.parentElement ?? i.getRootNode().host ?? null) {
    if (i === e) return !1;
    for (let o = rs.get(i); o; o = o.parent) if (o === n) return !1;
  }
  return !0;
}
function ui(e, t) {
  let n = t;
  for (; n; ) {
    if (e.contains(n)) return !0;
    n = n.getRootNode().host ?? null;
  }
  return !1;
}
function Ah(e, { select: t = !1 } = {}) {
  const n = St();
  for (const l of e)
    if (Ft(l, { select: t }), St() !== n) return !0;
}
function mu(e, t = us(e)) {
  const n = cs(t, e), l = cs([...t].reverse(), e);
  return [n, l];
}
function us(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (l) => {
    if (l.hasAttribute("inert")) return NodeFilter.FILTER_REJECT;
    const a = l.tagName === "INPUT" && l.type === "hidden";
    return Ph(l) || l.hidden || a ? NodeFilter.FILTER_SKIP : l.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
  } });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return Th(t, e).sort((l, a) => l.tabIndex === a.tabIndex ? 0 : l.tabIndex === 0 ? 1 : a.tabIndex === 0 ? -1 : l.tabIndex - a.tabIndex);
}
function Ph(e) {
  return !!e.disabled || e.matches(":disabled");
}
function _l(e) {
  return (e == null ? void 0 : e.tagName) === "INPUT" && e.type === "radio";
}
function ds(e, t) {
  return _l(e) && _l(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function Th(e, t) {
  const n = e.filter((a) => _l(a) && a.checked && a.name !== "" && !Js(a, { upTo: t }));
  if (!n.length) return e;
  const l = St();
  return e.filter((a) => !_l(a) || a === l || n.includes(a) || !n.some((i) => ds(i, a)));
}
function Vh(e, t) {
  let n = e.indexOf(t);
  n === -1 && (n = e.findIndex((a) => ds(a, t)));
  const l = _l(t) ? [t] : [];
  return e.filter((a, i) => !_l(a) || a.name === "" ? i > n : Js(a, {}) || !a.checked && l.some((o) => ds(o, a)) ? !1 : (l.push(a), i > n));
}
function cs(e, t) {
  for (const n of e) if (!Js(n, { upTo: t })) return n;
}
function Js(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function Rh(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function Ft(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = St();
    e.focus({ preventScroll: !0 }), e !== n && Rh(e) && t && e.select();
  }
}
const an = /* @__PURE__ */ Ql({
  layersRoot: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), qh = "dismissableLayer.pointerDownOutside", Mh = "dismissableLayer.focusOutside";
function Dh(e) {
  var n;
  if (typeof e != "object" || e === null) return !1;
  const t = (n = e.ownerDocument) == null ? void 0 : n.defaultView;
  return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function Hc(e, t) {
  if (!Dh(t)) return !1;
  if (e.contains(t)) return !0;
  const n = t.closest("[data-dismissable-layer]"), l = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]");
  if (l != null && l.hasAttribute("data-editable-root") && (n != null && n.hasAttribute("data-editable-root")) && ![...an.layersRoot].some((o) => o.contains(t) && !o.contains(e)))
    return !1;
  const a = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (l === n || a.indexOf(l) < a.indexOf(n)));
}
function Nh(e, t, n = !0, l = () => !0) {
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
  return An((v) => {
    var $;
    if (!Kt || !bt(n)) return;
    const m = (($ = t == null ? void 0 : t.value) == null ? void 0 : $.ownerDocument) ?? globalThis.document, p = () => r(), b = (x) => {
      s && r(), o.set(x, l());
    }, w = async (x) => {
      const S = x.target;
      if (!(!(t != null && t.value) || !S)) {
        if (!(o.get(x) ?? l())) {
          m.removeEventListener("click", i.value), a.value = !1;
          return;
        }
        if (Hc(t.value, S)) {
          m.removeEventListener("click", i.value), a.value = !1;
          return;
        }
        if (x.target && !a.value) {
          let N = function() {
            Hs(qh, e, T);
          };
          var B = N;
          const T = { originalEvent: x };
          if (x.pointerType === "touch") {
            m.removeEventListener("click", i.value), i.value = () => {
              N(), r();
            }, m.addEventListener("click", i.value, { once: !0 }), s = !0, d();
            let q;
            const V = () => {
              window.clearTimeout(q), q = window.setTimeout(r);
            };
            m.addEventListener("click", V, !0), d = () => {
              window.clearTimeout(q), m.removeEventListener("click", V, !0), d = () => {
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
      bt(n) && (a.value = !0);
    },
    runAfterTouchPress: c
  };
}
function Lh(e, t, n = !0) {
  const l = A(!1);
  return An((a) => {
    var s;
    if (!Kt || !bt(n)) return;
    const i = ((s = t == null ? void 0 : t.value) == null ? void 0 : s.ownerDocument) ?? globalThis.document, o = async (u) => {
      if (!(t != null && t.value)) return;
      await st(), await st();
      const d = u.target;
      !t.value || !d || Hc(t.value, d) || u.target && !l.value && Hs(Mh, e, { originalEvent: u });
    };
    i.addEventListener("focusin", o), a(() => i.removeEventListener("focusin", o));
  }), {
    onFocusCapture: () => {
      bt(n) && (l.value = !0);
    },
    onBlurCapture: () => {
      bt(n) && (l.value = !1);
    }
  };
}
var Fh = /* @__PURE__ */ Ve({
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
    const n = e, l = t, a = U(() => n.present && !n.exiting), { forwardRef: i, currentElement: o } = tt(), s = U(() => {
      var m;
      return ((m = o.value) == null ? void 0 : m.ownerDocument) ?? globalThis.document;
    }), u = U(() => [...an.layersRoot].filter((m) => m.ownerDocument === s.value)), d = U(() => [...an.layersWithOutsidePointerEventsDisabled].filter((m) => m.ownerDocument === s.value)), r = U(() => {
      let m = -1;
      return u.value.forEach((p, b) => {
        d.value.includes(p) && (m = b);
      }), !!o.value && u.value.indexOf(o.value) >= m;
    }), c = Nh(async (m) => {
      const p = [...an.branches].some((b) => b == null ? void 0 : b.contains(m.target));
      !a.value || p || (l("pointerDownOutside", m), l("interactOutside", m), await st(), m.defaultPrevented || l("dismiss"));
    }, o, () => a.value, () => r.value), v = Lh((m) => c.runAfterTouchPress(() => {
      const p = [...an.branches].some((b) => b == null ? void 0 : b.contains(m.target));
      !a.value || p || (l("focusOutside", m), l("interactOutside", m), m.defaultPrevented || l("dismiss"));
    }), o);
    return Pa(o, "focus", v.onFocusCapture, { capture: !0 }), Pa(o, "blur", v.onBlurCapture, { capture: !0 }), qp("Escape", (m) => {
      !a.value || !o.value || u.value.at(-1) !== o.value || (l("escapeKeyDown", m), m.defaultPrevented || (m.preventDefault(), l("dismiss")));
    }, { target: () => {
      var m;
      return ((m = s.value) == null ? void 0 : m.defaultView) ?? globalThis.window;
    } }), xe([
      o,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([m, p, b], w, k) => {
      if (!(!m || !b) && p) {
        const $ = m.ownerDocument;
        Sc($, m), an.layersWithOutsidePointerEventsDisabled.add(m), k(() => {
          an.layersWithOutsidePointerEventsDisabled.delete(m), xc($, m);
        });
      }
    }, { immediate: !0 }), xe([o, a], ([m, p], b, w) => {
      !m || !p || (an.layersRoot.add(m), w(() => {
        an.layersRoot.delete(m);
      }));
    }, { immediate: !0 }), An((m) => {
      m(() => {
        o.value && (an.layersRoot.delete(o.value), an.layersWithOutsidePointerEventsDisabled.delete(o.value));
      });
    }), (m, p) => (f(), J(C(Qe), {
      ref: C(i),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: sn({ pointerEvents: d.value.length ? r.value ? "auto" : "none" : void 0 }),
      onPointerdownCapture: C(c).onPointerDownCapture
    }, {
      default: W(() => [Ce(m.$slots, "default")]),
      _: 3
    }, 8, [
      "as-child",
      "as",
      "style",
      "onPointerdownCapture"
    ]));
  }
}), Wc = Fh;
const Bh = /* @__PURE__ */ wp(() => A([]));
function Uh() {
  const e = Bh();
  return {
    add(t) {
      const n = e.value[0];
      t !== n && (n == null || n.pause()), e.value = pu(e.value, t), e.value.unshift(t), t.resume();
    },
    remove(t) {
      var n;
      e.value = pu(e.value, t), (n = e.value[0]) == null || n.resume();
    }
  };
}
function pu(e, t) {
  const n = [...e], l = n.indexOf(t);
  return l !== -1 && n.splice(l, 1), n;
}
const hu = Symbol("FocusScopeNode");
var jh = /* @__PURE__ */ Ve({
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
    const n = e, l = t, { currentRef: a, currentElement: i } = tt(), o = A(null), s = Uh(), u = { parent: jn(hu, void 0) };
    to(hu, u), xe(i, (p) => {
      p && rs.set(p, u);
    }, { immediate: !0 });
    let d;
    const r = /* @__PURE__ */ Ql({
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
      if (w && ui(p, w)) {
        o.value = w;
        return;
      }
      p.contains(b) || Ft(p);
    }
    An((p) => {
      var Q, ie;
      if (!Kt) return;
      const b = i.value;
      if (!n.trapped) return;
      const w = (b == null ? void 0 : b.ownerDocument) ?? document, k = b ? b.getRootNode() : w;
      let $ = [], x;
      function S() {
        $.forEach((X) => X.remove()), $ = [];
      }
      function B() {
        const X = St();
        r.paused || !b || $.length || (X == null ? void 0 : X.tagName) !== "IFRAME" || !ui(b, X) || (o.value ?? (o.value = X), $ = [Ii("data-reka-focus-scope-guard"), Ii("data-reka-focus-scope-guard")], b.before($[0]), b.after($[1]));
      }
      d = () => r.paused ? S() : B();
      function T() {
        clearTimeout(x), x = setTimeout(B, 0);
      }
      function N(X) {
        const G = X.target, ae = $.indexOf(G);
        if (S(), !(r.paused || !b))
          if (ae !== -1 && n.loop) {
            const [j, I] = mu(b);
            o.value = (ae === 0 ? I : j) ?? o.value, Ft(o.value, { select: !0 });
          } else b.contains(G) ? o.value = G : Ft(o.value, { select: !0 });
      }
      function q(X) {
        if (r.paused || !b) return;
        const G = X.relatedTarget;
        G !== null && (b.contains(G) || Ft(o.value, { select: !0 }));
      }
      function V(X) {
        X.some((G) => G.removedNodes.length > 0) && c();
      }
      function K(X) {
        if (r.paused || !b) return;
        const G = X.composedPath()[0];
        ui(b, G) || Ft(o.value, { select: !0 });
      }
      k.addEventListener("focusin", N), k.addEventListener("focusout", q), k !== w && w.addEventListener("focusin", K), (Q = w.defaultView) == null || Q.addEventListener("blur", T), ((ie = St()) == null ? void 0 : ie.tagName) === "IFRAME" && T();
      const te = new MutationObserver(V);
      b && te.observe(b, {
        childList: !0,
        subtree: !0
      }), p(() => {
        var X;
        k.removeEventListener("focusin", N), k.removeEventListener("focusout", q), k !== w && w.removeEventListener("focusin", K), (X = w.defaultView) == null || X.removeEventListener("blur", T), clearTimeout(x), d = void 0, S(), te.disconnect();
      });
    });
    function v(p, b) {
      const w = new CustomEvent(Ro, vu), k = ($) => l("mountAutoFocus", $);
      p.addEventListener(Ro, k), p.dispatchEvent(w), p.removeEventListener(Ro, k), w.defaultPrevented || (Ah(us(p), { select: !0 }), St() === b && Ft(p));
    }
    An(async (p) => {
      const b = i.value;
      let w = !1;
      if (p(() => {
        w = !0;
      }), await st(), !b || w) return;
      n.present !== !1 && s.add(r);
      const k = St();
      !b.contains(k) && n.present !== !1 && v(b, k), p(() => {
        const x = new CustomEvent(qo, vu), S = (B) => {
          l("unmountAutoFocus", B);
        };
        b.addEventListener(qo, S), u.focusLeftAtUnmount = Kl(b), b.dispatchEvent(x), b.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          !x.defaultPrevented && !Kl(b) && Ft(k ?? document.body, { select: !0 }), b.removeEventListener(qo, S), s.remove(r), b.removeAttribute("data-focus-scope-unmounting"), u.focusLeftAtUnmount = void 0;
        }, 0);
      });
    }), xe(() => n.present, async (p, b) => {
      if (!Kt) return;
      if (p === !1 && b === !0) {
        s.remove(r);
        return;
      }
      if (p !== !0 || b !== !1) return;
      s.add(r), await st();
      const w = i.value;
      if (!w) return;
      const k = St();
      w.contains(k) || v(w, k);
    });
    function m(p) {
      if (!n.loop && !n.trapped || r.paused || p.defaultPrevented) return;
      const b = p.key === "Tab" && !p.altKey && !p.ctrlKey && !p.metaKey, w = St();
      if (b && w) {
        const k = p.currentTarget, $ = us(k), [x, S] = mu(k, $);
        if (!(x && S))
          w === k && p.preventDefault();
        else {
          const T = p.shiftKey ? [...$].reverse() : $;
          cs(Vh(T, w), k) || (p.preventDefault(), n.loop && Ft(p.shiftKey ? S : x, { select: !0 }));
        }
      }
    }
    return (p, b) => (f(), J(C(Qe), {
      ref_key: "currentRef",
      ref: a,
      tabindex: "-1",
      "as-child": e.asChild,
      as: e.as,
      onKeydown: m
    }, {
      default: W(() => [Ce(p.$slots, "default")]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), Kc = jh;
function zh(e) {
  return e ? "open" : "closed";
}
const _c = /* @__PURE__ */ new WeakMap(), Hh = /* @__PURE__ */ new WeakSet();
function Wh(e, t) {
  if (Hh.delete(e)) return;
  const n = St();
  n && t && ui(t, n) || _c.set(e, n && n !== n.ownerDocument.body ? n : null);
}
function Gc(e) {
  return _c.get(e) ?? void 0;
}
function Ai(e) {
  return [Gc(e), e.triggerElement.value].find((t) => t == null ? void 0 : t.isConnected);
}
var Kh = /* @__PURE__ */ Ve({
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
    const n = e, l = t, a = qn(), { forwardRef: i, currentElement: o } = tt();
    return Lc(a, o), Fc(a, o), a.titleId || (a.titleId = Pn(void 0, "reka-dialog-title")), a.descriptionId || (a.descriptionId = Pn(void 0, "reka-dialog-description")), Ze(() => {
      a.contentElement = o;
    }), xe(a.open, (s) => {
      s && Kt && Wh(a, o.value);
    }, {
      immediate: !0,
      flush: "sync"
    }), Ot(() => {
      a.contentElement === o && (a.contentElement = At());
    }), (s, u) => (f(), J(C(Kc), {
      "as-child": "",
      loop: "",
      trapped: n.trapFocus,
      present: n.present,
      onMountAutoFocus: u[5] || (u[5] = (d) => l("openAutoFocus", d)),
      onUnmountAutoFocus: u[6] || (u[6] = (d) => l("closeAutoFocus", d))
    }, {
      default: W(() => [L(C(Wc), Ue({
        id: C(a).contentId,
        ref: C(i),
        as: e.as,
        "as-child": e.asChild,
        present: C(a).open.value && n.present,
        "disable-outside-pointer-events": e.disableOutsidePointerEvents,
        role: "dialog",
        "aria-describedby": C(a).descriptionId,
        "aria-labelledby": C(a).titleId,
        "data-state": C(zh)(C(a).open.value),
        "data-nested-dialog-open": C(a).nestedOpenDialogCount.value > 0 ? "" : void 0,
        style: { "--nested-dialogs": C(a).nestedOpenDialogCount.value }
      }, s.$attrs, {
        onDismiss: u[0] || (u[0] = (d) => C(a).onOpenChange(!1)),
        onEscapeKeyDown: u[1] || (u[1] = (d) => l("escapeKeyDown", d)),
        onFocusOutside: u[2] || (u[2] = (d) => l("focusOutside", d)),
        onInteractOutside: u[3] || (u[3] = (d) => l("interactOutside", d)),
        onPointerDownOutside: u[4] || (u[4] = (d) => l("pointerDownOutside", d))
      }), {
        default: W(() => [Ce(s.$slots, "default")]),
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
}), Jc = Kh, _h = /* @__PURE__ */ Ve({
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
    const n = e, l = t, a = qn(), i = Ks(!1);
    xe([
      () => n.present,
      a.overlayPresent,
      a.open
    ], ([c, v, m]) => {
      c ? v ? i.value = !0 : m && (i.value = !1) : i.value = !1;
    }, {
      immediate: !0,
      flush: "post"
    });
    const o = so(l), { forwardRef: s, currentElement: u } = tt(), d = U(() => a.open.value && n.present ? u.value : void 0);
    uh(d);
    const r = U(() => {
      const { present: c, ...v } = n;
      return v;
    });
    return xe(() => n.present, (c, v) => {
      !c && v && !Kl(a.contentElement.value ?? null) && Ft(Ai(a));
    }), (c, v) => (f(), J(Jc, Ue({
      ...r.value,
      ...C(o)
    }, {
      ref: C(s),
      present: e.present,
      "trap-focus": C(a).open.value,
      "disable-outside-pointer-events": n.disableOutsidePointerEvents,
      onCloseAutoFocus: v[0] || (v[0] = (m) => {
        m.defaultPrevented || (m.preventDefault(), C(Kl)(m.target) || C(Ft)(C(Ai)(C(a))));
      }),
      onPointerDownOutside: v[1] || (v[1] = (m) => {
        const p = m.detail.originalEvent, b = p.button === 0 && p.ctrlKey === !0;
        (p.button === 2 || b) && m.preventDefault();
      }),
      onFocusOutside: v[2] || (v[2] = (m) => {
        m.preventDefault();
      })
    }), {
      default: W(() => [Ce(c.$slots, "default")]),
      _: 3
    }, 16, [
      "present",
      "trap-focus",
      "disable-outside-pointer-events"
    ]));
  }
}), Gh = _h, Jh = /* @__PURE__ */ Ve({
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
    const n = e, a = so(t);
    tt();
    const i = qn(), o = A(!1), s = A(!1), u = U(() => {
      const { present: d, ...r } = n;
      return r;
    });
    return xe(() => n.present, (d, r) => {
      !d && r && (!o.value && !Kl(i.contentElement.value ?? null) && Ft(Ai(i)), o.value = !1, s.value = !1);
    }), (d, r) => (f(), J(Jc, Ue({
      ...u.value,
      ...C(a)
    }, {
      present: e.present,
      "trap-focus": !1,
      "disable-outside-pointer-events": !1,
      onCloseAutoFocus: r[0] || (r[0] = (c) => {
        c.defaultPrevented || (!o.value && !C(Kl)(c.target) && C(Ft)(C(Ai)(C(i))), c.preventDefault()), o.value = !1, s.value = !1;
      }),
      onInteractOutside: r[1] || (r[1] = (c) => {
        c.defaultPrevented || (o.value = !0, c.detail.originalEvent.type === "pointerdown" && (s.value = !0));
        const v = c.target;
        [C(i).triggerElement.value, C(Gc)(C(i))].some((p) => p == null ? void 0 : p.contains(v)) && c.preventDefault(), c.detail.originalEvent.type === "focusin" && s.value && c.preventDefault();
      })
    }), {
      default: W(() => [Ce(d.$slots, "default")]),
      _: 3
    }, 16, ["present"]));
  }
}), Yh = Jh, Xh = /* @__PURE__ */ Ve({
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
    const n = e, l = t, a = qn(), i = so(l), { forwardRef: o } = tt(), s = U(() => n.forceMount || !a.unmountOnHide.value), u = U(() => !n.forceMount && !a.unmountOnHide.value), d = U(() => u.value ? "kept" : null), r = U(() => a.modal.value ? Gh : Yh);
    return (c, v) => (f(), J(C(Fa), {
      present: C(a).open.value,
      "force-mount": s.value
    }, {
      default: W(({ present: m }) => [$e((f(), J(Da(r.value), Ue({
        ref: C(o),
        present: s.value ? m : !0
      }, {
        ...n,
        ...C(i),
        ...c.$attrs
      }), {
        default: W(() => [Ce(c.$slots, "default")]),
        _: 3
      }, 16, ["present"])), [[
        C(zc),
        u.value ? m : !0,
        d.value
      ]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), Zh = Xh, Qh = /* @__PURE__ */ Ve({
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
    const t = e, n = qn(), l = Ks(t.present);
    return xe(() => t.present, (a) => l.value = a), xe(() => t.present || n.open.value, (a) => n.overlayPresent.value = a, { immediate: !0 }), Wt(() => n.overlayPresent.value = !1), tt(), (a, i) => (f(), J(C(Qe), {
      as: e.as,
      "as-child": e.asChild,
      "data-state": C(n).open.value ? "open" : "closed",
      style: { "pointer-events": "auto" },
      onPointerdown: i[0] || (i[0] = Fe(() => {
      }, [
        "left",
        "self",
        "prevent"
      ]))
    }, {
      default: W(() => [Ce(a.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-state"
    ]));
  }
}), eg = Qh, tg = /* @__PURE__ */ Ve({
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
    const t = e, n = qn(), { forwardRef: l } = tt(), a = U(() => t.forceMount || !n.unmountOnHide.value);
    return (i, o) => {
      var s;
      return (s = C(n)) != null && s.modal.value ? (f(), J(C(Fa), {
        key: 0,
        present: C(n).open.value,
        "force-mount": a.value
      }, {
        default: W(({ present: u }) => [$e(L(eg, Ue(i.$attrs, {
          ref: C(l),
          as: e.as,
          "as-child": e.asChild,
          present: a.value ? u : !0
        }), {
          default: W(() => [Ce(i.$slots, "default")]),
          _: 3
        }, 16, [
          "as",
          "as-child",
          "present"
        ]), [[Mt, e.forceMount || C(n).unmountOnHide.value || u]])]),
        _: 3
      }, 8, ["present", "force-mount"])) : D("v-if", !0);
    };
  }
}), ng = tg, lg = /* @__PURE__ */ Ve({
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
    const t = e, n = ea({}), l = U(() => {
      var i;
      return t.to ?? ((i = n.teleportTo) == null ? void 0 : i.value) ?? "body";
    }), a = /* @__PURE__ */ Cc();
    return ta("portal", t, t), (i, o) => C(a) || e.forceMount ? (f(), J(Xi, {
      key: 0,
      to: l.value,
      disabled: e.disabled,
      defer: e.defer
    }, [Ce(i.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : D("v-if", !0);
  }
}), Yc = lg, ag = /* @__PURE__ */ Ve({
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
    return (n, l) => (f(), J(C(Yc), wl(ll(t)), {
      default: W(() => [Ce(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), ig = ag, og = /* @__PURE__ */ Ve({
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
    const t = e, n = qn();
    return Mc(n, "titleId"), tt(), (l, a) => (f(), J(C(Qe), Ue(t, { id: C(n).titleId }), {
      default: W(() => [Ce(l.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), gu = og;
const ro = "data-reka-collection-item", Xc = `[${ro}]`, fs = "data-disabled";
function sg(e) {
  return e.getAttribute(fs) !== "";
}
function rg(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (n.nodeType === 1 && (n.hasAttribute(ro) || n.querySelector(Xc))) return !0;
  }
  return !1;
}
function ug(e) {
  for (let t = 0; t < e.length; t++) if (e[t].nodeType === 1) return !0;
  return !1;
}
let yu, Ja = !1;
function dg(e) {
  const t = typeof MutationObserver > "u" ? void 0 : MutationObserver;
  if (t !== yu && (yu = t, Ja = !1, t))
    try {
      const n = e.ownerDocument, l = n.createElement("div"), a = new t(() => {
      });
      a.observe(l, { childList: !0 }), l.appendChild(n.createElement("div"));
      const i = a.takeRecords();
      a.disconnect(), Ja = i.length === 1 && i[0].addedNodes.length === 1;
    } catch {
      Ja = !1;
    }
  return Ja ? t : void 0;
}
function cg(e, t) {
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
        if (k.attributeName === fs) {
          a = null;
          continue;
        }
      } else if (!rg(k.addedNodes) && !ug(k.removedNodes)) continue;
      d();
      return;
    }
  }
  function v(b) {
    const w = Xe(e.value), k = b.querySelectorAll(Xc), $ = [];
    for (let x = 0; x < k.length; x++) w.has(k[x]) && $.push(k[x]);
    if (i = $.length === w.size, i) l = $;
    else {
      const x = new Set($);
      l = [];
      for (const S of w.keys()) x.has(S) || l.push(S);
      for (let S = 0; S < $.length; S++) l.push($[S]);
    }
    n = l.map((x) => /* @__PURE__ */ Ql(w.get(x))), a = null;
  }
  function m() {
    const b = [];
    for (let w = 0; w < l.length; w++) sg(l[w]) && b.push(n[w]);
    return b;
  }
  function p(b = !1) {
    const w = t.value;
    if (!w)
      return u && r(), [];
    const k = e.value.size, $ = dg(w);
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
        attributeFilter: [ro, fs]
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
function Zc() {
  const e = A(/* @__PURE__ */ new Map()), t = A(), n = cg(e, t), l = (d, r = !1) => {
    if (!t.value) return;
    const c = e.value.get(d);
    return c && (r || c.ref.dataset.disabled !== "") ? c : void 0;
  }, a = /* @__PURE__ */ Ve({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(d, { slots: r, attrs: c }) {
      const { primitiveElement: v, currentElement: m } = el();
      return xe(m, () => {
        t.value = m.value, n.reset();
      }), Wt(() => {
        t.value === m.value && (t.value = void 0, n.reset());
      }), () => ke(su, {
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
      p !== c && (v(), p && (c = Go(p), e.value.set(c, {
        ref: p,
        get value() {
          return r();
        }
      }), n.invalidate()));
    }
    Ze(m), Yn(m), Wt(v);
  }
  const o = /* @__PURE__ */ Ve({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(d, { slots: r, attrs: c }) {
      const { primitiveElement: v, currentElement: m } = el();
      return An((p) => {
        if (m.value) {
          const b = Go(m.value);
          e.value.set(b, {
            ref: m.value,
            value: d.value
          }), n.invalidate(), p(() => {
            e.value.delete(b), n.invalidate();
          });
        }
      }), () => ke(su, {
        ...c,
        [ro]: "",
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
function fg(e) {
  return jn(`${e}CollectionProvider`) ?? Zc();
}
function Ys(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, l = `${t}CollectionProvider`;
  let a;
  if (n) {
    a = Zc(), to(l, a);
    const { order: c } = a;
    qa(c.reset);
  } else a = fg(t);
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
const bu = /* @__PURE__ */ new Set();
var Qc = class {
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
    this.current = e, this.currentRef = At(e), this.activeRef = At(this.isActive(e));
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
      ref: At(this.matches(this.current, e)),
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
      const n = t ?? bu, l = e ?? bu;
      for (const a of n) l.has(a) || this.flip(a, !1);
      for (const a of l) n.has(a) || this.flip(a, !0);
    } else t !== e && (this.flip(t, !1), this.flip(e, this.matches(e, e)));
    this.currentRef.value = e, this.activeRef.value = this.isActive(e);
  }
};
function vg(e) {
  return ef(new Qc(!1), e);
}
function ef(e, t, n) {
  const l = Zl();
  return e.pending = () => {
    let a = !1;
    const i = () => xe(t, (o) => {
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
var tf = class {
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
function mg(e, t) {
  const n = new tf(e);
  return Zl() && qa(() => n.release()), () => n.key == null && !e.active ? !1 : n.read(t() ?? null);
}
var pg = /* @__PURE__ */ Ve({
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
    return (l, a) => (f(), J(C(Qe), {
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
      default: W(() => [Ce(l.$slots, "default")]),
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
}), hg = pg, gg = /* @__PURE__ */ Ve({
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
    const t = e, { primitiveElement: n, currentElement: l } = el(), a = U(() => t.checked ?? t.value);
    return xe(a, (i, o) => {
      if (!l.value) return;
      const s = l.value, u = window.HTMLInputElement.prototype, d = t.checked === void 0 ? "value" : "checked", c = Object.getOwnPropertyDescriptor(u, d).set;
      if (c && i !== o) {
        const v = new Event("input", { bubbles: !0 }), m = new Event("change", { bubbles: !0 });
        c.call(s, i ?? ""), s.dispatchEvent(v), s.dispatchEvent(m);
      }
    }, { flush: "post" }), (i, o) => (f(), J(hg, Ue({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...i.$attrs
    }, { as: "input" }), null, 16));
  }
}), ku = gg, yg = /* @__PURE__ */ Ve({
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
    return (a, i) => n.value ? (f(), J(ku, Ue({ key: e.name }, {
      ...t,
      ...a.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (f(!0), y(Y, { key: 1 }, me(l.value, (o) => (f(), J(ku, Ue({ key: o.name }, { ref_for: !0 }, {
      ...t,
      ...a.$attrs
    }, {
      name: o.name,
      value: o.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), Xs = yg;
function di(e, t, n) {
  return e === void 0 ? !1 : Array.isArray(e) ? e.some((l) => Ml(l, t, n)) : Ml(e, t, n);
}
function Ml(e, t, n) {
  return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? (e == null ? void 0 : e[n]) === (t == null ? void 0 : t[n]) : zn(e, t);
}
const bg = /* @__PURE__ */ new Set([
  "[object Object]",
  "[object Array]",
  "[object Map]",
  "[object Set]"
]);
function ci(e, t, n) {
  if (e === null || typeof e != "object" || t.has(e)) return !0;
  const l = Object.prototype.toString.call(e);
  if (!bg.has(l) || n && !Un(e)) return !1;
  if (t.add(e), l === "[object Map]") {
    for (const [i, o] of e) if (!ci(i, t, n) || !ci(o, t, n)) return !1;
    return !0;
  }
  const a = l === "[object Object]" ? Object.values(e) : e;
  for (const i of a) if (!ci(i, t, n)) return !1;
  return !0;
}
function wu(e, t, n) {
  if (e === void 0) return null;
  if (typeof t != "function") {
    if (typeof t == "string") {
      if (typeof e == "string") return n ? `s:${e}` : void 0;
      if (n && e !== null && typeof e == "object" && !Un(e)) return;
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
      return ci(e, /* @__PURE__ */ new Set(), n) ? `h:${as(e)}` : void 0;
    } catch {
      return;
    }
  }
}
var kg = class {
  constructor(e, t) {
    Zt(this, "selector");
    /** `false` while the model holds a value without an exact key. */
    Zt(this, "keyed");
    if (this.model = e, this.by = t, typeof t == "function" || !Kt) return;
    const n = this.selector = new Qc(!0);
    ef(n, () => this.modelKeys(), (a) => {
      this.keyed.value = a !== null;
    });
    const l = n.pending;
    n.pending = () => {
      l(), this.keyed = At(n.current !== null);
    };
  }
  /** The model's keys, or `null` when one of its values has no exact key. */
  modelKeys() {
    const e = this.model(), t = /* @__PURE__ */ new Set();
    for (const n of Array.isArray(e) ? e : [e]) {
      const l = wu(n, this.by, !0);
      if (l === void 0) return null;
      l !== null && t.add(l);
    }
    return t;
  }
  /** A reader's hold for `isSelected`; `release()` it when the reader unmounts. */
  createHold() {
    return this.selector && new tf(this.selector);
  }
  /** Tracked: whether `value` is (part of) the selection, matched with `by`. */
  isSelected(e, t) {
    const n = this.selector;
    if (!n) return di(this.model(), e, this.by);
    if (n.init(), !this.keyed.value)
      return t == null || t.release(), di(this.model(), e, this.by);
    if ((t == null ? void 0 : t.key) == null && !n.active) return !1;
    const l = wu(e, this.by, !1);
    return l === null ? (t == null || t.release(), !1) : l === void 0 ? (t == null || t.release(), di(this.model(), e, this.by)) : t ? t.read(l) : n.is(l);
  }
};
const wg = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function Cg(e, t) {
  return t !== "rtl" ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
function Sg(e, t, n) {
  const l = Cg(e.key, n);
  if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(l)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(l)))
    return wg[l];
}
const [uo, xg] = /* @__PURE__ */ Tt("ListboxRoot"), [$g, nf] = /* @__PURE__ */ Tt("ListboxHighlightScroll");
var Eg = /* @__PURE__ */ Ve({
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
    const l = e, a = n, { multiple: i, max: o, highlightOnHover: s, loop: u, orientation: d, disabled: r, selectionBehavior: c, dir: v } = nl(l), { getItems: m, getItem: p } = Ys({ isProvider: !0 }), { handleTypeaheadSearch: b } = bh(), { primitiveElement: w, currentElement: k } = el(), $ = dh(), x = _s(v), S = $g(null);
    nf({
      suppressHighlightScroll: A(!1),
      onHighlightScrollRequest: () => {
      }
    });
    const B = Gs(k), T = A(), N = A(!1), q = A(!0), V = /* @__PURE__ */ Qn(l, "modelValue", a, {
      defaultValue: l.defaultValue ?? (i.value ? [] : void 0),
      passive: l.modelValue === void 0,
      deep: !0
    }), K = new kg(() => V.value, l.by), te = Uc({ modelValue: () => V.value });
    function Q(le) {
      return !i.value || !o.value || le.length <= o.value ? !1 : (a("invalid", le[o.value]), !0);
    }
    function ie(le) {
      if (l.multiple) {
        const pe = Array.isArray(V.value) ? [...V.value] : [], fe = pe.findIndex((Te) => Ml(Te, le, l.by));
        if (l.selectionBehavior === "toggle" && fe === -1 && Q([...pe, le])) return !1;
        N.value = !0, l.selectionBehavior === "toggle" ? (fe === -1 ? pe.push(le) : pe.splice(fe, 1), V.value = pe) : (V.value = [le], T.value = le);
      } else
        N.value = !0, l.selectionBehavior === "toggle" && Ml(V.value, le, l.by) ? V.value = void 0 : V.value = le;
      return setTimeout(() => {
        N.value = !1;
      }, 1), !0;
    }
    const X = A(null), G = vg(() => X.value), ae = A(null), j = A(!1), I = A(!1);
    let P = 0, E;
    const O = /* @__PURE__ */ si(), ne = /* @__PURE__ */ si(), Be = /* @__PURE__ */ si();
    function De() {
      return m().map((le) => le.ref);
    }
    function Se(le, pe = !0, fe) {
      if (!le) return;
      X.value = le;
      const Te = (S == null ? void 0 : S.suppressHighlightScroll.value) ?? !1;
      (fe ?? q.value) && (Te ? X.value.focus({ preventScroll: !0 }) : X.value.focus()), Te ? S == null || S.onHighlightScrollRequest(pe ? () => {
        const He = X.value;
        He != null && He.isConnected && He.scrollIntoView({ block: "nearest" });
      } : void 0) : pe && X.value.scrollIntoView({ block: "nearest" });
      const qe = p(le);
      a("highlight", qe);
    }
    function Ge() {
      P++, E = void 0;
    }
    function Ee(le) {
      var _;
      if (P !== le) return;
      const pe = E;
      if (!pe || pe.token !== le) return;
      E = void 0;
      const fe = k.value, Te = St(), qe = !Te || Te === document.body || Te === document.documentElement, He = !!pe.activeElement && pe.selectedElement.contains(pe.activeElement);
      if (j.value || r.value || !q.value || !(fe != null && fe.isConnected) || !qe || !He || pe.selectedElement.isConnected || X.value && X.value !== pe.selectedElement) return;
      const Ye = m(), dt = pe.candidates.findIndex((M) => M.ref === pe.selectedElement);
      if (dt === -1) return;
      (ae.value === pe.selectedElement || !((_ = ae.value) != null && _.isConnected)) && (ae.value = null);
      const pt = (M) => {
        const H = Ye.find((F) => Ml(F.value, M.value, l.by));
        return H != null && H.ref.isConnected ? H : void 0;
      }, Le = [...pe.candidates.slice(dt + 1), ...pe.candidates.slice(0, dt).reverse()];
      let kt;
      for (const M of Le) {
        const H = pt(M);
        if (H) {
          kt = H;
          break;
        }
      }
      kt && Se(kt.ref);
    }
    function Ie(le, pe) {
      const fe = ++P;
      E = void 0;
      const Te = St(), qe = !!Te && le.contains(Te), He = qe && !j.value && !r.value && q.value && (le != null && le.isConnected) ? m(!0) : [], Ye = qe && He.some((pt) => pt.ref === le) ? {
        token: fe,
        selectedElement: le,
        candidates: He.map((pt) => ({
          ref: pt.ref,
          value: pt.value
        })),
        activeElement: Te
      } : void 0;
      if (!pe()) {
        P === fe && (E = void 0, Se(le));
        return;
      }
      if (P !== fe) return;
      const dt = St() !== Te;
      dt || Se(le), Ye && !dt && P === fe && (E = Ye, st(() => Ee(fe)));
    }
    function he(le, pe = {}) {
      const fe = pe.focus === !1 ? !1 : void 0;
      if (j.value) Be.trigger({
        value: le,
        focus: fe
      });
      else {
        const Te = m().find((qe) => Ml(qe.value, le, l.by));
        Te && Se(Te.ref, !0, fe);
      }
    }
    function ue(le) {
      if (X.value && X.value.isConnected) {
        if (le.ctrlKey || le.metaKey || le.altKey) return;
        le.preventDefault(), le.stopPropagation(), I.value || X.value.click();
      }
    }
    function ve(le) {
      if (q.value) {
        if (N.value = !0, j.value) ne.trigger(le);
        else {
          const pe = le.altKey || le.ctrlKey || le.metaKey;
          if (pe && le.key === "a" && i.value) {
            const fe = m(), Te = fe.map((He) => He.value);
            le.preventDefault(), Q(Te) || (V.value = [...Te]);
            const qe = fe.at(-1);
            qe && Se(qe.ref);
          } else if (!pe && le.key.length === 1) {
            const fe = b(le.key, m());
            fe && Se(fe);
          }
        }
        setTimeout(() => {
          N.value = !1;
        }, 1);
      }
    }
    function R() {
      I.value = !0;
    }
    function z() {
      st(() => {
        I.value = !1;
      });
    }
    function ee() {
      st(() => {
        const le = new KeyboardEvent("keydown", { key: "PageUp" });
        ye(le);
      });
    }
    function ce(le) {
      Ge();
      const pe = X.value;
      pe != null && pe.isConnected && (ae.value = pe), X.value = null, a("leave", le);
    }
    async function se(le) {
      const pe = le.relatedTarget || le.target;
      await st();
      const fe = k.value;
      X.value && fe && !fe.contains(pe) && !fe.contains(St()) && ce(le);
    }
    function re(le) {
      var fe, Te;
      Ge();
      const pe = new CustomEvent("listbox.entryFocus", {
        bubbles: !1,
        cancelable: !0
      });
      if ((fe = le.currentTarget) == null || fe.dispatchEvent(pe), a("entryFocus", pe), !pe.defaultPrevented)
        if (ae.value) Se(ae.value);
        else {
          const qe = (Te = De()) == null ? void 0 : Te[0];
          Se(qe);
        }
    }
    function be(le) {
      const pe = m(!0).map((He) => He.ref), fe = le === "next" ? pe.at(-1) : pe[0];
      if (!fe) return !1;
      const Te = Number(fe.getAttribute("aria-posinset")), qe = Number(fe.getAttribute("aria-setsize"));
      return le === "next" ? Te === qe : Te === 1;
    }
    function ye(le) {
      const pe = Sg(le, d.value, x.value);
      if (!pe) return;
      let fe = De();
      if (X.value) {
        if (pe === "last") fe.reverse();
        else if (pe === "prev" || pe === "next") {
          pe === "prev" && fe.reverse();
          const Te = fe.indexOf(X.value), qe = u.value && Te === fe.length - 1;
          if (qe && j.value) {
            if (be(pe)) {
              const He = pe === "next" ? $.HOME : $.END;
              return ne.trigger(new KeyboardEvent("keydown", {
                key: He,
                shiftKey: le.shiftKey
              }));
            }
            fe = [];
          } else fe = qe ? fe.slice(0, 1) : fe.slice(Te + 1);
        }
        ge(le, fe[0]);
      }
      if (fe.length) {
        const Te = !X.value && pe === "prev" ? fe.length - 1 : 0;
        Se(fe[Te]);
      }
      if (j.value) return ne.trigger(le);
    }
    function ge(le, pe) {
      var Te, qe, He;
      if (!(j.value || l.selectionBehavior !== "replace" || !i.value || !Array.isArray(V.value) || (le.altKey || le.ctrlKey || le.metaKey) && !le.shiftKey) && le.shiftKey) {
        const Ye = m().filter((Le) => Le.ref.dataset.disabled !== "");
        let dt = (Te = Ye.find((Le) => Le.ref === pe)) == null ? void 0 : Te.value;
        if (le.key === $.END ? dt = (qe = Ye.at(-1)) == null ? void 0 : qe.value : le.key === $.HOME && (dt = (He = Ye[0]) == null ? void 0 : He.value), dt === void 0 || T.value === void 0) return;
        const pt = pp(Ye.map((Le) => Le.value), T.value, dt);
        Q(pt) || (V.value = pt);
      }
    }
    function de(le, pe = !0) {
      return Ae(le, pe, !1);
    }
    async function Ae(le, pe, fe, Te) {
      if (Kt && (await st(), !(Te != null && Te())))
        if (j.value) O.trigger({
          event: le,
          scroll: pe,
          keepFocus: fe,
          isStale: Te
        });
        else {
          const qe = De(), He = qe.find((dt) => dt.dataset.state === "checked"), Ye = pe ? void 0 : !1;
          He ? Se(He, pe, Ye) : qe.length && Se(qe[0], pe, Ye);
        }
    }
    let we = !1, Re = 0;
    xe(V, () => {
      var le;
      if (!N.value) {
        const pe = we;
        we = !0;
        const fe = pe && !!l.keepFocusOnValueChange && !((le = k.value) != null && le.contains(St())), Te = l.keepFocusOnValueChange ? ++Re : void 0, qe = Te === void 0 ? void 0 : () => Te !== Re;
        st(() => {
          qe != null && qe() || Ae(void 0, pe && !fe, fe, qe);
        });
      }
    }, {
      immediate: !0,
      deep: !0
    }), t({
      highlightedElement: X,
      highlightItem: he,
      highlightFirstItem: ee,
      highlightSelected: de,
      getItems: m
    });
    const Oe = xg({
      modelValue: V,
      onValueChange: ie,
      onSelection: Ie,
      multiple: i,
      max: o,
      exceedsMax: Q,
      orientation: d,
      dir: x,
      disabled: r,
      highlightOnHover: s,
      loop: u,
      highlightedElement: X,
      highlight: G,
      selection: K,
      isVirtual: j,
      virtualFocusHook: O,
      virtualKeydownHook: ne,
      virtualHighlightHook: Be,
      by: l.by,
      firstValue: T,
      selectionBehavior: c,
      focusable: q,
      onLeave: ce,
      onEnter: re,
      changeHighlight: Se,
      onKeydownEnter: ue,
      onKeydownNavigation: ye,
      onKeydownTypeAhead: ve,
      onCompositionStart: R,
      onCompositionEnd: z,
      highlightFirstItem: ee
    });
    return ta("listbox", Oe, l, k), (le, pe) => (f(), J(C(Qe), {
      ref_key: "primitiveElement",
      ref: w,
      as: e.as,
      "as-child": e.asChild,
      dir: C(x),
      "data-disabled": C(r) ? "" : void 0,
      onPointerleave: ce,
      onFocusout: se
    }, {
      default: W(() => [Ce(le.$slots, "default", wl(ll(C(te)()))), C(B) && e.name ? (f(), J(C(Xs), {
        key: 0,
        name: e.name,
        value: C(V),
        disabled: C(r),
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
}), Og = Eg, Ig = /* @__PURE__ */ Ve({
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
    const { CollectionSlot: t } = Ys(), n = uo(), l = wc(!1, 10), a = U(() => n.focusable.value && !n.highlightedElement.value ? "0" : "-1");
    return (i, o) => (f(), J(C(t), null, {
      default: W(() => [L(C(Qe), {
        role: "listbox",
        as: e.as,
        "as-child": e.asChild,
        tabindex: a.value,
        "aria-orientation": C(n).orientation.value,
        "aria-multiselectable": !!C(n).multiple.value,
        "data-orientation": C(n).orientation.value,
        onMousedown: o[0] || (o[0] = Fe((s) => l.value = !0, ["left"])),
        onFocus: o[1] || (o[1] = (s) => {
          C(l) || C(n).onEnter(s);
        }),
        onKeydown: [
          o[2] || (o[2] = $t((s) => {
            C(n).orientation.value === "vertical" && (s.key === "ArrowLeft" || s.key === "ArrowRight") || C(n).orientation.value === "horizontal" && (s.key === "ArrowUp" || s.key === "ArrowDown") || (s.preventDefault(), C(n).focusable.value && C(n).onKeydownNavigation(s));
          }, [
            "down",
            "up",
            "left",
            "right",
            "home",
            "end"
          ])),
          $t(C(n).onKeydownEnter, ["enter"]),
          C(n).onKeydownTypeAhead
        ]
      }, {
        default: W(() => [Ce(i.$slots, "default")]),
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
}), Ag = Ig, Pg = /* @__PURE__ */ Ve({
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
    const n = e, a = /* @__PURE__ */ Qn(n, "modelValue", t, {
      defaultValue: "",
      passive: n.modelValue === void 0
    }), i = uo(), { primitiveElement: o, currentElement: s } = el(), u = U(() => n.disabled || i.disabled.value || !1), d = A();
    tc(() => {
      var x;
      return d.value = (x = i.highlightedElement.value) == null ? void 0 : x.id;
    }), Ze(() => {
      i.focusable.value = !1, setTimeout(() => {
        var x;
        n.autoFocus && ((x = s.value) == null || x.focus());
      }, 1);
    }), Ot(() => {
      i.focusable.value = !0;
    });
    const { isComposing: r, shouldDeferInput: c, handleCompositionStart: v, handleCompositionUpdate: m, handleCompositionEnd: p } = Ec((x) => {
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
    return (x, S) => (f(), J(C(Qe), {
      ref_key: "primitiveElement",
      ref: o,
      as: e.as,
      "as-child": e.asChild,
      value: C(a),
      disabled: u.value ? "" : void 0,
      "data-disabled": u.value ? "" : void 0,
      "aria-disabled": u.value ?? void 0,
      "aria-activedescendant": d.value,
      type: "text",
      onKeydown: [$t(k, [
        "down",
        "up",
        "home",
        "end"
      ]), $t($, ["enter"])],
      onInput: w,
      onCompositionstart: b,
      onCompositionupdate: C(m),
      onCompositionend: C(p)
    }, {
      default: W(() => [Ce(x.$slots, "default", { modelValue: C(a) })]),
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
}), Tg = Pg;
const [MA, Vg] = /* @__PURE__ */ Tt("ListboxGroup");
var Rg = /* @__PURE__ */ Ve({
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
    const t = e, n = Vg({ id: Pn(void 0, "reka-listbox-group") });
    return (l, a) => (f(), J(C(Qe), Ue({ role: "group" }, t, { "aria-labelledby": C(n).id }), {
      default: W(() => [Ce(l.$slots, "default")]),
      _: 3
    }, 16, ["aria-labelledby"]));
  }
}), qg = Rg;
const Mg = "listbox.select", [Dg, Ng] = /* @__PURE__ */ Tt("ListboxItem");
var Lg = /* @__PURE__ */ Ve({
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
    const n = e, l = t, a = Pn(void 0, "reka-listbox-item"), { CollectionItem: i } = Ys(), { forwardRef: o, currentElement: s } = tt(), u = uo();
    Tc(u, n, s);
    const d = U(u.highlight ? mg(u.highlight, () => s.value) : () => s.value != null && s.value === u.highlightedElement.value), r = u.selection, c = r == null ? void 0 : r.createHold();
    c && qa(() => c.release());
    const v = U(() => r ? r.isSelected(n.value, c) : di(u.modelValue.value, n.value, u.by)), m = U(() => u.disabled.value || n.disabled);
    Wt(() => {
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
      Hs(Mg, p, k);
    }
    return Ng({ isSelected: v }), (w, k) => (f(), J(C(i), { value: e.value }, {
      default: W(() => [Us([
        d.value,
        v.value,
        m.value,
        C(u).focusable.value,
        ...Object.entries(w.$attrs).flat()
      ], () => L(C(Qe), Ue({ id: C(a) }, w.$attrs, {
        ref: C(o),
        role: "option",
        tabindex: C(u).focusable.value ? d.value ? "0" : "-1" : -1,
        "aria-selected": v.value,
        "aria-disabled": m.value || void 0,
        as: e.as,
        "as-child": e.asChild,
        disabled: m.value ? "" : void 0,
        "data-disabled": m.value ? "" : void 0,
        "data-highlighted": d.value ? "" : void 0,
        "data-state": v.value ? "checked" : "unchecked",
        onClick: b,
        onKeydown: $t(Fe(b, ["prevent"]), ["space"]),
        onPointermove: k[0] || (k[0] = () => {
          C(u).highlightedElement.value !== C(s) && C(u).highlightOnHover.value && C(u).changeHighlight(C(s), !1, !1);
        })
      }), {
        default: W(() => [Ce(w.$slots, "default", { selected: v.value })]),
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
}), Fg = Lg, Bg = /* @__PURE__ */ Ve({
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
    const { forwardRef: t } = tt(), n = Dg();
    return (l, a) => (f(), J(C(Fa), { present: e.forceMount || C(n).isSelected.value }, {
      default: W(() => [L(C(Qe), {
        ref: C(t),
        "aria-hidden": "true",
        "data-state": C(n).isSelected.value ? "checked" : "unchecked",
        as: e.as,
        "as-child": e.asChild
      }, {
        default: W(() => [Ce(l.$slots, "default")]),
        _: 3
      }, 8, [
        "data-state",
        "as",
        "as-child"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), Ug = Bg;
const lf = /* @__PURE__ */ Tt("PopperRoot"), Cu = /* @__PURE__ */ new Map();
function af(e) {
  let t = Cu.get(e);
  return t || (t = /* @__PURE__ */ Tt(`PopperRoot (${e})`), Cu.set(e, t)), t;
}
function of(e) {
  return (e ? af(e) : lf)[0]();
}
function jg(e, t) {
  lf[1](e), t && af(t)[1](e);
}
var zg = /* @__PURE__ */ Ve({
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
    const t = e, { forwardRef: n, currentElement: l } = tt(), a = of(t.scope);
    return ec(() => {
      a.onAnchorChange(t.reference ?? l.value);
    }), (i, o) => (f(), J(C(Qe), {
      ref: C(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: W(() => [Ce(i.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), Hg = zg;
const [DA, Wg] = /* @__PURE__ */ Tt("PopperContent");
function Kg(e) {
  return e !== null;
}
function _g(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var k, $, x;
      const { placement: n, rects: l, middlewareData: a } = t, o = ((k = a.arrow) == null ? void 0 : k.centerOffset) !== 0, s = o ? 0 : e.arrowWidth, u = o ? 0 : e.arrowHeight, [d, r] = vs(n), c = {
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
function vs(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const Gg = ["top", "right", "bottom", "left"], yl = Math.min, Hn = Math.max, Pi = Math.round, Ya = Math.floor, Wn = (e) => ({
  x: e,
  y: e
}), Jg = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Zs(e, t, n) {
  return Hn(e, yl(t, n));
}
function Tn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function bl(e) {
  return e.split("-")[0];
}
function na(e) {
  return e.split("-")[1];
}
function Qs(e) {
  return e === "x" ? "y" : "x";
}
function Ti(e) {
  return e === "y" ? "height" : "width";
}
function on(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function er(e) {
  return Qs(on(e));
}
function Yg(e, t, n) {
  n === void 0 && (n = !1);
  const l = na(e), a = er(e), i = Ti(a);
  let o = a === "x" ? l === (n ? "end" : "start") ? "right" : "left" : l === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (o = Vi(o)), [o, Vi(o)];
}
function Xg(e) {
  const t = Vi(e);
  return [ms(e), t, ms(t)];
}
function ms(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function Zg(e, t, n) {
  return on(e) === "y" ? t !== !!n ? ["left", "right"] : ["right", "left"] : t ? ["top", "bottom"] : ["bottom", "top"];
}
function Qg(e, t, n, l) {
  const a = na(e);
  let i = Zg(e, n === "start", l);
  return a && (i = i.map((o) => o + "-" + a), t && (i = i.concat(i.map(ms)))), i;
}
function Vi(e) {
  const t = bl(e);
  return Jg[t] + e.slice(t.length);
}
function ey(e) {
  var t, n, l, a;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (l = e.bottom) != null ? l : 0,
    left: (a = e.left) != null ? a : 0
  };
}
function sf(e) {
  return typeof e != "number" ? ey(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function Ri(e) {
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
function Su(e, t, n) {
  let {
    reference: l,
    floating: a
  } = e;
  const i = on(t), o = er(t), s = Ti(i), u = Ti(o), d = bl(t), r = na(t), c = l[u] / 2 - a[u] / 2;
  return {
    [i]: d === "top" || d === "left" ? l[i] - a[s] : l[i] + l[s],
    [o]: l[o] + l[u] / 2 - a[u] / 2 + (r ? c * (r === "end" ? 1 : -1) * (n && i === "y" ? -1 : 1) : 0)
  };
}
async function ty(e, t) {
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
  } = Tn(t, e), p = sf(m), w = s[v ? c === "floating" ? "reference" : "floating" : c], k = Ri(await i.getClippingRect({
    element: (n = await (i.isElement == null ? void 0 : i.isElement(w))) == null || n ? w : w.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(s.floating)),
    boundary: d,
    rootBoundary: r,
    strategy: u
  })), $ = c === "floating" ? {
    x: l,
    y: a,
    width: o.floating.width,
    height: o.floating.height
  } : o.reference, x = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(s.floating)), S = Ri(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: s,
    rect: $,
    offsetParent: x,
    strategy: u
  }) : $), B = $.width ? S.width / $.width : 0, T = $.height ? S.height / $.height : 0, N = await (i.isElement == null ? void 0 : i.isElement(x)) && await (i.getScale == null ? void 0 : i.getScale(x)) || {
    x: B || T || 1,
    y: T || B || 1
  };
  return {
    top: (k.top - S.top + p.top) / N.y,
    bottom: (S.bottom - k.bottom + p.bottom) / N.y,
    left: (k.left - S.left + p.left) / N.x,
    right: (S.right - k.right + p.right) / N.x
  };
}
const ny = 50, ly = async (e, t, n) => {
  const {
    placement: l = "bottom",
    strategy: a = "absolute",
    middleware: i = [],
    platform: o
  } = n, s = o.detectOverflow ? o : {
    ...o,
    detectOverflow: ty
  }, u = await (o.isRTL == null ? void 0 : o.isRTL(t));
  let d = await o.getElementRects({
    reference: e,
    floating: t,
    strategy: a
  }), {
    x: r,
    y: c
  } = Su(d, l, u), v = l, m = 0;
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
      y: S,
      data: B,
      reset: T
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
    r = x ?? r, c = S ?? c, p[k] = {
      ...p[k],
      ...B
    }, T && m < ny && (m++, typeof T == "object" && (T.placement && (v = T.placement), T.rects && (d = T.rects === !0 ? await o.getElementRects({
      reference: e,
      floating: t,
      strategy: a
    }) : T.rects), {
      x: r,
      y: c
    } = Su(d, v, u)), b = -1);
  }
  return {
    x: r,
    y: c,
    placement: v,
    strategy: a,
    middlewareData: p
  };
}, ay = (e) => ({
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
    } = Tn(e, t) || {};
    if (s == null)
      return {};
    const d = sf(u), r = er(n), c = Ti(r), v = await a.getDimensions(s), m = r === "y", p = m ? "top" : "left", b = m ? "bottom" : "right", w = m ? "clientHeight" : "clientWidth", k = l.reference[c] + l.reference[r] - t[r] - l.floating[c], $ = t[r] - l.reference[r], x = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(s));
    let S = x ? x[w] : 0;
    (!S || !await (a.isElement == null ? void 0 : a.isElement(x))) && (S = i.floating[w] || l.floating[c]);
    const B = k / 2 - $ / 2, T = S / 2 - v[c] / 2 - 1, N = yl(d[p], T), q = yl(d[b], T), V = S - v[c] - q, K = S / 2 - v[c] / 2 + B, te = Zs(N, K, V), Q = !o.arrow && na(n) != null && K !== te && l.reference[c] / 2 - (K < N ? N : q) - v[c] / 2 < 0, ie = Q ? K < N ? K - N : K - V : 0;
    return {
      [r]: t[r] + ie,
      data: {
        [r]: te,
        centerOffset: K - te - ie,
        ...Q && {
          alignmentOffset: ie
        }
      },
      reset: Q
    };
  }
}), iy = function(e) {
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
      } = Tn(e, t);
      if ((n = i.arrow) != null && n.alignmentOffset)
        return {};
      const k = bl(a), $ = on(s), x = bl(s) === s, S = await (u.isRTL == null ? void 0 : u.isRTL(d.floating)), B = v || (x || !b ? [Vi(s)] : Xg(s)), T = p !== "none";
      !v && T && B.push(...Qg(s, b, p, S));
      const N = [s, ...B], q = await u.detectOverflow(t, w), V = [];
      let K = ((l = i.flip) == null ? void 0 : l.overflows) || [];
      if (r && V.push(q[k]), c) {
        const X = Yg(a, o, S);
        V.push(q[X[0]], q[X[1]]);
      }
      if (K = [...K, {
        placement: a,
        overflows: V
      }], !V.every((X) => X <= 0)) {
        var te, Q;
        const X = (((te = i.flip) == null ? void 0 : te.index) || 0) + 1, G = N[X];
        if (G && (!(c === "alignment" ? $ !== on(G) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        K.every((I) => on(I.placement) === $ ? I.overflows[0] > 0 : !0)))
          return {
            data: {
              index: X,
              overflows: K
            },
            reset: {
              placement: G
            }
          };
        let ae = (Q = K.filter((j) => j.overflows[0] <= 0).sort((j, I) => j.overflows[1] - I.overflows[1])[0]) == null ? void 0 : Q.placement;
        if (!ae)
          if (m === "bestFit") {
            var ie;
            ae = (ie = K.filter((j) => {
              const I = on(j.placement);
              return !T || I === $ || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              I === "y";
            }).map((j) => [j.placement, j.overflows.reduce((I, P) => I + (P > 0 ? P : 0), 0)]).sort((j, I) => j[1] - I[1])[0]) == null ? void 0 : ie[0];
          } else m === "initialPlacement" && (ae = s);
        if (a !== ae)
          return {
            reset: {
              placement: ae
            }
          };
      }
      return {};
    }
  };
};
function oy(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function sy(e) {
  return Gg.some((t) => e[t] >= 0);
}
const ry = function(e) {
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
      } = Tn(e, t), o = a === "escaped", s = await l.detectOverflow(t, {
        ...i,
        ...o ? {
          altBoundary: !0
        } : {
          elementContext: "reference"
        }
      }), u = oy(s, o ? n.floating : n.reference);
      return {
        data: {
          [a + "Offsets"]: u,
          [a]: sy(u)
        }
      };
    }
  };
}, rf = /* @__PURE__ */ new Set(["left", "top"]);
async function uy(e, t) {
  const {
    placement: n,
    platform: l,
    elements: a
  } = e, i = await (l.isRTL == null ? void 0 : l.isRTL(a.floating)), o = bl(n), s = na(n), u = on(n) === "y", d = rf.has(o) ? -1 : 1, r = i && u ? -1 : 1, c = Tn(t, e);
  let v, m = 0, p;
  return typeof c == "number" ? v = c : (v = c.mainAxis || 0, m = c.crossAxis || 0, p = c.alignmentAxis), s && typeof p == "number" && (m = s === "end" ? p * -1 : p), u ? {
    x: m * r,
    y: v * d
  } : {
    x: v * d,
    y: m * r
  };
}
const dy = function(e) {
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
      } = t, u = await uy(t, e);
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
}, cy = function(e) {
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
      } = Tn(e, t), r = await i.detectOverflow(t, d), c = on(a), v = Qs(c);
      let m = t[v], p = t[c];
      const b = (k, $) => Zs($ + r[k === "y" ? "top" : "left"], $, $ - r[k === "y" ? "bottom" : "right"]);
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
}, fy = function(e) {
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
      } = Tn(e, t), u = on(n), d = Qs(u);
      let r = t[d], c = t[u];
      const v = Tn(i, t), {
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
        const w = d === "y" ? "width" : "height", k = rf.has(bl(n)), $ = ((b = a.offset) == null ? void 0 : b[u]) || 0, x = l.reference[u] - l.floating[w] + (k ? $ : p), S = l.reference[u] + l.reference[w] + (k ? -p : $);
        c < x ? c = x : c > S && (c = S);
      }
      return {
        [d]: r,
        [u]: c
      };
    }
  };
}, vy = function(e) {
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
      } = Tn(e, t), u = await a.detectOverflow(t, s), d = bl(n), r = na(n), c = on(n) === "y", {
        width: v,
        height: m
      } = l.floating;
      let p, b;
      c ? (p = d, b = r === (await (a.isRTL == null ? void 0 : a.isRTL(i.floating)) ? "start" : "end") ? "left" : "right") : (b = d, p = r === "end" ? "top" : "bottom");
      const w = m - u.top - u.bottom, k = v - u.left - u.right, $ = yl(m - u[p], w), x = yl(v - u[b], k), S = t.middlewareData.shift, B = !S;
      let T = $, N = x;
      S != null && S.enabled.x && (N = k), S != null && S.enabled.y && (T = w), B && !r && (c ? N = v - 2 * Hn(u.left, u.right) : T = m - 2 * Hn(u.top, u.bottom)), await o({
        ...t,
        availableWidth: N,
        availableHeight: T
      });
      const q = await a.getDimensions(i.floating);
      return v !== q.width || m !== q.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function co() {
  return typeof window < "u";
}
function la(e) {
  return tr(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Jt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function kn(e) {
  var t;
  return (t = (tr(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function tr(e) {
  return co() ? e instanceof Node || e instanceof Jt(e).Node : !1;
}
function nn(e) {
  return co() ? e instanceof Element || e instanceof Jt(e).Element : !1;
}
function il(e) {
  return co() ? e instanceof HTMLElement || e instanceof Jt(e).HTMLElement : !1;
}
function xu(e) {
  return !co() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Jt(e).ShadowRoot;
}
function fo(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: l,
    display: a
  } = fn(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + l + n) && a !== "inline" && a !== "contents";
}
function my(e) {
  return /^(table|td|th)$/.test(la(e));
}
const Mo = [":popover-open", ":modal"];
function vo(e) {
  if (typeof e.matches != "function")
    return !1;
  for (let t = 0; t < Mo.length; )
    try {
      if (e.matches(Mo[t]))
        return !0;
      t++;
    } catch {
      Mo.splice(t, 1);
    }
  return !1;
}
const py = /transform|translate|scale|rotate|perspective|filter/, hy = /paint|layout|strict|content/, ul = (e) => !!e && e !== "none";
let Do;
function nr(e) {
  const t = nn(e) ? fn(e) : e;
  return ul(t.transform) || ul(t.translate) || ul(t.scale) || ul(t.rotate) || ul(t.perspective) || !lr() && (ul(t.backdropFilter) || ul(t.filter)) || py.test(t.willChange || "") || hy.test(t.contain || "");
}
function gy(e) {
  let t = kl(e);
  for (; il(t) && !Gl(t); ) {
    if (nr(t))
      return t;
    if (vo(t))
      return null;
    t = kl(t);
  }
  return null;
}
function lr() {
  return Do == null && (Do = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Do;
}
function Gl(e) {
  return /^(html|body|#document)$/.test(la(e));
}
function fn(e) {
  return Jt(e).getComputedStyle(e);
}
function ar(e) {
  return nn(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function kl(e) {
  if (la(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    xu(e) && e.host || // Fallback.
    kn(e)
  );
  return xu(t) ? t.host : t;
}
function uf(e) {
  const t = kl(e);
  return Gl(t) ? (e.ownerDocument || e).body || kn(e) : il(t) && fo(t) ? t : uf(t);
}
function Jl(e, t, n) {
  var l;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const a = uf(e), i = a === ((l = e.ownerDocument) == null ? void 0 : l.body) || a === kn(e), o = Jt(a);
  if (i) {
    const s = ps(o);
    return t.concat(
      o,
      o.visualViewport || [],
      // A template content document has neither a body nor a document element.
      a && fo(a) ? a : [],
      s && n ? Jl(s) : []
    );
  } else
    return t.concat(a, Jl(a, [], n));
}
function ps(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function df(e) {
  const t = fn(e);
  let n = parseFloat(t.width) || 0, l = parseFloat(t.height) || 0;
  const a = il(e), i = a ? e.offsetWidth : n, o = a ? e.offsetHeight : l, s = Pi(n) !== i || Pi(l) !== o;
  return s && (n = i, l = o), {
    width: n,
    height: l,
    $: s
  };
}
function ir(e) {
  return nn(e) ? e : e.contextElement;
}
function Ta(e) {
  const t = ir(e);
  if (!il(t))
    return Wn(1);
  const n = t.getBoundingClientRect(), {
    width: l,
    height: a,
    $: i
  } = df(t), o = (i ? Pi(n.width) : n.width) / l, s = (i ? Pi(n.height) : n.height) / a;
  return {
    x: o && Number.isFinite(o) ? o : 1,
    y: s && Number.isFinite(s) ? s : 1
  };
}
const yy = /* @__PURE__ */ Wn(0);
function cf(e) {
  const t = Jt(e);
  return !lr() || !t.visualViewport ? yy : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function by(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === Jt(e);
}
function Va(e, t, n, l) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const a = e.getBoundingClientRect(), i = ir(e), o = t && (!l || nn(l)) ? Ta(l || e) : Wn(1), s = by(i, n, l) ? cf(i) : Wn(0);
  let u = (a.left + s.x) / o.x, d = (a.top + s.y) / o.y, r = a.width / o.x, c = a.height / o.y;
  if (i && l) {
    const v = Jt(i), m = nn(l) ? Jt(l) : l;
    let p = v, b = ps(p);
    for (; b && m !== p; ) {
      const w = Ta(b), k = b.getBoundingClientRect(), $ = fn(b), x = k.left + (b.clientLeft + parseFloat($.paddingLeft)) * w.x, S = k.top + (b.clientTop + parseFloat($.paddingTop)) * w.y;
      u *= w.x, d *= w.y, r *= w.x, c *= w.y, u += x, d += S, p = Jt(b), b = ps(p);
    }
  }
  return Ri({
    width: r,
    height: c,
    x: u,
    y: d
  });
}
function qi(e) {
  return e.currentCSSZoom || 1;
}
function mo(e, t) {
  return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function ff(e, t) {
  const n = e.getBoundingClientRect(), l = n.left + t.scrollLeft - mo(e, n), a = n.top + t.scrollTop;
  return {
    x: l,
    y: a
  };
}
function ky(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: l,
    strategy: a
  } = e;
  const i = a === "fixed", o = kn(l);
  if (l === o)
    return n;
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = Wn(1), d = 0, r = 0;
  const c = il(l);
  if ((c || !i) && ((la(l) !== "body" || fo(o)) && (s = ar(l)), c)) {
    const m = Va(l);
    u = Ta(l), d = m.x + l.clientLeft * u.x, r = m.y + l.clientTop * u.y;
  }
  const v = !c && !i ? ff(o, s) : Wn(0);
  return !nn(l) && t && (u = Wn(qi(t.floating))), {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - s.scrollLeft * (c ? u.x : 1) + d + v.x,
    y: n.y * u.y - s.scrollTop * (c ? u.y : 1) + r + v.y
  };
}
function wy(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Cy(e) {
  const t = ar(e), n = e.ownerDocument.body || e, l = Hn(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), a = Hn(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let i = -t.scrollLeft + mo(e);
  const o = -t.scrollTop;
  return fn(n).direction === "rtl" && (i += Hn(e.clientWidth, n.clientWidth) - l), {
    width: l,
    height: a,
    x: i,
    y: o
  };
}
const Sy = 25;
function xy(e, t, n) {
  n === void 0 && (n = "viewport");
  const l = n === "layoutViewport", a = Jt(e), i = kn(e), o = a.visualViewport;
  let s = i.clientWidth, u = i.clientHeight, d = 0, r = 0;
  if (o) {
    const p = !lr() || t === "fixed";
    l ? p || (d = -o.offsetLeft, r = -o.offsetTop) : (s = o.width, u = o.height, p && (d = o.offsetLeft, r = o.offsetTop));
  }
  const c = i.getBoundingClientRect(), v = mo(i, c), m = a.document.compatMode === "BackCompat" ? s - i.clientWidth : i.clientWidth - i.offsetWidth * qi(i);
  if (v <= 0 && m > 0 && m / qi(i.ownerDocument.body || i) <= Sy) {
    const p = fn(i).scrollbarGutter;
    p && p !== "auto" && (s -= m);
  }
  return {
    width: s,
    height: u,
    x: d,
    y: r
  };
}
function $y(e, t) {
  const n = Va(e, !0, t === "fixed"), l = n.top + e.clientTop, a = n.left + e.clientLeft, i = Ta(e), o = e.clientWidth * i.x, s = e.clientHeight * i.y, u = a * i.x, d = l * i.y;
  return {
    width: o,
    height: s,
    x: u,
    y: d
  };
}
function $u(e, t, n) {
  let l;
  if (t === "viewport" || t === "layoutViewport")
    l = xy(e, n, t);
  else if (t === "document")
    l = Cy(kn(e));
  else if (nn(t))
    l = $y(t, n);
  else {
    const a = cf(e);
    l = {
      x: t.x - a.x,
      y: t.y - a.y,
      width: t.width,
      height: t.height
    };
  }
  return Ri(l);
}
function Ey(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let l = Jl(e, [], !1).filter((s) => nn(s) && !Gl(s)), a = null;
  const i = fn(e).position === "fixed";
  let o = i ? kl(e) : e;
  for (; nn(o) && !Gl(o); ) {
    const s = fn(o), u = nr(o), d = a ? a.position : i ? "fixed" : "";
    if (!u && (d === "fixed" || d === "absolute" && s.position === "static") ? l = l.filter((c) => c !== o) : a = s, vo(o)) {
      const c = Jl(o, [], !1);
      l = l.filter((v) => !c.includes(v));
      break;
    }
    o = kl(o);
  }
  return t.set(e, l), l;
}
function Oy(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: l,
    strategy: a
  } = e;
  const o = [...n === "clippingAncestors" ? vo(t) ? [] : Ey(t, this._c) : [].concat(n), l], s = $u(t, o[0], a);
  let u = s.top, d = s.right, r = s.bottom, c = s.left;
  for (let v = 1; v < o.length; v++) {
    const m = $u(t, o[v], a);
    u = Hn(m.top, u), d = yl(m.right, d), r = yl(m.bottom, r), c = Hn(m.left, c);
  }
  return {
    width: d - c,
    height: r - u,
    x: c,
    y: u
  };
}
function Iy(e) {
  const {
    width: t,
    height: n
  } = df(e);
  return {
    width: t,
    height: n
  };
}
function Ay(e, t, n, l) {
  const a = il(t), i = kn(t), o = n === "fixed", s = Va(e, !0, o, t);
  let u = {
    scrollLeft: 0,
    scrollTop: 0
  }, d = 0, r = 0;
  if ((a || !o) && ((la(t) !== "body" || fo(i)) && (u = ar(t)), a)) {
    const m = Va(t, !0, o, t);
    d = m.x + t.clientLeft, r = m.y + t.clientTop;
  }
  a || (d = mo(i));
  const c = !a && !o ? ff(i, u) : Wn(0), v = nn(t) ? 1 : qi(l);
  return {
    x: (s.left + u.scrollLeft - d - c.x) / v,
    y: (s.top + u.scrollTop - r - c.y) / v,
    width: s.width / v,
    height: s.height / v
  };
}
function No(e) {
  return fn(e).position === "static";
}
function Eu(e, t) {
  if (!il(e) || fn(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return kn(e) === n && (n = n.ownerDocument.body), n;
}
function vf(e, t) {
  const n = Jt(e);
  if (vo(e))
    return n;
  if (!il(e)) {
    let a = kl(e);
    for (; a && !Gl(a); ) {
      if (nn(a) && !No(a))
        return a;
      a = kl(a);
    }
    return n;
  }
  let l = Eu(e, t);
  for (; l && my(l) && No(l); )
    l = Eu(l, t);
  return l && Gl(l) && No(l) && !nr(l) ? n : l || gy(e) || n;
}
const Py = async function(e) {
  const t = this.getOffsetParent || vf, n = this.getDimensions, l = await n(e.floating);
  return {
    reference: Ay(e.reference, await t(e.floating), e.strategy, e.floating),
    floating: {
      x: 0,
      y: 0,
      width: l.width,
      height: l.height
    }
  };
};
function Ty(e) {
  return fn(e).direction === "rtl";
}
const Vy = {
  convertOffsetParentRelativeRectToViewportRelativeRect: ky,
  getDocumentElement: kn,
  getClippingRect: Oy,
  getOffsetParent: vf,
  getElementRects: Py,
  getClientRects: wy,
  getDimensions: Iy,
  getScale: Ta,
  isElement: nn,
  isRTL: Ty
};
function mf(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Ry(e, t, n) {
  let l = null, a;
  const i = kn(e);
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
    const k = Ya(p), $ = Ya(i.clientWidth - (m + b)), x = Ya(i.clientHeight - (p + w)), S = Ya(m), T = {
      rootMargin: -k + "px " + -$ + "px " + -x + "px " + -S + "px",
      threshold: Zs(0, c, 1) || 1
    };
    let N = !0;
    function q(V) {
      const K = V[0].intersectionRatio;
      if (!mf(v, e.getBoundingClientRect()))
        return s();
      if (K !== c) {
        if (!N)
          return s();
        K ? s(!1, K) : a = setTimeout(() => {
          s(!1, 1e-7);
        }, 1e3);
      }
      N = !1;
    }
    try {
      l = new IntersectionObserver(q, {
        ...T,
        // Handle <iframe>s
        root: i.ownerDocument
      });
    } catch {
      l = new IntersectionObserver(q, T);
    }
    l.observe(e);
  }
  const u = Jt(e), d = () => s(n);
  return u.addEventListener("resize", d), s(!0), () => {
    u.removeEventListener("resize", d), o();
  };
}
function qy(e, t, n, l) {
  l === void 0 && (l = {});
  const {
    ancestorScroll: a = !0,
    ancestorResize: i = !0,
    elementResize: o = typeof ResizeObserver == "function",
    layoutShift: s = typeof IntersectionObserver == "function",
    animationFrame: u = !1
  } = l, d = ir(e), r = a || i ? [...d ? Jl(d) : [], ...t ? Jl(t) : []] : [];
  r.forEach((B) => {
    a && B.addEventListener("scroll", n), i && B.addEventListener("resize", n);
  });
  const c = d && s ? Ry(d, n, i) : null;
  let v = -1, m = null, p = -1, b = -1, w = !1;
  o && (m = new ResizeObserver((B) => {
    let T = !1, N = !1;
    B.forEach((q) => {
      let {
        target: V,
        contentRect: K
      } = q;
      if (V !== t) {
        T = !0, N = !0;
        return;
      }
      w && (w = !1, T = !0);
      const {
        width: te,
        height: Q
      } = K;
      (te !== p || Q !== b) && (T = !0), p = te, b = Q;
    }), T && (m && t && (m.unobserve(t), cancelAnimationFrame(v), v = requestAnimationFrame(() => {
      var q;
      (q = m) == null || q.observe(t);
    }), w = N), n());
  }), d && !u && m.observe(d), t && m.observe(t));
  let k, $ = null, x = !1;
  u && S();
  function S() {
    const B = Va(e);
    $ && !mf($, B) && n(), $ = B, x || (k = requestAnimationFrame(S));
  }
  return n(), () => {
    var B;
    r.forEach((T) => {
      a && T.removeEventListener("scroll", n), i && T.removeEventListener("resize", n);
    }), c == null || c(), (B = m) == null || B.disconnect(), m = null, u && (x = !0, cancelAnimationFrame(k));
  };
}
const My = dy, Dy = cy, Ou = iy, Ny = vy, Ly = ry, Fy = ay, By = fy, Uy = (e, t, n) => {
  const l = /* @__PURE__ */ new Map(), a = n ?? {}, i = {
    ...Vy,
    ...a.platform,
    _c: l
  };
  return ly(e, t, {
    ...a,
    platform: i
  });
};
function jy(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function hs(e) {
  if (jy(e)) {
    const t = e.$el;
    return tr(t) && la(t) === "#comment" ? null : t;
  }
  return e;
}
function zy(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = hs(bt(e.element));
      return n == null ? {} : Fy({
        element: n,
        padding: e.padding
      }).fn(t);
    }
  };
}
function pf(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Iu(e, t) {
  const n = pf(e);
  return Math.round(t * n) / n;
}
function Hy(e, t, n) {
  n === void 0 && (n = {});
  const l = n.whileElementsMounted, a = U(() => {
    var N;
    return (N = bt(n.open)) != null ? N : !0;
  }), i = U(() => bt(n.middleware)), o = U(() => {
    var N;
    return (N = bt(n.placement)) != null ? N : "bottom";
  }), s = U(() => {
    var N;
    return (N = bt(n.strategy)) != null ? N : "absolute";
  }), u = U(() => {
    var N;
    return (N = bt(n.transform)) != null ? N : !0;
  }), d = U(() => hs(e.value)), r = U(() => hs(t.value)), c = A(0), v = A(0), m = A(s.value), p = A(o.value), b = At({}), w = A(!1), k = U(() => {
    const N = {
      position: m.value,
      left: "0",
      top: "0"
    };
    if (!r.value)
      return N;
    const q = Iu(r.value, c.value), V = Iu(r.value, v.value);
    return u.value ? {
      ...N,
      transform: "translate(" + q + "px, " + V + "px)",
      ...pf(r.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: m.value,
      left: q + "px",
      top: V + "px"
    };
  });
  let $;
  function x() {
    if (d.value == null || r.value == null)
      return;
    const N = a.value;
    Uy(d.value, r.value, {
      middleware: i.value,
      placement: o.value,
      strategy: s.value
    }).then((q) => {
      c.value = q.x, v.value = q.y, m.value = q.strategy, p.value = q.placement, b.value = q.middlewareData, w.value = N !== !1;
    });
  }
  function S() {
    typeof $ == "function" && ($(), $ = void 0);
  }
  function B() {
    if (S(), l === void 0) {
      x();
      return;
    }
    if (d.value != null && r.value != null) {
      $ = l(d.value, r.value, x);
      return;
    }
  }
  function T() {
    a.value || (w.value = !1);
  }
  return xe([i, o, s, a], x, {
    flush: "sync"
  }), xe([d, r], B, {
    flush: "sync"
  }), xe(a, T, {
    flush: "sync"
  }), Zl() && qa(S), {
    x: Al(c),
    y: Al(v),
    strategy: Al(m),
    placement: Al(p),
    middlewareData: Al(b),
    isPositioned: Al(w),
    floatingStyles: k,
    update: x
  };
}
const Wy = ["dir"], Ky = {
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
var _y = /* @__PURE__ */ Ve({
  inheritAttrs: !1,
  __name: "PopperContent",
  props: /* @__PURE__ */ Hv({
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
    ...Ky
  }),
  emits: ["placed"],
  setup(e, { emit: t }) {
    const n = e, l = t, a = of(n.scope), { forwardRef: i, currentElement: o } = tt(), s = _s(U(() => n.dir)), u = A(), d = A(), { width: r, height: c } = mh(d), v = U(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), m = U(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), p = U(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), b = U(() => ({
      padding: m.value,
      boundary: p.value.filter(Kg),
      altBoundary: p.value.length > 0
    })), w = U(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip,
      fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
    })), k = U(() => [
      My({
        mainAxis: n.sideOffset + c.value,
        alignmentAxis: n.alignOffset
      }),
      n.prioritizePosition && n.avoidCollisions && Ou({
        ...b.value,
        ...w.value
      }),
      n.avoidCollisions && Dy({
        mainAxis: !0,
        crossAxis: !!n.prioritizePosition,
        limiter: n.sticky === "partial" ? By() : void 0,
        ...b.value
      }),
      !n.prioritizePosition && n.avoidCollisions && Ou({
        ...b.value,
        ...w.value
      }),
      Ny({
        ...b.value,
        apply: ({ elements: E, rects: O, availableWidth: ne, availableHeight: Be }) => {
          const { width: De, height: Se } = O.reference, Ge = E.floating.style;
          Ge.setProperty("--reka-popper-available-width", `${ne}px`), Ge.setProperty("--reka-popper-available-height", `${Be}px`), Ge.setProperty("--reka-popper-anchor-width", `${De}px`), Ge.setProperty("--reka-popper-anchor-height", `${Se}px`);
        }
      }),
      d.value && zy({
        element: d.value,
        padding: n.arrowPadding
      }),
      _g({
        arrowWidth: r.value,
        arrowHeight: c.value,
        dir: s.value
      }),
      n.hideWhenDetached && Ly({
        strategy: "referenceHidden",
        ...b.value
      })
    ]), $ = A(!1);
    Ds(() => $.value = !0), Ms(() => $.value = !1);
    const x = U(() => n.present && !$.value ? n.reference ?? a.anchor.value : void 0), { floatingStyles: S, placement: B, isPositioned: T, middlewareData: N } = Hy(x, u, {
      strategy: n.positionStrategy,
      placement: v,
      whileElementsMounted: (...E) => qy(...E, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: k
    }), q = U(() => vs(B.value)[0]), V = U(() => vs(B.value)[1]);
    ec(() => {
      T.value && l("placed");
    });
    const K = U(() => {
      var O;
      const E = ((O = N.value.arrow) == null ? void 0 : O.centerOffset) !== 0;
      return n.hideShiftedArrow && E;
    });
    An(() => {
      o.value && u.value && (u.value.style.zIndex = window.getComputedStyle(o.value).zIndex);
    });
    const te = U(() => S.value.position), Q = U(() => S.value.left), ie = U(() => S.value.top), X = U(() => T.value ? S.value.transform : "translate(0, -200%)"), G = U(() => S.value.willChange), ae = U(() => {
      var E, O;
      return [(E = N.value.transformOrigin) == null ? void 0 : E.x, (O = N.value.transformOrigin) == null ? void 0 : O.y].join(" ");
    }), j = U(() => {
      var E;
      return !!((E = N.value.hide) != null && E.referenceHidden);
    }), I = U(() => {
      var E;
      return ((E = N.value.arrow) == null ? void 0 : E.x) ?? 0;
    }), P = U(() => {
      var E;
      return ((E = N.value.arrow) == null ? void 0 : E.y) ?? 0;
    });
    return Wg({
      placedSide: q,
      onArrowChange: (E) => d.value = E,
      arrowX: I,
      arrowY: P,
      shouldHideArrow: K
    }), (E, O) => (f(), y("div", {
      ref_key: "floatingRef",
      ref: u,
      "data-reka-popper-content-wrapper": "",
      dir: C(s),
      style: sn({
        position: te.value,
        left: Q.value,
        top: ie.value,
        transform: X.value,
        ...G.value && { willChange: G.value },
        minWidth: "max-content",
        "--reka-popper-transform-origin": ae.value,
        ...j.value && {
          visibility: "hidden",
          pointerEvents: "none"
        }
      })
    }, [n.memoDependencies ? Us([
      n.asChild,
      n.as,
      q.value,
      V.value,
      C(s),
      C(T),
      ...Object.values(E.$attrs),
      ...n.memoDependencies
    ], () => (f(), J(C(Qe), Ue({
      key: 0,
      ref: C(i)
    }, E.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": q.value,
      "data-align": V.value,
      dir: C(s),
      style: { animation: C(T) ? void 0 : "none" }
    }), {
      default: W(() => [Ce(E.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ])), O, 0) : (f(), J(C(Qe), Ue({
      key: 1,
      ref: C(i)
    }, E.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": q.value,
      "data-align": V.value,
      dir: C(s),
      style: { animation: C(T) ? void 0 : "none" }
    }), {
      default: W(() => [Ce(E.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ]))], 12, Wy));
  }
}), Gy = _y, Jy = /* @__PURE__ */ Ve({
  inheritAttrs: !1,
  __name: "PopperRoot",
  props: { scope: {
    type: String,
    required: !1
  } },
  setup(e) {
    const t = e, n = A();
    return jg({
      anchor: n,
      onAnchorChange: (l) => n.value = l
    }, t.scope), (l, a) => Ce(l.$slots, "default");
  }
}), Yy = Jy;
function Xy(e) {
  const t = A("inline"), n = A(!1), l = A(), a = U(() => t.value === "popper" && !n.value);
  let i;
  nf({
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
const [$l, Zy] = /* @__PURE__ */ Tt("ComboboxRoot");
var Qy = /* @__PURE__ */ Ve({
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
    var De, Se, Ge;
    const l = e, a = n, { primitiveElement: i, currentElement: o } = el(), { multiple: s, disabled: u, ignoreFilter: d, resetSearchTermOnSelect: r, openOnFocus: c, openOnClick: v, dir: m, resetModelValueOnClear: p, highlightOnHover: b, loop: w, unmountOnHide: k } = nl(l), $ = _s(m), x = /* @__PURE__ */ Qn(l, "modelValue", a, {
      defaultValue: l.defaultValue ?? (s.value ? [] : void 0),
      passive: l.modelValue === void 0,
      deep: !0
    }), S = /* @__PURE__ */ Qn(l, "open", a, {
      defaultValue: l.defaultOpen,
      passive: l.open === void 0
    }), B = Uc({
      open: () => S.value,
      modelValue: () => x.value
    });
    let T = !1;
    async function N(Ee) {
      var Ie, he;
      T = Ee, S.value = Ee, P.value = "", Ee ? (await st(), T = !1, (Ie = i.value) == null || Ie.highlightSelected(), V.value = !0, Q.value && ((he = te.value) == null || he.focus())) : (V.value = !1, setTimeout(() => {
        !Ee && l.resetSearchTermOnBlur && q.trigger();
      }, 1));
    }
    const q = /* @__PURE__ */ si(), V = A(!1), K = A(!1), te = A(), Q = A(!0), ie = A(), X = U(() => {
      var Ee;
      return ((Ee = i.value) == null ? void 0 : Ee.highlightedElement) ?? void 0;
    }), G = Xy(S);
    xe([S, X], ([Ee], [Ie]) => {
      const he = i.value;
      he && (Ee ? !Ie && !T && !X.value && he.getItems().length && he.highlightSelected() : X.value && (he.highlightedElement = null));
    });
    const ae = A(/* @__PURE__ */ new Map()), j = A(/* @__PURE__ */ new Map()), { contains: I } = Jp({ sensitivity: "base" }), P = A(""), E = U((Ee) => {
      if (!P.value || l.ignoreFilter || K.value) return {
        count: ae.value.size,
        items: (Ee == null ? void 0 : Ee.items) ?? /* @__PURE__ */ new Map(),
        groups: (Ee == null ? void 0 : Ee.groups) ?? new Set(j.value.keys())
      };
      let Ie = 0;
      const he = /* @__PURE__ */ new Map(), ue = /* @__PURE__ */ new Set();
      for (const [ve, R] of ae.value) {
        const z = I(R, P.value);
        he.set(ve, z ? 1 : 0), z && Ie++;
      }
      for (const [ve, R] of j.value) for (const z of R) if (he.get(z) > 0) {
        ue.add(ve);
        break;
      }
      return {
        count: Ie,
        items: he,
        groups: ue
      };
    });
    function O() {
      const Ee = l.clearValue ? l.clearValue() : null;
      return s.value ? Array.isArray(Ee) ? Ee : [] : Ee;
    }
    const ne = Et();
    Ze(() => {
      var Ee, Ie, he;
      ne != null && ne.exposed && (ne.exposed.highlightItem = (Ee = i.value) == null ? void 0 : Ee.highlightItem, ne.exposed.highlightFirstItem = (Ie = i.value) == null ? void 0 : Ie.highlightFirstItem, ne.exposed.highlightSelected = (he = i.value) == null ? void 0 : he.highlightSelected);
    }), t({
      filtered: E,
      highlightedElement: X,
      highlightItem: (De = i.value) == null ? void 0 : De.highlightItem,
      highlightFirstItem: (Se = i.value) == null ? void 0 : Se.highlightFirstItem,
      highlightSelected: (Ge = i.value) == null ? void 0 : Ge.highlightSelected
    });
    const Be = Zy(Nc({
      modelValue: x,
      multiple: s,
      disabled: u,
      open: S,
      onOpenChange: N,
      ...G,
      contentId: "",
      isUserInputted: V,
      isVirtual: K,
      inputElement: te,
      highlightedElement: X,
      onInputElementChange: (Ee) => te.value = Ee,
      focusInputOnOpen: Q,
      triggerElement: ie,
      onTriggerElementChange: (Ee) => ie.value = Ee,
      parentElement: o,
      resetSearchTermOnSelect: r,
      onResetSearchTerm: q.on,
      allItems: ae,
      allGroups: j,
      filterSearch: P,
      filterState: E,
      ignoreFilter: d,
      openOnFocus: c,
      openOnClick: v,
      resetModelValueOnClear: p,
      getClearValue: O,
      unmountOnHide: k
    }, ["contentId"]));
    return ta("combobox", Be, l, o), (Ee, Ie) => (f(), J(C(Yy), { scope: "combobox" }, {
      default: W(() => [L(C(Og), Ue({
        ref_key: "primitiveElement",
        ref: i
      }, Ee.$attrs, {
        modelValue: C(x),
        "onUpdate:modelValue": Ie[0] || (Ie[0] = (he) => Ct(x) ? x.value = he : null),
        style: { pointerEvents: C(S) ? "auto" : void 0 },
        as: e.as,
        "as-child": e.asChild,
        dir: C($),
        multiple: C(s),
        max: l.max,
        name: e.name,
        required: e.required,
        disabled: C(u),
        "highlight-on-hover": C(b),
        loop: C(w),
        by: l.by,
        onInvalid: Ie[1] || (Ie[1] = (he) => a("invalid", he)),
        onHighlight: Ie[2] || (Ie[2] = (he) => a("highlight", he))
      }), {
        default: W(() => [Ce(Ee.$slots, "default", wl(ll(C(B)())))]),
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
}), eb = Qy, tb = /* @__PURE__ */ Ve({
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
    return (n, l) => (f(), J(C(Hg), {
      scope: "combobox",
      "as-child": "",
      reference: e.reference
    }, {
      default: W(() => [L(C(Qe), Ue({
        ref: C(t),
        "as-child": e.asChild,
        as: e.as
      }, n.$attrs), {
        default: W(() => [Ce(n.$slots, "default")]),
        _: 3
      }, 16, ["as-child", "as"])]),
      _: 3
    }, 8, ["reference"]));
  }
}), nb = tb;
const [NA, lb] = /* @__PURE__ */ Tt("ComboboxContent");
var ab = /* @__PURE__ */ Ve({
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
    const n = e, l = t, { position: a } = nl(n), i = $l(), o = Symbol("ComboboxContent");
    xe(a, ($) => i.onContentPositionChange(o, $), { immediate: !0 });
    const s = U(() => i.ignoreFilter.value ? i.allItems.value.size === 0 : i.filterState.value.count === 0), { forwardRef: u, currentElement: d } = tt();
    Lc(i, d), Fc(i, d);
    const r = Ks(n.present && n.bodyLock);
    xe([() => n.present, () => n.bodyLock], ([$, x]) => r.value = $ && x), Yp();
    const c = U(() => {
      if (n.position === "popper") {
        const { present: $, layerPresent: x, ...S } = n;
        return S;
      } else return {};
    }), v = Ac(c), m = {
      boxSizing: "border-box",
      "--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
      "--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
      "--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
      "--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
      "--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
    };
    lb({ position: a });
    const p = A(!1);
    Ze(() => {
      var $;
      i.inputElement.value && (p.value = (($ = d.value) == null ? void 0 : $.contains(i.inputElement.value)) ?? !1, n.present && p.value && i.focusInputOnOpen.value && i.inputElement.value.focus());
    }), xe(() => n.present, async ($, x) => {
      var B, T;
      if ($) {
        !x && p.value && (await st(), n.present && i.focusInputOnOpen.value && ((B = i.inputElement.value) == null || B.focus()));
        return;
      }
      if (!x) return;
      const S = St();
      !S || !((T = d.value) != null && T.contains(S)) || (await st(), Ft(i.triggerElement.value));
    }), Ot(() => {
      i.onContentUnmount(o);
      const $ = St();
      p.value && (!$ || $ === document.body) && Ft(i.triggerElement.value);
    });
    function b($) {
      var B, T;
      if ((B = i.parentElement.value) != null && B.contains($)) return !0;
      const x = $ instanceof Element ? $.closest("label") : null, S = x == null ? void 0 : x.control;
      return !!S && !!((T = i.parentElement.value) != null && T.contains(S));
    }
    const w = [], k = { placed: () => i.onContentPlaced(o) };
    return ($, x) => (f(), J(C(Ag), { "as-child": "" }, {
      default: W(() => [L(C(Kc), {
        "as-child": "",
        present: n.present,
        onMountAutoFocus: x[5] || (x[5] = Fe(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: x[6] || (x[6] = Fe(() => {
        }, ["prevent"]))
      }, {
        default: W(() => [L(C(Wc), {
          "as-child": "",
          present: n.layerPresent ?? n.present,
          "disable-outside-pointer-events": e.disableOutsidePointerEvents,
          onDismiss: x[0] || (x[0] = (S) => C(i).onOpenChange(!1)),
          onFocusOutside: x[1] || (x[1] = (S) => {
            b(S.target) && S.preventDefault(), l("focusOutside", S);
          }),
          onInteractOutside: x[2] || (x[2] = (S) => l("interactOutside", S)),
          onEscapeKeyDown: x[3] || (x[3] = (S) => l("escapeKeyDown", S)),
          onPointerDownOutside: x[4] || (x[4] = (S) => {
            b(S.target) && S.preventDefault(), l("pointerDownOutside", S);
          })
        }, {
          default: W(() => [(f(), J(Da(C(a) === "popper" ? C(Gy) : C(Qe)), Ue({
            ...$.$attrs,
            ...C(v)
          }, {
            id: C(i).contentId,
            ref: C(u),
            scope: C(a) === "popper" ? "combobox" : void 0,
            "memo-dependencies": C(a) === "popper" ? w : void 0,
            "data-state": C(i).open.value ? "open" : "closed",
            "data-empty": s.value ? "" : void 0,
            style: {
              display: n.hideWhenEmpty && s.value ? "none" : "flex",
              flexDirection: "column",
              outline: "none",
              ...C(a) === "popper" ? m : {}
            }
          }, Uv(C(a) === "popper" ? k : {})), {
            default: W(() => [Ce($.$slots, "default")]),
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
}), ib = ab, ob = /* @__PURE__ */ Ve({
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
    const n = e, a = ah(n, t), { forwardRef: i } = tt(), o = $l();
    Tc(o, eo(), void 0, "content"), o.contentId || (o.contentId = Pn(void 0, "reka-combobox-content"));
    const s = U(() => o.open.value || !!n.forceMount);
    return (u, d) => (f(), J(C(Fa), {
      present: e.forceMount || C(o).open.value,
      "force-mount": e.forceMount || !C(o).unmountOnHide.value
    }, {
      default: W(({ present: r }) => [$e(L(ib, Ue({
        ...C(a),
        ...u.$attrs
      }, {
        ref: C(i),
        present: C(o).unmountOnHide.value || r,
        "layer-present": (C(o).unmountOnHide.value || r) && s.value
      }), {
        default: W(() => [Ce(u.$slots, "default")]),
        _: 3
      }, 16, ["present", "layer-present"]), [[Mt, C(o).unmountOnHide.value || r]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), sb = ob;
const [hf, rb] = /* @__PURE__ */ Tt("ComboboxGroup");
var ub = /* @__PURE__ */ Ve({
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
    const t = e, n = Pn(void 0, "reka-combobox-group"), l = $l(), a = U(() => l.ignoreFilter.value ? !0 : l.filterSearch.value ? l.filterState.value.groups.has(n) : !0), i = rb({
      id: n,
      labelId: ""
    });
    return Ze(() => {
      l.allGroups.value.has(n) || l.allGroups.value.set(n, /* @__PURE__ */ new Set());
    }), Ot(() => {
      l.allGroups.value.delete(n);
    }), (o, s) => (f(), J(C(qg), Ue({
      id: C(n),
      "aria-labelledby": C(i).labelId
    }, t, { hidden: a.value ? void 0 : !0 }), {
      default: W(() => [Ce(o.$slots, "default")]),
      _: 3
    }, 16, [
      "id",
      "aria-labelledby",
      "hidden"
    ]));
  }
}), db = ub, cb = /* @__PURE__ */ Ve({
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
    const n = e, l = t, a = $l(), i = Bc(a), o = uo(), { primitiveElement: s, currentElement: u } = el(), d = /* @__PURE__ */ Qn(n, "modelValue", l, { passive: n.modelValue === void 0 });
    xe(() => n.focusOnOpen, (V) => a.focusInputOnOpen.value = V, { immediate: !0 }), Ze(() => {
      u.value && a.onInputElementChange(u.value);
    });
    let r;
    const { isComposing: c, shouldDeferInput: v, handleCompositionStart: m, handleCompositionUpdate: p, handleCompositionEnd: b } = Ec((V) => {
      const K = V.target;
      K && (V.data !== "" || K.value !== r) && k(K.value);
    });
    function w(V) {
      c.value || (V.preventDefault(), a.open.value || a.onOpenChange(!0));
    }
    function k(V) {
      r = void 0, a.open.value ? a.filterSearch.value = V : (a.onOpenChange(!0), st(() => {
        V && (a.filterSearch.value = V, o.highlightFirstItem());
      }));
    }
    function $(V) {
      v.value || k(V.target.value);
    }
    function x() {
      a.openOnFocus.value && !a.open.value && a.onOpenChange(!0);
    }
    function S(V) {
      var ie, X;
      if (!a.open.value) return;
      const K = V.relatedTarget;
      if (!K) return;
      const te = (ie = a.parentElement.value) == null ? void 0 : ie.contains(K), Q = (X = document.getElementById(a.contentId)) == null ? void 0 : X.contains(K);
      !te && !Q && requestAnimationFrame(() => {
        var j, I;
        if (!a.open.value) return;
        const G = document.activeElement;
        !((j = a.parentElement.value) != null && j.contains(G)) && !((I = document.getElementById(a.contentId)) != null && I.contains(G)) && a.onOpenChange(!1);
      });
    }
    function B() {
      a.openOnClick.value && !a.open.value && a.onOpenChange(!0);
    }
    function T() {
      const V = a.modelValue.value;
      return n.displayValue ? n.displayValue(V) : !a.multiple.value && V != null && typeof V != "object" ? V.toString() : "";
    }
    const N = U(() => {
      if (a.resetSearchTermOnSelect.value && !a.isUserInputted.value) return T();
    });
    function q(V = T()) {
      r = V, d.value = V, st(() => {
        d.value = d.value;
      });
    }
    return a.onResetSearchTerm(() => {
      q();
    }), xe(a.modelValue, () => {
      !c.value && N.value !== void 0 && q(N.value);
    }, {
      immediate: !0,
      deep: !0
    }), xe([N, c], ([V, K]) => {
      K || V === void 0 || r === void 0 || V !== r && d.value === r && q(V);
    }), xe(a.filterState, (V, K) => {
      !a.isVirtual.value && K.count === 0 && o.highlightFirstItem();
    }), (V, K) => {
      var te;
      return f(), J(C(Tg), {
        ref_key: "primitiveElement",
        ref: s,
        modelValue: C(d),
        "onUpdate:modelValue": K[0] || (K[0] = (Q) => Ct(d) ? d.value = Q : null),
        as: e.as,
        "as-child": e.asChild,
        "auto-focus": e.autoFocus,
        disabled: e.disabled,
        "aria-expanded": C(a).open.value,
        "aria-controls": C(a).open.value ? C(i) : void 0,
        "aria-activedescendant": C(a).open.value ? (te = C(o).highlightedElement.value) == null ? void 0 : te.id : void 0,
        "aria-autocomplete": "list",
        role: "combobox",
        autocomplete: "off",
        onClick: B,
        onInput: $,
        onKeydown: $t(w, ["down", "up"]),
        onFocus: x,
        onBlur: S,
        onCompositionstart: C(m),
        onCompositionupdate: C(p),
        onCompositionend: C(b)
      }, {
        default: W(() => [Ce(V.$slots, "default")]),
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
}), fb = cb, vb = /* @__PURE__ */ Ve({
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
    const n = e, l = t, a = Pn(void 0, "reka-combobox-item"), i = $l(), o = hf(null), { primitiveElement: s, currentElement: u } = el();
    if (n.value === "") throw new Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
    const d = U(() => {
      if (i.isVirtual.value || i.ignoreFilter.value || !i.filterSearch.value) return !0;
      {
        const r = i.filterState.value.items.get(a);
        return r === void 0 ? !0 : r > 0;
      }
    });
    return Ze(() => {
      var c, v, m;
      i.allItems.value.set(a, n.textValue || ((c = u.value) == null ? void 0 : c.textContent) || ((v = u.value) == null ? void 0 : v.innerText));
      const r = o == null ? void 0 : o.id;
      r && (i.allGroups.value.has(r) ? (m = i.allGroups.value.get(r)) == null || m.add(a) : i.allGroups.value.set(r, /* @__PURE__ */ new Set([a])));
    }), Ot(() => {
      var r;
      i.allItems.value.delete(a), o != null && o.id && ((r = i.allGroups.value.get(o.id)) == null || r.delete(a));
    }), (r, c) => d.value ? Us([
      d.value,
      C(i).disabled.value,
      e.disabled,
      n.value,
      n.as,
      n.asChild,
      ...Object.values(r.$attrs)
    ], () => (f(), J(C(Fg), Ue({ key: 0 }, n, {
      id: C(a),
      ref_key: "primitiveElement",
      ref: s,
      disabled: C(i).disabled.value || e.disabled,
      onSelect: c[0] || (c[0] = (v) => {
        var m;
        l("select", v), !v.defaultPrevented && (!C(i).multiple.value && !e.disabled && !C(i).disabled.value ? (v.preventDefault(), C(i).onOpenChange(!1), C(i).modelValue.value = n.value) : C(i).multiple.value && ((m = C(i).inputElement.value) == null || m.focus()));
      })
    }), {
      default: W((v) => [Ce(r.$slots, "default", wl(ll(v)), () => [Z(h(e.value), 1)])]),
      _: 3
    }, 16, ["id", "disabled"])), c, 1) : D("v-if", !0);
  }
}), mb = vb, pb = /* @__PURE__ */ Ve({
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
    return (n, l) => (f(), J(C(Ug), wl(ll(t)), {
      default: W(() => [Ce(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), hb = pb, gb = /* @__PURE__ */ Ve({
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
    const n = hf({
      id: "",
      labelId: ""
    });
    return n.labelId || (n.labelId = Pn(void 0, "reka-combobox-group-label")), Mc(n, "labelId"), (l, a) => (f(), J(C(Qe), Ue(t, { id: C(n).labelId }), {
      default: W(() => [Ce(l.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), yb = gb, bb = /* @__PURE__ */ Ve({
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
    return (n, l) => (f(), J(C(Yc), wl(ll(t)), {
      default: W(() => [Ce(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), kb = bb, wb = /* @__PURE__ */ Ve({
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
    const t = e, n = xl(), { forwardRef: l, currentElement: a } = tt(), i = $l(), o = Bc(i), s = U(() => t.disabled || i.disabled.value || !1);
    Ze(() => {
      a.value && i.onTriggerElementChange(a.value);
    });
    function u(d) {
      !i.open.value || i.focusInputOnOpen.value || !i.inputElement.value || (d.preventDefault(), i.inputElement.value.focus());
    }
    return (d, r) => (f(), J(C(Qe), Ue(t, {
      ref: C(l),
      type: e.as === "button" ? "button" : void 0,
      tabindex: "-1",
      "aria-label": C(n)("comboboxTrigger"),
      "aria-haspopup": "listbox",
      "aria-expanded": C(i).open.value,
      "aria-controls": C(i).open.value ? C(o) : void 0,
      "data-state": C(i).open.value ? "open" : "closed",
      disabled: C(al)(s.value, t.as, t.asChild),
      "data-disabled": s.value ? "" : void 0,
      "aria-disabled": s.value ?? void 0,
      onClick: r[0] || (r[0] = (c) => C(i).onOpenChange(!C(i).open.value)),
      onKeydown: $t(u, ["down", "up"])
    }), {
      default: W(() => [Ce(d.$slots, "default")]),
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
}), Cb = wb;
function Sb(e) {
  const t = ea({ nonce: A() });
  return U(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
var xb = /* @__PURE__ */ Ve({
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
    const t = e, { forwardRef: n } = tt(), { nonce: l } = nl(t), a = Sb(l), i = $l();
    return (o, s) => (f(), y(Y, null, [L(C(Qe), Ue({
      ...o.$attrs,
      ...t
    }, {
      ref: C(n),
      "data-reka-combobox-viewport": "",
      role: "presentation",
      style: {
        position: "relative",
        flex: C(i).isVirtual.value ? void 0 : 1,
        overflow: "auto"
      }
    }), {
      default: W(() => [Ce(o.$slots, "default")]),
      _: 3
    }, 16, ["style"]), L(C(Qe), {
      as: "style",
      nonce: C(a)
    }, {
      default: W(() => [...s[0] || (s[0] = [Z(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), $b = xb;
const [Eb, LA] = /* @__PURE__ */ Tt("CheckboxGroupRoot"), [Ob, FA] = /* @__PURE__ */ Tt("FieldRoot");
var Ib = /* @__PURE__ */ Ve({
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
    return tt(), (n, l) => (f(), J(C(Qe), Ue(t, { onMousedown: l[0] || (l[0] = (a) => {
      !a.defaultPrevented && a.detail > 1 && a.preventDefault();
    }) }), {
      default: W(() => [Ce(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Ab = Ib;
function or(e) {
  return e === "indeterminate";
}
function gf(e) {
  return or(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function yf(e, t) {
  let n = 0;
  for (const l of e) Bn(t, l) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function Pb(e, t, n, l) {
  const a = e.filter((o) => !n(o)), i = t.filter((o) => !Bn(a, o));
  if (yf(e, t) !== !0) {
    const o = [...t];
    for (const s of a) {
      if (!wa(l) && o.length >= l) break;
      Bn(o, s) || o.push(s);
    }
    if (o.length !== t.length) return o;
  }
  return i;
}
function bf(e, t, n) {
  const l = e.modelValue !== void 0;
  let a = !1;
  const i = /* @__PURE__ */ Qn(e, "modelValue", t, {
    defaultValue: n,
    passive: !l,
    shouldEmit: () => !a
  });
  return l ? i : (xe(i, (o) => {
    a = !1, e.modelValue !== void 0 && Xe(o) !== Xe(e.modelValue) && (a = !0, i.value = e.modelValue);
  }, { flush: "post" }), U({
    get: () => e.modelValue !== void 0 ? e.modelValue : i.value,
    set: (o) => i.value = o
  }));
}
const [Tb, Vb] = /* @__PURE__ */ Tt("CheckboxRoot");
let Rb = 0;
var qb = /* @__PURE__ */ Ve({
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
    const n = e, l = t, { forwardRef: a, currentElement: i } = tt(), o = Eb(null), s = U(() => !!(o && n.parent)), u = () => !!(o != null && o.allValues.value && !n.parent), d = At(u() ? Pn(void 0, "reka-checkbox") : void 0), r = Ob(null), c = bf(n, l, n.defaultValue ?? n.falseValue), v = U(() => {
      const j = o == null ? void 0 : o.max.value;
      if (wa(j) || s.value) return !1;
      const I = o.modelValue.value ?? [];
      return !Bn(I, n.value) && I.length >= j;
    }), m = U(() => !!(o != null && o.disabled.value || n.disabled || r != null && r.disabled.value)), p = U(() => m.value || v.value), b = { value: !!r && !o }, w = U(() => n.id ?? (b.value ? r == null ? void 0 : r.fieldId.value : d.value)), k = U(() => n.name ?? (r == null ? void 0 : r.name.value)), $ = U(() => r ? n.required || r.required.value : n.required), x = U(() => zn(c.value, n.trueValue)), S = U(() => wa(o == null ? void 0 : o.modelValue.value) ? c.value === "indeterminate" ? "indeterminate" : x.value : s.value ? yf(o.allValues.value ?? [], o.modelValue.value) : Bn(o.modelValue.value, n.value));
    function B(j) {
      if (p.value) return;
      const I = typeof j == "boolean" ? j : void 0;
      if (I !== void 0 && S.value === I) return;
      const P = I ?? S.value !== !0;
      if (wa(o == null ? void 0 : o.modelValue.value))
        c.value === "indeterminate" ? c.value = I === !1 ? n.falseValue : n.trueValue : c.value = x.value ? n.falseValue : n.trueValue;
      else {
        let E = [...o.modelValue.value || []];
        if (s.value) {
          const O = X().filter((Se) => Se.disabled()), ne = (Se) => O.some((Ge) => zn(Ge.value(), Se)), Be = o.allValues.value ?? [], De = Pb(Be, E, ne, o.max.value);
          if (I === !0 && De.length <= E.length) return;
          E = I === !1 && S.value !== !0 ? E.filter((Se) => ne(Se) || !Bn(Be, Se)) : De;
        } else if (Bn(E, n.value)) {
          const O = E.findIndex((ne) => zn(ne, n.value));
          E.splice(O, 1);
        } else E.push(n.value);
        o.modelValue.value = E;
      }
      b.value && (r == null || r.handleControlInput({ value: P }));
    }
    b.value && xe(S, (j) => {
      r == null || r.reportControlState({ filled: j === !0 });
    });
    const T = Gs(i), N = Pc(), q = eo(), V = U(() => {
      var j;
      if (!q["aria-label"])
        return w.value && i.value ? (j = document.querySelector(`[for="${w.value}"]`)) == null ? void 0 : j.innerText : void 0;
    });
    function K() {
      const j = (I, P) => [I, P].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": j(q["aria-labelledby"], b.value ? r == null ? void 0 : r.labelId.value : void 0),
        "aria-describedby": j(q["aria-describedby"], r == null ? void 0 : r.describedBy.value),
        "aria-invalid": q["aria-invalid"] ?? ((r == null ? void 0 : r.invalid.value) || void 0)
      };
    }
    function te() {
      r == null || r.handleControlFocus();
    }
    function Q() {
      b.value ? r == null || r.handleControlBlur() : r == null || r.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let ie;
    Ze(() => {
      b.value && (ie = r == null ? void 0 : r.registerControl({
        id: () => w.value,
        element: () => i.value,
        getValue: () => S.value,
        required: () => n.required,
        isFilled: (j) => j === !0
      }));
    }), Wt(() => ie == null ? void 0 : ie());
    function X() {
      const j = o.allValues.value ?? [];
      return [...o.items].filter((I) => Bn(j, I.value()));
    }
    const G = U(() => s.value && X().map((j) => j.id()).filter(Boolean).join(" ") || void 0);
    if (o) {
      const j = o.items, I = {
        value: () => n.value,
        disabled: () => m.value,
        id: () => w.value
      };
      let P = d.value;
      Ze(() => {
        u() && j.add(I);
      }), xe(u, (E) => {
        E ? (P ?? (P = `reka-checkbox-late-${++Rb}`), d.value = P, j.add(I)) : (d.value = void 0, j.delete(I));
      }), Wt(() => j.delete(I));
    }
    const ae = Vb({
      disabled: m,
      state: S
    });
    return ta("checkbox", ae, n, i, B), (j, I) => {
      var P, E, O;
      return f(), y(Y, null, [(f(), J(Da((P = C(o)) != null && P.rovingFocus.value ? C(o).RovingFocusItem : C(Qe)), Ue({
        ...(E = C(r)) == null ? void 0 : E.dataAttributes.value,
        "aria-controls": G.value,
        ...j.$attrs,
        ...C(N),
        ...K()
      }, {
        id: w.value,
        ref: C(a),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": C(or)(S.value) ? "mixed" : S.value,
        "aria-required": $.value,
        "aria-label": j.$attrs["aria-label"] || V.value,
        "data-state": C(gf)(S.value),
        "aria-disabled": p.value ? "true" : void 0,
        "data-disabled": m.value ? "" : void 0,
        disabled: C(al)(m.value, n.as, n.asChild),
        focusable: (O = C(o)) != null && O.rovingFocus.value ? !m.value : void 0,
        onKeydown: $t(Fe(() => {
        }, ["prevent"]), ["enter"]),
        onClick: B,
        onFocus: te,
        onBlur: Q
      }), {
        default: W(() => [Ce(j.$slots, "default", {
          modelValue: C(c),
          state: S.value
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
      ])), !C(o) && k.value && C(T) ? (f(), J(C(Xs), Ue({
        key: 0,
        type: "checkbox",
        checked: !!S.value,
        name: k.value,
        value: e.value,
        disabled: m.value,
        required: $.value
      }, C(N)), null, 16, [
        "checked",
        "name",
        "value",
        "disabled",
        "required"
      ])) : D("v-if", !0)], 64);
    };
  }
}), kf = qb, Mb = /* @__PURE__ */ Ve({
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
    const { forwardRef: t } = tt(), n = Tb();
    return (l, a) => (f(), J(C(Fa), { present: e.forceMount || C(or)(C(n).state.value) || C(n).state.value === !0 }, {
      default: W(() => [L(C(Qe), Ue({
        ref: C(t),
        "data-state": C(gf)(C(n).state.value),
        "data-disabled": C(n).disabled.value ? "" : void 0,
        style: { pointerEvents: "none" },
        "as-child": e.asChild,
        as: e.as
      }, l.$attrs), {
        default: W(() => [Ce(l.$slots, "default")]),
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
}), wf = Mb, Db = /* @__PURE__ */ Ve({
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
    const t = e, { forwardRef: n, currentElement: l } = tt(), a = A(!1), i = 'img[alt]:not([alt=""]), [aria-label], [aria-labelledby], [title]', o = "a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]";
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
    return Ze(s), Vp(l, s, {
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
    }), (u, d) => (f(), J(C(Qe), Ue(t, {
      ref: C(n),
      "data-type": "ellipsis",
      "aria-hidden": a.value ? !0 : void 0
    }), {
      default: W(() => [Ce(u.$slots, "default", {}, () => [d[0] || (d[0] = Z("…", -1))])]),
      _: 3
    }, 16, ["aria-hidden"]));
  }
}), Nb = Db;
const [aa, Lb] = /* @__PURE__ */ Tt("PaginationRoot");
var Fb = /* @__PURE__ */ Ve({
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
    const n = e, l = t, a = xl(), i = eo(), o = U(() => n.as === "nav" && !n.asChild && !i["aria-labelledby"] ? a("paginationLabel") : void 0), { siblingCount: s, disabled: u, showEdges: d } = nl(n);
    tt();
    let r;
    const c = /* @__PURE__ */ Qn(n, "page", l, {
      defaultValue: n.defaultPage,
      passive: n.page === void 0,
      shouldEmit: (p) => p !== r
    }), v = U(() => Math.max(1, Math.ceil(n.total / (n.itemsPerPage || 1)))), m = U({
      get: () => n.clampPage ? Ao(c.value, 1, v.value) : c.value,
      set(p) {
        c.value = Ao(p, 1, v.value);
      }
    });
    return xe([
      () => n.clampPage,
      c,
      v
    ], ([p, b, w]) => {
      const k = Ao(b, 1, w);
      !p || b === k || (r = k, l("update:page", k), c.value = k, st(() => r = void 0));
    }, { immediate: !0 }), Lb({
      page: m,
      onPageChange(p) {
        m.value = p;
      },
      pageCount: v,
      siblingCount: s,
      disabled: u,
      showEdges: d
    }), (p, b) => (f(), J(C(Qe), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": o.value
    }, {
      default: W(() => [Ce(p.$slots, "default", {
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
}), Bb = Fb, Ub = /* @__PURE__ */ Ve({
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
    const t = e, n = xl(), l = aa();
    tt();
    const a = U(() => l.page.value === 1 || l.disabled.value);
    return (i, o) => (f(), J(C(Qe), Ue(t, {
      "aria-label": C(n)("paginationFirst"),
      type: e.as === "button" ? "button" : void 0,
      disabled: C(al)(a.value, t.as, t.asChild),
      onClick: o[0] || (o[0] = (s) => !a.value && C(l).onPageChange(1))
    }), {
      default: W(() => [Ce(i.$slots, "default", {}, () => [o[1] || (o[1] = Z("First page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), jb = Ub, zb = /* @__PURE__ */ Ve({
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
    const t = e, n = xl(), l = aa();
    tt();
    const a = U(() => l.page.value === l.pageCount.value || l.disabled.value);
    return (i, o) => (f(), J(C(Qe), Ue(t, {
      "aria-label": C(n)("paginationLast"),
      type: e.as === "button" ? "button" : void 0,
      disabled: C(al)(a.value, t.as, t.asChild),
      onClick: o[0] || (o[0] = (s) => !a.value && C(l).onPageChange(C(l).pageCount.value))
    }), {
      default: W(() => [Ce(i.$slots, "default", {}, () => [o[1] || (o[1] = Z("Last page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Hb = zb;
function Dn(e, t) {
  const n = t - e + 1;
  return Array.from({ length: n }, (l, a) => a + e);
}
function Wb(e) {
  return e.map((t) => typeof t == "number" ? {
    type: "page",
    value: t
  } : { type: "ellipsis" });
}
const Xa = "ellipsis";
function Kb(e, t, n, l) {
  const i = t, o = Math.max(e - n, 1), s = Math.min(e + n, i);
  if (l) {
    const d = Math.min(2 * n + 5, t) - 2, r = o > 3 && Math.abs(i - d - 1 + 1) > 2 && Math.abs(o - 1) > 2, c = s < i - 2 && Math.abs(i - d) > 2 && Math.abs(i - s) > 2;
    if (!r && c)
      return [
        ...Dn(1, d),
        Xa,
        i
      ];
    if (r && !c) {
      const m = Dn(i - d + 1, i);
      return [
        1,
        Xa,
        ...m
      ];
    }
    if (r && c) {
      const m = Dn(o, s);
      return [
        1,
        Xa,
        ...m,
        Xa,
        i
      ];
    }
    return Dn(1, i);
  } else {
    const u = n * 2 + 1;
    return t < u ? Dn(1, i) : e <= n + 1 ? Dn(1, u) : t - e <= n ? Dn(t - u + 1, i) : Dn(o, s);
  }
}
var _b = /* @__PURE__ */ Ve({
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
    tt();
    const n = aa(), l = U(() => Wb(Kb(n.page.value, n.pageCount.value, n.siblingCount.value, n.showEdges.value)));
    return (a, i) => (f(), J(C(Qe), wl(ll(t)), {
      default: W(() => [Ce(a.$slots, "default", { items: l.value })]),
      _: 3
    }, 16));
  }
}), Gb = _b, Jb = /* @__PURE__ */ Ve({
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
    const t = e, n = xl();
    tt();
    const l = aa(), a = U(() => l.page.value === t.value), i = U(() => l.disabled.value);
    return (o, s) => (f(), J(C(Qe), Ue(t, {
      "data-type": "page",
      "aria-label": C(n)("paginationPage", { page: e.value }),
      "aria-current": a.value ? "page" : void 0,
      "data-selected": a.value ? "true" : void 0,
      disabled: C(al)(i.value, t.as, t.asChild),
      type: e.as === "button" ? "button" : void 0,
      onClick: s[0] || (s[0] = (u) => !i.value && C(l).onPageChange(e.value))
    }), {
      default: W(() => [Ce(o.$slots, "default", {}, () => [Z(h(e.value), 1)])]),
      _: 3
    }, 16, [
      "aria-label",
      "aria-current",
      "data-selected",
      "disabled",
      "type"
    ]));
  }
}), Yb = Jb, Xb = /* @__PURE__ */ Ve({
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
    const t = e, n = xl();
    tt();
    const l = aa(), a = U(() => l.page.value >= l.pageCount.value || l.disabled.value);
    return (i, o) => (f(), J(C(Qe), Ue(t, {
      "aria-label": C(n)("paginationNext"),
      type: e.as === "button" ? "button" : void 0,
      disabled: C(al)(a.value, t.as, t.asChild),
      onClick: o[0] || (o[0] = (s) => !a.value && C(l).onPageChange(C(l).page.value + 1))
    }), {
      default: W(() => [Ce(i.$slots, "default", {}, () => [o[1] || (o[1] = Z("Next page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), Zb = Xb, Qb = /* @__PURE__ */ Ve({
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
    const t = e, n = xl();
    tt();
    const l = aa(), a = U(() => l.page.value <= 1 || l.disabled.value);
    return (i, o) => (f(), J(C(Qe), Ue(t, {
      "aria-label": C(n)("paginationPrev"),
      type: e.as === "button" ? "button" : void 0,
      disabled: C(al)(a.value, t.as, t.asChild),
      onClick: o[0] || (o[0] = (s) => !a.value && C(l).onPageChange(C(l).page.value - 1))
    }), {
      default: W(() => [Ce(i.$slots, "default", {}, () => [o[1] || (o[1] = Z("Prev page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), e1 = Qb;
const [t1, n1] = /* @__PURE__ */ Tt("SwitchRoot");
var l1 = /* @__PURE__ */ Ve({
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
    const n = e, l = t, { disabled: a } = nl(n), i = bf(n, l, n.defaultValue ?? n.falseValue), o = U(() => i.value === n.trueValue);
    function s() {
      a.value || (i.value = o.value ? n.falseValue : n.trueValue);
    }
    const { forwardRef: u, currentElement: d } = tt(), r = Gs(d), c = Pc(), v = U(() => {
      var p;
      return n.id && d.value ? (p = document.querySelector(`[for="${n.id}"]`)) == null ? void 0 : p.innerText : void 0;
    }), m = n1({
      checked: o,
      toggleCheck: s,
      disabled: a
    });
    return ta("switch", m, n, d), (p, b) => (f(), y(Y, null, [L(C(Qe), Ue({
      id: e.id,
      ref: C(u),
      role: "switch",
      type: e.as === "button" ? "button" : void 0,
      value: e.value,
      "aria-label": p.$attrs["aria-label"] || v.value,
      "aria-checked": o.value,
      "aria-required": e.required,
      "data-state": o.value ? "checked" : "unchecked",
      "data-disabled": C(a) ? "" : void 0,
      "as-child": e.asChild,
      as: e.as,
      disabled: C(al)(C(a), n.as, n.asChild)
    }, {
      ...C(c),
      ...p.$attrs
    }, {
      onClick: s,
      onKeydown: $t(Fe(s, ["prevent"]), ["enter"])
    }), {
      default: W(() => [Ce(p.$slots, "default", {
        modelValue: C(i),
        checked: o.value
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
    ]), C(r) && e.name ? (f(), J(C(Xs), Ue({
      key: 0,
      type: "checkbox",
      name: e.name,
      disabled: C(a),
      required: e.required,
      value: e.value,
      checked: o.value
    }, C(c)), null, 16, [
      "name",
      "disabled",
      "required",
      "value",
      "checked"
    ])) : D("v-if", !0)], 64));
  }
}), a1 = l1, i1 = /* @__PURE__ */ Ve({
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
    const t = t1();
    return tt(), (n, l) => (f(), J(C(Qe), {
      "data-state": C(t).checked.value ? "checked" : "unchecked",
      "data-disabled": C(t).disabled.value ? "" : void 0,
      "as-child": e.asChild,
      as: e.as
    }, {
      default: W(() => [Ce(n.$slots, "default")]),
      _: 3
    }, 8, [
      "data-state",
      "data-disabled",
      "as-child",
      "as"
    ]));
  }
}), o1 = i1;
const da = Object.freeze({
  searchable: !0,
  grouped: !0,
  clearable: !0,
  multiple: !1,
  placeholder: "انتخاب کنید"
}), s1 = ["width", "height"], r1 = ["innerHTML"], u1 = ["href"], Ne = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = jn("carvanak-icons", typeof icons > "u" ? null : icons);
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
      C(t) ? (f(), y("g", {
        key: 0,
        innerHTML: Object.hasOwn(C(t), e.name) ? C(t)[e.name] : null
      }, null, 8, r1)) : (f(), y("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, u1))
    ], 8, s1));
  }
};
function Xt(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const d1 = {
  key: 0,
  class: "lab-caption"
}, c1 = ["disabled", "onClick"], f1 = ["disabled"], v1 = { key: 0 }, m1 = { key: 1 }, p1 = {
  key: 0,
  class: "lab-choice option-check",
  "aria-hidden": "true",
  inert: ""
}, Mi = {
  __name: "ComboBox",
  props: /* @__PURE__ */ ct({
    showLabel: Boolean,
    label: String,
    options: Array,
    searchable: { type: Boolean, default: da.searchable },
    multiple: { type: Boolean, default: da.multiple },
    grouped: { type: Boolean, default: da.grouped },
    clearable: { type: Boolean, default: da.clearable },
    disabled: Boolean,
    required: Boolean,
    loading: Boolean,
    max: Number,
    navigation: Boolean,
    placeholder: { default: da.placeholder }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ct(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = A(), a = A(document.documentElement.dir || "rtl"), i = A(!1), o = A(!1);
    Ze(() => {
      var k, $, x, S;
      a.value = getComputedStyle(l.value.$el.closest(".lab-combo").parentElement).direction, i.value = !!(($ = (k = l.value) == null ? void 0 : k.$el) != null && $.closest(".page-size")), o.value = !!((S = (x = l.value) == null ? void 0 : x.$el) != null && S.closest("dialog"));
    });
    const s = yt(e, "modelValue"), u = t, d = A(""), r = U(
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
    return (k, $) => (f(), y(Y, null, [
      e.showLabel ? (f(), y("span", d1, h(e.label), 1)) : D("", !0),
      L(C(eb), {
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
        default: W(() => [
          L(C(nb), {
            ref_key: "anchor",
            ref: l,
            class: "lab-anchor"
          }, {
            default: W(() => [
              e.multiple ? (f(!0), y(Y, { key: 0 }, me(c.value, (x) => (f(), y("button", {
                key: x,
                class: "lab-token",
                type: "button",
                disabled: e.disabled,
                onClick: Fe((S) => p(c.value.filter((B) => B !== x)), ["stop"])
              }, h(m(x)) + " × ", 9, c1))), 128)) : D("", !0),
              L(C(fb), {
                "aria-label": e.label,
                "aria-required": e.required,
                readonly: !e.searchable,
                "display-value": e.multiple ? () => "" : m,
                placeholder: e.multiple && c.value.length ? "" : e.placeholder,
                onInput: $[0] || ($[0] = (x) => b(x.target.value)),
                onKeydown: $t(w, ["backspace"])
              }, null, 8, ["aria-label", "aria-required", "readonly", "display-value", "placeholder"]),
              e.clearable && c.value.some((x) => x != null) ? (f(), y("button", {
                key: 1,
                type: "button",
                "aria-label": "پاک کردن انتخاب",
                disabled: e.disabled,
                onClick: $[1] || ($[1] = Fe((x) => p(e.multiple ? [] : null), ["stop"]))
              }, " × ", 8, f1)) : D("", !0),
              L(C(Cb), { "aria-label": "گزینه‌ها" }, {
                default: W(() => [
                  L(Ne, {
                    name: "chevron-down",
                    size: 16
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 512),
          L(C(kb), { disabled: o.value }, {
            default: W(() => [
              L(C(sb), {
                class: at(["lab-popup lab-options", { "lab-page-options": i.value }]),
                dir: a.value,
                position: "popper",
                "side-offset": 5,
                "collision-padding": 10
              }, {
                default: W(() => [
                  L(C($b), null, {
                    default: W(() => [
                      e.loading ? (f(), y("p", v1, "در حال بارگذاری…")) : v.value.length ? (f(!0), y(Y, { key: 2 }, me(v.value, ([x, S]) => (f(), J(C(db), { key: x }, {
                        default: W(() => [
                          x ? (f(), J(C(yb), { key: 0 }, {
                            default: W(() => [
                              Z(h(x), 1)
                            ]),
                            _: 2
                          }, 1024)) : D("", !0),
                          (f(!0), y(Y, null, me(S, (B) => (f(), J(C(mb), {
                            key: B.value,
                            value: B.value,
                            disabled: B.disabled || !!(e.multiple && e.max && c.value.length >= e.max && !c.value.includes(B.value))
                          }, {
                            default: W(() => [
                              e.multiple ? (f(), y("span", p1, [
                                L(C(kf), {
                                  as: "span",
                                  tabindex: "-1",
                                  "model-value": c.value.includes(B.value)
                                }, {
                                  default: W(() => [
                                    L(C(wf), null, {
                                      default: W(() => [
                                        L(Ne, {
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
                              Z(" " + h(B.label), 1),
                              !i.value && !e.multiple ? (f(), J(C(hb), { key: 1 }, {
                                default: W(() => [
                                  L(Ne, {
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
                      }, 1024))), 128)) : (f(), y("p", m1, "نتیجه‌ای پیدا نشد"))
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
}, rt = {
  __name: "SelectBox",
  setup(e) {
    const t = A(), n = At([]), l = A(), a = A(""), i = A(!1), o = A(!1);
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
      c.selectedIndex = r, c.dispatchEvent(new Event("change", { bubbles: !0 })), st(u);
    }
    return Ze(u), Yn(u), (r, c) => (f(), y("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      g("span", {
        hidden: "",
        onChange: u,
        onInvalidCapture: c[0] || (c[0] = Fe((v) => {
          var m;
          return (m = t.value.querySelector("input")) == null ? void 0 : m.focus();
        }, ["prevent"]))
      }, [
        Ce(r.$slots, "default")
      ], 32),
      L(Mi, {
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
}, h1 = { class: "ck-field" }, g1 = ["aria-required", "id", "aria-describedby", "aria-invalid"], y1 = ["value"], b1 = ["aria-required", "id", "aria-describedby", "aria-invalid"], k1 = ["aria-required", "id", "aria-describedby", "aria-invalid"], w1 = ["id", "role"], C1 = { key: 1 }, hl = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ ct({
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
    const t = yt(e, "modelValue"), n = Cl();
    return (l, a) => (f(), y("div", h1, [
      L(C(Ab), { for: C(n) }, {
        default: W(() => [
          Z(h(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (f(), J(rt, { key: 0 }, {
        default: W(() => [
          $e(g("select", Ue(l.$attrs, {
            "aria-required": !!l.$attrs.required || l.$attrs.required === "",
            id: C(n),
            "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
            "aria-describedby": C(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (f(!0), y(Y, null, me(e.options, (i) => (f(), y("option", {
              key: i,
              value: i
            }, h(i), 9, y1))), 128))
          ], 16, g1), [
            [mt, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? $e((f(), y("textarea", Ue({ key: 1 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: C(n),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": C(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, b1)), [
        [et, t.value]
      ]) : $e((f(), y("input", Ue({ key: 2 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: C(n),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": C(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, k1)), [
        [js, t.value]
      ]),
      Ce(l.$slots, "action", { id: C(n) }),
      $e(g("small", {
        id: C(n) + "-hint",
        class: at({ "ck-error": e.error }),
        role: e.error ? "alert" : e.help ? "status" : void 0
      }, [
        !e.error && e.help ? Ce(l.$slots, "hintIcon", { key: 0 }) : D("", !0),
        Z(h(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (f(), y("span", C1, h(String(t.value ?? "").length) + " از " + h(l.$attrs.maxlength) + " نویسه", 1)) : D("", !0)
      ], 10, w1), [
        [Mt, e.error || e.help || e.counter]
      ])
    ]));
  }
}), Lo = Object.freeze({
  tone: "primary",
  variant: "solid",
  size: "md",
  state: "normal"
}), S1 = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], x1 = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, ot = {
  __name: "Button",
  props: {
    type: { default: "button" },
    tone: { default: Lo.tone },
    variant: { default: Lo.variant },
    size: { default: Lo.size },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, n) => (f(), y("button", {
      type: e.type,
      class: at(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (f(), y("span", x1)) : Ce(t.$slots, "icon", { key: 1 }),
      Ce(t.$slots, "default")
    ], 10, S1));
  }
}, po = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ ct({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = yt(e, "modelValue"), n = A(!1);
    return xe(t, (l) => {
      l || (n.value = !1);
    }), (l, a) => (f(), J(hl, Ue({
      modelValue: t.value,
      "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i)
    }, l.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: W(({ id: i }) => [
        L(ot, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": i,
          "aria-pressed": n.value,
          onClick: a[0] || (a[0] = (o) => n.value = !n.value)
        }, {
          default: W(() => [
            L(Ne, {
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
}), $1 = { class: "setup-bar" }, E1 = { class: "setup-heading" }, O1 = { class: "setup-grid" }, I1 = { class: "lab-caption" }, A1 = { class: "setup-product" }, P1 = { class: "setup-grid" }, T1 = { class: "setup-grid" }, V1 = {
  key: 0,
  role: "alert"
}, R1 = {
  __name: "Setup",
  props: ["busy", "error"],
  emits: ["install"],
  setup(e, { emit: t }) {
    const n = e, l = t, a = A("fa"), i = A("IRT"), o = A(""), s = A(""), u = A(""), d = A(""), r = A(localStorage.getItem("admin-theme") === "dark"), c = ($, x) => a.value === "fa" ? $ : x, v = A(!1), m = ($) => new TextEncoder().encode($).length, p = U(
      () => !o.value.trim() || m(o.value.trim()) > 250
    ), b = U(
      () => d.value.length < 12 || m(d.value) > 256
    );
    An(() => {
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
    return ($, x) => (f(), y(Y, null, [
      (f(), J(Xi, { to: "body > header" }, [
        g("div", $1, [
          g("strong", null, h(c("کاروانک", "Carvanak")), 1),
          g("b", null, h(c("نصب فروشگاه", "Store setup")), 1),
          L(ot, {
            variant: "outline",
            size: "sm",
            "icon-label": c("تغییر روشنایی", "Toggle theme"),
            "aria-pressed": r.value,
            onClick: w
          }, {
            default: W(() => [
              L(Ne, {
                name: r.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ]),
            _: 1
          }, 8, ["icon-label", "aria-pressed"])
        ])
      ])),
      g("form", {
        class: "setup-form",
        onSubmit: Fe(k, ["prevent"])
      }, [
        g("div", E1, [
          g("h1", null, h(c("فروشگاه‌تان را بسازید", "Create your store")), 1),
          g("p", null, h(c(
            "برای شروع، مشخصات فروشگاه و مدیر اصلی را وارد کنید.",
            "Enter your store details and the owner’s credentials."
          )), 1)
        ]),
        g("section", null, [
          g("h2", null, [
            L(Ne, { name: "store" }),
            Z(h(c("مشخصات فروشگاه", "Store details")), 1)
          ]),
          g("div", O1, [
            L(hl, {
              modelValue: o.value,
              "onUpdate:modelValue": x[0] || (x[0] = (S) => o.value = S),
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
              L(Mi, {
                "show-label": "",
                modelValue: a.value,
                "onUpdate:modelValue": x[1] || (x[1] = (S) => a.value = S),
                label: c("زبان", "Language"),
                options: [
                  { value: "fa", label: "فارسی" },
                  { value: "en", label: "English" }
                ]
              }, null, 8, ["modelValue", "label"])
            ]),
            g("div", null, [
              L(Mi, {
                "show-label": "",
                modelValue: i.value,
                "onUpdate:modelValue": x[2] || (x[2] = (S) => i.value = S),
                label: c("واحد نمایش", "Display currency"),
                options: [
                  { value: "IRT", label: c("تومان", "Toman") },
                  { value: "IRR", label: c("ریال", "Rial") }
                ]
              }, null, 8, ["modelValue", "label", "options"])
            ]),
            g("div", null, [
              g("span", I1, h(c("نوع فروشگاه", "Store type")), 1),
              g("div", A1, [
                L(Ne, {
                  name: "package",
                  size: 16
                }),
                Z(h(c("کالای فیزیکی", "Physical goods")), 1)
              ])
            ])
          ])
        ]),
        g("section", null, [
          g("h2", null, [
            L(Ne, { name: "user-round" }),
            Z(h(c("مدیر فروشگاه", "Store owner")), 1)
          ]),
          g("div", P1, [
            L(hl, {
              modelValue: u.value,
              "onUpdate:modelValue": x[3] || (x[3] = (S) => u.value = S),
              name: "Email",
              dir: "ltr",
              type: "email",
              maxlength: "254",
              required: "",
              autocomplete: "username",
              label: c("ایمیل مدیر", "Admin email")
            }, null, 8, ["modelValue", "label"]),
            L(po, {
              modelValue: d.value,
              "onUpdate:modelValue": x[4] || (x[4] = (S) => d.value = S),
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
            L(Ne, { name: "shield-check" }),
            Z(h(c("تأیید نصب", "Verify installation")), 1)
          ]),
          g("div", T1, [
            L(hl, {
              modelValue: s.value,
              "onUpdate:modelValue": x[5] || (x[5] = (S) => s.value = S),
              name: "Code",
              help: c("کد یک‌بارمصرف را از فایل ⁦setup.key⁩ در پوشهٔ داده‌های سرور بردارید.", "Copy the single-use code from setup.key in the server data directory."),
              required: "",
              dir: "ltr",
              autocomplete: "off",
              type: "password",
              label: c("کد نصب", "Setup code"),
              error: v.value && !s.value.trim() ? c("کد نصب را وارد کنید.", "Enter the setup code.") : ""
            }, {
              hintIcon: W(() => [
                L(Ne, {
                  name: "info",
                  size: 14
                })
              ]),
              _: 1
            }, 8, ["modelValue", "help", "label", "error"])
          ])
        ]),
        g("footer", null, [
          e.error ? (f(), y("span", V1, h(e.error), 1)) : D("", !0),
          L(ot, {
            type: "submit",
            size: "sm",
            busy: e.busy
          }, {
            default: W(() => [
              Z(h(c("ساخت فروشگاه", "Create store")), 1),
              L(Ne, {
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
}, q1 = ["aria-labelledby"], M1 = { class: "between" }, D1 = ["id"], vn = {
  __name: "Overlay",
  props: /* @__PURE__ */ ct({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = yt(e, "modelValue"), n = A(), l = Cl();
    let a;
    return Wt(() => {
      var i;
      (i = n.value) != null && i.open && n.value.close();
    }), xe(
      [t, n],
      ([i, o]) => {
        o && (i && !o.open ? (a = document.activeElement, o.showModal()) : !i && o.open && o.close());
      },
      { flush: "post" }
    ), (i, o) => (f(), y("dialog", {
      ref_key: "el",
      ref: n,
      class: at(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": C(l),
      onClose: o[2] || (o[2] = (s) => {
        var u;
        t.value = !1, (u = C(a)) == null || u.focus();
      }),
      onClick: o[3] || (o[3] = Fe((s) => n.value.close(), ["self"]))
    }, [
      g("div", null, [
        g("div", M1, [
          g("h2", { id: C(l) }, h(e.title), 9, D1),
          g("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: o[0] || (o[0] = Fe((s) => n.value.close(), ["stop"])),
            onMousedown: o[1] || (o[1] = Fe(() => {
            }, ["prevent"]))
          }, " × ", 32)
        ]),
        Ce(i.$slots, "default")
      ])
    ], 42, q1));
  }
}, N1 = ["aria-label"], L1 = { key: 0 }, F1 = {
  key: 0,
  role: "alert"
}, B1 = { key: 1 }, U1 = { key: 2 }, j1 = {
  key: 3,
  class: "notice-list"
}, z1 = ["disabled", "onClick"], H1 = { dir: "auto" }, W1 = { key: 0 }, K1 = { dir: "auto" }, _1 = ["href"], G1 = {
  key: 1,
  role: "status"
}, J1 = {
  key: 2,
  role: "alert"
}, Y1 = ["disabled"], Au = "/admin/api/me/notices", X1 = {
  __name: "NoticeMenu",
  props: ["pages", "t", "locale"],
  setup(e) {
    const t = [
      { key: "reviews", title: e.t("دیدگاه", "Review"), path: "/checkout/api/moderation" },
      { key: "ratings", title: e.t("امتیاز", "Rating"), path: "/checkout/api/ratings/pending" }
    ].filter((N) => e.pages.has(N.key)), n = A(), l = A(), a = A(!1), i = A(), o = A(), s = A([]), u = A(/* @__PURE__ */ new Set()), d = A(!1), r = A(!1), c = A(""), v = A(!1), m = U(() => s.value.filter((N) => !u.value.has(N.key)).length), p = (N) => N.toLocaleString(e.locale);
    let b = 0, w = 0;
    async function k(N) {
      const q = await fetch(N, { cache: "no-store" });
      if (!q.ok) throw Error();
      return q.json();
    }
    async function $(N, q = !1) {
      const V = await k(N.path + (q ? "?authors=1&item=" : ""));
      return (V.reviews || V).map((K, te) => {
        var Q, ie;
        return {
          source: N,
          key: N.key + "/" + K.id,
          id: K.id,
          author: K.author,
          item: K.item || (K.kind === "product" ? K.key : ""),
          name: (ie = (Q = V.items) == null ? void 0 : Q[te]) == null ? void 0 : ie.name,
          text: N.key === "reviews" ? K.text : K.stars ? p(K.stars) + e.t(" از ۵", " / 5") : ""
        };
      });
    }
    async function x() {
      const N = ++b;
      try {
        const [q, V] = await Promise.all([k(Au), Promise.all(t.map((K) => $(K)))]);
        if (N !== b) return;
        s.value = V.flat(), u.value = /* @__PURE__ */ new Set([...u.value, ...q]), r.value = !0, d.value = !1;
      } catch {
        N === b && (d.value = !0);
      }
    }
    async function S(N) {
      if (!(v.value || u.value.has(N.key))) {
        v.value = !0;
        try {
          if ((await fetch(Au, { method: "PUT", headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: JSON.stringify({ keys: [N.key] }) })).status !== 204) throw Error();
          u.value.add(N.key), i.value === N && (c.value = "");
        } catch {
          i.value === N && (c.value = e.t("خواندن ثبت نشد.", "Read status was not saved."));
        } finally {
          v.value = !1;
        }
      }
    }
    async function B(N) {
      var V, K, te, Q;
      const q = ++w;
      n.value.open = !1, l.value.focus(), i.value = null, c.value = "", a.value = !0;
      try {
        const ie = (await $(N.source, !0)).find((X) => X.key === N.key);
        if (!(ie != null && ie.text)) throw Error();
        if (q !== w || !a.value) return;
        if (ie.item && !ie.name) {
          const X = await k("/api/v1/catalog/variants?preview=" + encodeURIComponent(ie.item)).catch(() => null);
          ie.name = (K = (V = X == null ? void 0 : X.rows) == null ? void 0 : V.find((G) => G.item.id === ie.item)) == null ? void 0 : K.item.title;
        }
        if (q !== w || !a.value) return;
        i.value = ie, await st(), await new Promise((X) => requestAnimationFrame(() => requestAnimationFrame(X))), q === w && a.value && ((te = o.value) != null && te.getClientRects().length) && ((Q = o.value.closest("dialog")) != null && Q.open) && await S(i.value);
      } catch {
        q === w && (c.value = e.t("این اعلان در دسترس نیست.", "Notification unavailable."));
      }
    }
    function T(N) {
      n.value.contains(N.target) || (n.value.open = !1);
    }
    return Ze(() => {
      x(), document.addEventListener("pointerdown", T);
      for (const N of t) window.addEventListener(N.key + "-count", x);
    }), Ot(() => {
      b++, w++, document.removeEventListener("pointerdown", T);
      for (const N of t) window.removeEventListener(N.key + "-count", x);
    }), (N, q) => {
      var V;
      return f(), y(Y, null, [
        g("details", {
          ref_key: "menu",
          ref: n,
          class: "head-queue",
          onToggle: q[1] || (q[1] = (K) => n.value.open && x()),
          onKeydown: q[2] || (q[2] = $t((K) => {
            n.value.open = !1, l.value.focus();
          }, ["esc"]))
        }, [
          g("summary", {
            ref_key: "bell",
            ref: l,
            class: "head-icon",
            "aria-label": e.t("اعلان‌ها", "Notifications") + (r.value && !d.value ? " · " + p(m.value) + e.t(" جدید", " new") : "")
          }, [
            q[6] || (q[6] = g("svg", { "aria-hidden": "true" }, [
              g("use", { href: "/assets/navigation.svg#bell" })
            ], -1)),
            r.value && !d.value && m.value ? (f(), y("small", L1, h(p(m.value)), 1)) : D("", !0)
          ], 8, N1),
          g("div", null, [
            g("strong", null, h(e.t("اعلان‌ها", "Notifications")), 1),
            d.value ? (f(), y("p", F1, [
              Z(h(e.t("دریافت اعلان‌ها ناموفق بود.", "Could not load notifications.")) + " ", 1),
              g("button", { onClick: x }, h(e.t("تلاش دوباره", "Retry")), 1)
            ])) : r.value ? s.value.length ? (f(), y("div", j1, [
              (f(!0), y(Y, null, me(s.value, (K) => (f(), y("button", {
                key: K.key,
                class: at(["notice-row", { pending: !u.value.has(K.key) }]),
                disabled: v.value,
                onClick: (te) => B(K)
              }, [
                g("span", null, h(K.source.title) + " " + h(K.name || K.author || ""), 1),
                g("small", null, h(u.value.has(K.key) ? e.t("خوانده شده", "Read") : e.t("جدید", "New")), 1),
                g("bdi", H1, h(K.text), 1)
              ], 10, z1))), 128))
            ])) : (f(), y("p", U1, h(e.t("اعلانی در انتظار بررسی نیست.", "No pending notifications.")), 1)) : (f(), y("p", B1, h(e.t("در حال دریافت…", "Loading…")), 1)),
            e.pages.has("messages") ? (f(), y("a", {
              key: 4,
              href: "#messages",
              onClick: q[0] || (q[0] = (K) => n.value.open = !1)
            }, h(e.t("مدیریت اعلان‌ها", "Manage notifications")), 1)) : D("", !0)
          ])
        ], 544),
        (f(), J(Xi, { to: "body" }, [
          L(vn, {
            modelValue: a.value,
            "onUpdate:modelValue": q[5] || (q[5] = (K) => a.value = K),
            class: "notice-detail",
            title: ((V = i.value) == null ? void 0 : V.source.title) || e.t("اعلان", "Notification")
          }, {
            default: W(() => [
              i.value ? (f(), y("div", {
                key: 0,
                class: "notice-content",
                ref_key: "content",
                ref: o
              }, [
                i.value.author || i.value.name ? (f(), y("strong", W1, h([i.value.author, i.value.name].filter(Boolean).join(" · ")), 1)) : D("", !0),
                g("p", K1, h(i.value.text), 1),
                g("a", {
                  href: "#" + i.value.source.key + (i.value.item ? "?item=" + encodeURIComponent(i.value.item) : ""),
                  onClick: q[3] || (q[3] = (K) => a.value = !1)
                }, h(e.t("رفتن به صف بررسی", "Open moderation queue")), 9, _1)
              ], 512)) : c.value ? D("", !0) : (f(), y("p", G1, h(e.t("در حال دریافت…", "Loading…")), 1)),
              c.value ? (f(), y("p", J1, [
                Z(h(c.value) + " ", 1),
                i.value ? (f(), y("button", {
                  key: 0,
                  disabled: v.value,
                  onClick: q[4] || (q[4] = (K) => S(i.value))
                }, h(e.t("ثبت دوباره", "Retry")), 9, Y1)) : D("", !0)
              ])) : D("", !0)
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ]))
      ], 64);
    };
  }
};
function Z1() {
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
const Q1 = {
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
}, Cf = {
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
}, Pu = {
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
}, Gt = (e, t) => t(Q1[e] || Cf[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), e0 = {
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
function t0(e, t, n, l, a, i) {
  var s, u;
  const o = [];
  for (const [d, r] of Object.entries(e.paths))
    if (!(d === "/admin/api/ticket-assignees" || d.includes("/Me/") || d.startsWith("/my-") || d.includes("WalletTopUps") && t !== "order" || d.includes("/Debug/") || d.includes("/Callback/") || d.startsWith("/callback/")) && !(t === "wishlist" && d !== "/admin/api/popular-wishes") && !(t === "identity" && !d.startsWith("/admin/api/sessions")) && !(t === "catalog" && !d.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && d !== "/checkout/api/moderation" || t === "ratings" && d !== "/checkout/api/ratings/pending") && !(t === "notification" && d !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(d)) && !(t === "integration" && !d.startsWith("/integration/")) && !(t === "payment" && ["/v1/api/Payment", "/v1/api/Payment/Refund"].includes(d)) && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(d) || !a && d.startsWith("/signing-keys/"))))
      for (const [c, v] of Object.entries(r)) {
        if (!l && c !== "get") continue;
        const m = d.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((B) => !B.startsWith("{")), p = m[0], b = m.at(-1), w = {
          get: d.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[c], k = n(
          e0[d] || (Pu[b] ? (["keys", "Preferences"].includes(b) ? w + " " : "") + Pu[b] : m.length > 1 ? w + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[b] || b) : w) + " " + (Cf[p] || { api: "فروشگاه", media: "رسانه" }[p] || p),
          c.toUpperCase() + " · " + m.join(" / ")
        ), $ = ((s = v.requestBody) == null ? void 0 : s.content) || {};
        let x = gs(e, ((u = $["application/json"]) == null ? void 0 : u.schema) || {});
        if (d === "/attributions/record" && t === "referral") {
          const { purchaseId: B, code: T } = x.properties;
          x = { type: "object", properties: { purchaseId: B, code: T }, required: ["purchaseId", "code"] };
        }
        const S = (v.parameters || []).filter(
          (B) => ["path", "query"].includes(B.in) && !(d === "/tickets/search" && B.name === "preview")
        );
        o.push({
          title: k,
          method: c,
          path: d,
          resource: p,
          params: S,
          schema: x,
          binary: !!v.requestBody && !$["application/json"],
          key: c + " " + d
        });
      }
  return o;
}
function gs(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function Di(e) {
  return Array.isArray(e) ? e.map(Di) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, n]) => [t, Di(n)])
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
const n0 = ["aria-label", "disabled"], l0 = ["src"], a0 = { class: "portrait-editor" }, i0 = ["src"], o0 = ["disabled"], s0 = ["disabled"], r0 = ["value"], u0 = ["value"], d0 = {
  key: 0,
  role: "alert"
}, c0 = ["disabled"], Fo = "/admin/api/me", f0 = {
  __name: "StaffCard",
  props: ["t", "owner"],
  setup(e) {
    const t = A(), n = A({}), l = A(!1), a = A(!1), i = A("");
    async function o() {
      i.value = "";
      try {
        t.value = await nt(Fo);
      } catch {
        i.value = e.t("بارگیری نمایه ممکن نشد.", "Could not load profile.");
      }
    }
    Ze(o);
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
          n.value.portrait !== t.value.portrait && (d.portrait = n.value.portrait), await nt(Fo, "put", d), t.value = await nt(Fo), l.value = !1;
        } catch {
          i.value = e.t("نام و شماره تماس را بررسی کنید.", "Check your details.");
        } finally {
          a.value = !1;
        }
      }
    }
    return (d, r) => {
      var c, v;
      return f(), y(Y, null, [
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
          }, null, 8, l0)) : (f(), J(Ne, {
            key: 1,
            class: "staff-placeholder",
            name: "user-round",
            size: 24
          })),
          g("span", null, h(!t.value && i.value ? e.t("تلاش دوباره", "Retry") : e.t("نمایهٔ من", "My profile")), 1)
        ], 8, n0),
        L(vn, {
          modelValue: l.value,
          "onUpdate:modelValue": r[5] || (r[5] = (m) => l.value = m),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: W(() => [
            g("form", {
              class: "staff-card-form",
              onSubmit: Fe(u, ["prevent"])
            }, [
              g("div", a0, [
                n.value.portrait ? (f(), y("img", {
                  key: 0,
                  class: "staff-photo",
                  src: "data:image/jpeg;base64," + n.value.portrait,
                  alt: ""
                }, null, 8, i0)) : (f(), J(Ne, {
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
                }, h(e.t("انتخاب عکس", "Choose photo")), 9, o0),
                n.value.portrait ? (f(), y("button", {
                  key: 2,
                  type: "button",
                  disabled: a.value,
                  onClick: r[2] || (r[2] = (m) => n.value.portrait = "")
                }, h(e.t("حذف عکس", "Remove photo")), 9, s0)) : D("", !0)
              ]),
              g("label", null, [
                Z(h(e.t("ایمیل ورود", "Sign-in email")), 1),
                g("input", {
                  type: "email",
                  dir: "ltr",
                  readonly: "",
                  value: n.value.email
                }, null, 8, r0)
              ]),
              g("label", null, [
                Z(h(e.t("نقش", "Role")), 1),
                g("input", {
                  readonly: "",
                  value: e.owner ? e.t("مالک", "Owner") : n.value.role
                }, null, 8, u0)
              ]),
              g("label", null, [
                Z(h(e.t("نام و نام خانوادگی", "Full name")), 1),
                $e(g("input", {
                  "onUpdate:modelValue": r[3] || (r[3] = (m) => n.value.name = m),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [et, n.value.name]
                ])
              ]),
              g("label", null, [
                Z(h(e.t("شماره تماس", "Phone")), 1),
                $e(g("input", {
                  "onUpdate:modelValue": r[4] || (r[4] = (m) => n.value.phone = m),
                  type: "tel",
                  dir: "ltr",
                  maxlength: "20",
                  autocomplete: "tel"
                }, null, 512), [
                  [et, n.value.phone]
                ])
              ]),
              i.value ? (f(), y("p", d0, h(i.value), 1)) : D("", !0),
              g("button", { disabled: a.value }, h(e.t("ذخیره", "Save")), 9, c0)
            ], 32)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ], 64);
    };
  }
};
function v0(e, t, n) {
  const l = e.closest(".admin-search"), a = document.createElement("div"), i = document.createElement("div"), o = document.createElement("div");
  a.className = "workspace-results", a.hidden = !0, i.id = "workspace-options", i.setAttribute("role", "listbox"), i.setAttribute("aria-label", n("بخش‌های مدیریت", "Workspaces")), o.className = "search-empty", o.setAttribute("role", "status"), a.append(i, o), l.append(a), e.setAttribute("role", "combobox"), e.setAttribute("aria-autocomplete", "list"), e.setAttribute("aria-expanded", "false"), e.setAttribute("aria-controls", i.id);
  const s = t.map((b) => {
    var x, S, B;
    const w = b.textContent.trim(), k = ((B = (S = (x = b.closest("details")) == null ? void 0 : x.querySelector("summary")) == null ? void 0 : S.firstChild) == null ? void 0 : B.textContent) || "", $ = b.hash === "#support" ? "تیکت ticket" : b.hash === "#payments" ? "کیف پول wallet" : "";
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
        const S = document.createElement("small");
        S.textContent = k, x.append(S);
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
const m0 = [
  ["فروش و مالی", "Sales", "orders baskets invoices payments"],
  ["کالا و انبار", "Catalog", "products taxonomy inventory library"],
  ["ارتباط با مشتری", "Customers", "customers support messages reviews ratings"],
  ["موقعیت‌ها", "Locations", "locations provinces cities"],
  ["بازاریابی", "Marketing", "coupons referrals popular"],
  ["ویترین و محتوا", "Storefront", "navigation content themes"],
  ["مدیریت و اتصال", "Administration", "team connections licenses registry reference-integration"]
];
function p0(e, t, n, l) {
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
  for (const [d, r, c] of [...m0, ["سایر", "Other", ""]]) {
    const v = [...o].filter(($) => !c || c.split(" ").includes($.hash.slice(1)));
    if (!v.length) continue;
    const m = document.createElement("details"), p = document.createElement("summary");
    m.dataset.group = r, p.textContent = n(d, r);
    const b = document.createElement("small");
    b.className = "nav-count", b.textContent = v.length.toLocaleString(document.documentElement.lang), p.append(b), m.append(p);
    const w = /* @__PURE__ */ new Map(), k = { catalog: n("کاتالوگ", "Catalog"), customer: n("مشتریان", "Customers"), identity: n("هویت", "Identity"), content: n("محتوا", "Content") };
    for (const $ of v) {
      const x = $.dataset.module || "";
      if (r === "Locations" || !k[x] || v.filter((S) => S.dataset.module === x).length < 2) {
        m.append($);
        continue;
      }
      if (!w.has(x)) {
        const S = document.createElement("details"), B = document.createElement("summary");
        S.dataset.group = r + "-" + x;
        const T = document.createElement("span");
        T.textContent = k[x], T.className = "branch-title", B.append(T), S.append(B), m.append(S), w.set(x, S), i.push(S), S.open = s[S.dataset.group] ?? !0, s[S.dataset.group] = S.open, B.addEventListener("click", () => {
          s[S.dataset.group] = !S.open, u();
        });
      }
      w.get(x).append($);
    }
    for (const $ of v) o.delete($);
    m.open = s[r] ?? i.length === 0, s[r] = m.open, p.addEventListener("click", () => {
      s[r] = !m.open, u();
    }), i.push(m), e.append(m);
  }
  return v0(t, a, n), function(r) {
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
const h0 = ["for"], g0 = { class: "ck-entry" }, y0 = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], b0 = ["disabled"], k0 = ["aria-label", "disabled"], w0 = ["aria-label", "aria-multiselectable", "aria-busy", "id"], C0 = ["role", "aria-label"], S0 = { key: 0 }, x0 = ["data-value", "id", "aria-selected", "aria-disabled", "data-active", "onClick"], $0 = { "aria-hidden": "true" }, E0 = {
  key: 0,
  role: "status"
}, O0 = {
  key: 0,
  class: "ck-chips"
}, I0 = ["disabled", "aria-label", "onClick"], A0 = {
  key: 1,
  "aria-live": "polite"
}, Kn = {
  __name: "ComboBox",
  props: /* @__PURE__ */ ct({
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
  emits: /* @__PURE__ */ ct(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = yt(e, "modelValue"), a = t, i = Cl(), o = A(), s = A(), u = A(!1), d = A(""), r = A(-1), c = U(
      () => n.multiple ? l.value ?? [] : l.value == null ? [] : [l.value]
    ), v = U(
      () => n.options.map(
        (G) => typeof G == "string" ? { value: G, label: G } : G
      )
    ), m = U(
      () => new Map(v.value.map((G) => [G.value, G.label]))
    ), p = U(
      () => v.value.map((G) => {
        const ae = n.grouped ? G.group || "سایر" : "";
        return {
          item: G,
          key: ae,
          term: Xt(G.label + " " + ae + " " + (G.keywords || ""))
        };
      })
    ), b = U(() => {
      const G = /* @__PURE__ */ new Map();
      if (n.loading) return [];
      const ae = Xt(d.value);
      for (const { item: I, key: P, term: E } of p.value)
        E.includes(ae) && (G.has(P) || G.set(P, []), G.get(P).push(I));
      let j = 0;
      return Array.from(G, ([I, P]) => ({
        name: I,
        rows: P.map((E) => ({ ...E, index: j++ }))
      }));
    }), w = U(() => b.value.flatMap((G) => G.rows)), k = (G) => c.value.includes(G.value), $ = (G) => G.disabled || !k(G) && n.multiple && n.max != null && c.value.length >= n.max, x = U(() => w.value.filter((G) => !$(G)));
    function S(G) {
      r.value = G, st(
        () => {
          var ae, j;
          return (j = (ae = o.value) == null ? void 0 : ae.querySelector('[data-active="true"]')) == null ? void 0 : j.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function B() {
      var G;
      S(((G = x.value.find(k) || x.value[0]) == null ? void 0 : G.index) ?? -1);
    }
    xe(x, () => {
      u.value && B();
    }), xe(d, (G) => a("search", G)), xe(
      () => n.disabled,
      (G) => {
        G && K();
      }
    );
    function T() {
      s.value.focus(), u.value ? K() : V();
    }
    const N = A();
    function q() {
      if (!u.value || !N.value) return;
      const G = o.value.getBoundingClientRect(), ae = N.value, j = Math.max(G.width, 184), I = getComputedStyle(o.value).direction === "rtl" ? G.right - j : G.left, P = innerHeight - G.bottom < 190 && G.top > innerHeight - G.bottom;
      Object.assign(ae.style, {
        width: j + "px",
        left: Math.max(8, Math.min(I, innerWidth - j - 8)) + "px",
        top: P ? "auto" : G.bottom + 5 + "px",
        bottom: P ? innerHeight - G.top + 5 + "px" : "auto"
      });
    }
    xe(u, (G, ae, j) => {
      !n.navigation || !G || (q(), window.addEventListener("scroll", q, !0), window.addEventListener("resize", q), j(() => {
        window.removeEventListener("scroll", q, !0), window.removeEventListener("resize", q);
      }));
    }, { flush: "post" });
    function V() {
      n.disabled || u.value || (u.value = !0, B());
    }
    function K() {
      u.value = !1, d.value = "", r.value = -1;
    }
    function te(G) {
      l.value = c.value.filter((ae) => ae !== G), s.value.focus();
    }
    function Q(G) {
      !G || $(G) || (n.multiple ? (k(G) ? te(G.value) : l.value = [...c.value, G.value], d.value = "") : (n.navigation ? a("navigate", G.value) : l.value = G.value, K()), s.value.focus());
    }
    function ie(G) {
      if (G.isComposing) return;
      if (G.key === "Backspace" && n.multiple && !d.value && c.value.length) {
        G.preventDefault(), te(c.value.at(-1));
        return;
      }
      if (G.key === "Escape" && u.value) {
        G.preventDefault(), G.stopPropagation(), K();
        return;
      }
      if (G.key === "Tab") {
        K();
        return;
      }
      if (G.key === "Enter" || !n.searchable && G.key === " ") {
        G.preventDefault(), u.value ? Q(w.value[r.value]) : V();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(G.key) || n.searchable && ["Home", "End"].includes(G.key) && d.value)
        return;
      G.preventDefault();
      const ae = x.value, j = u.value;
      if (V(), !ae.length) return;
      const I = ae.findIndex((E) => E.index === r.value), P = G.key === "Home" ? 0 : G.key === "End" ? ae.length - 1 : j ? (I + (G.key === "ArrowDown" ? 1 : -1) + ae.length) % ae.length : G.key === "ArrowUp" ? ae.length - 1 : Math.max(I, 0);
      S(ae[P].index);
    }
    function X(G) {
      var ae;
      !o.value.contains(G.target) && !((ae = o.value.closest("dialog")) != null && ae.contains(G.target)) && K();
    }
    return Ze(() => document.addEventListener("pointerdown", X)), Ot(() => document.removeEventListener("pointerdown", X)), (G, ae) => (f(), y("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: o,
      onFocusout: ae[4] || (ae[4] = (j) => {
        o.value.contains(j.relatedTarget) || K();
      })
    }, [
      g("label", { for: C(i) }, h(e.label), 9, h0),
      g("div", g0, [
        g("input", {
          ref_key: "input",
          ref: s,
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !c.value.some((j) => j != null && j !== ""),
          id: C(i),
          "aria-expanded": u.value,
          "aria-controls": C(i) + "-list",
          "aria-activedescendant": u.value && r.value >= 0 ? C(i) + "-opt" + r.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: u.value && e.searchable ? d.value : e.multiple ? "" : m.value.get(l.value) ?? l.value ?? "",
          placeholder: u.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: ie,
          onClick: V,
          onInput: ae[0] || (ae[0] = (j) => {
            V(), d.value = j.target.value;
          })
        }, null, 40, y0),
        e.clearable && c.value.length ? (f(), y("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: ae[1] || (ae[1] = (j) => {
            l.value = e.multiple ? [] : null, K(), s.value.focus();
          })
        }, " × ", 8, b0)) : D("", !0),
        g("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": u.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: ae[2] || (ae[2] = Fe(() => {
          }, ["prevent"])),
          onClick: T
        }, [...ae[5] || (ae[5] = [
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
        ])], 40, k0)
      ]),
      $e(g("div", {
        class: "ck-list",
        ref_key: "popup",
        ref: N,
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: C(i) + "-list",
        onMousedown: ae[3] || (ae[3] = Fe(() => {
        }, ["prevent"]))
      }, [
        (f(!0), y(Y, null, me(b.value, (j) => (f(), y("div", {
          key: j.name,
          role: j.name ? "group" : void 0,
          "aria-label": j.name || void 0
        }, [
          j.name ? (f(), y("strong", S0, h(j.name), 1)) : D("", !0),
          (f(!0), y(Y, null, me(j.rows, (I) => (f(), y("div", {
            key: I.value,
            "data-value": I.value,
            role: "option",
            id: C(i) + "-opt" + I.index,
            "aria-selected": k(I),
            "aria-disabled": !!$(I),
            "data-active": r.value === I.index,
            onClick: (P) => Q(I)
          }, [
            Z(h(I.label), 1),
            g("span", $0, h(k(I) ? "✓" : ""), 1)
          ], 8, x0))), 128))
        ], 8, C0))), 128)),
        w.value.length ? D("", !0) : (f(), y("p", E0, h(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, w0), [
        [Mt, u.value]
      ]),
      e.multiple && c.value.length ? (f(), y("div", O0, [
        (f(!0), y(Y, null, me(c.value, (j) => (f(), y("span", {
          class: "pill",
          key: j
        }, [
          Z(h(m.value.get(j) ?? j), 1),
          g("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (m.value.get(j) ?? j),
            onClick: (I) => te(j)
          }, " × ", 8, I0)
        ]))), 128))
      ])) : D("", !0),
      e.multiple && e.max != null ? (f(), y("small", A0, h(c.value.length) + " از " + h(e.max) + " انتخاب شده", 1)) : D("", !0)
    ], 544));
  }
}, P0 = {
  pagination: !0,
  size: !0,
  sort: !0,
  search: !0
}, T0 = { class: "dt-photo" }, V0 = ["src", "alt"], Tu = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, n = A(!1);
    return xe(
      () => t.src,
      () => n.value = !1
    ), (l, a) => (f(), y("span", T0, [
      e.src && !n.value ? (f(), y("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: a[0] || (a[0] = (i) => n.value = !0)
      }, null, 40, V0)) : (f(), J(Ne, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function R0(e, t, { search: n = "", filters: l = {}, sort: a = [], locale: i = "fa" }) {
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
function q0(e, t, n) {
  return n ? e.slice((t - 1) * n, t * n) : e;
}
function M0(e, t, n) {
  const l = e.find((i) => i.key === t), a = n ? e.slice() : [];
  return l ? l.desc ? a.filter((i) => i.key !== t) : n ? a.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...a, { key: t, desc: !1 }];
}
function D0(e, t) {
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
function Za(e, t = {}) {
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
const sr = ({ tone: e = "neutral", removeLabel: t }, { slots: n, emit: l }) => {
  var a;
  return ke("span", { class: "pill", "data-tone": e }, [
    (a = n.default) == null ? void 0 : a.call(n),
    t && ke(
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
sr.props = ["tone", "removeLabel"];
sr.emits = ["remove"];
const El = ({ tone: e = "info", toast: t }, { slots: n, emit: l }) => {
  var a;
  return ke(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (a = n.default) == null ? void 0 : a.call(n),
      t && ke(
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
El.props = { tone: String, toast: Boolean };
El.emits = ["dismiss"];
const ys = ({ skeleton: e, label: t = "در حال بارگذاری" }) => ke("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  ke("span", { class: e ? "ck-hidden" : "ck-spin" }),
  ke("span", { class: e ? "ck-hidden" : "" }, t)
]);
ys.props = { skeleton: Boolean, label: String };
const Sf = ({ title: e }, { slots: t }) => {
  var n, l;
  return ke("div", { class: "ck-empty" }, [
    (n = t.icon) == null ? void 0 : n.call(t),
    ke("h3", e),
    (l = t.default) == null ? void 0 : l.call(t)
  ]);
};
Sf.props = ["title"];
const ho = ({ modelValue: e, total: t, edges: n, label: l = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
  const o = (u, d) => ke(
    "button",
    {
      type: "button",
      "aria-label": d || (a === "fa" ? "صفحهٔ " : "Page ") + u.toLocaleString(a),
      disabled: u < 1 || u > t || n && !!d && u === e,
      "aria-current": !d && e === u ? "page" : void 0,
      onClick: () => i("update:modelValue", u)
    },
    d ? ke("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": !0, style: { transform: ["اول", "First", "قبلی", "Previous"].includes(d) === (a === "fa") ? "rotate(180deg)" : "none" } }, [ke("path", { fill: "none", stroke: "currentColor", "stroke-width": 2, d: ["اول", "First", "آخر", "Last"].includes(d) ? "M12 6l-6 6 6 6 M19 6l-6 6 6 6" : "M15 6l-6 6 6 6" })]) : u.toLocaleString(a)
  ), s = Math.max(1, Math.min(e - 1, t - 2));
  return ke("nav", { class: "ck-pages", "aria-label": l }, [
    n && o(1, a === "fa" ? "اول" : "First"),
    o(e - 1, a === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (u, d) => o(s + d)),
    o(e + 1, a === "fa" ? "بعدی" : "Next"),
    n && o(t, a === "fa" ? "آخر" : "Last")
  ]);
};
ho.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
ho.emits = ["update:modelValue"];
const Bo = Object.freeze({
  edges: !0,
  locale: "fa",
  siblings: 1
}), N0 = {
  __name: "Pagination",
  props: /* @__PURE__ */ ct({
    total: Number,
    edges: { type: Boolean, default: Bo.edges },
    siblings: { type: Number, default: Bo.siblings },
    label: { default: "صفحه‌بندی" },
    locale: { default: Bo.locale }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = yt(e, "modelValue");
    return (n, l) => (f(), J(C(Bb), {
      page: t.value,
      "onUpdate:page": l[0] || (l[0] = (a) => t.value = a),
      total: e.total,
      "items-per-page": 1,
      "aria-label": e.label,
      "show-edges": !1,
      "sibling-count": e.siblings
    }, {
      default: W(() => [
        L(C(Gb), { class: "ck-pages lab-pages" }, {
          default: W(({ items: a }) => [
            e.edges ? (f(), J(C(jb), {
              key: 0,
              "aria-label": "اول"
            }, {
              default: W(() => [...l[1] || (l[1] = [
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
            L(C(e1), { "aria-label": "قبلی" }, {
              default: W(() => [
                L(Ne, { name: "chevron-left" })
              ]),
              _: 1
            }),
            (f(!0), y(Y, null, me(a, (i, o) => (f(), y(Y, { key: o }, [
              i.type === "page" ? (f(), J(C(Yb), {
                key: 0,
                value: i.value,
                "aria-label": "صفحهٔ " + i.value.toLocaleString(e.locale)
              }, {
                default: W(() => [
                  Z(h(i.value.toLocaleString(e.locale)), 1)
                ]),
                _: 2
              }, 1032, ["value", "aria-label"])) : (f(), J(C(Nb), {
                key: 1,
                index: o
              }, {
                default: W(() => [...l[2] || (l[2] = [
                  Z("…", -1)
                ])]),
                _: 1
              }, 8, ["index"]))
            ], 64))), 128)),
            L(C(Zb), { "aria-label": "بعدی" }, {
              default: W(() => [
                L(Ne, { name: "chevron-left" })
              ]),
              _: 1
            }),
            e.edges ? (f(), J(C(Hb), {
              key: 1,
              "aria-label": "آخر"
            }, {
              default: W(() => [...l[3] || (l[3] = [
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
}, L0 = ["role"], F0 = {
  "aria-hidden": "true",
  width: "100",
  height: "76",
  viewBox: "0 0 100 76",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": "2"
}, B0 = ["stroke"], U0 = {
  key: 0,
  d: "M69 40v7m0 5h.1"
}, j0 = {
  key: 1,
  d: "m79 56 10 10"
}, fi = {
  __name: "Empty",
  props: { title: String, error: Boolean },
  setup(e) {
    return (t, n) => (f(), y("div", {
      class: "lab-result",
      role: e.error ? "alert" : "status"
    }, [
      Ce(t.$slots, "icon", {}, () => [
        (f(), y("svg", F0, [
          n[1] || (n[1] = rc('<ellipse cx="49" cy="67" rx="38" ry="4" fill="var(--soft)"></ellipse><g stroke="var(--primary-text)"><path d="M22 20q0-5 5-5h13l6 7h27q5 0 5 5v30H22Z" fill="var(--primary-soft)"></path><rect x="30" y="12" width="37" height="41" rx="4" fill="var(--bg)" transform="rotate(-7 49 32)"></rect><path d="m38 23 19-2m-18 9 12-1" opacity=".6"></path><path d="M16 36q-1-4 4-4h52q4 0 5 4l4 24H25q-4 0-5-4Z" fill="var(--primary-soft)"></path></g><path d="M12 16h8m-4-4v8m62-8 3-4m3 11 5-1" stroke="var(--accent)"></path>', 3)),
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
            e.error ? (f(), y("path", U0)) : (f(), y("path", j0))
          ], 8, B0)
        ]))
      ]),
      g("strong", null, h(e.title), 1),
      Ce(t.$slots, "default")
    ], 8, L0));
  }
}, z0 = ["aria-label", "placeholder", "onKeydown"], H0 = ["aria-label"], W0 = {
  __name: "SearchBox",
  props: /* @__PURE__ */ ct({
    label: { default: "جست‌وجو" },
    clearLabel: String,
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = yt(e, "modelValue"), l = A(n.value), a = A();
    let i;
    xe(n, (d) => {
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
    return Ot(() => clearTimeout(i)), (d, r) => (f(), y("div", {
      class: "ck-search",
      onClick: r[2] || (r[2] = (c) => a.value.focus())
    }, [
      Ce(d.$slots, "default"),
      $e(g("input", {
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
          $t(Fe(o, ["prevent"]), ["enter"]),
          $t(Fe(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, z0), [
        [et, l.value]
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
      ])], 8, H0)) : D("", !0)
    ]));
  }
}, Qa = Object.freeze({
  drawer: !1,
  header: !0,
  close: !0,
  footer: !0
}), K0 = {
  key: 0,
  class: "dialog-head"
}, _0 = { class: "dialog-body" }, G0 = {
  key: 2,
  class: "dialog-actions"
}, xf = {
  __name: "Overlay",
  props: /* @__PURE__ */ ct({
    title: String,
    drawer: { type: Boolean, default: Qa.drawer },
    header: { type: Boolean, default: Qa.header },
    close: { type: Boolean, default: Qa.close },
    footer: { type: Boolean, default: Qa.footer },
    label: { type: String, default: "پنجره" }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = yt(e, "modelValue");
    let n;
    function l() {
      n = document.activeElement;
    }
    function a(i) {
      n != null && n.isConnected && (i.preventDefault(), n.focus());
    }
    return (i, o) => (f(), J(C($h), {
      open: t.value,
      "onUpdate:open": o[0] || (o[0] = (s) => t.value = s)
    }, {
      default: W(() => [
        L(C(ig), null, {
          default: W(() => [
            L(C(ng), { class: "lab-mask" }),
            L(C(Zh), {
              class: at(["lab-dialog", { "lab-drawer": e.drawer }]),
              "aria-describedby": void 0,
              onOpenAutoFocus: l,
              onCloseAutoFocus: a
            }, {
              default: W(() => [
                e.header && (e.title || e.close) ? (f(), y("div", K0, [
                  e.title ? (f(), J(C(gu), { key: 0 }, {
                    default: W(() => [
                      Z(h(e.title), 1)
                    ]),
                    _: 1
                  })) : D("", !0),
                  e.close ? (f(), J(C(Oh), {
                    key: 1,
                    "aria-label": "بستن"
                  }, {
                    default: W(() => [...o[1] || (o[1] = [
                      Z("×", -1)
                    ])]),
                    _: 1
                  })) : D("", !0)
                ])) : D("", !0),
                !e.header || !e.title ? (f(), J(C(gu), {
                  key: 1,
                  class: "dialog-hidden"
                }, {
                  default: W(() => [
                    Z(h(e.label), 1)
                  ]),
                  _: 1
                })) : D("", !0),
                g("div", _0, [
                  Ce(i.$slots, "default")
                ]),
                e.footer && i.$slots.footer ? (f(), y("div", G0, [
                  Ce(i.$slots, "footer")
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
}, J0 = { class: "lab-choice" }, Y0 = { key: 0 }, X0 = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ ct({ kind: String, mixed: Boolean }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = yt(e, "modelValue");
    return (n, l) => (f(), y("label", J0, [
      e.kind === "switch" ? (f(), J(C(a1), Ue({
        key: 0,
        modelValue: t.value,
        "onUpdate:modelValue": l[0] || (l[0] = (a) => t.value = a)
      }, n.$attrs), {
        default: W(() => [
          L(C(o1))
        ]),
        _: 1
      }, 16, ["modelValue"])) : (f(), J(C(kf), Ue({ key: 1 }, n.$attrs, {
        "model-value": e.mixed ? "indeterminate" : t.value,
        "onUpdate:modelValue": l[1] || (l[1] = (a) => t.value = a)
      }), {
        default: W(() => [
          L(C(wf), null, {
            default: W(() => [
              e.mixed ? (f(), y("span", Y0, "−")) : (f(), J(Ne, {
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
      Ce(n.$slots, "default")
    ]));
  }
}), Z0 = Object.freeze({ calendar: "persian" }), _n = 864e5, Q0 = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), ek = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), Dl = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function go(e) {
  const {
    month: t,
    day: n,
    year: l
  } = Object.fromEntries(
    Q0.formatToParts(e * _n).map((a) => [a.type, Number(a.value)])
  );
  return { year: l, month: t, date: n };
}
const bs = (e) => new Date(e * _n).toISOString().slice(0, 10), ei = (e) => Date.parse(e + "T00:00:00Z") / _n;
function Uo() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / _n;
}
function tk(e) {
  const { year: t, month: n, date: l } = go(e);
  return Dl(
    [t, String(n).padStart(2, "0"), String(l).padStart(2, "0")].join(
      "/"
    )
  );
}
function yo(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / _n;
  return n - go(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const Vu = yo(1200), Ru = yo(1600) - 1, jo = (e) => (e % 7 + 12) % 7;
function $f(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function nk(e) {
  const t = $f(e);
  if (!t) return null;
  const [n, l, a] = t;
  if (n < 1200 || n > 1599 || l < 1 || l > 12 || a < 1 || a > 31) return null;
  const i = yo(n, l) + a - 1;
  return go(i).month === l ? i : null;
}
const lk = { months: ek, parts: go, start: yo, display: tk, parse: nk }, Ef = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * _n);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / _n;
  },
  display(e) {
    return Dl(bs(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = $f(e);
    if (!t) return null;
    const [n, l, a] = t;
    if (n < 1e3 || l < 1 || l > 12 || a < 1 || a > 31) return null;
    const i = Date.UTC(n, l - 1, a) / _n;
    return Ef.parts(i).month === l ? i : null;
  }
}, ak = { class: "ck-field" }, ik = ["for"], ok = { class: "ck-date" }, sk = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], rk = ["aria-label", "disabled"], uk = ["id"], dk = ["aria-label"], ck = { class: "between" }, fk = { class: "ck-month" }, vk = ["disabled"], mk = ["value"], pk = ["value", "disabled"], hk = ["value"], gk = ["value"], yk = ["disabled"], bk = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], kk = { class: "ck-actions" }, wk = ["disabled"], Ni = {
  __name: "DatePicker",
  props: /* @__PURE__ */ ct({
    label: { default: "تاریخ" },
    calendar: { default: Z0.calendar },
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
      () => t.calendar === "gregory" ? Ef : lk
    ), l = (I) => n.value.parts(I), a = (I, P) => n.value.start(I, P), i = (I) => n.value.display(I), o = (I) => n.value.parse(I), s = U(() => n.value.months), u = yt(e, "modelValue"), d = Cl(), r = A(), c = A(), v = A(""), m = A(""), p = A(Uo()), b = A(Uo()), w = U(
      () => t.min ? Math.max(Vu, ei(t.min)) : Vu
    ), k = U(
      () => t.max ? Math.min(Ru, ei(t.max)) : Ru
    ), $ = U(() => u.value ? ei(u.value) : null), x = U(() => l(p.value)), S = U(() => a(x.value.year, x.value.month)), B = U(
      () => x.value.month === 12 ? a(x.value.year + 1) : a(x.value.year, x.value.month + 1)
    ), T = U(
      () => Array.from(
        { length: Math.max(0, l(k.value).year - l(w.value).year + 1) },
        (I, P) => l(w.value).year + P
      )
    );
    function N(I) {
      return I >= w.value && I <= k.value;
    }
    function q(I = "") {
      var P;
      m.value = I, (P = c.value) == null || P.setCustomValidity(I);
    }
    function V(I) {
      q(
        I == null ? v.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : N(I) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    xe(
      [u, c, n],
      ([I]) => {
        const P = I ? ei(I) : null;
        v.value = P === null ? "" : Number.isFinite(P) ? i(P) : I, I ? V(P) : q();
      },
      { immediate: !0 }
    ), xe([w, k], () => V(o(v.value)));
    function K() {
      const I = o(v.value);
      V(I), m.value || (u.value = I === null ? "" : bs(I), I !== null && (v.value = i(I)));
    }
    function te(I) {
      N(I) && (u.value = bs(I), v.value = i(I), q(), r.value.close());
    }
    function Q() {
      v.value = "", u.value = "", q(), r.value.close(), c.value.focus();
    }
    function ie(I, P = !0) {
      p.value = Math.max(w.value, Math.min(k.value, I)), P && st(() => {
        var E;
        return (E = r.value.querySelector('[tabindex="0"]')) == null ? void 0 : E.focus();
      });
    }
    function X() {
      b.value = Uo(), r.value.showModal(), ie(Number.isFinite($.value) ? $.value : b.value);
    }
    function G(I, P, E = !1) {
      const O = P === 12 ? a(I + 1) : a(I, P + 1);
      ie(Math.min(a(I, P) + x.value.date - 1, O - 1), E);
    }
    function ae(I, P = !1) {
      const { year: E, month: O } = l(I > 0 ? B.value : S.value - 1);
      G(E, O, P);
    }
    function j(I) {
      const P = p.value, E = getComputedStyle(r.value).direction === "rtl", O = {
        ArrowLeft: E ? 1 : -1,
        ArrowRight: E ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -jo(P),
        End: 6 - jo(P)
      }[I.key];
      if (O !== void 0) ie(P + O);
      else if (["PageUp", "PageDown"].includes(I.key)) {
        const ne = I.key === "PageUp" ? -1 : 1;
        I.shiftKey ? G(x.value.year + ne, x.value.month, !0) : ae(ne, !0);
      } else return;
      I.preventDefault();
    }
    return (I, P) => (f(), y("div", ak, [
      g("label", { for: C(d) }, h(e.label), 9, ik),
      g("div", ok, [
        $e(g("input", {
          ref_key: "input",
          ref: c,
          id: C(d),
          "onUpdate:modelValue": P[0] || (P[0] = (E) => v.value = E),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!m.value,
          "aria-describedby": C(d) + "hint",
          onInput: P[1] || (P[1] = (E) => q()),
          onInvalid: P[2] || (P[2] = (E) => V(o(v.value))),
          onBlur: K,
          onKeydown: [
            $t(Fe(K, ["prevent"]), ["enter"]),
            $t(Fe(X, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, sk), [
          [et, v.value]
        ]),
        g("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || w.value > k.value,
          onClick: X
        }, [...P[10] || (P[10] = [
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
        ])], 8, rk)
      ]),
      g("small", {
        id: C(d) + "hint",
        "aria-live": "polite",
        class: at({ "ck-error": m.value })
      }, h(m.value || "سال / ماه / روز"), 11, uk),
      g("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: r,
        "aria-label": "انتخاب " + e.label,
        onClick: P[9] || (P[9] = Fe((E) => r.value.close(), ["self"]))
      }, [
        g("div", null, [
          g("div", ck, [
            g("strong", null, h(e.label), 1),
            g("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: P[3] || (P[3] = (E) => r.value.close())
            }, " × ")
          ]),
          g("div", fk, [
            g("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: S.value <= w.value,
              onClick: P[4] || (P[4] = (E) => ae(-1))
            }, " ‹ ", 8, vk),
            L(rt, null, {
              default: W(() => [
                g("select", {
                  "aria-label": "ماه",
                  value: x.value.month,
                  onChange: P[5] || (P[5] = (E) => G(x.value.year, +E.target.value))
                }, [
                  (f(!0), y(Y, null, me(s.value, (E, O) => (f(), y("option", {
                    key: E,
                    value: O + 1,
                    disabled: O + 1 < (x.value.year === l(w.value).year ? l(w.value).month : 1) || O + 1 > (x.value.year === l(k.value).year ? l(k.value).month : 12)
                  }, h(E), 9, pk))), 128))
                ], 40, mk)
              ]),
              _: 1
            }),
            L(rt, null, {
              default: W(() => [
                g("select", {
                  "aria-label": "سال",
                  value: x.value.year,
                  onChange: P[6] || (P[6] = (E) => G(+E.target.value, x.value.month))
                }, [
                  (f(!0), y(Y, null, me(T.value, (E) => (f(), y("option", {
                    key: E,
                    value: E
                  }, h(C(Dl)(E)), 9, gk))), 128))
                ], 40, hk)
              ]),
              _: 1
            }),
            g("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: B.value > k.value,
              onClick: P[7] || (P[7] = (E) => ae(1))
            }, " › ", 8, yk)
          ]),
          g("div", {
            class: "ck-grid",
            onKeydown: j
          }, [
            (f(), y(Y, null, me(["ش", "ی", "د", "س", "چ", "پ", "ج"], (E) => g("small", { key: E }, h(E), 1)), 64)),
            (f(!0), y(Y, null, me(C(jo)(S.value), (E) => (f(), y("span", {
              key: "pad" + E
            }))), 128)),
            (f(!0), y(Y, null, me(B.value - S.value, (E) => (f(), y("button", {
              type: "button",
              key: E,
              "aria-label": C(Dl)(E) + " " + s.value[x.value.month - 1] + " " + C(Dl)(x.value.year),
              tabindex: S.value + E - 1 === p.value ? 0 : -1,
              disabled: !N(S.value + E - 1),
              "aria-current": S.value + E - 1 === b.value ? "date" : void 0,
              "aria-pressed": S.value + E - 1 === $.value,
              onClick: (O) => te(S.value + E - 1)
            }, h(C(Dl)(E)), 9, bk))), 128))
          ], 32),
          g("div", kk, [
            g("button", {
              type: "button",
              disabled: !N(b.value),
              onClick: P[8] || (P[8] = (E) => te(b.value))
            }, " امروز", 8, wk),
            e.required ? D("", !0) : (f(), y("button", {
              key: 0,
              type: "button",
              onClick: Q
            }, " پاک کردن "))
          ])
        ])
      ], 8, dk)
    ]));
  }
}, Ck = { key: 0 }, Sk = { key: 1 }, xk = { class: "row" }, $k = {
  __name: "TableFilters",
  props: /* @__PURE__ */ ct({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ct(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = yt(e, "modelValue"), a = t, i = A({});
    xe(l, (s) => {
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
    return (s, u) => (f(), J(xf, {
      modelValue: l.value,
      "onUpdate:modelValue": u[1] || (u[1] = (d) => l.value = d),
      drawer: "",
      title: "فیلتر ستون‌ها"
    }, {
      default: W(() => [
        l.value ? (f(), y("form", {
          key: 0,
          class: "lab-filter",
          onSubmit: Fe(o, ["prevent"])
        }, [
          (f(!0), y(Y, null, me(e.columns, (d) => (f(), y(Y, {
            key: d.key
          }, [
            d.options ? (f(), y("div", Ck, [
              L(Mi, {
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
            ])) : d.type === "date" || d.type === "number" ? (f(), y("fieldset", Sk, [
              g("legend", null, h(d.label), 1),
              d.type === "date" ? (f(), y(Y, { key: 0 }, [
                L(Ni, {
                  label: "از تاریخ",
                  modelValue: i.value[d.key].min,
                  "onUpdate:modelValue": (r) => i.value[d.key].min = r
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                L(Ni, {
                  label: "تا تاریخ",
                  min: i.value[d.key].min,
                  modelValue: i.value[d.key].max,
                  "onUpdate:modelValue": (r) => i.value[d.key].max = r
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (f(), y(Y, { key: 1 }, [
                L(hl, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: i.value[d.key].min,
                  "onUpdate:modelValue": (r) => i.value[d.key].min = r
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                L(hl, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: i.value[d.key].min,
                  modelValue: i.value[d.key].max,
                  "onUpdate:modelValue": (r) => i.value[d.key].max = r
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (f(), J(hl, {
              key: 2,
              label: d.label,
              modelValue: i.value[d.key],
              "onUpdate:modelValue": (r) => i.value[d.key] = r
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          g("div", xk, [
            L(ot, { type: "submit" }, {
              default: W(() => [...u[2] || (u[2] = [
                Z("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            L(ot, {
              variant: "ghost",
              onClick: u[0] || (u[0] = (d) => {
                a("apply", {}), l.value = !1;
              })
            }, {
              default: W(() => [...u[3] || (u[3] = [
                Z("پاک کردن همه", -1)
              ])]),
              _: 1
            })
          ])
        ], 32)) : D("", !0)
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}, Ek = ["data-view", "data-density"], Ok = { class: "dt-head" }, Ik = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, Ak = ["title", "aria-label", "aria-pressed", "onClick"], Pk = {
  key: 0,
  class: "dt-tools dt-primary"
}, Tk = { key: 0 }, Vk = ["aria-expanded"], Rk = { class: "lab-layout" }, qk = { key: 0 }, Mk = { key: 1 }, Dk = { key: 1 }, Nk = ["disabled", "aria-pressed", "onClick"], Lk = ["disabled", "aria-label", "onClick"], Fk = ["disabled", "aria-label", "onClick"], Bk = { key: 3 }, Uk = { class: "layout-actions" }, jk = {
  key: 3,
  class: "dt-tools"
}, zk = ["onClick"], Hk = {
  key: 4,
  class: "dt-tools dt-selection"
}, Wk = {
  key: 5,
  class: "dt-cardtools"
}, Kk = { key: 0 }, _k = ["disabled", "checked", "indeterminate"], Gk = ["value"], Jk = ["onClick"], Yk = {
  key: 6,
  class: "dt-records"
}, Xk = ["onClick"], Zk = { class: "dt-record-top" }, Qk = ["type", "name", "aria-label", "checked", "onChange"], ew = { class: "dt-record-title" }, tw = ["aria-expanded", "onClick"], nw = {
  key: 1,
  class: "dt-description"
}, lw = ["aria-label", "aria-busy"], aw = ["aria-label"], iw = {
  key: 0,
  style: { width: "48px" }
}, ow = {
  key: 1,
  style: { width: "48px" }
}, sw = {
  key: 0,
  scope: "col"
}, rw = ["disabled", "checked", "indeterminate"], uw = {
  key: 1,
  class: "ck-hidden"
}, dw = {
  key: 1,
  scope: "col"
}, cw = ["aria-sort"], fw = ["onClick", "title"], vw = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], mw = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, pw = { key: 0 }, hw = ["onClick"], gw = { key: 0 }, yw = ["type", "name", "aria-label", "checked", "onChange"], bw = { key: 1 }, kw = ["aria-label", "aria-expanded", "onClick"], ww = {
  key: 2,
  class: "dt-actions"
}, Cw = { class: "record-actions" }, Sw = { key: 0 }, xw = ["colspan"], $w = { class: "dt-message" }, Ew = {
  key: 9,
  class: "dt-message"
}, Ow = {
  key: 10,
  class: "dt-message"
}, Iw = {
  key: 11,
  class: "dt-foot"
}, Aw = {
  key: 0,
  class: "page-size"
}, Pw = ["value"], Tw = { "aria-live": "polite" }, Ol = {
  __name: "DataTable",
  props: /* @__PURE__ */ ct({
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
  emits: /* @__PURE__ */ ct(["open", "retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const n = zv(), l = e, a = t;
    function i(M, H) {
      var F;
      !M.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((F = window.getSelection()) != null && F.toString()) && a("open", H);
    }
    const o = yt(e, "selected"), s = U(() => ({
      ...P0,
      ...l.features
    })), u = A(!1), d = Cl(), r = A(1), c = A(l.sizes[0]), v = A(""), m = A({}), p = A([]), b = A(/* @__PURE__ */ new Set()), w = A(!1), k = A(!1), $ = At({ rows: [], total: 0 }), x = A(!1), S = A(!1), B = A(0), T = U(() => l.loading || x.value), N = U(
      () => l.error || (S.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), q = (M) => M.toLocaleString(l.locale), V = (M) => M[l.rowKey], K = U(
      () => l.columns.filter((M) => M.filterable !== !1)
    ), te = U((M) => {
      const H = {
        locale: l.locale,
        search: s.value.search ? v.value : "",
        sort: s.value.sort ? p.value : [],
        filters: s.value.filters ? { ...m.value } : {}
      };
      return M && M.search === H.search && M.locale === H.locale && JSON.stringify(M.sort) === JSON.stringify(H.sort) && JSON.stringify(M.filters) === JSON.stringify(H.filters) ? M : H;
    }), Q = U(() => [...l.sizes].sort((M, H) => M - H)), ie = U(() => s.value.pagination ? c.value : 0);
    xe(
      [te, ie],
      () => {
        r.value = 1, b.value.clear();
      },
      { flush: "sync" }
    ), xe(
      () => l.sizes,
      (M) => {
        M.includes(c.value) || (c.value = M[0]);
      }
    ), xe(
      () => s.value.selection,
      () => o.value = []
    ), xe(
      () => s.value.multiSort,
      (M) => {
        M || (p.value = p.value.slice(0, 1));
      }
    );
    const X = U(
      () => l.loadPage ? $.value.rows : R0(l.rows, l.columns, te.value)
    ), G = U(
      () => l.loadPage ? $.value.total : X.value.length
    ), ae = U(
      () => ie.value ? Math.max(1, Math.ceil(G.value / ie.value)) : 1
    );
    xe([r], () => b.value.clear()), xe(ae, (M) => {
      r.value > M && (r.value = M);
    });
    const j = U(
      () => l.loadPage ? X.value : q0(X.value, r.value, ie.value)
    );
    xe(j, (M) => a("visible", M), { immediate: !0 }), xe(
      [() => l.loadPage, te, r, ie, B],
      async ([M, H, F, oe], Je, ft) => {
        if (x.value = !1, S.value = !1, !M) return;
        const Ke = new AbortController();
        ft(() => Ke.abort()), x.value = !0;
        try {
          const je = await M(
            {
              ...H,
              sort: JSON.parse(JSON.stringify(H.sort)),
              filters: JSON.parse(JSON.stringify(H.filters)),
              page: F,
              size: oe
            },
            Ke.signal
          );
          if (Ke.signal.aborted) return;
          if (!Array.isArray(je.rows) || !Number.isSafeInteger(je.total) || je.total < 0)
            throw Error("Invalid page");
          $.value = je, a("loaded", je.total);
        } catch (je) {
          Ke.signal.aborted || (S.value = !0, a("load-error", je));
        } finally {
          Ke.signal.aborted || (x.value = !1);
        }
      },
      { immediate: !0 }
    );
    function I() {
      B.value++, a("retry");
    }
    const P = U(() => new Set(o.value)), E = U(
      () => j.value.filter((M) => P.value.has(V(M))).length
    );
    function O(M) {
      const H = new Set(o.value);
      for (const F of j.value)
        M ? H.add(V(F)) : H.delete(V(F));
      o.value = [...H];
    }
    function ne(M, H) {
      const F = V(M);
      o.value = s.value.selection === "single" ? [F] : H ? [...o.value, F] : o.value.filter((oe) => oe !== F);
    }
    function Be(M) {
      b.value.has(M) ? b.value.delete(M) : b.value.add(M);
    }
    const De = U(
      () => l.storageKey && s.value.persist ? "ck:table:1:" + l.storageKey : null
    ), Se = A(!0);
    function Ge() {
      try {
        return De.value ? JSON.parse(localStorage.getItem(De.value)) : null;
      } catch {
        return Se.value = !1, null;
      }
    }
    const Ee = Ge();
    l.sizes.includes(Ee == null ? void 0 : Ee.size) && (c.value = Ee.size);
    const Ie = A(Za(l.columns, Ee));
    xe(De, () => {
      Se.value = !0;
      const M = Ge();
      Ie.value = Za(l.columns, M), c.value = l.sizes.includes(M == null ? void 0 : M.size) ? M.size : l.sizes[0];
    }), xe(
      () => l.columns,
      (M) => Ie.value = Za(M, Ie.value)
    );
    const he = A(!1);
    xe(
      [Ie, c, he],
      ([M, H, F]) => {
        if (De.value && !F)
          try {
            localStorage.setItem(De.value, JSON.stringify({ ...M, size: H })), Se.value = !0;
          } catch {
            Se.value = !1;
          }
      },
      { deep: !0 }
    );
    const ue = U(
      () => ["density", "hide", "reorder", "pin"].some((M) => s.value[M])
    ), ve = U(() => new Map(l.columns.map((M) => [M.key, M]))), R = U(() => s.value.pin ? Ie.value.pin : null), z = U(() => (s.value.reorder ? Ie.value.order : [...ve.value.keys()]).filter((H) => !s.value.hide || !Ie.value.hidden.includes(H)).map((H) => ve.value.get(H)).sort((H, F) => +(F.key === R.value) - +(H.key === R.value))), ee = U(() => z.value.map((M) => M.key)), ce = U(() => s.value.csv || s.value.sort && s.value.multiSort && !n.sortTools), se = U(
      () => +!!s.value.selection + +!!s.value.details + +!!s.value.actions
    ), re = U(() => {
      const M = s.value.reorder ? Ie.value.order : [...ve.value.keys()];
      return R.value ? [R.value, ...M.filter((H) => H !== R.value)] : M;
    });
    function be(M, H) {
      const F = [...re.value];
      !F[M + H] || F[M] === R.value || F[M + H] === R.value || (F.splice(M + H, 0, ...F.splice(M, 1)), Ie.value.order = F);
    }
    function ye(M) {
      M.some((H) => ve.value.has(H)) && (Ie.value.hidden = Ie.value.order.filter((H) => !M.includes(H)), Ie.value.hidden.includes(R.value) && (Ie.value.pin = null));
    }
    function ge() {
      Ie.value = Za(l.columns), c.value = l.sizes[0];
    }
    function de(M) {
      return s.value.resize ? Ie.value.widths[M.key] : M.width || 150;
    }
    function Ae(M, H) {
      Ie.value.widths[M.key] = Math.max(100, Math.min(600, H));
    }
    function we(M) {
      return getComputedStyle(M).direction === "rtl";
    }
    function Re(M, H) {
      const F = M.currentTarget, oe = we(F) ? -1 : 1, Je = de(H), ft = M.clientX;
      F.setPointerCapture(M.pointerId), he.value = !0, F.onpointermove = (Ke) => Ae(H, Je + oe * (Ke.clientX - ft)), F.onlostpointercapture = () => {
        F.onpointermove = null, he.value = !1;
      };
    }
    function Oe(M) {
      return te.value.sort.find((H) => H.key === M.key);
    }
    function le() {
      p.value = [];
    }
    function pe(M, H) {
      p.value = M0(
        p.value,
        M.key,
        s.value.multiSort && (H.shiftKey || u.value)
      );
    }
    function fe() {
      const M = D0(
        l.loadPage ? j.value : X.value,
        z.value.filter((F) => F.exportable !== !1)
      ), H = document.createElement("a");
      H.href = URL.createObjectURL(
        new Blob([M], { type: "text/csv;charset=utf-8" })
      ), H.download = l.title + ".csv", H.click(), setTimeout(() => URL.revokeObjectURL(H.href), 1e3);
    }
    const Te = A(), qe = A(!1), He = A(""), Ye = A(!1), dt = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, pt = U(
      () => l.views.includes(He.value) ? He.value : qe.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let Le;
    Ze(() => {
      l.views.length > 1 && (Le = new ResizeObserver(
        ([M]) => qe.value = M.contentRect.width < 580
      ), Le.observe(Te.value));
    }), Ot(() => Le == null ? void 0 : Le.disconnect());
    const kt = U(() => l.imageKey && s.value.images !== !1), _ = A("");
    return (M, H) => (f(), y("section", {
      ref_key: "host",
      ref: Te,
      class: at(["dt", { "dt-more": Ye.value }]),
      "data-view": pt.value,
      "data-density": s.value.density ? Ie.value.density : "normal"
    }, [
      g("div", Ok, [
        g("h2", null, [
          Z(h(e.title) + " ", 1),
          g("small", null, h(q(G.value)), 1)
        ]),
        e.views.length > 1 ? (f(), y("div", Ik, [
          (f(!0), y(Y, null, me(e.views, (F) => (f(), y("button", {
            type: "button",
            key: F,
            title: dt[F][0],
            "aria-label": dt[F][0],
            "aria-pressed": pt.value === F,
            onClick: (oe) => He.value = F
          }, [
            L(Ne, {
              name: dt[F][1],
              size: 17
            }, null, 8, ["name"]),
            g("span", null, h(dt[F][0]), 1)
          ], 8, Ak))), 128))
        ])) : D("", !0),
        s.value.sort && s.value.multiSort && pt.value === "table" ? Ce(M.$slots, "sortTools", {
          key: 1,
          clear: le,
          orders: te.value.sort
        }) : D("", !0),
        Ce(M.$slots, "toolbar")
      ]),
      s.value.search || s.value.filters || ue.value || s.value.csv || s.value.multiSort && s.value.sort ? (f(), y("div", Pk, [
        s.value.search ? (f(), J(W0, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: v.value,
          "onUpdate:modelValue": H[0] || (H[0] = (F) => v.value = F),
          label: "جست‌وجو در " + e.title
        }, {
          default: W(() => [
            L(Ne, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["clear-label", "delay", "modelValue", "label"])) : D("", !0),
        s.value.filters ? (f(), J(ot, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": k.value,
          onClick: H[1] || (H[1] = (F) => {
            k.value = !k.value, w.value = !1, Ye.value = !1;
          })
        }, {
          default: W(() => [
            L(Ne, {
              name: "funnel",
              size: 16
            }),
            H[19] || (H[19] = Z("فیلتر ", -1)),
            Object.keys(m.value).length ? (f(), y("span", Tk, h(q(Object.keys(m.value).length)), 1)) : D("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : D("", !0),
        ce.value ? (f(), y("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": Ye.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: H[2] || (H[2] = (F) => {
            Ye.value = !Ye.value, w.value = !1, k.value = !1;
          })
        }, [
          L(Ne, { name: "ellipsis" })
        ], 8, Vk)) : D("", !0),
        s.value.sort && s.value.multiSort && !M.$slots.sortTools ? $e((f(), J(ot, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": u.value,
          size: "sm",
          variant: u.value ? "soft" : "outline",
          onClick: H[3] || (H[3] = (F) => u.value = !u.value)
        }, {
          default: W(() => [
            L(Ne, {
              name: "list-filter",
              size: 16
            }),
            H[20] || (H[20] = Z("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [Mt, Ye.value]
        ]) : D("", !0),
        ue.value ? $e((f(), J(ot, {
          key: 4,
          class: at({ "dt-extra": ce.value }),
          size: "sm",
          variant: "outline",
          "aria-expanded": w.value,
          onClick: H[4] || (H[4] = (F) => {
            w.value = !w.value, k.value = !1;
          })
        }, {
          default: W(() => [
            L(Ne, {
              name: "sliders-horizontal",
              size: 16
            }),
            H[21] || (H[21] = Z("نمایش", -1))
          ]),
          _: 1
        }, 8, ["class", "aria-expanded"])), [
          [Mt, Ye.value || !ce.value]
        ]) : D("", !0),
        s.value.csv ? $e((f(), J(ot, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: T.value || !!N.value || !j.value.length,
          onClick: fe
        }, {
          default: W(() => [
            L(Ne, {
              name: "download",
              size: 16
            }),
            Z(h(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [Mt, Ye.value]
        ]) : D("", !0)
      ])) : D("", !0),
      s.value.filters ? (f(), J($k, {
        key: 1,
        modelValue: k.value,
        "onUpdate:modelValue": H[5] || (H[5] = (F) => k.value = F),
        columns: K.value,
        filters: m.value,
        onApply: H[6] || (H[6] = (F) => m.value = F)
      }, null, 8, ["modelValue", "columns", "filters"])) : D("", !0),
      w.value ? Ce(M.$slots, "displaySettings", {
        key: 2,
        pinned: R.value,
        ordered: re.value,
        shown: ee.value,
        choose: ye,
        prefs: Ie.value,
        features: s.value,
        move: be,
        reset: ge,
        saved: Se.value,
        close: () => w.value = !1
      }, () => [
        L(xf, {
          drawer: "",
          title: "تنظیمات نمایش",
          "model-value": !0,
          "onUpdate:modelValue": H[9] || (H[9] = (F) => w.value = !1)
        }, {
          default: W(() => [
            g("div", Rk, [
              s.value.density ? (f(), y("label", qk, [
                H[23] || (H[23] = Z("تراکم ردیف‌ها ", -1)),
                L(rt, null, {
                  default: W(() => [
                    $e(g("select", {
                      "aria-label": "تراکم ردیف‌ها",
                      "onUpdate:modelValue": H[7] || (H[7] = (F) => Ie.value.density = F)
                    }, [...H[22] || (H[22] = [
                      g("option", { value: "compact" }, "فشرده", -1),
                      g("option", { value: "normal" }, "معمولی", -1),
                      g("option", { value: "comfortable" }, "باز", -1)
                    ])], 512), [
                      [mt, Ie.value.density]
                    ])
                  ]),
                  _: 1
                })
              ])) : D("", !0),
              s.value.hide || s.value.reorder || s.value.pin ? (f(), y("strong", Mk, "چیدمان ستون‌ها")) : D("", !0),
              s.value.hide || s.value.reorder || s.value.pin ? (f(), J(Qm, {
                key: 2,
                tag: "div",
                name: "position",
                class: "lab-positions"
              }, {
                default: W(() => [
                  (f(!0), y(Y, null, me(re.value, (F, oe) => (f(), y("div", {
                    key: F,
                    class: "lab-position"
                  }, [
                    s.value.hide ? (f(), J(X0, {
                      key: 0,
                      "model-value": ee.value.includes(F),
                      disabled: ee.value.length === 1 && ee.value.includes(F),
                      "onUpdate:modelValue": (Je) => ye(Je ? [...ee.value, F] : ee.value.filter((ft) => ft !== F))
                    }, {
                      default: W(() => [
                        Z(h(ve.value.get(F).label), 1)
                      ]),
                      _: 2
                    }, 1032, ["model-value", "disabled", "onUpdate:modelValue"])) : (f(), y("span", Dk, h(ve.value.get(F).label), 1)),
                    s.value.pin ? (f(), y("button", {
                      key: 2,
                      disabled: s.value.hide && Ie.value.hidden.includes(F),
                      "aria-pressed": Ie.value.pin === F,
                      onClick: (Je) => Ie.value.pin = Ie.value.pin === F ? null : F
                    }, h(Ie.value.pin === F ? "آزاد کردن" : "ثابت"), 9, Nk)) : D("", !0),
                    s.value.reorder ? (f(), y(Y, { key: 3 }, [
                      g("button", {
                        disabled: !oe || re.value[oe - 1] === R.value,
                        "aria-label": "بالا بردن " + ve.value.get(F).label,
                        onClick: (Je) => be(oe, -1)
                      }, "↑", 8, Lk),
                      g("button", {
                        disabled: F === R.value || oe === re.value.length - 1,
                        "aria-label": "پایین بردن " + ve.value.get(F).label,
                        onClick: (Je) => be(oe, 1)
                      }, "↓", 8, Fk)
                    ], 64)) : D("", !0)
                  ]))), 128))
                ]),
                _: 1
              })) : D("", !0),
              Se.value ? D("", !0) : (f(), y("p", Bk, "ذخیرهٔ محلی در دسترس نیست.")),
              g("div", Uk, [
                L(ot, {
                  variant: "ghost",
                  onClick: ge
                }, {
                  default: W(() => [...H[24] || (H[24] = [
                    Z("بازنشانی نمایش", -1)
                  ])]),
                  _: 1
                }),
                L(ot, {
                  onClick: H[8] || (H[8] = (F) => w.value = !1)
                }, {
                  default: W(() => [...H[25] || (H[25] = [
                    Z("پایان", -1)
                  ])]),
                  _: 1
                })
              ])
            ])
          ]),
          _: 1
        })
      ]) : D("", !0),
      Object.keys(te.value.filters).length ? (f(), y("div", jk, [
        (f(!0), y(Y, null, me(Object.keys(te.value.filters), (F) => {
          var oe;
          return f(), y("button", {
            type: "button",
            class: "pill",
            key: F,
            onClick: (Je) => delete m.value[F]
          }, h((oe = ve.value.get(F)) == null ? void 0 : oe.label) + " × ", 9, zk);
        }), 128))
      ])) : D("", !0),
      o.value.length && s.value.selection ? (f(), y("div", Hk, [
        g("strong", null, h(q(o.value.length)) + " انتخاب", 1),
        s.value.bulk && !T.value && !N.value ? Ce(M.$slots, "bulk", {
          key: 0,
          ids: o.value
        }) : D("", !0),
        g("button", {
          type: "button",
          onClick: H[10] || (H[10] = (F) => o.value = [])
        }, "لغو انتخاب")
      ])) : D("", !0),
      pt.value !== "table" ? (f(), y("div", Wk, [
        s.value.selection === "multiple" ? (f(), y("label", Kk, [
          g("input", {
            type: "checkbox",
            disabled: T.value || !!N.value || !j.value.length,
            checked: !!j.value.length && E.value === j.value.length,
            indeterminate: E.value > 0 && E.value < j.value.length,
            onChange: H[11] || (H[11] = (F) => O(F.target.checked))
          }, null, 40, _k),
          H[26] || (H[26] = Z(" انتخاب صفحه", -1))
        ])) : D("", !0),
        s.value.sort ? (f(), J(rt, { key: 1 }, {
          default: W(() => [
            $e(g("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": H[12] || (H[12] = (F) => _.value = F),
              onChange: H[13] || (H[13] = (F) => {
                _.value ? pe(ve.value.get(_.value), F) : p.value = [], _.value = "";
              })
            }, [
              H[27] || (H[27] = g("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (f(!0), y(Y, null, me(z.value.filter((F) => F.sortable !== !1), (F) => (f(), y("option", {
                key: F.key,
                value: F.key
              }, h(F.label) + " " + h(Oe(F) ? Oe(F).desc ? "↓" : "↑" : ""), 9, Gk))), 128))
            ], 544), [
              [mt, _.value]
            ])
          ]),
          _: 1
        })) : D("", !0),
        (f(!0), y(Y, null, me(te.value.sort, (F) => (f(), y("button", {
          key: F.key,
          type: "button",
          class: "pill",
          onClick: (oe) => pe(ve.value.get(F.key), oe)
        }, h(ve.value.get(F.key).label) + " " + h(F.desc ? "↓" : "↑"), 9, Jk))), 128)),
        te.value.sort.length ? (f(), y("button", {
          key: 2,
          type: "button",
          onClick: H[14] || (H[14] = (F) => p.value = [])
        }, " پاک کردن ترتیب ")) : D("", !0)
      ])) : D("", !0),
      pt.value !== "table" && !T.value && !N.value && j.value.length ? (f(), y("div", Yk, [
        (f(!0), y(Y, null, me(j.value, (F) => (f(), y("article", {
          onClick: (oe) => i(oe, F),
          key: V(F),
          class: at({ "dt-chosen": P.value.has(V(F)) })
        }, [
          g("div", Zk, [
            s.value.selection ? (f(), y("input", {
              key: 0,
              type: s.value.selection === "single" ? "radio" : "checkbox",
              name: C(d),
              "aria-label": "انتخاب " + V(F),
              checked: P.value.has(V(F)),
              onChange: (oe) => ne(F, oe.target.checked)
            }, null, 40, Qk)) : D("", !0),
            kt.value ? (f(), J(Tu, {
              key: 1,
              src: F[e.imageKey],
              alt: F[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : D("", !0),
            g("div", ew, [
              Ce(M.$slots, "heading", { row: F }, () => [
                g("bdi", null, h(F[z.value[0].key]), 1)
              ])
            ]),
            s.value.actions ? Ce(M.$slots, "actions", {
              key: 2,
              row: F
            }) : D("", !0)
          ]),
          g("dl", null, [
            (f(!0), y(Y, null, me(z.value.slice(1), (oe) => (f(), y("div", {
              key: oe.key
            }, [
              g("dt", null, h(oe.label), 1),
              g("dd", null, [
                Ce(M.$slots, "cell-" + oe.key, {
                  row: F,
                  value: F[oe.key]
                }, () => [
                  g("bdi", null, h(oe.format ? oe.format(F[oe.key]) : F[oe.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          s.value.details ? (f(), y("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": b.value.has(V(F)),
            onClick: (oe) => Be(V(F))
          }, [
            Z(h(b.value.has(V(F)) ? "بستن جزئیات" : "جزئیات"), 1),
            L(Ne, {
              name: "chevron-down",
              size: 15
            })
          ], 8, tw)) : D("", !0),
          s.value.details && b.value.has(V(F)) ? (f(), y("div", nw, [
            Ce(M.$slots, "details", { row: F })
          ])) : D("", !0)
        ], 10, Xk))), 128))
      ])) : D("", !0),
      pt.value === "table" ? (f(), y("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": T.value
      }, [
        g("table", {
          "aria-label": e.title,
          class: at({ "dt-sticky": s.value.sticky }),
          style: sn({
            width: z.value.reduce((F, oe) => F + de(oe), se.value * 48 + (s.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          g("colgroup", null, [
            s.value.selection ? (f(), y("col", iw)) : D("", !0),
            s.value.details ? (f(), y("col", ow)) : D("", !0),
            (f(!0), y(Y, null, me(z.value, (F) => (f(), y("col", {
              key: F.key,
              style: sn({ width: de(F) + "px" })
            }, null, 4))), 128)),
            s.value.actions ? (f(), y("col", {
              key: 2,
              style: sn({ width: e.actionWidth + "px" })
            }, null, 4)) : D("", !0)
          ]),
          g("thead", null, [
            g("tr", null, [
              s.value.selection ? (f(), y("th", sw, [
                s.value.selection === "multiple" ? (f(), y("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: T.value || !!N.value || !j.value.length,
                  checked: !!j.value.length && E.value === j.value.length,
                  indeterminate: E.value > 0 && E.value < j.value.length,
                  onChange: H[15] || (H[15] = (F) => O(F.target.checked))
                }, null, 40, rw)) : (f(), y("span", uw, "انتخاب"))
              ])) : D("", !0),
              s.value.details ? (f(), y("th", dw, [...H[28] || (H[28] = [
                g("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : D("", !0),
              (f(!0), y(Y, null, me(z.value, (F) => {
                var oe;
                return f(), y("th", {
                  key: F.key,
                  scope: "col",
                  class: at({ "dt-pin": R.value === F.key }),
                  "aria-sort": Oe(F) && ((oe = te.value.sort[0]) == null ? void 0 : oe.key) === F.key ? Oe(F).desc ? "descending" : "ascending" : void 0
                }, [
                  s.value.sort && F.sortable !== !1 ? (f(), y("button", {
                    key: 0,
                    type: "button",
                    onClick: (Je) => pe(F, Je),
                    title: s.value.multiSort ? "با Shift چند ستون را مرتب کنید" : F.label
                  }, [
                    Ce(M.$slots, "sortLabel", {
                      column: F,
                      order: Oe(F),
                      rank: te.value.sort.indexOf(Oe(F)) + 1,
                      multi: u.value && s.value.multiSort
                    }, () => [
                      Z(h(F.label) + " ", 1),
                      g("span", null, h(Oe(F) ? Oe(F).desc ? "↓" : "↑" : "") + h(Oe(F) && p.value.length > 1 ? q(p.value.indexOf(Oe(F)) + 1) : ""), 1)
                    ])
                  ], 8, fw)) : (f(), y(Y, { key: 1 }, [
                    Z(h(F.label), 1)
                  ], 64)),
                  s.value.resize && F.resizable !== !1 ? (f(), y("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + F.label,
                    "aria-valuenow": de(F),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Fe((Je) => Re(Je, F), ["prevent"]),
                    onKeydown: [
                      $t(Fe((Je) => Ae(F, de(F) + (we(Je.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      $t(Fe((Je) => Ae(F, de(F) + (we(Je.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, vw)) : D("", !0)
                ], 10, cw);
              }), 128)),
              s.value.actions ? (f(), y("th", mw, [
                g("span", null, h(e.locale === "en" ? "Actions" : "عملیات"), 1)
              ])) : D("", !0)
            ])
          ]),
          !T.value && !N.value ? (f(), y("tbody", pw, [
            (f(!0), y(Y, null, me(j.value, (F) => (f(), y(Y, {
              key: V(F)
            }, [
              g("tr", {
                onClick: (oe) => i(oe, F),
                class: at({ "dt-chosen": P.value.has(V(F)) })
              }, [
                s.value.selection ? (f(), y("td", gw, [
                  g("input", {
                    type: s.value.selection === "single" ? "radio" : "checkbox",
                    name: C(d),
                    "aria-label": "انتخاب " + V(F),
                    checked: P.value.has(V(F)),
                    onChange: (oe) => ne(F, oe.target.checked)
                  }, null, 40, yw)
                ])) : D("", !0),
                s.value.details ? (f(), y("td", bw, [
                  g("button", {
                    type: "button",
                    "aria-label": "جزئیات " + V(F),
                    "aria-expanded": b.value.has(V(F)),
                    onClick: (oe) => Be(V(F))
                  }, [
                    L(Ne, {
                      name: b.value.has(V(F)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, kw)
                ])) : D("", !0),
                (f(!0), y(Y, null, me(z.value, (oe) => (f(), y("td", {
                  key: oe.key,
                  class: at({ "dt-pin": R.value === oe.key })
                }, [
                  kt.value && oe.key === z.value[0].key ? (f(), J(Tu, {
                    key: 0,
                    src: F[e.imageKey],
                    alt: F[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : D("", !0),
                  Ce(M.$slots, "cell-" + oe.key, {
                    row: F,
                    value: F[oe.key]
                  }, () => [
                    g("bdi", null, h(oe.format ? oe.format(F[oe.key]) : F[oe.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                s.value.actions ? (f(), y("td", ww, [
                  g("div", Cw, [
                    Ce(M.$slots, "actions", { row: F })
                  ])
                ])) : D("", !0)
              ], 10, hw),
              s.value.details && b.value.has(V(F)) ? (f(), y("tr", Sw, [
                g("td", {
                  colspan: z.value.length + se.value
                }, [
                  Ce(M.$slots, "details", { row: F })
                ], 8, xw)
              ])) : D("", !0)
            ], 64))), 128))
          ])) : D("", !0),
          T.value ? Ce(M.$slots, "loadingRows", {
            key: 1,
            columns: z.value,
            features: s.value,
            size: c.value
          }) : D("", !0)
        ], 14, aw)
      ], 8, lw)) : D("", !0),
      T.value ? Ce(M.$slots, "loading", {
        key: 8,
        view: pt.value,
        columns: z.value,
        features: s.value,
        photo: kt.value,
        size: c.value
      }, () => [
        g("div", $w, [
          L(C(ys), { skeleton: "" }),
          L(C(ys))
        ])
      ]) : N.value ? (f(), y("div", Ew, [
        Ce(M.$slots, "failure", {
          error: N.value,
          retry: I
        }, () => [
          L(C(El), { tone: "danger" }, {
            default: W(() => [
              Z(h(N.value), 1)
            ]),
            _: 1
          }),
          L(ot, {
            size: "sm",
            onClick: I
          }, {
            default: W(() => [...H[29] || (H[29] = [
              Z("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : j.value.length ? D("", !0) : (f(), y("div", Ow, [
        L(C(fi), { title: "نتیجه‌ای پیدا نشد" }, {
          default: W(() => [
            v.value || Object.keys(te.value.filters).length ? (f(), J(ot, {
              key: 0,
              variant: "soft",
              onClick: H[16] || (H[16] = (F) => {
                m.value = {}, v.value = "";
              })
            }, {
              default: W(() => [
                Z(h(v.value && !Object.keys(te.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : D("", !0)
          ]),
          _: 1
        })
      ])),
      s.value.pagination ? (f(), y("div", Iw, [
        s.value.size ? (f(), y("label", Aw, [
          H[30] || (H[30] = Z("ردیف ", -1)),
          L(rt, null, {
            default: W(() => [
              $e(g("select", {
                "onUpdate:modelValue": H[17] || (H[17] = (F) => c.value = F),
                "aria-label": "تعداد ردیف"
              }, [
                (f(!0), y(Y, null, me(Q.value, (F) => (f(), y("option", {
                  key: F,
                  value: F
                }, h(q(F)), 9, Pw))), 128))
              ], 512), [
                [mt, c.value]
              ])
            ]),
            _: 1
          })
        ])) : D("", !0),
        g("span", Tw, h(q(G.value ? (r.value - 1) * c.value + 1 : 0)) + " تا " + h(q(Math.min(r.value * c.value, G.value))) + " از " + h(q(G.value)), 1),
        L(C(N0), {
          total: ae.value,
          modelValue: r.value,
          "onUpdate:modelValue": H[18] || (H[18] = (F) => r.value = F),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])
      ])) : D("", !0)
    ], 10, Ek));
  }
}, Vw = ["id", "data-module-id"], Rw = ["data-module-id", "id"], qw = ["href"], Mw = { key: 2 }, Dw = ["href"], Nw = {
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
    return (a, i) => (f(), J(Ol, {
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
      heading: W(({ row: o }) => [
        g("strong", {
          id: n ? void 0 : o.id,
          "data-module-id": o.id
        }, h(o.name), 9, Vw)
      ]),
      "cell-name": W(({ row: o }) => [
        g("strong", {
          "data-module-id": o.id,
          id: n ? void 0 : o.id
        }, h(o.name), 9, Rw)
      ]),
      "cell-pages": W(({ row: o }) => [
        o.controls.length > 1 ? (f(), J(Kn, {
          key: 0,
          class: "module-picker",
          searchable: "",
          navigation: "",
          label: o.name,
          placeholder: e.t("انتخاب بخش", "Choose section"),
          options: o.controls.map((s) => ({ value: s.href, label: s.text })),
          onNavigate: t
        }, null, 8, ["label", "placeholder", "options"])) : (f(!0), y(Y, { key: 1 }, me(o.controls, (s) => (f(), y("a", {
          key: s.href,
          href: s.href
        }, h(s.text), 9, qw))), 128)),
        o.controls.length ? D("", !0) : (f(), y("span", Mw, "—"))
      ]),
      "cell-docs": W(({ row: o }) => [
        (f(!0), y(Y, null, me(o.references, (s) => (f(), y("a", {
          key: s.href,
          href: s.href
        }, h(s.text), 9, Dw))), 128))
      ]),
      _: 1
    }, 8, ["title", "rows", "locale"]));
  }
};
async function Li(e) {
  for (let t = 0; ; t++)
    try {
      return await e();
    } catch (n) {
      const l = (n == null ? void 0 : n.status) ?? n;
      if (t >= 2 || !(n instanceof TypeError) && ![408, 502, 503, 504].includes(l)) throw n;
      await new Promise((a) => setTimeout(a, 500 * 2 ** t));
    }
}
async function tl(e, t) {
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
async function rr(e, t) {
  const n = await fetch("/admin/api/me", { cache: "no-store" }), l = n.headers.get("X-Admin-Scope");
  if (!n.ok || !l) throw Error();
  const a = l + (t ? "/ticket/" + t : e ? "/image" : "/library"), i = await tl(a);
  return i && Date.now() - i.at > 864e5 ? (await tl(a, null), { key: a }) : { key: a, pending: i };
}
async function Lw(e, t, n) {
  const l = { file: t, params: n, at: Date.now(), id: crypto.randomUUID() };
  return await tl(e, l), l;
}
async function Fi(e, t, n, l, a = !1) {
  const { file: i, params: o, id: s } = t, u = (c, v = 0, m) => n("?" + new URLSearchParams({ ...o, upload: s, total: String(i.size), part: c, offset: String(v) }), "POST", m);
  if (a) {
    await u("cancel"), e && await tl(e, null);
    return;
  }
  let { offset: d } = await Li(() => u("status"));
  for (l(d); d < i.size; ) {
    const c = i.slice(d, d + 1048576), v = await Li(() => u("append", d, c));
    if (v.offset !== d + c.size) throw Error();
    d = v.offset, l(d);
  }
  const r = await u("finish");
  return e && await tl(e, null), r;
}
const qu = /* @__PURE__ */ new WeakMap();
async function Fw(e, t, n) {
  const l = [];
  for (const a of n) {
    const i = qu.get(a);
    if ((i == null ? void 0 : i.ticket) === t) {
      l.push(i.key);
      continue;
    }
    const o = new URLSearchParams({ id: t, name: a.name }), u = "media:" + (await Li(() => nt(e + "/tickets/upload?" + o, "post", a))).id;
    qu.set(a, { ticket: t, key: u }), l.push(u);
  }
  return l;
}
function Of(e) {
  return (e.attachments || [e.attachment]).filter((t) => t == null ? void 0 : t.startsWith("media:"));
}
const ks = /* @__PURE__ */ new WeakMap(), If = (e) => (t, n, l) => nt(e + "/tickets/upload" + t, n, l ? new File([l], "chunk") : void 0);
async function Bw(e) {
  const { key: t, pending: n } = await rr(!1, e);
  if (n) {
    for (const l of n.jobs) ks.set(l.file, l);
    return { key: t, ...n };
  }
}
async function Mu(e, t) {
  await tl(t.key, null), await Promise.allSettled(t.jobs.filter((n) => !n.asset).map((n) => Fi(null, n, If(e), () => {
  }, !0)));
}
async function Uw(e, t, n, l, a) {
  const { key: i } = await rr(!1, t), o = n.map((r) => {
    const c = ks.get(r);
    if ((c == null ? void 0 : c.params.id) === t) return c;
    const v = { file: r, params: { id: t, name: r.name }, id: crypto.randomUUID() };
    return ks.set(r, v), v;
  }), s = () => tl(i, { at: Date.now(), jobs: o, text: l });
  await s();
  const u = o.reduce((r, c) => r + c.file.size, 0);
  let d = 0;
  for (const r of o) {
    if (!r.asset) {
      const c = await Fi(null, r, If(e), (v) => a(d + v, u));
      r.asset = "media:" + c.id, await s();
    }
    d += r.file.size;
  }
  return { attachments: o.map((r) => r.asset), clear: () => tl(i, null) };
}
const jw = { class: "ck-field" }, zw = ["for"], Hw = ["aria-required", "id", "aria-describedby", "aria-invalid"], Ww = ["value"], Kw = ["aria-required", "id", "aria-describedby", "aria-invalid"], _w = ["aria-required", "id", "aria-describedby", "aria-invalid"], Gw = ["id"], Jw = { key: 0 }, ht = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ ct({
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
    const t = yt(e, "modelValue"), n = Cl();
    return (l, a) => (f(), y("div", jw, [
      g("label", { for: C(n) }, h(e.label), 9, zw),
      e.options ? (f(), J(rt, { key: 0 }, {
        default: W(() => [
          $e(g("select", Ue(l.$attrs, {
            "aria-required": !!l.$attrs.required || l.$attrs.required === "",
            id: C(n),
            "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
            "aria-describedby": C(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (f(!0), y(Y, null, me(e.options, (i) => (f(), y("option", {
              key: i,
              value: i
            }, h(i), 9, Ww))), 128))
          ], 16, Hw), [
            [mt, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? $e((f(), y("textarea", Ue({ key: 1 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: C(n),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": C(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Kw)), [
        [et, t.value]
      ]) : $e((f(), y("input", Ue({ key: 2 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: C(n),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": C(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, _w)), [
        [js, t.value]
      ]),
      g("small", {
        id: C(n) + "-hint",
        class: at({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        Z(h(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (f(), y("span", Jw, h(String(t.value ?? "").length) + " از " + h(l.$attrs.maxlength) + " نویسه", 1)) : D("", !0)
      ], 10, Gw)
    ]));
  }
}), Yw = { class: "wide wallet-order" }, Xw = { class: "op-fields" }, Zw = { key: 0 }, Qw = {
  key: 1,
  role: "alert"
}, eC = {
  __name: "WalletOrder",
  props: /* @__PURE__ */ ct(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = yt(e, "modelValue"), n = A(""), l = A(""), a = A("");
    return xe([n, () => t.value.amount], ([i]) => {
      t.value.topUpIntentId = crypto.randomUUID();
      const o = i.trim().replace(/[۰-۹٠-٩]/g, (s) => s.charCodeAt(0) & 15);
      t.value.phoneNumber !== o && (t.value.phoneNumber = o, t.value.userId = "", l.value = a.value = "");
    }), xe(n, (i, o, s) => {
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
    }), (i, o) => (f(), y("div", Yw, [
      g("p", null, h(e.t("فقط سفارش شارژ ثبت می‌شود. اعتبار کیف پول پس از پرداخت موفق تغییر می‌کند.", "Creates a top-up order only. Credit requires successful payment.")), 1),
      g("div", Xw, [
        L(ht, {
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
        L(ht, {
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
      l.value ? (f(), y("strong", Zw, h(l.value) + " · " + h(Number(t.value.amount || 0).toLocaleString(e.t("fa", "en"))) + " " + h(e.t("ریال", "IRR")), 1)) : D("", !0),
      a.value ? (f(), y("small", Qw, h(a.value), 1)) : D("", !0)
    ]));
  }
}, tC = ["data-relation"], nC = { key: 1 }, lC = ["required"], vi = {
  __name: "RelationPicker",
  props: /* @__PURE__ */ ct(["field", "kind", "label", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = yt(e, "modelValue"), l = ["Customer", "RealCustomer", "LegalCustomer"].includes(t.kind), a = "/v1/api/" + t.kind, i = t.kind.startsWith("referrer"), o = A([]), s = A(!1), u = A(!1), d = A(1), r = A(1), c = A("");
    let v, m = 0;
    function p(k) {
      var x, S, B, T, N;
      if (["Address", "Phone", "Price"].includes(t.kind)) {
        const q = t.kind === "Address" ? [k.title, (x = k.city) == null ? void 0 : x.name, k.address] : t.kind === "Phone" ? [k.title, k.number] : [(S = k.item) == null ? void 0 : S.title, (B = k.item) == null ? void 0 : B.code, (T = k.saleType) == null ? void 0 : T.title, k.fee, (N = k.currency) == null ? void 0 : N.title];
        return { value: k.id, label: q.filter((V) => V != null && V !== "").join(" · ") || t.t("بدون عنوان", "Untitled") };
      }
      if (["Payment", "Order", "Invoice"].includes(t.kind)) {
        const q = new Date(k.date || k.createdAt), V = Number.isNaN(q.valueOf()) ? "" : q.toLocaleDateString(t.t("fa-IR", "en")), K = Number(k.amount ?? k.netPrice ?? k.totalAmount), te = k.number || k.providerTrackingCode || k.providerPaymentId || String(k.id).slice(-8);
        return { value: k.id, label: [te, k.provider, V, Number.isFinite(K) ? K.toLocaleString(t.t("fa", "en")) : ""].filter(Boolean).join(" · ") };
      }
      const $ = i ? k.displayName || k.name : l ? [k.firstName, k.lastName, k.companyName].filter(Boolean).join(" ") : k.title || k.name;
      return { value: k.id, label: [$, k.code, l && (k.phoneNumber || k.phone)].filter(Boolean).join(" · ") || t.t("بدون عنوان", "Untitled"), keywords: k.barcode || "" };
    }
    function b(k = "", $ = 1) {
      c.value = k, k = k.trim().replace(/[۰-۹٠-٩]/g, (B) => B.charCodeAt(0) & 15), clearTimeout(v);
      const x = ++m, S = n.value;
      v = setTimeout(async () => {
        u.value = !0;
        try {
          const B = !k || !l && t.kind !== "Item" ? [""] : l ? /^\d/.test(k) ? ["phone", "code"] : t.kind === "RealCustomer" ? ["firstName", "lastName"] : t.kind === "LegalCustomer" ? ["companyName", "title"] : ["firstName", "lastName", "companyName"] : ["title", "code", "barcode"], T = await Promise.all(B.map((V) => nt(a + (i ? "/search" : "/Paged") + "?pageSize=100" + (t.kind === "Item" ? "&includeInactive=true" : "") + "&pageNumber=" + $ + (V ? "&" + V + "=" + encodeURIComponent(k) : "")))), N = new Map(T.flatMap((V) => V.items || []).map((V) => [V.id, p(V)])), q = Math.max(1, ...T.map((V) => Math.ceil(V.totalCount / (V.pageSize || 100)) || 1));
          if (S && !N.has(S)) {
            const V = o.value.find((K) => K.value === S);
            N.set(S, V || (i ? { value: S, label: t.t("انتخاب قبلی", "Previous selection") } : p(await nt(a + "/" + encodeURIComponent(S)))));
          }
          x === m && (d.value = $, r.value = q, o.value = [...N.values()], s.value = !1);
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
    return xe(n, () => {
      (!o.value.length || n.value && !o.value.some((k) => k.value === n.value)) && b();
    }, { immediate: !0 }), Ot(() => {
      clearTimeout(v), m++;
    }), (k, $) => s.value ? (f(), y("label", nC, [
      Z(h(e.label), 1),
      $e(g("input", {
        "onUpdate:modelValue": $[2] || ($[2] = (x) => n.value = x),
        required: e.required,
        dir: "ltr"
      }, null, 8, lC), [
        [et, n.value]
      ]),
      g("small", null, h(e.t("فهرست در دسترس نیست. شناسه را وارد کنید.", "List unavailable. Enter the ID.")), 1)
    ])) : (f(), y("div", {
      key: 0,
      class: "relation-picker",
      "data-relation": e.field
    }, [
      L(Kn, {
        modelValue: n.value,
        "onUpdate:modelValue": $[0] || ($[0] = (x) => n.value = x),
        label: e.label,
        options: o.value,
        loading: u.value,
        required: e.required,
        searchable: "",
        clearable: "",
        placeholder: C(l) || e.kind === "Item" ? e.t("جست‌وجو با نام یا کد", "Search by name or code") : e.t("جست‌وجو در این صفحه", "Filter this page"),
        onSearch: w
      }, null, 8, ["modelValue", "label", "options", "loading", "required", "placeholder"]),
      r.value > 1 ? (f(), J(C(ho), {
        key: 0,
        "model-value": d.value,
        total: r.value,
        label: e.label,
        locale: e.t("fa", "en"),
        "onUpdate:modelValue": $[1] || ($[1] = (x) => b(c.value, x))
      }, null, 8, ["model-value", "total", "label", "locale"])) : D("", !0)
    ], 8, tC));
  }
}, aC = {
  key: 0,
  role: "alert"
}, Af = {
  __name: "CustomerAddressPicker",
  props: /* @__PURE__ */ ct(["customer", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = yt(e, "modelValue"), l = A([]), a = A(!1), i = A(!1);
    return xe(() => t.customer, async (o, s, u) => {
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
      L(Kn, {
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
      i.value ? (f(), y("small", aC, h(e.t("نشانی‌ها دریافت نشدند.", "Could not load addresses.")), 1)) : D("", !0)
    ]));
  }
}, iC = { class: "invoice-editor wide" }, oC = { class: "op-fields" }, sC = ["min", "required", "name", "onUpdate:modelValue"], rC = { class: "wide" }, uC = { class: "op-fields" }, dC = ["onUpdate:modelValue"], cC = ["onUpdate:modelValue"], fC = ["onClick"], vC = { class: "invoice-totals" }, mC = {
  key: 0,
  role: "alert"
}, pC = {
  __name: "InvoiceEditor",
  props: /* @__PURE__ */ ct(["t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var u;
    const t = yt(e, "modelValue"), n = () => ({ quantity: 1, fee: 0, discount: 0 });
    (u = t.value.items) != null && u.length || (t.value.items = [n()]);
    const l = ["quantity", "fee", "discount", "tax", "duty", "addition"], a = ["price", "discount", "tax", "duty", "addition", "netPrice"], i = (d) => new Intl.NumberFormat(e.t("fa", "en"), { maximumFractionDigits: 6 }).format(d), o = (d) => Number(d.toFixed(6)), s = U(() => t.value.items.some((d) => d.netPrice < 0 || !Number.isSafeInteger(Math.trunc(d.price)) || !Number.isSafeInteger(Math.trunc(d.netPrice))) || !Number.isSafeInteger(Math.trunc(t.value.netPrice)));
    return xe(() => t.value.items, (d) => {
      for (const r of d)
        r.price = o((r.quantity || 0) * (r.fee || 0)), r.netPrice = o(r.price - (r.discount || 0) + (r.tax || 0) + (r.duty || 0) + (r.addition || 0));
      for (const r of a) t.value[r] = o(d.reduce((c, v) => c + (v[r] || 0), 0));
    }, { deep: !0, immediate: !0 }), (d, r) => (f(), y("div", iC, [
      g("div", oC, [
        (f(), y(Y, null, me([["customerId", "Customer"], ["currencyId", "Currency"], ["saleTypeId", "SaleType"]], ([c, v]) => L(vi, {
          key: c,
          kind: v,
          field: c,
          t: e.t,
          label: c === "customerId" ? e.t("خریدار", "Buyer") : C(Gt)(c, e.t),
          required: "",
          modelValue: t.value[c],
          "onUpdate:modelValue": (m) => t.value[c] = m
        }, null, 8, ["kind", "field", "t", "label", "modelValue", "onUpdate:modelValue"])), 64)),
        L(Af, {
          customer: t.value.customerId,
          modelValue: t.value.addressId,
          "onUpdate:modelValue": r[0] || (r[0] = (c) => t.value.addressId = c),
          t: e.t
        }, null, 8, ["customer", "modelValue", "t"])
      ]),
      (f(!0), y(Y, null, me(t.value.items, (c, v) => (f(), y("fieldset", {
        key: v,
        class: "op-fields nested-row"
      }, [
        g("legend", null, h(e.t("قلم", "Line")) + " " + h(i(v + 1)), 1),
        L(vi, {
          kind: "Item",
          field: "itemId",
          t: e.t,
          label: e.t("کالا", "Item"),
          required: "",
          modelValue: c.itemId,
          "onUpdate:modelValue": (m) => c.itemId = m
        }, null, 8, ["t", "label", "modelValue", "onUpdate:modelValue"]),
        (f(), y(Y, null, me(l, (m) => g("label", { key: m }, [
          Z(h(C(Gt)(m, e.t)), 1),
          $e(g("input", {
            type: "number",
            step: "0.000001",
            min: m === "quantity" ? 1e-6 : 0,
            required: ["quantity", "fee"].includes(m),
            name: m,
            "onUpdate:modelValue": (p) => c[m] = p
          }, null, 8, sC), [
            [
              et,
              c[m],
              void 0,
              { number: !0 }
            ]
          ])
        ])), 64)),
        g("details", rC, [
          g("summary", null, h(e.t("انبار، ردیابی و تعداد دوم", "Stock, tracing and secondary quantity")), 1),
          g("div", uC, [
            L(vi, {
              kind: "Stock",
              field: "stockId",
              label: e.t("انبار", "Stock"),
              t: e.t,
              modelValue: c.stockId,
              "onUpdate:modelValue": (m) => c.stockId = m
            }, null, 8, ["label", "t", "modelValue", "onUpdate:modelValue"]),
            g("label", null, [
              Z(h(C(Gt)("tracingId", e.t)), 1),
              $e(g("input", {
                "onUpdate:modelValue": (m) => c.tracingId = m
              }, null, 8, dC), [
                [et, c.tracingId]
              ])
            ]),
            g("label", null, [
              Z(h(C(Gt)("secondaryQuantity", e.t)), 1),
              $e(g("input", {
                type: "number",
                min: "0",
                step: "any",
                "onUpdate:modelValue": (m) => c.secondaryQuantity = m
              }, null, 8, cC), [
                [
                  et,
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
        }, h(e.t("حذف ردیف", "Remove line")), 9, fC)) : D("", !0)
      ]))), 128)),
      g("button", {
        type: "button",
        class: "link",
        onClick: r[1] || (r[1] = (c) => t.value.items.push(n()))
      }, h(e.t("افزودن ردیف", "Add line")), 1),
      g("div", vC, [
        (f(), y(Y, null, me(a, (c) => g("span", { key: c }, h(C(Gt)(c, e.t)) + " · " + h(i(t.value[c])), 1)), 64))
      ]),
      s.value ? (f(), y("p", mC, h(e.t("مبالغ یا تخفیف ردیف را بررسی کنید.", "Check amounts and discounts.")), 1)) : D("", !0)
    ]));
  }
}, hC = { class: "commerce-doc" }, gC = { class: "paper-title" }, yC = { key: 0 }, bC = ["disabled"], kC = {
  key: 0,
  role: "alert"
}, wC = { class: "paper-meta" }, CC = { key: 0 }, SC = { key: 0 }, xC = { scope: "row" }, $C = { key: 0 }, EC = { key: 1 }, OC = ["data-label"], IC = { key: 0 }, AC = { class: "paper-foot" }, PC = { class: "paper-note" }, TC = { key: 0 }, VC = { key: 1 }, RC = { class: "paper-sign" }, qC = {
  __name: "CommerceDocument",
  props: ["record", "module", "t"],
  setup(e) {
    const t = e, n = t.t("fa-IR", "en"), l = new Intl.NumberFormat(n, { maximumFractionDigits: 12 }), a = (T) => T == null ? "—" : l.format(T), i = (T) => T && !isNaN(Date.parse(T)) ? new Date(T).toLocaleDateString(n) : "—", o = new Set(document.querySelector("#app").dataset.pages.split(/\s+/)), s = A(), u = A(), d = A(!1), r = A({}), c = U(() => t.module === "payment"), v = U(() => t.module === "invoice"), m = U(() => c.value ? t.t("گزارش پرداخت", "Payment report") : v.value ? t.t("فاکتور فروش", "Invoice") : t.t("سفارش", "Order")), p = U(() => {
      var T, N;
      return (N = (T = s.value) == null ? void 0 : T.addresses) == null ? void 0 : N.find((q) => q.id === t.record.addressId);
    }), b = U(() => {
      var T, N, q;
      return [(T = s.value) == null ? void 0 : T.companyName, (N = s.value) == null ? void 0 : N.firstName, (q = s.value) == null ? void 0 : q.lastName].filter(Boolean).join(" ");
    }), w = [["quantity", "تعداد", "Qty"], ["fee", "فی", "Unit price"], ["price", "مبلغ", "Gross"], ["discount", "تخفیف", "Discount"], ["tax", "مالیات", "Tax"], ["duty", "عوارض", "Duty"], ["addition", "اضافات", "Extra"], ["netPrice", "خالص", "Net"]], k = U(() => w.filter(([T]) => {
      var N;
      return !["tax", "addition", "duty", "discount"].includes(T) || ((N = t.record.items) == null ? void 0 : N.some((q) => Number(q[T])));
    })), $ = U(() => w.slice(2).filter(([T]) => t.record[T] != null && (T === "price" || T === "netPrice" || Number(t.record[T])))), x = U(() => c.value ? ["", t.t("ایجادشده", "Created"), t.t("در انتظار", "Pending"), t.t("موفق", "Succeeded"), t.t("ناموفق", "Failed"), t.t("لغوشده", "Cancelled"), t.t("منقضی", "Expired")][t.record.status] : v.value ? t.record.isPaid ? t.t("پرداخت شده", "Paid") : t.t("پرداخت نشده", "Unpaid") : t.record.closed ? t.t("بسته", "Closed") : t.t("باز", "Open"));
    xe(() => t.record, async (T, N, q) => {
      let V = !1;
      q(() => V = !0), d.value = !0, s.value = u.value = null, r.value = {};
      const K = (X, G, ae) => ae && o.has(X) ? nt("/v1/api/" + G + "/" + encodeURIComponent(ae)).catch(() => null) : null, [te, Q] = await Promise.all([K("customers", "Customer", T.customerId), K("inventory", "Currency", T.currencyId)]);
      if (V) return;
      s.value = te, u.value = Q;
      const ie = [...new Set((T.items || []).filter((X) => !X.itemTitle && X.itemId).map((X) => X.itemId))];
      for (; ie.length && !V; )
        await Promise.all(ie.splice(0, 4).map(async (X) => {
          const G = await K("inventory", "Item", X);
          V || (r.value[X] = G);
        }));
      V || (d.value = !1);
    }, { immediate: !0 });
    function S(T) {
      var q;
      const N = T.productCode || ((q = r.value[T.itemId]) == null ? void 0 : q.code);
      return /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(N) ? "" : N;
    }
    function B() {
      window.print();
    }
    return (T, N) => {
      var q, V, K, te, Q;
      return f(), y("div", hC, [
        g("div", gC, [
          g("strong", null, [
            Z(h(m.value) + " ", 1),
            e.record.number != null ? (f(), y("bdi", yC, "#" + h(a(e.record.number)), 1)) : D("", !0)
          ]),
          g("span", null, h(i(e.record.date || e.record.createdAt)), 1),
          g("b", null, h(x.value), 1),
          g("button", {
            type: "button",
            disabled: d.value,
            onClick: B
          }, h(e.t("چاپ / ذخیره PDF", "Print / Save PDF")), 9, bC)
        ]),
        c.value ? (f(), y(Y, { key: 0 }, [
          g("p", null, h(e.t("درگاه", "Provider")) + " · " + h(e.record.provider === 1 ? e.t("سپ", "SEP") : e.record.provider === 2 ? e.t("ایران تراکنش", "Iran Tarakonesh") : "—"), 1),
          g("p", null, [
            Z(h(e.t("کد پیگیری", "Tracking")) + " · ", 1),
            g("bdi", null, h(e.record.providerTrackingCode || "—"), 1)
          ]),
          g("strong", null, h(e.t("مبلغ (ریال)", "Amount (IRR)")) + " · " + h(a(e.record.amount)), 1),
          e.record.lastOrchestrationError ? (f(), y("p", kC, h(e.record.lastOrchestrationError), 1)) : D("", !0)
        ], 64)) : (f(), y(Y, { key: 1 }, [
          g("div", wC, [
            g("p", null, [
              Z(h(e.t("خریدار", "Buyer")) + " · " + h(b.value || "—") + " ", 1),
              g("bdi", null, h((q = s.value) == null ? void 0 : q.phone), 1)
            ]),
            p.value ? (f(), y("p", CC, [
              Z(h((V = p.value.city) == null ? void 0 : V.name) + " " + h(p.value.address) + " ", 1),
              g("bdi", null, h(p.value.postalCode), 1)
            ])) : D("", !0),
            g("p", null, [
              Z(h(e.t("واحد پول", "Currency")) + " · " + h(((K = u.value) == null ? void 0 : K.title) || (e.record.currencyId ? "—" : e.t("ریال", "IRR"))) + " ", 1),
              e.record.rate != null ? (f(), y("span", SC, " · " + h(e.t("نرخ", "Rate")) + " " + h(a(e.record.rate)), 1)) : D("", !0)
            ])
          ]),
          g("table", null, [
            g("thead", null, [
              g("tr", null, [
                g("th", null, h(e.t("شرح کالا", "Item")), 1),
                (f(!0), y(Y, null, me(k.value, ([ie, X, G]) => (f(), y("th", { key: ie }, h(e.t(X, G)), 1))), 128))
              ])
            ]),
            g("tbody", null, [
              (f(!0), y(Y, null, me(e.record.items, (ie, X) => {
                var G;
                return f(), y("tr", { key: X }, [
                  g("th", xC, [
                    Z(h(a(X + 1)) + " · " + h(ie.itemTitle || ((G = r.value[ie.itemId]) == null ? void 0 : G.title) || e.t("بدون عنوان", "Untitled")) + " ", 1),
                    S(ie) ? (f(), y("small", $C, h(S(ie)), 1)) : D("", !0),
                    ie.secondaryQuantity != null ? (f(), y("small", EC, h(e.t("تعداد دوم", "Secondary quantity")) + " " + h(a(ie.secondaryQuantity)), 1)) : D("", !0)
                  ]),
                  (f(!0), y(Y, null, me(k.value, ([ae, j, I]) => (f(), y("td", {
                    key: ae,
                    "data-label": e.t(j, I)
                  }, h(a(ie[ae])), 9, OC))), 128))
                ]);
              }), 128))
            ])
          ]),
          (te = e.record.items) != null && te.length ? D("", !0) : (f(), y("p", IC, h(e.t("قلمی در سند ثبت نشده است.", "No lines recorded.")), 1)),
          g("div", AC, [
            g("div", PC, [
              g("strong", null, h(e.t("تعداد اقلام", "Lines")) + " · " + h(a(((Q = e.record.items) == null ? void 0 : Q.length) || 0)), 1),
              e.record.description ? (f(), y("p", TC, h(e.record.description), 1)) : D("", !0),
              e.record.notes && e.record.notes !== e.record.description ? (f(), y("p", VC, h(e.record.notes), 1)) : D("", !0)
            ]),
            g("dl", null, [
              (f(!0), y(Y, null, me($.value, ([ie, X, G]) => (f(), y("div", { key: ie }, [
                g("dt", null, h(e.t(X, G)), 1),
                g("dd", null, h(a(e.record[ie])), 1)
              ]))), 128))
            ])
          ]),
          g("div", RC, [
            Z(h(e.t("امضای فروشنده", "Seller signature")) + " ", 1),
            g("span", null, h(e.t("امضای خریدار", "Buyer signature")), 1)
          ])
        ], 64))
      ]);
    };
  }
}, MC = { key: 0 }, DC = { key: 1 }, NC = {
  key: 0,
  class: "record-group"
}, LC = { key: 2 }, FC = { key: 3 }, ws = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, n) => {
      const l = Nd("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (f(), y("span", MC, h("—"))) : Array.isArray(e.value) ? (f(), y("ol", DC, [
        (f(!0), y(Y, null, me(e.value, (a, i) => (f(), y("li", { key: i }, [
          a && typeof a == "object" ? (f(), y("details", NC, [
            g("summary", null, h(a.title || a.name || a.subject || a.number || e.t("ردیف", "Row") + " " + (i + 1)), 1),
            L(l, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])) : (f(), J(l, {
            key: 1,
            value: a,
            t: e.t
          }, null, 8, ["value", "t"]))
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (f(), y("dl", LC, [
        (f(!0), y(Y, null, me(e.value, (a, i) => (f(), y(Y, { key: i }, [
          g("dt", null, h(C(Gt)(i, e.t)), 1),
          g("dd", null, [
            L(l, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])
        ], 64))), 128))
      ])) : (f(), y("bdi", FC, h(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, BC = { class: "record-details" }, UC = ["open"], jC = {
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
    return (l, a) => (f(), y("div", BC, [
      (f(!0), y(Y, null, me(n.value, (i) => (f(), y("details", {
        class: "record-group",
        key: i.name,
        open: i === n.value[0]
      }, [
        g("summary", null, h(i.name), 1),
        L(ws, {
          value: i.fields,
          t: e.t
        }, null, 8, ["value", "t"])
      ], 8, UC))), 128))
    ]));
  }
};
function bn(e, t = !0) {
  const n = document.documentElement.lang === "fa", l = document.activeElement, a = document.createElement("div");
  return document.body.append(a), new Promise((i) => {
    let o = !1;
    function s(r) {
      o || (o = !0, window.removeEventListener("hashchange", u), d.unmount(), a.remove(), l instanceof HTMLElement && l.focus(), i(r));
    }
    const u = () => s(!1), d = pl({ render: () => ke(vn, {
      title: t ? n ? "تأیید حذف" : "Confirm deletion" : n ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": u,
      class: "confirm-action"
    }, () => [ke("p", { dir: "auto" }, e), ke("div", { class: "confirm-buttons" }, [
      ke(ot, { variant: "outline", onClick: u }, () => n ? "انصراف" : "Cancel"),
      ke(ot, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => s(!0) }, () => n ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", u), d.mount(a);
  });
}
const zC = {
  key: 0,
  role: "alert"
}, HC = {
  key: 1,
  class: "queued-files"
}, WC = ["disabled", "aria-label", "onClick"], KC = { class: "write-bar" }, _C = ["disabled", "aria-label"], GC = ["maxlength", "disabled", "aria-label", "placeholder"], JC = ["disabled"], YC = ["disabled", "aria-label"], XC = {
  __name: "MessageComposer",
  props: /* @__PURE__ */ ct({ busy: Boolean, t: { type: Function, default: (e) => e }, maxFiles: { type: Number, default: 5 }, maxMB: { type: Number, default: 8 }, maxLength: { type: Number, default: 2e3 }, tall: Boolean }, {
    modelValue: { default: "" },
    modelModifiers: {},
    files: { default: () => [] },
    filesModifiers: {}
  }),
  emits: /* @__PURE__ */ ct(["send"], ["update:modelValue", "update:files"]),
  setup(e, { emit: t }) {
    const n = e, l = yt(e, "modelValue"), a = yt(e, "files"), i = t, o = A(), s = A("");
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
        class: at(["composer", { tall: e.tall }]),
        onSubmit: r[3] || (r[3] = Fe((v) => i("send"), ["prevent"]))
      }, [
        s.value ? (f(), y("p", zC, h(s.value), 1)) : D("", !0),
        (c = a.value) != null && c.length ? (f(), y("div", HC, [
          (f(!0), y(Y, null, me(a.value, (v, m) => (f(), y("button", {
            type: "button",
            disabled: e.busy,
            key: m,
            "aria-label": e.t("حذف ", "Remove ") + v.name,
            onClick: (p) => {
              a.value = a.value.filter((b, w) => m !== w), s.value = "";
            }
          }, [
            g("bdi", null, h(v.name), 1),
            L(Ne, {
              name: "x",
              size: 15
            })
          ], 8, WC))), 128))
        ])) : D("", !0),
        g("div", KC, [
          g("button", {
            class: "send-message",
            disabled: e.busy || !l.value.trim(),
            "aria-label": e.t("ارسال", "Send")
          }, [
            L(Ne, { name: "send" })
          ], 8, _C),
          $e(g("textarea", {
            "onUpdate:modelValue": r[0] || (r[0] = (v) => l.value = v),
            dir: "auto",
            rows: "1",
            maxlength: e.maxLength,
            required: "",
            disabled: e.busy,
            "aria-label": e.t("متن پیام", "Message"),
            placeholder: e.t("پیام بنویسید…", "Write a message…"),
            onKeydown: r[1] || (r[1] = $t(Fe((v) => !e.busy && l.value.trim() && i("send"), ["ctrl", "prevent"]), ["enter"]))
          }, null, 40, GC), [
            [et, l.value]
          ]),
          g("input", {
            hidden: "",
            ref_key: "input",
            ref: o,
            disabled: e.busy,
            type: "file",
            multiple: "",
            onChange: u
          }, null, 40, JC),
          g("button", {
            type: "button",
            disabled: e.busy,
            "aria-label": e.t("افزودن پیوست", "Attach files"),
            onClick: r[2] || (r[2] = (v) => o.value.click())
          }, [
            L(Ne, { name: "paperclip" })
          ], 8, YC)
        ])
      ], 34);
    };
  }
}, ZC = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [l, a] of t)
    n[l] = a;
  return n;
}, QC = {
  key: 0,
  role: "alert"
}, eS = ["disabled", "onClick", "aria-pressed"], tS = { class: "avatar" }, nS = ["title"], lS = ["disabled"], aS = { key: 0 }, iS = { key: 0 }, oS = { class: "chat-head" }, sS = ["aria-label", "disabled"], rS = { class: "avatar" }, uS = ["disabled", "aria-expanded"], dS = ["disabled"], cS = {
  key: 2,
  class: "ticket-routing"
}, fS = {
  key: 0,
  class: "delegate"
}, vS = { value: "" }, mS = ["value"], pS = ["disabled"], hS = ["disabled"], gS = ["disabled"], yS = ["value"], bS = ["value"], kS = ["disabled"], wS = { dir: "auto" }, CS = ["href"], SS = ["datetime"], xS = { key: 0 }, $S = ["value", "max", "aria-label"], ES = {
  key: 1,
  class: "resume-media"
}, OS = ["disabled"], IS = ["disabled"], AS = { key: 1 }, PS = {
  __name: "TicketInbox",
  props: ["base", "write", "t", "initial"],
  setup(e) {
    const t = e, n = A([]), l = A(), a = A(""), i = A(), o = A(""), s = A(!1), u = A(!1), d = A(!1), r = A(), c = A();
    let v;
    const m = A(), p = A();
    function b() {
      v = m.value, a.value = m.value.text, i.value = m.value.jobs.map((P) => P.file), m.value = void 0;
    }
    async function w() {
      s.value = !0;
      try {
        await Mu(t.base, m.value), m.value = void 0;
      } catch (P) {
        B(P);
      } finally {
        s.value = !1;
      }
    }
    const k = document.documentElement.lang === "fa", $ = (P) => k && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[P] || P, x = (P) => new Date(P).toLocaleString(k ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), S = (P, E) => t.base + "/tickets/" + P + (E ? "?id=" + encodeURIComponent(E) : ""), B = (P) => o.value = P.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let T = 1, N, q = 0, V;
    xe(() => t.initial, (P) => {
      n.value = [...(P == null ? void 0 : P.items) || []], T = 1, d.value = n.value.length < ((P == null ? void 0 : P.totalCount) || 0);
    }, { immediate: !0 });
    async function K() {
      if (!(!d.value || u.value)) {
        u.value = !0;
        try {
          const P = await nt(S("search") + "?preview=1&pageNumber=" + (T + 1) + "&pageSize=20"), E = new Set(n.value.map((O) => O.id));
          n.value.push(...P.items.filter((O) => !E.has(O.id))), d.value = ++T * 20 < P.totalCount;
        } catch (P) {
          B(P);
        } finally {
          u.value = !1;
        }
      }
    }
    async function te(P, E = !1) {
      var ne, Be, De, Se, Ge, Ee, Ie, he;
      if (!E && ((ne = l.value) == null ? void 0 : ne.ticket.id) === P.id || !E && (a.value || (Be = i.value) != null && Be.length) && !await bn(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const O = ++q;
      try {
        const ue = await nt(S("find", P.id) + "&view=chat");
        if (O !== q) return;
        const ve = !E || ((Se = (De = l.value) == null ? void 0 : De.messages) == null ? void 0 : Se.length) !== ((Ge = ue.messages) == null ? void 0 : Ge.length);
        if (l.value = ue, Object.assign(P, ue.ticket, { lastText: (Ie = (Ee = ue.messages) == null ? void 0 : Ee.at(-1)) == null ? void 0 : Ie.text }), P.unread = 0, !E && (Q.value = null, a.value = "", i.value = null, o.value = "", m.value = void 0, t.write)) {
          const R = await Bw(P.id).catch(() => null);
          if (O !== q) return;
          R && !a.value && !((he = i.value) != null && he.length) && (m.value = R);
        }
        await st(), ve && c.value && (c.value.scrollTop = c.value.scrollHeight);
      } catch (ue) {
        O === q && B(ue);
      }
    }
    const Q = A(null), ie = A([]), X = A("");
    async function G() {
      var E;
      if (Q.value) {
        Q.value = null;
        return;
      }
      const P = l.value.ticket;
      Q.value = { category: P.category, priority: P.priority }, ie.value = [], X.value = "";
      try {
        const O = await nt("/admin/api/ticket-assignees");
        Q.value && ((E = l.value) == null ? void 0 : E.ticket.id) === P.id && (ie.value = O.filter((ne) => ne.id !== P.assigneeId));
      } catch (O) {
        Q.value && B(O);
      }
    }
    const ae = { Technical: "فنی", Billing: "مالی", Training: "آموزش", Feature: "درخواست قابلیت", Other: "سایر" }, j = {
      assign: ["این تیکت به شما واگذار شود؟", "Assign this ticket to yourself?"],
      release: ["مسئول تیکت برداشته شود؟", "Release this ticket?"],
      triage: ["دسته و اولویت ذخیره شود؟", "Save category and priority?"],
      resolve: ["تیکت حل‌شده علامت بخورد؟", "Mark as resolved?"],
      close: ["تیکت بسته شود؟", "Close ticket?"],
      reopen: ["تیکت باز شود؟", "Reopen ticket?"]
    };
    async function I(P, E = "") {
      var ne, Be, De;
      if (s.value) return;
      const O = l.value.ticket.id;
      if (!(P !== "reply" && !await bn(E ? t.t("واگذاری تیکت به ", "Assign ticket to ") + ((ne = ie.value.find((Se) => Se.id === E)) == null ? void 0 : ne.label) + "؟" : t.t(...j[P])))) {
        s.value = !0, o.value = "";
        try {
          const Se = P === "triage" ? { id: O, ...Q.value } : { id: O };
          E && (Se.assigneeId = E);
          let Ge;
          P === "reply" && (Se.text = a.value.trim(), (Be = i.value) != null && Be.length && (Ge = await Uw(t.base, O, i.value, Se.text, (Ee, Ie) => p.value = { n: Ee, total: Ie }), Se.attachments = Ge.attachments)), await nt(S(P), "post", Se), Q.value = null, P === "reply" && (a.value = "", i.value = null, Ge ? await Ge.clear().catch(() => {
          }) : ((De = v == null ? void 0 : v.jobs[0]) == null ? void 0 : De.params.id) === O && await Mu(t.base, v).catch(() => {
          }), v = void 0), await te(n.value.find((Ee) => Ee.id === O), !0);
        } catch (Se) {
          B(Se);
        } finally {
          s.value = !1, p.value = void 0;
        }
      }
    }
    return Ze(() => {
      N = new IntersectionObserver((P) => {
        P[0].isIntersecting && K();
      }), N.observe(r.value), V = setInterval(() => {
        var E;
        const P = n.value.find((O) => {
          var ne;
          return O.id === ((ne = l.value) == null ? void 0 : ne.ticket.id);
        });
        (E = c.value) != null && E.getClientRects().length && P && !s.value && !document.hidden && te(P, !0);
      }, 3e4);
    }), Ot(() => {
      q++, N.disconnect(), clearInterval(V);
    }), (P, E) => (f(), y(Y, null, [
      o.value ? (f(), y("p", QC, h(o.value), 1)) : D("", !0),
      g("div", {
        class: at(["inbox", { reading: l.value }])
      }, [
        g("aside", null, [
          (f(!0), y(Y, null, me(n.value, (O) => {
            var ne;
            return f(), y("button", {
              type: "button",
              key: O.id,
              disabled: s.value,
              onClick: (Be) => te(O),
              "aria-pressed": ((ne = l.value) == null ? void 0 : ne.ticket.id) === O.id
            }, [
              g("span", tS, h((O.ownerName || "؟").slice(0, 1)), 1),
              g("span", null, [
                g("b", null, h(O.ownerName || O.subject), 1),
                g("small", null, h(O.lastText || O.subject), 1)
              ]),
              g("span", {
                class: at(["priority", O.priority])
              }, [
                Z(h($(O.priority)), 1),
                O.unread ? (f(), y("i", {
                  key: 0,
                  title: e.t("خوانده نشده", "Unread")
                }, " · " + h(O.unread.toLocaleString(e.t("fa", "en"))), 9, nS)) : D("", !0)
              ], 2)
            ], 8, eS);
          }), 128)),
          g("div", {
            ref_key: "sentinel",
            ref: r
          }, [
            d.value ? (f(), y("button", {
              key: 0,
              disabled: u.value,
              onClick: K
            }, h(e.t("بیشتر", "More")), 9, lS)) : D("", !0)
          ], 512),
          n.value.length ? D("", !0) : (f(), y("p", aS, h(e.t("تیکتی ثبت نشده است.", "No tickets yet.")), 1))
        ]),
        l.value ? (f(), y("section", iS, [
          g("div", oS, [
            g("button", {
              class: "to-chats",
              "aria-label": e.t("فهرست", "List"),
              disabled: s.value,
              onClick: E[0] || (E[0] = (O) => {
                l.value = null, Ct(q) ? q.value++ : q++;
              })
            }, [
              L(Ne, { name: "chevron-left" })
            ], 8, sS),
            g("span", rS, h((l.value.ticket.ownerName || "؟").slice(0, 1)), 1),
            g("strong", null, [
              Z(h(l.value.ticket.ownerName), 1),
              g("small", null, h(l.value.ticket.subject), 1)
            ]),
            g("span", {
              class: at(["priority", l.value.ticket.priority])
            }, h($(l.value.ticket.priority)), 3),
            e.write && l.value.ticket.status !== "Closed" ? (f(), y("button", {
              key: 0,
              disabled: s.value,
              "data-routing": "",
              "aria-expanded": !!Q.value,
              onClick: G
            }, h(l.value.ticket.assigneeName || e.t("مدیریت تیکت", "Manage ticket")), 9, uS)) : D("", !0),
            e.write ? (f(), y("button", {
              key: 1,
              disabled: s.value,
              onClick: E[1] || (E[1] = (O) => I(["Closed", "Resolved"].includes(l.value.ticket.status) ? "reopen" : "close"))
            }, h(["Closed", "Resolved"].includes(l.value.ticket.status) ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, dS)) : D("", !0),
            Q.value && e.write ? (f(), y("div", cS, [
              ie.value.length ? (f(), y("div", fS, [
                g("label", null, [
                  Z(h(e.t("مسئول جدید", "New assignee")), 1),
                  L(rt, null, {
                    default: W(() => [
                      $e(g("select", {
                        "onUpdate:modelValue": E[2] || (E[2] = (O) => X.value = O),
                        name: "assigneeId"
                      }, [
                        g("option", vS, h(e.t("انتخاب همکار", "Select staff")), 1),
                        (f(!0), y(Y, null, me(ie.value, (O) => (f(), y("option", {
                          key: O.id,
                          value: O.id
                        }, h(O.label), 9, mS))), 128))
                      ], 512), [
                        [mt, X.value]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                g("button", {
                  "data-delegate": "",
                  disabled: s.value || !X.value || X.value === l.value.ticket.assigneeId,
                  onClick: E[3] || (E[3] = (O) => I("assign", X.value))
                }, h(e.t("واگذاری", "Assign")), 9, pS)
              ])) : D("", !0),
              l.value.ticket.status !== "Resolved" ? (f(), y("button", {
                key: 1,
                disabled: s.value,
                "data-resolve": "",
                onClick: E[4] || (E[4] = (O) => I("resolve"))
              }, h(e.t("حل شد", "Resolve")), 9, hS)) : D("", !0),
              g("button", {
                disabled: s.value,
                "data-assign": "",
                onClick: E[5] || (E[5] = (O) => I(l.value.ticket.assigneeId ? "release" : "assign"))
              }, h(l.value.ticket.assigneeId ? e.t("حذف مسئول", "Release") : e.t("واگذاری به من", "Assign to me")), 9, gS),
              g("label", null, [
                Z(h(e.t("دسته", "Category")), 1),
                L(rt, null, {
                  default: W(() => [
                    $e(g("select", {
                      name: "category",
                      "onUpdate:modelValue": E[6] || (E[6] = (O) => Q.value.category = O)
                    }, [
                      (f(), y(Y, null, me(ae, (O, ne) => g("option", { value: ne }, h(e.t(O, ne)), 9, yS)), 64))
                    ], 512), [
                      [mt, Q.value.category]
                    ])
                  ]),
                  _: 1
                })
              ]),
              g("label", null, [
                Z(h(e.t("اولویت", "Priority")), 1),
                L(rt, null, {
                  default: W(() => [
                    $e(g("select", {
                      name: "priority",
                      "onUpdate:modelValue": E[7] || (E[7] = (O) => Q.value.priority = O)
                    }, [
                      (f(), y(Y, null, me(["Low", "Normal", "High", "Urgent"], (O) => g("option", { value: O }, h($(O)), 9, bS)), 64))
                    ], 512), [
                      [mt, Q.value.priority]
                    ])
                  ]),
                  _: 1
                })
              ]),
              g("button", {
                disabled: s.value,
                "data-triage": "",
                onClick: E[8] || (E[8] = (O) => I("triage"))
              }, h(e.t("ذخیره", "Save")), 9, kS)
            ])) : D("", !0)
          ]),
          g("div", {
            ref_key: "history",
            ref: c,
            class: "history",
            role: "log"
          }, [
            (f(!0), y(Y, null, me(l.value.messages, (O) => (f(), y("article", {
              key: O.id,
              class: at({ out: O.author === "Support", note: O.isInternal })
            }, [
              g("b", null, h(O.authorName) + " " + h(O.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
              g("p", wS, h(O.text), 1),
              (f(!0), y(Y, null, me(C(Of)(O), (ne, Be) => (f(), y("a", {
                key: ne,
                href: S("download", l.value.ticket.id) + "&file=" + encodeURIComponent(ne.slice(6)),
                download: ""
              }, h(e.t("دریافت پیوست", "Download")) + " " + h((Be + 1).toLocaleString(e.t("fa", "en"))), 9, CS))), 128)),
              g("time", {
                datetime: O.postedAtUtc
              }, [
                Z(h(x(O.postedAtUtc)), 1),
                O.author === "Support" && !O.isInternal ? (f(), y("span", xS, " · " + h(O.read ? e.t("خوانده شد", "Read") : e.t("ارسال شد", "Sent")), 1)) : D("", !0)
              ], 8, SS)
            ], 2))), 128))
          ], 512),
          p.value ? (f(), y("progress", {
            key: 0,
            value: p.value.n,
            max: p.value.total,
            "aria-label": e.t("ارسال پیوست", "Attachment upload")
          }, null, 8, $S)) : D("", !0),
          m.value ? (f(), y("div", ES, [
            g("span", null, h(e.t("پیش‌نویس ارسال‌نشده", "Unsent draft")) + " · " + h(m.value.jobs.length.toLocaleString(e.t("fa", "en"))) + " " + h(e.t("پیوست", "files")), 1),
            g("button", {
              disabled: s.value,
              onClick: b
            }, h(e.t("بازیابی پیش‌نویس", "Restore draft")), 9, OS),
            g("button", {
              disabled: s.value,
              onClick: w
            }, h(e.t("حذف پیش‌نویس", "Discard draft")), 9, IS)
          ])) : e.write && l.value.ticket.status !== "Closed" ? (f(), J(XC, {
            key: 2,
            modelValue: a.value,
            "onUpdate:modelValue": E[9] || (E[9] = (O) => a.value = O),
            files: i.value,
            "onUpdate:files": E[10] || (E[10] = (O) => i.value = O),
            busy: s.value,
            t: e.t,
            onSend: E[11] || (E[11] = (O) => I("reply"))
          }, null, 8, ["modelValue", "files", "busy", "t"])) : D("", !0)
        ])) : (f(), y("p", AS, h(e.t("یک گفتگو را انتخاب کنید.", "Select a conversation.")), 1))
      ], 2)
    ], 64));
  }
}, TS = /* @__PURE__ */ ZC(PS, [["__scopeId", "data-v-4c279c77"]]), VS = ["title", "aria-label"], zt = {
  __name: "RowAction",
  props: { label: String, icon: String, tone: { default: "info" } },
  setup(e) {
    return (t, n) => (f(), y("button", {
      type: "button",
      class: at(["row-action", e.icon === "pencil" ? "warning" : e.tone]),
      title: e.label,
      "aria-label": e.label
    }, [
      L(Ne, {
        name: e.icon,
        size: 17
      }, null, 8, ["name"])
    ], 10, VS));
  }
}, RS = { class: "ck-choice" }, qS = ["value"], MS = ["aria-checked", "indeterminate", "role"], Gn = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ ct({
    kind: { default: "checkbox" },
    option: [String, Number],
    mixed: Boolean
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = yt(e, "modelValue");
    return (n, l) => (f(), y("label", RS, [
      e.kind === "radio" ? $e((f(), y("input", Ue({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": l[0] || (l[0] = (a) => t.value = a),
        value: e.option
      }, n.$attrs), null, 16, qS)), [
        [yc, t.value]
      ]) : $e((f(), y("input", Ue({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": l[1] || (l[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, n.$attrs), null, 16, MS)), [
        [Ei, t.value]
      ]),
      Ce(n.$slots, "default")
    ]));
  }
}), Yl = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: "info" }, duration: { type: Number, default: 0 } },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const n = e, l = t, a = A(!1), i = A(!1);
    let o;
    function s() {
      clearTimeout(o), a.value = i.value = !1, l("dismiss");
    }
    return xe(() => [n.message, n.duration, n.tone, a.value, i.value], () => {
      clearTimeout(o), n.message && n.duration > 0 && !a.value && !i.value && (o = setTimeout(s, n.duration));
    }, { immediate: !0 }), Wt(() => clearTimeout(o)), (u, d) => e.message ? (f(), J(C(El), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: s,
      onMouseenter: d[0] || (d[0] = (r) => a.value = !0),
      onMouseleave: d[1] || (d[1] = (r) => a.value = !1),
      onFocusin: d[2] || (d[2] = (r) => i.value = !0),
      onFocusout: d[3] || (d[3] = (r) => i.value = !1),
      onKeydown: $t(s, ["esc"])
    }, {
      default: W(() => [
        Z(h(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : D("", !0);
  }
};
async function Cs(e, t) {
  const n = [];
  for (let l = 1; ; l++) {
    const a = await fetch("/v1/api/" + e + "/Paged?pageSize=100&pageNumber=" + l, { headers: { "X-Carvanak": "1" }, signal: t });
    if (!a.ok) throw Error();
    const i = await a.json();
    if (n.push(...i.items), n.length >= i.totalCount || !i.items.length) return n;
  }
}
function Du(e) {
  var t;
  return { value: e.id, label: [e.name, (t = e.country) == null ? void 0 : t.name].filter(Boolean).join(" · ") };
}
const DS = { class: "contacts" }, NS = { class: "op-actions" }, LS = { class: "place-actions" }, FS = { class: "op-fields" }, BS = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const n = t, l = A(""), a = A(null), i = A([]), o = A(!1), s = A(""), u = A(""), d = U(() => l.value === "Phone"), r = U(() => d.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), c = U(() => d.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), v = U(() => c.value.map((w) => ({ key: w, label: Gt(w, e.t), width: w === "address" ? 280 : 155, format: (k) => typeof k == "boolean" ? k ? e.t("بله", "Yes") : e.t("خیر", "No") : k })));
    function m(w) {
      l.value = w, a.value = null, s.value = u.value = "";
    }
    async function p(w = {}) {
      var k, $;
      if (s.value = u.value = "", a.value = { ...w, cityId: (k = w.city) == null ? void 0 : k.id }, !d.value) {
        o.value = !0;
        try {
          i.value = (await Cs("City")).map((x) => {
            var S, B, T;
            return { value: x.id, label: [x.name, (S = x.province) == null ? void 0 : S.name, (T = (B = x.province) == null ? void 0 : B.country) == null ? void 0 : T.name].filter(Boolean).join(" · ") };
          }), ($ = w.city) != null && $.id && !i.value.some((x) => x.value === w.city.id) && i.value.push({ value: w.city.id, label: w.city.name });
        } catch {
          s.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          o.value = !1;
        }
      }
    }
    async function b(w, k = !1) {
      if (!e.write || o.value || !w || k && !await bn(e.t("حذف شود؟ ", "Delete? ") + (w.number || w.title || w.address))) return;
      const $ = { customerId: e.customer.id };
      for (const x of c.value) $[x] = w[x];
      d.value || ($.cityId = w.cityId), o.value = !0;
      try {
        await nt("/v1/api/" + l.value + (w.id ? "/" + w.id : ""), k ? "delete" : w.id ? "put" : "post", k ? void 0 : Di($)), a.value = null, s.value = "", u.value = e.t("تغییر ثبت شد.", "Saved."), n("reload");
      } catch (x) {
        s.value = x.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        o.value = !1;
      }
    }
    return (w, k) => (f(), y("div", DS, [
      g("div", NS, [
        L(ot, {
          disabled: o.value,
          variant: "outline",
          onClick: k[0] || (k[0] = ($) => m("Phone"))
        }, {
          default: W(() => {
            var $;
            return [
              Z(h(e.t("تلفن‌ها", "Phones")) + " (" + h((($ = e.customer.phones) == null ? void 0 : $.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        L(ot, {
          disabled: o.value,
          variant: "outline",
          onClick: k[1] || (k[1] = ($) => m("Address"))
        }, {
          default: W(() => {
            var $;
            return [
              Z(h(e.t("نشانی‌ها", "Addresses")) + " (" + h((($ = e.customer.addresses) == null ? void 0 : $.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      a.value ? D("", !0) : (f(), J(Yl, {
        key: 0,
        message: s.value,
        tone: "danger",
        onDismiss: k[2] || (k[2] = ($) => s.value = "")
      }, null, 8, ["message"])),
      L(Yl, {
        message: u.value,
        tone: "success",
        duration: 5e3,
        onDismiss: k[3] || (k[3] = ($) => u.value = "")
      }, null, 8, ["message"]),
      l.value && (!a.value || d.value) ? (f(), J(Ol, {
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
        toolbar: W(() => [
          e.write ? (f(), J(ot, {
            key: 0,
            class: "add-action",
            disabled: o.value,
            onClick: k[4] || (k[4] = ($) => p())
          }, {
            default: W(() => [
              Z(h(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : D("", !0)
        ]),
        actions: W(({ row: $ }) => [
          g("div", LS, [
            L(zt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: o.value,
              onClick: (x) => p($)
            }, null, 8, ["label", "disabled", "onClick"]),
            L(zt, {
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
      a.value ? (f(), J(Da(d.value ? vn : "div"), Ue({ key: 2 }, d.value ? { modelValue: !0, title: r.value } : {}, {
        "onUpdate:modelValue": k[18] || (k[18] = ($) => {
          a.value = null, s.value = "";
        })
      }), {
        default: W(() => [
          g("form", {
            onSubmit: k[17] || (k[17] = Fe(($) => b(a.value), ["prevent"]))
          }, [
            s.value ? (f(), J(C(El), {
              key: 0,
              tone: "danger"
            }, {
              default: W(() => [
                Z(h(s.value), 1)
              ]),
              _: 1
            })) : D("", !0),
            g("div", FS, [
              d.value ? (f(), y(Y, { key: 0 }, [
                L(ht, {
                  modelValue: a.value.number,
                  "onUpdate:modelValue": k[5] || (k[5] = ($) => a.value.number = $),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                L(ht, {
                  modelValue: a.value.type,
                  "onUpdate:modelValue": k[6] || (k[6] = ($) => a.value.type = $),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                L(Gn, {
                  modelValue: a.value.isPrimary,
                  "onUpdate:modelValue": k[7] || (k[7] = ($) => a.value.isPrimary = $)
                }, {
                  default: W(() => [
                    Z(h(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (f(), y(Y, { key: 1 }, [
                L(ht, {
                  modelValue: a.value.title,
                  "onUpdate:modelValue": k[8] || (k[8] = ($) => a.value.title = $),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                L(Kn, {
                  modelValue: a.value.cityId,
                  "onUpdate:modelValue": k[9] || (k[9] = ($) => a.value.cityId = $),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: o.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                L(ht, {
                  modelValue: a.value.address,
                  "onUpdate:modelValue": k[10] || (k[10] = ($) => a.value.address = $),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                L(ht, {
                  modelValue: a.value.postalCode,
                  "onUpdate:modelValue": k[11] || (k[11] = ($) => a.value.postalCode = $),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                L(ht, {
                  modelValue: a.value.latitude,
                  "onUpdate:modelValue": k[12] || (k[12] = ($) => a.value.latitude = $),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                L(ht, {
                  modelValue: a.value.longitude,
                  "onUpdate:modelValue": k[13] || (k[13] = ($) => a.value.longitude = $),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                L(Gn, {
                  modelValue: a.value.isMain,
                  "onUpdate:modelValue": k[14] || (k[14] = ($) => a.value.isMain = $)
                }, {
                  default: W(() => [
                    Z(h(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              L(ht, {
                modelValue: a.value.description,
                "onUpdate:modelValue": k[15] || (k[15] = ($) => a.value.description = $),
                maxlength: "512",
                multiline: "",
                label: e.t("توضیح", "Description")
              }, null, 8, ["modelValue", "label"])
            ]),
            L(ot, {
              type: "submit",
              busy: o.value
            }, {
              default: W(() => [
                Z(h(e.t("ذخیره", "Save")), 1)
              ]),
              _: 1
            }, 8, ["busy"]),
            L(ot, {
              variant: "outline",
              disabled: o.value,
              onClick: k[16] || (k[16] = ($) => {
                a.value = null, s.value = "";
              })
            }, {
              default: W(() => [
                Z(h(e.t("انصراف", "Cancel")), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 32)
        ]),
        _: 1
      }, 16)) : D("", !0)
    ]));
  }
}, US = ["multiple", "accept", "disabled"], jS = ["disabled"], zS = {
  key: 0,
  class: "queued-files"
}, HS = ["disabled", "onClick", "aria-label"], WS = ["aria-label", "disabled"], KS = {
  key: 2,
  role: "alert"
}, ur = {
  __name: "DropFile",
  props: /* @__PURE__ */ ct({ label: String, accept: String, disabled: Boolean, limit: Number, max: { type: Number, default: 1 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, n = yt(e, "modelValue"), l = A(), a = A(!1), i = A(""), o = document.documentElement.lang === "fa";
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
        class: at(["drop-file", { over: a.value }]),
        onDragover: d[3] || (d[3] = Fe((c) => a.value = !e.disabled, ["prevent"])),
        onDragleave: d[4] || (d[4] = (c) => a.value = !1),
        onDrop: d[5] || (d[5] = Fe((c) => {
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
        }, null, 40, US),
        g("button", {
          type: "button",
          class: "drop-target",
          disabled: e.disabled,
          onClick: d[1] || (d[1] = (c) => l.value.click())
        }, [
          d[6] || (d[6] = rc('<svg aria-hidden="true" width="82" height="58" viewBox="0 0 96 66" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><ellipse cx="48" cy="56" rx="40" ry="6" fill="currentColor" opacity=".09" stroke="none"></ellipse><path d="M17 49V16q0-4 4-4h18l7 7h27q5 0 5 5v25" opacity=".6"></path><path d="M20 53l-5-23q-1-4 4-4h58q5 0 4 4l-5 23Z" fill="currentColor" fill-opacity=".08"></path><circle cx="48" cy="36" r="15" fill="var(--bg)"></circle><path d="M48 44V29m-7 7 7-7 7 7M7 14h8m-4-4v8m70-8h8m-4-4v8"></path></svg>', 1)),
          g("span", null, [
            g("strong", null, h(e.max === 1 && n.value ? n.value.name : e.label), 1),
            g("small", null, h(e.max === 1 && n.value ? Math.ceil(n.value.size / 1024).toLocaleString(o ? "fa" : "en") + " KiB" : o ? "فایل را اینجا رها کنید یا برای انتخاب کلیک کنید" : "Drop a file or click to browse"), 1)
          ])
        ], 8, jS),
        e.max > 1 && ((r = n.value) != null && r.length) ? (f(), y("div", zS, [
          (f(!0), y(Y, null, me(n.value, (c, v) => (f(), y("button", {
            key: v,
            type: "button",
            disabled: e.disabled,
            onClick: (m) => n.value = n.value.filter((p, b) => b !== v),
            "aria-label": (o ? "حذف " : "Remove ") + c.name
          }, [
            g("bdi", null, h(c.name), 1),
            L(Ne, { name: "trash" })
          ], 8, HS))), 128))
        ])) : D("", !0),
        e.max === 1 && n.value ? (f(), y("button", {
          key: 1,
          type: "button",
          class: "row-action danger",
          "aria-label": o ? "برداشتن فایل" : "Remove file",
          disabled: e.disabled,
          onClick: d[2] || (d[2] = (c) => n.value = null)
        }, [
          L(Ne, { name: "trash" })
        ], 8, WS)) : D("", !0),
        i.value ? (f(), y("small", KS, h(i.value), 1)) : D("", !0)
      ], 34);
    };
  }
}, _S = { class: "operation-date" }, GS = ["aria-label", "value", "disabled", "required"], JS = ["name", "value"], YS = {
  __name: "OperationDate",
  props: /* @__PURE__ */ ct([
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
    const t = e, n = yt(e, "modelValue"), l = A(""), a = A("");
    xe(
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
    return (o, s) => (f(), y("div", _S, [
      L(Ni, {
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
      }, null, 40, GS)) : D("", !0),
      g("input", {
        type: "hidden",
        name: e.field,
        value: n.value
      }, null, 8, JS)
    ]));
  }
}, XS = ["data-array"], ZS = ["checked", "onChange"], QS = ["disabled", "onClick"], ex = ["disabled"], tx = {
  key: 1,
  class: "wide"
}, nx = {
  key: 1,
  class: "op-fields"
}, lx = { key: 6 }, ax = {
  key: 0,
  "aria-hidden": "true",
  class: "required-mark"
}, ix = ["name", "required"], ox = ["value"], sx = ["name", "required"], rx = { value: !0 }, ux = { value: !1 }, dx = ["name", "minlength", "maxlength", "required"], cx = ["name", "type", "step", "min", "max", "required", "maxlength", "minlength", "inputmode", "dir"], ti = {
  __name: "OpField",
  props: /* @__PURE__ */ ct(["doc", "schema", "field", "t", "required", "path", "customer"], {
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
    }), a = yt(e, "modelValue"), i = U(() => gs(t.doc, t.schema) || {}), o = U(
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
        ((c = gs(t.doc, i.value.items)) == null ? void 0 : c.type) === "object" ? {} : ""
      ];
    }
    return (c, v) => {
      var p, b;
      const m = Nd("OpField", !0);
      return i.value.type === "array" ? (f(), y("fieldset", {
        key: 0,
        "data-array": e.field,
        class: "wide"
      }, [
        g("legend", null, h(C(Gt)(e.field, e.t)), 1),
        (p = i.value.items) != null && p.enum ? (f(!0), y(Y, { key: 0 }, me(i.value.items.enum, (w) => {
          var k;
          return f(), y("label", {
            key: w,
            class: "check"
          }, [
            g("input", {
              type: "checkbox",
              checked: (k = a.value) == null ? void 0 : k.includes(w),
              onChange: ($) => a.value = $.target.checked ? [...a.value || [], w] : a.value.filter((x) => x !== w)
            }, null, 40, ZS),
            Z(h(w), 1)
          ]);
        }), 128)) : (f(), y(Y, { key: 1 }, [
          (f(!0), y(Y, null, me(a.value, (w, k) => (f(), y("fieldset", {
            class: "nested-row",
            key: k
          }, [
            g("legend", null, h(e.t("ردیف", "Row")) + " " + h((k + 1).toLocaleString(e.t("fa", "en"))), 1),
            L(m, {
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
            }, h(e.t("حذف ردیف", "Remove row")), 9, QS)
          ]))), 128)),
          g("button", {
            type: "button",
            class: "link",
            disabled: ((b = a.value) == null ? void 0 : b.length) >= i.value.maxItems,
            onClick: u
          }, h(e.t("افزودن ردیف", "Add row")), 9, ex)
        ], 64))
      ], 8, XS)) : i.value.properties ? (f(), y("fieldset", tx, [
        g("legend", null, h(C(Gt)(e.field, e.t)), 1),
        a.value ? (f(), y("div", nx, [
          (f(!0), y(Y, null, me(i.value.properties, (w, k) => {
            var $;
            return f(), J(m, {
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
      ])) : e.field === "addressId" && C(n).has("customers") && e.customer !== void 0 ? (f(), J(Af, {
        key: 2,
        modelValue: a.value,
        "onUpdate:modelValue": v[1] || (v[1] = (w) => a.value = w),
        customer: e.customer,
        t: e.t,
        required: e.required
      }, null, 8, ["modelValue", "customer", "t", "required"])) : l.value ? (f(), J(vi, {
        field: e.field,
        key: l.value,
        kind: l.value,
        label: C(Gt)(e.field, e.t),
        required: e.required,
        t: e.t,
        modelValue: a.value,
        "onUpdate:modelValue": v[2] || (v[2] = (w) => a.value = w)
      }, null, 8, ["field", "kind", "label", "required", "t", "modelValue"])) : (["date", "date-time"].includes(i.value.format) || e.field === "date" && e.path.startsWith("/v1/api/Receipt")) && !o.value ? (f(), J(YS, {
        key: 4,
        modelValue: a.value,
        "onUpdate:modelValue": v[3] || (v[3] = (w) => a.value = w),
        field: e.field,
        label: C(Gt)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": i.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : i.value.format === "password" && !o.value ? (f(), J(po, {
        key: 5,
        modelValue: a.value,
        "onUpdate:modelValue": v[4] || (v[4] = (w) => a.value = w),
        name: e.field,
        label: C(Gt)(e.field, e.t) + (e.required ? " *" : ""),
        "show-label": e.t("نمایش رمز عبور", "Show password"),
        autocomplete: "new-password",
        required: e.required,
        maxlength: i.value.maxLength,
        minlength: i.value.minLength
      }, null, 8, ["modelValue", "name", "label", "show-label", "required", "maxlength", "minlength"])) : (f(), y("label", lx, [
        g("span", null, [
          Z(h(C(Gt)(e.field, e.t)), 1),
          e.required ? (f(), y("b", ax, " *")) : D("", !0)
        ]),
        o.value ? (f(), J(rt, { key: 0 }, {
          default: W(() => [
            $e(g("select", {
              name: e.field,
              "onUpdate:modelValue": v[5] || (v[5] = (w) => a.value = w),
              required: e.required
            }, [
              v[9] || (v[9] = g("option", { value: "" }, "—", -1)),
              (f(!0), y(Y, null, me(o.value, (w) => (f(), y("option", { value: w }, h(e.t(s[w] || w, w)), 9, ox))), 256))
            ], 8, ix), [
              [mt, a.value]
            ])
          ]),
          _: 1
        })) : i.value.type === "boolean" ? (f(), J(rt, { key: 1 }, {
          default: W(() => [
            $e(g("select", {
              name: e.field,
              "onUpdate:modelValue": v[6] || (v[6] = (w) => a.value = w),
              required: e.required
            }, [
              v[10] || (v[10] = g("option", { value: "" }, "—", -1)),
              g("option", rx, h(e.t("بله", "Yes")), 1),
              g("option", ux, h(e.t("خیر", "No")), 1)
            ], 8, sx), [
              [mt, a.value]
            ])
          ]),
          _: 1
        })) : ["text", "body", "description", "reason"].includes(e.field) ? $e((f(), y("textarea", {
          key: 2,
          name: e.field,
          minlength: i.value.minLength,
          maxlength: i.value.maxLength,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": v[7] || (v[7] = (w) => a.value = w),
          required: e.required
        }, null, 8, dx)), [
          [et, a.value]
        ]) : $e((f(), y("input", {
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
        }, null, 8, cx)), [
          [js, a.value]
        ])
      ]));
    };
  }
}, fx = {
  key: 0,
  role: "alert"
}, vx = {
  key: 1,
  class: "team"
}, mx = { class: "op-actions" }, px = ["disabled"], hx = { class: "op-fields" }, gx = ["disabled"], yx = ["value"], bx = ["disabled"], kx = { key: 2 }, wx = { key: 3 }, Cx = ["onClick"], Sx = ["disabled", "onClick"], xx = { key: 4 }, $x = { class: "op-actions" }, Ex = ["onClick"], Ox = { key: 5 }, Ix = { class: "op-actions" }, Nu = "/admin/api/team", Ax = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = A(), n = A(), l = A(), a = A(""), i = A(""), o = A(!1);
    async function s(c) {
      if (!o.value) {
        o.value = !0, i.value = "";
        try {
          c && await nt(Nu, "post", c), n.value = l.value = null, a.value = "", t.value = await nt(Nu);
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
      await bn(e.t("این نقش حذف شود؟", "Delete role?")) && s({ role: c, remove: !0 });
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
    return Ze(() => s()), (c, v) => {
      var m;
      return f(), y(Y, null, [
        i.value ? (f(), y("p", fx, h(i.value), 1)) : D("", !0),
        t.value ? (f(), y("div", vx, [
          g("p", null, h(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          g("div", mx, [
            g("button", {
              onClick: v[0] || (v[0] = (p) => {
                n.value = { name: "", scopes: [] }, l.value = null, a.value = "";
              })
            }, [
              L(Ne, {
                name: "plus",
                size: 16
              }),
              Z(h(e.t("نقش جدید", "New role")), 1)
            ]),
            g("button", {
              disabled: !t.value.roles.length,
              onClick: v[1] || (v[1] = (p) => u({ email: "", roleId: "", active: !0 }))
            }, [
              L(Ne, {
                name: "plus",
                size: 16
              }),
              Z(h(e.t("همکار جدید", "Add staff")), 1)
            ], 8, px)
          ]),
          n.value ? (f(), y("form", {
            key: 0,
            onSubmit: v[5] || (v[5] = Fe((p) => s({ role: n.value }), ["prevent"]))
          }, [
            g("label", null, [
              Z(h(e.t("نام نقش", "Role name")), 1),
              $e(g("input", {
                required: "",
                "onUpdate:modelValue": v[2] || (v[2] = (p) => n.value.name = p),
                name: "roleName",
                maxlength: "60"
              }, null, 512), [
                [
                  et,
                  n.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            g("div", hx, [
              (f(!0), y(Y, null, me(t.value.available, (p) => (f(), J(Gn, {
                class: "check",
                key: p,
                modelValue: n.value.scopes,
                "onUpdate:modelValue": v[3] || (v[3] = (b) => n.value.scopes = b),
                value: p
              }, {
                default: W(() => [
                  Z(h(e.t(
                    (p.endsWith(".read") ? "خواندن " : "نوشتن ") + (r[p.split(".")[0]] || p),
                    p
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (f(!0), y(Y, null, me(n.value.scopes.filter((p) => !t.value.available.includes(p)), (p) => (f(), y("small", null, h(p) + " · " + h(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            g("button", {
              disabled: o.value || !n.value.scopes.length
            }, [
              L(Ne, {
                name: "badge-check",
                size: 16
              }),
              Z(h(e.t("ذخیره نقش", "Save role")), 1)
            ], 8, gx),
            g("button", {
              type: "button",
              class: "link",
              onClick: v[4] || (v[4] = (p) => n.value = null)
            }, h(e.t("لغو", "Cancel")), 1)
          ], 32)) : D("", !0),
          l.value ? (f(), y("form", {
            key: 1,
            onSubmit: v[11] || (v[11] = Fe((p) => s({ member: l.value, password: a.value }), ["prevent"]))
          }, [
            g("label", null, [
              Z(h(e.t("ایمیل همکار", "Staff email")), 1),
              $e(g("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": v[6] || (v[6] = (p) => l.value.email = p)
              }, null, 512), [
                [
                  et,
                  l.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            L(po, {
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
              Z(h(e.t("نقش", "Role")), 1),
              L(rt, null, {
                default: W(() => [
                  $e(g("select", {
                    name: "roleId",
                    "onUpdate:modelValue": v[8] || (v[8] = (p) => l.value.roleId = p),
                    required: ""
                  }, [
                    v[12] || (v[12] = g("option", { value: "" }, "—", -1)),
                    (f(!0), y(Y, null, me(t.value.roles, (p) => (f(), y("option", {
                      value: p.id
                    }, h(p.name), 9, yx))), 256))
                  ], 512), [
                    [mt, l.value.roleId]
                  ])
                ]),
                _: 1
              })
            ]),
            L(Gn, {
              kind: "switch",
              modelValue: l.value.active,
              "onUpdate:modelValue": v[9] || (v[9] = (p) => l.value.active = p)
            }, {
              default: W(() => [
                Z(h(e.t("دسترسی فعال", "Enabled")), 1)
              ]),
              _: 1
            }, 8, ["modelValue"]),
            g("button", { disabled: o.value }, [
              L(Ne, {
                name: "badge-check",
                size: 16
              }),
              Z(h(e.t("ذخیره همکار", "Save staff")), 1)
            ], 8, bx),
            g("button", {
              type: "button",
              class: "link",
              onClick: v[10] || (v[10] = (p) => {
                l.value = null, a.value = "";
              })
            }, h(e.t("لغو", "Cancel")), 1)
          ], 32)) : D("", !0),
          !t.value.roles.length && !n.value ? (f(), y("p", kx, h(e.t("برای افزودن همکار، ابتدا یک نقش بسازید و دسترسی‌های آن را مشخص کنید.", "Create a role before adding staff.")), 1)) : D("", !0),
          t.value.roles.length ? (f(), y("h3", wx, h(e.t("نقش‌ها", "Roles")), 1)) : D("", !0),
          (f(!0), y(Y, null, me(t.value.roles, (p) => (f(), y("div", {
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
              L(Ne, {
                name: "pencil",
                size: 16
              }),
              Z(h(e.t("ویرایش نقش", "Edit role")), 1)
            ], 8, Cx),
            g("button", {
              class: "link",
              disabled: o.value || t.value.members.some((b) => b.roleId === p.id),
              onClick: (b) => d(p)
            }, [
              L(Ne, {
                name: "trash",
                size: 16
              }),
              Z(h(e.t("حذف نقش", "Remove role")), 1)
            ], 8, Sx)
          ]))), 128)),
          t.value.members.length ? (f(), y("h3", xx, h(e.t("همکاران", "Staff")), 1)) : D("", !0),
          (f(!0), y(Y, null, me(t.value.members, (p) => {
            var b;
            return f(), y("div", $x, [
              g("bdi", null, h(p.email), 1),
              Z(h((b = t.value.roles.find((w) => w.id === p.roleId)) == null ? void 0 : b.name) + " · " + h(p.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              g("button", {
                class: "link",
                onClick: (w) => u(p)
              }, [
                L(Ne, {
                  name: "pencil",
                  size: 16
                }),
                Z(h(e.t("ویرایش همکار", "Edit staff")), 1)
              ], 8, Ex)
            ]);
          }), 256)),
          (m = t.value.events) != null && m.length ? (f(), y("details", Ox, [
            g("summary", null, h(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (f(!0), y(Y, null, me(t.value.events, (p) => {
              var b;
              return f(), y("div", Ix, [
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
}, Px = ["id"], Tx = { key: 0 }, Vx = {
  key: 1,
  class: "session-bar"
}, Rx = { class: "list-tools" }, qx = {
  key: 0,
  class: "resource-bar"
}, Mx = ["disabled", "aria-label"], Dx = { value: "" }, Nx = { value: "wallet" }, Lx = { value: "checkout" }, Fx = {
  key: 1,
  class: "resource-bar"
}, Bx = ["value", "disabled", "aria-label"], Ux = ["value"], jx = { class: "op-actions" }, zx = ["aria-expanded"], Hx = ["disabled"], Wx = { class: "op-actions" }, Kx = ["data-method"], _x = { class: "action-heading" }, Gx = { key: 0 }, Jx = ["value", "disabled"], Yx = ["value"], Xx = ["disabled"], Zx = {
  key: 0,
  class: "wide"
}, Qx = {
  key: 1,
  class: "wide",
  role: "status"
}, e$ = { key: 0 }, t$ = { key: 0 }, n$ = { key: 0 }, l$ = {
  key: 4,
  class: "dt server-footer"
}, a$ = { class: "dt-foot" }, i$ = {
  key: 0,
  class: "page-size"
}, o$ = ["disabled"], s$ = ["value"], r$ = { "aria-live": "polite" }, u$ = {
  key: 3,
  class: "op-actions"
}, d$ = ["onClick"], c$ = {
  key: 4,
  role: "status"
}, f$ = ["href"], v$ = {
  key: 10,
  role: "note"
}, m$ = {
  key: 11,
  class: "op-actions"
}, p$ = ["data-action", "disabled", "onClick"], zo = "/v1/api/Receipt/BasedOnInvoice", h$ = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    var kt;
    const t = e, n = t.t, l = At(), a = At([]), i = A(""), o = A({}), s = A({}), u = At(), d = At(), r = A(!1), c = A(""), v = A(""), m = A(!1), p = A(), b = A(), w = A(), k = document.querySelector("#app").dataset.grants.split(" "), $ = k.includes("owner"), x = $ || k.includes(t.module + ".write"), S = U(() => a.value.find((_) => _.key === i.value)), B = new Set((kt = document.querySelector("#app").dataset.pages) == null ? void 0 : kt.split(/\s+/)), T = U(() => {
      var _;
      return ((_ = S.value) == null ? void 0 : _.path) === "/v1/api/Order/WalletTopUps";
    }), N = U(() => {
      var _;
      return ((_ = S.value) == null ? void 0 : _.key) === "post /v1/api/Invoice" && B.has("customers") && B.has("inventory");
    }), q = A(!1), V = A(!1), K = U(() => a.value.find((_) => _.path === t.home && _.method === "get") || a.value.find((_) => _.method === "get")), te = U(() => a.value.filter((_) => _.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|WalletTopUps|Invoice|Receipt|issue|Send)$/.test(_.path))), Q = U(() => a.value.filter((_) => _.method === "get" && (t.module === "referral" ? _.path.endsWith("/search") : _.path.endsWith("/Paged") && (t.module === "catalog" ? ["Item", "Unit", "Price", "Currency", "SaleType", "Stock"] : t.module === "customer" ? ["Customer", "CustomerCategory", "RealCustomer", "LegalCustomer", "Phone", "Address"] : []).includes(_.resource)))), ie = U(() => Q.value.includes(S.value)), X = A(), G = U(() => {
      var _;
      return ((_ = S.value) == null ? void 0 : _.path) === "/v1/api/Receipt" && S.value.method === "post";
    }), ae = U(() => {
      var _, M;
      return ((_ = S.value) == null ? void 0 : _.path) === zo && ((M = X.value) == null ? void 0 : M.id);
    }), j = U(() => {
      var _, M;
      return Number(((_ = s.value) == null ? void 0 : _.discount) || 0) + (((M = s.value) == null ? void 0 : M.drafts) || []).reduce((H, F) => H + Number(F.amount || 0), 0);
    }), I = U(() => {
      var _;
      return (ae.value || G.value) && (!((_ = s.value.drafts) != null && _.length) || s.value.drafts.some((M) => {
        var H, F;
        return !((H = M.number) != null && H.trim()) || !((F = M.bankAccountId) != null && F.trim()) || !M.date || !(M.amount > 0);
      }) || !s.value.date || ae.value && j.value !== Number(X.value.netPrice) || G.value && !s.value.customerId && !s.value.phoneNumber);
    }), P = {
      "/v1/api/Coupons": { put: "/v1/api/Coupons/{code}" },
      "/referrer-types/search": { put: "/referrer-types/update", post: "/referrer-types/create" }
    };
    function E(_) {
      var F, oe;
      const M = (F = S.value) == null ? void 0 : F.path;
      if (!M || S.value.method !== "get") return;
      const H = ((oe = P[M]) == null ? void 0 : oe[_]) || (ie.value && M.endsWith("/Paged") ? M.replace("/Paged", _ === "put" ? "/{id}" : "") : null);
      return a.value.find((Je) => Je.method === _ && Je.path === H);
    }
    const O = U(() => E("put")), ne = U(() => E("post"));
    function Be(_) {
      const M = Q.value.find((H) => H.key === _);
      !M || r.value || (q.value = !1, Se.value = void 0, fe(M), He());
    }
    function De(_, M) {
      Ge();
      const H = Object.values(_.schema.properties || {});
      V.value = _.method !== "get" && !_.binary && _.schema.type !== "array" && H.length + _.params.length <= 5 && !H.some((F) => F.$ref || ["object", "array"].includes(F.type)), fe(_, M);
    }
    const Se = A();
    function Ge() {
      var _;
      ee.value && ((_ = S.value) == null ? void 0 : _.method) === "get" && (Se.value = { key: i.value, params: { ...o.value } });
    }
    async function Ee() {
      const _ = Le.value;
      try {
        const M = await nt("/v1/api/Customer/" + encodeURIComponent(_.id));
        if (Le.value !== _) return;
        d.value ? d.value = M : u.value = M;
      } catch {
        c.value = n("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function Ie() {
      if (r.value) return;
      V.value = q.value = !1;
      const _ = Se.value;
      Se.value = void 0, _ ? (fe(a.value.find((M) => M.key === _.key)), o.value = _.params, He()) : K.value && (fe(K.value), He());
    }
    const he = U(() => {
      var oe, Je;
      const _ = Le.value;
      if (!_) return [];
      const M = _.orderId || (t.module === "order" ? _.id : null), H = _.invoiceId || (t.module === "invoice" ? _.id : null), F = _.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          M,
          n("سفارش مرتبط", "Linked order")
        ],
        [
          "customers",
          "/v1/api/Customer/{id}",
          "id",
          F,
          n("پرونده مشتری", "Customer record")
        ],
        [
          "invoices",
          "/v1/api/Invoice/{id}",
          "id",
          H,
          n("فاکتور مرتبط", "Linked invoice")
        ],
        [
          "invoices",
          "/v1/api/Invoice/Paged",
          "orderId",
          M,
          n("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((Je = (oe = S.value) == null ? void 0 : oe.resource) != null && Je.endsWith("Customer")) ? _.id : null,
          n("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([ft, , , Ke]) => Ke && ft !== t.anchor && document.getElementById(ft));
    });
    let ue;
    function ve([_, M, H, F]) {
      const oe = document.getElementById(_);
      oe && (location.hash && (location.hash = _), oe.dispatchEvent(
        new CustomEvent("record", { detail: { path: M, key: H, value: F } })
      ), oe.scrollIntoView({ block: "start" }));
    }
    function R() {
      if (!ue || r.value) return;
      const { path: _, key: M, value: H } = ue;
      ue = null;
      const F = a.value.find((oe) => oe.method === "get" && oe.path === _);
      F && (fe(F), o.value[M] = H, He());
    }
    function z(_) {
      r.value || (ue = _.detail, w.value.open ? R() : w.value.open = !0);
    }
    Ze(() => w.value.addEventListener("record", z)), Ot(() => {
      ue = null;
    });
    const ee = U(() => {
      const _ = u.value;
      return Array.isArray(_) ? _ : Array.isArray(_ == null ? void 0 : _.items) && !_.id && !_.ticket ? _.items : Array.isArray(_ == null ? void 0 : _.keys) ? _.keys : null;
    }), ce = A({}), se = U(
      () => {
        var _;
        return ((_ = ee.value) == null ? void 0 : _.map((M, H) => ({
          ...M,
          ...Object.fromEntries(["item", "currency", "saleType", "unit", "category", "city", "province", "country", "primaryUnit", "secondaryUnit"].filter((F) => {
            var oe, Je;
            return ((oe = M[F]) == null ? void 0 : oe.title) || ((Je = M[F]) == null ? void 0 : Je.name);
          }).map((F) => [F, M[F].title || M[F].name])),
          ...t.module === "referral" && M.typeId ? { referralType: ce.value[M.typeId] || "—" } : {},
          _idx: H
        }))) || [];
      }
    ), re = U(() => {
      const _ = Array.from(new Set(se.value.flatMap((H) => Object.keys(H)))).filter(
        (H) => H !== "_idx" && !(["referral", "customer", "discount", "invoice", "order", "payment", "catalog", "licensing"].includes(t.module) && (/Id$/.test(H) || H === "id")) && !(t.module === "payment" && ["callbackUrl", "returnUrl"].includes(H)) && se.value.some((F) => F[H] != null && typeof F[H] != "object")
      ), M = [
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
      return [...new Set(M.concat(_))].filter((H) => _.includes(H)).map((H) => {
        var F;
        return {
          key: H,
          label: Gt(H, n),
          width: 150,
          type: typeof ((F = se.value.find((oe) => oe[H] != null)) == null ? void 0 : F[H]) == "number" ? "number" : "text",
          format: (oe) => oe == null || oe === "" ? "—" : t.module === "licensing" && H === "status" ? n({ Active: "فعال", Suspended: "معلق", Revoked: "باطل‌شده", Expired: "منقضی" }[oe] || oe, oe) : t.module === "payment" && H === "provider" ? { 1: n("سپ", "SEP"), 2: n("ایران تراکنش", "Iran Tarakonesh") }[oe] || oe : t.module === "payment" && H === "status" ? [null, n("ایجادشده", "Created"), n("در انتظار", "Pending"), n("موفق", "Succeeded"), n("ناموفق", "Failed"), n("لغوشده", "Cancelled"), n("منقضی", "Expired")][oe] || oe : H === "customerType" && [1, 2].includes(Number(oe)) ? Number(oe) === 1 ? n("حقیقی", "Individual") : n("حقوقی", "Company") : typeof oe == "boolean" ? oe ? n("بله", "Yes") : n("خیر", "No") : /At(Utc)?$/.test(H) && typeof oe == "string" && Number.isFinite(Date.parse(oe)) ? new Date(oe).toLocaleString(n("fa-IR", "en"), { dateStyle: "short", timeStyle: "short" }) : t.module === "referral" && H === "status" && ["settled", "accrued", "cancelled"].includes(oe) ? n({ settled: "تسویه‌شده", accrued: "در انتظار تسویه", cancelled: "لغوشده" }[oe], oe) : t.module === "referral" && H === "status" && [1, 2].includes(oe) ? oe === 1 ? n("فعال", "Active") : n("معلق", "Suspended") : oe
        };
      });
    }), be = U(() => {
      var _, M, H;
      return ((H = (M = (_ = l.value) == null ? void 0 : _.servers) == null ? void 0 : M[0]) == null ? void 0 : H.url) || "";
    }), ye = U(
      () => a.value.filter(
        (_) => {
          var M, H, F, oe, Je, ft, Ke, je, wt, ln;
          return _.path === zo && ((M = S.value) == null ? void 0 : M.resource) === "Invoice" && S.value.method === "get" && ((H = Le.value) == null ? void 0 : H.id) && !Le.value.isPaid && Le.value.netPrice > 0 || _.resource === ((F = S.value) == null ? void 0 : F.resource) && _ !== S.value && (_.path.includes("{") || _.params.some((Pe) => Pe.name === "id") || ((oe = _.schema.properties) == null ? void 0 : oe.id) || ((Je = _.schema.properties) == null ? void 0 : Je.paymentId)) && !(t.module === "order" && _.path.endsWith((ft = Le.value) != null && ft.closed ? "/Close" : "/Unclose")) && !(t.module === "licensing" && ((Ke = Le.value) == null ? void 0 : Ke.status) === "Revoked" && _.method !== "get") && !(t.module === "licensing" && (_.path.endsWith("/resume") && ((je = Le.value) == null ? void 0 : je.status) !== "Suspended" || _.path.endsWith("/suspend") && ((wt = Le.value) == null ? void 0 : wt.status) !== "Active")) && !(_.path.startsWith("/attributions/") && ((ln = Le.value) == null ? void 0 : ln.status) !== "accrued") && !_.path.endsWith("/upload") && !_.path.endsWith("/download");
        }
      )
    ), ge = A(!1), de = A({}), Ae = U(() => {
      var _;
      return ((_ = S.value) == null ? void 0 : _.method) === "get" ? S.value.params.filter((M) => M.in === "query" && !["pageSize", "pageNumber", "purpose"].includes(M.name)) : [];
    }), we = U(() => Ae.value.filter((_) => o.value[_.name] != null && o.value[_.name] !== ""));
    function Re(_ = !1) {
      const M = { ...o.value };
      for (const { name: H } of Ae.value) M[H] = _ ? void 0 : de.value[H];
      le.value && (M.pageNumber = 1), o.value = M, ge.value = !1, He();
    }
    const Oe = U(() => Number(o.value.pageNumber) || 1), le = U(
      () => {
        var _;
        return (_ = S.value) == null ? void 0 : _.params.some((M) => M.name === "pageNumber");
      }
    ), pe = U(
      () => {
        var _, M, H;
        return ((_ = u.value) == null ? void 0 : _.hasNext) ?? (((M = u.value) == null ? void 0 : M.totalCount) != null ? Oe.value * (u.value.pageSize || o.value.pageSize || 20) < u.value.totalCount : ((H = ee.value) == null ? void 0 : H.length) >= (o.value.pageSize || 20));
      }
    );
    function fe(_, M) {
      var H, F, oe, Je, ft;
      if (_) {
        X.value = M, i.value = _.key, o.value = t.module === "payment" && _ === K.value ? { purpose: "" } : {}, s.value = _.schema.type === "array" ? [] : {}, u.value = d.value = b.value = p.value = void 0, c.value = v.value = "";
        for (const Ke of _.params) {
          const je = (M == null ? void 0 : M[Ke.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local", includeInactive: t.module === "catalog" ? !0 : void 0 }[Ke.name];
          je != null && (o.value[Ke.name] = je);
        }
        if (G.value) {
          const Ke = /* @__PURE__ */ new Date(), je = new Date(Ke.getTime() - Ke.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
          s.value = { date: je, idempotencyKey: crypto.randomUUID(), drafts: [{ date: je }] };
        }
        if ((H = _.schema.properties) != null && H.tenantId && (s.value.tenantId = "local"), M) {
          if (_.method === "put" && !_.path.endsWith("/Status") || _.path === "/licenses/amend")
            for (const Ke in _.schema.properties)
              M[Ke] != null && (s.value[Ke] = JSON.parse(JSON.stringify(M[Ke])));
          if (_.method === "put") for (const Ke of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit", "currency", "saleType", "item", "unit", "customer"])
            (F = _.schema.properties) != null && F[Ke + "Id"] && ((oe = M[Ke]) != null && oe.id) && (s.value[Ke + "Id"] = M[Ke].id);
          if ((Je = _.schema.properties) != null && Je.id && (s.value.id = M.id), _.path === zo) {
            const Ke = /* @__PURE__ */ new Date(), je = new Date(Ke.getTime() - Ke.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
            s.value = { invoiceId: M.id, date: je, discount: 0, drafts: [{ date: je, amount: M.netPrice }] };
          }
          (ft = _.schema.properties) != null && ft.paymentId && (s.value.paymentId = M.id), _.path === "/tickets/reply" && (b.value = M.id), _.method === "get" && _.params.every((Ke) => !Ke.required || o.value[Ke.name]) && He(), w.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function Te(_) {
      if (m.value = _.target.open, !m.value) {
        Se.value = void 0, V.value = q.value = !1, d.value = u.value = void 0, p.value = null, o.value = {}, s.value = {};
        return;
      }
      if (r.value) return;
      if (!l.value)
        try {
          l.value = await nt("/admin/docs/" + t.module + "/openapi.json"), a.value = t0(l.value, t.module, n, x, $, t.anchor);
        } catch {
          c.value = n(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (ue) {
        R();
        return;
      }
      const M = a.value.find((H) => H.path === t.home && H.method === "get") || a.value.find((H) => H.method === "get");
      fe(M), M && await He();
    }
    function qe(_) {
      let M = _.path;
      const H = new URLSearchParams();
      for (const F of _.params) {
        const oe = o.value[F.name];
        if (F.in === "path") {
          if (!oe || [".", ".."].includes(oe) || /[/?#\\]/.test(oe))
            throw Error(n("شناسه را بررسی کنید.", "Check the identifier."));
          M = M.replace("{" + F.name + "}", encodeURIComponent(oe));
        } else oe != null && oe !== "" && H.set(F.name, oe);
      }
      return _.path === "/tickets/search" && H.set("preview", "1"), be.value + M + (H.size ? "?" + H : "");
    }
    async function He() {
      var M, H, F, oe, Je;
      if (r.value) return;
      const _ = S.value;
      if (!I.value) {
        if (_.binary && !p.value) {
          c.value = n("فایل را انتخاب کنید.", "Choose a file.");
          return;
        }
        if (!(_.method !== "get" && !await bn(
          [
            _.title,
            T.value ? s.value.phoneNumber : ((M = X.value) == null ? void 0 : M.serialNumber) || ((H = X.value) == null ? void 0 : H.number) || ((F = X.value) == null ? void 0 : F.code) || o.value.id || s.value.id || s.value.paymentId || s.value.code,
            _.path === "/licenses/renew" && !s.value.expiresAtUtc ? n("با تاریخ خالی مجوز بدون انقضا خواهد بود.", "An empty date removes expiry.") : "",
            _.path.startsWith("/attributions/") && X.value ? n("کمیسیون", "Commission") + " " + Number(X.value.commission).toLocaleString(n("fa", "en")) + " " + (s.value.settlementRef || "") : "",
            G.value ? j.value.toLocaleString(n("fa", "en")) : "",
            ae.value ? n("با ثبت رسید، فاکتور تسویه می‌شود.", "This receipt settles the invoice.") : "",
            s.value.broadcast ? n("ارسال به همه", "Broadcast to everyone") : "",
            n("تغییر ثبت شود؟", "Apply this change?")
          ].filter(Boolean).join(" · "),
          _.method === "delete"
        ))) {
          r.value = !0, c.value = v.value = "", u.value = d.value = void 0;
          try {
            let ft = Di(s.value);
            _.binary && (ft = p.value), _.path === "/tickets/reply" && ((oe = p.value) != null && oe.length) && (ft.attachments = await Fw(be.value, ft.id, p.value));
            const Ke = await nt(
              qe(_),
              _.method,
              _.method === "get" ? void 0 : ft
            );
            if (!m.value) return;
            if (u.value = Ke, t.module === "referral" && _.path === "/referrers/search" && nt(be.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((je) => {
              ce.value = Object.fromEntries(((je == null ? void 0 : je.items) || []).map((wt) => [wt.id, wt.name]));
            }).catch(() => {
            }), _.method !== "get")
              if (V.value = !1, v.value = n("عملیات انجام شد.", "Saved."), Se.value && a.value.some((je) => je.key === Se.value.key && (Q.value.includes(je) || P[je.path]) && je.resource === _.resource) && ["put", "post"].includes(_.method)) {
                const je = Se.value;
                Se.value = void 0, q.value = !1, fe(a.value.find((wt) => wt.key === je.key)), o.value = je.params, u.value = await nt(qe(S.value)), v.value = n("تغییر ثبت شد.", "Saved.");
              } else if (G.value) {
                fe(K.value);
                try {
                  u.value = await nt(qe(K.value)), v.value = n("رسید مستقل ثبت شد.", "Standalone receipt saved.");
                } catch {
                  c.value = n("رسید ثبت شد. فهرست را دوباره باز کنید.", "Receipt saved. Reopen the list.");
                }
              } else if (ae.value) {
                const je = X.value.id, wt = a.value.find((ln) => ln.method === "get" && ln.path === "/v1/api/Invoice/{id}");
                if (wt) {
                  fe(wt), o.value.id = je;
                  try {
                    u.value = await nt(qe(wt)), v.value = n("رسید ثبت شد.", "Receipt recorded.");
                  } catch {
                    c.value = n("رسید ثبت شد. فاکتور را دوباره باز کنید.", "Receipt saved. Reopen the invoice.");
                  }
                }
              } else if ((Je = X.value) != null && Je.id && (t.module === "order" && _.path.startsWith("/v1/api/Order/{id}") && _.method !== "delete" || t.module === "licensing" && _.path.startsWith("/licenses/"))) {
                const je = X.value.id, wt = a.value.find((ln) => ln.method === "get" && ln.path === (t.module === "order" ? "/v1/api/Order/{id}" : "/licenses/find"));
                if (wt) {
                  fe(wt), o.value.id = je;
                  try {
                    u.value = await nt(qe(wt)), v.value = n("تغییر ثبت شد.", "Saved.");
                  } catch {
                    c.value = n("تغییر ثبت شد. فهرست را دوباره باز کنید.", "Saved. Reopen the list.");
                  }
                }
              } else if ((["/v1/api/Invoice", "/v1/api/Invoice/BasedOnQuotation", "/v1/api/Invoice/BasedOnOrder"].includes(_.path) || T.value) && (Ke != null && Ke.id)) {
                const je = a.value.find((wt) => wt.method === "get" && wt.path === (T.value ? "/v1/api/Order/{id}" : "/v1/api/Invoice/{id}"));
                if (je) {
                  fe(je), o.value.id = Ke.id;
                  try {
                    u.value = await nt(qe(je));
                  } catch {
                    c.value = n("سند ثبت شد. نمایش سند ممکن نشد. فهرست را باز کنید.", "Document saved. Open the list to retry viewing it.");
                  }
                }
              } else _.path === "/tickets/reply" ? (fe(a.value.find((je) => je.path === "/tickets/find")), o.value.id = ft.id, u.value = await nt(qe(S.value))) : Ke || (fe(
                a.value.find((je) => je.path === t.home && je.method === "get") || a.value.find((je) => je.method === "get")
              ), u.value = await nt(qe(S.value)), v.value = n("تغییر ثبت شد.", "Saved."));
          } catch (ft) {
            c.value = {
              401: n("دوباره وارد شوید.", "Please sign in again."),
              403: n("اجازه این عملیات را ندارید.", "Access denied."),
              404: n("موردی پیدا نشد.", "Not found."),
              409: n("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
            }[ft.status] || ft.message || n("درخواست انجام نشد.", "Request failed.");
          } finally {
            r.value = !1;
          }
        }
      }
    }
    function Ye(_) {
      o.value.pageNumber = Oe.value + _, He();
    }
    function dt(_) {
      Ge(), d.value = ee.value[_._idx];
      const M = ye.value.find(
        (H) => H.method === "get" && (H.path.endsWith("/{id}") || H.path.endsWith("/find"))
      );
      M && d.value.id && fe(M, d.value);
    }
    const pt = U(() => S.value && (S.value !== K.value && !ie.value || !!d.value)), Le = U(
      () => {
        var _, M, H;
        return d.value || ((_ = u.value) == null ? void 0 : _.ticket) || ((M = u.value) != null && M.id || (H = u.value) != null && H.code ? u.value : null);
      }
    );
    return (_, M) => {
      var H, F, oe, Je, ft, Ke, je, wt, ln;
      return f(), y("details", {
        ref_key: "root",
        ref: w,
        class: "op",
        id: e.anchor,
        onToggle: Fe(Te, ["self"])
      }, [
        g("summary", null, [
          Z(h(e.title) + " ", 1),
          C(x) ? D("", !0) : (f(), y("small", Tx, h(C(n)("فقط خواندن", "Read only")), 1)),
          pt.value ? (f(), J(ot, {
            key: 1,
            class: "return-list",
            "icon-label": C(n)("بازگشت به فهرست", "Back to list"),
            disabled: r.value,
            onClick: Fe(Ie, ["stop", "prevent"])
          }, {
            default: W(() => [
              L(Ne, { name: "chevron-left" })
            ]),
            _: 1
          }, 8, ["icon-label", "disabled"])) : D("", !0)
        ]),
        m.value ? (f(), y(Y, { key: 0 }, [
          e.module === "identity" ? (f(), J(Ax, {
            key: 0,
            t: C(n)
          }, null, 8, ["t"])) : D("", !0),
          L(Yl, {
            message: c.value,
            tone: "danger",
            onDismiss: M[0] || (M[0] = (Pe) => c.value = "")
          }, null, 8, ["message"]),
          L(Yl, {
            message: v.value,
            tone: "success",
            duration: 5e3,
            onDismiss: M[1] || (M[1] = (Pe) => v.value = "")
          }, null, 8, ["message"]),
          e.module === "identity" && S.value === K.value && !q.value ? (f(), y("div", Vx, [
            g("span", null, h(C(n)("نشست‌های فعال مالک", "Active owner sessions")) + " · " + h(((H = u.value) == null ? void 0 : H.activeSessions) ?? "–"), 1),
            C(x) && ((F = u.value) == null ? void 0 : F.activeSessions) > 1 ? (f(), y("button", {
              key: 0,
              onClick: M[2] || (M[2] = (Pe) => De(a.value.find((_e) => _e.path === "/admin/api/sessions/others")))
            }, [
              L(Ne, { name: "log-out" }),
              Z(h(C(n)("خروج سایر نشست‌ها", "End other sessions")), 1)
            ])) : D("", !0)
          ])) : D("", !0),
          S.value ? (f(), y(Y, { key: 2 }, [
            g("div", Rx, [
              e.module === "payment" && S.value === K.value && !d.value ? (f(), y("div", qx, [
                L(rt, null, {
                  default: W(() => [
                    $e(g("select", {
                      "onUpdate:modelValue": M[3] || (M[3] = (Pe) => o.value.purpose = Pe),
                      disabled: r.value,
                      "aria-label": C(n)("نوع پرداخت", "Payment purpose"),
                      onChange: M[4] || (M[4] = (Pe) => Ye(1 - Oe.value))
                    }, [
                      g("option", Dx, h(C(n)("همهٔ پرداخت‌ها", "All payments")), 1),
                      g("option", Nx, h(C(n)("شارژ کیف پول", "Wallet top-ups")), 1),
                      g("option", Lx, h(C(n)("خرید", "Checkout")), 1)
                    ], 40, Mx), [
                      [mt, o.value.purpose]
                    ])
                  ]),
                  _: 1
                })
              ])) : D("", !0),
              ie.value && !d.value ? (f(), y("div", Fx, [
                L(rt, null, {
                  default: W(() => [
                    g("select", {
                      class: "resource-list",
                      value: i.value,
                      disabled: r.value,
                      "aria-label": C(n)("نوع فهرست", "List type"),
                      onChange: M[5] || (M[5] = (Pe) => Be(Pe.target.value))
                    }, [
                      (f(!0), y(Y, null, me(Q.value, (Pe) => (f(), y("option", {
                        key: Pe.key,
                        value: Pe.key
                      }, h(Pe.title), 9, Ux))), 128))
                    ], 40, Bx)
                  ]),
                  _: 1
                }),
                ne.value && !te.value.includes(ne.value) ? (f(), J(ot, {
                  key: 0,
                  class: "add-action",
                  disabled: r.value,
                  onClick: M[6] || (M[6] = (Pe) => De(ne.value))
                }, {
                  default: W(() => [
                    L(Ne, { name: "plus" }),
                    Z(h(ne.value.title), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"])) : D("", !0)
              ])) : D("", !0),
              g("div", jx, [
                pt.value ? D("", !0) : (f(), y(Y, { key: 0 }, [
                  (f(!0), y(Y, null, me(ie.value && S.value !== K.value ? te.value.filter((Pe) => Pe === ne.value) : te.value, (Pe) => (f(), J(ot, {
                    class: "add-action",
                    key: Pe.key,
                    disabled: r.value,
                    onClick: (_e) => De(Pe)
                  }, {
                    default: W(() => [
                      L(Ne, {
                        name: "plus",
                        size: 16
                      }),
                      Z(h(Pe.title), 1)
                    ]),
                    _: 2
                  }, 1032, ["disabled", "onClick"]))), 128)),
                  g("button", {
                    type: "button",
                    class: "link advanced",
                    "aria-expanded": q.value,
                    onClick: M[7] || (M[7] = (Pe) => q.value = !q.value)
                  }, h(C(n)("عملیات پیشرفته", "Advanced actions")), 9, zx)
                ], 64))
              ]),
              !pt.value && !q.value && Ae.value.length ? (f(), y("button", {
                key: 2,
                class: "server-filter",
                disabled: r.value,
                onClick: M[8] || (M[8] = (Pe) => {
                  de.value = { ...o.value }, ge.value = !0;
                })
              }, [
                L(Ne, { name: "funnel" }),
                Z(h(C(n)("فیلتر", "Filter")) + " " + h(we.value.length || ""), 1)
              ], 8, Hx)) : D("", !0)
            ]),
            ge.value ? (f(), J(vn, {
              key: 0,
              modelValue: ge.value,
              "onUpdate:modelValue": M[11] || (M[11] = (Pe) => ge.value = Pe),
              drawer: "",
              title: C(n)("فیلتر همهٔ صفحات", "Filter all pages")
            }, {
              default: W(() => [
                g("form", {
                  class: "server-query",
                  onSubmit: M[10] || (M[10] = Fe((Pe) => Re(), ["prevent"]))
                }, [
                  (f(!0), y(Y, null, me(Ae.value, (Pe) => (f(), J(ti, {
                    key: Pe.name,
                    schema: Pe.schema,
                    doc: l.value,
                    field: Pe.name,
                    modelValue: de.value[Pe.name],
                    "onUpdate:modelValue": (_e) => de.value[Pe.name] = _e,
                    path: S.value.path,
                    t: C(n)
                  }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]))), 128)),
                  g("div", Wx, [
                    L(ot, { type: "submit" }, {
                      default: W(() => [
                        Z(h(C(n)("اعمال فیلتر", "Apply")), 1)
                      ]),
                      _: 1
                    }),
                    g("button", {
                      type: "button",
                      class: "link",
                      onClick: M[9] || (M[9] = (Pe) => Re(!0))
                    }, h(C(n)("پاک کردن", "Clear")), 1)
                  ])
                ], 32)
              ]),
              _: 1
            }, 8, ["modelValue", "title"])) : D("", !0),
            (f(), J(Da(V.value ? vn : "div"), Ue(V.value ? { modelValue: !0, title: S.value.title } : {}, {
              "onUpdate:modelValue": M[17] || (M[17] = (Pe) => {
                Pe || Ie();
              })
            }), {
              default: W(() => {
                var Pe;
                return [
                  V.value && c.value ? (f(), J(C(El), {
                    key: 0,
                    tone: "danger"
                  }, {
                    default: W(() => [
                      Z(h(c.value), 1)
                    ]),
                    _: 1
                  })) : D("", !0),
                  $e(g("form", {
                    class: "action-form",
                    "data-method": S.value.method,
                    onSubmit: Fe(He, ["prevent"])
                  }, [
                    g("div", _x, [
                      g("strong", null, [
                        Z(h(S.value.title) + " ", 1),
                        X.value ? (f(), y("bdi", Gx, h(X.value.serialNumber || X.value.number || X.value.code || X.value.title || X.value.name), 1)) : D("", !0)
                      ]),
                      g("span", null, h(S.value.method === "get" ? C(n)("مشاهده", "Read") : S.value.method === "delete" ? C(n)("حذف", "Delete") : S.value.method === "post" ? C(n)("ثبت یا اجرا", "Submit") : C(n)("ویرایش", "Edit")), 1)
                    ]),
                    $e(g("label", null, [
                      Z(h(C(n)("عملیات", "Action")), 1),
                      L(rt, null, {
                        default: W(() => [
                          g("select", {
                            value: i.value,
                            disabled: r.value,
                            onChange: M[12] || (M[12] = (_e) => fe(a.value.find((Vt) => Vt.key === _e.target.value)))
                          }, [
                            (f(!0), y(Y, null, me(a.value, (_e) => (f(), y("option", {
                              key: _e.key,
                              value: _e.key
                            }, h(_e.title), 9, Yx))), 128))
                          ], 40, Jx)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [Mt, q.value || !V.value && !ee.value && S.value === K.value]
                    ]),
                    (f(), y("fieldset", {
                      key: i.value,
                      disabled: r.value,
                      class: "op-fields"
                    }, [
                      (f(!0), y(Y, null, me(S.value.params.filter((_e) => !(X.value && _e.in === "path") && (!le.value || !["pageNumber", "pageSize"].includes(_e.name))), (_e) => (f(), J(ti, {
                        key: _e.name,
                        schema: _e.schema,
                        doc: l.value,
                        field: _e.name,
                        modelValue: o.value[_e.name],
                        "onUpdate:modelValue": (Vt) => o.value[_e.name] = Vt,
                        required: _e.required,
                        path: S.value.path,
                        t: C(n)
                      }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                      G.value ? (f(), y("p", Zx, h(C(n)("مشتری یا شمارهٔ همراه او را وارد کنید. جمع واریزها و تخفیف", "Enter a customer or mobile. Payments plus discount")) + " · " + h(j.value.toLocaleString(C(n)("fa", "en"))), 1)) : D("", !0),
                      ae.value ? (f(), y("p", Qx, [
                        Z(h(C(n)("مبلغ فاکتور", "Invoice total")) + " " + h(Number(X.value.netPrice).toLocaleString(C(n)("fa", "en"))) + " · " + h(C(n)("جمع واریزها و تخفیف", "Payments plus discount")) + " " + h(j.value.toLocaleString(C(n)("fa", "en"))) + " ", 1),
                        I.value ? (f(), y("span", e$, h(C(n)("مشخصات واریز را کامل کنید. جمع باید برابر مبلغ فاکتور باشد.", "Complete the deposits and match the invoice total.")), 1)) : D("", !0)
                      ])) : D("", !0),
                      T.value ? (f(), J(eC, {
                        key: 2,
                        modelValue: s.value,
                        "onUpdate:modelValue": M[13] || (M[13] = (_e) => s.value = _e),
                        t: C(n)
                      }, null, 8, ["modelValue", "t"])) : D("", !0),
                      N.value ? (f(), J(pC, {
                        key: 3,
                        modelValue: s.value,
                        "onUpdate:modelValue": M[14] || (M[14] = (_e) => s.value = _e),
                        t: C(n)
                      }, null, 8, ["modelValue", "t"])) : D("", !0),
                      (f(!0), y(Y, null, me(N.value || T.value ? {} : ae.value ? Object.fromEntries(Object.entries(S.value.schema.properties).filter(([_e]) => ["drafts", "date", "description", "discount"].includes(_e))) : S.value.schema.properties, (_e, Vt) => {
                        var mr;
                        return $e((f(), J(ti, {
                          key: "b" + Vt,
                          schema: _e,
                          doc: l.value,
                          field: Vt,
                          customer: S.value.schema.properties.customerId ? s.value.customerId || "" : void 0,
                          modelValue: s.value[Vt],
                          "onUpdate:modelValue": (Mf) => s.value[Vt] = Mf,
                          required: (mr = S.value.schema.required) == null ? void 0 : mr.includes(Vt),
                          path: S.value.path,
                          t: C(n)
                        }, null, 8, ["schema", "doc", "field", "customer", "modelValue", "onUpdate:modelValue", "required", "path", "t"])), [
                          [Mt, !(G.value && ["idempotencyKey", "invoiceId"].includes(Vt)) && !(X.value && Vt === "id" && ["licensing", "referral"].includes(e.module)) && !(Se.value && S.value.method === "put" && (e.module === "referral" && Vt === "id" || e.module === "discount" && Vt === "code")) && (S.value.path !== "/tickets/reply" || !["attachment", "attachments"].includes(Vt))]
                        ]);
                      }), 128)),
                      S.value.schema.type === "array" ? (f(), J(ti, {
                        key: 4,
                        schema: S.value.schema,
                        doc: l.value,
                        field: "items",
                        modelValue: s.value,
                        "onUpdate:modelValue": M[15] || (M[15] = (_e) => s.value = _e),
                        path: S.value.path,
                        t: C(n)
                      }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : D("", !0),
                      S.value.binary || S.value.path === "/tickets/reply" ? (f(), J(ur, {
                        key: 5,
                        modelValue: p.value,
                        "onUpdate:modelValue": M[16] || (M[16] = (_e) => p.value = _e),
                        max: S.value.path === "/tickets/reply" ? 5 : 1,
                        limit: S.value.path === "/tickets/reply" ? 8388608 : void 0,
                        label: C(n)("پیوست خصوصی", "Private attachment"),
                        disabled: r.value
                      }, null, 8, ["modelValue", "max", "limit", "label", "disabled"])) : D("", !0)
                    ], 8, Xx)),
                    S.value.method !== "get" ? (f(), y("small", t$, h(C(n)(
                      "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                      "Amounts in IRR. Review before submitting."
                    )), 1)) : D("", !0),
                    L(ot, {
                      disabled: I.value || (T.value ? !s.value.userId : N.value && (!((Pe = s.value.items) != null && Pe.length) || s.value.items.some((_e) => _e.netPrice < 0 || !_e.itemId) || !Number.isSafeInteger(Math.trunc(s.value.netPrice)))),
                      class: "execute",
                      type: "submit",
                      tone: S.value.method === "delete" ? "danger" : "primary",
                      busy: r.value
                    }, {
                      default: W(() => [
                        Z(h(r.value ? C(n)("در حال اجرا…", "Working…") : S.value.title), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled", "tone", "busy"])
                  ], 40, Kx), [
                    [Mt, q.value || e.module !== "identity" && (S.value.method !== "get" || !Le.value) && (S.value !== K.value && !ie.value || !ee.value && !r.value)]
                  ])
                ];
              }),
              _: 1
            }, 16)),
            e.module === "ticketing" && S.value === K.value && ee.value && !q.value ? (f(), J(TS, {
              key: 1,
              initial: u.value,
              base: be.value,
              t: C(n),
              write: C(x)
            }, null, 8, ["initial", "base", "t", "write"])) : ee.value && !d.value ? (f(), y(Y, { key: 2 }, [
              le.value && ee.value.length ? (f(), y("small", n$, h(C(n)("جست‌وجو و مرتب‌سازی در صفحهٔ فعلی", "Search and sort this page.")), 1)) : D("", !0),
              re.value.length ? (f(), J(Ol, {
                key: i.value + Oe.value,
                title: e.title,
                columns: re.value,
                rows: se.value,
                "row-key": "_idx",
                onOpen: dt,
                views: ["table", "cards"],
                features: { actions: !0, filters: !le.value, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !le.value, size: !le.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: C(n)("fa", "en")
              }, {
                actions: W(({ row: Pe }) => [
                  O.value ? (f(), J(zt, {
                    key: 0,
                    icon: "pencil",
                    label: C(n)("ویرایش", "Edit"),
                    disabled: r.value,
                    onClick: (_e) => De(O.value, ee.value[Pe._idx])
                  }, null, 8, ["label", "disabled", "onClick"])) : D("", !0),
                  L(zt, {
                    icon: "eye",
                    label: C(n)("جزئیات", "Details"),
                    disabled: r.value,
                    onClick: (_e) => dt(Pe)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : ee.value.length ? (f(), J(ws, {
                key: 2,
                value: ee.value,
                t: C(n)
              }, null, 8, ["value", "t"])) : (f(), J(C(Sf), {
                key: 3,
                title: C(n)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              le.value ? (f(), y("div", l$, [
                g("div", a$, [
                  S.value.params.some((Pe) => Pe.name === "pageSize") ? (f(), y("label", i$, [
                    Z(h(C(n)("ردیف", "Rows")) + " ", 1),
                    L(rt, null, {
                      default: W(() => [
                        $e(g("select", {
                          "onUpdate:modelValue": M[18] || (M[18] = (Pe) => o.value.pageSize = Pe),
                          disabled: r.value,
                          onChange: M[19] || (M[19] = (Pe) => Ye(1 - Oe.value))
                        }, [
                          (f(), y(Y, null, me([10, 20, 50, 100], (Pe) => g("option", {
                            key: Pe,
                            value: Pe
                          }, h(Pe.toLocaleString(C(n)("fa", "en"))), 9, s$)), 64))
                        ], 40, o$), [
                          [
                            mt,
                            o.value.pageSize,
                            void 0,
                            { number: !0 }
                          ]
                        ])
                      ]),
                      _: 1
                    })
                  ])) : D("", !0),
                  g("span", r$, h(C(n)("صفحهٔ ", "Page ")) + h(Oe.value.toLocaleString(C(n)("fa", "en"))), 1),
                  Oe.value > 1 || pe.value ? (f(), J(C(ho), {
                    key: 1,
                    "model-value": Oe.value,
                    locale: C(n)("fa", "en"),
                    total: Math.max(Oe.value + +!!pe.value, Math.ceil((((oe = u.value) == null ? void 0 : oe.totalCount) || 0) / (o.value.pageSize || 20))),
                    "onUpdate:modelValue": M[20] || (M[20] = (Pe) => !r.value && Ye(Pe - Oe.value))
                  }, null, 8, ["model-value", "locale", "total"])) : D("", !0)
                ])
              ])) : D("", !0)
            ], 64)) : D("", !0),
            he.value.length ? (f(), y("div", u$, [
              (f(!0), y(Y, null, me(he.value, (Pe) => (f(), y("button", {
                class: "link",
                onClick: (_e) => ve(Pe)
              }, h(Pe[4]), 9, d$))), 256))
            ])) : D("", !0),
            (Je = u.value) != null && Je.token || (ft = u.value) != null && ft.activationKey ? (f(), y("p", c$, h(C(n)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : D("", !0),
            e.module === "customer" && ((Ke = Le.value) != null && Ke.id) && ((je = S.value.resource) != null && je.endsWith("Customer")) && S.value.method === "get" ? (f(), J(BS, {
              key: Le.value.id,
              customer: Le.value,
              write: C(x),
              t: C(n),
              onReload: Ee
            }, null, 8, ["customer", "write", "t"])) : D("", !0),
            Le.value && S.value.method === "get" && (["order", "invoice"].includes(e.module) && Array.isArray(Le.value.items) || e.module === "payment" && Le.value.amount != null) ? (f(), J(qC, {
              key: 6,
              record: Le.value,
              module: e.module,
              t: C(n)
            }, null, 8, ["record", "module", "t"])) : Le.value && ["customer", "referral", "discount"].includes(e.module) ? (f(), J(jC, {
              key: 7,
              record: Le.value,
              types: ce.value,
              module: e.module,
              t: C(n)
            }, null, 8, ["record", "types", "module", "t"])) : (e.module !== "identity" || q.value) && (d.value != null || !ee.value && u.value != null) ? (f(), J(ws, {
              key: 8,
              value: d.value ?? u.value,
              t: C(n)
            }, null, 8, ["value", "t"])) : D("", !0),
            (wt = u.value) != null && wt.ticket ? (f(!0), y(Y, { key: 9 }, me(u.value.messages, (Pe) => (f(), y(Y, null, [
              (f(!0), y(Y, null, me(C(Of)(Pe), (_e, Vt) => (f(), y("a", {
                key: _e,
                href: be.value + "/tickets/download?id=" + encodeURIComponent(u.value.ticket.id) + "&file=" + encodeURIComponent(_e.slice(6)),
                download: ""
              }, h(C(n)("دریافت پیوست", "Download attachment")) + " · " + h(Pe.authorName) + " · " + h(Vt + 1), 9, f$))), 128))
            ], 64))), 256)) : D("", !0),
            e.module === "payment" && ((ln = Le.value) == null ? void 0 : ln.status) === 3 && C(x) ? (f(), y("p", v$, h(C(n)("برای استرداد، مرجع پرداخت و مبلغ را با پنل درگاه سپ تطبیق دهید و بازپرداخت را همان‌جا انجام دهید. استرداد خودکار در دسترس نیست.", "Verify the reference and amount in the SEP dashboard and issue the refund there. Automatic refunds are unavailable.")), 1)) : D("", !0),
            Le.value ? (f(), y("div", m$, [
              (f(!0), y(Y, null, me(ye.value, (Pe) => (f(), y("button", {
                "data-action": Pe.key,
                key: Pe.key,
                disabled: r.value,
                onClick: (_e) => De(Pe, Le.value)
              }, h(Pe.title), 9, p$))), 128))
            ])) : D("", !0)
          ], 64)) : D("", !0)
        ], 64)) : D("", !0)
      ], 40, Px);
    };
  }
};
function _t(e, t, n, l, a) {
  return (i) => () => ke(h$, { module: e, anchor: t, title: i(n, l), home: a, t: i });
}
const g$ = _t("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), y$ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: g$
}, Symbol.toStringTag, { value: "Module" })), b$ = ["id"], k$ = { class: "place-actions" }, w$ = { key: 1 }, C$ = { key: 1 }, dr = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], n = A([]), l = A([]), a = A(!1), i = A(""), o = A(""), s = A({}), u = A(!1), d = A(!1), r = U(() => n.value.map(Du)), c = U(() => t[e.depth]), v = U(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...c.value.code ? [{ key: c.value.code, label: c.value.caption, width: 140 }] : []]);
    async function m($, x = "GET", S) {
      const B = await fetch("/v1/api/" + $, { method: x, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: S && JSON.stringify(S) });
      if (!B.ok) throw Error(B.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return x === "GET" ? B.json() : null;
    }
    let p;
    async function b() {
      p == null || p.abort();
      const $ = p = new AbortController(), x = e.depth;
      a.value = !0, i.value = "";
      try {
        const [S, B] = await Promise.all([Cs(t[x].api, $.signal), x ? Cs(t[x - 1].api, $.signal) : []]);
        if ($.signal.aborted) return;
        l.value = S.map((T) => ({ ...T, parent: Du(T.province || T.country || {}).label })), n.value = B;
      } catch {
        $.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        $ === p && (a.value = !1);
      }
    }
    function w($ = {}, x = !1) {
      var S, B;
      i.value = o.value = "", s.value = { ...$, parentId: ((S = $.province) == null ? void 0 : S.id) || ((B = $.country) == null ? void 0 : B.id) }, d.value = x, u.value = !0;
    }
    async function k() {
      var q, V;
      if (a.value) return;
      const { id: $, name: x } = s.value;
      if (!(x != null && x.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: S, code: B } = c.value, T = n.value.find((K) => K.id === s.value.parentId);
      if (e.depth && !T && !d.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const N = { name: x.trim(), countryId: e.depth === 1 ? T == null ? void 0 : T.id : (q = T == null ? void 0 : T.country) == null ? void 0 : q.id, provinceId: e.depth === 2 ? T == null ? void 0 : T.id : void 0 };
      B && (N[B] = ((V = s.value[B]) == null ? void 0 : V.trim()) || null), a.value = !0;
      try {
        await m(S + ($ ? "/" + $ : ""), d.value ? "DELETE" : $ ? "PUT" : "POST", d.value ? void 0 : N), u.value = !1, o.value = d.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (K) {
        i.value = K.message;
        return;
      } finally {
        a.value = !1;
      }
      await b();
    }
    return ($, x) => (f(), y("details", {
      id: e.anchor,
      class: "places",
      onToggle: x[8] || (x[8] = Fe((S) => S.target.open && b(), ["self"]))
    }, [
      g("summary", null, h(c.value.title), 1),
      u.value ? D("", !0) : (f(), J(Yl, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: x[0] || (x[0] = (S) => i.value = "")
      }, null, 8, ["message"])),
      L(Yl, {
        tone: "success",
        message: o.value,
        duration: 5e3,
        onDismiss: x[1] || (x[1] = (S) => o.value = "")
      }, null, 8, ["message"]),
      (f(), J(Ol, {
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
        toolbar: W(() => [
          L(ot, {
            class: "add-action",
            disabled: a.value,
            onClick: x[2] || (x[2] = (S) => w())
          }, {
            default: W(() => [
              Z(h(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: W(({ row: S }) => [
          g("div", k$, [
            L(zt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: a.value,
              onClick: (B) => w(S)
            }, null, 8, ["label", "disabled", "onClick"]),
            L(zt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: a.value,
              onClick: (B) => w(S, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      L(vn, {
        modelValue: u.value,
        "onUpdate:modelValue": [
          x[6] || (x[6] = (S) => u.value = S),
          x[7] || (x[7] = (S) => i.value = "")
        ],
        title: c.value.title
      }, {
        default: W(() => [
          g("form", {
            onSubmit: Fe(k, ["prevent"])
          }, [
            i.value ? (f(), J(C(El), {
              key: 0,
              tone: "danger"
            }, {
              default: W(() => [
                Z(h(i.value), 1)
              ]),
              _: 1
            })) : D("", !0),
            d.value ? (f(), y("p", w$, h(s.value.name) + " · " + h(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (f(), y(Y, { key: 2 }, [
              L(ht, {
                modelValue: s.value.name,
                "onUpdate:modelValue": x[3] || (x[3] = (S) => s.value.name = S),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (f(), J(Kn, {
                key: 0,
                modelValue: s.value.parentId,
                "onUpdate:modelValue": x[4] || (x[4] = (S) => s.value.parentId = S),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: r.value,
                disabled: !!s.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : D("", !0),
              e.depth && s.value.id ? (f(), y("small", C$, h(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : D("", !0),
              c.value.code ? (f(), J(ht, {
                key: 2,
                modelValue: s.value[c.value.code],
                "onUpdate:modelValue": x[5] || (x[5] = (S) => s.value[c.value.code] = S),
                name: c.value.code,
                label: c.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : D("", !0)
            ], 64)),
            L(ot, {
              type: "submit",
              tone: d.value ? "danger" : "primary",
              busy: a.value
            }, {
              default: W(() => [
                Z(h(d.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
              ]),
              _: 1
            }, 8, ["tone", "busy"])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 40, b$));
  }
}, S$ = (e) => () => ke(dr, { t: e, depth: 2, anchor: "cities" }), x$ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: S$
}, Symbol.toStringTag, { value: "Module" })), $$ = _t("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), E$ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $$
}, Symbol.toStringTag, { value: "Module" })), O$ = { class: "library" }, I$ = ["data-bytes"], A$ = { dir: "ltr" }, P$ = ["max", "value", "aria-label"], T$ = {
  key: 0,
  class: "resume-media"
}, V$ = ["max", "value", "aria-label"], R$ = ["disabled"], q$ = ["disabled"], M$ = ["disabled"], D$ = {
  key: 2,
  class: "file-actions"
}, N$ = ["disabled"], L$ = ["disabled"], F$ = ["disabled"], B$ = ["disabled", "aria-pressed"], U$ = ["disabled"], j$ = { key: 0 }, z$ = { key: 1 }, H$ = { value: "" }, W$ = {
  key: 3,
  role: "alert"
}, K$ = ["disabled"], _$ = ["aria-label"], G$ = ["aria-pressed", "disabled", "onClick"], J$ = { value: "" }, Y$ = ["disabled"], X$ = {
  key: 4,
  role: "alert"
}, Z$ = { role: "status" }, Q$ = { class: "media-cards" }, eE = ["aria-pressed", "onClick"], tE = { key: 0 }, nE = ["src", "alt"], lE = { key: 2 }, aE = { key: 5 }, iE = {
  key: 6,
  class: "pair"
}, oE = ["disabled"], sE = ["disabled"], rE = ["src", "alt"], uE = ["href"], dE = {
  key: 1,
  role: "alert"
}, cE = ["disabled"], fE = ["disabled"], Pf = /* @__PURE__ */ Ve({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = t, l = A([]), a = A([]), i = A(0), o = A(0), s = A(0), u = A(0), d = A(""), r = A(""), c = A(!1), v = A(!1), m = A(""), p = A(""), b = A(!1), w = A(), k = A(), $ = A(""), x = A(!!e.picker), S = (he) => "/media/library/" + he;
    function B(he) {
      return he < 1024 ? he.toLocaleString(e.t("fa", "en")) + " B" : Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        he >= 1073741824 ? he / 1073741824 : he >= 1048576 ? he / 1048576 : he / 1024
      ) + (he >= 1073741824 ? " GiB" : he >= 1048576 ? " MiB" : " KiB");
    }
    async function T(he, ue = "GET", ve) {
      const R = await fetch("/api/v1/media" + he, {
        method: ue,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": ve instanceof Blob ? "application/octet-stream" : "application/json"
        },
        body: ve,
        cache: "no-store"
      });
      if (!R.ok) throw R.status;
      if (R.status !== 204) return R.json();
    }
    async function N(he) {
      if (!v.value) {
        v.value = !0, m.value = "", p.value = "";
        try {
          await he();
        } catch (ue) {
          const ve = {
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
          m.value = ve[Number(ue)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          v.value = !1;
        }
      }
    }
    const q = A([]), V = A(!1), K = A(""), te = A(""), Q = A(!1), ie = U(() => Array.from(new Set(a.value.flatMap((he) => he.split("/").map((ue, ve, R) => R.slice(0, ve + 1).join("/")))))), X = U(() => ie.value.filter((he) => he.split("/").slice(0, -1).join("/") === r.value)), G = U(() => r.value ? r.value.split("/").map((he, ue, ve) => ve.slice(0, ue + 1).join("/")) : []);
    function ae(he) {
      r.value = $.value = he, d.value = "", c.value = !1, N(() => E());
    }
    function j(he) {
      if (e.picker) return n("pick", he.id);
      if (!V.value) return Ee(he);
      q.value = q.value.includes(he) ? q.value.filter((ue) => ue !== he) : [...q.value, he];
    }
    function I(he) {
      m.value = "", K.value = he, te.value = he === "rename" ? r.value : he === "create" && r.value ? r.value + "/" : "", Q.value = !0;
    }
    function P() {
      N(async () => {
        const he = K.value === "move";
        await T("?organize=1", "POST", JSON.stringify({
          action: K.value,
          source: he || K.value === "create" ? "" : r.value,
          destination: te.value.trim(),
          files: he ? q.value.map(({ id: ue, revision: ve }) => ({ id: ue, revision: ve })) : []
        })), r.value = $.value = K.value === "remove" ? G.value.at(-2) || "" : te.value.trim(), Q.value = V.value = !1, d.value = "", c.value = !1, await E(), p.value = e.t("تغییرات ذخیره شد.", "Changes saved.");
      });
    }
    async function E(he = 0) {
      const ue = await T(
        "?" + new URLSearchParams({
          q: d.value,
          folder: r.value,
          unused: c.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(he)
        })
      );
      q.value = [], l.value = ue.files, a.value = ue.folders, i.value = ue.used, o.value = ue.quota, s.value = ue.total, u.value = he;
    }
    const O = A(), ne = A(0);
    let Be = "";
    function De() {
      location.hash === "#library" && !e.picker && N(() => E());
    }
    Ze(() => window.addEventListener("hashchange", De)), Ot(() => window.removeEventListener("hashchange", De)), Ze(() => N(async () => {
      await E();
      try {
        const he = await rr(e.picker);
        Be = he.key, O.value = he.pending;
      } catch {
        Be = "";
      }
    }));
    function Se() {
      N(async () => {
        await Fi(Be, O.value, T, () => {
        }, !0), O.value = void 0, k.value = void 0;
      });
    }
    function Ge() {
      var ue;
      const he = ((ue = O.value) == null ? void 0 : ue.file) || k.value;
      he && N(async () => {
        var z;
        const ve = ((z = O.value) == null ? void 0 : z.params) || { name: he.name, imageOnly: String(!!e.picker), public: String(x.value), folder: $.value };
        if (!O.value && Be && he.size > 0 && he.size <= 67108864 && crypto.randomUUID)
          try {
            O.value = await Lw(Be, he, ve);
          } catch {
            Be = "";
          }
        const R = O.value ? await Fi(Be, O.value, T, (ee) => ne.value = ee) : await Li(() => T("?" + new URLSearchParams(ve), "POST", he));
        O.value = void 0, $.value = ve.folder, d.value = "", r.value = $.value, c.value = !1, k.value = void 0, await E(), p.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + R.name, e.picker && R.thumbnail && n("pick", R.id);
      });
    }
    function Ee(he) {
      m.value = "", w.value = { ...he }, b.value = !0;
    }
    async function Ie(he = !1) {
      const ue = w.value;
      he && !await bn(e.t("فایل حذف شود؟ ", "Delete file? ") + ue.name) || N(async () => {
        await T(
          "/" + ue.id,
          he ? "DELETE" : "PUT",
          JSON.stringify({
            name: ue.name,
            folder: ue.folder,
            public: ue.public,
            alt: ue.alt,
            revision: ue.revision
          })
        ), b.value = !1, await E(), p.value = e.t("انجام شد.", "Done.");
      });
    }
    return (he, ue) => (f(), y("div", O$, [
      g("div", {
        class: "media-space",
        "data-bytes": i.value
      }, [
        g("strong", null, h(e.t("فضای مصرف‌شده", "Storage used")), 1),
        g("span", null, h((o.value ? i.value / o.value : 0).toLocaleString(e.t("fa", "en"), { style: "percent", maximumFractionDigits: 3 })), 1),
        g("bdi", A$, h(B(i.value)) + " / " + h(B(o.value)), 1),
        g("small", null, h(i.value.toLocaleString(e.t("fa", "en"))) + " " + h(e.t("بایت با احتساب پیش‌نمایش‌ها و پیوست‌ها", "bytes including previews and attachments")), 1),
        g("progress", {
          class: at({ occupied: i.value > 0 }),
          max: o.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 10, P$)
      ], 8, I$),
      O.value ? (f(), y("div", T$, [
        g("bdi", null, h(O.value.file.name), 1),
        g("span", null, h(O.value.params.folder || e.t("ریشه", "Root")) + " · " + h(O.value.params.public === "true" ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")), 1),
        g("progress", {
          max: O.value.file.size,
          value: ne.value,
          "aria-label": e.t("بارگذاری", "Upload")
        }, null, 8, V$),
        g("button", {
          disabled: v.value,
          onClick: Ge
        }, h(e.t("ادامهٔ بارگذاری", "Resume upload")), 9, R$),
        g("button", {
          disabled: v.value,
          onClick: Se
        }, h(e.t("لغو", "Cancel")), 9, q$)
      ])) : (f(), y("form", {
        key: 1,
        class: "media-tools",
        onSubmit: Fe(Ge, ["prevent"])
      }, [
        L(ur, {
          modelValue: k.value,
          "onUpdate:modelValue": ue[0] || (ue[0] = (ve) => k.value = ve),
          disabled: v.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        L(ht, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: $.value,
          "onUpdate:modelValue": ue[1] || (ue[1] = (ve) => $.value = ve),
          dir: "ltr",
          class: "folder-path",
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? D("", !0) : (f(), J(Gn, {
          key: 0,
          kind: "switch",
          modelValue: x.value,
          "onUpdate:modelValue": ue[2] || (ue[2] = (ve) => x.value = ve)
        }, {
          default: W(() => [
            Z(h(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        g("button", {
          class: "add-action",
          disabled: v.value || !k.value
        }, h(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, M$)
      ], 32)),
      g("small", null, h(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      e.picker ? D("", !0) : (f(), y("div", D$, [
        g("button", {
          class: "add-action",
          disabled: v.value,
          onClick: ue[3] || (ue[3] = (ve) => I("create"))
        }, h(e.t("پوشهٔ جدید", "New folder")), 9, N$),
        r.value ? (f(), y("button", {
          key: 0,
          disabled: v.value,
          onClick: ue[4] || (ue[4] = (ve) => I("rename"))
        }, h(e.t("تغییر مسیر پوشه", "Rename folder")), 9, L$)) : D("", !0),
        r.value && !X.value.length && !s.value ? (f(), y("button", {
          key: 1,
          disabled: v.value,
          onClick: ue[5] || (ue[5] = (ve) => I("remove"))
        }, h(e.t("حذف پوشهٔ خالی", "Remove empty folder")), 9, F$)) : D("", !0),
        g("button", {
          disabled: v.value,
          "aria-pressed": V.value,
          onClick: ue[6] || (ue[6] = (ve) => {
            V.value = !V.value, q.value = [];
          })
        }, h(V.value ? e.t("لغو انتخاب", "Cancel") : e.t("انتخاب چند فایل", "Select files")), 9, B$),
        q.value.length ? (f(), y("button", {
          key: 2,
          disabled: v.value,
          onClick: ue[7] || (ue[7] = (ve) => I("move"))
        }, h(e.t("انتقال", "Move")) + " · " + h(q.value.length.toLocaleString(e.t("fa", "en"))), 9, U$)) : D("", !0)
      ])),
      L(vn, {
        modelValue: Q.value,
        "onUpdate:modelValue": ue[10] || (ue[10] = (ve) => Q.value = ve),
        title: e.t("مدیریت پوشه‌ها", "Manage folders")
      }, {
        default: W(() => [
          g("form", {
            class: "staff-card-form",
            onSubmit: Fe(P, ["prevent"])
          }, [
            K.value === "remove" ? (f(), y("p", j$, [
              Z(h(e.t("پوشهٔ خالی حذف شود؟", "Delete empty folder?")) + " ", 1),
              g("bdi", null, h(r.value), 1)
            ])) : K.value === "move" ? (f(), y("label", z$, [
              Z(h(e.t("مقصد", "Destination")), 1),
              L(rt, null, {
                default: W(() => [
                  $e(g("select", {
                    "onUpdate:modelValue": ue[8] || (ue[8] = (ve) => te.value = ve),
                    dir: "ltr",
                    class: "folder-path"
                  }, [
                    g("option", H$, h(e.t("ریشه", "Root")), 1),
                    (f(!0), y(Y, null, me(ie.value, (ve) => (f(), y("option", { key: ve }, h(ve), 1))), 128))
                  ], 512), [
                    [mt, te.value]
                  ])
                ]),
                _: 1
              })
            ])) : (f(), J(ht, {
              key: 2,
              modelValue: te.value,
              "onUpdate:modelValue": ue[9] || (ue[9] = (ve) => te.value = ve),
              dir: "ltr",
              class: "folder-path",
              label: e.t("مسیر جدید پوشه", "New folder path"),
              required: "",
              maxlength: "180"
            }, null, 8, ["modelValue", "label"])),
            m.value ? (f(), y("p", W$, h(m.value), 1)) : D("", !0),
            g("button", { disabled: v.value }, h(K.value === "remove" ? e.t("حذف", "Delete") : e.t("ذخیره", "Save")), 9, K$)
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"]),
      a.value.length ? (f(), y("nav", {
        key: 3,
        class: "folder-strip",
        "aria-label": e.t("پوشه‌ها", "Folders")
      }, [
        (f(!0), y(Y, null, me(["", ...G.value, ...X.value], (ve) => (f(), y("button", {
          type: "button",
          "aria-pressed": r.value === ve,
          disabled: v.value,
          onClick: (R) => ae(ve)
        }, [
          L(Ne, {
            name: "folder-open",
            size: 17
          }),
          Z(h(ve.split("/").pop() || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, G$))), 256))
      ], 8, _$)) : D("", !0),
      g("form", {
        class: "media-tools media-search",
        onSubmit: ue[15] || (ue[15] = Fe((ve) => N(() => E()), ["prevent"]))
      }, [
        L(ht, {
          modelValue: d.value,
          "onUpdate:modelValue": ue[11] || (ue[11] = (ve) => d.value = ve),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        g("label", null, [
          Z(h(e.t("پوشه", "Folder")), 1),
          L(rt, null, {
            default: W(() => [
              $e(g("select", {
                "onUpdate:modelValue": ue[12] || (ue[12] = (ve) => r.value = ve),
                onChange: ue[13] || (ue[13] = (ve) => ae(r.value))
              }, [
                g("option", J$, h(e.t("همه", "All")), 1),
                (f(!0), y(Y, null, me(ie.value, (ve) => (f(), y("option", { key: ve }, h(ve), 1))), 128))
              ], 544), [
                [mt, r.value]
              ])
            ]),
            _: 1
          })
        ]),
        L(Gn, {
          modelValue: c.value,
          "onUpdate:modelValue": ue[14] || (ue[14] = (ve) => c.value = ve)
        }, {
          default: W(() => [
            Z(h(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        g("button", { disabled: v.value }, h(e.t("جست‌وجو در رسانه", "Find media")), 9, Y$)
      ], 32),
      m.value && !b.value && !Q.value ? (f(), y("p", X$, h(m.value), 1)) : D("", !0),
      g("p", Z$, h(v.value ? e.t("در حال پردازش…", "Working…") : p.value), 1),
      g("div", Q$, [
        (f(!0), y(Y, null, me(l.value, (ve) => (f(), y("button", {
          key: ve.id,
          type: "button",
          class: "asset",
          "aria-pressed": V.value ? q.value.includes(ve) : void 0,
          onClick: (R) => j(ve)
        }, [
          V.value ? (f(), y("span", tE, h(q.value.includes(ve) ? e.t("✓ انتخاب شد", "✓ Selected") : e.t("انتخاب", "Select")), 1)) : D("", !0),
          ve.thumbnail ? (f(), y("img", {
            key: 1,
            src: S(ve.id) + "?thumb=1",
            alt: ve.alt,
            loading: "lazy"
          }, null, 8, nE)) : (f(), y("bdi", lE, h(ve.mime), 1)),
          ue[25] || (ue[25] = Z()),
          g("bdi", null, h(ve.name), 1),
          g("small", null, h(ve.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + h(B(ve.size + ve.thumbnail)) + " · " + h(ve.references) + " " + h(e.t("ارجاع", "links")), 1)
        ], 8, eE))), 128))
      ]),
      !s.value && !v.value ? (f(), y("p", aE, h(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : D("", !0),
      s.value > 30 ? (f(), y("div", iE, [
        g("button", {
          type: "button",
          disabled: !u.value,
          onClick: ue[16] || (ue[16] = (ve) => N(() => E(u.value - 30)))
        }, h(e.t("قبلی", "Previous")), 9, oE),
        g("button", {
          type: "button",
          disabled: u.value + 30 >= s.value,
          onClick: ue[17] || (ue[17] = (ve) => N(() => E(u.value + 30)))
        }, h(e.t("بعدی", "Next")), 9, sE)
      ])) : D("", !0),
      L(vn, {
        modelValue: b.value,
        "onUpdate:modelValue": ue[24] || (ue[24] = (ve) => b.value = ve),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: W(() => [
          w.value ? (f(), y("form", {
            key: 0,
            onSubmit: ue[23] || (ue[23] = Fe((ve) => Ie(), ["prevent"]))
          }, [
            g("bdi", null, h(w.value.id), 1),
            w.value.thumbnail ? (f(), y("img", {
              key: 0,
              src: S(w.value.id) + "?thumb=1",
              alt: w.value.alt
            }, null, 8, rE)) : D("", !0),
            L(ht, {
              required: "",
              modelValue: w.value.name,
              "onUpdate:modelValue": ue[18] || (ue[18] = (ve) => w.value.name = ve),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            L(ht, {
              modelValue: w.value.folder,
              "onUpdate:modelValue": ue[19] || (ue[19] = (ve) => w.value.folder = ve),
              dir: "ltr",
              class: "folder-path",
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            L(ht, {
              modelValue: w.value.alt,
              "onUpdate:modelValue": ue[20] || (ue[20] = (ve) => w.value.alt = ve),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            L(Gn, {
              modelValue: w.value.public,
              "onUpdate:modelValue": ue[21] || (ue[21] = (ve) => w.value.public = ve),
              disabled: !!w.value.references
            }, {
              default: W(() => [
                Z(h(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            g("a", {
              href: S(w.value.id) + "?download=1"
            }, h(e.t("دریافت فایل", "Download")), 9, uE),
            m.value ? (f(), y("p", dE, h(m.value), 1)) : D("", !0),
            g("button", { disabled: v.value }, h(e.t("ذخیرهٔ فایل", "Save file")), 9, cE),
            g("button", {
              class: "link",
              type: "button",
              disabled: v.value || !!w.value.references,
              onClick: ue[22] || (ue[22] = (ve) => Ie(!0))
            }, h(e.t("حذف فایل", "Delete file")), 9, fE)
          ], 32)) : D("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), Bi = /* @__PURE__ */ Ve({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = A(!1), l = t, a = document.body.dataset.media !== "false";
    return (i, o) => a ? (f(), y(Y, { key: 0 }, [
      g("button", {
        type: "button",
        class: "link",
        onClick: o[0] || (o[0] = (s) => n.value = !0)
      }, h(e.label), 1),
      (f(), J(Xi, { to: "body" }, [
        L(vn, {
          modelValue: n.value,
          "onUpdate:modelValue": o[2] || (o[2] = (s) => n.value = s),
          title: e.label
        }, {
          default: W(() => [
            n.value ? (f(), J(Pf, {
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
}), vE = ["id"], mE = ["aria-pressed", "onClick"], pE = { class: "pub-grid" }, hE = ["placeholder", "aria-label"], gE = { class: "pub-line" }, yE = { key: 0 }, bE = ["onClick", "aria-pressed"], kE = ["title"], wE = {
  key: 0,
  "aria-hidden": "true"
}, CE = ["value"], SE = { key: 0 }, xE = { key: 0 }, $E = { class: "pub-line" }, EE = ["aria-label"], OE = {
  key: 0,
  class: "pub-check"
}, IE = ["onUpdate:modelValue"], AE = ["value"], PE = { class: "pub-line" }, TE = ["src"], VE = ["onClick"], RE = { key: 6 }, qE = { class: "pub-line" }, ME = ["onUpdate:modelValue", "aria-label"], DE = { class: "pub-check" }, NE = ["disabled"], LE = ["href"], FE = ["disabled"], BE = {
  role: "status",
  "aria-live": "polite"
}, Tf = /* @__PURE__ */ Ve({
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
    function S(I) {
      const P = I ? { ...i.value.find((E) => E.id === I.id) || I } : t ? {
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
        ...P
      }, w.value = (P.tags || []).join("، ");
      for (const E of Object.keys(x)) {
        const O = P[E] ? new Date(P[E]) : null, ne = O ? new Date(O.getTime() - O.getTimezoneOffset() * 6e4).toISOString() : "";
        k.value[E] = ne.slice(0, 10), $.value[E] = ne.slice(11, 16) || "00:00";
      }
    }
    S();
    async function B(I, P = "GET", E) {
      const O = await fetch(I, {
        method: P,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: E ? JSON.stringify(E) : void 0
      });
      if (!O.ok)
        throw new Error(
          O.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : O.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return O.status === 204 ? null : O.json();
    }
    async function T(I) {
      if (!v.value) {
        v.value = !0, m.value = "";
        try {
          await I();
        } catch (P) {
          m.value = P.message;
        } finally {
          v.value = !1;
        }
      }
    }
    async function N() {
      const [I, P, E] = await Promise.all([
        B(n),
        B("/api/v1/catalog/taxonomy"),
        t ? B("/api/v1/content") : null
      ]);
      i.value = I, s.value = P.terms, o.value = E || I, await q();
    }
    async function q() {
      const I = await B(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(b.value)
      ), P = u.value.filter(
        (E) => {
          var O;
          return d.value.target === E.id || ((O = d.value.products) == null ? void 0 : O.includes(E.id));
        }
      );
      u.value = [
        ...new Map([...P, ...I].map((E) => [E.id, E])).values()
      ];
    }
    function V(I) {
      t ? c.value = I : r.value = I, p.value = "", m.value = "", S();
    }
    const K = U(
      () => i.value.filter(
        (I) => t ? I.location === c.value : I.kind === r.value
      )
    );
    function te(I, P) {
      const E = [I.title || I.name];
      let O = I.parent;
      for (; O && E.length < 10; ) {
        const ne = P.find((Be) => Be.id === O);
        if (!ne) break;
        E.unshift(ne.title || ne.name), O = ne.parent;
      }
      return E.join(" / ");
    }
    const Q = U(() => {
      const I = t ? K.value : i.value.filter((De) => De.kind === "category"), P = /* @__PURE__ */ new Map(), E = new Set(I.map((De) => De.id));
      for (const De of I) {
        const Se = E.has(De.parent) ? De.parent : "";
        P.has(Se) || P.set(Se, []), P.get(Se).push(De);
      }
      const O = [], ne = /* @__PURE__ */ new Set();
      function Be(De, Se, Ge) {
        for (const Ee of (P.get(De) || []).sort((Ie, he) => Ie.position - he.position || Ie.title.localeCompare(he.title, "fa"))) {
          if (ne.has(Ee.id)) continue;
          ne.add(Ee.id);
          const Ie = Ge || Ee.id === d.value.id;
          O.push({ ...Ee, depth: Se, omit: Ie, label: te(Ee, I), branch: P.has(Ee.id) }), Be(Ee.id, Se + 1, Ie);
        }
      }
      return Be("", 0, !1), O;
    }), ie = U(() => Q.value.filter((I) => !I.omit)), X = U(() => (t || r.value === "category" ? Q.value : K.value.map((P) => ({ ...P, label: te(P, i.value), depth: 0 }))).filter((P) => Xt(P.label).includes(Xt(p.value))));
    function G(I) {
      const P = I === "product" ? u.value : I === "brand" || I === "category" ? s.value.filter((O) => O.kind === I) : o.value.filter(
        (O) => O.kind === (I === "topic" ? "category" : I)
      ), E = P.map((O) => ({ value: O.id, label: te(O, P) }));
      if (I === "product")
        for (const O of t ? [d.value.target] : d.value.products || [])
          O && !E.some((ne) => ne.value === O) && E.push({
            value: O,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + O.slice(0, 8)
          });
      return E;
    }
    async function ae(I = !1) {
      if (!I && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        m.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const P = { ...d.value };
      delete P.label, !(I && !await bn(e.t("این مورد حذف شود؟", "Delete this entry?"))) && T(async () => {
        if (!t) {
          P.tags = w.value.split(/[,،]/).map((E) => E.trim()).filter(Boolean);
          for (const E of Object.keys(x))
            P[E] = k.value[E] ? (/* @__PURE__ */ new Date(
              k.value[E] + "T" + ($.value[E] || "00:00")
            )).toISOString() : null;
        }
        await B(
          n + (P.id ? "/" + P.id : ""),
          I ? "DELETE" : P.id ? "PUT" : "POST",
          I ? { revision: P.revision } : P
        ), S(), await N(), m.value = I ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function j(I) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[I.kind] + "/" + encodeURIComponent(I.slug);
    }
    return (I, P) => (f(), y("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: P[25] || (P[25] = Fe((E) => E.target.open && T(N), ["self"]))
    }, [
      g("summary", null, h(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      g("nav", null, [
        (f(!0), y(Y, null, me(t ? a : l, (E, O) => (f(), y("button", {
          "aria-pressed": O === (t ? c.value : r.value),
          onClick: (ne) => V(String(O))
        }, h(E), 9, mE))), 256))
      ]),
      g("div", pE, [
        g("div", null, [
          $e(g("input", {
            type: "search",
            "onUpdate:modelValue": P[0] || (P[0] = (E) => p.value = E),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, hE), [
            [et, p.value]
          ]),
          g("div", gE, [
            g("button", {
              class: "link",
              onClick: P[1] || (P[1] = (E) => S())
            }, h(e.t("＋ مورد جدید", "New entry")), 1),
            g("button", {
              class: "link",
              onClick: P[2] || (P[2] = (E) => T(N))
            }, h(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !X.value.length && !v.value ? (f(), y("p", yE, h(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : D("", !0),
          g("ul", null, [
            (f(!0), y(Y, null, me(X.value, (E) => (f(), y("li", {
              key: E.id,
              class: at({ child: E.depth }),
              style: sn({ paddingInlineStart: Math.min(E.depth, 5) * 14 + "px" })
            }, [
              g("button", {
                type: "button",
                class: "link",
                onClick: (O) => S(E),
                "aria-pressed": d.value.id === E.id
              }, [
                g("bdi", {
                  title: E.label
                }, [
                  E.depth ? (f(), y("span", wE, "↳ ")) : D("", !0),
                  Z(h(E.depth && !p.value ? E.title : E.label), 1)
                ], 8, kE),
                g("small", null, h(E.published ? E.start && Date.parse(E.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : E.end && Date.parse(E.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, bE)
            ], 6))), 128))
          ])
        ]),
        (f(), y("form", {
          onSubmit: P[24] || (P[24] = Fe((E) => ae(), ["prevent"])),
          key: d.value.id || r.value + c.value
        }, [
          g("label", null, [
            Z(h(e.t("عنوان", "Title")), 1),
            $e(g("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": P[3] || (P[3] = (E) => d.value.title = E),
              dir: "auto"
            }, null, 512), [
              [et, d.value.title]
            ])
          ]),
          t ? (f(), y(Y, { key: 0 }, [
            g("label", null, [
              Z(h(e.t("نوع مقصد", "Destination type")), 1),
              L(rt, null, {
                default: W(() => [
                  $e(g("select", {
                    name: "destination",
                    "onUpdate:modelValue": P[4] || (P[4] = (E) => d.value.kind = E),
                    onChange: P[5] || (P[5] = (E) => {
                      d.value.target = "", d.value.auto = !1;
                    })
                  }, [
                    (f(), y(Y, null, me(l, (E, O) => g("option", { value: O }, h(E), 9, CE)), 64))
                  ], 544), [
                    [mt, d.value.kind]
                  ])
                ]),
                _: 1
              })
            ]),
            d.value.kind === "link" ? (f(), y("label", SE, [
              Z(h(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              $e(g("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": P[6] || (P[6] = (E) => d.value.target = E),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [et, d.value.target]
              ])
            ])) : D("", !0)
          ], 64)) : (f(), y(Y, { key: 1 }, [
            g("label", null, [
              Z(h(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              $e(g("input", {
                name: "slug",
                "onUpdate:modelValue": P[7] || (P[7] = (E) => d.value.slug = E),
                dir: "auto"
              }, null, 512), [
                [et, d.value.slug]
              ])
            ]),
            r.value === "banner" ? (f(), y("label", xE, [
              Z(h(e.t("پیوند بنر", "Banner URL")), 1),
              $e(g("input", {
                dir: "ltr",
                "onUpdate:modelValue": P[8] || (P[8] = (E) => d.value.link = E)
              }, null, 512), [
                [et, d.value.link]
              ])
            ])) : (f(), y(Y, { key: 1 }, [
              g("label", null, [
                Z(h(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                $e(g("textarea", {
                  "onUpdate:modelValue": P[9] || (P[9] = (E) => d.value.summary = E),
                  rows: "2"
                }, null, 512), [
                  [et, d.value.summary]
                ])
              ]),
              g("label", null, [
                Z(h(e.t("متن", "Body")), 1),
                $e(g("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": P[10] || (P[10] = (E) => d.value.body = E),
                  rows: "6"
                }, null, 512), [
                  [et, d.value.body]
                ])
              ])
            ], 64)),
            r.value === "article" ? (f(), y(Y, { key: 2 }, [
              g("label", null, [
                Z(h(e.t("نویسنده", "Author")), 1),
                $e(g("input", {
                  "onUpdate:modelValue": P[11] || (P[11] = (E) => d.value.author = E)
                }, null, 512), [
                  [et, d.value.author]
                ])
              ]),
              g("label", null, [
                Z(h(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                $e(g("input", {
                  "onUpdate:modelValue": P[12] || (P[12] = (E) => w.value = E)
                }, null, 512), [
                  [et, w.value]
                ])
              ])
            ], 64)) : D("", !0)
          ], 64)),
          t || r.value === "category" || r.value === "article" ? (f(), J(Kn, {
            key: 2,
            searchable: "",
            modelValue: d.value.parent,
            "onUpdate:modelValue": P[13] || (P[13] = (E) => d.value.parent = E),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...ie.value.map((E) => ({ label: E.label, value: E.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : D("", !0),
          (t ? d.value.kind === "product" : ["collection", "article", "page"].includes(r.value)) ? (f(), y(Y, { key: 3 }, [
            g("div", $E, [
              $e(g("input", {
                "onUpdate:modelValue": P[14] || (P[14] = (E) => b.value = E),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: P[15] || (P[15] = $t(Fe((E) => T(q), ["prevent"]), ["enter"]))
              }, null, 40, EE), [
                [et, b.value]
              ]),
              g("button", {
                type: "button",
                class: "link",
                onClick: P[16] || (P[16] = (E) => T(q))
              }, h(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? D("", !0) : (f(), J(Kn, {
              key: 0,
              modelValue: d.value.products,
              "onUpdate:modelValue": P[17] || (P[17] = (E) => d.value.products = E),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: G("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : D("", !0),
          t && !["group", "link"].includes(d.value.kind) ? (f(), y(Y, { key: 4 }, [
            L(Kn, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: d.value.target,
              "onUpdate:modelValue": P[18] || (P[18] = (E) => d.value.target = E),
              options: G(d.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(d.value.kind) ? (f(), y("label", OE, [
              $e(g("input", {
                type: "checkbox",
                "onUpdate:modelValue": P[19] || (P[19] = (E) => d.value.auto = E)
              }, null, 512), [
                [Ei, d.value.auto]
              ]),
              Z(h(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : D("", !0)
          ], 64)) : D("", !0),
          !t && r.value === "collection" ? (f(), y(Y, { key: 5 }, [
            (f(), y(Y, null, me(["category", "brand"], (E) => g("label", null, [
              Z(h(E === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              L(rt, null, {
                default: W(() => [
                  $e(g("select", {
                    "onUpdate:modelValue": (O) => d.value[E] = O
                  }, [
                    P[26] || (P[26] = g("option", { value: "" }, "—", -1)),
                    (f(!0), y(Y, null, me(G(E), (O) => (f(), y("option", {
                      value: O.value
                    }, h(O.label), 9, AE))), 256))
                  ], 8, IE), [
                    [mt, d.value[E]]
                  ])
                ]),
                _: 2
              }, 1024)
            ])), 64)),
            g("label", null, [
              Z(h(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              $e(g("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": P[20] || (P[20] = (E) => d.value.maxPrice = E)
              }, null, 512), [
                [
                  et,
                  d.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : D("", !0),
          (f(!0), y(Y, null, me(t ? ["image", "icon"] : r.value === "banner" ? ["image", "mobile"] : ["image"], (E) => (f(), y("div", PE, [
            d.value[E] ? (f(), y("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + d.value[E] + "?thumb=1",
              alt: ""
            }, null, 8, TE)) : D("", !0),
            L(Bi, {
              t: e.t,
              label: E === "icon" ? e.t("انتخاب آیکون", "Pick icon") : E === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (O) => d.value[E] = O
            }, null, 8, ["t", "label", "onPick"]),
            d.value[E] ? (f(), y("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (O) => d.value[E] = ""
            }, h(e.t("برداشتن", "Remove")), 9, VE)) : D("", !0)
          ]))), 256)),
          g("label", null, [
            Z(h(e.t("ترتیب", "Position")), 1),
            $e(g("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": P[21] || (P[21] = (E) => d.value.position = E),
              required: ""
            }, null, 512), [
              [
                et,
                d.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? D("", !0) : (f(), y("details", RE, [
            g("summary", null, h(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (f(), y(Y, null, me(x, (E, O) => g("div", qE, [
              L(Ni, {
                modelValue: k.value[O],
                "onUpdate:modelValue": (ne) => k.value[O] = ne,
                label: E,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              $e(g("input", {
                type: "time",
                "onUpdate:modelValue": (ne) => $.value[O] = ne,
                "aria-label": E
              }, null, 8, ME), [
                [et, $.value[O]]
              ])
            ])), 64))
          ])),
          g("label", DE, [
            $e(g("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": P[22] || (P[22] = (E) => d.value.published = E)
            }, null, 512), [
              [Ei, d.value.published]
            ]),
            Z(h(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          g("button", { disabled: v.value }, h(e.t("ذخیره تغییرها", "Save entry")), 9, NE),
          !t && d.value.id && d.value.published && r.value !== "banner" ? (f(), y("a", {
            key: 7,
            href: j(d.value),
            target: "_blank",
            rel: "noopener"
          }, h(e.t("مشاهده در فروشگاه", "Open storefront")), 9, LE)) : D("", !0),
          d.value.id ? (f(), y("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: v.value,
            onClick: P[23] || (P[23] = (E) => ae(!0))
          }, h(e.t("حذف مورد", "Delete entry")), 9, FE)) : D("", !0),
          g("p", BE, h(v.value ? e.t("در حال دریافت…", "Loading…") : m.value), 1)
        ], 32))
      ])
    ], 40, vE));
  }
}), UE = (e) => () => ke(Tf, { t: e, module: "content" }), jE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: UE
}, Symbol.toStringTag, { value: "Module" })), zE = _t("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), HE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: zE
}, Symbol.toStringTag, { value: "Module" })), WE = _t("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), KE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: WE
}, Symbol.toStringTag, { value: "Module" })), _E = _t("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), GE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _E
}, Symbol.toStringTag, { value: "Module" })), JE = _t("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), YE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: JE
}, Symbol.toStringTag, { value: "Module" })), XE = (e) => {
  const t = A(!1);
  return () => ke("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (n) => t.value = n.target.open
  }, [
    ke("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? ke(Pf, { t: e }) : null
  ]);
}, ZE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: XE
}, Symbol.toStringTag, { value: "Module" })), QE = _t("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), eO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: QE
}, Symbol.toStringTag, { value: "Module" })), tO = (e) => () => ke(dr, { t: e, depth: 0, anchor: "locations" }), nO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: tO
}, Symbol.toStringTag, { value: "Module" })), lO = _t("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), aO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: lO
}, Symbol.toStringTag, { value: "Module" })), iO = (e) => () => ke(Tf, { t: e, module: "navigation" }), oO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: iO
}, Symbol.toStringTag, { value: "Module" })), sO = _t("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), rO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: sO
}, Symbol.toStringTag, { value: "Module" })), uO = _t("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), dO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: uO
}, Symbol.toStringTag, { value: "Module" })), cO = _t("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), fO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: cO
}, Symbol.toStringTag, { value: "Module" })), vO = { class: "place-actions" }, mO = {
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
      const w = b.filter((S) => !(S.id in u.value)).map((S) => S.id);
      if (s.has("popular") && w.length) {
        for (const S of w) u.value[S] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams(w.map((S) => ["item", S]))).then((S) => S.ok ? S.json() : null).then((S) => {
          if (S != null && S.counts) for (const B of w) u.value[B] = S.counts[B] ?? 0;
        }).catch(() => {
        });
      }
      const k = new URLSearchParams();
      for (const S of b) !S.photo && !(S.id in d.value) && (d.value[S.id] = null, k.append("preview", S.id));
      if (k.size)
        try {
          const S = await fetch("/api/v1/catalog/variants?" + k);
          if (!S.ok) throw Error();
          for (const B of (await S.json()).rows) d.value[B.item.id] = ((x = ($ = B.images) == null ? void 0 : $[0]) == null ? void 0 : x.url) || null;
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
    return (b, w) => (f(), J(Ol, {
      "action-width": 198,
      onVisible: c,
      rows: v.value,
      columns: o,
      locale: C(l),
      "row-key": "id",
      "image-key": "photo",
      "image-alt-key": "title",
      title: e.t("کالاها و تنوع‌ها", "Products and variants"),
      views: ["table", "cards"],
      "storage-key": "catalog-products",
      features: { actions: !0, filters: !0, hide: !0, persist: !0, density: !0, reorder: !0, pin: !0 }
    }, {
      toolbar: W(() => [
        L(ot, {
          class: "add-action",
          onClick: w[0] || (w[0] = (k) => n())
        }, {
          default: W(() => [
            Z(h(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": W(({ row: k }) => [
        g("span", {
          class: at(["state-chip", k.source.item.isActive && k.source.item.isSellable && k.stock > 0 ? "success" : "warning"])
        }, h(k.state), 3)
      ]),
      "cell-price": W(({ value: k }) => [
        Z(h(C(a).format(k)), 1)
      ]),
      "cell-stock": W(({ value: k }) => [
        Z(h(C(a).format(k)), 1)
      ]),
      actions: W(({ row: k }) => [
        g("div", vO, [
          C(s).has("ratings") ? (f(), J(zt, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: ($) => r(k, "ratings")
          }, null, 8, ["label", "onClick"])) : D("", !0),
          C(s).has("reviews") ? (f(), J(zt, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: ($) => r(k, "reviews")
          }, null, 8, ["label", "onClick"])) : D("", !0),
          L(zt, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + k.title,
            onClick: ($) => b.$emit("edit", k.source)
          }, null, 8, ["label", "onClick"]),
          L(zt, {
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
function pO(e) {
  const t = A(""), n = A(), l = A([]), a = A([]), i = A(), o = A(""), s = A(!1);
  async function u(m) {
    if (!(s.value || !await bn(e("این قلم حذف شود؟ ", "Delete this item? ") + m.item.title + " · " + m.item.code))) {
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
    const p = m.item, b = (S, B, T, N = "number", q = {}) => ke("label", [S, ke("input", { type: N, name: B, value: T, dir: "ltr", min: 0, step: "any", ...q })]), w = (S, B, T) => ke("label", [S, ke(rt, {}, () => ke("select", { name: B, value: (T == null ? void 0 : T.id) || "" }, [ke("option", { value: "" }, "—"), ...a.value.map((N) => ke("option", { value: N.id }, N.title))]))]), k = (S, B, T) => ke("label", { class: "check" }, [ke("input", { type: "checkbox", name: S, checked: T }), B]);
    return ke("form", { key: p.id, onSubmit: c }, [
      ke("h2", p.title),
      t.value && !(($ = n.value) != null && $.length) ? ke("img", { src: t.value, alt: p.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : ke("div", { class: "gallery" }, (n.value ?? ((x = m.images) == null ? void 0 : x.map((S) => S.url)) ?? []).map((S, B, T) => ke("div", { key: S }, [
        ke("img", { src: S, alt: p.title, width: 72, height: 72 }),
        ke("button", { type: "button", class: "link", disabled: B === 0, onClick: () => n.value = [S, ...T.filter((N) => N !== S)] }, e("تصویر اصلی", "Cover")),
        ke("button", { type: "button", class: "link", onClick: () => n.value = T.filter((N) => N !== S) }, e("برداشتن", "Remove"))
      ]))),
      ke(Bi, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (S) => {
        var T;
        const B = n.value ?? ((T = m.images) == null ? void 0 : T.map((N) => N.url)) ?? [];
        n.value = Array.from(/* @__PURE__ */ new Set([...B, "/media/library/" + S]));
      } }),
      ke("div", { class: "pair" }, [b(e("کد کالا", "SKU"), "code", p.code, "text", { required: !0 }), b(e("بارکد", "Barcode"), "barcode", p.barcode, "text")]),
      ke("div", { class: "pair" }, [b(e("قیمت به ریال", "Price in IRR"), "price", m.price, "number", { required: !0, min: 1, step: 1 }), b(e("موجودی", "Stock"), "stock", p.totalInventory, "number", { required: !0, step: 1 })]),
      ke("div", { class: "pair" }, [w(e("واحد اصلی", "Primary unit"), "primary", p.primaryUnit), w(e("واحد دوم", "Secondary unit"), "secondary", p.secondaryUnit)]),
      ke("div", { class: "pair" }, [b(e("وزن", "Weight"), "weight", p.weight), b(e("حجم", "Volume"), "volume", p.volume)]),
      b(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", p.consumerFee),
      b(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", p.unitsRatio),
      ke("div", { class: "pair" }, [b(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", p.taxRate), b(e("نرخ عوارض", "Duty rate"), "duty", p.dutyRate)]),
      ke("div", { class: "pair" }, [k("active", e("فعال", "Active"), p.isActive), k("sellable", e("قابل فروش", "Sellable"), p.isSellable)]),
      ke("button", { disabled: s.value }, e("ذخیره تغییرات", "Save changes")),
      ke("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", o.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => ke("section", { id: "products" }, [
    o.value ? ke("p", { role: "status" }, o.value) : null,
    i.value ? v(i.value) : ke(mO, { rows: l.value, t: e, onRemove: u, onEdit: (m) => {
      o.value = "", location.hash = "products-edit-" + m.item.id;
    } })
  ]);
}
const hO = "after", gO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: pO,
  placement: hO
}, Symbol.toStringTag, { value: "Module" })), yO = (e) => () => ke(dr, { t: e, depth: 1, anchor: "provinces" }), bO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yO
}, Symbol.toStringTag, { value: "Module" })), kO = ["id"], wO = {
  key: 0,
  class: "subject-heading"
}, CO = ["src"], SO = ["href"], xO = { href: "#products" }, $O = {
  key: 1,
  role: "alert"
}, EO = {
  key: 2,
  role: "status"
}, OO = { class: "place-actions" }, IO = { key: 4 }, AO = {
  key: 0,
  role: "alert"
}, PO = ["disabled"], Vf = {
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
      var S, B;
      const [w, k] = location.hash.slice(1).split("?"), $ = ++m;
      if (w !== e.kind) return;
      const x = s.value = new URLSearchParams(k).get("item") || "";
      i.value = !0, o.value = "", a.value = [], u.value = null;
      try {
        const T = await nt(n + "?authors=1&item=" + encodeURIComponent(x)), N = t ? T.reviews : T, q = new Set(N.map((te) => t ? te.item : te.kind === "product" ? te.key : null).filter(Boolean));
        x && q.add(x);
        const V = new URLSearchParams();
        for (const te of q) V.append("preview", te);
        const K = /* @__PURE__ */ new Map();
        if (V.size) {
          const te = await nt("/api/v1/catalog/variants?" + V).catch(() => null);
          for (const Q of (te == null ? void 0 : te.rows) || []) K.set(Q.item.id, { title: Q.item.title, code: Q.item.code, photo: (B = (S = Q.images) == null ? void 0 : S[0]) == null ? void 0 : B.url });
        }
        if ($ !== m) return;
        u.value = K.get(x), a.value = N.map((te, Q) => {
          var ie, X, G, ae;
          return { ...te, ...K.get(te.item || te.key) || { title: ((X = (ie = T.items) == null ? void 0 : ie[Q]) == null ? void 0 : X.name) || (te.kind === "seller" ? e.t("فروشگاه", "Store") : e.t("کالای خارج از دسترس", "Unavailable product")), code: ((ae = (G = T.items) == null ? void 0 : G[Q]) == null ? void 0 : ae.code) || "–" }, author: te.author || e.t("مشتری", "Customer"), score: "★".repeat(te.stars || 0) };
        }), x || window.dispatchEvent(new CustomEvent(e.kind + "-count", { detail: N.length }));
      } catch {
        $ === m && (o.value = e.t("صف بررسی در دسترس نیست.", "Queue unavailable."));
      } finally {
        $ === m && (i.value = !1);
      }
    }
    async function b(w, k) {
      if (!(i.value || k === !1 && !await bn(e.t("این مورد رد شود؟", "Reject this entry?")))) {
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
    return Ze(() => {
      window.addEventListener("hashchange", p), p();
    }), Ot(() => {
      m++, window.removeEventListener("hashchange", p);
    }), (w, k) => {
      var $, x, S;
      return f(), y("section", { id: e.kind }, [
        g("h2", null, h(C(l)), 1),
        s.value ? (f(), y("div", wO, [
          ($ = u.value) != null && $.photo ? (f(), y("img", {
            key: 0,
            src: u.value.photo,
            alt: "",
            width: "50",
            height: "50"
          }, null, 8, CO)) : D("", !0),
          g("strong", null, h((x = u.value) == null ? void 0 : x.title) + " · " + h((S = u.value) == null ? void 0 : S.code), 1),
          g("a", {
            href: "#" + e.kind
          }, h(e.t("همه", "All")), 9, SO),
          g("a", xO, h(e.t("بازگشت به کالاها", "Products")), 1)
        ])) : D("", !0),
        o.value && !r.value ? (f(), y("p", $O, h(o.value), 1)) : i.value ? (f(), y("p", EO, h(e.t("در حال دریافت…", "Loading…")), 1)) : a.value.length ? (f(), J(Ol, {
          key: 3,
          columns: v,
          rows: a.value,
          title: C(l),
          "row-key": "id",
          "action-width": 145,
          features: { actions: !0, filters: !0 },
          locale: e.t("fa", "en"),
          views: ["table", "cards"],
          "image-key": "photo",
          "image-alt-key": "title"
        }, {
          actions: W(({ row: B }) => [
            g("div", OO, [
              t ? (f(), J(zt, {
                key: 0,
                icon: "reply",
                label: e.t("پاسخ", "Reply"),
                onClick: (T) => {
                  c.value = B, d.value = B.reply || "", r.value = !0;
                }
              }, null, 8, ["label", "onClick"])) : D("", !0),
              L(zt, {
                icon: "check",
                tone: "success",
                label: e.t("انتشار", "Publish"),
                onClick: (T) => b(B, !0)
              }, null, 8, ["label", "onClick"]),
              L(zt, {
                icon: "x",
                tone: "danger",
                label: e.t("رد", "Reject"),
                onClick: (T) => b(B, !1)
              }, null, 8, ["label", "onClick"])
            ])
          ]),
          _: 1
        }, 8, ["rows", "title", "locale"])) : (f(), y("p", IO, h(e.t("موردی در انتظار بررسی نیست.", "Queue empty.")), 1)),
        t ? (f(), J(vn, {
          key: 5,
          modelValue: r.value,
          "onUpdate:modelValue": k[2] || (k[2] = (B) => r.value = B),
          title: e.t("پاسخ به دیدگاه", "Reply to review")
        }, {
          default: W(() => {
            var B;
            return [
              g("form", {
                class: "reply-editor",
                onSubmit: k[1] || (k[1] = Fe((T) => b(c.value), ["prevent"]))
              }, [
                g("blockquote", null, h((B = c.value) == null ? void 0 : B.text), 1),
                g("label", null, [
                  Z(h(e.t("پاسخ تا زمان انتشار فقط برای نویسنده دیده می‌شود.", "Only the author sees this until publication.")), 1),
                  $e(g("textarea", {
                    required: "",
                    maxlength: "1000",
                    "onUpdate:modelValue": k[0] || (k[0] = (T) => d.value = T)
                  }, null, 512), [
                    [et, d.value]
                  ])
                ]),
                o.value ? (f(), y("p", AO, h(o.value), 1)) : D("", !0),
                g("button", {
                  class: "add-action",
                  disabled: i.value || !d.value.trim()
                }, h(e.t("ثبت پاسخ", "Save reply")), 9, PO)
              ], 32)
            ];
          }),
          _: 1
        }, 8, ["modelValue", "title"])) : D("", !0)
      ], 8, kO);
    };
  }
}, TO = {
  __name: "Ratings",
  props: ["t"],
  setup(e) {
    return (t, n) => (f(), J(Vf, {
      t: e.t,
      kind: "ratings"
    }, null, 8, ["t"]));
  }
}, VO = (e) => () => ke(TO, { t: e }), RO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: VO
}, Symbol.toStringTag, { value: "Module" })), qO = _t("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), MO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: qO
}, Symbol.toStringTag, { value: "Module" })), DO = {
  __name: "Reviews",
  props: ["t"],
  setup(e) {
    return (t, n) => (f(), J(Vf, {
      t: e.t,
      kind: "reviews"
    }, null, 8, ["t"]));
  }
}, NO = (e) => () => ke(DO, { t: e }), LO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: NO
}, Symbol.toStringTag, { value: "Module" })), FO = _t("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), BO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: FO
}, Symbol.toStringTag, { value: "Module" })), UO = {
  key: 0,
  class: "resource-bar"
}, jO = ["value", "disabled", "aria-label"], zO = ["value"], HO = ["disabled"], WO = {
  key: 1,
  class: "term-heading"
}, KO = ["aria-label"], _O = {
  key: 2,
  role: "alert"
}, GO = {
  key: 3,
  role: "status"
}, JO = ["inert"], YO = { key: 0 }, XO = { value: "" }, ZO = ["disabled", "value"], QO = {
  key: 1,
  class: "pair"
}, eI = {
  key: 0,
  class: "tax-asset"
}, tI = {
  key: 1,
  class: "tax-asset"
}, nI = ["value"], lI = { key: 0 }, aI = { class: "term-actions" }, iI = {
  type: "submit",
  class: "add-action"
}, oI = ["aria-pressed", "onClick"], sI = { key: 0 }, rI = ["value"], uI = { key: 0 }, dI = { key: 1 }, cI = ["value"], fI = ["onUpdate:modelValue"], vI = ["value"], mI = ["onUpdate:modelValue", "inputmode"], pI = /* @__PURE__ */ Ve({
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
      function I(P, E) {
        for (const O of P) {
          const ne = E + O.name;
          j.push({ id: O.id, name: ne }), I(O.children || [], ne + " / ");
        }
      }
      return I(i.value, ""), j;
    }), $ = U(() => a.value.filter((j) => j.kind === "brand")), x = U(() => a.value.filter((j) => j.kind === "attribute")), S = U(() => {
      const j = new Map(k.value.map((I) => [I.id, I.name]));
      return a.value.filter((I) => I.kind === l.value).map((I) => {
        var P;
        return {
          id: I.id,
          name: I.name,
          slug: I.slug,
          position: I.position,
          parent: j.get(I.parent || "") || e.t("ریشه", "Root"),
          type: ((P = n.find(([E]) => E === I.type)) == null ? void 0 : P[1]) || "—"
        };
      });
    }), B = U(() => [
      { key: "name", label: e.t("نام", "Name") },
      ...l.value === "category" ? [{ key: "parent", label: e.t("مسیر والد", "Parent path") }] : [],
      ...l.value === "attribute" ? [{ key: "type", label: e.t("نوع مقدار", "Value type") }] : [{ key: "slug", label: e.t("نامک", "Slug") }],
      { key: "position", label: e.t("ترتیب", "Position"), type: "number" }
    ]);
    function T(j) {
      var E;
      const I = new Map(a.value.map((O) => [O.id, O.parent])), P = /* @__PURE__ */ new Set();
      for (; j && !P.has(j); ) {
        if (j === ((E = o.value) == null ? void 0 : E.id)) return !0;
        P.add(j), j = I.get(j) || "";
      }
      return !1;
    }
    async function N(j, I = "GET", P) {
      const E = await fetch("/api/v1/catalog/" + j, {
        method: I,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(P),
        cache: "no-store"
      });
      if (!E.ok) throw E.status;
      if (E.status !== 204) return E.json();
    }
    async function q(j) {
      if (!u.value) {
        u.value = !0, d.value = "", r.value = "";
        try {
          await j();
        } catch (I) {
          r.value = I === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : I === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : I === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          u.value = !1;
        }
      }
    }
    async function V() {
      const j = await N("taxonomy");
      a.value = j.terms, i.value = j.tree, c.value = !0;
    }
    function K(j = "") {
      var P;
      const I = a.value.find((E) => E.id === j);
      o.value = I ? { ...I, parent: I.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: l.value,
        ...l.value === "attribute" ? { type: "text" } : { parent: "" }
      }, s.value = ((P = I == null ? void 0 : I.options) == null ? void 0 : P.join(`
`)) || "";
    }
    function te(j) {
      q(async () => {
        l.value = j, o.value = void 0, m.value = void 0, p.value = void 0, await V(), j === "group" && await X("");
      });
    }
    function Q() {
      q(async () => {
        const j = { ...o.value };
        j.kind === "attribute" && (j.options = j.type === "choice" ? s.value.split(/\r?\n/).map((I) => I.trim()).filter(Boolean) : []), await N(j.id ? "terms/" + j.id : "terms", j.id ? "PUT" : "POST", j), o.value = void 0, await V(), d.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function ie(j) {
      const I = a.value.find((P) => P.id === j);
      await bn(e.t("حذف شود؟ ", "Delete? ") + I.name) && q(async () => {
        await N("terms/" + I.id, "DELETE", { revision: I.revision }), o.value = void 0, await V(), d.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function X(j) {
      const I = await N(
        "groups?" + (j ? "after=" + j + "&" : "") + "q=" + encodeURIComponent(b.value)
      );
      v.value = I, w.value = j, m.value = void 0, p.value = void 0;
    }
    function G(j) {
      q(async () => {
        const I = await N("groups/" + j.id);
        m.value = j, p.value = I;
      });
    }
    function ae() {
      q(async () => {
        const j = p.value, I = Object.fromEntries(
          Object.entries(j.values).filter(([, P]) => P == null ? void 0 : P.trim())
        );
        await N("groups/" + m.value.id, "PUT", {
          ...j,
          values: I,
          primary: j.categories.length === 1 ? j.categories[0] : j.categories.length ? j.primary : ""
        }), j.revision++, d.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (j, I) => {
      var P, E;
      return f(), y("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: I[21] || (I[21] = (O) => {
          O.target.open && !c.value && te("category");
        })
      }, [
        g("summary", null, h(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        o.value ? (f(), y("div", WO, [
          g("strong", null, h(o.value.id ? e.t("ویرایش", "Edit") : e.t("افزودن", "Add")) + " · " + h((P = t.find((O) => O[0] === l.value)) == null ? void 0 : P[1]), 1),
          g("button", {
            class: "return-list",
            "aria-label": e.t("بازگشت به فهرست", "Back to list"),
            onClick: I[2] || (I[2] = (O) => o.value = void 0)
          }, [
            L(Ne, { name: "chevron-left" })
          ], 8, KO)
        ])) : (f(), y("div", UO, [
          L(rt, null, {
            default: W(() => [
              g("select", {
                class: "resource-list",
                value: l.value,
                disabled: u.value,
                "aria-label": e.t("نوع فهرست", "List type"),
                onChange: I[0] || (I[0] = (O) => te(O.target.value))
              }, [
                (f(), y(Y, null, me(t, ([O, ne]) => g("option", {
                  key: O,
                  value: O
                }, h(ne), 9, zO)), 64))
              ], 40, jO)
            ]),
            _: 1
          }),
          l.value !== "group" ? (f(), y("button", {
            key: 0,
            type: "button",
            class: "add-action",
            disabled: u.value,
            onClick: I[1] || (I[1] = (O) => K())
          }, [
            L(Ne, { name: "plus" }),
            Z(h(e.t("افزودن", "Add")), 1)
          ], 8, HO)) : D("", !0)
        ])),
        r.value ? (f(), y("p", _O, h(r.value), 1)) : D("", !0),
        d.value ? (f(), y("p", GO, h(d.value), 1)) : D("", !0),
        c.value ? (f(), y("div", {
          key: 4,
          class: "tax-grid",
          inert: u.value
        }, [
          l.value !== "group" ? (f(), y(Y, { key: 0 }, [
            o.value ? (f(), y("form", {
              key: o.value.id,
              class: "term-editor",
              onSubmit: Fe(Q, ["prevent"])
            }, [
              L(ht, {
                modelValue: o.value.name,
                "onUpdate:modelValue": I[4] || (I[4] = (O) => o.value.name = O),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              L(ht, {
                modelValue: o.value.slug,
                "onUpdate:modelValue": I[5] || (I[5] = (O) => o.value.slug = O),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              L(ht, {
                modelValue: o.value.position,
                "onUpdate:modelValue": I[6] || (I[6] = (O) => o.value.position = O),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              l.value === "category" ? (f(), y("label", YO, [
                Z(h(e.t("والد", "Parent")), 1),
                L(rt, null, {
                  default: W(() => [
                    $e(g("select", {
                      "onUpdate:modelValue": I[7] || (I[7] = (O) => o.value.parent = O)
                    }, [
                      g("option", XO, h(e.t("ریشه", "Root")), 1),
                      (f(!0), y(Y, null, me(k.value, (O) => (f(), y("option", {
                        key: O.id,
                        disabled: T(O.id),
                        value: O.id
                      }, h(O.name), 9, ZO))), 128))
                    ], 512), [
                      [mt, o.value.parent]
                    ])
                  ]),
                  _: 1
                })
              ])) : D("", !0),
              l.value !== "attribute" ? (f(), y("div", QO, [
                L(ht, {
                  modelValue: o.value.image,
                  "onUpdate:modelValue": I[8] || (I[8] = (O) => o.value.image = O),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                L(ht, {
                  modelValue: o.value.icon,
                  "onUpdate:modelValue": I[9] || (I[9] = (O) => o.value.icon = O),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                L(Bi, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: I[10] || (I[10] = (O) => {
                    o.value && (o.value.image = O);
                  })
                }, null, 8, ["t", "label"]),
                L(Bi, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: I[11] || (I[11] = (O) => {
                    o.value && (o.value.icon = O);
                  })
                }, null, 8, ["t", "label"]),
                o.value.image ? (f(), y("small", eI, "media/taxonomy/" + h(o.value.image) + ".webp", 1)) : D("", !0),
                o.value.icon ? (f(), y("small", tI, "media/icons/" + h(o.value.icon) + ".webp", 1)) : D("", !0)
              ])) : (f(), y(Y, { key: 2 }, [
                g("label", null, [
                  Z(h(e.t("نوع مقدار", "Value type")), 1),
                  L(rt, null, {
                    default: W(() => [
                      $e(g("select", {
                        "onUpdate:modelValue": I[12] || (I[12] = (O) => o.value.type = O)
                      }, [
                        (f(), y(Y, null, me(n, ([O, ne]) => g("option", {
                          key: O,
                          value: O
                        }, h(ne), 9, nI)), 64))
                      ], 512), [
                        [mt, o.value.type]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                o.value.type === "choice" ? (f(), y("label", lI, [
                  Z(h(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                  $e(g("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": I[13] || (I[13] = (O) => s.value = O)
                  }, null, 512), [
                    [et, s.value]
                  ])
                ])) : D("", !0)
              ], 64)),
              g("div", aI, [
                g("button", iI, [
                  L(Ne, { name: "check" }),
                  Z(h(e.t("ذخیره", "Save")), 1)
                ])
              ])
            ], 32)) : (f(), J(Ol, {
              key: l.value,
              columns: B.value,
              rows: S.value,
              title: (E = t.find((O) => O[0] === l.value)) == null ? void 0 : E[1],
              "row-key": "id",
              views: ["table", "cards"],
              features: { actions: !0, filters: !0 },
              locale: e.t("fa", "en"),
              onOpen: I[3] || (I[3] = (O) => K(O.id))
            }, {
              actions: W(({ row: O }) => [
                L(zt, {
                  icon: "pencil",
                  label: e.t("ویرایش", "Edit"),
                  onClick: (ne) => K(O.id)
                }, null, 8, ["label", "onClick"]),
                L(zt, {
                  icon: "trash",
                  tone: "danger",
                  label: e.t("حذف", "Delete"),
                  onClick: (ne) => ie(O.id)
                }, null, 8, ["label", "onClick"])
              ]),
              _: 1
            }, 8, ["columns", "rows", "title", "locale"]))
          ], 64)) : (f(), y(Y, { key: 1 }, [
            g("div", null, [
              g("form", {
                class: "tax-search",
                onSubmit: I[15] || (I[15] = Fe((O) => q(() => X("")), ["prevent"]))
              }, [
                L(ht, {
                  modelValue: b.value,
                  "onUpdate:modelValue": I[14] || (I[14] = (O) => b.value = O),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                g("button", null, h(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              g("ul", null, [
                (f(!0), y(Y, null, me(v.value, (O) => {
                  var ne;
                  return f(), y("li", {
                    key: O.id
                  }, [
                    g("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": O.id === ((ne = m.value) == null ? void 0 : ne.id),
                      onClick: (Be) => G(O)
                    }, h(O.name) + " · " + h(O.id), 9, oI)
                  ]);
                }), 128))
              ]),
              v.value.length ? D("", !0) : (f(), y("p", sI, h(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              w.value ? (f(), y("button", {
                key: 1,
                class: "link",
                onClick: I[16] || (I[16] = (O) => q(() => X("")))
              }, h(e.t("از ابتدا", "First page")), 1)) : D("", !0),
              v.value.length === 50 ? (f(), y("button", {
                key: 2,
                onClick: I[17] || (I[17] = (O) => q(() => X(v.value.at(-1).id)))
              }, h(e.t("ادامه", "More")), 1)) : D("", !0)
            ]),
            p.value && m.value ? (f(), y("form", {
              key: 0,
              onSubmit: Fe(ae, ["prevent"])
            }, [
              g("h2", null, h(m.value.name), 1),
              g("label", null, [
                Z(h(e.t("برند", "Brand")), 1),
                L(rt, null, {
                  default: W(() => [
                    $e(g("select", {
                      "onUpdate:modelValue": I[18] || (I[18] = (O) => p.value.brand = O)
                    }, [
                      I[22] || (I[22] = g("option", { value: "" }, "—", -1)),
                      (f(!0), y(Y, null, me($.value, (O) => (f(), y("option", {
                        key: O.id,
                        value: O.id
                      }, h(O.name), 9, rI))), 128))
                    ], 512), [
                      [mt, p.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              k.value.length ? (f(), y("fieldset", uI, [
                g("legend", null, h(e.t("دسته‌ها", "Categories")), 1),
                (f(!0), y(Y, null, me(k.value, (O) => (f(), J(Gn, {
                  key: O.id,
                  value: O.id,
                  modelValue: p.value.categories,
                  "onUpdate:modelValue": I[19] || (I[19] = (ne) => p.value.categories = ne)
                }, {
                  default: W(() => [
                    Z(h(O.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : D("", !0),
              p.value.categories.length > 1 ? (f(), y("label", dI, [
                Z(h(e.t("دستهٔ اصلی", "Primary category")), 1),
                L(rt, null, {
                  default: W(() => [
                    $e(g("select", {
                      required: "",
                      "onUpdate:modelValue": I[20] || (I[20] = (O) => p.value.primary = O)
                    }, [
                      (f(!0), y(Y, null, me(k.value.filter(
                        (O) => p.value.categories.includes(O.id)
                      ), (O) => (f(), y("option", {
                        key: O.id,
                        value: O.id
                      }, h(O.name), 9, cI))), 128))
                    ], 512), [
                      [mt, p.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : D("", !0),
              (f(!0), y(Y, null, me(x.value, (O) => (f(), y("label", {
                key: O.id
              }, [
                Z(h(O.name) + " ", 1),
                O.type === "choice" || O.type === "boolean" ? (f(), J(rt, { key: 0 }, {
                  default: W(() => [
                    $e(g("select", {
                      "onUpdate:modelValue": (ne) => p.value.values[O.id] = ne
                    }, [
                      I[23] || (I[23] = g("option", { value: "" }, "—", -1)),
                      (f(!0), y(Y, null, me(O.type === "choice" ? O.options : ["true", "false"], (ne) => (f(), y("option", {
                        key: ne,
                        value: ne
                      }, h(O.type === "boolean" ? ne === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : ne), 9, vI))), 128))
                    ], 8, fI), [
                      [mt, p.value.values[O.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : $e((f(), y("input", {
                  key: 1,
                  "onUpdate:modelValue": (ne) => p.value.values[O.id] = ne,
                  inputmode: O.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, mI)), [
                  [et, p.value.values[O.id]]
                ])
              ]))), 128)),
              g("button", null, h(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
            ], 32)) : D("", !0)
          ], 64))
        ], 8, JO)) : D("", !0)
      ], 32);
    };
  }
}), hI = (e) => () => ke(pI, { t: e }), gI = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: hI
}, Symbol.toStringTag, { value: "Module" })), yI = _t("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), bI = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yI
}, Symbol.toStringTag, { value: "Module" })), kI = { class: "home-editor" }, wI = ["disabled"], CI = ["onUpdate:modelValue"], SI = ["onUpdate:modelValue"], xI = { key: 0 }, $I = ["onUpdate:modelValue", "required"], EI = { value: "" }, OI = ["value"], II = ["value"], AI = ["disabled", "onClick"], PI = ["disabled", "onClick"], TI = ["onClick"], VI = ["disabled", "onClick"], RI = ["onClick"], qI = ["value"], MI = ["disabled"], DI = { role: "status" }, NI = ["disabled"], Lu = "/api/v1/themes/home", LI = /* @__PURE__ */ Ve({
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
          fetch(Lu),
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
        const r = await fetch(Lu, {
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
    return Ze(s), (r, c) => (f(), y("details", kI, [
      g("summary", null, h(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      g("p", null, h(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      n.value ? (f(), y("form", {
        key: 0,
        onSubmit: Fe(u, ["prevent"])
      }, [
        g("fieldset", { disabled: o.value }, [
          (f(!0), y(Y, null, me(n.value.sections, (v, m) => (f(), y("div", {
            key: m,
            class: "section-row"
          }, [
            g("strong", null, h(m + 1) + " · " + h(t[v.kind]), 1),
            g("label", null, [
              Z(h(e.t("عنوان دلخواه", "Heading")), 1),
              $e(g("input", {
                "onUpdate:modelValue": (p) => v.heading = p,
                maxlength: "90"
              }, null, 8, CI), [
                [et, v.heading]
              ])
            ]),
            g("label", null, [
              Z(h(v.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              $e(g("input", {
                type: "number",
                "onUpdate:modelValue": (p) => v.limit = p,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, SI), [
                [
                  et,
                  v.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(v.kind) ? (f(), y("label", xI, [
              Z(h(e.t("منبع", "Source")) + " ", 1),
              L(rt, null, {
                default: W(() => [
                  $e(g("select", {
                    "onUpdate:modelValue": (p) => v.target = p,
                    required: v.kind === "showcase"
                  }, [
                    g("option", EI, h(v.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (f(!0), y(Y, null, me(l.value.filter(
                      (p) => p.kind === (v.kind === "showcase" ? "collection" : v.kind)
                    ), (p) => (f(), y("option", {
                      key: p.id,
                      value: p.id
                    }, h(p.title), 9, OI))), 128)),
                    v.target && !l.value.some((p) => p.id === v.target) ? (f(), y("option", {
                      key: 0,
                      value: v.target,
                      disabled: ""
                    }, h(e.t("حذف شده", "Deleted")), 9, II)) : D("", !0)
                  ], 8, $I), [
                    [mt, v.target]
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
              }, h(e.t("بالاتر", "Up")), 9, AI),
              g("button", {
                class: "link",
                type: "button",
                disabled: m === n.value.sections.length - 1,
                onClick: (p) => d(m, 1)
              }, h(e.t("پایین‌تر", "Down")), 9, PI),
              v.kind !== "products" ? (f(), y(Y, { key: 0 }, [
                g("button", {
                  class: "link",
                  type: "button",
                  onClick: (p) => v.hidden = !v.hidden
                }, h(v.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, TI),
                g("button", {
                  class: "link",
                  type: "button",
                  disabled: n.value.sections.length >= 16,
                  onClick: (p) => n.value.sections.splice(m + 1, 0, { ...v })
                }, h(e.t("تکثیر", "Duplicate")), 9, VI),
                g("button", {
                  class: "link",
                  type: "button",
                  onClick: (p) => n.value.sections.splice(m, 1)
                }, h(e.t("حذف", "Delete")), 9, RI)
              ], 64)) : D("", !0)
            ])
          ]))), 128)),
          g("label", null, [
            Z(h(e.t("بخش جدید", "New section")), 1),
            L(rt, null, {
              default: W(() => [
                $e(g("select", {
                  "onUpdate:modelValue": c[0] || (c[0] = (v) => a.value = v)
                }, [
                  (f(!0), y(Y, null, me(Object.keys(t).filter((v) => v !== "products"), (v) => (f(), y("option", {
                    key: v,
                    value: v
                  }, h(t[v]), 9, qI))), 128))
                ], 512), [
                  [mt, a.value]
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
            }, h(e.t("افزودن بخش", "Add section")), 9, MI),
            g("button", null, h(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, wI)
      ], 32)) : D("", !0),
      g("p", DI, h(i.value), 1),
      g("button", {
        type: "button",
        disabled: o.value,
        class: "link",
        onClick: s
      }, h(e.t("بازخوانی", "Reload")), 9, NI)
    ]));
  }
}), FI = { class: "theme-panel" }, BI = ["disabled"], UI = { role: "status" }, jI = { key: 0 }, zI = ["href"], HI = ["disabled"], WI = ["disabled", "onClick"], Fu = "/api/v1/themes", KI = /* @__PURE__ */ Ve({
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
      const d = await fetch(Fu);
      if (!d.ok) throw Error();
      t.value = await d.json();
    }
    async function s(d, r) {
      var c;
      if (!n.value) {
        n.value = !0, l.value = "";
        try {
          if (d !== void 0) {
            const v = await fetch(Fu + d, {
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
    return Ze(() => s()), (d, r) => (f(), y("div", FI, [
      L(LI, { t: e.t }, null, 8, ["t"]),
      g("form", {
        onSubmit: Fe(u, ["prevent"])
      }, [
        L(ur, {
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
        }, h(e.t("نصب قالب", "Install theme")), 9, BI)
      ], 32),
      g("p", UI, h(l.value), 1),
      t.value ? (f(!0), y(Y, { key: 0 }, me(i.value, (c) => (f(), y("div", {
        class: "theme-version",
        key: c.id
      }, [
        g("strong", null, [
          g("bdi", null, h(c.name), 1),
          r[3] || (r[3] = Z()),
          g("bdi", null, h(c.version), 1)
        ]),
        t.value.active === c.id ? (f(), y("small", jI, h(e.t("فعال", "Active")), 1)) : D("", !0),
        g("a", {
          href: "/?theme_preview=" + c.id,
          target: "_blank",
          rel: "noopener"
        }, h(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, zI),
        t.value.previous === c.id ? (f(), y("button", {
          key: 1,
          class: "link",
          disabled: n.value,
          onClick: r[1] || (r[1] = (v) => s("/rollback"))
        }, h(e.t("بازگشت به این نسخه", "Restore this version")), 9, HI)) : t.value.active !== c.id ? (f(), y("button", {
          key: 2,
          disabled: n.value,
          onClick: (v) => s("/" + c.id + "/activate")
        }, h(e.t("فعال‌سازی", "Activate")), 9, WI)) : D("", !0)
      ]))), 128)) : n.value ? D("", !0) : (f(), y("button", {
        key: 1,
        onClick: r[2] || (r[2] = (c) => s())
      }, h(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), _I = (e) => {
  const t = A(!1);
  return () => ke("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (n) => t.value = n.target.open
  }, [
    ke("summary", e("قالب فروشگاه", "Themes")),
    t.value ? ke(KI, { t: e }) : null
  ]);
}, GI = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _I
}, Symbol.toStringTag, { value: "Module" })), JI = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": y$, "./pages/cities.ts": x$, "./pages/connections.ts": E$, "./pages/content.ts": jE, "./pages/coupons.ts": HE, "./pages/customers.ts": KE, "./pages/inventory.ts": GE, "./pages/invoices.ts": YE, "./pages/library.ts": ZE, "./pages/licenses.ts": eO, "./pages/locations.ts": nO, "./pages/messages.ts": aO, "./pages/navigation.ts": oO, "./pages/orders.ts": rO, "./pages/payments.ts": dO, "./pages/popular.ts": fO, "./pages/products.ts": gO, "./pages/provinces.ts": bO, "./pages/ratings.ts": RO, "./pages/referrals.ts": MO, "./pages/reviews.ts": LO, "./pages/support.ts": BO, "./pages/taxonomy.ts": gI, "./pages/team.ts": bI, "./pages/themes.ts": GI });
function YI(e, t) {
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
    const d = JI["./pages/" + u + ".ts"];
    if (!d) continue;
    const r = d.placement === "after" ? i : a, c = l[u];
    c && !n.includes("owner") && !n.includes(c[0] + ".write") ? r.push(_t(c[0], u, c[1], c[2], c[3])(t)) : r.push(d.default(t));
  }
  return { before: a, after: i };
}
const XI = ["aria-label", "aria-pressed"], ZI = {
  __name: "ChartPoint",
  props: { label: String, selected: Boolean, percent: Number, bar: Boolean },
  setup(e) {
    return (t, n) => (f(), y("button", {
      type: "button",
      "aria-label": e.label,
      "aria-pressed": e.selected
    }, [
      g("i", {
        class: at({ bar: e.bar }),
        style: sn({ "--v": e.percent + "%" }),
        "aria-hidden": "true"
      }, null, 6),
      g("span", null, [
        Ce(t.$slots, "default")
      ])
    ], 8, XI));
  }
}, QI = ["data-tone"], eA = { key: 0 }, tA = { key: 1 }, nA = {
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
      class: at(["metric-card", { stacked: e.stacked }]),
      "data-tone": e.tone
    }, [
      e.icon ? (f(), J(Ne, {
        key: 0,
        name: e.icon
      }, null, 8, ["name"])) : D("", !0),
      g("span", null, h(e.title), 1),
      g("strong", null, [
        g("bdi", null, h(e.value), 1),
        e.unit ? (f(), y("small", eA, h(e.unit), 1)) : D("", !0)
      ]),
      e.description ? (f(), y("small", tA, h(e.description), 1)) : D("", !0)
    ], 10, QI));
  }
}, lA = { class: "dash-title" }, aA = { class: "dash-identity" }, iA = {
  key: 0,
  class: "dash-store"
}, oA = {
  key: 0,
  role: "status"
}, sA = {
  key: 0,
  href: "#orders"
}, rA = { class: "metrics" }, uA = { class: "plots" }, dA = { class: "order-amounts" }, cA = { class: "amount-heading" }, fA = { id: "amount-title" }, vA = {
  class: "amount-caption",
  "aria-live": "polite"
}, mA = { class: "amount-plot" }, pA = {
  class: "amount-scale",
  "aria-hidden": "true"
}, hA = { key: 0 }, gA = { key: 1 }, yA = {
  class: "amount-bars",
  role: "group",
  "aria-labelledby": "amount-title"
}, bA = { class: "ring" }, kA = {
  "aria-hidden": "true",
  viewBox: "0 0 100 100"
}, wA = ["stroke-dasharray"], CA = { class: "order-key" }, SA = { class: "latest" }, xA = ["aria-label"], $A = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, n = A(), l = A(!1), a = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", o = i ? e.t("تومان", "Toman") : e.t("ریال", "Rial"), s = (T) => a.format(T / (i ? 10 : 1)), u = (T) => s(T) + " " + o, d = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), r = U(() => {
      var T;
      return ((T = n.value) == null ? void 0 : T.items) || [];
    }), c = U(() => r.value.filter((T) => T.closed).length), v = new Intl.NumberFormat(document.documentElement.lang, { style: "percent", maximumFractionDigits: 1 }), m = U(() => n.value.totalCount > r.value.length), p = U(() => [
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
        s(r.value.reduce((T, N) => T + w(N), 0)),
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
    ]), b = A(0), w = (T) => T.netPrice ?? T.price, k = U(() => Math.max(0, ...r.value.map(w)));
    function $(T, N) {
      return [
        T.number || e.t("سفارش", "Order") + " " + a.format(N + 1),
        d.format(new Date(T.date)),
        u(w(T))
      ].join(" · ");
    }
    function x(T, N) {
      const q = { Home: 0, End: r.value.length - 1 }, V = T.currentTarget.matches(":dir(rtl)");
      q.ArrowRight = N + (V ? -1 : 1), q.ArrowLeft = N + (V ? 1 : -1), Object.hasOwn(q, T.key) && (T.preventDefault(), b.value = Math.max(0, Math.min(r.value.length - 1, q[T.key])), T.currentTarget.parentElement.children[b.value].focus());
    }
    function S(T) {
      var N;
      location.hash = "orders", (N = document.getElementById("orders")) == null || N.dispatchEvent(new CustomEvent("record", {
        detail: { path: "/v1/api/Order/{id}", key: "id", value: T }
      }));
    }
    async function B() {
      l.value = !1;
      try {
        n.value = await nt("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        l.value = !0;
      }
    }
    return Ze(() => {
      e.pages.has("orders") && B();
    }), (T, N) => (f(), y(Y, null, [
      g("div", lA, [
        g("div", null, [
          g("div", aA, [
            g("h1", null, h(e.t("پیشخوان", "Overview")), 1),
            C(t) ? (f(), y("span", iA, [
              L(Ne, {
                name: "store",
                size: 16
              }),
              g("bdi", null, h(C(t)), 1)
            ])) : D("", !0)
          ]),
          e.pages.has("orders") && !l.value ? (f(), y("small", oA, [
            n.value ? r.value.length && m.value ? (f(), y(Y, { key: 1 }, [
              Z(h(e.t("مبنای مبلغ و وضعیت", "Amount and status cover")) + " " + h(C(a).format(r.value.length)) + " " + h(e.t("سفارش اخیر از", "latest orders of")) + " " + h(C(a).format(n.value.totalCount)), 1)
            ], 64)) : r.value.length ? (f(), y(Y, { key: 2 }, [
              Z(h(e.t("گزارش همهٔ سفارش‌ها", "Report covers all orders")), 1)
            ], 64)) : D("", !0) : (f(), y(Y, { key: 0 }, [
              Z(h(e.t("در حال دریافت سفارش‌ها…", "Loading orders…")), 1)
            ], 64))
          ])) : D("", !0)
        ]),
        e.pages.has("orders") ? (f(), y("a", sA, [
          Z(h(e.t("مدیریت سفارش‌ها", "Manage orders")), 1),
          L(Ne, {
            name: "chevron-left",
            size: 16
          })
        ])) : D("", !0)
      ]),
      e.pages.has("orders") ? l.value ? (f(), J(fi, {
        key: 1,
        error: "",
        title: e.t("دریافت سفارش‌ها ناموفق بود.", "Could not load orders.")
      }, {
        default: W(() => [
          L(ot, {
            class: "dash-retry",
            onClick: B
          }, {
            default: W(() => [
              Z(h(e.t("تلاش دوباره", "Retry")), 1)
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["title"])) : n.value ? (f(), y(Y, { key: 2 }, [
        g("div", rA, [
          (f(!0), y(Y, null, me(p.value, ([q, V, K, te, Q]) => (f(), J(nA, {
            key: q,
            stacked: "",
            icon: q,
            title: K,
            tone: V,
            value: te,
            unit: Q
          }, null, 8, ["icon", "title", "tone", "value", "unit"]))), 128))
        ]),
        r.value.length ? (f(), y(Y, { key: 0 }, [
          g("div", uA, [
            g("article", dA, [
              g("div", cA, [
                g("h2", fA, h(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
                g("strong", null, h(u(w(r.value[b.value]))), 1)
              ]),
              g("div", vA, [
                g("bdi", null, h(r.value[b.value].number || e.t("سفارش", "Order") + " " + C(a).format(b.value + 1)), 1),
                Z(" · " + h(C(d).format(new Date(r.value[b.value].date))) + " · " + h(e.t("از جدید به قدیم", "Newest first")), 1)
              ]),
              g("div", mA, [
                g("div", pA, [
                  g("span", null, h(C(a).format(k.value / (i ? 10 : 1))), 1),
                  k.value ? (f(), y("span", hA, h(C(a).format(k.value / (i ? 20 : 2))), 1)) : D("", !0),
                  k.value ? (f(), y("span", gA, h(C(a).format(0)), 1)) : D("", !0)
                ]),
                g("div", yA, [
                  (f(!0), y(Y, null, me(r.value, (q, V) => (f(), J(ZI, {
                    key: q.id,
                    bar: "",
                    label: $(q, V),
                    selected: V === b.value,
                    percent: k.value ? w(q) * 100 / k.value : 0,
                    tabindex: V === b.value ? 0 : -1,
                    onClick: (K) => b.value = V,
                    onKeydown: (K) => x(K, V)
                  }, {
                    default: W(() => [
                      Z(h(C(a).format(V + 1)), 1)
                    ]),
                    _: 2
                  }, 1032, ["label", "selected", "percent", "tabindex", "onClick", "onKeydown"]))), 128))
                ])
              ])
            ]),
            g("article", null, [
              g("h2", null, h(e.t("وضعیت سفارش‌ها", "Order breakdown")), 1),
              g("div", bA, [
                (f(), y("svg", kA, [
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
                  }, null, 8, wA)
                ])),
                g("b", null, [
                  Z(h(C(a).format(r.value.length)) + " ", 1),
                  g("small", null, h(e.t("سفارش", "orders")), 1)
                ])
              ]),
              g("dl", CA, [
                (f(!0), y(Y, null, me([r.value.length - c.value, c.value], (q, V) => (f(), y("div", { key: V }, [
                  g("dt", null, h(V ? e.t("بسته", "Closed") : e.t("باز", "Open")), 1),
                  g("dd", null, [
                    Z(h(C(a).format(q)) + " ", 1),
                    g("bdi", null, "(" + h(C(v).format(q / r.value.length)) + ")", 1)
                  ])
                ]))), 128))
              ])
            ])
          ]),
          g("article", SA, [
            g("h2", null, h(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            g("table", {
              "aria-label": e.t("آخرین سفارش‌ها", "Recent orders")
            }, [
              g("thead", null, [
                g("tr", null, [
                  (f(!0), y(Y, null, me([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (q) => (f(), y("th", { key: q }, h(q), 1))), 128))
                ])
              ]),
              g("tbody", null, [
                (f(!0), y(Y, null, me(r.value.slice(0, 6), (q, V) => (f(), y("tr", {
                  key: q.id
                }, [
                  g("td", null, [
                    L(ot, {
                      variant: "ghost",
                      class: "order-link",
                      onClick: (K) => S(q.id),
                      "aria-label": $(q, V)
                    }, {
                      default: W(() => [
                        g("bdi", null, h(q.number || e.t("سفارش", "Order") + " " + C(a).format(V + 1)), 1),
                        L(Ne, {
                          name: "chevron-left",
                          size: 14
                        })
                      ]),
                      _: 2
                    }, 1032, ["onClick", "aria-label"])
                  ]),
                  g("td", null, h(C(d).format(new Date(q.date))), 1),
                  g("td", null, h(u(q.netPrice ?? q.price)), 1),
                  g("td", null, [
                    L(C(sr), {
                      tone: q.closed ? "success" : "warning"
                    }, {
                      default: W(() => [
                        Z(h(q.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 1)
                      ]),
                      _: 2
                    }, 1032, ["tone"])
                  ])
                ]))), 128))
              ])
            ], 8, xA)
          ])
        ], 64)) : (f(), J(fi, {
          key: 1,
          title: e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")
        }, null, 8, ["title"]))
      ], 64)) : D("", !0) : (f(), J(fi, {
        key: 0,
        class: "dashboard-empty",
        title: e.t("هنوز گزارشی برای نمایش وجود ندارد.", "No reports to display yet.")
      }, {
        icon: W(() => [
          L(Ne, {
            name: "layout-dashboard",
            size: 42
          })
        ]),
        default: W(() => [
          g("p", null, h(e.t("گزارش‌های بخش‌های فعال و در دسترس شما اینجا نمایش داده می‌شوند.", "Reports from available modules will appear here.")), 1)
        ]),
        _: 1
      }, 8, ["title"]))
    ], 64));
  }
}, { mode: cr, unit: EA, name: OA } = document.body.dataset, IA = cr === "setup", Yt = cr === "admin", fr = A(document.documentElement.lang), ze = (e, t) => fr.value === "fa" ? e : t, jl = A(""), Ca = A(!1), vr = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), fl = A([vr()]), Rf = A(EA || "IRT");
function Vl(e, t, n = "text", l = {}) {
  return ke("label", [e, ke("input", { name: t, type: n, required: !0, ...l })]);
}
async function Ss(e, t) {
  var n;
  Ca.value = !0, jl.value = "";
  try {
    const l = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (l.ok) {
      e.includes("products") ? (fl.value = [vr()], (n = document.querySelector(".create-product")) == null || n.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign("/admin");
      return;
    }
    if (Yt && l.status === 401) {
      location.reload();
      return;
    }
    jl.value = l.status === 429 ? ze("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : Yt ? ze("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : ze("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    jl.value = ze("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    Ca.value = !1;
  }
}
function AA(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (Yt) {
    const n = fl.value.map((l, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (Rf.value === "IRT" ? 10 : 1) }));
    return Ss("/api/v1/products", { Name: t.get("Name"), Items: n });
  }
  Ss("/login", Object.fromEntries(t));
}
const PA = () => Rf.value === "IRT" ? ze("تومان", "Toman") : ze("ریال", "Rial"), TA = document.querySelector("#workspace-search");
var Bu, Uu;
const vl = new Set((Uu = (Bu = document.getElementById("app")) == null ? void 0 : Bu.dataset.pages) == null ? void 0 : Uu.trim().split(/\s+/));
var ju, zu;
const Ui = ((zu = (ju = document.getElementById("app")) == null ? void 0 : ju.dataset.grants) == null ? void 0 : zu.split(" ")) || [], VA = Ui.includes("owner") || Ui.includes("catalog.write");
function qf(e, t = e) {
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
  }), i = pl(Nw, { rows: a, t: ze });
  i.config.idPrefix = "registry", i.mount(e);
}
cr === "guides" ? qf(document.querySelector(".module-index")) : IA ? (document.getElementById("app").id = "setup-root", document.body.classList.add("ds-v1"), document.querySelector("body > header").replaceChildren(), pl({ render: () => ke(R1, { busy: Ca.value, error: jl.value, onInstall: (e) => {
  fr.value = e.Lang, Ss("/setup", e);
} }) }).mount("#setup-root")) : pl({ setup() {
  const e = YI(vl, ze);
  return () => [...e.before.map((t) => t()), Yt && (!vl.has("products") || !VA) ? null : ke("form", { id: Yt ? "products-new" : void 0, class: Yt ? "create-product" : "access-form", onSubmit: AA }, [
    ke("small", OA),
    ke("h1", Yt ? ze("افزودن کالا", "New product") : ze("ورود مدیر", "Admin sign in")),
    ...Yt ? [
      ke("a", { href: "#products" }, ze("بازگشت به کالاها", "Back to products")),
      Vl(ze("نام کالا", "Product name"), "Name"),
      ...fl.value.map((t, n) => ke("fieldset", { key: n }, [
        ke("legend", ze("قلم ", "Item ") + (n + 1)),
        ke("div", { class: "pair" }, [Vl(ze("رنگ", "Color"), "color" + n, "text", { required: !1 }), Vl(ze("سایز", "Size"), "size" + n, "text", { required: !1 })]),
        ke("div", { class: "pair" }, [Vl(ze("قیمت", "Price") + " (" + PA() + ")", "price" + n, "number", { min: 1 }), Vl(ze("موجودی", "Stock"), "stock" + n, "number", { min: 0 })])
      ])),
      ke("button", { type: "button", class: "link", disabled: fl.value.length >= 100, onClick: () => fl.value.push(vr()) }, ze("+ افزودن تنوع", "+ Add variant")),
      fl.value.length > 1 ? ke("button", { type: "button", class: "link", onClick: () => fl.value.pop() }, ze("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [Vl(ze("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), ke(po, { name: "Password", label: ze("رمز عبور", "Password"), showLabel: ze("نمایش رمز عبور", "Show password"), required: !0, minlength: 12, autocomplete: "current-password" })],
    jl.value ? ke("span", { role: "alert" }, jl.value) : null,
    ke("button", { disabled: Ca.value }, Ca.value ? "…" : Yt ? ze("انتشار کالا", "Publish product") : ze("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function xs() {
  const e = location.hash.slice(1);
  if (!Yt || !vl.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
Yt && (xs(), window.addEventListener("hashchange", xs));
var Hu, Wu;
if (Yt) {
  let e = function() {
    document.body.classList.toggle("nav-small", !k.matches && S), w.setAttribute("aria-controls", k.matches ? b.id : o.id), w.setAttribute("aria-expanded", String(k.matches ? b.open : !S)), w.setAttribute("aria-label", k.matches ? ze("باز کردن منو", "Open menu") : S ? ze("گسترش منو", "Expand menu") : ze("جمع کردن منو", "Collapse menu"));
  }, t = function() {
    b.close(), k.matches ? (s.prepend(w), b.append(o), m.prepend($)) : ($.remove(), x.after(o), m.prepend(w)), e();
  }, n = function(E, O, ne) {
    E.title = ne, E.setAttribute("aria-label", ne), E.classList.add("head-icon"), E.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + O + '"/></svg>';
  }, l = function(E) {
    document.body.classList.toggle("dark", E), te.setAttribute("aria-pressed", String(E)), document.querySelectorAll('iframe[src*="?panel=1"]').forEach((O) => {
      const ne = new URL(O.src);
      ne.searchParams.set("mode", E ? "dark" : "light"), O.src = ne.href;
    }), te.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (E ? "sun" : "moon") + '"/></svg>';
  }, a = function(E, O) {
    const ne = document.createElement("a");
    ne.href = O, ne.textContent = E, j.append(ne);
  }, i = function() {
    const E = location.hash.slice(1), O = I && /^reference-[a-z]+$/.test(E) ? E.slice(10) : "", ne = O ? "reference" : ["ratings", "reviews"].includes(E.split("?")[0]) ? E.split("?")[0] : E.startsWith("products-edit-") ? "products" : E, Be = [...X.children].find((Ee) => Ee.id === ne && ne);
    for (const Ee of X.children) Ee.classList.toggle("current-page", Ee === Be);
    document.body.classList.toggle("focused", !!Be), document.body.classList.toggle("ds-v1", !Be), j.replaceChildren(), ae.replaceChildren();
    const De = ne === "products-new" ? "products" : ne, Se = [...o.querySelectorAll("a")].find((Ee) => Ee.hash === "#" + De), Ge = Se == null ? void 0 : Se.dataset.module;
    if (Be && (a(ze("پیشخوان", "Overview"), "#overview"), Se && a(Se.textContent || "", Se.hash), I && Ge && (a("Scalar", "#reference-" + Ge), a("OpenAPI", "/admin/docs/" + Ge + "/openapi.json")), ne === "registry" && P(), O)) {
      a(ze("ماژول‌ها", "Modules"), "#registry"), a("OpenAPI", "/admin/docs/" + O + "/openapi.json");
      const Ee = document.createElement("iframe");
      Ee.title = "Scalar · " + O, Ee.src = "/admin/docs/" + O + "?panel=1&mode=" + (document.body.classList.contains("dark") ? "dark" : "light"), ae.append(Ee);
    }
    window.scrollTo(0, 0), v(Be ? "#" + De : "#overview");
  };
  const o = document.querySelector(".workbar"), s = document.querySelector("body>header"), u = document.createElement("a");
  u.href = "#overview", u.textContent = ze("پیشخوان", "Overview"), o.prepend(u);
  const d = s.querySelector('a[href="#registry"]'), r = s.querySelector('a[href="#reference-integration"]');
  d && o.append(d), r && o.append(r), (Hu = s.querySelector(".brand svg")) == null || Hu.remove();
  const c = o.querySelector('a[href="#popular"]');
  c && vl.has("products") && c.remove(), Z1();
  const v = p0(o, TA, ze, "carvanak.nav.v1"), m = document.createElement("div");
  m.className = "staff-card menu-brand", o.prepend(m);
  const p = document.createElement("div");
  p.className = "staff-card account-nav", pl(f0, { t: ze, owner: Ui.includes("owner") }).mount(p);
  const b = document.createElement("dialog");
  b.className = "nav-drawer", b.id = "management-drawer", o.id || (o.id = "management-links"), b.setAttribute("aria-label", ze("منوی مدیریت", "Management menu"));
  const w = document.createElement("button");
  w.type = "button", w.className = "nav-toggle", w.setAttribute("aria-label", ze("منوی مدیریت", "Management menu")), w.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const k = matchMedia("(max-width:1050px)"), $ = document.createElement("button");
  $.type = "button", $.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#x"/></svg>', $.setAttribute("aria-label", ze("بستن منو", "Close menu")), $.onclick = () => b.close(), b.append($);
  const x = document.createComment("workspace");
  o.before(x), document.body.append(b), s.querySelector(".brand").replaceWith(w);
  let S = !1;
  t(), k.addEventListener("change", t), w.onclick = () => {
    k.matches ? (b.showModal(), $.focus()) : S = !S, e();
  }, b.onclose = () => {
    e(), k.matches && !b.open && w.focus({ preventScroll: !0 });
  }, b.onclick = (E) => {
    E.target === b && b.close();
  };
  for (const E of o.querySelectorAll("a"))
    E.setAttribute("aria-label", ((Wu = E.textContent) == null ? void 0 : Wu.trim()) || ""), E.addEventListener("click", () => {
      b.close(), location.hash === E.hash && xs();
    });
  const B = document.createElement("button");
  B.className = "sign-out", B.textContent = ze("خروج", "Sign out");
  const T = document.createElement("span");
  T.className = "logout-error", T.setAttribute("role", "alert"), T.hidden = !0, B.onclick = async () => {
    B.disabled = !0, T.hidden = !0;
    try {
      if ((await fetch("/logout", { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: "{}" })).status === 204) {
        location.replace("/admin");
        return;
      }
    } catch {
    }
    B.disabled = !1, T.textContent = ze("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again."), T.hidden = !1;
  }, n(B, "log-out", B.textContent);
  const N = s.querySelector('a[href="/"]:not(.brand)');
  if (N && n(N, "globe", N.textContent), ["messages", "reviews", "ratings"].some((E) => vl.has(E))) {
    const E = document.createElement("div");
    E.className = "notice-host", s.append(E), pl(X1, { pages: vl, t: ze, locale: fr.value }).mount(E);
  }
  B.append(document.createTextNode(ze("خروج", "Sign out"))), o.append(p, B, T);
  const q = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const E of o.querySelectorAll("a")) {
    const O = E.hash.slice(1);
    E.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (q[O] || "layers") + '"/></svg>');
  }
  const V = document.querySelector(".admin-search");
  V.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), k.matches ? w.after(V) : s.prepend(V);
  const K = document.createElement("strong");
  K.className = "admin-wordmark", K.textContent = ze("کاروانک", "Carvanak"), m.append(K);
  const te = document.createElement("button");
  te.type = "button", te.setAttribute("aria-label", ze("تغییر روشنایی", "Toggle theme")), te.onclick = () => {
    l(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, l(localStorage.getItem("admin-theme") === "dark"), s.append(te), pl($A, { pages: vl, t: ze }).mount("#overview");
  const Q = document.createElement("span");
  Q.className = "copy-status", Q.setAttribute("role", "status"), document.body.append(Q);
  const ie = /* @__PURE__ */ new WeakMap();
  document.addEventListener("click", async (E) => {
    const O = E.target.closest('a[href$="/openapi.json"]');
    if (!(!O || !O.href.startsWith(location.origin + "/admin/docs/")) && (E.preventDefault(), !O.dataset.copying)) {
      O.dataset.copying = "true", clearTimeout(ie.get(O)), delete O.dataset.copied, Q.textContent = "";
      try {
        await navigator.clipboard.writeText(O.href);
        const ne = ze("نشانی کپی شد", "Address copied");
        Q.textContent = ne, O.dataset.copied = ne, ie.set(O, window.setTimeout(() => delete O.dataset.copied, 2200));
      } catch {
        const ne = document.createElement("dialog");
        ne.className = "copy-fallback";
        const Be = document.createElement("label");
        Be.textContent = ze("کپی خودکار ممکن نشد. نشانی را دستی کپی کنید.", "Automatic copy unavailable. Copy the address manually."), ne.setAttribute("aria-label", ze("کپی نشانی OpenAPI", "Copy OpenAPI address"));
        const De = document.createElement("input");
        De.readOnly = !0, De.dir = "ltr", De.value = O.href, De.onclick = () => De.select(), Be.append(De);
        const Se = document.createElement("button");
        Se.textContent = ze("بستن", "Close"), Se.onclick = () => ne.close(), ne.onclose = () => {
          ne.remove(), O.focus();
        }, ne.append(Be, Se), document.body.append(ne), ne.showModal(), De.select();
      } finally {
        delete O.dataset.copying;
      }
    }
  });
  const X = document.getElementById("app"), G = document.createElement("section");
  G.className = "module-index", G.id = "registry";
  const ae = document.createElement("section");
  ae.id = "reference";
  const j = document.createElement("nav");
  j.className = "page-tools";
  const I = Ui.includes("owner");
  I && X.append(G, ae), X.before(j), G.addEventListener("click", (E) => {
    const O = E.target.closest("a");
    O && /^[/]admin[/]docs[/][a-z]+$/.test(O.pathname) && !E.ctrlKey && !E.metaKey && (E.preventDefault(), location.hash = "reference-" + O.pathname.split("/").pop());
  });
  async function P() {
    if (!G.hasChildNodes()) {
      G.textContent = ze("در حال دریافت…", "Loading…");
      try {
        const E = await fetch("/admin/modules");
        if (!E.ok) throw Error();
        const O = new DOMParser().parseFromString(await E.text(), "text/html").querySelector(".module-index");
        if (!O) throw Error();
        qf(G, O);
      } catch {
        G.textContent = ze("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
      }
    }
  }
  i(), window.addEventListener("hashchange", i);
}
var Ku;
Yt && ((Ku = document.getElementById("app")) == null || Ku.addEventListener("toggle", (e) => {
  var n, l, a;
  const t = e.target;
  !(t instanceof HTMLDetailsElement) || t.open || ((n = t.parentElement) == null ? void 0 : n.id) !== "app" || location.hash !== "#" + t.id || (history.replaceState(null, "", location.pathname + location.search), window.dispatchEvent(new Event("hashchange")), (l = document.querySelector(".workbar [aria-current]")) == null || l.removeAttribute("aria-current"), (a = document.querySelector('.workbar [href="#overview"]')) == null || a.setAttribute("aria-current", "page"), t.scrollIntoView({ block: "nearest" }));
}, !0));
