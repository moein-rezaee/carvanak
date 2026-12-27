/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Sa(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const l of e.split(",")) t[l] = 1;
  return (l) => l in t;
}
const Oe = {}, pl = [], It = () => {
}, Wi = () => !1, Un = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), xa = (e) => e.startsWith("onUpdate:"), tt = Object.assign, Va = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, go = Object.prototype.hasOwnProperty, Ae = (e, t) => go.call(e, t), $e = Array.isArray, gl = (e) => Xl(e) === "[object Map]", xl = (e) => Xl(e) === "[object Set]", Qa = (e) => Xl(e) === "[object Date]", xe = (e) => typeof e == "function", Je = (e) => typeof e == "string", $t = (e) => typeof e == "symbol", qe = (e) => e !== null && typeof e == "object", Ji = (e) => (qe(e) || xe(e)) && xe(e.then) && xe(e.catch), Gi = Object.prototype.toString, Xl = (e) => Gi.call(e), yo = (e) => Xl(e).slice(8, -1), Xi = (e) => Xl(e) === "[object Object]", Ia = (e) => Je(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Al = /* @__PURE__ */ Sa(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), An = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((l) => t[l] || (t[l] = e(l)));
}, bo = /-\w/g, ht = An(
  (e) => e.replace(bo, (t) => t.slice(1).toUpperCase())
), ko = /\B([A-Z])/g, zt = An(
  (e) => e.replace(ko, "-$1").toLowerCase()
), Mn = An((e) => e.charAt(0).toUpperCase() + e.slice(1)), Kn = An(
  (e) => e ? `on${Mn(e)}` : ""
), ct = (e, t) => !Object.is(e, t), un = (e, ...t) => {
  for (let l = 0; l < e.length; l++)
    e[l](...t);
}, Yi = (e, t, l, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: l
  });
}, mn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let _a;
const Rn = () => _a || (_a = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Xt(e) {
  if ($e(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
      const n = e[l], a = Je(n) ? So(n) : Xt(n);
      if (a)
        for (const i in a)
          t[i] = a[i];
    }
    return t;
  } else if (Je(e) || qe(e))
    return e;
}
const wo = /;(?![^(]*\))/g, Co = /:([^]+)/, $o = /\/\*[^]*?\*\//g;
function So(e) {
  const t = {};
  return e.replace($o, "").split(wo).forEach((l) => {
    if (l) {
      const n = l.split(Co);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function ze(e) {
  let t = "";
  if (Je(e))
    t = e;
  else if ($e(e))
    for (let l = 0; l < e.length; l++) {
      const n = ze(e[l]);
      n && (t += n + " ");
    }
  else if (qe(e))
    for (const l in e)
      e[l] && (t += l + " ");
  return t.trim();
}
const xo = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Vo = /* @__PURE__ */ Sa(xo);
function Zi(e) {
  return !!e || e === "";
}
function Io(e, t) {
  if (e.length !== t.length) return !1;
  let l = !0;
  for (let n = 0; l && n < e.length; n++)
    l = rl(e[n], t[n]);
  return l;
}
function rl(e, t) {
  if (e === t) return !0;
  let l = Qa(e), n = Qa(t);
  if (l || n)
    return l && n ? e.getTime() === t.getTime() : !1;
  if (l = $t(e), n = $t(t), l || n)
    return e === t;
  if (l = $e(e), n = $e(t), l || n)
    return l && n ? Io(e, t) : !1;
  if (l = qe(e), n = qe(t), l || n) {
    if (!l || !n)
      return !1;
    const a = Object.keys(e).length, i = Object.keys(t).length;
    if (a !== i)
      return !1;
    for (const s in e) {
      const o = e.hasOwnProperty(s), r = t.hasOwnProperty(s);
      if (o && !r || !o && r || !rl(e[s], t[s]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Ta(e, t) {
  return e.findIndex((l) => rl(l, t));
}
const Qi = (e) => !!(e && e.__v_isRef === !0), m = (e) => Je(e) ? e : e == null ? "" : $e(e) || qe(e) && (e.toString === Gi || !xe(e.toString)) ? Qi(e) ? m(e.value) : JSON.stringify(e, _i, 2) : String(e), _i = (e, t) => Qi(t) ? _i(e, t.value) : gl(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [n, a], i) => (l[Wn(n, i) + " =>"] = a, l),
    {}
  )
} : xl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => Wn(l))
} : $t(t) ? Wn(t) : qe(t) && !$e(t) && !Xi(t) ? String(t) : t, Wn = (e, t = "") => {
  var l;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    $t(e) ? `Symbol(${(l = e.description) != null ? l : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let dt;
class To {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = dt, !t && dt && (this.index = (dt.scopes || (dt.scopes = [])).push(
      this
    ) - 1);
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, l;
      if (this.scopes)
        for (t = 0, l = this.scopes.length; t < l; t++)
          this.scopes[t].pause();
      for (t = 0, l = this.effects.length; t < l; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, l;
      if (this.scopes)
        for (t = 0, l = this.scopes.length; t < l; t++)
          this.scopes[t].resume();
      for (t = 0, l = this.effects.length; t < l; t++)
        this.effects[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const l = dt;
      try {
        return dt = this, t();
      } finally {
        dt = l;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = dt, dt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (dt = this.prevScope, this.prevScope = void 0);
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let l, n;
      for (l = 0, n = this.effects.length; l < n; l++)
        this.effects[l].stop();
      for (this.effects.length = 0, l = 0, n = this.cleanups.length; l < n; l++)
        this.cleanups[l]();
      if (this.cleanups.length = 0, this.scopes) {
        for (l = 0, n = this.scopes.length; l < n; l++)
          this.scopes[l].stop(!0);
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
function Po() {
  return dt;
}
let Le;
const Jn = /* @__PURE__ */ new WeakSet();
class es {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, dt && dt.active && dt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Jn.has(this) && (Jn.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ls(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, ei(this), ns(this);
    const t = Le, l = Ct;
    Le = this, Ct = !0;
    try {
      return this.fn();
    } finally {
      as(this), Le = t, Ct = l, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Oa(t);
      this.deps = this.depsTail = void 0, ei(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Jn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    ia(this) && this.run();
  }
  get dirty() {
    return ia(this);
  }
}
let ts = 0, Ml, Rl;
function ls(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Rl, Rl = e;
    return;
  }
  e.next = Ml, Ml = e;
}
function Pa() {
  ts++;
}
function Ea() {
  if (--ts > 0)
    return;
  if (Rl) {
    let t = Rl;
    for (Rl = void 0; t; ) {
      const l = t.next;
      t.next = void 0, t.flags &= -9, t = l;
    }
  }
  let e;
  for (; Ml; ) {
    let t = Ml;
    for (Ml = void 0; t; ) {
      const l = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (n) {
          e || (e = n);
        }
      t = l;
    }
  }
  if (e) throw e;
}
function ns(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function as(e) {
  let t, l = e.depsTail, n = l;
  for (; n; ) {
    const a = n.prevDep;
    n.version === -1 ? (n === l && (l = a), Oa(n), Eo(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = a;
  }
  e.deps = t, e.depsTail = l;
}
function ia(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (is(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function is(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Fl) || (e.globalVersion = Fl, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ia(e))))
    return;
  e.flags |= 2;
  const t = e.dep, l = Le, n = Ct;
  Le = e, Ct = !0;
  try {
    ns(e);
    const a = e.fn(e._value);
    (t.version === 0 || ct(a, e._value)) && (e.flags |= 128, e._value = a, t.version++);
  } catch (a) {
    throw t.version++, a;
  } finally {
    Le = l, Ct = n, as(e), e.flags &= -3;
  }
}
function Oa(e, t = !1) {
  const { dep: l, prevSub: n, nextSub: a } = e;
  if (n && (n.nextSub = a, e.prevSub = void 0), a && (a.prevSub = n, e.nextSub = void 0), l.subs === e && (l.subs = n, !n && l.computed)) {
    l.computed.flags &= -5;
    for (let i = l.computed.deps; i; i = i.nextDep)
      Oa(i, !0);
  }
  !t && !--l.sc && l.map && l.map.delete(l.key);
}
function Eo(e) {
  const { prevDep: t, nextDep: l } = e;
  t && (t.nextDep = l, e.prevDep = void 0), l && (l.prevDep = t, e.nextDep = void 0);
}
let Ct = !0;
const ss = [];
function qt() {
  ss.push(Ct), Ct = !1;
}
function Dt() {
  const e = ss.pop();
  Ct = e === void 0 ? !0 : e;
}
function ei(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const l = Le;
    Le = void 0;
    try {
      t();
    } finally {
      Le = l;
    }
  }
}
let Fl = 0;
class Oo {
  constructor(t, l) {
    this.sub = t, this.dep = l, this.version = l.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Nn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Le || !Ct || Le === this.computed)
      return;
    let l = this.activeLink;
    if (l === void 0 || l.sub !== Le)
      l = this.activeLink = new Oo(Le, this), Le.deps ? (l.prevDep = Le.depsTail, Le.depsTail.nextDep = l, Le.depsTail = l) : Le.deps = Le.depsTail = l, os(l);
    else if (l.version === -1 && (l.version = this.version, l.nextDep)) {
      const n = l.nextDep;
      n.prevDep = l.prevDep, l.prevDep && (l.prevDep.nextDep = n), l.prevDep = Le.depsTail, l.nextDep = void 0, Le.depsTail.nextDep = l, Le.depsTail = l, Le.deps === l && (Le.deps = n);
    }
    return l;
  }
  trigger(t) {
    this.version++, Fl++, this.notify(t);
  }
  notify(t) {
    Pa();
    try {
      for (let l = this.subs; l; l = l.prevSub)
        l.sub.notify() && l.sub.dep.notify();
    } finally {
      Ea();
    }
  }
}
function os(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        os(n);
    }
    const l = e.dep.subs;
    l !== e && (e.prevSub = l, l && (l.nextSub = e)), e.dep.subs = e;
  }
}
const sa = /* @__PURE__ */ new WeakMap(), ol = Symbol(
  ""
), oa = Symbol(
  ""
), Bl = Symbol(
  ""
);
function lt(e, t, l) {
  if (Ct && Le) {
    let n = sa.get(e);
    n || sa.set(e, n = /* @__PURE__ */ new Map());
    let a = n.get(l);
    a || (n.set(l, a = new Nn()), a.map = n, a.key = l), a.track();
  }
}
function Rt(e, t, l, n, a, i) {
  const s = sa.get(e);
  if (!s) {
    Fl++;
    return;
  }
  const o = (r) => {
    r && r.trigger();
  };
  if (Pa(), t === "clear")
    s.forEach(o);
  else {
    const r = $e(e), u = r && Ia(l);
    if (r && l === "length") {
      const c = Number(n);
      s.forEach((h, p) => {
        (p === "length" || p === Bl || !$t(p) && p >= c) && o(h);
      });
    } else
      switch ((l !== void 0 || s.has(void 0)) && o(s.get(l)), u && o(s.get(Bl)), t) {
        case "add":
          r ? u && o(s.get("length")) : (o(s.get(ol)), gl(e) && o(s.get(oa)));
          break;
        case "delete":
          r || (o(s.get(ol)), gl(e) && o(s.get(oa)));
          break;
        case "set":
          gl(e) && o(s.get(ol));
          break;
      }
  }
  Ea();
}
function cl(e) {
  const t = Ue(e);
  return t === e ? t : (lt(t, "iterate", Bl), bt(e) ? t : t.map(Qe));
}
function jn(e) {
  return lt(e = Ue(e), "iterate", Bl), e;
}
const Uo = {
  __proto__: null,
  [Symbol.iterator]() {
    return Gn(this, Symbol.iterator, Qe);
  },
  concat(...e) {
    return cl(this).concat(
      ...e.map((t) => $e(t) ? cl(t) : t)
    );
  },
  entries() {
    return Gn(this, "entries", (e) => (e[1] = Qe(e[1]), e));
  },
  every(e, t) {
    return Ut(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Ut(this, "filter", e, t, (l) => l.map(Qe), arguments);
  },
  find(e, t) {
    return Ut(this, "find", e, t, Qe, arguments);
  },
  findIndex(e, t) {
    return Ut(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Ut(this, "findLast", e, t, Qe, arguments);
  },
  findLastIndex(e, t) {
    return Ut(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Ut(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Xn(this, "includes", e);
  },
  indexOf(...e) {
    return Xn(this, "indexOf", e);
  },
  join(e) {
    return cl(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Xn(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Ut(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Pl(this, "pop");
  },
  push(...e) {
    return Pl(this, "push", e);
  },
  reduce(e, ...t) {
    return ti(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return ti(this, "reduceRight", e, t);
  },
  shift() {
    return Pl(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Ut(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Pl(this, "splice", e);
  },
  toReversed() {
    return cl(this).toReversed();
  },
  toSorted(e) {
    return cl(this).toSorted(e);
  },
  toSpliced(...e) {
    return cl(this).toSpliced(...e);
  },
  unshift(...e) {
    return Pl(this, "unshift", e);
  },
  values() {
    return Gn(this, "values", Qe);
  }
};
function Gn(e, t, l) {
  const n = jn(e), a = n[t]();
  return n !== e && !bt(e) && (a._next = a.next, a.next = () => {
    const i = a._next();
    return i.done || (i.value = l(i.value)), i;
  }), a;
}
const Ao = Array.prototype;
function Ut(e, t, l, n, a, i) {
  const s = jn(e), o = s !== e && !bt(e), r = s[t];
  if (r !== Ao[t]) {
    const h = r.apply(e, i);
    return o ? Qe(h) : h;
  }
  let u = l;
  s !== e && (o ? u = function(h, p) {
    return l.call(this, Qe(h), p, e);
  } : l.length > 2 && (u = function(h, p) {
    return l.call(this, h, p, e);
  }));
  const c = r.call(s, u, n);
  return o && a ? a(c) : c;
}
function ti(e, t, l, n) {
  const a = jn(e);
  let i = l;
  return a !== e && (bt(e) ? l.length > 3 && (i = function(s, o, r) {
    return l.call(this, s, o, r, e);
  }) : i = function(s, o, r) {
    return l.call(this, s, Qe(o), r, e);
  }), a[t](i, ...n);
}
function Xn(e, t, l) {
  const n = Ue(e);
  lt(n, "iterate", Bl);
  const a = n[t](...l);
  return (a === -1 || a === !1) && Ra(l[0]) ? (l[0] = Ue(l[0]), n[t](...l)) : a;
}
function Pl(e, t, l = []) {
  qt(), Pa();
  const n = Ue(e)[t].apply(e, l);
  return Ea(), Dt(), n;
}
const Mo = /* @__PURE__ */ Sa("__proto__,__v_isRef,__isVue"), us = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter($t)
);
function Ro(e) {
  $t(e) || (e = String(e));
  const t = Ue(this);
  return lt(t, "has", e), t.hasOwnProperty(e);
}
class rs {
  constructor(t = !1, l = !1) {
    this._isReadonly = t, this._isShallow = l;
  }
  get(t, l, n) {
    if (l === "__v_skip") return t.__v_skip;
    const a = this._isReadonly, i = this._isShallow;
    if (l === "__v_isReactive")
      return !a;
    if (l === "__v_isReadonly")
      return a;
    if (l === "__v_isShallow")
      return i;
    if (l === "__v_raw")
      return n === (a ? i ? Ko : vs : i ? fs : cs).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const s = $e(t);
    if (!a) {
      let r;
      if (s && (r = Uo[l]))
        return r;
      if (l === "hasOwnProperty")
        return Ro;
    }
    const o = Reflect.get(
      t,
      l,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      et(t) ? t : n
    );
    if (($t(l) ? us.has(l) : Mo(l)) || (a || lt(t, "get", l), i))
      return o;
    if (et(o)) {
      const r = s && Ia(l) ? o : o.value;
      return a && qe(r) ? ra(r) : r;
    }
    return qe(o) ? a ? ra(o) : Aa(o) : o;
  }
}
class ds extends rs {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, l, n, a) {
    let i = t[l];
    if (!this._isShallow) {
      const r = _t(i);
      if (!bt(n) && !_t(n) && (i = Ue(i), n = Ue(n)), !$e(t) && et(i) && !et(n))
        return r || (i.value = n), !0;
    }
    const s = $e(t) && Ia(l) ? Number(l) < t.length : Ae(t, l), o = Reflect.set(
      t,
      l,
      n,
      et(t) ? t : a
    );
    return t === Ue(a) && (s ? ct(n, i) && Rt(t, "set", l, n) : Rt(t, "add", l, n)), o;
  }
  deleteProperty(t, l) {
    const n = Ae(t, l);
    t[l];
    const a = Reflect.deleteProperty(t, l);
    return a && n && Rt(t, "delete", l, void 0), a;
  }
  has(t, l) {
    const n = Reflect.has(t, l);
    return (!$t(l) || !us.has(l)) && lt(t, "has", l), n;
  }
  ownKeys(t) {
    return lt(
      t,
      "iterate",
      $e(t) ? "length" : ol
    ), Reflect.ownKeys(t);
  }
}
class No extends rs {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, l) {
    return !0;
  }
  deleteProperty(t, l) {
    return !0;
  }
}
const jo = /* @__PURE__ */ new ds(), qo = /* @__PURE__ */ new No(), Do = /* @__PURE__ */ new ds(!0);
const ua = (e) => e, en = (e) => Reflect.getPrototypeOf(e);
function Lo(e, t, l) {
  return function(...n) {
    const a = this.__v_raw, i = Ue(a), s = gl(i), o = e === "entries" || e === Symbol.iterator && s, r = e === "keys" && s, u = a[e](...n), c = l ? ua : t ? hn : Qe;
    return !t && lt(
      i,
      "iterate",
      r ? oa : ol
    ), {
      // iterator protocol
      next() {
        const { value: h, done: p } = u.next();
        return p ? { value: h, done: p } : {
          value: o ? [c(h[0]), c(h[1])] : c(h),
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
function tn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Fo(e, t) {
  const l = {
    get(a) {
      const i = this.__v_raw, s = Ue(i), o = Ue(a);
      e || (ct(a, o) && lt(s, "get", a), lt(s, "get", o));
      const { has: r } = en(s), u = t ? ua : e ? hn : Qe;
      if (r.call(s, a))
        return u(i.get(a));
      if (r.call(s, o))
        return u(i.get(o));
      i !== s && i.get(a);
    },
    get size() {
      const a = this.__v_raw;
      return !e && lt(Ue(a), "iterate", ol), a.size;
    },
    has(a) {
      const i = this.__v_raw, s = Ue(i), o = Ue(a);
      return e || (ct(a, o) && lt(s, "has", a), lt(s, "has", o)), a === o ? i.has(a) : i.has(a) || i.has(o);
    },
    forEach(a, i) {
      const s = this, o = s.__v_raw, r = Ue(o), u = t ? ua : e ? hn : Qe;
      return !e && lt(r, "iterate", ol), o.forEach((c, h) => a.call(i, u(c), u(h), s));
    }
  };
  return tt(
    l,
    e ? {
      add: tn("add"),
      set: tn("set"),
      delete: tn("delete"),
      clear: tn("clear")
    } : {
      add(a) {
        !t && !bt(a) && !_t(a) && (a = Ue(a));
        const i = Ue(this);
        return en(i).has.call(i, a) || (i.add(a), Rt(i, "add", a, a)), this;
      },
      set(a, i) {
        !t && !bt(i) && !_t(i) && (i = Ue(i));
        const s = Ue(this), { has: o, get: r } = en(s);
        let u = o.call(s, a);
        u || (a = Ue(a), u = o.call(s, a));
        const c = r.call(s, a);
        return s.set(a, i), u ? ct(i, c) && Rt(s, "set", a, i) : Rt(s, "add", a, i), this;
      },
      delete(a) {
        const i = Ue(this), { has: s, get: o } = en(i);
        let r = s.call(i, a);
        r || (a = Ue(a), r = s.call(i, a)), o && o.call(i, a);
        const u = i.delete(a);
        return r && Rt(i, "delete", a, void 0), u;
      },
      clear() {
        const a = Ue(this), i = a.size !== 0, s = a.clear();
        return i && Rt(
          a,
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
  ].forEach((a) => {
    l[a] = Lo(a, e, t);
  }), l;
}
function Ua(e, t) {
  const l = Fo(e, t);
  return (n, a, i) => a === "__v_isReactive" ? !e : a === "__v_isReadonly" ? e : a === "__v_raw" ? n : Reflect.get(
    Ae(l, a) && a in n ? l : n,
    a,
    i
  );
}
const Bo = {
  get: /* @__PURE__ */ Ua(!1, !1)
}, zo = {
  get: /* @__PURE__ */ Ua(!1, !0)
}, Ho = {
  get: /* @__PURE__ */ Ua(!0, !1)
};
const cs = /* @__PURE__ */ new WeakMap(), fs = /* @__PURE__ */ new WeakMap(), vs = /* @__PURE__ */ new WeakMap(), Ko = /* @__PURE__ */ new WeakMap();
function Wo(e) {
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
function Jo(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Wo(yo(e));
}
function Aa(e) {
  return _t(e) ? e : Ma(
    e,
    !1,
    jo,
    Bo,
    cs
  );
}
function Go(e) {
  return Ma(
    e,
    !1,
    Do,
    zo,
    fs
  );
}
function ra(e) {
  return Ma(
    e,
    !0,
    qo,
    Ho,
    vs
  );
}
function Ma(e, t, l, n, a) {
  if (!qe(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = Jo(e);
  if (i === 0)
    return e;
  const s = a.get(e);
  if (s)
    return s;
  const o = new Proxy(
    e,
    i === 2 ? n : l
  );
  return a.set(e, o), o;
}
function yl(e) {
  return _t(e) ? yl(e.__v_raw) : !!(e && e.__v_isReactive);
}
function _t(e) {
  return !!(e && e.__v_isReadonly);
}
function bt(e) {
  return !!(e && e.__v_isShallow);
}
function Ra(e) {
  return e ? !!e.__v_raw : !1;
}
function Ue(e) {
  const t = e && e.__v_raw;
  return t ? Ue(t) : e;
}
function Xo(e) {
  return !Ae(e, "__v_skip") && Object.isExtensible(e) && Yi(e, "__v_skip", !0), e;
}
const Qe = (e) => qe(e) ? Aa(e) : e, hn = (e) => qe(e) ? ra(e) : e;
function et(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function T(e) {
  return ms(e, !1);
}
function ml(e) {
  return ms(e, !0);
}
function ms(e, t) {
  return et(e) ? e : new Yo(e, t);
}
class Yo {
  constructor(t, l) {
    this.dep = new Nn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = l ? t : Ue(t), this._value = l ? t : Qe(t), this.__v_isShallow = l;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const l = this._rawValue, n = this.__v_isShallow || bt(t) || _t(t);
    t = n ? t : Ue(t), ct(t, l) && (this._rawValue = t, this._value = n ? t : Qe(t), this.dep.trigger());
  }
}
function ne(e) {
  return et(e) ? e.value : e;
}
const Zo = {
  get: (e, t, l) => t === "__v_raw" ? e : ne(Reflect.get(e, t, l)),
  set: (e, t, l, n) => {
    const a = e[t];
    return et(a) && !et(l) ? (a.value = l, !0) : Reflect.set(e, t, l, n);
  }
};
function hs(e) {
  return yl(e) ? e : new Proxy(e, Zo);
}
class Qo {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const l = this.dep = new Nn(), { get: n, set: a } = t(l.track.bind(l), l.trigger.bind(l));
    this._get = n, this._set = a;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function _o(e) {
  return new Qo(e);
}
class eu {
  constructor(t, l, n) {
    this.fn = t, this.setter = l, this._value = void 0, this.dep = new Nn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Fl - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !l, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Le !== this)
      return ls(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return is(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function tu(e, t, l = !1) {
  let n, a;
  return xe(e) ? n = e : (n = e.get, a = e.set), new eu(n, a, l);
}
const ln = {}, pn = /* @__PURE__ */ new WeakMap();
let nl;
function lu(e, t = !1, l = nl) {
  if (l) {
    let n = pn.get(l);
    n || pn.set(l, n = []), n.push(e);
  }
}
function nu(e, t, l = Oe) {
  const { immediate: n, deep: a, once: i, scheduler: s, augmentJob: o, call: r } = l, u = (S) => a ? S : bt(S) || a === !1 || a === 0 ? Nt(S, 1) : Nt(S);
  let c, h, p, g, y = !1, b = !1;
  if (et(e) ? (h = () => e.value, y = bt(e)) : yl(e) ? (h = () => u(e), y = !0) : $e(e) ? (b = !0, y = e.some((S) => yl(S) || bt(S)), h = () => e.map((S) => {
    if (et(S))
      return S.value;
    if (yl(S))
      return u(S);
    if (xe(S))
      return r ? r(S, 2) : S();
  })) : xe(e) ? t ? h = r ? () => r(e, 2) : e : h = () => {
    if (p) {
      qt();
      try {
        p();
      } finally {
        Dt();
      }
    }
    const S = nl;
    nl = c;
    try {
      return r ? r(e, 3, [g]) : e(g);
    } finally {
      nl = S;
    }
  } : h = It, t && a) {
    const S = h, j = a === !0 ? 1 / 0 : a;
    h = () => Nt(S(), j);
  }
  const C = Po(), k = () => {
    c.stop(), C && C.active && Va(C.effects, c);
  };
  if (i && t) {
    const S = t;
    t = (...j) => {
      S(...j), k();
    };
  }
  let P = b ? new Array(e.length).fill(ln) : ln;
  const R = (S) => {
    if (!(!(c.flags & 1) || !c.dirty && !S))
      if (t) {
        const j = c.run();
        if (a || y || (b ? j.some((F, H) => ct(F, P[H])) : ct(j, P))) {
          p && p();
          const F = nl;
          nl = c;
          try {
            const H = [
              j,
              // pass undefined as the old value when it's changed for the first time
              P === ln ? void 0 : b && P[0] === ln ? [] : P,
              g
            ];
            P = j, r ? r(t, 3, H) : (
              // @ts-expect-error
              t(...H)
            );
          } finally {
            nl = F;
          }
        }
      } else
        c.run();
  };
  return o && o(R), c = new es(h), c.scheduler = s ? () => s(R, !1) : R, g = (S) => lu(S, !1, c), p = c.onStop = () => {
    const S = pn.get(c);
    if (S) {
      if (r)
        r(S, 4);
      else
        for (const j of S) j();
      pn.delete(c);
    }
  }, t ? n ? R(!0) : P = c.run() : s ? s(R.bind(null, !0), !0) : c.run(), k.pause = c.pause.bind(c), k.resume = c.resume.bind(c), k.stop = k, k;
}
function Nt(e, t = 1 / 0, l) {
  if (t <= 0 || !qe(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, et(e))
    Nt(e.value, t, l);
  else if ($e(e))
    for (let n = 0; n < e.length; n++)
      Nt(e[n], t, l);
  else if (xl(e) || gl(e))
    e.forEach((n) => {
      Nt(n, t, l);
    });
  else if (Xi(e)) {
    for (const n in e)
      Nt(e[n], t, l);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && Nt(e[n], t, l);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Yl(e, t, l, n) {
  try {
    return n ? e(...n) : e();
  } catch (a) {
    qn(a, t, l);
  }
}
function Pt(e, t, l, n) {
  if (xe(e)) {
    const a = Yl(e, t, l, n);
    return a && Ji(a) && a.catch((i) => {
      qn(i, t, l);
    }), a;
  }
  if ($e(e)) {
    const a = [];
    for (let i = 0; i < e.length; i++)
      a.push(Pt(e[i], t, l, n));
    return a;
  }
}
function qn(e, t, l, n = !0) {
  const a = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: s } = t && t.appContext.config || Oe;
  if (t) {
    let o = t.parent;
    const r = t.proxy, u = `https://vuejs.org/error-reference/#runtime-${l}`;
    for (; o; ) {
      const c = o.ec;
      if (c) {
        for (let h = 0; h < c.length; h++)
          if (c[h](e, r, u) === !1)
            return;
      }
      o = o.parent;
    }
    if (i) {
      qt(), Yl(i, null, 10, [
        e,
        r,
        u
      ]), Dt();
      return;
    }
  }
  au(e, l, a, n, s);
}
function au(e, t, l, n = !0, a = !1) {
  if (a)
    throw e;
  console.error(e);
}
const ot = [];
let xt = -1;
const bl = [];
let Wt = null, vl = 0;
const ps = /* @__PURE__ */ Promise.resolve();
let gn = null;
function Vl(e) {
  const t = gn || ps;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function iu(e) {
  let t = xt + 1, l = ot.length;
  for (; t < l; ) {
    const n = t + l >>> 1, a = ot[n], i = zl(a);
    i < e || i === e && a.flags & 2 ? t = n + 1 : l = n;
  }
  return t;
}
function Na(e) {
  if (!(e.flags & 1)) {
    const t = zl(e), l = ot[ot.length - 1];
    !l || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= zl(l) ? ot.push(e) : ot.splice(iu(t), 0, e), e.flags |= 1, gs();
  }
}
function gs() {
  gn || (gn = ps.then(bs));
}
function su(e) {
  $e(e) ? bl.push(...e) : Wt && e.id === -1 ? Wt.splice(vl + 1, 0, e) : e.flags & 1 || (bl.push(e), e.flags |= 1), gs();
}
function li(e, t, l = xt + 1) {
  for (; l < ot.length; l++) {
    const n = ot[l];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      ot.splice(l, 1), l--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function ys(e) {
  if (bl.length) {
    const t = [...new Set(bl)].sort(
      (l, n) => zl(l) - zl(n)
    );
    if (bl.length = 0, Wt) {
      Wt.push(...t);
      return;
    }
    for (Wt = t, vl = 0; vl < Wt.length; vl++) {
      const l = Wt[vl];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    Wt = null, vl = 0;
  }
}
const zl = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function bs(e) {
  try {
    for (xt = 0; xt < ot.length; xt++) {
      const t = ot[xt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Yl(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; xt < ot.length; xt++) {
      const t = ot[xt];
      t && (t.flags &= -2);
    }
    xt = -1, ot.length = 0, ys(), gn = null, (ot.length || bl.length) && bs();
  }
}
let _e = null, ks = null;
function yn(e) {
  const t = _e;
  return _e = e, ks = e && e.type.__scopeId || null, t;
}
function re(e, t = _e, l) {
  if (!t || e._n)
    return e;
  const n = (...a) => {
    n._d && Cn(-1);
    const i = yn(t);
    let s;
    try {
      s = e(...a);
    } finally {
      yn(i), n._d && Cn(1);
    }
    return s;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function ye(e, t) {
  if (_e === null)
    return e;
  const l = Bn(_e), n = e.dirs || (e.dirs = []);
  for (let a = 0; a < t.length; a++) {
    let [i, s, o, r = Oe] = t[a];
    i && (xe(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && Nt(s), n.push({
      dir: i,
      instance: l,
      value: s,
      oldValue: void 0,
      arg: o,
      modifiers: r
    }));
  }
  return e;
}
function tl(e, t, l, n) {
  const a = e.dirs, i = t && t.dirs;
  for (let s = 0; s < a.length; s++) {
    const o = a[s];
    i && (o.oldValue = i[s].value);
    let r = o.dir[n];
    r && (qt(), Pt(r, l, 8, [
      e.el,
      o,
      e,
      t
    ]), Dt());
  }
}
const ws = Symbol("_vte"), ou = (e) => e.__isTeleport, Nl = (e) => e && (e.disabled || e.disabled === ""), ni = (e) => e && (e.defer || e.defer === ""), ai = (e) => typeof SVGElement < "u" && e instanceof SVGElement, ii = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, da = (e, t) => {
  const l = e && e.to;
  return Je(l) ? t ? t(l) : null : l;
}, Cs = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, l, n, a, i, s, o, r, u) {
    const {
      mc: c,
      pc: h,
      pbc: p,
      o: { insert: g, querySelector: y, createText: b, createComment: C }
    } = u, k = Nl(t.props);
    let { shapeFlag: P, children: R, dynamicChildren: S } = t;
    if (e == null) {
      const j = t.el = b(""), F = t.anchor = b("");
      g(j, l, n), g(F, l, n);
      const H = (_, le) => {
        P & 16 && c(
          R,
          _,
          le,
          a,
          i,
          s,
          o,
          r
        );
      }, X = () => {
        const _ = t.target = da(t.props, y), le = $s(_, t, b, g);
        _ && (s !== "svg" && ai(_) ? s = "svg" : s !== "mathml" && ii(_) && (s = "mathml"), a && a.isCE && (a.ce._teleportTargets || (a.ce._teleportTargets = /* @__PURE__ */ new Set())).add(_), k || (H(_, le), rn(t, !1)));
      };
      k && (H(l, F), rn(t, !0)), ni(t.props) ? (t.el.__isMounted = !1, it(() => {
        X(), delete t.el.__isMounted;
      }, i)) : X();
    } else {
      if (ni(t.props) && e.el.__isMounted === !1) {
        it(() => {
          Cs.process(
            e,
            t,
            l,
            n,
            a,
            i,
            s,
            o,
            r,
            u
          );
        }, i);
        return;
      }
      t.el = e.el, t.targetStart = e.targetStart;
      const j = t.anchor = e.anchor, F = t.target = e.target, H = t.targetAnchor = e.targetAnchor, X = Nl(e.props), _ = X ? l : F, le = X ? j : H;
      if (s === "svg" || ai(F) ? s = "svg" : (s === "mathml" || ii(F)) && (s = "mathml"), S ? (p(
        e.dynamicChildren,
        S,
        _,
        a,
        i,
        s,
        o
      ), Fa(e, t, !0)) : r || h(
        e,
        t,
        _,
        le,
        a,
        i,
        s,
        o,
        !1
      ), k)
        X ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : nn(
          t,
          l,
          j,
          u,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const me = t.target = da(
          t.props,
          y
        );
        me && nn(
          t,
          me,
          null,
          u,
          0
        );
      } else X && nn(
        t,
        F,
        H,
        u,
        1
      );
      rn(t, k);
    }
  },
  remove(e, t, l, { um: n, o: { remove: a } }, i) {
    const {
      shapeFlag: s,
      children: o,
      anchor: r,
      targetStart: u,
      targetAnchor: c,
      target: h,
      props: p
    } = e;
    if (h && (a(u), a(c)), i && a(r), s & 16) {
      const g = i || !Nl(p);
      for (let y = 0; y < o.length; y++) {
        const b = o[y];
        n(
          b,
          t,
          l,
          g,
          !!b.dynamicChildren
        );
      }
    }
  },
  move: nn,
  hydrate: uu
};
function nn(e, t, l, { o: { insert: n }, m: a }, i = 2) {
  i === 0 && n(e.targetAnchor, t, l);
  const { el: s, anchor: o, shapeFlag: r, children: u, props: c } = e, h = i === 2;
  if (h && n(s, t, l), (!h || Nl(c)) && r & 16)
    for (let p = 0; p < u.length; p++)
      a(
        u[p],
        t,
        l,
        2
      );
  h && n(o, t, l);
}
function uu(e, t, l, n, a, i, {
  o: { nextSibling: s, parentNode: o, querySelector: r, insert: u, createText: c }
}, h) {
  function p(b, C, k, P) {
    C.anchor = h(
      s(b),
      C,
      o(b),
      l,
      n,
      a,
      i
    ), C.targetStart = k, C.targetAnchor = P;
  }
  const g = t.target = da(
    t.props,
    r
  ), y = Nl(t.props);
  if (g) {
    const b = g._lpa || g.firstChild;
    if (t.shapeFlag & 16)
      if (y)
        p(
          e,
          t,
          b,
          b && s(b)
        );
      else {
        t.anchor = s(e);
        let C = b;
        for (; C; ) {
          if (C && C.nodeType === 8) {
            if (C.data === "teleport start anchor")
              t.targetStart = C;
            else if (C.data === "teleport anchor") {
              t.targetAnchor = C, g._lpa = t.targetAnchor && s(t.targetAnchor);
              break;
            }
          }
          C = s(C);
        }
        t.targetAnchor || $s(g, t, c, u), h(
          b && s(b),
          t,
          g,
          l,
          n,
          a,
          i
        );
      }
    rn(t, y);
  } else y && t.shapeFlag & 16 && p(e, t, e, s(e));
  return t.anchor && s(t.anchor);
}
const ru = Cs;
function rn(e, t) {
  const l = e.ctx;
  if (l && l.ut) {
    let n, a;
    for (t ? (n = e.el, a = e.anchor) : (n = e.targetStart, a = e.targetAnchor); n && n !== a; )
      n.nodeType === 1 && n.setAttribute("data-v-owner", l.uid), n = n.nextSibling;
    l.ut();
  }
}
function $s(e, t, l, n) {
  const a = t.targetStart = l(""), i = t.targetAnchor = l("");
  return a[ws] = i, e && (n(a, e), n(i, e)), i;
}
const du = Symbol("_leaveCb");
function ja(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, ja(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Il(e, t) {
  return xe(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    tt({ name: e.name }, t, { setup: e })
  ) : e;
}
function Zl() {
  const e = Ha();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Ss(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const bn = /* @__PURE__ */ new WeakMap();
function jl(e, t, l, n, a = !1) {
  if ($e(e)) {
    e.forEach(
      (y, b) => jl(
        y,
        t && ($e(t) ? t[b] : t),
        l,
        n,
        a
      )
    );
    return;
  }
  if (kl(n) && !a) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && jl(e, t, l, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? Bn(n.component) : n.el, s = a ? null : i, { i: o, r } = e, u = t && t.r, c = o.refs === Oe ? o.refs = {} : o.refs, h = o.setupState, p = Ue(h), g = h === Oe ? Wi : (y) => Ae(p, y);
  if (u != null && u !== r) {
    if (si(t), Je(u))
      c[u] = null, g(u) && (h[u] = null);
    else if (et(u)) {
      u.value = null;
      const y = t;
      y.k && (c[y.k] = null);
    }
  }
  if (xe(r))
    Yl(r, o, 12, [s, c]);
  else {
    const y = Je(r), b = et(r);
    if (y || b) {
      const C = () => {
        if (e.f) {
          const k = y ? g(r) ? h[r] : c[r] : r.value;
          if (a)
            $e(k) && Va(k, i);
          else if ($e(k))
            k.includes(i) || k.push(i);
          else if (y)
            c[r] = [i], g(r) && (h[r] = c[r]);
          else {
            const P = [i];
            r.value = P, e.k && (c[e.k] = P);
          }
        } else y ? (c[r] = s, g(r) && (h[r] = s)) : b && (r.value = s, e.k && (c[e.k] = s));
      };
      if (s) {
        const k = () => {
          C(), bn.delete(e);
        };
        k.id = -1, bn.set(e, k), it(k, l);
      } else
        si(e), C();
    }
  }
}
function si(e) {
  const t = bn.get(e);
  t && (t.flags |= 8, bn.delete(e));
}
Rn().requestIdleCallback;
Rn().cancelIdleCallback;
const kl = (e) => !!e.type.__asyncLoader, xs = (e) => e.type.__isKeepAlive;
function cu(e, t) {
  Vs(e, "a", t);
}
function fu(e, t) {
  Vs(e, "da", t);
}
function Vs(e, t, l = nt) {
  const n = e.__wdc || (e.__wdc = () => {
    let a = l;
    for (; a; ) {
      if (a.isDeactivated)
        return;
      a = a.parent;
    }
    return e();
  });
  if (Dn(t, n, l), l) {
    let a = l.parent;
    for (; a && a.parent; )
      xs(a.parent.vnode) && vu(n, t, l, a), a = a.parent;
  }
}
function vu(e, t, l, n) {
  const a = Dn(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  Kt(() => {
    Va(n[t], a);
  }, l);
}
function Dn(e, t, l = nt, n = !1) {
  if (l) {
    const a = l[e] || (l[e] = []), i = t.__weh || (t.__weh = (...s) => {
      qt();
      const o = Ql(l), r = Pt(t, l, e, s);
      return o(), Dt(), r;
    });
    return n ? a.unshift(i) : a.push(i), i;
  }
}
const Ht = (e) => (t, l = nt) => {
  (!Wl || e === "sp") && Dn(e, (...n) => t(...n), l);
}, mu = Ht("bm"), pt = Ht("m"), hu = Ht(
  "bu"
), Is = Ht("u"), qa = Ht(
  "bum"
), Kt = Ht("um"), pu = Ht(
  "sp"
), gu = Ht("rtg"), yu = Ht("rtc");
function bu(e, t = nt) {
  Dn("ec", e, t);
}
const Ts = "components";
function Ps(e, t) {
  return Us(Ts, e, !0, t) || e;
}
const Es = Symbol.for("v-ndc");
function Os(e) {
  return Je(e) ? Us(Ts, e, !1) || e : e || Es;
}
function Us(e, t, l = !0, n = !1) {
  const a = _e || nt;
  if (a) {
    const i = a.type;
    {
      const o = or(
        i,
        !1
      );
      if (o && (o === t || o === ht(t) || o === Mn(ht(t))))
        return i;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      oi(a[e] || i[e], t) || // global registration
      oi(a.appContext[e], t)
    );
    return !s && n ? i : s;
  }
}
function oi(e, t) {
  return e && (e[t] || e[ht(t)] || e[Mn(ht(t))]);
}
function de(e, t, l, n) {
  let a;
  const i = l, s = $e(e);
  if (s || Je(e)) {
    const o = s && yl(e);
    let r = !1, u = !1;
    o && (r = !bt(e), u = _t(e), e = jn(e)), a = new Array(e.length);
    for (let c = 0, h = e.length; c < h; c++)
      a[c] = t(
        r ? u ? hn(Qe(e[c])) : Qe(e[c]) : e[c],
        c,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    a = new Array(e);
    for (let o = 0; o < e; o++)
      a[o] = t(o + 1, o, void 0, i);
  } else if (qe(e))
    if (e[Symbol.iterator])
      a = Array.from(
        e,
        (o, r) => t(o, r, void 0, i)
      );
    else {
      const o = Object.keys(e);
      a = new Array(o.length);
      for (let r = 0, u = o.length; r < u; r++) {
        const c = o[r];
        a[r] = t(e[c], c, r, i);
      }
    }
  else
    a = [];
  return a;
}
function st(e, t, l = {}, n, a) {
  if (_e.ce || _e.parent && kl(_e.parent) && _e.parent.ce) {
    const u = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), d(), ve(
      B,
      null,
      [N("slot", l, n && n())],
      u ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), d();
  const s = i && As(i(l)), o = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  s && s.key, r = ve(
    B,
    {
      key: (o && !$t(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!s && n ? "_fb" : "")
    },
    s || (n ? n() : []),
    s && e._ === 1 ? 64 : -2
  );
  return r.scopeId && (r.slotScopeIds = [r.scopeId + "-s"]), i && i._c && (i._d = !0), r;
}
function As(e) {
  return e.some((t) => Kl(t) ? !(t.type === Lt || t.type === B && !As(t.children)) : !0) ? e : null;
}
const ca = (e) => e ? Qs(e) ? Bn(e) : ca(e.parent) : null, ql = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ tt(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => ca(e.parent),
    $root: (e) => ca(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Rs(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Na(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Vl.bind(e.proxy)),
    $watch: (e) => Bu.bind(e)
  })
), Yn = (e, t) => e !== Oe && !e.__isScriptSetup && Ae(e, t), ku = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: l, setupState: n, data: a, props: i, accessCache: s, type: o, appContext: r } = e;
    let u;
    if (t[0] !== "$") {
      const g = s[t];
      if (g !== void 0)
        switch (g) {
          case 1:
            return n[t];
          case 2:
            return a[t];
          case 4:
            return l[t];
          case 3:
            return i[t];
        }
      else {
        if (Yn(n, t))
          return s[t] = 1, n[t];
        if (a !== Oe && Ae(a, t))
          return s[t] = 2, a[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (u = e.propsOptions[0]) && Ae(u, t)
        )
          return s[t] = 3, i[t];
        if (l !== Oe && Ae(l, t))
          return s[t] = 4, l[t];
        fa && (s[t] = 0);
      }
    }
    const c = ql[t];
    let h, p;
    if (c)
      return t === "$attrs" && lt(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (h = o.__cssModules) && (h = h[t])
    )
      return h;
    if (l !== Oe && Ae(l, t))
      return s[t] = 4, l[t];
    if (
      // global properties
      p = r.config.globalProperties, Ae(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, l) {
    const { data: n, setupState: a, ctx: i } = e;
    return Yn(a, t) ? (a[t] = l, !0) : n !== Oe && Ae(n, t) ? (n[t] = l, !0) : Ae(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: n, appContext: a, propsOptions: i, type: s }
  }, o) {
    let r, u;
    return !!(l[o] || e !== Oe && o[0] !== "$" && Ae(e, o) || Yn(t, o) || (r = i[0]) && Ae(r, o) || Ae(n, o) || Ae(ql, o) || Ae(a.config.globalProperties, o) || (u = s.__cssModules) && u[o]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : Ae(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function kn(e) {
  return $e(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function Ze(e, t) {
  return !e || !t ? e || t : $e(e) && $e(t) ? e.concat(t) : tt({}, kn(e), kn(t));
}
let fa = !0;
function wu(e) {
  const t = Rs(e), l = e.proxy, n = e.ctx;
  fa = !1, t.beforeCreate && ui(t.beforeCreate, e, "bc");
  const {
    // state
    data: a,
    computed: i,
    methods: s,
    watch: o,
    provide: r,
    inject: u,
    // lifecycle
    created: c,
    beforeMount: h,
    mounted: p,
    beforeUpdate: g,
    updated: y,
    activated: b,
    deactivated: C,
    beforeDestroy: k,
    beforeUnmount: P,
    destroyed: R,
    unmounted: S,
    render: j,
    renderTracked: F,
    renderTriggered: H,
    errorCaptured: X,
    serverPrefetch: _,
    // public API
    expose: le,
    inheritAttrs: me,
    // assets
    components: J,
    directives: G,
    filters: Z
  } = t;
  if (u && Cu(u, n, null), s)
    for (const ge in s) {
      const w = s[ge];
      xe(w) && (n[ge] = w.bind(l));
    }
  if (a) {
    const ge = a.call(l, l);
    qe(ge) && (e.data = Aa(ge));
  }
  if (fa = !0, i)
    for (const ge in i) {
      const w = i[ge], I = xe(w) ? w.bind(l, l) : xe(w.get) ? w.get.bind(l, l) : It, V = !xe(w) && xe(w.set) ? w.set.bind(l) : It, oe = ce({
        get: I,
        set: V
      });
      Object.defineProperty(n, ge, {
        enumerable: !0,
        configurable: !0,
        get: () => oe.value,
        set: (Se) => oe.value = Se
      });
    }
  if (o)
    for (const ge in o)
      Ms(o[ge], n, l, ge);
  if (r) {
    const ge = xe(r) ? r.call(l) : r;
    Reflect.ownKeys(ge).forEach((w) => {
      Tu(w, ge[w]);
    });
  }
  c && ui(c, e, "c");
  function z(ge, w) {
    $e(w) ? w.forEach((I) => ge(I.bind(l))) : w && ge(w.bind(l));
  }
  if (z(mu, h), z(pt, p), z(hu, g), z(Is, y), z(cu, b), z(fu, C), z(bu, X), z(yu, F), z(gu, H), z(qa, P), z(Kt, S), z(pu, _), $e(le))
    if (le.length) {
      const ge = e.exposed || (e.exposed = {});
      le.forEach((w) => {
        Object.defineProperty(ge, w, {
          get: () => l[w],
          set: (I) => l[w] = I,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  j && e.render === It && (e.render = j), me != null && (e.inheritAttrs = me), J && (e.components = J), G && (e.directives = G), _ && Ss(e);
}
function Cu(e, t, l = It) {
  $e(e) && (e = va(e));
  for (const n in e) {
    const a = e[n];
    let i;
    qe(a) ? "default" in a ? i = dn(
      a.from || n,
      a.default,
      !0
    ) : i = dn(a.from || n) : i = dn(a), et(i) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (s) => i.value = s
    }) : t[n] = i;
  }
}
function ui(e, t, l) {
  Pt(
    $e(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function Ms(e, t, l, n) {
  let a = n.includes(".") ? Ws(l, n) : () => l[n];
  if (Je(e)) {
    const i = t[e];
    xe(i) && Ne(a, i);
  } else if (xe(e))
    Ne(a, e.bind(l));
  else if (qe(e))
    if ($e(e))
      e.forEach((i) => Ms(i, t, l, n));
    else {
      const i = xe(e.handler) ? e.handler.bind(l) : t[e.handler];
      xe(i) && Ne(a, i, e);
    }
}
function Rs(e) {
  const t = e.type, { mixins: l, extends: n } = t, {
    mixins: a,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, o = i.get(t);
  let r;
  return o ? r = o : !a.length && !l && !n ? r = t : (r = {}, a.length && a.forEach(
    (u) => wn(r, u, s, !0)
  ), wn(r, t, s)), qe(t) && i.set(t, r), r;
}
function wn(e, t, l, n = !1) {
  const { mixins: a, extends: i } = t;
  i && wn(e, i, l, !0), a && a.forEach(
    (s) => wn(e, s, l, !0)
  );
  for (const s in t)
    if (!(n && s === "expose")) {
      const o = $u[s] || l && l[s];
      e[s] = o ? o(e[s], t[s]) : t[s];
    }
  return e;
}
const $u = {
  data: ri,
  props: di,
  emits: di,
  // objects
  methods: Ul,
  computed: Ul,
  // lifecycle
  beforeCreate: at,
  created: at,
  beforeMount: at,
  mounted: at,
  beforeUpdate: at,
  updated: at,
  beforeDestroy: at,
  beforeUnmount: at,
  destroyed: at,
  unmounted: at,
  activated: at,
  deactivated: at,
  errorCaptured: at,
  serverPrefetch: at,
  // assets
  components: Ul,
  directives: Ul,
  // watch
  watch: xu,
  // provide / inject
  provide: ri,
  inject: Su
};
function ri(e, t) {
  return t ? e ? function() {
    return tt(
      xe(e) ? e.call(this, this) : e,
      xe(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Su(e, t) {
  return Ul(va(e), va(t));
}
function va(e) {
  if ($e(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++)
      t[e[l]] = e[l];
    return t;
  }
  return e;
}
function at(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Ul(e, t) {
  return e ? tt(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function di(e, t) {
  return e ? $e(e) && $e(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : tt(
    /* @__PURE__ */ Object.create(null),
    kn(e),
    kn(t ?? {})
  ) : t;
}
function xu(e, t) {
  if (!e) return t;
  if (!t) return e;
  const l = tt(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    l[n] = at(e[n], t[n]);
  return l;
}
function Ns() {
  return {
    app: null,
    config: {
      isNativeTag: Wi,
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
let Vu = 0;
function Iu(e, t) {
  return function(n, a = null) {
    xe(n) || (n = tt({}, n)), a != null && !qe(a) && (a = null);
    const i = Ns(), s = /* @__PURE__ */ new WeakSet(), o = [];
    let r = !1;
    const u = i.app = {
      _uid: Vu++,
      _component: n,
      _props: a,
      _container: null,
      _context: i,
      _instance: null,
      version: rr,
      get config() {
        return i.config;
      },
      set config(c) {
      },
      use(c, ...h) {
        return s.has(c) || (c && xe(c.install) ? (s.add(c), c.install(u, ...h)) : xe(c) && (s.add(c), c(u, ...h))), u;
      },
      mixin(c) {
        return i.mixins.includes(c) || i.mixins.push(c), u;
      },
      component(c, h) {
        return h ? (i.components[c] = h, u) : i.components[c];
      },
      directive(c, h) {
        return h ? (i.directives[c] = h, u) : i.directives[c];
      },
      mount(c, h, p) {
        if (!r) {
          const g = u._ceVNode || N(n, a);
          return g.appContext = i, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(g, c, p), r = !0, u._container = c, c.__vue_app__ = u, Bn(g.component);
        }
      },
      onUnmount(c) {
        o.push(c);
      },
      unmount() {
        r && (Pt(
          o,
          u._instance,
          16
        ), e(null, u._container), delete u._container.__vue_app__);
      },
      provide(c, h) {
        return i.provides[c] = h, u;
      },
      runWithContext(c) {
        const h = wl;
        wl = u;
        try {
          return c();
        } finally {
          wl = h;
        }
      }
    };
    return u;
  };
}
let wl = null;
function Tu(e, t) {
  if (nt) {
    let l = nt.provides;
    const n = nt.parent && nt.parent.provides;
    n === l && (l = nt.provides = Object.create(n)), l[e] = t;
  }
}
function dn(e, t, l = !1) {
  const n = Ha();
  if (n || wl) {
    let a = wl ? wl._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (a && e in a)
      return a[e];
    if (arguments.length > 1)
      return l && xe(t) ? t.call(n && n.proxy) : t;
  }
}
const js = {}, qs = () => Object.create(js), Ds = (e) => Object.getPrototypeOf(e) === js;
function Pu(e, t, l, n = !1) {
  const a = {}, i = qs();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Ls(e, t, a, i);
  for (const s in e.propsOptions[0])
    s in a || (a[s] = void 0);
  l ? e.props = n ? a : Go(a) : e.type.props ? e.props = a : e.props = i, e.attrs = i;
}
function Eu(e, t, l, n) {
  const {
    props: a,
    attrs: i,
    vnode: { patchFlag: s }
  } = e, o = Ue(a), [r] = e.propsOptions;
  let u = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || s > 0) && !(s & 16)
  ) {
    if (s & 8) {
      const c = e.vnode.dynamicProps;
      for (let h = 0; h < c.length; h++) {
        let p = c[h];
        if (Ln(e.emitsOptions, p))
          continue;
        const g = t[p];
        if (r)
          if (Ae(i, p))
            g !== i[p] && (i[p] = g, u = !0);
          else {
            const y = ht(p);
            a[y] = ma(
              r,
              o,
              y,
              g,
              e,
              !1
            );
          }
        else
          g !== i[p] && (i[p] = g, u = !0);
      }
    }
  } else {
    Ls(e, t, a, i) && (u = !0);
    let c;
    for (const h in o)
      (!t || // for camelCase
      !Ae(t, h) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((c = zt(h)) === h || !Ae(t, c))) && (r ? l && // for camelCase
      (l[h] !== void 0 || // for kebab-case
      l[c] !== void 0) && (a[h] = ma(
        r,
        o,
        h,
        void 0,
        e,
        !0
      )) : delete a[h]);
    if (i !== o)
      for (const h in i)
        (!t || !Ae(t, h)) && (delete i[h], u = !0);
  }
  u && Rt(e.attrs, "set", "");
}
function Ls(e, t, l, n) {
  const [a, i] = e.propsOptions;
  let s = !1, o;
  if (t)
    for (let r in t) {
      if (Al(r))
        continue;
      const u = t[r];
      let c;
      a && Ae(a, c = ht(r)) ? !i || !i.includes(c) ? l[c] = u : (o || (o = {}))[c] = u : Ln(e.emitsOptions, r) || (!(r in n) || u !== n[r]) && (n[r] = u, s = !0);
    }
  if (i) {
    const r = Ue(l), u = o || Oe;
    for (let c = 0; c < i.length; c++) {
      const h = i[c];
      l[h] = ma(
        a,
        r,
        h,
        u[h],
        e,
        !Ae(u, h)
      );
    }
  }
  return s;
}
function ma(e, t, l, n, a, i) {
  const s = e[l];
  if (s != null) {
    const o = Ae(s, "default");
    if (o && n === void 0) {
      const r = s.default;
      if (s.type !== Function && !s.skipFactory && xe(r)) {
        const { propsDefaults: u } = a;
        if (l in u)
          n = u[l];
        else {
          const c = Ql(a);
          n = u[l] = r.call(
            null,
            t
          ), c();
        }
      } else
        n = r;
      a.ce && a.ce._setProp(l, n);
    }
    s[
      0
      /* shouldCast */
    ] && (i && !o ? n = !1 : s[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === zt(l)) && (n = !0));
  }
  return n;
}
const Ou = /* @__PURE__ */ new WeakMap();
function Fs(e, t, l = !1) {
  const n = l ? Ou : t.propsCache, a = n.get(e);
  if (a)
    return a;
  const i = e.props, s = {}, o = [];
  let r = !1;
  if (!xe(e)) {
    const c = (h) => {
      r = !0;
      const [p, g] = Fs(h, t, !0);
      tt(s, p), g && o.push(...g);
    };
    !l && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  if (!i && !r)
    return qe(e) && n.set(e, pl), pl;
  if ($e(i))
    for (let c = 0; c < i.length; c++) {
      const h = ht(i[c]);
      ci(h) && (s[h] = Oe);
    }
  else if (i)
    for (const c in i) {
      const h = ht(c);
      if (ci(h)) {
        const p = i[c], g = s[h] = $e(p) || xe(p) ? { type: p } : tt({}, p), y = g.type;
        let b = !1, C = !0;
        if ($e(y))
          for (let k = 0; k < y.length; ++k) {
            const P = y[k], R = xe(P) && P.name;
            if (R === "Boolean") {
              b = !0;
              break;
            } else R === "String" && (C = !1);
          }
        else
          b = xe(y) && y.name === "Boolean";
        g[
          0
          /* shouldCast */
        ] = b, g[
          1
          /* shouldCastTrue */
        ] = C, (b || Ae(g, "default")) && o.push(h);
      }
    }
  const u = [s, o];
  return qe(e) && n.set(e, u), u;
}
function ci(e) {
  return e[0] !== "$" && !Al(e);
}
const Da = (e) => e === "_" || e === "_ctx" || e === "$stable", La = (e) => $e(e) ? e.map(Vt) : [Vt(e)], Uu = (e, t, l) => {
  if (t._n)
    return t;
  const n = re((...a) => La(t(...a)), l);
  return n._c = !1, n;
}, Bs = (e, t, l) => {
  const n = e._ctx;
  for (const a in e) {
    if (Da(a)) continue;
    const i = e[a];
    if (xe(i))
      t[a] = Uu(a, i, n);
    else if (i != null) {
      const s = La(i);
      t[a] = () => s;
    }
  }
}, zs = (e, t) => {
  const l = La(t);
  e.slots.default = () => l;
}, Hs = (e, t, l) => {
  for (const n in t)
    (l || !Da(n)) && (e[n] = t[n]);
}, Au = (e, t, l) => {
  const n = e.slots = qs();
  if (e.vnode.shapeFlag & 32) {
    const a = t._;
    a ? (Hs(n, t, l), l && Yi(n, "_", a, !0)) : Bs(t, n);
  } else t && zs(e, t);
}, Mu = (e, t, l) => {
  const { vnode: n, slots: a } = e;
  let i = !0, s = Oe;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? l && o === 1 ? i = !1 : Hs(a, t, l) : (i = !t.$stable, Bs(t, a)), s = t;
  } else t && (zs(e, t), s = { default: 1 });
  if (i)
    for (const o in a)
      !Da(o) && s[o] == null && delete a[o];
}, it = Xu;
function Ru(e) {
  return Nu(e);
}
function Nu(e, t) {
  const l = Rn();
  l.__VUE__ = !0;
  const {
    insert: n,
    remove: a,
    patchProp: i,
    createElement: s,
    createText: o,
    createComment: r,
    setText: u,
    setElementText: c,
    parentNode: h,
    nextSibling: p,
    setScopeId: g = It,
    insertStaticContent: y
  } = e, b = ($, E, q, x = null, O = null, A = null, Y = void 0, L = null, ie = !!E.dynamicChildren) => {
    if ($ === E)
      return;
    $ && !El($, E) && (x = Me($), Se($, O, A, !0), $ = null), E.patchFlag === -2 && (ie = !1, E.dynamicChildren = null);
    const { type: te, ref: he, shapeFlag: ue } = E;
    switch (te) {
      case Fn:
        C($, E, q, x);
        break;
      case Lt:
        k($, E, q, x);
        break;
      case cn:
        $ == null && P(E, q, x, Y);
        break;
      case B:
        J(
          $,
          E,
          q,
          x,
          O,
          A,
          Y,
          L,
          ie
        );
        break;
      default:
        ue & 1 ? j(
          $,
          E,
          q,
          x,
          O,
          A,
          Y,
          L,
          ie
        ) : ue & 6 ? G(
          $,
          E,
          q,
          x,
          O,
          A,
          Y,
          L,
          ie
        ) : (ue & 64 || ue & 128) && te.process(
          $,
          E,
          q,
          x,
          O,
          A,
          Y,
          L,
          ie,
          We
        );
    }
    he != null && O ? jl(he, $ && $.ref, A, E || $, !E) : he == null && $ && $.ref != null && jl($.ref, null, A, $, !0);
  }, C = ($, E, q, x) => {
    if ($ == null)
      n(
        E.el = o(E.children),
        q,
        x
      );
    else {
      const O = E.el = $.el;
      E.children !== $.children && u(O, E.children);
    }
  }, k = ($, E, q, x) => {
    $ == null ? n(
      E.el = r(E.children || ""),
      q,
      x
    ) : E.el = $.el;
  }, P = ($, E, q, x) => {
    [$.el, $.anchor] = y(
      $.children,
      E,
      q,
      x,
      $.el,
      $.anchor
    );
  }, R = ({ el: $, anchor: E }, q, x) => {
    let O;
    for (; $ && $ !== E; )
      O = p($), n($, q, x), $ = O;
    n(E, q, x);
  }, S = ({ el: $, anchor: E }) => {
    let q;
    for (; $ && $ !== E; )
      q = p($), a($), $ = q;
    a(E);
  }, j = ($, E, q, x, O, A, Y, L, ie) => {
    E.type === "svg" ? Y = "svg" : E.type === "math" && (Y = "mathml"), $ == null ? F(
      E,
      q,
      x,
      O,
      A,
      Y,
      L,
      ie
    ) : _(
      $,
      E,
      O,
      A,
      Y,
      L,
      ie
    );
  }, F = ($, E, q, x, O, A, Y, L) => {
    let ie, te;
    const { props: he, shapeFlag: ue, transition: be, dirs: ee } = $;
    if (ie = $.el = s(
      $.type,
      A,
      he && he.is,
      he
    ), ue & 8 ? c(ie, $.children) : ue & 16 && X(
      $.children,
      ie,
      null,
      x,
      O,
      Zn($, A),
      Y,
      L
    ), ee && tl($, null, x, "created"), H(ie, $, $.scopeId, Y, x), he) {
      for (const Te in he)
        Te !== "value" && !Al(Te) && i(ie, Te, null, he[Te], A, x);
      "value" in he && i(ie, "value", null, he.value, A), (te = he.onVnodeBeforeMount) && St(te, x, $);
    }
    ee && tl($, null, x, "beforeMount");
    const ke = ju(O, be);
    ke && be.beforeEnter(ie), n(ie, E, q), ((te = he && he.onVnodeMounted) || ke || ee) && it(() => {
      te && St(te, x, $), ke && be.enter(ie), ee && tl($, null, x, "mounted");
    }, O);
  }, H = ($, E, q, x, O) => {
    if (q && g($, q), x)
      for (let A = 0; A < x.length; A++)
        g($, x[A]);
    if (O) {
      let A = O.subTree;
      if (E === A || Xs(A.type) && (A.ssContent === E || A.ssFallback === E)) {
        const Y = O.vnode;
        H(
          $,
          Y,
          Y.scopeId,
          Y.slotScopeIds,
          O.parent
        );
      }
    }
  }, X = ($, E, q, x, O, A, Y, L, ie = 0) => {
    for (let te = ie; te < $.length; te++) {
      const he = $[te] = L ? Jt($[te]) : Vt($[te]);
      b(
        null,
        he,
        E,
        q,
        x,
        O,
        A,
        Y,
        L
      );
    }
  }, _ = ($, E, q, x, O, A, Y) => {
    const L = E.el = $.el;
    let { patchFlag: ie, dynamicChildren: te, dirs: he } = E;
    ie |= $.patchFlag & 16;
    const ue = $.props || Oe, be = E.props || Oe;
    let ee;
    if (q && ll(q, !1), (ee = be.onVnodeBeforeUpdate) && St(ee, q, E, $), he && tl(E, $, q, "beforeUpdate"), q && ll(q, !0), (ue.innerHTML && be.innerHTML == null || ue.textContent && be.textContent == null) && c(L, ""), te ? le(
      $.dynamicChildren,
      te,
      L,
      q,
      x,
      Zn(E, O),
      A
    ) : Y || w(
      $,
      E,
      L,
      null,
      q,
      x,
      Zn(E, O),
      A,
      !1
    ), ie > 0) {
      if (ie & 16)
        me(L, ue, be, q, O);
      else if (ie & 2 && ue.class !== be.class && i(L, "class", null, be.class, O), ie & 4 && i(L, "style", ue.style, be.style, O), ie & 8) {
        const ke = E.dynamicProps;
        for (let Te = 0; Te < ke.length; Te++) {
          const Ie = ke[Te], ae = ue[Ie], K = be[Ie];
          (K !== ae || Ie === "value") && i(L, Ie, ae, K, O, q);
        }
      }
      ie & 1 && $.children !== E.children && c(L, E.children);
    } else !Y && te == null && me(L, ue, be, q, O);
    ((ee = be.onVnodeUpdated) || he) && it(() => {
      ee && St(ee, q, E, $), he && tl(E, $, q, "updated");
    }, x);
  }, le = ($, E, q, x, O, A, Y) => {
    for (let L = 0; L < E.length; L++) {
      const ie = $[L], te = E[L], he = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        ie.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (ie.type === B || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !El(ie, te) || // - In the case of a component, it could contain anything.
        ie.shapeFlag & 198) ? h(ie.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          q
        )
      );
      b(
        ie,
        te,
        he,
        null,
        x,
        O,
        A,
        Y,
        !0
      );
    }
  }, me = ($, E, q, x, O) => {
    if (E !== q) {
      if (E !== Oe)
        for (const A in E)
          !Al(A) && !(A in q) && i(
            $,
            A,
            E[A],
            null,
            O,
            x
          );
      for (const A in q) {
        if (Al(A)) continue;
        const Y = q[A], L = E[A];
        Y !== L && A !== "value" && i($, A, L, Y, O, x);
      }
      "value" in q && i($, "value", E.value, q.value, O);
    }
  }, J = ($, E, q, x, O, A, Y, L, ie) => {
    const te = E.el = $ ? $.el : o(""), he = E.anchor = $ ? $.anchor : o("");
    let { patchFlag: ue, dynamicChildren: be, slotScopeIds: ee } = E;
    ee && (L = L ? L.concat(ee) : ee), $ == null ? (n(te, q, x), n(he, q, x), X(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      E.children || [],
      q,
      he,
      O,
      A,
      Y,
      L,
      ie
    )) : ue > 0 && ue & 64 && be && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    $.dynamicChildren ? (le(
      $.dynamicChildren,
      be,
      q,
      O,
      A,
      Y,
      L
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (E.key != null || O && E === O.subTree) && Fa(
      $,
      E,
      !0
      /* shallow */
    )) : w(
      $,
      E,
      q,
      he,
      O,
      A,
      Y,
      L,
      ie
    );
  }, G = ($, E, q, x, O, A, Y, L, ie) => {
    E.slotScopeIds = L, $ == null ? E.shapeFlag & 512 ? O.ctx.activate(
      E,
      q,
      x,
      Y,
      ie
    ) : Z(
      E,
      q,
      x,
      O,
      A,
      Y,
      ie
    ) : W($, E, ie);
  }, Z = ($, E, q, x, O, A, Y) => {
    const L = $.component = lr(
      $,
      x,
      O
    );
    if (xs($) && (L.ctx.renderer = We), nr(L, !1, Y), L.asyncDep) {
      if (O && O.registerDep(L, z, Y), !$.el) {
        const ie = L.subTree = N(Lt);
        k(null, ie, E, q), $.placeholder = ie.el;
      }
    } else
      z(
        L,
        $,
        E,
        q,
        O,
        A,
        Y
      );
  }, W = ($, E, q) => {
    const x = E.component = $.component;
    if (Ju($, E, q))
      if (x.asyncDep && !x.asyncResolved) {
        ge(x, E, q);
        return;
      } else
        x.next = E, x.update();
    else
      E.el = $.el, x.vnode = E;
  }, z = ($, E, q, x, O, A, Y) => {
    const L = () => {
      if ($.isMounted) {
        let { next: ue, bu: be, u: ee, parent: ke, vnode: Te } = $;
        {
          const we = Ks($);
          if (we) {
            ue && (ue.el = Te.el, ge($, ue, Y)), we.asyncDep.then(() => {
              $.isUnmounted || L();
            });
            return;
          }
        }
        let Ie = ue, ae;
        ll($, !1), ue ? (ue.el = Te.el, ge($, ue, Y)) : ue = Te, be && un(be), (ae = ue.props && ue.props.onVnodeBeforeUpdate) && St(ae, ke, ue, Te), ll($, !0);
        const K = vi($), M = $.subTree;
        $.subTree = K, b(
          M,
          K,
          // parent may have changed if it's in a teleport
          h(M.el),
          // anchor may have changed if it's in a fragment
          Me(M),
          $,
          O,
          A
        ), ue.el = K.el, Ie === null && Gu($, K.el), ee && it(ee, O), (ae = ue.props && ue.props.onVnodeUpdated) && it(
          () => St(ae, ke, ue, Te),
          O
        );
      } else {
        let ue;
        const { el: be, props: ee } = E, { bm: ke, m: Te, parent: Ie, root: ae, type: K } = $, M = kl(E);
        ll($, !1), ke && un(ke), !M && (ue = ee && ee.onVnodeBeforeMount) && St(ue, Ie, E), ll($, !0);
        {
          ae.ce && // @ts-expect-error _def is private
          ae.ce._def.shadowRoot !== !1 && ae.ce._injectChildStyle(K);
          const we = $.subTree = vi($);
          b(
            null,
            we,
            q,
            x,
            $,
            O,
            A
          ), E.el = we.el;
        }
        if (Te && it(Te, O), !M && (ue = ee && ee.onVnodeMounted)) {
          const we = E;
          it(
            () => St(ue, Ie, we),
            O
          );
        }
        (E.shapeFlag & 256 || Ie && kl(Ie.vnode) && Ie.vnode.shapeFlag & 256) && $.a && it($.a, O), $.isMounted = !0, E = q = x = null;
      }
    };
    $.scope.on();
    const ie = $.effect = new es(L);
    $.scope.off();
    const te = $.update = ie.run.bind(ie), he = $.job = ie.runIfDirty.bind(ie);
    he.i = $, he.id = $.uid, ie.scheduler = () => Na(he), ll($, !0), te();
  }, ge = ($, E, q) => {
    E.component = $;
    const x = $.vnode.props;
    $.vnode = E, $.next = null, Eu($, E.props, x, q), Mu($, E.children, q), qt(), li($), Dt();
  }, w = ($, E, q, x, O, A, Y, L, ie = !1) => {
    const te = $ && $.children, he = $ ? $.shapeFlag : 0, ue = E.children, { patchFlag: be, shapeFlag: ee } = E;
    if (be > 0) {
      if (be & 128) {
        V(
          te,
          ue,
          q,
          x,
          O,
          A,
          Y,
          L,
          ie
        );
        return;
      } else if (be & 256) {
        I(
          te,
          ue,
          q,
          x,
          O,
          A,
          Y,
          L,
          ie
        );
        return;
      }
    }
    ee & 8 ? (he & 16 && se(te, O, A), ue !== te && c(q, ue)) : he & 16 ? ee & 16 ? V(
      te,
      ue,
      q,
      x,
      O,
      A,
      Y,
      L,
      ie
    ) : se(te, O, A, !0) : (he & 8 && c(q, ""), ee & 16 && X(
      ue,
      q,
      x,
      O,
      A,
      Y,
      L,
      ie
    ));
  }, I = ($, E, q, x, O, A, Y, L, ie) => {
    $ = $ || pl, E = E || pl;
    const te = $.length, he = E.length, ue = Math.min(te, he);
    let be;
    for (be = 0; be < ue; be++) {
      const ee = E[be] = ie ? Jt(E[be]) : Vt(E[be]);
      b(
        $[be],
        ee,
        q,
        null,
        O,
        A,
        Y,
        L,
        ie
      );
    }
    te > he ? se(
      $,
      O,
      A,
      !0,
      !1,
      ue
    ) : X(
      E,
      q,
      x,
      O,
      A,
      Y,
      L,
      ie,
      ue
    );
  }, V = ($, E, q, x, O, A, Y, L, ie) => {
    let te = 0;
    const he = E.length;
    let ue = $.length - 1, be = he - 1;
    for (; te <= ue && te <= be; ) {
      const ee = $[te], ke = E[te] = ie ? Jt(E[te]) : Vt(E[te]);
      if (El(ee, ke))
        b(
          ee,
          ke,
          q,
          null,
          O,
          A,
          Y,
          L,
          ie
        );
      else
        break;
      te++;
    }
    for (; te <= ue && te <= be; ) {
      const ee = $[ue], ke = E[be] = ie ? Jt(E[be]) : Vt(E[be]);
      if (El(ee, ke))
        b(
          ee,
          ke,
          q,
          null,
          O,
          A,
          Y,
          L,
          ie
        );
      else
        break;
      ue--, be--;
    }
    if (te > ue) {
      if (te <= be) {
        const ee = be + 1, ke = ee < he ? E[ee].el : x;
        for (; te <= be; )
          b(
            null,
            E[te] = ie ? Jt(E[te]) : Vt(E[te]),
            q,
            ke,
            O,
            A,
            Y,
            L,
            ie
          ), te++;
      }
    } else if (te > be)
      for (; te <= ue; )
        Se($[te], O, A, !0), te++;
    else {
      const ee = te, ke = te, Te = /* @__PURE__ */ new Map();
      for (te = ke; te <= be; te++) {
        const De = E[te] = ie ? Jt(E[te]) : Vt(E[te]);
        De.key != null && Te.set(De.key, te);
      }
      let Ie, ae = 0;
      const K = be - ke + 1;
      let M = !1, we = 0;
      const Ge = new Array(K);
      for (te = 0; te < K; te++) Ge[te] = 0;
      for (te = ee; te <= ue; te++) {
        const De = $[te];
        if (ae >= K) {
          Se(De, O, A, !0);
          continue;
        }
        let Xe;
        if (De.key != null)
          Xe = Te.get(De.key);
        else
          for (Ie = ke; Ie <= be; Ie++)
            if (Ge[Ie - ke] === 0 && El(De, E[Ie])) {
              Xe = Ie;
              break;
            }
        Xe === void 0 ? Se(De, O, A, !0) : (Ge[Xe - ke] = te + 1, Xe >= we ? we = Xe : M = !0, b(
          De,
          E[Xe],
          q,
          null,
          O,
          A,
          Y,
          L,
          ie
        ), ae++);
      }
      const Ot = M ? qu(Ge) : pl;
      for (Ie = Ot.length - 1, te = K - 1; te >= 0; te--) {
        const De = ke + te, Xe = E[De], Ya = E[De + 1], Za = De + 1 < he ? (
          // #13559, fallback to el placeholder for unresolved async component
          Ya.el || Ya.placeholder
        ) : x;
        Ge[te] === 0 ? b(
          null,
          Xe,
          q,
          Za,
          O,
          A,
          Y,
          L,
          ie
        ) : M && (Ie < 0 || te !== Ot[Ie] ? oe(Xe, q, Za, 2) : Ie--);
      }
    }
  }, oe = ($, E, q, x, O = null) => {
    const { el: A, type: Y, transition: L, children: ie, shapeFlag: te } = $;
    if (te & 6) {
      oe($.component.subTree, E, q, x);
      return;
    }
    if (te & 128) {
      $.suspense.move(E, q, x);
      return;
    }
    if (te & 64) {
      Y.move($, E, q, We);
      return;
    }
    if (Y === B) {
      n(A, E, q);
      for (let ue = 0; ue < ie.length; ue++)
        oe(ie[ue], E, q, x);
      n($.anchor, E, q);
      return;
    }
    if (Y === cn) {
      R($, E, q);
      return;
    }
    if (x !== 2 && te & 1 && L)
      if (x === 0)
        L.beforeEnter(A), n(A, E, q), it(() => L.enter(A), O);
      else {
        const { leave: ue, delayLeave: be, afterLeave: ee } = L, ke = () => {
          $.ctx.isUnmounted ? a(A) : n(A, E, q);
        }, Te = () => {
          A._isLeaving && A[du](
            !0
            /* cancelled */
          ), ue(A, () => {
            ke(), ee && ee();
          });
        };
        be ? be(A, ke, Te) : Te();
      }
    else
      n(A, E, q);
  }, Se = ($, E, q, x = !1, O = !1) => {
    const {
      type: A,
      props: Y,
      ref: L,
      children: ie,
      dynamicChildren: te,
      shapeFlag: he,
      patchFlag: ue,
      dirs: be,
      cacheIndex: ee
    } = $;
    if (ue === -2 && (O = !1), L != null && (qt(), jl(L, null, q, $, !0), Dt()), ee != null && (E.renderCache[ee] = void 0), he & 256) {
      E.ctx.deactivate($);
      return;
    }
    const ke = he & 1 && be, Te = !kl($);
    let Ie;
    if (Te && (Ie = Y && Y.onVnodeBeforeUnmount) && St(Ie, E, $), he & 6)
      D($.component, q, x);
    else {
      if (he & 128) {
        $.suspense.unmount(q, x);
        return;
      }
      ke && tl($, null, E, "beforeUnmount"), he & 64 ? $.type.remove(
        $,
        E,
        q,
        We,
        x
      ) : te && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !te.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (A !== B || ue > 0 && ue & 64) ? se(
        te,
        E,
        q,
        !1,
        !0
      ) : (A === B && ue & 384 || !O && he & 16) && se(ie, E, q), x && je($);
    }
    (Te && (Ie = Y && Y.onVnodeUnmounted) || ke) && it(() => {
      Ie && St(Ie, E, $), ke && tl($, null, E, "unmounted");
    }, q);
  }, je = ($) => {
    const { type: E, el: q, anchor: x, transition: O } = $;
    if (E === B) {
      pe(q, x);
      return;
    }
    if (E === cn) {
      S($);
      return;
    }
    const A = () => {
      a(q), O && !O.persisted && O.afterLeave && O.afterLeave();
    };
    if ($.shapeFlag & 1 && O && !O.persisted) {
      const { leave: Y, delayLeave: L } = O, ie = () => Y(q, A);
      L ? L($.el, A, ie) : ie();
    } else
      A();
  }, pe = ($, E) => {
    let q;
    for (; $ !== E; )
      q = p($), a($), $ = q;
    a(E);
  }, D = ($, E, q) => {
    const { bum: x, scope: O, job: A, subTree: Y, um: L, m: ie, a: te } = $;
    fi(ie), fi(te), x && un(x), O.stop(), A && (A.flags |= 8, Se(Y, $, E, q)), L && it(L, E), it(() => {
      $.isUnmounted = !0;
    }, E);
  }, se = ($, E, q, x = !1, O = !1, A = 0) => {
    for (let Y = A; Y < $.length; Y++)
      Se($[Y], E, q, x, O);
  }, Me = ($) => {
    if ($.shapeFlag & 6)
      return Me($.component.subTree);
    if ($.shapeFlag & 128)
      return $.suspense.next();
    const E = p($.anchor || $.el), q = E && E[ws];
    return q ? p(q) : E;
  };
  let Re = !1;
  const gt = ($, E, q) => {
    $ == null ? E._vnode && Se(E._vnode, null, null, !0) : b(
      E._vnode || null,
      $,
      E,
      null,
      null,
      null,
      q
    ), E._vnode = $, Re || (Re = !0, li(), ys(), Re = !1);
  }, We = {
    p: b,
    um: Se,
    m: oe,
    r: je,
    mt: Z,
    mc: X,
    pc: w,
    pbc: le,
    n: Me,
    o: e
  };
  return {
    render: gt,
    hydrate: void 0,
    createApp: Iu(gt)
  };
}
function Zn({ type: e, props: t }, l) {
  return l === "svg" && e === "foreignObject" || l === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : l;
}
function ll({ effect: e, job: t }, l) {
  l ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function ju(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Fa(e, t, l = !1) {
  const n = e.children, a = t.children;
  if ($e(n) && $e(a))
    for (let i = 0; i < n.length; i++) {
      const s = n[i];
      let o = a[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = a[i] = Jt(a[i]), o.el = s.el), !l && o.patchFlag !== -2 && Fa(s, o)), o.type === Fn && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = s.el), o.type === Lt && !o.el && (o.el = s.el);
    }
}
function qu(e) {
  const t = e.slice(), l = [0];
  let n, a, i, s, o;
  const r = e.length;
  for (n = 0; n < r; n++) {
    const u = e[n];
    if (u !== 0) {
      if (a = l[l.length - 1], e[a] < u) {
        t[n] = a, l.push(n);
        continue;
      }
      for (i = 0, s = l.length - 1; i < s; )
        o = i + s >> 1, e[l[o]] < u ? i = o + 1 : s = o;
      u < e[l[i]] && (i > 0 && (t[n] = l[i - 1]), l[i] = n);
    }
  }
  for (i = l.length, s = l[i - 1]; i-- > 0; )
    l[i] = s, s = t[s];
  return l;
}
function Ks(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Ks(t);
}
function fi(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Du = Symbol.for("v-scx"), Lu = () => dn(Du);
function Fu(e, t) {
  return Ba(
    e,
    null,
    { flush: "sync" }
  );
}
function Ne(e, t, l) {
  return Ba(e, t, l);
}
function Ba(e, t, l = Oe) {
  const { immediate: n, deep: a, flush: i, once: s } = l, o = tt({}, l), r = t && n || !t && i !== "post";
  let u;
  if (Wl) {
    if (i === "sync") {
      const g = Lu();
      u = g.__watcherHandles || (g.__watcherHandles = []);
    } else if (!r) {
      const g = () => {
      };
      return g.stop = It, g.resume = It, g.pause = It, g;
    }
  }
  const c = nt;
  o.call = (g, y, b) => Pt(g, c, y, b);
  let h = !1;
  i === "post" ? o.scheduler = (g) => {
    it(g, c && c.suspense);
  } : i !== "sync" && (h = !0, o.scheduler = (g, y) => {
    y ? g() : Na(g);
  }), o.augmentJob = (g) => {
    t && (g.flags |= 4), h && (g.flags |= 2, c && (g.id = c.uid, g.i = c));
  };
  const p = nu(e, t, o);
  return Wl && (u ? u.push(p) : r && p()), p;
}
function Bu(e, t, l) {
  const n = this.proxy, a = Je(e) ? e.includes(".") ? Ws(n, e) : () => n[e] : e.bind(n, n);
  let i;
  xe(t) ? i = t : (i = t.handler, l = t);
  const s = Ql(this), o = Ba(a, i.bind(n), l);
  return s(), o;
}
function Ws(e, t) {
  const l = t.split(".");
  return () => {
    let n = e;
    for (let a = 0; a < l.length && n; a++)
      n = n[l[a]];
    return n;
  };
}
function ut(e, t, l = Oe) {
  const n = Ha(), a = ht(t), i = zt(t), s = Js(e, a), o = _o((r, u) => {
    let c, h = Oe, p;
    return Fu(() => {
      const g = e[a];
      ct(c, g) && (c = g, u());
    }), {
      get() {
        return r(), l.get ? l.get(c) : c;
      },
      set(g) {
        const y = l.set ? l.set(g) : g;
        if (!ct(y, c) && !(h !== Oe && ct(g, h)))
          return;
        const b = n.vnode.props;
        b && // check if parent has passed v-model
        (t in b || a in b || i in b) && (`onUpdate:${t}` in b || `onUpdate:${a}` in b || `onUpdate:${i}` in b) || (c = g, u()), n.emit(`update:${t}`, y), ct(g, y) && ct(g, h) && !ct(y, p) && u(), h = g, p = y;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let r = 0;
    return {
      next() {
        return r < 2 ? { value: r++ ? s || Oe : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const Js = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ht(t)}Modifiers`] || e[`${zt(t)}Modifiers`];
function zu(e, t, ...l) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || Oe;
  let a = l;
  const i = t.startsWith("update:"), s = i && Js(n, t.slice(7));
  s && (s.trim && (a = l.map((c) => Je(c) ? c.trim() : c)), s.number && (a = l.map(mn)));
  let o, r = n[o = Kn(t)] || // also try camelCase event handler (#2249)
  n[o = Kn(ht(t))];
  !r && i && (r = n[o = Kn(zt(t))]), r && Pt(
    r,
    e,
    6,
    a
  );
  const u = n[o + "Once"];
  if (u) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, Pt(
      u,
      e,
      6,
      a
    );
  }
}
const Hu = /* @__PURE__ */ new WeakMap();
function Gs(e, t, l = !1) {
  const n = l ? Hu : t.emitsCache, a = n.get(e);
  if (a !== void 0)
    return a;
  const i = e.emits;
  let s = {}, o = !1;
  if (!xe(e)) {
    const r = (u) => {
      const c = Gs(u, t, !0);
      c && (o = !0, tt(s, c));
    };
    !l && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
  }
  return !i && !o ? (qe(e) && n.set(e, null), null) : ($e(i) ? i.forEach((r) => s[r] = null) : tt(s, i), qe(e) && n.set(e, s), s);
}
function Ln(e, t) {
  return !e || !Un(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Ae(e, t[0].toLowerCase() + t.slice(1)) || Ae(e, zt(t)) || Ae(e, t));
}
function vi(e) {
  const {
    type: t,
    vnode: l,
    proxy: n,
    withProxy: a,
    propsOptions: [i],
    slots: s,
    attrs: o,
    emit: r,
    render: u,
    renderCache: c,
    props: h,
    data: p,
    setupState: g,
    ctx: y,
    inheritAttrs: b
  } = e, C = yn(e);
  let k, P;
  try {
    if (l.shapeFlag & 4) {
      const S = a || n, j = S;
      k = Vt(
        u.call(
          j,
          S,
          c,
          h,
          g,
          p,
          y
        )
      ), P = o;
    } else {
      const S = t;
      k = Vt(
        S.length > 1 ? S(
          h,
          { attrs: o, slots: s, emit: r }
        ) : S(
          h,
          null
        )
      ), P = t.props ? o : Ku(o);
    }
  } catch (S) {
    Dl.length = 0, qn(S, e, 1), k = N(Lt);
  }
  let R = k;
  if (P && b !== !1) {
    const S = Object.keys(P), { shapeFlag: j } = R;
    S.length && j & 7 && (i && S.some(xa) && (P = Wu(
      P,
      i
    )), R = Cl(R, P, !1, !0));
  }
  return l.dirs && (R = Cl(R, null, !1, !0), R.dirs = R.dirs ? R.dirs.concat(l.dirs) : l.dirs), l.transition && ja(R, l.transition), k = R, yn(C), k;
}
const Ku = (e) => {
  let t;
  for (const l in e)
    (l === "class" || l === "style" || Un(l)) && ((t || (t = {}))[l] = e[l]);
  return t;
}, Wu = (e, t) => {
  const l = {};
  for (const n in e)
    (!xa(n) || !(n.slice(9) in t)) && (l[n] = e[n]);
  return l;
};
function Ju(e, t, l) {
  const { props: n, children: a, component: i } = e, { props: s, children: o, patchFlag: r } = t, u = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (l && r >= 0) {
    if (r & 1024)
      return !0;
    if (r & 16)
      return n ? mi(n, s, u) : !!s;
    if (r & 8) {
      const c = t.dynamicProps;
      for (let h = 0; h < c.length; h++) {
        const p = c[h];
        if (s[p] !== n[p] && !Ln(u, p))
          return !0;
      }
    }
  } else
    return (a || o) && (!o || !o.$stable) ? !0 : n === s ? !1 : n ? s ? mi(n, s, u) : !0 : !!s;
  return !1;
}
function mi(e, t, l) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let a = 0; a < n.length; a++) {
    const i = n[a];
    if (t[i] !== e[i] && !Ln(l, i))
      return !0;
  }
  return !1;
}
function Gu({ vnode: e, parent: t }, l) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = l, t = t.parent;
    else
      break;
  }
}
const Xs = (e) => e.__isSuspense;
function Xu(e, t) {
  t && t.pendingBranch ? $e(e) ? t.effects.push(...e) : t.effects.push(e) : su(e);
}
const B = Symbol.for("v-fgt"), Fn = Symbol.for("v-txt"), Lt = Symbol.for("v-cmt"), cn = Symbol.for("v-stc"), Dl = [];
let mt = null;
function d(e = !1) {
  Dl.push(mt = e ? null : []);
}
function Yu() {
  Dl.pop(), mt = Dl[Dl.length - 1] || null;
}
let Hl = 1;
function Cn(e, t = !1) {
  Hl += e, e < 0 && mt && t && (mt.hasOnce = !0);
}
function Ys(e) {
  return e.dynamicChildren = Hl > 0 ? mt || pl : null, Yu(), Hl > 0 && mt && mt.push(e), e;
}
function f(e, t, l, n, a, i) {
  return Ys(
    v(
      e,
      t,
      l,
      n,
      a,
      i,
      !0
    )
  );
}
function ve(e, t, l, n, a) {
  return Ys(
    N(
      e,
      t,
      l,
      n,
      a,
      !0
    )
  );
}
function Kl(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function El(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Zs = ({ key: e }) => e ?? null, fn = ({
  ref: e,
  ref_key: t,
  ref_for: l
}) => (typeof e == "number" && (e = "" + e), e != null ? Je(e) || et(e) || xe(e) ? { i: _e, r: e, k: t, f: !!l } : e : null);
function v(e, t = null, l = null, n = 0, a = null, i = e === B ? 0 : 1, s = !1, o = !1) {
  const r = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Zs(t),
    ref: t && fn(t),
    scopeId: ks,
    slotScopeIds: null,
    children: l,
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
    patchFlag: n,
    dynamicProps: a,
    dynamicChildren: null,
    appContext: null,
    ctx: _e
  };
  return o ? (za(r, l), i & 128 && e.normalize(r)) : l && (r.shapeFlag |= Je(l) ? 8 : 16), Hl > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  mt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (r.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  r.patchFlag !== 32 && mt.push(r), r;
}
const N = Zu;
function Zu(e, t = null, l = null, n = 0, a = null, i = !1) {
  if ((!e || e === Es) && (e = Lt), Kl(e)) {
    const o = Cl(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && za(o, l), Hl > 0 && !i && mt && (o.shapeFlag & 6 ? mt[mt.indexOf(e)] = o : mt.push(o)), o.patchFlag = -2, o;
  }
  if (ur(e) && (e = e.__vccOpts), t) {
    t = Qu(t);
    let { class: o, style: r } = t;
    o && !Je(o) && (t.class = ze(o)), qe(r) && (Ra(r) && !$e(r) && (r = tt({}, r)), t.style = Xt(r));
  }
  const s = Je(e) ? 1 : Xs(e) ? 128 : ou(e) ? 64 : qe(e) ? 4 : xe(e) ? 2 : 0;
  return v(
    e,
    t,
    l,
    n,
    a,
    s,
    i,
    !0
  );
}
function Qu(e) {
  return e ? Ra(e) || Ds(e) ? tt({}, e) : e : null;
}
function Cl(e, t, l = !1, n = !1) {
  const { props: a, ref: i, patchFlag: s, children: o, transition: r } = e, u = t ? Yt(a || {}, t) : a, c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && Zs(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      l && i ? $e(i) ? i.concat(fn(t)) : [i, fn(t)] : fn(t)
    ) : i,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: o,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== B ? s === -1 ? 16 : s | 16 : s,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: r,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Cl(e.ssContent),
    ssFallback: e.ssFallback && Cl(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return r && n && ja(
    c,
    r.clone(c)
  ), c;
}
function Q(e = " ", t = 0) {
  return N(Fn, null, e, t);
}
function _u(e, t) {
  const l = N(cn, null, e);
  return l.staticCount = t, l;
}
function U(e = "", t = !1) {
  return t ? (d(), ve(Lt, null, e)) : N(Lt, null, e);
}
function Vt(e) {
  return e == null || typeof e == "boolean" ? N(Lt) : $e(e) ? N(
    B,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Kl(e) ? Jt(e) : N(Fn, null, String(e));
}
function Jt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Cl(e);
}
function za(e, t) {
  let l = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if ($e(t))
    l = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const a = t.default;
      a && (a._c && (a._d = !1), za(e, a()), a._c && (a._d = !0));
      return;
    } else {
      l = 32;
      const a = t._;
      !a && !Ds(t) ? t._ctx = _e : a === 3 && _e && (_e.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else xe(t) ? (t = { default: t, _ctx: _e }, l = 32) : (t = String(t), n & 64 ? (l = 16, t = [Q(t)]) : l = 8);
  e.children = t, e.shapeFlag |= l;
}
function Yt(...e) {
  const t = {};
  for (let l = 0; l < e.length; l++) {
    const n = e[l];
    for (const a in n)
      if (a === "class")
        t.class !== n.class && (t.class = ze([t.class, n.class]));
      else if (a === "style")
        t.style = Xt([t.style, n.style]);
      else if (Un(a)) {
        const i = t[a], s = n[a];
        s && i !== s && !($e(i) && i.includes(s)) && (t[a] = i ? [].concat(i, s) : s);
      } else a !== "" && (t[a] = n[a]);
  }
  return t;
}
function St(e, t, l, n = null) {
  Pt(e, t, 7, [
    l,
    n
  ]);
}
const er = Ns();
let tr = 0;
function lr(e, t, l) {
  const n = e.type, a = (t ? t.appContext : e.appContext) || er, i = {
    uid: tr++,
    vnode: e,
    type: n,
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
    scope: new To(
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
    propsOptions: Fs(n, a),
    emitsOptions: Gs(n, a),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Oe,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: Oe,
    data: Oe,
    props: Oe,
    attrs: Oe,
    slots: Oe,
    refs: Oe,
    setupState: Oe,
    setupContext: null,
    // suspense related
    suspense: l,
    suspenseId: l ? l.pendingId : 0,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = zu.bind(null, i), e.ce && e.ce(i), i;
}
let nt = null;
const Ha = () => nt || _e;
let $n, ha;
{
  const e = Rn(), t = (l, n) => {
    let a;
    return (a = e[l]) || (a = e[l] = []), a.push(n), (i) => {
      a.length > 1 ? a.forEach((s) => s(i)) : a[0](i);
    };
  };
  $n = t(
    "__VUE_INSTANCE_SETTERS__",
    (l) => nt = l
  ), ha = t(
    "__VUE_SSR_SETTERS__",
    (l) => Wl = l
  );
}
const Ql = (e) => {
  const t = nt;
  return $n(e), e.scope.on(), () => {
    e.scope.off(), $n(t);
  };
}, hi = () => {
  nt && nt.scope.off(), $n(null);
};
function Qs(e) {
  return e.vnode.shapeFlag & 4;
}
let Wl = !1;
function nr(e, t = !1, l = !1) {
  t && ha(t);
  const { props: n, children: a } = e.vnode, i = Qs(e);
  Pu(e, n, i, t), Au(e, a, l || t);
  const s = i ? ar(e, t) : void 0;
  return t && ha(!1), s;
}
function ar(e, t) {
  const l = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ku);
  const { setup: n } = l;
  if (n) {
    qt();
    const a = e.setupContext = n.length > 1 ? sr(e) : null, i = Ql(e), s = Yl(
      n,
      e,
      0,
      [
        e.props,
        a
      ]
    ), o = Ji(s);
    if (Dt(), i(), (o || e.sp) && !kl(e) && Ss(e), o) {
      if (s.then(hi, hi), t)
        return s.then((r) => {
          pi(e, r);
        }).catch((r) => {
          qn(r, e, 0);
        });
      e.asyncDep = s;
    } else
      pi(e, s);
  } else
    _s(e);
}
function pi(e, t, l) {
  xe(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : qe(t) && (e.setupState = hs(t)), _s(e);
}
function _s(e, t, l) {
  const n = e.type;
  e.render || (e.render = n.render || It);
  {
    const a = Ql(e);
    qt();
    try {
      wu(e);
    } finally {
      Dt(), a();
    }
  }
}
const ir = {
  get(e, t) {
    return lt(e, "get", ""), e[t];
  }
};
function sr(e) {
  const t = (l) => {
    e.exposed = l || {};
  };
  return {
    attrs: new Proxy(e.attrs, ir),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Bn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(hs(Xo(e.exposed)), {
    get(t, l) {
      if (l in t)
        return t[l];
      if (l in ql)
        return ql[l](e);
    },
    has(t, l) {
      return l in t || l in ql;
    }
  })) : e.proxy;
}
function or(e, t = !0) {
  return xe(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function ur(e) {
  return xe(e) && "__vccOpts" in e;
}
const ce = (e, t) => tu(e, t, Wl);
function fe(e, t, l) {
  try {
    Cn(-1);
    const n = arguments.length;
    return n === 2 ? qe(t) && !$e(t) ? Kl(t) ? N(e, null, [t]) : N(e, t) : N(e, null, t) : (n > 3 ? l = Array.prototype.slice.call(arguments, 2) : n === 3 && Kl(l) && (l = [l]), N(e, t, l));
  } finally {
    Cn(1);
  }
}
const rr = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let pa;
const gi = typeof window < "u" && window.trustedTypes;
if (gi)
  try {
    pa = /* @__PURE__ */ gi.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const eo = pa ? (e) => pa.createHTML(e) : (e) => e, dr = "http://www.w3.org/2000/svg", cr = "http://www.w3.org/1998/Math/MathML", Mt = typeof document < "u" ? document : null, yi = Mt && /* @__PURE__ */ Mt.createElement("template"), fr = {
  insert: (e, t, l) => {
    t.insertBefore(e, l || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, l, n) => {
    const a = t === "svg" ? Mt.createElementNS(dr, e) : t === "mathml" ? Mt.createElementNS(cr, e) : l ? Mt.createElement(e, { is: l }) : Mt.createElement(e);
    return e === "select" && n && n.multiple != null && a.setAttribute("multiple", n.multiple), a;
  },
  createText: (e) => Mt.createTextNode(e),
  createComment: (e) => Mt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Mt.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, l, n, a, i) {
    const s = l ? l.previousSibling : t.lastChild;
    if (a && (a === i || a.nextSibling))
      for (; t.insertBefore(a.cloneNode(!0), l), !(a === i || !(a = a.nextSibling)); )
        ;
    else {
      yi.innerHTML = eo(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = yi.content;
      if (n === "svg" || n === "mathml") {
        const r = o.firstChild;
        for (; r.firstChild; )
          o.appendChild(r.firstChild);
        o.removeChild(r);
      }
      t.insertBefore(o, l);
    }
    return [
      // first
      s ? s.nextSibling : t.firstChild,
      // last
      l ? l.previousSibling : t.lastChild
    ];
  }
}, vr = Symbol("_vtc");
function mr(e, t, l) {
  const n = e[vr];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : l ? e.setAttribute("class", t) : e.className = t;
}
const Sn = Symbol("_vod"), to = Symbol("_vsh"), ul = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: l }) {
    e[Sn] = e.style.display === "none" ? "" : e.style.display, l && t ? l.beforeEnter(e) : Ol(e, t);
  },
  mounted(e, { value: t }, { transition: l }) {
    l && t && l.enter(e);
  },
  updated(e, { value: t, oldValue: l }, { transition: n }) {
    !t != !l && (n ? t ? (n.beforeEnter(e), Ol(e, !0), n.enter(e)) : n.leave(e, () => {
      Ol(e, !1);
    }) : Ol(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Ol(e, t);
  }
};
function Ol(e, t) {
  e.style.display = t ? e[Sn] : "none", e[to] = !t;
}
const hr = Symbol(""), pr = /(?:^|;)\s*display\s*:/;
function gr(e, t, l) {
  const n = e.style, a = Je(l);
  let i = !1;
  if (l && !a) {
    if (t)
      if (Je(t))
        for (const s of t.split(";")) {
          const o = s.slice(0, s.indexOf(":")).trim();
          l[o] == null && vn(n, o, "");
        }
      else
        for (const s in t)
          l[s] == null && vn(n, s, "");
    for (const s in l)
      s === "display" && (i = !0), vn(n, s, l[s]);
  } else if (a) {
    if (t !== l) {
      const s = n[hr];
      s && (l += ";" + s), n.cssText = l, i = pr.test(l);
    }
  } else t && e.removeAttribute("style");
  Sn in e && (e[Sn] = i ? n.display : "", e[to] && (n.display = "none"));
}
const bi = /\s*!important$/;
function vn(e, t, l) {
  if ($e(l))
    l.forEach((n) => vn(e, t, n));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const n = yr(e, t);
    bi.test(l) ? e.setProperty(
      zt(n),
      l.replace(bi, ""),
      "important"
    ) : e[n] = l;
  }
}
const ki = ["Webkit", "Moz", "ms"], Qn = {};
function yr(e, t) {
  const l = Qn[t];
  if (l)
    return l;
  let n = ht(t);
  if (n !== "filter" && n in e)
    return Qn[t] = n;
  n = Mn(n);
  for (let a = 0; a < ki.length; a++) {
    const i = ki[a] + n;
    if (i in e)
      return Qn[t] = i;
  }
  return t;
}
const wi = "http://www.w3.org/1999/xlink";
function Ci(e, t, l, n, a, i = Vo(t)) {
  n && t.startsWith("xlink:") ? l == null ? e.removeAttributeNS(wi, t.slice(6, t.length)) : e.setAttributeNS(wi, t, l) : l == null || i && !Zi(l) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : $t(l) ? String(l) : l
  );
}
function $i(e, t, l, n, a) {
  if (t === "innerHTML" || t === "textContent") {
    l != null && (e[t] = t === "innerHTML" ? eo(l) : l);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const o = i === "OPTION" ? e.getAttribute("value") || "" : e.value, r = l == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(l);
    (o !== r || !("_value" in e)) && (e.value = r), l == null && e.removeAttribute(t), e._value = l;
    return;
  }
  let s = !1;
  if (l === "" || l == null) {
    const o = typeof e[t];
    o === "boolean" ? l = Zi(l) : l == null && o === "string" ? (l = "", s = !0) : o === "number" && (l = 0, s = !0);
  }
  try {
    e[t] = l;
  } catch {
  }
  s && e.removeAttribute(a || t);
}
function jt(e, t, l, n) {
  e.addEventListener(t, l, n);
}
function br(e, t, l, n) {
  e.removeEventListener(t, l, n);
}
const Si = Symbol("_vei");
function kr(e, t, l, n, a = null) {
  const i = e[Si] || (e[Si] = {}), s = i[t];
  if (n && s)
    s.value = n;
  else {
    const [o, r] = wr(t);
    if (n) {
      const u = i[t] = Sr(
        n,
        a
      );
      jt(e, o, u, r);
    } else s && (br(e, o, s, r), i[t] = void 0);
  }
}
const xi = /(?:Once|Passive|Capture)$/;
function wr(e) {
  let t;
  if (xi.test(e)) {
    t = {};
    let n;
    for (; n = e.match(xi); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : zt(e.slice(2)), t];
}
let _n = 0;
const Cr = /* @__PURE__ */ Promise.resolve(), $r = () => _n || (Cr.then(() => _n = 0), _n = Date.now());
function Sr(e, t) {
  const l = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= l.attached)
      return;
    Pt(
      xr(n, l.value),
      t,
      5,
      [n]
    );
  };
  return l.value = e, l.attached = $r(), l;
}
function xr(e, t) {
  if ($e(t)) {
    const l = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      l.call(e), e._stopped = !0;
    }, t.map(
      (n) => (a) => !a._stopped && n && n(a)
    );
  } else
    return t;
}
const Vi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Vr = (e, t, l, n, a, i) => {
  const s = a === "svg";
  t === "class" ? mr(e, n, s) : t === "style" ? gr(e, l, n) : Un(t) ? xa(t) || kr(e, t, l, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Ir(e, t, n, s)) ? ($i(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ci(e, t, n, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Je(n)) ? $i(e, ht(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), Ci(e, t, n, s));
};
function Ir(e, t, l, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Vi(t) && xe(l));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const a = e.tagName;
    if (a === "IMG" || a === "VIDEO" || a === "CANVAS" || a === "SOURCE")
      return !1;
  }
  return Vi(t) && Je(l) ? !1 : t in e;
}
const el = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return $e(t) ? (l) => un(t, l) : t;
};
function Tr(e) {
  e.target.composing = !0;
}
function Ii(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const kt = Symbol("_assign"), Pe = {
  created(e, { modifiers: { lazy: t, trim: l, number: n } }, a) {
    e[kt] = el(a);
    const i = n || a.props && a.props.type === "number";
    jt(e, t ? "change" : "input", (s) => {
      if (s.target.composing) return;
      let o = e.value;
      l && (o = o.trim()), i && (o = mn(o)), e[kt](o);
    }), l && jt(e, "change", () => {
      e.value = e.value.trim();
    }), t || (jt(e, "compositionstart", Tr), jt(e, "compositionend", Ii), jt(e, "change", Ii));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: l, modifiers: { lazy: n, trim: a, number: i } }, s) {
    if (e[kt] = el(s), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? mn(e.value) : e.value, r = t ?? "";
    o !== r && (document.activeElement === e && e.type !== "range" && (n && t === l || a && e.value.trim() === r) || (e.value = r));
  }
}, xn = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[kt] = el(l), jt(e, "change", () => {
      const n = e._modelValue, a = $l(e), i = e.checked, s = e[kt];
      if ($e(n)) {
        const o = Ta(n, a), r = o !== -1;
        if (i && !r)
          s(n.concat(a));
        else if (!i && r) {
          const u = [...n];
          u.splice(o, 1), s(u);
        }
      } else if (xl(n)) {
        const o = new Set(n);
        i ? o.add(a) : o.delete(a), s(o);
      } else
        s(no(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Ti,
  beforeUpdate(e, t, l) {
    e[kt] = el(l), Ti(e, t, l);
  }
};
function Ti(e, { value: t, oldValue: l }, n) {
  e._modelValue = t;
  let a;
  if ($e(t))
    a = Ta(t, n.props.value) > -1;
  else if (xl(t))
    a = t.has(n.props.value);
  else {
    if (t === l) return;
    a = rl(t, no(e, !0));
  }
  e.checked !== a && (e.checked = a);
}
const lo = {
  created(e, { value: t }, l) {
    e.checked = rl(t, l.props.value), e[kt] = el(l), jt(e, "change", () => {
      e[kt]($l(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: l }, n) {
    e[kt] = el(n), t !== l && (e.checked = rl(t, n.props.value));
  }
}, Ye = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: l } }, n) {
    const a = xl(t);
    jt(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (s) => s.selected).map(
        (s) => l ? mn($l(s)) : $l(s)
      );
      e[kt](
        e.multiple ? a ? new Set(i) : i : i[0]
      ), e._assigning = !0, Vl(() => {
        e._assigning = !1;
      });
    }), e[kt] = el(n);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Pi(e, t);
  },
  beforeUpdate(e, t, l) {
    e[kt] = el(l);
  },
  updated(e, { value: t }) {
    e._assigning || Pi(e, t);
  }
};
function Pi(e, t) {
  const l = e.multiple, n = $e(t);
  if (!(l && !n && !xl(t))) {
    for (let a = 0, i = e.options.length; a < i; a++) {
      const s = e.options[a], o = $l(s);
      if (l)
        if (n) {
          const r = typeof o;
          r === "string" || r === "number" ? s.selected = t.some((u) => String(u) === String(o)) : s.selected = Ta(t, o) > -1;
        } else
          s.selected = t.has(o);
      else if (rl($l(s), t)) {
        e.selectedIndex !== a && (e.selectedIndex = a);
        return;
      }
    }
    !l && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function $l(e) {
  return "_value" in e ? e._value : e.value;
}
function no(e, t) {
  const l = t ? "_trueValue" : "_falseValue";
  return l in e ? e[l] : t;
}
const ao = {
  created(e, t, l) {
    an(e, t, l, null, "created");
  },
  mounted(e, t, l) {
    an(e, t, l, null, "mounted");
  },
  beforeUpdate(e, t, l, n) {
    an(e, t, l, n, "beforeUpdate");
  },
  updated(e, t, l, n) {
    an(e, t, l, n, "updated");
  }
};
function Pr(e, t) {
  switch (e) {
    case "SELECT":
      return Ye;
    case "TEXTAREA":
      return Pe;
    default:
      switch (t) {
        case "checkbox":
          return xn;
        case "radio":
          return lo;
        default:
          return Pe;
      }
  }
}
function an(e, t, l, n, a) {
  const s = Pr(
    e.tagName,
    l.props && l.props.type
  )[a];
  s && s(e, t, l, n);
}
const Er = ["ctrl", "shift", "alt", "meta"], Or = {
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
  exact: (e, t) => Er.some((l) => e[`${l}Key`] && !t.includes(l))
}, Ve = (e, t) => {
  const l = e._withMods || (e._withMods = {}), n = t.join(".");
  return l[n] || (l[n] = ((a, ...i) => {
    for (let s = 0; s < t.length; s++) {
      const o = Or[t[s]];
      if (o && o(a, t)) return;
    }
    return e(a, ...i);
  }));
}, Ur = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Ft = (e, t) => {
  const l = e._withKeys || (e._withKeys = {}), n = t.join(".");
  return l[n] || (l[n] = ((a) => {
    if (!("key" in a))
      return;
    const i = zt(a.key);
    if (t.some(
      (s) => s === i || Ur[s] === i
    ))
      return e(a);
  }));
}, Ar = /* @__PURE__ */ tt({ patchProp: Vr }, fr);
let Ei;
function Mr() {
  return Ei || (Ei = Ru(Ar));
}
const Jl = ((...e) => {
  const t = Mr().createApp(...e), { mount: l } = t;
  return t.mount = (n) => {
    const a = Nr(n);
    if (!a) return;
    const i = t._component;
    !xe(i) && !i.render && !i.template && (i.template = a.innerHTML), a.nodeType === 1 && (a.textContent = "");
    const s = l(a, !1, Rr(a));
    return a instanceof Element && (a.removeAttribute("v-cloak"), a.setAttribute("data-v-app", "")), s;
  }, t;
});
function Rr(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Nr(e) {
  return Je(e) ? document.querySelector(e) : e;
}
const jr = ["aria-labelledby"], qr = { class: "between" }, Dr = ["id"], Bt = {
  __name: "Overlay",
  props: /* @__PURE__ */ Ze({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = ut(e, "modelValue"), l = T(), n = Zl();
    let a;
    return qa(() => {
      var i;
      (i = l.value) != null && i.open && l.value.close();
    }), Ne(
      [t, l],
      ([i, s]) => {
        s && (i && !s.open ? (a = document.activeElement, s.showModal()) : !i && s.open && s.close());
      },
      { flush: "post" }
    ), (i, s) => (d(), f("dialog", {
      ref_key: "el",
      ref: l,
      class: ze(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": ne(n),
      onClose: s[2] || (s[2] = (o) => {
        var r;
        t.value = !1, (r = ne(a)) == null || r.focus();
      }),
      onClick: s[3] || (s[3] = Ve((o) => l.value.close(), ["self"]))
    }, [
      v("div", null, [
        v("div", qr, [
          v("h2", { id: ne(n) }, m(e.title), 9, Dr),
          v("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: s[0] || (s[0] = Ve((o) => l.value.close(), ["stop"])),
            onMousedown: s[1] || (s[1] = Ve(() => {
            }, ["prevent"]))
          }, " × ", 32)
        ]),
        st(i.$slots, "default")
      ])
    ], 42, jr));
  }
}, Lr = {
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
  drafts: "پیش‌نویس‌ها",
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
  purchaseId: "شناسه خرید",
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
}, io = {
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
}, Oi = {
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
}, Gt = (e, t) => t(Lr[e] || io[e] || e, e.replace(/([a-z])([A-Z])/g, "$1 $2")), Fr = {
  "/v1/api/products/{sku}/verify": "بررسی اعتبار کد محصول",
  "/v1/api/Product/WithoutImageExcel/Download/{trackId}": "دریافت فایل محصولات بدون تصویر",
  "/v1/api/Defaults": "نمایش پیش‌فرض‌های کاتالوگ",
  "/v1/api/City/ByProvince/{provinceId}": "شهرهای استان",
  "/v1/api/Province/ByCountry/{countryId}": "استان‌های کشور",
  "/checkout/api/moderation": "صف بررسی دیدگاه‌ها",
  "/checkout/api/ratings/pending": "صف بررسی امتیازها"
};
function Br(e, t, l, n, a, i) {
  var o, r;
  const s = [];
  for (const [u, c] of Object.entries(e.paths))
    if (!(u.includes("/Me/") || u.startsWith("/my-") || u.includes("WalletTopUps") || u.includes("/Debug/") || u.includes("/Callback/") || u.startsWith("/callback/")) && !(t === "wishlist" && u !== "/admin/api/popular-wishes") && !(t === "identity" && !u.startsWith("/admin/api/sessions")) && !(t === "catalog" && !u.startsWith("/v1/") && !["products", "taxonomy"].includes(i)) && !(t === "reviews" && u !== "/checkout/api/moderation" || t === "ratings" && u !== "/checkout/api/ratings/pending") && !(t === "notification" && u !== "/v1/api/Notifications/Business" && !/^\/v1\/api\/Push\/(Counts|Send|Preferences)/.test(u)) && !(t === "integration" && !u.startsWith("/integration/")) && !(t === "payment" && u === "/v1/api/Payment") && !(t === "licensing" && (/\/licenses\/(verify|activate)$/.test(u) || !a && u.startsWith("/signing-keys/"))))
      for (const [h, p] of Object.entries(c)) {
        if (!n && h !== "get") continue;
        const g = u.replace(/^\/(v1\/api\/|admin\/api\/)?/, "").split("/").filter((j) => !j.startsWith("{")), y = g[0], b = g.at(-1), C = {
          get: u.includes("{") ? "جزئیات" : "مشاهده",
          put: "ویرایش",
          post: "ایجاد",
          delete: "حذف"
        }[h], k = l(
          Fr[u] || (Oi[b] ? (["keys", "Preferences"].includes(b) ? C + " " : "") + Oi[b] : g.length > 1 ? C + " " + ({ media: "رسانه‌های", library: "کتابخانهٔ", content: "محتوای", navigation: "منوهای", themes: "قالب‌های", home: "صفحهٔ اصلی", rollback: "بازگشت به قالب قبلی" }[b] || b) : C) + " " + (io[y] || { api: "فروشگاه", media: "رسانه" }[y] || y),
          h.toUpperCase() + " · " + g.join(" / ")
        ), P = ((o = p.requestBody) == null ? void 0 : o.content) || {}, R = ga(e, ((r = P["application/json"]) == null ? void 0 : r.schema) || {}), S = (p.parameters || []).filter(
          (j) => ["path", "query"].includes(j.in) && !(u === "/tickets/search" && j.name === "preview")
        );
        s.push({
          title: k,
          method: h,
          path: u,
          resource: y,
          params: S,
          schema: R,
          binary: !!p.requestBody && !P["application/json"],
          key: h + " " + u
        });
      }
  return s;
}
function ga(e, t) {
  return t != null && t.$ref ? e.components.schemas[t.$ref.split("/").pop()] : t;
}
function Vn(e) {
  return Array.isArray(e) ? e.map(Vn) : e && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).filter(([, t]) => t !== "" && t != null).map(([t, l]) => [t, Vn(l)])
  ) : e;
}
async function He(e, t = "get", l) {
  var s;
  const n = l instanceof File, a = await fetch(e, {
    method: t.toUpperCase(),
    cache: "no-store",
    redirect: "error",
    headers: {
      "X-Carvanak": "1",
      "Content-Type": n ? "application/octet-stream" : "application/json"
    },
    body: n ? l : l === void 0 ? void 0 : JSON.stringify(l)
  });
  if (!a.ok) {
    const o = await a.json().catch(() => ({}));
    throw Object.assign(
      new Error(o.detail || o.message || o.code || ""),
      { status: a.status }
    );
  }
  if (a.status === 204) return null;
  if (a.headers.get("content-disposition") || (s = a.headers.get("content-type")) != null && s.includes("spreadsheet")) {
    const o = document.createElement("a");
    return o.href = URL.createObjectURL(await a.blob()), o.download = "download", o.click(), setTimeout(() => URL.revokeObjectURL(o.href), 3e4), null;
  }
  const i = await a.text();
  if (!i) return null;
  try {
    return JSON.parse(i);
  } catch {
    return i;
  }
}
const zr = ["title", "disabled"], Hr = ["src"], Kr = { key: 0 }, Wr = { class: "portrait-editor" }, Jr = ["src"], Gr = ["disabled"], Xr = ["disabled"], Yr = {
  key: 0,
  role: "alert"
}, Zr = ["disabled"], ea = "/admin/api/me", Qr = {
  __name: "StaffCard",
  props: ["t", "owner"],
  setup(e) {
    const t = T(), l = T({}), n = T(!1), a = T(!1), i = T("");
    pt(async () => {
      try {
        t.value = await He(ea);
      } catch {
        i.value = e.t("بارگیری نمایه ممکن نشد.", "Could not load profile.");
      }
    });
    async function s(r) {
      const u = r.target.files[0];
      if (r.target.value = "", !u) return;
      a.value = !0, i.value = "";
      let c;
      try {
        if (u.size > 8388608 || !["image/png", "image/jpeg", "image/webp"].includes(u.type)) throw Error();
        c = await createImageBitmap(u);
        const h = document.createElement("canvas"), p = Math.min(c.width, c.height);
        h.width = h.height = 256;
        const g = h.getContext("2d");
        g.fillStyle = "#fff", g.fillRect(0, 0, 256, 256), g.drawImage(c, (c.width - p) / 2, (c.height - p) / 2, p, p, 0, 0, 256, 256), l.value.portrait = h.toDataURL("image/jpeg", 0.88).split(",")[1];
      } catch {
        i.value = e.t("تصویر معتبر تا ۸ مگابایت انتخاب کنید.", "Choose an image up to 8 MiB.");
      } finally {
        c == null || c.close(), a.value = !1;
      }
    }
    async function o() {
      if (!a.value) {
        a.value = !0;
        try {
          const r = { name: l.value.name.trim(), phone: l.value.phone.replace(/[۰-۹٠-٩]/g, (u) => u.charCodeAt(0) & 15).trim() };
          l.value.portrait !== t.value.portrait && (r.portrait = l.value.portrait), await He(ea, "put", r), t.value = await He(ea), n.value = !1;
        } catch {
          i.value = e.t("نام و شماره تماس را بررسی کنید.", "Check your details.");
        } finally {
          a.value = !1;
        }
      }
    }
    return (r, u) => {
      var c, h, p;
      return d(), f(B, null, [
        v("button", {
          class: "profile-button",
          title: i.value || e.t("نمایهٔ من", "My profile"),
          disabled: !t.value,
          onClick: u[0] || (u[0] = (g) => {
            l.value = { ...t.value }, i.value = "", n.value = !0;
          })
        }, [
          (c = t.value) != null && c.portrait ? (d(), f("img", {
            key: 0,
            class: "staff-photo",
            src: "data:image/jpeg;base64," + t.value.portrait,
            alt: ""
          }, null, 8, Hr)) : U("", !0),
          v("span", null, [
            v("b", null, m(e.t("کاروانک", "Carvanak")), 1),
            v("small", null, m((h = t.value) == null ? void 0 : h.name), 1),
            (p = t.value) != null && p.phone ? (d(), f("bdi", Kr, m(t.value.phone), 1)) : U("", !0)
          ])
        ], 8, zr),
        N(Bt, {
          modelValue: n.value,
          "onUpdate:modelValue": u[5] || (u[5] = (g) => n.value = g),
          title: e.t("نمایهٔ من", "My profile")
        }, {
          default: re(() => [
            v("form", {
              class: "staff-card-form",
              onSubmit: Ve(o, ["prevent"])
            }, [
              v("div", Wr, [
                l.value.portrait ? (d(), f("img", {
                  key: 0,
                  class: "staff-photo",
                  src: "data:image/jpeg;base64," + l.value.portrait,
                  alt: ""
                }, null, 8, Jr)) : U("", !0),
                v("input", {
                  hidden: "",
                  ref: "photoInput",
                  type: "file",
                  accept: "image/png,image/jpeg,image/webp",
                  onChange: s
                }, null, 544),
                v("button", {
                  type: "button",
                  disabled: a.value,
                  onClick: u[1] || (u[1] = (g) => r.$refs.photoInput.click())
                }, m(e.t("انتخاب عکس", "Choose photo")), 9, Gr),
                l.value.portrait ? (d(), f("button", {
                  key: 1,
                  type: "button",
                  disabled: a.value,
                  onClick: u[2] || (u[2] = (g) => l.value.portrait = "")
                }, m(e.t("حذف عکس", "Remove photo")), 9, Xr)) : U("", !0)
              ]),
              v("label", null, [
                Q(m(e.t("نام و نام خانوادگی", "Full name")), 1),
                ye(v("input", {
                  "onUpdate:modelValue": u[3] || (u[3] = (g) => l.value.name = g),
                  maxlength: "90",
                  autocomplete: "name"
                }, null, 512), [
                  [Pe, l.value.name]
                ])
              ]),
              v("label", null, [
                Q(m(e.t("شماره تماس", "Phone")), 1),
                ye(v("input", {
                  "onUpdate:modelValue": u[4] || (u[4] = (g) => l.value.phone = g),
                  type: "tel",
                  dir: "ltr",
                  maxlength: "20",
                  autocomplete: "tel"
                }, null, 512), [
                  [Pe, l.value.phone]
                ])
              ]),
              i.value ? (d(), f("p", Yr, m(i.value), 1)) : U("", !0),
              v("button", { disabled: a.value }, m(e.t("ذخیره", "Save")), 9, Zr)
            ], 32)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ], 64);
    };
  }
};
function ft(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const _r = [
  ["فروش و مالی", "Sales", "orders baskets invoices payments"],
  ["کالا و انبار", "Catalog", "products taxonomy inventory library"],
  ["ارتباط با مشتری", "Customers", "customers support messages reviews ratings"],
  ["موقعیت‌ها", "Locations", "locations provinces cities"],
  ["بازاریابی", "Marketing", "coupons referrals popular"],
  ["ویترین و محتوا", "Storefront", "navigation content themes"],
  ["مدیریت و اتصال", "Administration", "team connections licenses registry reference-integration"]
];
function ed(e, t, l, n) {
  const a = [...e.querySelectorAll("a")], i = [], s = new Set(a.filter((p) => p.hash !== "#overview"));
  let o = {};
  try {
    o = JSON.parse(localStorage.getItem(n) || "{}") || {};
  } catch {
  }
  function r() {
    try {
      localStorage.setItem(n, JSON.stringify(o));
    } catch {
    }
  }
  const u = () => {
    var g, y;
    const p = ft(t.value);
    for (const b of a) b.hidden = !ft(b.textContent + " " + b.hash + (b.hash === "#support" ? " تیکت" : "") + " " + (((y = (g = b.closest("details")) == null ? void 0 : g.querySelector("summary")) == null ? void 0 : y.textContent) || "")).includes(p);
    for (const b of i)
      b.hidden = !b.querySelector("a:not([hidden])"), b.open = p ? !b.hidden : !!o[b.dataset.group] || !!b.querySelector("[aria-current]");
    c.textContent = a.some((b) => !b.hidden) ? "" : l("بخشی پیدا نشد", "No matching section");
  };
  for (const [p, g, y] of [..._r, ["سایر", "Other", ""]]) {
    const b = [...s].filter((j) => !y || y.split(" ").includes(j.hash.slice(1)));
    if (!b.length) continue;
    const C = document.createElement("details"), k = document.createElement("summary");
    C.dataset.group = g, k.textContent = l(p, g);
    const P = document.createElement("small");
    P.className = "nav-count", P.textContent = b.length.toLocaleString(document.documentElement.lang), k.append(P), C.append(k);
    const R = /* @__PURE__ */ new Map(), S = { catalog: l("کاتالوگ", "Catalog"), customer: l("مشتریان", "Customers"), identity: l("هویت", "Identity"), content: l("محتوا", "Content") };
    for (const j of b) {
      const F = j.dataset.module || "";
      if (g === "Locations" || !S[F] || b.filter((H) => H.dataset.module === F).length < 2) {
        C.append(j);
        continue;
      }
      if (!R.has(F)) {
        const H = document.createElement("details"), X = document.createElement("summary");
        H.dataset.group = g + "-" + F, X.textContent = S[F], H.append(X), C.append(H), R.set(F, H), i.push(H), H.open = o[H.dataset.group] ?? !0, o[H.dataset.group] = H.open, X.addEventListener("click", () => {
          t.value || (o[H.dataset.group] = !H.open, r());
        });
      }
      R.get(F).append(j);
    }
    for (const j of b) s.delete(j);
    C.open = o[g] ?? i.length === 0, o[g] = C.open, k.addEventListener("click", () => {
      ft(t.value) || (o[g] = !C.open, r());
    }), i.push(C), e.append(C);
  }
  const c = document.createElement("span");
  c.className = "search-empty", c.setAttribute("role", "status"), e.append(c);
  const h = () => {
    t.value = "", u();
  };
  t.addEventListener("input", u), t.addEventListener("keydown", (p) => {
    var g;
    p.isComposing || (p.key === "Escape" && h(), p.key === "Enter" && ((g = e.querySelector("a:not([hidden])")) == null || g.click()));
  });
  for (const p of a) p.addEventListener("click", h);
  return function(g) {
    var y;
    for (const b of a)
      if (b.hash === g) {
        b.setAttribute("aria-current", "page");
        const C = b.closest("details");
        if (C) {
          C.open = !0;
          const k = (y = C.parentElement) == null ? void 0 : y.closest("details");
          k && (k.open = !0);
        }
        e.clientHeight && (e.scrollTop += b.getBoundingClientRect().top - e.getBoundingClientRect().top - e.clientHeight / 2);
      } else b.removeAttribute("aria-current");
  };
}
const td = ["for"], ld = { class: "ck-entry" }, nd = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], ad = ["disabled"], id = ["aria-label", "disabled"], sd = ["aria-label", "aria-multiselectable", "aria-busy", "id"], od = ["role", "aria-label"], ud = { key: 0 }, rd = ["id", "aria-selected", "aria-disabled", "data-active", "onClick"], dd = { "aria-hidden": "true" }, cd = {
  key: 0,
  role: "status"
}, fd = {
  key: 0,
  class: "ck-chips"
}, vd = ["disabled", "aria-label", "onClick"], md = {
  key: 1,
  "aria-live": "polite"
}, Tt = {
  __name: "ComboBox",
  props: /* @__PURE__ */ Ze({
    label: { type: String, required: !0 },
    options: { type: Array, required: !0 },
    required: Boolean,
    multiple: Boolean,
    searchable: Boolean,
    grouped: Boolean,
    clearable: Boolean,
    disabled: Boolean,
    loading: Boolean,
    max: Number,
    placeholder: { default: "انتخاب کنید" }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ Ze(["search"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = ut(e, "modelValue"), a = t, i = Zl(), s = T(), o = T(), r = T(!1), u = T(""), c = T(-1), h = ce(
      () => l.multiple ? n.value ?? [] : n.value == null ? [] : [n.value]
    ), p = ce(
      () => l.options.map(
        (J) => typeof J == "string" ? { value: J, label: J } : J
      )
    ), g = ce(
      () => new Map(p.value.map((J) => [J.value, J.label]))
    ), y = ce(
      () => p.value.map((J) => {
        const G = l.grouped ? J.group || "سایر" : "";
        return {
          item: J,
          key: G,
          term: ft(J.label + " " + G + " " + (J.keywords || ""))
        };
      })
    ), b = ce(() => {
      const J = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const G = ft(u.value);
      for (const { item: W, key: z, term: ge } of y.value)
        ge.includes(G) && (J.has(z) || J.set(z, []), J.get(z).push(W));
      let Z = 0;
      return Array.from(J, ([W, z]) => ({
        name: W,
        rows: z.map((ge) => ({ ...ge, index: Z++ }))
      }));
    }), C = ce(() => b.value.flatMap((J) => J.rows)), k = (J) => h.value.includes(J.value), P = (J) => J.disabled || !k(J) && l.multiple && l.max != null && h.value.length >= l.max, R = ce(() => C.value.filter((J) => !P(J)));
    function S(J) {
      c.value = J, Vl(
        () => {
          var G, Z;
          return (Z = (G = s.value) == null ? void 0 : G.querySelector('[data-active="true"]')) == null ? void 0 : Z.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function j() {
      var J;
      S(((J = R.value.find(k) || R.value[0]) == null ? void 0 : J.index) ?? -1);
    }
    Ne(R, () => {
      r.value && j();
    }), Ne(u, (J) => a("search", J)), Ne(
      () => l.disabled,
      (J) => {
        J && H();
      }
    );
    function F() {
      l.disabled || r.value || (r.value = !0, j());
    }
    function H() {
      r.value = !1, u.value = "", c.value = -1;
    }
    function X(J) {
      n.value = h.value.filter((G) => G !== J), o.value.focus();
    }
    function _(J) {
      !J || P(J) || (l.multiple ? (k(J) ? X(J.value) : n.value = [...h.value, J.value], u.value = "") : (n.value = J.value, H()), o.value.focus());
    }
    function le(J) {
      if (J.isComposing) return;
      if (J.key === "Backspace" && l.multiple && !u.value && h.value.length) {
        J.preventDefault(), X(h.value.at(-1));
        return;
      }
      if (J.key === "Escape" && r.value) {
        J.preventDefault(), J.stopPropagation(), H();
        return;
      }
      if (J.key === "Tab") {
        H();
        return;
      }
      if (J.key === "Enter" || !l.searchable && J.key === " ") {
        J.preventDefault(), r.value ? _(C.value[c.value]) : F();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(J.key) || l.searchable && ["Home", "End"].includes(J.key) && u.value)
        return;
      J.preventDefault();
      const G = R.value, Z = r.value;
      if (F(), !G.length) return;
      const W = G.findIndex((ge) => ge.index === c.value), z = J.key === "Home" ? 0 : J.key === "End" ? G.length - 1 : Z ? (W + (J.key === "ArrowDown" ? 1 : -1) + G.length) % G.length : J.key === "ArrowUp" ? G.length - 1 : Math.max(W, 0);
      S(G[z].index);
    }
    function me(J) {
      var G;
      !s.value.contains(J.target) && !((G = s.value.closest("dialog")) != null && G.contains(J.target)) && H();
    }
    return pt(() => document.addEventListener("pointerdown", me)), Kt(() => document.removeEventListener("pointerdown", me)), (J, G) => (d(), f("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: s,
      onFocusout: G[5] || (G[5] = (Z) => {
        s.value.contains(Z.relatedTarget) || H();
      })
    }, [
      v("label", { for: ne(i) }, m(e.label), 9, td),
      v("div", ld, [
        v("input", {
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !h.value.some((Z) => Z != null && Z !== ""),
          id: ne(i),
          "aria-expanded": r.value,
          "aria-controls": ne(i) + "-list",
          "aria-activedescendant": r.value && c.value >= 0 ? ne(i) + "-opt" + c.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: r.value ? u.value : e.multiple ? "" : g.value.get(n.value) ?? n.value ?? "",
          placeholder: r.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: le,
          onClick: F,
          onInput: G[0] || (G[0] = (Z) => {
            F(), u.value = Z.target.value;
          })
        }, null, 40, nd),
        e.clearable && h.value.length ? (d(), f("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: G[1] || (G[1] = (Z) => {
            n.value = e.multiple ? [] : null, H(), o.value.focus();
          })
        }, " × ", 8, ad)) : U("", !0),
        v("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": r.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: G[2] || (G[2] = Ve(() => {
          }, ["prevent"])),
          onClick: G[3] || (G[3] = (Z) => {
            o.value.focus(), r.value ? H() : F();
          })
        }, [...G[6] || (G[6] = [
          v("svg", {
            width: "14",
            height: "14",
            viewBox: "0 0 16 16",
            "aria-hidden": "true"
          }, [
            v("path", {
              d: "M3 6l5 5 5-5",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5"
            })
          ], -1)
        ])], 40, id)
      ]),
      ye(v("div", {
        class: "ck-list",
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: ne(i) + "-list",
        onMousedown: G[4] || (G[4] = Ve(() => {
        }, ["prevent"]))
      }, [
        (d(!0), f(B, null, de(b.value, (Z) => (d(), f("div", {
          key: Z.name,
          role: Z.name ? "group" : void 0,
          "aria-label": Z.name || void 0
        }, [
          Z.name ? (d(), f("strong", ud, m(Z.name), 1)) : U("", !0),
          (d(!0), f(B, null, de(Z.rows, (W) => (d(), f("div", {
            key: W.value,
            role: "option",
            id: ne(i) + "-opt" + W.index,
            "aria-selected": k(W),
            "aria-disabled": !!P(W),
            "data-active": c.value === W.index,
            onClick: (z) => _(W)
          }, [
            Q(m(W.label), 1),
            v("span", dd, m(k(W) ? "✓" : ""), 1)
          ], 8, rd))), 128))
        ], 8, od))), 128)),
        C.value.length ? U("", !0) : (d(), f("p", cd, m(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, sd), [
        [ul, r.value]
      ]),
      e.multiple && h.value.length ? (d(), f("div", fd, [
        (d(!0), f(B, null, de(h.value, (Z) => (d(), f("span", {
          class: "pill",
          key: Z
        }, [
          Q(m(g.value.get(Z) ?? Z), 1),
          v("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (g.value.get(Z) ?? Z),
            onClick: (W) => X(Z)
          }, " × ", 8, vd)
        ]))), 128))
      ])) : U("", !0),
      e.multiple && e.max != null ? (d(), f("small", md, m(h.value.length) + " از " + m(e.max) + " انتخاب شده", 1)) : U("", !0)
    ], 544));
  }
}, Ke = {
  __name: "SelectBox",
  setup(e) {
    const t = T(), l = ml([]), n = T(), a = T(""), i = T(!1), s = T(!1);
    let o = "";
    function r() {
      var y, b, C;
      const c = (y = t.value) == null ? void 0 : y.querySelector("select");
      if (!c) return;
      const h = Array.from(c.options, (k, P) => ({ label: k.label, value: P, disabled: k.disabled })), p = JSON.stringify(h);
      p !== o && (l.value = h, o = p), n.value = c.selectedIndex < 0 ? null : c.selectedIndex, i.value = c.disabled, s.value = c.required && !c.value;
      const g = c.closest("label");
      a.value = c.getAttribute("aria-label") || ((C = (b = g == null ? void 0 : g.firstChild) == null ? void 0 : b.textContent) == null ? void 0 : C.trim()) || c.name || "انتخاب";
    }
    function u(c) {
      const h = t.value.querySelector("select");
      h.selectedIndex = c, h.dispatchEvent(new Event("change", { bubbles: !0 })), Vl(r);
    }
    return pt(r), Is(r), (c, h) => (d(), f("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      v("span", {
        hidden: "",
        onChange: r,
        onInvalidCapture: h[0] || (h[0] = Ve((p) => {
          var g;
          return (g = t.value.querySelector("input")) == null ? void 0 : g.focus();
        }, ["prevent"]))
      }, [
        st(c.$slots, "default")
      ], 32),
      N(Tt, {
        label: a.value,
        options: l.value,
        disabled: i.value,
        required: s.value,
        searchable: l.value.length > 6,
        "model-value": n.value,
        "onUpdate:modelValue": u
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, hd = ["width", "height"], pd = ["innerHTML"], gd = ["href"], Ee = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = typeof icons > "u" ? null : icons;
    return (l, n) => (d(), f("svg", {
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
      ne(t) ? (d(), f("g", {
        key: 0,
        innerHTML: ne(t)[e.name]
      }, null, 8, pd)) : (d(), f("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, gd))
    ], 8, hd));
  }
}, yd = { class: "dt-photo" }, bd = ["src", "alt"], Ui = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, l = T(!1);
    return Ne(
      () => t.src,
      () => l.value = !1
    ), (n, a) => (d(), f("span", yd, [
      e.src && !l.value ? (d(), f("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: a[0] || (a[0] = (i) => l.value = !0)
      }, null, 40, bd)) : (d(), ve(Ee, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function kd(e, t, { search: l = "", filters: n = {}, sort: a = [], locale: i = "fa" }) {
  const s = ft(l), o = t.filter((h) => h.searchable !== !1), r = [];
  for (const { key: h, type: p } of t) {
    const g = n[h];
    if (g != null) {
      if (p === "number" || p === "date") {
        const y = p === "number" ? (b) => Number(
          String(b).replace(/[۰-۹٠-٩]/g, (C) => C.charCodeAt(0) & 15)
        ) : String;
        for (const b of ["min", "max"]) {
          if (g[b] == null || g[b] === "") continue;
          const C = y(g[b]);
          r.push(
            (k) => k[h] != null && k[h] !== "" && (b === "min" ? y(k[h]) >= C : y(k[h]) <= C)
          );
        }
      } else if (Array.isArray(g)) {
        if (g.length) {
          const y = new Set(g);
          r.push((b) => y.has(b[h]));
        }
      } else if (ft(g)) {
        const y = ft(g);
        r.push((b) => ft(b[h]).includes(y));
      }
    }
  }
  const u = s || r.length ? e.filter(
    (h) => r.every((p) => p(h)) && (!s || o.some((p) => ft(h[p.key]).includes(s)))
  ) : e;
  if (!a.length) return u;
  const c = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return u.slice().sort((h, p) => {
    for (const { key: g, desc: y } of a) {
      const b = h[g], C = p[g];
      if (b == null && C == null) continue;
      if (b == null || C == null) return b == null ? 1 : -1;
      const k = typeof b == "number" && typeof C == "number" ? b - C : c(b, C);
      if (k) return y ? -k : k;
    }
    return 0;
  });
}
function wd(e, t, l) {
  return l ? e.slice((t - 1) * l, t * l) : e;
}
function Cd(e, t, l) {
  const n = e.find((i) => i.key === t), a = l ? e.slice() : [];
  return n ? n.desc ? a.filter((i) => i.key !== t) : l ? a.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...a, { key: t, desc: !1 }];
}
function $d(e, t) {
  const l = (a) => {
    let i = String(a ?? "");
    return typeof a != "number" && /^[\s\u0000-\u001f]*[=+\-@]/.test(i) && (i = "'" + i), '"' + i.replaceAll('"', '""') + '"';
  }, n = (a) => a.map(l).join(",");
  return "\uFEFF" + [
    n(t.map((a) => a.label)),
    ...e.map((a) => n(t.map((i) => a[i.key])))
  ].join(`\r
`);
}
function sn(e, t = {}) {
  const l = e.map((i) => i.key), n = (i) => Array.isArray(i) ? [...new Set(i.filter((s) => l.includes(s)))] : [], a = n(t == null ? void 0 : t.hidden);
  return {
    order: [.../* @__PURE__ */ new Set([...n(t == null ? void 0 : t.order), ...l])],
    hidden: a.length === l.length ? [] : a,
    pin: l.includes(t == null ? void 0 : t.pin) ? t.pin : null,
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
const dl = ({ tone: e = "info", toast: t }, { slots: l, emit: n }) => {
  var a;
  return fe(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (a = l.default) == null ? void 0 : a.call(l),
      t && fe(
        "button",
        {
          type: "button",
          "aria-label": "بستن پیام",
          onClick: () => n("dismiss")
        },
        "×"
      )
    ]
  );
};
dl.props = { tone: String, toast: Boolean };
dl.emits = ["dismiss"];
const ya = ({ skeleton: e, label: t = "در حال بارگذاری" }) => fe("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  fe("span", { class: e ? "ck-hidden" : "ck-spin" }),
  fe("span", { class: e ? "ck-hidden" : "" }, t)
]);
ya.props = { skeleton: Boolean, label: String };
const Ka = ({ title: e }, { slots: t }) => {
  var l, n;
  return fe("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    fe("h3", e),
    (n = t.default) == null ? void 0 : n.call(t)
  ]);
};
Ka.props = ["title"];
const _l = ({ modelValue: e, total: t, edges: l, label: n = "صفحه‌بندی", locale: a = "fa" }, { emit: i }) => {
  const s = (r, u) => fe(
    "button",
    {
      type: "button",
      "aria-label": u || (a === "fa" ? "صفحهٔ " : "Page ") + r.toLocaleString(a),
      disabled: r < 1 || r > t || l && !!u && r === e,
      "aria-current": !u && e === r ? "page" : void 0,
      onClick: () => i("update:modelValue", r)
    },
    u ? fe("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": !0, style: { transform: ["اول", "First", "قبلی", "Previous"].includes(u) === (a === "fa") ? "rotate(180deg)" : "none" } }, [fe("path", { fill: "none", stroke: "currentColor", "stroke-width": 2, d: ["اول", "First", "آخر", "Last"].includes(u) ? "M12 6l-6 6 6 6 M19 6l-6 6 6 6" : "M15 6l-6 6 6 6" })]) : r.toLocaleString(a)
  ), o = Math.max(1, Math.min(e - 1, t - 2));
  return fe("nav", { class: "ck-pages", "aria-label": n }, [
    l && s(1, a === "fa" ? "اول" : "First"),
    s(e - 1, a === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (r, u) => s(o + u)),
    s(e + 1, a === "fa" ? "بعدی" : "Next"),
    l && s(t, a === "fa" ? "آخر" : "Last")
  ]);
};
_l.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
_l.emits = ["update:modelValue"];
const Sd = { class: "ck-search" }, xd = ["aria-label", "placeholder", "onKeydown"], so = {
  __name: "SearchBox",
  props: /* @__PURE__ */ Ze({
    label: { default: "جست‌وجو" },
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = ut(e, "modelValue"), n = T(l.value);
    let a;
    Ne(l, (r) => {
      clearTimeout(a), n.value = r;
    });
    function i() {
      clearTimeout(a), l.value = n.value;
    }
    function s() {
      n.value = "", i();
    }
    function o() {
      clearTimeout(a), a = setTimeout(i, t.delay);
    }
    return Kt(() => clearTimeout(a)), (r, u) => (d(), f("label", Sd, [
      st(r.$slots, "default"),
      ye(v("input", {
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": u[0] || (u[0] = (c) => n.value = c),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: o,
        onKeydown: [
          Ft(Ve(i, ["prevent"]), ["enter"]),
          Ft(Ve(s, ["prevent"]), ["esc"])
        ]
      }, null, 40, xd), [
        [Pe, n.value]
      ])
    ]));
  }
}, Vd = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], Id = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Be = {
  __name: "Button",
  props: {
    type: { default: "button" },
    tone: { default: "primary" },
    variant: { default: "solid" },
    size: { default: "md" },
    busy: Boolean,
    disabled: Boolean,
    iconLabel: String
  },
  setup(e) {
    return (t, l) => (d(), f("button", {
      type: e.type,
      class: ze(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (d(), f("span", Id)) : st(t.$slots, "icon", { key: 1 }),
      st(t.$slots, "default")
    ], 10, Vd));
  }
}, Zt = 864e5, Td = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), Pd = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), hl = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function zn(e) {
  const {
    month: t,
    day: l,
    year: n
  } = Object.fromEntries(
    Td.formatToParts(e * Zt).map((a) => [a.type, Number(a.value)])
  );
  return { year: n, month: t, date: l };
}
const ba = (e) => new Date(e * Zt).toISOString().slice(0, 10), on = (e) => Date.parse(e + "T00:00:00Z") / Zt;
function ta() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / Zt;
}
function Ed(e) {
  const { year: t, month: l, date: n } = zn(e);
  return hl(
    [t, String(l).padStart(2, "0"), String(n).padStart(2, "0")].join(
      "/"
    )
  );
}
function Hn(e, t = 1) {
  const l = Date.UTC(e + 621, 2, 25) / Zt;
  return l - zn(l).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const Ai = Hn(1200), Mi = Hn(1600) - 1, la = (e) => (e % 7 + 12) % 7;
function oo(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (l) => l.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function Od(e) {
  const t = oo(e);
  if (!t) return null;
  const [l, n, a] = t;
  if (l < 1200 || l > 1599 || n < 1 || n > 12 || a < 1 || a > 31) return null;
  const i = Hn(l, n) + a - 1;
  return zn(i).month === n ? i : null;
}
const Ud = { months: Pd, parts: zn, start: Hn, display: Ed, parse: Od }, uo = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * Zt);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / Zt;
  },
  display(e) {
    return hl(ba(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = oo(e);
    if (!t) return null;
    const [l, n, a] = t;
    if (l < 1e3 || n < 1 || n > 12 || a < 1 || a > 31) return null;
    const i = Date.UTC(l, n - 1, a) / Zt;
    return uo.parts(i).month === n ? i : null;
  }
}, Ad = { class: "ck-field" }, Md = ["for"], Rd = { class: "ck-date" }, Nd = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], jd = ["aria-label", "disabled"], qd = ["id"], Dd = ["aria-label"], Ld = { class: "between" }, Fd = { class: "ck-month" }, Bd = ["disabled"], zd = ["value"], Hd = ["value", "disabled"], Kd = ["value"], Wd = ["value"], Jd = ["disabled"], Gd = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], Xd = { class: "ck-actions" }, Yd = ["disabled"], In = {
  __name: "DatePicker",
  props: /* @__PURE__ */ Ze({
    label: { default: "تاریخ" },
    calendar: { default: "persian" },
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
    const t = e, l = ce(
      () => t.calendar === "gregory" ? uo : Ud
    ), n = (w) => l.value.parts(w), a = (w, I) => l.value.start(w, I), i = (w) => l.value.display(w), s = (w) => l.value.parse(w), o = ce(() => l.value.months), r = ut(e, "modelValue"), u = Zl(), c = T(), h = T(), p = T(""), g = T(""), y = T(ta()), b = T(ta()), C = ce(
      () => t.min ? Math.max(Ai, on(t.min)) : Ai
    ), k = ce(
      () => t.max ? Math.min(Mi, on(t.max)) : Mi
    ), P = ce(() => r.value ? on(r.value) : null), R = ce(() => n(y.value)), S = ce(() => a(R.value.year, R.value.month)), j = ce(
      () => R.value.month === 12 ? a(R.value.year + 1) : a(R.value.year, R.value.month + 1)
    ), F = ce(
      () => Array.from(
        { length: Math.max(0, n(k.value).year - n(C.value).year + 1) },
        (w, I) => n(C.value).year + I
      )
    );
    function H(w) {
      return w >= C.value && w <= k.value;
    }
    function X(w = "") {
      var I;
      g.value = w, (I = h.value) == null || I.setCustomValidity(w);
    }
    function _(w) {
      X(
        w == null ? p.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : H(w) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    Ne(
      [r, h, l],
      ([w]) => {
        const I = w ? on(w) : null;
        p.value = I === null ? "" : Number.isFinite(I) ? i(I) : w, w ? _(I) : X();
      },
      { immediate: !0 }
    ), Ne([C, k], () => _(s(p.value)));
    function le() {
      const w = s(p.value);
      _(w), g.value || (r.value = w === null ? "" : ba(w), w !== null && (p.value = i(w)));
    }
    function me(w) {
      H(w) && (r.value = ba(w), p.value = i(w), X(), c.value.close());
    }
    function J() {
      p.value = "", r.value = "", X(), c.value.close(), h.value.focus();
    }
    function G(w, I = !0) {
      y.value = Math.max(C.value, Math.min(k.value, w)), I && Vl(() => {
        var V;
        return (V = c.value.querySelector('[tabindex="0"]')) == null ? void 0 : V.focus();
      });
    }
    function Z() {
      b.value = ta(), c.value.showModal(), G(Number.isFinite(P.value) ? P.value : b.value);
    }
    function W(w, I, V = !1) {
      const oe = I === 12 ? a(w + 1) : a(w, I + 1);
      G(Math.min(a(w, I) + R.value.date - 1, oe - 1), V);
    }
    function z(w, I = !1) {
      const { year: V, month: oe } = n(w > 0 ? j.value : S.value - 1);
      W(V, oe, I);
    }
    function ge(w) {
      const I = y.value, V = getComputedStyle(c.value).direction === "rtl", oe = {
        ArrowLeft: V ? 1 : -1,
        ArrowRight: V ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -la(I),
        End: 6 - la(I)
      }[w.key];
      if (oe !== void 0) G(I + oe);
      else if (["PageUp", "PageDown"].includes(w.key)) {
        const Se = w.key === "PageUp" ? -1 : 1;
        w.shiftKey ? W(R.value.year + Se, R.value.month, !0) : z(Se, !0);
      } else return;
      w.preventDefault();
    }
    return (w, I) => (d(), f("div", Ad, [
      v("label", { for: ne(u) }, m(e.label), 9, Md),
      v("div", Rd, [
        ye(v("input", {
          ref_key: "input",
          ref: h,
          id: ne(u),
          "onUpdate:modelValue": I[0] || (I[0] = (V) => p.value = V),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!g.value,
          "aria-describedby": ne(u) + "hint",
          onInput: I[1] || (I[1] = (V) => X()),
          onInvalid: I[2] || (I[2] = (V) => _(s(p.value))),
          onBlur: le,
          onKeydown: [
            Ft(Ve(le, ["prevent"]), ["enter"]),
            Ft(Ve(Z, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, Nd), [
          [Pe, p.value]
        ]),
        v("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || C.value > k.value,
          onClick: Z
        }, [...I[10] || (I[10] = [
          v("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            v("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            v("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, jd)
      ]),
      v("small", {
        id: ne(u) + "hint",
        "aria-live": "polite",
        class: ze({ "ck-error": g.value })
      }, m(g.value || "سال / ماه / روز"), 11, qd),
      v("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: c,
        "aria-label": "انتخاب " + e.label,
        onClick: I[9] || (I[9] = Ve((V) => c.value.close(), ["self"]))
      }, [
        v("div", null, [
          v("div", Ld, [
            v("strong", null, m(e.label), 1),
            v("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: I[3] || (I[3] = (V) => c.value.close())
            }, " × ")
          ]),
          v("div", Fd, [
            v("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: S.value <= C.value,
              onClick: I[4] || (I[4] = (V) => z(-1))
            }, " ‹ ", 8, Bd),
            N(Ke, null, {
              default: re(() => [
                v("select", {
                  "aria-label": "ماه",
                  value: R.value.month,
                  onChange: I[5] || (I[5] = (V) => W(R.value.year, +V.target.value))
                }, [
                  (d(!0), f(B, null, de(o.value, (V, oe) => (d(), f("option", {
                    key: V,
                    value: oe + 1,
                    disabled: oe + 1 < (R.value.year === n(C.value).year ? n(C.value).month : 1) || oe + 1 > (R.value.year === n(k.value).year ? n(k.value).month : 12)
                  }, m(V), 9, Hd))), 128))
                ], 40, zd)
              ]),
              _: 1
            }),
            N(Ke, null, {
              default: re(() => [
                v("select", {
                  "aria-label": "سال",
                  value: R.value.year,
                  onChange: I[6] || (I[6] = (V) => W(+V.target.value, R.value.month))
                }, [
                  (d(!0), f(B, null, de(F.value, (V) => (d(), f("option", {
                    key: V,
                    value: V
                  }, m(ne(hl)(V)), 9, Wd))), 128))
                ], 40, Kd)
              ]),
              _: 1
            }),
            v("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: j.value > k.value,
              onClick: I[7] || (I[7] = (V) => z(1))
            }, " › ", 8, Jd)
          ]),
          v("div", {
            class: "ck-grid",
            onKeydown: ge
          }, [
            (d(), f(B, null, de(["ش", "ی", "د", "س", "چ", "پ", "ج"], (V) => v("small", { key: V }, m(V), 1)), 64)),
            (d(!0), f(B, null, de(ne(la)(S.value), (V) => (d(), f("span", {
              key: "pad" + V
            }))), 128)),
            (d(!0), f(B, null, de(j.value - S.value, (V) => (d(), f("button", {
              type: "button",
              key: V,
              "aria-label": ne(hl)(V) + " " + o.value[R.value.month - 1] + " " + ne(hl)(R.value.year),
              tabindex: S.value + V - 1 === y.value ? 0 : -1,
              disabled: !H(S.value + V - 1),
              "aria-current": S.value + V - 1 === b.value ? "date" : void 0,
              "aria-pressed": S.value + V - 1 === P.value,
              onClick: (oe) => me(S.value + V - 1)
            }, m(ne(hl)(V)), 9, Gd))), 128))
          ], 32),
          v("div", Xd, [
            v("button", {
              type: "button",
              disabled: !H(b.value),
              onClick: I[8] || (I[8] = (V) => me(b.value))
            }, " امروز", 8, Yd),
            e.required ? U("", !0) : (d(), f("button", {
              key: 0,
              type: "button",
              onClick: J
            }, " پاک کردن "))
          ])
        ])
      ], 8, Dd)
    ]));
  }
}, Zd = { class: "ck-field" }, Qd = ["for"], _d = ["aria-required", "id", "aria-describedby", "aria-invalid"], ec = ["value"], tc = ["aria-required", "id", "aria-describedby", "aria-invalid"], lc = ["aria-required", "id", "aria-describedby", "aria-invalid"], nc = ["id"], ac = { key: 0 }, Fe = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ Ze({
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
    const t = ut(e, "modelValue"), l = Zl();
    return (n, a) => (d(), f("div", Zd, [
      v("label", { for: ne(l) }, m(e.label), 9, Qd),
      e.options ? (d(), ve(Ke, { key: 0 }, {
        default: re(() => [
          ye(v("select", Yt(n.$attrs, {
            "aria-required": !!n.$attrs.required || n.$attrs.required === "",
            id: ne(l),
            "onUpdate:modelValue": a[0] || (a[0] = (i) => t.value = i),
            "aria-describedby": ne(l) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (d(!0), f(B, null, de(e.options, (i) => (d(), f("option", {
              key: i,
              value: i
            }, m(i), 9, ec))), 128))
          ], 16, _d), [
            [Ye, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? ye((d(), f("textarea", Yt({ key: 1 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: ne(l),
        "onUpdate:modelValue": a[1] || (a[1] = (i) => t.value = i),
        "aria-describedby": ne(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, tc)), [
        [Pe, t.value]
      ]) : ye((d(), f("input", Yt({ key: 2 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: ne(l),
        "onUpdate:modelValue": a[2] || (a[2] = (i) => t.value = i),
        "aria-describedby": ne(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, lc)), [
        [ao, t.value]
      ]),
      v("small", {
        id: ne(l) + "-hint",
        class: ze({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        Q(m(e.error || e.help), 1),
        e.counter && !e.error && n.$attrs.maxlength ? (d(), f("span", ac, m(String(t.value ?? "").length) + " از " + m(n.$attrs.maxlength) + " نویسه", 1)) : U("", !0)
      ], 10, nc)
    ]));
  }
}), ic = {
  key: 0,
  role: "group",
  class: "inline-filters",
  "aria-label": "فیلتر ستون‌ها"
}, sc = { key: 1 }, oc = { class: "row" }, uc = {
  __name: "TableFilters",
  props: /* @__PURE__ */ Ze({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ Ze(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = ut(e, "modelValue"), a = t, i = T({});
    Ne(n, (o) => {
      o && (i.value = Object.fromEntries(
        l.columns.map((r) => [
          r.key,
          JSON.parse(
            JSON.stringify(
              l.filters[r.key] ?? (r.options ? [] : ["number", "date"].includes(r.type) ? {} : "")
            )
          )
        ])
      ));
    });
    function s() {
      const o = {};
      for (const [r, u] of Object.entries(i.value))
        u != null && (typeof u == "object" ? Object.values(u).some((c) => c != null && c !== "") : String(u).trim()) && (o[r] = u);
      a("apply", o), n.value = !1;
    }
    return (o, r) => n.value ? (d(), f("div", ic, [
      n.value ? (d(), f("form", {
        key: 0,
        class: "dt-form",
        onSubmit: Ve(s, ["prevent"])
      }, [
        (d(!0), f(B, null, de(e.columns, (u) => (d(), f(B, {
          key: u.key
        }, [
          u.options ? (d(), ve(Tt, {
            key: 0,
            modelValue: i.value[u.key],
            "onUpdate:modelValue": (c) => i.value[u.key] = c,
            label: u.label,
            options: u.options,
            searchable: "",
            multiple: "",
            clearable: ""
          }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : u.type === "date" || u.type === "number" ? (d(), f("fieldset", sc, [
            v("legend", null, m(u.label), 1),
            u.type === "date" ? (d(), f(B, { key: 0 }, [
              N(In, {
                label: "از تاریخ",
                modelValue: i.value[u.key].min,
                "onUpdate:modelValue": (c) => i.value[u.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              N(In, {
                label: "تا تاریخ",
                min: i.value[u.key].min,
                modelValue: i.value[u.key].max,
                "onUpdate:modelValue": (c) => i.value[u.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64)) : (d(), f(B, { key: 1 }, [
              N(Fe, {
                label: "حداقل",
                type: "number",
                step: "any",
                modelValue: i.value[u.key].min,
                "onUpdate:modelValue": (c) => i.value[u.key].min = c
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              N(Fe, {
                label: "حداکثر",
                type: "number",
                step: "any",
                min: i.value[u.key].min,
                modelValue: i.value[u.key].max,
                "onUpdate:modelValue": (c) => i.value[u.key].max = c
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64))
          ])) : (d(), ve(Fe, {
            key: 2,
            label: u.label,
            modelValue: i.value[u.key],
            "onUpdate:modelValue": (c) => i.value[u.key] = c
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        v("div", oc, [
          N(Be, { type: "submit" }, {
            default: re(() => [...r[1] || (r[1] = [
              Q("اعمال فیلتر", -1)
            ])]),
            _: 1
          }),
          N(Be, {
            variant: "ghost",
            onClick: r[0] || (r[0] = (u) => {
              a("apply", {}), n.value = !1;
            })
          }, {
            default: re(() => [...r[2] || (r[2] = [
              Q("پاک کردن همه", -1)
            ])]),
            _: 1
          })
        ])
      ], 32)) : U("", !0)
    ])) : U("", !0);
  }
}, rc = ["data-view", "data-density"], dc = { class: "dt-head" }, cc = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, fc = ["title", "aria-label", "aria-pressed", "onClick"], vc = {
  key: 0,
  class: "dt-tools dt-primary"
}, mc = { key: 0 }, hc = ["aria-expanded"], pc = {
  key: 2,
  class: "inline-config",
  role: "group",
  "aria-label": "تنظیمات نمایش"
}, gc = { class: "dt-form" }, yc = { key: 0 }, bc = { key: 1 }, kc = ["checked", "disabled", "onChange"], wc = ["aria-pressed", "aria-label", "onClick"], Cc = ["disabled", "aria-label", "onClick"], $c = ["disabled", "aria-label", "onClick"], Sc = { key: 2 }, xc = {
  key: 3,
  class: "dt-tools"
}, Vc = ["onClick"], Ic = {
  key: 4,
  class: "dt-tools dt-selection"
}, Tc = {
  key: 5,
  class: "dt-cardtools"
}, Pc = { key: 0 }, Ec = ["disabled", "checked", "indeterminate"], Oc = ["value"], Uc = ["onClick"], Ac = {
  key: 6,
  class: "dt-records"
}, Mc = { class: "dt-record-top" }, Rc = ["type", "name", "aria-label", "checked", "onChange"], Nc = { class: "dt-record-title" }, jc = ["aria-expanded", "onClick"], qc = {
  key: 1,
  class: "dt-description"
}, Dc = ["aria-label", "aria-busy"], Lc = ["aria-label"], Fc = {
  key: 0,
  style: { width: "48px" }
}, Bc = {
  key: 1,
  style: { width: "48px" }
}, zc = {
  key: 0,
  scope: "col"
}, Hc = ["disabled", "checked", "indeterminate"], Kc = {
  key: 1,
  class: "ck-hidden"
}, Wc = {
  key: 1,
  scope: "col"
}, Jc = ["aria-sort"], Gc = ["onClick", "title"], Xc = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], Yc = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, Zc = { key: 0 }, Qc = { key: 0 }, _c = ["type", "name", "aria-label", "checked", "onChange"], ef = { key: 1 }, tf = ["aria-label", "aria-expanded", "onClick"], lf = {
  key: 2,
  class: "dt-actions"
}, nf = { key: 0 }, af = ["colspan"], sf = {
  key: 8,
  class: "dt-message"
}, of = {
  key: 9,
  class: "dt-message"
}, uf = {
  key: 10,
  class: "dt-message"
}, rf = {
  key: 11,
  class: "dt-foot"
}, df = {
  key: 0,
  class: "page-size"
}, cf = ["value"], ff = { "aria-live": "polite" }, Tl = {
  __name: "DataTable",
  props: /* @__PURE__ */ Ze({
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
  emits: /* @__PURE__ */ Ze(["retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const l = e, n = t, a = ut(e, "selected"), i = ce(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), s = T(!1), o = Zl(), r = T(1), u = T(l.sizes[0]), c = T(""), h = T({}), p = T([]), g = T(/* @__PURE__ */ new Set()), y = T(!1), b = T(!1), C = ml({ rows: [], total: 0 }), k = T(!1), P = T(!1), R = T(0), S = ce(() => l.loading || k.value), j = ce(
      () => l.error || (P.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), F = (ae) => ae.toLocaleString(l.locale), H = (ae) => ae[l.rowKey], X = ce(
      () => l.columns.filter((ae) => ae.filterable !== !1)
    ), _ = ce((ae) => {
      const K = {
        locale: l.locale,
        search: i.value.search ? c.value : "",
        sort: i.value.sort ? p.value : [],
        filters: i.value.filters ? { ...h.value } : {}
      };
      return ae && ae.search === K.search && ae.locale === K.locale && JSON.stringify(ae.sort) === JSON.stringify(K.sort) && JSON.stringify(ae.filters) === JSON.stringify(K.filters) ? ae : K;
    }), le = ce(() => i.value.pagination ? u.value : 0);
    Ne(
      [_, le],
      () => {
        r.value = 1, g.value.clear();
      },
      { flush: "sync" }
    ), Ne(
      () => l.sizes,
      (ae) => {
        ae.includes(u.value) || (u.value = ae[0]);
      }
    ), Ne(
      () => i.value.selection,
      () => a.value = []
    ), Ne(
      () => i.value.multiSort,
      (ae) => {
        ae || (p.value = p.value.slice(0, 1));
      }
    );
    const me = ce(
      () => l.loadPage ? C.value.rows : kd(l.rows, l.columns, _.value)
    ), J = ce(
      () => l.loadPage ? C.value.total : me.value.length
    ), G = ce(
      () => le.value ? Math.max(1, Math.ceil(J.value / le.value)) : 1
    );
    Ne([r], () => g.value.clear()), Ne(G, (ae) => {
      r.value > ae && (r.value = ae);
    });
    const Z = ce(
      () => l.loadPage ? me.value : wd(me.value, r.value, le.value)
    );
    Ne(Z, (ae) => n("visible", ae), { immediate: !0 }), Ne(
      [() => l.loadPage, _, r, le, R],
      async ([ae, K, M, we], Ge, Ot) => {
        if (k.value = !1, P.value = !1, !ae) return;
        const De = new AbortController();
        Ot(() => De.abort()), k.value = !0;
        try {
          const Xe = await ae(
            {
              ...K,
              sort: JSON.parse(JSON.stringify(K.sort)),
              filters: JSON.parse(JSON.stringify(K.filters)),
              page: M,
              size: we
            },
            De.signal
          );
          if (De.signal.aborted) return;
          if (!Array.isArray(Xe.rows) || !Number.isSafeInteger(Xe.total) || Xe.total < 0)
            throw Error("Invalid page");
          C.value = Xe, n("loaded", Xe.total);
        } catch (Xe) {
          De.signal.aborted || (P.value = !0, n("load-error", Xe));
        } finally {
          De.signal.aborted || (k.value = !1);
        }
      },
      { immediate: !0 }
    );
    function W() {
      R.value++, n("retry");
    }
    const z = ce(() => new Set(a.value)), ge = ce(
      () => Z.value.filter((ae) => z.value.has(H(ae))).length
    );
    function w(ae) {
      const K = new Set(a.value);
      for (const M of Z.value)
        ae ? K.add(H(M)) : K.delete(H(M));
      a.value = [...K];
    }
    function I(ae, K) {
      const M = H(ae);
      a.value = i.value.selection === "single" ? [M] : K ? [...a.value, M] : a.value.filter((we) => we !== M);
    }
    function V(ae) {
      g.value.has(ae) ? g.value.delete(ae) : g.value.add(ae);
    }
    const oe = ce(
      () => l.storageKey && i.value.persist ? "ck:table:1:" + l.storageKey : null
    ), Se = T(!0);
    function je() {
      try {
        return oe.value ? JSON.parse(localStorage.getItem(oe.value)) : null;
      } catch {
        return Se.value = !1, null;
      }
    }
    const pe = je();
    l.sizes.includes(pe == null ? void 0 : pe.size) && (u.value = pe.size);
    const D = T(sn(l.columns, pe));
    Ne(oe, () => {
      Se.value = !0;
      const ae = je();
      D.value = sn(l.columns, ae), u.value = l.sizes.includes(ae == null ? void 0 : ae.size) ? ae.size : l.sizes[0];
    }), Ne(
      () => l.columns,
      (ae) => D.value = sn(ae, D.value)
    );
    const se = T(!1);
    Ne(
      [D, u, se],
      ([ae, K, M]) => {
        if (oe.value && !M)
          try {
            localStorage.setItem(oe.value, JSON.stringify({ ...ae, size: K })), Se.value = !0;
          } catch {
            Se.value = !1;
          }
      },
      { deep: !0 }
    );
    const Me = ce(
      () => ["density", "hide", "reorder", "pin"].some((ae) => i.value[ae])
    ), Re = ce(() => new Map(l.columns.map((ae) => [ae.key, ae]))), gt = ce(() => i.value.pin ? D.value.pin : null), We = ce(() => (i.value.reorder ? D.value.order : [...Re.value.keys()]).filter((K) => !i.value.hide || !D.value.hidden.includes(K)).map((K) => Re.value.get(K)).sort((K, M) => +(M.key === gt.value) - +(K.key === gt.value))), wt = ce(
      () => +!!i.value.selection + +!!i.value.details + +!!i.value.actions
    );
    function $(ae, K) {
      const M = D.value.order;
      M.splice(ae + K, 0, ...M.splice(ae, 1));
    }
    function E(ae) {
      return i.value.resize ? D.value.widths[ae.key] : ae.width || 150;
    }
    function q(ae, K) {
      D.value.widths[ae.key] = Math.max(100, Math.min(600, K));
    }
    function x(ae) {
      return getComputedStyle(ae).direction === "rtl";
    }
    function O(ae, K) {
      const M = ae.currentTarget, we = x(M) ? -1 : 1, Ge = E(K), Ot = ae.clientX;
      M.setPointerCapture(ae.pointerId), se.value = !0, M.onpointermove = (De) => q(K, Ge + we * (De.clientX - Ot)), M.onlostpointercapture = () => {
        M.onpointermove = null, se.value = !1;
      };
    }
    function A(ae) {
      return _.value.sort.find((K) => K.key === ae.key);
    }
    function Y(ae, K) {
      p.value = Cd(
        p.value,
        ae.key,
        i.value.multiSort && (K.shiftKey || s.value)
      );
    }
    function L() {
      const ae = $d(
        l.loadPage ? Z.value : me.value,
        We.value.filter((M) => M.exportable !== !1)
      ), K = document.createElement("a");
      K.href = URL.createObjectURL(
        new Blob([ae], { type: "text/csv;charset=utf-8" })
      ), K.download = l.title + ".csv", K.click(), setTimeout(() => URL.revokeObjectURL(K.href), 1e3);
    }
    const ie = T(), te = T(!1), he = T(""), ue = T(!1), be = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, ee = ce(
      () => l.views.includes(he.value) ? he.value : te.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let ke;
    pt(() => {
      l.views.length > 1 && (ke = new ResizeObserver(
        ([ae]) => te.value = ae.contentRect.width < 580
      ), ke.observe(ie.value));
    }), Kt(() => ke == null ? void 0 : ke.disconnect());
    const Te = ce(() => l.imageKey && i.value.images !== !1), Ie = T("");
    return (ae, K) => (d(), f("section", {
      ref_key: "host",
      ref: ie,
      class: ze(["dt", { "dt-more": ue.value }]),
      "data-view": ee.value,
      "data-density": i.value.density ? D.value.density : "normal"
    }, [
      v("div", dc, [
        v("h2", null, [
          Q(m(e.title) + " ", 1),
          v("small", null, m(F(J.value)), 1)
        ]),
        e.views.length > 1 ? (d(), f("div", cc, [
          (d(!0), f(B, null, de(e.views, (M) => (d(), f("button", {
            type: "button",
            key: M,
            title: be[M][0],
            "aria-label": be[M][0],
            "aria-pressed": ee.value === M,
            onClick: (we) => he.value = M
          }, [
            N(Ee, {
              name: be[M][1],
              size: 17
            }, null, 8, ["name"]),
            v("span", null, m(be[M][0]), 1)
          ], 8, fc))), 128))
        ])) : U("", !0),
        st(ae.$slots, "toolbar")
      ]),
      i.value.search || i.value.filters || Me.value || i.value.csv || i.value.multiSort && i.value.sort ? (d(), f("div", vc, [
        i.value.search ? (d(), ve(so, {
          key: 0,
          delay: e.delay,
          modelValue: c.value,
          "onUpdate:modelValue": K[0] || (K[0] = (M) => c.value = M),
          label: "جست‌وجو در " + e.title
        }, {
          default: re(() => [
            N(Ee, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["delay", "modelValue", "label"])) : U("", !0),
        i.value.filters ? (d(), ve(Be, {
          key: 1,
          size: "sm",
          variant: "outline",
          "aria-expanded": b.value,
          onClick: K[1] || (K[1] = (M) => {
            b.value = !b.value, y.value = !1, ue.value = !1;
          })
        }, {
          default: re(() => [
            N(Ee, {
              name: "funnel",
              size: 16
            }),
            K[19] || (K[19] = Q("فیلتر ", -1)),
            Object.keys(h.value).length ? (d(), f("span", mc, m(F(Object.keys(h.value).length)), 1)) : U("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : U("", !0),
        Me.value || i.value.csv || i.value.sort && i.value.multiSort ? (d(), f("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": ue.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: K[2] || (K[2] = (M) => {
            ue.value = !ue.value, y.value = !1, b.value = !1;
          })
        }, [
          N(Ee, { name: "ellipsis" })
        ], 8, hc)) : U("", !0),
        i.value.sort && i.value.multiSort ? ye((d(), ve(Be, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": s.value,
          size: "sm",
          variant: s.value ? "soft" : "outline",
          onClick: K[3] || (K[3] = (M) => s.value = !s.value)
        }, {
          default: re(() => [
            N(Ee, {
              name: "list-filter",
              size: 16
            }),
            K[20] || (K[20] = Q("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [ul, ue.value]
        ]) : U("", !0),
        Me.value ? ye((d(), ve(Be, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": y.value,
          onClick: K[4] || (K[4] = (M) => {
            y.value = !y.value, b.value = !1;
          })
        }, {
          default: re(() => [
            N(Ee, {
              name: "sliders-horizontal",
              size: 16
            }),
            K[21] || (K[21] = Q("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [ul, ue.value]
        ]) : U("", !0),
        i.value.csv ? ye((d(), ve(Be, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: S.value || !!j.value || !Z.value.length,
          onClick: L
        }, {
          default: re(() => [
            N(Ee, {
              name: "download",
              size: 16
            }),
            Q(m(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [ul, ue.value]
        ]) : U("", !0)
      ])) : U("", !0),
      i.value.filters ? (d(), ve(uc, {
        key: 1,
        modelValue: b.value,
        "onUpdate:modelValue": K[5] || (K[5] = (M) => b.value = M),
        columns: X.value,
        filters: h.value,
        onApply: K[6] || (K[6] = (M) => h.value = M)
      }, null, 8, ["modelValue", "columns", "filters"])) : U("", !0),
      y.value ? (d(), f("div", pc, [
        v("div", gc, [
          i.value.density ? (d(), f("label", yc, [
            K[23] || (K[23] = Q("تراکم ردیف‌ها ", -1)),
            N(Ke, null, {
              default: re(() => [
                ye(v("select", {
                  "onUpdate:modelValue": K[7] || (K[7] = (M) => D.value.density = M)
                }, [...K[22] || (K[22] = [
                  v("option", { value: "compact" }, "فشرده", -1),
                  v("option", { value: "normal" }, "معمولی", -1),
                  v("option", { value: "comfortable" }, "باز", -1)
                ])], 512), [
                  [Ye, D.value.density]
                ])
              ]),
              _: 1
            })
          ])) : U("", !0),
          i.value.pin ? (d(), f("p", bc, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : U("", !0),
          (d(!0), f(B, null, de(D.value.order, (M, we) => {
            var Ge, Ot;
            return d(), f("div", {
              class: "dt-config",
              key: M
            }, [
              v("label", null, [
                i.value.hide ? (d(), f("input", {
                  key: 0,
                  type: "checkbox",
                  checked: !D.value.hidden.includes(M),
                  disabled: We.value.length === 1 && We.value[0].key === M,
                  onChange: (De) => D.value.hidden = De.target.checked ? D.value.hidden.filter((Xe) => Xe !== M) : [...D.value.hidden, M]
                }, null, 40, kc)) : U("", !0),
                Q(m((Ge = Re.value.get(M)) == null ? void 0 : Ge.label), 1)
              ]),
              i.value.pin ? (d(), f("button", {
                key: 0,
                type: "button",
                "aria-pressed": D.value.pin === M,
                "aria-label": "ثابت کردن " + ((Ot = Re.value.get(M)) == null ? void 0 : Ot.label),
                onClick: (De) => D.value.pin = D.value.pin === M ? null : M
              }, m(D.value.pin === M ? "آزاد" : "ثابت"), 9, wc)) : U("", !0),
              i.value.reorder ? (d(), f(B, { key: 1 }, [
                v("button", {
                  type: "button",
                  disabled: we === 0,
                  "aria-label": "بالا " + M,
                  onClick: (De) => $(we, -1)
                }, " ↑", 8, Cc),
                v("button", {
                  type: "button",
                  disabled: we === D.value.order.length - 1,
                  "aria-label": "پایین " + M,
                  onClick: (De) => $(we, 1)
                }, " ↓ ", 8, $c)
              ], 64)) : U("", !0)
            ]);
          }), 128)),
          Se.value ? U("", !0) : (d(), f("p", Sc, "ذخیرهٔ محلی در دسترس نیست.")),
          N(Be, {
            variant: "outline",
            onClick: K[8] || (K[8] = (M) => {
              D.value = ne(sn)(l.columns), u.value = e.sizes[0];
            })
          }, {
            default: re(() => [...K[24] || (K[24] = [
              Q("بازنشانی نمایش", -1)
            ])]),
            _: 1
          }),
          N(Be, {
            onClick: K[9] || (K[9] = (M) => y.value = !1)
          }, {
            default: re(() => [...K[25] || (K[25] = [
              Q("پایان", -1)
            ])]),
            _: 1
          })
        ])
      ])) : U("", !0),
      Object.keys(_.value.filters).length ? (d(), f("div", xc, [
        (d(!0), f(B, null, de(Object.keys(_.value.filters), (M) => {
          var we;
          return d(), f("button", {
            type: "button",
            class: "pill",
            key: M,
            onClick: (Ge) => delete h.value[M]
          }, m((we = Re.value.get(M)) == null ? void 0 : we.label) + " × ", 9, Vc);
        }), 128))
      ])) : U("", !0),
      a.value.length && i.value.selection ? (d(), f("div", Ic, [
        v("strong", null, m(F(a.value.length)) + " انتخاب", 1),
        i.value.bulk && !S.value && !j.value ? st(ae.$slots, "bulk", {
          key: 0,
          ids: a.value
        }) : U("", !0),
        v("button", {
          type: "button",
          onClick: K[10] || (K[10] = (M) => a.value = [])
        }, "لغو انتخاب")
      ])) : U("", !0),
      ee.value !== "table" ? (d(), f("div", Tc, [
        i.value.selection === "multiple" ? (d(), f("label", Pc, [
          v("input", {
            type: "checkbox",
            disabled: S.value || !!j.value || !Z.value.length,
            checked: !!Z.value.length && ge.value === Z.value.length,
            indeterminate: ge.value > 0 && ge.value < Z.value.length,
            onChange: K[11] || (K[11] = (M) => w(M.target.checked))
          }, null, 40, Ec),
          K[26] || (K[26] = Q(" انتخاب صفحه", -1))
        ])) : U("", !0),
        i.value.sort ? (d(), ve(Ke, { key: 1 }, {
          default: re(() => [
            ye(v("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": K[12] || (K[12] = (M) => Ie.value = M),
              onChange: K[13] || (K[13] = (M) => {
                Ie.value ? Y(Re.value.get(Ie.value), M) : p.value = [], Ie.value = "";
              })
            }, [
              K[27] || (K[27] = v("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (d(!0), f(B, null, de(We.value.filter((M) => M.sortable !== !1), (M) => (d(), f("option", {
                key: M.key,
                value: M.key
              }, m(M.label) + " " + m(A(M) ? A(M).desc ? "↓" : "↑" : ""), 9, Oc))), 128))
            ], 544), [
              [Ye, Ie.value]
            ])
          ]),
          _: 1
        })) : U("", !0),
        (d(!0), f(B, null, de(_.value.sort, (M) => (d(), f("button", {
          key: M.key,
          type: "button",
          class: "pill",
          onClick: (we) => Y(Re.value.get(M.key), we)
        }, m(Re.value.get(M.key).label) + " " + m(M.desc ? "↓" : "↑"), 9, Uc))), 128)),
        _.value.sort.length ? (d(), f("button", {
          key: 2,
          type: "button",
          onClick: K[14] || (K[14] = (M) => p.value = [])
        }, " پاک کردن ترتیب ")) : U("", !0)
      ])) : U("", !0),
      ee.value !== "table" && !S.value && !j.value && Z.value.length ? (d(), f("div", Ac, [
        (d(!0), f(B, null, de(Z.value, (M) => (d(), f("article", {
          key: H(M),
          class: ze({ "dt-chosen": z.value.has(H(M)) })
        }, [
          v("div", Mc, [
            i.value.selection ? (d(), f("input", {
              key: 0,
              type: i.value.selection === "single" ? "radio" : "checkbox",
              name: ne(o),
              "aria-label": "انتخاب " + H(M),
              checked: z.value.has(H(M)),
              onChange: (we) => I(M, we.target.checked)
            }, null, 40, Rc)) : U("", !0),
            Te.value ? (d(), ve(Ui, {
              key: 1,
              src: M[e.imageKey],
              alt: M[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : U("", !0),
            v("div", Nc, [
              st(ae.$slots, "heading", { row: M }, () => [
                v("bdi", null, m(M[We.value[0].key]), 1)
              ])
            ]),
            i.value.actions ? st(ae.$slots, "actions", {
              key: 2,
              row: M
            }) : U("", !0)
          ]),
          v("dl", null, [
            (d(!0), f(B, null, de(We.value.slice(1), (we) => (d(), f("div", {
              key: we.key
            }, [
              v("dt", null, m(we.label), 1),
              v("dd", null, [
                st(ae.$slots, "cell-" + we.key, {
                  row: M,
                  value: M[we.key]
                }, () => [
                  v("bdi", null, m(we.format ? we.format(M[we.key]) : M[we.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          i.value.details ? (d(), f("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": g.value.has(H(M)),
            onClick: (we) => V(H(M))
          }, [
            Q(m(g.value.has(H(M)) ? "بستن جزئیات" : "جزئیات"), 1),
            N(Ee, {
              name: "chevron-down",
              size: 15
            })
          ], 8, jc)) : U("", !0),
          i.value.details && g.value.has(H(M)) ? (d(), f("div", qc, [
            st(ae.$slots, "details", { row: M })
          ])) : U("", !0)
        ], 2))), 128))
      ])) : U("", !0),
      ee.value === "table" ? (d(), f("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": S.value
      }, [
        v("table", {
          "aria-label": e.title,
          class: ze({ "dt-sticky": i.value.sticky }),
          style: Xt({
            width: We.value.reduce((M, we) => M + E(we), wt.value * 48 + (i.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          v("colgroup", null, [
            i.value.selection ? (d(), f("col", Fc)) : U("", !0),
            i.value.details ? (d(), f("col", Bc)) : U("", !0),
            (d(!0), f(B, null, de(We.value, (M) => (d(), f("col", {
              key: M.key,
              style: Xt({ width: E(M) + "px" })
            }, null, 4))), 128)),
            i.value.actions ? (d(), f("col", {
              key: 2,
              style: Xt({ width: e.actionWidth + "px" })
            }, null, 4)) : U("", !0)
          ]),
          v("thead", null, [
            v("tr", null, [
              i.value.selection ? (d(), f("th", zc, [
                i.value.selection === "multiple" ? (d(), f("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: S.value || !!j.value || !Z.value.length,
                  checked: !!Z.value.length && ge.value === Z.value.length,
                  indeterminate: ge.value > 0 && ge.value < Z.value.length,
                  onChange: K[15] || (K[15] = (M) => w(M.target.checked))
                }, null, 40, Hc)) : (d(), f("span", Kc, "انتخاب"))
              ])) : U("", !0),
              i.value.details ? (d(), f("th", Wc, [...K[28] || (K[28] = [
                v("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : U("", !0),
              (d(!0), f(B, null, de(We.value, (M) => {
                var we;
                return d(), f("th", {
                  key: M.key,
                  scope: "col",
                  class: ze({ "dt-pin": gt.value === M.key }),
                  "aria-sort": A(M) && ((we = _.value.sort[0]) == null ? void 0 : we.key) === M.key ? A(M).desc ? "descending" : "ascending" : void 0
                }, [
                  i.value.sort && M.sortable !== !1 ? (d(), f("button", {
                    key: 0,
                    type: "button",
                    onClick: (Ge) => Y(M, Ge),
                    title: i.value.multiSort ? "با Shift چند ستون را مرتب کنید" : M.label
                  }, [
                    Q(m(M.label) + " ", 1),
                    v("span", null, m(A(M) ? A(M).desc ? "↓" : "↑" : "") + m(A(M) && p.value.length > 1 ? F(p.value.indexOf(A(M)) + 1) : ""), 1)
                  ], 8, Gc)) : (d(), f(B, { key: 1 }, [
                    Q(m(M.label), 1)
                  ], 64)),
                  i.value.resize && M.resizable !== !1 ? (d(), f("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + M.label,
                    "aria-valuenow": E(M),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Ve((Ge) => O(Ge, M), ["prevent"]),
                    onKeydown: [
                      Ft(Ve((Ge) => q(M, E(M) + (x(Ge.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      Ft(Ve((Ge) => q(M, E(M) + (x(Ge.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, Xc)) : U("", !0)
                ], 10, Jc);
              }), 128)),
              i.value.actions ? (d(), f("th", Yc, [...K[29] || (K[29] = [
                v("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : U("", !0)
            ])
          ]),
          !S.value && !j.value ? (d(), f("tbody", Zc, [
            (d(!0), f(B, null, de(Z.value, (M) => (d(), f(B, {
              key: H(M)
            }, [
              v("tr", {
                class: ze({ "dt-chosen": z.value.has(H(M)) })
              }, [
                i.value.selection ? (d(), f("td", Qc, [
                  v("input", {
                    type: i.value.selection === "single" ? "radio" : "checkbox",
                    name: ne(o),
                    "aria-label": "انتخاب " + H(M),
                    checked: z.value.has(H(M)),
                    onChange: (we) => I(M, we.target.checked)
                  }, null, 40, _c)
                ])) : U("", !0),
                i.value.details ? (d(), f("td", ef, [
                  v("button", {
                    type: "button",
                    "aria-label": "جزئیات " + H(M),
                    "aria-expanded": g.value.has(H(M)),
                    onClick: (we) => V(H(M))
                  }, [
                    N(Ee, {
                      name: g.value.has(H(M)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, tf)
                ])) : U("", !0),
                (d(!0), f(B, null, de(We.value, (we) => (d(), f("td", {
                  key: we.key,
                  class: ze({ "dt-pin": gt.value === we.key })
                }, [
                  Te.value && we.key === We.value[0].key ? (d(), ve(Ui, {
                    key: 0,
                    src: M[e.imageKey],
                    alt: M[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : U("", !0),
                  st(ae.$slots, "cell-" + we.key, {
                    row: M,
                    value: M[we.key]
                  }, () => [
                    v("bdi", null, m(we.format ? we.format(M[we.key]) : M[we.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                i.value.actions ? (d(), f("td", lf, [
                  st(ae.$slots, "actions", { row: M })
                ])) : U("", !0)
              ], 2),
              i.value.details && g.value.has(H(M)) ? (d(), f("tr", nf, [
                v("td", {
                  colspan: We.value.length + wt.value
                }, [
                  st(ae.$slots, "details", { row: M })
                ], 8, af)
              ])) : U("", !0)
            ], 64))), 128))
          ])) : U("", !0)
        ], 14, Lc)
      ], 8, Dc)) : U("", !0),
      S.value ? (d(), f("div", sf, [
        N(ne(ya), { skeleton: "" }),
        N(ne(ya))
      ])) : j.value ? (d(), f("div", of, [
        N(ne(dl), { tone: "danger" }, {
          default: re(() => [
            Q(m(j.value), 1)
          ]),
          _: 1
        }),
        N(Be, {
          size: "sm",
          onClick: W
        }, {
          default: re(() => [...K[30] || (K[30] = [
            Q("تلاش مجدد", -1)
          ])]),
          _: 1
        })
      ])) : Z.value.length ? U("", !0) : (d(), f("div", uf, [
        N(ne(Ka), { title: "نتیجه‌ای پیدا نشد" }, {
          default: re(() => [
            c.value || Object.keys(_.value.filters).length ? (d(), ve(Be, {
              key: 0,
              variant: "soft",
              onClick: K[16] || (K[16] = (M) => {
                h.value = {}, c.value = "";
              })
            }, {
              default: re(() => [...K[31] || (K[31] = [
                Q("پاک کردن فیلترها", -1)
              ])]),
              _: 1
            })) : U("", !0)
          ]),
          _: 1
        })
      ])),
      i.value.pagination ? (d(), f("div", rf, [
        i.value.size ? (d(), f("label", df, [
          K[32] || (K[32] = Q("ردیف ", -1)),
          N(Ke, null, {
            default: re(() => [
              ye(v("select", {
                "onUpdate:modelValue": K[17] || (K[17] = (M) => u.value = M),
                "aria-label": "تعداد ردیف"
              }, [
                (d(!0), f(B, null, de(e.sizes, (M) => (d(), f("option", {
                  key: M,
                  value: M
                }, m(F(M)), 9, cf))), 128))
              ], 512), [
                [Ye, u.value]
              ])
            ]),
            _: 1
          })
        ])) : U("", !0),
        v("span", ff, m(F(J.value ? (r.value - 1) * u.value + 1 : 0)) + " تا " + m(F(Math.min(r.value * u.value, J.value))) + " از " + m(F(J.value)), 1),
        G.value > 1 ? (d(), ve(ne(_l), {
          key: 1,
          total: G.value,
          modelValue: r.value,
          "onUpdate:modelValue": K[18] || (K[18] = (M) => r.value = M),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : U("", !0)
      ])) : U("", !0)
    ], 10, rc));
  }
}, vf = ["id", "data-module-id"], mf = ["data-module-id", "id"], hf = ["href"], pf = { key: 2 }, gf = ["href"], yf = {
  __name: "ModuleGrid",
  props: ["rows", "t"],
  setup(e) {
    function t(a) {
      a != null && a.startsWith("/admin#") && location.assign(a);
    }
    const l = document.body.dataset.mode === "admin", n = [
      { key: "name", label: e.t("ماژول", "Module"), width: 170 },
      { key: "guide", label: e.t("کاربرد", "Purpose"), width: 320 },
      { key: "requires", label: e.t("وابسته به", "Requires"), width: 180 },
      { key: "pages", label: e.t("مدیریت", "Manage"), width: 200 },
      { key: "docs", label: e.t("مستندات", "Documentation"), width: 165 }
    ];
    return (a, i) => (d(), ve(Tl, {
      title: e.t("ماژول‌های فعال", "Active modules"),
      rows: e.rows,
      columns: n,
      "row-key": "id",
      locale: e.t("fa", "en"),
      sizes: [25, 10, 50],
      views: ["table", "cards"],
      features: { filters: !0, hide: !0, reorder: !0, density: !0, persist: !0 },
      "storage-key": "modules"
    }, {
      heading: re(({ row: s }) => [
        v("strong", {
          id: l ? void 0 : s.id,
          "data-module-id": s.id
        }, m(s.name), 9, vf)
      ]),
      "cell-name": re(({ row: s }) => [
        v("strong", {
          "data-module-id": s.id,
          id: l ? void 0 : s.id
        }, m(s.name), 9, mf)
      ]),
      "cell-pages": re(({ row: s }) => [
        s.controls.length > 1 ? (d(), ve(Tt, {
          key: 0,
          label: s.name,
          placeholder: e.t("انتخاب بخش", "Choose section"),
          options: s.controls.map((o) => ({ value: o.href, label: o.text })),
          "onUpdate:modelValue": t
        }, null, 8, ["label", "placeholder", "options"])) : (d(!0), f(B, { key: 1 }, de(s.controls, (o) => (d(), f("a", {
          key: o.href,
          href: o.href
        }, m(o.text), 9, hf))), 128)),
        s.controls.length ? U("", !0) : (d(), f("span", pf, "—"))
      ]),
      "cell-docs": re(({ row: s }) => [
        (d(!0), f(B, null, de(s.references, (o) => (d(), f("a", {
          key: o.href,
          href: o.href
        }, m(o.text), 9, gf))), 128))
      ]),
      _: 1
    }, 8, ["title", "rows", "locale"]));
  }
};
async function ro(e) {
  for (let t = 0; ; t++)
    try {
      return await e();
    } catch (l) {
      const n = (l == null ? void 0 : l.status) ?? l;
      if (t >= 2 || !(l instanceof TypeError) && ![408, 502, 503, 504].includes(n)) throw l;
      await new Promise((a) => setTimeout(a, 500 * 2 ** t));
    }
}
const Ri = /* @__PURE__ */ new WeakMap();
async function co(e, t, l) {
  const n = [];
  for (const a of l) {
    const i = Ri.get(a);
    if ((i == null ? void 0 : i.ticket) === t) {
      n.push(i.key);
      continue;
    }
    const s = new URLSearchParams({ id: t, name: a.name }), r = "media:" + (await ro(() => He(e + "/tickets/upload?" + s, "post", a))).id;
    Ri.set(a, { ticket: t, key: r }), n.push(r);
  }
  return n;
}
function fo(e) {
  return (e.attachments || [e.attachment]).filter((t) => t == null ? void 0 : t.startsWith("media:"));
}
const bf = { key: 0 }, kf = { key: 1 }, wf = {
  key: 0,
  class: "record-group"
}, Cf = { key: 2 }, $f = { key: 3 }, ka = {
  __name: "OpValue",
  props: ["value", "t"],
  setup(e) {
    return (t, l) => {
      const n = Ps("OpValue", !0);
      return e.value == null || e.value === "" || typeof e.value == "object" && !Object.keys(e.value).length ? (d(), f("span", bf, m("—"))) : Array.isArray(e.value) ? (d(), f("ol", kf, [
        (d(!0), f(B, null, de(e.value, (a, i) => (d(), f("li", { key: i }, [
          a && typeof a == "object" ? (d(), f("details", wf, [
            v("summary", null, m(a.title || a.name || a.subject || a.number || e.t("ردیف", "Row") + " " + (i + 1)), 1),
            N(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])) : (d(), ve(n, {
            key: 1,
            value: a,
            t: e.t
          }, null, 8, ["value", "t"]))
        ]))), 128))
      ])) : e.value && typeof e.value == "object" ? (d(), f("dl", Cf, [
        (d(!0), f(B, null, de(e.value, (a, i) => (d(), f(B, { key: i }, [
          v("dt", null, m(ne(Gt)(i, e.t)), 1),
          v("dd", null, [
            N(n, {
              value: a,
              t: e.t
            }, null, 8, ["value", "t"])
          ])
        ], 64))), 128))
      ])) : (d(), f("bdi", $f, m(typeof e.value == "boolean" ? e.value ? e.t("بله", "Yes") : e.t("خیر", "No") : e.value), 1));
    };
  }
}, Sf = { class: "record-details" }, xf = ["open"], Vf = {
  __name: "RecordDetails",
  props: ["record", "module", "t", "types"],
  setup(e) {
    const t = e, l = ce(() => {
      const n = [{ name: t.t("مشخصات", "Details"), fields: {} }, { name: t.t("اطلاعات تماس", "Contact information"), fields: {} }, { name: t.t("مبالغ و شرایط", "Amounts and terms"), fields: {} }, { name: t.t("سوابق و شناسه‌ها", "History and identifiers"), fields: {} }];
      for (const [a, i] of Object.entries(t.record)) {
        if (t.module === "customer" && ["phones", "addresses"].includes(a)) continue;
        if (a === "customerType" && [1, 2].includes(Number(i))) {
          n[0].fields[a] = Number(i) === 1 ? t.t("حقیقی", "Individual") : t.t("حقوقی", "Company");
          continue;
        }
        if (a === "typeId" && t.types[i]) {
          n[0].fields.referralType = t.types[i];
          continue;
        }
        const s = /^(id|tenantId)$|Id$|At(Utc)?$|revision/.test(a) ? 3 : /email|phone|address|postal/i.test(a) ? 1 : /amount|limit|price|minimum|maximum|discount|percent|reward|fee|commission|remainder|credit/i.test(a) ? 2 : 0;
        n[s].fields[a] = i;
      }
      return n.filter((a) => Object.keys(a.fields).length);
    });
    return (n, a) => (d(), f("div", Sf, [
      (d(!0), f(B, null, de(l.value, (i) => (d(), f("details", {
        class: "record-group",
        key: i.name,
        open: i === l.value[0]
      }, [
        v("summary", null, m(i.name), 1),
        N(ka, {
          value: i.fields,
          t: e.t
        }, null, 8, ["value", "t"])
      ], 8, xf))), 128))
    ]));
  }
};
function Et(e, t = !0) {
  const l = document.documentElement.lang === "fa", n = document.activeElement, a = document.createElement("div");
  return document.body.append(a), new Promise((i) => {
    let s = !1;
    function o(c) {
      s || (s = !0, window.removeEventListener("hashchange", r), u.unmount(), a.remove(), n instanceof HTMLElement && n.focus(), i(c));
    }
    const r = () => o(!1), u = Jl({ render: () => fe(Bt, {
      title: t ? l ? "تأیید حذف" : "Confirm deletion" : l ? "تأیید تغییرات" : "Confirm changes",
      modelValue: !0,
      "onUpdate:modelValue": r,
      class: "confirm-action"
    }, () => [fe("p", { dir: "auto" }, e), fe("div", { class: "confirm-buttons" }, [
      fe(Be, { variant: "outline", onClick: r }, () => l ? "انصراف" : "Cancel"),
      fe(Be, { tone: t ? "danger" : "primary", class: "confirm-submit", onClick: () => o(!0) }, () => l ? "تأیید" : "Confirm")
    ])]) });
    window.addEventListener("hashchange", r), u.mount(a);
  });
}
const If = {
  key: 0,
  role: "alert"
}, Tf = {
  key: 1,
  class: "queued-files"
}, Pf = ["disabled", "aria-label", "onClick"], Ef = { class: "write-bar" }, Of = ["disabled", "aria-label"], Uf = ["disabled", "aria-label", "placeholder"], Af = ["disabled"], Mf = ["disabled", "aria-label"], Rf = {
  __name: "MessageComposer",
  props: /* @__PURE__ */ Ze(["busy", "t"], {
    modelValue: {},
    modelModifiers: {},
    files: {},
    filesModifiers: {}
  }),
  emits: /* @__PURE__ */ Ze(["send"], ["update:modelValue", "update:files"]),
  setup(e, { emit: t }) {
    const l = e, n = ut(e, "modelValue"), a = ut(e, "files"), i = t, s = T(), o = T("");
    function r() {
      const u = [...a.value || [], ...s.value.files];
      if (s.value.value = "", o.value = "", u.length > 5 || u.some((c) => !c.size || c.size > 8388608)) {
        o.value = l.t("تا ۵ فایل غیرخالی، هرکدام تا ۸ مگابایت.", "Up to five files, 8 MiB each.");
        return;
      }
      a.value = u;
    }
    return (u, c) => {
      var h;
      return d(), f("form", {
        class: "composer",
        onSubmit: c[3] || (c[3] = Ve((p) => i("send"), ["prevent"]))
      }, [
        o.value ? (d(), f("p", If, m(o.value), 1)) : U("", !0),
        (h = a.value) != null && h.length ? (d(), f("div", Tf, [
          (d(!0), f(B, null, de(a.value, (p, g) => (d(), f("button", {
            type: "button",
            disabled: e.busy,
            key: g,
            "aria-label": e.t("حذف ", "Remove ") + p.name,
            onClick: (y) => {
              a.value = a.value.filter((b, C) => g !== C), o.value = "";
            }
          }, [
            v("bdi", null, m(p.name), 1),
            N(Ee, {
              name: "x",
              size: 15
            })
          ], 8, Pf))), 128))
        ])) : U("", !0),
        v("div", Ef, [
          v("button", {
            class: "send-message",
            disabled: e.busy || !n.value.trim(),
            "aria-label": e.t("ارسال", "Send")
          }, [
            N(Ee, { name: "send" })
          ], 8, Of),
          ye(v("textarea", {
            "onUpdate:modelValue": c[0] || (c[0] = (p) => n.value = p),
            dir: "auto",
            rows: "1",
            maxlength: "2000",
            required: "",
            disabled: e.busy,
            "aria-label": e.t("متن پیام", "Message"),
            placeholder: e.t("پیام بنویسید…", "Write a message…"),
            onKeydown: c[1] || (c[1] = Ft(Ve((p) => !e.busy && n.value.trim() && i("send"), ["ctrl", "prevent"]), ["enter"]))
          }, null, 40, Uf), [
            [Pe, n.value]
          ]),
          v("input", {
            hidden: "",
            ref_key: "input",
            ref: s,
            disabled: e.busy,
            type: "file",
            multiple: "",
            onChange: r
          }, null, 40, Af),
          v("button", {
            type: "button",
            disabled: e.busy,
            "aria-label": e.t("افزودن پیوست", "Attach files"),
            onClick: c[2] || (c[2] = (p) => s.value.click())
          }, [
            N(Ee, { name: "paperclip" })
          ], 8, Mf)
        ])
      ], 32);
    };
  }
}, Nf = {
  key: 0,
  role: "alert"
}, jf = ["disabled", "onClick", "aria-pressed"], qf = { class: "avatar" }, Df = ["title"], Lf = ["disabled"], Ff = { key: 0 }, Bf = { key: 0 }, zf = { class: "chat-head" }, Hf = ["aria-label", "disabled"], Kf = { class: "avatar" }, Wf = ["disabled"], Jf = { dir: "auto" }, Gf = ["href"], Xf = ["datetime"], Yf = { key: 0 }, Zf = { key: 1 }, Qf = {
  __name: "TicketInbox",
  props: ["base", "write", "t", "initial"],
  setup(e) {
    const t = e, l = T([]), n = T(), a = T(""), i = T(), s = T(""), o = T(!1), r = T(!1), u = T(!1), c = T(), h = T(), p = document.documentElement.lang === "fa", g = (X) => p && { Low: "کم", Normal: "عادی", Medium: "متوسط", High: "زیاد", Urgent: "فوری", Critical: "بحرانی" }[X] || X, y = (X) => new Date(X).toLocaleString(p ? "fa-IR" : "en", { dateStyle: "short", timeStyle: "short" }), b = (X, _) => t.base + "/tickets/" + X + (_ ? "?id=" + encodeURIComponent(_) : ""), C = (X) => s.value = X.message || t.t("درخواست انجام نشد. دوباره تلاش کنید.", "Please retry.");
    let k = 1, P, R = 0, S;
    Ne(() => t.initial, (X) => {
      l.value = [...(X == null ? void 0 : X.items) || []], k = 1, u.value = l.value.length < ((X == null ? void 0 : X.totalCount) || 0);
    }, { immediate: !0 });
    async function j() {
      if (!(!u.value || r.value)) {
        r.value = !0;
        try {
          const X = await He(b("search") + "?preview=1&pageNumber=" + (k + 1) + "&pageSize=20"), _ = new Set(l.value.map((le) => le.id));
          l.value.push(...X.items.filter((le) => !_.has(le.id))), u.value = ++k * 20 < X.totalCount;
        } catch (X) {
          C(X);
        } finally {
          r.value = !1;
        }
      }
    }
    async function F(X, _ = !1) {
      var me, J, G, Z, W, z, ge;
      if (!_ && ((me = n.value) == null ? void 0 : me.ticket.id) === X.id || !_ && (a.value || (J = i.value) != null && J.length) && !await Et(t.t("پیش‌نویس کنار گذاشته شود؟", "Discard draft?"))) return;
      const le = ++R;
      try {
        const w = await He(b("find", X.id) + "&view=chat");
        if (le !== R) return;
        const I = !_ || ((Z = (G = n.value) == null ? void 0 : G.messages) == null ? void 0 : Z.length) !== ((W = w.messages) == null ? void 0 : W.length);
        n.value = w, Object.assign(X, w.ticket, { lastText: (ge = (z = w.messages) == null ? void 0 : z.at(-1)) == null ? void 0 : ge.text }), X.unread = 0, _ || (a.value = "", i.value = null, s.value = ""), await Vl(), I && h.value && (h.value.scrollTop = h.value.scrollHeight);
      } catch (w) {
        le === R && C(w);
      }
    }
    async function H(X) {
      var le;
      if (o.value) return;
      const _ = n.value.ticket.id;
      if (!(X !== "reply" && !await Et(X === "close" ? t.t("تیکت بسته شود؟", "Close ticket?") : t.t("تیکت باز شود؟", "Reopen ticket?")))) {
        o.value = !0, s.value = "";
        try {
          const me = { id: _ };
          X === "reply" && (me.text = a.value.trim(), (le = i.value) != null && le.length && (me.attachments = await co(t.base, _, i.value))), await He(b(X), "post", me), X === "reply" && (a.value = "", i.value = null), await F(l.value.find((J) => J.id === _), !0);
        } catch (me) {
          C(me);
        } finally {
          o.value = !1;
        }
      }
    }
    return pt(() => {
      P = new IntersectionObserver((X) => {
        X[0].isIntersecting && j();
      }), P.observe(c.value), S = setInterval(() => {
        var _;
        const X = l.value.find((le) => {
          var me;
          return le.id === ((me = n.value) == null ? void 0 : me.ticket.id);
        });
        (_ = h.value) != null && _.getClientRects().length && X && !o.value && !document.hidden && F(X, !0);
      }, 3e4);
    }), Kt(() => {
      R++, P.disconnect(), clearInterval(S);
    }), (X, _) => (d(), f(B, null, [
      s.value ? (d(), f("p", Nf, m(s.value), 1)) : U("", !0),
      v("div", {
        class: ze(["inbox", { reading: n.value }])
      }, [
        v("aside", null, [
          (d(!0), f(B, null, de(l.value, (le) => {
            var me;
            return d(), f("button", {
              type: "button",
              key: le.id,
              disabled: o.value,
              onClick: (J) => F(le),
              "aria-pressed": ((me = n.value) == null ? void 0 : me.ticket.id) === le.id
            }, [
              v("span", qf, m((le.ownerName || "؟").slice(0, 1)), 1),
              v("span", null, [
                v("b", null, m(le.ownerName || le.subject), 1),
                v("small", null, m(le.lastText || le.subject), 1)
              ]),
              v("span", {
                class: ze(["priority", le.priority])
              }, [
                Q(m(g(le.priority)), 1),
                le.unread ? (d(), f("i", {
                  key: 0,
                  title: e.t("خوانده نشده", "Unread")
                }, " · " + m(le.unread.toLocaleString(e.t("fa", "en"))), 9, Df)) : U("", !0)
              ], 2)
            ], 8, jf);
          }), 128)),
          v("div", {
            ref_key: "sentinel",
            ref: c
          }, [
            u.value ? (d(), f("button", {
              key: 0,
              disabled: r.value,
              onClick: j
            }, m(e.t("بیشتر", "More")), 9, Lf)) : U("", !0)
          ], 512),
          l.value.length ? U("", !0) : (d(), f("p", Ff, m(e.t("تیکتی ثبت نشده است.", "No tickets yet.")), 1))
        ]),
        n.value ? (d(), f("section", Bf, [
          v("div", zf, [
            v("button", {
              class: "to-chats",
              "aria-label": e.t("فهرست", "List"),
              disabled: o.value,
              onClick: _[0] || (_[0] = (le) => {
                n.value = null, et(R) ? R.value++ : R++;
              })
            }, [
              N(Ee, { name: "chevron-left" })
            ], 8, Hf),
            v("span", Kf, m((n.value.ticket.ownerName || "؟").slice(0, 1)), 1),
            v("strong", null, [
              Q(m(n.value.ticket.ownerName), 1),
              v("small", null, m(n.value.ticket.subject), 1)
            ]),
            v("span", {
              class: ze(["priority", n.value.ticket.priority])
            }, m(g(n.value.ticket.priority)), 3),
            e.write ? (d(), f("button", {
              key: 0,
              disabled: o.value,
              onClick: _[1] || (_[1] = (le) => H(n.value.ticket.status === "Closed" ? "reopen" : "close"))
            }, m(n.value.ticket.status === "Closed" ? e.t("بازگشایی", "Reopen") : e.t("بستن تیکت", "Close ticket")), 9, Wf)) : U("", !0)
          ]),
          v("div", {
            ref_key: "history",
            ref: h,
            class: "history",
            role: "log"
          }, [
            (d(!0), f(B, null, de(n.value.messages, (le) => (d(), f("article", {
              key: le.id,
              class: ze({ out: le.author === "Support", note: le.isInternal })
            }, [
              v("b", null, m(le.authorName) + " " + m(le.isInternal ? e.t("· داخلی", "· Internal") : ""), 1),
              v("p", Jf, m(le.text), 1),
              (d(!0), f(B, null, de(ne(fo)(le), (me, J) => (d(), f("a", {
                key: me,
                href: b("download", n.value.ticket.id) + "&file=" + encodeURIComponent(me.slice(6)),
                download: ""
              }, m(e.t("دریافت پیوست", "Download")) + " " + m((J + 1).toLocaleString(e.t("fa", "en"))), 9, Gf))), 128)),
              v("time", {
                datetime: le.postedAtUtc
              }, [
                Q(m(y(le.postedAtUtc)), 1),
                le.author === "Support" && !le.isInternal ? (d(), f("span", Yf, " · " + m(le.read ? e.t("خوانده شد", "Read") : e.t("ارسال شد", "Sent")), 1)) : U("", !0)
              ], 8, Xf)
            ], 2))), 128))
          ], 512),
          e.write && n.value.ticket.status !== "Closed" ? (d(), ve(Rf, {
            key: 0,
            modelValue: a.value,
            "onUpdate:modelValue": _[2] || (_[2] = (le) => a.value = le),
            files: i.value,
            "onUpdate:files": _[3] || (_[3] = (le) => i.value = le),
            busy: o.value,
            t: e.t,
            onSend: _[4] || (_[4] = (le) => H("reply"))
          }, null, 8, ["modelValue", "files", "busy", "t"])) : U("", !0)
        ])) : (d(), f("p", Zf, m(e.t("یک گفتگو را انتخاب کنید.", "Select a conversation.")), 1))
      ], 2)
    ], 64));
  }
}, _f = ["title", "aria-label"], yt = {
  __name: "RowAction",
  props: { label: String, icon: String, tone: { default: "info" } },
  setup(e) {
    return (t, l) => (d(), f("button", {
      type: "button",
      class: ze(["row-action", e.icon === "pencil" ? "warning" : e.tone]),
      title: e.label,
      "aria-label": e.label
    }, [
      N(Ee, {
        name: e.icon,
        size: 17
      }, null, 8, ["name"])
    ], 10, _f));
  }
}, ev = { class: "ck-choice" }, tv = ["value"], lv = ["aria-checked", "indeterminate", "role"], Qt = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Choice",
  props: /* @__PURE__ */ Ze({
    kind: { default: "checkbox" },
    option: [String, Number],
    mixed: Boolean
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = ut(e, "modelValue");
    return (l, n) => (d(), f("label", ev, [
      e.kind === "radio" ? ye((d(), f("input", Yt({
        key: 0,
        type: "radio",
        "onUpdate:modelValue": n[0] || (n[0] = (a) => t.value = a),
        value: e.option
      }, l.$attrs), null, 16, tv)), [
        [lo, t.value]
      ]) : ye((d(), f("input", Yt({
        key: 1,
        type: "checkbox",
        "aria-checked": e.mixed ? "mixed" : void 0,
        indeterminate: e.mixed,
        "onUpdate:modelValue": n[1] || (n[1] = (a) => t.value = a),
        role: e.kind === "switch" ? "switch" : void 0
      }, l.$attrs), null, 16, lv)), [
        [xn, t.value]
      ]),
      st(l.$slots, "default")
    ]));
  }
}), Sl = {
  __name: "Toast",
  props: { message: String, tone: { type: String, default: "info" }, duration: { type: Number, default: 0 } },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const l = e, n = t, a = T(!1), i = T(!1);
    let s;
    function o() {
      clearTimeout(s), a.value = i.value = !1, n("dismiss");
    }
    return Ne(() => [l.message, l.duration, l.tone, a.value, i.value], () => {
      clearTimeout(s), l.message && l.duration > 0 && !a.value && !i.value && (s = setTimeout(o, l.duration));
    }, { immediate: !0 }), qa(() => clearTimeout(s)), (r, u) => e.message ? (d(), ve(ne(dl), {
      key: 0,
      toast: "",
      tone: e.tone,
      onDismiss: o,
      onMouseenter: u[0] || (u[0] = (c) => a.value = !0),
      onMouseleave: u[1] || (u[1] = (c) => a.value = !1),
      onFocusin: u[2] || (u[2] = (c) => i.value = !0),
      onFocusout: u[3] || (u[3] = (c) => i.value = !1),
      onKeydown: Ft(o, ["esc"])
    }, {
      default: re(() => [
        Q(m(e.message), 1)
      ]),
      _: 1
    }, 8, ["tone"])) : U("", !0);
  }
};
async function wa(e, t) {
  const l = [];
  for (let n = 1; ; n++) {
    const a = await fetch("/v1/api/" + e + "/Paged?pageSize=100&pageNumber=" + n, { headers: { "X-Carvanak": "1" }, signal: t });
    if (!a.ok) throw Error();
    const i = await a.json();
    if (l.push(...i.items), l.length >= i.totalCount || !i.items.length) return l;
  }
}
function Ni(e) {
  var t;
  return { value: e.id, label: [e.name, (t = e.country) == null ? void 0 : t.name].filter(Boolean).join(" · ") };
}
const nv = { class: "contacts" }, av = { class: "op-actions" }, iv = { class: "place-actions" }, sv = { class: "op-fields" }, ov = {
  __name: "CustomerContacts",
  props: ["customer", "t", "write"],
  emits: ["reload"],
  setup(e, { emit: t }) {
    const l = t, n = T(""), a = T(null), i = T([]), s = T(!1), o = T(""), r = T(""), u = ce(() => n.value === "Phone"), c = ce(() => u.value ? e.t("تلفن‌ها", "Phones") : e.t("نشانی‌ها", "Addresses")), h = ce(() => u.value ? ["number", "type", "isPrimary", "description"] : ["title", "address", "postalCode", "isMain", "description", "latitude", "longitude"]), p = ce(() => h.value.map((C) => ({ key: C, label: Gt(C, e.t), width: C === "address" ? 280 : 155, format: (k) => typeof k == "boolean" ? k ? e.t("بله", "Yes") : e.t("خیر", "No") : k })));
    function g(C) {
      n.value = C, a.value = null, o.value = r.value = "";
    }
    async function y(C = {}) {
      var k, P;
      if (o.value = r.value = "", a.value = { ...C, cityId: (k = C.city) == null ? void 0 : k.id }, !u.value) {
        s.value = !0;
        try {
          i.value = (await wa("City")).map((R) => {
            var S, j, F;
            return { value: R.id, label: [R.name, (S = R.province) == null ? void 0 : S.name, (F = (j = R.province) == null ? void 0 : j.country) == null ? void 0 : F.name].filter(Boolean).join(" · ") };
          }), (P = C.city) != null && P.id && !i.value.some((R) => R.value === C.city.id) && i.value.push({ value: C.city.id, label: C.city.name });
        } catch {
          o.value = e.t("شهرها دریافت نشدند.", "Could not load cities.");
        } finally {
          s.value = !1;
        }
      }
    }
    async function b(C, k = !1) {
      if (!e.write || s.value || !C || k && !await Et(e.t("حذف شود؟ ", "Delete? ") + (C.number || C.title || C.address))) return;
      const P = { customerId: e.customer.id };
      for (const R of h.value) P[R] = C[R];
      u.value || (P.cityId = C.cityId), s.value = !0;
      try {
        await He("/v1/api/" + n.value + (C.id ? "/" + C.id : ""), k ? "delete" : C.id ? "put" : "post", k ? void 0 : Vn(P)), a.value = null, o.value = "", r.value = e.t("تغییر ثبت شد.", "Saved."), l("reload");
      } catch (R) {
        o.value = R.message || e.t("اطلاعات ثبت نشد.", "Save failed.");
      } finally {
        s.value = !1;
      }
    }
    return (C, k) => (d(), f("div", nv, [
      v("div", av, [
        N(Be, {
          disabled: s.value,
          variant: "outline",
          onClick: k[0] || (k[0] = (P) => g("Phone"))
        }, {
          default: re(() => {
            var P;
            return [
              Q(m(e.t("تلفن‌ها", "Phones")) + " (" + m(((P = e.customer.phones) == null ? void 0 : P.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"]),
        N(Be, {
          disabled: s.value,
          variant: "outline",
          onClick: k[1] || (k[1] = (P) => g("Address"))
        }, {
          default: re(() => {
            var P;
            return [
              Q(m(e.t("نشانی‌ها", "Addresses")) + " (" + m(((P = e.customer.addresses) == null ? void 0 : P.length) || 0) + ")", 1)
            ];
          }),
          _: 1
        }, 8, ["disabled"])
      ]),
      a.value ? U("", !0) : (d(), ve(Sl, {
        key: 0,
        message: o.value,
        tone: "danger",
        onDismiss: k[2] || (k[2] = (P) => o.value = "")
      }, null, 8, ["message"])),
      N(Sl, {
        message: r.value,
        tone: "success",
        duration: 5e3,
        onDismiss: k[3] || (k[3] = (P) => r.value = "")
      }, null, 8, ["message"]),
      n.value && (!a.value || u.value) ? (d(), ve(Tl, {
        key: n.value,
        title: c.value,
        columns: p.value,
        rows: (u.value ? e.customer.phones : e.customer.addresses) || [],
        "row-key": "id",
        "action-width": 178,
        features: { actions: e.write, filters: !0 },
        views: ["table", "cards"],
        locale: e.t("fa", "en")
      }, {
        toolbar: re(() => [
          e.write ? (d(), ve(Be, {
            key: 0,
            class: "add-action",
            disabled: s.value,
            onClick: k[4] || (k[4] = (P) => y())
          }, {
            default: re(() => [
              Q(m(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])) : U("", !0)
        ]),
        actions: re(({ row: P }) => [
          v("div", iv, [
            N(yt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: s.value,
              onClick: (R) => y(P)
            }, null, 8, ["label", "disabled", "onClick"]),
            N(yt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: s.value,
              onClick: (R) => b(P, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "columns", "rows", "features", "locale"])) : U("", !0),
      a.value ? (d(), ve(Os(u.value ? Bt : "div"), Yt({ key: 2 }, u.value ? { modelValue: !0, title: c.value } : {}, {
        "onUpdate:modelValue": k[18] || (k[18] = (P) => {
          a.value = null, o.value = "";
        })
      }), {
        default: re(() => [
          v("form", {
            onSubmit: k[17] || (k[17] = Ve((P) => b(a.value), ["prevent"]))
          }, [
            o.value ? (d(), ve(ne(dl), {
              key: 0,
              tone: "danger"
            }, {
              default: re(() => [
                Q(m(o.value), 1)
              ]),
              _: 1
            })) : U("", !0),
            v("div", sv, [
              u.value ? (d(), f(B, { key: 0 }, [
                N(Fe, {
                  modelValue: a.value.number,
                  "onUpdate:modelValue": k[5] || (k[5] = (P) => a.value.number = P),
                  name: "number",
                  type: "tel",
                  dir: "ltr",
                  required: "",
                  pattern: "[+]?[0-9]{6,15}",
                  label: e.t("شماره تلفن", "Phone number")
                }, null, 8, ["modelValue", "label"]),
                N(Fe, {
                  modelValue: a.value.type,
                  "onUpdate:modelValue": k[6] || (k[6] = (P) => a.value.type = P),
                  name: "type",
                  type: "number",
                  label: e.t("کد نوع تلفن", "Phone type code")
                }, null, 8, ["modelValue", "label"]),
                N(Qt, {
                  modelValue: a.value.isPrimary,
                  "onUpdate:modelValue": k[7] || (k[7] = (P) => a.value.isPrimary = P)
                }, {
                  default: re(() => [
                    Q(m(e.t("شماره اصلی", "Primary number")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)) : (d(), f(B, { key: 1 }, [
                N(Fe, {
                  modelValue: a.value.title,
                  "onUpdate:modelValue": k[8] || (k[8] = (P) => a.value.title = P),
                  name: "title",
                  maxlength: "128",
                  label: e.t("عنوان", "Title"),
                  required: ""
                }, null, 8, ["modelValue", "label"]),
                N(Tt, {
                  modelValue: a.value.cityId,
                  "onUpdate:modelValue": k[9] || (k[9] = (P) => a.value.cityId = P),
                  searchable: "",
                  required: "",
                  options: i.value,
                  loading: s.value,
                  label: e.t("شهر", "City")
                }, null, 8, ["modelValue", "options", "loading", "label"]),
                N(Fe, {
                  modelValue: a.value.address,
                  "onUpdate:modelValue": k[10] || (k[10] = (P) => a.value.address = P),
                  name: "address",
                  maxlength: "512",
                  multiline: "",
                  required: "",
                  label: e.t("نشانی", "Address")
                }, null, 8, ["modelValue", "label"]),
                N(Fe, {
                  modelValue: a.value.postalCode,
                  "onUpdate:modelValue": k[11] || (k[11] = (P) => a.value.postalCode = P),
                  name: "postalCode",
                  pattern: "[0-9]{5,10}",
                  dir: "ltr",
                  inputmode: "numeric",
                  label: e.t("کد پستی", "Postal code")
                }, null, 8, ["modelValue", "label"]),
                N(Fe, {
                  modelValue: a.value.latitude,
                  "onUpdate:modelValue": k[12] || (k[12] = (P) => a.value.latitude = P),
                  type: "number",
                  step: "any",
                  min: "-90",
                  max: "90",
                  label: e.t("عرض جغرافیایی", "Latitude")
                }, null, 8, ["modelValue", "label"]),
                N(Fe, {
                  modelValue: a.value.longitude,
                  "onUpdate:modelValue": k[13] || (k[13] = (P) => a.value.longitude = P),
                  type: "number",
                  step: "any",
                  min: "-180",
                  max: "180",
                  label: e.t("طول جغرافیایی", "Longitude")
                }, null, 8, ["modelValue", "label"]),
                N(Qt, {
                  modelValue: a.value.isMain,
                  "onUpdate:modelValue": k[14] || (k[14] = (P) => a.value.isMain = P)
                }, {
                  default: re(() => [
                    Q(m(e.t("نشانی اصلی", "Main address")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ], 64)),
              N(Fe, {
                modelValue: a.value.description,
                "onUpdate:modelValue": k[15] || (k[15] = (P) => a.value.description = P),
                maxlength: "512",
                multiline: "",
                label: e.t("توضیح", "Description")
              }, null, 8, ["modelValue", "label"])
            ]),
            N(Be, {
              type: "submit",
              busy: s.value
            }, {
              default: re(() => [
                Q(m(e.t("ذخیره", "Save")), 1)
              ]),
              _: 1
            }, 8, ["busy"]),
            N(Be, {
              variant: "outline",
              disabled: s.value,
              onClick: k[16] || (k[16] = (P) => {
                a.value = null, o.value = "";
              })
            }, {
              default: re(() => [
                Q(m(e.t("انصراف", "Cancel")), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 32)
        ]),
        _: 1
      }, 16)) : U("", !0)
    ]));
  }
}, uv = ["multiple", "accept", "disabled"], rv = ["disabled"], dv = {
  key: 0,
  class: "queued-files"
}, cv = ["disabled", "onClick", "aria-label"], fv = ["aria-label", "disabled"], vv = {
  key: 2,
  role: "alert"
}, Wa = {
  __name: "DropFile",
  props: /* @__PURE__ */ Ze({ label: String, accept: String, disabled: Boolean, limit: Number, max: { type: Number, default: 1 } }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = ut(e, "modelValue"), n = T(), a = T(!1), i = T(""), s = document.documentElement.lang === "fa";
    function o(r) {
      if (i.value = "", t.max === 1 && (l.value = null), !(r != null && r.length)) return;
      if (t.max > 1) {
        const c = [...l.value || [], ...r];
        c.length > t.max ? i.value = s ? "حداکثر " + t.max.toLocaleString("fa") + " فایل" : "Up to " + t.max + " files" : c.some((h) => !h.size || h.size > (t.limit || (h.type.startsWith("image/") ? 12 : 64) * 1048576)) ? i.value = s ? "اندازهٔ فایل نامعتبر است." : "Invalid file size." : l.value = c, n.value.value = "";
        return;
      }
      const u = r[0];
      r.length !== 1 ? i.value = s ? "هر بار یک فایل انتخاب کنید." : "Choose one file." : t.accept && !t.accept.split(",").some((c) => c.startsWith(".") ? u.name.toLowerCase().endsWith(c) : c === u.type) ? i.value = s ? "نوع فایل مجاز نیست." : "Unsupported type." : u.size > (t.limit || (u.type.startsWith("image/") ? 12 : 64) * 1048576) ? i.value = s ? "حجم فایل بیش از حد مجاز است." : "File too large." : l.value = u, n.value.value = "";
    }
    return (r, u) => {
      var c;
      return d(), f("div", {
        class: ze(["drop-file", { over: a.value }]),
        onDragover: u[3] || (u[3] = Ve((h) => a.value = !e.disabled, ["prevent"])),
        onDragleave: u[4] || (u[4] = (h) => a.value = !1),
        onDrop: u[5] || (u[5] = Ve((h) => {
          a.value = !1, e.disabled || o(h.dataTransfer.files);
        }, ["prevent"]))
      }, [
        v("input", {
          hidden: "",
          ref_key: "input",
          ref: n,
          type: "file",
          multiple: e.max > 1,
          accept: e.accept,
          disabled: e.disabled,
          onChange: u[0] || (u[0] = (h) => o(h.target.files))
        }, null, 40, uv),
        v("button", {
          type: "button",
          class: "drop-target",
          disabled: e.disabled,
          onClick: u[1] || (u[1] = (h) => n.value.click())
        }, [
          u[6] || (u[6] = _u('<svg aria-hidden="true" width="82" height="58" viewBox="0 0 96 66" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><ellipse cx="48" cy="56" rx="40" ry="6" fill="currentColor" opacity=".09" stroke="none"></ellipse><path d="M17 49V16q0-4 4-4h18l7 7h27q5 0 5 5v25" opacity=".6"></path><path d="M20 53l-5-23q-1-4 4-4h58q5 0 4 4l-5 23Z" fill="currentColor" fill-opacity=".08"></path><circle cx="48" cy="36" r="15" fill="var(--bg)"></circle><path d="M48 44V29m-7 7 7-7 7 7M7 14h8m-4-4v8m70-8h8m-4-4v8"></path></svg>', 1)),
          v("span", null, [
            v("strong", null, m(e.max === 1 && l.value ? l.value.name : e.label), 1),
            v("small", null, m(e.max === 1 && l.value ? Math.ceil(l.value.size / 1024).toLocaleString(s ? "fa" : "en") + " KiB" : s ? "فایل را اینجا رها کنید یا برای انتخاب کلیک کنید" : "Drop a file or click to browse"), 1)
          ])
        ], 8, rv),
        e.max > 1 && ((c = l.value) != null && c.length) ? (d(), f("div", dv, [
          (d(!0), f(B, null, de(l.value, (h, p) => (d(), f("button", {
            key: p,
            type: "button",
            disabled: e.disabled,
            onClick: (g) => l.value = l.value.filter((y, b) => b !== p),
            "aria-label": (s ? "حذف " : "Remove ") + h.name
          }, [
            v("bdi", null, m(h.name), 1),
            N(Ee, { name: "trash" })
          ], 8, cv))), 128))
        ])) : U("", !0),
        e.max === 1 && l.value ? (d(), f("button", {
          key: 1,
          type: "button",
          class: "row-action danger",
          "aria-label": s ? "برداشتن فایل" : "Remove file",
          disabled: e.disabled,
          onClick: u[2] || (u[2] = (h) => l.value = null)
        }, [
          N(Ee, { name: "trash" })
        ], 8, fv)) : U("", !0),
        i.value ? (d(), f("small", vv, m(i.value), 1)) : U("", !0)
      ], 34);
    };
  }
}, mv = {
  key: 0,
  role: "alert"
}, hv = {
  __name: "CustomerAddressPicker",
  props: /* @__PURE__ */ Ze(["customer", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = ut(e, "modelValue"), n = T([]), a = T(!1), i = T(!1);
    return Ne(() => t.customer, async (s, o, r) => {
      let u = !1;
      if (r(() => {
        u = !0;
      }), o && o !== s && (l.value = ""), n.value = [], i.value = a.value = !1, !!s) {
        a.value = !0;
        try {
          const c = await He("/v1/api/Customer/" + encodeURIComponent(s));
          if (u) return;
          n.value = (c.addresses || []).map((h) => {
            var p;
            return { value: h.id, label: [h.title, (p = h.city) == null ? void 0 : p.name, h.address].filter(Boolean).join(" · ") };
          }), l.value && !n.value.some((h) => h.value === l.value) && n.value.push({ value: l.value, label: t.t("نشانی ثبت‌شدهٔ قبلی", "Previous address") });
        } catch {
          u || (i.value = !0);
        } finally {
          u || (a.value = !1);
        }
      }
    }, { immediate: !0 }), (s, o) => (d(), f("div", null, [
      N(Tt, {
        modelValue: l.value,
        "onUpdate:modelValue": o[0] || (o[0] = (r) => l.value = r),
        label: e.t("نشانی مشتری", "Customer address"),
        options: n.value,
        required: e.required,
        loading: a.value,
        searchable: "",
        clearable: "",
        disabled: !e.customer || a.value,
        placeholder: e.t("انتخاب نشانی", "Select address")
      }, null, 8, ["modelValue", "label", "options", "required", "loading", "disabled", "placeholder"]),
      i.value ? (d(), f("small", mv, m(e.t("نشانی‌ها دریافت نشدند.", "Could not load addresses.")), 1)) : U("", !0)
    ]));
  }
}, pv = {
  key: 0,
  class: "relation-picker"
}, gv = { key: 1 }, yv = ["required"], bv = {
  __name: "RelationPicker",
  props: /* @__PURE__ */ Ze(["kind", "label", "required", "t"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = ut(e, "modelValue"), n = t.kind === "Customer", a = "/v1/api/" + t.kind, i = t.kind.startsWith("referrer"), s = T([]), o = T(!1), r = T(!1), u = T(1), c = T(1), h = T("");
    let p, g = 0;
    function y(k) {
      if (["Payment", "Order", "Invoice"].includes(t.kind)) {
        const R = new Date(k.date || k.createdAt), S = Number.isNaN(R.valueOf()) ? "" : R.toLocaleDateString(t.t("fa-IR", "en")), j = Number(k.amount ?? k.netPrice), F = k.number || k.providerTrackingCode || k.providerPaymentId || String(k.id).slice(-8);
        return { value: k.id, label: [F, k.provider, S, Number.isFinite(j) ? j.toLocaleString(t.t("fa", "en")) : ""].filter(Boolean).join(" · ") };
      }
      const P = i ? k.displayName || k.name : n ? [k.firstName, k.lastName, k.companyName].filter(Boolean).join(" ") : k.title || k.name;
      return { value: k.id, label: [P, k.code, n && k.phone].filter(Boolean).join(" · ") || k.id, keywords: k.barcode || "" };
    }
    function b(k = "", P = 1) {
      h.value = k, k = k.trim().replace(/[۰-۹٠-٩]/g, (j) => j.charCodeAt(0) & 15), clearTimeout(p);
      const R = ++g, S = l.value;
      p = setTimeout(async () => {
        r.value = !0;
        try {
          const j = !k || !n && t.kind !== "Item" ? [""] : n ? /^\d/.test(k) ? ["phone", "code"] : ["firstName", "lastName", "companyName"] : ["title", "code", "barcode"], F = await Promise.all(j.map((_) => He(a + (i ? "/search" : "/Paged") + "?pageSize=100&pageNumber=" + P + (_ ? "&" + _ + "=" + encodeURIComponent(k) : "")))), H = new Map(F.flatMap((_) => _.items || []).map((_) => [_.id, y(_)])), X = Math.max(1, ...F.map((_) => Math.ceil(_.totalCount / (_.pageSize || 100)) || 1));
          if (S && !H.has(S)) {
            const _ = s.value.find((le) => le.value === S);
            H.set(S, _ || (i ? { value: S, label: t.t("انتخاب قبلی", "Previous selection") } : y(await He(a + "/" + encodeURIComponent(S)))));
          }
          R === g && (u.value = P, c.value = X, s.value = [...H.values()], o.value = !1);
        } catch {
          R === g && (o.value = !0);
        } finally {
          R === g && (r.value = !1);
        }
      }, k ? 260 : 0);
    }
    function C(k) {
      (n || t.kind === "Item") && b(k);
    }
    return Ne(l, () => {
      (!s.value.length || l.value && !s.value.some((k) => k.value === l.value)) && b();
    }, { immediate: !0 }), Kt(() => {
      clearTimeout(p), g++;
    }), (k, P) => o.value ? (d(), f("label", gv, [
      Q(m(e.label), 1),
      ye(v("input", {
        "onUpdate:modelValue": P[2] || (P[2] = (R) => l.value = R),
        required: e.required,
        dir: "ltr"
      }, null, 8, yv), [
        [Pe, l.value]
      ]),
      v("small", null, m(e.t("فهرست در دسترس نیست. شناسه را وارد کنید.", "List unavailable. Enter the ID.")), 1)
    ])) : (d(), f("div", pv, [
      N(Tt, {
        modelValue: l.value,
        "onUpdate:modelValue": P[0] || (P[0] = (R) => l.value = R),
        label: e.label,
        options: s.value,
        loading: r.value,
        required: e.required,
        searchable: "",
        clearable: "",
        placeholder: n || e.kind === "Item" ? e.t("جست‌وجو با نام یا کد", "Search by name or code") : e.t("جست‌وجو در این صفحه", "Filter this page"),
        onSearch: C
      }, null, 8, ["modelValue", "label", "options", "loading", "required", "placeholder"]),
      c.value > 1 ? (d(), ve(ne(_l), {
        key: 0,
        "model-value": u.value,
        total: c.value,
        label: e.label,
        locale: e.t("fa", "en"),
        "onUpdate:modelValue": P[1] || (P[1] = (R) => b(h.value, R))
      }, null, 8, ["model-value", "total", "label", "locale"])) : U("", !0)
    ]));
  }
}, kv = { class: "operation-date" }, wv = ["aria-label", "value", "disabled", "required"], Cv = ["name", "value"], $v = {
  __name: "OperationDate",
  props: /* @__PURE__ */ Ze([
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
    const t = e, l = ut(e, "modelValue"), n = T(""), a = T("");
    Ne(
      l,
      (s) => {
        if (!s || !t.withTime) {
          n.value = s || "", a.value = "";
          return;
        }
        const o = new Date(s);
        if (!Number.isFinite(o.getTime())) return;
        const r = new Date(
          o.getTime() - o.getTimezoneOffset() * 6e4
        ).toISOString();
        n.value = r.slice(0, 10), a.value = r.slice(11, 16);
      },
      { immediate: !0 }
    );
    function i(s, o) {
      n.value = s, a.value = s ? o : "", l.value = t.withTime && s ? (/* @__PURE__ */ new Date(s + "T" + (o || "00:00"))).toISOString() : s;
    }
    return (s, o) => (d(), f("div", kv, [
      N(In, {
        label: e.label,
        calendar: e.calendar,
        required: e.required,
        "model-value": n.value,
        "onUpdate:modelValue": o[0] || (o[0] = (r) => i(r, a.value))
      }, null, 8, ["label", "calendar", "required", "model-value"]),
      e.withTime ? (d(), f("input", {
        key: 0,
        type: "time",
        "aria-label": e.label,
        value: a.value,
        disabled: !n.value,
        required: !!n.value,
        onChange: o[1] || (o[1] = (r) => i(n.value, r.target.value))
      }, null, 40, wv)) : U("", !0),
      v("input", {
        type: "hidden",
        name: e.field,
        value: l.value
      }, null, 8, Cv)
    ]));
  }
}, Sv = {
  key: 0,
  class: "wide"
}, xv = ["checked", "onChange"], Vv = ["disabled", "onClick"], Iv = ["disabled"], Tv = {
  key: 1,
  class: "wide"
}, Pv = {
  key: 1,
  class: "op-fields"
}, Ev = { key: 5 }, Ov = {
  key: 0,
  "aria-hidden": "true",
  class: "required-mark"
}, Uv = ["name", "required"], Av = ["value"], Mv = ["name", "required"], Rv = { value: !0 }, Nv = { value: !1 }, jv = ["name", "minlength", "maxlength", "required"], qv = ["name", "type", "step", "min", "max", "required", "maxlength", "minlength", "inputmode", "autocomplete", "dir"], na = {
  __name: "OpField",
  props: /* @__PURE__ */ Ze(["doc", "schema", "field", "t", "required", "path", "customer"], {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    var u, c;
    const t = e, l = new Set((c = (u = document.querySelector("#app")) == null ? void 0 : u.dataset.pages) == null ? void 0 : c.split(/\s+/)), n = ce(() => {
      var b;
      if (i.value.type !== "string") return;
      const h = (b = t.path.match(/^\/v1\/api\/(Order|Payment|Invoice|Item|Customer|Stock|SaleType|Unit|Currency|Country|City|Province|CustomerCategory)\/\{id\}/)) == null ? void 0 : b[1], p = t.path.startsWith("/referrer") || t.path.startsWith("/attributions"), g = p && (t.field === "typeId" || t.field === "id" && t.path.startsWith("/referrer-types/")) ? "referrer-types" : p && (t.field === "referrerId" || t.field === "id" && t.path.startsWith("/referrers/")) ? "referrers" : t.field === "id" ? h : { orderId: "Order", invoiceId: "Invoice", paymentId: "Payment", customerId: "Customer", itemId: "Item", unitId: "Unit", primaryUnitId: "Unit", secondaryUnitId: "Unit", stockId: "Stock", currencyId: "Currency", saleTypeId: "SaleType", customerCategoryId: "CustomerCategory", provinceId: "Province", cityId: "City", countryId: "Country" }[t.field], y = { referrers: "referrals", "referrer-types": "referrals", Order: "orders", Invoice: "invoices", Payment: "payments", Customer: "customers", CustomerCategory: "customers", Province: "provinces", City: "cities", Country: "locations" }[g] || "inventory";
      return l.has(y) ? g : void 0;
    }), a = ut(e, "modelValue"), i = ce(() => ga(t.doc, t.schema) || {}), s = ce(
      () => i.value.enum || {
        kind: ["percent", "fixed"],
        priority: ["Low", "Normal", "High", "Urgent"],
        category: t.path.startsWith("/tickets/") ? ["Technical", "Billing", "Training", "Feature", "Other"] : null,
        status: t.path.startsWith("/tickets/") ? ["Open", "AwaitingSupport", "AwaitingCustomer", "Resolved", "Closed"] : t.path.startsWith("/v1/api/Order/") ? [1, 2, 3, 4, 5] : null
      }[t.field]
    ), o = {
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
    function r() {
      var h;
      a.value = [
        ...a.value || [],
        ((h = ga(t.doc, i.value.items)) == null ? void 0 : h.type) === "object" ? {} : ""
      ];
    }
    return (h, p) => {
      var y, b;
      const g = Ps("OpField", !0);
      return i.value.type === "array" ? (d(), f("fieldset", Sv, [
        v("legend", null, m(ne(Gt)(e.field, e.t)), 1),
        (y = i.value.items) != null && y.enum ? (d(!0), f(B, { key: 0 }, de(i.value.items.enum, (C) => {
          var k;
          return d(), f("label", {
            key: C,
            class: "check"
          }, [
            v("input", {
              type: "checkbox",
              checked: (k = a.value) == null ? void 0 : k.includes(C),
              onChange: (P) => a.value = P.target.checked ? [...a.value || [], C] : a.value.filter((R) => R !== C)
            }, null, 40, xv),
            Q(m(C), 1)
          ]);
        }), 128)) : (d(), f(B, { key: 1 }, [
          (d(!0), f(B, null, de(a.value, (C, k) => (d(), f("fieldset", {
            class: "nested-row",
            key: k
          }, [
            v("legend", null, m(e.t("ردیف", "Row")) + " " + m((k + 1).toLocaleString(e.t("fa", "en"))), 1),
            N(g, {
              schema: i.value.items,
              doc: e.doc,
              field: e.field,
              modelValue: a.value[k],
              "onUpdate:modelValue": (P) => a.value[k] = P,
              path: e.path,
              t: e.t
            }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "path", "t"]),
            v("button", {
              type: "button",
              class: "link",
              disabled: a.value.length <= (i.value.minItems || 0),
              onClick: (P) => a.value.splice(k, 1)
            }, m(e.t("حذف ردیف", "Remove row")), 9, Vv)
          ]))), 128)),
          v("button", {
            type: "button",
            class: "link",
            disabled: ((b = a.value) == null ? void 0 : b.length) >= i.value.maxItems,
            onClick: r
          }, m(e.t("افزودن ردیف", "Add row")), 9, Iv)
        ], 64))
      ])) : i.value.properties ? (d(), f("fieldset", Tv, [
        v("legend", null, m(ne(Gt)(e.field, e.t)), 1),
        a.value ? (d(), f("div", Pv, [
          (d(!0), f(B, null, de(i.value.properties, (C, k) => {
            var P;
            return d(), ve(g, {
              key: k,
              field: k,
              schema: C,
              doc: e.doc,
              t: e.t,
              path: e.path,
              required: (P = i.value.required) == null ? void 0 : P.includes(k),
              modelValue: a.value[k],
              "onUpdate:modelValue": (R) => a.value[k] = R
            }, null, 8, ["field", "schema", "doc", "t", "path", "required", "modelValue", "onUpdate:modelValue"]);
          }), 128))
        ])) : (d(), f("button", {
          key: 0,
          type: "button",
          onClick: p[0] || (p[0] = (C) => a.value = {})
        }, m(e.t("افزودن", "Add")), 1))
      ])) : e.field === "addressId" && ne(l).has("customers") && e.customer !== void 0 ? (d(), ve(hv, {
        key: 2,
        modelValue: a.value,
        "onUpdate:modelValue": p[1] || (p[1] = (C) => a.value = C),
        customer: e.customer,
        t: e.t,
        required: e.required
      }, null, 8, ["modelValue", "customer", "t", "required"])) : n.value ? (d(), ve(bv, {
        key: n.value,
        kind: n.value,
        label: ne(Gt)(e.field, e.t),
        required: e.required,
        t: e.t,
        modelValue: a.value,
        "onUpdate:modelValue": p[2] || (p[2] = (C) => a.value = C)
      }, null, 8, ["kind", "label", "required", "t", "modelValue"])) : ["date", "date-time"].includes(i.value.format) && !s.value ? (d(), ve($v, {
        key: 4,
        modelValue: a.value,
        "onUpdate:modelValue": p[3] || (p[3] = (C) => a.value = C),
        field: e.field,
        label: ne(Gt)(e.field, e.t) + (e.required ? " *" : ""),
        required: e.required,
        "with-time": i.value.format === "date-time",
        calendar: e.t("persian", "gregory")
      }, null, 8, ["modelValue", "field", "label", "required", "with-time", "calendar"])) : (d(), f("label", Ev, [
        v("span", null, [
          Q(m(ne(Gt)(e.field, e.t)), 1),
          e.required ? (d(), f("b", Ov, " *")) : U("", !0)
        ]),
        s.value ? (d(), ve(Ke, { key: 0 }, {
          default: re(() => [
            ye(v("select", {
              name: e.field,
              "onUpdate:modelValue": p[4] || (p[4] = (C) => a.value = C),
              required: e.required
            }, [
              p[8] || (p[8] = v("option", { value: "" }, "—", -1)),
              (d(!0), f(B, null, de(s.value, (C) => (d(), f("option", { value: C }, m(e.t(o[C] || C, C)), 9, Av))), 256))
            ], 8, Uv), [
              [Ye, a.value]
            ])
          ]),
          _: 1
        })) : i.value.type === "boolean" ? (d(), ve(Ke, { key: 1 }, {
          default: re(() => [
            ye(v("select", {
              name: e.field,
              "onUpdate:modelValue": p[5] || (p[5] = (C) => a.value = C),
              required: e.required
            }, [
              p[9] || (p[9] = v("option", { value: "" }, "—", -1)),
              v("option", Rv, m(e.t("بله", "Yes")), 1),
              v("option", Nv, m(e.t("خیر", "No")), 1)
            ], 8, Mv), [
              [Ye, a.value]
            ])
          ]),
          _: 1
        })) : ["text", "body", "description", "reason"].includes(e.field) ? ye((d(), f("textarea", {
          key: 2,
          name: e.field,
          minlength: i.value.minLength,
          maxlength: i.value.maxLength,
          rows: "4",
          dir: "auto",
          "onUpdate:modelValue": p[6] || (p[6] = (C) => a.value = C),
          required: e.required
        }, null, 8, jv)), [
          [Pe, a.value]
        ]) : ye((d(), f("input", {
          key: 3,
          name: e.field,
          type: ["integer", "number"].includes(i.value.type) ? "number" : ["date", "email", "password", "url"].includes(i.value.format) ? i.value.format : "text",
          step: i.value.type === "integer" ? 1 : "any",
          min: i.value.minimum,
          max: i.value.maximum,
          required: e.required,
          maxlength: i.value.maxLength,
          minlength: i.value.minLength,
          inputmode: i.value.type === "integer" ? "numeric" : i.value.type === "number" ? "decimal" : void 0,
          autocomplete: i.value.format === "password" ? "new-password" : void 0,
          dir: /(email|phone|mobile|barcode|url|sku|Id$)/i.test(e.field) ? "ltr" : "auto",
          "onUpdate:modelValue": p[7] || (p[7] = (C) => a.value = C)
        }, null, 8, qv)), [
          [ao, a.value]
        ])
      ]));
    };
  }
}, Dv = {
  key: 0,
  role: "alert"
}, Lv = {
  key: 1,
  class: "team"
}, Fv = { class: "op-actions" }, Bv = ["disabled"], zv = { class: "op-fields" }, Hv = ["disabled"], Kv = ["required"], Wv = ["value"], Jv = ["disabled"], Gv = { key: 2 }, Xv = { key: 3 }, Yv = ["onClick"], Zv = ["disabled", "onClick"], Qv = { key: 4 }, _v = { class: "op-actions" }, em = ["onClick"], tm = { key: 5 }, lm = { class: "op-actions" }, ji = "/admin/api/team", nm = {
  __name: "Team",
  props: ["t"],
  setup(e) {
    const t = T(), l = T(), n = T(), a = T(""), i = T(""), s = T(!1);
    async function o(h) {
      if (!s.value) {
        s.value = !0, i.value = "";
        try {
          h && await He(ji, "post", h), l.value = n.value = null, a.value = "", t.value = await He(ji);
        } catch (p) {
          i.value = p.status === 409 ? e.t(
            "نام یا ایمیل تکراری است یا نقش هنوز عضو دارد.",
            "Duplicate name, email or assigned role."
          ) : e.t("اطلاعات و مجوزها را بررسی کنید.", "Check input and permissions.");
        } finally {
          s.value = !1;
        }
      }
    }
    function r(h) {
      n.value = { ...h }, a.value = "", l.value = null;
    }
    async function u(h) {
      await Et(e.t("این نقش حذف شود؟", "Delete role?")) && o({ role: h, remove: !0 });
    }
    const c = {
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
    return pt(() => o()), (h, p) => {
      var g;
      return d(), f(B, null, [
        i.value ? (d(), f("p", Dv, m(i.value), 1)) : U("", !0),
        t.value ? (d(), f("div", Lv, [
          v("p", null, m(e.t(
            "نوشتن شامل خواندن است. تغییر مشخصات همکار، نشست‌های او را می‌بندد.",
            "Write includes read. Editing staff signs them out."
          )), 1),
          v("div", Fv, [
            v("button", {
              onClick: p[0] || (p[0] = (y) => {
                l.value = { name: "", scopes: [] }, n.value = null, a.value = "";
              })
            }, [
              N(Ee, {
                name: "plus",
                size: 16
              }),
              Q(m(e.t("نقش جدید", "New role")), 1)
            ]),
            v("button", {
              disabled: !t.value.roles.length,
              onClick: p[1] || (p[1] = (y) => r({ email: "", roleId: "", active: !0 }))
            }, [
              N(Ee, {
                name: "plus",
                size: 16
              }),
              Q(m(e.t("همکار جدید", "Add staff")), 1)
            ], 8, Bv)
          ]),
          l.value ? (d(), f("form", {
            key: 0,
            onSubmit: p[5] || (p[5] = Ve((y) => o({ role: l.value }), ["prevent"]))
          }, [
            v("label", null, [
              Q(m(e.t("نام نقش", "Role name")), 1),
              ye(v("input", {
                required: "",
                "onUpdate:modelValue": p[2] || (p[2] = (y) => l.value.name = y),
                name: "roleName",
                maxlength: "60"
              }, null, 512), [
                [
                  Pe,
                  l.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("div", zv, [
              (d(!0), f(B, null, de(t.value.available, (y) => (d(), ve(Qt, {
                class: "check",
                key: y,
                modelValue: l.value.scopes,
                "onUpdate:modelValue": p[3] || (p[3] = (b) => l.value.scopes = b),
                value: y
              }, {
                default: re(() => [
                  Q(m(e.t(
                    (y.endsWith(".read") ? "خواندن " : "نوشتن ") + (c[y.split(".")[0]] || y),
                    y
                  )), 1)
                ]),
                _: 2
              }, 1032, ["modelValue", "value"]))), 128))
            ]),
            (d(!0), f(B, null, de(l.value.scopes.filter((y) => !t.value.available.includes(y)), (y) => (d(), f("small", null, m(y) + " · " + m(e.t("ماژول غیرفعال", "Inactive module")), 1))), 256)),
            v("button", {
              disabled: s.value || !l.value.scopes.length
            }, [
              N(Ee, {
                name: "badge-check",
                size: 16
              }),
              Q(m(e.t("ذخیره نقش", "Save role")), 1)
            ], 8, Hv),
            v("button", {
              type: "button",
              class: "link",
              onClick: p[4] || (p[4] = (y) => l.value = null)
            }, m(e.t("لغو", "Cancel")), 1)
          ], 32)) : U("", !0),
          n.value ? (d(), f("form", {
            key: 1,
            onSubmit: p[11] || (p[11] = Ve((y) => o({ member: n.value, password: a.value }), ["prevent"]))
          }, [
            v("label", null, [
              Q(m(e.t("ایمیل همکار", "Staff email")), 1),
              ye(v("input", {
                type: "email",
                name: "staffEmail",
                autocomplete: "off",
                required: "",
                "onUpdate:modelValue": p[6] || (p[6] = (y) => n.value.email = y)
              }, null, 512), [
                [
                  Pe,
                  n.value.email,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            v("label", null, [
              Q(m(e.t("گذرواژه جدید (حداقل ۱۲ نویسه)", "New password (12+ characters)")), 1),
              ye(v("input", {
                type: "password",
                name: "staffPassword",
                minlength: "12",
                maxlength: "256",
                autocomplete: "new-password",
                required: !n.value.id,
                "onUpdate:modelValue": p[7] || (p[7] = (y) => a.value = y)
              }, null, 8, Kv), [
                [Pe, a.value]
              ])
            ]),
            v("label", null, [
              Q(m(e.t("نقش", "Role")), 1),
              N(Ke, null, {
                default: re(() => [
                  ye(v("select", {
                    name: "roleId",
                    "onUpdate:modelValue": p[8] || (p[8] = (y) => n.value.roleId = y),
                    required: ""
                  }, [
                    p[12] || (p[12] = v("option", { value: "" }, "—", -1)),
                    (d(!0), f(B, null, de(t.value.roles, (y) => (d(), f("option", {
                      value: y.id
                    }, m(y.name), 9, Wv))), 256))
                  ], 512), [
                    [Ye, n.value.roleId]
                  ])
                ]),
                _: 1
              })
            ]),
            N(Qt, {
              kind: "switch",
              modelValue: n.value.active,
              "onUpdate:modelValue": p[9] || (p[9] = (y) => n.value.active = y)
            }, {
              default: re(() => [
                Q(m(e.t("دسترسی فعال", "Enabled")), 1)
              ]),
              _: 1
            }, 8, ["modelValue"]),
            v("button", { disabled: s.value }, [
              N(Ee, {
                name: "badge-check",
                size: 16
              }),
              Q(m(e.t("ذخیره همکار", "Save staff")), 1)
            ], 8, Jv),
            v("button", {
              type: "button",
              class: "link",
              onClick: p[10] || (p[10] = (y) => {
                n.value = null, a.value = "";
              })
            }, m(e.t("لغو", "Cancel")), 1)
          ], 32)) : U("", !0),
          !t.value.roles.length && !l.value ? (d(), f("p", Gv, m(e.t("برای افزودن همکار، ابتدا یک نقش بسازید و دسترسی‌های آن را مشخص کنید.", "Create a role before adding staff.")), 1)) : U("", !0),
          t.value.roles.length ? (d(), f("h3", Xv, m(e.t("نقش‌ها", "Roles")), 1)) : U("", !0),
          (d(!0), f(B, null, de(t.value.roles, (y) => (d(), f("div", {
            key: y.id,
            class: "op-actions"
          }, [
            v("strong", null, m(y.name), 1),
            v("button", {
              class: "link",
              onClick: (b) => {
                l.value = { ...y, scopes: [...y.scopes] }, n.value = null, a.value = "";
              }
            }, [
              N(Ee, {
                name: "pencil",
                size: 16
              }),
              Q(m(e.t("ویرایش نقش", "Edit role")), 1)
            ], 8, Yv),
            v("button", {
              class: "link",
              disabled: s.value || t.value.members.some((b) => b.roleId === y.id),
              onClick: (b) => u(y)
            }, [
              N(Ee, {
                name: "trash",
                size: 16
              }),
              Q(m(e.t("حذف نقش", "Remove role")), 1)
            ], 8, Zv)
          ]))), 128)),
          t.value.members.length ? (d(), f("h3", Qv, m(e.t("همکاران", "Staff")), 1)) : U("", !0),
          (d(!0), f(B, null, de(t.value.members, (y) => {
            var b;
            return d(), f("div", _v, [
              v("bdi", null, m(y.email), 1),
              Q(m((b = t.value.roles.find((C) => C.id === y.roleId)) == null ? void 0 : b.name) + " · " + m(y.active ? e.t("فعال", "Active") : e.t("غیرفعال", "Disabled")), 1),
              v("button", {
                class: "link",
                onClick: (C) => r(y)
              }, [
                N(Ee, {
                  name: "pencil",
                  size: 16
                }),
                Q(m(e.t("ویرایش همکار", "Edit staff")), 1)
              ], 8, em)
            ]);
          }), 256)),
          (g = t.value.events) != null && g.length ? (d(), f("details", tm, [
            v("summary", null, m(e.t(
              "آخرین تغییرات دسترسی و عملیات همکاران",
              "Recent access changes and staff activity"
            )), 1),
            (d(!0), f(B, null, de(t.value.events, (y) => {
              var b;
              return d(), f("div", lm, [
                v("time", null, m(new Date(y.at * 1e3).toLocaleString(e.t("fa-IR", "en"))), 1),
                v("bdi", null, m(y.actor === "owner" ? e.t("مالک", "Owner") : ((b = t.value.members.find((C) => C.id === y.actor)) == null ? void 0 : b.email) || y.actor), 1),
                v("bdi", null, m(y.operation), 1),
                v("strong", null, m(y.status), 1)
              ]);
            }), 256))
          ])) : U("", !0)
        ])) : U("", !0)
      ], 64);
    };
  }
}, am = ["id"], im = { key: 0 }, sm = {
  key: 1,
  class: "session-bar"
}, om = { class: "op-actions" }, um = ["aria-expanded"], rm = ["data-method"], dm = { class: "action-heading" }, cm = ["value", "disabled"], fm = ["value"], vm = ["disabled"], mm = { key: 0 }, hm = { key: 0 }, pm = {
  key: 4,
  class: "dt server-footer"
}, gm = { class: "dt-foot" }, ym = {
  key: 0,
  class: "page-size"
}, bm = ["disabled"], km = ["value"], wm = { "aria-live": "polite" }, Cm = {
  key: 2,
  class: "op-actions"
}, $m = ["onClick"], Sm = {
  key: 3,
  role: "status"
}, xm = ["href"], Vm = {
  key: 8,
  class: "op-actions"
}, Im = ["disabled", "onClick"], Tm = {
  __name: "Operations",
  props: ["module", "anchor", "title", "home", "t"],
  setup(e) {
    const t = e, l = t.t, n = ml(), a = ml([]), i = T(""), s = T({}), o = T({}), r = ml(), u = ml(), c = T(!1), h = T(""), p = T(""), g = T(!1), y = T(), b = T(), C = T(), k = document.querySelector("#app").dataset.grants.split(" "), P = k.includes("owner"), R = P || k.includes(t.module + ".write"), S = ce(() => a.value.find((x) => x.key === i.value)), j = T(!1), F = T(!1), H = ce(() => a.value.find((x) => x.path === t.home && x.method === "get") || a.value.find((x) => x.method === "get")), X = ce(() => a.value.filter((x) => x.method === "post" && /\/(RealCustomer|LegalCustomer|Item|Unit|Coupons|keys|referrer-types\/create|Order|Invoice|issue|Send)$/.test(x.path)));
    function _(x, O) {
      me();
      const A = Object.values(x.schema.properties || {});
      F.value = x.method !== "get" && !x.binary && x.schema.type !== "array" && A.length + x.params.length <= 5 && !A.some((Y) => Y.$ref || ["object", "array"].includes(Y.type)), Re(x, O);
    }
    const le = T();
    function me() {
      var x;
      I.value && ((x = S.value) == null ? void 0 : x.method) === "get" && (le.value = { key: i.value, params: { ...s.value } });
    }
    async function J() {
      const x = q.value;
      try {
        const O = await He("/v1/api/Customer/" + encodeURIComponent(x.id));
        if (q.value !== x) return;
        u.value ? u.value = O : r.value = O;
      } catch {
        h.value = l("تغییر ثبت شد. پرونده را دوباره باز کنید.", "Saved. Reopen this record.");
      }
    }
    function G() {
      if (c.value) return;
      F.value = j.value = !1;
      const x = le.value;
      le.value = void 0, x ? (Re(a.value.find((O) => O.key === x.key)), s.value = x.params, wt()) : H.value && (Re(H.value), wt());
    }
    const Z = ce(() => {
      var L, ie;
      const x = q.value;
      if (!x) return [];
      const O = x.orderId || (t.module === "order" ? x.id : null), A = x.invoiceId || (t.module === "invoice" ? x.id : null), Y = x.customerId;
      return [
        [
          "orders",
          "/v1/api/Order/{id}",
          "id",
          O,
          l("سفارش مرتبط", "Linked order")
        ],
        [
          "customers",
          "/v1/api/Customer/{id}",
          "id",
          Y,
          l("پرونده مشتری", "Customer record")
        ],
        [
          "invoices",
          "/v1/api/Invoice/{id}",
          "id",
          A,
          l("فاکتور مرتبط", "Linked invoice")
        ],
        [
          "invoices",
          "/v1/api/Invoice/Paged",
          "orderId",
          O,
          l("فاکتورهای سفارش", "Order invoices")
        ],
        [
          "orders",
          "/v1/api/Order/Paged",
          "customerId",
          t.module === "customer" && ((ie = (L = S.value) == null ? void 0 : L.resource) != null && ie.endsWith("Customer")) ? x.id : null,
          l("سفارش‌های مشتری", "Customer orders")
        ]
      ].filter(([te, , , he]) => he && te !== t.anchor && document.getElementById(te));
    });
    let W;
    function z([x, O, A, Y]) {
      const L = document.getElementById(x);
      L && (location.hash && (location.hash = x), L.dispatchEvent(
        new CustomEvent("record", { detail: { path: O, key: A, value: Y } })
      ), L.scrollIntoView({ block: "start" }));
    }
    function ge() {
      if (!W || c.value) return;
      const { path: x, key: O, value: A } = W;
      W = null;
      const Y = a.value.find((L) => L.method === "get" && L.path === x);
      Y && (Re(Y), s.value[O] = A, wt());
    }
    function w(x) {
      c.value || (W = x.detail, C.value.open ? ge() : C.value.open = !0);
    }
    pt(() => C.value.addEventListener("record", w)), Kt(() => {
      W = null;
    });
    const I = ce(() => {
      const x = r.value;
      return Array.isArray(x) ? x : Array.isArray(x == null ? void 0 : x.items) && !x.id && !x.ticket ? x.items : Array.isArray(x == null ? void 0 : x.keys) ? x.keys : null;
    }), V = T({}), oe = ce(
      () => {
        var x;
        return ((x = I.value) == null ? void 0 : x.map((O, A) => ({ ...O, ...t.module === "referral" && O.typeId ? { referralType: V.value[O.typeId] || "—" } : {}, _idx: A }))) || [];
      }
    ), Se = ce(() => {
      const x = Array.from(new Set(oe.value.flatMap((A) => Object.keys(A)))).filter(
        (A) => A !== "_idx" && !(["referral", "customer", "discount"].includes(t.module) && (/Id$/.test(A) || A === "id")) && oe.value.some((Y) => Y[A] != null && typeof Y[A] != "object")
      ), O = [
        "displayName",
        "referralType",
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
      return [...new Set(O.concat(x))].filter((A) => x.includes(A)).map((A) => {
        var Y;
        return {
          key: A,
          label: Gt(A, l),
          width: 150,
          type: typeof ((Y = oe.value.find((L) => L[A] != null)) == null ? void 0 : Y[A]) == "number" ? "number" : "text",
          format: (L) => L == null || L === "" ? "—" : A === "customerType" && [1, 2].includes(Number(L)) ? Number(L) === 1 ? l("حقیقی", "Individual") : l("حقوقی", "Company") : typeof L == "boolean" ? L ? l("بله", "Yes") : l("خیر", "No") : /At(Utc)?$/.test(A) && typeof L == "string" && Number.isFinite(Date.parse(L)) ? new Date(L).toLocaleString(l("fa-IR", "en"), { dateStyle: "short", timeStyle: "short" }) : t.module === "referral" && A === "status" && [1, 2].includes(L) ? L === 1 ? l("فعال", "Active") : l("معلق", "Suspended") : L
        };
      });
    }), je = ce(() => {
      var x, O, A;
      return ((A = (O = (x = n.value) == null ? void 0 : x.servers) == null ? void 0 : O[0]) == null ? void 0 : A.url) || "";
    }), pe = ce(
      () => a.value.filter(
        (x) => {
          var O, A, Y;
          return x.resource === ((O = S.value) == null ? void 0 : O.resource) && x !== S.value && (x.path.includes("{") || x.params.some((L) => L.name === "id") || ((A = x.schema.properties) == null ? void 0 : A.id) || ((Y = x.schema.properties) == null ? void 0 : Y.paymentId)) && !x.path.endsWith("/upload") && !x.path.endsWith("/download");
        }
      )
    ), D = ce(() => Number(s.value.pageNumber) || 1), se = ce(
      () => {
        var x;
        return (x = S.value) == null ? void 0 : x.params.some((O) => O.name === "pageNumber");
      }
    ), Me = ce(
      () => {
        var x, O, A;
        return ((x = r.value) == null ? void 0 : x.hasNext) ?? (((O = r.value) == null ? void 0 : O.totalCount) != null ? D.value * (r.value.pageSize || s.value.pageSize || 20) < r.value.totalCount : ((A = I.value) == null ? void 0 : A.length) >= (s.value.pageSize || 20));
      }
    );
    function Re(x, O) {
      var A, Y, L, ie, te;
      if (x) {
        i.value = x.key, s.value = {}, o.value = x.schema.type === "array" ? [] : {}, r.value = u.value = b.value = y.value = void 0, h.value = p.value = "";
        for (const he of x.params) {
          const ue = (O == null ? void 0 : O[he.name]) ?? { pageNumber: 1, pageSize: 20, tenantId: "local" }[he.name];
          ue != null && (s.value[he.name] = ue);
        }
        if ((A = x.schema.properties) != null && A.tenantId && (o.value.tenantId = "local"), O) {
          if (x.method === "put" && !x.path.endsWith("/Status"))
            for (const he in x.schema.properties)
              O[he] != null && (o.value[he] = JSON.parse(JSON.stringify(O[he])));
          if (x.method === "put") for (const he of ["city", "category", "country", "province", "primaryUnit", "secondaryUnit"])
            (Y = x.schema.properties) != null && Y[he + "Id"] && ((L = O[he]) != null && L.id) && (o.value[he + "Id"] = O[he].id);
          (ie = x.schema.properties) != null && ie.id && (o.value.id = O.id), (te = x.schema.properties) != null && te.paymentId && (o.value.paymentId = O.id), x.path === "/tickets/reply" && (b.value = O.id), x.method === "get" && x.params.every((he) => !he.required || s.value[he.name]) && wt(), C.value.scrollIntoView({ block: "start" });
        }
      }
    }
    async function gt(x) {
      if (g.value = x.target.open, !g.value) {
        le.value = void 0, F.value = j.value = !1, u.value = r.value = void 0, y.value = null, s.value = {}, o.value = {};
        return;
      }
      if (c.value) return;
      if (!n.value)
        try {
          n.value = await He("/admin/docs/" + t.module + "/openapi.json"), a.value = Br(n.value, t.module, l, R, P, t.anchor);
        } catch {
          h.value = l(
            "بارگیری بخش ناموفق بود. دوباره باز کنید.",
            "Reopen to retry."
          );
          return;
        }
      if (W) {
        ge();
        return;
      }
      const O = a.value.find((A) => A.path === t.home && A.method === "get") || a.value.find((A) => A.method === "get");
      Re(O), O && await wt();
    }
    function We(x) {
      let O = x.path;
      const A = new URLSearchParams();
      for (const Y of x.params) {
        const L = s.value[Y.name];
        if (Y.in === "path") {
          if (!L || [".", ".."].includes(L) || /[/?#\\]/.test(L))
            throw Error(l("شناسه را بررسی کنید.", "Check the identifier."));
          O = O.replace("{" + Y.name + "}", encodeURIComponent(L));
        } else L != null && L !== "" && A.set(Y.name, L);
      }
      return x.path === "/tickets/search" && A.set("preview", "1"), je.value + O + (A.size ? "?" + A : "");
    }
    async function wt() {
      var O;
      if (c.value) return;
      const x = S.value;
      if (x.binary && !y.value) {
        h.value = l("فایل را انتخاب کنید.", "Choose a file.");
        return;
      }
      if (!(x.method !== "get" && !await Et(
        [
          x.title,
          s.value.id || o.value.id || o.value.paymentId || o.value.code,
          o.value.broadcast ? l("ارسال به همه", "Broadcast to everyone") : "",
          l("تغییر ثبت شود؟", "Apply this change?")
        ].filter(Boolean).join(" · "),
        x.method === "delete"
      ))) {
        c.value = !0, h.value = p.value = "", r.value = u.value = void 0;
        try {
          let A = Vn(o.value);
          x.binary && (A = y.value), x.path === "/tickets/reply" && ((O = y.value) != null && O.length) && (A.attachments = await co(je.value, A.id, y.value));
          const Y = await He(
            We(x),
            x.method,
            x.method === "get" ? void 0 : A
          );
          if (!g.value) return;
          r.value = Y, t.module === "referral" && x.path === "/referrers/search" && He(je.value + "/referrer-types/search?pageNumber=1&pageSize=100").then((L) => {
            V.value = Object.fromEntries(((L == null ? void 0 : L.items) || []).map((ie) => [ie.id, ie.name]));
          }).catch(() => {
          }), x.method !== "get" && (F.value = !1, p.value = l("عملیات انجام شد.", "Saved."), x.path === "/tickets/reply" ? (Re(a.value.find((L) => L.path === "/tickets/find")), s.value.id = A.id, r.value = await He(We(S.value))) : Y || (Re(
            a.value.find((L) => L.path === t.home && L.method === "get") || a.value.find((L) => L.method === "get")
          ), r.value = await He(We(S.value)), p.value = l("تغییر ثبت شد.", "Saved.")));
        } catch (A) {
          h.value = {
            401: l("دوباره وارد شوید.", "Please sign in again."),
            403: l("اجازه این عملیات را ندارید.", "Access denied."),
            404: l("موردی پیدا نشد.", "Not found."),
            409: l("اطلاعات تغییر کرده یا تکراری است.", "Conflict or duplicate.")
          }[A.status] || A.message || l("درخواست انجام نشد.", "Request failed.");
        } finally {
          c.value = !1;
        }
      }
    }
    function $(x) {
      s.value.pageNumber = D.value + x, wt();
    }
    function E(x) {
      me(), u.value = I.value[x._idx];
      const O = pe.value.find(
        (A) => A.method === "get" && (A.path.endsWith("/{id}") || A.path.endsWith("/find"))
      );
      O && u.value.id && Re(O, u.value);
    }
    const q = ce(
      () => {
        var x, O, A;
        return u.value || ((x = r.value) == null ? void 0 : x.ticket) || ((O = r.value) != null && O.id || (A = r.value) != null && A.code ? r.value : null);
      }
    );
    return (x, O) => {
      var A, Y, L, ie, te, he, ue, be;
      return d(), f("details", {
        ref_key: "root",
        ref: C,
        class: "op",
        id: e.anchor,
        onToggle: Ve(gt, ["self"])
      }, [
        v("summary", null, [
          Q(m(e.title) + " ", 1),
          ne(R) ? U("", !0) : (d(), f("small", im, m(ne(l)("فقط خواندن", "Read only")), 1))
        ]),
        g.value ? (d(), f(B, { key: 0 }, [
          e.module === "identity" ? (d(), ve(nm, {
            key: 0,
            t: ne(l)
          }, null, 8, ["t"])) : U("", !0),
          N(Sl, {
            message: h.value,
            tone: "danger",
            onDismiss: O[0] || (O[0] = (ee) => h.value = "")
          }, null, 8, ["message"]),
          N(Sl, {
            message: p.value,
            tone: "success",
            duration: 5e3,
            onDismiss: O[1] || (O[1] = (ee) => p.value = "")
          }, null, 8, ["message"]),
          e.module === "identity" && S.value === H.value && !j.value ? (d(), f("div", sm, [
            v("span", null, m(ne(l)("نشست‌های فعال مالک", "Active owner sessions")) + " · " + m(((A = r.value) == null ? void 0 : A.activeSessions) ?? "–"), 1),
            ne(R) && ((Y = r.value) == null ? void 0 : Y.activeSessions) > 1 ? (d(), f("button", {
              key: 0,
              onClick: O[2] || (O[2] = (ee) => _(a.value.find((ke) => ke.path === "/admin/api/sessions/others")))
            }, [
              N(Ee, { name: "log-out" }),
              Q(m(ne(l)("خروج سایر نشست‌ها", "End other sessions")), 1)
            ])) : U("", !0)
          ])) : U("", !0),
          S.value ? (d(), f(B, { key: 2 }, [
            v("div", om, [
              S.value !== H.value || u.value ? (d(), ve(Be, {
                key: 0,
                class: "return-list",
                disabled: c.value,
                variant: "outline",
                onClick: G
              }, {
                default: re(() => [
                  Q(m(ne(l)("بازگشت به فهرست", "Back to list")), 1),
                  N(Ee, {
                    name: "rotate-ccw",
                    size: 16
                  })
                ]),
                _: 1
              }, 8, ["disabled"])) : (d(), f(B, { key: 1 }, [
                (d(!0), f(B, null, de(X.value, (ee) => (d(), ve(Be, {
                  class: "add-action",
                  key: ee.key,
                  disabled: c.value,
                  onClick: (ke) => _(ee)
                }, {
                  default: re(() => [
                    N(Ee, {
                      name: "plus",
                      size: 16
                    }),
                    Q(m(ee.title), 1)
                  ]),
                  _: 2
                }, 1032, ["disabled", "onClick"]))), 128)),
                v("button", {
                  type: "button",
                  class: "link advanced",
                  "aria-expanded": j.value,
                  onClick: O[3] || (O[3] = (ee) => j.value = !j.value)
                }, m(ne(l)("فیلترها و عملیات دیگر", "Filters and more actions")), 9, um)
              ], 64))
            ]),
            (d(), ve(Os(F.value ? Bt : "div"), Yt(F.value ? { modelValue: !0, title: S.value.title } : {}, {
              "onUpdate:modelValue": O[7] || (O[7] = (ee) => {
                ee || G();
              })
            }), {
              default: re(() => [
                F.value && h.value ? (d(), ve(ne(dl), {
                  key: 0,
                  tone: "danger"
                }, {
                  default: re(() => [
                    Q(m(h.value), 1)
                  ]),
                  _: 1
                })) : U("", !0),
                ye(v("form", {
                  class: "action-form",
                  "data-method": S.value.method,
                  onSubmit: Ve(wt, ["prevent"])
                }, [
                  v("div", dm, [
                    v("strong", null, m(S.value.title), 1),
                    v("span", null, m(S.value.method === "get" ? ne(l)("مشاهده", "Read") : S.value.method === "delete" ? ne(l)("حذف", "Delete") : S.value.method === "post" ? ne(l)("ثبت یا اجرا", "Submit") : ne(l)("ویرایش", "Edit")), 1)
                  ]),
                  ye(v("label", null, [
                    Q(m(ne(l)("عملیات", "Action")), 1),
                    N(Ke, null, {
                      default: re(() => [
                        v("select", {
                          value: i.value,
                          disabled: c.value,
                          onChange: O[4] || (O[4] = (ee) => Re(a.value.find((ke) => ke.key === ee.target.value)))
                        }, [
                          (d(!0), f(B, null, de(a.value, (ee) => (d(), f("option", {
                            key: ee.key,
                            value: ee.key
                          }, m(ee.title), 9, fm))), 128))
                        ], 40, cm)
                      ]),
                      _: 1
                    })
                  ], 512), [
                    [ul, j.value || !F.value && !I.value && S.value === H.value]
                  ]),
                  (d(), f("fieldset", {
                    key: i.value,
                    disabled: c.value,
                    class: "op-fields"
                  }, [
                    (d(!0), f(B, null, de(S.value.params.filter((ee) => !se.value || !["pageNumber", "pageSize"].includes(ee.name)), (ee) => (d(), ve(na, {
                      key: ee.name,
                      schema: ee.schema,
                      doc: n.value,
                      field: ee.name,
                      modelValue: s.value[ee.name],
                      "onUpdate:modelValue": (ke) => s.value[ee.name] = ke,
                      required: ee.required,
                      path: S.value.path,
                      t: ne(l)
                    }, null, 8, ["schema", "doc", "field", "modelValue", "onUpdate:modelValue", "required", "path", "t"]))), 128)),
                    (d(!0), f(B, null, de(S.value.schema.properties, (ee, ke) => {
                      var Te;
                      return ye((d(), ve(na, {
                        key: "b" + ke,
                        schema: ee,
                        doc: n.value,
                        field: ke,
                        customer: S.value.schema.properties.customerId ? o.value.customerId || "" : void 0,
                        modelValue: o.value[ke],
                        "onUpdate:modelValue": (Ie) => o.value[ke] = Ie,
                        required: (Te = S.value.schema.required) == null ? void 0 : Te.includes(ke),
                        path: S.value.path,
                        t: ne(l)
                      }, null, 8, ["schema", "doc", "field", "customer", "modelValue", "onUpdate:modelValue", "required", "path", "t"])), [
                        [ul, S.value.path !== "/tickets/reply" || !["attachment", "attachments"].includes(ke)]
                      ]);
                    }), 128)),
                    S.value.schema.type === "array" ? (d(), ve(na, {
                      key: 0,
                      schema: S.value.schema,
                      doc: n.value,
                      field: "items",
                      modelValue: o.value,
                      "onUpdate:modelValue": O[5] || (O[5] = (ee) => o.value = ee),
                      path: S.value.path,
                      t: ne(l)
                    }, null, 8, ["schema", "doc", "modelValue", "path", "t"])) : U("", !0),
                    S.value.binary || S.value.path === "/tickets/reply" ? (d(), ve(Wa, {
                      key: 1,
                      modelValue: y.value,
                      "onUpdate:modelValue": O[6] || (O[6] = (ee) => y.value = ee),
                      max: S.value.path === "/tickets/reply" ? 5 : 1,
                      limit: S.value.path === "/tickets/reply" ? 8388608 : void 0,
                      label: ne(l)("پیوست خصوصی", "Private attachment"),
                      disabled: c.value
                    }, null, 8, ["modelValue", "max", "limit", "label", "disabled"])) : U("", !0)
                  ], 8, vm)),
                  S.value.method !== "get" ? (d(), f("small", mm, m(ne(l)(
                    "مبالغ به ریال وارد می‌شوند. پیش از ثبت، مقادیر را بررسی کنید.",
                    "Amounts in IRR. Review before submitting."
                  )), 1)) : U("", !0),
                  N(Be, {
                    class: "execute",
                    type: "submit",
                    tone: S.value.method === "delete" ? "danger" : "primary",
                    busy: c.value
                  }, {
                    default: re(() => [
                      Q(m(c.value ? ne(l)("در حال اجرا…", "Working…") : S.value.title), 1)
                    ]),
                    _: 1
                  }, 8, ["tone", "busy"])
                ], 40, rm), [
                  [ul, j.value || e.module !== "identity" && (S.value.method !== "get" || !q.value) && (S.value !== H.value || !I.value && !c.value)]
                ])
              ]),
              _: 1
            }, 16)),
            e.module === "ticketing" && S.value === H.value && I.value && !j.value ? (d(), ve(Qf, {
              key: 0,
              initial: r.value,
              base: je.value,
              t: ne(l),
              write: ne(R)
            }, null, 8, ["initial", "base", "t", "write"])) : I.value && !u.value ? (d(), f(B, { key: 1 }, [
              se.value && I.value.length ? (d(), f("small", hm, m(ne(l)("جست‌وجو، فیلتر و مرتب‌سازی جدول روی همین صفحه انجام می‌شود.", "Table search, filters and sorting apply to this page.")), 1)) : U("", !0),
              Se.value.length ? (d(), ve(Tl, {
                key: i.value + D.value,
                title: e.title,
                columns: Se.value,
                rows: oe.value,
                "row-key": "_idx",
                views: ["table", "cards"],
                features: { actions: !0, filters: !0, hide: !0, density: !0, reorder: !0, pin: !0, persist: !0, pagination: !se.value, size: !se.value },
                "storage-key": e.anchor + "-" + i.value,
                locale: ne(l)("fa", "en")
              }, {
                actions: re(({ row: ee }) => [
                  N(yt, {
                    icon: "eye",
                    label: ne(l)("جزئیات", "Details"),
                    disabled: c.value,
                    onClick: (ke) => E(ee)
                  }, null, 8, ["label", "disabled", "onClick"])
                ]),
                _: 1
              }, 8, ["title", "columns", "rows", "features", "storage-key", "locale"])) : I.value.length ? (d(), ve(ka, {
                key: 2,
                value: I.value,
                t: ne(l)
              }, null, 8, ["value", "t"])) : (d(), ve(ne(Ka), {
                key: 3,
                title: ne(l)("هنوز رکوردی وجود ندارد.", "No records yet.")
              }, null, 8, ["title"])),
              se.value ? (d(), f("div", pm, [
                v("div", gm, [
                  S.value.params.some((ee) => ee.name === "pageSize") ? (d(), f("label", ym, [
                    Q(m(ne(l)("ردیف", "Rows")) + " ", 1),
                    N(Ke, null, {
                      default: re(() => [
                        ye(v("select", {
                          "onUpdate:modelValue": O[8] || (O[8] = (ee) => s.value.pageSize = ee),
                          disabled: c.value,
                          onChange: O[9] || (O[9] = (ee) => $(1 - D.value))
                        }, [
                          (d(), f(B, null, de([10, 20, 50, 100], (ee) => v("option", {
                            key: ee,
                            value: ee
                          }, m(ee.toLocaleString(ne(l)("fa", "en"))), 9, km)), 64))
                        ], 40, bm), [
                          [
                            Ye,
                            s.value.pageSize,
                            void 0,
                            { number: !0 }
                          ]
                        ])
                      ]),
                      _: 1
                    })
                  ])) : U("", !0),
                  v("span", wm, m(ne(l)("صفحهٔ ", "Page ")) + m(D.value.toLocaleString(ne(l)("fa", "en"))), 1),
                  D.value > 1 || Me.value ? (d(), ve(ne(_l), {
                    key: 1,
                    "model-value": D.value,
                    locale: ne(l)("fa", "en"),
                    total: Math.max(D.value + +!!Me.value, Math.ceil((((L = r.value) == null ? void 0 : L.totalCount) || 0) / (s.value.pageSize || 20))),
                    "onUpdate:modelValue": O[10] || (O[10] = (ee) => !c.value && $(ee - D.value))
                  }, null, 8, ["model-value", "locale", "total"])) : U("", !0)
                ])
              ])) : U("", !0)
            ], 64)) : U("", !0),
            Z.value.length ? (d(), f("div", Cm, [
              (d(!0), f(B, null, de(Z.value, (ee) => (d(), f("button", {
                class: "link",
                onClick: (ke) => z(ee)
              }, m(ee[4]), 9, $m))), 256))
            ])) : U("", !0),
            (ie = r.value) != null && ie.token || (te = r.value) != null && te.activationKey ? (d(), f("p", Sm, m(ne(l)(
              "این کلید یک بار نمایش داده می‌شود. آن را در جای امن ذخیره کنید.",
              "Save the one-time key securely."
            )), 1)) : U("", !0),
            e.module === "customer" && ((he = q.value) != null && he.id) && ((ue = S.value.resource) != null && ue.endsWith("Customer")) && S.value.method === "get" ? (d(), ve(ov, {
              key: q.value.id,
              customer: q.value,
              write: ne(R),
              t: ne(l),
              onReload: J
            }, null, 8, ["customer", "write", "t"])) : U("", !0),
            q.value && ["customer", "referral", "discount"].includes(e.module) ? (d(), ve(Vf, {
              key: 5,
              record: q.value,
              types: V.value,
              module: e.module,
              t: ne(l)
            }, null, 8, ["record", "types", "module", "t"])) : (e.module !== "identity" || j.value) && (u.value != null || !I.value && r.value != null) ? (d(), ve(ka, {
              key: 6,
              value: u.value ?? r.value,
              t: ne(l)
            }, null, 8, ["value", "t"])) : U("", !0),
            (be = r.value) != null && be.ticket ? (d(!0), f(B, { key: 7 }, de(r.value.messages, (ee) => (d(), f(B, null, [
              (d(!0), f(B, null, de(ne(fo)(ee), (ke, Te) => (d(), f("a", {
                key: ke,
                href: je.value + "/tickets/download?id=" + encodeURIComponent(r.value.ticket.id) + "&file=" + encodeURIComponent(ke.slice(6)),
                download: ""
              }, m(ne(l)("دریافت پیوست", "Download attachment")) + " · " + m(ee.authorName) + " · " + m(Te + 1), 9, xm))), 128))
            ], 64))), 256)) : U("", !0),
            q.value ? (d(), f("div", Vm, [
              (d(!0), f(B, null, de(pe.value, (ee) => (d(), f("button", {
                key: ee.key,
                disabled: c.value,
                onClick: (ke) => _(ee, q.value)
              }, m(ee.title), 9, Im))), 128))
            ])) : U("", !0)
          ], 64)) : U("", !0)
        ], 64)) : U("", !0)
      ], 40, am);
    };
  }
};
function rt(e, t, l, n, a) {
  return (i) => () => fe(Tm, { module: e, anchor: t, title: i(l, n), home: a, t: i });
}
const Pm = rt("basket", "baskets", "سبدهای خرید", "Baskets", "/v1/api/Basket/Paged"), Em = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Pm
}, Symbol.toStringTag, { value: "Module" })), Om = ["id"], Um = { class: "place-actions" }, Am = { key: 1 }, Mm = { key: 1 }, Ja = {
  __name: "Locations",
  props: ["t", "depth", "anchor"],
  setup(e) {
    const t = [
      { api: "Country", title: e.t("کشورها", "Countries"), code: "isoCode", caption: e.t("کد ISO", "ISO code") },
      { api: "Province", title: e.t("استان‌ها", "Provinces"), code: "code", caption: e.t("کد استان", "Province code") },
      { api: "City", title: e.t("شهرها", "Cities") }
    ], l = T([]), n = T([]), a = T(!1), i = T(""), s = T(""), o = T({}), r = T(!1), u = T(!1), c = ce(() => l.value.map(Ni)), h = ce(() => t[e.depth]), p = ce(() => [{ key: "name", label: e.t("نام", "Name"), width: 260 }, ...e.depth ? [{ key: "parent", label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"), width: 210 }] : [], ...h.value.code ? [{ key: h.value.code, label: h.value.caption, width: 140 }] : []]);
    async function g(P, R = "GET", S) {
      const j = await fetch("/v1/api/" + P, { method: R, headers: { "X-Carvanak": "1", "Content-Type": "application/json" }, body: S && JSON.stringify(S) });
      if (!j.ok) throw Error(j.status === 409 ? e.t("نام تکراری است یا رکورد وابسته دارد.", "Duplicate or linked record.") : e.t("درخواست انجام نشد. اطلاعات و مجوز را بررسی کنید.", "Check input and permissions."));
      return R === "GET" ? j.json() : null;
    }
    let y;
    async function b() {
      y == null || y.abort();
      const P = y = new AbortController(), R = e.depth;
      a.value = !0, i.value = "";
      try {
        const [S, j] = await Promise.all([wa(t[R].api, P.signal), R ? wa(t[R - 1].api, P.signal) : []]);
        if (P.signal.aborted) return;
        n.value = S.map((F) => ({ ...F, parent: Ni(F.province || F.country || {}).label })), l.value = j;
      } catch {
        P.signal.aborted || (i.value = e.t("بارگیری موقعیت‌ها ناموفق بود.", "Could not load locations."));
      } finally {
        P === y && (a.value = !1);
      }
    }
    function C(P = {}, R = !1) {
      var S, j;
      i.value = s.value = "", o.value = { ...P, parentId: ((S = P.province) == null ? void 0 : S.id) || ((j = P.country) == null ? void 0 : j.id) }, u.value = R, r.value = !0;
    }
    async function k() {
      var X, _;
      if (a.value) return;
      const { id: P, name: R } = o.value;
      if (!(R != null && R.trim())) {
        i.value = e.t("نام را وارد کنید.", "Enter a name.");
        return;
      }
      const { api: S, code: j } = h.value, F = l.value.find((le) => le.id === o.value.parentId);
      if (e.depth && !F && !u.value) {
        i.value = e.t("والد را انتخاب کنید.", "Select a parent.");
        return;
      }
      const H = { name: R.trim(), countryId: e.depth === 1 ? F == null ? void 0 : F.id : (X = F == null ? void 0 : F.country) == null ? void 0 : X.id, provinceId: e.depth === 2 ? F == null ? void 0 : F.id : void 0 };
      j && (H[j] = ((_ = o.value[j]) == null ? void 0 : _.trim()) || null), a.value = !0;
      try {
        await g(S + (P ? "/" + P : ""), u.value ? "DELETE" : P ? "PUT" : "POST", u.value ? void 0 : H), r.value = !1, s.value = u.value ? e.t("حذف شد.", "Deleted.") : e.t("ذخیره شد.", "Saved.");
      } catch (le) {
        i.value = le.message;
        return;
      } finally {
        a.value = !1;
      }
      await b();
    }
    return (P, R) => (d(), f("details", {
      id: e.anchor,
      class: "places",
      onToggle: R[8] || (R[8] = Ve((S) => S.target.open && b(), ["self"]))
    }, [
      v("summary", null, m(h.value.title), 1),
      r.value ? U("", !0) : (d(), ve(Sl, {
        key: 0,
        tone: "danger",
        message: i.value,
        onDismiss: R[0] || (R[0] = (S) => i.value = "")
      }, null, 8, ["message"])),
      N(Sl, {
        tone: "success",
        message: s.value,
        duration: 5e3,
        onDismiss: R[1] || (R[1] = (S) => s.value = "")
      }, null, 8, ["message"]),
      (d(), ve(Tl, {
        "action-width": 170,
        key: e.depth,
        title: h.value.title,
        rows: n.value,
        columns: p.value,
        "row-key": "id",
        locale: e.t("fa", "en"),
        views: ["table", "cards"],
        features: { actions: !0, filters: !0, density: !0, persist: !0 },
        "storage-key": "places-" + e.depth,
        "aria-busy": a.value
      }, {
        toolbar: re(() => [
          N(Be, {
            class: "add-action",
            disabled: a.value,
            onClick: R[2] || (R[2] = (S) => C())
          }, {
            default: re(() => [
              Q(m(e.t("افزودن", "Add")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        actions: re(({ row: S }) => [
          v("div", Um, [
            N(yt, {
              icon: "pencil",
              label: e.t("ویرایش", "Edit"),
              disabled: a.value,
              onClick: (j) => C(S)
            }, null, 8, ["label", "disabled", "onClick"]),
            N(yt, {
              icon: "trash",
              tone: "danger",
              label: e.t("حذف", "Delete"),
              disabled: a.value,
              onClick: (j) => C(S, !0)
            }, null, 8, ["label", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }, 8, ["title", "rows", "columns", "locale", "storage-key", "aria-busy"])),
      N(Bt, {
        modelValue: r.value,
        "onUpdate:modelValue": [
          R[6] || (R[6] = (S) => r.value = S),
          R[7] || (R[7] = (S) => i.value = "")
        ],
        title: h.value.title
      }, {
        default: re(() => [
          v("form", {
            onSubmit: Ve(k, ["prevent"])
          }, [
            i.value ? (d(), ve(ne(dl), {
              key: 0,
              tone: "danger"
            }, {
              default: re(() => [
                Q(m(i.value), 1)
              ]),
              _: 1
            })) : U("", !0),
            u.value ? (d(), f("p", Am, m(o.value.name) + " · " + m(e.t("این رکورد حذف شود؟", "Delete this record?")), 1)) : (d(), f(B, { key: 2 }, [
              N(Fe, {
                modelValue: o.value.name,
                "onUpdate:modelValue": R[3] || (R[3] = (S) => o.value.name = S),
                name: "name",
                label: e.t("نام", "Name"),
                required: "",
                autofocus: ""
              }, null, 8, ["modelValue", "label"]),
              e.depth ? (d(), ve(Tt, {
                key: 0,
                modelValue: o.value.parentId,
                "onUpdate:modelValue": R[4] || (R[4] = (S) => o.value.parentId = S),
                label: e.depth === 1 ? e.t("کشور", "Country") : e.t("استان و کشور", "Province and country"),
                searchable: "",
                required: "",
                options: c.value,
                disabled: !!o.value.id
              }, null, 8, ["modelValue", "label", "options", "disabled"])) : U("", !0),
              e.depth && o.value.id ? (d(), f("small", Mm, m(e.t("والد پس از ثبت ثابت است.", "The parent is fixed after creation.")), 1)) : U("", !0),
              h.value.code ? (d(), ve(Fe, {
                key: 2,
                modelValue: o.value[h.value.code],
                "onUpdate:modelValue": R[5] || (R[5] = (S) => o.value[h.value.code] = S),
                name: h.value.code,
                label: h.value.caption,
                dir: "ltr"
              }, null, 8, ["modelValue", "name", "label"])) : U("", !0)
            ], 64)),
            N(Be, {
              type: "submit",
              tone: u.value ? "danger" : "primary",
              busy: a.value
            }, {
              default: re(() => [
                Q(m(u.value ? e.t("تأیید حذف", "Confirm deletion") : e.t("ثبت موقعیت", "Save location")), 1)
              ]),
              _: 1
            }, 8, ["tone", "busy"])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 40, Om));
  }
}, Rm = (e) => () => fe(Ja, { t: e, depth: 2, anchor: "cities" }), Nm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Rm
}, Symbol.toStringTag, { value: "Module" })), jm = rt("integration", "connections", "کلیدها و گزارش اتصال", "Integration access", "/integration/keys"), qm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: jm
}, Symbol.toStringTag, { value: "Module" })), Dm = { class: "library" }, Lm = { class: "media-space" }, Fm = ["max", "value", "aria-label"], Bm = ["disabled"], zm = {
  key: 0,
  class: "file-actions"
}, Hm = ["disabled"], Km = ["disabled"], Wm = ["disabled"], Jm = ["disabled", "aria-pressed"], Gm = ["disabled"], Xm = { key: 0 }, Ym = { key: 1 }, Zm = { value: "" }, Qm = {
  key: 3,
  role: "alert"
}, _m = ["disabled"], eh = ["aria-label"], th = ["aria-pressed", "disabled", "onClick"], lh = { value: "" }, nh = ["disabled"], ah = {
  key: 2,
  role: "alert"
}, ih = { role: "status" }, sh = { class: "media-cards" }, oh = ["aria-pressed", "onClick"], uh = { key: 0 }, rh = ["src", "alt"], dh = { key: 2 }, ch = { key: 3 }, fh = {
  key: 4,
  class: "pair"
}, vh = ["disabled"], mh = ["disabled"], hh = ["src", "alt"], ph = ["href"], gh = {
  key: 1,
  role: "alert"
}, yh = ["disabled"], bh = ["disabled"], vo = /* @__PURE__ */ Il({
  __name: "MediaLibrary",
  props: {
    t: { type: Function },
    picker: { type: Boolean }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = t, n = T([]), a = T([]), i = T(0), s = T(0), o = T(0), r = T(0), u = T(""), c = T(""), h = T(!1), p = T(!1), g = T(""), y = T(""), b = T(!1), C = T(), k = T(), P = T(""), R = T(!!e.picker), S = (pe) => "/media/library/" + pe;
    function j(pe) {
      return Intl.NumberFormat(document.documentElement.lang, {
        maximumFractionDigits: 1
      }).format(
        pe >= 1073741824 ? pe / 1073741824 : pe >= 1048576 ? pe / 1048576 : pe / 1024
      ) + (pe >= 1073741824 ? " GiB" : pe >= 1048576 ? " MiB" : " KiB");
    }
    async function F(pe, D = "GET", se) {
      const Me = await fetch("/api/v1/media" + pe, {
        method: D,
        headers: {
          "X-Carvanak": "1",
          "Content-Type": se instanceof File ? "application/octet-stream" : "application/json"
        },
        body: se,
        cache: "no-store"
      });
      if (!Me.ok) throw Me.status;
      if (Me.status !== 204) return Me.json();
    }
    async function H(pe) {
      if (!p.value) {
        p.value = !0, g.value = "", y.value = "";
        try {
          await pe();
        } catch (D) {
          const se = {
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
          g.value = se[Number(D)] || e.t("درخواست انجام نشد.", "Request failed.");
        } finally {
          p.value = !1;
        }
      }
    }
    const X = T([]), _ = T(!1), le = T(""), me = T(""), J = T(!1), G = ce(() => Array.from(new Set(a.value.flatMap((pe) => pe.split("/").map((D, se, Me) => Me.slice(0, se + 1).join("/")))))), Z = ce(() => G.value.filter((pe) => pe.split("/").slice(0, -1).join("/") === c.value)), W = ce(() => c.value ? c.value.split("/").map((pe, D, se) => se.slice(0, D + 1).join("/")) : []);
    function z(pe) {
      c.value = P.value = pe, u.value = "", h.value = !1, H(() => V());
    }
    function ge(pe) {
      if (e.picker) return l("pick", pe.id);
      if (!_.value) return Se(pe);
      X.value = X.value.includes(pe) ? X.value.filter((D) => D !== pe) : [...X.value, pe];
    }
    function w(pe) {
      g.value = "", le.value = pe, me.value = pe === "rename" ? c.value : pe === "create" && c.value ? c.value + "/" : "", J.value = !0;
    }
    function I() {
      H(async () => {
        const pe = le.value === "move";
        await F("?organize=1", "POST", JSON.stringify({
          action: le.value,
          source: pe || le.value === "create" ? "" : c.value,
          destination: me.value.trim(),
          files: pe ? X.value.map(({ id: D, revision: se }) => ({ id: D, revision: se })) : []
        })), c.value = P.value = le.value === "remove" ? W.value.at(-2) || "" : me.value.trim(), J.value = _.value = !1, u.value = "", h.value = !1, await V(), y.value = e.t("تغییرات ذخیره شد.", "Changes saved.");
      });
    }
    async function V(pe = 0) {
      const D = await F(
        "?" + new URLSearchParams({
          q: u.value,
          folder: c.value,
          unused: h.value ? "1" : "0",
          images: e.picker ? "1" : "0",
          offset: String(pe)
        })
      );
      X.value = [], n.value = D.files, a.value = D.folders, i.value = D.used, s.value = D.quota, o.value = D.total, r.value = pe;
    }
    pt(() => H(() => V()));
    function oe() {
      const pe = k.value;
      pe && H(async () => {
        const D = await ro(() => F(
          "?" + new URLSearchParams({
            name: pe.name,
            imageOnly: String(!!e.picker),
            public: String(R.value),
            folder: P.value
          }),
          "POST",
          pe
        ));
        u.value = "", c.value = P.value, h.value = !1, k.value = void 0, await V(), y.value = e.t("در کتابخانه موجود است · ", "Available in library · ") + D.name, e.picker && D.thumbnail && l("pick", D.id);
      });
    }
    function Se(pe) {
      g.value = "", C.value = { ...pe }, b.value = !0;
    }
    async function je(pe = !1) {
      const D = C.value;
      pe && !await Et(e.t("فایل حذف شود؟ ", "Delete file? ") + D.name) || H(async () => {
        await F(
          "/" + D.id,
          pe ? "DELETE" : "PUT",
          JSON.stringify({
            name: D.name,
            folder: D.folder,
            public: D.public,
            alt: D.alt,
            revision: D.revision
          })
        ), b.value = !1, await V(), y.value = e.t("انجام شد.", "Done.");
      });
    }
    return (pe, D) => (d(), f("div", Dm, [
      v("div", Lm, [
        v("strong", null, m(e.t("فضای مصرف‌شده", "Storage used")), 1),
        v("span", null, m((s.value ? i.value / s.value : 0).toLocaleString(e.t("fa", "en"), { style: "percent", maximumFractionDigits: 3 })), 1),
        v("bdi", null, m(j(i.value)) + " / " + m(j(s.value)), 1),
        v("progress", {
          class: ze({ occupied: i.value > 0 }),
          max: s.value || 1,
          value: i.value,
          "aria-label": e.t("فضای رسانه", "Storage")
        }, null, 10, Fm)
      ]),
      v("form", {
        class: "media-tools",
        onSubmit: Ve(oe, ["prevent"])
      }, [
        N(Wa, {
          modelValue: k.value,
          "onUpdate:modelValue": D[0] || (D[0] = (se) => k.value = se),
          disabled: p.value,
          accept: e.picker ? "image/png,image/jpeg,image/webp" : void 0,
          label: e.t("انتخاب فایل", "Choose file")
        }, null, 8, ["modelValue", "disabled", "accept", "label"]),
        N(Fe, {
          label: e.t("پوشهٔ مقصد", "Destination folder"),
          modelValue: P.value,
          "onUpdate:modelValue": D[1] || (D[1] = (se) => P.value = se),
          placeholder: "products/summer"
        }, null, 8, ["label", "modelValue"]),
        e.picker ? U("", !0) : (d(), ve(Qt, {
          key: 0,
          kind: "switch",
          modelValue: R.value,
          "onUpdate:modelValue": D[2] || (D[2] = (se) => R.value = se)
        }, {
          default: re(() => [
            Q(m(e.t("دسترسی عمومی", "Public")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])),
        v("button", {
          class: "add-action",
          disabled: p.value || !k.value
        }, m(e.picker ? e.t("بارگذاری عمومی", "Upload public image") : e.t("بارگذاری", "Upload")), 9, Bm)
      ], 32),
      v("small", null, m(e.t(
        "تصویر تا ۱۲ مگابایت · سایر فایل‌ها تا ۶۴ مگابایت. تصویر به WebP تبدیل می‌شود.",
        "Images up to 12 MiB, other files up to 64 MiB. Images are converted to WebP."
      )), 1),
      e.picker ? U("", !0) : (d(), f("div", zm, [
        v("button", {
          class: "add-action",
          disabled: p.value,
          onClick: D[3] || (D[3] = (se) => w("create"))
        }, m(e.t("پوشهٔ جدید", "New folder")), 9, Hm),
        c.value ? (d(), f("button", {
          key: 0,
          disabled: p.value,
          onClick: D[4] || (D[4] = (se) => w("rename"))
        }, m(e.t("تغییر مسیر پوشه", "Rename folder")), 9, Km)) : U("", !0),
        c.value && !Z.value.length && !o.value ? (d(), f("button", {
          key: 1,
          disabled: p.value,
          onClick: D[5] || (D[5] = (se) => w("remove"))
        }, m(e.t("حذف پوشهٔ خالی", "Remove empty folder")), 9, Wm)) : U("", !0),
        v("button", {
          disabled: p.value,
          "aria-pressed": _.value,
          onClick: D[6] || (D[6] = (se) => {
            _.value = !_.value, X.value = [];
          })
        }, m(_.value ? e.t("لغو انتخاب", "Cancel") : e.t("انتخاب چند فایل", "Select files")), 9, Jm),
        X.value.length ? (d(), f("button", {
          key: 2,
          disabled: p.value,
          onClick: D[7] || (D[7] = (se) => w("move"))
        }, m(e.t("انتقال", "Move")) + " · " + m(X.value.length.toLocaleString(e.t("fa", "en"))), 9, Gm)) : U("", !0)
      ])),
      N(Bt, {
        modelValue: J.value,
        "onUpdate:modelValue": D[10] || (D[10] = (se) => J.value = se),
        title: e.t("مدیریت پوشه‌ها", "Manage folders")
      }, {
        default: re(() => [
          v("form", {
            class: "staff-card-form",
            onSubmit: Ve(I, ["prevent"])
          }, [
            le.value === "remove" ? (d(), f("p", Xm, [
              Q(m(e.t("پوشهٔ خالی حذف شود؟", "Delete empty folder?")) + " ", 1),
              v("bdi", null, m(c.value), 1)
            ])) : le.value === "move" ? (d(), f("label", Ym, [
              Q(m(e.t("مقصد", "Destination")), 1),
              N(Ke, null, {
                default: re(() => [
                  ye(v("select", {
                    "onUpdate:modelValue": D[8] || (D[8] = (se) => me.value = se)
                  }, [
                    v("option", Zm, m(e.t("ریشه", "Root")), 1),
                    (d(!0), f(B, null, de(G.value, (se) => (d(), f("option", { key: se }, m(se), 1))), 128))
                  ], 512), [
                    [Ye, me.value]
                  ])
                ]),
                _: 1
              })
            ])) : (d(), ve(Fe, {
              key: 2,
              modelValue: me.value,
              "onUpdate:modelValue": D[9] || (D[9] = (se) => me.value = se),
              label: e.t("مسیر جدید پوشه", "New folder path"),
              required: "",
              maxlength: "180"
            }, null, 8, ["modelValue", "label"])),
            g.value ? (d(), f("p", Qm, m(g.value), 1)) : U("", !0),
            v("button", { disabled: p.value }, m(le.value === "remove" ? e.t("حذف", "Delete") : e.t("ذخیره", "Save")), 9, _m)
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"]),
      a.value.length ? (d(), f("nav", {
        key: 1,
        class: "folder-strip",
        "aria-label": e.t("پوشه‌ها", "Folders")
      }, [
        (d(!0), f(B, null, de(["", ...W.value, ...Z.value], (se) => (d(), f("button", {
          type: "button",
          "aria-pressed": c.value === se,
          disabled: p.value,
          onClick: (Me) => z(se)
        }, [
          N(Ee, {
            name: "folder-open",
            size: 17
          }),
          Q(m(se.split("/").pop() || e.t("همهٔ فایل‌ها", "All files")), 1)
        ], 8, th))), 256))
      ], 8, eh)) : U("", !0),
      v("form", {
        class: "media-tools media-search",
        onSubmit: D[15] || (D[15] = Ve((se) => H(() => V()), ["prevent"]))
      }, [
        N(Fe, {
          modelValue: u.value,
          "onUpdate:modelValue": D[11] || (D[11] = (se) => u.value = se),
          type: "search",
          label: e.t("نام یا متن جایگزین", "Name or alt text")
        }, null, 8, ["modelValue", "label"]),
        v("label", null, [
          Q(m(e.t("پوشه", "Folder")), 1),
          N(Ke, null, {
            default: re(() => [
              ye(v("select", {
                "onUpdate:modelValue": D[12] || (D[12] = (se) => c.value = se),
                onChange: D[13] || (D[13] = (se) => z(c.value))
              }, [
                v("option", lh, m(e.t("همه", "All")), 1),
                (d(!0), f(B, null, de(G.value, (se) => (d(), f("option", { key: se }, m(se), 1))), 128))
              ], 544), [
                [Ye, c.value]
              ])
            ]),
            _: 1
          })
        ]),
        N(Qt, {
          modelValue: h.value,
          "onUpdate:modelValue": D[14] || (D[14] = (se) => h.value = se)
        }, {
          default: re(() => [
            Q(m(e.t("بدون ارجاع", "Unlinked")), 1)
          ]),
          _: 1
        }, 8, ["modelValue"]),
        v("button", { disabled: p.value }, m(e.t("جست‌وجو در رسانه", "Find media")), 9, nh)
      ], 32),
      g.value && !b.value && !J.value ? (d(), f("p", ah, m(g.value), 1)) : U("", !0),
      v("p", ih, m(p.value ? e.t("در حال پردازش…", "Working…") : y.value), 1),
      v("div", sh, [
        (d(!0), f(B, null, de(n.value, (se) => (d(), f("button", {
          key: se.id,
          type: "button",
          class: "asset",
          "aria-pressed": _.value ? X.value.includes(se) : void 0,
          onClick: (Me) => ge(se)
        }, [
          _.value ? (d(), f("span", uh, m(X.value.includes(se) ? e.t("✓ انتخاب شد", "✓ Selected") : e.t("انتخاب", "Select")), 1)) : U("", !0),
          se.thumbnail ? (d(), f("img", {
            key: 1,
            src: S(se.id) + "?thumb=1",
            alt: se.alt,
            loading: "lazy"
          }, null, 8, rh)) : (d(), f("bdi", dh, m(se.mime), 1)),
          D[25] || (D[25] = Q()),
          v("bdi", null, m(se.name), 1),
          v("small", null, m(se.public ? e.t("عمومی", "Public") : e.t("خصوصی", "Private")) + " · " + m(j(se.size + se.thumbnail)) + " · " + m(se.references) + " " + m(e.t("ارجاع", "links")), 1)
        ], 8, oh))), 128))
      ]),
      !o.value && !p.value ? (d(), f("p", ch, m(e.t("فایلی پیدا نشد.", "No files found.")), 1)) : U("", !0),
      o.value > 30 ? (d(), f("div", fh, [
        v("button", {
          type: "button",
          disabled: !r.value,
          onClick: D[16] || (D[16] = (se) => H(() => V(r.value - 30)))
        }, m(e.t("قبلی", "Previous")), 9, vh),
        v("button", {
          type: "button",
          disabled: r.value + 30 >= o.value,
          onClick: D[17] || (D[17] = (se) => H(() => V(r.value + 30)))
        }, m(e.t("بعدی", "Next")), 9, mh)
      ])) : U("", !0),
      N(Bt, {
        modelValue: b.value,
        "onUpdate:modelValue": D[24] || (D[24] = (se) => b.value = se),
        title: e.t("مشخصات فایل", "File details")
      }, {
        default: re(() => [
          C.value ? (d(), f("form", {
            key: 0,
            onSubmit: D[23] || (D[23] = Ve((se) => je(), ["prevent"]))
          }, [
            v("bdi", null, m(C.value.id), 1),
            C.value.thumbnail ? (d(), f("img", {
              key: 0,
              src: S(C.value.id) + "?thumb=1",
              alt: C.value.alt
            }, null, 8, hh)) : U("", !0),
            N(Fe, {
              required: "",
              modelValue: C.value.name,
              "onUpdate:modelValue": D[18] || (D[18] = (se) => C.value.name = se),
              label: e.t("نام فایل", "File name")
            }, null, 8, ["modelValue", "label"]),
            N(Fe, {
              modelValue: C.value.folder,
              "onUpdate:modelValue": D[19] || (D[19] = (se) => C.value.folder = se),
              label: e.t("پوشه", "Folder")
            }, null, 8, ["modelValue", "label"]),
            N(Fe, {
              modelValue: C.value.alt,
              "onUpdate:modelValue": D[20] || (D[20] = (se) => C.value.alt = se),
              label: e.t("متن جایگزین", "Alt text")
            }, null, 8, ["modelValue", "label"]),
            N(Qt, {
              modelValue: C.value.public,
              "onUpdate:modelValue": D[21] || (D[21] = (se) => C.value.public = se),
              disabled: !!C.value.references
            }, {
              default: re(() => [
                Q(m(e.t("دسترسی عمومی", "Public")), 1)
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            v("a", {
              href: S(C.value.id) + "?download=1"
            }, m(e.t("دریافت فایل", "Download")), 9, ph),
            g.value ? (d(), f("p", gh, m(g.value), 1)) : U("", !0),
            v("button", { disabled: p.value }, m(e.t("ذخیرهٔ فایل", "Save file")), 9, yh),
            v("button", {
              class: "link",
              type: "button",
              disabled: p.value || !!C.value.references,
              onClick: D[22] || (D[22] = (se) => je(!0))
            }, m(e.t("حذف فایل", "Delete file")), 9, bh)
          ], 32)) : U("", !0)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ]));
  }
}), Tn = /* @__PURE__ */ Il({
  __name: "MediaPicker",
  props: {
    t: { type: Function },
    label: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const l = T(!1), n = t, a = document.body.dataset.media !== "false";
    return (i, s) => a ? (d(), f(B, { key: 0 }, [
      v("button", {
        type: "button",
        class: "link",
        onClick: s[0] || (s[0] = (o) => l.value = !0)
      }, m(e.label), 1),
      (d(), ve(ru, { to: "body" }, [
        N(Bt, {
          modelValue: l.value,
          "onUpdate:modelValue": s[2] || (s[2] = (o) => l.value = o),
          title: e.label
        }, {
          default: re(() => [
            l.value ? (d(), ve(vo, {
              key: 0,
              t: e.t,
              picker: "",
              onPick: s[1] || (s[1] = (o) => {
                n("pick", o), l.value = !1;
              })
            }, null, 8, ["t"])) : U("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]))
    ], 64)) : U("", !0);
  }
}), kh = ["id"], wh = ["aria-pressed", "onClick"], Ch = { class: "pub-grid" }, $h = ["placeholder", "aria-label"], Sh = { class: "pub-line" }, xh = { key: 0 }, Vh = ["onClick", "aria-pressed"], Ih = ["title"], Th = {
  key: 0,
  "aria-hidden": "true"
}, Ph = ["value"], Eh = { key: 0 }, Oh = { key: 0 }, Uh = { class: "pub-line" }, Ah = ["aria-label"], Mh = {
  key: 0,
  class: "pub-check"
}, Rh = ["onUpdate:modelValue"], Nh = ["value"], jh = { class: "pub-line" }, qh = ["src"], Dh = ["onClick"], Lh = { key: 6 }, Fh = { class: "pub-line" }, Bh = ["onUpdate:modelValue", "aria-label"], zh = { class: "pub-check" }, Hh = ["disabled"], Kh = ["href"], Wh = ["disabled"], Jh = {
  role: "status",
  "aria-live": "polite"
}, mo = /* @__PURE__ */ Il({
  __name: "Publishing",
  props: {
    t: { type: Function },
    module: {}
  },
  setup(e) {
    const t = e.module === "navigation", l = "/api/v1/" + e.module, n = {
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
    }, i = T([]), s = T([]), o = T([]), r = T([]), u = T({}), c = T("page"), h = T("header"), p = T(!1), g = T(""), y = T(""), b = T(""), C = T(""), k = T({}), P = T({}), R = {
      start: e.t("شروع انتشار", "Publish from"),
      end: e.t("پایان نمایش", "Hide from")
    };
    function S(w) {
      const I = w ? { ...i.value.find((V) => V.id === w.id) || w } : t ? {
        location: h.value,
        kind: "link",
        target: "",
        auto: !1,
        icon: ""
      } : {
        kind: c.value,
        products: [],
        tags: [],
        brand: "",
        category: "",
        maxPrice: 0
      };
      u.value = {
        title: "",
        parent: "",
        position: 0,
        image: "",
        published: !1,
        ...I
      }, C.value = (I.tags || []).join("، ");
      for (const V of Object.keys(R)) {
        const oe = I[V] ? new Date(I[V]) : null, Se = oe ? new Date(oe.getTime() - oe.getTimezoneOffset() * 6e4).toISOString() : "";
        k.value[V] = Se.slice(0, 10), P.value[V] = Se.slice(11, 16) || "00:00";
      }
    }
    S();
    async function j(w, I = "GET", V) {
      const oe = await fetch(w, {
        method: I,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: V ? JSON.stringify(V) : void 0
      });
      if (!oe.ok)
        throw new Error(
          oe.status === 409 ? e.t(
            "نامک تکراری، ارجاع فعال یا تغییر همزمان. فهرست را تازه کنید.",
            "Duplicate slug, dependency or stale revision. Refresh."
          ) : oe.status === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "محتوا، تصویر، مقصد و زمان‌ها را بررسی کنید.",
            "Check content, images, destination and dates."
          )
        );
      return oe.status === 204 ? null : oe.json();
    }
    async function F(w) {
      if (!p.value) {
        p.value = !0, g.value = "";
        try {
          await w();
        } catch (I) {
          g.value = I.message;
        } finally {
          p.value = !1;
        }
      }
    }
    async function H() {
      const [w, I, V] = await Promise.all([
        j(l),
        j("/api/v1/catalog/taxonomy"),
        t ? j("/api/v1/content") : null
      ]);
      i.value = w, o.value = I.terms, s.value = V || w, await X();
    }
    async function X() {
      const w = await j(
        "/api/v1/catalog/groups?q=" + encodeURIComponent(b.value)
      ), I = r.value.filter(
        (V) => {
          var oe;
          return u.value.target === V.id || ((oe = u.value.products) == null ? void 0 : oe.includes(V.id));
        }
      );
      r.value = [
        ...new Map([...I, ...w].map((V) => [V.id, V])).values()
      ];
    }
    function _(w) {
      t ? h.value = w : c.value = w, y.value = "", g.value = "", S();
    }
    const le = ce(
      () => i.value.filter(
        (w) => t ? w.location === h.value : w.kind === c.value
      )
    );
    function me(w, I) {
      const V = [w.title || w.name];
      let oe = w.parent;
      for (; oe && V.length < 10; ) {
        const Se = I.find((je) => je.id === oe);
        if (!Se) break;
        V.unshift(Se.title || Se.name), oe = Se.parent;
      }
      return V.join(" / ");
    }
    const J = ce(() => {
      const w = t ? le.value : i.value.filter((pe) => pe.kind === "category"), I = /* @__PURE__ */ new Map(), V = new Set(w.map((pe) => pe.id));
      for (const pe of w) {
        const D = V.has(pe.parent) ? pe.parent : "";
        I.has(D) || I.set(D, []), I.get(D).push(pe);
      }
      const oe = [], Se = /* @__PURE__ */ new Set();
      function je(pe, D, se) {
        for (const Me of (I.get(pe) || []).sort((Re, gt) => Re.position - gt.position || Re.title.localeCompare(gt.title, "fa"))) {
          if (Se.has(Me.id)) continue;
          Se.add(Me.id);
          const Re = se || Me.id === u.value.id;
          oe.push({ ...Me, depth: D, omit: Re, label: me(Me, w), branch: I.has(Me.id) }), je(Me.id, D + 1, Re);
        }
      }
      return je("", 0, !1), oe;
    }), G = ce(() => J.value.filter((w) => !w.omit)), Z = ce(() => (t || c.value === "category" ? J.value : le.value.map((I) => ({ ...I, label: me(I, i.value), depth: 0 }))).filter((I) => ft(I.label).includes(ft(y.value))));
    function W(w) {
      const I = w === "product" ? r.value : w === "brand" || w === "category" ? o.value.filter((oe) => oe.kind === w) : s.value.filter(
        (oe) => oe.kind === (w === "topic" ? "category" : w)
      ), V = I.map((oe) => ({ value: oe.id, label: me(oe, I) }));
      if (w === "product")
        for (const oe of t ? [u.value.target] : u.value.products || [])
          oe && !V.some((Se) => Se.value === oe) && V.push({
            value: oe,
            label: e.t("کالای انتخاب‌شده", "Selected product") + " · " + oe.slice(0, 8)
          });
      return V;
    }
    async function z(w = !1) {
      if (!w && document.querySelector("#" + e.module + " [aria-invalid=true]")) {
        g.value = e.t("تاریخ را بررسی کنید.", "Check the date.");
        return;
      }
      const I = { ...u.value };
      delete I.label, !(w && !await Et(e.t("این مورد حذف شود؟", "Delete this entry?"))) && F(async () => {
        if (!t) {
          I.tags = C.value.split(/[,،]/).map((V) => V.trim()).filter(Boolean);
          for (const V of Object.keys(R))
            I[V] = k.value[V] ? (/* @__PURE__ */ new Date(
              k.value[V] + "T" + (P.value[V] || "00:00")
            )).toISOString() : null;
        }
        await j(
          l + (I.id ? "/" + I.id : ""),
          w ? "DELETE" : I.id ? "PUT" : "POST",
          w ? { revision: I.revision } : I
        ), S(), await H(), g.value = w ? e.t("حذف شد", "Deleted") : e.t("ذخیره شد", "Saved");
      });
    }
    function ge(w) {
      return "/" + {
        article: "blog",
        category: "topics",
        page: "pages",
        collection: "collections"
      }[w.kind] + "/" + encodeURIComponent(w.slug);
    }
    return (w, I) => (d(), f("details", {
      id: e.module,
      class: "tax publisher",
      onToggle: I[25] || (I[25] = Ve((V) => V.target.open && F(H), ["self"]))
    }, [
      v("summary", null, m(t ? e.t("فهرست‌های فروشگاه", "Store menus") : e.t("محتوا و مجله", "Content and journal")), 1),
      v("nav", null, [
        (d(!0), f(B, null, de(t ? a : n, (V, oe) => (d(), f("button", {
          "aria-pressed": oe === (t ? h.value : c.value),
          onClick: (Se) => _(String(oe))
        }, m(V), 9, wh))), 256))
      ]),
      v("div", Ch, [
        v("div", null, [
          ye(v("input", {
            type: "search",
            "onUpdate:modelValue": I[0] || (I[0] = (V) => y.value = V),
            placeholder: e.t("جست‌وجو در عنوان", "Find a title"),
            "aria-label": e.t("جست‌وجو در عنوان", "Find a title")
          }, null, 8, $h), [
            [Pe, y.value]
          ]),
          v("div", Sh, [
            v("button", {
              class: "link",
              onClick: I[1] || (I[1] = (V) => S())
            }, m(e.t("＋ مورد جدید", "New entry")), 1),
            v("button", {
              class: "link",
              onClick: I[2] || (I[2] = (V) => F(H))
            }, m(e.t("تازه‌سازی", "Refresh")), 1)
          ]),
          !Z.value.length && !p.value ? (d(), f("p", xh, m(e.t("هنوز موردی برای نمایش نیست.", "No entries to display.")), 1)) : U("", !0),
          v("ul", null, [
            (d(!0), f(B, null, de(Z.value, (V) => (d(), f("li", {
              key: V.id,
              class: ze({ child: V.depth }),
              style: Xt({ paddingInlineStart: Math.min(V.depth, 5) * 14 + "px" })
            }, [
              v("button", {
                type: "button",
                class: "link",
                onClick: (oe) => S(V),
                "aria-pressed": u.value.id === V.id
              }, [
                v("bdi", {
                  title: V.label
                }, [
                  V.depth ? (d(), f("span", Th, "↳ ")) : U("", !0),
                  Q(m(V.depth && !y.value ? V.title : V.label), 1)
                ], 8, Ih),
                v("small", null, m(V.published ? V.start && Date.parse(V.start) > Date.now() ? e.t("زمان‌دار", "Scheduled") : V.end && Date.parse(V.end) <= Date.now() ? e.t("پایان‌یافته", "Expired") : e.t("فعال", "Enabled") : e.t("پیش‌نویس", "Draft")), 1)
              ], 8, Vh)
            ], 6))), 128))
          ])
        ]),
        (d(), f("form", {
          onSubmit: I[24] || (I[24] = Ve((V) => z(), ["prevent"])),
          key: u.value.id || c.value + h.value
        }, [
          v("label", null, [
            Q(m(e.t("عنوان", "Title")), 1),
            ye(v("input", {
              name: "editor-title",
              required: "",
              "onUpdate:modelValue": I[3] || (I[3] = (V) => u.value.title = V),
              dir: "auto"
            }, null, 512), [
              [Pe, u.value.title]
            ])
          ]),
          t ? (d(), f(B, { key: 0 }, [
            v("label", null, [
              Q(m(e.t("نوع مقصد", "Destination type")), 1),
              N(Ke, null, {
                default: re(() => [
                  ye(v("select", {
                    name: "destination",
                    "onUpdate:modelValue": I[4] || (I[4] = (V) => u.value.kind = V),
                    onChange: I[5] || (I[5] = (V) => {
                      u.value.target = "", u.value.auto = !1;
                    })
                  }, [
                    (d(), f(B, null, de(n, (V, oe) => v("option", { value: oe }, m(V), 9, Ph)), 64))
                  ], 544), [
                    [Ye, u.value.kind]
                  ])
                ]),
                _: 1
              })
            ]),
            u.value.kind === "link" ? (d(), f("label", Eh, [
              Q(m(e.t("پیوند داخلی یا HTTPS", "Path or HTTPS URL")), 1),
              ye(v("input", {
                name: "target",
                dir: "ltr",
                "onUpdate:modelValue": I[6] || (I[6] = (V) => u.value.target = V),
                required: "",
                placeholder: "/blog"
              }, null, 512), [
                [Pe, u.value.target]
              ])
            ])) : U("", !0)
          ], 64)) : (d(), f(B, { key: 1 }, [
            v("label", null, [
              Q(m(e.t(
                "نامک • خالی بماند از عنوان ساخته می‌شود",
                "Slug • defaults to title"
              )), 1),
              ye(v("input", {
                name: "slug",
                "onUpdate:modelValue": I[7] || (I[7] = (V) => u.value.slug = V),
                dir: "auto"
              }, null, 512), [
                [Pe, u.value.slug]
              ])
            ]),
            c.value === "banner" ? (d(), f("label", Oh, [
              Q(m(e.t("پیوند بنر", "Banner URL")), 1),
              ye(v("input", {
                dir: "ltr",
                "onUpdate:modelValue": I[8] || (I[8] = (V) => u.value.link = V)
              }, null, 512), [
                [Pe, u.value.link]
              ])
            ])) : (d(), f(B, { key: 1 }, [
              v("label", null, [
                Q(m(e.t("خلاصه و توضیح جست‌وجو", "Summary and search description")), 1),
                ye(v("textarea", {
                  "onUpdate:modelValue": I[9] || (I[9] = (V) => u.value.summary = V),
                  rows: "2"
                }, null, 512), [
                  [Pe, u.value.summary]
                ])
              ]),
              v("label", null, [
                Q(m(e.t("متن", "Body")), 1),
                ye(v("textarea", {
                  name: "body",
                  dir: "auto",
                  "onUpdate:modelValue": I[10] || (I[10] = (V) => u.value.body = V),
                  rows: "6"
                }, null, 512), [
                  [Pe, u.value.body]
                ])
              ])
            ], 64)),
            c.value === "article" ? (d(), f(B, { key: 2 }, [
              v("label", null, [
                Q(m(e.t("نویسنده", "Author")), 1),
                ye(v("input", {
                  "onUpdate:modelValue": I[11] || (I[11] = (V) => u.value.author = V)
                }, null, 512), [
                  [Pe, u.value.author]
                ])
              ]),
              v("label", null, [
                Q(m(e.t("برچسب‌ها با ویرگول", "Comma-separated tags")), 1),
                ye(v("input", {
                  "onUpdate:modelValue": I[12] || (I[12] = (V) => C.value = V)
                }, null, 512), [
                  [Pe, C.value]
                ])
              ])
            ], 64)) : U("", !0)
          ], 64)),
          t || c.value === "category" || c.value === "article" ? (d(), ve(Tt, {
            key: 2,
            searchable: "",
            modelValue: u.value.parent,
            "onUpdate:modelValue": I[13] || (I[13] = (V) => u.value.parent = V),
            label: t ? e.t("والد", "Parent") : e.t("دستهٔ بالادست", "Parent topic"),
            options: [{ value: "", label: e.t("ریشه", "Root") }, ...G.value.map((V) => ({ label: V.label, value: V.id }))]
          }, null, 8, ["modelValue", "label", "options"])) : U("", !0),
          (t ? u.value.kind === "product" : ["collection", "article", "page"].includes(c.value)) ? (d(), f(B, { key: 3 }, [
            v("div", Uh, [
              ye(v("input", {
                "onUpdate:modelValue": I[14] || (I[14] = (V) => b.value = V),
                type: "search",
                "aria-label": e.t("نام کالا", "Product name"),
                onKeydown: I[15] || (I[15] = Ft(Ve((V) => F(X), ["prevent"]), ["enter"]))
              }, null, 40, Ah), [
                [Pe, b.value]
              ]),
              v("button", {
                type: "button",
                class: "link",
                onClick: I[16] || (I[16] = (V) => F(X))
              }, m(e.t("جست‌وجوی کالا", "Find products")), 1)
            ]),
            t ? U("", !0) : (d(), ve(Tt, {
              key: 0,
              modelValue: u.value.products,
              "onUpdate:modelValue": I[17] || (I[17] = (V) => u.value.products = V),
              label: e.t("کالاهای مرتبط", "Linked products"),
              multiple: "",
              searchable: "",
              clearable: "",
              max: 100,
              options: W("product")
            }, null, 8, ["modelValue", "label", "options"]))
          ], 64)) : U("", !0),
          t && !["group", "link"].includes(u.value.kind) ? (d(), f(B, { key: 4 }, [
            N(Tt, {
              searchable: "",
              label: e.t("مقصد", "Destination"),
              modelValue: u.value.target,
              "onUpdate:modelValue": I[18] || (I[18] = (V) => u.value.target = V),
              options: W(u.value.kind),
              required: ""
            }, null, 8, ["label", "modelValue", "options"]),
            ["topic", "category"].includes(u.value.kind) ? (d(), f("label", Mh, [
              ye(v("input", {
                type: "checkbox",
                "onUpdate:modelValue": I[19] || (I[19] = (V) => u.value.auto = V)
              }, null, 512), [
                [xn, u.value.auto]
              ]),
              Q(m(e.t("افزودن خودکار زیردسته‌ها", "Include descendants")), 1)
            ])) : U("", !0)
          ], 64)) : U("", !0),
          !t && c.value === "collection" ? (d(), f(B, { key: 5 }, [
            (d(), f(B, null, de(["category", "brand"], (V) => v("label", null, [
              Q(m(V === "category" ? e.t("دستهٔ کالا", "Product category") : e.t("برند", "Brand")), 1),
              N(Ke, null, {
                default: re(() => [
                  ye(v("select", {
                    "onUpdate:modelValue": (oe) => u.value[V] = oe
                  }, [
                    I[26] || (I[26] = v("option", { value: "" }, "—", -1)),
                    (d(!0), f(B, null, de(W(V), (oe) => (d(), f("option", {
                      value: oe.value
                    }, m(oe.label), 9, Nh))), 256))
                  ], 8, Rh), [
                    [Ye, u.value[V]]
                  ])
                ]),
                _: 2
              }, 1024)
            ])), 64)),
            v("label", null, [
              Q(m(e.t(
                "سقف قیمت به ریال • صفر یعنی بدون سقف",
                "Price ceiling in IRR • zero for none"
              )), 1),
              ye(v("input", {
                type: "number",
                min: "0",
                "onUpdate:modelValue": I[20] || (I[20] = (V) => u.value.maxPrice = V)
              }, null, 512), [
                [
                  Pe,
                  u.value.maxPrice,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ], 64)) : U("", !0),
          (d(!0), f(B, null, de(t ? ["image", "icon"] : c.value === "banner" ? ["image", "mobile"] : ["image"], (V) => (d(), f("div", jh, [
            u.value[V] ? (d(), f("img", {
              key: 0,
              width: "50",
              height: "50",
              src: "/media/library/" + u.value[V] + "?thumb=1",
              alt: ""
            }, null, 8, qh)) : U("", !0),
            N(Tn, {
              t: e.t,
              label: V === "icon" ? e.t("انتخاب آیکون", "Pick icon") : V === "mobile" ? e.t("تصویر موبایل", "Mobile image") : e.t("انتخاب تصویر", "Pick image"),
              onPick: (oe) => u.value[V] = oe
            }, null, 8, ["t", "label", "onPick"]),
            u.value[V] ? (d(), f("button", {
              key: 1,
              class: "link",
              type: "button",
              onClick: (oe) => u.value[V] = ""
            }, m(e.t("برداشتن", "Remove")), 9, Dh)) : U("", !0)
          ]))), 256)),
          v("label", null, [
            Q(m(e.t("ترتیب", "Position")), 1),
            ye(v("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": I[21] || (I[21] = (V) => u.value.position = V),
              required: ""
            }, null, 512), [
              [
                Pe,
                u.value.position,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          t ? U("", !0) : (d(), f("details", Lh, [
            v("summary", null, m(e.t("زمان‌بندی به وقت دستگاه", "Schedule in device time")), 1),
            (d(), f(B, null, de(R, (V, oe) => v("div", Fh, [
              N(In, {
                modelValue: k.value[oe],
                "onUpdate:modelValue": (Se) => k.value[oe] = Se,
                label: V,
                calendar: e.t("persian", "gregory")
              }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "calendar"]),
              ye(v("input", {
                type: "time",
                "onUpdate:modelValue": (Se) => P.value[oe] = Se,
                "aria-label": V
              }, null, 8, Bh), [
                [Pe, P.value[oe]]
              ])
            ])), 64))
          ])),
          v("label", zh, [
            ye(v("input", {
              name: "published",
              type: "checkbox",
              "onUpdate:modelValue": I[22] || (I[22] = (V) => u.value.published = V)
            }, null, 512), [
              [xn, u.value.published]
            ]),
            Q(m(e.t("انتشار در فروشگاه", "Publish on storefront")), 1)
          ]),
          v("button", { disabled: p.value }, m(e.t("ذخیره تغییرها", "Save entry")), 9, Hh),
          !t && u.value.id && u.value.published && c.value !== "banner" ? (d(), f("a", {
            key: 7,
            href: ge(u.value),
            target: "_blank",
            rel: "noopener"
          }, m(e.t("مشاهده در فروشگاه", "Open storefront")), 9, Kh)) : U("", !0),
          u.value.id ? (d(), f("button", {
            key: 8,
            type: "button",
            class: "link",
            disabled: p.value,
            onClick: I[23] || (I[23] = (V) => z(!0))
          }, m(e.t("حذف مورد", "Delete entry")), 9, Wh)) : U("", !0),
          v("p", Jh, m(p.value ? e.t("در حال دریافت…", "Loading…") : g.value), 1)
        ], 32))
      ])
    ], 40, kh));
  }
}), Gh = (e) => () => fe(mo, { t: e, module: "content" }), Xh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Gh
}, Symbol.toStringTag, { value: "Module" })), Yh = rt("discount", "coupons", "کدهای تخفیف", "Coupons", "/v1/api/Coupons"), Zh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Yh
}, Symbol.toStringTag, { value: "Module" })), Qh = rt("customer", "customers", "پروندهٔ مشتریان", "Customers", "/v1/api/Customer/Paged"), _h = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Qh
}, Symbol.toStringTag, { value: "Module" })), ep = rt("catalog", "inventory", "موجودی و قیمت‌گذاری", "Inventory and pricing", "/v1/api/Item/Paged"), tp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ep
}, Symbol.toStringTag, { value: "Module" })), lp = rt("invoice", "invoices", "فاکتور و رسید", "Invoices and receipts", "/v1/api/Invoice/Paged"), np = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: lp
}, Symbol.toStringTag, { value: "Module" })), ap = (e) => {
  const t = T(!1);
  return () => fe("details", {
    id: "library",
    class: "tax library-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    fe("summary", e("کتابخانهٔ رسانه", "Media library")),
    t.value ? fe(vo, { t: e }) : null
  ]);
}, ip = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ap
}, Symbol.toStringTag, { value: "Module" })), sp = rt("licensing", "licenses", "مجوزهای نرم‌افزار", "Licenses", "/licenses/search"), op = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: sp
}, Symbol.toStringTag, { value: "Module" })), up = (e) => () => fe(Ja, { t: e, depth: 0, anchor: "locations" }), rp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: up
}, Symbol.toStringTag, { value: "Module" })), dp = rt("notification", "messages", "اعلان‌ها و اشتراک پوش", "Notifications", "/v1/api/Push/Counts"), cp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dp
}, Symbol.toStringTag, { value: "Module" })), fp = (e) => () => fe(mo, { t: e, module: "navigation" }), vp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: fp
}, Symbol.toStringTag, { value: "Module" })), mp = rt("order", "orders", "مدیریت سفارش‌ها", "Orders", "/v1/api/Order/Paged"), hp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mp
}, Symbol.toStringTag, { value: "Module" })), pp = rt("payment", "payments", "پرداخت و بازپرداخت", "Payments and refunds", "/v1/api/Payment/Paged"), gp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: pp
}, Symbol.toStringTag, { value: "Module" })), yp = rt("wishlist", "popular", "کالاهای محبوب", "Popular items", "/admin/api/popular-wishes"), bp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yp
}, Symbol.toStringTag, { value: "Module" })), kp = { class: "place-actions" }, wp = {
  __name: "ProductGrid",
  props: ["rows", "t"],
  emits: ["edit", "remove"],
  setup(e) {
    var g, y;
    const t = e;
    function l() {
      window.location.hash = "products-new";
    }
    const n = document.documentElement.lang, a = new Intl.NumberFormat(n), i = document.body.dataset.unit === "IRT", s = [
      { key: "title", label: t.t("نام کالا", "Product"), width: 240 },
      { key: "code", label: t.t("کد کالا", "SKU"), width: 126 },
      { key: "price", label: i ? t.t("قیمت (تومان)", "Price (IRT)") : t.t("قیمت (ریال)", "Price (IRR)"), width: 145 },
      { key: "stock", label: t.t("موجودی", "Stock"), width: 105 },
      { key: "state", label: t.t("وضعیت", "Status"), width: 115 },
      { key: "barcode", label: t.t("بارکد", "Barcode"), width: 130 }
    ], o = new Set((y = (g = document.querySelector("#app")) == null ? void 0 : g.dataset.pages) == null ? void 0 : y.split(/\s+/)), r = T({}), u = T({});
    o.has("popular") && s.splice(4, 0, { key: "likes", label: t.t("علاقه‌مندی", "Saved"), width: 105 });
    function c(b, C) {
      location.hash = C + "?item=" + encodeURIComponent(b.id);
    }
    async function h(b) {
      var P, R;
      const C = b.filter((S) => !(S.id in r.value)).map((S) => S.id);
      if (o.has("popular") && C.length) {
        for (const S of C) r.value[S] = "—";
        fetch("/admin/api/popular-wishes?" + new URLSearchParams(C.map((S) => ["item", S]))).then((S) => S.ok ? S.json() : null).then((S) => {
          if (S != null && S.counts) for (const j of C) r.value[j] = S.counts[j] ?? 0;
        }).catch(() => {
        });
      }
      const k = new URLSearchParams();
      for (const S of b) !S.photo && !(S.id in u.value) && (u.value[S.id] = null, k.append("preview", S.id));
      if (k.size)
        try {
          const S = await fetch("/api/v1/catalog/variants?" + k);
          if (!S.ok) throw Error();
          for (const j of (await S.json()).rows) u.value[j.item.id] = ((R = (P = j.images) == null ? void 0 : P[0]) == null ? void 0 : R.url) || null;
        } catch {
        }
    }
    const p = ce(() => t.rows.map((b) => {
      var C, k;
      return {
        likes: r.value[b.item.id] ?? "—",
        id: b.item.id,
        title: b.item.title,
        code: b.item.code,
        price: b.price / (i ? 10 : 1),
        stock: b.item.totalInventory,
        barcode: b.item.barcode,
        photo: ((k = (C = b.images) == null ? void 0 : C[0]) == null ? void 0 : k.url) || u.value[b.item.id],
        state: b.item.isActive ? b.item.isSellable ? b.item.totalInventory <= 0 ? t.t("ناموجود", "Sold out") : t.t("قابل فروش", "On sale") : t.t("توقف فروش", "Paused") : t.t("غیرفعال", "Inactive"),
        source: b
      };
    }));
    return (b, C) => (d(), ve(Tl, {
      "action-width": 198,
      onVisible: h,
      rows: p.value,
      columns: s,
      locale: ne(n),
      "row-key": "id",
      "image-key": "photo",
      "image-alt-key": "title",
      title: e.t("کالاها و تنوع‌ها", "Products and variants"),
      views: ["table", "cards"],
      "storage-key": "catalog-products",
      features: { actions: !0, filters: !0, hide: !0, persist: !0, density: !0, reorder: !0, pin: !0 }
    }, {
      toolbar: re(() => [
        N(Be, {
          class: "add-action",
          onClick: C[0] || (C[0] = (k) => l())
        }, {
          default: re(() => [
            Q(m(e.t("افزودن کالا", "Add product")), 1)
          ]),
          _: 1
        })
      ]),
      "cell-state": re(({ row: k }) => [
        v("span", {
          class: ze(["state-chip", k.source.item.isActive && k.source.item.isSellable && k.stock > 0 ? "success" : "warning"])
        }, m(k.state), 3)
      ]),
      "cell-price": re(({ value: k }) => [
        Q(m(ne(a).format(k)), 1)
      ]),
      "cell-stock": re(({ value: k }) => [
        Q(m(ne(a).format(k)), 1)
      ]),
      actions: re(({ row: k }) => [
        v("div", kp, [
          ne(o).has("ratings") ? (d(), ve(yt, {
            key: 0,
            icon: "star",
            label: e.t("امتیازها", "Ratings"),
            onClick: (P) => c(k, "ratings")
          }, null, 8, ["label", "onClick"])) : U("", !0),
          ne(o).has("reviews") ? (d(), ve(yt, {
            key: 1,
            icon: "messages-square",
            label: e.t("دیدگاه‌ها", "Reviews"),
            onClick: (P) => c(k, "reviews")
          }, null, 8, ["label", "onClick"])) : U("", !0),
          N(yt, {
            class: "edit-product",
            icon: "pencil",
            label: e.t("ویرایش ", "Edit ") + k.title,
            onClick: (P) => b.$emit("edit", k.source)
          }, null, 8, ["label", "onClick"]),
          N(yt, {
            icon: "trash",
            tone: "danger",
            label: e.t("حذف ", "Delete ") + k.title,
            onClick: (P) => b.$emit("remove", k.source)
          }, null, 8, ["label", "onClick"])
        ])
      ]),
      _: 1
    }, 8, ["rows", "locale", "title"]));
  }
};
function Cp(e) {
  const t = T(""), l = T(), n = T([]), a = T([]), i = T(), s = T(""), o = T(!1);
  async function r(g) {
    if (!(o.value || !await Et(e("این قلم حذف شود؟ ", "Delete this item? ") + g.item.title + " · " + g.item.code))) {
      o.value = !0;
      try {
        const y = await fetch("/v1/api/Item/" + encodeURIComponent(g.item.id), { method: "DELETE", headers: { "X-Carvanak": "1", "Content-Type": "application/json" } });
        if (!y.ok) {
          s.value = y.status === 409 ? e("کالا موجودی یا دادهٔ وابسته دارد.", "Item still in use.") : e("حذف انجام نشد. مجوز و وابستگی‌ها را بررسی کنید.", "Could not delete item.");
          return;
        }
        await u(), s.value = e("قلم حذف شد.", "Item deleted.");
      } catch {
        s.value = e("فهرست را دوباره بررسی کنید.", "Reload to verify.");
      } finally {
        o.value = !1;
      }
    }
  }
  async function u() {
    const g = await fetch("/api/v1/catalog/variants");
    if (!g.ok) throw Error();
    const y = await g.json();
    n.value = y.rows, a.value = y.units;
  }
  function c() {
    var y;
    const g = location.hash.slice(1);
    if (g === "products" && (i.value = void 0), g.startsWith("products-edit-")) {
      i.value = n.value.find((C) => C.item.id === g.slice(14)), l.value = void 0, t.value = "";
      const b = i.value;
      b && !((y = b.images) != null && y.length) && fetch("/api/v1/catalog/variants?preview=" + encodeURIComponent(b.item.id)).then((C) => C.json()).then((C) => {
        var k, P, R;
        i.value === b && (t.value = ((R = (P = (k = C.rows[0]) == null ? void 0 : k.images) == null ? void 0 : P[0]) == null ? void 0 : R.url) || "");
      }).catch(() => {
      });
    }
  }
  window.addEventListener("hashchange", c), window.addEventListener("product-created", async () => {
    try {
      await u(), s.value = e("کالا ثبت شد.", "Product created.");
    } catch {
      s.value = e("فهرست را تازه کنید.", "Refresh the list.");
    }
  }), u().then(c).catch(() => s.value = e("بارگذاری فهرست ناموفق بود", "Loading failed"));
  async function h(g) {
    g.preventDefault();
    const y = i.value;
    if (!y || o.value) return;
    const b = new FormData(g.target), C = (P) => b.get(P) === "" ? null : Number(b.get(P)), k = {
      Media: l.value,
      Revision: y.revision,
      Code: b.get("code"),
      Barcode: b.get("barcode") || null,
      IsActive: b.has("active"),
      IsSellable: b.has("sellable"),
      Price: C("price"),
      Stock: C("stock"),
      TaxRate: C("tax"),
      DutyRate: C("duty"),
      PrimaryUnitId: b.get("primary") || null,
      SecondaryUnitId: b.get("secondary") || null,
      UnitsRatio: C("ratio"),
      ConsumerFee: C("consumerFee"),
      Weight: C("weight"),
      Volume: C("volume")
    };
    o.value = !0;
    try {
      const P = await fetch("/api/v1/catalog/variants/" + y.item.id, { method: "PUT", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(k) });
      if (P.status === 409) {
        s.value = e("کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.", "Duplicate code or stale edit. Refresh the page.");
        return;
      }
      if (!P.ok) throw Error();
      await u(), location.hash = "products", i.value = void 0, s.value = e("تغییرات ذخیره شد.", "Saved.");
    } catch {
      s.value = e("ذخیره انجام نشد. مقادیر را بررسی کنید.", "Could not save. Check the fields.");
    } finally {
      o.value = !1;
    }
  }
  function p(g) {
    var P, R;
    const y = g.item, b = (S, j, F, H = "number", X = {}) => fe("label", [S, fe("input", { type: H, name: j, value: F, dir: "ltr", min: 0, step: "any", ...X })]), C = (S, j, F) => fe("label", [S, fe(Ke, {}, () => fe("select", { name: j, value: (F == null ? void 0 : F.id) || "" }, [fe("option", { value: "" }, "—"), ...a.value.map((H) => fe("option", { value: H.id }, H.title))]))]), k = (S, j, F) => fe("label", { class: "check" }, [fe("input", { type: "checkbox", name: S, checked: F }), j]);
    return fe("form", { key: y.id, onSubmit: h }, [
      fe("h2", y.title),
      t.value && !((P = l.value) != null && P.length) ? fe("img", { src: t.value, alt: y.title, width: 96, height: 96 }) : null,
      document.body.dataset.media === "false" ? null : fe("div", { class: "gallery" }, (l.value ?? ((R = g.images) == null ? void 0 : R.map((S) => S.url)) ?? []).map((S, j, F) => fe("div", { key: S }, [
        fe("img", { src: S, alt: y.title, width: 72, height: 72 }),
        fe("button", { type: "button", class: "link", disabled: j === 0, onClick: () => l.value = [S, ...F.filter((H) => H !== S)] }, e("تصویر اصلی", "Cover")),
        fe("button", { type: "button", class: "link", onClick: () => l.value = F.filter((H) => H !== S) }, e("برداشتن", "Remove"))
      ]))),
      fe(Tn, { t: e, label: e("افزودن تصویر کالا", "Add product image"), onPick: (S) => {
        var F;
        const j = l.value ?? ((F = g.images) == null ? void 0 : F.map((H) => H.url)) ?? [];
        l.value = Array.from(/* @__PURE__ */ new Set([...j, "/media/library/" + S]));
      } }),
      fe("div", { class: "pair" }, [b(e("کد کالا", "SKU"), "code", y.code, "text", { required: !0 }), b(e("بارکد", "Barcode"), "barcode", y.barcode, "text")]),
      fe("div", { class: "pair" }, [b(e("قیمت به ریال", "Price in IRR"), "price", g.price, "number", { required: !0, min: 1, step: 1 }), b(e("موجودی", "Stock"), "stock", y.totalInventory, "number", { required: !0, step: 1 })]),
      fe("div", { class: "pair" }, [C(e("واحد اصلی", "Primary unit"), "primary", y.primaryUnit), C(e("واحد دوم", "Secondary unit"), "secondary", y.secondaryUnit)]),
      fe("div", { class: "pair" }, [b(e("وزن", "Weight"), "weight", y.weight), b(e("حجم", "Volume"), "volume", y.volume)]),
      b(e("قیمت مصرف‌کننده به ریال", "Consumer price (IRR)"), "consumerFee", y.consumerFee),
      b(e("ضریب تبدیل واحد دوم", "Secondary unit ratio"), "ratio", y.unitsRatio),
      fe("div", { class: "pair" }, [b(e("نرخ مالیات (۰٫۱ برای ۱۰٪)", "Tax rate (0.1 for 10%)"), "tax", y.taxRate), b(e("نرخ عوارض", "Duty rate"), "duty", y.dutyRate)]),
      fe("div", { class: "pair" }, [k("active", e("فعال", "Active"), y.isActive), k("sellable", e("قابل فروش", "Sellable"), y.isSellable)]),
      fe("button", { disabled: o.value }, e("ذخیره تغییرات", "Save changes")),
      fe("button", { type: "button", class: "link", onClick: () => {
        location.hash = "products", s.value = "";
      } }, e("بازگشت", "Back"))
    ]);
  }
  return () => fe("section", { id: "products" }, [
    s.value ? fe("p", { role: "status" }, s.value) : null,
    i.value ? p(i.value) : fe(wp, { rows: n.value, t: e, onRemove: r, onEdit: (g) => {
      s.value = "", location.hash = "products-edit-" + g.item.id;
    } })
  ]);
}
const $p = "after", Sp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Cp,
  placement: $p
}, Symbol.toStringTag, { value: "Module" })), xp = (e) => () => fe(Ja, { t: e, depth: 1, anchor: "provinces" }), Vp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: xp
}, Symbol.toStringTag, { value: "Module" })), Ip = ["id"], Tp = {
  key: 0,
  class: "subject-heading"
}, Pp = ["src"], Ep = ["href"], Op = { href: "#products" }, Up = {
  key: 1,
  role: "alert"
}, Ap = {
  key: 2,
  role: "status"
}, Mp = { class: "place-actions" }, Rp = { key: 4 }, Np = {
  key: 0,
  role: "alert"
}, jp = ["disabled"], ho = {
  __name: "ModerationGrid",
  props: ["kind", "t"],
  setup(e) {
    const t = e.kind === "reviews", l = "/checkout/api/" + (t ? "moderation" : "ratings/pending"), n = t ? e.t("بررسی دیدگاه‌ها", "Reviews") : e.t("بررسی امتیازها", "Ratings"), a = T([]), i = T(!1), s = T(""), o = T(""), r = T(), u = T(""), c = T(!1), h = T(), p = [
      { key: "title", label: e.t("محصول", "Product"), width: 210 },
      { key: "code", label: e.t("کد", "Code"), width: 110 },
      ...t ? [{ key: "author", label: e.t("مشتری", "Customer"), width: 150 }, { key: "text", label: e.t("دیدگاه", "Review"), width: 260 }, { key: "reply", label: e.t("پاسخ", "Reply"), width: 190 }] : [{ key: "score", label: e.t("امتیاز", "Rating"), width: 140 }]
    ];
    let g = 0;
    async function y() {
      var S, j;
      const [C, k] = location.hash.slice(1).split("?"), P = ++g;
      if (C !== e.kind) return;
      const R = o.value = new URLSearchParams(k).get("item") || "";
      i.value = !0, s.value = "", a.value = [], r.value = null;
      try {
        const F = await He(l + "?authors=1&item=" + encodeURIComponent(R)), H = t ? F.reviews : F, X = new Set(H.map((me) => t ? me.item : me.kind === "product" ? me.key : null).filter(Boolean));
        R && X.add(R);
        const _ = new URLSearchParams();
        for (const me of X) _.append("preview", me);
        const le = /* @__PURE__ */ new Map();
        if (_.size) {
          const me = await He("/api/v1/catalog/variants?" + _).catch(() => null);
          for (const J of (me == null ? void 0 : me.rows) || []) le.set(J.item.id, { title: J.item.title, code: J.item.code, photo: (j = (S = J.images) == null ? void 0 : S[0]) == null ? void 0 : j.url });
        }
        if (P !== g) return;
        r.value = le.get(R), a.value = H.map((me, J) => {
          var G, Z, W, z;
          return { ...me, ...le.get(me.item || me.key) || { title: ((Z = (G = F.items) == null ? void 0 : G[J]) == null ? void 0 : Z.name) || (me.kind === "seller" ? e.t("فروشگاه", "Store") : e.t("کالای خارج از دسترس", "Unavailable product")), code: ((z = (W = F.items) == null ? void 0 : W[J]) == null ? void 0 : z.code) || "–" }, author: me.author || e.t("مشتری", "Customer"), score: "★".repeat(me.stars || 0) };
        }), R || window.dispatchEvent(new CustomEvent(e.kind + "-count", { detail: H.length }));
      } catch {
        P === g && (s.value = e.t("صف بررسی در دسترس نیست.", "Queue unavailable."));
      } finally {
        P === g && (i.value = !1);
      }
    }
    async function b(C, k) {
      if (!(i.value || k === !1 && !await Et(e.t("این مورد رد شود؟", "Reject this entry?")))) {
        i.value = !0, s.value = "";
        try {
          await He(l + "/" + C.id, "put", k === void 0 ? { reply: u.value.trim() } : { approve: k }), c.value = !1, await y();
        } catch {
          s.value = e.t("تغییر ثبت نشد. دوباره تلاش کنید.", "Could not save.");
        } finally {
          i.value = !1;
        }
      }
    }
    return pt(() => {
      window.addEventListener("hashchange", y), y();
    }), Kt(() => {
      g++, window.removeEventListener("hashchange", y);
    }), (C, k) => {
      var P, R, S;
      return d(), f("section", { id: e.kind }, [
        v("h2", null, m(ne(n)), 1),
        o.value ? (d(), f("div", Tp, [
          (P = r.value) != null && P.photo ? (d(), f("img", {
            key: 0,
            src: r.value.photo,
            alt: "",
            width: "50",
            height: "50"
          }, null, 8, Pp)) : U("", !0),
          v("strong", null, m((R = r.value) == null ? void 0 : R.title) + " · " + m((S = r.value) == null ? void 0 : S.code), 1),
          v("a", {
            href: "#" + e.kind
          }, m(e.t("همه", "All")), 9, Ep),
          v("a", Op, m(e.t("بازگشت به کالاها", "Products")), 1)
        ])) : U("", !0),
        s.value && !c.value ? (d(), f("p", Up, m(s.value), 1)) : i.value ? (d(), f("p", Ap, m(e.t("در حال دریافت…", "Loading…")), 1)) : a.value.length ? (d(), ve(Tl, {
          key: 3,
          columns: p,
          rows: a.value,
          title: ne(n),
          "row-key": "id",
          "action-width": 145,
          features: { actions: !0, filters: !0 },
          locale: e.t("fa", "en"),
          views: ["table", "cards"],
          "image-key": "photo",
          "image-alt-key": "title"
        }, {
          actions: re(({ row: j }) => [
            v("div", Mp, [
              t ? (d(), ve(yt, {
                key: 0,
                icon: "reply",
                label: e.t("پاسخ", "Reply"),
                onClick: (F) => {
                  h.value = j, u.value = j.reply || "", c.value = !0;
                }
              }, null, 8, ["label", "onClick"])) : U("", !0),
              N(yt, {
                icon: "badge-check",
                tone: "success",
                label: e.t("انتشار", "Publish"),
                onClick: (F) => b(j, !0)
              }, null, 8, ["label", "onClick"]),
              N(yt, {
                icon: "x",
                tone: "danger",
                label: e.t("رد", "Reject"),
                onClick: (F) => b(j, !1)
              }, null, 8, ["label", "onClick"])
            ])
          ]),
          _: 1
        }, 8, ["rows", "title", "locale"])) : (d(), f("p", Rp, m(e.t("موردی در انتظار بررسی نیست.", "Queue empty.")), 1)),
        t ? (d(), ve(Bt, {
          key: 5,
          modelValue: c.value,
          "onUpdate:modelValue": k[2] || (k[2] = (j) => c.value = j),
          title: e.t("پاسخ به دیدگاه", "Reply to review")
        }, {
          default: re(() => {
            var j;
            return [
              v("form", {
                class: "reply-editor",
                onSubmit: k[1] || (k[1] = Ve((F) => b(h.value), ["prevent"]))
              }, [
                v("blockquote", null, m((j = h.value) == null ? void 0 : j.text), 1),
                v("label", null, [
                  Q(m(e.t("پاسخ تا زمان انتشار فقط برای نویسنده دیده می‌شود.", "Only the author sees this until publication.")), 1),
                  ye(v("textarea", {
                    required: "",
                    maxlength: "1000",
                    "onUpdate:modelValue": k[0] || (k[0] = (F) => u.value = F)
                  }, null, 512), [
                    [Pe, u.value]
                  ])
                ]),
                s.value ? (d(), f("p", Np, m(s.value), 1)) : U("", !0),
                v("button", {
                  class: "add-action",
                  disabled: i.value || !u.value.trim()
                }, m(e.t("ثبت پاسخ", "Save reply")), 9, jp)
              ], 32)
            ];
          }),
          _: 1
        }, 8, ["modelValue", "title"])) : U("", !0)
      ], 8, Ip);
    };
  }
}, qp = {
  __name: "Ratings",
  props: ["t"],
  setup(e) {
    return (t, l) => (d(), ve(ho, {
      t: e.t,
      kind: "ratings"
    }, null, 8, ["t"]));
  }
}, Dp = (e) => () => fe(qp, { t: e }), Lp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Dp
}, Symbol.toStringTag, { value: "Module" })), Fp = rt("referral", "referrals", "معرف‌ها و پاداش‌ها", "Referrals", "/referrers/search"), Bp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Fp
}, Symbol.toStringTag, { value: "Module" })), zp = {
  __name: "Reviews",
  props: ["t"],
  setup(e) {
    return (t, l) => (d(), ve(ho, {
      t: e.t,
      kind: "reviews"
    }, null, 8, ["t"]));
  }
}, Hp = (e) => () => fe(zp, { t: e }), Kp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Hp
}, Symbol.toStringTag, { value: "Module" })), Wp = rt("ticketing", "support", "صندوق پشتیبانی", "Support inbox", "/tickets/search"), Jp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Wp
}, Symbol.toStringTag, { value: "Module" })), Gp = { class: "term-tree" }, Xp = ["aria-expanded", "disabled", "aria-label", "onClick"], Yp = ["aria-pressed", "onClick"], Zp = { key: 0 }, Qp = { key: 0 }, _p = {
  __name: "TermTree",
  props: ["nodes", "selected", "t"],
  emits: ["pick"],
  setup(e) {
    const t = e, l = T(""), n = T(/* @__PURE__ */ new Set()), a = ce(() => {
      const s = ft(l.value);
      function o(r, u) {
        return r.flatMap((c) => {
          const h = c.children || [], p = !!s || !n.value.has(c.id), g = p ? o(h, u + 1) : [];
          return s && !ft(c.name).includes(s) && !g.length ? [] : [{ ...c, depth: u, open: p, count: h.length }, ...g];
        });
      }
      return o(t.nodes, 0);
    });
    function i(s) {
      n.value.delete(s) || n.value.add(s);
    }
    return (s, o) => (d(), f("div", Gp, [
      N(so, {
        modelValue: l.value,
        "onUpdate:modelValue": o[0] || (o[0] = (r) => l.value = r),
        label: e.t("جست‌وجوی عنوان", "Search by name")
      }, {
        default: re(() => [
          N(Ee, { name: "search" })
        ]),
        _: 1
      }, 8, ["modelValue", "label"]),
      v("ul", null, [
        (d(!0), f(B, null, de(a.value, (r) => (d(), f("li", {
          key: r.id,
          style: Xt({ paddingInlineStart: Math.min(r.depth, 8) * 14 + "px" })
        }, [
          r.count ? (d(), f("button", {
            key: 0,
            type: "button",
            "aria-expanded": r.open,
            disabled: !!l.value,
            "aria-label": e.t("زیرشاخه‌های ", "Children of ") + r.name,
            onClick: (u) => i(r.id)
          }, [
            N(Ee, {
              name: r.open ? "chevron-down" : "chevron-left"
            }, null, 8, ["name"])
          ], 8, Xp)) : (d(), ve(Ee, {
            key: 1,
            name: "tags",
            size: 15
          })),
          v("button", {
            type: "button",
            class: "tax-entry",
            "aria-pressed": r.id === e.selected,
            onClick: (u) => s.$emit("pick", r.id)
          }, [
            Q(m(r.name), 1),
            r.count ? (d(), f("small", Zp, m(r.count.toLocaleString("fa")), 1)) : U("", !0)
          ], 8, Yp)
        ], 4))), 128))
      ]),
      a.value.length ? U("", !0) : (d(), f("p", Qp, m(e.t("موردی پیدا نشد.", "No matches.")), 1))
    ]));
  }
}, eg = ["disabled", "aria-pressed", "onClick"], tg = {
  key: 0,
  role: "alert"
}, lg = {
  key: 1,
  role: "status"
}, ng = ["inert"], ag = { key: 0 }, ig = { value: "" }, sg = ["disabled", "value"], og = {
  key: 1,
  class: "pair"
}, ug = {
  key: 0,
  class: "tax-asset"
}, rg = {
  key: 1,
  class: "tax-asset"
}, dg = ["value"], cg = { key: 0 }, fg = { key: 1 }, vg = ["aria-pressed", "onClick"], mg = { key: 0 }, hg = ["value"], pg = { key: 0 }, gg = { key: 1 }, yg = ["value"], bg = ["onUpdate:modelValue"], kg = ["value"], wg = ["onUpdate:modelValue", "inputmode"], Cg = /* @__PURE__ */ Il({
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
    ], l = [
      ["text", e.t("متن", "Text")],
      ["number", e.t("عدد", "Number")],
      ["choice", e.t("گزینه‌ای", "Choice")],
      ["boolean", e.t("بله یا خیر", "Boolean")]
    ], n = T("category"), a = T([]), i = T([]), s = T(), o = T(""), r = T(!1), u = T(""), c = T(""), h = T(!1), p = T([]), g = T(), y = T(), b = T(""), C = T(""), k = ce(() => {
      const W = [];
      function z(ge, w) {
        for (const I of ge) {
          const V = w + I.name;
          W.push({ id: I.id, name: V }), z(I.children || [], V + " / ");
        }
      }
      return z(i.value, ""), W;
    }), P = ce(() => a.value.filter((W) => W.kind === "brand")), R = ce(() => a.value.filter((W) => W.kind === "attribute")), S = ce(
      () => n.value === "category" ? k.value : n.value === "brand" ? P.value : R.value
    );
    async function j(W, z = "GET", ge) {
      const w = await fetch("/api/v1/catalog/" + W, {
        method: z,
        headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
        body: JSON.stringify(ge),
        cache: "no-store"
      });
      if (!w.ok) throw w.status;
      if (w.status !== 204) return w.json();
    }
    async function F(W) {
      if (!r.value) {
        r.value = !0, u.value = "", c.value = "";
        try {
          await W();
        } catch (z) {
          c.value = z === 409 ? e.t(
            "نام یا نشانی تکراری، نسخهٔ قدیمی یا رکورد در حال استفاده است.",
            "Duplicate, stale or in use."
          ) : z === 400 ? e.t(
            "مقادیر، دستهٔ اصلی و نوع ویژگی را بررسی کنید.",
            "Check fields, primary category and attribute type."
          ) : z === 401 ? e.t("دوباره وارد شوید.", "Sign in again.") : e.t(
            "درخواست انجام نشد. دوباره تلاش کنید.",
            "Request failed. Retry."
          );
        } finally {
          r.value = !1;
        }
      }
    }
    async function H() {
      const W = await j("taxonomy");
      a.value = W.terms, i.value = W.tree, h.value = !0;
    }
    function X(W = "") {
      var ge;
      const z = a.value.find((w) => w.id === W);
      s.value = z ? { ...z, parent: z.parent || "" } : {
        id: "",
        revision: 0,
        slug: "",
        name: "",
        position: 0,
        kind: n.value,
        ...n.value === "attribute" ? { type: "text" } : { parent: "" }
      }, o.value = ((ge = z == null ? void 0 : z.options) == null ? void 0 : ge.join(`
`)) || "";
    }
    function _(W) {
      F(async () => {
        n.value = W, s.value = void 0, g.value = void 0, y.value = void 0, await H(), W === "group" && await J("");
      });
    }
    function le() {
      F(async () => {
        const W = { ...s.value };
        W.kind === "attribute" && (W.options = W.type === "choice" ? o.value.split(/\r?\n/).map((z) => z.trim()).filter(Boolean) : []), await j(W.id ? "terms/" + W.id : "terms", W.id ? "PUT" : "POST", W), s.value = void 0, await H(), u.value = e.t("ذخیره شد.", "Saved.");
      });
    }
    async function me() {
      const W = s.value;
      await Et(e.t("حذف شود؟ ", "Delete? ") + W.name) && F(async () => {
        await j("terms/" + W.id, "DELETE", { revision: W.revision }), s.value = void 0, await H(), u.value = e.t("حذف شد.", "Deleted.");
      });
    }
    async function J(W) {
      const z = await j(
        "groups?" + (W ? "after=" + W + "&" : "") + "q=" + encodeURIComponent(b.value)
      );
      p.value = z, C.value = W, g.value = void 0, y.value = void 0;
    }
    function G(W) {
      F(async () => {
        const z = await j("groups/" + W.id);
        g.value = W, y.value = z;
      });
    }
    function Z() {
      F(async () => {
        const W = y.value, z = Object.fromEntries(
          Object.entries(W.values).filter(([, ge]) => ge == null ? void 0 : ge.trim())
        );
        await j("groups/" + g.value.id, "PUT", {
          ...W,
          values: z,
          primary: W.categories.length === 1 ? W.categories[0] : W.categories.length ? W.primary : ""
        }), W.revision++, u.value = e.t(
          "طبقه‌بندی همهٔ تنوع‌ها ذخیره شد.",
          "Classification saved for all variants."
        );
      });
    }
    return (W, z) => {
      var ge;
      return d(), f("details", {
        id: "taxonomy",
        class: "tax",
        onToggle: z[18] || (z[18] = (w) => {
          w.target.open && !h.value && _("category");
        })
      }, [
        v("summary", null, m(e.t(
          "مدیریت دسته‌ها، برند و ویژگی‌ها",
          "Manage categories, brands and attributes"
        )), 1),
        v("nav", null, [
          (d(), f(B, null, de(t, ([w, I]) => v("button", {
            key: w,
            type: "button",
            disabled: r.value,
            "aria-pressed": n.value === w,
            onClick: (V) => _(w)
          }, m(I), 9, eg)), 64))
        ]),
        c.value ? (d(), f("p", tg, m(c.value), 1)) : U("", !0),
        u.value ? (d(), f("p", lg, m(u.value), 1)) : U("", !0),
        h.value ? (d(), f("div", {
          key: 2,
          class: "tax-grid",
          inert: r.value
        }, [
          n.value !== "group" ? (d(), f(B, { key: 0 }, [
            v("div", null, [
              v("button", {
                type: "button",
                class: "add-action",
                onClick: z[0] || (z[0] = (w) => X())
              }, m(e.t("افزودن", "Add")), 1),
              (d(), ve(_p, {
                key: n.value,
                nodes: n.value === "category" ? i.value : S.value,
                selected: (ge = s.value) == null ? void 0 : ge.id,
                t: e.t,
                onPick: X
              }, null, 8, ["nodes", "selected", "t"]))
            ]),
            s.value ? (d(), f("form", {
              key: s.value.id,
              onSubmit: Ve(le, ["prevent"])
            }, [
              N(Fe, {
                modelValue: s.value.name,
                "onUpdate:modelValue": z[1] || (z[1] = (w) => s.value.name = w),
                label: e.t("نام", "Name"),
                required: "",
                maxlength: "100"
              }, null, 8, ["modelValue", "label"]),
              N(Fe, {
                modelValue: s.value.slug,
                "onUpdate:modelValue": z[2] || (z[2] = (w) => s.value.slug = w),
                label: e.t("نامک", "Slug"),
                help: e.t(
                  "در صورت خالی بودن از نام ساخته می‌شود.",
                  "Leave blank to generate from name."
                ),
                maxlength: "120"
              }, null, 8, ["modelValue", "label", "help"]),
              N(Fe, {
                modelValue: s.value.position,
                "onUpdate:modelValue": z[3] || (z[3] = (w) => s.value.position = w),
                type: "number",
                min: "0",
                max: "1000000",
                required: "",
                label: e.t("ترتیب", "Position")
              }, null, 8, ["modelValue", "label"]),
              n.value === "category" ? (d(), f("label", ag, [
                Q(m(e.t("والد", "Parent")), 1),
                N(Ke, null, {
                  default: re(() => [
                    ye(v("select", {
                      "onUpdate:modelValue": z[4] || (z[4] = (w) => s.value.parent = w)
                    }, [
                      v("option", ig, m(e.t("ریشه", "Root")), 1),
                      (d(!0), f(B, null, de(k.value, (w) => (d(), f("option", {
                        key: w.id,
                        disabled: w.id === s.value.id,
                        value: w.id
                      }, m(w.name), 9, sg))), 128))
                    ], 512), [
                      [Ye, s.value.parent]
                    ])
                  ]),
                  _: 1
                })
              ])) : U("", !0),
              n.value !== "attribute" ? (d(), f("div", og, [
                N(Fe, {
                  modelValue: s.value.image,
                  "onUpdate:modelValue": z[5] || (z[5] = (w) => s.value.image = w),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("شناسهٔ تصویر", "Image ID")
                }, null, 8, ["modelValue", "label"]),
                N(Fe, {
                  modelValue: s.value.icon,
                  "onUpdate:modelValue": z[6] || (z[6] = (w) => s.value.icon = w),
                  pattern: "[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,127}",
                  dir: "ltr",
                  label: e.t("کلید آیکون", "Icon key")
                }, null, 8, ["modelValue", "label"]),
                N(Tn, {
                  t: e.t,
                  label: e.t("انتخاب تصویر", "Pick image"),
                  onPick: z[7] || (z[7] = (w) => {
                    s.value && (s.value.image = w);
                  })
                }, null, 8, ["t", "label"]),
                N(Tn, {
                  t: e.t,
                  label: e.t("انتخاب آیکون", "Pick icon"),
                  onPick: z[8] || (z[8] = (w) => {
                    s.value && (s.value.icon = w);
                  })
                }, null, 8, ["t", "label"]),
                s.value.image ? (d(), f("small", ug, "media/taxonomy/" + m(s.value.image) + ".webp", 1)) : U("", !0),
                s.value.icon ? (d(), f("small", rg, "media/icons/" + m(s.value.icon) + ".webp", 1)) : U("", !0)
              ])) : (d(), f(B, { key: 2 }, [
                v("label", null, [
                  Q(m(e.t("نوع مقدار", "Value type")), 1),
                  N(Ke, null, {
                    default: re(() => [
                      ye(v("select", {
                        "onUpdate:modelValue": z[9] || (z[9] = (w) => s.value.type = w)
                      }, [
                        (d(), f(B, null, de(l, ([w, I]) => v("option", {
                          key: w,
                          value: w
                        }, m(I), 9, dg)), 64))
                      ], 512), [
                        [Ye, s.value.type]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                s.value.type === "choice" ? (d(), f("label", cg, [
                  Q(m(e.t("هر گزینه در یک سطر", "One option per line")), 1),
                  ye(v("textarea", {
                    required: "",
                    rows: "4",
                    "onUpdate:modelValue": z[10] || (z[10] = (w) => o.value = w)
                  }, null, 512), [
                    [Pe, o.value]
                  ])
                ])) : U("", !0)
              ], 64)),
              v("button", null, m(e.t("ذخیره", "Save")), 1),
              s.value.id ? (d(), f("button", {
                key: 3,
                type: "button",
                class: "link",
                onClick: me
              }, m(e.t("حذف", "Delete")), 1)) : U("", !0)
            ], 32)) : (d(), f("p", fg, m(e.t(
              "یک مورد را انتخاب کنید یا مورد تازه بسازید.",
              "Select an entry or create one."
            )), 1))
          ], 64)) : (d(), f(B, { key: 1 }, [
            v("div", null, [
              v("form", {
                class: "tax-search",
                onSubmit: z[12] || (z[12] = Ve((w) => F(() => J("")), ["prevent"]))
              }, [
                N(Fe, {
                  modelValue: b.value,
                  "onUpdate:modelValue": z[11] || (z[11] = (w) => b.value = w),
                  type: "search",
                  label: e.t("نام محصول", "Product name")
                }, null, 8, ["modelValue", "label"]),
                v("button", null, m(e.t("جست‌وجو", "Find")), 1)
              ], 32),
              v("ul", null, [
                (d(!0), f(B, null, de(p.value, (w) => {
                  var I;
                  return d(), f("li", {
                    key: w.id
                  }, [
                    v("button", {
                      type: "button",
                      class: "tax-entry",
                      "aria-pressed": w.id === ((I = g.value) == null ? void 0 : I.id),
                      onClick: (V) => G(w)
                    }, m(w.name) + " · " + m(w.id), 9, vg)
                  ]);
                }), 128))
              ]),
              p.value.length ? U("", !0) : (d(), f("p", mg, m(e.t("کالایی پیدا نشد.", "No product found.")), 1)),
              C.value ? (d(), f("button", {
                key: 1,
                class: "link",
                onClick: z[13] || (z[13] = (w) => F(() => J("")))
              }, m(e.t("از ابتدا", "First page")), 1)) : U("", !0),
              p.value.length === 50 ? (d(), f("button", {
                key: 2,
                onClick: z[14] || (z[14] = (w) => F(() => J(p.value.at(-1).id)))
              }, m(e.t("ادامه", "More")), 1)) : U("", !0)
            ]),
            y.value && g.value ? (d(), f("form", {
              key: 0,
              onSubmit: Ve(Z, ["prevent"])
            }, [
              v("h2", null, m(g.value.name), 1),
              v("label", null, [
                Q(m(e.t("برند", "Brand")), 1),
                N(Ke, null, {
                  default: re(() => [
                    ye(v("select", {
                      "onUpdate:modelValue": z[15] || (z[15] = (w) => y.value.brand = w)
                    }, [
                      z[19] || (z[19] = v("option", { value: "" }, "—", -1)),
                      (d(!0), f(B, null, de(P.value, (w) => (d(), f("option", {
                        key: w.id,
                        value: w.id
                      }, m(w.name), 9, hg))), 128))
                    ], 512), [
                      [Ye, y.value.brand]
                    ])
                  ]),
                  _: 1
                })
              ]),
              k.value.length ? (d(), f("fieldset", pg, [
                v("legend", null, m(e.t("دسته‌ها", "Categories")), 1),
                (d(!0), f(B, null, de(k.value, (w) => (d(), ve(Qt, {
                  key: w.id,
                  value: w.id,
                  modelValue: y.value.categories,
                  "onUpdate:modelValue": z[16] || (z[16] = (I) => y.value.categories = I)
                }, {
                  default: re(() => [
                    Q(m(w.name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "modelValue"]))), 128))
              ])) : U("", !0),
              y.value.categories.length > 1 ? (d(), f("label", gg, [
                Q(m(e.t("دستهٔ اصلی", "Primary category")), 1),
                N(Ke, null, {
                  default: re(() => [
                    ye(v("select", {
                      required: "",
                      "onUpdate:modelValue": z[17] || (z[17] = (w) => y.value.primary = w)
                    }, [
                      (d(!0), f(B, null, de(k.value.filter(
                        (w) => y.value.categories.includes(w.id)
                      ), (w) => (d(), f("option", {
                        key: w.id,
                        value: w.id
                      }, m(w.name), 9, yg))), 128))
                    ], 512), [
                      [Ye, y.value.primary]
                    ])
                  ]),
                  _: 1
                })
              ])) : U("", !0),
              (d(!0), f(B, null, de(R.value, (w) => (d(), f("label", {
                key: w.id
              }, [
                Q(m(w.name) + " ", 1),
                w.type === "choice" || w.type === "boolean" ? (d(), ve(Ke, { key: 0 }, {
                  default: re(() => [
                    ye(v("select", {
                      "onUpdate:modelValue": (I) => y.value.values[w.id] = I
                    }, [
                      z[20] || (z[20] = v("option", { value: "" }, "—", -1)),
                      (d(!0), f(B, null, de(w.type === "choice" ? w.options : ["true", "false"], (I) => (d(), f("option", {
                        key: I,
                        value: I
                      }, m(w.type === "boolean" ? I === "true" ? e.t("بله", "Yes") : e.t("خیر", "No") : I), 9, kg))), 128))
                    ], 8, bg), [
                      [Ye, y.value.values[w.id]]
                    ])
                  ]),
                  _: 2
                }, 1024)) : ye((d(), f("input", {
                  key: 1,
                  "onUpdate:modelValue": (I) => y.value.values[w.id] = I,
                  inputmode: w.type === "number" ? "decimal" : "text",
                  maxlength: "300"
                }, null, 8, wg)), [
                  [Pe, y.value.values[w.id]]
                ])
              ]))), 128)),
              v("button", null, m(e.t("ذخیره برای همهٔ تنوع‌ها", "Save for all variants")), 1)
            ], 32)) : U("", !0)
          ], 64))
        ], 8, ng)) : U("", !0)
      ], 32);
    };
  }
}), $g = (e) => () => fe(Cg, { t: e }), Sg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $g
}, Symbol.toStringTag, { value: "Module" })), xg = rt("identity", "team", "دسترسی‌ها و نشست‌ها", "Team and access", "/admin/api/team"), Vg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: xg
}, Symbol.toStringTag, { value: "Module" })), Ig = { class: "home-editor" }, Tg = ["disabled"], Pg = ["onUpdate:modelValue"], Eg = ["onUpdate:modelValue"], Og = { key: 0 }, Ug = ["onUpdate:modelValue", "required"], Ag = { value: "" }, Mg = ["value"], Rg = ["value"], Ng = ["disabled", "onClick"], jg = ["disabled", "onClick"], qg = ["onClick"], Dg = ["disabled", "onClick"], Lg = ["onClick"], Fg = ["value"], Bg = ["disabled"], zg = { role: "status" }, Hg = ["disabled"], qi = "/api/v1/themes/home", Kg = /* @__PURE__ */ Il({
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
    }, l = T(), n = T([]), a = T("banner"), i = T(""), s = T(!1);
    async function o() {
      s.value = !0;
      try {
        const [c, h] = await Promise.all([
          fetch(qi),
          fetch("/api/v1/content")
        ]);
        if (!c.ok || !h.ok) throw Error();
        l.value = await c.json(), n.value = await h.json(), i.value = "";
      } catch {
        i.value = e.t("دریافت بخش‌ها ممکن نشد.", "Could not load sections.");
      } finally {
        s.value = !1;
      }
    }
    async function r() {
      s.value = !0;
      try {
        const c = await fetch(qi, {
          method: "PUT",
          headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
          body: JSON.stringify(l.value)
        });
        if (c.status === 409) {
          i.value = e.t(
            "نسخه تغییر کرده است. ابتدا بازخوانی کنید.",
            "Layout changed. Reload first."
          );
          return;
        }
        if (!c.ok || !l.value) throw Error();
        l.value.revision++, i.value = e.t("چیدمان منتشر شد.", "Layout published.");
      } catch {
        i.value = e.t("تنظیمات ذخیره نشد.", "Could not save layout.");
      } finally {
        s.value = !1;
      }
    }
    function u(c, h) {
      const p = l.value.sections;
      p.splice(c + h, 0, p.splice(c, 1)[0]);
    }
    return pt(o), (c, h) => (d(), f("details", Ig, [
      v("summary", null, m(e.t("بخش‌های صفحهٔ اصلی", "Home sections")), 1),
      v("p", null, m(e.t(
        "فقط محتوای منتشرشده نمایش داده می‌شود. چیدمان بین قالب‌ها مشترک است.",
        "Only published entries appear. Layout applies to all themes."
      )), 1),
      l.value ? (d(), f("form", {
        key: 0,
        onSubmit: Ve(r, ["prevent"])
      }, [
        v("fieldset", { disabled: s.value }, [
          (d(!0), f(B, null, de(l.value.sections, (p, g) => (d(), f("div", {
            key: g,
            class: "section-row"
          }, [
            v("strong", null, m(g + 1) + " · " + m(t[p.kind]), 1),
            v("label", null, [
              Q(m(e.t("عنوان دلخواه", "Heading")), 1),
              ye(v("input", {
                "onUpdate:modelValue": (y) => p.heading = y,
                maxlength: "90"
              }, null, 8, Pg), [
                [Pe, p.heading]
              ])
            ]),
            v("label", null, [
              Q(m(p.kind === "products" ? e.t("تعداد در صفحه", "Page size") : e.t("حداکثر تعداد", "Limit")), 1),
              ye(v("input", {
                type: "number",
                "onUpdate:modelValue": (y) => p.limit = y,
                min: "1",
                max: "40",
                required: ""
              }, null, 8, Eg), [
                [
                  Pe,
                  p.limit,
                  void 0,
                  { number: !0 }
                ]
              ])
            ]),
            ["article", "collection", "banner", "showcase"].includes(p.kind) ? (d(), f("label", Og, [
              Q(m(e.t("منبع", "Source")) + " ", 1),
              N(Ke, null, {
                default: re(() => [
                  ye(v("select", {
                    "onUpdate:modelValue": (y) => p.target = y,
                    required: p.kind === "showcase"
                  }, [
                    v("option", Ag, m(p.kind === "showcase" ? e.t("انتخاب مجموعه", "Choose a collection") : e.t("خودکار", "Automatic")), 1),
                    (d(!0), f(B, null, de(n.value.filter(
                      (y) => y.kind === (p.kind === "showcase" ? "collection" : p.kind)
                    ), (y) => (d(), f("option", {
                      key: y.id,
                      value: y.id
                    }, m(y.title), 9, Mg))), 128)),
                    p.target && !n.value.some((y) => y.id === p.target) ? (d(), f("option", {
                      key: 0,
                      value: p.target,
                      disabled: ""
                    }, m(e.t("حذف شده", "Deleted")), 9, Rg)) : U("", !0)
                  ], 8, Ug), [
                    [Ye, p.target]
                  ])
                ]),
                _: 2
              }, 1024)
            ])) : U("", !0),
            v("nav", null, [
              v("button", {
                class: "link",
                type: "button",
                disabled: !g,
                onClick: (y) => u(g, -1)
              }, m(e.t("بالاتر", "Up")), 9, Ng),
              v("button", {
                class: "link",
                type: "button",
                disabled: g === l.value.sections.length - 1,
                onClick: (y) => u(g, 1)
              }, m(e.t("پایین‌تر", "Down")), 9, jg),
              p.kind !== "products" ? (d(), f(B, { key: 0 }, [
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (y) => p.hidden = !p.hidden
                }, m(p.hidden ? e.t("نمایش", "Show") : e.t("پنهان", "Hide")), 9, qg),
                v("button", {
                  class: "link",
                  type: "button",
                  disabled: l.value.sections.length >= 16,
                  onClick: (y) => l.value.sections.splice(g + 1, 0, { ...p })
                }, m(e.t("تکثیر", "Duplicate")), 9, Dg),
                v("button", {
                  class: "link",
                  type: "button",
                  onClick: (y) => l.value.sections.splice(g, 1)
                }, m(e.t("حذف", "Delete")), 9, Lg)
              ], 64)) : U("", !0)
            ])
          ]))), 128)),
          v("label", null, [
            Q(m(e.t("بخش جدید", "New section")), 1),
            N(Ke, null, {
              default: re(() => [
                ye(v("select", {
                  "onUpdate:modelValue": h[0] || (h[0] = (p) => a.value = p)
                }, [
                  (d(!0), f(B, null, de(Object.keys(t).filter((p) => p !== "products"), (p) => (d(), f("option", {
                    key: p,
                    value: p
                  }, m(t[p]), 9, Fg))), 128))
                ], 512), [
                  [Ye, a.value]
                ])
              ]),
              _: 1
            })
          ]),
          v("nav", null, [
            v("button", {
              type: "button",
              class: "link",
              disabled: l.value.sections.length >= 16,
              onClick: h[1] || (h[1] = (p) => l.value.sections.push({
                kind: a.value,
                heading: "",
                hidden: !1,
                limit: 1,
                target: ""
              }))
            }, m(e.t("افزودن بخش", "Add section")), 9, Bg),
            v("button", null, m(e.t("انتشار چیدمان", "Publish layout")), 1)
          ])
        ], 8, Tg)
      ], 32)) : U("", !0),
      v("p", zg, m(i.value), 1),
      v("button", {
        type: "button",
        disabled: s.value,
        class: "link",
        onClick: o
      }, m(e.t("بازخوانی", "Reload")), 9, Hg)
    ]));
  }
}), Wg = { class: "theme-panel" }, Jg = ["disabled"], Gg = { role: "status" }, Xg = { key: 0 }, Yg = ["href"], Zg = ["disabled"], Qg = ["disabled", "onClick"], Di = "/api/v1/themes", _g = /* @__PURE__ */ Il({
  __name: "Themes",
  props: {
    t: { type: Function }
  },
  setup(e) {
    const t = T(), l = T(!1), n = T(""), a = T(), i = ce(() => {
      var u;
      return [
        { id: "builtin", name: e.t("قالب همراه", "Built-in"), version: "" },
        ...((u = t.value) == null ? void 0 : u.themes) ?? []
      ];
    });
    async function s() {
      const u = await fetch(Di);
      if (!u.ok) throw Error();
      t.value = await u.json();
    }
    async function o(u, c) {
      var h;
      if (!l.value) {
        l.value = !0, n.value = "";
        try {
          if (u !== void 0) {
            const p = await fetch(Di + u, {
              method: "POST",
              headers: {
                "X-Carvanak": "1",
                "Content-Type": c ? "application/zip" : "application/json"
              },
              body: c ?? JSON.stringify({ revision: (h = t.value) == null ? void 0 : h.revision })
            });
            if (p.status === 409)
              n.value = c ? e.t("این نسخه قبلاً نصب شده است.", "Already installed.") : e.t(
                "وضعیت تغییر کرده است. دوباره بررسی کنید.",
                "State changed. Review again."
              );
            else if (p.status === 400 || p.status === 413)
              n.value = e.t(
                "ساختار یا اندازهٔ بسته مجاز نیست.",
                "Invalid archive or size."
              );
            else if (p.ok) n.value = c ? e.t(
              "نصب شد. قالب فعال تغییری نکرد.",
              "Installed. Active theme unchanged."
            ) : e.t("قالب فروشگاه تغییر کرد.", "Storefront theme changed."), c && a.value && (a.value = void 0);
            else
              throw Error();
          }
          await s();
        } catch {
          n.value = e.t(
            "دریافت وضعیت یا انجام عملیات ممکن نشد.",
            "Could not load or update themes."
          );
        } finally {
          l.value = !1;
        }
      }
    }
    function r() {
      const u = a.value;
      u && o("", u);
    }
    return pt(() => o()), (u, c) => (d(), f("div", Wg, [
      N(Kg, { t: e.t }, null, 8, ["t"]),
      v("form", {
        onSubmit: Ve(r, ["prevent"])
      }, [
        N(Wa, {
          modelValue: a.value,
          "onUpdate:modelValue": c[0] || (c[0] = (h) => a.value = h),
          disabled: l.value,
          accept: ".zip",
          limit: 262144,
          label: e.t("قالب ZIP معتبر تا ۲۵۶ کیلوبایت", "Trusted ZIP up to 256 KiB")
        }, null, 8, ["modelValue", "disabled", "label"]),
        v("button", {
          class: "add-action",
          disabled: l.value || !a.value
        }, m(e.t("نصب قالب", "Install theme")), 9, Jg)
      ], 32),
      v("p", Gg, m(n.value), 1),
      t.value ? (d(!0), f(B, { key: 0 }, de(i.value, (h) => (d(), f("div", {
        class: "theme-version",
        key: h.id
      }, [
        v("strong", null, [
          v("bdi", null, m(h.name), 1),
          c[3] || (c[3] = Q()),
          v("bdi", null, m(h.version), 1)
        ]),
        t.value.active === h.id ? (d(), f("small", Xg, m(e.t("فعال", "Active")), 1)) : U("", !0),
        v("a", {
          href: "/?theme_preview=" + h.id,
          target: "_blank",
          rel: "noopener"
        }, m(e.t("پیش‌نمایش خصوصی", "Private preview")), 9, Yg),
        t.value.previous === h.id ? (d(), f("button", {
          key: 1,
          class: "link",
          disabled: l.value,
          onClick: c[1] || (c[1] = (p) => o("/rollback"))
        }, m(e.t("بازگشت به این نسخه", "Restore this version")), 9, Zg)) : t.value.active !== h.id ? (d(), f("button", {
          key: 2,
          disabled: l.value,
          onClick: (p) => o("/" + h.id + "/activate")
        }, m(e.t("فعال‌سازی", "Activate")), 9, Qg)) : U("", !0)
      ]))), 128)) : l.value ? U("", !0) : (d(), f("button", {
        key: 1,
        onClick: c[2] || (c[2] = (h) => o())
      }, m(e.t("تلاش دوباره", "Retry")), 1))
    ]));
  }
}), ey = (e) => {
  const t = T(!1);
  return () => fe("details", {
    id: "themes",
    class: "tax themes-shell",
    onToggle: (l) => t.value = l.target.open
  }, [
    fe("summary", e("قالب فروشگاه", "Themes")),
    t.value ? fe(_g, { t: e }) : null
  ]);
}, ty = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ey
}, Symbol.toStringTag, { value: "Module" })), ly = /* @__PURE__ */ Object.assign({ "./pages/baskets.ts": Em, "./pages/cities.ts": Nm, "./pages/connections.ts": qm, "./pages/content.ts": Xh, "./pages/coupons.ts": Zh, "./pages/customers.ts": _h, "./pages/inventory.ts": tp, "./pages/invoices.ts": np, "./pages/library.ts": ip, "./pages/licenses.ts": op, "./pages/locations.ts": rp, "./pages/messages.ts": cp, "./pages/navigation.ts": vp, "./pages/orders.ts": hp, "./pages/payments.ts": gp, "./pages/popular.ts": bp, "./pages/products.ts": Sp, "./pages/provinces.ts": Vp, "./pages/ratings.ts": Lp, "./pages/referrals.ts": Bp, "./pages/reviews.ts": Kp, "./pages/support.ts": Jp, "./pages/taxonomy.ts": Sg, "./pages/team.ts": Vg, "./pages/themes.ts": ty });
function ny(e, t) {
  var s, o;
  const l = ((o = (s = document.getElementById("app")) == null ? void 0 : s.dataset.grants) == null ? void 0 : o.split(" ")) || [], n = {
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
  for (const r of e) {
    const u = ly["./pages/" + r + ".ts"];
    if (!u) continue;
    const c = u.placement === "after" ? i : a, h = n[r];
    h && !l.includes("owner") && !l.includes(h[0] + ".write") ? c.push(rt(h[0], r, h[1], h[2], h[3])(t)) : c.push(u.default(t));
  }
  return { before: a, after: i };
}
const ay = { class: "dash-title" }, iy = {
  key: 0,
  href: "#orders"
}, sy = { key: 0 }, oy = { class: "metrics" }, uy = ["href"], ry = { class: "plots" }, dy = {
  viewBox: "0 0 600 155",
  class: "trend",
  "aria-hidden": "true"
}, cy = ["points"], fy = ["cx", "cy"], vy = { class: "ring" }, my = { viewBox: "0 0 100 100" }, hy = ["stroke-dasharray"], py = { class: "key" }, gy = { class: "latest" }, yy = { href: "#orders" }, by = { key: 1 }, ky = {
  __name: "Overview",
  props: ["t", "pages"],
  setup(e) {
    const t = document.body.dataset.name, l = T(), n = T(!1), a = new Intl.NumberFormat(document.documentElement.lang, {
      maximumFractionDigits: 2
    }), i = document.body.dataset.unit === "IRT", s = (g) => a.format(g / (i ? 10 : 1)) + " " + (i ? e.t("تومان", "Toman") : e.t("ریال", "Rial")), o = new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric"
    }), r = ce(() => {
      var g;
      return ((g = l.value) == null ? void 0 : g.items) || [];
    }), u = ce(() => r.value.filter((g) => g.closed).length), c = ce(() => [
      [
        "shopping-bag",
        e.t("کل سفارش‌ها", "All orders"),
        a.format(l.value.totalCount)
      ],
      [
        "wallet",
        e.t("مبلغ این صفحه", "Page total"),
        s(r.value.reduce((g, y) => g + (y.netPrice ?? y.price), 0))
      ],
      [
        "package",
        e.t("باز در این صفحه", "Open on page"),
        a.format(r.value.length - u.value)
      ],
      [
        "badge-check",
        e.t("بسته در این صفحه", "Closed on page"),
        a.format(u.value)
      ]
    ]), h = ce(() => {
      const g = r.value.slice().reverse().map((b) => b.netPrice ?? b.price), y = Math.max(1, ...g);
      return g.map((b, C) => [
        g.length === 1 ? 300 : 10 + 580 * C / (g.length - 1),
        140 - 125 * b / y
      ]);
    });
    async function p() {
      n.value = !1;
      try {
        l.value = await He("/v1/api/Order/Paged?pageNumber=1&pageSize=20");
      } catch {
        n.value = !0;
      }
    }
    return pt(() => {
      e.pages.has("orders") && p();
    }), (g, y) => (d(), f(B, null, [
      v("div", ay, [
        v("div", null, [
          v("h1", null, m(e.t("پیشخوان فروشگاه", "Store overview")), 1),
          v("small", null, m(e.t("نمای کلی فروشگاه", "Store overview")) + " · " + m(ne(t)), 1)
        ]),
        e.pages.has("orders") ? (d(), f("a", iy, m(e.t("مدیریت سفارش‌ها", "Manage orders")), 1)) : U("", !0)
      ]),
      n.value ? (d(), f("p", sy, [
        Q(m(e.t("بارگذاری سفارش‌ها انجام نشد", "Orders unavailable")) + " ", 1),
        v("button", { onClick: p }, m(e.t("تلاش دوباره", "Retry")), 1)
      ])) : l.value ? (d(), f(B, { key: 1 }, [
        v("div", oy, [
          (d(!0), f(B, null, de(c.value, ([b, C, k]) => (d(), f("article", { key: b }, [
            (d(), f("svg", null, [
              v("use", {
                href: "/assets/navigation.svg#" + b
              }, null, 8, uy)
            ])),
            Q(m(C), 1),
            v("strong", null, m(k), 1)
          ]))), 128))
        ]),
        r.value.length ? (d(), f(B, { key: 0 }, [
          v("div", ry, [
            v("article", null, [
              v("h2", null, m(e.t("مبلغ سفارش‌ها", "Order amounts")), 1),
              v("small", null, m(e.t(
                "تا ۲۰ سفارش اخیر، از قدیمی به جدید",
                "Up to 20 recent orders, oldest first"
              )), 1),
              (d(), f("svg", dy, [
                y[0] || (y[0] = v("path", {
                  d: "M0 15H600M0 77H600M0 140H600",
                  stroke: "var(--line)",
                  "stroke-dasharray": "4 4"
                }, null, -1)),
                v("polyline", {
                  points: h.value.join(" "),
                  fill: "none",
                  stroke: "var(--secondary,#cb6484)",
                  "stroke-width": "3"
                }, null, 8, cy),
                (d(!0), f(B, null, de(h.value, ([b, C]) => (d(), f("circle", {
                  key: b,
                  cx: b,
                  cy: C,
                  r: "5",
                  stroke: "var(--secondary,#cb6484)",
                  "stroke-width": "2",
                  fill: "var(--bg)"
                }, null, 8, fy))), 128))
              ]))
            ]),
            v("article", null, [
              v("h2", null, m(e.t("وضعیت همین سفارش‌ها", "Order breakdown")), 1),
              v("div", vy, [
                (d(), f("svg", my, [
                  y[1] || (y[1] = v("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    stroke: "var(--secondary,#cb6484)"
                  }, null, -1)),
                  v("circle", {
                    cx: "50",
                    cy: "50",
                    r: "42",
                    pathLength: "100",
                    "stroke-dasharray": u.value * 100 / r.value.length + " 100",
                    stroke: "var(--accent)"
                  }, null, 8, hy)
                ])),
                v("b", null, m(ne(a).format(r.value.length)), 1)
              ]),
              v("div", py, m(e.t("باز", "Open")) + " " + m(ne(a).format(r.value.length - u.value)) + " · " + m(e.t("بسته", "Closed")) + " " + m(ne(a).format(u.value)), 1)
            ])
          ]),
          v("article", gy, [
            v("h2", null, m(e.t("آخرین سفارش‌ها", "Recent orders")), 1),
            v("table", null, [
              v("thead", null, [
                v("tr", null, [
                  (d(!0), f(B, null, de([
                    e.t("سفارش", "Order"),
                    e.t("تاریخ", "Date"),
                    e.t("مبلغ", "Amount"),
                    e.t("وضعیت", "State")
                  ], (b) => (d(), f("th", { key: b }, m(b), 1))), 128))
                ])
              ]),
              v("tbody", null, [
                (d(!0), f(B, null, de(r.value.slice(0, 6), (b) => (d(), f("tr", {
                  key: b.id
                }, [
                  v("td", null, [
                    v("a", yy, [
                      v("bdi", null, m(b.number || b.id.slice(0, 8)), 1)
                    ])
                  ]),
                  v("td", null, m(ne(o).format(new Date(b.date))), 1),
                  v("td", null, m(s(b.netPrice ?? b.price)), 1),
                  v("td", null, [
                    v("span", {
                      class: ze({ closed: b.closed })
                    }, m(b.closed ? e.t("بسته", "Closed") : e.t("باز", "Open")), 3)
                  ])
                ]))), 128))
              ])
            ])
          ])
        ], 64)) : (d(), f("article", by, m(e.t("هنوز سفارشی ثبت نشده است.", "No orders yet.")), 1))
      ], 64)) : U("", !0)
    ], 64));
  }
}, { mode: Ga, unit: wy, name: Cy } = document.body.dataset, al = Ga === "setup", vt = Ga === "admin", Gl = T(document.documentElement.lang), Ce = (e, t) => Gl.value === "fa" ? e : t, Ll = T(""), Pn = T(!1), Xa = () => ({ Color: "", Size: "", Price: 0, Stock: 0 }), il = T([Xa()]), En = T(wy || "IRT");
function At(e, t, l = "text", n = {}) {
  return fe("label", [e, fe("input", { name: t, type: l, required: !0, ...n })]);
}
async function Ca(e, t) {
  var l;
  Pn.value = !0, Ll.value = "";
  try {
    const n = await fetch(e, { method: "POST", headers: { "Content-Type": "application/json", "X-Carvanak": "1" }, body: JSON.stringify(t) });
    if (n.ok) {
      e.includes("products") ? (il.value = [Xa()], (l = document.querySelector(".create-product")) == null || l.reset(), window.dispatchEvent(new Event("product-created")), location.hash = "products") : location.assign(e === "/logout" ? "/" : "/admin");
      return;
    }
    if (vt && n.status === 401) {
      location.reload();
      return;
    }
    Ll.value = n.status === 429 ? Ce("کمی صبر کنید و دوباره تلاش کنید.", "Please wait and retry.") : vt ? Ce("قیمت، موجودی و یکتا بودن تنوع‌ها را بررسی کنید.", "Check price, stock and duplicate variants.") : Ce("اطلاعات ورود یا کد نصب را بررسی کنید.", "Check your credentials or setup code.");
  } catch {
    Ll.value = Ce("اتصال برقرار نشد.", "Connection failed.");
  } finally {
    Pn.value = !1;
  }
}
function $y(e) {
  e.preventDefault();
  const t = new FormData(e.target);
  if (vt) {
    const l = il.value.map((n, a) => ({ Color: t.get("color" + a), Size: t.get("size" + a), Stock: Number(t.get("stock" + a)), Price: Number(t.get("price" + a)) * (En.value === "IRT" ? 10 : 1) }));
    return Ca("/api/v1/products", { Name: t.get("Name"), Items: l });
  }
  Ca(al ? "/setup" : "/login", Object.fromEntries(t));
}
function aa(e, t, l, n, a) {
  return fe("label", [e, fe("select", { name: t, value: n, onChange: (i) => a(i.target.value) }, l.map(([i, s]) => fe("option", { value: i }, s)))]);
}
const Sy = () => En.value === "IRT" ? Ce("تومان", "Toman") : Ce("ریال", "Rial"), fl = document.querySelector("#workspace-search");
var Li, Fi;
const sl = new Set((Fi = (Li = document.getElementById("app")) == null ? void 0 : Li.dataset.pages) == null ? void 0 : Fi.trim().split(/\s+/));
var Bi, zi;
const On = ((zi = (Bi = document.getElementById("app")) == null ? void 0 : Bi.dataset.grants) == null ? void 0 : zi.split(" ")) || [], xy = On.includes("owner") || On.includes("catalog.write");
function po(e, t = e) {
  const l = [...t.querySelectorAll("article")], n = new Map(l.map((i) => [i.id, i.querySelector("h2").textContent])), a = l.map((i) => {
    var u;
    const s = [...i.querySelectorAll("a")].map((c) => ({ href: c.getAttribute("href"), text: c.textContent })), o = s.filter((c) => c.href.startsWith("/admin#")), r = s.filter((c) => !o.includes(c));
    return {
      id: i.id,
      name: n.get(i.id),
      guide: i.querySelector("p").textContent,
      requires: ((u = i.dataset.requires) == null ? void 0 : u.trim().split(/\s+/).filter(Boolean).map((c) => n.get(c) || c).join("، ")) || "—",
      pages: o.map((c) => c.text).join(" "),
      docs: r.map((c) => c.text).join(" "),
      controls: o,
      references: r
    };
  });
  Jl(yf, { rows: a, t: Ce }).mount(e);
}
Ga === "guides" ? po(document.querySelector(".module-index")) : Jl({ setup() {
  const e = ny(sl, Ce);
  return () => [...e.before.map((t) => t()), vt && (!sl.has("products") || !xy) ? null : fe("form", { id: vt ? "products-new" : void 0, class: vt ? "create-product" : "access-form", onSubmit: $y }, [
    fe("small", al ? "CARVANAK   /   01" : Cy),
    fe("h1", vt ? Ce("افزودن کالا", "New product") : al ? Ce("فروشگاه‌تان را بسازید", "Create your store") : Ce("ورود مدیر", "Admin sign in")),
    ...al ? [
      aa(Ce("زبان", "Language"), "Lang", [["fa", "فارسی"], ["en", "English"]], Gl.value, (t) => {
        Gl.value = document.documentElement.lang = t, document.documentElement.dir = t === "fa" ? "rtl" : "ltr";
      }),
      At(Ce("نام فروشگاه", "Store name"), "Name"),
      fe("div", { class: "pair" }, [aa(Ce("نوع فروشگاه", "Store type"), "Kind", [["physical", Ce("کالای فیزیکی", "Physical goods")]], "physical", () => {
      }), aa(Ce("واحد نمایش", "Display currency"), "Unit", [["IRT", Ce("تومان", "Toman")], ["IRR", Ce("ریال", "Rial")]], En.value, (t) => En.value = t)]),
      At(Ce("کد نصب از فایل setup.key", "Setup code from setup.key"), "Code", "password", { dir: "ltr", autocomplete: "off" })
    ] : [],
    ...vt ? [
      fe("a", { href: "#products" }, Ce("بازگشت به کالاها", "Back to products")),
      At(Ce("نام کالا", "Product name"), "Name"),
      ...il.value.map((t, l) => fe("fieldset", { key: l }, [
        fe("legend", Ce("قلم ", "Item ") + (l + 1)),
        fe("div", { class: "pair" }, [At(Ce("رنگ", "Color"), "color" + l, "text", { required: !1 }), At(Ce("سایز", "Size"), "size" + l, "text", { required: !1 })]),
        fe("div", { class: "pair" }, [At(Ce("قیمت", "Price") + " (" + Sy() + ")", "price" + l, "number", { min: 1 }), At(Ce("موجودی", "Stock"), "stock" + l, "number", { min: 0 })])
      ])),
      fe("button", { type: "button", class: "link", disabled: il.value.length >= 100, onClick: () => il.value.push(Xa()) }, Ce("+ افزودن تنوع", "+ Add variant")),
      il.value.length > 1 ? fe("button", { type: "button", class: "link", onClick: () => il.value.pop() }, Ce("حذف آخرین تنوع", "Remove last variant")) : null
    ] : [At(Ce("ایمیل مدیر", "Admin email"), "Email", "email", { dir: "ltr", autocomplete: "username" }), At(al ? Ce("رمز عبور (حداقل ۱۲ نویسه)", "Password (12+ characters)") : Ce("رمز عبور", "Password"), "Password", "password", { minlength: 12, dir: "ltr", autocomplete: al ? "new-password" : "current-password" })],
    Ll.value ? fe("span", { role: "alert" }, Ll.value) : null,
    fe("button", { disabled: Pn.value }, Pn.value ? "…" : vt ? Ce("انتشار کالا", "Publish product") : al ? Ce("ساخت فروشگاه", "Create store") : Ce("ورود", "Sign in"))
  ]), ...e.after.map((t) => t())];
} }).mount("#app");
function $a() {
  const e = location.hash.slice(1);
  if (!vt || !sl.has(e)) return;
  const t = document.getElementById(e);
  t instanceof HTMLDetailsElement && (t.open = !0), t == null || t.scrollIntoView({ block: "start" });
}
vt && ($a(), window.addEventListener("hashchange", $a));
var Hi;
if (vt) {
  let e = function() {
    g.close(), b.matches ? (s.prepend(y), g.append(i), p.prepend(C)) : (k.after(i), p.prepend(y)), y.setAttribute("aria-expanded", String(!b.matches && !document.body.classList.contains("nav-small")));
  }, t = function(G, Z, W) {
    G.title = W, G.setAttribute("aria-label", W), G.classList.add("head-icon"), G.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + Z + '"/></svg>';
  }, l = function(G) {
    document.body.classList.toggle("dark", G), F.setAttribute("aria-pressed", String(G)), document.querySelectorAll('iframe[src*="?panel=1"]').forEach((Z) => {
      const W = new URL(Z.src);
      W.searchParams.set("mode", G ? "dark" : "light"), Z.src = W.href;
    }), F.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (G ? "sun" : "moon") + '"/></svg>';
  }, n = function(G, Z) {
    const W = document.createElement("a");
    W.href = Z, W.textContent = G, le.append(W);
  }, a = function() {
    const G = location.hash.slice(1), Z = me && /^reference-[a-z]+$/.test(G) ? G.slice(10) : "", W = Z ? "reference" : ["ratings", "reviews"].includes(G.split("?")[0]) ? G.split("?")[0] : G.startsWith("products-edit-") ? "products" : G, z = [...H.children].find((V) => V.id === W && W);
    for (const V of H.children) V.classList.toggle("current-page", V === z);
    document.body.classList.toggle("focused", !!z), le.replaceChildren(), _.replaceChildren();
    const ge = W === "products-new" ? "products" : W, w = [...i.querySelectorAll("a")].find((V) => V.hash === "#" + ge), I = w == null ? void 0 : w.dataset.module;
    if (z && (n(Ce("پیشخوان", "Overview"), "#overview"), w && n(w.textContent || "", w.hash), me && I && (n("Scalar", "#reference-" + I), n("OpenAPI", "/admin/docs/" + I + "/openapi.json")), W === "registry" && J(), Z)) {
      n(Ce("ماژول‌ها", "Modules"), "#registry"), n("OpenAPI", "/admin/docs/" + Z + "/openapi.json");
      const V = document.createElement("iframe");
      V.title = "Scalar · " + Z, V.src = "/admin/docs/" + Z + "?panel=1&mode=" + (document.body.classList.contains("dark") ? "dark" : "light"), _.append(V);
    }
    window.scrollTo(0, 0), h(z ? "#" + ge : "#overview");
  };
  const i = document.querySelector(".workbar"), s = document.querySelector("body>header"), o = document.createElement("a");
  o.href = "#overview", o.textContent = Ce("پیشخوان", "Overview"), i.prepend(o);
  const r = s.querySelector('a[href="#registry"]'), u = s.querySelector('a[href="#reference-integration"]');
  r && i.append(r), u && i.append(u), (Hi = s.querySelector(".brand svg")) == null || Hi.remove();
  const c = i.querySelector('a[href="#popular"]');
  c && sl.has("products") && c.remove();
  const h = ed(i, fl, Ce, "carvanak.nav.v1"), p = document.createElement("div");
  p.className = "staff-card", i.prepend(p), Jl(Qr, { t: Ce, owner: On.includes("owner") }).mount(p);
  const g = document.createElement("dialog");
  g.className = "nav-drawer", g.setAttribute("aria-label", Ce("منوی مدیریت", "Management menu"));
  const y = document.createElement("button");
  y.type = "button", y.className = "nav-toggle", y.setAttribute("aria-label", Ce("منوی مدیریت", "Management menu")), y.innerHTML = '<svg aria-hidden="true"><use href="/assets/navigation.svg#menu"/></svg>';
  const b = matchMedia("(max-width:1050px)"), C = document.createElement("button");
  C.innerHTML = y.innerHTML, C.setAttribute("aria-label", Ce("بستن منو", "Close menu")), C.onclick = () => g.close(), g.append(C);
  const k = document.createComment("workspace");
  i.before(k), document.body.append(g), s.querySelector(".brand").replaceWith(y), e(), b.addEventListener("change", e), y.onclick = () => {
    b.matches ? (g.showModal(), y.setAttribute("aria-expanded", "true")) : y.setAttribute("aria-expanded", String(!document.body.classList.toggle("nav-small")));
  }, g.onclose = () => {
    b.matches && y.setAttribute("aria-expanded", "false");
  }, g.onclick = (G) => {
    G.target === g && g.close();
  }, fl.addEventListener("input", () => {
    b.matches && fl.value && !g.open && (g.showModal(), y.setAttribute("aria-expanded", "true"), g.prepend(fl.closest(".admin-search")), fl.focus());
  }), g.addEventListener("close", () => {
    g.querySelector(".admin-search") && s.prepend(fl.closest(".admin-search"));
  });
  for (const G of i.querySelectorAll("a"))
    G.title = G.textContent || "", G.addEventListener("click", () => {
      g.close(), location.hash === G.hash && $a();
    });
  const P = document.createElement("button");
  P.className = "sign-out", P.textContent = Ce("خروج", "Sign out"), P.onclick = async () => {
    P.disabled = !0, await Ca("/logout", {}), P.disabled = !1;
  }, t(P, "log-out", P.textContent);
  const R = s.querySelector('a[href="/"]:not(.brand)');
  if (R && t(R, "globe", R.textContent), sl.has("messages")) {
    const G = document.createElement("a");
    G.href = "#messages", t(G, "bell", Ce("اعلان‌ها", "Notifications")), s.append(G);
    const Z = document.createElement("details");
    Z.className = "head-queue";
    const W = document.createElement("summary");
    t(W, "bell", Ce("اعلان‌ها و موارد در انتظار بررسی", "Notifications and pending reviews"));
    const z = document.createElement("div");
    z.append(G), G.textContent = Ce("مدیریت اعلان‌ها", "Manage notifications"), G.className = "", Z.append(W, z), s.append(Z);
    const ge = document.createElement("small");
    W.append(ge);
    const w = /* @__PURE__ */ new Map(), I = (V, oe) => {
      w.set(V, oe);
      const Se = [...w.values()].reduce((je, pe) => je + pe, 0);
      ge.hidden = !Se, ge.textContent = Se.toLocaleString(Gl.value), W.setAttribute("aria-label", Ce("اعلان‌ها، در انتظار بررسی ", "Notifications, pending ") + ge.textContent);
    };
    ge.hidden = !0;
    for (const [V, oe, Se] of [["reviews", "/checkout/api/moderation", Ce("دیدگاه‌ها", "Reviews")], ["ratings", "/checkout/api/ratings/pending", Ce("امتیازها", "Ratings")]]) {
      if (!sl.has(V)) continue;
      const je = document.createElement("a");
      je.href = "#" + V, je.textContent = Se, z.append(je);
      const pe = (D) => {
        je.classList.toggle("pending", D > 0), I(V, D), je.textContent = Se + " · " + D.toLocaleString(Gl.value);
      };
      fetch(oe).then((D) => D.ok ? D.json() : null).then((D) => {
        D && pe((D.reviews || D).length);
      }).catch(() => {
      }), window.addEventListener(V + "-count", (D) => pe(D.detail));
    }
    z.onclick = () => Z.open = !1, document.addEventListener("pointerdown", (V) => {
      Z.contains(V.target) || (Z.open = !1);
    }), Z.onkeydown = (V) => {
      V.key === "Escape" && (Z.open = !1, W.focus());
    };
  }
  P.append(document.createTextNode(Ce("خروج", "Sign out"))), i.append(P);
  const S = { overview: "layout-dashboard", orders: "shopping-bag", inventory: "boxes", products: "package", customers: "users", team: "users", payments: "credit-card", invoices: "clipboard-list", messages: "bell", coupons: "ticket-percent", baskets: "shopping-cart", library: "folder-open", taxonomy: "tags", support: "messages-square", ratings: "star", popular: "heart", locations: "map-pin", provinces: "layers", cities: "store", reviews: "messages-square", themes: "store" };
  for (const G of i.querySelectorAll("a")) {
    const Z = G.hash.slice(1);
    G.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#' + (S[Z] || "layers") + '"/></svg>');
  }
  const j = document.querySelector(".admin-search");
  j.querySelector("label").insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="/assets/navigation.svg#search"/></svg>'), b.matches ? y.after(j) : s.prepend(j);
  const F = document.createElement("button");
  F.type = "button", F.setAttribute("aria-label", Ce("تغییر روشنایی", "Toggle theme")), F.onclick = () => {
    l(!document.body.classList.contains("dark")), localStorage.setItem("admin-theme", document.body.classList.contains("dark") ? "dark" : "light");
  }, l(localStorage.getItem("admin-theme") === "dark"), s.append(F), Jl(ky, { pages: sl, t: Ce }).mount("#overview"), document.addEventListener("click", async (G) => {
    const Z = G.target.closest('a[href$="/openapi.json"]');
    if (!(!Z || !Z.href.startsWith(location.origin + "/admin/docs/"))) {
      G.preventDefault();
      try {
        await navigator.clipboard.writeText(Z.href), Z.dataset.copied = "true", setTimeout(() => delete Z.dataset.copied, 2e3);
      } catch {
        window.prompt(Ce("کپی نشانی", "Copy address"), Z.href);
      }
    }
  });
  const H = document.getElementById("app"), X = document.createElement("section");
  X.className = "module-index", X.id = "registry";
  const _ = document.createElement("section");
  _.id = "reference";
  const le = document.createElement("nav");
  le.className = "page-tools";
  const me = On.includes("owner");
  me && H.append(X, _), H.before(le), X.addEventListener("click", (G) => {
    const Z = G.target.closest("a");
    Z && /^[/]admin[/]docs[/][a-z]+$/.test(Z.pathname) && !G.ctrlKey && !G.metaKey && (G.preventDefault(), location.hash = "reference-" + Z.pathname.split("/").pop());
  });
  async function J() {
    if (!X.hasChildNodes()) {
      X.textContent = Ce("در حال دریافت…", "Loading…");
      try {
        const G = await fetch("/admin/modules");
        if (!G.ok) throw Error();
        const Z = new DOMParser().parseFromString(await G.text(), "text/html").querySelector(".module-index");
        if (!Z) throw Error();
        po(X, Z);
      } catch {
        X.textContent = Ce("دریافت ماژول‌ها ناموفق بود.", "Could not load modules.");
      }
    }
  }
  a(), window.addEventListener("hashchange", a);
}
var Ki;
vt && ((Ki = document.getElementById("app")) == null || Ki.addEventListener("toggle", (e) => {
  var l, n, a;
  const t = e.target;
  !(t instanceof HTMLDetailsElement) || t.open || ((l = t.parentElement) == null ? void 0 : l.id) !== "app" || location.hash !== "#" + t.id || (history.replaceState(null, "", location.pathname + location.search), window.dispatchEvent(new Event("hashchange")), (n = document.querySelector(".workbar [aria-current]")) == null || n.removeAttribute("aria-current"), (a = document.querySelector('.workbar [href="#overview"]')) == null || a.setAttribute("aria-current", "page"), t.scrollIntoView({ block: "nearest" }));
}, !0));
