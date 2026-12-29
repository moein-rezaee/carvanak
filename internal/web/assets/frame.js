/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Hl(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const ue = {}, Gt = [], vt = () => {
}, Bs = () => !1, tl = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Bl = (e) => e.startsWith("onUpdate:"), Ue = Object.assign, zl = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, nr = Object.prototype.hasOwnProperty, fe = (e, t) => nr.call(e, t), W = Array.isArray, Yt = (e) => Mn(e) === "[object Map]", on = (e) => Mn(e) === "[object Set]", cs = (e) => Mn(e) === "[object Date]", ne = (e) => typeof e == "function", Ce = (e) => typeof e == "string", ut = (e) => typeof e == "symbol", ve = (e) => e !== null && typeof e == "object", zs = (e) => (ve(e) || ne(e)) && ne(e.then) && ne(e.catch), qs = Object.prototype.toString, Mn = (e) => qs.call(e), lr = (e) => Mn(e).slice(8, -1), Ws = (e) => Mn(e) === "[object Object]", ql = (e) => Ce(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, pn = /* @__PURE__ */ Hl(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), nl = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, sr = /-\w/g, Qe = nl(
  (e) => e.replace(sr, (t) => t.slice(1).toUpperCase())
), ir = /\B([A-Z])/g, $t = nl(
  (e) => e.replace(ir, "-$1").toLowerCase()
), ll = nl((e) => e.charAt(0).toUpperCase() + e.slice(1)), ml = nl(
  (e) => e ? `on${ll(e)}` : ""
), Ge = (e, t) => !Object.is(e, t), Un = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Js = (e, t, n, l = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: l,
    value: n
  });
}, Bn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let fs;
const sl = () => fs || (fs = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Xt(e) {
  if (W(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const l = e[n], s = Ce(l) ? ur(l) : Xt(l);
      if (s)
        for (const i in s)
          t[i] = s[i];
    }
    return t;
  } else if (Ce(e) || ve(e))
    return e;
}
const rr = /;(?![^(]*\))/g, or = /:([^]+)/, ar = /\/\*[^]*?\*\//g;
function ur(e) {
  const t = {};
  return e.replace(ar, "").split(rr).forEach((n) => {
    if (n) {
      const l = n.split(or);
      l.length > 1 && (t[l[0].trim()] = l[1].trim());
    }
  }), t;
}
function Ye(e) {
  let t = "";
  if (Ce(e))
    t = e;
  else if (W(e))
    for (let n = 0; n < e.length; n++) {
      const l = Ye(e[n]);
      l && (t += l + " ");
    }
  else if (ve(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const cr = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", fr = /* @__PURE__ */ Hl(cr);
function Gs(e) {
  return !!e || e === "";
}
function dr(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let l = 0; n && l < e.length; l++)
    n = Kt(e[l], t[l]);
  return n;
}
function Kt(e, t) {
  if (e === t) return !0;
  let n = cs(e), l = cs(t);
  if (n || l)
    return n && l ? e.getTime() === t.getTime() : !1;
  if (n = ut(e), l = ut(t), n || l)
    return e === t;
  if (n = W(e), l = W(t), n || l)
    return n && l ? dr(e, t) : !1;
  if (n = ve(e), l = ve(t), n || l) {
    if (!n || !l)
      return !1;
    const s = Object.keys(e).length, i = Object.keys(t).length;
    if (s !== i)
      return !1;
    for (const r in e) {
      const o = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
      if (o && !a || !o && a || !Kt(e[r], t[r]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Wl(e, t) {
  return e.findIndex((n) => Kt(n, t));
}
const Ys = (e) => !!(e && e.__v_isRef === !0), N = (e) => Ce(e) ? e : e == null ? "" : W(e) || ve(e) && (e.toString === qs || !ne(e.toString)) ? Ys(e) ? N(e.value) : JSON.stringify(e, Xs, 2) : String(e), Xs = (e, t) => Ys(t) ? Xs(e, t.value) : Yt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [l, s], i) => (n[bl(l, i) + " =>"] = s, n),
    {}
  )
} : on(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => bl(n))
} : ut(t) ? bl(t) : ve(t) && !W(t) && !Ws(t) ? String(t) : t, bl = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    ut(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Je;
class hr {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = Je, !t && Je && (this.index = (Je.scopes || (Je.scopes = [])).push(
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
      const n = Je;
      try {
        return Je = this, t();
      } finally {
        Je = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Je, Je = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (Je = this.prevScope, this.prevScope = void 0);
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
        const s = this.parent.scopes.pop();
        s && s !== this && (this.parent.scopes[this.index] = s, s.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function pr() {
  return Je;
}
let ge;
const yl = /* @__PURE__ */ new WeakSet();
class Zs {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Je && Je.active && Je.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, yl.has(this) && (yl.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ei(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, ds(this), ti(this);
    const t = ge, n = at;
    ge = this, at = !0;
    try {
      return this.fn();
    } finally {
      ni(this), ge = t, at = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Yl(t);
      this.deps = this.depsTail = void 0, ds(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? yl.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Al(this) && this.run();
  }
  get dirty() {
    return Al(this);
  }
}
let Qs = 0, vn, gn;
function ei(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = gn, gn = e;
    return;
  }
  e.next = vn, vn = e;
}
function Jl() {
  Qs++;
}
function Gl() {
  if (--Qs > 0)
    return;
  if (gn) {
    let t = gn;
    for (gn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; vn; ) {
    let t = vn;
    for (vn = void 0; t; ) {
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
function ti(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function ni(e) {
  let t, n = e.depsTail, l = n;
  for (; l; ) {
    const s = l.prevDep;
    l.version === -1 ? (l === n && (n = s), Yl(l), vr(l)) : t = l, l.dep.activeLink = l.prevActiveLink, l.prevActiveLink = void 0, l = s;
  }
  e.deps = t, e.depsTail = n;
}
function Al(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (li(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function li(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === kn) || (e.globalVersion = kn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Al(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ge, l = at;
  ge = e, at = !0;
  try {
    ti(e);
    const s = e.fn(e._value);
    (t.version === 0 || Ge(s, e._value)) && (e.flags |= 128, e._value = s, t.version++);
  } catch (s) {
    throw t.version++, s;
  } finally {
    ge = n, at = l, ni(e), e.flags &= -3;
  }
}
function Yl(e, t = !1) {
  const { dep: n, prevSub: l, nextSub: s } = e;
  if (l && (l.nextSub = s, e.prevSub = void 0), s && (s.prevSub = l, e.nextSub = void 0), n.subs === e && (n.subs = l, !l && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      Yl(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function vr(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let at = !0;
const si = [];
function wt() {
  si.push(at), at = !1;
}
function St() {
  const e = si.pop();
  at = e === void 0 ? !0 : e;
}
function ds(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = ge;
    ge = void 0;
    try {
      t();
    } finally {
      ge = n;
    }
  }
}
let kn = 0;
class gr {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class il {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ge || !at || ge === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ge)
      n = this.activeLink = new gr(ge, this), ge.deps ? (n.prevDep = ge.depsTail, ge.depsTail.nextDep = n, ge.depsTail = n) : ge.deps = ge.depsTail = n, ii(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const l = n.nextDep;
      l.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = l), n.prevDep = ge.depsTail, n.nextDep = void 0, ge.depsTail.nextDep = n, ge.depsTail = n, ge.deps === n && (ge.deps = l);
    }
    return n;
  }
  trigger(t) {
    this.version++, kn++, this.notify(t);
  }
  notify(t) {
    Jl();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Gl();
    }
  }
}
function ii(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let l = t.deps; l; l = l.nextDep)
        ii(l);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Ol = /* @__PURE__ */ new WeakMap(), jt = Symbol(
  ""
), Pl = Symbol(
  ""
), xn = Symbol(
  ""
);
function Ve(e, t, n) {
  if (at && ge) {
    let l = Ol.get(e);
    l || Ol.set(e, l = /* @__PURE__ */ new Map());
    let s = l.get(n);
    s || (l.set(n, s = new il()), s.map = l, s.key = n), s.track();
  }
}
function _t(e, t, n, l, s, i) {
  const r = Ol.get(e);
  if (!r) {
    kn++;
    return;
  }
  const o = (a) => {
    a && a.trigger();
  };
  if (Jl(), t === "clear")
    r.forEach(o);
  else {
    const a = W(e), f = a && ql(n);
    if (a && n === "length") {
      const u = Number(l);
      r.forEach((p, k) => {
        (k === "length" || k === xn || !ut(k) && k >= u) && o(p);
      });
    } else
      switch ((n !== void 0 || r.has(void 0)) && o(r.get(n)), f && o(r.get(xn)), t) {
        case "add":
          a ? f && o(r.get("length")) : (o(r.get(jt)), Yt(e) && o(r.get(Pl)));
          break;
        case "delete":
          a || (o(r.get(jt)), Yt(e) && o(r.get(Pl)));
          break;
        case "set":
          Yt(e) && o(r.get(jt));
          break;
      }
  }
  Gl();
}
function qt(e) {
  const t = ce(e);
  return t === e ? t : (Ve(t, "iterate", xn), lt(e) ? t : t.map(Ae));
}
function rl(e) {
  return Ve(e = ce(e), "iterate", xn), e;
}
const mr = {
  __proto__: null,
  [Symbol.iterator]() {
    return _l(this, Symbol.iterator, Ae);
  },
  concat(...e) {
    return qt(this).concat(
      ...e.map((t) => W(t) ? qt(t) : t)
    );
  },
  entries() {
    return _l(this, "entries", (e) => (e[1] = Ae(e[1]), e));
  },
  every(e, t) {
    return bt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return bt(this, "filter", e, t, (n) => n.map(Ae), arguments);
  },
  find(e, t) {
    return bt(this, "find", e, t, Ae, arguments);
  },
  findIndex(e, t) {
    return bt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return bt(this, "findLast", e, t, Ae, arguments);
  },
  findLastIndex(e, t) {
    return bt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return bt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return kl(this, "includes", e);
  },
  indexOf(...e) {
    return kl(this, "indexOf", e);
  },
  join(e) {
    return qt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return kl(this, "lastIndexOf", e);
  },
  map(e, t) {
    return bt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return un(this, "pop");
  },
  push(...e) {
    return un(this, "push", e);
  },
  reduce(e, ...t) {
    return hs(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return hs(this, "reduceRight", e, t);
  },
  shift() {
    return un(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return bt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return un(this, "splice", e);
  },
  toReversed() {
    return qt(this).toReversed();
  },
  toSorted(e) {
    return qt(this).toSorted(e);
  },
  toSpliced(...e) {
    return qt(this).toSpliced(...e);
  },
  unshift(...e) {
    return un(this, "unshift", e);
  },
  values() {
    return _l(this, "values", Ae);
  }
};
function _l(e, t, n) {
  const l = rl(e), s = l[t]();
  return l !== e && !lt(e) && (s._next = s.next, s.next = () => {
    const i = s._next();
    return i.done || (i.value = n(i.value)), i;
  }), s;
}
const br = Array.prototype;
function bt(e, t, n, l, s, i) {
  const r = rl(e), o = r !== e && !lt(e), a = r[t];
  if (a !== br[t]) {
    const p = a.apply(e, i);
    return o ? Ae(p) : p;
  }
  let f = n;
  r !== e && (o ? f = function(p, k) {
    return n.call(this, Ae(p), k, e);
  } : n.length > 2 && (f = function(p, k) {
    return n.call(this, p, k, e);
  }));
  const u = a.call(r, f, l);
  return o && s ? s(u) : u;
}
function hs(e, t, n, l) {
  const s = rl(e);
  let i = n;
  return s !== e && (lt(e) ? n.length > 3 && (i = function(r, o, a) {
    return n.call(this, r, o, a, e);
  }) : i = function(r, o, a) {
    return n.call(this, r, Ae(o), a, e);
  }), s[t](i, ...l);
}
function kl(e, t, n) {
  const l = ce(e);
  Ve(l, "iterate", xn);
  const s = l[t](...n);
  return (s === -1 || s === !1) && es(n[0]) ? (n[0] = ce(n[0]), l[t](...n)) : s;
}
function un(e, t, n = []) {
  wt(), Jl();
  const l = ce(e)[t].apply(e, n);
  return Gl(), St(), l;
}
const yr = /* @__PURE__ */ Hl("__proto__,__v_isRef,__isVue"), ri = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(ut)
);
function _r(e) {
  ut(e) || (e = String(e));
  const t = ce(this);
  return Ve(t, "has", e), t.hasOwnProperty(e);
}
class oi {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, l) {
    if (n === "__v_skip") return t.__v_skip;
    const s = this._isReadonly, i = this._isShallow;
    if (n === "__v_isReactive")
      return !s;
    if (n === "__v_isReadonly")
      return s;
    if (n === "__v_isShallow")
      return i;
    if (n === "__v_raw")
      return l === (s ? i ? Ar : fi : i ? ci : ui).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(l) ? t : void 0;
    const r = W(t);
    if (!s) {
      let a;
      if (r && (a = mr[n]))
        return a;
      if (n === "hasOwnProperty")
        return _r;
    }
    const o = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Fe(t) ? t : l
    );
    if ((ut(n) ? ri.has(n) : yr(n)) || (s || Ve(t, "get", n), i))
      return o;
    if (Fe(o)) {
      const a = r && ql(n) ? o : o.value;
      return s && ve(a) ? Vl(a) : a;
    }
    return ve(o) ? s ? Vl(o) : Zl(o) : o;
  }
}
class ai extends oi {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, l, s) {
    let i = t[n];
    if (!this._isShallow) {
      const a = It(i);
      if (!lt(l) && !It(l) && (i = ce(i), l = ce(l)), !W(t) && Fe(i) && !Fe(l))
        return a || (i.value = l), !0;
    }
    const r = W(t) && ql(n) ? Number(n) < t.length : fe(t, n), o = Reflect.set(
      t,
      n,
      l,
      Fe(t) ? t : s
    );
    return t === ce(s) && (r ? Ge(l, i) && _t(t, "set", n, l) : _t(t, "add", n, l)), o;
  }
  deleteProperty(t, n) {
    const l = fe(t, n);
    t[n];
    const s = Reflect.deleteProperty(t, n);
    return s && l && _t(t, "delete", n, void 0), s;
  }
  has(t, n) {
    const l = Reflect.has(t, n);
    return (!ut(n) || !ri.has(n)) && Ve(t, "has", n), l;
  }
  ownKeys(t) {
    return Ve(
      t,
      "iterate",
      W(t) ? "length" : jt
    ), Reflect.ownKeys(t);
  }
}
class kr extends oi {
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
const xr = /* @__PURE__ */ new ai(), wr = /* @__PURE__ */ new kr(), Sr = /* @__PURE__ */ new ai(!0);
const Il = (e) => e, In = (e) => Reflect.getPrototypeOf(e);
function Cr(e, t, n) {
  return function(...l) {
    const s = this.__v_raw, i = ce(s), r = Yt(i), o = e === "entries" || e === Symbol.iterator && r, a = e === "keys" && r, f = s[e](...l), u = n ? Il : t ? zn : Ae;
    return !t && Ve(
      i,
      "iterate",
      a ? Pl : jt
    ), {
      // iterator protocol
      next() {
        const { value: p, done: k } = f.next();
        return k ? { value: p, done: k } : {
          value: o ? [u(p[0]), u(p[1])] : u(p),
          done: k
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function Vn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function $r(e, t) {
  const n = {
    get(s) {
      const i = this.__v_raw, r = ce(i), o = ce(s);
      e || (Ge(s, o) && Ve(r, "get", s), Ve(r, "get", o));
      const { has: a } = In(r), f = t ? Il : e ? zn : Ae;
      if (a.call(r, s))
        return f(i.get(s));
      if (a.call(r, o))
        return f(i.get(o));
      i !== r && i.get(s);
    },
    get size() {
      const s = this.__v_raw;
      return !e && Ve(ce(s), "iterate", jt), s.size;
    },
    has(s) {
      const i = this.__v_raw, r = ce(i), o = ce(s);
      return e || (Ge(s, o) && Ve(r, "has", s), Ve(r, "has", o)), s === o ? i.has(s) : i.has(s) || i.has(o);
    },
    forEach(s, i) {
      const r = this, o = r.__v_raw, a = ce(o), f = t ? Il : e ? zn : Ae;
      return !e && Ve(a, "iterate", jt), o.forEach((u, p) => s.call(i, f(u), f(p), r));
    }
  };
  return Ue(
    n,
    e ? {
      add: Vn("add"),
      set: Vn("set"),
      delete: Vn("delete"),
      clear: Vn("clear")
    } : {
      add(s) {
        !t && !lt(s) && !It(s) && (s = ce(s));
        const i = ce(this);
        return In(i).has.call(i, s) || (i.add(s), _t(i, "add", s, s)), this;
      },
      set(s, i) {
        !t && !lt(i) && !It(i) && (i = ce(i));
        const r = ce(this), { has: o, get: a } = In(r);
        let f = o.call(r, s);
        f || (s = ce(s), f = o.call(r, s));
        const u = a.call(r, s);
        return r.set(s, i), f ? Ge(i, u) && _t(r, "set", s, i) : _t(r, "add", s, i), this;
      },
      delete(s) {
        const i = ce(this), { has: r, get: o } = In(i);
        let a = r.call(i, s);
        a || (s = ce(s), a = r.call(i, s)), o && o.call(i, s);
        const f = i.delete(s);
        return a && _t(i, "delete", s, void 0), f;
      },
      clear() {
        const s = ce(this), i = s.size !== 0, r = s.clear();
        return i && _t(
          s,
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
  ].forEach((s) => {
    n[s] = Cr(s, e, t);
  }), n;
}
function Xl(e, t) {
  const n = $r(e, t);
  return (l, s, i) => s === "__v_isReactive" ? !e : s === "__v_isReadonly" ? e : s === "__v_raw" ? l : Reflect.get(
    fe(n, s) && s in l ? n : l,
    s,
    i
  );
}
const Tr = {
  get: /* @__PURE__ */ Xl(!1, !1)
}, Mr = {
  get: /* @__PURE__ */ Xl(!1, !0)
}, Er = {
  get: /* @__PURE__ */ Xl(!0, !1)
};
const ui = /* @__PURE__ */ new WeakMap(), ci = /* @__PURE__ */ new WeakMap(), fi = /* @__PURE__ */ new WeakMap(), Ar = /* @__PURE__ */ new WeakMap();
function Or(e) {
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
function Pr(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Or(lr(e));
}
function Zl(e) {
  return It(e) ? e : Ql(
    e,
    !1,
    xr,
    Tr,
    ui
  );
}
function Ir(e) {
  return Ql(
    e,
    !1,
    Sr,
    Mr,
    ci
  );
}
function Vl(e) {
  return Ql(
    e,
    !0,
    wr,
    Er,
    fi
  );
}
function Ql(e, t, n, l, s) {
  if (!ve(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = Pr(e);
  if (i === 0)
    return e;
  const r = s.get(e);
  if (r)
    return r;
  const o = new Proxy(
    e,
    i === 2 ? l : n
  );
  return s.set(e, o), o;
}
function Zt(e) {
  return It(e) ? Zt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function It(e) {
  return !!(e && e.__v_isReadonly);
}
function lt(e) {
  return !!(e && e.__v_isShallow);
}
function es(e) {
  return e ? !!e.__v_raw : !1;
}
function ce(e) {
  const t = e && e.__v_raw;
  return t ? ce(t) : e;
}
function Vr(e) {
  return !fe(e, "__v_skip") && Object.isExtensible(e) && Js(e, "__v_skip", !0), e;
}
const Ae = (e) => ve(e) ? Zl(e) : e, zn = (e) => ve(e) ? Vl(e) : e;
function Fe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function Z(e) {
  return hi(e, !1);
}
function di(e) {
  return hi(e, !0);
}
function hi(e, t) {
  return Fe(e) ? e : new Rr(e, t);
}
class Rr {
  constructor(t, n) {
    this.dep = new il(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : ce(t), this._value = n ? t : Ae(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, l = this.__v_isShallow || lt(t) || It(t);
    t = l ? t : ce(t), Ge(t, n) && (this._rawValue = t, this._value = l ? t : Ae(t), this.dep.trigger());
  }
}
function le(e) {
  return Fe(e) ? e.value : e;
}
const Dr = {
  get: (e, t, n) => t === "__v_raw" ? e : le(Reflect.get(e, t, n)),
  set: (e, t, n, l) => {
    const s = e[t];
    return Fe(s) && !Fe(n) ? (s.value = n, !0) : Reflect.set(e, t, n, l);
  }
};
function pi(e) {
  return Zt(e) ? e : new Proxy(e, Dr);
}
class Fr {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new il(), { get: l, set: s } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = l, this._set = s;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Ur(e) {
  return new Fr(e);
}
class Lr {
  constructor(t, n, l) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new il(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = kn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = l;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ge !== this)
      return ei(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return li(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Nr(e, t, n = !1) {
  let l, s;
  return ne(e) ? l = e : (l = e.get, s = e.set), new Lr(l, s, n);
}
const Rn = {}, qn = /* @__PURE__ */ new WeakMap();
let Lt;
function jr(e, t = !1, n = Lt) {
  if (n) {
    let l = qn.get(n);
    l || qn.set(n, l = []), l.push(e);
  }
}
function Kr(e, t, n = ue) {
  const { immediate: l, deep: s, once: i, scheduler: r, augmentJob: o, call: a } = n, f = (K) => s ? K : lt(K) || s === !1 || s === 0 ? kt(K, 1) : kt(K);
  let u, p, k, y, P = !1, E = !1;
  if (Fe(e) ? (p = () => e.value, P = lt(e)) : Zt(e) ? (p = () => f(e), P = !0) : W(e) ? (E = !0, P = e.some((K) => Zt(K) || lt(K)), p = () => e.map((K) => {
    if (Fe(K))
      return K.value;
    if (Zt(K))
      return f(K);
    if (ne(K))
      return a ? a(K, 2) : K();
  })) : ne(e) ? t ? p = a ? () => a(e, 2) : e : p = () => {
    if (k) {
      wt();
      try {
        k();
      } finally {
        St();
      }
    }
    const K = Lt;
    Lt = u;
    try {
      return a ? a(e, 3, [y]) : e(y);
    } finally {
      Lt = K;
    }
  } : p = vt, t && s) {
    const K = p, ie = s === !0 ? 1 / 0 : s;
    p = () => kt(K(), ie);
  }
  const D = pr(), F = () => {
    u.stop(), D && D.active && zl(D.effects, u);
  };
  if (i && t) {
    const K = t;
    t = (...ie) => {
      K(...ie), F();
    };
  }
  let Y = E ? new Array(e.length).fill(Rn) : Rn;
  const H = (K) => {
    if (!(!(u.flags & 1) || !u.dirty && !K))
      if (t) {
        const ie = u.run();
        if (s || P || (E ? ie.some((xe, he) => Ge(xe, Y[he])) : Ge(ie, Y))) {
          k && k();
          const xe = Lt;
          Lt = u;
          try {
            const he = [
              ie,
              // pass undefined as the old value when it's changed for the first time
              Y === Rn ? void 0 : E && Y[0] === Rn ? [] : Y,
              y
            ];
            Y = ie, a ? a(t, 3, he) : (
              // @ts-expect-error
              t(...he)
            );
          } finally {
            Lt = xe;
          }
        }
      } else
        u.run();
  };
  return o && o(H), u = new Zs(p), u.scheduler = r ? () => r(H, !1) : H, y = (K) => jr(K, !1, u), k = u.onStop = () => {
    const K = qn.get(u);
    if (K) {
      if (a)
        a(K, 4);
      else
        for (const ie of K) ie();
      qn.delete(u);
    }
  }, t ? l ? H(!0) : Y = u.run() : r ? r(H.bind(null, !0), !0) : u.run(), F.pause = u.pause.bind(u), F.resume = u.resume.bind(u), F.stop = F, F;
}
function kt(e, t = 1 / 0, n) {
  if (t <= 0 || !ve(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, Fe(e))
    kt(e.value, t, n);
  else if (W(e))
    for (let l = 0; l < e.length; l++)
      kt(e[l], t, n);
  else if (on(e) || Yt(e))
    e.forEach((l) => {
      kt(l, t, n);
    });
  else if (Ws(e)) {
    for (const l in e)
      kt(e[l], t, n);
    for (const l of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, l) && kt(e[l], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function En(e, t, n, l) {
  try {
    return l ? e(...l) : e();
  } catch (s) {
    ol(s, t, n);
  }
}
function gt(e, t, n, l) {
  if (ne(e)) {
    const s = En(e, t, n, l);
    return s && zs(s) && s.catch((i) => {
      ol(i, t, n);
    }), s;
  }
  if (W(e)) {
    const s = [];
    for (let i = 0; i < e.length; i++)
      s.push(gt(e[i], t, n, l));
    return s;
  }
}
function ol(e, t, n, l = !0) {
  const s = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: r } = t && t.appContext.config || ue;
  if (t) {
    let o = t.parent;
    const a = t.proxy, f = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; o; ) {
      const u = o.ec;
      if (u) {
        for (let p = 0; p < u.length; p++)
          if (u[p](e, a, f) === !1)
            return;
      }
      o = o.parent;
    }
    if (i) {
      wt(), En(i, null, 10, [
        e,
        a,
        f
      ]), St();
      return;
    }
  }
  Hr(e, n, s, l, r);
}
function Hr(e, t, n, l = !0, s = !1) {
  if (s)
    throw e;
  console.error(e);
}
const ze = [];
let dt = -1;
const Qt = [];
let At = null, Wt = 0;
const vi = /* @__PURE__ */ Promise.resolve();
let Wn = null;
function An(e) {
  const t = Wn || vi;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Br(e) {
  let t = dt + 1, n = ze.length;
  for (; t < n; ) {
    const l = t + n >>> 1, s = ze[l], i = wn(s);
    i < e || i === e && s.flags & 2 ? t = l + 1 : n = l;
  }
  return t;
}
function ts(e) {
  if (!(e.flags & 1)) {
    const t = wn(e), n = ze[ze.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= wn(n) ? ze.push(e) : ze.splice(Br(t), 0, e), e.flags |= 1, gi();
  }
}
function gi() {
  Wn || (Wn = vi.then(bi));
}
function zr(e) {
  W(e) ? Qt.push(...e) : At && e.id === -1 ? At.splice(Wt + 1, 0, e) : e.flags & 1 || (Qt.push(e), e.flags |= 1), gi();
}
function ps(e, t, n = dt + 1) {
  for (; n < ze.length; n++) {
    const l = ze[n];
    if (l && l.flags & 2) {
      if (e && l.id !== e.uid)
        continue;
      ze.splice(n, 1), n--, l.flags & 4 && (l.flags &= -2), l(), l.flags & 4 || (l.flags &= -2);
    }
  }
}
function mi(e) {
  if (Qt.length) {
    const t = [...new Set(Qt)].sort(
      (n, l) => wn(n) - wn(l)
    );
    if (Qt.length = 0, At) {
      At.push(...t);
      return;
    }
    for (At = t, Wt = 0; Wt < At.length; Wt++) {
      const n = At[Wt];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    At = null, Wt = 0;
  }
}
const wn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function bi(e) {
  try {
    for (dt = 0; dt < ze.length; dt++) {
      const t = ze[dt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), En(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; dt < ze.length; dt++) {
      const t = ze[dt];
      t && (t.flags &= -2);
    }
    dt = -1, ze.length = 0, mi(), Wn = null, (ze.length || Qt.length) && bi();
  }
}
let Oe = null, yi = null;
function Jn(e) {
  const t = Oe;
  return Oe = e, yi = e && e.type.__scopeId || null, t;
}
function pe(e, t = Oe, n) {
  if (!t || e._n)
    return e;
  const l = (...s) => {
    l._d && Zn(-1);
    const i = Jn(t);
    let r;
    try {
      r = e(...s);
    } finally {
      Jn(i), l._d && Zn(1);
    }
    return r;
  };
  return l._n = !0, l._c = !0, l._d = !0, l;
}
function nt(e, t) {
  if (Oe === null)
    return e;
  const n = pl(Oe), l = e.dirs || (e.dirs = []);
  for (let s = 0; s < t.length; s++) {
    let [i, r, o, a = ue] = t[s];
    i && (ne(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && kt(r), l.push({
      dir: i,
      instance: n,
      value: r,
      oldValue: void 0,
      arg: o,
      modifiers: a
    }));
  }
  return e;
}
function Ft(e, t, n, l) {
  const s = e.dirs, i = t && t.dirs;
  for (let r = 0; r < s.length; r++) {
    const o = s[r];
    i && (o.oldValue = i[r].value);
    let a = o.dir[l];
    a && (wt(), gt(a, n, 8, [
      e.el,
      o,
      e,
      t
    ]), St());
  }
}
const qr = Symbol("_vte"), Wr = (e) => e.__isTeleport, Jr = Symbol("_leaveCb");
function ns(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, ns(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function al() {
  const e = rs();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function _i(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Gn = /* @__PURE__ */ new WeakMap();
function mn(e, t, n, l, s = !1) {
  if (W(e)) {
    e.forEach(
      (P, E) => mn(
        P,
        t && (W(t) ? t[E] : t),
        n,
        l,
        s
      )
    );
    return;
  }
  if (en(l) && !s) {
    l.shapeFlag & 512 && l.type.__asyncResolved && l.component.subTree.component && mn(e, t, n, l.component.subTree);
    return;
  }
  const i = l.shapeFlag & 4 ? pl(l.component) : l.el, r = s ? null : i, { i: o, r: a } = e, f = t && t.r, u = o.refs === ue ? o.refs = {} : o.refs, p = o.setupState, k = ce(p), y = p === ue ? Bs : (P) => fe(k, P);
  if (f != null && f !== a) {
    if (vs(t), Ce(f))
      u[f] = null, y(f) && (p[f] = null);
    else if (Fe(f)) {
      f.value = null;
      const P = t;
      P.k && (u[P.k] = null);
    }
  }
  if (ne(a))
    En(a, o, 12, [r, u]);
  else {
    const P = Ce(a), E = Fe(a);
    if (P || E) {
      const D = () => {
        if (e.f) {
          const F = P ? y(a) ? p[a] : u[a] : a.value;
          if (s)
            W(F) && zl(F, i);
          else if (W(F))
            F.includes(i) || F.push(i);
          else if (P)
            u[a] = [i], y(a) && (p[a] = u[a]);
          else {
            const Y = [i];
            a.value = Y, e.k && (u[e.k] = Y);
          }
        } else P ? (u[a] = r, y(a) && (p[a] = r)) : E && (a.value = r, e.k && (u[e.k] = r));
      };
      if (r) {
        const F = () => {
          D(), Gn.delete(e);
        };
        F.id = -1, Gn.set(e, F), Xe(F, n);
      } else
        vs(e), D();
    }
  }
}
function vs(e) {
  const t = Gn.get(e);
  t && (t.flags |= 8, Gn.delete(e));
}
sl().requestIdleCallback;
sl().cancelIdleCallback;
const en = (e) => !!e.type.__asyncLoader, ki = (e) => e.type.__isKeepAlive;
function Gr(e, t) {
  xi(e, "a", t);
}
function Yr(e, t) {
  xi(e, "da", t);
}
function xi(e, t, n = Re) {
  const l = e.__wdc || (e.__wdc = () => {
    let s = n;
    for (; s; ) {
      if (s.isDeactivated)
        return;
      s = s.parent;
    }
    return e();
  });
  if (ul(t, l, n), n) {
    let s = n.parent;
    for (; s && s.parent; )
      ki(s.parent.vnode) && Xr(l, t, n, s), s = s.parent;
  }
}
function Xr(e, t, n, l) {
  const s = ul(
    t,
    e,
    l,
    !0
    /* prepend */
  );
  an(() => {
    zl(l[t], s);
  }, n);
}
function ul(e, t, n = Re, l = !1) {
  if (n) {
    const s = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...r) => {
      wt();
      const o = On(n), a = gt(t, n, e, r);
      return o(), St(), a;
    });
    return l ? s.unshift(i) : s.push(i), i;
  }
}
const Tt = (e) => (t, n = Re) => {
  (!$n || e === "sp") && ul(e, (...l) => t(...l), n);
}, Zr = Tt("bm"), cl = Tt("m"), Qr = Tt(
  "bu"
), wi = Tt("u"), eo = Tt(
  "bum"
), an = Tt("um"), to = Tt(
  "sp"
), no = Tt("rtg"), lo = Tt("rtc");
function so(e, t = Re) {
  ul("ec", e, t);
}
const io = "components", Si = Symbol.for("v-ndc");
function ro(e) {
  return Ce(e) ? oo(io, e, !1) || e : e || Si;
}
function oo(e, t, n = !0, l = !1) {
  const s = Oe || Re;
  if (s) {
    const i = s.type;
    {
      const o = Yo(
        i,
        !1
      );
      if (o && (o === t || o === Qe(t) || o === ll(Qe(t))))
        return i;
    }
    const r = (
      // local registration
      // check instance[type] first which is resolved for options API
      gs(s[e] || i[e], t) || // global registration
      gs(s.appContext[e], t)
    );
    return !r && l ? i : r;
  }
}
function gs(e, t) {
  return e && (e[t] || e[Qe(t)] || e[ll(Qe(t))]);
}
function be(e, t, n, l) {
  let s;
  const i = n, r = W(e);
  if (r || Ce(e)) {
    const o = r && Zt(e);
    let a = !1, f = !1;
    o && (a = !lt(e), f = It(e), e = rl(e)), s = new Array(e.length);
    for (let u = 0, p = e.length; u < p; u++)
      s[u] = t(
        a ? f ? zn(Ae(e[u])) : Ae(e[u]) : e[u],
        u,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    s = new Array(e);
    for (let o = 0; o < e; o++)
      s[o] = t(o + 1, o, void 0, i);
  } else if (ve(e))
    if (e[Symbol.iterator])
      s = Array.from(
        e,
        (o, a) => t(o, a, void 0, i)
      );
    else {
      const o = Object.keys(e);
      s = new Array(o.length);
      for (let a = 0, f = o.length; a < f; a++) {
        const u = o[a];
        s[a] = t(e[u], u, a, i);
      }
    }
  else
    s = [];
  return s;
}
function _e(e, t, n = {}, l, s) {
  if (Oe.ce || Oe.parent && en(Oe.parent) && Oe.parent.ce) {
    const f = Object.keys(n).length > 0;
    return t !== "default" && (n.name = t), v(), Se(
      Q,
      null,
      [X("slot", n, l && l())],
      f ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), v();
  const r = i && Ci(i(n)), o = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  r && r.key, a = Se(
    Q,
    {
      key: (o && !ut(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!r && l ? "_fb" : "")
    },
    r || (l ? l() : []),
    r && e._ === 1 ? 64 : -2
  );
  return a.scopeId && (a.slotScopeIds = [a.scopeId + "-s"]), i && i._c && (i._d = !0), a;
}
function Ci(e) {
  return e.some((t) => Cn(t) ? !(t.type === Ct || t.type === Q && !Ci(t.children)) : !0) ? e : null;
}
const Rl = (e) => e ? zi(e) ? pl(e) : Rl(e.parent) : null, bn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Ue(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Rl(e.parent),
    $root: (e) => Rl(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Ti(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ts(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = An.bind(e.proxy)),
    $watch: (e) => Po.bind(e)
  })
), xl = (e, t) => e !== ue && !e.__isScriptSetup && fe(e, t), ao = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: l, data: s, props: i, accessCache: r, type: o, appContext: a } = e;
    let f;
    if (t[0] !== "$") {
      const y = r[t];
      if (y !== void 0)
        switch (y) {
          case 1:
            return l[t];
          case 2:
            return s[t];
          case 4:
            return n[t];
          case 3:
            return i[t];
        }
      else {
        if (xl(l, t))
          return r[t] = 1, l[t];
        if (s !== ue && fe(s, t))
          return r[t] = 2, s[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (f = e.propsOptions[0]) && fe(f, t)
        )
          return r[t] = 3, i[t];
        if (n !== ue && fe(n, t))
          return r[t] = 4, n[t];
        Dl && (r[t] = 0);
      }
    }
    const u = bn[t];
    let p, k;
    if (u)
      return t === "$attrs" && Ve(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (p = o.__cssModules) && (p = p[t])
    )
      return p;
    if (n !== ue && fe(n, t))
      return r[t] = 4, n[t];
    if (
      // global properties
      k = a.config.globalProperties, fe(k, t)
    )
      return k[t];
  },
  set({ _: e }, t, n) {
    const { data: l, setupState: s, ctx: i } = e;
    return xl(s, t) ? (s[t] = n, !0) : l !== ue && fe(l, t) ? (l[t] = n, !0) : fe(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: l, appContext: s, propsOptions: i, type: r }
  }, o) {
    let a, f;
    return !!(n[o] || e !== ue && o[0] !== "$" && fe(e, o) || xl(t, o) || (a = i[0]) && fe(a, o) || fe(l, o) || fe(bn, o) || fe(s.config.globalProperties, o) || (f = r.__cssModules) && f[o]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : fe(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Yn(e) {
  return W(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function ct(e, t) {
  return !e || !t ? e || t : W(e) && W(t) ? e.concat(t) : Ue({}, Yn(e), Yn(t));
}
let Dl = !0;
function uo(e) {
  const t = Ti(e), n = e.proxy, l = e.ctx;
  Dl = !1, t.beforeCreate && ms(t.beforeCreate, e, "bc");
  const {
    // state
    data: s,
    computed: i,
    methods: r,
    watch: o,
    provide: a,
    inject: f,
    // lifecycle
    created: u,
    beforeMount: p,
    mounted: k,
    beforeUpdate: y,
    updated: P,
    activated: E,
    deactivated: D,
    beforeDestroy: F,
    beforeUnmount: Y,
    destroyed: H,
    unmounted: K,
    render: ie,
    renderTracked: xe,
    renderTriggered: he,
    errorCaptured: ee,
    serverPrefetch: Ee,
    // public API
    expose: oe,
    inheritAttrs: qe,
    // assets
    components: Le,
    directives: Ne,
    filters: je
  } = t;
  if (f && co(f, l, null), r)
    for (const j in r) {
      const S = r[j];
      ne(S) && (l[j] = S.bind(n));
    }
  if (s) {
    const j = s.call(n, n);
    ve(j) && (e.data = Zl(j));
  }
  if (Dl = !0, i)
    for (const j in i) {
      const S = i[j], U = ne(S) ? S.bind(n, n) : ne(S.get) ? S.get.bind(n, n) : vt, B = !ne(S) && ne(S.set) ? S.set.bind(n) : vt, we = te({
        get: U,
        set: B
      });
      Object.defineProperty(l, j, {
        enumerable: !0,
        configurable: !0,
        get: () => we.value,
        set: (Pe) => we.value = Pe
      });
    }
  if (o)
    for (const j in o)
      $i(o[j], l, n, j);
  if (a) {
    const j = ne(a) ? a.call(n) : a;
    Reflect.ownKeys(j).forEach((S) => {
      mo(S, j[S]);
    });
  }
  u && ms(u, e, "c");
  function R(j, S) {
    W(S) ? S.forEach((U) => j(U.bind(n))) : S && j(S.bind(n));
  }
  if (R(Zr, p), R(cl, k), R(Qr, y), R(wi, P), R(Gr, E), R(Yr, D), R(so, ee), R(lo, xe), R(no, he), R(eo, Y), R(an, K), R(to, Ee), W(oe))
    if (oe.length) {
      const j = e.exposed || (e.exposed = {});
      oe.forEach((S) => {
        Object.defineProperty(j, S, {
          get: () => n[S],
          set: (U) => n[S] = U,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  ie && e.render === vt && (e.render = ie), qe != null && (e.inheritAttrs = qe), Le && (e.components = Le), Ne && (e.directives = Ne), Ee && _i(e);
}
function co(e, t, n = vt) {
  W(e) && (e = Fl(e));
  for (const l in e) {
    const s = e[l];
    let i;
    ve(s) ? "default" in s ? i = Ln(
      s.from || l,
      s.default,
      !0
    ) : i = Ln(s.from || l) : i = Ln(s), Fe(i) ? Object.defineProperty(t, l, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (r) => i.value = r
    }) : t[l] = i;
  }
}
function ms(e, t, n) {
  gt(
    W(e) ? e.map((l) => l.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function $i(e, t, n, l) {
  let s = l.includes(".") ? Li(n, l) : () => n[l];
  if (Ce(e)) {
    const i = t[e];
    ne(i) && ke(s, i);
  } else if (ne(e))
    ke(s, e.bind(n));
  else if (ve(e))
    if (W(e))
      e.forEach((i) => $i(i, t, n, l));
    else {
      const i = ne(e.handler) ? e.handler.bind(n) : t[e.handler];
      ne(i) && ke(s, i, e);
    }
}
function Ti(e) {
  const t = e.type, { mixins: n, extends: l } = t, {
    mixins: s,
    optionsCache: i,
    config: { optionMergeStrategies: r }
  } = e.appContext, o = i.get(t);
  let a;
  return o ? a = o : !s.length && !n && !l ? a = t : (a = {}, s.length && s.forEach(
    (f) => Xn(a, f, r, !0)
  ), Xn(a, t, r)), ve(t) && i.set(t, a), a;
}
function Xn(e, t, n, l = !1) {
  const { mixins: s, extends: i } = t;
  i && Xn(e, i, n, !0), s && s.forEach(
    (r) => Xn(e, r, n, !0)
  );
  for (const r in t)
    if (!(l && r === "expose")) {
      const o = fo[r] || n && n[r];
      e[r] = o ? o(e[r], t[r]) : t[r];
    }
  return e;
}
const fo = {
  data: bs,
  props: ys,
  emits: ys,
  // objects
  methods: hn,
  computed: hn,
  // lifecycle
  beforeCreate: He,
  created: He,
  beforeMount: He,
  mounted: He,
  beforeUpdate: He,
  updated: He,
  beforeDestroy: He,
  beforeUnmount: He,
  destroyed: He,
  unmounted: He,
  activated: He,
  deactivated: He,
  errorCaptured: He,
  serverPrefetch: He,
  // assets
  components: hn,
  directives: hn,
  // watch
  watch: po,
  // provide / inject
  provide: bs,
  inject: ho
};
function bs(e, t) {
  return t ? e ? function() {
    return Ue(
      ne(e) ? e.call(this, this) : e,
      ne(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function ho(e, t) {
  return hn(Fl(e), Fl(t));
}
function Fl(e) {
  if (W(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function He(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function hn(e, t) {
  return e ? Ue(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ys(e, t) {
  return e ? W(e) && W(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Ue(
    /* @__PURE__ */ Object.create(null),
    Yn(e),
    Yn(t ?? {})
  ) : t;
}
function po(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Ue(/* @__PURE__ */ Object.create(null), e);
  for (const l in t)
    n[l] = He(e[l], t[l]);
  return n;
}
function Mi() {
  return {
    app: null,
    config: {
      isNativeTag: Bs,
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
let vo = 0;
function go(e, t) {
  return function(l, s = null) {
    ne(l) || (l = Ue({}, l)), s != null && !ve(s) && (s = null);
    const i = Mi(), r = /* @__PURE__ */ new WeakSet(), o = [];
    let a = !1;
    const f = i.app = {
      _uid: vo++,
      _component: l,
      _props: s,
      _container: null,
      _context: i,
      _instance: null,
      version: Zo,
      get config() {
        return i.config;
      },
      set config(u) {
      },
      use(u, ...p) {
        return r.has(u) || (u && ne(u.install) ? (r.add(u), u.install(f, ...p)) : ne(u) && (r.add(u), u(f, ...p))), f;
      },
      mixin(u) {
        return i.mixins.includes(u) || i.mixins.push(u), f;
      },
      component(u, p) {
        return p ? (i.components[u] = p, f) : i.components[u];
      },
      directive(u, p) {
        return p ? (i.directives[u] = p, f) : i.directives[u];
      },
      mount(u, p, k) {
        if (!a) {
          const y = f._ceVNode || X(l, s);
          return y.appContext = i, k === !0 ? k = "svg" : k === !1 && (k = void 0), e(y, u, k), a = !0, f._container = u, u.__vue_app__ = f, pl(y.component);
        }
      },
      onUnmount(u) {
        o.push(u);
      },
      unmount() {
        a && (gt(
          o,
          f._instance,
          16
        ), e(null, f._container), delete f._container.__vue_app__);
      },
      provide(u, p) {
        return i.provides[u] = p, f;
      },
      runWithContext(u) {
        const p = tn;
        tn = f;
        try {
          return u();
        } finally {
          tn = p;
        }
      }
    };
    return f;
  };
}
let tn = null;
function mo(e, t) {
  if (Re) {
    let n = Re.provides;
    const l = Re.parent && Re.parent.provides;
    l === n && (n = Re.provides = Object.create(l)), n[e] = t;
  }
}
function Ln(e, t, n = !1) {
  const l = rs();
  if (l || tn) {
    let s = tn ? tn._context.provides : l ? l.parent == null || l.ce ? l.vnode.appContext && l.vnode.appContext.provides : l.parent.provides : void 0;
    if (s && e in s)
      return s[e];
    if (arguments.length > 1)
      return n && ne(t) ? t.call(l && l.proxy) : t;
  }
}
const Ei = {}, Ai = () => Object.create(Ei), Oi = (e) => Object.getPrototypeOf(e) === Ei;
function bo(e, t, n, l = !1) {
  const s = {}, i = Ai();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Pi(e, t, s, i);
  for (const r in e.propsOptions[0])
    r in s || (s[r] = void 0);
  n ? e.props = l ? s : Ir(s) : e.type.props ? e.props = s : e.props = i, e.attrs = i;
}
function yo(e, t, n, l) {
  const {
    props: s,
    attrs: i,
    vnode: { patchFlag: r }
  } = e, o = ce(s), [a] = e.propsOptions;
  let f = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (l || r > 0) && !(r & 16)
  ) {
    if (r & 8) {
      const u = e.vnode.dynamicProps;
      for (let p = 0; p < u.length; p++) {
        let k = u[p];
        if (dl(e.emitsOptions, k))
          continue;
        const y = t[k];
        if (a)
          if (fe(i, k))
            y !== i[k] && (i[k] = y, f = !0);
          else {
            const P = Qe(k);
            s[P] = Ul(
              a,
              o,
              P,
              y,
              e,
              !1
            );
          }
        else
          y !== i[k] && (i[k] = y, f = !0);
      }
    }
  } else {
    Pi(e, t, s, i) && (f = !0);
    let u;
    for (const p in o)
      (!t || // for camelCase
      !fe(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = $t(p)) === p || !fe(t, u))) && (a ? n && // for camelCase
      (n[p] !== void 0 || // for kebab-case
      n[u] !== void 0) && (s[p] = Ul(
        a,
        o,
        p,
        void 0,
        e,
        !0
      )) : delete s[p]);
    if (i !== o)
      for (const p in i)
        (!t || !fe(t, p)) && (delete i[p], f = !0);
  }
  f && _t(e.attrs, "set", "");
}
function Pi(e, t, n, l) {
  const [s, i] = e.propsOptions;
  let r = !1, o;
  if (t)
    for (let a in t) {
      if (pn(a))
        continue;
      const f = t[a];
      let u;
      s && fe(s, u = Qe(a)) ? !i || !i.includes(u) ? n[u] = f : (o || (o = {}))[u] = f : dl(e.emitsOptions, a) || (!(a in l) || f !== l[a]) && (l[a] = f, r = !0);
    }
  if (i) {
    const a = ce(n), f = o || ue;
    for (let u = 0; u < i.length; u++) {
      const p = i[u];
      n[p] = Ul(
        s,
        a,
        p,
        f[p],
        e,
        !fe(f, p)
      );
    }
  }
  return r;
}
function Ul(e, t, n, l, s, i) {
  const r = e[n];
  if (r != null) {
    const o = fe(r, "default");
    if (o && l === void 0) {
      const a = r.default;
      if (r.type !== Function && !r.skipFactory && ne(a)) {
        const { propsDefaults: f } = s;
        if (n in f)
          l = f[n];
        else {
          const u = On(s);
          l = f[n] = a.call(
            null,
            t
          ), u();
        }
      } else
        l = a;
      s.ce && s.ce._setProp(n, l);
    }
    r[
      0
      /* shouldCast */
    ] && (i && !o ? l = !1 : r[
      1
      /* shouldCastTrue */
    ] && (l === "" || l === $t(n)) && (l = !0));
  }
  return l;
}
const _o = /* @__PURE__ */ new WeakMap();
function Ii(e, t, n = !1) {
  const l = n ? _o : t.propsCache, s = l.get(e);
  if (s)
    return s;
  const i = e.props, r = {}, o = [];
  let a = !1;
  if (!ne(e)) {
    const u = (p) => {
      a = !0;
      const [k, y] = Ii(p, t, !0);
      Ue(r, k), y && o.push(...y);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!i && !a)
    return ve(e) && l.set(e, Gt), Gt;
  if (W(i))
    for (let u = 0; u < i.length; u++) {
      const p = Qe(i[u]);
      _s(p) && (r[p] = ue);
    }
  else if (i)
    for (const u in i) {
      const p = Qe(u);
      if (_s(p)) {
        const k = i[u], y = r[p] = W(k) || ne(k) ? { type: k } : Ue({}, k), P = y.type;
        let E = !1, D = !0;
        if (W(P))
          for (let F = 0; F < P.length; ++F) {
            const Y = P[F], H = ne(Y) && Y.name;
            if (H === "Boolean") {
              E = !0;
              break;
            } else H === "String" && (D = !1);
          }
        else
          E = ne(P) && P.name === "Boolean";
        y[
          0
          /* shouldCast */
        ] = E, y[
          1
          /* shouldCastTrue */
        ] = D, (E || fe(y, "default")) && o.push(p);
      }
    }
  const f = [r, o];
  return ve(e) && l.set(e, f), f;
}
function _s(e) {
  return e[0] !== "$" && !pn(e);
}
const ls = (e) => e === "_" || e === "_ctx" || e === "$stable", ss = (e) => W(e) ? e.map(pt) : [pt(e)], ko = (e, t, n) => {
  if (t._n)
    return t;
  const l = pe((...s) => ss(t(...s)), n);
  return l._c = !1, l;
}, Vi = (e, t, n) => {
  const l = e._ctx;
  for (const s in e) {
    if (ls(s)) continue;
    const i = e[s];
    if (ne(i))
      t[s] = ko(s, i, l);
    else if (i != null) {
      const r = ss(i);
      t[s] = () => r;
    }
  }
}, Ri = (e, t) => {
  const n = ss(t);
  e.slots.default = () => n;
}, Di = (e, t, n) => {
  for (const l in t)
    (n || !ls(l)) && (e[l] = t[l]);
}, xo = (e, t, n) => {
  const l = e.slots = Ai();
  if (e.vnode.shapeFlag & 32) {
    const s = t._;
    s ? (Di(l, t, n), n && Js(l, "_", s, !0)) : Vi(t, l);
  } else t && Ri(e, t);
}, wo = (e, t, n) => {
  const { vnode: l, slots: s } = e;
  let i = !0, r = ue;
  if (l.shapeFlag & 32) {
    const o = t._;
    o ? n && o === 1 ? i = !1 : Di(s, t, n) : (i = !t.$stable, Vi(t, s)), r = t;
  } else t && (Ri(e, t), r = { default: 1 });
  if (i)
    for (const o in s)
      !ls(o) && r[o] == null && delete s[o];
}, Xe = Lo;
function So(e) {
  return Co(e);
}
function Co(e, t) {
  const n = sl();
  n.__VUE__ = !0;
  const {
    insert: l,
    remove: s,
    patchProp: i,
    createElement: r,
    createText: o,
    createComment: a,
    setText: f,
    setElementText: u,
    parentNode: p,
    nextSibling: k,
    setScopeId: y = vt,
    insertStaticContent: P
  } = e, E = (c, d, g, T = null, w = null, C = null, V = void 0, A = null, O = !!d.dynamicChildren) => {
    if (c === d)
      return;
    c && !cn(c, d) && (T = se(c), Pe(c, w, C, !0), c = null), d.patchFlag === -2 && (O = !1, d.dynamicChildren = null);
    const { type: $, ref: q, shapeFlag: I } = d;
    switch ($) {
      case hl:
        D(c, d, g, T);
        break;
      case Ct:
        F(c, d, g, T);
        break;
      case Sl:
        c == null && Y(d, g, T, V);
        break;
      case Q:
        Le(
          c,
          d,
          g,
          T,
          w,
          C,
          V,
          A,
          O
        );
        break;
      default:
        I & 1 ? ie(
          c,
          d,
          g,
          T,
          w,
          C,
          V,
          A,
          O
        ) : I & 6 ? Ne(
          c,
          d,
          g,
          T,
          w,
          C,
          V,
          A,
          O
        ) : (I & 64 || I & 128) && $.process(
          c,
          d,
          g,
          T,
          w,
          C,
          V,
          A,
          O,
          Ie
        );
    }
    q != null && w ? mn(q, c && c.ref, C, d || c, !d) : q == null && c && c.ref != null && mn(c.ref, null, C, c, !0);
  }, D = (c, d, g, T) => {
    if (c == null)
      l(
        d.el = o(d.children),
        g,
        T
      );
    else {
      const w = d.el = c.el;
      d.children !== c.children && f(w, d.children);
    }
  }, F = (c, d, g, T) => {
    c == null ? l(
      d.el = a(d.children || ""),
      g,
      T
    ) : d.el = c.el;
  }, Y = (c, d, g, T) => {
    [c.el, c.anchor] = P(
      c.children,
      d,
      g,
      T,
      c.el,
      c.anchor
    );
  }, H = ({ el: c, anchor: d }, g, T) => {
    let w;
    for (; c && c !== d; )
      w = k(c), l(c, g, T), c = w;
    l(d, g, T);
  }, K = ({ el: c, anchor: d }) => {
    let g;
    for (; c && c !== d; )
      g = k(c), s(c), c = g;
    s(d);
  }, ie = (c, d, g, T, w, C, V, A, O) => {
    d.type === "svg" ? V = "svg" : d.type === "math" && (V = "mathml"), c == null ? xe(
      d,
      g,
      T,
      w,
      C,
      V,
      A,
      O
    ) : Ee(
      c,
      d,
      w,
      C,
      V,
      A,
      O
    );
  }, xe = (c, d, g, T, w, C, V, A) => {
    let O, $;
    const { props: q, shapeFlag: I, transition: z, dirs: G } = c;
    if (O = c.el = r(
      c.type,
      C,
      q && q.is,
      q
    ), I & 8 ? u(O, c.children) : I & 16 && ee(
      c.children,
      O,
      null,
      T,
      w,
      wl(c, C),
      V,
      A
    ), G && Ft(c, null, T, "created"), he(O, c, c.scopeId, V, T), q) {
      for (const de in q)
        de !== "value" && !pn(de) && i(O, de, null, q[de], C, T);
      "value" in q && i(O, "value", null, q.value, C), ($ = q.onVnodeBeforeMount) && ft($, T, c);
    }
    G && Ft(c, null, T, "beforeMount");
    const re = $o(w, z);
    re && z.beforeEnter(O), l(O, d, g), (($ = q && q.onVnodeMounted) || re || G) && Xe(() => {
      $ && ft($, T, c), re && z.enter(O), G && Ft(c, null, T, "mounted");
    }, w);
  }, he = (c, d, g, T, w) => {
    if (g && y(c, g), T)
      for (let C = 0; C < T.length; C++)
        y(c, T[C]);
    if (w) {
      let C = w.subTree;
      if (d === C || Ki(C.type) && (C.ssContent === d || C.ssFallback === d)) {
        const V = w.vnode;
        he(
          c,
          V,
          V.scopeId,
          V.slotScopeIds,
          w.parent
        );
      }
    }
  }, ee = (c, d, g, T, w, C, V, A, O = 0) => {
    for (let $ = O; $ < c.length; $++) {
      const q = c[$] = A ? Ot(c[$]) : pt(c[$]);
      E(
        null,
        q,
        d,
        g,
        T,
        w,
        C,
        V,
        A
      );
    }
  }, Ee = (c, d, g, T, w, C, V) => {
    const A = d.el = c.el;
    let { patchFlag: O, dynamicChildren: $, dirs: q } = d;
    O |= c.patchFlag & 16;
    const I = c.props || ue, z = d.props || ue;
    let G;
    if (g && Ut(g, !1), (G = z.onVnodeBeforeUpdate) && ft(G, g, d, c), q && Ft(d, c, g, "beforeUpdate"), g && Ut(g, !0), (I.innerHTML && z.innerHTML == null || I.textContent && z.textContent == null) && u(A, ""), $ ? oe(
      c.dynamicChildren,
      $,
      A,
      g,
      T,
      wl(d, w),
      C
    ) : V || S(
      c,
      d,
      A,
      null,
      g,
      T,
      wl(d, w),
      C,
      !1
    ), O > 0) {
      if (O & 16)
        qe(A, I, z, g, w);
      else if (O & 2 && I.class !== z.class && i(A, "class", null, z.class, w), O & 4 && i(A, "style", I.style, z.style, w), O & 8) {
        const re = d.dynamicProps;
        for (let de = 0; de < re.length; de++) {
          const ae = re[de], Te = I[ae], ye = z[ae];
          (ye !== Te || ae === "value") && i(A, ae, Te, ye, w, g);
        }
      }
      O & 1 && c.children !== d.children && u(A, d.children);
    } else !V && $ == null && qe(A, I, z, g, w);
    ((G = z.onVnodeUpdated) || q) && Xe(() => {
      G && ft(G, g, d, c), q && Ft(d, c, g, "updated");
    }, T);
  }, oe = (c, d, g, T, w, C, V) => {
    for (let A = 0; A < d.length; A++) {
      const O = c[A], $ = d[A], q = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        O.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (O.type === Q || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !cn(O, $) || // - In the case of a component, it could contain anything.
        O.shapeFlag & 198) ? p(O.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          g
        )
      );
      E(
        O,
        $,
        q,
        null,
        T,
        w,
        C,
        V,
        !0
      );
    }
  }, qe = (c, d, g, T, w) => {
    if (d !== g) {
      if (d !== ue)
        for (const C in d)
          !pn(C) && !(C in g) && i(
            c,
            C,
            d[C],
            null,
            w,
            T
          );
      for (const C in g) {
        if (pn(C)) continue;
        const V = g[C], A = d[C];
        V !== A && C !== "value" && i(c, C, A, V, w, T);
      }
      "value" in g && i(c, "value", d.value, g.value, w);
    }
  }, Le = (c, d, g, T, w, C, V, A, O) => {
    const $ = d.el = c ? c.el : o(""), q = d.anchor = c ? c.anchor : o("");
    let { patchFlag: I, dynamicChildren: z, slotScopeIds: G } = d;
    G && (A = A ? A.concat(G) : G), c == null ? (l($, g, T), l(q, g, T), ee(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      d.children || [],
      g,
      q,
      w,
      C,
      V,
      A,
      O
    )) : I > 0 && I & 64 && z && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren ? (oe(
      c.dynamicChildren,
      z,
      g,
      w,
      C,
      V,
      A
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (d.key != null || w && d === w.subTree) && Fi(
      c,
      d,
      !0
      /* shallow */
    )) : S(
      c,
      d,
      g,
      q,
      w,
      C,
      V,
      A,
      O
    );
  }, Ne = (c, d, g, T, w, C, V, A, O) => {
    d.slotScopeIds = A, c == null ? d.shapeFlag & 512 ? w.ctx.activate(
      d,
      g,
      T,
      V,
      O
    ) : je(
      d,
      g,
      T,
      w,
      C,
      V,
      O
    ) : M(c, d, O);
  }, je = (c, d, g, T, w, C, V) => {
    const A = c.component = zo(
      c,
      T,
      w
    );
    if (ki(c) && (A.ctx.renderer = Ie), qo(A, !1, V), A.asyncDep) {
      if (w && w.registerDep(A, R, V), !c.el) {
        const O = A.subTree = X(Ct);
        F(null, O, d, g), c.placeholder = O.el;
      }
    } else
      R(
        A,
        c,
        d,
        g,
        w,
        C,
        V
      );
  }, M = (c, d, g) => {
    const T = d.component = c.component;
    if (Fo(c, d, g))
      if (T.asyncDep && !T.asyncResolved) {
        j(T, d, g);
        return;
      } else
        T.next = d, T.update();
    else
      d.el = c.el, T.vnode = d;
  }, R = (c, d, g, T, w, C, V) => {
    const A = () => {
      if (c.isMounted) {
        let { next: I, bu: z, u: G, parent: re, vnode: de } = c;
        {
          const Me = Ui(c);
          if (Me) {
            I && (I.el = de.el, j(c, I, V)), Me.asyncDep.then(() => {
              c.isUnmounted || A();
            });
            return;
          }
        }
        let ae = I, Te;
        Ut(c, !1), I ? (I.el = de.el, j(c, I, V)) : I = de, z && Un(z), (Te = I.props && I.props.onVnodeBeforeUpdate) && ft(Te, re, I, de), Ut(c, !0);
        const ye = xs(c), Ke = c.subTree;
        c.subTree = ye, E(
          Ke,
          ye,
          // parent may have changed if it's in a teleport
          p(Ke.el),
          // anchor may have changed if it's in a fragment
          se(Ke),
          c,
          w,
          C
        ), I.el = ye.el, ae === null && Uo(c, ye.el), G && Xe(G, w), (Te = I.props && I.props.onVnodeUpdated) && Xe(
          () => ft(Te, re, I, de),
          w
        );
      } else {
        let I;
        const { el: z, props: G } = d, { bm: re, m: de, parent: ae, root: Te, type: ye } = c, Ke = en(d);
        Ut(c, !1), re && Un(re), !Ke && (I = G && G.onVnodeBeforeMount) && ft(I, ae, d), Ut(c, !0);
        {
          Te.ce && // @ts-expect-error _def is private
          Te.ce._def.shadowRoot !== !1 && Te.ce._injectChildStyle(ye);
          const Me = c.subTree = xs(c);
          E(
            null,
            Me,
            g,
            T,
            c,
            w,
            C
          ), d.el = Me.el;
        }
        if (de && Xe(de, w), !Ke && (I = G && G.onVnodeMounted)) {
          const Me = d;
          Xe(
            () => ft(I, ae, Me),
            w
          );
        }
        (d.shapeFlag & 256 || ae && en(ae.vnode) && ae.vnode.shapeFlag & 256) && c.a && Xe(c.a, w), c.isMounted = !0, d = g = T = null;
      }
    };
    c.scope.on();
    const O = c.effect = new Zs(A);
    c.scope.off();
    const $ = c.update = O.run.bind(O), q = c.job = O.runIfDirty.bind(O);
    q.i = c, q.id = c.uid, O.scheduler = () => ts(q), Ut(c, !0), $();
  }, j = (c, d, g) => {
    d.component = c;
    const T = c.vnode.props;
    c.vnode = d, c.next = null, yo(c, d.props, T, g), wo(c, d.children, g), wt(), ps(c), St();
  }, S = (c, d, g, T, w, C, V, A, O = !1) => {
    const $ = c && c.children, q = c ? c.shapeFlag : 0, I = d.children, { patchFlag: z, shapeFlag: G } = d;
    if (z > 0) {
      if (z & 128) {
        B(
          $,
          I,
          g,
          T,
          w,
          C,
          V,
          A,
          O
        );
        return;
      } else if (z & 256) {
        U(
          $,
          I,
          g,
          T,
          w,
          C,
          V,
          A,
          O
        );
        return;
      }
    }
    G & 8 ? (q & 16 && rt($, w, C), I !== $ && u(g, I)) : q & 16 ? G & 16 ? B(
      $,
      I,
      g,
      T,
      w,
      C,
      V,
      A,
      O
    ) : rt($, w, C, !0) : (q & 8 && u(g, ""), G & 16 && ee(
      I,
      g,
      T,
      w,
      C,
      V,
      A,
      O
    ));
  }, U = (c, d, g, T, w, C, V, A, O) => {
    c = c || Gt, d = d || Gt;
    const $ = c.length, q = d.length, I = Math.min($, q);
    let z;
    for (z = 0; z < I; z++) {
      const G = d[z] = O ? Ot(d[z]) : pt(d[z]);
      E(
        c[z],
        G,
        g,
        null,
        w,
        C,
        V,
        A,
        O
      );
    }
    $ > q ? rt(
      c,
      w,
      C,
      !0,
      !1,
      I
    ) : ee(
      d,
      g,
      T,
      w,
      C,
      V,
      A,
      O,
      I
    );
  }, B = (c, d, g, T, w, C, V, A, O) => {
    let $ = 0;
    const q = d.length;
    let I = c.length - 1, z = q - 1;
    for (; $ <= I && $ <= z; ) {
      const G = c[$], re = d[$] = O ? Ot(d[$]) : pt(d[$]);
      if (cn(G, re))
        E(
          G,
          re,
          g,
          null,
          w,
          C,
          V,
          A,
          O
        );
      else
        break;
      $++;
    }
    for (; $ <= I && $ <= z; ) {
      const G = c[I], re = d[z] = O ? Ot(d[z]) : pt(d[z]);
      if (cn(G, re))
        E(
          G,
          re,
          g,
          null,
          w,
          C,
          V,
          A,
          O
        );
      else
        break;
      I--, z--;
    }
    if ($ > I) {
      if ($ <= z) {
        const G = z + 1, re = G < q ? d[G].el : T;
        for (; $ <= z; )
          E(
            null,
            d[$] = O ? Ot(d[$]) : pt(d[$]),
            g,
            re,
            w,
            C,
            V,
            A,
            O
          ), $++;
      }
    } else if ($ > z)
      for (; $ <= I; )
        Pe(c[$], w, C, !0), $++;
    else {
      const G = $, re = $, de = /* @__PURE__ */ new Map();
      for ($ = re; $ <= z; $++) {
        const $e = d[$] = O ? Ot(d[$]) : pt(d[$]);
        $e.key != null && de.set($e.key, $);
      }
      let ae, Te = 0;
      const ye = z - re + 1;
      let Ke = !1, Me = 0;
      const ot = new Array(ye);
      for ($ = 0; $ < ye; $++) ot[$] = 0;
      for ($ = G; $ <= I; $++) {
        const $e = c[$];
        if (Te >= ye) {
          Pe($e, w, C, !0);
          continue;
        }
        let _;
        if ($e.key != null)
          _ = de.get($e.key);
        else
          for (ae = re; ae <= z; ae++)
            if (ot[ae - re] === 0 && cn($e, d[ae])) {
              _ = ae;
              break;
            }
        _ === void 0 ? Pe($e, w, C, !0) : (ot[_ - re] = $ + 1, _ >= Me ? Me = _ : Ke = !0, E(
          $e,
          d[_],
          g,
          null,
          w,
          C,
          V,
          A,
          O
        ), Te++);
      }
      const Bt = Ke ? To(ot) : Gt;
      for (ae = Bt.length - 1, $ = ye - 1; $ >= 0; $--) {
        const $e = re + $, _ = d[$e], b = d[$e + 1], h = $e + 1 < q ? (
          // #13559, fallback to el placeholder for unresolved async component
          b.el || b.placeholder
        ) : T;
        ot[$] === 0 ? E(
          null,
          _,
          g,
          h,
          w,
          C,
          V,
          A,
          O
        ) : Ke && (ae < 0 || $ !== Bt[ae] ? we(_, g, h, 2) : ae--);
      }
    }
  }, we = (c, d, g, T, w = null) => {
    const { el: C, type: V, transition: A, children: O, shapeFlag: $ } = c;
    if ($ & 6) {
      we(c.component.subTree, d, g, T);
      return;
    }
    if ($ & 128) {
      c.suspense.move(d, g, T);
      return;
    }
    if ($ & 64) {
      V.move(c, d, g, Ie);
      return;
    }
    if (V === Q) {
      l(C, d, g);
      for (let I = 0; I < O.length; I++)
        we(O[I], d, g, T);
      l(c.anchor, d, g);
      return;
    }
    if (V === Sl) {
      H(c, d, g);
      return;
    }
    if (T !== 2 && $ & 1 && A)
      if (T === 0)
        A.beforeEnter(C), l(C, d, g), Xe(() => A.enter(C), w);
      else {
        const { leave: I, delayLeave: z, afterLeave: G } = A, re = () => {
          c.ctx.isUnmounted ? s(C) : l(C, d, g);
        }, de = () => {
          C._isLeaving && C[Jr](
            !0
            /* cancelled */
          ), I(C, () => {
            re(), G && G();
          });
        };
        z ? z(C, re, de) : de();
      }
    else
      l(C, d, g);
  }, Pe = (c, d, g, T = !1, w = !1) => {
    const {
      type: C,
      props: V,
      ref: A,
      children: O,
      dynamicChildren: $,
      shapeFlag: q,
      patchFlag: I,
      dirs: z,
      cacheIndex: G
    } = c;
    if (I === -2 && (w = !1), A != null && (wt(), mn(A, null, g, c, !0), St()), G != null && (d.renderCache[G] = void 0), q & 256) {
      d.ctx.deactivate(c);
      return;
    }
    const re = q & 1 && z, de = !en(c);
    let ae;
    if (de && (ae = V && V.onVnodeBeforeUnmount) && ft(ae, d, c), q & 6)
      Pn(c.component, g, T);
    else {
      if (q & 128) {
        c.suspense.unmount(g, T);
        return;
      }
      re && Ft(c, null, d, "beforeUnmount"), q & 64 ? c.type.remove(
        c,
        d,
        g,
        Ie,
        T
      ) : $ && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !$.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (C !== Q || I > 0 && I & 64) ? rt(
        $,
        d,
        g,
        !1,
        !0
      ) : (C === Q && I & 384 || !w && q & 16) && rt(O, d, g), T && Mt(c);
    }
    (de && (ae = V && V.onVnodeUnmounted) || re) && Xe(() => {
      ae && ft(ae, d, c), re && Ft(c, null, d, "unmounted");
    }, g);
  }, Mt = (c) => {
    const { type: d, el: g, anchor: T, transition: w } = c;
    if (d === Q) {
      Et(g, T);
      return;
    }
    if (d === Sl) {
      K(c);
      return;
    }
    const C = () => {
      s(g), w && !w.persisted && w.afterLeave && w.afterLeave();
    };
    if (c.shapeFlag & 1 && w && !w.persisted) {
      const { leave: V, delayLeave: A } = w, O = () => V(g, C);
      A ? A(c.el, C, O) : O();
    } else
      C();
  }, Et = (c, d) => {
    let g;
    for (; c !== d; )
      g = k(c), s(c), c = g;
    s(d);
  }, Pn = (c, d, g) => {
    const { bum: T, scope: w, job: C, subTree: V, um: A, m: O, a: $ } = c;
    ks(O), ks($), T && Un(T), w.stop(), C && (C.flags |= 8, Pe(V, c, d, g)), A && Xe(A, d), Xe(() => {
      c.isUnmounted = !0;
    }, d);
  }, rt = (c, d, g, T = !1, w = !1, C = 0) => {
    for (let V = C; V < c.length; V++)
      Pe(c[V], d, g, T, w);
  }, se = (c) => {
    if (c.shapeFlag & 6)
      return se(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const d = k(c.anchor || c.el), g = d && d[qr];
    return g ? k(g) : d;
  };
  let Dt = !1;
  const Ht = (c, d, g) => {
    c == null ? d._vnode && Pe(d._vnode, null, null, !0) : E(
      d._vnode || null,
      c,
      d,
      null,
      null,
      null,
      g
    ), d._vnode = c, Dt || (Dt = !0, ps(), mi(), Dt = !1);
  }, Ie = {
    p: E,
    um: Pe,
    m: we,
    r: Mt,
    mt: je,
    mc: ee,
    pc: S,
    pbc: oe,
    n: se,
    o: e
  };
  return {
    render: Ht,
    hydrate: void 0,
    createApp: go(Ht)
  };
}
function wl({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ut({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function $o(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Fi(e, t, n = !1) {
  const l = e.children, s = t.children;
  if (W(l) && W(s))
    for (let i = 0; i < l.length; i++) {
      const r = l[i];
      let o = s[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = s[i] = Ot(s[i]), o.el = r.el), !n && o.patchFlag !== -2 && Fi(r, o)), o.type === hl && // avoid cached text nodes retaining detached dom nodes
      o.patchFlag !== -1 && (o.el = r.el), o.type === Ct && !o.el && (o.el = r.el);
    }
}
function To(e) {
  const t = e.slice(), n = [0];
  let l, s, i, r, o;
  const a = e.length;
  for (l = 0; l < a; l++) {
    const f = e[l];
    if (f !== 0) {
      if (s = n[n.length - 1], e[s] < f) {
        t[l] = s, n.push(l);
        continue;
      }
      for (i = 0, r = n.length - 1; i < r; )
        o = i + r >> 1, e[n[o]] < f ? i = o + 1 : r = o;
      f < e[n[i]] && (i > 0 && (t[l] = n[i - 1]), n[i] = l);
    }
  }
  for (i = n.length, r = n[i - 1]; i-- > 0; )
    n[i] = r, r = t[r];
  return n;
}
function Ui(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Ui(t);
}
function ks(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Mo = Symbol.for("v-scx"), Eo = () => Ln(Mo);
function Ao(e, t) {
  return fl(e, null, t);
}
function Oo(e, t) {
  return fl(
    e,
    null,
    { flush: "sync" }
  );
}
function ke(e, t, n) {
  return fl(e, t, n);
}
function fl(e, t, n = ue) {
  const { immediate: l, deep: s, flush: i, once: r } = n, o = Ue({}, n), a = t && l || !t && i !== "post";
  let f;
  if ($n) {
    if (i === "sync") {
      const y = Eo();
      f = y.__watcherHandles || (y.__watcherHandles = []);
    } else if (!a) {
      const y = () => {
      };
      return y.stop = vt, y.resume = vt, y.pause = vt, y;
    }
  }
  const u = Re;
  o.call = (y, P, E) => gt(y, u, P, E);
  let p = !1;
  i === "post" ? o.scheduler = (y) => {
    Xe(y, u && u.suspense);
  } : i !== "sync" && (p = !0, o.scheduler = (y, P) => {
    P ? y() : ts(y);
  }), o.augmentJob = (y) => {
    t && (y.flags |= 4), p && (y.flags |= 2, u && (y.id = u.uid, y.i = u));
  };
  const k = Kr(e, t, o);
  return $n && (f ? f.push(k) : a && k()), k;
}
function Po(e, t, n) {
  const l = this.proxy, s = Ce(e) ? e.includes(".") ? Li(l, e) : () => l[e] : e.bind(l, l);
  let i;
  ne(t) ? i = t : (i = t.handler, n = t);
  const r = On(this), o = fl(s, i.bind(l), n);
  return r(), o;
}
function Li(e, t) {
  const n = t.split(".");
  return () => {
    let l = e;
    for (let s = 0; s < n.length && l; s++)
      l = l[n[s]];
    return l;
  };
}
function Vt(e, t, n = ue) {
  const l = rs(), s = Qe(t), i = $t(t), r = Ni(e, s), o = Ur((a, f) => {
    let u, p = ue, k;
    return Oo(() => {
      const y = e[s];
      Ge(u, y) && (u = y, f());
    }), {
      get() {
        return a(), n.get ? n.get(u) : u;
      },
      set(y) {
        const P = n.set ? n.set(y) : y;
        if (!Ge(P, u) && !(p !== ue && Ge(y, p)))
          return;
        const E = l.vnode.props;
        E && // check if parent has passed v-model
        (t in E || s in E || i in E) && (`onUpdate:${t}` in E || `onUpdate:${s}` in E || `onUpdate:${i}` in E) || (u = y, f()), l.emit(`update:${t}`, P), Ge(y, P) && Ge(y, p) && !Ge(P, k) && f(), p = y, k = P;
      }
    };
  });
  return o[Symbol.iterator] = () => {
    let a = 0;
    return {
      next() {
        return a < 2 ? { value: a++ ? r || ue : o, done: !1 } : { done: !0 };
      }
    };
  }, o;
}
const Ni = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Qe(t)}Modifiers`] || e[`${$t(t)}Modifiers`];
function Io(e, t, ...n) {
  if (e.isUnmounted) return;
  const l = e.vnode.props || ue;
  let s = n;
  const i = t.startsWith("update:"), r = i && Ni(l, t.slice(7));
  r && (r.trim && (s = n.map((u) => Ce(u) ? u.trim() : u)), r.number && (s = n.map(Bn)));
  let o, a = l[o = ml(t)] || // also try camelCase event handler (#2249)
  l[o = ml(Qe(t))];
  !a && i && (a = l[o = ml($t(t))]), a && gt(
    a,
    e,
    6,
    s
  );
  const f = l[o + "Once"];
  if (f) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, gt(
      f,
      e,
      6,
      s
    );
  }
}
const Vo = /* @__PURE__ */ new WeakMap();
function ji(e, t, n = !1) {
  const l = n ? Vo : t.emitsCache, s = l.get(e);
  if (s !== void 0)
    return s;
  const i = e.emits;
  let r = {}, o = !1;
  if (!ne(e)) {
    const a = (f) => {
      const u = ji(f, t, !0);
      u && (o = !0, Ue(r, u));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !i && !o ? (ve(e) && l.set(e, null), null) : (W(i) ? i.forEach((a) => r[a] = null) : Ue(r, i), ve(e) && l.set(e, r), r);
}
function dl(e, t) {
  return !e || !tl(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), fe(e, t[0].toLowerCase() + t.slice(1)) || fe(e, $t(t)) || fe(e, t));
}
function xs(e) {
  const {
    type: t,
    vnode: n,
    proxy: l,
    withProxy: s,
    propsOptions: [i],
    slots: r,
    attrs: o,
    emit: a,
    render: f,
    renderCache: u,
    props: p,
    data: k,
    setupState: y,
    ctx: P,
    inheritAttrs: E
  } = e, D = Jn(e);
  let F, Y;
  try {
    if (n.shapeFlag & 4) {
      const K = s || l, ie = K;
      F = pt(
        f.call(
          ie,
          K,
          u,
          p,
          y,
          k,
          P
        )
      ), Y = o;
    } else {
      const K = t;
      F = pt(
        K.length > 1 ? K(
          p,
          { attrs: o, slots: r, emit: a }
        ) : K(
          p,
          null
        )
      ), Y = t.props ? o : Ro(o);
    }
  } catch (K) {
    yn.length = 0, ol(K, e, 1), F = X(Ct);
  }
  let H = F;
  if (Y && E !== !1) {
    const K = Object.keys(Y), { shapeFlag: ie } = H;
    K.length && ie & 7 && (i && K.some(Bl) && (Y = Do(
      Y,
      i
    )), H = ln(H, Y, !1, !0));
  }
  return n.dirs && (H = ln(H, null, !1, !0), H.dirs = H.dirs ? H.dirs.concat(n.dirs) : n.dirs), n.transition && ns(H, n.transition), F = H, Jn(D), F;
}
const Ro = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || tl(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Do = (e, t) => {
  const n = {};
  for (const l in e)
    (!Bl(l) || !(l.slice(9) in t)) && (n[l] = e[l]);
  return n;
};
function Fo(e, t, n) {
  const { props: l, children: s, component: i } = e, { props: r, children: o, patchFlag: a } = t, f = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return l ? ws(l, r, f) : !!r;
    if (a & 8) {
      const u = t.dynamicProps;
      for (let p = 0; p < u.length; p++) {
        const k = u[p];
        if (r[k] !== l[k] && !dl(f, k))
          return !0;
      }
    }
  } else
    return (s || o) && (!o || !o.$stable) ? !0 : l === r ? !1 : l ? r ? ws(l, r, f) : !0 : !!r;
  return !1;
}
function ws(e, t, n) {
  const l = Object.keys(t);
  if (l.length !== Object.keys(e).length)
    return !0;
  for (let s = 0; s < l.length; s++) {
    const i = l[s];
    if (t[i] !== e[i] && !dl(n, i))
      return !0;
  }
  return !1;
}
function Uo({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const l = t.subTree;
    if (l.suspense && l.suspense.activeBranch === e && (l.el = e.el), l === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Ki = (e) => e.__isSuspense;
function Lo(e, t) {
  t && t.pendingBranch ? W(e) ? t.effects.push(...e) : t.effects.push(e) : zr(e);
}
const Q = Symbol.for("v-fgt"), hl = Symbol.for("v-txt"), Ct = Symbol.for("v-cmt"), Sl = Symbol.for("v-stc"), yn = [];
let Ze = null;
function v(e = !1) {
  yn.push(Ze = e ? null : []);
}
function No() {
  yn.pop(), Ze = yn[yn.length - 1] || null;
}
let Sn = 1;
function Zn(e, t = !1) {
  Sn += e, e < 0 && Ze && t && (Ze.hasOnce = !0);
}
function Hi(e) {
  return e.dynamicChildren = Sn > 0 ? Ze || Gt : null, No(), Sn > 0 && Ze && Ze.push(e), e;
}
function m(e, t, n, l, s, i) {
  return Hi(
    x(
      e,
      t,
      n,
      l,
      s,
      i,
      !0
    )
  );
}
function Se(e, t, n, l, s) {
  return Hi(
    X(
      e,
      t,
      n,
      l,
      s,
      !0
    )
  );
}
function Cn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function cn(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Bi = ({ key: e }) => e ?? null, Nn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Ce(e) || Fe(e) || ne(e) ? { i: Oe, r: e, k: t, f: !!n } : e : null);
function x(e, t = null, n = null, l = 0, s = null, i = e === Q ? 0 : 1, r = !1, o = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Bi(t),
    ref: t && Nn(t),
    scopeId: yi,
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
    dynamicProps: s,
    dynamicChildren: null,
    appContext: null,
    ctx: Oe
  };
  return o ? (is(a, n), i & 128 && e.normalize(a)) : n && (a.shapeFlag |= Ce(n) ? 8 : 16), Sn > 0 && // avoid a block node from tracking itself
  !r && // has current parent block
  Ze && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && Ze.push(a), a;
}
const X = jo;
function jo(e, t = null, n = null, l = 0, s = null, i = !1) {
  if ((!e || e === Si) && (e = Ct), Cn(e)) {
    const o = ln(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && is(o, n), Sn > 0 && !i && Ze && (o.shapeFlag & 6 ? Ze[Ze.indexOf(e)] = o : Ze.push(o)), o.patchFlag = -2, o;
  }
  if (Xo(e) && (e = e.__vccOpts), t) {
    t = Ko(t);
    let { class: o, style: a } = t;
    o && !Ce(o) && (t.class = Ye(o)), ve(a) && (es(a) && !W(a) && (a = Ue({}, a)), t.style = Xt(a));
  }
  const r = Ce(e) ? 1 : Ki(e) ? 128 : Wr(e) ? 64 : ve(e) ? 4 : ne(e) ? 2 : 0;
  return x(
    e,
    t,
    n,
    l,
    s,
    r,
    i,
    !0
  );
}
function Ko(e) {
  return e ? es(e) || Oi(e) ? Ue({}, e) : e : null;
}
function ln(e, t, n = !1, l = !1) {
  const { props: s, ref: i, patchFlag: r, children: o, transition: a } = e, f = t ? jn(s || {}, t) : s, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: f,
    key: f && Bi(f),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? W(i) ? i.concat(Nn(t)) : [i, Nn(t)] : Nn(t)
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
    patchFlag: t && e.type !== Q ? r === -1 ? 16 : r | 16 : r,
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
  return a && l && ns(
    u,
    a.clone(u)
  ), u;
}
function me(e = " ", t = 0) {
  return X(hl, null, e, t);
}
function L(e = "", t = !1) {
  return t ? (v(), Se(Ct, null, e)) : X(Ct, null, e);
}
function pt(e) {
  return e == null || typeof e == "boolean" ? X(Ct) : W(e) ? X(
    Q,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Cn(e) ? Ot(e) : X(hl, null, String(e));
}
function Ot(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : ln(e);
}
function is(e, t) {
  let n = 0;
  const { shapeFlag: l } = e;
  if (t == null)
    t = null;
  else if (W(t))
    n = 16;
  else if (typeof t == "object")
    if (l & 65) {
      const s = t.default;
      s && (s._c && (s._d = !1), is(e, s()), s._c && (s._d = !0));
      return;
    } else {
      n = 32;
      const s = t._;
      !s && !Oi(t) ? t._ctx = Oe : s === 3 && Oe && (Oe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else ne(t) ? (t = { default: t, _ctx: Oe }, n = 32) : (t = String(t), l & 64 ? (n = 16, t = [me(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function jn(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const l = e[n];
    for (const s in l)
      if (s === "class")
        t.class !== l.class && (t.class = Ye([t.class, l.class]));
      else if (s === "style")
        t.style = Xt([t.style, l.style]);
      else if (tl(s)) {
        const i = t[s], r = l[s];
        r && i !== r && !(W(i) && i.includes(r)) && (t[s] = i ? [].concat(i, r) : r);
      } else s !== "" && (t[s] = l[s]);
  }
  return t;
}
function ft(e, t, n, l = null) {
  gt(e, t, 7, [
    n,
    l
  ]);
}
const Ho = Mi();
let Bo = 0;
function zo(e, t, n) {
  const l = e.type, s = (t ? t.appContext : e.appContext) || Ho, i = {
    uid: Bo++,
    vnode: e,
    type: l,
    parent: t,
    appContext: s,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new hr(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(s.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Ii(l, s),
    emitsOptions: ji(l, s),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: ue,
    // inheritAttrs
    inheritAttrs: l.inheritAttrs,
    // state
    ctx: ue,
    data: ue,
    props: ue,
    attrs: ue,
    slots: ue,
    refs: ue,
    setupState: ue,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Io.bind(null, i), e.ce && e.ce(i), i;
}
let Re = null;
const rs = () => Re || Oe;
let Qn, Ll;
{
  const e = sl(), t = (n, l) => {
    let s;
    return (s = e[n]) || (s = e[n] = []), s.push(l), (i) => {
      s.length > 1 ? s.forEach((r) => r(i)) : s[0](i);
    };
  };
  Qn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Re = n
  ), Ll = t(
    "__VUE_SSR_SETTERS__",
    (n) => $n = n
  );
}
const On = (e) => {
  const t = Re;
  return Qn(e), e.scope.on(), () => {
    e.scope.off(), Qn(t);
  };
}, Ss = () => {
  Re && Re.scope.off(), Qn(null);
};
function zi(e) {
  return e.vnode.shapeFlag & 4;
}
let $n = !1;
function qo(e, t = !1, n = !1) {
  t && Ll(t);
  const { props: l, children: s } = e.vnode, i = zi(e);
  bo(e, l, i, t), xo(e, s, n || t);
  const r = i ? Wo(e, t) : void 0;
  return t && Ll(!1), r;
}
function Wo(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ao);
  const { setup: l } = n;
  if (l) {
    wt();
    const s = e.setupContext = l.length > 1 ? Go(e) : null, i = On(e), r = En(
      l,
      e,
      0,
      [
        e.props,
        s
      ]
    ), o = zs(r);
    if (St(), i(), (o || e.sp) && !en(e) && _i(e), o) {
      if (r.then(Ss, Ss), t)
        return r.then((a) => {
          Cs(e, a);
        }).catch((a) => {
          ol(a, e, 0);
        });
      e.asyncDep = r;
    } else
      Cs(e, r);
  } else
    qi(e);
}
function Cs(e, t, n) {
  ne(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ve(t) && (e.setupState = pi(t)), qi(e);
}
function qi(e, t, n) {
  const l = e.type;
  e.render || (e.render = l.render || vt);
  {
    const s = On(e);
    wt();
    try {
      uo(e);
    } finally {
      St(), s();
    }
  }
}
const Jo = {
  get(e, t) {
    return Ve(e, "get", ""), e[t];
  }
};
function Go(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Jo),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function pl(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(pi(Vr(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in bn)
        return bn[n](e);
    },
    has(t, n) {
      return n in t || n in bn;
    }
  })) : e.proxy;
}
function Yo(e, t = !0) {
  return ne(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Xo(e) {
  return ne(e) && "__vccOpts" in e;
}
const te = (e, t) => Nr(e, t, $n);
function De(e, t, n) {
  try {
    Zn(-1);
    const l = arguments.length;
    return l === 2 ? ve(t) && !W(t) ? Cn(t) ? X(e, null, [t]) : X(e, t) : X(e, null, t) : (l > 3 ? n = Array.prototype.slice.call(arguments, 2) : l === 3 && Cn(n) && (n = [n]), X(e, t, n));
  } finally {
    Zn(1);
  }
}
const Zo = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Nl;
const $s = typeof window < "u" && window.trustedTypes;
if ($s)
  try {
    Nl = /* @__PURE__ */ $s.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Wi = Nl ? (e) => Nl.createHTML(e) : (e) => e, Qo = "http://www.w3.org/2000/svg", ea = "http://www.w3.org/1998/Math/MathML", yt = typeof document < "u" ? document : null, Ts = yt && /* @__PURE__ */ yt.createElement("template"), ta = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, l) => {
    const s = t === "svg" ? yt.createElementNS(Qo, e) : t === "mathml" ? yt.createElementNS(ea, e) : n ? yt.createElement(e, { is: n }) : yt.createElement(e);
    return e === "select" && l && l.multiple != null && s.setAttribute("multiple", l.multiple), s;
  },
  createText: (e) => yt.createTextNode(e),
  createComment: (e) => yt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => yt.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, l, s, i) {
    const r = n ? n.previousSibling : t.lastChild;
    if (s && (s === i || s.nextSibling))
      for (; t.insertBefore(s.cloneNode(!0), n), !(s === i || !(s = s.nextSibling)); )
        ;
    else {
      Ts.innerHTML = Wi(
        l === "svg" ? `<svg>${e}</svg>` : l === "mathml" ? `<math>${e}</math>` : e
      );
      const o = Ts.content;
      if (l === "svg" || l === "mathml") {
        const a = o.firstChild;
        for (; a.firstChild; )
          o.appendChild(a.firstChild);
        o.removeChild(a);
      }
      t.insertBefore(o, n);
    }
    return [
      // first
      r ? r.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, na = Symbol("_vtc");
function la(e, t, n) {
  const l = e[na];
  l && (t = (t ? [t, ...l] : [...l]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const el = Symbol("_vod"), Ji = Symbol("_vsh"), Kn = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[el] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : fn(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: l }) {
    !t != !n && (l ? t ? (l.beforeEnter(e), fn(e, !0), l.enter(e)) : l.leave(e, () => {
      fn(e, !1);
    }) : fn(e, t));
  },
  beforeUnmount(e, { value: t }) {
    fn(e, t);
  }
};
function fn(e, t) {
  e.style.display = t ? e[el] : "none", e[Ji] = !t;
}
const sa = Symbol(""), ia = /(?:^|;)\s*display\s*:/;
function ra(e, t, n) {
  const l = e.style, s = Ce(n);
  let i = !1;
  if (n && !s) {
    if (t)
      if (Ce(t))
        for (const r of t.split(";")) {
          const o = r.slice(0, r.indexOf(":")).trim();
          n[o] == null && Hn(l, o, "");
        }
      else
        for (const r in t)
          n[r] == null && Hn(l, r, "");
    for (const r in n)
      r === "display" && (i = !0), Hn(l, r, n[r]);
  } else if (s) {
    if (t !== n) {
      const r = l[sa];
      r && (n += ";" + r), l.cssText = n, i = ia.test(n);
    }
  } else t && e.removeAttribute("style");
  el in e && (e[el] = i ? l.display : "", e[Ji] && (l.display = "none"));
}
const Ms = /\s*!important$/;
function Hn(e, t, n) {
  if (W(n))
    n.forEach((l) => Hn(e, t, l));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const l = oa(e, t);
    Ms.test(n) ? e.setProperty(
      $t(l),
      n.replace(Ms, ""),
      "important"
    ) : e[l] = n;
  }
}
const Es = ["Webkit", "Moz", "ms"], Cl = {};
function oa(e, t) {
  const n = Cl[t];
  if (n)
    return n;
  let l = Qe(t);
  if (l !== "filter" && l in e)
    return Cl[t] = l;
  l = ll(l);
  for (let s = 0; s < Es.length; s++) {
    const i = Es[s] + l;
    if (i in e)
      return Cl[t] = i;
  }
  return t;
}
const As = "http://www.w3.org/1999/xlink";
function Os(e, t, n, l, s, i = fr(t)) {
  l && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(As, t.slice(6, t.length)) : e.setAttributeNS(As, t, n) : n == null || i && !Gs(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : ut(n) ? String(n) : n
  );
}
function Ps(e, t, n, l, s) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Wi(n) : n);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const o = i === "OPTION" ? e.getAttribute("value") || "" : e.value, a = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (o !== a || !("_value" in e)) && (e.value = a), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let r = !1;
  if (n === "" || n == null) {
    const o = typeof e[t];
    o === "boolean" ? n = Gs(n) : n == null && o === "string" ? (n = "", r = !0) : o === "number" && (n = 0, r = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  r && e.removeAttribute(s || t);
}
function xt(e, t, n, l) {
  e.addEventListener(t, n, l);
}
function aa(e, t, n, l) {
  e.removeEventListener(t, n, l);
}
const Is = Symbol("_vei");
function ua(e, t, n, l, s = null) {
  const i = e[Is] || (e[Is] = {}), r = i[t];
  if (l && r)
    r.value = l;
  else {
    const [o, a] = ca(t);
    if (l) {
      const f = i[t] = ha(
        l,
        s
      );
      xt(e, o, f, a);
    } else r && (aa(e, o, r, a), i[t] = void 0);
  }
}
const Vs = /(?:Once|Passive|Capture)$/;
function ca(e) {
  let t;
  if (Vs.test(e)) {
    t = {};
    let l;
    for (; l = e.match(Vs); )
      e = e.slice(0, e.length - l[0].length), t[l[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : $t(e.slice(2)), t];
}
let $l = 0;
const fa = /* @__PURE__ */ Promise.resolve(), da = () => $l || (fa.then(() => $l = 0), $l = Date.now());
function ha(e, t) {
  const n = (l) => {
    if (!l._vts)
      l._vts = Date.now();
    else if (l._vts <= n.attached)
      return;
    gt(
      pa(l, n.value),
      t,
      5,
      [l]
    );
  };
  return n.value = e, n.attached = da(), n;
}
function pa(e, t) {
  if (W(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (l) => (s) => !s._stopped && l && l(s)
    );
  } else
    return t;
}
const Rs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, va = (e, t, n, l, s, i) => {
  const r = s === "svg";
  t === "class" ? la(e, l, r) : t === "style" ? ra(e, n, l) : tl(t) ? Bl(t) || ua(e, t, n, l, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : ga(e, t, l, r)) ? (Ps(e, t, l), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Os(e, t, l, r, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Ce(l)) ? Ps(e, Qe(t), l, i, t) : (t === "true-value" ? e._trueValue = l : t === "false-value" && (e._falseValue = l), Os(e, t, l, r));
};
function ga(e, t, n, l) {
  if (l)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Rs(t) && ne(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const s = e.tagName;
    if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE")
      return !1;
  }
  return Rs(t) && Ce(n) ? !1 : t in e;
}
const Rt = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return W(t) ? (n) => Un(t, n) : t;
};
function ma(e) {
  e.target.composing = !0;
}
function Ds(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const st = Symbol("_assign"), Tn = {
  created(e, { modifiers: { lazy: t, trim: n, number: l } }, s) {
    e[st] = Rt(s);
    const i = l || s.props && s.props.type === "number";
    xt(e, t ? "change" : "input", (r) => {
      if (r.target.composing) return;
      let o = e.value;
      n && (o = o.trim()), i && (o = Bn(o)), e[st](o);
    }), n && xt(e, "change", () => {
      e.value = e.value.trim();
    }), t || (xt(e, "compositionstart", ma), xt(e, "compositionend", Ds), xt(e, "change", Ds));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: l, trim: s, number: i } }, r) {
    if (e[st] = Rt(r), e.composing) return;
    const o = (i || e.type === "number") && !/^0\d/.test(e.value) ? Bn(e.value) : e.value, a = t ?? "";
    o !== a && (document.activeElement === e && e.type !== "range" && (l && t === n || s && e.value.trim() === a) || (e.value = a));
  }
}, ba = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[st] = Rt(n), xt(e, "change", () => {
      const l = e._modelValue, s = sn(e), i = e.checked, r = e[st];
      if (W(l)) {
        const o = Wl(l, s), a = o !== -1;
        if (i && !a)
          r(l.concat(s));
        else if (!i && a) {
          const f = [...l];
          f.splice(o, 1), r(f);
        }
      } else if (on(l)) {
        const o = new Set(l);
        i ? o.add(s) : o.delete(s), r(o);
      } else
        r(Gi(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Fs,
  beforeUpdate(e, t, n) {
    e[st] = Rt(n), Fs(e, t, n);
  }
};
function Fs(e, { value: t, oldValue: n }, l) {
  e._modelValue = t;
  let s;
  if (W(t))
    s = Wl(t, l.props.value) > -1;
  else if (on(t))
    s = t.has(l.props.value);
  else {
    if (t === n) return;
    s = Kt(t, Gi(e, !0));
  }
  e.checked !== s && (e.checked = s);
}
const ya = {
  created(e, { value: t }, n) {
    e.checked = Kt(t, n.props.value), e[st] = Rt(n), xt(e, "change", () => {
      e[st](sn(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, l) {
    e[st] = Rt(l), t !== n && (e.checked = Kt(t, l.props.value));
  }
}, _n = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, l) {
    const s = on(t);
    xt(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (r) => r.selected).map(
        (r) => n ? Bn(sn(r)) : sn(r)
      );
      e[st](
        e.multiple ? s ? new Set(i) : i : i[0]
      ), e._assigning = !0, An(() => {
        e._assigning = !1;
      });
    }), e[st] = Rt(l);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Us(e, t);
  },
  beforeUpdate(e, t, n) {
    e[st] = Rt(n);
  },
  updated(e, { value: t }) {
    e._assigning || Us(e, t);
  }
};
function Us(e, t) {
  const n = e.multiple, l = W(t);
  if (!(n && !l && !on(t))) {
    for (let s = 0, i = e.options.length; s < i; s++) {
      const r = e.options[s], o = sn(r);
      if (n)
        if (l) {
          const a = typeof o;
          a === "string" || a === "number" ? r.selected = t.some((f) => String(f) === String(o)) : r.selected = Wl(t, o) > -1;
        } else
          r.selected = t.has(o);
      else if (Kt(sn(r), t)) {
        e.selectedIndex !== s && (e.selectedIndex = s);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function sn(e) {
  return "_value" in e ? e._value : e.value;
}
function Gi(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const _a = {
  created(e, t, n) {
    Dn(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    Dn(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, l) {
    Dn(e, t, n, l, "beforeUpdate");
  },
  updated(e, t, n, l) {
    Dn(e, t, n, l, "updated");
  }
};
function ka(e, t) {
  switch (e) {
    case "SELECT":
      return _n;
    case "TEXTAREA":
      return Tn;
    default:
      switch (t) {
        case "checkbox":
          return ba;
        case "radio":
          return ya;
        default:
          return Tn;
      }
  }
}
function Dn(e, t, n, l, s) {
  const r = ka(
    e.tagName,
    n.props && n.props.type
  )[s];
  r && r(e, t, n, l);
}
const xa = ["ctrl", "shift", "alt", "meta"], wa = {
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
  exact: (e, t) => xa.some((n) => e[`${n}Key`] && !t.includes(n))
}, it = (e, t) => {
  const n = e._withMods || (e._withMods = {}), l = t.join(".");
  return n[l] || (n[l] = ((s, ...i) => {
    for (let r = 0; r < t.length; r++) {
      const o = wa[t[r]];
      if (o && o(s, t)) return;
    }
    return e(s, ...i);
  }));
}, Sa = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, rn = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), l = t.join(".");
  return n[l] || (n[l] = ((s) => {
    if (!("key" in s))
      return;
    const i = $t(s.key);
    if (t.some(
      (r) => r === i || Sa[r] === i
    ))
      return e(s);
  }));
}, Ca = /* @__PURE__ */ Ue({ patchProp: va }, ta);
let Ls;
function $a() {
  return Ls || (Ls = So(Ca));
}
const Ta = ((...e) => {
  const t = $a().createApp(...e), { mount: n } = t;
  return t.mount = (l) => {
    const s = Ea(l);
    if (!s) return;
    const i = t._component;
    !ne(i) && !i.render && !i.template && (i.template = s.innerHTML), s.nodeType === 1 && (s.textContent = "");
    const r = n(s, !1, Ma(s));
    return s instanceof Element && (s.removeAttribute("v-cloak"), s.setAttribute("data-v-app", "")), r;
  }, t;
});
function Ma(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Ea(e) {
  return Ce(e) ? document.querySelector(e) : e;
}
function Nt(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const Aa = ["for"], Oa = { class: "ck-entry" }, Pa = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], Ia = ["disabled"], Va = ["aria-label", "disabled"], Ra = ["aria-label", "aria-multiselectable", "aria-busy", "id"], Da = ["role", "aria-label"], Fa = { key: 0 }, Ua = ["data-value", "id", "aria-selected", "aria-disabled", "data-active", "onClick"], La = { "aria-hidden": "true" }, Na = {
  key: 0,
  role: "status"
}, ja = {
  key: 0,
  class: "ck-chips"
}, Ka = ["disabled", "aria-label", "onClick"], Ha = {
  key: 1,
  "aria-live": "polite"
}, Yi = {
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
    const n = e, l = Vt(e, "modelValue"), s = t, i = al(), r = Z(), o = Z(), a = Z(!1), f = Z(""), u = Z(-1), p = te(
      () => n.multiple ? l.value ?? [] : l.value == null ? [] : [l.value]
    ), k = te(
      () => n.options.map(
        (M) => typeof M == "string" ? { value: M, label: M } : M
      )
    ), y = te(
      () => new Map(k.value.map((M) => [M.value, M.label]))
    ), P = te(
      () => k.value.map((M) => {
        const R = n.grouped ? M.group || "سایر" : "";
        return {
          item: M,
          key: R,
          term: Nt(M.label + " " + R + " " + (M.keywords || ""))
        };
      })
    ), E = te(() => {
      const M = /* @__PURE__ */ new Map();
      if (n.loading) return [];
      const R = Nt(f.value);
      for (const { item: S, key: U, term: B } of P.value)
        B.includes(R) && (M.has(U) || M.set(U, []), M.get(U).push(S));
      let j = 0;
      return Array.from(M, ([S, U]) => ({
        name: S,
        rows: U.map((B) => ({ ...B, index: j++ }))
      }));
    }), D = te(() => E.value.flatMap((M) => M.rows)), F = (M) => p.value.includes(M.value), Y = (M) => M.disabled || !F(M) && n.multiple && n.max != null && p.value.length >= n.max, H = te(() => D.value.filter((M) => !Y(M)));
    function K(M) {
      u.value = M, An(
        () => {
          var R, j;
          return (j = (R = r.value) == null ? void 0 : R.querySelector('[data-active="true"]')) == null ? void 0 : j.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function ie() {
      var M;
      K(((M = H.value.find(F) || H.value[0]) == null ? void 0 : M.index) ?? -1);
    }
    ke(H, () => {
      a.value && ie();
    }), ke(f, (M) => s("search", M)), ke(
      () => n.disabled,
      (M) => {
        M && oe();
      }
    );
    function xe() {
      o.value.focus(), a.value ? oe() : Ee();
    }
    const he = Z();
    function ee() {
      if (!a.value || !he.value) return;
      const M = r.value.getBoundingClientRect(), R = he.value, j = Math.max(M.width, 184), S = getComputedStyle(r.value).direction === "rtl" ? M.right - j : M.left, U = innerHeight - M.bottom < 190 && M.top > innerHeight - M.bottom;
      Object.assign(R.style, {
        width: j + "px",
        left: Math.max(8, Math.min(S, innerWidth - j - 8)) + "px",
        top: U ? "auto" : M.bottom + 5 + "px",
        bottom: U ? innerHeight - M.top + 5 + "px" : "auto"
      });
    }
    ke(a, (M, R, j) => {
      !n.navigation || !M || (ee(), window.addEventListener("scroll", ee, !0), window.addEventListener("resize", ee), j(() => {
        window.removeEventListener("scroll", ee, !0), window.removeEventListener("resize", ee);
      }));
    }, { flush: "post" });
    function Ee() {
      n.disabled || a.value || (a.value = !0, ie());
    }
    function oe() {
      a.value = !1, f.value = "", u.value = -1;
    }
    function qe(M) {
      l.value = p.value.filter((R) => R !== M), o.value.focus();
    }
    function Le(M) {
      !M || Y(M) || (n.multiple ? (F(M) ? qe(M.value) : l.value = [...p.value, M.value], f.value = "") : (n.navigation ? s("navigate", M.value) : l.value = M.value, oe()), o.value.focus());
    }
    function Ne(M) {
      if (M.isComposing) return;
      if (M.key === "Backspace" && n.multiple && !f.value && p.value.length) {
        M.preventDefault(), qe(p.value.at(-1));
        return;
      }
      if (M.key === "Escape" && a.value) {
        M.preventDefault(), M.stopPropagation(), oe();
        return;
      }
      if (M.key === "Tab") {
        oe();
        return;
      }
      if (M.key === "Enter" || !n.searchable && M.key === " ") {
        M.preventDefault(), a.value ? Le(D.value[u.value]) : Ee();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(M.key) || n.searchable && ["Home", "End"].includes(M.key) && f.value)
        return;
      M.preventDefault();
      const R = H.value, j = a.value;
      if (Ee(), !R.length) return;
      const S = R.findIndex((B) => B.index === u.value), U = M.key === "Home" ? 0 : M.key === "End" ? R.length - 1 : j ? (S + (M.key === "ArrowDown" ? 1 : -1) + R.length) % R.length : M.key === "ArrowUp" ? R.length - 1 : Math.max(S, 0);
      K(R[U].index);
    }
    function je(M) {
      var R;
      !r.value.contains(M.target) && !((R = r.value.closest("dialog")) != null && R.contains(M.target)) && oe();
    }
    return cl(() => document.addEventListener("pointerdown", je)), an(() => document.removeEventListener("pointerdown", je)), (M, R) => (v(), m("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: r,
      onFocusout: R[4] || (R[4] = (j) => {
        r.value.contains(j.relatedTarget) || oe();
      })
    }, [
      x("label", { for: le(i) }, N(e.label), 9, Aa),
      x("div", Oa, [
        x("input", {
          ref_key: "input",
          ref: o,
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !p.value.some((j) => j != null && j !== ""),
          id: le(i),
          "aria-expanded": a.value,
          "aria-controls": le(i) + "-list",
          "aria-activedescendant": a.value && u.value >= 0 ? le(i) + "-opt" + u.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: a.value && e.searchable ? f.value : e.multiple ? "" : y.value.get(l.value) ?? l.value ?? "",
          placeholder: a.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: Ne,
          onClick: Ee,
          onInput: R[0] || (R[0] = (j) => {
            Ee(), f.value = j.target.value;
          })
        }, null, 40, Pa),
        e.clearable && p.value.length ? (v(), m("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: R[1] || (R[1] = (j) => {
            l.value = e.multiple ? [] : null, oe(), o.value.focus();
          })
        }, " × ", 8, Ia)) : L("", !0),
        x("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": a.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: R[2] || (R[2] = it(() => {
          }, ["prevent"])),
          onClick: xe
        }, [...R[5] || (R[5] = [
          x("svg", {
            width: "14",
            height: "14",
            viewBox: "0 0 16 16",
            "aria-hidden": "true"
          }, [
            x("path", {
              d: "M3 6l5 5 5-5",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "1.5"
            })
          ], -1)
        ])], 40, Va)
      ]),
      nt(x("div", {
        class: "ck-list",
        ref_key: "popup",
        ref: he,
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: le(i) + "-list",
        onMousedown: R[3] || (R[3] = it(() => {
        }, ["prevent"]))
      }, [
        (v(!0), m(Q, null, be(E.value, (j) => (v(), m("div", {
          key: j.name,
          role: j.name ? "group" : void 0,
          "aria-label": j.name || void 0
        }, [
          j.name ? (v(), m("strong", Fa, N(j.name), 1)) : L("", !0),
          (v(!0), m(Q, null, be(j.rows, (S) => (v(), m("div", {
            key: S.value,
            "data-value": S.value,
            role: "option",
            id: le(i) + "-opt" + S.index,
            "aria-selected": F(S),
            "aria-disabled": !!Y(S),
            "data-active": u.value === S.index,
            onClick: (U) => Le(S)
          }, [
            me(N(S.label), 1),
            x("span", La, N(F(S) ? "✓" : ""), 1)
          ], 8, Ua))), 128))
        ], 8, Da))), 128)),
        D.value.length ? L("", !0) : (v(), m("p", Na, N(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Ra), [
        [Kn, a.value]
      ]),
      e.multiple && p.value.length ? (v(), m("div", ja, [
        (v(!0), m(Q, null, be(p.value, (j) => (v(), m("span", {
          class: "pill",
          key: j
        }, [
          me(N(y.value.get(j) ?? j), 1),
          x("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (y.value.get(j) ?? j),
            onClick: (S) => qe(j)
          }, " × ", 8, Ka)
        ]))), 128))
      ])) : L("", !0),
      e.multiple && e.max != null ? (v(), m("small", Ha, N(p.value.length) + " از " + N(e.max) + " انتخاب شده", 1)) : L("", !0)
    ], 544));
  }
}, nn = {
  __name: "SelectBox",
  setup(e) {
    const t = Z(), n = di([]), l = Z(), s = Z(""), i = Z(!1), r = Z(!1);
    let o = "";
    function a() {
      var P, E, D;
      const u = (P = t.value) == null ? void 0 : P.querySelector("select");
      if (!u) return;
      const p = Array.from(u.options, (F, Y) => ({ label: F.label, value: Y, disabled: F.disabled })), k = JSON.stringify(p);
      k !== o && (n.value = p, o = k), l.value = u.selectedIndex < 0 ? null : u.selectedIndex, i.value = u.disabled, r.value = u.required && !u.value;
      const y = u.closest("label");
      s.value = u.getAttribute("aria-label") || ((D = (E = y == null ? void 0 : y.firstChild) == null ? void 0 : E.textContent) == null ? void 0 : D.trim()) || u.name || "انتخاب";
    }
    function f(u) {
      const p = t.value.querySelector("select");
      p.selectedIndex = u, p.dispatchEvent(new Event("change", { bubbles: !0 })), An(a);
    }
    return cl(a), wi(a), (u, p) => (v(), m("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      x("span", {
        hidden: "",
        onChange: a,
        onInvalidCapture: p[0] || (p[0] = it((k) => {
          var y;
          return (y = t.value.querySelector("input")) == null ? void 0 : y.focus();
        }, ["prevent"]))
      }, [
        _e(u.$slots, "default")
      ], 32),
      X(Yi, {
        label: s.value,
        options: n.value,
        disabled: i.value,
        required: r.value,
        searchable: n.value.length > 6,
        "model-value": l.value,
        "onUpdate:modelValue": f
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, Ba = ["width", "height"], za = ["innerHTML"], qa = ["href"], Be = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = typeof icons > "u" ? null : icons;
    return (n, l) => (v(), m("svg", {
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
      le(t) ? (v(), m("g", {
        key: 0,
        innerHTML: le(t)[e.name]
      }, null, 8, za)) : (v(), m("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, qa))
    ], 8, Ba));
  }
}, Wa = { class: "dt-photo" }, Ja = ["src", "alt"], Ns = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, n = Z(!1);
    return ke(
      () => t.src,
      () => n.value = !1
    ), (l, s) => (v(), m("span", Wa, [
      e.src && !n.value ? (v(), m("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: s[0] || (s[0] = (i) => n.value = !0)
      }, null, 40, Ja)) : (v(), Se(Be, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function Ga(e, t, { search: n = "", filters: l = {}, sort: s = [], locale: i = "fa" }) {
  const r = Nt(n), o = t.filter((p) => p.searchable !== !1), a = [];
  for (const { key: p, type: k } of t) {
    const y = l[p];
    if (y != null) {
      if (k === "number" || k === "date") {
        const P = k === "number" ? (E) => Number(
          String(E).replace(/[۰-۹٠-٩]/g, (D) => D.charCodeAt(0) & 15)
        ) : String;
        for (const E of ["min", "max"]) {
          if (y[E] == null || y[E] === "") continue;
          const D = P(y[E]);
          a.push(
            (F) => F[p] != null && F[p] !== "" && (E === "min" ? P(F[p]) >= D : P(F[p]) <= D)
          );
        }
      } else if (Array.isArray(y)) {
        if (y.length) {
          const P = new Set(y);
          a.push((E) => P.has(E[p]));
        }
      } else if (Nt(y)) {
        const P = Nt(y);
        a.push((E) => Nt(E[p]).includes(P));
      }
    }
  }
  const f = r || a.length ? e.filter(
    (p) => a.every((k) => k(p)) && (!r || o.some((k) => Nt(p[k.key]).includes(r)))
  ) : e;
  if (!s.length) return f;
  const u = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return f.slice().sort((p, k) => {
    for (const { key: y, desc: P } of s) {
      const E = p[y], D = k[y];
      if (E == null && D == null) continue;
      if (E == null || D == null) return E == null ? 1 : -1;
      const F = typeof E == "number" && typeof D == "number" ? E - D : u(E, D);
      if (F) return P ? -F : F;
    }
    return 0;
  });
}
function Ya(e, t, n) {
  return n ? e.slice((t - 1) * n, t * n) : e;
}
function Xa(e, t, n) {
  const l = e.find((i) => i.key === t), s = n ? e.slice() : [];
  return l ? l.desc ? s.filter((i) => i.key !== t) : n ? s.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...s, { key: t, desc: !1 }];
}
function Za(e, t) {
  const n = (s) => {
    let i = String(s ?? "");
    return typeof s != "number" && /^[\s\u0000-\u001f]*[=+\-@]/.test(i) && (i = "'" + i), '"' + i.replaceAll('"', '""') + '"';
  }, l = (s) => s.map(n).join(",");
  return "\uFEFF" + [
    l(t.map((s) => s.label)),
    ...e.map((s) => l(t.map((i) => s[i.key])))
  ].join(`\r
`);
}
function dn(e, t = {}) {
  const n = e.map((i) => i.key), l = (i) => Array.isArray(i) ? [...new Set(i.filter((r) => n.includes(r)))] : [], s = l(t == null ? void 0 : t.hidden);
  return {
    order: [.../* @__PURE__ */ new Set([...l(t == null ? void 0 : t.order), ...n])],
    hidden: s.length === n.length ? [] : s,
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
const os = ({ tone: e = "neutral", removeLabel: t }, { slots: n, emit: l }) => {
  var s;
  return De("span", { class: "pill", "data-tone": e }, [
    (s = n.default) == null ? void 0 : s.call(n),
    t && De(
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
os.props = ["tone", "removeLabel"];
os.emits = ["remove"];
const as = ({ tone: e = "info", toast: t }, { slots: n, emit: l }) => {
  var s;
  return De(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (s = n.default) == null ? void 0 : s.call(n),
      t && De(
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
as.props = { tone: String, toast: Boolean };
as.emits = ["dismiss"];
const jl = ({ skeleton: e, label: t = "در حال بارگذاری" }) => De("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  De("span", { class: e ? "ck-hidden" : "ck-spin" }),
  De("span", { class: e ? "ck-hidden" : "" }, t)
]);
jl.props = { skeleton: Boolean, label: String };
const Xi = ({ title: e }, { slots: t }) => {
  var n, l;
  return De("div", { class: "ck-empty" }, [
    (n = t.icon) == null ? void 0 : n.call(t),
    De("h3", e),
    (l = t.default) == null ? void 0 : l.call(t)
  ]);
};
Xi.props = ["title"];
const Zi = ({ items: e, label: t = "مسیر صفحه" }) => De(
  "nav",
  { "aria-label": t, class: "ck-path" },
  e.map(
    ({ text: n, href: l }, s) => s === e.length - 1 ? De("span", { "aria-current": "page" }, n) : De("a", { href: l }, n)
  )
);
Zi.props = ["items", "label"];
const us = ({ modelValue: e, total: t, edges: n, label: l = "صفحه‌بندی", locale: s = "fa" }, { emit: i }) => {
  const r = (a, f) => De(
    "button",
    {
      type: "button",
      "aria-label": f || (s === "fa" ? "صفحهٔ " : "Page ") + a.toLocaleString(s),
      disabled: a < 1 || a > t || n && !!f && a === e,
      "aria-current": !f && e === a ? "page" : void 0,
      onClick: () => i("update:modelValue", a)
    },
    f ? De("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": !0, style: { transform: ["اول", "First", "قبلی", "Previous"].includes(f) === (s === "fa") ? "rotate(180deg)" : "none" } }, [De("path", { fill: "none", stroke: "currentColor", "stroke-width": 2, d: ["اول", "First", "آخر", "Last"].includes(f) ? "M12 6l-6 6 6 6 M19 6l-6 6 6 6" : "M15 6l-6 6 6 6" })]) : a.toLocaleString(s)
  ), o = Math.max(1, Math.min(e - 1, t - 2));
  return De("nav", { class: "ck-pages", "aria-label": l }, [
    n && r(1, s === "fa" ? "اول" : "First"),
    r(e - 1, s === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (a, f) => r(o + f)),
    r(e + 1, s === "fa" ? "بعدی" : "Next"),
    n && r(t, s === "fa" ? "آخر" : "Last")
  ]);
};
us.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean
};
us.emits = ["update:modelValue"];
const Qa = ["aria-label", "placeholder", "onKeydown"], eu = ["aria-label"], tu = {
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
    const t = e, n = Vt(e, "modelValue"), l = Z(n.value), s = Z();
    let i;
    ke(n, (f) => {
      clearTimeout(i), l.value = f;
    });
    function r() {
      clearTimeout(i), n.value = l.value;
    }
    function o() {
      l.value = "", r();
    }
    function a() {
      clearTimeout(i), i = setTimeout(r, t.delay);
    }
    return an(() => clearTimeout(i)), (f, u) => (v(), m("div", {
      class: "ck-search",
      onClick: u[2] || (u[2] = (p) => s.value.focus())
    }, [
      _e(f.$slots, "default"),
      nt(x("input", {
        ref_key: "field",
        ref: s,
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": u[0] || (u[0] = (p) => l.value = p),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: a,
        onKeydown: [
          rn(it(r, ["prevent"]), ["enter"]),
          rn(it(o, ["prevent"]), ["esc"])
        ]
      }, null, 40, Qa), [
        [Tn, l.value]
      ]),
      e.clearLabel && l.value ? (v(), m("button", {
        key: 0,
        type: "button",
        class: "clear-query",
        "aria-label": e.clearLabel,
        onClick: u[1] || (u[1] = (p) => {
          o(), s.value.focus();
        })
      }, [...u[3] || (u[3] = [
        x("svg", {
          "aria-hidden": "true",
          width: "16",
          height: "16",
          viewBox: "0 0 16 16"
        }, [
          x("path", {
            d: "M4 4l8 8m0-8-8 8",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round"
          })
        ], -1)
      ])], 8, eu)) : L("", !0)
    ]));
  }
}, nu = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], lu = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, ht = {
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
    return (t, n) => (v(), m("button", {
      type: e.type,
      class: Ye(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (v(), m("span", lu)) : _e(t.$slots, "icon", { key: 1 }),
      _e(t.$slots, "default")
    ], 10, nu));
  }
}, Pt = 864e5, su = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), iu = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), Jt = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function vl(e) {
  const {
    month: t,
    day: n,
    year: l
  } = Object.fromEntries(
    su.formatToParts(e * Pt).map((s) => [s.type, Number(s.value)])
  );
  return { year: l, month: t, date: n };
}
const Kl = (e) => new Date(e * Pt).toISOString().slice(0, 10), Fn = (e) => Date.parse(e + "T00:00:00Z") / Pt;
function Tl() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / Pt;
}
function ru(e) {
  const { year: t, month: n, date: l } = vl(e);
  return Jt(
    [t, String(n).padStart(2, "0"), String(l).padStart(2, "0")].join(
      "/"
    )
  );
}
function gl(e, t = 1) {
  const n = Date.UTC(e + 621, 2, 25) / Pt;
  return n - vl(n).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const js = gl(1200), Ks = gl(1600) - 1, Ml = (e) => (e % 7 + 12) % 7;
function Qi(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (n) => n.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function ou(e) {
  const t = Qi(e);
  if (!t) return null;
  const [n, l, s] = t;
  if (n < 1200 || n > 1599 || l < 1 || l > 12 || s < 1 || s > 31) return null;
  const i = gl(n, l) + s - 1;
  return vl(i).month === l ? i : null;
}
const au = { months: iu, parts: vl, start: gl, display: ru, parse: ou }, er = {
  months: "ژانویه فوریه مارس آوریل مه ژوئن ژوئیه اوت سپتامبر اکتبر نوامبر دسامبر".split(
    " "
  ),
  parts(e) {
    const t = new Date(e * Pt);
    return {
      year: t.getUTCFullYear(),
      month: t.getUTCMonth() + 1,
      date: t.getUTCDate()
    };
  },
  start(e, t = 1) {
    return Date.UTC(e, t - 1, 1) / Pt;
  },
  display(e) {
    return Jt(Kl(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = Qi(e);
    if (!t) return null;
    const [n, l, s] = t;
    if (n < 1e3 || l < 1 || l > 12 || s < 1 || s > 31) return null;
    const i = Date.UTC(n, l - 1, s) / Pt;
    return er.parts(i).month === l ? i : null;
  }
}, uu = { class: "ck-field" }, cu = ["for"], fu = { class: "ck-date" }, du = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], hu = ["aria-label", "disabled"], pu = ["id"], vu = ["aria-label"], gu = { class: "between" }, mu = { class: "ck-month" }, bu = ["disabled"], yu = ["value"], _u = ["value", "disabled"], ku = ["value"], xu = ["value"], wu = ["disabled"], Su = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], Cu = { class: "ck-actions" }, $u = ["disabled"], Hs = {
  __name: "DatePicker",
  props: /* @__PURE__ */ ct({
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
    const t = e, n = te(
      () => t.calendar === "gregory" ? er : au
    ), l = (S) => n.value.parts(S), s = (S, U) => n.value.start(S, U), i = (S) => n.value.display(S), r = (S) => n.value.parse(S), o = te(() => n.value.months), a = Vt(e, "modelValue"), f = al(), u = Z(), p = Z(), k = Z(""), y = Z(""), P = Z(Tl()), E = Z(Tl()), D = te(
      () => t.min ? Math.max(js, Fn(t.min)) : js
    ), F = te(
      () => t.max ? Math.min(Ks, Fn(t.max)) : Ks
    ), Y = te(() => a.value ? Fn(a.value) : null), H = te(() => l(P.value)), K = te(() => s(H.value.year, H.value.month)), ie = te(
      () => H.value.month === 12 ? s(H.value.year + 1) : s(H.value.year, H.value.month + 1)
    ), xe = te(
      () => Array.from(
        { length: Math.max(0, l(F.value).year - l(D.value).year + 1) },
        (S, U) => l(D.value).year + U
      )
    );
    function he(S) {
      return S >= D.value && S <= F.value;
    }
    function ee(S = "") {
      var U;
      y.value = S, (U = p.value) == null || U.setCustomValidity(S);
    }
    function Ee(S) {
      ee(
        S == null ? k.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : he(S) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    ke(
      [a, p, n],
      ([S]) => {
        const U = S ? Fn(S) : null;
        k.value = U === null ? "" : Number.isFinite(U) ? i(U) : S, S ? Ee(U) : ee();
      },
      { immediate: !0 }
    ), ke([D, F], () => Ee(r(k.value)));
    function oe() {
      const S = r(k.value);
      Ee(S), y.value || (a.value = S === null ? "" : Kl(S), S !== null && (k.value = i(S)));
    }
    function qe(S) {
      he(S) && (a.value = Kl(S), k.value = i(S), ee(), u.value.close());
    }
    function Le() {
      k.value = "", a.value = "", ee(), u.value.close(), p.value.focus();
    }
    function Ne(S, U = !0) {
      P.value = Math.max(D.value, Math.min(F.value, S)), U && An(() => {
        var B;
        return (B = u.value.querySelector('[tabindex="0"]')) == null ? void 0 : B.focus();
      });
    }
    function je() {
      E.value = Tl(), u.value.showModal(), Ne(Number.isFinite(Y.value) ? Y.value : E.value);
    }
    function M(S, U, B = !1) {
      const we = U === 12 ? s(S + 1) : s(S, U + 1);
      Ne(Math.min(s(S, U) + H.value.date - 1, we - 1), B);
    }
    function R(S, U = !1) {
      const { year: B, month: we } = l(S > 0 ? ie.value : K.value - 1);
      M(B, we, U);
    }
    function j(S) {
      const U = P.value, B = getComputedStyle(u.value).direction === "rtl", we = {
        ArrowLeft: B ? 1 : -1,
        ArrowRight: B ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -Ml(U),
        End: 6 - Ml(U)
      }[S.key];
      if (we !== void 0) Ne(U + we);
      else if (["PageUp", "PageDown"].includes(S.key)) {
        const Pe = S.key === "PageUp" ? -1 : 1;
        S.shiftKey ? M(H.value.year + Pe, H.value.month, !0) : R(Pe, !0);
      } else return;
      S.preventDefault();
    }
    return (S, U) => (v(), m("div", uu, [
      x("label", { for: le(f) }, N(e.label), 9, cu),
      x("div", fu, [
        nt(x("input", {
          ref_key: "input",
          ref: p,
          id: le(f),
          "onUpdate:modelValue": U[0] || (U[0] = (B) => k.value = B),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!y.value,
          "aria-describedby": le(f) + "hint",
          onInput: U[1] || (U[1] = (B) => ee()),
          onInvalid: U[2] || (U[2] = (B) => Ee(r(k.value))),
          onBlur: oe,
          onKeydown: [
            rn(it(oe, ["prevent"]), ["enter"]),
            rn(it(je, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, du), [
          [Tn, k.value]
        ]),
        x("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || D.value > F.value,
          onClick: je
        }, [...U[10] || (U[10] = [
          x("svg", {
            width: "21",
            height: "21",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.8",
            "stroke-linecap": "round",
            "aria-hidden": "true"
          }, [
            x("rect", {
              x: "3",
              y: "5",
              width: "18",
              height: "16",
              rx: "3"
            }),
            x("path", { d: "M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" })
          ], -1)
        ])], 8, hu)
      ]),
      x("small", {
        id: le(f) + "hint",
        "aria-live": "polite",
        class: Ye({ "ck-error": y.value })
      }, N(y.value || "سال / ماه / روز"), 11, pu),
      x("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: u,
        "aria-label": "انتخاب " + e.label,
        onClick: U[9] || (U[9] = it((B) => u.value.close(), ["self"]))
      }, [
        x("div", null, [
          x("div", gu, [
            x("strong", null, N(e.label), 1),
            x("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: U[3] || (U[3] = (B) => u.value.close())
            }, " × ")
          ]),
          x("div", mu, [
            x("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: K.value <= D.value,
              onClick: U[4] || (U[4] = (B) => R(-1))
            }, " ‹ ", 8, bu),
            X(nn, null, {
              default: pe(() => [
                x("select", {
                  "aria-label": "ماه",
                  value: H.value.month,
                  onChange: U[5] || (U[5] = (B) => M(H.value.year, +B.target.value))
                }, [
                  (v(!0), m(Q, null, be(o.value, (B, we) => (v(), m("option", {
                    key: B,
                    value: we + 1,
                    disabled: we + 1 < (H.value.year === l(D.value).year ? l(D.value).month : 1) || we + 1 > (H.value.year === l(F.value).year ? l(F.value).month : 12)
                  }, N(B), 9, _u))), 128))
                ], 40, yu)
              ]),
              _: 1
            }),
            X(nn, null, {
              default: pe(() => [
                x("select", {
                  "aria-label": "سال",
                  value: H.value.year,
                  onChange: U[6] || (U[6] = (B) => M(+B.target.value, H.value.month))
                }, [
                  (v(!0), m(Q, null, be(xe.value, (B) => (v(), m("option", {
                    key: B,
                    value: B
                  }, N(le(Jt)(B)), 9, xu))), 128))
                ], 40, ku)
              ]),
              _: 1
            }),
            x("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: ie.value > F.value,
              onClick: U[7] || (U[7] = (B) => R(1))
            }, " › ", 8, wu)
          ]),
          x("div", {
            class: "ck-grid",
            onKeydown: j
          }, [
            (v(), m(Q, null, be(["ش", "ی", "د", "س", "چ", "پ", "ج"], (B) => x("small", { key: B }, N(B), 1)), 64)),
            (v(!0), m(Q, null, be(le(Ml)(K.value), (B) => (v(), m("span", {
              key: "pad" + B
            }))), 128)),
            (v(!0), m(Q, null, be(ie.value - K.value, (B) => (v(), m("button", {
              type: "button",
              key: B,
              "aria-label": le(Jt)(B) + " " + o.value[H.value.month - 1] + " " + le(Jt)(H.value.year),
              tabindex: K.value + B - 1 === P.value ? 0 : -1,
              disabled: !he(K.value + B - 1),
              "aria-current": K.value + B - 1 === E.value ? "date" : void 0,
              "aria-pressed": K.value + B - 1 === Y.value,
              onClick: (we) => qe(K.value + B - 1)
            }, N(le(Jt)(B)), 9, Su))), 128))
          ], 32),
          x("div", Cu, [
            x("button", {
              type: "button",
              disabled: !he(E.value),
              onClick: U[8] || (U[8] = (B) => qe(E.value))
            }, " امروز", 8, $u),
            e.required ? L("", !0) : (v(), m("button", {
              key: 0,
              type: "button",
              onClick: Le
            }, " پاک کردن "))
          ])
        ])
      ], 8, vu)
    ]));
  }
}, Tu = { class: "ck-field" }, Mu = ["for"], Eu = ["aria-required", "id", "aria-describedby", "aria-invalid"], Au = ["value"], Ou = ["aria-required", "id", "aria-describedby", "aria-invalid"], Pu = ["aria-required", "id", "aria-describedby", "aria-invalid"], Iu = ["id"], Vu = { key: 0 }, El = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
    const t = Vt(e, "modelValue"), n = al();
    return (l, s) => (v(), m("div", Tu, [
      x("label", { for: le(n) }, N(e.label), 9, Mu),
      e.options ? (v(), Se(nn, { key: 0 }, {
        default: pe(() => [
          nt(x("select", jn(l.$attrs, {
            "aria-required": !!l.$attrs.required || l.$attrs.required === "",
            id: le(n),
            "onUpdate:modelValue": s[0] || (s[0] = (i) => t.value = i),
            "aria-describedby": le(n) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (v(!0), m(Q, null, be(e.options, (i) => (v(), m("option", {
              key: i,
              value: i
            }, N(i), 9, Au))), 128))
          ], 16, Eu), [
            [_n, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? nt((v(), m("textarea", jn({ key: 1 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: le(n),
        "onUpdate:modelValue": s[1] || (s[1] = (i) => t.value = i),
        "aria-describedby": le(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Ou)), [
        [Tn, t.value]
      ]) : nt((v(), m("input", jn({ key: 2 }, l.$attrs, {
        "aria-required": !!l.$attrs.required || l.$attrs.required === "",
        id: le(n),
        "onUpdate:modelValue": s[2] || (s[2] = (i) => t.value = i),
        "aria-describedby": le(n) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Pu)), [
        [_a, t.value]
      ]),
      x("small", {
        id: le(n) + "-hint",
        class: Ye({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        me(N(e.error || e.help), 1),
        e.counter && !e.error && l.$attrs.maxlength ? (v(), m("span", Vu, N(String(t.value ?? "").length) + " از " + N(l.$attrs.maxlength) + " نویسه", 1)) : L("", !0)
      ], 10, Iu)
    ]));
  }
}), Ru = {
  key: 0,
  role: "group",
  class: "inline-filters",
  "aria-label": "فیلتر ستون‌ها"
}, Du = { key: 1 }, Fu = { class: "row" }, Uu = {
  __name: "TableFilters",
  props: /* @__PURE__ */ ct({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ct(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const n = e, l = Vt(e, "modelValue"), s = t, i = Z({});
    ke(l, (o) => {
      o && (i.value = Object.fromEntries(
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
    function r() {
      const o = {};
      for (const [a, f] of Object.entries(i.value))
        f != null && (typeof f == "object" ? Object.values(f).some((u) => u != null && u !== "") : String(f).trim()) && (o[a] = f);
      s("apply", o), l.value = !1;
    }
    return (o, a) => l.value ? (v(), m("div", Ru, [
      l.value ? (v(), m("form", {
        key: 0,
        class: "dt-form",
        onSubmit: it(r, ["prevent"])
      }, [
        (v(!0), m(Q, null, be(e.columns, (f) => (v(), m(Q, {
          key: f.key
        }, [
          f.options ? (v(), Se(Yi, {
            key: 0,
            modelValue: i.value[f.key],
            "onUpdate:modelValue": (u) => i.value[f.key] = u,
            label: f.label,
            options: f.options,
            searchable: "",
            multiple: "",
            clearable: ""
          }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : f.type === "date" || f.type === "number" ? (v(), m("fieldset", Du, [
            x("legend", null, N(f.label), 1),
            f.type === "date" ? (v(), m(Q, { key: 0 }, [
              X(Hs, {
                label: "از تاریخ",
                modelValue: i.value[f.key].min,
                "onUpdate:modelValue": (u) => i.value[f.key].min = u
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              X(Hs, {
                label: "تا تاریخ",
                min: i.value[f.key].min,
                modelValue: i.value[f.key].max,
                "onUpdate:modelValue": (u) => i.value[f.key].max = u
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64)) : (v(), m(Q, { key: 1 }, [
              X(El, {
                label: "حداقل",
                type: "number",
                step: "any",
                modelValue: i.value[f.key].min,
                "onUpdate:modelValue": (u) => i.value[f.key].min = u
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              X(El, {
                label: "حداکثر",
                type: "number",
                step: "any",
                min: i.value[f.key].min,
                modelValue: i.value[f.key].max,
                "onUpdate:modelValue": (u) => i.value[f.key].max = u
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64))
          ])) : (v(), Se(El, {
            key: 2,
            label: f.label,
            modelValue: i.value[f.key],
            "onUpdate:modelValue": (u) => i.value[f.key] = u
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        x("div", Fu, [
          X(ht, { type: "submit" }, {
            default: pe(() => [...a[1] || (a[1] = [
              me("اعمال فیلتر", -1)
            ])]),
            _: 1
          }),
          X(ht, {
            variant: "ghost",
            onClick: a[0] || (a[0] = (f) => {
              s("apply", {}), l.value = !1;
            })
          }, {
            default: pe(() => [...a[2] || (a[2] = [
              me("پاک کردن همه", -1)
            ])]),
            _: 1
          })
        ])
      ], 32)) : L("", !0)
    ])) : L("", !0);
  }
}, Lu = ["data-view", "data-density"], Nu = { class: "dt-head" }, ju = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, Ku = ["title", "aria-label", "aria-pressed", "onClick"], Hu = {
  key: 0,
  class: "dt-tools dt-primary"
}, Bu = { key: 0 }, zu = ["aria-expanded"], qu = {
  class: "inline-config",
  role: "group",
  "aria-label": "تنظیمات نمایش"
}, Wu = { class: "dt-form" }, Ju = { key: 0 }, Gu = { key: 1 }, Yu = ["checked", "disabled", "onChange"], Xu = ["aria-pressed", "aria-label", "onClick"], Zu = ["disabled", "aria-label", "onClick"], Qu = ["disabled", "aria-label", "onClick"], ec = { key: 2 }, tc = {
  key: 3,
  class: "dt-tools"
}, nc = ["onClick"], lc = {
  key: 4,
  class: "dt-tools dt-selection"
}, sc = {
  key: 5,
  class: "dt-cardtools"
}, ic = { key: 0 }, rc = ["disabled", "checked", "indeterminate"], oc = ["value"], ac = ["onClick"], uc = {
  key: 6,
  class: "dt-records"
}, cc = ["onClick"], fc = { class: "dt-record-top" }, dc = ["type", "name", "aria-label", "checked", "onChange"], hc = { class: "dt-record-title" }, pc = ["aria-expanded", "onClick"], vc = {
  key: 1,
  class: "dt-description"
}, gc = ["aria-label", "aria-busy"], mc = ["aria-label"], bc = {
  key: 0,
  style: { width: "48px" }
}, yc = {
  key: 1,
  style: { width: "48px" }
}, _c = {
  key: 0,
  scope: "col"
}, kc = ["disabled", "checked", "indeterminate"], xc = {
  key: 1,
  class: "ck-hidden"
}, wc = {
  key: 1,
  scope: "col"
}, Sc = ["aria-sort"], Cc = ["onClick", "title"], $c = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], Tc = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, Mc = { key: 0 }, Ec = ["onClick"], Ac = { key: 0 }, Oc = ["type", "name", "aria-label", "checked", "onChange"], Pc = { key: 1 }, Ic = ["aria-label", "aria-expanded", "onClick"], Vc = {
  key: 2,
  class: "dt-actions"
}, Rc = { class: "record-actions" }, Dc = { key: 0 }, Fc = ["colspan"], Uc = { class: "dt-message" }, Lc = {
  key: 9,
  class: "dt-message"
}, Nc = {
  key: 10,
  class: "dt-message"
}, jc = {
  key: 11,
  class: "dt-foot"
}, Kc = {
  key: 0,
  class: "page-size"
}, Hc = ["value"], Bc = { "aria-live": "polite" }, zc = {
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
    const n = e, l = t;
    function s(_, b) {
      var h;
      !_.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((h = window.getSelection()) != null && h.toString()) && l("open", b);
    }
    const i = Vt(e, "selected"), r = te(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...n.features
    })), o = Z(!1), a = al(), f = Z(1), u = Z(n.sizes[0]), p = Z(""), k = Z({}), y = Z([]), P = Z(/* @__PURE__ */ new Set()), E = Z(!1), D = Z(!1), F = di({ rows: [], total: 0 }), Y = Z(!1), H = Z(!1), K = Z(0), ie = te(() => n.loading || Y.value), xe = te(
      () => n.error || (H.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), he = (_) => _.toLocaleString(n.locale), ee = (_) => _[n.rowKey], Ee = te(
      () => n.columns.filter((_) => _.filterable !== !1)
    ), oe = te((_) => {
      const b = {
        locale: n.locale,
        search: r.value.search ? p.value : "",
        sort: r.value.sort ? y.value : [],
        filters: r.value.filters ? { ...k.value } : {}
      };
      return _ && _.search === b.search && _.locale === b.locale && JSON.stringify(_.sort) === JSON.stringify(b.sort) && JSON.stringify(_.filters) === JSON.stringify(b.filters) ? _ : b;
    }), qe = te(() => [...n.sizes].sort((_, b) => _ - b)), Le = te(() => r.value.pagination ? u.value : 0);
    ke(
      [oe, Le],
      () => {
        f.value = 1, P.value.clear();
      },
      { flush: "sync" }
    ), ke(
      () => n.sizes,
      (_) => {
        _.includes(u.value) || (u.value = _[0]);
      }
    ), ke(
      () => r.value.selection,
      () => i.value = []
    ), ke(
      () => r.value.multiSort,
      (_) => {
        _ || (y.value = y.value.slice(0, 1));
      }
    );
    const Ne = te(
      () => n.loadPage ? F.value.rows : Ga(n.rows, n.columns, oe.value)
    ), je = te(
      () => n.loadPage ? F.value.total : Ne.value.length
    ), M = te(
      () => Le.value ? Math.max(1, Math.ceil(je.value / Le.value)) : 1
    );
    ke([f], () => P.value.clear()), ke(M, (_) => {
      f.value > _ && (f.value = _);
    });
    const R = te(
      () => n.loadPage ? Ne.value : Ya(Ne.value, f.value, Le.value)
    );
    ke(R, (_) => l("visible", _), { immediate: !0 }), ke(
      [() => n.loadPage, oe, f, Le, K],
      async ([_, b, h, J], We, zt) => {
        if (Y.value = !1, H.value = !1, !_) return;
        const tt = new AbortController();
        zt(() => tt.abort()), Y.value = !0;
        try {
          const mt = await _(
            {
              ...b,
              sort: JSON.parse(JSON.stringify(b.sort)),
              filters: JSON.parse(JSON.stringify(b.filters)),
              page: h,
              size: J
            },
            tt.signal
          );
          if (tt.signal.aborted) return;
          if (!Array.isArray(mt.rows) || !Number.isSafeInteger(mt.total) || mt.total < 0)
            throw Error("Invalid page");
          F.value = mt, l("loaded", mt.total);
        } catch (mt) {
          tt.signal.aborted || (H.value = !0, l("load-error", mt));
        } finally {
          tt.signal.aborted || (Y.value = !1);
        }
      },
      { immediate: !0 }
    );
    function j() {
      K.value++, l("retry");
    }
    const S = te(() => new Set(i.value)), U = te(
      () => R.value.filter((_) => S.value.has(ee(_))).length
    );
    function B(_) {
      const b = new Set(i.value);
      for (const h of R.value)
        _ ? b.add(ee(h)) : b.delete(ee(h));
      i.value = [...b];
    }
    function we(_, b) {
      const h = ee(_);
      i.value = r.value.selection === "single" ? [h] : b ? [...i.value, h] : i.value.filter((J) => J !== h);
    }
    function Pe(_) {
      P.value.has(_) ? P.value.delete(_) : P.value.add(_);
    }
    const Mt = te(
      () => n.storageKey && r.value.persist ? "ck:table:1:" + n.storageKey : null
    ), Et = Z(!0);
    function Pn() {
      try {
        return Mt.value ? JSON.parse(localStorage.getItem(Mt.value)) : null;
      } catch {
        return Et.value = !1, null;
      }
    }
    const rt = Pn();
    n.sizes.includes(rt == null ? void 0 : rt.size) && (u.value = rt.size);
    const se = Z(dn(n.columns, rt));
    ke(Mt, () => {
      Et.value = !0;
      const _ = Pn();
      se.value = dn(n.columns, _), u.value = n.sizes.includes(_ == null ? void 0 : _.size) ? _.size : n.sizes[0];
    }), ke(
      () => n.columns,
      (_) => se.value = dn(_, se.value)
    );
    const Dt = Z(!1);
    ke(
      [se, u, Dt],
      ([_, b, h]) => {
        if (Mt.value && !h)
          try {
            localStorage.setItem(Mt.value, JSON.stringify({ ..._, size: b })), Et.value = !0;
          } catch {
            Et.value = !1;
          }
      },
      { deep: !0 }
    );
    const Ht = te(
      () => ["density", "hide", "reorder", "pin"].some((_) => r.value[_])
    ), Ie = te(() => new Map(n.columns.map((_) => [_.key, _]))), et = te(() => r.value.pin ? se.value.pin : null), c = te(() => (r.value.reorder ? se.value.order : [...Ie.value.keys()]).filter((b) => !r.value.hide || !se.value.hidden.includes(b)).map((b) => Ie.value.get(b)).sort((b, h) => +(h.key === et.value) - +(b.key === et.value))), d = te(
      () => +!!r.value.selection + +!!r.value.details + +!!r.value.actions
    ), g = te(() => {
      const _ = r.value.reorder ? se.value.order : [...Ie.value.keys()];
      return et.value ? [et.value, ..._.filter((b) => b !== et.value)] : _;
    });
    function T(_, b) {
      const h = [...g.value];
      !h[_ + b] || h[_] === et.value || h[_ + b] === et.value || (h.splice(_ + b, 0, ...h.splice(_, 1)), se.value.order = h);
    }
    function w(_) {
      _.some((b) => Ie.value.has(b)) && (se.value.hidden = se.value.order.filter((b) => !_.includes(b)), se.value.hidden.includes(et.value) && (se.value.pin = null));
    }
    function C() {
      se.value = dn(n.columns), u.value = n.sizes[0];
    }
    function V(_, b) {
      const h = se.value.order;
      h.splice(_ + b, 0, ...h.splice(_, 1));
    }
    function A(_) {
      return r.value.resize ? se.value.widths[_.key] : _.width || 150;
    }
    function O(_, b) {
      se.value.widths[_.key] = Math.max(100, Math.min(600, b));
    }
    function $(_) {
      return getComputedStyle(_).direction === "rtl";
    }
    function q(_, b) {
      const h = _.currentTarget, J = $(h) ? -1 : 1, We = A(b), zt = _.clientX;
      h.setPointerCapture(_.pointerId), Dt.value = !0, h.onpointermove = (tt) => O(b, We + J * (tt.clientX - zt)), h.onlostpointercapture = () => {
        h.onpointermove = null, Dt.value = !1;
      };
    }
    function I(_) {
      return oe.value.sort.find((b) => b.key === _.key);
    }
    function z() {
      y.value = [];
    }
    function G(_, b) {
      y.value = Xa(
        y.value,
        _.key,
        r.value.multiSort && (b.shiftKey || o.value)
      );
    }
    function re() {
      const _ = Za(
        n.loadPage ? R.value : Ne.value,
        c.value.filter((h) => h.exportable !== !1)
      ), b = document.createElement("a");
      b.href = URL.createObjectURL(
        new Blob([_], { type: "text/csv;charset=utf-8" })
      ), b.download = n.title + ".csv", b.click(), setTimeout(() => URL.revokeObjectURL(b.href), 1e3);
    }
    const de = Z(), ae = Z(!1), Te = Z(""), ye = Z(!1), Ke = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, Me = te(
      () => n.views.includes(Te.value) ? Te.value : ae.value && n.views.includes("cards") ? "cards" : n.views[0] || "table"
    );
    let ot;
    cl(() => {
      n.views.length > 1 && (ot = new ResizeObserver(
        ([_]) => ae.value = _.contentRect.width < 580
      ), ot.observe(de.value));
    }), an(() => ot == null ? void 0 : ot.disconnect());
    const Bt = te(() => n.imageKey && r.value.images !== !1), $e = Z("");
    return (_, b) => (v(), m("section", {
      ref_key: "host",
      ref: de,
      class: Ye(["dt", { "dt-more": ye.value }]),
      "data-view": Me.value,
      "data-density": r.value.density ? se.value.density : "normal"
    }, [
      x("div", Nu, [
        x("h2", null, [
          me(N(e.title) + " ", 1),
          x("small", null, N(he(je.value)), 1)
        ]),
        e.views.length > 1 ? (v(), m("div", ju, [
          (v(!0), m(Q, null, be(e.views, (h) => (v(), m("button", {
            type: "button",
            key: h,
            title: Ke[h][0],
            "aria-label": Ke[h][0],
            "aria-pressed": Me.value === h,
            onClick: (J) => Te.value = h
          }, [
            X(Be, {
              name: Ke[h][1],
              size: 17
            }, null, 8, ["name"]),
            x("span", null, N(Ke[h][0]), 1)
          ], 8, Ku))), 128))
        ])) : L("", !0),
        r.value.sort && r.value.multiSort && Me.value === "table" ? _e(_.$slots, "sortTools", {
          key: 1,
          clear: z,
          orders: oe.value.sort
        }) : L("", !0),
        _e(_.$slots, "toolbar")
      ]),
      r.value.search || r.value.filters || Ht.value || r.value.csv || r.value.multiSort && r.value.sort ? (v(), m("div", Hu, [
        r.value.search ? (v(), Se(tu, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: p.value,
          "onUpdate:modelValue": b[0] || (b[0] = (h) => p.value = h),
          label: "جست‌وجو در " + e.title
        }, {
          default: pe(() => [
            X(Be, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["clear-label", "delay", "modelValue", "label"])) : L("", !0),
        r.value.filters ? (v(), Se(ht, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": D.value,
          onClick: b[1] || (b[1] = (h) => {
            D.value = !D.value, E.value = !1, ye.value = !1;
          })
        }, {
          default: pe(() => [
            X(Be, {
              name: "funnel",
              size: 16
            }),
            b[19] || (b[19] = me("فیلتر ", -1)),
            Object.keys(k.value).length ? (v(), m("span", Bu, N(he(Object.keys(k.value).length)), 1)) : L("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : L("", !0),
        Ht.value || r.value.csv || r.value.sort && r.value.multiSort ? (v(), m("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": ye.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: b[2] || (b[2] = (h) => {
            ye.value = !ye.value, E.value = !1, D.value = !1;
          })
        }, [
          X(Be, { name: "ellipsis" })
        ], 8, zu)) : L("", !0),
        r.value.sort && r.value.multiSort && !_.$slots.sortTools ? nt((v(), Se(ht, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": o.value,
          size: "sm",
          variant: o.value ? "soft" : "outline",
          onClick: b[3] || (b[3] = (h) => o.value = !o.value)
        }, {
          default: pe(() => [
            X(Be, {
              name: "list-filter",
              size: 16
            }),
            b[20] || (b[20] = me("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [Kn, ye.value]
        ]) : L("", !0),
        Ht.value ? nt((v(), Se(ht, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": E.value,
          onClick: b[4] || (b[4] = (h) => {
            E.value = !E.value, D.value = !1;
          })
        }, {
          default: pe(() => [
            X(Be, {
              name: "sliders-horizontal",
              size: 16
            }),
            b[21] || (b[21] = me("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [Kn, ye.value]
        ]) : L("", !0),
        r.value.csv ? nt((v(), Se(ht, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: ie.value || !!xe.value || !R.value.length,
          onClick: re
        }, {
          default: pe(() => [
            X(Be, {
              name: "download",
              size: 16
            }),
            me(N(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [Kn, ye.value]
        ]) : L("", !0)
      ])) : L("", !0),
      r.value.filters ? (v(), Se(Uu, {
        key: 1,
        modelValue: D.value,
        "onUpdate:modelValue": b[5] || (b[5] = (h) => D.value = h),
        columns: Ee.value,
        filters: k.value,
        onApply: b[6] || (b[6] = (h) => k.value = h)
      }, null, 8, ["modelValue", "columns", "filters"])) : L("", !0),
      E.value ? _e(_.$slots, "displaySettings", {
        key: 2,
        pinned: et.value,
        ordered: g.value,
        shown: c.value.map((h) => h.key),
        choose: w,
        prefs: se.value,
        features: r.value,
        move: T,
        reset: C,
        saved: Et.value,
        close: () => E.value = !1
      }, () => [
        x("div", qu, [
          x("div", Wu, [
            r.value.density ? (v(), m("label", Ju, [
              b[23] || (b[23] = me("تراکم ردیف‌ها ", -1)),
              X(nn, null, {
                default: pe(() => [
                  nt(x("select", {
                    "onUpdate:modelValue": b[7] || (b[7] = (h) => se.value.density = h)
                  }, [...b[22] || (b[22] = [
                    x("option", { value: "compact" }, "فشرده", -1),
                    x("option", { value: "normal" }, "معمولی", -1),
                    x("option", { value: "comfortable" }, "باز", -1)
                  ])], 512), [
                    [_n, se.value.density]
                  ])
                ]),
                _: 1
              })
            ])) : L("", !0),
            r.value.pin ? (v(), m("p", Gu, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : L("", !0),
            (v(!0), m(Q, null, be(se.value.order, (h, J) => {
              var We, zt;
              return v(), m("div", {
                class: "dt-config",
                key: h
              }, [
                x("label", null, [
                  r.value.hide ? (v(), m("input", {
                    key: 0,
                    type: "checkbox",
                    checked: !se.value.hidden.includes(h),
                    disabled: c.value.length === 1 && c.value[0].key === h,
                    onChange: (tt) => se.value.hidden = tt.target.checked ? se.value.hidden.filter((mt) => mt !== h) : [...se.value.hidden, h]
                  }, null, 40, Yu)) : L("", !0),
                  me(N((We = Ie.value.get(h)) == null ? void 0 : We.label), 1)
                ]),
                r.value.pin ? (v(), m("button", {
                  key: 0,
                  type: "button",
                  "aria-pressed": se.value.pin === h,
                  "aria-label": "ثابت کردن " + ((zt = Ie.value.get(h)) == null ? void 0 : zt.label),
                  onClick: (tt) => se.value.pin = se.value.pin === h ? null : h
                }, N(se.value.pin === h ? "آزاد" : "ثابت"), 9, Xu)) : L("", !0),
                r.value.reorder ? (v(), m(Q, { key: 1 }, [
                  x("button", {
                    type: "button",
                    disabled: J === 0,
                    "aria-label": "بالا " + h,
                    onClick: (tt) => V(J, -1)
                  }, " ↑", 8, Zu),
                  x("button", {
                    type: "button",
                    disabled: J === se.value.order.length - 1,
                    "aria-label": "پایین " + h,
                    onClick: (tt) => V(J, 1)
                  }, " ↓ ", 8, Qu)
                ], 64)) : L("", !0)
              ]);
            }), 128)),
            Et.value ? L("", !0) : (v(), m("p", ec, "ذخیرهٔ محلی در دسترس نیست.")),
            X(ht, {
              variant: "outline",
              onClick: b[8] || (b[8] = (h) => {
                se.value = le(dn)(n.columns), u.value = e.sizes[0];
              })
            }, {
              default: pe(() => [...b[24] || (b[24] = [
                me("بازنشانی نمایش", -1)
              ])]),
              _: 1
            }),
            X(ht, {
              onClick: b[9] || (b[9] = (h) => E.value = !1)
            }, {
              default: pe(() => [...b[25] || (b[25] = [
                me("پایان", -1)
              ])]),
              _: 1
            })
          ])
        ])
      ]) : L("", !0),
      Object.keys(oe.value.filters).length ? (v(), m("div", tc, [
        (v(!0), m(Q, null, be(Object.keys(oe.value.filters), (h) => {
          var J;
          return v(), m("button", {
            type: "button",
            class: "pill",
            key: h,
            onClick: (We) => delete k.value[h]
          }, N((J = Ie.value.get(h)) == null ? void 0 : J.label) + " × ", 9, nc);
        }), 128))
      ])) : L("", !0),
      i.value.length && r.value.selection ? (v(), m("div", lc, [
        x("strong", null, N(he(i.value.length)) + " انتخاب", 1),
        r.value.bulk && !ie.value && !xe.value ? _e(_.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : L("", !0),
        x("button", {
          type: "button",
          onClick: b[10] || (b[10] = (h) => i.value = [])
        }, "لغو انتخاب")
      ])) : L("", !0),
      Me.value !== "table" ? (v(), m("div", sc, [
        r.value.selection === "multiple" ? (v(), m("label", ic, [
          x("input", {
            type: "checkbox",
            disabled: ie.value || !!xe.value || !R.value.length,
            checked: !!R.value.length && U.value === R.value.length,
            indeterminate: U.value > 0 && U.value < R.value.length,
            onChange: b[11] || (b[11] = (h) => B(h.target.checked))
          }, null, 40, rc),
          b[26] || (b[26] = me(" انتخاب صفحه", -1))
        ])) : L("", !0),
        r.value.sort ? (v(), Se(nn, { key: 1 }, {
          default: pe(() => [
            nt(x("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": b[12] || (b[12] = (h) => $e.value = h),
              onChange: b[13] || (b[13] = (h) => {
                $e.value ? G(Ie.value.get($e.value), h) : y.value = [], $e.value = "";
              })
            }, [
              b[27] || (b[27] = x("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (v(!0), m(Q, null, be(c.value.filter((h) => h.sortable !== !1), (h) => (v(), m("option", {
                key: h.key,
                value: h.key
              }, N(h.label) + " " + N(I(h) ? I(h).desc ? "↓" : "↑" : ""), 9, oc))), 128))
            ], 544), [
              [_n, $e.value]
            ])
          ]),
          _: 1
        })) : L("", !0),
        (v(!0), m(Q, null, be(oe.value.sort, (h) => (v(), m("button", {
          key: h.key,
          type: "button",
          class: "pill",
          onClick: (J) => G(Ie.value.get(h.key), J)
        }, N(Ie.value.get(h.key).label) + " " + N(h.desc ? "↓" : "↑"), 9, ac))), 128)),
        oe.value.sort.length ? (v(), m("button", {
          key: 2,
          type: "button",
          onClick: b[14] || (b[14] = (h) => y.value = [])
        }, " پاک کردن ترتیب ")) : L("", !0)
      ])) : L("", !0),
      Me.value !== "table" && !ie.value && !xe.value && R.value.length ? (v(), m("div", uc, [
        (v(!0), m(Q, null, be(R.value, (h) => (v(), m("article", {
          onClick: (J) => s(J, h),
          key: ee(h),
          class: Ye({ "dt-chosen": S.value.has(ee(h)) })
        }, [
          x("div", fc, [
            r.value.selection ? (v(), m("input", {
              key: 0,
              type: r.value.selection === "single" ? "radio" : "checkbox",
              name: le(a),
              "aria-label": "انتخاب " + ee(h),
              checked: S.value.has(ee(h)),
              onChange: (J) => we(h, J.target.checked)
            }, null, 40, dc)) : L("", !0),
            Bt.value ? (v(), Se(Ns, {
              key: 1,
              src: h[e.imageKey],
              alt: h[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : L("", !0),
            x("div", hc, [
              _e(_.$slots, "heading", { row: h }, () => [
                x("bdi", null, N(h[c.value[0].key]), 1)
              ])
            ]),
            r.value.actions ? _e(_.$slots, "actions", {
              key: 2,
              row: h
            }) : L("", !0)
          ]),
          x("dl", null, [
            (v(!0), m(Q, null, be(c.value.slice(1), (J) => (v(), m("div", {
              key: J.key
            }, [
              x("dt", null, N(J.label), 1),
              x("dd", null, [
                _e(_.$slots, "cell-" + J.key, {
                  row: h,
                  value: h[J.key]
                }, () => [
                  x("bdi", null, N(J.format ? J.format(h[J.key]) : h[J.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          r.value.details ? (v(), m("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": P.value.has(ee(h)),
            onClick: (J) => Pe(ee(h))
          }, [
            me(N(P.value.has(ee(h)) ? "بستن جزئیات" : "جزئیات"), 1),
            X(Be, {
              name: "chevron-down",
              size: 15
            })
          ], 8, pc)) : L("", !0),
          r.value.details && P.value.has(ee(h)) ? (v(), m("div", vc, [
            _e(_.$slots, "details", { row: h })
          ])) : L("", !0)
        ], 10, cc))), 128))
      ])) : L("", !0),
      Me.value === "table" ? (v(), m("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": ie.value
      }, [
        x("table", {
          "aria-label": e.title,
          class: Ye({ "dt-sticky": r.value.sticky }),
          style: Xt({
            width: c.value.reduce((h, J) => h + A(J), d.value * 48 + (r.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          x("colgroup", null, [
            r.value.selection ? (v(), m("col", bc)) : L("", !0),
            r.value.details ? (v(), m("col", yc)) : L("", !0),
            (v(!0), m(Q, null, be(c.value, (h) => (v(), m("col", {
              key: h.key,
              style: Xt({ width: A(h) + "px" })
            }, null, 4))), 128)),
            r.value.actions ? (v(), m("col", {
              key: 2,
              style: Xt({ width: e.actionWidth + "px" })
            }, null, 4)) : L("", !0)
          ]),
          x("thead", null, [
            x("tr", null, [
              r.value.selection ? (v(), m("th", _c, [
                r.value.selection === "multiple" ? (v(), m("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: ie.value || !!xe.value || !R.value.length,
                  checked: !!R.value.length && U.value === R.value.length,
                  indeterminate: U.value > 0 && U.value < R.value.length,
                  onChange: b[15] || (b[15] = (h) => B(h.target.checked))
                }, null, 40, kc)) : (v(), m("span", xc, "انتخاب"))
              ])) : L("", !0),
              r.value.details ? (v(), m("th", wc, [...b[28] || (b[28] = [
                x("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : L("", !0),
              (v(!0), m(Q, null, be(c.value, (h) => {
                var J;
                return v(), m("th", {
                  key: h.key,
                  scope: "col",
                  class: Ye({ "dt-pin": et.value === h.key }),
                  "aria-sort": I(h) && ((J = oe.value.sort[0]) == null ? void 0 : J.key) === h.key ? I(h).desc ? "descending" : "ascending" : void 0
                }, [
                  r.value.sort && h.sortable !== !1 ? (v(), m("button", {
                    key: 0,
                    type: "button",
                    onClick: (We) => G(h, We),
                    title: r.value.multiSort ? "با Shift چند ستون را مرتب کنید" : h.label
                  }, [
                    _e(_.$slots, "sortLabel", {
                      column: h,
                      order: I(h),
                      rank: oe.value.sort.indexOf(I(h)) + 1,
                      multi: o.value && r.value.multiSort
                    }, () => [
                      me(N(h.label) + " ", 1),
                      x("span", null, N(I(h) ? I(h).desc ? "↓" : "↑" : "") + N(I(h) && y.value.length > 1 ? he(y.value.indexOf(I(h)) + 1) : ""), 1)
                    ])
                  ], 8, Cc)) : (v(), m(Q, { key: 1 }, [
                    me(N(h.label), 1)
                  ], 64)),
                  r.value.resize && h.resizable !== !1 ? (v(), m("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + h.label,
                    "aria-valuenow": A(h),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: it((We) => q(We, h), ["prevent"]),
                    onKeydown: [
                      rn(it((We) => O(h, A(h) + ($(We.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      rn(it((We) => O(h, A(h) + ($(We.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, $c)) : L("", !0)
                ], 10, Sc);
              }), 128)),
              r.value.actions ? (v(), m("th", Tc, [...b[29] || (b[29] = [
                x("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : L("", !0)
            ])
          ]),
          !ie.value && !xe.value ? (v(), m("tbody", Mc, [
            (v(!0), m(Q, null, be(R.value, (h) => (v(), m(Q, {
              key: ee(h)
            }, [
              x("tr", {
                onClick: (J) => s(J, h),
                class: Ye({ "dt-chosen": S.value.has(ee(h)) })
              }, [
                r.value.selection ? (v(), m("td", Ac, [
                  x("input", {
                    type: r.value.selection === "single" ? "radio" : "checkbox",
                    name: le(a),
                    "aria-label": "انتخاب " + ee(h),
                    checked: S.value.has(ee(h)),
                    onChange: (J) => we(h, J.target.checked)
                  }, null, 40, Oc)
                ])) : L("", !0),
                r.value.details ? (v(), m("td", Pc, [
                  x("button", {
                    type: "button",
                    "aria-label": "جزئیات " + ee(h),
                    "aria-expanded": P.value.has(ee(h)),
                    onClick: (J) => Pe(ee(h))
                  }, [
                    X(Be, {
                      name: P.value.has(ee(h)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, Ic)
                ])) : L("", !0),
                (v(!0), m(Q, null, be(c.value, (J) => (v(), m("td", {
                  key: J.key,
                  class: Ye({ "dt-pin": et.value === J.key })
                }, [
                  Bt.value && J.key === c.value[0].key ? (v(), Se(Ns, {
                    key: 0,
                    src: h[e.imageKey],
                    alt: h[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : L("", !0),
                  _e(_.$slots, "cell-" + J.key, {
                    row: h,
                    value: h[J.key]
                  }, () => [
                    x("bdi", null, N(J.format ? J.format(h[J.key]) : h[J.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                r.value.actions ? (v(), m("td", Vc, [
                  x("div", Rc, [
                    _e(_.$slots, "actions", { row: h })
                  ])
                ])) : L("", !0)
              ], 10, Ec),
              r.value.details && P.value.has(ee(h)) ? (v(), m("tr", Dc, [
                x("td", {
                  colspan: c.value.length + d.value
                }, [
                  _e(_.$slots, "details", { row: h })
                ], 8, Fc)
              ])) : L("", !0)
            ], 64))), 128))
          ])) : L("", !0),
          ie.value ? _e(_.$slots, "loadingRows", {
            key: 1,
            columns: c.value,
            features: r.value,
            size: u.value
          }) : L("", !0)
        ], 14, mc)
      ], 8, gc)) : L("", !0),
      ie.value ? _e(_.$slots, "loading", {
        key: 8,
        view: Me.value,
        columns: c.value,
        features: r.value,
        photo: Bt.value,
        size: u.value
      }, () => [
        x("div", Uc, [
          X(le(jl), { skeleton: "" }),
          X(le(jl))
        ])
      ]) : xe.value ? (v(), m("div", Lc, [
        _e(_.$slots, "failure", {
          error: xe.value,
          retry: j
        }, () => [
          X(le(as), { tone: "danger" }, {
            default: pe(() => [
              me(N(xe.value), 1)
            ]),
            _: 1
          }),
          X(ht, {
            size: "sm",
            onClick: j
          }, {
            default: pe(() => [...b[30] || (b[30] = [
              me("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : R.value.length ? L("", !0) : (v(), m("div", Nc, [
        X(le(Xi), { title: "نتیجه‌ای پیدا نشد" }, {
          default: pe(() => [
            p.value || Object.keys(oe.value.filters).length ? (v(), Se(ht, {
              key: 0,
              variant: "soft",
              onClick: b[16] || (b[16] = (h) => {
                k.value = {}, p.value = "";
              })
            }, {
              default: pe(() => [
                me(N(p.value && !Object.keys(oe.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : L("", !0)
          ]),
          _: 1
        })
      ])),
      r.value.pagination ? (v(), m("div", jc, [
        r.value.size ? (v(), m("label", Kc, [
          b[31] || (b[31] = me("ردیف ", -1)),
          X(nn, null, {
            default: pe(() => [
              nt(x("select", {
                "onUpdate:modelValue": b[17] || (b[17] = (h) => u.value = h),
                "aria-label": "تعداد ردیف"
              }, [
                (v(!0), m(Q, null, be(qe.value, (h) => (v(), m("option", {
                  key: h,
                  value: h
                }, N(he(h)), 9, Hc))), 128))
              ], 512), [
                [_n, u.value]
              ])
            ]),
            _: 1
          })
        ])) : L("", !0),
        x("span", Bc, N(he(je.value ? (f.value - 1) * u.value + 1 : 0)) + " تا " + N(he(Math.min(f.value * u.value, je.value))) + " از " + N(he(je.value)), 1),
        M.value > 1 ? (v(), Se(le(us), {
          key: 1,
          total: M.value,
          modelValue: f.value,
          "onUpdate:modelValue": b[18] || (b[18] = (h) => f.value = h),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : L("", !0)
      ])) : L("", !0)
    ], 10, Lu));
  }
}, tr = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [l, s] of t)
    n[l] = s;
  return n;
}, qc = { class: "member-name" }, Wc = { "aria-hidden": "true" }, Jc = { dir: "ltr" }, Gc = { dir: "ltr" }, Yc = {
  __name: "users",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (o, a) => t ? o : a, l = {
      pending: { label: n("در انتظار تأیید", "Pending"), tone: "warning" },
      active: { label: n("فعال", "Active"), tone: "success" },
      disabled: { label: n("غیرفعال", "Disabled"), tone: "danger" }
    }, s = Z([]), i = te(() => [
      {
        key: "name",
        label: n("نام و نام خانوادگی", "Full name"),
        filterable: !1,
        width: 175
      },
      { key: "email", label: n("ایمیل", "Email"), filterable: !1, width: 210 },
      { key: "phone", label: n("همراه", "Phone"), filterable: !1, width: 120 },
      { key: "role", label: n("نقش", "Role"), options: s.value, width: 140 },
      {
        key: "status",
        label: n("وضعیت", "Status"),
        options: Object.entries(l).map(([o, { label: a }]) => ({
          value: o,
          label: a
        })),
        width: 130
      }
    ]);
    async function r({ page: o, size: a, search: f, sort: u, filters: p }, k) {
      const y = new URLSearchParams({ page: o, size: a, search: f });
      for (const { key: D, desc: F } of u)
        y.append("sort", (F ? "-" : "") + D);
      for (const D of ["status", "role"])
        for (const F of p[D] ?? []) y.append(D, F);
      const P = await fetch("/admin/api/modules/users/members?" + y, {
        signal: k
      });
      if (!P.ok) throw Error(String(P.status));
      const E = await P.json();
      return k.aborted || (s.value = E.roles), E;
    }
    return (o, a) => (v(), Se(zc, {
      class: "users-directory",
      title: n("کاربران", "Users"),
      locale: t ? "fa" : "en",
      columns: i.value,
      features: { filters: !0 },
      "load-page": r
    }, {
      "cell-name": pe(({ row: f }) => [
        x("span", qc, [
          x("span", Wc, N(Array.from(f.name || f.email)[0]), 1),
          x("bdi", null, N(f.name || f.email), 1)
        ])
      ]),
      "cell-email": pe(({ value: f }) => [
        x("bdi", Jc, N(f), 1)
      ]),
      "cell-phone": pe(({ value: f }) => [
        x("bdi", Gc, N(f || "—"), 1)
      ]),
      "cell-status": pe(({ value: f }) => [
        X(le(os), {
          tone: l[f].tone
        }, {
          default: pe(() => [
            me(N(l[f].label), 1)
          ]),
          _: 2
        }, 1032, ["tone"])
      ]),
      _: 1
    }, 8, ["title", "locale", "columns"]));
  }
}, Xc = /* @__PURE__ */ tr(Yc, [["__scopeId", "data-v-9e3e03dd"]]), Zc = { class: "between" }, Qc = { class: "row" }, ef = ["href"], tf = { class: "row" }, nf = ["aria-label", "aria-pressed"], lf = { class: "between catalog-top" }, sf = { key: 0 }, rf = ["aria-label", "aria-expanded"], of = {
  __name: "Frame",
  props: /* @__PURE__ */ ct({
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
  emits: /* @__PURE__ */ ct(["toggle"], ["update:dark", "update:rail"]),
  setup(e) {
    const t = Vt(e, "dark"), n = Vt(e, "rail");
    return (l, s) => (v(), m(Q, null, [
      x("header", null, [
        x("div", Zc, [
          x("div", Qc, [
            x("a", {
              class: "brand",
              href: e.home
            }, N(e.brand), 9, ef),
            s[2] || (s[2] = x("span", { class: "divider" }, null, -1)),
            x("strong", null, N(e.title), 1),
            _e(l.$slots, "version")
          ]),
          x("div", tf, [
            _e(l.$slots, "actions"),
            x("button", {
              class: "icon outline",
              "aria-label": t.value ? e.lightLabel : e.darkLabel,
              "aria-pressed": t.value,
              onClick: s[0] || (s[0] = (i) => t.value = !t.value)
            }, [
              X(Be, {
                name: t.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ], 8, nf)
          ])
        ])
      ]),
      x("div", {
        class: Ye(["layout", { rail: n.value }])
      }, [
        x("aside", null, [
          x("div", lf, [
            n.value ? L("", !0) : (v(), m("b", sf, N(e.menu), 1)),
            x("button", {
              "aria-label": n.value ? e.expandLabel : e.collapseLabel,
              "aria-expanded": !n.value,
              onClick: s[1] || (s[1] = (i) => {
                n.value = !n.value, l.$emit("toggle");
              })
            }, [
              X(Be, {
                name: "panel-right",
                size: 18
              })
            ], 8, rf)
          ]),
          _e(l.$slots, "navigation")
        ]),
        x("main", null, [
          _e(l.$slots, "default")
        ])
      ], 2)
    ], 64));
  }
}, af = {
  key: 0,
  role: "alert"
}, uf = ["disabled"], cf = ["aria-current", "aria-label", "title"], ff = { key: 0 }, df = { key: 0 }, hf = ["href", "aria-current", "title", "aria-label"], pf = { key: 0 }, vf = { class: "heading" }, gf = ["href"], mf = {
  __name: "Panel",
  setup(e) {
    const t = document.documentElement.lang === "fa", n = (D, F) => t ? D : F, l = n("پیشخوان", "Dashboard"), s = /* @__PURE__ */ Object.assign({
      "./modules/users/pages/users.vue": Xc
    }), i = Array.from(
      document.querySelectorAll("template[data-page]"),
      ({ dataset: D }) => ({
        ...D,
        component: s["./modules/" + D.module + "/pages/" + D.page + ".vue"]
      })
    ).filter((D) => D.component), r = [...new Set(i.map((D) => D.group))], o = Z(location.hash.slice(1)), a = () => {
      o.value = location.hash.slice(1);
    };
    window.addEventListener("hashchange", a), an(() => window.removeEventListener("hashchange", a));
    const f = te(
      () => i.find((D) => D.page === o.value)
    ), u = te(() => {
      var D;
      return ((D = f.value) == null ? void 0 : D.title) ?? l;
    }), p = Z(localStorage.getItem("admin-theme") === "dark"), k = Z(!1), y = Z(!1), P = Z(!1);
    Ao(() => {
      document.body.classList.toggle("dark", p.value), localStorage.setItem("admin-theme", p.value ? "dark" : "light");
    });
    async function E() {
      y.value = !0, P.value = !1;
      try {
        if ((await fetch("/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
          body: "{}"
        })).status === 204) return location.replace("/admin");
      } catch {
      }
      P.value = !0, y.value = !1;
    }
    return (D, F) => (v(), Se(of, {
      dark: p.value,
      "onUpdate:dark": F[0] || (F[0] = (Y) => p.value = Y),
      rail: k.value,
      "onUpdate:rail": F[1] || (F[1] = (Y) => k.value = Y),
      home: "/admin",
      brand: n("کاروانک", "Carvanak"),
      title: n("پنل مدیریت", "Administration"),
      menu: n("فهرست مدیریت", "Navigation"),
      "light-label": n("حالت روشن", "Light mode"),
      "dark-label": n("حالت تاریک", "Dark mode"),
      "expand-label": n("باز کردن فهرست", "Expand navigation"),
      "collapse-label": n("جمع کردن فهرست", "Collapse navigation")
    }, {
      actions: pe(() => [
        P.value ? (v(), m("span", af, N(n("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again.")), 1)) : L("", !0),
        x("button", {
          type: "button",
          class: "guide sign-out",
          disabled: y.value,
          onClick: E
        }, [
          X(Be, { name: "log-out" }),
          me(N(n("خروج", "Sign out")), 1)
        ], 8, uf)
      ]),
      navigation: pe(() => [
        x("nav", {
          class: Ye(k.value ? "mini-nav" : "catalog-nav")
        }, [
          x("a", {
            href: "/admin",
            "aria-current": f.value ? void 0 : "page",
            "aria-label": le(l),
            title: le(l)
          }, [
            X(Be, {
              name: "layout-dashboard",
              size: 17
            }),
            k.value ? L("", !0) : (v(), m("span", ff, N(le(l)), 1))
          ], 8, cf),
          (v(), m(Q, null, be(r, (Y) => (v(), m(Q, { key: Y }, [
            k.value ? L("", !0) : (v(), m("h3", df, N(Y), 1)),
            (v(!0), m(Q, null, be(le(i).filter((H) => H.group === Y), (H) => (v(), m("a", {
              key: H.page,
              href: "#" + H.page,
              "aria-current": f.value === H ? "page" : void 0,
              title: H.title,
              "aria-label": H.title
            }, [
              X(Be, {
                name: H.icon,
                size: 17
              }, null, 8, ["name"]),
              k.value ? L("", !0) : (v(), m("span", pf, N(H.title), 1))
            ], 8, hf))), 128))
          ], 64))), 64))
        ], 2)
      ]),
      default: pe(() => [
        x("div", vf, [
          x("h1", null, N(u.value), 1)
        ]),
        X(le(Zi), {
          label: n("مسیر صفحه", "Breadcrumb"),
          items: [
            { text: n("پنل مدیریت", "Administration"), href: "/admin" },
            { text: u.value }
          ]
        }, null, 8, ["label", "items"]),
        f.value ? (v(), m(Q, { key: 0 }, [
          x("a", {
            class: "guide",
            href: "/admin/docs/" + f.value.module + (p.value ? "?mode=dark" : "")
          }, "Scalar", 8, gf),
          (v(), Se(ro(f.value.component), {
            key: f.value.page
          }))
        ], 64)) : L("", !0)
      ]),
      _: 1
    }, 8, ["dark", "rail", "brand", "title", "menu", "light-label", "dark-label", "expand-label", "collapse-label"]));
  }
}, bf = /* @__PURE__ */ tr(mf, [["__scopeId", "data-v-473129e1"]]);
Ta(bf).mount("#lab");
