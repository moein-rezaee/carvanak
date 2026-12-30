var Wd = Object.defineProperty;
var ji = (e) => {
  throw TypeError(e);
};
var Gd = (e, t, n) => t in e ? Wd(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var qt = (e, t, n) => Gd(e, typeof t != "symbol" ? t + "" : t, n), Yd = (e, t, n) => t.has(e) || ji("Cannot " + n);
var Wo = (e, t, n) => (Yd(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Ui = (e, t, n) => t.has(e) ? ji("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n);
/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function ei(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Be = {}, wo = [], on = () => {
}, pu = () => !1, ka = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ti = (e) => e.startsWith("onUpdate:"), at = Object.assign, ni = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Jd = Object.prototype.hasOwnProperty, Ne = (e, t) => Jd.call(e, t), _e = Array.isArray, _o = (e) => Cl(e) === "[object Map]", qo = (e) => Cl(e) === "[object Set]", Hi = (e) => Cl(e) === "[object Date]", Ae = (e) => typeof e == "function", et = (e) => typeof e == "string", Yt = (e) => typeof e == "symbol", Ue = (e) => e !== null && typeof e == "object", vu = (e) => (Ue(e) || Ae(e)) && Ae(e.then) && Ae(e.catch), mu = Object.prototype.toString, Cl = (e) => mu.call(e), Xd = (e) => Cl(e).slice(8, -1), hu = (e) => Cl(e) === "[object Object]", oi = (e) => et(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, tl = /* @__PURE__ */ ei(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Ea = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, Zd = /-\w/g, Ot = Ea(
  (e) => e.replace(Zd, (t) => t.slice(1).toUpperCase())
), Qd = /\B([A-Z])/g, bn = Ea(
  (e) => e.replace(Qd, "-$1").toLowerCase()
), Oa = Ea((e) => e.charAt(0).toUpperCase() + e.slice(1)), nl = Ea(
  (e) => e ? `on${Oa(e)}` : ""
), xt = (e, t) => !Object.is(e, t), Kl = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, gu = (e, t, n, o = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: o,
    value: n
  });
}, na = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, ef = (e) => {
  const t = et(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let Ki;
const Aa = () => Ki || (Ki = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Wt(e) {
  if (_e(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const o = e[n], l = et(o) ? lf(o) : Wt(o);
      if (l)
        for (const a in l)
          t[a] = l[a];
    }
    return t;
  } else if (et(e) || Ue(e))
    return e;
}
const tf = /;(?![^(]*\))/g, nf = /:([^]+)/, of = /\/\*[^]*?\*\//g;
function lf(e) {
  const t = {};
  return e.replace(of, "").split(tf).forEach((n) => {
    if (n) {
      const o = n.split(nf);
      o.length > 1 && (t[o[0].trim()] = o[1].trim());
    }
  }), t;
}
function nt(e) {
  let t = "";
  if (et(e))
    t = e;
  else if (_e(e))
    for (let n = 0; n < e.length; n++) {
      const o = nt(e[n]);
      o && (t += o + " ");
    }
  else if (Ue(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function Bn(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !et(t) && (e.class = nt(t)), n && (e.style = Wt(n)), e;
}
const af = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", rf = /* @__PURE__ */ ei(af);
function yu(e) {
  return !!e || e === "";
}
function sf(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let o = 0; n && o < e.length; o++)
    n = lo(e[o], t[o]);
  return n;
}
function lo(e, t) {
  if (e === t) return !0;
  let n = Hi(e), o = Hi(t);
  if (n || o)
    return n && o ? e.getTime() === t.getTime() : !1;
  if (n = Yt(e), o = Yt(t), n || o)
    return e === t;
  if (n = _e(e), o = _e(t), n || o)
    return n && o ? sf(e, t) : !1;
  if (n = Ue(e), o = Ue(t), n || o) {
    if (!n || !o)
      return !1;
    const l = Object.keys(e).length, a = Object.keys(t).length;
    if (l !== a)
      return !1;
    for (const r in e) {
      const i = e.hasOwnProperty(r), s = t.hasOwnProperty(r);
      if (i && !s || !i && s || !lo(e[r], t[r]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function li(e, t) {
  return e.findIndex((n) => lo(n, t));
}
const bu = (e) => !!(e && e.__v_isRef === !0), z = (e) => et(e) ? e : e == null ? "" : _e(e) || Ue(e) && (e.toString === mu || !Ae(e.toString)) ? bu(e) ? z(e.value) : JSON.stringify(e, wu, 2) : String(e), wu = (e, t) => bu(t) ? wu(e, t.value) : _o(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [o, l], a) => (n[Xa(o, a) + " =>"] = l, n),
    {}
  )
} : qo(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Xa(n))
} : Yt(t) ? Xa(t) : Ue(t) && !_e(t) && !hu(t) ? String(t) : t, Xa = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Yt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ht;
class _u {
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
function Cu(e) {
  return new _u(e);
}
function Mo() {
  return ht;
}
function Do(e, t = !1) {
  ht && ht.cleanups.push(e);
}
let Ge;
const Za = /* @__PURE__ */ new WeakSet();
class xu {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, ht && ht.active && ht.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Za.has(this) && (Za.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ku(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, zi(this), Eu(this);
    const t = Ge, n = Gt;
    Ge = this, Gt = !0;
    try {
      return this.fn();
    } finally {
      Ou(this), Ge = t, Gt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ii(t);
      this.deps = this.depsTail = void 0, zi(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Za.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Sr(this) && this.run();
  }
  get dirty() {
    return Sr(this);
  }
}
let Su = 0, ol, ll;
function ku(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = ll, ll = e;
    return;
  }
  e.next = ol, ol = e;
}
function ai() {
  Su++;
}
function ri() {
  if (--Su > 0)
    return;
  if (ll) {
    let t = ll;
    for (ll = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; ol; ) {
    let t = ol;
    for (ol = void 0; t; ) {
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
function Eu(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ou(e) {
  let t, n = e.depsTail, o = n;
  for (; o; ) {
    const l = o.prevDep;
    o.version === -1 ? (o === n && (n = l), ii(o), uf(o)) : t = o, o.dep.activeLink = o.prevActiveLink, o.prevActiveLink = void 0, o = l;
  }
  e.deps = t, e.depsTail = n;
}
function Sr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Au(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Au(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === cl) || (e.globalVersion = cl, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Sr(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Ge, o = Gt;
  Ge = e, Gt = !0;
  try {
    Eu(e);
    const l = e.fn(e._value);
    (t.version === 0 || xt(l, e._value)) && (e.flags |= 128, e._value = l, t.version++);
  } catch (l) {
    throw t.version++, l;
  } finally {
    Ge = n, Gt = o, Ou(e), e.flags &= -3;
  }
}
function ii(e, t = !1) {
  const { dep: n, prevSub: o, nextSub: l } = e;
  if (o && (o.nextSub = l, e.prevSub = void 0), l && (l.prevSub = o, e.nextSub = void 0), n.subs === e && (n.subs = o, !o && n.computed)) {
    n.computed.flags &= -5;
    for (let a = n.computed.deps; a; a = a.nextDep)
      ii(a, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function uf(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Gt = !0;
const Pu = [];
function mn() {
  Pu.push(Gt), Gt = !1;
}
function hn() {
  const e = Pu.pop();
  Gt = e === void 0 ? !0 : e;
}
function zi(e) {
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
let cl = 0;
class cf {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Pa {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Ge || !Gt || Ge === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Ge)
      n = this.activeLink = new cf(Ge, this), Ge.deps ? (n.prevDep = Ge.depsTail, Ge.depsTail.nextDep = n, Ge.depsTail = n) : Ge.deps = Ge.depsTail = n, Tu(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const o = n.nextDep;
      o.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = o), n.prevDep = Ge.depsTail, n.nextDep = void 0, Ge.depsTail.nextDep = n, Ge.depsTail = n, Ge.deps === n && (Ge.deps = o);
    }
    return n;
  }
  trigger(t) {
    this.version++, cl++, this.notify(t);
  }
  notify(t) {
    ai();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      ri();
    }
  }
}
function Tu(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let o = t.deps; o; o = o.nextDep)
        Tu(o);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const oa = /* @__PURE__ */ new WeakMap(), no = Symbol(
  ""
), kr = Symbol(
  ""
), dl = Symbol(
  ""
);
function gt(e, t, n) {
  if (Gt && Ge) {
    let o = oa.get(e);
    o || oa.set(e, o = /* @__PURE__ */ new Map());
    let l = o.get(n);
    l || (o.set(n, l = new Pa()), l.map = o, l.key = n), l.track();
  }
}
function cn(e, t, n, o, l, a) {
  const r = oa.get(e);
  if (!r) {
    cl++;
    return;
  }
  const i = (s) => {
    s && s.trigger();
  };
  if (ai(), t === "clear")
    r.forEach(i);
  else {
    const s = _e(e), c = s && oi(n);
    if (s && n === "length") {
      const u = Number(o);
      r.forEach((d, p) => {
        (p === "length" || p === dl || !Yt(p) && p >= u) && i(d);
      });
    } else
      switch ((n !== void 0 || r.has(void 0)) && i(r.get(n)), c && i(r.get(dl)), t) {
        case "add":
          s ? c && i(r.get("length")) : (i(r.get(no)), _o(e) && i(r.get(kr)));
          break;
        case "delete":
          s || (i(r.get(no)), _o(e) && i(r.get(kr)));
          break;
        case "set":
          _o(e) && i(r.get(no));
          break;
      }
  }
  ri();
}
function df(e, t) {
  const n = oa.get(e);
  return n && n.get(t);
}
function fo(e) {
  const t = Fe(e);
  return t === e ? t : (gt(t, "iterate", dl), Lt(e) ? t : t.map(dt));
}
function Ta(e) {
  return gt(e = Fe(e), "iterate", dl), e;
}
const ff = {
  __proto__: null,
  [Symbol.iterator]() {
    return Qa(this, Symbol.iterator, dt);
  },
  concat(...e) {
    return fo(this).concat(
      ...e.map((t) => _e(t) ? fo(t) : t)
    );
  },
  entries() {
    return Qa(this, "entries", (e) => (e[1] = dt(e[1]), e));
  },
  every(e, t) {
    return sn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return sn(this, "filter", e, t, (n) => n.map(dt), arguments);
  },
  find(e, t) {
    return sn(this, "find", e, t, dt, arguments);
  },
  findIndex(e, t) {
    return sn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return sn(this, "findLast", e, t, dt, arguments);
  },
  findLastIndex(e, t) {
    return sn(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return sn(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return er(this, "includes", e);
  },
  indexOf(...e) {
    return er(this, "indexOf", e);
  },
  join(e) {
    return fo(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return er(this, "lastIndexOf", e);
  },
  map(e, t) {
    return sn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Go(this, "pop");
  },
  push(...e) {
    return Go(this, "push", e);
  },
  reduce(e, ...t) {
    return Wi(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Wi(this, "reduceRight", e, t);
  },
  shift() {
    return Go(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return sn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Go(this, "splice", e);
  },
  toReversed() {
    return fo(this).toReversed();
  },
  toSorted(e) {
    return fo(this).toSorted(e);
  },
  toSpliced(...e) {
    return fo(this).toSpliced(...e);
  },
  unshift(...e) {
    return Go(this, "unshift", e);
  },
  values() {
    return Qa(this, "values", dt);
  }
};
function Qa(e, t, n) {
  const o = Ta(e), l = o[t]();
  return o !== e && !Lt(e) && (l._next = l.next, l.next = () => {
    const a = l._next();
    return a.done || (a.value = n(a.value)), a;
  }), l;
}
const pf = Array.prototype;
function sn(e, t, n, o, l, a) {
  const r = Ta(e), i = r !== e && !Lt(e), s = r[t];
  if (s !== pf[t]) {
    const d = s.apply(e, a);
    return i ? dt(d) : d;
  }
  let c = n;
  r !== e && (i ? c = function(d, p) {
    return n.call(this, dt(d), p, e);
  } : n.length > 2 && (c = function(d, p) {
    return n.call(this, d, p, e);
  }));
  const u = s.call(r, c, o);
  return i && l ? l(u) : u;
}
function Wi(e, t, n, o) {
  const l = Ta(e);
  let a = n;
  return l !== e && (Lt(e) ? n.length > 3 && (a = function(r, i, s) {
    return n.call(this, r, i, s, e);
  }) : a = function(r, i, s) {
    return n.call(this, r, dt(i), s, e);
  }), l[t](a, ...o);
}
function er(e, t, n) {
  const o = Fe(e);
  gt(o, "iterate", dl);
  const l = o[t](...n);
  return (l === -1 || l === !1) && si(n[0]) ? (n[0] = Fe(n[0]), o[t](...n)) : l;
}
function Go(e, t, n = []) {
  mn(), ai();
  const o = Fe(e)[t].apply(e, n);
  return ri(), hn(), o;
}
const vf = /* @__PURE__ */ ei("__proto__,__v_isRef,__isVue"), $u = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Yt)
);
function mf(e) {
  Yt(e) || (e = String(e));
  const t = Fe(this);
  return gt(t, "has", e), t.hasOwnProperty(e);
}
class Iu {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, o) {
    if (n === "__v_skip") return t.__v_skip;
    const l = this._isReadonly, a = this._isShallow;
    if (n === "__v_isReactive")
      return !l;
    if (n === "__v_isReadonly")
      return l;
    if (n === "__v_isShallow")
      return a;
    if (n === "__v_raw")
      return o === (l ? a ? Lu : Du : a ? Mu : qu).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(o) ? t : void 0;
    const r = _e(t);
    if (!l) {
      let s;
      if (r && (s = ff[n]))
        return s;
      if (n === "hasOwnProperty")
        return mf;
    }
    const i = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      lt(t) ? t : o
    );
    if ((Yt(n) ? $u.has(n) : vf(n)) || (l || gt(t, "get", n), a))
      return i;
    if (lt(i)) {
      const s = r && oi(n) ? i : i.value;
      return l && Ue(s) ? Or(s) : s;
    }
    return Ue(i) ? l ? Or(i) : Nn(i) : i;
  }
}
class Ru extends Iu {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, o, l) {
    let a = t[n];
    if (!this._isShallow) {
      const s = qn(a);
      if (!Lt(o) && !qn(o) && (a = Fe(a), o = Fe(o)), !_e(t) && lt(a) && !lt(o))
        return s || (a.value = o), !0;
    }
    const r = _e(t) && oi(n) ? Number(n) < t.length : Ne(t, n), i = Reflect.set(
      t,
      n,
      o,
      lt(t) ? t : l
    );
    return t === Fe(l) && (r ? xt(o, a) && cn(t, "set", n, o) : cn(t, "add", n, o)), i;
  }
  deleteProperty(t, n) {
    const o = Ne(t, n);
    t[n];
    const l = Reflect.deleteProperty(t, n);
    return l && o && cn(t, "delete", n, void 0), l;
  }
  has(t, n) {
    const o = Reflect.has(t, n);
    return (!Yt(n) || !$u.has(n)) && gt(t, "has", n), o;
  }
  ownKeys(t) {
    return gt(
      t,
      "iterate",
      _e(t) ? "length" : no
    ), Reflect.ownKeys(t);
  }
}
class Fu extends Iu {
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
const hf = /* @__PURE__ */ new Ru(), gf = /* @__PURE__ */ new Fu(), yf = /* @__PURE__ */ new Ru(!0), bf = /* @__PURE__ */ new Fu(!0), Er = (e) => e, Al = (e) => Reflect.getPrototypeOf(e);
function wf(e, t, n) {
  return function(...o) {
    const l = this.__v_raw, a = Fe(l), r = _o(a), i = e === "entries" || e === Symbol.iterator && r, s = e === "keys" && r, c = l[e](...o), u = n ? Er : t ? la : dt;
    return !t && gt(
      a,
      "iterate",
      s ? kr : no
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
function Pl(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function _f(e, t) {
  const n = {
    get(l) {
      const a = this.__v_raw, r = Fe(a), i = Fe(l);
      e || (xt(l, i) && gt(r, "get", l), gt(r, "get", i));
      const { has: s } = Al(r), c = t ? Er : e ? la : dt;
      if (s.call(r, l))
        return c(a.get(l));
      if (s.call(r, i))
        return c(a.get(i));
      a !== r && a.get(l);
    },
    get size() {
      const l = this.__v_raw;
      return !e && gt(Fe(l), "iterate", no), l.size;
    },
    has(l) {
      const a = this.__v_raw, r = Fe(a), i = Fe(l);
      return e || (xt(l, i) && gt(r, "has", l), gt(r, "has", i)), l === i ? a.has(l) : a.has(l) || a.has(i);
    },
    forEach(l, a) {
      const r = this, i = r.__v_raw, s = Fe(i), c = t ? Er : e ? la : dt;
      return !e && gt(s, "iterate", no), i.forEach((u, d) => l.call(a, c(u), c(d), r));
    }
  };
  return at(
    n,
    e ? {
      add: Pl("add"),
      set: Pl("set"),
      delete: Pl("delete"),
      clear: Pl("clear")
    } : {
      add(l) {
        !t && !Lt(l) && !qn(l) && (l = Fe(l));
        const a = Fe(this);
        return Al(a).has.call(a, l) || (a.add(l), cn(a, "add", l, l)), this;
      },
      set(l, a) {
        !t && !Lt(a) && !qn(a) && (a = Fe(a));
        const r = Fe(this), { has: i, get: s } = Al(r);
        let c = i.call(r, l);
        c || (l = Fe(l), c = i.call(r, l));
        const u = s.call(r, l);
        return r.set(l, a), c ? xt(a, u) && cn(r, "set", l, a) : cn(r, "add", l, a), this;
      },
      delete(l) {
        const a = Fe(this), { has: r, get: i } = Al(a);
        let s = r.call(a, l);
        s || (l = Fe(l), s = r.call(a, l)), i && i.call(a, l);
        const c = a.delete(l);
        return s && cn(a, "delete", l, void 0), c;
      },
      clear() {
        const l = Fe(this), a = l.size !== 0, r = l.clear();
        return a && cn(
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
    n[l] = wf(l, e, t);
  }), n;
}
function $a(e, t) {
  const n = _f(e, t);
  return (o, l, a) => l === "__v_isReactive" ? !e : l === "__v_isReadonly" ? e : l === "__v_raw" ? o : Reflect.get(
    Ne(n, l) && l in o ? n : o,
    l,
    a
  );
}
const Cf = {
  get: /* @__PURE__ */ $a(!1, !1)
}, xf = {
  get: /* @__PURE__ */ $a(!1, !0)
}, Sf = {
  get: /* @__PURE__ */ $a(!0, !1)
}, kf = {
  get: /* @__PURE__ */ $a(!0, !0)
}, qu = /* @__PURE__ */ new WeakMap(), Mu = /* @__PURE__ */ new WeakMap(), Du = /* @__PURE__ */ new WeakMap(), Lu = /* @__PURE__ */ new WeakMap();
function Ef(e) {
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
function Of(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Ef(Xd(e));
}
function Nn(e) {
  return qn(e) ? e : Ia(
    e,
    !1,
    hf,
    Cf,
    qu
  );
}
function Vu(e) {
  return Ia(
    e,
    !1,
    yf,
    xf,
    Mu
  );
}
function Or(e) {
  return Ia(
    e,
    !0,
    gf,
    Sf,
    Du
  );
}
function En(e) {
  return Ia(
    e,
    !0,
    bf,
    kf,
    Lu
  );
}
function Ia(e, t, n, o, l) {
  if (!Ue(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const a = Of(e);
  if (a === 0)
    return e;
  const r = l.get(e);
  if (r)
    return r;
  const i = new Proxy(
    e,
    a === 2 ? o : n
  );
  return l.set(e, i), i;
}
function Tn(e) {
  return qn(e) ? Tn(e.__v_raw) : !!(e && e.__v_isReactive);
}
function qn(e) {
  return !!(e && e.__v_isReadonly);
}
function Lt(e) {
  return !!(e && e.__v_isShallow);
}
function si(e) {
  return e ? !!e.__v_raw : !1;
}
function Fe(e) {
  const t = e && e.__v_raw;
  return t ? Fe(t) : e;
}
function Ar(e) {
  return !Ne(e, "__v_skip") && Object.isExtensible(e) && gu(e, "__v_skip", !0), e;
}
const dt = (e) => Ue(e) ? Nn(e) : e, la = (e) => Ue(e) ? Or(e) : e;
function lt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function R(e) {
  return Bu(e, !1);
}
function ut(e) {
  return Bu(e, !0);
}
function Bu(e, t) {
  return lt(e) ? e : new Af(e, t);
}
class Af {
  constructor(t, n) {
    this.dep = new Pa(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Fe(t), this._value = n ? t : dt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, o = this.__v_isShallow || Lt(t) || qn(t);
    t = o ? t : Fe(t), xt(t, n) && (this._rawValue = t, this._value = o ? t : dt(t), this.dep.trigger());
  }
}
function Pf(e) {
  e.dep && e.dep.trigger();
}
function m(e) {
  return lt(e) ? e.value : e;
}
function Je(e) {
  return Ae(e) ? e() : m(e);
}
const Tf = {
  get: (e, t, n) => t === "__v_raw" ? e : m(Reflect.get(e, t, n)),
  set: (e, t, n, o) => {
    const l = e[t];
    return lt(l) && !lt(n) ? (l.value = n, !0) : Reflect.set(e, t, n, o);
  }
};
function Nu(e) {
  return Tn(e) ? e : new Proxy(e, Tf);
}
class $f {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new Pa(), { get: o, set: l } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = o, this._set = l;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function ju(e) {
  return new $f(e);
}
function an(e) {
  const t = _e(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = Hu(e, n);
  return t;
}
class If {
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
    return df(Fe(this._object), this._key);
  }
}
class Rf {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
function Uu(e, t, n) {
  return lt(e) ? e : Ae(e) ? new Rf(e) : Ue(e) && arguments.length > 1 ? Hu(e, t, n) : R(e);
}
function Hu(e, t, n) {
  const o = e[t];
  return lt(o) ? o : new If(e, t, n);
}
class Ff {
  constructor(t, n, o) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Pa(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = cl - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = o;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Ge !== this)
      return ku(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Au(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function qf(e, t, n = !1) {
  let o, l;
  return Ae(e) ? o = e : (o = e.get, l = e.set), new Ff(o, l, n);
}
const Tl = {}, aa = /* @__PURE__ */ new WeakMap();
let Zn;
function Mf(e, t = !1, n = Zn) {
  if (n) {
    let o = aa.get(n);
    o || aa.set(n, o = []), o.push(e);
  }
}
function Df(e, t, n = Be) {
  const { immediate: o, deep: l, once: a, scheduler: r, augmentJob: i, call: s } = n, c = (_) => l ? _ : Lt(_) || l === !1 || l === 0 ? dn(_, 1) : dn(_);
  let u, d, p, f, v = !1, h = !1;
  if (lt(e) ? (d = () => e.value, v = Lt(e)) : Tn(e) ? (d = () => c(e), v = !0) : _e(e) ? (h = !0, v = e.some((_) => Tn(_) || Lt(_)), d = () => e.map((_) => {
    if (lt(_))
      return _.value;
    if (Tn(_))
      return c(_);
    if (Ae(_))
      return s ? s(_, 2) : _();
  })) : Ae(e) ? t ? d = s ? () => s(e, 2) : e : d = () => {
    if (p) {
      mn();
      try {
        p();
      } finally {
        hn();
      }
    }
    const _ = Zn;
    Zn = u;
    try {
      return s ? s(e, 3, [f]) : e(f);
    } finally {
      Zn = _;
    }
  } : d = on, t && l) {
    const _ = d, F = l === !0 ? 1 / 0 : l;
    d = () => dn(_(), F);
  }
  const y = Mo(), w = () => {
    u.stop(), y && y.active && ni(y.effects, u);
  };
  if (a && t) {
    const _ = t;
    t = (...F) => {
      _(...F), w();
    };
  }
  let C = h ? new Array(e.length).fill(Tl) : Tl;
  const g = (_) => {
    if (!(!(u.flags & 1) || !u.dirty && !_))
      if (t) {
        const F = u.run();
        if (l || v || (h ? F.some((M, N) => xt(M, C[N])) : xt(F, C))) {
          p && p();
          const M = Zn;
          Zn = u;
          try {
            const N = [
              F,
              // pass undefined as the old value when it's changed for the first time
              C === Tl ? void 0 : h && C[0] === Tl ? [] : C,
              f
            ];
            C = F, s ? s(t, 3, N) : (
              // @ts-expect-error
              t(...N)
            );
          } finally {
            Zn = M;
          }
        }
      } else
        u.run();
  };
  return i && i(g), u = new xu(d), u.scheduler = r ? () => r(g, !1) : g, f = (_) => Mf(_, !1, u), p = u.onStop = () => {
    const _ = aa.get(u);
    if (_) {
      if (s)
        s(_, 4);
      else
        for (const F of _) F();
      aa.delete(u);
    }
  }, t ? o ? g(!0) : C = u.run() : r ? r(g.bind(null, !0), !0) : u.run(), w.pause = u.pause.bind(u), w.resume = u.resume.bind(u), w.stop = w, w;
}
function dn(e, t = 1 / 0, n) {
  if (t <= 0 || !Ue(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, lt(e))
    dn(e.value, t, n);
  else if (_e(e))
    for (let o = 0; o < e.length; o++)
      dn(e[o], t, n);
  else if (qo(e) || _o(e))
    e.forEach((o) => {
      dn(o, t, n);
    });
  else if (hu(e)) {
    for (const o in e)
      dn(e[o], t, n);
    for (const o of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, o) && dn(e[o], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function xl(e, t, n, o) {
  try {
    return o ? e(...o) : e();
  } catch (l) {
    Ra(l, t, n);
  }
}
function Jt(e, t, n, o) {
  if (Ae(e)) {
    const l = xl(e, t, n, o);
    return l && vu(l) && l.catch((a) => {
      Ra(a, t, n);
    }), l;
  }
  if (_e(e)) {
    const l = [];
    for (let a = 0; a < e.length; a++)
      l.push(Jt(e[a], t, n, o));
    return l;
  }
}
function Ra(e, t, n, o = !0) {
  const l = t ? t.vnode : null, { errorHandler: a, throwUnhandledErrorInProduction: r } = t && t.appContext.config || Be;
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
    if (a) {
      mn(), xl(a, null, 10, [
        e,
        s,
        c
      ]), hn();
      return;
    }
  }
  Lf(e, n, l, o, r);
}
function Lf(e, t, n, o = !0, l = !1) {
  if (l)
    throw e;
  console.error(e);
}
const St = [];
let tn = -1;
const Co = [];
let On = null, mo = 0;
const Ku = /* @__PURE__ */ Promise.resolve();
let ra = null;
function We(e) {
  const t = ra || Ku;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Vf(e) {
  let t = tn + 1, n = St.length;
  for (; t < n; ) {
    const o = t + n >>> 1, l = St[o], a = fl(l);
    a < e || a === e && l.flags & 2 ? t = o + 1 : n = o;
  }
  return t;
}
function ui(e) {
  if (!(e.flags & 1)) {
    const t = fl(e), n = St[St.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= fl(n) ? St.push(e) : St.splice(Vf(t), 0, e), e.flags |= 1, zu();
  }
}
function zu() {
  ra || (ra = Ku.then(Gu));
}
function Bf(e) {
  _e(e) ? Co.push(...e) : On && e.id === -1 ? On.splice(mo + 1, 0, e) : e.flags & 1 || (Co.push(e), e.flags |= 1), zu();
}
function Gi(e, t, n = tn + 1) {
  for (; n < St.length; n++) {
    const o = St[n];
    if (o && o.flags & 2) {
      if (e && o.id !== e.uid)
        continue;
      St.splice(n, 1), n--, o.flags & 4 && (o.flags &= -2), o(), o.flags & 4 || (o.flags &= -2);
    }
  }
}
function Wu(e) {
  if (Co.length) {
    const t = [...new Set(Co)].sort(
      (n, o) => fl(n) - fl(o)
    );
    if (Co.length = 0, On) {
      On.push(...t);
      return;
    }
    for (On = t, mo = 0; mo < On.length; mo++) {
      const n = On[mo];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    On = null, mo = 0;
  }
}
const fl = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Gu(e) {
  try {
    for (tn = 0; tn < St.length; tn++) {
      const t = St[tn];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), xl(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; tn < St.length; tn++) {
      const t = St[tn];
      t && (t.flags &= -2);
    }
    tn = -1, St.length = 0, Wu(), ra = null, (St.length || Co.length) && Gu();
  }
}
let ft = null, Yu = null;
function ia(e) {
  const t = ft;
  return ft = e, Yu = e && e.type.__scopeId || null, t;
}
function O(e, t = ft, n) {
  if (!t || e._n)
    return e;
  const o = (...l) => {
    o._d && ca(-1);
    const a = ia(t);
    let r;
    try {
      r = e(...l);
    } finally {
      ia(a), o._d && ca(1);
    }
    return r;
  };
  return o._n = !0, o._c = !0, o._d = !0, o;
}
function kt(e, t) {
  if (ft === null)
    return e;
  const n = Na(ft), o = e.dirs || (e.dirs = []);
  for (let l = 0; l < t.length; l++) {
    let [a, r, i, s = Be] = t[l];
    a && (Ae(a) && (a = {
      mounted: a,
      updated: a
    }), a.deep && dn(r), o.push({
      dir: a,
      instance: n,
      value: r,
      oldValue: void 0,
      arg: i,
      modifiers: s
    }));
  }
  return e;
}
function Wn(e, t, n, o) {
  const l = e.dirs, a = t && t.dirs;
  for (let r = 0; r < l.length; r++) {
    const i = l[r];
    a && (i.oldValue = a[r].value);
    let s = i.dir[o];
    s && (mn(), Jt(s, n, 8, [
      e.el,
      i,
      e,
      t
    ]), hn());
  }
}
const Ju = Symbol("_vte"), Nf = (e) => e.__isTeleport, al = (e) => e && (e.disabled || e.disabled === ""), Yi = (e) => e && (e.defer || e.defer === ""), Ji = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Xi = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Pr = (e, t) => {
  const n = e && e.to;
  return et(n) ? t ? t(n) : null : n;
}, Xu = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, o, l, a, r, i, s, c) {
    const {
      mc: u,
      pc: d,
      pbc: p,
      o: { insert: f, querySelector: v, createText: h, createComment: y }
    } = c, w = al(t.props);
    let { shapeFlag: C, children: g, dynamicChildren: _ } = t;
    if (e == null) {
      const F = t.el = h(""), M = t.anchor = h("");
      f(F, n, o), f(M, n, o);
      const N = (S, D) => {
        C & 16 && u(
          g,
          S,
          D,
          l,
          a,
          r,
          i,
          s
        );
      }, j = () => {
        const S = t.target = Pr(t.props, v), D = Zu(S, t, h, f);
        S && (r !== "svg" && Ji(S) ? r = "svg" : r !== "mathml" && Xi(S) && (r = "mathml"), l && l.isCE && (l.ce._teleportTargets || (l.ce._teleportTargets = /* @__PURE__ */ new Set())).add(S), w || (N(S, D), zl(t, !1)));
      };
      w && (N(n, M), zl(t, !0)), Yi(t.props) ? (t.el.__isMounted = !1, _t(() => {
        j(), delete t.el.__isMounted;
      }, a)) : j();
    } else {
      if (Yi(t.props) && e.el.__isMounted === !1) {
        _t(() => {
          Xu.process(
            e,
            t,
            n,
            o,
            l,
            a,
            r,
            i,
            s,
            c
          );
        }, a);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const F = t.anchor = e.anchor, M = t.target = e.target, N = t.targetAnchor = e.targetAnchor, j = al(e.props), S = j ? n : M, D = j ? F : N;
      if (r === "svg" || Ji(M) ? r = "svg" : (r === "mathml" || Xi(M)) && (r = "mathml"), _ ? (p(
        e.dynamicChildren,
        _,
        S,
        l,
        a,
        r,
        i
      ), mi(e, t, !0)) : s || d(
        e,
        t,
        S,
        D,
        l,
        a,
        r,
        i,
        !1
      ), w)
        j ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : $l(
          t,
          n,
          F,
          c,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const J = t.target = Pr(
          t.props,
          v
        );
        J && $l(
          t,
          J,
          null,
          c,
          0
        );
      } else j && $l(
        t,
        M,
        N,
        c,
        1
      );
      zl(t, w);
    }
  },
  remove(e, t, n, { um: o, o: { remove: l } }, a) {
    const {
      shapeFlag: r,
      children: i,
      anchor: s,
      targetStart: c,
      targetAnchor: u,
      target: d,
      props: p
    } = e;
    if (d && (l(c), l(u)), a && l(s), r & 16) {
      const f = a || !al(p);
      for (let v = 0; v < i.length; v++) {
        const h = i[v];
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
  move: $l,
  hydrate: jf
};
function $l(e, t, n, { o: { insert: o }, m: l }, a = 2) {
  a === 0 && o(e.targetAnchor, t, n);
  const { el: r, anchor: i, shapeFlag: s, children: c, props: u } = e, d = a === 2;
  if (d && o(r, t, n), (!d || al(u)) && s & 16)
    for (let p = 0; p < c.length; p++)
      l(
        c[p],
        t,
        n,
        2
      );
  d && o(i, t, n);
}
function jf(e, t, n, o, l, a, {
  o: { nextSibling: r, parentNode: i, querySelector: s, insert: c, createText: u }
}, d) {
  function p(h, y, w, C) {
    y.anchor = d(
      r(h),
      y,
      i(h),
      n,
      o,
      l,
      a
    ), y.targetStart = w, y.targetAnchor = C;
  }
  const f = t.target = Pr(
    t.props,
    s
  ), v = al(t.props);
  if (f) {
    const h = f._lpa || f.firstChild;
    if (t.shapeFlag & 16)
      if (v)
        p(
          e,
          t,
          h,
          h && r(h)
        );
      else {
        t.anchor = r(e);
        let y = h;
        for (; y; ) {
          if (y && y.nodeType === 8) {
            if (y.data === "teleport start anchor")
              t.targetStart = y;
            else if (y.data === "teleport anchor") {
              t.targetAnchor = y, f._lpa = t.targetAnchor && r(t.targetAnchor);
              break;
            }
          }
          y = r(y);
        }
        t.targetAnchor || Zu(f, t, u, c), d(
          h && r(h),
          t,
          f,
          n,
          o,
          l,
          a
        );
      }
    zl(t, v);
  } else v && t.shapeFlag & 16 && p(e, t, e, r(e));
  return t.anchor && r(t.anchor);
}
const ci = Xu;
function zl(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let o, l;
    for (t ? (o = e.el, l = e.anchor) : (o = e.targetStart, l = e.targetAnchor); o && o !== l; )
      o.nodeType === 1 && o.setAttribute("data-v-owner", n.uid), o = o.nextSibling;
    n.ut();
  }
}
function Zu(e, t, n, o) {
  const l = t.targetStart = n(""), a = t.targetAnchor = n("");
  return l[Ju] = a, e && (o(l, e), o(a, e)), a;
}
const Qn = Symbol("_leaveCb"), Il = Symbol("_enterCb");
function Uf() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return ze(() => {
    e.isMounted = !0;
  }), $t(() => {
    e.isUnmounting = !0;
  }), e;
}
const Mt = [Function, Array], Hf = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: Mt,
  onEnter: Mt,
  onAfterEnter: Mt,
  onEnterCancelled: Mt,
  // leave
  onBeforeLeave: Mt,
  onLeave: Mt,
  onAfterLeave: Mt,
  onLeaveCancelled: Mt,
  // appear
  onBeforeAppear: Mt,
  onAppear: Mt,
  onAfterAppear: Mt,
  onAppearCancelled: Mt
};
function Kf(e, t) {
  const { leavingVNodes: n } = e;
  let o = n.get(t.type);
  return o || (o = /* @__PURE__ */ Object.create(null), n.set(t.type, o)), o;
}
function Tr(e, t, n, o, l) {
  const {
    appear: a,
    mode: r,
    persisted: i = !1,
    onBeforeEnter: s,
    onEnter: c,
    onAfterEnter: u,
    onEnterCancelled: d,
    onBeforeLeave: p,
    onLeave: f,
    onAfterLeave: v,
    onLeaveCancelled: h,
    onBeforeAppear: y,
    onAppear: w,
    onAfterAppear: C,
    onAppearCancelled: g
  } = t, _ = String(e.key), F = Kf(n, e), M = (S, D) => {
    S && Jt(
      S,
      o,
      9,
      D
    );
  }, N = (S, D) => {
    const J = D[1];
    M(S, D), _e(S) ? S.every((H) => H.length <= 1) && J() : S.length <= 1 && J();
  }, j = {
    mode: r,
    persisted: i,
    beforeEnter(S) {
      let D = s;
      if (!n.isMounted)
        if (a)
          D = y || s;
        else
          return;
      S[Qn] && S[Qn](
        !0
        /* cancelled */
      );
      const J = F[_];
      J && ho(e, J) && J.el[Qn] && J.el[Qn](), M(D, [S]);
    },
    enter(S) {
      let D = c, J = u, H = d;
      if (!n.isMounted)
        if (a)
          D = w || c, J = C || u, H = g || d;
        else
          return;
      let re = !1;
      const oe = S[Il] = (L) => {
        re || (re = !0, L ? M(H, [S]) : M(J, [S]), j.delayedLeave && j.delayedLeave(), S[Il] = void 0);
      };
      D ? N(D, [S, oe]) : oe();
    },
    leave(S, D) {
      const J = String(e.key);
      if (S[Il] && S[Il](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return D();
      M(p, [S]);
      let H = !1;
      const re = S[Qn] = (oe) => {
        H || (H = !0, D(), oe ? M(h, [S]) : M(v, [S]), S[Qn] = void 0, F[J] === e && delete F[J]);
      };
      F[J] = e, f ? N(f, [S, re]) : re();
    },
    clone(S) {
      return Tr(
        S,
        t,
        n,
        o
      );
    }
  };
  return j;
}
function pl(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, pl(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function Qu(e, t = !1, n) {
  let o = [], l = 0;
  for (let a = 0; a < e.length; a++) {
    let r = e[a];
    const i = n == null ? r.key : String(n) + String(r.key != null ? r.key : a);
    r.type === pe ? (r.patchFlag & 128 && l++, o = o.concat(
      Qu(r.children, t, i)
    )) : (t || r.type !== Xt) && o.push(i != null ? Dn(r, { key: i }) : r);
  }
  if (l > 1)
    for (let a = 0; a < o.length; a++)
      o[a].patchFlag = -2;
  return o;
}
// @__NO_SIDE_EFFECTS__
function me(e, t) {
  return Ae(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    at({ name: e.name }, t, { setup: e })
  ) : e;
}
function Fa() {
  const e = it();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function ec(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const sa = /* @__PURE__ */ new WeakMap();
function rl(e, t, n, o, l = !1) {
  if (_e(e)) {
    e.forEach(
      (v, h) => rl(
        v,
        t && (_e(t) ? t[h] : t),
        n,
        o,
        l
      )
    );
    return;
  }
  if (xo(o) && !l) {
    o.shapeFlag & 512 && o.type.__asyncResolved && o.component.subTree.component && rl(e, t, n, o.component.subTree);
    return;
  }
  const a = o.shapeFlag & 4 ? Na(o.component) : o.el, r = l ? null : a, { i, r: s } = e, c = t && t.r, u = i.refs === Be ? i.refs = {} : i.refs, d = i.setupState, p = Fe(d), f = d === Be ? pu : (v) => Ne(p, v);
  if (c != null && c !== s) {
    if (Zi(t), et(c))
      u[c] = null, f(c) && (d[c] = null);
    else if (lt(c)) {
      c.value = null;
      const v = t;
      v.k && (u[v.k] = null);
    }
  }
  if (Ae(s))
    xl(s, i, 12, [r, u]);
  else {
    const v = et(s), h = lt(s);
    if (v || h) {
      const y = () => {
        if (e.f) {
          const w = v ? f(s) ? d[s] : u[s] : s.value;
          if (l)
            _e(w) && ni(w, a);
          else if (_e(w))
            w.includes(a) || w.push(a);
          else if (v)
            u[s] = [a], f(s) && (d[s] = u[s]);
          else {
            const C = [a];
            s.value = C, e.k && (u[e.k] = C);
          }
        } else v ? (u[s] = r, f(s) && (d[s] = r)) : h && (s.value = r, e.k && (u[e.k] = r));
      };
      if (r) {
        const w = () => {
          y(), sa.delete(e);
        };
        w.id = -1, sa.set(e, w), _t(w, n);
      } else
        Zi(e), y();
    }
  }
}
function Zi(e) {
  const t = sa.get(e);
  t && (t.flags |= 8, sa.delete(e));
}
Aa().requestIdleCallback;
Aa().cancelIdleCallback;
const xo = (e) => !!e.type.__asyncLoader, tc = (e) => e.type.__isKeepAlive;
function di(e, t) {
  nc(e, "a", t);
}
function fi(e, t) {
  nc(e, "da", t);
}
function nc(e, t, n = yt) {
  const o = e.__wdc || (e.__wdc = () => {
    let l = n;
    for (; l; ) {
      if (l.isDeactivated)
        return;
      l = l.parent;
    }
    return e();
  });
  if (qa(t, o, n), n) {
    let l = n.parent;
    for (; l && l.parent; )
      tc(l.parent.vnode) && zf(o, t, n, l), l = l.parent;
  }
}
function zf(e, t, n, o) {
  const l = qa(
    t,
    e,
    o,
    !0
    /* prepend */
  );
  Pt(() => {
    ni(o[t], l);
  }, n);
}
function qa(e, t, n = yt, o = !1) {
  if (n) {
    const l = n[e] || (n[e] = []), a = t.__weh || (t.__weh = (...r) => {
      mn();
      const i = El(n), s = Jt(t, n, e, r);
      return i(), hn(), s;
    });
    return o ? l.unshift(a) : l.push(a), a;
  }
}
const wn = (e) => (t, n = yt) => {
  (!hl || e === "sp") && qa(e, (...o) => t(...o), n);
}, oc = wn("bm"), ze = wn("m"), Ma = wn(
  "bu"
), Mn = wn("u"), $t = wn(
  "bum"
), Pt = wn("um"), Wf = wn(
  "sp"
), Gf = wn("rtg"), Yf = wn("rtc");
function Jf(e, t = yt) {
  qa("ec", e, t);
}
const Xf = "components", lc = Symbol.for("v-ndc");
function Da(e) {
  return et(e) ? Zf(Xf, e, !1) || e : e || lc;
}
function Zf(e, t, n = !0, o = !1) {
  const l = ft || yt;
  if (l) {
    const a = l.type;
    {
      const i = Bp(
        a,
        !1
      );
      if (i && (i === t || i === Ot(t) || i === Oa(Ot(t))))
        return a;
    }
    const r = (
      // local registration
      // check instance[type] first which is resolved for options API
      Qi(l[e] || a[e], t) || // global registration
      Qi(l.appContext[e], t)
    );
    return !r && o ? a : r;
  }
}
function Qi(e, t) {
  return e && (e[t] || e[Ot(t)] || e[Oa(Ot(t))]);
}
function Ve(e, t, n, o) {
  let l;
  const a = n, r = _e(e);
  if (r || et(e)) {
    const i = r && Tn(e);
    let s = !1, c = !1;
    i && (s = !Lt(e), c = qn(e), e = Ta(e)), l = new Array(e.length);
    for (let u = 0, d = e.length; u < d; u++)
      l[u] = t(
        s ? c ? la(dt(e[u])) : dt(e[u]) : e[u],
        u,
        void 0,
        a
      );
  } else if (typeof e == "number") {
    l = new Array(e);
    for (let i = 0; i < e; i++)
      l[i] = t(i + 1, i, void 0, a);
  } else if (Ue(e))
    if (e[Symbol.iterator])
      l = Array.from(
        e,
        (i, s) => t(i, s, void 0, a)
      );
    else {
      const i = Object.keys(e);
      l = new Array(i.length);
      for (let s = 0, c = i.length; s < c; s++) {
        const u = i[s];
        l[s] = t(e[u], u, s, a);
      }
    }
  else
    l = [];
  return l;
}
function Qf(e, t) {
  for (let n = 0; n < t.length; n++) {
    const o = t[n];
    if (_e(o))
      for (let l = 0; l < o.length; l++)
        e[o[l].name] = o[l].fn;
    else o && (e[o.name] = o.key ? (...l) => {
      const a = o.fn(...l);
      return a && (a.key = o.key), a;
    } : o.fn);
  }
  return e;
}
function ae(e, t, n = {}, o, l) {
  if (ft.ce || ft.parent && xo(ft.parent) && ft.parent.ce) {
    const c = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), b(), U(
      pe,
      null,
      [V("slot", n, o && o())],
      c ? -2 : 64
    );
  }
  let a = e[t];
  a && a._c && (a._d = !1), b();
  const r = a && ac(a(n)), i = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  r && r.key, s = U(
    pe,
    {
      key: (i && !Yt(i) ? i : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!r && o ? "_fb" : "")
    },
    r || (o ? o() : []),
    r && e._ === 1 ? 64 : -2
  );
  return s.scopeId && (s.slotScopeIds = [s.scopeId + "-s"]), a && a._c && (a._d = !0), s;
}
function ac(e) {
  return e.some((t) => ml(t) ? !(t.type === Xt || t.type === pe && !ac(t.children)) : !0) ? e : null;
}
function ep(e, t) {
  const n = {};
  for (const o in e)
    n[nl(o)] = e[o];
  return n;
}
const $r = (e) => e ? Ec(e) ? Na(e) : $r(e.parent) : null, il = (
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
    $parent: (e) => $r(e.parent),
    $root: (e) => $r(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => sc(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ui(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = We.bind(e.proxy)),
    $watch: (e) => xp.bind(e)
  })
), tr = (e, t) => e !== Be && !e.__isScriptSetup && Ne(e, t), tp = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: o, data: l, props: a, accessCache: r, type: i, appContext: s } = e;
    let c;
    if (t[0] !== "$") {
      const f = r[t];
      if (f !== void 0)
        switch (f) {
          case 1:
            return o[t];
          case 2:
            return l[t];
          case 4:
            return n[t];
          case 3:
            return a[t];
        }
      else {
        if (tr(o, t))
          return r[t] = 1, o[t];
        if (l !== Be && Ne(l, t))
          return r[t] = 2, l[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (c = e.propsOptions[0]) && Ne(c, t)
        )
          return r[t] = 3, a[t];
        if (n !== Be && Ne(n, t))
          return r[t] = 4, n[t];
        Ir && (r[t] = 0);
      }
    }
    const u = il[t];
    let d, p;
    if (u)
      return t === "$attrs" && gt(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (d = i.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== Be && Ne(n, t))
      return r[t] = 4, n[t];
    if (
      // global properties
      p = s.config.globalProperties, Ne(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, n) {
    const { data: o, setupState: l, ctx: a } = e;
    return tr(l, t) ? (l[t] = n, !0) : o !== Be && Ne(o, t) ? (o[t] = n, !0) : Ne(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: o, appContext: l, propsOptions: a, type: r }
  }, i) {
    let s, c;
    return !!(n[i] || e !== Be && i[0] !== "$" && Ne(e, i) || tr(t, i) || (s = a[0]) && Ne(s, i) || Ne(o, i) || Ne(il, i) || Ne(l.config.globalProperties, i) || (c = r.__cssModules) && c[i]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Ne(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function np() {
  return rc().slots;
}
function La() {
  return rc().attrs;
}
function rc(e) {
  const t = it();
  return t.setupContext || (t.setupContext = Ac(t));
}
function vl(e) {
  return _e(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function op(e, t) {
  const n = vl(e);
  for (const o in t) {
    if (o.startsWith("__skip")) continue;
    let l = n[o];
    l ? _e(l) || Ae(l) ? l = n[o] = { type: l, default: t[o] } : l.default = t[o] : l === null && (l = n[o] = { default: t[o] }), l && t[`__skip_${o}`] && (l.skipFactory = !0);
  }
  return n;
}
function At(e, t) {
  return !e || !t ? e || t : _e(e) && _e(t) ? e.concat(t) : at({}, vl(e), vl(t));
}
let Ir = !0;
function lp(e) {
  const t = sc(e), n = e.proxy, o = e.ctx;
  Ir = !1, t.beforeCreate && es(t.beforeCreate, e, "bc");
  const {
    // state
    data: l,
    computed: a,
    methods: r,
    watch: i,
    provide: s,
    inject: c,
    // lifecycle
    created: u,
    beforeMount: d,
    mounted: p,
    beforeUpdate: f,
    updated: v,
    activated: h,
    deactivated: y,
    beforeDestroy: w,
    beforeUnmount: C,
    destroyed: g,
    unmounted: _,
    render: F,
    renderTracked: M,
    renderTriggered: N,
    errorCaptured: j,
    serverPrefetch: S,
    // public API
    expose: D,
    inheritAttrs: J,
    // assets
    components: H,
    directives: re,
    filters: oe
  } = t;
  if (c && ap(c, o, null), r)
    for (const k in r) {
      const I = r[k];
      Ae(I) && (o[k] = I.bind(n));
    }
  if (l) {
    const k = l.call(n, n);
    Ue(k) && (e.data = Nn(k));
  }
  if (Ir = !0, a)
    for (const k in a) {
      const I = a[k], Z = Ae(I) ? I.bind(n, n) : Ae(I.get) ? I.get.bind(n, n) : on, K = !Ae(I) && Ae(I.set) ? I.set.bind(n) : on, ye = P({
        get: Z,
        set: K
      });
      Object.defineProperty(o, k, {
        enumerable: !0,
        configurable: !0,
        get: () => ye.value,
        set: (be) => ye.value = be
      });
    }
  if (i)
    for (const k in i)
      ic(i[k], o, n, k);
  if (s) {
    const k = Ae(s) ? s.call(n) : s;
    Reflect.ownKeys(k).forEach((I) => {
      Sl(I, k[I]);
    });
  }
  u && es(u, e, "c");
  function T(k, I) {
    _e(I) ? I.forEach((Z) => k(Z.bind(n))) : I && k(I.bind(n));
  }
  if (T(oc, d), T(ze, p), T(Ma, f), T(Mn, v), T(di, h), T(fi, y), T(Jf, j), T(Yf, M), T(Gf, N), T($t, C), T(Pt, _), T(Wf, S), _e(D))
    if (D.length) {
      const k = e.exposed || (e.exposed = {});
      D.forEach((I) => {
        Object.defineProperty(k, I, {
          get: () => n[I],
          set: (Z) => n[I] = Z,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  F && e.render === on && (e.render = F), J != null && (e.inheritAttrs = J), H && (e.components = H), re && (e.directives = re), S && ec(e);
}
function ap(e, t, n = on) {
  _e(e) && (e = Rr(e));
  for (const o in e) {
    const l = e[o];
    let a;
    Ue(l) ? "default" in l ? a = pn(
      l.from || o,
      l.default,
      !0
    ) : a = pn(l.from || o) : a = pn(l), lt(a) ? Object.defineProperty(t, o, {
      enumerable: !0,
      configurable: !0,
      get: () => a.value,
      set: (r) => a.value = r
    }) : t[o] = a;
  }
}
function es(e, t, n) {
  Jt(
    _e(e) ? e.map((o) => o.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function ic(e, t, n, o) {
  let l = o.includes(".") ? wc(n, o) : () => n[o];
  if (et(e)) {
    const a = t[e];
    Ae(a) && fe(l, a);
  } else if (Ae(e))
    fe(l, e.bind(n));
  else if (Ue(e))
    if (_e(e))
      e.forEach((a) => ic(a, t, n, o));
    else {
      const a = Ae(e.handler) ? e.handler.bind(n) : t[e.handler];
      Ae(a) && fe(l, a, e);
    }
}
function sc(e) {
  const t = e.type, { mixins: n, extends: o } = t, {
    mixins: l,
    optionsCache: a,
    config: { optionMergeStrategies: r }
  } = e.appContext, i = a.get(t);
  let s;
  return i ? s = i : !l.length && !n && !o ? s = t : (s = {}, l.length && l.forEach(
    (c) => ua(s, c, r, !0)
  ), ua(s, t, r)), Ue(t) && a.set(t, s), s;
}
function ua(e, t, n, o = !1) {
  const { mixins: l, extends: a } = t;
  a && ua(e, a, n, !0), l && l.forEach(
    (r) => ua(e, r, n, !0)
  );
  for (const r in t)
    if (!(o && r === "expose")) {
      const i = rp[r] || n && n[r];
      e[r] = i ? i(e[r], t[r]) : t[r];
    }
  return e;
}
const rp = {
  data: ts,
  props: ns,
  emits: ns,
  // objects
  methods: Qo,
  computed: Qo,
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
  components: Qo,
  directives: Qo,
  // watch
  watch: sp,
  // provide / inject
  provide: ts,
  inject: ip
};
function ts(e, t) {
  return t ? e ? function() {
    return at(
      Ae(e) ? e.call(this, this) : e,
      Ae(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function ip(e, t) {
  return Qo(Rr(e), Rr(t));
}
function Rr(e) {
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
function Qo(e, t) {
  return e ? at(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ns(e, t) {
  return e ? _e(e) && _e(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : at(
    /* @__PURE__ */ Object.create(null),
    vl(e),
    vl(t ?? {})
  ) : t;
}
function sp(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = at(/* @__PURE__ */ Object.create(null), e);
  for (const o in t)
    n[o] = wt(e[o], t[o]);
  return n;
}
function uc() {
  return {
    app: null,
    config: {
      isNativeTag: pu,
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
let up = 0;
function cp(e, t) {
  return function(o, l = null) {
    Ae(o) || (o = at({}, o)), l != null && !Ue(l) && (l = null);
    const a = uc(), r = /* @__PURE__ */ new WeakSet(), i = [];
    let s = !1;
    const c = a.app = {
      _uid: up++,
      _component: o,
      _props: l,
      _container: null,
      _context: a,
      _instance: null,
      version: Up,
      get config() {
        return a.config;
      },
      set config(u) {
      },
      use(u, ...d) {
        return r.has(u) || (u && Ae(u.install) ? (r.add(u), u.install(c, ...d)) : Ae(u) && (r.add(u), u(c, ...d))), c;
      },
      mixin(u) {
        return a.mixins.includes(u) || a.mixins.push(u), c;
      },
      component(u, d) {
        return d ? (a.components[u] = d, c) : a.components[u];
      },
      directive(u, d) {
        return d ? (a.directives[u] = d, c) : a.directives[u];
      },
      mount(u, d, p) {
        if (!s) {
          const f = c._ceVNode || V(o, l);
          return f.appContext = a, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(f, u, p), s = !0, c._container = u, u.__vue_app__ = c, Na(f.component);
        }
      },
      onUnmount(u) {
        i.push(u);
      },
      unmount() {
        s && (Jt(
          i,
          c._instance,
          16
        ), e(null, c._container), delete c._container.__vue_app__);
      },
      provide(u, d) {
        return a.provides[u] = d, c;
      },
      runWithContext(u) {
        const d = So;
        So = c;
        try {
          return u();
        } finally {
          So = d;
        }
      }
    };
    return c;
  };
}
let So = null;
function Sl(e, t) {
  if (yt) {
    let n = yt.provides;
    const o = yt.parent && yt.parent.provides;
    o === n && (n = yt.provides = Object.create(o)), n[e] = t;
  }
}
function pn(e, t, n = !1) {
  const o = it();
  if (o || So) {
    let l = So ? So._context.provides : o ? o.parent == null || o.ce ? o.vnode.appContext && o.vnode.appContext.provides : o.parent.provides : void 0;
    if (l && e in l)
      return l[e];
    if (arguments.length > 1)
      return n && Ae(t) ? t.call(o && o.proxy) : t;
  }
}
const cc = {}, dc = () => Object.create(cc), fc = (e) => Object.getPrototypeOf(e) === cc;
function dp(e, t, n, o = !1) {
  const l = {}, a = dc();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), pc(e, t, l, a);
  for (const r in e.propsOptions[0])
    r in l || (l[r] = void 0);
  n ? e.props = o ? l : Vu(l) : e.type.props ? e.props = l : e.props = a, e.attrs = a;
}
function fp(e, t, n, o) {
  const {
    props: l,
    attrs: a,
    vnode: { patchFlag: r }
  } = e, i = Fe(l), [s] = e.propsOptions;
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
        let p = u[d];
        if (Va(e.emitsOptions, p))
          continue;
        const f = t[p];
        if (s)
          if (Ne(a, p))
            f !== a[p] && (a[p] = f, c = !0);
          else {
            const v = Ot(p);
            l[v] = Fr(
              s,
              i,
              v,
              f,
              e,
              !1
            );
          }
        else
          f !== a[p] && (a[p] = f, c = !0);
      }
    }
  } else {
    pc(e, t, l, a) && (c = !0);
    let u;
    for (const d in i)
      (!t || // for camelCase
      !Ne(t, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = bn(d)) === d || !Ne(t, u))) && (s ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[u] !== void 0) && (l[d] = Fr(
        s,
        i,
        d,
        void 0,
        e,
        !0
      )) : delete l[d]);
    if (a !== i)
      for (const d in a)
        (!t || !Ne(t, d)) && (delete a[d], c = !0);
  }
  c && cn(e.attrs, "set", "");
}
function pc(e, t, n, o) {
  const [l, a] = e.propsOptions;
  let r = !1, i;
  if (t)
    for (let s in t) {
      if (tl(s))
        continue;
      const c = t[s];
      let u;
      l && Ne(l, u = Ot(s)) ? !a || !a.includes(u) ? n[u] = c : (i || (i = {}))[u] = c : Va(e.emitsOptions, s) || (!(s in o) || c !== o[s]) && (o[s] = c, r = !0);
    }
  if (a) {
    const s = Fe(n), c = i || Be;
    for (let u = 0; u < a.length; u++) {
      const d = a[u];
      n[d] = Fr(
        l,
        s,
        d,
        c[d],
        e,
        !Ne(c, d)
      );
    }
  }
  return r;
}
function Fr(e, t, n, o, l, a) {
  const r = e[n];
  if (r != null) {
    const i = Ne(r, "default");
    if (i && o === void 0) {
      const s = r.default;
      if (r.type !== Function && !r.skipFactory && Ae(s)) {
        const { propsDefaults: c } = l;
        if (n in c)
          o = c[n];
        else {
          const u = El(l);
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
    ] && (a && !i ? o = !1 : r[
      1
      /* shouldCastTrue */
    ] && (o === "" || o === bn(n)) && (o = !0));
  }
  return o;
}
const pp = /* @__PURE__ */ new WeakMap();
function vc(e, t, n = !1) {
  const o = n ? pp : t.propsCache, l = o.get(e);
  if (l)
    return l;
  const a = e.props, r = {}, i = [];
  let s = !1;
  if (!Ae(e)) {
    const u = (d) => {
      s = !0;
      const [p, f] = vc(d, t, !0);
      at(r, p), f && i.push(...f);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!a && !s)
    return Ue(e) && o.set(e, wo), wo;
  if (_e(a))
    for (let u = 0; u < a.length; u++) {
      const d = Ot(a[u]);
      os(d) && (r[d] = Be);
    }
  else if (a)
    for (const u in a) {
      const d = Ot(u);
      if (os(d)) {
        const p = a[u], f = r[d] = _e(p) || Ae(p) ? { type: p } : at({}, p), v = f.type;
        let h = !1, y = !0;
        if (_e(v))
          for (let w = 0; w < v.length; ++w) {
            const C = v[w], g = Ae(C) && C.name;
            if (g === "Boolean") {
              h = !0;
              break;
            } else g === "String" && (y = !1);
          }
        else
          h = Ae(v) && v.name === "Boolean";
        f[
          0
          /* shouldCast */
        ] = h, f[
          1
          /* shouldCastTrue */
        ] = y, (h || Ne(f, "default")) && i.push(d);
      }
    }
  const c = [r, i];
  return Ue(e) && o.set(e, c), c;
}
function os(e) {
  return e[0] !== "$" && !tl(e);
}
const pi = (e) => e === "_" || e === "_ctx" || e === "$stable", vi = (e) => _e(e) ? e.map(nn) : [nn(e)], vp = (e, t, n) => {
  if (t._n)
    return t;
  const o = O((...l) => vi(t(...l)), n);
  return o._c = !1, o;
}, mc = (e, t, n) => {
  const o = e._ctx;
  for (const l in e) {
    if (pi(l)) continue;
    const a = e[l];
    if (Ae(a))
      t[l] = vp(l, a, o);
    else if (a != null) {
      const r = vi(a);
      t[l] = () => r;
    }
  }
}, hc = (e, t) => {
  const n = vi(t);
  e.slots.default = () => n;
}, gc = (e, t, n) => {
  for (const o in t)
    (n || !pi(o)) && (e[o] = t[o]);
}, mp = (e, t, n) => {
  const o = e.slots = dc();
  if (e.vnode.shapeFlag & 32) {
    const l = t._;
    l ? (gc(o, t, n), n && gu(o, "_", l, !0)) : mc(t, o);
  } else t && hc(e, t);
}, hp = (e, t, n) => {
  const { vnode: o, slots: l } = e;
  let a = !0, r = Be;
  if (o.shapeFlag & 32) {
    const i = t._;
    i ? n && i === 1 ? a = !1 : gc(l, t, n) : (a = !t.$stable, mc(t, l)), r = t;
  } else t && (hc(e, t), r = { default: 1 });
  if (a)
    for (const i in l)
      !pi(i) && r[i] == null && delete l[i];
}, _t = Tp;
function gp(e) {
  return yp(e);
}
function yp(e, t) {
  const n = Aa();
  n.__VUE__ = !0;
  const {
    insert: o,
    remove: l,
    patchProp: a,
    createElement: r,
    createText: i,
    createComment: s,
    setText: c,
    setElementText: u,
    parentNode: d,
    nextSibling: p,
    setScopeId: f = on,
    insertStaticContent: v
  } = e, h = (x, E, B, te = null, Q = null, X = null, ce = void 0, ue = null, ie = !!E.dynamicChildren) => {
    if (x === E)
      return;
    x && !ho(x, E) && (te = Se(x), be(x, Q, X, !0), x = null), E.patchFlag === -2 && (ie = !1, E.dynamicChildren = null);
    const { type: ne, ref: Ce, shapeFlag: de } = E;
    switch (ne) {
      case Ba:
        y(x, E, B, te);
        break;
      case Xt:
        w(x, E, B, te);
        break;
      case Wl:
        x == null && C(E, B, te, ce);
        break;
      case pe:
        H(
          x,
          E,
          B,
          te,
          Q,
          X,
          ce,
          ue,
          ie
        );
        break;
      default:
        de & 1 ? F(
          x,
          E,
          B,
          te,
          Q,
          X,
          ce,
          ue,
          ie
        ) : de & 6 ? re(
          x,
          E,
          B,
          te,
          Q,
          X,
          ce,
          ue,
          ie
        ) : (de & 64 || de & 128) && ne.process(
          x,
          E,
          B,
          te,
          Q,
          X,
          ce,
          ue,
          ie,
          st
        );
    }
    Ce != null && Q ? rl(Ce, x && x.ref, X, E || x, !E) : Ce == null && x && x.ref != null && rl(x.ref, null, X, x, !0);
  }, y = (x, E, B, te) => {
    if (x == null)
      o(
        E.el = i(E.children),
        B,
        te
      );
    else {
      const Q = E.el = x.el;
      E.children !== x.children && c(Q, E.children);
    }
  }, w = (x, E, B, te) => {
    x == null ? o(
      E.el = s(E.children || ""),
      B,
      te
    ) : E.el = x.el;
  }, C = (x, E, B, te) => {
    [x.el, x.anchor] = v(
      x.children,
      E,
      B,
      te,
      x.el,
      x.anchor
    );
  }, g = ({ el: x, anchor: E }, B, te) => {
    let Q;
    for (; x && x !== E; )
      Q = p(x), o(x, B, te), x = Q;
    o(E, B, te);
  }, _ = ({ el: x, anchor: E }) => {
    let B;
    for (; x && x !== E; )
      B = p(x), l(x), x = B;
    l(E);
  }, F = (x, E, B, te, Q, X, ce, ue, ie) => {
    E.type === "svg" ? ce = "svg" : E.type === "math" && (ce = "mathml"), x == null ? M(
      E,
      B,
      te,
      Q,
      X,
      ce,
      ue,
      ie
    ) : S(
      x,
      E,
      Q,
      X,
      ce,
      ue,
      ie
    );
  }, M = (x, E, B, te, Q, X, ce, ue) => {
    let ie, ne;
    const { props: Ce, shapeFlag: de, transition: xe, dirs: we } = x;
    if (ie = x.el = r(
      x.type,
      X,
      Ce && Ce.is,
      Ce
    ), de & 8 ? u(ie, x.children) : de & 16 && j(
      x.children,
      ie,
      null,
      te,
      Q,
      nr(x, X),
      ce,
      ue
    ), we && Wn(x, null, te, "created"), N(ie, x, x.scopeId, ce, te), Ce) {
      for (const le in Ce)
        le !== "value" && !tl(le) && a(ie, le, null, Ce[le], X, te);
      "value" in Ce && a(ie, "value", null, Ce.value, X), (ne = Ce.onVnodeBeforeMount) && Qt(ne, te, x);
    }
    we && Wn(x, null, te, "beforeMount");
    const W = bp(Q, xe);
    W && xe.beforeEnter(ie), o(ie, E, B), ((ne = Ce && Ce.onVnodeMounted) || W || we) && _t(() => {
      ne && Qt(ne, te, x), W && xe.enter(ie), we && Wn(x, null, te, "mounted");
    }, Q);
  }, N = (x, E, B, te, Q) => {
    if (B && f(x, B), te)
      for (let X = 0; X < te.length; X++)
        f(x, te[X]);
    if (Q) {
      let X = Q.subTree;
      if (E === X || xc(X.type) && (X.ssContent === E || X.ssFallback === E)) {
        const ce = Q.vnode;
        N(
          x,
          ce,
          ce.scopeId,
          ce.slotScopeIds,
          Q.parent
        );
      }
    }
  }, j = (x, E, B, te, Q, X, ce, ue, ie = 0) => {
    for (let ne = ie; ne < x.length; ne++) {
      const Ce = x[ne] = ue ? An(x[ne]) : nn(x[ne]);
      h(
        null,
        Ce,
        E,
        B,
        te,
        Q,
        X,
        ce,
        ue
      );
    }
  }, S = (x, E, B, te, Q, X, ce) => {
    const ue = E.el = x.el;
    let { patchFlag: ie, dynamicChildren: ne, dirs: Ce } = E;
    ie |= x.patchFlag & 16;
    const de = x.props || Be, xe = E.props || Be;
    let we;
    if (B && Gn(B, !1), (we = xe.onVnodeBeforeUpdate) && Qt(we, B, E, x), Ce && Wn(E, x, B, "beforeUpdate"), B && Gn(B, !0), (de.innerHTML && xe.innerHTML == null || de.textContent && xe.textContent == null) && u(ue, ""), ne ? D(
      x.dynamicChildren,
      ne,
      ue,
      B,
      te,
      nr(E, Q),
      X
    ) : ce || I(
      x,
      E,
      ue,
      null,
      B,
      te,
      nr(E, Q),
      X,
      !1
    ), ie > 0) {
      if (ie & 16)
        J(ue, de, xe, B, Q);
      else if (ie & 2 && de.class !== xe.class && a(ue, "class", null, xe.class, Q), ie & 4 && a(ue, "style", de.style, xe.style, Q), ie & 8) {
        const W = E.dynamicProps;
        for (let le = 0; le < W.length; le++) {
          const se = W[le], ge = de[se], Ee = xe[se];
          (Ee !== ge || se === "value") && a(ue, se, ge, Ee, Q, B);
        }
      }
      ie & 1 && x.children !== E.children && u(ue, E.children);
    } else !ce && ne == null && J(ue, de, xe, B, Q);
    ((we = xe.onVnodeUpdated) || Ce) && _t(() => {
      we && Qt(we, B, E, x), Ce && Wn(E, x, B, "updated");
    }, te);
  }, D = (x, E, B, te, Q, X, ce) => {
    for (let ue = 0; ue < E.length; ue++) {
      const ie = x[ue], ne = E[ue], Ce = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ie.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (ie.type === pe || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !ho(ie, ne) || // - In the case of a component, it could contain anything.
        ie.shapeFlag & 198) ? d(ie.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          B
        )
      );
      h(
        ie,
        ne,
        Ce,
        null,
        te,
        Q,
        X,
        ce,
        !0
      );
    }
  }, J = (x, E, B, te, Q) => {
    if (E !== B) {
      if (E !== Be)
        for (const X in E)
          !tl(X) && !(X in B) && a(
            x,
            X,
            E[X],
            null,
            Q,
            te
          );
      for (const X in B) {
        if (tl(X)) continue;
        const ce = B[X], ue = E[X];
        ce !== ue && X !== "value" && a(x, X, ue, ce, Q, te);
      }
      "value" in B && a(x, "value", E.value, B.value, Q);
    }
  }, H = (x, E, B, te, Q, X, ce, ue, ie) => {
    const ne = E.el = x ? x.el : i(""), Ce = E.anchor = x ? x.anchor : i("");
    let { patchFlag: de, dynamicChildren: xe, slotScopeIds: we } = E;
    we && (ue = ue ? ue.concat(we) : we), x == null ? (o(ne, B, te), o(Ce, B, te), j(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      E.children || [],
      B,
      Ce,
      Q,
      X,
      ce,
      ue,
      ie
    )) : de > 0 && de & 64 && xe && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    x.dynamicChildren ? (D(
      x.dynamicChildren,
      xe,
      B,
      Q,
      X,
      ce,
      ue
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (E.key != null || Q && E === Q.subTree) && mi(
      x,
      E,
      !0
      /* shallow */
    )) : I(
      x,
      E,
      B,
      Ce,
      Q,
      X,
      ce,
      ue,
      ie
    );
  }, re = (x, E, B, te, Q, X, ce, ue, ie) => {
    E.slotScopeIds = ue, x == null ? E.shapeFlag & 512 ? Q.ctx.activate(
      E,
      B,
      te,
      ce,
      ie
    ) : oe(
      E,
      B,
      te,
      Q,
      X,
      ce,
      ie
    ) : L(x, E, ie);
  }, oe = (x, E, B, te, Q, X, ce) => {
    const ue = x.component = Mp(
      x,
      te,
      Q
    );
    if (tc(x) && (ue.ctx.renderer = st), Dp(ue, !1, ce), ue.asyncDep) {
      if (Q && Q.registerDep(ue, T, ce), !x.el) {
        const ie = ue.subTree = V(Xt);
        w(null, ie, E, B), x.placeholder = ie.el;
      }
    } else
      T(
        ue,
        x,
        E,
        B,
        Q,
        X,
        ce
      );
  }, L = (x, E, B) => {
    const te = E.component = x.component;
    if (Ap(x, E, B))
      if (te.asyncDep && !te.asyncResolved) {
        k(te, E, B);
        return;
      } else
        te.next = E, te.update();
    else
      E.el = x.el, te.vnode = E;
  }, T = (x, E, B, te, Q, X, ce) => {
    const ue = () => {
      if (x.isMounted) {
        let { next: de, bu: xe, u: we, parent: W, vnode: le } = x;
        {
          const Le = yc(x);
          if (Le) {
            de && (de.el = le.el, k(x, de, ce)), Le.asyncDep.then(() => {
              x.isUnmounted || ue();
            });
            return;
          }
        }
        let se = de, ge;
        Gn(x, !1), de ? (de.el = le.el, k(x, de, ce)) : de = le, xe && Kl(xe), (ge = de.props && de.props.onVnodeBeforeUpdate) && Qt(ge, W, de, le), Gn(x, !0);
        const Ee = as(x), Re = x.subTree;
        x.subTree = Ee, h(
          Re,
          Ee,
          // parent may have changed if it's in a teleport
          d(Re.el),
          // anchor may have changed if it's in a fragment
          Se(Re),
          x,
          Q,
          X
        ), de.el = Ee.el, se === null && Pp(x, Ee.el), we && _t(we, Q), (ge = de.props && de.props.onVnodeUpdated) && _t(
          () => Qt(ge, W, de, le),
          Q
        );
      } else {
        let de;
        const { el: xe, props: we } = E, { bm: W, m: le, parent: se, root: ge, type: Ee } = x, Re = xo(E);
        Gn(x, !1), W && Kl(W), !Re && (de = we && we.onVnodeBeforeMount) && Qt(de, se, E), Gn(x, !0);
        {
          ge.ce && // @ts-expect-error _def is private
          ge.ce._def.shadowRoot !== !1 && ge.ce._injectChildStyle(Ee);
          const Le = x.subTree = as(x);
          h(
            null,
            Le,
            B,
            te,
            x,
            Q,
            X
          ), E.el = Le.el;
        }
        if (le && _t(le, Q), !Re && (de = we && we.onVnodeMounted)) {
          const Le = E;
          _t(
            () => Qt(de, se, Le),
            Q
          );
        }
        (E.shapeFlag & 256 || se && xo(se.vnode) && se.vnode.shapeFlag & 256) && x.a && _t(x.a, Q), x.isMounted = !0, E = B = te = null;
      }
    };
    x.scope.on();
    const ie = x.effect = new xu(ue);
    x.scope.off();
    const ne = x.update = ie.run.bind(ie), Ce = x.job = ie.runIfDirty.bind(ie);
    Ce.i = x, Ce.id = x.uid, ie.scheduler = () => ui(Ce), Gn(x, !0), ne();
  }, k = (x, E, B) => {
    E.component = x;
    const te = x.vnode.props;
    x.vnode = E, x.next = null, fp(x, E.props, te, B), hp(x, E.children, B), mn(), Gi(x), hn();
  }, I = (x, E, B, te, Q, X, ce, ue, ie = !1) => {
    const ne = x && x.children, Ce = x ? x.shapeFlag : 0, de = E.children, { patchFlag: xe, shapeFlag: we } = E;
    if (xe > 0) {
      if (xe & 128) {
        K(
          ne,
          de,
          B,
          te,
          Q,
          X,
          ce,
          ue,
          ie
        );
        return;
      } else if (xe & 256) {
        Z(
          ne,
          de,
          B,
          te,
          Q,
          X,
          ce,
          ue,
          ie
        );
        return;
      }
    }
    we & 8 ? (Ce & 16 && He(ne, Q, X), de !== ne && u(B, de)) : Ce & 16 ? we & 16 ? K(
      ne,
      de,
      B,
      te,
      Q,
      X,
      ce,
      ue,
      ie
    ) : He(ne, Q, X, !0) : (Ce & 8 && u(B, ""), we & 16 && j(
      de,
      B,
      te,
      Q,
      X,
      ce,
      ue,
      ie
    ));
  }, Z = (x, E, B, te, Q, X, ce, ue, ie) => {
    x = x || wo, E = E || wo;
    const ne = x.length, Ce = E.length, de = Math.min(ne, Ce);
    let xe;
    for (xe = 0; xe < de; xe++) {
      const we = E[xe] = ie ? An(E[xe]) : nn(E[xe]);
      h(
        x[xe],
        we,
        B,
        null,
        Q,
        X,
        ce,
        ue,
        ie
      );
    }
    ne > Ce ? He(
      x,
      Q,
      X,
      !0,
      !1,
      de
    ) : j(
      E,
      B,
      te,
      Q,
      X,
      ce,
      ue,
      ie,
      de
    );
  }, K = (x, E, B, te, Q, X, ce, ue, ie) => {
    let ne = 0;
    const Ce = E.length;
    let de = x.length - 1, xe = Ce - 1;
    for (; ne <= de && ne <= xe; ) {
      const we = x[ne], W = E[ne] = ie ? An(E[ne]) : nn(E[ne]);
      if (ho(we, W))
        h(
          we,
          W,
          B,
          null,
          Q,
          X,
          ce,
          ue,
          ie
        );
      else
        break;
      ne++;
    }
    for (; ne <= de && ne <= xe; ) {
      const we = x[de], W = E[xe] = ie ? An(E[xe]) : nn(E[xe]);
      if (ho(we, W))
        h(
          we,
          W,
          B,
          null,
          Q,
          X,
          ce,
          ue,
          ie
        );
      else
        break;
      de--, xe--;
    }
    if (ne > de) {
      if (ne <= xe) {
        const we = xe + 1, W = we < Ce ? E[we].el : te;
        for (; ne <= xe; )
          h(
            null,
            E[ne] = ie ? An(E[ne]) : nn(E[ne]),
            B,
            W,
            Q,
            X,
            ce,
            ue,
            ie
          ), ne++;
      }
    } else if (ne > xe)
      for (; ne <= de; )
        be(x[ne], Q, X, !0), ne++;
    else {
      const we = ne, W = ne, le = /* @__PURE__ */ new Map();
      for (ne = W; ne <= xe; ne++) {
        const tt = E[ne] = ie ? An(E[ne]) : nn(E[ne]);
        tt.key != null && le.set(tt.key, ne);
      }
      let se, ge = 0;
      const Ee = xe - W + 1;
      let Re = !1, Le = 0;
      const Ze = new Array(Ee);
      for (ne = 0; ne < Ee; ne++) Ze[ne] = 0;
      for (ne = we; ne <= de; ne++) {
        const tt = x[ne];
        if (ge >= Ee) {
          be(tt, Q, X, !0);
          continue;
        }
        let Qe;
        if (tt.key != null)
          Qe = le.get(tt.key);
        else
          for (se = W; se <= xe; se++)
            if (Ze[se - W] === 0 && ho(tt, E[se])) {
              Qe = se;
              break;
            }
        Qe === void 0 ? be(tt, Q, X, !0) : (Ze[Qe - W] = ne + 1, Qe >= Le ? Le = Qe : Re = !0, h(
          tt,
          E[Qe],
          B,
          null,
          Q,
          X,
          ce,
          ue,
          ie
        ), ge++);
      }
      const bt = Re ? wp(Ze) : wo;
      for (se = bt.length - 1, ne = Ee - 1; ne >= 0; ne--) {
        const tt = W + ne, Qe = E[tt], Ht = E[tt + 1], Ft = tt + 1 < Ce ? (
          // #13559, fallback to el placeholder for unresolved async component
          Ht.el || Ht.placeholder
        ) : te;
        Ze[ne] === 0 ? h(
          null,
          Qe,
          B,
          Ft,
          Q,
          X,
          ce,
          ue,
          ie
        ) : Re && (se < 0 || ne !== bt[se] ? ye(Qe, B, Ft, 2) : se--);
      }
    }
  }, ye = (x, E, B, te, Q = null) => {
    const { el: X, type: ce, transition: ue, children: ie, shapeFlag: ne } = x;
    if (ne & 6) {
      ye(x.component.subTree, E, B, te);
      return;
    }
    if (ne & 128) {
      x.suspense.move(E, B, te);
      return;
    }
    if (ne & 64) {
      ce.move(x, E, B, st);
      return;
    }
    if (ce === pe) {
      o(X, E, B);
      for (let de = 0; de < ie.length; de++)
        ye(ie[de], E, B, te);
      o(x.anchor, E, B);
      return;
    }
    if (ce === Wl) {
      g(x, E, B);
      return;
    }
    if (te !== 2 && ne & 1 && ue)
      if (te === 0)
        ue.beforeEnter(X), o(X, E, B), _t(() => ue.enter(X), Q);
      else {
        const { leave: de, delayLeave: xe, afterLeave: we } = ue, W = () => {
          x.ctx.isUnmounted ? l(X) : o(X, E, B);
        }, le = () => {
          X._isLeaving && X[Qn](
            !0
            /* cancelled */
          ), de(X, () => {
            W(), we && we();
          });
        };
        xe ? xe(X, W, le) : le();
      }
    else
      o(X, E, B);
  }, be = (x, E, B, te = !1, Q = !1) => {
    const {
      type: X,
      props: ce,
      ref: ue,
      children: ie,
      dynamicChildren: ne,
      shapeFlag: Ce,
      patchFlag: de,
      dirs: xe,
      cacheIndex: we
    } = x;
    if (de === -2 && (Q = !1), ue != null && (mn(), rl(ue, null, B, x, !0), hn()), we != null && (E.renderCache[we] = void 0), Ce & 256) {
      E.ctx.deactivate(x);
      return;
    }
    const W = Ce & 1 && xe, le = !xo(x);
    let se;
    if (le && (se = ce && ce.onVnodeBeforeUnmount) && Qt(se, E, x), Ce & 6)
      Pe(x.component, B, te);
    else {
      if (Ce & 128) {
        x.suspense.unmount(B, te);
        return;
      }
      W && Wn(x, null, E, "beforeUnmount"), Ce & 64 ? x.type.remove(
        x,
        E,
        B,
        st,
        te
      ) : ne && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !ne.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (X !== pe || de > 0 && de & 64) ? He(
        ne,
        E,
        B,
        !1,
        !0
      ) : (X === pe && de & 384 || !Q && Ce & 16) && He(ie, E, B), te && je(x);
    }
    (le && (se = ce && ce.onVnodeUnmounted) || W) && _t(() => {
      se && Qt(se, E, x), W && Wn(x, null, E, "unmounted");
    }, B);
  }, je = (x) => {
    const { type: E, el: B, anchor: te, transition: Q } = x;
    if (E === pe) {
      Me(B, te);
      return;
    }
    if (E === Wl) {
      _(x);
      return;
    }
    const X = () => {
      l(B), Q && !Q.persisted && Q.afterLeave && Q.afterLeave();
    };
    if (x.shapeFlag & 1 && Q && !Q.persisted) {
      const { leave: ce, delayLeave: ue } = Q, ie = () => ce(B, X);
      ue ? ue(x.el, X, ie) : ie();
    } else
      X();
  }, Me = (x, E) => {
    let B;
    for (; x !== E; )
      B = p(x), l(x), x = B;
    l(E);
  }, Pe = (x, E, B) => {
    const { bum: te, scope: Q, job: X, subTree: ce, um: ue, m: ie, a: ne } = x;
    ls(ie), ls(ne), te && Kl(te), Q.stop(), X && (X.flags |= 8, be(ce, x, E, B)), ue && _t(ue, E), _t(() => {
      x.isUnmounted = !0;
    }, E);
  }, He = (x, E, B, te = !1, Q = !1, X = 0) => {
    for (let ce = X; ce < x.length; ce++)
      be(x[ce], E, B, te, Q);
  }, Se = (x) => {
    if (x.shapeFlag & 6)
      return Se(x.component.subTree);
    if (x.shapeFlag & 128)
      return x.suspense.next();
    const E = p(x.anchor || x.el), B = E && E[Ju];
    return B ? p(B) : E;
  };
  let ve = !1;
  const Ie = (x, E, B) => {
    x == null ? E._vnode && be(E._vnode, null, null, !0) : h(
      E._vnode || null,
      x,
      E,
      null,
      null,
      null,
      B
    ), E._vnode = x, ve || (ve = !0, Gi(), Wu(), ve = !1);
  }, st = {
    p: h,
    um: be,
    m: ye,
    r: je,
    mt: oe,
    mc: j,
    pc: I,
    pbc: D,
    n: Se,
    o: e
  };
  return {
    render: Ie,
    hydrate: void 0,
    createApp: cp(Ie)
  };
}
function nr({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Gn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function bp(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function mi(e, t, n = !1) {
  const o = e.children, l = t.children;
  if (_e(o) && _e(l))
    for (let a = 0; a < o.length; a++) {
      const r = o[a];
      let i = l[a];
      i.shapeFlag & 1 && !i.dynamicChildren && ((i.patchFlag <= 0 || i.patchFlag === 32) && (i = l[a] = An(l[a]), i.el = r.el), !n && i.patchFlag !== -2 && mi(r, i)), i.type === Ba && // avoid cached text nodes retaining detached dom nodes
      i.patchFlag !== -1 && (i.el = r.el), i.type === Xt && !i.el && (i.el = r.el);
    }
}
function wp(e) {
  const t = e.slice(), n = [0];
  let o, l, a, r, i;
  const s = e.length;
  for (o = 0; o < s; o++) {
    const c = e[o];
    if (c !== 0) {
      if (l = n[n.length - 1], e[l] < c) {
        t[o] = l, n.push(o);
        continue;
      }
      for (a = 0, r = n.length - 1; a < r; )
        i = a + r >> 1, e[n[i]] < c ? a = i + 1 : r = i;
      c < e[n[a]] && (a > 0 && (t[o] = n[a - 1]), n[a] = o);
    }
  }
  for (a = n.length, r = n[a - 1]; a-- > 0; )
    n[a] = r, r = t[r];
  return n;
}
function yc(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : yc(t);
}
function ls(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const _p = Symbol.for("v-scx"), Cp = () => pn(_p);
function Nt(e, t) {
  return kl(e, null, t);
}
function hi(e, t) {
  return kl(
    e,
    null,
    { flush: "post" }
  );
}
function bc(e, t) {
  return kl(
    e,
    null,
    { flush: "sync" }
  );
}
function fe(e, t, n) {
  return kl(e, t, n);
}
function kl(e, t, n = Be) {
  const { immediate: o, deep: l, flush: a, once: r } = n, i = at({}, n), s = t && o || !t && a !== "post";
  let c;
  if (hl) {
    if (a === "sync") {
      const f = Cp();
      c = f.__watcherHandles || (f.__watcherHandles = []);
    } else if (!s) {
      const f = () => {
      };
      return f.stop = on, f.resume = on, f.pause = on, f;
    }
  }
  const u = yt;
  i.call = (f, v, h) => Jt(f, u, v, h);
  let d = !1;
  a === "post" ? i.scheduler = (f) => {
    _t(f, u && u.suspense);
  } : a !== "sync" && (d = !0, i.scheduler = (f, v) => {
    v ? f() : ui(f);
  }), i.augmentJob = (f) => {
    t && (f.flags |= 4), d && (f.flags |= 2, u && (f.id = u.uid, f.i = u));
  };
  const p = Df(e, t, i);
  return hl && (c ? c.push(p) : s && p()), p;
}
function xp(e, t, n) {
  const o = this.proxy, l = et(e) ? e.includes(".") ? wc(o, e) : () => o[e] : e.bind(o, o);
  let a;
  Ae(t) ? a = t : (a = t.handler, n = t);
  const r = El(this), i = kl(l, a.bind(o), n);
  return r(), i;
}
function wc(e, t) {
  const n = t.split(".");
  return () => {
    let o = e;
    for (let l = 0; l < n.length && o; l++)
      o = o[n[l]];
    return o;
  };
}
function jt(e, t, n = Be) {
  const o = it(), l = Ot(t), a = bn(t), r = _c(e, l), i = ju((s, c) => {
    let u, d = Be, p;
    return bc(() => {
      const f = e[l];
      xt(u, f) && (u = f, c());
    }), {
      get() {
        return s(), n.get ? n.get(u) : u;
      },
      set(f) {
        const v = n.set ? n.set(f) : f;
        if (!xt(v, u) && !(d !== Be && xt(f, d)))
          return;
        const h = o.vnode.props;
        h && // check if parent has passed v-model
        (t in h || l in h || a in h) && (`onUpdate:${t}` in h || `onUpdate:${l}` in h || `onUpdate:${a}` in h) || (u = f, c()), o.emit(`update:${t}`, v), xt(f, v) && xt(f, d) && !xt(v, p) && c(), d = f, p = v;
      }
    };
  });
  return i[Symbol.iterator] = () => {
    let s = 0;
    return {
      next() {
        return s < 2 ? { value: s++ ? r || Be : i, done: !1 } : { done: !0 };
      }
    };
  }, i;
}
const _c = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ot(t)}Modifiers`] || e[`${bn(t)}Modifiers`];
function Sp(e, t, ...n) {
  if (e.isUnmounted) return;
  const o = e.vnode.props || Be;
  let l = n;
  const a = t.startsWith("update:"), r = a && _c(o, t.slice(7));
  r && (r.trim && (l = n.map((u) => et(u) ? u.trim() : u)), r.number && (l = n.map(na)));
  let i, s = o[i = nl(t)] || // also try camelCase event handler (#2249)
  o[i = nl(Ot(t))];
  !s && a && (s = o[i = nl(bn(t))]), s && Jt(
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
    e.emitted[i] = !0, Jt(
      c,
      e,
      6,
      l
    );
  }
}
const kp = /* @__PURE__ */ new WeakMap();
function Cc(e, t, n = !1) {
  const o = n ? kp : t.emitsCache, l = o.get(e);
  if (l !== void 0)
    return l;
  const a = e.emits;
  let r = {}, i = !1;
  if (!Ae(e)) {
    const s = (c) => {
      const u = Cc(c, t, !0);
      u && (i = !0, at(r, u));
    };
    !n && t.mixins.length && t.mixins.forEach(s), e.extends && s(e.extends), e.mixins && e.mixins.forEach(s);
  }
  return !a && !i ? (Ue(e) && o.set(e, null), null) : (_e(a) ? a.forEach((s) => r[s] = null) : at(r, a), Ue(e) && o.set(e, r), r);
}
function Va(e, t) {
  return !e || !ka(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Ne(e, t[0].toLowerCase() + t.slice(1)) || Ne(e, bn(t)) || Ne(e, t));
}
function as(e) {
  const {
    type: t,
    vnode: n,
    proxy: o,
    withProxy: l,
    propsOptions: [a],
    slots: r,
    attrs: i,
    emit: s,
    render: c,
    renderCache: u,
    props: d,
    data: p,
    setupState: f,
    ctx: v,
    inheritAttrs: h
  } = e, y = ia(e);
  let w, C;
  try {
    if (n.shapeFlag & 4) {
      const _ = l || o, F = _;
      w = nn(
        c.call(
          F,
          _,
          u,
          d,
          f,
          p,
          v
        )
      ), C = i;
    } else {
      const _ = t;
      w = nn(
        _.length > 1 ? _(
          d,
          { attrs: i, slots: r, emit: s }
        ) : _(
          d,
          null
        )
      ), C = t.props ? i : Ep(i);
    }
  } catch (_) {
    sl.length = 0, Ra(_, e, 1), w = V(Xt);
  }
  let g = w;
  if (C && h !== !1) {
    const _ = Object.keys(C), { shapeFlag: F } = g;
    _.length && F & 7 && (a && _.some(ti) && (C = Op(
      C,
      a
    )), g = Dn(g, C, !1, !0));
  }
  return n.dirs && (g = Dn(g, null, !1, !0), g.dirs = g.dirs ? g.dirs.concat(n.dirs) : n.dirs), n.transition && pl(g, n.transition), w = g, ia(y), w;
}
const Ep = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || ka(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Op = (e, t) => {
  const n = {};
  for (const o in e)
    (!ti(o) || !(o.slice(9) in t)) && (n[o] = e[o]);
  return n;
};
function Ap(e, t, n) {
  const { props: o, children: l, component: a } = e, { props: r, children: i, patchFlag: s } = t, c = a.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && s >= 0) {
    if (s & 1024)
      return !0;
    if (s & 16)
      return o ? rs(o, r, c) : !!r;
    if (s & 8) {
      const u = t.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        const p = u[d];
        if (r[p] !== o[p] && !Va(c, p))
          return !0;
      }
    }
  } else
    return (l || i) && (!i || !i.$stable) ? !0 : o === r ? !1 : o ? r ? rs(o, r, c) : !0 : !!r;
  return !1;
}
function rs(e, t, n) {
  const o = Object.keys(t);
  if (o.length !== Object.keys(e).length)
    return !0;
  for (let l = 0; l < o.length; l++) {
    const a = o[l];
    if (t[a] !== e[a] && !Va(n, a))
      return !0;
  }
  return !1;
}
function Pp({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const o = t.subTree;
    if (o.suspense && o.suspense.activeBranch === e && (o.el = e.el), o === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const xc = (e) => e.__isSuspense;
function Tp(e, t) {
  t && t.pendingBranch ? _e(e) ? t.effects.push(...e) : t.effects.push(e) : Bf(e);
}
const pe = Symbol.for("v-fgt"), Ba = Symbol.for("v-txt"), Xt = Symbol.for("v-cmt"), Wl = Symbol.for("v-stc"), sl = [];
let Et = null;
function b(e = !1) {
  sl.push(Et = e ? null : []);
}
function $p() {
  sl.pop(), Et = sl[sl.length - 1] || null;
}
let Oo = 1;
function ca(e, t = !1) {
  Oo += e, e < 0 && Et && t && (Et.hasOnce = !0);
}
function Sc(e) {
  return e.dynamicChildren = Oo > 0 ? Et || wo : null, $p(), Oo > 0 && Et && Et.push(e), e;
}
function $(e, t, n, o, l, a) {
  return Sc(
    q(
      e,
      t,
      n,
      o,
      l,
      a,
      !0
    )
  );
}
function U(e, t, n, o, l) {
  return Sc(
    V(
      e,
      t,
      n,
      o,
      l,
      !0
    )
  );
}
function ml(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function ho(e, t) {
  return e.type === t.type && e.key === t.key;
}
const kc = ({ key: e }) => e ?? null, Gl = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? et(e) || lt(e) || Ae(e) ? { i: ft, r: e, k: t, f: !!n } : e : null);
function q(e, t = null, n = null, o = 0, l = null, a = e === pe ? 0 : 1, r = !1, i = !1) {
  const s = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && kc(t),
    ref: t && Gl(t),
    scopeId: Yu,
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
    shapeFlag: a,
    patchFlag: o,
    dynamicProps: l,
    dynamicChildren: null,
    appContext: null,
    ctx: ft
  };
  return i ? (gi(s, n), a & 128 && e.normalize(s)) : n && (s.shapeFlag |= et(n) ? 8 : 16), Oo > 0 && // avoid a block node from tracking itself
  !r && // has current parent block
  Et && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (s.patchFlag > 0 || a & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  s.patchFlag !== 32 && Et.push(s), s;
}
const V = Ip;
function Ip(e, t = null, n = null, o = 0, l = null, a = !1) {
  if ((!e || e === lc) && (e = Xt), ml(e)) {
    const i = Dn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && gi(i, n), Oo > 0 && !a && Et && (i.shapeFlag & 6 ? Et[Et.indexOf(e)] = i : Et.push(i)), i.patchFlag = -2, i;
  }
  if (Np(e) && (e = e.__vccOpts), t) {
    t = jn(t);
    let { class: i, style: s } = t;
    i && !et(i) && (t.class = nt(i)), Ue(s) && (si(s) && !_e(s) && (s = at({}, s)), t.style = Wt(s));
  }
  const r = et(e) ? 1 : xc(e) ? 128 : Nf(e) ? 64 : Ue(e) ? 4 : Ae(e) ? 2 : 0;
  return q(
    e,
    t,
    n,
    o,
    l,
    r,
    a,
    !0
  );
}
function jn(e) {
  return e ? si(e) || fc(e) ? at({}, e) : e : null;
}
function Dn(e, t, n = !1, o = !1) {
  const { props: l, ref: a, patchFlag: r, children: i, transition: s } = e, c = t ? ke(l || {}, t) : l, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && kc(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && a ? _e(a) ? a.concat(Gl(t)) : [a, Gl(t)] : Gl(t)
    ) : a,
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
    patchFlag: t && e.type !== pe ? r === -1 ? 16 : r | 16 : r,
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
    ssContent: e.ssContent && Dn(e.ssContent),
    ssFallback: e.ssFallback && Dn(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return s && o && pl(
    u,
    s.clone(u)
  ), u;
}
function he(e = " ", t = 0) {
  return V(Ba, null, e, t);
}
function Rp(e, t) {
  const n = V(Wl, null, e);
  return n.staticCount = t, n;
}
function ee(e = "", t = !1) {
  return t ? (b(), U(Xt, null, e)) : V(Xt, null, e);
}
function nn(e) {
  return e == null || typeof e == "boolean" ? V(Xt) : _e(e) ? V(
    pe,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : ml(e) ? An(e) : V(Ba, null, String(e));
}
function An(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Dn(e);
}
function gi(e, t) {
  let n = 0;
  const { shapeFlag: o } = e;
  if (t == null)
    t = null;
  else if (_e(t))
    n = 16;
  else if (typeof t == "object")
    if (o & 65) {
      const l = t.default;
      l && (l._c && (l._d = !1), gi(e, l()), l._c && (l._d = !0));
      return;
    } else {
      n = 32;
      const l = t._;
      !l && !fc(t) ? t._ctx = ft : l === 3 && ft && (ft.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else Ae(t) ? (t = { default: t, _ctx: ft }, n = 32) : (t = String(t), o & 64 ? (n = 16, t = [he(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function ke(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const o = e[n];
    for (const l in o)
      if (l === "class")
        t.class !== o.class && (t.class = nt([t.class, o.class]));
      else if (l === "style")
        t.style = Wt([t.style, o.style]);
      else if (ka(l)) {
        const a = t[l], r = o[l];
        r && a !== r && !(_e(a) && a.includes(r)) && (t[l] = a ? [].concat(a, r) : r);
      } else l !== "" && (t[l] = o[l]);
  }
  return t;
}
function Qt(e, t, n, o = null) {
  Jt(e, t, 7, [
    n,
    o
  ]);
}
const Fp = uc();
let qp = 0;
function Mp(e, t, n) {
  const o = e.type, l = (t ? t.appContext : e.appContext) || Fp, a = {
    uid: qp++,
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
    scope: new _u(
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
    propsOptions: vc(o, l),
    emitsOptions: Cc(o, l),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Be,
    // inheritAttrs
    inheritAttrs: o.inheritAttrs,
    // state
    ctx: Be,
    data: Be,
    props: Be,
    attrs: Be,
    slots: Be,
    refs: Be,
    setupState: Be,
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
  return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = Sp.bind(null, a), e.ce && e.ce(a), a;
}
let yt = null;
const it = () => yt || ft;
let da, qr;
{
  const e = Aa(), t = (n, o) => {
    let l;
    return (l = e[n]) || (l = e[n] = []), l.push(o), (a) => {
      l.length > 1 ? l.forEach((r) => r(a)) : l[0](a);
    };
  };
  da = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => yt = n
  ), qr = t(
    "__VUE_SSR_SETTERS__",
    (n) => hl = n
  );
}
const El = (e) => {
  const t = yt;
  return da(e), e.scope.on(), () => {
    e.scope.off(), da(t);
  };
}, is = () => {
  yt && yt.scope.off(), da(null);
};
function Ec(e) {
  return e.vnode.shapeFlag & 4;
}
let hl = !1;
function Dp(e, t = !1, n = !1) {
  t && qr(t);
  const { props: o, children: l } = e.vnode, a = Ec(e);
  dp(e, o, a, t), mp(e, l, n || t);
  const r = a ? Lp(e, t) : void 0;
  return t && qr(!1), r;
}
function Lp(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, tp);
  const { setup: o } = n;
  if (o) {
    mn();
    const l = e.setupContext = o.length > 1 ? Ac(e) : null, a = El(e), r = xl(
      o,
      e,
      0,
      [
        e.props,
        l
      ]
    ), i = vu(r);
    if (hn(), a(), (i || e.sp) && !xo(e) && ec(e), i) {
      if (r.then(is, is), t)
        return r.then((s) => {
          ss(e, s);
        }).catch((s) => {
          Ra(s, e, 0);
        });
      e.asyncDep = r;
    } else
      ss(e, r);
  } else
    Oc(e);
}
function ss(e, t, n) {
  Ae(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Ue(t) && (e.setupState = Nu(t)), Oc(e);
}
function Oc(e, t, n) {
  const o = e.type;
  e.render || (e.render = o.render || on);
  {
    const l = El(e);
    mn();
    try {
      lp(e);
    } finally {
      hn(), l();
    }
  }
}
const Vp = {
  get(e, t) {
    return gt(e, "get", ""), e[t];
  }
};
function Ac(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Vp),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Na(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Nu(Ar(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in il)
        return il[n](e);
    },
    has(t, n) {
      return n in t || n in il;
    }
  })) : e.proxy;
}
function Bp(e, t = !0) {
  return Ae(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Np(e) {
  return Ae(e) && "__vccOpts" in e;
}
const P = (e, t) => qf(e, t, hl);
function pt(e, t, n) {
  try {
    ca(-1);
    const o = arguments.length;
    return o === 2 ? Ue(t) && !_e(t) ? ml(t) ? V(e, null, [t]) : V(e, t) : V(e, null, t) : (o > 3 ? n = Array.prototype.slice.call(arguments, 2) : o === 3 && ml(n) && (n = [n]), V(e, t, n));
  } finally {
    ca(1);
  }
}
function yi(e, t, n, o) {
  const l = n[o];
  if (l && jp(l, e))
    return l;
  const a = t();
  return a.memo = e.slice(), a.cacheIndex = o, n[o] = a;
}
function jp(e, t) {
  const n = e.memo;
  if (n.length != t.length)
    return !1;
  for (let o = 0; o < n.length; o++)
    if (xt(n[o], t[o]))
      return !1;
  return Oo > 0 && Et && Et.push(e), !0;
}
const Up = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Mr;
const us = typeof window < "u" && window.trustedTypes;
if (us)
  try {
    Mr = /* @__PURE__ */ us.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Pc = Mr ? (e) => Mr.createHTML(e) : (e) => e, Hp = "http://www.w3.org/2000/svg", Kp = "http://www.w3.org/1998/Math/MathML", un = typeof document < "u" ? document : null, cs = un && /* @__PURE__ */ un.createElement("template"), zp = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, o) => {
    const l = t === "svg" ? un.createElementNS(Hp, e) : t === "mathml" ? un.createElementNS(Kp, e) : n ? un.createElement(e, { is: n }) : un.createElement(e);
    return e === "select" && o && o.multiple != null && l.setAttribute("multiple", o.multiple), l;
  },
  createText: (e) => un.createTextNode(e),
  createComment: (e) => un.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => un.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, o, l, a) {
    const r = n ? n.previousSibling : t.lastChild;
    if (l && (l === a || l.nextSibling))
      for (; t.insertBefore(l.cloneNode(!0), n), !(l === a || !(l = l.nextSibling)); )
        ;
    else {
      cs.innerHTML = Pc(
        o === "svg" ? `<svg>${e}</svg>` : o === "mathml" ? `<math>${e}</math>` : e
      );
      const i = cs.content;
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
      r ? r.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, xn = "transition", Yo = "animation", Ao = Symbol("_vtc"), Tc = {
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
}, Wp = /* @__PURE__ */ at(
  {},
  Hf,
  Tc
), Yn = (e, t = []) => {
  _e(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, ds = (e) => e ? _e(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function Gp(e) {
  const t = {};
  for (const H in e)
    H in Tc || (t[H] = e[H]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: o,
    duration: l,
    enterFromClass: a = `${n}-enter-from`,
    enterActiveClass: r = `${n}-enter-active`,
    enterToClass: i = `${n}-enter-to`,
    appearFromClass: s = a,
    appearActiveClass: c = r,
    appearToClass: u = i,
    leaveFromClass: d = `${n}-leave-from`,
    leaveActiveClass: p = `${n}-leave-active`,
    leaveToClass: f = `${n}-leave-to`
  } = e, v = Yp(l), h = v && v[0], y = v && v[1], {
    onBeforeEnter: w,
    onEnter: C,
    onEnterCancelled: g,
    onLeave: _,
    onLeaveCancelled: F,
    onBeforeAppear: M = w,
    onAppear: N = C,
    onAppearCancelled: j = g
  } = t, S = (H, re, oe, L) => {
    H._enterCancelled = L, kn(H, re ? u : i), kn(H, re ? c : r), oe && oe();
  }, D = (H, re) => {
    H._isLeaving = !1, kn(H, d), kn(H, f), kn(H, p), re && re();
  }, J = (H) => (re, oe) => {
    const L = H ? N : C, T = () => S(re, H, oe);
    Yn(L, [re, T]), fs(() => {
      kn(re, H ? s : a), en(re, H ? u : i), ds(L) || ps(re, o, h, T);
    });
  };
  return at(t, {
    onBeforeEnter(H) {
      Yn(w, [H]), en(H, a), en(H, r);
    },
    onBeforeAppear(H) {
      Yn(M, [H]), en(H, s), en(H, c);
    },
    onEnter: J(!1),
    onAppear: J(!0),
    onLeave(H, re) {
      H._isLeaving = !0;
      const oe = () => D(H, re);
      en(H, d), H._enterCancelled ? (en(H, p), Dr(H)) : (Dr(H), en(H, p)), fs(() => {
        H._isLeaving && (kn(H, d), en(H, f), ds(_) || ps(H, o, y, oe));
      }), Yn(_, [H, oe]);
    },
    onEnterCancelled(H) {
      S(H, !1, void 0, !0), Yn(g, [H]);
    },
    onAppearCancelled(H) {
      S(H, !0, void 0, !0), Yn(j, [H]);
    },
    onLeaveCancelled(H) {
      D(H), Yn(F, [H]);
    }
  });
}
function Yp(e) {
  if (e == null)
    return null;
  if (Ue(e))
    return [or(e.enter), or(e.leave)];
  {
    const t = or(e);
    return [t, t];
  }
}
function or(e) {
  return ef(e);
}
function en(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[Ao] || (e[Ao] = /* @__PURE__ */ new Set())).add(t);
}
function kn(e, t) {
  t.split(/\s+/).forEach((o) => o && e.classList.remove(o));
  const n = e[Ao];
  n && (n.delete(t), n.size || (e[Ao] = void 0));
}
function fs(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let Jp = 0;
function ps(e, t, n, o) {
  const l = e._endId = ++Jp, a = () => {
    l === e._endId && o();
  };
  if (n != null)
    return setTimeout(a, n);
  const { type: r, timeout: i, propCount: s } = $c(e, t);
  if (!r)
    return o();
  const c = r + "end";
  let u = 0;
  const d = () => {
    e.removeEventListener(c, p), a();
  }, p = (f) => {
    f.target === e && ++u >= s && d();
  };
  setTimeout(() => {
    u < s && d();
  }, i + 1), e.addEventListener(c, p);
}
function $c(e, t) {
  const n = window.getComputedStyle(e), o = (v) => (n[v] || "").split(", "), l = o(`${xn}Delay`), a = o(`${xn}Duration`), r = vs(l, a), i = o(`${Yo}Delay`), s = o(`${Yo}Duration`), c = vs(i, s);
  let u = null, d = 0, p = 0;
  t === xn ? r > 0 && (u = xn, d = r, p = a.length) : t === Yo ? c > 0 && (u = Yo, d = c, p = s.length) : (d = Math.max(r, c), u = d > 0 ? r > c ? xn : Yo : null, p = u ? u === xn ? a.length : s.length : 0);
  const f = u === xn && /\b(?:transform|all)(?:,|$)/.test(
    o(`${xn}Property`).toString()
  );
  return {
    type: u,
    timeout: d,
    propCount: p,
    hasTransform: f
  };
}
function vs(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, o) => ms(n) + ms(e[o])));
}
function ms(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Dr(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Xp(e, t, n) {
  const o = e[Ao];
  o && (t = (t ? [t, ...o] : [...o]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const fa = Symbol("_vod"), Ic = Symbol("_vsh"), Dt = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[fa] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Jo(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: o }) {
    !t != !n && (o ? t ? (o.beforeEnter(e), Jo(e, !0), o.enter(e)) : o.leave(e, () => {
      Jo(e, !1);
    }) : Jo(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Jo(e, t);
  }
};
function Jo(e, t) {
  e.style.display = t ? e[fa] : "none", e[Ic] = !t;
}
const Zp = Symbol(""), Qp = /(?:^|;)\s*display\s*:/;
function ev(e, t, n) {
  const o = e.style, l = et(n);
  let a = !1;
  if (n && !l) {
    if (t)
      if (et(t))
        for (const r of t.split(";")) {
          const i = r.slice(0, r.indexOf(":")).trim();
          n[i] == null && Yl(o, i, "");
        }
      else
        for (const r in t)
          n[r] == null && Yl(o, r, "");
    for (const r in n)
      r === "display" && (a = !0), Yl(o, r, n[r]);
  } else if (l) {
    if (t !== n) {
      const r = o[Zp];
      r && (n += ";" + r), o.cssText = n, a = Qp.test(n);
    }
  } else t && e.removeAttribute("style");
  fa in e && (e[fa] = a ? o.display : "", e[Ic] && (o.display = "none"));
}
const hs = /\s*!important$/;
function Yl(e, t, n) {
  if (_e(n))
    n.forEach((o) => Yl(e, t, o));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const o = tv(e, t);
    hs.test(n) ? e.setProperty(
      bn(o),
      n.replace(hs, ""),
      "important"
    ) : e[o] = n;
  }
}
const gs = ["Webkit", "Moz", "ms"], lr = {};
function tv(e, t) {
  const n = lr[t];
  if (n)
    return n;
  let o = Ot(t);
  if (o !== "filter" && o in e)
    return lr[t] = o;
  o = Oa(o);
  for (let l = 0; l < gs.length; l++) {
    const a = gs[l] + o;
    if (a in e)
      return lr[t] = a;
  }
  return t;
}
const ys = "http://www.w3.org/1999/xlink";
function bs(e, t, n, o, l, a = rf(t)) {
  o && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ys, t.slice(6, t.length)) : e.setAttributeNS(ys, t, n) : n == null || a && !yu(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    a ? "" : Yt(n) ? String(n) : n
  );
}
function ws(e, t, n, o, l) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Pc(n) : n);
    return;
  }
  const a = e.tagName;
  if (t === "value" && a !== "PROGRESS" && // custom elements may use _value internally
  !a.includes("-")) {
    const i = a === "OPTION" ? e.getAttribute("value") || "" : e.value, s = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (i !== s || !("_value" in e)) && (e.value = s), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let r = !1;
  if (n === "" || n == null) {
    const i = typeof e[t];
    i === "boolean" ? n = yu(n) : n == null && i === "string" ? (n = "", r = !0) : i === "number" && (n = 0, r = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  r && e.removeAttribute(l || t);
}
function fn(e, t, n, o) {
  e.addEventListener(t, n, o);
}
function nv(e, t, n, o) {
  e.removeEventListener(t, n, o);
}
const _s = Symbol("_vei");
function ov(e, t, n, o, l = null) {
  const a = e[_s] || (e[_s] = {}), r = a[t];
  if (o && r)
    r.value = o;
  else {
    const [i, s] = lv(t);
    if (o) {
      const c = a[t] = iv(
        o,
        l
      );
      fn(e, i, c, s);
    } else r && (nv(e, i, r, s), a[t] = void 0);
  }
}
const Cs = /(?:Once|Passive|Capture)$/;
function lv(e) {
  let t;
  if (Cs.test(e)) {
    t = {};
    let o;
    for (; o = e.match(Cs); )
      e = e.slice(0, e.length - o[0].length), t[o[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : bn(e.slice(2)), t];
}
let ar = 0;
const av = /* @__PURE__ */ Promise.resolve(), rv = () => ar || (av.then(() => ar = 0), ar = Date.now());
function iv(e, t) {
  const n = (o) => {
    if (!o._vts)
      o._vts = Date.now();
    else if (o._vts <= n.attached)
      return;
    Jt(
      sv(o, n.value),
      t,
      5,
      [o]
    );
  };
  return n.value = e, n.attached = rv(), n;
}
function sv(e, t) {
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
const xs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, uv = (e, t, n, o, l, a) => {
  const r = l === "svg";
  t === "class" ? Xp(e, o, r) : t === "style" ? ev(e, n, o) : ka(t) ? ti(t) || ov(e, t, n, o, a) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : cv(e, t, o, r)) ? (ws(e, t, o), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && bs(e, t, o, r, a, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !et(o)) ? ws(e, Ot(t), o, a, t) : (t === "true-value" ? e._trueValue = o : t === "false-value" && (e._falseValue = o), bs(e, t, o, r));
};
function cv(e, t, n, o) {
  if (o)
    return !!(t === "innerHTML" || t === "textContent" || t in e && xs(t) && Ae(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const l = e.tagName;
    if (l === "IMG" || l === "VIDEO" || l === "CANVAS" || l === "SOURCE")
      return !1;
  }
  return xs(t) && et(n) ? !1 : t in e;
}
const Rc = /* @__PURE__ */ new WeakMap(), Fc = /* @__PURE__ */ new WeakMap(), pa = Symbol("_moveCb"), Ss = Symbol("_enterCb"), dv = (e) => (delete e.props.mode, e), fv = /* @__PURE__ */ dv({
  name: "TransitionGroup",
  props: /* @__PURE__ */ at({}, Wp, {
    tag: String,
    moveClass: String
  }),
  setup(e, { slots: t }) {
    const n = it(), o = Uf();
    let l, a;
    return Mn(() => {
      if (!l.length)
        return;
      const r = e.moveClass || `${e.name || "v"}-move`;
      if (!gv(
        l[0].el,
        n.vnode.el,
        r
      )) {
        l = [];
        return;
      }
      l.forEach(vv), l.forEach(mv);
      const i = l.filter(hv);
      Dr(n.vnode.el), i.forEach((s) => {
        const c = s.el, u = c.style;
        en(c, r), u.transform = u.webkitTransform = u.transitionDuration = "";
        const d = c[pa] = (p) => {
          p && p.target !== c || (!p || p.propertyName.endsWith("transform")) && (c.removeEventListener("transitionend", d), c[pa] = null, kn(c, r));
        };
        c.addEventListener("transitionend", d);
      }), l = [];
    }), () => {
      const r = Fe(e), i = Gp(r);
      let s = r.tag || pe;
      if (l = [], a)
        for (let c = 0; c < a.length; c++) {
          const u = a[c];
          u.el && u.el instanceof Element && (l.push(u), pl(
            u,
            Tr(
              u,
              i,
              o,
              n
            )
          ), Rc.set(
            u,
            u.el.getBoundingClientRect()
          ));
        }
      a = t.default ? Qu(t.default()) : [];
      for (let c = 0; c < a.length; c++) {
        const u = a[c];
        u.key != null && pl(
          u,
          Tr(u, i, o, n)
        );
      }
      return V(s, null, a);
    };
  }
}), pv = fv;
function vv(e) {
  const t = e.el;
  t[pa] && t[pa](), t[Ss] && t[Ss]();
}
function mv(e) {
  Fc.set(e, e.el.getBoundingClientRect());
}
function hv(e) {
  const t = Rc.get(e), n = Fc.get(e), o = t.left - n.left, l = t.top - n.top;
  if (o || l) {
    const a = e.el.style;
    return a.transform = a.webkitTransform = `translate(${o}px,${l}px)`, a.transitionDuration = "0s", e;
  }
}
function gv(e, t, n) {
  const o = e.cloneNode(), l = e[Ao];
  l && l.forEach((i) => {
    i.split(/\s+/).forEach((s) => s && o.classList.remove(s));
  }), n.split(/\s+/).forEach((i) => i && o.classList.add(i)), o.style.display = "none";
  const a = t.nodeType === 1 ? t : t.parentNode;
  a.appendChild(o);
  const { hasTransform: r } = $c(o);
  return a.removeChild(o), r;
}
const Ln = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return _e(t) ? (n) => Kl(t, n) : t;
};
function yv(e) {
  e.target.composing = !0;
}
function ks(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Vt = Symbol("_assign"), gl = {
  created(e, { modifiers: { lazy: t, trim: n, number: o } }, l) {
    e[Vt] = Ln(l);
    const a = o || l.props && l.props.type === "number";
    fn(e, t ? "change" : "input", (r) => {
      if (r.target.composing) return;
      let i = e.value;
      n && (i = i.trim()), a && (i = na(i)), e[Vt](i);
    }), n && fn(e, "change", () => {
      e.value = e.value.trim();
    }), t || (fn(e, "compositionstart", yv), fn(e, "compositionend", ks), fn(e, "change", ks));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: o, trim: l, number: a } }, r) {
    if (e[Vt] = Ln(r), e.composing) return;
    const i = (a || e.type === "number") && !/^0\d/.test(e.value) ? na(e.value) : e.value, s = t ?? "";
    i !== s && (document.activeElement === e && e.type !== "range" && (o && t === n || l && e.value.trim() === s) || (e.value = s));
  }
}, bv = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Vt] = Ln(n), fn(e, "change", () => {
      const o = e._modelValue, l = Po(e), a = e.checked, r = e[Vt];
      if (_e(o)) {
        const i = li(o, l), s = i !== -1;
        if (a && !s)
          r(o.concat(l));
        else if (!a && s) {
          const c = [...o];
          c.splice(i, 1), r(c);
        }
      } else if (qo(o)) {
        const i = new Set(o);
        a ? i.add(l) : i.delete(l), r(i);
      } else
        r(qc(e, a));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Es,
  beforeUpdate(e, t, n) {
    e[Vt] = Ln(n), Es(e, t, n);
  }
};
function Es(e, { value: t, oldValue: n }, o) {
  e._modelValue = t;
  let l;
  if (_e(t))
    l = li(t, o.props.value) > -1;
  else if (qo(t))
    l = t.has(o.props.value);
  else {
    if (t === n) return;
    l = lo(t, qc(e, !0));
  }
  e.checked !== l && (e.checked = l);
}
const wv = {
  created(e, { value: t }, n) {
    e.checked = lo(t, n.props.value), e[Vt] = Ln(n), fn(e, "change", () => {
      e[Vt](Po(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, o) {
    e[Vt] = Ln(o), t !== n && (e.checked = lo(t, o.props.value));
  }
}, ul = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, o) {
    const l = qo(t);
    fn(e, "change", () => {
      const a = Array.prototype.filter.call(e.options, (r) => r.selected).map(
        (r) => n ? na(Po(r)) : Po(r)
      );
      e[Vt](
        e.multiple ? l ? new Set(a) : a : a[0]
      ), e._assigning = !0, We(() => {
        e._assigning = !1;
      });
    }), e[Vt] = Ln(o);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Os(e, t);
  },
  beforeUpdate(e, t, n) {
    e[Vt] = Ln(n);
  },
  updated(e, { value: t }) {
    e._assigning || Os(e, t);
  }
};
function Os(e, t) {
  const n = e.multiple, o = _e(t);
  if (!(n && !o && !qo(t))) {
    for (let l = 0, a = e.options.length; l < a; l++) {
      const r = e.options[l], i = Po(r);
      if (n)
        if (o) {
          const s = typeof i;
          s === "string" || s === "number" ? r.selected = t.some((c) => String(c) === String(i)) : r.selected = li(t, i) > -1;
        } else
          r.selected = t.has(i);
      else if (lo(Po(r), t)) {
        e.selectedIndex !== l && (e.selectedIndex = l);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Po(e) {
  return "_value" in e ? e._value : e.value;
}
function qc(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const _v = {
  created(e, t, n) {
    Rl(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    Rl(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, o) {
    Rl(e, t, n, o, "beforeUpdate");
  },
  updated(e, t, n, o) {
    Rl(e, t, n, o, "updated");
  }
};
function Cv(e, t) {
  switch (e) {
    case "SELECT":
      return ul;
    case "TEXTAREA":
      return gl;
    default:
      switch (t) {
        case "checkbox":
          return bv;
        case "radio":
          return wv;
        default:
          return gl;
      }
  }
}
function Rl(e, t, n, o, l) {
  const r = Cv(
    e.tagName,
    n.props && n.props.type
  )[l];
  r && r(e, t, n, o);
}
const xv = ["ctrl", "shift", "alt", "meta"], Sv = {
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
  exact: (e, t) => xv.some((n) => e[`${n}Key`] && !t.includes(n))
}, Xe = (e, t) => {
  const n = e._withMods || (e._withMods = {}), o = t.join(".");
  return n[o] || (n[o] = ((l, ...a) => {
    for (let r = 0; r < t.length; r++) {
      const i = Sv[t[r]];
      if (i && i(l, t)) return;
    }
    return e(l, ...a);
  }));
}, kv = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, ct = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), o = t.join(".");
  return n[o] || (n[o] = ((l) => {
    if (!("key" in l))
      return;
    const a = bn(l.key);
    if (t.some(
      (r) => r === a || kv[r] === a
    ))
      return e(l);
  }));
}, Ev = /* @__PURE__ */ at({ patchProp: uv }, zp);
let As;
function Ov() {
  return As || (As = gp(Ev));
}
const Av = ((...e) => {
  const t = Ov().createApp(...e), { mount: n } = t;
  return t.mount = (o) => {
    const l = Tv(o);
    if (!l) return;
    const a = t._component;
    !Ae(a) && !a.render && !a.template && (a.template = l.innerHTML), l.nodeType === 1 && (l.textContent = "");
    const r = n(l, !1, Pv(l));
    return l instanceof Element && (l.removeAttribute("v-cloak"), l.setAttribute("data-v-app", "")), r;
  }, t;
});
function Pv(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Tv(e) {
  return et(e) ? document.querySelector(e) : e;
}
function Lr(e) {
  return typeof e == "string" ? `'${e}'` : new Iv().serialize(e);
}
const $v = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz", Fl = /* @__PURE__ */ (function() {
  const e = /* @__PURE__ */ new Uint8Array(128);
  for (let t = 0; t < 69; t++) e[$v.charCodeAt(t)] = t + 1;
  for (let t = 65; t <= 90; t++) e[t] = e[t + 32];
  return e;
})();
function rr(e, t) {
  if (e === t) return 0;
  const n = Math.min(e.length, t.length);
  let o = 0;
  for (let l = 0; l < n; l++) {
    const a = e.charCodeAt(l), r = t.charCodeAt(l);
    if (a === r) continue;
    const i = a < 128 && Fl[a] ? Fl[a] : a + 128, s = r < 128 && Fl[r] ? Fl[r] : r + 128;
    if (i !== s) return i < s ? -1 : 1;
    o === 0 && (o = a > r ? -1 : 1);
  }
  return e.length !== t.length ? e.length < t.length ? -1 : 1 : o;
}
const Iv = /* @__PURE__ */ (function() {
  var t;
  class e {
    constructor() {
      Ui(this, t, /* @__PURE__ */ new Map());
    }
    compare(o, l) {
      const a = typeof o, r = typeof l;
      return a === "string" && r === "string" ? rr(o, l) : a === "number" && r === "number" ? o - l : rr(this.serialize(o, !0), this.serialize(l, !0));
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
      const a = o.constructor, r = a === Object || a === void 0 ? "" : a.name;
      if (r !== "" && globalThis[r] === a) return this.serializeBuiltInType(r, o);
      if ("toJSON" in o && typeof o.toJSON == "function") {
        const c = o.toJSON();
        return r + (c !== null && typeof c == "object" ? this.$object(c) : `(${this.serialize(c)})`);
      }
      const i = Object.keys(o).sort(rr);
      let s = `${r}{`;
      for (let c = 0; c < i.length; c++) {
        const u = i[c];
        s += `${u}:${this.serialize(o[u])}`, c < i.length - 1 && (s += ",");
      }
      return s + "}";
    }
    serializeBuiltInType(o, l) {
      const a = this["$" + o];
      if (a) return a.call(this, l);
      if (typeof l.entries == "function") return this.serializeObjectEntries(o, l.entries());
      throw new Error(`Cannot serialize ${o}`);
    }
    serializeObjectEntries(o, l) {
      const a = Array.from(l).sort((i, s) => this.compare(i[0], s[0]));
      let r = `${o}{`;
      for (let i = 0; i < a.length; i++) {
        const [s, c] = a[i];
        r += `${this.serialize(s, !0)}:${this.serialize(c)}`, i < a.length - 1 && (r += ",");
      }
      return r + "}";
    }
    $object(o) {
      let l = Wo(this, t).get(o);
      return l === void 0 && (Wo(this, t).set(o, `#${Wo(this, t).size}`), l = this.serializeObject(o), Wo(this, t).set(o, l)), l;
    }
    $function(o) {
      const l = Function.prototype.toString.call(o);
      return l.slice(-15) === "[native code] }" ? `${o.name || ""}()[native]` : `${o.name}(${o.length})${l.replace(/\s*\n\s*/g, "")}`;
    }
    $Array(o) {
      let l = "[";
      for (let a = 0; a < o.length; a++)
        l += this.serialize(o[a]), a < o.length - 1 && (l += ",");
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
      return `Set${this.$Array(Array.from(o).sort((l, a) => this.compare(l, a)))}`;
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
function $n(e, t) {
  return e === t || Lr(e) === Lr(t);
}
function Rv(e, t, n) {
  const o = e.findIndex((i) => $n(i, t)), l = e.findIndex((i) => $n(i, n));
  if (o === -1 || l === -1) return [];
  const [a, r] = [o, l].sort((i, s) => i - s);
  return e.slice(a, r + 1);
}
function ir(e, t = Number.NEGATIVE_INFINITY, n = Number.POSITIVE_INFINITY) {
  return Math.min(n, Math.max(t, e));
}
const Fv = "2.13.1";
function qv(e, t) {
  return t ?? (typeof e == "string" ? `${e}Context` : e.join("/"));
}
function Mv(e, t) {
  return [(l) => {
    const a = pn(t, l);
    if (a || a === null) return a;
    throw new Error(`Injection \`${t.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
  }, (l) => (Sl(t, l), l)];
}
function Dv(e, t, n) {
  const o = Symbol.for(`reka-ui@${e}:${qv(t, n)}`);
  return Mv(t, o);
}
function ot(e, t) {
  return Dv(Fv, e, t);
}
function bi(e) {
  return typeof e == "string" && !e.includes("-");
}
function Un(e, t, n) {
  return !n && t !== "template" && bi(t) ? e || void 0 : e;
}
const Lv = [
  "button",
  "input",
  "select",
  "textarea",
  "fieldset",
  "option",
  "optgroup"
];
function Mc(e, t) {
  const n = t.disabled;
  return n != null && n !== !1 && t["aria-disabled"] === void 0 && t.ariaDisabled === void 0 && bi(e) && e !== "template" && !Lv.includes(e) ? "true" : void 0;
}
function Ye() {
  let e = document.activeElement;
  if (e == null) return null;
  for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null; ) e = e.shadowRoot.activeElement;
  return e;
}
function wi(e, t, n) {
  const o = n.originalEvent.target, l = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && o.addEventListener(e, t, { once: !0 }), o.dispatchEvent(l);
}
function Vv(e) {
  var n;
  if (typeof window > "u" || typeof e != "object" || e === null) return !1;
  const t = ((n = e.ownerDocument) == null ? void 0 : n.defaultView) ?? window;
  return e instanceof HTMLElement || e instanceof t.HTMLElement;
}
function oo(e) {
  return e == null;
}
function Pn(e, t) {
  return oo(e) ? !1 : Array.isArray(e) ? e.some((n) => $n(n, t)) : $n(e, t);
}
function uo(e, t) {
  return Mo() ? (Do(e, t), !0) : !1;
}
// @__NO_SIDE_EFFECTS__
function Jl() {
  const e = /* @__PURE__ */ new Set(), t = (a) => {
    e.delete(a);
  };
  return {
    on: (a) => {
      e.add(a);
      const r = () => t(a);
      return uo(r), { off: r };
    },
    off: t,
    trigger: (...a) => Promise.all(Array.from(e).map((r) => r(...a))),
    clear: () => {
      e.clear();
    }
  };
}
// @__NO_SIDE_EFFECTS__
function Bv(e) {
  let t = !1, n;
  const o = Cu(!0);
  return ((...l) => (t || (n = o.run(() => e(...l)), t = !0), n));
}
const rt = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const Nv = (e) => typeof e < "u", jv = (e) => e != null, Uv = Object.prototype.toString, Hv = (e) => Uv.call(e) === "[object Object]", Kv = () => {
}, Ps = /* @__PURE__ */ zv();
function zv() {
  var e, t, n;
  return rt && !!(!((e = window) === null || e === void 0 || (e = e.navigator) === null || e === void 0) && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) === null || t === void 0 || (t = t.navigator) === null || t === void 0 ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test((n = window) === null || n === void 0 ? void 0 : n.navigator.userAgent));
}
function Xl(e) {
  return Array.isArray(e) ? e : [e];
}
function Wv(e) {
  return it();
}
// @__NO_SIDE_EFFECTS__
function Gv(e) {
  if (!rt) return e;
  let t = 0, n, o;
  const l = () => {
    t -= 1, o && t <= 0 && (o.stop(), n = void 0, o = void 0);
  };
  return ((...a) => (t += 1, o || (o = Cu(!0), n = o.run(() => e(...a))), uo(l), n));
}
function Dc(e, t = 1e4) {
  return ju((n, o) => {
    let l = Je(e), a;
    const r = () => setTimeout(() => {
      l = Je(e), o();
    }, Je(t));
    return uo(() => {
      clearTimeout(a);
    }), {
      get() {
        return n(), l;
      },
      set(i) {
        l = i, o(), clearTimeout(a), a = r();
      }
    };
  });
}
function Yv(e, t) {
  Wv() && $t(e, t);
}
function Jv(e, t, n = {}) {
  const { immediate: o = !0, immediateCallback: l = !1 } = n, a = ut(!1);
  let r;
  function i() {
    r && (clearTimeout(r), r = void 0);
  }
  function s() {
    a.value = !1, i();
  }
  function c(...u) {
    l && e(), i(), a.value = !0, r = setTimeout(() => {
      a.value = !1, r = void 0, e(...u);
    }, Je(t));
  }
  return o && (a.value = !0, rt && c()), uo(s), {
    isPending: En(a),
    start: c,
    stop: s
  };
}
function Xv(e = 1e3, t = {}) {
  const { controls: n = !1, callback: o } = t, l = Jv(o ?? Kv, e, t), a = P(() => !l.isPending.value);
  return n ? {
    ready: a,
    ...l
  } : a;
}
function Zv(e, t, n) {
  return fe(e, t, {
    ...n,
    immediate: !0
  });
}
const Lo = rt ? window : void 0;
function Bt(e) {
  var t;
  const n = Je(e);
  return (t = n == null ? void 0 : n.$el) !== null && t !== void 0 ? t : n;
}
function ao(...e) {
  const t = (o, l, a, r) => (o.addEventListener(l, a, r), () => o.removeEventListener(l, a, r)), n = P(() => {
    const o = Xl(Je(e[0])).filter((l) => l != null);
    return o.every((l) => typeof l != "string") ? o : void 0;
  });
  return Zv(() => {
    var o, l;
    return [
      (o = (l = n.value) === null || l === void 0 ? void 0 : l.map((a) => Bt(a))) !== null && o !== void 0 ? o : [Lo].filter((a) => a != null),
      Xl(Je(n.value ? e[1] : e[0])),
      Xl(m(n.value ? e[2] : e[1])),
      Je(n.value ? e[3] : e[2])
    ];
  }, ([o, l, a, r], i, s) => {
    if (!(o != null && o.length) || !(l != null && l.length) || !(a != null && a.length)) return;
    const c = Hv(r) ? { ...r } : r, u = o.flatMap((d) => l.flatMap((p) => a.map((f) => t(d, p, f, c))));
    s(() => {
      u.forEach((d) => d());
    });
  }, { flush: "post" });
}
// @__NO_SIDE_EFFECTS__
function Lc() {
  const e = ut(!1), t = it();
  return t && ze(() => {
    e.value = !0;
  }, t), e;
}
// @__NO_SIDE_EFFECTS__
function Vc(e) {
  const t = /* @__PURE__ */ Lc();
  return P(() => (t.value, !!e()));
}
function Qv(e, t, n = {}) {
  const { window: o = Lo, ...l } = n;
  let a;
  const r = /* @__PURE__ */ Vc(() => o && "MutationObserver" in o), i = () => {
    a && (a.disconnect(), a = void 0);
  }, s = fe(P(() => {
    const d = Xl(Je(e)).map(Bt).filter(jv);
    return new Set(d);
  }), (d) => {
    i(), r.value && d.size && (a = new MutationObserver(t), d.forEach((p) => a.observe(p, l)));
  }, {
    immediate: !0,
    flush: "post"
  }), c = () => a == null ? void 0 : a.takeRecords(), u = () => {
    s(), i();
  };
  return uo(u), {
    isSupported: r,
    stop: u,
    takeRecords: c
  };
}
function em(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function Bc(...e) {
  let t, n, o = {};
  e.length === 3 ? (t = e[0], n = e[1], o = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], o = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const { target: l = Lo, eventName: a = "keydown", passive: r = !1, dedupe: i = !1 } = o, s = em(t);
  return ao(l, a, (u) => {
    u.repeat && Je(i) || s(u) && n(u);
  }, r);
}
function tm(e, t = {}) {
  const { immediate: n = !0, fpsLimit: o = null, window: l = Lo, once: a = !1 } = t, r = ut(!1), i = P(() => {
    const f = Je(o);
    return f ? 1e3 / f : null;
  });
  let s = 0, c = null;
  function u(f) {
    if (!r.value || !l) return;
    s || (s = f);
    const v = f - s;
    if (i.value && v < i.value) {
      c = l.requestAnimationFrame(u);
      return;
    }
    if (s = f, e({
      delta: v,
      timestamp: f
    }), a) {
      r.value = !1, c = null;
      return;
    }
    c = l.requestAnimationFrame(u);
  }
  function d() {
    !r.value && l && (r.value = !0, s = 0, c = l.requestAnimationFrame(u));
  }
  function p() {
    r.value = !1, c != null && l && (l.cancelAnimationFrame(c), c = null);
  }
  return n && d(), uo(p), {
    isActive: En(r),
    pause: p,
    resume: d
  };
}
function nm(e) {
  return JSON.parse(JSON.stringify(e));
}
function om(e, t, n = {}) {
  const { window: o = Lo, ...l } = n;
  let a;
  const r = /* @__PURE__ */ Vc(() => o && "ResizeObserver" in o), i = () => {
    a && (a.disconnect(), a = void 0);
  }, s = fe(P(() => {
    const u = Je(e);
    return Array.isArray(u) ? u.map((d) => Bt(d)) : [Bt(u)];
  }), (u) => {
    if (i(), r.value && o) {
      a = new ResizeObserver(t);
      for (const d of u) d && a.observe(d, l);
    }
  }, {
    immediate: !0,
    flush: "post"
  }), c = () => {
    i(), s();
  };
  return uo(c), {
    isSupported: r,
    stop: c
  };
}
// @__NO_SIDE_EFFECTS__
function ln(e, t, n, o = {}) {
  var l, a;
  const { clone: r = !1, passive: i = !1, eventName: s, deep: c = !1, defaultValue: u, shouldEmit: d } = o, p = it(), f = n || (p == null ? void 0 : p.emit) || (p == null || (l = p.$emit) === null || l === void 0 ? void 0 : l.bind(p)) || (p == null || (a = p.proxy) === null || a === void 0 || (a = a.$emit) === null || a === void 0 ? void 0 : a.bind(p == null ? void 0 : p.proxy));
  let v = s;
  t || (t = "modelValue"), v = v || `update:${t.toString()}`;
  const h = (C) => r ? typeof r == "function" ? r(C) : nm(C) : C, y = () => Nv(e[t]) ? h(e[t]) : u, w = (C) => {
    d ? d(C) && f(v, C) : f(v, C);
  };
  if (i) {
    const C = R(y());
    let g = !1;
    return fe(() => e[t], (_) => {
      g || (g = !0, C.value = h(_), We(() => g = !1));
    }), fe(C, (_) => {
      !g && (_ !== e[t] || c) && w(_);
    }, { deep: c }), C;
  } else return P({
    get() {
      return y();
    },
    set(C) {
      w(C);
    }
  });
}
function _i(e) {
  return e ? e.flatMap((t) => t.type === pe ? _i(t.children) : [t]) : [];
}
const lm = /* @__PURE__ */ Object.freeze({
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
}), am = /\{(\w+)\}/g;
function rm(e, t, n = {}) {
  return typeof t == "function" ? t(n) : t.replace(am, (o, l) => l in n ? String(n[l]) : o);
}
const im = (e, ...t) => rm(e, lm[e], t[0]), [Vo, W_] = /* @__PURE__ */ ot("ConfigProvider"), va = /* @__PURE__ */ new WeakMap();
function Nc(e, t) {
  let n = va.get(e);
  n || (n = {
    owners: /* @__PURE__ */ new Set(),
    original: e.body.style.pointerEvents
  }, va.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function jc(e, t) {
  const n = va.get(e);
  n != null && n.owners.delete(t) && n.owners.size === 0 && (va.delete(e), e.body.style.pointerEvents = n.original);
}
const Ts = Symbol("useBodyScrollLock"), sm = /* @__PURE__ */ Gv(() => {
  const e = R(/* @__PURE__ */ new Map()), t = R();
  let n, o, l = 0;
  const a = P(() => {
    for (const u of e.value.values()) if (u) return !0;
    return !1;
  }), r = Vo({ scrollBody: R(!0) });
  let i = null;
  const s = () => {
    if (n && (document.body.style.paddingRight = n.paddingRight, document.body.style.marginRight = n.marginRight, n = void 0), jc(document, Ts), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", o !== void 0) {
      const { style: u } = document.documentElement;
      u.removeProperty("overflow");
      for (const { property: d, value: p, priority: f } of o) u.setProperty(d, p, f);
      o = void 0;
    }
    Ps && (i == null || i()), t.value = void 0;
  }, c = (u) => {
    if (document.body.style.overflow = "hidden", u && o === void 0) {
      const { style: d } = document.documentElement;
      o = um(d), d.overflow = "hidden";
    }
  };
  return fe(a, (u, d) => {
    var h;
    if (!rt) return;
    if (l++, !u) {
      d && s();
      return;
    }
    const p = l;
    t.value === void 0 && (t.value = document.body.style.overflow);
    const f = window.innerWidth - document.documentElement.clientWidth, v = $s(document.documentElement) || $s(document.body);
    if (f > 0) {
      const { style: y } = document.body;
      n ?? (n = {
        paddingRight: y.paddingRight,
        marginRight: y.marginRight
      });
      const w = (h = r.scrollBody) == null ? void 0 : h.value;
      if (w) {
        const C = typeof w == "object" ? w : {}, { padding: g = C.margin !== !0, margin: _ = !1 } = C, F = getComputedStyle(document.body), M = (S, D) => S === !0 ? `${(Number.parseFloat(D) || 0) + f}px` : typeof S == "number" ? `${S}px` : String(S), N = g === !1 ? void 0 : M(g, F.paddingRight), j = _ === !1 ? void 0 : M(_, F.marginRight);
        N !== void 0 && (y.paddingRight = N), j !== void 0 && (y.marginRight = j);
      }
      document.documentElement.style.setProperty("--scrollbar-width", `${f}px`), c(v);
    }
    if (Ps) {
      let y;
      const w = ao(document, [
        "touchstart",
        "touchend",
        "touchcancel"
      ], (g) => {
        const _ = g.touches[0];
        y = g.type === "touchstart" && g.touches.length === 1 ? {
          identifier: _.identifier,
          x: _.clientX,
          y: _.clientY
        } : void 0;
      }, { passive: !0 }), C = ao(document, "touchmove", (g) => {
        const _ = g.touches[0];
        y && g.touches.length === 1 && _.identifier === y.identifier && Math.hypot(_.clientX - y.x, _.clientY - y.y) <= 0.01 || (y = void 0, dm(g));
      }, { passive: !1 });
      i = () => {
        w(), C();
      };
    }
    We(() => {
      !a.value || p !== l || (Nc(document, Ts), c(v));
    });
  }, {
    immediate: !0,
    flush: "sync"
  }), e;
});
function Ci(e) {
  const t = Math.random().toString(36).substring(2, 7), n = sm();
  n.value.set(t, e ?? !1);
  const o = P({
    get: () => n.value.get(t) ?? !1,
    set: (l) => n.value.set(t, l)
  });
  return Yv(() => {
    n.value.delete(t);
  }), o;
}
function um(e) {
  const t = (o) => ({
    property: o,
    value: e.getPropertyValue(o),
    priority: e.getPropertyPriority(o)
  }), n = [t("overflow-x"), t("overflow-y")].filter(({ value: o }) => o);
  return n.length ? n : [t("overflow")].filter(({ value: o }) => o);
}
const cm = /\bsize\b/;
function $s(e) {
  const { contain: t, containerType: n, contentVisibility: o } = getComputedStyle(e);
  return !!t && t !== "none" || cm.test(n ?? "") || !!o && o !== "visible";
}
function Uc(e) {
  const t = window.getComputedStyle(e);
  if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
  {
    const n = e.parentNode;
    return !(n instanceof Element) || n.tagName === "BODY" ? !1 : Uc(n);
  }
}
function dm(e) {
  const t = e || window.event, n = t.target;
  return n instanceof Element && Uc(n) ? !1 : t.touches.length > 1 ? !0 : (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
const fm = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, pm = /android/i;
function vm() {
  return typeof navigator < "u" && pm.test(navigator.userAgent);
}
function Hc(e) {
  const t = R(!1), n = R(!0), o = R(!1), l = P(() => t.value && n.value);
  function a() {
    t.value = !0, n.value = !0, o.value = !1;
  }
  function r(s) {
    s.data && (fm.test(s.data) ? (n.value = !0, o.value = !0) : vm() && !o.value && (n.value = !1));
  }
  function i(s) {
    We(() => {
      t.value = !1, e == null || e(s);
    });
  }
  return {
    isComposing: t,
    shouldDeferInput: l,
    handleCompositionStart: a,
    handleCompositionUpdate: r,
    handleCompositionEnd: i
  };
}
function xi(e) {
  const t = Vo({ dir: R("ltr") });
  return P(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.dir) == null ? void 0 : n.value) || "ltr";
  });
}
function ja(e) {
  const t = it(), n = t == null ? void 0 : t.type.emits, o = {};
  return n != null && n.length || console.warn(`No emitted event found. Please check component: ${t == null ? void 0 : t.type.__name}`), n == null || n.forEach((l) => {
    o[nl(Ot(l))] = (...a) => e(l, ...a);
  }), o;
}
const Is = /^[\x20-\x7E]*$/, Vr = new RegExp("\\p{M}", "gu"), mm = /[\p{P}\s]/u, hm = new RegExp("\\p{Decimal_Number}{2}", "u");
function Rs(e, t) {
  if (t != null && t.ignorePunctuation && mm.test(e) || t != null && t.numeric && hm.test(e)) return !0;
  if (Is.test(e)) return !1;
  const n = e.normalize("NFD").replace(Vr, "");
  return n.length !== e.length || !Is.test(n);
}
function gm(e) {
  const t = P(() => m(e)), n = P(() => new Intl.Collator("en", {
    usage: "search",
    ...t.value
  })), o = P(() => {
    var i;
    const a = n.value.compare;
    if (((i = t.value) == null ? void 0 : i.usage) !== "sort") return a;
    const r = new Intl.Collator("en", {
      ...t.value,
      usage: "search"
    }).compare;
    return (s, c) => {
      const u = a(s, c);
      return u === 0 ? 0 : r(s, c) || u;
    };
  });
  function l(a, r, i) {
    if (r.length === 0) return !0;
    a = a.normalize("NFC"), r = r.normalize("NFC");
    const s = n.value.compare;
    if (a[i](r)) return !0;
    if (!a.length) return !1;
    const c = Math.min(a.length, r.length), u = a.length - c, d = i === "endsWith" ? u : 0, p = i === "startsWith" ? 0 : u;
    for (let C = d; C <= p; C++) if (s(a.slice(C, C + c), r) === 0) return !0;
    const f = t.value;
    if (!Rs(a, f) && !Rs(r, f)) return !1;
    const v = [0];
    for (const C of a) v.push(v.at(-1) + C.length);
    const h = o.value, y = i === "startsWith" ? 1 : v.length - 1, w = i !== "startsWith" && a.search(Vr) < 0 && r.search(Vr) < 0;
    for (let C = 0; C < y; C++) {
      const g = v[C], _ = a.slice(g, v[C + 1]);
      if (w && C + 1 < y && s(_, "") === 0) {
        if (i === "includes" && s(_, r) === 0) return !0;
        continue;
      }
      const F = h(a.slice(g), r);
      if (F === 0) return !0;
      if (i === "endsWith" || C + 2 === v.length) continue;
      const M = h(_, r);
      if (M === 0) return !0;
      if (M > 0 || F < 0) continue;
      let N = C + 2, j = v.length - 2;
      for (; N <= j; ) {
        const S = Math.floor((N + j) / 2), D = h(a.slice(g, v[S]), r);
        if (D === 0) return !0;
        D < 0 ? N = S + 1 : j = S - 1;
      }
    }
    return !1;
  }
  return {
    startsWith: (a, r) => l(a, r, "startsWith"),
    endsWith: (a, r) => l(a, r, "endsWith"),
    contains: (a, r) => l(a, r, "includes")
  };
}
let sr = 0;
function ym(e = !0) {
  Nt((t) => {
    if (!rt || !Je(e)) return;
    const n = document.querySelectorAll("[data-reka-focus-guard]");
    document.body.insertAdjacentElement("afterbegin", n[0] ?? ma()), document.body.insertAdjacentElement("beforeend", n[1] ?? ma()), sr++, t(() => {
      sr === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((o) => o.remove()), sr--;
    });
  });
}
function ma(e = "data-reka-focus-guard") {
  const t = document.createElement("span");
  return t.setAttribute(e, ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
function Si(e) {
  return P(() => {
    var t;
    return Je(e) ? !!((t = Bt(e)) != null && t.closest("form")) : !0;
  });
}
function Kc(e, t) {
  if (!t.default) return null;
  const n = _i(t.default()), o = n.findIndex((s) => s.type !== Xt);
  if (o === -1) return n;
  const l = n[o], a = l.props ? ke(e, l.props) : e;
  a !== e && delete a.ref;
  const r = Dn({
    ...l,
    props: {}
  }, a);
  r.props.disabled === !1 && bi(r.type) && (r.props.disabled = void 0);
  const i = Mc(r.type, r.props);
  return i && (r.props["aria-disabled"] = i), n.length === 1 ? r : (n[o] = r, n);
}
const Fs = /* @__PURE__ */ me({
  name: "PrimitiveSlot",
  inheritAttrs: !1,
  setup() {
    const { attrs: e, slots: t } = it();
    return () => Kc(e, t);
  }
}), bm = [
  "area",
  "img",
  "input"
];
function Br(e) {
  return !!e && typeof e == "object" && (!!e.template || Br(e.extends) || Array.isArray(e.mixins) && e.mixins.some(Br));
}
function wm(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return typeof t.render == "function" || typeof t.ssrRender == "function" || typeof t.setup == "function" ? !1 : (t.__v_isVNode || t.__isTeleport || t.__isSuspense || t.__isKeepAlive || Object.hasOwn(t, "__v_raw")) && !Object.values(t).some((n) => typeof n == "function") ? !0 : Br(t);
}
const _m = /^[a-z][\w.-]*$/i, Cm = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i, xm = /[_.]/;
function Sm(e) {
  return !_m.test(e) || Cm.test(e) ? !1 : e.includes("-") || !xm.test(e);
}
function km(e) {
  return typeof e == "string" ? !Sm(e) : wm(e);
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
      if (o.asChild || l === "template") return Kc(t, n);
      if (typeof l == "string" && bm.includes(l)) return pt(l, t);
      const r = km(l) ? "div" : l, i = Mc(r, t);
      return pt(r, i ? {
        ...t,
        "aria-disabled": i
      } : t, { default: n.default });
    };
  }
});
function ki(e) {
  var t;
  if (e && "$el" in e && ["#text", "#comment"].includes((t = e.$el) == null ? void 0 : t.nodeName)) {
    let n = e.$.subTree;
    for (; n.component; ) n = n.component.subTree;
    const o = e.$el.nextElementSibling;
    return n.anchor && o && o.compareDocumentPosition(n.anchor) & 4 ? o : void 0;
  }
  return Bt(e);
}
function Vn() {
  const e = R(), t = P(() => ki(e.value));
  return {
    primitiveElement: e,
    currentElement: t
  };
}
function $e() {
  const e = it(), t = R(), n = P(() => r());
  function o() {
    var v;
    a((v = t.value) == null ? void 0 : v.$), n.value !== r() && Pf(t);
  }
  Mn(o);
  let l;
  function a(v) {
    var h;
    for (; v; v = (h = v.subTree) == null ? void 0 : h.component)
      v.type === Te && !v.props.asChild && v.props.as !== "template" || (l ?? (l = /* @__PURE__ */ new WeakSet()), l.has(v) || (l.add(v), Mn(o, v)));
  }
  function r() {
    return ki(t.value);
  }
  if (!rt) return {
    forwardRef: (v) => {
      t.value = v;
    },
    currentRef: t,
    currentElement: n
  };
  const i = Object.assign({}, e.exposed), s = {};
  for (const v in e.props) Object.defineProperty(s, v, {
    enumerable: !0,
    configurable: !0,
    get: () => e.props[v]
  });
  if (Object.keys(i).length > 0) for (const v in i) Object.defineProperty(s, v, {
    enumerable: !0,
    configurable: !0,
    get: () => i[v]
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
  function p(v) {
    let h = 0;
    for (const y in v) if (d[h++] !== y) return !1;
    return h === d.length;
  }
  function f(v) {
    if (v && v === c && v.$.exposed === u && v.$.vnode.el && p(u)) {
      t.value = v;
      return;
    }
    const h = !v || "$el" in v && !(v.$ ? v.$.vnode.el : v.$el);
    if (t.value = h ? null : v, c = void 0, u = void 0, d = [], h) {
      e.exposed = s, n.value;
      return;
    }
    if (a(v.$), !(v instanceof Element) && !Object.hasOwn(v, "$el")) {
      const y = v.$.exposed;
      let w = s;
      for (const C in y) {
        d.push(C), w === s && (w = Object.defineProperties({}, Object.getOwnPropertyDescriptors(s)));
        const g = Object.getOwnPropertyDescriptor(s, C);
        Object.defineProperty(w, C, {
          enumerable: !0,
          configurable: !0,
          get: () => {
            var M, N;
            const _ = t.value, F = _ instanceof Element || (M = _ == null ? void 0 : _.$) == null ? void 0 : M.exposed;
            return F && C in F ? F[C] : (N = g == null ? void 0 : g.get) == null ? void 0 : N.call(g);
          }
        });
      }
      e.exposed = w, c = v, u = y;
    }
  }
  return {
    forwardRef: f,
    currentRef: t,
    currentElement: n
  };
}
function zc(e) {
  const t = it(), n = Object.keys((t == null ? void 0 : t.type.props) ?? {}).reduce((r, i) => {
    const s = (t == null ? void 0 : t.type.props[i]).default;
    return s !== void 0 && (r[i] = s), r;
  }, {}), o = [];
  let l;
  if (t) {
    const r = l = ut(0);
    Ma(() => {
      let i = 0;
      for (const s in t.vnode.props) if (o[i++] !== s) {
        r.value++;
        return;
      }
      i !== o.length && r.value++;
    });
  }
  const a = Uu(e);
  return P(() => {
    l == null || l.value;
    const r = {}, i = (t == null ? void 0 : t.vnode.props) ?? {};
    return o.length = 0, Object.keys(i).forEach((s) => {
      o.push(s), r[Ot(s)] = i[s];
    }), Object.keys({
      ...n,
      ...r
    }).reduce((s, c) => (a.value[c] !== void 0 && (s[c] = a.value[c]), s), {});
  });
}
function Em(e, t) {
  const n = zc(e), o = t ? ja(t) : {};
  return P(() => ({
    ...n.value,
    ...o
  }));
}
function Wc() {
  var t, n;
  const e = (n = (t = it()) == null ? void 0 : t.vnode) == null ? void 0 : n.scopeId;
  return e ? { [e]: "" } : {};
}
const ur = Symbol.for("reka-ui:agent"), vn = globalThis[ur] || (globalThis[ur] = {});
function Bo(e, t, n, o, l) {
  var a;
  (a = vn.root) == null || a.call(vn, e, t, n, o, l);
}
function Gc(e, t, n, o) {
  var l;
  (l = vn.item) == null || l.call(vn, e, t, n, o);
}
var Om = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, po = /* @__PURE__ */ new WeakMap(), ql = /* @__PURE__ */ new WeakMap(), Ml = {}, cr = 0, Yc = function(e) {
  return e && (e.host || Yc(e.parentNode));
}, Am = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var o = Yc(n);
    return o && e.contains(o) ? o : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, Pm = function(e, t, n, o) {
  var l = Am(t, Array.isArray(e) ? e : [e]);
  Ml[n] || (Ml[n] = /* @__PURE__ */ new WeakMap());
  var a = Ml[n], r = [], i = /* @__PURE__ */ new Set(), s = new Set(l), c = function(d) {
    !d || i.has(d) || (i.add(d), c(d.parentNode));
  };
  l.forEach(c);
  var u = function(d) {
    !d || s.has(d) || Array.prototype.forEach.call(d.children, function(p) {
      if (i.has(p))
        u(p);
      else
        try {
          var f = p.getAttribute(o), v = f !== null && f !== "false", h = (po.get(p) || 0) + 1, y = (a.get(p) || 0) + 1;
          po.set(p, h), a.set(p, y), r.push(p), h === 1 && v && ql.set(p, !0), y === 1 && p.setAttribute(n, "true"), v || p.setAttribute(o, "true");
        } catch (w) {
          console.error("aria-hidden: cannot operate on ", p, w);
        }
    });
  };
  return u(t), i.clear(), cr++, function() {
    r.forEach(function(d) {
      var p = po.get(d) - 1, f = a.get(d) - 1;
      po.set(d, p), a.set(d, f), p || (ql.has(d) || d.removeAttribute(o), ql.delete(d)), f || d.removeAttribute(n);
    }), cr--, cr || (po = /* @__PURE__ */ new WeakMap(), po = /* @__PURE__ */ new WeakMap(), ql = /* @__PURE__ */ new WeakMap(), Ml = {});
  };
}, Tm = function(e, t, n) {
  n === void 0 && (n = "data-aria-hidden");
  var o = Array.from(Array.isArray(e) ? e : [e]), l = Om(e);
  return l ? (o.push.apply(o, Array.from(l.querySelectorAll("[aria-live], script"))), Pm(o, l, n, "aria-hidden")) : function() {
    return null;
  };
};
function $m(e) {
  let t;
  function n() {
    t == null || t(), t = void 0;
  }
  fe(() => Bt(e), async (o, l, a) => {
    var s;
    if (n(), !o) return;
    let r = !1;
    if (a(() => {
      r = !0;
    }), await We(), await We(), r) return;
    let i = !1;
    try {
      i = !!(o != null && o.closest("[popover]:not(:popover-open)"));
    } catch {
    }
    i || ((s = vn.hiding) == null || s.call(vn), t = Tm(o));
  }, { flush: "sync" }), $t(n);
}
function gn(e, t = "reka") {
  const n = Vo({ useId: void 0 }), o = n.useId ? n.useId() : Fa();
  return t ? `${t}-${o}` : o;
}
function Im() {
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
const Nr = /* @__PURE__ */ new WeakMap();
function Rm(e, t, n) {
  let o = Nr.get(e);
  o || Nr.set(e, o = {});
  let l = o[t];
  if (l) return l;
  if (l = o[t] = {
    claims: /* @__PURE__ */ new Map(),
    types: /* @__PURE__ */ new Set(),
    id: ut()
  }, n) {
    const a = Object.getOwnPropertyDescriptor(e, t);
    let r = a == null ? void 0 : a.value;
    const i = a != null && a.get ? () => a.get.call(e) : () => r, { types: s, id: c } = l;
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !0,
      get() {
        const u = it(), d = i();
        return u && s.has(u.type) ? d : c.value || d;
      },
      set: a != null && a.set ? (u) => {
        a.set.call(e, u);
      } : (u) => {
        r = u;
      }
    });
  }
  return l;
}
function qs(e) {
  const t = e.claims.values().next().value;
  e.id.value !== t && (e.id.value = t);
}
function Jc(e) {
  const t = e.attrs.id;
  return typeof t == "string" && t ? t : void 0;
}
function Ms(e) {
  return e.provides;
}
function Fm(e, t) {
  for (let n = e.parent; n; n = n.parent) {
    const o = Ms(n);
    if (!(n.parent && o === Ms(n.parent)) && Object.getOwnPropertySymbols(o).some((l) => o[l] === t))
      return n;
  }
}
function el(e, t) {
  if (e) {
    if (e.component)
      t(e.component), el(e.component.subTree, t);
    else if (e.suspense)
      el(e.suspense.activeBranch, t), el(e.suspense.pendingBranch, t);
    else if (Array.isArray(e.children)) for (const n of e.children) el(n, t);
  }
}
function qm(e, t) {
  var o;
  const n = Fm(e, t);
  !n || !n.update || ((o = n.proxy) == null || o.$forceUpdate(), el(n.subTree, (l) => {
    var a;
    l !== e && !l.isUnmounted && l.update && ((a = l.proxy) == null || a.$forceUpdate());
  }));
}
function Xc(e) {
  var o, l;
  const t = (o = e.subTree) == null ? void 0 : o.el, n = t == null ? void 0 : t.id;
  return n && n !== ((l = e.subTree.props) == null ? void 0 : l.id) ? n : void 0;
}
function Ds(e, t, n, o, l, a) {
  var d;
  const r = !((d = Nr.get(t)) != null && d[n]), i = Rm(t, n, o);
  i.types.add(e.type);
  const s = () => {
    const p = l && Xc(e) || Jc(e);
    p ? i.claims.set(e, p) : i.claims.delete(e), qs(i);
  };
  s(), r && o && qm(e, t);
  let c, u;
  if (l) {
    const p = () => {
      var v;
      s();
      const f = (v = e.subTree) == null ? void 0 : v.el;
      f === u || typeof MutationObserver > "u" || (u = f ?? void 0, c ?? (c = new MutationObserver(s)), c.disconnect(), f instanceof Element && c.observe(f, {
        attributes: !0,
        attributeFilter: ["id"]
      }));
    };
    a ? ze(p, e) : p(), Mn(p, e);
  } else Ma(s, e);
  $t(() => {
    c == null || c.disconnect(), i.claims.delete(e), qs(i);
  }, e);
}
function Zc(e, t, n = !0) {
  const o = it();
  if (!o) return;
  const l = !!o.props.asChild;
  Jc(o) ? Ds(o, e, t, n, l, !0) : l && ze(() => {
    Xc(o) && Ds(o, e, t, n, !0, !1);
  });
}
function Mm(e) {
  const t = R(), n = P(() => {
    var a;
    return ((a = t.value) == null ? void 0 : a.width) ?? 0;
  }), o = P(() => {
    var a;
    return ((a = t.value) == null ? void 0 : a.height) ?? 0;
  });
  let l;
  return ze(() => {
    const a = Bt(e);
    a ? (t.value = {
      width: a.offsetWidth,
      height: a.offsetHeight
    }, l = new ResizeObserver((r) => {
      if (!Array.isArray(r) || !r.length) return;
      const i = r[0];
      let s, c;
      if ("borderBoxSize" in i) {
        const u = i.borderBoxSize, d = Array.isArray(u) ? u[0] : u;
        s = d.inlineSize, c = d.blockSize;
      } else
        s = a.offsetWidth, c = a.offsetHeight;
      t.value = {
        width: s,
        height: c
      };
    }), l.observe(a, { box: "border-box" })) : t.value = void 0;
  }), Pt(() => {
    l == null || l.disconnect(), l = void 0;
  }), {
    width: n,
    height: o
  };
}
function Dm(e, t) {
  const n = R(e);
  function o(a) {
    return t[n.value][a] ?? n.value;
  }
  return {
    state: n,
    dispatch: (a) => {
      n.value = o(a);
    }
  };
}
function _n() {
  var e;
  return ((e = Vo(null)) == null ? void 0 : e.translate) ?? im;
}
const Ls = /* @__PURE__ */ new WeakMap();
function Qc(e) {
  let t = Ls.get(e);
  return t || (t = R(0), Ls.set(e, t)), t;
}
function ed(e, t) {
  for (const n of t) {
    const o = R(e[n]);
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
function Lm(e, t, n) {
  const o = La();
  let l = o.id;
  typeof l == "string" && l ? e.triggerId = l : e.triggerId, Ma(() => {
    o.id !== l && (l = o.id, typeof l == "string" && l && (e.triggerId = l));
  });
  const a = () => {
    var i;
    const r = (i = t.value) == null ? void 0 : i.id;
    r && r !== e.triggerId && (e.triggerId = r);
  };
  ze(a), Mn(a);
}
function td(e, t) {
  Lm({
    get triggerId() {
      return e.contentId;
    },
    set triggerId(n) {
      e.contentId = n;
    }
  }, t), Vm(e, t);
}
function Vm(e, t) {
  fe(t, (n) => {
    n != null && n.id && n.id !== e.contentId && (e.contentId = n.id);
  }, { flush: "post" });
}
function nd(e, t) {
  const n = Qc(e), o = it();
  let l = !1;
  const a = (p) => {
    p !== l && (l = p, n.value += p ? 1 : -1);
  };
  let r = !1;
  const i = () => {
    const p = t.value;
    return !!p && (r ? p.isConnected : !!p.parentNode);
  };
  let s, c;
  const u = () => {
    var f;
    if (s ?? (s = new MutationObserver(() => {
      var v;
      i() ? !r && t.value.parentNode !== c && u() : (a(!1), r ? s.disconnect() : (v = o.proxy) == null || v.$forceUpdate());
    })), s.disconnect(), r) {
      l && s.observe(t.value.getRootNode(), {
        childList: !0,
        subtree: !0
      });
      return;
    }
    c = (f = t.value) == null ? void 0 : f.parentNode;
    const p = o.vnode.el;
    for (const v of c ? [c] : [p, p == null ? void 0 : p.parentNode]) v && s.observe(v, { childList: !0 });
  }, d = () => {
    a(i()), u();
  };
  oc(() => {
    for (let p = o.parent; p && !r; p = p.parent) r = !!p.isDeactivated;
    a(!r);
  }), ze(d), fe(t, d, { flush: "post" }), di(() => {
    r = !1, d();
  }), fi(() => {
    r = !0, d();
  }), $t(() => {
    s == null || s.disconnect(), a(!1);
  });
}
function od(e, t = e) {
  const n = Qc(t);
  return P(() => n.value > 0 && e.contentId || void 0);
}
function Bm(e) {
  var t, n;
  return ((t = e.value) == null ? void 0 : t.textValue) || ((n = e.ref.textContent) == null ? void 0 : n.trim()) || "";
}
function Nm(e) {
  const t = Dc("", 1e3), n = (a, r, i) => (t.value = t.value + a, Um(r, t.value, i, Bm));
  return {
    search: t,
    handleTypeaheadSearch: (a, r) => {
      const i = n(a, r, r.find((s) => s.ref === Ye()));
      return i && i.ref.focus(), i == null ? void 0 : i.ref;
    },
    findTypeaheadMatch: n,
    resetTypeahead: () => {
      t.value = "";
    }
  };
}
function jm(e, t) {
  return e.map((n, o) => e[(t + o) % e.length]);
}
function Um(e, t, n, o = String) {
  const a = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, r = n ? e.indexOf(n) : -1;
  let i = jm(e, Math.max(r, 0));
  a.length === 1 && (i = i.filter((u) => u !== n));
  const c = i.find((u) => o(u).toLowerCase().startsWith(a.toLowerCase()));
  return c !== n ? c : void 0;
}
function Hm(e, t) {
  var C;
  const n = R(), o = R("none"), l = R(e), a = e.value ? "mounted" : "unmounted";
  let r;
  const i = ((C = t.value) == null ? void 0 : C.ownerDocument.defaultView) ?? Lo, { state: s, dispatch: c } = Dm(a, {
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
    var _;
    if (rt) {
      const F = new CustomEvent(g, {
        bubbles: !1,
        cancelable: !1
      });
      (_ = t.value) == null || _.dispatchEvent(F);
    }
  };
  let d = !1;
  const p = () => {
    u("enter"), Xo(t.value) === "none" && u("after-enter");
  };
  fe(e, async (g, _) => {
    var M;
    const F = _ !== g;
    if (await We(), F) {
      d = !1;
      const N = o.value, j = Xo(t.value);
      g ? (c("MOUNT"), t.value ? p() : d = !0) : j === "none" || j === "undefined" || ((M = n.value) == null ? void 0 : M.display) === "none" ? (c("UNMOUNT"), u("leave"), u("after-leave")) : _ && N !== j ? (c("ANIMATION_OUT"), u("leave")) : (c("UNMOUNT"), u("after-leave"));
    }
  }, { immediate: !0 });
  const f = (g) => {
    if (g.target !== t.value) return;
    const _ = Xo(t.value), F = _.includes(CSS.escape(g.animationName)), M = s.value === "mounted" ? "enter" : "leave";
    if (F && (u(`after-${M}`), c("ANIMATION_END"), !l.value)) {
      const N = t.value.style.animationFillMode;
      t.value.style.animationFillMode = "forwards", r = i == null ? void 0 : i.setTimeout(() => {
        var j;
        ((j = t.value) == null ? void 0 : j.style.animationFillMode) === "forwards" && (t.value.style.animationFillMode = N);
      });
    }
    _ === "none" && c("ANIMATION_END");
  }, v = (g) => {
    g.target === t.value && (o.value = Xo(t.value));
  }, h = fe(t, (g, _, F) => {
    g ? (n.value = getComputedStyle(g), g.addEventListener("animationstart", v), g.addEventListener("animationcancel", f), g.addEventListener("animationend", f), F(() => {
      n.value = void 0, r !== void 0 && (i == null || i.clearTimeout(r)), g.removeEventListener("animationstart", v), g.removeEventListener("animationcancel", f), g.removeEventListener("animationend", f);
    }), d && (d = !1, p())) : c("ANIMATION_END");
  }, { immediate: !0 }), y = fe(s, (g) => {
    o.value = g === "mounted" ? Xo(t.value) : "none";
  });
  return Pt(() => {
    h(), y(), r !== void 0 && (i == null || i.clearTimeout(r));
  }), { isPresent: P(() => ["mounted", "unmountSuspended"].includes(s.value)) };
}
function Xo(e) {
  return e && getComputedStyle(e).animationName || "none";
}
var No = /* @__PURE__ */ me({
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
    const { present: o, forceMount: l } = an(e), a = R(), { isPresent: r } = Hm(o, a);
    n({ present: r });
    let i = t.default({ present: r.value });
    i = _i(i || []);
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
    return () => l.value || o.value || r.value ? pt(t.default({ present: r.value })[0], { ref: (u) => {
      const d = Bt(u);
      return d ? (typeof (d == null ? void 0 : d.hasAttribute) > "u" || (d != null && d.hasAttribute("data-reka-popper-content-wrapper") ? a.value = d.firstElementChild : a.value = d), d) : (a.value = void 0, d);
    } }) : null;
  }
});
function ld(e) {
  const t = Object.keys(e), n = Mo(), o = ut(0);
  let l = !1;
  function a() {
    if (l = !0, !rt || n && !n.active) return;
    const r = () => fe(t.map((i) => e[i]), () => {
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
      for (const i of t) r[i] = e[i]();
      return r;
    }
    o.value;
    for (const i of t) {
      let s = !1, c;
      Object.defineProperty(r, i, {
        enumerable: !0,
        configurable: !0,
        get() {
          return s || (s = !0, c = e[i](), l || a()), c;
        }
      });
    }
    return r;
  };
}
const [Cn, Km] = /* @__PURE__ */ ot("DialogRoot");
var zm = /* @__PURE__ */ me({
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
    const n = e, l = /* @__PURE__ */ ln(n, "open", t, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), a = R(), r = R(), i = R(!1), { modal: s, unmountOnHide: c } = an(n), u = Cn(null), d = R(0);
    let p;
    if (u) {
      const v = Symbol("nestedDialog");
      fe([l, d], ([h, y]) => u.onNestedOpenChange(v, y + (h ? 1 : 0)), { immediate: !0 }), $t(() => u.onNestedOpenChange(v, 0));
    }
    const f = Km(ed({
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
      triggerElement: a,
      contentElement: r,
      overlayPresent: i,
      nestedOpenDialogCount: d,
      onNestedOpenChange: (v, h) => {
        p ?? (p = /* @__PURE__ */ new Map()), h > 0 ? p.set(v, h) : p.delete(v);
        let y = 0;
        for (const w of p.values()) y += w;
        d.value = y;
      }
    }, ["contentId"]));
    return Bo("dialog", f, n), (v, h) => ae(v.$slots, "default", {
      open: m(l),
      close: () => l.value = !1
    });
  }
}), Wm = zm, Gm = /* @__PURE__ */ me({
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
    const n = Cn();
    return (o, l) => (b(), U(m(Te), ke(t, {
      type: e.as === "button" ? "button" : void 0,
      onClick: l[0] || (l[0] = (a) => m(n).onOpenChange(!1))
    }), {
      default: O(() => [ae(o.$slots, "default")]),
      _: 3
    }, 16, ["type"]));
  }
}), Ym = Gm;
const Jm = "kept", vo = (e) => e.arg === Jm, ad = (e) => ({
  ...e,
  transition: null
}), Vs = (e) => {
  var t;
  return (t = e.transition) != null && t.persisted ? e : ad(e);
}, rd = {
  name: "show",
  beforeMount(e, t, n, o) {
    vo(t) && Dt.beforeMount(e, t, Vs(n), o);
  },
  mounted(e, t, n, o) {
    vo(t) && Dt.mounted(e, t, Vs(n), o);
  },
  updated(e, t, n, o) {
    var a;
    const l = ((a = o.dirs) == null ? void 0 : a.some((r) => r.dir === rd && vo(r))) ?? !1;
    vo(t) ? l ? Dt.updated(e, t, n, o) : Dt.beforeMount(e, t, ad(n), null) : l && Dt.updated(e, {
      ...t,
      value: !0
    }, n, o);
  },
  beforeUnmount(e, t, n, o) {
    vo(t) && Dt.beforeUnmount(e, t, n, o);
  },
  getSSRProps(e) {
    return vo(e) && !e.value ? { style: { display: "none" } } : {};
  }
}, dr = "focusScope.autoFocusOnMount", fr = "focusScope.autoFocusOnUnmount", Bs = {
  bubbles: !1,
  cancelable: !0
}, jr = /* @__PURE__ */ new WeakMap();
function To(e) {
  var l;
  const t = e == null ? void 0 : e.ownerDocument;
  if (!t) return !1;
  const n = jr.get(e);
  for (let a = n == null ? void 0 : n.parent; a; a = a.parent) if (a.focusLeftAtUnmount !== void 0) return a.focusLeftAtUnmount;
  let o = t.activeElement;
  for (; (l = o == null ? void 0 : o.shadowRoot) != null && l.activeElement; ) o = o.shadowRoot.activeElement;
  if (!o || o === t.body || o === t.documentElement) return !1;
  for (let a = o; a; a = a.parentElement ?? a.getRootNode().host ?? null) {
    if (a === e) return !1;
    for (let r = jr.get(a); r; r = r.parent) if (r === n) return !1;
  }
  return !0;
}
function Zl(e, t) {
  let n = t;
  for (; n; ) {
    if (e.contains(n)) return !0;
    n = n.getRootNode().host ?? null;
  }
  return !1;
}
function Ql(e, { select: t = !1 } = {}) {
  const n = Ye();
  for (const o of e)
    if (Ct(o, { select: t }), Ye() !== n) return !0;
}
function Ns(e, t = ha(e)) {
  const n = Hr(t, e), o = Hr([...t].reverse(), e);
  return [n, o];
}
function ha(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (o) => {
    if (o.hasAttribute("inert")) return NodeFilter.FILTER_REJECT;
    const l = o.tagName === "INPUT" && o.type === "hidden";
    return Xm(o) || o.hidden || l ? NodeFilter.FILTER_SKIP : o.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
  } });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return Zm(t, e).sort((o, l) => o.tabIndex === l.tabIndex ? 0 : o.tabIndex === 0 ? 1 : l.tabIndex === 0 ? -1 : o.tabIndex - l.tabIndex);
}
function Xm(e) {
  return !!e.disabled || e.matches(":disabled");
}
function $o(e) {
  return (e == null ? void 0 : e.tagName) === "INPUT" && e.type === "radio";
}
function Ur(e, t) {
  return $o(e) && $o(t) && e.name !== "" && e.name === t.name && e.form === t.form && e.getRootNode() === t.getRootNode();
}
function Zm(e, t) {
  const n = e.filter((l) => $o(l) && l.checked && l.name !== "" && !Ei(l, { upTo: t }));
  if (!n.length) return e;
  const o = Ye();
  return e.filter((l) => !$o(l) || l === o || n.includes(l) || !n.some((a) => Ur(a, l)));
}
function id(e, t) {
  let n = e.indexOf(t);
  n === -1 && (n = e.findIndex((l) => Ur(l, t)));
  const o = $o(t) ? [t] : [];
  return e.filter((l, a) => !$o(l) || l.name === "" ? a > n : Ei(l, {}) || !l.checked && o.some((r) => Ur(r, l)) ? !1 : (o.push(l), a > n));
}
function Hr(e, t) {
  for (const n of e) if (!Ei(n, { upTo: t })) return n;
}
function Ei(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function Qm(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function Ct(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = Ye();
    e.focus({ preventScroll: !0 }), e !== n && Qm(e) && t && e.select();
  }
}
const Rt = /* @__PURE__ */ Nn({
  layersRoot: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), eh = "dismissableLayer.pointerDownOutside", th = "dismissableLayer.focusOutside";
function nh(e) {
  var n;
  if (typeof e != "object" || e === null) return !1;
  const t = (n = e.ownerDocument) == null ? void 0 : n.defaultView;
  return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function sd(e, t) {
  if (!nh(t)) return !1;
  if (e.contains(t)) return !0;
  const n = t.closest("[data-dismissable-layer]"), o = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]");
  if (o != null && o.hasAttribute("data-editable-root") && (n != null && n.hasAttribute("data-editable-root")) && ![...Rt.layersRoot].some((r) => r.contains(t) && !r.contains(e)))
    return !1;
  const l = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
  return !!(n && (o === n || l.indexOf(o) < l.indexOf(n)));
}
function oh(e, t, n = !0, o = () => !0) {
  const l = R(!1), a = R(() => {
  }), r = /* @__PURE__ */ new WeakMap();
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
  return Nt((p) => {
    var C;
    if (!rt || !Je(n)) return;
    const f = ((C = t == null ? void 0 : t.value) == null ? void 0 : C.ownerDocument) ?? globalThis.document, v = () => u(), h = (g) => {
      i && u(), r.set(g, o());
    }, y = async (g) => {
      const _ = g.target;
      if (!(!(t != null && t.value) || !_)) {
        if (!(r.get(g) ?? o())) {
          f.removeEventListener("click", a.value), l.value = !1;
          return;
        }
        if (sd(t.value, _)) {
          f.removeEventListener("click", a.value), l.value = !1;
          return;
        }
        if (g.target && !l.value) {
          let N = function() {
            wi(eh, e, M);
          };
          var F = N;
          const M = { originalEvent: g };
          if (g.pointerType === "touch") {
            f.removeEventListener("click", a.value), a.value = () => {
              N(), u();
            }, f.addEventListener("click", a.value, { once: !0 }), i = !0, c();
            let j;
            const S = () => {
              window.clearTimeout(j), j = window.setTimeout(u);
            };
            f.addEventListener("click", S, !0), c = () => {
              window.clearTimeout(j), f.removeEventListener("click", S, !0), c = () => {
              };
            };
          } else N();
        } else f.removeEventListener("click", a.value);
        l.value = !1;
      }
    }, w = window.setTimeout(() => {
      f.addEventListener("pointerdown", h, !0), f.addEventListener("pointerdown", y), f.addEventListener("pointercancel", v, !0);
    }, 0);
    p(() => {
      window.clearTimeout(w), f.removeEventListener("pointerdown", h, !0), f.removeEventListener("pointerdown", y), f.removeEventListener("pointercancel", v, !0), f.removeEventListener("click", a.value), i = !1, s = [], c();
    });
  }), {
    onPointerDownCapture: () => {
      Je(n) && (l.value = !0);
    },
    runAfterTouchPress: d
  };
}
function lh(e, t, n = !0) {
  const o = R(!1);
  return Nt((l) => {
    var i;
    if (!rt || !Je(n)) return;
    const a = ((i = t == null ? void 0 : t.value) == null ? void 0 : i.ownerDocument) ?? globalThis.document, r = async (s) => {
      if (!(t != null && t.value)) return;
      await We(), await We();
      const c = s.target;
      !t.value || !c || sd(t.value, c) || s.target && !o.value && wi(th, e, { originalEvent: s });
    };
    a.addEventListener("focusin", r), l(() => a.removeEventListener("focusin", r));
  }), {
    onFocusCapture: () => {
      Je(n) && (o.value = !0);
    },
    onBlurCapture: () => {
      Je(n) && (o.value = !1);
    }
  };
}
var ah = /* @__PURE__ */ me({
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
    const n = e, o = t, l = P(() => n.present && !n.exiting), { forwardRef: a, currentElement: r } = $e(), i = P(() => {
      var f;
      return ((f = r.value) == null ? void 0 : f.ownerDocument) ?? globalThis.document;
    }), s = P(() => [...Rt.layersRoot].filter((f) => f.ownerDocument === i.value)), c = P(() => [...Rt.layersWithOutsidePointerEventsDisabled].filter((f) => f.ownerDocument === i.value)), u = P(() => {
      let f = -1;
      return s.value.forEach((v, h) => {
        c.value.includes(v) && (f = h);
      }), !!r.value && s.value.indexOf(r.value) >= f;
    }), d = oh(async (f) => {
      const v = [...Rt.branches].some((h) => h == null ? void 0 : h.contains(f.target));
      !l.value || v || (o("pointerDownOutside", f), o("interactOutside", f), await We(), f.defaultPrevented || o("dismiss"));
    }, r, () => l.value, () => u.value), p = lh((f) => d.runAfterTouchPress(() => {
      const v = [...Rt.branches].some((h) => h == null ? void 0 : h.contains(f.target));
      !l.value || v || (o("focusOutside", f), o("interactOutside", f), f.defaultPrevented || o("dismiss"));
    }), r);
    return ao(r, "focus", p.onFocusCapture, { capture: !0 }), ao(r, "blur", p.onBlurCapture, { capture: !0 }), Bc("Escape", (f) => {
      !l.value || !r.value || s.value.at(-1) !== r.value || (o("escapeKeyDown", f), f.defaultPrevented || (f.preventDefault(), o("dismiss")));
    }, { target: () => {
      var f;
      return ((f = i.value) == null ? void 0 : f.defaultView) ?? globalThis.window;
    } }), fe([
      r,
      () => n.disableOutsidePointerEvents,
      () => n.present
    ], ([f, v, h], y, w) => {
      if (!(!f || !h) && v) {
        const C = f.ownerDocument;
        Nc(C, f), Rt.layersWithOutsidePointerEventsDisabled.add(f), w(() => {
          Rt.layersWithOutsidePointerEventsDisabled.delete(f), jc(C, f);
        });
      }
    }, { immediate: !0 }), fe([r, l], ([f, v], h, y) => {
      !f || !v || (Rt.layersRoot.add(f), y(() => {
        Rt.layersRoot.delete(f);
      }));
    }, { immediate: !0 }), Nt((f) => {
      f(() => {
        r.value && (Rt.layersRoot.delete(r.value), Rt.layersWithOutsidePointerEventsDisabled.delete(r.value));
      });
    }), (f, v) => (b(), U(m(Te), {
      ref: m(a),
      "as-child": e.asChild,
      as: e.as,
      "data-dismissable-layer": "",
      style: Wt({ pointerEvents: c.value.length ? u.value ? "auto" : "none" : void 0 }),
      onPointerdownCapture: m(d).onPointerDownCapture
    }, {
      default: O(() => [ae(f.$slots, "default")]),
      _: 3
    }, 8, [
      "as-child",
      "as",
      "style",
      "onPointerdownCapture"
    ]));
  }
}), ud = ah, rh = /* @__PURE__ */ me({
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
    return ze(() => {
      l = o.value, l && Rt.branches.add(l);
    }), Pt(() => {
      l && (Rt.branches.delete(l), l = null);
    }), (a, r) => (b(), U(m(Te), ke({ ref: m(n) }, t), {
      default: O(() => [ae(a.$slots, "default")]),
      _: 3
    }, 16));
  }
}), ih = rh;
const sh = /* @__PURE__ */ Bv(() => R([]));
function uh() {
  const e = sh();
  return {
    add(t) {
      const n = e.value[0];
      t !== n && (n == null || n.pause()), e.value = js(e.value, t), e.value.unshift(t), t.resume();
    },
    remove(t) {
      var n;
      e.value = js(e.value, t), (n = e.value[0]) == null || n.resume();
    }
  };
}
function js(e, t) {
  const n = [...e], o = n.indexOf(t);
  return o !== -1 && n.splice(o, 1), n;
}
const Us = Symbol("FocusScopeNode");
var ch = /* @__PURE__ */ me({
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
    const n = e, o = t, { currentRef: l, currentElement: a } = $e(), r = R(null), i = uh(), s = { parent: pn(Us, void 0) };
    Sl(Us, s), fe(a, (v) => {
      v && jr.set(v, s);
    }, { immediate: !0 });
    let c;
    const u = /* @__PURE__ */ Nn({
      paused: !1,
      pause() {
        this.paused = !0, c == null || c();
      },
      resume() {
        this.paused = !1, c == null || c(), d();
      }
    });
    function d() {
      const v = a.value, h = r.value;
      if (!n.trapped || u.paused || !v || h === null) return;
      const y = Ye();
      if (y && Zl(v, y)) {
        r.value = y;
        return;
      }
      v.contains(h) || Ct(v);
    }
    Nt((v) => {
      var H, re;
      if (!rt) return;
      const h = a.value;
      if (!n.trapped) return;
      const y = (h == null ? void 0 : h.ownerDocument) ?? document, w = h ? h.getRootNode() : y;
      let C = [], g;
      function _() {
        C.forEach((oe) => oe.remove()), C = [];
      }
      function F() {
        const oe = Ye();
        u.paused || !h || C.length || (oe == null ? void 0 : oe.tagName) !== "IFRAME" || !Zl(h, oe) || (r.value ?? (r.value = oe), C = [ma("data-reka-focus-scope-guard"), ma("data-reka-focus-scope-guard")], h.before(C[0]), h.after(C[1]));
      }
      c = () => u.paused ? _() : F();
      function M() {
        clearTimeout(g), g = setTimeout(F, 0);
      }
      function N(oe) {
        const L = oe.target, T = C.indexOf(L);
        if (_(), !(u.paused || !h))
          if (T !== -1 && n.loop) {
            const [k, I] = Ns(h);
            r.value = (T === 0 ? I : k) ?? r.value, Ct(r.value, { select: !0 });
          } else h.contains(L) ? r.value = L : Ct(r.value, { select: !0 });
      }
      function j(oe) {
        if (u.paused || !h) return;
        const L = oe.relatedTarget;
        L !== null && (h.contains(L) || Ct(r.value, { select: !0 }));
      }
      function S(oe) {
        oe.some((L) => L.removedNodes.length > 0) && d();
      }
      function D(oe) {
        if (u.paused || !h) return;
        const L = oe.composedPath()[0];
        Zl(h, L) || Ct(r.value, { select: !0 });
      }
      w.addEventListener("focusin", N), w.addEventListener("focusout", j), w !== y && y.addEventListener("focusin", D), (H = y.defaultView) == null || H.addEventListener("blur", M), ((re = Ye()) == null ? void 0 : re.tagName) === "IFRAME" && M();
      const J = new MutationObserver(S);
      h && J.observe(h, {
        childList: !0,
        subtree: !0
      }), v(() => {
        var oe;
        w.removeEventListener("focusin", N), w.removeEventListener("focusout", j), w !== y && y.removeEventListener("focusin", D), (oe = y.defaultView) == null || oe.removeEventListener("blur", M), clearTimeout(g), c = void 0, _(), J.disconnect();
      });
    });
    function p(v, h) {
      const y = new CustomEvent(dr, Bs), w = (C) => o("mountAutoFocus", C);
      v.addEventListener(dr, w), v.dispatchEvent(y), v.removeEventListener(dr, w), y.defaultPrevented || (Ql(ha(v), { select: !0 }), Ye() === h && Ct(v));
    }
    Nt(async (v) => {
      const h = a.value;
      let y = !1;
      if (v(() => {
        y = !0;
      }), await We(), !h || y) return;
      n.present !== !1 && i.add(u);
      const w = Ye();
      !h.contains(w) && n.present !== !1 && p(h, w), v(() => {
        const g = new CustomEvent(fr, Bs), _ = (F) => {
          o("unmountAutoFocus", F);
        };
        h.addEventListener(fr, _), s.focusLeftAtUnmount = To(h), h.dispatchEvent(g), h.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
          !g.defaultPrevented && !To(h) && Ct(w ?? document.body, { select: !0 }), h.removeEventListener(fr, _), i.remove(u), h.removeAttribute("data-focus-scope-unmounting"), s.focusLeftAtUnmount = void 0;
        }, 0);
      });
    }), fe(() => n.present, async (v, h) => {
      if (!rt) return;
      if (v === !1 && h === !0) {
        i.remove(u);
        return;
      }
      if (v !== !0 || h !== !1) return;
      i.add(u), await We();
      const y = a.value;
      if (!y) return;
      const w = Ye();
      y.contains(w) || p(y, w);
    });
    function f(v) {
      if (!n.loop && !n.trapped || u.paused || v.defaultPrevented) return;
      const h = v.key === "Tab" && !v.altKey && !v.ctrlKey && !v.metaKey, y = Ye();
      if (h && y) {
        const w = v.currentTarget, C = ha(w), [g, _] = Ns(w, C);
        if (!(g && _))
          y === w && v.preventDefault();
        else {
          const M = v.shiftKey ? [...C].reverse() : C;
          Hr(id(M, y), w) || (v.preventDefault(), n.loop && Ct(v.shiftKey ? _ : g, { select: !0 }));
        }
      }
    }
    return (v, h) => (b(), U(m(Te), {
      ref_key: "currentRef",
      ref: l,
      tabindex: "-1",
      "as-child": e.asChild,
      as: e.as,
      onKeydown: f
    }, {
      default: O(() => [ae(v.$slots, "default")]),
      _: 3
    }, 8, ["as-child", "as"]));
  }
}), cd = ch;
function dh(e) {
  return e ? "open" : "closed";
}
const dd = /* @__PURE__ */ new WeakMap(), fh = /* @__PURE__ */ new WeakSet();
function ph(e, t) {
  if (fh.delete(e)) return;
  const n = Ye();
  n && t && Zl(t, n) || dd.set(e, n && n !== n.ownerDocument.body ? n : null);
}
function fd(e) {
  return dd.get(e) ?? void 0;
}
function ga(e) {
  return [fd(e), e.triggerElement.value].find((t) => t == null ? void 0 : t.isConnected);
}
var vh = /* @__PURE__ */ me({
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
    const n = e, o = t, l = Cn(), { forwardRef: a, currentElement: r } = $e();
    return td(l, r), nd(l, r), l.titleId || (l.titleId = gn(void 0, "reka-dialog-title")), l.descriptionId || (l.descriptionId = gn(void 0, "reka-dialog-description")), ze(() => {
      l.contentElement = r;
    }), fe(l.open, (i) => {
      i && rt && ph(l, r.value);
    }, {
      immediate: !0,
      flush: "sync"
    }), Pt(() => {
      l.contentElement === r && (l.contentElement = ut());
    }), (i, s) => (b(), U(m(cd), {
      "as-child": "",
      loop: "",
      trapped: n.trapFocus,
      present: n.present,
      onMountAutoFocus: s[5] || (s[5] = (c) => o("openAutoFocus", c)),
      onUnmountAutoFocus: s[6] || (s[6] = (c) => o("closeAutoFocus", c))
    }, {
      default: O(() => [V(m(ud), ke({
        id: m(l).contentId,
        ref: m(a),
        as: e.as,
        "as-child": e.asChild,
        present: m(l).open.value && n.present,
        "disable-outside-pointer-events": e.disableOutsidePointerEvents,
        role: "dialog",
        "aria-describedby": m(l).descriptionId,
        "aria-labelledby": m(l).titleId,
        "data-state": m(dh)(m(l).open.value),
        "data-nested-dialog-open": m(l).nestedOpenDialogCount.value > 0 ? "" : void 0,
        style: { "--nested-dialogs": m(l).nestedOpenDialogCount.value }
      }, i.$attrs, {
        onDismiss: s[0] || (s[0] = (c) => m(l).onOpenChange(!1)),
        onEscapeKeyDown: s[1] || (s[1] = (c) => o("escapeKeyDown", c)),
        onFocusOutside: s[2] || (s[2] = (c) => o("focusOutside", c)),
        onInteractOutside: s[3] || (s[3] = (c) => o("interactOutside", c)),
        onPointerDownOutside: s[4] || (s[4] = (c) => o("pointerDownOutside", c))
      }), {
        default: O(() => [ae(i.$slots, "default")]),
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
}), pd = vh, mh = /* @__PURE__ */ me({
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
    const n = e, o = t, l = Cn(), a = Ci(!1);
    fe([
      () => n.present,
      l.overlayPresent,
      l.open
    ], ([d, p, f]) => {
      d ? p ? a.value = !0 : f && (a.value = !1) : a.value = !1;
    }, {
      immediate: !0,
      flush: "post"
    });
    const r = ja(o), { forwardRef: i, currentElement: s } = $e(), c = P(() => l.open.value && n.present ? s.value : void 0);
    $m(c);
    const u = P(() => {
      const { present: d, ...p } = n;
      return p;
    });
    return fe(() => n.present, (d, p) => {
      !d && p && !To(l.contentElement.value ?? null) && Ct(ga(l));
    }), (d, p) => (b(), U(pd, ke({
      ...u.value,
      ...m(r)
    }, {
      ref: m(i),
      present: e.present,
      "trap-focus": m(l).open.value,
      "disable-outside-pointer-events": n.disableOutsidePointerEvents,
      onCloseAutoFocus: p[0] || (p[0] = (f) => {
        f.defaultPrevented || (f.preventDefault(), m(To)(f.target) || m(Ct)(m(ga)(m(l))));
      }),
      onPointerDownOutside: p[1] || (p[1] = (f) => {
        const v = f.detail.originalEvent, h = v.button === 0 && v.ctrlKey === !0;
        (v.button === 2 || h) && f.preventDefault();
      }),
      onFocusOutside: p[2] || (p[2] = (f) => {
        f.preventDefault();
      })
    }), {
      default: O(() => [ae(d.$slots, "default")]),
      _: 3
    }, 16, [
      "present",
      "trap-focus",
      "disable-outside-pointer-events"
    ]));
  }
}), hh = mh, gh = /* @__PURE__ */ me({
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
    const n = e, l = ja(t);
    $e();
    const a = Cn(), r = R(!1), i = R(!1), s = P(() => {
      const { present: c, ...u } = n;
      return u;
    });
    return fe(() => n.present, (c, u) => {
      !c && u && (!r.value && !To(a.contentElement.value ?? null) && Ct(ga(a)), r.value = !1, i.value = !1);
    }), (c, u) => (b(), U(pd, ke({
      ...s.value,
      ...m(l)
    }, {
      present: e.present,
      "trap-focus": !1,
      "disable-outside-pointer-events": !1,
      onCloseAutoFocus: u[0] || (u[0] = (d) => {
        d.defaultPrevented || (!r.value && !m(To)(d.target) && m(Ct)(m(ga)(m(a))), d.preventDefault()), r.value = !1, i.value = !1;
      }),
      onInteractOutside: u[1] || (u[1] = (d) => {
        d.defaultPrevented || (r.value = !0, d.detail.originalEvent.type === "pointerdown" && (i.value = !0));
        const p = d.target;
        [m(a).triggerElement.value, m(fd)(m(a))].some((v) => v == null ? void 0 : v.contains(p)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && i.value && d.preventDefault();
      })
    }), {
      default: O(() => [ae(c.$slots, "default")]),
      _: 3
    }, 16, ["present"]));
  }
}), yh = gh, bh = /* @__PURE__ */ me({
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
    const n = e, o = t, l = Cn(), a = ja(o), { forwardRef: r } = $e(), i = P(() => n.forceMount || !l.unmountOnHide.value), s = P(() => !n.forceMount && !l.unmountOnHide.value), c = P(() => s.value ? "kept" : null), u = P(() => l.modal.value ? hh : yh);
    return (d, p) => (b(), U(m(No), {
      present: m(l).open.value,
      "force-mount": i.value
    }, {
      default: O(({ present: f }) => [kt((b(), U(Da(u.value), ke({
        ref: m(r),
        present: i.value ? f : !0
      }, {
        ...n,
        ...m(a),
        ...d.$attrs
      }), {
        default: O(() => [ae(d.$slots, "default")]),
        _: 3
      }, 16, ["present"])), [[
        m(rd),
        s.value ? f : !0,
        c.value
      ]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), wh = bh, _h = /* @__PURE__ */ me({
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
    const t = e, n = Cn(), o = Ci(t.present);
    return fe(() => t.present, (l) => o.value = l), fe(() => t.present || n.open.value, (l) => n.overlayPresent.value = l, { immediate: !0 }), $t(() => n.overlayPresent.value = !1), $e(), (l, a) => (b(), U(m(Te), {
      as: e.as,
      "as-child": e.asChild,
      "data-state": m(n).open.value ? "open" : "closed",
      style: { "pointer-events": "auto" },
      onPointerdown: a[0] || (a[0] = Xe(() => {
      }, [
        "left",
        "self",
        "prevent"
      ]))
    }, {
      default: O(() => [ae(l.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-state"
    ]));
  }
}), Ch = _h, xh = /* @__PURE__ */ me({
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
    const t = e, n = Cn(), { forwardRef: o } = $e(), l = P(() => t.forceMount || !n.unmountOnHide.value);
    return (a, r) => {
      var i;
      return (i = m(n)) != null && i.modal.value ? (b(), U(m(No), {
        key: 0,
        present: m(n).open.value,
        "force-mount": l.value
      }, {
        default: O(({ present: s }) => [kt(V(Ch, ke(a.$attrs, {
          ref: m(o),
          as: e.as,
          "as-child": e.asChild,
          present: l.value ? s : !0
        }), {
          default: O(() => [ae(a.$slots, "default")]),
          _: 3
        }, 16, [
          "as",
          "as-child",
          "present"
        ]), [[Dt, e.forceMount || m(n).unmountOnHide.value || s]])]),
        _: 3
      }, 8, ["present", "force-mount"])) : ee("v-if", !0);
    };
  }
}), Sh = xh, kh = /* @__PURE__ */ me({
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
    const t = e, n = Vo({}), o = P(() => {
      var a;
      return t.to ?? ((a = n.teleportTo) == null ? void 0 : a.value) ?? "body";
    }), l = /* @__PURE__ */ Lc();
    return Bo("portal", t, t), (a, r) => m(l) || e.forceMount ? (b(), U(ci, {
      key: 0,
      to: o.value,
      disabled: e.disabled,
      defer: e.defer
    }, [ae(a.$slots, "default")], 8, [
      "to",
      "disabled",
      "defer"
    ])) : ee("v-if", !0);
  }
}), vd = kh, Eh = /* @__PURE__ */ me({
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
    return (n, o) => (b(), U(m(vd), Bn(jn(t)), {
      default: O(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Oh = Eh, Ah = /* @__PURE__ */ me({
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
    const t = e, n = Cn();
    return Zc(n, "titleId"), $e(), (o, l) => (b(), U(m(Te), ke(t, { id: m(n).titleId }), {
      default: O(() => [ae(o.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), Hs = Ah;
const Ua = "data-reka-collection-item", md = `[${Ua}]`, Kr = "data-disabled";
function Ph(e) {
  return e.getAttribute(Kr) !== "";
}
function Th(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (n.nodeType === 1 && (n.hasAttribute(Ua) || n.querySelector(md))) return !0;
  }
  return !1;
}
function $h(e) {
  for (let t = 0; t < e.length; t++) if (e[t].nodeType === 1) return !0;
  return !1;
}
let Ks, Dl = !1;
function Ih(e) {
  const t = typeof MutationObserver > "u" ? void 0 : MutationObserver;
  if (t !== Ks && (Ks = t, Dl = !1, t))
    try {
      const n = e.ownerDocument, o = n.createElement("div"), l = new t(() => {
      });
      l.observe(o, { childList: !0 }), o.appendChild(n.createElement("div"));
      const a = l.takeRecords();
      l.disconnect(), Dl = a.length === 1 && a[0].addedNodes.length === 1;
    } catch {
      Dl = !1;
    }
  return Dl ? t : void 0;
}
function Rh(e, t) {
  let n = null, o = [], l = null, a = !1, r = null, i, s = null;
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
  function d(h) {
    for (let y = 0; y < h.length; y++) {
      const w = h[y];
      if (w.type === "attributes") {
        if (w.attributeName === Kr) {
          l = null;
          continue;
        }
      } else if (!Th(w.addedNodes) && !$h(w.removedNodes)) continue;
      c();
      return;
    }
  }
  function p(h) {
    const y = Fe(e.value), w = h.querySelectorAll(md), C = [];
    for (let g = 0; g < w.length; g++) y.has(w[g]) && C.push(w[g]);
    if (a = C.length === y.size, a) o = C;
    else {
      const g = new Set(C);
      o = [];
      for (const _ of y.keys()) g.has(_) || o.push(_);
      for (let _ = 0; _ < C.length; _++) o.push(C[_]);
    }
    n = o.map((g) => /* @__PURE__ */ Nn(y.get(g))), l = null;
  }
  function f() {
    const h = [];
    for (let y = 0; y < o.length; y++) Ph(o[y]) && h.push(n[y]);
    return h;
  }
  function v(h = !1) {
    const y = t.value;
    if (!y)
      return s && u(), [];
    const w = e.value.size, C = Ih(y);
    if (!C) {
      s && u(), p(y);
      const g = h ? n : f();
      return c(), g;
    }
    if (s !== y || i !== C)
      u(), i !== C && (r = new C(d), i = C), r.observe(y, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: [Ua, Kr]
      }), s = y;
    else {
      const g = r.takeRecords();
      g.length && d(g);
    }
    return (!n || n.length !== w) && p(y), h ? n.slice() : a ? (l ?? (l = f())).slice() : f();
  }
  return {
    getItems: v,
    invalidate: c,
    reset: u
  };
}
function hd() {
  const e = R(/* @__PURE__ */ new Map()), t = R(), n = Rh(e, t), o = (c, u = !1) => {
    if (!t.value) return;
    const d = e.value.get(c);
    return d && (u || d.ref.dataset.disabled !== "") ? d : void 0;
  }, l = /* @__PURE__ */ me({
    name: "CollectionSlot",
    inheritAttrs: !1,
    setup(c, { slots: u, attrs: d }) {
      const { primitiveElement: p, currentElement: f } = Vn();
      return fe(f, () => {
        t.value = f.value, n.reset();
      }), $t(() => {
        t.value === f.value && (t.value = void 0, n.reset());
      }), () => pt(Fs, {
        ref: p,
        ...d
      }, u);
    }
  });
  function a(c, u) {
    let d;
    function p() {
      d && (e.value.delete(d), n.invalidate(), d = void 0);
    }
    function f() {
      const v = c.value ?? void 0;
      v !== d && (p(), v && (d = Ar(v), e.value.set(d, {
        ref: v,
        get value() {
          return u();
        }
      }), n.invalidate()));
    }
    ze(f), Mn(f), $t(p);
  }
  const r = /* @__PURE__ */ me({
    name: "CollectionItem",
    inheritAttrs: !1,
    props: { value: { validator: () => !0 } },
    setup(c, { slots: u, attrs: d }) {
      const { primitiveElement: p, currentElement: f } = Vn();
      return Nt((v) => {
        if (f.value) {
          const h = Ar(f.value);
          e.value.set(h, {
            ref: f.value,
            value: c.value
          }), n.invalidate(), v(() => {
            e.value.delete(h), n.invalidate();
          });
        }
      }), () => pt(Fs, {
        ...d,
        [Ua]: "",
        ref: p
      }, u);
    }
  }), i = P(() => Array.from(e.value.values())), s = P(() => e.value.size);
  return {
    collectionRef: t,
    itemMap: e,
    order: n,
    registerItem: a,
    api: {
      getItems: n.getItems,
      getItem: o,
      reactiveItems: i,
      itemMapSize: s,
      CollectionSlot: l,
      CollectionItem: r
    }
  };
}
function Fh(e) {
  return pn(`${e}CollectionProvider`) ?? hd();
}
function jo(e = {}) {
  const { key: t = "", isProvider: n = !1 } = e, o = `${t}CollectionProvider`;
  let l;
  if (n) {
    l = hd(), Sl(o, l);
    const { order: d } = l;
    Do(d.reset);
  } else l = Fh(t);
  const { getItems: a, getItem: r, reactiveItems: i, itemMapSize: s, CollectionSlot: c, CollectionItem: u } = l.api;
  return {
    getItems: a,
    getItem: r,
    reactiveItems: i,
    itemMapSize: s,
    CollectionSlot: c,
    CollectionItem: u
  };
}
const zs = /* @__PURE__ */ new Set();
var gd = class {
  constructor(e, t) {
    qt(this, "strong");
    qt(this, "weak");
    /** The raw current key (single) or key set (multiple). */
    qt(this, "current");
    /** Tracked by readers that hold no cell. */
    qt(this, "currentRef");
    qt(this, "activeRef");
    /** Watches the source on first use (see `createKeyedSelector`). */
    qt(this, "pending");
    /** `true` while `update` runs, and the source a call made meanwhile asked for. */
    qt(this, "updating", !1);
    qt(this, "queued");
    this.multiple = e, arguments.length > 1 && this.start(t);
  }
  start(e) {
    this.current = e, this.currentRef = ut(e), this.activeRef = ut(this.isActive(e));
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
      ref: ut(this.matches(this.current, e)),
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
      const n = t ?? zs, o = e ?? zs;
      for (const l of n) o.has(l) || this.flip(l, !1);
      for (const l of o) n.has(l) || this.flip(l, !0);
    } else t !== e && (this.flip(t, !1), this.flip(e, this.matches(e, e)));
    this.currentRef.value = e, this.activeRef.value = this.isActive(e);
  }
};
function qh(e) {
  return yd(new gd(!1), e);
}
function yd(e, t, n) {
  const o = Mo();
  return e.pending = () => {
    let l = !1;
    const a = () => fe(t, (r) => {
      if (!l) {
        l = !0, e.start(r);
        return;
      }
      e.update(r), n == null || n(e.current);
    }, {
      flush: "sync",
      immediate: !0
    });
    o ? o.run(a) : a();
  }, e;
}
var bd = class {
  constructor(e) {
    qt(this, "key");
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
function Mh(e, t) {
  const n = new bd(e);
  return Mo() && Do(() => n.release()), () => n.key == null && !e.active ? !1 : n.read(t() ?? null);
}
var Dh = /* @__PURE__ */ me({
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
    return (o, l) => (b(), U(m(Te), {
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
      default: O(() => [ae(o.$slots, "default")]),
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
}), Oi = Dh, Lh = /* @__PURE__ */ me({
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
    const t = e, { primitiveElement: n, currentElement: o } = Vn(), l = P(() => t.checked ?? t.value);
    return fe(l, (a, r) => {
      if (!o.value) return;
      const i = o.value, s = window.HTMLInputElement.prototype, c = t.checked === void 0 ? "value" : "checked", d = Object.getOwnPropertyDescriptor(s, c).set;
      if (d && a !== r) {
        const p = new Event("input", { bubbles: !0 }), f = new Event("change", { bubbles: !0 });
        d.call(i, a ?? ""), i.dispatchEvent(p), i.dispatchEvent(f);
      }
    }, { flush: "post" }), (a, r) => (b(), U(Oi, ke({
      ref_key: "primitiveElement",
      ref: n
    }, {
      ...t,
      ...a.$attrs
    }, { as: "input" }), null, 16));
  }
}), Ws = Lh, Vh = /* @__PURE__ */ me({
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
    }] : typeof t.value == "object" && Array.isArray(t.value) ? t.value.flatMap((l, a) => l !== null && typeof l == "object" ? Object.entries(l).map(([r, i]) => ({
      name: `${t.name}[${a}][${r}]`,
      value: i
    })) : {
      name: `${t.name}[${a}]`,
      value: l
    }) : t.value !== null && typeof t.value == "object" && !Array.isArray(t.value) ? Object.entries(t.value).map(([l, a]) => ({
      name: `${t.name}[${l}]`,
      value: a
    })) : []);
    return (l, a) => n.value ? (b(), U(Ws, ke({ key: e.name }, {
      ...t,
      ...l.$attrs
    }, {
      name: e.name,
      value: e.value
    }), null, 16, ["name", "value"])) : (b(!0), $(pe, { key: 1 }, Ve(o.value, (r) => (b(), U(Ws, ke({ key: r.name }, { ref_for: !0 }, {
      ...t,
      ...l.$attrs
    }, {
      name: r.name,
      value: r.value
    }), null, 16, ["name", "value"]))), 128));
  }
}), Ai = Vh;
function ea(e, t, n) {
  return e === void 0 ? !1 : Array.isArray(e) ? e.some((o) => yo(o, t, n)) : yo(e, t, n);
}
function yo(e, t, n) {
  return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? (e == null ? void 0 : e[n]) === (t == null ? void 0 : t[n]) : $n(e, t);
}
const Bh = /* @__PURE__ */ new Set([
  "[object Object]",
  "[object Array]",
  "[object Map]",
  "[object Set]"
]);
function ta(e, t, n) {
  if (e === null || typeof e != "object" || t.has(e)) return !0;
  const o = Object.prototype.toString.call(e);
  if (!Bh.has(o) || n && !Tn(e)) return !1;
  if (t.add(e), o === "[object Map]") {
    for (const [a, r] of e) if (!ta(a, t, n) || !ta(r, t, n)) return !1;
    return !0;
  }
  const l = o === "[object Object]" ? Object.values(e) : e;
  for (const a of l) if (!ta(a, t, n)) return !1;
  return !0;
}
function Gs(e, t, n) {
  if (e === void 0) return null;
  if (typeof t != "function") {
    if (typeof t == "string") {
      if (typeof e == "string") return n ? `s:${e}` : void 0;
      if (n && e !== null && typeof e == "object" && !Tn(e)) return;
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
      return ta(e, /* @__PURE__ */ new Set(), n) ? `h:${Lr(e)}` : void 0;
    } catch {
      return;
    }
  }
}
var Nh = class {
  constructor(e, t) {
    qt(this, "selector");
    /** `false` while the model holds a value without an exact key. */
    qt(this, "keyed");
    if (this.model = e, this.by = t, typeof t == "function" || !rt) return;
    const n = this.selector = new gd(!0);
    yd(n, () => this.modelKeys(), (l) => {
      this.keyed.value = l !== null;
    });
    const o = n.pending;
    n.pending = () => {
      o(), this.keyed = ut(n.current !== null);
    };
  }
  /** The model's keys, or `null` when one of its values has no exact key. */
  modelKeys() {
    const e = this.model(), t = /* @__PURE__ */ new Set();
    for (const n of Array.isArray(e) ? e : [e]) {
      const o = Gs(n, this.by, !0);
      if (o === void 0) return null;
      o !== null && t.add(o);
    }
    return t;
  }
  /** A reader's hold for `isSelected`; `release()` it when the reader unmounts. */
  createHold() {
    return this.selector && new bd(this.selector);
  }
  /** Tracked: whether `value` is (part of) the selection, matched with `by`. */
  isSelected(e, t) {
    const n = this.selector;
    if (!n) return ea(this.model(), e, this.by);
    if (n.init(), !this.keyed.value)
      return t == null || t.release(), ea(this.model(), e, this.by);
    if ((t == null ? void 0 : t.key) == null && !n.active) return !1;
    const o = Gs(e, this.by, !1);
    return o === null ? (t == null || t.release(), !1) : o === void 0 ? (t == null || t.release(), ea(this.model(), e, this.by)) : t ? t.read(o) : n.is(o);
  }
};
const jh = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function Uh(e, t) {
  return t !== "rtl" ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
function Hh(e, t, n) {
  const o = Uh(e.key, n);
  if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(o)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(o)))
    return jh[o];
}
const [Ha, Kh] = /* @__PURE__ */ ot("ListboxRoot"), [zh, wd] = /* @__PURE__ */ ot("ListboxHighlightScroll");
var Wh = /* @__PURE__ */ me({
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
    const o = e, l = n, { multiple: a, max: r, highlightOnHover: i, loop: s, orientation: c, disabled: u, selectionBehavior: d, dir: p } = an(o), { getItems: f, getItem: v } = jo({ isProvider: !0 }), { handleTypeaheadSearch: h } = Nm(), { primitiveElement: y, currentElement: w } = Vn(), C = Im(), g = xi(p), _ = zh(null);
    wd({
      suppressHighlightScroll: R(!1),
      onHighlightScrollRequest: () => {
      }
    });
    const F = Si(w), M = R(), N = R(!1), j = R(!0), S = /* @__PURE__ */ ln(o, "modelValue", l, {
      defaultValue: o.defaultValue ?? (a.value ? [] : void 0),
      passive: o.modelValue === void 0,
      deep: !0
    }), D = new Nh(() => S.value, o.by), J = ld({ modelValue: () => S.value });
    function H(W) {
      return !a.value || !r.value || W.length <= r.value ? !1 : (l("invalid", W[r.value]), !0);
    }
    function re(W) {
      if (o.multiple) {
        const le = Array.isArray(S.value) ? [...S.value] : [], se = le.findIndex((ge) => yo(ge, W, o.by));
        if (o.selectionBehavior === "toggle" && se === -1 && H([...le, W])) return !1;
        N.value = !0, o.selectionBehavior === "toggle" ? (se === -1 ? le.push(W) : le.splice(se, 1), S.value = le) : (S.value = [W], M.value = W);
      } else
        N.value = !0, o.selectionBehavior === "toggle" && yo(S.value, W, o.by) ? S.value = void 0 : S.value = W;
      return setTimeout(() => {
        N.value = !1;
      }, 1), !0;
    }
    const oe = R(null), L = qh(() => oe.value), T = R(null), k = R(!1), I = R(!1);
    let Z = 0, K;
    const ye = /* @__PURE__ */ Jl(), be = /* @__PURE__ */ Jl(), je = /* @__PURE__ */ Jl();
    function Me() {
      return f().map((W) => W.ref);
    }
    function Pe(W, le = !0, se) {
      if (!W) return;
      oe.value = W;
      const ge = (_ == null ? void 0 : _.suppressHighlightScroll.value) ?? !1;
      (se ?? j.value) && (ge ? oe.value.focus({ preventScroll: !0 }) : oe.value.focus()), ge ? _ == null || _.onHighlightScrollRequest(le ? () => {
        const Re = oe.value;
        Re != null && Re.isConnected && Re.scrollIntoView({ block: "nearest" });
      } : void 0) : le && oe.value.scrollIntoView({ block: "nearest" });
      const Ee = v(W);
      l("highlight", Ee);
    }
    function He() {
      Z++, K = void 0;
    }
    function Se(W) {
      var Ht;
      if (Z !== W) return;
      const le = K;
      if (!le || le.token !== W) return;
      K = void 0;
      const se = w.value, ge = Ye(), Ee = !ge || ge === document.body || ge === document.documentElement, Re = !!le.activeElement && le.selectedElement.contains(le.activeElement);
      if (k.value || u.value || !j.value || !(se != null && se.isConnected) || !Ee || !Re || le.selectedElement.isConnected || oe.value && oe.value !== le.selectedElement) return;
      const Le = f(), Ze = le.candidates.findIndex((Ft) => Ft.ref === le.selectedElement);
      if (Ze === -1) return;
      (T.value === le.selectedElement || !((Ht = T.value) != null && Ht.isConnected)) && (T.value = null);
      const bt = (Ft) => {
        const It = Le.find((Y) => yo(Y.value, Ft.value, o.by));
        return It != null && It.ref.isConnected ? It : void 0;
      }, tt = [...le.candidates.slice(Ze + 1), ...le.candidates.slice(0, Ze).reverse()];
      let Qe;
      for (const Ft of tt) {
        const It = bt(Ft);
        if (It) {
          Qe = It;
          break;
        }
      }
      Qe && Pe(Qe.ref);
    }
    function ve(W, le) {
      const se = ++Z;
      K = void 0;
      const ge = Ye(), Ee = !!ge && W.contains(ge), Re = Ee && !k.value && !u.value && j.value && (W != null && W.isConnected) ? f(!0) : [], Le = Ee && Re.some((bt) => bt.ref === W) ? {
        token: se,
        selectedElement: W,
        candidates: Re.map((bt) => ({
          ref: bt.ref,
          value: bt.value
        })),
        activeElement: ge
      } : void 0;
      if (!le()) {
        Z === se && (K = void 0, Pe(W));
        return;
      }
      if (Z !== se) return;
      const Ze = Ye() !== ge;
      Ze || Pe(W), Le && !Ze && Z === se && (K = Le, We(() => Se(se)));
    }
    function Ie(W, le = {}) {
      const se = le.focus === !1 ? !1 : void 0;
      if (k.value) je.trigger({
        value: W,
        focus: se
      });
      else {
        const ge = f().find((Ee) => yo(Ee.value, W, o.by));
        ge && Pe(ge.ref, !0, se);
      }
    }
    function st(W) {
      if (oe.value && oe.value.isConnected) {
        if (W.ctrlKey || W.metaKey || W.altKey) return;
        W.preventDefault(), W.stopPropagation(), I.value || oe.value.click();
      }
    }
    function qe(W) {
      if (j.value) {
        if (N.value = !0, k.value) be.trigger(W);
        else {
          const le = W.altKey || W.ctrlKey || W.metaKey;
          if (le && W.key === "a" && a.value) {
            const se = f(), ge = se.map((Re) => Re.value);
            W.preventDefault(), H(ge) || (S.value = [...ge]);
            const Ee = se.at(-1);
            Ee && Pe(Ee.ref);
          } else if (!le && W.key.length === 1) {
            const se = h(W.key, f());
            se && Pe(se);
          }
        }
        setTimeout(() => {
          N.value = !1;
        }, 1);
      }
    }
    function x() {
      I.value = !0;
    }
    function E() {
      We(() => {
        I.value = !1;
      });
    }
    function B() {
      We(() => {
        const W = new KeyboardEvent("keydown", { key: "PageUp" });
        ue(W);
      });
    }
    function te(W) {
      He();
      const le = oe.value;
      le != null && le.isConnected && (T.value = le), oe.value = null, l("leave", W);
    }
    async function Q(W) {
      const le = W.relatedTarget || W.target;
      await We();
      const se = w.value;
      oe.value && se && !se.contains(le) && !se.contains(Ye()) && te(W);
    }
    function X(W) {
      var se, ge;
      He();
      const le = new CustomEvent("listbox.entryFocus", {
        bubbles: !1,
        cancelable: !0
      });
      if ((se = W.currentTarget) == null || se.dispatchEvent(le), l("entryFocus", le), !le.defaultPrevented)
        if (T.value) Pe(T.value);
        else {
          const Ee = (ge = Me()) == null ? void 0 : ge[0];
          Pe(Ee);
        }
    }
    function ce(W) {
      const le = f(!0).map((Re) => Re.ref), se = W === "next" ? le.at(-1) : le[0];
      if (!se) return !1;
      const ge = Number(se.getAttribute("aria-posinset")), Ee = Number(se.getAttribute("aria-setsize"));
      return W === "next" ? ge === Ee : ge === 1;
    }
    function ue(W) {
      const le = Hh(W, c.value, g.value);
      if (!le) return;
      let se = Me();
      if (oe.value) {
        if (le === "last") se.reverse();
        else if (le === "prev" || le === "next") {
          le === "prev" && se.reverse();
          const ge = se.indexOf(oe.value), Ee = s.value && ge === se.length - 1;
          if (Ee && k.value) {
            if (ce(le)) {
              const Re = le === "next" ? C.HOME : C.END;
              return be.trigger(new KeyboardEvent("keydown", {
                key: Re,
                shiftKey: W.shiftKey
              }));
            }
            se = [];
          } else se = Ee ? se.slice(0, 1) : se.slice(ge + 1);
        }
        ie(W, se[0]);
      }
      if (se.length) {
        const ge = !oe.value && le === "prev" ? se.length - 1 : 0;
        Pe(se[ge]);
      }
      if (k.value) return be.trigger(W);
    }
    function ie(W, le) {
      var ge, Ee, Re;
      if (!(k.value || o.selectionBehavior !== "replace" || !a.value || !Array.isArray(S.value) || (W.altKey || W.ctrlKey || W.metaKey) && !W.shiftKey) && W.shiftKey) {
        const Le = f().filter((tt) => tt.ref.dataset.disabled !== "");
        let Ze = (ge = Le.find((tt) => tt.ref === le)) == null ? void 0 : ge.value;
        if (W.key === C.END ? Ze = (Ee = Le.at(-1)) == null ? void 0 : Ee.value : W.key === C.HOME && (Ze = (Re = Le[0]) == null ? void 0 : Re.value), Ze === void 0 || M.value === void 0) return;
        const bt = Rv(Le.map((tt) => tt.value), M.value, Ze);
        H(bt) || (S.value = bt);
      }
    }
    function ne(W, le = !0) {
      return Ce(W, le, !1);
    }
    async function Ce(W, le, se, ge) {
      if (rt && (await We(), !(ge != null && ge())))
        if (k.value) ye.trigger({
          event: W,
          scroll: le,
          keepFocus: se,
          isStale: ge
        });
        else {
          const Ee = Me(), Re = Ee.find((Ze) => Ze.dataset.state === "checked"), Le = le ? void 0 : !1;
          Re ? Pe(Re, le, Le) : Ee.length && Pe(Ee[0], le, Le);
        }
    }
    let de = !1, xe = 0;
    fe(S, () => {
      var W;
      if (!N.value) {
        const le = de;
        de = !0;
        const se = le && !!o.keepFocusOnValueChange && !((W = w.value) != null && W.contains(Ye())), ge = o.keepFocusOnValueChange ? ++xe : void 0, Ee = ge === void 0 ? void 0 : () => ge !== xe;
        We(() => {
          Ee != null && Ee() || Ce(void 0, le && !se, se, Ee);
        });
      }
    }, {
      immediate: !0,
      deep: !0
    }), t({
      highlightedElement: oe,
      highlightItem: Ie,
      highlightFirstItem: B,
      highlightSelected: ne,
      getItems: f
    });
    const we = Kh({
      modelValue: S,
      onValueChange: re,
      onSelection: ve,
      multiple: a,
      max: r,
      exceedsMax: H,
      orientation: c,
      dir: g,
      disabled: u,
      highlightOnHover: i,
      loop: s,
      highlightedElement: oe,
      highlight: L,
      selection: D,
      isVirtual: k,
      virtualFocusHook: ye,
      virtualKeydownHook: be,
      virtualHighlightHook: je,
      by: o.by,
      firstValue: M,
      selectionBehavior: d,
      focusable: j,
      onLeave: te,
      onEnter: X,
      changeHighlight: Pe,
      onKeydownEnter: st,
      onKeydownNavigation: ue,
      onKeydownTypeAhead: qe,
      onCompositionStart: x,
      onCompositionEnd: E,
      highlightFirstItem: B
    });
    return Bo("listbox", we, o, w), (W, le) => (b(), U(m(Te), {
      ref_key: "primitiveElement",
      ref: y,
      as: e.as,
      "as-child": e.asChild,
      dir: m(g),
      "data-disabled": m(u) ? "" : void 0,
      onPointerleave: te,
      onFocusout: Q
    }, {
      default: O(() => [ae(W.$slots, "default", Bn(jn(m(J)()))), m(F) && e.name ? (b(), U(m(Ai), {
        key: 0,
        name: e.name,
        value: m(S),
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
}), Gh = Wh, Yh = /* @__PURE__ */ me({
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
    const { CollectionSlot: t } = jo(), n = Ha(), o = Dc(!1, 10), l = P(() => n.focusable.value && !n.highlightedElement.value ? "0" : "-1");
    return (a, r) => (b(), U(m(t), null, {
      default: O(() => [V(m(Te), {
        role: "listbox",
        as: e.as,
        "as-child": e.asChild,
        tabindex: l.value,
        "aria-orientation": m(n).orientation.value,
        "aria-multiselectable": !!m(n).multiple.value,
        "data-orientation": m(n).orientation.value,
        onMousedown: r[0] || (r[0] = Xe((i) => o.value = !0, ["left"])),
        onFocus: r[1] || (r[1] = (i) => {
          m(o) || m(n).onEnter(i);
        }),
        onKeydown: [
          r[2] || (r[2] = ct((i) => {
            m(n).orientation.value === "vertical" && (i.key === "ArrowLeft" || i.key === "ArrowRight") || m(n).orientation.value === "horizontal" && (i.key === "ArrowUp" || i.key === "ArrowDown") || (i.preventDefault(), m(n).focusable.value && m(n).onKeydownNavigation(i));
          }, [
            "down",
            "up",
            "left",
            "right",
            "home",
            "end"
          ])),
          ct(m(n).onKeydownEnter, ["enter"]),
          m(n).onKeydownTypeAhead
        ]
      }, {
        default: O(() => [ae(a.$slots, "default")]),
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
}), Jh = Yh, Xh = /* @__PURE__ */ me({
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
    const n = e, l = /* @__PURE__ */ ln(n, "modelValue", t, {
      defaultValue: "",
      passive: n.modelValue === void 0
    }), a = Ha(), { primitiveElement: r, currentElement: i } = Vn(), s = P(() => n.disabled || a.disabled.value || !1), c = R();
    bc(() => {
      var g;
      return c.value = (g = a.highlightedElement.value) == null ? void 0 : g.id;
    }), ze(() => {
      a.focusable.value = !1, setTimeout(() => {
        var g;
        n.autoFocus && ((g = i.value) == null || g.focus());
      }, 1);
    }), Pt(() => {
      a.focusable.value = !0;
    });
    const { isComposing: u, shouldDeferInput: d, handleCompositionStart: p, handleCompositionUpdate: f, handleCompositionEnd: v } = Hc((g) => {
      l.value = g.target.value, a.onCompositionEnd(), a.highlightFirstItem();
    });
    function h() {
      a.onCompositionStart(), p();
    }
    function y(g) {
      d.value || (l.value = g.target.value, a.highlightFirstItem());
    }
    function w(g) {
      u.value || (g.preventDefault(), a.onKeydownNavigation(g));
    }
    function C(g) {
      u.value || a.onKeydownEnter(g);
    }
    return (g, _) => (b(), U(m(Te), {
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
      onKeydown: [ct(w, [
        "down",
        "up",
        "home",
        "end"
      ]), ct(C, ["enter"])],
      onInput: y,
      onCompositionstart: h,
      onCompositionupdate: m(f),
      onCompositionend: m(v)
    }, {
      default: O(() => [ae(g.$slots, "default", { modelValue: m(l) })]),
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
}), Zh = Xh;
const [G_, Qh] = /* @__PURE__ */ ot("ListboxGroup");
var eg = /* @__PURE__ */ me({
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
    const t = e, n = Qh({ id: gn(void 0, "reka-listbox-group") });
    return (o, l) => (b(), U(m(Te), ke({ role: "group" }, t, { "aria-labelledby": m(n).id }), {
      default: O(() => [ae(o.$slots, "default")]),
      _: 3
    }, 16, ["aria-labelledby"]));
  }
}), tg = eg;
const ng = "listbox.select", [og, lg] = /* @__PURE__ */ ot("ListboxItem");
var ag = /* @__PURE__ */ me({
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
    const n = e, o = t, l = gn(void 0, "reka-listbox-item"), { CollectionItem: a } = jo(), { forwardRef: r, currentElement: i } = $e(), s = Ha();
    Gc(s, n, i);
    const c = P(s.highlight ? Mh(s.highlight, () => i.value) : () => i.value != null && i.value === s.highlightedElement.value), u = s.selection, d = u == null ? void 0 : u.createHold();
    d && Do(() => d.release());
    const p = P(() => u ? u.isSelected(n.value, d) : ea(s.modelValue.value, n.value, s.by)), f = P(() => s.disabled.value || n.disabled);
    $t(() => {
      !s.isVirtual.value && s.highlightedElement.value === i.value && (s.highlightedElement.value = null);
    });
    async function v(y) {
      if (o("select", y), y != null && y.defaultPrevented) return;
      const w = i.value;
      w && !f.value && y && s.onSelection(w, () => s.onValueChange(n.value));
    }
    function h(y) {
      const w = {
        originalEvent: y,
        value: n.value
      };
      wi(ng, v, w);
    }
    return lg({ isSelected: p }), (y, w) => (b(), U(m(a), { value: e.value }, {
      default: O(() => [yi([
        c.value,
        p.value,
        f.value,
        m(s).focusable.value,
        ...Object.entries(y.$attrs).flat()
      ], () => V(m(Te), ke({ id: m(l) }, y.$attrs, {
        ref: m(r),
        role: "option",
        tabindex: m(s).focusable.value ? c.value ? "0" : "-1" : -1,
        "aria-selected": p.value,
        "aria-disabled": f.value || void 0,
        as: e.as,
        "as-child": e.asChild,
        disabled: f.value ? "" : void 0,
        "data-disabled": f.value ? "" : void 0,
        "data-highlighted": c.value ? "" : void 0,
        "data-state": p.value ? "checked" : "unchecked",
        onClick: h,
        onKeydown: ct(Xe(h, ["prevent"]), ["space"]),
        onPointermove: w[0] || (w[0] = () => {
          m(s).highlightedElement.value !== m(i) && m(s).highlightOnHover.value && m(s).changeHighlight(m(i), !1, !1);
        })
      }), {
        default: O(() => [ae(y.$slots, "default", { selected: p.value })]),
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
}), rg = ag, ig = /* @__PURE__ */ me({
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
    const { forwardRef: t } = $e(), n = og();
    return (o, l) => (b(), U(m(No), { present: e.forceMount || m(n).isSelected.value }, {
      default: O(() => [V(m(Te), {
        ref: m(t),
        "aria-hidden": "true",
        "data-state": m(n).isSelected.value ? "checked" : "unchecked",
        as: e.as,
        "as-child": e.asChild
      }, {
        default: O(() => [ae(o.$slots, "default")]),
        _: 3
      }, 8, [
        "data-state",
        "as",
        "as-child"
      ])]),
      _: 3
    }, 8, ["present"]));
  }
}), sg = ig;
const _d = /* @__PURE__ */ ot("PopperRoot"), Ys = /* @__PURE__ */ new Map();
function Cd(e) {
  let t = Ys.get(e);
  return t || (t = /* @__PURE__ */ ot(`PopperRoot (${e})`), Ys.set(e, t)), t;
}
function xd(e) {
  return (e ? Cd(e) : _d)[0]();
}
function ug(e, t) {
  _d[1](e), t && Cd(t)[1](e);
}
var cg = /* @__PURE__ */ me({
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
    const t = e, { forwardRef: n, currentElement: o } = $e(), l = xd(t.scope);
    return hi(() => {
      l.onAnchorChange(t.reference ?? o.value);
    }), (a, r) => (b(), U(m(Te), {
      ref: m(n),
      as: e.as,
      "as-child": e.asChild
    }, {
      default: O(() => [ae(a.$slots, "default")]),
      _: 3
    }, 8, ["as", "as-child"]));
  }
}), dg = cg;
const [Y_, fg] = /* @__PURE__ */ ot("PopperContent");
function pg(e) {
  return e !== null;
}
function vg(e) {
  return {
    name: "transformOrigin",
    options: e,
    fn(t) {
      var w, C, g;
      const { placement: n, rects: o, middlewareData: l } = t, r = ((w = l.arrow) == null ? void 0 : w.centerOffset) !== 0, i = r ? 0 : e.arrowWidth, s = r ? 0 : e.arrowHeight, [c, u] = zr(n), d = {
        start: e.dir === "rtl" ? "100%" : "0%",
        center: "50%",
        end: e.dir === "rtl" ? "0%" : "100%"
      }[u], p = {
        start: "0%",
        center: "50%",
        end: "100%"
      }[u], f = (((C = l.arrow) == null ? void 0 : C.x) ?? 0) + i / 2, v = (((g = l.arrow) == null ? void 0 : g.y) ?? 0) + s / 2;
      let h = "", y = "";
      return c === "bottom" ? (h = r ? d : `${f}px`, y = `${-s}px`) : c === "top" ? (h = r ? d : `${f}px`, y = `${o.floating.height + s}px`) : c === "right" ? (h = `${-s}px`, y = r ? p : `${v}px`) : c === "left" && (h = `${o.floating.width + s}px`, y = r ? p : `${v}px`), { data: {
        x: h,
        y
      } };
    }
  };
}
function zr(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
const mg = ["top", "right", "bottom", "left"], ro = Math.min, In = Math.max, ya = Math.round, Ll = Math.floor, Rn = (e) => ({
  x: e,
  y: e
}), hg = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Pi(e, t, n) {
  return In(e, ro(t, n));
}
function yn(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function io(e) {
  return e.split("-")[0];
}
function Uo(e) {
  return e.split("-")[1];
}
function Ti(e) {
  return e === "x" ? "y" : "x";
}
function ba(e) {
  return e === "y" ? "height" : "width";
}
function zt(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function $i(e) {
  return Ti(zt(e));
}
function gg(e, t, n) {
  n === void 0 && (n = !1);
  const o = Uo(e), l = $i(e), a = ba(l);
  let r = l === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[a] > t.floating[a] && (r = wa(r)), [r, wa(r)];
}
function yg(e) {
  const t = wa(e);
  return [Wr(e), t, Wr(t)];
}
function Wr(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function bg(e, t, n) {
  return zt(e) === "y" ? t !== !!n ? ["left", "right"] : ["right", "left"] : t ? ["top", "bottom"] : ["bottom", "top"];
}
function wg(e, t, n, o) {
  const l = Uo(e);
  let a = bg(e, n === "start", o);
  return l && (a = a.map((r) => r + "-" + l), t && (a = a.concat(a.map(Wr)))), a;
}
function wa(e) {
  const t = io(e);
  return hg[t] + e.slice(t.length);
}
function _g(e) {
  var t, n, o, l;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (l = e.left) != null ? l : 0
  };
}
function Sd(e) {
  return typeof e != "number" ? _g(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function _a(e) {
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
function Js(e, t, n) {
  let {
    reference: o,
    floating: l
  } = e;
  const a = zt(t), r = $i(t), i = ba(a), s = ba(r), c = io(t), u = Uo(t), d = o[s] / 2 - l[s] / 2;
  return {
    [a]: c === "top" || c === "left" ? o[a] - l[i] : o[a] + o[i],
    [r]: o[r] + o[s] / 2 - l[s] / 2 + (u ? d * (u === "end" ? 1 : -1) * (n && a === "y" ? -1 : 1) : 0)
  };
}
async function Cg(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: o,
    y: l,
    platform: a,
    rects: r,
    elements: i,
    strategy: s
  } = e, {
    boundary: c = "clippingAncestors",
    rootBoundary: u = "viewport",
    elementContext: d = "floating",
    altBoundary: p = !1,
    padding: f = 0
  } = yn(t, e), v = Sd(f), y = i[p ? d === "floating" ? "reference" : "floating" : d], w = _a(await a.getClippingRect({
    element: (n = await (a.isElement == null ? void 0 : a.isElement(y))) == null || n ? y : y.contextElement || await (a.getDocumentElement == null ? void 0 : a.getDocumentElement(i.floating)),
    boundary: c,
    rootBoundary: u,
    strategy: s
  })), C = d === "floating" ? {
    x: o,
    y: l,
    width: r.floating.width,
    height: r.floating.height
  } : r.reference, g = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(i.floating)), _ = _a(a.convertOffsetParentRelativeRectToViewportRelativeRect ? await a.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: i,
    rect: C,
    offsetParent: g,
    strategy: s
  }) : C), F = C.width ? _.width / C.width : 0, M = C.height ? _.height / C.height : 0, N = await (a.isElement == null ? void 0 : a.isElement(g)) && await (a.getScale == null ? void 0 : a.getScale(g)) || {
    x: F || M || 1,
    y: M || F || 1
  };
  return {
    top: (w.top - _.top + v.top) / N.y,
    bottom: (_.bottom - w.bottom + v.bottom) / N.y,
    left: (w.left - _.left + v.left) / N.x,
    right: (_.right - w.right + v.right) / N.x
  };
}
const xg = 50, Sg = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: l = "absolute",
    middleware: a = [],
    platform: r
  } = n, i = r.detectOverflow ? r : {
    ...r,
    detectOverflow: Cg
  }, s = await (r.isRTL == null ? void 0 : r.isRTL(t));
  let c = await r.getElementRects({
    reference: e,
    floating: t,
    strategy: l
  }), {
    x: u,
    y: d
  } = Js(c, o, s), p = o, f = 0;
  const v = {};
  for (let h = 0; h < a.length; h++) {
    const y = a[h];
    if (!y)
      continue;
    const {
      name: w,
      fn: C
    } = y, {
      x: g,
      y: _,
      data: F,
      reset: M
    } = await C({
      x: u,
      y: d,
      initialPlacement: o,
      placement: p,
      strategy: l,
      middlewareData: v,
      rects: c,
      platform: i,
      elements: {
        reference: e,
        floating: t
      }
    });
    u = g ?? u, d = _ ?? d, v[w] = {
      ...v[w],
      ...F
    }, M && f < xg && (f++, typeof M == "object" && (M.placement && (p = M.placement), M.rects && (c = M.rects === !0 ? await r.getElementRects({
      reference: e,
      floating: t,
      strategy: l
    }) : M.rects), {
      x: u,
      y: d
    } = Js(c, p, s)), h = -1);
  }
  return {
    x: u,
    y: d,
    placement: p,
    strategy: l,
    middlewareData: v
  };
}, kg = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      placement: n,
      rects: o,
      platform: l,
      elements: a,
      middlewareData: r
    } = t, {
      element: i,
      padding: s = 0
    } = yn(e, t) || {};
    if (i == null)
      return {};
    const c = Sd(s), u = $i(n), d = ba(u), p = await l.getDimensions(i), f = u === "y", v = f ? "top" : "left", h = f ? "bottom" : "right", y = f ? "clientHeight" : "clientWidth", w = o.reference[d] + o.reference[u] - t[u] - o.floating[d], C = t[u] - o.reference[u], g = await (l.getOffsetParent == null ? void 0 : l.getOffsetParent(i));
    let _ = g ? g[y] : 0;
    (!_ || !await (l.isElement == null ? void 0 : l.isElement(g))) && (_ = a.floating[y] || o.floating[d]);
    const F = w / 2 - C / 2, M = _ / 2 - p[d] / 2 - 1, N = ro(c[v], M), j = ro(c[h], M), S = _ - p[d] - j, D = _ / 2 - p[d] / 2 + F, J = Pi(N, D, S), H = !r.arrow && Uo(n) != null && D !== J && o.reference[d] / 2 - (D < N ? N : j) - p[d] / 2 < 0, re = H ? D < N ? D - N : D - S : 0;
    return {
      [u]: t[u] + re,
      data: {
        [u]: J,
        centerOffset: D - J - re,
        ...H && {
          alignmentOffset: re
        }
      },
      reset: H
    };
  }
}), Eg = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, o;
      const {
        placement: l,
        middlewareData: a,
        rects: r,
        initialPlacement: i,
        platform: s,
        elements: c
      } = t, {
        mainAxis: u = !0,
        crossAxis: d = !0,
        fallbackPlacements: p,
        fallbackStrategy: f = "bestFit",
        fallbackAxisSideDirection: v = "none",
        flipAlignment: h = !0,
        ...y
      } = yn(e, t);
      if ((n = a.arrow) != null && n.alignmentOffset)
        return {};
      const w = io(l), C = zt(i), g = io(i) === i, _ = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), F = p || (g || !h ? [wa(i)] : yg(i)), M = v !== "none";
      !p && M && F.push(...wg(i, h, v, _));
      const N = [i, ...F], j = await s.detectOverflow(t, y), S = [];
      let D = ((o = a.flip) == null ? void 0 : o.overflows) || [];
      if (u && S.push(j[w]), d) {
        const oe = gg(l, r, _);
        S.push(j[oe[0]], j[oe[1]]);
      }
      if (D = [...D, {
        placement: l,
        overflows: S
      }], !S.every((oe) => oe <= 0)) {
        var J, H;
        const oe = (((J = a.flip) == null ? void 0 : J.index) || 0) + 1, L = N[oe];
        if (L && (!(d === "alignment" ? C !== zt(L) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        D.every((I) => zt(I.placement) === C ? I.overflows[0] > 0 : !0)))
          return {
            data: {
              index: oe,
              overflows: D
            },
            reset: {
              placement: L
            }
          };
        let T = (H = D.filter((k) => k.overflows[0] <= 0).sort((k, I) => k.overflows[1] - I.overflows[1])[0]) == null ? void 0 : H.placement;
        if (!T)
          if (f === "bestFit") {
            var re;
            T = (re = D.filter((k) => {
              const I = zt(k.placement);
              return !M || I === C || // Create a bias to the `y` side axis due to horizontal
              // reading directions favoring greater width.
              I === "y";
            }).map((k) => [k.placement, k.overflows.reduce((I, Z) => I + (Z > 0 ? Z : 0), 0)]).sort((k, I) => k[1] - I[1])[0]) == null ? void 0 : re[0];
          } else f === "initialPlacement" && (T = i);
        if (l !== T)
          return {
            reset: {
              placement: T
            }
          };
      }
      return {};
    }
  };
};
function Og(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function Ag(e) {
  return mg.some((t) => e[t] >= 0);
}
const Pg = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: n,
        platform: o
      } = t, {
        strategy: l = "referenceHidden",
        ...a
      } = yn(e, t), r = l === "escaped", i = await o.detectOverflow(t, {
        ...a,
        ...r ? {
          altBoundary: !0
        } : {
          elementContext: "reference"
        }
      }), s = Og(i, r ? n.floating : n.reference);
      return {
        data: {
          [l + "Offsets"]: s,
          [l]: Ag(s)
        }
      };
    }
  };
}, kd = /* @__PURE__ */ new Set(["left", "top"]);
async function Tg(e, t) {
  const {
    placement: n,
    platform: o,
    elements: l
  } = e, a = await (o.isRTL == null ? void 0 : o.isRTL(l.floating)), r = io(n), i = Uo(n), s = zt(n) === "y", c = kd.has(r) ? -1 : 1, u = a && s ? -1 : 1, d = yn(t, e);
  let p, f = 0, v;
  return typeof d == "number" ? p = d : (p = d.mainAxis || 0, f = d.crossAxis || 0, v = d.alignmentAxis), i && typeof v == "number" && (f = i === "end" ? v * -1 : v), s ? {
    x: f * u,
    y: p * c
  } : {
    x: p * c,
    y: f * u
  };
}
const $g = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, o;
      const {
        x: l,
        y: a,
        placement: r,
        middlewareData: i
      } = t, s = await Tg(t, e);
      return r === ((n = i.offset) == null ? void 0 : n.placement) && (o = i.arrow) != null && o.alignmentOffset ? {} : {
        x: l + s.x,
        y: a + s.y,
        data: {
          ...s,
          placement: r
        }
      };
    }
  };
}, Ig = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: n,
        y: o,
        placement: l,
        platform: a
      } = t, {
        mainAxis: r = !0,
        crossAxis: i = !1,
        limiter: s = {
          fn: (w) => {
            let {
              x: C,
              y: g
            } = w;
            return {
              x: C,
              y: g
            };
          }
        },
        ...c
      } = yn(e, t), u = await a.detectOverflow(t, c), d = zt(l), p = Ti(d);
      let f = t[p], v = t[d];
      const h = (w, C) => Pi(C + u[w === "y" ? "top" : "left"], C, C - u[w === "y" ? "bottom" : "right"]);
      r && (f = h(p, f)), i && (v = h(d, v));
      const y = s.fn({
        ...t,
        [p]: f,
        [d]: v
      });
      return {
        ...y,
        data: {
          x: y.x - n,
          y: y.y - o,
          enabled: {
            [p]: r,
            [d]: i
          }
        }
      };
    }
  };
}, Rg = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      const {
        placement: n,
        rects: o,
        middlewareData: l
      } = t, {
        offset: a = 0,
        mainAxis: r = !0,
        crossAxis: i = !0
      } = yn(e, t), s = zt(n), c = Ti(s);
      let u = t[c], d = t[s];
      const p = yn(a, t), {
        mainAxis: f = 0,
        crossAxis: v = 0
      } = typeof p == "number" ? {
        mainAxis: p
      } : p;
      if (r) {
        const y = c === "y" ? "height" : "width", w = o.reference[c] - o.floating[y] + f, C = o.reference[c] + o.reference[y] - f;
        u < w ? u = w : u > C && (u = C);
      }
      if (i) {
        var h;
        const y = c === "y" ? "width" : "height", w = kd.has(io(n)), C = ((h = l.offset) == null ? void 0 : h[s]) || 0, g = o.reference[s] - o.floating[y] + (w ? C : v), _ = o.reference[s] + o.reference[y] + (w ? -v : C);
        d < g ? d = g : d > _ && (d = _);
      }
      return {
        [c]: u,
        [s]: d
      };
    }
  };
}, Fg = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      const {
        placement: n,
        rects: o,
        platform: l,
        elements: a
      } = t, {
        apply: r = () => {
        },
        ...i
      } = yn(e, t), s = await l.detectOverflow(t, i), c = io(n), u = Uo(n), d = zt(n) === "y", {
        width: p,
        height: f
      } = o.floating;
      let v, h;
      d ? (v = c, h = u === (await (l.isRTL == null ? void 0 : l.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = c, v = u === "end" ? "top" : "bottom");
      const y = f - s.top - s.bottom, w = p - s.left - s.right, C = ro(f - s[v], y), g = ro(p - s[h], w), _ = t.middlewareData.shift, F = !_;
      let M = C, N = g;
      _ != null && _.enabled.x && (N = w), _ != null && _.enabled.y && (M = y), F && !u && (d ? N = p - 2 * In(s.left, s.right) : M = f - 2 * In(s.top, s.bottom)), await r({
        ...t,
        availableWidth: N,
        availableHeight: M
      });
      const j = await l.getDimensions(a.floating);
      return p !== j.width || f !== j.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Ka() {
  return typeof window < "u";
}
function Ho(e) {
  return Ii(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Tt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function rn(e) {
  var t;
  return (t = (Ii(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function Ii(e) {
  return Ka() ? e instanceof Node || e instanceof Tt(e).Node : !1;
}
function Ut(e) {
  return Ka() ? e instanceof Element || e instanceof Tt(e).Element : !1;
}
function Hn(e) {
  return Ka() ? e instanceof HTMLElement || e instanceof Tt(e).HTMLElement : !1;
}
function Xs(e) {
  return !Ka() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Tt(e).ShadowRoot;
}
function za(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: l
  } = Zt(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && l !== "inline" && l !== "contents";
}
function qg(e) {
  return /^(table|td|th)$/.test(Ho(e));
}
const pr = [":popover-open", ":modal"];
function Wa(e) {
  if (typeof e.matches != "function")
    return !1;
  for (let t = 0; t < pr.length; )
    try {
      if (e.matches(pr[t]))
        return !0;
      t++;
    } catch {
      pr.splice(t, 1);
    }
  return !1;
}
const Mg = /transform|translate|scale|rotate|perspective|filter/, Dg = /paint|layout|strict|content/, Jn = (e) => !!e && e !== "none";
let vr;
function Ri(e) {
  const t = Ut(e) ? Zt(e) : e;
  return Jn(t.transform) || Jn(t.translate) || Jn(t.scale) || Jn(t.rotate) || Jn(t.perspective) || !Fi() && (Jn(t.backdropFilter) || Jn(t.filter)) || Mg.test(t.willChange || "") || Dg.test(t.contain || "");
}
function Lg(e) {
  let t = so(e);
  for (; Hn(t) && !Io(t); ) {
    if (Ri(t))
      return t;
    if (Wa(t))
      return null;
    t = so(t);
  }
  return null;
}
function Fi() {
  return vr == null && (vr = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), vr;
}
function Io(e) {
  return /^(html|body|#document)$/.test(Ho(e));
}
function Zt(e) {
  return Tt(e).getComputedStyle(e);
}
function qi(e) {
  return Ut(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function so(e) {
  if (Ho(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    Xs(e) && e.host || // Fallback.
    rn(e)
  );
  return Xs(t) ? t.host : t;
}
function Ed(e) {
  const t = so(e);
  return Io(t) ? (e.ownerDocument || e).body || rn(e) : Hn(t) && za(t) ? t : Ed(t);
}
function Ro(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const l = Ed(e), a = l === ((o = e.ownerDocument) == null ? void 0 : o.body) || l === rn(e), r = Tt(l);
  if (a) {
    const i = Gr(r);
    return t.concat(
      r,
      r.visualViewport || [],
      // A template content document has neither a body nor a document element.
      l && za(l) ? l : [],
      i && n ? Ro(i) : []
    );
  } else
    return t.concat(l, Ro(l, [], n));
}
function Gr(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Od(e) {
  const t = Zt(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const l = Hn(e), a = l ? e.offsetWidth : n, r = l ? e.offsetHeight : o, i = ya(n) !== a || ya(o) !== r;
  return i && (n = a, o = r), {
    width: n,
    height: o,
    $: i
  };
}
function Mi(e) {
  return Ut(e) ? e : e.contextElement;
}
function yl(e) {
  const t = Mi(e);
  if (!Hn(t))
    return Rn(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: l,
    $: a
  } = Od(t), r = (a ? ya(n.width) : n.width) / o, i = (a ? ya(n.height) : n.height) / l;
  return {
    x: r && Number.isFinite(r) ? r : 1,
    y: i && Number.isFinite(i) ? i : 1
  };
}
const Vg = /* @__PURE__ */ Rn(0);
function Ad(e) {
  const t = Tt(e);
  return !Fi() || !t.visualViewport ? Vg : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function Bg(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === Tt(e);
}
function bl(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const l = e.getBoundingClientRect(), a = Mi(e), r = t && (!o || Ut(o)) ? yl(o || e) : Rn(1), i = Bg(a, n, o) ? Ad(a) : Rn(0);
  let s = (l.left + i.x) / r.x, c = (l.top + i.y) / r.y, u = l.width / r.x, d = l.height / r.y;
  if (a && o) {
    const p = Tt(a), f = Ut(o) ? Tt(o) : o;
    let v = p, h = Gr(v);
    for (; h && f !== v; ) {
      const y = yl(h), w = h.getBoundingClientRect(), C = Zt(h), g = w.left + (h.clientLeft + parseFloat(C.paddingLeft)) * y.x, _ = w.top + (h.clientTop + parseFloat(C.paddingTop)) * y.y;
      s *= y.x, c *= y.y, u *= y.x, d *= y.y, s += g, c += _, v = Tt(h), h = Gr(v);
    }
  }
  return _a({
    width: u,
    height: d,
    x: s,
    y: c
  });
}
function Ca(e) {
  return e.currentCSSZoom || 1;
}
function Ga(e, t) {
  return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function Pd(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - Ga(e, n), l = n.top + t.scrollTop;
  return {
    x: o,
    y: l
  };
}
function Ng(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: l
  } = e;
  const a = l === "fixed", r = rn(o);
  if (o === r)
    return n;
  let i = {
    scrollLeft: 0,
    scrollTop: 0
  }, s = Rn(1), c = 0, u = 0;
  const d = Hn(o);
  if ((d || !a) && ((Ho(o) !== "body" || za(r)) && (i = qi(o)), d)) {
    const f = bl(o);
    s = yl(o), c = f.x + o.clientLeft * s.x, u = f.y + o.clientTop * s.y;
  }
  const p = !d && !a ? Pd(r, i) : Rn(0);
  return !Ut(o) && t && (s = Rn(Ca(t.floating))), {
    width: n.width * s.x,
    height: n.height * s.y,
    x: n.x * s.x - i.scrollLeft * (d ? s.x : 1) + c + p.x,
    y: n.y * s.y - i.scrollTop * (d ? s.y : 1) + u + p.y
  };
}
function jg(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Ug(e) {
  const t = qi(e), n = e.ownerDocument.body || e, o = In(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), l = In(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let a = -t.scrollLeft + Ga(e);
  const r = -t.scrollTop;
  return Zt(n).direction === "rtl" && (a += In(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: l,
    x: a,
    y: r
  };
}
const Hg = 25;
function Kg(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", l = Tt(e), a = rn(e), r = l.visualViewport;
  let i = a.clientWidth, s = a.clientHeight, c = 0, u = 0;
  if (r) {
    const v = !Fi() || t === "fixed";
    o ? v || (c = -r.offsetLeft, u = -r.offsetTop) : (i = r.width, s = r.height, v && (c = r.offsetLeft, u = r.offsetTop));
  }
  const d = a.getBoundingClientRect(), p = Ga(a, d), f = l.document.compatMode === "BackCompat" ? i - a.clientWidth : a.clientWidth - a.offsetWidth * Ca(a);
  if (p <= 0 && f > 0 && f / Ca(a.ownerDocument.body || a) <= Hg) {
    const v = Zt(a).scrollbarGutter;
    v && v !== "auto" && (i -= f);
  }
  return {
    width: i,
    height: s,
    x: c,
    y: u
  };
}
function zg(e, t) {
  const n = bl(e, !0, t === "fixed"), o = n.top + e.clientTop, l = n.left + e.clientLeft, a = yl(e), r = e.clientWidth * a.x, i = e.clientHeight * a.y, s = l * a.x, c = o * a.y;
  return {
    width: r,
    height: i,
    x: s,
    y: c
  };
}
function Zs(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = Kg(e, n, t);
  else if (t === "document")
    o = Ug(rn(e));
  else if (Ut(t))
    o = zg(t, n);
  else {
    const l = Ad(e);
    o = {
      x: t.x - l.x,
      y: t.y - l.y,
      width: t.width,
      height: t.height
    };
  }
  return _a(o);
}
function Wg(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = Ro(e, [], !1).filter((i) => Ut(i) && !Io(i)), l = null;
  const a = Zt(e).position === "fixed";
  let r = a ? so(e) : e;
  for (; Ut(r) && !Io(r); ) {
    const i = Zt(r), s = Ri(r), c = l ? l.position : a ? "fixed" : "";
    if (!s && (c === "fixed" || c === "absolute" && i.position === "static") ? o = o.filter((d) => d !== r) : l = i, Wa(r)) {
      const d = Ro(r, [], !1);
      o = o.filter((p) => !d.includes(p));
      break;
    }
    r = so(r);
  }
  return t.set(e, o), o;
}
function Gg(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: l
  } = e;
  const r = [...n === "clippingAncestors" ? Wa(t) ? [] : Wg(t, this._c) : [].concat(n), o], i = Zs(t, r[0], l);
  let s = i.top, c = i.right, u = i.bottom, d = i.left;
  for (let p = 1; p < r.length; p++) {
    const f = Zs(t, r[p], l);
    s = In(f.top, s), c = ro(f.right, c), u = ro(f.bottom, u), d = In(f.left, d);
  }
  return {
    width: c - d,
    height: u - s,
    x: d,
    y: s
  };
}
function Yg(e) {
  const {
    width: t,
    height: n
  } = Od(e);
  return {
    width: t,
    height: n
  };
}
function Jg(e, t, n, o) {
  const l = Hn(t), a = rn(t), r = n === "fixed", i = bl(e, !0, r, t);
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  }, c = 0, u = 0;
  if ((l || !r) && ((Ho(t) !== "body" || za(a)) && (s = qi(t)), l)) {
    const f = bl(t, !0, r, t);
    c = f.x + t.clientLeft, u = f.y + t.clientTop;
  }
  l || (c = Ga(a));
  const d = !l && !r ? Pd(a, s) : Rn(0), p = Ut(t) ? 1 : Ca(o);
  return {
    x: (i.left + s.scrollLeft - c - d.x) / p,
    y: (i.top + s.scrollTop - u - d.y) / p,
    width: i.width / p,
    height: i.height / p
  };
}
function mr(e) {
  return Zt(e).position === "static";
}
function Qs(e, t) {
  if (!Hn(e) || Zt(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return rn(e) === n && (n = n.ownerDocument.body), n;
}
function Td(e, t) {
  const n = Tt(e);
  if (Wa(e))
    return n;
  if (!Hn(e)) {
    let l = so(e);
    for (; l && !Io(l); ) {
      if (Ut(l) && !mr(l))
        return l;
      l = so(l);
    }
    return n;
  }
  let o = Qs(e, t);
  for (; o && qg(o) && mr(o); )
    o = Qs(o, t);
  return o && Io(o) && mr(o) && !Ri(o) ? n : o || Lg(e) || n;
}
const Xg = async function(e) {
  const t = this.getOffsetParent || Td, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: Jg(e.reference, await t(e.floating), e.strategy, e.floating),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function Zg(e) {
  return Zt(e).direction === "rtl";
}
const Qg = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Ng,
  getDocumentElement: rn,
  getClippingRect: Gg,
  getOffsetParent: Td,
  getElementRects: Xg,
  getClientRects: jg,
  getDimensions: Yg,
  getScale: yl,
  isElement: Ut,
  isRTL: Zg
};
function $d(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function ey(e, t, n) {
  let o = null, l;
  const a = rn(e);
  function r() {
    var u;
    clearTimeout(l), (u = o) == null || u.disconnect(), o = null;
  }
  function i(u, d) {
    u === void 0 && (u = !1), d === void 0 && (d = 1), r();
    const p = e.getBoundingClientRect(), {
      left: f,
      top: v,
      width: h,
      height: y
    } = p;
    if (u || t(), !h || !y)
      return;
    const w = Ll(v), C = Ll(a.clientWidth - (f + h)), g = Ll(a.clientHeight - (v + y)), _ = Ll(f), M = {
      rootMargin: -w + "px " + -C + "px " + -g + "px " + -_ + "px",
      threshold: Pi(0, d, 1) || 1
    };
    let N = !0;
    function j(S) {
      const D = S[0].intersectionRatio;
      if (!$d(p, e.getBoundingClientRect()))
        return i();
      if (D !== d) {
        if (!N)
          return i();
        D ? i(!1, D) : l = setTimeout(() => {
          i(!1, 1e-7);
        }, 1e3);
      }
      N = !1;
    }
    try {
      o = new IntersectionObserver(j, {
        ...M,
        // Handle <iframe>s
        root: a.ownerDocument
      });
    } catch {
      o = new IntersectionObserver(j, M);
    }
    o.observe(e);
  }
  const s = Tt(e), c = () => i(n);
  return s.addEventListener("resize", c), i(!0), () => {
    s.removeEventListener("resize", c), r();
  };
}
function ty(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: l = !0,
    ancestorResize: a = !0,
    elementResize: r = typeof ResizeObserver == "function",
    layoutShift: i = typeof IntersectionObserver == "function",
    animationFrame: s = !1
  } = o, c = Mi(e), u = l || a ? [...c ? Ro(c) : [], ...t ? Ro(t) : []] : [];
  u.forEach((F) => {
    l && F.addEventListener("scroll", n), a && F.addEventListener("resize", n);
  });
  const d = c && i ? ey(c, n, a) : null;
  let p = -1, f = null, v = -1, h = -1, y = !1;
  r && (f = new ResizeObserver((F) => {
    let M = !1, N = !1;
    F.forEach((j) => {
      let {
        target: S,
        contentRect: D
      } = j;
      if (S !== t) {
        M = !0, N = !0;
        return;
      }
      y && (y = !1, M = !0);
      const {
        width: J,
        height: H
      } = D;
      (J !== v || H !== h) && (M = !0), v = J, h = H;
    }), M && (f && t && (f.unobserve(t), cancelAnimationFrame(p), p = requestAnimationFrame(() => {
      var j;
      (j = f) == null || j.observe(t);
    }), y = N), n());
  }), c && !s && f.observe(c), t && f.observe(t));
  let w, C = null, g = !1;
  s && _();
  function _() {
    const F = bl(e);
    C && !$d(C, F) && n(), C = F, g || (w = requestAnimationFrame(_));
  }
  return n(), () => {
    var F;
    u.forEach((M) => {
      l && M.removeEventListener("scroll", n), a && M.removeEventListener("resize", n);
    }), d == null || d(), (F = f) == null || F.disconnect(), f = null, s && (g = !0, cancelAnimationFrame(w));
  };
}
const ny = $g, oy = Ig, eu = Eg, ly = Fg, ay = Pg, ry = kg, iy = Rg, sy = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), l = n ?? {}, a = {
    ...Qg,
    ...l.platform,
    _c: o
  };
  return Sg(e, t, {
    ...l,
    platform: a
  });
};
function uy(e) {
  return e != null && typeof e == "object" && "$el" in e;
}
function Yr(e) {
  if (uy(e)) {
    const t = e.$el;
    return Ii(t) && Ho(t) === "#comment" ? null : t;
  }
  return e;
}
function cy(e) {
  return {
    name: "arrow",
    options: e,
    fn(t) {
      const n = Yr(Je(e.element));
      return n == null ? {} : ry({
        element: n,
        padding: e.padding
      }).fn(t);
    }
  };
}
function Id(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function tu(e, t) {
  const n = Id(e);
  return Math.round(t * n) / n;
}
function dy(e, t, n) {
  n === void 0 && (n = {});
  const o = n.whileElementsMounted, l = P(() => {
    var N;
    return (N = Je(n.open)) != null ? N : !0;
  }), a = P(() => Je(n.middleware)), r = P(() => {
    var N;
    return (N = Je(n.placement)) != null ? N : "bottom";
  }), i = P(() => {
    var N;
    return (N = Je(n.strategy)) != null ? N : "absolute";
  }), s = P(() => {
    var N;
    return (N = Je(n.transform)) != null ? N : !0;
  }), c = P(() => Yr(e.value)), u = P(() => Yr(t.value)), d = R(0), p = R(0), f = R(i.value), v = R(r.value), h = ut({}), y = R(!1), w = P(() => {
    const N = {
      position: f.value,
      left: "0",
      top: "0"
    };
    if (!u.value)
      return N;
    const j = tu(u.value, d.value), S = tu(u.value, p.value);
    return s.value ? {
      ...N,
      transform: "translate(" + j + "px, " + S + "px)",
      ...Id(u.value) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: f.value,
      left: j + "px",
      top: S + "px"
    };
  });
  let C;
  function g() {
    if (c.value == null || u.value == null)
      return;
    const N = l.value;
    sy(c.value, u.value, {
      middleware: a.value,
      placement: r.value,
      strategy: i.value
    }).then((j) => {
      d.value = j.x, p.value = j.y, f.value = j.strategy, v.value = j.placement, h.value = j.middlewareData, y.value = N !== !1;
    });
  }
  function _() {
    typeof C == "function" && (C(), C = void 0);
  }
  function F() {
    if (_(), o === void 0) {
      g();
      return;
    }
    if (c.value != null && u.value != null) {
      C = o(c.value, u.value, g);
      return;
    }
  }
  function M() {
    l.value || (y.value = !1);
  }
  return fe([a, r, i, l], g, {
    flush: "sync"
  }), fe([c, u], F, {
    flush: "sync"
  }), fe(l, M, {
    flush: "sync"
  }), Mo() && Do(_), {
    x: En(d),
    y: En(p),
    strategy: En(f),
    placement: En(v),
    middlewareData: En(h),
    isPositioned: En(y),
    floatingStyles: w,
    update: g
  };
}
const fy = ["dir"], py = {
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
var vy = /* @__PURE__ */ me({
  inheritAttrs: !1,
  __name: "PopperContent",
  props: /* @__PURE__ */ op({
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
    ...py
  }),
  emits: ["placed"],
  setup(e, { emit: t }) {
    const n = e, o = t, l = xd(n.scope), { forwardRef: a, currentElement: r } = $e(), i = xi(P(() => n.dir)), s = R(), c = R(), { width: u, height: d } = Mm(c), p = P(() => n.side + (n.align !== "center" ? `-${n.align}` : "")), f = P(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...n.collisionPadding
    }), v = P(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), h = P(() => ({
      padding: f.value,
      boundary: v.value.filter(pg),
      altBoundary: v.value.length > 0
    })), y = P(() => ({
      mainAxis: n.sideFlip,
      crossAxis: n.alignFlip,
      fallbackAxisSideDirection: n.sideFlip ? n.fallbackAxisSideDirection : "none"
    })), w = P(() => [
      ny({
        mainAxis: n.sideOffset + d.value,
        alignmentAxis: n.alignOffset
      }),
      n.prioritizePosition && n.avoidCollisions && eu({
        ...h.value,
        ...y.value
      }),
      n.avoidCollisions && oy({
        mainAxis: !0,
        crossAxis: !!n.prioritizePosition,
        limiter: n.sticky === "partial" ? iy() : void 0,
        ...h.value
      }),
      !n.prioritizePosition && n.avoidCollisions && eu({
        ...h.value,
        ...y.value
      }),
      ly({
        ...h.value,
        apply: ({ elements: K, rects: ye, availableWidth: be, availableHeight: je }) => {
          const { width: Me, height: Pe } = ye.reference, He = K.floating.style;
          He.setProperty("--reka-popper-available-width", `${be}px`), He.setProperty("--reka-popper-available-height", `${je}px`), He.setProperty("--reka-popper-anchor-width", `${Me}px`), He.setProperty("--reka-popper-anchor-height", `${Pe}px`);
        }
      }),
      c.value && cy({
        element: c.value,
        padding: n.arrowPadding
      }),
      vg({
        arrowWidth: u.value,
        arrowHeight: d.value,
        dir: i.value
      }),
      n.hideWhenDetached && ay({
        strategy: "referenceHidden",
        ...h.value
      })
    ]), C = R(!1);
    fi(() => C.value = !0), di(() => C.value = !1);
    const g = P(() => n.present && !C.value ? n.reference ?? l.anchor.value : void 0), { floatingStyles: _, placement: F, isPositioned: M, middlewareData: N } = dy(g, s, {
      strategy: n.positionStrategy,
      placement: p,
      whileElementsMounted: (...K) => ty(...K, {
        layoutShift: !n.disableUpdateOnLayoutShift,
        animationFrame: n.updatePositionStrategy === "always"
      }),
      middleware: w
    }), j = P(() => zr(F.value)[0]), S = P(() => zr(F.value)[1]);
    hi(() => {
      M.value && o("placed");
    });
    const D = P(() => {
      var ye;
      const K = ((ye = N.value.arrow) == null ? void 0 : ye.centerOffset) !== 0;
      return n.hideShiftedArrow && K;
    });
    Nt(() => {
      r.value && s.value && (s.value.style.zIndex = window.getComputedStyle(r.value).zIndex);
    });
    const J = P(() => _.value.position), H = P(() => _.value.left), re = P(() => _.value.top), oe = P(() => M.value ? _.value.transform : "translate(0, -200%)"), L = P(() => _.value.willChange), T = P(() => {
      var K, ye;
      return [(K = N.value.transformOrigin) == null ? void 0 : K.x, (ye = N.value.transformOrigin) == null ? void 0 : ye.y].join(" ");
    }), k = P(() => {
      var K;
      return !!((K = N.value.hide) != null && K.referenceHidden);
    }), I = P(() => {
      var K;
      return ((K = N.value.arrow) == null ? void 0 : K.x) ?? 0;
    }), Z = P(() => {
      var K;
      return ((K = N.value.arrow) == null ? void 0 : K.y) ?? 0;
    });
    return fg({
      placedSide: j,
      onArrowChange: (K) => c.value = K,
      arrowX: I,
      arrowY: Z,
      shouldHideArrow: D
    }), (K, ye) => (b(), $("div", {
      ref_key: "floatingRef",
      ref: s,
      "data-reka-popper-content-wrapper": "",
      dir: m(i),
      style: Wt({
        position: J.value,
        left: H.value,
        top: re.value,
        transform: oe.value,
        ...L.value && { willChange: L.value },
        minWidth: "max-content",
        "--reka-popper-transform-origin": T.value,
        ...k.value && {
          visibility: "hidden",
          pointerEvents: "none"
        }
      })
    }, [n.memoDependencies ? yi([
      n.asChild,
      n.as,
      j.value,
      S.value,
      m(i),
      m(M),
      ...Object.values(K.$attrs),
      ...n.memoDependencies
    ], () => (b(), U(m(Te), ke({
      key: 0,
      ref: m(a)
    }, K.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": j.value,
      "data-align": S.value,
      dir: m(i),
      style: { animation: m(M) ? void 0 : "none" }
    }), {
      default: O(() => [ae(K.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ])), ye, 0) : (b(), U(m(Te), ke({
      key: 1,
      ref: m(a)
    }, K.$attrs, {
      "as-child": n.asChild,
      as: n.as,
      "data-side": j.value,
      "data-align": S.value,
      dir: m(i),
      style: { animation: m(M) ? void 0 : "none" }
    }), {
      default: O(() => [ae(K.$slots, "default")]),
      _: 3
    }, 16, [
      "as-child",
      "as",
      "data-side",
      "data-align",
      "dir",
      "style"
    ]))], 12, fy));
  }
}), my = vy, hy = /* @__PURE__ */ me({
  inheritAttrs: !1,
  __name: "PopperRoot",
  props: { scope: {
    type: String,
    required: !1
  } },
  setup(e) {
    const t = e, n = R();
    return ug({
      anchor: n,
      onAnchorChange: (o) => n.value = o
    }, t.scope), (o, l) => ae(o.$slots, "default");
  }
}), gy = hy;
function yy(e) {
  const t = R("inline"), n = R(!1), o = R(), l = P(() => t.value === "popper" && !n.value);
  let a;
  wd({
    suppressHighlightScroll: l,
    onHighlightScrollRequest(c) {
      a = c;
    }
  });
  function r(c, u) {
    (o.value !== c || t.value !== u) && (n.value = !1, a = void 0), o.value = c, t.value = u;
  }
  function i(c) {
    if (o.value !== c || t.value !== "popper" || n.value) return;
    n.value = !0;
    const u = a;
    a = void 0, e.value && (u == null || u());
  }
  function s(c) {
    o.value === c && (o.value = void 0, t.value = "inline", n.value = !1, a = void 0);
  }
  return {
    onContentPositionChange: r,
    onContentPlaced: i,
    onContentUnmount: s
  };
}
const [co, by] = /* @__PURE__ */ ot("ComboboxRoot");
var wy = /* @__PURE__ */ me({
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
    const o = e, l = n, { primitiveElement: a, currentElement: r } = Vn(), { multiple: i, disabled: s, ignoreFilter: c, resetSearchTermOnSelect: u, openOnFocus: d, openOnClick: p, dir: f, resetModelValueOnClear: v, highlightOnHover: h, loop: y, unmountOnHide: w } = an(o), C = xi(f), g = /* @__PURE__ */ ln(o, "modelValue", l, {
      defaultValue: o.defaultValue ?? (i.value ? [] : void 0),
      passive: o.modelValue === void 0,
      deep: !0
    }), _ = /* @__PURE__ */ ln(o, "open", l, {
      defaultValue: o.defaultOpen,
      passive: o.open === void 0
    }), F = ld({
      open: () => _.value,
      modelValue: () => g.value
    });
    let M = !1;
    async function N(Se) {
      var ve, Ie;
      M = Se, _.value = Se, Z.value = "", Se ? (await We(), M = !1, (ve = a.value) == null || ve.highlightSelected(), S.value = !0, H.value && ((Ie = J.value) == null || Ie.focus())) : (S.value = !1, setTimeout(() => {
        !Se && o.resetSearchTermOnBlur && j.trigger();
      }, 1));
    }
    const j = /* @__PURE__ */ Jl(), S = R(!1), D = R(!1), J = R(), H = R(!0), re = R(), oe = P(() => {
      var Se;
      return ((Se = a.value) == null ? void 0 : Se.highlightedElement) ?? void 0;
    }), L = yy(_);
    fe([_, oe], ([Se], [ve]) => {
      const Ie = a.value;
      Ie && (Se ? !ve && !M && !oe.value && Ie.getItems().length && Ie.highlightSelected() : oe.value && (Ie.highlightedElement = null));
    });
    const T = R(/* @__PURE__ */ new Map()), k = R(/* @__PURE__ */ new Map()), { contains: I } = gm({ sensitivity: "base" }), Z = R(""), K = P((Se) => {
      if (!Z.value || o.ignoreFilter || D.value) return {
        count: T.value.size,
        items: (Se == null ? void 0 : Se.items) ?? /* @__PURE__ */ new Map(),
        groups: (Se == null ? void 0 : Se.groups) ?? new Set(k.value.keys())
      };
      let ve = 0;
      const Ie = /* @__PURE__ */ new Map(), st = /* @__PURE__ */ new Set();
      for (const [qe, x] of T.value) {
        const E = I(x, Z.value);
        Ie.set(qe, E ? 1 : 0), E && ve++;
      }
      for (const [qe, x] of k.value) for (const E of x) if (Ie.get(E) > 0) {
        st.add(qe);
        break;
      }
      return {
        count: ve,
        items: Ie,
        groups: st
      };
    });
    function ye() {
      const Se = o.clearValue ? o.clearValue() : null;
      return i.value ? Array.isArray(Se) ? Se : [] : Se;
    }
    const be = it();
    ze(() => {
      var Se, ve, Ie;
      be != null && be.exposed && (be.exposed.highlightItem = (Se = a.value) == null ? void 0 : Se.highlightItem, be.exposed.highlightFirstItem = (ve = a.value) == null ? void 0 : ve.highlightFirstItem, be.exposed.highlightSelected = (Ie = a.value) == null ? void 0 : Ie.highlightSelected);
    }), t({
      filtered: K,
      highlightedElement: oe,
      highlightItem: (Me = a.value) == null ? void 0 : Me.highlightItem,
      highlightFirstItem: (Pe = a.value) == null ? void 0 : Pe.highlightFirstItem,
      highlightSelected: (He = a.value) == null ? void 0 : He.highlightSelected
    });
    const je = by(ed({
      modelValue: g,
      multiple: i,
      disabled: s,
      open: _,
      onOpenChange: N,
      ...L,
      contentId: "",
      isUserInputted: S,
      isVirtual: D,
      inputElement: J,
      highlightedElement: oe,
      onInputElementChange: (Se) => J.value = Se,
      focusInputOnOpen: H,
      triggerElement: re,
      onTriggerElementChange: (Se) => re.value = Se,
      parentElement: r,
      resetSearchTermOnSelect: u,
      onResetSearchTerm: j.on,
      allItems: T,
      allGroups: k,
      filterSearch: Z,
      filterState: K,
      ignoreFilter: c,
      openOnFocus: d,
      openOnClick: p,
      resetModelValueOnClear: v,
      getClearValue: ye,
      unmountOnHide: w
    }, ["contentId"]));
    return Bo("combobox", je, o, r), (Se, ve) => (b(), U(m(gy), { scope: "combobox" }, {
      default: O(() => [V(m(Gh), ke({
        ref_key: "primitiveElement",
        ref: a
      }, Se.$attrs, {
        modelValue: m(g),
        "onUpdate:modelValue": ve[0] || (ve[0] = (Ie) => lt(g) ? g.value = Ie : null),
        style: { pointerEvents: m(_) ? "auto" : void 0 },
        as: e.as,
        "as-child": e.asChild,
        dir: m(C),
        multiple: m(i),
        max: o.max,
        name: e.name,
        required: e.required,
        disabled: m(s),
        "highlight-on-hover": m(h),
        loop: m(y),
        by: o.by,
        onInvalid: ve[1] || (ve[1] = (Ie) => l("invalid", Ie)),
        onHighlight: ve[2] || (ve[2] = (Ie) => l("highlight", Ie))
      }), {
        default: O(() => [ae(Se.$slots, "default", Bn(jn(m(F)())))]),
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
}), _y = wy, Cy = /* @__PURE__ */ me({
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
    return (n, o) => (b(), U(m(dg), {
      scope: "combobox",
      "as-child": "",
      reference: e.reference
    }, {
      default: O(() => [V(m(Te), ke({
        ref: m(t),
        "as-child": e.asChild,
        as: e.as
      }, n.$attrs), {
        default: O(() => [ae(n.$slots, "default")]),
        _: 3
      }, 16, ["as-child", "as"])]),
      _: 3
    }, 8, ["reference"]));
  }
}), xy = Cy;
const [J_, Sy] = /* @__PURE__ */ ot("ComboboxContent");
var ky = /* @__PURE__ */ me({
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
    const n = e, o = t, { position: l } = an(n), a = co(), r = Symbol("ComboboxContent");
    fe(l, (C) => a.onContentPositionChange(r, C), { immediate: !0 });
    const i = P(() => a.ignoreFilter.value ? a.allItems.value.size === 0 : a.filterState.value.count === 0), { forwardRef: s, currentElement: c } = $e();
    td(a, c), nd(a, c);
    const u = Ci(n.present && n.bodyLock);
    fe([() => n.present, () => n.bodyLock], ([C, g]) => u.value = C && g), ym();
    const d = P(() => {
      if (n.position === "popper") {
        const { present: C, layerPresent: g, ..._ } = n;
        return _;
      } else return {};
    }), p = zc(d), f = {
      boxSizing: "border-box",
      "--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
      "--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
      "--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
      "--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
      "--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
    };
    Sy({ position: l });
    const v = R(!1);
    ze(() => {
      var C;
      a.inputElement.value && (v.value = ((C = c.value) == null ? void 0 : C.contains(a.inputElement.value)) ?? !1, n.present && v.value && a.focusInputOnOpen.value && a.inputElement.value.focus());
    }), fe(() => n.present, async (C, g) => {
      var F, M;
      if (C) {
        !g && v.value && (await We(), n.present && a.focusInputOnOpen.value && ((F = a.inputElement.value) == null || F.focus()));
        return;
      }
      if (!g) return;
      const _ = Ye();
      !_ || !((M = c.value) != null && M.contains(_)) || (await We(), Ct(a.triggerElement.value));
    }), Pt(() => {
      a.onContentUnmount(r);
      const C = Ye();
      v.value && (!C || C === document.body) && Ct(a.triggerElement.value);
    });
    function h(C) {
      var F, M;
      if ((F = a.parentElement.value) != null && F.contains(C)) return !0;
      const g = C instanceof Element ? C.closest("label") : null, _ = g == null ? void 0 : g.control;
      return !!_ && !!((M = a.parentElement.value) != null && M.contains(_));
    }
    const y = [], w = { placed: () => a.onContentPlaced(r) };
    return (C, g) => (b(), U(m(Jh), { "as-child": "" }, {
      default: O(() => [V(m(cd), {
        "as-child": "",
        present: n.present,
        onMountAutoFocus: g[5] || (g[5] = Xe(() => {
        }, ["prevent"])),
        onUnmountAutoFocus: g[6] || (g[6] = Xe(() => {
        }, ["prevent"]))
      }, {
        default: O(() => [V(m(ud), {
          "as-child": "",
          present: n.layerPresent ?? n.present,
          "disable-outside-pointer-events": e.disableOutsidePointerEvents,
          onDismiss: g[0] || (g[0] = (_) => m(a).onOpenChange(!1)),
          onFocusOutside: g[1] || (g[1] = (_) => {
            h(_.target) && _.preventDefault(), o("focusOutside", _);
          }),
          onInteractOutside: g[2] || (g[2] = (_) => o("interactOutside", _)),
          onEscapeKeyDown: g[3] || (g[3] = (_) => o("escapeKeyDown", _)),
          onPointerDownOutside: g[4] || (g[4] = (_) => {
            h(_.target) && _.preventDefault(), o("pointerDownOutside", _);
          })
        }, {
          default: O(() => [(b(), U(Da(m(l) === "popper" ? m(my) : m(Te)), ke({
            ...C.$attrs,
            ...m(p)
          }, {
            id: m(a).contentId,
            ref: m(s),
            scope: m(l) === "popper" ? "combobox" : void 0,
            "memo-dependencies": m(l) === "popper" ? y : void 0,
            "data-state": m(a).open.value ? "open" : "closed",
            "data-empty": i.value ? "" : void 0,
            style: {
              display: n.hideWhenEmpty && i.value ? "none" : "flex",
              flexDirection: "column",
              outline: "none",
              ...m(l) === "popper" ? f : {}
            }
          }, ep(m(l) === "popper" ? w : {})), {
            default: O(() => [ae(C.$slots, "default")]),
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
}), Ey = ky, Oy = /* @__PURE__ */ me({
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
    const n = e, l = Em(n, t), { forwardRef: a } = $e(), r = co();
    Gc(r, La(), void 0, "content"), r.contentId || (r.contentId = gn(void 0, "reka-combobox-content"));
    const i = P(() => r.open.value || !!n.forceMount);
    return (s, c) => (b(), U(m(No), {
      present: e.forceMount || m(r).open.value,
      "force-mount": e.forceMount || !m(r).unmountOnHide.value
    }, {
      default: O(({ present: u }) => [kt(V(Ey, ke({
        ...m(l),
        ...s.$attrs
      }, {
        ref: m(a),
        present: m(r).unmountOnHide.value || u,
        "layer-present": (m(r).unmountOnHide.value || u) && i.value
      }), {
        default: O(() => [ae(s.$slots, "default")]),
        _: 3
      }, 16, ["present", "layer-present"]), [[Dt, m(r).unmountOnHide.value || u]])]),
      _: 3
    }, 8, ["present", "force-mount"]));
  }
}), Ay = Oy;
const [Rd, Py] = /* @__PURE__ */ ot("ComboboxGroup");
var Ty = /* @__PURE__ */ me({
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
    const t = e, n = gn(void 0, "reka-combobox-group"), o = co(), l = P(() => o.ignoreFilter.value ? !0 : o.filterSearch.value ? o.filterState.value.groups.has(n) : !0), a = Py({
      id: n,
      labelId: ""
    });
    return ze(() => {
      o.allGroups.value.has(n) || o.allGroups.value.set(n, /* @__PURE__ */ new Set());
    }), Pt(() => {
      o.allGroups.value.delete(n);
    }), (r, i) => (b(), U(m(tg), ke({
      id: m(n),
      "aria-labelledby": m(a).labelId
    }, t, { hidden: l.value ? void 0 : !0 }), {
      default: O(() => [ae(r.$slots, "default")]),
      _: 3
    }, 16, [
      "id",
      "aria-labelledby",
      "hidden"
    ]));
  }
}), $y = Ty, Iy = /* @__PURE__ */ me({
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
    const n = e, o = t, l = co(), a = od(l), r = Ha(), { primitiveElement: i, currentElement: s } = Vn(), c = /* @__PURE__ */ ln(n, "modelValue", o, { passive: n.modelValue === void 0 });
    fe(() => n.focusOnOpen, (S) => l.focusInputOnOpen.value = S, { immediate: !0 }), ze(() => {
      s.value && l.onInputElementChange(s.value);
    });
    let u;
    const { isComposing: d, shouldDeferInput: p, handleCompositionStart: f, handleCompositionUpdate: v, handleCompositionEnd: h } = Hc((S) => {
      const D = S.target;
      D && (S.data !== "" || D.value !== u) && w(D.value);
    });
    function y(S) {
      d.value || (S.preventDefault(), l.open.value || l.onOpenChange(!0));
    }
    function w(S) {
      u = void 0, l.open.value ? l.filterSearch.value = S : (l.onOpenChange(!0), We(() => {
        S && (l.filterSearch.value = S, r.highlightFirstItem());
      }));
    }
    function C(S) {
      p.value || w(S.target.value);
    }
    function g() {
      l.openOnFocus.value && !l.open.value && l.onOpenChange(!0);
    }
    function _(S) {
      var re, oe;
      if (!l.open.value) return;
      const D = S.relatedTarget;
      if (!D) return;
      const J = (re = l.parentElement.value) == null ? void 0 : re.contains(D), H = (oe = document.getElementById(l.contentId)) == null ? void 0 : oe.contains(D);
      !J && !H && requestAnimationFrame(() => {
        var k, I;
        if (!l.open.value) return;
        const L = document.activeElement;
        !((k = l.parentElement.value) != null && k.contains(L)) && !((I = document.getElementById(l.contentId)) != null && I.contains(L)) && l.onOpenChange(!1);
      });
    }
    function F() {
      l.openOnClick.value && !l.open.value && l.onOpenChange(!0);
    }
    function M() {
      const S = l.modelValue.value;
      return n.displayValue ? n.displayValue(S) : !l.multiple.value && S != null && typeof S != "object" ? S.toString() : "";
    }
    const N = P(() => {
      if (l.resetSearchTermOnSelect.value && !l.isUserInputted.value) return M();
    });
    function j(S = M()) {
      u = S, c.value = S, We(() => {
        c.value = c.value;
      });
    }
    return l.onResetSearchTerm(() => {
      j();
    }), fe(l.modelValue, () => {
      !d.value && N.value !== void 0 && j(N.value);
    }, {
      immediate: !0,
      deep: !0
    }), fe([N, d], ([S, D]) => {
      D || S === void 0 || u === void 0 || S !== u && c.value === u && j(S);
    }), fe(l.filterState, (S, D) => {
      !l.isVirtual.value && D.count === 0 && r.highlightFirstItem();
    }), (S, D) => {
      var J;
      return b(), U(m(Zh), {
        ref_key: "primitiveElement",
        ref: i,
        modelValue: m(c),
        "onUpdate:modelValue": D[0] || (D[0] = (H) => lt(c) ? c.value = H : null),
        as: e.as,
        "as-child": e.asChild,
        "auto-focus": e.autoFocus,
        disabled: e.disabled,
        "aria-expanded": m(l).open.value,
        "aria-controls": m(l).open.value ? m(a) : void 0,
        "aria-activedescendant": m(l).open.value ? (J = m(r).highlightedElement.value) == null ? void 0 : J.id : void 0,
        "aria-autocomplete": "list",
        role: "combobox",
        autocomplete: "off",
        onClick: F,
        onInput: C,
        onKeydown: ct(y, ["down", "up"]),
        onFocus: g,
        onBlur: _,
        onCompositionstart: m(f),
        onCompositionupdate: m(v),
        onCompositionend: m(h)
      }, {
        default: O(() => [ae(S.$slots, "default")]),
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
}), Ry = Iy, Fy = /* @__PURE__ */ me({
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
    const n = e, o = t, l = gn(void 0, "reka-combobox-item"), a = co(), r = Rd(null), { primitiveElement: i, currentElement: s } = Vn();
    if (n.value === "") throw new Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
    const c = P(() => {
      if (a.isVirtual.value || a.ignoreFilter.value || !a.filterSearch.value) return !0;
      {
        const u = a.filterState.value.items.get(l);
        return u === void 0 ? !0 : u > 0;
      }
    });
    return ze(() => {
      var d, p, f;
      a.allItems.value.set(l, n.textValue || ((d = s.value) == null ? void 0 : d.textContent) || ((p = s.value) == null ? void 0 : p.innerText));
      const u = r == null ? void 0 : r.id;
      u && (a.allGroups.value.has(u) ? (f = a.allGroups.value.get(u)) == null || f.add(l) : a.allGroups.value.set(u, /* @__PURE__ */ new Set([l])));
    }), Pt(() => {
      var u;
      a.allItems.value.delete(l), r != null && r.id && ((u = a.allGroups.value.get(r.id)) == null || u.delete(l));
    }), (u, d) => c.value ? yi([
      c.value,
      m(a).disabled.value,
      e.disabled,
      n.value,
      n.as,
      n.asChild,
      ...Object.values(u.$attrs)
    ], () => (b(), U(m(rg), ke({ key: 0 }, n, {
      id: m(l),
      ref_key: "primitiveElement",
      ref: i,
      disabled: m(a).disabled.value || e.disabled,
      onSelect: d[0] || (d[0] = (p) => {
        var f;
        o("select", p), !p.defaultPrevented && (!m(a).multiple.value && !e.disabled && !m(a).disabled.value ? (p.preventDefault(), m(a).onOpenChange(!1), m(a).modelValue.value = n.value) : m(a).multiple.value && ((f = m(a).inputElement.value) == null || f.focus()));
      })
    }), {
      default: O((p) => [ae(u.$slots, "default", Bn(jn(p)), () => [he(z(e.value), 1)])]),
      _: 3
    }, 16, ["id", "disabled"])), d, 1) : ee("v-if", !0);
  }
}), qy = Fy, My = /* @__PURE__ */ me({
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
    return (n, o) => (b(), U(m(sg), Bn(jn(t)), {
      default: O(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Dy = My, Ly = /* @__PURE__ */ me({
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
    const n = Rd({
      id: "",
      labelId: ""
    });
    return n.labelId || (n.labelId = gn(void 0, "reka-combobox-group-label")), Zc(n, "labelId"), (o, l) => (b(), U(m(Te), ke(t, { id: m(n).labelId }), {
      default: O(() => [ae(o.$slots, "default")]),
      _: 3
    }, 16, ["id"]));
  }
}), Vy = Ly, By = /* @__PURE__ */ me({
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
    return (n, o) => (b(), U(m(vd), Bn(jn(t)), {
      default: O(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Ny = By, jy = /* @__PURE__ */ me({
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
    const t = e, n = _n(), { forwardRef: o, currentElement: l } = $e(), a = co(), r = od(a), i = P(() => t.disabled || a.disabled.value || !1);
    ze(() => {
      l.value && a.onTriggerElementChange(l.value);
    });
    function s(c) {
      !a.open.value || a.focusInputOnOpen.value || !a.inputElement.value || (c.preventDefault(), a.inputElement.value.focus());
    }
    return (c, u) => (b(), U(m(Te), ke(t, {
      ref: m(o),
      type: e.as === "button" ? "button" : void 0,
      tabindex: "-1",
      "aria-label": m(n)("comboboxTrigger"),
      "aria-haspopup": "listbox",
      "aria-expanded": m(a).open.value,
      "aria-controls": m(a).open.value ? m(r) : void 0,
      "data-state": m(a).open.value ? "open" : "closed",
      disabled: m(Un)(i.value, t.as, t.asChild),
      "data-disabled": i.value ? "" : void 0,
      "aria-disabled": i.value ?? void 0,
      onClick: u[0] || (u[0] = (d) => m(a).onOpenChange(!m(a).open.value)),
      onKeydown: ct(s, ["down", "up"])
    }), {
      default: O(() => [ae(c.$slots, "default")]),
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
}), Uy = jy;
function Hy(e) {
  const t = Vo({ nonce: R() });
  return P(() => {
    var n;
    return (e == null ? void 0 : e.value) || ((n = t.nonce) == null ? void 0 : n.value);
  });
}
var Ky = /* @__PURE__ */ me({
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
    const t = e, { forwardRef: n } = $e(), { nonce: o } = an(t), l = Hy(o), a = co();
    return (r, i) => (b(), $(pe, null, [V(m(Te), ke({
      ...r.$attrs,
      ...t
    }, {
      ref: m(n),
      "data-reka-combobox-viewport": "",
      role: "presentation",
      style: {
        position: "relative",
        flex: m(a).isVirtual.value ? void 0 : 1,
        overflow: "auto"
      }
    }), {
      default: O(() => [ae(r.$slots, "default")]),
      _: 3
    }, 16, ["style"]), V(m(Te), {
      as: "style",
      nonce: m(l)
    }, {
      default: O(() => [...i[0] || (i[0] = [he(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-combobox-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-combobox-viewport]::-webkit-scrollbar { display: none; } ", -1)])]),
      _: 1
    }, 8, ["nonce"])], 64));
  }
}), zy = Ky;
const [Wy, X_] = /* @__PURE__ */ ot("CheckboxGroupRoot"), [Gy, Z_] = /* @__PURE__ */ ot("FieldRoot");
var Yy = /* @__PURE__ */ me({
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
    return $e(), (n, o) => (b(), U(m(Te), ke(t, { onMousedown: o[0] || (o[0] = (l) => {
      !l.defaultPrevented && l.detail > 1 && l.preventDefault();
    }) }), {
      default: O(() => [ae(n.$slots, "default")]),
      _: 3
    }, 16));
  }
}), Jy = Yy;
function Di(e) {
  return e === "indeterminate";
}
function Fd(e) {
  return Di(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function qd(e, t) {
  let n = 0;
  for (const o of e) Pn(t, o) && n++;
  return n === 0 ? !1 : n === e.length ? !0 : "indeterminate";
}
function Xy(e, t, n, o) {
  const l = e.filter((r) => !n(r)), a = t.filter((r) => !Pn(l, r));
  if (qd(e, t) !== !0) {
    const r = [...t];
    for (const i of l) {
      if (!oo(o) && r.length >= o) break;
      Pn(r, i) || r.push(i);
    }
    if (r.length !== t.length) return r;
  }
  return a;
}
function Md(e, t, n) {
  const o = e.modelValue !== void 0;
  let l = !1;
  const a = /* @__PURE__ */ ln(e, "modelValue", t, {
    defaultValue: n,
    passive: !o,
    shouldEmit: () => !l
  });
  return o ? a : (fe(a, (r) => {
    l = !1, e.modelValue !== void 0 && Fe(r) !== Fe(e.modelValue) && (l = !0, a.value = e.modelValue);
  }, { flush: "post" }), P({
    get: () => e.modelValue !== void 0 ? e.modelValue : a.value,
    set: (r) => a.value = r
  }));
}
const [Zy, Qy] = /* @__PURE__ */ ot("CheckboxRoot");
let eb = 0;
var tb = /* @__PURE__ */ me({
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
    const n = e, o = t, { forwardRef: l, currentElement: a } = $e(), r = Wy(null), i = P(() => !!(r && n.parent)), s = () => !!(r != null && r.allValues.value && !n.parent), c = ut(s() ? gn(void 0, "reka-checkbox") : void 0), u = Gy(null), d = Md(n, o, n.defaultValue ?? n.falseValue), p = P(() => {
      const k = r == null ? void 0 : r.max.value;
      if (oo(k) || i.value) return !1;
      const I = r.modelValue.value ?? [];
      return !Pn(I, n.value) && I.length >= k;
    }), f = P(() => !!(r != null && r.disabled.value || n.disabled || u != null && u.disabled.value)), v = P(() => f.value || p.value), h = { value: !!u && !r }, y = P(() => n.id ?? (h.value ? u == null ? void 0 : u.fieldId.value : c.value)), w = P(() => n.name ?? (u == null ? void 0 : u.name.value)), C = P(() => u ? n.required || u.required.value : n.required), g = P(() => $n(d.value, n.trueValue)), _ = P(() => oo(r == null ? void 0 : r.modelValue.value) ? d.value === "indeterminate" ? "indeterminate" : g.value : i.value ? qd(r.allValues.value ?? [], r.modelValue.value) : Pn(r.modelValue.value, n.value));
    function F(k) {
      if (v.value) return;
      const I = typeof k == "boolean" ? k : void 0;
      if (I !== void 0 && _.value === I) return;
      const Z = I ?? _.value !== !0;
      if (oo(r == null ? void 0 : r.modelValue.value))
        d.value === "indeterminate" ? d.value = I === !1 ? n.falseValue : n.trueValue : d.value = g.value ? n.falseValue : n.trueValue;
      else {
        let K = [...r.modelValue.value || []];
        if (i.value) {
          const ye = oe().filter((Pe) => Pe.disabled()), be = (Pe) => ye.some((He) => $n(He.value(), Pe)), je = r.allValues.value ?? [], Me = Xy(je, K, be, r.max.value);
          if (I === !0 && Me.length <= K.length) return;
          K = I === !1 && _.value !== !0 ? K.filter((Pe) => be(Pe) || !Pn(je, Pe)) : Me;
        } else if (Pn(K, n.value)) {
          const ye = K.findIndex((be) => $n(be, n.value));
          K.splice(ye, 1);
        } else K.push(n.value);
        r.modelValue.value = K;
      }
      h.value && (u == null || u.handleControlInput({ value: Z }));
    }
    h.value && fe(_, (k) => {
      u == null || u.reportControlState({ filled: k === !0 });
    });
    const M = Si(a), N = Wc(), j = La(), S = P(() => {
      var k;
      if (!j["aria-label"])
        return y.value && a.value ? (k = document.querySelector(`[for="${y.value}"]`)) == null ? void 0 : k.innerText : void 0;
    });
    function D() {
      const k = (I, Z) => [I, Z].filter(Boolean).join(" ") || void 0;
      return {
        "aria-labelledby": k(j["aria-labelledby"], h.value ? u == null ? void 0 : u.labelId.value : void 0),
        "aria-describedby": k(j["aria-describedby"], u == null ? void 0 : u.describedBy.value),
        "aria-invalid": j["aria-invalid"] ?? ((u == null ? void 0 : u.invalid.value) || void 0)
      };
    }
    function J() {
      u == null || u.handleControlFocus();
    }
    function H() {
      h.value ? u == null || u.handleControlBlur() : u == null || u.reportControlState({
        focused: !1,
        touched: !0
      });
    }
    let re;
    ze(() => {
      h.value && (re = u == null ? void 0 : u.registerControl({
        id: () => y.value,
        element: () => a.value,
        getValue: () => _.value,
        required: () => n.required,
        isFilled: (k) => k === !0
      }));
    }), $t(() => re == null ? void 0 : re());
    function oe() {
      const k = r.allValues.value ?? [];
      return [...r.items].filter((I) => Pn(k, I.value()));
    }
    const L = P(() => i.value && oe().map((k) => k.id()).filter(Boolean).join(" ") || void 0);
    if (r) {
      const k = r.items, I = {
        value: () => n.value,
        disabled: () => f.value,
        id: () => y.value
      };
      let Z = c.value;
      ze(() => {
        s() && k.add(I);
      }), fe(s, (K) => {
        K ? (Z ?? (Z = `reka-checkbox-late-${++eb}`), c.value = Z, k.add(I)) : (c.value = void 0, k.delete(I));
      }), $t(() => k.delete(I));
    }
    const T = Qy({
      disabled: f,
      state: _
    });
    return Bo("checkbox", T, n, a, F), (k, I) => {
      var Z, K, ye;
      return b(), $(pe, null, [(b(), U(Da((Z = m(r)) != null && Z.rovingFocus.value ? m(r).RovingFocusItem : m(Te)), ke({
        ...(K = m(u)) == null ? void 0 : K.dataAttributes.value,
        "aria-controls": L.value,
        ...k.$attrs,
        ...m(N),
        ...D()
      }, {
        id: y.value,
        ref: m(l),
        role: "checkbox",
        "as-child": e.asChild,
        as: e.as,
        type: e.as === "button" ? "button" : void 0,
        "aria-checked": m(Di)(_.value) ? "mixed" : _.value,
        "aria-required": C.value,
        "aria-label": k.$attrs["aria-label"] || S.value,
        "data-state": m(Fd)(_.value),
        "aria-disabled": v.value ? "true" : void 0,
        "data-disabled": f.value ? "" : void 0,
        disabled: m(Un)(f.value, n.as, n.asChild),
        focusable: (ye = m(r)) != null && ye.rovingFocus.value ? !f.value : void 0,
        onKeydown: ct(Xe(() => {
        }, ["prevent"]), ["enter"]),
        onClick: F,
        onFocus: J,
        onBlur: H
      }), {
        default: O(() => [ae(k.$slots, "default", {
          modelValue: m(d),
          state: _.value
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
      ])), !m(r) && w.value && m(M) ? (b(), U(m(Ai), ke({
        key: 0,
        type: "checkbox",
        checked: !!_.value,
        name: w.value,
        value: e.value,
        disabled: f.value,
        required: C.value
      }, m(N)), null, 16, [
        "checked",
        "name",
        "value",
        "disabled",
        "required"
      ])) : ee("v-if", !0)], 64);
    };
  }
}), Dd = tb, nb = /* @__PURE__ */ me({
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
    const { forwardRef: t } = $e(), n = Zy();
    return (o, l) => (b(), U(m(No), { present: e.forceMount || m(Di)(m(n).state.value) || m(n).state.value === !0 }, {
      default: O(() => [V(m(Te), ke({
        ref: m(t),
        "data-state": m(Fd)(m(n).state.value),
        "data-disabled": m(n).disabled.value ? "" : void 0,
        style: { pointerEvents: "none" },
        "as-child": e.asChild,
        as: e.as
      }, o.$attrs), {
        default: O(() => [ae(o.$slots, "default")]),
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
}), Ld = nb, ob = /* @__PURE__ */ me({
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
    const t = e, { forwardRef: n, currentElement: o } = $e(), l = R(!1), a = 'img[alt]:not([alt=""]), [aria-label], [aria-labelledby], [title]', r = "a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]";
    function i() {
      var p;
      const s = o.value;
      if (!s || typeof s.matches != "function") {
        l.value = !1;
        return;
      }
      const c = ((p = s.textContent) == null ? void 0 : p.trim()) ?? "", u = s.matches(r) || !!s.querySelector(r), d = s.matches(a) || !!s.querySelector(a);
      l.value = !u && !d && (c === "" || c === "…" || c === "...");
    }
    return ze(i), Qv(o, i, {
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
    }), (s, c) => (b(), U(m(Te), ke(t, {
      ref: m(n),
      "data-type": "ellipsis",
      "aria-hidden": l.value ? !0 : void 0
    }), {
      default: O(() => [ae(s.$slots, "default", {}, () => [c[0] || (c[0] = he("…", -1))])]),
      _: 3
    }, 16, ["aria-hidden"]));
  }
}), lb = ob;
const [Ko, ab] = /* @__PURE__ */ ot("PaginationRoot");
var rb = /* @__PURE__ */ me({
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
    const n = e, o = t, l = _n(), a = La(), r = P(() => n.as === "nav" && !n.asChild && !a["aria-labelledby"] ? l("paginationLabel") : void 0), { siblingCount: i, disabled: s, showEdges: c } = an(n);
    $e();
    let u;
    const d = /* @__PURE__ */ ln(n, "page", o, {
      defaultValue: n.defaultPage,
      passive: n.page === void 0,
      shouldEmit: (v) => v !== u
    }), p = P(() => Math.max(1, Math.ceil(n.total / (n.itemsPerPage || 1)))), f = P({
      get: () => n.clampPage ? ir(d.value, 1, p.value) : d.value,
      set(v) {
        d.value = ir(v, 1, p.value);
      }
    });
    return fe([
      () => n.clampPage,
      d,
      p
    ], ([v, h, y]) => {
      const w = ir(h, 1, y);
      !v || h === w || (u = w, o("update:page", w), d.value = w, We(() => u = void 0));
    }, { immediate: !0 }), ab({
      page: f,
      onPageChange(v) {
        f.value = v;
      },
      pageCount: p,
      siblingCount: i,
      disabled: s,
      showEdges: c
    }), (v, h) => (b(), U(m(Te), {
      as: e.as,
      "as-child": e.asChild,
      "aria-label": r.value
    }, {
      default: O(() => [ae(v.$slots, "default", {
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
}), ib = rb, sb = /* @__PURE__ */ me({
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
    const t = e, n = _n(), o = Ko();
    $e();
    const l = P(() => o.page.value === 1 || o.disabled.value);
    return (a, r) => (b(), U(m(Te), ke(t, {
      "aria-label": m(n)("paginationFirst"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(Un)(l.value, t.as, t.asChild),
      onClick: r[0] || (r[0] = (i) => !l.value && m(o).onPageChange(1))
    }), {
      default: O(() => [ae(a.$slots, "default", {}, () => [r[1] || (r[1] = he("First page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), ub = sb, cb = /* @__PURE__ */ me({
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
    const t = e, n = _n(), o = Ko();
    $e();
    const l = P(() => o.page.value === o.pageCount.value || o.disabled.value);
    return (a, r) => (b(), U(m(Te), ke(t, {
      "aria-label": m(n)("paginationLast"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(Un)(l.value, t.as, t.asChild),
      onClick: r[0] || (r[0] = (i) => !l.value && m(o).onPageChange(m(o).pageCount.value))
    }), {
      default: O(() => [ae(a.$slots, "default", {}, () => [r[1] || (r[1] = he("Last page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), db = cb;
function Sn(e, t) {
  const n = t - e + 1;
  return Array.from({ length: n }, (o, l) => l + e);
}
function fb(e) {
  return e.map((t) => typeof t == "number" ? {
    type: "page",
    value: t
  } : { type: "ellipsis" });
}
const Vl = "ellipsis";
function pb(e, t, n, o) {
  const a = t, r = Math.max(e - n, 1), i = Math.min(e + n, a);
  if (o) {
    const c = Math.min(2 * n + 5, t) - 2, u = r > 3 && Math.abs(a - c - 1 + 1) > 2 && Math.abs(r - 1) > 2, d = i < a - 2 && Math.abs(a - c) > 2 && Math.abs(a - i) > 2;
    if (!u && d)
      return [
        ...Sn(1, c),
        Vl,
        a
      ];
    if (u && !d) {
      const f = Sn(a - c + 1, a);
      return [
        1,
        Vl,
        ...f
      ];
    }
    if (u && d) {
      const f = Sn(r, i);
      return [
        1,
        Vl,
        ...f,
        Vl,
        a
      ];
    }
    return Sn(1, a);
  } else {
    const s = n * 2 + 1;
    return t < s ? Sn(1, a) : e <= n + 1 ? Sn(1, s) : t - e <= n ? Sn(t - s + 1, a) : Sn(r, i);
  }
}
var vb = /* @__PURE__ */ me({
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
    const n = Ko(), o = P(() => fb(pb(n.page.value, n.pageCount.value, n.siblingCount.value, n.showEdges.value)));
    return (l, a) => (b(), U(m(Te), Bn(jn(t)), {
      default: O(() => [ae(l.$slots, "default", { items: o.value })]),
      _: 3
    }, 16));
  }
}), mb = vb, hb = /* @__PURE__ */ me({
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
    const t = e, n = _n();
    $e();
    const o = Ko(), l = P(() => o.page.value === t.value), a = P(() => o.disabled.value);
    return (r, i) => (b(), U(m(Te), ke(t, {
      "data-type": "page",
      "aria-label": m(n)("paginationPage", { page: e.value }),
      "aria-current": l.value ? "page" : void 0,
      "data-selected": l.value ? "true" : void 0,
      disabled: m(Un)(a.value, t.as, t.asChild),
      type: e.as === "button" ? "button" : void 0,
      onClick: i[0] || (i[0] = (s) => !a.value && m(o).onPageChange(e.value))
    }), {
      default: O(() => [ae(r.$slots, "default", {}, () => [he(z(e.value), 1)])]),
      _: 3
    }, 16, [
      "aria-label",
      "aria-current",
      "data-selected",
      "disabled",
      "type"
    ]));
  }
}), gb = hb, yb = /* @__PURE__ */ me({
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
    const t = e, n = _n();
    $e();
    const o = Ko(), l = P(() => o.page.value >= o.pageCount.value || o.disabled.value);
    return (a, r) => (b(), U(m(Te), ke(t, {
      "aria-label": m(n)("paginationNext"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(Un)(l.value, t.as, t.asChild),
      onClick: r[0] || (r[0] = (i) => !l.value && m(o).onPageChange(m(o).page.value + 1))
    }), {
      default: O(() => [ae(a.$slots, "default", {}, () => [r[1] || (r[1] = he("Next page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), bb = yb, wb = /* @__PURE__ */ me({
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
    const t = e, n = _n();
    $e();
    const o = Ko(), l = P(() => o.page.value <= 1 || o.disabled.value);
    return (a, r) => (b(), U(m(Te), ke(t, {
      "aria-label": m(n)("paginationPrev"),
      type: e.as === "button" ? "button" : void 0,
      disabled: m(Un)(l.value, t.as, t.asChild),
      onClick: r[0] || (r[0] = (i) => !l.value && m(o).onPageChange(m(o).page.value - 1))
    }), {
      default: O(() => [ae(a.$slots, "default", {}, () => [r[1] || (r[1] = he("Prev page", -1))])]),
      _: 3
    }, 16, [
      "aria-label",
      "type",
      "disabled"
    ]));
  }
}), _b = wb;
const wl = 100, [Cb, xb] = /* @__PURE__ */ ot("ProgressRoot"), xa = (e) => typeof e == "number";
function Sb(e, t) {
  return oo(e) || xa(e) && !Number.isNaN(e) && e <= t && e >= 0 ? e : (console.error(`Invalid prop \`value\` of value \`${e}\` supplied to \`ProgressRoot\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${wl} if no \`max\` prop is set)
  - \`null\`  or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`), null);
}
function kb(e) {
  return xa(e) && !Number.isNaN(e) && e > 0 ? e : (console.error(`Invalid prop \`max\` of value \`${e}\` supplied to \`ProgressRoot\`. Only numbers greater than 0 are valid max values. Defaulting to \`${wl}\`.`), wl);
}
var Eb = /* @__PURE__ */ me({
  __name: "ProgressRoot",
  props: {
    modelValue: {
      type: [Number, null],
      required: !1
    },
    max: {
      type: Number,
      required: !1,
      default: wl
    },
    getValueLabel: {
      type: Function,
      required: !1,
      default: (e, t) => xa(e) ? `${Math.round(e / t * wl)}%` : void 0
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
    const l = /* @__PURE__ */ ln(n, "modelValue", o), a = P(() => kb(n.max)), r = P(() => Sb(l.value, a.value));
    Nt(() => {
      a.value !== n.max && o("update:max", a.value);
    }), hi(() => {
      r.value !== l.value && (l.value = r.value);
    });
    const i = P(() => oo(r.value) ? "indeterminate" : r.value === a.value ? "complete" : "loading");
    return xb({
      modelValue: r,
      max: a,
      progressState: i
    }), (s, c) => {
      var u;
      return b(), U(m(Te), {
        "as-child": e.asChild,
        as: e.as,
        "aria-valuemax": a.value,
        "aria-valuemin": 0,
        "aria-valuenow": xa(r.value) ? r.value : void 0,
        "aria-valuetext": (u = e.getValueText) == null ? void 0 : u.call(e, r.value, a.value),
        "aria-label": e.getValueLabel(r.value, a.value),
        role: "progressbar",
        "data-state": i.value,
        "data-value": r.value ?? void 0,
        "data-max": a.value
      }, {
        default: O(() => [ae(s.$slots, "default", { modelValue: r.value })]),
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
}), Ob = Eb, Ab = /* @__PURE__ */ me({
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
    const t = e, n = Cb();
    return $e(), (o, l) => {
      var a;
      return b(), U(m(Te), ke(t, {
        "data-state": m(n).progressState.value,
        "data-value": ((a = m(n).modelValue) == null ? void 0 : a.value) ?? void 0,
        "data-max": m(n).max.value
      }), {
        default: O(() => [ae(o.$slots, "default")]),
        _: 3
      }, 16, [
        "data-state",
        "data-value",
        "data-max"
      ]);
    };
  }
}), Pb = Ab;
const [Tb, $b] = /* @__PURE__ */ ot("SwitchRoot");
var Ib = /* @__PURE__ */ me({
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
    const n = e, o = t, { disabled: l } = an(n), a = Md(n, o, n.defaultValue ?? n.falseValue), r = P(() => a.value === n.trueValue);
    function i() {
      l.value || (a.value = r.value ? n.falseValue : n.trueValue);
    }
    const { forwardRef: s, currentElement: c } = $e(), u = Si(c), d = Wc(), p = P(() => {
      var v;
      return n.id && c.value ? (v = document.querySelector(`[for="${n.id}"]`)) == null ? void 0 : v.innerText : void 0;
    }), f = $b({
      checked: r,
      toggleCheck: i,
      disabled: l
    });
    return Bo("switch", f, n, c), (v, h) => (b(), $(pe, null, [V(m(Te), ke({
      id: e.id,
      ref: m(s),
      role: "switch",
      type: e.as === "button" ? "button" : void 0,
      value: e.value,
      "aria-label": v.$attrs["aria-label"] || p.value,
      "aria-checked": r.value,
      "aria-required": e.required,
      "data-state": r.value ? "checked" : "unchecked",
      "data-disabled": m(l) ? "" : void 0,
      "as-child": e.asChild,
      as: e.as,
      disabled: m(Un)(m(l), n.as, n.asChild)
    }, {
      ...m(d),
      ...v.$attrs
    }, {
      onClick: i,
      onKeydown: ct(Xe(i, ["prevent"]), ["enter"])
    }), {
      default: O(() => [ae(v.$slots, "default", {
        modelValue: m(a),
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
    ]), m(u) && e.name ? (b(), U(m(Ai), ke({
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
}), Rb = Ib, Fb = /* @__PURE__ */ me({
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
    const t = Tb();
    return $e(), (n, o) => (b(), U(m(Te), {
      "data-state": m(t).checked.value ? "checked" : "unchecked",
      "data-disabled": m(t).disabled.value ? "" : void 0,
      "as-child": e.asChild,
      as: e.as
    }, {
      default: O(() => [ae(n.$slots, "default")]),
      _: 3
    }, 8, [
      "data-state",
      "data-disabled",
      "as-child",
      "as"
    ]));
  }
}), qb = Fb;
const Mb = Symbol("ToastManagerSubscribe");
let hr = 0;
function Db() {
  return hr = (hr + 1) % Number.MAX_SAFE_INTEGER, `reka-toast-${hr}`;
}
function nu(e, t) {
  const n = typeof e == "function" ? e(t) : e;
  return typeof n == "string" ? { description: n } : n;
}
function Lb(e, t, n, o) {
  const l = typeof t.loading == "string" ? { description: t.loading } : t.loading, a = Symbol(), r = n({
    ...l,
    status: "loading"
  }, a);
  return e.then((i) => (o(r, {
    ...nu(t.success, i),
    status: "success"
  }, a), i), (i) => {
    throw o(r, {
      ...nu(t.error, i),
      status: "error"
    }, a), i;
  });
}
var Vb = /* @__PURE__ */ me({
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
    return (t, n) => (b(), U(m(Te), {
      as: e.as,
      "as-child": e.asChild,
      "data-reka-toast-announce-exclude": "",
      "data-reka-toast-announce-alt": e.altText || void 0
    }, {
      default: O(() => [ae(t.$slots, "default")]),
      _: 3
    }, 8, [
      "as",
      "as-child",
      "data-reka-toast-announce-alt"
    ]));
  }
}), Bb = Vb;
function Nb() {
  const e = ut([]), t = /* @__PURE__ */ Nn(/* @__PURE__ */ new Map()), n = /* @__PURE__ */ new Map();
  function o(c) {
    return e.value.find((u) => u.id === c);
  }
  function l(c, u) {
    e.value = e.value.map((d) => d.id === c ? u : d);
  }
  function a(c) {
    var d;
    const u = o(c);
    !u || u.open || (n.delete(c), e.value = e.value.filter((p) => p.id !== c), t.delete(c), (d = u.onRemove) == null || d.call(u));
  }
  function r(c, u) {
    const d = c.id ?? Db(), p = o(d);
    if (u ? n.set(d, u) : p != null && p.open || n.delete(d), p != null && p.open) {
      const { id: v, ...h } = c;
      return l(d, {
        ...p,
        ...h,
        updateKey: p.updateKey + 1
      }), t.set(d, (t.get(d) ?? 0) + 1), d;
    }
    const f = p ? e.value.filter((v) => v.id !== d) : e.value;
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
    const f = typeof u == "function" ? u(p) : u, v = o(c);
    v != null && v.open && l(c, {
      ...v,
      ...f,
      id: c,
      open: !0,
      updateKey: v.updateKey + 1
    });
  }
  return {
    onManagerEvent(c) {
      c.action === "add" ? r(c.options, c.promiseKey) : c.action === "close" ? i(c.id) : s(c.id, c.updates, c.promiseKey);
    },
    toasts: e,
    add: r,
    close: i,
    update: s,
    promise: (c, u) => Lb(c, u, r, s),
    remove: a,
    getRestartKey: (c) => t.get(c) ?? 0
  };
}
const [Ol, jb] = /* @__PURE__ */ ot("ToastProvider");
var Ub = /* @__PURE__ */ me({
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
    const t = e, n = _n(), o = P(() => t.label ?? n("toastLabel")), { duration: l, disableSwipe: a, swipeDirection: r, swipeThreshold: i, disableHoverPause: s, disableWindowBlurPause: c } = an(t);
    jo({ isProvider: !0 });
    const u = R(), d = R(0), p = R(!1), f = R(!1), v = Nb();
    ze(() => {
      fe(() => t.toastManager, (_, F, M) => {
        if (!_) return;
        const N = _[Mb](v.onManagerEvent);
        M(N);
      }, { immediate: !0 });
    });
    const h = Vu([]);
    let y = 0;
    const w = P(() => {
      const _ = [...h].sort((j, S) => S.seq - j.seq), F = /* @__PURE__ */ new Map();
      let M = 0, N = 0;
      return _.forEach((j, S) => {
        const D = !j.open;
        F.set(j, {
          index: D ? S : M,
          offsetY: N,
          limited: !D && t.limit !== void 0 && M >= t.limit
        }), D || (N += j.height, M++);
      }), {
        ordered: _,
        states: F
      };
    }), C = R(!1), g = R(!1);
    if (t.label && typeof t.label == "string" && !t.label.trim()) {
      const _ = "Invalid prop `label` supplied to `ToastProvider`. Expected non-empty `string`.";
      throw new Error(_);
    }
    return jb({
      label: o,
      duration: l,
      disableSwipe: a,
      swipeDirection: r,
      swipeThreshold: i,
      disableHoverPause: s,
      disableWindowBlurPause: c,
      toastCount: d,
      viewport: u,
      onViewportChange(_) {
        u.value = _;
      },
      onToastAdd() {
        d.value++;
      },
      onToastRemove() {
        d.value--;
      },
      isFocusedToastEscapeKeyDownRef: p,
      isClosePausedRef: f,
      toastStore: v,
      hovering: C,
      focused: g,
      expanded: P(() => C.value || g.value),
      frontmostHeight: P(() => {
        var _;
        return ((_ = w.value.ordered.find((F) => F.open)) == null ? void 0 : _.height) || void 0;
      }),
      closingCount: P(() => h.filter((_) => !_.open).length),
      registerToast(_) {
        return _.seq = ++y, h.push(_), () => {
          const F = h.indexOf(_);
          F !== -1 && h.splice(F, 1);
        };
      },
      reopenToast(_) {
        _.seq = ++y;
      },
      getToastStack(_) {
        return w.value.states.get(_) ?? {
          index: 0,
          offsetY: 0,
          limited: !1
        };
      }
    }), (_, F) => ae(_.$slots, "default");
  }
}), Hb = Ub, Kb = /* @__PURE__ */ me({
  __name: "ToastAnnounce",
  setup(e) {
    const t = Ol(), n = Xv(1e3), o = R(!1);
    let l = 0, a = 0;
    return rt && (l = requestAnimationFrame(() => {
      a = requestAnimationFrame(() => {
        o.value = !0;
      });
    }), Do(() => {
      cancelAnimationFrame(l), cancelAnimationFrame(a);
    })), (r, i) => m(n) || o.value ? (b(), U(m(Oi), { key: 0 }, {
      default: O(() => [he(z(m(t).label.value) + " ", 1), ae(r.$slots, "default")]),
      _: 3
    })) : ee("v-if", !0);
  }
}), zb = Kb;
const [Wb, Q_] = /* @__PURE__ */ ot("ToastPositioner"), Gb = "toast.swipeStart", Yb = "toast.swipeMove", Jb = "toast.swipeCancel", Xb = "toast.swipeEnd", Jr = "toast.viewportPause", Xr = "toast.viewportResume";
function Bl(e, t, n) {
  const o = n.originalEvent.currentTarget, l = new CustomEvent(e, {
    bubbles: !1,
    cancelable: !0,
    detail: n
  });
  t && o.addEventListener(e, t, { once: !0 }), o.dispatchEvent(l);
}
function ou(e, t, n = 0) {
  const o = Math.abs(e.x), l = Math.abs(e.y), a = o > l;
  return t === "left" || t === "right" ? a && o > n : !a && l > n;
}
function Vd(e) {
  const t = [];
  return Array.from(e.childNodes).forEach((o) => {
    if (o.nodeType === o.TEXT_NODE && o.textContent && t.push(o.textContent), Vv(o)) {
      const l = o.ariaHidden || o.hidden || o.style.display === "none", a = o.dataset.rekaToastAnnounceExclude === "";
      if (!l) if (a) {
        const r = o.dataset.rekaToastAnnounceAlt;
        r && t.push(r);
      } else t.push(...Vd(o));
    }
  }), t;
}
const [Bd, Zb] = /* @__PURE__ */ ot("ToastRoot");
var Qb = /* @__PURE__ */ me({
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
    const n = e, o = t, { forwardRef: l, currentElement: a } = $e(), { CollectionItem: r } = jo(), i = Ol(), s = R(null), c = R(null), u = P(() => typeof n.duration == "number" ? n.duration : i.duration.value), d = R(0), p = R(u.value), f = R(0), v = R(u.value), h = tm(() => {
      const S = Date.now() - d.value;
      v.value = Math.max(p.value - S, 0);
    }, { fpsLimit: 60 });
    function y(S) {
      S <= 0 || S === Number.POSITIVE_INFINITY || rt && (window.clearTimeout(f.value), d.value = Date.now(), f.value = window.setTimeout(w, S));
    }
    function w(S) {
      var H, re;
      const D = !(S != null && S.pointerType);
      ((H = a.value) == null ? void 0 : H.contains(Ye())) && D && ((re = i.viewport.value) == null || re.focus()), o("close");
    }
    const C = Wb(null), g = ut(null);
    fe([a, () => {
      var S;
      return (S = n.toast) == null ? void 0 : S.updateKey;
    }], ([S]) => {
      g.value = S ? Vd(S) : null;
    }, {
      flush: "post",
      immediate: !0
    });
    const _ = /* @__PURE__ */ Nn({
      seq: 0,
      height: 0,
      open: n.open
    }), F = P(() => i.getToastStack(_));
    function M() {
      const S = a.value;
      if (!S) return;
      const D = S.style.height;
      S.style.height = "auto", _.height = S.offsetHeight, S.style.height = D;
    }
    if (om(a, M), fe(() => {
      var S;
      return (S = n.toast) == null ? void 0 : S.updateKey;
    }, M, { flush: "post" }), fe(() => n.open, (S, D) => {
      _.open = S, S && !D && i.reopenToast(_);
    }), n.type && !["foreground", "background"].includes(n.type)) {
      const S = "Invalid prop `type` supplied to `Toast`. Expected `foreground | background`.";
      throw new Error(S);
    }
    Nt((S) => {
      const D = i.viewport.value;
      if (D) {
        const J = () => {
          n.open && y(p.value), h.resume(), o("resume");
        }, H = () => {
          const re = Date.now() - d.value;
          p.value = p.value - re, window.clearTimeout(f.value), h.pause(), o("pause");
        };
        D.addEventListener(Jr, H), D.addEventListener(Xr, J), S(() => {
          D.removeEventListener(Jr, H), D.removeEventListener(Xr, J);
        });
      }
    });
    const N = P(() => n.toast ? i.toastStore.getRestartKey(n.toast.id) : 0);
    fe([
      () => n.open,
      u,
      N
    ], () => {
      rt && window.clearTimeout(f.value), p.value = u.value, n.open && !i.isClosePausedRef.value && y(u.value);
    }, { immediate: !0 }), Bc("Escape", (S) => {
      var J, H, re;
      const D = (H = (J = S.target) == null ? void 0 : J.closest) == null ? void 0 : H.call(J, "[data-dismissable-layer]");
      D && ((re = a.value) != null && re.contains(D)) || (S.stopPropagation(), o("escapeKeyDown", S), S.defaultPrevented || (S.preventDefault(), i.isFocusedToastEscapeKeyDownRef.value = !0, w()));
    }, { target: a });
    let j;
    return ze(() => {
      i.onToastAdd(), j = i.registerToast(_), M();
    }), Pt(() => {
      window.clearTimeout(f.value), i.onToastRemove(), j == null || j();
    }), Zb({
      onClose: w,
      toast: Uu(n, "toast")
    }), (S, D) => {
      var J;
      return b(), $(pe, null, [g.value ? (b(), U(zb, {
        key: ((J = e.toast) == null ? void 0 : J.updateKey) ?? 0,
        role: "alert",
        "aria-live": e.type === "foreground" ? "assertive" : "polite"
      }, {
        default: O(() => [(b(!0), $(pe, null, Ve(g.value, (H, re) => (b(), $(pe, { key: re }, [he(z(H), 1)], 64))), 128))]),
        _: 1
      }, 8, ["aria-live"])) : ee("v-if", !0), m(i).viewport.value || m(C) ? (b(), U(ci, {
        key: 1,
        to: m(i).viewport.value ?? "body",
        disabled: !!m(C)
      }, [V(m(r), null, {
        default: O(() => {
          var H;
          return [V(m(Te), ke({
            ref: m(l),
            tabindex: "0"
          }, S.$attrs, {
            as: e.as,
            "as-child": e.asChild,
            "data-state": e.open ? "open" : "closed",
            "data-swipe-direction": m(i).swipeDirection.value,
            "data-status": (H = e.toast) == null ? void 0 : H.status,
            "data-expanded": m(i).expanded.value ? "" : void 0,
            "data-limited": F.value.limited ? "" : void 0,
            inert: F.value.limited || void 0,
            style: {
              ...m(i).disableSwipe.value ? void 0 : {
                userSelect: "none",
                touchAction: "none"
              },
              "--reka-toast-index": F.value.index,
              "--reka-toast-offset-y": `${F.value.offsetY}px`,
              "--reka-toast-height": _.height ? `${_.height}px` : void 0
            },
            onPointerdown: D[0] || (D[0] = Xe((re) => {
              m(i).disableSwipe.value || (s.value = {
                x: re.clientX,
                y: re.clientY
              });
            }, ["left"])),
            onPointermove: D[1] || (D[1] = (re) => {
              if (m(i).disableSwipe.value || !s.value) return;
              const oe = re.clientX - s.value.x, L = re.clientY - s.value.y, T = !!c.value, k = ["left", "right"].includes(m(i).swipeDirection.value), I = ["left", "up"].includes(m(i).swipeDirection.value) ? Math.min : Math.max, Z = k ? I(0, oe) : 0, K = k ? 0 : I(0, L), ye = re.pointerType === "touch" ? 10 : 2, be = {
                x: Z,
                y: K
              }, je = {
                originalEvent: re,
                delta: be
              };
              T ? (c.value = be, m(Bl)(m(Yb), (Me) => o("swipeMove", Me), je)) : m(ou)(be, m(i).swipeDirection.value, ye) ? (c.value = be, m(Bl)(m(Gb), (Me) => o("swipeStart", Me), je), re.target.setPointerCapture(re.pointerId)) : (Math.abs(oe) > ye || Math.abs(L) > ye) && (s.value = null);
            }),
            onPointerup: D[2] || (D[2] = (re) => {
              if (m(i).disableSwipe.value) return;
              const oe = c.value, L = re.target;
              if (L.hasPointerCapture(re.pointerId) && L.releasePointerCapture(re.pointerId), c.value = null, s.value = null, oe) {
                const T = re.currentTarget, k = {
                  originalEvent: re,
                  delta: oe
                };
                m(ou)(oe, m(i).swipeDirection.value, m(i).swipeThreshold.value) ? m(Bl)(m(Xb), (I) => o("swipeEnd", I), k) : m(Bl)(m(Jb), (I) => o("swipeCancel", I), k), T == null || T.addEventListener("click", (I) => I.preventDefault(), { once: !0 });
              }
            })
          }), {
            default: O(() => [ae(S.$slots, "default", {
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
}), e0 = Qb, t0 = /* @__PURE__ */ me({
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
    const t = e, n = Bd(), { forwardRef: o } = $e();
    return (l, a) => (b(), U(Bb, { "as-child": "" }, {
      default: O(() => [V(m(Te), ke(t, {
        ref: m(o),
        type: e.as === "button" ? "button" : void 0,
        onClick: m(n).onClose
      }), {
        default: O(() => [ae(l.$slots, "default")]),
        _: 3
      }, 16, ["type", "onClick"])]),
      _: 3
    }));
  }
}), n0 = t0, o0 = /* @__PURE__ */ me({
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
    const n = Bd(null);
    return (o, l) => {
      var a;
      return o.$slots.default || !((a = m(n)) != null && a.toast.value) || m(n).toast.value.description ? (b(), U(m(Te), Bn(ke({ key: 0 }, t)), {
        default: O(() => [ae(o.$slots, "default", {}, () => {
          var r, i;
          return [he(z((i = (r = m(n)) == null ? void 0 : r.toast.value) == null ? void 0 : i.description), 1)];
        })]),
        _: 3
      }, 16)) : ee("v-if", !0);
    };
  }
}), l0 = o0, a0 = /* @__PURE__ */ me({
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
    const n = e, o = t, { forwardRef: l } = $e(), a = /* @__PURE__ */ ln(n, "open", o, {
      defaultValue: n.defaultOpen,
      passive: n.open === void 0
    }), r = Ol(), i = P(() => n.toast ? n.toast.open : a.value), s = P(() => {
      var p;
      return ((p = n.toast) == null ? void 0 : p.type) ?? n.type;
    }), c = P(() => {
      var p, f;
      return ((p = n.toast) == null ? void 0 : p.status) === "loading" ? Number.POSITIVE_INFINITY : ((f = n.toast) == null ? void 0 : f.duration) ?? n.duration;
    });
    function u() {
      n.toast ? (r.toastStore.close(n.toast.id), o("update:open", !1)) : a.value = !1;
    }
    const d = R(!1);
    return fe([() => n.toast, d], ([p, f]) => {
      p && !p.open && !f && r.toastStore.remove(p.id);
    }, { immediate: !0 }), (p, f) => (b(), U(m(No), { present: e.forceMount || i.value }, {
      default: O(() => [V(e0, ke({
        ref: m(l),
        open: i.value,
        type: s.value,
        as: e.as,
        "as-child": e.asChild,
        duration: c.value,
        toast: e.toast
      }, p.$attrs, {
        onVnodeMounted: f[0] || (f[0] = (v) => d.value = !0),
        onVnodeUnmounted: f[1] || (f[1] = (v) => d.value = !1),
        onClose: u,
        onPause: f[2] || (f[2] = (v) => o("pause")),
        onResume: f[3] || (f[3] = (v) => o("resume")),
        onEscapeKeyDown: f[4] || (f[4] = (v) => o("escapeKeyDown", v)),
        onSwipeStart: f[5] || (f[5] = (v) => {
          o("swipeStart", v), v.defaultPrevented || v.currentTarget.setAttribute("data-swipe", "start");
        }),
        onSwipeMove: f[6] || (f[6] = (v) => {
          if (o("swipeMove", v), !v.defaultPrevented) {
            const { x: h, y } = v.detail.delta, w = v.currentTarget;
            w.setAttribute("data-swipe", "move"), w.style.setProperty("--reka-toast-swipe-move-x", `${h}px`), w.style.setProperty("--reka-toast-swipe-move-y", `${y}px`);
          }
        }),
        onSwipeCancel: f[7] || (f[7] = (v) => {
          if (o("swipeCancel", v), !v.defaultPrevented) {
            const h = v.currentTarget;
            h.setAttribute("data-swipe", "cancel"), h.style.removeProperty("--reka-toast-swipe-move-x"), h.style.removeProperty("--reka-toast-swipe-move-y"), h.style.removeProperty("--reka-toast-swipe-end-x"), h.style.removeProperty("--reka-toast-swipe-end-y");
          }
        }),
        onSwipeEnd: f[8] || (f[8] = (v) => {
          if (o("swipeEnd", v), !v.defaultPrevented) {
            const { x: h, y } = v.detail.delta, w = v.currentTarget;
            w.setAttribute("data-swipe", "end"), w.style.removeProperty("--reka-toast-swipe-move-x"), w.style.removeProperty("--reka-toast-swipe-move-y"), w.style.setProperty("--reka-toast-swipe-end-x", `${h}px`), w.style.setProperty("--reka-toast-swipe-end-y", `${y}px`), u();
          }
        })
      }), {
        default: O(({ remaining: v, duration: h }) => [ae(p.$slots, "default", {
          remaining: v,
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
}), r0 = a0, i0 = /* @__PURE__ */ me({
  __name: "FocusProxy",
  emits: ["focusFromOutsideViewport"],
  setup(e, { emit: t }) {
    const n = t, o = Ol();
    return (l, a) => (b(), U(m(Oi), {
      tabindex: "0",
      style: { position: "fixed" },
      onFocus: a[0] || (a[0] = (r) => {
        var c;
        const i = r.relatedTarget;
        !((c = m(o).viewport.value) != null && c.contains(i)) && n("focusFromOutsideViewport");
      })
    }, {
      default: O(() => [ae(l.$slots, "default")]),
      _: 3
    }));
  }
}), lu = i0, s0 = /* @__PURE__ */ me({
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
    const t = e, n = _n(), { hotkey: o, label: l } = an(t), { forwardRef: a, currentElement: r } = $e(), { CollectionSlot: i, getItems: s } = jo(), c = Ol(), u = P(() => c.toastCount.value > 0), d = R(), p = R(), f = R(!1);
    let v = !1;
    const h = /Key/g, y = /Digit/g, w = P(() => o.value.join("+").replace(h, "").replace(y, "")), C = R();
    let g = null;
    const _ = ut();
    let F;
    function M(L) {
      g = L, a(L);
    }
    const N = [
      "altKey",
      "ctrlKey",
      "metaKey",
      "shiftKey"
    ];
    function j(L, T) {
      return N.includes(T) ? L[T] : L.code === T || L.key === T;
    }
    ao("keydown", (L) => {
      var k;
      o.value.length !== 0 && o.value.every((I) => j(L, I)) && ((k = _.value) == null || k.focus());
    }), ze(() => {
      c.onViewportChange(r.value), _.value = r.value, F = new MutationObserver(() => {
        const L = ki(g);
        L instanceof HTMLElement ? _.value = L : _.value && (c.focused.value = !1, S.value = !0, H() || J(_.value));
      }), F.observe(Bt(C), { childList: !0 });
    }), $t(() => F == null ? void 0 : F.disconnect());
    const S = R(!1);
    fe(_, (L) => {
      const T = c.viewport.value;
      if (!(!L || L === T)) {
        if (!T) {
          c.onViewportChange(L);
          return;
        }
        H() || J(T), c.focused.value = L.contains(Ye()), S.value = !0, c.onViewportChange(L);
      }
    }, { flush: "post" }), fe([S, c.closingCount], ([L, T]) => {
      L && T === 0 && (c.hovering.value = !1, S.value = !1);
    }), fe(u, (L) => {
      L || (c.hovering.value = !1, c.focused.value = !1, S.value = !1);
    });
    function D(L) {
      c.isClosePausedRef.value || (L == null || L.dispatchEvent(new CustomEvent(Jr)), c.isClosePausedRef.value = !0);
    }
    function J(L) {
      c.isClosePausedRef.value && (L == null || L.dispatchEvent(new CustomEvent(Xr)), c.isClosePausedRef.value = !1);
    }
    function H() {
      return !c.disableWindowBlurPause.value && !document.hasFocus();
    }
    ao("focus", () => {
      f.value = !1;
      const L = _.value;
      u.value && L && (c.focused.value = L.contains(Ye())), re() || J(L);
    });
    function re() {
      const { focused: L, hovering: T, disableHoverPause: k, disableWindowBlurPause: I } = c;
      return L.value || v || !k.value && T.value && !S.value || !I.value && f.value;
    }
    fe([c.disableHoverPause, c.disableWindowBlurPause], () => {
      u.value && (re() ? D(_.value) : J(_.value));
    }), Nt((L) => {
      const T = _.value;
      if (u.value && T) {
        const k = () => D(T), I = () => {
          c.disableHoverPause.value || D(T);
        }, Z = () => {
          f.value = !0, c.disableWindowBlurPause.value || D(T);
        }, K = () => J(T), ye = () => {
          c.disableHoverPause.value && (v = !0, D(T));
        }, be = () => {
          v && (v = !1, re() || K());
        }, je = (ve) => {
          const Ie = !T.contains(ve.relatedTarget), st = c.disableWindowBlurPause.value && T.contains(Ye());
          Ie && !st && (c.focused.value = !1, re() || K());
        }, Me = () => {
          S.value = !0;
          const ve = T.contains(Ye()), Ie = !c.disableWindowBlurPause.value && f.value;
          !ve && !v && !Ie && K();
        }, Pe = () => {
          S.value = !1, c.hovering.value = !0;
        }, He = () => {
          c.focused.value = !0;
        }, Se = (ve) => {
          var qe, x, E;
          const Ie = ve.altKey || ve.ctrlKey || ve.metaKey;
          if (ve.key === "Tab" && !Ie) {
            const B = Ye(), te = ve.shiftKey;
            if (ve.target === T && te) {
              (qe = d.value) == null || qe.focus();
              return;
            }
            const ce = oe({ tabbingDirection: te ? "backwards" : "forwards" });
            Ql(id(ce, B)) ? ve.preventDefault() : te ? (x = d.value) == null || x.focus() : (E = p.value) == null || E.focus();
          }
        };
        T.addEventListener("focusin", k), T.addEventListener("focusin", He), T.addEventListener("focusout", je), T.addEventListener("pointermove", I), T.addEventListener("pointermove", Pe), T.addEventListener("pointerleave", Me), T.addEventListener("keydown", Se), T.addEventListener("pointerdown", ye), window.addEventListener("pointerup", be), window.addEventListener("pointercancel", be), window.addEventListener("blur", Z), L(() => {
          T.removeEventListener("focusin", k), T.removeEventListener("focusin", He), T.removeEventListener("focusout", je), T.removeEventListener("pointermove", I), T.removeEventListener("pointermove", Pe), T.removeEventListener("pointerleave", Me), T.removeEventListener("keydown", Se), T.removeEventListener("pointerdown", ye), window.removeEventListener("pointerup", be), window.removeEventListener("pointercancel", be), window.removeEventListener("blur", Z), v = !1, H() || J(T);
        });
      }
    });
    function oe({ tabbingDirection: L }) {
      const k = s().map((I) => I.ref).map((I) => {
        const Z = [I, ...ha(I)];
        return L === "forwards" ? Z : Z.reverse();
      });
      return (L === "forwards" ? k.reverse() : k).flat();
    }
    return (L, T) => (b(), U(m(ih), {
      ref_key: "branchRef",
      ref: C,
      role: "region",
      "aria-label": m(l) === void 0 ? m(n)("toastViewportLabel", { hotkey: w.value }) : typeof m(l) == "string" ? m(l).replace("{hotkey}", w.value) : m(l)(w.value),
      tabindex: "-1",
      style: Wt({ pointerEvents: u.value ? void 0 : "none" })
    }, {
      default: O(() => [
        u.value ? (b(), U(lu, {
          key: 0,
          ref: (k) => {
            k && (d.value = m(Bt)(k));
          },
          onFocusFromOutsideViewport: T[0] || (T[0] = () => {
            const k = oe({ tabbingDirection: "forwards" });
            m(Ql)(k);
          })
        }, null, 512)) : ee("v-if", !0),
        V(m(i), null, {
          default: O(() => [V(m(Te), ke({
            ref: M,
            tabindex: "-1",
            as: e.as,
            "as-child": e.asChild,
            "data-expanded": m(c).expanded.value ? "" : void 0,
            style: { "--reka-toast-frontmost-height": m(c).frontmostHeight.value ? `${m(c).frontmostHeight.value}px` : void 0 }
          }, L.$attrs), {
            default: O(() => [ae(L.$slots, "default")]),
            _: 3
          }, 16, [
            "as",
            "as-child",
            "data-expanded",
            "style"
          ])]),
          _: 3
        }),
        u.value ? (b(), U(lu, {
          key: 1,
          ref: (k) => {
            k && (p.value = m(Bt)(k));
          },
          onFocusFromOutsideViewport: T[1] || (T[1] = () => {
            const k = oe({ tabbingDirection: "backwards" });
            m(Ql)(k);
          })
        }, null, 512)) : ee("v-if", !0)
      ]),
      _: 3
    }, 8, ["aria-label", "style"]));
  }
}), u0 = s0;
const au = Object.freeze({ tone: "success", duration: 0 }), c0 = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: au.tone }, duration: { type: Number, default: au.duration } },
  emits: ["dismiss"],
  setup(e) {
    return (t, n) => (b(), $(pe, null, [
      V(m(r0), {
        duration: e.duration || 1 / 0,
        class: "lab-toast",
        "data-tone": e.tone,
        "onUpdate:open": n[0] || (n[0] = (o) => !o && t.$emit("dismiss"))
      }, {
        default: O(() => [
          V(m(l0), null, {
            default: O(() => [
              he(z(e.message), 1)
            ]),
            _: 1
          }),
          V(m(n0), { "aria-label": "بستن" }, {
            default: O(() => [...n[1] || (n[1] = [
              he("×", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["duration", "data-tone"]),
      V(m(u0), { class: "lab-toasts" })
    ], 64));
  }
}, gr = { fa: { requestError: "درخواست انجام نشد. دوباره تلاش کنید.", logout: "خروج انجام نشد. دوباره تلاش کنید.", login: "ایمیل یا رمز عبور درست نیست.", signup: "ایجاد حساب کاربری ممکن نشد. اطلاعات فرم را بررسی کنید.", rate: "کمی صبر کنید و دوباره تلاش کنید.", connection: "ارتباط با سرور برقرار نشد. دوباره تلاش کنید." } }, ru = document.documentElement.lang, Sa = gr[ru] ?? gr[ru.split("-")[0]] ?? gr.fa, Nd = Symbol("panel-feedback");
function Li() {
  return pn(Nd);
}
class eo extends Error {
}
async function jd(e) {
  var o;
  if (!((o = e.headers.get("content-type")) != null && o.startsWith("application/problem+json")))
    return "";
  const t = await e.json().catch(() => null);
  if (!(t != null && t.errorCode) || t.status !== e.status) return "";
  const n = document.documentElement.lang === "fa" ? t.messageFa || (e.headers.get("content-language") === "fa" ? t.detail : "") : t.detail;
  return typeof n == "string" ? n : "";
}
async function go(e) {
  if (!e.ok)
    throw new eo(await jd(e) || Sa.requestError);
}
const d0 = {
  class: "panel-feedback",
  dir: "rtl"
}, f0 = {
  __name: "PanelFeedback",
  setup(e) {
    const t = R([]);
    let n = 0;
    return Sl(Nd, (o) => {
      !o || t.value.some((l) => l.message === o) || t.value.push({ message: o, id: ++n });
    }), (o, l) => (b(), U(m(Hb), { label: "پیام" }, {
      default: O(() => [
        ae(o.$slots, "default"),
        (b(), U(ci, { to: "body" }, [
          q("div", d0, [
            t.value.length ? (b(), U(c0, {
              key: t.value[0].id,
              message: t.value[0].message,
              tone: "danger",
              duration: 5500,
              onDismiss: l[0] || (l[0] = (a) => t.value.shift())
            }, null, 8, ["message"])) : ee("", !0)
          ])
        ]))
      ]),
      _: 3
    }));
  }
}, yr = { fa: { loadError: "دریافت فهرست کاربران ممکن نشد. دوباره تلاش کنید.", pending: "در انتظار تأیید", active: "فعال", disabled: "غیرفعال", profileError: "خواندن نمایه ممکن نشد.", decodeError: "تصویر قابل خواندن نیست.", removeError: "حذف تصویر انجام نشد.", longName: "نام کامل با فاصله حداکثر ۹۰ نویسه و ۱۵۰ بایت است.", roleError: "دریافت نقش‌های قابل واگذاری ممکن نشد. دوباره تلاش کنید.", nameError: "نام معتبر وارد کنید.", phoneError: "شماره همراه ۱۱ رقمی با ۰۹ شروع می‌شود.", emailError: "ایمیل معتبر وارد کنید.", passwordError: "رمز باید حداقل ۱۲ نویسه و حداکثر ۲۵۶ بایت باشد.", confirmationError: "رمز و تکرار آن یکسان نیستند.", saveError: "ذخیره انجام نشد. دوباره تلاش کنید." } }, iu = document.documentElement.lang, mt = yr[iu] ?? yr[iu.split("-")[0]] ?? yr.fa, Xn = {
  create: { label: "ایجاد", tone: "success", icon: "plus" },
  save: { label: "ثبت", tone: "success", icon: "check" },
  approve: { label: "تأیید", tone: "success", icon: "check" },
  view: { label: "مشاهده", tone: "info", icon: "eye" },
  edit: { label: "ویرایش", tone: "warning", icon: "pencil" },
  reject: { label: "رد", tone: "danger", icon: "x" },
  delete: { label: "حذف", tone: "danger", icon: "trash" },
  favorite: { label: "نشان‌کردن", tone: "accent", icon: "star" },
  cancel: { label: "انصراف", tone: "neutral", icon: "x" }
}, p0 = ["width", "height"], v0 = ["innerHTML"], m0 = ["href"], De = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = pn("carvanak-icons", typeof icons > "u" ? null : icons);
    return (n, o) => (b(), $("svg", {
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
      m(t) ? (b(), $("g", {
        key: 0,
        innerHTML: Object.hasOwn(m(t), e.name) ? m(t)[e.name] : null
      }, null, 8, v0)) : (b(), $("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, m0))
    ], 8, p0));
  }
}, h0 = { class: "lab-choice" }, g0 = { key: 0 }, Vi = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ At({ kind: String, mixed: Boolean }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = jt(e, "modelValue");
    return (n, o) => (b(), $("label", h0, [
      e.kind === "switch" ? (b(), U(m(Rb), ke({
        key: 0,
        modelValue: t.value,
        "onUpdate:modelValue": o[0] || (o[0] = (l) => t.value = l)
      }, n.$attrs), {
        default: O(() => [
          V(m(qb))
        ]),
        _: 1
      }, 16, ["modelValue"])) : (b(), U(m(Dd), ke({ key: 1 }, n.$attrs, {
        "model-value": e.mixed ? "indeterminate" : t.value,
        "onUpdate:modelValue": o[1] || (o[1] = (l) => t.value = l)
      }), {
        default: O(() => [
          V(m(Ld), null, {
            default: O(() => [
              e.mixed ? (b(), $("span", g0, "−")) : (b(), U(De, {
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
}), br = Object.freeze({
  maxMB: 8,
  maxFiles: 5,
  automatic: !1
}), wr = Object.freeze({
  tone: "primary",
  variant: "solid",
  size: "md",
  state: "normal"
}), y0 = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], b0 = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Ke = {
  __name: "Button",
  props: {
    type: { default: "button" },
    tone: { default: wr.tone },
    variant: { default: wr.variant },
    size: { default: wr.size },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, n) => (b(), $("button", {
      type: e.type,
      class: nt(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (b(), $("span", b0)) : ae(t.$slots, "icon", { key: 1 }),
      ae(t.$slots, "default")
    ], 10, y0));
  }
}, w0 = ["role"], _0 = {
  "aria-hidden": "true",
  width: "100",
  height: "76",
  viewBox: "0 0 100 76",
  fill: "none",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": "2"
}, C0 = ["stroke"], x0 = {
  key: 0,
  d: "M69 40v7m0 5h.1"
}, S0 = {
  key: 1,
  d: "m79 56 10 10"
}, Ud = {
  __name: "Empty",
  props: { title: String, error: Boolean },
  setup(e) {
    return (t, n) => (b(), $("div", {
      class: "lab-result",
      role: e.error ? "alert" : "status"
    }, [
      ae(t.$slots, "icon", {}, () => [
        (b(), $("svg", _0, [
          n[1] || (n[1] = Rp('<ellipse cx="49" cy="67" rx="38" ry="4" fill="var(--soft)"></ellipse><g stroke="var(--primary-text)"><path d="M22 20q0-5 5-5h13l6 7h27q5 0 5 5v30H22Z" fill="var(--primary-soft)"></path><rect x="30" y="12" width="37" height="41" rx="4" fill="var(--bg)" transform="rotate(-7 49 32)"></rect><path d="m38 23 19-2m-18 9 12-1" opacity=".6"></path><path d="M16 36q-1-4 4-4h52q4 0 5 4l4 24H25q-4 0-5-4Z" fill="var(--primary-soft)"></path></g><path d="M12 16h8m-4-4v8m62-8 3-4m3 11 5-1" stroke="var(--accent)"></path>', 3)),
          q("g", {
            stroke: e.error ? "var(--danger-text)" : "var(--primary-text)",
            "stroke-width": "3"
          }, [
            n[0] || (n[0] = q("circle", {
              cx: "69",
              cy: "46",
              r: "13",
              fill: "var(--bg)"
            }, null, -1)),
            e.error ? (b(), $("path", x0)) : (b(), $("path", S0))
          ], 8, C0)
        ]))
      ]),
      q("strong", null, z(e.title), 1),
      ae(t.$slots, "default")
    ], 8, w0));
  }
}, k0 = ["multiple", "accept"], E0 = { key: 0 }, O0 = { key: 1 }, A0 = {
  key: 0,
  role: "alert"
}, P0 = ["data-state"], T0 = ["src", "onError"], $0 = { class: "between" }, I0 = { role: "status" }, R0 = { dir: "ltr" }, F0 = {
  key: 2,
  class: "row"
}, q0 = {
  key: 2,
  role: "status"
}, M0 = { key: 3 }, D0 = {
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
    const n = e, o = t, l = R([]), a = R(), r = R(!1), i = R(!1), s = R([]);
    let c = 0;
    const u = {
      ready: "آماده",
      sending: "در حال ارسال",
      paused: "متوقف",
      failed: "ارتباط قطع شد",
      done: "تکمیل شد",
      cancelled: "لغو شد"
    }, d = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
    function p(w) {
      if (r.value = !1, s.value = [], n.single && w.length > 1) {
        s.value = ["یک فایل انتخاب کنید"], a.value.value = "";
        return;
      }
      for (const C of w) {
        const g = C.name.lastIndexOf("."), F = (n.extensions ? g > 0 && n.extensions.split(",").includes(C.name.slice(g).toLowerCase()) : d.includes(C.type)) ? C.size ? C.size > n.maxMB * 1048576 ? "بیش از " + n.maxMB.toLocaleString("fa") + " مگابایت" : l.value.some(
          (M) => M.file.name === C.name && M.file.size === C.size && M.file.lastModified === C.lastModified
        ) ? "فایل تکراری است" : !n.automatic && l.value.length >= n.maxFiles ? "حداکثر " + n.maxFiles.toLocaleString("fa") + " فایل" : "" : "فایل خالی است" : "نوع فایل مجاز نیست";
        if (F) {
          s.value.push(C.name + " · " + F);
          continue;
        }
        if (n.single) for (const M of l.value) v(M);
        l.value.push({
          id: ++c,
          file: C,
          url: !n.single && C.type.startsWith("image/") ? URL.createObjectURL(C) : null,
          destination: n.destination,
          state: "ready",
          percent: 0
        }), n.automatic && h(l.value.at(-1));
      }
      a.value.value = "";
    }
    function f(w) {
      URL.revokeObjectURL(w.url), w.url = null;
    }
    function v(w) {
      var C;
      (C = w.controller) == null || C.abort(), w.url && URL.revokeObjectURL(w.url), l.value = l.value.filter((g) => g.id !== w.id);
    }
    async function h(w) {
      if (w.state === "cancelled" && (w.percent = 0), w.state = "sending", n.preview) return;
      const C = new AbortController();
      w.controller = C;
      try {
        if (n.upload && await n.upload(w.file, {
          signal: C.signal,
          destination: w.destination,
          progress: (g) => {
            C.signal.aborted || (w.percent = Math.max(0, Math.min(100, g)));
          }
        }), C.signal.aborted) return;
        w.percent = 100, w.state = "done", o("complete", w.file, w.destination);
      } catch {
        C.signal.aborted || (w.state = "failed");
      }
    }
    const y = n.preview && setInterval(() => {
      for (const w of l.value)
        if (w.state === "sending") {
          if (i.value && w.percent >= 30) {
            w.state = "failed", i.value = !1;
            continue;
          }
          w.percent = Math.min(w.percent + 5, 100), w.percent === 100 && (w.state = "done", o("complete", w.file, w.destination));
        }
    }, 180);
    return Pt(() => {
      clearInterval(y), l.value.forEach((w) => {
        var C;
        (C = w.controller) == null || C.abort(), w.url && URL.revokeObjectURL(w.url);
      });
    }), (w, C) => (b(), $("div", {
      class: nt(["upload-demo", { single: e.single }])
    }, [
      q("input", {
        type: "file",
        multiple: !e.single,
        hidden: "",
        ref_key: "input",
        ref: a,
        accept: e.extensions || d.join(","),
        onChange: C[0] || (C[0] = (g) => p(g.target.files))
      }, null, 40, k0),
      q("button", {
        type: "button",
        class: nt(["upload-zone", { over: r.value }]),
        onClick: C[1] || (C[1] = (g) => a.value.click()),
        onDragover: C[2] || (C[2] = Xe((g) => r.value = !0, ["prevent"])),
        onDragleave: C[3] || (C[3] = (g) => r.value = !1),
        onDrop: C[4] || (C[4] = Xe((g) => p(g.dataTransfer.files), ["prevent"]))
      }, [
        V(Ud, { title: "انتخاب فایل یا رها کردن اینجا" }),
        e.extensions ? (b(), $("small", E0, "هر فایل تا " + z(e.maxMB.toLocaleString("fa")) + " مگابایت", 1)) : (b(), $("small", O0, "تا " + z(e.maxFiles.toLocaleString("fa")) + " فایل JPG، PNG، WebP یا PDF · هر فایل تا " + z(e.maxMB.toLocaleString("fa")) + " مگابایت", 1))
      ], 34),
      s.value.length ? (b(), $("div", A0, [
        (b(!0), $(pe, null, Ve(s.value, (g, _) => (b(), $("p", { key: _ }, [
          q("bdi", null, z(g), 1)
        ]))), 128))
      ])) : ee("", !0),
      (b(!0), $(pe, null, Ve(l.value, (g) => (b(), $("article", {
        key: g.id,
        "data-state": g.state
      }, [
        g.url ? (b(), $("img", {
          key: 0,
          src: g.url,
          alt: "",
          onError: (_) => f(g)
        }, null, 40, T0)) : (b(), U(De, {
          key: 1,
          name: "clipboard-list",
          size: 24
        })),
        q("div", null, [
          q("bdi", null, z(g.file.name), 1),
          V(m(Ob), {
            "model-value": g.percent,
            "aria-label": g.file.name
          }, {
            default: O(() => [
              V(m(Pb), {
                style: Wt({ width: g.percent + "%" })
              }, null, 8, ["style"])
            ]),
            _: 2
          }, 1032, ["model-value", "aria-label"]),
          q("div", $0, [
            q("small", I0, z(u[g.state]) + " · " + z(g.percent.toLocaleString("fa")) + "٪", 1),
            q("small", R0, z(g.file.size >= 1048576 ? (g.file.size / 1048576).toFixed(1) + "M" : Math.ceil(g.file.size / 1024) + "k"), 1)
          ])
        ]),
        e.automatic ? ee("", !0) : (b(), $("div", F0, [
          g.state === "sending" ? (b(), U(Ke, {
            key: 0,
            tone: "warning",
            size: "sm",
            variant: "soft",
            onClick: (_) => {
              var F;
              (F = g.controller) == null || F.abort(), g.state = "paused";
            }
          }, {
            default: O(() => [...C[6] || (C[6] = [
              he("توقف", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : g.state !== "done" ? (b(), U(Ke, {
            key: 1,
            size: "sm",
            onClick: (_) => h(g)
          }, {
            default: O(() => [
              he(z({ failed: "تلاش مجدد", paused: "ادامه", cancelled: "شروع دوباره" }[g.state] || "بارگذاری"), 1)
            ]),
            _: 2
          }, 1032, ["onClick"])) : ee("", !0),
          ["paused", "sending"].includes(g.state) ? (b(), U(Ke, {
            key: 2,
            size: "sm",
            variant: "soft",
            tone: "danger",
            onClick: (_) => {
              var F;
              (F = g.controller) == null || F.abort(), g.state = "cancelled", g.percent = 0;
            }
          }, {
            default: O(() => [...C[7] || (C[7] = [
              he("لغو", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])) : (b(), U(Ke, {
            key: 3,
            size: "sm",
            variant: "solid",
            tone: "danger",
            "icon-label": "حذف " + g.file.name,
            onClick: (_) => v(g)
          }, {
            icon: O(() => [
              V(De, { name: "trash" })
            ]),
            _: 1
          }, 8, ["icon-label", "onClick"]))
        ]))
      ], 8, P0))), 128)),
      e.preview && !e.automatic ? (b(), U(Vi, {
        key: 1,
        kind: "switch",
        modelValue: i.value,
        "onUpdate:modelValue": C[5] || (C[5] = (g) => i.value = g)
      }, {
        default: O(() => [...C[8] || (C[8] = [
          he("شبیه‌سازی یک بار قطع ارتباط", -1)
        ])]),
        _: 1
      }, 8, ["modelValue"])) : ee("", !0),
      e.automatic && l.value.some((g) => g.state === "sending") ? (b(), $("small", q0, "با بستن پنجره، بارگذاری‌های ناتمام لغو می‌شوند.")) : ee("", !0),
      e.preview && !e.automatic ? (b(), $("small", M0, "این نمونه محلی است. فایلی ارسال یا ذخیره نمی‌شود.")) : ee("", !0)
    ], 2));
  }
}, Zo = Object.freeze({
  searchable: !0,
  grouped: !0,
  clearable: !0,
  multiple: !1,
  placeholder: "انتخاب کنید"
});
function to(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const L0 = {
  key: 0,
  class: "lab-caption"
}, V0 = ["disabled", "onClick"], B0 = ["disabled"], N0 = { key: 0 }, j0 = { key: 1 }, U0 = {
  key: 0,
  class: "lab-choice option-check",
  "aria-hidden": "true",
  inert: ""
}, Bi = {
  __name: "ComboBox",
  props: /* @__PURE__ */ At({
    showLabel: Boolean,
    label: String,
    options: Array,
    searchable: { type: Boolean, default: Zo.searchable },
    multiple: { type: Boolean, default: Zo.multiple },
    grouped: { type: Boolean, default: Zo.grouped },
    clearable: { type: Boolean, default: Zo.clearable },
    disabled: Boolean,
    required: Boolean,
    loading: Boolean,
    max: Number,
    navigation: Boolean,
    placeholder: { default: Zo.placeholder }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ At(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, o = R(), l = R(document.documentElement.dir || "rtl"), a = R(!1), r = R(!1);
    ze(() => {
      var w, C, g, _;
      l.value = getComputedStyle(o.value.$el.closest(".lab-combo").parentElement).direction, a.value = !!((C = (w = o.value) == null ? void 0 : w.$el) != null && C.closest(".page-size")), r.value = !!((_ = (g = o.value) == null ? void 0 : g.$el) != null && _.closest("dialog"));
    });
    const i = jt(e, "modelValue"), s = t, c = R(""), u = P(
      () => n.options.map(
        (w) => typeof w == "string" ? { label: w, value: w } : w
      )
    ), d = P(
      () => n.multiple ? i.value ?? [] : [i.value]
    ), p = P(() => {
      const w = /* @__PURE__ */ new Map();
      for (const C of u.value) {
        if (!to(C.label).includes(to(c.value))) continue;
        const g = n.grouped ? C.group || "سایر" : "";
        w.has(g) || w.set(g, []), w.get(g).push(C);
      }
      return Array.from(w);
    });
    function f(w) {
      var C;
      return ((C = u.value.find((g) => g.value === w)) == null ? void 0 : C.label) ?? "";
    }
    function v(w) {
      n.navigation ? s("navigate", w) : i.value = w, c.value = "";
    }
    function h(w) {
      c.value = w, s("search", w);
    }
    function y() {
      n.multiple && !c.value && v(d.value.slice(0, -1));
    }
    return (w, C) => (b(), $(pe, null, [
      e.showLabel ? (b(), $("span", L0, z(e.label), 1)) : ee("", !0),
      V(m(_y), {
        class: "lab-combo",
        dir: l.value,
        multiple: e.multiple,
        "model-value": i.value,
        disabled: e.disabled,
        "open-on-click": "",
        "ignore-filter": "",
        "onUpdate:modelValue": v,
        "onUpdate:open": C[2] || (C[2] = (g) => !g && h(""))
      }, {
        default: O(() => [
          V(m(xy), {
            ref_key: "anchor",
            ref: o,
            class: "lab-anchor"
          }, {
            default: O(() => [
              e.multiple ? (b(!0), $(pe, { key: 0 }, Ve(d.value, (g) => (b(), $("button", {
                key: g,
                class: "lab-token",
                type: "button",
                disabled: e.disabled,
                onClick: Xe((_) => v(d.value.filter((F) => F !== g)), ["stop"])
              }, z(f(g)) + " × ", 9, V0))), 128)) : ee("", !0),
              V(m(Ry), {
                "aria-label": e.label,
                "aria-required": e.required,
                readonly: !e.searchable,
                "display-value": e.multiple ? () => "" : f,
                placeholder: e.multiple && d.value.length ? "" : e.placeholder,
                onInput: C[0] || (C[0] = (g) => h(g.target.value)),
                onKeydown: ct(y, ["backspace"])
              }, null, 8, ["aria-label", "aria-required", "readonly", "display-value", "placeholder"]),
              e.clearable && d.value.some((g) => g != null) ? (b(), $("button", {
                key: 1,
                type: "button",
                "aria-label": "پاک کردن انتخاب",
                disabled: e.disabled,
                onClick: C[1] || (C[1] = Xe((g) => v(e.multiple ? [] : null), ["stop"]))
              }, " × ", 8, B0)) : ee("", !0),
              V(m(Uy), { "aria-label": "گزینه‌ها" }, {
                default: O(() => [
                  V(De, {
                    name: "chevron-down",
                    size: 16
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 512),
          V(m(Ny), { disabled: r.value }, {
            default: O(() => [
              V(m(Ay), {
                class: nt(["lab-popup lab-options", { "lab-page-options": a.value }]),
                dir: l.value,
                position: "popper",
                "side-offset": 5,
                "collision-padding": 10
              }, {
                default: O(() => [
                  V(m(zy), null, {
                    default: O(() => [
                      e.loading ? (b(), $("p", N0, "در حال بارگذاری…")) : p.value.length ? (b(!0), $(pe, { key: 2 }, Ve(p.value, ([g, _]) => (b(), U(m($y), { key: g }, {
                        default: O(() => [
                          g ? (b(), U(m(Vy), { key: 0 }, {
                            default: O(() => [
                              he(z(g), 1)
                            ]),
                            _: 2
                          }, 1024)) : ee("", !0),
                          (b(!0), $(pe, null, Ve(_, (F) => (b(), U(m(qy), {
                            key: F.value,
                            value: F.value,
                            disabled: F.disabled || !!(e.multiple && e.max && d.value.length >= e.max && !d.value.includes(F.value))
                          }, {
                            default: O(() => [
                              e.multiple ? (b(), $("span", U0, [
                                V(m(Dd), {
                                  as: "span",
                                  tabindex: "-1",
                                  "model-value": d.value.includes(F.value)
                                }, {
                                  default: O(() => [
                                    V(m(Ld), null, {
                                      default: O(() => [
                                        V(De, {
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
                              he(" " + z(F.label), 1),
                              !a.value && !e.multiple ? (b(), U(m(Dy), { key: 1 }, {
                                default: O(() => [
                                  V(De, {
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
                      }, 1024))), 128)) : (b(), $("p", j0, "نتیجه‌ای پیدا نشد"))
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
}, ko = {
  __name: "SelectBox",
  setup(e) {
    const t = R(), n = ut([]), o = R(), l = R(""), a = R(!1), r = R(!1);
    let i = "";
    function s() {
      var v, h, y;
      const u = (v = t.value) == null ? void 0 : v.querySelector("select");
      if (!u) return;
      const d = Array.from(u.options, (w, C) => ({ label: w.label, value: C, disabled: w.disabled })), p = JSON.stringify(d);
      p !== i && (n.value = d, i = p), o.value = u.selectedIndex < 0 ? null : u.selectedIndex, a.value = u.disabled, r.value = u.required && !u.value;
      const f = u.closest("label");
      l.value = u.getAttribute("aria-label") || ((y = (h = f == null ? void 0 : f.firstChild) == null ? void 0 : h.textContent) == null ? void 0 : y.trim()) || u.name || "انتخاب";
    }
    function c(u) {
      const d = t.value.querySelector("select");
      d.selectedIndex = u, d.dispatchEvent(new Event("change", { bubbles: !0 })), We(s);
    }
    return ze(s), Mn(s), (u, d) => (b(), $("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      q("span", {
        hidden: "",
        onChange: s,
        onInvalidCapture: d[0] || (d[0] = Xe((p) => {
          var f;
          return (f = t.value.querySelector("input")) == null ? void 0 : f.focus();
        }, ["prevent"]))
      }, [
        ae(u.$slots, "default")
      ], 32),
      V(Bi, {
        label: l.value,
        options: n.value,
        disabled: a.value,
        required: r.value,
        searchable: n.value.length > 6,
        grouped: !1,
        clearable: !1,
        "model-value": o.value,
        "onUpdate:modelValue": c
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, H0 = { class: "ck-field" }, K0 = ["aria-required", "id", "aria-describedby", "aria-invalid"], z0 = ["value"], W0 = ["aria-required", "id", "aria-describedby", "aria-invalid"], G0 = ["aria-required", "id", "aria-describedby", "aria-invalid"], Y0 = ["id", "role"], J0 = { key: 1 }, Kt = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = jt(e, "modelValue"), n = Fa();
    return (o, l) => (b(), $("div", H0, [
      V(m(Jy), { for: m(n) }, {
        default: O(() => [
          he(z(e.label), 1)
        ]),
        _: 1
      }, 8, ["for"]),
      e.options ? (b(), U(ko, { key: 0 }, {
        default: O(() => [
          kt(q("select", ke(o.$attrs, {
            "aria-required": !!o.$attrs.required || o.$attrs.required === "",
            id: m(n),
            "onUpdate:modelValue": l[0] || (l[0] = (a) => t.value = a),
            "aria-describedby": m(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (b(!0), $(pe, null, Ve(e.options, (a) => (b(), $("option", {
              key: a,
              value: a
            }, z(a), 9, z0))), 128))
          ], 16, K0), [
            [ul, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? kt((b(), $("textarea", ke({ key: 1 }, o.$attrs, {
        "aria-required": !!o.$attrs.required || o.$attrs.required === "",
        id: m(n),
        "onUpdate:modelValue": l[1] || (l[1] = (a) => t.value = a),
        "aria-describedby": m(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, W0)), [
        [gl, t.value]
      ]) : kt((b(), $("input", ke({ key: 2 }, o.$attrs, {
        "aria-required": !!o.$attrs.required || o.$attrs.required === "",
        id: m(n),
        "onUpdate:modelValue": l[2] || (l[2] = (a) => t.value = a),
        "aria-describedby": m(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, G0)), [
        [_v, t.value]
      ]),
      ae(o.$slots, "action", { id: m(n) }),
      kt(q("small", {
        id: m(n) + "-hint",
        class: nt({ "ck-error": e.error }),
        role: e.error ? "alert" : e.help ? "status" : void 0
      }, [
        !e.error && e.help ? ae(o.$slots, "hintIcon", { key: 0 }) : ee("", !0),
        he(z(e.error || e.help), 1),
        e.counter && !e.error && o.$attrs.maxlength ? (b(), $("span", J0, z(String(t.value ?? "").length) + " از " + z(o.$attrs.maxlength) + " نویسه", 1)) : ee("", !0)
      ], 10, Y0), [
        [Dt, e.error || e.help || e.counter]
      ])
    ]));
  }
}), su = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "PasswordField",
  props: /* @__PURE__ */ At({ showLabel: { type: String, required: !0 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = jt(e, "modelValue"), n = R(!1);
    return fe(t, (o) => {
      o || (n.value = !1);
    }), (o, l) => (b(), U(Kt, ke({
      modelValue: t.value,
      "onUpdate:modelValue": l[1] || (l[1] = (a) => t.value = a)
    }, o.$attrs, {
      dir: "ltr",
      type: n.value ? "text" : "password"
    }), {
      action: O(({ id: a }) => [
        V(Ke, {
          class: "password-eye",
          size: "sm",
          variant: "ghost",
          "icon-label": e.showLabel,
          "aria-controls": a,
          "aria-pressed": n.value,
          onClick: l[0] || (l[0] = (r) => n.value = !n.value)
        }, {
          default: O(() => [
            V(De, {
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
}), Nl = Object.freeze({
  drawer: !1,
  header: !0,
  close: !0,
  footer: !0
}), X0 = {
  key: 0,
  class: "dialog-head"
}, Z0 = { class: "dialog-body" }, Q0 = {
  key: 2,
  class: "dialog-actions"
}, _l = {
  __name: "Overlay",
  props: /* @__PURE__ */ At({
    title: String,
    drawer: { type: Boolean, default: Nl.drawer },
    header: { type: Boolean, default: Nl.header },
    close: { type: Boolean, default: Nl.close },
    footer: { type: Boolean, default: Nl.footer },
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
    function l(a) {
      n != null && n.isConnected && (a.preventDefault(), n.focus());
    }
    return (a, r) => (b(), U(m(Wm), {
      open: t.value,
      "onUpdate:open": r[0] || (r[0] = (i) => t.value = i)
    }, {
      default: O(() => [
        V(m(Oh), null, {
          default: O(() => [
            V(m(Sh), { class: "lab-mask" }),
            V(m(wh), {
              class: nt(["lab-dialog", { "lab-drawer": e.drawer }]),
              "aria-describedby": void 0,
              onOpenAutoFocus: o,
              onCloseAutoFocus: l
            }, {
              default: O(() => [
                e.header && (e.title || e.close) ? (b(), $("div", X0, [
                  e.title ? (b(), U(m(Hs), { key: 0 }, {
                    default: O(() => [
                      he(z(e.title), 1)
                    ]),
                    _: 1
                  })) : ee("", !0),
                  e.close ? (b(), U(m(Ym), {
                    key: 1,
                    "aria-label": "بستن"
                  }, {
                    default: O(() => [...r[1] || (r[1] = [
                      he("×", -1)
                    ])]),
                    _: 1
                  })) : ee("", !0)
                ])) : ee("", !0),
                !e.header || !e.title ? (b(), U(m(Hs), {
                  key: 1,
                  class: "dialog-hidden"
                }, {
                  default: O(() => [
                    he(z(e.label), 1)
                  ]),
                  _: 1
                })) : ee("", !0),
                q("div", Z0, [
                  ae(a.$slots, "default")
                ]),
                e.footer && a.$slots.footer ? (b(), $("div", Q0, [
                  ae(a.$slots, "footer")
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
}, ew = {
  pagination: !0,
  size: !0,
  sort: !0,
  search: !0
}, tw = { class: "dt-photo" }, nw = ["src", "alt"], uu = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, n = R(!1);
    return fe(
      () => t.src,
      () => n.value = !1
    ), (o, l) => (b(), $("span", tw, [
      e.src && !n.value ? (b(), $("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: l[0] || (l[0] = (a) => n.value = !0)
      }, null, 40, nw)) : (b(), U(De, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function ow(e, t, { search: n = "", filters: o = {}, sort: l = [], locale: a = "fa" }) {
  const r = to(n), i = t.filter((d) => d.searchable !== !1), s = [];
  for (const { key: d, type: p } of t) {
    const f = o[d];
    if (f != null) {
      if (p === "number" || p === "date") {
        const v = p === "number" ? (h) => Number(
          String(h).replace(/[۰-۹٠-٩]/g, (y) => y.charCodeAt(0) & 15)
        ) : String;
        for (const h of ["min", "max"]) {
          if (f[h] == null || f[h] === "") continue;
          const y = v(f[h]);
          s.push(
            (w) => w[d] != null && w[d] !== "" && (h === "min" ? v(w[d]) >= y : v(w[d]) <= y)
          );
        }
      } else if (Array.isArray(f)) {
        if (f.length) {
          const v = new Set(f);
          s.push((h) => v.has(h[d]));
        }
      } else if (to(f)) {
        const v = to(f);
        s.push((h) => to(h[d]).includes(v));
      }
    }
  }
  const c = r || s.length ? e.filter(
    (d) => s.every((p) => p(d)) && (!r || i.some((p) => to(d[p.key]).includes(r)))
  ) : e;
  if (!l.length) return c;
  const u = new Intl.Collator(a, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return c.slice().sort((d, p) => {
    for (const { key: f, desc: v } of l) {
      const h = d[f], y = p[f];
      if (h == null && y == null) continue;
      if (h == null || y == null) return h == null ? 1 : -1;
      const w = typeof h == "number" && typeof y == "number" ? h - y : u(h, y);
      if (w) return v ? -w : w;
    }
    return 0;
  });
}
function lw(e, t, n) {
  return n ? e.slice((t - 1) * n, t * n) : e;
}
function aw(e, t, n) {
  const o = e.find((a) => a.key === t), l = n ? e.slice() : [];
  return o ? o.desc ? l.filter((a) => a.key !== t) : n ? l.map((a) => a.key === t ? { key: t, desc: !0 } : a) : [{ key: t, desc: !0 }] : [...l, { key: t, desc: !1 }];
}
function rw(e, t) {
  const n = (l) => {
    let a = String(l ?? "");
    return typeof l != "number" && /^[\s\u0000-\u001f]*[=+\-@]/.test(a) && (a = "'" + a), '"' + a.replaceAll('"', '""') + '"';
  }, o = (l) => l.map(n).join(",");
  return "\uFEFF" + [
    o(t.map((l) => l.label)),
    ...e.map((l) => o(t.map((a) => l[a.key])))
  ].join(`\r
`);
}
function jl(e, t = {}) {
  const n = e.map((a) => a.key), o = (a) => Array.isArray(a) ? [...new Set(a.filter((r) => n.includes(r)))] : [], l = o(t == null ? void 0 : t.hidden);
  return {
    order: [.../* @__PURE__ */ new Set([...o(t == null ? void 0 : t.order), ...n])],
    hidden: l.length === n.length ? [] : l,
    pin: n.includes(t == null ? void 0 : t.pin) ? t.pin : null,
    widths: Object.fromEntries(
      e.map((a) => {
        var r;
        return [
          a.key,
          Math.min(
            600,
            Math.max(100, Number((r = t == null ? void 0 : t.widths) == null ? void 0 : r[a.key]) || a.width || 150)
          )
        ];
      })
    ),
    density: ["compact", "normal", "comfortable"].includes(t == null ? void 0 : t.density) ? t.density : "normal"
  };
}
const Eo = ({ tone: e = "neutral", removeLabel: t }, { slots: n, emit: o }) => {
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
Eo.props = ["tone", "removeLabel"];
Eo.emits = ["remove"];
const Fo = ({ tone: e = "info", toast: t, dismissible: n }, { slots: o, emit: l }) => {
  var a;
  return pt(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (a = o.default) == null ? void 0 : a.call(o),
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
Fo.props = { tone: String, toast: Boolean, dismissible: Boolean };
Fo.emits = ["dismiss"];
const Zr = ({ skeleton: e, label: t = "در حال بارگذاری" }) => pt("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  pt("span", { class: e ? "ck-hidden" : "ck-spin" }),
  pt("span", { class: e ? "ck-hidden" : "" }, t)
]);
Zr.props = { skeleton: Boolean, label: String };
const Hd = ({ items: e, label: t = "مسیر صفحه" }) => pt(
  "nav",
  { "aria-label": t, class: "ck-path" },
  e.map(
    ({ text: n, href: o, onClick: l }, a) => a === e.length - 1 ? pt("span", { "aria-current": "page" }, n) : pt("a", { href: o, onClick: l }, n)
  )
);
Hd.props = ["items", "label"];
const _r = Object.freeze({
  edges: !0,
  locale: "fa",
  siblings: 1
}), iw = {
  __name: "Pagination",
  props: /* @__PURE__ */ At({
    total: Number,
    edges: { type: Boolean, default: _r.edges },
    siblings: { type: Number, default: _r.siblings },
    label: { default: "صفحه‌بندی" },
    locale: { default: _r.locale }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = jt(e, "modelValue");
    return (n, o) => (b(), U(m(ib), {
      page: t.value,
      "onUpdate:page": o[0] || (o[0] = (l) => t.value = l),
      total: e.total,
      "items-per-page": 1,
      "aria-label": e.label,
      "show-edges": !1,
      "sibling-count": e.siblings
    }, {
      default: O(() => [
        V(m(mb), { class: "ck-pages lab-pages" }, {
          default: O(({ items: l }) => [
            e.edges ? (b(), U(m(ub), {
              key: 0,
              "aria-label": "اول"
            }, {
              default: O(() => [...o[1] || (o[1] = [
                q("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  q("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
                ], -1)
              ])]),
              _: 1
            })) : ee("", !0),
            V(m(_b), { "aria-label": "قبلی" }, {
              default: O(() => [
                V(De, { name: "chevron-left" })
              ]),
              _: 1
            }),
            (b(!0), $(pe, null, Ve(l, (a, r) => (b(), $(pe, { key: r }, [
              a.type === "page" ? (b(), U(m(gb), {
                key: 0,
                value: a.value,
                "aria-label": "صفحهٔ " + a.value.toLocaleString(e.locale)
              }, {
                default: O(() => [
                  he(z(a.value.toLocaleString(e.locale)), 1)
                ]),
                _: 2
              }, 1032, ["value", "aria-label"])) : (b(), U(m(lb), {
                key: 1,
                index: r
              }, {
                default: O(() => [...o[2] || (o[2] = [
                  he("…", -1)
                ])]),
                _: 1
              }, 8, ["index"]))
            ], 64))), 128)),
            V(m(bb), { "aria-label": "بعدی" }, {
              default: O(() => [
                V(De, { name: "chevron-left" })
              ]),
              _: 1
            }),
            e.edges ? (b(), U(m(db), {
              key: 1,
              "aria-label": "آخر"
            }, {
              default: O(() => [...o[3] || (o[3] = [
                q("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "1.8",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, [
                  q("path", { d: "m12 6-6 6 6 6m6-12-6 6 6 6" })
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
}, sw = ["aria-label", "placeholder", "onKeydown"], uw = ["aria-label"], cw = {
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
    const t = e, n = jt(e, "modelValue"), o = R(n.value), l = R();
    let a;
    fe(n, (c) => {
      clearTimeout(a), o.value = c;
    });
    function r() {
      clearTimeout(a), n.value = o.value;
    }
    function i() {
      o.value = "", r();
    }
    function s() {
      clearTimeout(a), a = setTimeout(r, t.delay);
    }
    return Pt(() => clearTimeout(a)), (c, u) => (b(), $("div", {
      class: "ck-search",
      onClick: u[2] || (u[2] = (d) => l.value.focus())
    }, [
      ae(c.$slots, "default"),
      kt(q("input", {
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
          ct(Xe(r, ["prevent"]), ["enter"]),
          ct(Xe(i, ["prevent"]), ["esc"])
        ]
      }, null, 40, sw), [
        [gl, o.value]
      ]),
      e.clearLabel && o.value ? (b(), $("button", {
        key: 0,
        type: "button",
        class: "clear-query",
        "aria-label": e.clearLabel,
        onClick: u[1] || (u[1] = (d) => {
          i(), l.value.focus();
        })
      }, [...u[3] || (u[3] = [
        q("svg", {
          "aria-hidden": "true",
          width: "16",
          height: "16",
          viewBox: "0 0 16 16"
        }, [
          q("path", {
            d: "M4 4l8 8m0-8-8 8",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round"
          })
        ], -1)
      ])], 8, uw)) : ee("", !0)
    ]));
  }
}, dw = Object.freeze({ calendar: "persian" }), Fn = 864e5, fw = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), pw = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), bo = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function Ya(e) {
  const {
    month: t,
    day: n,
    year: o
  } = Object.fromEntries(
    fw.formatToParts(e * Fn).map((l) => [l.type, Number(l.value)])
  );
  return { year: o, month: t, date: n };
}
const Qr = (e) => new Date(e * Fn).toISOString().slice(0, 10), Ul = (e) => Date.parse(e + "T00:00:00Z") / Fn;
function Cr() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / Fn;
}
function vw(e) {
  const { year: t, month: n, date: o } = Ya(e);
  return bo(
    [t, String(n).padStart(2, "0"), String(o).padStart(2, "0")].join(
      "/"
    )
  );
}
function Ja(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / Fn;
  return n - Ya(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const cu = Ja(1200), du = Ja(1600) - 1, xr = (e) => (e % 7 + 12) % 7;
function Kd(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function mw(e) {
  const t = Kd(e);
  if (!t) return null;
  const [n, o, l] = t;
  if (n < 1200 || n > 1599 || o < 1 || o > 12 || l < 1 || l > 31) return null;
  const a = Ja(n, o) + l - 1;
  return Ya(a).month === o ? a : null;
}
const hw = { months: pw, parts: Ya, start: Ja, display: vw, parse: mw }, zd = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * Fn);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / Fn;
  },
  display(e) {
    return bo(Qr(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = Kd(e);
    if (!t) return null;
    const [n, o, l] = t;
    if (n < 1e3 || o < 1 || o > 12 || l < 1 || l > 31) return null;
    const a = Date.UTC(n, o - 1, l) / Fn;
    return zd.parts(a).month === o ? a : null;
  }
}, gw = { class: "ck-field" }, yw = ["for"], bw = { class: "ck-date" }, ww = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], _w = ["aria-label", "disabled"], Cw = ["id"], xw = ["aria-label"], Sw = { class: "between" }, kw = { class: "ck-month" }, Ew = ["disabled"], Ow = ["value"], Aw = ["value", "disabled"], Pw = ["value"], Tw = ["value"], $w = ["disabled"], Iw = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], Rw = { class: "ck-actions" }, Fw = ["disabled"], fu = {
  __name: "DatePicker",
  props: /* @__PURE__ */ At({
    label: { default: "تاریخ" },
    calendar: { default: dw.calendar },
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
      () => t.calendar === "gregory" ? zd : hw
    ), o = (I) => n.value.parts(I), l = (I, Z) => n.value.start(I, Z), a = (I) => n.value.display(I), r = (I) => n.value.parse(I), i = P(() => n.value.months), s = jt(e, "modelValue"), c = Fa(), u = R(), d = R(), p = R(""), f = R(""), v = R(Cr()), h = R(Cr()), y = P(
      () => t.min ? Math.max(cu, Ul(t.min)) : cu
    ), w = P(
      () => t.max ? Math.min(du, Ul(t.max)) : du
    ), C = P(() => s.value ? Ul(s.value) : null), g = P(() => o(v.value)), _ = P(() => l(g.value.year, g.value.month)), F = P(
      () => g.value.month === 12 ? l(g.value.year + 1) : l(g.value.year, g.value.month + 1)
    ), M = P(
      () => Array.from(
        { length: Math.max(0, o(w.value).year - o(y.value).year + 1) },
        (I, Z) => o(y.value).year + Z
      )
    );
    function N(I) {
      return I >= y.value && I <= w.value;
    }
    function j(I = "") {
      var Z;
      f.value = I, (Z = d.value) == null || Z.setCustomValidity(I);
    }
    function S(I) {
      j(
        I == null ? p.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : N(I) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    fe(
      [s, d, n],
      ([I]) => {
        const Z = I ? Ul(I) : null;
        p.value = Z === null ? "" : Number.isFinite(Z) ? a(Z) : I, I ? S(Z) : j();
      },
      { immediate: !0 }
    ), fe([y, w], () => S(r(p.value)));
    function D() {
      const I = r(p.value);
      S(I), f.value || (s.value = I === null ? "" : Qr(I), I !== null && (p.value = a(I)));
    }
    function J(I) {
      N(I) && (s.value = Qr(I), p.value = a(I), j(), u.value.close());
    }
    function H() {
      p.value = "", s.value = "", j(), u.value.close(), d.value.focus();
    }
    function re(I, Z = !0) {
      v.value = Math.max(y.value, Math.min(w.value, I)), Z && We(() => {
        var K;
        return (K = u.value.querySelector('[tabindex="0"]')) == null ? void 0 : K.focus();
      });
    }
    function oe() {
      h.value = Cr(), u.value.showModal(), re(Number.isFinite(C.value) ? C.value : h.value);
    }
    function L(I, Z, K = !1) {
      const ye = Z === 12 ? l(I + 1) : l(I, Z + 1);
      re(Math.min(l(I, Z) + g.value.date - 1, ye - 1), K);
    }
    function T(I, Z = !1) {
      const { year: K, month: ye } = o(I > 0 ? F.value : _.value - 1);
      L(K, ye, Z);
    }
    function k(I) {
      const Z = v.value, K = getComputedStyle(u.value).direction === "rtl", ye = {
        ArrowLeft: K ? 1 : -1,
        ArrowRight: K ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -xr(Z),
        End: 6 - xr(Z)
      }[I.key];
      if (ye !== void 0) re(Z + ye);
      else if (["PageUp", "PageDown"].includes(I.key)) {
        const be = I.key === "PageUp" ? -1 : 1;
        I.shiftKey ? L(g.value.year + be, g.value.month, !0) : T(be, !0);
      } else return;
      I.preventDefault();
    }
    return (I, Z) => (b(), $("div", gw, [
      q("label", { for: m(c) }, z(e.label), 9, yw),
      q("div", bw, [
        kt(q("input", {
          ref_key: "input",
          ref: d,
          id: m(c),
          "onUpdate:modelValue": Z[0] || (Z[0] = (K) => p.value = K),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!f.value,
          "aria-describedby": m(c) + "hint",
          onInput: Z[1] || (Z[1] = (K) => j()),
          onInvalid: Z[2] || (Z[2] = (K) => S(r(p.value))),
          onBlur: D,
          onKeydown: [
            ct(Xe(D, ["prevent"]), ["enter"]),
            ct(Xe(oe, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, ww), [
          [gl, p.value]
        ]),
        q("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || y.value > w.value,
          onClick: oe
        }, [...Z[10] || (Z[10] = [
          q("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            q("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            q("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, _w)
      ]),
      q("small", {
        id: m(c) + "hint",
        "aria-live": "polite",
        class: nt({ "ck-error": f.value })
      }, z(f.value || "سال / ماه / روز"), 11, Cw),
      q("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: u,
        "aria-label": "انتخاب " + e.label,
        onClick: Z[9] || (Z[9] = Xe((K) => u.value.close(), ["self"]))
      }, [
        q("div", null, [
          q("div", Sw, [
            q("strong", null, z(e.label), 1),
            q("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: Z[3] || (Z[3] = (K) => u.value.close())
            }, " × ")
          ]),
          q("div", kw, [
            q("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: _.value <= y.value,
              onClick: Z[4] || (Z[4] = (K) => T(-1))
            }, " ‹ ", 8, Ew),
            V(ko, null, {
              default: O(() => [
                q("select", {
                  "aria-label": "ماه",
                  value: g.value.month,
                  onChange: Z[5] || (Z[5] = (K) => L(g.value.year, +K.target.value))
                }, [
                  (b(!0), $(pe, null, Ve(i.value, (K, ye) => (b(), $("option", {
                    key: K,
                    value: ye + 1,
                    disabled: ye + 1 < (g.value.year === o(y.value).year ? o(y.value).month : 1) || ye + 1 > (g.value.year === o(w.value).year ? o(w.value).month : 12)
                  }, z(K), 9, Aw))), 128))
                ], 40, Ow)
              ]),
              _: 1
            }),
            V(ko, null, {
              default: O(() => [
                q("select", {
                  "aria-label": "سال",
                  value: g.value.year,
                  onChange: Z[6] || (Z[6] = (K) => L(+K.target.value, g.value.month))
                }, [
                  (b(!0), $(pe, null, Ve(M.value, (K) => (b(), $("option", {
                    key: K,
                    value: K
                  }, z(m(bo)(K)), 9, Tw))), 128))
                ], 40, Pw)
              ]),
              _: 1
            }),
            q("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: F.value > w.value,
              onClick: Z[7] || (Z[7] = (K) => T(1))
            }, " › ", 8, $w)
          ]),
          q("div", {
            class: "ck-grid",
            onKeydown: k
          }, [
            (b(), $(pe, null, Ve(["ش", "ی", "د", "س", "چ", "پ", "ج"], (K) => q("small", { key: K }, z(K), 1)), 64)),
            (b(!0), $(pe, null, Ve(m(xr)(_.value), (K) => (b(), $("span", {
              key: "pad" + K
            }))), 128)),
            (b(!0), $(pe, null, Ve(F.value - _.value, (K) => (b(), $("button", {
              type: "button",
              key: K,
              "aria-label": m(bo)(K) + " " + i.value[g.value.month - 1] + " " + m(bo)(g.value.year),
              tabindex: _.value + K - 1 === v.value ? 0 : -1,
              disabled: !N(_.value + K - 1),
              "aria-current": _.value + K - 1 === h.value ? "date" : void 0,
              "aria-pressed": _.value + K - 1 === C.value,
              onClick: (ye) => J(_.value + K - 1)
            }, z(m(bo)(K)), 9, Iw))), 128))
          ], 32),
          q("div", Rw, [
            q("button", {
              type: "button",
              disabled: !N(h.value),
              onClick: Z[8] || (Z[8] = (K) => J(h.value))
            }, " امروز", 8, Fw),
            e.required ? ee("", !0) : (b(), $("button", {
              key: 0,
              type: "button",
              onClick: H
            }, " پاک کردن "))
          ])
        ])
      ], 8, xw)
    ]));
  }
}, qw = { key: 0 }, Mw = { key: 1 }, Dw = { class: "row" }, Lw = {
  __name: "TableFilters",
  props: /* @__PURE__ */ At({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ At(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, o = jt(e, "modelValue"), l = t, a = R({});
    fe(o, (i) => {
      i && (a.value = Object.fromEntries(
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
      const i = {};
      for (const [s, c] of Object.entries(a.value))
        c != null && (typeof c == "object" ? Object.values(c).some((u) => u != null && u !== "") : String(c).trim()) && (i[s] = c);
      l("apply", i), o.value = !1;
    }
    return (i, s) => (b(), U(_l, {
      modelValue: o.value,
      "onUpdate:modelValue": s[1] || (s[1] = (c) => o.value = c),
      drawer: "",
      title: "فیلتر ستون‌ها"
    }, {
      default: O(() => [
        o.value ? (b(), $("form", {
          key: 0,
          class: "lab-filter",
          onSubmit: Xe(r, ["prevent"])
        }, [
          (b(!0), $(pe, null, Ve(e.columns, (c) => (b(), $(pe, {
            key: c.key
          }, [
            c.options ? (b(), $("div", qw, [
              V(Bi, {
                "show-label": "",
                modelValue: a.value[c.key],
                "onUpdate:modelValue": (u) => a.value[c.key] = u,
                label: c.label,
                options: c.options,
                searchable: "",
                multiple: "",
                grouped: !1,
                clearable: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])
            ])) : c.type === "date" || c.type === "number" ? (b(), $("fieldset", Mw, [
              q("legend", null, z(c.label), 1),
              c.type === "date" ? (b(), $(pe, { key: 0 }, [
                V(fu, {
                  label: "از تاریخ",
                  modelValue: a.value[c.key].min,
                  "onUpdate:modelValue": (u) => a.value[c.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                V(fu, {
                  label: "تا تاریخ",
                  min: a.value[c.key].min,
                  modelValue: a.value[c.key].max,
                  "onUpdate:modelValue": (u) => a.value[c.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64)) : (b(), $(pe, { key: 1 }, [
                V(Kt, {
                  label: "حداقل",
                  type: "number",
                  step: "any",
                  modelValue: a.value[c.key].min,
                  "onUpdate:modelValue": (u) => a.value[c.key].min = u
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                V(Kt, {
                  label: "حداکثر",
                  type: "number",
                  step: "any",
                  min: a.value[c.key].min,
                  modelValue: a.value[c.key].max,
                  "onUpdate:modelValue": (u) => a.value[c.key].max = u
                }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
              ], 64))
            ])) : (b(), U(Kt, {
              key: 2,
              label: c.label,
              modelValue: a.value[c.key],
              "onUpdate:modelValue": (u) => a.value[c.key] = u
            }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
          ], 64))), 128)),
          q("div", Dw, [
            V(Ke, { type: "submit" }, {
              default: O(() => [...s[2] || (s[2] = [
                he("اعمال فیلتر", -1)
              ])]),
              _: 1
            }),
            V(Ke, {
              variant: "ghost",
              onClick: s[0] || (s[0] = (c) => {
                l("apply", {}), o.value = !1;
              })
            }, {
              default: O(() => [...s[3] || (s[3] = [
                he("پاک کردن همه", -1)
              ])]),
              _: 1
            })
          ])
        ], 32)) : ee("", !0)
      ]),
      _: 1
    }, 8, ["modelValue"]));
  }
}, Vw = ["data-view", "data-density"], Bw = { class: "dt-head" }, Nw = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, jw = ["title", "aria-label", "aria-pressed", "onClick"], Uw = {
  key: 0,
  class: "dt-tools dt-primary"
}, Hw = ["value"], Kw = { key: 0 }, zw = ["aria-expanded"], Ww = { class: "lab-layout" }, Gw = { key: 0 }, Yw = { key: 1 }, Jw = { key: 1 }, Xw = ["disabled", "aria-pressed", "onClick"], Zw = ["disabled", "aria-label", "onClick"], Qw = ["disabled", "aria-label", "onClick"], e1 = { key: 3 }, t1 = { class: "layout-actions" }, n1 = {
  key: 3,
  class: "dt-tools"
}, o1 = ["onClick"], l1 = {
  key: 4,
  class: "dt-tools dt-selection"
}, a1 = {
  key: 5,
  class: "dt-cardtools"
}, r1 = { key: 0 }, i1 = ["disabled", "checked", "indeterminate"], s1 = ["onClick"], u1 = {
  key: 6,
  class: "dt-records"
}, c1 = ["onClick"], d1 = { class: "dt-record-top" }, f1 = ["type", "name", "aria-label", "checked", "onChange"], p1 = { class: "dt-record-title" }, v1 = {
  key: 2,
  class: "record-actions"
}, m1 = ["aria-expanded", "onClick"], h1 = {
  key: 1,
  class: "dt-description"
}, g1 = ["aria-label", "aria-busy"], y1 = ["aria-label"], b1 = {
  key: 0,
  style: { width: "48px" }
}, w1 = {
  key: 1,
  style: { width: "48px" }
}, _1 = {
  key: 0,
  scope: "col"
}, C1 = ["disabled", "checked", "indeterminate"], x1 = {
  key: 1,
  class: "ck-hidden"
}, S1 = {
  key: 1,
  scope: "col"
}, k1 = ["aria-sort"], E1 = ["onClick", "title"], O1 = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], A1 = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, P1 = { key: 0 }, T1 = ["onClick"], $1 = { key: 0 }, I1 = ["type", "name", "aria-label", "checked", "onChange"], R1 = { key: 1 }, F1 = ["aria-label", "aria-expanded", "onClick"], q1 = {
  key: 2,
  class: "dt-actions"
}, M1 = { class: "record-actions" }, D1 = { key: 0 }, L1 = ["colspan"], V1 = { class: "dt-message" }, B1 = {
  key: 9,
  class: "dt-message"
}, N1 = {
  key: 10,
  class: "dt-message"
}, j1 = {
  key: 11,
  class: "dt-foot"
}, U1 = {
  key: 0,
  class: "page-size"
}, H1 = ["value"], K1 = { "aria-live": "polite" }, z1 = {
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
    const n = np(), o = e, l = t;
    function a(Y, G) {
      var A;
      !Y.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((A = window.getSelection()) != null && A.toString()) && l("open", G);
    }
    const r = jt(e, "selected"), i = P(() => ({
      ...ew,
      ...o.features
    })), s = R(!1), c = Fa(), u = R(1), d = R(o.sizes[0]), p = R(""), f = R({}), v = R([]), h = R(/* @__PURE__ */ new Set()), y = R(!1), w = R(!1), C = ut({ rows: [], total: 0 }), g = R(!1), _ = R(!1), F = R(0), M = P(() => o.loading || g.value), N = P(
      () => o.error || (_.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), j = (Y) => Y.toLocaleString(o.locale), S = (Y) => Y[o.rowKey], D = P(
      () => o.columns.filter((Y) => Y.filterable !== !1)
    ), J = P((Y) => {
      const G = {
        locale: o.locale,
        search: i.value.search ? p.value : "",
        sort: i.value.sort ? v.value : [],
        filters: i.value.filters ? { ...f.value } : {}
      };
      return Y && Y.search === G.search && Y.locale === G.locale && JSON.stringify(Y.sort) === JSON.stringify(G.sort) && JSON.stringify(Y.filters) === JSON.stringify(G.filters) ? Y : G;
    }), H = P(() => [...o.sizes].sort((Y, G) => Y - G)), re = P(() => i.value.pagination ? d.value : 0);
    fe(
      [J, re],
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
      () => i.value.selection,
      () => r.value = []
    ), fe(
      () => i.value.multiSort,
      (Y) => {
        Y || (v.value = v.value.slice(0, 1));
      }
    );
    const oe = P(
      () => o.loadPage ? C.value.rows : ow(o.rows, o.columns, J.value)
    ), L = P(
      () => o.loadPage ? C.value.total : oe.value.length
    ), T = P(
      () => re.value ? Math.max(1, Math.ceil(L.value / re.value)) : 1
    );
    fe([u], () => h.value.clear()), fe(T, (Y) => {
      u.value > Y && (u.value = Y);
    });
    const k = P(
      () => o.loadPage ? oe.value : lw(oe.value, u.value, re.value)
    );
    fe(k, (Y) => l("visible", Y), { immediate: !0 }), fe(
      [() => o.loadPage, J, u, re, F],
      async ([Y, G, A, Oe], vt, zo) => {
        if (g.value = !1, _.value = !1, !Y) return;
        const Kn = new AbortController();
        zo(() => Kn.abort()), g.value = !0;
        try {
          const zn = await Y(
            {
              ...G,
              sort: JSON.parse(JSON.stringify(G.sort)),
              filters: JSON.parse(JSON.stringify(G.filters)),
              page: A,
              size: Oe
            },
            Kn.signal
          );
          if (Kn.signal.aborted) return;
          if (!Array.isArray(zn.rows) || !Number.isSafeInteger(zn.total) || zn.total < 0)
            throw Error("Invalid page");
          C.value = zn, l("loaded", zn.total);
        } catch (zn) {
          Kn.signal.aborted || (_.value = !0, l("load-error", zn));
        } finally {
          Kn.signal.aborted || (g.value = !1);
        }
      },
      { immediate: !0 }
    );
    function I() {
      F.value++, l("retry");
    }
    const Z = P(() => new Set(r.value)), K = P(
      () => k.value.filter((Y) => Z.value.has(S(Y))).length
    );
    function ye(Y) {
      const G = new Set(r.value);
      for (const A of k.value)
        Y ? G.add(S(A)) : G.delete(S(A));
      r.value = [...G];
    }
    function be(Y, G) {
      const A = S(Y);
      r.value = i.value.selection === "single" ? [A] : G ? [...r.value, A] : r.value.filter((Oe) => Oe !== A);
    }
    function je(Y) {
      h.value.has(Y) ? h.value.delete(Y) : h.value.add(Y);
    }
    const Me = P(
      () => o.storageKey && i.value.persist ? "ck:table:1:" + o.storageKey : null
    ), Pe = R(!0);
    function He() {
      try {
        return Me.value ? JSON.parse(localStorage.getItem(Me.value)) : null;
      } catch {
        return Pe.value = !1, null;
      }
    }
    const Se = He();
    o.sizes.includes(Se == null ? void 0 : Se.size) && (d.value = Se.size);
    const ve = R(jl(o.columns, Se));
    fe(Me, () => {
      Pe.value = !0;
      const Y = He();
      ve.value = jl(o.columns, Y), d.value = o.sizes.includes(Y == null ? void 0 : Y.size) ? Y.size : o.sizes[0];
    }), fe(
      () => o.columns,
      (Y) => ve.value = jl(Y, ve.value)
    );
    const Ie = R(!1);
    fe(
      [ve, d, Ie],
      ([Y, G, A]) => {
        if (Me.value && !A)
          try {
            localStorage.setItem(Me.value, JSON.stringify({ ...Y, size: G })), Pe.value = !0;
          } catch {
            Pe.value = !1;
          }
      },
      { deep: !0 }
    );
    const st = P(
      () => ["density", "hide", "reorder", "pin"].some((Y) => i.value[Y])
    ), qe = P(() => new Map(o.columns.map((Y) => [Y.key, Y]))), x = P(() => i.value.pin ? ve.value.pin : null), E = P(() => (i.value.reorder ? ve.value.order : [...qe.value.keys()]).filter((G) => !i.value.hide || !ve.value.hidden.includes(G)).map((G) => qe.value.get(G)).sort((G, A) => +(A.key === x.value) - +(G.key === x.value))), B = P(() => E.value.map((Y) => Y.key)), te = P(() => i.value.csv || i.value.sort && i.value.multiSort && !n.sortTools), Q = P(
      () => +!!i.value.selection + +!!i.value.details + +!!i.value.actions
    ), X = P(() => {
      const Y = i.value.reorder ? ve.value.order : [...qe.value.keys()];
      return x.value ? [x.value, ...Y.filter((G) => G !== x.value)] : Y;
    });
    function ce(Y, G) {
      const A = [...X.value];
      !A[Y + G] || A[Y] === x.value || A[Y + G] === x.value || (A.splice(Y + G, 0, ...A.splice(Y, 1)), ve.value.order = A);
    }
    function ue(Y) {
      Y.some((G) => qe.value.has(G)) && (ve.value.hidden = ve.value.order.filter((G) => !Y.includes(G)), ve.value.hidden.includes(x.value) && (ve.value.pin = null));
    }
    function ie() {
      ve.value = jl(o.columns), d.value = o.sizes[0];
    }
    function ne(Y) {
      return i.value.resize ? ve.value.widths[Y.key] : Y.width || 150;
    }
    function Ce(Y, G) {
      ve.value.widths[Y.key] = Math.max(100, Math.min(600, G));
    }
    function de(Y) {
      return getComputedStyle(Y).direction === "rtl";
    }
    function xe(Y, G) {
      const A = Y.currentTarget, Oe = de(A) ? -1 : 1, vt = ne(G), zo = Y.clientX;
      A.setPointerCapture(Y.pointerId), Ie.value = !0, A.onpointermove = (Kn) => Ce(G, vt + Oe * (Kn.clientX - zo)), A.onlostpointercapture = () => {
        A.onpointermove = null, Ie.value = !1;
      };
    }
    function we(Y) {
      return J.value.sort.find((G) => G.key === Y.key);
    }
    function W() {
      v.value = [];
    }
    function le(Y, G) {
      v.value = aw(
        v.value,
        Y.key,
        i.value.multiSort && (G.shiftKey || s.value)
      );
    }
    function se() {
      const Y = rw(
        o.loadPage ? k.value : oe.value,
        E.value.filter((A) => A.exportable !== !1)
      ), G = document.createElement("a");
      G.href = URL.createObjectURL(
        new Blob([Y], { type: "text/csv;charset=utf-8" })
      ), G.download = o.title + ".csv", G.click(), setTimeout(() => URL.revokeObjectURL(G.href), 1e3);
    }
    const ge = R(), Ee = R(1 / 0), Re = R(""), Le = R(!1), Ze = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, bt = P(() => E.value.reduce(
      (Y, G) => Y + ne(G),
      Q.value * 48 + (i.value.actions ? o.actionWidth - 48 : 0)
    )), tt = P(
      () => o.views.length === 1 && o.views[0] === "table" ? Ee.value < Math.min(bt.value, 768) && !i.value.details : Ee.value < 580 && o.views.includes("cards")
    ), Qe = P(
      () => o.views.includes(Re.value) ? Re.value : tt.value ? "cards" : o.views[0] || "table"
    );
    let Ht;
    ze(() => {
      o.views.includes("table") && (Ht = new ResizeObserver(
        ([Y]) => Ee.value = Y.contentRect.width
      ), Ht.observe(ge.value));
    }), Pt(() => Ht == null ? void 0 : Ht.disconnect());
    const Ft = P(() => o.imageKey && i.value.images !== !1), It = R("");
    return (Y, G) => (b(), $("section", {
      ref_key: "host",
      ref: ge,
      class: nt(["dt", { "dt-more": Le.value }]),
      "data-view": Qe.value,
      "data-density": i.value.density ? ve.value.density : "normal"
    }, [
      q("div", Bw, [
        q("h2", null, z(e.title), 1),
        e.views.length > 1 ? (b(), $("div", Nw, [
          (b(!0), $(pe, null, Ve(e.views, (A) => (b(), $("button", {
            type: "button",
            key: A,
            title: Ze[A][0],
            "aria-label": Ze[A][0],
            "aria-pressed": Qe.value === A,
            onClick: (Oe) => Re.value = A
          }, [
            V(De, {
              name: Ze[A][1],
              size: 17
            }, null, 8, ["name"]),
            q("span", null, z(Ze[A][0]), 1)
          ], 8, jw))), 128))
        ])) : ee("", !0),
        i.value.sort && i.value.multiSort && Qe.value === "table" ? ae(Y.$slots, "sortTools", {
          key: 1,
          clear: W,
          orders: J.value.sort
        }) : ee("", !0),
        ae(Y.$slots, "toolbar")
      ]),
      i.value.search || i.value.filters || st.value || i.value.csv || i.value.sort && (i.value.multiSort || Qe.value !== "table") ? (b(), $("div", Uw, [
        i.value.search ? (b(), U(cw, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: p.value,
          "onUpdate:modelValue": G[0] || (G[0] = (A) => p.value = A),
          label: "جست‌وجو در " + e.title
        }, {
          default: O(() => [
            V(De, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["clear-label", "delay", "modelValue", "label"])) : ee("", !0),
        Qe.value !== "table" && i.value.sort ? (b(), U(ko, {
          key: 1,
          class: "dt-sort"
        }, {
          default: O(() => [
            kt(q("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": G[1] || (G[1] = (A) => It.value = A),
              onChange: G[2] || (G[2] = (A) => {
                It.value ? le(qe.value.get(It.value), A) : v.value = [], It.value = "";
              })
            }, [
              G[19] || (G[19] = q("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (b(!0), $(pe, null, Ve(E.value.filter((A) => A.sortable !== !1), (A) => (b(), $("option", {
                key: A.key,
                value: A.key
              }, z(A.label) + " " + z(we(A) ? we(A).desc ? "↓" : "↑" : ""), 9, Hw))), 128))
            ], 544), [
              [ul, It.value]
            ])
          ]),
          _: 1
        })) : ee("", !0),
        i.value.filters ? (b(), U(Ke, {
          key: 2,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": w.value,
          onClick: G[3] || (G[3] = (A) => {
            w.value = !w.value, y.value = !1, Le.value = !1;
          })
        }, {
          default: O(() => [
            V(De, {
              name: "funnel",
              size: 16
            }),
            G[20] || (G[20] = he("فیلتر ", -1)),
            Object.keys(f.value).length ? (b(), $("span", Kw, z(j(Object.keys(f.value).length)), 1)) : ee("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : ee("", !0),
        te.value ? (b(), $("button", {
          key: 3,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": Le.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: G[4] || (G[4] = (A) => {
            Le.value = !Le.value, y.value = !1, w.value = !1;
          })
        }, [
          V(De, { name: "ellipsis" })
        ], 8, zw)) : ee("", !0),
        i.value.sort && i.value.multiSort && !Y.$slots.sortTools ? kt((b(), U(Ke, {
          key: 4,
          class: "dt-extra",
          "aria-pressed": s.value,
          size: "sm",
          variant: s.value ? "soft" : "outline",
          onClick: G[5] || (G[5] = (A) => s.value = !s.value)
        }, {
          default: O(() => [
            V(De, {
              name: "list-filter",
              size: 16
            }),
            G[21] || (G[21] = he("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [Dt, Le.value]
        ]) : ee("", !0),
        st.value ? kt((b(), U(Ke, {
          key: 5,
          class: nt({ "dt-extra": te.value }),
          size: "sm",
          variant: "outline",
          "aria-expanded": y.value,
          onClick: G[6] || (G[6] = (A) => {
            y.value = !y.value, w.value = !1;
          })
        }, {
          default: O(() => [
            V(De, {
              name: "sliders-horizontal",
              size: 16
            }),
            G[22] || (G[22] = he("نمایش", -1))
          ]),
          _: 1
        }, 8, ["class", "aria-expanded"])), [
          [Dt, Le.value || !te.value]
        ]) : ee("", !0),
        i.value.csv ? kt((b(), U(Ke, {
          key: 6,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: M.value || !!N.value || !k.value.length,
          onClick: se
        }, {
          default: O(() => [
            V(De, {
              name: "download",
              size: 16
            }),
            he(z(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [Dt, Le.value]
        ]) : ee("", !0)
      ])) : ee("", !0),
      i.value.filters ? (b(), U(Lw, {
        key: 1,
        modelValue: w.value,
        "onUpdate:modelValue": G[7] || (G[7] = (A) => w.value = A),
        columns: D.value,
        filters: f.value,
        onApply: G[8] || (G[8] = (A) => f.value = A)
      }, null, 8, ["modelValue", "columns", "filters"])) : ee("", !0),
      y.value ? ae(Y.$slots, "displaySettings", {
        key: 2,
        pinned: x.value,
        ordered: X.value,
        shown: B.value,
        choose: ue,
        prefs: ve.value,
        features: i.value,
        move: ce,
        reset: ie,
        saved: Pe.value,
        close: () => y.value = !1
      }, () => [
        V(_l, {
          drawer: "",
          title: "تنظیمات نمایش",
          "model-value": !0,
          "onUpdate:modelValue": G[11] || (G[11] = (A) => y.value = !1)
        }, {
          default: O(() => [
            q("div", Ww, [
              i.value.density ? (b(), $("label", Gw, [
                G[24] || (G[24] = he("تراکم ردیف‌ها ", -1)),
                V(ko, null, {
                  default: O(() => [
                    kt(q("select", {
                      "aria-label": "تراکم ردیف‌ها",
                      "onUpdate:modelValue": G[9] || (G[9] = (A) => ve.value.density = A)
                    }, [...G[23] || (G[23] = [
                      q("option", { value: "compact" }, "فشرده", -1),
                      q("option", { value: "normal" }, "معمولی", -1),
                      q("option", { value: "comfortable" }, "باز", -1)
                    ])], 512), [
                      [ul, ve.value.density]
                    ])
                  ]),
                  _: 1
                })
              ])) : ee("", !0),
              i.value.hide || i.value.reorder || i.value.pin ? (b(), $("strong", Yw, "چیدمان ستون‌ها")) : ee("", !0),
              i.value.hide || i.value.reorder || i.value.pin ? (b(), U(pv, {
                key: 2,
                tag: "div",
                name: "position",
                class: "lab-positions"
              }, {
                default: O(() => [
                  (b(!0), $(pe, null, Ve(X.value, (A, Oe) => (b(), $("div", {
                    key: A,
                    class: "lab-position"
                  }, [
                    i.value.hide ? (b(), U(Vi, {
                      key: 0,
                      "model-value": B.value.includes(A),
                      disabled: B.value.length === 1 && B.value.includes(A),
                      "onUpdate:modelValue": (vt) => ue(vt ? [...B.value, A] : B.value.filter((zo) => zo !== A))
                    }, {
                      default: O(() => [
                        he(z(qe.value.get(A).label), 1)
                      ]),
                      _: 2
                    }, 1032, ["model-value", "disabled", "onUpdate:modelValue"])) : (b(), $("span", Jw, z(qe.value.get(A).label), 1)),
                    i.value.pin ? (b(), $("button", {
                      key: 2,
                      disabled: i.value.hide && ve.value.hidden.includes(A),
                      "aria-pressed": ve.value.pin === A,
                      onClick: (vt) => ve.value.pin = ve.value.pin === A ? null : A
                    }, z(ve.value.pin === A ? "آزاد کردن" : "ثابت"), 9, Xw)) : ee("", !0),
                    i.value.reorder ? (b(), $(pe, { key: 3 }, [
                      q("button", {
                        disabled: !Oe || X.value[Oe - 1] === x.value,
                        "aria-label": "بالا بردن " + qe.value.get(A).label,
                        onClick: (vt) => ce(Oe, -1)
                      }, "↑", 8, Zw),
                      q("button", {
                        disabled: A === x.value || Oe === X.value.length - 1,
                        "aria-label": "پایین بردن " + qe.value.get(A).label,
                        onClick: (vt) => ce(Oe, 1)
                      }, "↓", 8, Qw)
                    ], 64)) : ee("", !0)
                  ]))), 128))
                ]),
                _: 1
              })) : ee("", !0),
              Pe.value ? ee("", !0) : (b(), $("p", e1, "ذخیرهٔ محلی در دسترس نیست.")),
              q("div", t1, [
                V(Ke, {
                  variant: "ghost",
                  onClick: ie
                }, {
                  default: O(() => [...G[25] || (G[25] = [
                    he("بازنشانی نمایش", -1)
                  ])]),
                  _: 1
                }),
                V(Ke, {
                  onClick: G[10] || (G[10] = (A) => y.value = !1)
                }, {
                  default: O(() => [...G[26] || (G[26] = [
                    he("پایان", -1)
                  ])]),
                  _: 1
                })
              ])
            ])
          ]),
          _: 1
        })
      ]) : ee("", !0),
      Object.keys(J.value.filters).length ? (b(), $("div", n1, [
        (b(!0), $(pe, null, Ve(Object.keys(J.value.filters), (A) => {
          var Oe;
          return b(), $("button", {
            type: "button",
            class: "pill",
            key: A,
            onClick: (vt) => delete f.value[A]
          }, z((Oe = qe.value.get(A)) == null ? void 0 : Oe.label) + " × ", 9, o1);
        }), 128))
      ])) : ee("", !0),
      r.value.length && i.value.selection ? (b(), $("div", l1, [
        q("strong", null, z(j(r.value.length)) + " انتخاب", 1),
        i.value.bulk && !M.value && !N.value ? ae(Y.$slots, "bulk", {
          key: 0,
          ids: r.value
        }) : ee("", !0),
        q("button", {
          type: "button",
          onClick: G[12] || (G[12] = (A) => r.value = [])
        }, "لغو انتخاب")
      ])) : ee("", !0),
      Qe.value !== "table" && (i.value.selection === "multiple" || J.value.sort.length) ? (b(), $("div", a1, [
        i.value.selection === "multiple" ? (b(), $("label", r1, [
          q("input", {
            type: "checkbox",
            disabled: M.value || !!N.value || !k.value.length,
            checked: !!k.value.length && K.value === k.value.length,
            indeterminate: K.value > 0 && K.value < k.value.length,
            onChange: G[13] || (G[13] = (A) => ye(A.target.checked))
          }, null, 40, i1),
          G[27] || (G[27] = he(" انتخاب صفحه", -1))
        ])) : ee("", !0),
        (b(!0), $(pe, null, Ve(J.value.sort, (A) => (b(), $("button", {
          key: A.key,
          type: "button",
          class: "pill",
          onClick: (Oe) => le(qe.value.get(A.key), Oe)
        }, z(qe.value.get(A.key).label) + " " + z(A.desc ? "↓" : "↑"), 9, s1))), 128)),
        J.value.sort.length ? (b(), $("button", {
          key: 1,
          type: "button",
          onClick: G[14] || (G[14] = (A) => v.value = [])
        }, " پاک کردن ترتیب ")) : ee("", !0)
      ])) : ee("", !0),
      Qe.value !== "table" && !M.value && !N.value && k.value.length ? (b(), $("div", u1, [
        (b(!0), $(pe, null, Ve(k.value, (A) => (b(), $("article", {
          onClick: (Oe) => a(Oe, A),
          key: S(A),
          class: nt({ "dt-chosen": Z.value.has(S(A)) })
        }, [
          q("div", d1, [
            i.value.selection ? (b(), $("input", {
              key: 0,
              type: i.value.selection === "single" ? "radio" : "checkbox",
              name: m(c),
              "aria-label": "انتخاب " + S(A),
              checked: Z.value.has(S(A)),
              onChange: (Oe) => be(A, Oe.target.checked)
            }, null, 40, f1)) : ee("", !0),
            Ft.value ? (b(), U(uu, {
              key: 1,
              src: A[e.imageKey],
              alt: A[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : ee("", !0),
            q("div", p1, [
              ae(Y.$slots, "heading", { row: A }, () => [
                ae(Y.$slots, "cell-" + E.value[0].key, {
                  row: A,
                  value: A[E.value[0].key]
                }, () => [
                  q("bdi", null, z(E.value[0].format ? E.value[0].format(A[E.value[0].key]) : A[E.value[0].key] ?? "—"), 1)
                ])
              ])
            ]),
            i.value.actions ? (b(), $("div", v1, [
              ae(Y.$slots, "actions", { row: A })
            ])) : ee("", !0)
          ]),
          q("dl", null, [
            (b(!0), $(pe, null, Ve(E.value.slice(1), (Oe) => (b(), $("div", {
              key: Oe.key
            }, [
              q("dt", null, z(Oe.label), 1),
              q("dd", null, [
                ae(Y.$slots, "cell-" + Oe.key, {
                  row: A,
                  value: A[Oe.key]
                }, () => [
                  q("bdi", null, z(Oe.format ? Oe.format(A[Oe.key]) : A[Oe.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          i.value.details ? (b(), $("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": h.value.has(S(A)),
            onClick: (Oe) => je(S(A))
          }, [
            he(z(h.value.has(S(A)) ? "بستن جزئیات" : "جزئیات"), 1),
            V(De, {
              name: "chevron-down",
              size: 15
            })
          ], 8, m1)) : ee("", !0),
          i.value.details && h.value.has(S(A)) ? (b(), $("div", h1, [
            ae(Y.$slots, "details", { row: A })
          ])) : ee("", !0)
        ], 10, c1))), 128))
      ])) : ee("", !0),
      Qe.value === "table" ? (b(), $("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": M.value
      }, [
        q("table", {
          "aria-label": e.title,
          class: nt({ "dt-sticky": i.value.sticky }),
          style: Wt({
            width: bt.value + "px"
          })
        }, [
          q("colgroup", null, [
            i.value.selection ? (b(), $("col", b1)) : ee("", !0),
            i.value.details ? (b(), $("col", w1)) : ee("", !0),
            (b(!0), $(pe, null, Ve(E.value, (A) => (b(), $("col", {
              key: A.key,
              style: Wt({ width: ne(A) + "px" })
            }, null, 4))), 128)),
            i.value.actions ? (b(), $("col", {
              key: 2,
              style: Wt({ width: e.actionWidth + "px" })
            }, null, 4)) : ee("", !0)
          ]),
          q("thead", null, [
            q("tr", null, [
              i.value.selection ? (b(), $("th", _1, [
                i.value.selection === "multiple" ? (b(), $("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: M.value || !!N.value || !k.value.length,
                  checked: !!k.value.length && K.value === k.value.length,
                  indeterminate: K.value > 0 && K.value < k.value.length,
                  onChange: G[15] || (G[15] = (A) => ye(A.target.checked))
                }, null, 40, C1)) : (b(), $("span", x1, "انتخاب"))
              ])) : ee("", !0),
              i.value.details ? (b(), $("th", S1, [...G[28] || (G[28] = [
                q("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : ee("", !0),
              (b(!0), $(pe, null, Ve(E.value, (A) => {
                var Oe;
                return b(), $("th", {
                  key: A.key,
                  scope: "col",
                  class: nt({ "dt-pin": x.value === A.key }),
                  "aria-sort": we(A) && ((Oe = J.value.sort[0]) == null ? void 0 : Oe.key) === A.key ? we(A).desc ? "descending" : "ascending" : void 0
                }, [
                  i.value.sort && A.sortable !== !1 ? (b(), $("button", {
                    key: 0,
                    type: "button",
                    onClick: (vt) => le(A, vt),
                    title: i.value.multiSort ? "با Shift چند ستون را مرتب کنید" : A.label
                  }, [
                    ae(Y.$slots, "sortLabel", {
                      column: A,
                      order: we(A),
                      rank: J.value.sort.indexOf(we(A)) + 1,
                      multi: s.value && i.value.multiSort
                    }, () => [
                      he(z(A.label) + " ", 1),
                      q("span", null, z(we(A) ? we(A).desc ? "↓" : "↑" : "") + z(we(A) && v.value.length > 1 ? j(v.value.indexOf(we(A)) + 1) : ""), 1)
                    ])
                  ], 8, E1)) : (b(), $(pe, { key: 1 }, [
                    he(z(A.label), 1)
                  ], 64)),
                  i.value.resize && A.resizable !== !1 ? (b(), $("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + A.label,
                    "aria-valuenow": ne(A),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Xe((vt) => xe(vt, A), ["prevent"]),
                    onKeydown: [
                      ct(Xe((vt) => Ce(A, ne(A) + (de(vt.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      ct(Xe((vt) => Ce(A, ne(A) + (de(vt.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, O1)) : ee("", !0)
                ], 10, k1);
              }), 128)),
              i.value.actions ? (b(), $("th", A1, [
                q("span", null, z(e.locale === "en" ? "Actions" : "عملیات"), 1)
              ])) : ee("", !0)
            ])
          ]),
          !M.value && !N.value ? (b(), $("tbody", P1, [
            (b(!0), $(pe, null, Ve(k.value, (A) => (b(), $(pe, {
              key: S(A)
            }, [
              q("tr", {
                onClick: (Oe) => a(Oe, A),
                class: nt({ "dt-chosen": Z.value.has(S(A)) })
              }, [
                i.value.selection ? (b(), $("td", $1, [
                  q("input", {
                    type: i.value.selection === "single" ? "radio" : "checkbox",
                    name: m(c),
                    "aria-label": "انتخاب " + S(A),
                    checked: Z.value.has(S(A)),
                    onChange: (Oe) => be(A, Oe.target.checked)
                  }, null, 40, I1)
                ])) : ee("", !0),
                i.value.details ? (b(), $("td", R1, [
                  q("button", {
                    type: "button",
                    "aria-label": "جزئیات " + S(A),
                    "aria-expanded": h.value.has(S(A)),
                    onClick: (Oe) => je(S(A))
                  }, [
                    V(De, {
                      name: h.value.has(S(A)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, F1)
                ])) : ee("", !0),
                (b(!0), $(pe, null, Ve(E.value, (Oe) => (b(), $("td", {
                  key: Oe.key,
                  class: nt({ "dt-pin": x.value === Oe.key })
                }, [
                  Ft.value && Oe.key === E.value[0].key ? (b(), U(uu, {
                    key: 0,
                    src: A[e.imageKey],
                    alt: A[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : ee("", !0),
                  ae(Y.$slots, "cell-" + Oe.key, {
                    row: A,
                    value: A[Oe.key]
                  }, () => [
                    q("bdi", null, z(Oe.format ? Oe.format(A[Oe.key]) : A[Oe.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                i.value.actions ? (b(), $("td", q1, [
                  q("div", M1, [
                    ae(Y.$slots, "actions", { row: A })
                  ])
                ])) : ee("", !0)
              ], 10, T1),
              i.value.details && h.value.has(S(A)) ? (b(), $("tr", D1, [
                q("td", {
                  colspan: E.value.length + Q.value
                }, [
                  ae(Y.$slots, "details", { row: A })
                ], 8, L1)
              ])) : ee("", !0)
            ], 64))), 128))
          ])) : ee("", !0),
          M.value ? ae(Y.$slots, "loadingRows", {
            key: 1,
            columns: E.value,
            features: i.value,
            size: d.value
          }) : ee("", !0)
        ], 14, y1)
      ], 8, g1)) : ee("", !0),
      M.value ? ae(Y.$slots, "loading", {
        key: 8,
        view: Qe.value,
        columns: E.value,
        features: i.value,
        photo: Ft.value,
        size: d.value
      }, () => [
        q("div", V1, [
          V(m(Zr), { skeleton: "" }),
          V(m(Zr))
        ])
      ]) : N.value ? (b(), $("div", B1, [
        ae(Y.$slots, "failure", {
          error: N.value,
          retry: I
        }, () => [
          V(m(Fo), { tone: "danger" }, {
            default: O(() => [
              he(z(N.value), 1)
            ]),
            _: 1
          }),
          V(Ke, {
            size: "sm",
            onClick: I
          }, {
            default: O(() => [...G[29] || (G[29] = [
              he("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : k.value.length ? ee("", !0) : (b(), $("div", N1, [
        V(m(Ud), { title: "نتیجه‌ای پیدا نشد" }, {
          default: O(() => [
            p.value || Object.keys(J.value.filters).length ? (b(), U(Ke, {
              key: 0,
              variant: "soft",
              onClick: G[16] || (G[16] = (A) => {
                f.value = {}, p.value = "";
              })
            }, {
              default: O(() => [
                he(z(p.value && !Object.keys(J.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : ee("", !0)
          ]),
          _: 1
        })
      ])),
      i.value.pagination ? (b(), $("div", j1, [
        i.value.size ? (b(), $("label", U1, [
          G[30] || (G[30] = he("ردیف ", -1)),
          V(ko, null, {
            default: O(() => [
              kt(q("select", {
                "onUpdate:modelValue": G[17] || (G[17] = (A) => d.value = A),
                "aria-label": "تعداد ردیف"
              }, [
                (b(!0), $(pe, null, Ve(H.value, (A) => (b(), $("option", {
                  key: A,
                  value: A
                }, z(j(A)), 9, H1))), 128))
              ], 512), [
                [ul, d.value]
              ])
            ]),
            _: 1
          })
        ])) : ee("", !0),
        q("span", K1, z(j(L.value ? (u.value - 1) * d.value + 1 : 0)) + " تا " + z(j(Math.min(u.value * d.value, L.value))) + " از " + z(j(L.value)), 1),
        V(m(iw), {
          class: "dt-pager",
          total: T.value,
          modelValue: u.value,
          "onUpdate:modelValue": G[18] || (G[18] = (A) => u.value = A),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])
      ])) : ee("", !0)
    ], 10, Vw));
  }
}, Ni = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [o, l] of t)
    n[o] = l;
  return n;
}, W1 = { class: "member-name" }, G1 = ["src"], Y1 = {
  key: 1,
  "aria-hidden": "true"
}, J1 = { dir: "ltr" }, X1 = { dir: "ltr" }, Z1 = { key: 1 }, Q1 = { class: "member-name profile-summary" }, e_ = ["src"], t_ = {
  key: 1,
  "aria-hidden": "true"
}, n_ = { class: "profile-identity" }, o_ = {
  key: 0,
  class: "profile-facts"
}, l_ = { dir: "ltr" }, a_ = { dir: "ltr" }, r_ = { dir: "ltr" }, i_ = { class: "portrait-upload" }, s_ = {
  key: 7,
  class: "profile-actions"
}, u_ = { class: "remove-actions" }, Hl = "/admin/api/modules/users/members", c_ = {
  __name: "users",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (L, T) => t ? L : T, o = Li(), l = {
      pending: { label: n(mt.pending, "Pending"), tone: "warning" },
      active: { label: n(mt.active, "Active"), tone: "success" },
      disabled: { label: n(mt.disabled, "Disabled"), tone: "danger" }
    }, a = R(!0), r = R([]), i = R(!1), s = R(0), c = R(!1), u = R(!1), d = R({});
    fe(c, (L) => {
      L || (i.value = !1, d.value.password = "", d.value.confirmation = "", delete d.value.portrait);
    });
    const p = R("");
    function f(L) {
      p.value = L instanceof eo ? L.message : mt.loadError, o(p.value);
    }
    const v = R(oe), h = R([]), y = R("profile"), w = {
      create: [
        n("افزودن کاربر", "Add user"),
        Xn.create.icon,
        Xn.create.tone
      ],
      details: [n("مشاهدهٔ نمایه", "View profile"), "eye", "info"],
      profile: [
        n("ویرایش نمایه", "Edit profile"),
        Xn.edit.icon,
        Xn.edit.tone
      ],
      approve: [n("تأیید عضویت", "Approve membership"), "check", "success"],
      activate: [n("فعال‌سازی", "Activate"), "check", "success"],
      suspend: [n("غیرفعال‌سازی", "Deactivate"), "x", "danger"],
      role: [n("تغییر نقش", "Change role"), "shield-check", "primary"],
      password: [n("تغییر رمز", "Change password"), "rotate-ccw", "warning"]
    };
    function C(L) {
      const T = ["profile"];
      return L.id === "owner" || (L.status !== "pending" && T.push("password"), h.value.length && (L.status !== "active" && T.push(L.status === "pending" ? "approve" : "activate"), L.status !== "pending" && h.value.some((k) => k.value !== L.roleId) && T.push("role")), L.status === "active" && T.push("suspend")), T;
    }
    const g = R(!1);
    async function _(L, T = "details") {
      if (!g.value && !(u.value || !["create", "details"].includes(T) && !C(L).includes(T))) {
        if (["create", "role", "approve", "activate"].includes(T)) {
          g.value = !0;
          try {
            const k = await fetch("/admin/api/modules/users/assignable-roles");
            await go(k), h.value = await k.json();
          } catch (k) {
            o(
              k instanceof eo ? k.message : n(mt.roleError, "Could not load roles.")
            );
            return;
          } finally {
            g.value = !1;
          }
        }
        if (T === "details") {
          g.value = !0;
          try {
            const k = await fetch(Hl + "/" + encodeURIComponent(L.id));
            await go(k), L = await k.json();
          } catch (k) {
            o(
              k instanceof eo ? k.message : n(mt.profileError, "Could not load profile.")
            );
            return;
          } finally {
            g.value = !1;
          }
        }
        a.value = !0, y.value = T, d.value = {
          name: "",
          phone: "",
          email: "",
          firstName: "",
          lastName: "",
          ...L,
          enabled: L.status === "active",
          nextRole: T === "activate" && h.value.some((k) => k.value === L.roleId) ? L.roleId : null,
          password: "",
          confirmation: ""
        }, c.value = !0;
      }
    }
    const F = P(() => d.value.id === "owner"), M = P(
      () => ["create", "approve", "activate", "role"].includes(y.value)
    ), N = P(
      () => !F.value && (d.value.status === "active" || d.value.status === "disabled" && h.value.some((L) => L.value === d.value.roleId))
    ), j = R(!1);
    async function S(L) {
      if (j.value) throw Error();
      const T = d.value;
      j.value = !0;
      try {
        if (!["image/jpeg", "image/png", "image/webp"].includes(L.type))
          throw Error();
        const k = await createImageBitmap(L);
        try {
          const I = document.createElement("canvas");
          I.width = I.height = 256;
          const Z = I.getContext("2d"), K = Math.min(k.width, k.height);
          Z.drawImage(
            k,
            (k.width - K) / 2,
            (k.height - K) / 2,
            K,
            K,
            0,
            0,
            256,
            256
          ), T.portrait = I.toDataURL("image/jpeg", 0.85).split(",")[1];
        } finally {
          k.close();
        }
      } catch {
        throw o(n(mt.decodeError, "Cannot decode image.")), Error();
      } finally {
        j.value = !1;
      }
    }
    const D = P(() => d.value.portrait ?? d.value.thumbnail);
    async function J() {
      const L = d.value;
      if (!(u.value || j.value)) {
        u.value = !0;
        try {
          if (L.thumbnail) {
            const T = await fetch(Hl + "/" + encodeURIComponent(L.id), {
              method: "PATCH",
              headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
              body: JSON.stringify(
                L.id === "owner" ? { portrait: "" } : { portrait: "", roleId: L.roleId, status: L.status }
              )
            });
            await go(T), v.value = (...k) => oe(...k);
          }
          L.thumbnail = "", delete L.portrait, s.value++;
        } catch (T) {
          o(
            T instanceof eo ? T.message : n(mt.removeError, "Could not remove photo.")
          );
        } finally {
          u.value = !1, i.value = !1;
        }
      }
    }
    async function H() {
      if (u.value || j.value || y.value === "details") return;
      const { id: L, roleId: T, status: k, nextRole: I, password: Z, confirmation: K, portrait: ye } = d.value, be = y.value === "create", je = d.value.name.trim(), Me = d.value.firstName.trim(), Pe = d.value.lastName.trim(), He = d.value.email.trim().toLowerCase(), Se = d.value.phone.trim().replace(/[۰-۹٠-٩]/g, (qe) => String(qe.charCodeAt(0) % 16)), ve = (qe, x) => {
        o(n(qe, x));
      };
      if (be || y.value === "profile") {
        const qe = be ? [Me, Pe] : [je];
        if (qe.some((x) => !/[\p{L}]/u.test(x) || /[\p{Cc}]/u.test(x)))
          return ve(mt.nameError, "Enter a valid name.");
        if (be && ([...qe.join(" ")].length > 90 || new TextEncoder().encode(qe.join(" ")).length > 150))
          return ve(mt.longName, "Full name exceeds 90 characters or 150 bytes.");
        if (!be && [...je].length > 90)
          return ve(mt.nameError, "Enter a valid name.");
        if ((be || Se) && !/^09[0-9]{9}$/.test(Se))
          return ve(mt.phoneError, "Enter 11 digits starting with 09.");
        if (be && (!/^[^@\s]+@[^@\s]+$/.test(He) || new TextEncoder().encode(He).length > 254))
          return ve(mt.emailError, "Enter a valid email.");
      }
      if (be || y.value === "password") {
        if ([...Z].length < 12 || new TextEncoder().encode(Z).length > 256)
          return ve(
            mt.passwordError,
            "Use at least 12 characters and at most 256 bytes."
          );
        if (Z !== K)
          return ve(mt.confirmationError, "Passwords must match.");
      }
      if (M.value && !I) return;
      const Ie = y.value === "profile", st = be ? { firstName: Me, lastName: Pe, email: He, phone: Se, password: Z, confirmation: K, nextRole: I } : {
        ...F.value ? {} : { roleId: T, status: k },
        ...Ie ? {
          name: je,
          phone: Se,
          portrait: ye,
          ...N.value && d.value.enabled !== (k === "active") ? { nextStatus: d.value.enabled ? "active" : "disabled" } : {}
        } : M.value ? { nextRole: I } : y.value === "password" ? { password: Z, confirmation: K } : {}
      };
      u.value = !0;
      try {
        const qe = await fetch(
          be ? Hl : Hl + "/" + encodeURIComponent(L) + (Ie ? "" : "/" + y.value),
          {
            method: Ie ? "PATCH" : "POST",
            headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
            body: JSON.stringify(st)
          }
        );
        await go(qe), v.value = (...x) => oe(...x), c.value = !1;
      } catch (qe) {
        o(
          qe instanceof eo ? qe.message : n(mt.saveError, "Could not save. Try again.")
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
      { key: "role", label: n("نقش", "Role"), options: r.value, width: 100 },
      {
        key: "status",
        label: n("وضعیت", "Status"),
        options: Object.entries(l).map(([L, { label: T }]) => ({
          value: L,
          label: T
        })),
        width: 110
      }
    ]);
    async function oe({ page: L, size: T, search: k, sort: I, filters: Z }, K) {
      const ye = new URLSearchParams({ page: L, size: T, search: k });
      for (const { key: Me, desc: Pe } of I)
        ye.append("sort", (Pe ? "-" : "") + Me);
      for (const Me of ["status", "role"])
        for (const Pe of Z[Me] ?? []) ye.append(Me, Pe);
      const be = await fetch("/admin/api/modules/users/members?" + ye, {
        signal: K
      });
      await go(be);
      const je = await be.json();
      return K.aborted || (r.value = je.roles, h.value = je.assignable || []), je;
    }
    return (L, T) => (b(), $(pe, null, [
      V(z1, {
        error: p.value,
        onLoaded: T[1] || (T[1] = (k) => p.value = ""),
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
        "load-page": v.value,
        onOpen: T[2] || (T[2] = (k) => _(k))
      }, {
        toolbar: O(() => [
          V(Ke, {
            variant: "soft",
            tone: m(Xn).create.tone,
            onClick: T[0] || (T[0] = (k) => _({}, "create"))
          }, {
            default: O(() => [
              he(z(w.create[0]), 1),
              V(De, { name: "plus" })
            ]),
            _: 1
          }, 8, ["tone"])
        ]),
        actions: O(({ row: k }) => [
          (b(!0), $(pe, null, Ve(C(k), (I) => (b(), U(Ke, {
            key: I,
            size: "sm",
            variant: "soft",
            tone: w[I][2],
            "icon-label": k.id === "owner" ? n("ویرایش نمایهٔ مالک", "Edit owner profile") : w[I][0],
            title: w[I][0],
            onClick: Xe((Z) => _(k, I), ["stop"])
          }, {
            icon: O(() => [
              V(De, {
                name: w[I][1],
                size: 16
              }, null, 8, ["name"])
            ]),
            _: 2
          }, 1032, ["tone", "icon-label", "title", "onClick"]))), 128))
        ]),
        "cell-name": O(({ row: k }) => [
          q("span", W1, [
            k.thumbnail ? (b(), $("img", {
              key: 0,
              alt: "",
              src: "data:image/jpeg;base64," + k.thumbnail
            }, null, 8, G1)) : (b(), $("span", Y1, z(Array.from(k.name || k.email)[0]), 1)),
            V(Ke, {
              size: "sm",
              variant: "ghost",
              tone: "info",
              "aria-label": w.details[0] + " " + k.email,
              onClick: Xe((I) => _(k, "details"), ["stop"])
            }, {
              default: O(() => [
                q("bdi", null, z(k.name || "—"), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"])
          ])
        ]),
        "cell-email": O(({ value: k }) => [
          q("bdi", J1, z(k), 1)
        ]),
        "cell-phone": O(({ value: k }) => [
          q("bdi", X1, z(k || "—"), 1)
        ]),
        "cell-role": O(({ row: k }) => [
          k.id === "owner" ? (b(), U(m(Eo), {
            key: 0,
            tone: "info"
          }, {
            default: O(() => [
              he(z(n("مالک", "Owner")), 1)
            ]),
            _: 1
          })) : (b(), $("bdi", Z1, z(k.role || "—"), 1))
        ]),
        "cell-status": O(({ value: k }) => [
          V(m(Eo), {
            tone: l[k].tone
          }, {
            default: O(() => [
              he(z(l[k].label), 1)
            ]),
            _: 2
          }, 1032, ["tone"])
        ]),
        _: 1
      }, 8, ["error", "title", "locale", "columns", "load-page"]),
      V(_l, {
        modelValue: c.value,
        "onUpdate:modelValue": T[19] || (T[19] = (k) => c.value = k),
        title: ["profile", "details"].includes(y.value) ? n("نمایه کاربر", "User profile") : w[y.value][0],
        drawer: ""
      }, {
        default: O(() => [
          q("form", {
            novalidate: "",
            class: "owner-profile",
            onSubmit: Xe(H, ["prevent"])
          }, [
            y.value === "create" && !h.value.length && a.value ? (b(), U(m(Fo), {
              key: 0,
              dismissible: "",
              tone: "info",
              class: "role-help",
              onDismiss: T[3] || (T[3] = (k) => a.value = !1)
            }, {
              default: O(() => [
                V(De, {
                  name: "info",
                  size: 18
                }),
                q("span", null, z(n(
                  "برای افزودن یا تأیید کاربر، ابتدا یک نقش قابل واگذاری در مدیریت دسترسی تعریف کنید.",
                  "Create an assignable IAM role to add or approve members."
                )), 1)
              ]),
              _: 1
            })) : ee("", !0),
            y.value === "profile" || y.value === "details" ? (b(), $(pe, { key: 1 }, [
              q("div", Q1, [
                D.value ? (b(), $("img", {
                  key: 0,
                  src: "data:image/jpeg;base64," + D.value,
                  alt: ""
                }, null, 8, e_)) : (b(), $("span", t_, z((d.value.name || d.value.email || "—")[0]), 1)),
                q("div", n_, [
                  q("strong", null, [
                    q("bdi", null, z(d.value.name || "—"), 1)
                  ]),
                  q("small", null, z(d.value.role || "—"), 1)
                ]),
                y.value === "profile" ? (b(), U(Vi, {
                  key: 2,
                  kind: "switch",
                  modelValue: d.value.enabled,
                  "onUpdate:modelValue": T[4] || (T[4] = (k) => d.value.enabled = k),
                  disabled: u.value || !N.value,
                  "aria-label": n("وضعیت کاربر", "User status")
                }, {
                  default: O(() => [
                    he(z(l[d.value.status === "pending" ? "pending" : d.value.enabled ? "active" : "disabled"].label), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue", "disabled", "aria-label"])) : d.value.status ? (b(), U(m(Eo), {
                  key: 3,
                  tone: l[d.value.status].tone
                }, {
                  default: O(() => [
                    he(z(l[d.value.status].label), 1)
                  ]),
                  _: 1
                }, 8, ["tone"])) : ee("", !0)
              ]),
              y.value === "details" ? (b(), $("dl", o_, [
                q("dt", null, z(n("ایمیل ورود", "Sign-in email")), 1),
                q("dd", null, [
                  q("bdi", l_, z(d.value.email || "—"), 1)
                ]),
                q("dt", null, z(n("شماره همراه", "Mobile")), 1),
                q("dd", null, [
                  q("bdi", a_, z(d.value.phone || "—"), 1)
                ]),
                q("dt", null, z(n("شناسه کاربر", "User ID")), 1),
                q("dd", null, [
                  q("bdi", r_, z(d.value.id), 1)
                ])
              ])) : ee("", !0)
            ], 64)) : y.value === "create" ? (b(), $(pe, { key: 2 }, [
              V(Kt, {
                modelValue: d.value.firstName,
                "onUpdate:modelValue": T[5] || (T[5] = (k) => d.value.firstName = k),
                label: n("نام", "First name"),
                required: "",
                maxlength: "90",
                autocomplete: "given-name"
              }, null, 8, ["modelValue", "label"]),
              V(Kt, {
                modelValue: d.value.lastName,
                "onUpdate:modelValue": T[6] || (T[6] = (k) => d.value.lastName = k),
                label: n("نام خانوادگی", "Last name"),
                required: "",
                maxlength: "90",
                autocomplete: "family-name"
              }, null, 8, ["modelValue", "label"]),
              V(Kt, {
                modelValue: d.value.email,
                "onUpdate:modelValue": T[7] || (T[7] = (k) => d.value.email = k),
                label: n("ایمیل", "Email"),
                type: "email",
                required: "",
                maxlength: "254",
                dir: "ltr",
                autocomplete: "email"
              }, null, 8, ["modelValue", "label"]),
              V(Kt, {
                modelValue: d.value.phone,
                "onUpdate:modelValue": T[8] || (T[8] = (k) => d.value.phone = k),
                label: n("شماره همراه", "Mobile"),
                type: "tel",
                required: "",
                maxlength: "11",
                dir: "ltr",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"])
            ], 64)) : (b(), $(pe, { key: 3 }, [
              q("bdi", null, z(d.value.name || d.value.email), 1),
              q("small", null, z(y.value === "approve" ? n(
                "با تأیید، ورود با نقش انتخابی ممکن می‌شود.",
                "Approval enables sign-in with this role."
              ) : n(
                "نشست‌های قبلی این کاربر بسته می‌شوند.",
                "Existing sessions will end."
              )), 1)
            ], 64)),
            M.value ? (b(), U(Bi, {
              key: 4,
              modelValue: d.value.nextRole,
              "onUpdate:modelValue": T[9] || (T[9] = (k) => d.value.nextRole = k),
              options: h.value.filter(
                (k) => y.value !== "role" || k.value !== d.value.roleId
              ),
              "show-label": "",
              label: n("نقش", "Role"),
              grouped: !1,
              required: ""
            }, null, 8, ["modelValue", "options", "label"])) : ee("", !0),
            y.value === "password" || y.value === "create" ? (b(), $(pe, { key: 5 }, [
              V(su, {
                modelValue: d.value.password,
                "onUpdate:modelValue": T[10] || (T[10] = (k) => d.value.password = k),
                "show-label": n("نمایش رمز", "Show password"),
                label: n("رمز جدید", "New password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"]),
              V(su, {
                modelValue: d.value.confirmation,
                "onUpdate:modelValue": T[11] || (T[11] = (k) => d.value.confirmation = k),
                "show-label": n("نمایش تکرار رمز", "Show confirmation"),
                label: n("تکرار رمز", "Confirm password"),
                autocomplete: "new-password",
                required: ""
              }, null, 8, ["modelValue", "show-label", "label"])
            ], 64)) : ee("", !0),
            y.value === "profile" ? (b(), $(pe, { key: 6 }, [
              V(Kt, {
                modelValue: d.value.name,
                "onUpdate:modelValue": T[12] || (T[12] = (k) => d.value.name = k),
                label: n("نام و نام خانوادگی", "Full name"),
                required: "",
                maxlength: "90",
                autocomplete: "name"
              }, null, 8, ["modelValue", "label"]),
              V(Kt, {
                modelValue: d.value.phone,
                "onUpdate:modelValue": T[13] || (T[13] = (k) => d.value.phone = k),
                label: n("شمارهٔ تماس", "Phone"),
                type: "tel",
                dir: "ltr",
                maxlength: "11",
                autocomplete: "tel"
              }, null, 8, ["modelValue", "label"]),
              V(Kt, {
                modelValue: d.value.email,
                "onUpdate:modelValue": T[14] || (T[14] = (k) => d.value.email = k),
                label: n("ایمیل ورود", "Sign-in email"),
                readonly: "",
                dir: "ltr"
              }, null, 8, ["modelValue", "label"]),
              q("div", i_, [
                (b(), U(D0, {
                  key: d.value.id + s.value,
                  single: "",
                  automatic: "",
                  extensions: ".jpg,.jpeg,.png,.webp",
                  "max-m-b": 5,
                  upload: S
                })),
                D.value ? (b(), U(Ke, {
                  key: 0,
                  class: "remove-photo",
                  variant: "soft",
                  tone: m(Xn).delete.tone,
                  disabled: u.value || j.value,
                  size: "sm",
                  "icon-label": n("حذف تصویر", "Remove photo"),
                  onClick: T[15] || (T[15] = (k) => i.value = !0)
                }, {
                  icon: O(() => [
                    V(De, { name: "trash" })
                  ]),
                  _: 1
                }, 8, ["tone", "disabled", "icon-label"])) : ee("", !0)
              ])
            ], 64)) : ee("", !0),
            y.value !== "details" ? (b(), $("div", s_, [
              V(Ke, {
                type: "submit",
                disabled: j.value || M.value && !d.value.nextRole,
                tone: y.value === "profile" ? "success" : w[y.value][2],
                variant: y.value === "profile" ? "ghost" : "solid",
                busy: u.value
              }, {
                default: O(() => [
                  he(z(y.value === "profile" ? n("ذخیره", "Save") : w[y.value][0]), 1)
                ]),
                _: 1
              }, 8, ["disabled", "tone", "variant", "busy"]),
              V(Ke, {
                variant: "ghost",
                tone: y.value === "profile" ? "neutral" : "primary",
                disabled: u.value,
                onClick: T[16] || (T[16] = (k) => c.value = !1)
              }, {
                default: O(() => [
                  he(z(n("انصراف", "Cancel")), 1)
                ]),
                _: 1
              }, 8, ["tone", "disabled"])
            ])) : ee("", !0)
          ], 32),
          V(_l, {
            modelValue: i.value,
            "onUpdate:modelValue": T[18] || (T[18] = (k) => i.value = k),
            title: n("تصویر نمایه حذف شود؟", "Remove profile photo?")
          }, {
            default: O(() => [
              q("div", u_, [
                V(Ke, {
                  variant: "ghost",
                  onClick: T[17] || (T[17] = (k) => i.value = !1)
                }, {
                  default: O(() => [
                    he(z(n("انصراف", "Cancel")), 1)
                  ]),
                  _: 1
                }),
                V(Ke, {
                  tone: m(Xn).delete.tone,
                  busy: u.value,
                  onClick: J
                }, {
                  default: O(() => [
                    he(z(n("تأیید حذف", "Confirm removal")), 1)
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
}, d_ = /* @__PURE__ */ Ni(c_, [["__scopeId", "data-v-597e018b"]]), f_ = ["aria-busy"], p_ = { class: "package-row" }, v_ = { class: "package-row" }, m_ = { class: "package-title" }, h_ = { dir: "ltr" }, g_ = { key: 0 }, y_ = { class: "package-row" }, b_ = { class: "package-meta" }, w_ = { class: "package-actions" }, __ = { dir: "ltr" }, C_ = "/api/v1/plugins", x_ = {
  __name: "PluginManager",
  setup(e) {
    const t = (d, p) => document.documentElement.lang === "fa" ? d : p, n = Li(), o = R(), l = R(!1), a = R(), r = P({
      get: () => !!a.value,
      set: (d) => {
        !d && !l.value && (a.value = null);
      }
    }), i = {
      install: [
        t("نصب و فعال‌سازی", "Install and enable"),
        "success",
        "download",
        t(
          "با نصب، صفحه و API کاربران برای مالک در دسترس قرار می‌گیرند.",
          "Expose the Users page and API to the owner."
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
    function s(d) {
      return d ? d.active ? [t("فعال", "Active"), "success"] : [t("غیرفعال", "Disabled"), "warning"] : [t("نصب نشده", "Not installed"), "neutral"];
    }
    function c(d) {
      var v;
      const p = o.value.installed[d.id], f = p ? p.active ? ["disable"] : ["enable", "uninstall"] : ["install"];
      return o.value.previous && (p == null ? void 0 : p.active) !== ((v = o.value.previous.installed[d.id]) == null ? void 0 : v.active) && f.push("rollback"), f;
    }
    async function u(d) {
      if (!l.value) {
        l.value = !0;
        try {
          const p = await fetch(
            C_,
            d ? {
              method: "POST",
              headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
              body: JSON.stringify(d)
            } : { cache: "no-store" }
          );
          await go(p), o.value = await p.json(), d && location.reload();
        } catch (p) {
          a.value = null, n(p instanceof eo ? p.message : Sa.connection), d && (o.value = null);
        } finally {
          l.value = !1;
        }
      }
    }
    return ze(() => u()), (d, p) => {
      var f;
      return b(), $(pe, null, [
        q("section", {
          class: "packages",
          "aria-busy": l.value
        }, [
          q("div", p_, [
            q("h2", null, z(t("بسته‌های محلی", "Local packages")), 1),
            V(Ke, {
              variant: "ghost",
              tone: "neutral",
              size: "sm",
              disabled: l.value,
              onClick: p[0] || (p[0] = (v) => u())
            }, {
              default: O(() => [
                he(z(t("به‌روزرسانی فهرست", "Refresh")), 1),
                V(De, {
                  name: "rotate-ccw",
                  size: 16
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ]),
          o.value ? ee("", !0) : (b(), U(m(Fo), {
            key: 0,
            tone: l.value ? "info" : "warning"
          }, {
            default: O(() => [
              he(z(l.value ? t("در حال دریافت فهرست…", "Loading…") : t("فهرست را دوباره دریافت کنید.", "Refresh to get the latest list.")), 1)
            ]),
            _: 1
          }, 8, ["tone"])),
          (b(!0), $(pe, null, Ve((f = o.value) == null ? void 0 : f.packages, (v) => (b(), $("article", {
            key: v.id
          }, [
            q("div", v_, [
              q("div", m_, [
                V(De, {
                  name: "package",
                  size: 22
                }),
                q("h3", null, z(v.id === "users" ? t("کاربران", "Users") : v.id), 1),
                q("bdi", h_, "v" + z(v.version), 1)
              ]),
              V(m(Eo), {
                tone: s(o.value.installed[v.id])[1]
              }, {
                default: O(() => [
                  he(z(s(o.value.installed[v.id])[0]), 1)
                ]),
                _: 2
              }, 1032, ["tone"])
            ]),
            v.id === "users" ? (b(), $("p", g_, z(t(
              "مدیریت نمایه، عضویت و وضعیت کاربران پنل",
              "Manage panel profiles, membership and account status"
            )), 1)) : ee("", !0),
            q("div", y_, [
              q("div", b_, [
                q("span", null, [
                  he(z(t("ماژول", "Module")) + " ", 1),
                  q("bdi", null, z(v.modules.join(", ")), 1)
                ]),
                q("span", null, [
                  he(z(t("پیش‌نیاز", "Requires")) + " ", 1),
                  q("bdi", null, z(v.requires.join(", ") || "—"), 1)
                ])
              ]),
              q("div", w_, [
                (b(!0), $(pe, null, Ve(c(v), (h) => (b(), U(Ke, {
                  key: h,
                  "data-command": h,
                  tone: i[h][1],
                  variant: h === "rollback" ? "ghost" : "soft",
                  disabled: l.value,
                  onClick: (y) => a.value = {
                    action: h,
                    id: v.id,
                    version: v.version,
                    revision: o.value.revision
                  }
                }, {
                  default: O(() => [
                    he(z(i[h][0]), 1),
                    V(De, {
                      name: i[h][2],
                      size: 16
                    }, null, 8, ["name"])
                  ]),
                  _: 2
                }, 1032, ["data-command", "tone", "variant", "disabled", "onClick"]))), 128))
              ])
            ])
          ]))), 128))
        ], 8, f_),
        V(_l, {
          modelValue: r.value,
          "onUpdate:modelValue": p[3] || (p[3] = (v) => r.value = v),
          title: a.value ? i[a.value.action][0] : ""
        }, Qf({
          default: O(() => [
            a.value ? (b(), $(pe, { key: 0 }, [
              q("strong", null, [
                q("bdi", __, z(a.value.id) + " · v" + z(a.value.version), 1)
              ]),
              q("p", null, z(i[a.value.action][3]), 1),
              a.value.action === "rollback" ? (b(), U(m(Fo), { key: 0 }, {
                default: O(() => [
                  he(z(t("وضعیت پس از بازگشت", "Restored state")) + " · " + z(s(o.value.previous.installed[a.value.id])[0]), 1)
                ]),
                _: 1
              })) : ee("", !0)
            ], 64)) : ee("", !0)
          ]),
          _: 2
        }, [
          a.value ? {
            name: "footer",
            fn: O(() => [
              V(Ke, {
                variant: "ghost",
                tone: "neutral",
                disabled: l.value,
                onClick: p[1] || (p[1] = (v) => r.value = !1)
              }, {
                default: O(() => [
                  he(z(t("انصراف", "Cancel")), 1)
                ]),
                _: 1
              }, 8, ["disabled"]),
              V(Ke, {
                tone: i[a.value.action][1],
                busy: l.value,
                onClick: p[2] || (p[2] = (v) => u(a.value))
              }, {
                default: O(() => [
                  he(z(t("تأیید", "Confirm")), 1)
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
}, S_ = /* @__PURE__ */ Ni(x_, [["__scopeId", "data-v-db4543c0"]]), k_ = { class: "between" }, E_ = { class: "row" }, O_ = ["aria-label", "aria-expanded"], A_ = ["href"], P_ = { class: "row" }, T_ = ["aria-label", "aria-pressed"], $_ = { class: "between catalog-top" }, I_ = { key: 0 }, R_ = ["aria-label", "aria-expanded"], F_ = {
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
    const t = R(!1), n = R();
    function o(r) {
      t.value && (r.type === "click" && !r.target.closest("a, .mini-nav button") || (t.value = !1, r.type === "keydown" && n.value.focus()));
    }
    const l = jt(e, "dark"), a = jt(e, "rail");
    return (r, i) => (b(), $(pe, null, [
      q("header", null, [
        q("div", k_, [
          q("div", E_, [
            q("button", {
              ref_key: "toggle",
              ref: n,
              class: "frame-toggle",
              type: "button",
              "aria-controls": "frame-navigation",
              "aria-label": t.value ? e.collapseLabel : e.expandLabel,
              "aria-expanded": t.value,
              onClick: i[0] || (i[0] = (s) => t.value = !t.value),
              onKeydown: ct(o, ["esc"])
            }, [
              V(De, {
                name: "panel-right",
                size: 20
              })
            ], 40, O_),
            q("a", {
              class: "brand",
              href: e.home
            }, z(e.brand), 9, A_),
            i[3] || (i[3] = q("span", { class: "divider" }, null, -1)),
            q("strong", null, z(e.title), 1),
            ae(r.$slots, "version")
          ]),
          q("div", P_, [
            ae(r.$slots, "actions"),
            q("button", {
              class: "icon outline",
              "aria-label": l.value ? e.lightLabel : e.darkLabel,
              "aria-pressed": l.value,
              onClick: i[1] || (i[1] = (s) => l.value = !l.value)
            }, [
              V(De, {
                name: l.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ], 8, T_)
          ])
        ])
      ]),
      q("div", {
        class: nt(["layout", { rail: a.value }])
      }, [
        q("aside", {
          id: "frame-navigation",
          class: nt({ expanded: t.value }),
          onClick: o,
          onKeydown: ct(o, ["esc"])
        }, [
          q("div", $_, [
            a.value ? ee("", !0) : (b(), $("b", I_, z(e.menu), 1)),
            q("button", {
              "aria-label": a.value ? e.expandLabel : e.collapseLabel,
              "aria-expanded": !a.value,
              onClick: i[2] || (i[2] = (s) => {
                a.value = !a.value, r.$emit("toggle");
              })
            }, [
              V(De, {
                name: "panel-right",
                size: 18
              })
            ], 8, R_)
          ]),
          ae(r.$slots, "navigation")
        ], 34),
        q("main", null, [
          ae(r.$slots, "default")
        ])
      ], 2)
    ], 64));
  }
}, q_ = ["disabled"], M_ = ["aria-current", "aria-label", "title"], D_ = { key: 0 }, L_ = { key: 0 }, V_ = ["href", "aria-current", "title", "aria-label"], B_ = { key: 0 }, N_ = { class: "heading" }, j_ = { class: "between page-path" }, U_ = ["title", "src"], H_ = {
  __name: "Panel",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (S, D) => t ? S : D, o = n("مستندات توسعه", "Developer documentation"), l = n("پیشخوان", "Dashboard"), a = /* @__PURE__ */ Object.assign({
      "./modules/users/pages/users.vue": d_
    }), r = Array.from(
      document.querySelectorAll("template[data-page]"),
      ({ dataset: S }) => ({
        ...S,
        component: S.module === "plugins" ? S_ : a["./modules/" + S.module + "/pages/" + S.page + ".vue"]
      })
    ).filter((S) => S.component), i = [...new Set(r.map((S) => S.group))], s = R(location.hash.slice(1)), c = R(""), u = R(null), d = {
      panel: n("رابط پنل", "Panel API"),
      service: n("سرویس مستقل", "Standalone API"),
      iam: n("ارتباط بین سرویس‌ها", "Service to service"),
      identity: n("راهنمای احراز هویت", "Authentication guide")
    };
    function p(S) {
      const D = S.currentTarget.contentDocument;
      if (!D) return;
      const J = new URL(D.URL);
      c.value = J.pathname === "/admin/docs/identity" && J.searchParams.get("guide") === "auth" ? d.identity : d[D.documentElement.dataset.source] || d.panel;
    }
    function f(S) {
      S.preventDefault();
      const D = u.value;
      D && D.contentWindow.location.replace(D.src);
    }
    const v = () => {
      c.value = "", s.value = location.hash.slice(1);
    };
    window.addEventListener("hashchange", v), Pt(() => window.removeEventListener("hashchange", v));
    const h = P(() => s.value.endsWith("/scalar")), y = P(
      () => r.find((S) => S.page === s.value.replace(/\/scalar$/, ""))
    ), w = P(() => {
      var D, J;
      if (((D = y.value) == null ? void 0 : D.module) === "plugins") return y.value.title;
      const S = (J = y.value) == null ? void 0 : J.moduleTitle;
      return S ? n("ماژول " + S, S + " module") : l;
    }), C = P(() => {
      var S;
      return ((S = y.value) == null ? void 0 : S.title) ?? l;
    }), g = R(localStorage.getItem("admin-theme") === "dark"), _ = R(!1), F = R(!1), M = Li();
    Nt(() => {
      document.body.classList.toggle("dark", g.value), localStorage.setItem("admin-theme", g.value ? "dark" : "light");
    });
    async function N() {
      F.value = !0;
      try {
        const S = await fetch("/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
          body: "{}"
        });
        if (S.status === 204) return location.replace("/admin");
        M(await jd(S) || Sa.logout);
      } catch {
        M(Sa.connection);
      }
      F.value = !1;
    }
    function j() {
      location.hash = y.value.page + (h.value ? "" : "/scalar");
    }
    return (S, D) => (b(), U(F_, {
      dark: g.value,
      "onUpdate:dark": D[0] || (D[0] = (J) => g.value = J),
      rail: _.value,
      "onUpdate:rail": D[1] || (D[1] = (J) => _.value = J),
      home: "/admin",
      brand: n("کاروانک", "Carvanak"),
      title: n("پنل مدیریت", "Administration"),
      menu: n("فهرست مدیریت", "Navigation"),
      "light-label": n("حالت روشن", "Light mode"),
      "dark-label": n("حالت تاریک", "Dark mode"),
      "expand-label": n("باز کردن فهرست", "Expand navigation"),
      "collapse-label": n("جمع کردن فهرست", "Collapse navigation")
    }, {
      actions: O(() => [
        q("button", {
          type: "button",
          class: "guide sign-out",
          disabled: F.value,
          onClick: N
        }, [
          V(De, { name: "log-out" }),
          he(z(n("خروج", "Sign out")), 1)
        ], 8, q_)
      ]),
      navigation: O(() => [
        q("nav", {
          class: nt(_.value ? "mini-nav" : "catalog-nav")
        }, [
          q("a", {
            href: "/admin",
            "aria-current": y.value ? void 0 : "page",
            "aria-label": m(l),
            title: m(l)
          }, [
            V(De, {
              name: "layout-dashboard",
              size: 17
            }),
            _.value ? ee("", !0) : (b(), $("span", D_, z(m(l)), 1))
          ], 8, M_),
          (b(), $(pe, null, Ve(i, (J) => (b(), $(pe, { key: J }, [
            _.value ? ee("", !0) : (b(), $("h3", L_, z(J), 1)),
            (b(!0), $(pe, null, Ve(m(r).filter((H) => H.group === J), (H) => (b(), $("a", {
              key: H.page,
              href: "#" + H.page,
              "aria-current": y.value === H ? "page" : void 0,
              title: H.title,
              "aria-label": H.title
            }, [
              V(De, {
                name: H.icon,
                size: 17
              }, null, 8, ["name"]),
              _.value ? ee("", !0) : (b(), $("span", B_, z(H.title), 1))
            ], 8, V_))), 128))
          ], 64))), 64))
        ], 2)
      ]),
      default: O(() => [
        q("div", N_, [
          q("h1", null, z(w.value), 1)
        ]),
        q("div", j_, [
          V(m(Hd), {
            label: n("مسیر صفحه", "Breadcrumb"),
            items: [
              { text: n("پنل مدیریت", "Administration"), href: "/admin" },
              ...y.value && h.value ? [
                { text: C.value, href: "#" + y.value.page },
                { text: m(o), href: "#" + y.value.page + "/scalar", onClick: f },
                { text: c.value || d.panel }
              ] : [{ text: C.value }]
            ]
          }, null, 8, ["label", "items"]),
          y.value ? (b(), U(Ke, {
            key: 0,
            size: "sm",
            tone: "info",
            variant: "soft",
            onClick: j
          }, {
            default: O(() => [
              he(z(h.value ? n("بازگشت", "Back") : m(o)), 1),
              V(De, {
                name: h.value ? "chevron-left" : "clipboard-list"
              }, null, 8, ["name"])
            ]),
            _: 1
          })) : ee("", !0)
        ]),
        y.value ? (b(), $(pe, { key: 0 }, [
          h.value ? (b(), $("iframe", {
            key: 0,
            ref_key: "docsFrame",
            ref: u,
            onLoad: p,
            onScalarSource: p,
            title: m(o),
            src: "/admin/docs/" + encodeURIComponent(y.value.module) + "?panel=1&mode=" + (g.value ? "dark" : "light")
          }, null, 40, U_)) : (b(), U(Da(y.value.component), {
            key: y.value.page
          }))
        ], 64)) : ee("", !0)
      ]),
      _: 1
    }, 8, ["dark", "rail", "brand", "title", "menu", "light-label", "dark-label", "expand-label", "collapse-label"]));
  }
}, K_ = /* @__PURE__ */ Ni(H_, [["__scopeId", "data-v-ade40ab1"]]);
Av({ render: () => pt(f0, null, () => pt(K_)) }).mount(
  "#lab"
);
