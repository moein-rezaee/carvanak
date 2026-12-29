/**
* @vue/shared v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Bn(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const l of e.split(",")) t[l] = 1;
  return (l) => l in t;
}
const fe = {}, Gt = [], vt = () => {
}, Bs = () => !1, nn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), zn = (e) => e.startsWith("onUpdate:"), Ne = Object.assign, qn = (e, t) => {
  const l = e.indexOf(t);
  l > -1 && e.splice(l, 1);
}, no = Object.prototype.hasOwnProperty, he = (e, t) => no.call(e, t), G = Array.isArray, Yt = (e) => El(e) === "[object Map]", rl = (e) => El(e) === "[object Set]", cs = (e) => El(e) === "[object Date]", ne = (e) => typeof e == "function", Ce = (e) => typeof e == "string", ft = (e) => typeof e == "symbol", me = (e) => e !== null && typeof e == "object", zs = (e) => (me(e) || ne(e)) && ne(e.then) && ne(e.catch), qs = Object.prototype.toString, El = (e) => qs.call(e), so = (e) => El(e).slice(8, -1), Ws = (e) => El(e) === "[object Object]", Wn = (e) => Ce(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, pl = /* @__PURE__ */ Bn(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), sn = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((l) => t[l] || (t[l] = e(l)));
}, io = /-\w/g, tt = sn(
  (e) => e.replace(io, (t) => t.slice(1).toUpperCase())
), oo = /\B([A-Z])/g, Tt = sn(
  (e) => e.replace(oo, "-$1").toLowerCase()
), on = sn((e) => e.charAt(0).toUpperCase() + e.slice(1)), yn = sn(
  (e) => e ? `on${on(e)}` : ""
), Xe = (e, t) => !Object.is(e, t), Nl = (e, ...t) => {
  for (let l = 0; l < e.length; l++)
    e[l](...t);
}, Js = (e, t, l, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: l
  });
}, zl = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let fs;
const rn = () => fs || (fs = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Xt(e) {
  if (G(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
      const n = e[l], s = Ce(n) ? co(n) : Xt(n);
      if (s)
        for (const i in s)
          t[i] = s[i];
    }
    return t;
  } else if (Ce(e) || me(e))
    return e;
}
const ro = /;(?![^(]*\))/g, ao = /:([^]+)/, uo = /\/\*[^]*?\*\//g;
function co(e) {
  const t = {};
  return e.replace(uo, "").split(ro).forEach((l) => {
    if (l) {
      const n = l.split(ao);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function qe(e) {
  let t = "";
  if (Ce(e))
    t = e;
  else if (G(e))
    for (let l = 0; l < e.length; l++) {
      const n = qe(e[l]);
      n && (t += n + " ");
    }
  else if (me(e))
    for (const l in e)
      e[l] && (t += l + " ");
  return t.trim();
}
const fo = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", ho = /* @__PURE__ */ Bn(fo);
function Gs(e) {
  return !!e || e === "";
}
function po(e, t) {
  if (e.length !== t.length) return !1;
  let l = !0;
  for (let n = 0; l && n < e.length; n++)
    l = Kt(e[n], t[n]);
  return l;
}
function Kt(e, t) {
  if (e === t) return !0;
  let l = cs(e), n = cs(t);
  if (l || n)
    return l && n ? e.getTime() === t.getTime() : !1;
  if (l = ft(e), n = ft(t), l || n)
    return e === t;
  if (l = G(e), n = G(t), l || n)
    return l && n ? po(e, t) : !1;
  if (l = me(e), n = me(t), l || n) {
    if (!l || !n)
      return !1;
    const s = Object.keys(e).length, i = Object.keys(t).length;
    if (s !== i)
      return !1;
    for (const o in e) {
      const r = e.hasOwnProperty(o), a = t.hasOwnProperty(o);
      if (r && !a || !r && a || !Kt(e[o], t[o]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function Jn(e, t) {
  return e.findIndex((l) => Kt(l, t));
}
const Ys = (e) => !!(e && e.__v_isRef === !0), N = (e) => Ce(e) ? e : e == null ? "" : G(e) || me(e) && (e.toString === qs || !ne(e.toString)) ? Ys(e) ? N(e.value) : JSON.stringify(e, Xs, 2) : String(e), Xs = (e, t) => Ys(t) ? Xs(e, t.value) : Yt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (l, [n, s], i) => (l[_n(n, i) + " =>"] = s, l),
    {}
  )
} : rl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((l) => _n(l))
} : ft(t) ? _n(t) : me(t) && !G(t) && !Ws(t) ? String(t) : t, _n = (e, t = "") => {
  var l;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    ft(e) ? `Symbol(${(l = e.description) != null ? l : t})` : e
  );
};
/**
* @vue/reactivity v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ye;
class vo {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = Ye, !t && Ye && (this.index = (Ye.scopes || (Ye.scopes = [])).push(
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
      const l = Ye;
      try {
        return Ye = this, t();
      } finally {
        Ye = l;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Ye, Ye = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (Ye = this.prevScope, this.prevScope = void 0);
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
        const s = this.parent.scopes.pop();
        s && s !== this && (this.parent.scopes[this.index] = s, s.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function mo() {
  return Ye;
}
let ge;
const kn = /* @__PURE__ */ new WeakSet();
class Zs {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Ye && Ye.active && Ye.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, kn.has(this) && (kn.delete(this), this.trigger()));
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
    const t = ge, l = ct;
    ge = this, ct = !0;
    try {
      return this.fn();
    } finally {
      li(this), ge = t, ct = l, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Xn(t);
      this.deps = this.depsTail = void 0, ds(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? kn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    An(this) && this.run();
  }
  get dirty() {
    return An(this);
  }
}
let Qs = 0, vl, ml;
function ei(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = ml, ml = e;
    return;
  }
  e.next = vl, vl = e;
}
function Gn() {
  Qs++;
}
function Yn() {
  if (--Qs > 0)
    return;
  if (ml) {
    let t = ml;
    for (ml = void 0; t; ) {
      const l = t.next;
      t.next = void 0, t.flags &= -9, t = l;
    }
  }
  let e;
  for (; vl; ) {
    let t = vl;
    for (vl = void 0; t; ) {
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
function ti(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function li(e) {
  let t, l = e.depsTail, n = l;
  for (; n; ) {
    const s = n.prevDep;
    n.version === -1 ? (n === l && (l = s), Xn(n), go(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = s;
  }
  e.deps = t, e.depsTail = l;
}
function An(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (ni(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function ni(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === kl) || (e.globalVersion = kl, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !An(e))))
    return;
  e.flags |= 2;
  const t = e.dep, l = ge, n = ct;
  ge = e, ct = !0;
  try {
    ti(e);
    const s = e.fn(e._value);
    (t.version === 0 || Xe(s, e._value)) && (e.flags |= 128, e._value = s, t.version++);
  } catch (s) {
    throw t.version++, s;
  } finally {
    ge = l, ct = n, li(e), e.flags &= -3;
  }
}
function Xn(e, t = !1) {
  const { dep: l, prevSub: n, nextSub: s } = e;
  if (n && (n.nextSub = s, e.prevSub = void 0), s && (s.prevSub = n, e.nextSub = void 0), l.subs === e && (l.subs = n, !n && l.computed)) {
    l.computed.flags &= -5;
    for (let i = l.computed.deps; i; i = i.nextDep)
      Xn(i, !0);
  }
  !t && !--l.sc && l.map && l.map.delete(l.key);
}
function go(e) {
  const { prevDep: t, nextDep: l } = e;
  t && (t.nextDep = l, e.prevDep = void 0), l && (l.prevDep = t, e.nextDep = void 0);
}
let ct = !0;
const si = [];
function wt() {
  si.push(ct), ct = !1;
}
function St() {
  const e = si.pop();
  ct = e === void 0 ? !0 : e;
}
function ds(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const l = ge;
    ge = void 0;
    try {
      t();
    } finally {
      ge = l;
    }
  }
}
let kl = 0;
class bo {
  constructor(t, l) {
    this.sub = t, this.dep = l, this.version = l.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class an {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ge || !ct || ge === this.computed)
      return;
    let l = this.activeLink;
    if (l === void 0 || l.sub !== ge)
      l = this.activeLink = new bo(ge, this), ge.deps ? (l.prevDep = ge.depsTail, ge.depsTail.nextDep = l, ge.depsTail = l) : ge.deps = ge.depsTail = l, ii(l);
    else if (l.version === -1 && (l.version = this.version, l.nextDep)) {
      const n = l.nextDep;
      n.prevDep = l.prevDep, l.prevDep && (l.prevDep.nextDep = n), l.prevDep = ge.depsTail, l.nextDep = void 0, ge.depsTail.nextDep = l, ge.depsTail = l, ge.deps === l && (ge.deps = n);
    }
    return l;
  }
  trigger(t) {
    this.version++, kl++, this.notify(t);
  }
  notify(t) {
    Gn();
    try {
      for (let l = this.subs; l; l = l.prevSub)
        l.sub.notify() && l.sub.dep.notify();
    } finally {
      Yn();
    }
  }
}
function ii(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        ii(n);
    }
    const l = e.dep.subs;
    l !== e && (e.prevSub = l, l && (l.nextSub = e)), e.dep.subs = e;
  }
}
const Vn = /* @__PURE__ */ new WeakMap(), jt = Symbol(
  ""
), Pn = Symbol(
  ""
), xl = Symbol(
  ""
);
function Ie(e, t, l) {
  if (ct && ge) {
    let n = Vn.get(e);
    n || Vn.set(e, n = /* @__PURE__ */ new Map());
    let s = n.get(l);
    s || (n.set(l, s = new an()), s.map = n, s.key = l), s.track();
  }
}
function _t(e, t, l, n, s, i) {
  const o = Vn.get(e);
  if (!o) {
    kl++;
    return;
  }
  const r = (a) => {
    a && a.trigger();
  };
  if (Gn(), t === "clear")
    o.forEach(r);
  else {
    const a = G(e), f = a && Wn(l);
    if (a && l === "length") {
      const u = Number(n);
      o.forEach((p, k) => {
        (k === "length" || k === xl || !ft(k) && k >= u) && r(p);
      });
    } else
      switch ((l !== void 0 || o.has(void 0)) && r(o.get(l)), f && r(o.get(xl)), t) {
        case "add":
          a ? f && r(o.get("length")) : (r(o.get(jt)), Yt(e) && r(o.get(Pn)));
          break;
        case "delete":
          a || (r(o.get(jt)), Yt(e) && r(o.get(Pn)));
          break;
        case "set":
          Yt(e) && r(o.get(jt));
          break;
      }
  }
  Yn();
}
function qt(e) {
  const t = de(e);
  return t === e ? t : (Ie(t, "iterate", xl), it(e) ? t : t.map(Oe));
}
function un(e) {
  return Ie(e = de(e), "iterate", xl), e;
}
const yo = {
  __proto__: null,
  [Symbol.iterator]() {
    return xn(this, Symbol.iterator, Oe);
  },
  concat(...e) {
    return qt(this).concat(
      ...e.map((t) => G(t) ? qt(t) : t)
    );
  },
  entries() {
    return xn(this, "entries", (e) => (e[1] = Oe(e[1]), e));
  },
  every(e, t) {
    return bt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return bt(this, "filter", e, t, (l) => l.map(Oe), arguments);
  },
  find(e, t) {
    return bt(this, "find", e, t, Oe, arguments);
  },
  findIndex(e, t) {
    return bt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return bt(this, "findLast", e, t, Oe, arguments);
  },
  findLastIndex(e, t) {
    return bt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return bt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return wn(this, "includes", e);
  },
  indexOf(...e) {
    return wn(this, "indexOf", e);
  },
  join(e) {
    return qt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return wn(this, "lastIndexOf", e);
  },
  map(e, t) {
    return bt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return ul(this, "pop");
  },
  push(...e) {
    return ul(this, "push", e);
  },
  reduce(e, ...t) {
    return hs(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return hs(this, "reduceRight", e, t);
  },
  shift() {
    return ul(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return bt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return ul(this, "splice", e);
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
    return ul(this, "unshift", e);
  },
  values() {
    return xn(this, "values", Oe);
  }
};
function xn(e, t, l) {
  const n = un(e), s = n[t]();
  return n !== e && !it(e) && (s._next = s.next, s.next = () => {
    const i = s._next();
    return i.done || (i.value = l(i.value)), i;
  }), s;
}
const _o = Array.prototype;
function bt(e, t, l, n, s, i) {
  const o = un(e), r = o !== e && !it(e), a = o[t];
  if (a !== _o[t]) {
    const p = a.apply(e, i);
    return r ? Oe(p) : p;
  }
  let f = l;
  o !== e && (r ? f = function(p, k) {
    return l.call(this, Oe(p), k, e);
  } : l.length > 2 && (f = function(p, k) {
    return l.call(this, p, k, e);
  }));
  const u = a.call(o, f, n);
  return r && s ? s(u) : u;
}
function hs(e, t, l, n) {
  const s = un(e);
  let i = l;
  return s !== e && (it(e) ? l.length > 3 && (i = function(o, r, a) {
    return l.call(this, o, r, a, e);
  }) : i = function(o, r, a) {
    return l.call(this, o, Oe(r), a, e);
  }), s[t](i, ...n);
}
function wn(e, t, l) {
  const n = de(e);
  Ie(n, "iterate", xl);
  const s = n[t](...l);
  return (s === -1 || s === !1) && ts(l[0]) ? (l[0] = de(l[0]), n[t](...l)) : s;
}
function ul(e, t, l = []) {
  wt(), Gn();
  const n = de(e)[t].apply(e, l);
  return Yn(), St(), n;
}
const ko = /* @__PURE__ */ Bn("__proto__,__v_isRef,__isVue"), oi = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(ft)
);
function xo(e) {
  ft(e) || (e = String(e));
  const t = de(this);
  return Ie(t, "has", e), t.hasOwnProperty(e);
}
class ri {
  constructor(t = !1, l = !1) {
    this._isReadonly = t, this._isShallow = l;
  }
  get(t, l, n) {
    if (l === "__v_skip") return t.__v_skip;
    const s = this._isReadonly, i = this._isShallow;
    if (l === "__v_isReactive")
      return !s;
    if (l === "__v_isReadonly")
      return s;
    if (l === "__v_isShallow")
      return i;
    if (l === "__v_raw")
      return n === (s ? i ? Vo : fi : i ? ci : ui).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const o = G(t);
    if (!s) {
      let a;
      if (o && (a = yo[l]))
        return a;
      if (l === "hasOwnProperty")
        return xo;
    }
    const r = Reflect.get(
      t,
      l,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      De(t) ? t : n
    );
    if ((ft(l) ? oi.has(l) : ko(l)) || (s || Ie(t, "get", l), i))
      return r;
    if (De(r)) {
      const a = o && Wn(l) ? r : r.value;
      return s && me(a) ? Rn(a) : a;
    }
    return me(r) ? s ? Rn(r) : Qn(r) : r;
  }
}
class ai extends ri {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, l, n, s) {
    let i = t[l];
    if (!this._isShallow) {
      const a = It(i);
      if (!it(n) && !It(n) && (i = de(i), n = de(n)), !G(t) && De(i) && !De(n))
        return a || (i.value = n), !0;
    }
    const o = G(t) && Wn(l) ? Number(l) < t.length : he(t, l), r = Reflect.set(
      t,
      l,
      n,
      De(t) ? t : s
    );
    return t === de(s) && (o ? Xe(n, i) && _t(t, "set", l, n) : _t(t, "add", l, n)), r;
  }
  deleteProperty(t, l) {
    const n = he(t, l);
    t[l];
    const s = Reflect.deleteProperty(t, l);
    return s && n && _t(t, "delete", l, void 0), s;
  }
  has(t, l) {
    const n = Reflect.has(t, l);
    return (!ft(l) || !oi.has(l)) && Ie(t, "has", l), n;
  }
  ownKeys(t) {
    return Ie(
      t,
      "iterate",
      G(t) ? "length" : jt
    ), Reflect.ownKeys(t);
  }
}
class wo extends ri {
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
const So = /* @__PURE__ */ new ai(), Co = /* @__PURE__ */ new wo(), $o = /* @__PURE__ */ new ai(!0);
const In = (e) => e, Il = (e) => Reflect.getPrototypeOf(e);
function To(e, t, l) {
  return function(...n) {
    const s = this.__v_raw, i = de(s), o = Yt(i), r = e === "entries" || e === Symbol.iterator && o, a = e === "keys" && o, f = s[e](...n), u = l ? In : t ? ql : Oe;
    return !t && Ie(
      i,
      "iterate",
      a ? Pn : jt
    ), {
      // iterator protocol
      next() {
        const { value: p, done: k } = f.next();
        return k ? { value: p, done: k } : {
          value: r ? [u(p[0]), u(p[1])] : u(p),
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
function Rl(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Eo(e, t) {
  const l = {
    get(s) {
      const i = this.__v_raw, o = de(i), r = de(s);
      e || (Xe(s, r) && Ie(o, "get", s), Ie(o, "get", r));
      const { has: a } = Il(o), f = t ? In : e ? ql : Oe;
      if (a.call(o, s))
        return f(i.get(s));
      if (a.call(o, r))
        return f(i.get(r));
      i !== o && i.get(s);
    },
    get size() {
      const s = this.__v_raw;
      return !e && Ie(de(s), "iterate", jt), s.size;
    },
    has(s) {
      const i = this.__v_raw, o = de(i), r = de(s);
      return e || (Xe(s, r) && Ie(o, "has", s), Ie(o, "has", r)), s === r ? i.has(s) : i.has(s) || i.has(r);
    },
    forEach(s, i) {
      const o = this, r = o.__v_raw, a = de(r), f = t ? In : e ? ql : Oe;
      return !e && Ie(a, "iterate", jt), r.forEach((u, p) => s.call(i, f(u), f(p), o));
    }
  };
  return Ne(
    l,
    e ? {
      add: Rl("add"),
      set: Rl("set"),
      delete: Rl("delete"),
      clear: Rl("clear")
    } : {
      add(s) {
        !t && !it(s) && !It(s) && (s = de(s));
        const i = de(this);
        return Il(i).has.call(i, s) || (i.add(s), _t(i, "add", s, s)), this;
      },
      set(s, i) {
        !t && !it(i) && !It(i) && (i = de(i));
        const o = de(this), { has: r, get: a } = Il(o);
        let f = r.call(o, s);
        f || (s = de(s), f = r.call(o, s));
        const u = a.call(o, s);
        return o.set(s, i), f ? Xe(i, u) && _t(o, "set", s, i) : _t(o, "add", s, i), this;
      },
      delete(s) {
        const i = de(this), { has: o, get: r } = Il(i);
        let a = o.call(i, s);
        a || (s = de(s), a = o.call(i, s)), r && r.call(i, s);
        const f = i.delete(s);
        return a && _t(i, "delete", s, void 0), f;
      },
      clear() {
        const s = de(this), i = s.size !== 0, o = s.clear();
        return i && _t(
          s,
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
  ].forEach((s) => {
    l[s] = To(s, e, t);
  }), l;
}
function Zn(e, t) {
  const l = Eo(e, t);
  return (n, s, i) => s === "__v_isReactive" ? !e : s === "__v_isReadonly" ? e : s === "__v_raw" ? n : Reflect.get(
    he(l, s) && s in n ? l : n,
    s,
    i
  );
}
const Mo = {
  get: /* @__PURE__ */ Zn(!1, !1)
}, Oo = {
  get: /* @__PURE__ */ Zn(!1, !0)
}, Ao = {
  get: /* @__PURE__ */ Zn(!0, !1)
};
const ui = /* @__PURE__ */ new WeakMap(), ci = /* @__PURE__ */ new WeakMap(), fi = /* @__PURE__ */ new WeakMap(), Vo = /* @__PURE__ */ new WeakMap();
function Po(e) {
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
function Io(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Po(so(e));
}
function Qn(e) {
  return It(e) ? e : es(
    e,
    !1,
    So,
    Mo,
    ui
  );
}
function Ro(e) {
  return es(
    e,
    !1,
    $o,
    Oo,
    ci
  );
}
function Rn(e) {
  return es(
    e,
    !0,
    Co,
    Ao,
    fi
  );
}
function es(e, t, l, n, s) {
  if (!me(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const i = Io(e);
  if (i === 0)
    return e;
  const o = s.get(e);
  if (o)
    return o;
  const r = new Proxy(
    e,
    i === 2 ? n : l
  );
  return s.set(e, r), r;
}
function Zt(e) {
  return It(e) ? Zt(e.__v_raw) : !!(e && e.__v_isReactive);
}
function It(e) {
  return !!(e && e.__v_isReadonly);
}
function it(e) {
  return !!(e && e.__v_isShallow);
}
function ts(e) {
  return e ? !!e.__v_raw : !1;
}
function de(e) {
  const t = e && e.__v_raw;
  return t ? de(t) : e;
}
function Uo(e) {
  return !he(e, "__v_skip") && Object.isExtensible(e) && Js(e, "__v_skip", !0), e;
}
const Oe = (e) => me(e) ? Qn(e) : e, ql = (e) => me(e) ? Rn(e) : e;
function De(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function W(e) {
  return hi(e, !1);
}
function di(e) {
  return hi(e, !0);
}
function hi(e, t) {
  return De(e) ? e : new Do(e, t);
}
class Do {
  constructor(t, l) {
    this.dep = new an(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = l ? t : de(t), this._value = l ? t : Oe(t), this.__v_isShallow = l;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const l = this._rawValue, n = this.__v_isShallow || it(t) || It(t);
    t = n ? t : de(t), Xe(t, l) && (this._rawValue = t, this._value = n ? t : Oe(t), this.dep.trigger());
  }
}
function te(e) {
  return De(e) ? e.value : e;
}
const Fo = {
  get: (e, t, l) => t === "__v_raw" ? e : te(Reflect.get(e, t, l)),
  set: (e, t, l, n) => {
    const s = e[t];
    return De(s) && !De(l) ? (s.value = l, !0) : Reflect.set(e, t, l, n);
  }
};
function pi(e) {
  return Zt(e) ? e : new Proxy(e, Fo);
}
class No {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const l = this.dep = new an(), { get: n, set: s } = t(l.track.bind(l), l.trigger.bind(l));
    this._get = n, this._set = s;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Lo(e) {
  return new No(e);
}
class jo {
  constructor(t, l, n) {
    this.fn = t, this.setter = l, this._value = void 0, this.dep = new an(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = kl - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !l, this.isSSR = n;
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
    return ni(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Ko(e, t, l = !1) {
  let n, s;
  return ne(e) ? n = e : (n = e.get, s = e.set), new jo(n, s, l);
}
const Ul = {}, Wl = /* @__PURE__ */ new WeakMap();
let Nt;
function Ho(e, t = !1, l = Nt) {
  if (l) {
    let n = Wl.get(l);
    n || Wl.set(l, n = []), n.push(e);
  }
}
function Bo(e, t, l = fe) {
  const { immediate: n, deep: s, once: i, scheduler: o, augmentJob: r, call: a } = l, f = (j) => s ? j : it(j) || s === !1 || s === 0 ? kt(j, 1) : kt(j);
  let u, p, k, _, O = !1, w = !1;
  if (De(e) ? (p = () => e.value, O = it(e)) : Zt(e) ? (p = () => f(e), O = !0) : G(e) ? (w = !0, O = e.some((j) => Zt(j) || it(j)), p = () => e.map((j) => {
    if (De(j))
      return j.value;
    if (Zt(j))
      return f(j);
    if (ne(j))
      return a ? a(j, 2) : j();
  })) : ne(e) ? t ? p = a ? () => a(e, 2) : e : p = () => {
    if (k) {
      wt();
      try {
        k();
      } finally {
        St();
      }
    }
    const j = Nt;
    Nt = u;
    try {
      return a ? a(e, 3, [_]) : e(_);
    } finally {
      Nt = j;
    }
  } : p = vt, t && s) {
    const j = p, se = s === !0 ? 1 / 0 : s;
    p = () => kt(j(), se);
  }
  const C = mo(), U = () => {
    u.stop(), C && C.active && qn(C.effects, u);
  };
  if (i && t) {
    const j = t;
    t = (...se) => {
      j(...se), U();
    };
  }
  let Y = w ? new Array(e.length).fill(Ul) : Ul;
  const H = (j) => {
    if (!(!(u.flags & 1) || !u.dirty && !j))
      if (t) {
        const se = u.run();
        if (s || O || (w ? se.some((be, ae) => Xe(be, Y[ae])) : Xe(se, Y))) {
          k && k();
          const be = Nt;
          Nt = u;
          try {
            const ae = [
              se,
              // pass undefined as the old value when it's changed for the first time
              Y === Ul ? void 0 : w && Y[0] === Ul ? [] : Y,
              _
            ];
            Y = se, a ? a(t, 3, ae) : (
              // @ts-expect-error
              t(...ae)
            );
          } finally {
            Nt = be;
          }
        }
      } else
        u.run();
  };
  return r && r(H), u = new Zs(p), u.scheduler = o ? () => o(H, !1) : H, _ = (j) => Ho(j, !1, u), k = u.onStop = () => {
    const j = Wl.get(u);
    if (j) {
      if (a)
        a(j, 4);
      else
        for (const se of j) se();
      Wl.delete(u);
    }
  }, t ? n ? H(!0) : Y = u.run() : o ? o(H.bind(null, !0), !0) : u.run(), U.pause = u.pause.bind(u), U.resume = u.resume.bind(u), U.stop = U, U;
}
function kt(e, t = 1 / 0, l) {
  if (t <= 0 || !me(e) || e.__v_skip || (l = l || /* @__PURE__ */ new Map(), (l.get(e) || 0) >= t))
    return e;
  if (l.set(e, t), t--, De(e))
    kt(e.value, t, l);
  else if (G(e))
    for (let n = 0; n < e.length; n++)
      kt(e[n], t, l);
  else if (rl(e) || Yt(e))
    e.forEach((n) => {
      kt(n, t, l);
    });
  else if (Ws(e)) {
    for (const n in e)
      kt(e[n], t, l);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && kt(e[n], t, l);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Ml(e, t, l, n) {
  try {
    return n ? e(...n) : e();
  } catch (s) {
    cn(s, t, l);
  }
}
function mt(e, t, l, n) {
  if (ne(e)) {
    const s = Ml(e, t, l, n);
    return s && zs(s) && s.catch((i) => {
      cn(i, t, l);
    }), s;
  }
  if (G(e)) {
    const s = [];
    for (let i = 0; i < e.length; i++)
      s.push(mt(e[i], t, l, n));
    return s;
  }
}
function cn(e, t, l, n = !0) {
  const s = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: o } = t && t.appContext.config || fe;
  if (t) {
    let r = t.parent;
    const a = t.proxy, f = `https://vuejs.org/error-reference/#runtime-${l}`;
    for (; r; ) {
      const u = r.ec;
      if (u) {
        for (let p = 0; p < u.length; p++)
          if (u[p](e, a, f) === !1)
            return;
      }
      r = r.parent;
    }
    if (i) {
      wt(), Ml(i, null, 10, [
        e,
        a,
        f
      ]), St();
      return;
    }
  }
  zo(e, l, s, n, o);
}
function zo(e, t, l, n = !0, s = !1) {
  if (s)
    throw e;
  console.error(e);
}
const We = [];
let ht = -1;
const Qt = [];
let At = null, Wt = 0;
const vi = /* @__PURE__ */ Promise.resolve();
let Jl = null;
function Ol(e) {
  const t = Jl || vi;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function qo(e) {
  let t = ht + 1, l = We.length;
  for (; t < l; ) {
    const n = t + l >>> 1, s = We[n], i = wl(s);
    i < e || i === e && s.flags & 2 ? t = n + 1 : l = n;
  }
  return t;
}
function ls(e) {
  if (!(e.flags & 1)) {
    const t = wl(e), l = We[We.length - 1];
    !l || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= wl(l) ? We.push(e) : We.splice(qo(t), 0, e), e.flags |= 1, mi();
  }
}
function mi() {
  Jl || (Jl = vi.then(bi));
}
function Wo(e) {
  G(e) ? Qt.push(...e) : At && e.id === -1 ? At.splice(Wt + 1, 0, e) : e.flags & 1 || (Qt.push(e), e.flags |= 1), mi();
}
function ps(e, t, l = ht + 1) {
  for (; l < We.length; l++) {
    const n = We[l];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      We.splice(l, 1), l--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function gi(e) {
  if (Qt.length) {
    const t = [...new Set(Qt)].sort(
      (l, n) => wl(l) - wl(n)
    );
    if (Qt.length = 0, At) {
      At.push(...t);
      return;
    }
    for (At = t, Wt = 0; Wt < At.length; Wt++) {
      const l = At[Wt];
      l.flags & 4 && (l.flags &= -2), l.flags & 8 || l(), l.flags &= -2;
    }
    At = null, Wt = 0;
  }
}
const wl = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function bi(e) {
  try {
    for (ht = 0; ht < We.length; ht++) {
      const t = We[ht];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Ml(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; ht < We.length; ht++) {
      const t = We[ht];
      t && (t.flags &= -2);
    }
    ht = -1, We.length = 0, gi(), Jl = null, (We.length || Qt.length) && bi();
  }
}
let Ae = null, yi = null;
function Gl(e) {
  const t = Ae;
  return Ae = e, yi = e && e.type.__scopeId || null, t;
}
function re(e, t = Ae, l) {
  if (!t || e._n)
    return e;
  const n = (...s) => {
    n._d && Ql(-1);
    const i = Gl(t);
    let o;
    try {
      o = e(...s);
    } finally {
      Gl(i), n._d && Ql(1);
    }
    return o;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function st(e, t) {
  if (Ae === null)
    return e;
  const l = mn(Ae), n = e.dirs || (e.dirs = []);
  for (let s = 0; s < t.length; s++) {
    let [i, o, r, a = fe] = t[s];
    i && (ne(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && kt(o), n.push({
      dir: i,
      instance: l,
      value: o,
      oldValue: void 0,
      arg: r,
      modifiers: a
    }));
  }
  return e;
}
function Dt(e, t, l, n) {
  const s = e.dirs, i = t && t.dirs;
  for (let o = 0; o < s.length; o++) {
    const r = s[o];
    i && (r.oldValue = i[o].value);
    let a = r.dir[n];
    a && (wt(), mt(a, l, 8, [
      e.el,
      r,
      e,
      t
    ]), St());
  }
}
const Jo = Symbol("_vte"), Go = (e) => e.__isTeleport, Yo = Symbol("_leaveCb");
function ns(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, ns(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function Al() {
  const e = rs();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function _i(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Yl = /* @__PURE__ */ new WeakMap();
function gl(e, t, l, n, s = !1) {
  if (G(e)) {
    e.forEach(
      (O, w) => gl(
        O,
        t && (G(t) ? t[w] : t),
        l,
        n,
        s
      )
    );
    return;
  }
  if (el(n) && !s) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && gl(e, t, l, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? mn(n.component) : n.el, o = s ? null : i, { i: r, r: a } = e, f = t && t.r, u = r.refs === fe ? r.refs = {} : r.refs, p = r.setupState, k = de(p), _ = p === fe ? Bs : (O) => he(k, O);
  if (f != null && f !== a) {
    if (vs(t), Ce(f))
      u[f] = null, _(f) && (p[f] = null);
    else if (De(f)) {
      f.value = null;
      const O = t;
      O.k && (u[O.k] = null);
    }
  }
  if (ne(a))
    Ml(a, r, 12, [o, u]);
  else {
    const O = Ce(a), w = De(a);
    if (O || w) {
      const C = () => {
        if (e.f) {
          const U = O ? _(a) ? p[a] : u[a] : a.value;
          if (s)
            G(U) && qn(U, i);
          else if (G(U))
            U.includes(i) || U.push(i);
          else if (O)
            u[a] = [i], _(a) && (p[a] = u[a]);
          else {
            const Y = [i];
            a.value = Y, e.k && (u[e.k] = Y);
          }
        } else O ? (u[a] = o, _(a) && (p[a] = o)) : w && (a.value = o, e.k && (u[e.k] = o));
      };
      if (o) {
        const U = () => {
          C(), Yl.delete(e);
        };
        U.id = -1, Yl.set(e, U), Ze(U, l);
      } else
        vs(e), C();
    }
  }
}
function vs(e) {
  const t = Yl.get(e);
  t && (t.flags |= 8, Yl.delete(e));
}
rn().requestIdleCallback;
rn().cancelIdleCallback;
const el = (e) => !!e.type.__asyncLoader, ki = (e) => e.type.__isKeepAlive;
function Xo(e, t) {
  xi(e, "a", t);
}
function Zo(e, t) {
  xi(e, "da", t);
}
function xi(e, t, l = Re) {
  const n = e.__wdc || (e.__wdc = () => {
    let s = l;
    for (; s; ) {
      if (s.isDeactivated)
        return;
      s = s.parent;
    }
    return e();
  });
  if (fn(t, n, l), l) {
    let s = l.parent;
    for (; s && s.parent; )
      ki(s.parent.vnode) && Qo(n, t, l, s), s = s.parent;
  }
}
function Qo(e, t, l, n) {
  const s = fn(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  al(() => {
    qn(n[t], s);
  }, l);
}
function fn(e, t, l = Re, n = !1) {
  if (l) {
    const s = l[e] || (l[e] = []), i = t.__weh || (t.__weh = (...o) => {
      wt();
      const r = Vl(l), a = mt(t, l, e, o);
      return r(), St(), a;
    });
    return n ? s.unshift(i) : s.push(i), i;
  }
}
const Et = (e) => (t, l = Re) => {
  (!$l || e === "sp") && fn(e, (...n) => t(...n), l);
}, er = Et("bm"), dn = Et("m"), tr = Et(
  "bu"
), wi = Et("u"), Si = Et(
  "bum"
), al = Et("um"), lr = Et(
  "sp"
), nr = Et("rtg"), sr = Et("rtc");
function ir(e, t = Re) {
  fn("ec", e, t);
}
const or = "components", Ci = Symbol.for("v-ndc");
function rr(e) {
  return Ce(e) ? ar(or, e, !1) || e : e || Ci;
}
function ar(e, t, l = !0, n = !1) {
  const s = Ae || Re;
  if (s) {
    const i = s.type;
    {
      const r = Yr(
        i,
        !1
      );
      if (r && (r === t || r === tt(t) || r === on(tt(t))))
        return i;
    }
    const o = (
      // local registration
      // check instance[type] first which is resolved for options API
      ms(s[e] || i[e], t) || // global registration
      ms(s.appContext[e], t)
    );
    return !o && n ? i : o;
  }
}
function ms(e, t) {
  return e && (e[t] || e[tt(t)] || e[on(tt(t))]);
}
function _e(e, t, l, n) {
  let s;
  const i = l, o = G(e);
  if (o || Ce(e)) {
    const r = o && Zt(e);
    let a = !1, f = !1;
    r && (a = !it(e), f = It(e), e = un(e)), s = new Array(e.length);
    for (let u = 0, p = e.length; u < p; u++)
      s[u] = t(
        a ? f ? ql(Oe(e[u])) : Oe(e[u]) : e[u],
        u,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    s = new Array(e);
    for (let r = 0; r < e; r++)
      s[r] = t(r + 1, r, void 0, i);
  } else if (me(e))
    if (e[Symbol.iterator])
      s = Array.from(
        e,
        (r, a) => t(r, a, void 0, i)
      );
    else {
      const r = Object.keys(e);
      s = new Array(r.length);
      for (let a = 0, f = r.length; a < f; a++) {
        const u = r[a];
        s[a] = t(e[u], u, a, i);
      }
    }
  else
    s = [];
  return s;
}
function ye(e, t, l = {}, n, s) {
  if (Ae.ce || Ae.parent && el(Ae.parent) && Ae.parent.ce) {
    const f = Object.keys(l).length > 0;
    return t !== "default" && (l.name = t), v(), Se(
      ee,
      null,
      [z("slot", l, n && n())],
      f ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1), v();
  const o = i && $i(i(l)), r = l.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  o && o.key, a = Se(
    ee,
    {
      key: (r && !ft(r) ? r : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!o && n ? "_fb" : "")
    },
    o || (n ? n() : []),
    o && e._ === 1 ? 64 : -2
  );
  return a.scopeId && (a.slotScopeIds = [a.scopeId + "-s"]), i && i._c && (i._d = !0), a;
}
function $i(e) {
  return e.some((t) => Cl(t) ? !(t.type === $t || t.type === ee && !$i(t.children)) : !0) ? e : null;
}
const Un = (e) => e ? qi(e) ? mn(e) : Un(e.parent) : null, bl = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Ne(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Un(e.parent),
    $root: (e) => Un(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Ei(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ls(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Ol.bind(e.proxy)),
    $watch: (e) => Vr.bind(e)
  })
), Sn = (e, t) => e !== fe && !e.__isScriptSetup && he(e, t), ur = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: l, setupState: n, data: s, props: i, accessCache: o, type: r, appContext: a } = e;
    let f;
    if (t[0] !== "$") {
      const _ = o[t];
      if (_ !== void 0)
        switch (_) {
          case 1:
            return n[t];
          case 2:
            return s[t];
          case 4:
            return l[t];
          case 3:
            return i[t];
        }
      else {
        if (Sn(n, t))
          return o[t] = 1, n[t];
        if (s !== fe && he(s, t))
          return o[t] = 2, s[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (f = e.propsOptions[0]) && he(f, t)
        )
          return o[t] = 3, i[t];
        if (l !== fe && he(l, t))
          return o[t] = 4, l[t];
        Dn && (o[t] = 0);
      }
    }
    const u = bl[t];
    let p, k;
    if (u)
      return t === "$attrs" && Ie(e.attrs, "get", ""), u(e);
    if (
      // css module (injected by vue-loader)
      (p = r.__cssModules) && (p = p[t])
    )
      return p;
    if (l !== fe && he(l, t))
      return o[t] = 4, l[t];
    if (
      // global properties
      k = a.config.globalProperties, he(k, t)
    )
      return k[t];
  },
  set({ _: e }, t, l) {
    const { data: n, setupState: s, ctx: i } = e;
    return Sn(s, t) ? (s[t] = l, !0) : n !== fe && he(n, t) ? (n[t] = l, !0) : he(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = l, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: l, ctx: n, appContext: s, propsOptions: i, type: o }
  }, r) {
    let a, f;
    return !!(l[r] || e !== fe && r[0] !== "$" && he(e, r) || Sn(t, r) || (a = i[0]) && he(a, r) || he(n, r) || he(bl, r) || he(s.config.globalProperties, r) || (f = o.__cssModules) && f[r]);
  },
  defineProperty(e, t, l) {
    return l.get != null ? e._.accessCache[t] = 0 : he(l, "value") && this.set(e, t, l.value, null), Reflect.defineProperty(e, t, l);
  }
};
function Xl(e) {
  return G(e) ? e.reduce(
    (t, l) => (t[l] = null, t),
    {}
  ) : e;
}
function rt(e, t) {
  return !e || !t ? e || t : G(e) && G(t) ? e.concat(t) : Ne({}, Xl(e), Xl(t));
}
let Dn = !0;
function cr(e) {
  const t = Ei(e), l = e.proxy, n = e.ctx;
  Dn = !1, t.beforeCreate && gs(t.beforeCreate, e, "bc");
  const {
    // state
    data: s,
    computed: i,
    methods: o,
    watch: r,
    provide: a,
    inject: f,
    // lifecycle
    created: u,
    beforeMount: p,
    mounted: k,
    beforeUpdate: _,
    updated: O,
    activated: w,
    deactivated: C,
    beforeDestroy: U,
    beforeUnmount: Y,
    destroyed: H,
    unmounted: j,
    render: se,
    renderTracked: be,
    renderTriggered: ae,
    errorCaptured: Q,
    serverPrefetch: Me,
    // public API
    expose: ue,
    inheritAttrs: Je,
    // assets
    components: Le,
    directives: je,
    filters: Ke
  } = t;
  if (f && fr(f, n, null), o)
    for (const K in o) {
      const $ = o[K];
      ne($) && (n[K] = $.bind(l));
    }
  if (s) {
    const K = s.call(l, l);
    me(K) && (e.data = Qn(K));
  }
  if (Dn = !0, i)
    for (const K in i) {
      const $ = i[K], F = ne($) ? $.bind(l, l) : ne($.get) ? $.get.bind(l, l) : vt, B = !ne($) && ne($.set) ? $.set.bind(l) : vt, we = le({
        get: F,
        set: B
      });
      Object.defineProperty(n, K, {
        enumerable: !0,
        configurable: !0,
        get: () => we.value,
        set: (Ve) => we.value = Ve
      });
    }
  if (r)
    for (const K in r)
      Ti(r[K], n, l, K);
  if (a) {
    const K = ne(a) ? a.call(l) : a;
    Reflect.ownKeys(K).forEach(($) => {
      gr($, K[$]);
    });
  }
  u && gs(u, e, "c");
  function D(K, $) {
    G($) ? $.forEach((F) => K(F.bind(l))) : $ && K($.bind(l));
  }
  if (D(er, p), D(dn, k), D(tr, _), D(wi, O), D(Xo, w), D(Zo, C), D(ir, Q), D(sr, be), D(nr, ae), D(Si, Y), D(al, j), D(lr, Me), G(ue))
    if (ue.length) {
      const K = e.exposed || (e.exposed = {});
      ue.forEach(($) => {
        Object.defineProperty(K, $, {
          get: () => l[$],
          set: (F) => l[$] = F,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  se && e.render === vt && (e.render = se), Je != null && (e.inheritAttrs = Je), Le && (e.components = Le), je && (e.directives = je), Me && _i(e);
}
function fr(e, t, l = vt) {
  G(e) && (e = Fn(e));
  for (const n in e) {
    const s = e[n];
    let i;
    me(s) ? "default" in s ? i = Ll(
      s.from || n,
      s.default,
      !0
    ) : i = Ll(s.from || n) : i = Ll(s), De(i) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (o) => i.value = o
    }) : t[n] = i;
  }
}
function gs(e, t, l) {
  mt(
    G(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    l
  );
}
function Ti(e, t, l, n) {
  let s = n.includes(".") ? Li(l, n) : () => l[n];
  if (Ce(e)) {
    const i = t[e];
    ne(i) && ke(s, i);
  } else if (ne(e))
    ke(s, e.bind(l));
  else if (me(e))
    if (G(e))
      e.forEach((i) => Ti(i, t, l, n));
    else {
      const i = ne(e.handler) ? e.handler.bind(l) : t[e.handler];
      ne(i) && ke(s, i, e);
    }
}
function Ei(e) {
  const t = e.type, { mixins: l, extends: n } = t, {
    mixins: s,
    optionsCache: i,
    config: { optionMergeStrategies: o }
  } = e.appContext, r = i.get(t);
  let a;
  return r ? a = r : !s.length && !l && !n ? a = t : (a = {}, s.length && s.forEach(
    (f) => Zl(a, f, o, !0)
  ), Zl(a, t, o)), me(t) && i.set(t, a), a;
}
function Zl(e, t, l, n = !1) {
  const { mixins: s, extends: i } = t;
  i && Zl(e, i, l, !0), s && s.forEach(
    (o) => Zl(e, o, l, !0)
  );
  for (const o in t)
    if (!(n && o === "expose")) {
      const r = dr[o] || l && l[o];
      e[o] = r ? r(e[o], t[o]) : t[o];
    }
  return e;
}
const dr = {
  data: bs,
  props: ys,
  emits: ys,
  // objects
  methods: hl,
  computed: hl,
  // lifecycle
  beforeCreate: Be,
  created: Be,
  beforeMount: Be,
  mounted: Be,
  beforeUpdate: Be,
  updated: Be,
  beforeDestroy: Be,
  beforeUnmount: Be,
  destroyed: Be,
  unmounted: Be,
  activated: Be,
  deactivated: Be,
  errorCaptured: Be,
  serverPrefetch: Be,
  // assets
  components: hl,
  directives: hl,
  // watch
  watch: pr,
  // provide / inject
  provide: bs,
  inject: hr
};
function bs(e, t) {
  return t ? e ? function() {
    return Ne(
      ne(e) ? e.call(this, this) : e,
      ne(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function hr(e, t) {
  return hl(Fn(e), Fn(t));
}
function Fn(e) {
  if (G(e)) {
    const t = {};
    for (let l = 0; l < e.length; l++)
      t[e[l]] = e[l];
    return t;
  }
  return e;
}
function Be(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function hl(e, t) {
  return e ? Ne(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ys(e, t) {
  return e ? G(e) && G(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Ne(
    /* @__PURE__ */ Object.create(null),
    Xl(e),
    Xl(t ?? {})
  ) : t;
}
function pr(e, t) {
  if (!e) return t;
  if (!t) return e;
  const l = Ne(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    l[n] = Be(e[n], t[n]);
  return l;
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
let vr = 0;
function mr(e, t) {
  return function(n, s = null) {
    ne(n) || (n = Ne({}, n)), s != null && !me(s) && (s = null);
    const i = Mi(), o = /* @__PURE__ */ new WeakSet(), r = [];
    let a = !1;
    const f = i.app = {
      _uid: vr++,
      _component: n,
      _props: s,
      _container: null,
      _context: i,
      _instance: null,
      version: Zr,
      get config() {
        return i.config;
      },
      set config(u) {
      },
      use(u, ...p) {
        return o.has(u) || (u && ne(u.install) ? (o.add(u), u.install(f, ...p)) : ne(u) && (o.add(u), u(f, ...p))), f;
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
          const _ = f._ceVNode || z(n, s);
          return _.appContext = i, k === !0 ? k = "svg" : k === !1 && (k = void 0), e(_, u, k), a = !0, f._container = u, u.__vue_app__ = f, mn(_.component);
        }
      },
      onUnmount(u) {
        r.push(u);
      },
      unmount() {
        a && (mt(
          r,
          f._instance,
          16
        ), e(null, f._container), delete f._container.__vue_app__);
      },
      provide(u, p) {
        return i.provides[u] = p, f;
      },
      runWithContext(u) {
        const p = tl;
        tl = f;
        try {
          return u();
        } finally {
          tl = p;
        }
      }
    };
    return f;
  };
}
let tl = null;
function gr(e, t) {
  if (Re) {
    let l = Re.provides;
    const n = Re.parent && Re.parent.provides;
    n === l && (l = Re.provides = Object.create(n)), l[e] = t;
  }
}
function Ll(e, t, l = !1) {
  const n = rs();
  if (n || tl) {
    let s = tl ? tl._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (s && e in s)
      return s[e];
    if (arguments.length > 1)
      return l && ne(t) ? t.call(n && n.proxy) : t;
  }
}
const Oi = {}, Ai = () => Object.create(Oi), Vi = (e) => Object.getPrototypeOf(e) === Oi;
function br(e, t, l, n = !1) {
  const s = {}, i = Ai();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Pi(e, t, s, i);
  for (const o in e.propsOptions[0])
    o in s || (s[o] = void 0);
  l ? e.props = n ? s : Ro(s) : e.type.props ? e.props = s : e.props = i, e.attrs = i;
}
function yr(e, t, l, n) {
  const {
    props: s,
    attrs: i,
    vnode: { patchFlag: o }
  } = e, r = de(s), [a] = e.propsOptions;
  let f = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const u = e.vnode.dynamicProps;
      for (let p = 0; p < u.length; p++) {
        let k = u[p];
        if (pn(e.emitsOptions, k))
          continue;
        const _ = t[k];
        if (a)
          if (he(i, k))
            _ !== i[k] && (i[k] = _, f = !0);
          else {
            const O = tt(k);
            s[O] = Nn(
              a,
              r,
              O,
              _,
              e,
              !1
            );
          }
        else
          _ !== i[k] && (i[k] = _, f = !0);
      }
    }
  } else {
    Pi(e, t, s, i) && (f = !0);
    let u;
    for (const p in r)
      (!t || // for camelCase
      !he(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = Tt(p)) === p || !he(t, u))) && (a ? l && // for camelCase
      (l[p] !== void 0 || // for kebab-case
      l[u] !== void 0) && (s[p] = Nn(
        a,
        r,
        p,
        void 0,
        e,
        !0
      )) : delete s[p]);
    if (i !== r)
      for (const p in i)
        (!t || !he(t, p)) && (delete i[p], f = !0);
  }
  f && _t(e.attrs, "set", "");
}
function Pi(e, t, l, n) {
  const [s, i] = e.propsOptions;
  let o = !1, r;
  if (t)
    for (let a in t) {
      if (pl(a))
        continue;
      const f = t[a];
      let u;
      s && he(s, u = tt(a)) ? !i || !i.includes(u) ? l[u] = f : (r || (r = {}))[u] = f : pn(e.emitsOptions, a) || (!(a in n) || f !== n[a]) && (n[a] = f, o = !0);
    }
  if (i) {
    const a = de(l), f = r || fe;
    for (let u = 0; u < i.length; u++) {
      const p = i[u];
      l[p] = Nn(
        s,
        a,
        p,
        f[p],
        e,
        !he(f, p)
      );
    }
  }
  return o;
}
function Nn(e, t, l, n, s, i) {
  const o = e[l];
  if (o != null) {
    const r = he(o, "default");
    if (r && n === void 0) {
      const a = o.default;
      if (o.type !== Function && !o.skipFactory && ne(a)) {
        const { propsDefaults: f } = s;
        if (l in f)
          n = f[l];
        else {
          const u = Vl(s);
          n = f[l] = a.call(
            null,
            t
          ), u();
        }
      } else
        n = a;
      s.ce && s.ce._setProp(l, n);
    }
    o[
      0
      /* shouldCast */
    ] && (i && !r ? n = !1 : o[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === Tt(l)) && (n = !0));
  }
  return n;
}
const _r = /* @__PURE__ */ new WeakMap();
function Ii(e, t, l = !1) {
  const n = l ? _r : t.propsCache, s = n.get(e);
  if (s)
    return s;
  const i = e.props, o = {}, r = [];
  let a = !1;
  if (!ne(e)) {
    const u = (p) => {
      a = !0;
      const [k, _] = Ii(p, t, !0);
      Ne(o, k), _ && r.push(..._);
    };
    !l && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!i && !a)
    return me(e) && n.set(e, Gt), Gt;
  if (G(i))
    for (let u = 0; u < i.length; u++) {
      const p = tt(i[u]);
      _s(p) && (o[p] = fe);
    }
  else if (i)
    for (const u in i) {
      const p = tt(u);
      if (_s(p)) {
        const k = i[u], _ = o[p] = G(k) || ne(k) ? { type: k } : Ne({}, k), O = _.type;
        let w = !1, C = !0;
        if (G(O))
          for (let U = 0; U < O.length; ++U) {
            const Y = O[U], H = ne(Y) && Y.name;
            if (H === "Boolean") {
              w = !0;
              break;
            } else H === "String" && (C = !1);
          }
        else
          w = ne(O) && O.name === "Boolean";
        _[
          0
          /* shouldCast */
        ] = w, _[
          1
          /* shouldCastTrue */
        ] = C, (w || he(_, "default")) && r.push(p);
      }
    }
  const f = [o, r];
  return me(e) && n.set(e, f), f;
}
function _s(e) {
  return e[0] !== "$" && !pl(e);
}
const ss = (e) => e === "_" || e === "_ctx" || e === "$stable", is = (e) => G(e) ? e.map(pt) : [pt(e)], kr = (e, t, l) => {
  if (t._n)
    return t;
  const n = re((...s) => is(t(...s)), l);
  return n._c = !1, n;
}, Ri = (e, t, l) => {
  const n = e._ctx;
  for (const s in e) {
    if (ss(s)) continue;
    const i = e[s];
    if (ne(i))
      t[s] = kr(s, i, n);
    else if (i != null) {
      const o = is(i);
      t[s] = () => o;
    }
  }
}, Ui = (e, t) => {
  const l = is(t);
  e.slots.default = () => l;
}, Di = (e, t, l) => {
  for (const n in t)
    (l || !ss(n)) && (e[n] = t[n]);
}, xr = (e, t, l) => {
  const n = e.slots = Ai();
  if (e.vnode.shapeFlag & 32) {
    const s = t._;
    s ? (Di(n, t, l), l && Js(n, "_", s, !0)) : Ri(t, n);
  } else t && Ui(e, t);
}, wr = (e, t, l) => {
  const { vnode: n, slots: s } = e;
  let i = !0, o = fe;
  if (n.shapeFlag & 32) {
    const r = t._;
    r ? l && r === 1 ? i = !1 : Di(s, t, l) : (i = !t.$stable, Ri(t, s)), o = t;
  } else t && (Ui(e, t), o = { default: 1 });
  if (i)
    for (const r in s)
      !ss(r) && o[r] == null && delete s[r];
}, Ze = Nr;
function Sr(e) {
  return Cr(e);
}
function Cr(e, t) {
  const l = rn();
  l.__VUE__ = !0;
  const {
    insert: n,
    remove: s,
    patchProp: i,
    createElement: o,
    createText: r,
    createComment: a,
    setText: f,
    setElementText: u,
    parentNode: p,
    nextSibling: k,
    setScopeId: _ = vt,
    insertStaticContent: O
  } = e, w = (c, d, m, M = null, S = null, T = null, R = void 0, V = null, P = !!d.dynamicChildren) => {
    if (c === d)
      return;
    c && !cl(c, d) && (M = ie(c), Ve(c, S, T, !0), c = null), d.patchFlag === -2 && (P = !1, d.dynamicChildren = null);
    const { type: E, ref: J, shapeFlag: I } = d;
    switch (E) {
      case vn:
        C(c, d, m, M);
        break;
      case $t:
        U(c, d, m, M);
        break;
      case $n:
        c == null && Y(d, m, M, R);
        break;
      case ee:
        Le(
          c,
          d,
          m,
          M,
          S,
          T,
          R,
          V,
          P
        );
        break;
      default:
        I & 1 ? se(
          c,
          d,
          m,
          M,
          S,
          T,
          R,
          V,
          P
        ) : I & 6 ? je(
          c,
          d,
          m,
          M,
          S,
          T,
          R,
          V,
          P
        ) : (I & 64 || I & 128) && E.process(
          c,
          d,
          m,
          M,
          S,
          T,
          R,
          V,
          P,
          Pe
        );
    }
    J != null && S ? gl(J, c && c.ref, T, d || c, !d) : J == null && c && c.ref != null && gl(c.ref, null, T, c, !0);
  }, C = (c, d, m, M) => {
    if (c == null)
      n(
        d.el = r(d.children),
        m,
        M
      );
    else {
      const S = d.el = c.el;
      d.children !== c.children && f(S, d.children);
    }
  }, U = (c, d, m, M) => {
    c == null ? n(
      d.el = a(d.children || ""),
      m,
      M
    ) : d.el = c.el;
  }, Y = (c, d, m, M) => {
    [c.el, c.anchor] = O(
      c.children,
      d,
      m,
      M,
      c.el,
      c.anchor
    );
  }, H = ({ el: c, anchor: d }, m, M) => {
    let S;
    for (; c && c !== d; )
      S = k(c), n(c, m, M), c = S;
    n(d, m, M);
  }, j = ({ el: c, anchor: d }) => {
    let m;
    for (; c && c !== d; )
      m = k(c), s(c), c = m;
    s(d);
  }, se = (c, d, m, M, S, T, R, V, P) => {
    d.type === "svg" ? R = "svg" : d.type === "math" && (R = "mathml"), c == null ? be(
      d,
      m,
      M,
      S,
      T,
      R,
      V,
      P
    ) : Me(
      c,
      d,
      S,
      T,
      R,
      V,
      P
    );
  }, be = (c, d, m, M, S, T, R, V) => {
    let P, E;
    const { props: J, shapeFlag: I, transition: q, dirs: Z } = c;
    if (P = c.el = o(
      c.type,
      T,
      J && J.is,
      J
    ), I & 8 ? u(P, c.children) : I & 16 && Q(
      c.children,
      P,
      null,
      M,
      S,
      Cn(c, T),
      R,
      V
    ), Z && Dt(c, null, M, "created"), ae(P, c, c.scopeId, R, M), J) {
      for (const pe in J)
        pe !== "value" && !pl(pe) && i(P, pe, null, J[pe], T, M);
      "value" in J && i(P, "value", null, J.value, T), (E = J.onVnodeBeforeMount) && dt(E, M, c);
    }
    Z && Dt(c, null, M, "beforeMount");
    const oe = $r(S, q);
    oe && q.beforeEnter(P), n(P, d, m), ((E = J && J.onVnodeMounted) || oe || Z) && Ze(() => {
      E && dt(E, M, c), oe && q.enter(P), Z && Dt(c, null, M, "mounted");
    }, S);
  }, ae = (c, d, m, M, S) => {
    if (m && _(c, m), M)
      for (let T = 0; T < M.length; T++)
        _(c, M[T]);
    if (S) {
      let T = S.subTree;
      if (d === T || Hi(T.type) && (T.ssContent === d || T.ssFallback === d)) {
        const R = S.vnode;
        ae(
          c,
          R,
          R.scopeId,
          R.slotScopeIds,
          S.parent
        );
      }
    }
  }, Q = (c, d, m, M, S, T, R, V, P = 0) => {
    for (let E = P; E < c.length; E++) {
      const J = c[E] = V ? Vt(c[E]) : pt(c[E]);
      w(
        null,
        J,
        d,
        m,
        M,
        S,
        T,
        R,
        V
      );
    }
  }, Me = (c, d, m, M, S, T, R) => {
    const V = d.el = c.el;
    let { patchFlag: P, dynamicChildren: E, dirs: J } = d;
    P |= c.patchFlag & 16;
    const I = c.props || fe, q = d.props || fe;
    let Z;
    if (m && Ft(m, !1), (Z = q.onVnodeBeforeUpdate) && dt(Z, m, d, c), J && Dt(d, c, m, "beforeUpdate"), m && Ft(m, !0), (I.innerHTML && q.innerHTML == null || I.textContent && q.textContent == null) && u(V, ""), E ? ue(
      c.dynamicChildren,
      E,
      V,
      m,
      M,
      Cn(d, S),
      T
    ) : R || $(
      c,
      d,
      V,
      null,
      m,
      M,
      Cn(d, S),
      T,
      !1
    ), P > 0) {
      if (P & 16)
        Je(V, I, q, m, S);
      else if (P & 2 && I.class !== q.class && i(V, "class", null, q.class, S), P & 4 && i(V, "style", I.style, q.style, S), P & 8) {
        const oe = d.dynamicProps;
        for (let pe = 0; pe < oe.length; pe++) {
          const ce = oe[pe], Te = I[ce], xe = q[ce];
          (xe !== Te || ce === "value") && i(V, ce, Te, xe, S, m);
        }
      }
      P & 1 && c.children !== d.children && u(V, d.children);
    } else !R && E == null && Je(V, I, q, m, S);
    ((Z = q.onVnodeUpdated) || J) && Ze(() => {
      Z && dt(Z, m, d, c), J && Dt(d, c, m, "updated");
    }, M);
  }, ue = (c, d, m, M, S, T, R) => {
    for (let V = 0; V < d.length; V++) {
      const P = c[V], E = d[V], J = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        P.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (P.type === ee || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !cl(P, E) || // - In the case of a component, it could contain anything.
        P.shapeFlag & 198) ? p(P.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          m
        )
      );
      w(
        P,
        E,
        J,
        null,
        M,
        S,
        T,
        R,
        !0
      );
    }
  }, Je = (c, d, m, M, S) => {
    if (d !== m) {
      if (d !== fe)
        for (const T in d)
          !pl(T) && !(T in m) && i(
            c,
            T,
            d[T],
            null,
            S,
            M
          );
      for (const T in m) {
        if (pl(T)) continue;
        const R = m[T], V = d[T];
        R !== V && T !== "value" && i(c, T, V, R, S, M);
      }
      "value" in m && i(c, "value", d.value, m.value, S);
    }
  }, Le = (c, d, m, M, S, T, R, V, P) => {
    const E = d.el = c ? c.el : r(""), J = d.anchor = c ? c.anchor : r("");
    let { patchFlag: I, dynamicChildren: q, slotScopeIds: Z } = d;
    Z && (V = V ? V.concat(Z) : Z), c == null ? (n(E, m, M), n(J, m, M), Q(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      d.children || [],
      m,
      J,
      S,
      T,
      R,
      V,
      P
    )) : I > 0 && I & 64 && q && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    c.dynamicChildren ? (ue(
      c.dynamicChildren,
      q,
      m,
      S,
      T,
      R,
      V
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (d.key != null || S && d === S.subTree) && Fi(
      c,
      d,
      !0
      /* shallow */
    )) : $(
      c,
      d,
      m,
      J,
      S,
      T,
      R,
      V,
      P
    );
  }, je = (c, d, m, M, S, T, R, V, P) => {
    d.slotScopeIds = V, c == null ? d.shapeFlag & 512 ? S.ctx.activate(
      d,
      m,
      M,
      R,
      P
    ) : Ke(
      d,
      m,
      M,
      S,
      T,
      R,
      P
    ) : A(c, d, P);
  }, Ke = (c, d, m, M, S, T, R) => {
    const V = c.component = zr(
      c,
      M,
      S
    );
    if (ki(c) && (V.ctx.renderer = Pe), qr(V, !1, R), V.asyncDep) {
      if (S && S.registerDep(V, D, R), !c.el) {
        const P = V.subTree = z($t);
        U(null, P, d, m), c.placeholder = P.el;
      }
    } else
      D(
        V,
        c,
        d,
        m,
        S,
        T,
        R
      );
  }, A = (c, d, m) => {
    const M = d.component = c.component;
    if (Dr(c, d, m))
      if (M.asyncDep && !M.asyncResolved) {
        K(M, d, m);
        return;
      } else
        M.next = d, M.update();
    else
      d.el = c.el, M.vnode = d;
  }, D = (c, d, m, M, S, T, R) => {
    const V = () => {
      if (c.isMounted) {
        let { next: I, bu: q, u: Z, parent: oe, vnode: pe } = c;
        {
          const Ee = Ni(c);
          if (Ee) {
            I && (I.el = pe.el, K(c, I, R)), Ee.asyncDep.then(() => {
              c.isUnmounted || V();
            });
            return;
          }
        }
        let ce = I, Te;
        Ft(c, !1), I ? (I.el = pe.el, K(c, I, R)) : I = pe, q && Nl(q), (Te = I.props && I.props.onVnodeBeforeUpdate) && dt(Te, oe, I, pe), Ft(c, !0);
        const xe = xs(c), He = c.subTree;
        c.subTree = xe, w(
          He,
          xe,
          // parent may have changed if it's in a teleport
          p(He.el),
          // anchor may have changed if it's in a fragment
          ie(He),
          c,
          S,
          T
        ), I.el = xe.el, ce === null && Fr(c, xe.el), Z && Ze(Z, S), (Te = I.props && I.props.onVnodeUpdated) && Ze(
          () => dt(Te, oe, I, pe),
          S
        );
      } else {
        let I;
        const { el: q, props: Z } = d, { bm: oe, m: pe, parent: ce, root: Te, type: xe } = c, He = el(d);
        Ft(c, !1), oe && Nl(oe), !He && (I = Z && Z.onVnodeBeforeMount) && dt(I, ce, d), Ft(c, !0);
        {
          Te.ce && // @ts-expect-error _def is private
          Te.ce._def.shadowRoot !== !1 && Te.ce._injectChildStyle(xe);
          const Ee = c.subTree = xs(c);
          w(
            null,
            Ee,
            m,
            M,
            c,
            S,
            T
          ), d.el = Ee.el;
        }
        if (pe && Ze(pe, S), !He && (I = Z && Z.onVnodeMounted)) {
          const Ee = d;
          Ze(
            () => dt(I, ce, Ee),
            S
          );
        }
        (d.shapeFlag & 256 || ce && el(ce.vnode) && ce.vnode.shapeFlag & 256) && c.a && Ze(c.a, S), c.isMounted = !0, d = m = M = null;
      }
    };
    c.scope.on();
    const P = c.effect = new Zs(V);
    c.scope.off();
    const E = c.update = P.run.bind(P), J = c.job = P.runIfDirty.bind(P);
    J.i = c, J.id = c.uid, P.scheduler = () => ls(J), Ft(c, !0), E();
  }, K = (c, d, m) => {
    d.component = c;
    const M = c.vnode.props;
    c.vnode = d, c.next = null, yr(c, d.props, M, m), wr(c, d.children, m), wt(), ps(c), St();
  }, $ = (c, d, m, M, S, T, R, V, P = !1) => {
    const E = c && c.children, J = c ? c.shapeFlag : 0, I = d.children, { patchFlag: q, shapeFlag: Z } = d;
    if (q > 0) {
      if (q & 128) {
        B(
          E,
          I,
          m,
          M,
          S,
          T,
          R,
          V,
          P
        );
        return;
      } else if (q & 256) {
        F(
          E,
          I,
          m,
          M,
          S,
          T,
          R,
          V,
          P
        );
        return;
      }
    }
    Z & 8 ? (J & 16 && at(E, S, T), I !== E && u(m, I)) : J & 16 ? Z & 16 ? B(
      E,
      I,
      m,
      M,
      S,
      T,
      R,
      V,
      P
    ) : at(E, S, T, !0) : (J & 8 && u(m, ""), Z & 16 && Q(
      I,
      m,
      M,
      S,
      T,
      R,
      V,
      P
    ));
  }, F = (c, d, m, M, S, T, R, V, P) => {
    c = c || Gt, d = d || Gt;
    const E = c.length, J = d.length, I = Math.min(E, J);
    let q;
    for (q = 0; q < I; q++) {
      const Z = d[q] = P ? Vt(d[q]) : pt(d[q]);
      w(
        c[q],
        Z,
        m,
        null,
        S,
        T,
        R,
        V,
        P
      );
    }
    E > J ? at(
      c,
      S,
      T,
      !0,
      !1,
      I
    ) : Q(
      d,
      m,
      M,
      S,
      T,
      R,
      V,
      P,
      I
    );
  }, B = (c, d, m, M, S, T, R, V, P) => {
    let E = 0;
    const J = d.length;
    let I = c.length - 1, q = J - 1;
    for (; E <= I && E <= q; ) {
      const Z = c[E], oe = d[E] = P ? Vt(d[E]) : pt(d[E]);
      if (cl(Z, oe))
        w(
          Z,
          oe,
          m,
          null,
          S,
          T,
          R,
          V,
          P
        );
      else
        break;
      E++;
    }
    for (; E <= I && E <= q; ) {
      const Z = c[I], oe = d[q] = P ? Vt(d[q]) : pt(d[q]);
      if (cl(Z, oe))
        w(
          Z,
          oe,
          m,
          null,
          S,
          T,
          R,
          V,
          P
        );
      else
        break;
      I--, q--;
    }
    if (E > I) {
      if (E <= q) {
        const Z = q + 1, oe = Z < J ? d[Z].el : M;
        for (; E <= q; )
          w(
            null,
            d[E] = P ? Vt(d[E]) : pt(d[E]),
            m,
            oe,
            S,
            T,
            R,
            V,
            P
          ), E++;
      }
    } else if (E > q)
      for (; E <= I; )
        Ve(c[E], S, T, !0), E++;
    else {
      const Z = E, oe = E, pe = /* @__PURE__ */ new Map();
      for (E = oe; E <= q; E++) {
        const $e = d[E] = P ? Vt(d[E]) : pt(d[E]);
        $e.key != null && pe.set($e.key, E);
      }
      let ce, Te = 0;
      const xe = q - oe + 1;
      let He = !1, Ee = 0;
      const ut = new Array(xe);
      for (E = 0; E < xe; E++) ut[E] = 0;
      for (E = Z; E <= I; E++) {
        const $e = c[E];
        if (Te >= xe) {
          Ve($e, S, T, !0);
          continue;
        }
        let y;
        if ($e.key != null)
          y = pe.get($e.key);
        else
          for (ce = oe; ce <= q; ce++)
            if (ut[ce - oe] === 0 && cl($e, d[ce])) {
              y = ce;
              break;
            }
        y === void 0 ? Ve($e, S, T, !0) : (ut[y - oe] = E + 1, y >= Ee ? Ee = y : He = !0, w(
          $e,
          d[y],
          m,
          null,
          S,
          T,
          R,
          V,
          P
        ), Te++);
      }
      const Bt = He ? Tr(ut) : Gt;
      for (ce = Bt.length - 1, E = xe - 1; E >= 0; E--) {
        const $e = oe + E, y = d[$e], b = d[$e + 1], h = $e + 1 < J ? (
          // #13559, fallback to el placeholder for unresolved async component
          b.el || b.placeholder
        ) : M;
        ut[E] === 0 ? w(
          null,
          y,
          m,
          h,
          S,
          T,
          R,
          V,
          P
        ) : He && (ce < 0 || E !== Bt[ce] ? we(y, m, h, 2) : ce--);
      }
    }
  }, we = (c, d, m, M, S = null) => {
    const { el: T, type: R, transition: V, children: P, shapeFlag: E } = c;
    if (E & 6) {
      we(c.component.subTree, d, m, M);
      return;
    }
    if (E & 128) {
      c.suspense.move(d, m, M);
      return;
    }
    if (E & 64) {
      R.move(c, d, m, Pe);
      return;
    }
    if (R === ee) {
      n(T, d, m);
      for (let I = 0; I < P.length; I++)
        we(P[I], d, m, M);
      n(c.anchor, d, m);
      return;
    }
    if (R === $n) {
      H(c, d, m);
      return;
    }
    if (M !== 2 && E & 1 && V)
      if (M === 0)
        V.beforeEnter(T), n(T, d, m), Ze(() => V.enter(T), S);
      else {
        const { leave: I, delayLeave: q, afterLeave: Z } = V, oe = () => {
          c.ctx.isUnmounted ? s(T) : n(T, d, m);
        }, pe = () => {
          T._isLeaving && T[Yo](
            !0
            /* cancelled */
          ), I(T, () => {
            oe(), Z && Z();
          });
        };
        q ? q(T, oe, pe) : pe();
      }
    else
      n(T, d, m);
  }, Ve = (c, d, m, M = !1, S = !1) => {
    const {
      type: T,
      props: R,
      ref: V,
      children: P,
      dynamicChildren: E,
      shapeFlag: J,
      patchFlag: I,
      dirs: q,
      cacheIndex: Z
    } = c;
    if (I === -2 && (S = !1), V != null && (wt(), gl(V, null, m, c, !0), St()), Z != null && (d.renderCache[Z] = void 0), J & 256) {
      d.ctx.deactivate(c);
      return;
    }
    const oe = J & 1 && q, pe = !el(c);
    let ce;
    if (pe && (ce = R && R.onVnodeBeforeUnmount) && dt(ce, d, c), J & 6)
      Pl(c.component, m, M);
    else {
      if (J & 128) {
        c.suspense.unmount(m, M);
        return;
      }
      oe && Dt(c, null, d, "beforeUnmount"), J & 64 ? c.type.remove(
        c,
        d,
        m,
        Pe,
        M
      ) : E && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !E.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (T !== ee || I > 0 && I & 64) ? at(
        E,
        d,
        m,
        !1,
        !0
      ) : (T === ee && I & 384 || !S && J & 16) && at(P, d, m), M && Mt(c);
    }
    (pe && (ce = R && R.onVnodeUnmounted) || oe) && Ze(() => {
      ce && dt(ce, d, c), oe && Dt(c, null, d, "unmounted");
    }, m);
  }, Mt = (c) => {
    const { type: d, el: m, anchor: M, transition: S } = c;
    if (d === ee) {
      Ot(m, M);
      return;
    }
    if (d === $n) {
      j(c);
      return;
    }
    const T = () => {
      s(m), S && !S.persisted && S.afterLeave && S.afterLeave();
    };
    if (c.shapeFlag & 1 && S && !S.persisted) {
      const { leave: R, delayLeave: V } = S, P = () => R(m, T);
      V ? V(c.el, T, P) : P();
    } else
      T();
  }, Ot = (c, d) => {
    let m;
    for (; c !== d; )
      m = k(c), s(c), c = m;
    s(d);
  }, Pl = (c, d, m) => {
    const { bum: M, scope: S, job: T, subTree: R, um: V, m: P, a: E } = c;
    ks(P), ks(E), M && Nl(M), S.stop(), T && (T.flags |= 8, Ve(R, c, d, m)), V && Ze(V, d), Ze(() => {
      c.isUnmounted = !0;
    }, d);
  }, at = (c, d, m, M = !1, S = !1, T = 0) => {
    for (let R = T; R < c.length; R++)
      Ve(c[R], d, m, M, S);
  }, ie = (c) => {
    if (c.shapeFlag & 6)
      return ie(c.component.subTree);
    if (c.shapeFlag & 128)
      return c.suspense.next();
    const d = k(c.anchor || c.el), m = d && d[Jo];
    return m ? k(m) : d;
  };
  let Ut = !1;
  const Ht = (c, d, m) => {
    c == null ? d._vnode && Ve(d._vnode, null, null, !0) : w(
      d._vnode || null,
      c,
      d,
      null,
      null,
      null,
      m
    ), d._vnode = c, Ut || (Ut = !0, ps(), gi(), Ut = !1);
  }, Pe = {
    p: w,
    um: Ve,
    m: we,
    r: Mt,
    mt: Ke,
    mc: Q,
    pc: $,
    pbc: ue,
    n: ie,
    o: e
  };
  return {
    render: Ht,
    hydrate: void 0,
    createApp: mr(Ht)
  };
}
function Cn({ type: e, props: t }, l) {
  return l === "svg" && e === "foreignObject" || l === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : l;
}
function Ft({ effect: e, job: t }, l) {
  l ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function $r(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Fi(e, t, l = !1) {
  const n = e.children, s = t.children;
  if (G(n) && G(s))
    for (let i = 0; i < n.length; i++) {
      const o = n[i];
      let r = s[i];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = s[i] = Vt(s[i]), r.el = o.el), !l && r.patchFlag !== -2 && Fi(o, r)), r.type === vn && // avoid cached text nodes retaining detached dom nodes
      r.patchFlag !== -1 && (r.el = o.el), r.type === $t && !r.el && (r.el = o.el);
    }
}
function Tr(e) {
  const t = e.slice(), l = [0];
  let n, s, i, o, r;
  const a = e.length;
  for (n = 0; n < a; n++) {
    const f = e[n];
    if (f !== 0) {
      if (s = l[l.length - 1], e[s] < f) {
        t[n] = s, l.push(n);
        continue;
      }
      for (i = 0, o = l.length - 1; i < o; )
        r = i + o >> 1, e[l[r]] < f ? i = r + 1 : o = r;
      f < e[l[i]] && (i > 0 && (t[n] = l[i - 1]), l[i] = n);
    }
  }
  for (i = l.length, o = l[i - 1]; i-- > 0; )
    l[i] = o, o = t[o];
  return l;
}
function Ni(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Ni(t);
}
function ks(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const Er = Symbol.for("v-scx"), Mr = () => Ll(Er);
function Or(e, t) {
  return hn(e, null, t);
}
function Ar(e, t) {
  return hn(
    e,
    null,
    { flush: "sync" }
  );
}
function ke(e, t, l) {
  return hn(e, t, l);
}
function hn(e, t, l = fe) {
  const { immediate: n, deep: s, flush: i, once: o } = l, r = Ne({}, l), a = t && n || !t && i !== "post";
  let f;
  if ($l) {
    if (i === "sync") {
      const _ = Mr();
      f = _.__watcherHandles || (_.__watcherHandles = []);
    } else if (!a) {
      const _ = () => {
      };
      return _.stop = vt, _.resume = vt, _.pause = vt, _;
    }
  }
  const u = Re;
  r.call = (_, O, w) => mt(_, u, O, w);
  let p = !1;
  i === "post" ? r.scheduler = (_) => {
    Ze(_, u && u.suspense);
  } : i !== "sync" && (p = !0, r.scheduler = (_, O) => {
    O ? _() : ls(_);
  }), r.augmentJob = (_) => {
    t && (_.flags |= 4), p && (_.flags |= 2, u && (_.id = u.uid, _.i = u));
  };
  const k = Bo(e, t, r);
  return $l && (f ? f.push(k) : a && k()), k;
}
function Vr(e, t, l) {
  const n = this.proxy, s = Ce(e) ? e.includes(".") ? Li(n, e) : () => n[e] : e.bind(n, n);
  let i;
  ne(t) ? i = t : (i = t.handler, l = t);
  const o = Vl(this), r = hn(s, i.bind(n), l);
  return o(), r;
}
function Li(e, t) {
  const l = t.split(".");
  return () => {
    let n = e;
    for (let s = 0; s < l.length && n; s++)
      n = n[l[s]];
    return n;
  };
}
function Ct(e, t, l = fe) {
  const n = rs(), s = tt(t), i = Tt(t), o = ji(e, s), r = Lo((a, f) => {
    let u, p = fe, k;
    return Ar(() => {
      const _ = e[s];
      Xe(u, _) && (u = _, f());
    }), {
      get() {
        return a(), l.get ? l.get(u) : u;
      },
      set(_) {
        const O = l.set ? l.set(_) : _;
        if (!Xe(O, u) && !(p !== fe && Xe(_, p)))
          return;
        const w = n.vnode.props;
        w && // check if parent has passed v-model
        (t in w || s in w || i in w) && (`onUpdate:${t}` in w || `onUpdate:${s}` in w || `onUpdate:${i}` in w) || (u = _, f()), n.emit(`update:${t}`, O), Xe(_, O) && Xe(_, p) && !Xe(O, k) && f(), p = _, k = O;
      }
    };
  });
  return r[Symbol.iterator] = () => {
    let a = 0;
    return {
      next() {
        return a < 2 ? { value: a++ ? o || fe : r, done: !1 } : { done: !0 };
      }
    };
  }, r;
}
const ji = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${tt(t)}Modifiers`] || e[`${Tt(t)}Modifiers`];
function Pr(e, t, ...l) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || fe;
  let s = l;
  const i = t.startsWith("update:"), o = i && ji(n, t.slice(7));
  o && (o.trim && (s = l.map((u) => Ce(u) ? u.trim() : u)), o.number && (s = l.map(zl)));
  let r, a = n[r = yn(t)] || // also try camelCase event handler (#2249)
  n[r = yn(tt(t))];
  !a && i && (a = n[r = yn(Tt(t))]), a && mt(
    a,
    e,
    6,
    s
  );
  const f = n[r + "Once"];
  if (f) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[r])
      return;
    e.emitted[r] = !0, mt(
      f,
      e,
      6,
      s
    );
  }
}
const Ir = /* @__PURE__ */ new WeakMap();
function Ki(e, t, l = !1) {
  const n = l ? Ir : t.emitsCache, s = n.get(e);
  if (s !== void 0)
    return s;
  const i = e.emits;
  let o = {}, r = !1;
  if (!ne(e)) {
    const a = (f) => {
      const u = Ki(f, t, !0);
      u && (r = !0, Ne(o, u));
    };
    !l && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !i && !r ? (me(e) && n.set(e, null), null) : (G(i) ? i.forEach((a) => o[a] = null) : Ne(o, i), me(e) && n.set(e, o), o);
}
function pn(e, t) {
  return !e || !nn(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), he(e, t[0].toLowerCase() + t.slice(1)) || he(e, Tt(t)) || he(e, t));
}
function xs(e) {
  const {
    type: t,
    vnode: l,
    proxy: n,
    withProxy: s,
    propsOptions: [i],
    slots: o,
    attrs: r,
    emit: a,
    render: f,
    renderCache: u,
    props: p,
    data: k,
    setupState: _,
    ctx: O,
    inheritAttrs: w
  } = e, C = Gl(e);
  let U, Y;
  try {
    if (l.shapeFlag & 4) {
      const j = s || n, se = j;
      U = pt(
        f.call(
          se,
          j,
          u,
          p,
          _,
          k,
          O
        )
      ), Y = r;
    } else {
      const j = t;
      U = pt(
        j.length > 1 ? j(
          p,
          { attrs: r, slots: o, emit: a }
        ) : j(
          p,
          null
        )
      ), Y = t.props ? r : Rr(r);
    }
  } catch (j) {
    yl.length = 0, cn(j, e, 1), U = z($t);
  }
  let H = U;
  if (Y && w !== !1) {
    const j = Object.keys(Y), { shapeFlag: se } = H;
    j.length && se & 7 && (i && j.some(zn) && (Y = Ur(
      Y,
      i
    )), H = sl(H, Y, !1, !0));
  }
  return l.dirs && (H = sl(H, null, !1, !0), H.dirs = H.dirs ? H.dirs.concat(l.dirs) : l.dirs), l.transition && ns(H, l.transition), U = H, Gl(C), U;
}
const Rr = (e) => {
  let t;
  for (const l in e)
    (l === "class" || l === "style" || nn(l)) && ((t || (t = {}))[l] = e[l]);
  return t;
}, Ur = (e, t) => {
  const l = {};
  for (const n in e)
    (!zn(n) || !(n.slice(9) in t)) && (l[n] = e[n]);
  return l;
};
function Dr(e, t, l) {
  const { props: n, children: s, component: i } = e, { props: o, children: r, patchFlag: a } = t, f = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (l && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return n ? ws(n, o, f) : !!o;
    if (a & 8) {
      const u = t.dynamicProps;
      for (let p = 0; p < u.length; p++) {
        const k = u[p];
        if (o[k] !== n[k] && !pn(f, k))
          return !0;
      }
    }
  } else
    return (s || r) && (!r || !r.$stable) ? !0 : n === o ? !1 : n ? o ? ws(n, o, f) : !0 : !!o;
  return !1;
}
function ws(e, t, l) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let s = 0; s < n.length; s++) {
    const i = n[s];
    if (t[i] !== e[i] && !pn(l, i))
      return !0;
  }
  return !1;
}
function Fr({ vnode: e, parent: t }, l) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.el = e.el), n === e)
      (e = t.vnode).el = l, t = t.parent;
    else
      break;
  }
}
const Hi = (e) => e.__isSuspense;
function Nr(e, t) {
  t && t.pendingBranch ? G(e) ? t.effects.push(...e) : t.effects.push(e) : Wo(e);
}
const ee = Symbol.for("v-fgt"), vn = Symbol.for("v-txt"), $t = Symbol.for("v-cmt"), $n = Symbol.for("v-stc"), yl = [];
let et = null;
function v(e = !1) {
  yl.push(et = e ? null : []);
}
function Lr() {
  yl.pop(), et = yl[yl.length - 1] || null;
}
let Sl = 1;
function Ql(e, t = !1) {
  Sl += e, e < 0 && et && t && (et.hasOnce = !0);
}
function Bi(e) {
  return e.dynamicChildren = Sl > 0 ? et || Gt : null, Lr(), Sl > 0 && et && et.push(e), e;
}
function g(e, t, l, n, s, i) {
  return Bi(
    x(
      e,
      t,
      l,
      n,
      s,
      i,
      !0
    )
  );
}
function Se(e, t, l, n, s) {
  return Bi(
    z(
      e,
      t,
      l,
      n,
      s,
      !0
    )
  );
}
function Cl(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function cl(e, t) {
  return e.type === t.type && e.key === t.key;
}
const zi = ({ key: e }) => e ?? null, jl = ({
  ref: e,
  ref_key: t,
  ref_for: l
}) => (typeof e == "number" && (e = "" + e), e != null ? Ce(e) || De(e) || ne(e) ? { i: Ae, r: e, k: t, f: !!l } : e : null);
function x(e, t = null, l = null, n = 0, s = null, i = e === ee ? 0 : 1, o = !1, r = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && zi(t),
    ref: t && jl(t),
    scopeId: yi,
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
    dynamicProps: s,
    dynamicChildren: null,
    appContext: null,
    ctx: Ae
  };
  return r ? (os(a, l), i & 128 && e.normalize(a)) : l && (a.shapeFlag |= Ce(l) ? 8 : 16), Sl > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  et && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && et.push(a), a;
}
const z = jr;
function jr(e, t = null, l = null, n = 0, s = null, i = !1) {
  if ((!e || e === Ci) && (e = $t), Cl(e)) {
    const r = sl(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return l && os(r, l), Sl > 0 && !i && et && (r.shapeFlag & 6 ? et[et.indexOf(e)] = r : et.push(r)), r.patchFlag = -2, r;
  }
  if (Xr(e) && (e = e.__vccOpts), t) {
    t = Kr(t);
    let { class: r, style: a } = t;
    r && !Ce(r) && (t.class = qe(r)), me(a) && (ts(a) && !G(a) && (a = Ne({}, a)), t.style = Xt(a));
  }
  const o = Ce(e) ? 1 : Hi(e) ? 128 : Go(e) ? 64 : me(e) ? 4 : ne(e) ? 2 : 0;
  return x(
    e,
    t,
    l,
    n,
    s,
    o,
    i,
    !0
  );
}
function Kr(e) {
  return e ? ts(e) || Vi(e) ? Ne({}, e) : e : null;
}
function sl(e, t, l = !1, n = !1) {
  const { props: s, ref: i, patchFlag: o, children: r, transition: a } = e, f = t ? Kl(s || {}, t) : s, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: f,
    key: f && zi(f),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      l && i ? G(i) ? i.concat(jl(t)) : [i, jl(t)] : jl(t)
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
    patchFlag: t && e.type !== ee ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: e.ssContent && sl(e.ssContent),
    ssFallback: e.ssFallback && sl(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return a && n && ns(
    u,
    a.clone(u)
  ), u;
}
function ve(e = " ", t = 0) {
  return z(vn, null, e, t);
}
function L(e = "", t = !1) {
  return t ? (v(), Se($t, null, e)) : z($t, null, e);
}
function pt(e) {
  return e == null || typeof e == "boolean" ? z($t) : G(e) ? z(
    ee,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Cl(e) ? Vt(e) : z(vn, null, String(e));
}
function Vt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : sl(e);
}
function os(e, t) {
  let l = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (G(t))
    l = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const s = t.default;
      s && (s._c && (s._d = !1), os(e, s()), s._c && (s._d = !0));
      return;
    } else {
      l = 32;
      const s = t._;
      !s && !Vi(t) ? t._ctx = Ae : s === 3 && Ae && (Ae.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else ne(t) ? (t = { default: t, _ctx: Ae }, l = 32) : (t = String(t), n & 64 ? (l = 16, t = [ve(t)]) : l = 8);
  e.children = t, e.shapeFlag |= l;
}
function Kl(...e) {
  const t = {};
  for (let l = 0; l < e.length; l++) {
    const n = e[l];
    for (const s in n)
      if (s === "class")
        t.class !== n.class && (t.class = qe([t.class, n.class]));
      else if (s === "style")
        t.style = Xt([t.style, n.style]);
      else if (nn(s)) {
        const i = t[s], o = n[s];
        o && i !== o && !(G(i) && i.includes(o)) && (t[s] = i ? [].concat(i, o) : o);
      } else s !== "" && (t[s] = n[s]);
  }
  return t;
}
function dt(e, t, l, n = null) {
  mt(e, t, 7, [
    l,
    n
  ]);
}
const Hr = Mi();
let Br = 0;
function zr(e, t, l) {
  const n = e.type, s = (t ? t.appContext : e.appContext) || Hr, i = {
    uid: Br++,
    vnode: e,
    type: n,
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
    scope: new vo(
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
    propsOptions: Ii(n, s),
    emitsOptions: Ki(n, s),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: fe,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: fe,
    data: fe,
    props: fe,
    attrs: fe,
    slots: fe,
    refs: fe,
    setupState: fe,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Pr.bind(null, i), e.ce && e.ce(i), i;
}
let Re = null;
const rs = () => Re || Ae;
let en, Ln;
{
  const e = rn(), t = (l, n) => {
    let s;
    return (s = e[l]) || (s = e[l] = []), s.push(n), (i) => {
      s.length > 1 ? s.forEach((o) => o(i)) : s[0](i);
    };
  };
  en = t(
    "__VUE_INSTANCE_SETTERS__",
    (l) => Re = l
  ), Ln = t(
    "__VUE_SSR_SETTERS__",
    (l) => $l = l
  );
}
const Vl = (e) => {
  const t = Re;
  return en(e), e.scope.on(), () => {
    e.scope.off(), en(t);
  };
}, Ss = () => {
  Re && Re.scope.off(), en(null);
};
function qi(e) {
  return e.vnode.shapeFlag & 4;
}
let $l = !1;
function qr(e, t = !1, l = !1) {
  t && Ln(t);
  const { props: n, children: s } = e.vnode, i = qi(e);
  br(e, n, i, t), xr(e, s, l || t);
  const o = i ? Wr(e, t) : void 0;
  return t && Ln(!1), o;
}
function Wr(e, t) {
  const l = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ur);
  const { setup: n } = l;
  if (n) {
    wt();
    const s = e.setupContext = n.length > 1 ? Gr(e) : null, i = Vl(e), o = Ml(
      n,
      e,
      0,
      [
        e.props,
        s
      ]
    ), r = zs(o);
    if (St(), i(), (r || e.sp) && !el(e) && _i(e), r) {
      if (o.then(Ss, Ss), t)
        return o.then((a) => {
          Cs(e, a);
        }).catch((a) => {
          cn(a, e, 0);
        });
      e.asyncDep = o;
    } else
      Cs(e, o);
  } else
    Wi(e);
}
function Cs(e, t, l) {
  ne(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : me(t) && (e.setupState = pi(t)), Wi(e);
}
function Wi(e, t, l) {
  const n = e.type;
  e.render || (e.render = n.render || vt);
  {
    const s = Vl(e);
    wt();
    try {
      cr(e);
    } finally {
      St(), s();
    }
  }
}
const Jr = {
  get(e, t) {
    return Ie(e, "get", ""), e[t];
  }
};
function Gr(e) {
  const t = (l) => {
    e.exposed = l || {};
  };
  return {
    attrs: new Proxy(e.attrs, Jr),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function mn(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(pi(Uo(e.exposed)), {
    get(t, l) {
      if (l in t)
        return t[l];
      if (l in bl)
        return bl[l](e);
    },
    has(t, l) {
      return l in t || l in bl;
    }
  })) : e.proxy;
}
function Yr(e, t = !0) {
  return ne(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Xr(e) {
  return ne(e) && "__vccOpts" in e;
}
const le = (e, t) => Ko(e, t, $l);
function Ue(e, t, l) {
  try {
    Ql(-1);
    const n = arguments.length;
    return n === 2 ? me(t) && !G(t) ? Cl(t) ? z(e, null, [t]) : z(e, t) : z(e, null, t) : (n > 3 ? l = Array.prototype.slice.call(arguments, 2) : n === 3 && Cl(l) && (l = [l]), z(e, t, l));
  } finally {
    Ql(1);
  }
}
const Zr = "3.5.22";
/**
* @vue/runtime-dom v3.5.22
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let jn;
const $s = typeof window < "u" && window.trustedTypes;
if ($s)
  try {
    jn = /* @__PURE__ */ $s.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Ji = jn ? (e) => jn.createHTML(e) : (e) => e, Qr = "http://www.w3.org/2000/svg", ea = "http://www.w3.org/1998/Math/MathML", yt = typeof document < "u" ? document : null, Ts = yt && /* @__PURE__ */ yt.createElement("template"), ta = {
  insert: (e, t, l) => {
    t.insertBefore(e, l || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, l, n) => {
    const s = t === "svg" ? yt.createElementNS(Qr, e) : t === "mathml" ? yt.createElementNS(ea, e) : l ? yt.createElement(e, { is: l }) : yt.createElement(e);
    return e === "select" && n && n.multiple != null && s.setAttribute("multiple", n.multiple), s;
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
  insertStaticContent(e, t, l, n, s, i) {
    const o = l ? l.previousSibling : t.lastChild;
    if (s && (s === i || s.nextSibling))
      for (; t.insertBefore(s.cloneNode(!0), l), !(s === i || !(s = s.nextSibling)); )
        ;
    else {
      Ts.innerHTML = Ji(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const r = Ts.content;
      if (n === "svg" || n === "mathml") {
        const a = r.firstChild;
        for (; a.firstChild; )
          r.appendChild(a.firstChild);
        r.removeChild(a);
      }
      t.insertBefore(r, l);
    }
    return [
      // first
      o ? o.nextSibling : t.firstChild,
      // last
      l ? l.previousSibling : t.lastChild
    ];
  }
}, la = Symbol("_vtc");
function na(e, t, l) {
  const n = e[la];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : l ? e.setAttribute("class", t) : e.className = t;
}
const tn = Symbol("_vod"), Gi = Symbol("_vsh"), Hl = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: l }) {
    e[tn] = e.style.display === "none" ? "" : e.style.display, l && t ? l.beforeEnter(e) : fl(e, t);
  },
  mounted(e, { value: t }, { transition: l }) {
    l && t && l.enter(e);
  },
  updated(e, { value: t, oldValue: l }, { transition: n }) {
    !t != !l && (n ? t ? (n.beforeEnter(e), fl(e, !0), n.enter(e)) : n.leave(e, () => {
      fl(e, !1);
    }) : fl(e, t));
  },
  beforeUnmount(e, { value: t }) {
    fl(e, t);
  }
};
function fl(e, t) {
  e.style.display = t ? e[tn] : "none", e[Gi] = !t;
}
const sa = Symbol(""), ia = /(?:^|;)\s*display\s*:/;
function oa(e, t, l) {
  const n = e.style, s = Ce(l);
  let i = !1;
  if (l && !s) {
    if (t)
      if (Ce(t))
        for (const o of t.split(";")) {
          const r = o.slice(0, o.indexOf(":")).trim();
          l[r] == null && Bl(n, r, "");
        }
      else
        for (const o in t)
          l[o] == null && Bl(n, o, "");
    for (const o in l)
      o === "display" && (i = !0), Bl(n, o, l[o]);
  } else if (s) {
    if (t !== l) {
      const o = n[sa];
      o && (l += ";" + o), n.cssText = l, i = ia.test(l);
    }
  } else t && e.removeAttribute("style");
  tn in e && (e[tn] = i ? n.display : "", e[Gi] && (n.display = "none"));
}
const Es = /\s*!important$/;
function Bl(e, t, l) {
  if (G(l))
    l.forEach((n) => Bl(e, t, n));
  else if (l == null && (l = ""), t.startsWith("--"))
    e.setProperty(t, l);
  else {
    const n = ra(e, t);
    Es.test(l) ? e.setProperty(
      Tt(n),
      l.replace(Es, ""),
      "important"
    ) : e[n] = l;
  }
}
const Ms = ["Webkit", "Moz", "ms"], Tn = {};
function ra(e, t) {
  const l = Tn[t];
  if (l)
    return l;
  let n = tt(t);
  if (n !== "filter" && n in e)
    return Tn[t] = n;
  n = on(n);
  for (let s = 0; s < Ms.length; s++) {
    const i = Ms[s] + n;
    if (i in e)
      return Tn[t] = i;
  }
  return t;
}
const Os = "http://www.w3.org/1999/xlink";
function As(e, t, l, n, s, i = ho(t)) {
  n && t.startsWith("xlink:") ? l == null ? e.removeAttributeNS(Os, t.slice(6, t.length)) : e.setAttributeNS(Os, t, l) : l == null || i && !Gs(l) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : ft(l) ? String(l) : l
  );
}
function Vs(e, t, l, n, s) {
  if (t === "innerHTML" || t === "textContent") {
    l != null && (e[t] = t === "innerHTML" ? Ji(l) : l);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const r = i === "OPTION" ? e.getAttribute("value") || "" : e.value, a = l == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(l);
    (r !== a || !("_value" in e)) && (e.value = a), l == null && e.removeAttribute(t), e._value = l;
    return;
  }
  let o = !1;
  if (l === "" || l == null) {
    const r = typeof e[t];
    r === "boolean" ? l = Gs(l) : l == null && r === "string" ? (l = "", o = !0) : r === "number" && (l = 0, o = !0);
  }
  try {
    e[t] = l;
  } catch {
  }
  o && e.removeAttribute(s || t);
}
function xt(e, t, l, n) {
  e.addEventListener(t, l, n);
}
function aa(e, t, l, n) {
  e.removeEventListener(t, l, n);
}
const Ps = Symbol("_vei");
function ua(e, t, l, n, s = null) {
  const i = e[Ps] || (e[Ps] = {}), o = i[t];
  if (n && o)
    o.value = n;
  else {
    const [r, a] = ca(t);
    if (n) {
      const f = i[t] = ha(
        n,
        s
      );
      xt(e, r, f, a);
    } else o && (aa(e, r, o, a), i[t] = void 0);
  }
}
const Is = /(?:Once|Passive|Capture)$/;
function ca(e) {
  let t;
  if (Is.test(e)) {
    t = {};
    let n;
    for (; n = e.match(Is); )
      e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Tt(e.slice(2)), t];
}
let En = 0;
const fa = /* @__PURE__ */ Promise.resolve(), da = () => En || (fa.then(() => En = 0), En = Date.now());
function ha(e, t) {
  const l = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= l.attached)
      return;
    mt(
      pa(n, l.value),
      t,
      5,
      [n]
    );
  };
  return l.value = e, l.attached = da(), l;
}
function pa(e, t) {
  if (G(t)) {
    const l = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      l.call(e), e._stopped = !0;
    }, t.map(
      (n) => (s) => !s._stopped && n && n(s)
    );
  } else
    return t;
}
const Rs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, va = (e, t, l, n, s, i) => {
  const o = s === "svg";
  t === "class" ? na(e, n, o) : t === "style" ? oa(e, l, n) : nn(t) ? zn(t) || ua(e, t, l, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : ma(e, t, n, o)) ? (Vs(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && As(e, t, n, o, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !Ce(n)) ? Vs(e, tt(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), As(e, t, n, o));
};
function ma(e, t, l, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Rs(t) && ne(l));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const s = e.tagName;
    if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE")
      return !1;
  }
  return Rs(t) && Ce(l) ? !1 : t in e;
}
const Rt = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return G(t) ? (l) => Nl(t, l) : t;
};
function ga(e) {
  e.target.composing = !0;
}
function Us(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const ot = Symbol("_assign"), Tl = {
  created(e, { modifiers: { lazy: t, trim: l, number: n } }, s) {
    e[ot] = Rt(s);
    const i = n || s.props && s.props.type === "number";
    xt(e, t ? "change" : "input", (o) => {
      if (o.target.composing) return;
      let r = e.value;
      l && (r = r.trim()), i && (r = zl(r)), e[ot](r);
    }), l && xt(e, "change", () => {
      e.value = e.value.trim();
    }), t || (xt(e, "compositionstart", ga), xt(e, "compositionend", Us), xt(e, "change", Us));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: l, modifiers: { lazy: n, trim: s, number: i } }, o) {
    if (e[ot] = Rt(o), e.composing) return;
    const r = (i || e.type === "number") && !/^0\d/.test(e.value) ? zl(e.value) : e.value, a = t ?? "";
    r !== a && (document.activeElement === e && e.type !== "range" && (n && t === l || s && e.value.trim() === a) || (e.value = a));
  }
}, ba = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, l) {
    e[ot] = Rt(l), xt(e, "change", () => {
      const n = e._modelValue, s = il(e), i = e.checked, o = e[ot];
      if (G(n)) {
        const r = Jn(n, s), a = r !== -1;
        if (i && !a)
          o(n.concat(s));
        else if (!i && a) {
          const f = [...n];
          f.splice(r, 1), o(f);
        }
      } else if (rl(n)) {
        const r = new Set(n);
        i ? r.add(s) : r.delete(s), o(r);
      } else
        o(Yi(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Ds,
  beforeUpdate(e, t, l) {
    e[ot] = Rt(l), Ds(e, t, l);
  }
};
function Ds(e, { value: t, oldValue: l }, n) {
  e._modelValue = t;
  let s;
  if (G(t))
    s = Jn(t, n.props.value) > -1;
  else if (rl(t))
    s = t.has(n.props.value);
  else {
    if (t === l) return;
    s = Kt(t, Yi(e, !0));
  }
  e.checked !== s && (e.checked = s);
}
const ya = {
  created(e, { value: t }, l) {
    e.checked = Kt(t, l.props.value), e[ot] = Rt(l), xt(e, "change", () => {
      e[ot](il(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: l }, n) {
    e[ot] = Rt(n), t !== l && (e.checked = Kt(t, n.props.value));
  }
}, _l = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: l } }, n) {
    const s = rl(t);
    xt(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (o) => o.selected).map(
        (o) => l ? zl(il(o)) : il(o)
      );
      e[ot](
        e.multiple ? s ? new Set(i) : i : i[0]
      ), e._assigning = !0, Ol(() => {
        e._assigning = !1;
      });
    }), e[ot] = Rt(n);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Fs(e, t);
  },
  beforeUpdate(e, t, l) {
    e[ot] = Rt(l);
  },
  updated(e, { value: t }) {
    e._assigning || Fs(e, t);
  }
};
function Fs(e, t) {
  const l = e.multiple, n = G(t);
  if (!(l && !n && !rl(t))) {
    for (let s = 0, i = e.options.length; s < i; s++) {
      const o = e.options[s], r = il(o);
      if (l)
        if (n) {
          const a = typeof r;
          a === "string" || a === "number" ? o.selected = t.some((f) => String(f) === String(r)) : o.selected = Jn(t, r) > -1;
        } else
          o.selected = t.has(r);
      else if (Kt(il(o), t)) {
        e.selectedIndex !== s && (e.selectedIndex = s);
        return;
      }
    }
    !l && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function il(e) {
  return "_value" in e ? e._value : e.value;
}
function Yi(e, t) {
  const l = t ? "_trueValue" : "_falseValue";
  return l in e ? e[l] : t;
}
const _a = {
  created(e, t, l) {
    Dl(e, t, l, null, "created");
  },
  mounted(e, t, l) {
    Dl(e, t, l, null, "mounted");
  },
  beforeUpdate(e, t, l, n) {
    Dl(e, t, l, n, "beforeUpdate");
  },
  updated(e, t, l, n) {
    Dl(e, t, l, n, "updated");
  }
};
function ka(e, t) {
  switch (e) {
    case "SELECT":
      return _l;
    case "TEXTAREA":
      return Tl;
    default:
      switch (t) {
        case "checkbox":
          return ba;
        case "radio":
          return ya;
        default:
          return Tl;
      }
  }
}
function Dl(e, t, l, n, s) {
  const o = ka(
    e.tagName,
    l.props && l.props.type
  )[s];
  o && o(e, t, l, n);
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
  exact: (e, t) => xa.some((l) => e[`${l}Key`] && !t.includes(l))
}, Fe = (e, t) => {
  const l = e._withMods || (e._withMods = {}), n = t.join(".");
  return l[n] || (l[n] = ((s, ...i) => {
    for (let o = 0; o < t.length; o++) {
      const r = wa[t[o]];
      if (r && r(s, t)) return;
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
}, ol = (e, t) => {
  const l = e._withKeys || (e._withKeys = {}), n = t.join(".");
  return l[n] || (l[n] = ((s) => {
    if (!("key" in s))
      return;
    const i = Tt(s.key);
    if (t.some(
      (o) => o === i || Sa[o] === i
    ))
      return e(s);
  }));
}, Ca = /* @__PURE__ */ Ne({ patchProp: va }, ta);
let Ns;
function $a() {
  return Ns || (Ns = Sr(Ca));
}
const Ta = ((...e) => {
  const t = $a().createApp(...e), { mount: l } = t;
  return t.mount = (n) => {
    const s = Ma(n);
    if (!s) return;
    const i = t._component;
    !ne(i) && !i.render && !i.template && (i.template = s.innerHTML), s.nodeType === 1 && (s.textContent = "");
    const o = l(s, !1, Ea(s));
    return s instanceof Element && (s.removeAttribute("v-cloak"), s.setAttribute("data-v-app", "")), o;
  }, t;
});
function Ea(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Ma(e) {
  return Ce(e) ? document.querySelector(e) : e;
}
const Oa = ["type", "aria-label", "data-size", "data-variant", "data-tone", "disabled", "aria-busy"], Aa = {
  key: 0,
  class: "ck-spin",
  "aria-hidden": "true"
}, Qe = {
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
    return (t, l) => (v(), g("button", {
      type: e.type,
      class: qe(["btn ck-button", { "ck-square": e.iconLabel }]),
      "aria-label": e.iconLabel,
      "data-size": e.size,
      "data-variant": e.variant,
      "data-tone": e.tone,
      disabled: e.disabled || e.busy,
      "aria-busy": e.busy
    }, [
      e.busy ? (v(), g("span", Aa)) : ye(t.$slots, "icon", { key: 1 }),
      ye(t.$slots, "default")
    ], 10, Oa));
  }
};
function Lt(e) {
  return String(e ?? "").toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹٠-٩]/g, (t) => t.charCodeAt(0) & 15).replace(/[\s‌]+/g, "");
}
const Va = ["for"], Pa = { class: "ck-entry" }, Ia = ["aria-required", "required", "id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-autocomplete", "disabled", "readonly", "value", "placeholder"], Ra = ["disabled"], Ua = ["aria-label", "disabled"], Da = ["aria-label", "aria-multiselectable", "aria-busy", "id"], Fa = ["role", "aria-label"], Na = { key: 0 }, La = ["data-value", "id", "aria-selected", "aria-disabled", "data-active", "onClick"], ja = { "aria-hidden": "true" }, Ka = {
  key: 0,
  role: "status"
}, Ha = {
  key: 0,
  class: "ck-chips"
}, Ba = ["disabled", "aria-label", "onClick"], za = {
  key: 1,
  "aria-live": "polite"
}, Xi = {
  __name: "ComboBox",
  props: /* @__PURE__ */ rt({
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
  emits: /* @__PURE__ */ rt(["search", "navigate"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = Ct(e, "modelValue"), s = t, i = Al(), o = W(), r = W(), a = W(!1), f = W(""), u = W(-1), p = le(
      () => l.multiple ? n.value ?? [] : n.value == null ? [] : [n.value]
    ), k = le(
      () => l.options.map(
        (A) => typeof A == "string" ? { value: A, label: A } : A
      )
    ), _ = le(
      () => new Map(k.value.map((A) => [A.value, A.label]))
    ), O = le(
      () => k.value.map((A) => {
        const D = l.grouped ? A.group || "سایر" : "";
        return {
          item: A,
          key: D,
          term: Lt(A.label + " " + D + " " + (A.keywords || ""))
        };
      })
    ), w = le(() => {
      const A = /* @__PURE__ */ new Map();
      if (l.loading) return [];
      const D = Lt(f.value);
      for (const { item: $, key: F, term: B } of O.value)
        B.includes(D) && (A.has(F) || A.set(F, []), A.get(F).push($));
      let K = 0;
      return Array.from(A, ([$, F]) => ({
        name: $,
        rows: F.map((B) => ({ ...B, index: K++ }))
      }));
    }), C = le(() => w.value.flatMap((A) => A.rows)), U = (A) => p.value.includes(A.value), Y = (A) => A.disabled || !U(A) && l.multiple && l.max != null && p.value.length >= l.max, H = le(() => C.value.filter((A) => !Y(A)));
    function j(A) {
      u.value = A, Ol(
        () => {
          var D, K;
          return (K = (D = o.value) == null ? void 0 : D.querySelector('[data-active="true"]')) == null ? void 0 : K.scrollIntoView({ block: "nearest" });
        }
      );
    }
    function se() {
      var A;
      j(((A = H.value.find(U) || H.value[0]) == null ? void 0 : A.index) ?? -1);
    }
    ke(H, () => {
      a.value && se();
    }), ke(f, (A) => s("search", A)), ke(
      () => l.disabled,
      (A) => {
        A && ue();
      }
    );
    function be() {
      r.value.focus(), a.value ? ue() : Me();
    }
    const ae = W();
    function Q() {
      if (!a.value || !ae.value) return;
      const A = o.value.getBoundingClientRect(), D = ae.value, K = Math.max(A.width, 184), $ = getComputedStyle(o.value).direction === "rtl" ? A.right - K : A.left, F = innerHeight - A.bottom < 190 && A.top > innerHeight - A.bottom;
      Object.assign(D.style, {
        width: K + "px",
        left: Math.max(8, Math.min($, innerWidth - K - 8)) + "px",
        top: F ? "auto" : A.bottom + 5 + "px",
        bottom: F ? innerHeight - A.top + 5 + "px" : "auto"
      });
    }
    ke(a, (A, D, K) => {
      !l.navigation || !A || (Q(), window.addEventListener("scroll", Q, !0), window.addEventListener("resize", Q), K(() => {
        window.removeEventListener("scroll", Q, !0), window.removeEventListener("resize", Q);
      }));
    }, { flush: "post" });
    function Me() {
      l.disabled || a.value || (a.value = !0, se());
    }
    function ue() {
      a.value = !1, f.value = "", u.value = -1;
    }
    function Je(A) {
      n.value = p.value.filter((D) => D !== A), r.value.focus();
    }
    function Le(A) {
      !A || Y(A) || (l.multiple ? (U(A) ? Je(A.value) : n.value = [...p.value, A.value], f.value = "") : (l.navigation ? s("navigate", A.value) : n.value = A.value, ue()), r.value.focus());
    }
    function je(A) {
      if (A.isComposing) return;
      if (A.key === "Backspace" && l.multiple && !f.value && p.value.length) {
        A.preventDefault(), Je(p.value.at(-1));
        return;
      }
      if (A.key === "Escape" && a.value) {
        A.preventDefault(), A.stopPropagation(), ue();
        return;
      }
      if (A.key === "Tab") {
        ue();
        return;
      }
      if (A.key === "Enter" || !l.searchable && A.key === " ") {
        A.preventDefault(), a.value ? Le(C.value[u.value]) : Me();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(A.key) || l.searchable && ["Home", "End"].includes(A.key) && f.value)
        return;
      A.preventDefault();
      const D = H.value, K = a.value;
      if (Me(), !D.length) return;
      const $ = D.findIndex((B) => B.index === u.value), F = A.key === "Home" ? 0 : A.key === "End" ? D.length - 1 : K ? ($ + (A.key === "ArrowDown" ? 1 : -1) + D.length) % D.length : A.key === "ArrowUp" ? D.length - 1 : Math.max($, 0);
      j(D[F].index);
    }
    function Ke(A) {
      var D;
      !o.value.contains(A.target) && !((D = o.value.closest("dialog")) != null && D.contains(A.target)) && ue();
    }
    return dn(() => document.addEventListener("pointerdown", Ke)), al(() => document.removeEventListener("pointerdown", Ke)), (A, D) => (v(), g("div", {
      class: "ck-combo",
      ref_key: "root",
      ref: o,
      onFocusout: D[4] || (D[4] = (K) => {
        o.value.contains(K.relatedTarget) || ue();
      })
    }, [
      x("label", { for: te(i) }, N(e.label), 9, Va),
      x("div", Pa, [
        x("input", {
          ref_key: "input",
          ref: r,
          role: "combobox",
          "aria-required": e.required,
          required: e.required && !p.value.some((K) => K != null && K !== ""),
          id: te(i),
          "aria-expanded": a.value,
          "aria-controls": te(i) + "-list",
          "aria-activedescendant": a.value && u.value >= 0 ? te(i) + "-opt" + u.value : void 0,
          "aria-autocomplete": e.searchable ? "list" : "none",
          autocomplete: "off",
          disabled: e.disabled,
          readonly: !e.searchable,
          value: a.value && e.searchable ? f.value : e.multiple ? "" : _.value.get(n.value) ?? n.value ?? "",
          placeholder: a.value && e.searchable ? "جست‌وجو…" : e.placeholder,
          onKeydown: je,
          onClick: Me,
          onInput: D[0] || (D[0] = (K) => {
            Me(), f.value = K.target.value;
          })
        }, null, 40, Ia),
        e.clearable && p.value.length ? (v(), g("button", {
          key: 0,
          type: "button",
          disabled: e.disabled,
          "aria-label": "پاک کردن انتخاب",
          onClick: D[1] || (D[1] = (K) => {
            n.value = e.multiple ? [] : null, ue(), r.value.focus();
          })
        }, " × ", 8, Ra)) : L("", !0),
        x("button", {
          type: "button",
          tabindex: "-1",
          "aria-label": a.value ? "بستن فهرست" : "باز کردن فهرست",
          disabled: e.disabled,
          onMousedown: D[2] || (D[2] = Fe(() => {
          }, ["prevent"])),
          onClick: be
        }, [...D[5] || (D[5] = [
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
        ])], 40, Ua)
      ]),
      st(x("div", {
        class: "ck-list",
        ref_key: "popup",
        ref: ae,
        role: "listbox",
        "aria-label": e.label,
        "aria-multiselectable": e.multiple,
        "aria-busy": e.loading,
        id: te(i) + "-list",
        onMousedown: D[3] || (D[3] = Fe(() => {
        }, ["prevent"]))
      }, [
        (v(!0), g(ee, null, _e(w.value, (K) => (v(), g("div", {
          key: K.name,
          role: K.name ? "group" : void 0,
          "aria-label": K.name || void 0
        }, [
          K.name ? (v(), g("strong", Na, N(K.name), 1)) : L("", !0),
          (v(!0), g(ee, null, _e(K.rows, ($) => (v(), g("div", {
            key: $.value,
            "data-value": $.value,
            role: "option",
            id: te(i) + "-opt" + $.index,
            "aria-selected": U($),
            "aria-disabled": !!Y($),
            "data-active": u.value === $.index,
            onClick: (F) => Le($)
          }, [
            ve(N($.label), 1),
            x("span", ja, N(U($) ? "✓" : ""), 1)
          ], 8, La))), 128))
        ], 8, Fa))), 128)),
        C.value.length ? L("", !0) : (v(), g("p", Ka, N(e.loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد"), 1))
      ], 40, Da), [
        [Hl, a.value]
      ]),
      e.multiple && p.value.length ? (v(), g("div", Ha, [
        (v(!0), g(ee, null, _e(p.value, (K) => (v(), g("span", {
          class: "pill",
          key: K
        }, [
          ve(N(_.value.get(K) ?? K), 1),
          x("button", {
            type: "button",
            disabled: e.disabled,
            "aria-label": "حذف " + (_.value.get(K) ?? K),
            onClick: ($) => Je(K)
          }, " × ", 8, Ba)
        ]))), 128))
      ])) : L("", !0),
      e.multiple && e.max != null ? (v(), g("small", za, N(p.value.length) + " از " + N(e.max) + " انتخاب شده", 1)) : L("", !0)
    ], 544));
  }
}, ll = {
  __name: "SelectBox",
  setup(e) {
    const t = W(), l = di([]), n = W(), s = W(""), i = W(!1), o = W(!1);
    let r = "";
    function a() {
      var O, w, C;
      const u = (O = t.value) == null ? void 0 : O.querySelector("select");
      if (!u) return;
      const p = Array.from(u.options, (U, Y) => ({ label: U.label, value: Y, disabled: U.disabled })), k = JSON.stringify(p);
      k !== r && (l.value = p, r = k), n.value = u.selectedIndex < 0 ? null : u.selectedIndex, i.value = u.disabled, o.value = u.required && !u.value;
      const _ = u.closest("label");
      s.value = u.getAttribute("aria-label") || ((C = (w = _ == null ? void 0 : _.firstChild) == null ? void 0 : w.textContent) == null ? void 0 : C.trim()) || u.name || "انتخاب";
    }
    function f(u) {
      const p = t.value.querySelector("select");
      p.selectedIndex = u, p.dispatchEvent(new Event("change", { bubbles: !0 })), Ol(a);
    }
    return dn(a), wi(a), (u, p) => (v(), g("span", {
      class: "choice",
      ref_key: "root",
      ref: t
    }, [
      x("span", {
        hidden: "",
        onChange: a,
        onInvalidCapture: p[0] || (p[0] = Fe((k) => {
          var _;
          return (_ = t.value.querySelector("input")) == null ? void 0 : _.focus();
        }, ["prevent"]))
      }, [
        ye(u.$slots, "default")
      ], 32),
      z(Xi, {
        label: s.value,
        options: l.value,
        disabled: i.value,
        required: o.value,
        searchable: l.value.length > 6,
        "model-value": n.value,
        "onUpdate:modelValue": f
      }, null, 8, ["label", "options", "disabled", "required", "searchable", "model-value"])
    ], 512));
  }
}, qa = { class: "ck-field" }, Wa = ["for"], Ja = ["aria-required", "id", "aria-describedby", "aria-invalid"], Ga = ["value"], Ya = ["aria-required", "id", "aria-describedby", "aria-invalid"], Xa = ["aria-required", "id", "aria-describedby", "aria-invalid"], Za = ["id"], Qa = { key: 0 }, nl = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
  __name: "Field",
  props: /* @__PURE__ */ rt({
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
    const t = Ct(e, "modelValue"), l = Al();
    return (n, s) => (v(), g("div", qa, [
      x("label", { for: te(l) }, N(e.label), 9, Wa),
      e.options ? (v(), Se(ll, { key: 0 }, {
        default: re(() => [
          st(x("select", Kl(n.$attrs, {
            "aria-required": !!n.$attrs.required || n.$attrs.required === "",
            id: te(l),
            "onUpdate:modelValue": s[0] || (s[0] = (i) => t.value = i),
            "aria-describedby": te(l) + "-hint",
            "aria-invalid": !!e.error
          }), [
            (v(!0), g(ee, null, _e(e.options, (i) => (v(), g("option", {
              key: i,
              value: i
            }, N(i), 9, Ga))), 128))
          ], 16, Ja), [
            [_l, t.value]
          ])
        ]),
        _: 1
      })) : e.multiline ? st((v(), g("textarea", Kl({ key: 1 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: te(l),
        "onUpdate:modelValue": s[1] || (s[1] = (i) => t.value = i),
        "aria-describedby": te(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Ya)), [
        [Tl, t.value]
      ]) : st((v(), g("input", Kl({ key: 2 }, n.$attrs, {
        "aria-required": !!n.$attrs.required || n.$attrs.required === "",
        id: te(l),
        "onUpdate:modelValue": s[2] || (s[2] = (i) => t.value = i),
        "aria-describedby": te(l) + "-hint",
        "aria-invalid": !!e.error
      }), null, 16, Xa)), [
        [_a, t.value]
      ]),
      x("small", {
        id: te(l) + "-hint",
        class: qe({ "ck-error": e.error }),
        "aria-live": "polite"
      }, [
        ve(N(e.error || e.help), 1),
        e.counter && !e.error && n.$attrs.maxlength ? (v(), g("span", Qa, N(String(t.value ?? "").length) + " از " + N(n.$attrs.maxlength) + " نویسه", 1)) : L("", !0)
      ], 10, Za)
    ]));
  }
}), eu = ["aria-labelledby"], tu = { class: "between" }, lu = ["id"], nu = {
  __name: "Overlay",
  props: /* @__PURE__ */ rt({ title: String, drawer: Boolean }, {
    modelValue: { default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = Ct(e, "modelValue"), l = W(), n = Al();
    let s;
    return Si(() => {
      var i;
      (i = l.value) != null && i.open && l.value.close();
    }), ke(
      [t, l],
      ([i, o]) => {
        o && (i && !o.open ? (s = document.activeElement, o.showModal()) : !i && o.open && o.close());
      },
      { flush: "post" }
    ), (i, o) => (v(), g("dialog", {
      ref_key: "el",
      ref: l,
      class: qe(["ck-overlay", { "ck-drawer": e.drawer }]),
      "aria-labelledby": te(n),
      onClose: o[2] || (o[2] = (r) => {
        var a;
        t.value = !1, (a = te(s)) == null || a.focus();
      }),
      onClick: o[3] || (o[3] = Fe((r) => l.value.close(), ["self"]))
    }, [
      x("div", null, [
        x("div", tu, [
          x("h2", { id: te(n) }, N(e.title), 9, lu),
          x("button", {
            type: "button",
            class: "icon",
            "aria-label": "بستن",
            onClick: o[0] || (o[0] = Fe((r) => l.value.close(), ["stop"])),
            onMousedown: o[1] || (o[1] = Fe(() => {
            }, ["prevent"]))
          }, " × ", 32)
        ]),
        ye(i.$slots, "default")
      ])
    ], 42, eu));
  }
}, su = ["width", "height"], iu = ["innerHTML"], ou = ["href"], ze = {
  __name: "Glyph",
  props: { name: String, size: { default: 19 } },
  setup(e) {
    const t = typeof icons > "u" ? null : icons;
    return (l, n) => (v(), g("svg", {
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
      te(t) ? (v(), g("g", {
        key: 0,
        innerHTML: te(t)[e.name]
      }, null, 8, iu)) : (v(), g("use", {
        key: 1,
        href: "/assets/navigation.svg#" + e.name
      }, null, 8, ou))
    ], 8, su));
  }
}, ru = { class: "dt-photo" }, au = ["src", "alt"], Ls = {
  __name: "RowImage",
  props: { src: String, alt: { default: "" } },
  setup(e) {
    const t = e, l = W(!1);
    return ke(
      () => t.src,
      () => l.value = !1
    ), (n, s) => (v(), g("span", ru, [
      e.src && !l.value ? (v(), g("img", {
        key: 0,
        src: e.src,
        alt: e.alt,
        loading: "lazy",
        decoding: "async",
        onError: s[0] || (s[0] = (i) => l.value = !0)
      }, null, 40, au)) : (v(), Se(ze, {
        key: 1,
        name: "package"
      }))
    ]));
  }
};
function uu(e, t, { search: l = "", filters: n = {}, sort: s = [], locale: i = "fa" }) {
  const o = Lt(l), r = t.filter((p) => p.searchable !== !1), a = [];
  for (const { key: p, type: k } of t) {
    const _ = n[p];
    if (_ != null) {
      if (k === "number" || k === "date") {
        const O = k === "number" ? (w) => Number(
          String(w).replace(/[۰-۹٠-٩]/g, (C) => C.charCodeAt(0) & 15)
        ) : String;
        for (const w of ["min", "max"]) {
          if (_[w] == null || _[w] === "") continue;
          const C = O(_[w]);
          a.push(
            (U) => U[p] != null && U[p] !== "" && (w === "min" ? O(U[p]) >= C : O(U[p]) <= C)
          );
        }
      } else if (Array.isArray(_)) {
        if (_.length) {
          const O = new Set(_);
          a.push((w) => O.has(w[p]));
        }
      } else if (Lt(_)) {
        const O = Lt(_);
        a.push((w) => Lt(w[p]).includes(O));
      }
    }
  }
  const f = o || a.length ? e.filter(
    (p) => a.every((k) => k(p)) && (!o || r.some((k) => Lt(p[k.key]).includes(o)))
  ) : e;
  if (!s.length) return f;
  const u = new Intl.Collator(i, {
    numeric: !0,
    sensitivity: "base"
  }).compare;
  return f.slice().sort((p, k) => {
    for (const { key: _, desc: O } of s) {
      const w = p[_], C = k[_];
      if (w == null && C == null) continue;
      if (w == null || C == null) return w == null ? 1 : -1;
      const U = typeof w == "number" && typeof C == "number" ? w - C : u(w, C);
      if (U) return O ? -U : U;
    }
    return 0;
  });
}
function cu(e, t, l) {
  return l ? e.slice((t - 1) * l, t * l) : e;
}
function fu(e, t, l) {
  const n = e.find((i) => i.key === t), s = l ? e.slice() : [];
  return n ? n.desc ? s.filter((i) => i.key !== t) : l ? s.map((i) => i.key === t ? { key: t, desc: !0 } : i) : [{ key: t, desc: !0 }] : [...s, { key: t, desc: !1 }];
}
function du(e, t) {
  const l = (s) => {
    let i = String(s ?? "");
    return typeof s != "number" && /^[\s\u0000-\u001f]*[=+\-@]/.test(i) && (i = "'" + i), '"' + i.replaceAll('"', '""') + '"';
  }, n = (s) => s.map(l).join(",");
  return "\uFEFF" + [
    n(t.map((s) => s.label)),
    ...e.map((s) => n(t.map((i) => s[i.key])))
  ].join(`\r
`);
}
function dl(e, t = {}) {
  const l = e.map((i) => i.key), n = (i) => Array.isArray(i) ? [...new Set(i.filter((o) => l.includes(o)))] : [], s = n(t == null ? void 0 : t.hidden);
  return {
    order: [.../* @__PURE__ */ new Set([...n(t == null ? void 0 : t.order), ...l])],
    hidden: s.length === l.length ? [] : s,
    pin: l.includes(t == null ? void 0 : t.pin) ? t.pin : null,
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
const ln = ({ tone: e = "neutral", removeLabel: t }, { slots: l, emit: n }) => {
  var s;
  return Ue("span", { class: "pill", "data-tone": e }, [
    (s = l.default) == null ? void 0 : s.call(l),
    t && Ue(
      "button",
      {
        type: "button",
        "aria-label": t,
        onClick: () => n("remove")
      },
      "×"
    )
  ]);
};
ln.props = ["tone", "removeLabel"];
ln.emits = ["remove"];
const as = ({ tone: e = "info", toast: t }, { slots: l, emit: n }) => {
  var s;
  return Ue(
    "div",
    {
      class: ["ck-notice", t && "ck-toast"],
      role: e === "danger" ? "alert" : "status",
      "data-tone": e
    },
    [
      (s = l.default) == null ? void 0 : s.call(l),
      t && Ue(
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
as.props = { tone: String, toast: Boolean };
as.emits = ["dismiss"];
const Kn = ({ skeleton: e, label: t = "در حال بارگذاری" }) => Ue("div", { class: e ? "ck-skeleton" : "row", role: "status" }, [
  Ue("span", { class: e ? "ck-hidden" : "ck-spin" }),
  Ue("span", { class: e ? "ck-hidden" : "" }, t)
]);
Kn.props = { skeleton: Boolean, label: String };
const Zi = ({ title: e }, { slots: t }) => {
  var l, n;
  return Ue("div", { class: "ck-empty" }, [
    (l = t.icon) == null ? void 0 : l.call(t),
    Ue("h3", e),
    (n = t.default) == null ? void 0 : n.call(t)
  ]);
};
Zi.props = ["title"];
const Qi = ({ items: e, label: t = "مسیر صفحه" }) => Ue(
  "nav",
  { "aria-label": t, class: "ck-path" },
  e.map(
    ({ text: l, href: n }, s) => s === e.length - 1 ? Ue("span", { "aria-current": "page" }, l) : Ue("a", { href: n }, l)
  )
);
Qi.props = ["items", "label"];
const us = ({ modelValue: e, total: t, edges: l, label: n = "صفحه‌بندی", locale: s = "fa" }, { emit: i }) => {
  const o = (a, f) => Ue(
    "button",
    {
      type: "button",
      "aria-label": f || (s === "fa" ? "صفحهٔ " : "Page ") + a.toLocaleString(s),
      disabled: a < 1 || a > t || l && !!f && a === e,
      "aria-current": !f && e === a ? "page" : void 0,
      onClick: () => i("update:modelValue", a)
    },
    f ? Ue("svg", { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": !0, style: { transform: ["اول", "First", "قبلی", "Previous"].includes(f) === (s === "fa") ? "rotate(180deg)" : "none" } }, [Ue("path", { fill: "none", stroke: "currentColor", "stroke-width": 2, d: ["اول", "First", "آخر", "Last"].includes(f) ? "M12 6l-6 6 6 6 M19 6l-6 6 6 6" : "M15 6l-6 6 6 6" })]) : a.toLocaleString(s)
  ), r = Math.max(1, Math.min(e - 1, t - 2));
  return Ue("nav", { class: "ck-pages", "aria-label": n }, [
    l && o(1, s === "fa" ? "اول" : "First"),
    o(e - 1, s === "fa" ? "قبلی" : "Previous"),
    ...Array.from({ length: Math.min(3, t) }, (a, f) => o(r + f)),
    o(e + 1, s === "fa" ? "بعدی" : "Next"),
    l && o(t, s === "fa" ? "آخر" : "Last")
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
const hu = ["aria-label", "placeholder", "onKeydown"], pu = ["aria-label"], vu = {
  __name: "SearchBox",
  props: /* @__PURE__ */ rt({
    label: { default: "جست‌وجو" },
    clearLabel: String,
    delay: { default: 250 }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = e, l = Ct(e, "modelValue"), n = W(l.value), s = W();
    let i;
    ke(l, (f) => {
      clearTimeout(i), n.value = f;
    });
    function o() {
      clearTimeout(i), l.value = n.value;
    }
    function r() {
      n.value = "", o();
    }
    function a() {
      clearTimeout(i), i = setTimeout(o, t.delay);
    }
    return al(() => clearTimeout(i)), (f, u) => (v(), g("div", {
      class: "ck-search",
      onClick: u[2] || (u[2] = (p) => s.value.focus())
    }, [
      ye(f.$slots, "default"),
      st(x("input", {
        ref_key: "field",
        ref: s,
        type: "search",
        autocomplete: "off",
        enterkeyhint: "search",
        "onUpdate:modelValue": u[0] || (u[0] = (p) => n.value = p),
        "aria-label": e.label,
        placeholder: e.label,
        onInput: a,
        onKeydown: [
          ol(Fe(o, ["prevent"]), ["enter"]),
          ol(Fe(r, ["prevent"]), ["esc"])
        ]
      }, null, 40, hu), [
        [Tl, n.value]
      ]),
      e.clearLabel && n.value ? (v(), g("button", {
        key: 0,
        type: "button",
        class: "clear-query",
        "aria-label": e.clearLabel,
        onClick: u[1] || (u[1] = (p) => {
          r(), s.value.focus();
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
      ])], 8, pu)) : L("", !0)
    ]));
  }
}, Pt = 864e5, mu = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  timeZone: "UTC",
  year: "numeric",
  month: "numeric",
  day: "numeric"
}), gu = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(
  " "
), Jt = (e) => String(e).replace(/\d/g, (t) => "۰۱۲۳۴۵۶۷۸۹"[t]);
function gn(e) {
  const {
    month: t,
    day: l,
    year: n
  } = Object.fromEntries(
    mu.formatToParts(e * Pt).map((s) => [s.type, Number(s.value)])
  );
  return { year: n, month: t, date: l };
}
const Hn = (e) => new Date(e * Pt).toISOString().slice(0, 10), Fl = (e) => Date.parse(e + "T00:00:00Z") / Pt;
function Mn() {
  const e = /* @__PURE__ */ new Date();
  return Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / Pt;
}
function bu(e) {
  const { year: t, month: l, date: n } = gn(e);
  return Jt(
    [t, String(l).padStart(2, "0"), String(n).padStart(2, "0")].join(
      "/"
    )
  );
}
function bn(e, t = 1) {
  const l = Date.UTC(e + 621, 2, 25) / Pt;
  return l - gn(l).date + 1 + 30 * (t - 1) + Math.min(t - 1, 6);
}
const js = bn(1200), Ks = bn(1600) - 1, On = (e) => (e % 7 + 12) % 7;
function eo(e) {
  const t = e.trim().replace(/[۰-۹٠-٩]/g, (l) => l.charCodeAt(0) & 15);
  return /^\d{4}[/.-]\d{1,2}[/.-]\d{1,2}$/.test(t) ? t.split(/[/.-]/).map(Number) : null;
}
function yu(e) {
  const t = eo(e);
  if (!t) return null;
  const [l, n, s] = t;
  if (l < 1200 || l > 1599 || n < 1 || n > 12 || s < 1 || s > 31) return null;
  const i = bn(l, n) + s - 1;
  return gn(i).month === n ? i : null;
}
const _u = { months: gu, parts: gn, start: bn, display: bu, parse: yu }, to = {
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
    return Jt(Hn(e).replaceAll("-", "/"));
  },
  parse(e) {
    const t = eo(e);
    if (!t) return null;
    const [l, n, s] = t;
    if (l < 1e3 || n < 1 || n > 12 || s < 1 || s > 31) return null;
    const i = Date.UTC(l, n - 1, s) / Pt;
    return to.parts(i).month === n ? i : null;
  }
}, ku = { class: "ck-field" }, xu = ["for"], wu = { class: "ck-date" }, Su = ["id", "placeholder", "required", "disabled", "aria-invalid", "aria-describedby", "onKeydown"], Cu = ["aria-label", "disabled"], $u = ["id"], Tu = ["aria-label"], Eu = { class: "between" }, Mu = { class: "ck-month" }, Ou = ["disabled"], Au = ["value"], Vu = ["value", "disabled"], Pu = ["value"], Iu = ["value"], Ru = ["disabled"], Uu = ["aria-label", "tabindex", "disabled", "aria-current", "aria-pressed", "onClick"], Du = { class: "ck-actions" }, Fu = ["disabled"], Hs = {
  __name: "DatePicker",
  props: /* @__PURE__ */ rt({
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
    const t = e, l = le(
      () => t.calendar === "gregory" ? to : _u
    ), n = ($) => l.value.parts($), s = ($, F) => l.value.start($, F), i = ($) => l.value.display($), o = ($) => l.value.parse($), r = le(() => l.value.months), a = Ct(e, "modelValue"), f = Al(), u = W(), p = W(), k = W(""), _ = W(""), O = W(Mn()), w = W(Mn()), C = le(
      () => t.min ? Math.max(js, Fl(t.min)) : js
    ), U = le(
      () => t.max ? Math.min(Ks, Fl(t.max)) : Ks
    ), Y = le(() => a.value ? Fl(a.value) : null), H = le(() => n(O.value)), j = le(() => s(H.value.year, H.value.month)), se = le(
      () => H.value.month === 12 ? s(H.value.year + 1) : s(H.value.year, H.value.month + 1)
    ), be = le(
      () => Array.from(
        { length: Math.max(0, n(U.value).year - n(C.value).year + 1) },
        ($, F) => n(C.value).year + F
      )
    );
    function ae($) {
      return $ >= C.value && $ <= U.value;
    }
    function Q($ = "") {
      var F;
      _.value = $, (F = p.value) == null || F.setCustomValidity($);
    }
    function Me($) {
      Q(
        $ == null ? k.value.trim() ? "تاریخ معتبر وارد کنید." : t.required ? "انتخاب تاریخ الزامی است." : "" : ae($) ? "" : "تاریخ خارج از بازهٔ مجاز است."
      );
    }
    ke(
      [a, p, l],
      ([$]) => {
        const F = $ ? Fl($) : null;
        k.value = F === null ? "" : Number.isFinite(F) ? i(F) : $, $ ? Me(F) : Q();
      },
      { immediate: !0 }
    ), ke([C, U], () => Me(o(k.value)));
    function ue() {
      const $ = o(k.value);
      Me($), _.value || (a.value = $ === null ? "" : Hn($), $ !== null && (k.value = i($)));
    }
    function Je($) {
      ae($) && (a.value = Hn($), k.value = i($), Q(), u.value.close());
    }
    function Le() {
      k.value = "", a.value = "", Q(), u.value.close(), p.value.focus();
    }
    function je($, F = !0) {
      O.value = Math.max(C.value, Math.min(U.value, $)), F && Ol(() => {
        var B;
        return (B = u.value.querySelector('[tabindex="0"]')) == null ? void 0 : B.focus();
      });
    }
    function Ke() {
      w.value = Mn(), u.value.showModal(), je(Number.isFinite(Y.value) ? Y.value : w.value);
    }
    function A($, F, B = !1) {
      const we = F === 12 ? s($ + 1) : s($, F + 1);
      je(Math.min(s($, F) + H.value.date - 1, we - 1), B);
    }
    function D($, F = !1) {
      const { year: B, month: we } = n($ > 0 ? se.value : j.value - 1);
      A(B, we, F);
    }
    function K($) {
      const F = O.value, B = getComputedStyle(u.value).direction === "rtl", we = {
        ArrowLeft: B ? 1 : -1,
        ArrowRight: B ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -On(F),
        End: 6 - On(F)
      }[$.key];
      if (we !== void 0) je(F + we);
      else if (["PageUp", "PageDown"].includes($.key)) {
        const Ve = $.key === "PageUp" ? -1 : 1;
        $.shiftKey ? A(H.value.year + Ve, H.value.month, !0) : D(Ve, !0);
      } else return;
      $.preventDefault();
    }
    return ($, F) => (v(), g("div", ku, [
      x("label", { for: te(f) }, N(e.label), 9, xu),
      x("div", wu, [
        st(x("input", {
          ref_key: "input",
          ref: p,
          id: te(f),
          "onUpdate:modelValue": F[0] || (F[0] = (B) => k.value = B),
          dir: "ltr",
          placeholder: e.calendar === "gregory" ? "۲۰۲۶/۰۱/۰۱" : "۱۴۰۵/۰۱/۰۱",
          required: e.required,
          disabled: e.disabled,
          "aria-invalid": !!_.value,
          "aria-describedby": te(f) + "hint",
          onInput: F[1] || (F[1] = (B) => Q()),
          onInvalid: F[2] || (F[2] = (B) => Me(o(k.value))),
          onBlur: ue,
          onKeydown: [
            ol(Fe(ue, ["prevent"]), ["enter"]),
            ol(Fe(Ke, ["alt", "prevent"]), ["down"])
          ]
        }, null, 40, Su), [
          [Tl, k.value]
        ]),
        x("button", {
          type: "button",
          "aria-haspopup": "dialog",
          "aria-label": "تقویم " + e.label,
          disabled: e.disabled || C.value > U.value,
          onClick: Ke
        }, [...F[10] || (F[10] = [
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
        ])], 8, Cu)
      ]),
      x("small", {
        id: te(f) + "hint",
        "aria-live": "polite",
        class: qe({ "ck-error": _.value })
      }, N(_.value || "سال / ماه / روز"), 11, $u),
      x("dialog", {
        class: "ck-calendar",
        ref_key: "popup",
        ref: u,
        "aria-label": "انتخاب " + e.label,
        onClick: F[9] || (F[9] = Fe((B) => u.value.close(), ["self"]))
      }, [
        x("div", null, [
          x("div", Eu, [
            x("strong", null, N(e.label), 1),
            x("button", {
              type: "button",
              "aria-label": "بستن",
              onClick: F[3] || (F[3] = (B) => u.value.close())
            }, " × ")
          ]),
          x("div", Mu, [
            x("button", {
              type: "button",
              "aria-label": "ماه قبل",
              disabled: j.value <= C.value,
              onClick: F[4] || (F[4] = (B) => D(-1))
            }, " ‹ ", 8, Ou),
            z(ll, null, {
              default: re(() => [
                x("select", {
                  "aria-label": "ماه",
                  value: H.value.month,
                  onChange: F[5] || (F[5] = (B) => A(H.value.year, +B.target.value))
                }, [
                  (v(!0), g(ee, null, _e(r.value, (B, we) => (v(), g("option", {
                    key: B,
                    value: we + 1,
                    disabled: we + 1 < (H.value.year === n(C.value).year ? n(C.value).month : 1) || we + 1 > (H.value.year === n(U.value).year ? n(U.value).month : 12)
                  }, N(B), 9, Vu))), 128))
                ], 40, Au)
              ]),
              _: 1
            }),
            z(ll, null, {
              default: re(() => [
                x("select", {
                  "aria-label": "سال",
                  value: H.value.year,
                  onChange: F[6] || (F[6] = (B) => A(+B.target.value, H.value.month))
                }, [
                  (v(!0), g(ee, null, _e(be.value, (B) => (v(), g("option", {
                    key: B,
                    value: B
                  }, N(te(Jt)(B)), 9, Iu))), 128))
                ], 40, Pu)
              ]),
              _: 1
            }),
            x("button", {
              type: "button",
              "aria-label": "ماه بعد",
              disabled: se.value > U.value,
              onClick: F[7] || (F[7] = (B) => D(1))
            }, " › ", 8, Ru)
          ]),
          x("div", {
            class: "ck-grid",
            onKeydown: K
          }, [
            (v(), g(ee, null, _e(["ش", "ی", "د", "س", "چ", "پ", "ج"], (B) => x("small", { key: B }, N(B), 1)), 64)),
            (v(!0), g(ee, null, _e(te(On)(j.value), (B) => (v(), g("span", {
              key: "pad" + B
            }))), 128)),
            (v(!0), g(ee, null, _e(se.value - j.value, (B) => (v(), g("button", {
              type: "button",
              key: B,
              "aria-label": te(Jt)(B) + " " + r.value[H.value.month - 1] + " " + te(Jt)(H.value.year),
              tabindex: j.value + B - 1 === O.value ? 0 : -1,
              disabled: !ae(j.value + B - 1),
              "aria-current": j.value + B - 1 === w.value ? "date" : void 0,
              "aria-pressed": j.value + B - 1 === Y.value,
              onClick: (we) => Je(j.value + B - 1)
            }, N(te(Jt)(B)), 9, Uu))), 128))
          ], 32),
          x("div", Du, [
            x("button", {
              type: "button",
              disabled: !ae(w.value),
              onClick: F[8] || (F[8] = (B) => Je(w.value))
            }, " امروز", 8, Fu),
            e.required ? L("", !0) : (v(), g("button", {
              key: 0,
              type: "button",
              onClick: Le
            }, " پاک کردن "))
          ])
        ])
      ], 8, Tu)
    ]));
  }
}, Nu = {
  key: 0,
  role: "group",
  class: "inline-filters",
  "aria-label": "فیلتر ستون‌ها"
}, Lu = { key: 1 }, ju = { class: "row" }, Ku = {
  __name: "TableFilters",
  props: /* @__PURE__ */ rt({ columns: Array, filters: Object }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ rt(["apply"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = e, n = Ct(e, "modelValue"), s = t, i = W({});
    ke(n, (r) => {
      r && (i.value = Object.fromEntries(
        l.columns.map((a) => [
          a.key,
          JSON.parse(
            JSON.stringify(
              l.filters[a.key] ?? (a.options ? [] : ["number", "date"].includes(a.type) ? {} : "")
            )
          )
        ])
      ));
    });
    function o() {
      const r = {};
      for (const [a, f] of Object.entries(i.value))
        f != null && (typeof f == "object" ? Object.values(f).some((u) => u != null && u !== "") : String(f).trim()) && (r[a] = f);
      s("apply", r), n.value = !1;
    }
    return (r, a) => n.value ? (v(), g("div", Nu, [
      n.value ? (v(), g("form", {
        key: 0,
        class: "dt-form",
        onSubmit: Fe(o, ["prevent"])
      }, [
        (v(!0), g(ee, null, _e(e.columns, (f) => (v(), g(ee, {
          key: f.key
        }, [
          f.options ? (v(), Se(Xi, {
            key: 0,
            modelValue: i.value[f.key],
            "onUpdate:modelValue": (u) => i.value[f.key] = u,
            label: f.label,
            options: f.options,
            searchable: "",
            multiple: "",
            clearable: ""
          }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "options"])) : f.type === "date" || f.type === "number" ? (v(), g("fieldset", Lu, [
            x("legend", null, N(f.label), 1),
            f.type === "date" ? (v(), g(ee, { key: 0 }, [
              z(Hs, {
                label: "از تاریخ",
                modelValue: i.value[f.key].min,
                "onUpdate:modelValue": (u) => i.value[f.key].min = u
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              z(Hs, {
                label: "تا تاریخ",
                min: i.value[f.key].min,
                modelValue: i.value[f.key].max,
                "onUpdate:modelValue": (u) => i.value[f.key].max = u
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64)) : (v(), g(ee, { key: 1 }, [
              z(nl, {
                label: "حداقل",
                type: "number",
                step: "any",
                modelValue: i.value[f.key].min,
                "onUpdate:modelValue": (u) => i.value[f.key].min = u
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              z(nl, {
                label: "حداکثر",
                type: "number",
                step: "any",
                min: i.value[f.key].min,
                modelValue: i.value[f.key].max,
                "onUpdate:modelValue": (u) => i.value[f.key].max = u
              }, null, 8, ["min", "modelValue", "onUpdate:modelValue"])
            ], 64))
          ])) : (v(), Se(nl, {
            key: 2,
            label: f.label,
            modelValue: i.value[f.key],
            "onUpdate:modelValue": (u) => i.value[f.key] = u
          }, null, 8, ["label", "modelValue", "onUpdate:modelValue"]))
        ], 64))), 128)),
        x("div", ju, [
          z(Qe, { type: "submit" }, {
            default: re(() => [...a[1] || (a[1] = [
              ve("اعمال فیلتر", -1)
            ])]),
            _: 1
          }),
          z(Qe, {
            variant: "ghost",
            onClick: a[0] || (a[0] = (f) => {
              s("apply", {}), n.value = !1;
            })
          }, {
            default: re(() => [...a[2] || (a[2] = [
              ve("پاک کردن همه", -1)
            ])]),
            _: 1
          })
        ])
      ], 32)) : L("", !0)
    ])) : L("", !0);
  }
}, Hu = ["data-view", "data-density"], Bu = { class: "dt-head" }, zu = {
  key: 0,
  class: "dt-views",
  role: "group",
  "aria-label": "نوع نمایش"
}, qu = ["title", "aria-label", "aria-pressed", "onClick"], Wu = {
  key: 0,
  class: "dt-tools dt-primary"
}, Ju = { key: 0 }, Gu = ["aria-expanded"], Yu = {
  class: "inline-config",
  role: "group",
  "aria-label": "تنظیمات نمایش"
}, Xu = { class: "dt-form" }, Zu = { key: 0 }, Qu = { key: 1 }, ec = ["checked", "disabled", "onChange"], tc = ["aria-pressed", "aria-label", "onClick"], lc = ["disabled", "aria-label", "onClick"], nc = ["disabled", "aria-label", "onClick"], sc = { key: 2 }, ic = {
  key: 3,
  class: "dt-tools"
}, oc = ["onClick"], rc = {
  key: 4,
  class: "dt-tools dt-selection"
}, ac = {
  key: 5,
  class: "dt-cardtools"
}, uc = { key: 0 }, cc = ["disabled", "checked", "indeterminate"], fc = ["value"], dc = ["onClick"], hc = {
  key: 6,
  class: "dt-records"
}, pc = ["onClick"], vc = { class: "dt-record-top" }, mc = ["type", "name", "aria-label", "checked", "onChange"], gc = { class: "dt-record-title" }, bc = ["aria-expanded", "onClick"], yc = {
  key: 1,
  class: "dt-description"
}, _c = ["aria-label", "aria-busy"], kc = ["aria-label"], xc = {
  key: 0,
  style: { width: "48px" }
}, wc = {
  key: 1,
  style: { width: "48px" }
}, Sc = {
  key: 0,
  scope: "col"
}, Cc = ["disabled", "checked", "indeterminate"], $c = {
  key: 1,
  class: "ck-hidden"
}, Tc = {
  key: 1,
  scope: "col"
}, Ec = ["aria-sort"], Mc = ["onClick", "title"], Oc = ["aria-label", "aria-valuenow", "onPointerdown", "onKeydown"], Ac = {
  key: 2,
  class: "dt-actions",
  scope: "col"
}, Vc = { key: 0 }, Pc = ["onClick"], Ic = { key: 0 }, Rc = ["type", "name", "aria-label", "checked", "onChange"], Uc = { key: 1 }, Dc = ["aria-label", "aria-expanded", "onClick"], Fc = {
  key: 2,
  class: "dt-actions"
}, Nc = { class: "record-actions" }, Lc = { key: 0 }, jc = ["colspan"], Kc = { class: "dt-message" }, Hc = {
  key: 9,
  class: "dt-message"
}, Bc = {
  key: 10,
  class: "dt-message"
}, zc = {
  key: 11,
  class: "dt-foot"
}, qc = {
  key: 0,
  class: "page-size"
}, Wc = ["value"], Jc = { "aria-live": "polite" }, Gc = {
  __name: "DataTable",
  props: /* @__PURE__ */ rt({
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
  emits: /* @__PURE__ */ rt(["open", "retry", "loaded", "load-error", "visible"], ["update:selected"]),
  setup(e, { emit: t }) {
    const l = e, n = t;
    function s(y, b) {
      var h;
      !y.target.closest("button,a,input,label,select,textarea,summary,[role=button]") && !((h = window.getSelection()) != null && h.toString()) && n("open", b);
    }
    const i = Ct(e, "selected"), o = le(() => ({
      pagination: !0,
      size: !0,
      sort: !0,
      search: !0,
      ...l.features
    })), r = W(!1), a = Al(), f = W(1), u = W(l.sizes[0]), p = W(""), k = W({}), _ = W([]), O = W(/* @__PURE__ */ new Set()), w = W(!1), C = W(!1), U = di({ rows: [], total: 0 }), Y = W(!1), H = W(!1), j = W(0), se = le(() => l.loading || Y.value), be = le(
      () => l.error || (H.value ? "دریافت اطلاعات ناموفق بود." : "")
    ), ae = (y) => y.toLocaleString(l.locale), Q = (y) => y[l.rowKey], Me = le(
      () => l.columns.filter((y) => y.filterable !== !1)
    ), ue = le((y) => {
      const b = {
        locale: l.locale,
        search: o.value.search ? p.value : "",
        sort: o.value.sort ? _.value : [],
        filters: o.value.filters ? { ...k.value } : {}
      };
      return y && y.search === b.search && y.locale === b.locale && JSON.stringify(y.sort) === JSON.stringify(b.sort) && JSON.stringify(y.filters) === JSON.stringify(b.filters) ? y : b;
    }), Je = le(() => [...l.sizes].sort((y, b) => y - b)), Le = le(() => o.value.pagination ? u.value : 0);
    ke(
      [ue, Le],
      () => {
        f.value = 1, O.value.clear();
      },
      { flush: "sync" }
    ), ke(
      () => l.sizes,
      (y) => {
        y.includes(u.value) || (u.value = y[0]);
      }
    ), ke(
      () => o.value.selection,
      () => i.value = []
    ), ke(
      () => o.value.multiSort,
      (y) => {
        y || (_.value = _.value.slice(0, 1));
      }
    );
    const je = le(
      () => l.loadPage ? U.value.rows : uu(l.rows, l.columns, ue.value)
    ), Ke = le(
      () => l.loadPage ? U.value.total : je.value.length
    ), A = le(
      () => Le.value ? Math.max(1, Math.ceil(Ke.value / Le.value)) : 1
    );
    ke([f], () => O.value.clear()), ke(A, (y) => {
      f.value > y && (f.value = y);
    });
    const D = le(
      () => l.loadPage ? je.value : cu(je.value, f.value, Le.value)
    );
    ke(D, (y) => n("visible", y), { immediate: !0 }), ke(
      [() => l.loadPage, ue, f, Le, j],
      async ([y, b, h, X], Ge, zt) => {
        if (Y.value = !1, H.value = !1, !y) return;
        const nt = new AbortController();
        zt(() => nt.abort()), Y.value = !0;
        try {
          const gt = await y(
            {
              ...b,
              sort: JSON.parse(JSON.stringify(b.sort)),
              filters: JSON.parse(JSON.stringify(b.filters)),
              page: h,
              size: X
            },
            nt.signal
          );
          if (nt.signal.aborted) return;
          if (!Array.isArray(gt.rows) || !Number.isSafeInteger(gt.total) || gt.total < 0)
            throw Error("Invalid page");
          U.value = gt, n("loaded", gt.total);
        } catch (gt) {
          nt.signal.aborted || (H.value = !0, n("load-error", gt));
        } finally {
          nt.signal.aborted || (Y.value = !1);
        }
      },
      { immediate: !0 }
    );
    function K() {
      j.value++, n("retry");
    }
    const $ = le(() => new Set(i.value)), F = le(
      () => D.value.filter((y) => $.value.has(Q(y))).length
    );
    function B(y) {
      const b = new Set(i.value);
      for (const h of D.value)
        y ? b.add(Q(h)) : b.delete(Q(h));
      i.value = [...b];
    }
    function we(y, b) {
      const h = Q(y);
      i.value = o.value.selection === "single" ? [h] : b ? [...i.value, h] : i.value.filter((X) => X !== h);
    }
    function Ve(y) {
      O.value.has(y) ? O.value.delete(y) : O.value.add(y);
    }
    const Mt = le(
      () => l.storageKey && o.value.persist ? "ck:table:1:" + l.storageKey : null
    ), Ot = W(!0);
    function Pl() {
      try {
        return Mt.value ? JSON.parse(localStorage.getItem(Mt.value)) : null;
      } catch {
        return Ot.value = !1, null;
      }
    }
    const at = Pl();
    l.sizes.includes(at == null ? void 0 : at.size) && (u.value = at.size);
    const ie = W(dl(l.columns, at));
    ke(Mt, () => {
      Ot.value = !0;
      const y = Pl();
      ie.value = dl(l.columns, y), u.value = l.sizes.includes(y == null ? void 0 : y.size) ? y.size : l.sizes[0];
    }), ke(
      () => l.columns,
      (y) => ie.value = dl(y, ie.value)
    );
    const Ut = W(!1);
    ke(
      [ie, u, Ut],
      ([y, b, h]) => {
        if (Mt.value && !h)
          try {
            localStorage.setItem(Mt.value, JSON.stringify({ ...y, size: b })), Ot.value = !0;
          } catch {
            Ot.value = !1;
          }
      },
      { deep: !0 }
    );
    const Ht = le(
      () => ["density", "hide", "reorder", "pin"].some((y) => o.value[y])
    ), Pe = le(() => new Map(l.columns.map((y) => [y.key, y]))), lt = le(() => o.value.pin ? ie.value.pin : null), c = le(() => (o.value.reorder ? ie.value.order : [...Pe.value.keys()]).filter((b) => !o.value.hide || !ie.value.hidden.includes(b)).map((b) => Pe.value.get(b)).sort((b, h) => +(h.key === lt.value) - +(b.key === lt.value))), d = le(
      () => +!!o.value.selection + +!!o.value.details + +!!o.value.actions
    ), m = le(() => {
      const y = o.value.reorder ? ie.value.order : [...Pe.value.keys()];
      return lt.value ? [lt.value, ...y.filter((b) => b !== lt.value)] : y;
    });
    function M(y, b) {
      const h = [...m.value];
      !h[y + b] || h[y] === lt.value || h[y + b] === lt.value || (h.splice(y + b, 0, ...h.splice(y, 1)), ie.value.order = h);
    }
    function S(y) {
      y.some((b) => Pe.value.has(b)) && (ie.value.hidden = ie.value.order.filter((b) => !y.includes(b)), ie.value.hidden.includes(lt.value) && (ie.value.pin = null));
    }
    function T() {
      ie.value = dl(l.columns), u.value = l.sizes[0];
    }
    function R(y, b) {
      const h = ie.value.order;
      h.splice(y + b, 0, ...h.splice(y, 1));
    }
    function V(y) {
      return o.value.resize ? ie.value.widths[y.key] : y.width || 150;
    }
    function P(y, b) {
      ie.value.widths[y.key] = Math.max(100, Math.min(600, b));
    }
    function E(y) {
      return getComputedStyle(y).direction === "rtl";
    }
    function J(y, b) {
      const h = y.currentTarget, X = E(h) ? -1 : 1, Ge = V(b), zt = y.clientX;
      h.setPointerCapture(y.pointerId), Ut.value = !0, h.onpointermove = (nt) => P(b, Ge + X * (nt.clientX - zt)), h.onlostpointercapture = () => {
        h.onpointermove = null, Ut.value = !1;
      };
    }
    function I(y) {
      return ue.value.sort.find((b) => b.key === y.key);
    }
    function q() {
      _.value = [];
    }
    function Z(y, b) {
      _.value = fu(
        _.value,
        y.key,
        o.value.multiSort && (b.shiftKey || r.value)
      );
    }
    function oe() {
      const y = du(
        l.loadPage ? D.value : je.value,
        c.value.filter((h) => h.exportable !== !1)
      ), b = document.createElement("a");
      b.href = URL.createObjectURL(
        new Blob([y], { type: "text/csv;charset=utf-8" })
      ), b.download = l.title + ".csv", b.click(), setTimeout(() => URL.revokeObjectURL(b.href), 1e3);
    }
    const pe = W(), ce = W(!1), Te = W(""), xe = W(!1), He = {
      table: ["جدولی", "list-filter"],
      list: ["لیستی", "menu"],
      cards: ["کارتی", "layout-grid"]
    }, Ee = le(
      () => l.views.includes(Te.value) ? Te.value : ce.value && l.views.includes("cards") ? "cards" : l.views[0] || "table"
    );
    let ut;
    dn(() => {
      l.views.length > 1 && (ut = new ResizeObserver(
        ([y]) => ce.value = y.contentRect.width < 580
      ), ut.observe(pe.value));
    }), al(() => ut == null ? void 0 : ut.disconnect());
    const Bt = le(() => l.imageKey && o.value.images !== !1), $e = W("");
    return (y, b) => (v(), g("section", {
      ref_key: "host",
      ref: pe,
      class: qe(["dt", { "dt-more": xe.value }]),
      "data-view": Ee.value,
      "data-density": o.value.density ? ie.value.density : "normal"
    }, [
      x("div", Bu, [
        x("h2", null, [
          ve(N(e.title) + " ", 1),
          x("small", null, N(ae(Ke.value)), 1)
        ]),
        e.views.length > 1 ? (v(), g("div", zu, [
          (v(!0), g(ee, null, _e(e.views, (h) => (v(), g("button", {
            type: "button",
            key: h,
            title: He[h][0],
            "aria-label": He[h][0],
            "aria-pressed": Ee.value === h,
            onClick: (X) => Te.value = h
          }, [
            z(ze, {
              name: He[h][1],
              size: 17
            }, null, 8, ["name"]),
            x("span", null, N(He[h][0]), 1)
          ], 8, qu))), 128))
        ])) : L("", !0),
        o.value.sort && o.value.multiSort && Ee.value === "table" ? ye(y.$slots, "sortTools", {
          key: 1,
          clear: q,
          orders: ue.value.sort
        }) : L("", !0),
        ye(y.$slots, "toolbar")
      ]),
      o.value.search || o.value.filters || Ht.value || o.value.csv || o.value.multiSort && o.value.sort ? (v(), g("div", Wu, [
        o.value.search ? (v(), Se(vu, {
          key: 0,
          "clear-label": e.storageKey === "modules" ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : void 0,
          delay: e.delay,
          modelValue: p.value,
          "onUpdate:modelValue": b[0] || (b[0] = (h) => p.value = h),
          label: "جست‌وجو در " + e.title
        }, {
          default: re(() => [
            z(ze, {
              name: "search",
              size: 17
            })
          ]),
          _: 1
        }, 8, ["clear-label", "delay", "modelValue", "label"])) : L("", !0),
        o.value.filters ? (v(), Se(Qe, {
          key: 1,
          class: "grid-filter",
          size: "sm",
          variant: "outline",
          "aria-expanded": C.value,
          onClick: b[1] || (b[1] = (h) => {
            C.value = !C.value, w.value = !1, xe.value = !1;
          })
        }, {
          default: re(() => [
            z(ze, {
              name: "funnel",
              size: 16
            }),
            b[19] || (b[19] = ve("فیلتر ", -1)),
            Object.keys(k.value).length ? (v(), g("span", Ju, N(ae(Object.keys(k.value).length)), 1)) : L("", !0)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : L("", !0),
        Ht.value || o.value.csv || o.value.sort && o.value.multiSort ? (v(), g("button", {
          key: 2,
          class: "dt-more-button",
          type: "button",
          "aria-expanded": xe.value,
          "aria-label": "ابزارهای بیشتر",
          onClick: b[2] || (b[2] = (h) => {
            xe.value = !xe.value, w.value = !1, C.value = !1;
          })
        }, [
          z(ze, { name: "ellipsis" })
        ], 8, Gu)) : L("", !0),
        o.value.sort && o.value.multiSort && !y.$slots.sortTools ? st((v(), Se(Qe, {
          key: 3,
          class: "dt-extra",
          "aria-pressed": r.value,
          size: "sm",
          variant: r.value ? "soft" : "outline",
          onClick: b[3] || (b[3] = (h) => r.value = !r.value)
        }, {
          default: re(() => [
            z(ze, {
              name: "list-filter",
              size: 16
            }),
            b[20] || (b[20] = ve("چندستونی", -1))
          ]),
          _: 1
        }, 8, ["aria-pressed", "variant"])), [
          [Hl, xe.value]
        ]) : L("", !0),
        Ht.value ? st((v(), Se(Qe, {
          key: 4,
          class: "dt-extra",
          size: "sm",
          variant: "outline",
          "aria-expanded": w.value,
          onClick: b[4] || (b[4] = (h) => {
            w.value = !w.value, C.value = !1;
          })
        }, {
          default: re(() => [
            z(ze, {
              name: "sliders-horizontal",
              size: 16
            }),
            b[21] || (b[21] = ve("نمایش", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])), [
          [Hl, xe.value]
        ]) : L("", !0),
        o.value.csv ? st((v(), Se(Qe, {
          key: 5,
          class: "dt-extra",
          size: "sm",
          variant: "ghost",
          disabled: se.value || !!be.value || !D.value.length,
          onClick: oe
        }, {
          default: re(() => [
            z(ze, {
              name: "download",
              size: 16
            }),
            ve(N(e.loadPage ? "CSV صفحه" : "CSV"), 1)
          ]),
          _: 1
        }, 8, ["disabled"])), [
          [Hl, xe.value]
        ]) : L("", !0)
      ])) : L("", !0),
      o.value.filters ? (v(), Se(Ku, {
        key: 1,
        modelValue: C.value,
        "onUpdate:modelValue": b[5] || (b[5] = (h) => C.value = h),
        columns: Me.value,
        filters: k.value,
        onApply: b[6] || (b[6] = (h) => k.value = h)
      }, null, 8, ["modelValue", "columns", "filters"])) : L("", !0),
      w.value ? ye(y.$slots, "displaySettings", {
        key: 2,
        pinned: lt.value,
        ordered: m.value,
        shown: c.value.map((h) => h.key),
        choose: S,
        prefs: ie.value,
        features: o.value,
        move: M,
        reset: T,
        saved: Ot.value,
        close: () => w.value = !1
      }, () => [
        x("div", Yu, [
          x("div", Xu, [
            o.value.density ? (v(), g("label", Zu, [
              b[23] || (b[23] = ve("تراکم ردیف‌ها ", -1)),
              z(ll, null, {
                default: re(() => [
                  st(x("select", {
                    "onUpdate:modelValue": b[7] || (b[7] = (h) => ie.value.density = h)
                  }, [...b[22] || (b[22] = [
                    x("option", { value: "compact" }, "فشرده", -1),
                    x("option", { value: "normal" }, "معمولی", -1),
                    x("option", { value: "comfortable" }, "باز", -1)
                  ])], 512), [
                    [_l, ie.value.density]
                  ])
                ]),
                _: 1
              })
            ])) : L("", !0),
            o.value.pin ? (v(), g("p", Qu, "ستون ثابت در ابتدای جدول قرار می‌گیرد.")) : L("", !0),
            (v(!0), g(ee, null, _e(ie.value.order, (h, X) => {
              var Ge, zt;
              return v(), g("div", {
                class: "dt-config",
                key: h
              }, [
                x("label", null, [
                  o.value.hide ? (v(), g("input", {
                    key: 0,
                    type: "checkbox",
                    checked: !ie.value.hidden.includes(h),
                    disabled: c.value.length === 1 && c.value[0].key === h,
                    onChange: (nt) => ie.value.hidden = nt.target.checked ? ie.value.hidden.filter((gt) => gt !== h) : [...ie.value.hidden, h]
                  }, null, 40, ec)) : L("", !0),
                  ve(N((Ge = Pe.value.get(h)) == null ? void 0 : Ge.label), 1)
                ]),
                o.value.pin ? (v(), g("button", {
                  key: 0,
                  type: "button",
                  "aria-pressed": ie.value.pin === h,
                  "aria-label": "ثابت کردن " + ((zt = Pe.value.get(h)) == null ? void 0 : zt.label),
                  onClick: (nt) => ie.value.pin = ie.value.pin === h ? null : h
                }, N(ie.value.pin === h ? "آزاد" : "ثابت"), 9, tc)) : L("", !0),
                o.value.reorder ? (v(), g(ee, { key: 1 }, [
                  x("button", {
                    type: "button",
                    disabled: X === 0,
                    "aria-label": "بالا " + h,
                    onClick: (nt) => R(X, -1)
                  }, " ↑", 8, lc),
                  x("button", {
                    type: "button",
                    disabled: X === ie.value.order.length - 1,
                    "aria-label": "پایین " + h,
                    onClick: (nt) => R(X, 1)
                  }, " ↓ ", 8, nc)
                ], 64)) : L("", !0)
              ]);
            }), 128)),
            Ot.value ? L("", !0) : (v(), g("p", sc, "ذخیرهٔ محلی در دسترس نیست.")),
            z(Qe, {
              variant: "outline",
              onClick: b[8] || (b[8] = (h) => {
                ie.value = te(dl)(l.columns), u.value = e.sizes[0];
              })
            }, {
              default: re(() => [...b[24] || (b[24] = [
                ve("بازنشانی نمایش", -1)
              ])]),
              _: 1
            }),
            z(Qe, {
              onClick: b[9] || (b[9] = (h) => w.value = !1)
            }, {
              default: re(() => [...b[25] || (b[25] = [
                ve("پایان", -1)
              ])]),
              _: 1
            })
          ])
        ])
      ]) : L("", !0),
      Object.keys(ue.value.filters).length ? (v(), g("div", ic, [
        (v(!0), g(ee, null, _e(Object.keys(ue.value.filters), (h) => {
          var X;
          return v(), g("button", {
            type: "button",
            class: "pill",
            key: h,
            onClick: (Ge) => delete k.value[h]
          }, N((X = Pe.value.get(h)) == null ? void 0 : X.label) + " × ", 9, oc);
        }), 128))
      ])) : L("", !0),
      i.value.length && o.value.selection ? (v(), g("div", rc, [
        x("strong", null, N(ae(i.value.length)) + " انتخاب", 1),
        o.value.bulk && !se.value && !be.value ? ye(y.$slots, "bulk", {
          key: 0,
          ids: i.value
        }) : L("", !0),
        x("button", {
          type: "button",
          onClick: b[10] || (b[10] = (h) => i.value = [])
        }, "لغو انتخاب")
      ])) : L("", !0),
      Ee.value !== "table" ? (v(), g("div", ac, [
        o.value.selection === "multiple" ? (v(), g("label", uc, [
          x("input", {
            type: "checkbox",
            disabled: se.value || !!be.value || !D.value.length,
            checked: !!D.value.length && F.value === D.value.length,
            indeterminate: F.value > 0 && F.value < D.value.length,
            onChange: b[11] || (b[11] = (h) => B(h.target.checked))
          }, null, 40, cc),
          b[26] || (b[26] = ve(" انتخاب صفحه", -1))
        ])) : L("", !0),
        o.value.sort ? (v(), Se(ll, { key: 1 }, {
          default: re(() => [
            st(x("select", {
              "aria-label": "مرتب‌سازی",
              "onUpdate:modelValue": b[12] || (b[12] = (h) => $e.value = h),
              onChange: b[13] || (b[13] = (h) => {
                $e.value ? Z(Pe.value.get($e.value), h) : _.value = [], $e.value = "";
              })
            }, [
              b[27] || (b[27] = x("option", {
                disabled: "",
                value: ""
              }, "مرتب‌سازی", -1)),
              (v(!0), g(ee, null, _e(c.value.filter((h) => h.sortable !== !1), (h) => (v(), g("option", {
                key: h.key,
                value: h.key
              }, N(h.label) + " " + N(I(h) ? I(h).desc ? "↓" : "↑" : ""), 9, fc))), 128))
            ], 544), [
              [_l, $e.value]
            ])
          ]),
          _: 1
        })) : L("", !0),
        (v(!0), g(ee, null, _e(ue.value.sort, (h) => (v(), g("button", {
          key: h.key,
          type: "button",
          class: "pill",
          onClick: (X) => Z(Pe.value.get(h.key), X)
        }, N(Pe.value.get(h.key).label) + " " + N(h.desc ? "↓" : "↑"), 9, dc))), 128)),
        ue.value.sort.length ? (v(), g("button", {
          key: 2,
          type: "button",
          onClick: b[14] || (b[14] = (h) => _.value = [])
        }, " پاک کردن ترتیب ")) : L("", !0)
      ])) : L("", !0),
      Ee.value !== "table" && !se.value && !be.value && D.value.length ? (v(), g("div", hc, [
        (v(!0), g(ee, null, _e(D.value, (h) => (v(), g("article", {
          onClick: (X) => s(X, h),
          key: Q(h),
          class: qe({ "dt-chosen": $.value.has(Q(h)) })
        }, [
          x("div", vc, [
            o.value.selection ? (v(), g("input", {
              key: 0,
              type: o.value.selection === "single" ? "radio" : "checkbox",
              name: te(a),
              "aria-label": "انتخاب " + Q(h),
              checked: $.value.has(Q(h)),
              onChange: (X) => we(h, X.target.checked)
            }, null, 40, mc)) : L("", !0),
            Bt.value ? (v(), Se(Ls, {
              key: 1,
              src: h[e.imageKey],
              alt: h[e.imageAltKey]
            }, null, 8, ["src", "alt"])) : L("", !0),
            x("div", gc, [
              ye(y.$slots, "heading", { row: h }, () => [
                x("bdi", null, N(h[c.value[0].key]), 1)
              ])
            ]),
            o.value.actions ? ye(y.$slots, "actions", {
              key: 2,
              row: h
            }) : L("", !0)
          ]),
          x("dl", null, [
            (v(!0), g(ee, null, _e(c.value.slice(1), (X) => (v(), g("div", {
              key: X.key
            }, [
              x("dt", null, N(X.label), 1),
              x("dd", null, [
                ye(y.$slots, "cell-" + X.key, {
                  row: h,
                  value: h[X.key]
                }, () => [
                  x("bdi", null, N(X.format ? X.format(h[X.key]) : h[X.key] ?? "—"), 1)
                ])
              ])
            ]))), 128))
          ]),
          o.value.details ? (v(), g("button", {
            key: 0,
            type: "button",
            class: "dt-expand",
            "aria-expanded": O.value.has(Q(h)),
            onClick: (X) => Ve(Q(h))
          }, [
            ve(N(O.value.has(Q(h)) ? "بستن جزئیات" : "جزئیات"), 1),
            z(ze, {
              name: "chevron-down",
              size: 15
            })
          ], 8, bc)) : L("", !0),
          o.value.details && O.value.has(Q(h)) ? (v(), g("div", yc, [
            ye(y.$slots, "details", { row: h })
          ])) : L("", !0)
        ], 10, pc))), 128))
      ])) : L("", !0),
      Ee.value === "table" ? (v(), g("div", {
        key: 7,
        class: "dt-scroll",
        tabindex: "0",
        role: "region",
        "aria-label": e.title,
        "aria-busy": se.value
      }, [
        x("table", {
          "aria-label": e.title,
          class: qe({ "dt-sticky": o.value.sticky }),
          style: Xt({
            width: c.value.reduce((h, X) => h + V(X), d.value * 48 + (o.value.actions ? e.actionWidth - 48 : 0)) + "px"
          })
        }, [
          x("colgroup", null, [
            o.value.selection ? (v(), g("col", xc)) : L("", !0),
            o.value.details ? (v(), g("col", wc)) : L("", !0),
            (v(!0), g(ee, null, _e(c.value, (h) => (v(), g("col", {
              key: h.key,
              style: Xt({ width: V(h) + "px" })
            }, null, 4))), 128)),
            o.value.actions ? (v(), g("col", {
              key: 2,
              style: Xt({ width: e.actionWidth + "px" })
            }, null, 4)) : L("", !0)
          ]),
          x("thead", null, [
            x("tr", null, [
              o.value.selection ? (v(), g("th", Sc, [
                o.value.selection === "multiple" ? (v(), g("input", {
                  key: 0,
                  type: "checkbox",
                  "aria-label": "انتخاب همهٔ این صفحه",
                  disabled: se.value || !!be.value || !D.value.length,
                  checked: !!D.value.length && F.value === D.value.length,
                  indeterminate: F.value > 0 && F.value < D.value.length,
                  onChange: b[15] || (b[15] = (h) => B(h.target.checked))
                }, null, 40, Cc)) : (v(), g("span", $c, "انتخاب"))
              ])) : L("", !0),
              o.value.details ? (v(), g("th", Tc, [...b[28] || (b[28] = [
                x("span", { class: "ck-hidden" }, "جزئیات", -1)
              ])])) : L("", !0),
              (v(!0), g(ee, null, _e(c.value, (h) => {
                var X;
                return v(), g("th", {
                  key: h.key,
                  scope: "col",
                  class: qe({ "dt-pin": lt.value === h.key }),
                  "aria-sort": I(h) && ((X = ue.value.sort[0]) == null ? void 0 : X.key) === h.key ? I(h).desc ? "descending" : "ascending" : void 0
                }, [
                  o.value.sort && h.sortable !== !1 ? (v(), g("button", {
                    key: 0,
                    type: "button",
                    onClick: (Ge) => Z(h, Ge),
                    title: o.value.multiSort ? "با Shift چند ستون را مرتب کنید" : h.label
                  }, [
                    ye(y.$slots, "sortLabel", {
                      column: h,
                      order: I(h),
                      rank: ue.value.sort.indexOf(I(h)) + 1,
                      multi: r.value && o.value.multiSort
                    }, () => [
                      ve(N(h.label) + " ", 1),
                      x("span", null, N(I(h) ? I(h).desc ? "↓" : "↑" : "") + N(I(h) && _.value.length > 1 ? ae(_.value.indexOf(I(h)) + 1) : ""), 1)
                    ])
                  ], 8, Mc)) : (v(), g(ee, { key: 1 }, [
                    ve(N(h.label), 1)
                  ], 64)),
                  o.value.resize && h.resizable !== !1 ? (v(), g("span", {
                    key: 2,
                    class: "dt-handle",
                    role: "separator",
                    "aria-orientation": "vertical",
                    "aria-label": "عرض " + h.label,
                    "aria-valuenow": V(h),
                    "aria-valuemin": "100",
                    "aria-valuemax": "600",
                    tabindex: "0",
                    onPointerdown: Fe((Ge) => J(Ge, h), ["prevent"]),
                    onKeydown: [
                      ol(Fe((Ge) => P(h, V(h) + (E(Ge.target) ? 10 : -10)), ["prevent"]), ["left"]),
                      ol(Fe((Ge) => P(h, V(h) + (E(Ge.target) ? -10 : 10)), ["prevent"]), ["right"])
                    ]
                  }, null, 40, Oc)) : L("", !0)
                ], 10, Ec);
              }), 128)),
              o.value.actions ? (v(), g("th", Ac, [...b[29] || (b[29] = [
                x("span", { class: "ck-hidden" }, "عملیات", -1)
              ])])) : L("", !0)
            ])
          ]),
          !se.value && !be.value ? (v(), g("tbody", Vc, [
            (v(!0), g(ee, null, _e(D.value, (h) => (v(), g(ee, {
              key: Q(h)
            }, [
              x("tr", {
                onClick: (X) => s(X, h),
                class: qe({ "dt-chosen": $.value.has(Q(h)) })
              }, [
                o.value.selection ? (v(), g("td", Ic, [
                  x("input", {
                    type: o.value.selection === "single" ? "radio" : "checkbox",
                    name: te(a),
                    "aria-label": "انتخاب " + Q(h),
                    checked: $.value.has(Q(h)),
                    onChange: (X) => we(h, X.target.checked)
                  }, null, 40, Rc)
                ])) : L("", !0),
                o.value.details ? (v(), g("td", Uc, [
                  x("button", {
                    type: "button",
                    "aria-label": "جزئیات " + Q(h),
                    "aria-expanded": O.value.has(Q(h)),
                    onClick: (X) => Ve(Q(h))
                  }, [
                    z(ze, {
                      name: O.value.has(Q(h)) ? "minus" : "plus",
                      size: 16
                    }, null, 8, ["name"])
                  ], 8, Dc)
                ])) : L("", !0),
                (v(!0), g(ee, null, _e(c.value, (X) => (v(), g("td", {
                  key: X.key,
                  class: qe({ "dt-pin": lt.value === X.key })
                }, [
                  Bt.value && X.key === c.value[0].key ? (v(), Se(Ls, {
                    key: 0,
                    src: h[e.imageKey],
                    alt: h[e.imageAltKey]
                  }, null, 8, ["src", "alt"])) : L("", !0),
                  ye(y.$slots, "cell-" + X.key, {
                    row: h,
                    value: h[X.key]
                  }, () => [
                    x("bdi", null, N(X.format ? X.format(h[X.key]) : h[X.key] ?? "—"), 1)
                  ])
                ], 2))), 128)),
                o.value.actions ? (v(), g("td", Fc, [
                  x("div", Nc, [
                    ye(y.$slots, "actions", { row: h })
                  ])
                ])) : L("", !0)
              ], 10, Pc),
              o.value.details && O.value.has(Q(h)) ? (v(), g("tr", Lc, [
                x("td", {
                  colspan: c.value.length + d.value
                }, [
                  ye(y.$slots, "details", { row: h })
                ], 8, jc)
              ])) : L("", !0)
            ], 64))), 128))
          ])) : L("", !0),
          se.value ? ye(y.$slots, "loadingRows", {
            key: 1,
            columns: c.value,
            features: o.value,
            size: u.value
          }) : L("", !0)
        ], 14, kc)
      ], 8, _c)) : L("", !0),
      se.value ? ye(y.$slots, "loading", {
        key: 8,
        view: Ee.value,
        columns: c.value,
        features: o.value,
        photo: Bt.value,
        size: u.value
      }, () => [
        x("div", Kc, [
          z(te(Kn), { skeleton: "" }),
          z(te(Kn))
        ])
      ]) : be.value ? (v(), g("div", Hc, [
        ye(y.$slots, "failure", {
          error: be.value,
          retry: K
        }, () => [
          z(te(as), { tone: "danger" }, {
            default: re(() => [
              ve(N(be.value), 1)
            ]),
            _: 1
          }),
          z(Qe, {
            size: "sm",
            onClick: K
          }, {
            default: re(() => [...b[30] || (b[30] = [
              ve("تلاش مجدد", -1)
            ])]),
            _: 1
          })
        ])
      ])) : D.value.length ? L("", !0) : (v(), g("div", Bc, [
        z(te(Zi), { title: "نتیجه‌ای پیدا نشد" }, {
          default: re(() => [
            p.value || Object.keys(ue.value.filters).length ? (v(), Se(Qe, {
              key: 0,
              variant: "soft",
              onClick: b[16] || (b[16] = (h) => {
                k.value = {}, p.value = "";
              })
            }, {
              default: re(() => [
                ve(N(p.value && !Object.keys(ue.value.filters).length ? e.locale === "fa" ? "پاک کردن جست‌وجو" : "Clear search" : "پاک کردن فیلترها"), 1)
              ]),
              _: 1
            })) : L("", !0)
          ]),
          _: 1
        })
      ])),
      o.value.pagination ? (v(), g("div", zc, [
        o.value.size ? (v(), g("label", qc, [
          b[31] || (b[31] = ve("ردیف ", -1)),
          z(ll, null, {
            default: re(() => [
              st(x("select", {
                "onUpdate:modelValue": b[17] || (b[17] = (h) => u.value = h),
                "aria-label": "تعداد ردیف"
              }, [
                (v(!0), g(ee, null, _e(Je.value, (h) => (v(), g("option", {
                  key: h,
                  value: h
                }, N(ae(h)), 9, Wc))), 128))
              ], 512), [
                [_l, u.value]
              ])
            ]),
            _: 1
          })
        ])) : L("", !0),
        x("span", Jc, N(ae(Ke.value ? (f.value - 1) * u.value + 1 : 0)) + " تا " + N(ae(Math.min(f.value * u.value, Ke.value))) + " از " + N(ae(Ke.value)), 1),
        A.value > 1 ? (v(), Se(te(us), {
          key: 1,
          total: A.value,
          modelValue: f.value,
          "onUpdate:modelValue": b[18] || (b[18] = (h) => f.value = h),
          locale: e.locale,
          edges: ""
        }, null, 8, ["total", "modelValue", "locale"])) : L("", !0)
      ])) : L("", !0)
    ], 10, Hu));
  }
}, lo = (e, t) => {
  const l = e.__vccOpts || e;
  for (const [n, s] of t)
    l[n] = s;
  return l;
}, Yc = { class: "member-name" }, Xc = { "aria-hidden": "true" }, Zc = { key: 1 }, Qc = { dir: "ltr" }, ef = { dir: "ltr" }, tf = { key: 1 }, lf = {
  key: 0,
  role: "alert"
}, nf = {
  __name: "users",
  setup(e) {
    const t = document.documentElement.lang === "fa", l = (O, w) => t ? O : w, n = {
      pending: { label: l("در انتظار تأیید", "Pending"), tone: "warning" },
      active: { label: l("فعال", "Active"), tone: "success" },
      disabled: { label: l("غیرفعال", "Disabled"), tone: "danger" }
    }, s = W([]), i = W(!1), o = W(!1), r = W(""), a = W({}), f = W(_);
    function u(O) {
      O.id !== "owner" || o.value || (a.value = { ...O }, r.value = "", i.value = !0);
    }
    async function p() {
      if (o.value) return;
      const O = a.value.name.trim(), w = a.value.phone.trim().replace(/[۰-۹٠-٩]/g, (C) => String(C.charCodeAt(0) % 16));
      if (!O || !/^(?:[+]?[0-9][0-9 -]{5,19})?$/.test(w) || w.length > 20) {
        r.value = l(
          "نام و شمارهٔ تماس را بررسی کنید.",
          "Check the name and phone number."
        );
        return;
      }
      o.value = !0, r.value = "";
      try {
        if (!(await fetch("/admin/api/me", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "X-Carvanak": "1",
            "X-Carvanak-Owner": "1"
          },
          body: JSON.stringify({ name: O, phone: w })
        })).ok) throw Error();
        f.value = (...U) => _(...U), i.value = !1;
      } catch {
        r.value = l(
          "ذخیره انجام نشد. دوباره تلاش کنید.",
          "Could not save. Try again."
        );
      } finally {
        o.value = !1;
      }
    }
    const k = le(() => [
      {
        key: "name",
        label: l("نام و نام خانوادگی", "Full name"),
        filterable: !1,
        width: 175
      },
      { key: "email", label: l("ایمیل", "Email"), filterable: !1, width: 210 },
      { key: "phone", label: l("همراه", "Phone"), filterable: !1, width: 120 },
      { key: "role", label: l("نقش", "Role"), options: s.value, width: 140 },
      {
        key: "status",
        label: l("وضعیت", "Status"),
        options: Object.entries(n).map(([O, { label: w }]) => ({
          value: O,
          label: w
        })),
        width: 130
      }
    ]);
    async function _({ page: O, size: w, search: C, sort: U, filters: Y }, H) {
      const j = new URLSearchParams({ page: O, size: w, search: C });
      for (const { key: ae, desc: Q } of U)
        j.append("sort", (Q ? "-" : "") + ae);
      for (const ae of ["status", "role"])
        for (const Q of Y[ae] ?? []) j.append(ae, Q);
      const se = await fetch("/admin/api/modules/users/members?" + j, {
        signal: H
      });
      if (!se.ok) throw Error(String(se.status));
      const be = await se.json();
      return H.aborted || (s.value = be.roles), be;
    }
    return (O, w) => (v(), g(ee, null, [
      z(Gc, {
        class: "users-directory",
        title: l("کاربران", "Users"),
        locale: t ? "fa" : "en",
        columns: k.value,
        features: { filters: !0 },
        "load-page": f.value,
        onOpen: u
      }, {
        "cell-name": re(({ row: C }) => [
          x("span", Yc, [
            x("span", Xc, N(Array.from(C.name || C.email)[0]), 1),
            C.id === "owner" ? (v(), Se(Qe, {
              key: 0,
              size: "sm",
              variant: "ghost",
              "aria-label": l("ویرایش نمایهٔ مالک", "Edit owner profile"),
              onClick: (U) => u(C)
            }, {
              default: re(() => [
                ve(N(C.name || l("ویرایش نمایه", "Edit profile")), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"])) : (v(), g("bdi", Zc, N(C.name || C.email), 1))
          ])
        ]),
        "cell-email": re(({ value: C }) => [
          x("bdi", Qc, N(C), 1)
        ]),
        "cell-phone": re(({ value: C }) => [
          x("bdi", ef, N(C || "—"), 1)
        ]),
        "cell-role": re(({ row: C }) => [
          C.id === "owner" ? (v(), Se(te(ln), {
            key: 0,
            tone: "info"
          }, {
            default: re(() => [
              ve(N(l("مالک", "Owner")), 1)
            ]),
            _: 1
          })) : (v(), g("bdi", tf, N(C.role), 1))
        ]),
        "cell-status": re(({ value: C }) => [
          z(te(ln), {
            tone: n[C].tone
          }, {
            default: re(() => [
              ve(N(n[C].label), 1)
            ]),
            _: 2
          }, 1032, ["tone"])
        ]),
        _: 1
      }, 8, ["title", "locale", "columns", "load-page"]),
      z(nu, {
        modelValue: i.value,
        "onUpdate:modelValue": w[4] || (w[4] = (C) => i.value = C),
        title: l("نمایهٔ مالک", "Owner profile"),
        drawer: ""
      }, {
        default: re(() => [
          x("form", {
            class: "owner-profile",
            onSubmit: Fe(p, ["prevent"])
          }, [
            z(nl, {
              modelValue: a.value.name,
              "onUpdate:modelValue": w[0] || (w[0] = (C) => a.value.name = C),
              label: l("نام و نام خانوادگی", "Full name"),
              required: "",
              maxlength: "90",
              autocomplete: "name"
            }, null, 8, ["modelValue", "label"]),
            z(nl, {
              modelValue: a.value.phone,
              "onUpdate:modelValue": w[1] || (w[1] = (C) => a.value.phone = C),
              label: l("شمارهٔ تماس", "Phone"),
              type: "tel",
              dir: "ltr",
              maxlength: "20",
              autocomplete: "tel"
            }, null, 8, ["modelValue", "label"]),
            z(nl, {
              modelValue: a.value.email,
              "onUpdate:modelValue": w[2] || (w[2] = (C) => a.value.email = C),
              label: l("ایمیل ورود", "Sign-in email"),
              readonly: "",
              dir: "ltr"
            }, null, 8, ["modelValue", "label"]),
            r.value ? (v(), g("p", lf, N(r.value), 1)) : L("", !0),
            x("div", null, [
              z(Qe, {
                type: "submit",
                busy: o.value
              }, {
                default: re(() => [
                  ve(N(l("ذخیره", "Save")), 1)
                ]),
                _: 1
              }, 8, ["busy"]),
              z(Qe, {
                variant: "ghost",
                disabled: o.value,
                onClick: w[3] || (w[3] = (C) => i.value = !1)
              }, {
                default: re(() => [
                  ve(N(l("انصراف", "Cancel")), 1)
                ]),
                _: 1
              }, 8, ["disabled"])
            ])
          ], 32)
        ]),
        _: 1
      }, 8, ["modelValue", "title"])
    ], 64));
  }
}, sf = /* @__PURE__ */ lo(nf, [["__scopeId", "data-v-148a187b"]]), of = { class: "between" }, rf = { class: "row" }, af = ["href"], uf = { class: "row" }, cf = ["aria-label", "aria-pressed"], ff = { class: "between catalog-top" }, df = { key: 0 }, hf = ["aria-label", "aria-expanded"], pf = {
  __name: "Frame",
  props: /* @__PURE__ */ rt({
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
  emits: /* @__PURE__ */ rt(["toggle"], ["update:dark", "update:rail"]),
  setup(e) {
    const t = Ct(e, "dark"), l = Ct(e, "rail");
    return (n, s) => (v(), g(ee, null, [
      x("header", null, [
        x("div", of, [
          x("div", rf, [
            x("a", {
              class: "brand",
              href: e.home
            }, N(e.brand), 9, af),
            s[2] || (s[2] = x("span", { class: "divider" }, null, -1)),
            x("strong", null, N(e.title), 1),
            ye(n.$slots, "version")
          ]),
          x("div", uf, [
            ye(n.$slots, "actions"),
            x("button", {
              class: "icon outline",
              "aria-label": t.value ? e.lightLabel : e.darkLabel,
              "aria-pressed": t.value,
              onClick: s[0] || (s[0] = (i) => t.value = !t.value)
            }, [
              z(ze, {
                name: t.value ? "sun" : "moon"
              }, null, 8, ["name"])
            ], 8, cf)
          ])
        ])
      ]),
      x("div", {
        class: qe(["layout", { rail: l.value }])
      }, [
        x("aside", null, [
          x("div", ff, [
            l.value ? L("", !0) : (v(), g("b", df, N(e.menu), 1)),
            x("button", {
              "aria-label": l.value ? e.expandLabel : e.collapseLabel,
              "aria-expanded": !l.value,
              onClick: s[1] || (s[1] = (i) => {
                l.value = !l.value, n.$emit("toggle");
              })
            }, [
              z(ze, {
                name: "panel-right",
                size: 18
              })
            ], 8, hf)
          ]),
          ye(n.$slots, "navigation")
        ]),
        x("main", null, [
          ye(n.$slots, "default")
        ])
      ], 2)
    ], 64));
  }
}, vf = {
  key: 0,
  role: "alert"
}, mf = ["disabled"], gf = ["aria-current", "aria-label", "title"], bf = { key: 0 }, yf = { key: 0 }, _f = ["href", "aria-current", "title", "aria-label"], kf = { key: 0 }, xf = { class: "heading" }, wf = ["href"], Sf = {
  __name: "Panel",
  setup(e) {
    const t = document.documentElement.lang === "fa", l = (C, U) => t ? C : U, n = l("پیشخوان", "Dashboard"), s = /* @__PURE__ */ Object.assign({
      "./modules/users/pages/users.vue": sf
    }), i = Array.from(
      document.querySelectorAll("template[data-page]"),
      ({ dataset: C }) => ({
        ...C,
        component: s["./modules/" + C.module + "/pages/" + C.page + ".vue"]
      })
    ).filter((C) => C.component), o = [...new Set(i.map((C) => C.group))], r = W(location.hash.slice(1)), a = () => {
      r.value = location.hash.slice(1);
    };
    window.addEventListener("hashchange", a), al(() => window.removeEventListener("hashchange", a));
    const f = le(
      () => i.find((C) => C.page === r.value)
    ), u = le(() => {
      var C;
      return ((C = f.value) == null ? void 0 : C.title) ?? n;
    }), p = W(localStorage.getItem("admin-theme") === "dark"), k = W(!1), _ = W(!1), O = W(!1);
    Or(() => {
      document.body.classList.toggle("dark", p.value), localStorage.setItem("admin-theme", p.value ? "dark" : "light");
    });
    async function w() {
      _.value = !0, O.value = !1;
      try {
        if ((await fetch("/logout", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Carvanak": "1" },
          body: "{}"
        })).status === 204) return location.replace("/admin");
      } catch {
      }
      O.value = !0, _.value = !1;
    }
    return (C, U) => (v(), Se(pf, {
      dark: p.value,
      "onUpdate:dark": U[0] || (U[0] = (Y) => p.value = Y),
      rail: k.value,
      "onUpdate:rail": U[1] || (U[1] = (Y) => k.value = Y),
      home: "/admin",
      brand: l("کاروانک", "Carvanak"),
      title: l("پنل مدیریت", "Administration"),
      menu: l("فهرست مدیریت", "Navigation"),
      "light-label": l("حالت روشن", "Light mode"),
      "dark-label": l("حالت تاریک", "Dark mode"),
      "expand-label": l("باز کردن فهرست", "Expand navigation"),
      "collapse-label": l("جمع کردن فهرست", "Collapse navigation")
    }, {
      actions: re(() => [
        O.value ? (v(), g("span", vf, N(l("خروج انجام نشد. دوباره تلاش کنید.", "Sign out failed. Try again.")), 1)) : L("", !0),
        x("button", {
          type: "button",
          class: "guide sign-out",
          disabled: _.value,
          onClick: w
        }, [
          z(ze, { name: "log-out" }),
          ve(N(l("خروج", "Sign out")), 1)
        ], 8, mf)
      ]),
      navigation: re(() => [
        x("nav", {
          class: qe(k.value ? "mini-nav" : "catalog-nav")
        }, [
          x("a", {
            href: "/admin",
            "aria-current": f.value ? void 0 : "page",
            "aria-label": te(n),
            title: te(n)
          }, [
            z(ze, {
              name: "layout-dashboard",
              size: 17
            }),
            k.value ? L("", !0) : (v(), g("span", bf, N(te(n)), 1))
          ], 8, gf),
          (v(), g(ee, null, _e(o, (Y) => (v(), g(ee, { key: Y }, [
            k.value ? L("", !0) : (v(), g("h3", yf, N(Y), 1)),
            (v(!0), g(ee, null, _e(te(i).filter((H) => H.group === Y), (H) => (v(), g("a", {
              key: H.page,
              href: "#" + H.page,
              "aria-current": f.value === H ? "page" : void 0,
              title: H.title,
              "aria-label": H.title
            }, [
              z(ze, {
                name: H.icon,
                size: 17
              }, null, 8, ["name"]),
              k.value ? L("", !0) : (v(), g("span", kf, N(H.title), 1))
            ], 8, _f))), 128))
          ], 64))), 64))
        ], 2)
      ]),
      default: re(() => [
        x("div", xf, [
          x("h1", null, N(u.value), 1)
        ]),
        z(te(Qi), {
          label: l("مسیر صفحه", "Breadcrumb"),
          items: [
            { text: l("پنل مدیریت", "Administration"), href: "/admin" },
            { text: u.value }
          ]
        }, null, 8, ["label", "items"]),
        f.value ? (v(), g(ee, { key: 0 }, [
          x("a", {
            class: "guide",
            href: "/admin/docs/" + f.value.module + (p.value ? "?mode=dark" : "")
          }, "Scalar", 8, wf),
          (v(), Se(rr(f.value.component), {
            key: f.value.page
          }))
        ], 64)) : L("", !0)
      ]),
      _: 1
    }, 8, ["dark", "rail", "brand", "title", "menu", "light-label", "dark-label", "expand-label", "collapse-label"]));
  }
}, Cf = /* @__PURE__ */ lo(Sf, [["__scopeId", "data-v-473129e1"]]);
Ta(Cf).mount("#lab");
